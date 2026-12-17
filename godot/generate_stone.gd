extends SceneTree
# Seamless, stratified stone with correlated colour, surface relief and roughness.
func _initialize():
 var noise=FastNoiseLite.new()
 noise.seed=7832
 noise.frequency=.033
 noise.fractal_octaves=5
 var base=noise.get_seamless_image(256,256,false,false,.22)
 var rock=Image.create_empty(256,256,false,Image.FORMAT_RGB8)
 var relief=Image.create_empty(256,256,false,Image.FORMAT_L8)
 var rough=relief.duplicate()
 for y in 256:
  for x in 256:
   var n=base.get_pixel(x,y).r
   var f=.5+.5*cos(y*TAU/32+8*n+sin(x*TAU/128))
   var trace=pow(f,7)*.11
   var value=clampf(.12+n*.75+trace,0,1)
   rock.set_pixel(x,y,Color("294450").lerp(Color("fbd9ae"),value))
   relief.set_pixel(x,y,Color(value,value,value))
   var r=.92-.37*value
   rough.set_pixel(x,y,Color(r,r,r))
 relief.bump_map_to_normal_map(2.8)
 rock.save_png("res://stone_color.png")
 rough.save_png("res://stone_rough.png")
 relief.save_png("res://stone_normal.png")
 quit()
