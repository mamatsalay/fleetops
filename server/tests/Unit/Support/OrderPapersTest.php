<?php

use Fleetbase\FleetOps\Models\Order;
use Fleetbase\FleetOps\Models\OrderPaper;
use Fleetbase\FleetOps\Models\Vendor;
use Fleetbase\FleetOps\Support\OrderPapers;
use Fleetbase\Models\File;
use Illuminate\Database\ConnectionResolver;
use Illuminate\Database\Eloquent\Model as EloquentModel;
use Illuminate\Database\SQLiteConnection;
use Illuminate\Events\Dispatcher;
use Illuminate\Filesystem\Filesystem;
use Illuminate\View\Compilers\BladeCompiler;
use Illuminate\View\Engines\CompilerEngine;
use Illuminate\View\Engines\EngineResolver;
use Illuminate\View\Factory;
use Illuminate\View\FileViewFinder;

/*
 * The papers of a load, over a database in memory: what a first draft takes from the order and from
 * earlier papers, what is kept, who sees the carrier's order, and that both print.
 */
if (!function_exists('Fleetbase\FleetOps\Support\view')) {
    eval('namespace Fleetbase\FleetOps\Support; function view($name, $data = []) { return \fleetopsOrderPapersViews()->make($name, $data); }');
}

function fleetopsOrderPapersViews(): Factory
{
    static $views = null;
    if (!$views) {
        $files    = new Filesystem();
        $compiled = sys_get_temp_dir() . '/fleetops-order-papers-' . getmypid();
        $files->ensureDirectoryExists($compiled);
        $engines = new EngineResolver();
        $engines->register('blade', fn () => new CompilerEngine(new BladeCompiler($files, $compiled), $files));
        $views = new Factory($engines, new FileViewFinder($files, []), new Dispatcher());
        $views->addNamespace('fleetops', dirname(__DIR__, 3) . '/resources/views');
    }

    return $views;
}

beforeEach(function () {
    $connection = new SQLiteConnection(new PDO('sqlite::memory:'));
    $resolver   = new ConnectionResolver(['default' => $connection, 'mysql' => $connection]);
    $resolver->setDefaultConnection('mysql');
    EloquentModel::setConnectionResolver($resolver);
    app()->instance('responsecache', new class {
        public function clear(): void
        {
        }
    });
    // a paper is given its uuid by a model event
    EloquentModel::setEventDispatcher(new Dispatcher());
    EloquentModel::clearBootedModels();
    $tables = [
        'order_papers'        => ['uuid', 'company_uuid', 'order_uuid', 'kind', 'data', 'updated_by_uuid'],
        'orders'              => ['uuid', 'public_id', 'internal_id', 'company_uuid', 'payload_uuid', 'customer_uuid', 'customer_type', 'facilitator_uuid', 'facilitator_type', 'driver_assigned_uuid', 'vehicle_assigned_uuid', 'tracking_number_uuid', 'order_config_uuid', 'scheduled_at', 'status', 'type', 'meta'],
        'payloads'            => ['uuid', 'company_uuid', 'pickup_uuid', 'dropoff_uuid', 'return_uuid', 'meta'],
        'places'              => ['uuid', 'company_uuid', 'owner_uuid', 'name', 'street1', 'street2', 'city', 'province', 'postal_code', 'country', 'location', 'meta', 'phone'],
        'waypoints'           => ['uuid', 'payload_uuid', 'place_uuid', 'order'],
        'entities'            => ['uuid', 'payload_uuid', 'name', 'description', 'sku', 'weight', 'weight_unit', 'length', 'width', 'height', 'dimensions_unit', 'meta'],
        'vendors'             => ['uuid', 'company_uuid', 'place_uuid', 'name', 'phone'],
        'companies'           => ['uuid', 'name', 'phone', 'place_uuid'],
        'files'               => ['uuid', 'company_uuid', 'subject_uuid', 'subject_type', 'original_filename', 'disk', 'path', 'file_size'],
        'custom_field_values' => ['uuid', 'subject_uuid', 'custom_field_uuid', 'value', 'value_type'],
        'custom_fields'       => ['uuid', 'subject_uuid', 'name', 'label', 'type', 'order'],
        'tracking_numbers'    => ['uuid', 'tracking_number'],
    ];
    foreach ($tables as $table => $columns) {
        $connection->getSchemaBuilder()->create($table, function ($blueprint) use ($columns) {
            $blueprint->increments('id');
            array_map(fn ($column) => $blueprint->string($column)->nullable(), $columns);
            $blueprint->timestamps();
            $blueprint->softDeletes();
        });
    }
    $connection->table('companies')->insert(['uuid' => 'company-1', 'name' => 'Silk Road Freight', 'phone' => '+998 71 000']);
    $connection->table('places')->insert([
        ['uuid' => 'tashkent', 'name' => 'Склад Сергели', 'street1' => 'ул. Сергели 5', 'city' => 'Ташкент', 'postal_code' => '100000'],
        ['uuid' => 'moscow', 'name' => 'ул. Складская 1', 'street1' => 'ул. Складская 1', 'city' => 'Москва', 'postal_code' => null],
    ]);
    $connection->table('vendors')->insert([['uuid' => 'karimov', 'company_uuid' => 'company-1', 'name' => 'ИП Каримов', 'phone' => '+998 90 1'], ['uuid' => 'aliev', 'company_uuid' => 'company-1', 'name' => 'ИП Алиев', 'phone' => null]]);
    $this->db    = $connection;
    $this->order = function (string $id, array $more = []) {
        $this->db->table('payloads')->insert(['uuid' => "payload-{$id}", 'pickup_uuid' => 'tashkent', 'dropoff_uuid' => 'moscow']);
        $this->db->table('orders')->insert($more + ['uuid' => $id, 'public_id' => "order_{$id}", 'internal_id' => "A-{$id}", 'company_uuid' => 'company-1', 'payload_uuid' => "payload-{$id}", 'facilitator_uuid' => 'karimov', 'facilitator_type' => Vendor::class, 'scheduled_at' => '2026-12-28 09:00:00']);

        return Order::where('uuid', $id)->first();
    };
    OrderPapers::usePay(null, null);
});
afterEach(function () {
    OrderPapers::usePay(null, null);
    EloquentModel::unsetEventDispatcher();
    EloquentModel::clearBootedModels();
});

