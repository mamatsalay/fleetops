import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { inject as service } from '@ember/service';
import { action } from '@ember/object';
import translate from '@fleetbase/ember-ui/utils/translate';

const WARNING_STATUSES = ['error', 'degraded', 'disconnected'];

export default class TelematicHubComponent extends Component {
    @service telematicActions;
    @service hostRouter;
    @tracked table;
    @tracked columns = this.args.columns ?? [];

    get integrations() {
        return Array.from(this.args.integrations ?? []);
    }

    get providers() {
        return Array.from(this.args.providers ?? []);
    }

    get connectedProviderKeys() {
        return new Set(this.integrations.map((integration) => integration.provider).filter(Boolean));
    }

    get hasProviderConnections() {
        return this.integrations.length > 0;
    }

    get providerCards() {
        const connected = this.connectedProviderKeys;

        return this.providers.map((provider) => {
            const integration = this.integrations.find((record) => record.provider === provider.key);

            return {
                ...provider,
                connected: connected.has(provider.key),
                integration,
            };
        });
    }

    get activeProviderCount() {
        return this.integrations.filter((integration) => !['disabled', 'archived'].includes(integration.status)).length;
    }

    get syncedDeviceCount() {
        return this.integrations.reduce((total, integration) => total + Number(integration.meta?.last_sync_total ?? 0), 0);
    }

    get unattachedDeviceCount() {
        return this.integrations.reduce((total, integration) => total + Number(integration.meta?.unattached_devices_count ?? 0), 0);
    }

    get healthWarningCount() {
        return this.integrations.filter((integration) => WARNING_STATUSES.includes(integration.status) || integration.meta?.last_error || integration.meta?.last_sync_error).length;
    }

    /** The stat strip under the window bar: four figures, each with its next step. */
    get kpiWidgets() {
        const providers = this.connectedProviderKeys.size;
        return [
            {
                label: translate('fleetops-js.connections', 'Connections'),
                value: this.activeProviderCount,
                help: `${providers} provider${providers === 1 ? '' : 's'}`,
                action: 'Connect',
                routeAction: 'create',
            },
            {
                label: translate('fleetops-js.synced-devices', 'Synced devices'),
                value: this.syncedDeviceCount,
                help: translate('fleetops-js.discovered-from-providers', 'Discovered from providers'),
                action: 'Review',
                routeAction: 'devices',
            },
            {
                label: translate('fleetops-js.unattached-devices', 'Unattached devices'),
                value: this.unattachedDeviceCount,
                help: this.unattachedDeviceCount > 0 ? translate('fleetops-js.need-a-vehicle', 'Need a vehicle') : translate('fleetops-js.all-attached', 'All attached'),
                action: 'Attach',
                routeAction: 'attachments',
                isWarning: this.unattachedDeviceCount > 0,
            },
            {
                label: translate('fleetops-js.health-warnings', 'Health warnings'),
                value: this.healthWarningCount,
                help:
                    this.healthWarningCount > 0 ? translate('fleetops-js.stale-or-failing-feeds', 'Stale or failing feeds') : translate('fleetops-js.all-feeds-healthy', 'All feeds healthy'),
                action: 'Review',
                routeAction: 'health',
                isWarning: this.healthWarningCount > 0,
            },
        ];
    }

    /** The table header's buttons: reload and connect a provider. */
    get actionButtons() {
        return [
            { id: 'refresh', icon: 'refresh', helpText: translate('fleetops-js.reload', 'Reload'), onClick: this.refresh },
            {
                id: 'create',
                text: translate('fleetops-js.connect-provider', 'Connect provider'),
                type: 'primary',
                icon: 'plus',
                permission: 'fleet-ops create telematic',
                onClick: () => this.telematicActions.transition.create(),
            },
        ];
    }

    statusForProvider(provider) {
        if (provider.connected) {
            return provider.integration?.status ?? 'connected';
        }

        return 'not-connected';
    }

    @action openProvider(provider) {
        if (provider.integration) {
            return this.telematicActions.transition.view(provider.integration);
        }

        return this.telematicActions.transition.create(provider.key);
    }

    @action refresh() {
        return this.telematicActions.refresh();
    }

    @action setupTable(table) {
        this.table = table;
    }

    @action runKpiAction(widget) {
        if (widget.routeAction === 'create') {
            return this.telematicActions.transition.create();
        }

        const integration = this.integrations[0];

        if (!integration) {
            return this.telematicActions.transition.create();
        }

        return this.telematicActions.transition.view(integration);
    }
}
