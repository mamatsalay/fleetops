import toPowerSelectGroups from '@fleetbase/ember-ui/utils/to-power-select-groups';
import translate from '@fleetbase/ember-ui/utils/translate';

export const driverTypes = [
    {
        get label() {
            return translate('fleetops-js.full-time', 'Full-time');
        },
        value: 'full_time',
        get description() {
            return translate('fleetops-js.permanent-employee-driver', 'Permanent employee driver');
        },
    },
    {
        get label() {
            return translate('fleetops-js.part-time', 'Part-time');
        },
        value: 'part_time',
        get description() {
            return translate('fleetops-js.part-time-or-contract-driver', 'Part-time or contract driver');
        },
    },
    {
        get label() {
            return translate('fleetops-js.contractor', 'Contractor');
        },
        value: 'contractor',
        get description() {
            return translate('fleetops-js.independent-contractor-driver', 'Independent contractor driver');
        },
    },
    {
        get label() {
            return translate('fleetops-js.owner-operator', 'Owner-Operator');
        },
        value: 'owner_operator',
        get description() {
            return translate('fleetops-js.driver-owns-and-operates-own-vehicle', 'Driver owns and operates own vehicle');
        },
    },
    {
        get label() {
            return translate('fleetops-js.temporary', 'Temporary');
        },
        value: 'temporary',
        get description() {
            return translate('fleetops-js.short-term-or-seasonal-driver', 'Short-term or seasonal driver');
        },
    },
    {
        get label() {
            return translate('fleetops-js.apprentice', 'Apprentice');
        },
        value: 'apprentice',
        get description() {
            return translate('fleetops-js.trainee-or-under-supervision-driver', 'Trainee or under-supervision driver');
        },
    },
    {
        get label() {
            return translate('fleetops-js.relief-on-call', 'Relief / On-call');
        },
        value: 'relief',
        get description() {
            return translate('fleetops-js.covers-shifts-and-peak-demand-as-needed', 'Covers shifts and peak demand as needed');
        },
    },
    {
        get label() {
            return translate('fleetops-js.hazmat-certified', 'Hazmat Certified');
        },
        value: 'hazmat',
        get description() {
            return translate('fleetops-js.qualified-to-carry-hazardous-materials', 'Qualified to carry hazardous materials');
        },
    },
    {
        get label() {
            return translate('fleetops-js.refrigerated-cargo-specialist', 'Refrigerated Cargo Specialist');
        },
        value: 'reefer_specialist',
        get description() {
            return translate('fleetops-js.experienced-with-temperature-controlled-cargo', 'Experienced with temperature-controlled cargo');
        },
    },
    {
        get label() {
            return translate('fleetops-js.oversize-heavy-haul', 'Oversize / Heavy Haul');
        },
        value: 'heavy_haul',
        get description() {
            return translate('fleetops-js.certified-for-oversize-overweight-loads', 'Certified for oversize/overweight loads');
        },
    },
    {
        get label() {
            return translate('fleetops-js.courier-last-mile', 'Courier / Last-mile');
        },
        value: 'last_mile',
        get description() {
            return translate('fleetops-js.small-parcel-urban-delivery-specialist', 'Small parcel/urban delivery specialist');
        },
    },
];

export const driverStatuses = [
    {
        get label() {
            return translate('fleetops-js.available', 'Available');
        },
        value: 'available',
        get description() {
            return translate('fleetops-js.driver-is-available-for-assignments', 'Driver is available for assignments');
        },
    },
    {
        get label() {
            return translate('fleetops-js.inactive', 'Inactive');
        },
        value: 'inactive',
        get description() {
            return translate('fleetops-js.driver-is-not-currently-active', 'Driver is not currently active');
        },
    },
    {
        get label() {
            return translate('fleetops-js.on-duty', 'On Duty');
        },
        value: 'on_duty',
        get description() {
            return translate('fleetops-js.driver-is-working-and-available', 'Driver is working and available');
        },
    },
    {
        get label() {
            return translate('fleetops-js.off-duty', 'Off Duty');
        },
        value: 'off_duty',
        get description() {
            return translate('fleetops-js.driver-is-not-working', 'Driver is not working');
        },
    },
    {
        get label() {
            return translate('fleetops-js.on-break', 'On Break');
        },
        value: 'on_break',
        get description() {
            return translate('fleetops-js.driver-is-on-a-scheduled-break', 'Driver is on a scheduled break');
        },
    },
    {
        get label() {
            return translate('fleetops-js.suspended', 'Suspended');
        },
        value: 'suspended',
        get description() {
            return translate('fleetops-js.driver-is-temporarily-suspended', 'Driver is temporarily suspended');
        },
    },
    {
        get label() {
            return translate('fleetops-js.terminated', 'Terminated');
        },
        value: 'terminated',
        get description() {
            return translate('fleetops-js.driver-no-longer-works-with-company', 'Driver no longer works with company');
        },
    },
    {
        get label() {
            return translate('fleetops-js.pre-shift', 'Pre-shift');
        },
        value: 'pre_shift',
        get description() {
            return translate('fleetops-js.clocked-in-prepping-for-shift', 'Clocked in, prepping for shift');
        },
    },
    {
        get label() {
            return translate('fleetops-js.training', 'Training');
        },
        value: 'training',
        get description() {
            return translate('fleetops-js.in-training-not-available-for-jobs', 'In training, not available for jobs');
        },
    },
    {
        get label() {
            return translate('fleetops-js.onboarding', 'Onboarding');
        },
        value: 'onboarding',
        get description() {
            return translate('fleetops-js.documents-induction-in-progress', 'Documents/induction in progress');
        },
    },
    {
        get label() {
            return translate('fleetops-js.on-route', 'On Route');
        },
        value: 'on_route',
        get description() {
            return translate('fleetops-js.actively-driving-a-planned-route', 'Actively driving a planned route');
        },
    },
    {
        get label() {
            return translate('fleetops-js.delayed', 'Delayed');
        },
        value: 'delayed',
        get description() {
            return translate('fleetops-js.experiencing-delay-traffic-weather-etc', 'Experiencing delay (traffic, weather, etc.)');
        },
    },
    {
        get label() {
            return translate('fleetops-js.accident-hold', 'Accident Hold');
        },
        value: 'accident_hold',
        get description() {
            return translate('fleetops-js.temporarily-paused-due-to-incident', 'Temporarily paused due to incident');
        },
    },
    {
        get label() {
            return translate('fleetops-js.on-leave', 'On Leave');
        },
        value: 'on_leave',
        get description() {
            return translate('fleetops-js.approved-leave-period', 'Approved leave period');
        },
    },
    {
        get label() {
            return translate('fleetops-js.no-show', 'No-show');
        },
        value: 'no_show',
        get description() {
            return translate('fleetops-js.missed-scheduled-shift', 'Missed scheduled shift');
        },
    },
    {
        get label() {
            return translate('fleetops-js.pending-verification', 'Pending Verification');
        },
        value: 'pending_verification',
        get description() {
            return translate('fleetops-js.waiting-on-document-compliance-checks', 'Waiting on document/compliance checks');
        },
    },
];

export const vehicleTypes = [
    {
        get label() {
            return translate('fleetops-js.truck', 'Truck');
        },
        value: 'truck',
        get description() {
            return translate('fleetops-js.standard-freight-truck', 'Standard freight truck');
        },
    },
    {
        get label() {
            return translate('fleetops-js.van', 'Van');
        },
        value: 'van',
        get description() {
            return translate('fleetops-js.cargo-or-delivery-van', 'Cargo or delivery van');
        },
    },
    {
        get label() {
            return translate('fleetops-js.trailer', 'Trailer');
        },
        value: 'trailer',
        get description() {
            return translate('fleetops-js.detachable-cargo-trailer', 'Detachable cargo trailer');
        },
    },
    {
        get label() {
            return translate('fleetops-js.motorbike', 'Motorbike');
        },
        value: 'motorbike',
        get description() {
            return translate('fleetops-js.two-wheeled-delivery-bike', 'Two-wheeled delivery bike');
        },
    },
    {
        get label() {
            return translate('fleetops-js.car', 'Car');
        },
        value: 'car',
        get description() {
            return translate('fleetops-js.passenger-car-or-small-vehicle', 'Passenger car or small vehicle');
        },
    },
    {
        get label() {
            return translate('fleetops-js.refrigerated-truck', 'Refrigerated Truck');
        },
        value: 'reefer',
        get description() {
            return translate('fleetops-js.temperature-controlled-transport', 'Temperature-controlled transport');
        },
    },
    {
        get label() {
            return translate('fleetops-js.container-truck', 'Container Truck');
        },
        value: 'container_truck',
        get description() {
            return translate('fleetops-js.truck-for-containerized-cargo', 'Truck for containerized cargo');
        },
    },
    {
        get label() {
            return translate('fleetops-js.tanker', 'Tanker');
        },
        value: 'tanker',
        get description() {
            return translate('fleetops-js.truck-for-liquid-gas-transport', 'Truck for liquid/gas transport');
        },
    },
    {
        get label() {
            return translate('fleetops-js.box-truck', 'Box Truck');
        },
        value: 'box_truck',
        get description() {
            return translate('fleetops-js.enclosed-box-body-truck', 'Enclosed box body truck');
        },
    },
    {
        get label() {
            return translate('fleetops-js.flatbed', 'Flatbed');
        },
        value: 'flatbed',
        get description() {
            return translate('fleetops-js.open-platform-for-oversized-cargo', 'Open platform for oversized cargo');
        },
    },
    {
        get label() {
            return translate('fleetops-js.pickup', 'Pickup');
        },
        value: 'pickup',
        get description() {
            return translate('fleetops-js.light-duty-utility-pickup', 'Light-duty utility pickup');
        },
    },
    {
        get label() {
            return translate('fleetops-js.bus-minibus', 'Bus / Minibus');
        },
        value: 'bus',
        get description() {
            return translate('fleetops-js.passenger-transport', 'Passenger transport');
        },
    },
    {
        get label() {
            return translate('fleetops-js.forklift', 'Forklift');
        },
        value: 'forklift',
        get description() {
            return translate('fleetops-js.material-handling-equipment', 'Material handling equipment');
        },
    },
    {
        get label() {
            return translate('fleetops-js.ev-electric-vehicle', 'EV (Electric Vehicle)');
        },
        value: 'ev',
        get description() {
            return translate('fleetops-js.battery-electric-vehicle', 'Battery electric vehicle');
        },
    },
    {
        get label() {
            return translate('fleetops-js.hybrid', 'Hybrid');
        },
        value: 'hybrid',
        get description() {
            return translate('fleetops-js.hybrid-electric-vehicle', 'Hybrid electric vehicle');
        },
    },
    {
        get label() {
            return translate('fleetops-js.charging-trailer', 'Charging Trailer');
        },
        value: 'charging_trailer',
        get description() {
            return translate('fleetops-js.mobile-charging-or-auxiliary-power-unit', 'Mobile charging or auxiliary power unit');
        },
    },
];

export const vehicleStatuses = [
    {
        get label() {
            return translate('fleetops-js.available', 'Available');
        },
        value: 'available',
        get description() {
            return translate('fleetops-js.vehicle-is-ready-for-use', 'Vehicle is ready for use');
        },
    },
    {
        get label() {
            return translate('fleetops-js.in-use', 'In Use');
        },
        value: 'in_use',
        get description() {
            return translate('fleetops-js.vehicle-is-assigned-to-a-driver-order', 'Vehicle is assigned to a driver/order');
        },
    },
    {
        get label() {
            return translate('fleetops-js.maintenance', 'Maintenance');
        },
        value: 'maintenance',
        get description() {
            return translate('fleetops-js.vehicle-is-under-maintenance-or-repair', 'Vehicle is under maintenance or repair');
        },
    },
    {
        get label() {
            return translate('fleetops-js.out-of-service', 'Out of Service');
        },
        value: 'out_of_service',
        get description() {
            return translate('fleetops-js.vehicle-is-not-operational', 'Vehicle is not operational');
        },
    },
    {
        get label() {
            return translate('fleetops-js.reserved', 'Reserved');
        },
        value: 'reserved',
        get description() {
            return translate('fleetops-js.vehicle-is-reserved-for-a-future-assignment', 'Vehicle is reserved for a future assignment');
        },
    },
    {
        get label() {
            return translate('fleetops-js.retired', 'Retired');
        },
        value: 'retired',
        get description() {
            return translate('fleetops-js.vehicle-is-decommissioned', 'Vehicle is decommissioned');
        },
    },
    {
        get label() {
            return translate('fleetops-js.staging', 'Staging');
        },
        value: 'staging',
        get description() {
            return translate('fleetops-js.prepped-and-queued-for-dispatch', 'Prepped and queued for dispatch');
        },
    },
    {
        get label() {
            return translate('fleetops-js.on-route', 'On Route');
        },
        value: 'on_route',
        get description() {
            return translate('fleetops-js.actively-executing-a-route', 'Actively executing a route');
        },
    },
    {
        get label() {
            return translate('fleetops-js.idle', 'Idle');
        },
        value: 'idle',
        get description() {
            return translate('fleetops-js.powered-on-but-not-moving', 'Powered on but not moving');
        },
    },
    {
        get label() {
            return translate('fleetops-js.cleaning', 'Cleaning');
        },
        value: 'cleaning',
        get description() {
            return translate('fleetops-js.under-wash-detailing', 'Under wash/detailing');
        },
    },
    {
        get label() {
            return translate('fleetops-js.awaiting-parts', 'Awaiting Parts');
        },
        value: 'awaiting_parts',
        get description() {
            return translate('fleetops-js.maintenance-waiting-for-spares', 'Maintenance waiting for spares');
        },
    },
    {
        get label() {
            return translate('fleetops-js.inspection-due', 'Inspection Due');
        },
        value: 'inspection_due',
        get description() {
            return translate('fleetops-js.compliance-inspection-required', 'Compliance inspection required');
        },
    },
    {
        get label() {
            return translate('fleetops-js.inspection-failed', 'Inspection Failed');
        },
        value: 'inspection_failed',
        get description() {
            return translate('fleetops-js.failed-inspection-cannot-dispatch', 'Failed inspection—cannot dispatch');
        },
    },
    {
        get label() {
            return translate('fleetops-js.accident-damage', 'Accident / Damage');
        },
        value: 'accident',
        get description() {
            return translate('fleetops-js.unavailable-due-to-incident', 'Unavailable due to incident');
        },
    },
    {
        get label() {
            return translate('fleetops-js.compliance-hold', 'Compliance Hold');
        },
        value: 'compliance_hold',
        get description() {
            return translate('fleetops-js.blocked-due-to-expired-docs-permits', 'Blocked due to expired docs/permits');
        },
    },
    {
        get label() {
            return translate('fleetops-js.stolen', 'Stolen');
        },
        value: 'stolen',
        get description() {
            return translate('fleetops-js.reported-stolen-do-not-dispatch', 'Reported stolen—do not dispatch');
        },
    },
];

export const vendorTypes = [
    {
        get label() {
            return translate('fleetops-js.vendor', 'Vendor');
        },
        value: 'vendor',
        get description() {
            return translate('fleetops-js.general-vendor-type-for-uncategorized-services', 'General vendor type for uncategorized services');
        },
    },
    {
        get label() {
            return translate('fleetops-js.fuel-supplier', 'Fuel Supplier');
        },
        value: 'fuel_supplier',
        get description() {
            return translate('fleetops-js.provides-fuel-for-vehicles', 'Provides fuel for vehicles');
        },
    },
    {
        get label() {
            return translate('fleetops-js.maintenance-provider', 'Maintenance Provider');
        },
        value: 'maintenance_provider',
        get description() {
            return translate('fleetops-js.performs-vehicle-repairs-maintenance', 'Performs vehicle repairs/maintenance');
        },
    },
    {
        get label() {
            return translate('fleetops-js.parts-supplier', 'Parts Supplier');
        },
        value: 'parts_supplier',
        get description() {
            return translate('fleetops-js.supplies-vehicle-parts', 'Supplies vehicle parts');
        },
    },
    {
        get label() {
            return translate('fleetops-js.technology-provider', 'Technology Provider');
        },
        value: 'tech_provider',
        get description() {
            return translate('fleetops-js.provides-software-or-hardware-services', 'Provides software or hardware services');
        },
    },
    {
        get label() {
            return translate('fleetops-js.logistics-partner', 'Logistics Partner');
        },
        value: 'logistics_partner',
        description: '3PL or logistics subcontractor',
    },
    {
        get label() {
            return translate('fleetops-js.insurance-provider', 'Insurance Provider');
        },
        value: 'insurance_provider',
        get description() {
            return translate('fleetops-js.provides-insurance-services', 'Provides insurance services');
        },
    },
    {
        get label() {
            return translate('fleetops-js.towing-service', 'Towing Service');
        },
        value: 'towing_service',
        get description() {
            return translate('fleetops-js.roadside-assistance-towing-and-recovery', 'Roadside assistance, towing, and recovery');
        },
    },
    {
        get label() {
            return translate('fleetops-js.leasing-company', 'Leasing Company');
        },
        value: 'leasing_company',
        get description() {
            return translate('fleetops-js.provides-rental-or-leased-vehicles-and-equipment', 'Provides rental or leased vehicles and equipment');
        },
    },
    {
        get label() {
            return translate('fleetops-js.driver-staffing-agency', 'Driver Staffing Agency');
        },
        value: 'driver_staffing',
        get description() {
            return translate('fleetops-js.provides-contract-or-temporary-drivers', 'Provides contract or temporary drivers');
        },
    },
    {
        get label() {
            return translate('fleetops-js.customs-broker', 'Customs Broker');
        },
        value: 'customs_broker',
        get description() {
            return translate('fleetops-js.handles-border-clearance-and-regulatory-complian', 'Handles border clearance and regulatory compliance');
        },
    },
    {
        get label() {
            return translate('fleetops-js.telematics-provider', 'Telematics Provider');
        },
        value: 'telematics_provider',
        get description() {
            return translate('fleetops-js.supplies-gps-eld-and-iot-telematics-services', 'Supplies GPS, ELD, and IoT telematics services');
        },
    },
    {
        get label() {
            return translate('fleetops-js.freight-forwarder', 'Freight Forwarder');
        },
        value: 'freight_forwarder',
        get description() {
            return translate('fleetops-js.manages-international-and-multi-modal-shipments', 'Manages international and multi-modal shipments');
        },
    },
    {
        get label() {
            return translate('fleetops-js.compliance-audit', 'Compliance / Audit');
        },
        value: 'compliance_audit',
        get description() {
            return translate('fleetops-js.regulatory-audits-safety-training', 'Regulatory audits, safety, training');
        },
    },
    {
        get label() {
            return translate('fleetops-js.wash-detailing', 'Wash & Detailing');
        },
        value: 'wash_detailing',
        get description() {
            return translate('fleetops-js.cleaning-and-sanitization-services', 'Cleaning and sanitization services');
        },
    },
    {
        get label() {
            return translate('fleetops-js.tyre-tire-service', 'Tyre / Tire Service');
        },
        value: 'tire_service',
        get description() {
            return translate('fleetops-js.tyre-sales-repair-and-fitting', 'Tyre sales, repair, and fitting');
        },
    },
    {
        get label() {
            return translate('fleetops-js.body-paint-shop', 'Body & Paint Shop');
        },
        value: 'body_paint',
        get description() {
            return translate('fleetops-js.accident-repair-and-refinishing', 'Accident repair and refinishing');
        },
    },
    {
        get label() {
            return translate('fleetops-js.storage-yard', 'Storage / Yard');
        },
        value: 'yard_storage',
        get description() {
            return translate('fleetops-js.short-long-term-vehicle-storage', 'Short/long-term vehicle storage');
        },
    },
    {
        get label() {
            return translate('fleetops-js.charging-network', 'Charging Network');
        },
        value: 'charging_network',
        get description() {
            return translate('fleetops-js.ev-charging-infrastructure-provider', 'EV charging infrastructure provider');
        },
    },
];

