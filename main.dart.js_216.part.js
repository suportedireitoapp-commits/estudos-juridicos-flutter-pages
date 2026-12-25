((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,A,B={
eyr(){var y=C.iN()
return new B.ae_(y,$.aD())},
ae_:function ae_(d,e){var _=this
_.a=d
_.Y$=0
_.a1$=e
_.b_$=_.bb$=0},
azo:function azo(d,e){this.a=d
this.b=e},
erH(d){var y=new C.cX(new Float64Array(16))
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
B.ae_.prototype={
mN(d){var y=B.erH(this.a),x=new C.dE(new Float64Array(3))
x.ef(d.a,d.b,0)
x=y.kQ(x).a
return new C.v(x[0],x[1])}}
B.azo.prototype={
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
y(B.ae_,C.eg)
y(B.azo,C.fk)
y(B.PP,C.Q)})()
C.bF(b.typeUniverse,JSON.parse('{"ae_":{"eg":["cX"],"b6":[]}}'));(function constants(){D.a0C=new C.O(8,6,8,6)
D.dgB=new B.azo(0,"horizontal")
D.dgC=new B.azo(3,"free")})()};
(a=>{a["PhUbAqFDStgH0On7c7hV/yHZBos="]=a.current})($__dart_deferred_initializers__);