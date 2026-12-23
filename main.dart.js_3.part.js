((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,C={
dd4(d,e){var x,w=C.Df(d)
if(w==null)return!1
x=e.dg(w).a
return x>=-6e7&&x<=3e8},
dea(d){var x,w,v=A.b.u(d).toLowerCase()
if(v.length===0||v==="/")return"In\xedcio"
if(A.b.R(v,"/admin-clientes"))return"Admin, Clientes"
if(A.b.R(v,"/admin-cadastros"))return"Admin, Cadastro"
if(A.b.R(v,"/admin"))return"\xc1rea Admin"
if(A.b.R(v,"/vade-mecum")||A.b.R(v,"/leis"))return"Vade Mecum"
if(A.b.R(v,"/aulas"))return"Aulas Interativas"
if(A.b.R(v,"/biblioteca"))return"Biblioteca"
if(A.b.R(v,"/tutoriais"))return"Tutoriais"
if(A.b.R(v,"/praticar")||A.b.R(v,"/questoes")||A.b.R(v,"/flashcards")||A.b.R(v,"/simulados")||A.b.R(v,"/licoes"))return"Praticar"
if(A.b.R(v,"/chat"))return"Chat Jur\xeddico"
if(A.b.R(v,"/me-explique")||A.b.R(v,"/professor"))return"Professor"
if(A.b.R(v,"/horus"))return"Horus"
if(A.b.R(v,"/dicionario"))return"Dicion\xe1rio Jur\xeddico"
if(A.b.R(v,"/mapas"))return"Mapas Mentais"
if(A.b.R(v,"/resumos"))return"Resumos"
if(A.b.R(v,"/audioaulas"))return"Audioaulas"
if(A.b.R(v,"/videoaulas"))return"Videoaulas"
if(A.b.R(v,"/pilulas"))return"P\xedlulas"
if(A.b.R(v,"/filmes"))return"Filmes Jur\xeddicos"
if(A.b.R(v,"/boletins"))return"Boletins"
if(A.b.R(v,"/noticias")||A.b.R(v,"/feed"))return"Not\xedcias"
if(A.b.R(v,"/blog"))return"Blog"
if(A.b.R(v,"/offline")||A.b.R(v,"/modo-offline"))return"Offline"
if(A.b.R(v,"/planos")||A.b.R(v,"/assinatura"))return"Planos"
if(A.b.R(v,"/perfil")||A.b.R(v,"/conta"))return"Conta"
if(A.b.R(v,"/configuracoes"))return"Configura\xe7\xf5es"
if(A.b.R(v,"/buscar"))return"Busca"
if(A.b.R(v,"/desktop"))return"Desktop"
x=B.P("^/+",!0,!1,!1,!1)
w=A.c.gN(B.a6(v,x,"").split("/"))
if(w.length===0)return"In\xedcio"
return new B.a1(B.a(B.a6(w,"-"," ").split(" "),y.s),new C.deb(),y.e).a4(0," ")},
dmz(d){var x,w,v,u,t=Math.max(0,A.m.ac(d))
if(t<60)return B.l(t)+" s"
x=A.m.ao(t,60)
if(x<60)return""+x+" min"
w=A.m.ao(x,60)
v=A.m.a_(x,60)
u=""+w
return v===0?u+"h":u+"h "+v+"min"},
Yy(d){if(y.P.b(d))return d
if(y.f.b(d))return J.lD(d,new C.d4M(),y.N,y.z)
return B.C(y.N,y.z)},
Yx(d){var x
if(!y.j.b(d))return A.bD
x=J.br(d,C.e3R(),y.P)
x=B.B(x,x.$ti.i("ao.E"))
x.$flags=1
return x},
iw(d){var x
if(typeof d=="number")return A.l.ac(d)
x=B.bp(B.l(d==null?"":d),null)
return x==null?0:x},
ev(d,e){var x=A.b.u(B.l(d==null?"":d))
return x.length===0||x==="null"?e:x},
Df(d){var x
if(y.k.b(d))return d.iK()
x=B.eY(B.l(d==null?"":d))
return x==null?null:x.iK()},
zW(d){var x=C.Df(d)
if(x==null)return"Sem registro"
return A.b.aT(A.m.n(x.geo()),2,"0")+"/"+A.b.aT(A.m.n(x.ge1()),2,"0")+"/"+x.gdU()+" \xe0s "+A.b.aT(A.m.n(x.gSj()),2,"0")+":"+A.b.aT(A.m.n(x.gSS()),2,"0")},
dlQ(d,e){var x,w,v=C.Df(d)
if(v==null)return"sem sinal"
x=e.dg(v).a
if(A.m.ao(x,1e6)<45)return"agora"
w=A.m.ao(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=A.m.ao(x,36e8)
if(w<24)return"h\xe1 "+w+"h"
return"h\xe1 "+A.m.ao(x,864e8)+" d"},
aPQ(d){var x,w=J.O(d),v=C.ev(w.h(d,"nome"),"")
if(v.length!==0)return v
x=C.ev(w.h(d,"email"),"")
return A.b.k(x,"@")?A.c.gN(x.split("@")):"Sem nome"},
e0X(d){var x=A.b.ey(A.b.u(d),B.P("\\s+",!0,!1,!1,!1))
if(x.length===0||A.c.gN(x).length===0)return"?"
if(x.length===1)return A.c.gN(x)[0].toUpperCase()
return(A.c.gN(x)[0]+A.c.gam(x)[0]).toUpperCase()},
aPS(d){var x
switch(C.ev(d,"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
d4V(d){var x=B.l(d)
if(A.b.k(x,"PGRST202")||A.b.k(x,"404")||A.b.k(x,"Could not find the function"))return"A tabela de presen\xe7a e as fun\xe7\xf5es do Cadastro ainda n\xe3o foram ativadas no servidor. A migration 024 precisa rodar no banco do Estudos."
if(A.b.k(x,"admin_required")||A.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(A.b.k(x,"Failed host lookup")||A.b.k(x,"SocketException")||A.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os cadastros agora."},
P0(d,e){var x=0,w=B.k(y.P),v,u,t
var $async$P0=B.f(function(f,g){if(f===1)return B.h(g,w)
for(;;)switch(x){case 0:u=$.ba().b
u===$&&B.c()
t=C
x=3
return B.b(u.nb(d,e,y.z).aV(0,A.hA),$async$P0)
case 3:v=t.Yy(g)
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$P0,w)},
dz_(d,e,f,g){var x=null,w=y.p
w=B.a([B.aM(!1,A.B,!0,x,B.au(!1,x,!0,A.uF,A.an,!0,x,x,x,x,x,x,x,x,x,x,x,new C.d1w(d),x,x,x,x,x,x,x),A.h,A.aE,0,x,x,A.an,x,x,A.N),A.W,B.Q(B.u(B.a([B.d(g,x,1,A.u,x,x,D.aqI,x,x,x),B.d(f,x,1,A.u,x,x,A.bi,x,x,x)],w),A.n,x,A.al,A.e,0,A.i),1)],w)
A.c.v(w,e)
return B.o(x,new B.a2(x,68,B.H(w,A.j,x,A.d,A.e,0,x,x),x),A.h,x,x,A.kQ,x,x,x,x,A.c9,x,x,x)},
deb:function deb(){},
d4M:function d4M(){},
ade:function ade(d){this.a=d},
aH5:function aH5(d,e){var _=this
_.d=$
_.ci$=d
_.aA$=e
_.c=_.a=null},
W2:function W2(d,e,f){this.c=d
this.d=e
this.a=f},
bHn:function bHn(){},
zP:function zP(d,e,f){this.c=d
this.d=e
this.a=f},
NL:function NL(d,e,f){this.c=d
this.d=e
this.a=f},
d1w:function d1w(d){this.a=d},
rW:function rW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aLt:function aLt(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=!1
_.c=_.a=null},
cyP:function cyP(d){this.a=d},
cyQ:function cyQ(d,e){this.a=d
this.b=e},
cyR:function cyR(d,e){this.a=d
this.b=e},
cyU:function cyU(d,e,f){this.a=d
this.b=e
this.c=f},
cyS:function cyS(d){this.a=d},
cyT:function cyT(d){this.a=d},
cyV:function cyV(d){this.a=d},
cyW:function cyW(d){this.a=d},
cz6:function cz6(d){this.a=d},
cyX:function cyX(d){this.a=d},
cyY:function cyY(){},
cyZ:function cyZ(){},
cz_:function cz_(){},
cz0:function cz0(){},
cz1:function cz1(){},
cz2:function cz2(){},
cz3:function cz3(){},
cz4:function cz4(d){this.a=d},
cz5:function cz5(d,e){this.a=d
this.b=e},
cyN:function cyN(d){this.a=d},
cyO:function cyO(d){this.a=d},
aiC:function aiC(){}},D,E,F
J=c[1]
B=c[0]
A=c[2]
C=a.updateHolder(c[16],C)
D=c[19]
E=c[26]
F=c[38]
C.ade.prototype={
O(){return new C.aH5(null,null)}}
C.aH5.prototype={
a1(){var x,w=this
w.a6()
x=B.cg(null,A.iJ,null,1,null,w)
x.vV(0,!0)
w.d!==$&&B.bL()
w.d=x},
p(){var x=this.d
x===$&&B.c()
x.p()
this.b0v()},
B(d){var x,w,v=null,u=B.a7(d,A.aP,y.w).w
this.a.toString
x=B.o(v,v,A.h,v,v,new B.q(A.bQ,v,v,v,v,v,A.ab),v,10,v,v,v,v,v,10)
if(u.ax)return x
u=y.t
w=this.d
w===$&&B.c()
return new B.e3(new B.b4(w,new B.bf(0.45,1,u),u.i("b4<bq.T>")),!1,x,v)}}
C.W2.prototype={
B(d){var x,w,v,u,t,s,r=null,q=this.c,p=J.O(q),o=0
for(;;){if(!(o<5)){x=""
break}w=p.h(q,D.a1D[o])
v=A.b.u(B.l(w==null?"":w))
u=v.length===0||v==="null"?"":v
if(A.b.R(u,"http")){x=u
break}++o}t=C.aPQ(q)
q=B.l(p.h(q,"id"))
p=this.d
w=x.length===0
s=w?r:new B.nY(x,1,r,A.c4)
w=w?r:new C.bHn()
return B.J3(A.aE,B.d(C.e0X(t),r,r,r,r,r,B.ae(r,r,A.aa,r,r,r,r,r,r,r,r,p*0.72,r,r,A.J,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),s,new B.N("admin-cadastro-avatar-"+q,y.O),w,p)}}
C.zP.prototype={
B(d){var x=null,w=this.d,v=w.j(0.16),u=B.p(999),t=B.a3(w.j(0.55),1)
return B.o(x,B.d(this.c,x,x,x,x,x,B.ae(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.J,x,x,!0,x,0.4,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.q(v,x,t,u,x,x,A.k),x,x,x,x,A.B4,x,x,x)}}
C.NL.prototype={
B(d){var x=null,w=this.c
return B.aW(B.e_(B.u(B.a([D.baf,A.am,B.d(C.d4V(w),x,x,x,x,x,D.Qr,A.L,x,x),A.a2,B.d(B.l(w),x,3,A.u,x,x,A.eP,A.L,x,x),A.K,B.cZ(A.ic,x,A.dx,this.d,x)],y.p),A.j,x,A.d,A.H,0,A.i),x,A.E,x,A.cu,x,x,!1,A.C),x,x,x)}}
C.rW.prototype={
O(){return new C.aLt(A.bU)}}
C.aLt.prototype={
gOZ(){var x=B.c5(this.a.c,y.N,y.z)
x.v(0,C.Yy(J.w(this.d,"usuario")))
return x},
a1(){this.a6()
this.h1()},
h1(){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$h1=B.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.c!=null)s.l(new C.cyP(s))
u=4
x=7
return B.b(C.P0("admin_dossie_usuario_estudos",B.W(["p_user_id",C.ev(J.w(s.a.c,"id"),"")],y.N,y.z)),$async$h1)
case 7:o=e
r=o
if(s.c==null){x=1
break}s.l(new C.cyQ(s,r))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=B.U(m)
p=B.aj(m)
if(s.c==null){x=1
break}s.l(new C.cyR(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$h1,w)},
gavT(){var x=this.gOZ().h(0,"admin"),w=J.fi(x)
return w.q(x,!0)||w.q(x,1)||B.l(x).toLowerCase()==="true"||B.v7(C.ev(this.gOZ().h(0,"email"),""))},
gbgs(){var x,w,v,u,t
try{v=$.ba().b
v===$&&B.c()
v=v.gaN().e.a
v=v==null?null:v.r
v=v==null?null:v.a
u=C.ev(J.w(this.a.c,"id"),"")
return v===u}catch(t){x=B.U(t)
w=B.aj(t)
return!1}},
gWD(){var x=C.Df(this.gOZ().h(0,"banido_ate"))
return x!=null&&x.jk(new B.aS(Date.now(),0,!1))},
Al(d){return this.bd0(d)},
bd0(a0){var x=0,w=B.k(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Al=B.f(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:g=r.gOZ()
f=C.aPQ(g)
e=C.ev(g.h(0,"email"),"sem e-mail")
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
return B.b(B.l0(null,null,!0,null,new C.cyU(l,k,a0),j,null,!0,y.y),$async$Al)
case 3:if(a2!==!0||r.c==null){x=1
break}r.l(new C.cyV(r))
u=5
x=8
return B.b(C.P0("admin_gerenciar_usuario_estudos",B.W(["p_user_id",C.ev(J.w(r.a.c,"id"),""),"p_acao",a0],y.N,y.z)),$async$Al)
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
break}o=C.ev(l,p)
r.c.W(y.q).f.aw(B.bQ(null,null,null,null,null,A.r,null,B.d(o,null,null,null,null,null,null,null,null,null),null,A.Z,null,null,null,null,null,null,null,null,null,null))
x=a0==="delete"?9:11
break
case 9:p=r.c
p.toString
B.ah(p,!1).aF(!0)
x=10
break
case 11:x=12
return B.b(r.h1(),$async$Al)
case 12:case 10:s.push(7)
x=6
break
case 5:u=4
d=t.pop()
n=B.U(d)
m=B.aj(d)
p=r.c
if(p==null){s=[1]
x=6
break}p.W(y.q).f.aw(B.bQ(null,null,null,null,null,A.r,null,B.d("N\xe3o foi poss\xedvel concluir. "+C.d4V(n),null,null,null,null,null,null,null,null,null),null,A.Z,null,null,null,null,null,null,null,null,null,null))
s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.l(new C.cyW(r))
x=s.pop()
break
case 7:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$Al,w)},
B(d){var x=null,w=y.p
return B.bW(x,A.S,B.cm(!1,B.u(B.a([C.dz_(d,B.a([B.aT(x,x,x,x,D.BP,x,x,new C.cz6(this),x,x,x,"Atualizar dossi\xea",x)],w),"Cadastro, presen\xe7a e m\xe9tricas","Usu\xe1rio"),B.Q(this.a9o(),1)],w),A.j,x,A.d,A.e,0,A.i),A.T,!0),x,x,x,x)},
a9o(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="ultimo_sinal_em",b2="areas_interesse",b3="interesses",b4="fontes_indisponiveis",b5="funcao_atual",b6="rota_atual",b7="N\xe3o informado",b8="criado_em",b9="categoria",c0="cliente_plano",c1="cliente_fim_em",c2="rotulo",c3="ultimo_em"
if(a9.f&&J.bE(a9.d))return A.fv
if(a9.e!=null&&J.bE(a9.d)){x=a9.e
x.toString
return new C.NL(x,new C.cyX(a9),b0)}w=a9.gOZ()
v=C.Yy(J.w(a9.d,"metricas"))
u=new B.aS(Date.now(),0,!1)
x=w.h(0,"online_agora")
t=J.fi(x)
s=t.q(x,!0)||t.q(x,1)||B.l(x).toLowerCase()==="true"||C.dd4(w.h(0,b1),u)
r=C.ev(w.h(0,"celular"),C.ev(w.h(0,"whatsapp"),""))
x=y.j
q=x.b(w.h(0,b2))?J.br(x.a(w.h(0,b2)),new C.cyY(),y.N).bC(0,new C.cyZ()).a4(0,", "):C.ev(w.h(0,b2),"")
p=x.b(w.h(0,b3))?J.br(x.a(w.h(0,b3)),new C.cz_(),y.N).bC(0,new C.cz0()).a4(0,", "):C.ev(w.h(0,b3),"")
o=C.Yx(J.w(a9.d,"funcoes"))
n=C.Yx(J.w(a9.d,"eventos"))
m=C.Yy(J.w(a9.d,"assinatura"))
if(x.b(J.w(a9.d,b4))){x=J.br(x.a(J.w(a9.d,b4)),new C.cz1(),y.N).bC(0,new C.cz2())
l=B.B(x,x.$ti.i("D.E"))}else l=A.t
x=B.p(18)
t=B.a3(A.a_,1)
k=y.p
j=B.a([new C.W2(w,34,b0)],k)
if(s)j.push(D.O4)
i=B.a([B.d(C.aPQ(w),b0,b0,b0,b0,b0,D.dj5,b0,b0,b0)],k)
if(a9.gavT())i.push(D.au4)
h=w.h(0,"premium")
g=J.fi(h)
if(g.q(h,!0)||g.q(h,1)||B.l(h).toLowerCase()==="true")i.push(D.Rs)
if(s)i.push(D.e1B)
if(a9.gWD())i.push(D.au5)
i=B.cA(A.aF,i,A.j2,b0,5,6)
h=B.d(C.ev(w.h(0,"email"),"Sem e-mail"),b0,b0,b0,b0,b0,A.fJ,b0,b0,b0)
x=B.o(b0,B.cA(A.aF,B.a([new B.aP(A.U,b0,A.a1,A.r,j,b0),new B.b8(D.aAV,B.u(B.a([i,A.fd,h,A.fd,B.d(s?"Agora em "+C.ev(w.h(0,b5),C.dea(C.ev(w.h(0,b6),""))):"\xdaltimo sinal "+C.dlQ(w.h(0,b1),u),b0,b0,b0,b0,b0,A.ho,b0,b0,b0)],k),A.n,b0,A.d,A.e,0,A.i),b0)],k),A.j2,b0,14,16),A.h,b0,b0,new B.q(A.w,b0,t,x,b0,b0,A.k),b0,b0,b0,b0,A.e1,b0,b0,1/0)
t=J.O(v)
j=a9.bku(B.a([new B.aO("Tempo hoje",C.dmz(C.iw(t.h(v,"segundos_hoje"))),A.o_),new B.aO("Entradas hoje",""+C.iw(t.h(v,"acessos_hoje")),A.BD),new B.aO("Tempo em 30 dias",C.dmz(C.iw(t.h(v,"segundos_30d"))),A.iS),new B.aO("Dias ativos em 30 dias",""+C.iw(t.h(v,"dias_ativos_30d")),A.Bx),new B.aO("Quest\xf5es respondidas",""+C.iw(t.h(v,"questoes_respondidas")),A.pZ),new B.aO("Acertos em quest\xf5es",""+C.iw(t.h(v,"questoes_acertos")),A.dH),new B.aO("Flashcards revisados",""+C.iw(t.h(v,"flashcards_revisados")),A.q_),new B.aO("Sess\xf5es de estudo",""+C.iw(t.h(v,"sessoes_estudo")),A.cX),new B.aO("Favoritos",""+C.iw(t.h(v,"favoritos")),A.cb),new B.aO("Grifos",""+C.iw(t.h(v,"grifos")),A.nV),new B.aO("Anota\xe7\xf5es",""+C.iw(t.h(v,"anotacoes")),A.BE),new B.aO("Mapas favoritos",""+C.iw(t.h(v,"mapas_favoritos")),A.hH)],y.c))
i=a9.hT("E-mail",w.h(0,"email"))
h=a9.hT("Celular ou WhatsApp",r.length===0?b7:r)
g=a9.hT("Origem da conta",C.aPS(w.h(0,"provider")))
f=a9.hT("Cadastro",C.zW(w.h(0,b8)))
e=a9.hT("\xdaltimo login",C.zW(w.h(0,"ultimo_acesso_em")))
d=a9.hT("Momento escolhido",C.ev(w.h(0,"persona_label"),C.ev(w.h(0,b9),b7)))
a0=a9.hT("Categoria",C.ev(w.h(0,b9),b7))
a1=a9.hT("G\xeanero informado",C.ev(w.h(0,"genero"),b7))
a2=a9.hT("Faixa et\xe1ria",C.ev(w.h(0,"faixa_etaria"),b7))
a3=a9.hT("Dor principal",C.ev(w.h(0,"dor_label"),b7))
a4=a9.hT("\xc1reas de interesse",q.length===0?b7:q)
i=a9.a0g("Cadastro e triagem",B.a([i,h,g,f,e,d,a0,a1,a2,a3,a4,a9.hT("Interesses",p.length===0?b7:p),a9.hT("Triagem respondida em",C.zW(w.h(0,"triagem_em")))],k))
h=a9.hT("Fun\xe7\xe3o atual",C.ev(w.h(0,b5),C.dea(C.ev(w.h(0,b6),""))))
g=a9.hT("Primeiro acesso hoje",C.zW(t.h(v,"primeiro_acesso_hoje")))
t=a9.hT("\xdaltimo acesso hoje",C.zW(t.h(v,"ultimo_acesso_hoje")))
f=w.h(0,"premium")
e=J.fi(f)
d=a9.hT("Plano",e.q(f,!0)||e.q(f,1)||B.l(f).toLowerCase()==="true"||C.ev(w.h(0,c0),"").length!==0?C.ev(w.h(0,c0),C.ev(w.h(0,"plano"),"Premium")):"Gratuito")
a0=J.O(m)
a1=a9.hT("Situa\xe7\xe3o do plano",C.ev(w.h(0,"cliente_status"),C.ev(a0.h(m,"status"),C.ev(w.h(0,"plano_status"),"Sem assinatura"))))
a2=w.h(0,"cliente_inicio_em")
f=a2==null?a0.h(m,"inicio_em"):a2
f=a9.hT("In\xedcio do plano",C.zW(f==null?w.h(0,"plano_inicio_em"):f))
if(A.b.k(C.ev(w.h(0,c0),"").toLowerCase(),"vital"))e="Sem renova\xe7\xe3o, vital\xedcio"
else{e=w.h(0,"cliente_renovacao_em")
if(e==null)e=w.h(0,c1)
e=C.zW(e==null?a0.h(m,"fim_em"):e)}e=a9.hT("Renova\xe7\xe3o",e)
a2=w.h(0,c1)
t=B.a([h,g,t,d,a1,f,e,a9.hT("Fim do per\xedodo",C.zW(a2==null?a0.h(m,"fim_em"):a2)),a9.hT("Origem do plano",C.ev(w.h(0,"cliente_origem"),C.ev(a0.h(m,"origem"),b7)))],k)
if(o.length!==0)t.push(a9.hT("Fun\xe7\xe3o mais acessada",C.ev(J.w(A.c.gN(o),c2),"Fun\xe7\xe3o")+", "+C.iw(J.w(A.c.gN(o),"acessos"))+" acessos"))
x=B.a([x,A.K,j,A.K,i,A.K,a9.a0g("Presen\xe7a e plano",t)],k)
if(o.length!==0){t=B.a([],k)
for(j=o.length,a5=0;a5<o.length;o.length===j||(0,B.I)(o),++a5){a6=o[a5]
i=J.O(a6)
h=i.h(a6,c2)
a7=A.b.u(B.l(h==null?"":h))
h=a7.length===0||a7==="null"?"Fun\xe7\xe3o":a7
g=C.iw(i.h(a6,"acessos"))
i=C.Df(i.h(a6,c3))==null?"":", \xfaltimo "+C.zW(i.h(a6,c3))
t.push(a9.hT(h,""+g+" acessos"+i))}A.c.v(x,B.a([A.K,a9.a0g("Fun\xe7\xf5es mais usadas",t)],k))}if(n.length!==0){t=B.a([],k)
for(j=n.length,i=y.s,h=y.U,a5=0;a5<n.length;n.length===j||(0,B.I)(n),++a5){a8=n[a5]
g=J.O(a8)
f=g.h(a8,c2)
a7=A.b.u(B.l(f==null?"":f))
f=a7.length===0||a7==="null"?"Atividade":a7
e=C.zW(g.h(a8,b8))
g=g.h(a8,"detalhe")
a7=A.b.u(B.l(g==null?"":g))
t.push(a9.hT(f,new B.T(B.a([e,a7.length===0||a7==="null"?"":a7],i),new C.cz3(),h).a4(0," \xb7 ")))}A.c.v(x,B.a([A.K,a9.a0g("Atividade recente",t)],k))}if(l.length!==0){t=B.p(16)
j=B.a3(A.ax.j(0.55),1)
A.c.v(x,B.a([A.K,B.o(b0,B.d("Fontes ainda n\xe3o ativadas no servidor: "+A.c.a4(l,", ")+". Elas n\xe3o foram contadas como zero.",b0,b0,b0,b0,b0,D.Qr,b0,b0,b0),A.h,b0,b0,new B.q(A.w,b0,j,t,b0,b0,A.k),b0,b0,b0,b0,A.bK,b0,b0,1/0)],k))}x.push(A.aD)
x.push(a9.b49())
return B.bv(!0,b0,B.a([B.aW(new B.b8(A.Sy,B.u(x,A.n,b0,A.d,A.e,0,A.i),b0),b0,b0,b0)],k),b0,b0,A.fy,b0,b0,A.C,!1)},
bku(d){return B.dt(new C.cz4(d))},
a0g(d,e){var x=null,w=B.p(16),v=B.a3(A.a_,1),u=B.a([B.d(d,x,x,x,x,x,D.PR,x,x,x),A.M],y.p)
A.c.v(u,e)
return B.o(x,B.u(u,A.n,x,A.d,A.e,0,A.i),A.h,x,x,new B.q(A.w,x,v,w,x,x,A.k),x,x,x,x,A.ae,x,x,1/0)},
hT(d,e){return new B.z(F.Wy,B.dt(new C.cz5(d,C.ev(e,"N\xe3o informado"))),null)},
b49(){var x,w=this,v=null,u=w.gavT()||w.gbgs(),t=B.p(16),s=B.a3(A.o.j(0.5),1),r=B.d(u?"Conta de administrador ou a sua pr\xf3pria conta n\xe3o pode ser banida nem exclu\xedda por aqui.":"Banir impede entrar com este e-mail e pode ser desfeito. Excluir \xe9 definitivo.",v,v,v,v,v,D.diQ,v,v,v),q=!u,p=!q||w.r?v:new C.cyN(w),o=B.af(w.gWD()?D.b4o:E.Yz,v,v,v,v,v)
p=B.eJ(o,D.dTR,B.d(w.gWD()?"Desbanir conta":"Banir conta",v,v,v,v,v,v,v,v,v),p,v)
o=B.bT(A.o,v,v,v,v,v,v,v,v,v,v,v,v,v)
q=!q||w.r?v:new C.cyO(w)
x=y.p
return B.o(v,B.u(B.a([D.dwB,A.au,r,A.am,B.cA(A.aF,B.a([p,B.cZ(w.r?A.anV:A.x1,D.dQT,D.dDV,q,o)],x),A.aK,v,10,10)],x),A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.q(A.w,v,s,t,v,v,A.k),v,v,v,v,A.ae,v,v,1/0)}}
C.aiC.prototype={
p(){var x=this,w=x.aA$
if(w!=null)w.X(0,x.gd_())
x.aA$=null
x.a7()},
bi(){this.bU()
this.bQ()
this.d0()}}
var z=a.updateTypes(["a4<e,@>(a_?)"])
C.deb.prototype={
$1(d){return d.length===0?d:d[0].toUpperCase()+A.b.aM(d,1)},
$S:6}
C.d4M.prototype={
$2(d,e){return new B.aU(B.l(d),e,y.I)},
$S:265}
C.bHn.prototype={
$2(d,e){},
$S:90}
C.d1w.prototype={
$0(){return B.nz(this.a,null)},
$S:0}
C.cyP.prototype={
$0(){var x=this.a
x.f=!0
x.e=null},
$S:0}
C.cyQ.prototype={
$0(){var x=this.a
x.d=this.b
x.f=!1},
$S:0}
C.cyR.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.cyU.prototype={
$1(d){var x=null,w=B.d(this.a,x,x,x,x,x,x,x,x,x),v=B.d(this.b,x,x,x,x,x,x,x,x,x),u=B.da(A.lS,x,x,x,new C.cyS(d),x,x),t=this.c,s=B.bT(t==="unban"?A.af:A.o,x,x,x,x,x,x,x,x,x,x,x,x,x)
switch(t){case"ban":t="Banir conta"
break
case"unban":t="Desbanir conta"
break
default:t="Excluir definitivamente"
break}return B.mk(B.a([u,B.cp(B.d(t,x,x,x,x,x,x,x,x,x),x,new C.cyT(d),s)],y.p),x,v,x,x,w)},
$S:52}
C.cyS.prototype={
$0(){B.ah(this.a,!1).aF(!1)
return null},
$S:0}
C.cyT.prototype={
$0(){B.ah(this.a,!1).aF(!0)
return null},
$S:0}
C.cyV.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cyW.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cz6.prototype={
$0(){this.a.h1()
return null},
$S:0}
C.cyX.prototype={
$0(){this.a.h1()
return null},
$S:0}
C.cyY.prototype={
$1(d){return A.b.u(B.l(d))},
$S:22}
C.cyZ.prototype={
$1(d){return d.length!==0},
$S:2}
C.cz_.prototype={
$1(d){return A.b.u(B.l(d))},
$S:22}
C.cz0.prototype={
$1(d){return d.length!==0},
$S:2}
C.cz1.prototype={
$1(d){return A.b.u(B.l(d))},
$S:22}
C.cz2.prototype={
$1(d){return d.length!==0},
$S:2}
C.cz3.prototype={
$1(d){return d.length!==0},
$S:2}
C.cz4.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
if(o>=760)x=4
else x=o>=480?3:2
w=(o-(x-1)*10)/x
o=y.p
v=B.a([],o)
for(u=this.a,t=0;t<12;++t){s=u[t]
r=new B.am(16,16)
q=new B.an(A.a_,1,A.z,-1)
v.push(new B.a2(w,p,B.o(p,B.u(B.a([B.af(s.c,A.bP,p,p,p,21),A.fq,B.d(s.b,p,2,p,p,p,D.dhe,p,p,p),A.ck,B.d(s.a,p,2,p,p,p,D.dlV,p,p,p)],o),A.n,p,A.d,A.e,0,A.i),A.h,p,A.SB,new B.q(A.w,p,new B.bg(q,q,q,q),new B.aB(r,r,r,r),p,p,A.k),p,p,p,p,A.ms,p,p,p),p))}return B.cA(A.aF,v,A.aK,p,10,10)},
$S:113}
C.cz5.prototype={
$2(d,e){var x=this,w=null
if(e.b<520)return B.u(B.a([B.d(x.a,w,w,w,w,w,D.apj,w,w,w),A.ck,B.kq(x.b,w,D.aqt,w)],y.p),A.n,w,A.d,A.e,0,A.i)
return B.H(B.a([new B.a2(210,w,B.d(x.a,w,w,w,w,w,D.dtn,w,w,w),w),B.Q(B.kq(x.b,w,D.aqt,w),1)],y.p),A.n,w,A.d,A.e,0,w,w)},
$S:103}
C.cyN.prototype={
$0(){var x=this.a
x.Al(x.gWD()?"unban":"ban")
return null},
$S:0}
C.cyO.prototype={
$0(){this.a.Al("delete")
return null},
$S:0};(function aliases(){var x=C.aiC.prototype
x.b0v=x.p})();(function installTearOffs(){var x=a._static_1
x(C,"e3R","Yy",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.kD,[C.deb,C.cyU,C.cyY,C.cyZ,C.cz_,C.cz0,C.cz1,C.cz2,C.cz3])
w(B.oI,[C.d4M,C.bHn,C.cz4,C.cz5])
w(B.a9,[C.ade,C.rW])
w(B.ad,[C.aiC,C.aLt])
v(C.aH5,C.aiC)
w(B.ak,[C.W2,C.zP,C.NL])
w(B.nJ,[C.d1w,C.cyP,C.cyQ,C.cyR,C.cyS,C.cyT,C.cyV,C.cyW,C.cz6,C.cyX,C.cyN,C.cyO])
x(C.aiC,B.eb)})()
B.qQ(b.typeUniverse,JSON.parse('{"ade":{"a9":[],"n":[]},"rW":{"a9":[],"n":[]},"aH5":{"ad":["ade"]},"W2":{"ak":[],"n":[]},"zP":{"ak":[],"n":[]},"NL":{"ak":[],"n":[]},"aLt":{"ad":["rW"]}}'))
var y=(function rtii(){var x=B.av
return{k:x("aS"),c:x("J<+(e,e,a5)>"),s:x("J<e>"),p:x("J<n>"),j:x("K<@>"),I:x("aU<e,@>"),P:x("a4<e,@>"),f:x("a4<@,@>"),e:x("a1<e,e>"),w:x("kl"),N:x("e"),t:x("bf<Z>"),O:x("N<e>"),U:x("T<e>"),q:x("tf"),y:x("E"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aAV=new B.az(220,1/0,0,1/0)
D.aqI=new B.m(!0,A.aa,null,null,null,null,18,A.V,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b4o=new B.a5(61846,"MaterialIcons",!1)
D.BP=new B.S(A.fS,null,A.a3,null,null,null)
D.baf=new B.S(A.lh,42,A.bP,null,null,null)
D.a1D=x(["avatar_url","foto_url","photo_url","picture","avatar"],y.s)
D.Rm=new C.ade(null)
D.O4=new B.d7(null,null,0,0,null,null,D.Rm,null)
D.apj=new B.m(!0,A.a3,null,null,null,null,12,A.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dhe=new B.m(!0,A.aa,null,null,null,null,20,A.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.PR=new B.m(!0,A.aa,null,null,null,null,16,A.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.diQ=new B.m(!0,A.a3,null,null,null,null,null,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dj5=new B.m(!0,A.aa,null,null,null,null,22,A.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dlV=new B.m(!0,A.a3,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aqt=new B.m(!0,A.aa,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Qr=new B.m(!0,A.aa,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.arc=new B.m(!0,A.aa,null,null,null,null,17,A.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dtn=new B.m(!0,A.a3,null,null,null,null,12.5,A.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dwB=new B.y("Gerenciar conta",null,D.PR,null,null,null,null,null,null,null,null)
D.dDV=new B.y("Excluir conta",null,null,null,null,null,null,null,null,null,null)
D.dQT=new B.N("admin-usuario-excluir",y.O)
D.dTR=new B.N("admin-usuario-banir",y.O)
D.e1B=new C.zP("ONLINE AGORA",A.bQ,null)
D.Rs=new C.zP("PREMIUM",A.ax,null)
D.au4=new C.zP("ADMIN",A.o,null)
D.au5=new C.zP("BANIDO",A.cr,null)})()};
(a=>{a["FrD+WZb12ZsVAjpzVB0mw7+k0M4="]=a.current})($__dart_deferred_initializers__);