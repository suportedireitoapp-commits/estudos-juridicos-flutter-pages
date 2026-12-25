((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
e2A(d){var x=C.T('[,()"\\\\]',!0,!1,!1,!1)
if(!(x.b.test(d)||d!==D.b.q(d)))return d
x=C.a6(d,"\\","\\\\")
return'"'+C.a6(x,'"','\\"')+'"'},
qR:function qR(d,e){this.a=d
this.b=e},
Yk:function Yk(d,e,f){this.a=d
this.b=e
this.c=f},
bvE:function bvE(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[157],B)
A=c[940]
B.qR.prototype={
R(){return"PostgresChangeFilterType."+this.b},
gcb0(){var x,w=this
A:{if(A.aqD===w){x="in"
break A}if(A.dsB===w){x="is"
break A}if(A.dsu===w){x="isdistinct"
break A}if(A.H3===w||A.dsr===w||A.dsv===w||A.dsw===w||A.dsx===w||A.dsy===w||A.dsz===w||A.dsA===w||A.dss===w||A.dst===w){x=w.b
break A}x=null}return x}}
B.Yk.prototype={
n(d){var x=this,w=x.a
if(w===A.aqD)return x.b+"=in.("+C.n(y.h.a(x.c).dJ(0,new B.bvE(),y.g).a3(0,","))+")"
return x.b+"="+w.gcb0()+"."+B.e2A(x.c)}}
var z=a.updateTypes([])
B.bvE.prototype={
$1(d){return B.e2A(d)},
$S:24};(function inheritance(){var x=a.inherit
x(B.qR,C.fk)
x(B.Yk,C.Q)
x(B.bvE,C.c0)})()
var y={h:C.K("J<@>"),g:C.K("c")};(function constants(){A.H3=new B.qR(0,"eq")
A.dsr=new B.qR(1,"neq")
A.dss=new B.qR(10,"match")
A.dst=new B.qR(11,"imatch")
A.dsu=new B.qR(12,"isDistinct")
A.dsv=new B.qR(2,"lt")
A.dsw=new B.qR(3,"lte")
A.dsx=new B.qR(4,"gt")
A.dsy=new B.qR(5,"gte")
A.aqD=new B.qR(6,"inFilter")
A.dsz=new B.qR(7,"like")
A.dsA=new B.qR(8,"ilike")
A.dsB=new B.qR(9,"isFilter")})()};
(a=>{a["zFIrykfEPqoXohTpRU/Km6eDRao="]=a.current})($__dart_deferred_initializers__);