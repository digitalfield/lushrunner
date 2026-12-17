extends SceneTree
func _initialize():
 for i in 3:
  var n=FastNoiseLite.new()
  n.seed=371+i*502
  n.frequency=[.036,.095,.066][i]
  n.fractal_octaves=5
  var img=n.get_seamless_image(256,256,false,false,.16)
  img.save_png("res://scenes/wear_"+str(i)+".png")
 quit()
