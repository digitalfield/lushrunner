uniform float wind=0.0;
uniform float salt=0.0;
uniform float rain=0.0;
uniform float haze=0.0;
uniform vec2 focus;
uniform sampler2D trail:filter_linear,repeat_disable;
float path_at(float z){
 return textureLod(trail,vec2((z+.5)/2506.,.5),0.).r;
}
float water_at(vec2 p){
 float z=p.y;
 vec2 b=z<700.?(z<300.?vec2(-32,111):vec2(32,500)):z<1380.?(z<1100.?vec2(-35,960):vec2(33,1243)):z<1970.?(z<1700.?vec2(34,1562):vec2(34,1821)):z<2300.?vec2(-33,2124):vec2(34,2442);
 vec2 q=p-b;
 return dot(q*q,vec2(.010416667,.02040816));
}
float height_at(vec2 p){
 float x=p.x,z=p.y;
 float h=1.55*sin(x*.092+1.1*sin(z*.058))+.86*sin(z*.115+x*.067)+.34*cos(x*.24-z*.13)+.13*sin(x*.42+z*.28);
 return mix(-.32,h,smoothstep(1.12,2.8,water_at(p)));
}
float hash(vec2 p){
 vec3 b=fract(p.xyx*vec3(.1031,.103,.0973));b+=dot(b,b.yzx+33.33);return fract((b.x+b.y)*b.z);
}
float noise2(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
vec3 fog_color(float z){
 vec3 col=mix(vec3(.815,.901,.936),vec3(.65,.855,.818),smoothstep(755.,805.,z));
 col=mix(col,vec3(1.,.72,.46),smoothstep(1330.,1380.,z));
 return mix(col,vec3(.81,.9,1.),smoothstep(1905.,1955.,z));
}
vec3 mist(vec3 c,float d,float z){
 return mix(c,fog_color(z),smoothstep(4.,96.-haze*29.,d)*.94);
}
uniform bool lean_view=false;
