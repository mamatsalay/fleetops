import { module, test } from 'qunit';
import { setupRenderingTest } from 'dummy/tests/helpers';
import { render, click, fillIn, findAll, triggerEvent } from '@ember/test-helpers';
import { hbs } from 'ember-cli-htmlbars';
import Service from '@ember/service';
import { task } from 'ember-concurrency';

const paper = (kind, more = {}) => ({ kind, is_written: ['cmr', 'carrier_order'].includes(kind), is_filled: false, files: [], ...more });
const PDF = { id: 'f1', name: 'invoice.pdf', url: 'https://files.test/invoice.pdf', size: 2048 };
const CMR = { number: 'A-1', sender: 'Sender', payment: '', goods: [{ name: 'Yarn', packages: '20', packing: '', weight: '18 500', volume: '', code: '', marks: '' }] };

module('Integration | Component | order/details/papers-flyout', function (hooks) {
    setupRenderingTest(hooks);

    hooks.beforeEach(function () {
        const test = this;
        this.sent = [];
        this.printed = [];
        this.may = true;
        this.papers = [paper('carrier_order'), paper('cmr', { is_filled: true }), paper('invoice', { files: [PDF] }), paper('declaration')];
        const answer = (method) =>
            async function (url, data) {
                test.sent.push([method, url, data]);
                if (test.fails) {
                    throw new Error('no');
                }
                return url.endsWith('/papers/cmr') && method === 'get' ? { kind: 'cmr', data: JSON.parse(JSON.stringify(CMR)) } : { papers: test.papers };
            };
        this.owner.register(
            'service:fetch',
            class extends Service {
                get = answer('get');
                put = answer('put');
                post = answer('post');
                delete = answer('delete');
                @task *uploadFile(file, params) {
                    test.sent.push(['upload', file.name, params]);
                    yield null;
                    return test.refusesUpload ? undefined : { id: 'f2' };
                }
            }
        );
        this.owner.register(
            'service:abilities',
            class extends Service {
                can = () => test.may;
                cannot = () => !test.may;
            }
        );
        this.owner.register(
            'service:order-actions',
            class extends Service {
                viewPaper = (order, kind, title) => test.printed.push([order.id, kind, title]);
            }
        );
        this.said = [];
        this.owner.register(
            'service:notifications',
            class extends Service {
                success = () => test.said.push('success');
                warning = () => test.said.push('warning');
                serverError = () => test.said.push('error');
            }
        );
        this.order = { id: 'order-1' };
        this.close = () => test.said.push('closed');
        // fly-outs open in the canvas
        this.show = () =>
            render(hbs`
                <div class="fb-canvas"></div>
                <Order::Details::PapersFlyout @order={{this.order}} @onClose={{this.close}} />
            `);
        this.pick = (kind, file) => triggerEvent(`[data-test-paper="${kind}"] input[type="file"]`, 'change', { files: [file] });
    });

    test('it lists the papers with what is there', async function (assert) {
        await this.show();
        assert.dom('[data-test-paper]').exists({ count: 4 });
        assert.dom('[data-test-paper="invoice"] [data-test-paper-file] a').hasText('invoice.pdf').hasAttribute('href', PDF.url);
        assert.dom('[data-test-paper="invoice"] [data-test-paper-state]').doesNotExist();
        assert.dom('[data-test-paper="invoice"] [data-test-write-paper]').doesNotExist('scans are not written here');
        assert.dom('[data-test-paper="cmr"] [data-test-paper-state]').exists();

        await click('[data-test-paper="cmr"] [data-test-print-paper]');
        assert.deepEqual(this.printed[0].slice(0, 2), ['order-1', 'cmr']);
    });

    test('somebody who may not change the order only reads and prints', async function (assert) {
        this.may = false;
        await this.show();
        assert.dom('[data-test-write-paper]').doesNotExist();
        assert.dom('input[type="file"]').doesNotExist();
        assert.dom('[data-test-remove-file]').doesNotExist();
        assert.dom('[data-test-print-paper]').exists({ count: 2 });
    });

    test('a CMR is filled in, saved and printed', async function (assert) {
        await this.show();
        await click('[data-test-paper="cmr"] [data-test-write-paper]');
        assert.dom('[data-test-paper-field="sender"]').hasValue('Sender');
        await fillIn('[data-test-paper-field="payment"]', 'Franco');
        await click('[data-test-add-goods]');
        assert.dom('[data-test-paper-field="payment"]').hasValue('Franco', 'a new row of goods keeps what was typed');
        await fillIn(findAll('[data-test-goods="name"]')[1], 'Buttons');
        await click(findAll('[data-test-remove-goods]')[0]);
        await click('[data-test-paper-print]');

        const [method, url, { data }] = this.sent.at(-1);
        assert.deepEqual([method, url], ['put', 'orders/order-1/papers/cmr']);
        assert.strictEqual(data.payment, 'Franco');
        assert.deepEqual(
            data.goods.map(({ name }) => name),
            ['Buttons']
        );
        assert.deepEqual(this.printed[0].slice(0, 2), ['order-1', 'cmr']);
        assert.dom('[data-test-paper]').exists({ count: 4 }, 'back at the list');
    });

    test('what was typed stays when it cannot be saved', async function (assert) {
        await this.show();
        await click('[data-test-paper="cmr"] [data-test-write-paper]');
        await fillIn('[data-test-paper-field="payment"]', 'Franco');
        this.fails = true;
        await click('[data-test-paper-save]');
        assert.dom('[data-test-paper-field="payment"]').hasValue('Franco');
        assert.deepEqual(this.said, ['error']);

        await click('[data-test-paper-back]');
        assert.dom('[data-test-paper]').exists({ count: 4 });
    });

    test('a scan is uploaded apart from the files of the order, and deleted', async function (assert) {
        await this.show();
        await this.pick('declaration', new File(['x'], 'gtd.pdf', { type: 'application/pdf' }));
        assert.deepEqual(this.sent.at(-2), ['upload', 'gtd.pdf', { path: 'uploads/fleet-ops/order-papers', type: 'order_paper' }], 'without the order as its subject');
        assert.deepEqual(this.sent.at(-1), ['post', 'orders/order-1/papers/declaration/files', { file: 'f2' }]);

        await click('[data-test-paper="invoice"] [data-test-remove-file]');
        assert.deepEqual(this.sent.at(-1).slice(0, 2), ['delete', 'orders/order-1/papers/invoice/files/f1']);

        const sent = this.sent.length;
        await this.pick('declaration', new File(['x'], 'run.exe', { type: 'application/x-msdownload' }));
        assert.strictEqual(this.sent.length, sent, 'a program is not a paper');
        assert.deepEqual(this.said, ['warning']);

        this.refusesUpload = true;
        await this.pick('declaration', new File(['x'], 'big.pdf', { type: 'application/pdf' }));
        assert.strictEqual(this.sent.at(-1)[0], 'upload', 'nothing is attached when the upload was refused');
    });

    test('a list that does not load can be asked for again', async function (assert) {
        this.fails = true;
        await this.show();
        assert.dom('[data-test-papers-failed]').exists();
        this.fails = false;
        await click('[data-test-papers-failed] button');
        assert.dom('[data-test-paper]').exists({ count: 4 });
    });
});
