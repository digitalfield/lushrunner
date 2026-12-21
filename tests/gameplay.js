
function take(id,c){assert(c.width>0&&c.height>0,id)}
function arrive(o){
 route=o;auto=true;let n=0;
 while(route&&n++<30000)update(.02);
 assert(!route&&!auto&&gap(o)<6&&mode==='play',o.name);
}
init();play();openBook();assert.equal($('districts').children.length,8);$('districts').children[0].children[1].onclick();assert(route);
arrive(route);console.log('Arrival:',x,z,nearShop.name,balance());paintWorld();take('arrival',c);
coins=gold=bonusCoins=0;for(const o of [...loot,...caches])o.taken=false;wallet();
talk();assert.equal(mode,'market');buyFood(2);assert(!sale);closeBook();
for(let n=0;n<9;n++){let o=loot[n];x=o.a;z=o.b;gather()}
assert.equal(coins,8);assert.equal(gold,1);const prior=brightness();
x=destinations[0].a;z=destinations[0].b;proximity();talk();assert(shop);take('wait',els.serving);
for(let i=0;i<3;i++){
 buyFood(i);assert(sale);let b=balance();buyFood(i);assert.equal(balance(),b);
 for(let j=0;j<47;j++){marketFrame(.1);if(j===13||j===20)take('meal'+i+'-'+j,els.serving)}
 assert(!sale)
}
assert.equal(meals,3);assert.equal(balance(),4);assert.equal(gold-barsUsed,0);assert.equal(brightness(),prior);
let savedgame=saved('auto');closeBook();init();restore(savedgame);assert.equal(balance(),4);assert.equal(barsUsed,1);
console.log('Transactions, original glow and autosave OK')
delete savedgame.spent;delete savedgame.barsUsed;delete savedgame.meals;restore(savedgame);assert.equal(balance(),8);assert.equal(barsUsed,0);
console.log('Legacy wallet OK')
for(let o of destinations){
 arrive(o);if(o.shop){assert.equal(nearShop.i,o.i);talk();assert.equal(shop.i,o.i);closeBook()}else{
 for(let coin of caches.slice(6*o.i,6*o.i+6)){x=coin.a;z=coin.b;proximity();assert(coin.taken)}
 }
}
assert.equal(bonusCoins,48);assert.equal(level,0);console.log('All 16 destinations reachable, 48 hillside coins, no forced gates')
checkpoint();restore(saved('auto'));assert.equal(bonusCoins,48);
init();play();auto=true;
for(let j=0;j<180000&&level<50;j++)update(.025);
console.log('Chapters',level,'Coins',coins,'Gold',gold);assert.equal(level,50);assert.equal(loot.filter(o=>!o.bonus&&!o.taken).length,0);assert(coins>=1650&&gold>=150);
let script;
window.OffscreenCanvas=class{constructor(w,h){const out=createCanvas(w,h);out.transferToImageBitmap=()=>out;return out}};
window.Worker=class{constructor(){this.handle=new Function('postMessage','let onmessage;'+script+';return onmessage')(()=>{})}postMessage(m){this.handle({data:structuredClone(m)})}};
els.surface.getContext=()=>({});window.Blob=class{constructor(src){script=src[0]}};URL.createObjectURL=()=>'demo';
init();play();startPainter();assert(painter);arrive(destinations[0]);paint();console.log('Worker rendered shop');
init();play();openBook();$('roam').onclick();assert(roaming);
x=gates[0][0];z=gates[0][1]-.1;update(.02);gateArrow(.02);assert(!level&&$('guide').hidden);checkpoint();restore(saved('auto'));assert(roaming);openBook();$('toTrail').onclick();update(.02);assert.equal(level,1);assert(!roaming);
console.log('Free roam, reload and return to story OK')
init();play();openBook();$('districts').children[7].children[1].onclick();assert(roaming);assert(auto);
for(let j=0;j<64000&&route;j++)update(.02);
assert(nearShop&&level===0&&roaming);openBook();$('toTrail').onclick();for(let j=0;j<72000&&level===0;j++)update(.02);
assert.equal(level,1);console.log('Round trip from start to snow market and first gate OK');

// Narration reveals whole words, holds the complete line and fades before advancing.
{
 const el=$('words'),line=chapters[0][0],duration=captionSpan(line);
 age=1;clock=0;queue=[line,'Next'];
 storyFooter('Move',true,.1);
 assert.equal(clock,0);
 storyFooter(line,false,.1);
 assert.equal(el.cue.count,1);
 assert.equal(el.cue.nodes[0].textContent,'My');
 storyFooter(line,false,.2);
 assert.equal(el.cue.count,2);
 clock=duration-1.8;storyFooter(line,false,0);
 assert.equal(el.cue.nodes.map(s=>s.textContent).join(''),line);
 assert(el.cue.nodes.every(s=>s.style.opacity==='1'));
 assert.equal(el.style.opacity,1);
 storyFooter(line,false,1.4);
 assert(Math.abs(el.style.opacity-.5)<1e-6);
 storyFooter(line,false,.41);
 assert.equal(el.style.opacity,0);assert.equal(queue[0],'Next');
 storyFooter(queue[0],false,.1);assert.equal(el.cue.nodes.length,1);
 console.log('Caption reveal, hold and fade passed')
}
