init({routeKey:312,villageSeed:312});play();muted=true;
const forward=n=>{for(let j=0;j<n;j++){t+=.02;update(.02)}};
const stalls=skyState.stops.map(o=>o.name);
assert.equal(new Set(stalls).size,3);assert(!stalls.includes('Rain Shop'));
assert.deepEqual(rainStops().map(o=>o.name),stalls);
assert(!els.skyKeys&&!els.summon&&!els.aerial);
$('rise').onclick();forward(80);assert(pivot.air&&lift===2.55);
for(let code of ['KeyQ','KeyR','KeyJ']){window.onkeydown({code});window.onkeyup({code})}
assert(!pivot.riding&&!pivot.trick&&mounted===-1);
checkpoint();const legacy=saved('auto');restore({...legacy,skyRider:true,skyChoice:2});
assert(pivot.air&&!pivot.riding&&mounted===-1);
assert.deepEqual(skyState.stops.map(o=>o.name),stalls);
checkpoint();assert(!('skyRider' in saved('auto')));
flightControl();forward(66);assert(!lift&&!pivot.air);
for(let [a,b] of [[31,248],gates[0],[people[0].a,people[0].b],[path(6600),6600]]){
 x=a;z=b;level=tone=regionIndex(z);range=9;
 for(let angle of [0,.64,1.56,2.14,3.14,4.63]){orbit=angle;paintWorld()}
}
for(let b of [6800,11350,16400]){
 init({routeKey:312,villageSeed:312});play();muted=true;z=b;x=path(z);keys={KeyW:true};forward(95);
 assert(pivot.prints?.length>=4);assert.equal(pivot.prints[0].soil,worldAt(z));
 assert(pivot.prints[0].side!==pivot.prints[1].side);paintWorld();
 const count=pivot.prints.length;flightControl();forward(85);assert.equal(pivot.prints.length,count);
 t+=22;forward(2);assert(!pivot.prints)
}
console.log('Solo flight, legacy saves, camera sweeps, varied stall names, ground tracks and expiry passed')
let script;
window.OffscreenCanvas=class{constructor(w,h){const out=createCanvas(w,h);out.transferToImageBitmap=()=>out;return out}};
window.Worker=class{constructor(){this.handle=new Function('postMessage','let onmessage;'+script+';return onmessage')(()=>{})}postMessage(m){this.handle({data:structuredClone(m)})}};
els.surface.getContext=()=>({});window.Blob=class{constructor(src){script=src[0]}};URL.createObjectURL=()=>'demo';
init();play();startPainter();assert(painter);celebrate("cup");pivot.spark.age=.35;busy=false;paint();console.log("Worker burst OK")
for(let b of [41,230,6560,11008,16800]){
 z=b;x=path(z);pivot.air=true;pivot.fly=1;lift=2.55;busy=false;paint()
}
console.log('Worker rendered all four worlds in solo flight')