test('a first draft says what the order says', function () {
    $order = ($this->order)('1');
    $this->db->table('entities')->insert([
        ['uuid' => 'e1', 'payload_uuid' => 'payload-1', 'name' => 'Хлопковая пряжа', 'weight' => '925', 'weight_unit' => 'kg', 'length' => '120', 'width' => '80', 'height' => '150', 'dimensions_unit' => 'cm', 'meta' => '{"quantity":20}'],
        ['uuid' => 'e2', 'payload_uuid' => 'payload-1', 'name' => 'Ткань', 'weight' => '1.5', 'weight_unit' => 't', 'length' => null, 'width' => null, 'height' => null, 'dimensions_unit' => null, 'meta' => null],
    ]);
    $this->db->table('custom_fields')->insert(['uuid' => 'f1', 'name' => 'border-crossing', 'label' => 'Погранпереходы']);
    $this->db->table('custom_field_values')->insert(['uuid' => 'v1', 'subject_uuid' => '1', 'custom_field_uuid' => 'f1', 'value' => 'Яллама']);
    OrderPapers::usePay(fn () => true, fn (Order $order) => '25 300 000 UZS');

    $cmr = OrderPapers::read($order, 'cmr');
    expect($cmr)->toMatchArray(['number' => 'A-1', 'loading_place' => "Склад Сергели\nул. Сергели 5, Ташкент, 100000", 'delivery_place' => 'ул. Складская 1, Москва', 'loading_date' => '28.12.2026', 'carrier' => "ИП Каримов\n+998 90 1", 'made_in' => 'Ташкент'])
        ->and($cmr['goods'][0])->toMatchArray(['name' => 'Хлопковая пряжа', 'packages' => '20', 'weight' => '18 500', 'volume' => '28,8'])
        ->and($cmr['goods'][1])->toMatchArray(['packages' => '1', 'weight' => '1 500', 'volume' => '']);

    expect(OrderPapers::read($order, 'carrier_order'))->toMatchArray(['customer' => "Silk Road Freight\n+998 71 000", 'cargo' => 'Хлопковая пряжа, Ткань', 'weight' => '20 000', 'borders' => 'Яллама', 'price' => '25 300 000 UZS']);
    expect(OrderPaper::count())->toBe(0);
});

