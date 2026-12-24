import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { inject as service } from '@ember/service';
import { action } from '@ember/object';
import { task, rawTimeout } from 'ember-concurrency';
import { bookingStatus, carrierMoney, carrierTime } from '../../utils/carrier-format';
import translate from '@fleetbase/ember-ui/utils/translate';

const CAPABILITY_WORDS = {
    rates: 'prices',
    book: 'booking',
    cancel: 'cancelling',
    track: 'tracking',
    webhooks: 'live updates',
    live_position: 'driver on the map',
    multi_stop: 'several stops',
    proof_of_delivery: 'proof of delivery',
    labels: 'labels',
    pickup: 'pickups',
};
const ACCOUNT_STATES = {
    connected: {
        get label() {
            return translate('fleetops-js.connected', 'Connected');
        },
        tone: 'success',
    },
    failed: {
        get label() {
            return translate('fleetops-js.not-working', 'Not working');
        },
        tone: 'danger',
    },
    untested: {
        get label() {
            return translate('fleetops-js.not-tested', 'Not tested');
        },
        tone: 'neutral',
    },
    off: {
        get label() {
            return translate('fleetops-js.turned-off', 'Turned off');
        },
        tone: 'neutral',
    },
    missing: {
        get label() {
            return translate('fleetops-js.extension-not-installed', 'Extension not installed');
        },
        tone: 'warning',
    },
};
const PICKS = { cheapest: 'The cheapest', fastest: 'The fastest', first: 'The first that can' };
const REFRESH_MS = 30000;

/**
 * Carriers: who is out with a carrier now, what a rule wants a yes for, the accounts and the overflow rules.
 * A stat strip, four tabs, and the carriers that are installed in a rail.
 */
export default class CarrierHubComponent extends Component {
    @service carrierDispatch;
    @service notifications;
    @service modalsManager;
    @service hostRouter;
    @service abilities;

    @tracked tab = 'bookings';
    @tracked page = null;
    @tracked bookings = [];
    @tracked summary = null;
    @tracked approvals = [];
    @tracked rules = [];
    @tracked loadError = null;
    @tracked days = 1;
    @tracked query = '';
    @tracked statusFilter = '';
    @tracked accountForm = null;
    @tracked ruleForm = null;
    @tracked busy = null;

    constructor() {
        super(...arguments);
        this.load.perform();
        this.poll.perform();
    }

    @task({ restartable: true }) *load() {
        try {
            const [page, list, approvals, rules] = yield Promise.all([
                this.carrierDispatch.page(),
                this.carrierDispatch.bookings({ days: this.days, query: this.query, status: this.statusFilter }),
                this.carrierDispatch.approvals(),
                this.carrierDispatch.rules(),
            ]);
            this.page = page;
            this.bookings = list.bookings ?? [];
            this.summary = list.summary ?? null;
            this.approvals = approvals.approvals ?? [];
            this.rules = rules.rules ?? [];
            this.loadError = null;
        } catch (error) {
            this.loadError = this.carrierDispatch.reason(error, 'The carriers could not be loaded.');
        }
    }

    /** Bookings move by themselves: the lists are read again every half minute while the page is open. */
    @task *poll() {
        while (true) {
            // rawTimeout: a plain timer, so a test's settled() does not wait on the next refresh
            yield rawTimeout(REFRESH_MS);
            if (!this.accountForm && !this.ruleForm && !document.hidden) {
                yield this.load.perform();
            }
        }
    }

    get canChange() {
        return this.abilities.can('fleet-ops update carrier');
    }

    get canBook() {
        return this.abilities.can('fleet-ops book-with carrier');
    }

    get isReady() {
        return this.page?.is_ready !== false;
    }

    get tabs() {
        return [
            { id: 'bookings', label: translate('fleetops-js.bookings', 'Bookings') },
            { id: 'approvals', label: translate('fleetops-js.waiting-for-a-yes', 'Waiting for a yes'), count: this.approvals.length },
            { id: 'accounts', label: translate('fleetops-js.accounts', 'Accounts'), count: this.accounts.length },
            { id: 'rules', label: translate('fleetops-js.overflow-rules', 'Overflow rules'), count: this.rules.length },
        ].map((tab) => ({ ...tab, isOn: tab.id === this.tab }));
    }

