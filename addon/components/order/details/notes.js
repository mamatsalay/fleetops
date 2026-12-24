import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { inject as service } from '@ember/service';
import { action } from '@ember/object';
import { task } from 'ember-concurrency';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class OrderDetailsNotesComponent extends Component {
    @service intl;
    @service notifications;
    @tracked isEditing = false;

    /* eslint-disable ember/no-side-effects */
    get actionButtons() {
        return [
            {
                type: 'default',
                text: translate('fleetops-js.edit', 'Edit'),
                icon: 'pencil',
                iconPrefix: 'fas',
                permission: 'fleet-ops update order',
                disabled: this.isEditing === true,
                onClick: () => {
                    this.isEditing = true;
                },
            },
        ];
    }

    @task *save() {
        try {
            yield this.args.resource.persistProperty('notes', this.args.resource.notes);
            this.notifications.success(this.intl.t('order.fields.order-notes-updated'));
            this.isEditing = false;
        } catch (error) {
            this.notifications.serverError(error);
        }
    }

    @action stopEditing() {
        this.isEditing = false;
    }
}
