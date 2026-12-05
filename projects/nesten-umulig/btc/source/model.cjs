'use strict';
const ADDRESS = 'bc1q0ymzksy046tv4z88ts5nmu7s574umnwmdev3rt';
const SCHEMA = 'setaei-btc-random-reference-v1';
const alphabet = 'qpzry9x8gf2tvdw0s3jn54khce6mua7l';
function decode(address) {
  if (typeof address !== 'string' || address.length > 90 || (address !== address.toLowerCase() && address !== address.toUpperCase())) throw Error('Invalid Bech32 case or length');
  address = address.toLowerCase();
  const split = address.lastIndexOf('1'), hrp = address.slice(0, split);
  if (split < 1 || hrp !== 'bc') throw Error('Expected Bitcoin mainnet');
  const data = [...address.slice(split + 1)].map(c => alphabet.indexOf(c));
  if (data.length < 7 || data.some(v => v < 0)) throw Error('Invalid Bech32 characters');
  const expanded = [...hrp].map(c => c.charCodeAt(0) >> 5).concat([0], [...hrp].map(c => c.charCodeAt(0) & 31));
  let chk = 1;
  for (const n of expanded.concat(data)) {
    const top = chk >>> 25;
    chk = ((chk & 0x1ffffff) << 5) ^ n;
    [0x3b6a57b2,0x26508e6d,0x1ea119fa,0x3d4233dd,0x2a1462b3].forEach((g,i) => { if ((top >>> i) & 1) chk ^= g; });
  }
  if ((chk >>> 0) !== 1 || data[0] !== 0) throw Error('Expected checksummed SegWit v0');
  let acc = 0, bits = 0;
  const out = [];
  for (const v of data.slice(1, -6)) {
    acc = ((acc << 5) | v) & 0xfff; bits += 5;
    while (bits >= 8) { bits -= 8; out.push((acc >>> bits) & 255); }
  }
  if (bits >= 5 || ((acc << (8 - bits)) & 255) !== 0 || out.length !== 20) throw Error('Expected 20-byte P2WPKH program');
  return Buffer.from(out);
}
const popcount = Uint8Array.from({length:256}, (_, n) => { let s=0; for (;n;n>>>=1) s+=n&1; return s; });
function matchedBits(a, b) {
  if (a.length !== 20 || b.length !== 20) throw Error('Expected 160-bit inputs');
  let diff=0; for (let i=0;i<20;i++) diff+=popcount[a[i]^b[i]]; return 160-diff;
}
function sample(buffer, target, histogram) {
  if (buffer.length % 20 || target.length !== 20 || histogram.length !== 161) throw Error('Invalid sample dimensions');
  for (let offset=0;offset<buffer.length;offset+=20) {
    let diff=0; for (let i=0;i<20;i++) diff+=popcount[buffer[offset+i]^target[i]];
    histogram[160-diff]++;
  }
  return buffer.length / 20;
}
function validate(s) {
  if (!s || s.schema !== SCHEMA || s.referenceAddress !== ADDRESS || s.mode !== 'random_160_bit_reference' ||
      !Number.isSafeInteger(s.samples) || s.samples<0 ||
      !Array.isArray(s.histogram) || s.histogram.length!==161 ||
      s.histogram.some(n => !Number.isSafeInteger(n) || n<0) ||
      s.histogram.reduce((a,b)=>a+b,0)!==s.samples ||
      s.privateKeysGenerated !== false ||
      !Number.isFinite(s.activeSeconds) || s.activeSeconds < 0) throw Error('Checkpoint validation failed');
  return s;
}
module.exports = {ADDRESS, SCHEMA, decode, matchedBits, sample, validate};
