((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,K,L,M,N,O,P,Q,E,F,R,S,T,G,C={
e_v(d,e){var x,w=C.Hn(d)
if(w==null)return!1
x=e.cR(w).a
return x>=-6e7&&x<=3e8},
e0P(d){var x,w,v=A.b.q(d).toLowerCase()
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
x=B.U("^/+",!0,!1,!1,!1)
w=A.c.gN(B.a5(v,x,"").split("/"))
if(w.length===0)return"In\xedcio"
return new B.ab(B.a(B.a5(w,"-"," ").split(" "),y.s),new C.e0Q(),y.e).a5(0," ")},
eao(d){var x,w,v,u,t=Math.max(0,A.m.a6(d))
if(t<60)return B.n(t)+" s"
x=A.m.ai(t,60)
if(x<60)return""+x+" min"
w=A.m.ai(x,60)
v=A.m.a2(x,60)
u=""+w
return v===0?u+"h":u+"h "+v+"min"},
a4w(d){if(y.P.b(d))return d
if(y.f.b(d))return J.mD(d,new C.dQe(),y.N,y.z)
return B.K(y.N,y.z)},
a4v(d){var x
if(!y.j.b(d))return A5.bi
x=J.bI(d,C.eZu(),y.P)
x=B.I(x,x.$ti.i("at.E"))
x.$flags=1
return x},
iC(d){var x
if(typeof d=="number")return A.k.a6(d)
x=B.bb(B.n(d==null?"":d),null)
return x==null?0:x},
ff(d,e){var x=A.b.q(B.n(d==null?"":d))
return x.length===0||x==="null"?e:x},
Hn(d){var x
if(y.k.b(d))return d.hS()
x=B.ej(B.n(d==null?"":d))
return x==null?null:x.hS()},
D8(d){var x=C.Hn(d)
if(x==null)return"Sem registro"
return A.b.aP(A.m.p(x.geC()),2,"0")+"/"+A.b.aP(A.m.p(x.gei()),2,"0")+"/"+x.ge8()+" \xe0s "+A.b.aP(A.m.p(x.gW2()),2,"0")+":"+A.b.aP(A.m.p(x.gWA()),2,"0")},
e9r(d,e){var x,w,v=C.Hn(d)
if(v==null)return"sem sinal"
x=e.cR(v).a
if(A.m.ai(x,1e6)<45)return"agora"
w=A.m.ai(x,6e7)
if(w<60)return"h\xe1 "+w+" min"
w=A.m.ai(x,36e8)
if(w<24)return"h\xe1 "+w+"h"
return"h\xe1 "+A.m.ai(x,864e8)+" d"},
b5k(d){var x,w=J.S(d),v=C.ff(w.h(d,"nome"),"")
if(v.length!==0)return v
x=C.ff(w.h(d,"email"),"")
return A.b.k(x,"@")?A.c.gN(x.split("@")):"Sem nome"},
eWc(d){var x=A.b.dv(A.b.q(d),B.U("\\s+",!0,!1,!1,!1))
if(x.length===0||A.c.gN(x).length===0)return"?"
if(x.length===1)return A.c.gN(x)[0].toUpperCase()
return(A.c.gN(x)[0]+A.c.gam(x)[0]).toUpperCase()},
b5p(d){var x
switch(C.ff(d,"").toLowerCase()){case"google":x="Google"
break
case"apple":x="Apple iOS"
break
case"phone":x="Celular"
break
default:x="E-mail"
break}return x},
dQo(d){var x=B.n(d)
if(A.b.k(x,"PGRST202")||A.b.k(x,"404")||A.b.k(x,"Could not find the function"))return"A tabela de presen\xe7a e as fun\xe7\xf5es do Cadastro ainda n\xe3o foram ativadas no servidor. A migration 024 precisa rodar no banco do Estudos."
if(A.b.k(x,"admin_required")||A.b.k(x,"Acesso restrito"))return"Esta conta n\xe3o tem acesso de administrador no servidor."
if(A.b.k(x,"Failed host lookup")||A.b.k(x,"SocketException")||A.b.k(x,"TimeoutException"))return"Sem conex\xe3o com o servidor agora. Tente de novo em instantes."
return"N\xe3o foi poss\xedvel carregar os cadastros agora."},
V6(d,e){var x=0,w=B.m(y.P),v,u,t
var $async$V6=B.i(function(f,g){if(f===1)return B.j(g,w)
for(;;)switch(x){case 0:u=$.b5().b
u===$&&B.e()
t=C
x=3
return B.b(u.h7(d,e,y.z).aH(0,A.dq),$async$V6)
case 3:v=t.a4w(g)
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$V6,w)},
eoh(d,e,f,g){var x=null,w=y.p
w=B.a([new B.dV(new C.dMU(d),"Voltar",x),A.U,B.a1(B.x(B.a([B.d(g,x,1,A.x,x,x,O.AM,x,x,x),B.d(f,x,1,A.x,x,x,A6.bg,x,x,x)],w),A.n,x,A.aq,A.e,0,A.j),1)],w)
A.c.v(w,e)
return B.v(x,new B.a9(x,68,B.F(w,A.i,x,A.d,A.e,0,x),x),A.h,x,x,A4.lb,x,x,x,x,A.cg,x,x,x)},
e0Q:function e0Q(){},
dQe:function dQe(){},
amG:function amG(d){this.a=d},
aWc:function aWc(d,e){var _=this
_.d=$
_.cr$=d
_.az$=e
_.c=_.a=null},
a1H:function a1H(d,e,f){this.c=d
this.d=e
this.a=f},
c3g:function c3g(){},
Hc:function Hc(d,e,f){this.c=d
this.d=e
this.a=f},
TB:function TB(d,e,f){this.c=d
this.d=e
this.a=f},
dMU:function dMU(d){this.a=d},
vl:function vl(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b0v:function b0v(d){var _=this
_.d=d
_.e=null
_.f=!0
_.r=!1
_.c=_.a=null},
d9N:function d9N(d){this.a=d},
d9O:function d9O(d,e){this.a=d
this.b=e},
d9P:function d9P(d,e){this.a=d
this.b=e},
d9S:function d9S(d,e,f){this.a=d
this.b=e
this.c=f},
d9Q:function d9Q(d){this.a=d},
d9R:function d9R(d){this.a=d},
d9T:function d9T(d){this.a=d},
d9U:function d9U(d){this.a=d},
da4:function da4(d){this.a=d},
d9V:function d9V(d){this.a=d},
d9W:function d9W(){},
d9X:function d9X(){},
d9Y:function d9Y(){},
d9Z:function d9Z(){},
da_:function da_(){},
da0:function da0(){},
da1:function da1(){},
da2:function da2(d){this.a=d},
da3:function da3(d,e){this.a=d
this.b=e},
d9L:function d9L(d){this.a=d},
d9M:function d9M(d){this.a=d},
at6:function at6(){}},D,H,U,V,W,X,Y,Z,A_,I,A0,A1,A2,A3,A4,A5,A6,A7,A8,A9
J=c[1]
B=c[0]
A=c[2]
K=c[1013]
L=c[744]
M=c[318]
N=c[807]
O=c[316]
P=c[690]
Q=c[368]
E=c[286]
F=c[337]
R=c[377]
S=c[290]
T=c[945]
G=c[310]
C=a.updateHolder(c[122],C)
D=c[315]
H=c[376]
U=c[301]
V=c[288]
W=c[927]
X=c[329]
Y=c[844]
Z=c[786]
A_=c[516]
I=c[347]
A0=c[599]
A1=c[333]
A2=c[458]
A3=c[644]
A4=c[327]
A5=c[311]
A6=c[325]
A7=c[348]
A8=c[1008]
A9=c[1104]
C.amG.prototype={
J(){return new C.aWc(null,null)}}
C.aWc.prototype={
a1(){var x,w=this
w.a7()
x=B.bH(null,A2.dg,null,1,null,w)
w.d!==$&&B.bQ()
w.d=x},
ah(){this.b5()
this.axB()},
aI(d){this.aS(d)
this.axB()},
axB(){var x,w,v=this
v.a.toString
x=v.c
x.toString
x=B.ad(x,A.ak,y.w).w
if(x.ax){x=v.d
x===$&&B.e()
x.aR(0)
x.sB(0,1)}else{x=v.d
x===$&&B.e()
w=x.r
if(!(w!=null&&w.a!=null))x.uO(0,!0)}},
m(){var x=this.d
x===$&&B.e()
x.m()
this.b9U()},
A(d){var x,w,v=null,u=B.ad(d,A.ak,y.w).w
this.a.toString
x=B.v(v,v,A.h,v,v,new B.t(A.bx,v,v,v,v,v,A.af),v,10,v,v,v,v,v,10)
if(u.ax)return x
u=y.t
w=this.d
w===$&&B.e()
return new B.dK(new B.b_(w,new B.aL(0.45,1,u),u.i("b_<bp.T>")),!1,x,v)}}
C.a1H.prototype={
A(d){var x,w,v,u,t,s,r=null,q=this.c,p=J.S(q),o=0
for(;;){if(!(o<5)){x=""
break}w=p.h(q,D.a7A[o])
v=A.b.q(B.n(w==null?"":w))
u=v.length===0||v==="null"?"":v
if(A.b.S(u,"http")){x=u
break}++o}t=C.b5k(q)
q=B.n(p.h(q,"id"))
p=this.d
w=x.length===0
s=w?r:new B.pe(x,1,r,A.cm)
w=w?r:new C.c3g()
return V.Ir(A.b4,B.d(C.eWc(t),r,r,r,r,r,B.ae(r,r,A.a5,r,r,r,r,r,r,r,r,p*0.72,r,r,A.q,r,r,!0,r,r,r,r,r,r,r,r),r,r,r),s,new B.z("admin-cadastro-avatar-"+q,y.O),w,p)}}
C.Hc.prototype={
A(d){var x=null,w=this.d,v=w.j(0.16),u=B.r(999),t=B.ai(w.j(0.55),1)
return B.v(x,B.d(this.c,x,x,x,x,x,B.ae(x,x,w,x,x,x,x,x,x,x,x,10,x,x,A.V,x,x,!0,x,0.4,x,x,x,x,x,x),x,x,x),A.h,x,x,new B.t(v,x,t,u,x,x,A.l),x,x,x,x,A.ND,x,x,x)}}
C.TB.prototype={
A(d){var x=null,w=this.c
return B.aP(B.dp(B.x(B.a([D.bxd,A.a8,B.d(C.dQo(w),x,x,x,x,x,D.Vc,A.I,x,x),A.a_,B.d(B.n(w),x,3,A.x,x,x,A7.hm,A.I,x,x),A.J,G.dd(X.iU,x,A.cM,this.d,x)],y.p),A.i,x,A.d,A.F,0,A.j),x,A.E,x,A.c7,x,x,!1,A.B),x,x,x)}}
C.vl.prototype={
J(){return new C.b0v(A.bN)}}
C.b0v.prototype={
gSb(){var x=B.ci(this.a.c,y.N,y.z)
x.v(0,C.a4w(J.w(this.d,"usuario")))
return x},
a1(){this.a7()
this.hr()},
hr(){var x=0,w=B.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$hr=B.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.c!=null)s.l(new C.d9N(s))
u=4
x=7
return B.b(C.V6("admin_dossie_usuario_estudos",B.a6(["p_user_id",C.ff(J.w(s.a.c,"id"),"")],y.N,y.z)),$async$hr)
case 7:o=e
r=o
if(s.c==null){x=1
break}s.l(new C.d9O(s,r))
u=2
x=6
break
case 4:u=3
m=t.pop()
q=B.a3(m)
p=B.al(m)
if(s.c==null){x=1
break}s.l(new C.d9P(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$hr,w)},
gaCR(){var x=this.gSb().h(0,"admin"),w=J.fT(x)
return w.u(x,!0)||w.u(x,1)||B.n(x).toLowerCase()==="true"||B.ua(C.ff(this.gSb().h(0,"email"),""))},
gbsk(){var x,w,v,u,t
try{v=$.b5().b
v===$&&B.e()
v=v.gaO().e.a
v=v==null?null:v.r
v=v==null?null:v.a
u=C.ff(J.w(this.a.c,"id"),"")
return v===u}catch(t){x=B.a3(t)
w=B.al(t)
return!1}},
ga_t(){var x=C.Hn(this.gSb().h(0,"banido_ate"))
return x!=null&&x.hQ(new B.aN(Date.now(),0,!1))},
C7(d){return this.boT(d)},
boT(a0){var x=0,w=B.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$C7=B.i(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:g=r.gSb()
f=C.b5k(g)
e=C.ff(g.h(0,"email"),"sem e-mail")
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
return B.b(B.lg(null,null,!0,null,new C.d9S(l,k,a0),j,null,!0,y.y),$async$C7)
case 3:if(a2!==!0||r.c==null){x=1
break}r.l(new C.d9T(r))
u=5
x=8
return B.b(C.V6("admin_gerenciar_usuario_estudos",B.a6(["p_user_id",C.ff(J.w(r.a.c,"id"),""),"p_acao",a0],y.N,y.z)),$async$C7)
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
break}o=C.ff(l,p)
r.c.a0(y.q).f.aQ(B.cZ(null,null,null,null,null,A.t,null,B.d(o,null,null,null,null,null,null,null,null,null),null,A.ab,null,null,null,null,null,null,null,null,null,null))
x=a0==="delete"?9:11
break
case 9:p=r.c
p.toString
B.af(p,!1).aK(!0)
x=10
break
case 11:x=12
return B.b(r.hr(),$async$C7)
case 12:case 10:s.push(7)
x=6
break
case 5:u=4
d=t.pop()
n=B.a3(d)
m=B.al(d)
p=r.c
if(p==null){s=[1]
x=6
break}p.a0(y.q).f.aQ(B.cZ(null,null,null,null,null,A.t,null,B.d("N\xe3o foi poss\xedvel concluir. "+C.dQo(n),null,null,null,null,null,null,null,null,null),null,A.ab,null,null,null,null,null,null,null,null,null,null))
s.push(7)
x=6
break
case 4:s=[2]
case 6:u=2
if(r.c!=null)r.l(new C.d9U(r))
x=s.pop()
break
case 7:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$C7,w)},
A(d){var x=null,w=y.p
return B.bD(x,A.L,B.cp(!1,B.x(B.a([C.eoh(d,B.a([B.bd(x,x,x,x,D.EQ,x,x,new C.da4(this),x,x,x,"Atualizar dossi\xea",x)],w),"Cadastro, presen\xe7a e m\xe9tricas","Usu\xe1rio"),B.a1(this.aeQ(),1)],w),A.i,x,A.d,A.e,0,A.j),A.W,!0),x,x,x)},
aeQ(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9=this,b0=null,b1="ultimo_sinal_em",b2="areas_interesse",b3="interesses",b4="fontes_indisponiveis",b5="funcao_atual",b6="rota_atual",b7="N\xe3o informado",b8="criado_em",b9="categoria",c0="cliente_plano",c1="cliente_fim_em",c2="rotulo",c3="ultimo_em"
if(a9.f&&J.bG(a9.d))return A1.fM
if(a9.e!=null&&J.bG(a9.d)){x=a9.e
x.toString
return new C.TB(x,new C.d9V(a9),b0)}w=a9.gSb()
v=C.a4w(J.w(a9.d,"metricas"))
u=new B.aN(Date.now(),0,!1)
x=w.h(0,"online_agora")
t=J.fT(x)
s=t.u(x,!0)||t.u(x,1)||B.n(x).toLowerCase()==="true"||C.e_v(w.h(0,b1),u)
r=C.ff(w.h(0,"celular"),C.ff(w.h(0,"whatsapp"),""))
x=y.j
q=x.b(w.h(0,b2))?J.bI(x.a(w.h(0,b2)),new C.d9W(),y.N).bK(0,new C.d9X()).a5(0,", "):C.ff(w.h(0,b2),"")
p=x.b(w.h(0,b3))?J.bI(x.a(w.h(0,b3)),new C.d9Y(),y.N).bK(0,new C.d9Z()).a5(0,", "):C.ff(w.h(0,b3),"")
o=C.a4v(J.w(a9.d,"funcoes"))
n=C.a4v(J.w(a9.d,"eventos"))
m=C.a4w(J.w(a9.d,"assinatura"))
if(x.b(J.w(a9.d,b4))){x=J.bI(x.a(J.w(a9.d,b4)),new C.da_(),y.N).bK(0,new C.da0())
l=B.I(x,x.$ti.i("L.E"))}else l=A.u
x=B.r(18)
t=B.ai(A.a1,1)
k=y.p
j=B.a([new C.a1H(w,34,b0)],k)
if(s)j.push(D.Sy)
i=B.a([B.d(C.b5k(w),b0,b0,b0,b0,b0,H.awq,b0,b0,b0)],k)
if(a9.gaCR())i.push(D.aBi)
h=w.h(0,"premium")
g=J.fT(h)
if(g.u(h,!0)||g.u(h,1)||B.n(h).toLowerCase()==="true")i.push(D.Wo)
if(s)i.push(D.fwk)
if(a9.ga_t())i.push(D.aBj)
i=B.cH(A.aH,i,A.fo,b0,5,6)
h=B.d(C.ff(w.h(0,"email"),"Sem e-mail"),b0,b0,b0,b0,b0,R.hM,b0,b0,b0)
x=B.v(b0,B.cH(A.aH,B.a([new B.aK(A.Q,b0,A.Y,A.t,j,b0),new B.b6(D.aJn,B.x(B.a([i,I.fk,h,I.fk,B.d(s?"Agora em "+C.ff(w.h(0,b5),C.e0P(C.ff(w.h(0,b6),""))):"\xdaltimo sinal "+C.e9r(w.h(0,b1),u),b0,b0,b0,b0,b0,A.hL,b0,b0,b0)],k),A.n,b0,A.d,A.e,0,A.j),b0)],k),A.fo,b0,14,16),A.h,b0,b0,new B.t(A.y,b0,t,x,b0,b0,A.l),b0,b0,b0,b0,A.ee,b0,b0,1/0)
t=J.S(v)
j=a9.bwE(B.a([new B.aJ("Tempo hoje",C.eao(C.iC(t.h(v,"segundos_hoje"))),A.nT),new B.aJ("Entradas hoje",""+C.iC(t.h(v,"acessos_hoje")),P.EE),new B.aJ("Tempo em 30 dias",C.eao(C.iC(t.h(v,"segundos_30d"))),A.iS),new B.aJ("Dias ativos em 30 dias",""+C.iC(t.h(v,"dias_ativos_30d")),L.Ey),new B.aJ("Quest\xf5es respondidas",""+C.iC(t.h(v,"questoes_respondidas")),A.nS),new B.aJ("Acertos em quest\xf5es",""+C.iC(t.h(v,"questoes_acertos")),A.d0),new B.aJ("Flashcards revisados",""+C.iC(t.h(v,"flashcards_revisados")),A.ms),new B.aJ("Sess\xf5es de estudo",""+C.iC(t.h(v,"sessoes_estudo")),A.co),new B.aJ("Favoritos",""+C.iC(t.h(v,"favoritos")),A.ci),new B.aJ("Grifos",""+C.iC(t.h(v,"grifos")),A.nQ),new B.aJ("Anota\xe7\xf5es",""+C.iC(t.h(v,"anotacoes")),A.pj),new B.aJ("Mapas favoritos",""+C.iC(t.h(v,"mapas_favoritos")),A0.im)],y.c))
i=a9.im("E-mail",w.h(0,"email"))
h=a9.im("Celular ou WhatsApp",r.length===0?b7:r)
g=a9.im("Origem da conta",C.b5p(w.h(0,"provider")))
f=a9.im("Cadastro",C.D8(w.h(0,b8)))
e=a9.im("\xdaltimo login",C.D8(w.h(0,"ultimo_acesso_em")))
d=a9.im("Momento escolhido",C.ff(w.h(0,"persona_label"),C.ff(w.h(0,b9),b7)))
a0=a9.im("Categoria",C.ff(w.h(0,b9),b7))
a1=a9.im("G\xeanero informado",C.ff(w.h(0,"genero"),b7))
a2=a9.im("Faixa et\xe1ria",C.ff(w.h(0,"faixa_etaria"),b7))
a3=a9.im("Dor principal",C.ff(w.h(0,"dor_label"),b7))
a4=a9.im("\xc1reas de interesse",q.length===0?b7:q)
i=a9.a5_("Cadastro e triagem",B.a([i,h,g,f,e,d,a0,a1,a2,a3,a4,a9.im("Interesses",p.length===0?b7:p),a9.im("Triagem respondida em",C.D8(w.h(0,"triagem_em")))],k))
h=a9.im("Fun\xe7\xe3o atual",C.ff(w.h(0,b5),C.e0P(C.ff(w.h(0,b6),""))))
g=a9.im("Primeiro acesso hoje",C.D8(t.h(v,"primeiro_acesso_hoje")))
t=a9.im("\xdaltimo acesso hoje",C.D8(t.h(v,"ultimo_acesso_hoje")))
f=w.h(0,"premium")
e=J.fT(f)
d=a9.im("Plano",e.u(f,!0)||e.u(f,1)||B.n(f).toLowerCase()==="true"||C.ff(w.h(0,c0),"").length!==0?C.ff(w.h(0,c0),C.ff(w.h(0,"plano"),"Premium")):"Gratuito")
a0=J.S(m)
a1=a9.im("Situa\xe7\xe3o do plano",C.ff(w.h(0,"cliente_status"),C.ff(a0.h(m,"status"),C.ff(w.h(0,"plano_status"),"Sem assinatura"))))
a2=w.h(0,"cliente_inicio_em")
f=a2==null?a0.h(m,"inicio_em"):a2
f=a9.im("In\xedcio do plano",C.D8(f==null?w.h(0,"plano_inicio_em"):f))
if(A.b.k(C.ff(w.h(0,c0),"").toLowerCase(),"vital"))e="Sem renova\xe7\xe3o, vital\xedcio"
else{e=w.h(0,"cliente_renovacao_em")
if(e==null)e=w.h(0,c1)
e=C.D8(e==null?a0.h(m,"fim_em"):e)}e=a9.im("Renova\xe7\xe3o",e)
a2=w.h(0,c1)
t=B.a([h,g,t,d,a1,f,e,a9.im("Fim do per\xedodo",C.D8(a2==null?a0.h(m,"fim_em"):a2)),a9.im("Origem do plano",C.ff(w.h(0,"cliente_origem"),C.ff(a0.h(m,"origem"),b7)))],k)
if(o.length!==0)t.push(a9.im("Fun\xe7\xe3o mais acessada",C.ff(J.w(A.c.gN(o),c2),"Fun\xe7\xe3o")+", "+C.iC(J.w(A.c.gN(o),"acessos"))+" acessos"))
x=B.a([x,A.J,j,A.J,i,A.J,a9.a5_("Presen\xe7a e plano",t)],k)
if(o.length!==0){t=B.a([],k)
for(j=o.length,a5=0;a5<o.length;o.length===j||(0,B.J)(o),++a5){a6=o[a5]
i=J.S(a6)
h=i.h(a6,c2)
a7=A.b.q(B.n(h==null?"":h))
h=a7.length===0||a7==="null"?"Fun\xe7\xe3o":a7
g=C.iC(i.h(a6,"acessos"))
i=C.Hn(i.h(a6,c3))==null?"":", \xfaltimo "+C.D8(i.h(a6,c3))
t.push(a9.im(h,""+g+" acessos"+i))}A.c.v(x,B.a([A.J,a9.a5_("Fun\xe7\xf5es mais usadas",t)],k))}if(n.length!==0){t=B.a([],k)
for(j=n.length,i=y.s,h=y.U,a5=0;a5<n.length;n.length===j||(0,B.J)(n),++a5){a8=n[a5]
g=J.S(a8)
f=g.h(a8,c2)
a7=A.b.q(B.n(f==null?"":f))
f=a7.length===0||a7==="null"?"Atividade":a7
e=C.D8(g.h(a8,b8))
g=g.h(a8,"detalhe")
a7=A.b.q(B.n(g==null?"":g))
t.push(a9.im(f,new B.V(B.a([e,a7.length===0||a7==="null"?"":a7],i),new C.da1(),h).a5(0," \xb7 ")))}A.c.v(x,B.a([A.J,a9.a5_("Atividade recente",t)],k))}if(l.length!==0){t=B.r(16)
j=B.ai(A.ar.j(0.55),1)
A.c.v(x,B.a([A.J,B.v(b0,B.d("Fontes ainda n\xe3o ativadas no servidor: "+A.c.a5(l,", ")+". Elas n\xe3o foram contadas como zero.",b0,b0,b0,b0,b0,D.Vc,b0,b0,b0),A.h,b0,b0,new B.t(A.y,b0,j,t,b0,b0,A.l),b0,b0,b0,b0,A.bb,b0,b0,1/0)],k))}x.push(A.aR)
x.push(a9.beK())
return B.bu(!0,b0,B.a([B.aP(new B.b6(K.Xz,B.x(x,A.n,b0,A.d,A.e,0,A.j),b0),b0,b0,b0)],k),b0,b0,Q.hz,b0,b0,A.B,!1)},
bwE(d){return B.d9(new C.da2(d))},
a5_(d,e){var x=null,w=B.r(16),v=B.ai(A.a1,1),u=B.a([B.d(d,x,x,x,x,x,F.tr,x,x,x),A.M],y.p)
A.c.v(u,e)
return B.v(x,B.x(u,A.n,x,A.d,A.e,0,A.j),A.h,x,x,new B.t(A.y,x,v,w,x,x,A.l),x,x,x,x,A.ad,x,x,1/0)},
im(d,e){return new B.B(W.N4,B.d9(new C.da3(d,C.ff(e,"N\xe3o informado"))),null)},
beK(){var x,w=this,v=null,u=w.gaCR()||w.gbsk(),t=B.r(16),s=B.ai(A.o.j(0.5),1),r=B.d(u?"Conta de administrador ou a sua pr\xf3pria conta n\xe3o pode ser banida nem exclu\xedda por aqui.":"Banir impede entrar com este e-mail e pode ser desfeito. Excluir \xe9 definitivo.",v,v,v,v,v,D.e57,v,v,v),q=!u,p=!q||w.r?v:new C.d9L(w),o=B.am(w.ga_t()?D.brI:H.a3a,v,v,v,v,v)
p=B.fA(o,D.fl7,B.d(w.ga_t()?"Desbanir conta":"Banir conta",v,v,v,v,v,v,v,v,v),p,v)
o=B.c_(A.o,v,v,v,v,v,v,v,v,v,v,v,v,v)
q=!q||w.r?v:new C.d9M(w)
x=y.p
return B.v(v,B.x(B.a([D.en5,A.ai,r,A.a8,B.cH(A.aH,B.a([p,G.dd(w.r?A3.TP:A8.EV,D.fgG,D.eqm,q,o)],x),A.b1,v,10,10)],x),A.n,v,A.d,A.e,0,A.j),A.h,v,v,new B.t(A.y,v,s,t,v,v,A.l),v,v,v,v,A.ad,v,v,1/0)}}
C.at6.prototype={
m(){var x=this,w=x.az$
if(w!=null)w.T(0,x.gcT())
x.az$=null
x.Z()},
aT(){this.ba()
this.c_()
this.cU()}}
var z=a.updateTypes(["id(A)","X<c,@>(T?)"])
C.e0Q.prototype={
$1(d){return d.length===0?d:d[0].toUpperCase()+A.b.aC(d,1)},
$S:7}
C.dQe.prototype={
$2(d,e){return new B.b2(B.n(d),e,y.I)},
$S:230}
C.c3g.prototype={
$2(d,e){},
$S:81}
C.dMU.prototype={
$0(){return U.oI(this.a,null)},
$S:0}
C.d9N.prototype={
$0(){var x=this.a
x.f=!0
x.e=null},
$S:0}
C.d9O.prototype={
$0(){var x=this.a
x.d=this.b
x.f=!1},
$S:0}
C.d9P.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.d9S.prototype={
$1(d){var x=null,w=B.d(this.a,x,x,x,x,x,x,x,x,x),v=B.d(this.b,x,x,x,x,x,x,x,x,x),u=B.ds(Z.ok,x,x,x,new C.d9Q(d),x,x),t=this.c,s=B.c_(t==="unban"?A.an:A.o,x,x,x,x,x,x,x,x,x,x,x,x,x)
switch(t){case"ban":t="Banir conta"
break
case"unban":t="Desbanir conta"
break
default:t="Excluir definitivamente"
break}return S.mG(B.a([u,B.cK(B.d(t,x,x,x,x,x,x,x,x,x),x,new C.d9R(d),s)],y.p),x,v,x,x,w)},
$S:z+0}
C.d9Q.prototype={
$0(){B.af(this.a,!1).aK(!1)
return null},
$S:0}
C.d9R.prototype={
$0(){B.af(this.a,!1).aK(!0)
return null},
$S:0}
C.d9T.prototype={
$0(){return this.a.r=!0},
$S:0}
C.d9U.prototype={
$0(){return this.a.r=!1},
$S:0}
C.da4.prototype={
$0(){this.a.hr()
return null},
$S:0}
C.d9V.prototype={
$0(){this.a.hr()
return null},
$S:0}
C.d9W.prototype={
$1(d){return A.b.q(B.n(d))},
$S:25}
C.d9X.prototype={
$1(d){return d.length!==0},
$S:1}
C.d9Y.prototype={
$1(d){return A.b.q(B.n(d))},
$S:25}
C.d9Z.prototype={
$1(d){return d.length!==0},
$S:1}
C.da_.prototype={
$1(d){return A.b.q(B.n(d))},
$S:25}
C.da0.prototype={
$1(d){return d.length!==0},
$S:1}
C.da1.prototype={
$1(d){return d.length!==0},
$S:1}
C.da2.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p=null,o=e.b
if(o>=760)x=4
else x=o>=480?3:2
w=(o-(x-1)*10)/x
o=y.p
v=B.a([],o)
for(u=this.a,t=0;t<12;++t){s=u[t]
r=new B.ao(16,16)
q=new B.av(A.a1,1,A.D,-1)
v.push(new B.a9(w,p,B.v(p,B.x(B.a([B.am(s.c,A.bV,p,p,p,21),A_.f9,B.d(s.b,p,2,p,p,p,N.J_,p,p,p),A.cz,B.d(s.a,p,2,p,p,p,D.e7W,p,p,p)],o),A.n,p,A.d,A.e,0,A.j),A.h,p,T.XC,new B.t(A.y,p,new B.br(q,q,q,q),new B.aD(r,r,r,r),p,p,A.l),p,p,p,p,A.uD,p,p,p),p))}return B.cH(A.aH,v,A.b1,p,10,10)},
$S:113}
C.da3.prototype={
$2(d,e){var x=this,w=null
if(e.b<520)return B.x(B.a([B.d(x.a,w,w,w,w,w,M.q9,w,w,w),A.cz,E.ju(x.b,w,w,D.axA,w)],y.p),A.n,w,A.d,A.e,0,A.j)
return B.F(B.a([new B.a9(210,w,B.d(x.a,w,w,w,w,w,A9.axE,w,w,w),w),B.a1(E.ju(x.b,w,w,D.axA,w),1)],y.p),A.n,w,A.d,A.e,0,w)},
$S:130}
C.d9L.prototype={
$0(){var x=this.a
x.C7(x.ga_t()?"unban":"ban")
return null},
$S:0}
C.d9M.prototype={
$0(){this.a.C7("delete")
return null},
$S:0};(function aliases(){var x=C.at6.prototype
x.b9U=x.m})();(function installTearOffs(){var x=a._static_1
x(C,"eZu","a4w",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(B.bA,[C.e0Q,C.d9S,C.d9W,C.d9X,C.d9Y,C.d9Z,C.da_,C.da0,C.da1])
w(B.co,[C.dQe,C.c3g,C.da2,C.da3])
w(B.Q,[C.amG,C.vl])
w(B.Z,[C.at6,C.b0v])
v(C.aWc,C.at6)
w(B.R,[C.a1H,C.Hc,C.TB])
w(B.c7,[C.dMU,C.d9N,C.d9O,C.d9P,C.d9Q,C.d9R,C.d9T,C.d9U,C.da4,C.d9V,C.d9L,C.d9M])
x(C.at6,B.es)})()
B.bm(b.typeUniverse,JSON.parse('{"amG":{"Q":[],"h":[]},"vl":{"Q":[],"h":[]},"aWc":{"Z":["amG"]},"a1H":{"R":[],"h":[]},"Hc":{"R":[],"h":[]},"TB":{"R":[],"h":[]},"b0v":{"Z":["vl"]}}'))
var y=(function rtii(){var x=B.G
return{k:x("aN"),c:x("o<+(c,c,ah)>"),s:x("o<c>"),p:x("o<h>"),j:x("O<@>"),I:x("b2<c,@>"),P:x("X<c,@>"),f:x("X<@,@>"),e:x("ab<c,c>"),w:x("dc"),N:x("c"),t:x("aL<M>"),O:x("z<c>"),U:x("V<c>"),q:x("fC"),y:x("C"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aJn=new B.aE(220,1/0,0,1/0)
D.brI=new B.ah(61846,"MaterialIcons",!1)
D.EQ=new B.a7(Y.hf,null,A.a6,null,null,null)
D.bxd=new B.a7(A.mm,42,A.bV,null,null,null)
D.a7A=x(["avatar_url","foto_url","photo_url","picture","avatar"],y.s)
D.aB6=new C.amG(null)
D.Sy=new B.dz(null,null,0,0,null,null,D.aB6,null)
D.e57=new B.u(!0,A.a6,null,null,null,null,null,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7W=new B.u(!0,A.a6,null,null,null,null,11.5,null,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.axA=new B.u(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Vc=new B.u(!0,A.a5,null,null,null,null,null,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.en5=new B.H("Gerenciar conta",null,F.tr,null,null,null,null,null,null,null,null)
D.eqm=new B.H("Excluir conta",null,null,null,null,null,null,null,null,null,null)
D.fgG=new B.z("admin-usuario-excluir",y.O)
D.fl7=new B.z("admin-usuario-banir",y.O)
D.fwk=new C.Hc("ONLINE AGORA",A.bx,null)
D.Wo=new C.Hc("PREMIUM",A.ar,null)
D.aBi=new C.Hc("ADMIN",A.o,null)
D.aBj=new C.Hc("BANIDO",A.cw,null)})()};
(a=>{a["SJqd/sNr9imRiSEoVdOeOO2s9DM="]=a.current})($__dart_deferred_initializers__);