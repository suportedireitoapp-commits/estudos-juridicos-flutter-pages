((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,N,I,O,P,K,Q,D,L,R,C={
esA(d){var x,w,v,u
for(x=D.aW9(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.a===d)return u}return null},
eqT(d){return A.a4(["id",d.a,"enunciado",d.b,"alternativas",d.c,"gabarito",d.d,"disciplina",d.e,"assunto",d.f,"tema",d.r,"nivel",d.w,"ano",d.x,"banca",d.y,"orgao",d.z,"prova",d.Q,"texto_associado",d.as,"imagem_url",d.at,"explicacao",d.ax,"incorrect_comment",d.ay,"segmento",d.ch,"cargo",d.CW],y.N,y.z)},
dku(d){var x=A.eX(D.hp(d)),w=x==null?null:x.iv()
if(w==null)return""
x=new C.dkv()
return A.n(x.$1(A.ea(w)))+"/"+A.n(x.$1(A.da(w)))+"/"+A.dd(w)+" \xe0s "+A.n(x.$1(A.jS(w)))+":"+A.n(x.$1(A.lK(w)))},
dkx(d){var x=J.R(d),w=x.h(d,"data_ultimo_acesso")
if(w==null)w=x.h(d,"dataUltimoAcesso")
x=A.eX(D.hp(w==null?x.h(d,"data_inicio"):w))
return x==null?new A.aQ(A.ic(0,0),0,!1):x},
dUS(d,e){var x,w,v,u,t,s,r,q,p,o,n,m="sessao_id",l=y.N,k=y.P,j=A.I(l,k)
k=A.G(d,k)
B.c.v(k,e)
x=k.length
w=y.z
v=0
for(;v<k.length;k.length===x||(0,A.J)(k),++v){u=k[v]
t=J.R(u)
s=t.h(u,m)
t=s==null?t.h(u,"id"):s
r=t==null?null:B.b.u(J.a7(t))
if(r==null)r=""
if(r.length===0)continue
q=j.h(0,r)
t=q!=null
s=!0
if(t){p=C.dkx(u)
o=C.dkx(q)
n=p.a
if(n<=o.gef())s=n===o.gef()&&p.b>o.gk6()}if(s){s=A.I(l,w)
if(t)s.v(0,q)
s.v(0,u)
s.m(0,"id",r)
s.m(0,m,r)
j.m(0,r,s)}}l=j.$ti.i("bo<2>")
l=A.G(new A.bo(j,l),l.i("M.E"))
B.c.by(l,new C.dn3())
return l},
egO(d){return new C.PJ(d,null)},
dkv:function dkv(){},
dn3:function dn3(){},
PJ:function PJ(d,e){this.c=d
this.a=e},
akQ:function akQ(d,e,f){var _=this
_.d=$
_.e=!1
_.f=!0
_.r=d
_.w=e
_.x=f
_.c=_.a=null},
d5h:function d5h(d,e,f){this.a=d
this.b=e
this.c=f},
d5f:function d5f(d){this.a=d},
d5g:function d5g(d){this.a=d},
d5j:function d5j(d){this.a=d},
d5d:function d5d(d){this.a=d},
d5e:function d5e(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d5c:function d5c(d,e){this.a=d
this.b=e},
d5b:function d5b(d){this.a=d},
d5i:function d5i(d){this.a=d},
d59:function d59(d,e,f){this.a=d
this.b=e
this.c=f},
d58:function d58(d,e){this.a=d
this.b=e},
d5a:function d5a(d){this.a=d},
d5l:function d5l(d,e){this.a=d
this.b=e},
d5m:function d5m(d){this.a=d},
d5n:function d5n(d){this.a=d},
d5k:function d5k(d){this.a=d}},E,S,F,T,M,U,V,W,X
J=c[1]
A=c[0]
B=c[2]
G=c[339]
H=c[178]
N=c[334]
I=c[166]
O=c[317]
P=c[332]
K=c[156]
Q=c[335]
D=c[109]
L=c[338]
R=c[341]
C=a.updateHolder(c[76],C)
E=c[333]
S=c[342]
F=c[282]
T=c[337]
M=c[243]
U=c[331]
V=c[336]
W=c[270]
X=c[340]
C.PJ.prototype={
M(){return new C.akQ(M.bx,M.bx,U.vh)}}
C.akQ.prototype={
a0(){var x,w=this
w.a6()
x=C.esA(w.a.c)
w.d=x==null?B.c.gP(D.aW9()):x
w.nN()},
bjZ(d){var x,w=J.R(d),v=D.kE(w.h(d,"artigo_cp_numero")),u=this.d
u===$&&A.f()
if(v===u.a)return!0
w=[w.h(d,"filtro_aplicado"),w.h(d,"filtroAplicado"),w.h(d,"contexto"),w.h(d,"query_string")]
x=new A.a8(w,D.dW6(),A.a0(w).i("a8<1,c>")).a3(0," ")
w=""+this.d.a
return B.b.k(x,"C\xf3digo Penal, "+("Art. "+w+"\xba"))||B.b.k(x,"artigo_cp="+w)},
nN(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$nN=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=D.aW9()
s=$.apd()
x=3
return A.b(A.ez(A.a([s.S6(t),s.zK("APP_PRIME_SESSOES_HISTORICO"),s.Tz("questoes_sessoes_historico"),s.zK("APP_PRIME_FLASHCARDS_SESSOES"),s.Tz("flashcards_sessoes_historico"),s.Eh()],y.T),!1,y.z),$async$nN)
case 3:r=e
if(u.c==null){x=1
break}u.l(new C.d5h(u,y.q.a(J.x(r,0)),r))
case 1:return A.j(v,w)}})
return A.k($async$nN,w)},
gQp(){var x=this.x,w=this.d
w===$&&A.f()
return J.x(x,w.r.a)},
gbG1(){var x,w,v,u,t,s,r="respostas",q=this.r,p=q.length===0?null:B.c.gP(q)
if(p==null)return this.f?"Carregando seu hist\xf3rico":"Voc\xea ainda n\xe3o fez quest\xf5es deste artigo"
q=J.R(p)
x=y.f
w=x.b(q.h(p,r))?A.c5(x.a(q.h(p,r)),y.N,y.z):B.c_
v=Math.max(D.kE(q.h(p,"respondidas")),w.gD(w))
u=D.kE(q.h(p,"acertos"))
t=v===0?0:B.l.ab(u*100/v)
s=J.z(q.h(p,"concluida"),!0)?"Nota":"Em andamento"
x=q.h(p,"data_ultimo_acesso")
return s+" "+t+"% \xb7 "+u+" de "+A.n(v)+" acertos \xb7 "+C.dku(x==null?q.h(p,"dataUltimoAcesso"):x)},
gbG_(){var x,w,v,u,t,s=this.w,r=s.length===0?null:B.c.gP(s)
if(r==null)return this.f?"Carregando seu hist\xf3rico":"Voc\xea ainda n\xe3o revisou os flashcards deste artigo"
s=J.R(r)
x=s.h(r,"cards_revisados")
w=D.kE(x==null?s.h(r,"cardsRevisados"):x)
v=D.kE(s.h(r,"compreendidos"))
u=D.kE(s.h(r,"revisar"))
t=w===0?0:B.l.ab(v*100/w)
x=s.h(r,"data_ultimo_acesso")
return"Nota "+t+"% \xb7 "+v+" compreendidos \xb7 "+u+" para revisar \xb7 "+C.dku(x==null?s.h(r,"dataUltimoAcesso"):x)},
gaG3(){var x,w,v,u,t="tentativas",s=this.gQp()
if(s==null||D.kE(J.x(s,t))===0)return this.f?"Carregando seu progresso":"Voc\xea ainda n\xe3o fez a li\xe7\xe3o deste artigo"
x=J.R(s)
w=D.kE(x.h(s,"melhor_pontuacao"))
v=D.kE(x.h(s,"estrelas"))
u=D.kE(x.h(s,t))
x=D.kE(x.h(s,t))===1?"":"s"
return"Melhor nota "+w+"% \xb7 "+v+" de 3 estrelas \xb7 "+u+" tentativa"+x},
Ce(d){return this.bH4(d)},
bH4(a0){var x=0,w=A.l(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Ce=A.h(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:h=$.apd()
x=3
return A.b(h.zK("APP_PRIME_SESSOES_HISTORICO"),$async$Ce)
case 3:g=a2
f=D.hp(a0.h(0,"sessao_id"))
e=A.a([a0],y.t)
B.c.v(e,J.cm(g,new C.d5j(f)))
x=4
return A.b(h.Aj("APP_PRIME_SESSOES_HISTORICO",A.ce(e,0,A.cS(30,"count",y.S),y.P).bu(0)),$async$Ce)
case 4:s=h.gjZ(0)
r=h.gVl()
if(s==null||r==null){x=1
break}u=6
h=s.a1("questoes_sessoes_historico")
e=a0.h(0,"data_inicio")
o=a0.h(0,"data_ultimo_acesso")
n=a0.h(0,"filtro_aplicado")
m=a0.h(0,"questoes")
l=a0.h(0,"respostas")
k=a0.h(0,"idx")
j=a0.h(0,"streak")
if(j==null)j=0
x=9
return A.b(h.hw(A.a4(["sessao_id",f,"user_id",r,"data_inicio",e,"data_ultimo_acesso",o,"filtro_aplicado",n,"questoes",m,"respostas",l,"idx",k,"streak",j,"contexto",a0.h(0,"contexto")],y.N,y.z),"sessao_id,user_id"),$async$Ce)
case 9:u=2
x=8
break
case 6:u=5
d=t.pop()
q=A.a1(d)
p=A.an(d)
x=8
break
case 5:x=2
break
case 8:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Ce,w)},
Mm(d){return this.b6V(d)},
b6V(d){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j
var $async$Mm=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:m={}
l=Date.now()
k=new A.aQ(l,0,!1)
j=d==null
if(j)u=B.m.n(l)
else{l=J.R(d)
t=l.h(d,"sessao_id")
u=D.hp(t==null?l.h(d,"id"):t)}l=j?null:J.x(d,"respostas")
t=y.f
if(t.b(l)){d.toString
s=A.c5(t.a(J.x(d,"respostas")),y.N,y.z)}else s=B.c_
l=y.N
t=A.I(l,l)
for(r=s.gbP(s),r=r.gR(r);r.q();){q=r.gC(r)
p=q.a
q=q.b
q=q==null?null:B.b.u(J.a7(q))
t.m(0,p,q==null?"":q)}r=D.kE(j?null:J.x(d,"idx"))
q=v.d
q===$&&A.f()
o=B.m.Z(r,0,q.e.length-1)
q=v.d
n=new I.mJ("sortear","Direito Penal",P.Ek,A.a(["C\xf3digo Penal, "+("Art. "+q.a+"\xba")+", "+q.b],y.s),B.dH,E.c4M,N.a9O,B.u,v.d.e.length,!1,!1,!1)
q=y.z
l=A.I(l,q)
if(!j)l.v(0,d)
l.m(0,"id",u)
l.m(0,"sessao_id",u)
r=j?null:J.x(d,"dataInicio")
if(r==null)r=j?null:J.x(d,"data_inicio")
l.m(0,"dataInicio",r==null?k.cc():r)
r=j?null:J.x(d,"data_inicio")
if(r==null)r=j?null:J.x(d,"dataInicio")
l.m(0,"data_inicio",r==null?k.cc():r)
l.m(0,"dataUltimoAcesso",k.cc())
l.m(0,"data_ultimo_acesso",k.cc())
r=v.d
l.m(0,"filtroAplicado","C\xf3digo Penal, "+("Art. "+r.a+"\xba")+", "+r.b+" \xb7 "+r.e.length+" quest\xf5es")
r=v.d
l.m(0,"filtro_aplicado","C\xf3digo Penal, "+("Art. "+r.a+"\xba")+", "+r.b+" \xb7 "+r.e.length+" quest\xf5es")
r=v.d.e
p=A.a0(r).i("a8<1,U<c,@>>")
r=A.G(new A.a8(r,C.esB(),p),p.i("as.E"))
l.m(0,"questoes",r)
l.m(0,"respostas",t)
l.m(0,"idx",o)
r=j?null:J.x(d,"streak")
l.m(0,"streak",r==null?0:r)
l.m(0,"contexto","artigo_cp="+v.d.a)
l.m(0,"artigo_cp_numero",v.d.a)
l.m(0,"filtro",n.aC())
l.m(0,"concluida",J.z(j?null:J.x(d,"concluida"),!0)&&t.a>=v.d.e.length)
l.m(0,"respondidas",t.a)
r=v.d.e
l.m(0,"acertos",new A.Y(r,new C.d5d(t),A.a0(r).i("Y<1>")).gD(0))
m.a=l
v.Ce(l)
l=v.c
l.toString
x=2
return A.b(A.ai(l,!1).aq(A.bs(new C.d5e(m,v,n,t,o),null,q)),$async$Mm)
case 2:if(v.c!=null)v.nN()
return A.j(null,w)}})
return A.k($async$Mm,w)},
Cd(d){return this.bH3(d)},
bH3(d){var x=0,w=A.l(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$Cd=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.apd()
x=3
return A.b(n.zK("APP_PRIME_FLASHCARDS_SESSOES"),$async$Cd)
case 3:m=f
l=d.h(0,"sessao_id")
k=D.hp(l==null?d.h(0,"id"):l)
l=A.a([d],y.t)
B.c.v(l,J.cm(m,new C.d5i(k)))
x=4
return A.b(n.Aj("APP_PRIME_FLASHCARDS_SESSOES",A.ce(l,0,A.cS(30,"count",y.S),y.P).bu(0)),$async$Cd)
case 4:s=n.gjZ(0)
r=n.gVl()
if(s==null||r==null){x=1
break}u=6
x=9
return A.b(s.a1("flashcards_sessoes_historico").hw(A.a4(["sessao_id",k,"user_id",r,"data_inicio",d.h(0,"data_inicio"),"data_ultimo_acesso",d.h(0,"data_ultimo_acesso"),"query_string",d.h(0,"query_string"),"filtro_aplicado",d.h(0,"filtro_aplicado"),"cards_revisados",d.h(0,"cards_revisados"),"total_cards",d.h(0,"total_cards")],y.N,y.z),"sessao_id,user_id"),$async$Cd)
case 9:u=2
x=8
break
case 6:u=5
j=t.pop()
q=A.a1(j)
p=A.an(j)
x=8
break
case 5:x=2
break
case 8:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Cd,w)},
X5(){return this.b6e()},
b6e(){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$X5=A.h(function(d,a0){if(d===1)return A.i(a0,w)
for(;;)switch(x){case 0:h={}
g=Date.now()
f=new A.aQ(g,0,!1)
e=B.m.n(g)
g=v.d
g===$&&A.f()
g="C\xf3digo Penal, "+("Art. "+g.a+"\xba")+", "+g.b
u=A.a([g],y.s)
t=v.d.f.length
s=f.cc()
r=f.cc()
q=f.cc()
p=f.cc()
o=v.d
n=""+o.a
m="C\xf3digo Penal, "+("Art. "+n+"\xba")+", "+o.b
o=m+" \xb7 "+o.f.length+" Cards"
m=A.hO(2,m,B.aR,!1)
l=v.d
k=l.f.length
j=y.z
i=A.a4(["id",e,"sessao_id",e,"dataInicio",s,"data_inicio",r,"dataUltimoAcesso",q,"data_ultimo_acesso",p,"filtroAplicado",o,"filtro_aplicado",o,"query_string","artigo_cp="+n+"&area=Direito Penal&tema="+m+"&limite="+k,"cardsRevisados",0,"cards_revisados",0,"totalCards",k,"total_cards",k,"compreendidos",0,"revisar",0,"concluida",!1,"artigo_cp_numero",l.a],y.N,j)
h.a=i
v.Cd(i)
l=v.c
l.toString
x=2
return A.b(A.ai(l,!1).aq(A.bs(new C.d59(h,v,new K.lF("todos","Direito Penal",g,u,t,!1,E.cnG)),null,j)),$async$X5)
case 2:if(v.c!=null)v.nN()
return A.j(null,w)}})
return A.k($async$X5,w)},
X8(){var x=0,w=A.l(y.H),v=this,u
var $async$X8=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ai(u,!1).aq(A.bs(new C.d5a(v),null,y.z)),$async$X8)
case 2:if(v.c!=null)v.nN()
return A.j(null,w)}})
return A.k($async$X8,w)},
ac8(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=A.p(22),s=A.p(22),r=A.p(22),q=A.ab(f.j(0.55),1),p=f.j(0.16),o=A.p(15)
o=A.q(u,A.al(h,f,u,u,u,27),B.h,u,u,new A.u(p,u,u,o,u,u,B.k),u,48,u,u,u,u,u,48)
p=A.Z(A.d(l,u,u,u,u,u,Q.auy,u,u,u),1)
x=f.j(0.16)
w=A.p(99)
v=y.p
return A.aR(!1,B.D,!0,t,A.au(!1,s,!0,A.q(u,A.w(A.a([A.K(A.a([o,B.S,p,A.q(u,A.d(j,u,u,u,u,u,A.ad(u,u,f,u,u,u,u,u,u,u,u,12.5,u,u,B.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.h,u,u,new A.u(x,u,u,w,u,u,B.k),u,u,u,u,V.k7,u,u,u)],v),B.j,u,B.d,B.e,0,u,u),B.arO,A.d(g,u,u,u,u,u,B.jH,u,u,u),B.y,A.d(k,u,u,u,u,u,E.dZg,u,u,u),B.L,A.K(A.a([A.d(d,u,u,u,u,u,A.ad(u,u,f,u,u,u,u,u,u,u,u,u,u,u,B.F,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),T.kj,A.al(B.kR,f,u,u,u,18)],v),B.j,u,B.d,B.e,0,u,u)],v),B.n,u,B.d,B.e,0,B.i),B.h,u,u,new A.u(u,u,q,r,u,u,B.k),u,u,u,u,B.ea,u,u,u),u,!0,u,u,u,u,e,u,u,u,u,u,u,i,u,u,u,u,u,u,u),B.h,B.w,0,u,u,u,u,u,B.O)},
bv7(d,e,f,g,h){var x=null,w=A.p(16),v=A.p(16),u=A.al(e,d,x,x,x,x),t=A.d(h,x,x,x,x,x,B.lp,x,x,x)
return A.aR(!1,B.D,!0,w,A.hw(!1,x,x,x,!0,x,x,x,!0,x,x,u,x,x,x,x,x,f,!1,x,x,new A.bh(v,B.z),x,x,A.d(g,x,x,x,x,x,x,x,x,x),x,t,B.l2,x),B.h,B.w,0,x,x,x,x,x,B.O)},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="concluida",h="respostas",g="data_ultimo_acesso",f="dataUltimoAcesso",e=y.p,d=A.a([],e)
for(x=k.r,w=y.S,x=A.ce(x,0,A.cS(5,"count",w),A.a0(x).c),v=x.$ti,x=new A.b_(x,x.gD(0),v.i("b_<as.E>")),u=y.f,v=v.i("as.E");x.q();){t=x.d
if(t==null)t=v.a(t)
s=J.R(t)
r=J.z(s.h(t,i),!0)?"Quest\xf5es conclu\xeddas":"Quest\xf5es em andamento"
q=s.h(t,"acertos")
if(typeof q=="number")q=B.l.a9(q)
else{q=q==null?j:B.b.u(J.a7(q))
q=A.bg(q==null?"":q,j)
if(q==null)q=0}p=s.h(t,"respondidas")
if(typeof p=="number")p=B.l.a9(p)
else{p=p==null?j:B.b.u(J.a7(p))
p=A.bg(p==null?"":p,j)
if(p==null)p=0}o=u.b(s.h(t,h))?J.at(u.a(s.h(t,h))):0
o=Math.max(p,o)
p=s.h(t,g)
s=C.dku(p==null?s.h(t,f):p)
p=new A.ao(16,16)
n=new A.ao(16,16)
m=A.al(B.qO,B.o,j,j,j,j)
r=A.d(r,j,j,j,j,j,B.lp,j,j,j)
d.push(new A.fn(A.hw(!1,j,j,j,!0,j,j,j,!0,j,j,m,j,j,j,j,j,new C.d5l(k,t),!1,j,j,new A.bh(new A.az(n,n,n,n),B.z),j,j,A.d(""+q+" acertos em "+A.n(o)+" respondidas \xb7 "+s,j,j,j,j,j,j,j,j,j),j,r,B.l2,j),B.O,!1,0,B.w,j,j,j,j,!0,B.h,B.D,new A.az(p,p,p,p),j))}for(x=k.w,x=A.ce(x,0,A.cS(5,"count",w),A.a0(x).c),w=x.$ti,x=new A.b_(x,x.gD(0),w.i("b_<as.E>")),v=k.gasA(),w=w.i("as.E");x.q();){u=x.d
if(u==null)u=w.a(u)
t=J.R(u)
s=J.z(t.h(u,i),!0)?"Flashcards conclu\xeddos":"Flashcards revisados"
r=t.h(u,"compreendidos")
if(typeof r=="number")r=B.l.a9(r)
else{r=r==null?j:B.b.u(J.a7(r))
r=A.bg(r==null?"":r,j)
if(r==null)r=0}q=t.h(u,"revisar")
if(typeof q=="number")q=B.l.a9(q)
else{q=q==null?j:B.b.u(J.a7(q))
q=A.bg(q==null?"":q,j)
if(q==null)q=0}p=t.h(u,g)
u=C.dku(p==null?t.h(u,f):p)
t=new A.ao(16,16)
p=new A.ao(16,16)
o=A.al(B.qP,F.ds,j,j,j,j)
s=A.d(s,j,j,j,j,j,B.lp,j,j,j)
d.push(new A.fn(A.hw(!1,j,j,j,!0,j,j,j,!0,j,j,o,j,j,j,j,j,v,!1,j,j,new A.bh(new A.az(p,p,p,p),B.z),j,j,A.d(""+r+" compreendidos \xb7 "+q+" para revisar \xb7 "+u,j,j,j,j,j,j,j,j,j),j,s,B.l2,j),B.O,!1,0,B.w,j,j,j,j,!0,B.h,B.D,new A.az(t,t,t,t),j))}if(k.gQp()!=null){x=k.gQp()
x.toString
x=D.kE(J.x(x,"tentativas"))>0}else x=!1
if(x)d.push(k.bv7(B.ap,B.cK,k.gasG(),k.gaG3(),"Li\xe7\xe3o do artigo"))
x=A.K(A.a([A.aW(j,j,j,j,O.oS,j,j,new C.d5m(a0),j,j,j,"Voltar ao artigo",j),E.b5T],e),B.j,j,B.d,B.e,0,j,j)
w=k.d
w===$&&A.f()
w=A.d("Art. "+w.a+"\xba \xb7 C\xf3digo Penal\n"+w.b,j,j,j,j,j,L.aue,j,j,j)
v=B.ap.j(0.12)
u=A.p(99)
t=A.ab(B.ap.j(0.45),1)
x=A.a([x,new A.B(G.qo,w,j),B.ag,A.q(j,A.d(k.e?"Mesmo acervo das fun\xe7\xf5es Quest\xf5es, Flashcards e Li\xe7\xf5es":"Reserva embutida com os mesmos IDs do banco compartilhado",j,j,j,j,j,E.dVn,j,j,j),B.h,j,j,new A.u(v,j,t,u,j,j,B.k),j,j,j,G.qo,B.kO,j,j,j),B.aG,A.dO(new C.d5n(k)),X.ll,E.e5W,B.y],e)
if(k.f)x.push(W.fI)
else if(d.length===0)x.push(E.ejy)
else for(l=0;l<d.length;++l){w=A.a([d[l]],e)
if(l<d.length-1)w.push(B.Y)
B.c.v(x,w)}return A.bP(j,B.R,A.cj(!0,A.aZ(new A.bd(E.aGo,A.bv(!0,j,x,j,j,R.Ct,j,j,B.C,!1),j),j,j,j),B.W,!0),j,j,j)}}
var z=a.updateTypes(["a9<~>()","A(fX)","tr(E)","A(U<c,@>)","A(l9)","l9()","AG(E)","U<c,@>(fX)"])
C.dkv.prototype={
$1(d){return B.b.aR(B.m.n(d),2,"0")},
$S:31}
C.dn3.prototype={
$2(d,e){return C.dkx(e).ag(0,C.dkx(d))},
$S:300}
C.d5h.prototype={
$0(){var x,w,v,u,t,s=this.a,r=this.b
s.d=J.apm(r.a,new C.d5f(s),new C.d5g(s))
s.e=r.b
r=this.c
x=J.R(r)
w=y.D
v=C.dUS(w.a(x.h(r,1)),w.a(x.h(r,2)))
u=s.gbjY()
t=A.a0(v).i("Y<1>")
v=A.G(new A.Y(v,u,t),t.i("M.E"))
s.r=v
w=C.dUS(w.a(x.h(r,3)),w.a(x.h(r,4)))
v=A.a0(w).i("Y<1>")
w=A.G(new A.Y(w,u,v),v.i("M.E"))
s.w=w
s.x=y.W.a(x.h(r,5))
s.f=!1},
$S:0}
C.d5f.prototype={
$1(d){return d.a===this.a.a.c},
$S:z+4}
C.d5g.prototype={
$0(){var x=this.a.d
x===$&&A.f()
return x},
$S:z+5}
C.d5j.prototype={
$1(d){var x=J.R(d),w=x.h(d,"sessao_id")
return D.hp(w==null?x.h(d,"id"):w)!==this.a},
$S:21}
C.d5d.prototype={
$1(d){return this.a.h(0,d.a)===d.d},
$S:z+1}
C.d5e.prototype={
$1(d){var x,w=this,v=w.b
v.a.toString
x=v.d
x===$&&A.f()
return H.arI(!1,B.o,I.dCV(new C.d5c(w.a,v),w.c,null,w.e,x.e,!0,!1,!0,w.d,null),"Quest\xf5es")},
$S:z+2}
C.d5c.prototype={
$3(d,e,f){var x,w,v=this.a,u=A.ca(v.a,y.N,y.z)
u.m(0,"respostas",d)
u.m(0,"idx",e)
u.m(0,"concluida",f)
u.m(0,"respondidas",d.a)
x=this.b
w=x.d
w===$&&A.f()
w=w.e
u.m(0,"acertos",new A.Y(w,new C.d5b(d),A.a0(w).i("Y<1>")).gD(0))
u.m(0,"dataUltimoAcesso",new A.aQ(Date.now(),0,!1).cc())
u.m(0,"data_ultimo_acesso",new A.aQ(Date.now(),0,!1).cc())
v.a=u
x.Ce(u)},
$S:528}
C.d5b.prototype={
$1(d){return this.a.h(0,d.a)===d.d},
$S:z+1}
C.d5i.prototype={
$1(d){var x=J.R(d),w=x.h(d,"sessao_id")
return D.hp(w==null?x.h(d,"id"):w)!==this.a},
$S:21}
C.d59.prototype={
$1(d){var x,w=this.b
w.a.toString
x=w.d
x===$&&A.f()
return H.arI(!1,F.ds,K.dPK(new C.d58(this.a,w),this.c,null,x.f),"Flashcards")},
$S:z+2}
C.d58.prototype={
$4(d,e,f,g){var x=this.a,w=A.ca(x.a,y.N,y.z)
w.m(0,"cardsRevisados",d)
w.m(0,"cards_revisados",d)
w.m(0,"compreendidos",e)
w.m(0,"revisar",f)
w.m(0,"concluida",g)
w.m(0,"dataUltimoAcesso",new A.aQ(Date.now(),0,!1).cc())
w.m(0,"data_ultimo_acesso",new A.aQ(Date.now(),0,!1).cc())
x.a=w
this.b.Cd(w)},
$S:1239}
C.d5a.prototype={
$1(d){var x=this.a,w=x.d
w===$&&A.f()
return new D.AG(w,x.gQp(),"Voltar ao artigo",null)},
$S:z+6}
C.d5l.prototype={
$0(){return this.a.Mm(this.b)},
$S:0}
C.d5m.prototype={
$0(){return A.n9(this.a,null)},
$S:0}
C.d5n.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.f()
p=p.e.length
x=q.gbG1()
w=q.r
w=w.length===0?r:B.c.gP(w)
w=J.z(w==null?r:J.x(w,"concluida"),!1)?"Continuar quest\xf5es":"Come\xe7ar quest\xf5es"
x=q.ac8(w,E.f1k,B.o,"Do conceitual ao aprofundamento, com coment\xe1rio da correta e de cada alternativa errada.",B.qO,new C.d5k(q),""+p,x,"Quest\xf5es")
p=q.ac8("Revisar flashcards",E.f2I,F.ds,"Vire o cart\xe3o, marque compreendido ou revisar e acompanhe sua nota.",B.qP,q.gasA(),""+q.d.f.length,q.gbG_(),"Flashcards")
w=q.d.r.d.length
v=q.gaG3()
u=q.gQp()
u=D.kE(u==null?r:J.x(u,"tentativas"))>0?"Refazer li\xe7\xe3o":"Come\xe7ar li\xe7\xe3o"
t=[x,p,q.ac8(u,E.f2p,B.ap,"Trilha Lei Seca com completar, ligar ideias, classificar, organizar e ca\xe7a-palavra.",B.cK,q.gasG(),""+w+" exerc\xedcios",v,"Li\xe7\xe3o")]
if(e.b<760){q=y.p
p=A.a([],q)
for(s=0;s<3;++s){x=A.a([t[s]],q)
if(s<2)x.push(B.y)
B.c.v(p,x)}return A.w(p,B.j,r,B.d,B.e,0,B.i)}q=y.p
p=A.a([],q)
for(s=0;s<3;++s){x=A.a([new A.aN(1,B.P,t[s],r)],q)
if(s<2)x.push(B.S)
B.c.v(p,x)}return A.K(p,B.n,r,B.d,B.e,0,r,r)},
$S:124}
C.d5k.prototype={
$0(){var x=null,w=this.a,v=w.r
v=v.length===0?x:B.c.gP(v)
if(J.z(v==null?x:J.x(v,"concluida"),!1)){v=w.r
v=v.length===0?x:B.c.gP(v)}else v=x
return w.Mm(v)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_1u,v=a._instance_0u
x(C,"esB","eqT",7)
var u
w(u=C.akQ.prototype,"gbjY","bjZ",3)
v(u,"gasA","X5",0)
v(u,"gasG","X8",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bV,[C.dkv,C.d5f,C.d5j,C.d5d,C.d5e,C.d5c,C.d5b,C.d5i,C.d59,C.d58,C.d5a])
x(A.cG,[C.dn3,C.d5n])
w(C.PJ,A.X)
w(C.akQ,A.a6)
x(A.cg,[C.d5h,C.d5g,C.d5l,C.d5m,C.d5k])})()
A.bH(b.typeUniverse,JSON.parse('{"PJ":{"X":[],"m":[]},"akQ":{"a6":["PJ"]}}'))
var y=(function rtii(){var x=A.H
return{T:x("r<a9<@>>"),t:x("r<U<c,@>>"),s:x("r<c>"),p:x("r<m>"),D:x("L<U<c,@>>"),P:x("U<c,@>"),f:x("U<@,@>"),W:x("U<c,U<c,@>>"),q:x("+artigos,doBanco(L<l9>,A)"),N:x("c"),O:x("F<c>"),z:x("@"),S:x("t"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.aGo=new A.aB(0,980,0,1/0)
E.e8q=new A.D("Praticar",null,L.atu,null,null,null,null,null,null,null,null)
E.b5T=new A.aN(1,B.P,E.e8q,null)
E.c4M=x(["Conceitual"],y.s)
E.cnG=x(["conceitual"],y.s)
E.dVn=new A.o(!0,S.ft,null,null,null,null,12.5,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.dZg=new A.o(!0,null,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.e5W=new A.D("Seu hist\xf3rico neste artigo",null,B.H7,null,null,null,null,null,null,null,null)
E.ejy=new A.D("Nenhuma pr\xe1tica ainda. Sua nota e suas tentativas v\xe3o aparecer aqui.",null,B.jH,null,null,null,null,null,null,null,null)
E.f1k=new A.F("praticar-artigo-questoes",y.O)
E.f2p=new A.F("praticar-artigo-licao",y.O)
E.f2I=new A.F("praticar-artigo-flashcards",y.O)})()};
(a=>{a["3CJJNq+0aGCTan/T0jyn9u/F1Nc="]=a.current})($__dart_deferred_initializers__);