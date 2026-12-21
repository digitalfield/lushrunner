init({routeKey:732});play();muted=true;
function press(text){
 const b=$('roomActions').children.find(el=>el.textContent===text);
 assert(b&&!b.disabled,text);b.onclick()
}
const tapPane=n=>$('roomBoard').children[n].onclick();
for(const venue of taverns){
 openBook();
 const row=$('districts').children.find(el=>el.children[4].children[0].textContent===venue.name);
 row.children[4].onclick();checkpoint();restore(saved('auto'));assert.strictEqual(route,venue);
 for(let n=0;route&&n<30000;n++)update(.02);
 assert.strictEqual(nearShop,venue);talk();assert.strictEqual(shop,venue);
 assert($('trade').hidden);assert(!$('byFire').hidden);closeBook()
}
init({routeKey:732});play();muted=true;
for(const o of loot.slice(0,9)){x=o.a;z=o.b;gather()}
x=taverns[0].a;z=taverns[0].b;proximity();talk();
for(let i=0;i<3;i++){
 const start=balance();buyFood(i);buyFood(i);assert(sale);assert.equal(balance(),start-[1,3,0][i]);
 assert.equal(saved('auto').garden.food,0);
 for(let frame=0;frame<43;frame++)marketFrame(.1);
 assert(!sale);assert.equal(meals,0);assert(!garden.food)
}
assert.equal(barsUsed,1);buyFood(2);assert(!sale);
porch();order(true);hearth.clock=.65;press('Cut');assert.equal(hearth.errors,1);assert.equal(hearth.stack.length,0);
hearth.clock=0;press('Cut');press('Undo');assert.equal(hearth.stack.length,0);
for(const step of ['Cut','Sand','Fit','Polish'])press(step);
press('Show '+shop.chef);assert.equal(garden.trust[0],0);
press('Swap');tapPane(0);tapPane(3);press('Undo');
for(let i=0;i<4;i++){
 let target=hearth.pieces[i],j=hearth.tiles.findIndex(o=>o.mark===target.mark);
 if(j!==i){press('Swap');tapPane(i);tapPane(j)}
 for(let n=0;n<4&&hearth.tiles[i].angle!==target.angle;n++)tapPane(i);
}
const start=balance();press('Show '+shop.chef);assert.equal(garden.trust[0],1);assert.equal(balance(),start+3);
finishRoom('duplicate',4);assert.equal(balance(),start+3);assert.equal(garden.income,0);
for(let n=0;n<24;n++){
 porch();cave(n%3);const h=hearth;
 const paths=[[20]],seen=new Set([20]);
 while(paths[0].at(-1)!==4){
  const a=paths.shift(),i=a.at(-1);
  h.cells.forEach((v,j)=>{
   if(v==='▴'||seen.has(j)||abs(floor(i/5)-floor(j/5))+abs(i%5-j%5)!==1)return;
   paths.push([...a,j]);seen.add(j)
  })
 }
 assert(paths[0].length<=9);tapPane(paths[0][1]);press('Undo step');assert.equal(h.at,20);
 for(const j of paths[0].slice(1))tapPane(j);
 assert.equal(hearth.kind,'done');assert(h.stars<=3)
}
const purse=balance();porch();cave(2);porch();assert.equal(balance(),purse);
restore(saved('auto'));assert.equal(balance(),purse);assert.equal(garden.walks,24);assert.equal(garden.trust[0],1);
console.log('Eight guided bar routes, drinks, trust, rhythm, puzzles, retreat and saves passed')
