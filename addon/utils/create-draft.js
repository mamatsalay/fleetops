import translate from '@fleetbase/ember-ui/utils/translate';
/** What the new order can make without leaving it, and the records it is made as. */
export const KINDS = {
    customer: [
        {
            key: 'company',
            get label() {
                return translate('fleetops-js.company', 'Company');
            },
            model: 'vendor',
            permission: 'fleet-ops create vendor',
        },
        {
            key: 'person',
            get label() {
                return translate('fleetops-js.person', 'Person');
            },
            model: 'contact',
            permission: 'fleet-ops create contact',
        },
    ],
    facilitator: [
        {
            key: 'company',
            get label() {
                return translate('fleetops-js.company', 'Company');
            },
            model: 'vendor',
            permission: 'fleet-ops create vendor',
        },
        {
            key: 'person',
            get label() {
                return translate('fleetops-js.person', 'Person');
            },
            model: 'contact',
            permission: 'fleet-ops create contact',
        },
    ],
    place: [
        {
            key: 'place',
            get label() {
                return translate('fleetops-js.place', 'Place');
            },
            model: 'place',
            permission: 'fleet-ops create place',
        },
    ],
};

/** The kinds of `what` the user may make. */
export function kindsFor(what, can) {
    return KINDS[what].filter(({ permission }) => can(permission));
}

/** What was typed fills in the name, or the address when it reads like one. */
export function draftAttributes(what, kind, term = '') {
    const text = String(term ?? '').trim();
    if (kind === 'place') {
        return /\d/.test(text) ? { street1: text } : { name: text || null };
    }
    const own = kind === 'person' ? { type: what === 'customer' ? 'customer' : 'contact' } : { status: 'active' };
    return { ...own, name: text || null };
}

/** What is still missing before it can be saved; null when nothing is. */
export function draftNeeds(kind, record) {
    if (kind === 'place') {
        if (!String(record?.street1 ?? '').trim()) {
            return translate('fleetops-js.needs-an-address', 'Needs an address');
        }
        return record.hasValidCoordinates ? null : translate('fleetops-js.not-on-the-map-yet', 'Not on the map yet');
    }
    return String(record?.name ?? '').trim() ? null : translate('fleetops-js.needs-a-name', 'Needs a name');
}
