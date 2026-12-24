((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,M,F,N,O,C={
eHM(d){var x,w,v,u
for(x=D.aZ8(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.a===d)return u}return null},
eFZ(d){return A.a5(["id",d.a,"enunciado",d.b,"alternativas",d.c,"gabarito",d.d,"disciplina",d.e,"assunto",d.f,"tema",d.r,"nivel",d.w,"ano",d.x,"banca",d.y,"orgao",d.z,"prova",d.Q,"texto_associado",d.as,"imagem_url",d.at,"explicacao",d.ax,"incorrect_comment",d.ay,"segmento",d.db,"cargo",d.dx],y.N,y.z)},
dxq(d){var x=A.ey(D.hC(d)),w=x==null?null:x.hU()
if(w==null)return""
x=new C.dxr()
return A.n(x.$1(A.d9(w)))+"/"+A.n(x.$1(A.cB(w)))+"/"+A.cH(w)+" \xe0s "+A.n(x.$1(A.j5(w)))+":"+A.n(x.$1(A.kv(w)))},
dxt(d){var x=J.P(d),w=x.h(d,"data_ultimo_acesso")
if(w==null)w=x.h(d,"dataUltimoAcesso")
x=A.ey(D.hC(w==null?x.h(d,"data_inicio"):w))
return x==null?new A.aL(A.iv(0,0),0,!1):x},
e8k(d,e){var x,w,v,u,t,s,r,q,p,o,n,m="sessao_id",l=y.N,k=y.P,j=A.H(l,k)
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
if(t){p=C.dxt(u)
o=C.dxt(q)
n=p.a
if(n<=o.gdY())s=n===o.gdY()&&p.b>o.gj9()}if(s){s=A.H(l,w)
if(t)s.v(0,q)
s.v(0,u)
s.m(0,"id",r)
s.m(0,m,r)
j.m(0,r,s)}}l=j.$ti.i("bn<2>")
l=A.G(new A.bn(j,l),l.i("K.E"))
B.c.b9(l,new C.dA3())
return l},
evQ(d){return new C.R0(d,null)},
dxr:function dxr(){},
dA3:function dA3(){},
R0:function R0(d,e){this.c=d
this.a=e},
amO:function amO(d,e,f){var _=this
_.d=$
_.e=!1
_.f=!0
_.r=d
_.w=e
_.x=f
_.c=_.a=null},
dgz:function dgz(d,e,f){this.a=d
this.b=e
this.c=f},
dgx:function dgx(d){this.a=d},
dgy:function dgy(d){this.a=d},
dgB:function dgB(d){this.a=d},
dgv:function dgv(d){this.a=d},
dgw:function dgw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dgu:function dgu(d,e){this.a=d
this.b=e},
dgt:function dgt(d){this.a=d},
dgA:function dgA(d){this.a=d},
dgr:function dgr(d,e,f){this.a=d
this.b=e
this.c=f},
dgq:function dgq(d,e){this.a=d
this.b=e},
dgs:function dgs(d){this.a=d},
dgD:function dgD(d,e){this.a=d
this.b=e},
dgE:function dgE(d){this.a=d},
dgF:function dgF(d){this.a=d},
dgC:function dgC(d){this.a=d}},E,P,Q,R,G,S,T,U,H,V,I,D,K,W,L
J=c[1]
A=c[0]
B=c[2]
M=c[343]
F=c[185]
N=c[342]
O=c[344]
C=a.updateHolder(c[82],C)
E=c[341]
P=c[345]
Q=c[346]
R=c[351]
G=c[252]
S=c[340]
T=c[277]
U=c[349]
H=c[78]
V=c[352]
I=c[79]
D=c[114]
K=c[347]
W=c[350]
L=c[348]
C.R0.prototype={
K(){return new C.amO(G.bk,G.bk,S.vv)}}
C.amO.prototype={
a2(){var x,w=this
w.a7()
x=C.eHM(w.a.c)
w.d=x==null?B.c.gN(D.aZ8()):x
w.nS()},
bnv(d){var x,w=J.P(d),v=D.kX(w.h(d,"artigo_cp_numero")),u=this.d
u===$&&A.f()
if(v===u.a)return!0
w=[w.h(d,"filtro_aplicado"),w.h(d,"filtroAplicado"),w.h(d,"contexto"),w.h(d,"query_string")]
x=new A.aa(w,D.e9H(),A.a_(w).i("aa<1,c>")).a3(0," ")
w=""+this.d.a
return B.b.k(x,"C\xf3digo Penal, "+("Art. "+w+"\xba"))||B.b.k(x,"artigo_cp="+w)},
nS(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$nS=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=D.aZ8()
s=$.arf()
x=3
return A.b(A.ez(A.a([s.Th(t),s.A8("APP_PRIME_SESSOES_HISTORICO"),s.UL("questoes_sessoes_historico"),s.A8("APP_PRIME_FLASHCARDS_SESSOES"),s.UL("flashcards_sessoes_historico"),s.F1()],y.T),!1,y.z),$async$nS)
case 3:r=e
if(u.c==null){x=1
break}u.l(new C.dgz(u,y.q.a(J.w(r,0)),r))
case 1:return A.j(v,w)}})
return A.k($async$nS,w)},
gRs(){var x=this.x,w=this.d
w===$&&A.f()
return J.w(x,w.r.a)},
gbKk(){var x,w,v,u,t,s,r="respostas",q=this.r,p=q.length===0?null:B.c.gN(q)
if(p==null)return this.f?"Carregando seu hist\xf3rico":"Voc\xea ainda n\xe3o fez quest\xf5es deste artigo"
q=J.P(p)
x=y.f
w=x.b(q.h(p,r))?A.bT(x.a(q.h(p,r)),y.N,y.z):B.bK
v=Math.max(D.kX(q.h(p,"respondidas")),w.gD(w))
u=D.kX(q.h(p,"acertos"))
t=v===0?0:B.l.ac(u*100/v)
s=J.A(q.h(p,"concluida"),!0)?"Nota":"Em andamento"
x=q.h(p,"data_ultimo_acesso")
return s+" "+t+"% \xb7 "+u+" de "+A.n(v)+" acertos \xb7 "+C.dxq(x==null?q.h(p,"dataUltimoAcesso"):x)},
gbKi(){var x,w,v,u,t,s=this.w,r=s.length===0?null:B.c.gN(s)
if(r==null)return this.f?"Carregando seu hist\xf3rico":"Voc\xea ainda n\xe3o revisou os flashcards deste artigo"
s=J.P(r)
x=s.h(r,"cards_revisados")
w=D.kX(x==null?s.h(r,"cardsRevisados"):x)
v=D.kX(s.h(r,"compreendidos"))
u=D.kX(s.h(r,"revisar"))
t=w===0?0:B.l.ac(v*100/w)
x=s.h(r,"data_ultimo_acesso")
return"Nota "+t+"% \xb7 "+v+" compreendidos \xb7 "+u+" para revisar \xb7 "+C.dxq(x==null?s.h(r,"dataUltimoAcesso"):x)},
gaIw(){var x,w,v,u,t="tentativas",s=this.gRs()
if(s==null||D.kX(J.w(s,t))===0)return this.f?"Carregando seu progresso":"Voc\xea ainda n\xe3o fez a li\xe7\xe3o deste artigo"
x=J.P(s)
w=D.kX(x.h(s,"melhor_pontuacao"))
v=D.kX(x.h(s,"estrelas"))
u=D.kX(x.h(s,t))
x=D.kX(x.h(s,t))===1?"":"s"
return"Melhor nota "+w+"% \xb7 "+v+" de 3 estrelas \xb7 "+u+" tentativa"+x},
CT(d){return this.bLr(d)},
bLr(a0){var x=0,w=A.l(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$CT=A.h(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:h=$.arf()
x=3
return A.b(h.A8("APP_PRIME_SESSOES_HISTORICO"),$async$CT)
case 3:g=a2
f=D.hC(a0.h(0,"sessao_id"))
e=A.a([a0],y.t)
B.c.v(e,J.bO(g,new C.dgB(f)))
x=4
return A.b(h.AJ("APP_PRIME_SESSOES_HISTORICO",A.c3(e,0,A.cw(30,"count",y.S),y.P).bm(0)),$async$CT)
case 4:s=h.gjM(0)
r=h.gWx()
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
return A.b(h.hf(A.a5(["sessao_id",f,"user_id",r,"data_inicio",e,"data_ultimo_acesso",o,"filtro_aplicado",n,"questoes",m,"respostas",l,"idx",k,"streak",j,"contexto",a0.h(0,"contexto")],y.N,y.z),"sessao_id,user_id"),$async$CT)
case 9:u=2
x=8
break
case 6:u=5
d=t.pop()
q=A.a2(d)
p=A.am(d)
x=8
break
case 5:x=2
break
case 8:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$CT,w)},
Nn(d){return this.b9T(d)},
b9T(d){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j
var $async$Nn=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:m={}
l=Date.now()
k=new A.aL(l,0,!1)
j=d==null
if(j)u=B.m.n(l)
else{l=J.P(d)
t=l.h(d,"sessao_id")
u=D.hC(t==null?l.h(d,"id"):t)}l=j?null:J.w(d,"respostas")
t=y.f
if(t.b(l)){d.toString
s=A.bT(t.a(J.w(d,"respostas")),y.N,y.z)}else s=B.bK
l=y.N
t=A.H(l,l)
for(r=s.gbV(s),r=r.gS(r);r.t();){q=r.gC(r)
p=q.a
q=q.b
q=q==null?null:B.b.q(J.a3(q))
t.m(0,p,q==null?"":q)}r=D.kX(j?null:J.w(d,"idx"))
q=v.d
q===$&&A.f()
o=B.m.U(r,0,q.e.length-1)
q=v.d
n=I.xA(B.di,"Direito Penal",null,A.a(["C\xf3digo Penal, "+("Art. "+q.a+"\xba")+", "+q.b],y.s),E.c87,N.F3,!1,null,null,null,B.r,"sortear",!1,v.d.e.length,!1,M.abv,B.r)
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
p=A.a_(r).i("aa<1,U<c,@>>")
r=A.G(new A.aa(r,C.eHN(),p),p.i("at.E"))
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
l.m(0,"acertos",new A.R(r,new C.dgv(t),A.a_(r).i("R<1>")).gD(0))
m.a=l
v.CT(l)
l=v.c
l.toString
x=2
return A.b(A.ad(l,!1).ai(A.bk(new C.dgw(m,v,n,t,o),null,q)),$async$Nn)
case 2:if(v.c!=null)v.nS()
return A.j(null,w)}})
return A.k($async$Nn,w)},
CS(d){return this.bLq(d)},
bLq(d){var x=0,w=A.l(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$CS=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.arf()
x=3
return A.b(n.A8("APP_PRIME_FLASHCARDS_SESSOES"),$async$CS)
case 3:m=f
l=d.h(0,"sessao_id")
k=D.hC(l==null?d.h(0,"id"):l)
l=A.a([d],y.t)
B.c.v(l,J.bO(m,new C.dgA(k)))
x=4
return A.b(n.AJ("APP_PRIME_FLASHCARDS_SESSOES",A.c3(l,0,A.cw(30,"count",y.S),y.P).bm(0)),$async$CS)
case 4:s=n.gjM(0)
r=n.gWx()
if(s==null||r==null){x=1
break}u=6
x=9
return A.b(s.a0("flashcards_sessoes_historico").hf(A.a5(["sessao_id",k,"user_id",r,"data_inicio",d.h(0,"data_inicio"),"data_ultimo_acesso",d.h(0,"data_ultimo_acesso"),"query_string",d.h(0,"query_string"),"filtro_aplicado",d.h(0,"filtro_aplicado"),"cards_revisados",d.h(0,"cards_revisados"),"total_cards",d.h(0,"total_cards")],y.N,y.z),"sessao_id,user_id"),$async$CS)
case 9:u=2
x=8
break
case 6:u=5
j=t.pop()
q=A.a2(j)
p=A.am(j)
x=8
break
case 5:x=2
break
case 8:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$CS,w)},
Yn(){return this.b99()},
b99(){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Yn=A.h(function(d,a0){if(d===1)return A.i(a0,w)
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
m=A.hI(2,m,B.aV,!1)
l=v.d
k=l.f.length
j=y.z
i=A.a5(["id",e,"sessao_id",e,"dataInicio",s,"data_inicio",r,"dataUltimoAcesso",q,"data_ultimo_acesso",p,"filtroAplicado",o,"filtro_aplicado",o,"query_string","artigo_cp="+n+"&area=Direito Penal&tema="+m+"&limite="+k,"cardsRevisados",0,"cards_revisados",0,"totalCards",k,"total_cards",k,"compreendidos",0,"revisar",0,"concluida",!1,"artigo_cp_numero",l.a],y.N,j)
h.a=i
v.CS(i)
l=v.c
l.toString
x=2
return A.b(A.ad(l,!1).ai(A.bk(new C.dgr(h,v,new H.qq("todos",null,"Direito Penal",g,u,B.r,t,!1,E.crv,null,null,null)),null,j)),$async$Yn)
case 2:if(v.c!=null)v.nS()
return A.j(null,w)}})
return A.k($async$Yn,w)},
Yr(){var x=0,w=A.l(y.H),v=this,u
var $async$Yr=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ad(u,!1).ai(A.bk(new C.dgs(v),null,y.z)),$async$Yr)
case 2:if(v.c!=null)v.nS()
return A.j(null,w)}})
return A.k($async$Yr,w)},
adc(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=A.r(22),s=A.r(22),r=A.r(22),q=A.ah(f.j(0.55),1),p=f.j(0.16),o=A.r(15)
o=A.t(u,A.ak(h,f,u,u,u,27),B.h,u,u,new A.u(p,u,u,o,u,u,B.k),u,48,u,u,u,u,u,48)
p=A.a0(A.d(l,u,u,u,u,u,O.awL,u,u,u),1)
x=f.j(0.16)
w=A.r(99)
v=y.p
return A.aY(!1,B.G,!0,t,A.aB(!1,s,!0,A.t(u,A.x(A.a([A.M(A.a([o,B.W,p,A.t(u,A.d(j,u,u,u,u,u,A.af(u,u,f,u,u,u,u,u,u,u,u,12.5,u,u,B.E,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.h,u,u,new A.u(x,u,u,w,u,u,B.k),u,u,u,u,P.kg,u,u,u)],v),B.j,u,B.d,B.e,0,u,u),B.atU,A.d(g,u,u,u,u,u,B.iO,u,u,u),B.y,A.d(k,u,u,u,u,u,E.e3U,u,u,u),B.L,A.M(A.a([A.d(d,u,u,u,u,u,A.af(u,u,f,u,u,u,u,u,u,u,u,u,u,u,B.E,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),Q.iH,A.ak(B.kk,f,u,u,u,18)],v),B.j,u,B.d,B.e,0,u,u)],v),B.n,u,B.d,B.e,0,B.i),B.h,u,u,new A.u(u,u,q,r,u,u,B.k),u,u,u,u,B.ei,u,u,u),u,!0,u,u,u,u,e,u,u,u,u,u,u,i,u,u,u,u,u,u,u),B.h,B.x,0,u,u,u,u,u,B.T)},
byY(d,e,f,g,h){var x=null,w=A.r(16),v=A.r(16),u=A.ak(e,d,x,x,x,x),t=A.d(h,x,x,x,x,x,B.lz,x,x,x)
return A.aY(!1,B.G,!0,w,A.hZ(!1,x,x,x,!0,x,x,x,!0,x,x,u,x,x,x,x,f,!1,x,x,new A.bf(v,B.z),x,x,A.d(g,x,x,x,x,x,x,x,x,x),x,t,B.ks,x),B.h,B.x,0,x,x,x,x,x,B.T)},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="concluida",h="respostas",g="data_ultimo_acesso",f="dataUltimoAcesso",e=y.p,d=A.a([],e)
for(x=k.r,w=y.S,x=A.c3(x,0,A.cw(5,"count",w),A.a_(x).c),v=x.$ti,x=new A.b0(x,x.gD(0),v.i("b0<at.E>")),u=y.f,v=v.i("at.E");x.t();){t=x.d
if(t==null)t=v.a(t)
s=J.P(t)
r=J.A(s.h(t,i),!0)?"Quest\xf5es conclu\xeddas":"Quest\xf5es em andamento"
q=s.h(t,"acertos")
if(typeof q=="number")q=B.l.a8(q)
else{q=q==null?j:B.b.q(J.a3(q))
q=A.b9(q==null?"":q,j)
if(q==null)q=0}p=s.h(t,"respondidas")
if(typeof p=="number")p=B.l.a8(p)
else{p=p==null?j:B.b.q(J.a3(p))
p=A.b9(p==null?"":p,j)
if(p==null)p=0}o=u.b(s.h(t,h))?J.aq(u.a(s.h(t,h))):0
o=Math.max(p,o)
p=s.h(t,g)
s=C.dxq(p==null?s.h(t,f):p)
p=new A.ap(16,16)
n=new A.ap(16,16)
m=A.ak(B.np,B.o,j,j,j,j)
r=A.d(r,j,j,j,j,j,B.lz,j,j,j)
d.push(new A.h0(A.hZ(!1,j,j,j,!0,j,j,j,!0,j,j,m,j,j,j,j,new C.dgD(k,t),!1,j,j,new A.bf(new A.aC(n,n,n,n),B.z),j,j,A.d(""+q+" acertos em "+A.n(o)+" respondidas \xb7 "+s,j,j,j,j,j,j,j,j,j),j,r,B.ks,j),B.T,!1,0,B.x,j,j,j,j,!0,B.h,B.G,new A.aC(p,p,p,p),j))}for(x=k.w,x=A.c3(x,0,A.cw(5,"count",w),A.a_(x).c),w=x.$ti,x=new A.b0(x,x.gD(0),w.i("b0<at.E>")),v=k.gauC(),w=w.i("at.E");x.t();){u=x.d
if(u==null)u=w.a(u)
t=J.P(u)
s=J.A(t.h(u,i),!0)?"Flashcards conclu\xeddos":"Flashcards revisados"
r=t.h(u,"compreendidos")
if(typeof r=="number")r=B.l.a8(r)
else{r=r==null?j:B.b.q(J.a3(r))
r=A.b9(r==null?"":r,j)
if(r==null)r=0}q=t.h(u,"revisar")
if(typeof q=="number")q=B.l.a8(q)
else{q=q==null?j:B.b.q(J.a3(q))
q=A.b9(q==null?"":q,j)
if(q==null)q=0}p=t.h(u,g)
u=C.dxq(p==null?t.h(u,f):p)
t=new A.ap(16,16)
p=new A.ap(16,16)
o=A.ak(B.m9,B.co,j,j,j,j)
s=A.d(s,j,j,j,j,j,B.lz,j,j,j)
d.push(new A.h0(A.hZ(!1,j,j,j,!0,j,j,j,!0,j,j,o,j,j,j,j,v,!1,j,j,new A.bf(new A.aC(p,p,p,p),B.z),j,j,A.d(""+r+" compreendidos \xb7 "+q+" para revisar \xb7 "+u,j,j,j,j,j,j,j,j,j),j,s,B.ks,j),B.T,!1,0,B.x,j,j,j,j,!0,B.h,B.G,new A.aC(t,t,t,t),j))}if(k.gRs()!=null){x=k.gRs()
x.toString
x=D.kX(J.w(x,"tentativas"))>0}else x=!1
if(x)d.push(k.byY(B.am,B.cw,k.gauI(),k.gaIw(),"Li\xe7\xe3o do artigo"))
x=A.M(A.a([new A.dK(new C.dgE(a0),"Voltar ao artigo",j),E.b8R],e),B.j,j,B.d,B.e,0,j,j)
w=k.d
w===$&&A.f()
w=A.d("Art. "+w.a+"\xba \xb7 C\xf3digo Penal\n"+w.b,j,j,j,j,j,K.awp,j,j,j)
v=B.am.j(0.12)
u=A.r(99)
t=A.ah(B.am.j(0.45),1)
x=A.a([x,new A.B(L.uh,w,j),B.aa,A.t(j,A.d(k.e?"Mesmo acervo das fun\xe7\xf5es Quest\xf5es, Flashcards e Li\xe7\xf5es":"Reserva embutida com os mesmos IDs do banco compartilhado",j,j,j,j,j,E.e_W,j,j,j),B.h,j,j,new A.u(v,j,t,u,j,j,B.k),j,j,j,L.uh,B.oH,j,j,j),B.aK,A.dq(new C.dgF(k)),U.lw,E.ebI,B.y],e)
if(k.f)x.push(T.fh)
else if(d.length===0)x.push(E.epw)
else for(l=0;l<d.length;++l){w=A.a([d[l]],e)
if(l<d.length-1)w.push(B.Z)
B.c.v(x,w)}return A.by(j,B.M,A.cg(!0,A.aS(new A.b7(E.aIX,A.bo(!0,j,x,j,j,W.D3,j,j,B.A,!1),j),j,j,j),B.X,!0),j,j,j)}}
var z=a.updateTypes(["a9<~>()","C(hm)","u_(D)","C(U<c,@>)","C(lt)","lt()","BG(D)","U<c,@>(hm)"])
C.dxr.prototype={
$1(d){return B.b.aM(B.m.n(d),2,"0")},
$S:32}
C.dA3.prototype={
$2(d,e){return C.dxt(e).ab(0,C.dxt(d))},
$S:112}
C.dgz.prototype={
$0(){var x,w,v,u,t,s=this.a,r=this.b
s.d=J.arn(r.a,new C.dgx(s),new C.dgy(s))
s.e=r.b
r=this.c
x=J.P(r)
w=y.D
v=C.e8k(w.a(x.h(r,1)),w.a(x.h(r,2)))
u=s.gbnu()
t=A.a_(v).i("R<1>")
v=A.G(new A.R(v,u,t),t.i("K.E"))
s.r=v
w=C.e8k(w.a(x.h(r,3)),w.a(x.h(r,4)))
v=A.a_(w).i("R<1>")
w=A.G(new A.R(w,u,v),v.i("K.E"))
s.w=w
s.x=y.W.a(x.h(r,5))
s.f=!1},
$S:0}
C.dgx.prototype={
$1(d){return d.a===this.a.a.c},
$S:z+4}
C.dgy.prototype={
$0(){var x=this.a.d
x===$&&A.f()
return x},
$S:z+5}
C.dgB.prototype={
$1(d){var x=J.P(d),w=x.h(d,"sessao_id")
return D.hC(w==null?x.h(d,"id"):w)!==this.a},
$S:14}
C.dgv.prototype={
$1(d){return this.a.h(0,d.a)===d.d},
$S:z+1}
C.dgw.prototype={
$1(d){var x,w=this,v=w.b
v.a.toString
x=v.d
x===$&&A.f()
return F.atI(!1,B.o,I.bNW(new C.dgu(w.a,v),w.c,null,w.e,x.e,!0,!1,!0,w.d,null),"Quest\xf5es")},
$S:z+2}
C.dgu.prototype={
$3(d,e,f){var x,w,v=this.a,u=A.ca(v.a,y.N,y.z)
u.m(0,"respostas",d)
u.m(0,"idx",e)
u.m(0,"concluida",f)
u.m(0,"respondidas",d.a)
x=this.b
w=x.d
w===$&&A.f()
w=w.e
u.m(0,"acertos",new A.R(w,new C.dgt(d),A.a_(w).i("R<1>")).gD(0))
u.m(0,"dataUltimoAcesso",new A.aL(Date.now(),0,!1).c4())
u.m(0,"data_ultimo_acesso",new A.aL(Date.now(),0,!1).c4())
v.a=u
x.CT(u)},
$S:516}
C.dgt.prototype={
$1(d){return this.a.h(0,d.a)===d.d},
$S:z+1}
C.dgA.prototype={
$1(d){var x=J.P(d),w=x.h(d,"sessao_id")
return D.hC(w==null?x.h(d,"id"):w)!==this.a},
$S:14}
C.dgr.prototype={
$1(d){var x,w=this.b
w.a.toString
x=w.d
x===$&&A.f()
return F.atI(!1,B.co,H.dQE(new C.dgq(this.a,w),this.c,null,x.f),"Flashcards")},
$S:z+2}
C.dgq.prototype={
$4(d,e,f,g){var x=this.a,w=A.ca(x.a,y.N,y.z)
w.m(0,"cardsRevisados",d)
w.m(0,"cards_revisados",d)
w.m(0,"compreendidos",e)
w.m(0,"revisar",f)
w.m(0,"concluida",g)
w.m(0,"dataUltimoAcesso",new A.aL(Date.now(),0,!1).c4())
w.m(0,"data_ultimo_acesso",new A.aL(Date.now(),0,!1).c4())
x.a=w
this.b.CS(w)},
$S:517}
C.dgs.prototype={
$1(d){var x=this.a,w=x.d
w===$&&A.f()
return new D.BG(w,x.gRs(),"Voltar ao artigo",null)},
$S:z+6}
C.dgD.prototype={
$0(){return this.a.Nn(this.b)},
$S:0}
C.dgE.prototype={
$0(){return A.nu(this.a,null)},
$S:0}
C.dgF.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.f()
p=p.e.length
x=q.gbKk()
w=q.r
w=w.length===0?r:B.c.gN(w)
w=J.A(w==null?r:J.w(w,"concluida"),!1)?"Continuar quest\xf5es":"Come\xe7ar quest\xf5es"
x=q.adc(w,E.f83,B.o,"Do conceitual ao aprofundamento, com coment\xe1rio da correta e de cada alternativa errada.",B.np,new C.dgC(q),""+p,x,"Quest\xf5es")
p=q.adc("Revisar flashcards",E.f9I,B.co,"Vire o cart\xe3o, marque compreendido ou revisar e acompanhe sua nota.",B.m9,q.gauC(),""+q.d.f.length,q.gbKi(),"Flashcards")
w=q.d.r.d.length
v=q.gaIw()
u=q.gRs()
u=D.kX(u==null?r:J.w(u,"tentativas"))>0?"Refazer li\xe7\xe3o":"Come\xe7ar li\xe7\xe3o"
t=[x,p,q.adc(u,E.f9k,B.am,"Trilha Lei Seca com completar, ligar ideias, classificar, organizar e ca\xe7a-palavra.",B.cw,q.gauI(),""+w+" exerc\xedcios",v,"Li\xe7\xe3o")]
if(e.b<760){q=y.p
p=A.a([],q)
for(s=0;s<3;++s){x=A.a([t[s]],q)
if(s<2)x.push(B.y)
B.c.v(p,x)}return A.x(p,B.j,r,B.d,B.e,0,B.i)}q=y.p
p=A.a([],q)
for(s=0;s<3;++s){x=A.a([new A.aO(1,B.Q,t[s],r)],q)
if(s<2)x.push(B.W)
B.c.v(p,x)}return A.M(p,B.n,r,B.d,B.e,0,r,r)},
$S:118}
C.dgC.prototype={
$0(){var x=null,w=this.a,v=w.r
v=v.length===0?x:B.c.gN(v)
if(J.A(v==null?x:J.w(v,"concluida"),!1)){v=w.r
v=v.length===0?x:B.c.gN(v)}else v=x
return w.Nn(v)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_1u,v=a._instance_0u
x(C,"eHN","eFZ",7)
var u
w(u=C.amO.prototype,"gbnu","bnv",3)
v(u,"gauC","Yn",0)
v(u,"gauI","Yr",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bV,[C.dxr,C.dgx,C.dgB,C.dgv,C.dgw,C.dgu,C.dgt,C.dgA,C.dgr,C.dgq,C.dgs])
x(A.cI,[C.dA3,C.dgF])
w(C.R0,A.Y)
w(C.amO,A.a6)
x(A.ci,[C.dgz,C.dgy,C.dgD,C.dgE,C.dgC])})()
A.bE(b.typeUniverse,JSON.parse('{"R0":{"Y":[],"m":[]},"amO":{"a6":["R0"]}}'))
var y=(function rtii(){var x=A.J
return{T:x("q<a9<@>>"),t:x("q<U<c,@>>"),s:x("q<c>"),p:x("q<m>"),D:x("L<U<c,@>>"),P:x("U<c,@>"),f:x("U<@,@>"),W:x("U<c,U<c,@>>"),q:x("+artigos,doBanco(L<lt>,C)"),N:x("c"),O:x("z<c>"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.aIX=new A.aD(0,980,0,1/0)
E.eef=new A.F("Praticar",null,K.avA,null,null,null,null,null,null,null,null)
E.b8R=new A.aO(1,B.Q,E.eef,null)
E.c87=x(["Conceitual"],y.s)
E.crv=x(["conceitual"],y.s)
E.e_W=new A.o(!0,R.fx,null,null,null,null,12.5,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.e3U=new A.o(!0,null,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.ebI=new A.F("Seu hist\xf3rico neste artigo",null,V.Tt,null,null,null,null,null,null,null,null)
E.epw=new A.F("Nenhuma pr\xe1tica ainda. Sua nota e suas tentativas v\xe3o aparecer aqui.",null,B.iO,null,null,null,null,null,null,null,null)
E.f83=new A.z("praticar-artigo-questoes",y.O)
E.f9k=new A.z("praticar-artigo-licao",y.O)
E.f9I=new A.z("praticar-artigo-flashcards",y.O)})()};
(a=>{a["qNY6Wa/Mn1PtjDAzJg+/3clZOCw="]=a.current})($__dart_deferred_initializers__);