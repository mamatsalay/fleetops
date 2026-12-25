<?php

namespace Fleetbase\FleetOps\Http\Controllers\Internal\v1;

use Fleetbase\FleetOps\Models\Order;
use Fleetbase\FleetOps\Models\OrderPaper;
use Fleetbase\FleetOps\Support\OrderPapers;
use Fleetbase\FleetOps\Traits\AuthorizesMethods;
use Fleetbase\Http\Controllers\Controller;
use Fleetbase\Models\File;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/**
 * The papers of an order.
 *
 *   GET    fleet-ops/int/v1/orders/{id}/papers                     every kind, with its scans
 *   GET    fleet-ops/int/v1/orders/{id}/papers/{kind}              what is on it, or a first draft
 *   PUT    fleet-ops/int/v1/orders/{id}/papers/{kind}              saves what is on it
 *   GET    fleet-ops/int/v1/orders/{id}/papers/{kind}/pdf          to print
 *   POST   fleet-ops/int/v1/orders/{id}/papers/{kind}/files        keeps an uploaded file with it
 *   DELETE fleet-ops/int/v1/orders/{id}/papers/{kind}/files/{file}
 */
class OrderPaperController extends Controller
{
    use AuthorizesMethods;

    public function __construct()
    {
        $this->authorizeMethods([
            'index'      => 'view order',
            'show'       => 'view order',
            'pdf'        => 'view order',
            'save'       => 'update order',
            'attach'     => 'update order',
            'removeFile' => 'update order',
        ]);
    }

    public function index(string $id): JsonResponse
    {
        return $this->papers($this->order($id));
    }

    public function show(string $id, string $kind): JsonResponse
    {
        $this->allow($kind, true);

        return response()->json(['kind' => $kind, 'data' => OrderPapers::read($this->order($id), $kind)]);
    }

    public function save(string $id, string $kind, Request $request): JsonResponse
    {
        $this->allow($kind, true);
        $request->validate([
            'data'           => 'required|array',
            'data.goods'     => 'nullable|array|max:' . OrderPapers::MOST_GOODS,
            'data.goods.*'   => 'array',
            'data.goods.*.*' => 'nullable|string|max:500',
        ]);
        $data = $request->input('data');
        foreach (OrderPapers::FIELDS[$kind] as $field) {
            $line = $data[$field] ?? '';
            if (!is_scalar($line) || mb_strlen((string) $line) > 3000) {
                return response()->error("The line \"{$field}\" is too long.", 422);
            }
        }
        $order = $this->order($id);
        OrderPapers::save($order, $kind, $data, session('user'));

        return $this->papers($order);
    }

    public function pdf(string $id, string $kind): JsonResponse
    {
        $this->allow($kind, true);

        return response()->json(['data' => base64_encode(OrderPapers::pdf($this->order($id), $kind)->output())]);
    }

    /** Body `{ file }`: the id of a file just uploaded that belongs to nothing yet. */
    public function attach(string $id, string $kind, Request $request): JsonResponse
    {
        $this->allow($kind);
        $order = $this->order($id);
        $file  = File::where('company_uuid', session('company'))->where('uuid', (string) $request->input('file'))->whereNull('subject_uuid')->first();
        if (!$file) {
            return response()->error('The file was not found.', 404);
        }
        OrderPapers::attach($order, $kind, $file);

        return $this->papers($order);
    }

    public function removeFile(string $id, string $kind, string $file): JsonResponse
    {
        $this->allow($kind);
        $order = $this->order($id);
        $paper = OrderPapers::find($order, $kind);
        File::where('subject_type', OrderPaper::class)->where('subject_uuid', $paper?->uuid ?? '')->where('uuid', $file)->firstOrFail()->delete();

        return $this->papers($order);
    }

    protected function papers(Order $order): JsonResponse
    {
        return response()->json(['papers' => OrderPapers::all($order)]);
    }

    /** A kind there is, that the user may see and, with `$written`, that is written here. */
    protected function allow(string $kind, bool $written = false): void
    {
        abort_unless(in_array($kind, OrderPapers::kinds(), true) && (!$written || OrderPapers::isWritten($kind)), 404);
    }

    protected function order(string $id): Order
    {
        return Order::where('company_uuid', session('company'))->where(fn ($orders) => $orders->where('uuid', $id)->orWhere('public_id', $id))->firstOrFail();
    }
}