export const vendorStatuses = [
    {
        get label() {
            return translate('fleetops-js.active', 'Active');
        },
        value: 'active',
        get description() {
            return translate('fleetops-js.vendor-is-active-and-available', 'Vendor is active and available');
        },
    },
    {
        get label() {
            return translate('fleetops-js.inactive', 'Inactive');
        },
        value: 'inactive',
        get description() {
            return translate('fleetops-js.vendor-is-inactive-or-on-hold', 'Vendor is inactive or on hold');
        },
    },
    {
        get label() {
            return translate('fleetops-js.suspended', 'Suspended');
        },
        value: 'suspended',
        get description() {
            return translate('fleetops-js.vendor-is-temporarily-suspended', 'Vendor is temporarily suspended');
        },
    },
    {
        get label() {
            return translate('fleetops-js.blacklisted', 'Blacklisted');
        },
        value: 'blacklisted',
        get description() {
            return translate('fleetops-js.vendor-is-banned-from-operations', 'Vendor is banned from operations');
        },
    },
    {
        get label() {
            return translate('fleetops-js.connected', 'Connected');
        },
        value: 'connected',
        get description() {
            return translate('fleetops-js.api-connection-healthy', 'API connection healthy');
        },
    },
    {
        get label() {
            return translate('fleetops-js.syncing', 'Syncing');
        },
        value: 'syncing',
        get description() {
            return translate('fleetops-js.data-synchronization-in-progress', 'Data synchronization in progress');
        },
    },
    {
        get label() {
            return translate('fleetops-js.integration-error', 'Integration Error');
        },
        value: 'integration_error',
        get description() {
            return translate('fleetops-js.api-connection-failing-needs-attention', 'API connection failing—needs attention');
        },
    },
    {
        get label() {
            return translate('fleetops-js.under-review', 'Under Review');
        },
        value: 'under_review',
        get description() {
            return translate('fleetops-js.being-evaluated-for-approval', 'Being evaluated for approval');
        },
    },
    {
        get label() {
            return translate('fleetops-js.preferred', 'Preferred');
        },
        value: 'preferred',
        get description() {
            return translate('fleetops-js.preferred-supplier-with-negotiated-terms', 'Preferred supplier with negotiated terms');
        },
    },
    {
        get label() {
            return translate('fleetops-js.prequalified', 'Prequalified');
        },
        value: 'prequalified',
        get description() {
            return translate('fleetops-js.meets-minimum-standards-conditional', 'Meets minimum standards—conditional');
        },
    },
    {
        get label() {
            return translate('fleetops-js.terminated', 'Terminated');
        },
        value: 'terminated',
        get description() {
            return translate('fleetops-js.relationship-formally-ended', 'Relationship formally ended');
        },
    },
];

export const contactTypes = [
    {
        get label() {
            return translate('fleetops-js.customer', 'Customer');
        },
        value: 'customer',
        get description() {
            return translate('fleetops-js.end-customer-contact', 'End customer contact');
        },
    },
    {
        get label() {
            return translate('fleetops-js.vendor-contact', 'Vendor Contact');
        },
        value: 'vendor_contact',
        get description() {
            return translate('fleetops-js.point-of-contact-at-vendor', 'Point of contact at vendor');
        },
    },
    {
        get label() {
            return translate('fleetops-js.driver-contact', 'Driver Contact');
        },
        value: 'driver_contact',
        get description() {
            return translate('fleetops-js.driver-or-field-contact', 'Driver or field contact');
        },
    },
    {
        get label() {
            return translate('fleetops-js.fleet-manager', 'Fleet Manager');
        },
        value: 'fleet_manager',
        get description() {
            return translate('fleetops-js.contact-for-managing-fleets', 'Contact for managing fleets');
        },
    },
    {
        get label() {
            return translate('fleetops-js.support', 'Support');
        },
        value: 'support',
        get description() {
            return translate('fleetops-js.general-support-or-helpdesk-contact', 'General support or helpdesk contact');
        },
    },
    {
        get label() {
            return translate('fleetops-js.consignor', 'Consignor');
        },
        value: 'consignor',
        get description() {
            return translate('fleetops-js.sender-of-goods', 'Sender of goods');
        },
    },
    {
        get label() {
            return translate('fleetops-js.consignee', 'Consignee');
        },
        value: 'consignee',
        get description() {
            return translate('fleetops-js.receiver-of-goods', 'Receiver of goods');
        },
    },
    {
        get label() {
            return translate('fleetops-js.accounts-payable', 'Accounts Payable');
        },
        value: 'accounts_payable',
        get description() {
            return translate('fleetops-js.billing-and-payments-contact', 'Billing and payments contact');
        },
    },
    {
        get label() {
            return translate('fleetops-js.procurement', 'Procurement');
        },
        value: 'procurement',
        get description() {
            return translate('fleetops-js.purchasing-contact', 'Purchasing contact');
        },
    },
    {
        get label() {
            return translate('fleetops-js.site-security', 'Site Security');
        },
        value: 'site_security',
        get description() {
            return translate('fleetops-js.gatehouse-security-desk', 'Gatehouse/security desk');
        },
    },
    {
        get label() {
            return translate('fleetops-js.dock-manager', 'Dock Manager');
        },
        value: 'dock_manager',
        get description() {
            return translate('fleetops-js.loading-dock-operations-contact', 'Loading dock operations contact');
        },
    },
    {
        get label() {
            return translate('fleetops-js.dispatcher', 'Dispatcher');
        },
        value: 'dispatcher',
        get description() {
            return translate('fleetops-js.scheduling-and-operations-contact', 'Scheduling and operations contact');
        },
    },
];

export const entityTypes = [
    {
        get label() {
            return translate('fleetops-js.entity', 'Entity');
        },
        value: 'entity',
        get description() {
            return translate('fleetops-js.standard-generic-entity-representing-an-item', 'Standard generic entity representing an item.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.parcel', 'Parcel');
        },
        value: 'parcel',
        get description() {
            return translate('fleetops-js.standard-parcel-or-package-used-by-parcel', 'Standard parcel or package used by parcel-based pricing.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.package', 'Package');
        },
        value: 'package',
        get description() {
            return translate('fleetops-js.generic-package-or-boxed-item', 'Generic package or boxed item.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.product', 'Product');
        },
        value: 'product',
        get description() {
            return translate('fleetops-js.sellable-product-or-catalog-item', 'Sellable product or catalog item.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.item', 'Item');
        },
        value: 'item',
        get description() {
            return translate('fleetops-js.generic-inventory-item-when-no-stronger-type', 'Generic inventory item when no stronger type applies.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.sku-inventory-unit', 'SKU / Inventory Unit');
        },
        value: 'sku',
        get description() {
            return translate('fleetops-js.stock-keeping-unit-or-tracked-inventory-piece', 'Stock keeping unit or tracked inventory piece.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.document', 'Document');
        },
        value: 'document',
        get description() {
            return translate('fleetops-js.envelopes-paperwork-and-lightweight-documents', 'Envelopes, paperwork, and lightweight documents.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.envelope', 'Envelope');
        },
        value: 'envelope',
        get description() {
            return translate('fleetops-js.flat-document-mailer-or-envelope', 'Flat document mailer or envelope.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.box', 'Box');
        },
        value: 'box',
        get description() {
            return translate('fleetops-js.single-boxed-shipment-unit', 'Single boxed shipment unit.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.carton', 'Carton');
        },
        value: 'carton',
        get description() {
            return translate('fleetops-js.single-carton-box-or-case', 'Single carton, box, or case.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.case', 'Case');
        },
        value: 'case',
        get description() {
            return translate('fleetops-js.case-packed-goods-or-packaged-case', 'Case-packed goods or packaged case.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.bundle', 'Bundle');
        },
        value: 'bundle',
        get description() {
            return translate('fleetops-js.bundled-or-strapped-items-shipped-together', 'Bundled or strapped items shipped together.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.bag', 'Bag');
        },
        value: 'bag',
        get description() {
            return translate('fleetops-js.bagged-goods-sacks-or-pouches', 'Bagged goods, sacks, or pouches.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.tote', 'Tote');
        },
        value: 'tote',
        get description() {
            return translate('fleetops-js.reusable-tote-bin-or-container', 'Reusable tote, bin, or container.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.crate', 'Crate');
        },
        value: 'crate',
        get description() {
            return translate('fleetops-js.rigid-crate-or-caged-shipment-unit', 'Rigid crate or caged shipment unit.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.pallet', 'Pallet');
        },
        value: 'pallet',
        get description() {
            return translate('fleetops-js.palletized-freight-or-grouped-cargo', 'Palletized freight or grouped cargo.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.container', 'Container');
        },
        value: 'container',
        get description() {
            return translate('fleetops-js.containerized-shipment-or-storage-container', 'Containerized shipment or storage container.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.freight', 'Freight');
        },
        value: 'freight',
        get description() {
            return translate('fleetops-js.loose-freight-or-larger-shipment-unit', 'Loose freight or larger shipment unit.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.cargo', 'Cargo');
        },
        value: 'cargo',
        get description() {
            return translate('fleetops-js.general-cargo-not-classified-more-specifically', 'General cargo not classified more specifically.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.equipment', 'Equipment');
        },
        value: 'equipment',
        get description() {
            return translate('fleetops-js.tools-machines-or-operational-equipment', 'Tools, machines, or operational equipment.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.machinery', 'Machinery');
        },
        value: 'machinery',
        get description() {
            return translate('fleetops-js.industrial-machinery-or-large-mechanical-unit', 'Industrial machinery or large mechanical unit.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.asset', 'Asset');
        },
        value: 'asset',
        get description() {
            return translate('fleetops-js.tracked-business-asset-or-returnable-item', 'Tracked business asset or returnable item.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.return', 'Return');
        },
        value: 'return',
        get description() {
            return translate('fleetops-js.returned-goods-or-reverse-logistics-item', 'Returned goods or reverse-logistics item.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.sample', 'Sample');
        },
        value: 'sample',
        get description() {
            return translate('fleetops-js.sample-item-for-trial-demo-or-inspection', 'Sample item for trial, demo, or inspection.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.spare-part', 'Spare Part');
        },
        value: 'spare_part',
        get description() {
            return translate('fleetops-js.replacement-component-or-service-part', 'Replacement component or service part.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.medical-supply', 'Medical Supply');
        },
        value: 'medical_supply',
        get description() {
            return translate('fleetops-js.healthcare-lab-or-medical-delivery-item', 'Healthcare, lab, or medical delivery item.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.food', 'Food');
        },
        value: 'food',
        get description() {
            return translate('fleetops-js.prepared-food-meal-or-grocery-item', 'Prepared food, meal, or grocery item.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.beverage', 'Beverage');
        },
        value: 'beverage',
        get description() {
            return translate('fleetops-js.drink-liquid-refreshment-or-bottled-shipment', 'Drink, liquid refreshment, or bottled shipment.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.retail-goods', 'Retail Goods');
        },
        value: 'retail_goods',
        get description() {
            return translate('fleetops-js.general-consumer-or-retail-merchandise', 'General consumer or retail merchandise.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.passenger', 'Passenger');
        },
        value: 'passenger',
        get description() {
            return translate('fleetops-js.person-transported-as-part-of-the-order', 'Person transported as part of the order payload.');
        },
    },
];

export const contactStatuses = [
    {
        get label() {
            return translate('fleetops-js.active', 'Active');
        },
        value: 'active',
        get description() {
            return translate('fleetops-js.contact-is-valid-and-in-use', 'Contact is valid and in use');
        },
    },
    {
        get label() {
            return translate('fleetops-js.inactive', 'Inactive');
        },
        value: 'inactive',
        get description() {
            return translate('fleetops-js.contact-is-no-longer-valid', 'Contact is no longer valid');
        },
    },
    {
        get label() {
            return translate('fleetops-js.blocked', 'Blocked');
        },
        value: 'blocked',
        get description() {
            return translate('fleetops-js.contact-is-blocked-from-use', 'Contact is blocked from use');
        },
    },
    {
        get label() {
            return translate('fleetops-js.primary', 'Primary');
        },
        value: 'primary',
        get description() {
            return translate('fleetops-js.primary-contact-for-an-account-place', 'Primary contact for an account/place');
        },
    },
    {
        get label() {
            return translate('fleetops-js.verified', 'Verified');
        },
        value: 'verified',
        get description() {
            return translate('fleetops-js.email-phone-verified', 'Email/phone verified');
        },
    },
    {
        get label() {
            return translate('fleetops-js.unverified', 'Unverified');
        },
        value: 'unverified',
        get description() {
            return translate('fleetops-js.contact-details-not-verified', 'Contact details not verified');
        },
    },
    {
        get label() {
            return translate('fleetops-js.do-not-contact', 'Do Not Contact');
        },
        value: 'do_not_contact',
        get description() {
            return translate('fleetops-js.respect-dnc-for-this-contact', 'Respect DNC for this contact');
        },
    },
    {
        get label() {
            return translate('fleetops-js.archived', 'Archived');
        },
        value: 'archived',
        get description() {
            return translate('fleetops-js.kept-for-record-not-actively-used', 'Kept for record; not actively used');
        },
    },
];

export const fleetTypes = [
    {
        get label() {
            return translate('fleetops-js.regional-fleet', 'Regional Fleet');
        },
        value: 'regional',
        get description() {
            return translate('fleetops-js.fleet-covering-a-specific-region', 'Fleet covering a specific region');
        },
    },
    {
        get label() {
            return translate('fleetops-js.long-haul-fleet', 'Long Haul Fleet');
        },
        value: 'long_haul',
        get description() {
            return translate('fleetops-js.fleet-for-cross-country-or-international-routes', 'Fleet for cross-country or international routes');
        },
    },
    {
        get label() {
            return translate('fleetops-js.urban-fleet', 'Urban Fleet');
        },
        value: 'urban',
        get description() {
            return translate('fleetops-js.fleet-for-city-local-deliveries', 'Fleet for city/local deliveries');
        },
    },
    {
        get label() {
            return translate('fleetops-js.specialized-fleet', 'Specialized Fleet');
        },
        value: 'specialized',
        get description() {
            return translate('fleetops-js.fleet-for-special-cargo-like-hazmat-or', 'Fleet for special cargo like hazmat or reefer');
        },
    },
    {
        get label() {
            return translate('fleetops-js.last-mile-fleet', 'Last-mile Fleet');
        },
        value: 'last_mile',
        get description() {
            return translate('fleetops-js.dense-urban-short-drop-operations', 'Dense urban, short-drop operations');
        },
    },
    {
        get label() {
            return translate('fleetops-js.linehaul-middle-mile', 'Linehaul / Middle-mile');
        },
        value: 'linehaul',
        get description() {
            return translate('fleetops-js.terminal-to-terminal-trunk-routes', 'Terminal-to-terminal trunk routes');
        },
    },
    {
        get label() {
            return translate('fleetops-js.service-fleet', 'Service Fleet');
        },
        value: 'service',
        get description() {
            return translate('fleetops-js.field-service-technician-vehicles', 'Field service/technician vehicles');
        },
    },
    {
        get label() {
            return translate('fleetops-js.rental-pool', 'Rental Pool');
        },
        value: 'rental_pool',
        get description() {
            return translate('fleetops-js.pool-of-shared-rental-vehicles', 'Pool of shared/rental vehicles');
        },
    },
    {
        get label() {
            return translate('fleetops-js.electric-fleet', 'Electric Fleet');
        },
        value: 'electric',
        get description() {
            return translate('fleetops-js.ev-focused-operations', 'EV-focused operations');
        },
    },
    {
        get label() {
            return translate('fleetops-js.motorcycle-courier', 'Motorcycle Courier');
        },
        value: 'moto_courier',
        get description() {
            return translate('fleetops-js.two-wheeler-delivery-fleet', 'Two-wheeler delivery fleet');
        },
    },
];

export const fleetStatuses = [
    {
        get label() {
            return translate('fleetops-js.active', 'Active');
        },
        value: 'active',
        get description() {
            return translate('fleetops-js.fleet-is-active-and-operational', 'Fleet is active and operational');
        },
    },
    {
        get label() {
            return translate('fleetops-js.inactive', 'Inactive');
        },
        value: 'inactive',
        get description() {
            return translate('fleetops-js.fleet-is-inactive-or-dissolved', 'Fleet is inactive or dissolved');
        },
    },
    {
        get label() {
            return translate('fleetops-js.on-hold', 'On Hold');
        },
        value: 'on_hold',
        get description() {
            return translate('fleetops-js.fleet-operations-are-paused', 'Fleet operations are paused');
        },
    },
    {
        get label() {
            return translate('fleetops-js.scaling', 'Scaling');
        },
        value: 'scaling',
        get description() {
            return translate('fleetops-js.actively-adding-vehicles-drivers', 'Actively adding vehicles/drivers');
        },
    },
    {
        get label() {
            return translate('fleetops-js.downsizing', 'Downsizing');
        },
        value: 'downsizing',
        get description() {
            return translate('fleetops-js.reducing-footprint', 'Reducing footprint');
        },
    },
    {
        get label() {
            return translate('fleetops-js.seasonal', 'Seasonal');
        },
        value: 'seasonal',
        get description() {
            return translate('fleetops-js.operational-during-specific-seasons', 'Operational during specific seasons');
        },
    },
    {
        get label() {
            return translate('fleetops-js.pilot', 'Pilot');
        },
        value: 'pilot',
        get description() {
            return translate('fleetops-js.trial-limited-scope-operations', 'Trial/limited-scope operations');
        },
    },
    {
        get label() {
            return translate('fleetops-js.decommissioning', 'Decommissioning');
        },
        value: 'decommissioning',
        get description() {
            return translate('fleetops-js.winding-down-reassigning-assets', 'Winding down; reassigning assets');
        },
    },
];

export const fuelReportTypes = [
    {
        get label() {
            return translate('fleetops-js.refueling', 'Refueling');
        },
        value: 'refueling',
        get description() {
            return translate('fleetops-js.standard-refueling-log', 'Standard refueling log');
        },
    },
    {
        get label() {
            return translate('fleetops-js.top-up', 'Top-up');
        },
        value: 'top_up',
        get description() {
            return translate('fleetops-js.partial-refuel', 'Partial refuel');
        },
    },
    {
        get label() {
            return translate('fleetops-js.full-tank', 'Full Tank');
        },
        value: 'full_tank',
        get description() {
            return translate('fleetops-js.complete-refuel-to-full-capacity', 'Complete refuel to full capacity');
        },
    },
    {
        get label() {
            return translate('fleetops-js.adjustment', 'Adjustment');
        },
        value: 'adjustment',
        get description() {
            return translate('fleetops-js.correction-or-manual-adjustment', 'Correction or manual adjustment');
        },
    },
    {
        get label() {
            return translate('fleetops-js.card-transaction', 'Card Transaction');
        },
        value: 'card_txn',
        get description() {
            return translate('fleetops-js.imported-from-fuel-card-processor', 'Imported from fuel card/processor');
        },
    },
    {
        get label() {
            return translate('fleetops-js.manual-entry', 'Manual Entry');
        },
        value: 'manual_entry',
        get description() {
            return translate('fleetops-js.entered-by-user-driver', 'Entered by user/driver');
        },
    },
    {
        get label() {
            return translate('fleetops-js.bulk-refuel', 'Bulk Refuel');
        },
        value: 'bulk_refuel',
        get description() {
            return translate('fleetops-js.yard-or-tank-bulk-fueling-event', 'Yard or tank bulk fueling event');
        },
    },
    {
        label: 'DEF / AdBlue',
        value: 'def',
        get description() {
            return translate('fleetops-js.diesel-exhaust-fluid-purchase', 'Diesel Exhaust Fluid purchase');
        },
    },
    {
        get label() {
            return translate('fleetops-js.transfer', 'Transfer');
        },
        value: 'transfer',
        get description() {
            return translate('fleetops-js.fuel-moved-between-assets-tanks', 'Fuel moved between assets/tanks');
        },
    },
    {
        get label() {
            return translate('fleetops-js.refund-reversal', 'Refund / Reversal');
        },
        value: 'refund',
        get description() {
            return translate('fleetops-js.refunded-or-reversed-transaction', 'Refunded or reversed transaction');
        },
    },
];

export const fuelReportStatuses = [
    {
        get label() {
            return translate('fleetops-js.recorded', 'Recorded');
        },
        value: 'recorded',
        get description() {
            return translate('fleetops-js.fuel-report-has-been-logged', 'Fuel report has been logged');
        },
    },
    {
        get label() {
            return translate('fleetops-js.verified', 'Verified');
        },
        value: 'verified',
        get description() {
            return translate('fleetops-js.fuel-report-verified-by-manager', 'Fuel report verified by manager');
        },
    },
    {
        get label() {
            return translate('fleetops-js.disputed', 'Disputed');
        },
        value: 'disputed',
        get description() {
            return translate('fleetops-js.fuel-report-is-under-review', 'Fuel report is under review');
        },
    },
    {
        get label() {
            return translate('fleetops-js.rejected', 'Rejected');
        },
        value: 'rejected',
        get description() {
            return translate('fleetops-js.fuel-report-was-rejected', 'Fuel report was rejected');
        },
    },
    {
        get label() {
            return translate('fleetops-js.pending-review', 'Pending Review');
        },
        value: 'pending',
        get description() {
            return translate('fleetops-js.awaiting-manager-verification', 'Awaiting manager verification');
        },
    },
    {
        get label() {
            return translate('fleetops-js.matched', 'Matched');
        },
        value: 'matched',
        get description() {
            return translate('fleetops-js.matched-to-trip-vehicle-automatically', 'Matched to trip/vehicle automatically');
        },
    },
    {
        get label() {
            return translate('fleetops-js.unmatched', 'Unmatched');
        },
        value: 'unmatched',
        get description() {
            return translate('fleetops-js.no-matching-trip-vehicle-found', 'No matching trip/vehicle found');
        },
    },
    {
        get label() {
            return translate('fleetops-js.flagged-anomaly', 'Flagged Anomaly');
        },
        value: 'flagged',
        get description() {
            return translate('fleetops-js.outlier-volume-price-location-time', 'Outlier (volume, price, location, time)');
        },
    },
    {
        get label() {
            return translate('fleetops-js.reimbursed', 'Reimbursed');
        },
        value: 'reimbursed',
        get description() {
            return translate('fleetops-js.driver-expense-reimbursed', 'Driver expense reimbursed');
        },
    },
];

