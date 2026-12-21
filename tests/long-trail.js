init({villageSeed:0,routeKey:0});play();muted=true;
assert.deepEqual([gates.length,gates.at(-1)[1],loot.length,keeps.length],[50,20040,2250,150]);
assert.equal(loot.filter(o=>o.bar).length,200);
assert.equal(names.length,51);assert.equal(chapters.length,51);assert.equal(verses.length,50);
assert.equal(trailPlan.zones.length,50);
for(const [i,gate] of gates.entries()){
 assert(gate[1]-(gates[i-1]?.[1]||0)>=216);
 assert.equal(loot.filter(o=>o.index===i&&o.bonus).length,9)
}
// This fixture comes from the original route generator with routeKey 0.
assert.deepEqual(oldBars(0),[3,3,4,4,5,7,3,7,3,7,2,2,7,4,5,3,3,7,3,3,2,2,3,7,5]);
checkpoint();const prior=saved('auto');
Object.assign(prior,{level:7,z:518,taken:Array.from({length:225},(_,j)=>j===0||j===3),keeps:[true],sounds:[1],foundMusic:[true]});
write('1',prior);restore(saved('1'));
assert.deepEqual([level,z,coins,gold,keeps[0].taken,held],[14,4144,1,1,true,1]);
checkpoint();restore(saved('auto'));assert.deepEqual([level,z,coins,gold],[14,4144,1,1]);
for(const seed of [2,5]){
 init({routeKey:seed,villageSeed:seed});play();muted=true;
 keys={KeyW:true,ShiftLeft:true};if(seed===5)mounted=25;else flightControl();
 for(let i=0;i<63000&&level<50;i++)update(.02);
 assert.equal(level,50);assert(gold>100&&coins>1300);assert.equal(lift,seed===5?0:2.55);
 keys={};if(pivot.air)flightControl();for(let i=0;i<90;i++)update(.02);assert.equal(lift,0)
}
init();play();muted=true;
for(const [region,b] of [50,7000,12000,18000].entries()){
 z=b;for(let j=0;j<3;j++){favour(region,j);if(region===3)favour(region,j)}
 assert.equal(garden.favours[region],3);favour(region,0)
}
checkpoint();restore(saved('auto'));assert.equal(garden.earnings,48);assert.equal(garden.bars,4);
console.log('Expanded journey, legacy pickups, flight, riding and village favours passed')
