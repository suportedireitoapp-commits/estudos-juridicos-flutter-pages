((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
est(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=A.cz(d,y.g)
for(x=J.aj(e),w="favorito_"+f,v=y.l;x.q();){u=x.gC(x)
t=J.R(u)
s=t.h(u,"user_id")
if((s==null?null:J.a7(s))!==g)continue
r=t.h(u,"dados")
if(!v.b(r))continue
s=J.R(r)
q=s.h(r,"feature_key")
if((q==null?null:J.a7(q))!==w)continue
s=s.h(r,"scope_value")
p=s==null?null:J.a7(s)
if(p==null)p=""
if(p.length===0)continue
if(J.z(t.h(u,"acao"),"favorito_ligar"))o.E(0,p)
else if(J.z(t.h(u,"acao"),"favorito_desligar"))o.H(0,p)}return o},
Ft(d){var x=0,w=A.l(y.a),v,u,t,s,r
var $async$Ft=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:s=C.aVr()
r=s==null
if(r)u=null
else{t=s.gaL().e.a
u=t==null?null:t.r}if(r||u==null){v=D.q
x=1
break}v=C.dVs(new B.duq(s,u,d),y.a)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Ft,w)},
duq:function duq(d,e,f){this.a=d
this.b=e
this.c=f},
duo:function duo(){},
dup:function dup(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[198],B)
C=c[223]
var z=a.updateTypes([])
B.duq.prototype={
$0(){var x=0,w=A.l(y.a),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.a
o=s.b.a
x=3
return A.b(C.a1t(p,o),$async$$0)
case 3:n=e
m=y.g
l=A.ay(m)
u=5
x=8
return A.b(p.a1("feature_usage").aI(0,"scope_value").ac("user_id",o).ac("feature_key","favorito_"+s.c).bR(1e4).aJ(0,D.kL),$async$$0)
case 8:r=e
p=J.bC(r,new B.duo(),m).bC(0,new B.dup())
l=A.cz(p,p.$ti.i("M.E"))
u=2
x=7
break
case 5:u=4
k=t.pop()
x=7
break
case 4:x=2
break
case 7:v=B.est(l,n,s.c,o)
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$$0,w)},
$S:580}
B.duo.prototype={
$1(d){var x=J.x(d,"scope_value")
x=x==null?null:J.a7(x)
return x==null?"":x},
$S:61}
B.dup.prototype={
$1(d){return d.length!==0},
$S:1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.duq,A.cg)
w(A.bV,[B.duo,B.dup])})()
var y={l:A.H("U<@,@>"),a:A.H("cf<c>"),g:A.H("c")}};
(a=>{a["AWtz36iWbweAIR4a6TegjQnyfjA="]=a.current})($__dart_deferred_initializers__);