init({routeKey:312,villageSeed:312});play();muted=true;
const forward=n=>{for(let j=0;j<n;j++){t+=.02;update(.02)}};
const stalls=skyState.stops.map(o=>o.name);
assert.equal(new Set(stalls).size,3);assert(!stalls.includes('Rain Shop'));
assert.deepEqual(rainStops().map(o=>o.name),stalls);
$('aerial').onclick();assert(!pivot.trick);
$('rise').onclick();forward(80);assert(!$('skyKeys').hidden);
for(let id=0;id<3;id++){
 assert.equal(pivot.choice||0,id);$('summon').onclick();forward(35);assert.equal(pivot.seat,1);
 assert.equal(mounted,-1);assert(pivot.air);assert($('skySwap').hidden);
 for(let n=0;n<3;n++){
  window.onkeydown({code:'KeyJ'});assert.equal(pivot.trick.kind,n);
  forward(30);orbit=n*1.34;paintWorld();forward(40);assert(!pivot.trick)
 }
 checkpoint();restore(saved('auto'));assert(pivot.riding);assert.equal(pivot.choice,id);
 assert.deepEqual(skyState.stops.map(o=>o.name),stalls);
 window.onkeydown({code:'KeyR'});forward(31);assert.equal(pivot.seat,0);
 $('skySwap').onclick()
}
skyTrick();forward(19);paintWorld();flightControl();forward(66);
assert(!pivot.trick&&!pivot.riding&&!pivot.air&&!lift);assert($('skyKeys').hidden);
for(let b of [6800,11350,16400]){
 init({routeKey:312,villageSeed:312});play();muted=true;z=b;x=path(z);keys={KeyW:true};forward(95);
 assert(pivot.prints?.length>=4);assert.equal(pivot.prints[0].soil,worldAt(z));
 assert(pivot.prints[0].side!==pivot.prints[1].side);paintWorld();
 const count=pivot.prints.length;flightControl();forward(85);assert.equal(pivot.prints.length,count);
 t+=22;forward(2);assert(!pivot.prints)
}
console.log('Tricks, three flying mounts, saves, varied stall names, ground tracks and expiry passed')
let script;
window.OffscreenCanvas=class{constructor(w,h){const out=createCanvas(w,h);out.transferToImageBitmap=()=>out;return out}};
window.Worker=class{constructor(){this.handle=new Function('postMessage','let onmessage;'+script+';return onmessage')(()=>{})}postMessage(m){this.handle({data:structuredClone(m)})}};
els.surface.getContext=()=>({});window.Blob=class{constructor(src){script=src[0]}};URL.createObjectURL=()=>'demo';
init();play();startPainter();assert(painter);celebrate("cup");pivot.spark.age=.35;busy=false;paint();console.log("Worker burst OK")
for(let b of [41,230,6560,11008,16800]){
 z=b;x=path(z);pivot.air=true;pivot.fly=1;lift=2.55;pivot.seat=1;pivot.riding=true;busy=false;paint()
}
console.log('Worker rendered all four worlds with a flying mount')
