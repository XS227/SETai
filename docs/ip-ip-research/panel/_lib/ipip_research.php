<?php
declare(strict_types=1);
defined('SP') || exit;
// Deterministic in-memory research fixtures only; no I/O, real identifiers or network.
function ipip_research_checks(): array {
    $a = 100000; $b = 20000; $total = $a + $b; $seen = [];
    $trial = static function(int $amount, string $id) use (&$a,&$b,&$seen): bool {
        if ($amount <= 0 || $amount > $a || isset($seen[$id])) return false;
        $a -= $amount; $b += $amount; $seen[$id] = true; return true;
    };
    $ok = $trial(10000,'LOCAL-FIXTURE-01');
    $results = ['Synthetic balance update' => $ok && $a === 90000 && $b === 30000,
        'Balance conservation' => $a + $b === $total];
    $snapshot = [$a,$b,count($seen)];
    $results['Duplicate fixture rejected'] = !$trial(10000,'LOCAL-FIXTURE-01') && [$a,$b,count($seen)] === $snapshot;
    $results['Insufficient synthetic funds rejected'] = !$trial(100000,'LOCAL-FIXTURE-02') && [$a,$b,count($seen)] === $snapshot;
    $results['Invalid amount rejected'] = !$trial(0,'LOCAL-FIXTURE-03') && [$a,$b,count($seen)] === $snapshot;
    return $results;
}
