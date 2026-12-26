((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,A,B={
eyM(){var y=C.iM()
return new B.ae5(y,$.aD())},
ae5:function ae5(d,e){var _=this
_.a=d
_.Y$=0
_.a1$=e
_.b_$=_.bb$=0},
azz:function azz(d,e){this.a=d
this.b=e},
es_(d){var y=new C.cY(new Float64Array(16))
if(y.kB(d)===0)throw C.y(C.he(d,"other","Matrix cannot be inverted"))
return y},
PR:function PR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
C=c[0]
A=c[2]
B=a.updateHolder(c[100],B)
D=c[704]
B.ae5.prototype={
mO(d){var y=B.es_(this.a),x=new C.dG(new Float64Array(3))
x.ef(d.a,d.b,0)
x=y.kQ(x).a
return new C.v(x[0],x[1])}}
B.azz.prototype={
R(){return"PanAxis."+this.b}}
B.PR.prototype={
n(d){var y=this
return"[0] "+y.a.n(0)+"\n[1] "+y.b.n(0)+"\n[2] "+y.c.n(0)+"\n[3] "+y.d.n(0)+"\n"},
u(d,e){var y=this
if(e==null)return!1
return e instanceof B.PR&&y.d.u(0,e.d)&&y.c.u(0,e.c)&&y.b.u(0,e.b)&&y.a.u(0,e.a)},
gG(d){var y=this
return C.aP(y.a,y.b,y.c,y.d,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a,A.a)}}
var z=a.updateTypes([]);(function inheritance(){var y=a.inherit
y(B.ae5,C.eh)
y(B.azz,C.fg)
y(B.PR,C.Q)})()
C.bF(b.typeUniverse,JSON.parse('{"ae5":{"eh":["cY"],"b7":[]}}'));(function constants(){D.a0G=new C.O(8,6,8,6)
D.dg1=new B.azz(0,"horizontal")
D.dg2=new B.azz(3,"free")})()};
(a=>{a["8Abj78EiMvwvwPnLPx5GXLrtEoI="]=a.current})($__dart_deferred_initializers__);