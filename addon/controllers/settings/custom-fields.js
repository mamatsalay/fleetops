import Controller from '@ember/controller';
import { inject as service } from '@ember/service';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class SettingsCustomFieldsController extends Controller {
    @service intl;
    get subjects() {
        return [
            {
                model: 'driver',
                type: 'fleet-ops:driver',
                label: translate('fleetops-js.driver', 'Driver'),
                groups: [],
            },
            {
                model: 'vehicle',
                type: 'fleet-ops:vehicle',
                label: translate('fleetops-js.vehicle', 'Vehicle'),
                groups: [],
            },
            {
                model: 'trailer',
                type: 'fleet-ops:trailer',
                label: this.intl.t('resource.trailer'),
                groups: [],
            },
            {
                model: 'contact',
                type: 'fleet-ops:contact',
                label: translate('fleetops-js.contact', 'Contact'),
                groups: [],
            },
            {
                model: 'vendor',
                type: 'fleet-ops:vendor',
                label: translate('fleetops-js.vendor', 'Vendor'),
                groups: [],
            },
            {
                model: 'place',
                type: 'fleet-ops:place',
                label: translate('fleetops-js.place', 'Place'),
                groups: [],
            },
            {
                model: 'entity',
                type: 'fleet-ops:entity',
                label: translate('fleetops-js.entity', 'Entity'),
                groups: [],
            },
            {
                model: 'fleet',
                type: 'fleet-ops:fleet',
                label: translate('fleetops-js.fleet', 'Fleet'),
                groups: [],
            },
            {
                model: 'issue',
                type: 'fleet-ops:issue',
                label: translate('fleetops-js.issue', 'Issue'),
                groups: [],
            },
            {
                model: 'fuel-report',
                type: 'fleet-ops:fuel-report',
                label: translate('fleetops-js.fuel-report', 'Fuel Report'),
                groups: [],
            },
        ];
    }
}