export const inspectionFormTypes = [
    {
        label: 'DVIR',
        value: 'dvir',
        get description() {
            return translate('fleetops-js.driver-vehicle-inspection-report-the-daily-walk', 'Driver vehicle inspection report — the daily walk-round a driver signs.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.pre-trip', 'Pre-Trip');
        },
        value: 'pre_trip',
        get description() {
            return translate('fleetops-js.completed-before-the-vehicle-leaves', 'Completed before the vehicle leaves.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.post-trip', 'Post-Trip');
        },
        value: 'post_trip',
        get description() {
            return translate('fleetops-js.completed-when-the-vehicle-returns', 'Completed when the vehicle returns.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.pre-operational', 'Pre-Operational');
        },
        value: 'pre_operational',
        get description() {
            return translate('fleetops-js.checks-performed-before-operation-begins', 'Checks performed before operation begins.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.post-operational', 'Post-Operational');
        },
        value: 'post_operational',
        get description() {
            return translate('fleetops-js.checks-performed-after-operation-ends', 'Checks performed after operation ends.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.safety-inspection', 'Safety Inspection');
        },
        value: 'safety_inspection',
        get description() {
            return translate('fleetops-js.comprehensive-safety-and-compliance-inspection', 'Comprehensive safety and compliance inspection.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.maintenance-inspection', 'Maintenance Inspection');
        },
        value: 'maintenance_inspection',
        get description() {
            return translate('fleetops-js.scheduled-maintenance-check-and-service-inspecti', 'Scheduled maintenance check and service inspection.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.damage-assessment', 'Damage Assessment');
        },
        value: 'damage_assessment',
        get description() {
            return translate('fleetops-js.inspection-to-assess-damage-or-condition-issues', 'Inspection to assess damage or condition issues.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.annual-inspection', 'Annual Inspection');
        },
        value: 'annual_inspection',
        get description() {
            return translate('fleetops-js.yearly-comprehensive-vehicle-inspection', 'Yearly comprehensive vehicle inspection.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.safety', 'Safety');
        },
        value: 'safety',
        get description() {
            return translate('fleetops-js.general-safety-checklist', 'General safety checklist.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.compliance', 'Compliance');
        },
        value: 'compliance',
        get description() {
            return translate('fleetops-js.regulatory-or-audit-checklist', 'Regulatory or audit checklist.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.maintenance', 'Maintenance');
        },
        value: 'maintenance',
        get description() {
            return translate('fleetops-js.workshop-or-technician-checklist', 'Workshop or technician checklist.');
        },
    },
];

export const inspectionFormStatuses = [
    {
        get label() {
            return translate('fleetops-js.draft', 'Draft');
        },
        value: 'draft',
        get description() {
            return translate('fleetops-js.still-being-written-drivers-cannot-see-it', 'Still being written. Drivers cannot see it.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.published', 'Published');
        },
        value: 'published',
        get description() {
            return translate('fleetops-js.available-to-drivers-and-to-the-public', 'Available to drivers and to the public link.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.archived', 'Archived');
        },
        value: 'archived',
        get description() {
            return translate('fleetops-js.retired-kept-for-the-records-already-filed', 'Retired. Kept for the records already filed against it.');
        },
    },
];

export const inspectionSeverities = [
    {
        get label() {
            return translate('fleetops-js.minor', 'Minor');
        },
        value: 'low',
        get description() {
            return translate('fleetops-js.monitor-it-nothing-stops', 'Monitor it. Nothing stops.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.medium', 'Medium');
        },
        value: 'medium',
        get description() {
            return translate('fleetops-js.book-it-in', 'Book it in.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.high', 'High');
        },
        value: 'high',
        get description() {
            return translate('fleetops-js.unsafe-needs-attention-before-the-next-trip', 'Unsafe. Needs attention before the next trip.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.critical', 'Critical');
        },
        value: 'critical',
        get description() {
            return translate('fleetops-js.immobilise-the-vehicle', 'Immobilise the vehicle.');
        },
    },
];

export const inspectionSubmissionStatuses = [
    {
        get label() {
            return translate('fleetops-js.draft', 'Draft');
        },
        value: 'draft',
        get description() {
            return translate('fleetops-js.started-but-not-filed', 'Started but not filed.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.submitted', 'Submitted');
        },
        value: 'submitted',
        get description() {
            return translate('fleetops-js.filed-by-the-driver-or-the-console', 'Filed by the driver or the console.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.needs-review', 'Needs Review');
        },
        value: 'needs_review',
        get description() {
            return translate('fleetops-js.flagged-for-a-supervisor-to-look-at', 'Flagged for a supervisor to look at.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.resolved', 'Resolved');
        },
        value: 'resolved',
        get description() {
            return translate('fleetops-js.follow-up-is-complete', 'Follow-up is complete.');
        },
    },
];

export const workOrderStatuses = [
    {
        get label() {
            return translate('fleetops-js.open', 'Open');
        },
        value: 'open',
        get description() {
            return translate('fleetops-js.work-order-has-been-created-and-is', 'Work order has been created and is awaiting planning or assignment');
        },
    },
    {
        get label() {
            return translate('fleetops-js.scheduled', 'Scheduled');
        },
        value: 'scheduled',
        get description() {
            return translate('fleetops-js.work-has-been-planned-for-a-specific', 'Work has been planned for a specific service window');
        },
    },
    {
        get label() {
            return translate('fleetops-js.assigned', 'Assigned');
        },
        value: 'assigned',
        get description() {
            return translate('fleetops-js.a-technician-vendor-or-team-has-been', 'A technician, vendor, or team has been assigned');
        },
    },
    {
        get label() {
            return translate('fleetops-js.in-progress', 'In Progress');
        },
        value: 'in_progress',
        get description() {
            return translate('fleetops-js.work-is-actively-being-performed', 'Work is actively being performed');
        },
    },
    {
        get label() {
            return translate('fleetops-js.awaiting-parts', 'Awaiting Parts');
        },
        value: 'awaiting_parts',
        get description() {
            return translate('fleetops-js.work-is-blocked-until-required-parts-are', 'Work is blocked until required parts are available');
        },
    },
    {
        get label() {
            return translate('fleetops-js.awaiting-vendor', 'Awaiting Vendor');
        },
        value: 'awaiting_vendor',
        get description() {
            return translate('fleetops-js.work-is-waiting-on-a-third-party', 'Work is waiting on a third-party vendor or repair shop');
        },
    },
    {
        get label() {
            return translate('fleetops-js.on-hold', 'On Hold');
        },
        value: 'on_hold',
        get description() {
            return translate('fleetops-js.work-is-temporarily-paused', 'Work is temporarily paused');
        },
    },
    {
        get label() {
            return translate('fleetops-js.quality-check', 'Quality Check');
        },
        value: 'quality_check',
        get description() {
            return translate('fleetops-js.work-is-complete-and-awaiting-verification-or', 'Work is complete and awaiting verification or road-readiness check');
        },
    },
    {
        get label() {
            return translate('fleetops-js.closed', 'Closed');
        },
        value: 'closed',
        get description() {
            return translate('fleetops-js.work-is-complete-and-recorded-in-maintenance', 'Work is complete and recorded in maintenance history');
        },
    },
    {
        get label() {
            return translate('fleetops-js.canceled', 'Canceled');
        },
        value: 'canceled',
        get description() {
            return translate('fleetops-js.work-order-was-canceled-before-completion', 'Work order was canceled before completion');
        },
    },
];

export const workOrderCategories = [
    {
        get label() {
            return translate('fleetops-js.preventive-maintenance-pm', 'Preventive Maintenance (PM)');
        },
        value: 'preventive_maintenance',
        get description() {
            return translate('fleetops-js.scheduled-service-intended-to-prevent-failures-a', 'Scheduled service intended to prevent failures and downtime');
        },
    },
    {
        get label() {
            return translate('fleetops-js.predictive-maintenance', 'Predictive Maintenance');
        },
        value: 'predictive_maintenance',
        get description() {
            return translate('fleetops-js.maintenance-triggered-by-forecasts-telematics-di', 'Maintenance triggered by forecasts, telematics, diagnostics, or condition trends');
        },
    },
    {
        get label() {
            return translate('fleetops-js.condition-based-maintenance', 'Condition-Based Maintenance');
        },
        value: 'condition_based_maintenance',
        get description() {
            return translate('fleetops-js.service-based-on-measured-asset-condition-or', 'Service based on measured asset condition or threshold readings');
        },
    },
    {
        get label() {
            return translate('fleetops-js.inspection-request', 'Inspection Request');
        },
        value: 'inspection_request',
        get description() {
            return translate('fleetops-js.technician-or-compliance-inspection-requested-fo', 'Technician or compliance inspection requested for the asset');
        },
    },
    {
        get label() {
            return translate('fleetops-js.failed-inspection', 'Failed Inspection');
        },
        value: 'failed_inspection',
        get description() {
            return translate('fleetops-js.follow-up-work-created-from-a-failed', 'Follow-up work created from a failed inspection or DVIR item');
        },
    },
    {
        get label() {
            return translate('fleetops-js.recall', 'Recall');
        },
        value: 'recall',
        get description() {
            return translate('fleetops-js.manufacturer-regulatory-or-safety-recall-work', 'Manufacturer, regulatory, or safety recall work');
        },
    },
    {
        get label() {
            return translate('fleetops-js.compliance-safety', 'Compliance / Safety');
        },
        value: 'compliance_safety',
        get description() {
            return translate('fleetops-js.required-safety-regulatory-or-roadworthiness-wor', 'Required safety, regulatory, or roadworthiness work');
        },
    },
    {
        get label() {
            return translate('fleetops-js.general-repair', 'General Repair');
        },
        value: 'general_repair',
        get description() {
            return translate('fleetops-js.general-corrective-repair-that-does-not-fit', 'General corrective repair that does not fit a more specific category');
        },
    },
    {
        get label() {
            return translate('fleetops-js.mechanical-complaint', 'Mechanical Complaint');
        },
        value: 'mechanical_complaint',
        get description() {
            return translate('fleetops-js.engine-drivetrain-suspension-steering-or-other-m', 'Engine, drivetrain, suspension, steering, or other mechanical concern');
        },
    },
    {
        get label() {
            return translate('fleetops-js.electrical-complaint', 'Electrical Complaint');
        },
        value: 'electrical_complaint',
        get description() {
            return translate('fleetops-js.battery-charging-lighting-wiring-sensor-or-elect', 'Battery, charging, lighting, wiring, sensor, or electrical system concern');
        },
    },
    {
        get label() {
            return translate('fleetops-js.brake-issue', 'Brake Issue');
        },
        value: 'brake_issue',
        get description() {
            return translate('fleetops-js.brake-wear-performance-air-brake-abs-or', 'Brake wear, performance, air brake, ABS, or related safety concern');
        },
    },
    {
        get label() {
            return translate('fleetops-js.tire-issue', 'Tire Issue');
        },
        value: 'tire_issue',
        get description() {
            return translate('fleetops-js.tire-wear-puncture-blowout-alignment-rotation-or', 'Tire wear, puncture, blowout, alignment, rotation, or replacement');
        },
    },
    {
        get label() {
            return translate('fleetops-js.hvac-air-conditioning-issue', 'HVAC / Air Conditioning Issue');
        },
        value: 'hvac_issue',
        get description() {
            return translate('fleetops-js.heating-ventilation-defrost-or-air-conditioning', 'Heating, ventilation, defrost, or air conditioning concern');
        },
    },
    {
        label: 'AdBlue / DEF',
        value: 'adblue_def',
        get description() {
            return translate('fleetops-js.diesel-exhaust-fluid-scr-emissions-fluid-or', 'Diesel exhaust fluid, SCR, emissions fluid, or dosing system issue');
        },
    },
    {
        get label() {
            return translate('fleetops-js.fluid-leak', 'Fluid Leak');
        },
        value: 'fluid_leak',
        get description() {
            return translate('fleetops-js.oil-coolant-fuel-hydraulic-brake-fluid-or', 'Oil, coolant, fuel, hydraulic, brake fluid, or other leak');
        },
    },
    {
        get label() {
            return translate('fleetops-js.body-damage', 'Body Damage');
        },
        value: 'body_damage',
        get description() {
            return translate('fleetops-js.non-accident-body-panel-paint-glass-door', 'Non-accident body, panel, paint, glass, door, or cosmetic damage');
        },
    },
    {
        get label() {
            return translate('fleetops-js.accident-damage-2', 'Accident Damage');
        },
        value: 'accident_damage',
        get description() {
            return translate('fleetops-js.collision-or-incident-related-inspection-and-rep', 'Collision or incident-related inspection and repair');
        },
    },
    {
        get label() {
            return translate('fleetops-js.roadside-assistance', 'Roadside Assistance');
        },
        value: 'roadside_assistance',
        get description() {
            return translate('fleetops-js.tow-recovery-jump-start-lockout-or-field', 'Tow, recovery, jump start, lockout, or field service request');
        },
    },
    {
        get label() {
            return translate('fleetops-js.breakdown', 'Breakdown');
        },
        value: 'breakdown',
        get description() {
            return translate('fleetops-js.unplanned-asset-failure-requiring-urgent-repair', 'Unplanned asset failure requiring urgent repair');
        },
    },
    {
        get label() {
            return translate('fleetops-js.other', 'Other');
        },
        value: 'other',
        get description() {
            return translate('fleetops-js.work-that-does-not-fit-another-operational', 'Work that does not fit another operational category');
        },
    },
];

export const issueStatuses = [
    {
        get label() {
            return translate('fleetops-js.open', 'Open');
        },
        value: 'open',
        get description() {
            return translate('fleetops-js.issue-is-open-and-unresolved', 'Issue is open and unresolved');
        },
    },
    {
        get label() {
            return translate('fleetops-js.pending', 'Pending');
        },
        value: 'pending',
        get description() {
            return translate('fleetops-js.issue-is-logged-but-work-has-not', 'Issue is logged but work has not yet started');
        },
    },
    {
        get label() {
            return translate('fleetops-js.triage', 'Triage');
        },
        value: 'triage',
        get description() {
            return translate('fleetops-js.initial-assessment-and-classification', 'Initial assessment and classification');
        },
    },
    {
        get label() {
            return translate('fleetops-js.backlogged', 'Backlogged');
        },
        value: 'backlogged',
        get description() {
            return translate('fleetops-js.issue-is-prioritized-but-not-currently-scheduled', 'Issue is prioritized but not currently scheduled');
        },
    },
    {
        get label() {
            return translate('fleetops-js.in-progress', 'In Progress');
        },
        value: 'in_progress',
        get description() {
            return translate('fleetops-js.issue-is-being-worked-on', 'Issue is being worked on');
        },
    },
    {
        get label() {
            return translate('fleetops-js.requires-update', 'Requires Update');
        },
        value: 'requires_update',
        get description() {
            return translate('fleetops-js.additional-information-is-needed-to-proceed', 'Additional information is needed to proceed');
        },
    },
    {
        get label() {
            return translate('fleetops-js.in-review', 'In Review');
        },
        value: 'in_review',
        get description() {
            return translate('fleetops-js.issue-is-under-review-or-qa', 'Issue is under review or QA');
        },
    },
    {
        get label() {
            return translate('fleetops-js.re-opened', 'Re-opened');
        },
        value: 're_opened',
        get description() {
            return translate('fleetops-js.issue-was-closed-resolved-but-has-been', 'Issue was closed/resolved but has been reopened');
        },
    },
    {
        get label() {
            return translate('fleetops-js.awaiting-parts', 'Awaiting Parts');
        },
        value: 'awaiting_parts',
        get description() {
            return translate('fleetops-js.blocked-pending-required-parts', 'Blocked pending required parts');
        },
    },
    {
        get label() {
            return translate('fleetops-js.awaiting-vendor', 'Awaiting Vendor');
        },
        value: 'awaiting_vendor',
        get description() {
            return translate('fleetops-js.waiting-on-third-party-action', 'Waiting on third-party action');
        },
    },
    {
        get label() {
            return translate('fleetops-js.monitoring', 'Monitoring');
        },
        value: 'monitoring',
        get description() {
            return translate('fleetops-js.issue-resolved-but-under-observation', 'Issue resolved but under observation');
        },
    },
    {
        get label() {
            return translate('fleetops-js.escalated', 'Escalated');
        },
        value: 'escalated',
        get description() {
            return translate('fleetops-js.issue-escalated-for-higher-review', 'Issue escalated for higher review');
        },
    },
    {
        get label() {
            return translate('fleetops-js.duplicate', 'Duplicate');
        },
        value: 'duplicate',
        get description() {
            return translate('fleetops-js.merged-into-an-existing-issue', 'Merged into an existing issue');
        },
    },
    {
        get label() {
            return translate('fleetops-js.pending-review', 'Pending Review');
        },
        value: 'pending_review',
        get description() {
            return translate('fleetops-js.awaiting-manager-or-stakeholder-review', 'Awaiting manager or stakeholder review');
        },
    },
    {
        get label() {
            return translate('fleetops-js.resolved', 'Resolved');
        },
        value: 'resolved',
        get description() {
            return translate('fleetops-js.issue-has-been-resolved', 'Issue has been resolved');
        },
    },
    {
        get label() {
            return translate('fleetops-js.completed', 'Completed');
        },
        value: 'completed',
        get description() {
            return translate('fleetops-js.work-is-fully-completed-and-verified', 'Work is fully completed and verified');
        },
    },
    {
        get label() {
            return translate('fleetops-js.closed', 'Closed');
        },
        value: 'closed',
        get description() {
            return translate('fleetops-js.issue-is-closed-and-no-further-action', 'Issue is closed and no further action is needed');
        },
    },
    {
        get label() {
            return translate('fleetops-js.won-t-fix', "Won't Fix");
        },
        value: 'wont_fix',
        get description() {
            return translate('fleetops-js.accepted-risk-no-action-planned', 'Accepted risk—no action planned');
        },
    },
    {
        get label() {
            return translate('fleetops-js.canceled', 'Canceled');
        },
        value: 'canceled',
        get description() {
            return translate('fleetops-js.issue-was-canceled-before-completion', 'Issue was canceled before completion');
        },
    },
];

export const issueTypes = [
    {
        get label() {
            return translate('fleetops-js.vehicle', 'Vehicle');
        },
        value: 'vehicle',
        get description() {
            return translate('fleetops-js.vehicle-related-issues-mechanical-electrical-dam', 'Vehicle-related issues (mechanical, electrical, damage, accidents, etc.)');
        },
    },
    {
        get label() {
            return translate('fleetops-js.driver', 'Driver');
        },
        value: 'driver',
        get description() {
            return translate('fleetops-js.driver-related-issues-behavior-training-time-man', 'Driver-related issues (behavior, training, time management, documentation, safety)');
        },
    },
    {
        get label() {
            return translate('fleetops-js.route', 'Route');
        },
        value: 'route',
        get description() {
            return translate('fleetops-js.routing-and-navigation-issues-deviation-blockage', 'Routing and navigation issues (deviation, blockages, weather, efficiency)');
        },
    },
    {
        get label() {
            return translate('fleetops-js.payload-cargo', 'Payload / Cargo');
        },
        value: 'payload-cargo',
        get description() {
            return translate('fleetops-js.cargo-issues-damage-loss-documentation-temperatu', 'Cargo issues (damage, loss, documentation, temperature control)');
        },
    },
    {
        get label() {
            return translate('fleetops-js.software-technical', 'Software / Technical');
        },
        value: 'software-technical',
        get description() {
            return translate('fleetops-js.system-app-device-issues-bugs-outages-integratio', 'System/app/device issues (bugs, outages, integrations, security)');
        },
    },
    {
        get label() {
            return translate('fleetops-js.operational', 'Operational');
        },
        value: 'operational',
        get description() {
            return translate('fleetops-js.process-resource-vendor-or-cost-issues-complianc', 'Process, resource, vendor, or cost issues; compliance & paperwork');
        },
    },
    {
        get label() {
            return translate('fleetops-js.customer', 'Customer');
        },
        value: 'customer',
        get description() {
            return translate('fleetops-js.customer-service-billing-communications-and-orde', 'Customer service, billing, communications, and order accuracy');
        },
    },
    {
        get label() {
            return translate('fleetops-js.security', 'Security');
        },
        value: 'security',
        get description() {
            return translate('fleetops-js.unauthorized-access-theft-vandalism-and-data-sec', 'Unauthorized access, theft, vandalism, and data/security incidents');
        },
    },
    {
        get label() {
            return translate('fleetops-js.environmental-sustainability', 'Environmental / Sustainability');
        },
        value: 'environmental-sustainability',
        get description() {
            return translate('fleetops-js.environmental-hazards-emissions-waste-and-green', 'Environmental hazards, emissions, waste, and green initiatives');
        },
    },
];

