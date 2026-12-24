import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { isArray } from '@ember/array';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class ManagementVehiclesIndexDetailsController extends Controller {
    @service vehicleActions;
    @service('universe/menu-service') menuService;
    @service hostRouter;
    @service intl;

    get tabs() {
        const registeredTabs = this.menuService.getMenuItems('fleet-ops:component:vehicle:details');
        return [
            {
                id: 'index',
                route: 'management.vehicles.index.details.index',
                label: translate('fleetops-js.overview', 'Overview'),
            },
            {
                id: 'positions',
                group: 'Live',
                route: 'management.vehicles.index.details.positions',
                label: translate('fleetops-js.positions', 'Positions'),
            },
            {
                id: 'devices',
                group: 'Assets',
                route: 'management.vehicles.index.details.devices',
                label: translate('fleetops-js.devices', 'Devices'),
            },
            {
                id: 'trailers',
                group: 'Assets',
                route: 'management.vehicles.index.details.trailers',
                label: this.intl.t('resource.trailers'),
            },
            {
                id: 'equipment',
                group: 'Assets',
                route: 'management.vehicles.index.details.equipment',
                label: this.intl.t('resource.equipment'),
            },
            {
                id: 'schedules',
                group: 'Upkeep',
                route: 'management.vehicles.index.details.schedules',
                label: translate('fleetops-js.schedules', 'Schedules'),
            },
            {
                id: 'work-orders',
                group: 'Upkeep',
                route: 'management.vehicles.index.details.work-orders',
                label: translate('fleetops-js.work-orders', 'Work Orders'),
            },
            {
                id: 'maintenance-history',
                group: 'Upkeep',
                route: 'management.vehicles.index.details.maintenance-history',
                label: translate('fleetops-js.maintenance', 'Maintenance'),
            },
            {
                id: 'inspections',
                group: 'Upkeep',
                route: 'management.vehicles.index.details.inspections',
                label: this.intl.t('resource.inspections'),
            },
            {
                id: 'documents',
                group: 'Records',
                route: 'management.vehicles.index.details.documents',
                label: this.intl.t('vehicle-documents.title'),
            },
            ...(isArray(registeredTabs) ? registeredTabs : []),
        ];
    }

    get actionButtons() {
        return [
            {
                icon: 'pencil',
                fn: () => this.hostRouter.transitionTo('console.fleet-ops.management.vehicles.index.edit', this.model),
                permission: 'fleet-ops update vehicle',
            },
            {
                id: 'more',
                // Actions dropdown — shared with the vehicle context panel
                icon: 'ellipsis-h',
                iconPrefix: 'fas',
                renderInPlace: true,
                items: this.vehicleActions.detailsMenuItems(this.model, {
                    onDeleted: () => this.hostRouter.transitionTo('console.fleet-ops.management.vehicles.index'),
                }),
            },
        ];
    }
}
