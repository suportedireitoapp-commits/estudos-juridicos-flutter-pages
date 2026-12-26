((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,M,N,O,P,Q,R,S,T,C={
eZU(d){var x,w,v,u
for(x=D.b5R(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.a===d)return u}return null},
eY1(d){return A.a6(["id",d.a,"enunciado",d.b,"alternativas",d.c,"gabarito",d.d,"disciplina",d.e,"assunto",d.f,"tema",d.r,"nivel",d.w,"ano",d.x,"banca",d.y,"orgao",d.z,"prova",d.Q,"texto_associado",d.as,"imagem_url",d.at,"explicacao",d.ax,"incorrect_comment",d.ay,"segmento",d.db,"cargo",d.dx],y.N,y.z)},
dNI(d){var x=A.ej(D.hH(d)),w=x==null?null:x.hS()
if(w==null)return""
x=new C.dNJ()
return A.n(x.$1(A.dk(w)))+"/"+A.n(x.$1(A.cO(w)))+"/"+A.cW(w)+" \xe0s "+A.n(x.$1(A.jp(w)))+":"+A.n(x.$1(A.kP(w)))},
dNL(d){var x=J.S(d),w=x.h(d,"data_ultimo_acesso")
if(w==null)w=x.h(d,"dataUltimoAcesso")
x=A.ej(D.hH(w==null?x.h(d,"data_inicio"):w))
return x==null?new A.aN(A.iQ(0,0),0,!1):x},
epP(d,e){var x,w,v,u,t,s,r,q,p,o,n,m="sessao_id",l=y.N,k=y.P,j=A.K(l,k)
k=A.I(d,k)
B.c.v(k,e)
x=k.length
w=y.z
v=0
for(;v<k.length;k.length===x||(0,A.J)(k),++v){u=k[v]
t=J.S(u)
s=t.h(u,m)
t=s==null?t.h(u,"id"):s
r=t==null?null:B.b.q(J.a0(t))
if(r==null)r=""
if(r.length===0)continue
q=j.h(0,r)
t=q!=null
s=!0
if(t){p=C.dNL(u)
o=C.dNL(q)
n=p.a
if(n<=o.gdW())s=n===o.gdW()&&p.b>o.giS()}if(s){s=A.K(l,w)
if(t)s.v(0,q)
s.v(0,u)
s.n(0,"id",r)
s.n(0,m,r)
j.n(0,r,s)}}l=j.$ti.i("bs<2>")
l=A.I(new A.bs(j,l),l.i("L.E"))
B.c.bh(l,new C.dQq())
return l},
eNx(d){return new C.Sh(d,null)},
dNJ:function dNJ(){},
dQq:function dQq(){},
Sh:function Sh(d,e){this.c=d
this.a=e},
aq9:function aq9(d,e,f){var _=this
_.d=$
_.e=!1
_.f=!0
_.r=d
_.w=e
_.x=f
_.c=_.a=null},
dvN:function dvN(d,e,f){this.a=d
this.b=e
this.c=f},
dvL:function dvL(d){this.a=d},
dvM:function dvM(d){this.a=d},
dvP:function dvP(d){this.a=d},
dvJ:function dvJ(d){this.a=d},
dvK:function dvK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dvI:function dvI(d,e){this.a=d
this.b=e},
dvH:function dvH(d){this.a=d},
dvO:function dvO(d){this.a=d},
dvF:function dvF(d,e,f){this.a=d
this.b=e
this.c=f},
dvE:function dvE(d,e){this.a=d
this.b=e},
dvG:function dvG(d){this.a=d},
dvR:function dvR(d,e){this.a=d
this.b=e},
dvS:function dvS(d){this.a=d},
dvT:function dvT(d){this.a=d},
dvQ:function dvQ(d){this.a=d}},E,D,F,U,G,H,I,K,V,W,L
J=c[1]
A=c[0]
B=c[2]
M=c[409]
N=c[301]
O=c[405]
P=c[406]
Q=c[404]
R=c[411]
S=c[400]
T=c[333]
C=a.updateHolder(c[80],C)
E=c[401]
D=c[124]
F=c[407]
U=c[403]
G=c[77]
H=c[78]
I=c[226]
K=c[311]
V=c[402]
W=c[410]
L=c[408]
C.Sh.prototype={
J(){return new C.aq9(K.bi,K.bi,S.vN)}}
C.aq9.prototype={
a1(){var x,w=this
w.a7()
x=C.eZU(w.a.c)
w.d=x==null?B.c.gN(D.b5R()):x
w.o6()},
bsh(d){var x,w=J.S(d),v=D.lc(w.h(d,"artigo_cp_numero")),u=this.d
u===$&&A.e()
if(v===u.a)return!0
w=[w.h(d,"filtro_aplicado"),w.h(d,"filtroAplicado"),w.h(d,"contexto"),w.h(d,"query_string")]
x=new A.ab(w,D.erb(),A.a2(w).i("ab<1,c>")).a5(0," ")
return B.b.k(x,"C\xf3digo Penal, "+this.d.geb())||B.b.k(x,"artigo_cp="+this.d.a)},
o6(){var x=0,w=A.m(y.H),v,u=this,t,s,r
var $async$o6=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=D.b5R()
s=$.avA()
x=3
return A.b(A.eG(A.a([s.Us(t),s.AF("APP_PRIME_SESSOES_HISTORICO"),s.W0("questoes_sessoes_historico"),s.AF("APP_PRIME_FLASHCARDS_SESSOES"),s.W0("flashcards_sessoes_historico"),s.FE()],y.T),!1,y.z),$async$o6)
case 3:r=e
if(u.c==null){x=1
break}u.l(new C.dvN(u,y.q.a(J.w(r,0)),r))
case 1:return A.k(v,w)}})
return A.l($async$o6,w)},
gSx(){var x=this.x,w=this.d
w===$&&A.e()
return J.w(x,w.r.a)},
gbPR(){var x,w,v,u,t,s,r="respostas",q=this.r,p=q.length===0?null:B.c.gN(q)
if(p==null)return this.f?"Carregando seu hist\xf3rico":"Voc\xea ainda n\xe3o fez quest\xf5es deste artigo"
q=J.S(p)
x=y.f
w=x.b(q.h(p,r))?A.bX(x.a(q.h(p,r)),y.N,y.z):B.bN
v=Math.max(D.lc(q.h(p,"respondidas")),w.gD(w))
u=D.lc(q.h(p,"acertos"))
t=v===0?0:B.k.a6(u*100/v)
s=J.D(q.h(p,"concluida"),!0)?"Nota":"Em andamento"
x=q.h(p,"data_ultimo_acesso")
return s+" "+t+"% \xb7 "+u+" de "+A.n(v)+" acertos \xb7 "+C.dNI(x==null?q.h(p,"dataUltimoAcesso"):x)},
gbPP(){var x,w,v,u,t,s=this.w,r=s.length===0?null:B.c.gN(s)
if(r==null)return this.f?"Carregando seu hist\xf3rico":"Voc\xea ainda n\xe3o revisou os flashcards deste artigo"
s=J.S(r)
x=s.h(r,"cards_revisados")
w=D.lc(x==null?s.h(r,"cardsRevisados"):x)
v=D.lc(s.h(r,"compreendidos"))
u=D.lc(s.h(r,"revisar"))
t=w===0?0:B.k.a6(v*100/w)
x=s.h(r,"data_ultimo_acesso")
return"Nota "+t+"% \xb7 "+v+" compreendidos \xb7 "+u+" para revisar \xb7 "+C.dNI(x==null?s.h(r,"dataUltimoAcesso"):x)},
gaL6(){var x,w,v,u,t="tentativas",s=this.gSx()
if(s==null||D.lc(J.w(s,t))===0)return this.f?"Carregando seu progresso":"Voc\xea ainda n\xe3o fez a li\xe7\xe3o deste artigo"
x=J.S(s)
w=D.lc(x.h(s,"melhor_pontuacao"))
v=D.lc(x.h(s,"estrelas"))
u=D.lc(x.h(s,t))
x=D.lc(x.h(s,t))===1?"":"s"
return"Melhor nota "+w+"% \xb7 "+v+" de 3 estrelas \xb7 "+u+" tentativa"+x},
Du(d){return this.bR3(d)},
bR3(a0){var x=0,w=A.m(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Du=A.i(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:h=$.avA()
x=3
return A.b(h.AF("APP_PRIME_SESSOES_HISTORICO"),$async$Du)
case 3:g=a2
f=D.hH(a0.h(0,"sessao_id"))
e=A.a([a0],y.t)
B.c.v(e,J.bM(g,new C.dvP(f)))
x=4
return A.b(h.Bc("APP_PRIME_SESSOES_HISTORICO",A.bV(e,0,A.cu(30,"count",y.S),y.P).bv(0)),$async$Du)
case 4:s=h.gk6(0)
r=h.gXP()
if(s==null||r==null){x=1
break}u=6
h=s.a3("questoes_sessoes_historico")
e=a0.h(0,"data_inicio")
o=a0.h(0,"data_ultimo_acesso")
n=a0.h(0,"filtro_aplicado")
m=a0.h(0,"questoes")
l=a0.h(0,"respostas")
k=a0.h(0,"idx")
j=a0.h(0,"streak")
if(j==null)j=0
x=9
return A.b(h.hC(A.a6(["sessao_id",f,"user_id",r,"data_inicio",e,"data_ultimo_acesso",o,"filtro_aplicado",n,"questoes",m,"respostas",l,"idx",k,"streak",j,"contexto",a0.h(0,"contexto")],y.N,y.z),"sessao_id,user_id"),$async$Du)
case 9:u=2
x=8
break
case 6:u=5
d=t.pop()
q=A.a3(d)
p=A.al(d)
x=8
break
case 5:x=2
break
case 8:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Du,w)},
O0(d){return this.bei(d)},
bei(d){var x=0,w=A.m(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j
var $async$O0=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:m={}
l=Date.now()
k=new A.aN(l,0,!1)
j=d==null
if(j)u=B.m.p(l)
else{l=J.S(d)
t=l.h(d,"sessao_id")
u=D.hH(t==null?l.h(d,"id"):t)}l=j?null:J.w(d,"respostas")
t=y.f
if(t.b(l)){d.toString
s=A.bX(t.a(J.w(d,"respostas")),y.N,y.z)}else s=B.bN
l=y.N
t=A.K(l,l)
for(r=s.gc0(s),r=r.gU(r);r.t();){q=r.gC(r)
p=q.a
q=q.b
q=q==null?null:B.b.q(J.a0(q))
t.n(0,p,q==null?"":q)}r=D.lc(j?null:J.w(d,"idx"))
q=v.d
q===$&&A.e()
o=B.m.K(r,0,q.e.length-1)
q=v.d
n=H.yd(B.d4,"Direito Penal",null,A.a([q.w+", "+q.geb()+", "+q.b],y.s),E.cec,V.FO,!1,null,null,null,B.u,"sortear",!1,v.d.e.length,!1,U.acK,B.u)
q=y.z
l=A.K(l,q)
if(!j)l.v(0,d)
l.n(0,"id",u)
l.n(0,"sessao_id",u)
r=j?null:J.w(d,"dataInicio")
if(r==null)r=j?null:J.w(d,"data_inicio")
l.n(0,"dataInicio",r==null?k.cd():r)
r=j?null:J.w(d,"data_inicio")
if(r==null)r=j?null:J.w(d,"dataInicio")
l.n(0,"data_inicio",r==null?k.cd():r)
l.n(0,"dataUltimoAcesso",k.cd())
l.n(0,"data_ultimo_acesso",k.cd())
r=v.d
l.n(0,"filtroAplicado",r.w+", "+r.geb()+", "+r.b+" \xb7 "+v.d.e.length+" quest\xf5es")
r=v.d
l.n(0,"filtro_aplicado",r.w+", "+r.geb()+", "+r.b+" \xb7 "+v.d.e.length+" quest\xf5es")
r=v.d.e
p=A.a2(r).i("ab<1,X<c,@>>")
r=A.I(new A.ab(r,C.eZV(),p),p.i("at.E"))
l.n(0,"questoes",r)
l.n(0,"respostas",t)
l.n(0,"idx",o)
r=j?null:J.w(d,"streak")
l.n(0,"streak",r==null?0:r)
l.n(0,"contexto","artigo_cp="+v.d.a)
l.n(0,"artigo_cp_numero",v.d.a)
l.n(0,"filtro",n.aJ())
l.n(0,"concluida",J.D(j?null:J.w(d,"concluida"),!0)&&t.a>=v.d.e.length)
l.n(0,"respondidas",t.a)
r=v.d.e
l.n(0,"acertos",new A.V(r,new C.dvJ(t),A.a2(r).i("V<1>")).gD(0))
m.a=l
v.Du(l)
l=v.c
l.toString
x=2
return A.b(A.af(l,!1).al(A.bn(new C.dvK(m,v,n,t,o),null,q)),$async$O0)
case 2:if(v.c!=null)v.o6()
return A.k(null,w)}})
return A.l($async$O0,w)},
Dt(d){return this.bR2(d)},
bR2(d){var x=0,w=A.m(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$Dt=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.avA()
x=3
return A.b(n.AF("APP_PRIME_FLASHCARDS_SESSOES"),$async$Dt)
case 3:m=f
l=d.h(0,"sessao_id")
k=D.hH(l==null?d.h(0,"id"):l)
l=A.a([d],y.t)
B.c.v(l,J.bM(m,new C.dvO(k)))
x=4
return A.b(n.Bc("APP_PRIME_FLASHCARDS_SESSOES",A.bV(l,0,A.cu(30,"count",y.S),y.P).bv(0)),$async$Dt)
case 4:s=n.gk6(0)
r=n.gXP()
if(s==null||r==null){x=1
break}u=6
x=9
return A.b(s.a3("flashcards_sessoes_historico").hC(A.a6(["sessao_id",k,"user_id",r,"data_inicio",d.h(0,"data_inicio"),"data_ultimo_acesso",d.h(0,"data_ultimo_acesso"),"query_string",d.h(0,"query_string"),"filtro_aplicado",d.h(0,"filtro_aplicado"),"cards_revisados",d.h(0,"cards_revisados"),"total_cards",d.h(0,"total_cards")],y.N,y.z),"sessao_id,user_id"),$async$Dt)
case 9:u=2
x=8
break
case 6:u=5
j=t.pop()
q=A.a3(j)
p=A.al(j)
x=8
break
case 5:x=2
break
case 8:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Dt,w)},
Zz(){return this.bdy()},
bdy(){var x=0,w=A.m(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Zz=A.i(function(a5,a6){if(a5===1)return A.j(a6,w)
for(;;)switch(x){case 0:a1={}
a2=Date.now()
a3=new A.aN(a2,0,!1)
a4=B.m.p(a2)
a2=v.d
a2===$&&A.e()
u=a2.geb()
t=v.d
t=A.a([t.w+", "+t.geb()+", "+t.b],y.s)
s=v.d.f.length
r=a3.cd()
q=a3.cd()
p=a3.cd()
o=a3.cd()
n=v.d
m=n.geb()
l=v.d
k=l.f.length
j=l.geb()
i=v.d
h=i.f.length
g=A.hV(2,i.w+", "+i.geb()+", "+i.b,B.aY,!1)
f=v.d
e=f.f.length
d=y.z
a0=A.a6(["id",a4,"sessao_id",a4,"dataInicio",r,"data_inicio",q,"dataUltimoAcesso",p,"data_ultimo_acesso",o,"filtroAplicado",n.w+", "+m+", "+n.b+" \xb7 "+k+" Cards","filtro_aplicado",l.w+", "+j+", "+l.b+" \xb7 "+h+" Cards","query_string","artigo_cp="+i.a+"&area=Direito Penal&tema="+g+"&limite="+e,"cardsRevisados",0,"cards_revisados",0,"totalCards",e,"total_cards",e,"compreendidos",0,"revisar",0,"concluida",!1,"artigo_cp_numero",f.a],y.N,d)
a1.a=a0
v.Dt(a0)
f=v.c
f.toString
x=2
return A.b(A.af(f,!1).al(A.bn(new C.dvF(a1,v,new G.r2("todos",null,"Direito Penal",a2.w+", "+u+", "+a2.b,t,B.u,s,!1,E.cxO,null,null,null)),null,d)),$async$Zz)
case 2:if(v.c!=null)v.o6()
return A.k(null,w)}})
return A.l($async$Zz,w)},
ZD(){var x=0,w=A.m(y.H),v=this,u
var $async$ZD=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.af(u,!1).al(A.bn(new C.dvG(v),null,y.z)),$async$ZD)
case 2:if(v.c!=null)v.o6()
return A.k(null,w)}})
return A.l($async$ZD,w)},
afb(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=A.r(22),s=A.r(22),r=A.r(22),q=A.ai(f.j(0.55),1),p=f.j(0.16),o=A.r(15)
o=A.v(u,A.am(h,f,u,u,u,27),B.h,u,u,new A.t(p,u,u,o,u,u,B.l),u,48,u,u,u,u,u,48)
p=A.a1(A.d(l,u,u,u,u,u,Q.wF,u,u,u),1)
x=f.j(0.16)
w=A.r(99)
v=y.p
return A.b3(!1,B.H,!0,t,A.aG(!1,s,!0,A.v(u,A.x(A.a([A.F(A.a([o,B.U,p,A.v(u,A.d(j,u,u,u,u,u,A.ae(u,u,f,u,u,u,u,u,u,u,u,12.5,u,u,B.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.h,u,u,new A.t(x,u,u,w,u,u,B.l),u,u,u,u,O.kJ,u,u,u)],v),B.i,u,B.d,B.e,0,u),B.av1,A.d(g,u,u,u,u,u,B.j8,u,u,u),B.z,A.d(k,u,u,u,u,u,E.eba,u,u,u),B.J,A.F(A.a([A.d(d,u,u,u,u,u,A.ae(u,u,f,u,u,u,u,u,u,u,u,u,u,u,B.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),P.j2,A.am(B.kM,f,u,u,u,18)],v),B.i,u,B.d,B.e,0,u)],v),B.n,u,B.d,B.e,0,B.j),B.h,u,u,new A.t(u,u,q,r,u,u,B.l),u,u,u,u,B.ee,u,u,u),u,!0,u,u,u,u,e,u,u,u,u,u,u,i,u,u,u,u,u,u,u),B.h,B.y,0,u,u,u,u,u,B.T)},
bDX(d,e,f,g,h){var x=null,w=A.r(16),v=A.r(16),u=A.am(e,d,x,x,x,x),t=A.d(h,x,x,x,x,x,B.bj,x,x,x)
return A.b3(!1,B.H,!0,w,A.is(!1,x,x,x,!0,x,x,x,!0,x,x,u,x,x,x,x,f,!1,x,x,new A.bl(v,B.A),x,x,A.d(g,x,x,x,x,x,x,x,x,x),x,t,B.kP,x),B.h,B.y,0,x,x,x,x,x,B.T)},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="concluida",h="respostas",g="data_ultimo_acesso",f="dataUltimoAcesso",e=y.p,d=A.a([],e)
for(x=k.r,w=y.S,x=A.bV(x,0,A.cu(5,"count",w),A.a2(x).c),v=x.$ti,x=new A.b9(x,x.gD(0),v.i("b9<at.E>")),u=y.f,v=v.i("at.E");x.t();){t=x.d
if(t==null)t=v.a(t)
s=J.S(t)
r=J.D(s.h(t,i),!0)?"Quest\xf5es conclu\xeddas":"Quest\xf5es em andamento"
q=s.h(t,"acertos")
if(typeof q=="number")q=B.k.aa(q)
else{q=q==null?j:B.b.q(J.a0(q))
q=A.bb(q==null?"":q,j)
if(q==null)q=0}p=s.h(t,"respondidas")
if(typeof p=="number")p=B.k.aa(p)
else{p=p==null?j:B.b.q(J.a0(p))
p=A.bb(p==null?"":p,j)
if(p==null)p=0}o=u.b(s.h(t,h))?J.aq(u.a(s.h(t,h))):0
o=Math.max(p,o)
p=s.h(t,g)
s=C.dNI(p==null?s.h(t,f):p)
p=new A.ao(16,16)
n=new A.ao(16,16)
m=A.am(B.nS,B.o,j,j,j,j)
r=A.d(r,j,j,j,j,j,B.bj,j,j,j)
d.push(new A.fK(A.is(!1,j,j,j,!0,j,j,j,!0,j,j,m,j,j,j,j,new C.dvR(k,t),!1,j,j,new A.bl(new A.aD(n,n,n,n),B.A),j,j,A.d(""+q+" acertos em "+A.n(o)+" respondidas \xb7 "+s,j,j,j,j,j,j,j,j,j),j,r,B.kP,j),B.T,!1,0,B.y,j,j,j,j,!0,B.h,B.H,new A.aD(p,p,p,p),j))}for(x=k.w,x=A.bV(x,0,A.cu(5,"count",w),A.a2(x).c),w=x.$ti,x=new A.b9(x,x.gD(0),w.i("b9<at.E>")),v=k.gawP(),w=w.i("at.E");x.t();){u=x.d
if(u==null)u=w.a(u)
t=J.S(u)
s=J.D(t.h(u,i),!0)?"Flashcards conclu\xeddos":"Flashcards revisados"
r=t.h(u,"compreendidos")
if(typeof r=="number")r=B.k.aa(r)
else{r=r==null?j:B.b.q(J.a0(r))
r=A.bb(r==null?"":r,j)
if(r==null)r=0}q=t.h(u,"revisar")
if(typeof q=="number")q=B.k.aa(q)
else{q=q==null?j:B.b.q(J.a0(q))
q=A.bb(q==null?"":q,j)
if(q==null)q=0}p=t.h(u,g)
u=C.dNI(p==null?t.h(u,f):p)
t=new A.ao(16,16)
p=new A.ao(16,16)
o=A.am(B.ms,B.cq,j,j,j,j)
s=A.d(s,j,j,j,j,j,B.bj,j,j,j)
d.push(new A.fK(A.is(!1,j,j,j,!0,j,j,j,!0,j,j,o,j,j,j,j,v,!1,j,j,new A.bl(new A.aD(p,p,p,p),B.A),j,j,A.d(""+r+" compreendidos \xb7 "+q+" para revisar \xb7 "+u,j,j,j,j,j,j,j,j,j),j,s,B.kP,j),B.T,!1,0,B.y,j,j,j,j,!0,B.h,B.H,new A.aD(t,t,t,t),j))}if(k.gSx()!=null){x=k.gSx()
x.toString
x=D.lc(J.w(x,"tentativas"))>0}else x=!1
if(x)d.push(k.bDX(B.an,B.co,k.gawU(),k.gaL6(),"Li\xe7\xe3o do artigo"))
x=A.F(A.a([new A.dV(new C.dvS(a0),"Voltar ao artigo",j),E.bbB],e),B.i,j,B.d,B.e,0,j)
w=k.d
w===$&&A.e()
w=A.d(w.geb()+" \xb7 C\xf3digo Penal\n"+k.d.b,j,j,j,j,j,F.axl,j,j,j)
v=B.an.j(0.12)
u=A.r(99)
t=A.ai(B.an.j(0.45),1)
x=A.a([x,new A.B(L.uC,w,j),B.a8,A.v(j,A.d(k.e?"Mesmo acervo das fun\xe7\xf5es Quest\xf5es, Flashcards e Li\xe7\xf5es":"Reserva embutida com os mesmos IDs do banco compartilhado",j,j,j,j,j,E.e3v,j,j,j),B.h,j,j,new A.t(v,j,t,u,j,j,B.l),j,j,j,L.uC,B.pb,j,j,j),B.aR,A.d9(new C.dvT(k)),M.lJ,E.epg,B.z],e)
if(k.f)x.push(T.fM)
else if(d.length===0)x.push(E.ewR)
else for(l=0;l<d.length;++l){w=A.a([d[l]],e)
if(l<d.length-1)w.push(B.a_)
B.c.v(x,w)}return A.bD(j,B.L,A.cp(!0,A.aP(new A.b6(E.aJK,A.bu(!0,j,x,j,j,W.DK,j,j,B.B,!1),j),j,j,j),B.W,!0),j,j,j)}}
var z=a.updateTypes(["aa<~>()","C(hE)","ux(A)","C(X<c,@>)","C(ll)","ll()","zr(A)","X<c,@>(hE)"])
C.dNJ.prototype={
$1(d){return B.b.aP(B.m.p(d),2,"0")},
$S:31}
C.dQq.prototype={
$2(d,e){return C.dNL(e).ad(0,C.dNL(d))},
$S:101}
C.dvN.prototype={
$0(){var x,w,v,u,t,s=this.a,r=this.b
s.d=J.avH(r.a,new C.dvL(s),new C.dvM(s))
s.e=r.b
r=this.c
x=J.S(r)
w=y.D
v=C.epP(w.a(x.h(r,1)),w.a(x.h(r,2)))
u=s.gbsg()
t=A.a2(v).i("V<1>")
v=A.I(new A.V(v,u,t),t.i("L.E"))
s.r=v
w=C.epP(w.a(x.h(r,3)),w.a(x.h(r,4)))
v=A.a2(w).i("V<1>")
w=A.I(new A.V(w,u,v),v.i("L.E"))
s.w=w
s.x=y.W.a(x.h(r,5))
s.f=!1},
$S:0}
C.dvL.prototype={
$1(d){return d.a===this.a.a.c},
$S:z+4}
C.dvM.prototype={
$0(){var x=this.a.d
x===$&&A.e()
return x},
$S:z+5}
C.dvP.prototype={
$1(d){var x=J.S(d),w=x.h(d,"sessao_id")
return D.hH(w==null?x.h(d,"id"):w)!==this.a},
$S:16}
C.dvJ.prototype={
$1(d){return this.a.h(0,d.a)===d.d},
$S:z+1}
C.dvK.prototype={
$1(d){var x,w=this,v=w.b
v.a.toString
x=v.d
x===$&&A.e()
return I.ayo(!1,B.o,H.bWr(new C.dvI(w.a,v),w.c,null,w.e,x.e,!0,!1,!0,w.d,null),"Quest\xf5es")},
$S:z+2}
C.dvI.prototype={
$3(d,e,f){var x,w,v=this.a,u=A.ci(v.a,y.N,y.z)
u.n(0,"respostas",d)
u.n(0,"idx",e)
u.n(0,"concluida",f)
u.n(0,"respondidas",d.a)
x=this.b
w=x.d
w===$&&A.e()
w=w.e
u.n(0,"acertos",new A.V(w,new C.dvH(d),A.a2(w).i("V<1>")).gD(0))
u.n(0,"dataUltimoAcesso",new A.aN(Date.now(),0,!1).cd())
u.n(0,"data_ultimo_acesso",new A.aN(Date.now(),0,!1).cd())
v.a=u
x.Du(u)},
$S:568}
C.dvH.prototype={
$1(d){return this.a.h(0,d.a)===d.d},
$S:z+1}
C.dvO.prototype={
$1(d){var x=J.S(d),w=x.h(d,"sessao_id")
return D.hH(w==null?x.h(d,"id"):w)!==this.a},
$S:16}
C.dvF.prototype={
$1(d){var x,w=this.b
w.a.toString
x=w.d
x===$&&A.e()
return I.ayo(!1,B.cq,G.e6G(new C.dvE(this.a,w),this.c,null,x.f),"Flashcards")},
$S:z+2}
C.dvE.prototype={
$4(d,e,f,g){var x=this.a,w=A.ci(x.a,y.N,y.z)
w.n(0,"cardsRevisados",d)
w.n(0,"cards_revisados",d)
w.n(0,"compreendidos",e)
w.n(0,"revisar",f)
w.n(0,"concluida",g)
w.n(0,"dataUltimoAcesso",new A.aN(Date.now(),0,!1).cd())
w.n(0,"data_ultimo_acesso",new A.aN(Date.now(),0,!1).cd())
x.a=w
this.b.Dt(w)},
$S:569}
C.dvG.prototype={
$1(d){var x=this.a,w=x.d
w===$&&A.e()
return new D.zr(w,x.gSx(),"Voltar ao artigo",null)},
$S:z+6}
C.dvR.prototype={
$0(){return this.a.O0(this.b)},
$S:0}
C.dvS.prototype={
$0(){return N.oI(this.a,null)},
$S:0}
C.dvT.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.e()
p=p.e.length
x=q.gbPR()
w=q.r
w=w.length===0?r:B.c.gN(w)
w=J.D(w==null?r:J.w(w,"concluida"),!1)?"Continuar quest\xf5es":"Come\xe7ar quest\xf5es"
x=q.afb(w,E.ffV,B.o,"Do conceitual ao aprofundamento, com coment\xe1rio da correta e de cada alternativa errada.",B.nS,new C.dvQ(q),""+p,x,"Quest\xf5es")
p=q.afb("Revisar flashcards",E.fhF,B.cq,"Vire o cart\xe3o, marque compreendido ou revisar e acompanhe sua nota.",B.ms,q.gawP(),""+q.d.f.length,q.gbPP(),"Flashcards")
w=q.d.r.d.length
v=q.gaL6()
u=q.gSx()
u=D.lc(u==null?r:J.w(u,"tentativas"))>0?"Refazer li\xe7\xe3o":"Come\xe7ar li\xe7\xe3o"
t=[x,p,q.afb(u,E.fhe,B.an,"Trilha Lei Seca com completar, ligar ideias, classificar, organizar e ca\xe7a-palavra.",B.co,q.gawU(),""+w+" exerc\xedcios",v,"Li\xe7\xe3o")]
if(e.b<760){q=y.p
p=A.a([],q)
for(s=0;s<3;++s){x=A.a([t[s]],q)
if(s<2)x.push(B.z)
B.c.v(p,x)}return A.x(p,B.i,r,B.d,B.e,0,B.j)}q=y.p
p=A.a([],q)
for(s=0;s<3;++s){x=A.a([new A.aQ(1,B.P,t[s],r)],q)
if(s<2)x.push(B.U)
B.c.v(p,x)}return A.F(p,B.n,r,B.d,B.e,0,r)},
$S:130}
C.dvQ.prototype={
$0(){var x=null,w=this.a,v=w.r
v=v.length===0?x:B.c.gN(v)
if(J.D(v==null?x:J.w(v,"concluida"),!1)){v=w.r
v=v.length===0?x:B.c.gN(v)}else v=x
return w.O0(v)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_1u,v=a._instance_0u
x(C,"eZV","eY1",7)
var u
w(u=C.aq9.prototype,"gbsg","bsh",3)
v(u,"gawP","Zz",0)
v(u,"gawU","ZD",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[C.dNJ,C.dvL,C.dvP,C.dvJ,C.dvK,C.dvI,C.dvH,C.dvO,C.dvF,C.dvE,C.dvG])
x(A.co,[C.dQq,C.dvT])
w(C.Sh,A.Q)
w(C.aq9,A.Z)
x(A.c7,[C.dvN,C.dvM,C.dvR,C.dvS,C.dvQ])})()
A.bm(b.typeUniverse,JSON.parse('{"Sh":{"Q":[],"h":[]},"aq9":{"Z":["Sh"]}}'))
var y=(function rtii(){var x=A.G
return{T:x("o<aa<@>>"),t:x("o<X<c,@>>"),s:x("o<c>"),p:x("o<h>"),D:x("O<X<c,@>>"),P:x("X<c,@>"),f:x("X<@,@>"),W:x("X<c,X<c,@>>"),q:x("+artigos,doBanco(O<ll>,C)"),N:x("c"),O:x("z<c>"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.aJK=new A.aE(0,980,0,1/0)
E.eli=new A.H("Praticar",null,F.awC,null,null,null,null,null,null,null,null)
E.bbB=new A.aQ(1,B.P,E.eli,null)
E.cec=x(["Conceitual"],y.s)
E.cxO=x(["conceitual"],y.s)
E.e3v=new A.u(!0,R.fO,null,null,null,null,12.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.eba=new A.u(!0,null,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.epg=new A.H("Seu hist\xf3rico neste artigo",null,B.jS,null,null,null,null,null,null,null,null)
E.ewR=new A.H("Nenhuma pr\xe1tica ainda. Sua nota e suas tentativas v\xe3o aparecer aqui.",null,B.j8,null,null,null,null,null,null,null,null)
E.ffV=new A.z("praticar-artigo-questoes",y.O)
E.fhe=new A.z("praticar-artigo-licao",y.O)
E.fhF=new A.z("praticar-artigo-flashcards",y.O)})()};
(a=>{a["zfI/E4Nq1F+TtwVBv0Hcg5yQ1pM="]=a.current})($__dart_deferred_initializers__);