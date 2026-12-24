import Component from '@glimmer/component';
import { inject as service } from '@ember/service';
import { tracked } from '@glimmer/tracking';
import { action } from '@ember/object';
import { task } from 'ember-concurrency';
import { buildRouteTypeSummary } from '../../utils/order-route-summary';
import spreadsheetLibrary from '../../utils/spreadsheet-library';
import translate from '@fleetbase/ember-ui/utils/translate';

/**
 * Orchestrator Import Modal
 *
 * Three-step import flow:
 *   1. Upload  — drag-and-drop or browse for CSV / Excel file
 *   2. Map     — map file columns to Fleetbase order fields (grouped by section)
 *   3. Preview — validate rows, review errors, confirm import
 *
 * The import template supports two order types:
 *   - pickup_dropoff  (default) — a single pickup and a single dropoff address
 *   - multi_waypoint            — multiple waypoints identified by a shared order_ref
 *
 * Entity resolution (customer, facilitator, vehicle, driver) is performed
 * server-side: existing records are found by email/phone/plate before creating new ones.
 */

// ── Field sections ─────────────────────────────────────────────────────────────
const FIELD_SECTIONS = [
    {
        key: 'order',
        get label() {
            return translate('fleetops-js.order-details', 'Order Details');
        },
        fields: [
            {
                key: 'order_type',
                get label() {
                    return translate('fleetops-js.order-type', 'Order Type');
                },
                required: false,
                hint: 'pickup_dropoff or multi_waypoint',
            },
            {
                key: 'order_ref',
                get label() {
                    return translate('fleetops-js.order-reference', 'Order Reference');
                },
                required: false,
                get hint() {
                    return translate('fleetops-js.groups-rows-into-one-multi-waypoint-order', 'Groups rows into one multi-waypoint order');
                },
            },
            {
                key: 'internal_id',
                get label() {
                    return translate('fleetops-js.internal-id', 'Internal ID');
                },
                required: false,
            },
            {
                key: 'type',
                get label() {
                    return translate('fleetops-js.order-config-slug', 'Order Config Slug');
                },
                required: false,
                hint: 'e.g. default, delivery, transfer',
            },
            {
                key: 'status',
                get label() {
                    return translate('fleetops-js.status', 'Status');
                },
                required: false,
            },
            {
                key: 'scheduled_at',
                get label() {
                    return translate('fleetops-js.scheduled-at', 'Scheduled At');
                },
                required: false,
                hint: 'YYYY-MM-DD HH:mm',
            },
            {
                key: 'notes',
                get label() {
                    return translate('fleetops-js.notes', 'Notes');
                },
                required: false,
            },
            {
                key: 'priority',
                get label() {
                    return translate('fleetops-js.priority-0-100', 'Priority (0-100)');
                },
                required: false,
            },
            {
                key: 'time_window_start',
                get label() {
                    return translate('fleetops-js.time-window-start', 'Time Window Start');
                },
                required: false,
                hint: 'HH:mm',
            },
            {
                key: 'time_window_end',
                get label() {
                    return translate('fleetops-js.time-window-end', 'Time Window End');
                },
                required: false,
                hint: 'HH:mm',
            },
            {
                key: 'service_time_min',
                get label() {
                    return translate('fleetops-js.service-time-min', 'Service Time (min)');
                },
                required: false,
            },
            {
                key: 'required_skills',
                get label() {
                    return translate('fleetops-js.required-skills', 'Required Skills');
                },
                required: false,
                get hint() {
                    return translate('fleetops-js.comma-separated', 'Comma-separated');
                },
            },
        ],
    },
    {
        key: 'pickup',
        get label() {
            return translate('fleetops-js.pickup-origin', 'Pickup / Origin');
        },
        fields: [
            {
                key: 'pickup_name',
                get label() {
                    return translate('fleetops-js.pickup-name', 'Pickup Name');
                },
                required: false,
            },
            {
                key: 'pickup_street1',
                get label() {
                    return translate('fleetops-js.pickup-street-1', 'Pickup Street 1');
                },
                required: false,
            },
            {
                key: 'pickup_street2',
                get label() {
                    return translate('fleetops-js.pickup-street-2', 'Pickup Street 2');
                },
                required: false,
            },
            {
                key: 'pickup_city',
                get label() {
                    return translate('fleetops-js.pickup-city', 'Pickup City');
                },
                required: false,
            },
            {
                key: 'pickup_state',
                get label() {
                    return translate('fleetops-js.pickup-state', 'Pickup State');
                },
                required: false,
            },
            {
                key: 'pickup_postal_code',
                get label() {
                    return translate('fleetops-js.pickup-postal-code', 'Pickup Postal Code');
                },
                required: false,
            },
            {
                key: 'pickup_country',
                get label() {
                    return translate('fleetops-js.pickup-country', 'Pickup Country');
                },
                required: false,
                get hint() {
                    return translate('fleetops-js.iso-3166-1-alpha-2', 'ISO 3166-1 alpha-2');
                },
            },
            {
                key: 'pickup_phone',
                get label() {
                    return translate('fleetops-js.pickup-phone', 'Pickup Phone');
                },
                required: false,
            },
            {
                key: 'pickup_lat',
                get label() {
                    return translate('fleetops-js.pickup-latitude', 'Pickup Latitude');
                },
                required: false,
            },
            {
                key: 'pickup_lng',
                get label() {
                    return translate('fleetops-js.pickup-longitude', 'Pickup Longitude');
                },
                required: false,
            },
        ],
    },
    {
        key: 'dropoff',
        get label() {
            return translate('fleetops-js.dropoff-destination', 'Dropoff / Destination');
        },
        fields: [
            {
                key: 'dropoff_name',
                get label() {
                    return translate('fleetops-js.dropoff-name', 'Dropoff Name');
                },
                required: false,
            },
            {
                key: 'dropoff_street1',
                get label() {
                    return translate('fleetops-js.dropoff-street-1', 'Dropoff Street 1');
                },
                required: true,
            },
            {
                key: 'dropoff_street2',
                get label() {
                    return translate('fleetops-js.dropoff-street-2', 'Dropoff Street 2');
                },
                required: false,
            },
            {
                key: 'dropoff_city',
                get label() {
                    return translate('fleetops-js.dropoff-city', 'Dropoff City');
                },
                required: false,
            },
            {
                key: 'dropoff_state',
                get label() {
                    return translate('fleetops-js.dropoff-state', 'Dropoff State');
                },
                required: false,
            },
            {
                key: 'dropoff_postal_code',
                get label() {
                    return translate('fleetops-js.dropoff-postal-code', 'Dropoff Postal Code');
                },
                required: false,
            },
            {
                key: 'dropoff_country',
                get label() {
                    return translate('fleetops-js.dropoff-country', 'Dropoff Country');
                },
                required: false,
                get hint() {
                    return translate('fleetops-js.iso-3166-1-alpha-2', 'ISO 3166-1 alpha-2');
                },
            },
            {
                key: 'dropoff_phone',
                get label() {
                    return translate('fleetops-js.dropoff-phone', 'Dropoff Phone');
                },
                required: false,
            },
            {
                key: 'dropoff_lat',
                get label() {
                    return translate('fleetops-js.dropoff-latitude', 'Dropoff Latitude');
                },
                required: false,
            },
            {
                key: 'dropoff_lng',
                get label() {
                    return translate('fleetops-js.dropoff-longitude', 'Dropoff Longitude');
                },
                required: false,
            },
        ],
    },
    {
        key: 'payload',
        get label() {
            return translate('fleetops-js.payload', 'Payload');
        },
        fields: [
            {
                key: 'weight_kg',
                get label() {
                    return translate('fleetops-js.weight-kg', 'Weight (kg)');
                },
                required: false,
            },
            {
                key: 'volume_m3',
                get label() {
                    return translate('fleetops-js.volume-m3', 'Volume (m3)');
                },
                required: false,
            },
            {
                key: 'parcels',
                get label() {
                    return translate('fleetops-js.parcels', 'Parcels');
                },
                required: false,
            },
            {
                key: 'cod_amount',
                get label() {
                    return translate('fleetops-js.cod-amount', 'COD Amount');
                },
                required: false,
            },
            {
                key: 'cod_currency',
                get label() {
                    return translate('fleetops-js.cod-currency', 'COD Currency');
                },
                required: false,
                get hint() {
                    return translate('fleetops-js.iso-4217-e-g-usd', 'ISO 4217, e.g. USD');
                },
            },
        ],
    },
    {
        key: 'customer',
        get label() {
            return translate('fleetops-js.customer', 'Customer');
        },
        fields: [
            {
                key: 'customer_name',
                get label() {
                    return translate('fleetops-js.customer-name', 'Customer Name');
                },
                required: false,
            },
            {
                key: 'customer_email',
                get label() {
                    return translate('fleetops-js.customer-email', 'Customer Email');
                },
                required: false,
                get hint() {
                    return translate('fleetops-js.used-to-look-up-or-create-a', 'Used to look up or create a contact');
                },
            },
            {
                key: 'customer_phone',
                get label() {
                    return translate('fleetops-js.customer-phone', 'Customer Phone');
                },
                required: false,
            },
            {
                key: 'customer_type',
                get label() {
                    return translate('fleetops-js.customer-type', 'Customer Type');
                },
                required: false,
                hint: 'contact (default) or vendor',
            },
        ],
    },
    {
        key: 'facilitator',
        get label() {
            return translate('fleetops-js.facilitator', 'Facilitator');
        },
        fields: [
            {
                key: 'facilitator_name',
                get label() {
                    return translate('fleetops-js.facilitator-name', 'Facilitator Name');
                },
                required: false,
            },
            {
                key: 'facilitator_email',
                get label() {
                    return translate('fleetops-js.facilitator-email', 'Facilitator Email');
                },
                required: false,
                get hint() {
                    return translate('fleetops-js.used-to-look-up-or-create-a-2', 'Used to look up or create a vendor');
                },
            },
            {
                key: 'facilitator_phone',
                get label() {
                    return translate('fleetops-js.facilitator-phone', 'Facilitator Phone');
                },
                required: false,
            },
            {
                key: 'facilitator_type',
                get label() {
                    return translate('fleetops-js.facilitator-type', 'Facilitator Type');
                },
                required: false,
                hint: 'contact or vendor (default)',
            },
        ],
    },
    {
        key: 'vehicle',
        get label() {
            return translate('fleetops-js.vehicle', 'Vehicle');
        },
        fields: [
            {
                key: 'vehicle_plate',
                get label() {
                    return translate('fleetops-js.vehicle-plate', 'Vehicle Plate');
                },
                required: false,
                get hint() {
                    return translate('fleetops-js.looks-up-vehicle-by-plate-number', 'Looks up vehicle by plate number');
                },
            },
        ],
    },
    {
        key: 'driver',
        get label() {
            return translate('fleetops-js.driver', 'Driver');
        },
        fields: [
            {
                key: 'driver_name',
                get label() {
                    return translate('fleetops-js.driver-name', 'Driver Name');
                },
                required: false,
            },
            {
                key: 'driver_phone',
                get label() {
                    return translate('fleetops-js.driver-phone', 'Driver Phone');
                },
                required: false,
                get hint() {
                    return translate('fleetops-js.used-to-look-up-driver', 'Used to look up driver');
                },
            },
            {
                key: 'driver_email',
                get label() {
                    return translate('fleetops-js.driver-email', 'Driver Email');
                },
                required: false,
            },
        ],
    },
    {
        key: 'entity',
        get label() {
            return translate('fleetops-js.entity-item-parcel-passenger', 'Entity (Item / Parcel / Passenger)');
        },
        fields: [
            {
                key: 'entity_name',
                get label() {
                    return translate('fleetops-js.entity-name', 'Entity Name');
                },
                required: false,
                get hint() {
                    return translate('fleetops-js.name-of-the-item-parcel-or-passenger', 'Name of the item, parcel or passenger');
                },
            },
            {
                key: 'entity_type',
                get label() {
                    return translate('fleetops-js.entity-type', 'Entity Type');
                },
                required: false,
                hint: 'e.g. parcel, passenger, pallet',
            },
            {
                key: 'entity_description',
                get label() {
                    return translate('fleetops-js.entity-description', 'Entity Description');
                },
                required: false,
            },
            {
                key: 'entity_sku',
                get label() {
                    return translate('fleetops-js.entity-sku', 'Entity SKU');
                },
                required: false,
            },
            {
                key: 'entity_barcode',
                get label() {
                    return translate('fleetops-js.entity-barcode', 'Entity Barcode');
                },
                required: false,
            },
            {
                key: 'entity_internal_id',
                get label() {
                    return translate('fleetops-js.entity-internal-id', 'Entity Internal ID');
                },
                required: false,
            },
            {
                key: 'entity_declared_value',
                get label() {
                    return translate('fleetops-js.declared-value', 'Declared Value');
                },
                required: false,
            },
            {
                key: 'entity_currency',
                get label() {
                    return translate('fleetops-js.entity-currency', 'Entity Currency');
                },
                required: false,
                get hint() {
                    return translate('fleetops-js.iso-4217-e-g-usd', 'ISO 4217, e.g. USD');
                },
            },
            {
                key: 'entity_price',
                get label() {
                    return translate('fleetops-js.entity-price', 'Entity Price');
                },
                required: false,
            },
            {
                key: 'entity_sale_price',
                get label() {
                    return translate('fleetops-js.entity-sale-price', 'Entity Sale Price');
                },
                required: false,
            },
            {
                key: 'entity_weight',
                get label() {
                    return translate('fleetops-js.entity-weight', 'Entity Weight');
                },
                required: false,
            },
            {
                key: 'entity_weight_unit',
                get label() {
                    return translate('fleetops-js.weight-unit', 'Weight Unit');
                },
                required: false,
                hint: 'kg, lb, g, oz',
            },
            {
                key: 'entity_length',
                get label() {
                    return translate('fleetops-js.entity-length', 'Entity Length');
                },
                required: false,
            },
            {
                key: 'entity_width',
                get label() {
                    return translate('fleetops-js.entity-width', 'Entity Width');
                },
                required: false,
            },
            {
                key: 'entity_height',
                get label() {
                    return translate('fleetops-js.entity-height', 'Entity Height');
                },
                required: false,
            },
            {
                key: 'entity_dimensions_unit',
                get label() {
                    return translate('fleetops-js.dimensions-unit', 'Dimensions Unit');
                },
                required: false,
                hint: 'cm, m, in, ft',
            },
            {
                key: 'entity_destination',
                get label() {
                    return translate('fleetops-js.entity-destination', 'Entity Destination');
                },
                required: false,
                hint: 'pickup, dropoff, or waypoint index (0,1,2…). Add extra rows with the same order_ref to attach multiple entities to one order.',
            },
        ],
    },
];