    get stats() {
        const summary = this.summary ?? {};
        const { currency } = summary;
        return [
            {
                label: translate('fleetops-js.with-carriers-now', 'With carriers now'),
                value: summary.out_now ?? 0,
                help: summary.finding
                    ? translate('fleetops-js.finding-still-finding-a-driver', '{finding} still finding a driver', { finding: summary.finding })
                    : translate('fleetops-js.all-have-a-driver-or-are-on', 'All have a driver or are on the way'),
            },
            {
                label: translate('fleetops-js.waiting-for-a-yes', 'Waiting for a yes'),
                value: this.approvals.length,
                help: this.approvals.length
                    ? translate('fleetops-js.a-rule-may-not-book-these-alone', 'A rule may not book these alone')
                    : translate('fleetops-js.nothing-to-decide', 'Nothing to decide'),
                isWarning: this.approvals.length > 0,
                tab: 'approvals',
            },
            {
                label:
                    this.days === 1
                        ? translate('fleetops-js.paid-to-carriers-today', 'Paid to carriers today')
                        : translate('fleetops-js.paid-to-carriers-days-days', 'Paid to carriers, {days} days', { days: this.days }),
                value: carrierMoney(summary.spent ?? 0, currency),
                help: translate('fleetops-js.carriermoney-margin', '{carrierMoney} margin', { carrierMoney: carrierMoney(summary.margin ?? 0, currency) }),
            },
            {
                label: translate('fleetops-js.on-time-30-days', 'On time, 30 days'),
                value: summary.on_time === null || summary.on_time === undefined ? '—' : `${summary.on_time}%`,
                help: summary.cancelled
                    ? translate('fleetops-js.cancelled-cancelled-by-a-carrier', '{cancelled} cancelled by a carrier', { cancelled: summary.cancelled })
                    : translate('fleetops-js.none-cancelled-by-a-carrier', 'None cancelled by a carrier'),
                isWarning: Boolean(summary.cancelled),
            },
        ];
    }

    row(booking) {
        const status = bookingStatus(booking.status, booking);
        return {
            ...booking,
            statusLabel: status.label,
            tone: status.tone,
            costText: carrierMoney(booking.cost, booking.currency),
            quoteText: carrierMoney(booking.customer_price, booking.currency),
            marginText: carrierMoney(booking.margin, booking.currency),
            arrives: carrierTime(booking.arrives_at) || '—',
            booked: carrierTime(booking.created_at),
            driverName: booking.driver?.name ?? '—',
            by: booking.booked_by === 'rule' ? 'Rule' : 'Dispatcher',
        };
    }

    get bookingRows() {
        return this.bookings.filter((booking) => !booking.is_proposal && booking.status !== 'skipped').map((booking) => this.row(booking));
    }

    get approvalRows() {
        return this.approvals.map((booking) => this.row(booking));
    }

    get carriers() {
        return (this.page?.carriers ?? []).map((carrier) => ({
            ...carrier,
            kindName: carrier.kind === 'courier' ? 'Courier' : 'Parcel carrier',
            does: (carrier.capabilities ?? [])
                .map((one) => CAPABILITY_WORDS[one])
                .filter(Boolean)
                .join(', '),
        }));
    }

    get accounts() {
        return (this.page?.accounts ?? []).map((account) => {
            const key = account.is_missing ? 'missing' : !account.is_enabled || !account.fleetops?.is_on ? 'off' : account.status;
            const state = ACCOUNT_STATES[key] ?? ACCOUNT_STATES.untested;
            const { markup_percent: percent, markup_min: least } = account.fleetops ?? {};
            return {
                ...account,
                state,
                markup: percent || least ? [percent ? `${percent}%` : null, least ? `at least ${carrierMoney(least)}` : null].filter(Boolean).join(', ') : 'None',
                said: account.status_message ?? '',
            };
        });
    }

