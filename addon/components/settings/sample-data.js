import Component from '@glimmer/component';
import { inject as service } from '@ember/service';
import { action } from '@ember/object';
import { next } from '@ember/runloop';
import translate from '@fleetbase/ember-ui/utils/translate';

/**
 * Settings > Sample data: what it adds, who sees it, and adding or removing it.
 * The welcome card and the sample banner use the same service.
 */
export default class SettingsSampleDataComponent extends Component {
    @service sampleData;
    @service gettingStarted;
    @service modalsManager;
    @service notifications;

    constructor() {
        super(...arguments);
        // After this render: the load changes task state that this render may already have read.
        next(this, () => {
            if (!this.isDestroying && !this.isDestroyed) {
                this.sampleData.load.perform();
            }
        });
    }

    get rows() {
        const counts = this.sampleData.added ? this.sampleData.counts : { drivers: 3, vehicles: 3, orders: 6, customers: 2 };
        return [
            {
                label: translate('fleetops-js.drivers', 'Drivers'),
                value: counts.drivers,
                sub: translate('fleetops-js.they-drive-on-the-map-with-no', 'They drive on the map, with no phones and no sign-in'),
            },
            { label: translate('fleetops-js.vehicles', 'Vehicles'), value: counts.vehicles, sub: translate('fleetops-js.one-for-each-driver', 'One for each driver') },
            {
                label: translate('fleetops-js.orders', 'Orders'),
                value: counts.orders,
                sub: translate('fleetops-js.done-on-the-way-waiting-and-not', 'Done, on the way, waiting and not yet assigned'),
            },
            { label: translate('fleetops-js.customers', 'Customers'), value: counts.customers, sub: translate('fleetops-js.nobody-gets-texts-or-emails', 'Nobody gets texts or emails') },
        ];
    }

    @action showSetup() {
        this.gettingStarted.showSetup();
        this.notifications.success(translate('fleetops-js.the-set-up-list-is-back-under', 'The set-up list is back, under the top bar in Fleet-Ops.'));
    }

    @action async add() {
        try {
            await this.sampleData.add.perform();
            this.notifications.success(translate('fleetops-js.sample-data-added-open-the-map-to', 'Sample data added. Open the map to watch it move.'));
        } catch (error) {
            this.notifications.error(translate('fleetops-js.the-sample-data-did-not-load-nothing', 'The sample data did not load. Nothing was added.'));
        }
    }

    @action confirmRemove() {
        const counts = this.sampleData.counts;
        this.modalsManager.confirm({
            title: translate('fleetops-js.remove-the-sample-data', 'Remove the sample data?'),
            body: translate(
                'fleetops-js.drivers-drivers-vehicles-vehicles-orders-orders',
                '{drivers} drivers, {vehicles} vehicles, {orders} orders, {customers} customers and their history go. Everything you made stays.',
                { drivers: counts.drivers, vehicles: counts.vehicles, orders: counts.orders, customers: counts.customers }
            ),
            acceptButtonText: translate('fleetops-js.remove-sample-data', 'Remove sample data'),
            acceptButtonType: 'danger',
            declineButtonText: translate('fleetops-js.keep-it-for-now', 'Keep it for now'),
            confirm: async (modal) => {
                modal.startLoading();
                try {
                    await this.sampleData.remove.perform();
                    this.notifications.success(translate('fleetops-js.sample-data-removed', 'Sample data removed'));
                    modal.done();
                } catch (error) {
                    modal.stopLoading();
                    this.notifications.serverError(error);
                }
            },
        });
    }
}
