extends RefCounted

# Three indexed material regions share one mesh. Red vertex colour marks exposed edges.
static func quad(st:SurfaceTool,a:Vector3,b:Vector3,c:Vector3,d:Vector3,edge:float):
 var normal=(b-a).cross(c-a).normalized()
 for point in [a,c,b,a,d,c]:
  st.set_normal(normal)
  st.set_color(Color(edge,0.,0.))
  st.add_vertex(point)

static func bar(st:SurfaceTool,from:Vector2,to:Vector2,width:float,depth:float,seat:float=0.):
 var axis=to-from
 var r=Vector3(axis.y,-axis.x,0).normalized()*width*.5
 var z=Vector3(0,0,depth*.5)
 var a=Vector3(from.x,from.y,seat)
 var b=Vector3(to.x,to.y,seat)
 quad(st,a-r+z,a+r+z,b+r+z,b-r+z,.32)
 quad(st,a+r-z,a-r-z,b-r-z,b+r-z,.32)
 quad(st,a+r+z,a+r-z,b+r-z,b+r+z,.9)
 quad(st,a-r-z,a-r+z,b-r+z,b-r-z,.9)
 quad(st,b-r+z,b+r+z,b+r-z,b-r-z,1.)
 quad(st,a-r-z,a+r-z,a+r+z,a-r+z,1.)

static func arch(st:SurfaceTool,r:float,w:float,depth:float):
 for side in [-1,1]:
  bar(st,Vector2(side*r,-1.5),Vector2(side*r,3.01),w,depth)
 for i in 40:
  var a=PI*i/40.
  var b=a+PI/40.
  bar(st,Vector2(0,3)+Vector2.from_angle(a)*r,Vector2(0,3)+Vector2.from_angle(b)*r,w,depth)

static func build()->ArrayMesh:
 var out=ArrayMesh.new()
 for layer in 3:
  var s=SurfaceTool.new()
  s.begin(Mesh.PRIMITIVE_TRIANGLES)
  if layer==0:
   arch(s,3.,.74,.81)
   for side in [-1,1]:
    bar(s,Vector2(side*3.,-1.6),Vector2(side*3.,1.24),1.13,1.24)
    bar(s,Vector2(side*3.,1.25),Vector2(side*3.,1.61),.99,1.05)
  if layer==1:
   for radius in [2.69,3.31]:arch(s,radius,.064,.85)
   for side in [-1,1]:
    for y in [.25,1.2,1.58,2.92]:
     bar(s,Vector2(side*3.,y),Vector2(side*3.,y+.069),1.16,1.27)
   for i in 13:
    var u=Vector2.from_angle(PI*i/12.)
    bar(s,Vector2(0,3)+u*3.29,Vector2(0,3)+u*(3.69 if i%3==0 else 3.48),.085,.26)
  if layer==2:
   arch(s,3.,.032,.88)
   for i in 13:
    var center=Vector2(0,3)+Vector2.from_angle(PI*i/12.)*3.
    bar(s,center-Vector2(.073,.073),center+Vector2(.073,.073),.206,.93)
   for side in [-1,1]:
    for i in 4:
     var y=1.88+i*.22
     bar(s,Vector2(3.*side-.095,y),Vector2(3.*side+.095,y),.056,.91)
  s.index()
  s.commit(out)
  out.surface_set_name(layer,["Basalt","Brass","Sunstone"][layer])
 return out