    get ruleRows() {
        const names = new Map((this.page?.accounts ?? []).map((account) => [account.id, account.name]));
        return this.rules.map((rule) => {
            const only = rule.conditions ?? {};
            const narrowed = [
                only.order_types?.length ? only.order_types.join(', ') : null,
                only.max_weight ? `up to ${only.max_weight} kg` : null,
                only.from || only.until ? `${only.from ?? '00:00'}–${only.until ?? '24:00'}` : null,
            ].filter(Boolean);
            return {
                ...rule,
                when: `After ${rule.wait_minutes} min without a driver${narrowed.length ? ` · ${narrowed.join(' · ')}` : ''}`,
                to: `${PICKS[rule.pick] ?? rule.pick} of ${rule.accounts.length ? rule.accounts.map((id) => names.get(id) ?? 'a removed account').join(', ') : 'every account'}`,
                limit: rule.approval_limit === null ? 'Asks every time' : `Books alone up to ${carrierMoney(rule.approval_limit, rule.currency)}`,
                budget: rule.daily_budget === null ? 'No ceiling' : `${carrierMoney(rule.spent_today, rule.currency)} of ${carrierMoney(rule.daily_budget, rule.currency)}`,
            };
        });
    }

    get dayOptions() {
        return [1, 7, 30].map((days) => ({
            days,
            label: days === 1 ? translate('fleetops-js.today', 'Today') : translate('fleetops-js.days-days', '{days} days', { days }),
            isOn: days === this.days,
        }));
    }

    @action show(tab) {
        this.tab = tab;
    }

    @action runStat(stat) {
        if (stat.tab) {
            this.tab = stat.tab;
        }
    }

    @action setDays(days) {
        this.days = days;
        this.load.perform();
    }

    @action search(event) {
        this.query = event.target.value;
        this.load.perform();
    }

    @action filterStatus(event) {
        this.statusFilter = event.target.value;
        this.load.perform();
    }

    @action openOrder(booking) {
        if (booking.order) {
            this.hostRouter.transitionTo('console.fleet-ops.operations.orders.index.details', booking.order);
        }
    }

    // Accounts

    @action connect(carrier) {
        this.accountForm = { carrier, account: null };
    }

    @action editAccount(account) {
        const carrier = (this.page?.carriers ?? []).find((one) => one.key === account.carrier);
        if (carrier) {
            this.accountForm = { carrier, account };
        }
    }

    @action closeAccountForm(saved) {
        this.accountForm = null;
        if (saved) {
            this.carrierDispatch.changed();
            this.load.perform();
        }
    }

    @action async testAccount(account) {
        this.busy = account.id;
        try {
            const { account: tested } = await this.carrierDispatch.testAccount(account.id);
            if (tested?.status === 'connected') {
                this.notifications.success(translate('fleetops-js.account-is-connected', '{account} is connected.', { account: account.name }));
            } else {
                this.notifications.warning(`${account.name}: ${tested?.status_message ?? 'the connection could not be tested.'}`);
            }
            await this.load.perform();
        } catch (error) {
            this.notifications.error(this.carrierDispatch.reason(error));
        } finally {
            this.busy = null;
        }
    }

    @action async turnAccount(account) {
        const isOn = !(account.is_enabled && account.fleetops?.is_on);
        try {
            await this.carrierDispatch.saveAccount({ fleetops: { is_on: isOn } }, account.id);
            this.notifications.success(`${account.name} is turned ${isOn ? 'on' : 'off'} for Fleet-Ops.`);
            await this.load.perform();
        } catch (error) {
            this.notifications.error(this.carrierDispatch.reason(error));
        }
    }

    @action removeAccount(account) {
        this.modalsManager.confirm({
            title: translate('fleetops-js.remove-account', 'Remove {account}?', { account: account.name }),
            body: account.open
                ? translate('fleetops-js.open-of-its-bookings-are-still-open', '{open} of its bookings are still open. They stay with the carrier, and Fleet-Ops stops following them.', {
                      open: account.open,
                  })
                : translate('fleetops-js.its-keys-are-deleted-bookings-it-made', 'Its keys are deleted. Bookings it made stay in the list.'),
            acceptButtonText: translate('fleetops-js.remove-account-2', 'Remove account'),
            acceptButtonScheme: 'danger',
            confirm: async (modal) => {
                modal.startLoading();
                try {
                    await this.carrierDispatch.removeAccount(account.id);
                    this.notifications.success(translate('fleetops-js.account-removed', '{account} removed.', { account: account.name }));
                    await this.load.perform();
                } catch (error) {
                    this.notifications.error(this.carrierDispatch.reason(error));
                }
                modal.done();
            },
        });
    }

