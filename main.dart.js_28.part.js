((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,E,C={
dn3(d,e){var x,w=C.E3(d)
if(w==null)return!1
x=e.ds(w).a
return x>=-6e7&&x<=3e8},
doa(d){var x,w,v=A.b.u(d).toLowerCase()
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
x=B.Q("^/+",!0,!1,!1,!1)
w=A.c.gP(B.a8(v,x,"").split("/"))
if(w.length===0)return"In\xedcio"
return new B.a2(B.a(B.a8(w,"-"," ").split(" "),y.s),new C.dob(),y.e).a5(0," ")},
dx_(d){var x,w,v,u,t=Math.max(0,A.m.ad(d))
if(t<60)return B.m(t)+" s"
x=A.m.ao(t,60)
if(x<60)return""+x+" min"
w=A.m.ao(x,60)
v=A.m.a1(x,60)
u=""+w
return v===0?u+"h":u+"h "+v+"min"},
a_4(d){if(y.P.b(d))return d
if(y.f.b(d))return J.m4(d,new C.dev(),y.N,y.z)
return B.C(y.N,y.z)},
a_3(d){var x
if(!y.j.b(d))return A.bH
x=J.bv(d,C.efN(),y.P)
x=B.B(x,x.$ti.i("aq.E"))
x.$flags=1
return x},
iG(d){var x
if(typeof d=="number")return A.l.ad(d)
x=B.bm(B.m(d==null?"":d),null)
return x==null?0:x},
eB(d,e){var x=A.b.u(B.m(d==null?"":d))
return x.length===0||x==="null"?e:x},
E3(d){var x
if(y.k.b(d))return d.iM()
x=B.f2(B.m(d==null?"":d))
return x==null?null:x.iM()},
Au(d){var x=C.E3(d)
if(x==null)return"Sem registro"
return A.b.aX(A.m.n(x.ger()),2,"0")+"/"+A.b.aX(A.m.n(x.ge7()),2,"0")+"/"+x.gdY()+" \xe0s "+A.b.aX(A.m.n(x.gSr()),2,"0")+":"+A.b.aX(A.m.n(x.gSZ()),2,"0")},
dwf(d,e){var x,w,v=C.E3(d)
if(v==null)return"sem sinal"
x=e.ds(v).a
if(A.m.ao(x,1e6)<45)return"agora"
w=A.m.ao(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=A.m.ao(x,36e8)
if(w<24)return"h\xe1 "+w+"h"
return"h\xe1 "+A.m.ao(x,864e8)+" d"},
aT_(d){var x,w=J.O(d),v=C.eB(w.h(d,"nome"),"")
if(v.length!==0)return v
x=C.eB(w.h(d,"email"),"")
return A.b.k(x,"@")?A.c.gP(x.split("@")):"Sem nome"},
ecP(d){var x=A.b.eC(A.b.u(d),B.Q("\\s+",!0,!1,!1,!1))
if(x.length===0||A.c.gP(x).length===0)return"?"
if(x.length===1)return A.c.gP(x)[0].toUpperCase()
return(A.c.gP(x)[0]+A.c.gan(x)[0]).toUpperCase()},
aT1(d){var x
switch(C.eB(d,"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
deE(d){var x=B.m(d)
if(A.b.k(x,"PGRST202")||A.b.k(x,"404")||A.b.k(x,"Could not find the function"))return"A tabela de presen\xe7a e as fun\xe7\xf5es do Cadastro ainda n\xe3o foram ativadas no servidor. A migration 024 precisa rodar no banco do Estudos."
if(A.b.k(x,"admin_required")||A.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(A.b.k(x,"Failed host lookup")||A.b.k(x,"SocketException")||A.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os cadastros agora."},
Q8(d,e){var x=0,w=B.k(y.P),v,u,t
var $async$Q8=B.f(function(f,g){if(f===1)return B.h(g,w)
for(;;)switch(x){case 0:u=$.bb().b
u===$&&B.d()
t=C
x=3
return B.b(u.nr(d,e,y.z).aS(0,A.eV),$async$Q8)
case 3:v=t.a_4(g)
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$Q8,w)},
dJM(d,e,f,g){var x=null,w=y.p
w=B.a([B.aL(!1,A.B,!0,x,B.ar(!1,x,!0,A.vw,A.ap,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dbb(d),x,x,x,x,x,x,x),A.h,A.aG,0,x,x,A.ap,x,x,A.N),A.V,B.R(B.u(B.a([B.c(g,x,1,A.u,x,x,D.asJ,x,x,x),B.c(f,x,1,A.u,x,x,A.bo,x,x,x)],w),A.n,x,A.ah,A.e,0,A.i),1)],w)
A.c.v(w,e)
return B.p(x,new B.a0(x,68,B.F(w,A.j,x,A.d,A.e,0,x,x),x),A.h,x,x,A.lo,x,x,x,x,A.cf,x,x,x)},
dob:function dob(){},
dev:function dev(){},
af1:function af1(d){this.a=d},
aK7:function aK7(d,e){var _=this
_.d=$
_.cc$=d
_.ap$=e
_.c=_.a=null},
Xi:function Xi(d,e,f){this.c=d
this.d=e
this.a=f},
bLM:function bLM(){},
Ap:function Ap(d,e,f){this.c=d
this.d=e
this.a=f},
OQ:function OQ(d,e,f){this.c=d
this.d=e
this.a=f},
dbb:function dbb(d){this.a=d},
tn:function tn(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aOz:function aOz(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=!1
_.c=_.a=null},
cGy:function cGy(d){this.a=d},
cGz:function cGz(d,e){this.a=d
this.b=e},
cGA:function cGA(d,e){this.a=d
this.b=e},
cGD:function cGD(d,e,f){this.a=d
this.b=e
this.c=f},
cGB:function cGB(d){this.a=d},
cGC:function cGC(d){this.a=d},
cGE:function cGE(d){this.a=d},
cGF:function cGF(d){this.a=d},
cGQ:function cGQ(d){this.a=d},
cGG:function cGG(d){this.a=d},
cGH:function cGH(){},
cGI:function cGI(){},
cGJ:function cGJ(){},
cGK:function cGK(){},
cGL:function cGL(){},
cGM:function cGM(){},
cGN:function cGN(){},
cGO:function cGO(d){this.a=d},
cGP:function cGP(d,e){this.a=d
this.b=e},
cGw:function cGw(d){this.a=d},
cGx:function cGx(d){this.a=d},
akC:function akC(){}},D,F
J=c[1]
B=c[0]
A=c[2]
E=c[62]
C=a.updateHolder(c[27],C)
D=c[33]
F=c[40]
C.af1.prototype={
M(){return new C.aK7(null,null)}}
C.aK7.prototype={
a0(){var x,w=this
w.a4()
x=B.cc(null,A.iw,null,1,null,w)
x.w6(0,!0)
w.d!==$&&B.bP()
w.d=x},
p(){var x=this.d
x===$&&B.d()
x.p()
this.b0R()},
B(d){var x,w,v=null,u=B.a5(d,A.aX,y.w).w
this.a.toString
x=B.p(v,v,A.h,v,v,new B.q(A.bR,v,v,v,v,v,A.ac),v,10,v,v,v,v,v,10)
if(u.ax)return x
u=y.t
w=this.d
w===$&&B.d()
return new B.e6(new B.b2(w,new B.bh(0.45,1,u),u.i("b2<bp.T>")),!1,x,v)}}
C.Xi.prototype={
B(d){var x,w,v,u,t,s,r=null,q=this.c,p=J.O(q),o=0
for(;;){if(!(o<5)){x=""
break}w=p.h(q,D.a3b[o])
v=A.b.u(B.m(w==null?"":w))
u=v.length===0||v==="null"?"":v
if(A.b.S(u,"http")){x=u
break}++o}t=C.aT_(q)
q=B.m(p.h(q,"id"))
p=this.d
w=x.length===0
s=w?r:new B.op(x,1,r,A.c9)
w=w?r:new C.bLM()
return B.K7(A.aG,B.c(C.ecP(t),r,r,r,r,r,B.a7(r,r,A.a4,r,r,r,r,r,r,r,r,p*0.72,r,r,A.K,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),s,new B.K("admin-cadastro-avatar-"+q,y.O),w,p)}}
C.Ap.prototype={
B(d){var x=null,w=this.d,v=w.j(0.16),u=B.o(999),t=B.a3(w.j(0.55),1)
return B.p(x,B.c(this.c,x,x,x,x,x,B.a7(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.K,x,x,!0,x,0.4,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.q(v,x,t,u,x,x,A.k),x,x,x,x,A.KJ,x,x,x)}}
C.OQ.prototype={
B(d){var x=null,w=this.c
return B.aT(B.dI(B.u(B.a([D.bea,A.ar,B.c(C.deE(w),x,x,x,x,x,D.RK,A.H,x,x),A.a1,B.c(B.m(w),x,3,A.u,x,x,A.f7,A.H,x,x),A.J,B.d4(A.iG,x,A.cW,this.d,x)],y.p),A.j,x,A.d,A.G,0,A.i),x,A.E,x,A.cm,x,x,!1,A.C),x,x,x)}}
C.tn.prototype={
M(){return new C.aOz(A.c1)}}
C.aOz.prototype={
gPc(){var x=B.c6(this.a.c,y.N,y.z)
x.v(0,C.a_4(J.w(this.d,"usuario")))
return x},
a0(){this.a4()
this.h9()},
h9(){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$h9=B.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.c!=null)s.l(new C.cGy(s))
u=4
x=7
return B.b(C.Q8("admin_dossie_usuario_estudos",B.Z(["p_user_id",C.eB(J.w(s.a.c,"id"),"")],y.N,y.z)),$async$h9)
case 7:o=e
r=o
if(s.c==null){x=1
break}s.l(new C.cGz(s,r))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=B.W(m)
p=B.ak(m)
if(s.c==null){x=1
break}s.l(new C.cGA(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$h9,w)},
gavZ(){var x=this.gPc().h(0,"admin"),w=J.f8(x)
return w.q(x,!0)||w.q(x,1)||B.m(x).toLowerCase()==="true"||B.vD(C.eB(this.gPc().h(0,"email"),""))},
gbh0(){var x,w,v,u,t
try{v=$.bb().b
v===$&&B.d()
v=v.gaN().e.a
v=v==null?null:v.r
v=v==null?null:v.a
u=C.eB(J.w(this.a.c,"id"),"")
return v===u}catch(t){x=B.W(t)
w=B.ak(t)
return!1}},
gWH(){var x=C.E3(this.gPc().h(0,"banido_ate"))
return x!=null&&x.jl(new B.aU(Date.now(),0,!1))},
AL(d){return this.bdw(d)},
bdw(a0){var x=0,w=B.k(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$AL=B.f(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:g=r.gPc()
f=C.aT_(g)
e=C.eB(g.h(0,"email"),"sem e-mail")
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
return B.b(B.lm(null,null,!0,null,new C.cGD(l,k,a0),j,null,!0,y.y),$async$AL)
case 3:if(a2!==!0||r.c==null){x=1
break}r.l(new C.cGE(r))
u=5
x=8
return B.b(C.Q8("admin_gerenciar_usuario_estudos",B.Z(["p_user_id",C.eB(J.w(r.a.c,"id"),""),"p_acao",a0],y.N,y.z)),$async$AL)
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
break}o=C.eB(l,p)
r.c.X(y.q).f.aA(B.bU(null,null,null,null,null,A.r,null,B.c(o,null,null,null,null,null,null,null,null,null),null,A.a2,null,null,null,null,null,null,null,null,null,null))
x=a0==="delete"?9:11
break
case 9:p=r.c
p.toString
B.ag(p,!1).aH(!0)
x=10
break
case 11:x=12
return B.b(r.h9(),$async$AL)
case 12:case 10:s.push(7)
x=6
break
case 5:u=4
d=t.pop()
n=B.W(d)
m=B.ak(d)
p=r.c
if(p==null){s=[1]
x=6
break}p.X(y.q).f.aA(B.bU(null,null,null,null,null,A.r,null,B.c("N\xe3o foi poss\xedvel concluir. "+C.deE(n),null,null,null,null,null,null,null,null,null),null,A.a2,null,null,null,null,null,null,null,null,null,null))
s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.l(new C.cGF(r))
x=s.pop()
break
case 7:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$AL,w)},
B(d){var x=null,w=y.p
return B.bO(x,A.P,B.cg(!1,B.u(B.a([C.dJM(d,B.a([B.aS(x,x,x,x,D.CS,x,x,new C.cGQ(this),x,x,x,"Atualizar dossi\xea",x)],w),"Cadastro, presen\xe7a e m\xe9tricas","Usu\xe1rio"),B.R(this.a9A(),1)],w),A.j,x,A.d,A.e,0,A.i),A.U,!0),x,x,x,x)},
a9A(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="ultimo_sinal_em",b2="areas_interesse",b3="interesses",b4="fontes_indisponiveis",b5="funcao_atual",b6="rota_atual",b7="N\xe3o informado",b8="criado_em",b9="categoria",c0="cliente_plano",c1="cliente_fim_em",c2="rotulo",c3="ultimo_em"
if(a9.f&&J.bJ(a9.d))return A.fG
if(a9.e!=null&&J.bJ(a9.d)){x=a9.e
x.toString
return new C.OQ(x,new C.cGG(a9),b0)}w=a9.gPc()
v=C.a_4(J.w(a9.d,"metricas"))
u=new B.aU(Date.now(),0,!1)
x=w.h(0,"online_agora")
t=J.f8(x)
s=t.q(x,!0)||t.q(x,1)||B.m(x).toLowerCase()==="true"||C.dn3(w.h(0,b1),u)
r=C.eB(w.h(0,"celular"),C.eB(w.h(0,"whatsapp"),""))
x=y.j
q=x.b(w.h(0,b2))?J.bv(x.a(w.h(0,b2)),new C.cGH(),y.N).bG(0,new C.cGI()).a5(0,", "):C.eB(w.h(0,b2),"")
p=x.b(w.h(0,b3))?J.bv(x.a(w.h(0,b3)),new C.cGJ(),y.N).bG(0,new C.cGK()).a5(0,", "):C.eB(w.h(0,b3),"")
o=C.a_3(J.w(a9.d,"funcoes"))
n=C.a_3(J.w(a9.d,"eventos"))
m=C.a_4(J.w(a9.d,"assinatura"))
if(x.b(J.w(a9.d,b4))){x=J.bv(x.a(J.w(a9.d,b4)),new C.cGL(),y.N).bG(0,new C.cGM())
l=B.B(x,x.$ti.i("G.E"))}else l=A.t
x=B.o(18)
t=B.a3(A.a0,1)
k=y.p
j=B.a([new C.Xi(w,34,b0)],k)
if(s)j.push(D.Pg)
i=B.a([B.c(C.aT_(w),b0,b0,b0,b0,b0,D.dsc,b0,b0,b0)],k)
if(a9.gavZ())i.push(D.awb)
h=w.h(0,"premium")
g=J.f8(h)
if(g.q(h,!0)||g.q(h,1)||B.m(h).toLowerCase()==="true")i.push(D.SM)
if(s)i.push(D.eba)
if(a9.gWH())i.push(D.awc)
i=B.ck(A.aB,i,A.hk,b0,5,6)
h=B.c(C.eB(w.h(0,"email"),"Sem e-mail"),b0,b0,b0,b0,b0,A.h0,b0,b0,b0)
x=B.p(b0,B.ck(A.aB,B.a([new B.aH(A.R,b0,A.Z,A.r,j,b0),new B.b9(D.aDs,B.u(B.a([i,A.eP,h,A.eP,B.c(s?"Agora em "+C.eB(w.h(0,b5),C.doa(C.eB(w.h(0,b6),""))):"\xdaltimo sinal "+C.dwf(w.h(0,b1),u),b0,b0,b0,b0,b0,A.hQ,b0,b0,b0)],k),A.n,b0,A.d,A.e,0,A.i),b0)],k),A.hk,b0,14,16),A.h,b0,b0,new B.q(A.v,b0,t,x,b0,b0,A.k),b0,b0,b0,b0,A.e1,b0,b0,1/0)
t=J.O(v)
j=a9.bl_(B.a([new B.aK("Tempo hoje",C.dx_(C.iG(t.h(v,"segundos_hoje"))),A.oD),new B.aK("Entradas hoje",""+C.iG(t.h(v,"acessos_hoje")),A.CH),new B.aK("Tempo em 30 dias",C.dx_(C.iG(t.h(v,"segundos_30d"))),A.jl),new B.aK("Dias ativos em 30 dias",""+C.iG(t.h(v,"dias_ativos_30d")),A.CB),new B.aK("Quest\xf5es respondidas",""+C.iG(t.h(v,"questoes_respondidas")),A.qF),new B.aK("Acertos em quest\xf5es",""+C.iG(t.h(v,"questoes_acertos")),A.dQ),new B.aK("Flashcards revisados",""+C.iG(t.h(v,"flashcards_revisados")),A.qG),new B.aK("Sess\xf5es de estudo",""+C.iG(t.h(v,"sessoes_estudo")),A.cO),new B.aK("Favoritos",""+C.iG(t.h(v,"favoritos")),A.ch),new B.aK("Grifos",""+C.iG(t.h(v,"grifos")),A.ox),new B.aK("Anota\xe7\xf5es",""+C.iG(t.h(v,"anotacoes")),A.CI),new B.aK("Mapas favoritos",""+C.iG(t.h(v,"mapas_favoritos")),A.hE)],y.c))
i=a9.hY("E-mail",w.h(0,"email"))
h=a9.hY("Celular ou WhatsApp",r.length===0?b7:r)
g=a9.hY("Origem da conta",C.aT1(w.h(0,"provider")))
f=a9.hY("Cadastro",C.Au(w.h(0,b8)))
e=a9.hY("\xdaltimo login",C.Au(w.h(0,"ultimo_acesso_em")))
d=a9.hY("Momento escolhido",C.eB(w.h(0,"persona_label"),C.eB(w.h(0,b9),b7)))
a0=a9.hY("Categoria",C.eB(w.h(0,b9),b7))
a1=a9.hY("G\xeanero informado",C.eB(w.h(0,"genero"),b7))
a2=a9.hY("Faixa et\xe1ria",C.eB(w.h(0,"faixa_etaria"),b7))
a3=a9.hY("Dor principal",C.eB(w.h(0,"dor_label"),b7))
a4=a9.hY("\xc1reas de interesse",q.length===0?b7:q)
i=a9.a0v("Cadastro e triagem",B.a([i,h,g,f,e,d,a0,a1,a2,a3,a4,a9.hY("Interesses",p.length===0?b7:p),a9.hY("Triagem respondida em",C.Au(w.h(0,"triagem_em")))],k))
h=a9.hY("Fun\xe7\xe3o atual",C.eB(w.h(0,b5),C.doa(C.eB(w.h(0,b6),""))))
g=a9.hY("Primeiro acesso hoje",C.Au(t.h(v,"primeiro_acesso_hoje")))
t=a9.hY("\xdaltimo acesso hoje",C.Au(t.h(v,"ultimo_acesso_hoje")))
f=w.h(0,"premium")
e=J.f8(f)
d=a9.hY("Plano",e.q(f,!0)||e.q(f,1)||B.m(f).toLowerCase()==="true"||C.eB(w.h(0,c0),"").length!==0?C.eB(w.h(0,c0),C.eB(w.h(0,"plano"),"Premium")):"Gratuito")
a0=J.O(m)
a1=a9.hY("Situa\xe7\xe3o do plano",C.eB(w.h(0,"cliente_status"),C.eB(a0.h(m,"status"),C.eB(w.h(0,"plano_status"),"Sem assinatura"))))
a2=w.h(0,"cliente_inicio_em")
f=a2==null?a0.h(m,"inicio_em"):a2
f=a9.hY("In\xedcio do plano",C.Au(f==null?w.h(0,"plano_inicio_em"):f))
if(A.b.k(C.eB(w.h(0,c0),"").toLowerCase(),"vital"))e="Sem renova\xe7\xe3o, vital\xedcio"
else{e=w.h(0,"cliente_renovacao_em")
if(e==null)e=w.h(0,c1)
e=C.Au(e==null?a0.h(m,"fim_em"):e)}e=a9.hY("Renova\xe7\xe3o",e)
a2=w.h(0,c1)
t=B.a([h,g,t,d,a1,f,e,a9.hY("Fim do per\xedodo",C.Au(a2==null?a0.h(m,"fim_em"):a2)),a9.hY("Origem do plano",C.eB(w.h(0,"cliente_origem"),C.eB(a0.h(m,"origem"),b7)))],k)
if(o.length!==0)t.push(a9.hY("Fun\xe7\xe3o mais acessada",C.eB(J.w(A.c.gP(o),c2),"Fun\xe7\xe3o")+", "+C.iG(J.w(A.c.gP(o),"acessos"))+" acessos"))
x=B.a([x,A.J,j,A.J,i,A.J,a9.a0v("Presen\xe7a e plano",t)],k)
if(o.length!==0){t=B.a([],k)
for(j=o.length,a5=0;a5<o.length;o.length===j||(0,B.J)(o),++a5){a6=o[a5]
i=J.O(a6)
h=i.h(a6,c2)
a7=A.b.u(B.m(h==null?"":h))
h=a7.length===0||a7==="null"?"Fun\xe7\xe3o":a7
g=C.iG(i.h(a6,"acessos"))
i=C.E3(i.h(a6,c3))==null?"":", \xfaltimo "+C.Au(i.h(a6,c3))
t.push(a9.hY(h,""+g+" acessos"+i))}A.c.v(x,B.a([A.J,a9.a0v("Fun\xe7\xf5es mais usadas",t)],k))}if(n.length!==0){t=B.a([],k)
for(j=n.length,i=y.s,h=y.U,a5=0;a5<n.length;n.length===j||(0,B.J)(n),++a5){a8=n[a5]
g=J.O(a8)
f=g.h(a8,c2)
a7=A.b.u(B.m(f==null?"":f))
f=a7.length===0||a7==="null"?"Atividade":a7
e=C.Au(g.h(a8,b8))
g=g.h(a8,"detalhe")
a7=A.b.u(B.m(g==null?"":g))
t.push(a9.hY(f,new B.S(B.a([e,a7.length===0||a7==="null"?"":a7],i),new C.cGN(),h).a5(0," \xb7 ")))}A.c.v(x,B.a([A.J,a9.a0v("Atividade recente",t)],k))}if(l.length!==0){t=B.o(16)
j=B.a3(A.aq.j(0.55),1)
A.c.v(x,B.a([A.J,B.p(b0,B.c("Fontes ainda n\xe3o ativadas no servidor: "+A.c.a5(l,", ")+". Elas n\xe3o foram contadas como zero.",b0,b0,b0,b0,b0,D.RK,b0,b0,b0),A.h,b0,b0,new B.q(A.v,b0,j,t,b0,b0,A.k),b0,b0,b0,b0,A.bA,b0,b0,1/0)],k))}x.push(A.aF)
x.push(a9.b4w())
return B.bw(!0,b0,B.a([B.aT(new B.b9(A.TP,B.u(x,A.n,b0,A.d,A.e,0,A.i),b0),b0,b0,b0)],k),b0,b0,A.fL,b0,b0,A.C,!1)},
bl_(d){return B.dA(new C.cGO(d))},
a0v(d,e){var x=null,w=B.o(16),v=B.a3(A.a0,1),u=B.a([B.c(d,x,x,x,x,x,D.R4,x,x,x),A.M],y.p)
A.c.v(u,e)
return B.p(x,B.u(u,A.n,x,A.d,A.e,0,A.i),A.h,x,x,new B.q(A.v,x,v,w,x,x,A.k),x,x,x,x,A.ae,x,x,1/0)},
hY(d,e){return new B.y(E.Y1,B.dA(new C.cGP(d,C.eB(e,"N\xe3o informado"))),null)},
b4w(){var x,w=this,v=null,u=w.gavZ()||w.gbh0(),t=B.o(16),s=B.a3(A.o.j(0.5),1),r=B.c(u?"Conta de administrador ou a sua pr\xf3pria conta n\xe3o pode ser banida nem exclu\xedda por aqui.":"Banir impede entrar com este e-mail e pode ser desfeito. Excluir \xe9 definitivo.",v,v,v,v,v,D.drX,v,v,v),q=!u,p=!q||w.r?v:new C.cGw(w),o=B.ae(w.gWH()?D.b8K:F.a_b,v,v,v,v,v)
p=B.eQ(o,D.e2f,B.c(w.gWH()?"Desbanir conta":"Banir conta",v,v,v,v,v,v,v,v,v),p,v)
o=B.bY(A.o,v,v,v,v,v,v,v,v,v,v,v,v,v)
q=!q||w.r?v:new C.cGx(w)
x=y.p
return B.p(v,B.u(B.a([D.dFC,A.at,r,A.ar,B.ck(A.aB,B.a([p,B.d4(w.r?A.apQ:A.y1,D.e_8,D.dMT,q,o)],x),A.aL,v,10,10)],x),A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.q(A.v,v,s,t,v,v,A.k),v,v,v,v,A.ae,v,v,1/0)}}
C.akC.prototype={
p(){var x=this,w=x.ap$
if(w!=null)w.W(0,x.gcR())
x.ap$=null
x.a7()},
bf(){this.bQ()
this.bP()
this.cS()}}
var z=a.updateTypes(["a6<e,@>(a_?)"])
C.dob.prototype={
$1(d){return d.length===0?d:d[0].toUpperCase()+A.b.aM(d,1)},
$S:6}
C.dev.prototype={
$2(d,e){return new B.aV(B.m(d),e,y.I)},
$S:272}
C.bLM.prototype={
$2(d,e){},
$S:92}
C.dbb.prototype={
$0(){return B.mG(this.a,null)},
$S:0}
C.cGy.prototype={
$0(){var x=this.a
x.f=!0
x.e=null},
$S:0}
C.cGz.prototype={
$0(){var x=this.a
x.d=this.b
x.f=!1},
$S:0}
C.cGA.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.cGD.prototype={
$1(d){var x=null,w=B.c(this.a,x,x,x,x,x,x,x,x,x),v=B.c(this.b,x,x,x,x,x,x,x,x,x),u=B.dm(A.mn,x,x,x,new C.cGB(d),x,x),t=this.c,s=B.bY(t==="unban"?A.am:A.o,x,x,x,x,x,x,x,x,x,x,x,x,x)
switch(t){case"ban":t="Banir conta"
break
case"unban":t="Desbanir conta"
break
default:t="Excluir definitivamente"
break}return B.mL(B.a([u,B.cm(B.c(t,x,x,x,x,x,x,x,x,x),x,new C.cGC(d),s)],y.p),x,v,x,x,w)},
$S:53}
C.cGB.prototype={
$0(){B.ag(this.a,!1).aH(!1)
return null},
$S:0}
C.cGC.prototype={
$0(){B.ag(this.a,!1).aH(!0)
return null},
$S:0}
C.cGE.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cGF.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cGQ.prototype={
$0(){this.a.h9()
return null},
$S:0}
C.cGG.prototype={
$0(){this.a.h9()
return null},
$S:0}
C.cGH.prototype={
$1(d){return A.b.u(B.m(d))},
$S:23}
C.cGI.prototype={
$1(d){return d.length!==0},
$S:2}
C.cGJ.prototype={
$1(d){return A.b.u(B.m(d))},
$S:23}
C.cGK.prototype={
$1(d){return d.length!==0},
$S:2}
C.cGL.prototype={
$1(d){return A.b.u(B.m(d))},
$S:23}
C.cGM.prototype={
$1(d){return d.length!==0},
$S:2}
C.cGN.prototype={
$1(d){return d.length!==0},
$S:2}
C.cGO.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
if(o>=760)x=4
else x=o>=480?3:2
w=(o-(x-1)*10)/x
o=y.p
v=B.a([],o)
for(u=this.a,t=0;t<12;++t){s=u[t]
r=new B.am(16,16)
q=new B.an(A.a0,1,A.A,-1)
v.push(new B.a0(w,p,B.p(p,B.u(B.a([B.ae(s.c,A.bV,p,p,p,21),A.hf,B.c(s.b,p,2,p,p,p,D.dqm,p,p,p),A.co,B.c(s.a,p,2,p,p,p,D.dv6,p,p,p)],o),A.n,p,A.d,A.e,0,A.i),A.h,p,A.TT,new B.q(A.v,p,new B.be(q,q,q,q),new B.az(r,r,r,r),p,p,A.k),p,p,p,p,A.mV,p,p,p),p))}return B.ck(A.aB,v,A.aL,p,10,10)},
$S:120}
C.cGP.prototype={
$2(d,e){var x=this,w=null
if(e.b<520)return B.u(B.a([B.c(x.a,w,w,w,w,w,D.arp,w,w,w),A.co,B.jN(x.b,w,D.asx,w)],y.p),A.n,w,A.d,A.e,0,A.i)
return B.F(B.a([new B.a0(210,w,B.c(x.a,w,w,w,w,w,D.dCs,w,w,w),w),B.R(B.jN(x.b,w,D.asx,w),1)],y.p),A.n,w,A.d,A.e,0,w,w)},
$S:108}
C.cGw.prototype={
$0(){var x=this.a
x.AL(x.gWH()?"unban":"ban")
return null},
$S:0}
C.cGx.prototype={
$0(){this.a.AL("delete")
return null},
$S:0};(function aliases(){var x=C.akC.prototype
x.b0R=x.p})();(function installTearOffs(){var x=a._static_1
x(C,"efN","a_4",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.iZ,[C.dob,C.cGD,C.cGH,C.cGI,C.cGJ,C.cGK,C.cGL,C.cGM,C.cGN])
w(B.ly,[C.dev,C.bLM,C.cGO,C.cGP])
w(B.a9,[C.af1,C.tn])
w(B.ab,[C.akC,C.aOz])
v(C.aK7,C.akC)
w(B.ah,[C.Xi,C.Ap,C.OQ])
w(B.jF,[C.dbb,C.cGy,C.cGz,C.cGA,C.cGB,C.cGC,C.cGE,C.cGF,C.cGQ,C.cGG,C.cGw,C.cGx])
x(C.akC,B.e2)})()
B.k4(b.typeUniverse,JSON.parse('{"af1":{"a9":[],"l":[]},"tn":{"a9":[],"l":[]},"aK7":{"ab":["af1"]},"Xi":{"ah":[],"l":[]},"Ap":{"ah":[],"l":[]},"OQ":{"ah":[],"l":[]},"aOz":{"ab":["tn"]}}'))
var y=(function rtii(){var x=B.ao
return{k:x("aU"),c:x("I<+(e,e,aa)>"),s:x("I<e>"),p:x("I<l>"),j:x("L<@>"),I:x("aV<e,@>"),P:x("a6<e,@>"),f:x("a6<@,@>"),e:x("a2<e,e>"),w:x("iA"),N:x("e"),t:x("bh<V>"),O:x("K<e>"),U:x("S<e>"),q:x("q6"),y:x("D"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDs=new B.aA(220,1/0,0,1/0)
D.asJ=new B.n(!0,A.a4,null,null,null,null,18,A.W,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b8K=new B.aa(61846,"MaterialIcons",!1)
D.CS=new B.U(A.ha,null,A.a5,null,null,null)
D.bea=new B.U(A.kF,42,A.bV,null,null,null)
D.a3b=x(["avatar_url","foto_url","photo_url","picture","avatar"],y.s)
D.SF=new C.af1(null)
D.Pg=new B.d8(null,null,0,0,null,null,D.SF,null)
D.arp=new B.n(!0,A.a5,null,null,null,null,12,A.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dqm=new B.n(!0,A.a4,null,null,null,null,20,A.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.R4=new B.n(!0,A.a4,null,null,null,null,16,A.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.drX=new B.n(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dsc=new B.n(!0,A.a4,null,null,null,null,22,A.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dv6=new B.n(!0,A.a5,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.asx=new B.n(!0,A.a4,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.RK=new B.n(!0,A.a4,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.atc=new B.n(!0,A.a4,null,null,null,null,17,A.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dCs=new B.n(!0,A.a5,null,null,null,null,12.5,A.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dFC=new B.z("Gerenciar conta",null,D.R4,null,null,null,null,null,null,null,null)
D.dMT=new B.z("Excluir conta",null,null,null,null,null,null,null,null,null,null)
D.e_8=new B.K("admin-usuario-excluir",y.O)
D.e2f=new B.K("admin-usuario-banir",y.O)
D.eba=new C.Ap("ONLINE AGORA",A.bR,null)
D.SM=new C.Ap("PREMIUM",A.aq,null)
D.awb=new C.Ap("ADMIN",A.o,null)
D.awc=new C.Ap("BANIDO",A.cw,null)})()};
(a=>{a["iH3Kk1Y9tYFVvhcWjmP4QbyzRUA="]=a.current})($__dart_deferred_initializers__);