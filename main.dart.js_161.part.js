((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,A,B={
ehM(){var y=C.j8()
return new B.ac1(y,$.aF())},
ac1:function ac1(d,e){var _=this
_.a=d
_.a_$=0
_.a5$=e
_.aX$=_.b8$=0},
axc:function axc(d,e){this.a=d
this.b=e},
eb2(d){var y=new C.cQ(new Float64Array(16))
if(y.ky(d)===0)throw C.y(C.ha(d,"other","Matrix cannot be inverted"))
return y},
Op:function Op(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
C=c[0]
A=c[2]
B=a.updateHolder(c[123],B)
D=c[679]
B.ac1.prototype={
mK(d){var y=B.eb2(this.a),x=new C.dy(new Float64Array(3))
x.eb(d.a,d.b,0)
x=y.kS(x).a
return new C.v(x[0],x[1])}}
B.axc.prototype={
N(){return"PanAxis."+this.b}}
B.Op.prototype={
n(d){var y=this
return"[0] "+y.a.n(0)+"\n[1] "+y.b.n(0)+"\n[2] "+y.c.n(0)+"\n[3] "+y.d.n(0)+"\n"},
t(d,e){var y=this
if(e==null)return!1
return e instanceof B.Op&&y.d.t(0,e.d)&&y.c.t(0,e.c)&&y.b.t(0,e.b)&&y.a.t(0,e.a)},
gF(d){var y=this
return C.aL(y.a,y.b,y.c,y.d,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a)}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inherit
y(B.ac1,C.eb)
y(B.axc,C.eQ)
y(B.Op,C.P)})()
C.bH(b.typeUniverse,JSON.parse('{"ac1":{"eb":["cQ"],"b3":[]}}'));(function constants(){D.a_v=new C.O(8,6,8,6)
D.dcr=new B.axc(0,"horizontal")
D.dcs=new B.axc(3,"free")})()};
(a=>{a["UuSx7bfFcNtGOy4ItxE0PDmBW6w="]=a.current})($__dart_deferred_initializers__);