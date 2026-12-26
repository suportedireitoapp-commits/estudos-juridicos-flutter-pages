((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,P,Q,R,S,T,U,V,W,H,X,Y,Z,A_,I,C={
e9L(d,e){if(e<=0||d.a===0)return!1
if(d.k(0,e-1))return!0
return new A.V(d,new C.dTW(e),A.N(d).i("V<1>")).gD(0)/e>=0.9},
eiN(d){var w,v,u,t,s,r=x.g.a(d.h(0,"cenas_concluidas"))
if(r==null)r=[]
w=x._
v=A.cw(new A.ed(J.bI(r,new C.bEu(),x.u),w),w.i("L.E"))
w=A.c9(d.h(0,"total_cenas"))
u=w==null?null:B.k.aa(w)
if(u==null)u=0
r=d.h(0,"boletim_id")
r=A.n(r==null?"":r)
w=A.c9(d.h(0,"cena_atual"))
w=w==null?null:B.k.aa(w)
if(w==null)w=0
t=J.D(d.h(0,"completo"),!0)||C.e9L(v,u)
s=d.h(0,"atualizado_em")
return new C.rs(r,w,u,v,t,A.ej(A.n(s==null?"":s)))},
b5o(){var w=0,v=A.m(x.m),u,t,s,r,q,p,o,n,m,l,k,j
var $async$b5o=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:k=A
j=J
w=3
return A.b(A.bj(),$async$b5o)
case 3:l=k.bh(j.w(e.a,"boletins_progresso_v1"))
if(l==null||l.length===0){u=A.K(x.N,x.k)
w=1
break}try{q=x.f
p=x.N
o=x.z
t=J.cL(q.a(B.R.bx(0,l,null)),p,o)
s=A.K(p,x.k)
for(n=J.dw(t),n=n.gU(n);n.t();){r=n.gC(n)
J.bv(s,r.a,C.eiN(J.cL(q.a(r.b),p,o)))}u=s
w=1
break}catch(i){u=A.K(x.N,x.k)
w=1
break}case 1:return A.k(u,v)}})
return A.l($async$b5o,v)},
auf(d){var w=0,v=A.m(x.H),u,t,s,r,q,p
var $async$auf=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.bj(),$async$auf)
case 2:q=f
p=J.kw(J.hI(d))
B.c.bh(p,new C.dP1())
u=A.K(x.N,x.P)
for(t=A.bV(p,0,A.cu(200,"count",x.S),A.a2(p).c),s=t.$ti,t=new A.b9(t,t.gD(0),s.i("b9<at.E>")),s=s.i("at.E");t.t();){r=t.d
if(r==null)r=s.a(r)
u.n(0,r.a,r.aJ())}w=3
return A.b(q.aW("String","boletins_progresso_v1",B.R.bn(u,null)),$async$auf)
case 3:return A.k(null,v)}})
return A.l($async$auf,v)},
Vu(){var w=0,v=A.m(x.m),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Vu=A.i(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.b5o(),$async$Vu)
case 3:a4=a7
t=5
g=$.b5().b
g===$&&A.e()
r=g
g=r.gaO().e.a
q=g==null?null:g.r
if(q==null){u=a4
w=1
break}w=8
return A.b(r.a3("boletim_progresso").aB(0,"boletim_id,cena_atual,total_cenas,cenas_concluidas,completo,atualizado_em").ab("user_id",q.a).cl(0,"atualizado_em",!1).bH(200),$async$Vu)
case 8:p=a7
for(g=J.fx(p,x.f),f=J.ag(g.a),g=g.$ti,e=new A.he(f,g.i("he<1>")),g=g.c,d=x.N,a0=x.z;e.t();){o=g.a(f.gC(f))
n=C.eiN(J.cL(o,d,a0))
if(n.a.length===0)continue
a1=n.a
a2=J.w(a4,n.a)
a2=a2==null?null:a2.aWT(n)
if(a2==null)a2=n
J.bv(a4,a1,a2)}w=9
return A.b(A.Di(),$async$Vu)
case 9:m=a7
for(g=m.b,g=g.gU(g);g.t();){l=g.gC(g)
if(!J.xL(l,"boletim-visto:"))continue
k=J.a5B(l,14)
j=J.w(a4,k)
if(j!=null&&!j.e)J.bv(a4,k,new C.rs(k,j.b,j.c,j.d,!0,j.f))
else if(j==null)J.bv(a4,k,new C.rs(k,0,0,B.Tj,!0,null))}w=10
return A.b(C.auf(a4),$async$Vu)
case 10:t=2
w=7
break
case 5:t=4
a5=s.pop()
i=A.a3(a5)
h=A.al(a5)
w=7
break
case 4:w=2
break
case 7:u=a4
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Vu,v)},
a4Z(a0){var w=0,v=A.m(x.k),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a4Z=A.i(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.b5o(),$async$a4Z)
case 3:j=a2
i=a0.a
h=J.S(j)
g=h.h(j,i)
f=g==null?null:g.aWT(a0)
e=f==null?a0:f
h.n(j,i,e)
w=4
return A.b(C.auf(j),$async$a4Z)
case 4:w=e.e?5:6
break
case 5:w=7
return A.b(A.A6(B.r,A.dZ(["boletim-visto:"+i,"boletim:"+i,"boletim-aviso:"+i],x.N),!1),$async$a4Z)
case 7:case 6:t=9
i=$.b5().b
i===$&&A.e()
r=i
i=r.gaO().e.a
q=i==null?null:i.r
if(q==null){u=e
w=1
break}i=r.a3("boletim_progresso")
h=q.a
g=e.a
n=e.b
m=e.c
l=e.d
l=A.I(l,A.N(l).c)
B.c.ek(l)
w=12
return A.b(i.hC(A.a6(["user_id",h,"boletim_id",g,"cena_atual",n,"total_cenas",m,"cenas_concluidas",l,"completo",e.e,"atualizado_em",new A.aN(Date.now(),0,!1).d4().cd()],x.N,x.C),"user_id,boletim_id"),$async$a4Z)
case 12:t=2
w=11
break
case 9:t=8
d=s.pop()
p=A.a3(d)
o=A.al(d)
w=11
break
case 8:w=2
break
case 11:u=e
w=1
break
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a4Z,v)},
dTW:function dTW(d){this.a=d},
rs:function rs(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bEu:function bEu(){},
dP1:function dP1(){},
f1C(d){if(d<=0)return B.bf
return A.cI(0,0,B.k.a6(B.k.K(d,8,60)*1000),0,0)},
eZE(d,e){var w,v=B.dA.a8(0,B.k.K(e,0,1))
switch(B.m.a2(d,4)){case 0:w=D.aCm
break
case 1:w=D.aCu
break
case 2:w=D.aCo
break
default:w=D.aCg
break}return A.edG(w,new A.ep(-w.a,-w.b),v)},
e9S(d){var w
switch(C.xH(d)){case"noticias":w="assets/images/boletins/capa-abertura-noticias.webp"
break
case"concursos":w="assets/images/boletins/capa-abertura-concursos.webp"
break
default:w="assets/images/boletins/capa-abertura-leis.webp"
break}return w},
f1g(d,e){var w,v,u,t=A.ej(e+"T12:00:00")
if(t==null)t=new A.aN(Date.now(),0,!1)
w=A.as(x.N)
for(v=13;v>=0;--v){u=t.eI(0-864e8*v)
w.E(0,""+A.cW(u)+"-"+B.b.aP(B.m.p(A.cO(u)),2,"0")+"-"+B.b.aP(B.m.p(A.dk(u)),2,"0"))}w.v(0,new A.V(d,new C.dWf(e),A.N(d).i("V<1>")))
w=A.I(w,w.$ti.c)
B.c.bh(w,new C.dWg())
return w},
f9d(d,e){var w=d==="todos"?B.vF:A.a([d],x.T),v=A.a2(w).i("V<1>")
v=A.I(new A.V(w,new C.e24(e),v),v.i("L.E"))
return v},
xH(d){var w
switch(d==null?null:B.b.q(d)){case"noticias":w="noticias"
break
case"concursos":w="concursos"
break
default:w="juridico"
break}return w},
vO(d){var w
switch(C.xH(d)){case"noticias":w=B.xX
break
case"concursos":w=B.bl
break
default:w=B.ea
break}return w},
eaS(d){var w
switch(C.xH(d)){case"noticias":w="Boletim de Not\xedcias"
break
case"concursos":w="Boletim de Concursos"
break
default:w="Boletim de Leis"
break}return w},
euw(d,e){var w
switch(C.xH(d)){case"noticias":w=e===1?"1 not\xedcia":""+e+" not\xedcias"
break
case"concursos":w=e===1?"1 concurso":""+e+" concursos"
break
default:w=e===1?"1 norma":""+e+" normas"
break}return w},
f88(d){var w
switch(C.xH(d)){case"noticias":w="PR\xd3XIMA NOT\xcdCIA"
break
case"concursos":w="PR\xd3XIMO CONCURSO"
break
default:w="PR\xd3XIMA LEI"
break}return w},
b6K(d){var w
switch(C.xH(d)){case"noticias":w="21h"
break
case"concursos":w="20h"
break
default:w="9h"
break}return w},
f_T(d,e,f){var w=A.a2(d)
w=A.eW(new A.eT(new A.V(d,new C.dUD(),w.i("V<1>")),new C.dUE(),w.i("eT<1,c>")))
if(w==null)if(B.b.S(e,"http"))w=e
else w=C.xH(f)==="noticias"?y.h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/capa-juridico.webp"
return w},
jz(d){var w=d==null?null:B.b.q(J.a0(d))
return w==null?"":w},
eoF(d,e){var w,v=B.b.q(A.a5(d,"#",""))
if(v.length===6){w=A.bb("FF"+v,16)
if(w!=null)return A.dA(w)}return e},
eW1(d){var w,v,u
if(!B.b.S(d,"http"))return null
w=A.jT(d)
v=w==null?null:B.b.cD(w.gl2(w),A.U("^www\\.",!0,!1,!1,!1),"")
u=B.c.gN((v==null?"":v).split("."))
if(u.length===0)return null
return u[0].toUpperCase()+B.b.aC(u,1)},
ep9(d){var w=A.ej(d+"T12:00:00")
if(w==null)return d
return D.agj[A.mY(w)-1]+", "+B.b.aP(B.m.p(A.dk(w)),2,"0")+" de "+A0.zd[A.cO(w)-1]},
b57(){var w=new A.aN(Date.now(),0,!1).d4().eI(-108e8)
return""+A.cW(w)+"-"+B.b.aP(B.m.p(A.cO(w)),2,"0")+"-"+B.b.aP(B.m.p(A.dk(w)),2,"0")},
emg(d,e){var w,v,u,t=C.jz(d.h(0,"thumbnail_url")),s=d.h(0,"id"),r=C.xH(C.jz(d.h(0,"tipo")).length===0?e:C.jz(d.h(0,"tipo"))),q=C.jz(d.h(0,"data_ref")),p=C.jz(d.h(0,"titulo")),o=C.jz(d.h(0,"subtitulo")),n=C.jz(d.h(0,"status")).length===0?"pronto":C.jz(d.h(0,"status")),m=A.c9(d.h(0,"duracao_s"))
m=m==null?null:B.k.aa(m)
if(m==null)m=0
w=t.length===0?"":A.le(t)
v=C.jz(d.h(0,"youtube_url"))
u=x.g.a(d.h(0,"roteiro_json"))
if(u==null)u=[]
u=J.fx(u,x.f)
u=A.eU(u,new C.c3W(),u.$ti.i("L.E"),x.y)
u=A.I(u,A.N(u).i("L.E"))
return new C.n9(s,q,p,o,n,m,w,u,r,v,!1)},
emm(d){var w,v,u="autor_nome"
C.jz(d.h(0,"id"))
w=C.jz(d.h(0,u)).length===0?"Usu\xe1rio":C.jz(d.h(0,u))
v=C.jz(d.h(0,"texto"))
C.jz(d.h(0,"created_at"))
return new C.Tf(w,v)},
dWf:function dWf(d){this.a=d},
dWg:function dWg(){},
e24:function e24(d){this.a=d},
dUD:function dUD(){},
dUE:function dUE(){},
o8:function o8(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o},
n9:function n9(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
c3W:function c3W(){},
c3X:function c3X(){},
Tf:function Tf(d,e){this.b=d
this.c=e},
zg:function zg(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
apn:function apn(d,e){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.w=!0
_.z=_.y=_.x=!1
_.c=_.a=null},
d2u:function d2u(d){this.a=d},
d2v:function d2v(){},
d2l:function d2l(d){this.a=d},
d2k:function d2k(d,e){this.a=d
this.b=e},
d2m:function d2m(d){this.a=d},
d2n:function d2n(d,e){this.a=d
this.b=e},
d2j:function d2j(){},
d2o:function d2o(){},
d2p:function d2p(){},
d2q:function d2q(){},
d2r:function d2r(d,e){this.a=d
this.b=e},
d2s:function d2s(d,e){this.a=d
this.b=e},
d2t:function d2t(d){this.a=d},
d2g:function d2g(){},
d2h:function d2h(){},
d2i:function d2i(){},
d1W:function d1W(d,e){this.a=d
this.b=e},
d1Z:function d1Z(d,e,f){this.a=d
this.b=e
this.c=f},
d2_:function d2_(d){this.a=d},
d1Y:function d1Y(d){this.a=d},
d20:function d20(d){this.a=d},
d1X:function d1X(d,e){this.a=d
this.b=e},
d2c:function d2c(){},
d2d:function d2d(d){this.a=d},
d2f:function d2f(d,e){this.a=d
this.b=e},
d2e:function d2e(d,e){this.a=d
this.b=e},
d21:function d21(){},
d22:function d22(){},
d23:function d23(){},
d25:function d25(d,e){this.a=d
this.b=e},
d24:function d24(d){this.a=d},
d28:function d28(){},
d29:function d29(){},
d2b:function d2b(){},
d2a:function d2a(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d27:function d27(d,e){this.a=d
this.b=e},
d26:function d26(d,e){this.a=d
this.b=e},
d2w:function d2w(){},
amC:function amC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amD:function amD(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.w=_.r=$
_.x=!1
_.y=!0
_.Q=_.z=!1
_.as=0
_.at=g
_.ax=!0
_.ch=_.ay=!1
_.CW=null
_.cx=0
_.cy=-1
_.dy=_.dx=_.db=null
_.fr=h
_.fx=i
_.eD$=j
_.bX$=k
_.c=_.a=null},
cFL:function cFL(d,e){this.a=d
this.b=e},
cFK:function cFK(){},
cG0:function cG0(d){this.a=d},
cG_:function cG_(d){this.a=d},
cFN:function cFN(d){this.a=d},
cFO:function cFO(d){this.a=d},
cFM:function cFM(d){this.a=d},
cFy:function cFy(d){this.a=d},
cFx:function cFx(d){this.a=d},
cFP:function cFP(d,e){this.a=d
this.b=e},
cFC:function cFC(d){this.a=d},
cFJ:function cFJ(d,e,f){this.a=d
this.b=e
this.c=f},
cFz:function cFz(d,e){this.a=d
this.b=e},
cFA:function cFA(d,e){this.a=d
this.b=e},
cFB:function cFB(d,e){this.a=d
this.b=e},
cFw:function cFw(d){this.a=d},
cFv:function cFv(d){this.a=d},
cFu:function cFu(d){this.a=d},
cFE:function cFE(){},
cFF:function cFF(){},
cFG:function cFG(d,e){this.a=d
this.b=e},
cFI:function cFI(){},
cFH:function cFH(){},
cFD:function cFD(){},
cFQ:function cFQ(d){this.a=d},
cFR:function cFR(){},
cFS:function cFS(){},
cFT:function cFT(){},
cFU:function cFU(d){this.a=d},
cFV:function cFV(d){this.a=d},
cFW:function cFW(d){this.a=d},
cFX:function cFX(d){this.a=d},
cFY:function cFY(d,e){this.a=d
this.b=e},
cFZ:function cFZ(d,e,f){this.a=d
this.b=e
this.c=f},
a1N:function a1N(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Us:function Us(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aox:function aox(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=!1
_.c=_.a=null},
cNd:function cNd(d,e){this.a=d
this.b=e},
cNc:function cNc(){},
cNe:function cNe(d){this.a=d},
cNf:function cNf(d){this.a=d},
cNg:function cNg(d,e){this.a=d
this.b=e},
cNh:function cNh(d){this.a=d},
cNi:function cNi(d){this.a=d},
cNk:function cNk(){},
cNj:function cNj(d){this.a=d},
cNl:function cNl(d){this.a=d},
at5:function at5(){},
b4l:function b4l(){},
axA:function axA(d,e){this.a=d
this.b=e},
aGi:function aGi(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.y=g
_.z=h
_.as=i
_.a=j},
Ou:function Ou(d,e){this.a=d
this.b=e},
a7t:function a7t(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.a=o},
aiG:function aiG(){var _=this
_.d=!1
_.e=0
_.c=_.a=null},
c7h:function c7h(){},
c7g:function c7g(d){this.a=d},
c7u:function c7u(d){this.a=d},
c7t:function c7t(d,e){this.a=d
this.b=e},
c7s:function c7s(d,e){this.a=d
this.b=e},
c7q:function c7q(){},
c7p:function c7p(){},
c7o:function c7o(){},
c7r:function c7r(d,e,f){this.a=d
this.b=e
this.c=f},
c7l:function c7l(d,e){this.a=d
this.b=e},
c7i:function c7i(d){this.a=d},
c7n:function c7n(d,e){this.a=d
this.b=e},
c7m:function c7m(d){this.a=d},
c7k:function c7k(d,e){this.a=d
this.b=e},
c7j:function c7j(d,e,f){this.a=d
this.b=e
this.c=f},
aZ8:function aZ8(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.a=n},
cLB:function cLB(d,e,f){this.a=d
this.b=e
this.c=f}},D,A0,A1,A2,A3,K,A4,F,A5,A6,A7,L,A8,A9,E,Aa,Ab,Ac,Ad,Ae,G,Af,M,Ag,Ah,N,Ai,Aj,Ak,Al,Am,An,Ao,Ap,Aq,O
J=c[1]
A=c[0]
B=c[2]
P=c[303]
Q=c[468]
R=c[881]
S=c[420]
T=c[431]
U=c[664]
V=c[500]
W=c[490]
H=c[306]
X=c[459]
Y=c[587]
Z=c[247]
A_=c[590]
I=c[301]
C=a.updateHolder(c[89],C)
D=c[1050]
A0=c[766]
A1=c[1037]
A2=c[288]
A3=c[489]
K=c[436]
A4=c[808]
F=c[299]
A5=c[571]
A6=c[635]
A7=c[647]
L=c[467]
A8=c[933]
A9=c[454]
E=c[920]
Aa=c[606]
Ab=c[344]
Ac=c[405]
Ad=c[406]
Ae=c[598]
G=c[1041]
Af=c[504]
M=c[507]
Ag=c[784]
Ah=c[579]
N=c[873]
Ai=c[842]
Aj=c[927]
Ak=c[616]
Al=c[132]
Am=c[542]
An=c[160]
Ao=c[548]
Ap=c[615]
Aq=c[636]
O=c[458]
C.rs.prototype={
aJ(){var w,v=this,u=v.d
u=A.I(u,A.N(u).c)
B.c.ek(u)
w=v.f
w=w==null?null:w.d4().cd()
return A.a6(["boletim_id",v.a,"cena_atual",v.b,"total_cenas",v.c,"cenas_concluidas",u,"completo",v.e,"atualizado_em",w],x.N,x.z)},
aWT(d){var w,v,u,t,s,r=this,q=A.cw(r.d,x.S)
q.v(0,d.d)
w=r.c
v=d.c
w=w>v?w:v
u=d.f
if(u==null)u=A.du(2000,1,1,0,0,0)
t=r.f
s=u.hQ(t==null?A.du(2000,1,1,0,0,0):t)?d:r
u=r.e||d.e||C.e9L(q,w)
return new C.rs(r.a,s.b,w,q,u,s.f)}}
C.o8.prototype={
aJ(){var w,v=this,u=x.N,t=A.K(u,x.z)
t.n(0,"kind",v.a)
t.n(0,"tipo",v.b)
t.n(0,"tipo_label",v.c)
t.n(0,"titulo",v.d)
t.n(0,"texto",v.e)
t.n(0,"audio_url",v.f)
t.n(0,"imagem_url",v.r)
t.n(0,"cor_hex",v.w)
t.n(0,"duracao_s",v.x)
t.n(0,"url_fonte",v.y)
w=v.z
if(w.length!==0||v.Q.length!==0)t.n(0,"imagem_credito",A.a6(["autor",w,"licenca",v.Q],u,u))
return t},
gaq(){return this.d}}
C.n9.prototype={
aJ(){var w=this,v=w.w,u=A.a2(v).i("ab<1,X<c,@>>")
v=A.I(new A.ab(v,new C.c3X(),u),u.i("at.E"))
return A.a6(["id",w.a,"tipo",w.x,"data_ref",w.b,"titulo",w.c,"subtitulo",w.d,"status",w.e,"duracao_s",w.f,"thumbnail_url",w.r,"youtube_url",w.y,"roteiro_json",v],x.N,x.z)},
gaq(){return this.c},
gdz(){return this.f}}
C.Tf.prototype={}
C.zg.prototype={
J(){return new C.apn(A.a([],x.K),A.K(x.N,x.k))}}
C.apn.prototype={
ghI(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=w==null?"todos":C.xH(w)}return v},
gaBV(){var w=this.e
return w===$?this.e=C.b57():w},
gbUa(){switch(this.ghI()){case"noticias":var w="As manchetes que importam, todo dia"
break
case"concursos":w="Editais e vagas que importam, todo dia"
break
case"juridico":w="Seu v\xeddeo di\xe1rio de direito"
break
default:w="Leis, concursos e not\xedcias do dia"
break}return w},
gaGL(){var w=J.bM(this.f,new C.d2u(this))
w=A.I(w,w.$ti.i("L.E"))
B.c.bh(w,new C.d2v())
return w},
a1(){this.a7()
$.aM.dF$.push(this)
this.lP()},
m(){$.aM.ke(this)
this.Z()},
ox(d){if(d===B.fs)this.lP()},
lP(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$lP=A.i(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:C.Vu().b9(new C.d2l(r),x.H)
if(r.c!=null)r.l(new C.d2m(r))
q="boletins_snapshot_v2_todos"
t=4
w=7
return A.b(A.bj(),$async$lP)
case 7:p=a5
o=A.bh(J.w(p.a,q))
if(o!=null&&o.length!==0&&r.c!=null){r.l(new C.d2n(r,o))
r.awS()}t=2
w=6
break
case 4:t=3
a2=s.pop()
n=A.a3(a2)
m=A.al(a2)
w=6
break
case 3:w=2
break
case 6:t=9
e=$.b5().b
e===$&&A.e()
w=12
return A.b(e.a3("boletins_juridicos").aB(0,"id,tipo,data_ref,titulo,subtitulo,status,duracao_s,roteiro_json,youtube_url,thumbnail_url,created_at").iv("status",["pronto","sem_leis"]).cl(0,"data_ref",!1).bH(90).aH(0,B.bf),$async$lP)
case 12:l=a5
e=J.fx(l,x.f)
e=A.eU(e,new C.d2o(),e.$ti.i("L.E"),x.I)
d=A.N(e).i("V<L.E>")
a0=A.I(new A.V(e,new C.d2p(),d),d.i("L.E"))
k=a0
w=13
return A.b(A.bj(),$async$lP)
case 13:j=a5
w=J.aq(k)!==0?14:16
break
case 14:e=k
d=A.a2(e).i("ab<1,X<c,@>>")
e=A.I(new A.ab(e,new C.d2q(),d),d.i("at.E"))
w=17
return A.b(j.aW("String",q,B.R.bn(e,null)),$async$lP)
case 17:w=15
break
case 16:w=18
return A.b(J.li(j,q),$async$lP)
case 18:case 15:if(r.c!=null){r.l(new C.d2r(r,k))
r.awS()}t=2
w=11
break
case 9:t=8
a3=s.pop()
i=A.a3(a3)
h=A.al(a3)
a1=J.a0(i)
w=B.b.k(a1,"PGRST205")||B.b.k(a1,"Could not find the table")||B.b.k(a1,"42P01")?19:20
break
case 19:w=21
return A.b(r.a04("noticias"),$async$lP)
case 21:g=a5
if(r.c!=null)r.l(new C.d2s(r,g))
w=1
break
case 20:if(r.c!=null)r.l(new C.d2t(r))
w=11
break
case 8:w=2
break
case 11:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$lP,v)},
a04(d){return this.bmb(d)},
bmb(a4){var w=0,v=A.m(x.Y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a04=A.i(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a2=C.b57()
if(a4==="concursos"){u=D.QN
w=1
break}if(a4==="juridico"){u=A.a([new C.n9("sem-leis-"+A.n(a2),a2,"Boletim de Leis, "+C.ep9(a2),"Aguardando carga oficial de leis (resenha_diaria) na base","sem_leis",0,"",D.cBa,"juridico","",!0)],x.K)
w=1
break}t=4
j=$.b5().b
j===$&&A.e()
w=7
return A.b(j.a3("noticias_juridicas").aB(0,"id,titulo,resumo,link,imagem_url,fonte,data_publicacao").rt("titulo","is",null).cl(0,"data_publicacao",!1).bH(10).aH(0,B.bf),$async$a04)
case 7:r=a6
j=J.fx(r,x.f)
j=A.eU(j,new C.d2g(),j.$ti.i("L.E"),x.P)
i=A.N(j).i("V<L.E>")
h=A.I(new A.V(j,new C.d2h(),i),i.i("L.E"))
q=h
if(J.aq(q)===0){u=D.QN
w=1
break}p=A.a([new C.o8("intro","noticia","Boletim","Boletim de Not\xedcias","Boa noite. As "+J.aq(q)+" manchetes jur\xeddicas mais recentes da base para voc\xea conferir agora. Modo pr\xe9via sem narra\xe7\xe3o, com trilha de jornal.","",y.h,"#DC2626",8,"","","")],x.s)
for(j=q,i=j.length,g=0;g<j.length;j.length===i||(0,A.J)(j),++g){o=j[g]
f=J.w(o,"titulo")
f=f==null?null:B.b.q(J.a0(f))
if(f==null)f=""
e=J.w(o,"resumo")
e=e==null?null:B.b.q(J.a0(e))
if((e==null?"":e).length===0){e=J.w(o,"titulo")
e=e==null?null:B.b.q(J.a0(e))
if(e==null)e=""}else{e=J.w(o,"resumo")
e=e==null?null:B.b.q(J.a0(e))
if(e==null)e=""}d=J.w(o,"imagem_url")
d=d==null?null:B.b.q(J.a0(d))
if(B.b.S(d==null?"":d,"http")){d=J.w(o,"imagem_url")
d=d==null?null:B.b.q(J.a0(d))
if(d==null)d=""}else d=y.h
a0=J.w(o,"link")
a0=a0==null?null:B.b.q(J.a0(a0))
if(a0==null)a0=""
J.bf(p,new C.o8("norma","noticia","Not\xedcia",f,e,"",d,"#DC2626",10,a0,"",""))}J.bf(p,D.aHV)
n=p
m=B.k.a6(J.kI(n,0,new C.d2i()))
p=A.a([new C.n9("preview-noticias-"+A.n(a2),a2,"Boletim de Not\xedcias, pr\xe9via do dia",""+J.aq(q)+" manchetes reais, texto e trilha de jornal, sem narra\xe7\xe3o","pronto",m,"",n,"noticias","",!0)],x.K)
u=p
w=1
break
t=2
w=6
break
case 4:t=3
a3=s.pop()
l=A.a3(a3)
k=A.al(a3)
u=D.QN
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a04,v)},
awS(){var w,v,u=this,t=u.a.d
if(t==null||t.length===0||u.z)return
for(w=J.ag(u.f);w.t();){v=w.gC(w)
if(A.n(v.a)===t&&v.e!=="sem_leis"){u.z=!0
$.aM.p1$.push(new C.d1W(u,v))
return}}},
az0(d,e,f){var w,v,u,t=this
if(d.e==="sem_leis")return
w=t.c
w.toString
v=A.ad(w,B.ak,x.w).w.ax
w=t.c
w.toString
w=A.af(w,!1)
u=f&&!v?A_.fQ:B.cR
w.al(A.bAh(null,!0,!0,new C.d1Z(t,d,e),B.f2,null,u,new C.d2_(v),x.H)).b9(new C.d20(t),x.a)},
bj6(d){return this.az0(d,null,!1)},
bk_(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="noticias",g="PlayfairDisplay",f=A.Dc(a0),e=a1?0:A.ad(a0,B.bw,x.w).w.r.b,d=C.e9S(j.ghI()==="todos"?h:j.ghI())
switch(j.ghI()==="todos"?h:j.ghI()){case"noticias":w=Ab.jn
break
case"concursos":w=Am.qK
break
default:w=B.be
break}v=A.aH(C.vO(j.ghI()==="todos"?h:j.ghI()),B.C,0.72)
v.toString
u=C.vO(j.ghI()==="todos"?h:j.ghI())
t=A.aH(C.vO(j.ghI()==="todos"?h:j.ghI()),B.C,0.52)
t.toString
s=x.W
v=A.a([u,t,v],s)
t=A.cN(0,new A.qx(A.dY(d,B.aE,i,i,i,i,new C.d2c(),!1,B.b5,B.b3,!0,i,D.feO,i,i,i),B.aE,!0,i),i,0,0,0)
u=A.cN(0,new A.c8(new A.t(i,i,i,i,i,new A.aZ(B.a2,B.aE,B.O,A.a([B.C.j(0.62),B.C.j(0.25),B.K],s),B.dJ,i),B.l),B.ax,i,i),i,0,0,0)
r=C.vO(j.ghI()==="todos"?h:j.ghI()).j(0.18)
q=C.vO(j.ghI()==="todos"?h:j.ghI()).j(0.4)
p=A.aH(C.vO(j.ghI()==="todos"?h:j.ghI()),B.C,0.88)
p.toString
s=A.b8(0,new A.c8(new A.t(i,i,i,i,i,new A.aZ(B.aQ,B.aW,B.O,A.a([B.K,r,q,p],s),B.z8,i),B.l),B.ax,i,D.fmP),f*0.52,i,0,0,i,i)
p=A.cN(0,A.Ih(90,!0,!1,w,i,!0,!0),i,0,0,0)
r=A.b8(0,new A.BN(C.vO(j.ghI()==="todos"?h:j.ghI()),w,!0,D.flR),i,i,0,0,i,i)
q=a1?460:230
o=A.d("Boletins",i,1,i,i,i,A.ae(i,i,B.f,i,i,i,i,i,g,i,i,a1?32:28,i,i,B.q,i,1.02,!0,i,i,i,i,i,i,i,i),i,i,i)
switch(j.ghI()){case"noticias":n="de Not\xedcias"
break
case"concursos":n="de Concursos"
break
case"juridico":n="de Leis"
break
default:n="do dia"
break}m=x.p
n=A.a([o,A.d(n,i,1,i,i,i,A.ae(i,i,w,i,i,i,i,i,g,i,i,a1?34:30,B.bG,i,B.q,i,1.02,!0,i,i,i,i,i,i,i,i),i,i,i),B.ai,A.d(j.gbUa(),i,2,i,i,i,A.ae(i,i,B.f.j(0.92),i,i,i,i,i,g,i,i,13.5,B.bG,i,i,i,i,!0,i,i,i,i,i,i,i,i),i,i,i)],m)
if(j.ghI()!=="todos"){o=B.C.j(0.35)
l=A.r(999)
k=A.ai(w.j(0.65),1)
B.c.v(n,A.a([B.M,A.v(i,A.F(A.a([A.am(B.kN,w,i,i,i,13),Ad.j2,new A.bR(1,B.ap,A.d("Todo dia \xe0s "+C.b6K(j.ghI())+", hor\xe1rio de Bras\xedlia",i,1,B.x,i,i,B.q5,i,i,i),i)],m),B.i,i,B.d,B.F,0,i),B.h,i,i,new A.t(o,i,k,l,i,i,B.l),i,i,D.fnW,i,Ac.kJ,i,i,i)],m))}return A.dO(B.fd,A.v(i,new A.aK(B.Q,i,B.bK,B.t,A.a([t,u,s,p,r,new A.B(new A.P(a2,e+16,a2,24),A.x(A.a([new A.dV(new C.d2d(a0),"Voltar",i),B.bJ,new A.b6(new A.aE(0,q,0,1/0),A.x(n,B.n,i,B.d,B.e,0,B.j),i)],m),B.n,i,B.d,B.e,0,B.j),i)],m),i),B.h,i,i,new A.t(i,i,i,i,i,new A.aZ(B.a2,B.aE,B.O,v,B.zm,i),B.l),i,f,i,i,i,i,i,i),B.a0,i)},
bk4(){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=A.r(999),j=A.ai(B.f.j(0.1),1),i=x.p,h=A.a([],i)
for(w=x.O,v=0;v<4;++v){u=D.cLO[v]
t=u.a
s=m.d
if(s===$){r=m.a.c
s=m.d=r==null?"todos":C.xH(r)}if(s===t)r=t==="todos"?D.aXY:C.vO(t)
else r=B.K
q=new A.ao(999,999)
s=m.d
if(s===$){p=m.a.c
s=p==null?"todos":C.xH(p)
m.d=s
o=s}else o=s
p=s===t?B.f:B.a4
p=A.am(u.c,p,l,l,l,16)
n=o===t?B.f:B.a4
h.push(new A.aQ(1,B.P,A.ca(l,A.i2(l,A.F(A.a([p,B.b_,new A.bR(1,B.ap,A.d(u.b,l,1,B.x,l,l,new A.u(!0,n,l,l,l,l,13.5,B.q,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l),l)],i),B.i,l,B.aq,B.e,0,l),B.h,l,B.ac,new A.t(r,l,l,new A.aD(q,q,q,q),l,l,B.l),B.hc,l,l,l,l,V.N0,l,l),B.E,!1,new A.z("boletins-toggle-"+t,w),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.d2f(m,u),l,l,l,l,l,l,l,l,l,l,l,!1,B.at),l))}return A.v(l,A.F(h,B.i,l,B.d,B.e,0,l),B.h,l,l,new A.t(B.y,l,j,k,l,l,B.l),l,l,l,l,B.f3,l,l,l)},
bjz(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="boletim-tag-horario-"
if(a1.e==="sem_leis"){w=B.y.j(0.65)
v=A.r(18)
u=A.ai(B.f.j(0.12),1)
t=A.v(d,D.byo,B.h,d,d,new A.t(B.f.j(0.06),d,d,A.r(12),d,d,B.l),d,72,d,d,d,d,d,72)
s=x.p
r=A.a([],s)
q=a1.b
if(q.length!==0)r.push(A.d(C.ep9(q).toUpperCase(),d,d,d,d,d,D.e8a,d,d,d))
r.push(B.aa)
q=A.n(a1.a)
p=a1.x
o=C.vO(p).j(0.22)
n=A.r(999)
r.push(A.v(d,A.d("Leis \xe0s "+C.b6K(p),d,d,d,d,d,G.Jl,d,d,d),B.h,d,d,new A.t(o,d,d,n,d,d,B.l),d,d,new A.z(a0+q,x.O),d,E.yz,d,d,d))
r.push(B.aa)
r.push(A.d(a1.c,d,2,B.x,d,d,D.e3G,d,d,d))
q=a1.d
if(q.length!==0)B.c.v(r,A.a([B.aa,A.d(q,d,2,B.x,d,d,D.e8i,d,d,d)],s))
return A.v(d,A.F(A.a([t,B.cd,A.a1(A.x(r,B.n,d,B.d,B.e,0,B.j),1)],s),B.i,d,B.d,B.e,0,d),B.h,d,d,new A.t(w,d,u,v,d,d,B.l),d,d,d,B.cn,B.bb,d,d,d)}w=a1.x
m=C.vO(w)
v=a1.a
l=J.w(this.r,A.n(v))
u=l==null
t=u?d:l.e
k=t===!0
j=!1
if(!k)if(!u){if(l.b>0){u=l.d
u=u.gbE(u)}else u=j
j=u}u=a1.w
t=A.a2(u)
s=t.i("V<1>")
i=new A.V(u,new C.d21(),s).gD(0)
h=C.f_T(u,a1.r,w)
t=A.eW(new A.eT(new A.V(u,new C.d22(),s),new C.d23(),t.i("eT<1,c>")))
g=C.eoF(t==null?"":t,m)
t=A.r(18)
s=A.ai(B.f.j(0.08),1)
r=x.p
q=A.dO(A.r(12),new A.a9(84,72,new A.aK(B.Q,d,B.bK,B.t,A.a([A.i_(h,B.v,276,new C.d24(a1),B.b3,!1,d,d,d,d,d,B.cm,d),new A.c8(new A.t(d,d,d,d,d,new A.aZ(B.aI,B.b2,B.O,A.a([g.j(0.35),B.K],x.W),d,d),B.l),B.ax,d,d)],r),d),d),B.a0,d)
p=A.d(C.eaS(w).toUpperCase(),d,d,d,d,d,A.ae(d,d,m,d,d,d,d,d,d,d,d,10.5,d,d,B.V,d,d,!0,d,1,d,d,d,d,d,d),d,d,d)
o=A.n(v)
n=x.O
f=m.j(0.22)
e=A.r(999)
o=A.a([p,A.v(d,A.d("\xe0s "+C.b6K(w),d,d,d,d,d,G.Jl,d,d,d),B.h,d,d,new A.t(f,d,d,e,d,d,B.l),d,d,new A.z(a0+o,n),d,E.yz,d,d,d)],r)
if(k){v=A.n(v)
o.push(A.v(d,D.dPX,B.h,d,d,new A.t(Af.oT,d,d,A.r(999),d,d,B.l),d,d,new A.z("boletim-selo-visto-"+v,n),d,E.yz,d,d,d))}else if(j){v=A.n(v)
p=m.j(0.22)
f=A.r(999)
o.push(A.v(d,A.d("Continuar da cena "+(l.b+1),d,d,d,d,d,G.Jl,d,d,d),B.h,d,d,new A.t(p,d,d,f,d,d,B.l),d,d,new A.z("boletim-selo-retomar-"+v,n),d,E.yz,d,d,d))}v=A.a([A.cH(B.aH,o,B.fo,d,4,6),B.aO,A.d(a1.c,d,2,B.x,d,d,Ah.IY,d,d,d)],r)
p=a1.d
if(p.length!==0)B.c.v(v,A.a([B.cz,A.d(p,d,2,B.x,d,d,N.UH,d,d,d)],r))
v.push(B.ai)
v.push(A.F(A.a([D.bzz,B.bC,new A.bR(1,B.ap,A.d(""+B.k.es(a1.f/60)+" min \xb7 "+u.length+" cenas \xb7 "+C.euw(w,i),d,1,B.x,d,d,Ai.mY,d,d,d),d)],r),B.i,d,B.d,B.e,0,d))
return A.ca(d,A.v(d,A.F(A.a([q,B.cd,A.a1(A.x(v,B.n,d,B.d,B.e,0,B.j),1),B.N,A.v(d,B.a5e,B.h,d,d,new A.t(m,d,d,d,d,d,B.af),d,44,d,d,d,d,d,44)],r),B.i,d,B.d,B.e,0,d),B.h,d,d,new A.t(B.y,d,s,t,d,d,B.l),d,d,d,B.cn,B.bb,d,d,d),B.E,!1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new C.d25(this,a1),d,d,d,d,d,d,d,d,d,d,d,!1,B.at)},
bjG(){var w=null,v=C.b57(),u=J.bM(this.f,new C.d28()),t=u.$ti.i("eT<1,c>"),s=A.cw(new A.eT(u,new C.d29(),t),t.i("L.E")),r=C.f1g(s,v)
return new A.a9(w,76,H.h2(!0,w,w,new C.d2a(this,r,v,s),r.length,w,w,w,w,B.a9,new C.d2b(),!1),D.fid)},
A(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=", hor\xe1rio de Bras\xedlia.",e=A.ad(a4,B.X,x.w).w.a.a>=1024,d=e?56:24,a0=h.gbja(),a1=h.bk_(a4,e,d),a2=x.p,a3=A.a([h.bjG(),B.a8,h.bk4(),B.by],a2)
if(h.y){w=B.ar.j(0.12)
v=A.r(14)
u=A.ai(B.ar.j(0.35),1)
a3.push(A.v(g,A.F(A.a([D.byX,B.ah,A.a1(A.d("Modo pr\xe9via com as manchetes reais de noticias_juridicas. Aplique docs/sql/boletins_juridicos_schema.sql na base para publicar com narra\xe7\xe3o.",g,g,g,g,g,D.efZ,g,g,g),1)],a2),B.i,g,B.d,B.e,0,g),B.h,g,g,new A.t(w,g,u,v,g,g,B.l),g,g,g,B.fR,Ap.nJ,g,g,g))}if(h.w&&J.bG(h.f))for(t=0;t<3;++t){w=new A.ao(18,18)
a3.push(A.v(g,g,B.h,g,g,new A.t(B.f.j(0.06),g,g,new A.aD(w,w,w,w),g,g,B.l),g,104,g,B.cn,g,g,g,g))}else if(h.x&&J.bG(h.f))a3.push(An.eg_(a0))
else{w=A.a([],a2)
for(v=h.gaGL(),u=v.length,s=0;s<v.length;v.length===u||(0,A.J)(v),++s)w.push(h.bjz(v[s]))
for(v=h.gaGL(),v=new A.ab(v,new C.d2w(),A.a2(v).i("ab<1,c>")).di(0),v=C.f9d(h.ghI(),v),u=v.length,r=x.O,s=0;s<v.length;v.length===u||(0,A.J)(v),++s){q=v[s]
p=C.vO(q)
o=h.e
if(o===$)o=h.e=C.b57()
n=C.b57()
m=B.y.j(0.6)
l=new A.ao(18,18)
k=new A.av(p.j(0.45),1,B.D,-1)
j=A.am(B.kN,p,g,g,g,26)
i=A.d(C.eaS(q),g,g,g,g,g,Ak.AK,g,g,g)
w.push(A.v(g,A.F(A.a([j,B.U,new A.aQ(1,B.P,A.x(A.a([i,A.d(o===n?"Ainda n\xe3o saiu hoje. Ele chega todo dia \xe0s "+C.b6K(q)+f:"Sem boletim neste dia. Ele sai todo dia \xe0s "+C.b6K(q)+f,g,g,g,g,g,N.UH,g,g,g)],a2),B.n,g,B.d,B.e,0,B.j),g)],a2),B.i,g,B.d,B.e,0,g),B.h,g,g,new A.t(m,g,new A.br(k,k,k,k),new A.aD(l,l,l,l),g,g,B.l),g,g,new A.z("boletins-faltando-"+q,r),B.cn,B.bb,g,g,g))}B.c.v(a3,w)}return A.v(g,Al.ej_(A.bu(!0,g,A.a([a1,new A.B(new A.P(d,20,d,0),A.x(a3,B.n,g,B.d,B.e,0,B.j),g)],a2),g,g,Ao.yf,g,g,B.B,!1),a0),B.h,B.L,g,g,g,g,g,g,g,g,g,g)}}
C.amC.prototype={
J(){var w=x.S
return new C.amD(A.pM(),A.pM(),A.pM(),A.as(w),A.K(w,x.i),A.K(w,w),null,null)}}
C.amD.prototype={
gIF(){var w,v=this,u=v.r
if(u===$){w=A.bH(null,B.bf,null,1,null,v)
v.r!==$&&A.aW()
v.r=w
u=w}return u},
ga5R(){var w,v=this,u=v.w
if(u===$){w=A.bH(null,O.dg,null,1,null,v)
v.w!==$&&A.aW()
v.w=w
u=w}return u},
gPe(){var w=this.a.c.w
return w.length===0?null:w[this.as]},
aN6(d){var w,v,u=this
if(d!=null)u.x=d
if(!u.x||u.z||!u.y||!u.ax)u.gIF().aR(0)
else{w=u.gIF()
v=w.r
if(!(v!=null&&v.a!=null)){v=w.x
v===$&&A.e()
v=v<1}else v=!1
if(v)w.c9(0)}},
Tk(){return this.aN6(null)},
aiQ(d,e){return A.cS(this.gIF(),new C.cFL(this,e),d,null)},
aiP(d){return this.aiQ(d,1)},
bsz(d){if(this.z)return d
return A.fp(new C.cFK(),d,B.aw,B.nF,new A.z("boletim-entrada-cena-"+this.as,x.O),null,new A.aL(0,1,x.t),x.b)},
ah(){var w,v=this
v.b5()
w=v.c
w.toString
v.y=A.n5(w).a
w=v.c
w.toString
v.z=A.ad(w,B.ak,x.w).w.ax
v.Tk()},
akX(d){var w,v,u,t=this
if(d)t.at.E(0,t.as)
w=t.a.c.w.length
v=t.at
u=C.e9L(v,w)
C.a4Z(new C.rs(A.n(t.a.c.a),t.as,w,A.cw(v,x.S),u,new A.aN(Date.now(),0,!1)))},
bOz(){return this.akX(!1)},
a1(){var w,v,u,t=this
t.a7()
w=t.a
v=w.d
u=w.e
if(u!=null){w=w.c.w.length
t.as=B.m.K(u,0,w===0?0:w-1)
if(v!=null)t.at.v(0,v.d)}else if(v!=null){t.at.v(0,v.d)
if(v.e)w=0
else{w=v.b
u=v.c
w=B.m.K(w,0,u<=0?0:u-1)}u=t.a.c.w.length
t.as=B.m.K(w,0,u===0?0:u-1)}w=t.d.ac
t.CW=new A.e9(w,w.$ti.i("e9<1>")).cZ(new C.cG0(t))
t.yL()
t.P9()
t.vD(!1)},
m(){var w,v,u=this,t=u.db
if(t!=null)t.V(0)
t=u.dx
if(t!=null)t.V(0)
t=u.CW
if(t!=null)t.V(0)
u.gIF().m()
u.ga5R().m()
t=u.d
t.aR(0)
w=u.e
w.aR(0)
v=u.f
v.aR(0)
t.m()
w.m()
v.m()
u.b9T()},
yL(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$yL=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=s.e
w=6
return A.b(n.Nm("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/news-bg.mp3"),$async$yL)
case 6:w=7
return A.b(n.kl(B.GR),$async$yL)
case 7:s.ay=!0
w=8
return A.b(s.qU(),$async$yL)
case 8:u=1
w=5
break
case 3:u=2
l=t.pop()
r=A.a3(l)
q=A.al(l)
w=5
break
case 2:w=1
break
case 5:u=10
n=s.f
w=13
return A.b(n.auz(A.edW("assets/audio/swoosh.mp3",null,null)),$async$yL)
case 13:w=14
return A.b(n.hq(0.6),$async$yL)
case 14:s.ch=!0
u=1
w=12
break
case 10:u=9
k=t.pop()
p=A.a3(k)
o=A.al(k)
w=12
break
case 9:w=1
break
case 12:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$yL,v)},
qU(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$qU=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ay){w=1
break}n=r.gPe()
m=n==null?null:n.a
q=(m==null?"intro":m)==="norma"?0.12:0.18
t=4
m=r.e
w=7
return A.b(m.hq(q),$async$qU)
case 7:w=r.ax?8:10
break
case 8:w=11
return A.b(m.ej(0),$async$qU)
case 11:w=9
break
case 10:w=12
return A.b(m.dl(0),$async$qU)
case 12:case 9:t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.a3(k)
o=A.al(k)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$qU,v)},
K_(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$K_=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ch){w=1
break}t=4
o=r.f
w=7
return A.b(o.h_(0,B.Z),$async$K_)
case 7:w=8
return A.b(o.hq(0.6),$async$K_)
case 8:w=9
return A.b(o.ej(0),$async$K_)
case 9:t=2
w=6
break
case 4:t=3
m=s.pop()
q=A.a3(m)
p=A.al(m)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$K_,v)},
vD(d){return this.bCw(d)},
bCw(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$vD=A.i(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=r.db
if(h!=null)h.V(0)
q=r.gPe()
if(q==null){w=1
break}p=++r.cx
k=r.gPe()
h=r.gIF()
j=k==null?null:k.x
h.e=C.f1C(j==null?0:j)
h.aR(0)
h.sB(0,r.z?1:0)
r.Tk()
if(d&&r.as>0&&q.a!=="intro"){r.K_()
h=r.dx
if(h!=null)h.V(0)
if(r.c!=null)r.l(new C.cFN(r))
r.ga5R().k8(0,0)
r.dx=A.cD(O.dg,new C.cFO(r))}r.qU()
w=q.f.length===0?3:4
break
case 3:t=6
w=9
return A.b(r.d.aR(0),$async$vD)
case 9:t=2
w=8
break
case 6:t=5
g=s.pop()
o=A.a3(g)
n=A.al(g)
w=8
break
case 5:w=2
break
case 8:r.aeR(q)
w=1
break
case 4:t=11
h=r.d
w=14
return A.b(h.aR(0),$async$vD)
case 14:if(!J.D(p,r.cx)){w=1
break}w=15
return A.b(h.Nm(q.f),$async$vD)
case 15:if(!J.D(p,r.cx)){w=1
break}w=16
return A.b(h.h_(0,B.Z),$async$vD)
case 16:r.cy=p
w=r.ax?17:18
break
case 17:w=19
return A.b(h.ej(0),$async$vD)
case 19:case 18:t=2
w=13
break
case 11:t=10
f=s.pop()
m=A.a3(f)
l=A.al(f)
h=r.c
if(h!=null){h.a0(x.q).f.aQ(D.dYT)
r.aeR(q)}w=13
break
case 10:w=2
break
case 13:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$vD,v)},
aeR(d){var w=this,v=w.db
if(v!=null)v.V(0)
if(!w.ax)return
v=d.x
w.db=A.cD(A.cI(0,0,0,0,v<3?8:B.k.a6(v)),new C.cFy(w))},
OP(d){var w=this
if(d<0||d>=w.a.c.w.length)return
w.l(new C.cFP(w,d))
w.bOz()
w.vD(!0)},
BV(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$BV=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.gPe()
r.l(new C.cFC(r))
r.Tk()
w=!r.ax?3:4
break
case 3:m=r.db
if(m!=null)m.V(0)
t=6
w=9
return A.b(r.d.dl(0),$async$BV)
case 9:t=2
w=8
break
case 6:t=5
j=s.pop()
q=A.a3(j)
p=A.al(j)
w=8
break
case 5:w=2
break
case 8:w=10
return A.b(r.qU(),$async$BV)
case 10:w=1
break
case 4:w=11
return A.b(r.qU(),$async$BV)
case 11:if(k==null){w=1
break}w=k.f.length===0?12:14
break
case 12:r.aeR(k)
w=13
break
case 14:t=16
w=19
return A.b(r.d.ej(0),$async$BV)
case 19:t=2
w=18
break
case 16:t=15
i=s.pop()
o=A.a3(i)
n=A.al(i)
w=18
break
case 15:w=2
break
case 18:case 13:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$BV,v)},
P9(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$P9=A.i(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:b0=r.a.c
if(b0.z){w=1
break}b0=b0.a
q=A.n(b0==null?"":b0)
if(J.aq(q)===0){w=1
break}t=4
b0=$.b5()
a0=b0.b
a0===$&&A.e()
a1=a0.gaO().e.a
p=a1==null?null:a1.r
a1=p
r.dy=a1==null?null:a1.a
w=7
return A.b(a0.a3("boletim_likes").aB(0,"scene_index,user_id").ab("boletim_id",q),$async$P9)
case 7:o=b3
w=8
return A.b(b0.b.a3("boletim_comentarios").aB(0,"scene_index").ab("boletim_id",q),$async$P9)
case 8:n=b3
b0=x.S
m=A.K(b0,x.i)
for(a0=x.f,a1=J.fx(o,a0),a2=J.ag(a1.a),a1=a1.$ti,a3=new A.he(a2,a1.i("he<1>")),a1=a1.c;a3.t();){l=a1.a(a2.gC(a2))
a4=A.c9(J.w(l,"scene_index"))
a5=a4==null?null:B.k.aa(a4)
k=a5==null?0:a5
a6=J.w(m,k)
j=a6==null?D.SM:a6
if(r.dy!=null){a4=J.w(l,"user_id")
a4=a4==null?null:B.b.q(J.a0(a4))
if(a4==null)a4=""
a7=a4===r.dy}else a7=!1
i=a7
a4=j.a
a8=j.b||i
J.bv(m,k,new A.Uf(a4+1,a8))}h=A.K(b0,b0)
for(b0=J.fx(n,a0),a0=J.ag(b0.a),b0=b0.$ti,a1=new A.he(a0,b0.i("he<1>")),b0=b0.c;a1.t();){g=b0.a(a0.gC(a0))
a2=A.c9(J.w(g,"scene_index"))
k=a2==null?null:B.k.aa(a2)
f=k==null?0:k
a2=J.w(h,f)
if(a2==null)a2=0
J.bv(h,f,a2+1)}if(r.c!=null)r.l(new C.cFJ(r,m,h))
t=2
w=6
break
case 4:t=3
b1=s.pop()
e=A.a3(b1)
d=A.al(b1)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$P9,v)},
Oh(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Oh=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.fr.h(0,r.as)
j=k==null?D.SM:k
i=r.a.c
if(i.z){r.l(new C.cFz(r,j))
w=1
break}if(r.dy==null){r.c.a0(x.q).f.aQ(D.dYf)
w=1
break}i=i.a
q=A.n(i==null?"":i)
r.l(new C.cFA(r,j))
t=4
w=j.b?7:9
break
case 7:i=$.b5().b
i===$&&A.e()
i=i.a3("boletim_likes").hv(0).ab("boletim_id",q).ab("scene_index",r.as)
n=r.dy
n.toString
w=10
return A.b(i.ab("user_id",n),$async$Oh)
case 10:w=8
break
case 9:i=$.b5().b
i===$&&A.e()
i=i.a3("boletim_likes")
n=r.as
m=r.dy
m.toString
w=11
return A.b(i.eM(0,A.a6(["boletim_id",q,"scene_index",n,"user_id",m],x.N,x.C)),$async$Oh)
case 11:case 8:t=2
w=6
break
case 4:t=3
h=s.pop()
p=A.a3(h)
o=A.al(h)
if(r.c!=null){r.l(new C.cFB(r,j))
r.c.a0(x.q).f.aQ(D.dYC)}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$Oh,v)},
NV(d){return this.bdD(d)},
bdD(d){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$NV=A.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(!B.b.S(d,"http")){r.c.a0(x.q).f.aQ(D.dYM)
w=1
break}q=A.jT(d)
if(q==null){w=1
break}t=4
w=7
return A.b(A.je(q,B.rt,null),$async$NV)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.a3(m)
o=A.al(m)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$NV,v)},
bj8(){var w,v=this,u=null
if(v.a.c.z){v.c.a0(x.q).f.aQ(D.dYF)
return}w=v.c
w.toString
A.dI(B.y,u,new C.cFw(v),u,w,!0,!0,!0,S.dL,u,u,!1,!1,x.H)},
bjB(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=a0.r
d=B.b.S(d,"http")?d:y.e
w=C.eW1(a0.y)
v=C.xH(f.a.c.x)
u=C.vO(v)
t=f.a.c.w
s=new A.V(t,new C.cFE(),A.a2(t).i("V<1>")).gD(0)
r=B.c.c1(f.a.c.w,0,new C.cFF())
q=B.k.ai(r,60)
p=B.k.a6(B.k.a2(r,60))
o=q>0?""+q+"m "+B.b.aP(B.m.p(p),2,"0")+"s":""+p+"s"
t=a0.a
if(t==="intro"&&f.as===0){t=A.r(999)
t=A.v(e,A.d(C.eaS(v).toUpperCase(),e,e,e,e,e,A.ae(e,e,B.f,e,e,e,e,e,e,e,e,11,e,e,B.V,e,e,!0,e,3,e,e,e,e,e,e),e,e,e),B.h,e,e,new A.t(u,e,e,t,e,e,B.l),e,e,e,e,A4.yn,e,e,e)
n=A.ej(f.a.c.b+"T12:00:00")
if(n==null)n=new A.aN(Date.now(),0,!1)
m=B.b.aP(B.m.p(A.dk(n)),2,"0")
l=B.jG[A.cO(n)-1]
m=A.d(m+" de "+l+" de "+A.cW(n),e,e,e,e,e,A.ae(e,e,B.f,e,e,e,e,e,e,e,e,a2?44:30,e,e,B.q,e,1.05,!0,e,e,e,e,e,e,e,e),B.I,e,e)
l=a2?17:15
l=A.d(a0.e,e,e,e,e,e,A.ae(e,e,B.f.j(0.86),e,e,e,e,e,e,e,e,l,e,e,B.q,e,1.45,!0,e,e,e,e,e,e,e,e),B.I,e,e)
k=u.j(0.85)
j=A.r(999)
i=x.p
return A.aP(A.dp(A.x(A.a([B.aR,t,B.a8,m,B.z,new A.b6(D.aJ5,l,e),B.aR,A.v(e,A.F(A.a([D.bvC,B.b_,A.d(o+" \xb7 "+C.euw(v,s),e,e,e,e,e,B.iC,e,e,e)],i),B.i,e,B.d,B.F,0,e),B.h,e,e,new A.t(k,e,e,j,e,e,B.l),e,e,e,e,B.lo,e,e,e)],i),B.i,e,B.d,B.F,0,B.j),e,B.E,e,D.b8P,e,e,!1,B.B),e,e,e)}m=x.p
l=A.a([],m)
if(t==="norma"){t=A.a([],m)
k=a0.c
if(k.length!==0){j=A.r(999)
t.push(A.v(e,A.d(k.toUpperCase(),e,e,e,e,e,D.e3J,e,e,e),B.h,e,e,new A.t(a1,e,e,j,e,e,B.l),e,e,e,e,B.fS,e,e,e))}if(w!=null){k=B.f.j(0.16)
j=A.r(999)
B.c.v(t,A.a([B.N,A.ca(e,A.v(e,A.d("via "+w,e,e,e,e,e,D.e85,e,e,e),B.h,e,e,new A.t(k,e,e,j,e,e,B.l),e,e,e,e,B.fS,e,e,e),B.E,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cFG(f,a0),e,e,e,e,e,e,e,e,e,e,e,!1,B.at)],m))}B.c.v(l,A.a([A.F(t,B.i,e,B.d,B.e,0,e),B.a8],m))}l.push(A.d(a0.d,e,e,e,e,e,A.ae(e,e,B.f,e,e,e,e,e,e,e,e,a2?38:25,e,e,B.q,e,1.15,!0,e,e,e,e,e,e,e,e),e,e,e))
l.push(B.a_)
t=a2?17:14.5
l.push(A.d(a0.e,e,e,e,e,e,A.ae(e,e,B.f.j(0.88),e,e,e,e,e,e,e,e,t,e,e,B.q,e,1.5,!0,e,e,e,e,e,e,e,e),e,e,e))
h=A.x(l,B.n,e,B.d,B.F,0,B.j)
l=f.c
l.toString
l=A.ad(l,B.X,x.w).w
t=a2?0.44:0.38
k=f.z?B.Z:B.nF
j=f.as
k=A.a([A.Cd(f.gaN5(),new A.fb(A.Rz(f.aiP(A.i_(d,B.v,960,new C.cFH(),B.b3,!0,e,e,e,e,e,B.cm,e)),new A.z("boletim-cena-imagem-"+j+"-"+d,x.O)),k,e,B.aw,B.hw,A.oH(),new C.cFI(),e)),new A.c8(new A.t(e,e,e,e,e,new A.aZ(B.aW,B.aQ,B.O,A.a([B.C.j(0.42),B.K],x.W),e,e),B.l),B.ax,e,e)],m)
j=a2?48:20
i=a2?48:68
g=a2?A.aP(new A.b6(B.i8,new A.bK(B.a2,e,e,h,e),e),e,e,e):h
return A.x(A.a([new A.a9(1/0,l.a.b*t,new A.aK(B.Q,e,B.bK,B.t,k,e),D.fea),A.a1(A.dp(g,e,B.E,e,new A.P(j,18,i,24),e,e,!1,B.B),1)],m),B.as,e,B.d,B.e,0,B.j)},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.gPe(),d=e==null,a0=d?f:e.w,a1=C.eoF(a0==null?"#3B82F6":a0,B.df)
a0=A.ad(a2,B.X,x.w).w
w=d?f:e.a
v=C.xH(g.a.c.x)
u=C.vO(v)
t=(d?f:e.a)==="intro"&&g.as===0
s=!d
r=s&&B.b.S(e.r,"http")?e.r:y.e
q=g.a.c.w.length
p=q===0?0:B.k.a6((g.as+1)/q*100)
o=g.fr.h(0,g.as)
if(o==null)o=D.SM
n=g.fx.h(0,g.as)
if(n==null)n=0
q=x.p
m=A.a([],q)
if(t)B.c.v(m,A.a([g.aiP(A.dY(C.e9S(v),B.aE,f,1280,f,f,new C.cFQ(u),!1,B.b5,B.b3,!1,f,D.ffQ,f,f,f)),new A.c8(new A.t(f,f,f,f,f,new A.aZ(B.aQ,B.aW,B.O,A.a([B.C.j(0.38),B.C.j(0.55),B.L],x.W),B.dJ,f),B.l),B.ax,f,D.ffu)],q))
else if(w==="norma"){w=A.a([],q)
if(v==="noticias")w.push(g.aiQ(A.dY("assets/images/boletins/fundo-noticiario.webp",B.aE,f,1080,f,f,new C.cFR(),!1,B.b5,B.b3,!1,f,D.fo1,f,f,f),0.55))
else w.push(A.fj(g.aiQ(A.i_(r,B.v,720,new C.cFS(),B.b3,!0,f,f,f,f,f,B.cm,f),0.55),f,0.28))
w.push(new A.c8(new A.t(f,f,f,f,f,new A.aZ(B.aQ,B.aW,B.O,A.a([a1.j(0.22),B.C.j(0.85),B.C.j(0.98)],x.W),B.dJ,f),B.l),B.ax,f,f))
B.c.v(m,w)}else B.c.v(m,A.a([A.Cd(g.gaN5(),g.aiP(A.i_(r,B.v,1080,new C.cFT(),B.b3,!0,f,f,f,f,f,B.cm,f))),new A.c8(new A.t(f,f,f,f,f,new A.aZ(B.aQ,B.aW,B.O,A.a([a1.j(0.15),B.C.j(0.55),B.C.j(0.94)],x.W),Y.rz,f),B.l),B.ax,f,f)],q))
a0=A.a([A.a1(d?D.aS0:g.bsz(g.bjB(e,a1,a0.a.a>=1024)),1)],q)
if(s&&e.f.length===0){d=B.ar.j(0.2)
w=A.r(999)
a0.push(A.v(f,D.ej8,B.h,f,f,new A.t(d,f,A.ai(Aa.lh.j(0.45),1),w,f,f,B.l),f,f,f,D.b7n,A6.Na,f,f,f))}d=g.as>0
w=d?new C.cFU(g):f
w=A.bd(f,f,f,f,A.am(B.a3s,B.f.j(d?1:0.3),f,f,f,30),f,f,w,f,f,f,"Cena anterior",f)
d=A.ca(f,A.v(f,A.am(g.ax?B.nO:B.ds,B.C,f,f,f,32),B.h,f,f,A8.BS,f,64,f,f,f,f,f,64),B.E,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,g.gbj9(),f,f,f,f,f,f,f,f,f,f,f,!1,B.at)
l=g.as<g.a.c.w.length-1
k=l?new C.cFV(g):f
d=A.a([A.F(A.a([w,L.tg,d,L.tg,A.bd(f,f,f,f,A.am(B.yP,B.f.j(l?1:0.3),f,f,f,30),f,f,k,f,f,f,"Pr\xf3xima cena",f)],q),B.i,f,B.aq,B.e,0,f),B.a_,A.d(""+(g.as+1)+" de "+g.a.c.w.length+" \xb7 "+p+"%",f,f,f,f,f,A.ae(f,f,B.f.j(0.65),f,f,f,f,f,f,f,f,12,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],q)
if(s&&e.z.length!==0){w=e.z
l=e.Q
l=l.length!==0?" \xb7 "+l:""
B.c.v(d,A.a([B.aa,A.d(w+l+" \xb7 Openverse",f,f,f,f,f,A.ae(f,f,B.f.j(0.65),f,f,f,f,f,f,f,f,10.5,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f)],q))}a0.push(new A.B(A7.Nw,A.x(d,B.i,f,B.d,B.e,0,B.j),f))
m.push(A.cp(!0,A.x(a0,B.i,f,B.d,B.e,0,B.j),B.W,!1))
d=A.a([B.C.j(0.45),B.K],x.W)
a0=A.a([],q)
for(j=0;j<g.a.c.w.length;++j){w=g.as
if(j<w)w=B.f
else w=j===w?B.f.j(0.72):B.f.j(0.35)
l=new A.ao(999,999)
B.c.v(a0,A.a([new A.aQ(1,B.P,A.v(f,f,B.h,f,f,new A.t(w,f,f,new A.aD(l,l,l,l),f,f,B.l),f,3.5,f,f,f,f,f,f),f),B.bC],q))}w=B.C.j(0.35)
a0.push(A.v(f,A.bd(f,f,f,f,K.eK,f,f,new C.cFW(a2),f,f,f,"Fechar boletim",f),B.h,f,f,new A.t(w,f,f,f,f,f,B.af),f,f,f,f,f,f,f,f))
m.push(A.b8(f,new A.c8(new A.t(f,f,f,f,f,new A.aZ(B.aQ,B.aW,B.O,d,f,f),B.l),B.ax,A.cp(!1,new A.B(D.b6N,A.F(a0,B.i,f,B.d,B.e,0,f),f),B.W,!0),D.flJ),f,f,0,0,0,f))
if(g.a.c.w.length>1){d=A.a([],x.X)
for(a0=g.a.c.w,w=a0.length,i=0;i<a0.length;a0.length===w||(0,A.J)(a0),++i){h=a0[i]
l=h.d
if(l.length===0)l=h.c
k=h.x
d.push(new C.axA(l,k<=0?8:k))}a0=g.a.c.w.length
a0=a0<=1?0:g.as/(a0-1)
m.push(A.b8(108,new C.aGi(d,a0,new C.cFX(g),B.f,A9.dT,"Cenas do boletim",f),f,f,16,16,f,f))}if(s&&e.a!=="intro"){d=o.b
a0=d?B.dr:B.ci
d=d?B.cw:B.f
d=A.a([new C.a1N(a0,d,""+o.a,g.gbgd(),f,f),B.a8,new C.a1N(B.fU,B.f,""+n,g.gbj7(),f,f)],q)
if(e.a==="norma"&&B.b.S(e.y,"http"))B.c.v(d,A.a([B.a8,new C.a1N(U.hA,B.C,"Ver",new C.cFY(g,e),B.f,f)],q))
m.push(A.b8(132,A.x(d,B.i,f,B.d,B.e,0,B.j),f,f,f,12,f,f))}if(g.Q)m.push(new A.dL(!0,A.cS(g.ga5R(),new C.cFZ(g,u,v),f,f),f))
return A.Rz(new A.aK(B.Q,f,B.bK,B.t,m,f),D.ffE)}}
C.a1N.prototype={
A(d){var w=this,v=null,u=w.r
if(u==null)u=B.f.j(0.14)
return A.ca(v,A.x(A.a([A.v(v,A.am(w.c,w.d,v,v,v,21),B.h,v,v,new A.t(u,v,v,v,v,v,B.af),v,44,v,v,v,v,v,44),B.aa,A.d(w.e,v,v,v,v,v,X.lN,v,v,v)],x.p),B.i,v,B.d,B.e,0,B.j),B.E,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,v,v,v,v,v,!1,B.at)}}
C.Us.prototype={
J(){return new C.aox(new A.cq(B.aX,$.aA()),A.a([],x.V))},
c_n(){return this.f.$0()}}
C.aox.prototype={
a1(){this.a7()
this.lP()},
m(){var w=this.d
w.a4$=$.aA()
w.Y$=0
this.Z()},
lP(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$lP=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
o=$.b5().b
o===$&&A.e()
w=6
return A.b(o.a3("boletim_comentarios").aB(0,"id,autor_nome,texto,created_at").ab("boletim_id",s.a.c).ab("scene_index",s.a.d).cl(0,"created_at",!1),$async$lP)
case 6:r=e
if(s.c!=null)s.l(new C.cNd(s,r))
u=1
w=5
break
case 3:u=2
m=t.pop()
q=A.a3(m)
p=A.al(m)
if(s.c!=null)s.l(new C.cNe(s))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$lP,v)},
OO(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$OO=A.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:f=r.d
e=B.b.q(f.a.a)
if(J.aq(e)===0||r.a.e==null){w=1
break}r.l(new C.cNf(r))
t=4
l=$.b5()
k=l.b
k===$&&A.e()
k=k.gaO().e.a
q=k==null?null:k.r
k=q
if(k==null)k=null
else{k=k.c
k=k==null?null:J.w(k,"full_name")}if(C.jz(k).length!==0){k=q
if(k==null)k=null
else{k=k.c
k=k==null?null:J.w(k,"full_name")}j=C.jz(k)}else j="Usu\xe1rio"
p=j
l=l.b.a3("boletim_comentarios")
k=r.a
i=k.c
h=k.d
k=k.e
k.toString
w=7
return A.b(l.eM(0,A.a6(["boletim_id",i,"scene_index",h,"user_id",k,"autor_nome",p,"texto",e],x.N,x.C)).aB(0,"id,autor_nome,texto,created_at").Nu(0),$async$OO)
case 7:o=a1
f.cm(0,B.bO)
r.a.c_n()
if(r.c!=null)r.l(new C.cNg(r,o))
t=2
w=6
break
case 4:t=3
d=s.pop()
n=A.a3(d)
m=A.al(d)
if(r.c!=null){r.l(new C.cNh(r))
r.c.a0(x.q).f.aQ(D.dYt)}w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$OO,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.w,m=A.ad(d,B.fq,n).w
n=A.ad(d,B.X,n).w
w=x.p
v=A.F(A.a([D.baw,A.bd(o,o,o,o,K.eK,o,o,new C.cNi(d),o,o,o,"Fechar",o)],w),B.i,o,B.d,B.e,0,o)
u=A.E9(B.f.j(0.1),1,o)
if(p.f)t=D.aRJ
else{t=p.e.length
t=t===0?D.aRD:H.h2(!0,o,o,new C.cNj(p),t,o,B.ad,o,o,B.B,new C.cNk(),!1)}t=A.a1(t,1)
s=p.a.e!=null
r=s&&!p.r
s=s?"Escreva um coment\xe1rio\u2026":"Entre para comentar"
q=B.f.j(0.08)
r=A.a1(A.d5(o,B.u,!1,o,!0,B.t,o,A.d7(),p.d,o,o,o,o,o,2,A.en(o,new A.cb(4,A.r(999),B.A),o,Aq.jw,o,o,o,o,!0,o,o,o,o,o,o,q,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bQ,s,o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.E,!0,o,o,!0,r,!1,o,B.aT,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,new C.cNl(p),o,!1,o,o,!1,o,!0,o,B.ao,o,o,o,o,o,o,o,o,o,o,o,B.bu,!0,B.ag,o,B.b0,o,o,o,o),1)
s=A.ig(o,B.o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
return new A.B(new A.P(0,0,0,m.f.d),new A.a9(o,n.a.b*0.72,A.x(A.a([new A.B(D.b6S,v,o),u,t,A.cp(!0,new A.B(A1.a17,A.F(A.a([r,B.N,Z.yk(o,D.bwL,o,p.a.e!=null&&!p.r?p.gbjb():o,s,"Enviar coment\xe1rio")],w),B.i,o,B.d,B.e,0,o),o),B.W,!1)],w),B.i,o,B.d,B.e,0,B.j),o),o)}}
C.at5.prototype={
aT(){this.ba()
this.c_()
this.h1()},
m(){var w=this,v=w.bX$
if(v!=null)v.T(0,w.gfU())
w.bX$=null
w.Z()}}
C.b4l.prototype={}
C.axA.prototype={
gaq(){return this.a}}
C.aGi.prototype={
A(d){var w,v,u,t,s=this,r=A.a([],x.c)
for(w=s.c,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
r.push(new C.Ou(t.a,t.b))}return new C.a7t(r,B.k.K(s.d,0,1),s.e,null,8,22,3,s.y,s.z,null,s.as,null)}}
C.Ou.prototype={
gD(d){return this.b}}
C.a7t.prototype={
J(){return new C.aiG()},
ka(d){return this.e.$1(d)}}
C.aiG.prototype={
gaOF(){return Math.max(1e-9,B.c.c1(this.a.c,0,new C.c7h()))},
aAe(d){var w,v,u,t,s,r
for(w=A.h1(this.a.c,0,x.d),v=J.ag(w.a),w=w.b,u=new A.fP(v,w),t=0;u.t();){s=u.c
s=s>=0?new A.W(w+s,v.gC(v)):A.az(A.de())
r=s.a
t+=s.b.b/this.gaOF()
if(d<t-1e-9)return r}return this.a.c.length-1},
aAf(d,e){var w=B.k.K(d/Math.max(1,e),0,1)
this.e=w
this.a.ka(w)},
aH8(){var w=this
if(!w.d)return
w.l(new C.c7g(w))
w.a.toString},
A(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=A.aw(d).ax,i=l.aAe(l.a.d),h=new C.c7u(l),g=l.a.d,f=Math.min(1,g+0.05),e=Math.max(0,g-0.05)
g=j.k3
w=A.ae(k,k,g,k,k,k,k,k,k,k,k,15,k,k,B.V,k,1.25,!0,k,k,k,k,k,k,k,k).c3(l.a.Q)
v=l.a
u=v.r
t=v.w
s=v.as
v=h.$1(v.d)
r=h.$1(f)
h=h.$1(e)
q=l.d?1:0
p=P.ih(d,Q.dU)
o=l.a
p=A.a1(new A.fb(A.d(o.c[i].a,new A.z(i,x.h),1,B.x,k,k,w,k,k,k),p,k,B.ac,B.ac,new C.c7o(),new C.c7p(),k),1)
o=B.k.a6(o.d*100)
n=j.rx
m=x.p
return A.b4(k,k,k,A.x(A.a([F.ly(new C.c7q(),A.F(A.a([p,B.U,A.d(""+o+"%",k,k,k,k,k,w.c3o(n==null?g:n,R.my),k,k,k)],m),B.i,k,B.d,B.e,0,k),k,k,k,q),A.d9(new C.c7r(l,u+t,j))],m),B.as,k,B.d,B.F,0,B.j),!1,k,k,h,k,!0,k,!1,k,k,k,k,k,k,k,k,k,r,k,k,s,k,k,k,k,k,k,k,k,k,k,k,new C.c7s(l,e),k,k,k,k,new C.c7t(l,f),k,k,k,k,k,k,k,k,!0,k,k,k,k,k,k,B.S,v)}}
C.aZ8.prototype={
ag(b8,b9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=b9.b,a7=a4.f,a8=a6/2+(a7+a4.r)/2,a9=b9.a,b0=a9*a4.d,b1=new C.cLB(a4,b0,b9),b2=$.ar().r,b3=x.v,b4=A.a([],b3),b5=new A.bi(b2,B.a7,a5,a5,b4),b6=A.a([],b3),b7=new A.bi(b2,B.a7,a5,a5,b6)
for(b2=a4.b,w=A.h1(b2,0,x.d),v=J.ag(w.a),w=w.b,u=new A.fP(v,w),a7/=2,t=a4.w/2,s=a4.c,r=x.Z,q=0;u.t();q=n){p=u.c
p=p>=0?new A.W(w+p,v.gC(v)):A.az(A.de())
o=p.a
n=q+p.b.b/s*a9
m=q+(o===0?0:t)
l=n-(o===b2.length-1?0:t)
p=l-m
if(p<0.5)continue
k=Math.min(a7,p/2)
j=$.ar().r
i=A.a([],b3)
h=new A.bi(j,B.a7,a5,a5,i)
g=a8-k
i.push(new A.c3(m,g))
h.bC()
f=new A.aY(m,a8-b1.$1(m)+k)
i.push(f)
e=h.f
if(e!=null)f.bw(e)
h.bC()
f=m+k
e=new A.ec(m,a8-b1.$1(m),f,a8-b1.$1(m))
i.push(e)
d=h.f
if(d!=null)e.bw(d)
h.bC()
a0=Math.max(1,B.k.es(p/4))
for(p-=2*k,a1=1;a1<a0;++a1){a2=f+p*a1/a0
e=new A.aY(a2,a8-b1.$1(a2))
i.push(e)
d=h.f
if(d!=null)e.bw(d)
h.bC()}p=l-k
e=new A.aY(p,a8-b1.$1(l))
i.push(e)
d=h.f
if(d!=null)e.bw(d)
h.bC()
e=new A.ec(l,a8-b1.$1(l),l,a8-b1.$1(l)+k)
i.push(e)
d=h.f
if(d!=null)e.bw(d)
h.bC()
e=new A.aY(l,g)
i.push(e)
d=h.f
if(d!=null)e.bw(d)
h.bC()
p=new A.ec(l,a8,p,a8)
i.push(p)
e=h.f
if(e!=null)p.bw(e)
h.bC()
p=new A.aY(f,a8)
i.push(p)
f=h.f
if(f!=null)p.bw(f)
h.bC()
p=new A.ec(m,a8,m,g)
i.push(p)
g=h.f
if(g!=null)p.bw(g)
h.bC()
p=new A.di()
i.push(p)
g=h.f
if(g!=null)p.bw(g)
h.bC()
if(m<b0){p=h.b
g=h.c
f=A.it(i,!0,r)
p=new A.VR(new A.bi(j,p,g,a5,f),B.G,a5)
b4.push(p)
g=b5.f
if(g!=null)p.bw(g)
b5.bC()}if(l>b0){p=h.b
g=h.c
i=A.it(i,!0,r)
p=new A.VR(new A.bi(j,p,g,a5,i),B.G,a5)
b6.push(p)
j=b7.f
if(j!=null)p.bw(j)
b7.bC()}}$.ar()
a7=A.aC()
a7.r=a4.y.gB(0)
b8.b0(b7,a7)
a7=b8.c
J.bC(a7.save())
a7.clipRect(A.hx(new A.ac(0,0,b0,a6)),$.lJ()[1],!0)
a6=A.aC()
b2=a4.x
a6.r=b2.gB(b2)
b8.b0(b5,a6)
a7.restore()
a7=b1.$1(b0)
a9-=2.5
a3=A.d4(new A.ac(B.k.K(b0,2.5,a9)-2.5,a8-(a7+6)+3,B.k.K(b0,2.5,a9)+2.5,a8+3),A5.SJ)
a9=a3.d7(2)
a7=A.aC()
a7.r=a4.z.gB(0)
b8.b7(a9,a7)
a7=A.aC()
a7.r=b2.gB(b2)
b8.b7(a3,a7)},
bj(d){return!0}}
var z=a.updateTypes(["C(o8)","aa<~>()","C(n9)","c(o8)","n9(X<@,@>)","M(M,o8)","c(n9)","~()","p(rs,rs)","o8(X<@,@>)","X<c,@>(o8)","p(n9,n9)","bN(X<c,rs>)","X<c,@>(n9)","~([C?])","Us(A)","Tf(X<@,@>)","M(M,Ou)","n2(A,M,h?)"])
C.dTW.prototype={
$1(d){return d>=0&&d<this.a},
$S:34}
C.bEu.prototype={
$1(d){A.c9(d)
return d==null?null:B.k.aa(d)},
$S:584}
C.dP1.prototype={
$2(d,e){var w,v=e.f
if(v==null)v=A.du(2000,1,1,0,0,0)
w=d.f
return v.ad(0,w==null?A.du(2000,1,1,0,0,0):w)},
$S:z+8}
C.dWf.prototype={
$1(d){return B.b.ad(d,this.a)<=0},
$S:1}
C.dWg.prototype={
$2(d,e){return B.b.ad(e,d)},
$S:61}
C.e24.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
C.dUD.prototype={
$1(d){return d.a==="norma"&&B.b.S(d.r,"http")},
$S:z+0}
C.dUE.prototype={
$1(d){return d.r},
$S:z+3}
C.c3W.prototype={
$1(d){var w,v,u,t,s,r="imagem_credito",q="tipo",p="tipo_label",o=x.N,n=x.z,m=J.cL(d,o,n),l=C.jz(m.h(0,"kind")),k=l==="intro"||l==="outro"||l==="norma"?l:"norma",j=x.f,i=j.b(m.h(0,r))?J.cL(j.a(m.h(0,r)),o,n):B.bN,h=C.jz(m.h(0,"audio_url")),g=C.jz(m.h(0,"imagem_url"))
o=C.jz(m.h(0,q)).length===0?"generico":C.jz(m.h(0,q))
n=C.jz(m.h(0,p)).length===0?C.jz(m.h(0,q)):C.jz(m.h(0,p))
j=C.jz(m.h(0,"titulo"))
w=C.jz(m.h(0,"texto"))
v=h.length===0?"":A.le(h)
u=g.length===0?"":A.le(g)
t=C.jz(m.h(0,"cor_hex")).length===0?"#3B82F6":C.jz(m.h(0,"cor_hex"))
s=A.c9(m.h(0,"duracao_s"))
if(s==null)s=null
if(s==null)s=8
return new C.o8(k,o,n,j,w,v,u,t,s,C.jz(m.h(0,"url_fonte")),C.jz(i.h(0,"autor")),C.jz(i.h(0,"licenca")))},
$S:z+9}
C.c3X.prototype={
$1(d){return d.aJ()},
$S:z+10}
C.d2u.prototype={
$1(d){var w=this.a
if(d.b===w.gaBV())w=w.ghI()==="todos"||d.x===w.ghI()
else w=!1
return w},
$S:z+2}
C.d2v.prototype={
$2(d,e){return B.m.ad(B.c.cc(B.vF,d.x),B.c.cc(B.vF,e.x))},
$S:z+11}
C.d2l.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.d2k(w,d))},
$S:z+12}
C.d2k.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.d2m.prototype={
$0(){var w=this.a
w.w=!0
w.x=!1},
$S:0}
C.d2n.prototype={
$0(){var w=this.a,v=J.fx(x.j.a(B.R.bx(0,this.b,null)),x.f)
v=A.eU(v,new C.d2j(),v.$ti.i("L.E"),x.I)
v=A.I(v,A.N(v).i("L.E"))
w.f=v
w.w=!1},
$S:0}
C.d2j.prototype={
$1(d){return C.emg(J.cL(d,x.N,x.z),"juridico")},
$S:z+4}
C.d2o.prototype={
$1(d){return C.emg(J.cL(d,x.N,x.z),"juridico")},
$S:z+4}
C.d2p.prototype={
$1(d){var w
if(d.c.length!==0)w=d.e!=="sem_leis"||d.x==="juridico"
else w=!1
return w},
$S:z+2}
C.d2q.prototype={
$1(d){return d.aJ()},
$S:z+13}
C.d2r.prototype={
$0(){var w=this.a
w.f=this.b
w.x=w.y=w.w=!1},
$S:0}
C.d2s.prototype={
$0(){var w=this.a
w.y=!0
w.f=this.b
w.x=w.w=!1},
$S:0}
C.d2t.prototype={
$0(){var w=this.a
w.w=!1
w.x=J.bG(w.f)},
$S:0}
C.d2g.prototype={
$1(d){return J.cL(d,x.N,x.z)},
$S:47}
C.d2h.prototype={
$1(d){return C.jz(J.w(d,"titulo")).length>10},
$S:16}
C.d2i.prototype={
$2(d,e){return d+e.x},
$S:z+5}
C.d1W.prototype={
$1(d){var w=this.a
if(w.c!=null)w.az0(this.b,w.a.e,!0)},
$S:4}
C.d1Z.prototype={
$3(d,e,f){var w=null,v=this.b
return A.bD(w,B.L,new C.amC(v,J.w(this.a.r,A.n(v.a)),this.c,w),w,w,w)},
$C:"$3",
$R:3,
$S:1356}
C.d2_.prototype={
$4(d,e,f,g){var w,v,u,t=null
if(this.a)return g
w=A.dr(B.aw,e,t)
v=x.L
u=x.t
return new A.dK(w,!1,A.hd(A.lw(B.v,new A.aK(B.Q,t,B.bK,B.t,A.a([g,new A.dL(!0,A.cS(w,new C.d1Y(w),t,t),t)],x.p),t),t,new A.b_(w,new A.aL(0.94,1,u),u.i("b_<bp.T>"))),new A.b_(w,new A.aL(D.dl5,B.G,v),v.i("b_<bp.T>")),t,!0),t)},
$C:"$4",
$R:4,
$S:205}
C.d1Y.prototype={
$2(d,e){var w=null
return new A.c8(new A.t(w,w,w,w,w,new A.jq(B.v,0.5,B.O,w,0,A.a([B.f.j(0.28*(1-this.a.gB(0))),B.K],x.W),w,w),B.l),B.ax,w,D.ff_)},
$S:339}
C.d20.prototype={
$1(d){var w=0,v=A.m(x.a),u=this,t,s
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(C.Vu(),$async$$1)
case 2:t=f
s=u.a
if(s.c!=null)s.l(new C.d1X(s,t))
return A.k(null,v)}})
return A.l($async$$1,v)},
$S:250}
C.d1X.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.d2c.prototype={
$3(d,e,f){return D.b2R},
$S:115}
C.d2d.prototype={
$0(){return I.oI(this.a,null)},
$S:0}
C.d2f.prototype={
$0(){var w=this.a,v=this.b
if(w.ghI()===v.a)return
w.l(new C.d2e(w,v))},
$S:0}
C.d2e.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.d21.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.d22.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.d23.prototype={
$1(d){return d.w},
$S:z+3}
C.d25.prototype={
$0(){return this.a.bj6(this.b)},
$S:0}
C.d24.prototype={
$3(d,e,f){var w=null
return A.dY(C.e9S(this.a.x),B.v,w,276,w,w,w,!1,B.b5,B.b3,!1,w,w,w,w,w)},
$S:341}
C.d28.prototype={
$1(d){return d.e!=="sem_leis"},
$S:z+2}
C.d29.prototype={
$1(d){return d.b},
$S:z+6}
C.d2b.prototype={
$2(d,e){return B.N},
$S:11}
C.d2a.prototype={
$2(d,e){var w,v,u,t,s,r,q=this,p=null,o=q.b[e],n=A.ej(o+"T12:00:00"),m=q.a,l=o===m.gaBV(),k=o===q.c
if(l)w=C.vO(m.ghI()==="todos"?"noticias":m.ghI())
else w=B.y
v=A.r(16)
u=k?B.f.j(0.75):B.f.j(0.1)
u=A.ai(u,k?1.6:1)
if(k)t="HOJE"
else t=n==null?"":D.agj[A.mY(n)-1].toUpperCase()
t=A.d(t,p,1,p,p,p,A.ae(p,p,l?B.f:B.a4,p,p,p,p,p,p,p,p,10,p,p,B.V,p,p,!0,p,0.8,p,p,p,p,p,p),p,p,p)
s=A.d(n==null?o:""+A.dk(n),p,1,p,p,p,D.e2U,p,p,p)
if(q.d.k(0,o))r=l?B.f:M.kA
else r=B.K
return A.ca(p,A.v(p,A.x(A.a([t,s,A.v(p,p,B.h,p,p,new A.t(r,p,p,p,p,p,B.af),p,6,p,p,p,p,p,6)],x.p),B.i,p,B.aq,B.e,0,B.j),B.h,p,p,new A.t(w,p,u,v,p,p,B.l),p,p,p,p,Aj.N4,p,p,56),B.E,!1,new A.z("boletins-data-"+o,x.O),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.d27(m,o),p,p,p,p,p,p,p,p,p,p,p,!1,B.at)},
$S:335}
C.d27.prototype={
$0(){var w=this.a
return w.l(new C.d26(w,this.b))},
$S:0}
C.d26.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.d2w.prototype={
$1(d){return d.x},
$S:z+6}
C.cFL.prototype={
$2(d,e){var w,v,u,t,s=this.a
if(s.z){e.toString
return e}w=s.as
v=s.gIF()
u=v.x
u===$&&A.e()
u=B.dA.a8(0,B.k.K(u,0,1))*0.12
t=(w&1)===0?1.04+u:1.16-u
return A.eP(C.eZE(s.as,v.x),e,D.flk,1+(t-1)*this.b,null,null)},
$S:57}
C.cFK.prototype={
$3(d,e,f){return A.fj(A.f_(f,new A.q(0,(1-e)*18)),null,e)},
$S:86}
C.cG0.prototype={
$1(d){var w,v
if(d.b===B.mQ){w=this.a
w=w.cy===w.cx}else w=!1
if(w){w=this.a
w.cy=-1
w.akX(!0)
v=w.as
if(v<w.a.c.w.length-1)w.OP(v+1)
else if(w.c!=null){w.l(new C.cG_(w))
w.Tk()
w.qU()}}},
$S:182}
C.cG_.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cFN.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.cFO.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cFM(w))},
$S:0}
C.cFM.prototype={
$0(){return this.a.Q=!1},
$S:0}
C.cFy.prototype={
$0(){var w,v=this.a
if(v.c==null||!v.ax)return
v.akX(!0)
w=v.as+1
if(w<v.a.c.w.length)v.OP(w)
else{v.l(new C.cFx(v))
v.qU()}},
$S:0}
C.cFx.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cFP.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cFC.prototype={
$0(){var w=this.a
return w.ax=!w.ax},
$S:0}
C.cFJ.prototype={
$0(){var w=this.a,v=w.fr
v.a9(0)
v.v(0,this.b)
w=w.fx
w.a9(0)
w.v(0,this.c)},
$S:0}
C.cFz.prototype={
$0(){var w=this.a,v=w.as,u=this.b,t=u.b
u=u.a
u=t?u-1:u+1
w.fr.n(0,v,new A.Uf(u,!t))},
$S:0}
C.cFA.prototype={
$0(){var w=this.a,v=w.as,u=this.b,t=u.b
u=u.a
u=t?u-1:u+1
w.fr.n(0,v,new A.Uf(u,!t))},
$S:0}
C.cFB.prototype={
$0(){var w=this.a,v=this.b
w.fr.n(0,w.as,v)
return v},
$S:0}
C.cFw.prototype={
$1(d){var w=this.a,v=w.a.c.a
return new C.Us(A.n(v==null?"":v),w.as,w.dy,new C.cFv(w),null)},
$S:z+15}
C.cFv.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cFu(w))},
$S:0}
C.cFu.prototype={
$0(){var w,v=this.a,u=v.fx
v=v.as
w=u.h(0,v)
u.n(0,v,(w==null?0:w)+1)},
$S:0}
C.cFE.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.cFF.prototype={
$2(d,e){var w=e.x
return d+(w<=0?8:w)},
$S:z+5}
C.cFG.prototype={
$0(){return this.a.NV(this.b.y)},
$S:0}
C.cFI.prototype={
$2(d,e){var w=A.I(e,x.l)
if(d!=null)w.push(d)
return new A.aK(B.Q,null,B.bK,B.t,w,null)},
$S:129}
C.cFH.prototype={
$3(d,e,f){var w=null
return A.i_(y.e,B.v,960,new C.cFD(),B.b3,!1,w,w,w,w,w,B.cm,w)},
$S:341}
C.cFD.prototype={
$3(d,e,f){var w=null
return A.v(w,w,B.h,D.Zb,w,w,w,w,w,w,w,w,w,w)},
$S:42}
C.cFQ.prototype={
$3(d,e,f){var w=null,v=A.aH(this.a,B.C,0.35)
v.toString
return new A.c8(new A.t(w,w,w,w,w,new A.aZ(B.aQ,B.aW,B.O,A.a([v,B.L],x.W),w,w),B.l),B.ax,w,w)},
$S:115}
C.cFR.prototype={
$3(d,e,f){var w=null
return A.v(w,w,B.h,D.a_8,w,w,w,w,w,w,w,w,w,w)},
$S:42}
C.cFS.prototype={
$3(d,e,f){var w=null
return A.v(w,w,B.h,D.a_8,w,w,w,w,w,w,w,w,w,w)},
$S:42}
C.cFT.prototype={
$3(d,e,f){var w=null
return A.v(w,w,B.h,D.Zb,w,w,w,w,w,w,w,w,w,w)},
$S:42}
C.cFU.prototype={
$0(){var w=this.a
return w.OP(w.as-1)},
$S:0}
C.cFV.prototype={
$0(){var w=this.a
return w.OP(w.as+1)},
$S:0}
C.cFW.prototype={
$0(){return I.oI(this.a,null)},
$S:0}
C.cFX.prototype={
$1(d){var w=this.a
return w.OP(B.k.a6(d*(w.a.c.w.length-1)))},
$S:45}
C.cFY.prototype={
$0(){return this.a.NV(this.b.y)},
$S:0}
C.cFZ.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a.ga5R().x
r===$&&A.e()
w=D.b1Z.a8(0,r)
v=A.ad(d,B.X,x.w).w
if(r<0.3)u=r/0.3
else u=r>0.7?(1-r)/0.3:1
r=this.b
v=A.f_(new A.c8(new A.t(s,s,s,s,s,new A.aZ(B.a2,B.aE,B.O,A.a([B.K,r,r,B.K],x.W),D.cEl,s),B.l),B.ax,s,s),new A.q((-1+2*w)*v.a.a,0))
r=B.k.K(u,0,1)
t=x.p
return new A.aK(B.Q,s,B.bK,B.t,A.a([v,A.aP(A.fj(A.eP(B.v,A.x(A.a([A.d(C.f88(this.c),s,s,s,s,s,A.ae(s,s,B.f,s,s,s,s,s,s,s,s,12,s,s,B.V,s,s,!0,s,4,s,s,s,s,s,s),s,s,s)],t),B.i,s,B.d,B.F,0,B.j),s,0.6+0.4*w,s,s),s,r),s,s,s)],t),s)},
$S:54}
C.cNd.prototype={
$0(){var w=this.a,v=J.fx(this.b,x.f)
v=A.eU(v,new C.cNc(),v.$ti.i("L.E"),x.Q)
v=A.I(v,A.N(v).i("L.E"))
w.e=v
w.f=!1},
$S:0}
C.cNc.prototype={
$1(d){return C.emm(J.cL(d,x.N,x.z))},
$S:z+16}
C.cNe.prototype={
$0(){return this.a.f=!1},
$S:0}
C.cNf.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cNg.prototype={
$0(){var w=this.a
B.c.eu(w.e,0,C.emm(J.cL(this.b,x.N,x.z)))
w.r=!1},
$S:0}
C.cNh.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cNi.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.cNk.prototype={
$2(d,e){return B.z},
$S:11}
C.cNj.prototype={
$2(d,e){var w=null,v=this.a.e[e],u=v.b,t=x.p
return A.F(A.a([A2.Ir(B.o.j(0.25),A.d(u[0].toUpperCase(),w,w,w,w,w,T.bY,w,w,w),w,w,w,18),B.ah,A.a1(A.x(A.a([A.d(u,w,w,w,w,w,B.iC,w,w,w),B.aO,A.d(v.c,w,w,w,w,w,D.e1Y,w,w,w)],t),B.n,w,B.d,B.e,0,B.j),1)],t),B.n,w,B.d,B.e,0,w)},
$S:1361}
C.cNl.prototype={
$1(d){return this.a.OO()},
$S:2}
C.c7h.prototype={
$2(d,e){return d+e.b},
$S:z+17}
C.c7g.prototype={
$0(){return this.a.d=!1},
$S:0}
C.c7u.prototype={
$1(d){var w=this.a
return w.a.c[w.aAe(d)].a+", "+B.k.a6(d*100)+"%"},
$S:133}
C.c7t.prototype={
$0(){return this.a.a.ka(this.b)},
$S:0}
C.c7s.prototype={
$0(){return this.a.a.ka(this.b)},
$S:0}
C.c7q.prototype={
$3(d,e,f){return A.f_(f,new A.q(0,4*(1-e)))},
$C:"$3",
$R:3,
$S:52}
C.c7p.prototype={
$2(d,e){var w=A.I(e,x.l)
if(d!=null)w.push(d)
return new A.aK(B.a2,null,B.Y,B.t,w,null)},
$S:129}
C.c7o.prototype={
$2(d,e){var w=x.L
return new A.dK(e,!1,A.hd(d,new A.b_(x.o.a(e),new A.aL(D.dl6,B.G,w),w.i("b_<bp.T>")),null,!0),null)},
$S:67}
C.c7r.prototype={
$2(d,e){var w=null,v=this.a,u=Math.max(44,this.b+12),t=v.d,s=t?1:0
t=t?$.HL():$.b7s()
return A.ca(B.bs,new A.a9(w,u,F.ly(new C.c7k(v,this.c),w,w,w,t,s),w),B.E,!1,w,w,w,v.gbEY(),new C.c7l(v,e),new C.c7m(v),w,new C.c7n(v,e),w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,!1,B.at)},
$S:256}
C.c7l.prototype={
$1(d){var w=this.a
w.l(new C.c7i(w))
w.aAf(d.b.a,this.b.b)},
$S:150}
C.c7i.prototype={
$0(){return this.a.d=!0},
$S:0}
C.c7n.prototype={
$1(d){return this.a.aAf(d.b.a,this.b.b)},
$S:30}
C.c7m.prototype={
$1(d){return this.a.aH8()},
$S:37}
C.c7k.prototype={
$3(d,e,f){var w=this.a,v=w.a.d
return F.ly(new C.c7j(w,e,this.b),null,null,null,$.Dp(),v)},
$C:"$3",
$R:3,
$S:z+18}
C.c7j.prototype={
$3(d,e,f){var w,v,u,t,s=null,r=this.a,q=r.a.c,p=r.gaOF(),o=B.k.K(e,0,1)
r=r.a
w=r.r
v=r.w
u=r.x
t=r.y
r=r.z
return A.cB(s,s,s,new C.aZ8(q,p,o,this.b,w,v,u,t,r,this.c.k2,s),B.ay)},
$C:"$3",
$R:3,
$S:79}
C.cLB.prototype={
$1(d){var w=(d-this.b)/(this.c.a*0.11),v=this.a
return v.f+v.r*v.e*Math.exp(-w*w)},
$S:5};(function aliases(){var w=C.at5.prototype
w.b9T=w.m})();(function installTearOffs(){var w=a._instance_0u,v=a.installInstanceTearOff
w(C.apn.prototype,"gbja","lP",1)
var u
v(u=C.amD.prototype,"gaN5",0,0,null,["$1","$0"],["aN6","Tk"],14,0,0)
w(u,"gbj9","BV",1)
w(u,"gbgd","Oh",1)
w(u,"gbj7","bj8",7)
w(C.aox.prototype,"gbjb","OO",1)
w(C.aiG.prototype,"gbEY","aH8",7)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.bA,[C.dTW,C.bEu,C.dWf,C.e24,C.dUD,C.dUE,C.c3W,C.c3X,C.d2u,C.d2l,C.d2j,C.d2o,C.d2p,C.d2q,C.d2g,C.d2h,C.d1W,C.d1Z,C.d2_,C.d20,C.d2c,C.d21,C.d22,C.d23,C.d24,C.d28,C.d29,C.d2w,C.cFK,C.cG0,C.cFw,C.cFE,C.cFH,C.cFD,C.cFQ,C.cFR,C.cFS,C.cFT,C.cFX,C.cNc,C.cNl,C.c7u,C.c7q,C.c7l,C.c7n,C.c7m,C.c7k,C.c7j,C.cLB])
u(A.T,[C.rs,C.o8,C.n9,C.Tf,C.axA,C.Ou])
u(A.co,[C.dP1,C.dWg,C.d2v,C.d2i,C.d1Y,C.d2b,C.d2a,C.cFL,C.cFF,C.cFI,C.cFZ,C.cNk,C.cNj,C.c7h,C.c7p,C.c7o,C.c7r])
u(A.Q,[C.zg,C.amC,C.Us,C.a7t])
u(A.Z,[C.b4l,C.at5,C.aox,C.aiG])
t(C.apn,C.b4l)
u(A.c7,[C.d2k,C.d2m,C.d2n,C.d2r,C.d2s,C.d2t,C.d1X,C.d2d,C.d2f,C.d2e,C.d25,C.d27,C.d26,C.cG_,C.cFN,C.cFO,C.cFM,C.cFy,C.cFx,C.cFP,C.cFC,C.cFJ,C.cFz,C.cFA,C.cFB,C.cFv,C.cFu,C.cFG,C.cFU,C.cFV,C.cFW,C.cFY,C.cNd,C.cNe,C.cNf,C.cNg,C.cNh,C.cNi,C.c7g,C.c7t,C.c7s,C.c7i])
t(C.amD,C.at5)
u(A.R,[C.a1N,C.aGi])
t(C.aZ8,A.bw)
w(C.at5,A.iK)
v(C.b4l,A.hk)})()
A.bm(b.typeUniverse,JSON.parse('{"amC":{"Q":[],"h":[]},"Us":{"Q":[],"h":[]},"zg":{"Q":[],"h":[]},"apn":{"Z":["zg"],"hk":[]},"amD":{"Z":["amC"]},"a1N":{"R":[],"h":[]},"aox":{"Z":["Us"]},"aGi":{"R":[],"h":[]},"a7t":{"Q":[],"h":[]},"aiG":{"Z":["a7t"]},"aZ8":{"bw":[],"aO":[]}}'))
var y={h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/capa-noticias.webp",e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/lei-padrao.webp"}
var x=(function rtii(){var w=A.G
return{o:w("c6<M>"),y:w("o8"),d:w("Ou"),s:w("o<o8>"),X:w("o<axA>"),c:w("o<Ou>"),W:w("o<E>"),v:w("o<dG>"),T:w("o<c>"),p:w("o<h>"),K:w("o<n9>"),V:w("o<Tf>"),Y:w("O<n9>"),j:w("O<@>"),m:w("X<c,rs>"),P:w("X<c,@>"),f:w("X<@,@>"),w:w("dc"),a:w("bN"),C:w("T"),Z:w("dG"),k:w("rs"),i:w("+count,mine(p,C)"),N:w("c"),L:w("aL<q>"),t:w("aL<M>"),O:w("z<c>"),h:w("z<p>"),_:w("ed<p>"),l:w("h"),I:w("n9"),Q:w("Tf"),q:w("fC"),b:w("M"),z:w("@"),S:w("p"),g:w("O<@>?"),u:w("p?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aCg=new A.ep(-0.35,0.25)
D.aCm=new A.ep(-0.35,-0.2)
D.aCo=new A.ep(0.35,0.25)
D.aCu=new A.ep(0.35,-0.2)
D.aHV=new C.o8("outro","noticia","Encerramento","Encerramento","\xc9 isso por hoje. Toque em qualquer fonte para ler a mat\xe9ria completa.","",y.h,"#DC2626",6,"","","")
D.aJ5=new A.aE(0,460,0,1/0)
D.er2=new A.H("Seja o primeiro a comentar.",null,B.bQ,null,null,null,null,null,null,null,null)
D.aRD=new A.cV(B.v,null,null,D.er2,null)
D.eiq=new A.H("Carregando...",null,B.bQ,null,null,null,null,null,null,null,null)
D.aRJ=new A.cV(B.v,null,null,D.eiq,null)
D.euv=new A.H("Este boletim ainda n\xe3o tem cenas.",null,B.bu,null,null,null,null,null,null,null,null)
D.aS0=new A.cV(B.v,null,null,D.euv,null)
D.Zb=new A.E(1,0.10196078431372549,0.07450980392156863,0.0196078431372549,B.p)
D.a_8=new A.E(1,0.0784313725490196,0.06666666666666667,0.043137254901960784,B.p)
D.aXY=new A.E(1,0.21568627450980393,0.2549019607843137,0.3176470588235294,B.p)
D.b1Z=new A.hA(0.7,0,0.3,1)
D.aV3=new A.E(1,0.10196078431372549,0.054901960784313725,0.0196078431372549,B.p)
D.cqG=w([B.fe,B.oU,D.aV3],x.W)
D.c4g=new A.aZ(B.n4,B.h7,B.O,D.cqG,null,null)
D.aLv=new A.t(null,null,null,null,null,D.c4g,B.l)
D.b2R=new A.c8(D.aLv,B.ax,null,null)
D.b6N=new A.P(16,10,8,14)
D.b6S=new A.P(16,12,8,10)
D.b7n=new A.P(16,6,16,4)
D.b8P=new A.P(24,72,24,16)
D.ehs=new A.H("Coment\xe1rios",null,A3.dN,null,null,null,null,null,null,null,null)
D.baw=new A.aQ(1,B.P,D.ehs,null)
D.bvC=new A.a7(B.jB,15,B.f,null,null,null)
D.bsI=new A.ah(983367,"MaterialIcons",!0)
D.bwL=new A.a7(D.bsI,18,B.f,null,null,null)
D.brS=new A.ah(61974,"MaterialIcons",!1)
D.byo=new A.a7(D.brS,28,B.a4,null,null,null)
D.bsD=new A.ah(63509,"MaterialIcons",!1)
D.byX=new A.a7(D.bsD,18,B.be,null,null,null)
D.bzz=new A.a7(B.jB,13.5,B.a4,null,null,null)
D.cBa=w([],x.s)
D.QN=w([],x.K)
D.cEl=w([0,0.4,0.6,1],A.G("o<M>"))
D.dJF=new A.aJ("todos","Todos",Ae.yZ)
D.dLE=new A.aJ("juridico","Leis",B.c8)
D.dJX=new A.aJ("noticias","Not\xedcias",B.eh)
D.dJz=new A.aJ("concursos","Concursos",B.co)
D.cLO=w([D.dJF,D.dLE,D.dJX,D.dJz],A.G("o<+(c,c,ah)>"))
D.agj=w(["seg","ter","qua","qui","sex","s\xe1b","dom"],x.T)
D.dl5=new A.q(0,0.07)
D.dl6=new A.q(0,0.45)
D.SM=new A.Uf(0,!1)
D.buJ=new A.a7(W.ef,12,M.kA,null,null,null)
D.aZQ=new A.E(1,0.7333333333333333,0.9686274509803922,0.8156862745098039,B.p)
D.e9l=new A.u(!0,D.aZQ,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.el4=new A.H("Visto",null,D.e9l,null,null,null,null,null,null,null,null)
D.cWQ=w([D.buJ,Ag.TN,D.el4],x.p)
D.dPX=new A.dl(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cWQ,null)
D.eqj=new A.H("Entre para curtir.",null,null,null,null,null,null,null,null,null,null)
D.dYf=new A.et(D.eqj,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.t,null)
D.ejr=new A.H("N\xe3o foi poss\xedvel enviar o coment\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.dYt=new A.et(D.ejr,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.t,null)
D.emR=new A.H("N\xe3o foi poss\xedvel salvar a curtida.",null,null,null,null,null,null,null,null,null,null)
D.dYC=new A.et(D.emR,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.t,null)
D.evk=new A.H("Coment\xe1rios dispon\xedveis ap\xf3s aplicar o schema na base.",null,null,null,null,null,null,null,null,null,null)
D.dYF=new A.et(D.evk,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.t,null)
D.enB=new A.H("Fonte n\xe3o dispon\xedvel para esta cena.",null,null,null,null,null,null,null,null,null,null)
D.dYM=new A.et(D.enB,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.t,null)
D.ehf=new A.H("O \xe1udio desta cena n\xe3o conseguiu come\xe7ar.",null,null,null,null,null,null,null,null,null,null)
D.dYT=new A.et(D.ehf,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.t,null)
D.e1Y=new A.u(!0,B.f_,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2U=new A.u(!0,B.f,null,null,null,null,19,B.al,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3G=new A.u(!0,B.jj,null,null,null,null,14.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3J=new A.u(!0,B.f,null,null,null,null,10.5,B.V,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e85=new A.u(!0,B.f,null,null,null,null,10.5,B.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8a=new A.u(!0,B.a4,null,null,null,null,10.5,B.V,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8i=new A.u(!0,B.a4,null,null,null,null,12,null,B.bG,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efZ=new A.u(!0,B.c_,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aVS=new A.E(1,0.996078431372549,0.9529411764705882,0.7803921568627451,B.p)
D.eau=new A.u(!0,D.aVS,null,null,null,null,11.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ej8=new A.H("Esta cena est\xe1 sem narra\xe7\xe3o. O texto segue na tela e avan\xe7a sozinho.",null,D.eau,B.I,null,null,null,null,null,null,null)
D.fea=new A.z("boletim-cena-imagem-topo",x.O)
D.feO=new A.z("boletins-capa-hero",x.O)
D.ff_=new A.z("boletim-entrada-luz",x.O)
D.ffu=new A.z("boletim-abertura-gradiente-tipo",x.O)
D.ffE=new A.z("boletim-player-tela-toda",x.O)
D.ffQ=new A.z("boletim-abertura-capa-tipo",x.O)
D.fid=new A.z("boletins-faixa-datas",x.O)
D.flk=new A.z("boletim-ken-burns",x.O)
D.flJ=new A.z("boletim-progresso-sobre-imagem",x.O)
D.flR=new A.z("boletins-painel-onda",x.O)
D.fmP=new A.z("boletins-capa-efeito-laranja-embaixo",x.O)
D.fnW=new A.z("boletins-selo-horario",x.O)
D.fo1=new A.z("boletim-fundo-noticiario",x.O)})()};
(a=>{a["IgZnvpLr9S1eXmzBlnQOwe0UJK0="]=a.current})($__dart_deferred_initializers__);