shader_type spatial;
render_mode cull_back, diffuse_burley, specular_schlick_ggx;
uniform sampler2D albedo_tex:source_color,filter_linear_mipmap,repeat_enable;
uniform sampler2D normal_tex:hint_normal,filter_linear_mipmap,repeat_enable;
uniform sampler2D roughness_tex:filter_linear_mipmap,repeat_enable;
uniform sampler2D wear_mask:filter_linear_mipmap,repeat_enable;
uniform vec3 base_tint:source_color;
uniform vec3 worn_tint:source_color;
uniform float triplanar_scale:hint_range(0.01,2.0)=.25;
uniform float wear_amount:hint_range(0.0,1.0)=.45;
uniform float metal:hint_range(0.0,1.0)=0.;
uniform float glow_strength=0.;
varying vec3 lp;
varying vec3 ln;
void vertex(){
 lp=VERTEX*triplanar_scale;
 ln=NORMAL;
}
vec3 sample3(sampler2D tile,vec3 p,vec3 w){
 return texture(tile,p.zy).rgb*w.x+texture(tile,p.xz).rgb*w.y+texture(tile,p.xy).rgb*w.z;
}
void fragment(){
 vec3 n=normalize(ln);
 vec3 w=pow(abs(n),vec3(4.));
 w/=max(.001,w.x+w.y+w.z);
 vec3 grain=sample3(albedo_tex,lp,w);
 float mask=sample3(wear_mask,lp*.71,w).r;
 float scars=COLOR.r*.26+.09*max(0.,n.y);
 float wear=smoothstep(.83,1.14,mask+wear_amount*.74+scars);
 float rough=sample3(roughness_tex,lp,w).r;
 vec2 nx=texture(normal_tex,lp.zy).rg*2.-1.;
 vec2 ny=texture(normal_tex,lp.xz).rg*2.-1.;
 vec2 nz=texture(normal_tex,lp.xy).rg*2.-1.;
 vec3 relief=vec3(0.,nx.y,nx.x)*w.x+vec3(ny.x,0.,ny.y)*w.y+vec3(nz,0.)*w.z;
 NORMAL=normalize(mat3(VIEW_MATRIX)*MODEL_NORMAL_MATRIX*normalize(n+relief*(.28+.25*wear)));
 vec3 tint=mix(base_tint,worn_tint,wear);
 ALBEDO=tint*(.58+.83*grain);
 METALLIC=metal*(1.-.57*wear);
 ROUGHNESS=clamp(rough*(1.-.62*metal)+.28*wear,.19,.99);
 EMISSION=tint*(glow_strength+.18)*(1.-.58*wear);
}
