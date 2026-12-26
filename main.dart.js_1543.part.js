((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
eLq(d){var x,w,v,u,t=null,s=J.S(d),r=s.h(d,"tabela_nome")
r=r==null?t:J.a0(r)
if(r==null)r=""
x=s.h(d,"artigo_numero")
x=x==null?t:J.a0(x)
if(x==null)x=""
w=s.h(d,"mode")
w=w==null?t:J.a0(w)
if(w==null)w=""
v=A.c9(s.h(d,"total"))
v=v==null?t:D.k.aa(v)
if(v==null)v=0
u=A.c9(s.h(d,"correct"))
u=u==null?t:D.k.aa(u)
if(u==null)u=0
s=s.h(d,"created_at")
s=s==null?t:J.a0(s)
s=A.ej(s==null?"":s)
return new B.lx(r,x,w,v,u,s==null?new A.aN(Date.now(),0,!1):s)},
e3l(d,e){var x
if(!y.j.b(d))return D.u
x=J.bI(d,new B.b9l(e),y.N).bK(0,new B.b9m())
x=A.I(x,x.$ti.i("L.E"))
return x},
eBD(d){var x,w,v=J.S(d),u=v.h(d,"numero")
u=u==null?null:J.a0(u)
if(u==null)u=""
x=v.h(d,"rotulo")
x=x==null?null:J.a0(x)
w=v.h(d,"caput")
w=w==null?null:J.a0(w)
return new B.Au(u,x,w,B.e3l(v.h(d,"paragrafos"),"\xa7"),B.e3l(v.h(d,"incisos"),""),B.e3l(v.h(d,"alineas"),""))},
lx:function lx(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
IK:function IK(d,e){this.b=d
this.c=e},
Au:function Au(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b9l:function b9l(d){this.a=d},
b9m:function b9m(){},
afM:function afM(){},
bRu:function bRu(){},
bRv:function bRv(d){this.a=d}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[140],B)
C=c[730]
B.lx.prototype={}
B.IK.prototype={}
B.Au.prototype={}
B.afM.prototype={
ga1h(){var x,w
try{x=$.b5().b
x===$&&A.e()
return x}catch(w){return null}},
Go(){var x=0,w=A.m(y.M),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Go=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=s.ga1h()
m=n
if(m==null)p=null
else{m=m.gaO().e.a
p=m==null?null:m.r}r=p
if(n==null||r==null){v=C.zi
x=1
break}u=4
x=7
return A.b(n.a3("study_sessions").aB(0,"id,tabela_nome,artigo_numero,mode,total,correct,created_at").ab("user_id",r.a).cl(0,"created_at",!1).bH(1e4),$async$Go)
case 7:q=e
m=J.bI(q,B.f1M(),y.k)
m=A.I(m,m.$ti.i("at.E"))
v=m
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=C.zi
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Go,w)},
a8K(){var x=0,w=A.m(y.l),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a8K=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=s.ga1h()
m=n
if(m==null)p=null
else{m=m.gaO().e.a
p=m==null?null:m.r}r=p
if(n==null||r==null){v=C.G0
x=1
break}u=4
m=y.z
x=7
return A.b(n.h7("estatisticas_estudo",A.a6(["p_user_id",r.a],y.N,m),m),$async$a8K)
case 7:q=e
if(!y.j.b(q)){v=C.G0
x=1
break}m=J.bI(q,new B.bRu(),y.H)
m=A.I(m,m.$ti.i("at.E"))
v=m
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=C.G0
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a8K,w)},
E2(d){return this.c_D(d)},
c_D(d){var x=0,w=A.m(y.G),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$E2=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=s.ga1h()
if(n==null){v=C.QC
x=1
break}u=4
x=7
return A.b(n.a3(d.d).aB(0,"numero, rotulo, caput, paragrafos, incisos, alineas").cl(0,"ordem_numero",!0),$async$E2)
case 7:r=f
p=J.bI(r,B.es6(),y.A)
p=A.I(p,p.$ti.i("at.E"))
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
return A.b(n.a3(d.d).aB(0,"numero, rotulo, caput").cl(0,"ordem_numero",!0),$async$E2)
case 12:q=f
p=J.bI(q,B.es6(),y.A)
p=A.I(p,p.$ti.i("at.E"))
v=p
x=1
break
u=3
x=11
break
case 9:u=8
l=t.pop()
v=C.QC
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
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$E2,w)},
FB(d,e){return this.ced(d,e)},
ced(a1,a2){var x=0,w=A.m(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$FB=A.i(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:e=s.ga1h()
d=e
if(d==null)h=null
else{d=d.gaO().e.a
h=d==null?null:d.r}r=h
if(e==null||r==null){v=!0
x=1
break}if(A.ua(r.z)){v=!0
x=1
break}u=4
x=7
return A.b(e.a3("profiles").aB(0,"is_premium, plano").ab("id",r.a).ev(),$async$FB)
case 7:q=a4
d=q
if(!A.e2f(d==null?null:J.w(d,"is_premium"))){d=q
if(d==null)d=null
else{d=J.w(d,"plano")
d=d==null?null:J.a0(d).length!==0}d=d===!0}else d=!0
if(d){v=!0
x=1
break}x=8
return A.b(e.a3("feature_limits").aB(0,"feature_key, limit_value, period, enabled").ab("feature_key","mapa_mental").ev(),$async$FB)
case 8:p=a4
if(p==null||!J.D(J.w(p,"enabled"),!0)){v=!0
x=1
break}d=J.w(p,"period")
g=d==null?null:J.a0(d)
o=g==null?"monthly":g
n=new A.aN(Date.now(),0,!1)
m=null
switch(o){case"daily":m=A.du(A.cW(n),A.cO(n),A.dk(n),0,0,0)
break
case"monthly":m=A.du(A.cW(n),A.cO(n),1,0,0,0)
break
default:m=A.du(1970,1,1,0,0,0)
break}l=m
m=e.a3("feature_usage").aB(0,"id, ref_key, scope_value, used_at").ab("user_id",r.a).ab("feature_key","mapa_mental")
x=9
return A.b(A.jQ(m.f6(m.f9("used_at","gte."+l.d4().cd())),m.$ti.c),$async$FB)
case 9:k=a4
j=a1.d+"_"+a2
i=J.jg(k,new B.bRv(j))
if(!i){m=J.aq(k)
d=A.c9(J.w(p,"limit_value"))
d=d==null?null:D.k.aa(d)
m=m>=(d==null?0:d)}else m=!1
if(m){v=!1
x=1
break}x=!i?10:11
break
case 10:m=y.N
x=12
return A.b(e.a3("feature_usage").eM(0,A.a6(["user_id",r.a,"feature_key","mapa_mental","scope_value",j,"ref_key",j],m,m)),$async$FB)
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
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$FB,w)}}
var z=a.updateTypes(["IK(@)","lx(X<c,@>)","Au(X<c,@>)"])
B.b9l.prototype={
$1(d){var x,w,v,u,t
if(y.f.b(d)){x=J.S(d)
w=x.h(d,"numero")
v=w==null?x.h(d,"letra"):w
if(v==null)v=""
w=x.h(d,"texto")
u=w==null?x.h(d,"caput"):w
if(u==null)u=""
t=D.b.q(J.a0(v))
return t.length===0?D.b.q(J.a0(u)):D.b.q(this.a+" "+t+" "+A.n(u))}return D.b.q(J.a0(d))},
$S:25}
B.b9m.prototype={
$1(d){return d.length!==0},
$S:1}
B.bRu.prototype={
$1(d){var x,w,v=A.bX(y.f.a(d),y.N,y.z),u=J.w(v,"tabela_nome"),t=u==null?null:J.a0(u),s=t==null?"":t
u=C.amm.h(0,s)
if(u==null)u=s
x=A.c9(J.w(v,"pct_acerto"))
x=x==null?null:D.k.aa(x)
if(x==null)x=0
w=A.c9(J.w(v,"total_questoes"))
if(w!=null)D.k.aa(w)
w=A.c9(J.w(v,"total_corretas"))
if(w!=null)D.k.aa(w)
w=A.c9(J.w(v,"total_sessoes"))
if(w!=null)D.k.aa(w)
return new B.IK(u,x)},
$S:z+0}
B.bRv.prototype={
$1(d){var x=J.S(d),w=this.a
return J.D(x.h(d,"ref_key"),w)||J.D(x.h(d,"scope_value"),w)},
$S:16};(function installTearOffs(){var x=a._static_1
x(B,"f1M","eLq",1)
x(B,"es6","eBD",2)})();(function inheritance(){var x=a.inheritMany
x(A.T,[B.lx,B.IK,B.Au,B.afM])
x(A.bA,[B.b9l,B.b9m,B.bRu,B.bRv])})()
var y=(function rtii(){var x=A.G
return{A:x("Au"),H:x("IK"),G:x("O<Au>"),l:x("O<IK>"),M:x("O<lx>"),j:x("O<@>"),f:x("X<@,@>"),k:x("lx"),N:x("c"),y:x("C"),z:x("@")}})();(function constants(){var x=a.makeConstList
C.QC=x([],A.G("o<Au>"))
C.G0=x([],A.G("o<IK>"))
C.zi=x([],A.G("o<lx>"))
C.dgJ={CF88_CONSTITUICAO_FEDERAL:0,CP_CODIGO_PENAL:1,CC_CODIGO_CIVIL:2,CPC_CODIGO_PROCESSO_CIVIL:3,CPP_CODIGO_PROCESSO_PENAL:4,CTN_CODIGO_TRIBUTARIO_NACIONAL:5,CDC_CODIGO_DEFESA_CONSUMIDOR:6,CLT_CONSOLIDACAO_LEIS_TRABALHO:7,CTB_CODIGO_TRANSITO_BRASILEIRO:8,ECA_ESTATUTO_CRIANCA_ADOLESCENTE:9,EI_ESTATUTO_IDOSO:10,EPD_ESTATUTO_PESSOA_DEFICIENCIA:11}
C.amm=new A.a4(C.dgJ,["CF/88","C\xf3digo Penal","C\xf3digo Civil","CPC","CPP","CTN","CDC","CLT","CTB","ECA","Est. Idoso","EPD"],A.G("a4<c,c>"))
C.AJ=new A.u(!0,D.a4,null,null,null,null,10,D.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["WxrDEo19EXr/r5Fd2etqvS4BGDU="]=a.current})($__dart_deferred_initializers__);