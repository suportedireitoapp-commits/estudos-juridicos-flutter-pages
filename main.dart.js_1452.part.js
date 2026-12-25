((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,G,E,Q,H,I,K,R,S,T,U,B={
lQ(d){var x=d==null?null:C.b.q(J.a3(d))
return x==null?"":x},
dU2(d){var x
if(typeof d=="number")x=C.l.a8(d)
else{x=A.b7(B.lQ(d),null)
if(x==null)x=0}return x},
dyu(d){var x=A.en(B.lQ(d))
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
eL4(d){var x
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
dBQ(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<24;++x){w="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7\xf1"[x]
v="aaaaaeeeeiiiiooooouuuucn"[x]
u=A.a6(u,w,v)}return u},
dWD(d,e){var x=new B.dNi(B.dBQ(d+" "+e)),w=y.s
if(x.$1(A.a(["pagamento","pix","cartao","assinatura","premium","plano","cobranca","reembolso","estorno"],w)))return"Pagamento e plano"
if(x.$1(A.a(["login","senha","entrar","acesso","conta","google","cadastro"],w)))return"Login e conta"
if(x.$1(A.a(["erro","nao abre","nao carrega","travou","bug","falha","quebrou"],w)))return"Erro no aplicativo"
if(x.$1(A.a(["audio","video","aula","lei","artigo","questao","flashcard","conteudo","livro"],w)))return"Conte\xfado"
if(x.$1(A.a(["sugestao","ideia","melhoria"],w)))return"Sugest\xe3o"
return"Outro assunto"},
dLO(d){var x,w,v,u,t,s=36e8
if(D.w9.k(0,d.r))return"Baixa"
x=B.dBQ(d.f+" "+d.x)
w=C.c.aO(A.a(["urgente","pagamento","pix","nao consigo entrar","sem acesso","cobranca"],y.s),C.b.gdM(x))
v=d.w
if(v==null)v=d.Q
if(v==null)u=C.a_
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
eNy(d,e){var x,w,v,u=C.b.q(d)
u=u.length!==0?u:C.b.q(e)
x=C.b.dt(u,A.S("[\\s@._-]+",!0,!1,!1,!1))
w=A.a0(x).i("R<1>")
v=A.G(new A.R(x,new B.dIz(),w),w.i("J.E"))
x=v.length
if(x===0)return"?"
if(x===1)return C.b.Z(C.c.gN(v),0,1).toUpperCase()
return(C.b.Z(C.c.gN(v),0,1)+C.b.Z(C.c.gal(v),0,1)).toUpperCase()},
dPc(d){var x,w,v,u,t,s,r="created_at",q="foto_url",p="telefone",o=J.P(d),n=B.lQ(o.h(d,"id")),m=B.dU2(o.h(d,"numero")),l=B.lQ(o.h(d,"user_id")),k=B.lQ(o.h(d,"email")),j=B.lQ(o.h(d,"nome")),i=B.lQ(o.h(d,"assunto")),h=B.lQ(o.h(d,"status")).length===0?"aberto":B.lQ(o.h(d,"status")),g=B.dyu(o.h(d,"ultima_mensagem_em"))
if(g==null)g=B.dyu(o.h(d,r))
x=B.lQ(o.h(d,"ultima_mensagem_resumo"))
w=B.dU2(o.h(d,"nao_lidas_usuario"))
v=B.dU2(o.h(d,"nao_lidas_admin"))
u=B.dyu(o.h(d,r))
t=B.lQ(o.h(d,q)).length!==0?B.lQ(o.h(d,q)):B.lQ(o.h(d,"avatar_url"))
if(B.lQ(o.h(d,p)).length!==0)s=B.lQ(o.h(d,p))
else s=B.lQ(o.h(d,"celular")).length!==0?B.lQ(o.h(d,"celular")):B.lQ(o.h(d,"whatsapp"))
return new B.mY(n,m,l,k,j,i,h,g,x,w,v,u,t,s,B.lQ(o.h(d,"plano")))},
e1J(d){var x=J.P(d)
B.lQ(x.h(d,"id"))
B.lQ(x.h(d,"chamado_id"))
return new B.Xq(B.lQ(x.h(d,"autor_tipo")),B.lQ(x.h(d,"mensagem")),B.dyu(x.h(d,"created_at")))},
dTE(d){var x,w
if(d==null)return""
x=new A.aL(Date.now(),0,!1)
w=C.b.aN(C.m.n(A.j4(d)),2,"0")+":"+C.b.aN(C.m.n(A.kx(d)),2,"0")
if(A.cH(d)===A.cH(x)&&A.cA(d)===A.cA(x)&&A.d9(d)===A.d9(x))return"Hoje, "+w
return C.b.aN(C.m.n(A.d9(d)),2,"0")+"/"+C.b.aN(C.m.n(A.cA(d)),2,"0")+"/"+A.cH(d)+", "+w},
e8r(d){var x
switch(d){case"Alta":x=C.o
break
case"M\xe9dia":x=C.ai
break
default:x=C.a5
break}return x},
dRV(d,e){return new B.BS(d,e,null)},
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
Xq:function Xq(d,e,f){this.c=d
this.d=e
this.e=f},
ad0:function ad0(){this.a=null},
bJC:function bJC(){},
bJD:function bJD(){},
bJE:function bJE(d){this.a=d},
bJF:function bJF(d){this.a=d},
bJG:function bJG(d){this.a=d},
bJH:function bJH(d){this.a=d},
bJI:function bJI(d){this.a=d},
a0j:function a0j(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bXE:function bXE(d,e){this.a=d
this.b=e},
al5:function al5(d,e){this.c=d
this.a=e},
aGF:function aGF(d,e){this.c=d
this.a=e},
bVK:function bVK(){},
Go:function Go(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
BS:function BS(d,e,f){this.c=d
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
dqv:function dqv(d){this.a=d},
dqw:function dqw(d){this.a=d},
dqx:function dqx(d,e){this.a=d
this.b=e},
dqy:function dqy(d){this.a=d},
dqz:function dqz(){},
dqA:function dqA(){},
dqB:function dqB(d){this.a=d},
dqE:function dqE(){},
dqF:function dqF(){},
dqG:function dqG(d){this.a=d},
dqH:function dqH(d){this.a=d},
dqJ:function dqJ(){},
dqI:function dqI(d){this.a=d},
dqC:function dqC(d){this.a=d},
dqD:function dqD(d){this.a=d},
dqu:function dqu(d,e){this.a=d
this.b=e},
dqO:function dqO(){},
dqP:function dqP(d){this.a=d},
dqR:function dqR(d){this.a=d},
dqM:function dqM(d,e){this.a=d
this.b=e},
dqQ:function dqQ(d){this.a=d},
dqN:function dqN(d){this.a=d},
dqS:function dqS(d,e){this.a=d
this.b=e},
dqL:function dqL(d,e){this.a=d
this.b=e},
dqT:function dqT(d){this.a=d},
dqV:function dqV(){},
dqU:function dqU(d,e){this.a=d
this.b=e},
dqK:function dqK(d,e){this.a=d
this.b=e},
TA:function TA(d,e){this.c=d
this.a=e},
amA:function amA(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=null},
dcy:function dcy(d){this.a=d},
dcz:function dcz(d){this.a=d},
BF:function BF(d,e,f,g){var _=this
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
cVr:function cVr(d){this.a=d},
cVt:function cVt(d){this.a=d},
cVu:function cVu(d,e,f){this.a=d
this.b=e
this.c=f},
cVv:function cVv(){},
cVw:function cVw(d){this.a=d},
cVz:function cVz(d){this.a=d},
cVx:function cVx(d){this.a=d},
cVy:function cVy(d){this.a=d},
cVs:function cVs(d,e){this.a=d
this.b=e},
cVB:function cVB(d){this.a=d},
cVA:function cVA(d){this.a=d},
cVC:function cVC(d,e){this.a=d
this.b=e},
cVD:function cVD(d){this.a=d},
cVE:function cVE(d){this.a=d},
asn:function asn(d,e,f){this.c=d
this.z=e
this.a=f},
aMm:function aMm(d,e,f){this.e=d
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
bVQ:function bVQ(d,e,f,g,h,i,j,k,l){var _=this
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
return new A.Wn(C.fiX,!1,e,x,x,x,x,C.h,x,!1,x,x,!0,x,d,x)}},D,L,V,W,X,M,F,Y,Z,N,O,A_,A0,A1,A2,A3,A4,A5,A6,P
J=c[1]
A=c[0]
C=c[2]
G=c[885]
E=c[985]
Q=c[232]
H=c[157]
I=c[940]
K=c[168]
R=c[998]
S=c[258]
T=c[295]
U=c[518]
B=a.updateHolder(c[14],B)
D=c[996]
L=c[303]
V=c[235]
W=c[246]
X=c[207]
M=c[243]
F=c[277]
Y=c[475]
Z=c[565]
N=c[549]
O=c[552]
A_=c[550]
A0=c[262]
A1=c[244]
A2=c[214]
A3=c[296]
A4=c[482]
A5=c[997]
A6=c[309]
P=c[912]
B.mY.prototype={}
B.Xq.prototype={}
B.ad0.prototype={
gDe(){var x,w=$.b_().b
w===$&&A.f()
w=w.gaM().e.a
x=w==null?null:w.r
if(x==null)throw A.y(A.aS("Entre na sua conta para falar com o suporte."))
return x.a},
Rk(d){return this.bHK(d)},
bHK(d){var x=0,w=A.l(y.H),v=1,u=[],t,s,r,q,p,o
var $async$Rk=A.h(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
r=$.b_().b
r===$&&A.f()
r=r.ax
r===$&&A.f()
q=y.N
x=6
return A.b(r.qX("suporte-email",A.a5(["chamado_id",d],q,q)),$async$Rk)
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
return A.k($async$Rk,w)},
zT(d){return this.c4a(d)},
c4a(c1){var x=0,w=A.l(y.a),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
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
for(f=y.f,e=J.fn(h,f),d=J.aj(e.a),e=e.$ti,a0=new A.fW(d,e.i("fW<1>")),e=e.c;a0.t();)g.push(B.dPc(e.a(d.gC(d))))
r=g
if(!c1||J.aq(r)===0){v=r
x=1
break}g=r
g=new A.aa(g,new B.bJC(),A.a0(g).i("aa<1,c>")).bE(0,new B.bJD())
g=A.cl(g,g.$ti.i("J.E"))
a1=A.G(g,A.N(g).c)
q=a1
if(J.aq(q)===0){v=r
x=1
break}g=y.N,a2=0
case 4:if(!(a2<5)){x=6
break}p=D.cyW[a2]
u=8
e=$.b_().b
e===$&&A.f()
e=e.a0("profiles").aD(0,p)
d=e.eF(e.eG("id","in.("+e.n5(q)+")"))
x=11
return A.b(new A.kw(d.a,d.b,A.fV("supabase.postgrest"),e.$ti),$async$zT)
case 11:o=c3
n=A.H(g,f)
for(e=J.fn(o,f),d=J.aj(e.a),e=e.$ti,a0=new A.fW(d,e.i("fW<1>")),e=e.c;a0.t();){m=e.a(d.gC(d))
a3=J.w(m,"id")
a3=a3==null?null:C.b.q(J.a3(a3))
if(a3==null)a3=""
J.rq(n,a3,new B.bJE(m))}l=A.a([],j)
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
J.bf(l,new B.mY(a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,a3,a5,a0))}e=l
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
a8B(d){return this.c50(d)},
c50(d){var x=0,w=A.l(y.K),v,u=this,t,s,r,q,p
var $async$a8B=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u.gDe()
t=$.b_().b
t===$&&A.f()
x=3
return A.b(t.a0("suporte_mensagens").aD(0,"id,chamado_id,autor_tipo,mensagem,created_at").a9("chamado_id",d).cc(0,"created_at",!0).bB(500),$async$a8B)
case 3:s=f
t=A.a([],y.R)
for(r=J.fn(s,y.f),q=J.aj(r.a),r=r.$ti,p=new A.fW(q,r.i("fW<1>")),r=r.c;p.t();)t.push(B.e1J(r.a(q.gC(q))))
v=t
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a8B,w)},
a4I(d,e){return this.bTq(d,e)},
bTq(d,e){var x=0,w=A.l(y.w),v,u=this,t,s,r,q,p,o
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
case 3:r=q.dPc(p.bQ(o.a(g),s,s))
u.Rk(r.a)
v=r
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a4I,w)},
a6S(d,e){return this.c04(d,e)},
c04(d,e){var x=0,w=A.l(y.t),v,u=this,t,s,r,q,p,o,n,m,l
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
u.Rk(d)
v=q
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a6S,w)},
a8w(d){return this.c4M(d)},
c4M(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a8w=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:v.gDe()
u=$.b_().b
u===$&&A.f()
t=y.z
x=2
return A.b(u.h1("suporte_marcar_lido_estudos",A.a5(["p_chamado_id",d],y.N,t),t),$async$a8w)
case 2:return A.j(null,w)}})
return A.k($async$a8w,w)},
a51(d,e){return this.bU8(d,e)},
bU8(d,e){var x=0,w=A.l(y.w),v,u=this,t,s,r,q,p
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
case 3:v=r.dPc(q.bQ(p.a(g),s,s))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a51,w)},
c6V(d){var x,w,v,u,t
this.a9j()
try{v=$.b_().b
v===$&&A.f()
u=Date.now()
v=v.ch
v===$&&A.f()
this.a=v.Tg(0,"suporte-chamados-"+1000*u,C.x6).ER(new B.bJF(d),C.nK,"public","suporte_chamados").ER(new B.bJG(d),C.aqz,"public","suporte_mensagens").XV(0)}catch(t){x=A.a1(t)
w=A.ak(t)}},
c6W(d,e){var x,w,v,u,t
this.a9j()
try{v=$.b_().b
v===$&&A.f()
u=Date.now()
v=v.ch
v===$&&A.f()
this.a=v.Tg(0,"suporte-conversa-"+d+"-"+1000*u,C.x6).a92(new B.bJH(e),C.nK,new H.Yl(I.H4,"chamado_id",d),"public","suporte_mensagens").a92(new B.bJI(e),C.aqA,new H.Yl(I.H4,"id",d),"public","suporte_chamados").XV(0)}catch(t){x=A.a1(t)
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
B.a0j.prototype={
A(d){var x=this,w=null,v=A.ab(d,C.bv,y.l).w,u=y.p,t=A.a([A.d(x.c,w,1,C.y,w,w,D.e1i,w,w,w)],u)
t.push(A.d(x.d,w,1,C.y,w,w,E.Av,w,w,w))
u=A.a([new A.dL(new B.bXE(x,d),"Voltar",w),C.U,A.Z(A.x(t,C.n,w,C.d,C.e,0,C.i),1)],u)
t=x.f
if(t!=null)u.push(t)
return A.r(w,A.M(u,C.j,w,C.d,C.e,0,w,w),C.h,w,w,A0.l3,w,w,w,w,new A.O(16,v.r.b+8,16,12),w,w,w)},
gaq(){return this.c}}
B.al5.prototype={
A(d){var x=null,w=this.c,v=B.eL4(w),u=v.j(0.16),t=A.ah(v.j(0.55),1),s=A.p(999)
return A.r(x,A.d(B.dMk(w),x,x,x,x,x,A.af(x,x,v,x,x,x,x,x,"Barlow",x,x,12,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.h,x,x,new A.u(u,x,t,s,x,x,C.k),x,x,x,x,C.MZ,x,x,x)}}
B.aGF.prototype={
A(d){var x,w,v=null,u=this.c,t=u.as
t=C.b.O(t,"http")?t:""
x=t.length===0
w=x?v:new A.oH(t,1,v,C.cj)
x=x?v:new B.bVK()
return V.Nt(C.aW,A.d(B.eNy(u.e,u.d),v,v,v,v,v,A.af(v,v,C.a4,v,v,v,v,v,"Barlow",v,v,17.28,v,v,C.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),w,v,x,24)}}
B.Go.prototype={
A(d){var x=null,w=this.d,v=w.j(0.14),u=A.ah(w.j(0.5),1),t=A.p(999),s=y.p,r=A.a([],s)
C.c.v(r,A.a([A.al(this.e,w,x,x,x,13),C.bA],s))
r.push(A.d(this.c,x,x,x,x,x,A.af(x,x,w,x,x,x,x,x,"Barlow",x,x,11.5,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.r(x,A.M(r,C.j,x,C.d,C.E,0,x,x),C.h,x,x,new A.u(v,x,u,t,x,x,C.k),x,x,x,x,C.nq,x,x,x)}}
B.BS.prototype={
K(){return new B.amZ(D.cu_,new A.ci(C.aS,$.aD()))}}
B.amZ.prototype={
gqx(){var x=this.d
if(x===$){this.a.toString
x=this.d=new B.ad0()}return x},
a2(){var x=this
x.a7()
x.D6()
x.gqx().c6V(x.gacW())},
p(){var x=this,w=x.z
if(w!=null)w.T(0)
w=x.x
w.a1$=$.aD()
w.Y$=0
x.gqx().a9j()
x.a5()},
acX(){var x=this.z
if(x!=null)x.T(0)
this.z=A.cB(C.i8,new B.dqv(this))},
lE(d){return this.bhm(d)},
D6(){return this.lE(!1)},
bhm(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$lE=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.dqw(s))
u=4
x=7
return A.b(s.gqx().zT(s.a.c),$async$lE)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.dqx(s,r))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.a1(n)
p=A.ak(n)
if(s.c==null){x=1
break}s.l(new B.dqy(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$lE,w)},
bku(d){var x=this.e
switch(d){case"abertos":x=J.bO(x,new B.dqz()).gD(0)
break
case"resolvido":x=J.bO(x,new B.dqA()).gD(0)
break
case"todos":x=J.aq(x)
break
default:x=J.bO(x,new B.dqB(d)).gD(0)
break}return x},
gbOK(){var x,w,v=this,u=v.w,t=v.e
switch(u){case"abertos":u=J.bO(t,new B.dqE())
u=A.G(u,u.$ti.i("J.E"))
break
case"resolvido":u=J.bO(t,new B.dqF())
u=A.G(u,u.$ti.i("J.E"))
break
case"todos":u=A.G(t,y.w)
break
default:u=J.bO(t,new B.dqG(v))
u=A.G(u,u.$ti.i("J.E"))
break}x=B.dBQ(C.b.q(v.y))
if(x.length!==0){t=A.a0(u).i("R<1>")
w=A.G(new A.R(u,new B.dqH(x),t),t.i("J.E"))}else w=u
if(v.a.c)C.c.b9(w,new B.dqI(new B.dqJ()))
return w},
gbOJ(){return J.kH(this.e,0,new B.dqC(this))},
Im(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Im=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.ad(s,!1).ai(A.bk(new B.dqD(u),null,y.w)),$async$Im)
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
return A.b(A.ad(u,!1).ai(A.bk(new B.dqu(v,d),null,y.H)),$async$Jc)
case 2:x=v.c!=null?3:4
break
case 3:x=5
return A.b(v.lE(!0),$async$Jc)
case 5:case 4:return A.j(null,w)}})
return A.k($async$Jc,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.gbOK(),i=l.a.c,h=i?k:new A.I0(D.bv3,k,C.f,C.o,l.gbCN(),!0,C.B_,D.e9n,D.fdj),g=i?"Suporte":"Fale com o Suporte"
i=i?""+J.bO(l.e,new B.dqO()).gD(0)+" abertos, "+l.gbOJ()+" n\xe3o lidas":"Chamados e conversa com a equipe"
x=l.a
w=x.e
v=A.b5(k,k,k,k,L.a3q,k,k,new B.dqP(l),k,k,k,"Atualizar",k)
x=x.c?"Buscar nome, e-mail, telefone, assunto ou n\xfamero":"Buscar nos meus chamados"
u=l.y.length===0?k:A.b5(k,k,k,k,D.brm,k,k,new B.dqQ(l),k,k,k,"Limpar busca",k)
u=A.cT(k,C.t,!1,k,!0,C.v,k,A.cW(),l.x,k,k,k,k,k,2,A.eb(k,new A.cb(4,A.p(14),C.bq),k,k,k,k,k,k,!0,new A.cb(4,A.p(14),C.bq),k,k,k,k,k,C.x,!0,k,k,k,k,new A.cb(4,A.p(14),D.K0),k,k,k,k,k,k,k,k,D.Al,x,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,A6.Ev,k,k,k,k,k,k,u,k,k,k,k,k,k),C.H,!0,k,k,!0,k,!1,k,C.aH,k,k,k,D.f6S,k,k,k,k,k,1,k,k,!1,"\u2022",k,new B.dqR(l),k,k,k,!1,k,k,!1,k,!0,k,C.ak,k,k,k,k,k,k,k,k,k,k,k,D.Is,!0,C.ag,k,C.aQ,k,k,k,k)
x=y.p
t=A.a([],x)
for(s=y.O,r=0;r<6;++r){q=D.cfd[r]
p=q.a
o=A.d(q.b+" ("+l.bku(p)+")",k,k,k,k,k,k,k,k,k)
n=l.w===p
m=n?C.f:C.a4
C.c.v(t,A.a([M.iG(C.x,new A.z("suporte-triagem-"+p,s),o,k,new A.t(!0,m,k,"Barlow",k,k,k,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.dqS(l,q),n,C.o,k,k,C.bq),C.O],x))}t=A.bn(!0,k,t,k,k,C.lm,k,k,C.F,!1)
if(l.f)s=C.eW
else{s=l.r
if(s!=null)s=A.aR(new A.B(C.cb,B.e09(A.d(s,k,k,k,k,k,k,C.I,k,k),new B.dqT(l)),k),k,k,k)
else{s=j.length
if(s===0){s=l.a.c
p=A.d(s?"Nenhum chamado aqui.":"Nenhum chamado ainda.",k,k,k,k,k,D.dYj,C.I,k,k)
p=A.aR(new A.B(C.ma,A.x(A.a([D.bwS,C.a6,p,C.ah,A.d(s?"Quando algu\xe9m pedir ajuda, o chamado aparece aqui na hora.":"Toque em Novo chamado, conte o problema e acompanhe a conversa aqui.",k,k,k,k,k,D.Al,C.I,k,k)],x),C.j,k,C.d,C.E,0,C.i),k),k,k,k)
s=p}else s=X.PU(A1.fU(!0,k,k,new B.dqU(l,j),s,k,D.b4q,k,k,C.B,new B.dqV(),!1),k,l.gbOI())}}return A.by(k,C.L,A.x(A.a([new B.a0j(g,i,w,v,k),new A.B(L.Dp,u,k),new A.ac(k,52,t,k),A.Z(s,1)],x),C.j,k,C.d,C.e,0,C.i),k,h,k)}}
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
azx(d){var x=null
return A.eb(x,new A.cb(4,A.p(12),C.bq),x,x,x,x,"",x,!0,new A.cb(4,A.p(12),C.bq),x,x,x,x,x,C.x,!0,x,x,x,x,new A.cb(4,A.p(12),D.K0),x,x,x,x,x,x,x,x,D.Al,d,x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)},
tk(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$tk=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=C.b.q(r.d.a.a)
k=C.b.q(r.e.a.a)
if(J.aq(l)===0||J.aq(k)===0){r.c.a_(y.q).f.aJ(D.dQg)
x=1
break}r.l(new B.dcy(r))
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
if(n!=null)n.a_(y.q).f.aJ(D.dPH)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.dcz(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$tk,w)},
A(d){var x=this,w=null,v=A.cT(w,C.t,!1,w,!0,C.v,w,A.cW(),x.d,w,w,w,w,w,2,x.azx("Ex: Problema ao carregar artigos"),C.H,!0,w,w,!0,w,!1,w,C.aH,w,w,w,w,w,w,w,100,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ak,w,w,w,w,w,w,w,w,w,w,w,D.Is,!0,C.ag,w,C.aQ,w,w,w,w),u=A.cT(w,C.t,!1,w,!0,C.v,w,A.cW(),x.e,w,w,w,w,w,2,x.azx("Descreva seu problema ou sugest\xe3o..."),C.H,!0,w,w,!0,w,!1,w,C.aH,w,w,w,w,w,w,w,4000,w,10,7,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ak,w,w,w,w,w,w,w,w,w,w,w,D.Is,!0,C.ag,w,C.aQ,w,w,w,w),t=x.f?w:x.gak8(),s=A.bP(C.o,w,w,w,w,C.f,w,N.atw,w,w,new A.bg(A.p(12),C.A),w,w,w),r=y.p
return A.by(w,C.L,A.x(A.a([D.fh9,A.Z(A.dJ(A.aR(new A.b4(A4.Bq,A.x(A.a([D.egh,C.ah,v,C.K,D.ecP,C.ah,u,C.K,W.d_(x.f?O.zV:D.bry,w,D.eiD,t,s),C.z,D.eeE],r),C.av,w,C.d,C.e,0,C.i),w),w,w,w),w,C.H,w,C.ac,w,w,!1,C.B),1)],r),C.j,w,C.d,C.e,0,C.i),w,w,w)}}
B.BF.prototype={
K(){return new B.am9(new A.ci(C.aS,$.aD()),A.i9(0,!0,null,null),D.cu0)}}
B.am9.prototype={
gqx(){var x,w=this.d
if(w===$){x=this.a.e
this.d=x
w=x}return w},
giI(){var x=this.r
return x===$?this.r=this.a.c:x},
a2(){var x=this
x.a7()
x.D6()
x.gqx().c6W(x.giI().a,x.gacW())},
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
this.Q=A.cB(C.cM,new B.cVr(this))},
lE(d){return this.bhd(d)},
D6(){return this.lE(!1)},
bhd(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$lE=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.cVt(s))
u=4
n=s.gqx()
x=7
return A.b(n.a8B(s.giI().a),$async$lE)
case 7:r=f
x=8
return A.b(n.zT(s.a.d),$async$lE)
case 8:q=f
if(s.c==null){x=1
break}s.l(new B.cVu(s,r,q))
n.a8w(s.giI().a).bZ(new B.cVv())
s.bKY()
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a1(l)
o=A.ak(l)
if(s.c==null){x=1
break}s.l(new B.cVw(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$lE,w)},
bKY(){$.aJ.p1$.push(new B.cVz(this))},
tk(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$tk=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=r.e
m=C.b.q(n.a.a)
if(J.aq(m)===0||r.y){x=1
break}r.l(new B.cVx(r))
u=4
x=7
return A.b(r.gqx().a6S(r.giI().a,m),$async$tk)
case 7:n.cd(0,C.bL)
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
if(n!=null)n.a_(y.q).f.aJ(D.dPD)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.cVy(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$tk,w)},
Nr(d){return this.bbd(d)},
bbd(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Nr=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gqx().a51(s.giI().a,d),$async$Nr)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.cVs(s,r))
s.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,C.v,null,A.d("Chamado #"+r.b+": "+B.dMk(d)+".",null,null,null,null,null,null,null,null,null),null,C.a9,null,null,null,null,null,null,null,null,null,null))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.a1(m)
p=A.ak(m)
n=s.c
if(n!=null)n.a_(y.q).f.aJ(D.dQp)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Nr,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.giI(),i=l.giI()
if(l.a.d){x=l.giI()
w=l.giI()
v=l.giI().at.length===0?"":" \u2022 "+l.giI().at
v=x.e+" \u2022 "+w.d+v
x=v}else x="Conversa com a equipe"
w=l.a.d?K.bvz(k,k,D.bsP,k,new B.cVA(l),new B.cVB(l),"Status do chamado",y.N):k
v=y.p
u=A.a([new B.al5(l.giI().r,k),new B.Go(B.dWD(l.giI().f,l.giI().x),F.cp,P.Oi,k)],v)
if(l.a.d)u.push(new B.Go("Prioridade "+B.dLO(l.giI()),B.e8r(B.dLO(l.giI())),C.yw,k))
if(l.a.d&&l.giI().ax.length!==0)u.push(new B.Go(l.giI().ax,C.ai,C.h6,k))
u=A.cs(C.az,u,C.fm,k,6,6)
t=B.dTE(l.giI().Q)
s=B.dWE(l.giI().Q)
r=l.giI().r==="fechado"&&!l.a.d?"Chamado fechado. Abra um novo chamado se precisar.":"Mensagens novas aparecem aqui na hora."
r=A.a([u,C.M,A.d("Aberto em "+t+" ("+s+"). "+r,k,k,k,k,k,D.awt,k,k,k)],v)
if(l.a.d){u=A.a([],v)
for(t=y.O,q=0;q<4;++q){p=D.cIA[q]
s=A.d(B.dMk(p),k,k,k,k,k,k,k,k,k)
o=l.r
if(o===$){o=l.r=l.a.c
n=o}else n=o
m=n.r===p?C.f:C.a4
u.push(M.iG(C.x,new A.z("suporte-triagem-interna-"+p,t),s,k,new A.t(!0,m,k,"Barlow",k,k,12.5,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.cVC(l,p),o.r===p,C.o,k,k,C.bq))}C.c.v(r,A.a([C.X,D.ebg,C.ah,A.cs(C.az,u,C.aM,k,6,6)],v))}u=A.x(r,C.n,k,C.d,C.e,0,C.i)
if(l.x)t=C.eW
else{t=l.z
t=t!=null?A.aR(B.e09(A.d(t,k,k,k,k,k,k,k,k,k),new B.cVD(l)),k,k,k):A.ju(!0,k,l.f,new B.cVE(l),J.aq(l.w),k,k,k,A5.a_N,k,k,C.B)}t=A.Z(t,1)
s=l.a.d||l.giI().r!=="fechado"
r=l.a.d?"Responder como equipe...":"Escreva sua mensagem..."
s=A.Z(A.cT(k,C.t,!1,k,!0,C.v,k,A.cW(),l.e,k,k,k,k,k,2,A.eb(k,new A.cb(4,A.p(18),C.bq),k,k,k,k,"",k,!0,new A.cb(4,A.p(18),C.bq),k,k,k,k,k,C.aW,!0,k,k,k,k,new A.cb(4,A.p(18),D.K0),k,k,k,k,k,k,k,k,D.Al,r,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.H,!0,k,k,!0,s,!1,k,C.aH,k,k,k,D.f8W,k,k,k,4000,k,5,1,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,C.ak,k,k,k,k,k,k,k,k,k,k,k,D.Is,!0,C.ag,k,C.aQ,k,C.Tn,k,k),1)
r=l.y?k:l.gak8()
m=A.hM(k,C.o,k,k,k,k,k,k,k,C.f,k,k,k,k,k,k,k,k,k,k)
return A.by(k,C.L,A.x(A.a([new B.a0j("#"+j.b+" "+i.f,x,k,w,k),new A.B(U.a_O,u,k),t,A.ch(!0,A.r(k,A.M(A.a([s,C.O,A2.vO(k,l.y?O.zV:N.a3i,D.fdi,r,m,"Enviar")],v),C.d3,k,C.d,C.e,0,k,k),C.h,k,k,A_.Ke,k,k,k,k,D.b34,k,k,k),C.W,!1)],v),C.j,k,C.d,C.e,0,C.i),k,k,k)}}
B.asn.prototype={
A(d){var x,w,v,u,t,s=null
d.a_(y._)
x=A.aB(d).p4
w=x.d
if(w==null)w=16
v=x.e
if(v==null){v=A.aB(d).ok.ax
v.toString}u=x.b
v=v.ck(u==null?new B.bVQ(d,s,s,6,16,s,C.cw,R.Vr,s).gadr().go:u)
u=x.f
if(u==null)u=C.cw
t=A.pp(new B.aMm(w,A.r(C.w,this.z,C.a1,s,s,new A.nm(this.c,s,s,s,C.b0),s,s,s,s,u,s,s,s),s),s,s,C.e1,!0,v,s,s,C.bN)
return t}}
B.aMm.prototype={
bq(d){var x=new B.akl(this.e,null,new A.cM(),A.bN())
x.bp()
x.sc3(null)
return x}}
B.akl.prototype={
c8(d){return this.aP(C.cC,d,this.gc9())},
c6(d){return Math.max(this.aP(C.d7,1/0,this.gcs()),this.Y5(d))},
c7(d){return this.aP(C.d7,d,this.gcs())},
ca(d){return Math.max(this.X,this.Y4(d))},
ayi(d,e){var x=Math.max(this.X,d.aP(C.d7,e.b,d.gcs()))
return e.LN(x,Math.max(d.aP(C.cC,e.d,d.gc9()),x))},
ayU(d,e){var x,w=this.P$
w.toString
x=e.$2(w,this.ayi(w,d))
w=x.b
if(w>x.a)return new A.ao(w,w)
return x},
dC(d){return this.ayU(d,A.lU())},
er(d,e){var x=this.P$
x.toString
return x.h3(this.ayi(x,d),e)},
cr(){this.fy=this.ayU(y.k.a(A.aw.prototype.gak.call(this)),A.tE())}}
B.bVQ.prototype={
gadr(){var x,w=this,v=w.z
if(v===$){v=w.y
if(v===$){x=A.aB(w.x)
w.y!==$&&A.ba()
w.y=x
v=x}w.z!==$&&A.ba()
v=w.z=v.ax}return v},
gc2(d){return this.gadr().fy},
gur(){return this.gadr().go},
gfQ(){return A.aB(this.x).ok.ax}}
var z=a.updateTypes(["C(mY)","U(U)","a9<~>()","~()","c(mY)","a9<~>({silencioso:C})","o(mY)","o(mY,mY)","o(o,mY)","TA(D)","BF(D)","L<rX<c>>(D)"])
B.dNi.prototype={
$1(d){return C.c.aO(d,C.b.gdM(this.a))},
$S:181}
B.dIz.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJC.prototype={
$1(d){return d.c},
$S:z+4}
B.bJD.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJE.prototype={
$0(){return this.a},
$S:1618}
B.bJF.prototype={
$1(d){return this.a.$0()},
$S:159}
B.bJG.prototype={
$1(d){return this.a.$0()},
$S:159}
B.bJH.prototype={
$1(d){return this.a.$0()},
$S:159}
B.bJI.prototype={
$1(d){return this.a.$0()},
$S:159}
B.bXE.prototype={
$0(){return A.ny(this.b,this.a.e)},
$S:0}
B.bVK.prototype={
$2(d,e){},
$S:76}
B.dqv.prototype={
$0(){var x=this.a
if(x.c!=null)x.lE(!0)},
$S:0}
B.dqw.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
B.dqx.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1
x.r=null},
$S:0}
B.dqy.prototype={
$0(){var x=this.a
x.f=!1
x.r="N\xe3o foi poss\xedvel carregar os chamados. Toque para tentar de novo."},
$S:0}
B.dqz.prototype={
$1(d){return!D.w9.k(0,d.r)},
$S:z+0}
B.dqA.prototype={
$1(d){return D.w9.k(0,d.r)},
$S:z+0}
B.dqB.prototype={
$1(d){return d.r===this.a},
$S:z+0}
B.dqE.prototype={
$1(d){return!D.w9.k(0,d.r)},
$S:z+0}
B.dqF.prototype={
$1(d){return D.w9.k(0,d.r)},
$S:z+0}
B.dqG.prototype={
$1(d){return d.r===this.a.w},
$S:z+0}
B.dqH.prototype={
$1(d){var x=d.f
return C.b.k(B.dBQ("#"+d.b+" "+d.e+" "+d.d+" "+d.at+" "+x+" "+B.dWD(x,d.x)+" "+d.ax),this.a)},
$S:z+0}
B.dqJ.prototype={
$1(d){var x
switch(B.dLO(d)){case"Alta":x=0
break
case"M\xe9dia":x=1
break
default:x=2
break}return x},
$S:z+6}
B.dqI.prototype={
$2(d,e){var x,w,v=this.a,u=J.qd(v.$1(d),v.$1(e))
if(u!==0)return u
x=C.m.ab(e.z,d.z)
if(x!==0)return x
v=e.w
if(v==null)v=A.dg(2000,1,1,0,0,0)
w=d.w
return v.ab(0,w==null?A.dg(2000,1,1,0,0,0):w)},
$S:z+7}
B.dqC.prototype={
$2(d,e){return d+(this.a.a.c?e.z:e.y)},
$S:z+8}
B.dqD.prototype={
$1(d){return new B.TA(this.a.gqx(),null)},
$S:z+9}
B.dqu.prototype={
$1(d){var x=this.a
return new B.BF(this.b,x.a.c,x.gqx(),null)},
$S:z+10}
B.dqO.prototype={
$1(d){return!D.w9.k(0,d.r)},
$S:z+0}
B.dqP.prototype={
$0(){this.a.D6()
return null},
$S:0}
B.dqR.prototype={
$1(d){var x=this.a
return x.l(new B.dqM(x,d))},
$S:3}
B.dqM.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.dqQ.prototype={
$0(){var x=this.a
return x.l(new B.dqN(x))},
$S:0}
B.dqN.prototype={
$0(){var x=this.a
x.x.cd(0,C.bL)
x.y=""},
$S:0}
B.dqS.prototype={
$1(d){var x=this.a
return x.l(new B.dqL(x,this.b))},
$S:6}
B.dqL.prototype={
$0(){return this.a.w=this.b.a},
$S:0}
B.dqT.prototype={
$0(){this.a.D6()
return null},
$S:0}
B.dqV.prototype={
$2(d,e){return C.X},
$S:12}
B.dqU.prototype={
$2(d,e){var x,w,v,u=null,t=this.b[e],s=this.a,r=s.a.c?t.z:t.y,q=B.dLO(t),p=A.p(16),o=A.p(16),n=y.p,m=A.a([],n)
if(s.a.c)C.c.v(m,A.a([new B.aGF(t,u),C.U],n))
x=A.a([A.d(s.a.c&&t.e.length!==0?t.e:"#"+t.b+" "+t.f,u,1,C.y,u,u,D.e0O,u,u,u)],n)
if(s.a.c){w=A.a([C.aD,A.d(t.d,u,1,C.y,u,u,E.Av,u,u,u)],n)
v=t.at
if(v.length!==0)w.push(A.d(v,u,1,C.y,u,u,E.Av,u,u,u))
C.c.v(x,w)}m.push(A.Z(A.x(x,C.n,u,C.d,C.e,0,C.i),1))
m.push(C.O)
x=A.a([new B.al5(t.r,u)],n)
if(r>0)C.c.v(x,A.a([C.ah,new B.asn(C.o,A.d(""+r+" n\xe3o lidas",u,u,u,u,u,u,u,u,u),u)],n))
m.push(A.x(x,C.d3,u,C.d,C.e,0,C.i))
m=A.a([A.M(m,C.n,u,C.d,C.e,0,u,u)],n)
if(s.a.c)C.c.v(m,A.a([C.X,A.d("#"+t.b+" "+t.f,u,2,C.y,u,u,D.e5f,u,u,u)],n))
m.push(C.M)
x=t.x
w=A.a([new B.Go(B.dWD(t.f,x),F.cp,P.Oi,u)],n)
if(s.a.c)w.push(new B.Go("Prioridade "+q,B.e8r(q),C.yw,u))
if(s.a.c&&t.ax.length!==0)w.push(new B.Go(t.ax,C.ai,C.h6,u))
m.push(A.cs(C.az,w,C.aM,u,6,6))
if(x.length!==0)C.c.v(m,A.a([C.M,A.d(x,u,2,C.y,u,u,D.Al,u,u,u)],n))
m.push(C.X)
x=t.Q
m.push(A.cs(C.az,A.a([A.d("Aberto em "+B.dTE(x)+" ("+B.dWE(x)+")",u,u,u,u,u,D.e3K,u,u,u),A.d("\xdaltima mensagem "+B.dWE(t.w),u,u,u,u,u,D.awt,u,u,u)],n),C.aM,u,4,14))
return A.aX(!1,C.G,!0,u,A.aA(!1,o,!0,new A.B(C.ac,A.x(m,C.n,u,C.d,C.e,0,C.i),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new B.dqK(s,t),u,u,u,u,u,u,u),C.h,C.x,0,u,u,new A.bg(p,C.bq),u,u,C.R)},
$S:73}
B.dqK.prototype={
$0(){this.a.Jc(this.b)
return null},
$S:0}
B.dcy.prototype={
$0(){return this.a.f=!0},
$S:0}
B.dcz.prototype={
$0(){return this.a.f=!1},
$S:0}
B.cVr.prototype={
$0(){var x=this.a
if(x.c!=null)x.lE(!0)},
$S:0}
B.cVt.prototype={
$0(){var x=this.a
x.x=!0
x.z=null},
$S:0}
B.cVu.prototype={
$0(){var x,w,v,u,t=this.a
t.w=this.b
for(w=J.aj(this.c);w.t();){x=w.gC(w)
v=x.a
u=t.r
if(v===(u===$?t.r=t.a.c:u).a)t.r=x}t.x=!1
t.z=null},
$S:0}
B.cVv.prototype={
$2(d,e){},
$S:21}
B.cVw.prototype={
$0(){var x=this.a
x.x=!1
x.z="N\xe3o foi poss\xedvel carregar a conversa."},
$S:0}
B.cVz.prototype={
$1(d){var x=this.a.f,w=x.f
if(w.length===0)return
w=C.c.gd3(w).Q
w.toString
x.eK(w,C.d9,C.hm)},
$S:5}
B.cVx.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cVy.prototype={
$0(){return this.a.y=!1},
$S:0}
B.cVs.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cVB.prototype={
$1(d){this.a.Nr(d)
return null},
$S:3}
B.cVA.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=A.a([],y.X)
for(x=y.N,w=this.a,v=y.p,u=0;u<5;++u){t=D.cpz[u]
s=A.a([],v)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(D.bx4)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(C.O)
s.push(A.d(B.dMk(t),q,q,q,q,q,q,q,q,q))
p.push(K.bvD(new A.aU(C.F,C.d,C.e,C.j,q,C.i,q,0,s,q),t,x))}return p},
$S:z+11}
B.cVC.prototype={
$1(d){this.a.Nr(this.b)
return null},
$S:6}
B.cVD.prototype={
$0(){this.a.D6()
return null},
$S:0}
B.cVE.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=J.w(p.w,e),n=p.a.d,m=o.c,l=n?m==="admin":m==="usuario"
if(m==="admin")x="Equipe Estudos Jur\xeddicos"
else x=n?p.giI().e:"Voc\xea"
p=l?C.aB:C.a8
n=A.ab(d,C.T,y.l).w
m=l?C.o:C.x
w=A.ah(l?C.o:C.a0,1)
v=l?16:4
u=l?4:16
t=A.d(x,q,q,q,q,q,A.af(q,q,l?C.b5:C.a5,q,q,q,q,q,"Barlow",q,q,12,q,q,C.q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
s=Q.jn(o.d,q,q,D.e0D,q)
r=B.dTE(o.e)
return new A.bW(p,q,q,A.r(q,A.x(A.a([t,C.cB,s,C.aa,A.d(r,q,q,q,q,q,A.af(q,q,l?C.b5:C.a5,q,q,q,q,q,"Barlow",q,q,11,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],y.p),C.n,q,C.d,C.e,0,C.i),C.h,q,new A.az(0,n.a.a*0.82,0,1/0),new A.u(m,q,w,new A.ay(C.eK,C.eK,new A.ap(v,v),new A.ap(u,u)),q,q,C.k),q,q,q,C.bo,D.b3k,q,q,q),q)},
$S:597};(function installTearOffs(){var x=a._instance_0u,w=a.installInstanceTearOff,v=a._instance_1u
var u
x(u=B.amZ.prototype,"gacW","acX",3)
w(u,"gbOI",0,0,null,["$1$silencioso","$0"],["lE","D6"],5,0,0)
x(u,"gbCN","Im",2)
x(B.amA.prototype,"gak8","tk",2)
x(u=B.am9.prototype,"gacW","acX",3)
x(u,"gak8","tk",2)
v(u=B.akl.prototype,"gcA","c8",1)
v(u,"gc9","c6",1)
v(u,"gcE","c7",1)
v(u,"gcs","ca",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.c0,[B.dNi,B.dIz,B.bJC,B.bJD,B.bJF,B.bJG,B.bJH,B.bJI,B.dqz,B.dqA,B.dqB,B.dqE,B.dqF,B.dqG,B.dqH,B.dqJ,B.dqD,B.dqu,B.dqO,B.dqR,B.dqS,B.cVz,B.cVB,B.cVA,B.cVC])
x(A.Q,[B.mY,B.Xq,B.ad0])
x(A.ck,[B.bJE,B.bXE,B.dqv,B.dqw,B.dqx,B.dqy,B.dqP,B.dqM,B.dqQ,B.dqN,B.dqL,B.dqT,B.dqK,B.dcy,B.dcz,B.cVr,B.cVt,B.cVu,B.cVw,B.cVx,B.cVy,B.cVs,B.cVD])
x(A.a_,[B.a0j,B.al5,B.aGF,B.Go,B.asn])
x(A.cK,[B.bVK,B.dqI,B.dqC,B.dqV,B.dqU,B.cVv,B.cVE])
x(A.X,[B.BS,B.TA,B.BF])
x(A.a7,[B.amZ,B.amA,B.am9])
w(B.aMm,A.cP)
w(B.akl,A.wm)
w(B.bVQ,A.UU)})()
A.bE(b.typeUniverse,JSON.parse('{"TA":{"X":[],"m":[]},"BF":{"X":[],"m":[]},"a0j":{"a_":[],"m":[]},"al5":{"a_":[],"m":[]},"aGF":{"a_":[],"m":[]},"Go":{"a_":[],"m":[]},"BS":{"X":[],"m":[]},"amZ":{"a7":["BS"]},"amA":{"a7":["TA"]},"am9":{"a7":["BF"]},"asn":{"a_":[],"m":[]},"aMm":{"cP":[],"bZ":[],"m":[]},"akl":{"av":[],"cR":["av"],"aw":[],"c6":[]},"elx":{"hi":[],"cN":[],"cO":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{_:x("elx"),k:x("az"),w:x("mY"),G:x("q<mY>"),R:x("q<Xq>"),X:x("q<rX<c>>"),s:x("q<c>"),p:x("q<m>"),a:x("L<mY>"),K:x("L<Xq>"),f:x("V<@,@>"),l:x("d5"),t:x("Xq"),N:x("c"),O:x("z<c>"),q:x("ff"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.K0=new A.as(C.o,2,C.D,-1)
D.b34=new A.O(12,10,12,12)
D.b3k=new A.O(14,10,14,9)
D.b4q=new A.O(16,8,16,96)
D.brm=new A.a4(C.cN,null,C.a5,null,null,null)
D.bry=new A.a4(T.yB,null,null,null,null,null)
D.bsP=new A.a4(C.E_,null,C.a4,null,null,null)
D.bv3=new A.a4(Z.O5,null,null,null,null,null)
D.bwS=new A.a4(A3.v2,52,C.o,null,null,null)
D.bx4=new A.a4(Y.dp,18,null,null,null,null)
D.dzv=new A.Y("abertos","Em aberto")
D.dx2=new A.Y("aberto","Aberto")
D.dy9=new A.Y("em_atendimento","Em atendimento")
D.dxQ=new A.Y("aguardando_usuario","Aguardando pessoa")
D.dzk=new A.Y("resolvido","Resolvido")
D.cfd=x([D.dzv,D.dx2,D.dy9,D.dxQ,D.dzk,S.rO],A.K("q<+(c,c)>"))
D.cpz=x(["aberto","em_atendimento","aguardando_usuario","resolvido","fechado"],y.s)
D.cu_=x([],y.G)
D.cu0=x([],y.R)
D.cyW=x(["id,avatar_url,plano,is_premium,celular,whatsapp","id,avatar_url,plano,is_premium,whatsapp","id,avatar_url,plano,is_premium","id,avatar_url,plano","id,avatar_url"],y.s)
D.cIA=x(["aberto","em_atendimento","aguardando_usuario","resolvido"],y.s)
D.d8P={resolvido:0,fechado:1}
D.w9=new A.c5(D.d8P,2,A.K("c5<c>"))
D.eco=new A.E("Erro ao enviar mensagem. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dPD=new A.ef(D.eco,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.eil=new A.E("Erro ao abrir chamado. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dPH=new A.ef(D.eil,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.eaL=new A.E("Preencha todos os campos",null,null,null,null,null,null,null,null,null,null)
D.dQg=new A.ef(D.eaL,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.ee1=new A.E("Erro ao mudar o status.",null,null,null,null,null,null,null,null,null,null)
D.dQp=new A.ef(D.ee1,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.Al=new A.t(!0,C.a5,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYj=new A.t(!0,C.a4,null,"Barlow",null,null,18,C.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Is=new A.t(!0,C.a4,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0D=new A.t(!0,C.a4,null,"Barlow",null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0O=new A.t(!0,C.a4,null,"Barlow",null,null,16.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1i=new A.t(!0,C.a4,null,"Barlow",null,null,20,C.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awt=new A.t(!0,C.a5,null,"Barlow",null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3K=new A.t(!0,C.a4,null,"Barlow",null,null,12.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5f=new A.t(!0,C.a4,null,"Barlow",null,null,15,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9n=new A.E("Novo chamado",null,null,null,null,null,null,null,null,null,null)
D.e0q=new A.t(!0,C.a5,null,"Barlow",null,null,12,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebg=new A.E("Triagem interna",null,D.e0q,null,null,null,null,null,null,null,null)
D.ecP=new A.E("Mensagem",null,G.At,null,null,null,null,null,null,null,null)
D.e7b=new A.t(!0,C.a5,null,"Barlow",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeE=new A.E("Voc\xea recebe um e-mail confirmando o chamado e outro quando a equipe responder.",null,D.e7b,C.I,null,null,null,null,null,null,null)
D.egh=new A.E("Assunto",null,G.At,null,null,null,null,null,null,null,null)
D.eiD=new A.E("Abrir chamado",null,null,null,null,null,null,null,null,null,null)
D.f6S=new A.z("suporte-busca",y.O)
D.f8W=new A.z("suporte-campo-mensagem",y.O)
D.fdi=new A.z("suporte-enviar-mensagem",y.O)
D.fdj=new A.z("suporte-novo-chamado",y.O)
D.fh9=new B.a0j("Novo chamado","A equipe responde nesta conversa",null,null,null)})()};
(a=>{a["Sd7OqVBC1+XsETKY7M8n5UsBdaQ="]=a.current})($__dart_deferred_initializers__);