import { districts, goods, fresh, price, travel, trade, advance } from './world.js';
const key='lushrunner-open-world-v1';
let state=fresh();
try {const saved=JSON.parse(localStorage.getItem(key));if(saved?.version===1&&districts[saved.location])state=saved;}catch{}
const el=id=>document.getElementById(id);
function button(label,fn,disabled=false){const b=document.createElement('button');b.textContent=label;b.disabled=disabled;b.onclick=fn;return b;}
function act(fn){try{const message=fn(state);el('log').textContent=message;render();}catch(e){el('log').textContent=e.message;}}
function render(){
try{localStorage.setItem(key,JSON.stringify(state));}catch{}
el('district').textContent=districts[state.location].name;
el('status').textContent='Travel costs 10 credits and one day.';
el('stats').textContent='Day '+state.day+' | Credits '+state.credits+' | Cargo '+Object.values(state.inventory).reduce((a,b)=>a+b,0)+'/30';
el('world').replaceChildren(...Object.entries(districts).map(([id,d])=>button(d.name+(id===state.location?' • Current':districts[state.location].links.includes(id)?' • 10 cr':' • Unreachable'),()=>act(s=>travel(s,id)),!districts[state.location].links.includes(id)||state.credits<10)));
el('market').replaceChildren(...goods.map(g=>{const row=document.createElement('tr');const p=price(state,g);for(const v of [g,p,state.stock[state.location][g],state.inventory[g]]){const c=document.createElement('td');c.textContent=v;row.append(c);}const c=document.createElement('td');c.append(button('Buy',()=>act(s=>trade(s,g,1)),state.credits<p||state.stock[state.location][g]===0||Object.values(state.inventory).reduce((a,b)=>a+b,0)>=30),button('Sell',()=>act(s=>trade(s,g,-1)),!state.inventory[g]));row.append(c);return row;}));
}
el('wait').onclick=()=>act(s=>{advance(s);return 'A new market day begins.';});
el('reset').onclick=()=>{if(confirm('Erase your current progress?')){state=fresh();el('log').textContent='New game started.';render();}};
render();