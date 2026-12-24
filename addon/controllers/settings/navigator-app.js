import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { task } from 'ember-concurrency';
import translate from '@fleetbase/ember-ui/utils/translate';

const TABS = [
    {
        id: 'driver-experience',
        get label() {
            return translate('fleetops-js.driver-experience', 'Driver experience');
        },
    },
    {
        id: 'onboarding',
        get label() {
            return translate('fleetops-js.onboarding-and-join', 'Onboarding and join');
        },
    },
    {
        id: 'item-editing',
        get label() {
            return translate('fleetops-js.item-editing', 'Item editing');
        },
    },
    {
        id: 'app-version',
        get label() {
            return translate('fleetops-js.app-version', 'App version');
        },
    },
    {
        id: 'review-access',
        get label() {
            return translate('fleetops-js.review-access', 'Review access');
        },
    },
];

/**
 * Settings › Navigator app (NV2/NV3), in tabs kept in the `tab` query param. Each section loads and saves its own settings; they register here
 * so the settings bar saves and discards the whole page at once (saveForPage and reload).
 */
export default class SettingsNavigatorAppController extends Controller {
    @service notifications;
    @service intl;
    @service currentUser;

    queryParams = ['tab'];
    @tracked tab = null;
    tabs = TABS;

    sections = new Set();

    get currentTab() {
        return TABS.some((tab) => tab.id === this.tab) ? this.tab : TABS[0].id;
    }

    @action setTab(id) {
        this.tab = id === TABS[0].id ? null : id;
    }

    @action registerSection(component, previous) {
        if (component) {
            this.sections.add(component);
        } else if (previous) {
            this.sections.delete(previous);
        }
    }

    @task *saveSettings() {
        const results = yield Promise.allSettled([...this.sections].map((section) => section.saveForPage()));
        if (results.every((result) => result.status === 'fulfilled')) {
            this.notifications.success(this.intl.t('navigator-app-display-settings.saved'));
        }
    }

    @action discardSettings() {
        return Promise.all([...this.sections].map((section) => section.reload()));
    }
}
