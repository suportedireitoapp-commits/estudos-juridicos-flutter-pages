((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
eJl(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=A.cl(d,y.w)
for(x=J.aj(e),w="favorito_"+f,v=y.B;x.t();){u=x.gC(x)
t=J.P(u)
s=t.h(u,"user_id")
if((s==null?null:J.a2(s))!==g)continue
r=t.h(u,"dados")
if(!v.b(r))continue
s=J.P(r)
q=s.h(r,"feature_key")
if((q==null?null:J.a2(q))!==w)continue
s=s.h(r,"scope_value")
p=s==null?null:J.a2(s)
if(p==null)p=""
if(p.length===0)continue
if(J.A(t.h(u,"acao"),"favorito_ligar"))o.E(0,p)
else if(J.A(t.h(u,"acao"),"favorito_desligar"))o.H(0,p)}return o},
Ug(d,e,f,g,h){var x=0,w=A.l(y.v),v,u,t,s
var $async$Ug=A.h(function(i,j){if(i===1)return A.i(j,w)
for(;;)switch(x){case 0:s=C.aYk()
if(s==null)u=null
else{s=s.gaM().e.a
u=s==null?null:s.r}if(u==null||h<=0){x=1
break}s=u.a
t=y.w
x=3
return A.b(C.dUQ(A.a5(["acao","insert","tabela","study_sessions","user_id",s,"dados",A.a5(["user_id",s,"tabela_nome",g,"artigo_numero",d,"mode",f,"total",h,"correct",D.m.U(e,0,h)],t,y.E)],t,y.b)),$async$Ug)
case 3:case 1:return A.j(v,w)}})
return A.k($async$Ug,w)},
GJ(d){var x=0,w=A.l(y.q),v,u,t,s,r
var $async$GJ=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:s=C.aYk()
r=s==null
if(r)u=null
else{t=s.gaM().e.a
u=t==null?null:t.r}if(r||u==null){v=D.r
x=1
break}v=C.eaG(new B.dJx(s,u,d),y.q)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$GJ,w)},
dJx:function dJx(d,e,f){this.a=d
this.b=e
this.c=f},
dJv:function dJv(){},
dJw:function dJw(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[208],B)
C=c[225]
var z=a.updateTypes([])
B.dJx.prototype={
$0(){var x=0,w=A.l(y.q),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.a
o=s.b.a
x=3
return A.b(C.a2V(p,o),$async$$0)
case 3:n=e
m=y.w
l=A.au(m)
u=5
x=8
return A.b(p.a0("feature_usage").aD(0,"scope_value").a9("user_id",o).a9("feature_key","favorito_"+s.c).bB(1e4).aF(0,D.li),$async$$0)
case 8:r=e
p=J.bB(r,new B.dJv(),m).bE(0,new B.dJw())
l=A.cl(p,p.$ti.i("J.E"))
u=2
x=7
break
case 5:u=4
k=t.pop()
x=7
break
case 4:x=2
break
case 7:v=B.eJl(l,n,s.c,o)
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$$0,w)},
$S:601}
B.dJv.prototype={
$1(d){var x=J.w(d,"scope_value")
x=x==null?null:J.a2(x)
return x==null?"":x},
$S:66}
B.dJw.prototype={
$1(d){return d.length!==0},
$S:1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.dJx,A.ck)
w(A.c0,[B.dJv,B.dJw])})()
var y={B:A.K("U<@,@>"),E:A.K("Q"),q:A.K("cj<c>"),w:A.K("c"),b:A.K("@"),v:A.K("~")}};
(a=>{a["inDOdoMFzS4zDdjd8iuQ1bfvCOc="]=a.current})($__dart_deferred_initializers__);