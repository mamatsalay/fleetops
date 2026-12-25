/** Lines of the papers written here, in the order they are asked for; `rows` makes a line several rows high. */
const FIELDS = {
    cmr: [
        { name: 'number' },
        { name: 'sender', rows: 3 },
        { name: 'consignee', rows: 3 },
        { name: 'loading_place', rows: 2 },
        { name: 'loading_date' },
        { name: 'delivery_place', rows: 2 },
        { name: 'documents', rows: 2 },
        { name: 'goods' },
        { name: 'instructions', rows: 2 },
        { name: 'payment' },
        { name: 'carrier', rows: 3 },
        { name: 'vehicle' },
        { name: 'trailer' },
        { name: 'successive_carriers', rows: 2 },
        { name: 'reservations', rows: 2 },
        { name: 'agreements', rows: 2 },
        { name: 'made_in' },
        { name: 'made_on' },
    ],
    carrier_order: [
        { name: 'number' },
        { name: 'date' },
        { name: 'customer', rows: 4 },
        { name: 'carrier', rows: 4 },
        { name: 'loading_place', rows: 2 },
        { name: 'loading_date' },
        { name: 'delivery_place', rows: 2 },
        { name: 'delivery_date' },
        { name: 'borders' },
        { name: 'cargo', rows: 2 },
        { name: 'weight' },
        { name: 'truck_body' },
        { name: 'driver' },
        { name: 'vehicle' },
        { name: 'trailer' },
        { name: 'price' },
        { name: 'payment_terms', rows: 2 },
        { name: 'terms', rows: 5 },
    ],
};

export const GOODS = ['name', 'packages', 'packing', 'weight', 'volume', 'code', 'marks'];

/** Rows that fit on the page. */
export const MOST_GOODS = 8;

/** What a kind asks for, `[{ name, rows?, isGoods, label }]`. */
export function paperFields(kind) {
    return (FIELDS[kind] ?? []).map((field) => ({ ...field, isGoods: field.name === 'goods', label: `order-papers.field.${field.name}` }));
}

export function emptyGoods() {
    return Object.fromEntries(GOODS.map((name) => [name, '']));
}
