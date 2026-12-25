<?php

namespace Fleetbase\FleetOps\Support;

use Fleetbase\FleetOps\Models\Contact;
use Fleetbase\FleetOps\Models\Entity;
use Fleetbase\FleetOps\Models\Order;
use Fleetbase\FleetOps\Models\OrderPaper;
use Fleetbase\FleetOps\Models\Place;
use Fleetbase\FleetOps\Models\Vendor;
use Fleetbase\Models\Company;
use Fleetbase\Models\File;
use Illuminate\Support\Carbon;

/**
 * The papers of a road freight load.
 *
 * Two are written here: the CMR consignment note, and the order a forwarder gives the carrier it
 * hires. Both start from what the order already says and from what was typed on earlier ones, and
 * can be changed before they are printed. The rest come from the shipper or a customs broker and
 * are kept as scans.
 */
class OrderPapers
{
    public const CMR           = 'cmr';
    public const CARRIER_ORDER = 'carrier_order';

    /** Every kind, in the order they are listed. */
    public const KINDS = [self::CARRIER_ORDER, self::CMR, 'invoice', 'packing_list', 'declaration', 'other'];

    /** The lines of the papers written here. */
    public const FIELDS = [
        self::CMR => [
            'number', 'sender', 'consignee', 'loading_place', 'loading_date', 'delivery_place', 'documents', 'instructions', 'payment',
            'carrier', 'successive_carriers', 'reservations', 'agreements', 'made_in', 'made_on', 'vehicle', 'trailer',
        ],
        self::CARRIER_ORDER => [
            'number', 'date', 'customer', 'carrier', 'loading_place', 'loading_date', 'delivery_place', 'delivery_date', 'borders',
            'cargo', 'weight', 'truck_body', 'driver', 'vehicle', 'trailer', 'price', 'payment_terms', 'terms',
        ],
    ];

    /** The columns of the goods on a CMR. */
    public const GOODS = ['marks', 'packages', 'packing', 'name', 'code', 'weight', 'volume'];

    /** Lines both papers of a load have. */
    protected const SHARED = ['loading_place', 'loading_date', 'delivery_place', 'carrier', 'vehicle', 'trailer'];

    /** Rows that fit on the one page of a CMR. */
    public const MOST_GOODS = 8;

    protected const KILOGRAMS = ['g' => 0.001, 'kg' => 1, 'lb' => 0.45359237, 'oz' => 0.028349523125, 't' => 1000];

    protected const METRES = ['mm' => 0.001, 'cm' => 0.01, 'm' => 1, 'in' => 0.0254, 'ft' => 0.3048];

    protected const TERMS = "Перевозчик отвечает за груз с момента погрузки до сдачи получателю.\nО задержках, повреждениях и простое водитель сообщает сразу.\nПерегруз и передача груза другому перевозчику – только с письменного согласия заказчика.";

    protected static ?\Closure $maySeePay = null;

    protected static ?\Closure $payOf = null;

    /**
     * What a carrier is paid is kept by the extension that keeps the books.
     *
     * @param ?\Closure $maySee fn (): bool   whether the current user may see it
     * @param ?\Closure $payOf  fn (Order $order): ?string   what was agreed, as it is printed
     */
    public static function usePay(?\Closure $maySee, ?\Closure $payOf): void
    {
        static::$maySeePay = $maySee;
        static::$payOf     = $payOf;
    }

    /** The kinds the current user may see: the carrier's order says what the carrier is paid. */
    public static function kinds(): array
    {
        $maySee = !static::$maySeePay || (static::$maySeePay)();

        return array_values(array_filter(static::KINDS, fn (string $kind) => $maySee || $kind !== static::CARRIER_ORDER));
    }

    public static function isWritten(string $kind): bool
    {
        return isset(static::FIELDS[$kind]);
    }

    /** Every paper the current user may see, there or not. */
    public static function all(Order $order): array
    {
        $papers = OrderPaper::with('files')->where('order_uuid', $order->uuid)->get()->keyBy('kind');

        return array_map(fn (string $kind) => static::row($kind, $papers->get($kind)), static::kinds());
    }

