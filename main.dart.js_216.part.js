((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,A,B={
ey0(){var y=C.iO()
return new B.adW(y,$.aD())},
adW:function adW(d,e){var _=this
_.a=d
_.Y$=0
_.a1$=e
_.b_$=_.bb$=0},
azj:function azj(d,e){this.a=d
this.b=e},
erh(d){var y=new C.cX(new Float64Array(16))
if(y.kA(d)===0)throw C.y(C.he(d,"other","Matrix cannot be inverted"))
return y},
PP:function PP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
C=c[0]
A=c[2]
B=a.updateHolder(c[101],B)
D=c[701]
B.adW.prototype={
mN(d){var y=B.erh(this.a),x=new C.dF(new Float64Array(3))
x.ef(d.a,d.b,0)
x=y.kQ(x).a
return new C.v(x[0],x[1])}}
B.azj.prototype={
R(){return"PanAxis."+this.b}}
B.PP.prototype={
n(d){var y=this
return"[0] "+y.a.n(0)+"\n[1] "+y.b.n(0)+"\n[2] "+y.c.n(0)+"\n[3] "+y.d.n(0)+"\n"},
u(d,e){var y=this
if(e==null)return!1
return e instanceof B.PP&&y.d.u(0,e.d)&&y.c.u(0,e.c)&&y.b.u(0,e.b)&&y.a.u(0,e.a)},
gG(d){var y=this
return C.aP(y.a,y.b,y.c,y.d,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a)}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inherit
y(B.adW,C.eg)
y(B.azj,C.fk)
y(B.PP,C.Q)})()
C.bE(b.typeUniverse,JSON.parse('{"adW":{"eg":["cX"],"b6":[]}}'));(function constants(){D.a0A=new C.O(8,6,8,6)
D.dgy=new B.azj(0,"horizontal")
D.dgz=new B.azj(3,"free")})()};
(a=>{a["GIOMOuBiFwrkVGQs4rUKrD1kDP4="]=a.current})($__dart_deferred_initializers__);