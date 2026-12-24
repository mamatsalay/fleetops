import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { buildIdentityStub } from '../../../utils/identity-cell-resource';
import relationValue from '../../../utils/relation-value';
import { openTransactionAction } from '../../../utils/fuel-transaction';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class ManagementFuelTransactionsIndexController extends Controller {
    @service tableContext;
    @service modalsManager;
    @service notifications;
    @service hostRouter;
    @service('universe/resource-view-service') resourceView;

    /** query params, with the filter params of registered columns */
    @tracked queryParams = this.resourceView.queryParamsFor('fleet-ops', 'fuel-transaction', [
        'page',
        'limit',
        'sort',
        'query',
        'provider',
        'sync_status',
        'vehicle',
        'connection',
        'transaction_at',
    ]);
    @tracked page = 1;
    @tracked limit;
    @tracked sort = '-transaction_at';
    @tracked query;
    @tracked provider;
    @tracked sync_status;
    @tracked vehicle;
    @tracked connection;
    @tracked transaction_at;
    @tracked table;

    get hasFilters() {
        return Boolean(this.query || this.provider || this.sync_status || this.vehicle || this.transaction_at);
    }

    get hasRecords() {
        return Array.from(this.model ?? []).length > 0;
    }

    get emptyStateTitle() {
        if (this.sync_status === 'unmatched') {
            return translate('fleetops-js.no-unmatched-fuel-transactions', 'No unmatched fuel transactions');
        }

        if (this.connection) {
            return translate('fleetops-js.no-transactions-imported-for-this-integration', 'No transactions imported for this integration');
        }

        return translate('fleetops-js.no-fuel-transactions-imported-yet', 'No fuel transactions imported yet');
    }

    get emptyStateMessage() {
        if (this.sync_status === 'unmatched') {
            return translate('fleetops-js.fleet-ops-did-not-find-imported-provider', 'Fleet-Ops did not find imported provider bills that still need vehicle or trip matching.');
        }

        if (this.connection) {
            return translate('fleetops-js.run-a-sync-from-the-fuel-integration', 'Run a sync from the fuel integration detail page to import provider bills into this ledger.');
        }

        return translate(
            'fleetops-js.connect-petroapp-or-another-fuel-integration-the',
            'Connect PetroApp or another fuel integration, then run a transaction sync. Imported provider bills appear here before linked Fuel Reports are created.'
        );
    }

    get actionButtons() {
        return [
            {
                id: 'refresh',
                icon: 'refresh',
                onClick: this.refresh,
                helpText: translate('fleetops-js.refresh', 'Refresh'),
            },
            {
                id: 'fuel-integrations',
                icon: 'gas-pump',
                text: translate('fleetops-js.fuel-integrations', 'Fuel Integrations'),
                onClick: () => this.hostRouter.transitionTo('console.fleet-ops.connectivity.fuel-providers.index'),
                permission: 'fleet-ops list fuel-provider-connection',
            },
        ];
    }

    @action refresh() {
        this.target.send('refreshTransactions');
    }

    get bulkActions() {
        const selected = this.tableContext.getSelectedRows();

        return [
            {
                id: 'bulk-reprocess',
                label: translate('fleetops-js.reprocess-count-selected', 'Reprocess {count} selected', { count: selected.length }),
                fn: () => this.confirmAction('reprocess', selected),
                permission: 'fleet-ops update fuel-provider-transaction',
            },
        ];
    }

    get columns() {
        return [
            {
                id: 'provider-transaction-id',
                sticky: true,
                label: translate('fleetops-js.transaction', 'Transaction'),
                valuePath: 'provider_transaction_id',
                cellComponent: 'cell/fuel-provider-transaction-identity',
                action: this.openDetails,
                resizable: true,
                sortable: true,
                filterable: true,
                filterParam: 'query',
                filterComponent: 'filter/string',
            },
            {
                id: 'provider',
                label: translate('fleetops-js.provider', 'Provider'),
                valuePath: 'provider',
                resizable: true,
                sortable: true,
                filterable: true,
                filterComponent: 'filter/string',
            },
            {
                id: 'sync-status',
                label: translate('fleetops-js.status', 'Status'),
                valuePath: 'sync_status',
                cellComponent: 'fuel-transaction-status',
                resizable: true,
                sortable: true,
                filterable: true,
                filterComponent: 'filter/multi-option',
                filterOptions: ['imported', 'matched', 'unmatched', 'reviewed', 'ignored', 'duplicate', 'error'],
            },
            {
                id: 'vehicle-name',
                label: translate('fleetops-js.vehicle', 'Vehicle'),
                valuePath: 'vehicle_name',
                cellComponent: 'cell/vehicle-identity',
                permission: 'fleet-ops view vehicle',
                resourcePath: (transaction) => relationValue(transaction, 'vehicle') ?? buildIdentityStub(transaction, { type: 'vehicle', load: () => transaction.get('vehicle') }),
                resizable: true,
                sortable: false,
                filterable: true,
                filterParam: 'vehicle',
                filterComponent: 'filter/model',
                model: 'vehicle',
                modelNamePath: 'displayName',
            },
            {
                id: 'vehicle-card-id',
                label: translate('fleetops-js.card-internal', 'Card / Internal'),
                valuePath: 'vehicle_card_id',
                resizable: true,
            },
            {
                id: 'trip-number',
                label: translate('fleetops-js.trip', 'Trip'),
                valuePath: 'trip_number',
                resizable: true,
                hidden: true,
            },
            {
                id: 'station-name',
                label: translate('fleetops-js.station', 'Station'),
                valuePath: 'station_name',
                resizable: true,
            },
            {
                id: 'volume',
                label: translate('fleetops-js.liters', 'Liters'),
                valuePath: 'volume',
                resizable: true,
                sortable: true,
            },
            {
                id: 'amount',
                label: translate('fleetops-js.amount', 'Amount'),
                valuePath: 'amount',
                cellComponent: 'table/cell/currency',
                resizable: true,
                sortable: true,
            },
            {
                id: 'fuel-report-id',
                label: translate('fleetops-js.fuel-report', 'Fuel Report'),
                valuePath: 'fuel_report_id',
                cellComponent: 'cell/fuel-report-identity',
                resourcePath: (transaction) =>
                    relationValue(transaction, 'fuel_report') ??
                    buildIdentityStub(transaction, { type: 'fuel-report', nameKey: 'fuel_report_id', load: () => transaction.get('fuel_report') }),
                resizable: true,
            },
            {
                id: 'transaction-at',
                label: translate('fleetops-js.date', 'Date'),
                valuePath: 'transactionAt',
                sortParam: 'transaction_at',
                resizable: true,
                sortable: true,
                filterable: true,
                filterParam: 'transaction_at',
                filterComponent: 'filter/date',
            },
            {
                id: 'row-actions',
                label: '',
                cellComponent: 'table/cell/dropdown',
                ddButtonText: false,
                ddButtonIcon: 'ellipsis-h',
                ddButtonIconPrefix: 'fas',
                ddMenuLabel: 'Fuel Transaction Actions',
                cellClassNames: 'overflow-visible',
                wrapperClass: 'flex items-center justify-end mx-2',
                sticky: 'right',
                width: 60,
                actions: [
                    { id: 'open-details', label: translate('fleetops-js.review-details', 'Review Details'), fn: this.openDetails, permission: 'fleet-ops view fuel-provider-transaction' },
                    {
                        id: 'open-fuel-report',
                        label: translate('fleetops-js.open-fuel-report', 'Open Fuel Report'),
                        fn: this.openFuelReport,
                        isVisible: (transaction) => Boolean(transaction.fuel_report_id),
                        permission: 'fleet-ops view fuel-report',
                    },
                    { separator: true },
                    {
                        id: 'match-vehicle',
                        label: translate('fleetops-js.match-to-vehicle', 'Match to Vehicle'),
                        fn: this.matchVehicle,
                        permission: 'fleet-ops update fuel-provider-transaction',
                    },
                    { id: 'match-order', label: translate('fleetops-js.match-to-order', 'Match to Order'), fn: this.matchOrder, permission: 'fleet-ops update fuel-provider-transaction' },
                    {
                        id: 'reprocess',
                        label: translate('fleetops-js.reprocess-rematch', 'Reprocess / Rematch'),
                        fn: (transaction) => this.confirmAction('reprocess', transaction),
                        permission: 'fleet-ops update fuel-provider-transaction',
                    },
                    {
                        id: 'ignore',
                        label: translate('fleetops-js.ignore-transaction', 'Ignore Transaction'),
                        fn: (transaction) => this.confirmAction('ignored', transaction),
                        permission: 'fleet-ops review fuel-provider-transaction',
                    },
                    {
                        id: 'mark-reviewed',
                        label: translate('fleetops-js.mark-reviewed', 'Mark Reviewed'),
                        fn: (transaction) => this.confirmAction('reviewed', transaction),
                        permission: 'fleet-ops review fuel-provider-transaction',
                    },
                ],
                sortable: false,
                filterable: false,
                resizable: false,
                searchable: false,
            },
        ];
    }

    @action openDetails(transaction) {
        return this.hostRouter.transitionTo('console.fleet-ops.management.fuel-transactions.index.details', transaction);
    }

    @action openFuelReport(transaction) {
        if (!transaction?.fuel_report_id) {
            this.notifications.info(translate('fleetops-js.this-transaction-does-not-have-a-linked', 'This transaction does not have a linked Fuel Report yet.'));
            return;
        }

        return this.hostRouter.transitionTo('console.fleet-ops.management.fuel-reports.index.details', transaction.fuel_report_id);
    }

    @action matchVehicle(transaction) {
        return this.confirmAction('vehicle', transaction);
    }

    @action matchOrder(transaction) {
        return this.confirmAction('order', transaction);
    }

    @action confirmAction(mode, transactions) {
        return openTransactionAction(this.modalsManager, mode, transactions, this.refresh);
    }
}
