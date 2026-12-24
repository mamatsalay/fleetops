import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { inject as service } from '@ember/service';
import { action } from '@ember/object';
import { guidFor } from '@ember/object/internals';
import { task } from 'ember-concurrency';
import copyToClipboard from '@fleetbase/ember-core/utils/copy-to-clipboard';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class FuelIntegrationFormComponent extends Component {
    @service fetch;
    @service notifications;

    @tracked providers = [];
    @tracked activeStep = 0;
    @tracked connectionTestResult;
    @tracked showDiagnostics = false;
    @tracked selectedAt = new Date().toISOString();
    @tracked testedAt;

    /** Prefix for the ids that tie each label to its field. */
    fieldId = guidFor(this);

    constructor() {
        super(...arguments);
        // A step to open on (e.g. `matching` from an integration's Matching tab).
        if (this.args.initialStepKey) {
            this.activeStep = Math.max(
                this.setupSteps.findIndex((step) => step.key === this.args.initialStepKey),
                0
            );
        }
        this.loadProviders.perform();
    }

    get isEditing() {
        return this.args.isEditing === true || this.args.resource?.isNew === false;
    }

    get setupSteps() {
        return [
            { key: 'provider', icon: 'gas-pump', label: translate('fleetops-js.provider', 'Provider'), complete: Boolean(this.selectedProvider) },
            { key: 'credentials', icon: 'key', label: translate('fleetops-js.credentials', 'Credentials'), complete: this.hasRequiredCredentials },
            { key: 'test', icon: 'plug', label: translate('fleetops-js.test', 'Test'), complete: this.connectionTestResult?.success === true },
            { key: 'sync', icon: 'clock-rotate-left', label: translate('fleetops-js.sync', 'Sync'), complete: Boolean(this.syncSettings.window_days) },
            { key: 'matching', icon: 'route', label: translate('fleetops-js.matching', 'Matching'), complete: (this.matchingOrder?.length ?? 0) > 0 },
        ]
            .filter((step) => !this.isEditing || step.key !== 'provider')
            .map((step, index) => ({
                ...step,
                active: this.activeStep === index,
                complete: index < this.activeStep && step.complete,
            }));
    }

    get activeStepKey() {
        return this.setupSteps[this.activeStep]?.key;
    }

    get isLastStep() {
        return this.activeStep === this.setupSteps.length - 1;
    }

    get selectedProvider() {
        return this.providers.find((provider) => provider.key === this.args.resource?.provider);
    }

    get providerCards() {
        return this.providers.map((provider) => ({
            ...provider,
            selected: provider.key === this.args.resource?.provider,
            categoryLabel: provider.category ?? provider.metadata?.category ?? 'Fuel card integration',
        }));
    }

    get credentials() {
        return this.args.resource?.credentials ?? {};
    }

    get environment() {
        return this.args.resource?.environment ?? 'production';
    }

    get sandboxLabel() {
        return this.selectedProvider?.metadata?.environment_labels?.sandbox ?? 'Sandbox';
    }

    get productionLabel() {
        return this.selectedProvider?.metadata?.environment_labels?.production ?? 'Production';
    }

    get baseUrl() {
        return this.credentials.base_url?.trim() || this.selectedProvider?.metadata?.base_urls?.[this.environment];
    }

    get credentialFields() {
        return (this.selectedProvider?.required_fields ?? []).map((field) => ({
            ...field,
            options: field.options?.map((option) => ({
                ...option,
                selected: option.value === (this.credentials[field.name] ?? (field.name === 'auth_type' ? 'bearer_token' : field.default)),
            })),
        }));
    }

    get syncSettings() {
        return this.args.resource?.sync_settings ?? {};
    }

    get matchingOrder() {
        return this.syncSettings.matching_order;
    }

    get hasRequiredCredentials() {
        const requiredFields = this.selectedProvider?.required_fields?.filter((field) => field.required) ?? [];

        return requiredFields.every((field) => {
            const value = this.credentials[field.name];
            return value !== null && value !== undefined && String(value).trim() !== '';
        });
    }

    get connectionState() {
        if (this.testConnection.isRunning) {
            return 'testing';
        }

        if (!this.connectionTestResult) {
            return 'idle';
        }

        return this.connectionTestResult.success ? 'success' : 'failed';
    }

    get connectionStateTitle() {
        switch (this.connectionState) {
            case 'testing':
                return translate('fleetops-js.testing-provider-credentials', 'Testing provider credentials...');
            case 'success':
                return translate('fleetops-js.connection-verified', 'Connection verified');
            case 'failed':
                return translate('fleetops-js.connection-failed', 'Connection failed');
            default:
                return translate('fleetops-js.ready-to-test', 'Ready to test');
        }
    }

    get connectionStateMessage() {
        if (this.connectionState === 'idle') {
            return translate('fleetops-js.run-a-live-credential-test-before-saving', 'Run a live credential test before saving so operators know the integration can import fuel data.');
        }

        if (this.connectionState === 'testing') {
            return translate('fleetops-js.the-configured-credentials-are-being-checked-wit', 'The configured credentials are being checked with the fuel integration provider.');
        }

        return this.connectionTestResult?.message;
    }

    get connectionMetadataEntries() {
        return Object.entries(this.connectionTestResult?.metadata ?? {}).map(([key, value]) => ({
            label: key.replaceAll('_', ' '),
            value,
        }));
    }

    get diagnosticEntries() {
        const entries = [
            {
                time: this.selectedAt,
                tone: 'info',
                text: this.selectedProvider
                    ? translate('fleetops-js.provider-selected-selectedprovider', 'Provider selected: {selectedProvider}', { selectedProvider: this.selectedProvider.label })
                    : translate('fleetops-js.no-provider-selected', 'No provider selected'),
            },
        ];

        if (this.connectionTestResult) {
            entries.push({
                time: this.testedAt,
                tone: this.connectionTestResult.success ? 'success' : 'danger',
                text: this.connectionTestResult.message ?? translate('fleetops-js.connection-test-returned-without-a-message', 'Connection test returned without a message'),
            });
        }

        return entries;
    }

    get diagnosticsText() {
        return this.diagnosticEntries.map((entry) => `[${entry.time}] ${entry.text}`).join('\n');
    }

    @task *loadProviders() {
        try {
            const providers = yield this.fetch.get('fuel-provider-connections/providers');
            this.providers = providers;

            if (!this.isEditing && !this.args.resource?.provider) {
                const initialProvider = this.args.initialProviderKey ? providers.find((provider) => provider.key === this.args.initialProviderKey) : providers[0];
                if (initialProvider) {
                    this.selectProvider(initialProvider);
                }
            }
        } catch (error) {
            this.notifications.serverError(error);
        }
    }

    @task *testConnection() {
        if (!this.selectedProvider) {
            this.notifications.warning(translate('fleetops-js.choose-a-fuel-integration-provider-first', 'Choose a fuel integration provider first.'));
            return;
        }

        if (!this.hasRequiredCredentials) {
            this.notifications.warning(translate('fleetops-js.enter-the-required-credentials-before-testing', 'Enter the required credentials before testing.'));
            return;
        }

        this.connectionTestResult = null;
        try {
            this.connectionTestResult = yield this.fetch.post(
                `fuel-provider-connections/providers/${this.selectedProvider.key}/test-credentials`,
                {
                    credentials: this.credentials,
                    connection_id: this.args.resource?.id,
                    environment: this.environment,
                },
                { rawError: true }
            );
        } catch (error) {
            this.connectionTestResult = {
                success: false,
                message: error.message ?? translate('fleetops-js.connection-test-failed', 'Connection test failed.'),
                metadata: error.metadata ?? {},
            };
            this.notifications.serverError(error);
        } finally {
            this.testedAt = new Date().toISOString();
        }
    }

    @action selectProvider(provider) {
        if (this.isEditing) {
            return;
        }

        this.testConnection.cancelAll();
        this.args.resource?.setProperties?.({
            provider: provider.key,
            name: this.args.resource?.name || provider.label,
            credentials: (provider.required_fields ?? []).reduce((credentials, field) => {
                credentials[field.name] = this.credentials[field.name] ?? (field.name === 'auth_type' && this.args.resource?.provider ? 'bearer_token' : field.default) ?? null;
                return credentials;
            }, {}),
        });
        this.selectedAt = new Date().toISOString();
        this.connectionTestResult = null;
    }

    @action setEnvironment(event) {
        this.testConnection.cancelAll();
        this.args.resource?.set('environment', event.target.value);
        this.connectionTestResult = null;
    }

    @action setCredential(field, event) {
        this.testConnection.cancelAll();
        this.args.resource?.set('credentials', {
            ...this.credentials,
            [field.name]: event.target.value,
        });
        this.connectionTestResult = null;
    }

    @action setSyncSetting(key, eventOrValue) {
        const value = eventOrValue?.target ? (eventOrValue.target.type === 'checkbox' ? eventOrValue.target.checked : eventOrValue.target.value) : eventOrValue;
        this.args.resource?.set('sync_settings', {
            ...this.syncSettings,
            [key]: value,
        });
    }

    @action setName(event) {
        this.args.resource?.set('name', event.target.value);
    }

    @action toggleMatchingField(field) {
        const current = this.matchingOrder;
        const next = current.includes(field) ? current.filter((item) => item !== field) : [...current, field];

        this.setMatchingOrder(next);
    }

    @action setMatchingOrder(next) {
        this.args.resource?.set('sync_settings', {
            ...this.syncSettings,
            matching_order: next,
        });
    }

    @action goToStep(index) {
        this.activeStep = index;
    }

    @action nextStep() {
        this.activeStep = Math.min(this.activeStep + 1, this.setupSteps.length - 1);
    }

    @action previousStep() {
        this.activeStep = Math.max(this.activeStep - 1, 0);
    }

    @action copyDiagnostics() {
        copyToClipboard(this.diagnosticsText)
            .then(() => this.notifications.success(translate('fleetops-js.connection-diagnostics-copied', 'Connection diagnostics copied.')))
            .catch(() => this.notifications.error(translate('fleetops-js.unable-to-copy-diagnostics', 'Unable to copy diagnostics.')));
    }
}
