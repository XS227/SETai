<?php
declare(strict_types=1);
defined('SP') || exit;
// Fixed fictional fixtures only. No network, real identifiers, external credentials or persistent balances.
function ipip_local_profiles(): array {
    return [
        'IRR' => ['label'=>'Local IRR fixture', 'opening_a'=>100000, 'opening_b'=>20000, 'amount'=>10000],
        'NOK' => ['label'=>'Local NOK fixture (minor units)', 'opening_a'=>250000, 'opening_b'=>40000, 'amount'=>12500],
    ];
}
function ipip_fixture_report(array $profile): array {
    $a = $profile['opening_a']; $b = $profile['opening_b'];
    $opening = [$a,$b]; $amount = $profile['amount']; $total = $a+$b; $seen = [];
    $trial = static function(int $value, string $id) use (&$a,&$b,&$seen): bool {
        if ($value <= 0 || $value > $a || isset($seen[$id])) return false;
        $a -= $value; $b += $value; $seen[$id] = true; return true;
    };
    $ok = $trial($amount,'LOCAL-FIXTURE-01');
    $results = ['Synthetic balance update' => $ok && $a === $opening[0]-$amount && $b === $opening[1]+$amount,
        'Balance conservation' => $a+$b === $total];
    $snapshot = [$a,$b,count($seen)];
    $results['Duplicate fixture rejected'] = !$trial($amount,'LOCAL-FIXTURE-01') && [$a,$b,count($seen)] === $snapshot;
    $results['Insufficient synthetic funds rejected'] = !$trial($a+1,'LOCAL-FIXTURE-02') && [$a,$b,count($seen)] === $snapshot;
    $results['Invalid amount rejected'] = !$trial(0,'LOCAL-FIXTURE-03') && [$a,$b,count($seen)] === $snapshot;
    return ['checks'=>$results,'opening'=>$opening,'closing'=>[$a,$b],'amount'=>$amount];
}
function ipip_research_checks(): array {
    return ipip_fixture_report(ipip_local_profiles()['IRR'])['checks'];
}
