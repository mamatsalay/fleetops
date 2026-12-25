<?php

namespace Fleetbase\FleetOps\Models;

use Fleetbase\Casts\Json;
use Fleetbase\Models\File;
use Fleetbase\Models\Model;
use Fleetbase\Traits\HasUuid;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

/**
 * One paper of an order; see {@see \Fleetbase\FleetOps\Support\OrderPapers} for the kinds.
 *
 * Its scans hang on the paper and not on the order: an order's own files are shown to its driver
 * and its customer, and the order given to a carrier says what the carrier is paid.
 */
class OrderPaper extends Model
{
    use HasUuid;

    protected $table = 'order_papers';

    protected $fillable = ['company_uuid', 'order_uuid', 'kind', 'data', 'updated_by_uuid'];

    protected $casts = ['data' => Json::class];

    public function order(): BelongsTo
    {
        return $this->belongsTo(Order::class, 'order_uuid', 'uuid');
    }

    public function files(): HasMany
    {
        return $this->hasMany(File::class, 'subject_uuid', 'uuid')->where('subject_type', static::class)->latest();
    }
}
