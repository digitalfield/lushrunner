// Generate the cutout atlas from original petal, blade and leaf geometry.
const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs');
let state=915,rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
const canvas=createCanvas(1024,512),c=canvas.getContext('2d');
function leaf(x,y,r,h,a,col){
 c.save();c.translate(x,y);c.rotate(a);c.fillStyle=col;
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-r,-h*.49,-r,-h*.89,0,-h);
 c.bezierCurveTo(r,-h*.88,r,-h*.51,0,0);c.fill();c.restore()
}
const pal=['#fffadc','#ffbc48','#ff7886','#c09eff','#fffceb','#ffb68d','#ffeb75','#fcfbff'];
for(let j=0;j<8;j++){
 c.save();c.translate((j%4)*256,Math.floor(j/4)*256);
 for(let i=0;i<40;i++){
  const x=62+rand()*128,h=21+rand()*100;
  const a=c.createLinearGradient(0,250,0,250-h);a.addColorStop(0,'#114f42');a.addColorStop(1,['#95cd54','#589932','#bef066','#f6ca5d'][i%4]);
  leaf(x,255,3+rand()*6,h,rand()*1.22-.6,a)
 }
 if(j<6)for(let i=0;i<3;i++){
  let x=64+66*i+rand()*12,y=44+rand()*70;
  if(i===1)y=47;
  c.strokeStyle='#387c38';c.lineWidth=4;c.beginPath();c.moveTo(125,244);c.quadraticCurveTo(x,184,x,y);c.stroke();
  leaf(x,156,12,67,(i-1)*.76+.22,'#a7cb47');
  leaf(x,126,10,44,i%2?-.97:.94,'#88b73b');
  const size=i==1?37:24;
  c.save();c.translate(x,y);c.scale(1,.55+rand()*.48);
  for(let k=0;k<8;k++)leaf(0,3,12,size+rand()*5,k*.7854+.12,pal[j]);
  for(let k=0;k<12;k++)leaf(0,0,5,11+rand()*5,k*.524,'#f69635');
  c.fillStyle='#ffe570';c.beginPath();c.arc(0,0,7,0,7);c.fill();c.restore()
 }
 c.restore()
}
fs.writeFileSync('source/flowers.png',canvas.toBuffer('image/png'))
