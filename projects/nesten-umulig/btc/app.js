'use strict';
const REF='bc1q0ymzksy046tv4z88ts5nmu7s574umnwmdev3rt';
const $=id=>document.getElementById(id);
const fmt=new Intl.NumberFormat('nb-NO');
let observation=null,requestError=false;
function valid(s) {
 return s && s.schema==='setaei-btc-random-reference-v1' && s.mode==='random_160_bit_reference' &&
  s.referenceAddress===REF && s.privateKeysGenerated===false &&
  Number.isSafeInteger(s.samples) && s.samples>=0 && Array.isArray(s.histogram) &&
  s.histogram.length===161 && s.histogram.every(n=>Number.isSafeInteger(n)&&n>=0) &&
  s.histogram.reduce((a,b)=>a+b,0)===s.samples &&
  Number.isFinite(Date.parse(s.checkpointUtc));
}
const probability=Array(161).fill(0);probability[0]=2**-160;
for(let k=0;k<160;k++)probability[k+1]=probability[k]*(160-k)/(k+1);
function chart(s) {
 const ns='http://www.w3.org/2000/svg',svg=$('histogram');svg.replaceChildren();
 function el(tag,attrs,text){const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(text)e.textContent=text;svg.append(e);return e;}
 const peak=Math.max(1,...s.histogram,...probability.map(v=>v*s.samples));
 const x=k=>50+k*5, y=n=>220-185*n/peak;
 [0,40,80,120,160].forEach(k=>{el('line',{x1:x(k),x2:x(k),y1:25,y2:220,stroke:'#343238','stroke-width':.6});el('text',{x:x(k),y:246,fill:'#aaa6a4','font-size':12,'text-anchor':'middle'},String(k));});
 for(let k=0;k<=160;k++)if(s.histogram[k])el('rect',{x:x(k)-1.8,y:y(s.histogram[k]),width:3.6,height:220-y(s.histogram[k]),fill:'#ff763d',opacity:.8});
 el('polyline',{points:probability.map((p,k)=>x(k)+','+y(p*s.samples)).join(' '),fill:'none',stroke:'#e8e1db','stroke-width':2});
}
function status() {
 if(!observation){$('status').textContent=requestError?'MÅLING UTILGJENGELIG':'AVVENTER MÅLING';return;}
 const age=Date.now()-Date.parse(observation.checkpointUtc),live=!requestError&&observation.state==='running'&&age>=-5000&&age<25000;
 $('status').className='badge'+(live?' live':'');
 $('status').textContent=live?'I DRIFT':observation.state==='paused'?'PAUSET':'SIST LAGREDE MÅLING';
 $('counter-heading').textContent=live?'Forsøket pågår.':'Siste bekreftede resultat.';
 $('rate').textContent=live&&Number.isFinite(observation.measuredRate)?fmt.format(Math.round(observation.measuredRate)):'—';
}
function render(s) {
 observation=s;$('samples').textContent=fmt.format(s.samples);
 $('hits').textContent=fmt.format(s.histogram[160]);
 $('best').textContent=s.samples?s.histogram.findLastIndex(n=>n>0):'—';
 $('mean').textContent=s.samples?new Intl.NumberFormat('nb-NO',{minimumFractionDigits:3,maximumFractionDigits:3}).format(s.histogram.reduce((sum,n,i)=>sum+n*i,0)/s.samples):'—';
 const chance=-Math.expm1(s.samples*Math.log1p(-(2**-160)));
 $('chance').textContent=s.samples?chance.toExponential(3).replace('e',' × 10^'):'0';
 $('checkpoint').textContent='Lagret '+new Intl.DateTimeFormat('nb-NO',{dateStyle:'medium',timeStyle:'medium'}).format(new Date(s.checkpointUtc))+' · oppdateres hvert 5. sekund';
 status();chart(s);
}
async function load() {
 try {
  const r=await fetch('data/live.json',{cache:'no-store',signal:AbortSignal.timeout(6000)});
  if(!r.ok)throw Error('HTTP '+r.status);const s=await r.json();if(!valid(s))throw Error('Invalid observations');
  requestError=false;render(s);
 }catch(e){requestError=true;status();}
}
$('year').textContent=new Date().getFullYear();
load();setInterval(load,5000);setInterval(status,1000);
