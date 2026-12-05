'use strict';
// A direct uniform 160-bit sampling model. No private keys, curve operations,
// signing, wallet access, balance queries or network requests exist here.
const fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto');
const {performance}=require('node:perf_hooks');
const {ADDRESS,SCHEMA,decode,sample,validate}=require('./model.cjs');
const target=decode(ADDRESS);
const file=process.env.BTC_STATS_FILE || '/var/lib/setai-btc-statistics/live.json';
fs.mkdirSync(path.dirname(file),{recursive:true});
let state;
try { state=validate(JSON.parse(fs.readFileSync(file,'utf8'))); }
catch(e) {
  if (e.code!=='ENOENT') throw e;
  state={schema:SCHEMA,mode:'random_160_bit_reference',referenceAddress:ADDRESS,
    referenceProgramHex:target.toString('hex'),targetBits:160,privateKeysGenerated:false,
    startedUtc:new Date().toISOString(),samples:0,histogram:Array(161).fill(0),
    activeSeconds:0,series:[],ethArchive:{samples:'21603524715',state:'paused'}};
}
const baseSeconds=state.activeSeconds, boot=performance.now();
let lastSave=boot, rateAt=boot, rateSamples=state.samples, stopping=false;
const batch=Buffer.alloc(20*4096);
state.state='running';
function save(status) {
  const now=performance.now(), elapsed=(now-rateAt)/1000;
  state.activeSeconds=baseSeconds+(now-boot)/1000;
  state.measuredRate=status==='running' && elapsed>0 ? (state.samples-rateSamples)/elapsed : 0;
  state.state=status;state.checkpointUtc=new Date().toISOString();
  state.exactMatches=state.histogram[160];
  state.meanMatchedBits=state.samples ? state.histogram.reduce((sum,n,i)=>sum+n*i,0)/state.samples : null;
  state.bestMatchedBits=state.samples ? state.histogram.findLastIndex(n=>n>0) : null;
  state.series=[...(state.series||[]),{atUtc:state.checkpointUtc,samples:state.samples}].slice(-360);
  validate(state);
  const tmp=file+'.tmp',fd=fs.openSync(tmp,'w',0o644);
  try { fs.writeFileSync(fd,JSON.stringify(state)+'\n');fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
  fs.renameSync(tmp,file);
  const dir=fs.openSync(path.dirname(file),'r');try{fs.fsyncSync(dir);}finally{fs.closeSync(dir);}
  lastSave=now;rateAt=now;rateSamples=state.samples;
}
function stop() { if(stopping)return;stopping=true;save('paused');process.exit(0); }
process.on('SIGTERM',stop);process.on('SIGINT',stop);
save('running');
function loop() {
  if(stopping)return;
  if(state.samples>Number.MAX_SAFE_INTEGER-4096) { stop();return; }
  crypto.randomFillSync(batch);
  state.samples+=sample(batch,target,state.histogram);
  if(performance.now()-lastSave>=5000)save('running');
  setTimeout(loop,10);
}
loop();