    // Bookings

    @action async refreshBooking(booking) {
        this.busy = booking.id;
        try {
            await this.carrierDispatch.refresh(booking.id);
            await this.load.perform();
        } catch (error) {
            this.notifications.error(this.carrierDispatch.reason(error));
        } finally {
            this.busy = null;
        }
    }

    @action cancelBooking(booking) {
        this.modalsManager.confirm({
            title: translate('fleetops-js.cancel-the-booking-with-carriername', 'Cancel the booking with {carriername}?', { carriername: booking.carrier_name }),
            body: translate(
                'fleetops-js.the-carrier-is-told-to-call-it',
                'The carrier is told to call it off. It may charge a fee when a driver is on the way already. The order goes back to waiting for a driver.'
            ),
            acceptButtonText: translate('fleetops-js.cancel-booking', 'Cancel booking'),
            acceptButtonScheme: 'danger',
            declineButtonText: translate('fleetops-js.keep-it', 'Keep it'),
            confirm: async (modal) => {
                modal.startLoading();
                try {
                    await this.carrierDispatch.cancel(booking.id);
                    this.notifications.success(
                        translate('fleetops-js.the-booking-with-carriername-is-cancelled', 'The booking with {carriername} is cancelled.', { carriername: booking.carrier_name })
                    );
                    this.carrierDispatch.changed();
                    await this.load.perform();
                } catch (error) {
                    this.notifications.error(this.carrierDispatch.reason(error));
                }
                modal.done();
            },
        });
    }

    // A rule's proposals

    @action async approve(proposal) {
        this.busy = proposal.id;
        try {
            await this.carrierDispatch.approve(proposal.id);
            this.notifications.success(translate('fleetops-js.booked-with-carriername', 'Booked with {carriername}.', { carriername: proposal.carrier_name }));
            this.carrierDispatch.changed();
        } catch (error) {
            if (error?.price_changed) {
                const rate = error.offer?.rates?.[0];
                this.notifications.warning(
                    translate(
                        'fleetops-js.carriername-now-asks-carriermoney-nothing-was-bo',
                        '{carriername} now asks {carrierMoney}. Nothing was booked: say yes again to book at that price.',
                        { carriername: proposal.carrier_name, carrierMoney: carrierMoney(rate?.amount, rate?.currency) }
                    )
                );
            } else {
                this.notifications.error(this.carrierDispatch.reason(error));
            }
        } finally {
            this.busy = null;
            await this.load.perform();
        }
    }

    @action async skip(proposal) {
        this.busy = proposal.id;
        try {
            await this.carrierDispatch.skip(proposal.id);
            await this.load.perform();
        } catch (error) {
            this.notifications.error(this.carrierDispatch.reason(error));
        } finally {
            this.busy = null;
        }
    }

    // Rules

    @action newRule() {
        this.ruleForm = { rule: null };
    }

    @action editRule(rule) {
        this.ruleForm = { rule };
    }

    @action closeRuleForm(saved) {
        this.ruleForm = null;
        if (saved) {
            this.load.perform();
        }
    }

    @action async turnRule(rule) {
        try {
            await this.carrierDispatch.saveRule({ is_enabled: !rule.is_enabled }, rule.id);
            await this.load.perform();
        } catch (error) {
            this.notifications.error(this.carrierDispatch.reason(error));
        }
    }

    @action removeRule(rule) {
        this.modalsManager.confirm({
            title: translate('fleetops-js.remove-the-rule-rule', 'Remove the rule “{rule}”?', { rule: rule.name }),
            body: translate('fleetops-js.orders-it-already-sent-to-a-carrier', 'Orders it already sent to a carrier stay there. What it proposed and nobody answered is dropped.'),
            acceptButtonText: translate('fleetops-js.remove-rule', 'Remove rule'),
            acceptButtonScheme: 'danger',
            confirm: async (modal) => {
                modal.startLoading();
                try {
                    await this.carrierDispatch.removeRule(rule.id);
                    await this.load.perform();
                } catch (error) {
                    this.notifications.error(this.carrierDispatch.reason(error));
                }
                modal.done();
            },
        });
    }
}
