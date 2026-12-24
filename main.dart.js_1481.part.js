((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
etL(d){var x,w,v,u,t=null,s=J.P(d),r=s.h(d,"tabela_nome")
r=r==null?t:J.a3(r)
if(r==null)r=""
x=s.h(d,"artigo_numero")
x=x==null?t:J.a3(x)
if(x==null)x=""
w=s.h(d,"mode")
w=w==null?t:J.a3(w)
if(w==null)w=""
v=A.c8(s.h(d,"total"))
v=v==null?t:D.l.a8(v)
if(v==null)v=0
u=A.c8(s.h(d,"correct"))
u=u==null?t:D.l.a8(u)
if(u==null)u=0
s=s.h(d,"created_at")
s=s==null?t:J.a3(s)
s=A.ey(s==null?"":s)
return new B.lf(r,x,w,v,u,s==null?new A.aL(Date.now(),0,!1):s)},
dNu(d,e){var x
if(!y.j.b(d))return D.r
x=J.bC(d,new B.b1x(e),y.N).bE(0,new B.b1y())
x=A.G(x,x.$ti.i("K.E"))
return x},
ek3(d){var x,w,v=J.P(d),u=v.h(d,"numero")
u=u==null?null:J.a3(u)
if(u==null)u=""
x=v.h(d,"rotulo")
x=x==null?null:J.a3(x)
w=v.h(d,"caput")
w=w==null?null:J.a3(w)
return new B.zO(u,x,w,B.dNu(v.h(d,"paragrafos"),"\xa7"),B.dNu(v.h(d,"incisos"),""),B.dNu(v.h(d,"alineas"),""))},
lf:function lf(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
HK:function HK(d,e){this.b=d
this.c=e},
zO:function zO(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b1x:function b1x(d){this.a=d},
b1y:function b1y(){},
acZ:function acZ(){},
bIp:function bIp(){},
bIq:function bIq(d){this.a=d}},C,E
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[124],B)
C=c[633]
E=c[205]
B.lf.prototype={}
B.HK.prototype={}
B.zO.prototype={}
B.acZ.prototype={
ga_U(){var x,w
try{x=$.b1().b
x===$&&A.f()
return x}catch(w){return null}},
FP(){var x=0,w=A.l(y.M),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$FP=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=s.ga_U()
m=n
if(m==null)p=null
else{m=m.gaN().e.a
p=m==null?null:m.r}r=p
if(n==null||r==null){v=C.yN
x=1
break}u=4
x=7
return A.b(n.a0("study_sessions").aD(0,"id,tabela_nome,artigo_numero,mode,total,correct,created_at").aa("user_id",r.a).cb(0,"created_at",!1).bD(1e4),$async$FP)
case 7:q=e
m=J.bC(q,B.eKx(),y.k)
m=A.G(m,m.$ti.i("at.E"))
v=m
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=C.yN
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$FP,w)},
a6T(){var x=0,w=A.l(y.l),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a6T=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=s.ga_U()
m=n
if(m==null)p=null
else{m=m.gaN().e.a
p=m==null?null:m.r}r=p
if(n==null||r==null){v=C.Ff
x=1
break}u=4
m=y.z
x=7
return A.b(n.h4("estatisticas_estudo",A.a5(["p_user_id",r.a],y.N,m),m),$async$a6T)
case 7:q=e
if(!y.j.b(q)){v=C.Ff
x=1
break}m=J.bC(q,new B.bIp(),y.H)
m=A.G(m,m.$ti.i("at.E"))
v=m
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=C.Ff
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$a6T,w)},
Dp(d){return this.bUv(d)},
bUv(d){var x=0,w=A.l(y.G),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Dp=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=s.ga_U()
if(n==null){v=C.PA
x=1
break}u=4
x=7
return A.b(n.a0(d.d).aD(0,"numero, rotulo, caput, paragrafos, incisos, alineas").cb(0,"ordem_numero",!0),$async$Dp)
case 7:r=f
p=J.bC(r,B.eaA(),y.A)
p=A.G(p,p.$ti.i("at.E"))
v=p
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
u=9
x=12
return A.b(n.a0(d.d).aD(0,"numero, rotulo, caput").cb(0,"ordem_numero",!0),$async$Dp)
case 12:q=f
p=J.bC(q,B.eaA(),y.A)
p=A.G(p,p.$ti.i("at.E"))
v=p
x=1
break
u=3
x=11
break
case 9:u=8
l=t.pop()
v=C.PA
x=1
break
x=11
break
case 8:x=3
break
case 11:x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Dp,w)},
EZ(d,e){return this.c7L(d,e)},
c7L(a1,a2){var x=0,w=A.l(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$EZ=A.h(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:e=s.ga_U()
d=e
if(d==null)h=null
else{d=d.gaN().e.a
h=d==null?null:d.r}r=h
if(e==null||r==null){v=!0
x=1
break}if(A.vf(r.z)){v=!0
x=1
break}u=4
x=7
return A.b(e.a0("profiles").aD(0,"is_premium, plano").aa("id",r.a).f_(),$async$EZ)
case 7:q=a4
d=q
if(!E.dVv(d==null?null:J.w(d,"is_premium"))){d=q
if(d==null)d=null
else{d=J.w(d,"plano")
d=d==null?null:J.a3(d).length!==0}d=d===!0}else d=!0
if(d){v=!0
x=1
break}x=8
return A.b(e.a0("feature_limits").aD(0,"feature_key, limit_value, period, enabled").aa("feature_key","mapa_mental").f_(),$async$EZ)
case 8:p=a4
if(p==null||!J.A(J.w(p,"enabled"),!0)){v=!0
x=1
break}d=J.w(p,"period")
g=d==null?null:J.a3(d)
o=g==null?"monthly":g
n=new A.aL(Date.now(),0,!1)
m=null
switch(o){case"daily":m=A.di(A.cH(n),A.cB(n),A.d9(n),0,0,0)
break
case"monthly":m=A.di(A.cH(n),A.cB(n),1,0,0,0)
break
default:m=A.di(1970,1,1,0,0,0)
break}l=m
m=e.a0("feature_usage").aD(0,"id, ref_key, scope_value, used_at").aa("user_id",r.a).aa("feature_key","mapa_mental")
x=9
return A.b(A.jy(m.eE(m.eF("used_at","gte."+l.cU().c4())),m.$ti.c),$async$EZ)
case 9:k=a4
j=a1.d+"_"+a2
i=J.jq(k,new B.bIq(j))
if(!i){m=J.aq(k)
d=A.c8(J.w(p,"limit_value"))
d=d==null?null:D.l.a8(d)
m=m>=(d==null?0:d)}else m=!1
if(m){v=!1
x=1
break}x=!i?10:11
break
case 10:m=y.N
x=12
return A.b(e.a0("feature_usage").eC(0,A.a5(["user_id",r.a,"feature_key","mapa_mental","scope_value",j,"ref_key",j],m,m)),$async$EZ)
case 12:case 11:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
a0=t.pop()
v=!0
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$EZ,w)}}
var z=a.updateTypes(["HK(@)","lf(U<c,@>)","zO(U<c,@>)"])
B.b1x.prototype={
$1(d){var x,w,v,u,t
if(y.f.b(d)){x=J.P(d)
w=x.h(d,"numero")
v=w==null?x.h(d,"letra"):w
if(v==null)v=""
w=x.h(d,"texto")
u=w==null?x.h(d,"caput"):w
if(u==null)u=""
t=D.b.q(J.a3(v))
return t.length===0?D.b.q(J.a3(u)):D.b.q(this.a+" "+t+" "+A.n(u))}return D.b.q(J.a3(d))},
$S:24}
B.b1y.prototype={
$1(d){return d.length!==0},
$S:1}
B.bIp.prototype={
$1(d){var x,w,v=A.bT(y.f.a(d),y.N,y.z),u=J.w(v,"tabela_nome"),t=u==null?null:J.a3(u),s=t==null?"":t
u=C.al8.h(0,s)
if(u==null)u=s
x=A.c8(J.w(v,"pct_acerto"))
x=x==null?null:D.l.a8(x)
if(x==null)x=0
w=A.c8(J.w(v,"total_questoes"))
if(w!=null)D.l.a8(w)
w=A.c8(J.w(v,"total_corretas"))
if(w!=null)D.l.a8(w)
w=A.c8(J.w(v,"total_sessoes"))
if(w!=null)D.l.a8(w)
return new B.HK(u,x)},
$S:z+0}
B.bIq.prototype={
$1(d){var x=J.P(d),w=this.a
return J.A(x.h(d,"ref_key"),w)||J.A(x.h(d,"scope_value"),w)},
$S:14};(function installTearOffs(){var x=a._static_1
x(B,"eKx","etL",1)
x(B,"eaA","ek3",2)})();(function inheritance(){var x=a.inheritMany
x(A.Q,[B.lf,B.HK,B.zO,B.acZ])
x(A.bV,[B.b1x,B.b1y,B.bIp,B.bIq])})()
var y=(function rtii(){var x=A.J
return{A:x("zO"),H:x("HK"),G:x("L<zO>"),l:x("L<HK>"),M:x("L<lf>"),j:x("L<@>"),f:x("U<@,@>"),k:x("lf"),N:x("c"),y:x("C"),z:x("@")}})();(function constants(){var x=a.makeConstList
C.PA=x([],A.J("q<zO>"))
C.Ff=x([],A.J("q<HK>"))
C.yN=x([],A.J("q<lf>"))
C.d9b={CF88_CONSTITUICAO_FEDERAL:0,CP_CODIGO_PENAL:1,CC_CODIGO_CIVIL:2,CPC_CODIGO_PROCESSO_CIVIL:3,CPP_CODIGO_PROCESSO_PENAL:4,CTN_CODIGO_TRIBUTARIO_NACIONAL:5,CDC_CODIGO_DEFESA_CONSUMIDOR:6,CLT_CONSOLIDACAO_LEIS_TRABALHO:7,CTB_CODIGO_TRANSITO_BRASILEIRO:8,ECA_ESTATUTO_CRIANCA_ADOLESCENTE:9,EI_ESTATUTO_IDOSO:10,EPD_ESTATUTO_PESSOA_DEFICIENCIA:11}
C.al8=new A.a1(C.d9b,["CF/88","C\xf3digo Penal","C\xf3digo Civil","CPC","CPP","CTN","CDC","CLT","CTB","ECA","Est. Idoso","EPD"],A.J("a1<c,c>"))
C.Ag=new A.o(!0,D.a2,null,null,null,null,10,D.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["ksGkTCnHo1ZN2ZW15ZuThNo5OpQ="]=a.current})($__dart_deferred_initializers__);