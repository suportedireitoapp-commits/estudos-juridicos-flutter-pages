((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
e2Y(d){var x=C.R('[,()"\\\\]',!0,!1,!1,!1)
if(!(x.b.test(d)||d!==D.b.q(d)))return d
x=C.a6(d,"\\","\\\\")
return'"'+C.a6(x,'"','\\"')+'"'},
qR:function qR(d,e){this.a=d
this.b=e},
Yn:function Yn(d,e,f){this.a=d
this.b=e
this.c=f},
bvO:function bvO(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[157],B)
A=c[941]
B.qR.prototype={
R(){return"PostgresChangeFilterType."+this.b},
gcb2(){var x,w=this
A:{if(A.aqB===w){x="in"
break A}if(A.dsE===w){x="is"
break A}if(A.dsx===w){x="isdistinct"
break A}if(A.H8===w||A.dsu===w||A.dsy===w||A.dsz===w||A.dsA===w||A.dsB===w||A.dsC===w||A.dsD===w||A.dsv===w||A.dsw===w){x=w.b
break A}x=null}return x}}
B.Yn.prototype={
n(d){var x=this,w=x.a
if(w===A.aqB)return x.b+"=in.("+C.n(y.h.a(x.c).dK(0,new B.bvO(),y.g).a3(0,","))+")"
return x.b+"="+w.gcb2()+"."+B.e2Y(x.c)}}
var z=a.updateTypes([])
B.bvO.prototype={
$1(d){return B.e2Y(d)},
$S:24};(function inheritance(){var x=a.inherit
x(B.qR,C.fk)
x(B.Yn,C.Q)
x(B.bvO,C.c0)})()
var y={h:C.K("J<@>"),g:C.K("c")};(function constants(){A.H8=new B.qR(0,"eq")
A.dsu=new B.qR(1,"neq")
A.dsv=new B.qR(10,"match")
A.dsw=new B.qR(11,"imatch")
A.dsx=new B.qR(12,"isDistinct")
A.dsy=new B.qR(2,"lt")
A.dsz=new B.qR(3,"lte")
A.dsA=new B.qR(4,"gt")
A.dsB=new B.qR(5,"gte")
A.aqB=new B.qR(6,"inFilter")
A.dsC=new B.qR(7,"like")
A.dsD=new B.qR(8,"ilike")
A.dsE=new B.qR(9,"isFilter")})()};
(a=>{a["jipLb9afF794jzIwIY3HNKiKZqY="]=a.current})($__dart_deferred_initializers__);