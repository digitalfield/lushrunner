init({routeKey:732,villageSeed:732});play();muted=true;detail=1;resize();
for(const kind of [-1,2,4,5]){
 mounted=animals.findIndex(p=>p.kind===kind);
 if(mounted>=0){x=animals[mounted].a;z=animals[mounted].b}
 v=8;t=2.1;stride=1.8;pitch=0;orbit=0;paintWorld();
 let first,previous;
 for(let n=0;n<=72;n++){
  orbit=n*tau/72;g.fillStyle='#2b5654';g.fillRect(0,0,W,H);runner();
  if(n%9===0&&process.env.SHOTS)fs.writeFileSync(process.env.SHOTS+'/angle'+kind+'-'+String(n).padStart(2,'0')+'.png',c.toBuffer('image/png'));
  const pixels=g.getImageData(Math.floor(W/2)-130,Math.floor(H/2)-165,260,340).data;
  let visible=0,bright=0;
  for(let j=0;j<pixels.length;j+=4){
   if(pixels[j]>125)visible++;
   if(pixels[j]>240&&pixels[j+1]>223)bright++
  }
  assert(bright>60,'Traveller missing at angle '+n*5);
  if(previous)assert(Math.abs(visible-previous)<previous*.34,'Abrupt silhouette change at '+n*5);
  if(!n)first=visible;
  if(n===72)assert(Math.abs(first-visible)<first*.015,'Orbit seam');
  previous=visible;
 }
 console.log('360 degree orbit passed for kind',kind)
}

// Positive yaw looks right. Preserve the existing touch drag direction.
init();play();muted=true;prefs.look=true;prefs.calm=false;
for(const direction of [-1,1]){
 resetView();
 const mouse={pointerType:'mouse',pointerId:1,buttons:0,clientX:500,clientY:260,movementX:direction*24,movementY:0};
 c.onpointermove(mouse);
 assert.equal(Math.sign(orbit),direction);assert.equal(pitch,0);
 resetView();
 c.onpointermove({...mouse,clientX:direction<0?0:innerWidth-1,movementX:0});
 update(.02);assert.equal(Math.sign(orbit),direction);
 for(const pointerType of ['mouse','touch']){
  resetView();prefs.look=false;
  const start={...mouse,pointerType,clientX:innerWidth*.7,buttons:1};
  c.onpointerdown(start);
  c.onpointermove({...start,clientX:start.clientX+direction*24,clientY:270});
  assert.equal(Math.sign(orbit),pointerType==='mouse'?direction:-direction);
  assert(pitch>0);c.onlostpointercapture(start)
 }
 prefs.look=true
}
console.log('Free mouse, edge turning, drag-only mode, vertical input and touch passed')