/** Flat list of all target fields (used for column-mapping state). */
const TARGET_FIELDS = FIELD_SECTIONS.flatMap((s) => s.fields);

/** Auto-mapping aliases: key => array of substrings to match against column names. */
const ALIASES = {
    order_type: ['order type', 'order_type', 'type of order'],
    order_ref: ['order ref', 'order_ref', 'ref', 'group', 'batch'],
    internal_id: ['internal id', 'internal_id', 'internal ref'],
    type: ['order config', 'config slug', 'order slug'],
    status: ['status'],
    scheduled_at: ['scheduled', 'delivery date', 'date', 'delivery time'],
    notes: ['notes', 'instructions', 'remarks', 'reference'],
    priority: ['priority', 'urgency'],
    time_window_start: ['time window start', 'tw start', 'earliest', 'from time'],
    time_window_end: ['time window end', 'tw end', 'latest', 'to time'],
    service_time_min: ['service time', 'dwell time', 'stop time'],
    required_skills: ['skills', 'requirements', 'required skills'],
    pickup_name: ['pickup name', 'origin name', 'from name'],
    pickup_street1: ['pickup street', 'pickup address', 'from address', 'origin address', 'collection address', 'pick up'],
    pickup_street2: ['pickup street 2', 'pickup address 2'],
    pickup_city: ['pickup city', 'origin city', 'from city'],
    pickup_state: ['pickup state', 'origin state', 'from state'],
    pickup_postal_code: ['pickup postal', 'pickup zip', 'origin postal'],
    pickup_country: ['pickup country', 'origin country'],
    pickup_phone: ['pickup phone', 'origin phone'],
    pickup_lat: ['pickup lat', 'origin lat', 'from lat'],
    pickup_lng: ['pickup lng', 'pickup lon', 'origin lng', 'from lng'],

    dropoff_name: ['dropoff name', 'destination name', 'to name', 'delivery name'],
    dropoff_street1: ['dropoff street', 'dropoff address', 'to address', 'destination address', 'delivery address', 'drop off'],
    dropoff_street2: ['dropoff street 2', 'dropoff address 2'],
    dropoff_city: ['dropoff city', 'destination city', 'to city'],
    dropoff_state: ['dropoff state', 'destination state'],
    dropoff_postal_code: ['dropoff postal', 'dropoff zip', 'destination postal'],
    dropoff_country: ['dropoff country', 'destination country'],
    dropoff_phone: ['dropoff phone', 'recipient phone'],
    dropoff_lat: ['dropoff lat', 'destination lat', 'to lat'],
    dropoff_lng: ['dropoff lng', 'dropoff lon', 'destination lng', 'to lng'],

    weight_kg: ['weight', 'kg', 'weight kg', 'gross weight'],
    volume_m3: ['volume', 'm3', 'cbm', 'cubic'],
    parcels: ['parcels', 'packages', 'pieces'],
    cod_amount: ['cod amount', 'cash on delivery', 'cod'],
    cod_currency: ['cod currency', 'currency'],
    customer_name: ['customer name', 'customer', 'recipient', 'consignee'],
    customer_email: ['customer email', 'recipient email'],
    customer_phone: ['customer phone', 'recipient phone', 'mobile'],
    customer_type: ['customer type'],
    facilitator_name: ['facilitator name', 'facilitator', 'vendor name', 'partner'],
    facilitator_email: ['facilitator email', 'vendor email'],
    facilitator_phone: ['facilitator phone', 'vendor phone'],
    facilitator_type: ['facilitator type', 'vendor type'],
    vehicle_plate: ['vehicle plate', 'plate number', 'plate', 'registration'],
    driver_name: ['driver name', 'driver'],
    driver_phone: ['driver phone', 'driver mobile'],
    driver_email: ['driver email'],
    entity_name: ['entity name', 'item name', 'parcel name', 'package name', 'passenger name', 'item', 'parcel'],
    entity_type: ['entity type', 'item type', 'parcel type', 'package type'],
    entity_description: ['entity description', 'item description', 'parcel description', 'description'],
    entity_sku: ['sku', 'entity sku', 'item sku', 'product code'],
    entity_barcode: ['barcode', 'entity barcode', 'item barcode'],
    entity_internal_id: ['entity internal id', 'item id', 'parcel id'],
    entity_declared_value: ['declared value', 'entity value', 'item value'],
    entity_currency: ['entity currency', 'item currency'],
    entity_price: ['entity price', 'item price', 'price'],
    entity_sale_price: ['sale price', 'entity sale price'],
    entity_weight: ['entity weight', 'item weight', 'parcel weight'],
    entity_weight_unit: ['entity weight unit', 'weight unit'],
    entity_length: ['entity length', 'item length', 'length'],
    entity_width: ['entity width', 'item width', 'width'],
    entity_height: ['entity height', 'item height', 'height'],
    entity_dimensions_unit: ['dimensions unit', 'dim unit', 'entity dim unit'],
    entity_destination: ['entity destination', 'item destination', 'deliver to', 'waypoint'],
};