    public static function find(Order $order, string $kind): ?OrderPaper
    {
        return OrderPaper::where('order_uuid', $order->uuid)->where('kind', $kind)->first();
    }

    /** What is on a paper: as it was saved, or a first draft of it. */
    public static function read(Order $order, string $kind): array
    {
        return static::find($order, $kind)?->data ?: static::draft($order, $kind);
    }

    public static function save(Order $order, string $kind, array $data, ?string $userUuid = null): OrderPaper
    {
        $paper = static::open($order, $kind);
        $paper->fill(['data' => static::clean($kind, $data), 'updated_by_uuid' => $userUuid])->save();

        return $paper;
    }

    public static function attach(Order $order, string $kind, File $file): OrderPaper
    {
        $paper = static::open($order, $kind);
        $paper->exists || $paper->save();
        $file->update(['subject_uuid' => $paper->uuid, 'subject_type' => OrderPaper::class]);

        return $paper;
    }

    /** @return \Barryvdh\DomPDF\PDF */
    public static function pdf(Order $order, string $kind)
    {
        return LabelPdf::fromHtml(static::html($order, $kind))->setPaper('a4');
    }

    public static function html(Order $order, string $kind): string
    {
        return view('fleetops::papers/' . str_replace('_', '-', $kind), ['paper' => static::clean($kind, static::read($order, $kind))])->render();
    }

    /** A paper from what the order says, and what was typed on earlier ones. */
    public static function draft(Order $order, string $kind): array
    {
        $order->loadMissing(['customer', 'facilitator', 'payload.pickup', 'payload.dropoff', 'payload.entities', 'driverAssigned.vehicle', 'vehicleAssigned', 'trackingNumber']);
        $pickup  = $order->payload?->pickup ?? $order->payload?->waypoints->first();
        $dropoff = $order->payload?->dropoff ?? $order->payload?->waypoints->last();
        $vehicle = $order->vehicleAssigned ?? $order->driverAssigned?->vehicle;
        $other   = $kind === static::CMR ? static::CARRIER_ORDER : static::CMR;
        $common  = [
            'number'         => $order->internal_id ?: $order->public_id,
            'loading_place'  => static::addressOf($pickup),
            'loading_date'   => static::day($order->scheduled_at),
            'delivery_place' => static::addressOf($dropoff),
            'carrier'        => static::remembered($order, $kind, 'carrier', static::sameCarrier($order)) ?? static::remembered($order, $other, 'carrier', static::sameCarrier($order)) ?? static::partyOf(static::carrierOf($order)),
            'vehicle'        => trim(implode(' ', array_filter([$vehicle?->plate_number, $vehicle?->make, $vehicle?->model]))),
        ];

        // The two papers of one load agree: what was typed on the other is not asked for again.
        $shared = array_filter(array_intersect_key(static::find($order, $other)?->data ?? [], array_flip(static::SHARED)));

        return static::clean($kind, array_merge($common, $shared, match ($kind) {
            static::CMR => [
                'number'         => static::ownField($order, 'cmr_number') ?: $common['number'],
                'sender'         => static::remembered($order, $kind, 'sender', static::samePlace('pickup_uuid', $pickup)) ?? static::partyAt($pickup),
                'consignee'      => static::remembered($order, $kind, 'consignee', static::samePlace('dropoff_uuid', $dropoff)) ?? static::partyAt($dropoff),
                'documents'      => static::attached($order),
                'made_in'        => (string) $pickup?->city,
                'made_on'        => $shared['loading_date'] ?? $common['loading_date'],
                'goods'          => static::goodsOf($order),
            ],
            static::CARRIER_ORDER => [
                'date'          => static::day(now()),
                'customer'      => static::remembered($order, $kind, 'customer') ?? static::ourselves($order),
                'delivery_date' => '',
                'borders'       => static::ownField($order, 'border_crossing'),
                'cargo'         => implode(', ', array_filter(array_column(static::goodsOf($order), 'name'))),
                'weight'        => static::number(static::kilogramsOf($order)),
                'truck_body'    => static::ownField($order, 'truck_body'),
                'driver'        => trim(implode(', ', array_filter([$order->driverAssigned?->name, $order->driverAssigned?->phone]))),
                'price'         => static::$payOf ? (string) (static::$payOf)($order) : '',
                'payment_terms' => static::remembered($order, $kind, 'payment_terms') ?? '',
                'terms'         => static::remembered($order, $kind, 'terms') ?? static::TERMS,
            ],
        }));
    }

