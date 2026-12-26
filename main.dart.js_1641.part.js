((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,S,T,H,U,I,V,F,W,X,K,G,L,M,Y,N,O,Z,P,E,A_,B={
e4y(d,e,f,g,h){return new B.azT(g,d,h,f,e,null)},
azT:function azT(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.x=h
_.a=i},
m5(d){var x=d==null?null:C.b.q(J.a0(d))
return x==null?"":x},
e8T(d){var x
if(typeof d=="number")x=C.k.aa(d)
else{x=A.bb(B.m5(d),null)
if(x==null)x=0}return x},
dNH(d){var x=A.ej(B.m5(d))
return x==null?null:x.hS()},
e0S(d){var x="Aberto"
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
f0Y(d){var x
switch(d){case"resolvido":x=C.bx
break
case"fechado":x=C.a6
break
case"aguardando_usuario":x=C.ar
break
case"em_atendimento":x=C.cq
break
default:x=C.o
break}return x},
dR7(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<24;++x){w="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7\xf1"[x]
v="aaaaaeeeeiiiiooooouuuucn"[x]
u=A.a5(u,w,v)}return u},
ebu(d,e){var x=new B.e1R(B.dR7(d+" "+e)),w=y.s
if(x.$1(A.a(["pagamento","pix","cartao","assinatura","premium","plano","cobranca","reembolso","estorno"],w)))return"Pagamento e plano"
if(x.$1(A.a(["login","senha","entrar","acesso","conta","google","cadastro"],w)))return"Login e conta"
if(x.$1(A.a(["erro","nao abre","nao carrega","travou","bug","falha","quebrou"],w)))return"Erro no aplicativo"
if(x.$1(A.a(["audio","video","aula","lei","artigo","questao","flashcard","conteudo","livro"],w)))return"Conte\xfado"
if(x.$1(A.a(["sugestao","ideia","melhoria"],w)))return"Sugest\xe3o"
return"Outro assunto"},
e0k(d){var x,w,v,u,t,s=36e8
if(D.wg.k(0,d.r))return"Baixa"
x=B.dR7(d.f+" "+d.x)
w=C.c.aN(A.a(["urgente","pagamento","pix","nao consigo entrar","sem acesso","cobranca"],y.s),C.b.gdZ(x))
v=d.w
if(v==null)v=d.Q
if(v==null)u=C.Z
else{t=Date.now()
u=new A.aN(t,0,!1).cR(v)}if(w||d.z>=3||C.m.ai(u.a,s)>=48)return"Alta"
if(d.z>0||C.m.ai(u.a,s)>=12)return"M\xe9dia"
return"Normal"},
ebv(d){var x,w,v
if(d==null)return"sem data registrada"
x=Date.now()
x=new A.aN(x,0,!1).cR(d).a
if(x<0||C.m.ai(x,6e7)<1)return"agora mesmo"
w=C.m.ai(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=C.m.ai(x,36e8)
if(w<24)return"h\xe1 "+w+" h"
x=C.m.ai(x,864e8)
if(x<30)return x===1?"h\xe1 1 dia":"h\xe1 "+x+" dias"
v=C.m.ai(x,30)
return v===1?"h\xe1 1 m\xeas":"h\xe1 "+v+" meses"},
f3u(d,e){var x,w,v,u=C.b.q(d)
u=u.length!==0?u:C.b.q(e)
x=C.b.dv(u,A.U("[\\s@._-]+",!0,!1,!1,!1))
w=A.a2(x).i("V<1>")
v=A.I(new A.V(x,new B.dY0(),w),w.i("L.E"))
x=v.length
if(x===0)return"?"
if(x===1)return C.b.a_(C.c.gN(v),0,1).toUpperCase()
return(C.b.a_(C.c.gN(v),0,1)+C.b.a_(C.c.gam(v),0,1)).toUpperCase()},
e3S(d){var x,w,v,u,t,s,r="created_at",q="foto_url",p="telefone",o=J.S(d),n=B.m5(o.h(d,"id")),m=B.e8T(o.h(d,"numero")),l=B.m5(o.h(d,"user_id")),k=B.m5(o.h(d,"email")),j=B.m5(o.h(d,"nome")),i=B.m5(o.h(d,"assunto")),h=B.m5(o.h(d,"status")).length===0?"aberto":B.m5(o.h(d,"status")),g=B.dNH(o.h(d,"ultima_mensagem_em"))
if(g==null)g=B.dNH(o.h(d,r))
x=B.m5(o.h(d,"ultima_mensagem_resumo"))
w=B.e8T(o.h(d,"nao_lidas_usuario"))
v=B.e8T(o.h(d,"nao_lidas_admin"))
u=B.dNH(o.h(d,r))
t=B.m5(o.h(d,q)).length!==0?B.m5(o.h(d,q)):B.m5(o.h(d,"avatar_url"))
if(B.m5(o.h(d,p)).length!==0)s=B.m5(o.h(d,p))
else s=B.m5(o.h(d,"celular")).length!==0?B.m5(o.h(d,"celular")):B.m5(o.h(d,"whatsapp"))
return new B.no(n,m,l,k,j,i,h,g,x,w,v,u,t,s,B.m5(o.h(d,"plano")))},
ehI(d){var x=J.S(d)
B.m5(x.h(d,"id"))
B.m5(x.h(d,"chamado_id"))
return new B.YN(B.m5(x.h(d,"autor_tipo")),B.m5(x.h(d,"mensagem")),B.dNH(x.h(d,"created_at")))},
e8t(d){var x,w
if(d==null)return""
x=new A.aN(Date.now(),0,!1)
w=C.b.aP(C.m.p(A.jp(d)),2,"0")+":"+C.b.aP(C.m.p(A.kP(d)),2,"0")
if(A.cW(d)===A.cW(x)&&A.cO(d)===A.cO(x)&&A.dk(d)===A.dk(x))return"Hoje, "+w
return C.b.aP(C.m.p(A.dk(d)),2,"0")+"/"+C.b.aP(C.m.p(A.cO(d)),2,"0")+"/"+A.cW(d)+", "+w},
eoG(d){var x
switch(d){case"Alta":x=C.o
break
case"M\xe9dia":x=C.ar
break
default:x=C.a6
break}return x},
e6I(d,e){return new B.CB(d,e,null)},
e1R:function e1R(d){this.a=d},
dY0:function dY0(){},
no:function no(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
YN:function YN(d,e,f){this.c=d
this.d=e
this.e=f},
afO:function afO(){this.a=null},
bSx:function bSx(){},
bSy:function bSy(){},
bSz:function bSz(d){this.a=d},
bSA:function bSA(d){this.a=d},
bSB:function bSB(d){this.a=d},
bSC:function bSC(d){this.a=d},
bSD:function bSD(d){this.a=d},
a1T:function a1T(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
c5E:function c5E(d,e){this.a=d
this.b=e},
aoq:function aoq(d,e){this.c=d
this.a=e},
aMr:function aMr(d,e){this.c=d
this.a=e},
c3i:function c3i(){},
Hg:function Hg(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
CB:function CB(d,e,f){this.c=d
this.e=e
this.a=f},
aqo:function aqo(d,e){var _=this
_.d=$
_.e=d
_.f=!0
_.r=null
_.w="abertos"
_.x=e
_.y=""
_.c=_.a=_.z=null},
dEH:function dEH(d){this.a=d},
dEI:function dEI(d){this.a=d},
dEJ:function dEJ(d,e){this.a=d
this.b=e},
dEK:function dEK(d){this.a=d},
dEL:function dEL(){},
dEM:function dEM(){},
dEN:function dEN(d){this.a=d},
dEQ:function dEQ(){},
dER:function dER(){},
dES:function dES(d){this.a=d},
dET:function dET(d){this.a=d},
dEV:function dEV(){},
dEU:function dEU(d){this.a=d},
dEO:function dEO(d){this.a=d},
dEP:function dEP(d){this.a=d},
dEG:function dEG(d,e){this.a=d
this.b=e},
dF_:function dF_(){},
dF0:function dF0(d){this.a=d},
dF2:function dF2(d){this.a=d},
dEY:function dEY(d,e){this.a=d
this.b=e},
dF1:function dF1(d){this.a=d},
dEZ:function dEZ(d){this.a=d},
dF3:function dF3(d,e){this.a=d
this.b=e},
dEX:function dEX(d,e){this.a=d
this.b=e},
dF4:function dF4(d){this.a=d},
dF6:function dF6(){},
dF5:function dF5(d,e){this.a=d
this.b=e},
dEW:function dEW(d,e){this.a=d
this.b=e},
US:function US(d,e){this.c=d
this.a=e},
aq_:function aq_(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=null},
dqA:function dqA(d){this.a=d},
dqB:function dqB(d){this.a=d},
dqC:function dqC(d){this.a=d},
Cq:function Cq(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apy:function apy(d,e,f){var _=this
_.d=$
_.e=d
_.f=e
_.r=$
_.w=f
_.x=!0
_.y=!1
_.c=_.a=_.Q=_.z=null},
d86:function d86(d){this.a=d},
d88:function d88(d){this.a=d},
d89:function d89(d,e,f){this.a=d
this.b=e
this.c=f},
d8a:function d8a(){},
d8b:function d8b(d){this.a=d},
d8e:function d8e(d){this.a=d},
d8c:function d8c(d){this.a=d},
d8d:function d8d(d){this.a=d},
d87:function d87(d,e){this.a=d
this.b=e},
d8g:function d8g(d){this.a=d},
d8f:function d8f(d){this.a=d},
d8h:function d8h(d,e){this.a=d
this.b=e},
d8i:function d8i(d){this.a=d},
d8j:function d8j(d){this.a=d},
a7Y:function a7Y(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aO4:function aO4(d,e,f,g){var _=this
_.e=_.d=$
_.b4$=d
_.b2$=e
_.bS$=f
_.b6$=g
_.c=_.a=null},
aVE:function aVE(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
as7:function as7(){}},D,Q,A0,A1,A2,A3,A4,A5,A6,R,A7,A8,A9,Aa,Ab,Ac
J=c[1]
A=c[0]
C=c[2]
S=c[303]
T=c[1116]
H=c[1022]
U=c[238]
I=c[252]
V=c[513]
F=c[684]
W=c[200]
X=c[289]
K=c[996]
G=c[1099]
L=c[190]
M=c[1052]
Y=c[286]
N=c[204]
O=c[199]
Z=c[323]
P=c[164]
E=c[701]
A_=c[611]
B=a.updateHolder(c[14],B)
D=c[1114]
Q=c[367]
A0=c[306]
A1=c[590]
A2=c[301]
A3=c[288]
A4=c[309]
A5=c[308]
A6=c[307]
R=c[302]
A7=c[662]
A8=c[642]
A9=c[327]
Aa=c[1115]
Ab=c[572]
Ac=c[375]
B.azT.prototype={
A(d){var x=this
return new B.a7Y(x.c,x.d,x.e,x.f,"Tentar de novo","Reconectando",x.x,220,null)},
gaq(){return this.e}}
B.no.prototype={}
B.YN.prototype={}
B.afO.prototype={
gDQ(){var x,w=$.b5().b
w===$&&A.e()
w=w.gaO().e.a
x=w==null?null:w.r
if(x==null)throw A.y(A.aX("Entre na sua conta para falar com o suporte."))
return x.a},
Ss(d){return this.bN1(d)},
bN1(d){var x=0,w=A.m(y.H),v=1,u=[],t,s,r,q,p,o
var $async$Ss=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
r=$.b5().b
r===$&&A.e()
r=r.ax
r===$&&A.e()
q=y.N
x=6
return A.b(r.rn("suporte-email",A.a6(["chamado_id",d],q,q)),$async$Ss)
case 6:v=1
x=5
break
case 3:v=2
o=u.pop()
t=A.a3(o)
s=A.al(o)
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$Ss,w)},
An(d){return this.cag(d)},
cag(c1){var x=0,w=A.m(y.a),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$An=A.i(function(c2,c3){if(c2===1){t.push(c3)
x=u}for(;;)switch(x){case 0:s.gDQ()
j=$.b5().b
j===$&&A.e()
i=j.a3("suporte_chamados").aB(0,"id,numero,user_id,email,nome,assunto,status,ultima_mensagem_em,ultima_mensagem_resumo,nao_lidas_usuario,nao_lidas_admin,created_at")
x=3
return A.b((!c1?i.ab("user_id",s.gDQ()):i).cl(0,"ultima_mensagem_em",!1).bH(200),$async$An)
case 3:h=c3
j=y.G
g=A.a([],j)
for(f=y.f,e=J.fx(h,f),d=J.ag(e.a),e=e.$ti,a0=new A.he(d,e.i("he<1>")),e=e.c;a0.t();)g.push(B.e3S(e.a(d.gC(d))))
r=g
if(!c1||J.aq(r)===0){v=r
x=1
break}g=r
g=new A.ab(g,new B.bSx(),A.a2(g).i("ab<1,c>")).bK(0,new B.bSy())
g=A.cw(g,g.$ti.i("L.E"))
a1=A.I(g,A.N(g).c)
q=a1
if(J.aq(q)===0){v=r
x=1
break}g=y.N,a2=0
case 4:if(!(a2<5)){x=6
break}p=D.cGh[a2]
u=8
e=$.b5().b
e===$&&A.e()
e=e.a3("profiles").aB(0,p)
d=e.f6(e.f9("id","in.("+e.ph(q)+")"))
x=11
return A.b(new A.lu(d.a,d.b,A.hp("supabase.postgrest"),e.$ti),$async$An)
case 11:o=c3
n=A.K(g,f)
for(e=J.fx(o,f),d=J.ag(e.a),e=e.$ti,a0=new A.he(d,e.i("he<1>")),e=e.c;a0.t();){m=e.a(d.gC(d))
a3=J.w(m,"id")
a3=a3==null?null:C.b.q(J.a0(a3))
if(a3==null)a3=""
J.rZ(n,a3,new B.bSz(m))}l=A.a([],j)
for(e=r,d=e.length,a4=0;a4<e.length;e.length===d||(0,A.J)(e),++a4){k=e[a4]
a0=k
a3=J.w(n,k.c)
a3=a3==null?null:J.w(a3,"avatar_url")
a3=a3==null?null:C.b.q(J.a0(a3))
if(a3==null)a3=""
a5=J.w(n,k.c)
a5=a5==null?null:J.w(a5,"celular")
a5=a5==null?null:C.b.q(J.a0(a5))
if((a5==null?"":a5).length!==0){a5=J.w(n,k.c)
a5=a5==null?null:J.w(a5,"celular")
a5=a5==null?null:C.b.q(J.a0(a5))
if(a5==null)a5=""}else{a5=J.w(n,k.c)
a5=a5==null?null:J.w(a5,"whatsapp")
a5=a5==null?null:C.b.q(J.a0(a5))
if(a5==null)a5=""}a6=J.w(n,k.c)
a6=a6==null?null:J.w(a6,"plano")
a6=a6==null?null:C.b.q(J.a0(a6))
if((a6==null?"":a6).length!==0){a6=J.w(n,k.c)
a6=a6==null?null:J.w(a6,"plano")
a6=a6==null?null:C.b.q(J.a0(a6))
if(a6==null)a6=""}else{a6=J.w(n,k.c)
a6=J.D(a6==null?null:J.w(a6,"is_premium"),!0)?"Premium":""}a7=a0.a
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
J.bf(l,new B.no(a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,a3,a5,a0))}e=l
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
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$An,w)},
aas(d){return this.cb8(d)},
cb8(d){var x=0,w=A.m(y.K),v,u=this,t,s,r,q,p
var $async$aas=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u.gDQ()
t=$.b5().b
t===$&&A.e()
x=3
return A.b(t.a3("suporte_mensagens").aB(0,"id,chamado_id,autor_tipo,mensagem,created_at").ab("chamado_id",d).cl(0,"created_at",!0).bH(500),$async$aas)
case 3:s=f
t=A.a([],y.R)
for(r=J.fx(s,y.f),q=J.ag(r.a),r=r.$ti,p=new A.he(q,r.i("he<1>")),r=r.c;p.t();)t.push(B.ehI(r.a(q.gC(q))))
v=t
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$aas,w)},
a6t(d,e){return this.bZg(d,e)},
bZg(d,e){var x=0,w=A.m(y.w),v,u=this,t,s,r,q,p,o
var $async$a6t=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:u.gDQ()
t=$.b5().b
t===$&&A.e()
s=y.z
q=B
p=A
o=y.f
x=3
return A.b(t.h7("suporte_abrir_chamado_estudos",A.a6(["p_assunto",d,"p_mensagem",e],y.N,s),s),$async$a6t)
case 3:r=q.e3S(p.bX(o.a(g),s,s))
u.Ss(r.a)
v=r
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a6t,w)},
a8F(d,e){return this.c69(d,e)},
c69(d,e){var x=0,w=A.m(y.t),v,u=this,t,s,r,q,p,o,n,m,l
var $async$a8F=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:u.gDQ()
t=$.b5().b
t===$&&A.e()
s=y.z
r=y.f
p=B
o=A
n=r
m=A
l=r
x=3
return A.b(t.h7("suporte_enviar_mensagem_estudos",A.a6(["p_chamado_id",d,"p_mensagem",e],y.N,s),s),$async$a8F)
case 3:q=p.ehI(o.bX(n.a(m.bX(l.a(g),s,s).h(0,"mensagem")),s,s))
u.Ss(d)
v=q
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a8F,w)},
aan(d){return this.caU(d)},
caU(d){var x=0,w=A.m(y.H),v=this,u,t
var $async$aan=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:v.gDQ()
u=$.b5().b
u===$&&A.e()
t=y.z
x=2
return A.b(u.h7("suporte_marcar_lido_estudos",A.a6(["p_chamado_id",d],y.N,t),t),$async$aan)
case 2:return A.k(null,w)}})
return A.l($async$aan,w)},
a6M(d,e){return this.c_0(d,e)},
c_0(d,e){var x=0,w=A.m(y.w),v,u=this,t,s,r,q,p
var $async$a6M=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:u.gDQ()
t=$.b5().b
t===$&&A.e()
s=y.z
r=B
q=A
p=y.f
x=3
return A.b(t.h7("suporte_alterar_status_estudos",A.a6(["p_chamado_id",d,"p_status",e],y.N,s),s),$async$a6M)
case 3:v=r.e3S(q.bX(p.a(g),s,s))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a6M,w)},
cd5(d){var x,w,v,u,t
this.abb()
try{v=$.b5().b
v===$&&A.e()
u=Date.now()
v=v.ch
v===$&&A.e()
this.a=v.Ut(0,"suporte-chamados-"+1000*u,C.xi).Fx(new B.bSA(d),C.o5,"public","suporte_chamados").Fx(new B.bSB(d),C.as0,"public","suporte_mensagens").Za(0)}catch(t){x=A.a3(t)
w=A.al(t)}},
cd6(d,e){var x,w,v,u,t
this.abb()
try{v=$.b5().b
v===$&&A.e()
u=Date.now()
v=v.ch
v===$&&A.e()
this.a=v.Ut(0,"suporte-conversa-"+d+"-"+1000*u,C.xi).aaV(new B.bSC(e),C.o5,new L.ZJ(M.HB,"chamado_id",d),"public","suporte_mensagens").aaV(new B.bSD(e),C.as1,new L.ZJ(M.HB,"id",d),"public","suporte_chamados").Za(0)}catch(t){x=A.a3(t)
w=A.al(t)}},
abb(){var x,w,v,u,t=this.a
this.a=null
if(t==null)return
try{v=$.b5().b
v===$&&A.e()
v=v.ch
v===$&&A.e()
v.xi(t)}catch(u){x=A.a3(u)
w=A.al(u)}}}
B.a1T.prototype={
A(d){var x=this,w=null,v=A.ad(d,C.bw,y.l).w,u=y.p,t=A.a([A.d(x.c,w,1,C.x,w,w,D.e9Z,w,w,w)],u)
t.push(A.d(x.d,w,1,C.x,w,w,G.AS,w,w,w))
u=A.a([new A.dV(new B.c5E(x,d),"Voltar",w),C.U,A.a1(A.x(t,C.n,w,C.d,C.e,0,C.j),1)],u)
t=x.f
if(t!=null)u.push(t)
return A.v(w,A.F(u,C.i,w,C.d,C.e,0,w),C.h,w,w,A9.lb,w,w,w,w,new A.P(16,v.r.b+8,16,12),w,w,w)},
gaq(){return this.c}}
B.aoq.prototype={
A(d){var x,w=null,v=this.c,u=B.f0Y(v),t=u.j(0.16),s=A.ai(u.j(0.55),1),r=A.r(999)
A:{if("em_atendimento"===v||"resolvido"===v){x=E.asv
break A}if("aguardando_usuario"===v){x=E.dAz
break A}if("fechado"===v){x=E.dAA
break A}x=E.asw
break A}return A.v(w,A.F(A.a([new P.ZA(x,9,w),C.b_,A.d(B.e0S(v),w,w,w,w,w,A.ae(w,w,u,w,w,w,w,w,"Barlow",w,w,12,w,w,C.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],y.p),C.i,w,C.d,C.F,0,w),C.h,w,w,new A.t(t,w,s,r,w,w,C.l),w,w,w,w,C.NF,w,w,w)}}
B.aMr.prototype={
A(d){var x,w,v=null,u=this.c,t=u.as
t=C.b.S(t,"http")?t:""
x=t.length===0
w=x?v:new A.pe(t,1,v,C.cm)
x=x?v:new B.c3i()
return P.egs(2.5,A3.Ir(C.b4,A.d(B.f3u(u.e,u.d),v,v,v,v,v,A.ae(v,v,C.a5,v,v,v,v,v,"Barlow",v,v,17.28,v,v,C.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),w,v,x,24),2,v,48)}}
B.Hg.prototype={
A(d){var x=null,w=this.d,v=w.j(0.14),u=A.ai(w.j(0.5),1),t=A.r(999),s=y.p,r=A.a([],s)
C.c.v(r,A.a([A.am(this.e,w,x,x,x,13),C.bC],s))
r.push(A.d(this.c,x,x,x,x,x,A.ae(x,x,w,x,x,x,x,x,"Barlow",x,x,11.5,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.v(x,A.F(r,C.i,x,C.d,C.F,0,x),C.h,x,x,new A.t(v,x,u,t,x,x,C.l),x,x,x,x,C.nL,x,x,x)}}
B.CB.prototype={
J(){return new B.aqo(D.cBc,new A.cq(C.aX,$.aA()))}}
B.aqo.prototype={
gqW(){var x=this.d
if(x===$){this.a.toString
x=this.d=new B.afO()}return x},
a1(){var x=this
x.a7()
x.DF()
x.gqW().cd5(x.gaeS())},
m(){var x=this,w=x.z
if(w!=null)w.V(0)
w=x.x
w.a4$=$.aA()
w.Y$=0
x.gqW().abb()
x.Z()},
aeT(){var x=this.z
if(x!=null)x.V(0)
this.z=A.cD(C.hT,new B.dEH(this))},
lW(d){return this.blX(d)},
DF(){return this.lW(!1)},
blX(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$lW=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.dEI(s))
u=4
x=7
return A.b(s.gqW().An(s.a.c),$async$lW)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.dEJ(s,r))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.a3(n)
p=A.al(n)
if(s.c==null){x=1
break}s.l(new B.dEK(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$lW,w)},
bp5(d){var x=this.e
switch(d){case"abertos":x=J.bM(x,new B.dEL()).gD(0)
break
case"resolvido":x=J.bM(x,new B.dEM()).gD(0)
break
case"todos":x=J.aq(x)
break
default:x=J.bM(x,new B.dEN(d)).gD(0)
break}return x},
gbUi(){var x,w,v=this,u=v.w,t=v.e
switch(u){case"abertos":u=J.bM(t,new B.dEQ())
u=A.I(u,u.$ti.i("L.E"))
break
case"resolvido":u=J.bM(t,new B.dER())
u=A.I(u,u.$ti.i("L.E"))
break
case"todos":u=A.I(t,y.w)
break
default:u=J.bM(t,new B.dES(v))
u=A.I(u,u.$ti.i("L.E"))
break}x=B.dR7(C.b.q(v.y))
if(x.length!==0){t=A.a2(u).i("V<1>")
w=A.I(new A.V(u,new B.dET(x),t),t.i("L.E"))}else w=u
if(v.a.c)C.c.bh(w,new B.dEU(new B.dEV()))
return w},
gbUh(){return J.kI(this.e,0,new B.dEO(this))},
J_(){var x=0,w=A.m(y.H),v,u=this,t,s
var $async$J_=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.af(s,!1).al(A.bn(new B.dEP(u),null,y.w)),$async$J_)
case 3:t=e
if(t==null||u.c==null){x=1
break}x=4
return A.b(u.lW(!0),$async$J_)
case 4:if(u.c==null){x=1
break}x=5
return A.b(u.JT(t),$async$J_)
case 5:case 1:return A.k(v,w)}})
return A.l($async$J_,w)},
JT(d){return this.bdf(d)},
bdf(d){var x=0,w=A.m(y.H),v=this,u
var $async$JT=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.af(u,!1).al(A.bn(new B.dEG(v,d),null,y.H)),$async$JT)
case 2:x=v.c!=null?3:4
break
case 3:x=5
return A.b(v.lW(!0),$async$JT)
case 5:case 4:return A.k(null,w)}})
return A.l($async$JT,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.gbUi(),i=l.a.c,h=i?k:new A.IU(D.byx,k,C.f,C.o,l.gbHS(),!0,C.Bm,D.eij,D.fmR),g=i?"Suporte":"Fale com o Suporte"
i=i?""+J.bM(l.e,new B.dF_()).gD(0)+" abertos, "+l.gbUh()+" n\xe3o lidas":"Chamados e conversa com a equipe"
x=l.a
w=x.e
v=A.bd(k,k,k,k,Q.a4U,k,k,new B.dF0(l),k,k,k,"Atualizar",k)
x=x.c?"Buscar nome, e-mail, telefone, assunto ou n\xfamero":"Buscar nos meus chamados"
u=l.y.length===0?k:A.bd(k,k,k,k,D.buV,k,k,new B.dF1(l),k,k,k,"Limpar busca",k)
u=A.d5(k,C.u,!1,k,!0,C.t,k,A.d7(),l.x,k,k,k,k,k,2,A.en(k,new A.cb(4,A.r(14),C.bk),k,k,k,k,k,k,!0,new A.cb(4,A.r(14),C.bk),k,k,k,k,k,C.y,!0,k,k,k,k,new A.cb(4,A.r(14),D.KA),k,k,k,k,k,k,k,k,D.IR,x,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,Ac.vf,k,k,k,k,k,k,u,k,k,k,k,k,k),C.E,!0,k,k,!0,k,!1,k,C.aT,k,k,k,D.fgh,k,k,k,k,k,1,k,k,!1,"\u2022",k,new B.dF2(l),k,k,k,!1,k,k,!1,k,!0,k,C.ao,k,k,k,k,k,k,k,k,k,k,k,D.J3,!0,C.ag,k,C.b0,k,k,k,k)
x=y.p
t=A.a([],x)
for(s=y.O,r=0;r<6;++r){q=D.cm1[r]
p=q.a
o=A.d(q.b+" ("+l.bp5(p)+")",k,k,k,k,k,k,k,k,k)
n=l.w===p
m=n?C.f:C.a5
C.c.v(t,A.a([R.kk(C.y,new A.z("suporte-triagem-"+p,s),o,k,new A.u(!0,m,k,"Barlow",k,k,k,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.dF3(l,q),k,n,C.o,k,k,C.bk),C.N],x))}t=A.bu(!0,k,t,k,k,C.lo,k,k,C.a9,!1)
if(l.f)s=C.hr
else{s=l.r
if(s!=null)s=A.aP(new A.B(C.c7,B.e4y(new B.dF4(l),C.o,"Confira a conex\xe3o e tente de novo.",!1,s),k),k,k,k)
else{s=j.length
if(s===0){s=l.a.c
p=s?"Nenhum chamado aqui.":"Nenhum chamado ainda."
p=A.aP(new A.B(C.lq,W.bkO(C.o,s?"Quando algu\xe9m pedir ajuda, o chamado aparece aqui na hora.":"Toque em Novo chamado, conte o problema e acompanhe a conversa aqui.",120,p),k),k,k,k)
s=p}else s=U.aGg(A0.h2(!0,k,k,new B.dF5(l,j),s,k,D.b7u,k,k,C.B,new B.dF6(),!1),k,l.gbUg())}}return A.bD(k,C.L,A.x(A.a([new B.a1T(g,i,w,v,k),new A.B(Q.DN,u,k),new A.a9(k,52,t,k),A.a1(s,1)],x),C.i,k,C.d,C.e,0,C.j),k,h,k)}}
B.US.prototype={
J(){var x=$.aA()
return new B.aq_(new A.cq(C.aX,x),new A.cq(C.aX,x))}}
B.aq_.prototype={
m(){var x=this.d,w=$.aA()
x.a4$=w
x.Y$=0
x=this.e
x.a4$=w
x.Y$=0
this.Z()},
aBY(d){var x=null
return A.en(x,new A.cb(4,A.r(12),C.bk),x,x,x,x,"",x,!0,new A.cb(4,A.r(12),C.bk),x,x,x,x,x,C.y,!0,x,x,x,x,new A.cb(4,A.r(12),D.KA),x,x,x,x,x,x,x,x,D.IR,d,x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)},
tL(){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$tL=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=C.b.q(r.d.a.a)
k=C.b.q(r.e.a.a)
if(J.aq(l)===0||J.aq(k)===0){r.c.a0(y.q).f.aQ(D.dYL)
x=1
break}r.l(new B.dqA(r))
u=4
x=7
return A.b(r.a.c.a6t(l,k),$async$tL)
case 7:q=e
n=r.c
if(n==null){s=[1]
x=5
break}n.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,C.t,null,A.d("Chamado #"+q.b+" aberto. Enviamos a confirma\xe7\xe3o para seu e-mail.",null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))
n=r.c
n.toString
A.af(n,!1).aK(q)
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
p=A.a3(j)
o=A.al(j)
n=r.c
if(n!=null)n.a0(y.q).f.aQ(D.dYb)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.dqB(r))
x=s.pop()
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$tL,w)},
A(d){var x=this,w=null,v=y.p
return A.bD(w,C.L,A.x(A.a([D.fqL,A.a1(A.dp(A.aP(new A.b6(Ab.BN,A.x(A.a([D.epe,C.ai,A.d5(w,C.u,!1,w,!0,C.t,w,A.d7(),x.d,w,w,w,w,w,2,x.aBY("Ex: Problema ao carregar artigos"),C.E,!0,w,w,!0,w,!1,w,C.aT,w,w,w,w,w,w,w,100,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ao,w,w,w,w,w,w,w,w,w,w,w,D.J3,!0,C.ag,w,C.b0,w,w,w,w),C.J,D.elO,C.ai,A.d5(w,C.u,!1,w,!0,C.t,w,A.d7(),x.e,w,w,w,w,w,2,x.aBY("Descreva seu problema ou sugest\xe3o..."),C.E,!0,w,w,!0,w,!1,w,C.aT,w,w,w,w,w,w,w,4000,w,10,7,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.ao,w,w,w,w,w,w,w,w,w,w,w,D.J3,!0,C.ag,w,C.b0,w,w,w,w),C.J,A.d9(new B.dqC(x)),C.z,D.enC],v),C.as,w,C.d,C.e,0,C.j),w),w,w,w),w,C.E,w,C.ad,w,w,!1,C.B),1)],v),C.i,w,C.d,C.e,0,C.j),w,w,w)}}
B.Cq.prototype={
J(){return new B.apy(new A.cq(C.aX,$.aA()),A.ix(0,!0,null,null),D.cBd)}}
B.apy.prototype={
gqW(){var x,w=this.d
if(w===$){x=this.a.e
this.d=x
w=x}return w},
gj_(){var x=this.r
return x===$?this.r=this.a.c:x},
a1(){var x=this
x.a7()
x.DF()
x.gqW().cd6(x.gj_().a,x.gaeS())},
m(){var x=this,w=x.Q
if(w!=null)w.V(0)
x.gqW().abb()
w=x.e
w.a4$=$.aA()
w.Y$=0
x.f.m()
x.Z()},
aeT(){var x=this.Q
if(x!=null)x.V(0)
this.Q=A.cD(C.cR,new B.d86(this))},
lW(d){return this.blO(d)},
DF(){return this.lW(!1)},
blO(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$lW=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.d88(s))
u=4
n=s.gqW()
x=7
return A.b(n.aas(s.gj_().a),$async$lW)
case 7:r=f
x=8
return A.b(n.An(s.a.d),$async$lW)
case 8:q=f
if(s.c==null){x=1
break}s.l(new B.d89(s,r,q))
n.aan(s.gj_().a).c4(new B.d8a())
s.bQk()
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a3(l)
o=A.al(l)
if(s.c==null){x=1
break}s.l(new B.d8b(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$lW,w)},
bQk(){$.aM.p1$.push(new B.d8e(this))},
tL(){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$tL=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=r.e
m=C.b.q(n.a.a)
if(J.aq(m)===0||r.y){x=1
break}r.l(new B.d8c(r))
u=4
x=7
return A.b(r.gqW().a8F(r.gj_().a,m),$async$tL)
case 7:n.cm(0,C.bO)
x=8
return A.b(r.lW(!0),$async$tL)
case 8:s.push(6)
x=5
break
case 4:u=3
l=t.pop()
q=A.a3(l)
p=A.al(l)
n=r.c
if(n!=null)n.a0(y.q).f.aQ(D.dY7)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.d8d(r))
x=s.pop()
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$tL,w)},
Od(d){return this.bfF(d)},
bfF(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Od=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gqW().a6M(s.gj_().a,d),$async$Od)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.d87(s,r))
s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,C.t,null,A.d("Chamado #"+r.b+": "+B.e0S(d)+".",null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.a3(m)
p=A.al(m)
n=s.c
if(n!=null)n.a0(y.q).f.aQ(D.dYU)
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Od,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.gj_(),i=l.gj_()
if(l.a.d){x=l.gj_()
w=l.gj_()
v=l.gj_().at.length===0?"":" \u2022 "+l.gj_().at
v=x.e+" \u2022 "+w.d+v
x=v}else x="Conversa com a equipe"
w=l.a.d?N.bDJ(k,k,D.bwj,k,new B.d8f(l),new B.d8g(l),"Status do chamado",y.N):k
v=y.p
u=A.a([new B.aoq(l.gj_().r,k),new B.Hg(B.ebu(l.gj_().f,l.gj_().x),C.cq,H.P2,k)],v)
if(l.a.d)u.push(new B.Hg("Prioridade "+B.e0k(l.gj_()),B.eoG(B.e0k(l.gj_())),C.rk,k))
if(l.a.d&&l.gj_().ax.length!==0)u.push(new B.Hg(l.gj_().ax,C.ar,C.hg,k))
u=A.cH(C.aH,u,C.fo,k,6,6)
t=B.e8t(l.gj_().Q)
s=B.ebv(l.gj_().Q)
r=l.gj_().r==="fechado"&&!l.a.d?"Chamado fechado. Abra um novo chamado se precisar.":"Mensagens novas aparecem aqui na hora."
r=A.a([u,C.M,A.d("Aberto em "+t+" ("+s+"). "+r,k,k,k,k,k,D.axT,k,k,k)],v)
if(l.a.d){u=A.a([],v)
for(t=y.O,q=0;q<4;++q){p=D.cQj[q]
s=A.d(B.e0S(p),k,k,k,k,k,k,k,k,k)
o=l.r
if(o===$){o=l.r=l.a.c
n=o}else n=o
m=n.r===p?C.f:C.a5
u.push(R.kk(C.y,new A.z("suporte-triagem-interna-"+p,t),s,k,new A.u(!0,m,k,"Barlow",k,k,12.5,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.d8h(l,p),k,o.r===p,C.o,k,k,C.bk))}C.c.v(r,A.a([C.a_,D.ekc,C.ai,A.cH(C.aH,u,C.b1,k,6,6)],v))}u=A.x(r,C.n,k,C.d,C.e,0,C.j)
if(l.x)t=C.hr
else{t=l.z
t=t!=null?A.aP(new A.B(C.c7,B.e4y(new B.d8i(l),C.o,"Confira a conex\xe3o e tente de novo.",!1,t),k),k,k,k):A.jO(!0,k,l.f,new B.d8j(l),J.aq(l.w),k,k,k,Aa.a1e,k,k,C.B)}t=A.a1(t,1)
s=l.a.d||l.gj_().r!=="fechado"
r=l.a.d?"Responder como equipe...":"Escreva sua mensagem..."
s=A.a1(A.d5(k,C.u,!1,k,!0,C.t,k,A.d7(),l.e,k,k,k,k,k,2,A.en(k,new A.cb(4,A.r(18),C.bk),k,k,k,k,"",k,!0,new A.cb(4,A.r(18),C.bk),k,k,k,k,k,C.b4,!0,k,k,k,k,new A.cb(4,A.r(18),D.KA),k,k,k,k,k,k,k,k,D.IR,r,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.E,!0,k,k,!0,s,!1,k,C.aT,k,k,k,D.fir,k,k,k,4000,k,5,1,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,C.ao,k,k,k,k,k,k,k,k,k,k,k,D.J3,!0,C.ag,k,C.b0,k,C.Uq,k,k),1)
r=l.y
m=r?F.uQ:F.r6
return A.bD(k,C.L,A.x(A.a([new B.a1T("#"+j.b+" "+i.f,x,k,w,k),new A.B(A_.a1f,u,k),t,A.cp(!0,A.v(k,A.F(A.a([s,C.N,I.Wi(50,r?k:l.gamt(),C.o,m,D.fmQ,104,"Enviar")],v),C.d7,k,C.d,C.e,0,k),C.h,k,k,A8.KQ,k,k,k,k,D.b61,k,k,k),C.W,!1)],v),C.i,k,C.d,C.e,0,C.j),k,k,k)}}
B.a7Y.prototype={
J(){return new B.aO4(A.as(y.y),null,1,!1)}}
B.aO4.prototype={
gSf(){var x,w=this,v=w.d
if(v===$){x=A.bH(null,A1.fQ,T.MQ,1,w.a.c?1:0,w)
w.d!==$&&A.aW()
w.d=x
v=x}return v},
gags(){var x,w=this,v=w.e
if(v===$){x=A.bH(null,C.nB,null,1,null,w)
w.e!==$&&A.aW()
w.e=x
v=x}return v},
ah(){this.b8L()
var x=this.c
x.toString
X.q7(x,this.gags(),0)},
aI(d){var x,w=this
w.aS(d)
if(d.c===w.a.c)return
x=w.c
x.toString
x=A.bO(x,C.ak)
x=x==null?null:x.ax
if(x===!0){x=w.gSf()
x.sB(0,w.a.c?1:0)}else if(w.a.c)w.gSf().c9(0)
else w.gSf().ds(0)},
m(){this.gSf().m()
this.gags().m()
this.b8M()},
A(d){var x,w,v=this,u=null,t=A.aw(d).ax,s=S.ih(d,C.qU),r=v.a.y,q=v.gSf(),p=v.gags(),o=v.a.x,n=t.k3
r=A.cB(u,u,u,new B.aVE(q,p,o,n,new A.lb(A.a([q,p],y.U))),new A.ak(r,r*0.42))
p=A.d(v.a.e,u,u,u,u,u,A.ae(u,u,n,u,u,u,u,u,u,u,u,21,u,u,C.al,u,u,!0,u,-0.3,u,u,u,u,u,u),C.I,u,u)
q=v.a.f
o=t.rx
q=A.d(q,u,u,u,u,u,A.ae(u,u,o==null?n:o,u,u,u,u,u,u,u,u,15,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u),C.I,u,u)
o=v.a
o=o.c?u:o.d
n=A.c_(u,u,u,u,u,u,u,D.dVM,u,u,u,u,u,u)
x=v.a
w=x.c
x=w?x.w:x.r
return A.x(A.a([new A.ew(!0,new A.da(r,u),u),C.by,p,C.ai,q,C.by,A.cK(new A.fb(A.d(x,new A.z(w,y.j),u,u,u,u,u,u,u,u),s,u,C.ac,C.ac,A.oH(),A.hW(),u),u,o,n)],y.p),C.i,u,C.d,C.F,0,C.j)}}
B.aVE.prototype={
ag(b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=b5.a,b0=b5.b,b1=b0*0.52,b2=a7.b,b3=b2.Q
b3===$&&A.e()
x=b2.x
if(b3===C.fr){x===$&&A.e()
w=1-V.TY.a8(0,1-x)}else{x===$&&A.e()
w=D.b24.a8(0,x)}b3=a7.c
x=b3.x
x===$&&A.e()
x=Math.sin(x*3.141592653589793*2)
b2=b2.x
b2===$&&A.e()
v=$.ar()
u=A.aC()
u.b=C.aB
u.c=b0*0.075
u.d=C.b7
t=a7.d
u.r=t.gB(t)
s=A.aC()
t=a7.e
s.r=t.gB(0)
r=a9/2
q=a9*0.16*(1-w)/2
p=r+q
o=r-q
n=1-C.k.K(w,0,1)
q=b0*0.05
m=b1+(q+x*b0*0.02)*n
v=v.r
x=y.v
l=new A.bi(v,C.a7,a8,a8,A.a([],x))
l.H(new A.c3(0,b0*0.82))
r=b0*0.42
l.H(new A.ha(a9*0.12,b0*0.95,a9*0.14,m,o-r,m))
b4.b0(l,u)
k=b4.c
J.bC(k.save())
k.translate(o,m)
b4.fq(0,0.09*n)
j=A.aC()
j.r=A.aH(t,D.aTH,0.6).gB(0)
j.c=b0*0.06
j.d=C.b7
t=-b0
i=t*0.05
h=t*0.1
g=b0*0.14
b4.bQ(new A.q(i,h),new A.q(g,h),j)
h=b0*0.1
b4.bQ(new A.q(i,h),new A.q(g,h),j)
g=b0*0.2
i=b0*0.16
b4.b7(A.qg(new A.ac(t*0.42,t*0.2,t*0.02,g),new A.ao(i,i),new A.ao(q,q),new A.ao(i,i),new A.ao(q,q)),s)
k.restore()
f=new A.bi(v,C.a7,a8,a8,A.a([],x))
f.H(new A.c3(p+r,b1))
f.H(new A.ha(a9*0.86,b1,a9*0.88,h,a9,g))
b4.b0(f,u)
h=b0*0.18
b4.b7(A.qg(new A.ac(p+b0*0.02,t*0.23+b1,p+b0*0.44,b0*0.23+b1),new A.ao(q,q),new A.ao(h,h),new A.ao(q,q),new A.ao(h,h)),s)
if(b2===1)for(b2=[new A.W(l,0),new A.W(f,0.5)],x=b2.length,v=b0*0.028,t=y.Y,r=y.L,e=0;e<x;++e){q=b2[e]
d=q.a
a0=new A.of(new A.bi(d.a,d.b,d.c,d.d,A.it(d.r,!0,t)),!1,A.a([],r))
if(!a0.t())A.az(A.de())
a1=a0.gC(0)
a2=C.k.a2(b3.x*2+q.b,1)
q=a1.a
k=a1.b
q.hf()
i=q.e
h=i[k].b
h===$&&A.e()
h=h.a.length()
q.hf()
a3=i[k].N3(h*a2)
q=new A.cG(C.aG,C.az,C.aP,C.aS,C.aK)
q.r=C.f.gB(0)
b4.aX(a3.a,v,q)}else if(w<0.4){a4=D.bCP.a8(0,b3.x)
if(a4>0&&a4<1){a5=A.aC()
a5.r=E.a_J.j(1-a4).gB(0)
a5.c=b0*0.032
a5.d=C.b7
for(b2=o+g,b3=0.05+0.1*a4,e=0;e<3;++e){a6=D.cP2[e]
x=Math.cos(a6)*b0
v=Math.sin(a6)*b0
t=0.1+0.16*Math.sqrt(a4)
b4.bQ(new A.q(b2+x*b3,m+v*b3),new A.q(b2+x*t,m+v*t),a5)}}}},
bj(d){return!d.d.u(0,this.d)||!d.e.u(0,this.e)}}
B.as7.prototype={
aT(){var x=this
x.ba()
x.dQ()
x.b4$.ar(0,x.gdR())},
ah(){var x,w,v,u,t=this
t.b5()
x=t.c
x.toString
t.bS$=A4.fo(x)
x=t.c
x.toString
w=A5.ft(x)
if(t.b6$&&!w)for(x=t.b4$,x=A.cd(x,x.r,A.N(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b6$=w},
m(){var x=this,w=x.b2$
if(w!=null)w.T(0,x.gdI())
x.b2$=null
x.Z()}}
var z=a.updateTypes(["C(no)","aa<~>()","~()","c(no)","aa<~>({silencioso:C})","p(no)","p(no,no)","p(p,no)","US(A)","Cq(A)","w1(A,aE)","O<tx<c>>(A)","XC(A,p)"])
B.e1R.prototype={
$1(d){return C.c.aN(d,C.b.gdZ(this.a))},
$S:147}
B.dY0.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSx.prototype={
$1(d){return d.c},
$S:z+3}
B.bSy.prototype={
$1(d){return d.length!==0},
$S:1}
B.bSz.prototype={
$0(){return this.a},
$S:1590}
B.bSA.prototype={
$1(d){return this.a.$0()},
$S:166}
B.bSB.prototype={
$1(d){return this.a.$0()},
$S:166}
B.bSC.prototype={
$1(d){return this.a.$0()},
$S:166}
B.bSD.prototype={
$1(d){return this.a.$0()},
$S:166}
B.c5E.prototype={
$0(){return A2.oI(this.b,this.a.e)},
$S:0}
B.c3i.prototype={
$2(d,e){},
$S:81}
B.dEH.prototype={
$0(){var x=this.a
if(x.c!=null)x.lW(!0)},
$S:0}
B.dEI.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
B.dEJ.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1
x.r=null},
$S:0}
B.dEK.prototype={
$0(){var x=this.a
x.f=!1
x.r="N\xe3o foi poss\xedvel carregar os chamados. Toque para tentar de novo."},
$S:0}
B.dEL.prototype={
$1(d){return!D.wg.k(0,d.r)},
$S:z+0}
B.dEM.prototype={
$1(d){return D.wg.k(0,d.r)},
$S:z+0}
B.dEN.prototype={
$1(d){return d.r===this.a},
$S:z+0}
B.dEQ.prototype={
$1(d){return!D.wg.k(0,d.r)},
$S:z+0}
B.dER.prototype={
$1(d){return D.wg.k(0,d.r)},
$S:z+0}
B.dES.prototype={
$1(d){return d.r===this.a.w},
$S:z+0}
B.dET.prototype={
$1(d){var x=d.f
return C.b.k(B.dR7("#"+d.b+" "+d.e+" "+d.d+" "+d.at+" "+x+" "+B.ebu(x,d.x)+" "+d.ax),this.a)},
$S:z+0}
B.dEV.prototype={
$1(d){var x
switch(B.e0k(d)){case"Alta":x=0
break
case"M\xe9dia":x=1
break
default:x=2
break}return x},
$S:z+5}
B.dEU.prototype={
$2(d,e){var x,w,v=this.a,u=J.qN(v.$1(d),v.$1(e))
if(u!==0)return u
x=C.m.ad(e.z,d.z)
if(x!==0)return x
v=e.w
if(v==null)v=A.du(2000,1,1,0,0,0)
w=d.w
return v.ad(0,w==null?A.du(2000,1,1,0,0,0):w)},
$S:z+6}
B.dEO.prototype={
$2(d,e){return d+(this.a.a.c?e.z:e.y)},
$S:z+7}
B.dEP.prototype={
$1(d){return new B.US(this.a.gqW(),null)},
$S:z+8}
B.dEG.prototype={
$1(d){var x=this.a
return new B.Cq(this.b,x.a.c,x.gqW(),null)},
$S:z+9}
B.dF_.prototype={
$1(d){return!D.wg.k(0,d.r)},
$S:z+0}
B.dF0.prototype={
$0(){this.a.DF()
return null},
$S:0}
B.dF2.prototype={
$1(d){var x=this.a
return x.l(new B.dEY(x,d))},
$S:2}
B.dEY.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.dF1.prototype={
$0(){var x=this.a
return x.l(new B.dEZ(x))},
$S:0}
B.dEZ.prototype={
$0(){var x=this.a
x.x.cm(0,C.bO)
x.y=""},
$S:0}
B.dF3.prototype={
$1(d){var x=this.a
return x.l(new B.dEX(x,this.b))},
$S:6}
B.dEX.prototype={
$0(){return this.a.w=this.b.a},
$S:0}
B.dF4.prototype={
$0(){this.a.DF()
return null},
$S:0}
B.dF6.prototype={
$2(d,e){return C.a_},
$S:11}
B.dF5.prototype={
$2(d,e){var x,w,v,u=null,t=this.b[e],s=this.a,r=s.a.c?t.z:t.y,q=B.e0k(t),p=A.r(16),o=A.r(16),n=y.p,m=A.a([],n)
if(s.a.c)C.c.v(m,A.a([new B.aMr(t,u),C.U],n))
x=A.a([A.d(s.a.c&&t.e.length!==0?t.e:"#"+t.b+" "+t.f,u,1,C.x,u,u,D.e9u,u,u,u)],n)
if(s.a.c){w=A.a([C.aO,A.d(t.d,u,1,C.x,u,u,G.AS,u,u,u)],n)
v=t.at
if(v.length!==0)w.push(A.d(v,u,1,C.x,u,u,G.AS,u,u,u))
C.c.v(x,w)}m.push(A.a1(A.x(x,C.n,u,C.d,C.e,0,C.j),1))
m.push(C.N)
x=A.a([new B.aoq(t.r,u)],n)
if(r>0)C.c.v(x,A.a([C.ai,O.ejo(C.o,D.bAV,r),C.aO,A.d(""+r+" n\xe3o lidas",u,u,u,u,u,G.axp,u,u,u)],n))
m.push(A.x(x,C.d7,u,C.d,C.e,0,C.j))
m=A.F(m,C.n,u,C.d,C.e,0,u)
x=t.f
w=A.d("#"+t.b+" "+x,u,2,C.x,u,u,D.ee6,u,u,u)
v=t.x
x=A.a([new B.Hg(B.ebu(x,v),C.cq,H.P2,u)],n)
if(s.a.c)x.push(new B.Hg("Prioridade "+q,B.eoG(q),C.rk,u))
if(s.a.c&&t.ax.length!==0)x.push(new B.Hg(t.ax,C.ar,C.hg,u))
m=A.a([m,C.a_,w,C.M,A.cH(C.aH,x,C.b1,u,6,6)],n)
if(v.length!==0)C.c.v(m,A.a([C.M,A.d(v,u,2,C.x,u,u,D.IR,u,u,u)],n))
m.push(C.a_)
x=t.Q
m.push(A.cH(C.aH,A.a([A.d("Aberto em "+B.e8t(x)+" ("+B.ebv(x)+")",u,u,u,u,u,D.ecu,u,u,u),A.d("\xdaltima mensagem "+B.ebv(t.w),u,u,u,u,u,D.axT,u,u,u)],n),C.b1,u,4,14))
return A.b3(!1,C.H,!0,u,A.aG(!1,o,!0,new A.B(C.ad,A.x(m,C.n,u,C.d,C.e,0,C.j),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new B.dEW(s,t),u,u,u,u,u,u,u),C.h,C.y,0,u,u,new A.bl(p,C.bk),u,u,C.T)},
$S:76}
B.dEW.prototype={
$0(){this.a.JT(this.b)
return null},
$S:0}
B.dqA.prototype={
$0(){return this.a.f=!0},
$S:0}
B.dqB.prototype={
$0(){return this.a.f=!1},
$S:0}
B.dqC.prototype={
$2(d,e){var x=this.a,w=x.f,v=w?F.uQ:F.r6
x=w?null:x.gamt()
return I.Wi(52,x,C.o,v,null,e.b,"Abrir chamado")},
$S:z+10}
B.d86.prototype={
$0(){var x=this.a
if(x.c!=null)x.lW(!0)},
$S:0}
B.d88.prototype={
$0(){var x=this.a
x.x=!0
x.z=null},
$S:0}
B.d89.prototype={
$0(){var x,w,v,u,t=this.a
t.w=this.b
for(w=J.ag(this.c);w.t();){x=w.gC(w)
v=x.a
u=t.r
if(v===(u===$?t.r=t.a.c:u).a)t.r=x}t.x=!1
t.z=null},
$S:0}
B.d8a.prototype={
$2(d,e){},
$S:22}
B.d8b.prototype={
$0(){var x=this.a
x.x=!1
x.z="N\xe3o foi poss\xedvel carregar a conversa."},
$S:0}
B.d8e.prototype={
$1(d){var x=this.a.f,w=x.f
if(w.length===0)return
w=C.c.gd9(w).Q
w.toString
x.fl(w,C.ce,C.hc)},
$S:4}
B.d8c.prototype={
$0(){return this.a.y=!0},
$S:0}
B.d8d.prototype={
$0(){return this.a.y=!1},
$S:0}
B.d87.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.d8g.prototype={
$1(d){this.a.Od(d)
return null},
$S:2}
B.d8f.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=A.a([],y.X)
for(x=y.N,w=this.a,v=y.p,u=0;u<5;++u){t=D.cwD[u]
s=A.a([],v)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(D.bAx)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(C.N)
s.push(A.d(B.e0S(t),q,q,q,q,q,q,q,q,q))
p.push(N.bDN(A.F(s,C.i,q,C.d,C.e,0,q),t,x))}return p},
$S:z+11}
B.d8h.prototype={
$1(d){this.a.Od(this.b)
return null},
$S:6}
B.d8i.prototype={
$0(){this.a.DF()
return null},
$S:0}
B.d8j.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=this.a,n=J.w(o.w,e),m=o.a.d,l=n.c,k=m?l==="admin":l==="usuario"
if(l==="admin")x="Equipe Estudos Jur\xeddicos"
else x=m?o.gj_().e:"Voc\xea"
o=k?C.aE:C.a2
m=A.ad(d,C.X,y.l).w
l=k?C.o:C.y
w=A.ai(k?C.o:C.a1,1)
v=k?16:4
u=k?4:16
t=A.d(x,p,p,p,p,p,A.ae(p,p,k?C.b9:C.a6,p,p,p,p,p,"Barlow",p,p,12,p,p,C.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)
s=Y.ju(n.d,p,p,D.e9j,p)
r=B.e8t(n.e)
q=y.p
return O.e4w(A.a([new A.bK(o,p,p,A.v(p,A.x(A.a([t,C.cz,s,C.aa,A.d(r,p,p,p,p,p,A.ae(p,p,k?C.b9:C.a6,p,p,p,p,p,"Barlow",p,p,11,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],q),C.n,p,C.d,C.e,0,C.j),C.h,p,new A.aE(0,m.a.a*0.82,0,1/0),new A.t(l,p,w,new A.aD(C.eR,C.eR,new A.ao(v,v),new A.ao(u,u)),p,p,C.l),p,p,p,C.bm,D.b6k,p,p,p),p)],q))},
$S:z+12};(function aliases(){var x=B.as7.prototype
x.b8L=x.ah
x.b8M=x.m})();(function installTearOffs(){var x=a._instance_0u,w=a.installInstanceTearOff
var v
x(v=B.aqo.prototype,"gaeS","aeT",2)
w(v,"gbUg",0,0,null,["$1$silencioso","$0"],["lW","DF"],4,0,0)
x(v,"gbHS","J_",1)
x(B.aq_.prototype,"gamt","tL",1)
x(v=B.apy.prototype,"gaeS","aeT",2)
x(v,"gamt","tL",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.R,[B.azT,B.a1T,B.aoq,B.aMr,B.Hg])
w(A.bA,[B.e1R,B.dY0,B.bSx,B.bSy,B.bSA,B.bSB,B.bSC,B.bSD,B.dEL,B.dEM,B.dEN,B.dEQ,B.dER,B.dES,B.dET,B.dEV,B.dEP,B.dEG,B.dF_,B.dF2,B.dF3,B.d8e,B.d8g,B.d8f,B.d8h])
w(A.T,[B.no,B.YN,B.afO])
w(A.c7,[B.bSz,B.c5E,B.dEH,B.dEI,B.dEJ,B.dEK,B.dF0,B.dEY,B.dF1,B.dEZ,B.dEX,B.dF4,B.dEW,B.dqA,B.dqB,B.d86,B.d88,B.d89,B.d8b,B.d8c,B.d8d,B.d87,B.d8i])
w(A.co,[B.c3i,B.dEU,B.dEO,B.dF6,B.dF5,B.dqC,B.d8a,B.d8j])
w(A.Q,[B.CB,B.US,B.Cq,B.a7Y])
w(A.Z,[B.aqo,B.aq_,B.apy,B.as7])
v(B.aO4,B.as7)
v(B.aVE,A.bw)
x(B.as7,A6.f6)})()
A.bm(b.typeUniverse,JSON.parse('{"azT":{"R":[],"h":[]},"US":{"Q":[],"h":[]},"Cq":{"Q":[],"h":[]},"a1T":{"R":[],"h":[]},"aoq":{"R":[],"h":[]},"aMr":{"R":[],"h":[]},"Hg":{"R":[],"h":[]},"CB":{"Q":[],"h":[]},"aqo":{"Z":["CB"]},"aq_":{"Z":["US"]},"apy":{"Z":["Cq"]},"a7Y":{"Q":[],"h":[]},"aO4":{"Z":["a7Y"]},"aVE":{"bw":[],"aO":[]}}'))
var y=(function rtii(){var x=A.G
return{w:x("no"),L:x("o<vY>"),G:x("o<no>"),R:x("o<YN>"),v:x("o<dG>"),X:x("o<tx<c>>"),s:x("o<c>"),p:x("o<h>"),U:x("o<aO?>"),a:x("O<no>"),K:x("O<YN>"),f:x("X<@,@>"),l:x("dc"),t:x("YN"),Y:x("dG"),N:x("c"),O:x("z<c>"),j:x("z<C>"),q:x("fC"),y:x("hw"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.KA=new A.av(C.o,2,C.D,-1)
D.aTH=new A.E(1,0.6039215686274509,0.6392156862745098,0.7098039215686275,C.p)
D.b24=new A.hA(0.6,-0.28,0.735,0.045)
D.b61=new A.P(12,10,12,12)
D.b6k=new A.P(14,10,14,9)
D.b7u=new A.P(16,8,16,96)
D.buV=new A.a7(C.cP,null,C.a6,null,null,null)
D.bwj=new A.a7(C.Eq,null,C.a5,null,null,null)
D.byx=new A.a7(A7.ON,null,null,null,null,null)
D.bAx=new A.a7(C.dI,18,null,null,null,null)
D.bAV=new A.a7(C.pk,22,C.a5,null,null,null)
D.bCP=new A.cy(0.1,0.4,C.ac)
D.dHz=new A.W("abertos","Em aberto")
D.dF5=new A.W("aberto","Aberto")
D.dGd=new A.W("em_atendimento","Em atendimento")
D.dFT=new A.W("aguardando_usuario","Aguardando pessoa")
D.dHo=new A.W("resolvido","Resolvido")
D.cm1=x([D.dHz,D.dF5,D.dGd,D.dFT,D.dHo,Z.t8],A.G("o<+(c,c)>"))
D.cwD=x(["aberto","em_atendimento","aguardando_usuario","resolvido","fechado"],y.s)
D.cBc=x([],y.G)
D.cBd=x([],y.R)
D.cGh=x(["id,avatar_url,plano,is_premium,celular,whatsapp","id,avatar_url,plano,is_premium,whatsapp","id,avatar_url,plano,is_premium","id,avatar_url,plano","id,avatar_url"],y.s)
D.cP2=x([-0.9,0,0.9],A.G("o<M>"))
D.cQj=x(["aberto","em_atendimento","aguardando_usuario","resolvido"],y.s)
D.dgT={resolvido:0,fechado:1}
D.wg=new A.c5(D.dgT,2,A.G("c5<c>"))
D.dVM=new A.ak(148,48)
D.eln=new A.H("Erro ao enviar mensagem. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dY7=new A.et(D.eln,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.t,null)
D.erm=new A.H("Erro ao abrir chamado. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dYb=new A.et(D.erm,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.t,null)
D.ejJ=new A.H("Preencha todos os campos",null,null,null,null,null,null,null,null,null,null)
D.dYL=new A.et(D.ejJ,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.t,null)
D.en_=new A.H("Erro ao mudar o status.",null,null,null,null,null,null,null,null,null,null)
D.dYU=new A.et(D.en_,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.t,null)
D.IR=new A.u(!0,C.a6,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.J3=new A.u(!0,C.a5,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9j=new A.u(!0,C.a5,null,"Barlow",null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9u=new A.u(!0,C.a5,null,"Barlow",null,null,16.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9Z=new A.u(!0,C.a5,null,"Barlow",null,null,20,C.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axT=new A.u(!0,C.a6,null,"Barlow",null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecu=new A.u(!0,C.a5,null,"Barlow",null,null,12.5,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ee6=new A.u(!0,C.a5,null,"Barlow",null,null,15,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eij=new A.H("Novo chamado",null,null,null,null,null,null,null,null,null,null)
D.e95=new A.u(!0,C.a6,null,"Barlow",null,null,12,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ekc=new A.H("Triagem interna",null,D.e95,null,null,null,null,null,null,null,null)
D.elO=new A.H("Mensagem",null,K.AQ,null,null,null,null,null,null,null,null)
D.eg5=new A.u(!0,C.a6,null,"Barlow",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.enC=new A.H("Voc\xea recebe um e-mail confirmando o chamado e outro quando a equipe responder.",null,D.eg5,C.I,null,null,null,null,null,null,null)
D.epe=new A.H("Assunto",null,K.AQ,null,null,null,null,null,null,null,null)
D.fgh=new A.z("suporte-busca",y.O)
D.fir=new A.z("suporte-campo-mensagem",y.O)
D.fmQ=new A.z("suporte-enviar-mensagem",y.O)
D.fmR=new A.z("suporte-novo-chamado",y.O)
D.fqL=new B.a1T("Novo chamado","A equipe responde nesta conversa",null,null,null)})()};
(a=>{a["rR8tHFtrjUHB6XtzqgDPFkKyQ1E="]=a.current})($__dart_deferred_initializers__);