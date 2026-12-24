import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { inject as service } from '@ember/service';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class ModalsIssueAssignComponent extends Component {
    @service notifications;

    @tracked options = {};
    @tracked issue;
    @tracked selectedAssignee;

    constructor(owner, { options }) {
        super(...arguments);
        this.options = options;
        this.issue = options.issue;
        this.selectedAssignee = this.issue?.assignee;
        this.setupOptions();
    }

    setupOptions() {
        this.options.title = translate('fleetops-js.assign-issue', 'Assign Issue');
        this.options.acceptButtonText = translate('fleetops-js.assign-issue', 'Assign Issue');
        this.options.acceptButtonIcon = 'user-check';
        this.options.confirm = async (modal) => {
            modal.startLoading();

            try {
                if (this.selectedAssignee?.type === 'customer') {
                    this.notifications.warning(translate('fleetops-js.customers-cannot-be-assigned-to-issues', 'Customers cannot be assigned to issues.'));
                    modal.stopLoading();
                    return;
                }

                this.issue.assignee = this.selectedAssignee;
                await this.issue.save();
                this.notifications.success(translate('fleetops-js.issue-assignment-updated', 'Issue assignment updated.'));

                if (typeof this.options.onSaved === 'function') {
                    await this.options.onSaved(this.issue);
                }

                modal.done();
            } catch (error) {
                this.notifications.serverError(error);
                modal.stopLoading();
            }
        };
    }
}
