import Route from '@ember/routing/route';
import { inject as service } from '@ember/service';
import { action } from '@ember/object';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class HomeRoute extends Route {
    /**
     * Inject the `loader` service.
     *
     * @var {Service}
     */
    @service loader;

    @action loading(transition) {
        const loader = this.loader.show({ loadingMessage: translate('fleetops-js.loading-fleet-ops', 'Loading Fleet-Ops...') });

        transition.finally(() => {
            this.loader.removeLoader(loader);
        });
    }
}
