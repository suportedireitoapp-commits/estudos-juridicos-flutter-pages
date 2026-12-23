((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,C={
dJu(d){if(y.P.b(d))return d
if(y.f.b(d))return J.m_(d,new C.dcY(),y.N,y.z)
return B.C(y.N,y.z)},
ebO(d){var x
if(!y.j.b(d))return A.bH
x=J.bv(d,C.ee3(),y.P)
x=B.B(x,x.$ti.i("ap.E"))
x.$flags=1
return x},
dJc(d){var x
if(typeof d=="number")return A.l.ac(d)
x=B.bm(B.m(d==null?"":d),null)
return x==null?0:x},
lV(d,e){var x=A.b.u(B.m(d==null?"":d))
return x.length===0||x==="null"?e:x},
dtK(d){var x
if(y.k.b(d))return d.iL()
x=B.f2(B.m(d==null?"":d))
return x==null?null:x.iL()},
dIy(d){var x=C.dtK(d)
if(x==null)return"Sem registro"
return A.b.aV(A.m.n(x.geq()),2,"0")+"/"+A.b.aV(A.m.n(x.ge6()),2,"0")+"/"+x.gdX()},
ec8(d){var x,w=J.O(d),v=C.lV(w.h(d,"nome"),"")
if(v.length!==0)return v
x=C.lV(w.h(d,"email"),"")
return A.b.k(x,"@")?A.c.gP(x.split("@")):"Sem nome"},
eb5(d){var x=A.b.eC(A.b.u(d),B.Q("\\s+",!0,!1,!1,!1))
if(x.length===0||A.c.gP(x).length===0)return"?"
if(x.length===1)return A.c.gP(x)[0].toUpperCase()
return(A.c.gP(x)[0]+A.c.gan(x)[0]).toUpperCase()},
em6(d){var x=C.lV(d,"Premium"),w=x.toLowerCase()
if(A.b.k(w,"vital"))return"Vital\xedcio"
if(A.b.k(w,"anual")||A.b.k(w,"annual")||A.b.k(w,"year"))return"Anual"
if(A.b.k(w,"mensal")||A.b.k(w,"monthly")||A.b.k(w,"month"))return"Mensal"
if(A.b.k(w,"trial")||A.b.k(w,"teste"))return"Teste"
return B.a8(x,"_"," ")},
ema(d){var x,w=C.lV(d,"").toLowerCase()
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
break A}x=C.lV(d,"")
x=B.a8(x,"_"," ")
break A}return x},
em5(d){var x,w=C.lV(d,"").toLowerCase()
A:{if("asaas"===w){x="Asaas"
break A}if("play"===w||"google play"===w||"play_subscriptions"===w){x="Google Play"
break A}if("apple"===w||"app store"===w||"apple_subscriptions"===w){x="App Store"
break A}if("presente"===w){x="Presente"
break A}if("vitalicio_pagamento"===w){x="Vital\xedcio pago"
break A}if("perfil"===w){x="Premium no perfil"
break A}if("importado"===w){x="Importado"
break A}if(""===w){x="Origem n\xe3o informada"
break A}x=C.lV(d,"")
x=B.a8(x,"_"," ")
break A}return x},
em8(d){var x,w,v,u,t=J.O(d)
if(A.b.k(C.lV(t.h(d,"cliente_plano"),C.lV(t.h(d,"plano"),"")).toLowerCase(),"vital"))return"Sem renova\xe7\xe3o, vital\xedcio"
x=t.h(d,"cliente_renovacao_em")
w=C.dtK(x==null?t.h(d,"cliente_fim_em"):x)
if(w==null)return"Renova\xe7\xe3o sem registro"
v=C.dIy(w)
x=t.h(d,"cliente_cancel_at_period_end")
u=J.f8(x)
if(u.q(x,!0)||u.q(x,1)||B.m(x).toLowerCase()==="true"||C.lV(t.h(d,"cliente_status"),"").toLowerCase()==="cancel_at_period_end")return"N\xe3o renova, acesso at\xe9 "+v
t=Date.now()
if(w.pq(new B.aT(t,0,!1)))return"Per\xedodo terminou em "+v
return"Renova em "+v},
eap(d){var x,w,v,u,t
for(x=J.O(d),w=0;w<5;++w){v=x.h(d,E.a2N[w])
u=A.b.u(B.m(v==null?"":v))
t=u.length===0||u==="null"?"":u
if(A.b.S(t,"http"))return t}return""},
ecE(d){var x
switch(C.lV(J.w(d,"provider"),"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
dJv(d){var x=B.m(d)
if(A.b.k(x,"PGRST202")||A.b.k(x,"404")||A.b.k(x,"Could not find the function"))return"A fun\xe7\xe3o Clientes ainda n\xe3o foi ativada no servidor. A migration 027 precisa rodar no banco do Estudos."
if(A.b.k(x,"admin_required")||A.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(A.b.k(x,"Failed host lookup")||A.b.k(x,"SocketException")||A.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os clientes agora."},
e3J(){return new C.GZ(null)},
dcY:function dcY(){},
GZ:function GZ(d){this.a=d},
ah_:function ah_(d,e){var _=this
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
cq9:function cq9(d,e){this.a=d
this.b=e},
cqa:function cqa(d){this.a=d},
cqb:function cqb(d){this.a=d},
cqf:function cqf(d,e){this.a=d
this.b=e},
cqg:function cqg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cqh:function cqh(d,e,f){this.a=d
this.b=e
this.c=f},
cqd:function cqd(){},
cqe:function cqe(d,e){this.a=d
this.b=e},
cqc:function cqc(d,e){this.a=d
this.b=e},
cq8:function cq8(d,e){this.a=d
this.b=e},
cqp:function cqp(d){this.a=d},
cqq:function cqq(d){this.a=d},
cqr:function cqr(d){this.a=d},
cqo:function cqo(d,e){this.a=d
this.b=e},
cqj:function cqj(d){this.a=d},
cqi:function cqi(d){this.a=d},
cqk:function cqk(d,e){this.a=d
this.b=e},
cql:function cql(d){this.a=d},
cqm:function cqm(d,e){this.a=d
this.b=e},
cqn:function cqn(d){this.a=d},
aBW:function aBW(d,e,f){this.c=d
this.d=e
this.a=f},
bND:function bND(){},
aEm:function aEm(d,e,f){this.c=d
this.d=e
this.a=f},
aiS:function aiS(d,e,f){this.c=d
this.d=e
this.a=f}},D,H,E,F,G
J=c[1]
B=c[0]
A=c[2]
C=a.updateHolder(c[12],C)
D=c[28]
H=c[22]
E=c[26]
F=c[27]
G=c[29]
C.GZ.prototype={
N(){return new C.ah_(new B.cJ(A.bl,$.aD()),A.bH)}}
C.ah_.prototype={
gbcv(){var x=this.f,w=B.T(x).i("S<1>")
x=B.B(new B.S(x,this.garb(),w),w.i("G.E"))
x.$flags=1
return x},
b56(d){var x=J.O(d),w=C.lV(x.h(d,"cliente_plano"),C.lV(x.h(d,"plano"),"")),v=C.lV(x.h(d,"cliente_status"),C.lV(x.h(d,"plano_status"),"")).toLowerCase()
switch(this.x){case"ativos":x=x.h(d,"cliente_ativo")
w=J.f8(x)
x=w.q(x,!0)||w.q(x,1)||B.m(x).toLowerCase()==="true"||v==="active"||v==="ativo"||v==="ativa"
break
case"vitalicios":x=A.b.k(w.toLowerCase(),"vital")
break
case"renova30":x=this.bBY(d)
break
case"online":x=x.h(d,"online_agora")
w=J.f8(x)
x=w.q(x,!0)||w.q(x,1)||B.m(x).toLowerCase()==="true"
break
case"sem_telefone":x=C.lV(x.h(d,"celular"),"").length===0&&C.lV(x.h(d,"whatsapp"),"").length===0
break
default:x=!0
break}return x},
bBY(d){var x,w,v,u,t=J.O(d)
if(A.b.k(C.lV(t.h(d,"cliente_plano"),"").toLowerCase(),"vital"))return!1
x=t.h(d,"cliente_cancel_at_period_end")
w=J.f8(x)
if(w.q(x,!0)||w.q(x,1)||B.m(x).toLowerCase()==="true")return!1
x=t.h(d,"cliente_renovacao_em")
v=C.dtK(x==null?t.h(d,"cliente_fim_em"):x)
if(v==null)return!1
u=new B.aT(Date.now(),0,!1)
return!v.pq(u)&&v.dn(u).a<=2592e9},
W8(d){return this.b6F(d)},
b6F(d){var x=0,w=B.k(y.H),v,u=this,t,s,r,q,p
var $async$W8=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:if(u.x===d){x=1
break}u.l(new C.cq9(u,d))
if(d==="todos"){x=1
break}u.l(new C.cqa(u))
t=u.garb()
s=0
case 3:if(u.c!=null){r=u.f
q=B.T(r).i("S<1>")
r=B.B(new B.S(r,t,q),q.i("G.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.r&&s<20}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return B.b(u.F1(!0),$async$W8)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new C.cqb(u))
case 1:return B.i(v,w)}})
return B.j($async$W8,w)},
gard(){var x,w,v,u
this.a.toString
try{v=$.bb().b
v===$&&B.d()
v=v.gaN().e.a
v=v==null?null:v.r
v=B.vA(v==null?null:v.z)
return!v}catch(u){x=B.V(u)
w=B.ak(u)
return!0}},
a0(){this.a4()
if(!this.gard())this.Ao()},
p(){var x=this.e
if(x!=null)x.T(0)
x=this.d
x.a3$=$.aD()
x.Z$=0
this.a7()},
W9(d,e,f){return this.b9D(d,e,f)},
b9D(d,e,f){var x=0,w=B.k(y.P),v,u=this,t,s,r
var $async$W9=B.f(function(g,h){if(g===1)return B.h(h,w)
for(;;)switch(x){case 0:u.a.toString
t=$.bb().b
t===$&&B.d()
s=y.z
r=C
x=3
return B.b(t.np("admin_clientes_estudos",B.Z(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,s),s).aQ(0,A.eV),$async$W9)
case 3:v=r.dJu(h)
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$W9,w)},
F1(d){return this.baJ(d)},
Ao(){return this.F1(!1)},
baJ(d){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$F1=B.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.Q||s.f.length>=s.r
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new C.cqf(s,d))
u=4
n=s.w
x=7
return B.b(s.W9(n,50,d?s.f.length:0),$async$F1)
case 7:r=f
q=C.ebO(J.w(r,"itens"))
if(s.c==null){x=1
break}s.l(new C.cqg(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=B.V(l)
o=B.ak(l)
if(s.c==null){x=1
break}s.l(new C.cqh(s,d,p))
if(d)s.c.X(y.q).f.aA(B.bV(null,null,null,null,null,A.r,null,B.c(C.dJv(p),null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$F1,w)},
b55(d){var x,w=this
if(w.c!=null)w.l(new C.cqd())
x=w.e
if(x!=null)x.T(0)
w.e=B.cx(A.dX,new C.cqe(w,d))},
VT(d){return this.b3c(d)},
b3c(d){var x=0,w=B.k(y.H),v=this,u
var $async$VT=B.f(function(e,f){if(e===1)return B.h(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return B.b(B.ag(u,!1).aF(B.bC(new C.cq8(v,d),D.dbo,y.y)),$async$VT)
case 2:if(v.c!=null)v.Ao()
return B.i(null,w)}})
return B.j($async$VT,w)},
B(d){var x=this,w=null,v=y.p,u=B.p(w,new B.a0(w,68,B.F(B.a([B.aK(!1,A.B,!0,w,B.ar(!1,w,!0,A.vi,A.aq,!0,w,w,w,w,w,w,w,w,w,w,w,new C.cqp(d),w,w,w,w,w,w,w),A.h,A.aG,0,w,w,A.aq,w,w,A.N),A.V,D.b1r,B.aS(w,w,w,w,E.CF,w,w,new C.cqq(x),w,w,w,"Atualizar clientes",w)],v),A.j,w,A.d,A.e,0,w,w),w),A.h,w,w,A.lf,w,w,w,w,A.ce,w,w,w)
return B.bT(w,A.Q,B.cf(!1,B.u(B.a([u,B.R(x.gard()?D.ea1:B.UG(x.b57(),w,new C.cqr(x)),1)],v),A.j,w,A.d,A.e,0,A.i),A.U,!0),w,w,w,w)},
b57(){var x=this,w=null,v=x.gbcv(),u=x.f.length,t=x.r,s=v.length
u=u<t?1:0
return B.l_(!0,w,w,new C.cqo(x,v),2+s+u,w,w,w,A.Kb,A.fx,w,A.C,!1)}}
C.aBW.prototype={
B(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.c,d=C.ec8(e),a0=J.O(e),a1=C.lV(a0.h(e,"celular"),C.lV(a0.h(e,"whatsapp"),"Telefone n\xe3o informado")),a2=a0.h(e,"cliente_plano"),a3=C.em6(a2==null?a0.h(e,"plano"):a2)
a2=a0.h(e,"cliente_status")
x=C.ema(a2==null?a0.h(e,"plano_status"):a2)
w=C.em5(a0.h(e,"cliente_origem"))
a2=a0.h(e,"cliente_inicio_em")
v=C.dIy(a2==null?a0.h(e,"plano_inicio_em"):a2)
u=C.em8(e)
t=C.dJc(a0.h(e,"acessos_hoje"))
a2=a0.h(e,"online_agora")
s=J.f8(a2)
r=s.q(a2,!0)||s.q(a2,1)||B.m(a2).toLowerCase()==="true"
q=C.eap(e)
p=C.ecE(e)
a2=B.m(a0.h(e,"id"))
s=y.O
o=B.o(16)
n=B.o(16)
m=B.o(16)
l=B.a3(A.a1,1)
k=B.m(a0.h(e,"id"))
j=q.length===0
i=j?f:new B.ol(q,1,f,A.c8)
j=j?f:new C.bND()
h=y.p
j=B.a([B.JT(A.aG,B.c(C.eb5(d),f,f,f,f,f,A.Rx,f,f,f),i,new B.L("admin-cliente-avatar-"+k,s),j,24)],h)
if(r)j.push(B.b7(0,B.p(f,f,A.h,f,f,new B.q(A.bQ,f,B.a3(A.v,2),f,f,f,A.ac),f,11,f,f,f,f,f,11),f,f,f,0,f,f))
k=B.a([B.R(B.c(d,f,1,A.u,f,f,D.dBw,f,f,f),1),A.aO,g.aEu(a3,A.au)],h)
if(r)A.c.v(k,B.a([A.aO,g.aEu("Online",A.bQ)],h))
k=B.F(k,A.j,f,A.d,A.e,0,f,f)
e=B.c(C.lV(a0.h(e,"email"),"Sem e-mail"),f,1,A.u,f,f,A.hJ,f,f,f)
a0=B.c("Plano "+a3+" \xb7 "+x+" \xb7 "+u,f,1,A.u,f,f,G.as7,f,f,f)
i=t===1?"acesso":"acessos"
return B.aK(!1,A.B,!0,o,B.ar(!1,n,!0,B.p(f,B.F(B.a([new B.aI(A.R,f,A.Z,A.r,j,f),A.V,B.R(B.u(B.a([k,A.aN,e,A.aN,a0,A.aN,B.c(a1+" \xb7 "+p+" \xb7 "+w+" \xb7 "+t+" "+i+" hoje \xb7 desde "+v,f,1,A.u,f,f,A.jo,f,f,f)],h),A.n,f,A.ah,A.e,0,A.i),1),A.bM,A.lR],h),A.j,f,A.d,A.e,0,f,f),A.h,f,f,new B.q(f,f,l,m,f,f,A.k),f,112,f,f,A.ht,f,f,f),f,!0,f,f,f,f,f,f,f,f,f,f,f,g.d,f,f,f,f,f,f,f),A.h,A.v,0,new B.L("admin-cliente-card-"+a2,s),f,f,f,f,A.N)},
aEu(d,e){var x=null,w=e.j(0.16),v=B.o(999),u=B.a3(e.j(0.55),1)
return B.p(x,B.c(d.toUpperCase(),x,x,x,x,x,B.a6(x,x,e,x,x,x,x,x,x,x,x,10,x,x,A.a8,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.q(w,x,u,v,x,x,A.k),x,x,x,x,A.BR,x,x,x)}}
C.aEm.prototype={
B(d){var x=null
return B.aU(new B.y(A.cm,B.u(B.a([D.beW,A.an,B.c(C.dJv(this.c),x,x,x,x,x,E.Rn,A.I,x,x),A.J,B.eQ(A.iC,x,A.cV,this.d,x)],y.p),A.j,x,A.d,A.F,0,A.i),x),x,x,x)}}
C.aiS.prototype={
B(d){var x=null
return B.aU(new B.y(A.cm,B.u(B.a([D.bfm,A.an,B.c(this.c,x,x,x,x,x,E.asD,A.I,x,x),A.as,B.c(this.d,x,x,x,x,x,A.l4,A.I,x,x)],y.p),A.j,x,A.d,A.F,0,A.i),x),x,x,x)}}
var z=a.updateTypes(["D(a4<e,@>)","~(e)","tj(E)","a4<e,@>(a_?)"])
C.dcY.prototype={
$2(d,e){return new B.aV(B.m(d),e,y.I)},
$S:254}
C.cq9.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cqa.prototype={
$0(){return this.a.as=!0},
$S:0}
C.cqb.prototype={
$0(){return this.a.as=!1},
$S:0}
C.cqf.prototype={
$0(){var x=this.a
if(this.b)x.Q=!0
else{x.z=!0
x.y=null}},
$S:0}
C.cqg.prototype={
$0(){var x,w,v=this,u=v.a
if(v.b){w=B.B(u.f,y.P)
x=w
J.em(x,v.c)
x=x}else x=v.c
u.f=x
u.r=C.dJc(J.w(v.d,"total"))
u.Q=u.z=!1
u.y=null},
$S:0}
C.cqh.prototype={
$0(){var x=this.a
x.Q=x.z=!1
if(!this.b)x.y=this.c},
$S:0}
C.cqd.prototype={
$0(){},
$S:0}
C.cqe.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.cqc(x,this.b))
x.Ao()},
$S:0}
C.cqc.prototype={
$0(){return this.a.w=A.b.u(this.b)},
$S:0}
C.cq8.prototype={
$1(d){this.a.a.toString
return new H.tj(this.b,null,null,null)},
$S:z+2}
C.cqp.prototype={
$0(){return B.mD(this.a,null)},
$S:0}
C.cqq.prototype={
$0(){this.a.Ao()
return null},
$S:0}
C.cqr.prototype={
$0(){return this.a.Ao()},
$S:1}
C.cqo.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
if(e===0){x=n.a
w=x.d
w=B.cK(m,A.t,!1,m,!0,A.r,m,B.cO(),w,m,m,m,m,m,2,B.e5(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,"Procurar nome, e-mail, telefone ou plano",m,m,m,m,m,m,m,m,m,m,!0,!0,!1,m,A.kB,m,m,m,m,m,m,w.a.a.length===0?m:B.aS(m,m,m,m,A.h9,m,m,new C.cqj(x),m,m,m,"Limpar procura",m),m,m,m,m,m,m),A.E,!0,m,m,!0,m,!1,m,A.aJ,m,m,m,D.e01,m,m,m,m,m,1,m,m,!1,"\u2022",m,x.gb54(),m,m,m,!1,m,m,!1,m,!0,m,A.ar,m,m,m,m,m,m,m,m,m,m,m,m,!0,A.af,m,A.aU,m,A.vt,m,m)
v=y.p
u=B.a([],v)
for(t=y.O,s=0;s<6;++s){r=D.bU4[s]
q=r.a
A.c.v(u,B.a([B.k7(m,m,new B.L("admin-clientes-filtro-"+q,t),B.c(r.b,m,m,m,m,m,m,m,m,m),m,m,new C.cqk(x,r),x.x===q,m,m,m,m),A.O],v))}w=B.a([w,A.a0,B.dG(B.F(u,A.j,m,A.d,A.e,0,m,m),m,A.E,m,m,m,m,!1,A.H),A.a0],v)
if(!x.z&&x.y==null){if(x.as)x="Filtrando clientes..."
else{v=n.b.length
x=x.r
u=x===1?"cliente":"clientes"
u=""+v+" de "+x+" "+u
x=u}w.push(B.c(x,m,m,m,m,m,E.aqO,m,m,m))}w.push(A.a0)
return B.aU(new B.b8(A.le,B.u(w,A.n,m,A.d,A.e,0,A.i),m),m,m,m)}if(e===1){x=n.a
if(x.z)return F.aix
w=x.y
if(w!=null)return new B.a0(m,320,new C.aEm(w,new C.cql(x),m),m)
if(n.b.length===0)return new B.a0(m,280,new C.aiS("Nenhum cliente encontrado",x.x==="todos"?"Confira a procura ou a sincroniza\xe7\xe3o das assinaturas na VPS.":"Nenhum cliente neste filtro. Toque em Todos para ver a lista inteira.",m),m)
return A.bf}p=e-2
x=n.b
if(p<x.length){o=x[p]
return B.aU(new B.b8(A.le,new B.y(A.bW,new C.aBW(o,new C.cqm(n.a,o),m),m),m),m,m,m)}x=n.a
w=x.Q
v=w?m:new C.cqn(x)
w=w?F.apn:A.Me
return B.aU(new B.b8(A.le,new B.y(A.j7,B.eQ(w,m,B.c("Mostrar mais clientes ("+x.f.length+" de "+x.r+")",m,m,m,m,m,m,m,m,m),v,m),m),m),m,m,m)},
$S:311}
C.cqj.prototype={
$0(){var x=this.a
x.d.cC(0,A.ci)
x.l(new C.cqi(x))
x.Ao()},
$S:0}
C.cqi.prototype={
$0(){return this.a.w=""},
$S:0}
C.cqk.prototype={
$1(d){this.a.W8(this.b.a)
return null},
$S:7}
C.cql.prototype={
$0(){this.a.Ao()
return null},
$S:0}
C.cqm.prototype={
$0(){this.a.VT(this.b)
return null},
$S:0}
C.cqn.prototype={
$0(){this.a.F1(!0)
return null},
$S:0}
C.bND.prototype={
$2(d,e){},
$S:92};(function installTearOffs(){var x=a._static_1,w=a._instance_1u
x(C,"ee3","dJu",3)
var v
w(v=C.ah_.prototype,"garb","b56",0)
w(v,"gb54","b55",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.m6,[C.dcY,C.cqo,C.bND])
w(C.GZ,B.a9)
w(C.ah_,B.ab)
x(B.kS,[C.cq9,C.cqa,C.cqb,C.cqf,C.cqg,C.cqh,C.cqd,C.cqe,C.cqc,C.cqp,C.cqq,C.cqr,C.cqj,C.cqi,C.cql,C.cqm,C.cqn])
x(B.js,[C.cq8,C.cqk])
x(B.ai,[C.aBW,C.aEm,C.aiS])})()
B.lR(b.typeUniverse,JSON.parse('{"GZ":{"a9":[],"l":[]},"ah_":{"ab":["GZ"]},"aBW":{"ai":[],"l":[]},"aEm":{"ai":[],"l":[]},"aiS":{"ai":[],"l":[]}}'))
var y=(function rtii(){var x=B.aq
return{k:x("aT"),p:x("I<l>"),j:x("K<@>"),I:x("aV<e,@>"),P:x("a4<e,@>"),f:x("a4<@,@>"),N:x("e"),O:x("L<e>"),q:x("rd"),y:x("D"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.dLz=new B.z("Clientes",null,G.as8,null,null,null,A.u,null,1,null,null)
D.dIr=new B.z("Quem j\xe1 assinou um plano",null,A.bn,null,null,null,A.u,null,1,null,null)
D.bKk=x([D.dLz,D.dIr],y.p)
D.aSW=new B.e2(A.C,A.ah,A.e,A.n,null,A.i,null,0,D.bKk,null)
D.b1r=new B.aP(1,A.P,D.aSW,null)
D.beW=new B.U(A.kw,42,A.a5,null,null,null)
D.bfm=new B.U(A.i0,42,A.a5,null,null,null)
D.d29=new B.P("ativos","Ativos")
D.d08=new B.P("vitalicios","Vital\xedcios")
D.d2A=new B.P("renova30","Renova em 30 dias")
D.d4d=new B.P("sem_telefone","Sem telefone")
D.bU4=x([A.yy,D.d29,D.d08,D.d2A,F.anc,D.d4d],B.aq("I<+(e,e)>"))
D.dbo=new B.hI("/admin-clientes/usuario",null)
D.dBw=new B.n(!0,A.a4,null,null,null,null,15,A.a8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e01=new B.L("admin-clientes-busca",y.O)
D.ea1=new C.aiS("Acesso restrito","Entre com uma conta de administrador para ver os clientes.",null)})()};
(a=>{a["HT4dwOR7fiTkBbSCj6jbT9KbeoI="]=a.current})($__dart_deferred_initializers__);