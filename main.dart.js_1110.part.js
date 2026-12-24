((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,C={
dJQ(d,e){var x,w=C.Gq(d)
if(w==null)return!1
x=e.d3(w).a
return x>=-6e7&&x<=3e8},
dL6(d){var x,w,v=A.b.q(d).toLowerCase()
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
x=B.V("^/+",!0,!1,!1,!1)
w=A.c.gN(B.a7(v,x,"").split("/"))
if(w.length===0)return"In\xedcio"
return new B.aa(B.a(B.a7(w,"-"," ").split(" "),y.s),new C.dL7(),y.e).a3(0," ")},
dUf(d){var x,w,v,u,t=Math.max(0,A.m.ac(d))
if(t<60)return B.n(t)+" s"
x=A.m.ah(t,60)
if(x<60)return""+x+" min"
w=A.m.ah(x,60)
v=A.m.a4(x,60)
u=""+w
return v===0?u+"h":u+"h "+v+"min"},
a2X(d){if(y.P.b(d))return d
if(y.f.b(d))return J.ml(d,new C.dzS(),y.N,y.z)
return B.H(y.N,y.z)},
a2W(d){var x
if(!y.j.b(d))return T.bk
x=J.bC(d,C.eHm(),y.P)
x=B.G(x,x.$ti.i("at.E"))
x.$flags=1
return x},
ig(d){var x
if(typeof d=="number")return A.l.ac(d)
x=B.b9(B.n(d==null?"":d),null)
return x==null?0:x},
f_(d,e){var x=A.b.q(B.n(d==null?"":d))
return x.length===0||x==="null"?e:x},
Gq(d){var x
if(y.k.b(d))return d.hU()
x=B.ey(B.n(d==null?"":d))
return x==null?null:x.hU()},
Cm(d){var x=C.Gq(d)
if(x==null)return"Sem registro"
return A.b.aM(A.m.n(x.gek()),2,"0")+"/"+A.b.aM(A.m.n(x.ge4()),2,"0")+"/"+x.gdU()+" \xe0s "+A.b.aM(A.m.n(x.gUN()),2,"0")+":"+A.b.aM(A.m.n(x.gVm()),2,"0")},
dTj(d,e){var x,w,v=C.Gq(d)
if(v==null)return"sem sinal"
x=e.d3(v).a
if(A.m.ah(x,1e6)<45)return"agora"
w=A.m.ah(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=A.m.ah(x,36e8)
if(w<24)return"h\xe1 "+w+"h"
return"h\xe1 "+A.m.ah(x,864e8)+" d"},
aYD(d){var x,w=J.P(d),v=C.f_(w.h(d,"nome"),"")
if(v.length!==0)return v
x=C.f_(w.h(d,"email"),"")
return A.b.k(x,"@")?A.c.gN(x.split("@")):"Sem nome"},
eEd(d){var x=A.b.dB(A.b.q(d),B.V("\\s+",!0,!1,!1,!1))
if(x.length===0||A.c.gN(x).length===0)return"?"
if(x.length===1)return A.c.gN(x)[0].toUpperCase()
return(A.c.gN(x)[0]+A.c.gal(x)[0]).toUpperCase()},
aYI(d){var x
switch(C.f_(d,"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
dA1(d){var x=B.n(d)
if(A.b.k(x,"PGRST202")||A.b.k(x,"404")||A.b.k(x,"Could not find the function"))return"A tabela de presen\xe7a e as fun\xe7\xf5es do Cadastro ainda n\xe3o foram ativadas no servidor. A migration 024 precisa rodar no banco do Estudos."
if(A.b.k(x,"admin_required")||A.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(A.b.k(x,"Failed host lookup")||A.b.k(x,"SocketException")||A.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os cadastros agora."},
TG(d,e){var x=0,w=B.l(y.P),v,u,t
var $async$TG=B.h(function(f,g){if(f===1)return B.i(g,w)
for(;;)switch(x){case 0:u=$.b1().b
u===$&&B.f()
t=C
x=3
return B.b(u.h4(d,e,y.z).aL(0,A.dW),$async$TG)
case 3:v=t.a2X(g)
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$TG,w)},
e6O(d,e,f,g){var x=null,w=y.p
w=B.a([new B.dK(new C.dwD(d),"Voltar",x),A.W,B.a0(B.x(B.a([B.d(g,x,1,A.w,x,x,D.awK,x,x,x),B.d(f,x,1,A.w,x,x,Z.br,x,x,x)],w),A.n,x,A.ap,A.e,0,A.i),1)],w)
A.c.v(w,e)
return B.t(x,new B.ab(x,68,B.M(w,A.j,x,A.d,A.e,0,x,x),x),A.h,x,x,X.kS,x,x,x,x,A.ch,x,x,x)},
dL7:function dL7(){},
dzS:function dzS(){},
ajp:function ajp(d){this.a=d},
aPo:function aPo(d,e){var _=this
_.d=$
_.cj$=d
_.au$=e
_.c=_.a=null},
a08:function a08(d,e,f){this.c=d
this.d=e
this.a=f},
bVx:function bVx(){},
Gd:function Gd(d,e,f){this.c=d
this.d=e
this.a=f},
Sb:function Sb(d,e,f){this.c=d
this.d=e
this.a=f},
dwD:function dwD(d){this.a=d},
uN:function uN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aU6:function aU6(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=!1
_.c=_.a=null},
cWM:function cWM(d){this.a=d},
cWN:function cWN(d,e){this.a=d
this.b=e},
cWO:function cWO(d,e){this.a=d
this.b=e},
cWR:function cWR(d,e,f){this.a=d
this.b=e
this.c=f},
cWP:function cWP(d){this.a=d},
cWQ:function cWQ(d){this.a=d},
cWS:function cWS(d){this.a=d},
cWT:function cWT(d){this.a=d},
cX3:function cX3(d){this.a=d},
cWU:function cWU(d){this.a=d},
cWV:function cWV(){},
cWW:function cWW(){},
cWX:function cWX(){},
cWY:function cWY(){},
cWZ:function cWZ(){},
cX_:function cX_(){},
cX0:function cX0(){},
cX1:function cX1(d){this.a=d},
cX2:function cX2(d,e){this.a=d
this.b=e},
cWK:function cWK(d){this.a=d},
cWL:function cWL(d){this.a=d},
ap9:function ap9(){}},D,H,I,E,K,L,M,N,F,O,P,Q,R,S,G,T,U,V,W,X,Y,Z,A_,A0,A1,A2,A3,A4
J=c[1]
B=c[0]
A=c[2]
C=a.updateHolder(c[112],C)
D=c[256]
H=c[320]
I=c[924]
E=c[237]
K=c[651]
L=c[599]
M=c[239]
N=c[842]
F=c[251]
O=c[272]
P=c[750]
Q=c[244]
R=c[690]
S=c[448]
G=c[293]
T=c[252]
U=c[277]
V=c[315]
W=c[554]
X=c[268]
Y=c[397]
Z=c[266]
A_=c[294]
A0=c[321]
A1=c[592]
A2=c[860]
A3=c[1021]
A4=c[273]
C.ajp.prototype={
K(){return new C.aPo(null,null)}}
C.aPo.prototype={
a2(){var x,w=this
w.a7()
x=B.cs(null,Y.it,null,1,null,w)
x.wU(0,!0)
w.d!==$&&B.c0()
w.d=x},
p(){var x=this.d
x===$&&B.f()
x.p()
this.b65()},
A(d){var x,w,v=null,u=B.ac(d,A.aB,y.w).w
this.a.toString
x=B.t(v,v,A.h,v,v,new B.u(A.bv,v,v,v,v,v,A.ag),v,10,v,v,v,v,v,10)
if(u.ax)return x
u=y.t
w=this.d
w===$&&B.f()
return new B.ec(new B.b2(w,new B.b_(0.45,1,u),u.i("b2<bv.T>")),!1,x,v)}}
C.a08.prototype={
A(d){var x,w,v,u,t,s,r=null,q=this.c,p=J.P(q),o=0
for(;;){if(!(o<5)){x=""
break}w=p.h(q,D.a6o[o])
v=A.b.q(B.n(w==null?"":w))
u=v.length===0||v==="null"?"":v
if(A.b.O(u,"http")){x=u
break}++o}t=C.aYD(q)
q=B.n(p.h(q,"id"))
p=this.d
w=x.length===0
s=w?r:new B.oB(x,1,r,A.ck)
w=w?r:new C.bVx()
return M.Np(A.aY,B.d(C.eEd(t),r,r,r,r,r,B.af(r,r,A.a5,r,r,r,r,r,r,r,r,p*0.72,r,r,A.K,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),s,new B.z("admin-cadastro-avatar-"+q,y.O),w,p)}}
C.Gd.prototype={
A(d){var x=null,w=this.d,v=w.j(0.16),u=B.r(999),t=B.ah(w.j(0.55),1)
return B.t(x,B.d(this.c,x,x,x,x,x,B.af(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.K,x,x,!0,x,0.4,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.u(v,x,t,u,x,x,A.k),x,x,x,x,A.ME,x,x,x)}}
C.Sb.prototype={
A(d){var x=null,w=this.c
return B.aS(B.dE(B.x(B.a([D.bul,A.aa,B.d(C.dA1(w),x,x,x,x,x,D.Ua,A.I,x,x),A.Z,B.d(B.n(w),x,3,A.w,x,x,A_.hp,A.I,x,x),A.L,F.d1(O.iA,x,A.cQ,this.d,x)],y.p),A.j,x,A.d,A.H,0,A.i),x,A.D,x,A.cd,x,x,!1,A.A),x,x,x)}}
C.uN.prototype={
K(){return new C.aU6(A.bK)}}
C.aU6.prototype={
gR9(){var x=B.ca(this.a.c,y.N,y.z)
x.v(0,C.a2X(J.w(this.d,"usuario")))
return x},
a2(){this.a7()
this.hj()},
hj(){var x=0,w=B.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$hj=B.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.c!=null)s.l(new C.cWM(s))
u=4
x=7
return B.b(C.TG("admin_dossie_usuario_estudos",B.a5(["p_user_id",C.f_(J.w(s.a.c,"id"),"")],y.N,y.z)),$async$hj)
case 7:o=e
r=o
if(s.c==null){x=1
break}s.l(new C.cWN(s,r))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=B.a2(m)
p=B.am(m)
if(s.c==null){x=1
break}s.l(new C.cWO(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$hj,w)},
gaAw(){var x=this.gR9().h(0,"admin"),w=J.fG(x)
return w.u(x,!0)||w.u(x,1)||B.n(x).toLowerCase()==="true"||B.vf(C.f_(this.gR9().h(0,"email"),""))},
gbny(){var x,w,v,u,t
try{v=$.b1().b
v===$&&B.f()
v=v.gaN().e.a
v=v==null?null:v.r
v=v==null?null:v.a
u=C.f_(J.w(this.a.c,"id"),"")
return v===u}catch(t){x=B.a2(t)
w=B.am(t)
return!1}},
gZd(){var x=C.Gq(this.gR9().h(0,"banido_ate"))
return x!=null&&x.j6(new B.aL(Date.now(),0,!1))},
BE(d){return this.bk3(d)},
bk3(a0){var x=0,w=B.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$BE=B.h(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:g=r.gR9()
f=C.aYD(g)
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
return B.b(B.lU(null,null,!0,null,new C.cWR(l,k,a0),j,null,!0,y.y),$async$BE)
case 3:if(a2!==!0||r.c==null){x=1
break}r.l(new C.cWS(r))
u=5
x=8
return B.b(C.TG("admin_gerenciar_usuario_estudos",B.a5(["p_user_id",C.f_(J.w(r.a.c,"id"),""),"p_acao",a0],y.N,y.z)),$async$BE)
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
r.c.a_(y.q).f.aJ(B.cK(null,null,null,null,null,A.t,null,B.d(o,null,null,null,null,null,null,null,null,null),null,A.ac,null,null,null,null,null,null,null,null,null,null))
x=a0==="delete"?9:11
break
case 9:p=r.c
p.toString
B.ad(p,!1).aG(!0)
x=10
break
case 11:x=12
return B.b(r.hj(),$async$BE)
case 12:case 10:s.push(7)
x=6
break
case 5:u=4
d=t.pop()
n=B.a2(d)
m=B.am(d)
p=r.c
if(p==null){s=[1]
x=6
break}p.a_(y.q).f.aJ(B.cK(null,null,null,null,null,A.t,null,B.d("N\xe3o foi poss\xedvel concluir. "+C.dA1(n),null,null,null,null,null,null,null,null,null),null,A.ac,null,null,null,null,null,null,null,null,null,null))
s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.l(new C.cWT(r))
x=s.pop()
break
case 7:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$BE,w)},
A(d){var x=null,w=y.p
return B.by(x,A.M,B.cg(!1,B.x(B.a([C.e6O(d,B.a([B.b6(x,x,x,x,D.E7,x,x,new C.cX3(this),x,x,x,"Atualizar dossi\xea",x)],w),"Cadastro, presen\xe7a e m\xe9tricas","Usu\xe1rio"),B.a0(this.acT(),1)],w),A.j,x,A.d,A.e,0,A.i),A.X,!0),x,x,x)},
acT(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="ultimo_sinal_em",b2="areas_interesse",b3="interesses",b4="fontes_indisponiveis",b5="funcao_atual",b6="rota_atual",b7="N\xe3o informado",b8="criado_em",b9="categoria",c0="cliente_plano",c1="cliente_fim_em",c2="rotulo",c3="ultimo_em"
if(a9.f&&J.bG(a9.d))return U.fh
if(a9.e!=null&&J.bG(a9.d)){x=a9.e
x.toString
return new C.Sb(x,new C.cWU(a9),b0)}w=a9.gR9()
v=C.a2X(J.w(a9.d,"metricas"))
u=new B.aL(Date.now(),0,!1)
x=w.h(0,"online_agora")
t=J.fG(x)
s=t.u(x,!0)||t.u(x,1)||B.n(x).toLowerCase()==="true"||C.dJQ(w.h(0,b1),u)
r=C.f_(w.h(0,"celular"),C.f_(w.h(0,"whatsapp"),""))
x=y.j
q=x.b(w.h(0,b2))?J.bC(x.a(w.h(0,b2)),new C.cWV(),y.N).bE(0,new C.cWW()).a3(0,", "):C.f_(w.h(0,b2),"")
p=x.b(w.h(0,b3))?J.bC(x.a(w.h(0,b3)),new C.cWX(),y.N).bE(0,new C.cWY()).a3(0,", "):C.f_(w.h(0,b3),"")
o=C.a2W(J.w(a9.d,"funcoes"))
n=C.a2W(J.w(a9.d,"eventos"))
m=C.a2X(J.w(a9.d,"assinatura"))
if(x.b(J.w(a9.d,b4))){x=J.bC(x.a(J.w(a9.d,b4)),new C.cWZ(),y.N).bE(0,new C.cX_())
l=B.G(x,x.$ti.i("K.E"))}else l=A.r
x=B.r(18)
t=B.ah(A.a6,1)
k=y.p
j=B.a([new C.a08(w,34,b0)],k)
if(s)j.push(D.Rt)
i=B.a([B.d(C.aYD(w),b0,b0,b0,b0,b0,D.dYf,b0,b0,b0)],k)
if(a9.gaAw())i.push(D.aAB)
h=w.h(0,"premium")
g=J.fG(h)
if(g.u(h,!0)||g.u(h,1)||B.n(h).toLowerCase()==="true")i.push(D.Vh)
if(s)i.push(D.fo7)
if(a9.gZd())i.push(D.aAC)
i=B.cv(A.aA,i,A.h4,b0,5,6)
h=B.d(C.f_(w.h(0,"email"),"Sem e-mail"),b0,b0,b0,b0,b0,A0.hq,b0,b0,b0)
x=B.t(b0,B.cv(A.aA,B.a([new B.aN(A.V,b0,A.a0,A.t,j,b0),new B.b7(D.aIA,B.x(B.a([i,G.fM,h,G.fM,B.d(s?"Agora em "+C.f_(w.h(0,b5),C.dL6(C.f_(w.h(0,b6),""))):"\xdaltimo sinal "+C.dTj(w.h(0,b1),u),b0,b0,b0,b0,b0,A.hI,b0,b0,b0)],k),A.n,b0,A.d,A.e,0,A.i),b0)],k),A.h4,b0,14,16),A.h,b0,b0,new B.u(A.x,b0,t,x,b0,b0,A.k),b0,b0,b0,b0,A.ei,b0,b0,1/0)
t=J.P(v)
j=a9.brP(B.a([new B.aH("Tempo hoje",C.dUf(C.ig(t.h(v,"segundos_hoje"))),A.nq),new B.aH("Entradas hoje",""+C.ig(t.h(v,"acessos_hoje")),A1.DX),new B.aH("Tempo em 30 dias",C.dUf(C.ig(t.h(v,"segundos_30d"))),A.jF),new B.aH("Dias ativos em 30 dias",""+C.ig(t.h(v,"dias_ativos_30d")),K.DQ),new B.aH("Quest\xf5es respondidas",""+C.ig(t.h(v,"questoes_respondidas")),A.np),new B.aH("Acertos em quest\xf5es",""+C.ig(t.h(v,"questoes_acertos")),A.d1),new B.aH("Flashcards revisados",""+C.ig(t.h(v,"flashcards_revisados")),A.m9),new B.aH("Sess\xf5es de estudo",""+C.ig(t.h(v,"sessoes_estudo")),A.cw),new B.aH("Favoritos",""+C.ig(t.h(v,"favoritos")),A.c8),new B.aH("Grifos",""+C.ig(t.h(v,"grifos")),A.nn),new B.aH("Anota\xe7\xf5es",""+C.ig(t.h(v,"anotacoes")),A.oP),new B.aH("Mapas favoritos",""+C.ig(t.h(v,"mapas_favoritos")),A.i1)],y.c))
i=a9.i6("E-mail",w.h(0,"email"))
h=a9.i6("Celular ou WhatsApp",r.length===0?b7:r)
g=a9.i6("Origem da conta",C.aYI(w.h(0,"provider")))
f=a9.i6("Cadastro",C.Cm(w.h(0,b8)))
e=a9.i6("\xdaltimo login",C.Cm(w.h(0,"ultimo_acesso_em")))
d=a9.i6("Momento escolhido",C.f_(w.h(0,"persona_label"),C.f_(w.h(0,b9),b7)))
a0=a9.i6("Categoria",C.f_(w.h(0,b9),b7))
a1=a9.i6("G\xeanero informado",C.f_(w.h(0,"genero"),b7))
a2=a9.i6("Faixa et\xe1ria",C.f_(w.h(0,"faixa_etaria"),b7))
a3=a9.i6("Dor principal",C.f_(w.h(0,"dor_label"),b7))
a4=a9.i6("\xc1reas de interesse",q.length===0?b7:q)
i=a9.a3o("Cadastro e triagem",B.a([i,h,g,f,e,d,a0,a1,a2,a3,a4,a9.i6("Interesses",p.length===0?b7:p),a9.i6("Triagem respondida em",C.Cm(w.h(0,"triagem_em")))],k))
h=a9.i6("Fun\xe7\xe3o atual",C.f_(w.h(0,b5),C.dL6(C.f_(w.h(0,b6),""))))
g=a9.i6("Primeiro acesso hoje",C.Cm(t.h(v,"primeiro_acesso_hoje")))
t=a9.i6("\xdaltimo acesso hoje",C.Cm(t.h(v,"ultimo_acesso_hoje")))
f=w.h(0,"premium")
e=J.fG(f)
d=a9.i6("Plano",e.u(f,!0)||e.u(f,1)||B.n(f).toLowerCase()==="true"||C.f_(w.h(0,c0),"").length!==0?C.f_(w.h(0,c0),C.f_(w.h(0,"plano"),"Premium")):"Gratuito")
a0=J.P(m)
a1=a9.i6("Situa\xe7\xe3o do plano",C.f_(w.h(0,"cliente_status"),C.f_(a0.h(m,"status"),C.f_(w.h(0,"plano_status"),"Sem assinatura"))))
a2=w.h(0,"cliente_inicio_em")
f=a2==null?a0.h(m,"inicio_em"):a2
f=a9.i6("In\xedcio do plano",C.Cm(f==null?w.h(0,"plano_inicio_em"):f))
if(A.b.k(C.f_(w.h(0,c0),"").toLowerCase(),"vital"))e="Sem renova\xe7\xe3o, vital\xedcio"
else{e=w.h(0,"cliente_renovacao_em")
if(e==null)e=w.h(0,c1)
e=C.Cm(e==null?a0.h(m,"fim_em"):e)}e=a9.i6("Renova\xe7\xe3o",e)
a2=w.h(0,c1)
t=B.a([h,g,t,d,a1,f,e,a9.i6("Fim do per\xedodo",C.Cm(a2==null?a0.h(m,"fim_em"):a2)),a9.i6("Origem do plano",C.f_(w.h(0,"cliente_origem"),C.f_(a0.h(m,"origem"),b7)))],k)
if(o.length!==0)t.push(a9.i6("Fun\xe7\xe3o mais acessada",C.f_(J.w(A.c.gN(o),c2),"Fun\xe7\xe3o")+", "+C.ig(J.w(A.c.gN(o),"acessos"))+" acessos"))
x=B.a([x,A.L,j,A.L,i,A.L,a9.a3o("Presen\xe7a e plano",t)],k)
if(o.length!==0){t=B.a([],k)
for(j=o.length,a5=0;a5<o.length;o.length===j||(0,B.I)(o),++a5){a6=o[a5]
i=J.P(a6)
h=i.h(a6,c2)
a7=A.b.q(B.n(h==null?"":h))
h=a7.length===0||a7==="null"?"Fun\xe7\xe3o":a7
g=C.ig(i.h(a6,"acessos"))
i=C.Gq(i.h(a6,c3))==null?"":", \xfaltimo "+C.Cm(i.h(a6,c3))
t.push(a9.i6(h,""+g+" acessos"+i))}A.c.v(x,B.a([A.L,a9.a3o("Fun\xe7\xf5es mais usadas",t)],k))}if(n.length!==0){t=B.a([],k)
for(j=n.length,i=y.s,h=y.U,a5=0;a5<n.length;n.length===j||(0,B.I)(n),++a5){a8=n[a5]
g=J.P(a8)
f=g.h(a8,c2)
a7=A.b.q(B.n(f==null?"":f))
f=a7.length===0||a7==="null"?"Atividade":a7
e=C.Cm(g.h(a8,b8))
g=g.h(a8,"detalhe")
a7=A.b.q(B.n(g==null?"":g))
t.push(a9.i6(f,new B.R(B.a([e,a7.length===0||a7==="null"?"":a7],i),new C.cX0(),h).a3(0," \xb7 ")))}A.c.v(x,B.a([A.L,a9.a3o("Atividade recente",t)],k))}if(l.length!==0){t=B.r(16)
j=B.ah(A.al.j(0.55),1)
A.c.v(x,B.a([A.L,B.t(b0,B.d("Fontes ainda n\xe3o ativadas no servidor: "+A.c.a3(l,", ")+". Elas n\xe3o foram contadas como zero.",b0,b0,b0,b0,b0,D.Ua,b0,b0,b0),A.h,b0,b0,new B.u(A.x,b0,j,t,b0,b0,A.k),b0,b0,b0,b0,A.bf,b0,b0,1/0)],k))}x.push(A.aK)
x.push(a9.bak())
return B.bo(!0,b0,B.a([B.aS(new B.b7(I.Wo,B.x(x,A.n,b0,A.d,A.e,0,A.i),b0),b0,b0,b0)],k),b0,b0,V.hd,b0,b0,A.A,!1)},
brP(d){return B.dq(new C.cX1(d))},
a3o(d,e){var x=null,w=B.r(16),v=B.ah(A.a6,1),u=B.a([B.d(d,x,x,x,x,x,D.Tk,x,x,x),A.N],y.p)
A.c.v(u,e)
return B.t(x,B.x(u,A.n,x,A.d,A.e,0,A.i),A.h,x,x,new B.u(A.x,x,v,w,x,x,A.k),x,x,x,x,A.af,x,x,1/0)},
i6(d,e){return new B.B(N.M6,B.dq(new C.cX2(d,C.f_(e,"N\xe3o informado"))),null)},
bak(){var x,w=this,v=null,u=w.gaAw()||w.gbny(),t=B.r(16),s=B.ah(A.o.j(0.5),1),r=B.d(u?"Conta de administrador ou a sua pr\xf3pria conta n\xe3o pode ser banida nem exclu\xedda por aqui.":"Banir impede entrar com este e-mail e pode ser desfeito. Excluir \xe9 definitivo.",v,v,v,v,v,D.dY_,v,v,v),q=!u,p=!q||w.r?v:new C.cWK(w),o=B.ak(w.gZd()?D.boJ:H.a2_,v,v,v,v,v)
p=B.fk(o,D.fd2,B.d(w.gZd()?"Desbanir conta":"Banir conta",v,v,v,v,v,v,v,v,v),p,v)
o=B.bU(A.o,v,v,v,v,v,v,v,v,v,v,v,v,v)
q=!q||w.r?v:new C.cWL(w)
x=y.p
return B.t(v,B.x(B.a([D.ebl,A.ak,r,A.aa,B.cv(A.aA,B.a([p,F.d1(w.r?W.zN:L.yy,D.f8O,D.eiY,q,o)],x),A.aM,v,10,10)],x),A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.u(A.x,v,s,t,v,v,A.k),v,v,v,v,A.af,v,v,1/0)}}
C.ap9.prototype={
p(){var x=this,w=x.au$
if(w!=null)w.W(0,x.gcW())
x.au$=null
x.a5()},
bf(){this.bU()
this.bT()
this.cX()}}
var z=a.updateTypes(["hV(D)","U<c,@>(Q?)"])
C.dL7.prototype={
$1(d){return d.length===0?d:d[0].toUpperCase()+A.b.aC(d,1)},
$S:7}
C.dzS.prototype={
$2(d,e){return new B.aW(B.n(d),e,y.I)},
$S:213}
C.bVx.prototype={
$2(d,e){},
$S:76}
C.dwD.prototype={
$0(){return B.nu(this.a,null)},
$S:0}
C.cWM.prototype={
$0(){var x=this.a
x.f=!0
x.e=null},
$S:0}
C.cWN.prototype={
$0(){var x=this.a
x.d=this.b
x.f=!1},
$S:0}
C.cWO.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.cWR.prototype={
$1(d){var x=null,w=B.d(this.a,x,x,x,x,x,x,x,x,x),v=B.d(this.b,x,x,x,x,x,x,x,x,x),u=B.dw(R.nS,x,x,x,new C.cWP(d),x,x),t=this.c,s=B.bU(t==="unban"?A.am:A.o,x,x,x,x,x,x,x,x,x,x,x,x,x)
switch(t){case"ban":t="Banir conta"
break
case"unban":t="Desbanir conta"
break
default:t="Excluir definitivamente"
break}return Q.ny(B.a([u,B.ct(B.d(t,x,x,x,x,x,x,x,x,x),x,new C.cWQ(d),s)],y.p),x,v,x,x,w)},
$S:z+0}
C.cWP.prototype={
$0(){B.ad(this.a,!1).aG(!1)
return null},
$S:0}
C.cWQ.prototype={
$0(){B.ad(this.a,!1).aG(!0)
return null},
$S:0}
C.cWS.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cWT.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cX3.prototype={
$0(){this.a.hj()
return null},
$S:0}
C.cWU.prototype={
$0(){this.a.hj()
return null},
$S:0}
C.cWV.prototype={
$1(d){return A.b.q(B.n(d))},
$S:24}
C.cWW.prototype={
$1(d){return d.length!==0},
$S:1}
C.cWX.prototype={
$1(d){return A.b.q(B.n(d))},
$S:24}
C.cWY.prototype={
$1(d){return d.length!==0},
$S:1}
C.cWZ.prototype={
$1(d){return A.b.q(B.n(d))},
$S:24}
C.cX_.prototype={
$1(d){return d.length!==0},
$S:1}
C.cX0.prototype={
$1(d){return d.length!==0},
$S:1}
C.cX1.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
if(o>=760)x=4
else x=o>=480?3:2
w=(o-(x-1)*10)/x
o=y.p
v=B.a([],o)
for(u=this.a,t=0;t<12;++t){s=u[t]
r=new B.ap(16,16)
q=new B.as(A.a6,1,A.C,-1)
v.push(new B.ab(w,p,B.t(p,B.x(B.a([B.ak(s.c,A.bP,p,p,p,21),S.fc,B.d(s.b,p,2,p,p,p,A3.avn,p,p,p),A.cD,B.d(s.a,p,2,p,p,p,D.e0q,p,p,p)],o),A.n,p,A.d,A.e,0,A.i),A.h,p,A2.Wr,new B.u(A.x,p,new B.br(q,q,q,q),new B.aC(r,r,r,r),p,p,A.k),p,p,p,p,A.ui,p,p,p),p))}return B.cv(A.aA,v,A.aM,p,10,10)},
$S:99}
C.cX2.prototype={
$2(d,e){var x=this,w=null
if(e.b<520)return B.x(B.a([B.d(x.a,w,w,w,w,w,A4.HW,w,w,w),A.cD,E.jO(x.b,w,w,D.awx,w)],y.p),A.n,w,A.d,A.e,0,A.i)
return B.M(B.a([new B.ab(210,w,B.d(x.a,w,w,w,w,w,D.e87,w,w,w),w),B.a0(E.jO(x.b,w,w,D.awx,w),1)],y.p),A.n,w,A.d,A.e,0,w,w)},
$S:118}
C.cWK.prototype={
$0(){var x=this.a
x.BE(x.gZd()?"unban":"ban")
return null},
$S:0}
C.cWL.prototype={
$0(){this.a.BE("delete")
return null},
$S:0};(function aliases(){var x=C.ap9.prototype
x.b65=x.p})();(function installTearOffs(){var x=a._static_1
x(C,"eHm","a2X",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.bV,[C.dL7,C.cWR,C.cWV,C.cWW,C.cWX,C.cWY,C.cWZ,C.cX_,C.cX0])
w(B.cI,[C.dzS,C.bVx,C.cX1,C.cX2])
w(B.Y,[C.ajp,C.uN])
w(B.a6,[C.ap9,C.aU6])
v(C.aPo,C.ap9)
w(B.Z,[C.a08,C.Gd,C.Sb])
w(B.ci,[C.dwD,C.cWM,C.cWN,C.cWO,C.cWP,C.cWQ,C.cWS,C.cWT,C.cX3,C.cWU,C.cWK,C.cWL])
x(C.ap9,B.es)})()
B.bE(b.typeUniverse,JSON.parse('{"ajp":{"Y":[],"m":[]},"uN":{"Y":[],"m":[]},"aPo":{"a6":["ajp"]},"a08":{"Z":[],"m":[]},"Gd":{"Z":[],"m":[]},"Sb":{"Z":[],"m":[]},"aU6":{"a6":["uN"]}}'))
var y=(function rtii(){var x=B.J
return{k:x("aL"),c:x("q<+(c,c,ag)>"),s:x("q<c>"),p:x("q<m>"),j:x("L<@>"),I:x("aW<c,@>"),P:x("U<c,@>"),f:x("U<@,@>"),e:x("aa<c,c>"),w:x("d4"),N:x("c"),t:x("b_<T>"),O:x("z<c>"),U:x("R<c>"),q:x("fl"),y:x("C"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aIA=new B.aD(220,1/0,0,1/0)
D.awK=new B.o(!0,A.a5,null,null,null,null,18,A.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.boJ=new B.ag(61846,"MaterialIcons",!1)
D.E7=new B.a4(P.hg,null,A.a4,null,null,null)
D.bul=new B.a4(A.la,42,A.bP,null,null,null)
D.a6o=x(["avatar_url","foto_url","photo_url","picture","avatar"],y.s)
D.aAp=new C.ajp(null)
D.Rt=new B.dV(null,null,0,0,null,null,D.aAp,null)
D.Tk=new B.o(!0,A.a5,null,null,null,null,16,A.a9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dY_=new B.o(!0,A.a4,null,null,null,null,null,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYf=new B.o(!0,A.a5,null,null,null,null,22,A.a9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0q=new B.o(!0,A.a4,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awx=new B.o(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Ua=new B.o(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axm=new B.o(!0,A.a5,null,null,null,null,17,A.a9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e87=new B.o(!0,A.a4,null,null,null,null,12.5,A.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebl=new B.F("Gerenciar conta",null,D.Tk,null,null,null,null,null,null,null,null)
D.eiY=new B.F("Excluir conta",null,null,null,null,null,null,null,null,null,null)
D.f8O=new B.z("admin-usuario-excluir",y.O)
D.fd2=new B.z("admin-usuario-banir",y.O)
D.fo7=new C.Gd("ONLINE AGORA",A.bv,null)
D.Vh=new C.Gd("PREMIUM",A.al,null)
D.aAB=new C.Gd("ADMIN",A.o,null)
D.aAC=new C.Gd("BANIDO",A.ct,null)})()};
(a=>{a["M56NeNj2KevOxConiX2ZieUYtBQ="]=a.current})($__dart_deferred_initializers__);