/**
 * Whether a file's column name matches an auto-mapping alias. Longer aliases match
 * anywhere in the name ("pickup lat" in "Pickup Latitude"); short ones ("cod", "ref",
 * "kg") only as a whole word, so "cod" is not found in "Postal Code".
 *
 * @param {String} column
 * @param {String} alias
 * @returns {Boolean}
 */
export function columnMatchesAlias(column, alias) {
    const name = String(column ?? '').toLowerCase();
    if (alias.length > 3) return name.includes(alias);
    return name.split(/[^a-z0-9]+/).includes(alias);
}

export default class OrchestratorImportComponent extends Component {
    @service fetch;
    @service notifications;
    @service modalsManager;
    @service intl;

    // ── Step state ────────────────────────────────────────────────────────────
    @tracked step = 'upload'; // 'upload' | 'map' | 'preview'

    // ── Upload step ───────────────────────────────────────────────────────────
    @tracked selectedFile = null;
    @tracked isDraggingFile = false;
    @tracked parseError = null;
    @tracked fileColumns = [];
    @tracked rawRows = [];

    // ── Mapping step ──────────────────────────────────────────────────────────
    /** Array of { key, label, required, mappedColumn, hint? } objects. */
    @tracked columnMappings = TARGET_FIELDS.map((f) => ({ ...f, mappedColumn: null }));

