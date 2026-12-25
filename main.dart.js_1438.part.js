((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,G,H,P,I,Q,R,S,T,B={
lQ(d){var x=d==null?null:C.b.q(J.a3(d))
return x==null?"":x},
dU3(d){var x
if(typeof d=="number")x=C.l.a8(d)
else{x=A.b7(B.lQ(d),null)
if(x==null)x=0}return x},
dyt(d){var x=A.en(B.lQ(d))
return x==null?null:x.hR()},
dMk(d){var x="Aberto"
switch(d){case"aberto":break
case"em_atendimento":x="Em atendimento"
break
case"aguardando_usuario":x="Aguardando pessoa"
break
case"resolvido":x="Resolvido"
break
case"fechado":x="Fechado"
break
default:break}return x},
eL3(d){var x
switch(d){case"resolvido":x=C.bu
break
case"fechado":x=C.a5
break
case"aguardando_usuario":x=C.ai
break
case"em_atendimento":x=F.cp
break
default:x=C.o
break}return x},
dBP(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<24;++x){w="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7\xf1"[x]
v="aaaaaeeeeiiiiooooouuuucn"[x]
u=A.a6(u,w,v)}return u},
dWD(d,e){var x=new B.dNi(B.dBP(d+" "+e)),w=y.s
if(x.$1(A.a(["pagamento","pix","cartao","assinatura","premium","plano","cobranca","reembolso","estorno"],w)))return"Pagamento e plano"
if(x.$1(A.a(["login","senha","entrar","acesso","conta","google","cadastro"],w)))return"Login e conta"
if(x.$1(A.a(["erro","nao abre","nao carrega","travou","bug","falha","quebrou"],w)))return"Erro no aplicativo"
if(x.$1(A.a(["audio","video","aula","lei","artigo","questao","flashcard","conteudo","livro"],w)))return"Conte\xfado"
if(x.$1(A.a(["sugestao","ideia","melhoria"],w)))return"Sugest\xe3o"
return"Outro assunto"},
dLP(d){var x,w,v,u,t,s=36e8
if(D.w8.k(0,d.r))return"Baixa"
x=B.dBP(d.f+" "+d.x)
w=C.c.aO(A.a(["urgente","pagamento","pix","nao consigo entrar","sem acesso","cobranca"],y.s),C.b.gdM(x))
v=d.w
if(v==null)v=d.Q
if(v==null)u=C.Z
else{t=Date.now()
u=new A.aL(t,0,!1).d1(v)}if(w||d.z>=3||C.m.ah(u.a,s)>=48)return"Alta"
if(d.z>0||C.m.ah(u.a,s)>=12)return"M\xe9dia"
return"Normal"},
dWE(d){var x,w,v
if(d==null)return"sem data registrada"
x=Date.now()
x=new A.aL(x,0,!1).d1(d).a
if(x<0||C.m.ah(x,6e7)<1)return"agora mesmo"
w=C.m.ah(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=C.m.ah(x,36e8)
if(w<24)return"h\xe1 "+w+" h"
x=C.m.ah(x,864e8)
if(x<30)return x===1?"h\xe1 1 dia":"h\xe1 "+x+" dias"
v=C.m.ah(x,30)
return v===1?"h\xe1 1 m\xeas":"h\xe1 "+v+" meses"},
eNx(d,e){var x,w,v,u=C.b.q(d)
u=u.length!==0?u:C.b.q(e)
x=C.b.dl(u,A.T("[\\s@._-]+",!0,!1,!1,!1))
w=A.a0(x).i("R<1>")
v=A.G(new A.R(x,new B.dIz(),w),w.i("J.E"))
x=v.length
if(x===0)return"?"
if(x===1)return C.b.Z(C.c.gN(v),0,1).toUpperCase()
return(C.b.Z(C.c.gN(v),0,1)+C.b.Z(C.c.gal(v),0,1)).toUpperCase()},
dPd(d){var x,w,v,u,t,s,r="created_at",q="foto_url",p="telefone",o=J.P(d),n=B.lQ(o.h(d,"id")),m=B.dU3(o.h(d,"numero")),l=B.lQ(o.h(d,"user_id")),k=B.lQ(o.h(d,"email")),j=B.lQ(o.h(d,"nome")),i=B.lQ(o.h(d,"assunto")),h=B.lQ(o.h(d,"status")).length===0?"aberto":B.lQ(o.h(d,"status")),g=B.dyt(o.h(d,"ultima_mensagem_em"))
if(g==null)g=B.dyt(o.h(d,r))
x=B.lQ(o.h(d,"ultima_mensagem_resumo"))
w=B.dU3(o.h(d,"nao_lidas_usuario"))
v=B.dU3(o.h(d,"nao_lidas_admin"))
u=B.dyt(o.h(d,r))
t=B.lQ(o.h(d,q)).length!==0?B.lQ(o.h(d,q)):B.lQ(o.h(d,"avatar_url"))
if(B.lQ(o.h(d,p)).length!==0)s=B.lQ(o.h(d,p))
else s=B.lQ(o.h(d,"celular")).length!==0?B.lQ(o.h(d,"celular")):B.lQ(o.h(d,"whatsapp"))
return new B.mY(n,m,l,k,j,i,h,g,x,w,v,u,t,s,B.lQ(o.h(d,"plano")))},
e1J(d){var x=J.P(d)
B.lQ(x.h(d,"id"))
B.lQ(x.h(d,"chamado_id"))
return new B.Xp(B.lQ(x.h(d,"autor_tipo")),B.lQ(x.h(d,"mensagem")),B.dyt(x.h(d,"created_at")))},
dTF(d){var x,w
if(d==null)return""
x=new A.aL(Date.now(),0,!1)
w=C.b.aN(C.m.n(A.j4(d)),2,"0")+":"+C.b.aN(C.m.n(A.kw(d)),2,"0")
if(A.cH(d)===A.cH(x)&&A.cA(d)===A.cA(x)&&A.d9(d)===A.d9(x))return"Hoje, "+w
return C.b.aN(C.m.n(A.d9(d)),2,"0")+"/"+C.b.aN(C.m.n(A.cA(d)),2,"0")+"/"+A.cH(d)+", "+w},
e8r(d){var x
switch(d){case"Alta":x=C.o
break
case"M\xe9dia":x=C.ai
break
default:x=C.a5
break}return x},
dRW(d,e){return new B.BR(d,e,null)},
dNi:function dNi(d){this.a=d},
dIz:function dIz(){},
mY:function mY(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r},
Xp:function Xp(d,e,f){this.c=d
this.d=e
this.e=f},
ad0:function ad0(){this.a=null},
bJy:function bJy(){},
bJz:function bJz(){},
bJA:function bJA(d){this.a=d},
bJB:function bJB(d){this.a=d},
bJC:function bJC(d){this.a=d},
bJD:function bJD(d){this.a=d},
bJE:function bJE(d){this.a=d},
a0i:function a0i(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bXA:function bXA(d,e){this.a=d
this.b=e},
al5:function al5(d,e){this.c=d
this.a=e},
aGD:function aGD(d,e){this.c=d
this.a=e},
bVG:function bVG(){},
Gn:function Gn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
BR:function BR(d,e,f){this.c=d
this.e=e
this.a=f},
amZ:function amZ(d,e){var _=this
_.d=$
_.e=d
_.f=!0
_.r=null
_.w="abertos"
_.x=e
_.y=""
_.c=_.a=_.z=null},
dqu:function dqu(d){this.a=d},
dqv:function dqv(d){this.a=d},
dqw:function dqw(d,e){this.a=d
this.b=e},
dqx:function dqx(d){this.a=d},
dqy:function dqy(){},
dqz:function dqz(){},
dqA:function dqA(d){this.a=d},
dqD:function dqD(){},
dqE:function dqE(){},
dqF:function dqF(d){this.a=d},
dqG:function dqG(d){this.a=d},
dqI:function dqI(){},
dqH:function dqH(d){this.a=d},
dqB:function dqB(d){this.a=d},
dqC:function dqC(d){this.a=d},
dqt:function dqt(d,e){this.a=d
this.b=e},
dqN:function dqN(){},
dqO:function dqO(d){this.a=d},
dqQ:function dqQ(d){this.a=d},
dqL:function dqL(d,e){this.a=d
this.b=e},
dqP:function dqP(d){this.a=d},
dqM:function dqM(d){this.a=d},
dqR:function dqR(d,e){this.a=d
this.b=e},
dqK:function dqK(d,e){this.a=d
this.b=e},
dqS:function dqS(d){this.a=d},
dqU:function dqU(){},
dqT:function dqT(d,e){this.a=d
this.b=e},
dqJ:function dqJ(d,e){this.a=d
this.b=e},
TA:function TA(d,e){this.c=d
this.a=e},
amA:function amA(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=null},
dcv:function dcv(d){this.a=d},
dcw:function dcw(d){this.a=d},
BE:function BE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
am9:function am9(d,e,f){var _=this
_.d=$
_.e=d
_.f=e
_.r=$
_.w=f
_.x=!0
_.y=!1
_.c=_.a=_.Q=_.z=null},
cVo:function cVo(d){this.a=d},
cVq:function cVq(d){this.a=d},
cVr:function cVr(d,e,f){this.a=d
this.b=e
this.c=f},
cVs:function cVs(){},
cVt:function cVt(d){this.a=d},
cVw:function cVw(d){this.a=d},
cVu:function cVu(d){this.a=d},
cVv:function cVv(d){this.a=d},
cVp:function cVp(d,e){this.a=d
this.b=e},
cVy:function cVy(d){this.a=d},
cVx:function cVx(d){this.a=d},
cVz:function cVz(d,e){this.a=d
this.b=e},
cVA:function cVA(d){this.a=d},
cVB:function cVB(d){this.a=d},
asl:function asl(d,e,f){this.c=d
this.z=e
this.a=f},
aMk:function aMk(d,e,f){this.e=d
this.c=e
this.a=f},
akl:function akl(d,e,f,g){var _=this
_.X=d
_.P$=e
_.dy=f
_.b=_.fy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=g
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$},
bVM:function bVM(d,e,f,g,h,i,j,k,l){var _=this
_.x=d
_.z=_.y=$
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.r=k
_.w=l},
e09(d,e){var x=null
return new A.Wm(C.fiU,!1,e,x,x,x,x,C.h,x,!1,x,x,!0,x,d,x)}},D,K,U,V,W,L,F,X,Y,M,N,Z,A_,A0,A1,A2,A3,A4,A5,O
J=c[1]
A=c[0]
C=c[2]
E=c[985]
G=c[157]
H=c[940]
P=c[231]
I=c[167]
Q=c[998]
R=c[257]
S=c[295]
T=c[518]
B=a.updateHolder(c[14],B)
D=c[996]
K=c[303]
U=c[234]
V=c[245]
W=c[206]
L=c[242]
F=c[276]
X=c[475]
Y=c[565]
M=c[549]
N=c[552]
Z=c[550]
A_=c[261]
A0=c[296]
A1=c[243]
A2=c[213]
A3=c[482]
A4=c[997]
A5=c[309]
O=c[912]
B.mY.prototype={}
B.Xp.prototype={}
B.ad0.prototype={
gDe(){var x,w=$.b_().b
w===$&&A.f()
w=w.gaM().e.a
x=w==null?null:w.r
if(x==null)throw A.y(A.aS("Entre na sua conta para falar com o suporte."))
return x.a},
Rj(d){return this.bHL(d)},
bHL(d){var x=0,w=A.l(y.H),v=1,u=[],t,s,r,q,p,o
var $async$Rj=A.h(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
r=$.b_().b
r===$&&A.f()
r=r.ax
r===$&&A.f()
q=y.N
x=6
return A.b(r.qX("suporte-email",A.a5(["chamado_id",d],q,q)),$async$Rj)
case 6:v=1
x=5
break
case 3:v=2
o=u.pop()
t=A.a1(o)
s=A.ak(o)
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Rj,w)},
zT(d){return this.c4b(d)},
c4b(c1){var x=0,w=A.l(y.a),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$zT=A.h(function(c2,c3){if(c2===1){t.push(c3)
x=u}for(;;)switch(x){case 0:s.gDe()
j=$.b_().b
j===$&&A.f()
i=j.a0("suporte_chamados").aD(0,"id,numero,user_id,email,nome,assunto,status,ultima_mensagem_em,ultima_mensagem_resumo,nao_lidas_usuario,nao_lidas_admin,created_at")
x=3
return A.b((!c1?i.a9("user_id",s.gDe()):i).cb(0,"ultima_mensagem_em",!1).bB(200),$async$zT)
case 3:h=c3
j=y.G
g=A.a([],j)
for(f=y.f,e=J.fn(h,f),d=J.aj(e.a),e=e.$ti,a0=new A.fW(d,e.i("fW<1>")),e=e.c;a0.t();)g.push(B.dPd(e.a(d.gC(d))))
r=g
if(!c1||J.aq(r)===0){v=r
x=1
break}g=r
g=new A.aa(g,new B.bJy(),A.a0(g).i("aa<1,c>")).bE(0,new B.bJz())
g=A.ck(g,g.$ti.i("J.E"))
a1=A.G(g,A.N(g).c)
q=a1
if(J.aq(q)===0){v=r
x=1
break}g=y.N,a2=0
case 4:if(!(a2<5)){x=6
break}p=D.cyY[a2]
u=8
e=$.b_().b
e===$&&A.f()
e=e.a0("profiles").aD(0,p)
d=e.eF(e.eG("id","in.("+e.n5(q)+")"))
x=11
return A.b(new A.kv(d.a,d.b,A.fV("supabase.postgrest"),e.$ti),$async$zT)
case 11:o=c3
n=A.H(g,f)
for(e=J.fn(o,f),d=J.aj(e.a),e=e.$ti,a0=new A.fW(d,e.i("fW<1>")),e=e.c;a0.t();){m=e.a(d.gC(d))
a3=J.w(m,"id")
a3=a3==null?null:C.b.q(J.a3(a3))
if(a3==null)a3=""
J.rq(n,a3,new B.bJA(m))}l=A.a([],j)
for(e=r,d=e.length,a4=0;a4<e.length;e.length===d||(0,A.I)(e),++a4){k=e[a4]
a0=k
a3=J.w(n,k.c)
a3=a3==null?null:J.w(a3,"avatar_url")
a3=a3==null?null:C.b.q(J.a3(a3))
if(a3==null)a3=""
a5=J.w(n,k.c)
a5=a5==null?null:J.w(a5,"celular")
a5=a5==null?null:C.b.q(J.a3(a5))
if((a5==null?"":a5).length!==0){a5=J.w(n,k.c)
a5=a5==null?null:J.w(a5,"celular")
a5=a5==null?null:C.b.q(J.a3(a5))
if(a5==null)a5=""}else{a5=J.w(n,k.c)
a5=a5==null?null:J.w(a5,"whatsapp")
a5=a5==null?null:C.b.q(J.a3(a5))
if(a5==null)a5=""}a6=J.w(n,k.c)
a6=a6==null?null:J.w(a6,"plano")
a6=a6==null?null:C.b.q(J.a3(a6))
if((a6==null?"":a6).length!==0){a6=J.w(n,k.c)
a6=a6==null?null:J.w(a6,"plano")
a6=a6==null?null:C.b.q(J.a3(a6))
if(a6==null)a6=""}else{a6=J.w(n,k.c)
a6=J.A(a6==null?null:J.w(a6,"is_premium"),!0)?"Premium":""}a7=a0.a
a8=a0.b
a9=a0.c
b0=a0.d
b1=a0.e
b2=a0.f
b3=a0.r
b4=a0.w
b5=a0.x
b6=a0.y
b7=a0.z
b8=a0.Q
a3=a3.length!==0?a3:a0.as
a5=a5.length!==0?a5:a0.at
a0=a6.length!==0?a6:a0.ax
J.be(l,new B.mY(a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,a3,a5,a0))}e=l
v=e
x=1
break
u=2
x=10
break
case 8:u=7
c0=t.pop()
x=5
break
x=10
break
case 7:x=2
break
case 10:case 5:++a2
x=4
break
case 6:v=r
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$zT,w)},
a8B(d){return this.c51(d)},
c51(d){var x=0,w=A.l(y.K),v,u=this,t,s,r,q,p
var $async$a8B=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u.gDe()
t=$.b_().b
t===$&&A.f()
x=3
return A.b(t.a0("suporte_mensagens").aD(0,"id,chamado_id,autor_tipo,mensagem,created_at").a9("chamado_id",d).cb(0,"created_at",!0).bB(500),$async$a8B)
case 3:s=f
t=A.a([],y.R)
for(r=J.fn(s,y.f),q=J.aj(r.a),r=r.$ti,p=new A.fW(q,r.i("fW<1>")),r=r.c;p.t();)t.push(B.e1J(r.a(q.gC(q))))
v=t
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a8B,w)},
a4I(d,e){return this.bTr(d,e)},
bTr(d,e){var x=0,w=A.l(y.w),v,u=this,t,s,r,q,p,o
var $async$a4I=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:u.gDe()
t=$.b_().b
t===$&&A.f()
s=y.z
q=B
p=A
o=y.f
x=3
return A.b(t.h1("suporte_abrir_chamado_estudos",A.a5(["p_assunto",d,"p_mensagem",e],y.N,s),s),$async$a4I)
case 3:r=q.dPd(p.bQ(o.a(g),s,s))
u.Rj(r.a)
v=r
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a4I,w)},
a6S(d,e){return this.c05(d,e)},
c05(d,e){var x=0,w=A.l(y.t),v,u=this,t,s,r,q,p,o,n,m,l
var $async$a6S=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:u.gDe()
t=$.b_().b
t===$&&A.f()
s=y.z
r=y.f
p=B
o=A
n=r
m=A
l=r
x=3
return A.b(t.h1("suporte_enviar_mensagem_estudos",A.a5(["p_chamado_id",d,"p_mensagem",e],y.N,s),s),$async$a6S)
case 3:q=p.e1J(o.bQ(n.a(m.bQ(l.a(g),s,s).h(0,"mensagem")),s,s))
u.Rj(d)
v=q
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a6S,w)},
a8w(d){return this.c4N(d)},
c4N(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a8w=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:v.gDe()
u=$.b_().b
u===$&&A.f()
t=y.z
x=2
return A.b(u.h1("suporte_marcar_lido_estudos",A.a5(["p_chamado_id",d],y.N,t),t),$async$a8w)
case 2:return A.j(null,w)}})
return A.k($async$a8w,w)},
a51(d,e){return this.bU9(d,e)},
bU9(d,e){var x=0,w=A.l(y.w),v,u=this,t,s,r,q,p
var $async$a51=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:u.gDe()
t=$.b_().b
t===$&&A.f()
s=y.z
r=B
q=A
p=y.f
x=3
return A.b(t.h1("suporte_alterar_status_estudos",A.a5(["p_chamado_id",d,"p_status",e],y.N,s),s),$async$a51)
case 3:v=r.dPd(q.bQ(p.a(g),s,s))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a51,w)},
c6W(d){var x,w,v,u,t
this.a9j()
try{v=$.b_().b
v===$&&A.f()
u=Date.now()
v=v.ch
v===$&&A.f()
this.a=v.Tf(0,"suporte-chamados-"+1000*u,C.x6).ER(new B.bJB(d),C.nK,"public","suporte_chamados").ER(new B.bJC(d),C.aqB,"public","suporte_mensagens").XU(0)}catch(t){x=A.a1(t)
w=A.ak(t)}},
c6X(d,e){var x,w,v,u,t
this.a9j()
try{v=$.b_().b
v===$&&A.f()
u=Date.now()
v=v.ch
v===$&&A.f()
this.a=v.Tf(0,"suporte-conversa-"+d+"-"+1000*u,C.x6).a92(new B.bJD(e),C.nK,new G.Yk(H.H3,"chamado_id",d),"public","suporte_mensagens").a92(new B.bJE(e),C.aqC,new G.Yk(H.H3,"id",d),"public","suporte_chamados").XU(0)}catch(t){x=A.a1(t)
w=A.ak(t)}},
a9j(){var x,w,v,u,t=this.a
this.a=null
if(t==null)return
try{v=$.b_().b
v===$&&A.f()
v=v.ch
v===$&&A.f()
v.wQ(t)}catch(u){x=A.a1(u)
w=A.ak(u)}}}
B.a0i.prototype={
A(d){var x=this,w=null,v=A.ab(d,C.bv,y.l).w,u=y.p,t=A.a([A.d(x.c,w,1,C.x,w,w,D.e1f,w,w,w)],u)
t.push(A.d(x.d,w,1,C.x,w,w,E.At,w,w,w))
u=A.a([new A.dL(new B.bXA(x,d),"Voltar",w),C.U,A.Z(A.x(t,C.n,w,C.d,C.e,0,C.i),1)],u)
t=x.f
if(t!=null)u.push(t)
return A.r(w,A.M(u,C.j,w,C.d,C.e,0,w,w),C.h,w,w,A_.l3,w,w,w,w,new A.O(16,v.r.b+8,16,12),w,w,w)},
gaq(){return this.c}}
B.al5.prototype={
A(d){var x=null,w=this.c,v=B.eL3(w),u=v.j(0.16),t=A.ah(v.j(0.55),1),s=A.p(999)
return A.r(x,A.d(B.dMk(w),x,x,x,x,x,A.af(x,x,v,x,x,x,x,x,"Barlow",x,x,12,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.h,x,x,new A.u(u,x,t,s,x,x,C.k),x,x,x,x,C.MU,x,x,x)}}
B.aGD.prototype={
A(d){var x,w,v=null,u=this.c,t=u.as
t=C.b.O(t,"http")?t:""
x=t.length===0
w=x?v:new A.oH(t,1,v,C.cj)
x=x?v:new B.bVG()
return U.Nt(C.aW,A.d(B.eNx(u.e,u.d),v,v,v,v,v,A.af(v,v,C.a4,v,v,v,v,v,"Barlow",v,v,17.28,v,v,C.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),w,v,x,24)}}
B.Gn.prototype={
A(d){var x=null,w=this.d,v=w.j(0.14),u=A.ah(w.j(0.5),1),t=A.p(999),s=y.p,r=A.a([],s)
C.c.v(r,A.a([A.al(this.e,w,x,x,x,13),C.bA],s))
r.push(A.d(this.c,x,x,x,x,x,A.af(x,x,w,x,x,x,x,x,"Barlow",x,x,11.5,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.r(x,A.M(r,C.j,x,C.d,C.F,0,x,x),C.h,x,x,new A.u(v,x,u,t,x,x,C.k),x,x,x,x,C.nq,x,x,x)}}
B.BR.prototype={
K(){return new B.amZ(D.cu1,new A.ci(C.aS,$.aD()))}}
B.amZ.prototype={
gqx(){var x=this.d
if(x===$){this.a.toString
x=this.d=new B.ad0()}return x},
a2(){var x=this
x.a7()
x.D6()
x.gqx().c6W(x.gacW())},
p(){var x=this,w=x.z
if(w!=null)w.T(0)
w=x.x
w.a1$=$.aD()
w.Y$=0
x.gqx().a9j()
x.a5()},
acX(){var x=this.z
if(x!=null)x.T(0)
this.z=A.cB(C.i8,new B.dqu(this))},
lE(d){return this.bhn(d)},
D6(){return this.lE(!1)},
bhn(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$lE=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.dqv(s))
u=4
x=7
return A.b(s.gqx().zT(s.a.c),$async$lE)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.dqw(s,r))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.a1(n)
p=A.ak(n)
if(s.c==null){x=1
break}s.l(new B.dqx(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$lE,w)},
bkv(d){var x=this.e
switch(d){case"abertos":x=J.bO(x,new B.dqy()).gD(0)
break
case"resolvido":x=J.bO(x,new B.dqz()).gD(0)
break
case"todos":x=J.aq(x)
break
default:x=J.bO(x,new B.dqA(d)).gD(0)
break}return x},
gbOL(){var x,w,v=this,u=v.w,t=v.e
switch(u){case"abertos":u=J.bO(t,new B.dqD())
u=A.G(u,u.$ti.i("J.E"))
break
case"resolvido":u=J.bO(t,new B.dqE())
u=A.G(u,u.$ti.i("J.E"))
break
case"todos":u=A.G(t,y.w)
break
default:u=J.bO(t,new B.dqF(v))
u=A.G(u,u.$ti.i("J.E"))
break}x=B.dBP(C.b.q(v.y))
if(x.length!==0){t=A.a0(u).i("R<1>")
w=A.G(new A.R(u,new B.dqG(x),t),t.i("J.E"))}else w=u
if(v.a.c)C.c.b9(w,new B.dqH(new B.dqI()))
return w},
gbOK(){return J.kG(this.e,0,new B.dqB(this))},
Im(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Im=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.ad(s,!1).ai(A.bk(new B.dqC(u),null,y.w)),$async$Im)
case 3:t=e
if(t==null||u.c==null){x=1
break}x=4
return A.b(u.lE(!0),$async$Im)
case 4:if(u.c==null){x=1
break}x=5
return A.b(u.Jb(t),$async$Im)
case 5:case 1:return A.j(v,w)}})
return A.k($async$Im,w)},
Jb(d){return this.b8N(d)},
b8N(d){var x=0,w=A.l(y.H),v=this,u
var $async$Jb=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ad(u,!1).ai(A.bk(new B.dqt(v,d),null,y.H)),$async$Jb)
case 2:x=v.c!=null?3:4
break
case 3:x=5
return A.b(v.lE(!0),$async$Jb)
case 5:case 4:return A.j(null,w)}})
return A.k($async$Jb,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.gbOL(),i=l.a.c,h=i?k:new A.I0(D.bv5,k,C.f,C.o,l.gbCO(),!0,C.AY,D.e9l,D.fdg),g=i?"Suporte":"Fale com o Suporte"
i=i?""+J.bO(l.e,new B.dqN()).gD(0)+" abertos, "+l.gbOK()+" n\xe3o lidas":"Chamados e conversa com a equipe"
x=l.a
w=x.e
v=A.b5(k,k,k,k,K.a3r,k,k,new B.dqO(l),k,k,k,"Atualizar",k)
x=x.c?"Buscar nome, e-mail, telefone, assunto ou n\xfamero":"Buscar nos meus chamados"
u=l.y.length===0?k:A.b5(k,k,k,k,D.bro,k,k,new B.dqP(l),k,k,k,"Limpar busca",k)
u=A.cT(k,C.t,!1,k,!0,C.v,k,A.cW(),l.x,k,k,k,k,k,2,A.eb(k,new A.cb(4,A.p(14),C.bq),k,k,k,k,k,k,!0,new A.cb(4,A.p(14),C.bq),k,k,k,k,k,C.y,!0,k,k,k,k,new A.cb(4,A.p(14),D.K_),k,k,k,k,k,k,k,k,D.Al,x,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,A5.Eu,k,k,k,k,k,k,u,k,k,k,k,k,k),C.G,!0,k,k,!0,k,!1,k,C.aH,k,k,k,D.f6P,k,k,k,k,k,1,k,k,!1,"\u2022",k,new B.dqQ(l),k,k,k,!1,k,k,!1,k,!0,k,C.ak,k,k,k,k,k,k,k,k,k,k,k,D.Ir,!0,C.ag,k,C.aQ,k,k,k,k)
x=y.p
t=A.a([],x)
for(s=y.O,r=0;r<6;++r){q=D.cfe[r]
p=q.a
o=A.d(q.b+" ("+l.bkv(p)+")",k,k,k,k,k,k,k,k,k)
n=l.w===p
m=n?C.f:C.a4
C.c.v(t,A.a([L.iG(C.y,new A.z("suporte-triagem-"+p,s),o,k,new A.t(!0,m,k,"Barlow",k,k,k,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.dqR(l,q),n,C.o,k,k,C.bq),C.O],x))}t=A.bn(!0,k,t,k,k,C.lm,k,k,C.E,!1)
if(l.f)s=C.eW
else{s=l.r
if(s!=null)s=A.aR(new A.B(C.cb,B.e09(A.d(s,k,k,k,k,k,k,C.I,k,k),new B.dqS(l)),k),k,k,k)
else{s=j.length
if(s===0){s=l.a.c
p=A.d(s?"Nenhum chamado aqui.":"Nenhum chamado ainda.",k,k,k,k,k,D.dYi,C.I,k,k)
p=A.aR(new A.B(C.ma,A.x(A.a([D.bwU,C.a6,p,C.ah,A.d(s?"Quando algu\xe9m pedir ajuda, o chamado aparece aqui na hora.":"Toque em Novo chamado, conte o problema e acompanhe a conversa aqui.",k,k,k,k,k,D.Al,C.I,k,k)],x),C.j,k,C.d,C.F,0,C.i),k),k,k,k)
s=p}else s=W.PU(A1.fU(!0,k,k,new B.dqT(l,j),s,k,D.b4t,k,k,C.B,new B.dqU(),!1),k,l.gbOJ())}}return A.by(k,C.L,A.x(A.a([new B.a0i(g,i,w,v,k),new A.B(K.Dn,u,k),new A.ac(k,52,t,k),A.Z(s,1)],x),C.j,k,C.d,C.e,0,C.i),k,h,k)}}
B.TA.prototype={
K(){var x=$.aD()
return new B.amA(new A.ci(C.aS,x),new A.ci(C.aS,x))}}
B.amA.prototype={
p(){var x=this.d,w=$.aD()
x.a1$=w
x.Y$=0
x=this.e
x.a1$=w
x.Y$=0
this.a5()},
azw(d){var x=null
return A.eb(x,new A.cb(4,A.p(12),C.bq),x,x,x,x,"",x,!0,new A.cb(4,A.p(12),C.bq),x,x,x,x,x,C.y,!0,x,x,x,x,new A.cb(4,A.p(12),D.K_),x,x,x,x,x,x,x,x,D.Al,d,x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)},
tk(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$tk=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=C.b.q(r.d.a.a)
k=C.b.q(r.e.a.a)
if(J.aq(l)===0||J.aq(k)===0){r.c.a_(y.q).f.aJ(D.dQf)
x=1
break}r.l(new B.dcv(r))
u=4
x=7
return A.b(r.a.c.a4I(l,k),$async$tk)
case 7:q=e
n=r.c
if(n==null){s=[1]
x=5
break}n.a_(y.q).f.aJ(A.cI(null,null,null,null,null,C.v,null,A.d("Chamado #"+q.b+" aberto. Enviamos a confirma\xe7\xe3o para seu e-mail.",null,null,null,null,null,null,null,null,null),null,C.a9,null,null,null,null,null,null,null,null,null,null))
n=r.c
n.toString
A.ad(n,!1).aH(q)
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
p=A.a1(j)
o=A.ak(j)
n=r.c
if(n!=null)n.a_(y.q).f.aJ(D.dPG)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.dcw(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$tk,w)},
A(d){var x=this,w=null,v=A.cT(w,C.t,!1,w,!0,C.v,w,A.cW(),x.d,w,w,w,w,w,2,x.azw("Ex: Problema ao carregar artigos"),C.G,!0,w,w,!0,w,!1,w,C.aH,w,w,w,w,w,w,w,100,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ak,w,w,w,w,w,w,w,w,w,w,w,D.Ir,!0,C.ag,w,C.aQ,w,w,w,w),u=A.cT(w,C.t,!1,w,!0,C.v,w,A.cW(),x.e,w,w,w,w,w,2,x.azw("Descreva seu problema ou sugest\xe3o..."),C.G,!0,w,w,!0,w,!1,w,C.aH,w,w,w,w,w,w,w,4000,w,10,7,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ak,w,w,w,w,w,w,w,w,w,w,w,D.Ir,!0,C.ag,w,C.aQ,w,w,w,w),t=x.f?w:x.gak8(),s=A.bP(C.o,w,w,w,w,C.f,w,M.aty,w,w,new A.bg(A.p(12),C.A),w,w,w),r=y.p
return A.by(w,C.L,A.x(A.a([D.fh6,A.Z(A.dz(A.aR(new A.b2(A3.Bo,A.x(A.a([D.ege,C.ah,v,C.K,D.ecM,C.ah,u,C.K,V.d_(x.f?N.zV:D.brA,w,D.eiA,t,s),C.z,D.eeB],r),C.av,w,C.d,C.e,0,C.i),w),w,w,w),w,C.G,w,C.ac,w,w,!1,C.B),1)],r),C.j,w,C.d,C.e,0,C.i),w,w,w)}}
B.BE.prototype={
K(){return new B.am9(new A.ci(C.aS,$.aD()),A.i9(0,!0,null,null),D.cu2)}}
B.am9.prototype={
gqx(){var x,w=this.d
if(w===$){x=this.a.e
this.d=x
w=x}return w},
giJ(){var x=this.r
return x===$?this.r=this.a.c:x},
a2(){var x=this
x.a7()
x.D6()
x.gqx().c6X(x.giJ().a,x.gacW())},
p(){var x=this,w=x.Q
if(w!=null)w.T(0)
x.gqx().a9j()
w=x.e
w.a1$=$.aD()
w.Y$=0
x.f.p()
x.a5()},
acX(){var x=this.Q
if(x!=null)x.T(0)
this.Q=A.cB(C.cM,new B.cVo(this))},
lE(d){return this.bhe(d)},
D6(){return this.lE(!1)},
bhe(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$lE=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.cVq(s))
u=4
n=s.gqx()
x=7
return A.b(n.a8B(s.giJ().a),$async$lE)
case 7:r=f
x=8
return A.b(n.zT(s.a.d),$async$lE)
case 8:q=f
if(s.c==null){x=1
break}s.l(new B.cVr(s,r,q))
n.a8w(s.giJ().a).bZ(new B.cVs())
s.bKZ()
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a1(l)
o=A.ak(l)
if(s.c==null){x=1
break}s.l(new B.cVt(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$lE,w)},
bKZ(){$.aJ.p1$.push(new B.cVw(this))},
tk(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$tk=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=r.e
m=C.b.q(n.a.a)
if(J.aq(m)===0||r.y){x=1
break}r.l(new B.cVu(r))
u=4
x=7
return A.b(r.gqx().a6S(r.giJ().a,m),$async$tk)
case 7:n.cc(0,C.bL)
x=8
return A.b(r.lE(!0),$async$tk)
case 8:s.push(6)
x=5
break
case 4:u=3
l=t.pop()
q=A.a1(l)
p=A.ak(l)
n=r.c
if(n!=null)n.a_(y.q).f.aJ(D.dPC)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.cVv(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$tk,w)},
Nq(d){return this.bbe(d)},
bbe(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Nq=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gqx().a51(s.giJ().a,d),$async$Nq)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.cVp(s,r))
s.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,C.v,null,A.d("Chamado #"+r.b+": "+B.dMk(d)+".",null,null,null,null,null,null,null,null,null),null,C.a9,null,null,null,null,null,null,null,null,null,null))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.a1(m)
p=A.ak(m)
n=s.c
if(n!=null)n.a_(y.q).f.aJ(D.dQo)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Nq,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.giJ(),i=l.giJ()
if(l.a.d){x=l.giJ()
w=l.giJ()
v=l.giJ().at.length===0?"":" \u2022 "+l.giJ().at
v=x.e+" \u2022 "+w.d+v
x=v}else x="Conversa com a equipe"
w=l.a.d?I.bvv(k,k,D.bsS,k,new B.cVx(l),new B.cVy(l),"Status do chamado",y.N):k
v=y.p
u=A.a([new B.al5(l.giJ().r,k),new B.Gn(B.dWD(l.giJ().f,l.giJ().x),F.cp,O.Od,k)],v)
if(l.a.d)u.push(new B.Gn("Prioridade "+B.dLP(l.giJ()),B.e8r(B.dLP(l.giJ())),C.yw,k))
if(l.a.d&&l.giJ().ax.length!==0)u.push(new B.Gn(l.giJ().ax,C.ai,C.h6,k))
u=A.cs(C.az,u,C.fm,k,6,6)
t=B.dTF(l.giJ().Q)
s=B.dWE(l.giJ().Q)
r=l.giJ().r==="fechado"&&!l.a.d?"Chamado fechado. Abra um novo chamado se precisar.":"Mensagens novas aparecem aqui na hora."
r=A.a([u,C.M,A.d("Aberto em "+t+" ("+s+"). "+r,k,k,k,k,k,D.awv,k,k,k)],v)
if(l.a.d){u=A.a([],v)
for(t=y.O,q=0;q<4;++q){p=D.cIB[q]
s=A.d(B.dMk(p),k,k,k,k,k,k,k,k,k)
o=l.r
if(o===$){o=l.r=l.a.c
n=o}else n=o
m=n.r===p?C.f:C.a4
u.push(L.iG(C.y,new A.z("suporte-triagem-interna-"+p,t),s,k,new A.t(!0,m,k,"Barlow",k,k,12.5,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.cVz(l,p),o.r===p,C.o,k,k,C.bq))}C.c.v(r,A.a([C.X,D.ebe,C.ah,A.cs(C.az,u,C.aM,k,6,6)],v))}u=A.x(r,C.n,k,C.d,C.e,0,C.i)
if(l.x)t=C.eW
else{t=l.z
t=t!=null?A.aR(B.e09(A.d(t,k,k,k,k,k,k,k,k,k),new B.cVA(l)),k,k,k):A.jl(!0,k,l.f,new B.cVB(l),J.aq(l.w),k,k,k,A4.a_M,k,k,C.B)}t=A.Z(t,1)
s=l.a.d||l.giJ().r!=="fechado"
r=l.a.d?"Responder como equipe...":"Escreva sua mensagem..."
s=A.Z(A.cT(k,C.t,!1,k,!0,C.v,k,A.cW(),l.e,k,k,k,k,k,2,A.eb(k,new A.cb(4,A.p(18),C.bq),k,k,k,k,"",k,!0,new A.cb(4,A.p(18),C.bq),k,k,k,k,k,C.aW,!0,k,k,k,k,new A.cb(4,A.p(18),D.K_),k,k,k,k,k,k,k,k,D.Al,r,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.G,!0,k,k,!0,s,!1,k,C.aH,k,k,k,D.f8T,k,k,k,4000,k,5,1,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,C.ak,k,k,k,k,k,k,k,k,k,k,k,D.Ir,!0,C.ag,k,C.aQ,k,C.Th,k,k),1)
r=l.y?k:l.gak8()
m=A.hM(k,C.o,k,k,k,k,k,k,k,C.f,k,k,k,k,k,k,k,k,k,k)
return A.by(k,C.L,A.x(A.a([new B.a0i("#"+j.b+" "+i.f,x,k,w,k),new A.B(T.a_N,u,k),t,A.ch(!0,A.r(k,A.M(A.a([s,C.O,A2.vO(k,l.y?N.zV:M.a3j,D.fdf,r,m,"Enviar")],v),C.d3,k,C.d,C.e,0,k,k),C.h,k,k,Z.Kd,k,k,k,k,D.b37,k,k,k),C.W,!1)],v),C.j,k,C.d,C.e,0,C.i),k,k,k)}}
B.asl.prototype={
A(d){var x,w,v,u,t,s=null
d.a_(y._)
x=A.az(d).p4
w=x.d
if(w==null)w=16
v=x.e
if(v==null){v=A.az(d).ok.ax
v.toString}u=x.b
v=v.cj(u==null?new B.bVM(d,s,s,6,16,s,C.cw,Q.Vm,s).gadr().go:u)
u=x.f
if(u==null)u=C.cw
t=A.pp(new B.aMk(w,A.r(C.w,this.z,C.a1,s,s,new A.nm(this.c,s,s,s,C.b0),s,s,s,s,u,s,s,s),s),s,s,C.e1,!0,v,s,s,C.bN)
return t}}
B.aMk.prototype={
bq(d){var x=new B.akl(this.e,null,new A.cL(),A.bN())
x.bp()
x.sc3(null)
return x}}
B.akl.prototype={
c8(d){return this.aP(C.cC,d,this.gc9())},
c6(d){return Math.max(this.aP(C.d7,1/0,this.gcs()),this.Y4(d))},
c7(d){return this.aP(C.d7,d,this.gcs())},
ca(d){return Math.max(this.X,this.Y3(d))},
ayh(d,e){var x=Math.max(this.X,d.aP(C.d7,e.b,d.gcs()))
return e.LM(x,Math.max(d.aP(C.cC,e.d,d.gc9()),x))},
ayT(d,e){var x,w=this.P$
w.toString
x=e.$2(w,this.ayh(w,d))
w=x.b
if(w>x.a)return new A.ao(w,w)
return x},
dC(d){return this.ayT(d,A.lU())},
er(d,e){var x=this.P$
x.toString
return x.h3(this.ayh(x,d),e)},
cr(){this.fy=this.ayT(y.k.a(A.aw.prototype.gak.call(this)),A.tE())}}
B.bVM.prototype={
gadr(){var x,w=this,v=w.z
if(v===$){v=w.y
if(v===$){x=A.az(w.x)
w.y!==$&&A.ba()
w.y=x
v=x}w.z!==$&&A.ba()
v=w.z=v.ax}return v},
gc2(d){return this.gadr().fy},
gur(){return this.gadr().go},
gfQ(){return A.az(this.x).ok.ax}}
var z=a.updateTypes(["C(mY)","U(U)","a9<~>()","~()","c(mY)","a9<~>({silencioso:C})","o(mY)","o(mY,mY)","o(o,mY)","TA(D)","BE(D)","L<rX<c>>(D)"])
B.dNi.prototype={
$1(d){return C.c.aO(d,C.b.gdM(this.a))},
$S:187}
B.dIz.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJy.prototype={
$1(d){return d.c},
$S:z+4}
B.bJz.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJA.prototype={
$0(){return this.a},
$S:1618}
B.bJB.prototype={
$1(d){return this.a.$0()},
$S:152}
B.bJC.prototype={
$1(d){return this.a.$0()},
$S:152}
B.bJD.prototype={
$1(d){return this.a.$0()},
$S:152}
B.bJE.prototype={
$1(d){return this.a.$0()},
$S:152}
B.bXA.prototype={
$0(){return A.ny(this.b,this.a.e)},
$S:0}
B.bVG.prototype={
$2(d,e){},
$S:76}
B.dqu.prototype={
$0(){var x=this.a
if(x.c!=null)x.lE(!0)},
$S:0}
B.dqv.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
B.dqw.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1
x.r=null},
$S:0}
B.dqx.prototype={
$0(){var x=this.a
x.f=!1
x.r="N\xe3o foi poss\xedvel carregar os chamados. Toque para tentar de novo."},
$S:0}
B.dqy.prototype={
$1(d){return!D.w8.k(0,d.r)},
$S:z+0}
B.dqz.prototype={
$1(d){return D.w8.k(0,d.r)},
$S:z+0}
B.dqA.prototype={
$1(d){return d.r===this.a},
$S:z+0}
B.dqD.prototype={
$1(d){return!D.w8.k(0,d.r)},
$S:z+0}
B.dqE.prototype={
$1(d){return D.w8.k(0,d.r)},
$S:z+0}
B.dqF.prototype={
$1(d){return d.r===this.a.w},
$S:z+0}
B.dqG.prototype={
$1(d){var x=d.f
return C.b.k(B.dBP("#"+d.b+" "+d.e+" "+d.d+" "+d.at+" "+x+" "+B.dWD(x,d.x)+" "+d.ax),this.a)},
$S:z+0}
B.dqI.prototype={
$1(d){var x
switch(B.dLP(d)){case"Alta":x=0
break
case"M\xe9dia":x=1
break
default:x=2
break}return x},
$S:z+6}
B.dqH.prototype={
$2(d,e){var x,w,v=this.a,u=J.qe(v.$1(d),v.$1(e))
if(u!==0)return u
x=C.m.ab(e.z,d.z)
if(x!==0)return x
v=e.w
if(v==null)v=A.dg(2000,1,1,0,0,0)
w=d.w
return v.ab(0,w==null?A.dg(2000,1,1,0,0,0):w)},
$S:z+7}
B.dqB.prototype={
$2(d,e){return d+(this.a.a.c?e.z:e.y)},
$S:z+8}
B.dqC.prototype={
$1(d){return new B.TA(this.a.gqx(),null)},
$S:z+9}
B.dqt.prototype={
$1(d){var x=this.a
return new B.BE(this.b,x.a.c,x.gqx(),null)},
$S:z+10}
B.dqN.prototype={
$1(d){return!D.w8.k(0,d.r)},
$S:z+0}
B.dqO.prototype={
$0(){this.a.D6()
return null},
$S:0}
B.dqQ.prototype={
$1(d){var x=this.a
return x.l(new B.dqL(x,d))},
$S:3}
B.dqL.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.dqP.prototype={
$0(){var x=this.a
return x.l(new B.dqM(x))},
$S:0}
B.dqM.prototype={
$0(){var x=this.a
x.x.cc(0,C.bL)
x.y=""},
$S:0}
B.dqR.prototype={
$1(d){var x=this.a
return x.l(new B.dqK(x,this.b))},
$S:6}
B.dqK.prototype={
$0(){return this.a.w=this.b.a},
$S:0}
B.dqS.prototype={
$0(){this.a.D6()
return null},
$S:0}
B.dqU.prototype={
$2(d,e){return C.X},
$S:11}
B.dqT.prototype={
$2(d,e){var x,w,v,u=null,t=this.b[e],s=this.a,r=s.a.c?t.z:t.y,q=B.dLP(t),p=A.p(16),o=A.p(16),n=y.p,m=A.a([],n)
if(s.a.c)C.c.v(m,A.a([new B.aGD(t,u),C.U],n))
x=A.a([A.d(s.a.c&&t.e.length!==0?t.e:"#"+t.b+" "+t.f,u,1,C.x,u,u,D.e0L,u,u,u)],n)
if(s.a.c){w=A.a([C.aD,A.d(t.d,u,1,C.x,u,u,E.At,u,u,u)],n)
v=t.at
if(v.length!==0)w.push(A.d(v,u,1,C.x,u,u,E.At,u,u,u))
C.c.v(x,w)}m.push(A.Z(A.x(x,C.n,u,C.d,C.e,0,C.i),1))
m.push(C.O)
x=A.a([new B.al5(t.r,u)],n)
if(r>0)C.c.v(x,A.a([C.ah,new B.asl(C.o,A.d(""+r+" n\xe3o lidas",u,u,u,u,u,u,u,u,u),u)],n))
m.push(A.x(x,C.d3,u,C.d,C.e,0,C.i))
m=A.a([A.M(m,C.n,u,C.d,C.e,0,u,u)],n)
if(s.a.c)C.c.v(m,A.a([C.X,A.d("#"+t.b+" "+t.f,u,2,C.x,u,u,D.e5e,u,u,u)],n))
m.push(C.M)
x=t.x
w=A.a([new B.Gn(B.dWD(t.f,x),F.cp,O.Od,u)],n)
if(s.a.c)w.push(new B.Gn("Prioridade "+q,B.e8r(q),C.yw,u))
if(s.a.c&&t.ax.length!==0)w.push(new B.Gn(t.ax,C.ai,C.h6,u))
m.push(A.cs(C.az,w,C.aM,u,6,6))
if(x.length!==0)C.c.v(m,A.a([C.M,A.d(x,u,2,C.x,u,u,D.Al,u,u,u)],n))
m.push(C.X)
x=t.Q
m.push(A.cs(C.az,A.a([A.d("Aberto em "+B.dTF(x)+" ("+B.dWE(x)+")",u,u,u,u,u,D.e3I,u,u,u),A.d("\xdaltima mensagem "+B.dWE(t.w),u,u,u,u,u,D.awv,u,u,u)],n),C.aM,u,4,14))
return A.aX(!1,C.H,!0,u,A.aA(!1,o,!0,new A.B(C.ac,A.x(m,C.n,u,C.d,C.e,0,C.i),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new B.dqJ(s,t),u,u,u,u,u,u,u),C.h,C.y,0,u,u,new A.bg(p,C.bq),u,u,C.R)},
$S:69}
B.dqJ.prototype={
$0(){this.a.Jb(this.b)
return null},
$S:0}
B.dcv.prototype={
$0(){return this.a.f=!0},
$S:0}
B.dcw.prototype={
$0(){return this.a.f=!1},
$S:0}
B.cVo.prototype={
$0(){var x=this.a
if(x.c!=null)x.lE(!0)},
$S:0}
B.cVq.prototype={
$0(){var x=this.a
x.x=!0
x.z=null},
$S:0}
B.cVr.prototype={
$0(){var x,w,v,u,t=this.a
t.w=this.b
for(w=J.aj(this.c);w.t();){x=w.gC(w)
v=x.a
u=t.r
if(v===(u===$?t.r=t.a.c:u).a)t.r=x}t.x=!1
t.z=null},
$S:0}
B.cVs.prototype={
$2(d,e){},
$S:21}
B.cVt.prototype={
$0(){var x=this.a
x.x=!1
x.z="N\xe3o foi poss\xedvel carregar a conversa."},
$S:0}
B.cVw.prototype={
$1(d){var x=this.a.f,w=x.f
if(w.length===0)return
w=C.c.gd3(w).Q
w.toString
x.eK(w,C.d9,C.hm)},
$S:5}
B.cVu.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cVv.prototype={
$0(){return this.a.y=!1},
$S:0}
B.cVp.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cVy.prototype={
$1(d){this.a.Nq(d)
return null},
$S:3}
B.cVx.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=A.a([],y.X)
for(x=y.N,w=this.a,v=y.p,u=0;u<5;++u){t=D.cpA[u]
s=A.a([],v)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(D.bx6)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(C.O)
s.push(A.d(B.dMk(t),q,q,q,q,q,q,q,q,q))
p.push(I.bvz(new A.aU(C.E,C.d,C.e,C.j,q,C.i,q,0,s,q),t,x))}return p},
$S:z+11}
B.cVz.prototype={
$1(d){this.a.Nq(this.b)
return null},
$S:6}
B.cVA.prototype={
$0(){this.a.D6()
return null},
$S:0}
B.cVB.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=J.w(p.w,e),n=p.a.d,m=o.c,l=n?m==="admin":m==="usuario"
if(m==="admin")x="Equipe Estudos Jur\xeddicos"
else x=n?p.giJ().e:"Voc\xea"
p=l?C.aB:C.a8
n=A.ab(d,C.T,y.l).w
m=l?C.o:C.y
w=A.ah(l?C.o:C.a0,1)
v=l?16:4
u=l?4:16
t=A.d(x,q,q,q,q,q,A.af(q,q,l?C.b6:C.a5,q,q,q,q,q,"Barlow",q,q,12,q,q,C.q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
s=P.jo(o.d,q,q,D.e0A,q)
r=B.dTF(o.e)
return new A.bV(p,q,q,A.r(q,A.x(A.a([t,C.cB,s,C.aa,A.d(r,q,q,q,q,q,A.af(q,q,l?C.b6:C.a5,q,q,q,q,q,"Barlow",q,q,11,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],y.p),C.n,q,C.d,C.e,0,C.i),C.h,q,new A.ay(0,n.a.a*0.82,0,1/0),new A.u(m,q,w,new A.aB(C.eK,C.eK,new A.ap(v,v),new A.ap(u,u)),q,q,C.k),q,q,q,C.bo,D.b3n,q,q,q),q)},
$S:592};(function installTearOffs(){var x=a._instance_0u,w=a.installInstanceTearOff,v=a._instance_1u
var u
x(u=B.amZ.prototype,"gacW","acX",3)
w(u,"gbOJ",0,0,null,["$1$silencioso","$0"],["lE","D6"],5,0,0)
x(u,"gbCO","Im",2)
x(B.amA.prototype,"gak8","tk",2)
x(u=B.am9.prototype,"gacW","acX",3)
x(u,"gak8","tk",2)
v(u=B.akl.prototype,"gcA","c8",1)
v(u,"gc9","c6",1)
v(u,"gcE","c7",1)
v(u,"gcs","ca",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.c0,[B.dNi,B.dIz,B.bJy,B.bJz,B.bJB,B.bJC,B.bJD,B.bJE,B.dqy,B.dqz,B.dqA,B.dqD,B.dqE,B.dqF,B.dqG,B.dqI,B.dqC,B.dqt,B.dqN,B.dqQ,B.dqR,B.cVw,B.cVy,B.cVx,B.cVz])
x(A.Q,[B.mY,B.Xp,B.ad0])
x(A.cm,[B.bJA,B.bXA,B.dqu,B.dqv,B.dqw,B.dqx,B.dqO,B.dqL,B.dqP,B.dqM,B.dqK,B.dqS,B.dqJ,B.dcv,B.dcw,B.cVo,B.cVq,B.cVr,B.cVt,B.cVu,B.cVv,B.cVp,B.cVA])
x(A.a_,[B.a0i,B.al5,B.aGD,B.Gn,B.asl])
x(A.cM,[B.bVG,B.dqH,B.dqB,B.dqU,B.dqT,B.cVs,B.cVB])
x(A.Y,[B.BR,B.TA,B.BE])
x(A.a7,[B.amZ,B.amA,B.am9])
w(B.aMk,A.cP)
w(B.akl,A.wm)
w(B.bVM,A.UT)})()
A.bE(b.typeUniverse,JSON.parse('{"TA":{"Y":[],"m":[]},"BE":{"Y":[],"m":[]},"a0i":{"a_":[],"m":[]},"al5":{"a_":[],"m":[]},"aGD":{"a_":[],"m":[]},"Gn":{"a_":[],"m":[]},"BR":{"Y":[],"m":[]},"amZ":{"a7":["BR"]},"amA":{"a7":["TA"]},"am9":{"a7":["BE"]},"asl":{"a_":[],"m":[]},"aMk":{"cP":[],"bZ":[],"m":[]},"akl":{"av":[],"cR":["av"],"aw":[],"c6":[]},"elx":{"hi":[],"cN":[],"cO":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{_:x("elx"),k:x("ay"),w:x("mY"),G:x("q<mY>"),R:x("q<Xp>"),X:x("q<rX<c>>"),s:x("q<c>"),p:x("q<m>"),a:x("L<mY>"),K:x("L<Xp>"),f:x("V<@,@>"),l:x("d7"),t:x("Xp"),N:x("c"),O:x("z<c>"),q:x("ff"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.K_=new A.as(C.o,2,C.D,-1)
D.b37=new A.O(12,10,12,12)
D.b3n=new A.O(14,10,14,9)
D.b4t=new A.O(16,8,16,96)
D.bro=new A.a4(C.cN,null,C.a5,null,null,null)
D.brA=new A.a4(S.yB,null,null,null,null,null)
D.bsS=new A.a4(C.DZ,null,C.a4,null,null,null)
D.bv5=new A.a4(Y.O0,null,null,null,null,null)
D.bwU=new A.a4(A0.v1,52,C.o,null,null,null)
D.bx6=new A.a4(X.dq,18,null,null,null,null)
D.dzu=new A.X("abertos","Em aberto")
D.dx1=new A.X("aberto","Aberto")
D.dy8=new A.X("em_atendimento","Em atendimento")
D.dxP=new A.X("aguardando_usuario","Aguardando pessoa")
D.dzj=new A.X("resolvido","Resolvido")
D.cfe=x([D.dzu,D.dx1,D.dy8,D.dxP,D.dzj,R.rO],A.K("q<+(c,c)>"))
D.cpA=x(["aberto","em_atendimento","aguardando_usuario","resolvido","fechado"],y.s)
D.cu1=x([],y.G)
D.cu2=x([],y.R)
D.cyY=x(["id,avatar_url,plano,is_premium,celular,whatsapp","id,avatar_url,plano,is_premium,whatsapp","id,avatar_url,plano,is_premium","id,avatar_url,plano","id,avatar_url"],y.s)
D.cIB=x(["aberto","em_atendimento","aguardando_usuario","resolvido"],y.s)
D.d8O={resolvido:0,fechado:1}
D.w8=new A.c5(D.d8O,2,A.K("c5<c>"))
D.ecl=new A.E("Erro ao enviar mensagem. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dPC=new A.ef(D.ecl,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.eii=new A.E("Erro ao abrir chamado. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dPG=new A.ef(D.eii,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.eaJ=new A.E("Preencha todos os campos",null,null,null,null,null,null,null,null,null,null)
D.dQf=new A.ef(D.eaJ,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.edZ=new A.E("Erro ao mudar o status.",null,null,null,null,null,null,null,null,null,null)
D.dQo=new A.ef(D.edZ,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.Al=new A.t(!0,C.a5,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYi=new A.t(!0,C.a4,null,"Barlow",null,null,18,C.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Ir=new A.t(!0,C.a4,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0A=new A.t(!0,C.a4,null,"Barlow",null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0L=new A.t(!0,C.a4,null,"Barlow",null,null,16.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1f=new A.t(!0,C.a4,null,"Barlow",null,null,20,C.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awv=new A.t(!0,C.a5,null,"Barlow",null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3I=new A.t(!0,C.a4,null,"Barlow",null,null,12.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5e=new A.t(!0,C.a4,null,"Barlow",null,null,15,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9l=new A.E("Novo chamado",null,null,null,null,null,null,null,null,null,null)
D.e0n=new A.t(!0,C.a5,null,"Barlow",null,null,12,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebe=new A.E("Triagem interna",null,D.e0n,null,null,null,null,null,null,null,null)
D.ecM=new A.E("Mensagem",null,E.Ip,null,null,null,null,null,null,null,null)
D.e79=new A.t(!0,C.a5,null,"Barlow",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeB=new A.E("Voc\xea recebe um e-mail confirmando o chamado e outro quando a equipe responder.",null,D.e79,C.I,null,null,null,null,null,null,null)
D.ege=new A.E("Assunto",null,E.Ip,null,null,null,null,null,null,null,null)
D.eiA=new A.E("Abrir chamado",null,null,null,null,null,null,null,null,null,null)
D.f6P=new A.z("suporte-busca",y.O)
D.f8T=new A.z("suporte-campo-mensagem",y.O)
D.fdf=new A.z("suporte-enviar-mensagem",y.O)
D.fdg=new A.z("suporte-novo-chamado",y.O)
D.fh6=new B.a0i("Novo chamado","A equipe responde nesta conversa",null,null,null)})()};
(a=>{a["UUZSZBMhyd2Yrx9JYp9jz6QmJf0="]=a.current})($__dart_deferred_initializers__);