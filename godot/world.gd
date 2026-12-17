extends Node3D
var demo=false
var gate_set=[]
var sun:DirectionalLight3D
var eye=Camera3D.new()
var bridge
var key=-999
var mats=[]
var patches=[]
var route=ImageTexture.new()
var tex=Image.create_empty(2506,1,false,Image.FORMAT_RF)

var last_size=Vector2i.ZERO

func material(file):
 var mat=ShaderMaterial.new()
 mat.shader=load("res://"+file+".gdshader")
 mats.append(mat)
 return mat

func instance(mesh,mat):
 var obj=MeshInstance3D.new()
 obj.mesh=mesh
 obj.material_override=mat
 obj.extra_cull_margin=8192
 obj.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
 add_child(obj)
 return obj

func _ready():
 add_child(eye)
 eye.current=true
 var sky=QuadMesh.new()
 sky.size=Vector2(2,2)
 var atmosphere=material("horizon")
 atmosphere.set_shader_parameter("cloud_bank",preload("res://clouds.png"))
 instance(sky,atmosphere)
 var plane=PlaneMesh.new()
 plane.size=Vector2(205,205)
 plane.subdivide_width=163
 plane.subdivide_depth=163
 var land=instance(plane,material("earth"))
 var lite=PlaneMesh.new()
 lite.size=Vector2(170,170)
 lite.subdivide_width=84
 lite.subdivide_depth=84
 var low=instance(lite,land.material_override)
 low.visible=false
 low.name="Low"
 land.name="Ground"
 route=ImageTexture.create_from_image(tex)
 make_garden()
 if demo:return
 var landmark=preload("res://scenes/detail_showcase.tscn").instantiate()
 add_child(landmark)
 sun=landmark.key_light
 for i in 25:
  var arch=landmark.mesh_instance if i==0 else landmark.mesh_instance.duplicate()
  if i!=0:add_child(arch)
  arch.visible=false
  gate_set.append(arch)
 if OS.has_feature("web"):
  bridge=JavaScriptBridge.get_interface("lushScene")
  if bridge: bridge.connectView()
 else:
  eye.position=Vector3(0,2,4)
  eye.fov=54
  update_route(1)

func update_route(k):
 key=k
 if bridge:
  var data=JavaScriptBridge.js_buffer_to_packed_byte_array(bridge.route())
  var gates=JavaScriptBridge.js_buffer_to_packed_byte_array(bridge.arches()).to_float32_array()
  for i in 25:
   gate_set[i].position=Vector3(gates[i*3],gates[i*3+1],-gates[i*3+2])
  tex=Image.create_from_data(2506,1,false,Image.FORMAT_RF,data)
 else:
  for i in 2506:tex.set_pixel(i,0,Color(5*sin(i*.08),0,0))
 route.update(tex)
 for m in mats:
  m.set_shader_parameter("trail",route)
  m.set_shader_parameter("salt",float(int(k)%971))

func _process(_delta):
 if !bridge:return
 var p=bridge.read()
 if p==null:
  RenderingServer.render_loop_enabled=false
  return
 RenderingServer.render_loop_enabled=true
 if p[0]!=key:update_route(p[0])
 var w=float(p[1])
 var h=float(p[2])
 var near=.15
 var size=Vector2i(int(w),int(h))
 if last_size!=size:
  get_window().size=size
  last_size=size
 eye.position=Vector3(p[3],p[4],-p[5])
 eye.rotation.y=-p[6]
 eye.set_frustum(near*h/p[7],Vector2(0,near*(p[8]-.5*h)/p[7]),near,180)
 var lean=float(p[15])<.66
 var near_gate=false
 for i in gate_set.size():
  var gate=gate_set[i]
  var dist=absf(gate.position.z+p[12])
  gate.visible=dist<110.
  if dist<40.:near_gate=true
 sun.shadow_enabled=near_gate and !lean
 sun.directional_shadow_mode=DirectionalLight3D.SHADOW_PARALLEL_2_SPLITS if lean else DirectionalLight3D.SHADOW_PARALLEL_4_SPLITS
 sun.directional_shadow_max_distance=20. if lean else 44.
 $Ground.visible=!lean
 $Low.visible=lean
 $Low.position=Vector3(round(p[3]*.5)*2,0,-round(p[5]*.5)*2)
 $Ground.position=Vector3(round(p[3]*.8)*1.25,0,-round(p[5]*.8)*1.25)
 for m in mats:
  m.set_shader_parameter("lean_view",lean)
  m.set_shader_parameter("wind",float(p[9]))
  m.set_shader_parameter("rain",float(p[10]))
  m.set_shader_parameter("focus",Vector2(p[11],p[12]))
  m.set_shader_parameter("haze",float(p[13]))
 for patch in patches:
  var count=int(patch[1]*clampf(p[14],.32,1))
  if patch[2]==2:count=patch[1]
  if patch[2]==3:count=0 if lean else patch[1]
  if lean and patch[2]==4:count=0
  if patch[2]==4:
   if patch[0].visible_instance_count!=count:patch[0].visible_instance_count=count
  else:
   for section in patch[0]:
    section[0].visible=section[1]<count

