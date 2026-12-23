((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,E,F,K,L,G,M,H,N,O,P,Q,R,S,T,U,V,W,X,Y,C={
dw9(d,e){var x,w=C.Ff(d)
if(w==null)return!1
x=e.dd(w).a
return x>=-6e7&&x<=3e8},
dxk(d){var x,w,v=A.b.u(d).toLowerCase()
if(v.length===0||v==="/")return"In\xedcio"
if(A.b.S(v,"/admin-clientes"))return"Admin, Clientes"
if(A.b.S(v,"/admin-cadastros"))return"Admin, Cadastro"
if(A.b.S(v,"/admin"))return"\xc1rea Admin"
if(A.b.S(v,"/vade-mecum")||A.b.S(v,"/leis"))return"Vade Mecum"
if(A.b.S(v,"/aulas"))return"Aulas Interativas"
if(A.b.S(v,"/biblioteca"))return"Biblioteca"
if(A.b.S(v,"/tutoriais"))return"Tutoriais"
if(A.b.S(v,"/praticar")||A.b.S(v,"/questoes")||A.b.S(v,"/flashcards")||A.b.S(v,"/simulados")||A.b.S(v,"/licoes"))return"Praticar"
if(A.b.S(v,"/chat"))return"Chat Jur\xeddico"
if(A.b.S(v,"/me-explique")||A.b.S(v,"/professor"))return"Professor"
if(A.b.S(v,"/horus"))return"Horus"
if(A.b.S(v,"/dicionario"))return"Dicion\xe1rio Jur\xeddico"
if(A.b.S(v,"/mapas"))return"Mapas Mentais"
if(A.b.S(v,"/resumos"))return"Resumos"
if(A.b.S(v,"/audioaulas"))return"Audioaulas"
if(A.b.S(v,"/videoaulas"))return"Videoaulas"
if(A.b.S(v,"/pilulas"))return"P\xedlulas"
if(A.b.S(v,"/filmes"))return"Filmes Jur\xeddicos"
if(A.b.S(v,"/boletins"))return"Boletins"
if(A.b.S(v,"/noticias")||A.b.S(v,"/feed"))return"Not\xedcias"
if(A.b.S(v,"/blog"))return"Blog"
if(A.b.S(v,"/offline")||A.b.S(v,"/modo-offline"))return"Offline"
if(A.b.S(v,"/planos")||A.b.S(v,"/assinatura"))return"Planos"
if(A.b.S(v,"/perfil")||A.b.S(v,"/conta"))return"Conta"
if(A.b.S(v,"/configuracoes"))return"Configura\xe7\xf5es"
if(A.b.S(v,"/buscar"))return"Busca"
if(A.b.S(v,"/desktop"))return"Desktop"
x=B.W("^/+",!0,!1,!1,!1)
w=A.c.gP(B.aa(v,x,"").split("/"))
if(w.length===0)return"In\xedcio"
return new B.a8(B.a(B.aa(w,"-"," ").split(" "),y.s),new C.dxl(),y.e).a3(0," ")},
dGi(d){var x,w,v,u,t=Math.max(0,A.m.ab(d))
if(t<60)return B.n(t)+" s"
x=A.m.ai(t,60)
if(x<60)return""+x+" min"
w=A.m.ai(x,60)
v=A.m.a2(x,60)
u=""+w
return v===0?u+"h":u+"h "+v+"min"},
a1x(d){if(y.P.b(d))return d
if(y.f.b(d))return J.mB(d,new C.dmT(),y.N,y.z)
return B.I(y.N,y.z)},
a1w(d){var x
if(!y.j.b(d))return N.bx
x=J.bC(d,C.esd(),y.P)
x=B.G(x,x.$ti.i("as.E"))
x.$flags=1
return x},
jc(d){var x
if(typeof d=="number")return A.l.ab(d)
x=B.bg(B.n(d==null?"":d),null)
return x==null?0:x},
eR(d,e){var x=A.b.u(B.n(d==null?"":d))
return x.length===0||x==="null"?e:x},
Ff(d){var x
if(y.k.b(d))return d.iv()
x=B.eX(B.n(d==null?"":d))
return x==null?null:x.iv()},
Bj(d){var x=C.Ff(d)
if(x==null)return"Sem registro"
return A.b.aR(A.m.n(x.geo()),2,"0")+"/"+A.b.aR(A.m.n(x.ge2()),2,"0")+"/"+x.gdQ()+" \xe0s "+A.b.aR(A.m.n(x.gTB()),2,"0")+":"+A.b.aR(A.m.n(x.gU8()),2,"0")},
dFv(d,e){var x,w,v=C.Ff(d)
if(v==null)return"sem sinal"
x=e.dd(v).a
if(A.m.ai(x,1e6)<45)return"agora"
w=A.m.ai(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=A.m.ai(x,36e8)
if(w<24)return"h\xe1 "+w+"h"
return"h\xe1 "+A.m.ai(x,864e8)+" d"},
aVL(d){var x,w=J.R(d),v=C.eR(w.h(d,"nome"),"")
if(v.length!==0)return v
x=C.eR(w.h(d,"email"),"")
return A.b.k(x,"@")?A.c.gP(x.split("@")):"Sem nome"},
ep8(d){var x=A.b.e_(A.b.u(d),B.W("\\s+",!0,!1,!1,!1))
if(x.length===0||A.c.gP(x).length===0)return"?"
if(x.length===1)return A.c.gP(x)[0].toUpperCase()
return(A.c.gP(x)[0]+A.c.gal(x)[0]).toUpperCase()},
aVO(d){var x
switch(C.eR(d,"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
dn1(d){var x=B.n(d)
if(A.b.k(x,"PGRST202")||A.b.k(x,"404")||A.b.k(x,"Could not find the function"))return"A tabela de presen\xe7a e as fun\xe7\xf5es do Cadastro ainda n\xe3o foram ativadas no servidor. A migration 024 precisa rodar no banco do Estudos."
if(A.b.k(x,"admin_required")||A.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(A.b.k(x,"Failed host lookup")||A.b.k(x,"SocketException")||A.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os cadastros agora."},
Sg(d,e){var x=0,w=B.l(y.P),v,u,t
var $async$Sg=B.h(function(f,g){if(f===1)return B.i(g,w)
for(;;)switch(x){case 0:u=$.bb().b
u===$&&B.f()
t=C
x=3
return B.b(u.it(d,e,y.z).aJ(0,A.eo),$async$Sg)
case 3:v=t.a1x(g)
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$Sg,w)},
dTn(d,e,f,g){var x=null,w=y.p
w=B.a([B.aR(!1,A.D,!0,x,B.au(!1,x,!0,A_.vU,A.au,!0,x,x,x,x,x,x,x,x,x,x,x,new C.djH(d),x,x,x,x,x,x,x),A.h,A.aH,0,x,x,A.au,x,x,A.O),A.S,B.Z(B.w(B.a([B.d(g,x,1,A.v,x,x,D.aux,x,x,x),B.d(f,x,1,A.v,x,x,V.bu,x,x,x)],w),A.n,x,A.ak,A.e,0,A.i),1)],w)
A.c.v(w,e)
return B.q(x,new B.ac(x,68,B.K(w,A.j,x,A.d,A.e,0,x,x),x),A.h,x,x,R.lC,x,x,x,x,A.cn,x,x,x)},
dxl:function dxl(){},
dmT:function dmT(){},
ahx:function ahx(d){this.a=d},
aMK:function aMK(d,e){var _=this
_.d=$
_.ce$=d
_.au$=e
_.c=_.a=null},
ZK:function ZK(d,e,f){this.c=d
this.d=e
this.a=f},
bQO:function bQO(){},
Bd:function Bd(d,e,f){this.c=d
this.d=e
this.a=f},
QW:function QW(d,e,f){this.c=d
this.d=e
this.a=f},
djH:function djH(d){this.a=d},
ue:function ue(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aRj:function aRj(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=!1
_.c=_.a=null},
cMT:function cMT(d){this.a=d},
cMU:function cMU(d,e){this.a=d
this.b=e},
cMV:function cMV(d,e){this.a=d
this.b=e},
cMY:function cMY(d,e,f){this.a=d
this.b=e
this.c=f},
cMW:function cMW(d){this.a=d},
cMX:function cMX(d){this.a=d},
cMZ:function cMZ(d){this.a=d},
cN_:function cN_(d){this.a=d},
cNa:function cNa(d){this.a=d},
cN0:function cN0(d){this.a=d},
cN1:function cN1(){},
cN2:function cN2(){},
cN3:function cN3(){},
cN4:function cN4(){},
cN5:function cN5(){},
cN6:function cN6(){},
cN7:function cN7(){},
cN8:function cN8(d){this.a=d},
cN9:function cN9(d,e){this.a=d
this.b=e},
cMR:function cMR(d){this.a=d},
cMS:function cMS(d){this.a=d},
anc:function anc(){}},D,Z,A_,A0,A1,A2,I,A3,A4
J=c[1]
B=c[0]
A=c[2]
E=c[227]
F=c[71]
K=c[476]
L=c[310]
G=c[242]
M=c[433]
H=c[284]
N=c[243]
O=c[810]
P=c[270]
Q=c[302]
R=c[262]
S=c[385]
T=c[228]
U=c[265]
V=c[259]
W=c[285]
X=c[308]
Y=c[562]
C=a.updateHolder(c[108],C)
D=c[248]
Z=c[307]
A_=c[261]
A0=c[900]
A1=c[614]
A2=c[829]
I=c[266]
A3=c[980]
A4=c[569]
C.ahx.prototype={
M(){return new C.aMK(null,null)}}
C.aMK.prototype={
a0(){var x,w=this
w.a6()
x=B.cp(null,S.iJ,null,1,null,w)
x.wu(0,!0)
w.d!==$&&B.bX()
w.d=x},
p(){var x=this.d
x===$&&B.f()
x.p()
this.b3u()},
A(d){var x,w,v=null,u=B.af(d,A.aV,y.w).w
this.a.toString
x=B.q(v,v,A.h,v,v,new B.u(A.bA,v,v,v,v,v,A.ad),v,10,v,v,v,v,v,10)
if(u.ax)return x
u=y.t
w=this.d
w===$&&B.f()
return new B.ei(new B.b7(w,new B.b2(0.45,1,u),u.i("b7<bw.T>")),!1,x,v)}}
C.ZK.prototype={
A(d){var x,w,v,u,t,s,r=null,q=this.c,p=J.R(q),o=0
for(;;){if(!(o<5)){x=""
break}w=p.h(q,D.a4O[o])
v=A.b.u(B.n(w==null?"":w))
u=v.length===0||v==="null"?"":v
if(A.b.S(u,"http")){x=u
break}++o}t=C.aVL(q)
q=B.n(p.h(q,"id"))
p=this.d
w=x.length===0
s=w?r:new B.oc(x,1,r,A.cc)
w=w?r:new C.bQO()
return T.M3(A.aH,B.d(C.ep8(t),r,r,r,r,r,B.ad(r,r,A.a7,r,r,r,r,r,r,r,r,p*0.72,r,r,A.I,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),s,new B.F("admin-cadastro-avatar-"+q,y.O),w,p)}}
C.Bd.prototype={
A(d){var x=null,w=this.d,v=w.j(0.16),u=B.p(999),t=B.ab(w.j(0.55),1)
return B.q(x,B.d(this.c,x,x,x,x,x,B.ad(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.I,x,x,!0,x,0.4,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.u(v,x,t,u,x,x,A.k),x,x,x,x,A.LE,x,x,x)}}
C.QW.prototype={
A(d){var x=null,w=this.c
return B.aZ(B.dE(B.w(B.a([D.brn,A.ag,B.d(C.dn1(w),x,x,x,x,x,D.SO,A.K,x,x),A.Y,B.d(B.n(w),x,3,A.v,x,x,W.fm,A.K,x,x),A.L,G.d3(U.iR,x,A.cV,this.d,x)],y.p),A.j,x,A.d,A.J,0,A.i),x,A.E,x,A.cj,x,x,!1,A.C),x,x,x)}}
C.ue.prototype={
M(){return new C.aRj(A.c_)}}
C.aRj.prototype={
gQ7(){var x=B.ca(this.a.c,y.N,y.z)
x.v(0,C.a1x(J.x(this.d,"usuario")))
return x},
a0(){this.a6()
this.hb()},
hb(){var x=0,w=B.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$hb=B.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.c!=null)s.l(new C.cMT(s))
u=4
x=7
return B.b(C.Sg("admin_dossie_usuario_estudos",B.a4(["p_user_id",C.eR(J.x(s.a.c,"id"),"")],y.N,y.z)),$async$hb)
case 7:o=e
r=o
if(s.c==null){x=1
break}s.l(new C.cMU(s,r))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=B.a1(m)
p=B.an(m)
if(s.c==null){x=1
break}s.l(new C.cMV(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$hb,w)},
gayl(){var x=this.gQ7().h(0,"admin"),w=J.ft(x)
return w.t(x,!0)||w.t(x,1)||B.n(x).toLowerCase()==="true"||B.wm(C.eR(this.gQ7().h(0,"email"),""))},
gbk1(){var x,w,v,u,t
try{v=$.bb().b
v===$&&B.f()
v=v.gaL().e.a
v=v==null?null:v.r
v=v==null?null:v.a
u=C.eR(J.x(this.a.c,"id"),"")
return v===u}catch(t){x=B.a1(t)
w=B.an(t)
return!1}},
gXV(){var x=C.Ff(this.gQ7().h(0,"banido_ate"))
return x!=null&&x.jp(new B.aQ(Date.now(),0,!1))},
B5(d){return this.bgF(d)},
bgF(a0){var x=0,w=B.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$B5=B.h(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:g=r.gQ7()
f=C.aVL(g)
e=C.eR(g.h(0,"email"),"sem e-mail")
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
return B.b(F.lW(null,null,!0,null,new C.cMY(l,k,a0),j,null,!0,y.y),$async$B5)
case 3:if(a2!==!0||r.c==null){x=1
break}r.l(new C.cMZ(r))
u=5
x=8
return B.b(C.Sg("admin_gerenciar_usuario_estudos",B.a4(["p_user_id",C.eR(J.x(r.a.c,"id"),""),"p_acao",a0],y.N,y.z)),$async$B5)
case 8:i=a2
q=i
if(r.c==null){s=[1]
x=6
break}l=J.x(q,"mensagem")
p=null
switch(a0){case"ban":p="Conta banida."
break
case"unban":p="Conta desbanida."
break
default:p="Conta exclu\xedda."
break}o=C.eR(l,p)
r.c.X(y.q).f.ap(B.c6(null,null,null,null,null,A.r,null,B.d(o,null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
x=a0==="delete"?9:11
break
case 9:p=r.c
p.toString
B.ai(p,!1).aG(!0)
x=10
break
case 11:x=12
return B.b(r.hb(),$async$B5)
case 12:case 10:s.push(7)
x=6
break
case 5:u=4
d=t.pop()
n=B.a1(d)
m=B.an(d)
p=r.c
if(p==null){s=[1]
x=6
break}p.X(y.q).f.ap(B.c6(null,null,null,null,null,A.r,null,B.d("N\xe3o foi poss\xedvel concluir. "+C.dn1(n),null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.l(new C.cN_(r))
x=s.pop()
break
case 7:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$B5,w)},
A(d){var x=null,w=y.p
return B.bP(x,A.R,B.cj(!1,B.w(B.a([C.dTn(d,B.a([B.aW(x,x,x,x,D.Dp,x,x,new C.cNa(this),x,x,x,"Atualizar dossi\xea",x)],w),"Cadastro, presen\xe7a e m\xe9tricas","Usu\xe1rio"),B.Z(this.ab9(),1)],w),A.j,x,A.d,A.e,0,A.i),A.W,!0),x,x,x)},
ab9(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="ultimo_sinal_em",b2="areas_interesse",b3="interesses",b4="fontes_indisponiveis",b5="funcao_atual",b6="rota_atual",b7="N\xe3o informado",b8="criado_em",b9="categoria",c0="cliente_plano",c1="cliente_fim_em",c2="rotulo",c3="ultimo_em"
if(a9.f&&J.bD(a9.d))return P.fI
if(a9.e!=null&&J.bD(a9.d)){x=a9.e
x.toString
return new C.QW(x,new C.cN0(a9),b0)}w=a9.gQ7()
v=C.a1x(J.x(a9.d,"metricas"))
u=new B.aQ(Date.now(),0,!1)
x=w.h(0,"online_agora")
t=J.ft(x)
s=t.t(x,!0)||t.t(x,1)||B.n(x).toLowerCase()==="true"||C.dw9(w.h(0,b1),u)
r=C.eR(w.h(0,"celular"),C.eR(w.h(0,"whatsapp"),""))
x=y.j
q=x.b(w.h(0,b2))?J.bC(x.a(w.h(0,b2)),new C.cN1(),y.N).bC(0,new C.cN2()).a3(0,", "):C.eR(w.h(0,b2),"")
p=x.b(w.h(0,b3))?J.bC(x.a(w.h(0,b3)),new C.cN3(),y.N).bC(0,new C.cN4()).a3(0,", "):C.eR(w.h(0,b3),"")
o=C.a1w(J.x(a9.d,"funcoes"))
n=C.a1w(J.x(a9.d,"eventos"))
m=C.a1x(J.x(a9.d,"assinatura"))
if(x.b(J.x(a9.d,b4))){x=J.bC(x.a(J.x(a9.d,b4)),new C.cN5(),y.N).bC(0,new C.cN6())
l=B.G(x,x.$ti.i("M.E"))}else l=A.u
x=B.p(18)
t=B.ab(A.a2,1)
k=y.p
j=B.a([new C.ZK(w,34,b0)],k)
if(s)j.push(D.Qe)
i=B.a([B.d(C.aVL(w),b0,b0,b0,b0,b0,D.dSR,b0,b0,b0)],k)
if(a9.gayl())i.push(D.ay8)
h=w.h(0,"premium")
g=J.ft(h)
if(g.t(h,!0)||g.t(h,1)||B.n(h).toLowerCase()==="true")i.push(D.TR)
if(s)i.push(D.feN)
if(a9.gXV())i.push(D.ay9)
i=B.cs(A.aA,i,A.ht,b0,5,6)
h=B.d(C.eR(w.h(0,"email"),"Sem e-mail"),b0,b0,b0,b0,b0,X.ha,b0,b0,b0)
x=B.q(b0,B.cs(A.aA,B.a([new B.aO(A.U,b0,A.a1,A.r,j,b0),new B.bd(D.aG3,B.w(B.a([i,H.eO,h,H.eO,B.d(s?"Agora em "+C.eR(w.h(0,b5),C.dxk(C.eR(w.h(0,b6),""))):"\xdaltimo sinal "+C.dFv(w.h(0,b1),u),b0,b0,b0,b0,b0,A.hW,b0,b0,b0)],k),A.n,b0,A.d,A.e,0,A.i),b0)],k),A.ht,b0,14,16),A.h,b0,b0,new B.u(A.w,b0,t,x,b0,b0,A.k),b0,b0,b0,b0,A.ea,b0,b0,1/0)
t=J.R(v)
j=a9.bo6(B.a([new B.aH("Tempo hoje",C.dGi(C.jc(t.h(v,"segundos_hoje"))),A.oO),new B.aH("Entradas hoje",""+C.jc(t.h(v,"acessos_hoje")),Y.Dd),new B.aH("Tempo em 30 dias",C.dGi(C.jc(t.h(v,"segundos_30d"))),A.jy),new B.aH("Dias ativos em 30 dias",""+C.jc(t.h(v,"dias_ativos_30d")),A1.D7),new B.aH("Quest\xf5es respondidas",""+C.jc(t.h(v,"questoes_respondidas")),A.qO),new B.aH("Acertos em quest\xf5es",""+C.jc(t.h(v,"questoes_acertos")),A.da),new B.aH("Flashcards revisados",""+C.jc(t.h(v,"flashcards_revisados")),A.qP),new B.aH("Sess\xf5es de estudo",""+C.jc(t.h(v,"sessoes_estudo")),A.cK),new B.aH("Favoritos",""+C.jc(t.h(v,"favoritos")),A.ca),new B.aH("Grifos",""+C.jc(t.h(v,"grifos")),A.oJ),new B.aH("Anota\xe7\xf5es",""+C.jc(t.h(v,"anotacoes")),A.De),new B.aH("Mapas favoritos",""+C.jc(t.h(v,"mapas_favoritos")),A.hK)],y.c))
i=a9.hZ("E-mail",w.h(0,"email"))
h=a9.hZ("Celular ou WhatsApp",r.length===0?b7:r)
g=a9.hZ("Origem da conta",C.aVO(w.h(0,"provider")))
f=a9.hZ("Cadastro",C.Bj(w.h(0,b8)))
e=a9.hZ("\xdaltimo login",C.Bj(w.h(0,"ultimo_acesso_em")))
d=a9.hZ("Momento escolhido",C.eR(w.h(0,"persona_label"),C.eR(w.h(0,b9),b7)))
a0=a9.hZ("Categoria",C.eR(w.h(0,b9),b7))
a1=a9.hZ("G\xeanero informado",C.eR(w.h(0,"genero"),b7))
a2=a9.hZ("Faixa et\xe1ria",C.eR(w.h(0,"faixa_etaria"),b7))
a3=a9.hZ("Dor principal",C.eR(w.h(0,"dor_label"),b7))
a4=a9.hZ("\xc1reas de interesse",q.length===0?b7:q)
i=a9.a1R("Cadastro e triagem",B.a([i,h,g,f,e,d,a0,a1,a2,a3,a4,a9.hZ("Interesses",p.length===0?b7:p),a9.hZ("Triagem respondida em",C.Bj(w.h(0,"triagem_em")))],k))
h=a9.hZ("Fun\xe7\xe3o atual",C.eR(w.h(0,b5),C.dxk(C.eR(w.h(0,b6),""))))
g=a9.hZ("Primeiro acesso hoje",C.Bj(t.h(v,"primeiro_acesso_hoje")))
t=a9.hZ("\xdaltimo acesso hoje",C.Bj(t.h(v,"ultimo_acesso_hoje")))
f=w.h(0,"premium")
e=J.ft(f)
d=a9.hZ("Plano",e.t(f,!0)||e.t(f,1)||B.n(f).toLowerCase()==="true"||C.eR(w.h(0,c0),"").length!==0?C.eR(w.h(0,c0),C.eR(w.h(0,"plano"),"Premium")):"Gratuito")
a0=J.R(m)
a1=a9.hZ("Situa\xe7\xe3o do plano",C.eR(w.h(0,"cliente_status"),C.eR(a0.h(m,"status"),C.eR(w.h(0,"plano_status"),"Sem assinatura"))))
a2=w.h(0,"cliente_inicio_em")
f=a2==null?a0.h(m,"inicio_em"):a2
f=a9.hZ("In\xedcio do plano",C.Bj(f==null?w.h(0,"plano_inicio_em"):f))
if(A.b.k(C.eR(w.h(0,c0),"").toLowerCase(),"vital"))e="Sem renova\xe7\xe3o, vital\xedcio"
else{e=w.h(0,"cliente_renovacao_em")
if(e==null)e=w.h(0,c1)
e=C.Bj(e==null?a0.h(m,"fim_em"):e)}e=a9.hZ("Renova\xe7\xe3o",e)
a2=w.h(0,c1)
t=B.a([h,g,t,d,a1,f,e,a9.hZ("Fim do per\xedodo",C.Bj(a2==null?a0.h(m,"fim_em"):a2)),a9.hZ("Origem do plano",C.eR(w.h(0,"cliente_origem"),C.eR(a0.h(m,"origem"),b7)))],k)
if(o.length!==0)t.push(a9.hZ("Fun\xe7\xe3o mais acessada",C.eR(J.x(A.c.gP(o),c2),"Fun\xe7\xe3o")+", "+C.jc(J.x(A.c.gP(o),"acessos"))+" acessos"))
x=B.a([x,A.L,j,A.L,i,A.L,a9.a1R("Presen\xe7a e plano",t)],k)
if(o.length!==0){t=B.a([],k)
for(j=o.length,a5=0;a5<o.length;o.length===j||(0,B.J)(o),++a5){a6=o[a5]
i=J.R(a6)
h=i.h(a6,c2)
a7=A.b.u(B.n(h==null?"":h))
h=a7.length===0||a7==="null"?"Fun\xe7\xe3o":a7
g=C.jc(i.h(a6,"acessos"))
i=C.Ff(i.h(a6,c3))==null?"":", \xfaltimo "+C.Bj(i.h(a6,c3))
t.push(a9.hZ(h,""+g+" acessos"+i))}A.c.v(x,B.a([A.L,a9.a1R("Fun\xe7\xf5es mais usadas",t)],k))}if(n.length!==0){t=B.a([],k)
for(j=n.length,i=y.s,h=y.U,a5=0;a5<n.length;n.length===j||(0,B.J)(n),++a5){a8=n[a5]
g=J.R(a8)
f=g.h(a8,c2)
a7=A.b.u(B.n(f==null?"":f))
f=a7.length===0||a7==="null"?"Atividade":a7
e=C.Bj(g.h(a8,b8))
g=g.h(a8,"detalhe")
a7=A.b.u(B.n(g==null?"":g))
t.push(a9.hZ(f,new B.Y(B.a([e,a7.length===0||a7==="null"?"":a7],i),new C.cN7(),h).a3(0," \xb7 ")))}A.c.v(x,B.a([A.L,a9.a1R("Atividade recente",t)],k))}if(l.length!==0){t=B.p(16)
j=B.ab(A.an.j(0.55),1)
A.c.v(x,B.a([A.L,B.q(b0,B.d("Fontes ainda n\xe3o ativadas no servidor: "+A.c.a3(l,", ")+". Elas n\xe3o foram contadas como zero.",b0,b0,b0,b0,b0,D.SO,b0,b0,b0),A.h,b0,b0,new B.u(A.w,b0,j,t,b0,b0,A.k),b0,b0,b0,b0,A.bc,b0,b0,1/0)],k))}x.push(A.aG)
x.push(a9.b7g())
return B.bv(!0,b0,B.a([B.aZ(new B.bd(A0.UT,B.w(x,A.n,b0,A.d,A.e,0,A.i),b0),b0,b0,b0)],k),b0,b0,Q.h0,b0,b0,A.C,!1)},
bo6(d){return B.dO(new C.cN8(d))},
a1R(d,e){var x=null,w=B.p(16),v=B.ab(A.a2,1),u=B.a([B.d(d,x,x,x,x,x,D.S6,x,x,x),A.N],y.p)
A.c.v(u,e)
return B.q(x,B.w(u,A.n,x,A.d,A.e,0,A.i),A.h,x,x,new B.u(A.w,x,v,w,x,x,A.k),x,x,x,x,A.ae,x,x,1/0)},
hZ(d,e){return new B.B(O.Ze,B.dO(new C.cN9(d,C.eR(e,"N\xe3o informado"))),null)},
b7g(){var x,w=this,v=null,u=w.gayl()||w.gbk1(),t=B.p(16),s=B.ab(A.o.j(0.5),1),r=B.d(u?"Conta de administrador ou a sua pr\xf3pria conta n\xe3o pode ser banida nem exclu\xedda por aqui.":"Banir impede entrar com este e-mail e pode ser desfeito. Excluir \xe9 definitivo.",v,v,v,v,v,D.dSC,v,v,v),q=!u,p=!q||w.r?v:new C.cMR(w),o=B.al(w.gXV()?D.blO:Z.a0s,v,v,v,v,v)
p=B.f7(o,D.f5w,B.d(w.gXV()?"Desbanir conta":"Banir conta",v,v,v,v,v,v,v,v,v),p,v)
o=B.bW(A.o,v,v,v,v,v,v,v,v,v,v,v,v,v)
q=!q||w.r?v:new C.cMS(w)
x=y.p
return B.q(v,B.w(B.a([D.e5y,A.al,r,A.ag,B.cs(A.aA,B.a([p,G.d3(w.r?A3.arG:A4.yn,D.f1X,D.ed3,q,o)],x),A.aM,v,10,10)],x),A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.u(A.w,v,s,t,v,v,A.k),v,v,v,v,A.ae,v,v,1/0)}}
C.anc.prototype={
p(){var x=this,w=x.au$
if(w!=null)w.V(0,x.gcV())
x.au$=null
x.a7()},
bf(){this.bV()
this.bS()
this.cW()}}
var z=a.updateTypes(["hE(E)","U<c,@>(P?)"])
C.dxl.prototype={
$1(d){return d.length===0?d:d[0].toUpperCase()+A.b.aK(d,1)},
$S:7}
C.dmT.prototype={
$2(d,e){return new B.aX(B.n(d),e,y.I)},
$S:241}
C.bQO.prototype={
$2(d,e){},
$S:79}
C.djH.prototype={
$0(){return B.n9(this.a,null)},
$S:0}
C.cMT.prototype={
$0(){var x=this.a
x.f=!0
x.e=null},
$S:0}
C.cMU.prototype={
$0(){var x=this.a
x.d=this.b
x.f=!1},
$S:0}
C.cMV.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.cMY.prototype={
$1(d){var x=null,w=B.d(this.a,x,x,x,x,x,x,x,x,x),v=B.d(this.b,x,x,x,x,x,x,x,x,x),u=B.dx(K.mF,x,x,x,new C.cMW(d),x,x),t=this.c,s=B.bW(t==="unban"?A.ap:A.o,x,x,x,x,x,x,x,x,x,x,x,x,x)
switch(t){case"ban":t="Banir conta"
break
case"unban":t="Desbanir conta"
break
default:t="Excluir definitivamente"
break}return F.ne(B.a([u,B.cr(B.d(t,x,x,x,x,x,x,x,x,x),x,new C.cMX(d),s)],y.p),x,v,x,x,w)},
$S:z+0}
C.cMW.prototype={
$0(){B.ai(this.a,!1).aG(!1)
return null},
$S:0}
C.cMX.prototype={
$0(){B.ai(this.a,!1).aG(!0)
return null},
$S:0}
C.cMZ.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cN_.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cNa.prototype={
$0(){this.a.hb()
return null},
$S:0}
C.cN0.prototype={
$0(){this.a.hb()
return null},
$S:0}
C.cN1.prototype={
$1(d){return A.b.u(B.n(d))},
$S:23}
C.cN2.prototype={
$1(d){return d.length!==0},
$S:1}
C.cN3.prototype={
$1(d){return A.b.u(B.n(d))},
$S:23}
C.cN4.prototype={
$1(d){return d.length!==0},
$S:1}
C.cN5.prototype={
$1(d){return A.b.u(B.n(d))},
$S:23}
C.cN6.prototype={
$1(d){return d.length!==0},
$S:1}
C.cN7.prototype={
$1(d){return d.length!==0},
$S:1}
C.cN8.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
if(o>=760)x=4
else x=o>=480?3:2
w=(o-(x-1)*10)/x
o=y.p
v=B.a([],o)
for(u=this.a,t=0;t<12;++t){s=u[t]
r=new B.ao(16,16)
q=new B.ar(A.a2,1,A.A,-1)
v.push(new B.ac(w,p,B.q(p,B.w(B.a([B.al(s.c,A.bU,p,p,p,21),M.fB,B.d(s.b,p,2,p,p,p,I.ati,p,p,p),A.cd,B.d(s.a,p,2,p,p,p,D.dVQ,p,p,p)],o),A.n,p,A.d,A.e,0,A.i),A.h,p,A2.UW,new B.u(A.w,p,new B.bi(q,q,q,q),new B.az(r,r,r,r),p,p,A.k),p,p,p,p,A.m2,p,p,p),p))}return B.cs(A.aA,v,A.aM,p,10,10)},
$S:100}
C.cN9.prototype={
$2(d,e){var x=this,w=null
if(e.b<520)return B.w(B.a([B.d(x.a,w,w,w,w,w,I.S_,w,w,w),A.cd,E.jU(x.b,w,w,D.aum,w)],y.p),A.n,w,A.d,A.e,0,A.i)
return B.K(B.a([new B.ac(210,w,B.d(x.a,w,w,w,w,w,D.e2h,w,w,w),w),B.Z(E.jU(x.b,w,w,D.aum,w),1)],y.p),A.n,w,A.d,A.e,0,w,w)},
$S:124}
C.cMR.prototype={
$0(){var x=this.a
x.B5(x.gXV()?"unban":"ban")
return null},
$S:0}
C.cMS.prototype={
$0(){this.a.B5("delete")
return null},
$S:0};(function aliases(){var x=C.anc.prototype
x.b3u=x.p})();(function installTearOffs(){var x=a._static_1
x(C,"esd","a1x",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.bV,[C.dxl,C.cMY,C.cN1,C.cN2,C.cN3,C.cN4,C.cN5,C.cN6,C.cN7])
w(B.cG,[C.dmT,C.bQO,C.cN8,C.cN9])
w(B.X,[C.ahx,C.ue])
w(B.a6,[C.anc,C.aRj])
v(C.aMK,C.anc)
w(B.a2,[C.ZK,C.Bd,C.QW])
w(B.cg,[C.djH,C.cMT,C.cMU,C.cMV,C.cMW,C.cMX,C.cMZ,C.cN_,C.cNa,C.cN0,C.cMR,C.cMS])
x(C.anc,B.em)})()
B.bH(b.typeUniverse,JSON.parse('{"ahx":{"X":[],"m":[]},"ue":{"X":[],"m":[]},"aMK":{"a6":["ahx"]},"ZK":{"a2":[],"m":[]},"Bd":{"a2":[],"m":[]},"QW":{"a2":[],"m":[]},"aRj":{"a6":["ue"]}}'))
var y=(function rtii(){var x=B.H
return{k:x("aQ"),c:x("r<+(c,c,ag)>"),s:x("r<c>"),p:x("r<m>"),j:x("L<@>"),I:x("aX<c,@>"),P:x("U<c,@>"),f:x("U<@,@>"),e:x("a8<c,c>"),w:x("d7"),N:x("c"),t:x("b2<S>"),O:x("F<c>"),U:x("Y<c>"),q:x("f5"),y:x("A"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aG3=new B.aB(220,1/0,0,1/0)
D.aux=new B.o(!0,A.a7,null,null,null,null,18,A.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.blO=new B.ag(61846,"MaterialIcons",!1)
D.Dp=new B.a3(L.hk,null,A.a8,null,null,null)
D.brn=new B.a3(A.kY,42,A.bU,null,null,null)
D.a4O=x(["avatar_url","foto_url","photo_url","picture","avatar"],y.s)
D.TJ=new C.ahx(null)
D.Qe=new B.dw(null,null,0,0,null,null,D.TJ,null)
D.S6=new B.o(!0,A.a7,null,null,null,null,16,A.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dSC=new B.o(!0,A.a8,null,null,null,null,null,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dSR=new B.o(!0,A.a7,null,null,null,null,22,A.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVQ=new B.o(!0,A.a8,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aum=new B.o(!0,A.a7,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.SO=new B.o(!0,A.a7,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.av8=new B.o(!0,A.a7,null,null,null,null,17,A.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2h=new B.o(!0,A.a8,null,null,null,null,12.5,A.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5y=new B.D("Gerenciar conta",null,D.S6,null,null,null,null,null,null,null,null)
D.ed3=new B.D("Excluir conta",null,null,null,null,null,null,null,null,null,null)
D.f1X=new B.F("admin-usuario-excluir",y.O)
D.f5w=new B.F("admin-usuario-banir",y.O)
D.feN=new C.Bd("ONLINE AGORA",A.bA,null)
D.TR=new C.Bd("PREMIUM",A.an,null)
D.ay8=new C.Bd("ADMIN",A.o,null)
D.ay9=new C.Bd("BANIDO",A.cx,null)})()};
(a=>{a["QBlu48pUOVY22T3wOWPPjb2tf9k="]=a.current})($__dart_deferred_initializers__);