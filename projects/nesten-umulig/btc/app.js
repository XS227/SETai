'use strict';
const REF='bc1q0ymzksy046tv4z88ts5nmu7s574umnwmdev3rt';
const $=id=>document.getElementById(id);
const fmt=new Intl.NumberFormat('nb-NO');
const nf=(n,d=1)=>new Intl.NumberFormat('nb-NO',{minimumFractionDigits:d,maximumFractionDigits:d}).format(n);
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let observation=null,requestError=false,displayCount=null,tween=null,raf=null,engineScale=500000,graphMode='count',loading=false,lastPaint=0;
function valid(s) {
 return s && s.schema==='setaei-btc-random-reference-v1' && s.mode==='random_160_bit_reference' &&
  s.referenceAddress===REF && s.privateKeysGenerated===false &&
  Number.isSafeInteger(s.samples) && s.samples>=0 && Array.isArray(s.histogram) &&
  s.histogram.length===161 && s.histogram.every(n=>Number.isSafeInteger(n)&&n>=0) &&
  s.histogram.reduce((a,b)=>a+b,0)===s.samples && Number.isFinite(Date.parse(s.checkpointUtc));
}
const probability=Array(161).fill(0);probability[0]=2**-160;
for(let k=0;k<160;k++)probability[k+1]=probability[k]*(160-k)/(k+1);
function compact(n){if(n>=1e12)return nf(n/1e12,1)+' bn';if(n>=1e9)return nf(n/1e9,1)+' mrd';if(n>=1e6)return nf(n/1e6,1)+' M';if(n>=1e3)return nf(n/1e3,1)+' k';return fmt.format(Math.round(n));}
function scientific(id,n,unit=''){
 const e=$(id);e.replaceChildren();
 if(!n){e.textContent='0'+unit;return;}
 if(n>=.01&&n<=100){e.textContent=nf(n,n<1?3:2)+unit;return;}
 const [m,exp]=n.toExponential(3).split('e');
 e.append(Number(m).toLocaleString('nb-NO',{minimumFractionDigits:3,maximumFractionDigits:3})+' × 10');
 const sup=document.createElement('sup');sup.textContent=String(Number(exp)).replace('-','−');e.append(sup,unit);
}
function live(s=observation){if(!s)return false;const age=Date.now()-Date.parse(s.checkpointUtc);return !requestError&&s.state==='running'&&age>=-5000&&age<25000;}
function paintCounter(n){displayCount=Math.floor(n);$('samples').textContent=fmt.format(displayCount);}
function frame(now){
 raf=null;
 if(!tween)return;
 const t=Math.max(0,Math.min(1,(now-tween.start)/tween.duration));
 if(now-lastPaint>=45||t===1){paintCounter(Math.min(tween.to,tween.from+(tween.to-tween.from)*t));lastPaint=now;}
 if(t<1)raf=requestAnimationFrame(frame);else tween=null;
}
function updateCounter(s,previous){
 if(raf)cancelAnimationFrame(raf);raf=null;tween=null;
 if(displayCount===null||!live(s)||reduced||s.samples<displayCount){paintCounter(s.samples);return;}
 const duration=previous?Math.min(5000,Math.max(500,Date.parse(s.checkpointUtc)-Date.parse(previous.checkpointUtc))):5000;
 if(s.samples>displayCount){tween={from:displayCount,to:s.samples,start:performance.now(),duration};raf=requestAnimationFrame(frame);}
}
function svgTools(svg){
 const ns='http://www.w3.org/2000/svg';svg.replaceChildren();
 return(tag,attrs,text)=>{const e=document.createElementNS(ns,tag);for(const[k,v]of Object.entries(attrs))e.setAttribute(k,v);if(text)e.textContent=text;svg.append(e);return e;};
}
function chart(s) {
 const el=svgTools($('histogram')),peak=Math.max(1,...s.histogram,...probability.map(v=>v*s.samples));
 const x=k=>50+k*5,y=n=>220-185*n/peak;
 [0,40,80,120,160].forEach(k=>{el('line',{x1:x(k),x2:x(k),y1:25,y2:220,stroke:'#343238','stroke-width':.6});el('text',{x:x(k),y:246,fill:'#aaa6a4','font-size':12,'text-anchor':'middle'},String(k));});
 for(let k=0;k<=160;k++)if(s.histogram[k])el('rect',{x:x(k)-1.8,y:y(s.histogram[k]),width:3.6,height:220-y(s.histogram[k]),fill:'#ff763d',opacity:.8});
 el('polyline',{points:probability.map((p,k)=>x(k)+','+y(p*s.samples)).join(' '),fill:'none',stroke:'#e8e1db','stroke-width':2});
 $('distribution-samples').textContent=fmt.format(s.samples)+' bekreftede prøver';
}
function timeline(s){
 const el=svgTools($('timeline')),rows=(Array.isArray(s.series)?s.series:[]).filter(r=>r&&Number.isSafeInteger(r.samples)&&r.samples>=0&&r.samples<=s.samples&&Number.isFinite(Date.parse(r.atUtc))).map(r=>({t:Date.parse(r.atUtc),v:r.samples}));
 const points=[];
 if(graphMode==='speed'){
  for(let i=1;i<rows.length;i++){const dt=(rows[i].t-rows[i-1].t)/1000,delta=rows[i].v-rows[i-1].v;if(dt>0&&dt<=30&&delta>=0)points.push({t:rows[i].t,v:delta/dt});}
 }else for(const r of rows){if(!points.length||r.t>points.at(-1).t)points.push(r);}
 $('timeline').setAttribute('aria-label',graphMode==='count'?'Bekreftede prøver gjennom tid':'Målt prøvehastighet mellom lagrede målepunkter');
 if(points.length<2){el('text',{x:500,y:125,fill:'#aaa6a4','font-size':16,'text-anchor':'middle'},'Samler flere bekreftede målepunkter …');$('plot-value').textContent=fmt.format(s.samples)+' prøver';return;}
 const minT=points[0].t,maxT=points.at(-1).t;
 const minV=graphMode==='speed'?0:points[0].v,maxV=Math.max(minV+1,...points.map(p=>p.v))*1.001;
 const x=t=>80+(t-minT)/(maxT-minT)*890,y=v=>205-(v-minV)/(maxV-minV)*175;
 for(let i=0;i<4;i++){const v=minV+(maxV-minV)*i/3;el('line',{x1:80,x2:970,y1:y(v),y2:y(v),stroke:'#343238','stroke-width':1});el('text',{x:67,y:y(v)+4,fill:'#8e8580','font-size':11,'text-anchor':'end'},compact(v));}
 const time=t=>new Intl.DateTimeFormat('nb-NO',{hour:'2-digit',minute:'2-digit'}).format(new Date(t));
 [minT,(minT+maxT)/2,maxT].forEach(t=>el('text',{x:x(t),y:237,fill:'#8e8580','font-size':11,'text-anchor':'middle'},time(t)));
 const path=points.map((p,i)=>(i?'L':'M')+x(p.t).toFixed(2)+' '+y(p.v).toFixed(2)).join(' ');
 el('path',{d:path+' L970 205 L80 205 Z',fill:'#ff763d',opacity:.07});
 el('path',{d:path,fill:'none',stroke:'#ff9358','stroke-width':2.5});
 const last=points.at(-1);el('circle',{cx:x(last.t),cy:y(last.v),r:4,fill:'#ffc69a'});
 $('plot-value').textContent=fmt.format(Math.round(last.v))+(graphMode==='count'?' prøver':' prøver / sekund');
 $('plot-window').textContent=time(minT)+'–'+time(maxT)+' · '+fmt.format(points.length)+' målepunkter';
 $('timeline-note').textContent=graphMode==='count'?'Bekreftede målinger. Vertikal akse er tilpasset målevinduet. Inntil 30 minutter beholdes.':'Endring i bekreftede prøver per sekund mellom målepunkter. Lange måleavbrudd utelates.';
}
function dial(name,value,max,display,basis,divisor=1){
 const known=Number.isFinite(value),fraction=known?Math.max(0,Math.min(1,value/max)):0,needle=$(name+'-needle');
 needle.style.transformBox='view-box';needle.style.transformOrigin='160px 155px';needle.style.transform='rotate('+(-135+fraction*270)+'deg)';
 $(name+'-progress').setAttribute('stroke-dashoffset',String(100-fraction*100));
 $(name+'-value').textContent=known?display:'—';$(name+'-basis').textContent=basis;
 $(name+'-accessible').textContent=known?display+' · '+basis:'Ingen fersk måling tilgjengelig.';
 for(let i=0;i<=6;i++)$(name+'-tick-'+i).textContent=fmt.format(Math.round(max*i/6/divisor));
}
function elapsed(seconds){
 const t=Math.max(0,Math.floor(seconds||0)),h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;
 return [h,m,s].map(v=>String(v).padStart(2,'0')).join(':');
}
function engine(s){
 const fresh=live(s),rate=fresh&&Number.isFinite(s.measuredRate)?s.measuredRate:null,best=s.samples?s.histogram.findLastIndex(n=>n>0)/160*100:null;
 if(rate!==null)engineScale=Math.max(engineScale,Math.ceil(rate/100000)*100000);
 dial('velocity',rate,engineScale,fmt.format(Math.round(rate||0)),'Skala × 1 000 · målt / sek',1000);
 dial('pace',rate===null?null:rate*60,engineScale*60,compact((rate||0)*60),'Skala × 1 000 000 · omregnet / min',1000000);
 dial('similarity',best,100,nf(best||0,1)+' %','Beste lagrede prøve · av 160 biter');
 $('engine-panel').classList.toggle('engine-active',fresh);
 $('engine-status').textContent=fresh?'BTC / MÅLING PÅGÅR':'SIST LAGREDE MÅLING';
 $('engine-elapsed').textContent=elapsed(s.activeSeconds);
 $('engine-minute').textContent=rate===null?'—':fmt.format(Math.round(rate*60))+' / min';
 $('engine-hour').textContent=rate===null?'—':compact(rate*3600)+' / time';
 $('engine-points').textContent=fmt.format(s.series?.length||0)+' punkter';
}
function status() {
 if(!observation){$('status').textContent=requestError?'MÅLING UTILGJENGELIG':'AVVENTER MÅLING';return;}
 const fresh=live();
 $('status').className='badge'+(fresh?' live':'');
 $('status').textContent=fresh?'I DRIFT':observation.state==='paused'?'PAUSET':'SIST LAGREDE MÅLING';
 $('counter-heading').textContent=fresh?'Forsøket pågår.':'Siste bekreftede resultat.';
 $('rate').textContent=fresh&&Number.isFinite(observation.measuredRate)?fmt.format(Math.round(observation.measuredRate)):'—';
 $('counter-mode').textContent=fresh&&!reduced?'Utjevnet mellom bekreftede tall':'Siste bekreftede måling';
 if(!fresh){if(raf)cancelAnimationFrame(raf);raf=null;tween=null;paintCounter(observation.samples);}
 engine(observation);
}
function render(s) {
 const previous=observation;observation=s;
 updateCounter(s,previous);$('confirmed').textContent=fmt.format(s.samples);
 $('hits').textContent=fmt.format(s.histogram[160]);
 const best=s.samples?s.histogram.findLastIndex(n=>n>0):null;
 const mean=s.samples?s.histogram.reduce((sum,n,i)=>sum+n*i,0)/s.samples:null;
 $('best').textContent=best===null?'—':best;$('mean').textContent=mean===null?'—':nf(mean,3);
 $('mean-percent').textContent=mean===null?'—':nf(mean/160*100,3)+' %';
 $('record-percent').textContent=best===null?'—':nf(best/160*100,2)+' %';
 $('mean-info').textContent=mean===null?'Ingen prøver ennå':nf(mean,3)+' av 160 like biter i snitt';
 $('record-info').textContent=best===null?'Ingen prøver ennå':best+' av 160 like biter i én prøve';
 $('mean-fill').style.width=(mean===null?0:mean/160*100)+'%';
 $('record-fill').style.width=(best===null?0:best/160*100)+'%';
 const chance=-Math.expm1(s.samples*Math.log1p(-(2**-160)));
 scientific('chance',chance);scientific('chance-percent',chance*100,' %');
 $('chance-count').textContent=fmt.format(s.samples);
 $('checkpoint').textContent='Lagret '+new Intl.DateTimeFormat('nb-NO',{dateStyle:'medium',timeStyle:'medium'}).format(new Date(s.checkpointUtc))+' · oppdateres hvert 5. sekund';
 status();chart(s);timeline(s);
}
async function load() {
 if(loading)return;loading=true;
 try {
  const r=await fetch('data/live.json',{cache:'no-store',signal:AbortSignal.timeout(6000)});
  if(!r.ok)throw Error('HTTP '+r.status);const s=await r.json();if(!valid(s))throw Error('Invalid observations');
  if(observation&&s.samples<observation.samples&&s.startedUtc===observation.startedUtc)throw Error('Regressive checkpoint');
  requestError=false;render(s);
 }catch(e){requestError=true;status();}finally{loading=false;}
}
function timeLabel(seconds){
 if(seconds<60)return nf(seconds,1)+' sek';
 if(seconds<3600)return nf(seconds/60,1)+' min';
 if(seconds<86400)return nf(seconds/3600,1)+' timer';
 if(seconds<31557600)return nf(seconds/86400,1)+' døgn';
 const years=seconds/31557600;
 return years<1e6?compact(years)+' år':years.toExponential(2).replace('e+',' × 10^')+' år';
}
function calculate(){
 const bits=Number($('space').value),n=Math.round(10**Number($('trial-count').value)),rate=10**Number($('hypo-rate').value);
 const p=-Math.expm1(n*Math.log1p(-(2**-bits)));
 $('trial-label').textContent=fmt.format(n)+' prøver';
 $('hypo-rate-label').textContent=fmt.format(Math.round(rate))+' prøver / sek';
 scientific('hypo-chance',p*100,' %');$('hypo-fill').style.width=(p*100)+'%';
 $('hypo-time').textContent=timeLabel(n/rate);$('hypo-wait').textContent=timeLabel(2**bits/rate);
}
for(const [id,mode]of[['show-count','count'],['show-speed','speed']])$(id).addEventListener('click',()=>{
 graphMode=mode;for(const [other,m]of[['show-count','count'],['show-speed','speed']]){$(other).classList.toggle('selected',m===mode);$(other).setAttribute('aria-pressed',String(m===mode));}
 if(observation)timeline(observation);
});
$('refresh').addEventListener('click',load);
for(const id of ['space','trial-count','hypo-rate'])$(id).addEventListener('input',calculate);
$('year').textContent=new Date().getFullYear();calculate();
load();setInterval(load,5000);setInterval(status,1000);
