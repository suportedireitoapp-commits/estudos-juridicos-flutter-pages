((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var C,D,B={
e2A(d){var x=C.S('[,()"\\\\]',!0,!1,!1,!1)
if(!(x.b.test(d)||d!==D.b.q(d)))return d
x=C.a6(d,"\\","\\\\")
return'"'+C.a6(x,'"','\\"')+'"'},
qR:function qR(d,e){this.a=d
this.b=e},
Yl:function Yl(d,e,f){this.a=d
this.b=e
this.c=f},
bvI:function bvI(){}},A
C=c[0]
D=c[2]
B=a.updateHolder(c[157],B)
A=c[940]
B.qR.prototype={
R(){return"PostgresChangeFilterType."+this.b},
gcb_(){var x,w=this
A:{if(A.aqB===w){x="in"
break A}if(A.dsC===w){x="is"
break A}if(A.dsv===w){x="isdistinct"
break A}if(A.H4===w||A.dss===w||A.dsw===w||A.dsx===w||A.dsy===w||A.dsz===w||A.dsA===w||A.dsB===w||A.dst===w||A.dsu===w){x=w.b
break A}x=null}return x}}
B.Yl.prototype={
n(d){var x=this,w=x.a
if(w===A.aqB)return x.b+"=in.("+C.n(y.h.a(x.c).dJ(0,new B.bvI(),y.g).a3(0,","))+")"
return x.b+"="+w.gcb_()+"."+B.e2A(x.c)}}
var z=a.updateTypes([])
B.bvI.prototype={
$1(d){return B.e2A(d)},
$S:24};(function inheritance(){var x=a.inherit
x(B.qR,C.fk)
x(B.Yl,C.Q)
x(B.bvI,C.c0)})()
var y={h:C.K("J<@>"),g:C.K("c")};(function constants(){A.H4=new B.qR(0,"eq")
A.dss=new B.qR(1,"neq")
A.dst=new B.qR(10,"match")
A.dsu=new B.qR(11,"imatch")
A.dsv=new B.qR(12,"isDistinct")
A.dsw=new B.qR(2,"lt")
A.dsx=new B.qR(3,"lte")
A.dsy=new B.qR(4,"gt")
A.dsz=new B.qR(5,"gte")
A.aqB=new B.qR(6,"inFilter")
A.dsA=new B.qR(7,"like")
A.dsB=new B.qR(8,"ilike")
A.dsC=new B.qR(9,"isFilter")})()};
(a=>{a["Dtht+59MTqf78LLr7U0PztauoJg="]=a.current})($__dart_deferred_initializers__);