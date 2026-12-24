import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { action } from '@ember/object';
import { task } from 'ember-concurrency';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class ConnectivityTelematicsDetailsController extends Controller {
    @service hostRouter;
    @service fetch;
    @service modalsManager;
    @service notifications;

    get tabs() {
        return [
            {
                route: 'connectivity.telematics.index.details.index',
                label: translate('fleetops-js.overview', 'Overview'),
            },
            {
                route: 'connectivity.telematics.index.details.devices',
                label: translate('fleetops-js.devices', 'Devices'),
            },
            {
                route: 'connectivity.telematics.index.details.attachments',
                label: translate('fleetops-js.attachments', 'Attachments'),
            },
            {
                route: 'connectivity.telematics.index.details.sensors',
                label: translate('fleetops-js.sensors', 'Sensors'),
            },
            {
                route: 'connectivity.telematics.index.details.events',
                label: translate('fleetops-js.events', 'Events'),
            },
            {
                route: 'connectivity.telematics.index.details.logs',
                label: translate('fleetops-js.logs', 'Logs'),
            },
        ].map((tab) => ({
            ...tab,
            active: this.isTabActive(tab.route),
        }));
    }

    /** The sheet's header buttons: sync devices, test the connection, and its settings. */
    get actionButtons() {
        return [
            {
                icon: 'satellite-dish',
                text: translate('fleetops-js.sync-devices-2', 'Sync devices'),
                onClick: () => this.discoverDevices.perform(),
                isLoading: this.discoverDevices.isRunning,
            },
            {
                icon: 'plug',
                helpText: translate('fleetops-js.test-connection-2', 'Test connection'),
                onClick: () => this.openConnectionTestDialog(),
            },
            {
                icon: 'cog',
                helpText: translate('fleetops-js.settings', 'Settings'),
                fn: () => this.hostRouter.transitionTo('console.fleet-ops.connectivity.telematics.index.edit', this.model),
            },
        ];
    }

    get telematicId() {
        return this.model?.id;
    }

    isTabActive(routeName) {
        return this.hostRouter.currentRouteName?.endsWith(routeName);
    }

    get healthStatus() {
        switch (this.model?.status) {
            case 'active':
            case 'connected':
                return 'success';
            case 'synchronizing':
                return 'info';
            case 'error':
            case 'degraded':
            case 'disconnected':
                return 'warning';
            case 'initialized':
                return 'default';
            default:
                return 'default';
        }
    }

    get statusLabel() {
        switch (this.model?.status) {
            case 'initialized':
                return translate('fleetops-js.not-tested', 'Not tested');
            case 'connected':
                return 'Connected';
            case 'synchronizing':
                return 'Syncing';
            case 'active':
                return 'Connected';
            case 'error':
                return translate('fleetops-js.needs-attention', 'Needs attention');
            case null:
            case undefined:
                return 'Unknown';
            default:
                return 'Unknown';
        }
    }

    get connectionTestLabel() {
        switch (this.model?.meta?.last_test_result) {
            case 'success':
                return 'Verified';
            case 'failed':
                return 'Failed';
            default:
                return translate('fleetops-js.not-tested', 'Not tested');
        }
    }

    get lastSyncAt() {
        if (this.model?.status === 'synchronizing') {
            return this.model?.meta?.last_sync_started_at;
        }

        return this.model?.meta?.last_sync_completed_at;
    }

    @action openConnectionTestDialog() {
        this.modalsManager.show('modals/telematic-connection-diagnostics', {
            title: translate('fleetops-js.test-connection', 'Test Connection'),
            acceptButtonText: translate('fleetops-js.run-test', 'Run Test'),
            acceptButtonIcon: 'plug',
            declineButtonText: translate('fleetops-js.close', 'Close'),
            telematic: this.model,
            onTested: () => this.hostRouter.refresh(),
        });
    }

    @task *discoverDevices() {
        try {
            const result = yield this.fetch.post(`telematics/${this.telematicId}/discover`);
            this.notifications.success(result.message ?? translate('fleetops-js.device-discovery-initiated', 'Device discovery initiated.'));
            yield this.hostRouter.refresh();
        } catch (error) {
            this.notifications.serverError(error);
        }
    }
}
