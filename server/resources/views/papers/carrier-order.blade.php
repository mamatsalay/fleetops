@php
    $rows = array_filter([
        'Место погрузки'   => $paper['loading_place'],
        'Дата погрузки'    => $paper['loading_date'],
        'Место разгрузки'  => $paper['delivery_place'],
        'Срок доставки'    => $paper['delivery_date'],
        'Погранпереходы'   => $paper['borders'],
        'Груз'             => $paper['cargo'],
        'Вес брутто, кг'   => $paper['weight'],
        'Тип кузова'       => $paper['truck_body'],
        'Водитель'         => $paper['driver'],
        'Тягач'            => $paper['vehicle'],
        'Полуприцеп'       => $paper['trailer'],
        'Стоимость перевозки' => $paper['price'],
        'Порядок оплаты'   => $paper['payment_terms'],
    ], fn (string $value) => $value !== '');
@endphp
<!DOCTYPE html>
<html>
<head>
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
<title>Договор-заявка {{ $paper['number'] }}</title>
<style>
    @page { margin: 15mm 16mm; }
    body { margin: 0; font-family: "DejaVu Sans", sans-serif; font-size: 10px; line-height: 1.35; color: #000; }
    h1 { margin: 0 0 3px; font-size: 15px; text-align: center; }
    .on { margin-bottom: 12px; text-align: center; }
    table { width: 100%; border-collapse: collapse; }
    .facts td { padding: 5px 7px; border: 0.7px solid #000; vertical-align: top; }
    .facts td.k { width: 30%; font-weight: bold; }
    h2 { margin: 13px 0 4px; font-size: 11px; }
    .sides { margin-top: 14px; page-break-inside: avoid; }
    .sides td { width: 50%; padding: 6px 8px; border: 0.7px solid #000; vertical-align: top; }
    .sides b { display: block; margin-bottom: 4px; }
    .sign { padding-top: 34px !important; border-top: 0 !important; }
    .sides .who { border-bottom: 0; }
</style>
</head>
<body>
<h1>Договор-заявка на перевозку груза № {{ $paper['number'] }}</h1>
<div class="on">@if ($paper['date'])от {{ $paper['date'] }}@endif</div>
<table class="facts">
    @foreach ($rows as $name => $value)
        <tr><td class="k">{{ $name }}</td><td>{!! nl2br(e($value)) !!}</td></tr>
    @endforeach
</table>
@if ($paper['terms'] !== '')
    <h2>Условия</h2>
    <div>{!! nl2br(e($paper['terms'])) !!}</div>
@endif
<table class="sides">
    <tr>
        <td class="who"><b>Заказчик</b>{!! nl2br(e($paper['customer'])) !!}</td>
        <td class="who"><b>Перевозчик</b>{!! nl2br(e($paper['carrier'])) !!}</td>
    </tr>
    <tr>
        <td class="sign">_________________________ / ______________ /<br />М.П.</td>
        <td class="sign">_________________________ / ______________ /<br />М.П.</td>
    </tr>
</table>
</body>
</html>
