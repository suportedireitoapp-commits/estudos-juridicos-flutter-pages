((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,A,B={
eOx(){var y=C.hD()
return new B.agR(y,$.aA())},
agR:function agR(d,e){var _=this
_.a=d
_.Y$=0
_.a4$=e
_.bc$=_.bm$=0},
aEL:function aEL(d,e){this.a=d
this.b=e},
eHF(d){var y=new C.d8(new Float64Array(16))
if(y.kW(d)===0)throw C.y(C.hJ(d,"other","Matrix cannot be inverted"))
return y},
QY:function QY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
C=c[0]
A=c[2]
B=a.updateHolder(c[108],B)
D=c[806]
B.agR.prototype={
n4(d){var y=B.eHF(this.a),x=new C.dT(new Float64Array(3))
x.ex(d.a,d.b,0)
x=y.la(x).a
return new C.q(x[0],x[1])}}
B.aEL.prototype={
P(){return"PanAxis."+this.b}}
B.QY.prototype={
p(d){var y=this
return"[0] "+y.a.p(0)+"\n[1] "+y.b.p(0)+"\n[2] "+y.c.p(0)+"\n[3] "+y.d.p(0)+"\n"},
u(d,e){var y=this
if(e==null)return!1
return e instanceof B.QY&&y.d.u(0,e.d)&&y.c.u(0,e.c)&&y.b.u(0,e.b)&&y.a.u(0,e.a)},
gG(d){var y=this
return C.aU(y.a,y.b,y.c,y.d,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a)}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inherit
y(B.agR,C.dR)
y(B.aEL,C.eQ)
y(B.QY,C.T)})()
C.bm(b.typeUniverse,JSON.parse('{"agR":{"dR":["d8"],"aO":[]}}'));(function constants(){D.a2_=new C.P(8,6,8,6)
D.dop=new B.aEL(0,"horizontal")
D.doq=new B.aEL(3,"free")})()};
(a=>{a["HREnGrMxFig5+xu9Vx6ygocgfdQ="]=a.current})($__dart_deferred_initializers__);