    /** Keeps the lines a paper has, each as text; rows of goods with nothing on them go. */
    protected static function clean(string $kind, array $data): array
    {
        $text  = fn ($value) => is_scalar($value) ? trim((string) $value) : '';
        $paper = [];
        foreach (static::FIELDS[$kind] as $field) {
            $paper[$field] = $text($data[$field] ?? '');
        }
        if ($kind === static::CMR) {
            $rows           = array_map(fn ($row) => array_map($text, array_replace(array_fill_keys(static::GOODS, ''), array_intersect_key((array) $row, array_flip(static::GOODS)))), array_values((array) ($data['goods'] ?? [])));
            $paper['goods'] = array_slice(array_values(array_filter($rows, fn (array $row) => implode('', $row) !== '')), 0, static::MOST_GOODS);
        }

        return $paper;
    }

    protected static function open(Order $order, string $kind): OrderPaper
    {
        return static::find($order, $kind) ?? new OrderPaper(['company_uuid' => $order->company_uuid, 'order_uuid' => $order->uuid, 'kind' => $kind]);
    }

    protected static function row(string $kind, ?OrderPaper $paper): array
    {
        return [
            'kind'       => $kind,
            'is_written' => static::isWritten($kind),
            'is_filled'  => !empty($paper?->data),
            'updated_at' => $paper?->updated_at?->toISOString(),
            'files'      => collect($paper?->files)->map(fn (File $file) => ['id' => $file->uuid, 'name' => $file->original_filename, 'url' => $file->url, 'size' => $file->file_size])->values()->all(),
        ];
    }

    /**
     * A line of the newest earlier paper of the company that had something on it.
     *
     * @param \Closure|false|null $like narrows the orders it may come from; false when there is nothing to go by
     */
    protected static function remembered(Order $order, string $kind, string $field, \Closure|false|null $like = null): ?string
    {
        if ($like === false) {
            return null;
        }

        return OrderPaper::where('company_uuid', $order->company_uuid)
            ->where('kind', $kind)
            ->where('order_uuid', '!=', $order->uuid)
            ->whereNotNull('data')
            // `when` would call a closure given as its condition
            ->when($like !== null, fn ($papers) => $papers->whereHas('order', $like))
            ->orderByDesc('updated_at')
            ->limit(20)
            ->get()
            ->map(fn (OrderPaper $paper) => (string) data_get($paper->data, $field))
            ->first(fn (string $line) => $line !== '');
    }

    protected static function sameCarrier(Order $order): \Closure|false
    {
        if ($order->facilitator_uuid) {
            return fn ($orders) => $orders->where('facilitator_uuid', $order->facilitator_uuid);
        }

        return $order->driver_assigned_uuid ? fn ($orders) => $orders->whereNull('facilitator_uuid')->where('driver_assigned_uuid', $order->driver_assigned_uuid) : false;
    }

    protected static function samePlace(string $end, ?Place $place): \Closure|false
    {
        return $place ? fn ($orders) => $orders->whereHas('payload', fn ($payloads) => $payloads->where($end, $place->uuid)) : false;
    }

    /** Who carries it: the company the order was given to, the driver's own company, or the driver. */
    protected static function carrierOf(Order $order): mixed
    {
        $driver = $order->driverAssigned;

        return $order->facilitator ?? ($driver?->vendor_uuid ? Vendor::where('uuid', $driver->vendor_uuid)->first() : null) ?? $driver;
    }

