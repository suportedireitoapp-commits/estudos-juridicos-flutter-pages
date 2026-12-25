((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,K,L,M,E,F,N,O,C={
dLj(d,e){var x,w=C.Gw(d)
if(w==null)return!1
x=e.d0(w).a
return x>=-6e7&&x<=3e8},
dMC(d){var x,w,v=A.b.q(d).toLowerCase()
if(v.length===0||v==="/")return"In\xedcio"
if(A.b.O(v,"/admin-clientes"))return"Admin, Clientes"
if(A.b.O(v,"/admin-cadastros"))return"Admin, Cadastro"
if(A.b.O(v,"/admin"))return"\xc1rea Admin"
if(A.b.O(v,"/vade-mecum")||A.b.O(v,"/leis"))return"Vade Mecum"
if(A.b.O(v,"/aulas"))return"Aulas Interativas"
if(A.b.O(v,"/biblioteca"))return"Biblioteca"
if(A.b.O(v,"/tutoriais"))return"Tutoriais"
if(A.b.O(v,"/praticar")||A.b.O(v,"/questoes")||A.b.O(v,"/flashcards")||A.b.O(v,"/simulados")||A.b.O(v,"/licoes"))return"Praticar"
if(A.b.O(v,"/chat"))return"Chat Jur\xeddico"
if(A.b.O(v,"/me-explique")||A.b.O(v,"/professor"))return"Professor"
if(A.b.O(v,"/horus"))return"Horus"
if(A.b.O(v,"/dicionario"))return"Dicion\xe1rio Jur\xeddico"
if(A.b.O(v,"/mapas"))return"Mapas Mentais"
if(A.b.O(v,"/resumos"))return"Resumos"
if(A.b.O(v,"/audioaulas"))return"Audioaulas"
if(A.b.O(v,"/videoaulas"))return"Videoaulas"
if(A.b.O(v,"/pilulas"))return"P\xedlulas"
if(A.b.O(v,"/filmes"))return"Filmes Jur\xeddicos"
if(A.b.O(v,"/boletins"))return"Boletins"
if(A.b.O(v,"/noticias")||A.b.O(v,"/feed"))return"Not\xedcias"
if(A.b.O(v,"/blog"))return"Blog"
if(A.b.O(v,"/offline")||A.b.O(v,"/modo-offline"))return"Offline"
if(A.b.O(v,"/planos")||A.b.O(v,"/assinatura"))return"Planos"
if(A.b.O(v,"/perfil")||A.b.O(v,"/conta"))return"Conta"
if(A.b.O(v,"/configuracoes"))return"Configura\xe7\xf5es"
if(A.b.O(v,"/buscar"))return"Busca"
if(A.b.O(v,"/desktop"))return"Desktop"
x=B.R("^/+",!0,!1,!1,!1)
w=A.c.gN(B.a6(v,x,"").split("/"))
if(w.length===0)return"In\xedcio"
return new B.aa(B.a(B.a6(w,"-"," ").split(" "),y.s),new C.dMD(),y.e).a3(0," ")},
dVV(d){var x,w,v,u,t=Math.max(0,A.m.ac(d))
if(t<60)return B.n(t)+" s"
x=A.m.ah(t,60)
if(x<60)return""+x+" min"
w=A.m.ah(x,60)
v=A.m.a4(x,60)
u=""+w
return v===0?u+"h":u+"h "+v+"min"},
a2Z(d){if(y.P.b(d))return d
if(y.f.b(d))return J.mk(d,new C.dBf(),y.N,y.z)
return B.H(y.N,y.z)},
a2Y(d){var x
if(!y.j.b(d))return A.bk
x=J.bB(d,C.eJ2(),y.P)
x=B.G(x,x.$ti.i("at.E"))
x.$flags=1
return x},
ie(d){var x
if(typeof d=="number")return A.l.ac(d)
x=B.b7(B.n(d==null?"":d),null)
return x==null?0:x},
f2(d,e){var x=A.b.q(B.n(d==null?"":d))
return x.length===0||x==="null"?e:x},
Gw(d){var x
if(y.k.b(d))return d.hS()
x=B.en(B.n(d==null?"":d))
return x==null?null:x.hS()},
Cs(d){var x=C.Gw(d)
if(x==null)return"Sem registro"
return A.b.aN(A.m.n(x.gek()),2,"0")+"/"+A.b.aN(A.m.n(x.ge4()),2,"0")+"/"+x.gdV()+" \xe0s "+A.b.aN(A.m.n(x.gUO()),2,"0")+":"+A.b.aN(A.m.n(x.gVm()),2,"0")},
dUY(d,e){var x,w,v=C.Gw(d)
if(v==null)return"sem sinal"
x=e.d0(v).a
if(A.m.ah(x,1e6)<45)return"agora"
w=A.m.ah(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=A.m.ah(x,36e8)
if(w<24)return"h\xe1 "+w+"h"
return"h\xe1 "+A.m.ah(x,864e8)+" d"},
aYG(d){var x,w=J.P(d),v=C.f2(w.h(d,"nome"),"")
if(v.length!==0)return v
x=C.f2(w.h(d,"email"),"")
return A.b.k(x,"@")?A.c.gN(x.split("@")):"Sem nome"},
eFS(d){var x=A.b.dt(A.b.q(d),B.R("\\s+",!0,!1,!1,!1))
if(x.length===0||A.c.gN(x).length===0)return"?"
if(x.length===1)return A.c.gN(x)[0].toUpperCase()
return(A.c.gN(x)[0]+A.c.gam(x)[0]).toUpperCase()},
aYL(d){var x
switch(C.f2(d,"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
dBp(d){var x=B.n(d)
if(A.b.k(x,"PGRST202")||A.b.k(x,"404")||A.b.k(x,"Could not find the function"))return"A tabela de presen\xe7a e as fun\xe7\xf5es do Cadastro ainda n\xe3o foram ativadas no servidor. A migration 024 precisa rodar no banco do Estudos."
if(A.b.k(x,"admin_required")||A.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(A.b.k(x,"Failed host lookup")||A.b.k(x,"SocketException")||A.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os cadastros agora."},
TR(d,e){var x=0,w=B.l(y.P),v,u,t
var $async$TR=B.h(function(f,g){if(f===1)return B.i(g,w)
for(;;)switch(x){case 0:u=$.b_().b
u===$&&B.f()
t=C
x=3
return B.b(u.h1(d,e,y.z).aF(0,A.dX),$async$TR)
case 3:v=t.a2Z(g)
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$TR,w)},
e8t(d,e,f,g){var x=null,w=y.p
w=B.a([new B.dL(new C.dxY(d),"Voltar",x),A.U,B.Z(B.x(B.a([B.d(g,x,1,A.y,x,x,L.As,x,x,x),B.d(f,x,1,A.y,x,x,A0.bh,x,x,x)],w),A.n,x,A.al,A.e,0,A.i),1)],w)
A.c.v(w,e)
return B.r(x,new B.ac(x,68,B.M(w,A.j,x,A.d,A.e,0,x,x),x),A.h,x,x,A_.l2,x,x,x,x,A.cg,x,x,x)},
dMD:function dMD(){},
dBf:function dBf(){},
ajo:function ajo(d){this.a=d},
aPq:function aPq(d,e){var _=this
_.d=$
_.cl$=d
_.au$=e
_.c=_.a=null},
a0a:function a0a(d,e,f){this.c=d
this.d=e
this.a=f},
bVT:function bVT(){},
Gj:function Gj(d,e,f){this.c=d
this.d=e
this.a=f},
Sk:function Sk(d,e,f){this.c=d
this.d=e
this.a=f},
dxY:function dxY(d){this.a=d},
uM:function uM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aU7:function aU7(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=!1
_.c=_.a=null},
cXj:function cXj(d){this.a=d},
cXk:function cXk(d,e){this.a=d
this.b=e},
cXl:function cXl(d,e){this.a=d
this.b=e},
cXo:function cXo(d,e,f){this.a=d
this.b=e
this.c=f},
cXm:function cXm(d){this.a=d},
cXn:function cXn(d){this.a=d},
cXp:function cXp(d){this.a=d},
cXq:function cXq(d){this.a=d},
cXB:function cXB(d){this.a=d},
cXr:function cXr(d){this.a=d},
cXs:function cXs(){},
cXt:function cXt(){},
cXu:function cXu(){},
cXv:function cXv(){},
cXw:function cXw(){},
cXx:function cXx(){},
cXy:function cXy(){},
cXz:function cXz(d){this.a=d},
cXA:function cXA(d,e){this.a=d
this.b=e},
cXh:function cXh(d){this.a=d},
cXi:function cXi(d){this.a=d},
ap9:function ap9(){}},D,G,P,Q,H,R,S,T,U,V,I,W,X,Y,Z,A_,A0,A1,A2,A3,A4,A5,A6
J=c[1]
B=c[0]
A=c[2]
K=c[702]
L=c[251]
M=c[591]
E=c[232]
F=c[272]
N=c[311]
O=c[842]
C=a.updateHolder(c[114],C)
D=c[250]
G=c[310]
P=c[235]
Q=c[825]
H=c[246]
R=c[264]
S=c[740]
T=c[238]
U=c[681]
V=c[431]
I=c[283]
W=c[268]
X=c[304]
Y=c[553]
Z=c[383]
A_=c[262]
A0=c[260]
A1=c[284]
A2=c[598]
A3=c[992]
A4=c[903]
A5=c[640]
A6=c[253]
C.ajo.prototype={
K(){return new C.aPq(null,null)}}
C.aPq.prototype={
a2(){var x,w=this
w.a7()
x=B.cu(null,Z.iE,null,1,null,w)
w.d!==$&&B.c_()
w.d=x},
b6(){this.bL()
this.avi()},
b2(d){this.be(d)
this.avi()},
avi(){var x,w,v=this
v.a.toString
x=v.c
x.toString
x=B.ab(x,A.aw,y.w).w
if(x.ax){x=v.d
x===$&&B.f()
x.aX(0)
x.sB(0,1)}else{x=v.d
x===$&&B.f()
w=x.r
if(!(w!=null&&w.a!=null))x.wR(0,!0)}},
p(){var x=this.d
x===$&&B.f()
x.p()
this.b62()},
A(d){var x,w,v=null,u=B.ab(d,A.aw,y.w).w
this.a.toString
x=B.r(v,v,A.h,v,v,new B.u(A.bu,v,v,v,v,v,A.ae),v,10,v,v,v,v,v,10)
if(u.ax)return x
u=y.t
w=this.d
w===$&&B.f()
return new B.e6(new B.b1(w,new B.aZ(0.45,1,u),u.i("b1<bu.T>")),!1,x,v)}}
C.a0a.prototype={
A(d){var x,w,v,u,t,s,r=null,q=this.c,p=J.P(q),o=0
for(;;){if(!(o<5)){x=""
break}w=p.h(q,D.a69[o])
v=A.b.q(B.n(w==null?"":w))
u=v.length===0||v==="null"?"":v
if(A.b.O(u,"http")){x=u
break}++o}t=C.aYG(q)
q=B.n(p.h(q,"id"))
p=this.d
w=x.length===0
s=w?r:new B.oH(x,1,r,A.cj)
w=w?r:new C.bVT()
return P.Nt(A.aW,B.d(C.eFS(t),r,r,r,r,r,B.ae(r,r,A.a4,r,r,r,r,r,r,r,r,p*0.72,r,r,A.q,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),s,new B.z("admin-cadastro-avatar-"+q,y.O),w,p)}}
C.Gj.prototype={
A(d){var x=null,w=this.d,v=w.j(0.16),u=B.p(999),t=B.ah(w.j(0.55),1)
return B.r(x,B.d(this.c,x,x,x,x,x,B.ae(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.Y,x,x,!0,x,0.4,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.u(v,x,t,u,x,x,A.k),x,x,x,x,A.N_,x,x,x)}}
C.Sk.prototype={
A(d){var x=null,w=this.c
return B.aR(B.dJ(B.x(B.a([D.btI,A.a6,B.d(C.dBp(w),x,x,x,x,x,D.U9,A.I,x,x),A.X,B.d(B.n(w),x,3,A.y,x,x,A1.hA,A.I,x,x),A.K,H.d_(R.iK,x,A.cP,this.d,x)],y.p),A.j,x,A.d,A.E,0,A.i),x,A.H,x,A.cb,x,x,!1,A.B),x,x,x)}}
C.uM.prototype={
K(){return new C.aU7(A.bH)}}
C.aU7.prototype={
gR5(){var x=B.c9(this.a.c,y.N,y.z)
x.v(0,C.a2Z(J.w(this.d,"usuario")))
return x},
a2(){this.a7()
this.hg()},
hg(){var x=0,w=B.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$hg=B.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.c!=null)s.l(new C.cXj(s))
u=4
x=7
return B.b(C.TR("admin_dossie_usuario_estudos",B.a5(["p_user_id",C.f2(J.w(s.a.c,"id"),"")],y.N,y.z)),$async$hg)
case 7:o=e
r=o
if(s.c==null){x=1
break}s.l(new C.cXk(s,r))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=B.a0(m)
p=B.ak(m)
if(s.c==null){x=1
break}s.l(new C.cXl(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$hg,w)},
gaAt(){var x=this.gR5().h(0,"admin"),w=J.fF(x)
return w.u(x,!0)||w.u(x,1)||B.n(x).toLowerCase()==="true"||B.ve(C.f2(this.gR5().h(0,"email"),""))},
gbnK(){var x,w,v,u,t
try{v=$.b_().b
v===$&&B.f()
v=v.gaM().e.a
v=v==null?null:v.r
v=v==null?null:v.a
u=C.f2(J.w(this.a.c,"id"),"")
return v===u}catch(t){x=B.a0(t)
w=B.ak(t)
return!1}},
gZd(){var x=C.Gw(this.gR5().h(0,"banido_ate"))
return x!=null&&x.ig(new B.aK(Date.now(),0,!1))},
BG(d){return this.bkh(d)},
bkh(a0){var x=0,w=B.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$BG=B.h(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:g=r.gR5()
f=C.aYG(g)
e=C.f2(g.h(0,"email"),"sem e-mail")
switch(a0){case"ban":l="Banir esta conta?"
break
case"unban":l="Desbanir esta conta?"
break
default:l="Excluir esta conta?"
break}k=f+", "+e
switch(a0){case"ban":k+=", n\xe3o conseguir\xe1 entrar com este e-mail at\xe9 ser desbanido. As sess\xf5es atuais ser\xe3o encerradas no servidor."
break
case"unban":k+=", voltar\xe1 a poder entrar com este e-mail."
break
default:k+=", ser\xe1 exclu\xeddo de forma definitiva, junto com os dados ligados \xe0 conta. Registros que a lei obriga guardar podem ficar anonimizados. Esta a\xe7\xe3o n\xe3o tem volta."
break}j=r.c
j.toString
x=3
return B.b(B.lU(null,null,!0,null,new C.cXo(l,k,a0),j,null,!0,y.y),$async$BG)
case 3:if(a2!==!0||r.c==null){x=1
break}r.l(new C.cXp(r))
u=5
x=8
return B.b(C.TR("admin_gerenciar_usuario_estudos",B.a5(["p_user_id",C.f2(J.w(r.a.c,"id"),""),"p_acao",a0],y.N,y.z)),$async$BG)
case 8:i=a2
q=i
if(r.c==null){s=[1]
x=6
break}l=J.w(q,"mensagem")
p=null
switch(a0){case"ban":p="Conta banida."
break
case"unban":p="Conta desbanida."
break
default:p="Conta exclu\xedda."
break}o=C.f2(l,p)
r.c.a_(y.q).f.aJ(B.cI(null,null,null,null,null,A.v,null,B.d(o,null,null,null,null,null,null,null,null,null),null,A.a9,null,null,null,null,null,null,null,null,null,null))
x=a0==="delete"?9:11
break
case 9:p=r.c
p.toString
B.ad(p,!1).aH(!0)
x=10
break
case 11:x=12
return B.b(r.hg(),$async$BG)
case 12:case 10:s.push(7)
x=6
break
case 5:u=4
d=t.pop()
n=B.a0(d)
m=B.ak(d)
p=r.c
if(p==null){s=[1]
x=6
break}p.a_(y.q).f.aJ(B.cI(null,null,null,null,null,A.v,null,B.d("N\xe3o foi poss\xedvel concluir. "+C.dBp(n),null,null,null,null,null,null,null,null,null),null,A.a9,null,null,null,null,null,null,null,null,null,null))
s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.l(new C.cXq(r))
x=s.pop()
break
case 7:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$BG,w)},
A(d){var x=null,w=y.p
return B.by(x,A.L,B.ch(!1,B.x(B.a([C.e8t(d,B.a([B.b5(x,x,x,x,D.Es,x,x,new C.cXB(this),x,x,x,"Atualizar dossi\xea",x)],w),"Cadastro, presen\xe7a e m\xe9tricas","Usu\xe1rio"),B.Z(this.acU(),1)],w),A.j,x,A.d,A.e,0,A.i),A.W,!0),x,x,x)},
acU(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="ultimo_sinal_em",b2="areas_interesse",b3="interesses",b4="fontes_indisponiveis",b5="funcao_atual",b6="rota_atual",b7="N\xe3o informado",b8="criado_em",b9="categoria",c0="cliente_plano",c1="cliente_fim_em",c2="rotulo",c3="ultimo_em"
if(a9.f&&J.bE(a9.d))return W.fE
if(a9.e!=null&&J.bE(a9.d)){x=a9.e
x.toString
return new C.Sk(x,new C.cXr(a9),b0)}w=a9.gR5()
v=C.a2Z(J.w(a9.d,"metricas"))
u=new B.aK(Date.now(),0,!1)
x=w.h(0,"online_agora")
t=J.fF(x)
s=t.u(x,!0)||t.u(x,1)||B.n(x).toLowerCase()==="true"||C.dLj(w.h(0,b1),u)
r=C.f2(w.h(0,"celular"),C.f2(w.h(0,"whatsapp"),""))
x=y.j
q=x.b(w.h(0,b2))?J.bB(x.a(w.h(0,b2)),new C.cXs(),y.N).bE(0,new C.cXt()).a3(0,", "):C.f2(w.h(0,b2),"")
p=x.b(w.h(0,b3))?J.bB(x.a(w.h(0,b3)),new C.cXu(),y.N).bE(0,new C.cXv()).a3(0,", "):C.f2(w.h(0,b3),"")
o=C.a2Y(J.w(a9.d,"funcoes"))
n=C.a2Y(J.w(a9.d,"eventos"))
m=C.a2Z(J.w(a9.d,"assinatura"))
if(x.b(J.w(a9.d,b4))){x=J.bB(x.a(J.w(a9.d,b4)),new C.cXw(),y.N).bE(0,new C.cXx())
l=B.G(x,x.$ti.i("J.E"))}else l=A.t
x=B.p(18)
t=B.ah(A.a0,1)
k=y.p
j=B.a([new C.a0a(w,34,b0)],k)
if(s)j.push(D.RN)
i=B.a([B.d(C.aYG(w),b0,b0,b0,b0,b0,G.av4,b0,b0,b0)],k)
if(a9.gaAt())i.push(D.azS)
h=w.h(0,"premium")
g=J.fF(h)
if(g.u(h,!0)||g.u(h,1)||B.n(h).toLowerCase()==="true")i.push(D.Vd)
if(s)i.push(D.fmN)
if(a9.gZd())i.push(D.azT)
i=B.cs(A.az,i,A.fm,b0,5,6)
h=B.d(C.f2(w.h(0,"email"),"Sem e-mail"),b0,b0,b0,b0,b0,N.hB,b0,b0,b0)
x=B.r(b0,B.cs(A.az,B.a([new B.aN(A.V,b0,A.a_,A.v,j,b0),new B.b4(D.aHM,B.x(B.a([i,I.eO,h,I.eO,B.d(s?"Agora em "+C.f2(w.h(0,b5),C.dMC(C.f2(w.h(0,b6),""))):"\xdaltimo sinal "+C.dUY(w.h(0,b1),u),b0,b0,b0,b0,b0,A.hV,b0,b0,b0)],k),A.n,b0,A.d,A.e,0,A.i),b0)],k),A.fm,b0,14,16),A.h,b0,b0,new B.u(A.x,b0,t,x,b0,b0,A.k),b0,b0,b0,b0,A.el,b0,b0,1/0)
t=J.P(v)
j=a9.bs1(B.a([new B.aG("Tempo hoje",C.dVV(C.ie(t.h(v,"segundos_hoje"))),A.ny),new B.aG("Entradas hoje",""+C.ie(t.h(v,"acessos_hoje")),M.Eh),new B.aG("Tempo em 30 dias",C.dVV(C.ie(t.h(v,"segundos_30d"))),A.jP),new B.aG("Dias ativos em 30 dias",""+C.ie(t.h(v,"dias_ativos_30d")),A5.Eb),new B.aG("Quest\xf5es respondidas",""+C.ie(t.h(v,"questoes_respondidas")),A.nx),new B.aG("Acertos em quest\xf5es",""+C.ie(t.h(v,"questoes_acertos")),A.d5),new B.aG("Flashcards revisados",""+C.ie(t.h(v,"flashcards_revisados")),A.mi),new B.aG("Sess\xf5es de estudo",""+C.ie(t.h(v,"sessoes_estudo")),A.ch),new B.aG("Favoritos",""+C.ie(t.h(v,"favoritos")),A.c3),new B.aG("Grifos",""+C.ie(t.h(v,"grifos")),A.nv),new B.aG("Anota\xe7\xf5es",""+C.ie(t.h(v,"anotacoes")),A.oY),new B.aG("Mapas favoritos",""+C.ie(t.h(v,"mapas_favoritos")),A.ic)],y.c))
i=a9.i5("E-mail",w.h(0,"email"))
h=a9.i5("Celular ou WhatsApp",r.length===0?b7:r)
g=a9.i5("Origem da conta",C.aYL(w.h(0,"provider")))
f=a9.i5("Cadastro",C.Cs(w.h(0,b8)))
e=a9.i5("\xdaltimo login",C.Cs(w.h(0,"ultimo_acesso_em")))
d=a9.i5("Momento escolhido",C.f2(w.h(0,"persona_label"),C.f2(w.h(0,b9),b7)))
a0=a9.i5("Categoria",C.f2(w.h(0,b9),b7))
a1=a9.i5("G\xeanero informado",C.f2(w.h(0,"genero"),b7))
a2=a9.i5("Faixa et\xe1ria",C.f2(w.h(0,"faixa_etaria"),b7))
a3=a9.i5("Dor principal",C.f2(w.h(0,"dor_label"),b7))
a4=a9.i5("\xc1reas de interesse",q.length===0?b7:q)
i=a9.a3q("Cadastro e triagem",B.a([i,h,g,f,e,d,a0,a1,a2,a3,a4,a9.i5("Interesses",p.length===0?b7:p),a9.i5("Triagem respondida em",C.Cs(w.h(0,"triagem_em")))],k))
h=a9.i5("Fun\xe7\xe3o atual",C.f2(w.h(0,b5),C.dMC(C.f2(w.h(0,b6),""))))
g=a9.i5("Primeiro acesso hoje",C.Cs(t.h(v,"primeiro_acesso_hoje")))
t=a9.i5("\xdaltimo acesso hoje",C.Cs(t.h(v,"ultimo_acesso_hoje")))
f=w.h(0,"premium")
e=J.fF(f)
d=a9.i5("Plano",e.u(f,!0)||e.u(f,1)||B.n(f).toLowerCase()==="true"||C.f2(w.h(0,c0),"").length!==0?C.f2(w.h(0,c0),C.f2(w.h(0,"plano"),"Premium")):"Gratuito")
a0=J.P(m)
a1=a9.i5("Situa\xe7\xe3o do plano",C.f2(w.h(0,"cliente_status"),C.f2(a0.h(m,"status"),C.f2(w.h(0,"plano_status"),"Sem assinatura"))))
a2=w.h(0,"cliente_inicio_em")
f=a2==null?a0.h(m,"inicio_em"):a2
f=a9.i5("In\xedcio do plano",C.Cs(f==null?w.h(0,"plano_inicio_em"):f))
if(A.b.k(C.f2(w.h(0,c0),"").toLowerCase(),"vital"))e="Sem renova\xe7\xe3o, vital\xedcio"
else{e=w.h(0,"cliente_renovacao_em")
if(e==null)e=w.h(0,c1)
e=C.Cs(e==null?a0.h(m,"fim_em"):e)}e=a9.i5("Renova\xe7\xe3o",e)
a2=w.h(0,c1)
t=B.a([h,g,t,d,a1,f,e,a9.i5("Fim do per\xedodo",C.Cs(a2==null?a0.h(m,"fim_em"):a2)),a9.i5("Origem do plano",C.f2(w.h(0,"cliente_origem"),C.f2(a0.h(m,"origem"),b7)))],k)
if(o.length!==0)t.push(a9.i5("Fun\xe7\xe3o mais acessada",C.f2(J.w(A.c.gN(o),c2),"Fun\xe7\xe3o")+", "+C.ie(J.w(A.c.gN(o),"acessos"))+" acessos"))
x=B.a([x,A.K,j,A.K,i,A.K,a9.a3q("Presen\xe7a e plano",t)],k)
if(o.length!==0){t=B.a([],k)
for(j=o.length,a5=0;a5<o.length;o.length===j||(0,B.I)(o),++a5){a6=o[a5]
i=J.P(a6)
h=i.h(a6,c2)
a7=A.b.q(B.n(h==null?"":h))
h=a7.length===0||a7==="null"?"Fun\xe7\xe3o":a7
g=C.ie(i.h(a6,"acessos"))
i=C.Gw(i.h(a6,c3))==null?"":", \xfaltimo "+C.Cs(i.h(a6,c3))
t.push(a9.i5(h,""+g+" acessos"+i))}A.c.v(x,B.a([A.K,a9.a3q("Fun\xe7\xf5es mais usadas",t)],k))}if(n.length!==0){t=B.a([],k)
for(j=n.length,i=y.s,h=y.U,a5=0;a5<n.length;n.length===j||(0,B.I)(n),++a5){a8=n[a5]
g=J.P(a8)
f=g.h(a8,c2)
a7=A.b.q(B.n(f==null?"":f))
f=a7.length===0||a7==="null"?"Atividade":a7
e=C.Cs(g.h(a8,b8))
g=g.h(a8,"detalhe")
a7=A.b.q(B.n(g==null?"":g))
t.push(a9.i5(f,new B.S(B.a([e,a7.length===0||a7==="null"?"":a7],i),new C.cXy(),h).a3(0," \xb7 ")))}A.c.v(x,B.a([A.K,a9.a3q("Atividade recente",t)],k))}if(l.length!==0){t=B.p(16)
j=B.ah(A.ai.j(0.55),1)
A.c.v(x,B.a([A.K,B.r(b0,B.d("Fontes ainda n\xe3o ativadas no servidor: "+A.c.a3(l,", ")+". Elas n\xe3o foram contadas como zero.",b0,b0,b0,b0,b0,D.U9,b0,b0,b0),A.h,b0,b0,new B.u(A.x,b0,j,t,b0,b0,A.k),b0,b0,b0,b0,A.bd,b0,b0,1/0)],k))}x.push(A.aI)
x.push(a9.bai())
return B.bn(!0,b0,B.a([B.aR(new B.b4(A4.Wn,B.x(x,A.n,b0,A.d,A.e,0,A.i),b0),b0,b0,b0)],k),b0,b0,X.hp,b0,b0,A.B,!1)},
bs1(d){return B.dk(new C.cXz(d))},
a3q(d,e){var x=null,w=B.p(16),v=B.ah(A.a0,1),u=B.a([B.d(d,x,x,x,x,x,F.t4,x,x,x),A.M],y.p)
A.c.v(u,e)
return B.r(x,B.x(u,A.n,x,A.d,A.e,0,A.i),A.h,x,x,new B.u(A.x,x,v,w,x,x,A.k),x,x,x,x,A.ac,x,x,1/0)},
i5(d,e){return new B.B(Q.Mr,B.dk(new C.cXA(d,C.f2(e,"N\xe3o informado"))),null)},
bai(){var x,w=this,v=null,u=w.gaAt()||w.gbnK(),t=B.p(16),s=B.ah(A.o.j(0.5),1),r=B.d(u?"Conta de administrador ou a sua pr\xf3pria conta n\xe3o pode ser banida nem exclu\xedda por aqui.":"Banir impede entrar com este e-mail e pode ser desfeito. Excluir \xe9 definitivo.",v,v,v,v,v,D.dXq,v,v,v),q=!u,p=!q||w.r?v:new C.cXh(w),o=B.al(w.gZd()?D.bo6:G.a1H,v,v,v,v,v)
p=B.fi(o,D.fbC,B.d(w.gZd()?"Desbanir conta":"Banir conta",v,v,v,v,v,v,v,v,v),p,v)
o=B.bP(A.o,v,v,v,v,v,v,v,v,v,v,v,v,v)
q=!q||w.r?v:new C.cXi(w)
x=y.p
return B.r(v,B.x(B.a([D.ee8,A.ah,r,A.a6,B.cs(A.az,B.a([p,H.d_(w.r?Y.zY:A2.yG,D.f7h,D.eho,q,o)],x),A.aM,v,10,10)],x),A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.u(A.x,v,s,t,v,v,A.k),v,v,v,v,A.ac,v,v,1/0)}}
C.ap9.prototype={
p(){var x=this,w=x.au$
if(w!=null)w.W(0,x.gcU())
x.au$=null
x.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
var z=a.updateTypes(["hU(D)","U<c,@>(Q?)"])
C.dMD.prototype={
$1(d){return d.length===0?d:d[0].toUpperCase()+A.b.az(d,1)},
$S:7}
C.dBf.prototype={
$2(d,e){return new B.aV(B.n(d),e,y.I)},
$S:221}
C.bVT.prototype={
$2(d,e){},
$S:76}
C.dxY.prototype={
$0(){return B.ny(this.a,null)},
$S:0}
C.cXj.prototype={
$0(){var x=this.a
x.f=!0
x.e=null},
$S:0}
C.cXk.prototype={
$0(){var x=this.a
x.d=this.b
x.f=!1},
$S:0}
C.cXl.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.cXo.prototype={
$1(d){var x=null,w=B.d(this.a,x,x,x,x,x,x,x,x,x),v=B.d(this.b,x,x,x,x,x,x,x,x,x),u=B.dr(U.o_,x,x,x,new C.cXm(d),x,x),t=this.c,s=B.bP(t==="unban"?A.aj:A.o,x,x,x,x,x,x,x,x,x,x,x,x,x)
switch(t){case"ban":t="Banir conta"
break
case"unban":t="Desbanir conta"
break
default:t="Excluir definitivamente"
break}return T.nC(B.a([u,B.cp(B.d(t,x,x,x,x,x,x,x,x,x),x,new C.cXn(d),s)],y.p),x,v,x,x,w)},
$S:z+0}
C.cXm.prototype={
$0(){B.ad(this.a,!1).aH(!1)
return null},
$S:0}
C.cXn.prototype={
$0(){B.ad(this.a,!1).aH(!0)
return null},
$S:0}
C.cXp.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cXq.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cXB.prototype={
$0(){this.a.hg()
return null},
$S:0}
C.cXr.prototype={
$0(){this.a.hg()
return null},
$S:0}
C.cXs.prototype={
$1(d){return A.b.q(B.n(d))},
$S:24}
C.cXt.prototype={
$1(d){return d.length!==0},
$S:1}
C.cXu.prototype={
$1(d){return A.b.q(B.n(d))},
$S:24}
C.cXv.prototype={
$1(d){return d.length!==0},
$S:1}
C.cXw.prototype={
$1(d){return A.b.q(B.n(d))},
$S:24}
C.cXx.prototype={
$1(d){return d.length!==0},
$S:1}
C.cXy.prototype={
$1(d){return d.length!==0},
$S:1}
C.cXz.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
if(o>=760)x=4
else x=o>=480?3:2
w=(o-(x-1)*10)/x
o=y.p
v=B.a([],o)
for(u=this.a,t=0;t<12;++t){s=u[t]
r=new B.ap(16,16)
q=new B.as(A.a0,1,A.D,-1)
v.push(new B.ac(w,p,B.r(p,B.x(B.a([B.al(s.c,A.bV,p,p,p,21),V.fj,B.d(s.b,p,2,p,p,p,K.Is,p,p,p),A.cB,B.d(s.a,p,2,p,p,p,D.e_f,p,p,p)],o),A.n,p,A.d,A.e,0,A.i),A.h,p,O.Wp,new B.u(A.x,p,new B.bq(q,q,q,q),new B.ay(r,r,r,r),p,p,A.k),p,p,p,p,A.ur,p,p,p),p))}return B.cs(A.az,v,A.aM,p,10,10)},
$S:100}
C.cXA.prototype={
$2(d,e){var x=this,w=null
if(e.b<520)return B.x(B.a([B.d(x.a,w,w,w,w,w,A6.t6,w,w,w),A.cB,E.jo(x.b,w,w,D.aw8,w)],y.p),A.n,w,A.d,A.e,0,A.i)
return B.M(B.a([new B.ac(210,w,B.d(x.a,w,w,w,w,w,A3.awc,w,w,w),w),B.Z(E.jo(x.b,w,w,D.aw8,w),1)],y.p),A.n,w,A.d,A.e,0,w,w)},
$S:134}
C.cXh.prototype={
$0(){var x=this.a
x.BG(x.gZd()?"unban":"ban")
return null},
$S:0}
C.cXi.prototype={
$0(){this.a.BG("delete")
return null},
$S:0};(function aliases(){var x=C.ap9.prototype
x.b62=x.p})();(function installTearOffs(){var x=a._static_1
x(C,"eJ2","a2Z",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.c0,[C.dMD,C.cXo,C.cXs,C.cXt,C.cXu,C.cXv,C.cXw,C.cXx,C.cXy])
w(B.cK,[C.dBf,C.bVT,C.cXz,C.cXA])
w(B.X,[C.ajo,C.uM])
w(B.a7,[C.ap9,C.aU7])
v(C.aPq,C.ap9)
w(B.a_,[C.a0a,C.Gj,C.Sk])
w(B.ck,[C.dxY,C.cXj,C.cXk,C.cXl,C.cXm,C.cXn,C.cXp,C.cXq,C.cXB,C.cXr,C.cXh,C.cXi])
x(C.ap9,B.er)})()
B.bF(b.typeUniverse,JSON.parse('{"ajo":{"X":[],"m":[]},"uM":{"X":[],"m":[]},"aPq":{"a7":["ajo"]},"a0a":{"a_":[],"m":[]},"Gj":{"a_":[],"m":[]},"Sk":{"a_":[],"m":[]},"aU7":{"a7":["uM"]}}'))
var y=(function rtii(){var x=B.K
return{k:x("aK"),c:x("q<+(c,c,ag)>"),s:x("q<c>"),p:x("q<m>"),j:x("L<@>"),I:x("aV<c,@>"),P:x("U<c,@>"),f:x("U<@,@>"),e:x("aa<c,c>"),w:x("d5"),N:x("c"),t:x("aZ<V>"),O:x("z<c>"),U:x("S<c>"),q:x("ff"),y:x("C"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aHM=new B.az(220,1/0,0,1/0)
D.bo6=new B.ag(61846,"MaterialIcons",!1)
D.Es=new B.a4(S.hr,null,A.a5,null,null,null)
D.btI=new B.a4(A.lo,42,A.bV,null,null,null)
D.a69=x(["avatar_url","foto_url","photo_url","picture","avatar"],y.s)
D.azG=new C.ajo(null)
D.RN=new B.dV(null,null,0,0,null,null,D.azG,null)
D.dXq=new B.t(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_f=new B.t(!0,A.a5,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aw8=new B.t(!0,A.a4,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.U9=new B.t(!0,A.a4,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ee8=new B.E("Gerenciar conta",null,F.t4,null,null,null,null,null,null,null,null)
D.eho=new B.E("Excluir conta",null,null,null,null,null,null,null,null,null,null)
D.f7h=new B.z("admin-usuario-excluir",y.O)
D.fbC=new B.z("admin-usuario-banir",y.O)
D.fmN=new C.Gj("ONLINE AGORA",A.bu,null)
D.Vd=new C.Gj("PREMIUM",A.ai,null)
D.azS=new C.Gj("ADMIN",A.o,null)
D.azT=new C.Gj("BANIDO",A.cu,null)})()};
(a=>{a["iaT2ukLHbjS5dbKeFDVKHeb58J4="]=a.current})($__dart_deferred_initializers__);