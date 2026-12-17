shader_type spatial;
render_mode unshaded,cull_disabled,depth_draw_never;
#include "world.gdshaderinc"
uniform sampler2D cloud_bank:filter_linear_mipmap,repeat_enable;
void vertex(){POSITION=vec4(VERTEX.xy,-.999999,1.);}
void fragment(){
 vec4 ray=INV_PROJECTION_MATRIX*vec4(SCREEN_UV.x*2.-1.,2.*SCREEN_UV.y-1.,0.,1.);
 vec3 v=normalize(mat3(INV_VIEW_MATRIX)*ray.xyz);
 vec2 line=normalize(v.xz);
 float z=focus.y;
 vec3 rim=fog_color(z);
 float ice=smoothstep(1910.,1950.,z);
 float sand=smoothstep(1330.,1380.,z)*(1.-ice);
 vec3 zen=mix(vec3(.135,.56,.78),vec3(.14,.22,.49),ice);
 vec3 col=mix(rim,zen,smoothstep(.015,.33,v.y));
 float s=distance(v,normalize(vec3(.205,.207,-1)));
 float u=atan(v.x,-v.z)/6.283185+wind*.00048;
 float h=clamp(1.-v.y*2.32,.005,.995);
 float cloud=textureLod(cloud_bank,vec2(u,h),0.).r;
 vec3 billow=mix(vec3(.42,.655,.825),vec3(1.,.993,.955),smoothstep(.31,1.04,cloud));
 billow=mix(billow,vec3(1.,.83,.70),sand*.4);
 col=mix(col,billow,smoothstep(.035,.19,s)*smoothstep(.02,.36,cloud)*(1.-smoothstep(.34,.42,v.y))*.95);
 col+=vec3(.35,.183,.047)*exp(-s*7.)+vec3(.62,.53,.31)*(1.-smoothstep(.042,.046,s));
 col=mix(col,col*vec3(.61,.71,.8),rain*.67);
 for(int j=0;j<4;j++){
  if(lean_view&&j==1)continue;
  float i=float(j);
  float peak=.093-.04*i+.128*(noise2(line*5.5+i*13.)-.5)+.021*noise2(line*17.)+(.004+ice*.026)*noise2(line*80.);
  float slope=smoothstep(peak-.073,peak,v.y);
  vec3 rock=mix(vec3(.068,.245,.345),vec3(.19,.49,.435),slope*slope);
  rock=mix(rock,vec3(.58,.31,.255),sand);
  vec3 ridge=mix(rim,rock,(.32+.16*i)*(.66+.34*slope));
  ridge=mix(ridge,vec3(.98,.97,1.),ice*smoothstep(.73,.99,slope)*.73);
  col=mix(col,ridge,1.-smoothstep(peak-.003,peak,v.y));
 }
 ALBEDO=col;
}
