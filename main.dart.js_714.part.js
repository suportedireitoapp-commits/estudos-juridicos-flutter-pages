((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,M,N,O,P,Q,R,S,T,C={
eJR(d){var x,w,v,u
for(x=D.aZo(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.a===d)return u}return null},
eI0(d){return A.a5(["id",d.a,"enunciado",d.b,"alternativas",d.c,"gabarito",d.d,"disciplina",d.e,"assunto",d.f,"tema",d.r,"nivel",d.w,"ano",d.x,"banca",d.y,"orgao",d.z,"prova",d.Q,"texto_associado",d.as,"imagem_url",d.at,"explicacao",d.ax,"incorrect_comment",d.ay,"segmento",d.db,"cargo",d.dx],y.N,y.z)},
dyV(d){var x=A.e6(D.hC(d)),w=x==null?null:x.hF()
if(w==null)return""
x=new C.dyW()
return A.n(x.$1(A.d8(w)))+"/"+A.n(x.$1(A.cB(w)))+"/"+A.cH(w)+" \xe0s "+A.n(x.$1(A.j5(w)))+":"+A.n(x.$1(A.kw(w)))},
dyY(d){var x=J.P(d),w=x.h(d,"data_ultimo_acesso")
if(w==null)w=x.h(d,"dataUltimoAcesso")
x=A.e6(D.hC(w==null?x.h(d,"data_inicio"):w))
return x==null?new A.aK(A.iu(0,0),0,!1):x},
eah(d,e){var x,w,v,u,t,s,r,q,p,o,n,m="sessao_id",l=y.N,k=y.P,j=A.H(l,k)
k=A.G(d,k)
B.c.v(k,e)
x=k.length
w=y.z
v=0
for(;v<k.length;k.length===x||(0,A.I)(k),++v){u=k[v]
t=J.P(u)
s=t.h(u,m)
t=s==null?t.h(u,"id"):s
r=t==null?null:B.b.q(J.a1(t))
if(r==null)r=""
if(r.length===0)continue
q=j.h(0,r)
t=q!=null
s=!0
if(t){p=C.dyY(u)
o=C.dyY(q)
n=p.a
if(n<=o.gdF())s=n===o.gdF()&&p.b>o.giD()}if(s){s=A.H(l,w)
if(t)s.v(0,q)
s.v(0,u)
s.m(0,"id",r)
s.m(0,m,r)
j.m(0,r,s)}}l=j.$ti.i("bp<2>")
l=A.G(new A.bp(j,l),l.i("J.E"))
B.c.b9(l,new C.dBA())
return l},
exM(d){return new C.R8(d,null)},
dyW:function dyW(){},
dBA:function dBA(){},
R8:function R8(d,e){this.c=d
this.a=e},
amW:function amW(d,e,f){var _=this
_.d=$
_.e=!1
_.f=!0
_.r=d
_.w=e
_.x=f
_.c=_.a=null},
di4:function di4(d,e,f){this.a=d
this.b=e
this.c=f},
di2:function di2(d){this.a=d},
di3:function di3(d){this.a=d},
di6:function di6(d){this.a=d},
di0:function di0(d){this.a=d},
di1:function di1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
di_:function di_(d,e){this.a=d
this.b=e},
dhZ:function dhZ(d){this.a=d},
di5:function di5(d){this.a=d},
dhX:function dhX(d,e,f){this.a=d
this.b=e
this.c=f},
dhW:function dhW(d,e){this.a=d
this.b=e},
dhY:function dhY(d){this.a=d},
di8:function di8(d,e){this.a=d
this.b=e},
di9:function di9(d){this.a=d},
dia:function dia(d){this.a=d},
di7:function di7(d){this.a=d}},E,D,G,U,H,I,K,V,W,L,F
J=c[1]
A=c[0]
B=c[2]
M=c[339]
N=c[242]
O=c[335]
P=c[336]
Q=c[334]
R=c[341]
S=c[330]
T=c[268]
C=a.updateHolder(c[80],C)
E=c[331]
D=c[115]
G=c[337]
U=c[333]
H=c[77]
I=c[78]
K=c[185]
V=c[332]
W=c[340]
L=c[338]
F=c[277]
C.R8.prototype={
K(){return new C.amW(B.bl,B.bl,S.vH)}}
C.amW.prototype={
a2(){var x,w=this
w.a7()
x=C.eJR(w.a.c)
w.d=x==null?B.c.gN(D.aZo()):x
w.nO()},
bnu(d){var x,w=J.P(d),v=D.kY(w.h(d,"artigo_cp_numero")),u=this.d
u===$&&A.f()
if(v===u.a)return!0
w=[w.h(d,"filtro_aplicado"),w.h(d,"filtroAplicado"),w.h(d,"contexto"),w.h(d,"query_string")]
x=new A.ab(w,D.ebE(),A.a2(w).i("ab<1,c>")).a3(0," ")
w=""+this.d.a
return B.b.k(x,"C\xf3digo Penal, "+("Art. "+w+"\xba"))||B.b.k(x,"artigo_cp="+w)},
nO(){var x=0,w=A.l(y.H),v,u=this,t,s,r
var $async$nO=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=D.aZo()
s=$.aro()
x=3
return A.b(A.ey(A.a([s.T9(t),s.A9("APP_PRIME_SESSOES_HISTORICO"),s.UE("questoes_sessoes_historico"),s.A9("APP_PRIME_FLASHCARDS_SESSOES"),s.UE("flashcards_sessoes_historico"),s.EX()],y.T),!1,y.z),$async$nO)
case 3:r=e
if(u.c==null){x=1
break}u.l(new C.di4(u,y.q.a(J.w(r,0)),r))
case 1:return A.j(v,w)}})
return A.k($async$nO,w)},
gRi(){var x=this.x,w=this.d
w===$&&A.f()
return J.w(x,w.r.a)},
gbKo(){var x,w,v,u,t,s,r="respostas",q=this.r,p=q.length===0?null:B.c.gN(q)
if(p==null)return this.f?"Carregando seu hist\xf3rico":"Voc\xea ainda n\xe3o fez quest\xf5es deste artigo"
q=J.P(p)
x=y.f
w=x.b(q.h(p,r))?A.bR(x.a(q.h(p,r)),y.N,y.z):B.bI
v=Math.max(D.kY(q.h(p,"respondidas")),w.gD(w))
u=D.kY(q.h(p,"acertos"))
t=v===0?0:B.l.ab(u*100/v)
s=J.B(q.h(p,"concluida"),!0)?"Nota":"Em andamento"
x=q.h(p,"data_ultimo_acesso")
return s+" "+t+"% \xb7 "+u+" de "+A.n(v)+" acertos \xb7 "+C.dyV(x==null?q.h(p,"dataUltimoAcesso"):x)},
gbKm(){var x,w,v,u,t,s=this.w,r=s.length===0?null:B.c.gN(s)
if(r==null)return this.f?"Carregando seu hist\xf3rico":"Voc\xea ainda n\xe3o revisou os flashcards deste artigo"
s=J.P(r)
x=s.h(r,"cards_revisados")
w=D.kY(x==null?s.h(r,"cardsRevisados"):x)
v=D.kY(s.h(r,"compreendidos"))
u=D.kY(s.h(r,"revisar"))
t=w===0?0:B.l.ab(v*100/w)
x=s.h(r,"data_ultimo_acesso")
return"Nota "+t+"% \xb7 "+v+" compreendidos \xb7 "+u+" para revisar \xb7 "+C.dyV(x==null?s.h(r,"dataUltimoAcesso"):x)},
gaIo(){var x,w,v,u,t="tentativas",s=this.gRi()
if(s==null||D.kY(J.w(s,t))===0)return this.f?"Carregando seu progresso":"Voc\xea ainda n\xe3o fez a li\xe7\xe3o deste artigo"
x=J.P(s)
w=D.kY(x.h(s,"melhor_pontuacao"))
v=D.kY(x.h(s,"estrelas"))
u=D.kY(x.h(s,t))
x=D.kY(x.h(s,t))===1?"":"s"
return"Melhor nota "+w+"% \xb7 "+v+" de 3 estrelas \xb7 "+u+" tentativa"+x},
CU(d){return this.bLv(d)},
bLv(a0){var x=0,w=A.l(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$CU=A.h(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:h=$.aro()
x=3
return A.b(h.A9("APP_PRIME_SESSOES_HISTORICO"),$async$CU)
case 3:g=a2
f=D.hC(a0.h(0,"sessao_id"))
e=A.a([a0],y.t)
B.c.v(e,J.bG(g,new C.di6(f)))
x=4
return A.b(h.AK("APP_PRIME_SESSOES_HISTORICO",A.c3(e,0,A.cw(30,"count",y.S),y.P).bp(0)),$async$CU)
case 4:s=h.gjM(0)
r=h.gWp()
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
return A.b(h.hc(A.a5(["sessao_id",f,"user_id",r,"data_inicio",e,"data_ultimo_acesso",o,"filtro_aplicado",n,"questoes",m,"respostas",l,"idx",k,"streak",j,"contexto",a0.h(0,"contexto")],y.N,y.z),"sessao_id,user_id"),$async$CU)
case 9:u=2
x=8
break
case 6:u=5
d=t.pop()
q=A.a0(d)
p=A.ak(d)
x=8
break
case 5:x=2
break
case 8:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$CU,w)},
Nc(d){return this.b9F(d)},
b9F(d){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j
var $async$Nc=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:m={}
l=Date.now()
k=new A.aK(l,0,!1)
j=d==null
if(j)u=B.m.n(l)
else{l=J.P(d)
t=l.h(d,"sessao_id")
u=D.hC(t==null?l.h(d,"id"):t)}l=j?null:J.w(d,"respostas")
t=y.f
if(t.b(l)){d.toString
s=A.bR(t.a(J.w(d,"respostas")),y.N,y.z)}else s=B.bI
l=y.N
t=A.H(l,l)
for(r=s.gbW(s),r=r.gS(r);r.t();){q=r.gC(r)
p=q.a
q=q.b
q=q==null?null:B.b.q(J.a1(q))
t.m(0,p,q==null?"":q)}r=D.kY(j?null:J.w(d,"idx"))
q=v.d
q===$&&A.f()
o=B.m.U(r,0,q.e.length-1)
q=v.d
n=I.xz(B.di,"Direito Penal",null,A.a(["C\xf3digo Penal, "+("Art. "+q.a+"\xba")+", "+q.b],y.s),E.c6T,V.Fw,!1,null,null,null,B.t,"sortear",!1,v.d.e.length,!1,U.abg,B.t)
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
p=A.a2(r).i("ab<1,V<c,@>>")
r=A.G(new A.ab(r,C.eJS(),p),p.i("at.E"))
l.m(0,"questoes",r)
l.m(0,"respostas",t)
l.m(0,"idx",o)
r=j?null:J.w(d,"streak")
l.m(0,"streak",r==null?0:r)
l.m(0,"contexto","artigo_cp="+v.d.a)
l.m(0,"artigo_cp_numero",v.d.a)
l.m(0,"filtro",n.aE())
l.m(0,"concluida",J.B(j?null:J.w(d,"concluida"),!0)&&t.a>=v.d.e.length)
l.m(0,"respondidas",t.a)
r=v.d.e
l.m(0,"acertos",new A.R(r,new C.di0(t),A.a2(r).i("R<1>")).gD(0))
m.a=l
v.CU(l)
l=v.c
l.toString
x=2
return A.b(A.ad(l,!1).ai(A.bi(new C.di1(m,v,n,t,o),null,q)),$async$Nc)
case 2:if(v.c!=null)v.nO()
return A.j(null,w)}})
return A.k($async$Nc,w)},
CT(d){return this.bLu(d)},
bLu(d){var x=0,w=A.l(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$CT=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=$.aro()
x=3
return A.b(n.A9("APP_PRIME_FLASHCARDS_SESSOES"),$async$CT)
case 3:m=f
l=d.h(0,"sessao_id")
k=D.hC(l==null?d.h(0,"id"):l)
l=A.a([d],y.t)
B.c.v(l,J.bG(m,new C.di5(k)))
x=4
return A.b(n.AK("APP_PRIME_FLASHCARDS_SESSOES",A.c3(l,0,A.cw(30,"count",y.S),y.P).bp(0)),$async$CT)
case 4:s=n.gjM(0)
r=n.gWp()
if(s==null||r==null){x=1
break}u=6
x=9
return A.b(s.a0("flashcards_sessoes_historico").hc(A.a5(["sessao_id",k,"user_id",r,"data_inicio",d.h(0,"data_inicio"),"data_ultimo_acesso",d.h(0,"data_ultimo_acesso"),"query_string",d.h(0,"query_string"),"filtro_aplicado",d.h(0,"filtro_aplicado"),"cards_revisados",d.h(0,"cards_revisados"),"total_cards",d.h(0,"total_cards")],y.N,y.z),"sessao_id,user_id"),$async$CT)
case 9:u=2
x=8
break
case 6:u=5
j=t.pop()
q=A.a0(j)
p=A.ak(j)
x=8
break
case 5:x=2
break
case 8:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$CT,w)},
Yc(){return this.b8W()},
b8W(){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Yc=A.h(function(d,a0){if(d===1)return A.i(a0,w)
for(;;)switch(x){case 0:h={}
g=Date.now()
f=new A.aK(g,0,!1)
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
v.CT(i)
l=v.c
l.toString
x=2
return A.b(A.ad(l,!1).ai(A.bi(new C.dhX(h,v,new H.qs("todos",null,"Direito Penal",g,u,B.t,t,!1,E.cq3,null,null,null)),null,j)),$async$Yc)
case 2:if(v.c!=null)v.nO()
return A.j(null,w)}})
return A.k($async$Yc,w)},
Yg(){var x=0,w=A.l(y.H),v=this,u
var $async$Yg=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ad(u,!1).ai(A.bi(new C.dhY(v),null,y.z)),$async$Yg)
case 2:if(v.c!=null)v.nO()
return A.j(null,w)}})
return A.k($async$Yg,w)},
adb(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=A.p(22),s=A.p(22),r=A.p(22),q=A.ah(f.j(0.55),1),p=f.j(0.16),o=A.p(15)
o=A.r(u,A.al(h,f,u,u,u,27),B.h,u,u,new A.u(p,u,u,o,u,u,B.k),u,48,u,u,u,u,u,48)
p=A.Z(A.d(l,u,u,u,u,u,Q.wA,u,u,u),1)
x=f.j(0.16)
w=A.p(99)
v=y.p
return A.aX(!1,B.H,!0,t,A.az(!1,s,!0,A.r(u,A.x(A.a([A.M(A.a([o,B.V,p,A.r(u,A.d(j,u,u,u,u,u,A.ae(u,u,f,u,u,u,u,u,u,u,u,12.5,u,u,B.p,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),B.h,u,u,new A.u(x,u,u,w,u,u,B.k),u,u,u,u,O.kv,u,u,u)],v),B.j,u,B.d,B.e,0,u,u),B.atC,A.d(g,u,u,u,u,u,B.iY,u,u,u),B.z,A.d(k,u,u,u,u,u,E.e1V,u,u,u),B.J,A.M(A.a([A.d(d,u,u,u,u,u,A.ae(u,u,f,u,u,u,u,u,u,u,u,u,u,u,B.p,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),P.iT,A.al(B.ll,f,u,u,u,18)],v),B.j,u,B.d,B.e,0,u,u)],v),B.n,u,B.d,B.e,0,B.i),B.h,u,u,new A.u(u,u,q,r,u,u,B.k),u,u,u,u,B.ek,u,u,u),u,!0,u,u,u,u,e,u,u,u,u,u,u,i,u,u,u,u,u,u,u),B.h,B.y,0,u,u,u,u,u,B.S)},
bz_(d,e,f,g,h){var x=null,w=A.p(16),v=A.p(16),u=A.al(e,d,x,x,x,x),t=A.d(h,x,x,x,x,x,B.bh,x,x,x)
return A.aX(!1,B.H,!0,w,A.hZ(!1,x,x,x,!0,x,x,x,!0,x,x,u,x,x,x,x,f,!1,x,x,new A.bd(v,B.A),x,x,A.d(g,x,x,x,x,x,x,x,x,x),x,t,B.kF,x),B.h,B.y,0,x,x,x,x,x,B.S)},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="concluida",h="respostas",g="data_ultimo_acesso",f="dataUltimoAcesso",e=y.p,d=A.a([],e)
for(x=k.r,w=y.S,x=A.c3(x,0,A.cw(5,"count",w),A.a2(x).c),v=x.$ti,x=new A.bk(x,x.gD(0),v.i("bk<at.E>")),u=y.f,v=v.i("at.E");x.t();){t=x.d
if(t==null)t=v.a(t)
s=J.P(t)
r=J.B(s.h(t,i),!0)?"Quest\xf5es conclu\xeddas":"Quest\xf5es em andamento"
q=s.h(t,"acertos")
if(typeof q=="number")q=B.l.a8(q)
else{q=q==null?j:B.b.q(J.a1(q))
q=A.b8(q==null?"":q,j)
if(q==null)q=0}p=s.h(t,"respondidas")
if(typeof p=="number")p=B.l.a8(p)
else{p=p==null?j:B.b.q(J.a1(p))
p=A.b8(p==null?"":p,j)
if(p==null)p=0}o=u.b(s.h(t,h))?J.aq(u.a(s.h(t,h))):0
o=Math.max(p,o)
p=s.h(t,g)
s=C.dyV(p==null?s.h(t,f):p)
p=new A.ap(16,16)
n=new A.ap(16,16)
m=A.al(B.nB,B.o,j,j,j,j)
r=A.d(r,j,j,j,j,j,B.bh,j,j,j)
d.push(new A.fZ(A.hZ(!1,j,j,j,!0,j,j,j,!0,j,j,m,j,j,j,j,new C.di8(k,t),!1,j,j,new A.bd(new A.ay(n,n,n,n),B.A),j,j,A.d(""+q+" acertos em "+A.n(o)+" respondidas \xb7 "+s,j,j,j,j,j,j,j,j,j),j,r,B.kF,j),B.S,!1,0,B.y,j,j,j,j,!0,B.h,B.H,new A.ay(p,p,p,p),j))}for(x=k.w,x=A.c3(x,0,A.cw(5,"count",w),A.a2(x).c),w=x.$ti,x=new A.bk(x,x.gD(0),w.i("bk<at.E>")),v=k.gaur(),w=w.i("at.E");x.t();){u=x.d
if(u==null)u=w.a(u)
t=J.P(u)
s=J.B(t.h(u,i),!0)?"Flashcards conclu\xeddos":"Flashcards revisados"
r=t.h(u,"compreendidos")
if(typeof r=="number")r=B.l.a8(r)
else{r=r==null?j:B.b.q(J.a1(r))
r=A.b8(r==null?"":r,j)
if(r==null)r=0}q=t.h(u,"revisar")
if(typeof q=="number")q=B.l.a8(q)
else{q=q==null?j:B.b.q(J.a1(q))
q=A.b8(q==null?"":q,j)
if(q==null)q=0}p=t.h(u,g)
u=C.dyV(p==null?t.h(u,f):p)
t=new A.ap(16,16)
p=new A.ap(16,16)
o=A.al(B.mh,F.cp,j,j,j,j)
s=A.d(s,j,j,j,j,j,B.bh,j,j,j)
d.push(new A.fZ(A.hZ(!1,j,j,j,!0,j,j,j,!0,j,j,o,j,j,j,j,v,!1,j,j,new A.bd(new A.ay(p,p,p,p),B.A),j,j,A.d(""+r+" compreendidos \xb7 "+q+" para revisar \xb7 "+u,j,j,j,j,j,j,j,j,j),j,s,B.kF,j),B.S,!1,0,B.y,j,j,j,j,!0,B.h,B.H,new A.ay(t,t,t,t),j))}if(k.gRi()!=null){x=k.gRi()
x.toString
x=D.kY(J.w(x,"tentativas"))>0}else x=!1
if(x)d.push(k.bz_(B.aj,B.ck,k.gauw(),k.gaIo(),"Li\xe7\xe3o do artigo"))
x=A.M(A.a([new A.dL(new C.di9(a0),"Voltar ao artigo",j),E.b7H],e),B.j,j,B.d,B.e,0,j,j)
w=k.d
w===$&&A.f()
w=A.d("Art. "+w.a+"\xba \xb7 C\xf3digo Penal\n"+w.b,j,j,j,j,j,G.avS,j,j,j)
v=B.aj.j(0.12)
u=A.p(99)
t=A.ah(B.aj.j(0.45),1)
x=A.a([x,new A.C(L.us,w,j),B.a7,A.r(j,A.d(k.e?"Mesmo acervo das fun\xe7\xf5es Quest\xf5es, Flashcards e Li\xe7\xf5es":"Reserva embutida com os mesmos IDs do banco compartilhado",j,j,j,j,j,E.dVh,j,j,j),B.h,j,j,new A.u(v,j,t,u,j,j,B.k),j,j,j,L.us,B.oU,j,j,j),B.aE,A.dn(new C.dia(k)),M.lI,E.efW,B.z],e)
if(k.f)x.push(T.fD)
else if(d.length===0)x.push(E.enr)
else for(l=0;l<d.length;++l){w=A.a([d[l]],e)
if(l<d.length-1)w.push(B.X)
B.c.v(x,w)}return A.bx(j,B.L,A.cg(!0,A.aR(new A.b4(E.aHZ,A.bo(!0,j,x,j,j,W.Du,j,j,B.B,!1),j),j,j,j),B.W,!0),j,j,j)}}
var z=a.updateTypes(["a9<~>()","A(hk)","tZ(D)","A(V<c,@>)","A(lu)","lu()","BM(D)","V<c,@>(hk)"])
C.dyW.prototype={
$1(d){return B.b.aN(B.m.n(d),2,"0")},
$S:32}
C.dBA.prototype={
$2(d,e){return C.dyY(e).ac(0,C.dyY(d))},
$S:111}
C.di4.prototype={
$0(){var x,w,v,u,t,s=this.a,r=this.b
s.d=J.arw(r.a,new C.di2(s),new C.di3(s))
s.e=r.b
r=this.c
x=J.P(r)
w=y.D
v=C.eah(w.a(x.h(r,1)),w.a(x.h(r,2)))
u=s.gbnt()
t=A.a2(v).i("R<1>")
v=A.G(new A.R(v,u,t),t.i("J.E"))
s.r=v
w=C.eah(w.a(x.h(r,3)),w.a(x.h(r,4)))
v=A.a2(w).i("R<1>")
w=A.G(new A.R(w,u,v),v.i("J.E"))
s.w=w
s.x=y.W.a(x.h(r,5))
s.f=!1},
$S:0}
C.di2.prototype={
$1(d){return d.a===this.a.a.c},
$S:z+4}
C.di3.prototype={
$0(){var x=this.a.d
x===$&&A.f()
return x},
$S:z+5}
C.di6.prototype={
$1(d){var x=J.P(d),w=x.h(d,"sessao_id")
return D.hC(w==null?x.h(d,"id"):w)!==this.a},
$S:15}
C.di0.prototype={
$1(d){return this.a.h(0,d.a)===d.d},
$S:z+1}
C.di1.prototype={
$1(d){var x,w=this,v=w.b
v.a.toString
x=v.d
x===$&&A.f()
return K.atS(!1,B.o,I.bOc(new C.di_(w.a,v),w.c,null,w.e,x.e,!0,!1,!0,w.d,null),"Quest\xf5es")},
$S:z+2}
C.di_.prototype={
$3(d,e,f){var x,w,v=this.a,u=A.c9(v.a,y.N,y.z)
u.m(0,"respostas",d)
u.m(0,"idx",e)
u.m(0,"concluida",f)
u.m(0,"respondidas",d.a)
x=this.b
w=x.d
w===$&&A.f()
w=w.e
u.m(0,"acertos",new A.R(w,new C.dhZ(d),A.a2(w).i("R<1>")).gD(0))
u.m(0,"dataUltimoAcesso",new A.aK(Date.now(),0,!1).c4())
u.m(0,"data_ultimo_acesso",new A.aK(Date.now(),0,!1).c4())
v.a=u
x.CU(u)},
$S:381}
C.dhZ.prototype={
$1(d){return this.a.h(0,d.a)===d.d},
$S:z+1}
C.di5.prototype={
$1(d){var x=J.P(d),w=x.h(d,"sessao_id")
return D.hC(w==null?x.h(d,"id"):w)!==this.a},
$S:15}
C.dhX.prototype={
$1(d){var x,w=this.b
w.a.toString
x=w.d
x===$&&A.f()
return K.atS(!1,F.cp,H.dSt(new C.dhW(this.a,w),this.c,null,x.f),"Flashcards")},
$S:z+2}
C.dhW.prototype={
$4(d,e,f,g){var x=this.a,w=A.c9(x.a,y.N,y.z)
w.m(0,"cardsRevisados",d)
w.m(0,"cards_revisados",d)
w.m(0,"compreendidos",e)
w.m(0,"revisar",f)
w.m(0,"concluida",g)
w.m(0,"dataUltimoAcesso",new A.aK(Date.now(),0,!1).c4())
w.m(0,"data_ultimo_acesso",new A.aK(Date.now(),0,!1).c4())
x.a=w
this.b.CT(w)},
$S:380}
C.dhY.prototype={
$1(d){var x=this.a,w=x.d
w===$&&A.f()
return new D.BM(w,x.gRi(),"Voltar ao artigo",null)},
$S:z+6}
C.di8.prototype={
$0(){return this.a.Nc(this.b)},
$S:0}
C.di9.prototype={
$0(){return N.ob(this.a,null)},
$S:0}
C.dia.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=this.a,p=q.d
p===$&&A.f()
p=p.e.length
x=q.gbKo()
w=q.r
w=w.length===0?r:B.c.gN(w)
w=J.B(w==null?r:J.w(w,"concluida"),!1)?"Continuar quest\xf5es":"Come\xe7ar quest\xf5es"
x=q.adb(w,E.f6a,B.o,"Do conceitual ao aprofundamento, com coment\xe1rio da correta e de cada alternativa errada.",B.nB,new C.di7(q),""+p,x,"Quest\xf5es")
p=q.adb("Revisar flashcards",E.f7R,F.cp,"Vire o cart\xe3o, marque compreendido ou revisar e acompanhe sua nota.",B.mh,q.gaur(),""+q.d.f.length,q.gbKm(),"Flashcards")
w=q.d.r.d.length
v=q.gaIo()
u=q.gRi()
u=D.kY(u==null?r:J.w(u,"tentativas"))>0?"Refazer li\xe7\xe3o":"Come\xe7ar li\xe7\xe3o"
t=[x,p,q.adb(u,E.f7s,B.aj,"Trilha Lei Seca com completar, ligar ideias, classificar, organizar e ca\xe7a-palavra.",B.ck,q.gauw(),""+w+" exerc\xedcios",v,"Li\xe7\xe3o")]
if(e.b<760){q=y.p
p=A.a([],q)
for(s=0;s<3;++s){x=A.a([t[s]],q)
if(s<2)x.push(B.z)
B.c.v(p,x)}return A.x(p,B.j,r,B.d,B.e,0,B.i)}q=y.p
p=A.a([],q)
for(s=0;s<3;++s){x=A.a([new A.aO(1,B.P,t[s],r)],q)
if(s<2)x.push(B.V)
B.c.v(p,x)}return A.M(p,B.n,r,B.d,B.e,0,r,r)},
$S:129}
C.di7.prototype={
$0(){var x=null,w=this.a,v=w.r
v=v.length===0?x:B.c.gN(v)
if(J.B(v==null?x:J.w(v,"concluida"),!1)){v=w.r
v=v.length===0?x:B.c.gN(v)}else v=x
return w.Nc(v)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_1u,v=a._instance_0u
x(C,"eJS","eI0",7)
var u
w(u=C.amW.prototype,"gbnt","bnu",3)
v(u,"gaur","Yc",0)
v(u,"gauw","Yg",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bY,[C.dyW,C.di2,C.di6,C.di0,C.di1,C.di_,C.dhZ,C.di5,C.dhX,C.dhW,C.dhY])
x(A.cK,[C.dBA,C.dia])
w(C.R8,A.X)
w(C.amW,A.a7)
x(A.ck,[C.di4,C.di3,C.di8,C.di9,C.di7])})()
A.bF(b.typeUniverse,JSON.parse('{"R8":{"X":[],"m":[]},"amW":{"a7":["R8"]}}'))
var y=(function rtii(){var x=A.K
return{T:x("q<a9<@>>"),t:x("q<V<c,@>>"),s:x("q<c>"),p:x("q<m>"),D:x("L<V<c,@>>"),P:x("V<c,@>"),f:x("V<@,@>"),W:x("V<c,V<c,@>>"),q:x("+artigos,doBanco(L<lu>,A)"),N:x("c"),O:x("z<c>"),z:x("@"),S:x("o"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.aHZ=new A.aC(0,980,0,1/0)
E.ebX=new A.E("Praticar",null,G.avb,null,null,null,null,null,null,null,null)
E.b7H=new A.aO(1,B.P,E.ebX,null)
E.c6T=x(["Conceitual"],y.s)
E.cq3=x(["conceitual"],y.s)
E.dVh=new A.t(!0,R.fG,null,null,null,null,12.5,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.e1V=new A.t(!0,null,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.efW=new A.E("Seu hist\xf3rico neste artigo",null,B.iZ,null,null,null,null,null,null,null,null)
E.enr=new A.E("Nenhuma pr\xe1tica ainda. Sua nota e suas tentativas v\xe3o aparecer aqui.",null,B.iY,null,null,null,null,null,null,null,null)
E.f6a=new A.z("praticar-artigo-questoes",y.O)
E.f7s=new A.z("praticar-artigo-licao",y.O)
E.f7R=new A.z("praticar-artigo-flashcards",y.O)})()};
(a=>{a["sJsxbvPS7sE4V99ZntByakQ3EjQ="]=a.current})($__dart_deferred_initializers__);