((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,H,I,K,B={
e9x(d){if(y.P.b(d))return d
if(y.f.b(d))return J.ml(d,new B.dB_(),y.N,y.z)
return A.H(y.N,y.z)},
eGc(d){var x
if(!y.j.b(d))return C.bk
x=J.bB(d,B.eID(),y.P)
x=A.G(x,x.$ti.i("at.E"))
x.$flags=1
return x},
e9c(d){var x
if(typeof d=="number")return C.l.ac(d)
x=A.b7(A.n(d==null?"":d),null)
return x==null?0:x},
mO(d,e){var x=C.b.q(A.n(d==null?"":d))
return x.length===0||x==="null"?e:x},
dTD(d){var x
if(y.k.b(d))return d.hR()
x=A.en(A.n(d==null?"":d))
return x==null?null:x.hR()},
e8w(d){var x=B.dTD(d)
if(x==null)return"Sem registro"
return C.b.aN(C.m.n(x.gek()),2,"0")+"/"+C.b.aN(C.m.n(x.ge3()),2,"0")+"/"+x.gdU()},
eGx(d){var x,w=J.P(d),v=B.mO(w.h(d,"nome"),"")
if(v.length!==0)return v
x=B.mO(w.h(d,"email"),"")
return C.b.k(x,"@")?C.c.gN(x.split("@")):"Sem nome"},
eFs(d){var x=C.b.dt(C.b.q(d),A.S("\\s+",!0,!1,!1,!1))
if(x.length===0||C.c.gN(x).length===0)return"?"
if(x.length===1)return C.c.gN(x)[0].toUpperCase()
return(C.c.gN(x)[0]+C.c.gal(x)[0]).toUpperCase()},
eS7(d){var x=B.mO(d,"Premium"),w=x.toLowerCase()
if(C.b.k(w,"vital"))return"Vital\xedcio"
if(C.b.k(w,"anual")||C.b.k(w,"annual")||C.b.k(w,"year"))return"Anual"
if(C.b.k(w,"mensal")||C.b.k(w,"monthly")||C.b.k(w,"month"))return"Mensal"
if(C.b.k(w,"trial")||C.b.k(w,"teste"))return"Teste"
return A.a6(x,"_"," ")},
eSc(d){var x,w=B.mO(d,"").toLowerCase()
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
break A}x=B.mO(d,"")
x=A.a6(x,"_"," ")
break A}return x},
eS6(d){var x,w=B.mO(d,"").toLowerCase()
A:{if("asaas"===w){x="Asaas"
break A}if("play"===w||"google play"===w||"play_subscriptions"===w){x="Google Play"
break A}if("apple"===w||"app store"===w||"apple_subscriptions"===w){x="App Store"
break A}if("presente"===w){x="Presente"
break A}if("vitalicio_pagamento"===w){x="Vital\xedcio pago"
break A}if("perfil"===w){x="Premium no perfil"
break A}if("importado"===w){x="Importado"
break A}if(""===w){x="Origem n\xe3o informada"
break A}x=B.mO(d,"")
x=A.a6(x,"_"," ")
break A}return x},
eSa(d){var x,w,v,u,t=J.P(d)
if(C.b.k(B.mO(t.h(d,"cliente_plano"),B.mO(t.h(d,"plano"),"")).toLowerCase(),"vital"))return"Sem renova\xe7\xe3o, vital\xedcio"
x=t.h(d,"cliente_renovacao_em")
w=B.dTD(x==null?t.h(d,"cliente_fim_em"):x)
if(w==null)return"Renova\xe7\xe3o sem registro"
v=B.e8w(w)
x=t.h(d,"cliente_cancel_at_period_end")
u=J.fF(x)
if(u.u(x,!0)||u.u(x,1)||A.n(x).toLowerCase()==="true"||B.mO(t.h(d,"cliente_status"),"").toLowerCase()==="cancel_at_period_end")return"N\xe3o renova, acesso at\xe9 "+v
t=Date.now()
if(w.op(new A.aL(t,0,!1)))return"Per\xedodo terminou em "+v
return"Renova em "+v},
eEJ(d){var x,w,v,u,t
for(x=J.P(d),w=0;w<5;++w){v=x.h(d,E.a66[w])
u=C.b.q(A.n(v==null?"":v))
t=u.length===0||u==="null"?"":u
if(C.b.O(t,"http"))return t}return""},
eH2(d){var x
switch(B.mO(J.w(d,"provider"),"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
e9y(d){var x=A.n(d)
if(C.b.k(x,"PGRST202")||C.b.k(x,"404")||C.b.k(x,"Could not find the function"))return"A fun\xe7\xe3o Clientes ainda n\xe3o foi ativada no servidor. A migration 027 precisa rodar no banco do Estudos."
if(C.b.k(x,"admin_required")||C.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(C.b.k(x,"Failed host lookup")||C.b.k(x,"SocketException")||C.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os clientes agora."},
evO(){return new B.JW(null)},
dB_:function dB_(){},
JW:function JW(d){this.a=d},
alJ:function alJ(d,e){var _=this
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
cEj:function cEj(d,e){this.a=d
this.b=e},
cEk:function cEk(d){this.a=d},
cEl:function cEl(d){this.a=d},
cEp:function cEp(d,e){this.a=d
this.b=e},
cEq:function cEq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cEr:function cEr(d,e,f){this.a=d
this.b=e
this.c=f},
cEn:function cEn(){},
cEo:function cEo(d,e){this.a=d
this.b=e},
cEm:function cEm(d,e){this.a=d
this.b=e},
cEi:function cEi(d,e){this.a=d
this.b=e},
cEz:function cEz(d){this.a=d},
cEA:function cEA(d){this.a=d},
cEB:function cEB(d){this.a=d},
cEy:function cEy(d,e){this.a=d
this.b=e},
cEt:function cEt(d){this.a=d},
cEs:function cEs(d){this.a=d},
cEu:function cEu(d,e){this.a=d
this.b=e},
cEv:function cEv(d){this.a=d},
cEw:function cEw(d,e){this.a=d
this.b=e},
cEx:function cEx(d){this.a=d},
aHv:function aHv(d,e,f){this.c=d
this.d=e
this.a=f},
bYA:function bYA(){},
aK1:function aK1(d,e,f){this.c=d
this.d=e
this.a=f},
anK:function anK(d,e,f){this.c=d
this.d=e
this.a=f}},D,L,E,F,M,N,O,P,G,Q,R,S,T,U,V,W
J=c[1]
A=c[0]
C=c[2]
H=c[251]
I=c[258]
K=c[252]
B=a.updateHolder(c[12],B)
D=c[261]
L=c[114]
E=c[250]
F=c[255]
M=c[235]
N=c[264]
O=c[207]
P=c[243]
G=c[254]
Q=c[257]
R=c[262]
S=c[265]
T=c[256]
U=c[263]
V=c[260]
W=c[253]
B.JW.prototype={
K(){return new B.alJ(new A.ci(C.aS,$.aD()),C.bk)}}
B.alJ.prototype={
gbjh(){var x=this.f,w=A.a0(x).i("R<1>")
x=A.G(new A.R(x,this.gavb(),w),w.i("J.E"))
x.$flags=1
return x},
baV(d){var x=J.P(d),w=B.mO(x.h(d,"cliente_plano"),B.mO(x.h(d,"plano"),"")),v=B.mO(x.h(d,"cliente_status"),B.mO(x.h(d,"plano_status"),"")).toLowerCase()
switch(this.x){case"ativos":x=x.h(d,"cliente_ativo")
w=J.fF(x)
x=w.u(x,!0)||w.u(x,1)||A.n(x).toLowerCase()==="true"||v==="active"||v==="ativo"||v==="ativa"
break
case"vitalicios":x=C.b.k(w.toLowerCase(),"vital")
break
case"renova30":x=this.bJA(d)
break
case"online":x=x.h(d,"online_agora")
w=J.fF(x)
x=w.u(x,!0)||w.u(x,1)||A.n(x).toLowerCase()==="true"
break
case"sem_telefone":x=B.mO(x.h(d,"celular"),"").length===0&&B.mO(x.h(d,"whatsapp"),"").length===0
break
default:x=!0
break}return x},
bJA(d){var x,w,v,u,t=J.P(d)
if(C.b.k(B.mO(t.h(d,"cliente_plano"),"").toLowerCase(),"vital"))return!1
x=t.h(d,"cliente_cancel_at_period_end")
w=J.fF(x)
if(w.u(x,!0)||w.u(x,1)||A.n(x).toLowerCase()==="true")return!1
x=t.h(d,"cliente_renovacao_em")
v=B.dTD(x==null?t.h(d,"cliente_fim_em"):x)
if(v==null)return!1
u=new A.aL(Date.now(),0,!1)
return!v.op(u)&&v.d1(u).a<=2592e9},
YE(d){return this.bcJ(d)},
bcJ(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$YE=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:if(u.x===d){x=1
break}u.l(new B.cEj(u,d))
if(d==="todos"){x=1
break}u.l(new B.cEk(u))
t=u.gavb()
s=0
case 3:if(u.c!=null){r=u.f
q=A.a0(r).i("R<1>")
r=A.G(new A.R(r,t,q),q.i("J.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.r&&s<20}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return A.b(u.Gf(!0),$async$YE)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new B.cEl(u))
case 1:return A.j(v,w)}})
return A.k($async$YE,w)},
gavc(){var x,w,v,u
this.a.toString
try{v=$.b_().b
v===$&&A.f()
v=v.gaM().e.a
v=v==null?null:v.r
v=A.ve(v==null?null:v.z)
return!v}catch(u){x=A.a1(u)
w=A.ak(u)
return!0}},
a2(){this.a7()
if(!this.gavc())this.Bi()},
p(){var x=this.e
if(x!=null)x.T(0)
x=this.d
x.a1$=$.aD()
x.Y$=0
this.a5()},
YF(d,e,f){return this.bfW(d,e,f)},
bfW(d,e,f){var x=0,w=A.l(y.P),v,u=this,t,s,r
var $async$YF=A.h(function(g,h){if(g===1)return A.i(h,w)
for(;;)switch(x){case 0:u.a.toString
t=$.b_().b
t===$&&A.f()
s=y.z
r=B
x=3
return A.b(t.h1("admin_clientes_estudos",A.a5(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,s),s).aF(0,C.dX),$async$YF)
case 3:v=r.e9x(h)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$YF,w)},
Gf(d){return this.bha(d)},
Bi(){return this.Gf(!1)},
bha(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Gf=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.Q||s.f.length>=s.r
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new B.cEp(s,d))
u=4
n=s.w
x=7
return A.b(s.YF(n,50,d?s.f.length:0),$async$Gf)
case 7:r=f
q=B.eGc(J.w(r,"itens"))
if(s.c==null){x=1
break}s.l(new B.cEq(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a1(l)
o=A.ak(l)
if(s.c==null){x=1
break}s.l(new B.cEr(s,d,p))
if(d)s.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,C.v,null,A.d(B.e9y(p),null,null,null,null,null,null,null,null,null),null,C.a9,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Gf,w)},
baU(d){var x,w=this
if(w.c!=null)w.l(new B.cEn())
x=w.e
if(x!=null)x.T(0)
w.e=A.cB(C.dv,new B.cEo(w,d))},
Yh(d){return this.b8G(d)},
b8G(d){var x=0,w=A.l(y.H),v=this,u
var $async$Yh=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ad(u,!1).ai(A.bk(new B.cEi(v,d),D.dHq,y.y)),$async$Yh)
case 2:if(v.c!=null)v.Bi()
return A.j(null,w)}})
return A.k($async$Yh,w)},
A(d){var x=this,w=null,v=y.p,u=A.r(w,new A.ac(w,68,A.M(A.a([new A.dL(new B.cEz(d),"Voltar",w),C.U,D.b76,A.b5(w,w,w,w,E.Eo,w,w,new B.cEA(x),w,w,w,"Atualizar clientes",w)],v),C.j,w,C.d,C.e,0,w,w),w),C.h,w,w,R.l3,w,w,w,w,C.cg,w,w,w)
return A.by(w,C.L,A.ch(!1,A.x(A.a([u,A.Z(x.gavc()?D.fnB:O.PU(x.baW(),w,new B.cEB(x)),1)],v),C.j,w,C.d,C.e,0,C.i),C.W,!0),w,w,w)},
baW(){var x=this,w=null,v=x.gbjh(),u=x.f.length,t=x.r,s=v.length
u=u<t?1:0
return A.ju(!0,w,w,new B.cEy(x,v),2+s+u,w,w,w,C.Do,C.fY,w,C.B)}}
B.aHv.prototype={
A(a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.c,d=B.eGx(e),a0=J.P(e),a1=B.mO(a0.h(e,"celular"),B.mO(a0.h(e,"whatsapp"),"Telefone n\xe3o informado")),a2=a0.h(e,"cliente_plano"),a3=B.eS7(a2==null?a0.h(e,"plano"):a2)
a2=a0.h(e,"cliente_status")
x=B.eSc(a2==null?a0.h(e,"plano_status"):a2)
w=B.eS6(a0.h(e,"cliente_origem"))
a2=a0.h(e,"cliente_inicio_em")
v=B.e8w(a2==null?a0.h(e,"plano_inicio_em"):a2)
u=B.eSa(e)
t=B.e9c(a0.h(e,"acessos_hoje"))
a2=a0.h(e,"online_agora")
s=J.fF(a2)
r=s.u(a2,!0)||s.u(a2,1)||A.n(a2).toLowerCase()==="true"
q=B.eEJ(e)
p=B.eH2(e)
a2=A.n(a0.h(e,"id"))
s=y.O
o=A.p(16)
n=A.p(16)
m=A.p(16)
l=A.ah(C.a0,1)
k=A.n(a0.h(e,"id"))
j=q.length===0
i=j?f:new A.oH(q,1,f,C.cj)
j=j?f:new B.bYA()
h=y.p
j=A.a([M.Nt(C.aW,A.d(B.eFs(d),f,f,f,f,f,C.pK,f,f,f),i,new A.z("admin-cliente-avatar-"+k,s),j,24)],h)
if(r)j.push(A.bd(0,A.r(f,f,C.h,f,f,new A.u(C.bu,f,A.ah(C.x,2),f,f,f,C.ad),f,11,f,f,f,f,f,11),f,f,f,0,f,f))
k=A.a([A.Z(A.d(d,f,1,C.y,f,f,C.nX,f,f,f),1),C.aL,g.aJz(a3,C.ai)],h)
if(r)C.c.v(k,A.a([C.aL,g.aJz("Online",C.bu)],h))
k=A.M(k,C.j,f,C.d,C.e,0,f,f)
e=A.d(B.mO(a0.h(e,"email"),"Sem e-mail"),f,1,C.y,f,f,C.hV,f,f,f)
a0=A.d("Plano "+a3+" \xb7 "+x+" \xb7 "+u,f,1,C.y,f,f,H.wA,f,f,f)
i=t===1?"acesso":"acessos"
return A.aX(!1,C.G,!0,o,A.aA(!1,n,!0,A.r(f,A.M(A.a([new A.aN(C.V,f,C.Z,C.v,j,f),C.U,A.Z(A.x(A.a([k,C.aD,e,C.aD,a0,C.aD,A.d(a1+" \xb7 "+p+" \xb7 "+w+" \xb7 "+t+" "+i+" hoje \xb7 desde "+v,f,1,C.y,f,f,K.k2,f,f,f)],h),C.n,f,C.al,C.e,0,C.i),1),C.bA,C.kE],h),C.j,f,C.d,C.e,0,f,f),C.h,f,f,new A.u(f,f,l,m,f,f,C.k),f,112,f,f,C.ho,f,f,f),f,!0,f,f,f,f,f,f,f,f,f,f,f,g.d,f,f,f,f,f,f,f),C.h,C.x,0,new A.z("admin-cliente-card-"+a2,s),f,f,f,f,C.R)},
aJz(d,e){var x=null,w=e.j(0.16),v=A.p(999),u=A.ah(e.j(0.55),1)
return A.r(x,A.d(d.toUpperCase(),x,x,x,x,x,A.af(x,x,e,x,x,x,x,x,x,x,x,10,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.h,x,x,new A.u(w,x,u,v,x,x,C.k),x,x,x,x,C.MX,x,x,x)}}
B.aK1.prototype={
A(d){var x=null
return A.aR(new A.B(C.cb,A.x(A.a([U.a3B,C.a6,A.d(B.e9y(this.c),x,x,x,x,x,E.U8,C.I,x,x),C.K,A.fi(N.iK,x,C.cP,this.d,x)],y.p),C.j,x,C.d,C.E,0,C.i),x),x,x,x)}}
B.anK.prototype={
A(d){var x=null
return A.aR(new A.B(C.cb,A.x(A.a([D.bvS,C.a6,A.d(this.c,x,x,x,x,x,S.Ao,C.I,x,x),C.ah,A.d(this.d,x,x,x,x,x,C.iX,C.I,x,x)],y.p),C.j,x,C.d,C.E,0,C.i),x),x,x,x)},
gaq(){return this.c}}
var z=a.updateTypes(["C(V<c,@>)","~(c)","uM(D)","V<c,@>(Q?)"])
B.dB_.prototype={
$2(d,e){return new A.aV(A.n(d),e,y.I)},
$S:204}
B.cEj.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.cEk.prototype={
$0(){return this.a.as=!0},
$S:0}
B.cEl.prototype={
$0(){return this.a.as=!1},
$S:0}
B.cEp.prototype={
$0(){var x=this.a
if(this.b)x.Q=!0
else{x.z=!0
x.y=null}},
$S:0}
B.cEq.prototype={
$0(){var x,w,v=this,u=v.a
if(v.b){w=A.G(u.f,y.P)
x=w
J.e9(x,v.c)
x=x}else x=v.c
u.f=x
u.r=B.e9c(J.w(v.d,"total"))
u.Q=u.z=!1
u.y=null},
$S:0}
B.cEr.prototype={
$0(){var x=this.a
x.Q=x.z=!1
if(!this.b)x.y=this.c},
$S:0}
B.cEn.prototype={
$0(){},
$S:0}
B.cEo.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new B.cEm(x,this.b))
x.Bi()},
$S:0}
B.cEm.prototype={
$0(){return this.a.w=C.b.q(this.b)},
$S:0}
B.cEi.prototype={
$1(d){this.a.a.toString
return new L.uM(this.b,null,null,null)},
$S:z+2}
B.cEz.prototype={
$0(){return A.ny(this.a,null)},
$S:0}
B.cEA.prototype={
$0(){this.a.Bi()
return null},
$S:0}
B.cEB.prototype={
$0(){return this.a.Bi()},
$S:2}
B.cEy.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=null
if(e===0){x=n.a
w=x.d
w=A.cT(m,C.t,!1,m,!0,C.v,m,A.cW(),w,m,m,m,m,m,2,A.eb(m,m,m,m,m,m,m,m,!0,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,"Procurar nome, e-mail, telefone ou plano",m,m,m,m,m,m,m,m,m,m,!0,!0,!1,m,C.kC,m,m,m,m,m,m,w.a.a.length===0?m:A.b5(m,m,m,m,C.hP,m,m,new B.cEt(x),m,m,m,"Limpar procura",m),m,m,m,m,m,m),C.H,!0,m,m,!0,m,!1,m,C.aH,m,m,m,D.fb4,m,m,m,m,m,1,m,m,!1,"\u2022",m,x.gbaT(),m,m,m,!1,m,m,!1,m,!0,m,C.ak,m,m,m,m,m,m,m,m,m,m,m,m,!0,C.ag,m,C.aQ,m,C.jY,m,m)
v=y.p
u=A.a([],v)
for(t=y.O,s=0;s<6;++s){r=D.ck0[s]
q=r.a
C.c.v(u,A.a([P.iG(m,new A.z("admin-clientes-filtro-"+q,t),A.d(r.b,m,m,m,m,m,m,m,m,m),m,m,new B.cEu(x,r),x.x===q,m,m,m,m),C.O],v))}w=A.a([w,C.X,A.dJ(A.M(u,C.j,m,C.d,C.e,0,m,m),m,C.H,m,m,m,m,!1,C.F),C.X],v)
if(!x.z&&x.y==null){if(x.as)x="Filtrando clientes..."
else{v=n.b.length
x=x.r
u=x===1?"cliente":"clientes"
u=""+v+" de "+x+" "+u
x=u}w.push(A.d(x,m,m,m,m,m,W.t7,m,m,m))}w.push(C.X)
return A.aR(new A.b4(G.k5,A.x(w,C.n,m,C.d,C.e,0,C.i),m),m,m,m)}if(e===1){x=n.a
if(x.z)return F.amF
w=x.y
if(w!=null)return new A.ac(m,320,new B.aK1(w,new B.cEv(x),m),m)
if(n.b.length===0)return new A.ac(m,280,new B.anK("Nenhum cliente encontrado",x.x==="todos"?"Confira a procura ou a sincroniza\xe7\xe3o das assinaturas na VPS.":"Nenhum cliente neste filtro. Toque em Todos para ver a lista inteira.",m),m)
return C.b7}p=e-2
x=n.b
if(p<x.length){o=x[p]
return A.aR(new A.b4(G.k5,new A.B(C.bP,new B.aHv(o,new B.cEw(n.a,o),m),m),m),m,m,m)}x=n.a
w=x.Q
v=w?m:new B.cEx(x)
w=w?F.atC:T.OJ
return A.aR(new A.b4(G.k5,new A.B(Q.jK,A.fi(w,m,A.d("Mostrar mais clientes ("+x.f.length+" de "+x.r+")",m,m,m,m,m,m,m,m,m),v,m),m),m),m,m,m)},
$S:309}
B.cEt.prototype={
$0(){var x=this.a
x.d.cd(0,C.bL)
x.l(new B.cEs(x))
x.Bi()},
$S:0}
B.cEs.prototype={
$0(){return this.a.w=""},
$S:0}
B.cEu.prototype={
$1(d){this.a.YE(this.b.a)
return null},
$S:6}
B.cEv.prototype={
$0(){this.a.Bi()
return null},
$S:0}
B.cEw.prototype={
$0(){this.a.Yh(this.b)
return null},
$S:0}
B.cEx.prototype={
$0(){this.a.Gf(!0)
return null},
$S:0}
B.bYA.prototype={
$2(d,e){},
$S:76};(function installTearOffs(){var x=a._static_1,w=a._instance_1u
x(B,"eID","e9x",3)
var v
w(v=B.alJ.prototype,"gavb","baV",0)
w(v,"gbaT","baU",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.cK,[B.dB_,B.cEy,B.bYA])
w(B.JW,A.X)
w(B.alJ,A.a7)
x(A.ck,[B.cEj,B.cEk,B.cEl,B.cEp,B.cEq,B.cEr,B.cEn,B.cEo,B.cEm,B.cEz,B.cEA,B.cEB,B.cEt,B.cEs,B.cEv,B.cEw,B.cEx])
x(A.c0,[B.cEi,B.cEu])
x(A.a_,[B.aHv,B.aK1,B.anK])})()
A.bE(b.typeUniverse,JSON.parse('{"JW":{"X":[],"m":[]},"alJ":{"a7":["JW"]},"aHv":{"a_":[],"m":[]},"aK1":{"a_":[],"m":[]},"anK":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{k:x("aL"),p:x("q<m>"),j:x("L<@>"),I:x("aV<c,@>"),P:x("V<c,@>"),f:x("V<@,@>"),N:x("c"),O:x("z<c>"),q:x("ff"),y:x("C"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ebc=new A.E("Clientes",null,H.Ap,null,null,null,C.y,null,1,null,null)
D.eez=new A.E("Quem j\xe1 assinou um plano",null,V.bh,null,null,null,C.y,null,1,null,null)
D.crf=x([D.ebc,D.eez],y.p)
D.aY2=new A.ea(C.B,C.al,C.e,C.n,null,C.i,null,0,D.crf,null)
D.b76=new A.aO(1,C.P,D.aY2,null)
D.bvS=new A.a4(C.h6,42,C.a5,null,null,null)
D.dx8=new A.Y("ativos","Ativos")
D.dv_=new A.Y("vitalicios","Vital\xedcios")
D.dxz=new A.Y("renova30","Renova em 30 dias")
D.dzi=new A.Y("sem_telefone","Sem telefone")
D.ck0=x([I.rO,D.dx8,D.dv_,D.dxz,F.arp,D.dzi],A.K("q<+(c,c)>"))
D.dHq=new A.fu("/admin-clientes/usuario",null)
D.fb4=new A.z("admin-clientes-busca",y.O)
D.fnB=new B.anK("Acesso restrito","Entre com uma conta de administrador para ver os clientes.",null)})()};
(a=>{a["qW0E2qgmz6jemtsMJPGc9LYhXt0="]=a.current})($__dart_deferred_initializers__);