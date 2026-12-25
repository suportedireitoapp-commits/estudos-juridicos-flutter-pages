((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,M,N,O,P,F,Q,R,S,C={
eJ1(d){var x,w,v,u
for(x=D.aZ7(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.a===d)return u}return null},
eHc(d){return A.a5(["id",d.a,"enunciado",d.b,"alternativas",d.c,"gabarito",d.d,"disciplina",d.e,"assunto",d.f,"tema",d.r,"nivel",d.w,"ano",d.x,"banca",d.y,"orgao",d.z,"prova",d.Q,"texto_associado",d.as,"imagem_url",d.at,"explicacao",d.ax,"incorrect_comment",d.ay,"segmento",d.db,"cargo",d.dx],y.N,y.z)},
dyv(d){var x=A.en(D.hB(d)),w=x==null?null:x.hR()
if(w==null)return""
x=new C.dyw()
return A.n(x.$1(A.d9(w)))+"/"+A.n(x.$1(A.cA(w)))+"/"+A.cH(w)+" \xe0s "+A.n(x.$1(A.j4(w)))+":"+A.n(x.$1(A.kx(w)))},
dyy(d){var x=J.P(d),w=x.h(d,"data_ultimo_acesso")
if(w==null)w=x.h(d,"dataUltimoAcesso")
x=A.en(D.hB(w==null?x.h(d,"data_inicio"):w))
return x==null?new A.aL(A.iu(0,0),0,!1):x},
e9A(d,e){var x,w,v,u,t,s,r,q,p,o,n,m="sessao_id",l=y.N,k=y.P,j=A.H(l,k)
k=A.G(d,k)
B.c.v(k,e)
x=k.length
w=y.z
v=0
for(;v<k.length;k.length===x||(0,A.I)(k),++v){u=k[v]
t=J.P(u)
s=t.h(u,m)
t=s==null?t.h(u,"id"):s
r=t==null?null:B.b.q(J.a3(t))
if(r==null)r=""
if(r.length===0)continue
q=j.h(0,r)
t=q!=null
s=!0
if(t){p=C.dyy(u)
o=C.dyy(q)
n=p.a
if(n<=o.gdY())s=n===o.gdY()&&p.b>o.gj8()}if(s){s=A.H(l,w)
if(t)s.v(0,q)
s.v(0,u)
s.m(0,"id",r)
s.m(0,m,r)
j.m(0,r,s)}}l=j.$ti.i("bp<2>")
l=A.G(new A.bp(j,l),l.i("J.E"))
B.c.b9(l,new C.dBa())
return l},
ex1(d){return new C.R5(d,null)},
dyw:function dyw(){},
dBa:function dBa(){},
R5:function R5(d,e){this.c=d
this.a=e},
amK:function amK(d,e,f){var _=this
_.d=$
_.e=!1
_.f=!0
_.r=d
_.w=e
_.x=f
_.c=_.a=null},
dhD:function dhD(d,e,f){this.a=d
this.b=e
this.c=f},
dhB:function dhB(d){this.a=d},
dhC:function dhC(d){this.a=d},
dhF:function dhF(d){this.a=d},
dhz:function dhz(d){this.a=d},
dhA:function dhA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dhy:function dhy(d,e){this.a=d
this.b=e},
dhx:function dhx(d){this.a=d},
dhE:function dhE(d){this.a=d},
dhv:function dhv(d,e,f){this.a=d
this.b=e
this.c=f},
dhu:function dhu(d,e){this.a=d
this.b=e},
dhw:function dhw(d){this.a=d},
dhH:function dhH(d,e){this.a=d
this.b=e},
dhI:function dhI(d){this.a=d},
dhJ:function dhJ(d){this.a=d},
dhG:function dhG(d){this.a=d}},E,D,G,T,H,I,K,U,V,L
J=c[1]
A=c[0]
B=c[2]
M=c[334]
N=c[335]
O=c[333]
P=c[340]
F=c[277]
Q=c[329]
R=c[268]
S=c[338]
C=a.updateHolder(c[81],C)
E=c[330]
D=c[116]
G=c[336]
T=c[332]
H=c[78]
I=c[79]
K=c[185]
U=c[331]
V=c[339]
L=c[337]
C.R5.prototype={
K(){return new C.amK(B.bk,B.bk,Q.vE)}}
C.amK.prototype={
a2(){var x,w=this
w.a7()
x=C.eJ1(w.a.c)
w.d=x==null?B.c.gN(D.aZ7()):x
w.nQ()},
bnH(d){var x,w=J.P(d),v=D.l_(w.h(d,"artigo_cp_numero")),u=this.d
u===$&&A.f()
if(v===u.a)return!0
w=[w.h(d,"filtro_aplicado"),w.h(d,"filtroAplicado"),w.h(d,"contexto"),w.h(d,"query_string")]
x=new A.aa(w,D.eaX(),A.a0(w).i("aa<1,c>")).a3(0," ")
w=""+this.d.a
return B.b.k(x,"C\xf3digo Penal, "+("Art. "+w+"\xba"))||B.b.k(x,"artigo_cp="+w)},
nQ(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$nQ=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=D.aZ7()
s=$.arc()
x=3
return A.b(A.eD(A.a([s.Tf(t),s.A9("APP_PRIME_SESSOES_HISTORICO"),s.UL("questoes_sessoes_historico"),s.A9("APP_PRIME_FLASHCARDS_SESSOES"),s.UL("flashcards_sessoes_historico"),s.EY()],y.T),!1,y.z),$async$nQ)
case 3:r=e
if(u.c==null){x=1
break}u.l(new C.dhD(u,y.q.a(J.w(r,0)),r))
case 1:return A.j(v,w)}})
return A.k($async$nQ,w)},
gRo(){var x=this.x,w=this.d
w===$&&A.f()
return J.w(x,w.r.a)},
gbKy(){var x,w,v,u,t,s,r="respostas",q=this.r,p=q.length===0?null:B.c.gN(q)
if(p==null)return this.f?"Carregando seu hist\xf3rico":"Voc\xea ainda n\xe3o fez quest\xf5es deste artigo"
q=J.P(p)
x=y.f
w=x.b(q.h(p,r))?A.bQ(x.a(q.h(p,r)),y.N,y.z):B.bH
v=Math.max(D.l_(q.h(p,"respondidas")),w.gD(w))
u=D.l_(q.h(p,"acertos"))
t=v===0?0:B.l.ac(u*100/v)
s=J.A(q.h(p,"concluida"),!0)?"Nota":"Em andamento"
x=q.h(p,"data_ultimo_acesso")
return s+" "+t+"% \xb7 "+u+" de "+A.n(v)+" acertos \xb7 "+C.dyv(x==null?q.h(p,"dataUltimoAcesso"):x)},
gbKw(){var x,w,v,u,t,s=this.w,r=s.length===0?null:B.c.gN(s)
if(r==null)return this.f?"Carregando seu hist\xf3rico":"Voc\xea ainda n\xe3o revisou os flashcards deste artigo"
s=J.P(r)
x=s.h(r,"cards_revisados")
w=D.l_(x==null?s.h(r,"cardsRevisados"):x)
v=D.l_(s.h(r,"compreendidos"))
u=D.l_(s.h(r,"revisar"))
t=w===0?0:B.l.ac(v*100/w)
x=s.h(r,"data_ultimo_acesso")
return"Nota "+t+"% \xb7 "+v+" compreendidos \xb7 "+u+" para revisar \xb7 "+C.dyv(x==null?s.h(r,"dataUltimoAcesso"):x)},
gaIt(){var x,w,v,u,t="tentativas",s=this.gRo()
if(s==null||D.l_(J.w(s,t))===0)return this.f?"Carregando seu progresso":"Voc\xea ainda n\xe3o fez a li\xe7\xe3o deste artigo"
x=J.P(s)
w=D.l_(x.h(s,"melhor_pontuacao"))
v=D.l_(x.h(s,"estrelas"))
u=D.l_(x.h(s,t))
x=D.l_(x.h(s,t))===1?"":"s"
return"Melhor nota "+w+"% \xb7 "+v+" de 3 estrelas \xb7 "+u+" tentativa"+x},
CV(d){return this.bLG(d)},
bLG(a0){var x=0,w=A.l(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$CV=A.h(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:h=$.arc()
x=3
return A.b(h.A9("APP_PRIME_SESSOES_HISTORICO"),$async$CV)
case 3:g=a2
f=D.hB(a0.h(0,"sessao_id"))
e=A.a([a0],y.t)
B.c.v(e,J.bO(g,new C.dhF(f)))
x=4
return A.b(h.AK("APP_PRIME_SESSOES_HISTORICO",A.c3(e,0,A.cx(30,"count",y.S),y.P).bo(0)),$async$CV)
case 4:s=h.gjK(0)
r=h.gWw()
if(s==null||r==null){x=1
break}u=6
h=s.a0("questoes_sessoes_historico")
e=a0.h(0,"data_inicio")
o=a0.h(0,"data_ultimo_acesso")
n=a0.h(0,"filtro_aplicado")
m=a0.h(0,"questoes")
l=a0.h(0,"respostas")
k=a0.h(0,"idx")
j=a0.h(0,"streak")
if(j==null)j=0
x=9
return A.b(h.hc(A.a5(["sessao_id",f,"user_id",r,"data_inicio",e,"data_ultimo_acesso",o,"filtro_aplicado",n,"questoes",m,"respostas",l,"idx",k,"streak",j,"contexto",a0.h(0,"contexto")],y.N,y.z),"sessao_id,user_id"),$async$CV)
case 9:u=2
x=8
break
case 6:u=5
d=t.pop()
q=A.a1(d)
p=A.ak(d)
x=8
break
case 5:x=2
break
case 8:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$CV,w)},
Ng(d){return this.b9R(d)},
b9R(d){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j
var $async$Ng=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:m={}
l=Date.now()
k=new A.aL(l,0,!1)
j=d==null
if(j)u=B.m.n(l)
else{l=J.P(d)
t=l.h(d,"sessao_id")
u=D.hB(t==null?l.h(d,"id"):t)}l=j?null:J.w(d,"respostas")
t=y.f
if(t.b(l)){d.toString
s=A.bQ(t.a(J.w(d,"respostas")),y.N,y.z)}else s=B.bH
l=y.N
t=A.H(l,l)
for(r=s.gbV(s),r=r.gS(r);r.t();){q=r.gC(r)
p=q.a
q=q.b
q=q==null?null:B.b.q(J.a3(q))
t.m(0,p,q==null?"":q)}r=D.l_(j?null:J.w(d,"idx"))
q=v.d
q===$&&A.f()
o=B.m.U(r,0,q.e.length-1)
q=v.d
n=I.xA(B.di,"Direito Penal",null,A.a(["C\xf3digo Penal, "+("Art. "+q.a+"\xba")+", "+q.b],y.s),E.c7v,U.Fm,!1,null,null,null,B.t,"sortear",!1,v.d.e.length,!1,T.abc,B.t)
q=y.z
l=A.H(l,q)
if(!j)l.v(0,d)
l.m(0,"id",u)
l.m(0,"sessao_id",u)
r=j?null:J.w(d,"dataInicio")
if(r==null)r=j?null:J.w(d,"data_inicio")
l.m(0,"dataInicio",r==null?k.c4():r)
r=j?null:J.w(d,"data_inicio")
if(r==null)r=j?null:J.w(d,"dataInicio")
l.m(0,"data_inicio",r==null?k.c4():r)
l.m(0,"dataUltimoAcesso",k.c4())
l.m(0,"data_ultimo_acesso",k.c4())
r=v.d
l.m(0,"filtroAplicado","C\xf3digo Penal, "+("Art. "+r.a+"\xba")+", "+r.b+" \xb7 "+r.e.length+" quest\xf5es")
r=v.d
l.m(0,"filtro_aplicado","C\xf3digo Penal, "+("Art. "+r.a+"\xba")+", "+r.b+" \xb7 "+r.e.length+" quest\xf5es")
r=v.d.e
p=A.a0(r).i("aa<1,V<c,@>>")
r=A.G(new A.aa(r,C.eJ2(),p),p.i("at.E"))
l.m(0,"questoes",r)
l.m(0,"respostas",t)
l.m(0,"idx",o)
r=j?null:J.w(d,"streak")
l.m(0,"streak",r==null?0:r)
l.m(0,"contexto","artigo_cp="+v.d.a)
l.m(0,"artigo_cp_numero",v.d.a)
l.m(0,"filtro",n.aE())
l.m(0,"concluida",J.A(j?null:J.w(d,"concluida"),!0)&&t.a>=v.d.e.length)
l.m(0,"respondidas",t.a)
r=v.d.e
l.m(0,"acertos",new A.R(r,new C.dhz(t),A.a0(r).i("R<1>")).gD(0))
m.a=l
v.CV(l)
l=v.c
l.toString
x=2
return A.b(A.ad(l,!1).ai(A.bk(new C.dhA(m,v,n,t,o),null,q)),$async$Ng)
case 2:if(v.c!=null)v.nQ()
return A.j(null,w)}})
return A.k($async$Ng,w)},
CU(d){return this.bLF(d)},
bLF(d){var x=0,w=A.l(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$CU=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.arc()
x=3
return A.b(n.A9("APP_PRIME_FLASHCARDS_SESSOES"),$async$CU)
case 3:m=f
l=d.h(0,"sessao_id")
k=D.hB(l==null?d.h(0,"id"):l)
l=A.a([d],y.t)
B.c.v(l,J.bO(m,new C.dhE(k)))
x=4
return A.b(n.AK("APP_PRIME_FLASHCARDS_SESSOES",A.c3(l,0,A.cx(30,"count",y.S),y.P).bo(0)),$async$CU)
case 4:s=n.gjK(0)
r=n.gWw()
if(s==null||r==null){x=1
break}u=6
x=9
return A.b(s.a0("flashcards_sessoes_historico").hc(A.a5(["sessao_id",k,"user_id",r,"data_inicio",d.h(0,"data_inicio"),"data_ultimo_acesso",d.h(0,"data_ultimo_acesso"),"query_string",d.h(0,"query_string"),"filtro_aplicado",d.h(0,"filtro_aplicado"),"cards_revisados",d.h(0,"cards_revisados"),"total_cards",d.h(0,"total_cards")],y.N,y.z),"sessao_id,user_id"),$async$CU)
case 9:u=2
x=8
break
case 6:u=5
j=t.pop()
q=A.a1(j)
p=A.ak(j)
x=8
break
case 5:x=2
break
case 8:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$CU,w)},
Yj(){return this.b95()},
b95(){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Yj=A.h(function(d,a0){if(d===1)return A.i(a0,w)
for(;;)switch(x){case 0:h={}
g=Date.now()
f=new A.aL(g,0,!1)
e=B.m.n(g)
g=v.d
g===$&&A.f()
g="C\xf3digo Penal, "+("Art. "+g.a+"\xba")+", "+g.b
u=A.a([g],y.s)
t=v.d.f.length
s=f.c4()
r=f.c4()
q=f.c4()
p=f.c4()
o=v.d
n=""+o.a
m="C\xf3digo Penal, "+("Art. "+n+"\xba")+", "+o.b
o=m+" \xb7 "+o.f.length+" Cards"
m=A.hH(2,m,B.aU,!1)
l=v.d
k=l.f.length
j=y.z
i=A.a5(["id",e,"sessao_id",e,"dataInicio",s,"data_inicio",r,"dataUltimoAcesso",q,"data_ultimo_acesso",p,"filtroAplicado",o,"filtro_aplicado",o,"query_string","artigo_cp="+n+"&area=Direito Penal&tema="+m+"&limite="+k,"cardsRevisados",0,"cards_revisados",0,"totalCards",k,"total_cards",k,"compreendidos",0,"revisar",0,"concluida",!1,"artigo_cp_numero",l.a],y.N,j)
h.a=i
v.CU(i)
l=v.c
l.toString
x=2
return A.b(A.ad(l,!1).ai(A.bk(new C.dhv(h,v,new H.qs("todos",null,"Direito Penal",g,u,B.t,t,!1,E.cqJ,null,null,null)),null,j)),$async$Yj)
case 2:if(v.c!=null)v.nQ()
return A.j(null,w)}})
return A.k($async$Yj,w)},
Yo(){var x=0,w=A.l(y.H),v=this,u
var $async$Yo=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ad(u,!1).ai(A.bk(new C.dhw(v),null,y.z)),$async$Yo)
case 2:if(v.c!=null)v.nQ()
return A.j(null,w)}})
return A.k($async$Yo,w)},
adf(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=A.p(22),s=A.p(22),r=A.p(22),q=A.ah(f.j(0.55),1),p=f.j(0.16),o=A.p(15)
o=A.r(u,A.al(h,f,u,u,u,27),B.h,u,u,new A.u(p,u,u,o,u,u,B.k),u,48,u,u,u,u,u,48)
p=A.Z(A.d(l,u,u,u,u,u,O.wx,u,u,u),1)
x=f.j(0.16)
w=A.p(99)
v=y.p
return A.aX(!1,B.G,!0,t,A.aA(!1,s,!0,A.r(u,A.x(A.a([A.M(A.a([o,B.U,p,A.r(u,A.d(j,u,u,u,u,u,A.af(u,u,f,u,u,u,u,u,u,u,u,12.5,u,u,B.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.h,u,u,new A.u(x,u,u,w,u,u,B.k),u,u,u,u,M.ks,u,u,u)],v),B.j,u,B.d,B.e,0,u,u),B.atF,A.d(g,u,u,u,u,u,B.iX,u,u,u),B.z,A.d(k,u,u,u,u,u,E.e2r,u,u,u),B.K,A.M(A.a([A.d(d,u,u,u,u,u,A.af(u,u,f,u,u,u,u,u,u,u,u,u,u,u,B.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),N.iR,A.al(B.kw,f,u,u,u,18)],v),B.j,u,B.d,B.e,0,u,u)],v),B.n,u,B.d,B.e,0,B.i),B.h,u,u,new A.u(u,u,q,r,u,u,B.k),u,u,u,u,B.el,u,u,u),u,!0,u,u,u,u,e,u,u,u,u,u,u,i,u,u,u,u,u,u,u),B.h,B.x,0,u,u,u,u,u,B.R)},
bzb(d,e,f,g,h){var x=null,w=A.p(16),v=A.p(16),u=A.al(e,d,x,x,x,x),t=A.d(h,x,x,x,x,x,B.bi,x,x,x)
return A.aX(!1,B.G,!0,w,A.hZ(!1,x,x,x,!0,x,x,x,!0,x,x,u,x,x,x,x,f,!1,x,x,new A.bg(v,B.A),x,x,A.d(g,x,x,x,x,x,x,x,x,x),x,t,B.kD,x),B.h,B.x,0,x,x,x,x,x,B.R)},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="concluida",h="respostas",g="data_ultimo_acesso",f="dataUltimoAcesso",e=y.p,d=A.a([],e)
for(x=k.r,w=y.S,x=A.c3(x,0,A.cx(5,"count",w),A.a0(x).c),v=x.$ti,x=new A.bi(x,x.gD(0),v.i("bi<at.E>")),u=y.f,v=v.i("at.E");x.t();){t=x.d
if(t==null)t=v.a(t)
s=J.P(t)
r=J.A(s.h(t,i),!0)?"Quest\xf5es conclu\xeddas":"Quest\xf5es em andamento"
q=s.h(t,"acertos")
if(typeof q=="number")q=B.l.a8(q)
else{q=q==null?j:B.b.q(J.a3(q))
q=A.b7(q==null?"":q,j)
if(q==null)q=0}p=s.h(t,"respondidas")
if(typeof p=="number")p=B.l.a8(p)
else{p=p==null?j:B.b.q(J.a3(p))
p=A.b7(p==null?"":p,j)
if(p==null)p=0}o=u.b(s.h(t,h))?J.aq(u.a(s.h(t,h))):0
o=Math.max(p,o)
p=s.h(t,g)
s=C.dyv(p==null?s.h(t,f):p)
p=new A.ap(16,16)
n=new A.ap(16,16)
m=A.al(B.nx,B.o,j,j,j,j)
r=A.d(r,j,j,j,j,j,B.bi,j,j,j)
d.push(new A.h_(A.hZ(!1,j,j,j,!0,j,j,j,!0,j,j,m,j,j,j,j,new C.dhH(k,t),!1,j,j,new A.bg(new A.ay(n,n,n,n),B.A),j,j,A.d(""+q+" acertos em "+A.n(o)+" respondidas \xb7 "+s,j,j,j,j,j,j,j,j,j),j,r,B.kD,j),B.R,!1,0,B.x,j,j,j,j,!0,B.h,B.G,new A.ay(p,p,p,p),j))}for(x=k.w,x=A.c3(x,0,A.cx(5,"count",w),A.a0(x).c),w=x.$ti,x=new A.bi(x,x.gD(0),w.i("bi<at.E>")),v=k.gauv(),w=w.i("at.E");x.t();){u=x.d
if(u==null)u=w.a(u)
t=J.P(u)
s=J.A(t.h(u,i),!0)?"Flashcards conclu\xeddos":"Flashcards revisados"
r=t.h(u,"compreendidos")
if(typeof r=="number")r=B.l.a8(r)
else{r=r==null?j:B.b.q(J.a3(r))
r=A.b7(r==null?"":r,j)
if(r==null)r=0}q=t.h(u,"revisar")
if(typeof q=="number")q=B.l.a8(q)
else{q=q==null?j:B.b.q(J.a3(q))
q=A.b7(q==null?"":q,j)
if(q==null)q=0}p=t.h(u,g)
u=C.dyv(p==null?t.h(u,f):p)
t=new A.ap(16,16)
p=new A.ap(16,16)
o=A.al(B.mh,F.cp,j,j,j,j)
s=A.d(s,j,j,j,j,j,B.bi,j,j,j)
d.push(new A.h_(A.hZ(!1,j,j,j,!0,j,j,j,!0,j,j,o,j,j,j,j,v,!1,j,j,new A.bg(new A.ay(p,p,p,p),B.A),j,j,A.d(""+r+" compreendidos \xb7 "+q+" para revisar \xb7 "+u,j,j,j,j,j,j,j,j,j),j,s,B.kD,j),B.R,!1,0,B.x,j,j,j,j,!0,B.h,B.G,new A.ay(t,t,t,t),j))}if(k.gRo()!=null){x=k.gRo()
x.toString
x=D.l_(J.w(x,"tentativas"))>0}else x=!1
if(x)d.push(k.bzb(B.aj,B.ch,k.gauA(),k.gaIt(),"Li\xe7\xe3o do artigo"))
x=A.M(A.a([new A.dL(new C.dhI(a0),"Voltar ao artigo",j),E.b8f],e),B.j,j,B.d,B.e,0,j,j)
w=k.d
w===$&&A.f()
w=A.d("Art. "+w.a+"\xba \xb7 C\xf3digo Penal\n"+w.b,j,j,j,j,j,G.avW,j,j,j)
v=B.aj.j(0.12)
u=A.p(99)
t=A.ah(B.aj.j(0.45),1)
x=A.a([x,new A.B(L.uq,w,j),B.a6,A.r(j,A.d(k.e?"Mesmo acervo das fun\xe7\xf5es Quest\xf5es, Flashcards e Li\xe7\xf5es":"Reserva embutida com os mesmos IDs do banco compartilhado",j,j,j,j,j,E.dVO,j,j,j),B.h,j,j,new A.u(v,j,t,u,j,j,B.k),j,j,j,L.uq,B.oR,j,j,j),B.aI,A.dk(new C.dhJ(k)),S.lH,E.egj,B.z],e)
if(k.f)x.push(R.fE)
else if(d.length===0)x.push(E.enL)
else for(l=0;l<d.length;++l){w=A.a([d[l]],e)
if(l<d.length-1)w.push(B.X)
B.c.v(x,w)}return A.by(j,B.L,A.ch(!0,A.aR(new A.b4(E.aIa,A.bn(!0,j,x,j,j,V.Dn,j,j,B.B,!1),j),j,j,j),B.W,!0),j,j,j)}}
var z=a.updateTypes(["a9<~>()","C(hk)","tY(D)","C(V<c,@>)","C(lx)","lx()","BM(D)","V<c,@>(hk)"])
C.dyw.prototype={
$1(d){return B.b.aN(B.m.n(d),2,"0")},
$S:32}
C.dBa.prototype={
$2(d,e){return C.dyy(e).ab(0,C.dyy(d))},
$S:108}
C.dhD.prototype={
$0(){var x,w,v,u,t,s=this.a,r=this.b
s.d=J.ark(r.a,new C.dhB(s),new C.dhC(s))
s.e=r.b
r=this.c
x=J.P(r)
w=y.D
v=C.e9A(w.a(x.h(r,1)),w.a(x.h(r,2)))
u=s.gbnG()
t=A.a0(v).i("R<1>")
v=A.G(new A.R(v,u,t),t.i("J.E"))
s.r=v
w=C.e9A(w.a(x.h(r,3)),w.a(x.h(r,4)))
v=A.a0(w).i("R<1>")
w=A.G(new A.R(w,u,v),v.i("J.E"))
s.w=w
s.x=y.W.a(x.h(r,5))
s.f=!1},
$S:0}
C.dhB.prototype={
$1(d){return d.a===this.a.a.c},
$S:z+4}
C.dhC.prototype={
$0(){var x=this.a.d
x===$&&A.f()
return x},
$S:z+5}
C.dhF.prototype={
$1(d){var x=J.P(d),w=x.h(d,"sessao_id")
return D.hB(w==null?x.h(d,"id"):w)!==this.a},
$S:15}
C.dhz.prototype={
$1(d){return this.a.h(0,d.a)===d.d},
$S:z+1}
C.dhA.prototype={
$1(d){var x,w=this,v=w.b
v.a.toString
x=v.d
x===$&&A.f()
return K.atF(!1,B.o,I.bO7(new C.dhy(w.a,v),w.c,null,w.e,x.e,!0,!1,!0,w.d,null),"Quest\xf5es")},
$S:z+2}
C.dhy.prototype={
$3(d,e,f){var x,w,v=this.a,u=A.c9(v.a,y.N,y.z)
u.m(0,"respostas",d)
u.m(0,"idx",e)
u.m(0,"concluida",f)
u.m(0,"respondidas",d.a)
x=this.b
w=x.d
w===$&&A.f()
w=w.e
u.m(0,"acertos",new A.R(w,new C.dhx(d),A.a0(w).i("R<1>")).gD(0))
u.m(0,"dataUltimoAcesso",new A.aL(Date.now(),0,!1).c4())
u.m(0,"data_ultimo_acesso",new A.aL(Date.now(),0,!1).c4())
v.a=u
x.CV(u)},
$S:548}
C.dhx.prototype={
$1(d){return this.a.h(0,d.a)===d.d},
$S:z+1}
C.dhE.prototype={
$1(d){var x=J.P(d),w=x.h(d,"sessao_id")
return D.hB(w==null?x.h(d,"id"):w)!==this.a},
$S:15}
C.dhv.prototype={
$1(d){var x,w=this.b
w.a.toString
x=w.d
x===$&&A.f()
return K.atF(!1,F.cp,H.dRU(new C.dhu(this.a,w),this.c,null,x.f),"Flashcards")},
$S:z+2}
C.dhu.prototype={
$4(d,e,f,g){var x=this.a,w=A.c9(x.a,y.N,y.z)
w.m(0,"cardsRevisados",d)
w.m(0,"cards_revisados",d)
w.m(0,"compreendidos",e)
w.m(0,"revisar",f)
w.m(0,"concluida",g)
w.m(0,"dataUltimoAcesso",new A.aL(Date.now(),0,!1).c4())
w.m(0,"data_ultimo_acesso",new A.aL(Date.now(),0,!1).c4())
x.a=w
this.b.CU(w)},
$S:549}
C.dhw.prototype={
$1(d){var x=this.a,w=x.d
w===$&&A.f()
return new D.BM(w,x.gRo(),"Voltar ao artigo",null)},
$S:z+6}
C.dhH.prototype={
$0(){return this.a.Ng(this.b)},
$S:0}
C.dhI.prototype={
$0(){return A.ny(this.a,null)},
$S:0}
C.dhJ.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.f()
p=p.e.length
x=q.gbKy()
w=q.r
w=w.length===0?r:B.c.gN(w)
w=J.A(w==null?r:J.w(w,"concluida"),!1)?"Continuar quest\xf5es":"Come\xe7ar quest\xf5es"
x=q.adf(w,E.f6u,B.o,"Do conceitual ao aprofundamento, com coment\xe1rio da correta e de cada alternativa errada.",B.nx,new C.dhG(q),""+p,x,"Quest\xf5es")
p=q.adf("Revisar flashcards",E.f8b,F.cp,"Vire o cart\xe3o, marque compreendido ou revisar e acompanhe sua nota.",B.mh,q.gauv(),""+q.d.f.length,q.gbKw(),"Flashcards")
w=q.d.r.d.length
v=q.gaIt()
u=q.gRo()
u=D.l_(u==null?r:J.w(u,"tentativas"))>0?"Refazer li\xe7\xe3o":"Come\xe7ar li\xe7\xe3o"
t=[x,p,q.adf(u,E.f7N,B.aj,"Trilha Lei Seca com completar, ligar ideias, classificar, organizar e ca\xe7a-palavra.",B.ch,q.gauA(),""+w+" exerc\xedcios",v,"Li\xe7\xe3o")]
if(e.b<760){q=y.p
p=A.a([],q)
for(s=0;s<3;++s){x=A.a([t[s]],q)
if(s<2)x.push(B.z)
B.c.v(p,x)}return A.x(p,B.j,r,B.d,B.e,0,B.i)}q=y.p
p=A.a([],q)
for(s=0;s<3;++s){x=A.a([new A.aO(1,B.P,t[s],r)],q)
if(s<2)x.push(B.U)
B.c.v(p,x)}return A.M(p,B.n,r,B.d,B.e,0,r,r)},
$S:125}
C.dhG.prototype={
$0(){var x=null,w=this.a,v=w.r
v=v.length===0?x:B.c.gN(v)
if(J.A(v==null?x:J.w(v,"concluida"),!1)){v=w.r
v=v.length===0?x:B.c.gN(v)}else v=x
return w.Ng(v)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_1u,v=a._instance_0u
x(C,"eJ2","eHc",7)
var u
w(u=C.amK.prototype,"gbnG","bnH",3)
v(u,"gauv","Yj",0)
v(u,"gauA","Yo",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.c0,[C.dyw,C.dhB,C.dhF,C.dhz,C.dhA,C.dhy,C.dhx,C.dhE,C.dhv,C.dhu,C.dhw])
x(A.cK,[C.dBa,C.dhJ])
w(C.R5,A.X)
w(C.amK,A.a7)
x(A.ck,[C.dhD,C.dhC,C.dhH,C.dhI,C.dhG])})()
A.bE(b.typeUniverse,JSON.parse('{"R5":{"X":[],"m":[]},"amK":{"a7":["R5"]}}'))
var y=(function rtii(){var x=A.K
return{T:x("q<a9<@>>"),t:x("q<V<c,@>>"),s:x("q<c>"),p:x("q<m>"),D:x("L<V<c,@>>"),P:x("V<c,@>"),f:x("V<@,@>"),W:x("V<c,V<c,@>>"),q:x("+artigos,doBanco(L<lx>,C)"),N:x("c"),O:x("z<c>"),z:x("@"),S:x("o"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.aIa=new A.az(0,980,0,1/0)
E.ecj=new A.E("Praticar",null,G.avf,null,null,null,null,null,null,null,null)
E.b8f=new A.aO(1,B.P,E.ecj,null)
E.c7v=x(["Conceitual"],y.s)
E.cqJ=x(["conceitual"],y.s)
E.dVO=new A.t(!0,P.fH,null,null,null,null,12.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.e2r=new A.t(!0,null,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.egj=new A.E("Seu hist\xf3rico neste artigo",null,B.iY,null,null,null,null,null,null,null,null)
E.enL=new A.E("Nenhuma pr\xe1tica ainda. Sua nota e suas tentativas v\xe3o aparecer aqui.",null,B.iX,null,null,null,null,null,null,null,null)
E.f6u=new A.z("praticar-artigo-questoes",y.O)
E.f7N=new A.z("praticar-artigo-licao",y.O)
E.f8b=new A.z("praticar-artigo-flashcards",y.O)})()};
(a=>{a["kALCozzWhILzxBrddcUoqsiJ/hE="]=a.current})($__dart_deferred_initializers__);