import Component from '@glimmer/component';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class CellTelematicStatusComponent extends Component {
    get status() {
        return this.args.row?.status;
    }

    get badgeStatus() {
        switch (this.status) {
            case 'active':
            case 'connected':
                return 'success';
            case 'synchronizing':
                return 'info';
            case 'error':
            case 'degraded':
            case 'disconnected':
                return 'warning';
            default:
                return this.status ?? 'default';
        }
    }

    get label() {
        switch (this.status) {
            case 'active':
            case 'connected':
                return 'Connected';
            case 'synchronizing':
                return 'Syncing';
            case 'initialized':
                return translate('fleetops-js.not-tested', 'Not tested');
            case 'error':
                return translate('fleetops-js.needs-attention', 'Needs attention');
            default:
                return this.status ?? 'Unknown';
        }
    }
}
