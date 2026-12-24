import Component from '@glimmer/component';
import { inject as service } from '@ember/service';
import isEmptyObject from '@fleetbase/ember-core/utils/is-empty-object';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class OrderDetailsMetadataComponent extends Component {
    @service orderActions;

    get emptyMetadata() {
        return isEmptyObject(this.args.resource.meta);
    }

    get actionButtons() {
        return [
            {
                type: 'default',
                text: translate('fleetops-js.edit', 'Edit'),
                icon: 'pencil',
                iconPrefix: 'fas',
                permission: 'fleet-ops update order',
                onClick: () => {
                    this.orderActions.editMetadata(this.args.resource);
                },
            },
        ];
    }
}