    // ── Preview step ──────────────────────────────────────────────────────────
    @tracked mappedRows = [];
    @tracked validationErrors = [];

    // ── Sections (for grouped column-mapping UI) ──────────────────────────────
    get fieldSections() {
        return FIELD_SECTIONS.map((section) => ({
            ...section,
            fields: this.columnMappings.filter((m) => section.fields.some((f) => f.key === m.key)),
        }));
    }

    // ── Preview groups (grouped by order_ref for the preview table) ──────────
    /**
     * Collapses mappedRows into one entry per logical order (grouped by order_ref).
     * Each group carries summary fields used by the preview table.
     */
    get previewGroups() {
        const rows = this.mappedRows ?? [];
        const groups = new Map();

        rows.forEach((row) => {
            const key = row.order_ref || row._rowIndex || String(Math.random());
            if (!groups.has(key)) {
                groups.set(key, {
                    // identity
                    order_ref: row.order_ref || null,
                    internal_id: row.internal_id || null,
                    order_type: row.order_type || 'pickup_dropoff',
                    // addresses
                    pickup_street1: row.pickup_street1 || null,
                    pickup_city: row.pickup_city || null,
                    dropoff_street1: row.dropoff_street1 || null,
                    dropoff_city: row.dropoff_city || null,
                    // parties
                    customer_name: row.customer_name || null,
                    customer_email: row.customer_email || null,
                    facilitator_name: row.facilitator_name || null,
                    facilitator_email: row.facilitator_email || null,
                    vehicle_plate: row.vehicle_plate || null,
                    driver_name: row.driver_name || null,
                    driver_email: row.driver_email || null,
                    // schedule
                    scheduled_at: row.scheduled_at || null,
                    // counters
                    waypointCount: 0,
                    entityCount: 0,
                    // validation
                    hasError: false,
                    errorMessage: null,
                });
            }
            const g = groups.get(key);

            // Count waypoint stops (rows with a dropoff address for multi_waypoint)
            if (row.order_type === 'multi_waypoint' && row.dropoff_street1) {
                g.waypointCount += 1;
            }

            // Count entities (rows with entity_name)
            if (row.entity_name) {
                g.entityCount += 1;
            }

            // Propagate errors
            if (row._error) {
                g.hasError = true;
                g.errorMessage = row._error;
            }

            // Fill in missing address/party fields from later rows in the group
            if (!g.pickup_street1 && row.pickup_street1) g.pickup_street1 = row.pickup_street1;
            if (!g.pickup_city && row.pickup_city) g.pickup_city = row.pickup_city;
            if (!g.dropoff_street1 && row.dropoff_street1) g.dropoff_street1 = row.dropoff_street1;
            if (!g.dropoff_city && row.dropoff_city) g.dropoff_city = row.dropoff_city;
            if (!g.customer_name && row.customer_name) g.customer_name = row.customer_name;
            if (!g.customer_email && row.customer_email) g.customer_email = row.customer_email;
            if (!g.facilitator_name && row.facilitator_name) g.facilitator_name = row.facilitator_name;
            if (!g.facilitator_email && row.facilitator_email) g.facilitator_email = row.facilitator_email;
            if (!g.vehicle_plate && row.vehicle_plate) g.vehicle_plate = row.vehicle_plate;
            if (!g.driver_name && row.driver_name) g.driver_name = row.driver_name;
            if (!g.driver_email && row.driver_email) g.driver_email = row.driver_email;
            if (!g.scheduled_at && row.scheduled_at) g.scheduled_at = row.scheduled_at;
        });

        return Array.from(groups.values()).map((group) => ({
            ...group,
            routeSummary: this.routeTypeSummaryForGroup(group),
        }));
    }