export const issueCategories = [
    // Vehicle
    {
        get label() {
            return translate('fleetops-js.mechanical-problems', 'Mechanical Problems');
        },
        value: 'mechanical_problems',
        get description() {
            return translate('fleetops-js.issues-related-to-vehicle-mechanical-performance', 'Issues related to vehicle mechanical performance or breakdowns.');
        },
        group: 'vehicle',
    },
    {
        get label() {
            return translate('fleetops-js.electrical-faults', 'Electrical Faults');
        },
        value: 'electrical_faults',
        get description() {
            return translate('fleetops-js.electrical-battery-faults-impacting-operation', 'Electrical/battery faults impacting operation.');
        },
        group: 'vehicle',
    },
    {
        get label() {
            return translate('fleetops-js.accidents-collisions', 'Accidents & Collisions');
        },
        value: 'accidents_collisions',
        get description() {
            return translate('fleetops-js.any-accident-incident-involving-the-vehicle', 'Any accident/incident involving the vehicle.');
        },
        group: 'vehicle',
    },
    {
        get label() {
            return translate('fleetops-js.cosmetic-damages', 'Cosmetic Damages');
        },
        value: 'cosmetic_damages',
        get description() {
            return translate('fleetops-js.non-critical-bodywork-or-appearance-issues', 'Non-critical bodywork or appearance issues.');
        },
        group: 'vehicle',
    },
    {
        get label() {
            return translate('fleetops-js.tire-issues', 'Tire Issues');
        },
        value: 'tire_issues',
        get description() {
            return translate('fleetops-js.wear-punctures-blowouts-alignment-issues', 'Wear, punctures, blowouts, alignment issues.');
        },
        group: 'vehicle',
    },
    {
        get label() {
            return translate('fleetops-js.electronics-instruments', 'Electronics & Instruments');
        },
        value: 'electronics_instruments',
        get description() {
            return translate('fleetops-js.dash-sensors-telematics-hardware-or-instrument-f', 'Dash, sensors, telematics hardware, or instrument faults.');
        },
        group: 'vehicle',
    },
    {
        get label() {
            return translate('fleetops-js.maintenance-alerts', 'Maintenance Alerts');
        },
        value: 'maintenance_alerts',
        get description() {
            return translate('fleetops-js.scheduled-overdue-maintenance-notifications', 'Scheduled/overdue maintenance notifications.');
        },
        group: 'vehicle',
    },
    {
        get label() {
            return translate('fleetops-js.fuel-efficiency-issues', 'Fuel Efficiency Issues');
        },
        value: 'fuel_efficiency',
        get description() {
            return translate('fleetops-js.abnormal-consumption-vs-baseline', 'Abnormal consumption vs. baseline.');
        },
        group: 'vehicle',
    },
    {
        get label() {
            return translate('fleetops-js.fuel-shortage', 'Fuel Shortage');
        },
        value: 'fuel_shortage',
        get description() {
            return translate('fleetops-js.unexpected-low-fuel-resulting-in-disruption', 'Unexpected low fuel resulting in disruption.');
        },
        group: 'vehicle',
    },

    // Driver
    {
        get label() {
            return translate('fleetops-js.behavior-concerns', 'Behavior Concerns');
        },
        value: 'behavior_concerns',
        get description() {
            return translate('fleetops-js.conduct-professionalism-or-policy-adherence', 'Conduct, professionalism, or policy adherence.');
        },
        group: 'driver',
    },
    {
        get label() {
            return translate('fleetops-js.documentation', 'Documentation');
        },
        value: 'driver_documentation',
        get description() {
            return translate('fleetops-js.licenses-permits-or-expired-credentials', 'Licenses, permits, or expired credentials.');
        },
        group: 'driver',
    },
    {
        get label() {
            return translate('fleetops-js.time-management', 'Time Management');
        },
        value: 'time_management',
        get description() {
            return translate('fleetops-js.delays-missed-windows-or-poor-scheduling-adheren', 'Delays, missed windows, or poor scheduling adherence.');
        },
        group: 'driver',
    },
    {
        get label() {
            return translate('fleetops-js.communication', 'Communication');
        },
        value: 'driver_communication',
        get description() {
            return translate('fleetops-js.driver-dispatch-customer-communication-gaps', 'Driver↔dispatch/customer communication gaps.');
        },
        group: 'driver',
    },
    {
        get label() {
            return translate('fleetops-js.training-needs', 'Training Needs');
        },
        value: 'training_needs',
        get description() {
            return translate('fleetops-js.upskilling-or-re-training-required', 'Upskilling or re-training required.');
        },
        group: 'driver',
    },
    {
        get label() {
            return translate('fleetops-js.health-safety-violations', 'Health & Safety Violations');
        },
        value: 'health_safety',
        get description() {
            return translate('fleetops-js.h-s-non-compliance-or-incidents', 'H&S non-compliance or incidents.');
        },
        group: 'driver',
    },

    // Route
    {
        get label() {
            return translate('fleetops-js.route-deviation', 'Route Deviation');
        },
        value: 'route_deviation',
        get description() {
            return translate('fleetops-js.departed-from-planned-route', 'Departed from planned route.');
        },
        group: 'route',
    },
    {
        get label() {
            return translate('fleetops-js.inefficient-routes', 'Inefficient Routes');
        },
        value: 'inefficient_routes',
        get description() {
            return translate('fleetops-js.unnecessary-time-cost-mileage', 'Unnecessary time/cost/mileage.');
        },
        group: 'route',
    },
    {
        get label() {
            return translate('fleetops-js.safety-concerns', 'Safety Concerns');
        },
        value: 'route_safety',
        get description() {
            return translate('fleetops-js.hazards-along-the-route', 'Hazards along the route.');
        },
        group: 'route',
    },
    {
        get label() {
            return translate('fleetops-js.blocked-routes', 'Blocked Routes');
        },
        value: 'blocked_routes',
        get description() {
            return translate('fleetops-js.road-closures-restrictions-or-access-denied', 'Road closures, restrictions, or access denied.');
        },
        group: 'route',
    },
    {
        get label() {
            return translate('fleetops-js.unfavorable-weather-conditions', 'Unfavorable Weather Conditions');
        },
        value: 'unfavorable_weather',
        get description() {
            return translate('fleetops-js.weather-delays-or-hazards', 'Weather delays or hazards.');
        },
        group: 'route',
    },
    {
        get label() {
            return translate('fleetops-js.environmental-considerations', 'Environmental Considerations');
        },
        value: 'environmental_considerations',
        get description() {
            return translate('fleetops-js.environmental-restrictions-along-route', 'Environmental restrictions along route.');
        },
        group: 'route',
    },

    // Payload / Cargo
    {
        get label() {
            return translate('fleetops-js.cargo-damage-loss', 'Cargo Damage / Loss');
        },
        value: 'cargo_damage',
        get description() {
            return translate('fleetops-js.goods-damaged-spoiled-or-missing', 'Goods damaged, spoiled, or missing.');
        },
        group: 'payload-cargo',
    },
    {
        get label() {
            return translate('fleetops-js.damaged-goods', 'Damaged Goods');
        },
        value: 'damaged_goods',
        get description() {
            return translate('fleetops-js.goods-received-delivered-damaged', 'Goods received/delivered damaged.');
        },
        group: 'payload-cargo',
    },
    {
        get label() {
            return translate('fleetops-js.misplaced-goods', 'Misplaced Goods');
        },
        value: 'misplaced_goods',
        get description() {
            return translate('fleetops-js.misrouted-or-lost-items', 'Misrouted or lost items.');
        },
        group: 'payload-cargo',
    },
    {
        get label() {
            return translate('fleetops-js.documentation-issues', 'Documentation Issues');
        },
        value: 'cargo_documentation',
        get description() {
            return translate('fleetops-js.incorrect-missing-cargo-docs', 'Incorrect/missing cargo docs.');
        },
        group: 'payload-cargo',
    },
    {
        get label() {
            return translate('fleetops-js.temperature-sensitive-goods', 'Temperature-Sensitive Goods');
        },
        value: 'temperature_sensitive_goods',
        get description() {
            return translate('fleetops-js.cold-chain-or-thermal-control-failures', 'Cold-chain or thermal control failures.');
        },
        group: 'payload-cargo',
    },
    {
        get label() {
            return translate('fleetops-js.incorrect-cargo-loading', 'Incorrect Cargo Loading');
        },
        value: 'incorrect_cargo_loading',
        get description() {
            return translate('fleetops-js.poor-load-plan-or-unsafe-stacking', 'Poor load plan or unsafe stacking.');
        },
        group: 'payload-cargo',
    },

    // Software / Technical
    {
        get label() {
            return translate('fleetops-js.bugs', 'Bugs');
        },
        value: 'bugs',
        get description() {
            return translate('fleetops-js.defects-impacting-workflow', 'Defects impacting workflow.');
        },
        group: 'software-technical',
    },
    {
        get label() {
            return translate('fleetops-js.system-outage', 'System Outage');
        },
        value: 'system_outage',
        get description() {
            return translate('fleetops-js.app-platform-downtime-or-connectivity-loss', 'App/platform downtime or connectivity loss.');
        },
        group: 'software-technical',
    },
    {
        get label() {
            return translate('fleetops-js.integration-failures', 'Integration Failures');
        },
        value: 'integration_failures',
        description: '3rd-party/API sync or contract errors.',
        group: 'software-technical',
    },
    {
        get label() {
            return translate('fleetops-js.performance', 'Performance');
        },
        value: 'performance',
        get description() {
            return translate('fleetops-js.slow-or-degraded-system-behavior', 'Slow or degraded system behavior.');
        },
        group: 'software-technical',
    },
    {
        get label() {
            return translate('fleetops-js.feature-requests', 'Feature Requests');
        },
        value: 'feature_requests',
        get description() {
            return translate('fleetops-js.requested-improvements-or-capabilities', 'Requested improvements or capabilities.');
        },
        group: 'software-technical',
    },
    {
        get label() {
            return translate('fleetops-js.security-vulnerabilities', 'Security Vulnerabilities');
        },
        value: 'security_vulnerabilities',
        get description() {
            return translate('fleetops-js.potential-exploit-or-insecure-config', 'Potential exploit or insecure config.');
        },
        group: 'software-technical',
    },

    // Operational
    {
        get label() {
            return translate('fleetops-js.compliance', 'Compliance');
        },
        value: 'compliance',
        get description() {
            return translate('fleetops-js.regulatory-or-policy-non-compliance', 'Regulatory or policy non-compliance.');
        },
        group: 'operational',
    },
    {
        get label() {
            return translate('fleetops-js.paperwork-permits', 'Paperwork & Permits');
        },
        value: 'paperwork_permits',
        get description() {
            return translate('fleetops-js.incorrect-expired-documents-or-filings', 'Incorrect/expired documents or filings.');
        },
        group: 'operational',
    },
    {
        get label() {
            return translate('fleetops-js.resource-allocation', 'Resource Allocation');
        },
        value: 'resource_allocation',
        get description() {
            return translate('fleetops-js.insufficient-incorrect-staffing-or-assets', 'Insufficient/incorrect staffing or assets.');
        },
        group: 'operational',
    },
    {
        get label() {
            return translate('fleetops-js.cost-overruns', 'Cost Overruns');
        },
        value: 'cost_overruns',
        get description() {
            return translate('fleetops-js.budget-expense-anomalies', 'Budget/expense anomalies.');
        },
        group: 'operational',
    },
    {
        get label() {
            return translate('fleetops-js.communication', 'Communication');
        },
        value: 'operational_communication',
        get description() {
            return translate('fleetops-js.internal-comms-failures', 'Internal comms failures.');
        },
        group: 'operational',
    },
    {
        get label() {
            return translate('fleetops-js.vendor-management-issues', 'Vendor Management Issues');
        },
        value: 'vendor_management',
        description: '3rd-party coordination or SLA gaps.',
        group: 'operational',
    },

    // Customer
    {
        get label() {
            return translate('fleetops-js.customer-complaint', 'Customer Complaint');
        },
        value: 'customer_complaint',
        get description() {
            return translate('fleetops-js.reported-dissatisfaction-or-incident', 'Reported dissatisfaction or incident.');
        },
        group: 'customer',
    },
    {
        get label() {
            return translate('fleetops-js.service-quality', 'Service Quality');
        },
        value: 'service_quality',
        get description() {
            return translate('fleetops-js.service-below-expectation', 'Service below expectation.');
        },
        group: 'customer',
    },
    {
        get label() {
            return translate('fleetops-js.billing-discrepancies', 'Billing Discrepancies');
        },
        value: 'billing_discrepancies',
        get description() {
            return translate('fleetops-js.invoice-errors-or-disputes', 'Invoice errors or disputes.');
        },
        group: 'customer',
    },
    {
        get label() {
            return translate('fleetops-js.communication-breakdown', 'Communication Breakdown');
        },
        value: 'customer_communication',
        get description() {
            return translate('fleetops-js.customer-comms-issues', 'Customer comms issues.');
        },
        group: 'customer',
    },
    {
        get label() {
            return translate('fleetops-js.order-errors', 'Order Errors');
        },
        value: 'order_errors',
        get description() {
            return translate('fleetops-js.wrong-item-quantity-address-etc', 'Wrong item/quantity/address/etc.');
        },
        group: 'customer',
    },

    // Security
    {
        get label() {
            return translate('fleetops-js.unauthorized-access', 'Unauthorized Access');
        },
        value: 'unauthorized_access',
        get description() {
            return translate('fleetops-js.intrusion-or-improper-access', 'Intrusion or improper access.');
        },
        group: 'security',
    },
    {
        get label() {
            return translate('fleetops-js.theft-vandalism', 'Theft / Vandalism');
        },
        value: 'theft',
        get description() {
            return translate('fleetops-js.stolen-assets-or-malicious-damage', 'Stolen assets or malicious damage.');
        },
        group: 'security',
    },
    {
        get label() {
            return translate('fleetops-js.data-concerns', 'Data Concerns');
        },
        value: 'data_concerns',
        get description() {
            return translate('fleetops-js.potential-or-actual-data-breach', 'Potential or actual data breach.');
        },
        group: 'security',
    },
    {
        get label() {
            return translate('fleetops-js.physical-security', 'Physical Security');
        },
        value: 'physical_security',
        get description() {
            return translate('fleetops-js.facility-or-cargo-security-weaknesses', 'Facility or cargo security weaknesses.');
        },
        group: 'security',
    },
    {
        get label() {
            return translate('fleetops-js.data-integrity-issues', 'Data Integrity Issues');
        },
        value: 'data_integrity',
        get description() {
            return translate('fleetops-js.corruption-or-inconsistency-of-data', 'Corruption or inconsistency of data.');
        },
        group: 'security',
    },

    // Environmental / Sustainability
    {
        get label() {
            return translate('fleetops-js.fuel-consumption', 'Fuel Consumption');
        },
        value: 'fuel_consumption',
        get description() {
            return translate('fleetops-js.excessive-or-abnormal-usage-patterns', 'Excessive or abnormal usage patterns.');
        },
        group: 'environmental-sustainability',
    },
    {
        get label() {
            return translate('fleetops-js.carbon-footprint', 'Carbon Footprint');
        },
        value: 'carbon_footprint',
        get description() {
            return translate('fleetops-js.emissions-or-footprint-tracking-issues', 'Emissions or footprint tracking issues.');
        },
        group: 'environmental-sustainability',
    },
    {
        get label() {
            return translate('fleetops-js.waste-management', 'Waste Management');
        },
        value: 'waste_management',
        get description() {
            return translate('fleetops-js.handling-and-disposal-of-waste', 'Handling and disposal of waste.');
        },
        group: 'environmental-sustainability',
    },
    {
        get label() {
            return translate('fleetops-js.green-initiatives-opportunities', 'Green Initiatives Opportunities');
        },
        value: 'green_initiatives',
        get description() {
            return translate('fleetops-js.improvements-to-sustainability-programs', 'Improvements to sustainability programs.');
        },
        group: 'environmental-sustainability',
    },
];

export const issuePriorities = [
    // Severity levels
    {
        get label() {
            return translate('fleetops-js.low', 'Low');
        },
        value: 'low',
        get description() {
            return translate('fleetops-js.minor-issue-with-little-to-no-operational', 'Minor issue with little to no operational impact.');
        },
        group: 'severity',
    },
    {
        get label() {
            return translate('fleetops-js.medium', 'Medium');
        },
        value: 'medium',
        get description() {
            return translate('fleetops-js.moderate-issue-requiring-attention-but-not-urgen', 'Moderate issue requiring attention but not urgent.');
        },
        group: 'severity',
    },
    {
        get label() {
            return translate('fleetops-js.high', 'High');
        },
        value: 'high',
        get description() {
            return translate('fleetops-js.serious-issue-affecting-operations-that-needs-pr', 'Serious issue affecting operations that needs prompt resolution.');
        },
        group: 'severity',
    },
    {
        get label() {
            return translate('fleetops-js.critical', 'Critical');
        },
        value: 'critical',
        get description() {
            return translate('fleetops-js.severe-issue-causing-major-disruption-requires-i', 'Severe issue causing major disruption; requires immediate resolution.');
        },
        group: 'severity',
    },

    // Planned / Informational priorities
    {
        get label() {
            return translate('fleetops-js.scheduled-maintenance', 'Scheduled Maintenance');
        },
        value: 'scheduled_maintenance',
        get description() {
            return translate('fleetops-js.planned-maintenance-tasks-or-service-checks', 'Planned maintenance tasks or service checks.');
        },
        group: 'planned',
    },
    {
        get label() {
            return translate('fleetops-js.operational-suggestion', 'Operational Suggestion');
        },
        value: 'operational_suggestion',
        get description() {
            return translate('fleetops-js.improvement-idea-or-recommendation-not-an-urgent', 'Improvement idea or recommendation, not an urgent issue.');
        },
        group: 'planned',
    },
];

export const placeTypes = [
    {
        get label() {
            return translate('fleetops-js.warehouse', 'Warehouse');
        },
        value: 'warehouse',
        get description() {
            return translate('fleetops-js.storage-or-distribution-warehouse', 'Storage or distribution warehouse');
        },
    },
    {
        get label() {
            return translate('fleetops-js.depot', 'Depot');
        },
        value: 'depot',
        get description() {
            return translate('fleetops-js.operational-depot-or-hub', 'Operational depot or hub');
        },
    },
    {
        get label() {
            return translate('fleetops-js.fuel-station', 'Fuel Station');
        },
        value: 'fuel_station',
        get description() {
            return translate('fleetops-js.refueling-station', 'Refueling station');
        },
    },
    {
        get label() {
            return translate('fleetops-js.checkpoint', 'Checkpoint');
        },
        value: 'checkpoint',
        get description() {
            return translate('fleetops-js.border-or-security-checkpoint', 'Border or security checkpoint');
        },
    },
    {
        get label() {
            return translate('fleetops-js.customer-location', 'Customer Location');
        },
        value: 'customer_location',
        get description() {
            return translate('fleetops-js.customer-delivery-address', 'Customer delivery address');
        },
    },
    {
        get label() {
            return translate('fleetops-js.vendor-facility', 'Vendor Facility');
        },
        value: 'vendor_facility',
        get description() {
            return translate('fleetops-js.vendor-owned-site', 'Vendor-owned site');
        },
    },
    {
        get label() {
            return translate('fleetops-js.port', 'Port');
        },
        value: 'port',
        get description() {
            return translate('fleetops-js.shipping-or-receiving-port', 'Shipping or receiving port');
        },
    },
    {
        get label() {
            return translate('fleetops-js.airport', 'Airport');
        },
        value: 'airport',
        get description() {
            return translate('fleetops-js.air-freight-hub', 'Air freight hub');
        },
    },
    {
        get label() {
            return translate('fleetops-js.distribution-center', 'Distribution Center');
        },
        value: 'distribution_center',
        get description() {
            return translate('fleetops-js.regional-dc-fulfillment', 'Regional DC / fulfillment');
        },
    },
    {
        get label() {
            return translate('fleetops-js.cross-dock', 'Cross-dock');
        },
        value: 'cross_dock',
        get description() {
            return translate('fleetops-js.immediate-transfer-minimal-storage', 'Immediate transfer; minimal storage');
        },
    },
    {
        get label() {
            return translate('fleetops-js.micro-hub', 'Micro-hub');
        },
        value: 'micro_hub',
        get description() {
            return translate('fleetops-js.urban-mini-warehouse-for-last-mile', 'Urban mini-warehouse for last-mile');
        },
    },
    {
        get label() {
            return translate('fleetops-js.rest-area-layover', 'Rest Area / Layover');
        },
        value: 'rest_area',
        get description() {
            return translate('fleetops-js.driver-rest-layover-location', 'Driver rest/layover location');
        },
    },
    {
        get label() {
            return translate('fleetops-js.weigh-station', 'Weigh Station');
        },
        value: 'weigh_station',
        get description() {
            return translate('fleetops-js.regulatory-weigh-site', 'Regulatory weigh site');
        },
    },
    {
        get label() {
            return translate('fleetops-js.toll-plaza', 'Toll Plaza');
        },
        value: 'toll_plaza',
        get description() {
            return translate('fleetops-js.toll-payment-checkpoint', 'Toll payment checkpoint');
        },
    },
    {
        get label() {
            return translate('fleetops-js.service-center', 'Service Center');
        },
        value: 'service_center',
        get description() {
            return translate('fleetops-js.repair-maintenance-facility', 'Repair/maintenance facility');
        },
    },
    {
        get label() {
            return translate('fleetops-js.charging-station', 'Charging Station');
        },
        value: 'charging_station',
        get description() {
            return translate('fleetops-js.ev-charging-location', 'EV charging location');
        },
    },
];