test('what was typed once is not asked for again', function () {
    $first = ($this->order)('1');
    OrderPapers::save($first, 'carrier_order', ['customer' => 'Silk Road, ИНН 1', 'carrier' => 'ИП Каримов, ИНН 2', 'trailer' => '01 2345 AA', 'payment_terms' => '50% аванс', 'nonsense' => 'x'], 'user-1');
    OrderPapers::save($first, 'cmr', ['sender' => 'ООО Текстиль', 'carrier' => 'ИП Каримов']);

    // the other paper of the same load
    expect(OrderPaper::first()->data)->not->toHaveKey('nonsense')
        ->and(OrderPapers::draft($first, 'cmr'))->toMatchArray(['carrier' => 'ИП Каримов, ИНН 2', 'trailer' => '01 2345 AA']);

    // the next load: the same carrier and places
    $second = OrderPapers::read(($this->order)('2'), 'carrier_order');
    expect($second)->toMatchArray(['customer' => 'Silk Road, ИНН 1', 'carrier' => 'ИП Каримов, ИНН 2', 'payment_terms' => '50% аванс', 'trailer' => ''])
        ->and(OrderPapers::read(Order::where('uuid', '2')->first(), 'cmr')['sender'])->toBe('ООО Текстиль');

    // another carrier is not given this one's tax number, and another company sees none of it
    expect(OrderPapers::read(($this->order)('3', ['facilitator_uuid' => 'aliev']), 'carrier_order'))->toMatchArray(['customer' => 'Silk Road, ИНН 1', 'carrier' => 'ИП Алиев'])
        ->and(OrderPapers::read(($this->order)('4', ['company_uuid' => 'company-2']), 'carrier_order')['customer'])->toBe('')
        // nobody carries it yet
        ->and(OrderPapers::read(($this->order)('5', ['facilitator_uuid' => null]), 'carrier_order')['carrier'])->toBe('');
});

test('saving again changes the same paper, and empty goods are left out', function () {
    $order = ($this->order)('1');
    OrderPapers::save($order, 'cmr', ['goods' => [['name' => ' Пряжа ', 'price' => '5'], ['name' => ''], 'nonsense'], 'sender' => ['not text']]);
    OrderPapers::save($order, 'cmr', ['goods' => array_fill(0, 12, ['name' => 'Ткань'])]);

    expect(OrderPaper::count())->toBe(1)
        ->and(OrderPapers::read($order, 'cmr')['goods'])->toHaveCount(OrderPapers::MOST_GOODS)
        ->and(OrderPapers::read($order, 'cmr')['sender'])->toBe('');
});

test('a scan belongs to its paper and not to the order', function () {
    $order = ($this->order)('1');
    $this->db->table('files')->insert(['uuid' => 'file-1', 'company_uuid' => 'company-1', 'original_filename' => 'invoice.pdf', 'disk' => 'public', 'path' => 'x.pdf']);
    $this->db->table('order_papers')->insert(['uuid' => 'paper-1', 'order_uuid' => '1', 'kind' => 'invoice']);
    // files write a log of their changes, which needs the whole application
    File::withoutEvents(fn () => OrderPapers::attach($order, 'invoice', File::where('uuid', 'file-1')->first()));

    $file = File::where('uuid', 'file-1')->first();
    expect($file->subject_type)->toBe(OrderPaper::class)
        ->and($file->subject_uuid)->toBe('paper-1')
        // an order's files are shown to its driver and customer
        ->and($order->files()->count())->toBe(0)
        ->and(OrderPapers::find($order, 'invoice')->files()->count())->toBe(1)
        // and the CMR names it among what travels with the load
        ->and(OrderPapers::draft($order, 'cmr')['documents'])->toBe('Инвойс / Invoice');
});

test('who may not see what a carrier is paid does not see the carrier\'s order', function () {
    expect(OrderPapers::kinds())->toBe(OrderPapers::KINDS);

    OrderPapers::usePay(fn () => false, fn () => '1 USD');
    expect(OrderPapers::kinds())->not->toContain('carrier_order')
        ->and(array_column(OrderPapers::all(($this->order)('1')), 'kind'))->toBe(OrderPapers::kinds());
});

test('both papers print, with what was typed as text and never as markup', function () {
    $order = ($this->order)('1');
    OrderPapers::save($order, 'cmr', ['number' => '77', 'sender' => "ООО <b>Текстиль</b>\nТашкент", 'goods' => [['name' => 'Пряжа <script>', 'weight' => '18 500']]]);
    OrderPapers::save($order, 'carrier_order', ['number' => '78', 'terms' => "Первое\nВторое", 'price' => '1 000 USD']);

    expect(OrderPapers::html($order, 'cmr'))->toContain('№ 77', "ООО &lt;b&gt;Текстиль&lt;/b&gt;<br />\nТашкент", 'Пряжа &lt;script&gt;', '18 500')
        ->and(OrderPapers::html($order, 'carrier_order'))->toContain('№ 78', "Первое<br />\nВторое", '1 000 USD')
        // a line nobody filled in is not printed
        ->not->toContain('Полуприцеп');
});
