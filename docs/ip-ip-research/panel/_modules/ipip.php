<?php
declare(strict_types=1);
defined('SP') || exit;
$out = <<<'HTML'
<div class="ipip">
<header class="page"><div><p class="eyebrow">SETAEI / 227 · NEW PROJECT</p><h1>IP–IP.</h1><p>Banking research workspace · 30.11.2026</p></div><span class="ipip-tag">PHASE 01 / LOCAL</span></header>
<div class="ipip-metrics"><article><small>Current milestone</small><strong>01 / 04</strong><span>Iran · IRR</span></article><article><small>Verified test runs</small><strong>0</strong><span>Not yet executed</span></article><article><small>External connections</small><strong>0</strong><span>Not authorized</span></article></div>
<div class="ipip-cols"><div><section class="ipip-card"><h2>Development roadmap</h2><ol class="ipip-road"><li><b>Iran domestic research</b><span>Two fictional ledgers · IRR · offline</span><em>Kickoff</em></li><li><b>Norway domestic research</b><span>Fictional ledgers · NOK · offline</span><em>Planned</em></li><li><b>Authorization &amp; security</b><span>Written clearance before any external bank participation</span><em>Review</em></li><li><b>International research</b><span>Separate authorized scope</span><em>Locked</em></li></ol></section>
<section class="ipip-card"><h2>Phase 01 / Local topology</h2><div class="ipip-flow"><div>Fictional Bank A<small>IRR ledger</small></div><span>→</span><div>IP–IP<small>Local test model</small></div><span>→</span><div>Fictional Bank B<small>IRR ledger</small></div></div><p>Architecture only. No real transactions or bank API calls.</p></section></div>
<div><section class="ipip-card"><h2>Phase 01 checklist</h2><p>Evidence is not yet available.</p><ul class="ipip-check"><li>Define synthetic account fixtures</li><li>Review local test cases</li><li>Verify balances and duplicate prevention</li><li>Review failure and audit records</li><li>Review documented evidence</li></ul><p>Proposed review: 7 December 2026 · Admin task #25</p></section><section class="ipip-card"><h2>Authorization gate</h2><p class="ipip-notice">External bank participation remains locked pending written legal clearance and bank authorization, including for domestic testing.</p></section></div></div></div>
HTML;
return ['IP–IP', $out, ['css' => ['assets/ip-ip.css']]];
