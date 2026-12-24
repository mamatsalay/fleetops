import translate from '@fleetbase/ember-ui/utils/translate';
/** What a new order can take from another. Dates, the driver, proof and tracking stay with the old one. */
export const COPY_PARTS = [
    {
        key: 'type',
        get label() {
            return translate('fleetops-js.type-and-options', 'Type and options');
        },
        get hint() {
            return translate('fleetops-js.order-type-facilitator-ad-hoc-proof-priority', 'Order type, facilitator, ad hoc, proof, priority, skills and vehicle type');
        },
    },
    {
        key: 'customer',
        get label() {
            return translate('fleetops-js.customer', 'Customer');
        },
        get hint() {
            return translate('fleetops-js.who-the-order-is-for-and-whose', 'Who the order is for, and whose each stop is');
        },
    },
    {
        key: 'stops',
        get label() {
            return translate('fleetops-js.stops', 'Stops');
        },
        get hint() {
            return translate('fleetops-js.addresses-times-and-what-the-driver-should', 'Addresses, times and what the driver should know');
        },
    },
    {
        key: 'items',
        get label() {
            return translate('fleetops-js.items', 'Items');
        },
        get hint() {
            return translate('fleetops-js.what-is-moved-with-its-size-and', 'What is moved, with its size and weight');
        },
    },
    {
        key: 'notes',
        get label() {
            return translate('fleetops-js.notes-and-metadata', 'Notes and metadata');
        },
    },
];

export const ALL_PARTS = COPY_PARTS.map(({ key }) => key);

/** An order's own settings that make sense on another one. */
const OPTION_FIELDS = ['adhoc', 'adhoc_distance', 'adhoc_strategy', 'pod_required', 'pod_method', 'orchestrator_priority', 'required_skills', 'required_vehicle_type'];

/** The values of `type and options`, less what the order has none of. */
export function copiedOptions(order) {
    return Object.fromEntries(
        OPTION_FIELDS.map((key) => [key, order?.[key]])
            .filter(([, value]) => value !== null && value !== undefined)
            .map(([key, value]) => [key, Array.isArray(value) ? [...value] : value])
    );
}

/** Metadata a person gave, not what the system keeps in it. */
export function copiedMeta(meta) {
    return Object.fromEntries(Object.entries(meta && typeof meta === 'object' ? meta : {}).filter(([key]) => !key.startsWith('_')));
}

const nameOf = (place) => place?.name || place?.street1 || place?.address || null;

/** An order in a line: its number, customer, first and last stop, and how many it has. */
export function copySummary(order) {
    const { payload } = order ?? {};
    const places = [payload?.pickup, ...[...(payload?.waypoints ?? [])].map((waypoint) => waypoint?.place ?? waypoint), payload?.dropoff].filter(Boolean);
    const first = nameOf(places[0]);
    const last = places.length > 1 ? nameOf(places[places.length - 1]) : null;
    return {
        number: order?.tracking || order?.public_id || '',
        customer: order?.customer?.name ?? order?.customer_name ?? '—',
        route: [first, last].filter(Boolean).join(' → ') || '—',
        stops: places.length,
    };
}
