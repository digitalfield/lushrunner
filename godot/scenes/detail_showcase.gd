extends Node3D

const Gate=preload("res://scenes/gateway.gd")
const Wear=preload("res://scenes/wear.gdshader")
@export var albedo_tex:Texture2D=preload("res://stone_color.png")
@export var normal_tex:Texture2D=preload("res://stone_normal.png")
@export var roughness_tex:Texture2D=preload("res://stone_rough.png")
@export_range(.01,2.) var triplanar_scale:=.37
@export var wear_masks:Array[Texture2D]=[preload("res://scenes/wear_0.png"),preload("res://scenes/wear_1.png"),preload("res://scenes/wear_2.png")]
@export var wear_levels:PackedFloat32Array=PackedFloat32Array([.25,.47,.07])
@onready var mesh_instance:MeshInstance3D=$MeshInstance3D
@onready var key_light:DirectionalLight3D=$DirectionalLight3D

func _ready():
 mesh_instance.mesh=Gate.build()
 _apply_detailed_material()
 _configure_lighting()
 if get_parent()!=get_tree().root:return
 if DisplayServer.get_name()=="headless":
  _run_headless_audit()
  return
 var stage=load("res://scenes/stage.gd").new()
 add_child(stage)
 stage.compose(mesh_instance)
 if OS.has_feature("web") and JavaScriptBridge.eval("typeof window.captureViewport === 'function'"):
  _capture()

func _apply_detailed_material():
 var palette=[["367277","91aa78",.04,.17],["ffc35b","8b672f",.56,.4],["fff9ba","ffb843",.13,1.28]]
 for i in mesh_instance.mesh.get_surface_count():
  var mat=ShaderMaterial.new()
  mat.shader=Wear
  mat.resource_name=mesh_instance.mesh.surface_get_name(i)
  mat.set_shader_parameter("albedo_tex",albedo_tex)
  mat.set_shader_parameter("normal_tex",normal_tex)
  mat.set_shader_parameter("roughness_tex",roughness_tex)
  mat.set_shader_parameter("wear_mask",wear_masks[i] if i<wear_masks.size() and wear_masks[i] else roughness_tex)
  mat.set_shader_parameter("wear_amount",clampf(wear_levels[i],0.,1.) if i<wear_levels.size() else .3)
  mat.set_shader_parameter("triplanar_scale",triplanar_scale)
  mat.set_shader_parameter("base_tint",Color(palette[i][0]))
  mat.set_shader_parameter("worn_tint",Color(palette[i][1]))
  mat.set_shader_parameter("metal",palette[i][2])
  mat.set_shader_parameter("glow_strength",palette[i][3])
  mesh_instance.set_surface_override_material(i,mat)

func _configure_lighting():
 key_light.rotation_degrees=Vector3(-44,-36,0)
 key_light.light_color=Color("ffedce")
 key_light.light_energy=1.44
 key_light.shadow_enabled=true
 key_light.directional_shadow_max_distance=44.
 key_light.directional_shadow_mode=DirectionalLight3D.SHADOW_PARALLEL_4_SPLITS
 key_light.sky_mode=DirectionalLight3D.SKY_MODE_LIGHT_AND_SKY

func _run_headless_audit():
 var ok=mesh_instance.mesh!=null and mesh_instance.mesh.get_surface_count()==3
 ok=ok and key_light.shadow_enabled and key_light.directional_shadow_mode==DirectionalLight3D.SHADOW_PARALLEL_4_SPLITS
 var seen=[]
 if ok:
  for i in mesh_instance.mesh.get_surface_count():
   var mat=mesh_instance.get_surface_override_material(i) as ShaderMaterial
   ok=ok and mat!=null and mat.shader==Wear and not seen.has(mat)
   if !ok:break
   seen.append(mat)
   for prop in ["wear_mask","albedo_tex","normal_tex","roughness_tex"]:
    var tex=mat.get_shader_parameter(prop)
    ok=ok and tex is Texture2D and tex.get_width()>0
   ok=ok and is_equal_approx(mat.get_shader_parameter("wear_amount"),wear_levels[i])
 if !ok:
  push_error("AUDIT_FAILED: gate geometry, materials or light configuration")
  get_tree().quit(1)
  return
 print("AUDIT_OK: surfaces=",seen.size()," wear_masks=3 shadow_splits=4 fps=",Engine.get_frames_per_second())
 get_tree().quit(0)

func _capture():
 await RenderingServer.frame_post_draw
 await RenderingServer.frame_post_draw
 var image=get_viewport().get_texture().get_image()
 JavaScriptBridge.get_interface("window").captureViewport(Marshalls.raw_to_base64(image.save_png_to_buffer()))
