((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,K,L,M,E,F,N,O,C={
dL0(d,e){var x,w=C.Gv(d)
if(w==null)return!1
x=e.d1(w).a
return x>=-6e7&&x<=3e8},
dMh(d){var x,w,v=A.b.q(d).toLowerCase()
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
x=B.T("^/+",!0,!1,!1,!1)
w=A.c.gN(B.a6(v,x,"").split("/"))
if(w.length===0)return"In\xedcio"
return new B.aa(B.a(B.a6(w,"-"," ").split(" "),y.s),new C.dMi(),y.e).a3(0," ")},
dVy(d){var x,w,v,u,t=Math.max(0,A.m.ac(d))
if(t<60)return B.n(t)+" s"
x=A.m.ah(t,60)
if(x<60)return""+x+" min"
w=A.m.ah(x,60)
v=A.m.a4(x,60)
u=""+w
return v===0?u+"h":u+"h "+v+"min"},
a2V(d){if(y.P.b(d))return d
if(y.f.b(d))return J.ml(d,new C.dAY(),y.N,y.z)
return B.H(y.N,y.z)},
a2U(d){var x
if(!y.j.b(d))return A.bk
x=J.bB(d,C.eIC(),y.P)
x=B.G(x,x.$ti.i("at.E"))
x.$flags=1
return x},
ie(d){var x
if(typeof d=="number")return A.l.ac(d)
x=B.b7(B.n(d==null?"":d),null)
return x==null?0:x},
f_(d,e){var x=A.b.q(B.n(d==null?"":d))
return x.length===0||x==="null"?e:x},
Gv(d){var x
if(y.k.b(d))return d.hR()
x=B.en(B.n(d==null?"":d))
return x==null?null:x.hR()},
Cr(d){var x=C.Gv(d)
if(x==null)return"Sem registro"
return A.b.aN(A.m.n(x.gek()),2,"0")+"/"+A.b.aN(A.m.n(x.ge3()),2,"0")+"/"+x.gdU()+" \xe0s "+A.b.aN(A.m.n(x.gUM()),2,"0")+":"+A.b.aN(A.m.n(x.gVk()),2,"0")},
dUC(d,e){var x,w,v=C.Gv(d)
if(v==null)return"sem sinal"
x=e.d1(v).a
if(A.m.ah(x,1e6)<45)return"agora"
w=A.m.ah(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=A.m.ah(x,36e8)
if(w<24)return"h\xe1 "+w+"h"
return"h\xe1 "+A.m.ah(x,864e8)+" d"},
aYA(d){var x,w=J.P(d),v=C.f_(w.h(d,"nome"),"")
if(v.length!==0)return v
x=C.f_(w.h(d,"email"),"")
return A.b.k(x,"@")?A.c.gN(x.split("@")):"Sem nome"},
eFr(d){var x=A.b.dl(A.b.q(d),B.T("\\s+",!0,!1,!1,!1))
if(x.length===0||A.c.gN(x).length===0)return"?"
if(x.length===1)return A.c.gN(x)[0].toUpperCase()
return(A.c.gN(x)[0]+A.c.gal(x)[0]).toUpperCase()},
aYF(d){var x
switch(C.f_(d,"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
dB7(d){var x=B.n(d)
if(A.b.k(x,"PGRST202")||A.b.k(x,"404")||A.b.k(x,"Could not find the function"))return"A tabela de presen\xe7a e as fun\xe7\xf5es do Cadastro ainda n\xe3o foram ativadas no servidor. A migration 024 precisa rodar no banco do Estudos."
if(A.b.k(x,"admin_required")||A.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(A.b.k(x,"Failed host lookup")||A.b.k(x,"SocketException")||A.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os cadastros agora."},
TQ(d,e){var x=0,w=B.l(y.P),v,u,t
var $async$TQ=B.h(function(f,g){if(f===1)return B.i(g,w)
for(;;)switch(x){case 0:u=$.b_().b
u===$&&B.f()
t=C
x=3
return B.b(u.h1(d,e,y.z).aF(0,A.dX),$async$TQ)
case 3:v=t.a2V(g)
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$TQ,w)},
e83(d,e,f,g){var x=null,w=y.p
w=B.a([new B.dL(new C.dxG(d),"Voltar",x),A.U,B.Z(B.x(B.a([B.d(g,x,1,A.x,x,x,L.Ao,x,x,x),B.d(f,x,1,A.x,x,x,A0.bh,x,x,x)],w),A.n,x,A.am,A.e,0,A.i),1)],w)
A.c.v(w,e)
return B.r(x,new B.ac(x,68,B.M(w,A.j,x,A.d,A.e,0,x,x),x),A.h,x,x,Z.l3,x,x,x,x,A.cg,x,x,x)},
dMi:function dMi(){},
dAY:function dAY(){},
ajl:function ajl(d){this.a=d},
aPk:function aPk(d,e){var _=this
_.d=$
_.ck$=d
_.au$=e
_.c=_.a=null},
a07:function a07(d,e,f){this.c=d
this.d=e
this.a=f},
bVF:function bVF(){},
Gi:function Gi(d,e,f){this.c=d
this.d=e
this.a=f},
Sj:function Sj(d,e,f){this.c=d
this.d=e
this.a=f},
dxG:function dxG(d){this.a=d},
uM:function uM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aU1:function aU1(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=!1
_.c=_.a=null},
cX2:function cX2(d){this.a=d},
cX3:function cX3(d,e){this.a=d
this.b=e},
cX4:function cX4(d,e){this.a=d
this.b=e},
cX7:function cX7(d,e,f){this.a=d
this.b=e
this.c=f},
cX5:function cX5(d){this.a=d},
cX6:function cX6(d){this.a=d},
cX8:function cX8(d){this.a=d},
cX9:function cX9(d){this.a=d},
cXk:function cXk(d){this.a=d},
cXa:function cXa(d){this.a=d},
cXb:function cXb(){},
cXc:function cXc(){},
cXd:function cXd(){},
cXe:function cXe(){},
cXf:function cXf(){},
cXg:function cXg(){},
cXh:function cXh(){},
cXi:function cXi(d){this.a=d},
cXj:function cXj(d,e){this.a=d
this.b=e},
cX0:function cX0(d){this.a=d},
cX1:function cX1(d){this.a=d},
ap6:function ap6(){}},D,G,P,Q,H,R,S,T,U,V,I,W,X,Y,Z,A_,A0,A1,A2,A3,A4,A5,A6
J=c[1]
B=c[0]
A=c[2]
K=c[702]
L=c[250]
M=c[590]
E=c[231]
F=c[271]
N=c[311]
O=c[842]
C=a.updateHolder(c[114],C)
D=c[249]
G=c[310]
P=c[234]
Q=c[825]
H=c[245]
R=c[263]
S=c[740]
T=c[237]
U=c[681]
V=c[431]
I=c[282]
W=c[267]
X=c[304]
Y=c[552]
Z=c[261]
A_=c[383]
A0=c[259]
A1=c[283]
A2=c[597]
A3=c[990]
A4=c[902]
A5=c[639]
A6=c[252]
C.ajl.prototype={
K(){return new C.aPk(null,null)}}
C.aPk.prototype={
a2(){var x,w=this
w.a7()
x=B.cu(null,A_.iE,null,1,null,w)
w.d!==$&&B.c_()
w.d=x},
b6(){this.bL()
this.avg()},
b2(d){this.be(d)
this.avg()},
avg(){var x,w,v=this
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
if(!(w!=null&&w.a!=null))x.wS(0,!0)}},
p(){var x=this.d
x===$&&B.f()
x.p()
this.b62()},
A(d){var x,w,v=null,u=B.ab(d,A.aw,y.w).w
this.a.toString
x=B.r(v,v,A.h,v,v,new B.u(A.bu,v,v,v,v,v,A.ad),v,10,v,v,v,v,v,10)
if(u.ax)return x
u=y.t
w=this.d
w===$&&B.f()
return new B.e6(new B.b1(w,new B.aZ(0.45,1,u),u.i("b1<bu.T>")),!1,x,v)}}
C.a07.prototype={
A(d){var x,w,v,u,t,s,r=null,q=this.c,p=J.P(q),o=0
for(;;){if(!(o<5)){x=""
break}w=p.h(q,D.a68[o])
v=A.b.q(B.n(w==null?"":w))
u=v.length===0||v==="null"?"":v
if(A.b.O(u,"http")){x=u
break}++o}t=C.aYA(q)
q=B.n(p.h(q,"id"))
p=this.d
w=x.length===0
s=w?r:new B.oH(x,1,r,A.cj)
w=w?r:new C.bVF()
return P.Nt(A.aW,B.d(C.eFr(t),r,r,r,r,r,B.af(r,r,A.a4,r,r,r,r,r,r,r,r,p*0.72,r,r,A.q,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),s,new B.z("admin-cadastro-avatar-"+q,y.O),w,p)}}
C.Gi.prototype={
A(d){var x=null,w=this.d,v=w.j(0.16),u=B.p(999),t=B.ah(w.j(0.55),1)
return B.r(x,B.d(this.c,x,x,x,x,x,B.af(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.Y,x,x,!0,x,0.4,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.u(v,x,t,u,x,x,A.k),x,x,x,x,A.MS,x,x,x)}}
C.Sj.prototype={
A(d){var x=null,w=this.c
return B.aR(B.dz(B.x(B.a([D.btM,A.a6,B.d(C.dB7(w),x,x,x,x,x,D.U3,A.I,x,x),A.X,B.d(B.n(w),x,3,A.x,x,x,A1.hz,A.I,x,x),A.K,H.d_(R.iK,x,A.cP,this.d,x)],y.p),A.j,x,A.d,A.F,0,A.i),x,A.G,x,A.cb,x,x,!1,A.B),x,x,x)}}
C.uM.prototype={
K(){return new C.aU1(A.bH)}}
C.aU1.prototype={
gR3(){var x=B.c9(this.a.c,y.N,y.z)
x.v(0,C.a2V(J.w(this.d,"usuario")))
return x},
a2(){this.a7()
this.hg()},
hg(){var x=0,w=B.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$hg=B.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.c!=null)s.l(new C.cX2(s))
u=4
x=7
return B.b(C.TQ("admin_dossie_usuario_estudos",B.a5(["p_user_id",C.f_(J.w(s.a.c,"id"),"")],y.N,y.z)),$async$hg)
case 7:o=e
r=o
if(s.c==null){x=1
break}s.l(new C.cX3(s,r))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=B.a1(m)
p=B.ak(m)
if(s.c==null){x=1
break}s.l(new C.cX4(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$hg,w)},
gaAr(){var x=this.gR3().h(0,"admin"),w=J.fF(x)
return w.u(x,!0)||w.u(x,1)||B.n(x).toLowerCase()==="true"||B.ve(C.f_(this.gR3().h(0,"email"),""))},
gbnL(){var x,w,v,u,t
try{v=$.b_().b
v===$&&B.f()
v=v.gaM().e.a
v=v==null?null:v.r
v=v==null?null:v.a
u=C.f_(J.w(this.a.c,"id"),"")
return v===u}catch(t){x=B.a1(t)
w=B.ak(t)
return!1}},
gZc(){var x=C.Gv(this.gR3().h(0,"banido_ate"))
return x!=null&&x.iC(new B.aL(Date.now(),0,!1))},
BG(d){return this.bki(d)},
bki(a0){var x=0,w=B.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$BG=B.h(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:g=r.gR3()
f=C.aYA(g)
e=C.f_(g.h(0,"email"),"sem e-mail")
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
return B.b(B.lV(null,null,!0,null,new C.cX7(l,k,a0),j,null,!0,y.y),$async$BG)
case 3:if(a2!==!0||r.c==null){x=1
break}r.l(new C.cX8(r))
u=5
x=8
return B.b(C.TQ("admin_gerenciar_usuario_estudos",B.a5(["p_user_id",C.f_(J.w(r.a.c,"id"),""),"p_acao",a0],y.N,y.z)),$async$BG)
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
break}o=C.f_(l,p)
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
n=B.a1(d)
m=B.ak(d)
p=r.c
if(p==null){s=[1]
x=6
break}p.a_(y.q).f.aJ(B.cI(null,null,null,null,null,A.v,null,B.d("N\xe3o foi poss\xedvel concluir. "+C.dB7(n),null,null,null,null,null,null,null,null,null),null,A.a9,null,null,null,null,null,null,null,null,null,null))
s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.l(new C.cX9(r))
x=s.pop()
break
case 7:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$BG,w)},
A(d){var x=null,w=y.p
return B.by(x,A.L,B.ch(!1,B.x(B.a([C.e83(d,B.a([B.b5(x,x,x,x,D.En,x,x,new C.cXk(this),x,x,x,"Atualizar dossi\xea",x)],w),"Cadastro, presen\xe7a e m\xe9tricas","Usu\xe1rio"),B.Z(this.acU(),1)],w),A.j,x,A.d,A.e,0,A.i),A.W,!0),x,x,x)},
acU(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="ultimo_sinal_em",b2="areas_interesse",b3="interesses",b4="fontes_indisponiveis",b5="funcao_atual",b6="rota_atual",b7="N\xe3o informado",b8="criado_em",b9="categoria",c0="cliente_plano",c1="cliente_fim_em",c2="rotulo",c3="ultimo_em"
if(a9.f&&J.bF(a9.d))return W.fE
if(a9.e!=null&&J.bF(a9.d)){x=a9.e
x.toString
return new C.Sj(x,new C.cXa(a9),b0)}w=a9.gR3()
v=C.a2V(J.w(a9.d,"metricas"))
u=new B.aL(Date.now(),0,!1)
x=w.h(0,"online_agora")
t=J.fF(x)
s=t.u(x,!0)||t.u(x,1)||B.n(x).toLowerCase()==="true"||C.dL0(w.h(0,b1),u)
r=C.f_(w.h(0,"celular"),C.f_(w.h(0,"whatsapp"),""))
x=y.j
q=x.b(w.h(0,b2))?J.bB(x.a(w.h(0,b2)),new C.cXb(),y.N).bE(0,new C.cXc()).a3(0,", "):C.f_(w.h(0,b2),"")
p=x.b(w.h(0,b3))?J.bB(x.a(w.h(0,b3)),new C.cXd(),y.N).bE(0,new C.cXe()).a3(0,", "):C.f_(w.h(0,b3),"")
o=C.a2U(J.w(a9.d,"funcoes"))
n=C.a2U(J.w(a9.d,"eventos"))
m=C.a2V(J.w(a9.d,"assinatura"))
if(x.b(J.w(a9.d,b4))){x=J.bB(x.a(J.w(a9.d,b4)),new C.cXf(),y.N).bE(0,new C.cXg())
l=B.G(x,x.$ti.i("J.E"))}else l=A.t
x=B.p(18)
t=B.ah(A.a0,1)
k=y.p
j=B.a([new C.a07(w,34,b0)],k)
if(s)j.push(D.RG)
i=B.a([B.d(C.aYA(w),b0,b0,b0,b0,b0,G.av6,b0,b0,b0)],k)
if(a9.gaAr())i.push(D.azV)
h=w.h(0,"premium")
g=J.fF(h)
if(g.u(h,!0)||g.u(h,1)||B.n(h).toLowerCase()==="true")i.push(D.V7)
if(s)i.push(D.fmG)
if(a9.gZc())i.push(D.azW)
i=B.cs(A.az,i,A.fm,b0,5,6)
h=B.d(C.f_(w.h(0,"email"),"Sem e-mail"),b0,b0,b0,b0,b0,N.hA,b0,b0,b0)
x=B.r(b0,B.cs(A.az,B.a([new B.aN(A.V,b0,A.a_,A.v,j,b0),new B.b2(D.aHO,B.x(B.a([i,I.eO,h,I.eO,B.d(s?"Agora em "+C.f_(w.h(0,b5),C.dMh(C.f_(w.h(0,b6),""))):"\xdaltimo sinal "+C.dUC(w.h(0,b1),u),b0,b0,b0,b0,b0,A.hV,b0,b0,b0)],k),A.n,b0,A.d,A.e,0,A.i),b0)],k),A.fm,b0,14,16),A.h,b0,b0,new B.u(A.y,b0,t,x,b0,b0,A.k),b0,b0,b0,b0,A.el,b0,b0,1/0)
t=J.P(v)
j=a9.bs1(B.a([new B.aG("Tempo hoje",C.dVy(C.ie(t.h(v,"segundos_hoje"))),A.ny),new B.aG("Entradas hoje",""+C.ie(t.h(v,"acessos_hoje")),M.Ec),new B.aG("Tempo em 30 dias",C.dVy(C.ie(t.h(v,"segundos_30d"))),A.jP),new B.aG("Dias ativos em 30 dias",""+C.ie(t.h(v,"dias_ativos_30d")),A5.E6),new B.aG("Quest\xf5es respondidas",""+C.ie(t.h(v,"questoes_respondidas")),A.nx),new B.aG("Acertos em quest\xf5es",""+C.ie(t.h(v,"questoes_acertos")),A.d4),new B.aG("Flashcards revisados",""+C.ie(t.h(v,"flashcards_revisados")),A.mh),new B.aG("Sess\xf5es de estudo",""+C.ie(t.h(v,"sessoes_estudo")),A.ch),new B.aG("Favoritos",""+C.ie(t.h(v,"favoritos")),A.c7),new B.aG("Grifos",""+C.ie(t.h(v,"grifos")),A.nv),new B.aG("Anota\xe7\xf5es",""+C.ie(t.h(v,"anotacoes")),A.oY),new B.aG("Mapas favoritos",""+C.ie(t.h(v,"mapas_favoritos")),A.ic)],y.c))
i=a9.i4("E-mail",w.h(0,"email"))
h=a9.i4("Celular ou WhatsApp",r.length===0?b7:r)
g=a9.i4("Origem da conta",C.aYF(w.h(0,"provider")))
f=a9.i4("Cadastro",C.Cr(w.h(0,b8)))
e=a9.i4("\xdaltimo login",C.Cr(w.h(0,"ultimo_acesso_em")))
d=a9.i4("Momento escolhido",C.f_(w.h(0,"persona_label"),C.f_(w.h(0,b9),b7)))
a0=a9.i4("Categoria",C.f_(w.h(0,b9),b7))
a1=a9.i4("G\xeanero informado",C.f_(w.h(0,"genero"),b7))
a2=a9.i4("Faixa et\xe1ria",C.f_(w.h(0,"faixa_etaria"),b7))
a3=a9.i4("Dor principal",C.f_(w.h(0,"dor_label"),b7))
a4=a9.i4("\xc1reas de interesse",q.length===0?b7:q)
i=a9.a3q("Cadastro e triagem",B.a([i,h,g,f,e,d,a0,a1,a2,a3,a4,a9.i4("Interesses",p.length===0?b7:p),a9.i4("Triagem respondida em",C.Cr(w.h(0,"triagem_em")))],k))
h=a9.i4("Fun\xe7\xe3o atual",C.f_(w.h(0,b5),C.dMh(C.f_(w.h(0,b6),""))))
g=a9.i4("Primeiro acesso hoje",C.Cr(t.h(v,"primeiro_acesso_hoje")))
t=a9.i4("\xdaltimo acesso hoje",C.Cr(t.h(v,"ultimo_acesso_hoje")))
f=w.h(0,"premium")
e=J.fF(f)
d=a9.i4("Plano",e.u(f,!0)||e.u(f,1)||B.n(f).toLowerCase()==="true"||C.f_(w.h(0,c0),"").length!==0?C.f_(w.h(0,c0),C.f_(w.h(0,"plano"),"Premium")):"Gratuito")
a0=J.P(m)
a1=a9.i4("Situa\xe7\xe3o do plano",C.f_(w.h(0,"cliente_status"),C.f_(a0.h(m,"status"),C.f_(w.h(0,"plano_status"),"Sem assinatura"))))
a2=w.h(0,"cliente_inicio_em")
f=a2==null?a0.h(m,"inicio_em"):a2
f=a9.i4("In\xedcio do plano",C.Cr(f==null?w.h(0,"plano_inicio_em"):f))
if(A.b.k(C.f_(w.h(0,c0),"").toLowerCase(),"vital"))e="Sem renova\xe7\xe3o, vital\xedcio"
else{e=w.h(0,"cliente_renovacao_em")
if(e==null)e=w.h(0,c1)
e=C.Cr(e==null?a0.h(m,"fim_em"):e)}e=a9.i4("Renova\xe7\xe3o",e)
a2=w.h(0,c1)
t=B.a([h,g,t,d,a1,f,e,a9.i4("Fim do per\xedodo",C.Cr(a2==null?a0.h(m,"fim_em"):a2)),a9.i4("Origem do plano",C.f_(w.h(0,"cliente_origem"),C.f_(a0.h(m,"origem"),b7)))],k)
if(o.length!==0)t.push(a9.i4("Fun\xe7\xe3o mais acessada",C.f_(J.w(A.c.gN(o),c2),"Fun\xe7\xe3o")+", "+C.ie(J.w(A.c.gN(o),"acessos"))+" acessos"))
x=B.a([x,A.K,j,A.K,i,A.K,a9.a3q("Presen\xe7a e plano",t)],k)
if(o.length!==0){t=B.a([],k)
for(j=o.length,a5=0;a5<o.length;o.length===j||(0,B.I)(o),++a5){a6=o[a5]
i=J.P(a6)
h=i.h(a6,c2)
a7=A.b.q(B.n(h==null?"":h))
h=a7.length===0||a7==="null"?"Fun\xe7\xe3o":a7
g=C.ie(i.h(a6,"acessos"))
i=C.Gv(i.h(a6,c3))==null?"":", \xfaltimo "+C.Cr(i.h(a6,c3))
t.push(a9.i4(h,""+g+" acessos"+i))}A.c.v(x,B.a([A.K,a9.a3q("Fun\xe7\xf5es mais usadas",t)],k))}if(n.length!==0){t=B.a([],k)
for(j=n.length,i=y.s,h=y.U,a5=0;a5<n.length;n.length===j||(0,B.I)(n),++a5){a8=n[a5]
g=J.P(a8)
f=g.h(a8,c2)
a7=A.b.q(B.n(f==null?"":f))
f=a7.length===0||a7==="null"?"Atividade":a7
e=C.Cr(g.h(a8,b8))
g=g.h(a8,"detalhe")
a7=A.b.q(B.n(g==null?"":g))
t.push(a9.i4(f,new B.R(B.a([e,a7.length===0||a7==="null"?"":a7],i),new C.cXh(),h).a3(0," \xb7 ")))}A.c.v(x,B.a([A.K,a9.a3q("Atividade recente",t)],k))}if(l.length!==0){t=B.p(16)
j=B.ah(A.ai.j(0.55),1)
A.c.v(x,B.a([A.K,B.r(b0,B.d("Fontes ainda n\xe3o ativadas no servidor: "+A.c.a3(l,", ")+". Elas n\xe3o foram contadas como zero.",b0,b0,b0,b0,b0,D.U3,b0,b0,b0),A.h,b0,b0,new B.u(A.y,b0,j,t,b0,b0,A.k),b0,b0,b0,b0,A.bd,b0,b0,1/0)],k))}x.push(A.aI)
x.push(a9.baj())
return B.bn(!0,b0,B.a([B.aR(new B.b2(A4.Wh,B.x(x,A.n,b0,A.d,A.e,0,A.i),b0),b0,b0,b0)],k),b0,b0,X.ho,b0,b0,A.B,!1)},
bs1(d){return B.dh(new C.cXi(d))},
a3q(d,e){var x=null,w=B.p(16),v=B.ah(A.a0,1),u=B.a([B.d(d,x,x,x,x,x,F.t5,x,x,x),A.M],y.p)
A.c.v(u,e)
return B.r(x,B.x(u,A.n,x,A.d,A.e,0,A.i),A.h,x,x,new B.u(A.y,x,v,w,x,x,A.k),x,x,x,x,A.ac,x,x,1/0)},
i4(d,e){return new B.B(Q.Mi,B.dh(new C.cXj(d,C.f_(e,"N\xe3o informado"))),null)},
baj(){var x,w=this,v=null,u=w.gaAr()||w.gbnL(),t=B.p(16),s=B.ah(A.o.j(0.5),1),r=B.d(u?"Conta de administrador ou a sua pr\xf3pria conta n\xe3o pode ser banida nem exclu\xedda por aqui.":"Banir impede entrar com este e-mail e pode ser desfeito. Excluir \xe9 definitivo.",v,v,v,v,v,D.dXn,v,v,v),q=!u,p=!q||w.r?v:new C.cX0(w),o=B.al(w.gZc()?D.bo9:G.a1F,v,v,v,v,v)
p=B.fi(o,D.fby,B.d(w.gZc()?"Desbanir conta":"Banir conta",v,v,v,v,v,v,v,v,v),p,v)
o=B.bP(A.o,v,v,v,v,v,v,v,v,v,v,v,v,v)
q=!q||w.r?v:new C.cX1(w)
x=y.p
return B.r(v,B.x(B.a([D.ee4,A.ah,r,A.a6,B.cs(A.az,B.a([p,H.d_(w.r?Y.zV:A2.yG,D.f7d,D.ehk,q,o)],x),A.aM,v,10,10)],x),A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.u(A.y,v,s,t,v,v,A.k),v,v,v,v,A.ac,v,v,1/0)}}
C.ap6.prototype={
p(){var x=this,w=x.au$
if(w!=null)w.W(0,x.gcU())
x.au$=null
x.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
var z=a.updateTypes(["hU(D)","V<c,@>(Q?)"])
C.dMi.prototype={
$1(d){return d.length===0?d:d[0].toUpperCase()+A.b.aA(d,1)},
$S:7}
C.dAY.prototype={
$2(d,e){return new B.aV(B.n(d),e,y.I)},
$S:234}
C.bVF.prototype={
$2(d,e){},
$S:76}
C.dxG.prototype={
$0(){return B.ny(this.a,null)},
$S:0}
C.cX2.prototype={
$0(){var x=this.a
x.f=!0
x.e=null},
$S:0}
C.cX3.prototype={
$0(){var x=this.a
x.d=this.b
x.f=!1},
$S:0}
C.cX4.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.cX7.prototype={
$1(d){var x=null,w=B.d(this.a,x,x,x,x,x,x,x,x,x),v=B.d(this.b,x,x,x,x,x,x,x,x,x),u=B.dq(U.o_,x,x,x,new C.cX5(d),x,x),t=this.c,s=B.bP(t==="unban"?A.aj:A.o,x,x,x,x,x,x,x,x,x,x,x,x,x)
switch(t){case"ban":t="Banir conta"
break
case"unban":t="Desbanir conta"
break
default:t="Excluir definitivamente"
break}return T.nC(B.a([u,B.cp(B.d(t,x,x,x,x,x,x,x,x,x),x,new C.cX6(d),s)],y.p),x,v,x,x,w)},
$S:z+0}
C.cX5.prototype={
$0(){B.ad(this.a,!1).aH(!1)
return null},
$S:0}
C.cX6.prototype={
$0(){B.ad(this.a,!1).aH(!0)
return null},
$S:0}
C.cX8.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cX9.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cXk.prototype={
$0(){this.a.hg()
return null},
$S:0}
C.cXa.prototype={
$0(){this.a.hg()
return null},
$S:0}
C.cXb.prototype={
$1(d){return A.b.q(B.n(d))},
$S:24}
C.cXc.prototype={
$1(d){return d.length!==0},
$S:1}
C.cXd.prototype={
$1(d){return A.b.q(B.n(d))},
$S:24}
C.cXe.prototype={
$1(d){return d.length!==0},
$S:1}
C.cXf.prototype={
$1(d){return A.b.q(B.n(d))},
$S:24}
C.cXg.prototype={
$1(d){return d.length!==0},
$S:1}
C.cXh.prototype={
$1(d){return d.length!==0},
$S:1}
C.cXi.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
if(o>=760)x=4
else x=o>=480?3:2
w=(o-(x-1)*10)/x
o=y.p
v=B.a([],o)
for(u=this.a,t=0;t<12;++t){s=u[t]
r=new B.ap(16,16)
q=new B.as(A.a0,1,A.D,-1)
v.push(new B.ac(w,p,B.r(p,B.x(B.a([B.al(s.c,A.bP,p,p,p,21),V.fj,B.d(s.b,p,2,p,p,p,K.Im,p,p,p),A.cB,B.d(s.a,p,2,p,p,p,D.e_b,p,p,p)],o),A.n,p,A.d,A.e,0,A.i),A.h,p,O.Wj,new B.u(A.y,p,new B.br(q,q,q,q),new B.aB(r,r,r,r),p,p,A.k),p,p,p,p,A.uq,p,p,p),p))}return B.cs(A.az,v,A.aM,p,10,10)},
$S:102}
C.cXj.prototype={
$2(d,e){var x=this,w=null
if(e.b<520)return B.x(B.a([B.d(x.a,w,w,w,w,w,A6.t7,w,w,w),A.cB,E.jo(x.b,w,w,D.awa,w)],y.p),A.n,w,A.d,A.e,0,A.i)
return B.M(B.a([new B.ac(210,w,B.d(x.a,w,w,w,w,w,A3.awe,w,w,w),w),B.Z(E.jo(x.b,w,w,D.awa,w),1)],y.p),A.n,w,A.d,A.e,0,w,w)},
$S:121}
C.cX0.prototype={
$0(){var x=this.a
x.BG(x.gZc()?"unban":"ban")
return null},
$S:0}
C.cX1.prototype={
$0(){this.a.BG("delete")
return null},
$S:0};(function aliases(){var x=C.ap6.prototype
x.b62=x.p})();(function installTearOffs(){var x=a._static_1
x(C,"eIC","a2V",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.c0,[C.dMi,C.cX7,C.cXb,C.cXc,C.cXd,C.cXe,C.cXf,C.cXg,C.cXh])
w(B.cM,[C.dAY,C.bVF,C.cXi,C.cXj])
w(B.Y,[C.ajl,C.uM])
w(B.a7,[C.ap6,C.aU1])
v(C.aPk,C.ap6)
w(B.a_,[C.a07,C.Gi,C.Sj])
w(B.cm,[C.dxG,C.cX2,C.cX3,C.cX4,C.cX5,C.cX6,C.cX8,C.cX9,C.cXk,C.cXa,C.cX0,C.cX1])
x(C.ap6,B.er)})()
B.bE(b.typeUniverse,JSON.parse('{"ajl":{"Y":[],"m":[]},"uM":{"Y":[],"m":[]},"aPk":{"a7":["ajl"]},"a07":{"a_":[],"m":[]},"Gi":{"a_":[],"m":[]},"Sj":{"a_":[],"m":[]},"aU1":{"a7":["uM"]}}'))
var y=(function rtii(){var x=B.K
return{k:x("aL"),c:x("q<+(c,c,ag)>"),s:x("q<c>"),p:x("q<m>"),j:x("L<@>"),I:x("aV<c,@>"),P:x("V<c,@>"),f:x("V<@,@>"),e:x("aa<c,c>"),w:x("d7"),N:x("c"),t:x("aZ<U>"),O:x("z<c>"),U:x("R<c>"),q:x("ff"),y:x("C"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aHO=new B.ay(220,1/0,0,1/0)
D.bo9=new B.ag(61846,"MaterialIcons",!1)
D.En=new B.a4(S.hq,null,A.a5,null,null,null)
D.btM=new B.a4(A.lp,42,A.bP,null,null,null)
D.a68=x(["avatar_url","foto_url","photo_url","picture","avatar"],y.s)
D.azJ=new C.ajl(null)
D.RG=new B.dU(null,null,0,0,null,null,D.azJ,null)
D.dXn=new B.t(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_b=new B.t(!0,A.a5,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awa=new B.t(!0,A.a4,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.U3=new B.t(!0,A.a4,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ee4=new B.E("Gerenciar conta",null,F.t5,null,null,null,null,null,null,null,null)
D.ehk=new B.E("Excluir conta",null,null,null,null,null,null,null,null,null,null)
D.f7d=new B.z("admin-usuario-excluir",y.O)
D.fby=new B.z("admin-usuario-banir",y.O)
D.fmG=new C.Gi("ONLINE AGORA",A.bu,null)
D.V7=new C.Gi("PREMIUM",A.ai,null)
D.azV=new C.Gi("ADMIN",A.o,null)
D.azW=new C.Gi("BANIDO",A.cu,null)})()};
(a=>{a["5ZRaMPC0Et23E+AkjomxiKmyE1w="]=a.current})($__dart_deferred_initializers__);