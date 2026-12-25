<?php

namespace Fleetbase\FleetOps\Support\OrderConfig\Templates;

/**
 * International road freight for a forwarder: a load is taken on, given to a hired carrier, loaded,
 * driven over any number of borders and unloaded. Border, customs and release can come round again,
 * as a truck from Tashkent to Moscow passes two borders, and a load that never leaves the country
 * goes straight from "in transit" to "unloading".
 *
 * Moves are not strict: drivers forget to press a step, and a dispatcher then sets the right one.
 *
 * The labels are the company's own data, shown to its dispatchers, drivers and customers as they
 * are, so they are written in Russian. Change any of it on the company's copy.
 */
class FreightTemplate extends Template
{
    protected string $key         = 'freight';
    protected string $name        = 'Грузоперевозка';
    protected string $description = 'Международная перевозка наёмным транспортом: погрузка, границы, таможня, разгрузка.';

    public function attributes(): array
    {
        $tellCustomer = [['action' => 'notify_customer']];

        return [
            'description'  => $this->description,
            // Not a system config: the company may rename, add and remove steps.
            'core_service' => 0,
            'tags'         => ['freight', 'international'],
            'entities'     => [],
            'meta'         => [],
            'flow'         => [
                'created'    => static::activity('created', 'Заявка принята', 'Груз принят в работу, перевозчик ещё не назначен.', ['dispatched']),
                'dispatched' => static::activity('dispatched', 'Перевозчик назначен', 'Водитель и машина назначены на груз.', ['started']),
                'started'    => static::activity('started', 'Едет на погрузку', 'Водитель едет к месту погрузки.', ['loading']),
                'loading'    => static::activity('loading', 'На погрузке', 'Машина на месте погрузки.', ['in_transit', 'customs']),
                'in_transit' => static::activity('in_transit', 'В пути', 'Груз в пути.', ['at_border', 'customs', 'unloading'], false, $tellCustomer),
                'at_border'  => static::activity('at_border', 'На границе', 'Машина на пограничном переходе.', ['customs', 'in_transit'], false, $tellCustomer),
                'customs'    => static::activity('customs', 'На таможне', 'Груз проходит таможенное оформление.', ['released'], false, $tellCustomer),
                'released'   => static::activity('released', 'Выпущен таможней', 'Таможенное оформление завершено.', ['in_transit', 'at_border', 'unloading'], false, $tellCustomer),
                'unloading'  => static::activity('unloading', 'На разгрузке', 'Машина на месте разгрузки.', ['completed']),
                'completed'  => static::activity('completed', 'Доставлен', 'Груз сдан получателю.', [], true, $tellCustomer),
            ],
        ];
    }

    public function customFields(): array
    {
        return [
            static::textField('truck_body', 'Тип кузова', 'Например: тент, рефрижератор, контейнеровоз.', 0),
            static::textField('border_crossing', 'Погранпереходы', 'Через какие пограничные переходы идёт груз.', 1),
            static::textField('cmr_number', 'Номер CMR', 'Номер международной накладной.', 2),
            static::textField('customs_declaration', 'Номер таможенной декларации', 'Номер экспортной, импортной или транзитной декларации.', 3),
        ];
    }

    /** An optional text field, filled in when the order is made or later. */
    protected static function textField(string $name, string $label, string $help, int $order): array
    {
        return [
            'name'             => $name,
            'label'            => $label,
            'type'             => 'input',
            'component'        => 'input',
            'required'         => false,
            'editable'         => true,
            'validation_rules' => ['nullable', 'string', 'max:255'],
            'help_text'        => $help,
            'order'            => $order,
        ];
    }
}
