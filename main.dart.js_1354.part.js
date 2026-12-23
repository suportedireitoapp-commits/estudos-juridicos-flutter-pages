((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={
eeK(d){var x,w,v,u,t=null,s=J.R(d),r=s.h(d,"tabela_nome")
r=r==null?t:J.a7(r)
if(r==null)r=""
x=s.h(d,"artigo_numero")
x=x==null?t:J.a7(x)
if(x==null)x=""
w=s.h(d,"mode")
w=w==null?t:J.a7(w)
if(w==null)w=""
v=A.cc(s.h(d,"total"))
v=v==null?t:D.l.a9(v)
if(v==null)v=0
u=A.cc(s.h(d,"correct"))
u=u==null?t:D.l.a9(u)
if(u==null)u=0
s=s.h(d,"created_at")
s=s==null?t:J.a7(s)
s=A.eX(s==null?"":s)
return new B.kV(r,x,w,v,u,s==null?new A.aQ(Date.now(),0,!1):s)},
dzE(d,e){var x
if(!y.j.b(d))return D.u
x=J.bC(d,new B.aZi(e),y.N).bC(0,new B.aZj())
x=A.G(x,x.$ti.i("M.E"))
return x},
e59(d){var x,w,v=J.R(d),u=v.h(d,"numero")
u=u==null?null:J.a7(u)
if(u==null)u=""
x=v.h(d,"rotulo")
x=x==null?null:J.a7(x)
w=v.h(d,"caput")
w=w==null?null:J.a7(w)
return new B.yX(u,x,w,B.dzE(v.h(d,"paragrafos"),"\xa7"),B.dzE(v.h(d,"incisos"),""),B.dzE(v.h(d,"alineas"),""))},
kV:function kV(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
Gs:function Gs(d,e){this.b=d
this.c=e},
yX:function yX(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
aZi:function aZi(d){this.a=d},
aZj:function aZj(){},
ab6:function ab6(){},
bEl:function bEl(){},
bEm:function bEm(d){this.a=d}},C,E
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[118],B)
C=c[597]
E=c[204]
B.kV.prototype={}
B.Gs.prototype={}
B.yX.prototype={}
B.ab6.prototype={
gZz(){var x,w
try{x=$.bb().b
x===$&&A.f()
return x}catch(w){return null}},
F1(){var x=0,w=A.l(y.M),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$F1=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=s.gZz()
m=n
if(m==null)p=null
else{m=m.gaL().e.a
p=m==null?null:m.r}r=p
if(n==null||r==null){v=C.yC
x=1
break}u=4
x=7
return A.b(n.a1("study_sessions").aI(0,"id,tabela_nome,artigo_numero,mode,total,correct,created_at").ac("user_id",r.a).cf(0,"created_at",!1).bR(1e4),$async$F1)
case 7:q=e
m=J.bC(q,B.ev4(),y.k)
m=A.G(m,m.$ti.i("as.E"))
v=m
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=C.yC
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$F1,w)},
a5g(){var x=0,w=A.l(y.l),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$a5g=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=s.gZz()
m=n
if(m==null)p=null
else{m=m.gaL().e.a
p=m==null?null:m.r}r=p
if(n==null||r==null){v=C.Ev
x=1
break}u=4
m=y.z
x=7
return A.b(n.it("estatisticas_estudo",A.a4(["p_user_id",r.a],y.N,m),m),$async$a5g)
case 7:q=e
if(!y.j.b(q)){v=C.Ev
x=1
break}m=J.bC(q,new B.bEl(),y.H)
m=A.G(m,m.$ti.i("as.E"))
v=m
x=1
break
u=2
x=6
break
case 4:u=3
l=t.pop()
v=C.Ev
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$a5g,w)},
CH(d){return this.bPQ(d)},
bPQ(d){var x=0,w=A.l(y.G),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$CH=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=s.gZz()
if(n==null){v=C.Ot
x=1
break}u=4
x=7
return A.b(n.a1(d.d).aI(0,"numero, rotulo, caput, paragrafos, incisos, alineas").cf(0,"ordem_numero",!0),$async$CH)
case 7:r=f
p=J.bC(r,B.dX_(),y.A)
p=A.G(p,p.$ti.i("as.E"))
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
return A.b(n.a1(d.d).aI(0,"numero, rotulo, caput").cf(0,"ordem_numero",!0),$async$CH)
case 12:q=f
p=J.bC(q,B.dX_(),y.A)
p=A.G(p,p.$ti.i("as.E"))
v=p
x=1
break
u=3
x=11
break
case 9:u=8
l=t.pop()
v=C.Ot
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
return A.k($async$CH,w)},
Ee(d,e){return this.c2S(d,e)},
c2S(a1,a2){var x=0,w=A.l(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$Ee=A.h(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:e=s.gZz()
d=e
if(d==null)h=null
else{d=d.gaL().e.a
h=d==null?null:d.r}r=h
if(e==null||r==null){v=!0
x=1
break}if(A.wm(r.z)){v=!0
x=1
break}u=4
x=7
return A.b(e.a1("profiles").aI(0,"is_premium, plano").ac("id",r.a).f9(),$async$Ee)
case 7:q=a4
d=q
if(!E.dHv(d==null?null:J.x(d,"is_premium"))){d=q
if(d==null)d=null
else{d=J.x(d,"plano")
d=d==null?null:J.a7(d).length!==0}d=d===!0}else d=!0
if(d){v=!0
x=1
break}x=8
return A.b(e.a1("feature_limits").aI(0,"feature_key, limit_value, period, enabled").ac("feature_key","mapa_mental").f9(),$async$Ee)
case 8:p=a4
if(p==null||!J.z(J.x(p,"enabled"),!0)){v=!0
x=1
break}d=J.x(p,"period")
g=d==null?null:J.a7(d)
o=g==null?"monthly":g
n=new A.aQ(Date.now(),0,!1)
m=null
switch(o){case"daily":m=A.e3(A.dd(n),A.da(n),A.ea(n),0,0,0)
break
case"monthly":m=A.e3(A.dd(n),A.da(n),1,0,0,0)
break
default:m=A.e3(1970,1,1,0,0,0)
break}l=m
m=e.a1("feature_usage").aI(0,"id, ref_key, scope_value, used_at").ac("user_id",r.a).ac("feature_key","mapa_mental")
x=9
return A.b(A.kw(m.hL(m.hQ("used_at","gte."+l.dA().cc())),m.$ti.c),$async$Ee)
case 9:k=a4
j=a1.d+"_"+a2
i=J.iI(k,new B.bEm(j))
if(!i){m=J.at(k)
d=A.cc(J.x(p,"limit_value"))
d=d==null?null:D.l.a9(d)
m=m>=(d==null?0:d)}else m=!1
if(m){v=!1
x=1
break}x=!i?10:11
break
case 10:m=y.N
x=12
return A.b(e.a1("feature_usage").ez(0,A.a4(["user_id",r.a,"feature_key","mapa_mental","scope_value",j,"ref_key",j],m,m)),$async$Ee)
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
return A.k($async$Ee,w)}}
var z=a.updateTypes(["Gs(@)","kV(U<c,@>)","yX(U<c,@>)"])
B.aZi.prototype={
$1(d){var x,w,v,u,t
if(y.f.b(d)){x=J.R(d)
w=x.h(d,"numero")
v=w==null?x.h(d,"letra"):w
if(v==null)v=""
w=x.h(d,"texto")
u=w==null?x.h(d,"caput"):w
if(u==null)u=""
t=D.b.u(J.a7(v))
return t.length===0?D.b.u(J.a7(u)):D.b.u(this.a+" "+t+" "+A.n(u))}return D.b.u(J.a7(d))},
$S:23}
B.aZj.prototype={
$1(d){return d.length!==0},
$S:1}
B.bEl.prototype={
$1(d){var x,w,v=A.c5(y.f.a(d),y.N,y.z),u=J.x(v,"tabela_nome"),t=u==null?null:J.a7(u),s=t==null?"":t
u=C.aji.h(0,s)
if(u==null)u=s
x=A.cc(J.x(v,"pct_acerto"))
x=x==null?null:D.l.a9(x)
if(x==null)x=0
w=A.cc(J.x(v,"total_questoes"))
if(w!=null)D.l.a9(w)
w=A.cc(J.x(v,"total_corretas"))
if(w!=null)D.l.a9(w)
w=A.cc(J.x(v,"total_sessoes"))
if(w!=null)D.l.a9(w)
return new B.Gs(u,x)},
$S:z+0}
B.bEm.prototype={
$1(d){var x=J.R(d),w=this.a
return J.z(x.h(d,"ref_key"),w)||J.z(x.h(d,"scope_value"),w)},
$S:21};(function installTearOffs(){var x=a._static_1
x(B,"ev4","eeK",1)
x(B,"dX_","e59",2)})();(function inheritance(){var x=a.inheritMany
x(A.P,[B.kV,B.Gs,B.yX,B.ab6])
x(A.bV,[B.aZi,B.aZj,B.bEl,B.bEm])})()
var y=(function rtii(){var x=A.H
return{A:x("yX"),H:x("Gs"),G:x("L<yX>"),l:x("L<Gs>"),M:x("L<kV>"),j:x("L<@>"),f:x("U<@,@>"),k:x("kV"),N:x("c"),y:x("A"),z:x("@")}})();(function constants(){var x=a.makeConstList
C.Ot=x([],A.H("r<yX>"))
C.Ev=x([],A.H("r<Gs>"))
C.yC=x([],A.H("r<kV>"))
C.d4J={CF88_CONSTITUICAO_FEDERAL:0,CP_CODIGO_PENAL:1,CC_CODIGO_CIVIL:2,CPC_CODIGO_PROCESSO_CIVIL:3,CPP_CODIGO_PROCESSO_PENAL:4,CTN_CODIGO_TRIBUTARIO_NACIONAL:5,CDC_CODIGO_DEFESA_CONSUMIDOR:6,CLT_CONSOLIDACAO_LEIS_TRABALHO:7,CTB_CODIGO_TRANSITO_BRASILEIRO:8,ECA_ESTATUTO_CRIANCA_ADOLESCENTE:9,EI_ESTATUTO_IDOSO:10,EPD_ESTATUTO_PESSOA_DEFICIENCIA:11}
C.aji=new A.a_(C.d4J,["CF/88","C\xf3digo Penal","C\xf3digo Civil","CPC","CPP","CTN","CDC","CLT","CTB","ECA","Est. Idoso","EPD"],A.H("a_<c,c>"))
C.A2=new A.o(!0,D.a0,null,null,null,null,10,D.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["L1LmRZJTxZem6GXA5iNJG/4P2Dg="]=a.current})($__dart_deferred_initializers__);