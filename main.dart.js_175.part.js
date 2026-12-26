((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,Q,R,S,B={
lO(d){var x=d==null?null:C.b.q(J.a1(d))
return x==null?"":x},
dUF(d){var x
if(typeof d=="number")x=C.l.a8(d)
else{x=A.b8(B.lO(d),null)
if(x==null)x=0}return x},
dyU(d){var x=A.e6(B.lO(d))
return x==null?null:x.hF()},
dMU(d){var x="Aberto"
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
eLU(d){var x
switch(d){case"resolvido":x=C.bu
break
case"fechado":x=C.a4
break
case"aguardando_usuario":x=C.ai
break
case"em_atendimento":x=F.cp
break
default:x=C.o
break}return x},
dCg(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<24;++x){w="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7\xf1"[x]
v="aaaaaeeeeiiiiooooouuuucn"[x]
u=A.a6(u,w,v)}return u},
dXg(d,e){var x=new B.dNS(B.dCg(d+" "+e)),w=y.s
if(x.$1(A.a(["pagamento","pix","cartao","assinatura","premium","plano","cobranca","reembolso","estorno"],w)))return"Pagamento e plano"
if(x.$1(A.a(["login","senha","entrar","acesso","conta","google","cadastro"],w)))return"Login e conta"
if(x.$1(A.a(["erro","nao abre","nao carrega","travou","bug","falha","quebrou"],w)))return"Erro no aplicativo"
if(x.$1(A.a(["audio","video","aula","lei","artigo","questao","flashcard","conteudo","livro"],w)))return"Conte\xfado"
if(x.$1(A.a(["sugestao","ideia","melhoria"],w)))return"Sugest\xe3o"
return"Outro assunto"},
dMn(d){var x,w,v,u,t,s=36e8
if(D.wc.k(0,d.r))return"Baixa"
x=B.dCg(d.f+" "+d.x)
w=C.c.aO(A.a(["urgente","pagamento","pix","nao consigo entrar","sem acesso","cobranca"],y.s),C.b.gdN(x))
v=d.w
if(v==null)v=d.Q
if(v==null)u=C.a_
else{t=Date.now()
u=new A.aK(t,0,!1).cX(v)}if(w||d.z>=3||C.m.ah(u.a,s)>=48)return"Alta"
if(d.z>0||C.m.ah(u.a,s)>=12)return"M\xe9dia"
return"Normal"},
dXh(d){var x,w,v
if(d==null)return"sem data registrada"
x=Date.now()
x=new A.aK(x,0,!1).cX(d).a
if(x<0||C.m.ah(x,6e7)<1)return"agora mesmo"
w=C.m.ah(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=C.m.ah(x,36e8)
if(w<24)return"h\xe1 "+w+" h"
x=C.m.ah(x,864e8)
if(x<30)return x===1?"h\xe1 1 dia":"h\xe1 "+x+" dias"
v=C.m.ah(x,30)
return v===1?"h\xe1 1 m\xeas":"h\xe1 "+v+" meses"},
eOp(d,e){var x,w,v,u=C.b.q(d)
u=u.length!==0?u:C.b.q(e)
x=C.b.dt(u,A.S("[\\s@._-]+",!0,!1,!1,!1))
w=A.a2(x).i("R<1>")
v=A.G(new A.R(x,new B.dJ7(),w),w.i("J.E"))
x=v.length
if(x===0)return"?"
if(x===1)return C.b.Z(C.c.gN(v),0,1).toUpperCase()
return(C.b.Z(C.c.gN(v),0,1)+C.b.Z(C.c.gam(v),0,1)).toUpperCase()},
dPM(d){var x,w,v,u,t,s,r="created_at",q="foto_url",p="telefone",o=J.P(d),n=B.lO(o.h(d,"id")),m=B.dUF(o.h(d,"numero")),l=B.lO(o.h(d,"user_id")),k=B.lO(o.h(d,"email")),j=B.lO(o.h(d,"nome")),i=B.lO(o.h(d,"assunto")),h=B.lO(o.h(d,"status")).length===0?"aberto":B.lO(o.h(d,"status")),g=B.dyU(o.h(d,"ultima_mensagem_em"))
if(g==null)g=B.dyU(o.h(d,r))
x=B.lO(o.h(d,"ultima_mensagem_resumo"))
w=B.dUF(o.h(d,"nao_lidas_usuario"))
v=B.dUF(o.h(d,"nao_lidas_admin"))
u=B.dyU(o.h(d,r))
t=B.lO(o.h(d,q)).length!==0?B.lO(o.h(d,q)):B.lO(o.h(d,"avatar_url"))
if(B.lO(o.h(d,p)).length!==0)s=B.lO(o.h(d,p))
else s=B.lO(o.h(d,"celular")).length!==0?B.lO(o.h(d,"celular")):B.lO(o.h(d,"whatsapp"))
return new B.mW(n,m,l,k,j,i,h,g,x,w,v,u,t,s,B.lO(o.h(d,"plano")))},
e2l(d){var x=J.P(d)
B.lO(x.h(d,"id"))
B.lO(x.h(d,"chamado_id"))
return new B.Xu(B.lO(x.h(d,"autor_tipo")),B.lO(x.h(d,"mensagem")),B.dyU(x.h(d,"created_at")))},
dUg(d){var x,w
if(d==null)return""
x=new A.aK(Date.now(),0,!1)
w=C.b.aN(C.m.n(A.j5(d)),2,"0")+":"+C.b.aN(C.m.n(A.kw(d)),2,"0")
if(A.cH(d)===A.cH(x)&&A.cB(d)===A.cB(x)&&A.d8(d)===A.d8(x))return"Hoje, "+w
return C.b.aN(C.m.n(A.d8(d)),2,"0")+"/"+C.b.aN(C.m.n(A.cB(d)),2,"0")+"/"+A.cH(d)+", "+w},
e98(d){var x
switch(d){case"Alta":x=C.o
break
case"M\xe9dia":x=C.ai
break
default:x=C.a4
break}return x},
dSv(d,e){return new B.BS(d,e,null)},
dNS:function dNS(d){this.a=d},
dJ7:function dJ7(){},
mW:function mW(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
Xu:function Xu(d,e,f){this.c=d
this.d=e
this.e=f},
ada:function ada(){this.a=null},
bKj:function bKj(){},
bKk:function bKk(){},
bKl:function bKl(d){this.a=d},
bKm:function bKm(d){this.a=d},
bKn:function bKn(d){this.a=d},
bKo:function bKo(d){this.a=d},
bKp:function bKp(d){this.a=d},
a0o:function a0o(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bYi:function bYi(d,e){this.a=d
this.b=e},
alh:function alh(d,e){this.c=d
this.a=e},
aGV:function aGV(d,e){this.c=d
this.a=e},
bWo:function bWo(){},
Gm:function Gm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
BS:function BS(d,e,f){this.c=d
this.e=e
this.a=f},
ana:function ana(d,e){var _=this
_.d=$
_.e=d
_.f=!0
_.r=null
_.w="abertos"
_.x=e
_.y=""
_.c=_.a=_.z=null},
dqT:function dqT(d){this.a=d},
dqU:function dqU(d){this.a=d},
dqV:function dqV(d,e){this.a=d
this.b=e},
dqW:function dqW(d){this.a=d},
dqX:function dqX(){},
dqY:function dqY(){},
dqZ:function dqZ(d){this.a=d},
dr1:function dr1(){},
dr2:function dr2(){},
dr3:function dr3(d){this.a=d},
dr4:function dr4(d){this.a=d},
dr6:function dr6(){},
dr5:function dr5(d){this.a=d},
dr_:function dr_(d){this.a=d},
dr0:function dr0(d){this.a=d},
dqS:function dqS(d,e){this.a=d
this.b=e},
drb:function drb(){},
drc:function drc(d){this.a=d},
dre:function dre(d){this.a=d},
dr9:function dr9(d,e){this.a=d
this.b=e},
drd:function drd(d){this.a=d},
dra:function dra(d){this.a=d},
drf:function drf(d,e){this.a=d
this.b=e},
dr8:function dr8(d,e){this.a=d
this.b=e},
drg:function drg(d){this.a=d},
dri:function dri(){},
drh:function drh(d,e){this.a=d
this.b=e},
dr7:function dr7(d,e){this.a=d
this.b=e},
TC:function TC(d,e){this.c=d
this.a=e},
amM:function amM(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=null},
ddi:function ddi(d){this.a=d},
ddj:function ddj(d){this.a=d},
BF:function BF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aml:function aml(d,e,f){var _=this
_.d=$
_.e=d
_.f=e
_.r=$
_.w=f
_.x=!0
_.y=!1
_.c=_.a=_.Q=_.z=null},
cW6:function cW6(d){this.a=d},
cW8:function cW8(d){this.a=d},
cW9:function cW9(d,e,f){this.a=d
this.b=e
this.c=f},
cWa:function cWa(){},
cWb:function cWb(d){this.a=d},
cWe:function cWe(d){this.a=d},
cWc:function cWc(d){this.a=d},
cWd:function cWd(d){this.a=d},
cW7:function cW7(d,e){this.a=d
this.b=e},
cWg:function cWg(d){this.a=d},
cWf:function cWf(d){this.a=d},
cWh:function cWh(d,e){this.a=d
this.b=e},
cWi:function cWi(d){this.a=d},
cWj:function cWj(d){this.a=d},
asz:function asz(d,e,f){this.c=d
this.z=e
this.a=f},
aMB:function aMB(d,e,f){this.e=d
this.c=e
this.a=f},
akx:function akx(d,e,f,g){var _=this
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
bWu:function bWu(d,e,f,g,h,i,j,k,l){var _=this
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
e0M(d,e){var x=null
return new A.Wr(C.fiE,!1,e,x,x,x,x,C.h,x,!1,x,x,!0,x,d,x)}},D,G,H,I,T,U,E,K,L,M,V,N,W,O,X,Y,Z,A_,A0,A1,A2,P,A3,A4,A5,A6,A7,F
J=c[1]
A=c[0]
C=c[2]
Q=c[246]
R=c[296]
S=c[245]
B=a.updateHolder(c[14],B)
D=c[1003]
G=c[157]
H=c[946]
I=c[919]
T=c[242]
U=c[262]
E=c[991]
K=c[892]
L=c[552]
M=c[555]
V=c[295]
N=c[168]
W=c[1005]
O=c[243]
X=c[213]
Y=c[520]
Z=c[1004]
A_=c[553]
A0=c[205]
A1=c[234]
A2=c[569]
P=c[303]
A3=c[310]
A4=c[258]
A5=c[477]
A6=c[484]
A7=c[231]
F=c[277]
B.mW.prototype={}
B.Xu.prototype={}
B.ada.prototype={
gDd(){var x,w=$.b_().b
w===$&&A.f()
w=w.gaL().e.a
x=w==null?null:w.r
if(x==null)throw A.y(A.aS("Entre na sua conta para falar com o suporte."))
return x.a},
Re(d){return this.bHA(d)},
bHA(d){var x=0,w=A.l(y.H),v=1,u=[],t,s,r,q,p,o
var $async$Re=A.h(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
r=$.b_().b
r===$&&A.f()
r=r.ax
r===$&&A.f()
q=y.N
x=6
return A.b(r.qY("suporte-email",A.a5(["chamado_id",d],q,q)),$async$Re)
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
return A.k($async$Re,w)},
zT(d){return this.c40(d)},
c40(c1){var x=0,w=A.l(y.a),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$zT=A.h(function(c2,c3){if(c2===1){t.push(c3)
x=u}for(;;)switch(x){case 0:s.gDd()
j=$.b_().b
j===$&&A.f()
i=j.a0("suporte_chamados").az(0,"id,numero,user_id,email,nome,assunto,status,ultima_mensagem_em,ultima_mensagem_resumo,nao_lidas_usuario,nao_lidas_admin,created_at")
x=3
return A.b((!c1?i.a9("user_id",s.gDd()):i).ce(0,"ultima_mensagem_em",!1).bA(200),$async$zT)
case 3:h=c3
j=y.G
g=A.a([],j)
for(f=y.f,e=J.fm(h,f),d=J.aj(e.a),e=e.$ti,a0=new A.fV(d,e.i("fV<1>")),e=e.c;a0.t();)g.push(B.dPM(e.a(d.gC(d))))
r=g
if(!c1||J.aq(r)===0){v=r
x=1
break}g=r
g=new A.ab(g,new B.bKj(),A.a2(g).i("ab<1,c>")).bE(0,new B.bKk())
g=A.cl(g,g.$ti.i("J.E"))
a1=A.G(g,A.N(g).c)
q=a1
if(J.aq(q)===0){v=r
x=1
break}g=y.N,a2=0
case 4:if(!(a2<5)){x=6
break}p=D.cyk[a2]
u=8
e=$.b_().b
e===$&&A.f()
e=e.a0("profiles").az(0,p)
d=e.eR(e.eU("id","in.("+e.oT(q)+")"))
x=11
return A.b(new A.lc(d.a,d.b,A.h7("supabase.postgrest"),e.$ti),$async$zT)
case 11:o=c3
n=A.H(g,f)
for(e=J.fm(o,f),d=J.aj(e.a),e=e.$ti,a0=new A.fV(d,e.i("fV<1>")),e=e.c;a0.t();){m=e.a(d.gC(d))
a3=J.w(m,"id")
a3=a3==null?null:C.b.q(J.a1(a3))
if(a3==null)a3=""
J.rp(n,a3,new B.bKl(m))}l=A.a([],j)
for(e=r,d=e.length,a4=0;a4<e.length;e.length===d||(0,A.I)(e),++a4){k=e[a4]
a0=k
a3=J.w(n,k.c)
a3=a3==null?null:J.w(a3,"avatar_url")
a3=a3==null?null:C.b.q(J.a1(a3))
if(a3==null)a3=""
a5=J.w(n,k.c)
a5=a5==null?null:J.w(a5,"celular")
a5=a5==null?null:C.b.q(J.a1(a5))
if((a5==null?"":a5).length!==0){a5=J.w(n,k.c)
a5=a5==null?null:J.w(a5,"celular")
a5=a5==null?null:C.b.q(J.a1(a5))
if(a5==null)a5=""}else{a5=J.w(n,k.c)
a5=a5==null?null:J.w(a5,"whatsapp")
a5=a5==null?null:C.b.q(J.a1(a5))
if(a5==null)a5=""}a6=J.w(n,k.c)
a6=a6==null?null:J.w(a6,"plano")
a6=a6==null?null:C.b.q(J.a1(a6))
if((a6==null?"":a6).length!==0){a6=J.w(n,k.c)
a6=a6==null?null:J.w(a6,"plano")
a6=a6==null?null:C.b.q(J.a1(a6))
if(a6==null)a6=""}else{a6=J.w(n,k.c)
a6=J.B(a6==null?null:J.w(a6,"is_premium"),!0)?"Premium":""}a7=a0.a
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
J.bh(l,new B.mW(a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,a3,a5,a0))}e=l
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
a8x(d){return this.c4R(d)},
c4R(d){var x=0,w=A.l(y.K),v,u=this,t,s,r,q,p
var $async$a8x=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u.gDd()
t=$.b_().b
t===$&&A.f()
x=3
return A.b(t.a0("suporte_mensagens").az(0,"id,chamado_id,autor_tipo,mensagem,created_at").a9("chamado_id",d).ce(0,"created_at",!0).bA(500),$async$a8x)
case 3:s=f
t=A.a([],y.R)
for(r=J.fm(s,y.f),q=J.aj(r.a),r=r.$ti,p=new A.fV(q,r.i("fV<1>")),r=r.c;p.t();)t.push(B.e2l(r.a(q.gC(q))))
v=t
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a8x,w)},
a4z(d,e){return this.bTe(d,e)},
bTe(d,e){var x=0,w=A.l(y.w),v,u=this,t,s,r,q,p,o
var $async$a4z=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:u.gDd()
t=$.b_().b
t===$&&A.f()
s=y.z
q=B
p=A
o=y.f
x=3
return A.b(t.h_("suporte_abrir_chamado_estudos",A.a5(["p_assunto",d,"p_mensagem",e],y.N,s),s),$async$a4z)
case 3:r=q.dPM(p.bR(o.a(g),s,s))
u.Re(r.a)
v=r
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a4z,w)},
a6M(d,e){return this.c_V(d,e)},
c_V(d,e){var x=0,w=A.l(y.t),v,u=this,t,s,r,q,p,o,n,m,l
var $async$a6M=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:u.gDd()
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
return A.b(t.h_("suporte_enviar_mensagem_estudos",A.a5(["p_chamado_id",d,"p_mensagem",e],y.N,s),s),$async$a6M)
case 3:q=p.e2l(o.bR(n.a(m.bR(l.a(g),s,s).h(0,"mensagem")),s,s))
u.Re(d)
v=q
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a6M,w)},
a8s(d){return this.c4C(d)},
c4C(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a8s=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:v.gDd()
u=$.b_().b
u===$&&A.f()
t=y.z
x=2
return A.b(u.h_("suporte_marcar_lido_estudos",A.a5(["p_chamado_id",d],y.N,t),t),$async$a8s)
case 2:return A.j(null,w)}})
return A.k($async$a8s,w)},
a4T(d,e){return this.bTY(d,e)},
bTY(d,e){var x=0,w=A.l(y.w),v,u=this,t,s,r,q,p
var $async$a4T=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:u.gDd()
t=$.b_().b
t===$&&A.f()
s=y.z
r=B
q=A
p=y.f
x=3
return A.b(t.h_("suporte_alterar_status_estudos",A.a5(["p_chamado_id",d,"p_status",e],y.N,s),s),$async$a4T)
case 3:v=r.dPM(q.bR(p.a(g),s,s))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a4T,w)},
c6L(d){var x,w,v,u,t
this.a9f()
try{v=$.b_().b
v===$&&A.f()
u=Date.now()
v=v.ch
v===$&&A.f()
this.a=v.Ta(0,"suporte-chamados-"+1000*u,C.xb).EQ(new B.bKm(d),C.nP,"public","suporte_chamados").EQ(new B.bKn(d),C.aqx,"public","suporte_mensagens").XO(0)}catch(t){x=A.a0(t)
w=A.ak(t)}},
c6M(d,e){var x,w,v,u,t
this.a9f()
try{v=$.b_().b
v===$&&A.f()
u=Date.now()
v=v.ch
v===$&&A.f()
this.a=v.Ta(0,"suporte-conversa-"+d+"-"+1000*u,C.xb).a8Z(new B.bKo(e),C.nP,new G.Yp(H.Hd,"chamado_id",d),"public","suporte_mensagens").a8Z(new B.bKp(e),C.aqy,new G.Yp(H.Hd,"id",d),"public","suporte_chamados").XO(0)}catch(t){x=A.a0(t)
w=A.ak(t)}},
a9f(){var x,w,v,u,t=this.a
this.a=null
if(t==null)return
try{v=$.b_().b
v===$&&A.f()
v=v.ch
v===$&&A.f()
v.wP(t)}catch(u){x=A.a0(u)
w=A.ak(u)}}}
B.a0o.prototype={
A(d){var x=this,w=null,v=A.ac(d,C.bt,y.l).w,u=y.p,t=A.a([A.d(x.c,w,1,C.w,w,w,D.e0L,w,w,w)],u)
t.push(A.d(x.d,w,1,C.w,w,w,E.AE,w,w,w))
u=A.a([new A.dL(new B.bYi(x,d),"Voltar",w),C.V,A.Z(A.x(t,C.n,w,C.d,C.e,0,C.i),1)],u)
t=x.f
if(t!=null)u.push(t)
return A.r(w,A.M(u,C.j,w,C.d,C.e,0,w,w),C.h,w,w,U.l2,w,w,w,w,new A.O(16,v.r.b+8,16,12),w,w,w)},
gaq(){return this.c}}
B.alh.prototype={
A(d){var x=null,w=this.c,v=B.eLU(w),u=v.j(0.16),t=A.ah(v.j(0.55),1),s=A.p(999)
return A.r(x,A.d(B.dMU(w),x,x,x,x,x,A.ae(x,x,v,x,x,x,x,x,"Barlow",x,x,12,x,x,C.p,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.h,x,x,new A.u(u,x,t,s,x,x,C.k),x,x,x,x,C.N6,x,x,x)}}
B.aGV.prototype={
A(d){var x,w,v=null,u=this.c,t=u.as
t=C.b.O(t,"http")?t:""
x=t.length===0
w=x?v:new A.oH(t,1,v,C.ci)
x=x?v:new B.bWo()
return A1.Nt(C.aW,A.d(B.eOp(u.e,u.d),v,v,v,v,v,A.ae(v,v,C.a5,v,v,v,v,v,"Barlow",v,v,17.28,v,v,C.p,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),w,v,x,24)}}
B.Gm.prototype={
A(d){var x=null,w=this.d,v=w.j(0.14),u=A.ah(w.j(0.5),1),t=A.p(999),s=y.p,r=A.a([],s)
C.c.v(r,A.a([A.al(this.e,w,x,x,x,13),C.bx],s))
r.push(A.d(this.c,x,x,x,x,x,A.ae(x,x,w,x,x,x,x,x,"Barlow",x,x,11.5,x,x,C.p,x,x,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.r(x,A.M(r,C.j,x,C.d,C.E,0,x,x),C.h,x,x,new A.u(v,x,u,t,x,x,C.k),x,x,x,x,C.nv,x,x,x)}}
B.BS.prototype={
K(){return new B.ana(D.ctm,new A.ci(C.aQ,$.aD()))}}
B.ana.prototype={
gqx(){var x=this.d
if(x===$){this.a.toString
x=this.d=new B.ada()}return x},
a2(){var x=this
x.a7()
x.D5()
x.gqx().c6L(x.gacS())},
p(){var x=this,w=x.z
if(w!=null)w.T(0)
w=x.x
w.a1$=$.aD()
w.Y$=0
x.gqx().a9f()
x.a5()},
acT(){var x=this.z
if(x!=null)x.T(0)
this.z=A.cx(C.i7,new B.dqT(this))},
lE(d){return this.bhb(d)},
D5(){return this.lE(!1)},
bhb(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$lE=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.dqU(s))
u=4
x=7
return A.b(s.gqx().zT(s.a.c),$async$lE)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.dqV(s,r))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.a0(n)
p=A.ak(n)
if(s.c==null){x=1
break}s.l(new B.dqW(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$lE,w)},
bki(d){var x=this.e
switch(d){case"abertos":x=J.bG(x,new B.dqX()).gD(0)
break
case"resolvido":x=J.bG(x,new B.dqY()).gD(0)
break
case"todos":x=J.aq(x)
break
default:x=J.bG(x,new B.dqZ(d)).gD(0)
break}return x},
gbOA(){var x,w,v=this,u=v.w,t=v.e
switch(u){case"abertos":u=J.bG(t,new B.dr1())
u=A.G(u,u.$ti.i("J.E"))
break
case"resolvido":u=J.bG(t,new B.dr2())
u=A.G(u,u.$ti.i("J.E"))
break
case"todos":u=A.G(t,y.w)
break
default:u=J.bG(t,new B.dr3(v))
u=A.G(u,u.$ti.i("J.E"))
break}x=B.dCg(C.b.q(v.y))
if(x.length!==0){t=A.a2(u).i("R<1>")
w=A.G(new A.R(u,new B.dr4(x),t),t.i("J.E"))}else w=u
if(v.a.c)C.c.b9(w,new B.dr5(new B.dr6()))
return w},
gbOz(){return J.kG(this.e,0,new B.dr_(this))},
Im(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Im=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.ad(s,!1).ai(A.bi(new B.dr0(u),null,y.w)),$async$Im)
case 3:t=e
if(t==null||u.c==null){x=1
break}x=4
return A.b(u.lE(!0),$async$Im)
case 4:if(u.c==null){x=1
break}x=5
return A.b(u.J9(t),$async$Im)
case 5:case 1:return A.j(v,w)}})
return A.k($async$Im,w)},
J9(d){return this.b8D(d)},
b8D(d){var x=0,w=A.l(y.H),v=this,u
var $async$J9=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ad(u,!1).ai(A.bi(new B.dqS(v,d),null,y.H)),$async$J9)
case 2:x=v.c!=null?3:4
break
case 3:x=5
return A.b(v.lE(!0),$async$J9)
case 5:case 4:return A.j(null,w)}})
return A.k($async$J9,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.gbOA(),i=l.a.c,h=i?k:new A.I_(D.buv,k,C.f,C.o,l.gbCE(),!0,C.B8,D.e8X,D.fd1),g=i?"Suporte":"Fale com o Suporte"
i=i?""+J.bG(l.e,new B.drb()).gD(0)+" abertos, "+l.gbOz()+" n\xe3o lidas":"Chamados e conversa com a equipe"
x=l.a
w=x.e
v=A.b5(k,k,k,k,P.a3u,k,k,new B.drc(l),k,k,k,"Atualizar",k)
x=x.c?"Buscar nome, e-mail, telefone, assunto ou n\xfamero":"Buscar nos meus chamados"
u=l.y.length===0?k:A.b5(k,k,k,k,D.bqO,k,k,new B.drd(l),k,k,k,"Limpar busca",k)
u=A.cT(k,C.t,!1,k,!0,C.v,k,A.cX(),l.x,k,k,k,k,k,2,A.eb(k,new A.cb(4,A.p(14),C.bn),k,k,k,k,k,k,!0,new A.cb(4,A.p(14),C.bn),k,k,k,k,k,C.y,!0,k,k,k,k,new A.cb(4,A.p(14),D.K8),k,k,k,k,k,k,k,k,D.Au,x,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,A3.ED,k,k,k,k,k,k,u,k,k,k,k,k,k),C.G,!0,k,k,!0,k,!1,k,C.aI,k,k,k,D.f6x,k,k,k,k,k,1,k,k,!1,"\u2022",k,new B.dre(l),k,k,k,!1,k,k,!1,k,!0,k,C.ak,k,k,k,k,k,k,k,k,k,k,k,D.IA,!0,C.ag,k,C.aP,k,k,k,k)
x=y.p
t=A.a([],x)
for(s=y.O,r=0;r<6;++r){q=D.cez[r]
p=q.a
o=A.d(q.b+" ("+l.bki(p)+")",k,k,k,k,k,k,k,k,k)
n=l.w===p
m=n?C.f:C.a5
C.c.v(t,A.a([O.jg(C.y,new A.z("suporte-triagem-"+p,s),o,k,new A.t(!0,m,k,"Barlow",k,k,k,C.p,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.drf(l,q),k,n,C.o,k,k,C.bn),C.O],x))}t=A.bo(!0,k,t,k,k,C.lk,k,k,C.F,!1)
if(l.f)s=C.f4
else{s=l.r
if(s!=null)s=A.aR(new A.C(C.c9,B.e0M(A.d(s,k,k,k,k,k,k,C.I,k,k),new B.drg(l)),k),k,k,k)
else{s=j.length
if(s===0){s=l.a.c
p=A.d(s?"Nenhum chamado aqui.":"Nenhum chamado ainda.",k,k,k,k,k,D.dXN,C.I,k,k)
p=A.aR(new A.C(C.m9,A.x(A.a([D.bwi,C.a7,p,C.ah,A.d(s?"Quando algu\xe9m pedir ajuda, o chamado aparece aqui na hora.":"Toque em Novo chamado, conte o problema e acompanhe a conversa aqui.",k,k,k,k,k,D.Au,C.I,k,k)],x),C.j,k,C.d,C.E,0,C.i),k),k,k,k)
s=p}else s=A0.PW(S.fO(!0,k,k,new B.drh(l,j),s,k,D.b3S,k,k,C.B,new B.dri(),!1),k,l.gbOy())}}return A.bx(k,C.L,A.x(A.a([new B.a0o(g,i,w,v,k),new A.C(P.Dw,u,k),new A.aa(k,52,t,k),A.Z(s,1)],x),C.j,k,C.d,C.e,0,C.i),k,h,k)}}
B.TC.prototype={
K(){var x=$.aD()
return new B.amM(new A.ci(C.aQ,x),new A.ci(C.aQ,x))}}
B.amM.prototype={
p(){var x=this.d,w=$.aD()
x.a1$=w
x.Y$=0
x=this.e
x.a1$=w
x.Y$=0
this.a5()},
azu(d){var x=null
return A.eb(x,new A.cb(4,A.p(12),C.bn),x,x,x,x,"",x,!0,new A.cb(4,A.p(12),C.bn),x,x,x,x,x,C.y,!0,x,x,x,x,new A.cb(4,A.p(12),D.K8),x,x,x,x,x,x,x,x,D.Au,d,x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)},
tk(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$tk=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=C.b.q(r.d.a.a)
k=C.b.q(r.e.a.a)
if(J.aq(l)===0||J.aq(k)===0){r.c.a_(y.q).f.aK(D.dPH)
x=1
break}r.l(new B.ddi(r))
u=4
x=7
return A.b(r.a.c.a4z(l,k),$async$tk)
case 7:q=e
n=r.c
if(n==null){s=[1]
x=5
break}n.a_(y.q).f.aK(A.cI(null,null,null,null,null,C.v,null,A.d("Chamado #"+q.b+" aberto. Enviamos a confirma\xe7\xe3o para seu e-mail.",null,null,null,null,null,null,null,null,null),null,C.a9,null,null,null,null,null,null,null,null,null,null))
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
if(n!=null)n.a_(y.q).f.aK(D.dP6)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.ddj(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$tk,w)},
A(d){var x=this,w=null,v=A.cT(w,C.t,!1,w,!0,C.v,w,A.cX(),x.d,w,w,w,w,w,2,x.azu("Ex: Problema ao carregar artigos"),C.G,!0,w,w,!0,w,!1,w,C.aI,w,w,w,w,w,w,w,100,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ak,w,w,w,w,w,w,w,w,w,w,w,D.IA,!0,C.ag,w,C.aP,w,w,w,w),u=A.cT(w,C.t,!1,w,!0,C.v,w,A.cX(),x.e,w,w,w,w,w,2,x.azu("Descreva seu problema ou sugest\xe3o..."),C.G,!0,w,w,!0,w,!1,w,C.aI,w,w,w,w,w,w,w,4000,w,10,7,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ak,w,w,w,w,w,w,w,w,w,w,w,D.IA,!0,C.ag,w,C.aP,w,w,w,w),t=x.f?w:x.gak4(),s=A.bN(C.o,w,w,w,w,C.f,w,L.atu,w,w,new A.bd(A.p(12),C.A),w,w,w),r=y.p
return A.bx(w,C.L,A.x(A.a([D.fgT,A.Z(A.dF(A.aR(new A.b4(A6.By,A.x(A.a([D.efU,C.ah,v,C.J,D.ecs,C.ah,u,C.J,Q.d_(x.f?M.A2:D.br_,w,D.eii,t,s),C.z,D.eei],r),C.av,w,C.d,C.e,0,C.i),w),w,w,w),w,C.G,w,C.ac,w,w,!1,C.B),1)],r),C.j,w,C.d,C.e,0,C.i),w,w,w)}}
B.BF.prototype={
K(){return new B.aml(new A.ci(C.aQ,$.aD()),A.i9(0,!0,null,null),D.ctn)}}
B.aml.prototype={
gqx(){var x,w=this.d
if(w===$){x=this.a.e
this.d=x
w=x}return w},
giK(){var x=this.r
return x===$?this.r=this.a.c:x},
a2(){var x=this
x.a7()
x.D5()
x.gqx().c6M(x.giK().a,x.gacS())},
p(){var x=this,w=x.Q
if(w!=null)w.T(0)
x.gqx().a9f()
w=x.e
w.a1$=$.aD()
w.Y$=0
x.f.p()
x.a5()},
acT(){var x=this.Q
if(x!=null)x.T(0)
this.Q=A.cx(C.cM,new B.cW6(this))},
lE(d){return this.bh2(d)},
D5(){return this.lE(!1)},
bh2(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$lE=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.cW8(s))
u=4
n=s.gqx()
x=7
return A.b(n.a8x(s.giK().a),$async$lE)
case 7:r=f
x=8
return A.b(n.zT(s.a.d),$async$lE)
case 8:q=f
if(s.c==null){x=1
break}s.l(new B.cW9(s,r,q))
n.a8s(s.giK().a).bU(new B.cWa())
s.bKO()
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a0(l)
o=A.ak(l)
if(s.c==null){x=1
break}s.l(new B.cWb(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$lE,w)},
bKO(){$.aJ.p1$.push(new B.cWe(this))},
tk(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$tk=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=r.e
m=C.b.q(n.a.a)
if(J.aq(m)===0||r.y){x=1
break}r.l(new B.cWc(r))
u=4
x=7
return A.b(r.gqx().a6M(r.giK().a,m),$async$tk)
case 7:n.cb(0,C.bG)
x=8
return A.b(r.lE(!0),$async$tk)
case 8:s.push(6)
x=5
break
case 4:u=3
l=t.pop()
q=A.a0(l)
p=A.ak(l)
n=r.c
if(n!=null)n.a_(y.q).f.aK(D.dP2)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.cWd(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$tk,w)},
No(d){return this.bb1(d)},
bb1(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$No=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gqx().a4T(s.giK().a,d),$async$No)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.cW7(s,r))
s.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,C.v,null,A.d("Chamado #"+r.b+": "+B.dMU(d)+".",null,null,null,null,null,null,null,null,null),null,C.a9,null,null,null,null,null,null,null,null,null,null))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.a0(m)
p=A.ak(m)
n=s.c
if(n!=null)n.a_(y.q).f.aK(D.dPQ)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$No,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.giK(),i=l.giK()
if(l.a.d){x=l.giK()
w=l.giK()
v=l.giK().at.length===0?"":" \u2022 "+l.giK().at
v=x.e+" \u2022 "+w.d+v
x=v}else x="Conversa com a equipe"
w=l.a.d?N.bvT(k,k,D.bsh,k,new B.cWf(l),new B.cWg(l),"Status do chamado",y.N):k
v=y.p
u=A.a([new B.alh(l.giK().r,k),new B.Gm(B.dXg(l.giK().f,l.giK().x),F.cp,I.Os,k)],v)
if(l.a.d)u.push(new B.Gm("Prioridade "+B.dMn(l.giK()),B.e98(B.dMn(l.giK())),C.r3,k))
if(l.a.d&&l.giK().ax.length!==0)u.push(new B.Gm(l.giK().ax,C.ai,C.h5,k))
u=A.cv(C.az,u,C.fm,k,6,6)
t=B.dUg(l.giK().Q)
s=B.dXh(l.giK().Q)
r=l.giK().r==="fechado"&&!l.a.d?"Chamado fechado. Abra um novo chamado se precisar.":"Mensagens novas aparecem aqui na hora."
r=A.a([u,C.M,A.d("Aberto em "+t+" ("+s+"). "+r,k,k,k,k,k,D.awo,k,k,k)],v)
if(l.a.d){u=A.a([],v)
for(t=y.O,q=0;q<4;++q){p=D.cHV[q]
s=A.d(B.dMU(p),k,k,k,k,k,k,k,k,k)
o=l.r
if(o===$){o=l.r=l.a.c
n=o}else n=o
m=n.r===p?C.f:C.a5
u.push(O.jg(C.y,new A.z("suporte-triagem-interna-"+p,t),s,k,new A.t(!0,m,k,"Barlow",k,k,12.5,C.p,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.cWh(l,p),k,o.r===p,C.o,k,k,C.bn))}C.c.v(r,A.a([C.X,D.eaR,C.ah,A.cv(C.az,u,C.aM,k,6,6)],v))}u=A.x(r,C.n,k,C.d,C.e,0,C.i)
if(l.x)t=C.f4
else{t=l.z
t=t!=null?A.aR(B.e0M(A.d(t,k,k,k,k,k,k,k,k,k),new B.cWi(l)),k,k,k):A.j2(!0,k,l.f,new B.cWj(l),J.aq(l.w),k,k,k,Z.a_V,k,k,C.B)}t=A.Z(t,1)
s=l.a.d||l.giK().r!=="fechado"
r=l.a.d?"Responder como equipe...":"Escreva sua mensagem..."
s=A.Z(A.cT(k,C.t,!1,k,!0,C.v,k,A.cX(),l.e,k,k,k,k,k,2,A.eb(k,new A.cb(4,A.p(18),C.bn),k,k,k,k,"",k,!0,new A.cb(4,A.p(18),C.bn),k,k,k,k,k,C.aW,!0,k,k,k,k,new A.cb(4,A.p(18),D.K8),k,k,k,k,k,k,k,k,D.Au,r,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.G,!0,k,k,!0,s,!1,k,C.aI,k,k,k,D.f8C,k,k,k,4000,k,5,1,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,C.ak,k,k,k,k,k,k,k,k,k,k,k,D.IA,!0,C.ag,k,C.aP,k,C.Tt,k,k),1)
r=l.y?k:l.gak4()
m=A.hM(k,C.o,k,k,k,k,k,k,k,C.f,k,k,k,k,k,k,k,k,k,k)
return A.bx(k,C.L,A.x(A.a([new B.a0o("#"+j.b+" "+i.f,x,k,w,k),new A.C(Y.a_W,u,k),t,A.cg(!0,A.r(k,A.M(A.a([s,C.O,X.vO(k,l.y?M.A2:L.a3n,D.fd0,r,m,"Enviar")],v),C.d8,k,C.d,C.e,0,k,k),C.h,k,k,A_.Kn,k,k,k,k,D.b2w,k,k,k),C.W,!1)],v),C.j,k,C.d,C.e,0,C.i),k,k,k)}}
B.asz.prototype={
A(d){var x,w,v,u,t,s=null
d.a_(y._)
x=A.aA(d).p4
w=x.d
if(w==null)w=16
v=x.e
if(v==null){v=A.aA(d).ok.ax
v.toString}u=x.b
v=v.ck(u==null?new B.bWu(d,s,s,6,16,s,C.cD,W.Vw,s).gadp().go:u)
u=x.f
if(u==null)u=C.cD
t=A.pp(new B.aMB(w,A.r(C.x,this.z,C.a1,s,s,new A.nl(this.c,s,s,s,C.b0),s,s,s,s,u,s,s,s),s),s,s,C.e1,!0,v,s,s,C.bP)
return t}}
B.aMB.prototype={
br(d){var x=new B.akx(this.e,null,new A.cM(),A.bQ())
x.bq()
x.sc3(null)
return x}}
B.akx.prototype={
c8(d){return this.aQ(C.cB,d,this.gc9())},
c6(d){return Math.max(this.aQ(C.d6,1/0,this.gcs()),this.XZ(d))},
c7(d){return this.aQ(C.d6,d,this.gcs())},
cc(d){return Math.max(this.X,this.XY(d))},
ayf(d,e){var x=Math.max(this.X,d.aQ(C.d6,e.b,d.gcs()))
return e.LK(x,Math.max(d.aQ(C.cB,e.d,d.gc9()),x))},
ayR(d,e){var x,w=this.P$
w.toString
x=e.$2(w,this.ayf(w,d))
w=x.b
if(w>x.a)return new A.ao(w,w)
return x},
dC(d){return this.ayR(d,A.lS())},
ev(d,e){var x=this.P$
x.toString
return x.h1(this.ayf(x,d),e)},
cr(){this.fy=this.ayR(y.k.a(A.aw.prototype.gak.call(this)),A.tE())}}
B.bWu.prototype={
gadp(){var x,w=this,v=w.z
if(v===$){v=w.y
if(v===$){x=A.aA(w.x)
w.y!==$&&A.ba()
w.y=x
v=x}w.z!==$&&A.ba()
v=w.z=v.ax}return v},
gc2(d){return this.gadp().fy},
guq(){return this.gadp().go},
gfQ(){return A.aA(this.x).ok.ax}}
var z=a.updateTypes(["A(mW)","U(U)","a9<~>()","~()","c(mW)","a9<~>({silencioso:A})","o(mW)","o(mW,mW)","o(o,mW)","TC(D)","BF(D)","L<rY<c>>(D)"])
B.dNS.prototype={
$1(d){return C.c.aO(d,C.b.gdN(this.a))},
$S:174}
B.dJ7.prototype={
$1(d){return d.length!==0},
$S:1}
B.bKj.prototype={
$1(d){return d.c},
$S:z+4}
B.bKk.prototype={
$1(d){return d.length!==0},
$S:1}
B.bKl.prototype={
$0(){return this.a},
$S:1628}
B.bKm.prototype={
$1(d){return this.a.$0()},
$S:147}
B.bKn.prototype={
$1(d){return this.a.$0()},
$S:147}
B.bKo.prototype={
$1(d){return this.a.$0()},
$S:147}
B.bKp.prototype={
$1(d){return this.a.$0()},
$S:147}
B.bYi.prototype={
$0(){return T.ob(this.b,this.a.e)},
$S:0}
B.bWo.prototype={
$2(d,e){},
$S:74}
B.dqT.prototype={
$0(){var x=this.a
if(x.c!=null)x.lE(!0)},
$S:0}
B.dqU.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
B.dqV.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1
x.r=null},
$S:0}
B.dqW.prototype={
$0(){var x=this.a
x.f=!1
x.r="N\xe3o foi poss\xedvel carregar os chamados. Toque para tentar de novo."},
$S:0}
B.dqX.prototype={
$1(d){return!D.wc.k(0,d.r)},
$S:z+0}
B.dqY.prototype={
$1(d){return D.wc.k(0,d.r)},
$S:z+0}
B.dqZ.prototype={
$1(d){return d.r===this.a},
$S:z+0}
B.dr1.prototype={
$1(d){return!D.wc.k(0,d.r)},
$S:z+0}
B.dr2.prototype={
$1(d){return D.wc.k(0,d.r)},
$S:z+0}
B.dr3.prototype={
$1(d){return d.r===this.a.w},
$S:z+0}
B.dr4.prototype={
$1(d){var x=d.f
return C.b.k(B.dCg("#"+d.b+" "+d.e+" "+d.d+" "+d.at+" "+x+" "+B.dXg(x,d.x)+" "+d.ax),this.a)},
$S:z+0}
B.dr6.prototype={
$1(d){var x
switch(B.dMn(d)){case"Alta":x=0
break
case"M\xe9dia":x=1
break
default:x=2
break}return x},
$S:z+6}
B.dr5.prototype={
$2(d,e){var x,w,v=this.a,u=J.qd(v.$1(d),v.$1(e))
if(u!==0)return u
x=C.m.ac(e.z,d.z)
if(x!==0)return x
v=e.w
if(v==null)v=A.dg(2000,1,1,0,0,0)
w=d.w
return v.ac(0,w==null?A.dg(2000,1,1,0,0,0):w)},
$S:z+7}
B.dr_.prototype={
$2(d,e){return d+(this.a.a.c?e.z:e.y)},
$S:z+8}
B.dr0.prototype={
$1(d){return new B.TC(this.a.gqx(),null)},
$S:z+9}
B.dqS.prototype={
$1(d){var x=this.a
return new B.BF(this.b,x.a.c,x.gqx(),null)},
$S:z+10}
B.drb.prototype={
$1(d){return!D.wc.k(0,d.r)},
$S:z+0}
B.drc.prototype={
$0(){this.a.D5()
return null},
$S:0}
B.dre.prototype={
$1(d){var x=this.a
return x.l(new B.dr9(x,d))},
$S:3}
B.dr9.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.drd.prototype={
$0(){var x=this.a
return x.l(new B.dra(x))},
$S:0}
B.dra.prototype={
$0(){var x=this.a
x.x.cb(0,C.bG)
x.y=""},
$S:0}
B.drf.prototype={
$1(d){var x=this.a
return x.l(new B.dr8(x,this.b))},
$S:6}
B.dr8.prototype={
$0(){return this.a.w=this.b.a},
$S:0}
B.drg.prototype={
$0(){this.a.D5()
return null},
$S:0}
B.dri.prototype={
$2(d,e){return C.X},
$S:11}
B.drh.prototype={
$2(d,e){var x,w,v,u=null,t=this.b[e],s=this.a,r=s.a.c?t.z:t.y,q=B.dMn(t),p=A.p(16),o=A.p(16),n=y.p,m=A.a([],n)
if(s.a.c)C.c.v(m,A.a([new B.aGV(t,u),C.V],n))
x=A.a([A.d(s.a.c&&t.e.length!==0?t.e:"#"+t.b+" "+t.f,u,1,C.w,u,u,D.e0g,u,u,u)],n)
if(s.a.c){w=A.a([C.aF,A.d(t.d,u,1,C.w,u,u,E.AE,u,u,u)],n)
v=t.at
if(v.length!==0)w.push(A.d(v,u,1,C.w,u,u,E.AE,u,u,u))
C.c.v(x,w)}m.push(A.Z(A.x(x,C.n,u,C.d,C.e,0,C.i),1))
m.push(C.O)
x=A.a([new B.alh(t.r,u)],n)
if(r>0)C.c.v(x,A.a([C.ah,new B.asz(C.o,A.d(""+r+" n\xe3o lidas",u,u,u,u,u,u,u,u,u),u)],n))
m.push(A.x(x,C.d8,u,C.d,C.e,0,C.i))
m=A.a([A.M(m,C.n,u,C.d,C.e,0,u,u)],n)
if(s.a.c)C.c.v(m,A.a([C.X,A.d("#"+t.b+" "+t.f,u,2,C.w,u,u,D.e4N,u,u,u)],n))
m.push(C.M)
x=t.x
w=A.a([new B.Gm(B.dXg(t.f,x),F.cp,I.Os,u)],n)
if(s.a.c)w.push(new B.Gm("Prioridade "+q,B.e98(q),C.r3,u))
if(s.a.c&&t.ax.length!==0)w.push(new B.Gm(t.ax,C.ai,C.h5,u))
m.push(A.cv(C.az,w,C.aM,u,6,6))
if(x.length!==0)C.c.v(m,A.a([C.M,A.d(x,u,2,C.w,u,u,D.Au,u,u,u)],n))
m.push(C.X)
x=t.Q
m.push(A.cv(C.az,A.a([A.d("Aberto em "+B.dUg(x)+" ("+B.dXh(x)+")",u,u,u,u,u,D.e3e,u,u,u),A.d("\xdaltima mensagem "+B.dXh(t.w),u,u,u,u,u,D.awo,u,u,u)],n),C.aM,u,4,14))
return A.aX(!1,C.H,!0,u,A.az(!1,o,!0,new A.C(C.ac,A.x(m,C.n,u,C.d,C.e,0,C.i),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new B.dr7(s,t),u,u,u,u,u,u,u),C.h,C.y,0,u,u,new A.bd(p,C.bn),u,u,C.S)},
$S:70}
B.dr7.prototype={
$0(){this.a.J9(this.b)
return null},
$S:0}
B.ddi.prototype={
$0(){return this.a.f=!0},
$S:0}
B.ddj.prototype={
$0(){return this.a.f=!1},
$S:0}
B.cW6.prototype={
$0(){var x=this.a
if(x.c!=null)x.lE(!0)},
$S:0}
B.cW8.prototype={
$0(){var x=this.a
x.x=!0
x.z=null},
$S:0}
B.cW9.prototype={
$0(){var x,w,v,u,t=this.a
t.w=this.b
for(w=J.aj(this.c);w.t();){x=w.gC(w)
v=x.a
u=t.r
if(v===(u===$?t.r=t.a.c:u).a)t.r=x}t.x=!1
t.z=null},
$S:0}
B.cWa.prototype={
$2(d,e){},
$S:21}
B.cWb.prototype={
$0(){var x=this.a
x.x=!1
x.z="N\xe3o foi poss\xedvel carregar a conversa."},
$S:0}
B.cWe.prototype={
$1(d){var x=this.a.f,w=x.f
if(w.length===0)return
w=C.c.gd3(w).Q
w.toString
x.eI(w,C.d9,C.hm)},
$S:5}
B.cWc.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cWd.prototype={
$0(){return this.a.y=!1},
$S:0}
B.cW7.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cWg.prototype={
$1(d){this.a.No(d)
return null},
$S:3}
B.cWf.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=A.a([],y.X)
for(x=y.N,w=this.a,v=y.p,u=0;u<5;++u){t=D.coU[u]
s=A.a([],v)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(D.bwv)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(C.O)
s.push(A.d(B.dMU(t),q,q,q,q,q,q,q,q,q))
p.push(N.bvX(new A.aV(C.F,C.d,C.e,C.j,q,C.i,q,0,s,q),t,x))}return p},
$S:z+11}
B.cWh.prototype={
$1(d){this.a.No(this.b)
return null},
$S:6}
B.cWi.prototype={
$0(){this.a.D5()
return null},
$S:0}
B.cWj.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=J.w(p.w,e),n=p.a.d,m=o.c,l=n?m==="admin":m==="usuario"
if(m==="admin")x="Equipe Estudos Jur\xeddicos"
else x=n?p.giK().e:"Voc\xea"
p=l?C.aD:C.a8
n=A.ac(d,C.T,y.l).w
m=l?C.o:C.y
w=A.ah(l?C.o:C.a0,1)
v=l?16:4
u=l?4:16
t=A.d(x,q,q,q,q,q,A.ae(q,q,l?C.b6:C.a4,q,q,q,q,q,"Barlow",q,q,12,q,q,C.p,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
s=A7.jo(o.d,q,q,D.e05,q)
r=B.dUg(o.e)
return new A.bW(p,q,q,A.r(q,A.x(A.a([t,C.cx,s,C.aa,A.d(r,q,q,q,q,q,A.ae(q,q,l?C.b6:C.a4,q,q,q,q,q,"Barlow",q,q,11,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],y.p),C.n,q,C.d,C.e,0,C.i),C.h,q,new A.aC(0,n.a.a*0.82,0,1/0),new A.u(m,q,w,new A.ay(C.eJ,C.eJ,new A.ap(v,v),new A.ap(u,u)),q,q,C.k),q,q,q,C.bk,D.b2L,q,q,q),q)},
$S:367};(function installTearOffs(){var x=a._instance_0u,w=a.installInstanceTearOff,v=a._instance_1u
var u
x(u=B.ana.prototype,"gacS","acT",3)
w(u,"gbOy",0,0,null,["$1$silencioso","$0"],["lE","D5"],5,0,0)
x(u,"gbCE","Im",2)
x(B.amM.prototype,"gak4","tk",2)
x(u=B.aml.prototype,"gacS","acT",3)
x(u,"gak4","tk",2)
v(u=B.akx.prototype,"gcA","c8",1)
v(u,"gc9","c6",1)
v(u,"gcE","c7",1)
v(u,"gcs","cc",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bY,[B.dNS,B.dJ7,B.bKj,B.bKk,B.bKm,B.bKn,B.bKo,B.bKp,B.dqX,B.dqY,B.dqZ,B.dr1,B.dr2,B.dr3,B.dr4,B.dr6,B.dr0,B.dqS,B.drb,B.dre,B.drf,B.cWe,B.cWg,B.cWf,B.cWh])
x(A.Q,[B.mW,B.Xu,B.ada])
x(A.ck,[B.bKl,B.bYi,B.dqT,B.dqU,B.dqV,B.dqW,B.drc,B.dr9,B.drd,B.dra,B.dr8,B.drg,B.dr7,B.ddi,B.ddj,B.cW6,B.cW8,B.cW9,B.cWb,B.cWc,B.cWd,B.cW7,B.cWi])
x(A.a_,[B.a0o,B.alh,B.aGV,B.Gm,B.asz])
x(A.cK,[B.bWo,B.dr5,B.dr_,B.dri,B.drh,B.cWa,B.cWj])
x(A.X,[B.BS,B.TC,B.BF])
x(A.a7,[B.ana,B.amM,B.aml])
w(B.aMB,A.cP)
w(B.akx,A.wl)
w(B.bWu,A.UX)})()
A.bF(b.typeUniverse,JSON.parse('{"TC":{"X":[],"m":[]},"BF":{"X":[],"m":[]},"a0o":{"a_":[],"m":[]},"alh":{"a_":[],"m":[]},"aGV":{"a_":[],"m":[]},"Gm":{"a_":[],"m":[]},"BS":{"X":[],"m":[]},"ana":{"a7":["BS"]},"amM":{"a7":["TC"]},"aml":{"a7":["BF"]},"asz":{"a_":[],"m":[]},"aMB":{"cP":[],"c_":[],"m":[]},"akx":{"av":[],"cR":["av"],"aw":[],"c6":[]},"eme":{"hi":[],"cN":[],"cO":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{_:x("eme"),k:x("aC"),w:x("mW"),G:x("q<mW>"),R:x("q<Xu>"),X:x("q<rY<c>>"),s:x("q<c>"),p:x("q<m>"),a:x("L<mW>"),K:x("L<Xu>"),f:x("V<@,@>"),l:x("d5"),t:x("Xu"),N:x("c"),O:x("z<c>"),q:x("fl"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.K8=new A.as(C.o,2,C.D,-1)
D.b2w=new A.O(12,10,12,12)
D.b2L=new A.O(14,10,14,9)
D.b3S=new A.O(16,8,16,96)
D.bqO=new A.a4(C.cN,null,C.a4,null,null,null)
D.br_=new A.a4(V.yG,null,null,null,null,null)
D.bsh=new A.a4(C.E7,null,C.a5,null,null,null)
D.buv=new A.a4(A2.Oc,null,null,null,null,null)
D.bwi=new A.a4(R.v3,52,C.o,null,null,null)
D.bwv=new A.a4(A5.dp,18,null,null,null,null)
D.dyW=new A.Y("abertos","Em aberto")
D.dwt=new A.Y("aberto","Aberto")
D.dxA=new A.Y("em_atendimento","Em atendimento")
D.dxg=new A.Y("aguardando_usuario","Aguardando pessoa")
D.dyL=new A.Y("resolvido","Resolvido")
D.cez=x([D.dyW,D.dwt,D.dxA,D.dxg,D.dyL,A4.rP],A.K("q<+(c,c)>"))
D.coU=x(["aberto","em_atendimento","aguardando_usuario","resolvido","fechado"],y.s)
D.ctm=x([],y.G)
D.ctn=x([],y.R)
D.cyk=x(["id,avatar_url,plano,is_premium,celular,whatsapp","id,avatar_url,plano,is_premium,whatsapp","id,avatar_url,plano,is_premium","id,avatar_url,plano","id,avatar_url"],y.s)
D.cHV=x(["aberto","em_atendimento","aguardando_usuario","resolvido"],y.s)
D.d89={resolvido:0,fechado:1}
D.wc=new A.c5(D.d89,2,A.K("c5<c>"))
D.ec1=new A.E("Erro ao enviar mensagem. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dP2=new A.eg(D.ec1,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.ei0=new A.E("Erro ao abrir chamado. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dP6=new A.eg(D.ei0,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.eal=new A.E("Preencha todos os campos",null,null,null,null,null,null,null,null,null,null)
D.dPH=new A.eg(D.eal,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.edF=new A.E("Erro ao mudar o status.",null,null,null,null,null,null,null,null,null,null)
D.dPQ=new A.eg(D.edF,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)
D.Au=new A.t(!0,C.a4,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXN=new A.t(!0,C.a5,null,"Barlow",null,null,18,C.an,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.IA=new A.t(!0,C.a5,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e05=new A.t(!0,C.a5,null,"Barlow",null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0g=new A.t(!0,C.a5,null,"Barlow",null,null,16.5,C.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0L=new A.t(!0,C.a5,null,"Barlow",null,null,20,C.an,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awo=new A.t(!0,C.a4,null,"Barlow",null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3e=new A.t(!0,C.a5,null,"Barlow",null,null,12.5,C.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4N=new A.t(!0,C.a5,null,"Barlow",null,null,15,C.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8X=new A.E("Novo chamado",null,null,null,null,null,null,null,null,null,null)
D.e_T=new A.t(!0,C.a4,null,"Barlow",null,null,12,C.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaR=new A.E("Triagem interna",null,D.e_T,null,null,null,null,null,null,null,null)
D.ecs=new A.E("Mensagem",null,K.AB,null,null,null,null,null,null,null,null)
D.e6K=new A.t(!0,C.a4,null,"Barlow",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eei=new A.E("Voc\xea recebe um e-mail confirmando o chamado e outro quando a equipe responder.",null,D.e6K,C.I,null,null,null,null,null,null,null)
D.efU=new A.E("Assunto",null,K.AB,null,null,null,null,null,null,null,null)
D.eii=new A.E("Abrir chamado",null,null,null,null,null,null,null,null,null,null)
D.f6x=new A.z("suporte-busca",y.O)
D.f8C=new A.z("suporte-campo-mensagem",y.O)
D.fd0=new A.z("suporte-enviar-mensagem",y.O)
D.fd1=new A.z("suporte-novo-chamado",y.O)
D.fgT=new B.a0o("Novo chamado","A equipe responde nesta conversa",null,null,null)})()};
(a=>{a["4WO0iJvNjl2b3/esYi/9/ABx01o="]=a.current})($__dart_deferred_initializers__);