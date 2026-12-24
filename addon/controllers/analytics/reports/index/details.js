import Controller from '@ember/controller';
import { tracked } from '@glimmer/tracking';
import { inject as service } from '@ember/service';
import { isArray } from '@ember/array';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class AnalyticsReportsIndexDetailsController extends Controller {
    @service hostRouter;
    @service('universe/menu-service') menuService;

    get tabs() {
        const registeredTabs = this.menuService.getMenuItems('fleet-ops:component:report:details');

        return [
            {
                route: 'analytics.reports.index.details.index',
                label: translate('fleetops-js.overview', 'Overview'),
            },
            {
                route: 'analytics.reports.index.details.result',
                label: translate('fleetops-js.result', 'Result'),
                icon: 'table',
            },
            ...(isArray(registeredTabs) ? registeredTabs : []),
        ];
    }

    @tracked actionButtons = [
        {
            icon: 'pencil',
            fn: () => this.hostRouter.transitionTo('console.fleet-ops.analytics.reports.index.edit', this.model),
        },
    ];
}
