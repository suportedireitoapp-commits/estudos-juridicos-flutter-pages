((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
eZN(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=A.cw(d,y.w)
for(x=J.ag(e),w="favorito_"+f,v=y.B;x.t();){u=x.gC(x)
t=J.S(u)
s=t.h(u,"user_id")
if((s==null?null:J.a0(s))!==g)continue
r=t.h(u,"dados")
if(!v.b(r))continue
s=J.S(r)
q=s.h(r,"feature_key")
if((q==null?null:J.a0(q))!==w)continue
s=s.h(r,"scope_value")
p=s==null?null:J.a0(s)
if(p==null)p=""
if(p.length===0)continue
if(J.D(t.h(u,"acao"),"favorito_ligar"))o.E(0,p)
else if(J.D(t.h(u,"acao"),"favorito_desligar"))o.I(0,p)}return o},
Vv(d,e,f,g,h){var x=0,w=A.m(y.v),v,u,t,s
var $async$Vv=A.i(function(i,j){if(i===1)return A.j(j,w)
for(;;)switch(x){case 0:s=C.b4Z()
if(s==null)u=null
else{s=s.gaO().e.a
u=s==null?null:s.r}if(u==null||h<=0){x=1
break}s=u.a
t=y.w
x=3
return A.b(C.e9j(A.a6(["acao","insert","tabela","study_sessions","user_id",s,"dados",A.a6(["user_id",s,"tabela_nome",g,"artigo_numero",d,"mode",f,"total",h,"correct",D.m.K(e,0,h)],t,y.E)],t,y.b)),$async$Vv)
case 3:case 1:return A.k(v,w)}})
return A.l($async$Vv,w)},
HB(d){var x=0,w=A.m(y.q),v,u,t,s,r
var $async$HB=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:s=C.b4Z()
r=s==null
if(r)u=null
else{t=s.gaO().e.a
u=t==null?null:t.r}if(r||u==null){v=D.r
x=1
break}v=C.eqv(new B.dYF(s,u,d),y.q)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$HB,w)},
dYF:function dYF(d,e,f){this.a=d
this.b=e
this.c=f},
dYD:function dYD(){},
dYE:function dYE(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[259],B)
C=c[276]
var z=a.updateTypes([])
B.dYF.prototype={
$0(){var x=0,w=A.m(y.q),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.a
o=s.b.a
x=3
return A.b(C.a4s(p,o),$async$$0)
case 3:n=e
m=y.w
l=A.as(m)
u=5
x=8
return A.b(p.a3("feature_usage").aB(0,"scope_value").ab("user_id",o).ab("feature_key","favorito_"+s.c).bH(1e4).aH(0,D.ln),$async$$0)
case 8:r=e
p=J.bI(r,new B.dYD(),m).bK(0,new B.dYE())
l=A.cw(p,p.$ti.i("L.E"))
u=2
x=7
break
case 5:u=4
k=t.pop()
x=7
break
case 4:x=2
break
case 7:v=B.eZN(l,n,s.c,o)
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$$0,w)},
$S:636}
B.dYD.prototype={
$1(d){var x=J.w(d,"scope_value")
x=x==null?null:J.a0(x)
return x==null?"":x},
$S:73}
B.dYE.prototype={
$1(d){return d.length!==0},
$S:1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.dYF,A.c7)
w(A.bA,[B.dYD,B.dYE])})()
var y={B:A.G("X<@,@>"),E:A.G("T"),q:A.G("cs<c>"),w:A.G("c"),b:A.G("@"),v:A.G("~")}};
(a=>{a["Now93uRSRYPjpoNCmwphhmhhlmU="]=a.current})($__dart_deferred_initializers__);