    protected static function partyOf(mixed $party): string
    {
        if (!$party) {
            return '';
        }
        $place = $party instanceof Vendor || $party instanceof Contact ? $party->place : null;

        return static::lines($party->name, static::addressOf($place, false), $party->phone);
    }

    /** Whoever is at a place: its name if it has one. The address is on it either way. */
    protected static function partyAt(?Place $place): string
    {
        return $place ? static::addressOf($place) : '';
    }

    protected static function ourselves(Order $order): string
    {
        $company = Company::where('uuid', $order->company_uuid)->first();

        return static::lines($company?->name, static::addressOf($company?->place_uuid ? Place::where('uuid', $company->place_uuid)->first() : null, false), $company?->phone);
    }

    protected static function addressOf(?Place $place, bool $withName = true): string
    {
        if (!$place) {
            return '';
        }
        $address = implode(', ', array_unique(array_filter([$place->street1, $place->street2, $place->city, $place->province, $place->postal_code, $place->country_name ?: $place->country])));

        return static::lines($withName && $place->name !== $place->street1 ? $place->name : null, $address);
    }

    protected static function lines(?string ...$lines): string
    {
        return implode("\n", array_filter(array_map(fn ($line) => trim((string) $line), $lines)));
    }

    /** One of the order's custom fields. They belong to its type, so they are looked up by their values. */
    protected static function ownField(Order $order, string $name): string
    {
        $order->loadMissing('customFieldValues.customField');
        $value = $order->customFieldValues->first(fn ($value) => str_replace('-', '_', (string) $value->customField?->name) === $name)?->value;

        return is_scalar($value) ? (string) $value : '';
    }

    /** The scans that are there, the way a CMR lists what travels with the load. */
    protected static function attached(Order $order): string
    {
        $names  = ['invoice' => 'Инвойс / Invoice', 'packing_list' => 'Упаковочный лист / Packing list', 'declaration' => 'Декларация / Declaration'];
        $there  = OrderPaper::where('order_uuid', $order->uuid)->whereIn('kind', array_keys($names))->whereHas('files')->pluck('kind')->all();
        $number = static::ownField($order, 'customs_declaration');
        if ($number !== '') {
            $names['declaration'] .= ' ' . $number;
            $there[] = 'declaration';
        }

        return implode("\n", array_intersect_key($names, array_flip($there)));
    }

    protected static function goodsOf(Order $order): array
    {
        return collect($order->payload?->entities)->take(static::MOST_GOODS)->map(fn (Entity $item) => [
            'marks'    => (string) $item->sku,
            'packages' => (string) static::piecesOf($item),
            'packing'  => '',
            'name'     => (string) ($item->name ?: $item->description),
            'code'     => '',
            'weight'   => static::number(static::weightOf($item)),
            'volume'   => static::number(static::volumeOf($item)),
        ])->values()->all();
    }

    protected static function kilogramsOf(Order $order): float
    {
        return collect($order->payload?->entities)->sum(fn (Entity $item) => static::weightOf($item));
    }

    protected static function piecesOf(Entity $item): int
    {
        return max(1, (int) data_get($item->meta, 'quantity'));
    }

    protected static function weightOf(Entity $item): float
    {
        return (float) $item->weight * (static::KILOGRAMS[strtolower((string) $item->weight_unit)] ?? 1) * static::piecesOf($item);
    }

    protected static function volumeOf(Entity $item): float
    {
        return (float) $item->length * (float) $item->width * (float) $item->height * (static::METRES[strtolower((string) $item->dimensions_unit)] ?? 0.01) ** 3 * static::piecesOf($item);
    }

    /** 20000.5 as `20 000,5`; nothing for nothing. */
    protected static function number(float $value): string
    {
        return $value > 0 ? rtrim(rtrim(number_format($value, 3, ',', ' '), '0'), ',') : '';
    }

    protected static function day(mixed $moment): string
    {
        return $moment ? Carbon::parse($moment)->format('d.m.Y') : '';
    }
}
