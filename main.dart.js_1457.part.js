((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,E,Q,H,I,K,R,S,T,U,B={
lP(d){var x=d==null?null:C.b.q(J.a2(d))
return x==null?"":x},
dUp(d){var x
if(typeof d=="number")x=C.l.a8(d)
else{x=A.b7(B.lP(d),null)
if(x==null)x=0}return x},
dyL(d){var x=A.en(B.lP(d))
return x==null?null:x.hS()},
dMF(d){var x="Aberto"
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
eLv(d){var x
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
dC6(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<24;++x){w="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7\xf1"[x]
v="aaaaaeeeeiiiiooooouuuucn"[x]
u=A.a6(u,w,v)}return u},
dX0(d,e){var x=new B.dND(B.dC6(d+" "+e)),w=y.s
if(x.$1(A.a(["pagamento","pix","cartao","assinatura","premium","plano","cobranca","reembolso","estorno"],w)))return"Pagamento e plano"
if(x.$1(A.a(["login","senha","entrar","acesso","conta","google","cadastro"],w)))return"Login e conta"
if(x.$1(A.a(["erro","nao abre","nao carrega","travou","bug","falha","quebrou"],w)))return"Erro no aplicativo"
if(x.$1(A.a(["audio","video","aula","lei","artigo","questao","flashcard","conteudo","livro"],w)))return"Conte\xfado"
if(x.$1(A.a(["sugestao","ideia","melhoria"],w)))return"Sugest\xe3o"
return"Outro assunto"},
dM8(d){var x,w,v,u,t,s=36e8
if(D.w9.k(0,d.r))return"Baixa"
x=B.dC6(d.f+" "+d.x)
w=C.c.aO(A.a(["urgente","pagamento","pix","nao consigo entrar","sem acesso","cobranca"],y.s),C.b.gdN(x))
v=d.w
if(v==null)v=d.Q
if(v==null)u=C.Z
else{t=Date.now()
u=new A.aK(t,0,!1).d0(v)}if(w||d.z>=3||C.m.ah(u.a,s)>=48)return"Alta"
if(d.z>0||C.m.ah(u.a,s)>=12)return"M\xe9dia"
return"Normal"},
dX1(d){var x,w,v
if(d==null)return"sem data registrada"
x=Date.now()
x=new A.aK(x,0,!1).d0(d).a
if(x<0||C.m.ah(x,6e7)<1)return"agora mesmo"
w=C.m.ah(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=C.m.ah(x,36e8)
if(w<24)return"h\xe1 "+w+" h"
x=C.m.ah(x,864e8)
if(x<30)return x===1?"h\xe1 1 dia":"h\xe1 "+x+" dias"
v=C.m.ah(x,30)
return v===1?"h\xe1 1 m\xeas":"h\xe1 "+v+" meses"},
eO_(d,e){var x,w,v,u=C.b.q(d)
u=u.length!==0?u:C.b.q(e)
x=C.b.dt(u,A.R("[\\s@._-]+",!0,!1,!1,!1))
w=A.a3(x).i("S<1>")
v=A.G(new A.S(x,new B.dIT(),w),w.i("J.E"))
x=v.length
if(x===0)return"?"
if(x===1)return C.b.Z(C.c.gN(v),0,1).toUpperCase()
return(C.b.Z(C.c.gN(v),0,1)+C.b.Z(C.c.gam(v),0,1)).toUpperCase()},
dPx(d){var x,w,v,u,t,s,r="created_at",q="foto_url",p="telefone",o=J.P(d),n=B.lP(o.h(d,"id")),m=B.dUp(o.h(d,"numero")),l=B.lP(o.h(d,"user_id")),k=B.lP(o.h(d,"email")),j=B.lP(o.h(d,"nome")),i=B.lP(o.h(d,"assunto")),h=B.lP(o.h(d,"status")).length===0?"aberto":B.lP(o.h(d,"status")),g=B.dyL(o.h(d,"ultima_mensagem_em"))
if(g==null)g=B.dyL(o.h(d,r))
x=B.lP(o.h(d,"ultima_mensagem_resumo"))
w=B.dUp(o.h(d,"nao_lidas_usuario"))
v=B.dUp(o.h(d,"nao_lidas_admin"))
u=B.dyL(o.h(d,r))
t=B.lP(o.h(d,q)).length!==0?B.lP(o.h(d,q)):B.lP(o.h(d,"avatar_url"))
if(B.lP(o.h(d,p)).length!==0)s=B.lP(o.h(d,p))
else s=B.lP(o.h(d,"celular")).length!==0?B.lP(o.h(d,"celular")):B.lP(o.h(d,"whatsapp"))
return new B.mY(n,m,l,k,j,i,h,g,x,w,v,u,t,s,B.lP(o.h(d,"plano")))},
e26(d){var x=J.P(d)
B.lP(x.h(d,"id"))
B.lP(x.h(d,"chamado_id"))
return new B.Xs(B.lP(x.h(d,"autor_tipo")),B.lP(x.h(d,"mensagem")),B.dyL(x.h(d,"created_at")))},
dU0(d){var x,w
if(d==null)return""
x=new A.aK(Date.now(),0,!1)
w=C.b.aN(C.m.n(A.j4(d)),2,"0")+":"+C.b.aN(C.m.n(A.kx(d)),2,"0")
if(A.cH(d)===A.cH(x)&&A.cB(d)===A.cB(x)&&A.d9(d)===A.d9(x))return"Hoje, "+w
return C.b.aN(C.m.n(A.d9(d)),2,"0")+"/"+C.b.aN(C.m.n(A.cB(d)),2,"0")+"/"+A.cH(d)+", "+w},
e8R(d){var x
switch(d){case"Alta":x=C.o
break
case"M\xe9dia":x=C.ai
break
default:x=C.a5
break}return x},
dSh(d,e){return new B.BS(d,e,null)},
dND:function dND(d){this.a=d},
dIT:function dIT(){},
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
Xs:function Xs(d,e,f){this.c=d
this.d=e
this.e=f},
ad4:function ad4(){this.a=null},
bJM:function bJM(){},
bJN:function bJN(){},
bJO:function bJO(d){this.a=d},
bJP:function bJP(d){this.a=d},
bJQ:function bJQ(d){this.a=d},
bJR:function bJR(d){this.a=d},
bJS:function bJS(d){this.a=d},
a0l:function a0l(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bXO:function bXO(d,e){this.a=d
this.b=e},
al8:function al8(d,e){this.c=d
this.a=e},
aGI:function aGI(d,e){this.c=d
this.a=e},
bVU:function bVU(){},
Go:function Go(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
BS:function BS(d,e,f){this.c=d
this.e=e
this.a=f},
an1:function an1(d,e){var _=this
_.d=$
_.e=d
_.f=!0
_.r=null
_.w="abertos"
_.x=e
_.y=""
_.c=_.a=_.z=null},
dqJ:function dqJ(d){this.a=d},
dqK:function dqK(d){this.a=d},
dqL:function dqL(d,e){this.a=d
this.b=e},
dqM:function dqM(d){this.a=d},
dqN:function dqN(){},
dqO:function dqO(){},
dqP:function dqP(d){this.a=d},
dqS:function dqS(){},
dqT:function dqT(){},
dqU:function dqU(d){this.a=d},
dqV:function dqV(d){this.a=d},
dqX:function dqX(){},
dqW:function dqW(d){this.a=d},
dqQ:function dqQ(d){this.a=d},
dqR:function dqR(d){this.a=d},
dqI:function dqI(d,e){this.a=d
this.b=e},
dr1:function dr1(){},
dr2:function dr2(d){this.a=d},
dr4:function dr4(d){this.a=d},
dr_:function dr_(d,e){this.a=d
this.b=e},
dr3:function dr3(d){this.a=d},
dr0:function dr0(d){this.a=d},
dr5:function dr5(d,e){this.a=d
this.b=e},
dqZ:function dqZ(d,e){this.a=d
this.b=e},
dr6:function dr6(d){this.a=d},
dr8:function dr8(){},
dr7:function dr7(d,e){this.a=d
this.b=e},
dqY:function dqY(d,e){this.a=d
this.b=e},
TB:function TB(d,e){this.c=d
this.a=e},
amD:function amD(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=null},
dcM:function dcM(d){this.a=d},
dcN:function dcN(d){this.a=d},
BF:function BF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amc:function amc(d,e,f){var _=this
_.d=$
_.e=d
_.f=e
_.r=$
_.w=f
_.x=!0
_.y=!1
_.c=_.a=_.Q=_.z=null},
cVF:function cVF(d){this.a=d},
cVH:function cVH(d){this.a=d},
cVI:function cVI(d,e,f){this.a=d
this.b=e
this.c=f},
cVJ:function cVJ(){},
cVK:function cVK(d){this.a=d},
cVN:function cVN(d){this.a=d},
cVL:function cVL(d){this.a=d},
cVM:function cVM(d){this.a=d},
cVG:function cVG(d,e){this.a=d
this.b=e},
cVP:function cVP(d){this.a=d},
cVO:function cVO(d){this.a=d},
cVQ:function cVQ(d,e){this.a=d
this.b=e},
cVR:function cVR(d){this.a=d},
cVS:function cVS(d){this.a=d},
asq:function asq(d,e,f){this.c=d
this.z=e
this.a=f},
aMq:function aMq(d,e,f){this.e=d
this.c=e
this.a=f},
ako:function ako(d,e,f,g){var _=this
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
bW_:function bW_(d,e,f,g,h,i,j,k,l){var _=this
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
e0x(d,e){var x=null
return new A.Wp(C.fj0,!1,e,x,x,x,x,C.h,x,!1,x,x,!0,x,d,x)}},D,L,V,W,X,M,F,Y,Z,N,O,A_,A0,A1,A2,A3,A4,A5,A6,P
J=c[1]
A=c[0]
C=c[2]
G=c[886]
E=c[987]
Q=c[232]
H=c[157]
I=c[941]
K=c[168]
R=c[1000]
S=c[258]
T=c[295]
U=c[518]
B=a.updateHolder(c[14],B)
D=c[998]
L=c[303]
V=c[235]
W=c[246]
X=c[207]
M=c[243]
F=c[277]
Y=c[475]
Z=c[566]
N=c[550]
O=c[553]
A_=c[551]
A0=c[262]
A1=c[244]
A2=c[214]
A3=c[296]
A4=c[482]
A5=c[999]
A6=c[309]
P=c[913]
B.mY.prototype={}
B.Xs.prototype={}
B.ad4.prototype={
gDe(){var x,w=$.b_().b
w===$&&A.f()
w=w.gaM().e.a
x=w==null?null:w.r
if(x==null)throw A.y(A.aS("Entre na sua conta para falar com o suporte."))
return x.a},
Rl(d){return this.bHN(d)},
bHN(d){var x=0,w=A.l(y.H),v=1,u=[],t,s,r,q,p,o
var $async$Rl=A.h(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
r=$.b_().b
r===$&&A.f()
r=r.ax
r===$&&A.f()
q=y.N
x=6
return A.b(r.qX("suporte-email",A.a5(["chamado_id",d],q,q)),$async$Rl)
case 6:v=1
x=5
break
case 3:v=2
o=u.pop()
t=A.a0(o)
s=A.ak(o)
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Rl,w)},
zT(d){return this.c4d(d)},
c4d(c1){var x=0,w=A.l(y.a),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$zT=A.h(function(c2,c3){if(c2===1){t.push(c3)
x=u}for(;;)switch(x){case 0:s.gDe()
j=$.b_().b
j===$&&A.f()
i=j.a0("suporte_chamados").aD(0,"id,numero,user_id,email,nome,assunto,status,ultima_mensagem_em,ultima_mensagem_resumo,nao_lidas_usuario,nao_lidas_admin,created_at")
x=3
return A.b((!c1?i.a9("user_id",s.gDe()):i).cc(0,"ultima_mensagem_em",!1).bB(200),$async$zT)
case 3:h=c3
j=y.G
g=A.a([],j)
for(f=y.f,e=J.fl(h,f),d=J.aj(e.a),e=e.$ti,a0=new A.fV(d,e.i("fV<1>")),e=e.c;a0.t();)g.push(B.dPx(e.a(d.gC(d))))
r=g
if(!c1||J.aq(r)===0){v=r
x=1
break}g=r
g=new A.aa(g,new B.bJM(),A.a3(g).i("aa<1,c>")).bE(0,new B.bJN())
g=A.cl(g,g.$ti.i("J.E"))
a1=A.G(g,A.N(g).c)
q=a1
if(J.aq(q)===0){v=r
x=1
break}g=y.N,a2=0
case 4:if(!(a2<5)){x=6
break}p=D.cyX[a2]
u=8
e=$.b_().b
e===$&&A.f()
e=e.a0("profiles").aD(0,p)
d=e.eR(e.eU("id","in.("+e.oU(q)+")"))
x=11
return A.b(new A.lg(d.a,d.b,A.h7("supabase.postgrest"),e.$ti),$async$zT)
case 11:o=c3
n=A.H(g,f)
for(e=J.fl(o,f),d=J.aj(e.a),e=e.$ti,a0=new A.fV(d,e.i("fV<1>")),e=e.c;a0.t();){m=e.a(d.gC(d))
a3=J.w(m,"id")
a3=a3==null?null:C.b.q(J.a2(a3))
if(a3==null)a3=""
J.rq(n,a3,new B.bJO(m))}l=A.a([],j)
for(e=r,d=e.length,a4=0;a4<e.length;e.length===d||(0,A.I)(e),++a4){k=e[a4]
a0=k
a3=J.w(n,k.c)
a3=a3==null?null:J.w(a3,"avatar_url")
a3=a3==null?null:C.b.q(J.a2(a3))
if(a3==null)a3=""
a5=J.w(n,k.c)
a5=a5==null?null:J.w(a5,"celular")
a5=a5==null?null:C.b.q(J.a2(a5))
if((a5==null?"":a5).length!==0){a5=J.w(n,k.c)
a5=a5==null?null:J.w(a5,"celular")
a5=a5==null?null:C.b.q(J.a2(a5))
if(a5==null)a5=""}else{a5=J.w(n,k.c)
a5=a5==null?null:J.w(a5,"whatsapp")
a5=a5==null?null:C.b.q(J.a2(a5))
if(a5==null)a5=""}a6=J.w(n,k.c)
a6=a6==null?null:J.w(a6,"plano")
a6=a6==null?null:C.b.q(J.a2(a6))
if((a6==null?"":a6).length!==0){a6=J.w(n,k.c)
a6=a6==null?null:J.w(a6,"plano")
a6=a6==null?null:C.b.q(J.a2(a6))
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
a8B(d){return this.c53(d)},
c53(d){var x=0,w=A.l(y.K),v,u=this,t,s,r,q,p
var $async$a8B=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u.gDe()
t=$.b_().b
t===$&&A.f()
x=3
return A.b(t.a0("suporte_mensagens").aD(0,"id,chamado_id,autor_tipo,mensagem,created_at").a9("chamado_id",d).cc(0,"created_at",!0).bB(500),$async$a8B)
case 3:s=f
t=A.a([],y.R)
for(r=J.fl(s,y.f),q=J.aj(r.a),r=r.$ti,p=new A.fV(q,r.i("fV<1>")),r=r.c;p.t();)t.push(B.e26(r.a(q.gC(q))))
v=t
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a8B,w)},
a4I(d,e){return this.bTt(d,e)},
bTt(d,e){var x=0,w=A.l(y.w),v,u=this,t,s,r,q,p,o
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
case 3:r=q.dPx(p.bQ(o.a(g),s,s))
u.Rl(r.a)
v=r
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a4I,w)},
a6S(d,e){return this.c07(d,e)},
c07(d,e){var x=0,w=A.l(y.t),v,u=this,t,s,r,q,p,o,n,m,l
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
case 3:q=p.e26(o.bQ(n.a(m.bQ(l.a(g),s,s).h(0,"mensagem")),s,s))
u.Rl(d)
v=q
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a6S,w)},
a8w(d){return this.c4P(d)},
c4P(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a8w=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:v.gDe()
u=$.b_().b
u===$&&A.f()
t=y.z
x=2
return A.b(u.h1("suporte_marcar_lido_estudos",A.a5(["p_chamado_id",d],y.N,t),t),$async$a8w)
case 2:return A.j(null,w)}})
return A.k($async$a8w,w)},
a51(d,e){return this.bUb(d,e)},
bUb(d,e){var x=0,w=A.l(y.w),v,u=this,t,s,r,q,p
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
case 3:v=r.dPx(q.bQ(p.a(g),s,s))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a51,w)},
c6Y(d){var x,w,v,u,t
this.a9j()
try{v=$.b_().b
v===$&&A.f()
u=Date.now()
v=v.ch
v===$&&A.f()
this.a=v.Th(0,"suporte-chamados-"+1000*u,C.x6).ER(new B.bJP(d),C.nK,"public","suporte_chamados").ER(new B.bJQ(d),C.aqz,"public","suporte_mensagens").XW(0)}catch(t){x=A.a0(t)
w=A.ak(t)}},
c6Z(d,e){var x,w,v,u,t
this.a9j()
try{v=$.b_().b
v===$&&A.f()
u=Date.now()
v=v.ch
v===$&&A.f()
this.a=v.Th(0,"suporte-conversa-"+d+"-"+1000*u,C.x6).a92(new B.bJR(e),C.nK,new H.Yn(I.H8,"chamado_id",d),"public","suporte_mensagens").a92(new B.bJS(e),C.aqA,new H.Yn(I.H8,"id",d),"public","suporte_chamados").XW(0)}catch(t){x=A.a0(t)
w=A.ak(t)}},
a9j(){var x,w,v,u,t=this.a
this.a=null
if(t==null)return
try{v=$.b_().b
v===$&&A.f()
v=v.ch
v===$&&A.f()
v.wP(t)}catch(u){x=A.a0(u)
w=A.ak(u)}}}
B.a0l.prototype={
A(d){var x=this,w=null,v=A.ab(d,C.bv,y.l).w,u=y.p,t=A.a([A.d(x.c,w,1,C.y,w,w,D.e1k,w,w,w)],u)
t.push(A.d(x.d,w,1,C.y,w,w,E.Ay,w,w,w))
u=A.a([new A.dL(new B.bXO(x,d),"Voltar",w),C.U,A.Z(A.x(t,C.n,w,C.d,C.e,0,C.i),1)],u)
t=x.f
if(t!=null)u.push(t)
return A.r(w,A.M(u,C.j,w,C.d,C.e,0,w,w),C.h,w,w,A0.l2,w,w,w,w,new A.O(16,v.r.b+8,16,12),w,w,w)},
gaq(){return this.c}}
B.al8.prototype={
A(d){var x=null,w=this.c,v=B.eLv(w),u=v.j(0.16),t=A.ah(v.j(0.55),1),s=A.p(999)
return A.r(x,A.d(B.dMF(w),x,x,x,x,x,A.ae(x,x,v,x,x,x,x,x,"Barlow",x,x,12,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.h,x,x,new A.u(u,x,t,s,x,x,C.k),x,x,x,x,C.N1,x,x,x)}}
B.aGI.prototype={
A(d){var x,w,v=null,u=this.c,t=u.as
t=C.b.O(t,"http")?t:""
x=t.length===0
w=x?v:new A.oH(t,1,v,C.cj)
x=x?v:new B.bVU()
return V.Nt(C.aW,A.d(B.eO_(u.e,u.d),v,v,v,v,v,A.ae(v,v,C.a4,v,v,v,v,v,"Barlow",v,v,17.28,v,v,C.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),w,v,x,24)}}
B.Go.prototype={
A(d){var x=null,w=this.d,v=w.j(0.14),u=A.ah(w.j(0.5),1),t=A.p(999),s=y.p,r=A.a([],s)
C.c.v(r,A.a([A.al(this.e,w,x,x,x,13),C.bB],s))
r.push(A.d(this.c,x,x,x,x,x,A.ae(x,x,w,x,x,x,x,x,"Barlow",x,x,11.5,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.r(x,A.M(r,C.j,x,C.d,C.E,0,x,x),C.h,x,x,new A.u(v,x,u,t,x,x,C.k),x,x,x,x,C.nr,x,x,x)}}
B.BS.prototype={
K(){return new B.an1(D.cu_,new A.ci(C.aS,$.aD()))}}
B.an1.prototype={
gqx(){var x=this.d
if(x===$){this.a.toString
x=this.d=new B.ad4()}return x},
a2(){var x=this
x.a7()
x.D6()
x.gqx().c6Y(x.gacW())},
p(){var x=this,w=x.z
if(w!=null)w.T(0)
w=x.x
w.a1$=$.aD()
w.Y$=0
x.gqx().a9j()
x.a5()},
acX(){var x=this.z
if(x!=null)x.T(0)
this.z=A.cA(C.i8,new B.dqJ(this))},
lE(d){return this.bhm(d)},
D6(){return this.lE(!1)},
bhm(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$lE=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.dqK(s))
u=4
x=7
return A.b(s.gqx().zT(s.a.c),$async$lE)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.dqL(s,r))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.a0(n)
p=A.ak(n)
if(s.c==null){x=1
break}s.l(new B.dqM(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$lE,w)},
bku(d){var x=this.e
switch(d){case"abertos":x=J.bG(x,new B.dqN()).gD(0)
break
case"resolvido":x=J.bG(x,new B.dqO()).gD(0)
break
case"todos":x=J.aq(x)
break
default:x=J.bG(x,new B.dqP(d)).gD(0)
break}return x},
gbON(){var x,w,v=this,u=v.w,t=v.e
switch(u){case"abertos":u=J.bG(t,new B.dqS())
u=A.G(u,u.$ti.i("J.E"))
break
case"resolvido":u=J.bG(t,new B.dqT())
u=A.G(u,u.$ti.i("J.E"))
break
case"todos":u=A.G(t,y.w)
break
default:u=J.bG(t,new B.dqU(v))
u=A.G(u,u.$ti.i("J.E"))
break}x=B.dC6(C.b.q(v.y))
if(x.length!==0){t=A.a3(u).i("S<1>")
w=A.G(new A.S(u,new B.dqV(x),t),t.i("J.E"))}else w=u
if(v.a.c)C.c.b9(w,new B.dqW(new B.dqX()))
return w},
gbOM(){return J.kH(this.e,0,new B.dqQ(this))},
Im(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Im=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.ad(s,!1).ai(A.bl(new B.dqR(u),null,y.w)),$async$Im)
case 3:t=e
if(t==null||u.c==null){x=1
break}x=4
return A.b(u.lE(!0),$async$Im)
case 4:if(u.c==null){x=1
break}x=5
return A.b(u.Jc(t),$async$Im)
case 5:case 1:return A.j(v,w)}})
return A.k($async$Im,w)},
Jc(d){return this.b8M(d)},
b8M(d){var x=0,w=A.l(y.H),v=this,u
var $async$Jc=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ad(u,!1).ai(A.bl(new B.dqI(v,d),null,y.H)),$async$Jc)
case 2:x=v.c!=null?3:4
break
case 3:x=5
return A.b(v.lE(!0),$async$Jc)
case 5:case 4:return A.j(null,w)}})
return A.k($async$Jc,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.gbON(),i=l.a.c,h=i?k:new A.I0(D.bv1,k,C.f,C.o,l.gbCQ(),!0,C.B2,D.e9p,D.fdl),g=i?"Suporte":"Fale com o Suporte"
i=i?""+J.bG(l.e,new B.dr1()).gD(0)+" abertos, "+l.gbOM()+" n\xe3o lidas":"Chamados e conversa com a equipe"
x=l.a
w=x.e
v=A.b5(k,k,k,k,L.a3t,k,k,new B.dr2(l),k,k,k,"Atualizar",k)
x=x.c?"Buscar nome, e-mail, telefone, assunto ou n\xfamero":"Buscar nos meus chamados"
u=l.y.length===0?k:A.b5(k,k,k,k,D.brk,k,k,new B.dr3(l),k,k,k,"Limpar busca",k)
u=A.cT(k,C.t,!1,k,!0,C.v,k,A.cW(),l.x,k,k,k,k,k,2,A.ea(k,new A.cb(4,A.p(14),C.bp),k,k,k,k,k,k,!0,new A.cb(4,A.p(14),C.bp),k,k,k,k,k,C.x,!0,k,k,k,k,new A.cb(4,A.p(14),D.K4),k,k,k,k,k,k,k,k,D.Ao,x,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,A6.Ez,k,k,k,k,k,k,u,k,k,k,k,k,k),C.H,!0,k,k,!0,k,!1,k,C.aH,k,k,k,D.f6T,k,k,k,k,k,1,k,k,!1,"\u2022",k,new B.dr4(l),k,k,k,!1,k,k,!1,k,!0,k,C.ak,k,k,k,k,k,k,k,k,k,k,k,D.Iw,!0,C.ag,k,C.aQ,k,k,k,k)
x=y.p
t=A.a([],x)
for(s=y.O,r=0;r<6;++r){q=D.cfe[r]
p=q.a
o=A.d(q.b+" ("+l.bku(p)+")",k,k,k,k,k,k,k,k,k)
n=l.w===p
m=n?C.f:C.a4
C.c.v(t,A.a([M.jg(C.x,new A.z("suporte-triagem-"+p,s),o,k,new A.t(!0,m,k,"Barlow",k,k,k,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.dr5(l,q),k,n,C.o,k,k,C.bp),C.O],x))}t=A.bn(!0,k,t,k,k,C.ll,k,k,C.F,!1)
if(l.f)s=C.f4
else{s=l.r
if(s!=null)s=A.aR(new A.B(C.cb,B.e0x(A.d(s,k,k,k,k,k,k,C.I,k,k),new B.dr6(l)),k),k,k,k)
else{s=j.length
if(s===0){s=l.a.c
p=A.d(s?"Nenhum chamado aqui.":"Nenhum chamado ainda.",k,k,k,k,k,D.dYl,C.I,k,k)
p=A.aR(new A.B(C.ma,A.x(A.a([D.bwQ,C.a6,p,C.ah,A.d(s?"Quando algu\xe9m pedir ajuda, o chamado aparece aqui na hora.":"Toque em Novo chamado, conte o problema e acompanhe a conversa aqui.",k,k,k,k,k,D.Ao,C.I,k,k)],x),C.j,k,C.d,C.E,0,C.i),k),k,k,k)
s=p}else s=X.PU(A1.fU(!0,k,k,new B.dr7(l,j),s,k,D.b4o,k,k,C.B,new B.dr8(),!1),k,l.gbOL())}}return A.by(k,C.L,A.x(A.a([new B.a0l(g,i,w,v,k),new A.B(L.Ds,u,k),new A.ac(k,52,t,k),A.Z(s,1)],x),C.j,k,C.d,C.e,0,C.i),k,h,k)}}
B.TB.prototype={
K(){var x=$.aD()
return new B.amD(new A.ci(C.aS,x),new A.ci(C.aS,x))}}
B.amD.prototype={
p(){var x=this.d,w=$.aD()
x.a1$=w
x.Y$=0
x=this.e
x.a1$=w
x.Y$=0
this.a5()},
azy(d){var x=null
return A.ea(x,new A.cb(4,A.p(12),C.bp),x,x,x,x,"",x,!0,new A.cb(4,A.p(12),C.bp),x,x,x,x,x,C.x,!0,x,x,x,x,new A.cb(4,A.p(12),D.K4),x,x,x,x,x,x,x,x,D.Ao,d,x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)},
tl(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$tl=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=C.b.q(r.d.a.a)
k=C.b.q(r.e.a.a)
if(J.aq(l)===0||J.aq(k)===0){r.c.a_(y.q).f.aJ(D.dQi)
x=1
break}r.l(new B.dcM(r))
u=4
x=7
return A.b(r.a.c.a4I(l,k),$async$tl)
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
p=A.a0(j)
o=A.ak(j)
n=r.c
if(n!=null)n.a_(y.q).f.aJ(D.dPJ)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.dcN(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$tl,w)},
A(d){var x=this,w=null,v=A.cT(w,C.t,!1,w,!0,C.v,w,A.cW(),x.d,w,w,w,w,w,2,x.azy("Ex: Problema ao carregar artigos"),C.H,!0,w,w,!0,w,!1,w,C.aH,w,w,w,w,w,w,w,100,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ak,w,w,w,w,w,w,w,w,w,w,w,D.Iw,!0,C.ag,w,C.aQ,w,w,w,w),u=A.cT(w,C.t,!1,w,!0,C.v,w,A.cW(),x.e,w,w,w,w,w,2,x.azy("Descreva seu problema ou sugest\xe3o..."),C.H,!0,w,w,!0,w,!1,w,C.aH,w,w,w,w,w,w,w,4000,w,10,7,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ak,w,w,w,w,w,w,w,w,w,w,w,D.Iw,!0,C.ag,w,C.aQ,w,w,w,w),t=x.f?w:x.gak9(),s=A.bP(C.o,w,w,w,w,C.f,w,N.atw,w,w,new A.bh(A.p(12),C.A),w,w,w),r=y.p
return A.by(w,C.L,A.x(A.a([D.fhd,A.Z(A.dJ(A.aR(new A.b4(A4.Bt,A.x(A.a([D.egi,C.ah,v,C.K,D.ecQ,C.ah,u,C.K,W.d_(x.f?O.zY:D.brw,w,D.eiE,t,s),C.z,D.eeF],r),C.av,w,C.d,C.e,0,C.i),w),w,w,w),w,C.H,w,C.ac,w,w,!1,C.B),1)],r),C.j,w,C.d,C.e,0,C.i),w,w,w)}}
B.BF.prototype={
K(){return new B.amc(new A.ci(C.aS,$.aD()),A.i9(0,!0,null,null),D.cu0)}}
B.amc.prototype={
gqx(){var x,w=this.d
if(w===$){x=this.a.e
this.d=x
w=x}return w},
giK(){var x=this.r
return x===$?this.r=this.a.c:x},
a2(){var x=this
x.a7()
x.D6()
x.gqx().c6Z(x.giK().a,x.gacW())},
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
this.Q=A.cA(C.cM,new B.cVF(this))},
lE(d){return this.bhd(d)},
D6(){return this.lE(!1)},
bhd(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$lE=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.cVH(s))
u=4
n=s.gqx()
x=7
return A.b(n.a8B(s.giK().a),$async$lE)
case 7:r=f
x=8
return A.b(n.zT(s.a.d),$async$lE)
case 8:q=f
if(s.c==null){x=1
break}s.l(new B.cVI(s,r,q))
n.a8w(s.giK().a).bV(new B.cVJ())
s.bL0()
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a0(l)
o=A.ak(l)
if(s.c==null){x=1
break}s.l(new B.cVK(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$lE,w)},
bL0(){$.aJ.p1$.push(new B.cVN(this))},
tl(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$tl=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=r.e
m=C.b.q(n.a.a)
if(J.aq(m)===0||r.y){x=1
break}r.l(new B.cVL(r))
u=4
x=7
return A.b(r.gqx().a6S(r.giK().a,m),$async$tl)
case 7:n.cd(0,C.bL)
x=8
return A.b(r.lE(!0),$async$tl)
case 8:s.push(6)
x=5
break
case 4:u=3
l=t.pop()
q=A.a0(l)
p=A.ak(l)
n=r.c
if(n!=null)n.a_(y.q).f.aJ(D.dPF)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.cVM(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$tl,w)},
Ns(d){return this.bbd(d)},
bbd(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Ns=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gqx().a51(s.giK().a,d),$async$Ns)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.cVG(s,r))
s.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,C.v,null,A.d("Chamado #"+r.b+": "+B.dMF(d)+".",null,null,null,null,null,null,null,null,null),null,C.a9,null,null,null,null,null,null,null,null,null,null))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.a0(m)
p=A.ak(m)
n=s.c
if(n!=null)n.a_(y.q).f.aJ(D.dQr)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Ns,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.giK(),i=l.giK()
if(l.a.d){x=l.giK()
w=l.giK()
v=l.giK().at.length===0?"":" \u2022 "+l.giK().at
v=x.e+" \u2022 "+w.d+v
x=v}else x="Conversa com a equipe"
w=l.a.d?K.bvF(k,k,D.bsN,k,new B.cVO(l),new B.cVP(l),"Status do chamado",y.N):k
v=y.p
u=A.a([new B.al8(l.giK().r,k),new B.Go(B.dX0(l.giK().f,l.giK().x),F.cp,P.Ol,k)],v)
if(l.a.d)u.push(new B.Go("Prioridade "+B.dM8(l.giK()),B.e8R(B.dM8(l.giK())),C.yw,k))
if(l.a.d&&l.giK().ax.length!==0)u.push(new B.Go(l.giK().ax,C.ai,C.h6,k))
u=A.cs(C.az,u,C.fm,k,6,6)
t=B.dU0(l.giK().Q)
s=B.dX1(l.giK().Q)
r=l.giK().r==="fechado"&&!l.a.d?"Chamado fechado. Abra um novo chamado se precisar.":"Mensagens novas aparecem aqui na hora."
r=A.a([u,C.M,A.d("Aberto em "+t+" ("+s+"). "+r,k,k,k,k,k,D.awt,k,k,k)],v)
if(l.a.d){u=A.a([],v)
for(t=y.O,q=0;q<4;++q){p=D.cIA[q]
s=A.d(B.dMF(p),k,k,k,k,k,k,k,k,k)
o=l.r
if(o===$){o=l.r=l.a.c
n=o}else n=o
m=n.r===p?C.f:C.a4
u.push(M.jg(C.x,new A.z("suporte-triagem-interna-"+p,t),s,k,new A.t(!0,m,k,"Barlow",k,k,12.5,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.cVQ(l,p),k,o.r===p,C.o,k,k,C.bp))}C.c.v(r,A.a([C.X,D.ebh,C.ah,A.cs(C.az,u,C.aM,k,6,6)],v))}u=A.x(r,C.n,k,C.d,C.e,0,C.i)
if(l.x)t=C.f4
else{t=l.z
t=t!=null?A.aR(B.e0x(A.d(t,k,k,k,k,k,k,k,k,k),new B.cVR(l)),k,k,k):A.j1(!0,k,l.f,new B.cVS(l),J.aq(l.w),k,k,k,A5.a_P,k,k,C.B)}t=A.Z(t,1)
s=l.a.d||l.giK().r!=="fechado"
r=l.a.d?"Responder como equipe...":"Escreva sua mensagem..."
s=A.Z(A.cT(k,C.t,!1,k,!0,C.v,k,A.cW(),l.e,k,k,k,k,k,2,A.ea(k,new A.cb(4,A.p(18),C.bp),k,k,k,k,"",k,!0,new A.cb(4,A.p(18),C.bp),k,k,k,k,k,C.aW,!0,k,k,k,k,new A.cb(4,A.p(18),D.K4),k,k,k,k,k,k,k,k,D.Ao,r,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.H,!0,k,k,!0,s,!1,k,C.aH,k,k,k,D.f8X,k,k,k,4000,k,5,1,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,C.ak,k,k,k,k,k,k,k,k,k,k,k,D.Iw,!0,C.ag,k,C.aQ,k,C.To,k,k),1)
r=l.y?k:l.gak9()
m=A.hM(k,C.o,k,k,k,k,k,k,k,C.f,k,k,k,k,k,k,k,k,k,k)
return A.by(k,C.L,A.x(A.a([new B.a0l("#"+j.b+" "+i.f,x,k,w,k),new A.B(U.a_Q,u,k),t,A.ch(!0,A.r(k,A.M(A.a([s,C.O,A2.vO(k,l.y?O.zY:N.a3l,D.fdk,r,m,"Enviar")],v),C.d4,k,C.d,C.e,0,k,k),C.h,k,k,A_.Ki,k,k,k,k,D.b32,k,k,k),C.W,!1)],v),C.j,k,C.d,C.e,0,C.i),k,k,k)}}
B.asq.prototype={
A(d){var x,w,v,u,t,s=null
d.a_(y._)
x=A.aB(d).p4
w=x.d
if(w==null)w=16
v=x.e
if(v==null){v=A.aB(d).ok.ax
v.toString}u=x.b
v=v.ck(u==null?new B.bW_(d,s,s,6,16,s,C.cw,R.Vs,s).gads().go:u)
u=x.f
if(u==null)u=C.cw
t=A.pp(new B.aMq(w,A.r(C.w,this.z,C.a1,s,s,new A.nm(this.c,s,s,s,C.b0),s,s,s,s,u,s,s,s),s),s,s,C.e1,!0,v,s,s,C.bN)
return t}}
B.aMq.prototype={
bq(d){var x=new B.ako(this.e,null,new A.cM(),A.bO())
x.bp()
x.sc3(null)
return x}}
B.ako.prototype={
c8(d){return this.aQ(C.cC,d,this.gc9())},
c6(d){return Math.max(this.aQ(C.d7,1/0,this.gcs()),this.Y6(d))},
c7(d){return this.aQ(C.d7,d,this.gcs())},
ca(d){return Math.max(this.X,this.Y5(d))},
ayj(d,e){var x=Math.max(this.X,d.aQ(C.d7,e.b,d.gcs()))
return e.LN(x,Math.max(d.aQ(C.cC,e.d,d.gc9()),x))},
ayV(d,e){var x,w=this.P$
w.toString
x=e.$2(w,this.ayj(w,d))
w=x.b
if(w>x.a)return new A.ao(w,w)
return x},
dC(d){return this.ayV(d,A.lT())},
es(d,e){var x=this.P$
x.toString
return x.h3(this.ayj(x,d),e)},
cr(){this.fy=this.ayV(y.k.a(A.aw.prototype.gak.call(this)),A.tE())}}
B.bW_.prototype={
gads(){var x,w=this,v=w.z
if(v===$){v=w.y
if(v===$){x=A.aB(w.x)
w.y!==$&&A.ba()
w.y=x
v=x}w.z!==$&&A.ba()
v=w.z=v.ax}return v},
gc2(d){return this.gads().fy},
gus(){return this.gads().go},
gfQ(){return A.aB(this.x).ok.ax}}
var z=a.updateTypes(["C(mY)","V(V)","a9<~>()","~()","c(mY)","a9<~>({silencioso:C})","o(mY)","o(mY,mY)","o(o,mY)","TB(D)","BF(D)","L<rX<c>>(D)"])
B.dND.prototype={
$1(d){return C.c.aO(d,C.b.gdN(this.a))},
$S:177}
B.dIT.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJM.prototype={
$1(d){return d.c},
$S:z+4}
B.bJN.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJO.prototype={
$0(){return this.a},
$S:1623}
B.bJP.prototype={
$1(d){return this.a.$0()},
$S:152}
B.bJQ.prototype={
$1(d){return this.a.$0()},
$S:152}
B.bJR.prototype={
$1(d){return this.a.$0()},
$S:152}
B.bJS.prototype={
$1(d){return this.a.$0()},
$S:152}
B.bXO.prototype={
$0(){return A.ny(this.b,this.a.e)},
$S:0}
B.bVU.prototype={
$2(d,e){},
$S:76}
B.dqJ.prototype={
$0(){var x=this.a
if(x.c!=null)x.lE(!0)},
$S:0}
B.dqK.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
B.dqL.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1
x.r=null},
$S:0}
B.dqM.prototype={
$0(){var x=this.a
x.f=!1
x.r="N\xe3o foi poss\xedvel carregar os chamados. Toque para tentar de novo."},
$S:0}
B.dqN.prototype={
$1(d){return!D.w9.k(0,d.r)},
$S:z+0}
B.dqO.prototype={
$1(d){return D.w9.k(0,d.r)},
$S:z+0}
B.dqP.prototype={
$1(d){return d.r===this.a},
$S:z+0}
B.dqS.prototype={
$1(d){return!D.w9.k(0,d.r)},
$S:z+0}
B.dqT.prototype={
$1(d){return D.w9.k(0,d.r)},
$S:z+0}
B.dqU.prototype={
$1(d){return d.r===this.a.w},
$S:z+0}
B.dqV.prototype={
$1(d){var x=d.f
return C.b.k(B.dC6("#"+d.b+" "+d.e+" "+d.d+" "+d.at+" "+x+" "+B.dX0(x,d.x)+" "+d.ax),this.a)},
$S:z+0}
B.dqX.prototype={
$1(d){var x
switch(B.dM8(d)){case"Alta":x=0
break
case"M\xe9dia":x=1
break
default:x=2
break}return x},
$S:z+6}
B.dqW.prototype={
$2(d,e){var x,w,v=this.a,u=J.qd(v.$1(d),v.$1(e))
if(u!==0)return u
x=C.m.ab(e.z,d.z)
if(x!==0)return x
v=e.w
if(v==null)v=A.dg(2000,1,1,0,0,0)
w=d.w
return v.ab(0,w==null?A.dg(2000,1,1,0,0,0):w)},
$S:z+7}
B.dqQ.prototype={
$2(d,e){return d+(this.a.a.c?e.z:e.y)},
$S:z+8}
B.dqR.prototype={
$1(d){return new B.TB(this.a.gqx(),null)},
$S:z+9}
B.dqI.prototype={
$1(d){var x=this.a
return new B.BF(this.b,x.a.c,x.gqx(),null)},
$S:z+10}
B.dr1.prototype={
$1(d){return!D.w9.k(0,d.r)},
$S:z+0}
B.dr2.prototype={
$0(){this.a.D6()
return null},
$S:0}
B.dr4.prototype={
$1(d){var x=this.a
return x.l(new B.dr_(x,d))},
$S:3}
B.dr_.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.dr3.prototype={
$0(){var x=this.a
return x.l(new B.dr0(x))},
$S:0}
B.dr0.prototype={
$0(){var x=this.a
x.x.cd(0,C.bL)
x.y=""},
$S:0}
B.dr5.prototype={
$1(d){var x=this.a
return x.l(new B.dqZ(x,this.b))},
$S:6}
B.dqZ.prototype={
$0(){return this.a.w=this.b.a},
$S:0}
B.dr6.prototype={
$0(){this.a.D6()
return null},
$S:0}
B.dr8.prototype={
$2(d,e){return C.X},
$S:12}
B.dr7.prototype={
$2(d,e){var x,w,v,u=null,t=this.b[e],s=this.a,r=s.a.c?t.z:t.y,q=B.dM8(t),p=A.p(16),o=A.p(16),n=y.p,m=A.a([],n)
if(s.a.c)C.c.v(m,A.a([new B.aGI(t,u),C.U],n))
x=A.a([A.d(s.a.c&&t.e.length!==0?t.e:"#"+t.b+" "+t.f,u,1,C.y,u,u,D.e0Q,u,u,u)],n)
if(s.a.c){w=A.a([C.aD,A.d(t.d,u,1,C.y,u,u,E.Ay,u,u,u)],n)
v=t.at
if(v.length!==0)w.push(A.d(v,u,1,C.y,u,u,E.Ay,u,u,u))
C.c.v(x,w)}m.push(A.Z(A.x(x,C.n,u,C.d,C.e,0,C.i),1))
m.push(C.O)
x=A.a([new B.al8(t.r,u)],n)
if(r>0)C.c.v(x,A.a([C.ah,new B.asq(C.o,A.d(""+r+" n\xe3o lidas",u,u,u,u,u,u,u,u,u),u)],n))
m.push(A.x(x,C.d4,u,C.d,C.e,0,C.i))
m=A.a([A.M(m,C.n,u,C.d,C.e,0,u,u)],n)
if(s.a.c)C.c.v(m,A.a([C.X,A.d("#"+t.b+" "+t.f,u,2,C.y,u,u,D.e5h,u,u,u)],n))
m.push(C.M)
x=t.x
w=A.a([new B.Go(B.dX0(t.f,x),F.cp,P.Ol,u)],n)
if(s.a.c)w.push(new B.Go("Prioridade "+q,B.e8R(q),C.yw,u))
if(s.a.c&&t.ax.length!==0)w.push(new B.Go(t.ax,C.ai,C.h6,u))
m.push(A.cs(C.az,w,C.aM,u,6,6))
if(x.length!==0)C.c.v(m,A.a([C.M,A.d(x,u,2,C.y,u,u,D.Ao,u,u,u)],n))
m.push(C.X)
x=t.Q
m.push(A.cs(C.az,A.a([A.d("Aberto em "+B.dU0(x)+" ("+B.dX1(x)+")",u,u,u,u,u,D.e3M,u,u,u),A.d("\xdaltima mensagem "+B.dX1(t.w),u,u,u,u,u,D.awt,u,u,u)],n),C.aM,u,4,14))
return A.aX(!1,C.G,!0,u,A.aA(!1,o,!0,new A.B(C.ac,A.x(m,C.n,u,C.d,C.e,0,C.i),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new B.dqY(s,t),u,u,u,u,u,u,u),C.h,C.x,0,u,u,new A.bh(p,C.bp),u,u,C.S)},
$S:73}
B.dqY.prototype={
$0(){this.a.Jc(this.b)
return null},
$S:0}
B.dcM.prototype={
$0(){return this.a.f=!0},
$S:0}
B.dcN.prototype={
$0(){return this.a.f=!1},
$S:0}
B.cVF.prototype={
$0(){var x=this.a
if(x.c!=null)x.lE(!0)},
$S:0}
B.cVH.prototype={
$0(){var x=this.a
x.x=!0
x.z=null},
$S:0}
B.cVI.prototype={
$0(){var x,w,v,u,t=this.a
t.w=this.b
for(w=J.aj(this.c);w.t();){x=w.gC(w)
v=x.a
u=t.r
if(v===(u===$?t.r=t.a.c:u).a)t.r=x}t.x=!1
t.z=null},
$S:0}
B.cVJ.prototype={
$2(d,e){},
$S:21}
B.cVK.prototype={
$0(){var x=this.a
x.x=!1
x.z="N\xe3o foi poss\xedvel carregar a conversa."},
$S:0}
B.cVN.prototype={
$1(d){var x=this.a.f,w=x.f
if(w.length===0)return
w=C.c.gd3(w).Q
w.toString
x.eI(w,C.d9,C.hm)},
$S:5}
B.cVL.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cVM.prototype={
$0(){return this.a.y=!1},
$S:0}
B.cVG.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cVP.prototype={
$1(d){this.a.Ns(d)
return null},
$S:3}
B.cVO.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=A.a([],y.X)
for(x=y.N,w=this.a,v=y.p,u=0;u<5;++u){t=D.cpy[u]
s=A.a([],v)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(D.bx2)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(C.O)
s.push(A.d(B.dMF(t),q,q,q,q,q,q,q,q,q))
p.push(K.bvJ(new A.aU(C.F,C.d,C.e,C.j,q,C.i,q,0,s,q),t,x))}return p},
$S:z+11}
B.cVQ.prototype={
$1(d){this.a.Ns(this.b)
return null},
$S:6}
B.cVR.prototype={
$0(){this.a.D6()
return null},
$S:0}
B.cVS.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=J.w(p.w,e),n=p.a.d,m=o.c,l=n?m==="admin":m==="usuario"
if(m==="admin")x="Equipe Estudos Jur\xeddicos"
else x=n?p.giK().e:"Voc\xea"
p=l?C.aB:C.a8
n=A.ab(d,C.T,y.l).w
m=l?C.o:C.x
w=A.ah(l?C.o:C.a0,1)
v=l?16:4
u=l?4:16
t=A.d(x,q,q,q,q,q,A.ae(q,q,l?C.b5:C.a5,q,q,q,q,q,"Barlow",q,q,12,q,q,C.q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
s=Q.jo(o.d,q,q,D.e0F,q)
r=B.dU0(o.e)
return new A.bW(p,q,q,A.r(q,A.x(A.a([t,C.cB,s,C.aa,A.d(r,q,q,q,q,q,A.ae(q,q,l?C.b5:C.a5,q,q,q,q,q,"Barlow",q,q,11,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],y.p),C.n,q,C.d,C.e,0,C.i),C.h,q,new A.az(0,n.a.a*0.82,0,1/0),new A.u(m,q,w,new A.ay(C.eK,C.eK,new A.ap(v,v),new A.ap(u,u)),q,q,C.k),q,q,q,C.bm,D.b3i,q,q,q),q)},
$S:590};(function installTearOffs(){var x=a._instance_0u,w=a.installInstanceTearOff,v=a._instance_1u
var u
x(u=B.an1.prototype,"gacW","acX",3)
w(u,"gbOL",0,0,null,["$1$silencioso","$0"],["lE","D6"],5,0,0)
x(u,"gbCQ","Im",2)
x(B.amD.prototype,"gak9","tl",2)
x(u=B.amc.prototype,"gacW","acX",3)
x(u,"gak9","tl",2)
v(u=B.ako.prototype,"gcA","c8",1)
v(u,"gc9","c6",1)
v(u,"gcE","c7",1)
v(u,"gcs","ca",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.c0,[B.dND,B.dIT,B.bJM,B.bJN,B.bJP,B.bJQ,B.bJR,B.bJS,B.dqN,B.dqO,B.dqP,B.dqS,B.dqT,B.dqU,B.dqV,B.dqX,B.dqR,B.dqI,B.dr1,B.dr4,B.dr5,B.cVN,B.cVP,B.cVO,B.cVQ])
x(A.Q,[B.mY,B.Xs,B.ad4])
x(A.ck,[B.bJO,B.bXO,B.dqJ,B.dqK,B.dqL,B.dqM,B.dr2,B.dr_,B.dr3,B.dr0,B.dqZ,B.dr6,B.dqY,B.dcM,B.dcN,B.cVF,B.cVH,B.cVI,B.cVK,B.cVL,B.cVM,B.cVG,B.cVR])
x(A.a_,[B.a0l,B.al8,B.aGI,B.Go,B.asq])
x(A.cK,[B.bVU,B.dqW,B.dqQ,B.dr8,B.dr7,B.cVJ,B.cVS])
x(A.X,[B.BS,B.TB,B.BF])
x(A.a7,[B.an1,B.amD,B.amc])
w(B.aMq,A.cP)
w(B.ako,A.wm)
w(B.bW_,A.UV)})()
A.bF(b.typeUniverse,JSON.parse('{"TB":{"X":[],"m":[]},"BF":{"X":[],"m":[]},"a0l":{"a_":[],"m":[]},"al8":{"a_":[],"m":[]},"aGI":{"a_":[],"m":[]},"Go":{"a_":[],"m":[]},"BS":{"X":[],"m":[]},"an1":{"a7":["BS"]},"amD":{"a7":["TB"]},"amc":{"a7":["BF"]},"asq":{"a_":[],"m":[]},"aMq":{"cP":[],"bZ":[],"m":[]},"ako":{"av":[],"cR":["av"],"aw":[],"c6":[]},"elW":{"hi":[],"cN":[],"cO":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{_:x("elW"),k:x("az"),w:x("mY"),G:x("q<mY>"),R:x("q<Xs>"),X:x("q<rX<c>>"),s:x("q<c>"),p:x("q<m>"),a:x("L<mY>"),K:x("L<Xs>"),f:x("U<@,@>"),l:x("d5"),t:x("Xs"),N:x("c"),O:x("z<c>"),q:x("ff"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.K4=new A.as(C.o,2,C.D,-1)
D.b32=new A.O(12,10,12,12)
D.b3i=new A.O(14,10,14,9)
D.b4o=new A.O(16,8,16,96)
D.brk=new A.a4(C.cN,null,C.a5,null,null,null)
D.brw=new A.a4(T.yB,null,null,null,null,null)
D.bsN=new A.a4(C.E3,null,C.a4,null,null,null)
D.bv1=new A.a4(Z.O8,null,null,null,null,null)
D.bwQ=new A.a4(A3.v2,52,C.o,null,null,null)
D.bx2=new A.a4(Y.dp,18,null,null,null,null)
D.dzx=new A.Y("abertos","Em aberto")
D.dx4=new A.Y("aberto","Aberto")
D.dyb=new A.Y("em_atendimento","Em atendimento")
D.dxS=new A.Y("aguardando_usuario","Aguardando pessoa")
D.dzm=new A.Y("resolvido","Resolvido")
D.cfe=x([D.dzx,D.dx4,D.dyb,D.dxS,D.dzm,S.rN],A.K("q<+(c,c)>"))
D.cpy=x(["aberto","em_atendimento","aguardando_usuario","resolvido","fechado"],y.s)
D.cu_=x([],y.G)
D.cu0=x([],y.R)
D.cyX=x(["id,avatar_url,plano,is_premium,celular,whatsapp","id,avatar_url,plano,is_premium,whatsapp","id,avatar_url,plano,is_premium","id,avatar_url,plano","id,avatar_url"],y.s)
D.cIA=x(["aberto","em_atendimento","aguardando_usuario","resolvido"],y.s)
D.d8N={resolvido:0,fechado:1}
D.w9=new A.c5(D.d8N,2,A.K("c5<c>"))
D.ecp=new A.E("Erro ao enviar mensagem. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dPF=new A.ef(D.ecp,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.eim=new A.E("Erro ao abrir chamado. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dPJ=new A.ef(D.eim,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.eaM=new A.E("Preencha todos os campos",null,null,null,null,null,null,null,null,null,null)
D.dQi=new A.ef(D.eaM,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.ee2=new A.E("Erro ao mudar o status.",null,null,null,null,null,null,null,null,null,null)
D.dQr=new A.ef(D.ee2,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.Ao=new A.t(!0,C.a5,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYl=new A.t(!0,C.a4,null,"Barlow",null,null,18,C.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Iw=new A.t(!0,C.a4,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0F=new A.t(!0,C.a4,null,"Barlow",null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0Q=new A.t(!0,C.a4,null,"Barlow",null,null,16.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1k=new A.t(!0,C.a4,null,"Barlow",null,null,20,C.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awt=new A.t(!0,C.a5,null,"Barlow",null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3M=new A.t(!0,C.a4,null,"Barlow",null,null,12.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5h=new A.t(!0,C.a4,null,"Barlow",null,null,15,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9p=new A.E("Novo chamado",null,null,null,null,null,null,null,null,null,null)
D.e0s=new A.t(!0,C.a5,null,"Barlow",null,null,12,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebh=new A.E("Triagem interna",null,D.e0s,null,null,null,null,null,null,null,null)
D.ecQ=new A.E("Mensagem",null,G.Aw,null,null,null,null,null,null,null,null)
D.e7d=new A.t(!0,C.a5,null,"Barlow",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeF=new A.E("Voc\xea recebe um e-mail confirmando o chamado e outro quando a equipe responder.",null,D.e7d,C.I,null,null,null,null,null,null,null)
D.egi=new A.E("Assunto",null,G.Aw,null,null,null,null,null,null,null,null)
D.eiE=new A.E("Abrir chamado",null,null,null,null,null,null,null,null,null,null)
D.f6T=new A.z("suporte-busca",y.O)
D.f8X=new A.z("suporte-campo-mensagem",y.O)
D.fdk=new A.z("suporte-enviar-mensagem",y.O)
D.fdl=new A.z("suporte-novo-chamado",y.O)
D.fhd=new B.a0l("Novo chamado","A equipe responde nesta conversa",null,null,null)})()};
(a=>{a["+7Vxw21fh00TfyF/xsfXb19AZ1I="]=a.current})($__dart_deferred_initializers__);