export const placeStatuses = [
    {
        get label() {
            return translate('fleetops-js.active', 'Active');
        },
        value: 'active',
        get description() {
            return translate('fleetops-js.place-is-active-and-valid', 'Place is active and valid');
        },
    },
    {
        get label() {
            return translate('fleetops-js.inactive', 'Inactive');
        },
        value: 'inactive',
        get description() {
            return translate('fleetops-js.place-is-no-longer-used', 'Place is no longer used');
        },
    },
    {
        get label() {
            return translate('fleetops-js.restricted', 'Restricted');
        },
        value: 'restricted',
        get description() {
            return translate('fleetops-js.place-has-restricted-access', 'Place has restricted access');
        },
    },
    {
        get label() {
            return translate('fleetops-js.closed', 'Closed');
        },
        value: 'closed',
        get description() {
            return translate('fleetops-js.place-is-permanently-closed', 'Place is permanently closed');
        },
    },
    {
        get label() {
            return translate('fleetops-js.new', 'New');
        },
        value: 'new',
        get description() {
            return translate('fleetops-js.recently-created-details-may-be-incomplete', 'Recently created—details may be incomplete');
        },
    },
    {
        get label() {
            return translate('fleetops-js.temporarily-closed', 'Temporarily Closed');
        },
        value: 'temp_closed',
        get description() {
            return translate('fleetops-js.closed-for-a-limited-period', 'Closed for a limited period');
        },
    },
    {
        get label() {
            return translate('fleetops-js.under-construction', 'Under Construction');
        },
        value: 'under_construction',
        get description() {
            return translate('fleetops-js.site-works-ongoing', 'Site works ongoing');
        },
    },
    {
        get label() {
            return translate('fleetops-js.permit-required', 'Permit Required');
        },
        value: 'permit_required',
        get description() {
            return translate('fleetops-js.entry-requires-permit-clearance', 'Entry requires permit/clearance');
        },
    },
    {
        get label() {
            return translate('fleetops-js.approach-with-caution', 'Approach with Caution');
        },
        value: 'approach_caution',
        get description() {
            return translate('fleetops-js.known-access-difficulties-or-hazards', 'Known access difficulties or hazards');
        },
    },
];

export const routeProfileOptions = [
    {
        get label() {
            return translate('fleetops-js.driving', 'Driving');
        },
        value: 'driving',
        get description() {
            return translate('fleetops-js.optimized-routes-for-motor-vehicles', 'Optimized routes for motor vehicles.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.bicycle', 'Bicycle');
        },
        value: 'bicycle',
        get description() {
            return translate('fleetops-js.optimized-routes-for-bicycles-with-bike-paths', 'Optimized routes for bicycles with bike paths where available.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.walking', 'Walking');
        },
        value: 'walking',
        get description() {
            return translate('fleetops-js.pedestrian-friendly-routes-suitable-for-walking', 'Pedestrian-friendly routes suitable for walking.');
        },
    },
];

export const podOptions = [
    {
        get label() {
            return translate('fleetops-js.scan', 'Scan');
        },
        value: 'scan',
        get description() {
            return translate('fleetops-js.proof-of-delivery-captured-by-scanning-a', 'Proof of delivery captured by scanning a QR code or barcode.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.signature', 'Signature');
        },
        value: 'signature',
        get description() {
            return translate('fleetops-js.proof-of-delivery-confirmed-with-recipient-signa', 'Proof of delivery confirmed with recipient signature.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.photo', 'Photo');
        },
        value: 'photo',
        get description() {
            return translate('fleetops-js.proof-of-delivery-recorded-with-a-photo', 'Proof of delivery recorded with a photo of the delivered goods.');
        },
    },
    {
        label: 'SMS',
        value: 'sms',
        get description() {
            return translate('fleetops-js.proof-of-delivery-sent-and-confirmed-via', 'Proof of delivery sent and confirmed via SMS verification.');
        },
    },
];

export const serviceRateCalculationMethods = [
    {
        get label() {
            return translate('fleetops-js.per-meter', 'Per Meter');
        },
        value: 'per_meter',
        get description() {
            return translate('fleetops-js.calculate-cost-based-on-the-number-of', 'Calculate cost based on the number of meters traveled.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.fixed-rate', 'Fixed Rate');
        },
        value: 'fixed_meter',
        get description() {
            return translate('fleetops-js.charge-a-fixed-rate-per-meter-regardless', 'Charge a fixed rate per meter regardless of distance.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.multi-zone-distance', 'Multi-zone Distance');
        },
        value: 'multi_zone_distance',
        get description() {
            return translate('fleetops-js.calculate-cost-by-splitting-route-distance-acros', 'Calculate cost by splitting route distance across priced service areas and zones.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.parcel-rate', 'Parcel Rate');
        },
        value: 'parcel',
        get description() {
            return translate('fleetops-js.charge-a-dynamic-rate-based-on-parcel', 'Charge a dynamic rate based on parcel/payload weight and dimensions.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.per-drop-off', 'Per Drop-off');
        },
        value: 'per_drop',
        get description() {
            return translate('fleetops-js.cost-applied-per-drop-off-point', 'Cost applied per drop-off point.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.algorithm', 'Algorithm');
        },
        value: 'algo',
        get description() {
            return translate('fleetops-js.cost-calculated-dynamically-using-algorithmic-lo', 'Cost calculated dynamically using algorithmic logic.');
        },
    },
];

export const serviceRateCodCalculationMethods = [
    {
        get label() {
            return translate('fleetops-js.flat-fee', 'Flat Fee');
        },
        value: 'flat',
        get description() {
            return translate('fleetops-js.a-fixed-fee-applied-to-all-cod', 'A fixed fee applied to all COD transactions.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.percentage', 'Percentage');
        },
        value: 'percentage',
        get description() {
            return translate('fleetops-js.fee-calculated-as-a-percentage-of-the', 'Fee calculated as a percentage of the COD amount.');
        },
    },
];

export const serviceRatePeakHourCalculationMethods = [
    {
        get label() {
            return translate('fleetops-js.flat-fee', 'Flat Fee');
        },
        value: 'flat',
        get description() {
            return translate('fleetops-js.a-fixed-surcharge-applied-during-peak-hours', 'A fixed surcharge applied during peak hours.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.percentage', 'Percentage');
        },
        value: 'percentage',
        get description() {
            return translate('fleetops-js.a-surcharge-calculated-as-a-percentage-of', 'A surcharge calculated as a percentage of the base fare during peak hours.');
        },
    },
];

export const distanceUnits = [
    {
        get label() {
            return translate('fleetops-js.meter', 'Meter');
        },
        value: 'm',
        get description() {
            return translate('fleetops-js.distances-measured-in-meters', 'Distances measured in meters.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.kilometer', 'Kilometer');
        },
        value: 'km',
        get description() {
            return translate('fleetops-js.distances-measured-in-kilometers', 'Distances measured in kilometers.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.feet', 'Feet');
        },
        value: 'ft',
        get description() {
            return translate('fleetops-js.distances-measured-in-feet', 'Distances measured in feet.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.yard', 'Yard');
        },
        value: 'yd',
        get description() {
            return translate('fleetops-js.distances-measured-in-yards', 'Distances measured in yards.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.mile', 'Mile');
        },
        value: 'mi',
        get description() {
            return translate('fleetops-js.distances-measured-in-miles', 'Distances measured in miles.');
        },
    },
];

export const longDistanceUnits = [
    {
        get label() {
            return translate('fleetops-js.kilometer', 'Kilometer');
        },
        value: 'km',
        get description() {
            return translate('fleetops-js.distances-measured-in-kilometers', 'Distances measured in kilometers.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.mile', 'Mile');
        },
        value: 'mi',
        get description() {
            return translate('fleetops-js.distances-measured-in-miles', 'Distances measured in miles.');
        },
    },
];

export const dimensionUnits = [
    {
        get label() {
            return translate('fleetops-js.centimeters', 'Centimeters');
        },
        value: 'cm',
        get description() {
            return translate('fleetops-js.measurements-in-centimeters', 'Measurements in centimeters.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.inches', 'Inches');
        },
        value: 'in',
        get description() {
            return translate('fleetops-js.measurements-in-inches', 'Measurements in inches.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.feet', 'Feet');
        },
        value: 'ft',
        get description() {
            return translate('fleetops-js.measurements-in-feet', 'Measurements in feet.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.millimeters', 'Millimeters');
        },
        value: 'mm',
        get description() {
            return translate('fleetops-js.measurements-in-millimeters', 'Measurements in millimeters.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.meters', 'Meters');
        },
        value: 'm',
        get description() {
            return translate('fleetops-js.measurements-in-meters', 'Measurements in meters.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.yards', 'Yards');
        },
        value: 'yd',
        get description() {
            return translate('fleetops-js.measurements-in-yards', 'Measurements in yards.');
        },
    },
];

export const weightUnits = [
    {
        get label() {
            return translate('fleetops-js.grams', 'Grams');
        },
        value: 'g',
        get description() {
            return translate('fleetops-js.weight-in-grams', 'Weight in grams.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.ounces', 'Ounces');
        },
        value: 'oz',
        get description() {
            return translate('fleetops-js.weight-in-ounces', 'Weight in ounces.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.pounds', 'Pounds');
        },
        value: 'lb',
        get description() {
            return translate('fleetops-js.weight-in-pounds', 'Weight in pounds.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.kilograms', 'Kilograms');
        },
        value: 'kg',
        get description() {
            return translate('fleetops-js.weight-in-kilograms', 'Weight in kilograms.');
        },
    },
];

export const serviceAreaTypes = [
    {
        get label() {
            return translate('fleetops-js.neighborhood', 'Neighborhood');
        },
        value: 'neighborhood',
        get description() {
            return translate('fleetops-js.a-small-localized-area-within-a-city', 'A small, localized area within a city, typically residential or community-focused.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.city', 'City');
        },
        value: 'city',
        get description() {
            return translate('fleetops-js.an-urban-area-with-its-own-municipal', 'An urban area with its own municipal government and defined boundaries.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.state', 'State');
        },
        value: 'state',
        get description() {
            return translate('fleetops-js.a-major-administrative-division-within-a-country', 'A major administrative division within a country, often with its own governing authority.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.province', 'Province');
        },
        value: 'province',
        get description() {
            return translate('fleetops-js.a-territorial-division-within-a-country-similar', 'A territorial division within a country, similar to a state, common in non-U.S. regions.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.region', 'Region');
        },
        value: 'region',
        get description() {
            return translate('fleetops-js.a-larger-geographic-area-that-may-include', 'A larger geographic area that may include multiple cities, states, or provinces.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.country', 'Country');
        },
        value: 'country',
        get description() {
            return translate('fleetops-js.a-sovereign-nation-with-defined-borders-and', 'A sovereign nation with defined borders and central governance.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.continent', 'Continent');
        },
        value: 'continent',
        get description() {
            return translate('fleetops-js.a-global-landmass-encompassing-multiple-countrie', 'A global landmass encompassing multiple countries (e.g., Asia, Europe, Africa).');
        },
    },
];

export const telematicStatuses = [
    {
        value: 'initialized',
        get label() {
            return translate('fleetops-js.initialized', 'Initialized');
        },
        get description() {
            return translate('fleetops-js.provider-entry-has-been-created-but-not', 'Provider entry has been created but not yet configured.');
        },
    },
    {
        value: 'configured',
        get label() {
            return translate('fleetops-js.configured', 'Configured');
        },
        get description() {
            return translate('fleetops-js.provider-credentials-and-settings-are-valid-but', 'Provider credentials and settings are valid but connection not yet tested.');
        },
    },
    {
        value: 'connecting',
        get label() {
            return translate('fleetops-js.connecting', 'Connecting');
        },
        get description() {
            return translate('fleetops-js.attempting-to-establish-a-connection-with-provid', 'Attempting to establish a connection with provider API.');
        },
    },
    {
        value: 'connected',
        get label() {
            return translate('fleetops-js.connected', 'Connected');
        },
        get description() {
            return translate('fleetops-js.successfully-authenticated-and-connected-to-prov', 'Successfully authenticated and connected to provider API.');
        },
    },
    {
        value: 'synchronizing',
        get label() {
            return translate('fleetops-js.synchronizing', 'Synchronizing');
        },
        get description() {
            return translate('fleetops-js.currently-syncing-data-devices-vehicles-position', 'Currently syncing data (devices, vehicles, positions, etc.) from provider.');
        },
    },
    {
        value: 'active',
        get label() {
            return translate('fleetops-js.active', 'Active');
        },
        get description() {
            return translate('fleetops-js.integration-is-healthy-and-data-syncs-are', 'Integration is healthy and data syncs are occurring normally.');
        },
    },
    {
        value: 'degraded',
        get label() {
            return translate('fleetops-js.degraded', 'Degraded');
        },
        get description() {
            return translate('fleetops-js.integration-partially-working-intermittent-error', 'Integration partially working; intermittent errors or missing data.');
        },
    },
    {
        value: 'disconnected',
        get label() {
            return translate('fleetops-js.disconnected', 'Disconnected');
        },
        get description() {
            return translate('fleetops-js.connection-lost-or-failed-authentication', 'Connection lost or failed authentication.');
        },
    },
    {
        value: 'error',
        get label() {
            return translate('fleetops-js.error', 'Error');
        },
        get description() {
            return translate('fleetops-js.provider-integration-encountered-a-fatal-issue', 'Provider integration encountered a fatal issue.');
        },
    },
    {
        value: 'disabled',
        get label() {
            return translate('fleetops-js.disabled', 'Disabled');
        },
        get description() {
            return translate('fleetops-js.manually-disabled-by-the-user', 'Manually disabled by the user.');
        },
    },
    {
        value: 'archived',
        get label() {
            return translate('fleetops-js.archived', 'Archived');
        },
        get description() {
            return translate('fleetops-js.deprecated-or-replaced-integration-kept-for-reco', 'Deprecated or replaced integration, kept for record.');
        },
    },
];

export const telematicHealthStates = [
    {
        value: 'healthy',
        get label() {
            return translate('fleetops-js.healthy', 'Healthy');
        },
        get description() {
            return translate('fleetops-js.integration-tested-and-stable', 'Integration tested and stable.');
        },
    },
    {
        value: 'warning',
        get label() {
            return translate('fleetops-js.warning', 'Warning');
        },
        get description() {
            return translate('fleetops-js.minor-issues-detected-e-g-slow-response', 'Minor issues detected (e.g., slow response, nearing quota).');
        },
    },
    {
        value: 'critical',
        get label() {
            return translate('fleetops-js.critical', 'Critical');
        },
        get description() {
            return translate('fleetops-js.persistent-failure-or-no-data-received-in', 'Persistent failure or no data received in X hours.');
        },
    },
];

export const deviceTypes = [
    {
        get label() {
            return translate('fleetops-js.gps-tracker', 'GPS Tracker');
        },
        value: 'gps_tracker',
        get description() {
            return translate('fleetops-js.standalone-gps-tracking-device-installed-in-vehi', 'Standalone GPS tracking device installed in vehicle or asset.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.obd-ii-plug-in-device', 'OBD-II Plug-in Device');
        },
        value: 'obd2_plugin',
        get description() {
            return translate('fleetops-js.plugs-into-vehicle-obd-ii-port-reads', 'Plugs into vehicle OBD-II port; reads diagnostics, engine data, and transmits telematics.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.can-bus-module', 'CAN Bus Module');
        },
        value: 'can_bus_module',
        get description() {
            return translate('fleetops-js.hard-wired-module-connected-to-vehicle-can', 'Hard-wired module connected to vehicle CAN bus for detailed vehicle subsystem data.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.dash-camera-telematics-unit', 'Dash Camera Telematics Unit');
        },
        value: 'dashcam_unit',
        get description() {
            return translate('fleetops-js.camera-integrated-telematics-module-capturing-vi', 'Camera + integrated telematics module capturing video and vehicle data.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.battery-powered-asset-tracker', 'Battery-Powered Asset Tracker');
        },
        value: 'battery_asset_tracker',
        get description() {
            return translate('fleetops-js.self-powered-wireless-device-for-tracking-non', 'Self-powered wireless device for tracking non-powered assets (trailers, containers, equipment).');
        },
    },
    {
        get label() {
            return translate('fleetops-js.smartphone-app-device', 'Smartphone App Device');
        },
        value: 'smartphone_app_device',
        get description() {
            return translate('fleetops-js.mobile-device-running-telematics-tracking-app-us', 'Mobile device running telematics/tracking app using phone sensors and connectivity.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.hard-wired-black-box-module', 'Hard-wired Black Box Module');
        },
        value: 'hardwired_black_box',
        get description() {
            return translate(
                'fleetops-js.permanently-installed-telematics-control-unit-wi',
                'Permanently installed telematics control unit wired to vehicle electrical system for fleet use.'
            );
        },
    },
    {
        get label() {
            return translate('fleetops-js.mobile-edge-iot-gateway', 'Mobile Edge / IoT Gateway');
        },
        value: 'mobile_edge_gateway',
        get description() {
            return translate('fleetops-js.multi-sensor-iot-gateway-installed-in-vehicle', 'Multi-sensor/IoT gateway installed in vehicle or asset to aggregate sensor data and telematics.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.trailer-container-telematic-sensor-node', 'Trailer/Container Telematic Sensor Node');
        },
        value: 'trailer_container_node',
        get description() {
            return translate(
                'fleetops-js.specialised-telematics-node-for-trailers-contain',
                'Specialised telematics node for trailers, containers, intermodal assets, tracking location and status.'
            );
        },
    },
];

export const sensorTypes = [
    {
        get label() {
            return translate('fleetops-js.gps-gnss-receiver', 'GPS / GNSS Receiver');
        },
        value: 'gps_gnss',
        get description() {
            return translate('fleetops-js.global-positioning-sensor-providing-latitude-lon', 'Global positioning sensor providing latitude/longitude, speed and time information.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.accelerometer', 'Accelerometer');
        },
        value: 'accelerometer',
        get description() {
            return translate('fleetops-js.measures-linear-acceleration-used-to-detect-hars', 'Measures linear acceleration; used to detect harsh braking, rapid acceleration, and movement.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.gyroscope-imu', 'Gyroscope / IMU');
        },
        value: 'gyroscope_imu',
        get description() {
            return translate('fleetops-js.inertial-measurement-unit-estimating-orientation', 'Inertial Measurement Unit estimating orientation, yaw/pitch/roll of vehicle or asset.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.fuel-level-sensor', 'Fuel Level Sensor');
        },
        value: 'fuel_level',
        get description() {
            return translate('fleetops-js.measures-remaining-fuel-in-tank-used-for', 'Measures remaining fuel in tank; used for fuel monitoring and consumption tracking.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.tire-pressure-sensor-tpms', 'Tire Pressure Sensor (TPMS)');
        },
        value: 'tire_pressure',
        get description() {
            return translate('fleetops-js.measures-pressure-and-often-temperature-in-tires', 'Measures pressure (and often temperature) in tires for safety and maintenance.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.engine-diagnostic-obd-sensor', 'Engine Diagnostic / OBD Sensor');
        },
        value: 'engine_diagnostic',
        get description() {
            return translate('fleetops-js.reads-engine-fault-codes-rpm-engine-hours', 'Reads engine fault codes, RPM, engine hours, and other diagnostics via OBD or CAN.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.temperature-sensor', 'Temperature Sensor');
        },
        value: 'temperature',
        get description() {
            return translate('fleetops-js.monitors-ambient-or-equipment-temperature-used-f', 'Monitors ambient or equipment temperature; used for refrigerated cargo, battery health etc.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.humidity-sensor', 'Humidity Sensor');
        },
        value: 'humidity',
        get description() {
            return translate('fleetops-js.detects-moisture-humidity-levels-in-cargo-or', 'Detects moisture/humidity levels in cargo or enclosed spaces for condition monitoring.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.door-hatch-sensor', 'Door / Hatch Sensor');
        },
        value: 'door_hatch',
        get description() {
            return translate('fleetops-js.monitors-open-close-status-of-doors-hatches', 'Monitors open/close status of doors, hatches or compartments for security/tracking.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.vibration-shock-sensor', 'Vibration / Shock Sensor');
        },
        value: 'vibration_shock',
        get description() {
            return translate(
                'fleetops-js.measures-vibration-or-shock-events-suitable-for',
                'Measures vibration or shock events; suitable for freight, containers or equipment stability monitoring.'
            );
        },
    },
    {
        get label() {
            return translate('fleetops-js.battery-voltage-sensor', 'Battery Voltage Sensor');
        },
        value: 'battery_voltage',
        get description() {
            return translate('fleetops-js.monitors-battery-or-electrical-system-voltage-to', 'Monitors battery or electrical system voltage to detect low power or charging issues.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.geofence-entry-exit-event-sensor', 'Geofence / Entry-Exit Event Sensor');
        },
        value: 'geofence_event',
        get description() {
            return translate('fleetops-js.triggers-when-asset-enters-exits-defined-geograp', 'Triggers when asset enters/exits defined geographic zone; used for location-based alerts.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.idle-time-sensor', 'Idle Time Sensor');
        },
        value: 'idle_time',
        get description() {
            return translate('fleetops-js.tracks-engine-on-with-vehicle-stationary-used', 'Tracks engine on with vehicle stationary; used to measure idling and optimize fuel/usage.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.driver-behavior-sensor', 'Driver Behavior Sensor');
        },
        value: 'driver_behavior',
        get description() {
            return translate('fleetops-js.aggregates-data-speed-braking-cornering-to-score', 'Aggregates data (speed, braking, cornering) to score driving behavior and safety.');
        },
    },
];

