((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,C={
dAj(d){if(y.P.b(d))return d
if(y.f.b(d))return J.lD(d,new C.d4N(),y.N,y.z)
return B.C(y.N,y.z)},
e1E(d){var x
if(!y.j.b(d))return A.bD
x=J.br(d,C.e3S(),y.P)
x=B.B(x,x.$ti.i("ao.E"))
x.$flags=1
return x},
dA2(d){var x
if(typeof d=="number")return A.l.ac(d)
x=B.bp(B.l(d==null?"":d),null)
return x==null?0:x},
ly(d,e){var x=A.b.u(B.l(d==null?"":d))
return x.length===0||x==="null"?e:x},
dkZ(d){var x
if(y.k.b(d))return d.iK()
x=B.eY(B.l(d==null?"":d))
return x==null?null:x.iK()},
dzn(d){var x=C.dkZ(d)
if(x==null)return"Sem registro"
return A.b.aT(A.m.n(x.geo()),2,"0")+"/"+A.b.aT(A.m.n(x.ge1()),2,"0")+"/"+x.gdU()},
e1Y(d){var x,w=J.O(d),v=C.ly(w.h(d,"nome"),"")
if(v.length!==0)return v
x=C.ly(w.h(d,"email"),"")
return A.b.k(x,"@")?A.c.gN(x.split("@")):"Sem nome"},
e0Y(d){var x=A.b.ey(A.b.u(d),B.P("\\s+",!0,!1,!1,!1))
if(x.length===0||A.c.gN(x).length===0)return"?"
if(x.length===1)return A.c.gN(x)[0].toUpperCase()
return(A.c.gN(x)[0]+A.c.gam(x)[0]).toUpperCase()},
ebL(d){var x=C.ly(d,"Premium"),w=x.toLowerCase()
if(A.b.k(w,"vital"))return"Vital\xedcio"
if(A.b.k(w,"anual")||A.b.k(w,"annual")||A.b.k(w,"year"))return"Anual"
if(A.b.k(w,"mensal")||A.b.k(w,"monthly")||A.b.k(w,"month"))return"Mensal"
if(A.b.k(w,"trial")||A.b.k(w,"teste"))return"Teste"
return B.a6(x,"_"," ")},
ebP(d){var x,w=C.ly(d,"").toLowerCase()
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
break A}x=C.ly(d,"")
x=B.a6(x,"_"," ")
break A}return x},
ebK(d){var x,w=C.ly(d,"").toLowerCase()
A:{if("asaas"===w){x="Asaas"
break A}if("play"===w||"google play"===w||"play_subscriptions"===w){x="Google Play"
break A}if("apple"===w||"app store"===w||"apple_subscriptions"===w){x="App Store"
break A}if("presente"===w){x="Presente"
break A}if("vitalicio_pagamento"===w){x="Vital\xedcio pago"
break A}if("perfil"===w){x="Premium no perfil"
break A}if("importado"===w){x="Importado"
break A}if(""===w){x="Origem n\xe3o informada"
break A}x=C.ly(d,"")
x=B.a6(x,"_"," ")
break A}return x},
ebN(d){var x,w,v,u,t=J.O(d)
if(A.b.k(C.ly(t.h(d,"cliente_plano"),C.ly(t.h(d,"plano"),"")).toLowerCase(),"vital"))return"Sem renova\xe7\xe3o, vital\xedcio"
x=t.h(d,"cliente_renovacao_em")
w=C.dkZ(x==null?t.h(d,"cliente_fim_em"):x)
if(w==null)return"Renova\xe7\xe3o sem registro"
v=C.dzn(w)
x=t.h(d,"cliente_cancel_at_period_end")
u=J.fi(x)
if(u.q(x,!0)||u.q(x,1)||B.l(x).toLowerCase()==="true"||C.ly(t.h(d,"cliente_status"),"").toLowerCase()==="cancel_at_period_end")return"N\xe3o renova, acesso at\xe9 "+v
t=Date.now()
if(w.qz(new B.aS(t,0,!1)))return"Per\xedodo terminou em "+v
return"Renova em "+v},
e0i(d){var x,w,v,u,t
for(x=J.O(d),w=0;w<5;++w){v=x.h(d,E.a1D[w])
u=A.b.u(B.l(v==null?"":v))
t=u.length===0||u==="null"?"":u
if(A.b.R(t,"http"))return t}return""},
e2t(d){var x
switch(C.ly(J.w(d,"provider"),"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
dAk(d){var x=B.l(d)
if(A.b.k(x,"PGRST202")||A.b.k(x,"404")||A.b.k(x,"Could not find the function"))return"A fun\xe7\xe3o Clientes ainda n\xe3o foi ativada no servidor. A migration 027 precisa rodar no banco do Estudos."
if(A.b.k(x,"admin_required")||A.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(A.b.k(x,"Failed host lookup")||A.b.k(x,"SocketException")||A.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os clientes agora."},
dVy(){return new C.Gm(null)},
d4N:function d4N(){},
Gm:function Gm(d){this.a=d},
afw:function afw(d,e){var _=this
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
ckf:function ckf(d,e){this.a=d
this.b=e},
ckg:function ckg(d){this.a=d},
ckh:function ckh(d){this.a=d},
ckl:function ckl(d,e){this.a=d
this.b=e},
ckm:function ckm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ckn:function ckn(d,e,f){this.a=d
this.b=e
this.c=f},
ckj:function ckj(){},
ckk:function ckk(d,e){this.a=d
this.b=e},
cki:function cki(d,e){this.a=d
this.b=e},
cke:function cke(d,e){this.a=d
this.b=e},
ckv:function ckv(d){this.a=d},
ckw:function ckw(d){this.a=d},
ckx:function ckx(d){this.a=d},
cku:function cku(d,e){this.a=d
this.b=e},
ckp:function ckp(d){this.a=d},
cko:function cko(d){this.a=d},
ckq:function ckq(d,e){this.a=d
this.b=e},
ckr:function ckr(d){this.a=d},
cks:function cks(d,e){this.a=d
this.b=e},
ckt:function ckt(d){this.a=d},
azV:function azV(d,e,f){this.c=d
this.d=e
this.a=f},
bJM:function bJM(){},
aCj:function aCj(d,e,f){this.c=d
this.d=e
this.a=f},
ahl:function ahl(d,e,f){this.c=d
this.d=e
this.a=f}},D,H,E,F,G
J=c[1]
B=c[0]
A=c[2]
C=a.updateHolder(c[10],C)
D=c[21]
H=c[16]
E=c[19]
F=c[20]
G=c[22]
C.Gm.prototype={
O(){return new C.afw(new B.cO(A.bs,$.aE()),A.bD)}}
C.afw.prototype={
gbc7(){var x=this.f,w=B.R(x).i("T<1>")
x=B.B(new B.T(x,this.gar9(),w),w.i("D.E"))
x.$flags=1
return x},
b4P(d){var x=J.O(d),w=C.ly(x.h(d,"cliente_plano"),C.ly(x.h(d,"plano"),"")),v=C.ly(x.h(d,"cliente_status"),C.ly(x.h(d,"plano_status"),"")).toLowerCase()
switch(this.x){case"ativos":x=x.h(d,"cliente_ativo")
w=J.fi(x)
x=w.q(x,!0)||w.q(x,1)||B.l(x).toLowerCase()==="true"||v==="active"||v==="ativo"||v==="ativa"
break
case"vitalicios":x=A.b.k(w.toLowerCase(),"vital")
break
case"renova30":x=this.bBw(d)
break
case"online":x=x.h(d,"online_agora")
w=J.fi(x)
x=w.q(x,!0)||w.q(x,1)||B.l(x).toLowerCase()==="true"
break
case"sem_telefone":x=C.ly(x.h(d,"celular"),"").length===0&&C.ly(x.h(d,"whatsapp"),"").length===0
break
default:x=!0
break}return x},
bBw(d){var x,w,v,u,t=J.O(d)
if(A.b.k(C.ly(t.h(d,"cliente_plano"),"").toLowerCase(),"vital"))return!1
x=t.h(d,"cliente_cancel_at_period_end")
w=J.fi(x)
if(w.q(x,!0)||w.q(x,1)||B.l(x).toLowerCase()==="true")return!1
x=t.h(d,"cliente_renovacao_em")
v=C.dkZ(x==null?t.h(d,"cliente_fim_em"):x)
if(v==null)return!1
u=new B.aS(Date.now(),0,!1)
return!v.qz(u)&&v.dg(u).a<=2592e9},
W6(d){return this.b6f(d)},
b6f(d){var x=0,w=B.k(y.H),v,u=this,t,s,r,q,p
var $async$W6=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:if(u.x===d){x=1
break}u.l(new C.ckf(u,d))
if(d==="todos"){x=1
break}u.l(new C.ckg(u))
t=u.gar9()
s=0
case 3:if(u.c!=null){r=u.f
q=B.R(r).i("T<1>")
r=B.B(new B.T(r,t,q),q.i("D.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.r&&s<20}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return B.b(u.EU(!0),$async$W6)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new C.ckh(u))
case 1:return B.i(v,w)}})
return B.j($async$W6,w)},
gara(){var x,w,v,u
this.a.toString
try{v=$.ba().b
v===$&&B.c()
v=v.gaN().e.a
v=v==null?null:v.r
v=B.v7(v==null?null:v.z)
return!v}catch(u){x=B.U(u)
w=B.aj(u)
return!0}},
a1(){this.a6()
if(!this.gara())this.A3()},
p(){var x=this.e
if(x!=null)x.V(0)
x=this.d
x.a5$=$.aE()
x.Z$=0
this.a7()},
W7(d,e,f){return this.b9d(d,e,f)},
b9d(d,e,f){var x=0,w=B.k(y.P),v,u=this,t,s,r
var $async$W7=B.f(function(g,h){if(g===1)return B.h(h,w)
for(;;)switch(x){case 0:u.a.toString
t=$.ba().b
t===$&&B.c()
s=y.z
r=C
x=3
return B.b(t.nb("admin_clientes_estudos",B.W(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,s),s).aV(0,A.hA),$async$W7)
case 3:v=r.dAj(h)
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$W7,w)},
EU(d){return this.baq(d)},
A3(){return this.EU(!1)},
baq(d){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$EU=B.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.Q||s.f.length>=s.r
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new C.ckl(s,d))
u=4
n=s.w
x=7
return B.b(s.W7(n,50,d?s.f.length:0),$async$EU)
case 7:r=f
q=C.e1E(J.w(r,"itens"))
if(s.c==null){x=1
break}s.l(new C.ckm(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=B.U(l)
o=B.aj(l)
if(s.c==null){x=1
break}s.l(new C.ckn(s,d,p))
if(d)s.c.W(y.q).f.aw(B.bQ(null,null,null,null,null,A.r,null,B.d(C.dAk(p),null,null,null,null,null,null,null,null,null),null,A.Z,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$EU,w)},
b4O(d){var x,w=this
if(w.c!=null)w.l(new C.ckj())
x=w.e
if(x!=null)x.V(0)
w.e=B.cy(A.f2,new C.ckk(w,d))},
VS(d){return this.b2X(d)},
b2X(d){var x=0,w=B.k(y.H),v=this,u
var $async$VS=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return B.b(B.ah(u,!1).aG(B.bJ(new C.cke(v,d),D.d4o,y.y)),$async$VS)
case 2:if(v.c!=null)v.A3()
return B.i(null,w)}})
return B.j($async$VS,w)},
B(d){var x=this,w=null,v=y.p,u=B.o(w,new B.a2(w,68,B.H(B.a([B.aM(!1,A.B,!0,w,B.au(!1,w,!0,A.uF,A.an,!0,w,w,w,w,w,w,w,w,w,w,w,new C.ckv(d),w,w,w,w,w,w,w),A.h,A.aE,0,w,w,A.an,w,w,A.N),A.W,D.b_s,B.aT(w,w,w,w,E.BP,w,w,new C.ckw(x),w,w,w,"Atualizar clientes",w)],v),A.j,w,A.d,A.e,0,w,w),w),A.h,w,w,A.kQ,w,w,w,w,A.c9,w,w,w)
return B.bW(w,A.S,B.cm(!1,B.u(B.a([u,B.Q(x.gara()?D.e2p:B.a50(x.b4Q(),w,new C.ckx(x)),1)],v),A.j,w,A.d,A.e,0,A.i),A.T,!0),w,w,w,w)},
b4Q(){var x=this,w=null,v=x.gbc7(),u=x.f.length,t=x.r,s=v.length
u=u<t?1:0
return B.kK(!0,w,w,new C.cku(x,v),2+s+u,w,w,A.Jy,A.fM,w,A.C,!1)}}
C.azV.prototype={
B(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.c,d=C.e1Y(e),a0=J.O(e),a1=C.ly(a0.h(e,"celular"),C.ly(a0.h(e,"whatsapp"),"Telefone n\xe3o informado")),a2=a0.h(e,"cliente_plano"),a3=C.ebL(a2==null?a0.h(e,"plano"):a2)
a2=a0.h(e,"cliente_status")
x=C.ebP(a2==null?a0.h(e,"plano_status"):a2)
w=C.ebK(a0.h(e,"cliente_origem"))
a2=a0.h(e,"cliente_inicio_em")
v=C.dzn(a2==null?a0.h(e,"plano_inicio_em"):a2)
u=C.ebN(e)
t=C.dA2(a0.h(e,"acessos_hoje"))
a2=a0.h(e,"online_agora")
s=J.fi(a2)
r=s.q(a2,!0)||s.q(a2,1)||B.l(a2).toLowerCase()==="true"
q=C.e0i(e)
p=C.e2t(e)
a2=B.l(a0.h(e,"id"))
s=y.O
o=B.p(16)
n=B.p(16)
m=B.p(16)
l=B.a3(A.a_,1)
k=B.l(a0.h(e,"id"))
j=q.length===0
i=j?f:new B.nY(q,1,f,A.c4)
j=j?f:new C.bJM()
h=y.p
j=B.a([B.J3(A.aE,B.d(C.e0Y(d),f,f,f,f,f,A.QA,f,f,f),i,new B.N("admin-cliente-avatar-"+k,s),j,24)],h)
if(r)j.push(B.b9(0,B.o(f,f,A.h,f,f,new B.q(A.bQ,f,B.a3(A.w,2),f,f,f,A.ab),f,11,f,f,f,f,f,11),f,f,f,0,f,f))
k=B.a([B.Q(B.d(d,f,1,A.u,f,f,D.dug,f,f,f),1),A.aO,g.aEj(a3,A.ax)],h)
if(r)A.c.v(k,B.a([A.aO,g.aEj("Online",A.bQ)],h))
k=B.H(k,A.j,f,A.d,A.e,0,f,f)
e=B.d(C.ly(a0.h(e,"email"),"Sem e-mail"),f,1,A.u,f,f,A.ho,f,f,f)
a0=B.d("Plano "+a3+" \xb7 "+x+" \xb7 "+u,f,1,A.u,f,f,G.aqG,f,f,f)
i=t===1?"acesso":"acessos"
return B.aM(!1,A.B,!0,o,B.au(!1,n,!0,B.o(f,B.H(B.a([new B.aP(A.U,f,A.a1,A.r,j,f),A.W,B.Q(B.u(B.a([k,A.aR,e,A.aR,a0,A.aR,B.d(a1+" \xb7 "+p+" \xb7 "+w+" \xb7 "+t+" "+i+" hoje \xb7 desde "+v,f,1,A.u,f,f,A.j0,f,f,f)],h),A.n,f,A.al,A.e,0,A.i),1),A.bI,A.lq],h),A.j,f,A.d,A.e,0,f,f),A.h,f,f,new B.q(f,f,l,m,f,f,A.k),f,112,f,f,A.k1,f,f,f),f,!0,f,f,f,f,f,f,f,f,f,f,f,g.d,f,f,f,f,f,f,f),A.h,A.w,0,new B.N("admin-cliente-card-"+a2,s),f,f,f,f,A.N)},
aEj(d,e){var x=null,w=e.j(0.16),v=B.p(999),u=B.a3(e.j(0.55),1)
return B.o(x,B.d(d.toUpperCase(),x,x,x,x,x,B.ae(x,x,e,x,x,x,x,x,x,x,x,10,x,x,A.a7,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.q(w,x,u,v,x,x,A.k),x,x,x,x,A.B4,x,x,x)}}
C.aCj.prototype={
B(d){var x=null
return B.aW(new B.z(A.cu,B.u(B.a([D.bbM,A.am,B.d(C.dAk(this.c),x,x,x,x,x,E.Qr,A.L,x,x),A.K,B.eJ(A.ic,x,A.dx,this.d,x)],y.p),A.j,x,A.d,A.H,0,A.i),x),x,x,x)}}
C.ahl.prototype={
B(d){var x=null
return B.aW(new B.z(A.cu,B.u(B.a([D.bcb,A.am,B.d(this.c,x,x,x,x,x,E.arc,A.L,x,x),A.au,B.d(this.d,x,x,x,x,x,A.kG,A.L,x,x)],y.p),A.j,x,A.d,A.H,0,A.i),x),x,x,x)}}
var z=a.updateTypes(["E(a4<e,@>)","~(e)","rW(F)","a4<e,@>(a_?)"])
C.d4N.prototype={
$2(d,e){return new B.aU(B.l(d),e,y.I)},
$S:265}
C.ckf.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.ckg.prototype={
$0(){return this.a.as=!0},
$S:0}
C.ckh.prototype={
$0(){return this.a.as=!1},
$S:0}
C.ckl.prototype={
$0(){var x=this.a
if(this.b)x.Q=!0
else{x.z=!0
x.y=null}},
$S:0}
C.ckm.prototype={
$0(){var x,w,v=this,u=v.a
if(v.b){w=B.B(u.f,y.P)
x=w
J.ej(x,v.c)
x=x}else x=v.c
u.f=x
u.r=C.dA2(J.w(v.d,"total"))
u.Q=u.z=!1
u.y=null},
$S:0}
C.ckn.prototype={
$0(){var x=this.a
x.Q=x.z=!1
if(!this.b)x.y=this.c},
$S:0}
C.ckj.prototype={
$0(){},
$S:0}
C.ckk.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.cki(x,this.b))
x.A3()},
$S:0}
C.cki.prototype={
$0(){return this.a.w=A.b.u(this.b)},
$S:0}
C.cke.prototype={
$1(d){this.a.a.toString
return new H.rW(this.b,null,null,null)},
$S:z+2}
C.ckv.prototype={
$0(){return B.nz(this.a,null)},
$S:0}
C.ckw.prototype={
$0(){this.a.A3()
return null},
$S:0}
C.ckx.prototype={
$0(){return this.a.A3()},
$S:1}
C.cku.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
if(e===0){x=n.a
w=x.d
w=B.cL(m,A.t,!1,m,!0,A.r,m,B.cN(),w,m,m,m,m,m,2,B.e9(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,"Procurar nome, e-mail, telefone ou plano",m,m,m,m,m,m,m,m,m,m,!0,!0,!1,m,A.ka,m,m,m,m,m,m,w.a.a.length===0?m:B.aT(m,m,m,m,A.fV,m,m,new C.ckp(x),m,m,m,"Limpar procura",m),m,m,m,m,m,m),A.E,!0,m,m,!0,m,!1,m,A.aI,m,m,m,D.dTs,m,m,m,m,m,1,m,m,!1,"\u2022",m,x.gb4N(),m,m,m,!1,m,m,!1,m,!0,m,A.ao,m,m,m,m,m,m,m,m,m,m,m,m,!0,A.ai,m,A.aV,m,A.yB,m,m)
v=y.p
u=B.a([],v)
for(t=y.O,s=0;s<6;++s){r=D.bQ0[s]
q=r.a
A.c.v(u,B.a([B.kd(m,m,new B.N("admin-clientes-filtro-"+q,t),B.d(r.b,m,m,m,m,m,m,m,m,m),m,m,new C.ckq(x,r),x.x===q,m,m,m,m),A.O],v))}w=B.a([w,A.a2,B.e_(B.H(u,A.j,m,A.d,A.e,0,m,m),m,A.E,m,m,m,m,!1,A.G),A.a2],v)
if(!x.z&&x.y==null){if(x.as)x="Filtrando clientes..."
else{v=n.b.length
x=x.r
u=x===1?"cliente":"clientes"
u=""+v+" de "+x+" "+u
x=u}w.push(B.d(x,m,m,m,m,m,E.apj,m,m,m))}w.push(A.a2)
return B.aW(new B.b8(A.kP,B.u(w,A.n,m,A.d,A.e,0,A.i),m),m,m,m)}if(e===1){x=n.a
if(x.z)return F.ahi
w=x.y
if(w!=null)return new B.a2(m,320,new C.aCj(w,new C.ckr(x),m),m)
if(n.b.length===0)return new B.a2(m,280,new C.ahl("Nenhum cliente encontrado",x.x==="todos"?"Confira a procura ou a sincroniza\xe7\xe3o das assinaturas na VPS.":"Nenhum cliente neste filtro. Toque em Todos para ver a lista inteira.",m),m)
return A.bd}p=e-2
x=n.b
if(p<x.length){o=x[p]
return B.aW(new B.b8(A.kP,new B.z(A.c3,new C.azV(o,new C.cks(n.a,o),m),m),m),m,m,m)}x=n.a
w=x.Q
v=w?m:new C.ckt(x)
w=w?F.anX:A.Lu
return B.aW(new B.b8(A.kP,new B.z(A.iL,B.eJ(w,m,B.d("Mostrar mais clientes ("+x.f.length+" de "+x.r+")",m,m,m,m,m,m,m,m,m),v,m),m),m),m,m,m)},
$S:305}
C.ckp.prototype={
$0(){var x=this.a
x.d.cL(0,A.co)
x.l(new C.cko(x))
x.A3()},
$S:0}
C.cko.prototype={
$0(){return this.a.w=""},
$S:0}
C.ckq.prototype={
$1(d){this.a.W6(this.b.a)
return null},
$S:7}
C.ckr.prototype={
$0(){this.a.A3()
return null},
$S:0}
C.cks.prototype={
$0(){this.a.VS(this.b)
return null},
$S:0}
C.ckt.prototype={
$0(){this.a.EU(!0)
return null},
$S:0}
C.bJM.prototype={
$2(d,e){},
$S:90};(function installTearOffs(){var x=a._static_1,w=a._instance_1u
x(C,"e3S","dAj",3)
var v
w(v=C.afw.prototype,"gar9","b4P",0)
w(v,"gb4N","b4O",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.oI,[C.d4N,C.cku,C.bJM])
w(C.Gm,B.a9)
w(C.afw,B.ad)
x(B.nJ,[C.ckf,C.ckg,C.ckh,C.ckl,C.ckm,C.ckn,C.ckj,C.ckk,C.cki,C.ckv,C.ckw,C.ckx,C.ckp,C.cko,C.ckr,C.cks,C.ckt])
x(B.kD,[C.cke,C.ckq])
x(B.ak,[C.azV,C.aCj,C.ahl])})()
B.qQ(b.typeUniverse,JSON.parse('{"Gm":{"a9":[],"n":[]},"afw":{"ad":["Gm"]},"azV":{"ak":[],"n":[]},"aCj":{"ak":[],"n":[]},"ahl":{"ak":[],"n":[]}}'))
var y=(function rtii(){var x=B.av
return{k:x("aS"),p:x("J<n>"),j:x("K<@>"),I:x("aU<e,@>"),P:x("a4<e,@>"),f:x("a4<@,@>"),N:x("e"),O:x("N<e>"),q:x("tf"),y:x("E"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.dEn=new B.y("Clientes",null,G.aqH,null,null,null,A.u,null,1,null,null)
D.dBe=new B.y("Quem j\xe1 assinou um plano",null,A.bi,null,null,null,A.u,null,1,null,null)
D.bGD=x([D.dEn,D.dBe],y.p)
D.aQK=new B.e1(A.C,A.al,A.e,A.n,null,A.i,null,0,D.bGD,null)
D.b_s=new B.aN(1,A.P,D.aQK,null)
D.bbM=new B.S(A.lh,42,A.a3,null,null,null)
D.bcb=new B.S(A.hJ,42,A.a3,null,null,null)
D.cX3=new B.Y("ativos","Ativos")
D.cVD=new B.Y("vitalicios","Vital\xedcios")
D.cXs=new B.Y("renova30","Renova em 30 dias")
D.cYz=new B.Y("sem_telefone","Sem telefone")
D.bQ0=x([A.xV,D.cX3,D.cVD,D.cXs,F.alW,D.cYz],B.av("J<+(e,e)>"))
D.d4o=new B.hP("/admin-clientes/usuario",null)
D.dug=new B.m(!0,A.aa,null,null,null,null,15,A.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dTs=new B.N("admin-clientes-busca",y.O)
D.e2p=new C.ahl("Acesso restrito","Entre com uma conta de administrador para ver os clientes.",null)})()};
(a=>{a["Fzge1D9qF8qzGU2hAJQWa8+OHcw="]=a.current})($__dart_deferred_initializers__);