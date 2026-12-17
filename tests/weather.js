
init();play();muted=true;prefs.weather=true;
const wetKind=k=>k==='rain'||k==='storm';
const schedules=new Set();
for(let n=0;n<400;n++){
 const plan=forecast(Math.imul(n,0x9e3779b1));schedules.add(plan.join(','));
 assert.equal(plan.length,26);assert.equal(plan.filter(k=>k==='storm').length,2);
 assert.equal(plan.filter(wetKind).length,6);assert(!plan.some((k,i)=>wetKind(k)&&wetKind(plan[i+1])));
 assert(markets.filter(m=>wetKind(plan[regionIndex(m.b)])).length>=2)
}
assert(schedules.size>100);
console.log('Checked spacing, variation and wet market access in 400 journeys');
villageSeed=137;resetSky({});const before=fronts.slice();
function skySeconds(sec){for(let j=0;j<Math.round(60*sec);j++)shiftSky(1/60)}
function stall(m){x=m.a;z=m.b-3;yaw=0;proximity();skySeconds(3);talk();assert.equal(shop,m)}
function drawSample(id){
 paintWorld();if(process.env.SHOTS)fs.writeFileSync(process.env.SHOTS+'/weather-'+id+'.jpg',c.toBuffer('image/jpeg',92))
}
const dryShop=markets.find(m=>!isWet(m.b)),rainShop=markets.find(m=>isWet(m.b));
coins=7;stall(dryShop);assert($('coatSale').hidden);$('coatSale').onclick();assert.equal(balance(),7);assert(!skyState.owned);closeBook();
coins=2;stall(rainShop);assert(!$('coatSale').hidden&&$('coatSale').disabled);$('coatSale').onclick();assert(!skyState.owned);
coins=7;loot.filter(a=>!a.bar).slice(0,7).forEach(a=>a.taken=true);refreshMenu();buyFood(0);$('coatSale').onclick();assert(!skyState.owned);for(let j=0;j<44;j++)marketFrame(.1);
$('coatSale').onclick();$('coatSale').onclick();assert.equal(balance(),3);assert(skyState.owned);assert.equal(meals,1);closeBook();
for(let n=0;n<8;n++){
 skySeconds(.24);drawSample(n);
 if(n===2){assert(skyState.coat>0&&skyState.coat<1);const prev=skyState.coat;checkpoint();restore(saved('auto'));assert.equal(skyState.coat,prev);assert.deepEqual(fronts,before);assert.equal(balance(),3)}
}
assert.equal(skyState.coat,1);z=dryShop.b;skySeconds(1.1);assert(skyState.coat>0&&skyState.coat<1);skySeconds(1.6);assert.equal(skyState.coat,0);
z=rainShop.b;skySeconds(3);assert.equal(skyState.coat,1);assert.equal(balance(),3);
for(let kind of ['storm','rain','mist','flurry','haze']){
 const i=fronts.indexOf(kind);z=(gates[i-1][1]+gates[i][1])*.5;x=path(z);level=tone=i;skySeconds(6);drawSample(kind)
}
for(let kind of [2,4,5]){
 const animal=animals.find(o=>o.kind===kind);mounted=animal.i;skyState.coat=1;drawSample('ride'+kind);mounted=-1
}
z=rainShop.b;prefs.weather=false;skySeconds(5);assert.equal(skyState.coat,0);assert(!isWet(z));
const legacy=saved('auto');delete legacy.skyState;restore(legacy);assert(!skyState.owned&&!skyState.coat);
console.log('Raincoat purchase, funds, duplicate protection, reload, dressing, clearing, mounts, weather settings and legacy saves passed')

prefs.weather=true;
for(let n=0;n<100;n++){
 const key=(n*77397)>>>0;
 init({routeKey:key,villageSeed:key});play();muted=true;
 assert.equal(skyState.stops.length,6);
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
init();play();muted=true;
let stop=skyState.stops[0];x=stop.a;z=stop.b-4;proximity();skySeconds(3);talk();
coins=1;refreshMenu();$('hatSale').onclick();assert(!skyState.hatOwned);
coins=5;loot.filter(o=>!o.bar).slice(0,5).forEach(o=>o.taken=true);refreshMenu();
$('hatSale').onclick();$('hatSale').onclick();assert.equal(balance(),3);closeBook();
skySeconds(.6);assert(skyState.hat>0&&skyState.hat<1);drawSample('hat-only');
skySeconds(1);assert.equal(skyState.hat,1);assert(!skyState.coat);
talk();$('coatSale').onclick();closeBook();skySeconds(3);checkpoint();restore(saved('auto'));
assert.equal(balance(),0);assert(skyState.hatOwned&&skyState.owned);assert.equal(skyState.hat,1);
z=0;skySeconds(.9);assert(skyState.hat<1&&skyState.coat===1);skySeconds(4);
assert(!skyState.hat&&!skyState.coat);
z=stop.b;skySeconds(1);assert(!skyState.hat&&skyState.coat>0);skySeconds(4);
assert(skyState.hat===1&&skyState.coat===1);drawSample('both');
console.log('600 trailside shops, 24 guided approaches, hat purchases, persistence and layered dressing passed');

// Check the actual hood pixels. The luminous face is cream, the reverse is teal.
function hoodPixels(angle,hat){
 orbit=angle;skyState.hat=hat;
 g.save();g.clearRect(0,0,160,160);g.translate(80,320);g.scale(300,300);raincoat();g.restore();
 const data=g.getImageData(0,57,160,38).data;
 let count=0,sum=0;
 for(let j=0;j<data.length;j+=4){
  if(data[j]>245&&data[j+1]>235&&data[j+2]>180&&data[j+3]>240){
   count++;sum+=(j/4)%160-80
  }
 }
 return {count,offset:sum/max(1,count)}
}
for(let hat of [0,1]){
 for(let i=-3;i<=3;i++)assert.equal(hoodPixels(i*PI/8,hat).count,0);
 const front=hoodPixels(PI,hat);assert(front.count>1800&&abs(front.offset)<2);
 for(let sign of [-1,1]){
  const side=hoodPixels(sign*PI/2,hat);
  assert(side.count>300&&side.count<front.count*.55&&side.offset*sign<-30)
 }
}
console.log('Rear hood coverage, front opening and both profiles passed with and without hat');
