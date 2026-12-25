import Component from '@glimmer/component';
import { tracked } from '@glimmer/tracking';
import { inject as service } from '@ember/service';
import { action } from '@ember/object';
import { task } from 'ember-concurrency';
import { GOODS, MOST_GOODS, emptyGoods, paperFields } from '../../../utils/order-papers';

/** What a scan may be. */
const FILE_TYPES = [
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/webp',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/zip',
];

/**
 * The papers of an order: the carrier's order and the CMR consignment note, which are filled in and
 * printed here, and scans of what travels with the load. Papers are added after delivery too: a
 * signed CMR comes back last.
 */
export default class OrderDetailsPapersFlyoutComponent extends Component {
    @service abilities;
    @service fetch;
    @service intl;
    @service notifications;
    @service orderActions;

    @tracked papers = null;
    @tracked failed = false;
    /** The paper being written, `{ kind, data }`. */
    @tracked draft = null;
    @tracked uploadingTo = null;

    accept = FILE_TYPES.join(',');
    goodsFields = GOODS;

    constructor() {
        super(...arguments);
        this.load.perform();
    }

    get path() {
        return `orders/${this.args.order.id}/papers`;
    }

    get canUpdate() {
        return this.abilities.can('fleet-ops update order');
    }

    get title() {
        return this.draft ? this.nameOf(this.draft.kind) : this.intl.t('order-papers.title');
    }

    get rows() {
        return (this.papers ?? []).map((paper) => ({
            ...paper,
            name: this.nameOf(paper.kind),
            state: paper.is_filled ? this.intl.t('order-papers.filled-in') : paper.files.length ? null : this.intl.t(paper.is_written ? 'order-papers.not-filled-in' : 'order-papers.none-yet'),
            isUploading: this.uploadingTo === paper.kind,
        }));
    }

    get fields() {
        return paperFields(this.draft.kind).map((field) => ({ ...field, value: this.draft.data[field.name] }));
    }

    get canAddGoods() {
        return this.draft.data.goods.length < MOST_GOODS;
    }

    nameOf(kind) {
        return this.intl.t(`order-papers.kind.${kind}`);
    }

    @task({ restartable: true }) *load() {
        this.failed = false;
        try {
            const { papers } = yield this.fetch.get(this.path);
            this.papers = papers;
        } catch {
            this.failed = true;
        }
    }

    @task({ drop: true }) *write(kind) {
        try {
            const { data } = yield this.fetch.get(`${this.path}/${kind}`);
            this.draft = { kind, data };
        } catch (error) {
            this.notifications.serverError(error);
        }
    }

    /** Saves what was typed; `print` opens it afterwards. */
    @task({ drop: true }) *save(print = false) {
        const { kind, data } = this.draft;
        try {
            const { papers } = yield this.fetch.put(`${this.path}/${kind}`, { data });
            this.papers = papers;
            this.draft = null;
            if (print) {
                this.print(kind);
            } else {
                this.notifications.success(this.intl.t('order-papers.saved'));
            }
        } catch (error) {
            this.notifications.serverError(error);
        }
    }

    @task({ enqueue: true }) *addFile(kind, file) {
        if (!FILE_TYPES.includes(file.type)) {
            this.notifications.warning(this.intl.t('order-papers.wrong-type'));
            return;
        }
        this.uploadingTo = kind;
        try {
            const uploaded = yield this.fetch.uploadFile.perform(file, { path: 'uploads/fleet-ops/order-papers', type: 'order_paper' });
            // a refused upload has said so already
            if (uploaded) {
                const { papers } = yield this.fetch.post(`${this.path}/${kind}/files`, { file: uploaded.id });
                this.papers = papers;
            }
        } catch (error) {
            this.notifications.serverError(error);
        } finally {
            this.uploadingTo = null;
        }
    }

    @task({ drop: true }) *removeFile(kind, file) {
        try {
            const { papers } = yield this.fetch.delete(`${this.path}/${kind}/files/${file.id}`);
            this.papers = papers;
        } catch (error) {
            this.notifications.serverError(error);
        }
    }

    @action print(kind) {
        this.orderActions.viewPaper(this.args.order, kind, this.nameOf(kind));
    }

    @action closeDraft() {
        this.draft = null;
    }

    /** Lines are written straight into the draft: nothing is shown from them, and a redraw would move the cursor. */
    @action setField(name, { target }) {
        this.draft.data[name] = target.value;
    }

    @action setGoods(row, name, { target }) {
        row[name] = target.value;
    }

    @action addGoods() {
        this.setGoodsRows([...this.draft.data.goods, emptyGoods()]);
    }

    @action removeGoods(row) {
        this.setGoodsRows(this.draft.data.goods.filter((other) => other !== row));
    }

    setGoodsRows(goods) {
        this.draft = { ...this.draft, data: { ...this.draft.data, goods } };
    }
}
