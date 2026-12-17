
init();play();muted=true;prefs.weather=true;
const wetKind=k=>k==='rain'||k==='storm';
const schedules=new Set();
for(let n=0;n<400;n++){
 const plan=forecast(Math.imul(n,0x9e3779b1));schedules.add(plan.join(','));
 assert.equal(plan.length,26);assert.equal(plan.filter(k=>k==='storm').length,1);
 assert.equal(plan.filter(wetKind).length,3);assert(!plan.some((k,i)=>wetKind(k)&&wetKind(plan[i+1])));
 assert.equal(plan.filter(k=>k==="rain").length,2)
}
assert(schedules.size>100);
console.log('Checked spacing, variation and wet market access in 400 journeys');
villageSeed=137;resetSky({});const before=fronts.slice();
function skySeconds(sec){for(let j=0;j<Math.round(60*sec);j++)shiftSky(1/60)}
function stall(m){x=m.a;z=m.b-3;yaw=0;proximity();skySeconds(3);talk();assert.equal(shop.name,m.name)}
function drawSample(id){
 paintWorld();if(process.env.SHOTS)fs.writeFileSync(process.env.SHOTS+'/weather-'+id+'.jpg',c.toBuffer('image/jpeg',92))
}
const dryShop=markets.find(m=>!isWet(m.b)),rainShop=skyState.stops[0];
assert(!els.coatSale&&!els.hatSale&&!els.gear);
coins=7;loot.filter(a=>!a.bar).slice(0,7).forEach(a=>a.taken=true);
stall(dryShop);closeBook();stall(rainShop);buyFood(0);
for(let j=0;j<44;j++)marketFrame(.1);
closeBook();checkpoint();
const snapshot=saved('auto');
for(const [owned,hatOwned,cost] of [[false,false,0],[true,false,3],[false,true,2],[true,true,5]]){
 restore({...snapshot,spent:1+cost,skyState:{...snapshot.skyState,owned,hatOwned,coat:1,hat:1}});
 assert.equal(balance(),6);assert.equal(meals,1);assert.deepEqual(fronts,before);
 checkpoint();const clean=saved('auto');
 for(const key of ['hat','coat','owned','hatOwned'])assert(!(key in clean.skyState));
 restore(clean);assert.equal(balance(),6);assert.equal(spent,1)
}
for(let kind of ['storm','rain','mist','flurry','haze']){
 const i=fronts.indexOf(kind);z=(gates[i-1][1]+gates[i][1])*.5;x=path(z);level=tone=i;skySeconds(6);drawSample(kind)
}
for(let kind of [2,4,5]){
 const animal=animals.find(o=>o.kind===kind);mounted=animal.i;drawSample('ride'+kind);mounted=-1
}
z=rainShop.b;prefs.weather=false;skySeconds(5);assert(!isWet(z));
const legacy=saved('auto');delete legacy.skyState;restore(legacy);assert.equal(balance(),6);
prefs.weather=true;
for(let n=0;n<100;n++){
 const key=(n*77397)>>>0;
 init({routeKey:key,villageSeed:key});play();muted=true;
 assert.equal(skyState.stops.length,3);
 for(const o of skyState.stops){
  assert.equal(regionIndex(o.b),o.j);assert(isWet(o.b)&&water(o.a,o.b)>2);
  x=path(o.b);z=o.b;proximity();assert.equal(nearShop,o);
  if(n<4){
   level=o.j;x=gates[level-1][0];z=gates[level-1][1]+1;yaw=0;
   openBook();$('rainStop').onclick();
   assert.equal(route,o);assert(!roaming);
   for(let k=0;k<1000&&auto;k++)update(.025);
   assert(!route&&!auto&&nearShop===o);talk();assert(shop.branch);closeBook()
  }
 }
}
console.log('Weather, 300 trailside shops, 12 guided approaches, food and legacy refunds passed');
