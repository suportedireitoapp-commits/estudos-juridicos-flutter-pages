((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,C={
dlr(d,e){var x,w=C.DY(d)
if(w==null)return!1
x=e.dn(w).a
return x>=-6e7&&x<=3e8},
dmy(d){var x,w,v=A.b.u(d).toLowerCase()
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
return new B.a2(B.a(B.a8(w,"-"," ").split(" "),y.s),new C.dmz(),y.e).a5(0," ")},
dvm(d){var x,w,v,u,t=Math.max(0,A.m.ac(d))
if(t<60)return B.m(t)+" s"
x=A.m.ao(t,60)
if(x<60)return""+x+" min"
w=A.m.ao(x,60)
v=A.m.a1(x,60)
u=""+w
return v===0?u+"h":u+"h "+v+"min"},
ZE(d){if(y.P.b(d))return d
if(y.f.b(d))return J.m_(d,new C.dcX(),y.N,y.z)
return B.C(y.N,y.z)},
ZD(d){var x
if(!y.j.b(d))return A.bH
x=J.bv(d,C.ee2(),y.P)
x=B.B(x,x.$ti.i("ap.E"))
x.$flags=1
return x},
iD(d){var x
if(typeof d=="number")return A.l.ac(d)
x=B.bm(B.m(d==null?"":d),null)
return x==null?0:x},
eB(d,e){var x=A.b.u(B.m(d==null?"":d))
return x.length===0||x==="null"?e:x},
DY(d){var x
if(y.k.b(d))return d.iL()
x=B.f2(B.m(d==null?"":d))
return x==null?null:x.iL()},
As(d){var x=C.DY(d)
if(x==null)return"Sem registro"
return A.b.aV(A.m.n(x.geq()),2,"0")+"/"+A.b.aV(A.m.n(x.ge6()),2,"0")+"/"+x.gdX()+" \xe0s "+A.b.aV(A.m.n(x.gSp()),2,"0")+":"+A.b.aV(A.m.n(x.gSX()),2,"0")},
duD(d,e){var x,w,v=C.DY(d)
if(v==null)return"sem sinal"
x=e.dn(v).a
if(A.m.ao(x,1e6)<45)return"agora"
w=A.m.ao(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=A.m.ao(x,36e8)
if(w<24)return"h\xe1 "+w+"h"
return"h\xe1 "+A.m.ao(x,864e8)+" d"},
aSn(d){var x,w=J.O(d),v=C.eB(w.h(d,"nome"),"")
if(v.length!==0)return v
x=C.eB(w.h(d,"email"),"")
return A.b.k(x,"@")?A.c.gP(x.split("@")):"Sem nome"},
eb4(d){var x=A.b.eC(A.b.u(d),B.Q("\\s+",!0,!1,!1,!1))
if(x.length===0||A.c.gP(x).length===0)return"?"
if(x.length===1)return A.c.gP(x)[0].toUpperCase()
return(A.c.gP(x)[0]+A.c.gan(x)[0]).toUpperCase()},
aSp(d){var x
switch(C.eB(d,"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
dd5(d){var x=B.m(d)
if(A.b.k(x,"PGRST202")||A.b.k(x,"404")||A.b.k(x,"Could not find the function"))return"A tabela de presen\xe7a e as fun\xe7\xf5es do Cadastro ainda n\xe3o foram ativadas no servidor. A migration 024 precisa rodar no banco do Estudos."
if(A.b.k(x,"admin_required")||A.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(A.b.k(x,"Failed host lookup")||A.b.k(x,"SocketException")||A.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os cadastros agora."},
PU(d,e){var x=0,w=B.k(y.P),v,u,t
var $async$PU=B.f(function(f,g){if(f===1)return B.h(g,w)
for(;;)switch(x){case 0:u=$.bb().b
u===$&&B.d()
t=C
x=3
return B.b(u.np(d,e,y.z).aQ(0,A.eV),$async$PU)
case 3:v=t.ZE(g)
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$PU,w)},
dI8(d,e,f,g){var x=null,w=y.p
w=B.a([B.aK(!1,A.B,!0,x,B.ar(!1,x,!0,A.vi,A.aq,!0,x,x,x,x,x,x,x,x,x,x,x,new C.d9D(d),x,x,x,x,x,x,x),A.h,A.aG,0,x,x,A.aq,x,x,A.N),A.V,B.R(B.u(B.a([B.c(g,x,1,A.u,x,x,D.as9,x,x,x),B.c(f,x,1,A.u,x,x,A.bn,x,x,x)],w),A.n,x,A.ah,A.e,0,A.i),1)],w)
A.c.v(w,e)
return B.p(x,new B.a0(x,68,B.F(w,A.j,x,A.d,A.e,0,x,x),x),A.h,x,x,A.lf,x,x,x,x,A.ce,x,x,x)},
dmz:function dmz(){},
dcX:function dcX(){},
aeE:function aeE(d){this.a=d},
aJz:function aJz(d,e){var _=this
_.d=$
_.cb$=d
_.ap$=e
_.c=_.a=null},
X0:function X0(d,e,f){this.c=d
this.d=e
this.a=f},
bKR:function bKR(){},
An:function An(d,e,f){this.c=d
this.d=e
this.a=f},
OC:function OC(d,e,f){this.c=d
this.d=e
this.a=f},
d9D:function d9D(d){this.a=d},
tj:function tj(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aNY:function aNY(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=!1
_.c=_.a=null},
cFb:function cFb(d){this.a=d},
cFc:function cFc(d,e){this.a=d
this.b=e},
cFd:function cFd(d,e){this.a=d
this.b=e},
cFg:function cFg(d,e,f){this.a=d
this.b=e
this.c=f},
cFe:function cFe(d){this.a=d},
cFf:function cFf(d){this.a=d},
cFh:function cFh(d){this.a=d},
cFi:function cFi(d){this.a=d},
cFt:function cFt(d){this.a=d},
cFj:function cFj(d){this.a=d},
cFk:function cFk(){},
cFl:function cFl(){},
cFm:function cFm(){},
cFn:function cFn(){},
cFo:function cFo(){},
cFp:function cFp(){},
cFq:function cFq(){},
cFr:function cFr(d){this.a=d},
cFs:function cFs(d,e){this.a=d
this.b=e},
cF9:function cF9(d){this.a=d},
cFa:function cFa(d){this.a=d},
ake:function ake(){}},D,E,F
J=c[1]
B=c[0]
A=c[2]
C=a.updateHolder(c[22],C)
D=c[26]
E=c[33]
F=c[52]
C.aeE.prototype={
N(){return new C.aJz(null,null)}}
C.aJz.prototype={
a0(){var x,w=this
w.a4()
x=B.cc(null,A.iu,null,1,null,w)
x.w2(0,!0)
w.d!==$&&B.bO()
w.d=x},
p(){var x=this.d
x===$&&B.d()
x.p()
this.b0M()},
B(d){var x,w,v=null,u=B.a5(d,A.aV,y.w).w
this.a.toString
x=B.p(v,v,A.h,v,v,new B.q(A.bQ,v,v,v,v,v,A.ac),v,10,v,v,v,v,v,10)
if(u.ax)return x
u=y.t
w=this.d
w===$&&B.d()
return new B.e4(new B.b1(w,new B.bh(0.45,1,u),u.i("b1<bp.T>")),!1,x,v)}}
C.X0.prototype={
B(d){var x,w,v,u,t,s,r=null,q=this.c,p=J.O(q),o=0
for(;;){if(!(o<5)){x=""
break}w=p.h(q,D.a2N[o])
v=A.b.u(B.m(w==null?"":w))
u=v.length===0||v==="null"?"":v
if(A.b.S(u,"http")){x=u
break}++o}t=C.aSn(q)
q=B.m(p.h(q,"id"))
p=this.d
w=x.length===0
s=w?r:new B.ol(x,1,r,A.c8)
w=w?r:new C.bKR()
return B.JT(A.aG,B.c(C.eb4(t),r,r,r,r,r,B.a6(r,r,A.a4,r,r,r,r,r,r,r,r,p*0.72,r,r,A.K,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),s,new B.L("admin-cadastro-avatar-"+q,y.O),w,p)}}
C.An.prototype={
B(d){var x=null,w=this.d,v=w.j(0.16),u=B.o(999),t=B.a3(w.j(0.55),1)
return B.p(x,B.c(this.c,x,x,x,x,x,B.a6(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.K,x,x,!0,x,0.4,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.q(v,x,t,u,x,x,A.k),x,x,x,x,A.BR,x,x,x)}}
C.OC.prototype={
B(d){var x=null,w=this.c
return B.aU(B.dG(B.u(B.a([D.bdn,A.an,B.c(C.dd5(w),x,x,x,x,x,D.Rn,A.I,x,x),A.a0,B.c(B.m(w),x,3,A.u,x,x,A.f5,A.I,x,x),A.J,B.d4(A.iC,x,A.cV,this.d,x)],y.p),A.j,x,A.d,A.F,0,A.i),x,A.E,x,A.cm,x,x,!1,A.C),x,x,x)}}
C.tj.prototype={
N(){return new C.aNY(A.c_)}}
C.aNY.prototype={
gP9(){var x=B.c6(this.a.c,y.N,y.z)
x.v(0,C.ZE(J.w(this.d,"usuario")))
return x},
a0(){this.a4()
this.h8()},
h8(){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$h8=B.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.c!=null)s.l(new C.cFb(s))
u=4
x=7
return B.b(C.PU("admin_dossie_usuario_estudos",B.Z(["p_user_id",C.eB(J.w(s.a.c,"id"),"")],y.N,y.z)),$async$h8)
case 7:o=e
r=o
if(s.c==null){x=1
break}s.l(new C.cFc(s,r))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=B.V(m)
p=B.ak(m)
if(s.c==null){x=1
break}s.l(new C.cFd(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$h8,w)},
gavX(){var x=this.gP9().h(0,"admin"),w=J.f8(x)
return w.q(x,!0)||w.q(x,1)||B.m(x).toLowerCase()==="true"||B.vA(C.eB(this.gP9().h(0,"email"),""))},
gbgU(){var x,w,v,u,t
try{v=$.bb().b
v===$&&B.d()
v=v.gaN().e.a
v=v==null?null:v.r
v=v==null?null:v.a
u=C.eB(J.w(this.a.c,"id"),"")
return v===u}catch(t){x=B.V(t)
w=B.ak(t)
return!1}},
gWF(){var x=C.DY(this.gP9().h(0,"banido_ate"))
return x!=null&&x.jk(new B.aT(Date.now(),0,!1))},
AG(d){return this.bdp(d)},
bdp(a0){var x=0,w=B.k(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$AG=B.f(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:g=r.gP9()
f=C.aSn(g)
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
return B.b(B.lj(null,null,!0,null,new C.cFg(l,k,a0),j,null,!0,y.y),$async$AG)
case 3:if(a2!==!0||r.c==null){x=1
break}r.l(new C.cFh(r))
u=5
x=8
return B.b(C.PU("admin_gerenciar_usuario_estudos",B.Z(["p_user_id",C.eB(J.w(r.a.c,"id"),""),"p_acao",a0],y.N,y.z)),$async$AG)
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
r.c.X(y.q).f.aA(B.bV(null,null,null,null,null,A.r,null,B.c(o,null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
x=a0==="delete"?9:11
break
case 9:p=r.c
p.toString
B.ag(p,!1).aG(!0)
x=10
break
case 11:x=12
return B.b(r.h8(),$async$AG)
case 12:case 10:s.push(7)
x=6
break
case 5:u=4
d=t.pop()
n=B.V(d)
m=B.ak(d)
p=r.c
if(p==null){s=[1]
x=6
break}p.X(y.q).f.aA(B.bV(null,null,null,null,null,A.r,null,B.c("N\xe3o foi poss\xedvel concluir. "+C.dd5(n),null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.l(new C.cFi(r))
x=s.pop()
break
case 7:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$AG,w)},
B(d){var x=null,w=y.p
return B.bT(x,A.Q,B.cf(!1,B.u(B.a([C.dI8(d,B.a([B.aS(x,x,x,x,D.CF,x,x,new C.cFt(this),x,x,x,"Atualizar dossi\xea",x)],w),"Cadastro, presen\xe7a e m\xe9tricas","Usu\xe1rio"),B.R(this.a9y(),1)],w),A.j,x,A.d,A.e,0,A.i),A.U,!0),x,x,x,x)},
a9y(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="ultimo_sinal_em",b2="areas_interesse",b3="interesses",b4="fontes_indisponiveis",b5="funcao_atual",b6="rota_atual",b7="N\xe3o informado",b8="criado_em",b9="categoria",c0="cliente_plano",c1="cliente_fim_em",c2="rotulo",c3="ultimo_em"
if(a9.f&&J.bG(a9.d))return A.fC
if(a9.e!=null&&J.bG(a9.d)){x=a9.e
x.toString
return new C.OC(x,new C.cFj(a9),b0)}w=a9.gP9()
v=C.ZE(J.w(a9.d,"metricas"))
u=new B.aT(Date.now(),0,!1)
x=w.h(0,"online_agora")
t=J.f8(x)
s=t.q(x,!0)||t.q(x,1)||B.m(x).toLowerCase()==="true"||C.dlr(w.h(0,b1),u)
r=C.eB(w.h(0,"celular"),C.eB(w.h(0,"whatsapp"),""))
x=y.j
q=x.b(w.h(0,b2))?J.bv(x.a(w.h(0,b2)),new C.cFk(),y.N).bF(0,new C.cFl()).a5(0,", "):C.eB(w.h(0,b2),"")
p=x.b(w.h(0,b3))?J.bv(x.a(w.h(0,b3)),new C.cFm(),y.N).bF(0,new C.cFn()).a5(0,", "):C.eB(w.h(0,b3),"")
o=C.ZD(J.w(a9.d,"funcoes"))
n=C.ZD(J.w(a9.d,"eventos"))
m=C.ZE(J.w(a9.d,"assinatura"))
if(x.b(J.w(a9.d,b4))){x=J.bv(x.a(J.w(a9.d,b4)),new C.cFo(),y.N).bF(0,new C.cFp())
l=B.B(x,x.$ti.i("G.E"))}else l=A.t
x=B.o(18)
t=B.a3(A.a1,1)
k=y.p
j=B.a([new C.X0(w,34,b0)],k)
if(s)j.push(D.OW)
i=B.a([B.c(C.aSn(w),b0,b0,b0,b0,b0,D.dqr,b0,b0,b0)],k)
if(a9.gavX())i.push(D.avC)
h=w.h(0,"premium")
g=J.f8(h)
if(g.q(h,!0)||g.q(h,1)||B.m(h).toLowerCase()==="true")i.push(D.Sq)
if(s)i.push(D.e9h)
if(a9.gWF())i.push(D.avD)
i=B.ck(A.aB,i,A.hf,b0,5,6)
h=B.c(C.eB(w.h(0,"email"),"Sem e-mail"),b0,b0,b0,b0,b0,A.fZ,b0,b0,b0)
x=B.p(b0,B.ck(A.aB,B.a([new B.aI(A.R,b0,A.Z,A.r,j,b0),new B.b8(D.aCw,B.u(B.a([i,A.eN,h,A.eN,B.c(s?"Agora em "+C.eB(w.h(0,b5),C.dmy(C.eB(w.h(0,b6),""))):"\xdaltimo sinal "+C.duD(w.h(0,b1),u),b0,b0,b0,b0,b0,A.hJ,b0,b0,b0)],k),A.n,b0,A.d,A.e,0,A.i),b0)],k),A.hf,b0,14,16),A.h,b0,b0,new B.q(A.v,b0,t,x,b0,b0,A.k),b0,b0,b0,b0,A.eI,b0,b0,1/0)
t=J.O(v)
j=a9.bkT(B.a([new B.aL("Tempo hoje",C.dvm(C.iD(t.h(v,"segundos_hoje"))),A.os),new B.aL("Entradas hoje",""+C.iD(t.h(v,"acessos_hoje")),A.Ct),new B.aL("Tempo em 30 dias",C.dvm(C.iD(t.h(v,"segundos_30d"))),A.je),new B.aL("Dias ativos em 30 dias",""+C.iD(t.h(v,"dias_ativos_30d")),A.Cn),new B.aL("Quest\xf5es respondidas",""+C.iD(t.h(v,"questoes_respondidas")),A.qv),new B.aL("Acertos em quest\xf5es",""+C.iD(t.h(v,"questoes_acertos")),A.dN),new B.aL("Flashcards revisados",""+C.iD(t.h(v,"flashcards_revisados")),A.qx),new B.aL("Sess\xf5es de estudo",""+C.iD(t.h(v,"sessoes_estudo")),A.cS),new B.aL("Favoritos",""+C.iD(t.h(v,"favoritos")),A.cg),new B.aL("Grifos",""+C.iD(t.h(v,"grifos")),A.on),new B.aL("Anota\xe7\xf5es",""+C.iD(t.h(v,"anotacoes")),A.Cu),new B.aL("Mapas favoritos",""+C.iD(t.h(v,"mapas_favoritos")),A.hx)],y.c))
i=a9.hW("E-mail",w.h(0,"email"))
h=a9.hW("Celular ou WhatsApp",r.length===0?b7:r)
g=a9.hW("Origem da conta",C.aSp(w.h(0,"provider")))
f=a9.hW("Cadastro",C.As(w.h(0,b8)))
e=a9.hW("\xdaltimo login",C.As(w.h(0,"ultimo_acesso_em")))
d=a9.hW("Momento escolhido",C.eB(w.h(0,"persona_label"),C.eB(w.h(0,b9),b7)))
a0=a9.hW("Categoria",C.eB(w.h(0,b9),b7))
a1=a9.hW("G\xeanero informado",C.eB(w.h(0,"genero"),b7))
a2=a9.hW("Faixa et\xe1ria",C.eB(w.h(0,"faixa_etaria"),b7))
a3=a9.hW("Dor principal",C.eB(w.h(0,"dor_label"),b7))
a4=a9.hW("\xc1reas de interesse",q.length===0?b7:q)
i=a9.a0s("Cadastro e triagem",B.a([i,h,g,f,e,d,a0,a1,a2,a3,a4,a9.hW("Interesses",p.length===0?b7:p),a9.hW("Triagem respondida em",C.As(w.h(0,"triagem_em")))],k))
h=a9.hW("Fun\xe7\xe3o atual",C.eB(w.h(0,b5),C.dmy(C.eB(w.h(0,b6),""))))
g=a9.hW("Primeiro acesso hoje",C.As(t.h(v,"primeiro_acesso_hoje")))
t=a9.hW("\xdaltimo acesso hoje",C.As(t.h(v,"ultimo_acesso_hoje")))
f=w.h(0,"premium")
e=J.f8(f)
d=a9.hW("Plano",e.q(f,!0)||e.q(f,1)||B.m(f).toLowerCase()==="true"||C.eB(w.h(0,c0),"").length!==0?C.eB(w.h(0,c0),C.eB(w.h(0,"plano"),"Premium")):"Gratuito")
a0=J.O(m)
a1=a9.hW("Situa\xe7\xe3o do plano",C.eB(w.h(0,"cliente_status"),C.eB(a0.h(m,"status"),C.eB(w.h(0,"plano_status"),"Sem assinatura"))))
a2=w.h(0,"cliente_inicio_em")
f=a2==null?a0.h(m,"inicio_em"):a2
f=a9.hW("In\xedcio do plano",C.As(f==null?w.h(0,"plano_inicio_em"):f))
if(A.b.k(C.eB(w.h(0,c0),"").toLowerCase(),"vital"))e="Sem renova\xe7\xe3o, vital\xedcio"
else{e=w.h(0,"cliente_renovacao_em")
if(e==null)e=w.h(0,c1)
e=C.As(e==null?a0.h(m,"fim_em"):e)}e=a9.hW("Renova\xe7\xe3o",e)
a2=w.h(0,c1)
t=B.a([h,g,t,d,a1,f,e,a9.hW("Fim do per\xedodo",C.As(a2==null?a0.h(m,"fim_em"):a2)),a9.hW("Origem do plano",C.eB(w.h(0,"cliente_origem"),C.eB(a0.h(m,"origem"),b7)))],k)
if(o.length!==0)t.push(a9.hW("Fun\xe7\xe3o mais acessada",C.eB(J.w(A.c.gP(o),c2),"Fun\xe7\xe3o")+", "+C.iD(J.w(A.c.gP(o),"acessos"))+" acessos"))
x=B.a([x,A.J,j,A.J,i,A.J,a9.a0s("Presen\xe7a e plano",t)],k)
if(o.length!==0){t=B.a([],k)
for(j=o.length,a5=0;a5<o.length;o.length===j||(0,B.J)(o),++a5){a6=o[a5]
i=J.O(a6)
h=i.h(a6,c2)
a7=A.b.u(B.m(h==null?"":h))
h=a7.length===0||a7==="null"?"Fun\xe7\xe3o":a7
g=C.iD(i.h(a6,"acessos"))
i=C.DY(i.h(a6,c3))==null?"":", \xfaltimo "+C.As(i.h(a6,c3))
t.push(a9.hW(h,""+g+" acessos"+i))}A.c.v(x,B.a([A.J,a9.a0s("Fun\xe7\xf5es mais usadas",t)],k))}if(n.length!==0){t=B.a([],k)
for(j=n.length,i=y.s,h=y.U,a5=0;a5<n.length;n.length===j||(0,B.J)(n),++a5){a8=n[a5]
g=J.O(a8)
f=g.h(a8,c2)
a7=A.b.u(B.m(f==null?"":f))
f=a7.length===0||a7==="null"?"Atividade":a7
e=C.As(g.h(a8,b8))
g=g.h(a8,"detalhe")
a7=A.b.u(B.m(g==null?"":g))
t.push(a9.hW(f,new B.S(B.a([e,a7.length===0||a7==="null"?"":a7],i),new C.cFq(),h).a5(0," \xb7 ")))}A.c.v(x,B.a([A.J,a9.a0s("Atividade recente",t)],k))}if(l.length!==0){t=B.o(16)
j=B.a3(A.au.j(0.55),1)
A.c.v(x,B.a([A.J,B.p(b0,B.c("Fontes ainda n\xe3o ativadas no servidor: "+A.c.a5(l,", ")+". Elas n\xe3o foram contadas como zero.",b0,b0,b0,b0,b0,D.Rn,b0,b0,b0),A.h,b0,b0,new B.q(A.v,b0,j,t,b0,b0,A.k),b0,b0,b0,b0,A.bC,b0,b0,1/0)],k))}x.push(A.aF)
x.push(a9.b4r())
return B.bw(!0,b0,B.a([B.aU(new B.b8(A.Tu,B.u(x,A.n,b0,A.d,A.e,0,A.i),b0),b0,b0,b0)],k),b0,b0,A.fG,b0,b0,A.C,!1)},
bkT(d){return B.dz(new C.cFr(d))},
a0s(d,e){var x=null,w=B.o(16),v=B.a3(A.a1,1),u=B.a([B.c(d,x,x,x,x,x,D.QJ,x,x,x),A.M],y.p)
A.c.v(u,e)
return B.p(x,B.u(u,A.n,x,A.d,A.e,0,A.i),A.h,x,x,new B.q(A.v,x,v,w,x,x,A.k),x,x,x,x,A.ae,x,x,1/0)},
hW(d,e){return new B.y(F.XF,B.dz(new C.cFs(d,C.eB(e,"N\xe3o informado"))),null)},
b4r(){var x,w=this,v=null,u=w.gavX()||w.gbgU(),t=B.o(16),s=B.a3(A.o.j(0.5),1),r=B.c(u?"Conta de administrador ou a sua pr\xf3pria conta n\xe3o pode ser banida nem exclu\xedda por aqui.":"Banir impede entrar com este e-mail e pode ser desfeito. Excluir \xe9 definitivo.",v,v,v,v,v,D.dqb,v,v,v),q=!u,p=!q||w.r?v:new C.cF9(w),o=B.af(w.gWF()?D.b7W:E.ZP,v,v,v,v,v)
p=B.eQ(o,D.e0p,B.c(w.gWF()?"Desbanir conta":"Banir conta",v,v,v,v,v,v,v,v,v),p,v)
o=B.c0(A.o,v,v,v,v,v,v,v,v,v,v,v,v,v)
q=!q||w.r?v:new C.cFa(w)
x=y.p
return B.p(v,B.u(B.a([D.dDQ,A.as,r,A.an,B.ck(A.aB,B.a([p,B.d4(w.r?A.apj:A.xL,D.dYj,D.dL5,q,o)],x),A.aL,v,10,10)],x),A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.q(A.v,v,s,t,v,v,A.k),v,v,v,v,A.ae,v,v,1/0)}}
C.ake.prototype={
p(){var x=this,w=x.ap$
if(w!=null)w.W(0,x.gcQ())
x.ap$=null
x.a7()},
be(){this.bO()
this.bN()
this.cR()}}
var z=a.updateTypes(["a4<e,@>(a_?)"])
C.dmz.prototype={
$1(d){return d.length===0?d:d[0].toUpperCase()+A.b.aM(d,1)},
$S:6}
C.dcX.prototype={
$2(d,e){return new B.aV(B.m(d),e,y.I)},
$S:254}
C.bKR.prototype={
$2(d,e){},
$S:92}
C.d9D.prototype={
$0(){return B.mD(this.a,null)},
$S:0}
C.cFb.prototype={
$0(){var x=this.a
x.f=!0
x.e=null},
$S:0}
C.cFc.prototype={
$0(){var x=this.a
x.d=this.b
x.f=!1},
$S:0}
C.cFd.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.cFg.prototype={
$1(d){var x=null,w=B.c(this.a,x,x,x,x,x,x,x,x,x),v=B.c(this.b,x,x,x,x,x,x,x,x,x),u=B.dk(A.mj,x,x,x,new C.cFe(d),x,x),t=this.c,s=B.c0(t==="unban"?A.aj:A.o,x,x,x,x,x,x,x,x,x,x,x,x,x)
switch(t){case"ban":t="Banir conta"
break
case"unban":t="Desbanir conta"
break
default:t="Excluir definitivamente"
break}return B.mI(B.a([u,B.cm(B.c(t,x,x,x,x,x,x,x,x,x),x,new C.cFf(d),s)],y.p),x,v,x,x,w)},
$S:54}
C.cFe.prototype={
$0(){B.ag(this.a,!1).aG(!1)
return null},
$S:0}
C.cFf.prototype={
$0(){B.ag(this.a,!1).aG(!0)
return null},
$S:0}
C.cFh.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cFi.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cFt.prototype={
$0(){this.a.h8()
return null},
$S:0}
C.cFj.prototype={
$0(){this.a.h8()
return null},
$S:0}
C.cFk.prototype={
$1(d){return A.b.u(B.m(d))},
$S:22}
C.cFl.prototype={
$1(d){return d.length!==0},
$S:2}
C.cFm.prototype={
$1(d){return A.b.u(B.m(d))},
$S:22}
C.cFn.prototype={
$1(d){return d.length!==0},
$S:2}
C.cFo.prototype={
$1(d){return A.b.u(B.m(d))},
$S:22}
C.cFp.prototype={
$1(d){return d.length!==0},
$S:2}
C.cFq.prototype={
$1(d){return d.length!==0},
$S:2}
C.cFr.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
if(o>=760)x=4
else x=o>=480?3:2
w=(o-(x-1)*10)/x
o=y.p
v=B.a([],o)
for(u=this.a,t=0;t<12;++t){s=u[t]
r=new B.am(16,16)
q=new B.an(A.a1,1,A.z,-1)
v.push(new B.a0(w,p,B.p(p,B.u(B.a([B.af(s.c,A.bT,p,p,p,21),A.fW,B.c(s.b,p,2,p,p,p,D.doB,p,p,p),A.ch,B.c(s.a,p,2,p,p,p,D.dtl,p,p,p)],o),A.n,p,A.d,A.e,0,A.i),A.h,p,A.Ty,new B.q(A.v,p,new B.be(q,q,q,q),new B.az(r,r,r,r),p,p,A.k),p,p,p,p,A.mR,p,p,p),p))}return B.ck(A.aB,v,A.aL,p,10,10)},
$S:115}
C.cFs.prototype={
$2(d,e){var x=this,w=null
if(e.b<520)return B.u(B.a([B.c(x.a,w,w,w,w,w,D.aqO,w,w,w),A.ch,B.jI(x.b,w,D.arX,w)],y.p),A.n,w,A.d,A.e,0,A.i)
return B.F(B.a([new B.a0(210,w,B.c(x.a,w,w,w,w,w,D.dAE,w,w,w),w),B.R(B.jI(x.b,w,D.arX,w),1)],y.p),A.n,w,A.d,A.e,0,w,w)},
$S:113}
C.cF9.prototype={
$0(){var x=this.a
x.AG(x.gWF()?"unban":"ban")
return null},
$S:0}
C.cFa.prototype={
$0(){this.a.AG("delete")
return null},
$S:0};(function aliases(){var x=C.ake.prototype
x.b0M=x.p})();(function installTearOffs(){var x=a._static_1
x(C,"ee2","ZE",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.js,[C.dmz,C.cFg,C.cFk,C.cFl,C.cFm,C.cFn,C.cFo,C.cFp,C.cFq])
w(B.m6,[C.dcX,C.bKR,C.cFr,C.cFs])
w(B.a9,[C.aeE,C.tj])
w(B.ab,[C.ake,C.aNY])
v(C.aJz,C.ake)
w(B.ai,[C.X0,C.An,C.OC])
w(B.kS,[C.d9D,C.cFb,C.cFc,C.cFd,C.cFe,C.cFf,C.cFh,C.cFi,C.cFt,C.cFj,C.cF9,C.cFa])
x(C.ake,B.e0)})()
B.lR(b.typeUniverse,JSON.parse('{"aeE":{"a9":[],"l":[]},"tj":{"a9":[],"l":[]},"aJz":{"ab":["aeE"]},"X0":{"ai":[],"l":[]},"An":{"ai":[],"l":[]},"OC":{"ai":[],"l":[]},"aNY":{"ab":["tj"]}}'))
var y=(function rtii(){var x=B.aq
return{k:x("aT"),c:x("I<+(e,e,aa)>"),s:x("I<e>"),p:x("I<l>"),j:x("K<@>"),I:x("aV<e,@>"),P:x("a4<e,@>"),f:x("a4<@,@>"),e:x("a2<e,e>"),w:x("jd"),N:x("e"),t:x("bh<X>"),O:x("L<e>"),U:x("S<e>"),q:x("rd"),y:x("D"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aCw=new B.aA(220,1/0,0,1/0)
D.as9=new B.n(!0,A.a4,null,null,null,null,18,A.W,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b7W=new B.aa(61846,"MaterialIcons",!1)
D.CF=new B.U(A.h8,null,A.a5,null,null,null)
D.bdn=new B.U(A.kw,42,A.bT,null,null,null)
D.a2N=x(["avatar_url","foto_url","photo_url","picture","avatar"],y.s)
D.Sj=new C.aeE(null)
D.OW=new B.d6(null,null,0,0,null,null,D.Sj,null)
D.aqO=new B.n(!0,A.a5,null,null,null,null,12,A.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.doB=new B.n(!0,A.a4,null,null,null,null,20,A.a8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.QJ=new B.n(!0,A.a4,null,null,null,null,16,A.a8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dqb=new B.n(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dqr=new B.n(!0,A.a4,null,null,null,null,22,A.a8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dtl=new B.n(!0,A.a5,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.arX=new B.n(!0,A.a4,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Rn=new B.n(!0,A.a4,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.asD=new B.n(!0,A.a4,null,null,null,null,17,A.a8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dAE=new B.n(!0,A.a5,null,null,null,null,12.5,A.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dDQ=new B.z("Gerenciar conta",null,D.QJ,null,null,null,null,null,null,null,null)
D.dL5=new B.z("Excluir conta",null,null,null,null,null,null,null,null,null,null)
D.dYj=new B.L("admin-usuario-excluir",y.O)
D.e0p=new B.L("admin-usuario-banir",y.O)
D.e9h=new C.An("ONLINE AGORA",A.bQ,null)
D.Sq=new C.An("PREMIUM",A.au,null)
D.avC=new C.An("ADMIN",A.o,null)
D.avD=new C.An("BANIDO",A.cx,null)})()};
(a=>{a["/PfipJLiP9GrrqAGp684LIbLhIU="]=a.current})($__dart_deferred_initializers__);