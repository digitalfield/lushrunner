extends Node3D
# Standalone art direction rig. No game state, input or HUD is required.
func compose(arch:MeshInstance3D):
 var stage=load("res://main.tscn").instantiate()
 stage.demo=true
 add_child(stage)
 for i in 2506:
  var x=1.65*sin(i*.22)-.035*i
  stage.tex.set_pixel(i,0,Color(x,0,0))
 stage.route.update(stage.tex)
 for mat in stage.mats:
  mat.set_shader_parameter("salt",732.)
  mat.set_shader_parameter("focus",Vector2(0,2))
  mat.set_shader_parameter("wind",2.3)
 stage.eye.position=Vector3(1.69,2.68,5.8)
 stage.eye.rotation_degrees=Vector3(-6,12,0)
 stage.eye.fov=53
 arch.position=Vector3(-1.84,ground(-1.84,18),-18)
 var center=arch.position+Vector3(0,3,0)
 halo(center,8.,Color("ffb535"))
 for i in 2:
  var shard=SphereMesh.new()
  shard.radius=.12
  shard.height=2.85 if i==0 else 1.56
  var node=piece(shard,center)
  node.rotation.z=PI*.5*i
 var pivot=Vector3(.12,ground(.12,0),0)
 halo(pivot+Vector3.UP*1.12,2.82,Color("ffb032"))
 for side in [-1,1]:
  capsule(pivot+Vector3(side*.09,.92,0),pivot+Vector3(side*.14,.11,0),.088)
  capsule(pivot+Vector3(side*.166,1.425,0),pivot+Vector3(side*.296,.88,0),.061)
 capsule(pivot+Vector3(0,.95,0),pivot+Vector3(0,1.38,0),.177)
 capsule(pivot+Vector3(0,1.36,0),pivot+Vector3(0,1.72,0),.071)
 capsule(pivot+Vector3(0,1.719,0),pivot+Vector3(0,1.79,0),.14)
 halo(pivot+Vector3(0,1.34,.195),.64,Color("ff9742"))
 seed(234)
 for i in 80:
  var star=SphereMesh.new()
  star.radius=randf_range(.009,.033)
  star.height=star.radius*2
  star.radial_segments=6
  star.rings=2
  piece(star,Vector3(randf_range(-9,9),randf_range(.7,4.5),randf_range(-12.,2.5)))
func ground(x,z):
 return 1.55*sin(x*.092+1.1*sin(z*.058))+.86*sin(z*.115+x*.067)+.34*cos(x*.24-z*.13)+.13*sin(x*.42+z*.28)
func piece(mesh,pos):
 var obj=MeshInstance3D.new()
 obj.mesh=mesh
 obj.position=pos
 var mat=StandardMaterial3D.new()
 mat.shading_mode=BaseMaterial3D.SHADING_MODE_UNSHADED
 mat.albedo_color=Color("ffffdc")
 obj.material_override=mat
 add_child(obj)
 return obj
func capsule(a,b,r):
 var mesh=CapsuleMesh.new()
 mesh.radius=r
 mesh.height=(b-a).length()+2*r
 var obj=piece(mesh,(a+b)*.5)
 obj.rotation.z=atan2(a.x-b.x,b.y-a.y)
func halo(loc,size,col):
 var mesh=QuadMesh.new()
 mesh.size=Vector2.ONE*size
 var fx=piece(mesh,loc)
 fx.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
 var mat=fx.material_override
 mat.transparency=BaseMaterial3D.TRANSPARENCY_ALPHA
 mat.blend_mode=BaseMaterial3D.BLEND_MODE_ADD
 mat.albedo_color=Color(col,.53)
 var gradient=GradientTexture2D.new()
 gradient.gradient=Gradient.new()
 gradient.gradient.colors=PackedColorArray([Color.WHITE,Color(1,1,1,.0)])
 gradient.fill=GradientTexture2D.FILL_RADIAL
 gradient.fill_from=Vector2(.5,.5)
 gradient.fill_to=Vector2(1,.5)
 mat.albedo_texture=gradient