# Each patch is a single instanced draw. Distribution wraps in world coordinates.
func batch(mesh,layer,total,radius):
 var mat=material("grove")
 mat.set_shader_parameter("layer",layer)
 mat.set_shader_parameter("radius",float(radius))
 mat.set_shader_parameter("flowers",load("res://flowers.png"))
 mat.set_shader_parameter("trees",load("res://trees.png"))
 # Bake billboard data into indexed quads. This avoids thousands of tiny
 # instanced draws on WebGL drivers with slow instancing emulation.
 if layer!=4:
  var sections=[]
  var first=0
  while first<total:
   var count=mini(total-first, total if layer>=2 else 768)
   var vertices=PackedVector3Array()
   var uv=PackedVector2Array()
   var cells=PackedVector2Array()
   var traits=PackedColorArray()
   var indices=PackedInt32Array()
   for j in count:
    var cell=Vector2(randf(),randf())
    var variation=Color(randf(),randf(),0,1)
    for corner in [Vector2.ZERO,Vector2.RIGHT,Vector2.ONE,Vector2.DOWN]:
     vertices.append(Vector3(corner.x-.5,.5-corner.y,0))
     uv.append(corner)
     cells.append(cell)
     traits.append(variation)
    for offset in [0,1,2,0,2,3]:indices.append(j*4+offset)
   var arrays=[]
   arrays.resize(Mesh.ARRAY_MAX)
   arrays[Mesh.ARRAY_VERTEX]=vertices
   arrays[Mesh.ARRAY_TEX_UV]=uv
   arrays[Mesh.ARRAY_TEX_UV2]=cells
   arrays[Mesh.ARRAY_COLOR]=traits
   arrays[Mesh.ARRAY_INDEX]=indices
   var batch_mesh=ArrayMesh.new()
   batch_mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES,arrays)
   sections.append([instance(batch_mesh,mat),first])
   first+=count
  patches.append([sections,total,layer])
  return
 var mm=MultiMesh.new()
 mm.transform_format=MultiMesh.TRANSFORM_3D
 mm.use_custom_data=true
 mm.mesh=mesh
 mm.instance_count=total
 for i in total:
  mm.set_instance_transform(i,Transform3D.IDENTITY)
  mm.set_instance_custom_data(i,Color(randf(),randf(),randf(),randf()))
 var patch=MultiMeshInstance3D.new()
 patch.multimesh=mm
 patch.material_override=mat
 patch.extra_cull_margin=8192
 patch.cast_shadow=GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
 add_child(patch)
 patches.append([mm,total,layer])

func make_garden():
 seed(651)
 var q=QuadMesh.new()
 q.size=Vector2(1,1)
 batch(q,0,4900,23)
 batch(q,1,2300,12)
 seed(144)
 batch(q,2,840,88)
 seed(144)
 batch(q,3,840,88)
 var stone=SphereMesh.new()
 stone.radial_segments=7
 stone.rings=3
 batch(stone,4,420,46)