    routeTypeSummaryForGroup(group) {
        const baseSummary = buildRouteTypeSummary({
            hasIntermediateWaypoints: group.order_type === 'multi_waypoint' || group.waypointCount > 0,
            intermediateStopCount: group.waypointCount,
        });

        return {
            ...baseSummary,
            label: this.intl.t(baseSummary.translationKey, baseSummary.translationOptions),
        };
    }

    // ── Footer action buttons (injected into modal footer via modalsManager) ──
    /**
     * Returns the correct footer button array for the current step.
     * Called whenever the step changes via _setStep().
     */
    get _footerButtons() {
        const t = (key) => this.intl.t('orchestrator.' + key);

        if (this.step === 'upload') {
            return [
                {
                    type: 'primary',
                    icon: 'arrow-right',
                    iconPosition: 'right',
                    wrapperClass: 'btn-icon-right',
                    text: t('next'),
                    disabled: !this.selectedFile,
                    isLoading: this.parseFile.isRunning,
                    perform: this.parseFile,
                },
            ];
        }

        if (this.step === 'map') {
            return [
                {
                    type: 'default',
                    icon: 'arrow-left',
                    iconPosition: 'left',
                    text: t('back'),
                    onClick: () => this._setStep('upload'),
                },
                {
                    type: 'primary',
                    icon: 'arrow-right',
                    iconPosition: 'right',
                    wrapperClass: 'btn-icon-right',
                    text: t('next'),
                    disabled: !this.mappingIsValid,
                    isLoading: this.buildPreview.isRunning,
                    perform: this.buildPreview,
                },
            ];
        }

        if (this.step === 'preview') {
            const isRunning = this.submitImport.isRunning;
            return [
                {
                    type: 'default',
                    icon: 'arrow-left',
                    iconPosition: 'left',
                    text: t('back'),
                    disabled: isRunning,
                    onClick: () => this._setStep('map'),
                },
                {
                    type: 'success',
                    icon: isRunning ? 'spinner' : 'file-import',
                    text: isRunning ? t('importing') : t('import-confirm'),
                    disabled: isRunning,
                    isLoading: isRunning,
                    perform: this.submitImport,
                },
            ];
        }

        return [];
    }

