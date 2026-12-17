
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
