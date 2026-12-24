((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,Q,R,S,T,U,F,V,W,G,H,X,Y,I,Z,B={
lP(d){var x=d==null?null:C.b.q(J.a3(d))
return x==null?"":x},
dSM(d){var x
if(typeof d=="number")x=C.l.a8(d)
else{x=A.b9(B.lP(d),null)
if(x==null)x=0}return x},
dxp(d){var x=A.ey(B.lP(d))
return x==null?null:x.hU()},
dL9(d){var x="Aberto"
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
eJK(d){var x
switch(d){case"resolvido":x=C.bv
break
case"fechado":x=C.a4
break
case"aguardando_usuario":x=C.al
break
case"em_atendimento":x=C.co
break
default:x=C.o
break}return x},
dAJ(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<24;++x){w="\xe1\xe0\xe2\xe3\xe4\xe9\xe8\xea\xeb\xed\xec\xee\xef\xf3\xf2\xf4\xf5\xf6\xfa\xf9\xfb\xfc\xe7\xf1"[x]
v="aaaaaeeeeiiiiooooouuuucn"[x]
u=A.a7(u,w,v)}return u},
dVj(d,e){var x=new B.dM7(B.dAJ(d+" "+e)),w=y.s
if(x.$1(A.a(["pagamento","pix","cartao","assinatura","premium","plano","cobranca","reembolso","estorno"],w)))return"Pagamento e plano"
if(x.$1(A.a(["login","senha","entrar","acesso","conta","google","cadastro"],w)))return"Login e conta"
if(x.$1(A.a(["erro","nao abre","nao carrega","travou","bug","falha","quebrou"],w)))return"Erro no aplicativo"
if(x.$1(A.a(["audio","video","aula","lei","artigo","questao","flashcard","conteudo","livro"],w)))return"Conte\xfado"
if(x.$1(A.a(["sugestao","ideia","melhoria"],w)))return"Sugest\xe3o"
return"Outro assunto"},
dKE(d){var x,w,v,u,t,s=36e8
if(D.w_.k(0,d.r))return"Baixa"
x=B.dAJ(d.f+" "+d.x)
w=C.c.aP(A.a(["urgente","pagamento","pix","nao consigo entrar","sem acesso","cobranca"],y.s),C.b.gdH(x))
v=d.w
if(v==null)v=d.Q
if(v==null)u=C.a1
else{t=Date.now()
u=new A.aL(t,0,!1).d3(v)}if(w||d.z>=3||C.m.ah(u.a,s)>=48)return"Alta"
if(d.z>0||C.m.ah(u.a,s)>=12)return"M\xe9dia"
return"Normal"},
dVk(d){var x,w,v
if(d==null)return"sem data registrada"
x=Date.now()
x=new A.aL(x,0,!1).d3(d).a
if(x<0||C.m.ah(x,6e7)<1)return"agora mesmo"
w=C.m.ah(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=C.m.ah(x,36e8)
if(w<24)return"h\xe1 "+w+" h"
x=C.m.ah(x,864e8)
if(x<30)return x===1?"h\xe1 1 dia":"h\xe1 "+x+" dias"
v=C.m.ah(x,30)
return v===1?"h\xe1 1 m\xeas":"h\xe1 "+v+" meses"},
eMd(d,e){var x,w,v,u=C.b.q(d)
u=u.length!==0?u:C.b.q(e)
x=C.b.dB(u,A.V("[\\s@._-]+",!0,!1,!1,!1))
w=A.a_(x).i("R<1>")
v=A.G(new A.R(x,new B.dHn(),w),w.i("K.E"))
x=v.length
if(x===0)return"?"
if(x===1)return C.b.Z(C.c.gN(v),0,1).toUpperCase()
return(C.b.Z(C.c.gN(v),0,1)+C.b.Z(C.c.gal(v),0,1)).toUpperCase()},
dNY(d){var x,w,v,u,t,s,r="created_at",q="foto_url",p="telefone",o=J.P(d),n=B.lP(o.h(d,"id")),m=B.dSM(o.h(d,"numero")),l=B.lP(o.h(d,"user_id")),k=B.lP(o.h(d,"email")),j=B.lP(o.h(d,"nome")),i=B.lP(o.h(d,"assunto")),h=B.lP(o.h(d,"status")).length===0?"aberto":B.lP(o.h(d,"status")),g=B.dxp(o.h(d,"ultima_mensagem_em"))
if(g==null)g=B.dxp(o.h(d,r))
x=B.lP(o.h(d,"ultima_mensagem_resumo"))
w=B.dSM(o.h(d,"nao_lidas_usuario"))
v=B.dSM(o.h(d,"nao_lidas_admin"))
u=B.dxp(o.h(d,r))
t=B.lP(o.h(d,q)).length!==0?B.lP(o.h(d,q)):B.lP(o.h(d,"avatar_url"))
if(B.lP(o.h(d,p)).length!==0)s=B.lP(o.h(d,p))
else s=B.lP(o.h(d,"celular")).length!==0?B.lP(o.h(d,"celular")):B.lP(o.h(d,"whatsapp"))
return new B.mV(n,m,l,k,j,i,h,g,x,w,v,u,t,s,B.lP(o.h(d,"plano")))},
e0o(d){var x=J.P(d)
B.lP(x.h(d,"id"))
B.lP(x.h(d,"chamado_id"))
return new B.Xk(B.lP(x.h(d,"autor_tipo")),B.lP(x.h(d,"mensagem")),B.dxp(x.h(d,"created_at")))},
dSn(d){var x,w
if(d==null)return""
x=new A.aL(Date.now(),0,!1)
w=C.b.aM(C.m.n(A.j5(d)),2,"0")+":"+C.b.aM(C.m.n(A.kv(d)),2,"0")
if(A.cH(d)===A.cH(x)&&A.cB(d)===A.cB(x)&&A.d9(d)===A.d9(x))return"Hoje, "+w
return C.b.aM(C.m.n(A.d9(d)),2,"0")+"/"+C.b.aM(C.m.n(A.cB(d)),2,"0")+"/"+A.cH(d)+", "+w},
e7b(d){var x
switch(d){case"Alta":x=C.o
break
case"M\xe9dia":x=C.al
break
default:x=C.a4
break}return x},
dQF(d,e){return new B.BM(d,e,null)},
dM7:function dM7(d){this.a=d},
dHn:function dHn(){},
mV:function mV(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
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
Xk:function Xk(d,e,f){this.c=d
this.d=e
this.e=f},
ad0:function ad0(){this.a=null},
bJs:function bJs(){},
bJt:function bJt(){},
bJu:function bJu(d){this.a=d},
bJv:function bJv(d){this.a=d},
bJw:function bJw(d){this.a=d},
bJx:function bJx(d){this.a=d},
bJy:function bJy(d){this.a=d},
a0j:function a0j(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bXs:function bXs(d,e){this.a=d
this.b=e},
al9:function al9(d,e){this.c=d
this.a=e},
aGH:function aGH(d,e){this.c=d
this.a=e},
bVy:function bVy(){},
Gi:function Gi(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
BM:function BM(d,e,f){this.c=d
this.e=e
this.a=f},
an2:function an2(d,e){var _=this
_.d=$
_.e=d
_.f=!0
_.r=null
_.w="abertos"
_.x=e
_.y=""
_.c=_.a=_.z=null},
dps:function dps(d){this.a=d},
dpt:function dpt(d){this.a=d},
dpu:function dpu(d,e){this.a=d
this.b=e},
dpv:function dpv(d){this.a=d},
dpw:function dpw(){},
dpx:function dpx(){},
dpy:function dpy(d){this.a=d},
dpB:function dpB(){},
dpC:function dpC(){},
dpD:function dpD(d){this.a=d},
dpE:function dpE(d){this.a=d},
dpG:function dpG(){},
dpF:function dpF(d){this.a=d},
dpz:function dpz(d){this.a=d},
dpA:function dpA(d){this.a=d},
dpr:function dpr(d,e){this.a=d
this.b=e},
dpL:function dpL(){},
dpM:function dpM(d){this.a=d},
dpO:function dpO(d){this.a=d},
dpJ:function dpJ(d,e){this.a=d
this.b=e},
dpN:function dpN(d){this.a=d},
dpK:function dpK(d){this.a=d},
dpP:function dpP(d,e){this.a=d
this.b=e},
dpI:function dpI(d,e){this.a=d
this.b=e},
dpQ:function dpQ(d){this.a=d},
dpS:function dpS(){},
dpR:function dpR(d,e){this.a=d
this.b=e},
dpH:function dpH(d,e){this.a=d
this.b=e},
Tr:function Tr(d,e){this.c=d
this.a=e},
amE:function amE(d,e){var _=this
_.d=d
_.e=e
_.f=!1
_.c=_.a=null},
dbX:function dbX(d){this.a=d},
dbY:function dbY(d){this.a=d},
BA:function BA(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amd:function amd(d,e,f){var _=this
_.d=$
_.e=d
_.f=e
_.r=$
_.w=f
_.x=!0
_.y=!1
_.c=_.a=_.Q=_.z=null},
cV7:function cV7(d){this.a=d},
cV9:function cV9(d){this.a=d},
cVa:function cVa(d,e,f){this.a=d
this.b=e
this.c=f},
cVb:function cVb(){},
cVc:function cVc(d){this.a=d},
cVf:function cVf(d){this.a=d},
cVd:function cVd(d){this.a=d},
cVe:function cVe(d){this.a=d},
cV8:function cV8(d,e){this.a=d
this.b=e},
cVh:function cVh(d){this.a=d},
cVg:function cVg(d){this.a=d},
cVi:function cVi(d,e){this.a=d
this.b=e},
cVj:function cVj(d){this.a=d},
cVk:function cVk(d){this.a=d},
asr:function asr(d,e,f){this.c=d
this.z=e
this.a=f},
aMo:function aMo(d,e,f){this.e=d
this.c=e
this.a=f},
akp:function akp(d,e,f,g){var _=this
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
bVE:function bVE(d,e,f,g,h,i,j,k,l){var _=this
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
dZR(d,e){var x=null
return new A.Wh(C.fkj,!1,e,x,x,x,x,C.h,x,!1,x,x,!0,x,d,x)}},D,K,L,A_,M,E,N,A0,A1,A2,O,A3,A4,P,A5,A6,A7
J=c[1]
A=c[0]
C=c[2]
Q=c[237]
R=c[261]
S=c[239]
T=c[251]
U=c[207]
F=c[248]
V=c[580]
W=c[566]
G=c[549]
H=c[554]
X=c[550]
Y=c[268]
I=c[274]
Z=c[307]
B=a.updateHolder(c[14],B)
D=c[1029]
K=c[159]
L=c[965]
A_=c[249]
M=c[932]
E=c[1016]
N=c[168]
A0=c[1031]
A1=c[222]
A2=c[518]
O=c[984]
A3=c[1030]
A4=c[306]
P=c[314]
A5=c[319]
A6=c[264]
A7=c[485]
B.mV.prototype={}
B.Xk.prototype={}
B.ad0.prototype={
gDb(){var x,w=$.b1().b
w===$&&A.f()
w=w.gaN().e.a
x=w==null?null:w.r
if(x==null)throw A.y(A.aR("Entre na sua conta para falar com o suporte."))
return x.a},
Ro(d){return this.bHw(d)},
bHw(d){var x=0,w=A.l(y.H),v=1,u=[],t,s,r,q,p,o
var $async$Ro=A.h(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
r=$.b1().b
r===$&&A.f()
r=r.ax
r===$&&A.f()
q=y.N
x=6
return A.b(r.r2("suporte-email",A.a5(["chamado_id",d],q,q)),$async$Ro)
case 6:v=1
x=5
break
case 3:v=2
o=u.pop()
t=A.a2(o)
s=A.am(o)
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Ro,w)},
zR(d){return this.c3Y(d)},
c3Y(c1){var x=0,w=A.l(y.a),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0
var $async$zR=A.h(function(c2,c3){if(c2===1){t.push(c3)
x=u}for(;;)switch(x){case 0:s.gDb()
j=$.b1().b
j===$&&A.f()
i=j.a0("suporte_chamados").aD(0,"id,numero,user_id,email,nome,assunto,status,ultima_mensagem_em,ultima_mensagem_resumo,nao_lidas_usuario,nao_lidas_admin,created_at")
x=3
return A.b((!c1?i.aa("user_id",s.gDb()):i).cb(0,"ultima_mensagem_em",!1).bD(200),$async$zR)
case 3:h=c3
j=y.G
g=A.a([],j)
for(f=y.f,e=J.fv(h,f),d=J.aj(e.a),e=e.$ti,a0=new A.fX(d,e.i("fX<1>")),e=e.c;a0.t();)g.push(B.dNY(e.a(d.gC(d))))
r=g
if(!c1||J.aq(r)===0){v=r
x=1
break}g=r
g=new A.aa(g,new B.bJs(),A.a_(g).i("aa<1,c>")).bE(0,new B.bJt())
g=A.cm(g,g.$ti.i("K.E"))
a1=A.G(g,A.N(g).c)
q=a1
if(J.aq(q)===0){v=r
x=1
break}g=y.N,a2=0
case 4:if(!(a2<5)){x=6
break}p=D.czG[a2]
u=8
e=$.b1().b
e===$&&A.f()
e=e.a0("profiles").aD(0,p)
d=e.eE(e.eF("id","in.("+e.n9(q)+")"))
x=11
return A.b(new A.ku(d.a,d.b,A.fW("supabase.postgrest"),e.$ti),$async$zR)
case 11:o=c3
n=A.H(g,f)
for(e=J.fv(o,f),d=J.aj(e.a),e=e.$ti,a0=new A.fX(d,e.i("fX<1>")),e=e.c;a0.t();){m=e.a(d.gC(d))
a3=J.w(m,"id")
a3=a3==null?null:C.b.q(J.a3(a3))
if(a3==null)a3=""
J.rq(n,a3,new B.bJu(m))}l=A.a([],j)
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
J.bi(l,new B.mV(a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,a3,a5,a0))}e=l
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
return A.k($async$zR,w)},
a8y(d){return this.c4O(d)},
c4O(d){var x=0,w=A.l(y.K),v,u=this,t,s,r,q,p
var $async$a8y=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u.gDb()
t=$.b1().b
t===$&&A.f()
x=3
return A.b(t.a0("suporte_mensagens").aD(0,"id,chamado_id,autor_tipo,mensagem,created_at").aa("chamado_id",d).cb(0,"created_at",!0).bD(500),$async$a8y)
case 3:s=f
t=A.a([],y.R)
for(r=J.fv(s,y.f),q=J.aj(r.a),r=r.$ti,p=new A.fX(q,r.i("fX<1>")),r=r.c;p.t();)t.push(B.e0o(r.a(q.gC(q))))
v=t
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a8y,w)},
a4D(d,e){return this.bTa(d,e)},
bTa(d,e){var x=0,w=A.l(y.w),v,u=this,t,s,r,q,p,o
var $async$a4D=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:u.gDb()
t=$.b1().b
t===$&&A.f()
s=y.z
q=B
p=A
o=y.f
x=3
return A.b(t.h4("suporte_abrir_chamado_estudos",A.a5(["p_assunto",d,"p_mensagem",e],y.N,s),s),$async$a4D)
case 3:r=q.dNY(p.bT(o.a(g),s,s))
u.Ro(r.a)
v=r
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a4D,w)},
a6O(d,e){return this.c_Q(d,e)},
c_Q(d,e){var x=0,w=A.l(y.t),v,u=this,t,s,r,q,p,o,n,m,l
var $async$a6O=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:u.gDb()
t=$.b1().b
t===$&&A.f()
s=y.z
r=y.f
p=B
o=A
n=r
m=A
l=r
x=3
return A.b(t.h4("suporte_enviar_mensagem_estudos",A.a5(["p_chamado_id",d,"p_mensagem",e],y.N,s),s),$async$a6O)
case 3:q=p.e0o(o.bT(n.a(m.bT(l.a(g),s,s).h(0,"mensagem")),s,s))
u.Ro(d)
v=q
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a6O,w)},
a8t(d){return this.c4z(d)},
c4z(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a8t=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:v.gDb()
u=$.b1().b
u===$&&A.f()
t=y.z
x=2
return A.b(u.h4("suporte_marcar_lido_estudos",A.a5(["p_chamado_id",d],y.N,t),t),$async$a8t)
case 2:return A.j(null,w)}})
return A.k($async$a8t,w)},
a4X(d,e){return this.bTT(d,e)},
bTT(d,e){var x=0,w=A.l(y.w),v,u=this,t,s,r,q,p
var $async$a4X=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:u.gDb()
t=$.b1().b
t===$&&A.f()
s=y.z
r=B
q=A
p=y.f
x=3
return A.b(t.h4("suporte_alterar_status_estudos",A.a5(["p_chamado_id",d,"p_status",e],y.N,s),s),$async$a4X)
case 3:v=r.dNY(q.bT(p.a(g),s,s))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a4X,w)},
c6I(d){var x,w,v,u,t
this.a9g()
try{v=$.b1().b
v===$&&A.f()
u=Date.now()
v=v.ch
v===$&&A.f()
this.a=v.Ti(0,"suporte-chamados-"+1000*u,C.wX).EU(new B.bJv(d),C.nC,"public","suporte_chamados").EU(new B.bJw(d),C.aqQ,"public","suporte_mensagens").XZ(0)}catch(t){x=A.a2(t)
w=A.am(t)}},
c6J(d,e){var x,w,v,u,t
this.a9g()
try{v=$.b1().b
v===$&&A.f()
u=Date.now()
v=v.ch
v===$&&A.f()
this.a=v.Ti(0,"suporte-conversa-"+d+"-"+1000*u,C.wX).a9_(new B.bJx(e),C.nC,new K.Yg(L.GM,"chamado_id",d),"public","suporte_mensagens").a9_(new B.bJy(e),C.aqR,new K.Yg(L.GM,"id",d),"public","suporte_chamados").XZ(0)}catch(t){x=A.a2(t)
w=A.am(t)}},
a9g(){var x,w,v,u,t=this.a
this.a=null
if(t==null)return
try{v=$.b1().b
v===$&&A.f()
v=v.ch
v===$&&A.f()
v.wS(t)}catch(u){x=A.a2(u)
w=A.am(u)}}}
B.a0j.prototype={
A(d){var x=this,w=null,v=A.ac(d,C.by,y.l).w,u=y.p,t=A.a([A.d(x.c,w,1,C.w,w,w,D.e2H,w,w,w)],u)
t.push(A.d(x.d,w,1,C.w,w,w,E.Al,w,w,w))
u=A.a([new A.dK(new B.bXs(x,d),"Voltar",w),C.W,A.a0(A.x(t,C.n,w,C.d,C.e,0,C.i),1)],u)
t=x.f
if(t!=null)u.push(t)
return A.t(w,A.M(u,C.j,w,C.d,C.e,0,w,w),C.h,w,w,Y.kS,w,w,w,w,new A.O(16,v.r.b+8,16,12),w,w,w)},
gaq(){return this.c}}
B.al9.prototype={
A(d){var x=null,w=this.c,v=B.eJK(w),u=v.j(0.16),t=A.ah(v.j(0.55),1),s=A.r(999)
return A.t(x,A.d(B.dL9(w),x,x,x,x,x,A.af(x,x,v,x,x,x,x,x,"Barlow",x,x,12,x,x,C.E,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.h,x,x,new A.u(u,x,t,s,x,x,C.k),x,x,x,x,C.MF,x,x,x)}}
B.aGH.prototype={
A(d){var x,w,v=null,u=this.c,t=u.as
t=C.b.O(t,"http")?t:""
x=t.length===0
w=x?v:new A.oB(t,1,v,C.ck)
x=x?v:new B.bVy()
return S.Np(C.aY,A.d(B.eMd(u.e,u.d),v,v,v,v,v,A.af(v,v,C.a5,v,v,v,v,v,"Barlow",v,v,17.28,v,v,C.E,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),w,v,x,24)}}
B.Gi.prototype={
A(d){var x=null,w=this.d,v=w.j(0.14),u=A.ah(w.j(0.5),1),t=A.r(999),s=y.p,r=A.a([],s)
C.c.v(r,A.a([A.ak(this.e,w,x,x,x,13),C.bD],s))
r.push(A.d(this.c,x,x,x,x,x,A.af(x,x,w,x,x,x,x,x,"Barlow",x,x,11.5,x,x,C.E,x,x,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.t(x,A.M(r,C.j,x,C.d,C.H,0,x,x),C.h,x,x,new A.u(v,x,u,t,x,x,C.k),x,x,x,x,C.ni,x,x,x)}}
B.BM.prototype={
K(){return new B.an2(D.cuL,new A.cj(C.aW,$.ay()))}}
B.an2.prototype={
gqC(){var x=this.d
if(x===$){this.a.toString
x=this.d=new B.ad0()}return x},
a2(){var x=this
x.a7()
x.D3()
x.gqC().c6I(x.gacV())},
p(){var x=this,w=x.z
if(w!=null)w.T(0)
w=x.x
w.a1$=$.ay()
w.Y$=0
x.gqC().a9g()
x.a5()},
acW(){var x=this.z
if(x!=null)x.T(0)
this.z=A.cz(C.is,new B.dps(this))},
lK(d){return this.bhc(d)},
D3(){return this.lK(!1)},
bhc(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$lK=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.dpt(s))
u=4
x=7
return A.b(s.gqC().zR(s.a.c),$async$lK)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.dpu(s,r))
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.a2(n)
p=A.am(n)
if(s.c==null){x=1
break}s.l(new B.dpv(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$lK,w)},
bkg(d){var x=this.e
switch(d){case"abertos":x=J.bO(x,new B.dpw()).gD(0)
break
case"resolvido":x=J.bO(x,new B.dpx()).gD(0)
break
case"todos":x=J.aq(x)
break
default:x=J.bO(x,new B.dpy(d)).gD(0)
break}return x},
gbOv(){var x,w,v=this,u=v.w,t=v.e
switch(u){case"abertos":u=J.bO(t,new B.dpB())
u=A.G(u,u.$ti.i("K.E"))
break
case"resolvido":u=J.bO(t,new B.dpC())
u=A.G(u,u.$ti.i("K.E"))
break
case"todos":u=A.G(t,y.w)
break
default:u=J.bO(t,new B.dpD(v))
u=A.G(u,u.$ti.i("K.E"))
break}x=B.dAJ(C.b.q(v.y))
if(x.length!==0){t=A.a_(u).i("R<1>")
w=A.G(new A.R(u,new B.dpE(x),t),t.i("K.E"))}else w=u
if(v.a.c)C.c.b9(w,new B.dpF(new B.dpG()))
return w},
gbOu(){return J.kE(this.e,0,new B.dpz(this))},
Is(){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Is=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:s=u.c
s.toString
x=3
return A.b(A.ad(s,!1).ai(A.bk(new B.dpA(u),null,y.w)),$async$Is)
case 3:t=e
if(t==null||u.c==null){x=1
break}x=4
return A.b(u.lK(!0),$async$Is)
case 4:if(u.c==null){x=1
break}x=5
return A.b(u.Jj(t),$async$Is)
case 5:case 1:return A.j(v,w)}})
return A.k($async$Is,w)},
Jj(d){return this.b8Q(d)},
b8Q(d){var x=0,w=A.l(y.H),v=this,u
var $async$Jj=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ad(u,!1).ai(A.bk(new B.dpr(v,d),null,y.H)),$async$Jj)
case 2:x=v.c!=null?3:4
break
case 3:x=5
return A.b(v.lK(!0),$async$Jj)
case 5:case 4:return A.j(null,w)}})
return A.k($async$Jj,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.gbOv(),i=l.a.c,h=i?k:new A.HV(D.bvF,k,C.f,C.o,l.gbCB(),!0,C.AQ,D.ebp,D.feH),g=i?"Suporte":"Fale com o Suporte"
i=i?""+J.bO(l.e,new B.dpL()).gD(0)+" abertos, "+l.gbOu()+" n\xe3o lidas":"Chamados e conversa com a equipe"
x=l.a
w=x.e
v=A.b6(k,k,k,k,P.a3J,k,k,new B.dpM(l),k,k,k,"Atualizar",k)
x=x.c?"Buscar nome, e-mail, telefone, assunto ou n\xfamero":"Buscar nos meus chamados"
u=l.y.length===0?k:A.b6(k,k,k,k,D.brZ,k,k,new B.dpN(l),k,k,k,"Limpar busca",k)
u=A.cT(k,C.r,!1,k,!0,C.t,k,A.cV(),l.x,k,k,k,k,k,2,A.ed(k,new A.cb(4,A.r(14),C.bp),k,k,k,k,k,k,!0,new A.cb(4,A.r(14),C.bp),k,k,k,k,k,C.x,!0,k,k,k,k,new A.cb(4,A.r(14),D.JE),k,k,k,k,k,k,k,k,D.Ac,x,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,A5.Ee,k,k,k,k,k,k,u,k,k,k,k,k,k),C.D,!0,k,k,!0,k,!1,k,C.aJ,k,k,k,D.f8q,k,k,k,k,k,1,k,k,!1,"\u2022",k,new B.dpO(l),k,k,k,!1,k,k,!1,k,!0,k,C.an,k,k,k,k,k,k,k,k,k,k,k,D.I9,!0,C.ai,k,C.aR,k,k,k,k)
x=y.p
t=A.a([],x)
for(s=y.O,r=0;r<6;++r){q=D.cfW[r]
p=q.a
o=A.d(q.b+" ("+l.bkg(p)+")",k,k,k,k,k,k,k,k,k)
n=l.w===p
m=n?C.f:C.a5
C.c.v(t,A.a([F.iG(C.x,new A.z("suporte-triagem-"+p,s),o,k,new A.o(!0,m,k,"Barlow",k,k,k,C.a_,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.dpP(l,q),n,C.o,k,k,C.bp),C.P],x))}t=A.dE(A.M(t,C.j,k,C.d,C.e,0,k,k),k,C.D,k,C.l7,k,k,!1,C.F)
if(l.f)s=C.eQ
else{s=l.r
if(s!=null)s=A.aS(new A.B(C.cd,B.dZR(A.d(s,k,k,k,k,k,k,C.I,k,k),new B.dpQ(l)),k),k,k,k)
else{s=j.length
if(s===0){s=l.a.c
p=A.d(s?"Nenhum chamado aqui.":"Nenhum chamado ainda.",k,k,k,k,k,D.dZg,C.I,k,k)
p=A.aS(new A.B(C.nh,A.x(A.a([D.bxt,C.aa,p,C.ak,A.d(s?"Quando algu\xe9m pedir ajuda, o chamado aparece aqui na hora.":"Toque em Novo chamado, conte o problema e acompanhe a conversa aqui.",k,k,k,k,k,D.Ac,C.I,k,k)],x),C.j,k,C.d,C.H,0,C.i),k),k,k,k)
s=p}else s=U.PP(A_.fV(!0,k,k,new B.dpR(l,j),s,k,D.b55,k,k,C.A,new B.dpS(),!1),k,l.gbOt())}}return A.by(k,C.M,A.x(A.a([new B.a0j(g,i,w,v,k),new A.B(P.D5,u,k),new A.ab(k,52,t,k),A.a0(s,1)],x),C.j,k,C.d,C.e,0,C.i),k,h,k)}}
B.Tr.prototype={
K(){var x=$.ay()
return new B.amE(new A.cj(C.aW,x),new A.cj(C.aW,x))}}
B.amE.prototype={
p(){var x=this.d,w=$.ay()
x.a1$=w
x.Y$=0
x=this.e
x.a1$=w
x.Y$=0
this.a5()},
azC(d){var x=null
return A.ed(x,new A.cb(4,A.r(12),C.bp),x,x,x,x,"",x,!0,new A.cb(4,A.r(12),C.bp),x,x,x,x,x,C.x,!0,x,x,x,x,new A.cb(4,A.r(12),D.JE),x,x,x,x,x,x,x,x,D.Ac,d,x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x)},
tm(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$tm=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=C.b.q(r.d.a.a)
k=C.b.q(r.e.a.a)
if(J.aq(l)===0||J.aq(k)===0){r.c.a_(y.q).f.aJ(D.dQv)
x=1
break}r.l(new B.dbX(r))
u=4
x=7
return A.b(r.a.c.a4D(l,k),$async$tm)
case 7:q=e
n=r.c
if(n==null){s=[1]
x=5
break}n.a_(y.q).f.aJ(A.cK(null,null,null,null,null,C.t,null,A.d("Chamado #"+q.b+" aberto. Enviamos a confirma\xe7\xe3o para seu e-mail.",null,null,null,null,null,null,null,null,null),null,C.ac,null,null,null,null,null,null,null,null,null,null))
n=r.c
n.toString
A.ad(n,!1).aG(q)
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
p=A.a2(j)
o=A.am(j)
n=r.c
if(n!=null)n.a_(y.q).f.aJ(D.dPV)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.dbY(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$tm,w)},
A(d){var x=this,w=null,v=A.cT(w,C.r,!1,w,!0,C.t,w,A.cV(),x.d,w,w,w,w,w,2,x.azC("Ex: Problema ao carregar artigos"),C.D,!0,w,w,!0,w,!1,w,C.aJ,w,w,w,w,w,w,w,100,w,1,w,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.an,w,w,w,w,w,w,w,w,w,w,w,D.I9,!0,C.ai,w,C.aR,w,w,w,w),u=A.cT(w,C.r,!1,w,!0,C.t,w,A.cV(),x.e,w,w,w,w,w,2,x.azC("Descreva seu problema ou sugest\xe3o..."),C.D,!0,w,w,!0,w,!1,w,C.aJ,w,w,w,w,w,w,w,4000,w,10,7,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.an,w,w,w,w,w,w,w,w,w,w,w,D.I9,!0,C.ai,w,C.aR,w,w,w,w),t=x.f?w:x.gak8(),s=A.bU(C.o,w,w,w,w,C.f,w,G.atL,w,w,new A.bf(A.r(12),C.z),w,w,w),r=y.p
return A.by(w,C.M,A.x(A.a([D.fiw,A.a0(A.dE(A.aS(new A.b7(A7.Bh,A.x(A.a([D.ees,C.ak,v,C.L,D.eap,C.ak,u,C.L,T.d1(x.f?H.zN:D.bsa,w,D.ekh,t,s),C.y,D.egl],r),C.ax,w,C.d,C.e,0,C.i),w),w,w,w),w,C.D,w,C.af,w,w,!1,C.A),1)],r),C.j,w,C.d,C.e,0,C.i),w,w,w)}}
B.BA.prototype={
K(){var x=$.ay()
return new B.amd(new A.cj(C.aW,x),new A.e8(0,!0,null,null,null,A.a([],y.F),x),D.cuM)}}
B.amd.prototype={
gqC(){var x,w=this.d
if(w===$){x=this.a.e
this.d=x
w=x}return w},
giJ(){var x=this.r
return x===$?this.r=this.a.c:x},
a2(){var x=this
x.a7()
x.D3()
x.gqC().c6J(x.giJ().a,x.gacV())},
p(){var x=this,w=x.Q
if(w!=null)w.T(0)
x.gqC().a9g()
w=x.e
w.a1$=$.ay()
w.Y$=0
x.f.p()
x.a5()},
acW(){var x=this.Q
if(x!=null)x.T(0)
this.Q=A.cz(C.cP,new B.cV7(this))},
lK(d){return this.bh3(d)},
D3(){return this.lK(!1)},
bh3(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$lK=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(!d&&s.c!=null)s.l(new B.cV9(s))
u=4
n=s.gqC()
x=7
return A.b(n.a8y(s.giJ().a),$async$lK)
case 7:r=f
x=8
return A.b(n.zR(s.a.d),$async$lK)
case 8:q=f
if(s.c==null){x=1
break}s.l(new B.cVa(s,r,q))
n.a8t(s.giJ().a).bZ(new B.cVb())
s.bKI()
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a2(l)
o=A.am(l)
if(s.c==null){x=1
break}s.l(new B.cVc(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$lK,w)},
bKI(){$.aJ.p1$.push(new B.cVf(this))},
tm(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l
var $async$tm=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:n=r.e
m=C.b.q(n.a.a)
if(J.aq(m)===0||r.y){x=1
break}r.l(new B.cVd(r))
u=4
x=7
return A.b(r.gqC().a6O(r.giJ().a,m),$async$tm)
case 7:n.co(0,C.c3)
x=8
return A.b(r.lK(!0),$async$tm)
case 8:s.push(6)
x=5
break
case 4:u=3
l=t.pop()
q=A.a2(l)
p=A.am(l)
n=r.c
if(n!=null)n.a_(y.q).f.aJ(D.dPR)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new B.cVe(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$tm,w)},
Ny(d){return this.bbf(d)},
bbf(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Ny=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gqC().a4X(s.giJ().a,d),$async$Ny)
case 7:r=f
if(s.c==null){x=1
break}s.l(new B.cV8(s,r))
s.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,C.t,null,A.d("Chamado #"+r.b+": "+B.dL9(d)+".",null,null,null,null,null,null,null,null,null),null,C.ac,null,null,null,null,null,null,null,null,null,null))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.a2(m)
p=A.am(m)
n=s.c
if(n!=null)n.a_(y.q).f.aJ(D.dQE)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Ny,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.giJ(),i=l.giJ()
if(l.a.d){x=l.giJ()
w=l.giJ()
v=l.giJ().at.length===0?"":" \u2022 "+l.giJ().at
v=x.e+" \u2022 "+w.d+v
x=v}else x="Conversa com a equipe"
w=l.a.d?N.bvq(k,k,D.bts,k,new B.cVg(l),new B.cVh(l),"Status do chamado",y.N):k
v=y.p
u=A.a([new B.al9(l.giJ().r,k),new B.Gi(B.dVj(l.giJ().f,l.giJ().x),C.co,M.NZ,k)],v)
if(l.a.d)u.push(new B.Gi("Prioridade "+B.dKE(l.giJ()),B.e7b(B.dKE(l.giJ())),O.DR,k))
if(l.a.d&&l.giJ().ax.length!==0)u.push(new B.Gi(l.giJ().ax,C.al,I.hh,k))
u=A.cv(C.aA,u,C.h4,k,6,6)
t=B.dSn(l.giJ().Q)
s=B.dVk(l.giJ().Q)
r=l.giJ().r==="fechado"&&!l.a.d?"Chamado fechado. Abra um novo chamado se precisar.":"Mensagens novas aparecem aqui na hora."
r=A.a([u,C.N,A.d("Aberto em "+t+" ("+s+"). "+r,k,k,k,k,k,D.ax0,k,k,k)],v)
if(l.a.d){u=A.a([],v)
for(t=y.O,q=0;q<4;++q){p=D.cJb[q]
s=A.d(B.dL9(p),k,k,k,k,k,k,k,k,k)
o=l.r
if(o===$){o=l.r=l.a.c
n=o}else n=o
m=n.r===p?C.f:C.a5
u.push(F.iG(C.x,new A.z("suporte-triagem-interna-"+p,t),s,k,new A.o(!0,m,k,"Barlow",k,k,12.5,C.a_,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),new B.cVi(l,p),o.r===p,C.o,k,k,C.bp))}C.c.v(r,A.a([C.Z,D.eku,C.ak,A.cv(C.aA,u,C.aM,k,6,6)],v))}u=A.x(r,C.n,k,C.d,C.e,0,C.i)
if(l.x)t=C.eQ
else{t=l.z
t=t!=null?A.aS(B.dZR(A.d(t,k,k,k,k,k,k,k,k,k),new B.cVj(l)),k,k,k):A.jm(!0,k,l.f,new B.cVk(l),J.aq(l.w),k,k,k,A3.a04,k,k,C.A)}t=A.a0(t,1)
s=l.a.d||l.giJ().r!=="fechado"
r=l.a.d?"Responder como equipe...":"Escreva sua mensagem..."
s=A.a0(A.cT(k,C.r,!1,k,!0,C.t,k,A.cV(),l.e,k,k,k,k,k,2,A.ed(k,new A.cb(4,A.r(18),C.bp),k,k,k,k,"",k,!0,new A.cb(4,A.r(18),C.bp),k,k,k,k,k,C.aY,!0,k,k,k,k,new A.cb(4,A.r(18),D.JE),k,k,k,k,k,k,k,k,D.Ac,r,k,k,k,k,k,k,k,k,k,k,!0,!0,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),C.D,!0,k,k,!0,s,!1,k,C.aJ,k,k,k,D.far,k,k,k,4000,k,5,1,k,!1,"\u2022",k,k,k,k,k,!1,k,k,!1,k,!0,k,C.an,k,k,k,k,k,k,k,k,k,k,k,D.I9,!0,C.ai,k,C.aR,k,C.T4,k,k),1)
r=l.y?k:l.gak8()
m=A.hO(k,C.o,k,k,k,k,k,k,k,C.f,k,k,k,k,k,k,k,k,k,k)
return A.by(k,C.M,A.x(A.a([new B.a0j("#"+j.b+" "+i.f,x,k,w,k),new A.B(A2.a05,u,k),t,A.cg(!0,A.t(k,A.M(A.a([s,C.P,A1.vQ(k,l.y?H.zN:G.a3B,D.feG,r,m,"Enviar")],v),C.d5,k,C.d,C.e,0,k,k),C.h,k,k,X.JU,k,k,k,k,D.b3K,k,k,k),C.X,!1)],v),C.j,k,C.d,C.e,0,C.i),k,k,k)}}
B.asr.prototype={
A(d){var x,w,v,u,t,s=null
d.a_(y._)
x=A.aA(d).p4
w=x.d
if(w==null)w=16
v=x.e
if(v==null){v=A.aA(d).ok.ax
v.toString}u=x.b
v=v.ci(u==null?new B.bVE(d,s,s,6,16,s,C.cv,A0.Vw,s).gadp().go:u)
u=x.f
if(u==null)u=C.cv
t=A.pm(new B.aMo(w,A.t(C.v,this.z,C.a3,s,s,new A.nj(this.c,s,s,s,C.b3),s,s,s,s,u,s,s,s),s),s,s,C.ec,!0,v,s,s,C.bR)
return t}}
B.aMo.prototype={
bl(d){var x=new B.akp(this.e,null,new A.cL(),A.bJ())
x.bj()
x.sc0(null)
return x}}
B.akp.prototype={
c8(d){return this.aO(C.cB,d,this.gc9())},
c6(d){return Math.max(this.aO(C.d4,1/0,this.gcr()),this.Y9(d))},
c7(d){return this.aO(C.d4,d,this.gcr())},
ca(d){return Math.max(this.X,this.Y8(d))},
ayn(d,e){var x=Math.max(this.X,d.aO(C.d4,e.b,d.gcr()))
return e.LX(x,Math.max(d.aO(C.cB,e.d,d.gc9()),x))},
ayZ(d,e){var x,w=this.P$
w.toString
x=e.$2(w,this.ayn(w,d))
w=x.b
if(w>x.a)return new A.ao(w,w)
return x},
dD(d){return this.ayZ(d,A.lT())},
es(d,e){var x=this.P$
x.toString
return x.h6(this.ayn(x,d),e)},
cn(){this.fy=this.ayZ(y.k.a(A.aw.prototype.gak.call(this)),A.tG())}}
B.bVE.prototype={
gadp(){var x,w=this,v=w.z
if(v===$){v=w.y
if(v===$){x=A.aA(w.x)
w.y!==$&&A.bb()
w.y=x
v=x}w.z!==$&&A.bb()
v=w.z=v.ax}return v},
gc3(d){return this.gadp().fy},
guw(){return this.gadp().go},
gfT(){return A.aA(this.x).ok.ax}}
var z=a.updateTypes(["C(mV)","T(T)","a9<~>()","~()","c(mV)","a9<~>({silencioso:C})","p(mV)","p(mV,mV)","p(p,mV)","Tr(D)","BA(D)","L<rX<c>>(D)"])
B.dM7.prototype={
$1(d){return C.c.aP(d,C.b.gdH(this.a))},
$S:182}
B.dHn.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJs.prototype={
$1(d){return d.c},
$S:z+4}
B.bJt.prototype={
$1(d){return d.length!==0},
$S:1}
B.bJu.prototype={
$0(){return this.a},
$S:1613}
B.bJv.prototype={
$1(d){return this.a.$0()},
$S:158}
B.bJw.prototype={
$1(d){return this.a.$0()},
$S:158}
B.bJx.prototype={
$1(d){return this.a.$0()},
$S:158}
B.bJy.prototype={
$1(d){return this.a.$0()},
$S:158}
B.bXs.prototype={
$0(){return A.nu(this.b,this.a.e)},
$S:0}
B.bVy.prototype={
$2(d,e){},
$S:76}
B.dps.prototype={
$0(){var x=this.a
if(x.c!=null)x.lK(!0)},
$S:0}
B.dpt.prototype={
$0(){var x=this.a
x.f=!0
x.r=null},
$S:0}
B.dpu.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1
x.r=null},
$S:0}
B.dpv.prototype={
$0(){var x=this.a
x.f=!1
x.r="N\xe3o foi poss\xedvel carregar os chamados. Toque para tentar de novo."},
$S:0}
B.dpw.prototype={
$1(d){return!D.w_.k(0,d.r)},
$S:z+0}
B.dpx.prototype={
$1(d){return D.w_.k(0,d.r)},
$S:z+0}
B.dpy.prototype={
$1(d){return d.r===this.a},
$S:z+0}
B.dpB.prototype={
$1(d){return!D.w_.k(0,d.r)},
$S:z+0}
B.dpC.prototype={
$1(d){return D.w_.k(0,d.r)},
$S:z+0}
B.dpD.prototype={
$1(d){return d.r===this.a.w},
$S:z+0}
B.dpE.prototype={
$1(d){var x=d.f
return C.b.k(B.dAJ("#"+d.b+" "+d.e+" "+d.d+" "+d.at+" "+x+" "+B.dVj(x,d.x)+" "+d.ax),this.a)},
$S:z+0}
B.dpG.prototype={
$1(d){var x
switch(B.dKE(d)){case"Alta":x=0
break
case"M\xe9dia":x=1
break
default:x=2
break}return x},
$S:z+6}
B.dpF.prototype={
$2(d,e){var x,w,v=this.a,u=J.qa(v.$1(d),v.$1(e))
if(u!==0)return u
x=C.m.ab(e.z,d.z)
if(x!==0)return x
v=e.w
if(v==null)v=A.di(2000,1,1,0,0,0)
w=d.w
return v.ab(0,w==null?A.di(2000,1,1,0,0,0):w)},
$S:z+7}
B.dpz.prototype={
$2(d,e){return d+(this.a.a.c?e.z:e.y)},
$S:z+8}
B.dpA.prototype={
$1(d){return new B.Tr(this.a.gqC(),null)},
$S:z+9}
B.dpr.prototype={
$1(d){var x=this.a
return new B.BA(this.b,x.a.c,x.gqC(),null)},
$S:z+10}
B.dpL.prototype={
$1(d){return!D.w_.k(0,d.r)},
$S:z+0}
B.dpM.prototype={
$0(){this.a.D3()
return null},
$S:0}
B.dpO.prototype={
$1(d){var x=this.a
return x.l(new B.dpJ(x,d))},
$S:2}
B.dpJ.prototype={
$0(){return this.a.y=this.b},
$S:0}
B.dpN.prototype={
$0(){var x=this.a
return x.l(new B.dpK(x))},
$S:0}
B.dpK.prototype={
$0(){var x=this.a
x.x.co(0,C.c3)
x.y=""},
$S:0}
B.dpP.prototype={
$1(d){var x=this.a
return x.l(new B.dpI(x,this.b))},
$S:6}
B.dpI.prototype={
$0(){return this.a.w=this.b.a},
$S:0}
B.dpQ.prototype={
$0(){this.a.D3()
return null},
$S:0}
B.dpS.prototype={
$2(d,e){return C.Z},
$S:11}
B.dpR.prototype={
$2(d,e){var x,w,v,u=null,t=this.b[e],s=this.a,r=s.a.c?t.z:t.y,q=B.dKE(t),p=A.r(16),o=A.r(16),n=y.p,m=A.a([],n)
if(s.a.c)C.c.v(m,A.a([new B.aGH(t,u),C.W],n))
x=A.a([A.d(s.a.c&&t.e.length!==0?t.e:"#"+t.b+" "+t.f,u,1,C.w,u,u,D.e45,u,u,u)],n)
if(s.a.c){w=A.a([C.aD,A.d(t.d,u,1,C.w,u,u,E.Al,u,u,u)],n)
v=t.at
if(v.length!==0)w.push(A.d(v,u,1,C.w,u,u,E.Al,u,u,u))
C.c.v(x,w)}m.push(A.a0(A.x(x,C.n,u,C.d,C.e,0,C.i),1))
m.push(C.P)
x=A.a([new B.al9(t.r,u)],n)
if(r>0)C.c.v(x,A.a([C.ak,new B.asr(C.o,A.d(""+r+" n\xe3o lidas",u,u,u,u,u,u,u,u,u),u)],n))
m.push(A.x(x,C.d5,u,C.d,C.e,0,C.i))
m=A.a([A.M(m,C.n,u,C.d,C.e,0,u,u)],n)
if(s.a.c)C.c.v(m,A.a([C.Z,A.d("#"+t.b+" "+t.f,u,2,C.w,u,u,D.dXE,u,u,u)],n))
m.push(C.N)
x=t.x
w=A.a([new B.Gi(B.dVj(t.f,x),C.co,M.NZ,u)],n)
if(s.a.c)w.push(new B.Gi("Prioridade "+q,B.e7b(q),O.DR,u))
if(s.a.c&&t.ax.length!==0)w.push(new B.Gi(t.ax,C.al,I.hh,u))
m.push(A.cv(C.aA,w,C.aM,u,6,6))
if(x.length!==0)C.c.v(m,A.a([C.N,A.d(x,u,2,C.w,u,u,D.Ac,u,u,u)],n))
m.push(C.Z)
x=t.Q
m.push(A.cv(C.aA,A.a([A.d("Aberto em "+B.dSn(x)+" ("+B.dVk(x)+")",u,u,u,u,u,D.e_C,u,u,u),A.d("\xdaltima mensagem "+B.dVk(t.w),u,u,u,u,u,D.ax0,u,u,u)],n),C.aM,u,4,14))
return A.aY(!1,C.G,!0,u,A.aB(!1,o,!0,new A.B(C.af,A.x(m,C.n,u,C.d,C.e,0,C.i),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,new B.dpH(s,t),u,u,u,u,u,u,u),C.h,C.x,0,u,u,new A.bf(p,C.bp),u,u,C.T)},
$S:67}
B.dpH.prototype={
$0(){this.a.Jj(this.b)
return null},
$S:0}
B.dbX.prototype={
$0(){return this.a.f=!0},
$S:0}
B.dbY.prototype={
$0(){return this.a.f=!1},
$S:0}
B.cV7.prototype={
$0(){var x=this.a
if(x.c!=null)x.lK(!0)},
$S:0}
B.cV9.prototype={
$0(){var x=this.a
x.x=!0
x.z=null},
$S:0}
B.cVa.prototype={
$0(){var x,w,v,u,t=this.a
t.w=this.b
for(w=J.aj(this.c);w.t();){x=w.gC(w)
v=x.a
u=t.r
if(v===(u===$?t.r=t.a.c:u).a)t.r=x}t.x=!1
t.z=null},
$S:0}
B.cVb.prototype={
$2(d,e){},
$S:21}
B.cVc.prototype={
$0(){var x=this.a
x.x=!1
x.z="N\xe3o foi poss\xedvel carregar a conversa."},
$S:0}
B.cVf.prototype={
$1(d){var x=this.a.f,w=x.f
if(w.length===0)return
w=C.c.gd_(w).Q
w.toString
x.ec(w,C.dd,C.ha)},
$S:5}
B.cVd.prototype={
$0(){return this.a.y=!0},
$S:0}
B.cVe.prototype={
$0(){return this.a.y=!1},
$S:0}
B.cV8.prototype={
$0(){return this.a.r=this.b},
$S:0}
B.cVh.prototype={
$1(d){this.a.Ny(d)
return null},
$S:2}
B.cVg.prototype={
$1(d){var x,w,v,u,t,s,r,q=null,p=A.a([],y.X)
for(x=y.N,w=this.a,v=y.p,u=0;u<5;++u){t=D.cql[u]
s=A.a([],v)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(D.bxG)
r=w.r
if((r===$?w.r=w.a.c:r).r===t)s.push(C.P)
s.push(A.d(B.dL9(t),q,q,q,q,q,q,q,q,q))
p.push(N.bvu(new A.aV(C.F,C.d,C.e,C.j,q,C.i,q,0,s,q),t,x))}return p},
$S:z+11}
B.cVi.prototype={
$1(d){this.a.Ny(this.b)
return null},
$S:6}
B.cVj.prototype={
$0(){this.a.D3()
return null},
$S:0}
B.cVk.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=J.w(p.w,e),n=p.a.d,m=o.c,l=n?m==="admin":m==="usuario"
if(m==="admin")x="Equipe Estudos Jur\xeddicos"
else x=n?p.giJ().e:"Voc\xea"
p=l?C.aG:C.ab
n=A.ac(d,C.Y,y.l).w
m=l?C.o:C.x
w=A.ah(l?C.o:C.a6,1)
v=l?16:4
u=l?4:16
t=A.d(x,q,q,q,q,q,A.af(q,q,l?C.b8:C.a4,q,q,q,q,q,"Barlow",q,q,12,q,q,C.E,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)
s=Q.jO(o.d,q,q,D.e1X,q)
r=B.dSn(o.e)
return new A.bZ(p,q,q,A.t(q,A.x(A.a([t,C.cD,s,C.ad,A.d(r,q,q,q,q,q,A.af(q,q,l?C.b8:C.a4,q,q,q,q,q,"Barlow",q,q,11,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],y.p),C.n,q,C.d,C.e,0,C.i),C.h,q,new A.aD(0,n.a.a*0.82,0,1/0),new A.u(m,q,w,new A.aC(C.eF,C.eF,new A.ap(v,v),new A.ap(u,u)),q,q,C.k),q,q,q,R.bt,D.b4_,q,q,q),q)},
$S:590};(function installTearOffs(){var x=a._instance_0u,w=a.installInstanceTearOff,v=a._instance_1u
var u
x(u=B.an2.prototype,"gacV","acW",3)
w(u,"gbOt",0,0,null,["$1$silencioso","$0"],["lK","D3"],5,0,0)
x(u,"gbCB","Is",2)
x(B.amE.prototype,"gak8","tm",2)
x(u=B.amd.prototype,"gacV","acW",3)
x(u,"gak8","tm",2)
v(u=B.akp.prototype,"gcA","c8",1)
v(u,"gc9","c6",1)
v(u,"gcD","c7",1)
v(u,"gcr","ca",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bV,[B.dM7,B.dHn,B.bJs,B.bJt,B.bJv,B.bJw,B.bJx,B.bJy,B.dpw,B.dpx,B.dpy,B.dpB,B.dpC,B.dpD,B.dpE,B.dpG,B.dpA,B.dpr,B.dpL,B.dpO,B.dpP,B.cVf,B.cVh,B.cVg,B.cVi])
x(A.Q,[B.mV,B.Xk,B.ad0])
x(A.ci,[B.bJu,B.bXs,B.dps,B.dpt,B.dpu,B.dpv,B.dpM,B.dpJ,B.dpN,B.dpK,B.dpI,B.dpQ,B.dpH,B.dbX,B.dbY,B.cV7,B.cV9,B.cVa,B.cVc,B.cVd,B.cVe,B.cV8,B.cVj])
x(A.Z,[B.a0j,B.al9,B.aGH,B.Gi,B.asr])
x(A.cI,[B.bVy,B.dpF,B.dpz,B.dpS,B.dpR,B.cVb,B.cVk])
x(A.Y,[B.BM,B.Tr,B.BA])
x(A.a6,[B.an2,B.amE,B.amd])
w(B.aMo,A.cP)
w(B.akp,A.wo)
w(B.bVE,A.UM)})()
A.bE(b.typeUniverse,JSON.parse('{"Tr":{"Y":[],"m":[]},"BA":{"Y":[],"m":[]},"a0j":{"Z":[],"m":[]},"al9":{"Z":[],"m":[]},"aGH":{"Z":[],"m":[]},"Gi":{"Z":[],"m":[]},"BM":{"Y":[],"m":[]},"an2":{"a6":["BM"]},"amE":{"a6":["Tr"]},"amd":{"a6":["BA"]},"asr":{"Z":[],"m":[]},"aMo":{"cP":[],"bX":[],"m":[]},"akp":{"av":[],"cQ":["av"],"aw":[],"c4":[]},"ekk":{"hj":[],"cJ":[],"cO":[],"m":[]}}'))
var y=(function rtii(){var x=A.J
return{_:x("ekk"),k:x("aD"),w:x("mV"),G:x("q<mV>"),R:x("q<Xk>"),X:x("q<rX<c>>"),F:x("q<fO>"),s:x("q<c>"),p:x("q<m>"),a:x("L<mV>"),K:x("L<Xk>"),f:x("U<@,@>"),l:x("d4"),t:x("Xk"),N:x("c"),O:x("z<c>"),q:x("fl"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.JE=new A.as(C.o,2,C.C,-1)
D.b3K=new A.O(12,10,12,12)
D.b4_=new A.O(14,10,14,9)
D.b55=new A.O(16,8,16,96)
D.brZ=new A.a4(C.cL,null,C.a4,null,null,null)
D.bsa=new A.a4(A4.yt,null,null,null,null,null)
D.bts=new A.a4(C.DI,null,C.a5,null,null,null)
D.bvF=new A.a4(W.NM,null,null,null,null,null)
D.bxt=new A.a4(Z.uT,52,C.o,null,null,null)
D.bxG=new A.a4(V.dn,18,null,null,null,null)
D.dA0=new A.X("abertos","Em aberto")
D.dxx=new A.X("aberto","Aberto")
D.dyE=new A.X("em_atendimento","Em atendimento")
D.dyk=new A.X("aguardando_usuario","Aguardando pessoa")
D.dzQ=new A.X("resolvido","Resolvido")
D.cfW=x([D.dA0,D.dxx,D.dyE,D.dyk,D.dzQ,A6.rG],A.J("q<+(c,c)>"))
D.cql=x(["aberto","em_atendimento","aguardando_usuario","resolvido","fechado"],y.s)
D.cuL=x([],y.G)
D.cuM=x([],y.R)
D.czG=x(["id,avatar_url,plano,is_premium,celular,whatsapp","id,avatar_url,plano,is_premium,whatsapp","id,avatar_url,plano,is_premium","id,avatar_url,plano","id,avatar_url"],y.s)
D.cJb=x(["aberto","em_atendimento","aguardando_usuario","resolvido"],y.s)
D.d9l={resolvido:0,fechado:1}
D.w_=new A.c6(D.d9l,2,A.J("c6<c>"))
D.eem=new A.F("Erro ao enviar mensagem. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dPR=new A.ef(D.eem,null,null,null,null,null,null,null,null,null,null,null,null,C.ac,!1,null,null,null,C.t,null)
D.ejX=new A.F("Erro ao abrir chamado. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dPV=new A.ef(D.ejX,null,null,null,null,null,null,null,null,null,null,null,null,C.ac,!1,null,null,null,C.t,null)
D.ecI=new A.F("Preencha todos os campos",null,null,null,null,null,null,null,null,null,null)
D.dQv=new A.ef(D.ecI,null,null,null,null,null,null,null,null,null,null,null,null,C.ac,!1,null,null,null,C.t,null)
D.efN=new A.F("Erro ao mudar o status.",null,null,null,null,null,null,null,null,null,null)
D.dQE=new A.ef(D.efN,null,null,null,null,null,null,null,null,null,null,null,null,C.ac,!1,null,null,null,C.t,null)
D.Ac=new A.o(!0,C.a4,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXE=new A.o(!0,C.a5,null,"Barlow",null,null,15,C.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZg=new A.o(!0,C.a5,null,"Barlow",null,null,18,C.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_C=new A.o(!0,C.a5,null,"Barlow",null,null,12.5,C.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.I9=new A.o(!0,C.a5,null,"Barlow",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1X=new A.o(!0,C.a5,null,"Barlow",null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2H=new A.o(!0,C.a5,null,"Barlow",null,null,20,C.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e45=new A.o(!0,C.a5,null,"Barlow",null,null,16.5,C.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ax0=new A.o(!0,C.a4,null,"Barlow",null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ax3=new A.o(!0,C.a5,null,"Barlow",null,null,null,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eap=new A.F("Mensagem",null,D.ax3,null,null,null,null,null,null,null,null)
D.ebp=new A.F("Novo chamado",null,null,null,null,null,null,null,null,null,null)
D.ees=new A.F("Assunto",null,D.ax3,null,null,null,null,null,null,null,null)
D.e96=new A.o(!0,C.a4,null,"Barlow",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egl=new A.F("Voc\xea recebe um e-mail confirmando o chamado e outro quando a equipe responder.",null,D.e96,C.I,null,null,null,null,null,null,null)
D.ekh=new A.F("Abrir chamado",null,null,null,null,null,null,null,null,null,null)
D.e3s=new A.o(!0,C.a4,null,"Barlow",null,null,12,C.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eku=new A.F("Triagem interna",null,D.e3s,null,null,null,null,null,null,null,null)
D.f8q=new A.z("suporte-busca",y.O)
D.far=new A.z("suporte-campo-mensagem",y.O)
D.feG=new A.z("suporte-enviar-mensagem",y.O)
D.feH=new A.z("suporte-novo-chamado",y.O)
D.fiw=new B.a0j("Novo chamado","A equipe responde nesta conversa",null,null,null)})()};
(a=>{a["MVsN42x+d6hTknrwC8bhRUgzef8="]=a.current})($__dart_deferred_initializers__);