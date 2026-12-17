shader_type spatial;
render_mode unshaded,cull_disabled;
#include "world.gdshaderinc"
uniform int layer;
uniform sampler2D trees:source_color,filter_linear_mipmap,repeat_disable;
uniform float radius;
uniform sampler2D flowers:source_color,filter_linear_mipmap,repeat_disable;
varying vec3 paint;
varying float world_z;
varying vec2 lookup;
varying float lighting;
void vertex(){
 vec4 r=layer==4?INSTANCE_CUSTOM:vec4(UV2,COLOR.rg);
 vec2 cell=vec2(r.xy)*radius*2.+vec2(salt*.21,salt*.74);
 vec2 p=focus+mod(cell-focus+radius,radius*2.)-radius;
 float d=length(p-focus);
 // Cull by the projected horizontal span before terrain sampling or wind.
 vec2 eye_delta=p-CAMERA_POSITION_WORLD.xz*vec2(1.,-1.);
 vec2 right2=INV_VIEW_MATRIX[0].xz*vec2(1.,-1.);
 float depth=dot(eye_delta,vec2(-right2.y,right2.x));
 float margin=layer<2?.95:(layer==4?17.:6.);
 bool visible_patch=depth > -margin && abs(dot(eye_delta,right2)) < max(0.,depth)/PROJECTION_MATRIX[0][0]+margin;
 if(visible_patch && d<radius){
 float road=abs(p.x-path_at(p.y));
 float size_fade=1.-smoothstep(.76,1.,d/radius);
 float snow=smoothstep(1920.,1940.,p.y);
 float sand=smoothstep(1345.,1365.,p.y)*(1.-snow);
 float jungle=smoothstep(765.,800.,p.y)*(1.-sand)*(1.-snow);
 vec3 local=VERTEX;
 float h=height_at(p);
 world_z=p.y;
 vec2 from_eye=p-CAMERA_POSITION_WORLD.xz*vec2(1,-1);
 bool hidden=water_at(p)<1.22||size_fade<.002;
 if(layer==4){
  float ledge=smoothstep(8.,15.,road);
  float scale=(.14+r.w*.43+ledge*r.z*r.z*(1.55+sand*6.))*size_fade;
  if(road<2.1||r.z<.37)hidden=true;
  local*=scale*vec3(1.9,.48+ledge*(.69+2.2*sand),1.4);
  local.x+=local.y*.21;
  local.y+=sin(local.x*2.)*.12;
  paint=mix(vec3(.21,.31,.365),vec3(.54,.62,.56),r.w);
  paint=mix(paint,vec3(.88,.417,.238),sand);
  paint=mix(paint,vec3(.73,.88,.992),snow*smoothstep(-.31,.12,NORMAL.y));
  lighting=.6+.46*max(dot(NORMAL,normalize(vec3(.43,1.,-.68))),0.);
 }else if(layer<2){
  float flower=layer==1?0.:step(r.z,.45+.32*sin(.64*p.x+.54*p.y+1.3*sin(.52*p.y)));
  float variant=flower>.5?floor(r.w*5.999):6.+step(.5,r.w);
  lookup=vec2(mod(variant,4.),floor(variant/4.))*.25*vec2(1.,2.)+UV*vec2(.25,.5);
  float size=(.39+.39*r.w+.1*flower)*size_fade*smoothstep(.64,1.83,road)*smoothstep(1.8,3.8,length(from_eye));
  size*=1.-sand*.45-snow*.47;
  if(size<.06||r.z<.64*sand+.59*snow)hidden=true;
  local=vec3((INV_VIEW_MATRIX[0].xyz*(VERTEX.x+.136*sin(wind*1.46+p.y*.9+3.*r.z)*(1.-UV.y))+vec3(0.,VERTEX.y+.44,0.))*size);
  paint=mix(mix(vec3(.93,1.,.93),vec3(.78,.98,.79),jungle),vec3(1.15,.74,.45),sand);
  paint=mix(paint,vec3(.85,.97,1.24),snow);
  lighting=.74+.11*sin(2.1*p.x+p.y)+.37*(1.-UV.y);
 }else{
  float variant=r.z<.68?floor(r.w*2.):2.+step(.975,r.z);
  if(jungle>.5)variant=floor(r.w*2.);
  if(snow>.5)variant=4.+step(.62,r.w);
  if(sand>.5)variant=6.+step(.44,r.w);
  if(road<7.3||r.w<.52*sand)hidden=true;
  if(r.w<.28-.27*jungle-.17*snow)hidden=true;
  float size=(5.2+r.z*r.z*4.7+jungle*3.8)*size_fade;
  if(variant==7.)size*=.42;
  lookup=(vec2(mod(variant,4.),floor(variant/4.))+UV)*vec2(.25,.5);
  if(layer==3){
   local=vec3(VERTEX.x*size*.53,0.,VERTEX.y*size*.43);
   h=height_at(p+local.xz*vec2(1.,-1.))+.047;
  }else{
   vec3 right=INV_VIEW_MATRIX[0].xyz;
   local=right*(VERTEX.x*.66+.007*sin(wind*1.3+r.w*30.)*pow(1.-UV.y,2.))*size+vec3(0.,VERTEX.y+.428,0.)*size;
  }
  paint=mix(vec3(.82,.95,.94),vec3(1.19,1.08,.83),r.w);
  if(snow>.5)paint=vec3(.94,1.,1.05);
  lighting=.79+.41*(1.-UV.y);
 }
 VERTEX=hidden?CAMERA_POSITION_WORLD:vec3(p.x,h,-p.y)+local;
 }else{
  VERTEX=CAMERA_POSITION_WORLD;
 }
}
void fragment(){
 vec3 c=paint;
 if(layer==4){
  c*=.86+.23*noise2((INV_VIEW_MATRIX*vec4(VERTEX,1.)).xz*3.);
 }else if(layer==3){
  float r=length(UV-.5);
  if(r>.49||r>hash(floor(FRAGCOORD.xy))*.43)discard;
  c=vec3(.052,.18,.16);
 }else{
  vec4 f;
  if(layer<2)f=texture(flowers,lookup);else f=texture(trees,lookup);
  if(f.a<.44)discard;
  if(layer==2 && -VERTEX.z<1.05 && -VERTEX.z<.18+.87*fract(52.982*fract(dot(floor(FRAGCOORD.xy),vec2(.06711,.00584)))))discard;
  c*=f.rgb;
  float temperate=1.-smoothstep(1320.,1360.,world_z);
  if(layer==2)c=mix(c,c*vec3(.72,.94,.93)+vec3(.015,.086,.117),temperate);
  else c=mix(c,c*vec3(.72,.92,.93)+vec3(.055,.097,.152),temperate*(1.-smoothstep(.42,.86,c.r)));
 }
 ALBEDO=mist(c*lighting,length(VERTEX),world_z);
}
