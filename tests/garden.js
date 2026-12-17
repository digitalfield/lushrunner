
init();play();muted=true;
function advanceTime(seconds){for(let i=0;i<Math.round(seconds*50);i++){t+=.02;update(.02)}}
function travelTo(o){
 route=o;auto=roaming=true;
 for(let i=0;i<29000&&route;i++) update(.02);
 assert(!route&&!auto&&mode==='play',o.name);
}
for(let l of lakes){
 openBook();let row=$('districts').children.find(r=>r.children[3].children[0].textContent===l.name);
 row.children[3].onclick();assert(route===l);checkpoint();restore(saved('auto'));assert.equal(route,l);
 travelTo(l);assert.equal(shore,l);assert.equal(worldAt(l.b),markets[l.i].region);
 assert(![...detours,...outskirts,...stations,...keeps,...caches].some(o=>water(o.a,o.b)<1.04));
 plantOrFish();assert.equal(task.type,'fish');plantOrFish();assert(!task.reel);
 if(!l.i){advanceTime(9);assert.equal(garden.fish,0);plantOrFish()}
 advanceTime(4.5);plantOrFish();assert(task.reel);paintWorld();advanceTime(1.4);
 assert.equal(garden.fish,1+l.i);assert(!task);
}
console.log('All eight lake routes, casting, missed bites, reeling and inventory passed');
travelTo(destinations[14]);talk();assert(shop);
const cash=balance(),barsBefore=gold+garden.bars-barsUsed;
sellCatch(true);sellCatch(true);sellCatch(true);assert.equal(garden.fish,2);
sellCatch(false);sellCatch(false);sellCatch(false);assert.equal(garden.fish,0);
assert.equal(balance(),cash+4);assert.equal(gold+garden.bars-barsUsed,barsBefore+2);
for(let i=0;i<3;i++){
 buyFood(i);assert(sale);for(let n=0;n<43;n++)marketFrame(.1);
 assert.equal(garden.food,22+i);assert.equal(garden.full,[60,100,150][i]);assert.equal(foodLight().power,[.48,.72,1][i])
}
closeBook();checkpoint();restore(saved('auto'));assert.equal(garden.income,4);assert.equal(garden.bars,2);assert.equal(garden.full,150);
assert.equal(balance(),cash);assert.equal(gold+garden.bars-barsUsed,barsBefore+1);
x=79;z=55;v=yaw=0;proximity();plantOrFish();advanceTime(.92);paintWorld();assert.equal(garden.trees.length,1);advanceTime(2);
assert(garden.trees[0].growth>0&&garden.trees[0].growth<1);checkpoint();restore(saved('auto'));advanceTime(6);assert.equal(garden.trees[0].growth,1);paintWorld();
plantOrFish();assert(!task);advanceTime(20);assert(garden.badges&1);assert(garden.badges&4);assert(garden.badges&8);
const legacy=saved('auto');delete legacy.garden;restore(legacy);assert.equal(garden.trees.length,0);assert.equal(garden.fish,0);assert(balance()>=0);
console.log('Fish payouts, meal glow, tree growth, honours and legacy saves passed')
