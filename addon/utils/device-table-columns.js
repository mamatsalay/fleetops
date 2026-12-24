import { buildIdentityStub } from './identity-cell-resource';
import relationValue from './relation-value';
import translate from '@fleetbase/ember-ui/utils/translate';

const connectionStatusOptions = [
    {
        get label() {
            return translate('fleetops-js.online', 'Online');
        },
        value: 'online',
    },
    {
        get label() {
            return translate('fleetops-js.recently-offline', 'Recently Offline');
        },
        value: 'recently_offline',
    },
    {
        get label() {
            return translate('fleetops-js.offline', 'Offline');
        },
        value: 'offline',
    },
    {
        get label() {
            return translate('fleetops-js.long-offline', 'Long Offline');
        },
        value: 'long_offline',
    },
    {
        get label() {
            return translate('fleetops-js.never-connected', 'Never Connected');
        },
        value: 'never_connected',
    },
];

const attachmentStateOptions = [
    {
        get label() {
            return translate('fleetops-js.attached', 'Attached');
        },
        value: 'attached',
    },
    {
        get label() {
            return translate('fleetops-js.unattached', 'Unattached');
        },
        value: 'unattached',
    },
];

export { connectionStatusOptions, attachmentStateOptions };

export default function buildDeviceTableColumns(controller, options = {}) {
    const { showProvider = true, showActions = true, deviceActionMode = 'route', showDeviceStatus = true } = options;
    const viewDevice =
        deviceActionMode === 'panel'
            ? (controller.deviceActions.panel?.view ?? controller.deviceActions.transition?.view)
            : (controller.deviceActions.transition?.view ?? controller.deviceActions.panel?.view);
    const editDevice =
        deviceActionMode === 'panel'
            ? (controller.deviceActions.panel?.edit ?? controller.deviceActions.transition?.edit)
            : (controller.deviceActions.transition?.edit ?? controller.deviceActions.panel?.edit);

    const columns = [
        {
            sticky: true,
            label: translate('fleetops-js.telematic-device', 'Telematic Device'),
            valuePath: 'displayName',
            cellComponent: 'cell/device-identity',
            action: viewDevice,
            permission: 'fleet-ops view device',
            resizable: true,
            sortable: true,
            filterable: true,
            filterParam: 'query',
            filterComponent: 'filter/string',
            showStatusDot: showDeviceStatus,
        },
        {
            label: translate('fleetops-js.connection', 'Connection'),
            valuePath: 'connection_status',
            cellComponent: 'table/cell/status',
            resizable: true,
            sortable: false,
            filterable: true,
            filterParam: 'connection_status',
            filterComponent: 'filter/multi-option',
            filterOptions: connectionStatusOptions,
            filterOptionLabel: 'label',
            filterOptionValue: 'value',
        },
    ];
    const providerIdColumn = {
        label: translate('fleetops-js.provider-id-imei', 'Provider ID / IMEI'),
        valuePath: 'device_id',
        resizable: true,
        sortable: true,
        filterable: true,
        filterParam: 'device_id',
        filterComponent: 'filter/string',
    };
    const vehicleColumn = {
        label: controller.intl?.t('device.attachment.asset') ?? translate('fleetops-js.attached-asset', 'Attached asset'),
        valuePath: 'attached_to_name',
        cellComponent: 'cell/attachable-identity',
        permission: 'fleet-ops view vehicle',
        emptyText: '-',
        resourcePath: (device) => {
            const attachableType = `${device?.attachable_type ?? ''}`.toLowerCase();

            if (!device?.attachable_uuid || (attachableType && !attachableType.includes('vehicle') && !attachableType.includes('trailer'))) {
                return null;
            }

            return (
                relationValue(device, 'attachable') ??
                buildIdentityStub(device, {
                    type: attachableType.includes('trailer') ? 'trailer' : 'vehicle',
                    nameKey: 'attached_to_name',
                    load: () => controller.resolveAttachedVehicle?.(device),
                    extra: { plate_number: device.plate_number ?? device.call_sign ?? null },
                })
            );
        },
        resizable: true,
        sortable: false,
        filterable: true,
        filterParam: 'vehicle',
        filterComponent: 'filter/model',
        filterComponentPlaceholder: 'Select vehicle',
        model: 'vehicle',
        modelNamePath: 'displayName',
    };

    if (showProvider) {
        columns.push({
            label: translate('fleetops-js.telematic-provider', 'Telematic Provider'),
            valuePath: 'telematic_name',
            cellComponent: 'cell/telematic-identity',
            resourcePath: (device) => relationValue(device, 'telematic') ?? buildIdentityStub(device, { type: 'telematic', load: () => device.get('telematic') }),
            action: controller.openTelematic,
            permission: 'fleet-ops view telematic',
            resizable: true,
            sortable: false,
            filterable: true,
            filterParam: 'telematic',
            filterComponent: 'filter/model',
            filterComponentPlaceholder: 'Select telematic',
            model: 'telematic',
        });
        columns.push(vehicleColumn, providerIdColumn);
    } else {
        columns.push(providerIdColumn, vehicleColumn);
    }

    columns.push(
        {
            label: translate('fleetops-js.sensors', 'Sensors'),
            valuePath: 'sensors_count',
            resizable: true,
            sortable: false,
            filterable: false,
        },
        {
            label: translate('fleetops-js.last-seen', 'Last Seen'),
            valuePath: 'lastOnlineAt',
            sortParam: 'last_online_at',
            resizable: true,
            sortable: true,
            filterable: true,
            filterParam: 'last_online_at',
            filterComponent: 'filter/date',
        },
        {
            label: translate('fleetops-js.provider', 'Provider'),
            valuePath: 'provider',
            hidden: true,
            resizable: true,
            sortable: true,
            filterable: true,
            filterParam: 'provider',
            filterComponent: 'filter/string',
        },
        {
            label: translate('fleetops-js.type', 'Type'),
            valuePath: 'type',
            hidden: true,
            resizable: true,
            sortable: true,
            filterable: true,
            filterParam: 'type',
            filterComponent: 'filter/multi-option',
            filterOptions: controller.deviceTypeOptions,
            filterOptionLabel: 'label',
            filterOptionValue: 'value',
        },
        {
            label: translate('fleetops-js.serial-number-2', 'Serial Number'),
            valuePath: 'serial_number',
            hidden: true,
            resizable: true,
            sortable: true,
            filterable: true,
            filterParam: 'serial_number',
            filterComponent: 'filter/string',
        },
        {
            label: controller.intl.t('column.status'),
            valuePath: 'status',
            cellComponent: 'table/cell/status',
            hidden: true,
            resizable: true,
            sortable: true,
            filterable: true,
            filterParam: 'status',
            filterComponent: 'filter/multi-option',
            filterOptions: controller.deviceStatusOptions,
            filterOptionLabel: 'label',
            filterOptionValue: 'value',
        },
        {
            label: translate('fleetops-js.attachment', 'Attachment'),
            valuePath: 'attachable_uuid',
            hidden: true,
            resizable: true,
            sortable: false,
            filterable: true,
            filterParam: 'attachment_state',
            filterComponent: 'filter/select',
            filterOptions: attachmentStateOptions,
            filterOptionLabel: 'label',
            filterOptionValue: 'value',
        },
        {
            label: controller.intl.t('column.updated-at'),
            valuePath: 'updatedAt',
            sortParam: 'updated_at',
            resizable: true,
            sortable: true,
            hidden: true,
            filterable: true,
            filterComponent: 'filter/date',
        }
    );

    if (showActions) {
        columns.push({
            label: '',
            cellComponent: 'table/cell/dropdown',
            ddButtonText: false,
            ddButtonIcon: 'ellipsis-h',
            ddButtonIconPrefix: 'fas',
            ddMenuLabel: controller.intl.t('common.resource-actions', { resource: controller.intl.t('resource.device') }),
            cellClassNames: 'overflow-visible align-middle',
            wrapperClass: 'flex items-center justify-end mx-2',
            sticky: 'right',
            width: 60,
            actions: [
                {
                    label: controller.intl.t('common.view-resource', { resource: controller.intl.t('resource.device') }),
                    fn: viewDevice,
                    permission: 'fleet-ops view device',
                },
                {
                    label: controller.intl.t('common.edit-resource', { resource: controller.intl.t('resource.device') }),
                    fn: editDevice,
                    permission: 'fleet-ops update device',
                },
                {
                    label: controller.intl.t('device.attachment.attach-or-change'),
                    fn: controller.openAttachDeviceModal ?? controller.deviceActions.attachToVehicle,
                    permission: 'fleet-ops update device',
                },
                {
                    label: controller.intl.t('device.attachment.detach'),
                    fn: controller.deviceActions.detachFromVehicle,
                    permission: 'fleet-ops update device',
                    isVisible: controller.hasAttachedVehicle,
                },
                {
                    separator: true,
                    isVisible: controller.hasAttachedVehicle,
                },
                {
                    label: controller.intl.t('device.attachment.view-attached'),
                    fn: controller.viewAttachedVehicle,
                    permission: 'fleet-ops view vehicle',
                    isVisible: controller.hasAttachedVehicle,
                },
                {
                    label: controller.intl.t('device.attachment.locate-attached'),
                    fn: controller.locateAttachedVehicle,
                    permission: 'fleet-ops view vehicle',
                    isVisible: controller.hasAttachedVehicle,
                },
                ...(controller.openDeviceEvents
                    ? [
                          {
                              separator: true,
                          },
                          {
                              label: translate('fleetops-js.review-recent-events', 'Review recent events'),
                              fn: controller.openDeviceEvents,
                              permission: 'fleet-ops view device-event',
                          },
                      ]
                    : []),
            ],
            sortable: false,
            filterable: false,
            resizable: false,
            searchable: false,
        });
    }

    return columns;
}