    /** Update the modal footer buttons whenever the step changes. */
    _syncFooterButtons() {
        this.modalsManager.setOption('actionButtons', this._footerButtons);
    }

    /** Change step and sync footer buttons. */
    _setStep(step) {
        this.step = step;
        this._syncFooterButtons();
    }

    // ── Upload handlers ───────────────────────────────────────────────────────
    /**
     * Called by ember-file-upload's FileDropzone / UploadButton when a file is
     * added to the queue. The `file` object is an ember-file-upload UploadFile
     * wrapper — we extract the underlying native File from `file.file`.
     */
    @action onFileQueued(file) {
        const nativeFile = file?.file ?? file;
        if (nativeFile instanceof File) {
            this._setFile(nativeFile);
        }
        // Remove from the upload queue — we handle the file ourselves (no server upload).
        file?.queue?.remove(file);
    }

    @action onFileDragOver(event) {
        event.preventDefault();
        this.isDraggingFile = true;
    }

    @action onFileDragLeave() {
        this.isDraggingFile = false;
    }

    @action onFileDrop(event) {
        event.preventDefault();
        this.isDraggingFile = false;
        const file = event.dataTransfer?.files?.[0];
        if (file) this._setFile(file);
    }

    @action onFileSelected(event) {
        const file = event.target?.files?.[0];
        if (file) this._setFile(file);
    }

