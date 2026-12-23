((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,E,C={
dnX(d,e){var x,w=C.E7(d)
if(w==null)return!1
x=e.ds(w).a
return x>=-6e7&&x<=3e8},
dp3(d){var x,w,v=A.b.u(d).toLowerCase()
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
w=A.c.gP(B.a4(v,x,"").split("/"))
if(w.length===0)return"In\xedcio"
return new B.a2(B.a(B.a4(w,"-"," ").split(" "),y.s),new C.dp4(),y.e).a4(0," ")},
dxU(d){var x,w,v,u,t=Math.max(0,A.m.ad(d))
if(t<60)return B.m(t)+" s"
x=A.m.ap(t,60)
if(x<60)return""+x+" min"
w=A.m.ap(x,60)
v=A.m.a1(x,60)
u=""+w
return v===0?u+"h":u+"h "+v+"min"},
a_e(d){if(y.P.b(d))return d
if(y.f.b(d))return J.m6(d,new C.dfc(),y.N,y.z)
return B.D(y.N,y.z)},
a_d(d){var x
if(!y.j.b(d))return A.bI
x=J.by(d,C.egO(),y.P)
x=B.B(x,x.$ti.i("aq.E"))
x.$flags=1
return x},
iF(d){var x
if(typeof d=="number")return A.l.ad(d)
x=B.bn(B.m(d==null?"":d),null)
return x==null?0:x},
eB(d,e){var x=A.b.u(B.m(d==null?"":d))
return x.length===0||x==="null"?e:x},
E7(d){var x
if(y.k.b(d))return d.iM()
x=B.f3(B.m(d==null?"":d))
return x==null?null:x.iM()},
AA(d){var x=C.E7(d)
if(x==null)return"Sem registro"
return A.b.aS(A.m.n(x.ges()),2,"0")+"/"+A.b.aS(A.m.n(x.ge7()),2,"0")+"/"+x.gdY()+" \xe0s "+A.b.aS(A.m.n(x.gSt()),2,"0")+":"+A.b.aS(A.m.n(x.gT0()),2,"0")},
dx8(d,e){var x,w,v=C.E7(d)
if(v==null)return"sem sinal"
x=e.ds(v).a
if(A.m.ap(x,1e6)<45)return"agora"
w=A.m.ap(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=A.m.ap(x,36e8)
if(w<24)return"h\xe1 "+w+"h"
return"h\xe1 "+A.m.ap(x,864e8)+" d"},
aTh(d){var x,w=J.O(d),v=C.eB(w.h(d,"nome"),"")
if(v.length!==0)return v
x=C.eB(w.h(d,"email"),"")
return A.b.k(x,"@")?A.c.gP(x.split("@")):"Sem nome"},
edN(d){var x=A.b.ek(A.b.u(d),B.Q("\\s+",!0,!1,!1,!1))
if(x.length===0||A.c.gP(x).length===0)return"?"
if(x.length===1)return A.c.gP(x)[0].toUpperCase()
return(A.c.gP(x)[0]+A.c.gan(x)[0]).toUpperCase()},
aTj(d){var x
switch(C.eB(d,"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
dfl(d){var x=B.m(d)
if(A.b.k(x,"PGRST202")||A.b.k(x,"404")||A.b.k(x,"Could not find the function"))return"A tabela de presen\xe7a e as fun\xe7\xf5es do Cadastro ainda n\xe3o foram ativadas no servidor. A migration 024 precisa rodar no banco do Estudos."
if(A.b.k(x,"admin_required")||A.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(A.b.k(x,"Failed host lookup")||A.b.k(x,"SocketException")||A.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os cadastros agora."},
Qk(d,e){var x=0,w=B.k(y.P),v,u,t
var $async$Qk=B.f(function(f,g){if(f===1)return B.h(g,w)
for(;;)switch(x){case 0:u=$.be().b
u===$&&B.d()
t=C
x=3
return B.b(u.nr(d,e,y.z).aT(0,A.eY),$async$Qk)
case 3:v=t.a_e(g)
x=1
break
case 1:return B.i(v,w)}})
return B.j($async$Qk,w)},
dKI(d,e,f,g){var x=null,w=y.p
w=B.a([B.aL(!1,A.B,!0,x,B.ar(!1,x,!0,A.vD,A.au,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dbT(d),x,x,x,x,x,x,x),A.h,A.aH,0,x,x,A.au,x,x,A.N),A.T,B.R(B.u(B.a([B.c(g,x,1,A.u,x,x,D.atj,x,x,x),B.c(f,x,1,A.u,x,x,A.bq,x,x,x)],w),A.n,x,A.aj,A.e,0,A.i),1)],w)
A.c.v(w,e)
return B.p(x,new B.a0(x,68,B.F(w,A.j,x,A.d,A.e,0,x,x),x),A.h,x,x,A.lu,x,x,x,x,A.ce,x,x,x)},
dp4:function dp4(){},
dfc:function dfc(){},
afe:function afe(d){this.a=d},
aKo:function aKo(d,e){var _=this
_.d=$
_.c9$=d
_.ao$=e
_.c=_.a=null},
Xu:function Xu(d,e,f){this.c=d
this.d=e
this.a=f},
bMc:function bMc(){},
Av:function Av(d,e,f){this.c=d
this.d=e
this.a=f},
P1:function P1(d,e,f){this.c=d
this.d=e
this.a=f},
dbT:function dbT(d){this.a=d},
tt:function tt(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aOR:function aOR(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=!1
_.c=_.a=null},
cHf:function cHf(d){this.a=d},
cHg:function cHg(d,e){this.a=d
this.b=e},
cHh:function cHh(d,e){this.a=d
this.b=e},
cHk:function cHk(d,e,f){this.a=d
this.b=e
this.c=f},
cHi:function cHi(d){this.a=d},
cHj:function cHj(d){this.a=d},
cHl:function cHl(d){this.a=d},
cHm:function cHm(d){this.a=d},
cHx:function cHx(d){this.a=d},
cHn:function cHn(d){this.a=d},
cHo:function cHo(){},
cHp:function cHp(){},
cHq:function cHq(){},
cHr:function cHr(){},
cHs:function cHs(){},
cHt:function cHt(){},
cHu:function cHu(){},
cHv:function cHv(d){this.a=d},
cHw:function cHw(d,e){this.a=d
this.b=e},
cHd:function cHd(d){this.a=d},
cHe:function cHe(d){this.a=d},
akP:function akP(){}},D,F
J=c[1]
B=c[0]
A=c[2]
E=c[62]
C=a.updateHolder(c[27],C)
D=c[33]
F=c[40]
C.afe.prototype={
M(){return new C.aKo(null,null)}}
C.aKo.prototype={
a0(){var x,w=this
w.a5()
x=B.ce(null,A.iB,null,1,null,w)
x.w6(0,!0)
w.d!==$&&B.bQ()
w.d=x},
p(){var x=this.d
x===$&&B.d()
x.p()
this.b15()},
B(d){var x,w,v=null,u=B.a6(d,A.aV,y.w).w
this.a.toString
x=B.p(v,v,A.h,v,v,new B.q(A.bS,v,v,v,v,v,A.ac),v,10,v,v,v,v,v,10)
if(u.ax)return x
u=y.t
w=this.d
w===$&&B.d()
return new B.e6(new B.b3(w,new B.bj(0.45,1,u),u.i("b3<bq.T>")),!1,x,v)}}
C.Xu.prototype={
B(d){var x,w,v,u,t,s,r=null,q=this.c,p=J.O(q),o=0
for(;;){if(!(o<5)){x=""
break}w=p.h(q,D.a3G[o])
v=A.b.u(B.m(w==null?"":w))
u=v.length===0||v==="null"?"":v
if(A.b.S(u,"http")){x=u
break}++o}t=C.aTh(q)
q=B.m(p.h(q,"id"))
p=this.d
w=x.length===0
s=w?r:new B.op(x,1,r,A.c9)
w=w?r:new C.bMc()
return B.Ke(A.aH,B.c(C.edN(t),r,r,r,r,r,B.a5(r,r,A.a5,r,r,r,r,r,r,r,r,p*0.72,r,r,A.J,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),s,new B.K("admin-cadastro-avatar-"+q,y.O),w,p)}}
C.Av.prototype={
B(d){var x=null,w=this.d,v=w.j(0.16),u=B.o(999),t=B.a3(w.j(0.55),1)
return B.p(x,B.c(this.c,x,x,x,x,x,B.a5(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.J,x,x,!0,x,0.4,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.q(v,x,t,u,x,x,A.k),x,x,x,x,A.L8,x,x,x)}}
C.P1.prototype={
B(d){var x=null,w=this.c
return B.aT(B.dy(B.u(B.a([D.bhf,A.ak,B.c(C.dfl(w),x,x,x,x,x,D.Sb,A.I,x,x),A.a0,B.c(B.m(w),x,3,A.u,x,x,A.fb,A.I,x,x),A.K,B.cW(A.iL,x,A.cX,this.d,x)],y.p),A.j,x,A.d,A.H,0,A.i),x,A.D,x,A.cl,x,x,!1,A.C),x,x,x)}}
C.tt.prototype={
M(){return new C.aOR(A.bX)}}
C.aOR.prototype={
gPe(){var x=B.c8(this.a.c,y.N,y.z)
x.v(0,C.a_e(J.w(this.d,"usuario")))
return x},
a0(){this.a5()
this.h9()},
h9(){var x=0,w=B.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$h9=B.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.c!=null)s.l(new C.cHf(s))
u=4
x=7
return B.b(C.Qk("admin_dossie_usuario_estudos",B.Z(["p_user_id",C.eB(J.w(s.a.c,"id"),"")],y.N,y.z)),$async$h9)
case 7:o=e
r=o
if(s.c==null){x=1
break}s.l(new C.cHg(s,r))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=B.W(m)
p=B.al(m)
if(s.c==null){x=1
break}s.l(new C.cHh(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$h9,w)},
gaw9(){var x=this.gPe().h(0,"admin"),w=J.f9(x)
return w.q(x,!0)||w.q(x,1)||B.m(x).toLowerCase()==="true"||B.vI(C.eB(this.gPe().h(0,"email"),""))},
gbhl(){var x,w,v,u,t
try{v=$.be().b
v===$&&B.d()
v=v.gaO().e.a
v=v==null?null:v.r
v=v==null?null:v.a
u=C.eB(J.w(this.a.c,"id"),"")
return v===u}catch(t){x=B.W(t)
w=B.al(t)
return!1}},
gWJ(){var x=C.E7(this.gPe().h(0,"banido_ate"))
return x!=null&&x.jl(new B.aU(Date.now(),0,!1))},
AK(d){return this.bdR(d)},
bdR(a0){var x=0,w=B.k(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$AK=B.f(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:g=r.gPe()
f=C.aTh(g)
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
return B.b(B.lo(null,null,!0,null,new C.cHk(l,k,a0),j,null,!0,y.y),$async$AK)
case 3:if(a2!==!0||r.c==null){x=1
break}r.l(new C.cHl(r))
u=5
x=8
return B.b(C.Qk("admin_gerenciar_usuario_estudos",B.Z(["p_user_id",C.eB(J.w(r.a.c,"id"),""),"p_acao",a0],y.N,y.z)),$async$AK)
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
r.c.X(y.q).f.ar(B.bW(null,null,null,null,null,A.r,null,B.c(o,null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
x=a0==="delete"?9:11
break
case 9:p=r.c
p.toString
B.ag(p,!1).aH(!0)
x=10
break
case 11:x=12
return B.b(r.h9(),$async$AK)
case 12:case 10:s.push(7)
x=6
break
case 5:u=4
d=t.pop()
n=B.W(d)
m=B.al(d)
p=r.c
if(p==null){s=[1]
x=6
break}p.X(y.q).f.ar(B.bW(null,null,null,null,null,A.r,null,B.c("N\xe3o foi poss\xedvel concluir. "+C.dfl(n),null,null,null,null,null,null,null,null,null),null,A.a3,null,null,null,null,null,null,null,null,null,null))
s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.l(new C.cHm(r))
x=s.pop()
break
case 7:case 1:return B.i(v,w)
case 2:return B.h(t.at(-1),w)}})
return B.j($async$AK,w)},
B(d){var x=null,w=y.p
return B.bM(x,A.Q,B.cc(!1,B.u(B.a([C.dKI(d,B.a([B.aQ(x,x,x,x,D.D3,x,x,new C.cHx(this),x,x,x,"Atualizar dossi\xea",x)],w),"Cadastro, presen\xe7a e m\xe9tricas","Usu\xe1rio"),B.R(this.a9C(),1)],w),A.j,x,A.d,A.e,0,A.i),A.U,!0),x,x,x,x)},
a9C(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="ultimo_sinal_em",b2="areas_interesse",b3="interesses",b4="fontes_indisponiveis",b5="funcao_atual",b6="rota_atual",b7="N\xe3o informado",b8="criado_em",b9="categoria",c0="cliente_plano",c1="cliente_fim_em",c2="rotulo",c3="ultimo_em"
if(a9.f&&J.bK(a9.d))return A.fM
if(a9.e!=null&&J.bK(a9.d)){x=a9.e
x.toString
return new C.P1(x,new C.cHn(a9),b0)}w=a9.gPe()
v=C.a_e(J.w(a9.d,"metricas"))
u=new B.aU(Date.now(),0,!1)
x=w.h(0,"online_agora")
t=J.f9(x)
s=t.q(x,!0)||t.q(x,1)||B.m(x).toLowerCase()==="true"||C.dnX(w.h(0,b1),u)
r=C.eB(w.h(0,"celular"),C.eB(w.h(0,"whatsapp"),""))
x=y.j
q=x.b(w.h(0,b2))?J.by(x.a(w.h(0,b2)),new C.cHo(),y.N).bH(0,new C.cHp()).a4(0,", "):C.eB(w.h(0,b2),"")
p=x.b(w.h(0,b3))?J.by(x.a(w.h(0,b3)),new C.cHq(),y.N).bH(0,new C.cHr()).a4(0,", "):C.eB(w.h(0,b3),"")
o=C.a_d(J.w(a9.d,"funcoes"))
n=C.a_d(J.w(a9.d,"eventos"))
m=C.a_e(J.w(a9.d,"assinatura"))
if(x.b(J.w(a9.d,b4))){x=J.by(x.a(J.w(a9.d,b4)),new C.cHs(),y.N).bH(0,new C.cHt())
l=B.B(x,x.$ti.i("G.E"))}else l=A.t
x=B.o(18)
t=B.a3(A.a2,1)
k=y.p
j=B.a([new C.Xu(w,34,b0)],k)
if(s)j.push(D.PE)
i=B.a([B.c(C.aTh(w),b0,b0,b0,b0,b0,D.dwi,b0,b0,b0)],k)
if(a9.gaw9())i.push(D.awM)
h=w.h(0,"premium")
g=J.f9(h)
if(g.q(h,!0)||g.q(h,1)||B.m(h).toLowerCase()==="true")i.push(D.Te)
if(s)i.push(D.efV)
if(a9.gWJ())i.push(D.awN)
i=B.cm(A.aB,i,A.hW,b0,5,6)
h=B.c(C.eB(w.h(0,"email"),"Sem e-mail"),b0,b0,b0,b0,b0,A.h3,b0,b0,b0)
x=B.p(b0,B.cm(A.aB,B.a([new B.aH(A.R,b0,A.Z,A.r,j,b0),new B.b8(D.aEr,B.u(B.a([i,A.eR,h,A.eR,B.c(s?"Agora em "+C.eB(w.h(0,b5),C.dp3(C.eB(w.h(0,b6),""))):"\xdaltimo sinal "+C.dx8(w.h(0,b1),u),b0,b0,b0,b0,b0,A.hU,b0,b0,b0)],k),A.n,b0,A.d,A.e,0,A.i),b0)],k),A.hW,b0,14,16),A.h,b0,b0,new B.q(A.v,b0,t,x,b0,b0,A.k),b0,b0,b0,b0,A.e1,b0,b0,1/0)
t=J.O(v)
j=a9.blk(B.a([new B.aJ("Tempo hoje",C.dxU(C.iF(t.h(v,"segundos_hoje"))),A.oG),new B.aJ("Entradas hoje",""+C.iF(t.h(v,"acessos_hoje")),A.CT),new B.aJ("Tempo em 30 dias",C.dxU(C.iF(t.h(v,"segundos_30d"))),A.jq),new B.aJ("Dias ativos em 30 dias",""+C.iF(t.h(v,"dias_ativos_30d")),A.CN),new B.aJ("Quest\xf5es respondidas",""+C.iF(t.h(v,"questoes_respondidas")),A.qM),new B.aJ("Acertos em quest\xf5es",""+C.iF(t.h(v,"questoes_acertos")),A.dQ),new B.aJ("Flashcards revisados",""+C.iF(t.h(v,"flashcards_revisados")),A.qN),new B.aJ("Sess\xf5es de estudo",""+C.iF(t.h(v,"sessoes_estudo")),A.cR),new B.aJ("Favoritos",""+C.iF(t.h(v,"favoritos")),A.cg),new B.aJ("Grifos",""+C.iF(t.h(v,"grifos")),A.oA),new B.aJ("Anota\xe7\xf5es",""+C.iF(t.h(v,"anotacoes")),A.CU),new B.aJ("Mapas favoritos",""+C.iF(t.h(v,"mapas_favoritos")),A.hJ)],y.c))
i=a9.hZ("E-mail",w.h(0,"email"))
h=a9.hZ("Celular ou WhatsApp",r.length===0?b7:r)
g=a9.hZ("Origem da conta",C.aTj(w.h(0,"provider")))
f=a9.hZ("Cadastro",C.AA(w.h(0,b8)))
e=a9.hZ("\xdaltimo login",C.AA(w.h(0,"ultimo_acesso_em")))
d=a9.hZ("Momento escolhido",C.eB(w.h(0,"persona_label"),C.eB(w.h(0,b9),b7)))
a0=a9.hZ("Categoria",C.eB(w.h(0,b9),b7))
a1=a9.hZ("G\xeanero informado",C.eB(w.h(0,"genero"),b7))
a2=a9.hZ("Faixa et\xe1ria",C.eB(w.h(0,"faixa_etaria"),b7))
a3=a9.hZ("Dor principal",C.eB(w.h(0,"dor_label"),b7))
a4=a9.hZ("\xc1reas de interesse",q.length===0?b7:q)
i=a9.a0z("Cadastro e triagem",B.a([i,h,g,f,e,d,a0,a1,a2,a3,a4,a9.hZ("Interesses",p.length===0?b7:p),a9.hZ("Triagem respondida em",C.AA(w.h(0,"triagem_em")))],k))
h=a9.hZ("Fun\xe7\xe3o atual",C.eB(w.h(0,b5),C.dp3(C.eB(w.h(0,b6),""))))
g=a9.hZ("Primeiro acesso hoje",C.AA(t.h(v,"primeiro_acesso_hoje")))
t=a9.hZ("\xdaltimo acesso hoje",C.AA(t.h(v,"ultimo_acesso_hoje")))
f=w.h(0,"premium")
e=J.f9(f)
d=a9.hZ("Plano",e.q(f,!0)||e.q(f,1)||B.m(f).toLowerCase()==="true"||C.eB(w.h(0,c0),"").length!==0?C.eB(w.h(0,c0),C.eB(w.h(0,"plano"),"Premium")):"Gratuito")
a0=J.O(m)
a1=a9.hZ("Situa\xe7\xe3o do plano",C.eB(w.h(0,"cliente_status"),C.eB(a0.h(m,"status"),C.eB(w.h(0,"plano_status"),"Sem assinatura"))))
a2=w.h(0,"cliente_inicio_em")
f=a2==null?a0.h(m,"inicio_em"):a2
f=a9.hZ("In\xedcio do plano",C.AA(f==null?w.h(0,"plano_inicio_em"):f))
if(A.b.k(C.eB(w.h(0,c0),"").toLowerCase(),"vital"))e="Sem renova\xe7\xe3o, vital\xedcio"
else{e=w.h(0,"cliente_renovacao_em")
if(e==null)e=w.h(0,c1)
e=C.AA(e==null?a0.h(m,"fim_em"):e)}e=a9.hZ("Renova\xe7\xe3o",e)
a2=w.h(0,c1)
t=B.a([h,g,t,d,a1,f,e,a9.hZ("Fim do per\xedodo",C.AA(a2==null?a0.h(m,"fim_em"):a2)),a9.hZ("Origem do plano",C.eB(w.h(0,"cliente_origem"),C.eB(a0.h(m,"origem"),b7)))],k)
if(o.length!==0)t.push(a9.hZ("Fun\xe7\xe3o mais acessada",C.eB(J.w(A.c.gP(o),c2),"Fun\xe7\xe3o")+", "+C.iF(J.w(A.c.gP(o),"acessos"))+" acessos"))
x=B.a([x,A.K,j,A.K,i,A.K,a9.a0z("Presen\xe7a e plano",t)],k)
if(o.length!==0){t=B.a([],k)
for(j=o.length,a5=0;a5<o.length;o.length===j||(0,B.J)(o),++a5){a6=o[a5]
i=J.O(a6)
h=i.h(a6,c2)
a7=A.b.u(B.m(h==null?"":h))
h=a7.length===0||a7==="null"?"Fun\xe7\xe3o":a7
g=C.iF(i.h(a6,"acessos"))
i=C.E7(i.h(a6,c3))==null?"":", \xfaltimo "+C.AA(i.h(a6,c3))
t.push(a9.hZ(h,""+g+" acessos"+i))}A.c.v(x,B.a([A.K,a9.a0z("Fun\xe7\xf5es mais usadas",t)],k))}if(n.length!==0){t=B.a([],k)
for(j=n.length,i=y.s,h=y.U,a5=0;a5<n.length;n.length===j||(0,B.J)(n),++a5){a8=n[a5]
g=J.O(a8)
f=g.h(a8,c2)
a7=A.b.u(B.m(f==null?"":f))
f=a7.length===0||a7==="null"?"Atividade":a7
e=C.AA(g.h(a8,b8))
g=g.h(a8,"detalhe")
a7=A.b.u(B.m(g==null?"":g))
t.push(a9.hZ(f,new B.S(B.a([e,a7.length===0||a7==="null"?"":a7],i),new C.cHu(),h).a4(0," \xb7 ")))}A.c.v(x,B.a([A.K,a9.a0z("Atividade recente",t)],k))}if(l.length!==0){t=B.o(16)
j=B.a3(A.ao.j(0.55),1)
A.c.v(x,B.a([A.K,B.p(b0,B.c("Fontes ainda n\xe3o ativadas no servidor: "+A.c.a4(l,", ")+". Elas n\xe3o foram contadas como zero.",b0,b0,b0,b0,b0,D.Sb,b0,b0,b0),A.h,b0,b0,new B.q(A.v,b0,j,t,b0,b0,A.k),b0,b0,b0,b0,A.bu,b0,b0,1/0)],k))}x.push(A.aG)
x.push(a9.b4M())
return B.bw(!0,b0,B.a([B.aT(new B.b8(A.Uh,B.u(x,A.n,b0,A.d,A.e,0,A.i),b0),b0,b0,b0)],k),b0,b0,A.fR,b0,b0,A.C,!1)},
blk(d){return B.dB(new C.cHv(d))},
a0z(d,e){var x=null,w=B.o(16),v=B.a3(A.a2,1),u=B.a([B.c(d,x,x,x,x,x,D.Ru,x,x,x),A.M],y.p)
A.c.v(u,e)
return B.p(x,B.u(u,A.n,x,A.d,A.e,0,A.i),A.h,x,x,new B.q(A.v,x,v,w,x,x,A.k),x,x,x,x,A.ae,x,x,1/0)},
hZ(d,e){return new B.y(E.Yv,B.dB(new C.cHw(d,C.eB(e,"N\xe3o informado"))),null)},
b4M(){var x,w=this,v=null,u=w.gaw9()||w.gbhl(),t=B.o(16),s=B.a3(A.o.j(0.5),1),r=B.c(u?"Conta de administrador ou a sua pr\xf3pria conta n\xe3o pode ser banida nem exclu\xedda por aqui.":"Banir impede entrar com este e-mail e pode ser desfeito. Excluir \xe9 definitivo.",v,v,v,v,v,D.dw2,v,v,v),q=!u,p=!q||w.r?v:new C.cHd(w),o=B.ae(w.gWJ()?D.bbO:F.a_F,v,v,v,v,v)
p=B.eN(o,D.e6X,B.c(w.gWJ()?"Desbanir conta":"Banir conta",v,v,v,v,v,v,v,v,v),p,v)
o=B.bR(A.o,v,v,v,v,v,v,v,v,v,v,v,v,v)
q=!q||w.r?v:new C.cHe(w)
x=y.p
return B.p(v,B.u(B.a([D.dJT,A.ap,r,A.ak,B.cm(A.aB,B.a([p,B.cW(w.r?A.aqn:A.yd,D.e3C,D.dRc,q,o)],x),A.aK,v,10,10)],x),A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.q(A.v,v,s,t,v,v,A.k),v,v,v,v,A.ae,v,v,1/0)}}
C.akP.prototype={
p(){var x=this,w=x.ao$
if(w!=null)w.W(0,x.gcI())
x.ao$=null
x.a6()},
be(){this.bQ()
this.bO()
this.cJ()}}
var z=a.updateTypes(["a8<e,@>(a_?)"])
C.dp4.prototype={
$1(d){return d.length===0?d:d[0].toUpperCase()+A.b.aM(d,1)},
$S:6}
C.dfc.prototype={
$2(d,e){return new B.aX(B.m(d),e,y.I)},
$S:273}
C.bMc.prototype={
$2(d,e){},
$S:90}
C.dbT.prototype={
$0(){return B.mG(this.a,null)},
$S:0}
C.cHf.prototype={
$0(){var x=this.a
x.f=!0
x.e=null},
$S:0}
C.cHg.prototype={
$0(){var x=this.a
x.d=this.b
x.f=!1},
$S:0}
C.cHh.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.cHk.prototype={
$1(d){var x=null,w=B.c(this.a,x,x,x,x,x,x,x,x,x),v=B.c(this.b,x,x,x,x,x,x,x,x,x),u=B.dl(A.mv,x,x,x,new C.cHi(d),x,x),t=this.c,s=B.bR(t==="unban"?A.an:A.o,x,x,x,x,x,x,x,x,x,x,x,x,x)
switch(t){case"ban":t="Banir conta"
break
case"unban":t="Desbanir conta"
break
default:t="Excluir definitivamente"
break}return B.mL(B.a([u,B.cj(B.c(t,x,x,x,x,x,x,x,x,x),x,new C.cHj(d),s)],y.p),x,v,x,x,w)},
$S:55}
C.cHi.prototype={
$0(){B.ag(this.a,!1).aH(!1)
return null},
$S:0}
C.cHj.prototype={
$0(){B.ag(this.a,!1).aH(!0)
return null},
$S:0}
C.cHl.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cHm.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cHx.prototype={
$0(){this.a.h9()
return null},
$S:0}
C.cHn.prototype={
$0(){this.a.h9()
return null},
$S:0}
C.cHo.prototype={
$1(d){return A.b.u(B.m(d))},
$S:23}
C.cHp.prototype={
$1(d){return d.length!==0},
$S:2}
C.cHq.prototype={
$1(d){return A.b.u(B.m(d))},
$S:23}
C.cHr.prototype={
$1(d){return d.length!==0},
$S:2}
C.cHs.prototype={
$1(d){return A.b.u(B.m(d))},
$S:23}
C.cHt.prototype={
$1(d){return d.length!==0},
$S:2}
C.cHu.prototype={
$1(d){return d.length!==0},
$S:2}
C.cHv.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
if(o>=760)x=4
else x=o>=480?3:2
w=(o-(x-1)*10)/x
o=y.p
v=B.a([],o)
for(u=this.a,t=0;t<12;++t){s=u[t]
r=new B.ak(16,16)
q=new B.an(A.a2,1,A.z,-1)
v.push(new B.a0(w,p,B.p(p,B.u(B.a([B.ae(s.c,A.bV,p,p,p,21),A.hl,B.c(s.b,p,2,p,p,p,D.dup,p,p,p),A.cm,B.c(s.a,p,2,p,p,p,D.dzg,p,p,p)],o),A.n,p,A.d,A.e,0,A.i),A.h,p,A.Ul,new B.q(A.v,p,new B.bd(q,q,q,q),new B.ax(r,r,r,r),p,p,A.k),p,p,p,p,A.n1,p,p,p),p))}return B.cm(A.aB,v,A.aK,p,10,10)},
$S:120}
C.cHw.prototype={
$2(d,e){var x=this,w=null
if(e.b<520)return B.u(B.a([B.c(x.a,w,w,w,w,w,D.arY,w,w,w),A.cm,B.jN(x.b,w,D.at7,w)],y.p),A.n,w,A.d,A.e,0,A.i)
return B.F(B.a([new B.a0(210,w,B.c(x.a,w,w,w,w,w,D.dGE,w,w,w),w),B.R(B.jN(x.b,w,D.at7,w),1)],y.p),A.n,w,A.d,A.e,0,w,w)},
$S:111}
C.cHd.prototype={
$0(){var x=this.a
x.AK(x.gWJ()?"unban":"ban")
return null},
$S:0}
C.cHe.prototype={
$0(){this.a.AK("delete")
return null},
$S:0};(function aliases(){var x=C.akP.prototype
x.b15=x.p})();(function installTearOffs(){var x=a._static_1
x(C,"egO","a_e",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.iY,[C.dp4,C.cHk,C.cHo,C.cHp,C.cHq,C.cHr,C.cHs,C.cHt,C.cHu])
w(B.lA,[C.dfc,C.bMc,C.cHv,C.cHw])
w(B.a9,[C.afe,C.tt])
w(B.ab,[C.akP,C.aOR])
v(C.aKo,C.akP)
w(B.ah,[C.Xu,C.Av,C.P1])
w(B.jF,[C.dbT,C.cHf,C.cHg,C.cHh,C.cHi,C.cHj,C.cHl,C.cHm,C.cHx,C.cHn,C.cHd,C.cHe])
x(C.akP,B.dY)})()
B.k4(b.typeUniverse,JSON.parse('{"afe":{"a9":[],"l":[]},"tt":{"a9":[],"l":[]},"aKo":{"ab":["afe"]},"Xu":{"ah":[],"l":[]},"Av":{"ah":[],"l":[]},"P1":{"ah":[],"l":[]},"aOR":{"ab":["tt"]}}'))
var y=(function rtii(){var x=B.ao
return{k:x("aU"),c:x("H<+(e,e,aa)>"),s:x("H<e>"),p:x("H<l>"),j:x("L<@>"),I:x("aX<e,@>"),P:x("a8<e,@>"),f:x("a8<@,@>"),e:x("a2<e,e>"),w:x("j2"),N:x("e"),t:x("bj<V>"),O:x("K<e>"),U:x("S<e>"),q:x("q9"),y:x("C"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aEr=new B.aA(220,1/0,0,1/0)
D.atj=new B.n(!0,A.a5,null,null,null,null,18,A.Y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.bbO=new B.aa(61846,"MaterialIcons",!1)
D.D3=new B.U(A.he,null,A.a6,null,null,null)
D.bhf=new B.U(A.kK,42,A.bV,null,null,null)
D.a3G=x(["avatar_url","foto_url","photo_url","picture","avatar"],y.s)
D.T7=new C.afe(null)
D.PE=new B.d9(null,null,0,0,null,null,D.T7,null)
D.arY=new B.n(!0,A.a6,null,null,null,null,12,A.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dup=new B.n(!0,A.a5,null,null,null,null,20,A.a1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Ru=new B.n(!0,A.a5,null,null,null,null,16,A.a1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dw2=new B.n(!0,A.a6,null,null,null,null,null,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dwi=new B.n(!0,A.a5,null,null,null,null,22,A.a1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dzg=new B.n(!0,A.a6,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.at7=new B.n(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Sb=new B.n(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.atO=new B.n(!0,A.a5,null,null,null,null,17,A.a1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dGE=new B.n(!0,A.a6,null,null,null,null,12.5,A.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dJT=new B.z("Gerenciar conta",null,D.Ru,null,null,null,null,null,null,null,null)
D.dRc=new B.z("Excluir conta",null,null,null,null,null,null,null,null,null,null)
D.e3C=new B.K("admin-usuario-excluir",y.O)
D.e6X=new B.K("admin-usuario-banir",y.O)
D.efV=new C.Av("ONLINE AGORA",A.bS,null)
D.Te=new C.Av("PREMIUM",A.ao,null)
D.awM=new C.Av("ADMIN",A.o,null)
D.awN=new C.Av("BANIDO",A.cv,null)})()};
(a=>{a["a6nr7uq/VU3heGgkTkx2MUoDLfw="]=a.current})($__dart_deferred_initializers__);