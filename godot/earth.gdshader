shader_type spatial;
render_mode ambient_light_disabled,specular_disabled,cull_disabled;
#include "world.gdshaderinc"
varying vec2 world;
varying float incline;
void vertex(){
 world=(MODEL_MATRIX*vec4(VERTEX,1.)).xz*vec2(1,-1);
 VERTEX.y=height_at(world);
 incline=clamp(.65+.14*VERTEX.y+.56*(height_at(world-vec2(.7,.35))-VERTEX.y),.15,1.);
}
void fragment(){
 vec2 p=world;
 float d=length(VERTEX);
 float n=noise2(p*.38)*.26+.115;
 if(!lean_view)n+=noise2(p*1.7)*.11+noise2(p*5.)*.12-.115;
 float grain=(hash(floor(p*48.))-.5)*(1.-smoothstep(4.,20.,d));
 float value=clamp(incline*.76+n-.22,0.,1.);
 float z=p.y;
 float ice=smoothstep(1920.,1940.,z),sand=smoothstep(1345.,1365.,z)*(1.-ice);
 vec3 meadow=mix(vec3(.04,.288,.316),vec3(.53,.855,.48),value);
 meadow=mix(meadow,mix(vec3(.018,.183,.218),vec3(.39,.72,.355),value),smoothstep(770.,790.,z));
 vec3 earth=mix(meadow,mix(vec3(.68,.298,.188),vec3(1.,.768,.384),value),sand);
 earth=mix(earth,mix(vec3(.4,.57,.82),vec3(1.,.995,.98),value),ice);
 vec3 path=mix(vec3(.96,.794,.594),vec3(.57,.729,.88),ice);
 float edge=abs(p.x-path_at(z))+.91*n;
 float road=(1.-smoothstep(1.22,2.7,edge))*(.88+.06*cos(edge*5.));
 earth=mix(earth,path*(.82+.24*value),road);
 earth+=.056*grain;
 earth+=sand*.036*sin(12.*p.y+4.*sin(p.x*.62+p.y));
 earth+=ice*.047*cos(p.x*1.3+sin(p.y*.41));
 float sunlit=lean_view?.53:noise2(p*.093+wind*.006);
 earth*=.86+.26*sunlit;
 float lake=water_at(p);
 if(lake<1.2){
  float rip=sin(26.*p.y+wind*1.4+6.*noise2(p*vec2(.86,2.)+wind*.16));
  vec3 water=mix(vec3(.02,.33,.53),vec3(.28,.87,.79),lake);
  water+=.27*smoothstep(.88,1.,rip)*noise2(p*4.);
  water+=vec3(.26,.18,.07)*smoothstep(.76,.98,lake);
  earth=mix(water,earth,smoothstep(.96,1.16,lake));
 }
 earth*=1.-.29*exp(-dot((p-focus)*vec2(1.7,3.4),(p-focus)*vec2(1.7,3.4)));
 ALBEDO=mist(earth,d,z);
}

void light(){DIFFUSE_LIGHT+=vec3(.70+.30*ATTENUATION);}
