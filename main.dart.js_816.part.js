((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
eHF(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=A.cm(d,y.w)
for(x=J.aj(e),w="favorito_"+f,v=y.B;x.t();){u=x.gC(x)
t=J.P(u)
s=t.h(u,"user_id")
if((s==null?null:J.a3(s))!==g)continue
r=t.h(u,"dados")
if(!v.b(r))continue
s=J.P(r)
q=s.h(r,"feature_key")
if((q==null?null:J.a3(q))!==w)continue
s=s.h(r,"scope_value")
p=s==null?null:J.a3(s)
if(p==null)p=""
if(p.length===0)continue
if(J.A(t.h(u,"acao"),"favorito_ligar"))o.E(0,p)
else if(J.A(t.h(u,"acao"),"favorito_desligar"))o.H(0,p)}return o},
U6(d,e,f,g,h){var x=0,w=A.l(y.v),v,u,t,s
var $async$U6=A.h(function(i,j){if(i===1)return A.i(j,w)
for(;;)switch(x){case 0:s=C.aYi()
if(s==null)u=null
else{s=s.gaN().e.a
u=s==null?null:s.r}if(u==null||h<=0){x=1
break}s=u.a
t=y.w
x=3
return A.b(C.dTb(A.a5(["acao","insert","tabela","study_sessions","user_id",s,"dados",A.a5(["user_id",s,"tabela_nome",g,"artigo_numero",d,"mode",f,"total",h,"correct",D.m.U(e,0,h)],t,y.E)],t,y.b)),$async$U6)
case 3:case 1:return A.j(v,w)}})
return A.k($async$U6,w)},
GC(d){var x=0,w=A.l(y.q),v,u,t,s,r
var $async$GC=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:s=C.aYi()
r=s==null
if(r)u=null
else{t=s.gaN().e.a
u=t==null?null:t.r}if(r||u==null){v=D.q
x=1
break}v=C.e90(new B.dI2(s,u,d),y.q)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$GC,w)},
dI2:function dI2(d,e,f){this.a=d
this.b=e
this.c=f},
dI0:function dI0(){},
dI1:function dI1(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[212],B)
C=c[230]
var z=a.updateTypes([])
B.dI2.prototype={
$0(){var x=0,w=A.l(y.q),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.a
o=s.b.a
x=3
return A.b(C.a2T(p,o),$async$$0)
case 3:n=e
m=y.w
l=A.au(m)
u=5
x=8
return A.b(p.a0("feature_usage").aD(0,"scope_value").aa("user_id",o).aa("feature_key","favorito_"+s.c).bD(1e4).aL(0,D.l4),$async$$0)
case 8:r=e
p=J.bC(r,new B.dI0(),m).bE(0,new B.dI1())
l=A.cm(p,p.$ti.i("K.E"))
u=2
x=7
break
case 5:u=4
k=t.pop()
x=7
break
case 4:x=2
break
case 7:v=B.eHF(l,n,s.c,o)
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$$0,w)},
$S:598}
B.dI0.prototype={
$1(d){var x=J.w(d,"scope_value")
x=x==null?null:J.a3(x)
return x==null?"":x},
$S:63}
B.dI1.prototype={
$1(d){return d.length!==0},
$S:1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.dI2,A.ci)
w(A.bV,[B.dI0,B.dI1])})()
var y={B:A.J("U<@,@>"),E:A.J("Q"),q:A.J("ck<c>"),w:A.J("c"),b:A.J("@"),v:A.J("~")}};
(a=>{a["e3t9ZT+9L+7hJ5P/6LebrO0/ZQ8="]=a.current})($__dart_deferred_initializers__);