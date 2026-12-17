shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never;
#include "world.gdshaderinc"
void vertex(){POSITION=vec4(VERTEX.xy,-.999999,1.);}
void fragment(){
 vec4 ray=INV_PROJECTION_MATRIX*vec4(SCREEN_UV.x*2.-1.,2.*SCREEN_UV.y-1.,0.,1.);
 vec3 v=normalize(mat3(INV_VIEW_MATRIX)*ray.xyz);
 vec2 p=vec2(atan(v.x,-v.z),v.y);
 float z=focus.y;
 vec3 rim=fog_color(z);
 vec3 zen=mix(vec3(.085,.36,.64),vec3(.075,.135,.36),smoothstep(1900.,1960.,z));
 vec3 col=mix(rim,zen,smoothstep(.01,.41,p.y));
 float s=distance(v,normalize(vec3(.205,.207,-1)));
 float cloud=noise2(vec2(p.x*6.+wind*.04,p.y*25.))*.6+.2;
 if(!lean_view)cloud+=noise2(p*vec2(15.,50.))*.28+noise2(p*90.)*.12-.2;
 col=mix(col,vec3(1.,.934,.825),.48*smoothstep(.54,.8,cloud));
 col+=vec3(.63,.35,.10)*exp(-s*6.)+vec3(.7,.51,.28)*(1.-smoothstep(.045,.049,s));
 for(int j=0;j<4;j++){
  if(lean_view&&j==1)continue;
  float i=float(j);
  vec2 line=normalize(v.xz);
  float peak=.117-.041*i+.154*(noise2(line*6.5+i*13.)-.5)+.046*noise2(line*32.)+.025*noise2(line*130.);
  vec3 ridge=mix(rim,mix(vec3(.095,.28,.34),vec3(.48,.22,.21),smoothstep(1345.,1365.,z)*(1.-smoothstep(1910.,1940.,z))),.24+.142*i);
  if(z>1920.&&p.y>peak-.03*cloud)ridge=mix(ridge,vec3(.99,.97,.99),.62);
  col=mix(col,ridge,1.-smoothstep(peak-.003,peak,p.y));
 }
 ALBEDO=col;
}
