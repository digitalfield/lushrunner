init({routeKey:312,villageSeed:312});play();muted=true;
assert.equal(trailPlan.sky.length,50);
for(const [i,items] of trailPlan.sky.entries()){
 assert.equal(items.length,21);assert.equal(items.filter(o=>o.type===5).length,1);
 assert(items.every(o=>regionIndex(o.b)===i));
 assert(abs(items[10].a-path(items[10].b))>16);
 assert(abs(items[0].a-path(items[0].b)+7*trailPlan.zones[i].side)<1e-7)
}
const firstTrail=trailPlan.sky[0];
x=firstTrail[10].a;z=firstTrail[10].b;gather();assert.equal(trophies(),0);
flightControl();for(let i=0;i<80;i++)update(.02);
assert.equal(trophies(),1);assert.equal(garden.earnings,10);assert.equal(garden.bars,2);
for(let o of firstTrail){x=o.a;z=o.b;gather()}
const totals=[balance(),garden.bars,garden.skyLight];
assert(totals[0]>40&&totals[1]===8);
checkpoint();restore(saved('auto'));
for(let o of trailPlan.sky[0]){x=o.a;z=o.b;gather()}
assert.deepEqual([balance(),garden.bars,garden.skyLight],totals);
assert.equal(trophies(),1);
assert.equal(level,0);assert.equal(garden.sky[0],0x1fffff);
console.log('50 sky routes, flight-only pickups, distinct payouts and save persistence passed');
init({routeKey:312,villageSeed:312});play();muted=true;flightControl();
for(let i=0;i<78;i++)update(.02);
x=0;z=0;v=15;stride=0;pitch=0;t=1;paintWorld();
for(const angle of [0,.75,1.57,3.14]){
 orbit=angle;paintWorld();
 const sample=phase=>{
  g.fillStyle='#16304a';g.fillRect(0,0,W,H);stride=phase;runner();
  return Buffer.from(g.getImageData(0,0,W,H).data)
 };
 const still=sample(0);
 for(const phase of [1,2,4,5])assert(still.equals(sample(phase)),'Stride leaked into flight '+angle)
}
console.log('Flight pose independent of running stride at four camera angles');
const attributes={};$('full').setAttribute=(k,v)=>attributes[k]=v;
for(const state of [true,false]){
 document.fullscreenElement=state?{}:null;displayChanged();
 assert.equal(attributes['aria-pressed'],String(state));
 assert.equal($('full').title,state?'Exit fullscreen (F)':'Fullscreen (F)')
}
console.log('Fullscreen control reflects enter and exit states');
init({routeKey:712,villageSeed:712});play();muted=true;roaming=true;keys={KeyW:1,ShiftLeft:1};pivot.air=true;pivot.fly=1;lift=2.55;
for(const items of trailPlan.sky){
 x=items[0].a;z=items[0].b;yaw=atan2(items[1].a-x,items[1].b-z);v=22;
 for(let i=0;i<1400&&z<items[20].b+1;i++)update(.02)
}
assert.equal(trophies(),50);assert(garden.sky.every(m=>m===0x1fffff));
console.log('All 50 sky trails clearable at sprint speed');
