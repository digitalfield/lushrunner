
init();play();muted=true;let layouts=new Set();
for(let n=0;n<120;n++){
 const key=Math.imul(n+1,0x9e3779b1)>>>0;
 arrangeJourney(key);seedTrail();placeMounts([]);
 layouts.add(gates.map(o=>o[0].toFixed(2)).join(','));
 for(let [i,[a,b]] of gates.entries()){
  assert(Math.abs(path(b)-a)<.001);
  assert(loot.slice(9*i,9*i+9).filter(o=>o.bar).length===1);
  if(i)assert.notEqual(trailPlan.zones[i].event,trailPlan.zones[i-1].event)
 }
 for(let o of [...detours,...keeps,...stations,...pools,...people,...animals,...loot])assert(water(o.a,o.b)>1.04,JSON.stringify([key,o]));
 for(let i=1;i<loot.length;i++)assert(loot[i].b-loot[i-1].b>2.9);
 if(n<12){
  init({villageSeed:key,routeKey:key});play();muted=true;auto=true;
  for(let j=0;j<35000&&level<25;j++)update(.025);
  assert.deepEqual([level,coins,gold],[25,200,25],'guided run '+key)
 }
}
assert.equal(layouts.size,120);
console.log('120 distinct trails checked and 12 guided runs completed');

init({routeKey:738,villageSeed:738});play();muted=true;detail=.6;resize();
const fingerprint=()=>JSON.stringify([gates,groves,keeps.map(o=>[o.a,o.b]),stations.map(o=>[o.a,o.b,o.kind]),loot.map(o=>[o.a,o.b,o.bar]),animals.map(o=>[o.homeX,o.homeZ])]);
let sig=fingerprint();checkpoint();let storedRoute=saved('auto');init();assert.notEqual(sig,fingerprint());restore(storedRoute);assert.equal(sig,fingerprint());delete storedRoute.routeKey;restore(storedRoute);assert.deepEqual(gates,originalRoute[0]);assert.equal(trailPlan.key,null);
for(let key of ['KeyA','KeyD']){
 init();play();muted=true;keys[key]=1;
 for(let n=0;n<180;n++){update(1/60);orbit=n*tau/180;if(n%15===0)paintWorld()}
 assert(x===0&&z===0&&pivot.weight>.99);keys[key]=0;
 for(let i=0;i<60;i++)update(1/60);
 assert(pivot.weight<.001)
}
console.log('Saved trails, legacy routes and stationary pivots passed');
