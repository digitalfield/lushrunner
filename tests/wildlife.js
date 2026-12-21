
init();play();detail=1;resize();villageSeed=47;
let counts=[],kinds=new Set;
function vshot(i,a,b,angle){
 x=a;z=b;yaw=angle;orbit=0;t=12;level=gates.findIndex(o=>o[1]>=z);tone=level;paintWorld();
}
vshot(0,path(0),0,0);vshot(1,29,25,.15);vshot(2,35,29,0);vshot(3,path(7080),7080,.36);vshot(4,path(11528),11528,-.25);vshot(5,path(16240),16240,0);
checkpoint();let seedBefore=villageSeed,orig=JSON.stringify(lifeCell(1,3,1));init();villageSeed=48;restore(saved('auto'));assert.equal(seedBefore,villageSeed);assert.equal(orig,JSON.stringify(lifeCell(1,3,1)));
for(let n=0;n<600;n++){
 z=n*32;x=path(z)+(n%2===1?67:0);cz=z-6;cx=x;C=1;S=0;t=n;
 let count=0;scatterLife((p,ty,q)=>{count++;assert(p.every(Number.isFinite)&&ty===10);kinds.add(q.o.kind);
 if(q.o.trail===1)assert(abs(cx+(p[0]-W/2)/p[2]-path(cz+p[3]))>3.5)
 });counts.push(count);
}
console.log('Save, clearance, 600 views, avg, max, cache',counts.reduce((a,b)=>a+b)/600,max(...counts),lifeCell.cache.size,kinds)