export const deviceStatuses = [
    {
        get label() {
            return translate('fleetops-js.never-connected', 'Never Connected');
        },
        value: 'never_connected',
        get description() {
            return translate('fleetops-js.device-has-not-reported-a-provider-heartbeat', 'Device has not reported a provider heartbeat yet.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.inactive', 'Inactive');
        },
        value: 'inactive',
        get description() {
            return translate('fleetops-js.device-record-exists-but-has-not-yet', 'Device record exists but has not yet been activated or assigned.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.active', 'Active');
        },
        value: 'active',
        get description() {
            return translate('fleetops-js.device-is-online-and-actively-communicating-with', 'Device is online and actively communicating with the platform.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.online', 'Online');
        },
        value: 'online',
        get description() {
            return translate('fleetops-js.device-is-currently-connected-and-transmitting-l', 'Device is currently connected and transmitting live data.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.recently-offline', 'Recently Offline');
        },
        value: 'recently_offline',
        get description() {
            return translate('fleetops-js.device-stopped-reporting-recently-and-may-reconn', 'Device stopped reporting recently and may reconnect without intervention.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.offline', 'Offline');
        },
        value: 'offline',
        get description() {
            return translate('fleetops-js.device-is-powered-off-or-has-not', 'Device is powered off or has not transmitted data within the expected interval.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.long-offline', 'Long Offline');
        },
        value: 'long_offline',
        get description() {
            return translate('fleetops-js.device-has-not-reported-telemetry-for-more', 'Device has not reported telemetry for more than a day.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.sleeping', 'Sleeping');
        },
        value: 'sleeping',
        get description() {
            return translate('fleetops-js.device-in-low-power-mode-awaiting-wake', 'Device in low-power mode awaiting wake event or scheduled reporting interval.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.idle', 'Idle');
        },
        value: 'idle',
        get description() {
            return translate('fleetops-js.device-is-powered-and-connected-but-not', 'Device is powered and connected but not moving or transmitting new telemetry.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.maintenance', 'Maintenance');
        },
        value: 'maintenance',
        get description() {
            return translate('fleetops-js.device-is-undergoing-repair-firmware-update-or', 'Device is undergoing repair, firmware update, or service maintenance.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.degraded', 'Degraded');
        },
        value: 'degraded',
        get description() {
            return translate('fleetops-js.device-is-partially-functional-intermittent-conn', 'Device is partially functional; intermittent connectivity or incomplete data.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.error', 'Error');
        },
        value: 'error',
        get description() {
            return translate('fleetops-js.device-reported-fault-hardware-issue-or-repeated', 'Device reported fault, hardware issue, or repeated communication errors.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.disconnected', 'Disconnected');
        },
        value: 'disconnected',
        get description() {
            return translate('fleetops-js.device-lost-connection-to-network-or-telematic', 'Device lost connection to network or telematic gateway.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.decommissioned', 'Decommissioned');
        },
        value: 'decommissioned',
        get description() {
            return translate('fleetops-js.device-permanently-retired-or-removed-from-activ', 'Device permanently retired or removed from active fleet use.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.disabled', 'Disabled');
        },
        value: 'disabled',
        get description() {
            return translate('fleetops-js.device-manually-disabled-by-user-or-admin', 'Device manually disabled by user or admin; data not being accepted.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.pending-activation', 'Pending Activation');
        },
        value: 'pending_activation',
        get description() {
            return translate('fleetops-js.device-provisioned-but-not-yet-verified-or', 'Device provisioned but not yet verified or linked to telematic source.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.provisioning', 'Provisioning');
        },
        value: 'provisioning',
        get description() {
            return translate('fleetops-js.device-configuration-or-initialization-is-in-pro', 'Device configuration or initialization is in progress.');
        },
    },
];

export const sensorStatuses = [
    {
        get label() {
            return translate('fleetops-js.active', 'Active');
        },
        value: 'active',
        get description() {
            return translate('fleetops-js.sensor-is-online-and-transmitting-readings-as', 'Sensor is online and transmitting readings as expected.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.inactive', 'Inactive');
        },
        value: 'inactive',
        get description() {
            return translate('fleetops-js.sensor-exists-but-is-not-currently-operational', 'Sensor exists but is not currently operational or reporting.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.online', 'Online');
        },
        value: 'online',
        get description() {
            return translate('fleetops-js.sensor-is-connected-and-sending-live-data', 'Sensor is connected and sending live data via its parent device.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.offline', 'Offline');
        },
        value: 'offline',
        get description() {
            return translate('fleetops-js.sensor-has-stopped-sending-data-or-is', 'Sensor has stopped sending data or is unreachable.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.calibrating', 'Calibrating');
        },
        value: 'calibrating',
        get description() {
            return translate('fleetops-js.sensor-undergoing-calibration-or-self-test-to', 'Sensor undergoing calibration or self-test to ensure measurement accuracy.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.faulty', 'Faulty');
        },
        value: 'faulty',
        get description() {
            return translate('fleetops-js.sensor-hardware-failure-or-inconsistent-readings', 'Sensor hardware failure or inconsistent readings detected.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.degraded', 'Degraded');
        },
        value: 'degraded',
        get description() {
            return translate('fleetops-js.sensor-partially-functional-data-irregularities', 'Sensor partially functional; data irregularities or unstable connection.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.maintenance', 'Maintenance');
        },
        value: 'maintenance',
        get description() {
            return translate('fleetops-js.sensor-temporarily-disabled-for-maintenance-clea', 'Sensor temporarily disabled for maintenance, cleaning, or recalibration.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.error', 'Error');
        },
        value: 'error',
        get description() {
            return translate('fleetops-js.critical-failure-or-unrecoverable-error-reported', 'Critical failure or unrecoverable error reported by sensor or gateway.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.disconnected', 'Disconnected');
        },
        value: 'disconnected',
        get description() {
            return translate('fleetops-js.sensor-communication-link-lost-with-device-or', 'Sensor communication link lost with device or telematic gateway.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.disabled', 'Disabled');
        },
        value: 'disabled',
        get description() {
            return translate('fleetops-js.sensor-manually-disabled-no-data-being-collected', 'Sensor manually disabled; no data being collected.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.decommissioned', 'Decommissioned');
        },
        value: 'decommissioned',
        get description() {
            return translate('fleetops-js.sensor-permanently-retired-replaced-or-removed-f', 'Sensor permanently retired, replaced, or removed from service.');
        },
    },
];

export const measurementSystems = [
    {
        get label() {
            return translate('fleetops-js.metric-system', 'Metric System');
        },
        value: 'metric',
        get description() {
            return translate(
                'fleetops-js.internationally-adopted-system-based-on-meters-l',
                'Internationally adopted system based on meters, liters, and kilograms; used by most countries.'
            );
        },
    },
    {
        get label() {
            return translate('fleetops-js.imperial-system', 'Imperial System');
        },
        value: 'imperial',
        get description() {
            return translate(
                'fleetops-js.traditional-british-system-using-miles-gallons-a',
                'Traditional British system using miles, gallons, and pounds; still widely used in the United States.'
            );
        },
    },
];

export const fuelVolumeUnits = [
    {
        get label() {
            return translate('fleetops-js.liters-l', 'Liters (L)');
        },
        value: 'liters',
        get description() {
            return translate('fleetops-js.metric-unit-for-measuring-liquid-fuel-standard', 'Metric unit for measuring liquid fuel; standard in most of the world.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.gallons-us-gal', 'Gallons (US gal)');
        },
        value: 'gallons_us',
        get description() {
            return translate('fleetops-js.us-customary-gallon-equal-to-3-785', 'US customary gallon, equal to 3.785 liters; commonly used in the United States.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.gallons-imperial-gal', 'Gallons (Imperial gal)');
        },
        value: 'gallons_imperial',
        get description() {
            return translate('fleetops-js.uk-imperial-gallon-equal-to-4-546', 'UK Imperial gallon, equal to 4.546 liters; historically used in the UK and some Commonwealth countries.');
        },
    },
];

export const fuelTypes = [
    {
        get label() {
            return translate('fleetops-js.petrol-gasoline', 'Petrol (Gasoline)');
        },
        value: 'petrol',
        get description() {
            return translate('fleetops-js.traditional-internal-combustion-engine-fuel-wide', 'Traditional internal combustion engine fuel, widely available.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.diesel', 'Diesel');
        },
        value: 'diesel',
        get description() {
            return translate('fleetops-js.fuel-for-compression-ignition-engines-offering-h', 'Fuel for compression ignition engines, offering higher efficiency and torque.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.electric', 'Electric');
        },
        value: 'electric',
        get description() {
            return translate('fleetops-js.battery-powered-vehicles-producing-zero-tailpipe', 'Battery-powered vehicles producing zero tailpipe emissions.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.hybrid', 'Hybrid');
        },
        value: 'hybrid',
        get description() {
            return translate('fleetops-js.combines-petrol-diesel-engine-with-an-electric', 'Combines petrol/diesel engine with an electric motor for better fuel economy.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.liquefied-petroleum-gas-lpg', 'Liquefied Petroleum Gas (LPG)');
        },
        value: 'lpg',
        get description() {
            return translate('fleetops-js.alternative-fuel-derived-from-propane-or-butane', 'Alternative fuel derived from propane or butane, lower emissions.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.compressed-natural-gas-cng', 'Compressed Natural Gas (CNG)');
        },
        value: 'cng',
        get description() {
            return translate('fleetops-js.fuel-stored-at-high-pressure-cleaner-than', 'Fuel stored at high pressure, cleaner than petrol or diesel.');
        },
    },
];

export const vehicleUsageTypes = [
    {
        get label() {
            return translate('fleetops-js.commercial', 'Commercial');
        },
        value: 'commercial',
        get description() {
            return translate('fleetops-js.used-for-business-operations-such-as-deliveries', 'Used for business operations such as deliveries, services, or company activities.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.personal', 'Personal');
        },
        value: 'personal',
        get description() {
            return translate('fleetops-js.used-by-an-individual-for-private-non', 'Used by an individual for private, non-business purposes.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.mixed', 'Mixed');
        },
        value: 'mixed',
        get description() {
            return translate('fleetops-js.used-for-both-business-and-personal-purposes', 'Used for both business and personal purposes.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.rental', 'Rental');
        },
        value: 'rental',
        get description() {
            return translate('fleetops-js.provided-for-short-or-long-term-rental', 'Provided for short or long-term rental to third parties.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.fleet', 'Fleet');
        },
        value: 'fleet',
        get description() {
            return translate('fleetops-js.part-of-a-company-managed-group-of', 'Part of a company-managed group of vehicles or assets for organizational use.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.operational', 'Operational');
        },
        value: 'operational',
        get description() {
            return translate('fleetops-js.vehicles-actively-in-use-for-company-operations', 'Vehicles actively in use for company operations or service delivery.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.standby', 'Standby');
        },
        value: 'standby',
        get description() {
            return translate('fleetops-js.assets-kept-on-standby-for-future-or', 'Assets kept on standby for future or emergency use.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.under-maintenance', 'Under Maintenance');
        },
        value: 'under_maintenance',
        get description() {
            return translate('fleetops-js.vehicles-currently-undergoing-repair-inspection', 'Vehicles currently undergoing repair, inspection, or service.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.decommissioned', 'Decommissioned');
        },
        value: 'decommissioned',
        get description() {
            return translate('fleetops-js.retired-assets-no-longer-part-of-active', 'Retired assets no longer part of active operations.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.in-transit', 'In Transit');
        },
        value: 'in_transit',
        get description() {
            return translate('fleetops-js.assets-currently-being-transported-between-locat', 'Assets currently being transported between locations.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.on-loan', 'On Loan');
        },
        value: 'on_loan',
        get description() {
            return translate('fleetops-js.assets-temporarily-loaned-to-another-department', 'Assets temporarily loaned to another department or client.');
        },
    },
];

export const vehicleOwnershipTypes = [
    {
        get label() {
            return translate('fleetops-js.company-owned', 'Company Owned');
        },
        value: 'company_owned',
        get description() {
            return translate('fleetops-js.vehicles-fully-owned-and-managed-by-the', 'Vehicles fully owned and managed by the company.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.leased', 'Leased');
        },
        value: 'leased',
        get description() {
            return translate('fleetops-js.vehicles-leased-from-a-third-party-vendor', 'Vehicles leased from a third-party vendor or lessor under contract.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.rented', 'Rented');
        },
        value: 'rented',
        get description() {
            return translate('fleetops-js.short-term-rental-assets-used-for-temporary', 'Short-term rental assets used for temporary fleet expansion or projects.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.financed', 'Financed');
        },
        value: 'financed',
        get description() {
            return translate('fleetops-js.vehicles-purchased-through-financing-or-loan-agr', 'Vehicles purchased through financing or loan agreements.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.vendor-supplied', 'Vendor Supplied');
        },
        value: 'vendor_supplied',
        get description() {
            return translate('fleetops-js.assets-provided-and-maintained-by-external-vendo', 'Assets provided and maintained by external vendors.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.customer-owned', 'Customer Owned');
        },
        value: 'customer_owned',
        get description() {
            return translate('fleetops-js.assets-owned-by-a-customer-but-operated', 'Assets owned by a customer but operated or tracked within the system.');
        },
    },
];

export const vehicleBodyTypes = [
    {
        get label() {
            return translate('fleetops-js.sedan', 'Sedan');
        },
        value: 'sedan',
        get description() {
            return translate('fleetops-js.standard-passenger-car-body-with-a-fixed', 'Standard passenger car body with a fixed roof and trunk.');
        },
    },
    {
        label: 'SUV',
        value: 'suv',
        get description() {
            return translate('fleetops-js.sport-utility-vehicle-designed-for-passenger-and', 'Sport utility vehicle designed for passenger and cargo versatility.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.pickup-truck', 'Pickup Truck');
        },
        value: 'pickup_truck',
        get description() {
            return translate('fleetops-js.truck-with-an-open-cargo-area-and', 'Truck with an open cargo area and enclosed cab.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.van', 'Van');
        },
        value: 'van',
        get description() {
            return translate('fleetops-js.multi-purpose-vehicle-for-transporting-passenger', 'Multi-purpose vehicle for transporting passengers or goods.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.box-truck', 'Box Truck');
        },
        value: 'box_truck',
        get description() {
            return translate('fleetops-js.enclosed-cargo-truck-for-logistics-or-delivery', 'Enclosed cargo truck for logistics or delivery operations.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.flatbed', 'Flatbed');
        },
        value: 'flatbed',
        get description() {
            return translate('fleetops-js.truck-with-a-flat-open-platform-for', 'Truck with a flat, open platform for hauling oversized loads.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.trailer', 'Trailer');
        },
        value: 'trailer',
        get description() {
            return translate('fleetops-js.unpowered-vehicle-towed-for-freight-transport', 'Unpowered vehicle towed for freight transport.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.bus', 'Bus');
        },
        value: 'bus',
        get description() {
            return translate('fleetops-js.passenger-transport-vehicle-with-multiple-seatin', 'Passenger transport vehicle with multiple seating rows.');
        },
    },
];

export const vehicleBodySubTypes = [
    {
        get label() {
            return translate('fleetops-js.refrigerated-truck', 'Refrigerated Truck');
        },
        value: 'refrigerated_truck',
        get description() {
            return translate('fleetops-js.temperature-controlled-truck-for-transporting-pe', 'Temperature-controlled truck for transporting perishable goods.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.tanker', 'Tanker');
        },
        value: 'tanker',
        get description() {
            return translate('fleetops-js.vehicle-designed-for-transporting-liquids-such-a', 'Vehicle designed for transporting liquids such as fuel or water.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.tipper-truck', 'Tipper Truck');
        },
        value: 'tipper_truck',
        get description() {
            return translate('fleetops-js.truck-equipped-with-a-hydraulic-bed-for', 'Truck equipped with a hydraulic bed for dumping bulk materials.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.car-carrier', 'Car Carrier');
        },
        value: 'car_carrier',
        get description() {
            return translate('fleetops-js.trailer-or-truck-configured-for-vehicle-transpor', 'Trailer or truck configured for vehicle transport.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.mini-van', 'Mini Van');
        },
        value: 'mini_van',
        get description() {
            return translate('fleetops-js.compact-van-suitable-for-urban-transport-or', 'Compact van suitable for urban transport or light cargo.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.panel-van', 'Panel Van');
        },
        value: 'panel_van',
        get description() {
            return translate('fleetops-js.enclosed-van-used-for-deliveries-or-small', 'Enclosed van used for deliveries or small logistics operations.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.chassis-cab', 'Chassis Cab');
        },
        value: 'chassis_cab',
        get description() {
            return translate('fleetops-js.truck-base-with-customizable-rear-body-configura', 'Truck base with customizable rear body configurations.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.electric-bus', 'Electric Bus');
        },
        value: 'electric_bus',
        get description() {
            return translate('fleetops-js.battery-powered-bus-used-for-sustainable-public', 'Battery-powered bus used for sustainable public or private transport.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.motorbike', 'Motorbike');
        },
        value: 'motorbike',
        get description() {
            return translate('fleetops-js.two-wheeled-asset-for-rapid-lightweight-transpor', 'Two-wheeled asset for rapid, lightweight transportation.');
        },
    },
];

export const transmissionTypes = [
    {
        get label() {
            return translate('fleetops-js.manual', 'Manual');
        },
        value: 'manual',
        get description() {
            return translate('fleetops-js.vehicles-requiring-manual-gear-shifting-by-the', 'Vehicles requiring manual gear shifting by the driver.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.automatic', 'Automatic');
        },
        value: 'automatic',
        get description() {
            return translate('fleetops-js.vehicles-equipped-with-fully-automatic-transmiss', 'Vehicles equipped with fully automatic transmission systems.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.semi-automatic', 'Semi-Automatic');
        },
        value: 'semi_automatic',
        get description() {
            return translate('fleetops-js.combines-manual-control-with-automatic-clutch-op', 'Combines manual control with automatic clutch operation.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.cvt-continuously-variable-transmission', 'CVT (Continuously Variable Transmission)');
        },
        value: 'cvt',
        get description() {
            return translate('fleetops-js.uses-a-belt-and-pulley-system-for', 'Uses a belt and pulley system for seamless gear ratio transitions.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.dual-clutch', 'Dual-Clutch');
        },
        value: 'dual_clutch',
        get description() {
            return translate('fleetops-js.high-performance-transmission-with-two-clutches', 'High-performance transmission with two clutches for faster shifting.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.electric-drive', 'Electric Drive');
        },
        value: 'electric_drive',
        get description() {
            return translate('fleetops-js.single-speed-transmission-system-used-in-electri', 'Single-speed transmission system used in electric vehicles (EVs).');
        },
    },
];

export const odometerUnits = [
    ...distanceUnits,
    {
        get label() {
            return translate('fleetops-js.hours', 'Hours');
        },
        value: 'hours',
        get description() {
            return translate('fleetops-js.unit-of-time-measurement-commonly-used-worldwide', 'Unit of time measurement, commonly used worldwide.');
        },
    },
];

// ─── Orchestrator: Driver & Vehicle Skills ────────────────────────────────────

/**
 * driverSkills
 * Comprehensive list of driver qualifications and certifications used by the
 * Orchestrator to match orders to appropriately skilled drivers.
 */
