import Component from '@glimmer/component';
import { transactionStatuses } from '../utils/fuel-transaction';
import translate from '@fleetbase/ember-ui/utils/translate';

export default class FuelTransactionStatusComponent extends Component {
    get status() {
        return transactionStatuses[this.args.status ?? this.args.value] ?? { label: translate('fleetops-js.unknown', 'Unknown'), tone: 'default' };
    }
}
