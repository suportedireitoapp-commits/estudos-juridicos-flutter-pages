((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,A,B={
ewO(){var y=C.iQ()
return new B.adW(y,$.ay())},
adW:function adW(d,e){var _=this
_.a=d
_.Y$=0
_.a1$=e
_.aY$=_.b7$=0},
azn:function azn(d,e){this.a=d
this.b=e},
eq3(d){var y=new C.cY(new Float64Array(16))
if(y.kD(d)===0)throw C.y(C.hf(d,"other","Matrix cannot be inverted"))
return y},
PK:function PK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
C=c[0]
A=c[2]
B=a.updateHolder(c[129],B)
D=c[711]
B.adW.prototype={
mQ(d){var y=B.eq3(this.a),x=new C.dF(new Float64Array(3))
x.ef(d.a,d.b,0)
x=y.kU(x).a
return new C.v(x[0],x[1])}}
B.azn.prototype={
R(){return"PanAxis."+this.b}}
B.PK.prototype={
n(d){var y=this
return"[0] "+y.a.n(0)+"\n[1] "+y.b.n(0)+"\n[2] "+y.c.n(0)+"\n[3] "+y.d.n(0)+"\n"},
u(d,e){var y=this
if(e==null)return!1
return e instanceof B.PK&&y.d.u(0,e.d)&&y.c.u(0,e.c)&&y.b.u(0,e.b)&&y.a.u(0,e.a)},
gG(d){var y=this
return C.aP(y.a,y.b,y.c,y.d,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a)}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inherit
y(B.adW,C.eg)
y(B.azn,C.f6)
y(B.PK,C.Q)})()
C.bE(b.typeUniverse,JSON.parse('{"adW":{"eg":["cY"],"b5":[]}}'));(function constants(){D.a0V=new C.O(8,6,8,6)
D.dh3=new B.azn(0,"horizontal")
D.dh4=new B.azn(3,"free")})()};
(a=>{a["MrKxPWMvDyp3cXSs3Rjq4o0bRfU="]=a.current})($__dart_deferred_initializers__);