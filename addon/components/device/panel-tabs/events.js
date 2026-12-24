import Component from '@glimmer/component';
import { action } from '@ember/object';
import { inject as service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { task } from 'ember-concurrency';
import translate from '@fleetbase/ember-ui/utils/translate';

const severityOptions = [
    {
        get label() {
            return translate('fleetops-js.info', 'Info');
        },
        value: 'info',
    },
    {
        get label() {
            return translate('fleetops-js.warning', 'Warning');
        },
        value: 'warning',
    },
    {
        get label() {
            return translate('fleetops-js.error', 'Error');
        },
        value: 'error',
    },
    {
        get label() {
            return translate('fleetops-js.critical', 'Critical');
        },
        value: 'critical',
    },
    {
        get label() {
            return translate('fleetops-js.high', 'High');
        },
        value: 'high',
    },
];

function toRecentList(records) {
    const list = Array.from(records ?? []);

    list.meta = {
        current_page: 1,
        last_page: 1,
        per_page: list.length,
        total: list.length,
        from: list.length > 0 ? 1 : 0,
        to: list.length,
    };

    return list;
}

export default class DevicePanelTabsEventsComponent extends Component {
    @service deviceEventActions;
    @service store;

    @tracked events = toRecentList();

    constructor() {
        super(...arguments);
        this.loadEvents.perform();
    }

    get device() {
        return this.args.resource ?? this.args.model;
    }

    get columns() {
        return [
            {
                sticky: true,
                label: translate('fleetops-js.event', 'Event'),
                valuePath: 'event_type',
                cellComponent: 'table/cell/anchor',
                action: this.deviceEventActions.panel?.view ?? this.deviceEventActions.transition.view,
                permission: 'fleet-ops view device-event',
                resizable: true,
            },
            {
                label: translate('fleetops-js.severity', 'Severity'),
                valuePath: 'severity',
                cellComponent: 'table/cell/status',
                filterOptions: severityOptions,
                resizable: true,
            },
            {
                label: translate('fleetops-js.message', 'Message'),
                valuePath: 'message',
                resizable: true,
            },
            {
                label: translate('fleetops-js.code', 'Code'),
                valuePath: 'code',
                resizable: true,
            },
            {
                label: translate('fleetops-js.processed', 'Processed'),
                valuePath: 'processedAt',
                sortParam: 'processed_at',
                resizable: true,
            },
            {
                label: translate('fleetops-js.occurred', 'Occurred'),
                valuePath: 'occurredAt',
                sortParam: 'occurred_at',
                resizable: true,
            },
            {
                label: '',
                cellComponent: 'table/cell/dropdown',
                ddButtonText: false,
                ddButtonIcon: 'ellipsis-h',
                ddButtonIconPrefix: 'fas',
                wrapperClass: 'flex items-center justify-end mx-2',
                sticky: 'right',
                width: 60,
                actions: [
                    {
                        label: translate('fleetops-js.view-event', 'View event'),
                        fn: this.deviceEventActions.panel?.view ?? this.deviceEventActions.transition.view,
                        permission: 'fleet-ops view device-event',
                    },
                    {
                        label: translate('fleetops-js.mark-processed', 'Mark processed'),
                        fn: this.markProcessed,
                        permission: 'fleet-ops update device-event',
                    },
                ],
            },
        ];
    }

    @action async markProcessed(deviceEvent) {
        await this.deviceEventActions.markProcessed(deviceEvent);
        await this.loadEvents.perform();
    }

    @action refreshEvents() {
        return this.loadEvents.perform();
    }

    @task *loadEvents() {
        if (!this.device?.id) {
            this.events = toRecentList();
            return;
        }

        const events = yield this.store.query('device-event', { device_uuid: this.device.id, limit: 10, sort: '-created_at' });
        this.events = toRecentList(events);
    }
}
