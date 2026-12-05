# BTC random-reference experiment

Public URL: https://setai.no/projects/nesten-umulig/btc/

Reference: bc1q0ymzksy046tv4z88ts5nmu7s574umnwmdev3rt
Decoded SegWit v0 program: 79362b408fae96ca88e75c293df3d0a7abcdcddb.

## What runs
Every sample is a fresh, directly sampled 20-byte value from Node's
crypto.randomFillSync (the operating system CSPRNG).
XOR plus popcount measures matching bits against the public witness program.
The full 161-bin histogram, total samples and checkpoint timestamps are saved.
No private keys are generated, recovered, stored or tested. There are no
curve operations, transactions, signing or external network requests.
This model measures uniform 160-bit chance, not actual Bitcoin key generation
performance or recovery of an original 256-bit secret.
Bit similarity is not progress toward a signing key.

Sampling is with replacement; uniqueness is not claimed.
Expected matching bits follow Binomial(160, 1/2), mean 80, variance 40.
P(at least one exact 160-bit match) = 1 - (1 - 2^-160)^n.
The frontend uses log1p/expm1 to avoid cancellation for tiny probabilities.
A finite run without a match does not establish impossibility.

## Persistence and status
Checkpoint every five seconds, fsync plus atomic rename. Restart validates
the schema, reference and histogram sums before continuing.
Only checkpointed samples are counted after a crash. Up to five seconds
of uncheckpointed observations can be discarded. Samples are never estimated
between checkpoints. SIGTERM saves a paused checkpoint.
The UI marks observations older than 25 seconds as last saved, not live.
The animated counter interpolates only between confirmed counts, never above
the latest checkpoint. Reduced-motion mode shows confirmed counts immediately.
Percentages describe average/best matching hash bits and modelled hit chance.
The three analogue instruments show measured speed, converted per-minute pace
and best observed bit similarity. The timeline toggles between saved sample
counts and measured differences per second. The probability calculator is a
separate thought experiment and cannot change worker settings.
A fetch failure preserves the last counts and removes live status.
The process has no network access, 12% of one CPU maximum, 96 MiB RAM,
low scheduler priority and an exclusive flock to prevent multiple writers.

## Deploy
Install model.cjs and worker.cjs in /opt/setai-btc-statistics.
Install the supplied unit as /etc/systemd/system/setai-btc-statistics.service.
Run node source/test.cjs before enabling the service.
The service writes /var/lib/setai-btc-statistics/live.json.
Publish only the page assets and a data/live.json symlink to that file.
systemctl enable --now setai-btc-statistics.service

Stop: sudo systemctl disable --now setai-btc-statistics.service
Inspect: systemctl status setai-btc-statistics.service
Verify: sum(histogram) == samples, histogram[160] == exactMatches.

## Ethereum archive
The previous setai-key-agent.service remains stopped and disabled.
Its final public count is 21,603,524,715, with zero exact matches.
It used a public-point address stream; this was not direct private-key recovery.
Its public aggregate snapshot is archived separately as eth-final.json.
No old counts are added to the BTC experiment.

## Reference
BIP173: https://github.com/bitcoin/bips/blob/master/bip-0173.mediawiki
