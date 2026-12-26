globalThis.location={protocol:"file:"};
const assert=require('assert'),fs=require('fs'),html=fs.readFileSync('index.html','utf8'),els={},window=globalThis;
let innerWidth=960,innerHeight=540,devicePixelRatio=1,matchMedia=()=>({matches:false}),requestAnimationFrame=()=>{},calls=0;
const {createCanvas}=require('@napi-rs/canvas');
const node=()=>({children:[],style:{setProperty(){}},replaceChildren(){this.children=[]},append(n){this.children.push(n)},setAttribute(){},setPointerCapture(){}});
const canvas=()=>Object.assign(createCanvas(1,1),node());
for(let [,tag,id] of html.matchAll(/<(\w+)[^<>]*?id="(\w+)"/g))els[id]=tag==='canvas'?canvas():node();
els.depth.type=els.voices.type=els.adaptive.type=els.fps.type=els.calm.type=els.weather.type='checkbox';
const document={head:node(),getElementById:id=>els[id],createElement:(tag)=>tag==='canvas'?canvas():node()},data={},localStorage={getItem:k=>data[k]||null,setItem:(k,v)=>data[k]=v};
els.serving.width=800;els.serving.height=320;els.cine.getContext=()=>null;
eval(html.split('<script>')[1].split('</script>')[0]+fs.readFileSync('tests/'+process.argv[2]+'.js','utf8'))