export const driverSkills = [
    // Licences & Certifications
    {
        get label() {
            return translate('fleetops-js.car-licence-b', 'Car Licence (B)');
        },
        value: 'licence_b',
        get description() {
            return translate('fleetops-js.standard-passenger-car-licence', 'Standard passenger car licence.');
        },
        group: 'licence',
    },
    {
        get label() {
            return translate('fleetops-js.light-truck-licence-c', 'Light Truck Licence (C)');
        },
        value: 'licence_c',
        get description() {
            return translate('fleetops-js.licence-for-rigid-trucks-up-to-8', 'Licence for rigid trucks up to 8 tonnes GVM.');
        },
        group: 'licence',
    },
    {
        get label() {
            return translate('fleetops-js.medium-rigid-mr', 'Medium Rigid (MR)');
        },
        value: 'licence_mr',
        get description() {
            return translate('fleetops-js.two-axle-rigid-vehicle-up-to-8', 'Two-axle rigid vehicle up to 8 tonnes.');
        },
        group: 'licence',
    },
    {
        get label() {
            return translate('fleetops-js.heavy-rigid-hr', 'Heavy Rigid (HR)');
        },
        value: 'licence_hr',
        get description() {
            return translate('fleetops-js.three-or-more-axle-rigid-vehicle', 'Three or more axle rigid vehicle.');
        },
        group: 'licence',
    },
    {
        get label() {
            return translate('fleetops-js.heavy-combination-hc', 'Heavy Combination (HC)');
        },
        value: 'licence_hc',
        get description() {
            return translate('fleetops-js.prime-mover-semi-trailer-combination', 'Prime mover + semi-trailer combination.');
        },
        group: 'licence',
    },
    {
        get label() {
            return translate('fleetops-js.multi-combination-mc', 'Multi-Combination (MC)');
        },
        value: 'licence_mc',
        get description() {
            return translate('fleetops-js.b-double-road-train-or-multi-trailer', 'B-double, road train, or multi-trailer combination.');
        },
        group: 'licence',
    },
    {
        get label() {
            return translate('fleetops-js.motorcycle-licence-a', 'Motorcycle Licence (A)');
        },
        value: 'licence_a',
        get description() {
            return translate('fleetops-js.motorcycle-or-scooter-delivery-licence', 'Motorcycle or scooter delivery licence.');
        },
        group: 'licence',
    },
    {
        get label() {
            return translate('fleetops-js.forklift-licence', 'Forklift Licence');
        },
        value: 'licence_forklift',
        get description() {
            return translate('fleetops-js.certified-forklift-operator', 'Certified forklift operator.');
        },
        group: 'licence',
    },
    {
        get label() {
            return translate('fleetops-js.dangerous-goods-dg', 'Dangerous Goods (DG)');
        },
        value: 'cert_dg',
        get description() {
            return translate('fleetops-js.certified-to-transport-dangerous-goods-under-adg', 'Certified to transport dangerous goods under ADG/IMDG codes.');
        },
        group: 'certification',
    },
    {
        get label() {
            return translate('fleetops-js.hazmat-us-dot', 'Hazmat (US DOT)');
        },
        value: 'cert_hazmat',
        get description() {
            return translate('fleetops-js.us-dot-hazardous-materials-endorsement', 'US DOT hazardous materials endorsement.');
        },
        group: 'certification',
    },
    {
        get label() {
            return translate('fleetops-js.adr-hazmat-eu', 'ADR Hazmat (EU)');
        },
        value: 'cert_adr',
        get description() {
            return translate('fleetops-js.european-adr-dangerous-goods-driver-certificate', 'European ADR dangerous goods driver certificate.');
        },
        group: 'certification',
    },
    {
        get label() {
            return translate('fleetops-js.refrigerated-transport', 'Refrigerated Transport');
        },
        value: 'cert_reefer',
        get description() {
            return translate('fleetops-js.trained-in-cold-chain-and-temperature-controlled', 'Trained in cold-chain and temperature-controlled transport.');
        },
        group: 'certification',
    },
    {
        get label() {
            return translate('fleetops-js.oversize-overweight', 'Oversize / Overweight');
        },
        value: 'cert_oversize',
        get description() {
            return translate('fleetops-js.certified-for-oversize-or-overweight-load-operat', 'Certified for oversize or overweight load operations.');
        },
        group: 'certification',
    },
    {
        get label() {
            return translate('fleetops-js.passenger-transport-2', 'Passenger Transport');
        },
        value: 'cert_passenger',
        get description() {
            return translate('fleetops-js.authorised-to-carry-fare-paying-passengers', 'Authorised to carry fare-paying passengers.');
        },
        group: 'certification',
    },
    {
        get label() {
            return translate('fleetops-js.first-aid', 'First Aid');
        },
        value: 'cert_first_aid',
        get description() {
            return translate('fleetops-js.current-first-aid-certificate', 'Current first aid certificate.');
        },
        group: 'certification',
    },
    {
        get label() {
            return translate('fleetops-js.defensive-driving', 'Defensive Driving');
        },
        value: 'cert_defensive_driving',
        get description() {
            return translate('fleetops-js.advanced-defensive-driving-qualification', 'Advanced defensive driving qualification.');
        },
        group: 'certification',
    },
    // Operational Skills
    {
        get label() {
            return translate('fleetops-js.hand-truck-trolley', 'Hand-truck / Trolley');
        },
        value: 'skill_hand_truck',
        get description() {
            return translate('fleetops-js.proficient-with-hand-truck-and-trolley-equipment', 'Proficient with hand-truck and trolley equipment.');
        },
        group: 'operational',
    },
    {
        get label() {
            return translate('fleetops-js.tail-lift-operation', 'Tail-lift Operation');
        },
        value: 'skill_tail_lift',
        get description() {
            return translate('fleetops-js.trained-to-operate-hydraulic-tail-lift', 'Trained to operate hydraulic tail-lift.');
        },
        group: 'operational',
    },
    {
        get label() {
            return translate('fleetops-js.crane-hiab', 'Crane / HIAB');
        },
        value: 'skill_hiab',
        get description() {
            return translate('fleetops-js.certified-to-operate-truck-mounted-crane-hiab', 'Certified to operate truck-mounted crane/HIAB.');
        },
        group: 'operational',
    },
    {
        get label() {
            return translate('fleetops-js.pallet-jack', 'Pallet Jack');
        },
        value: 'skill_pallet_jack',
        get description() {
            return translate('fleetops-js.manual-or-electric-pallet-jack-operation', 'Manual or electric pallet jack operation.');
        },
        group: 'operational',
    },
    {
        get label() {
            return translate('fleetops-js.pump-out-tanker', 'Pump-out / Tanker');
        },
        value: 'skill_tanker',
        get description() {
            return translate('fleetops-js.trained-in-tanker-loading-unloading-and-pump', 'Trained in tanker loading, unloading, and pump operation.');
        },
        group: 'operational',
    },
    {
        get label() {
            return translate('fleetops-js.livestock-handling', 'Livestock Handling');
        },
        value: 'skill_livestock',
        get description() {
            return translate('fleetops-js.experienced-with-live-animal-transport-and-handl', 'Experienced with live animal transport and handling.');
        },
        group: 'operational',
    },
    {
        get label() {
            return translate('fleetops-js.fragile-white-goods', 'Fragile / White Goods');
        },
        value: 'skill_fragile',
        get description() {
            return translate('fleetops-js.trained-in-handling-fragile-or-high-value', 'Trained in handling fragile or high-value goods.');
        },
        group: 'operational',
    },
    {
        get label() {
            return translate('fleetops-js.pharmaceutical-medical', 'Pharmaceutical / Medical');
        },
        value: 'skill_pharma',
        get description() {
            return translate('fleetops-js.experienced-with-pharmaceutical-and-medical-supp', 'Experienced with pharmaceutical and medical supply chain requirements.');
        },
        group: 'operational',
    },
    {
        get label() {
            return translate('fleetops-js.cash-in-transit', 'Cash-in-Transit');
        },
        value: 'skill_cit',
        get description() {
            return translate('fleetops-js.cleared-and-trained-for-cash-in-transit', 'Cleared and trained for cash-in-transit operations.');
        },
        group: 'operational',
    },
    {
        get label() {
            return translate('fleetops-js.contactless-unattended-delivery', 'Contactless / Unattended Delivery');
        },
        value: 'skill_contactless',
        get description() {
            return translate('fleetops-js.proficient-in-unattended-or-safe-drop-delivery', 'Proficient in unattended or safe-drop delivery procedures.');
        },
        group: 'operational',
    },
    // Language & Customer Service
    {
        get label() {
            return translate('fleetops-js.customer-facing', 'Customer-facing');
        },
        value: 'skill_customer_facing',
        get description() {
            return translate('fleetops-js.experienced-in-direct-customer-interaction-and-s', 'Experienced in direct customer interaction and service.');
        },
        group: 'soft_skills',
    },
    {
        get label() {
            return translate('fleetops-js.multilingual', 'Multilingual');
        },
        value: 'skill_multilingual',
        get description() {
            return translate('fleetops-js.fluent-in-more-than-one-language', 'Fluent in more than one language.');
        },
        group: 'soft_skills',
    },
    {
        get label() {
            return translate('fleetops-js.digital-app-proficient', 'Digital / App Proficient');
        },
        value: 'skill_digital',
        get description() {
            return translate('fleetops-js.comfortable-using-mobile-apps-and-digital-pod', 'Comfortable using mobile apps and digital POD tools.');
        },
        group: 'soft_skills',
    },
];

/**
 * vehicleSkills
 * Equipment and capability flags for vehicles used by the Orchestrator to
 * match vehicles to orders requiring specific handling.
 */
export const vehicleSkills = [
    // Cargo Handling Equipment
    {
        get label() {
            return translate('fleetops-js.tail-lift', 'Tail Lift');
        },
        value: 'tail_lift',
        get description() {
            return translate('fleetops-js.hydraulic-tail-lift-for-loading-unloading-withou', 'Hydraulic tail-lift for loading/unloading without a dock.');
        },
        group: 'equipment',
    },
    {
        get label() {
            return translate('fleetops-js.crane-hiab', 'Crane / HIAB');
        },
        value: 'hiab',
        get description() {
            return translate('fleetops-js.truck-mounted-crane-for-self-loading', 'Truck-mounted crane for self-loading.');
        },
        group: 'equipment',
    },
    {
        get label() {
            return translate('fleetops-js.pallet-racking', 'Pallet Racking');
        },
        value: 'pallet_racking',
        get description() {
            return translate('fleetops-js.internal-pallet-racking-system', 'Internal pallet racking system.');
        },
        group: 'equipment',
    },
    {
        get label() {
            return translate('fleetops-js.roller-bed-conveyor-floor', 'Roller Bed / Conveyor Floor');
        },
        value: 'roller_bed',
        get description() {
            return translate('fleetops-js.motorised-roller-floor-for-easy-cargo-movement', 'Motorised roller floor for easy cargo movement.');
        },
        group: 'equipment',
    },
    {
        get label() {
            return translate('fleetops-js.curtainsider', 'Curtainsider');
        },
        value: 'curtainsider',
        get description() {
            return translate('fleetops-js.curtain-sided-trailer-for-easy-side-loading', 'Curtain-sided trailer for easy side-loading.');
        },
        group: 'equipment',
    },
    {
        get label() {
            return translate('fleetops-js.flatbed-step-deck', 'Flatbed / Step-deck');
        },
        value: 'flatbed',
        get description() {
            return translate('fleetops-js.open-flatbed-or-step-deck-for-oversized', 'Open flatbed or step-deck for oversized loads.');
        },
        group: 'equipment',
    },
    {
        get label() {
            return translate('fleetops-js.refrigerated-reefer', 'Refrigerated (Reefer)');
        },
        value: 'refrigerated',
        get description() {
            return translate('fleetops-js.active-refrigeration-unit-for-cold-chain-cargo', 'Active refrigeration unit for cold-chain cargo.');
        },
        group: 'temperature',
    },
    {
        get label() {
            return translate('fleetops-js.chilled-2-8-c', 'Chilled (2–8 °C)');
        },
        value: 'chilled',
        get description() {
            return translate('fleetops-js.maintains-chilled-temperature-range-2-8-c', 'Maintains chilled temperature range 2–8 °C.');
        },
        group: 'temperature',
    },
    {
        get label() {
            return translate('fleetops-js.frozen-18-c', 'Frozen (< −18 °C)');
        },
        value: 'frozen',
        get description() {
            return translate('fleetops-js.maintains-frozen-temperature-below-18-c', 'Maintains frozen temperature below −18 °C.');
        },
        group: 'temperature',
    },
    {
        get label() {
            return translate('fleetops-js.ambient-insulated', 'Ambient / Insulated');
        },
        value: 'insulated',
        get description() {
            return translate('fleetops-js.insulated-body-without-active-cooling', 'Insulated body without active cooling.');
        },
        group: 'temperature',
    },
    {
        get label() {
            return translate('fleetops-js.heated-warm', 'Heated / Warm');
        },
        value: 'heated',
        get description() {
            return translate('fleetops-js.heated-cargo-space-for-temperature-sensitive-goo', 'Heated cargo space for temperature-sensitive goods in cold climates.');
        },
        group: 'temperature',
    },
    // Compliance & Certification
    {
        get label() {
            return translate('fleetops-js.dangerous-goods-approved', 'Dangerous Goods Approved');
        },
        value: 'dg_approved',
        get description() {
            return translate('fleetops-js.vehicle-certified-and-placarded-for-dangerous-go', 'Vehicle certified and placarded for dangerous goods.');
        },
        group: 'compliance',
    },
    {
        get label() {
            return translate('fleetops-js.adr-certified-eu', 'ADR Certified (EU)');
        },
        value: 'adr_certified',
        get description() {
            return translate('fleetops-js.european-adr-dangerous-goods-vehicle-certificati', 'European ADR dangerous goods vehicle certification.');
        },
        group: 'compliance',
    },
    {
        get label() {
            return translate('fleetops-js.oversize-permit', 'Oversize Permit');
        },
        value: 'oversize_permit',
        get description() {
            return translate('fleetops-js.holds-current-oversize-overweight-load-permit', 'Holds current oversize/overweight load permit.');
        },
        group: 'compliance',
    },
    {
        get label() {
            return translate('fleetops-js.food-grade', 'Food Grade');
        },
        value: 'food_grade',
        get description() {
            return translate('fleetops-js.cargo-area-meets-food-safety-hygiene-standards', 'Cargo area meets food safety/hygiene standards.');
        },
        group: 'compliance',
    },
    {
        get label() {
            return translate('fleetops-js.pharmaceutical-grade', 'Pharmaceutical Grade');
        },
        value: 'pharma_grade',
        get description() {
            return translate('fleetops-js.meets-gdp-pharmaceutical-transport-standards', 'Meets GDP/pharmaceutical transport standards.');
        },
        group: 'compliance',
    },
    {
        get label() {
            return translate('fleetops-js.cash-in-transit-secure', 'Cash-in-Transit Secure');
        },
        value: 'cit_secure',
        get description() {
            return translate('fleetops-js.armoured-or-security-fitted-for-cash-in', 'Armoured or security-fitted for cash-in-transit.');
        },
        group: 'compliance',
    },
    // Connectivity & Telematics
    {
        get label() {
            return translate('fleetops-js.gps-live-tracking', 'GPS / Live Tracking');
        },
        value: 'gps_tracking',
        get description() {
            return translate('fleetops-js.fitted-with-live-gps-tracking-device', 'Fitted with live GPS tracking device.');
        },
        group: 'telematics',
    },
    {
        get label() {
            return translate('fleetops-js.temperature-logger', 'Temperature Logger');
        },
        value: 'temp_logger',
        get description() {
            return translate('fleetops-js.continuous-temperature-data-logging', 'Continuous temperature data logging.');
        },
        group: 'telematics',
    },
    {
        get label() {
            return translate('fleetops-js.dash-camera', 'Dash Camera');
        },
        value: 'dash_cam',
        get description() {
            return translate('fleetops-js.forward-facing-dash-camera-installed', 'Forward-facing dash camera installed.');
        },
        group: 'telematics',
    },
    {
        get label() {
            return translate('fleetops-js.eld-tachograph', 'ELD / Tachograph');
        },
        value: 'eld',
        get description() {
            return translate('fleetops-js.electronic-logging-device-or-digital-tachograph', 'Electronic logging device or digital tachograph fitted.');
        },
        group: 'telematics',
    },
];

// ─── Orchestrator: Capacity & Dimension Options ───────────────────────────────

/**
 * capacityDimensions
 * The multi-dimensional capacity axes supported by the Orchestrator and VROOM.
 * Each dimension can be independently constrained on vehicles and required by orders.
 */
export const capacityDimensions = [
    {
        get label() {
            return translate('fleetops-js.weight-kg', 'Weight (kg)');
        },
        value: 'weight_kg',
        unit: 'kg',
        get description() {
            return translate('fleetops-js.gross-cargo-weight-in-kilograms', 'Gross cargo weight in kilograms.');
        },
        group: 'weight',
    },
    {
        get label() {
            return translate('fleetops-js.weight-lb', 'Weight (lb)');
        },
        value: 'weight_lb',
        unit: 'lb',
        get description() {
            return translate('fleetops-js.gross-cargo-weight-in-pounds', 'Gross cargo weight in pounds.');
        },
        group: 'weight',
    },
    {
        get label() {
            return translate('fleetops-js.volume-m', 'Volume (m³)');
        },
        value: 'volume_m3',
        unit: 'm³',
        get description() {
            return translate('fleetops-js.total-cargo-volume-in-cubic-metres', 'Total cargo volume in cubic metres.');
        },
        group: 'volume',
    },
    {
        get label() {
            return translate('fleetops-js.volume-ft', 'Volume (ft³)');
        },
        value: 'volume_ft3',
        unit: 'ft³',
        get description() {
            return translate('fleetops-js.total-cargo-volume-in-cubic-feet', 'Total cargo volume in cubic feet.');
        },
        group: 'volume',
    },
    {
        get label() {
            return translate('fleetops-js.pallets', 'Pallets');
        },
        value: 'pallets',
        unit: 'pallets',
        get description() {
            return translate('fleetops-js.number-of-standard-eur-au-pallets', 'Number of standard EUR/AU pallets.');
        },
        group: 'units',
    },
    {
        get label() {
            return translate('fleetops-js.parcels-packages', 'Parcels / Packages');
        },
        value: 'parcels',
        unit: 'parcels',
        get description() {
            return translate('fleetops-js.count-of-individual-parcels-or-packages', 'Count of individual parcels or packages.');
        },
        group: 'units',
    },
    {
        get label() {
            return translate('fleetops-js.cartons-cases', 'Cartons / Cases');
        },
        value: 'cartons',
        unit: 'cartons',
        get description() {
            return translate('fleetops-js.count-of-cartons-or-cases', 'Count of cartons or cases.');
        },
        group: 'units',
    },
    {
        get label() {
            return translate('fleetops-js.linear-metres-ldm', 'Linear Metres (LDM)');
        },
        value: 'ldm',
        unit: 'LDM',
        get description() {
            return translate('fleetops-js.loading-metres-floor-space-occupied-by-cargo', 'Loading metres — floor space occupied by cargo.');
        },
        group: 'length',
    },
    {
        get label() {
            return translate('fleetops-js.floor-area-m', 'Floor Area (m²)');
        },
        value: 'floor_area_m2',
        unit: 'm²',
        get description() {
            return translate('fleetops-js.cargo-floor-area-in-square-metres', 'Cargo floor area in square metres.');
        },
        group: 'length',
    },
    {
        get label() {
            return translate('fleetops-js.seats-passengers', 'Seats / Passengers');
        },
        value: 'seats',
        unit: 'seats',
        get description() {
            return translate('fleetops-js.passenger-seat-capacity-for-passenger-transport', 'Passenger seat capacity (for passenger transport).');
        },
        group: 'units',
    },
];

/**
 * vehicleCapacityProfiles
 * Common pre-defined capacity profiles for quick assignment to vehicles.
 */
export const vehicleCapacityProfiles = [
    {
        get label() {
            return translate('fleetops-js.motorbike-scooter', 'Motorbike / Scooter');
        },
        value: 'moto',
        get description() {
            return translate('fleetops-js.up-to-20-kg-0-05-m', 'Up to 20 kg, 0.05 m³, 5 parcels.');
        },
        weight_kg: 20,
        volume_m3: 0.05,
        parcels: 5,
    },
    {
        get label() {
            return translate('fleetops-js.small-car-hatchback', 'Small Car / Hatchback');
        },
        value: 'small_car',
        get description() {
            return translate('fleetops-js.up-to-150-kg-0-3-m', 'Up to 150 kg, 0.3 m³, 20 parcels.');
        },
        weight_kg: 150,
        volume_m3: 0.3,
        parcels: 20,
    },
    {
        get label() {
            return translate('fleetops-js.cargo-van-small', 'Cargo Van (Small)');
        },
        value: 'small_van',
        get description() {
            return translate('fleetops-js.up-to-800-kg-5-m-100', 'Up to 800 kg, 5 m³, 100 parcels.');
        },
        weight_kg: 800,
        volume_m3: 5,
        parcels: 100,
    },
    {
        get label() {
            return translate('fleetops-js.cargo-van-large', 'Cargo Van (Large)');
        },
        value: 'large_van',
        get description() {
            return translate('fleetops-js.up-to-1-500-kg-10-m', 'Up to 1,500 kg, 10 m³, 200 parcels.');
        },
        weight_kg: 1500,
        volume_m3: 10,
        parcels: 200,
    },
    {
        get label() {
            return translate('fleetops-js.light-truck-3-5t', 'Light Truck (3.5t)');
        },
        value: 'light_truck',
        get description() {
            return translate('fleetops-js.up-to-3-500-kg-20-m', 'Up to 3,500 kg, 20 m³, 6 pallets.');
        },
        weight_kg: 3500,
        volume_m3: 20,
        pallets: 6,
    },
    {
        get label() {
            return translate('fleetops-js.medium-truck-7-5t', 'Medium Truck (7.5t)');
        },
        value: 'medium_truck',
        get description() {
            return translate('fleetops-js.up-to-7-500-kg-40-m', 'Up to 7,500 kg, 40 m³, 14 pallets.');
        },
        weight_kg: 7500,
        volume_m3: 40,
        pallets: 14,
    },
    {
        get label() {
            return translate('fleetops-js.heavy-truck-13-5t', 'Heavy Truck (13.5t)');
        },
        value: 'heavy_truck',
        get description() {
            return translate('fleetops-js.up-to-13-500-kg-60-m', 'Up to 13,500 kg, 60 m³, 22 pallets.');
        },
        weight_kg: 13500,
        volume_m3: 60,
        pallets: 22,
    },
    {
        get label() {
            return translate('fleetops-js.semi-trailer-26t', 'Semi-Trailer (26t)');
        },
        value: 'semi_trailer',
        get description() {
            return translate('fleetops-js.up-to-26-000-kg-90-m', 'Up to 26,000 kg, 90 m³, 33 pallets.');
        },
        weight_kg: 26000,
        volume_m3: 90,
        pallets: 33,
    },
    {
        get label() {
            return translate('fleetops-js.b-double-42-5t', 'B-Double (42.5t)');
        },
        value: 'b_double',
        get description() {
            return translate('fleetops-js.up-to-42-500-kg-150-m', 'Up to 42,500 kg, 150 m³, 54 pallets.');
        },
        weight_kg: 42500,
        volume_m3: 150,
        pallets: 54,
    },
    {
        get label() {
            return translate('fleetops-js.refrigerated-van', 'Refrigerated Van');
        },
        value: 'reefer_van',
        get description() {
            return translate('fleetops-js.up-to-1-200-kg-8-m', 'Up to 1,200 kg, 8 m³, cold-chain.');
        },
        weight_kg: 1200,
        volume_m3: 8,
    },
    {
        get label() {
            return translate('fleetops-js.refrigerated-truck-10t', 'Refrigerated Truck (10t)');
        },
        value: 'reefer_truck',
        get description() {
            return translate('fleetops-js.up-to-10-000-kg-50-m', 'Up to 10,000 kg, 50 m³, cold-chain.');
        },
        weight_kg: 10000,
        volume_m3: 50,
    },
];

