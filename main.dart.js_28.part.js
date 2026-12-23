((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,C={
dM6(d){if(y.P.b(d))return d
if(y.f.b(d))return J.m6(d,new C.dfd(),y.N,y.z)
return B.D(y.N,y.z)},
eew(d){var x
if(!y.j.b(d))return A.bI
x=J.by(d,C.egP(),y.P)
x=B.B(x,x.$ti.i("aq.E"))
x.$flags=1
return x},
dLM(d){var x
if(typeof d=="number")return A.l.ad(d)
x=B.bn(B.m(d==null?"":d),null)
return x==null?0:x},
m1(d,e){var x=A.b.u(B.m(d==null?"":d))
return x.length===0||x==="null"?e:x},
dwf(d){var x
if(y.k.b(d))return d.iM()
x=B.f3(B.m(d==null?"":d))
return x==null?null:x.iM()},
dL7(d){var x=C.dwf(d)
if(x==null)return"Sem registro"
return A.b.aS(A.m.n(x.ges()),2,"0")+"/"+A.b.aS(A.m.n(x.ge7()),2,"0")+"/"+x.gdY()},
eeR(d){var x,w=J.O(d),v=C.m1(w.h(d,"nome"),"")
if(v.length!==0)return v
x=C.m1(w.h(d,"email"),"")
return A.b.k(x,"@")?A.c.gP(x.split("@")):"Sem nome"},
edO(d){var x=A.b.ek(A.b.u(d),B.Q("\\s+",!0,!1,!1,!1))
if(x.length===0||A.c.gP(x).length===0)return"?"
if(x.length===1)return A.c.gP(x)[0].toUpperCase()
return(A.c.gP(x)[0]+A.c.gan(x)[0]).toUpperCase()},
ep_(d){var x=C.m1(d,"Premium"),w=x.toLowerCase()
if(A.b.k(w,"vital"))return"Vital\xedcio"
if(A.b.k(w,"anual")||A.b.k(w,"annual")||A.b.k(w,"year"))return"Anual"
if(A.b.k(w,"mensal")||A.b.k(w,"monthly")||A.b.k(w,"month"))return"Mensal"
if(A.b.k(w,"trial")||A.b.k(w,"teste"))return"Teste"
return B.a4(x,"_"," ")},
ep3(d){var x,w=C.m1(d,"").toLowerCase()
A:{x="Ativo"
if("active"===w||"ativo"===w||"ativa"===w||"paid"===w||"pago"===w)break A
if("trialing"===w||"trial"===w){x="Em teste"
break A}if("cancel_at_period_end"===w){x="Cancelado, acesso at\xe9 o fim"
break A}if("canceled"===w||"cancelled"===w||"cancelada"===w||"cancelado"===w){x="Cancelado"
break A}if("expired"===w||"expirada"===w||"expirado"===w){x="Expirado"
break A}if("overdue"===w||"vencida"===w||"vencido"===w){x="Vencido"
break A}if("refunded"===w||"estornada"===w||"estornado"===w){x="Estornado"
break A}if("chargeback"===w){x="Chargeback"
break A}if("in_grace"===w||"subscription_state_in_grace_period"===w){x="Per\xedodo de toler\xe2ncia"
break A}if("subscription_state_active"===w)break A
if(""===w){x="Situa\xe7\xe3o n\xe3o informada"
break A}x=C.m1(d,"")
x=B.a4(x,"_"," ")
break A}return x},
eoZ(d){var x,w=C.m1(d,"").toLowerCase()
A:{if("asaas"===w){x="Asaas"
break A}if("play"===w||"google play"===w||"play_subscriptions"===w){x="Google Play"
break A}if("apple"===w||"app store"===w||"apple_subscriptions"===w){x="App Store"
break A}if("presente"===w){x="Presente"
break A}if("vitalicio_pagamento"===w){x="Vital\xedcio pago"
break A}if("perfil"===w){x="Premium no perfil"
break A}if("importado"===w){x="Importado"
break A}if(""===w){x="Origem n\xe3o informada"
break A}x=C.m1(d,"")
x=B.a4(x,"_"," ")
break A}return x},
ep1(d){var x,w,v,u,t=J.O(d)
if(A.b.k(C.m1(t.h(d,"cliente_plano"),C.m1(t.h(d,"plano"),"")).toLowerCase(),"vital"))return"Sem renova\xe7\xe3o, vital\xedcio"
x=t.h(d,"cliente_renovacao_em")
w=C.dwf(x==null?t.h(d,"cliente_fim_em"):x)
if(w==null)return"Renova\xe7\xe3o sem registro"
v=C.dL7(w)
x=t.h(d,"cliente_cancel_at_period_end")
u=J.f9(x)
if(u.q(x,!0)||u.q(x,1)||B.m(x).toLowerCase()==="true"||C.m1(t.h(d,"cliente_status"),"").toLowerCase()==="cancel_at_period_end")return"N\xe3o renova, acesso at\xe9 "+v
t=Date.now()
if(w.pt(new B.aU(t,0,!1)))return"Per\xedodo terminou em "+v
return"Renova em "+v},
ed7(d){var x,w,v,u,t
for(x=J.O(d),w=0;w<5;++w){v=x.h(d,E.a3G[w])
u=A.b.u(B.m(v==null?"":v))
t=u.length===0||u==="null"?"":u
if(A.b.S(t,"http"))return t}return""},
efm(d){var x
switch(C.m1(J.w(d,"provider"),"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
dM7(d){var x=B.m(d)
if(A.b.k(x,"PGRST202")||A.b.k(x,"404")||A.b.k(x,"Could not find the function"))return"A fun\xe7\xe3o Clientes ainda n\xe3o foi ativada no servidor. A migration 027 precisa rodar no banco do Estudos."
if(A.b.k(x,"admin_required")||A.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(A.b.k(x,"Failed host lookup")||A.b.k(x,"SocketException")||A.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os clientes agora."},
e6k(){return new C.Hc(null)},
dfd:function dfd(){},
Hc:function Hc(d){this.a=d},
ahA:function ahA(d,e){var _=this
_.d=d
_.e=null
_.f=e
_.r=0
_.w=""
_.x="todos"
_.y=null
_.z=!0
_.as=_.Q=!1
_.c=_.a=null},
crP:function crP(d,e){this.a=d
this.b=e},
crQ:function crQ(d){this.a=d},
crR:function crR(d){this.a=d},
crV:function crV(d,e){this.a=d
this.b=e},
crW:function crW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crX:function crX(d,e,f){this.a=d
this.b=e
this.c=f},
crT:function crT(){},
crU:function crU(d,e){this.a=d
this.b=e},
crS:function crS(d,e){this.a=d
this.b=e},
crO:function crO(d,e){this.a=d
this.b=e},
cs4:function cs4(d){this.a=d},
cs5:function cs5(d){this.a=d},
cs6:function cs6(d){this.a=d},
cs3:function cs3(d,e){this.a=d
this.b=e},
crZ:function crZ(d){this.a=d},
crY:function crY(d){this.a=d},
cs_:function cs_(d,e){this.a=d
this.b=e},
cs0:function cs0(d){this.a=d},
cs1:function cs1(d,e){this.a=d
this.b=e},
cs2:function cs2(d){this.a=d},
aCI:function aCI(d,e,f){this.c=d
this.d=e
this.a=f},
bOZ:function bOZ(){},
aF8:function aF8(d,e,f){this.c=d
this.d=e
this.a=f},
ajs:function ajs(d,e,f){this.c=d
this.d=e
this.a=f}},D,H,E,F,G
J=c[1]
B=c[0]
A=c[2]
C=a.updateHolder(c[12],C)
D=c[35]
H=c[27]
E=c[33]
F=c[34]
G=c[36]
C.Hc.prototype={
M(){return new C.ahA(new B.cJ(A.bl,$.aD()),A.bI)}}
C.ahA.prototype={
gbcX(){var x=this.f,w=B.T(x).i("S<1>")
x=B.B(new B.S(x,this.garm(),w),w.i("G.E"))
x.$flags=1
return x},
b5r(d){var x=J.O(d),w=C.m1(x.h(d,"cliente_plano"),C.m1(x.h(d,"plano"),"")),v=C.m1(x.h(d,"cliente_status"),C.m1(x.h(d,"plano_status"),"")).toLowerCase()
switch(this.x){case"ativos":x=x.h(d,"cliente_ativo")
w=J.f9(x)
x=w.q(x,!0)||w.q(x,1)||B.m(x).toLowerCase()==="true"||v==="active"||v==="ativo"||v==="ativa"
break
case"vitalicios":x=A.b.k(w.toLowerCase(),"vital")
break
case"renova30":x=this.bCs(d)
break
case"online":x=x.h(d,"online_agora")
w=J.f9(x)
x=w.q(x,!0)||w.q(x,1)||B.m(x).toLowerCase()==="true"
break
case"sem_telefone":x=C.m1(x.h(d,"celular"),"").length===0&&C.m1(x.h(d,"whatsapp"),"").length===0
break
default:x=!0
break}return x},
bCs(d){var x,w,v,u,t=J.O(d)
if(A.b.k(C.m1(t.h(d,"cliente_plano"),"").toLowerCase(),"vital"))return!1
x=t.h(d,"cliente_cancel_at_period_end")
w=J.f9(x)
if(w.q(x,!0)||w.q(x,1)||B.m(x).toLowerCase()==="true")return!1
x=t.h(d,"cliente_renovacao_em")
v=C.dwf(x==null?t.h(d,"cliente_fim_em"):x)
if(v==null)return!1
u=new B.aU(Date.now(),0,!1)
return!v.pt(u)&&v.ds(u).a<=2592e9},
Wc(d){return this.b7_(d)},
b7_(d){var x=0,w=B.k(y.H),v,u=this,t,s,r,q,p
var $async$Wc=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:if(u.x===d){x=1
break}u.l(new C.crP(u,d))
if(d==="todos"){x=1
break}u.l(new C.crQ(u))
t=u.garm()
s=0
case 3:if(u.c!=null){r=u.f
q=B.T(r).i("S<1>")
r=B.B(new B.S(r,t,q),q.i("G.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.r&&s<20}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return B.b(u.F6(!0),$async$Wc)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new C.crR(u))
case 1:return B.i(v,w)}})
return B.j($async$Wc,w)},
garn(){var x,w,v,u
this.a.toString
try{v=$.be().b
v===$&&B.d()
v=v.gaO().e.a
v=v==null?null:v.r
v=B.vI(v==null?null:v.z)
return!v}catch(u){x=B.W(u)
w=B.al(u)
return!0}},
a0(){this.a5()
if(!this.garn())this.At()},
p(){var x=this.e
if(x!=null)x.T(0)
x=this.d
x.a3$=$.aD()
x.Z$=0
this.a6()},
Wd(d,e,f){return this.b9Y(d,e,f)},
b9Y(d,e,f){var x=0,w=B.k(y.P),v,u=this,t,s,r
var $async$Wd=B.f(function(g,h){if(g===1)return B.h(h,w)
for(;;)switch(x){case 0:u.a.toString
t=$.be().b
t===$&&B.d()
s=y.z
r=C
x=3
return B.b(t.nr("admin_clientes_estudos",B.Z(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,s),s).aT(0,A.eY),$async$Wd)
case 3:v=r.dM6(h)
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$Wd,w)},
F6(d){return this.bb6(d)},
At(){return this.F6(!1)},
bb6(d){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$F6=B.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.Q||s.f.length>=s.r
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new C.crV(s,d))
u=4
n=s.w
x=7
return B.b(s.Wd(n,50,d?s.f.length:0),$async$F6)
case 7:r=f
q=C.eew(J.w(r,"itens"))
if(s.c==null){x=1
break}s.l(new C.crW(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=B.W(l)
o=B.al(l)
if(s.c==null){x=1
break}s.l(new C.crX(s,d,p))
if(d)s.c.X(y.q).f.ar(B.bW(null,null,null,null,null,A.r,null,B.c(C.dM7(p),null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$F6,w)},
b5q(d){var x,w=this
if(w.c!=null)w.l(new C.crT())
x=w.e
if(x!=null)x.T(0)
w.e=B.cy(A.e0,new C.crU(w,d))},
VX(d){return this.b3x(d)},
b3x(d){var x=0,w=B.k(y.H),v=this,u
var $async$VX=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return B.b(B.ag(u,!1).aB(B.bx(new C.crO(v,d),D.dh1,y.y)),$async$VX)
case 2:if(v.c!=null)v.At()
return B.i(null,w)}})
return B.j($async$VX,w)},
B(d){var x=this,w=null,v=y.p,u=B.p(w,new B.a0(w,68,B.F(B.a([B.aL(!1,A.B,!0,w,B.ar(!1,w,!0,A.vD,A.au,!0,w,w,w,w,w,w,w,w,w,w,w,new C.cs4(d),w,w,w,w,w,w,w),A.h,A.aH,0,w,w,A.au,w,w,A.N),A.T,D.b3f,B.aQ(w,w,w,w,E.D3,w,w,new C.cs5(x),w,w,w,"Atualizar clientes",w)],v),A.j,w,A.d,A.e,0,w,w),w),A.h,w,w,A.lu,w,w,w,w,A.ce,w,w,w)
return B.bM(w,A.Q,B.cc(!1,B.u(B.a([u,B.R(x.garn()?D.egH:B.V9(x.b5s(),w,new C.cs6(x)),1)],v),A.j,w,A.d,A.e,0,A.i),A.U,!0),w,w,w,w)},
b5s(){var x=this,w=null,v=x.gbcX(),u=x.f.length,t=x.r,s=v.length
u=u<t?1:0
return B.l4(!0,w,w,new C.cs3(x,v),2+s+u,w,w,w,A.KP,A.fI,w,A.C,!1)}}
C.aCI.prototype={
B(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.c,d=C.eeR(e),a0=J.O(e),a1=C.m1(a0.h(e,"celular"),C.m1(a0.h(e,"whatsapp"),"Telefone n\xe3o informado")),a2=a0.h(e,"cliente_plano"),a3=C.ep_(a2==null?a0.h(e,"plano"):a2)
a2=a0.h(e,"cliente_status")
x=C.ep3(a2==null?a0.h(e,"plano_status"):a2)
w=C.eoZ(a0.h(e,"cliente_origem"))
a2=a0.h(e,"cliente_inicio_em")
v=C.dL7(a2==null?a0.h(e,"plano_inicio_em"):a2)
u=C.ep1(e)
t=C.dLM(a0.h(e,"acessos_hoje"))
a2=a0.h(e,"online_agora")
s=J.f9(a2)
r=s.q(a2,!0)||s.q(a2,1)||B.m(a2).toLowerCase()==="true"
q=C.ed7(e)
p=C.efm(e)
a2=B.m(a0.h(e,"id"))
s=y.O
o=B.o(16)
n=B.o(16)
m=B.o(16)
l=B.a3(A.a2,1)
k=B.m(a0.h(e,"id"))
j=q.length===0
i=j?f:new B.op(q,1,f,A.c9)
j=j?f:new C.bOZ()
h=y.p
j=B.a([B.Ke(A.aH,B.c(C.edO(d),f,f,f,f,f,A.Sl,f,f,f),i,new B.K("admin-cliente-avatar-"+k,s),j,24)],h)
if(r)j.push(B.b9(0,B.p(f,f,A.h,f,f,new B.q(A.bS,f,B.a3(A.v,2),f,f,f,A.ac),f,11,f,f,f,f,f,11),f,f,f,0,f,f))
k=B.a([B.R(B.c(d,f,1,A.u,f,f,D.dHx,f,f,f),1),A.aS,g.aEL(a3,A.ao)],h)
if(r)A.c.v(k,B.a([A.aS,g.aEL("Online",A.bS)],h))
k=B.F(k,A.j,f,A.d,A.e,0,f,f)
e=B.c(C.m1(a0.h(e,"email"),"Sem e-mail"),f,1,A.u,f,f,A.hU,f,f,f)
a0=B.c("Plano "+a3+" \xb7 "+x+" \xb7 "+u,f,1,A.u,f,f,G.ath,f,f,f)
i=t===1?"acesso":"acessos"
return B.aL(!1,A.B,!0,o,B.ar(!1,n,!0,B.p(f,B.F(B.a([new B.aH(A.R,f,A.Z,A.r,j,f),A.T,B.R(B.u(B.a([k,A.aI,e,A.aI,a0,A.aI,B.c(a1+" \xb7 "+p+" \xb7 "+w+" \xb7 "+t+" "+i+" hoje \xb7 desde "+v,f,1,A.u,f,f,A.jx,f,f,f)],h),A.n,f,A.aj,A.e,0,A.i),1),A.bM,A.m0],h),A.j,f,A.d,A.e,0,f,f),A.h,f,f,new B.q(f,f,l,m,f,f,A.k),f,112,f,f,A.hD,f,f,f),f,!0,f,f,f,f,f,f,f,f,f,f,f,g.d,f,f,f,f,f,f,f),A.h,A.v,0,new B.K("admin-cliente-card-"+a2,s),f,f,f,f,A.N)},
aEL(d,e){var x=null,w=e.j(0.16),v=B.o(999),u=B.a3(e.j(0.55),1)
return B.p(x,B.c(d.toUpperCase(),x,x,x,x,x,B.a5(x,x,e,x,x,x,x,x,x,x,x,10,x,x,A.a1,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.q(w,x,u,v,x,x,A.k),x,x,x,x,A.L8,x,x,x)}}
C.aF8.prototype={
B(d){var x=null
return B.aT(new B.y(A.cl,B.u(B.a([D.biN,A.ak,B.c(C.dM7(this.c),x,x,x,x,x,E.Sb,A.I,x,x),A.K,B.eN(A.iL,x,A.cX,this.d,x)],y.p),A.j,x,A.d,A.H,0,A.i),x),x,x,x)}}
C.ajs.prototype={
B(d){var x=null
return B.aT(new B.y(A.cl,B.u(B.a([D.bjd,A.ak,B.c(this.c,x,x,x,x,x,E.atO,A.I,x,x),A.ap,B.c(this.d,x,x,x,x,x,A.li,A.I,x,x)],y.p),A.j,x,A.d,A.H,0,A.i),x),x,x,x)}}
var z=a.updateTypes(["C(a8<e,@>)","~(e)","tt(E)","a8<e,@>(a_?)"])
C.dfd.prototype={
$2(d,e){return new B.aX(B.m(d),e,y.I)},
$S:273}
C.crP.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.crQ.prototype={
$0(){return this.a.as=!0},
$S:0}
C.crR.prototype={
$0(){return this.a.as=!1},
$S:0}
C.crV.prototype={
$0(){var x=this.a
if(this.b)x.Q=!0
else{x.z=!0
x.y=null}},
$S:0}
C.crW.prototype={
$0(){var x,w,v=this,u=v.a
if(v.b){w=B.B(u.f,y.P)
x=w
J.em(x,v.c)
x=x}else x=v.c
u.f=x
u.r=C.dLM(J.w(v.d,"total"))
u.Q=u.z=!1
u.y=null},
$S:0}
C.crX.prototype={
$0(){var x=this.a
x.Q=x.z=!1
if(!this.b)x.y=this.c},
$S:0}
C.crT.prototype={
$0(){},
$S:0}
C.crU.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.crS(x,this.b))
x.At()},
$S:0}
C.crS.prototype={
$0(){return this.a.w=A.b.u(this.b)},
$S:0}
C.crO.prototype={
$1(d){this.a.a.toString
return new H.tt(this.b,null,null,null)},
$S:z+2}
C.cs4.prototype={
$0(){return B.mG(this.a,null)},
$S:0}
C.cs5.prototype={
$0(){this.a.At()
return null},
$S:0}
C.cs6.prototype={
$0(){return this.a.At()},
$S:1}
C.cs3.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
if(e===0){x=n.a
w=x.d
w=B.cL(m,A.t,!1,m,!0,A.r,m,B.cP(),w,m,m,m,m,m,2,B.e7(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,"Procurar nome, e-mail, telefone ou plano",m,m,m,m,m,m,m,m,m,m,!0,!0,!1,m,A.kP,m,m,m,m,m,m,w.a.a.length===0?m:B.aQ(m,m,m,m,A.hg,m,m,new C.crZ(x),m,m,m,"Limpar procura",m),m,m,m,m,m,m),A.D,!0,m,m,!0,m,!1,m,A.aN,m,m,m,D.e6y,m,m,m,m,m,1,m,m,!1,"\u2022",m,x.gb5p(),m,m,m,!1,m,m,!1,m,!0,m,A.as,m,m,m,m,m,m,m,m,m,m,m,m,!0,A.ah,m,A.aY,m,A.vN,m,m)
v=y.p
u=B.a([],v)
for(t=y.O,s=0;s<6;++s){r=D.bYx[s]
q=r.a
A.c.v(u,B.a([B.ke(m,m,new B.K("admin-clientes-filtro-"+q,t),B.c(r.b,m,m,m,m,m,m,m,m,m),m,m,new C.cs_(x,r),x.x===q,m,m,m,m),A.O],v))}w=B.a([w,A.a0,B.dy(B.F(u,A.j,m,A.d,A.e,0,m,m),m,A.D,m,m,m,m,!1,A.F),A.a0],v)
if(!x.z&&x.y==null){if(x.as)x="Filtrando clientes..."
else{v=n.b.length
x=x.r
u=x===1?"cliente":"clientes"
u=""+v+" de "+x+" "+u
x=u}w.push(B.c(x,m,m,m,m,m,E.arY,m,m,m))}w.push(A.a0)
return B.aT(new B.b8(A.lt,B.u(w,A.n,m,A.d,A.e,0,A.i),m),m,m,m)}if(e===1){x=n.a
if(x.z)return F.ajx
w=x.y
if(w!=null)return new B.a0(m,320,new C.aF8(w,new C.cs0(x),m),m)
if(n.b.length===0)return new B.a0(m,280,new C.ajs("Nenhum cliente encontrado",x.x==="todos"?"Confira a procura ou a sincroniza\xe7\xe3o das assinaturas na VPS.":"Nenhum cliente neste filtro. Toque em Todos para ver a lista inteira.",m),m)
return A.bh}p=e-2
x=n.b
if(p<x.length){o=x[p]
return B.aT(new B.b8(A.lt,new B.y(A.bW,new C.aCI(o,new C.cs1(n.a,o),m),m),m),m,m,m)}x=n.a
w=x.Q
v=w?m:new C.cs2(x)
w=w?F.aqr:A.MV
return B.aT(new B.b8(A.lt,new B.y(A.jk,B.eN(w,m,B.c("Mostrar mais clientes ("+x.f.length+" de "+x.r+")",m,m,m,m,m,m,m,m,m),v,m),m),m),m,m,m)},
$S:286}
C.crZ.prototype={
$0(){var x=this.a
x.d.cC(0,A.ch)
x.l(new C.crY(x))
x.At()},
$S:0}
C.crY.prototype={
$0(){return this.a.w=""},
$S:0}
C.cs_.prototype={
$1(d){this.a.Wc(this.b.a)
return null},
$S:7}
C.cs0.prototype={
$0(){this.a.At()
return null},
$S:0}
C.cs1.prototype={
$0(){this.a.VX(this.b)
return null},
$S:0}
C.cs2.prototype={
$0(){this.a.F6(!0)
return null},
$S:0}
C.bOZ.prototype={
$2(d,e){},
$S:90};(function installTearOffs(){var x=a._static_1,w=a._instance_1u
x(C,"egP","dM6",3)
var v
w(v=C.ahA.prototype,"garm","b5r",0)
w(v,"gb5p","b5q",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.lA,[C.dfd,C.cs3,C.bOZ])
w(C.Hc,B.a9)
w(C.ahA,B.ab)
x(B.jF,[C.crP,C.crQ,C.crR,C.crV,C.crW,C.crX,C.crT,C.crU,C.crS,C.cs4,C.cs5,C.cs6,C.crZ,C.crY,C.cs0,C.cs1,C.cs2])
x(B.iY,[C.crO,C.cs_])
x(B.ah,[C.aCI,C.aF8,C.ajs])})()
B.k4(b.typeUniverse,JSON.parse('{"Hc":{"a9":[],"l":[]},"ahA":{"ab":["Hc"]},"aCI":{"ah":[],"l":[]},"aF8":{"ah":[],"l":[]},"ajs":{"ah":[],"l":[]}}'))
var y=(function rtii(){var x=B.ao
return{k:x("aU"),p:x("H<l>"),j:x("L<@>"),I:x("aX<e,@>"),P:x("a8<e,@>"),f:x("a8<@,@>"),N:x("e"),O:x("K<e>"),q:x("q9"),y:x("C"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.dRG=new B.z("Clientes",null,G.ati,null,null,null,A.u,null,1,null,null)
D.dOw=new B.z("Quem j\xe1 assinou um plano",null,A.bq,null,null,null,A.u,null,1,null,null)
D.bOw=x([D.dRG,D.dOw],y.p)
D.aUI=new B.e4(A.C,A.aj,A.e,A.n,null,A.i,null,0,D.bOw,null)
D.b3f=new B.aM(1,A.P,D.aUI,null)
D.biN=new B.U(A.kK,42,A.a6,null,null,null)
D.bjd=new B.U(A.i9,42,A.a6,null,null,null)
D.d7x=new B.P("ativos","Ativos")
D.d5w=new B.P("vitalicios","Vital\xedcios")
D.d7Y=new B.P("renova30","Renova em 30 dias")
D.d9B=new B.P("sem_telefone","Sem telefone")
D.bYx=x([A.yY,D.d7x,D.d5w,D.d7Y,F.aob,D.d9B],B.ao("H<+(e,e)>"))
D.dh1=new B.hw("/admin-clientes/usuario",null)
D.dHx=new B.n(!0,A.a5,null,null,null,null,15,A.a1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6y=new B.K("admin-clientes-busca",y.O)
D.egH=new C.ajs("Acesso restrito","Entre com uma conta de administrador para ver os clientes.",null)})()};
(a=>{a["mi2bDqzy4G+ttVfkawh3xqC3+TM="]=a.current})($__dart_deferred_initializers__);