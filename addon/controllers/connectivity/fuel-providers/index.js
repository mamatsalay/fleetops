import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { task } from 'ember-concurrency';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class ConnectivityFuelProvidersIndexController extends Controller {
    @service fetch;
    @service notifications;
    @service tableContext;
    @service fuelIntegrationActions;
    @service intl;
    @service modalsManager;

    @tracked queryParams = ['page', 'limit', 'sort', 'query', 'provider', 'status', 'environment'];
    @tracked page = 1;
    @tracked limit;
    @tracked sort = '-updated_at';
    @tracked query;
    @tracked provider;
    @tracked status;
    @tracked environment;
    @tracked table;
    @tracked providers = [];

    constructor() {
        super(...arguments);
        this.loadProviders.perform();
    }

    get actionButtons() {
        return [
            {
                icon: 'refresh',
                onClick: this.refresh,
                helpText: this.intl.t('common.reload'),
            },
            {
                icon: 'plus',
                text: translate('fleetops-js.connect-integration-2', 'Connect Integration'),
                type: 'primary',
                onClick: () => this.fuelIntegrationActions.transition.create(),
                permission: 'fleet-ops create fuel-provider-connection',
            },
        ];
    }

    get bulkActions() {
        const selected = this.tableContext.getSelectedRows();

        return [
            {
                label: translate('fleetops-js.sync-count-selected', 'Sync {count} selected', { count: selected.length }),
                fn: () => selected.forEach((connection) => this.syncConnection(connection)),
                permission: 'fleet-ops sync fuel-provider-connection',
            },
        ];
    }

    get columns() {
        return [
            {
                sticky: true,
                label: translate('fleetops-js.integration', 'Integration'),
                valuePath: 'displayName',
                sortParam: 'name',
                cellComponent: 'table/cell/anchor',
                action: this.openConnection,
                resizable: true,
                sortable: true,
                filterable: true,
                filterParam: 'query',
                filterComponent: 'filter/string',
            },
            {
                label: translate('fleetops-js.provider-key', 'Provider Key'),
                valuePath: 'provider',
                resizable: true,
                sortable: true,
                filterable: true,
                filterComponent: 'filter/string',
            },
            {
                label: translate('fleetops-js.status', 'Status'),
                valuePath: 'status',
                cellComponent: 'table/cell/status',
                resizable: true,
                sortable: true,
                filterable: true,
                filterComponent: 'filter/multi-option',
                filterOptions: ['configured', 'connected', 'active', 'error', 'disabled'],
            },
            {
                label: translate('fleetops-js.last-sync-2', 'Last Sync'),
                valuePath: 'lastSyncedAt',
                sortParam: 'last_synced_at',
                resizable: true,
                sortable: true,
            },
            {
                label: translate('fleetops-js.new-in-last-sync', 'New in last sync'),
                valuePath: 'lastImported',
                resizable: true,
                sortable: false,
            },
            {
                label: translate('fleetops-js.unmatched-in-last-sync', 'Unmatched in last sync'),
                valuePath: 'lastUnmatched',
                resizable: true,
                sortable: false,
            },
            {
                label: translate('fleetops-js.last-error', 'Last Error'),
                valuePath: 'last_error',
                resizable: true,
                hidden: true,
            },
            {
                label: '',
                cellComponent: 'table/cell/dropdown',
                ddButtonText: false,
                ddButtonIcon: 'ellipsis-h',
                ddButtonIconPrefix: 'fas',
                ddMenuLabel: 'Fuel Integration Actions',
                cellClassNames: 'overflow-visible',
                wrapperClass: 'flex items-center justify-end mx-2',
                sticky: 'right',
                width: 60,
                actions: [
                    { label: translate('fleetops-js.open-integration', 'Open Integration'), fn: this.openConnection, permission: 'fleet-ops view fuel-provider-connection' },
                    { label: translate('fleetops-js.edit-settings', 'Edit Settings'), fn: this.editConnection, permission: 'fleet-ops update fuel-provider-connection' },
                    { separator: true },
                    { label: translate('fleetops-js.test-connection', 'Test Connection'), fn: this.testConnection, permission: 'fleet-ops update fuel-provider-connection' },
                    { label: translate('fleetops-js.sync-transactions', 'Sync Transactions'), fn: this.syncConnection, permission: 'fleet-ops sync fuel-provider-connection' },
                ],
                sortable: false,
                filterable: false,
                resizable: false,
                searchable: false,
            },
        ];
    }

    @task *loadProviders() {
        try {
            this.providers = yield this.fetch.get('fuel-provider-connections/providers');
        } catch (error) {
            this.notifications.serverError(error);
        }
    }

    @action refresh() {
        this.target.send('refreshFuelConnections');
    }

    @action openConnection(connection) {
        return this.fuelIntegrationActions.transition.view(connection);
    }

    @action editConnection(connection) {
        return this.fuelIntegrationActions.transition.edit(connection);
    }

    @action testConnection(connection) {
        return this.modalsManager.show('modals/fuel-connection-diagnostics', {
            title: translate('fleetops-js.test-fuel-connection', 'Test Fuel Connection'),
            acceptButtonText: translate('fleetops-js.run-test', 'Run Test'),
            acceptButtonIcon: 'plug',
            declineButtonText: translate('fleetops-js.close', 'Close'),
            connection,
            onTested: () => connection.reload(),
        });
    }

    @action async syncConnection(connection) {
        try {
            await this.fetch.post(`fuel-provider-connections/${connection.id}/sync`, { async: true });
            this.notifications.success(translate('fleetops-js.fuel-transaction-sync-queued', 'Fuel transaction sync queued.'));
            await connection.reload();
        } catch (error) {
            this.notifications.serverError(error);
        }
    }
}
