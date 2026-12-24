import Controller from '@ember/controller';
import { tracked } from '@glimmer/tracking';
import { inject as service } from '@ember/service';
import { isArray } from '@ember/array';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class ManagementVendorsIndexDetailsController extends Controller {
    @service hostRouter;
    @service('universe/menu-service') menuService;

    get tabs() {
        const registeredTabs = this.menuService.getMenuItems('fleet-ops:component:vendor:details');

        return [
            {
                route: 'management.vendors.index.details.index',
                label: translate('fleetops-js.overview', 'Overview'),
            },
            {
                route: 'management.vendors.index.details.personnel',
                label: translate('fleetops-js.personnel', 'Personnel'),
            },
            ...(isArray(registeredTabs) ? registeredTabs : []),
        ];
    }

    @tracked actionButtons = [
        {
            icon: 'pencil',
            fn: () => this.hostRouter.transitionTo('console.fleet-ops.management.vendors.index.edit', this.model),
        },
    ];
}
