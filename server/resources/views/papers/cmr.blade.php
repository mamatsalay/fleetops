@php
    // Boxes are numbered and laid out the way the CMR consignment note is, on one A4 page.
    $box = fn (string $number, string $ru, string $en) => new \Illuminate\Support\HtmlString('<div class="t"><b>' . $number . '</b> ' . e($ru) . ' <i>/ ' . e($en) . '</i></div>');
    $goods = array_pad($paper['goods'], \Fleetbase\FleetOps\Support\OrderPapers::MOST_GOODS, array_fill_keys(\Fleetbase\FleetOps\Support\OrderPapers::GOODS, ''));
@endphp
<!DOCTYPE html>
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
<title>CMR {{ $paper['number'] }}</title>
<style>
    @page { margin: 9mm 10mm; }
    body { margin: 0; font-family: "DejaVu Sans", sans-serif; font-size: 8.5px; line-height: 1.2; color: #000; }
    table { width: 100%; border-collapse: collapse; table-layout: fixed; }
    td { padding: 3px 4px; border: 0.7px solid #000; vertical-align: top; }
    .t { margin-bottom: 2px; font-size: 6.2px; line-height: 1.15; }
    .t i { font-style: normal; color: #444; }
    .v { overflow: hidden; }
    .title { font-size: 13px; font-weight: bold; }
    .goods td { border-top: 0; border-bottom: 0; }
    .goods tr.head td { border-top: 0.7px solid #000; }
    .goods tr.last td { border-bottom: 0.7px solid #000; }
    .small { font-size: 6.2px; line-height: 1.25; }
    .join { margin-top: -0.7px; }
</style>
</head>
<body>
<table>
    <tr>
        <td style="width: 50%; height: 66px;">{!! $box('1', 'Отправитель (наименование, адрес, страна)', 'Sender (name, address, country)') !!}<div class="v">{!! nl2br(e($paper['sender'])) !!}</div></td>
        <td>
            <div class="title">CMR &nbsp; № {{ $paper['number'] }}</div>
            <div class="small" style="margin-top: 3px;">Международная товарно-транспортная накладная / International consignment note</div>
            <div class="small" style="margin-top: 4px;">Данная перевозка, несмотря ни на какие прочие договоры, осуществляется в соответствии с условиями Конвенции о договоре международной дорожной перевозки грузов (КДПГ).</div>
            <div class="small" style="margin-top: 2px;">This carriage is subject, notwithstanding any clause to the contrary, to the Convention on the Contract for the International Carriage of Goods by Road (CMR).</div>
        </td>
    </tr>
    <tr>
        <td style="height: 66px;">{!! $box('2', 'Получатель (наименование, адрес, страна)', 'Consignee (name, address, country)') !!}<div class="v">{!! nl2br(e($paper['consignee'])) !!}</div></td>
        <td>{!! $box('16', 'Перевозчик (наименование, адрес, страна)', 'Carrier (name, address, country)') !!}<div class="v">{!! nl2br(e($paper['carrier'])) !!}</div></td>
    </tr>
    <tr>
        <td style="height: 52px;">{!! $box('3', 'Место разгрузки груза', 'Place of delivery of the goods') !!}<div class="v">{!! nl2br(e($paper['delivery_place'])) !!}</div></td>
        <td>{!! $box('17', 'Последующие перевозчики', 'Successive carriers') !!}<div class="v">{!! nl2br(e($paper['successive_carriers'])) !!}</div></td>
    </tr>
    <tr>
        <td style="height: 56px;">{!! $box('4', 'Место и дата погрузки груза', 'Place and date of taking over the goods') !!}<div class="v">{!! nl2br(e($paper['loading_place'])) !!}@if ($paper['loading_date'])<br />{{ $paper['loading_date'] }}@endif</div></td>
        <td rowspan="2">{!! $box('18', 'Оговорки и замечания перевозчика', 'Carrier\'s reservations and observations') !!}<div class="v">{!! nl2br(e($paper['reservations'])) !!}</div></td>
    </tr>
    <tr>
        <td style="height: 52px;">{!! $box('5', 'Прилагаемые документы', 'Documents attached') !!}<div class="v">{!! nl2br(e($paper['documents'])) !!}</div></td>
    </tr>
</table>
<table class="goods join">
    <tr class="head">
        <td style="width: 15%;">{!! $box('6', 'Знаки и номера', 'Marks and numbers') !!}</td>
        <td style="width: 10%;">{!! $box('7', 'Кол-во мест', 'Number of packages') !!}</td>
        <td style="width: 13%;">{!! $box('8', 'Род упаковки', 'Method of packing') !!}</td>
        <td>{!! $box('9', 'Наименование груза', 'Nature of the goods') !!}</td>
        <td style="width: 12%;">{!! $box('10', 'Код ТН ВЭД', 'Statistical number') !!}</td>
        <td style="width: 11%;">{!! $box('11', 'Вес брутто, кг', 'Gross weight, kg') !!}</td>
        <td style="width: 9%;">{!! $box('12', 'Объём, м³', 'Volume, m³') !!}</td>
    </tr>
    @foreach ($goods as $row)
        <tr class="{{ $loop->last ? 'last' : '' }}">
            <td style="height: 17px;">{{ $row['marks'] }}</td>
            <td>{{ $row['packages'] }}</td>
            <td>{{ $row['packing'] }}</td>
            <td>{{ $row['name'] }}</td>
            <td>{{ $row['code'] }}</td>
            <td>{{ $row['weight'] }}</td>
            <td>{{ $row['volume'] }}</td>
        </tr>
    @endforeach
</table>
<table class="join">
    <tr>
        <td style="width: 50%; height: 92px;" rowspan="2">{!! $box('13', 'Указания отправителя (таможенная и прочая обработка)', 'Sender\'s instructions (customs and other formalities)') !!}<div class="v">{!! nl2br(e($paper['instructions'])) !!}</div></td>
        <td colspan="4" style="height: 40px;">{!! $box('19', 'Особые согласованные условия', 'Special agreements') !!}<div class="v">{!! nl2br(e($paper['agreements'])) !!}</div></td>
    </tr>
    <tr>
        <td style="width: 18%;">{!! $box('20', 'Подлежит оплате', 'To be paid by') !!}</td>
        <td class="small">Отправитель<br />Sender</td>
        <td class="small">Валюта<br />Currency</td>
        <td class="small">Получатель<br />Consignee</td>
    </tr>
    <tr>
        <td rowspan="2" style="height: 40px;">{!! $box('14', 'Условия оплаты перевозки', 'Instructions as to payment for carriage') !!}<div class="v">{!! nl2br(e($paper['payment'])) !!}</div></td>
        <td class="small" style="height: 22px;">Ставка / Carriage charges</td><td></td><td></td><td></td>
    </tr>
    <tr>
        <td class="small">Итого / Total</td><td></td><td></td><td></td>
    </tr>
    <tr>
        <td>{!! $box('21', 'Составлена в / дата', 'Established in / on') !!}<div class="v">{{ implode(', ', array_filter([$paper['made_in'], $paper['made_on']])) }}</div></td>
        <td colspan="4">{!! $box('15', 'Наложенный платёж', 'Cash on delivery') !!}</td>
    </tr>
</table>
<table class="join">
    <tr>
        <td style="width: 33.3%; height: 98px;">
            {!! $box('22', 'Подпись и штамп отправителя', 'Signature and stamp of the sender') !!}
            <div class="small" style="margin-top: 60px;">Прибытие под погрузку / Arrival for loading ____ ч. ____ мин.<br />Убытие / Departure ____ ч. ____ мин.</div>
        </td>
        <td style="width: 33.3%;">
            {!! $box('23', 'Подпись и штамп перевозчика', 'Signature and stamp of the carrier') !!}
        </td>
        <td>
            {!! $box('24', 'Груз получен. Подпись и штамп получателя', 'Goods received. Signature and stamp of the consignee') !!}
            <div class="small" style="margin-top: 60px;">Прибытие под разгрузку / Arrival for unloading ____ ч. ____ мин.<br />Убытие / Departure ____ ч. ____ мин.</div>
        </td>
    </tr>
    <tr>
        <td style="height: 30px;">{!! $box('25', 'Регистрационный номер: тягач', 'Registration number: truck') !!}<div class="v">{{ $paper['vehicle'] }}</div></td>
        <td>{!! $box('', 'Полуприцеп', 'Trailer') !!}<div class="v">{{ $paper['trailer'] }}</div></td>
        <td>{!! $box('26', 'Дата получения', 'Date of receipt') !!}</td>
    </tr>
</table>
</body>
</html>
