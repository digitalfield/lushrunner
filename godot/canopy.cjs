// A deterministic foliage atlas. A few thousand small leaf strokes are baked once.
const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs');
let seed=457,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const out=createCanvas(2048,1536),g=out.getContext('2d');
function mark(x,y,w,h,col,a=0){g.fillStyle=col;g.beginPath();g.ellipse(x,y,w,h,a,0,Math.PI*2);g.fill()}
function stem(x,y,a,b,w,col){g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()}
function trunk(x=256,top=125){
 for(let i=0;i<14;i++)stem(x-13+i*2,736,x-3+i*.49,top,4,['#684337','#7b5140','#996648','#583b38','#bc8252'][i%5]);
 for(let i=-2;i<3;i++)stem(x,702,x+20*i,736,7,'#553731')
}
function fir(snow,w){
 trunk();
 for(let i=0;i<20;i++){
  let y=643-27*i,r=w*(1-i*.052)*(1-.23*rand());
  for(let j=0;j<14;j++){
   let x=(rand()*2-1)*r,b=y+rand()*64;if(i===19)stem(256,20,256,108,7,"#296f51");
   stem(256,y-69,256+x,b,11,'#294138');
   for(let n=0;n<30;n++){
    let t=n/30,a=256+x*t,c=(y-73)*(1-t)+b*t,l=((1-t)*27+9)*Math.min(1,(21-i)*.21+t*.75);
    let highlight=i/32+rand()*.45;
    let col=['#10343a','#15433c','#205747','#296f51','#498555','#89a950'][Math.floor(highlight*5)];
    mark(a,c,l,17,col,.42*Math.sign(x));
    for(let k=0;k<5;k++)mark(a+(rand()*2-1)*l,c+rand()*20,2+rand()*4,6+rand()*13,col,-Math.sign(x)*rand());
    if(snow){
     mark(a,c-13,l,13,'#a7cbe0');mark(a+3,c-18,l*.91,10,'#f5fffe');
    }else if(rand()<.53)mark(a,c-11,4,7,'#8eba6f',x*.009)
   }
  }
 }
}
function canopy(autumn){
 trunk();
 const pal=autumn?['#844049','#b04a3d','#cb5939','#e77b39','#ffac47','#ffda79']:['#143a40','#204e42','#28624a','#3b8350','#79a83f','#bcca50'];
 for(let i=0;i<43;i++){
  let h=544-i*10,a=250+(rand()*2-1)*156*Math.sin((i+4)*.064);
  stem(256,h+145,a,h,9,'#594539');
  for(let j=0;j<140;j++){
   let u=rand()*6.28,r=Math.sqrt(rand()),x=a+Math.sin(u)*r*69,y=h+Math.cos(u)*r*89;
   const col=pal[Math.max(0,Math.min(5,Math.floor(1.9+rand()*2.4+(h-y)/43+(245-x)/144-i*.012)))];
   mark(x,y,12,15,col,u);
   for(let k=0;k<4;k++)mark(x+rand()*32-16,y+rand()*34-17,3,6,col,u+k)
  }
 }
}
for(let id=0;id<8;id++){
 g.save();g.translate(id%4*512,Math.floor(id/4)*768);
 g.beginPath();g.rect(5,6,502,749);g.clip();
 if(id<2||id==4||id==5)fir(id>=4,id%2?134:205);
 else if(id<4)canopy(id===3);
 else if(id===6){
  for(let i=0;i<19;i++){
   let x=251+Math.cos(i*1.9)*180,y=166+Math.sin(i*1.9)*107;
   for(let j=0;j<21;j++){
    let t=j/20;
    stem(240+t*(x-240),166+(y-166)*t-82*Math.sin(t*3.14),240+t*(x-240)+Math.sign(x-240)*44,168+(y-166)*t-82*Math.sin(t*3.14)+rand()*71,12,['#15554a','#39834d','#8fa649'][i%3])
   }
  }
  for(let i=0;i<53;i++){let x=258+Math.cos(i*.072)*30;mark(x,729-i*10.5,21-i*.16,13,'#774136');mark(x+5,724-i*10.5,13-i*.14,6,'#c08148')}
 }else{
  for(let i=0;i<15;i++){
   let x=i*5,ink=['#25554a','#438461','#628e5a','#a7b762'][Math.floor(i/4)];
   stem(220+x,728,220+x,152,16,ink);
   for(let j of [-1,1]){let a=220+x+j*118,b=462+j*55;stem(221+x,b+74,a,b,15,ink);stem(a,b,a,b-138,15,ink)}
  }
  for(let j of [-1,1])for(let k=0;k<12;k++)mark(255+j*118+rand()*49-25,308+j*55+rand()*19,8,16,'#fa7568',rand())
 }
 g.restore()
}
fs.writeFileSync('source/trees.png',out.toBuffer('image/png'))