// ─── Orchestrator: Order Priority Options ─────────────────────────────────────

/**
 * orderPriorityLevels
 * Routing priority levels for orders. Higher priority orders are served first
 * by the optimization engine when time windows conflict.
 */
export const orderPriorityLevels = [
    {
        get label() {
            return translate('fleetops-js.critical', 'Critical');
        },
        value: 100,
        get description() {
            return translate('fleetops-js.must-be-served-first-sla-breach-imminent', 'Must be served first — SLA breach imminent or emergency delivery.');
        },
        color: 'red',
    },
    {
        get label() {
            return translate('fleetops-js.high', 'High');
        },
        value: 75,
        get description() {
            return translate('fleetops-js.high-priority-order-serve-before-standard-orders', 'High-priority order; serve before standard orders.');
        },
        color: 'orange',
    },
    {
        get label() {
            return translate('fleetops-js.standard', 'Standard');
        },
        value: 50,
        get description() {
            return translate('fleetops-js.normal-priority-default-for-all-orders', 'Normal priority — default for all orders.');
        },
        color: 'blue',
    },
    {
        get label() {
            return translate('fleetops-js.low', 'Low');
        },
        value: 25,
        get description() {
            return translate('fleetops-js.low-priority-order-serve-after-higher-priority', 'Low-priority order; serve after higher-priority stops.');
        },
        color: 'gray',
    },
    {
        get label() {
            return translate('fleetops-js.flexible', 'Flexible');
        },
        value: 10,
        get description() {
            return translate('fleetops-js.no-strict-time-requirement-fill-remaining-capaci', 'No strict time requirement; fill remaining capacity.');
        },
        color: 'green',
    },
];

// ─── Orchestrator: Time Window Presets ────────────────────────────────────────

/**
 * timeWindowPresets
 * Common delivery/pickup time window presets for quick assignment.
 * Times are stored as HH:MM strings; the backend converts to Unix timestamps.
 */
export const timeWindowPresets = [
    {
        get label() {
            return translate('fleetops-js.early-morning-06-00-09-00', 'Early Morning (06:00–09:00)');
        },
        value: 'early_morning',
        start: '06:00',
        end: '09:00',
        get description() {
            return translate('fleetops-js.pre-business-hours-delivery-window', 'Pre-business-hours delivery window.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.morning-08-00-12-00', 'Morning (08:00–12:00)');
        },
        value: 'morning',
        start: '08:00',
        end: '12:00',
        get description() {
            return translate('fleetops-js.standard-morning-delivery-window', 'Standard morning delivery window.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.midday-11-00-14-00', 'Midday (11:00–14:00)');
        },
        value: 'midday',
        start: '11:00',
        end: '14:00',
        get description() {
            return translate('fleetops-js.lunchtime-delivery-window', 'Lunchtime delivery window.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.afternoon-12-00-17-00', 'Afternoon (12:00–17:00)');
        },
        value: 'afternoon',
        start: '12:00',
        end: '17:00',
        get description() {
            return translate('fleetops-js.standard-afternoon-delivery-window', 'Standard afternoon delivery window.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.business-hours-09-00-17-00', 'Business Hours (09:00–17:00)');
        },
        value: 'business_hours',
        start: '09:00',
        end: '17:00',
        get description() {
            return translate('fleetops-js.full-business-hours-window', 'Full business-hours window.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.evening-17-00-21-00', 'Evening (17:00–21:00)');
        },
        value: 'evening',
        start: '17:00',
        end: '21:00',
        get description() {
            return translate('fleetops-js.after-hours-residential-delivery', 'After-hours residential delivery.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.night-21-00-06-00', 'Night (21:00–06:00)');
        },
        value: 'night',
        start: '21:00',
        end: '06:00',
        get description() {
            return translate('fleetops-js.overnight-or-graveyard-shift-delivery', 'Overnight or graveyard-shift delivery.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.am-only-before-12-00', 'AM Only (Before 12:00)');
        },
        value: 'am_only',
        start: '00:00',
        end: '12:00',
        get description() {
            return translate('fleetops-js.must-be-delivered-before-noon', 'Must be delivered before noon.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.pm-only-after-12-00', 'PM Only (After 12:00)');
        },
        value: 'pm_only',
        start: '12:00',
        end: '23:59',
        get description() {
            return translate('fleetops-js.must-be-delivered-after-noon', 'Must be delivered after noon.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.anytime', 'Anytime');
        },
        value: 'anytime',
        start: '00:00',
        end: '23:59',
        get description() {
            return translate('fleetops-js.no-time-restriction-deliver-any-time', 'No time restriction — deliver any time.');
        },
    },
];

// ─── Orchestrator: Route Optimization Constraint Options ──────────────────────

/**
 * optimizationObjectives
 * The primary objective the optimization engine should minimise/maximise.
 */
export const optimizationObjectives = [
    {
        get label() {
            return translate('fleetops-js.minimize-total-distance', 'Minimize Total Distance');
        },
        value: 'min_distance',
        get description() {
            return translate('fleetops-js.produce-routes-with-the-shortest-total-travel', 'Produce routes with the shortest total travel distance.');
        },
        icon: 'route',
    },
    {
        get label() {
            return translate('fleetops-js.minimize-total-duration', 'Minimize Total Duration');
        },
        value: 'min_duration',
        get description() {
            return translate('fleetops-js.produce-routes-with-the-shortest-total-travel-2', 'Produce routes with the shortest total travel time.');
        },
        icon: 'clock',
    },
    {
        get label() {
            return translate('fleetops-js.minimize-vehicles-used', 'Minimize Vehicles Used');
        },
        value: 'min_vehicles',
        get description() {
            return translate('fleetops-js.use-as-few-vehicles-as-possible-while', 'Use as few vehicles as possible while serving all orders.');
        },
        icon: 'truck',
    },
    {
        get label() {
            return translate('fleetops-js.balance-workload', 'Balance Workload');
        },
        value: 'balance_workload',
        get description() {
            return translate('fleetops-js.distribute-stops-evenly-across-all-available-dri', 'Distribute stops evenly across all available drivers.');
        },
        icon: 'scale',
    },
    {
        get label() {
            return translate('fleetops-js.maximize-on-time-delivery', 'Maximize On-Time Delivery');
        },
        value: 'max_on_time',
        get description() {
            return translate('fleetops-js.prioritise-serving-stops-within-their-time-windo', 'Prioritise serving stops within their time windows.');
        },
        icon: 'check-circle',
    },
    {
        get label() {
            return translate('fleetops-js.minimize-overtime', 'Minimize Overtime');
        },
        value: 'min_overtime',
        get description() {
            return translate('fleetops-js.keep-driver-working-hours-within-contracted-limi', 'Keep driver working hours within contracted limits.');
        },
        icon: 'user-clock',
    },
    {
        get label() {
            return translate('fleetops-js.minimize-fuel-emissions', 'Minimize Fuel / Emissions');
        },
        value: 'min_emissions',
        get description() {
            return translate('fleetops-js.optimize-for-lowest-fuel-consumption-and-co', 'Optimize for lowest fuel consumption and CO₂ output.');
        },
        icon: 'leaf',
    },
];

/**
 * routingConstraintOptions
 * Boolean constraint toggles exposed in the Orchestrator settings and run panel.
 */
export const routingConstraintOptions = [
    {
        get label() {
            return translate('fleetops-js.respect-time-windows', 'Respect Time Windows');
        },
        value: 'respect_time_windows',
        get description() {
            return translate('fleetops-js.enforce-delivery-pickup-time-windows-as-hard', 'Enforce delivery/pickup time windows as hard constraints.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.respect-vehicle-capacity', 'Respect Vehicle Capacity');
        },
        value: 'respect_capacity',
        get description() {
            return translate('fleetops-js.do-not-exceed-vehicle-weight-volume-or', 'Do not exceed vehicle weight, volume, or unit capacity.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.respect-driver-skills', 'Respect Driver Skills');
        },
        value: 'respect_skills',
        get description() {
            return translate('fleetops-js.only-assign-orders-to-drivers-vehicles-with', 'Only assign orders to drivers/vehicles with matching skills.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.respect-max-tasks-per-route', 'Respect Max Tasks per Route');
        },
        value: 'respect_max_tasks',
        get description() {
            return translate('fleetops-js.do-not-exceed-the-maximum-number-of', 'Do not exceed the maximum number of stops per vehicle.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.respect-max-travel-time', 'Respect Max Travel Time');
        },
        value: 'respect_max_travel_time',
        get description() {
            return translate('fleetops-js.do-not-exceed-the-maximum-driving-time', 'Do not exceed the maximum driving time per vehicle/driver.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.respect-max-distance', 'Respect Max Distance');
        },
        value: 'respect_max_distance',
        get description() {
            return translate('fleetops-js.do-not-exceed-the-maximum-distance-per', 'Do not exceed the maximum distance per vehicle/driver.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.allow-unassigned-orders', 'Allow Unassigned Orders');
        },
        value: 'allow_unassigned',
        get description() {
            return translate('fleetops-js.permit-orders-to-remain-unassigned-if-no', 'Permit orders to remain unassigned if no feasible vehicle exists.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.pickup-before-delivery', 'Pickup Before Delivery');
        },
        value: 'pickup_before_delivery',
        get description() {
            return translate('fleetops-js.enforce-pickup-before-dropoff-sequencing-for-p', 'Enforce pickup-before-dropoff sequencing for P&D orders.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.return-to-depot', 'Return to Depot');
        },
        value: 'return_to_depot',
        get description() {
            return translate('fleetops-js.require-vehicles-to-return-to-their-start', 'Require vehicles to return to their start depot after the last stop.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.avoid-highways', 'Avoid Highways');
        },
        value: 'avoid_highways',
        get description() {
            return translate('fleetops-js.route-via-non-highway-roads-where-possible', 'Route via non-highway roads where possible.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.avoid-tolls', 'Avoid Tolls');
        },
        value: 'avoid_tolls',
        get description() {
            return translate('fleetops-js.route-to-avoid-toll-roads-where-possible', 'Route to avoid toll roads where possible.');
        },
    },
    {
        get label() {
            return translate('fleetops-js.avoid-ferries', 'Avoid Ferries');
        },
        value: 'avoid_ferries',
        get description() {
            return translate('fleetops-js.route-to-avoid-ferry-crossings-where-possible', 'Route to avoid ferry crossings where possible.');
        },
    },
];

/**
 * serviceTimePresets
 * Common service time (dwell time) presets for waypoints.
 * Represents the expected time in seconds to complete the task at a stop.
 */
export const serviceTimePresets = [
    {
        label: '2 minutes',
        value: 120,
        get description() {
            return translate('fleetops-js.quick-drop-parcel-left-at-door', 'Quick drop — parcel left at door.');
        },
    },
    {
        label: '5 minutes',
        value: 300,
        get description() {
            return translate('fleetops-js.standard-residential-drop-off', 'Standard residential drop-off.');
        },
    },
    {
        label: '10 minutes',
        value: 600,
        get description() {
            return translate('fleetops-js.standard-commercial-delivery', 'Standard commercial delivery.');
        },
    },
    {
        label: '15 minutes',
        value: 900,
        get description() {
            return translate('fleetops-js.delivery-with-signature-pod', 'Delivery with signature/POD.');
        },
    },
    {
        label: '20 minutes',
        value: 1200,
        get description() {
            return translate('fleetops-js.delivery-with-unloading-assistance', 'Delivery with unloading assistance.');
        },
    },
    {
        label: '30 minutes',
        value: 1800,
        get description() {
            return translate('fleetops-js.larger-delivery-or-installation', 'Larger delivery or installation.');
        },
    },
    {
        label: '45 minutes',
        value: 2700,
        get description() {
            return translate('fleetops-js.complex-delivery-or-site-inspection', 'Complex delivery or site inspection.');
        },
    },
    {
        label: '1 hour',
        value: 3600,
        get description() {
            return translate('fleetops-js.full-hour-on-site-service', 'Full hour on-site service.');
        },
    },
    {
        label: '2 hours',
        value: 7200,
        get description() {
            return translate('fleetops-js.extended-on-site-service-or-installation', 'Extended on-site service or installation.');
        },
    },
];

// ─── Orchestrator: Import Column Mapping Options ──────────────────────────────

/**
 * importColumnMappings
 * Canonical column names used by the Orchestrator order import flow.
 * Each entry defines the internal field name, a human-readable label, whether
 * it is required, and example values to guide column mapping.
 */
export const importColumnMappings = [
    // Order Identity
    {
        field: 'reference',
        get label() {
            return translate('fleetops-js.order-reference-id', 'Order Reference / ID');
        },
        required: false,
        example: 'ORD-001',
        group: 'order',
    },
    {
        field: 'type',
        get label() {
            return translate('fleetops-js.order-type', 'Order Type');
        },
        required: false,
        example: 'delivery',
        group: 'order',
    },
    {
        field: 'notes',
        get label() {
            return translate('fleetops-js.notes-instructions', 'Notes / Instructions');
        },
        required: false,
        example: 'Leave at back door',
        group: 'order',
    },
    {
        field: 'priority',
        get label() {
            return translate('fleetops-js.priority', 'Priority');
        },
        required: false,
        example: '75',
        group: 'order',
    },
    // Pickup
    {
        field: 'pickup_name',
        get label() {
            return translate('fleetops-js.pickup-contact-name', 'Pickup Contact Name');
        },
        required: false,
        example: 'Warehouse A',
        group: 'pickup',
    },
    {
        field: 'pickup_address',
        get label() {
            return translate('fleetops-js.pickup-address', 'Pickup Address');
        },
        required: true,
        example: '123 Main St, Sydney NSW 2000',
        group: 'pickup',
    },
    {
        field: 'pickup_lat',
        get label() {
            return translate('fleetops-js.pickup-latitude', 'Pickup Latitude');
        },
        required: false,
        example: '-33.8688',
        group: 'pickup',
    },
    {
        field: 'pickup_lng',
        get label() {
            return translate('fleetops-js.pickup-longitude', 'Pickup Longitude');
        },
        required: false,
        example: '151.2093',
        group: 'pickup',
    },
    {
        field: 'pickup_time_window_start',
        get label() {
            return translate('fleetops-js.pickup-window-start', 'Pickup Window Start');
        },
        required: false,
        example: '08:00',
        group: 'pickup',
    },
    {
        field: 'pickup_time_window_end',
        get label() {
            return translate('fleetops-js.pickup-window-end', 'Pickup Window End');
        },
        required: false,
        example: '12:00',
        group: 'pickup',
    },
    {
        field: 'pickup_service_time',
        get label() {
            return translate('fleetops-js.pickup-service-time-min', 'Pickup Service Time (min)');
        },
        required: false,
        example: '10',
        group: 'pickup',
    },
    // Dropoff
    {
        field: 'dropoff_name',
        get label() {
            return translate('fleetops-js.dropoff-contact-name', 'Dropoff Contact Name');
        },
        required: false,
        example: 'John Smith',
        group: 'dropoff',
    },
    {
        field: 'dropoff_address',
        get label() {
            return translate('fleetops-js.dropoff-address', 'Dropoff Address');
        },
        required: true,
        example: '456 Queen St, Melbourne VIC 3000',
        group: 'dropoff',
    },
    {
        field: 'dropoff_lat',
        get label() {
            return translate('fleetops-js.dropoff-latitude', 'Dropoff Latitude');
        },
        required: false,
        example: '-37.8136',
        group: 'dropoff',
    },
    {
        field: 'dropoff_lng',
        get label() {
            return translate('fleetops-js.dropoff-longitude', 'Dropoff Longitude');
        },
        required: false,
        example: '144.9631',
        group: 'dropoff',
    },
    {
        field: 'dropoff_time_window_start',
        get label() {
            return translate('fleetops-js.delivery-window-start', 'Delivery Window Start');
        },
        required: false,
        example: '12:00',
        group: 'dropoff',
    },
    {
        field: 'dropoff_time_window_end',
        get label() {
            return translate('fleetops-js.delivery-window-end', 'Delivery Window End');
        },
        required: false,
        example: '17:00',
        group: 'dropoff',
    },
    {
        field: 'dropoff_service_time',
        get label() {
            return translate('fleetops-js.delivery-service-time-min', 'Delivery Service Time (min)');
        },
        required: false,
        example: '5',
        group: 'dropoff',
    },
    // Cargo / Capacity
    {
        field: 'weight_kg',
        get label() {
            return translate('fleetops-js.weight-kg', 'Weight (kg)');
        },
        required: false,
        example: '25',
        group: 'cargo',
    },
    {
        field: 'volume_m3',
        get label() {
            return translate('fleetops-js.volume-m', 'Volume (m³)');
        },
        required: false,
        example: '0.5',
        group: 'cargo',
    },
    {
        field: 'pallets',
        get label() {
            return translate('fleetops-js.pallets', 'Pallets');
        },
        required: false,
        example: '2',
        group: 'cargo',
    },
    {
        field: 'parcels',
        get label() {
            return translate('fleetops-js.parcels-packages', 'Parcels / Packages');
        },
        required: false,
        example: '10',
        group: 'cargo',
    },
    {
        field: 'required_skills',
        get label() {
            return translate('fleetops-js.required-skills-comma-separated', 'Required Skills (comma-separated)');
        },
        required: false,
        example: 'refrigerated,tail_lift',
        group: 'cargo',
    },
    // Customer
    {
        field: 'customer_name',
        get label() {
            return translate('fleetops-js.customer-name', 'Customer Name');
        },
        required: false,
        example: 'Acme Corp',
        group: 'customer',
    },
    {
        field: 'customer_phone',
        get label() {
            return translate('fleetops-js.customer-phone', 'Customer Phone');
        },
        required: false,
        example: '+61400000000',
        group: 'customer',
    },
    {
        field: 'customer_email',
        get label() {
            return translate('fleetops-js.customer-email', 'Customer Email');
        },
        required: false,
        example: 'customer@example.com',
        group: 'customer',
    },
];

export default function fleetOpsOptions(key) {
    const allOptions = {
        driverTypes,
        driverStatuses,
        vehicleTypes,
        vehicleStatuses,
        vendorTypes,
        vendorStatuses,
        fleetTypes,
        fleetStatuses,
        contactTypes,
        entityTypes,
        contactStatuses,
        fuelReportTypes,
        fuelReportStatuses,
        workOrderStatuses,
        workOrderCategories,
        issueTypes,
        issueStatuses,
        issueCategories,
        issueCategoriesPowerGroups: toPowerSelectGroups(issueCategories),
        issuePriorities,
        placeTypes,
        placeStatuses,
        routeProfileOptions,
        podOptions,
        serviceRateCalculationMethods,
        serviceRateCodCalculationMethods,
        serviceRatePeakHourCalculationMethods,
        distanceUnits,
        longDistanceUnits,
        dimensionUnits,
        weightUnits,
        serviceAreaTypes,
        telematicStatuses,
        telematicHealthStates,
        deviceTypes,
        sensorTypes,
        deviceStatuses,
        sensorStatuses,
        fuelTypes,
        fuelVolumeUnits,
        vehicleUsageTypes,
        vehicleOwnershipTypes,
        vehicleBodyTypes,
        vehicleBodySubTypes,
        transmissionTypes,
        odometerUnits,
        measurementSystems,
        // Orchestrator options
        driverSkills,
        driverSkillsPowerGroups: toPowerSelectGroups(driverSkills),
        vehicleSkills,
        vehicleSkillsPowerGroups: toPowerSelectGroups(vehicleSkills),
        capacityDimensions,
        vehicleCapacityProfiles,
        orderPriorityLevels,
        timeWindowPresets,
        optimizationObjectives,
        routingConstraintOptions,
        serviceTimePresets,
        importColumnMappings,
        // Inspections
        inspectionFormTypes,
        inspectionFormStatuses,
        inspectionSeverities,
        inspectionSubmissionStatuses,
    };

    return allOptions[key] ?? [];
}