    @action clearFile() {
        this.selectedFile = null;
        this.parseError = null;
        this.fileColumns = [];
        this.rawRows = [];
        this._syncFooterButtons();
    }

    _setFile(file) {
        const allowed = ['text/csv', 'application/vnd.ms-excel', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];
        const ext = file.name.split('.').pop()?.toLowerCase();
        if (!allowed.includes(file.type) && !['csv', 'xlsx', 'xls'].includes(ext)) {
            this.parseError = this.intl.t('orchestrator.invalid-file-type');
            return;
        }
        this.selectedFile = file;
        this.parseError = null;
        this._syncFooterButtons();
    }

    get formattedFileSize() {
        if (!this.selectedFile) return '';
        const bytes = this.selectedFile.size;
        if (bytes < 1024) return `${bytes} B`;
        if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
        return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    }

    // ── Parse file ────────────────────────────────────────────────────────────
    @task *parseFile() {
        this.parseError = null;
        try {
            const ext = this.selectedFile.name.split('.').pop()?.toLowerCase();
            let columns, rows;
            if (ext === 'xlsx' || ext === 'xls') {
                ({ columns, rows } = yield this._parseXlsx(this.selectedFile));
            } else {
                const text = yield this._readFileAsText(this.selectedFile);
                ({ columns, rows } = this._parseCsv(text));
            }
            this.fileColumns = columns;
            this.rawRows = rows;
            this._autoMapColumns(columns);
            this._setStep('map');
        } catch (error) {
            this.parseError = error.message ?? this.intl.t('orchestrator.parse-error');
        }
    }

