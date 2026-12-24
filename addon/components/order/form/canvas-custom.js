import Component from '@glimmer/component';
import missingCustomFields from '../../../utils/missing-custom-fields';
import translate from '@fleetbase/ember-ui/utils/translate';

/**
 * F1 · The order type's own fields.
 *
 * - `@manager`: the custom fields manager; `@subject`: whose values they start with
 * - `@section`, `@onToggle(section)`; `@was`: those changed, of an order being edited
 */
export default class OrderFormCanvasCustomComponent extends Component {
    get groups() {
        return this.args.manager?.customFieldGroups ?? [];
    }

    get title() {
        const [group, ...others] = this.groups;
        return others.length ? translate('fleetops-js.custom-fields', 'Custom fields') : (group?.name ?? translate('fleetops-js.custom-fields', 'Custom fields'));
    }

    get needs() {
        const count = missingCustomFields(this.args.manager).length;
        return count ? translate('fleetops-js.count-required', '{count} required', { count }) : null;
    }

    get line() {
        const count = this.groups.reduce((total, group) => total + (group.customFields?.length ?? 0), 0);
        return `${count} ${count === 1 ? 'field' : 'fields'}`;
    }
}
