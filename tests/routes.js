
init();play();muted=true;let layouts=new Set();
for(let n=0;n<120;n++){
 const key=Math.imul(n+1,0x9e3779b1)>>>0;
 arrangeJourney(key);seedTrail();placeMounts([]);
 layouts.add(gates.map(o=>o[0].toFixed(2)).join(','));
 for(let [i,[a,b]] of gates.entries()){
  assert(Math.abs(path(b)-a)<.001);
  assert(loot.slice(45*i,45*i+45).filter(o=>o.bar).length===4);
  if(i)assert.notEqual(trailPlan.zones[i].event,trailPlan.zones[i-1].event)
 }
 for(let o of [...detours,...keeps,...stations,...pools,...people,...animals,...loot])assert(water(o.a,o.b)>1.04,JSON.stringify([key,o]));
 for(const lane of [true,false]){const run=loot.filter(o=>o.bonus===lane);for(let i=1;i<run.length;i++)assert(run[i].b-run[i-1].b>2.9)}
 if(n<12){
  init({villageSeed:key,routeKey:key});play();muted=true;auto=true;
  for(let j=0;j<180000&&level<50;j++)update(.025);
  assert.deepEqual([level,loot.filter(o=>!o.bonus&&!o.taken).length],[50,0],'guided run '+key)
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

for(let n=1;n<=24;n++){
 init({routeKey:n,villageSeed:n});play();muted=true;
 const kinds=new Set();
 for(const o of trailPlan.games){
  x=o.a;z=o.b;level=o.i;proximity();kinds.add(o.kind);
  if(!o.kind)gather();
  else{assert.equal(nearbyPastime(),o,JSON.stringify([n,o,nearShop]));plantOrFish()}
  assert(garden.bits[o.i]&(1<<o.j));
  if(n===1)paintWorld()
 }
 assert.equal(kinds.size,3);assert.equal(chapterCount(),50);
 const purse=balance();assert(purse>=100);checkpoint();restore(saved('auto'));
 assert.equal(chapterCount(),50);assert.equal(balance(),purse);
 for(const o of trailPlan.games)finishMarker(o);
 assert.equal(balance(),purse)
}
console.log('All three activities, saves and one-time rewards passed on 24 journeys')
