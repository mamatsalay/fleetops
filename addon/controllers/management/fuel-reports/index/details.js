import Controller from '@ember/controller';
import { tracked } from '@glimmer/tracking';
import { inject as service } from '@ember/service';
import { isArray } from '@ember/array';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class ManagementFuelReportsIndexDetailsController extends Controller {
    @service hostRouter;
    @service('universe/menu-service') menuService;

    get tabs() {
        const registeredTabs = this.menuService.getMenuItems('fleet-ops:component:fuel-report:details');

        return [
            {
                route: 'management.fuel-reports.index.details.index',
                label: translate('fleetops-js.overview', 'Overview'),
            },
            ...(isArray(registeredTabs) ? registeredTabs : []),
        ];
    }

    @tracked actionButtons = [
        {
            icon: 'pencil',
            fn: () => this.hostRouter.transitionTo('console.fleet-ops.management.fuel-reports.index.edit', this.model),
        },
    ];
}
