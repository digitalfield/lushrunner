const pressSpace=(repeat=false)=>window.onkeydown({code:'Space',repeat,preventDefault(){}});
const advance=n=>{for(let i=0;i<n;i++){t+=.02;update(.02)}};
init({routeKey:394,villageSeed:394});play();muted=true;
pressSpace();pressSpace(true);advance(85);
assert.equal(lift,2.55);assert(!level&&!coins&&!gold);assert.equal($('rise').textContent,'Land');
pressSpace();advance(65);assert.equal(lift,0);
roaming=true;finished=true;$('rise').onclick();advance(85);assert.equal(lift,2.55);
$('rise').onclick();advance(65);assert.equal(lift,0);assert.equal($('rise').textContent,'Fly');
mounted=25;$('rise').onclick();advance(8);assert(lift>0&&!pivot.air);advance(70);mounted=-1;
console.log('Space, repeat guard, mobile button, free roam and mounted jump passed');
for(let i=0;i<32;i++){
 init({routeKey:i,villageSeed:i});play();muted=true;
 assert.equal(trailPlan.quests.length,24);
 for(const q of trailPlan.quests)for(const o of q.nodes){
  assert.equal(worldAt(o.b),q.region);assert(water(o.a,o.b)>1.2);assert(abs(o.a-path(o.b))>5);
  x=o.a;z=o.b;proximity();
  if(q.kind===1||q.kind===3)assert(!nearShop&&!shore);
 }
}
init({routeKey:118,villageSeed:118});play();muted=true;
let first=goal(trailPlan.quests[0]);x=first.a;z=first.b-55;advance(1);
assert(!$('questHint').hidden);openBook();$('hintSwitch').onclick();closeBook();advance(1);
assert($('questHint').hidden);openBook();$('errands').children[0].onclick();advance(1);gateArrow(.02);
assert(!$('guide').hidden&&garden.pin===0&&!auto);
for(let i=0;i<24;i++){
 const q=trailPlan.quests[i];let n=stepOf(q);
 while(goal(q)&&n++<5){
  const o=goal(q);x=o.a;z=o.b;proximity();
  if(q.kind===1||q.kind===3)plantOrFish();
  if(q.kind===2&&!pivot.air){pressSpace();advance(85)}
  if(q.kind===4){held=1;nearFire=nearMusic=null;trailAction();advance(360);trailAction();advance(40)}
  if(q.kind===5){keeps[1].taken=true;takeOut(keeps[1]);advance(42);putAway();advance(40)}
  advance(1);assert.equal(stepOf(q),n,q.name);
  if(i===0&&n===1){checkpoint();restore(saved('auto'));assert.equal(garden.steps[0],1);break}
 }
 if(i===0&&n===1&&goal(q)){i=-1;continue}
 if(pivot.air){pressSpace();advance(62)}
 assert(!goal(q));advanceQuest(q)
}
assert.equal(garden.earnings,192);assert.equal(garden.bars,24);assert.equal(level,0);
checkpoint();restore(saved('auto'));assert(trailPlan.quests.every(q=>!goal(q)));
console.log('Quest sites, hints, tracking, all 24 completions, saves and one-time rewards passed');
for(let i=0;i<10;i++){
 const o=keeps.find(o=>o.kind===1+floor(i/5)&&o.variant===i%5);o.taken=true;
 pause();pageIndex=o.i;showAlbum();$(o.kind===1?'toyLabel':'charmLabel').onclick();assert.equal(mode,'play');
 advance(31);assert.equal(pivot.display.index,o.index);assert.equal(pivot.display.open,1);
 orbit=.62*i;paintWorld();$('showKeep').onclick();advance(25);assert(!pivot.display)
}
console.log('All ten toy and trinket designs, hand animations and put-away passed');
