<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

/**
 * The papers of an order: a consignment note, the order given to the carrier, and the scans of what
 * travels with the load. One row an order and kind; its scans are files whose subject is the row.
 */
return new class extends Migration {
    public function up(): void
    {
        if (Schema::hasTable('order_papers')) {
            return;
        }

        Schema::create('order_papers', function (Blueprint $table) {
            $table->increments('id');
            $table->uuid('uuid')->unique();
            $table->uuid('company_uuid')->index();
            $table->uuid('order_uuid')->index();
            $table->string('kind', 32);
            // what was typed on it; null for a paper that is only a scan
            $table->json('data')->nullable();
            $table->uuid('updated_by_uuid')->nullable();
            $table->timestamps();
            // every Fleetbase model has it; a paper is never deleted, only its scans are
            $table->softDeletes();
            $table->unique(['order_uuid', 'kind']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('order_papers');
    }
};
