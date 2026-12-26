((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
evH(d){var x,w,v,u,t=null,s=J.P(d),r=s.h(d,"tabela_nome")
r=r==null?t:J.a1(r)
if(r==null)r=""
x=s.h(d,"artigo_numero")
x=x==null?t:J.a1(x)
if(x==null)x=""
w=s.h(d,"mode")
w=w==null?t:J.a1(w)
if(w==null)w=""
v=A.c7(s.h(d,"total"))
v=v==null?t:D.l.a8(v)
if(v==null)v=0
u=A.c7(s.h(d,"correct"))
u=u==null?t:D.l.a8(u)
if(u==null)u=0
s=s.h(d,"created_at")
s=s==null?t:J.a1(s)
s=A.e6(s==null?"":s)
return new B.lf(r,x,w,v,u,s==null?new A.aK(Date.now(),0,!1):s)},
dPh(d,e){var x
if(!y.j.b(d))return D.t
x=J.bB(d,new B.b1W(e),y.N).bE(0,new B.b1X())
x=A.G(x,x.$ti.i("J.E"))
return x},
elY(d){var x,w,v=J.P(d),u=v.h(d,"numero")
u=u==null?null:J.a1(u)
if(u==null)u=""
x=v.h(d,"rotulo")
x=x==null?null:J.a1(x)
w=v.h(d,"caput")
w=w==null?null:J.a1(w)
return new B.zN(u,x,w,B.dPh(v.h(d,"paragrafos"),"\xa7"),B.dPh(v.h(d,"incisos"),""),B.dPh(v.h(d,"alineas"),""))},
lf:function lf(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
HP:function HP(d,e){this.b=d
this.c=e},
zN:function zN(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
b1W:function b1W(d){this.a=d},
b1X:function b1X(){},
ad8:function ad8(){},
bJg:function bJg(){},
bJh:function bJh(d){this.a=d}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[124],B)
C=c[630]
B.lf.prototype={}
B.HP.prototype={}
B.zN.prototype={}
B.ad8.prototype={
ga_N(){var x,w
try{x=$.b_().b
x===$&&A.f()
return x}catch(w){return null}},
FH(){var x=0,w=A.l(y.M),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$FH=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=s.ga_N()
m=n
if(m==null)p=null
else{m=m.gaL().e.a
p=m==null?null:m.r}r=p
if(n==null||r==null){v=C.z1
x=1
break}u=4
x=7
return A.b(n.a0("study_sessions").az(0,"id,tabela_nome,artigo_numero,mode,total,correct,created_at").a9("user_id",r.a).ce(0,"created_at",!1).bA(1e4),$async$FH)
case 7:q=e
m=J.bB(q,B.eMI(),y.k)
m=A.G(m,m.$ti.i("at.E"))
v=m
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=C.z1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$FH,w)},
a6R(){var x=0,w=A.l(y.l),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a6R=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=s.ga_N()
m=n
if(m==null)p=null
else{m=m.gaL().e.a
p=m==null?null:m.r}r=p
if(n==null||r==null){v=C.FJ
x=1
break}u=4
m=y.z
x=7
return A.b(n.h_("estatisticas_estudo",A.a5(["p_user_id",r.a],y.N,m),m),$async$a6R)
case 7:q=e
if(!y.j.b(q)){v=C.FJ
x=1
break}m=J.bB(q,new B.bJg(),y.H)
m=A.G(m,m.$ti.i("at.E"))
v=m
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=C.FJ
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$a6R,w)},
Dp(d){return this.bUA(d)},
bUA(d){var x=0,w=A.l(y.G),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Dp=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=s.ga_N()
if(n==null){v=C.PX
x=1
break}u=4
x=7
return A.b(n.a0(d.d).az(0,"numero, rotulo, caput, paragrafos, incisos, alineas").ce(0,"ordem_numero",!0),$async$Dp)
case 7:r=f
p=J.bB(r,B.ecy(),y.A)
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
return A.b(n.a0(d.d).az(0,"numero, rotulo, caput").ce(0,"ordem_numero",!0),$async$Dp)
case 12:q=f
p=J.bB(q,B.ecy(),y.A)
p=A.G(p,p.$ti.i("at.E"))
v=p
x=1
break
u=3
x=11
break
case 9:u=8
l=t.pop()
v=C.PX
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
EU(d,e){return this.c7O(d,e)},
c7O(a1,a2){var x=0,w=A.l(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$EU=A.h(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:e=s.ga_N()
d=e
if(d==null)h=null
else{d=d.gaL().e.a
h=d==null?null:d.r}r=h
if(e==null||r==null){v=!0
x=1
break}if(A.tC(r.z)){v=!0
x=1
break}u=4
x=7
return A.b(e.a0("profiles").az(0,"is_premium, plano").a9("id",r.a).eq(),$async$EU)
case 7:q=a4
d=q
if(!A.dOf(d==null?null:J.w(d,"is_premium"))){d=q
if(d==null)d=null
else{d=J.w(d,"plano")
d=d==null?null:J.a1(d).length!==0}d=d===!0}else d=!0
if(d){v=!0
x=1
break}x=8
return A.b(e.a0("feature_limits").az(0,"feature_key, limit_value, period, enabled").a9("feature_key","mapa_mental").eq(),$async$EU)
case 8:p=a4
if(p==null||!J.B(J.w(p,"enabled"),!0)){v=!0
x=1
break}d=J.w(p,"period")
g=d==null?null:J.a1(d)
o=g==null?"monthly":g
n=new A.aK(Date.now(),0,!1)
m=null
switch(o){case"daily":m=A.dg(A.cH(n),A.cB(n),A.d8(n),0,0,0)
break
case"monthly":m=A.dg(A.cH(n),A.cB(n),1,0,0,0)
break
default:m=A.dg(1970,1,1,0,0,0)
break}l=m
m=e.a0("feature_usage").az(0,"id, ref_key, scope_value, used_at").a9("user_id",r.a).a9("feature_key","mapa_mental")
x=9
return A.b(A.jx(m.eR(m.eU("used_at","gte."+l.cK().c4())),m.$ti.c),$async$EU)
case 9:k=a4
j=a1.d+"_"+a2
i=J.iX(k,new B.bJh(j))
if(!i){m=J.aq(k)
d=A.c7(J.w(p,"limit_value"))
d=d==null?null:D.l.a8(d)
m=m>=(d==null?0:d)}else m=!1
if(m){v=!1
x=1
break}x=!i?10:11
break
case 10:m=y.N
x=12
return A.b(e.a0("feature_usage").ex(0,A.a5(["user_id",r.a,"feature_key","mapa_mental","scope_value",j,"ref_key",j],m,m)),$async$EU)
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
return A.k($async$EU,w)}}
var z=a.updateTypes(["HP(@)","lf(V<c,@>)","zN(V<c,@>)"])
B.b1W.prototype={
$1(d){var x,w,v,u,t
if(y.f.b(d)){x=J.P(d)
w=x.h(d,"numero")
v=w==null?x.h(d,"letra"):w
if(v==null)v=""
w=x.h(d,"texto")
u=w==null?x.h(d,"caput"):w
if(u==null)u=""
t=D.b.q(J.a1(v))
return t.length===0?D.b.q(J.a1(u)):D.b.q(this.a+" "+t+" "+A.n(u))}return D.b.q(J.a1(d))},
$S:24}
B.b1X.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJg.prototype={
$1(d){var x,w,v=A.bR(y.f.a(d),y.N,y.z),u=J.w(v,"tabela_nome"),t=u==null?null:J.a1(u),s=t==null?"":t
u=C.akS.h(0,s)
if(u==null)u=s
x=A.c7(J.w(v,"pct_acerto"))
x=x==null?null:D.l.a8(x)
if(x==null)x=0
w=A.c7(J.w(v,"total_questoes"))
if(w!=null)D.l.a8(w)
w=A.c7(J.w(v,"total_corretas"))
if(w!=null)D.l.a8(w)
w=A.c7(J.w(v,"total_sessoes"))
if(w!=null)D.l.a8(w)
return new B.HP(u,x)},
$S:z+0}
B.bJh.prototype={
$1(d){var x=J.P(d),w=this.a
return J.B(x.h(d,"ref_key"),w)||J.B(x.h(d,"scope_value"),w)},
$S:15};(function installTearOffs(){var x=a._static_1
x(B,"eMI","evH",1)
x(B,"ecy","elY",2)})();(function inheritance(){var x=a.inheritMany
x(A.Q,[B.lf,B.HP,B.zN,B.ad8])
x(A.bY,[B.b1W,B.b1X,B.bJg,B.bJh])})()
var y=(function rtii(){var x=A.K
return{A:x("zN"),H:x("HP"),G:x("L<zN>"),l:x("L<HP>"),M:x("L<lf>"),j:x("L<@>"),f:x("V<@,@>"),k:x("lf"),N:x("c"),y:x("A"),z:x("@")}})();(function constants(){var x=a.makeConstList
C.PX=x([],A.K("q<zN>"))
C.FJ=x([],A.K("q<HP>"))
C.z1=x([],A.K("q<lf>"))
C.d8_={CF88_CONSTITUICAO_FEDERAL:0,CP_CODIGO_PENAL:1,CC_CODIGO_CIVIL:2,CPC_CODIGO_PROCESSO_CIVIL:3,CPP_CODIGO_PROCESSO_PENAL:4,CTN_CODIGO_TRIBUTARIO_NACIONAL:5,CDC_CODIGO_DEFESA_CONSUMIDOR:6,CLT_CONSOLIDACAO_LEIS_TRABALHO:7,CTB_CODIGO_TRANSITO_BRASILEIRO:8,ECA_ESTATUTO_CRIANCA_ADOLESCENTE:9,EI_ESTATUTO_IDOSO:10,EPD_ESTATUTO_PESSOA_DEFICIENCIA:11}
C.akS=new A.a3(C.d8_,["CF/88","C\xf3digo Penal","C\xf3digo Civil","CPC","CPP","CTN","CDC","CLT","CTB","ECA","Est. Idoso","EPD"],A.K("a3<c,c>"))
C.At=new A.t(!0,D.a2,null,null,null,null,10,D.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["85WDHi/7+0oxtZI+Zr5Tqjwnr8Q="]=a.current})($__dart_deferred_initializers__);