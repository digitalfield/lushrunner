
init();play();muted=true;detail=.65;resize();villageSeed=13;z=12;x=path(z);orbit=1.29;paintWorld();
const frameFile=(id,img=c)=>{if(process.env.SHOTS)fs.writeFileSync(process.env.SHOTS+'/'+id+'.jpg',img.toBuffer('image/jpeg',91))};
for(let kind of [-1,2,4,5])for(let speed of [-14,-7,-1.65,0,1.65,7,14,23]){
 const length=cycle(speed,kind);
 for(let n=0;n<=400;n++){
  let phase=n/400,q=tau*phase,foot=tread(q,speed,kind);
  assert(foot.every(Number.isFinite)&&foot[1]>=0);
  if(length&&phase<.98*min(.61,(kind<0?.91:kind===4?.94:1.22)/length))
   assert(abs(tread(q+.00001*tau,speed,kind)[0]-foot[0]+length*.00001)<1e-7)
 }
 assert.deepEqual(tread(0,speed,kind),tread(tau,speed,kind))
}
console.log('Gait cycles and planted foot displacement passed');
for(let speed of [0,1.65,7,14,-7]){
 v=speed;sprint=+(speed===14);
 for(let n=0;n<18;n++){stride=n*tau/18;paintWorldIf(n%6===0);if(n%6===0)frameFile('run'+speed+'-'+n)}
}
function paintWorldIf(all){if(all)paintWorld();else runner()}
v=sprint=0;window.onkeydown({code:"KeyJ"});for(let n=0;n<68;n++){update(1/60);paintWorldIf(n%14===0)}assert(!lift);
for(let kind of [2,4,5]){
 let animal=animals.find(o=>o.kind===kind);x=animal.a+2;z=animal.b-1;yaw=0;orbit=1.2;steed=animal;
 for(let up of [true,false]){
  ride();assert(climb);
  for(let n=0;climb&&n<145;n++){t+=1/60;update(1/60);paintWorldIf(n%12===0);if(n%24===0&&up)frameFile('mount'+kind+'-'+String(n).padStart(3,'0'))}
  assert(!climb);assert.equal(mounted,up?animal.i:-1);
  if(up)for(let i=0;i<20;i++){v=12;stride=i*tau/20;paintWorldIf(i%5===0)}
 }
}
console.log('Jump, landing, mount, ride and dismount passed for all three mount types');
els.portrait.width=640;els.portrait.height=300;
for(let who of [...people,...animals]){
 guest=who;
 for(let action of [who.action,who.other].filter(Boolean)){
  perform(action);
  for(let j=0;j<6;j++){actionTime=.55*j;t+=.55;portrait();if(who.kind===5&&j===2)frameFile('horse',els.portrait)}
 }
}
guest=null;init();play();muted=true;z=100;x=path(z);yaw=orbit=0;paintWorld();
for(let id of [-1,0,1,2]){
 nearFire=id<0?{a:x,b:z+.58}:null;nearMusic=null;held=id;trailAction();assert.equal(activity.kind,id);
 for(let n=0;n<100;n++){t+=.04;performTune(.04);paintWorldIf(n%20===0);if(n===80)frameFile('tune'+id)}
 activity.exit=true;for(let n=0;n<22&&activity;n++){performTune(.04);runner()}
 assert(!activity)
}
console.log('Character interactions, campfire and three instruments passed');
for(let f of [0,1,4,8]){drift=f;meditate(.02)}frameFile('dream',els.vision);
for(let id of [0,25]){
 beginScene(id);for(let when of [0,.5,4,8.8,9.1,12,17,18.9,21,24,27,28.95].filter(n=>n<shotTime)){
  elapsed=when;renderFilm();if([4,12,24,27].includes(when))frameFile('film'+id+'-'+when)
 }
}
console.log('Meditation and cinematic samples passed')