    _readFileAsText(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = () => reject(new Error(this.intl.t('orchestrator.read-error')));
            reader.readAsText(file);
        });
    }

    _readFileAsArrayBuffer(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => resolve(e.target.result);
            reader.onerror = () => reject(new Error(this.intl.t('orchestrator.read-error')));
            reader.readAsArrayBuffer(file);
        });
    }

    /** The first sheet of an Excel file as an array of arrays: the header, then the data rows. */
    async _readSheet(file) {
        const XLSX = await spreadsheetLibrary.load();
        if (!XLSX) {
            throw new Error(this.intl.t('orchestrator.spreadsheet-reader-unavailable'));
        }

        const buffer = await this._readFileAsArrayBuffer(file);
        const workbook = XLSX.read(buffer, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        return XLSX.utils.sheet_to_json(sheet, { header: 1, defval: '' });
    }

    async _parseXlsx(file) {
        const aoa = await this._readSheet(file);
        if (!aoa.length) throw new Error(this.intl.t('orchestrator.empty-file'));
        // First row is the header — strip leading/trailing spaces and any trailing asterisks
        const rawHeaders = aoa[0];
        const columns = rawHeaders.map((h) =>
            String(h)
                .trim()
                .replace(/\s*\*$/, '')
        );
        // Take up to 3 sample data rows
        const rows = aoa.slice(1, 4).map((rowArr) => {
            return Object.fromEntries(columns.map((col, i) => [col, rowArr[i] ?? '']));
        });
        return { columns, rows };
    }

    _parseCsv(text) {
        const lines = text.split(/\r?\n/).filter((l) => l.trim());
        if (!lines.length) throw new Error(this.intl.t('orchestrator.empty-file'));
        const columns = this._parseCsvLine(lines[0]);
        const rows = lines.slice(1, 4).map((line) => {
            const vals = this._parseCsvLine(line);
            return Object.fromEntries(columns.map((col, i) => [col, vals[i] ?? '']));
        });
        return { columns, rows };
    }

    /** Parse a single CSV line, respecting quoted fields. */
    _parseCsvLine(line) {
        const result = [];
        let current = '';
        let inQuotes = false;
        for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            if (ch === '"') {
                if (inQuotes && line[i + 1] === '"') {
                    current += '"';
                    i++;
                } else {
                    inQuotes = !inQuotes;
                }
            } else if (ch === ',' && !inQuotes) {
                result.push(current.trim());
                current = '';
            } else {
                current += ch;
            }
        }
        result.push(current.trim());
        return result;
    }

    _autoMapColumns(columns) {
        this.columnMappings = this.columnMappings.map((mapping) => {
            const aliases = ALIASES[mapping.key] ?? [];
            const matched = columns.find((col) => aliases.some((alias) => columnMatchesAlias(col, alias)));
            return { ...mapping, mappedColumn: matched ?? null };
        });
    }

    // ── Column mapping helpers ────────────────────────────────────────────────

    /**
     * Plain string options for the column-mapping selects.
     * The empty string '' is used as the "skip" sentinel — the <Select>
     * component renders it as the placeholder / skip option.
     */
    get fileColumnOptions() {
        // Return plain strings; '' means "skip / not mapped"
        return ['', ...this.fileColumns];
    }

    get previewRows() {
        return this.rawRows;
    }

    /**
     * Handle a column-mapping select change.
     *
     * Called via {{on "change" (fn this.setColumnMapping fieldKey)}} on a
     * native <select> element, so the second argument is a DOM Event.
     * We extract event.target.value to get the selected column string.
     * An empty string means "skip / not mapped".
     */
    @action setColumnMapping(fieldKey, event) {
        const value = typeof event === 'string' ? event : (event?.target?.value ?? '');
        const mapped = value === '' ? null : value;
        this.columnMappings = this.columnMappings.map((m) => (m.key === fieldKey ? { ...m, mappedColumn: mapped } : m));
        // Re-sync footer so "Next" disabled state is updated
        this._syncFooterButtons();
    }

    /** Number of fields that have been mapped to a spreadsheet column. */
    get mappedCount() {
        return this.columnMappings.filter((m) => m.mappedColumn).length;
    }

    /** Total number of target fields. */
    get totalFieldCount() {
        return this.columnMappings.length;
    }

    get mappingIsValid() {
        // At minimum, dropoff_street1 must be mapped
        return this.columnMappings.filter((m) => m.required).every((m) => m.mappedColumn);
    }

    // ── Build preview ─────────────────────────────────────────────────────────
    @task *buildPreview() {
        try {
            const ext = this.selectedFile.name.split('.').pop()?.toLowerCase();
            let allRows;

            if (ext === 'xlsx' || ext === 'xls') {
                // Re-parse the full xlsx file (all rows, not just the 3-row sample)
                const aoa = yield this._readSheet(this.selectedFile);
                const rawHeaders = aoa[0];
                const columns = rawHeaders.map((h) =>
                    String(h)
                        .trim()
                        .replace(/\s*\*$/, '')
                );
                allRows = aoa.slice(1).map((rowArr) => Object.fromEntries(columns.map((col, i) => [col, rowArr[i] ?? ''])));
            } else {
                const text = yield this._readFileAsText(this.selectedFile);
                const lines = text.split(/\r?\n/).filter((l) => l.trim());
                const columns = this._parseCsvLine(lines[0]);
                allRows = lines.slice(1).map((line) => {
                    const vals = this._parseCsvLine(line);
                    return Object.fromEntries(columns.map((col, i) => [col, vals[i] ?? '']));
                });
            }

            const mapped = allRows.map((row, idx) => {
                const result = { _rowIndex: idx + 2 };
                for (const m of this.columnMappings) {
                    if (m.mappedColumn) {
                        result[m.key] = row[m.mappedColumn] ?? '';
                    }
                }
                // Validate: need at least a dropoff street address
                if (!result.dropoff_street1) {
                    result._error = this.intl.t('orchestrator.missing-dropoff');
                }
                return result;
            });

            this.mappedRows = mapped;
            this.validationErrors = mapped.filter((r) => r._error);
            this._setStep('preview');
        } catch (error) {
            this.notifications.serverError(error);
        }
    }

    // ── Submit import ────────────────────────────────────────────────
    @task *submitImport() {
        const validRows = this.mappedRows.filter((r) => !r._error);
        if (!validRows.length) {
            this.notifications.warning(this.intl.t('orchestrator.no-valid-rows'));
            return;
        }
        // Immediately push loading state to the footer button so the user
        // gets instant visual feedback and cannot double-click.
        this._syncFooterButtons();
        try {
            yield this.fetch.post('fleet-ops/orchestrator/import-orders', {
                rows: validRows,
                options: { mark_imported: true },
            });
            this.notifications.success(this.intl.t('orchestrator.import-success', { count: validRows.length }));
            if (typeof this.args.options?.onImportComplete === 'function') {
                this.args.options.onImportComplete();
            }
            if (typeof this.args.onConfirm === 'function') {
                this.args.onConfirm();
            }
        } catch (error) {
            this.notifications.serverError(error);
            // Restore the button to its normal state on error so the user
            // can retry without having to navigate away.
            this._syncFooterButtons();
        }
    }

    // ── Navigation ────────────────────────────────────────────────────────────
    @action goToUpload() {
        this._setStep('upload');
    }

    @action goToMapping() {
        this._setStep('map');
    }

    // ── Template download ─────────────────────────────────────────────────────
    @action downloadTemplate() {
        if (typeof this.args.options?.onImportTemplate === 'function') {
            return this.args.options.onImportTemplate();
        }

        // Open the import template URL for download
        window.open('https://flb-assets.s3.ap-southeast-1.amazonaws.com/import-templates/Fleetbase_Order_Import_Template.xlsx');
    }
}
