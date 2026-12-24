import Component from '@glimmer/component';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class TelematicDetailsComponent extends Component {
    get webhookUrl() {
        if (this.args.resource?.provider_descriptor?.metadata?.telemetry?.secure_webhooks) return null;
        const url = this.args.resource?.provider_descriptor?.webhook_url;
        const id = this.args.resource?.public_id;

        if (!url || !id) {
            return null;
        }

        const separator = url.includes('?') ? '&' : '?';
        return `${url}${separator}telematic=${id}`;
    }

    get hasWebhookUrl() {
        return Boolean(this.webhookUrl);
    }

    get lastTestStatus() {
        const result = this.args.resource?.meta?.last_test_result;

        if (result === 'success') {
            return {
                status: 'success',
                label: translate('fleetops-js.verified', 'Verified'),
            };
        }

        if (result === 'failed') {
            return {
                status: 'danger',
                label: translate('fleetops-js.failed', 'Failed'),
            };
        }

        return null;
    }

    get lastSyncStatus() {
        if (this.args.resource?.status === 'synchronizing') {
            return {
                status: 'info',
                label: translate('fleetops-js.syncing', 'Syncing'),
            };
        }

        const result = this.args.resource?.meta?.last_sync_result;

        if (result === 'success') {
            return {
                status: 'success',
                label: translate('fleetops-js.synced', 'Synced'),
            };
        }

        if (result === 'failed') {
            return {
                status: 'danger',
                label: translate('fleetops-js.failed', 'Failed'),
            };
        }

        return null;
    }

    get connectionTestValue() {
        return this.lastTestStatus?.label ?? translate('fleetops-js.not-tested', 'Not tested');
    }

    get deviceSyncValue() {
        if (this.args.resource?.status === 'synchronizing') {
            return translate('fleetops-js.syncing-provider-devices', 'Syncing provider devices');
        }

        if (this.args.resource?.meta?.last_sync_result === 'success') {
            return 'Synced';
        }

        if (this.args.resource?.meta?.last_sync_result === 'failed') {
            return 'Failed';
        }

        return translate('fleetops-js.not-synced', 'Not synced');
    }

    get deviceSyncDetail() {
        if (this.args.resource?.status === 'synchronizing') {
            return this.args.resource?.meta?.last_sync_started_at;
        }

        return this.args.resource?.meta?.last_sync_completed_at;
    }

    get connectionTestAccentClass() {
        if (this.lastTestStatus?.status === 'danger') {
            return 'fleetops-connectivity-kpi-accent-rose';
        }

        if (this.lastTestStatus?.status === 'success') {
            return 'fleetops-connectivity-kpi-accent-green';
        }

        return 'fleetops-connectivity-kpi-accent-blue';
    }

    get deviceSyncAccentClass() {
        if (this.lastSyncStatus?.status === 'danger') {
            return 'fleetops-connectivity-kpi-accent-rose';
        }

        if (this.lastSyncStatus?.status === 'success') {
            return 'fleetops-connectivity-kpi-accent-green';
        }

        if (this.args.resource?.status === 'synchronizing') {
            return 'fleetops-connectivity-kpi-accent-blue';
        }

        return 'fleetops-connectivity-kpi-accent-amber';
    }

    get devicesSyncedAccentClass() {
        return this.args.resource?.meta?.last_sync_total ? 'fleetops-connectivity-kpi-accent-green' : 'fleetops-connectivity-kpi-accent-blue';
    }

    get healthCards() {
        const resource = this.args.resource;

        return [
            {
                icon: 'plug',
                label: translate('fleetops-js.connection-test', 'Connection test'),
                value: this.connectionTestValue,
                help: translate('fleetops-js.provider-credentials', 'Provider credentials'),
                detailLabel: 'Last test',
                detail: resource?.meta?.last_connection_test,
                detailIsDate: true,
                status: this.lastTestStatus?.status,
                statusLabel: this.lastTestStatus?.label,
                accentClass: this.connectionTestAccentClass,
                tone: this.lastTestStatus?.status,
            },
            {
                icon: 'satellite-dish',
                label: translate('fleetops-js.device-sync', 'Device sync'),
                value: this.deviceSyncValue,
                help: translate('fleetops-js.provider-device-discovery', 'Provider device discovery'),
                detailLabel: this.args.resource?.status === 'synchronizing' ? 'Started' : 'Last sync',
                detail: this.deviceSyncDetail,
                detailIsDate: true,
                status: this.lastSyncStatus?.status,
                statusLabel: this.lastSyncStatus?.label,
                accentClass: this.deviceSyncAccentClass,
                tone: this.lastSyncStatus?.status,
            },
            {
                icon: 'microchip',
                label: translate('fleetops-js.devices-synced', 'Devices synced'),
                value: resource?.meta?.last_sync_total ?? 0,
                help: translate('fleetops-js.devices-from-provider', 'Devices from provider'),
                detailLabel: 'Sync job',
                detail: resource?.meta?.last_sync_job_id,
                detailIsDate: false,
                status: resource?.meta?.last_sync_total ? 'success' : null,
                statusLabel: resource?.meta?.last_sync_total ? 'Available' : null,
                accentClass: this.devicesSyncedAccentClass,
                tone: null,
            },
        ];
    }

    get attentionItems() {
        const resource = this.args.resource;
        const items = [];

        if (resource?.meta?.last_error) {
            items.push({
                icon: 'triangle-exclamation',
                title: translate('fleetops-js.connection-issue', 'Connection issue'),
                description: this.userFacingIssueMessage(resource.meta.last_error, 'Connection test failed. Review the provider credentials and try again.'),
                status: 'warning',
            });
        }

        if (resource?.meta?.last_sync_error) {
            items.push({
                icon: 'circle-exclamation',
                title: translate('fleetops-js.sync-issue', 'Sync issue'),
                description: this.userFacingIssueMessage(resource.meta.last_sync_error, 'Device sync failed. Review the provider connection and server logs, then try again.'),
                status: 'warning',
            });
        }

        if (resource?.meta?.unattached_devices_count > 0) {
            items.push({
                icon: 'truck',
                title: translate('fleetops-js.devices-need-vehicles', 'Devices need vehicles'),
                description: translate('fleetops-js.unattacheddevicescount-synced-devices-are-waitin', '{unattacheddevicescount} synced devices are waiting to be attached.', {
                    unattacheddevicescount: resource.meta.unattached_devices_count,
                }),
                status: 'warning',
            });
        }

        return items;
    }

    userFacingIssueMessage(message, fallback) {
        if (!message || this.isSensitiveIssueMessage(message)) {
            return fallback;
        }

        return String(message);
    }

    isSensitiveIssueMessage(message) {
        const value = String(message).toLowerCase();

        return ['sqlstate', 'insert into', 'update `', 'select ', 'schema', 'stack trace', 'connection:', 'pdoexception'].some((fragment) => value.includes(fragment));
    }

    get hardwareFields() {
        const resource = this.args.resource;

        return [
            { label: translate('fleetops-js.model', 'Model'), value: resource?.model },
            { label: translate('fleetops-js.serial-number-2', 'Serial Number'), value: resource?.serial_number },
            { label: translate('fleetops-js.firmware-version', 'Firmware Version'), value: resource?.firmware_version },
            { label: 'IMEI', value: resource?.imei },
            { label: 'ICCID', value: resource?.iccid },
            { label: 'IMSI', value: resource?.imsi },
            { label: 'MSISDN', value: resource?.msisdn },
            { label: translate('fleetops-js.signal-strength', 'Signal Strength'), value: resource?.signal_strength },
        ];
    }
}
