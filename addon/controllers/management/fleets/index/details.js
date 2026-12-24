import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { isArray } from '@ember/array';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class ManagementFleetsIndexDetailsController extends Controller {
    @service('universe/menu-service') menuService;
    @service fleetActions;
    @service hostRouter;
    @service intl;

    get tabs() {
        const registeredTabs = this.menuService.getMenuItems('fleet-ops:component:fleet:details');
        return [
            {
                route: 'management.fleets.index.details.index',
                label: translate('fleetops-js.overview', 'Overview'),
            },
            {
                route: 'management.fleets.index.details.vehicles',
                label: translate('fleetops-js.vehicles', 'Vehicles'),
            },
            {
                route: 'management.fleets.index.details.drivers',
                label: this.intl.t('menu.drivers'),
            },
            ...(isArray(registeredTabs) ? registeredTabs : []),
        ];
    }

    get actionButtons() {
        return [
            {
                icon: 'pencil',
                fn: () => this.hostRouter.transitionTo('console.fleet-ops.management.fleets.index.edit', this.model),
                permission: 'fleet-ops update fleet',
            },
            {
                id: 'more',
                icon: 'ellipsis-h',
                iconPrefix: 'fas',
                renderInPlace: true,
                items: this.fleetActions.detailsMenuItems(this.model),
            },
        ];
    }
}
