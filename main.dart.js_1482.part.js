((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,K,L,M,N,O,P,Q,E,R,F,S,C={
dLy(d,e){var x,w=C.Gu(d)
if(w==null)return!1
x=e.cX(w).a
return x>=-6e7&&x<=3e8},
dMR(d){var x,w,v=A.b.q(d).toLowerCase()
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
x=B.S("^/+",!0,!1,!1,!1)
w=A.c.gN(B.a6(v,x,"").split("/"))
if(w.length===0)return"In\xedcio"
return new B.ab(B.a(B.a6(w,"-"," ").split(" "),y.s),new C.dMS(),y.e).a3(0," ")},
dW9(d){var x,w,v,u,t=Math.max(0,A.m.ab(d))
if(t<60)return B.n(t)+" s"
x=A.m.ah(t,60)
if(x<60)return""+x+" min"
w=A.m.ah(x,60)
v=A.m.a4(x,60)
u=""+w
return v===0?u+"h":u+"h "+v+"min"},
a33(d){if(y.P.b(d))return d
if(y.f.b(d))return J.mj(d,new C.dBo(),y.N,y.z)
return B.H(y.N,y.z)},
a32(d){var x
if(!y.j.b(d))return A.bl
x=J.bB(d,C.eJr(),y.P)
x=B.G(x,x.$ti.i("at.E"))
x.$flags=1
return x},
ie(d){var x
if(typeof d=="number")return A.l.ab(d)
x=B.b8(B.n(d==null?"":d),null)
return x==null?0:x},
f2(d,e){var x=A.b.q(B.n(d==null?"":d))
return x.length===0||x==="null"?e:x},
Gu(d){var x
if(y.k.b(d))return d.hF()
x=B.e6(B.n(d==null?"":d))
return x==null?null:x.hF()},
Cq(d){var x=C.Gu(d)
if(x==null)return"Sem registro"
return A.b.aN(A.m.n(x.gel()),2,"0")+"/"+A.b.aN(A.m.n(x.ge4()),2,"0")+"/"+x.gdV()+" \xe0s "+A.b.aN(A.m.n(x.gUG()),2,"0")+":"+A.b.aN(A.m.n(x.gVe()),2,"0")},
dVd(d,e){var x,w,v=C.Gu(d)
if(v==null)return"sem sinal"
x=e.cX(v).a
if(A.m.ah(x,1e6)<45)return"agora"
w=A.m.ah(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=A.m.ah(x,36e8)
if(w<24)return"h\xe1 "+w+"h"
return"h\xe1 "+A.m.ah(x,864e8)+" d"},
aYS(d){var x,w=J.P(d),v=C.f2(w.h(d,"nome"),"")
if(v.length!==0)return v
x=C.f2(w.h(d,"email"),"")
return A.b.k(x,"@")?A.c.gN(x.split("@")):"Sem nome"},
eGf(d){var x=A.b.dt(A.b.q(d),B.S("\\s+",!0,!1,!1,!1))
if(x.length===0||A.c.gN(x).length===0)return"?"
if(x.length===1)return A.c.gN(x)[0].toUpperCase()
return(A.c.gN(x)[0]+A.c.gam(x)[0]).toUpperCase()},
aYX(d){var x
switch(C.f2(d,"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
dBy(d){var x=B.n(d)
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
return B.b(u.h_(d,e,y.z).aF(0,A.dY),$async$TR)
case 3:v=t.a33(g)
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$TR,w)},
e8L(d,e,f,g){var x=null,w=y.p
w=B.a([new B.dL(new C.dy6(d),"Voltar",x),A.V,B.Z(B.x(B.a([B.d(g,x,1,A.w,x,x,O.Ax,x,x,x),B.d(f,x,1,A.w,x,x,A3.bi,x,x,x)],w),A.n,x,A.am,A.e,0,A.i),1)],w)
A.c.v(w,e)
return B.r(x,new B.aa(x,68,B.M(w,A.j,x,A.d,A.e,0,x,x),x),A.h,x,x,U.l2,x,x,x,x,A.cc,x,x,x)},
dMS:function dMS(){},
dBo:function dBo(){},
ajv:function ajv(d){this.a=d},
aPB:function aPB(d,e){var _=this
_.d=$
_.cl$=d
_.au$=e
_.c=_.a=null},
a0d:function a0d(d,e,f){this.c=d
this.d=e
this.a=f},
bWn:function bWn(){},
Gh:function Gh(d,e,f){this.c=d
this.d=e
this.a=f},
Sm:function Sm(d,e,f){this.c=d
this.d=e
this.a=f},
dy6:function dy6(d){this.a=d},
uM:function uM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aUi:function aUi(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=!1
_.c=_.a=null},
cXL:function cXL(d){this.a=d},
cXM:function cXM(d,e){this.a=d
this.b=e},
cXN:function cXN(d,e){this.a=d
this.b=e},
cXQ:function cXQ(d,e,f){this.a=d
this.b=e
this.c=f},
cXO:function cXO(d){this.a=d},
cXP:function cXP(d){this.a=d},
cXR:function cXR(d){this.a=d},
cXS:function cXS(d){this.a=d},
cY2:function cY2(d){this.a=d},
cXT:function cXT(d){this.a=d},
cXU:function cXU(){},
cXV:function cXV(){},
cXW:function cXW(){},
cXX:function cXX(){},
cXY:function cXY(){},
cXZ:function cXZ(){},
cY_:function cY_(){},
cY0:function cY0(d){this.a=d},
cY1:function cY1(d,e){this.a=d
this.b=e},
cXJ:function cXJ(d){this.a=d},
cXK:function cXK(d){this.a=d},
api:function api(){}},D,G,T,U,V,W,X,Y,Z,A_,A0,H,A1,A2,A3,A4,A5,A6,A7,I
J=c[1]
B=c[0]
A=c[2]
K=c[909]
L=c[643]
M=c[253]
N=c[705]
O=c[251]
P=c[237]
Q=c[593]
E=c[272]
R=c[312]
F=c[246]
S=c[847]
C=a.updateHolder(c[113],C)
D=c[250]
G=c[311]
T=c[242]
U=c[262]
V=c[555]
W=c[234]
X=c[742]
Y=c[830]
Z=c[264]
A_=c[684]
A0=c[434]
H=c[283]
A1=c[385]
A2=c[268]
A3=c[260]
A4=c[284]
A5=c[600]
A6=c[996]
A7=c[304]
I=c[231]
C.ajv.prototype={
K(){return new C.aPB(null,null)}}
C.aPB.prototype={
a2(){var x,w=this
w.a7()
x=B.ct(null,A1.iF,null,1,null,w)
w.d!==$&&B.c0()
w.d=x},
b6(){this.bL()
this.avb()},
b2(d){this.be(d)
this.avb()},
avb(){var x,w,v=this
v.a.toString
x=v.c
x.toString
x=B.ac(x,A.aw,y.w).w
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
this.b5V()},
A(d){var x,w,v=null,u=B.ac(d,A.aw,y.w).w
this.a.toString
x=B.r(v,v,A.h,v,v,new B.u(A.bu,v,v,v,v,v,A.af),v,10,v,v,v,v,v,10)
if(u.ax)return x
u=y.t
w=this.d
w===$&&B.f()
return new B.e7(new B.b1(w,new B.aZ(0.45,1,u),u.i("b1<bu.T>")),!1,x,v)}}
C.a0d.prototype={
A(d){var x,w,v,u,t,s,r=null,q=this.c,p=J.P(q),o=0
for(;;){if(!(o<5)){x=""
break}w=p.h(q,D.a69[o])
v=A.b.q(B.n(w==null?"":w))
u=v.length===0||v==="null"?"":v
if(A.b.O(u,"http")){x=u
break}++o}t=C.aYS(q)
q=B.n(p.h(q,"id"))
p=this.d
w=x.length===0
s=w?r:new B.oH(x,1,r,A.ci)
w=w?r:new C.bWn()
return W.Nt(A.aW,B.d(C.eGf(t),r,r,r,r,r,B.ae(r,r,A.a5,r,r,r,r,r,r,r,r,p*0.72,r,r,A.p,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),s,new B.z("admin-cadastro-avatar-"+q,y.O),w,p)}}
C.Gh.prototype={
A(d){var x=null,w=this.d,v=w.j(0.16),u=B.p(999),t=B.ah(w.j(0.55),1)
return B.r(x,B.d(this.c,x,x,x,x,x,B.ae(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.Y,x,x,!0,x,0.4,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.u(v,x,t,u,x,x,A.k),x,x,x,x,A.N4,x,x,x)}}
C.Sm.prototype={
A(d){var x=null,w=this.c
return B.aR(B.dF(B.x(B.a([D.btc,A.a7,B.d(C.dBy(w),x,x,x,x,x,D.Ud,A.I,x,x),A.X,B.d(B.n(w),x,3,A.w,x,x,A4.hB,A.I,x,x),A.J,F.d_(Z.iM,x,A.cP,this.d,x)],y.p),A.j,x,A.d,A.E,0,A.i),x,A.G,x,A.c9,x,x,!1,A.B),x,x,x)}}
C.uM.prototype={
K(){return new C.aUi(A.bI)}}
C.aUi.prototype={
gQZ(){var x=B.c9(this.a.c,y.N,y.z)
x.v(0,C.a33(J.w(this.d,"usuario")))
return x},
a2(){this.a7()
this.hg()},
hg(){var x=0,w=B.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$hg=B.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.c!=null)s.l(new C.cXL(s))
u=4
x=7
return B.b(C.TR("admin_dossie_usuario_estudos",B.a5(["p_user_id",C.f2(J.w(s.a.c,"id"),"")],y.N,y.z)),$async$hg)
case 7:o=e
r=o
if(s.c==null){x=1
break}s.l(new C.cXM(s,r))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=B.a0(m)
p=B.ak(m)
if(s.c==null){x=1
break}s.l(new C.cXN(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$hg,w)},
gaAp(){var x=this.gQZ().h(0,"admin"),w=J.fF(x)
return w.u(x,!0)||w.u(x,1)||B.n(x).toLowerCase()==="true"||B.tC(C.f2(this.gQZ().h(0,"email"),""))},
gbnx(){var x,w,v,u,t
try{v=$.b_().b
v===$&&B.f()
v=v.gaL().e.a
v=v==null?null:v.r
v=v==null?null:v.a
u=C.f2(J.w(this.a.c,"id"),"")
return v===u}catch(t){x=B.a0(t)
w=B.ak(t)
return!1}},
gZ4(){var x=C.Gu(this.gQZ().h(0,"banido_ate"))
return x!=null&&x.hm(new B.aK(Date.now(),0,!1))},
BF(d){return this.bk5(d)},
bk5(a0){var x=0,w=B.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$BF=B.h(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:g=r.gQZ()
f=C.aYS(g)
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
return B.b(B.lT(null,null,!0,null,new C.cXQ(l,k,a0),j,null,!0,y.y),$async$BF)
case 3:if(a2!==!0||r.c==null){x=1
break}r.l(new C.cXR(r))
u=5
x=8
return B.b(C.TR("admin_gerenciar_usuario_estudos",B.a5(["p_user_id",C.f2(J.w(r.a.c,"id"),""),"p_acao",a0],y.N,y.z)),$async$BF)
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
r.c.a_(y.q).f.aK(B.cI(null,null,null,null,null,A.v,null,B.d(o,null,null,null,null,null,null,null,null,null),null,A.a9,null,null,null,null,null,null,null,null,null,null))
x=a0==="delete"?9:11
break
case 9:p=r.c
p.toString
B.ad(p,!1).aH(!0)
x=10
break
case 11:x=12
return B.b(r.hg(),$async$BF)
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
break}p.a_(y.q).f.aK(B.cI(null,null,null,null,null,A.v,null,B.d("N\xe3o foi poss\xedvel concluir. "+C.dBy(n),null,null,null,null,null,null,null,null,null),null,A.a9,null,null,null,null,null,null,null,null,null,null))
s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.l(new C.cXS(r))
x=s.pop()
break
case 7:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$BF,w)},
A(d){var x=null,w=y.p
return B.bx(x,A.L,B.cg(!1,B.x(B.a([C.e8L(d,B.a([B.b5(x,x,x,x,D.Ew,x,x,new C.cY2(this),x,x,x,"Atualizar dossi\xea",x)],w),"Cadastro, presen\xe7a e m\xe9tricas","Usu\xe1rio"),B.Z(this.acQ(),1)],w),A.j,x,A.d,A.e,0,A.i),A.W,!0),x,x,x)},
acQ(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="ultimo_sinal_em",b2="areas_interesse",b3="interesses",b4="fontes_indisponiveis",b5="funcao_atual",b6="rota_atual",b7="N\xe3o informado",b8="criado_em",b9="categoria",c0="cliente_plano",c1="cliente_fim_em",c2="rotulo",c3="ultimo_em"
if(a9.f&&J.bD(a9.d))return A2.fD
if(a9.e!=null&&J.bD(a9.d)){x=a9.e
x.toString
return new C.Sm(x,new C.cXT(a9),b0)}w=a9.gQZ()
v=C.a33(J.w(a9.d,"metricas"))
u=new B.aK(Date.now(),0,!1)
x=w.h(0,"online_agora")
t=J.fF(x)
s=t.u(x,!0)||t.u(x,1)||B.n(x).toLowerCase()==="true"||C.dLy(w.h(0,b1),u)
r=C.f2(w.h(0,"celular"),C.f2(w.h(0,"whatsapp"),""))
x=y.j
q=x.b(w.h(0,b2))?J.bB(x.a(w.h(0,b2)),new C.cXU(),y.N).bE(0,new C.cXV()).a3(0,", "):C.f2(w.h(0,b2),"")
p=x.b(w.h(0,b3))?J.bB(x.a(w.h(0,b3)),new C.cXW(),y.N).bE(0,new C.cXX()).a3(0,", "):C.f2(w.h(0,b3),"")
o=C.a32(J.w(a9.d,"funcoes"))
n=C.a32(J.w(a9.d,"eventos"))
m=C.a33(J.w(a9.d,"assinatura"))
if(x.b(J.w(a9.d,b4))){x=J.bB(x.a(J.w(a9.d,b4)),new C.cXY(),y.N).bE(0,new C.cXZ())
l=B.G(x,x.$ti.i("J.E"))}else l=A.t
x=B.p(18)
t=B.ah(A.a0,1)
k=y.p
j=B.a([new C.a0d(w,34,b0)],k)
if(s)j.push(D.RS)
i=B.a([B.d(C.aYS(w),b0,b0,b0,b0,b0,G.av1,b0,b0,b0)],k)
if(a9.gaAp())i.push(D.azK)
h=w.h(0,"premium")
g=J.fF(h)
if(g.u(h,!0)||g.u(h,1)||B.n(h).toLowerCase()==="true")i.push(D.Vh)
if(s)i.push(D.fmq)
if(a9.gZ4())i.push(D.azL)
i=B.cv(A.az,i,A.fm,b0,5,6)
h=B.d(C.f2(w.h(0,"email"),"Sem e-mail"),b0,b0,b0,b0,b0,R.hC,b0,b0,b0)
x=B.r(b0,B.cv(A.az,B.a([new B.aN(A.U,b0,A.Z,A.v,j,b0),new B.b4(D.aHC,B.x(B.a([i,H.fi,h,H.fi,B.d(s?"Agora em "+C.f2(w.h(0,b5),C.dMR(C.f2(w.h(0,b6),""))):"\xdaltimo sinal "+C.dVd(w.h(0,b1),u),b0,b0,b0,b0,b0,A.is,b0,b0,b0)],k),A.n,b0,A.d,A.e,0,A.i),b0)],k),A.fm,b0,14,16),A.h,b0,b0,new B.u(A.y,b0,t,x,b0,b0,A.k),b0,b0,b0,b0,A.ek,b0,b0,1/0)
t=J.P(v)
j=a9.brP(B.a([new B.aG("Tempo hoje",C.dW9(C.ie(t.h(v,"segundos_hoje"))),A.nC),new B.aG("Entradas hoje",""+C.ie(t.h(v,"acessos_hoje")),Q.El),new B.aG("Tempo em 30 dias",C.dW9(C.ie(t.h(v,"segundos_30d"))),A.iL),new B.aG("Dias ativos em 30 dias",""+C.ie(t.h(v,"dias_ativos_30d")),L.Ef),new B.aG("Quest\xf5es respondidas",""+C.ie(t.h(v,"questoes_respondidas")),A.nB),new B.aG("Acertos em quest\xf5es",""+C.ie(t.h(v,"questoes_acertos")),A.cX),new B.aG("Flashcards revisados",""+C.ie(t.h(v,"flashcards_revisados")),A.mh),new B.aG("Sess\xf5es de estudo",""+C.ie(t.h(v,"sessoes_estudo")),A.ck),new B.aG("Favoritos",""+C.ie(t.h(v,"favoritos")),A.c4),new B.aG("Grifos",""+C.ie(t.h(v,"grifos")),A.nz),new B.aG("Anota\xe7\xf5es",""+C.ie(t.h(v,"anotacoes")),A.p_),new B.aG("Mapas favoritos",""+C.ie(t.h(v,"mapas_favoritos")),A.ib)],y.c))
i=a9.i6("E-mail",w.h(0,"email"))
h=a9.i6("Celular ou WhatsApp",r.length===0?b7:r)
g=a9.i6("Origem da conta",C.aYX(w.h(0,"provider")))
f=a9.i6("Cadastro",C.Cq(w.h(0,b8)))
e=a9.i6("\xdaltimo login",C.Cq(w.h(0,"ultimo_acesso_em")))
d=a9.i6("Momento escolhido",C.f2(w.h(0,"persona_label"),C.f2(w.h(0,b9),b7)))
a0=a9.i6("Categoria",C.f2(w.h(0,b9),b7))
a1=a9.i6("G\xeanero informado",C.f2(w.h(0,"genero"),b7))
a2=a9.i6("Faixa et\xe1ria",C.f2(w.h(0,"faixa_etaria"),b7))
a3=a9.i6("Dor principal",C.f2(w.h(0,"dor_label"),b7))
a4=a9.i6("\xc1reas de interesse",q.length===0?b7:q)
i=a9.a3g("Cadastro e triagem",B.a([i,h,g,f,e,d,a0,a1,a2,a3,a4,a9.i6("Interesses",p.length===0?b7:p),a9.i6("Triagem respondida em",C.Cq(w.h(0,"triagem_em")))],k))
h=a9.i6("Fun\xe7\xe3o atual",C.f2(w.h(0,b5),C.dMR(C.f2(w.h(0,b6),""))))
g=a9.i6("Primeiro acesso hoje",C.Cq(t.h(v,"primeiro_acesso_hoje")))
t=a9.i6("\xdaltimo acesso hoje",C.Cq(t.h(v,"ultimo_acesso_hoje")))
f=w.h(0,"premium")
e=J.fF(f)
d=a9.i6("Plano",e.u(f,!0)||e.u(f,1)||B.n(f).toLowerCase()==="true"||C.f2(w.h(0,c0),"").length!==0?C.f2(w.h(0,c0),C.f2(w.h(0,"plano"),"Premium")):"Gratuito")
a0=J.P(m)
a1=a9.i6("Situa\xe7\xe3o do plano",C.f2(w.h(0,"cliente_status"),C.f2(a0.h(m,"status"),C.f2(w.h(0,"plano_status"),"Sem assinatura"))))
a2=w.h(0,"cliente_inicio_em")
f=a2==null?a0.h(m,"inicio_em"):a2
f=a9.i6("In\xedcio do plano",C.Cq(f==null?w.h(0,"plano_inicio_em"):f))
if(A.b.k(C.f2(w.h(0,c0),"").toLowerCase(),"vital"))e="Sem renova\xe7\xe3o, vital\xedcio"
else{e=w.h(0,"cliente_renovacao_em")
if(e==null)e=w.h(0,c1)
e=C.Cq(e==null?a0.h(m,"fim_em"):e)}e=a9.i6("Renova\xe7\xe3o",e)
a2=w.h(0,c1)
t=B.a([h,g,t,d,a1,f,e,a9.i6("Fim do per\xedodo",C.Cq(a2==null?a0.h(m,"fim_em"):a2)),a9.i6("Origem do plano",C.f2(w.h(0,"cliente_origem"),C.f2(a0.h(m,"origem"),b7)))],k)
if(o.length!==0)t.push(a9.i6("Fun\xe7\xe3o mais acessada",C.f2(J.w(A.c.gN(o),c2),"Fun\xe7\xe3o")+", "+C.ie(J.w(A.c.gN(o),"acessos"))+" acessos"))
x=B.a([x,A.J,j,A.J,i,A.J,a9.a3g("Presen\xe7a e plano",t)],k)
if(o.length!==0){t=B.a([],k)
for(j=o.length,a5=0;a5<o.length;o.length===j||(0,B.I)(o),++a5){a6=o[a5]
i=J.P(a6)
h=i.h(a6,c2)
a7=A.b.q(B.n(h==null?"":h))
h=a7.length===0||a7==="null"?"Fun\xe7\xe3o":a7
g=C.ie(i.h(a6,"acessos"))
i=C.Gu(i.h(a6,c3))==null?"":", \xfaltimo "+C.Cq(i.h(a6,c3))
t.push(a9.i6(h,""+g+" acessos"+i))}A.c.v(x,B.a([A.J,a9.a3g("Fun\xe7\xf5es mais usadas",t)],k))}if(n.length!==0){t=B.a([],k)
for(j=n.length,i=y.s,h=y.U,a5=0;a5<n.length;n.length===j||(0,B.I)(n),++a5){a8=n[a5]
g=J.P(a8)
f=g.h(a8,c2)
a7=A.b.q(B.n(f==null?"":f))
f=a7.length===0||a7==="null"?"Atividade":a7
e=C.Cq(g.h(a8,b8))
g=g.h(a8,"detalhe")
a7=A.b.q(B.n(g==null?"":g))
t.push(a9.i6(f,new B.R(B.a([e,a7.length===0||a7==="null"?"":a7],i),new C.cY_(),h).a3(0," \xb7 ")))}A.c.v(x,B.a([A.J,a9.a3g("Atividade recente",t)],k))}if(l.length!==0){t=B.p(16)
j=B.ah(A.ai.j(0.55),1)
A.c.v(x,B.a([A.J,B.r(b0,B.d("Fontes ainda n\xe3o ativadas no servidor: "+A.c.a3(l,", ")+". Elas n\xe3o foram contadas como zero.",b0,b0,b0,b0,b0,D.Ud,b0,b0,b0),A.h,b0,b0,new B.u(A.y,b0,j,t,b0,b0,A.k),b0,b0,b0,b0,A.bd,b0,b0,1/0)],k))}x.push(A.aE)
x.push(a9.ba6())
return B.bo(!0,b0,B.a([B.aR(new B.b4(K.Wr,B.x(x,A.n,b0,A.d,A.e,0,A.i),b0),b0,b0,b0)],k),b0,b0,A7.hq,b0,b0,A.B,!1)},
brP(d){return B.dn(new C.cY0(d))},
a3g(d,e){var x=null,w=B.p(16),v=B.ah(A.a0,1),u=B.a([B.d(d,x,x,x,x,x,E.t6,x,x,x),A.M],y.p)
A.c.v(u,e)
return B.r(x,B.x(u,A.n,x,A.d,A.e,0,A.i),A.h,x,x,new B.u(A.y,x,v,w,x,x,A.k),x,x,x,x,A.ac,x,x,1/0)},
i6(d,e){return new B.C(Y.Mv,B.dn(new C.cY1(d,C.f2(e,"N\xe3o informado"))),null)},
ba6(){var x,w=this,v=null,u=w.gaAp()||w.gbnx(),t=B.p(16),s=B.ah(A.o.j(0.5),1),r=B.d(u?"Conta de administrador ou a sua pr\xf3pria conta n\xe3o pode ser banida nem exclu\xedda por aqui.":"Banir impede entrar com este e-mail e pode ser desfeito. Excluir \xe9 definitivo.",v,v,v,v,v,D.dWS,v,v,v),q=!u,p=!q||w.r?v:new C.cXJ(w),o=B.al(w.gZ4()?D.bnB:G.a1M,v,v,v,v,v)
p=B.fj(o,D.fbj,B.d(w.gZ4()?"Desbanir conta":"Banir conta",v,v,v,v,v,v,v,v,v),p,v)
o=B.bN(A.o,v,v,v,v,v,v,v,v,v,v,v,v,v)
q=!q||w.r?v:new C.cXK(w)
x=y.p
return B.r(v,B.x(B.a([D.edL,A.ah,r,A.a7,B.cv(A.az,B.a([p,F.d_(w.r?V.A2:A5.yL,D.f6W,D.eh1,q,o)],x),A.aM,v,10,10)],x),A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.u(A.y,v,s,t,v,v,A.k),v,v,v,v,A.ac,v,v,1/0)}}
C.api.prototype={
p(){var x=this,w=x.au$
if(w!=null)w.W(0,x.gcU())
x.au$=null
x.a5()},
bg(){this.bV()
this.bT()
this.cV()}}
var z=a.updateTypes(["hU(D)","V<c,@>(Q?)"])
C.dMS.prototype={
$1(d){return d.length===0?d:d[0].toUpperCase()+A.b.aA(d,1)},
$S:7}
C.dBo.prototype={
$2(d,e){return new B.aU(B.n(d),e,y.I)},
$S:250}
C.bWn.prototype={
$2(d,e){},
$S:74}
C.dy6.prototype={
$0(){return T.ob(this.a,null)},
$S:0}
C.cXL.prototype={
$0(){var x=this.a
x.f=!0
x.e=null},
$S:0}
C.cXM.prototype={
$0(){var x=this.a
x.d=this.b
x.f=!1},
$S:0}
C.cXN.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.cXQ.prototype={
$1(d){var x=null,w=B.d(this.a,x,x,x,x,x,x,x,x,x),v=B.d(this.b,x,x,x,x,x,x,x,x,x),u=B.dk(A_.o3,x,x,x,new C.cXO(d),x,x),t=this.c,s=B.bN(t==="unban"?A.aj:A.o,x,x,x,x,x,x,x,x,x,x,x,x,x)
switch(t){case"ban":t="Banir conta"
break
case"unban":t="Desbanir conta"
break
default:t="Excluir definitivamente"
break}return P.nB(B.a([u,B.cp(B.d(t,x,x,x,x,x,x,x,x,x),x,new C.cXP(d),s)],y.p),x,v,x,x,w)},
$S:z+0}
C.cXO.prototype={
$0(){B.ad(this.a,!1).aH(!1)
return null},
$S:0}
C.cXP.prototype={
$0(){B.ad(this.a,!1).aH(!0)
return null},
$S:0}
C.cXR.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cXS.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cY2.prototype={
$0(){this.a.hg()
return null},
$S:0}
C.cXT.prototype={
$0(){this.a.hg()
return null},
$S:0}
C.cXU.prototype={
$1(d){return A.b.q(B.n(d))},
$S:24}
C.cXV.prototype={
$1(d){return d.length!==0},
$S:1}
C.cXW.prototype={
$1(d){return A.b.q(B.n(d))},
$S:24}
C.cXX.prototype={
$1(d){return d.length!==0},
$S:1}
C.cXY.prototype={
$1(d){return A.b.q(B.n(d))},
$S:24}
C.cXZ.prototype={
$1(d){return d.length!==0},
$S:1}
C.cY_.prototype={
$1(d){return d.length!==0},
$S:1}
C.cY0.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
if(o>=760)x=4
else x=o>=480?3:2
w=(o-(x-1)*10)/x
o=y.p
v=B.a([],o)
for(u=this.a,t=0;t<12;++t){s=u[t]
r=new B.ap(16,16)
q=new B.as(A.a0,1,A.D,-1)
v.push(new B.aa(w,p,B.r(p,B.x(B.a([B.al(s.c,A.bT,p,p,p,21),A0.fj,B.d(s.b,p,2,p,p,p,N.Ix,p,p,p),A.cx,B.d(s.a,p,2,p,p,p,D.dZH,p,p,p)],o),A.n,p,A.d,A.e,0,A.i),A.h,p,S.Wt,new B.u(A.y,p,new B.bq(q,q,q,q),new B.ay(r,r,r,r),p,p,A.k),p,p,p,p,A.ut,p,p,p),p))}return B.cv(A.az,v,A.aM,p,10,10)},
$S:120}
C.cY1.prototype={
$2(d,e){var x=this,w=null
if(e.b<520)return B.x(B.a([B.d(x.a,w,w,w,w,w,M.t8,w,w,w),A.cx,I.jo(x.b,w,w,D.aw4,w)],y.p),A.n,w,A.d,A.e,0,A.i)
return B.M(B.a([new B.aa(210,w,B.d(x.a,w,w,w,w,w,A6.aw8,w,w,w),w),B.Z(I.jo(x.b,w,w,D.aw4,w),1)],y.p),A.n,w,A.d,A.e,0,w,w)},
$S:129}
C.cXJ.prototype={
$0(){var x=this.a
x.BF(x.gZ4()?"unban":"ban")
return null},
$S:0}
C.cXK.prototype={
$0(){this.a.BF("delete")
return null},
$S:0};(function aliases(){var x=C.api.prototype
x.b5V=x.p})();(function installTearOffs(){var x=a._static_1
x(C,"eJr","a33",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.bY,[C.dMS,C.cXQ,C.cXU,C.cXV,C.cXW,C.cXX,C.cXY,C.cXZ,C.cY_])
w(B.cK,[C.dBo,C.bWn,C.cY0,C.cY1])
w(B.X,[C.ajv,C.uM])
w(B.a7,[C.api,C.aUi])
v(C.aPB,C.api)
w(B.a_,[C.a0d,C.Gh,C.Sm])
w(B.ck,[C.dy6,C.cXL,C.cXM,C.cXN,C.cXO,C.cXP,C.cXR,C.cXS,C.cY2,C.cXT,C.cXJ,C.cXK])
x(C.api,B.er)})()
B.bF(b.typeUniverse,JSON.parse('{"ajv":{"X":[],"m":[]},"uM":{"X":[],"m":[]},"aPB":{"a7":["ajv"]},"a0d":{"a_":[],"m":[]},"Gh":{"a_":[],"m":[]},"Sm":{"a_":[],"m":[]},"aUi":{"a7":["uM"]}}'))
var y=(function rtii(){var x=B.K
return{k:x("aK"),c:x("q<+(c,c,af)>"),s:x("q<c>"),p:x("q<m>"),j:x("L<@>"),I:x("aU<c,@>"),P:x("V<c,@>"),f:x("V<@,@>"),e:x("ab<c,c>"),w:x("d5"),N:x("c"),t:x("aZ<U>"),O:x("z<c>"),U:x("R<c>"),q:x("fl"),y:x("A"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aHC=new B.aC(220,1/0,0,1/0)
D.bnB=new B.af(61846,"MaterialIcons",!1)
D.Ew=new B.a4(X.hs,null,A.a4,null,null,null)
D.btc=new B.a4(A.lo,42,A.bT,null,null,null)
D.a69=x(["avatar_url","foto_url","photo_url","picture","avatar"],y.s)
D.azy=new C.ajv(null)
D.RS=new B.e0(null,null,0,0,null,null,D.azy,null)
D.dWS=new B.t(!0,A.a4,null,null,null,null,null,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZH=new B.t(!0,A.a4,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aw4=new B.t(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Ud=new B.t(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edL=new B.E("Gerenciar conta",null,E.t6,null,null,null,null,null,null,null,null)
D.eh1=new B.E("Excluir conta",null,null,null,null,null,null,null,null,null,null)
D.f6W=new B.z("admin-usuario-excluir",y.O)
D.fbj=new B.z("admin-usuario-banir",y.O)
D.fmq=new C.Gh("ONLINE AGORA",A.bu,null)
D.Vh=new C.Gh("PREMIUM",A.ai,null)
D.azK=new C.Gh("ADMIN",A.o,null)
D.azL=new C.Gh("BANIDO",A.cu,null)})()};
(a=>{a["G+d7I65ngkO4axlerkT2VpALDl0="]=a.current})($__dart_deferred_initializers__);