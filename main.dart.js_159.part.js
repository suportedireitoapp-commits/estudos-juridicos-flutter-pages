((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,N,C={
dTB(d,e){if(e<=0||d.a===0)return!1
if(d.k(0,e-1))return!0
return new A.R(d,new C.dDs(e),A.N(d).i("R<1>")).gD(0)/e>=0.9},
e1p(d){var w,v,u,t,s,r=x.g.a(d.h(0,"cenas_concluidas"))
if(r==null)r=[]
w=x.Y
v=A.cm(new A.e_(J.bC(r,new C.bw8(),x.u),w),w.i("K.E"))
w=A.c8(d.h(0,"total_cenas"))
u=w==null?null:B.l.a8(w)
if(u==null)u=0
r=d.h(0,"boletim_id")
r=A.n(r==null?"":r)
w=A.c8(d.h(0,"cena_atual"))
w=w==null?null:B.l.a8(w)
if(w==null)w=0
t=J.A(d.h(0,"completo"),!0)||C.dTB(v,u)
s=d.h(0,"atualizado_em")
return new C.qR(r,w,u,v,t,A.ey(A.n(s==null?"":s)))},
aYH(){var w=0,v=A.l(x.l),u,t,s,r,q,p,o,n,m,l,k,j
var $async$aYH=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:k=A
j=J
w=3
return A.b(A.bl(),$async$aYH)
case 3:l=k.bg(j.w(e.a,"boletins_progresso_v1"))
if(l==null||l.length===0){u=A.H(x.N,x.k)
w=1
break}try{q=x.f
p=x.N
o=x.z
t=J.cZ(q.a(B.U.bA(0,l,null)),p,o)
s=A.H(p,x.k)
for(n=J.dl(t),n=n.gS(n);n.t();){r=n.gC(n)
J.bm(s,r.a,C.e1p(J.cZ(q.a(r.b),p,o)))}u=s
w=1
break}catch(i){u=A.H(x.N,x.k)
w=1
break}case 1:return A.j(u,v)}})
return A.k($async$aYH,v)},
apW(d){var w=0,v=A.l(x.H),u,t,s,r,q,p
var $async$apW=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.bl(),$async$apW)
case 2:q=f
p=J.ka(J.hp(d))
B.c.b9(p,new C.dyK())
u=A.H(x.N,x.P)
for(t=A.c3(p,0,A.cw(200,"count",x.S),A.a_(p).c),s=t.$ti,t=new A.b0(t,t.gD(0),s.i("b0<at.E>")),s=s.i("at.E");t.t();){r=t.d
if(r==null)r=s.a(r)
u.m(0,r.a,r.aE())}w=3
return A.b(q.aQ("String","boletins_progresso_v1",B.U.bi(u,null)),$async$apW)
case 3:return A.j(null,v)}})
return A.k($async$apW,v)},
U5(){var w=0,v=A.l(x.l),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$U5=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.aYH(),$async$U5)
case 3:a4=a7
t=5
g=$.b1().b
g===$&&A.f()
r=g
g=r.gaN().e.a
q=g==null?null:g.r
if(q==null){u=a4
w=1
break}w=8
return A.b(r.a0("boletim_progresso").aD(0,"boletim_id,cena_atual,total_cenas,cenas_concluidas,completo,atualizado_em").aa("user_id",q.a).cb(0,"atualizado_em",!1).bD(200),$async$U5)
case 8:p=a7
for(g=J.fv(p,x.f),f=J.aj(g.a),g=g.$ti,e=new A.fX(f,g.i("fX<1>")),g=g.c,d=x.N,a0=x.z;e.t();){o=g.a(f.gC(f))
n=C.e1p(J.cZ(o,d,a0))
if(n.a.length===0)continue
a1=n.a
a2=J.w(a4,n.a)
a2=a2==null?null:a2.aTX(n)
if(a2==null)a2=n
J.bm(a4,a1,a2)}w=9
return A.b(A.Cv(),$async$U5)
case 9:m=a7
for(g=m.b,g=g.gS(g);g.t();){l=g.gC(g)
if(!J.zG(l,"boletim-visto:"))continue
k=J.a3Y(l,14)
j=J.w(a4,k)
if(j!=null&&!j.e)J.bm(a4,k,new C.qR(k,j.b,j.c,j.d,!0,j.f))
else if(j==null)J.bm(a4,k,new C.qR(k,0,0,B.at1,!0,null))}w=10
return A.b(C.apW(a4),$async$U5)
case 10:t=2
w=7
break
case 5:t=4
a5=s.pop()
i=A.a2(a5)
h=A.am(a5)
w=7
break
case 4:w=2
break
case 7:u=a4
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$U5,v)},
a3m(a0){var w=0,v=A.l(x.k),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a3m=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.aYH(),$async$a3m)
case 3:j=a2
i=a0.a
h=J.P(j)
g=h.h(j,i)
f=g==null?null:g.aTX(a0)
e=f==null?a0:f
h.m(j,i,e)
w=4
return A.b(C.apW(j),$async$a3m)
case 4:w=e.e?5:6
break
case 5:w=7
return A.b(A.zr(B.q,A.dU(["boletim-visto:"+i,"boletim:"+i,"boletim-aviso:"+i],x.N),!1),$async$a3m)
case 7:case 6:t=9
i=$.b1().b
i===$&&A.f()
r=i
i=r.gaN().e.a
q=i==null?null:i.r
if(q==null){u=e
w=1
break}i=r.a0("boletim_progresso")
h=q.a
g=e.a
n=e.b
m=e.c
l=e.d
l=A.G(l,A.N(l).c)
B.c.ew(l)
w=12
return A.b(i.hf(A.a5(["user_id",h,"boletim_id",g,"cena_atual",n,"total_cenas",m,"cenas_concluidas",l,"completo",e.e,"atualizado_em",new A.aL(Date.now(),0,!1).cU().c4()],x.N,x.C),"user_id,boletim_id"),$async$a3m)
case 12:t=2
w=11
break
case 9:t=8
d=s.pop()
p=A.a2(d)
o=A.am(d)
w=11
break
case 8:w=2
break
case 11:u=e
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a3m,v)},
dDs:function dDs(d){this.a=d},
qR:function qR(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bw8:function bw8(){},
dyK:function dyK(){},
eKn(d){if(d<=0)return B.bj
return A.cA(0,0,B.l.ac(B.l.U(d,8,60)*1000),0,0)},
eHw(d,e){var w,v=B.f3.ar(0,B.l.U(e,0,1))
switch(B.m.a4(d,4)){case 0:w=D.aBy
break
case 1:w=D.aBD
break
case 2:w=D.aBz
break
default:w=D.aBu
break}return A.dXr(w,new A.f0(-w.a,-w.b),v)},
dTI(d){var w
switch(C.x3(d)){case"noticias":w="assets/images/boletins/capa-abertura-noticias.webp"
break
case"concursos":w="assets/images/boletins/capa-abertura-concursos.webp"
break
default:w="assets/images/boletins/capa-abertura-leis.webp"
break}return w},
eK2(d,e){var w,v,u,t=A.ey(e+"T12:00:00")
if(t==null)t=new A.aL(Date.now(),0,!1)
w=A.au(x.N)
for(v=13;v>=0;--v){u=t.eJ(0-864e8*v)
w.E(0,""+A.cH(u)+"-"+B.b.aM(B.m.n(A.cB(u)),2,"0")+"-"+B.b.aM(B.m.n(A.d9(u)),2,"0"))}w.v(0,new A.R(d,new C.dFE(e),A.N(d).i("R<1>")))
w=A.G(w,w.$ti.c)
B.c.b9(w,new C.dFF())
return w},
eRT(d,e){var w=d==="todos"?B.vn:A.a([d],x.T),v=A.a_(w).i("R<1>")
v=A.G(new A.R(w,new C.dMh(e),v),v.i("K.E"))
return v},
x3(d){var w
switch(d==null?null:B.b.q(d)){case"noticias":w="noticias"
break
case"concursos":w="concursos"
break
default:w="juridico"
break}return w},
ve(d){var w
switch(C.x3(d)){case"noticias":w=B.xz
break
case"concursos":w=B.bb
break
default:w=B.dD
break}return w},
dUH(d){var w
switch(C.x3(d)){case"noticias":w="Boletim de Not\xedcias"
break
case"concursos":w="Boletim de Concursos"
break
default:w="Boletim de Leis"
break}return w},
ecW(d,e){var w
switch(C.x3(d)){case"noticias":w=e===1?"1 not\xedcia":""+e+" not\xedcias"
break
case"concursos":w=e===1?"1 concurso":""+e+" concursos"
break
default:w=e===1?"1 norma":""+e+" normas"
break}return w},
eQQ(d){var w
switch(C.x3(d)){case"noticias":w="PR\xd3XIMA NOT\xcdCIA"
break
case"concursos":w="PR\xd3XIMO CONCURSO"
break
default:w="PR\xd3XIMA LEI"
break}return w},
b_1(d){var w
switch(C.x3(d)){case"noticias":w="21h"
break
case"concursos":w="20h"
break
default:w="9h"
break}return w},
eIJ(d,e,f){var w=A.a_(d)
w=A.fn(new A.eL(new A.R(d,new C.dE6(),w.i("R<1>")),new C.dE7(),w.i("eL<1,c>")))
if(w==null)if(B.b.O(e,"http"))w=e
else w=C.x3(f)==="noticias"?y.h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/capa-juridico.webp"
return w},
jd(d){var w=d==null?null:B.b.q(J.a3(d))
return w==null?"":w},
e7a(d,e){var w,v=B.b.q(A.a7(d,"#",""))
if(v.length===6){w=A.b9("FF"+v,16)
if(w!=null)return A.db(w)}return e},
eE3(d){var w,v,u
if(!B.b.O(d,"http"))return null
w=A.jQ(d)
v=w==null?null:B.b.cI(w.glp(w),A.V("^www\\.",!0,!1,!1,!1),"")
u=B.c.gN((v==null?"":v).split("."))
if(u.length===0)return null
return u[0].toUpperCase()+B.b.aC(u,1)},
e7F(d){var w=A.ey(d+"T12:00:00")
if(w==null)return d
return D.af4[A.nd(w)-1]+", "+B.b.aM(B.m.n(A.d9(w)),2,"0")+" de "+O.yJ[A.cB(w)-1]},
aYr(){var w=new A.aL(Date.now(),0,!1).cU().eJ(-108e8)
return""+A.cH(w)+"-"+B.b.aM(B.m.n(A.cB(w)),2,"0")+"-"+B.b.aM(B.m.n(A.d9(w)),2,"0")},
e4P(d,e){var w,v,u,t=C.jd(d.h(0,"thumbnail_url")),s=d.h(0,"id"),r=C.x3(C.jd(d.h(0,"tipo")).length===0?e:C.jd(d.h(0,"tipo"))),q=C.jd(d.h(0,"data_ref")),p=C.jd(d.h(0,"titulo")),o=C.jd(d.h(0,"subtitulo")),n=C.jd(d.h(0,"status")).length===0?"pronto":C.jd(d.h(0,"status")),m=A.c8(d.h(0,"duracao_s"))
m=m==null?null:B.l.a8(m)
if(m==null)m=0
w=t.length===0?"":A.lq(t)
v=C.jd(d.h(0,"youtube_url"))
u=x.g.a(d.h(0,"roteiro_json"))
if(u==null)u=[]
u=J.fv(u,x.f)
u=A.f3(u,new C.bVU(),u.$ti.i("K.E"),x.y)
u=A.G(u,A.N(u).i("K.E"))
return new C.mJ(s,q,p,o,n,m,w,u,r,v,!1)},
e4V(d){var w,v,u="autor_nome"
C.jd(d.h(0,"id"))
w=C.jd(d.h(0,u)).length===0?"Usu\xe1rio":C.jd(d.h(0,u))
v=C.jd(d.h(0,"texto"))
C.jd(d.h(0,"created_at"))
return new C.RR(w,v)},
dFE:function dFE(d){this.a=d},
dFF:function dFF(){},
dMh:function dMh(d){this.a=d},
dE6:function dE6(){},
dE7:function dE7(){},
nF:function nF(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
mJ:function mJ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bVU:function bVU(){},
bVV:function bVV(){},
RR:function RR(d,e){this.b=d
this.c=e},
yB:function yB(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
am2:function am2(d,e){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.w=!0
_.z=_.y=_.x=!1
_.c=_.a=null},
cPG:function cPG(d){this.a=d},
cPH:function cPH(){},
cPx:function cPx(d){this.a=d},
cPw:function cPw(d,e){this.a=d
this.b=e},
cPy:function cPy(d){this.a=d},
cPz:function cPz(d,e){this.a=d
this.b=e},
cPv:function cPv(){},
cPA:function cPA(){},
cPB:function cPB(){},
cPC:function cPC(){},
cPD:function cPD(d,e){this.a=d
this.b=e},
cPE:function cPE(d,e){this.a=d
this.b=e},
cPF:function cPF(d){this.a=d},
cPs:function cPs(){},
cPt:function cPt(){},
cPu:function cPu(){},
cP7:function cP7(d,e){this.a=d
this.b=e},
cPa:function cPa(d,e,f){this.a=d
this.b=e
this.c=f},
cPb:function cPb(d){this.a=d},
cP9:function cP9(d){this.a=d},
cPc:function cPc(d){this.a=d},
cP8:function cP8(d,e){this.a=d
this.b=e},
cPo:function cPo(){},
cPp:function cPp(d){this.a=d},
cPr:function cPr(d,e){this.a=d
this.b=e},
cPq:function cPq(d,e){this.a=d
this.b=e},
cPd:function cPd(){},
cPe:function cPe(){},
cPf:function cPf(){},
cPh:function cPh(d,e){this.a=d
this.b=e},
cPg:function cPg(d){this.a=d},
cPk:function cPk(){},
cPl:function cPl(){},
cPn:function cPn(){},
cPm:function cPm(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cPj:function cPj(d,e){this.a=d
this.b=e},
cPi:function cPi(d,e){this.a=d
this.b=e},
cPI:function cPI(){},
ajl:function ajl(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ajm:function ajm(d,e,f,g,h,i,j,k){var _=this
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
_.em$=j
_.bO$=k
_.c=_.a=null},
cu2:function cu2(d,e){this.a=d
this.b=e},
cu1:function cu1(){},
cuh:function cuh(d){this.a=d},
cug:function cug(d){this.a=d},
cu4:function cu4(d){this.a=d},
cu5:function cu5(d){this.a=d},
cu3:function cu3(d){this.a=d},
ctQ:function ctQ(d){this.a=d},
ctP:function ctP(d){this.a=d},
cu6:function cu6(d,e){this.a=d
this.b=e},
ctU:function ctU(d){this.a=d},
cu0:function cu0(d,e,f){this.a=d
this.b=e
this.c=f},
ctR:function ctR(d,e){this.a=d
this.b=e},
ctS:function ctS(d,e){this.a=d
this.b=e},
ctT:function ctT(d,e){this.a=d
this.b=e},
ctO:function ctO(d){this.a=d},
ctN:function ctN(d){this.a=d},
ctM:function ctM(d){this.a=d},
ctW:function ctW(){},
ctX:function ctX(){},
ctY:function ctY(d,e){this.a=d
this.b=e},
cu_:function cu_(){},
ctZ:function ctZ(){},
ctV:function ctV(){},
cu7:function cu7(d){this.a=d},
cu8:function cu8(){},
cu9:function cu9(){},
cua:function cua(){},
cub:function cub(d){this.a=d},
cuc:function cuc(d){this.a=d},
cud:function cud(d){this.a=d},
cue:function cue(d,e){this.a=d
this.b=e},
cuf:function cuf(d,e,f){this.a=d
this.b=e
this.c=f},
a0e:function a0e(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
T1:function T1(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
alh:function alh(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=!1
_.c=_.a=null},
cAK:function cAK(d,e){this.a=d
this.b=e},
cAJ:function cAJ(){},
cAL:function cAL(d){this.a=d},
cAM:function cAM(d){this.a=d},
cAN:function cAN(d,e){this.a=d
this.b=e},
cAO:function cAO(d){this.a=d},
cAP:function cAP(d){this.a=d},
cAR:function cAR(){},
cAQ:function cAQ(d){this.a=d},
cAS:function cAS(d){this.a=d},
ap8:function ap8(){},
aXH:function aXH(){}},D,O,P,Q,R,F,S,T,U,V,W,X,G,Y,E,Z,A_,H,A0,A1,A2,A3,A4,I,A5,A6,K,A7,A8,A9,Aa,Ab,Ac,Ad,Ae,Af,L,M,Ag,Ah
J=c[1]
A=c[0]
B=c[2]
N=c[568]
C=a.updateHolder(c[88],C)
D=c[960]
O=c[670]
P=c[947]
Q=c[239]
R=c[950]
F=c[377]
S=c[431]
T=c[362]
U=c[712]
V=c[963]
W=c[541]
X=c[556]
G=c[407]
Y=c[847]
E=c[828]
Z=c[291]
A_=c[345]
H=c[288]
A0=c[346]
A1=c[640]
A2=c[508]
A3=c[961]
A4=c[440]
I=c[443]
A5=c[495]
A6=c[688]
K=c[784]
A7=c[748]
A8=c[842]
A9=c[962]
Aa=c[120]
Ab=c[142]
Ac=c[279]
Ad=c[522]
Ae=c[469]
Af=c[542]
L=c[397]
M=c[249]
Ag=c[222]
Ah=c[498]
C.qR.prototype={
aE(){var w,v=this,u=v.d
u=A.G(u,A.N(u).c)
B.c.ew(u)
w=v.f
w=w==null?null:w.cU().c4()
return A.a5(["boletim_id",v.a,"cena_atual",v.b,"total_cenas",v.c,"cenas_concluidas",u,"completo",v.e,"atualizado_em",w],x.N,x.z)},
aTX(d){var w,v,u,t,s,r=this,q=A.cm(r.d,x.S)
q.v(0,d.d)
w=r.c
v=d.c
w=w>v?w:v
u=d.f
if(u==null)u=A.di(2000,1,1,0,0,0)
t=r.f
s=u.j6(t==null?A.di(2000,1,1,0,0,0):t)?d:r
u=r.e||d.e||C.dTB(q,w)
return new C.qR(r.a,s.b,w,q,u,s.f)}}
C.nF.prototype={
aE(){var w,v=this,u=x.N,t=A.H(u,x.z)
t.m(0,"kind",v.a)
t.m(0,"tipo",v.b)
t.m(0,"tipo_label",v.c)
t.m(0,"titulo",v.d)
t.m(0,"texto",v.e)
t.m(0,"audio_url",v.f)
t.m(0,"imagem_url",v.r)
t.m(0,"cor_hex",v.w)
t.m(0,"duracao_s",v.x)
t.m(0,"url_fonte",v.y)
w=v.z
if(w.length!==0||v.Q.length!==0)t.m(0,"imagem_credito",A.a5(["autor",w,"licenca",v.Q],u,u))
return t},
gaq(){return this.d}}
C.mJ.prototype={
aE(){var w=this,v=w.w,u=A.a_(v).i("aa<1,U<c,@>>")
v=A.G(new A.aa(v,new C.bVV(),u),u.i("at.E"))
return A.a5(["id",w.a,"tipo",w.x,"data_ref",w.b,"titulo",w.c,"subtitulo",w.d,"status",w.e,"duracao_s",w.f,"thumbnail_url",w.r,"youtube_url",w.y,"roteiro_json",v],x.N,x.z)},
gaq(){return this.c},
gfo(){return this.f}}
C.RR.prototype={}
C.yB.prototype={
K(){return new C.am2(A.a([],x.K),A.H(x.N,x.k))}}
C.am2.prototype={
ghx(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=w==null?"todos":C.x3(w)}return v},
gazz(){var w=this.e
return w===$?this.e=C.aYr():w},
gbOn(){switch(this.ghx()){case"noticias":var w="As manchetes que importam, todo dia"
break
case"concursos":w="Editais e vagas que importam, todo dia"
break
case"juridico":w="Seu v\xeddeo di\xe1rio de direito"
break
default:w="Leis, concursos e not\xedcias do dia"
break}return w},
gaEl(){var w=J.bO(this.f,new C.cPG(this))
w=A.G(w,w.$ti.i("K.E"))
B.c.b9(w,new C.cPH())
return w},
a2(){this.a7()
$.aJ.dm$.push(this)
this.lD()},
p(){$.aJ.jV(this)
this.a5()},
oi(d){if(d===B.ff)this.lD()},
lD(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$lD=A.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:C.U5().b2(new C.cPx(r),x.H)
if(r.c!=null)r.l(new C.cPy(r))
q="boletins_snapshot_v2_todos"
t=4
w=7
return A.b(A.bl(),$async$lD)
case 7:p=a5
o=A.bg(J.w(p.a,q))
if(o!=null&&o.length!==0&&r.c!=null){r.l(new C.cPz(r,o))
r.auF()}t=2
w=6
break
case 4:t=3
a2=s.pop()
n=A.a2(a2)
m=A.am(a2)
w=6
break
case 3:w=2
break
case 6:t=9
e=$.b1().b
e===$&&A.f()
w=12
return A.b(e.a0("boletins_juridicos").aD(0,"id,tipo,data_ref,titulo,subtitulo,status,duracao_s,roteiro_json,youtube_url,thumbnail_url,created_at").jR("status",["pronto","sem_leis"]).cb(0,"data_ref",!1).bD(90).aL(0,B.bj),$async$lD)
case 12:l=a5
e=J.fv(l,x.f)
e=A.f3(e,new C.cPA(),e.$ti.i("K.E"),x.I)
d=A.N(e).i("R<K.E>")
a0=A.G(new A.R(e,new C.cPB(),d),d.i("K.E"))
k=a0
w=13
return A.b(A.bl(),$async$lD)
case 13:j=a5
w=J.aq(k)!==0?14:16
break
case 14:e=k
d=A.a_(e).i("aa<1,U<c,@>>")
e=A.G(new A.aa(e,new C.cPC(),d),d.i("at.E"))
w=17
return A.b(j.aQ("String",q,B.U.bi(e,null)),$async$lD)
case 17:w=15
break
case 16:w=18
return A.b(J.l2(j,q),$async$lD)
case 18:case 15:if(r.c!=null){r.l(new C.cPD(r,k))
r.auF()}t=2
w=11
break
case 9:t=8
a3=s.pop()
i=A.a2(a3)
h=A.am(a3)
a1=J.a3(i)
w=B.b.k(a1,"PGRST205")||B.b.k(a1,"Could not find the table")||B.b.k(a1,"42P01")?19:20
break
case 19:w=21
return A.b(r.ZQ("noticias"),$async$lD)
case 21:g=a5
if(r.c!=null)r.l(new C.cPE(r,g))
w=1
break
case 20:if(r.c!=null)r.l(new C.cPF(r))
w=11
break
case 8:w=2
break
case 11:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$lD,v)},
ZQ(d){return this.bhr(d)},
bhr(a4){var w=0,v=A.l(x.X),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$ZQ=A.h(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a2=C.aYr()
if(a4==="concursos"){u=D.PM
w=1
break}if(a4==="juridico"){u=A.a([new C.mJ("sem-leis-"+A.n(a2),a2,"Boletim de Leis, "+C.e7F(a2),"Aguardando carga oficial de leis (resenha_diaria) na base","sem_leis",0,"",D.cuJ,"juridico","",!0)],x.K)
w=1
break}t=4
j=$.b1().b
j===$&&A.f()
w=7
return A.b(j.a0("noticias_juridicas").aD(0,"id,titulo,resumo,link,imagem_url,fonte,data_publicacao").r7("titulo","is",null).cb(0,"data_publicacao",!1).bD(10).aL(0,B.bj),$async$ZQ)
case 7:r=a6
j=J.fv(r,x.f)
j=A.f3(j,new C.cPs(),j.$ti.i("K.E"),x.P)
i=A.N(j).i("R<K.E>")
h=A.G(new A.R(j,new C.cPt(),i),i.i("K.E"))
q=h
if(J.aq(q)===0){u=D.PM
w=1
break}p=A.a([new C.nF("intro","noticia","Boletim","Boletim de Not\xedcias","Boa noite. As "+J.aq(q)+" manchetes jur\xeddicas mais recentes da base para voc\xea conferir agora. Modo pr\xe9via sem narra\xe7\xe3o, com trilha de jornal.","",y.h,"#DC2626",8,"","","")],x.s)
for(j=q,i=j.length,g=0;g<j.length;j.length===i||(0,A.I)(j),++g){o=j[g]
f=J.w(o,"titulo")
f=f==null?null:B.b.q(J.a3(f))
if(f==null)f=""
e=J.w(o,"resumo")
e=e==null?null:B.b.q(J.a3(e))
if((e==null?"":e).length===0){e=J.w(o,"titulo")
e=e==null?null:B.b.q(J.a3(e))
if(e==null)e=""}else{e=J.w(o,"resumo")
e=e==null?null:B.b.q(J.a3(e))
if(e==null)e=""}d=J.w(o,"imagem_url")
d=d==null?null:B.b.q(J.a3(d))
if(B.b.O(d==null?"":d,"http")){d=J.w(o,"imagem_url")
d=d==null?null:B.b.q(J.a3(d))
if(d==null)d=""}else d=y.h
a0=J.w(o,"link")
a0=a0==null?null:B.b.q(J.a3(a0))
if(a0==null)a0=""
J.bi(p,new C.nF("norma","noticia","Not\xedcia",f,e,"",d,"#DC2626",10,a0,"",""))}J.bi(p,D.aH4)
n=p
m=B.l.ac(J.kE(n,0,new C.cPu()))
p=A.a([new C.mJ("preview-noticias-"+A.n(a2),a2,"Boletim de Not\xedcias, pr\xe9via do dia",""+J.aq(q)+" manchetes reais, texto e trilha de jornal, sem narra\xe7\xe3o","pronto",m,"",n,"noticias","",!0)],x.K)
u=p
w=1
break
t=2
w=6
break
case 4:t=3
a3=s.pop()
l=A.a2(a3)
k=A.am(a3)
u=D.PM
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$ZQ,v)},
auF(){var w,v,u=this,t=u.a.d
if(t==null||t.length===0||u.z)return
for(w=J.aj(u.f);w.t();){v=w.gC(w)
if(A.n(v.a)===t&&v.e!=="sem_leis"){u.z=!0
$.aJ.p1$.push(new C.cP7(u,v))
return}}},
awM(d,e,f){var w,v,u,t=this
if(d.e==="sem_leis")return
w=t.c
w.toString
v=A.ac(w,B.aB,x.w).w.ax
w=t.c
w.toString
w=A.ad(w,!1)
u=f&&!v?Ah.l3:B.cP
w.ai(A.brY(null,!0,!0,new C.cPa(t,d,e),B.hY,null,u,new C.cPb(v),x.H)).b2(new C.cPc(t),x.a)},
bev(d){return this.awM(d,null,!1)},
bfm(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="noticias",g="PlayfairDisplay",f=A.zl(a0),e=a1?0:A.ac(a0,B.by,x.w).w.r.b,d=C.dTI(j.ghx()==="todos"?h:j.ghx())
switch(j.ghx()==="todos"?h:j.ghx()){case"noticias":w=Z.j_
break
case"concursos":w=Ae.ql
break
default:w=B.bs
break}v=A.aI(C.ve(j.ghx()==="todos"?h:j.ghx()),B.B,0.72)
v.toString
u=C.ve(j.ghx()==="todos"?h:j.ghx())
t=A.aI(C.ve(j.ghx()==="todos"?h:j.ghx()),B.B,0.52)
t.toString
s=x.W
v=A.a([u,t,v],s)
t=A.cW(0,new A.pV(A.dQ(d,B.aG,i,i,i,i,new C.cPo(),!1,B.b1,B.b_,!0,i,D.f71,i,i,i),B.aG,!0,i),i,0,0,0)
u=A.cW(0,new A.co(new A.u(i,i,i,i,i,new A.aZ(B.ab,B.aG,B.R,A.a([B.B.j(0.62),B.B.j(0.25),B.J],s),B.dv,i),B.k),B.aI,i,i),i,0,0,0)
r=C.ve(j.ghx()==="todos"?h:j.ghx()).j(0.18)
q=C.ve(j.ghx()==="todos"?h:j.ghx()).j(0.4)
p=A.aI(C.ve(j.ghx()==="todos"?h:j.ghx()),B.B,0.88)
p.toString
s=A.bh(0,new A.co(new A.u(i,i,i,i,i,new A.aZ(B.aT,B.b7,B.R,A.a([B.J,r,q,p],s),B.yF,i),B.k),B.aI,i,D.feE),f*0.52,i,0,0,i,i)
p=A.cW(0,A.N4(90,!0,w,i,!0,!0),i,0,0,0)
r=A.bh(0,new A.AX(C.ve(j.ghx()==="todos"?h:j.ghx()),w,!0,D.fdK),i,i,0,0,i,i)
q=a1?460:230
o=A.d("Boletins",i,1,i,i,i,A.af(i,i,B.f,i,i,i,i,i,g,i,i,a1?32:28,i,i,B.aN,i,1.02,!0,i,i,i,i,i,i,i,i),i,i,i)
switch(j.ghx()){case"noticias":n="de Not\xedcias"
break
case"concursos":n="de Concursos"
break
case"juridico":n="de Leis"
break
default:n="do dia"
break}m=x.p
n=A.a([o,A.d(n,i,1,i,i,i,A.af(i,i,w,i,i,i,i,i,g,i,i,a1?34:30,B.bw,i,B.E,i,1.02,!0,i,i,i,i,i,i,i,i),i,i,i),B.ak,A.d(j.gbOn(),i,2,i,i,i,A.af(i,i,B.f.j(0.92),i,i,i,i,i,g,i,i,13.5,B.bw,i,i,i,i,!0,i,i,i,i,i,i,i,i),i,i,i)],m)
if(j.ghx()!=="todos"){o=B.B.j(0.35)
l=A.r(999)
k=A.ah(w.j(0.65),1)
B.c.v(n,A.a([B.N,A.t(i,A.M(A.a([A.ak(H.ld,w,i,i,i,13),A0.iH,new A.bP(1,B.ao,A.d("Todo dia \xe0s "+C.b_1(j.ghx())+", hor\xe1rio de Bras\xedlia",i,1,B.w,i,i,A1.Aj,i,i,i),i)],m),B.j,i,B.d,B.H,0,i,i),B.h,i,i,new A.u(o,i,k,l,i,i,B.k),i,i,D.ffK,i,A_.kg,i,i,i)],m))}return A.dL(B.eM,A.t(i,new A.aN(B.V,i,B.c1,B.t,A.a([t,u,s,p,r,new A.B(new A.O(a2,e+16,a2,24),A.x(A.a([new A.dK(new C.cPp(a0),"Voltar",i),B.bH,new A.b7(new A.aD(0,q,0,1/0),A.x(n,B.n,i,B.d,B.e,0,B.i),i)],m),B.n,i,B.d,B.e,0,B.i),i)],m),i),B.h,i,i,new A.u(i,i,i,i,i,new A.aZ(B.ab,B.aG,B.R,v,B.yQ,i),B.k),i,f,i,i,i,i,i,i),B.a3,i)},
bfq(){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=A.r(999),j=A.ah(B.f.j(0.1),1),i=x.p,h=A.a([],i)
for(w=x.O,v=0;v<4;++v){u=D.cEV[v]
t=u.a
s=m.d
if(s===$){r=m.a.c
s=m.d=r==null?"todos":C.x3(r)}if(s===t)r=t==="todos"?D.aWh:C.ve(t)
else r=B.J
q=new A.ap(999,999)
s=m.d
if(s===$){p=m.a.c
s=p==null?"todos":C.x3(p)
m.d=s
o=s}else o=s
p=s===t?B.f:B.a2
p=A.ak(u.c,p,l,l,l,16)
n=o===t?B.f:B.a2
h.push(new A.aO(1,B.Q,A.cN(l,A.iF(l,new A.aV(B.F,B.ap,B.e,B.j,l,B.i,l,0,A.a([p,B.aS,new A.bP(1,B.ao,A.d(u.b,l,1,B.w,l,l,new A.o(!0,n,l,l,l,l,13.5,B.aN,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l),l)],i),l),l,B.aH,new A.u(r,l,l,new A.aC(q,q,q,q),l,l,B.k),B.ha,l,l,l,l,A3.a_z,l,l),B.D,!1,new A.z("boletins-toggle-"+t,w),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.cPr(m,u),l,l,l,l,l,l,l,l,l,l,!1,B.aL),l))}return A.t(l,A.M(h,B.j,l,B.d,B.e,0,l,l),B.h,l,l,new A.u(B.x,l,j,k,l,l,B.k),l,l,l,l,B.f5,l,l,l)},
beZ(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="boletim-tag-horario-"
if(a1.e==="sem_leis"){w=B.x.j(0.65)
v=A.r(18)
u=A.ah(B.f.j(0.12),1)
t=A.t(d,D.bvw,B.h,d,d,new A.u(B.f.j(0.06),d,d,A.r(12),d,d,B.k),d,72,d,d,d,d,d,72)
s=x.p
r=A.a([],s)
q=a1.b
if(q.length!==0)r.push(A.d(C.e7F(q).toUpperCase(),d,d,d,d,d,D.e0Q,d,d,d))
r.push(B.ad)
q=A.n(a1.a)
p=a1.x
o=C.ve(p).j(0.22)
n=A.r(999)
r.push(A.t(d,A.d("Leis \xe0s "+C.b_1(p),d,d,d,d,d,D.awM,d,d,d),B.h,d,d,new A.u(o,d,d,n,d,d,B.k),d,d,new A.z(a0+q,x.O),d,E.y8,d,d,d))
r.push(B.ad)
r.push(A.d(a1.c,d,2,B.w,d,d,D.e0M,d,d,d))
q=a1.d
if(q.length!==0)B.c.v(r,A.a([B.ad,A.d(q,d,2,B.w,d,d,D.e0V,d,d,d)],s))
return A.t(d,A.M(A.a([t,B.ci,A.a0(A.x(r,B.n,d,B.d,B.e,0,B.i),1)],s),B.j,d,B.d,B.e,0,d,d),B.h,d,d,new A.u(w,d,u,v,d,d,B.k),d,d,d,B.cf,B.bf,d,d,d)}w=a1.x
m=C.ve(w)
v=a1.a
l=J.w(this.r,A.n(v))
u=l==null
t=u?d:l.e
k=t===!0
j=!1
if(!k)if(!u){if(l.b>0){u=l.d
u=u.gby(u)}else u=j
j=u}u=a1.w
t=A.a_(u)
s=t.i("R<1>")
i=new A.R(u,new C.cPd(),s).gD(0)
h=C.eIJ(u,a1.r,w)
t=A.fn(new A.eL(new A.R(u,new C.cPe(),s),new C.cPf(),t.i("eL<1,c>")))
g=C.e7a(t==null?"":t,m)
t=A.r(18)
s=A.ah(B.f.j(0.08),1)
r=x.p
q=A.dL(A.r(12),new A.ab(84,72,new A.aN(B.V,d,B.c1,B.t,A.a([A.hH(h,B.v,276,new C.cPg(a1),B.b_,!1,d,d,d,d,d,B.ck,d),new A.co(new A.u(d,d,d,d,d,new A.aZ(B.aP,B.b5,B.R,A.a([g.j(0.35),B.J],x.W),d,d),B.k),B.aI,d,d)],r),d),d),B.a3,d)
p=A.d(C.dUH(w).toUpperCase(),d,d,d,d,d,A.af(d,d,m,d,d,d,d,d,d,d,d,10.5,d,d,B.K,d,d,!0,d,1,d,d,d,d,d,d),d,d,d)
o=A.n(v)
n=x.O
f=m.j(0.22)
e=A.r(999)
o=A.a([p,A.t(d,A.d("\xe0s "+C.b_1(w),d,d,d,d,d,D.awM,d,d,d),B.h,d,d,new A.u(f,d,d,e,d,d,B.k),d,d,new A.z(a0+o,n),d,E.y8,d,d,d)],r)
if(k){v=A.n(v)
o.push(A.t(d,D.dIh,B.h,d,d,new A.u(A4.qf,d,d,A.r(999),d,d,B.k),d,d,new A.z("boletim-selo-visto-"+v,n),d,E.y8,d,d,d))}else if(j){v=A.n(v)
p=m.j(0.22)
f=A.r(999)
o.push(A.t(d,A.d("Continuar da cena "+(l.b+1),d,d,d,d,d,D.e3Y,d,d,d),B.h,d,d,new A.u(p,d,d,f,d,d,B.k),d,d,new A.z("boletim-selo-retomar-"+v,n),d,E.y8,d,d,d))}v=A.a([A.cv(B.aA,o,B.h4,d,4,6),B.aD,A.d(a1.c,d,2,B.w,d,d,E.avq,d,d,d)],r)
p=a1.d
if(p.length!==0)B.c.v(v,A.a([B.cD,A.d(p,d,2,B.w,d,d,K.Tp,d,d,d)],r))
v.push(B.ak)
v.push(A.M(A.a([D.bwH,B.bD,new A.bP(1,B.ao,A.d(""+B.l.fD(a1.f/60)+" min \xb7 "+u.length+" cenas \xb7 "+C.ecW(w,i),d,1,B.w,d,d,A7.mH,d,d,d),d)],r),B.j,d,B.d,B.e,0,d,d))
return A.cN(d,A.t(d,A.M(A.a([q,B.ci,A.a0(A.x(v,B.n,d,B.d,B.e,0,B.i),1),B.P,A.t(d,B.a44,B.h,d,d,new A.u(m,d,d,d,d,d,B.ag),d,44,d,d,d,d,d,44)],r),B.j,d,B.d,B.e,0,d,d),B.h,d,d,new A.u(B.x,d,s,t,d,d,B.k),d,d,d,B.cf,B.bf,d,d,d),B.D,!1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new C.cPh(this,a1),d,d,d,d,d,d,d,d,d,d,!1,B.aL)},
bf5(){var w=null,v=C.aYr(),u=J.bO(this.f,new C.cPk()),t=u.$ti.i("eL<1,c>"),s=A.cm(new A.eL(u,new C.cPl(),t),t.i("K.E")),r=C.eK2(s,v)
return new A.ab(w,76,M.fV(!0,w,w,new C.cPm(this,r,v,s),r.length,w,w,w,w,B.F,new C.cPn(),!1),D.fae)},
A(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=", hor\xe1rio de Bras\xedlia.",e=A.ac(a4,B.Y,x.w).w.a.a>=1024,d=e?56:24,a0=h.gbez(),a1=h.bfm(a4,e,d),a2=x.p,a3=A.a([h.bf5(),B.aa,h.bfq(),Ac.bQ],a2)
if(h.y){w=B.al.j(0.12)
v=A.r(14)
u=A.ah(B.al.j(0.35),1)
a3.push(A.t(g,A.M(A.a([D.bw3,B.ah,A.a0(A.d("Modo pr\xe9via com as manchetes reais de noticias_juridicas. Aplique docs/sql/boletins_juridicos_schema.sql na base para publicar com narra\xe7\xe3o.",g,g,g,g,g,D.e8W,g,g,g),1)],a2),B.j,g,B.d,B.e,0,g,g),B.h,g,g,new A.u(w,g,u,v,g,g,B.k),g,g,g,B.fC,Ad.m2,g,g,g))}if(h.w&&J.bG(h.f))for(t=0;t<3;++t){w=new A.ap(18,18)
a3.push(A.t(g,g,B.h,g,g,new A.u(B.f.j(0.06),g,g,new A.aC(w,w,w,w),g,g,B.k),g,104,g,B.cf,g,g,g,g))}else if(h.x&&J.bG(h.f))a3.push(Ab.dZL(a0))
else{w=A.a([],a2)
for(v=h.gaEl(),u=v.length,s=0;s<v.length;v.length===u||(0,A.I)(v),++s)w.push(h.beZ(v[s]))
for(v=h.gaEl(),v=new A.aa(v,new C.cPI(),A.a_(v).i("aa<1,c>")).dd(0),v=C.eRT(h.ghx(),v),u=v.length,r=x.O,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){q=v[s]
p=C.ve(q)
o=h.e
if(o===$)o=h.e=C.aYr()
n=C.aYr()
m=B.x.j(0.6)
l=new A.ap(18,18)
k=new A.as(p.j(0.45),1,B.C,-1)
j=A.ak(H.ld,p,g,g,g,26)
i=A.d(C.dUH(q),g,g,g,g,g,A9.Ui,g,g,g)
w.push(A.t(g,new A.aV(B.F,B.d,B.e,B.j,g,B.i,g,0,A.a([j,B.W,new A.aO(1,B.Q,A.x(A.a([i,A.d(o===n?"Ainda n\xe3o saiu hoje. Ele chega todo dia \xe0s "+C.b_1(q)+f:"Sem boletim neste dia. Ele sai todo dia \xe0s "+C.b_1(q)+f,g,g,g,g,g,K.Tp,g,g,g)],a2),B.n,g,B.d,B.e,0,B.i),g)],a2),g),B.h,g,g,new A.u(m,g,new A.br(k,k,k,k),new A.aC(l,l,l,l),g,g,B.k),g,g,new A.z("boletins-faltando-"+q,r),B.cf,B.bf,g,g,g))}B.c.v(a3,w)}return A.t(g,Aa.e1C(A.bo(!0,g,A.a([a1,new A.B(new A.O(d,20,d,0),A.x(a3,B.n,g,B.d,B.e,0,B.i),g)],a2),g,g,B.uc,g,g,B.A,!1),a0),B.h,B.M,g,g,g,g,g,g,g,g,g,g)}}
C.ajl.prototype={
K(){var w=x.S
return new C.ajm(A.pa(),A.pa(),A.pa(),A.au(w),A.H(w,x.i),A.H(w,w),null,null)}}
C.ajm.prototype={
gI4(){var w,v=this,u=v.r
if(u===$){w=A.cs(null,B.bj,null,1,null,v)
v.r!==$&&A.bb()
v.r=w
u=w}return u},
ga47(){var w,v=this,u=v.w
if(u===$){w=A.cs(null,L.it,null,1,null,v)
v.w!==$&&A.bb()
v.w=w
u=w}return u},
gOv(){var w=this.a.c.w
return w.length===0?null:w[this.as]},
aKn(d){var w,v,u=this
if(d!=null)u.x=d
if(!u.x||u.z||!u.y||!u.ax)u.gI4().b_(0)
else{w=u.gI4()
v=w.r
if(!(v!=null&&v.a!=null)){v=w.x
v===$&&A.f()
v=v<1}else v=!1
if(v)w.ce(0)}},
S9(){return this.aKn(null)},
agO(d,e){return A.dn(this.gI4(),new C.cu2(this,e),d,null)},
agN(d){return this.agO(d,1)},
bnM(d){if(this.z)return d
return A.kB(new C.cu1(),d,B.aE,B.ne,new A.z("boletim-entrada-cena-"+this.as,x.O),new A.b_(0,1,x.t),x.Z)},
bb(){var w,v=this
v.bR()
w=v.c
w.toString
v.y=A.ma(w).a
w=v.c
w.toString
v.z=A.ac(w,B.aB,x.w).w.ax
v.S9()},
aiL(d){var w,v,u,t=this
if(d)t.at.E(0,t.as)
w=t.a.c.w.length
v=t.at
u=C.dTB(v,w)
C.a3m(new C.qR(A.n(t.a.c.a),t.as,w,A.cm(v,x.S),u,new A.aL(Date.now(),0,!1)))},
bJ4(){return this.aiL(!1)},
a2(){var w,v,u,t=this
t.a7()
w=t.a
v=w.d
u=w.e
if(u!=null){w=w.c.w.length
t.as=B.m.U(u,0,w===0?0:w-1)
if(v!=null)t.at.v(0,v.d)}else if(v!=null){t.at.v(0,v.d)
if(v.e)w=0
else{w=v.b
u=v.c
w=B.m.U(w,0,u<=0?0:u-1)}u=t.a.c.w.length
t.as=B.m.U(w,0,u===0?0:u-1)}w=t.d.a9
t.CW=new A.dY(w,w.$ti.i("dY<1>")).cQ(new C.cuh(t))
t.yl()
t.Or()
t.ve(!1)},
p(){var w,v,u=this,t=u.db
if(t!=null)t.T(0)
t=u.dx
if(t!=null)t.T(0)
t=u.CW
if(t!=null)t.T(0)
u.gI4().p()
u.ga47().p()
t=u.d
t.b_(0)
w=u.e
w.b_(0)
v=u.f
v.b_(0)
t.p()
w.p()
v.p()
u.b64()},
yl(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$yl=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=s.e
w=6
return A.b(n.MM("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/news-bg.mp3"),$async$yl)
case 6:w=7
return A.b(n.k_(B.G5),$async$yl)
case 7:s.ay=!0
w=8
return A.b(s.qA(),$async$yl)
case 8:u=1
w=5
break
case 3:u=2
l=t.pop()
r=A.a2(l)
q=A.am(l)
w=5
break
case 2:w=1
break
case 5:u=10
n=s.f
w=13
return A.b(n.ask(A.dXH("assets/audio/swoosh.mp3",null,null)),$async$yl)
case 13:w=14
return A.b(n.hi(0.6),$async$yl)
case 14:s.ch=!0
u=1
w=12
break
case 10:u=9
k=t.pop()
p=A.a2(k)
o=A.am(k)
w=12
break
case 9:w=1
break
case 12:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$yl,v)},
qA(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$qA=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ay){w=1
break}n=r.gOv()
m=n==null?null:n.a
q=(m==null?"intro":m)==="norma"?0.06:0.12
t=4
m=r.e
w=7
return A.b(m.hi(q),$async$qA)
case 7:w=r.ax?8:10
break
case 8:w=11
return A.b(m.e5(0),$async$qA)
case 11:w=9
break
case 10:w=12
return A.b(m.dh(0),$async$qA)
case 12:case 9:t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.a2(k)
o=A.am(k)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$qA,v)},
Jq(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Jq=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ch){w=1
break}t=4
o=r.f
w=7
return A.b(o.fV(0,B.a1),$async$Jq)
case 7:w=8
return A.b(o.hi(0.6),$async$Jq)
case 8:w=9
return A.b(o.e5(0),$async$Jq)
case 9:t=2
w=6
break
case 4:t=3
m=s.pop()
q=A.a2(m)
p=A.am(m)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Jq,v)},
ve(d){return this.bxz(d)},
bxz(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$ve=A.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=r.db
if(h!=null)h.T(0)
q=r.gOv()
if(q==null){w=1
break}p=++r.cx
k=r.gOv()
h=r.gI4()
j=k==null?null:k.x
h.e=C.eKn(j==null?0:j)
h.b_(0)
h.sB(0,r.z?1:0)
r.S9()
if(d&&r.as>0&&q.a!=="intro"){r.Jq()
h=r.dx
if(h!=null)h.T(0)
if(r.c!=null)r.l(new C.cu4(r))
r.ga47().ll(0,0)
r.dx=A.cz(L.it,new C.cu5(r))}r.qA()
w=q.f.length===0?3:4
break
case 3:t=6
w=9
return A.b(r.d.b_(0),$async$ve)
case 9:t=2
w=8
break
case 6:t=5
g=s.pop()
o=A.a2(g)
n=A.am(g)
w=8
break
case 5:w=2
break
case 8:r.acU(q)
w=1
break
case 4:t=11
h=r.d
w=14
return A.b(h.b_(0),$async$ve)
case 14:if(!J.A(p,r.cx)){w=1
break}w=15
return A.b(h.MM(q.f),$async$ve)
case 15:if(!J.A(p,r.cx)){w=1
break}w=16
return A.b(h.fV(0,B.a1),$async$ve)
case 16:r.cy=p
w=r.ax?17:18
break
case 17:w=19
return A.b(h.e5(0),$async$ve)
case 19:case 18:t=2
w=13
break
case 11:t=10
f=s.pop()
m=A.a2(f)
l=A.am(f)
h=r.c
if(h!=null){h.a_(x.q).f.aJ(D.dQD)
r.acU(q)}w=13
break
case 10:w=2
break
case 13:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$ve,v)},
acU(d){var w=this,v=w.db
if(v!=null)v.T(0)
if(!w.ax)return
v=d.x
w.db=A.cz(A.cA(0,0,0,0,v<3?8:B.l.ac(v)),new C.ctQ(w))},
Zn(d){var w=this
if(d<0||d>=w.a.c.w.length)return
w.l(new C.cu6(w,d))
w.bJ4()
w.ve(!0)},
Bs(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$Bs=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.gOv()
r.l(new C.ctU(r))
r.S9()
w=!r.ax?3:4
break
case 3:m=r.db
if(m!=null)m.T(0)
t=6
w=9
return A.b(r.d.dh(0),$async$Bs)
case 9:t=2
w=8
break
case 6:t=5
j=s.pop()
q=A.a2(j)
p=A.am(j)
w=8
break
case 5:w=2
break
case 8:w=10
return A.b(r.qA(),$async$Bs)
case 10:w=1
break
case 4:w=11
return A.b(r.qA(),$async$Bs)
case 11:if(k==null){w=1
break}w=k.f.length===0?12:14
break
case 12:r.acU(k)
w=13
break
case 14:t=16
w=19
return A.b(r.d.e5(0),$async$Bs)
case 19:t=2
w=18
break
case 16:t=15
i=s.pop()
o=A.a2(i)
n=A.am(i)
w=18
break
case 15:w=2
break
case 18:case 13:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Bs,v)},
Or(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$Or=A.h(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:b0=r.a.c
if(b0.z){w=1
break}b0=b0.a
q=A.n(b0==null?"":b0)
if(J.aq(q)===0){w=1
break}t=4
b0=$.b1()
a0=b0.b
a0===$&&A.f()
a1=a0.gaN().e.a
p=a1==null?null:a1.r
a1=p
r.dy=a1==null?null:a1.a
w=7
return A.b(a0.a0("boletim_likes").aD(0,"scene_index,user_id").aa("boletim_id",q),$async$Or)
case 7:o=b3
w=8
return A.b(b0.b.a0("boletim_comentarios").aD(0,"scene_index").aa("boletim_id",q),$async$Or)
case 8:n=b3
b0=x.S
m=A.H(b0,x.i)
for(a0=x.f,a1=J.fv(o,a0),a2=J.aj(a1.a),a1=a1.$ti,a3=new A.fX(a2,a1.i("fX<1>")),a1=a1.c;a3.t();){l=a1.a(a2.gC(a2))
a4=A.c8(J.w(l,"scene_index"))
a5=a4==null?null:B.l.a8(a4)
k=a5==null?0:a5
a6=J.w(m,k)
j=a6==null?D.RC:a6
if(r.dy!=null){a4=J.w(l,"user_id")
a4=a4==null?null:B.b.q(J.a3(a4))
if(a4==null)a4=""
a7=a4===r.dy}else a7=!1
i=a7
a4=j.a
a8=j.b||i
J.bm(m,k,new A.SQ(a4+1,a8))}h=A.H(b0,b0)
for(b0=J.fv(n,a0),a0=J.aj(b0.a),b0=b0.$ti,a1=new A.fX(a0,b0.i("fX<1>")),b0=b0.c;a1.t();){g=b0.a(a0.gC(a0))
a2=A.c8(J.w(g,"scene_index"))
k=a2==null?null:B.l.a8(a2)
f=k==null?0:k
a2=J.w(h,f)
if(a2==null)a2=0
J.bm(h,f,a2+1)}if(r.c!=null)r.l(new C.cu0(r,m,h))
t=2
w=6
break
case 4:t=3
b1=s.pop()
e=A.a2(b1)
d=A.am(b1)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Or,v)},
NB(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$NB=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.fr.h(0,r.as)
j=k==null?D.RC:k
i=r.a.c
if(i.z){r.l(new C.ctR(r,j))
w=1
break}if(r.dy==null){r.c.a_(x.q).f.aJ(D.dPZ)
w=1
break}i=i.a
q=A.n(i==null?"":i)
r.l(new C.ctS(r,j))
t=4
w=j.b?7:9
break
case 7:i=$.b1().b
i===$&&A.f()
i=i.a0("boletim_likes").hm(0).aa("boletim_id",q).aa("scene_index",r.as)
n=r.dy
n.toString
w=10
return A.b(i.aa("user_id",n),$async$NB)
case 10:w=8
break
case 9:i=$.b1().b
i===$&&A.f()
i=i.a0("boletim_likes")
n=r.as
m=r.dy
m.toString
w=11
return A.b(i.eC(0,A.a5(["boletim_id",q,"scene_index",n,"user_id",m],x.N,x.C)),$async$NB)
case 11:case 8:t=2
w=6
break
case 4:t=3
h=s.pop()
p=A.a2(h)
o=A.am(h)
if(r.c!=null){r.l(new C.ctT(r,j))
r.c.a_(x.q).f.aJ(D.dQm)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$NB,v)},
Ni(d){return this.b9f(d)},
b9f(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Ni=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(!B.b.O(d,"http")){r.c.a_(x.q).f.aJ(D.dQw)
w=1
break}q=A.jQ(d)
if(q==null){w=1
break}t=4
w=7
return A.b(A.iD(q,B.r2,null),$async$Ni)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.a2(m)
o=A.am(m)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Ni,v)},
bex(){var w,v=this,u=null
if(v.a.c.z){v.c.a_(x.q).f.aJ(D.dQp)
return}w=v.c
w.toString
A.dk(B.x,u,new C.ctO(v),u,w,!0,!0,!0,T.dy,u,u,!1,!1,x.H)},
bf0(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=a0.r
d=B.b.O(d,"http")?d:y.e
w=C.eE3(a0.y)
v=C.x3(f.a.c.x)
u=C.ve(v)
t=f.a.c.w
s=new A.R(t,new C.ctW(),A.a_(t).i("R<1>")).gD(0)
r=B.c.cf(f.a.c.w,0,new C.ctX())
q=B.l.ah(r,60)
p=B.l.ac(B.l.a4(r,60))
o=q>0?""+q+"m "+B.b.aM(B.m.n(p),2,"0")+"s":""+p+"s"
t=a0.a
if(t==="intro"&&f.as===0){t=A.r(999)
t=A.t(e,A.d(C.dUH(v).toUpperCase(),e,e,e,e,e,A.af(e,e,B.f,e,e,e,e,e,e,e,e,11,e,e,B.K,e,e,!0,e,3,e,e,e,e,e,e),e,e,e),B.h,e,e,new A.u(u,e,e,t,e,e,B.k),e,e,e,e,U.xY,e,e,e)
n=A.ey(f.a.c.b+"T12:00:00")
if(n==null)n=new A.aL(Date.now(),0,!1)
m=B.b.aM(B.m.n(A.d9(n)),2,"0")
l=B.jc[A.cB(n)-1]
m=A.d(m+" de "+l+" de "+A.cH(n),e,e,e,e,e,A.af(e,e,B.f,e,e,e,e,e,e,e,e,a2?44:30,e,e,B.a9,e,1.05,!0,e,e,e,e,e,e,e,e),B.I,e,e)
l=a2?17:15
l=A.d(a0.e,e,e,e,e,e,A.af(e,e,B.f.j(0.86),e,e,e,e,e,e,e,e,l,e,e,B.S,e,1.45,!0,e,e,e,e,e,e,e,e),B.I,e,e)
k=u.j(0.85)
j=A.r(999)
i=x.p
return A.aS(A.dE(A.x(A.a([B.aK,t,B.aa,m,B.y,new A.b7(D.aIi,l,e),B.aK,A.t(e,A.M(A.a([D.bsJ,B.aS,A.d(o+" \xb7 "+C.ecW(v,s),e,e,e,e,e,V.awi,e,e,e)],i),B.j,e,B.d,B.H,0,e,e),B.h,e,e,new A.u(k,e,e,j,e,e,B.k),e,e,e,e,B.l7,e,e,e)],i),B.j,e,B.d,B.H,0,B.i),e,B.D,e,D.b6m,e,e,!1,B.A),e,e,e)}m=x.p
l=A.a([],m)
if(t==="norma"){t=A.a([],m)
k=a0.c
if(k.length!==0){j=A.r(999)
t.push(A.t(e,A.d(k.toUpperCase(),e,e,e,e,e,D.e8J,e,e,e),B.h,e,e,new A.u(a1,e,e,j,e,e,B.k),e,e,e,e,B.fD,e,e,e))}if(w!=null){k=B.f.j(0.16)
j=A.r(999)
B.c.v(t,A.a([B.P,A.cN(e,A.t(e,A.d("via "+w,e,e,e,e,e,D.e1C,e,e,e),B.h,e,e,new A.u(k,e,e,j,e,e,B.k),e,e,e,e,B.fD,e,e,e),B.D,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.ctY(f,a0),e,e,e,e,e,e,e,e,e,e,!1,B.aL)],m))}B.c.v(l,A.a([A.M(t,B.j,e,B.d,B.e,0,e,e),B.aa],m))}l.push(A.d(a0.d,e,e,e,e,e,A.af(e,e,B.f,e,e,e,e,e,e,e,e,a2?38:25,e,e,B.a9,e,1.15,!0,e,e,e,e,e,e,e,e),e,e,e))
l.push(B.Z)
t=a2?17:14.5
l.push(A.d(a0.e,e,e,e,e,e,A.af(e,e,B.f.j(0.88),e,e,e,e,e,e,e,e,t,e,e,B.S,e,1.5,!0,e,e,e,e,e,e,e,e),e,e,e))
h=A.x(l,B.n,e,B.d,B.H,0,B.i)
l=f.c
l.toString
l=A.ac(l,B.Y,x.w).w
t=a2?0.44:0.38
k=f.z?B.a1:B.ne
j=f.as
k=A.a([A.Bq(f.gaKm(),new A.hD(A.Zc(f.agN(A.hH(d,B.v,960,new C.ctZ(),B.b_,!0,e,e,e,e,e,B.ck,e)),new A.z("boletim-cena-imagem-"+j+"-"+d,x.O)),k,e,B.aE,B.hV,A.zm(),new C.cu_(),e)),new A.co(new A.u(e,e,e,e,e,new A.aZ(B.b7,B.aT,B.R,A.a([B.B.j(0.42),B.J],x.W),e,e),B.k),B.aI,e,e)],m)
j=a2?48:20
i=a2?48:68
g=a2?A.aS(new A.b7(B.iV,new A.bZ(B.ab,e,e,h,e),e),e,e,e):h
return A.x(A.a([new A.ab(1/0,l.a.b*t,new A.aN(B.V,e,B.c1,B.t,k,e),D.f6s),A.a0(A.dE(g,e,B.D,e,new A.O(j,18,i,24),e,e,!1,B.A),1)],m),B.ax,e,B.d,B.e,0,B.i)},
A(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gOv(),f=g==null,e=f?h:g.w,d=C.e7a(e==null?"#3B82F6":e,B.cZ)
e=A.ac(a0,B.Y,x.w).w
w=f?h:g.a
v=C.x3(i.a.c.x)
u=C.ve(v)
t=(f?h:g.a)==="intro"&&i.as===0
s=!f
r=s&&B.b.O(g.r,"http")?g.r:y.e
q=i.a.c.w.length
p=q===0?0:B.l.ac((i.as+1)/q*100)
o=i.fr.h(0,i.as)
if(o==null)o=D.RC
n=i.fx.h(0,i.as)
if(n==null)n=0
q=x.p
m=A.a([],q)
if(t)B.c.v(m,A.a([i.agN(A.dQ(C.dTI(v),B.aG,h,1280,h,h,new C.cu7(u),!1,B.b1,B.b_,!1,h,D.f7Z,h,h,h)),new A.co(new A.u(h,h,h,h,h,new A.aZ(B.aT,B.b7,B.R,A.a([B.B.j(0.38),B.B.j(0.55),B.M],x.W),B.dv,h),B.k),B.aI,h,D.f7G)],q))
else if(w==="norma"){w=A.a([],q)
if(v==="noticias")w.push(i.agO(A.dQ("assets/images/boletins/fundo-noticiario.webp",B.aG,h,1080,h,h,new C.cu8(),!1,B.b1,B.b_,!1,h,D.ffQ,h,h,h),0.55))
else w.push(i.agO(A.hH(r,B.v,720,new C.cu9(),B.b_,!0,h,h,h,D.aBN,h,B.ck,h),0.55))
w.push(new A.co(new A.u(h,h,h,h,h,new A.aZ(B.aT,B.b7,B.R,A.a([d.j(0.22),B.B.j(0.85),B.B.j(0.98)],x.W),B.dv,h),B.k),B.aI,h,h))
B.c.v(m,w)}else B.c.v(m,A.a([A.Bq(i.gaKm(),i.agN(A.hH(r,B.v,1080,new C.cua(),B.b_,!0,h,h,h,h,h,B.ck,h))),new A.co(new A.u(h,h,h,h,h,new A.aZ(B.aT,B.b7,B.R,A.a([d.j(0.15),B.B.j(0.55),B.B.j(0.94)],x.W),A5.r7,h),B.k),B.aI,h,h)],q))
e=A.a([A.a0(f?D.aR3:i.bnM(i.bf0(g,d,e.a.a>=1024)),1)],q)
if(s&&g.f.length===0){f=B.al.j(0.2)
w=A.r(999)
e.push(A.t(h,D.eoX,B.h,h,h,new A.u(f,h,A.ah(B.jY.j(0.45),1),w,h,h,B.k),h,h,h,D.b4Z,W.a0_,h,h,h))}f=i.as>0
w=f?new C.cub(i):h
w=A.b6(h,h,h,h,A.ak(B.a2g,B.f.j(f?1:0.3),h,h,h,30),h,h,w,h,h,h,h,h)
f=A.cN(h,A.t(h,A.ak(i.ax?B.nl:B.dM,B.B,h,h,h,32),B.h,h,h,Y.Bm,h,64,h,h,h,h,h,64),B.D,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,i.gbey(),h,h,h,h,h,h,h,h,h,h,!1,B.aL)
l=i.as<i.a.c.w.length-1
k=l?new C.cuc(i):h
f=A.a([A.M(A.a([w,G.rN,f,G.rN,A.b6(h,h,h,h,A.ak(B.ym,B.f.j(l?1:0.3),h,h,h,30),h,h,k,h,h,h,h,h)],q),B.j,h,B.ap,B.e,0,h,h),B.Z,A.d(""+(i.as+1)+" de "+i.a.c.w.length+" \xb7 "+p+"%",h,h,h,h,h,A.af(h,h,B.f.j(0.65),h,h,h,h,h,h,h,h,12,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],q)
if(s&&g.z.length!==0){w=g.z
l=g.Q
l=l.length!==0?" \xb7 "+l:""
B.c.v(f,A.a([B.ad,A.d(w+l+" \xb7 Openverse",h,h,h,h,h,A.af(h,h,B.f.j(0.65),h,h,h,h,h,h,h,h,10.5,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],q))}e.push(new A.B(X.Mw,A.x(f,B.j,h,B.d,B.e,0,B.i),h))
m.push(A.cg(!0,A.x(e,B.j,h,B.d,B.e,0,B.i),B.X,!1))
f=A.a([B.B.j(0.45),B.J],x.W)
e=A.a([],q)
for(j=0;j<i.a.c.w.length;++j){w=i.as
if(j<w)w=B.f
else w=j===w?B.f.j(0.72):B.f.j(0.35)
l=new A.ap(999,999)
B.c.v(e,A.a([new A.aO(1,B.Q,A.t(h,h,B.h,h,h,new A.u(w,h,h,new A.aC(l,l,l,l),h,h,B.k),h,3.5,h,h,h,h,h,h),h),B.bD],q))}w=B.B.j(0.35)
e.push(A.t(h,A.b6(h,h,h,h,F.e8,h,h,new C.cud(a0),h,h,h,"Fechar boletim",h),B.h,h,h,new A.u(w,h,h,h,h,h,B.ag),h,h,h,h,h,h,h,h))
m.push(A.bh(h,new A.co(new A.u(h,h,h,h,h,new A.aZ(B.aT,B.b7,B.R,f,h,h),B.k),B.aI,A.cg(!1,new A.B(D.b4q,A.M(e,B.j,h,B.d,B.e,0,h,h),h),B.X,!0),D.fdC),h,h,0,0,0,h))
if(s&&g.a!=="intro"){f=o.b
e=f?B.de:B.c8
f=f?B.ct:B.f
f=A.a([new C.a0e(e,f,""+o.a,i.gbbN(),h,h),B.aa,new C.a0e(B.fE,B.f,""+n,i.gbew(),h,h)],q)
if(g.a==="norma"&&B.b.O(g.y,"http"))B.c.v(f,A.a([B.aa,new C.a0e(N.hf,B.B,"Ver",new C.cue(i,g),B.f,h)],q))
m.push(A.bh(132,A.x(f,B.j,h,B.d,B.e,0,B.i),h,h,h,12,h,h))}if(i.Q)m.push(new A.e6(!0,A.dn(i.ga47(),new C.cuf(i,u,v),h,h),h))
return A.Zc(new A.aN(B.V,h,B.c1,B.t,m,h),D.f7N)}}
C.a0e.prototype={
A(d){var w=this,v=null,u=w.r
if(u==null)u=B.f.j(0.14)
return A.cN(v,A.x(A.a([A.t(v,A.ak(w.c,w.d,v,v,v,21),B.h,v,v,new A.u(u,v,v,v,v,v,B.ag),v,44,v,v,v,v,v,44),B.ad,A.d(w.e,v,v,v,v,v,D.dXD,v,v,v)],x.p),B.j,v,B.d,B.e,0,B.i),B.D,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,v,v,v,v,!1,B.aL)}}
C.T1.prototype={
K(){return new C.alh(new A.cj(B.aW,$.ay()),A.a([],x.V))},
bUf(){return this.f.$0()}}
C.alh.prototype={
a2(){this.a7()
this.lD()},
p(){var w=this.d
w.a1$=$.ay()
w.Y$=0
this.a5()},
lD(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$lD=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
o=$.b1().b
o===$&&A.f()
w=6
return A.b(o.a0("boletim_comentarios").aD(0,"id,autor_nome,texto,created_at").aa("boletim_id",s.a.c).aa("scene_index",s.a.d).cb(0,"created_at",!1),$async$lD)
case 6:r=e
if(s.c!=null)s.l(new C.cAK(s,r))
u=1
w=5
break
case 3:u=2
m=t.pop()
q=A.a2(m)
p=A.am(m)
if(s.c!=null)s.l(new C.cAL(s))
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$lD,v)},
O6(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$O6=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:f=r.d
e=B.b.q(f.a.a)
if(J.aq(e)===0||r.a.e==null){w=1
break}r.l(new C.cAM(r))
t=4
l=$.b1()
k=l.b
k===$&&A.f()
k=k.gaN().e.a
q=k==null?null:k.r
k=q
if(k==null)k=null
else{k=k.c
k=k==null?null:J.w(k,"full_name")}if(C.jd(k).length!==0){k=q
if(k==null)k=null
else{k=k.c
k=k==null?null:J.w(k,"full_name")}j=C.jd(k)}else j="Usu\xe1rio"
p=j
l=l.b.a0("boletim_comentarios")
k=r.a
i=k.c
h=k.d
k=k.e
k.toString
w=7
return A.b(l.eC(0,A.a5(["boletim_id",i,"scene_index",h,"user_id",k,"autor_nome",p,"texto",e],x.N,x.C)).aD(0,"id,autor_nome,texto,created_at").MT(0),$async$O6)
case 7:o=a1
f.co(0,B.c3)
r.a.bUf()
if(r.c!=null)r.l(new C.cAN(r,o))
t=2
w=6
break
case 4:t=3
d=s.pop()
n=A.a2(d)
m=A.am(d)
if(r.c!=null){r.l(new C.cAO(r))
r.c.a_(x.q).f.aJ(D.dQc)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$O6,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.w,m=A.ac(d,B.ft,n).w
n=A.ac(d,B.Y,n).w
w=x.p
v=A.M(A.a([D.b7P,A.b6(o,o,o,o,F.e8,o,o,new C.cAP(d),o,o,o,o,o)],w),B.j,o,B.d,B.e,0,o,o)
u=A.Db(B.f.j(0.1),1,o)
if(p.f)t=D.aQM
else{t=p.e.length
t=t===0?D.aQH:M.fV(!0,o,o,new C.cAQ(p),t,o,B.af,o,o,B.A,new C.cAR(),!1)}t=A.a0(t,1)
s=p.a.e!=null
r=s&&!p.r
s=s?"Escreva um coment\xe1rio\u2026":"Entre para comentar"
q=B.f.j(0.08)
r=A.a0(A.cT(o,B.r,!1,o,!0,B.t,o,A.cV(),p.d,o,o,o,o,o,2,A.ed(o,new A.cb(4,A.r(999),B.z),o,Af.jC,o,o,o,o,!0,o,o,o,o,o,o,q,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bN,s,o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.D,!0,o,o,!0,r,!1,o,B.aJ,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,new C.cAS(p),o,!1,o,o,!1,o,!0,o,B.an,o,o,o,o,o,o,o,o,o,o,o,B.bB,!0,B.ai,o,B.aR,o,o,o,o),1)
s=A.hO(o,B.o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
return new A.B(new A.O(0,0,0,m.f.d),new A.ab(o,n.a.b*0.72,A.x(A.a([new A.B(D.b4v,v,o),u,t,A.cg(!0,new A.B(P.a_W,A.M(A.a([r,B.P,Ag.vQ(o,D.btS,o,p.a.e!=null&&!p.r?p.gbeA():o,s,o)],w),B.j,o,B.d,B.e,0,o,o),o),B.X,!1)],w),B.j,o,B.d,B.e,0,B.i),o),o)}}
C.ap8.prototype={
bf(){this.bU()
this.bT()
this.fX()},
p(){var w=this,v=w.bO$
if(v!=null)v.W(0,w.gfN())
w.bO$=null
w.a5()}}
C.aXH.prototype={}
var z=a.updateTypes(["C(nF)","a9<~>()","C(mJ)","c(nF)","mJ(U<@,@>)","T(T,nF)","c(mJ)","p(qR,qR)","nF(U<@,@>)","U<c,@>(nF)","p(mJ,mJ)","bF(U<c,qR>)","U<c,@>(mJ)","~([C?])","~()","T1(D)","RR(U<@,@>)"])
C.dDs.prototype={
$1(d){return d>=0&&d<this.a},
$S:39}
C.bw8.prototype={
$1(d){A.c8(d)
return d==null?null:B.l.a8(d)},
$S:540}
C.dyK.prototype={
$2(d,e){var w,v=e.f
if(v==null)v=A.di(2000,1,1,0,0,0)
w=d.f
return v.ab(0,w==null?A.di(2000,1,1,0,0,0):w)},
$S:z+7}
C.dFE.prototype={
$1(d){return B.b.ab(d,this.a)<=0},
$S:1}
C.dFF.prototype={
$2(d,e){return B.b.ab(e,d)},
$S:66}
C.dMh.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
C.dE6.prototype={
$1(d){return d.a==="norma"&&B.b.O(d.r,"http")},
$S:z+0}
C.dE7.prototype={
$1(d){return d.r},
$S:z+3}
C.bVU.prototype={
$1(d){var w,v,u,t,s,r="imagem_credito",q="tipo",p="tipo_label",o=x.N,n=x.z,m=J.cZ(d,o,n),l=C.jd(m.h(0,"kind")),k=l==="intro"||l==="outro"||l==="norma"?l:"norma",j=x.f,i=j.b(m.h(0,r))?J.cZ(j.a(m.h(0,r)),o,n):B.bK,h=C.jd(m.h(0,"audio_url")),g=C.jd(m.h(0,"imagem_url"))
o=C.jd(m.h(0,q)).length===0?"generico":C.jd(m.h(0,q))
n=C.jd(m.h(0,p)).length===0?C.jd(m.h(0,q)):C.jd(m.h(0,p))
j=C.jd(m.h(0,"titulo"))
w=C.jd(m.h(0,"texto"))
v=h.length===0?"":A.lq(h)
u=g.length===0?"":A.lq(g)
t=C.jd(m.h(0,"cor_hex")).length===0?"#3B82F6":C.jd(m.h(0,"cor_hex"))
s=A.c8(m.h(0,"duracao_s"))
if(s==null)s=null
if(s==null)s=8
return new C.nF(k,o,n,j,w,v,u,t,s,C.jd(m.h(0,"url_fonte")),C.jd(i.h(0,"autor")),C.jd(i.h(0,"licenca")))},
$S:z+8}
C.bVV.prototype={
$1(d){return d.aE()},
$S:z+9}
C.cPG.prototype={
$1(d){var w=this.a
if(d.b===w.gazz())w=w.ghx()==="todos"||d.x===w.ghx()
else w=!1
return w},
$S:z+2}
C.cPH.prototype={
$2(d,e){return B.m.ab(B.c.ck(B.vn,d.x),B.c.ck(B.vn,e.x))},
$S:z+10}
C.cPx.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.cPw(w,d))},
$S:z+11}
C.cPw.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cPy.prototype={
$0(){var w=this.a
w.w=!0
w.x=!1},
$S:0}
C.cPz.prototype={
$0(){var w=this.a,v=J.fv(x.j.a(B.U.bA(0,this.b,null)),x.f)
v=A.f3(v,new C.cPv(),v.$ti.i("K.E"),x.I)
v=A.G(v,A.N(v).i("K.E"))
w.f=v
w.w=!1},
$S:0}
C.cPv.prototype={
$1(d){return C.e4P(J.cZ(d,x.N,x.z),"juridico")},
$S:z+4}
C.cPA.prototype={
$1(d){return C.e4P(J.cZ(d,x.N,x.z),"juridico")},
$S:z+4}
C.cPB.prototype={
$1(d){var w
if(d.c.length!==0)w=d.e!=="sem_leis"||d.x==="juridico"
else w=!1
return w},
$S:z+2}
C.cPC.prototype={
$1(d){return d.aE()},
$S:z+12}
C.cPD.prototype={
$0(){var w=this.a
w.f=this.b
w.x=w.y=w.w=!1},
$S:0}
C.cPE.prototype={
$0(){var w=this.a
w.y=!0
w.f=this.b
w.x=w.w=!1},
$S:0}
C.cPF.prototype={
$0(){var w=this.a
w.w=!1
w.x=J.bG(w.f)},
$S:0}
C.cPs.prototype={
$1(d){return J.cZ(d,x.N,x.z)},
$S:46}
C.cPt.prototype={
$1(d){return C.jd(J.w(d,"titulo")).length>10},
$S:14}
C.cPu.prototype={
$2(d,e){return d+e.x},
$S:z+5}
C.cP7.prototype={
$1(d){var w=this.a
if(w.c!=null)w.awM(this.b,w.a.e,!0)},
$S:5}
C.cPa.prototype={
$3(d,e,f){var w=null,v=this.b
return A.by(w,B.M,new C.ajl(v,J.w(this.a.r,A.n(v.a)),this.c,w),w,w,w)},
$C:"$3",
$R:3,
$S:1342}
C.cPb.prototype={
$4(d,e,f,g){var w,v,u,t=null
if(this.a)return g
w=A.dm(B.aE,e,t)
v=x.L
u=x.t
return new A.ec(w,!1,A.i0(A.oI(B.v,new A.aN(B.V,t,B.c1,B.t,A.a([g,new A.e6(!0,A.dn(w,new C.cP9(w),t,t),t)],x.p),t),t,new A.b2(w,new A.b_(0.94,1,u),u.i("b2<bv.T>"))),new A.b2(w,new A.b_(D.ddR,B.O,v),v.i("b2<bv.T>")),t,!0),t)},
$C:"$4",
$R:4,
$S:175}
C.cP9.prototype={
$2(d,e){var w=null
return new A.co(new A.u(w,w,w,w,w,new A.kw(B.v,0.5,B.R,w,0,A.a([B.f.j(0.28*(1-this.a.gB(0))),B.J],x.W),w,w),B.k),B.aI,w,D.f7c)},
$S:336}
C.cPc.prototype={
$1(d){var w=0,v=A.l(x.a),u=this,t,s
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(C.U5(),$async$$1)
case 2:t=f
s=u.a
if(s.c!=null)s.l(new C.cP8(s,t))
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:234}
C.cP8.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cPo.prototype={
$3(d,e,f){return D.b0C},
$S:111}
C.cPp.prototype={
$0(){return A.nu(this.a,null)},
$S:0}
C.cPr.prototype={
$0(){var w=this.a,v=this.b
if(w.ghx()===v.a)return
w.l(new C.cPq(w,v))},
$S:0}
C.cPq.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.cPd.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.cPe.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.cPf.prototype={
$1(d){return d.w},
$S:z+3}
C.cPh.prototype={
$0(){return this.a.bev(this.b)},
$S:0}
C.cPg.prototype={
$3(d,e,f){var w=null
return A.dQ(C.dTI(this.a.x),B.v,w,276,w,w,w,!1,B.b1,B.b_,!1,w,w,w,w,w)},
$S:314}
C.cPk.prototype={
$1(d){return d.e!=="sem_leis"},
$S:z+2}
C.cPl.prototype={
$1(d){return d.b},
$S:z+6}
C.cPn.prototype={
$2(d,e){return B.P},
$S:11}
C.cPm.prototype={
$2(d,e){var w,v,u,t,s,r,q=this,p=null,o=q.b[e],n=A.ey(o+"T12:00:00"),m=q.a,l=o===m.gazz(),k=o===q.c
if(l)w=C.ve(m.ghx()==="todos"?"noticias":m.ghx())
else w=B.x
v=A.r(16)
u=k?B.f.j(0.75):B.f.j(0.1)
u=A.ah(u,k?1.6:1)
if(k)t="HOJE"
else t=n==null?"":D.af4[A.nd(n)-1].toUpperCase()
t=A.d(t,p,1,p,p,p,A.af(p,p,l?B.f:B.a2,p,p,p,p,p,p,p,p,10,p,p,B.K,p,p,!0,p,0.8,p,p,p,p,p,p),p,p,p)
s=A.d(n==null?o:""+A.d9(n),p,1,p,p,p,D.e5j,p,p,p)
if(q.d.k(0,o))r=l?B.f:I.j3
else r=B.J
return A.cN(p,A.t(p,A.x(A.a([t,s,A.t(p,p,B.h,p,p,new A.u(r,p,p,p,p,p,B.ag),p,6,p,p,p,p,p,6)],x.p),B.j,p,B.ap,B.e,0,B.i),B.h,p,p,new A.u(w,p,u,v,p,p,B.k),p,p,p,p,A8.M6,p,p,56),B.D,!1,new A.z("boletins-data-"+o,x.O),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.cPj(m,o),p,p,p,p,p,p,p,p,p,p,!1,B.aL)},
$S:349}
C.cPj.prototype={
$0(){var w=this.a
return w.l(new C.cPi(w,this.b))},
$S:0}
C.cPi.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cPI.prototype={
$1(d){return d.x},
$S:z+6}
C.cu2.prototype={
$2(d,e){var w,v,u,t,s=this.a
if(s.z){e.toString
return e}w=s.as
v=s.gI4()
u=v.x
u===$&&A.f()
u=B.f3.ar(0,B.l.U(u,0,1))*0.12
t=(w&1)===0?1.04+u:1.16-u
return A.hR(C.eHw(s.as,v.x),e,D.fdg,1+(t-1)*this.b,null,null)},
$S:74}
C.cu1.prototype={
$3(d,e,f){return A.h1(A.hn(f,new A.v(0,(1-e)*18)),null,e)},
$S:68}
C.cuh.prototype={
$1(d){var w,v
if(d.b===B.mv){w=this.a
w=w.cy===w.cx}else w=!1
if(w){w=this.a
w.cy=-1
w.aiL(!0)
v=w.as
if(v<w.a.c.w.length-1)w.Zn(v+1)
else if(w.c!=null){w.l(new C.cug(w))
w.S9()
w.qA()}}},
$S:168}
C.cug.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cu4.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.cu5.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cu3(w))},
$S:0}
C.cu3.prototype={
$0(){return this.a.Q=!1},
$S:0}
C.ctQ.prototype={
$0(){var w,v=this.a
if(v.c==null||!v.ax)return
v.aiL(!0)
w=v.as+1
if(w<v.a.c.w.length)v.Zn(w)
else{v.l(new C.ctP(v))
v.qA()}},
$S:0}
C.ctP.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cu6.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.ctU.prototype={
$0(){var w=this.a
return w.ax=!w.ax},
$S:0}
C.cu0.prototype={
$0(){var w=this.a,v=w.fr
v.a6(0)
v.v(0,this.b)
w=w.fx
w.a6(0)
w.v(0,this.c)},
$S:0}
C.ctR.prototype={
$0(){var w=this.a,v=w.as,u=this.b,t=u.b
u=u.a
u=t?u-1:u+1
w.fr.m(0,v,new A.SQ(u,!t))},
$S:0}
C.ctS.prototype={
$0(){var w=this.a,v=w.as,u=this.b,t=u.b
u=u.a
u=t?u-1:u+1
w.fr.m(0,v,new A.SQ(u,!t))},
$S:0}
C.ctT.prototype={
$0(){var w=this.a,v=this.b
w.fr.m(0,w.as,v)
return v},
$S:0}
C.ctO.prototype={
$1(d){var w=this.a,v=w.a.c.a
return new C.T1(A.n(v==null?"":v),w.as,w.dy,new C.ctN(w),null)},
$S:z+15}
C.ctN.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.ctM(w))},
$S:0}
C.ctM.prototype={
$0(){var w,v=this.a,u=v.fx
v=v.as
w=u.h(0,v)
u.m(0,v,(w==null?0:w)+1)},
$S:0}
C.ctW.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.ctX.prototype={
$2(d,e){var w=e.x
return d+(w<=0?8:w)},
$S:z+5}
C.ctY.prototype={
$0(){return this.a.Ni(this.b.y)},
$S:0}
C.cu_.prototype={
$2(d,e){var w=A.G(e,x.m)
if(d!=null)w.push(d)
return new A.aN(B.V,null,B.c1,B.t,w,null)},
$S:544}
C.ctZ.prototype={
$3(d,e,f){var w=null
return A.hH(y.e,B.v,960,new C.ctV(),B.b_,!1,w,w,w,w,w,B.ck,w)},
$S:314}
C.ctV.prototype={
$3(d,e,f){var w=null
return A.t(w,w,B.h,D.XV,w,w,w,w,w,w,w,w,w,w)},
$S:42}
C.cu7.prototype={
$3(d,e,f){var w=null,v=A.aI(this.a,B.B,0.35)
v.toString
return new A.co(new A.u(w,w,w,w,w,new A.aZ(B.aT,B.b7,B.R,A.a([v,B.M],x.W),w,w),B.k),B.aI,w,w)},
$S:111}
C.cu8.prototype={
$3(d,e,f){var w=null
return A.t(w,w,B.h,D.Z_,w,w,w,w,w,w,w,w,w,w)},
$S:42}
C.cu9.prototype={
$3(d,e,f){var w=null
return A.t(w,w,B.h,D.Z_.j(0.28),w,w,w,w,w,w,w,w,w,w)},
$S:42}
C.cua.prototype={
$3(d,e,f){var w=null
return A.t(w,w,B.h,D.XV,w,w,w,w,w,w,w,w,w,w)},
$S:42}
C.cub.prototype={
$0(){var w=this.a
return w.Zn(w.as-1)},
$S:0}
C.cuc.prototype={
$0(){var w=this.a
return w.Zn(w.as+1)},
$S:0}
C.cud.prototype={
$0(){return A.nu(this.a,null)},
$S:0}
C.cue.prototype={
$0(){return this.a.Ni(this.b.y)},
$S:0}
C.cuf.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a.ga47().x
r===$&&A.f()
w=D.b_P.ar(0,r)
v=A.ac(d,B.Y,x.w).w
if(r<0.3)u=r/0.3
else u=r>0.7?(1-r)/0.3:1
r=this.b
v=A.hn(new A.co(new A.u(s,s,s,s,s,new A.aZ(B.ab,B.aG,B.R,A.a([B.J,r,r,B.J],x.W),D.cxS,s),B.k),B.aI,s,s),new A.v((-1+2*w)*v.a.a,0))
r=B.l.U(u,0,1)
t=x.p
return new A.aN(B.V,s,B.c1,B.t,A.a([v,A.aS(A.h1(A.hR(B.v,A.x(A.a([A.d(C.eQQ(this.c),s,s,s,s,s,A.af(s,s,B.f,s,s,s,s,s,s,s,s,12,s,s,B.K,s,s,!0,s,4,s,s,s,s,s,s),s,s,s)],t),B.j,s,B.d,B.H,0,B.i),s,0.6+0.4*w,s,s),s,r),s,s,s)],t),s)},
$S:70}
C.cAK.prototype={
$0(){var w=this.a,v=J.fv(this.b,x.f)
v=A.f3(v,new C.cAJ(),v.$ti.i("K.E"),x.Q)
v=A.G(v,A.N(v).i("K.E"))
w.e=v
w.f=!1},
$S:0}
C.cAJ.prototype={
$1(d){return C.e4V(J.cZ(d,x.N,x.z))},
$S:z+16}
C.cAL.prototype={
$0(){return this.a.f=!1},
$S:0}
C.cAM.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cAN.prototype={
$0(){var w=this.a
B.c.ed(w.e,0,C.e4V(J.cZ(this.b,x.N,x.z)))
w.r=!1},
$S:0}
C.cAO.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cAP.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
C.cAR.prototype={
$2(d,e){return B.y},
$S:11}
C.cAQ.prototype={
$2(d,e){var w=null,v=this.a.e[e],u=v.b,t=x.p
return A.M(A.a([Q.Np(B.o.j(0.25),A.d(u[0].toUpperCase(),w,w,w,w,w,S.hJ,w,w,w),w,w,w,18),B.ah,A.a0(A.x(A.a([A.d(u,w,w,w,w,w,B.wg,w,w,w),B.aD,A.d(v.c,w,w,w,w,w,D.dUA,w,w,w)],t),B.n,w,B.d,B.e,0,B.i),1)],t),B.n,w,B.d,B.e,0,w,w)},
$S:1347}
C.cAS.prototype={
$1(d){return this.a.O6()},
$S:2};(function aliases(){var w=C.ap8.prototype
w.b64=w.p})();(function installTearOffs(){var w=a._instance_0u,v=a.installInstanceTearOff
w(C.am2.prototype,"gbez","lD",1)
var u
v(u=C.ajm.prototype,"gaKm",0,0,null,["$1","$0"],["aKn","S9"],13,0,0)
w(u,"gbey","Bs",1)
w(u,"gbbN","NB",1)
w(u,"gbew","bex",14)
w(C.alh.prototype,"gbeA","O6",1)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.bV,[C.dDs,C.bw8,C.dFE,C.dMh,C.dE6,C.dE7,C.bVU,C.bVV,C.cPG,C.cPx,C.cPv,C.cPA,C.cPB,C.cPC,C.cPs,C.cPt,C.cP7,C.cPa,C.cPb,C.cPc,C.cPo,C.cPd,C.cPe,C.cPf,C.cPg,C.cPk,C.cPl,C.cPI,C.cu1,C.cuh,C.ctO,C.ctW,C.ctZ,C.ctV,C.cu7,C.cu8,C.cu9,C.cua,C.cAJ,C.cAS])
u(A.Q,[C.qR,C.nF,C.mJ,C.RR])
u(A.cI,[C.dyK,C.dFF,C.cPH,C.cPu,C.cP9,C.cPn,C.cPm,C.cu2,C.ctX,C.cu_,C.cuf,C.cAR,C.cAQ])
u(A.Y,[C.yB,C.ajl,C.T1])
u(A.a6,[C.aXH,C.ap8,C.alh])
t(C.am2,C.aXH)
u(A.ci,[C.cPw,C.cPy,C.cPz,C.cPD,C.cPE,C.cPF,C.cP8,C.cPp,C.cPr,C.cPq,C.cPh,C.cPj,C.cPi,C.cug,C.cu4,C.cu5,C.cu3,C.ctQ,C.ctP,C.cu6,C.ctU,C.cu0,C.ctR,C.ctS,C.ctT,C.ctN,C.ctM,C.ctY,C.cub,C.cuc,C.cud,C.cue,C.cAK,C.cAL,C.cAM,C.cAN,C.cAO,C.cAP])
t(C.ajm,C.ap8)
t(C.a0e,A.Z)
w(C.ap8,A.ir)
v(C.aXH,A.h3)})()
A.bE(b.typeUniverse,JSON.parse('{"ajl":{"Y":[],"m":[]},"T1":{"Y":[],"m":[]},"yB":{"Y":[],"m":[]},"am2":{"a6":["yB"],"h3":[]},"ajm":{"a6":["ajl"]},"a0e":{"Z":[],"m":[]},"alh":{"a6":["T1"]}}'))
var y={h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/capa-noticias.webp",e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/lei-padrao.webp"}
var x=(function rtii(){var w=A.J
return{y:w("nF"),s:w("q<nF>"),W:w("q<E>"),T:w("q<c>"),p:w("q<m>"),K:w("q<mJ>"),V:w("q<RR>"),X:w("L<mJ>"),j:w("L<@>"),l:w("U<c,qR>"),P:w("U<c,@>"),f:w("U<@,@>"),w:w("d4"),a:w("bF"),C:w("Q"),k:w("qR"),i:w("+count,mine(p,C)"),N:w("c"),L:w("b_<v>"),t:w("b_<T>"),O:w("z<c>"),Y:w("e_<p>"),m:w("m"),I:w("mJ"),Q:w("RR"),q:w("fl"),Z:w("T"),z:w("@"),S:w("p"),g:w("L<@>?"),u:w("p?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aBu=new A.f0(-0.35,0.25)
D.aBy=new A.f0(-0.35,-0.2)
D.aBz=new A.f0(0.35,0.25)
D.aBD=new A.f0(0.35,-0.2)
D.aBN=new A.fh(0.28,A.J("fh<T>"))
D.aH4=new C.nF("outro","noticia","Encerramento","Encerramento","\xc9 isso por hoje. Toque em qualquer fonte para ler a mat\xe9ria completa.","",y.h,"#DC2626",6,"","","")
D.aIi=new A.aD(0,460,0,1/0)
D.ejH=new A.F("Seja o primeiro a comentar.",null,B.bN,null,null,null,null,null,null,null,null)
D.aQH=new A.cU(B.v,null,null,D.ejH,null)
D.ebB=new A.F("Carregando...",null,B.bN,null,null,null,null,null,null,null,null)
D.aQM=new A.cU(B.v,null,null,D.ebB,null)
D.en4=new A.F("Este boletim ainda n\xe3o tem cenas.",null,B.bB,null,null,null,null,null,null,null,null)
D.aR3=new A.cU(B.v,null,null,D.en4,null)
D.XV=new A.E(1,0.10196078431372549,0.07450980392156863,0.0196078431372549,B.p)
D.Z_=new A.E(1,0.0784313725490196,0.06666666666666667,0.043137254901960784,B.p)
D.aWh=new A.E(1,0.21568627450980393,0.2549019607843137,0.3176470588235294,B.p)
D.b_P=new A.ii(0.7,0,0.3,1)
D.aTT=new A.E(1,0.10196078431372549,0.054901960784313725,0.0196078431372549,B.p)
D.ckt=w([B.eR,B.on,D.aTT],x.W)
D.bZn=new A.aZ(B.o3,B.hP,B.R,D.ckt,null,null)
D.aKO=new A.u(null,null,null,null,null,D.bZn,B.k)
D.b0C=new A.co(D.aKO,B.aI,null,null)
D.b4q=new A.O(16,10,8,14)
D.b4v=new A.O(16,12,8,10)
D.b4Z=new A.O(16,6,16,4)
D.b6m=new A.O(24,72,24,16)
D.efC=new A.F("Coment\xe1rios",null,R.I0,null,null,null,null,null,null,null,null)
D.b7P=new A.aO(1,B.Q,D.efC,null)
D.bsJ=new A.a4(B.j9,15,B.f,null,null,null)
D.bpI=new A.ag(983367,"MaterialIcons",!0)
D.btS=new A.a4(D.bpI,18,B.f,null,null,null)
D.boT=new A.ag(61974,"MaterialIcons",!1)
D.bvw=new A.a4(D.boT,28,B.a2,null,null,null)
D.bpA=new A.ag(63509,"MaterialIcons",!1)
D.bw3=new A.a4(D.bpA,18,B.bs,null,null,null)
D.bwH=new A.a4(B.j9,13.5,B.a2,null,null,null)
D.cuJ=w([],x.s)
D.PM=w([],x.K)
D.cxS=w([0,0.4,0.6,1],A.J("q<T>"))
D.dBX=new A.aH("todos","Todos",A2.yw)
D.dDK=new A.aH("juridico","Leis",B.c0)
D.dCc=new A.aH("noticias","Not\xedcias",B.e7)
D.dBR=new A.aH("concursos","Concursos",B.cw)
D.cEV=w([D.dBX,D.dDK,D.dCc,D.dBR],A.J("q<+(c,c,ag)>"))
D.af4=w(["seg","ter","qua","qui","sex","s\xe1b","dom"],x.T)
D.ddR=new A.v(0,0.07)
D.RC=new A.SQ(0,!1)
D.brN=new A.a4(B.e5,12,I.j3,null,null,null)
D.aXJ=new A.E(1,0.7333333333333333,0.9686274509803922,0.8156862745098039,B.p)
D.e7B=new A.o(!0,D.aXJ,null,null,null,null,10.5,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeq=new A.F("Visto",null,D.e7B,null,null,null,null,null,null,null,null)
D.cgy=w([D.brN,A6.Sx,D.eeq],x.p)
D.dIh=new A.aV(B.F,B.d,B.H,B.j,null,B.i,null,0,D.cgy,null)
D.eiV=new A.F("Entre para curtir.",null,null,null,null,null,null,null,null,null,null)
D.dPZ=new A.ef(D.eiV,null,null,null,null,null,null,null,null,null,null,null,null,B.ac,!1,null,null,null,B.t,null)
D.ecu=new A.F("N\xe3o foi poss\xedvel enviar o coment\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.dQc=new A.ef(D.ecu,null,null,null,null,null,null,null,null,null,null,null,null,B.ac,!1,null,null,null,B.t,null)
D.efF=new A.F("N\xe3o foi poss\xedvel salvar a curtida.",null,null,null,null,null,null,null,null,null,null)
D.dQm=new A.ef(D.efF,null,null,null,null,null,null,null,null,null,null,null,null,B.ac,!1,null,null,null,B.t,null)
D.enS=new A.F("Coment\xe1rios dispon\xedveis ap\xf3s aplicar o schema na base.",null,null,null,null,null,null,null,null,null,null)
D.dQp=new A.ef(D.enS,null,null,null,null,null,null,null,null,null,null,null,null,B.ac,!1,null,null,null,B.t,null)
D.egj=new A.F("Fonte n\xe3o dispon\xedvel para esta cena.",null,null,null,null,null,null,null,null,null,null)
D.dQw=new A.ef(D.egj,null,null,null,null,null,null,null,null,null,null,null,null,B.ac,!1,null,null,null,B.t,null)
D.eal=new A.F("O \xe1udio desta cena n\xe3o conseguiu come\xe7ar.",null,null,null,null,null,null,null,null,null,null)
D.dQD=new A.ef(D.eal,null,null,null,null,null,null,null,null,null,null,null,null,B.ac,!1,null,null,null,B.t,null)
D.dUA=new A.o(!0,B.es,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXD=new A.o(!0,B.f,null,null,null,null,11,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0M=new A.o(!0,B.iW,null,null,null,null,14.5,B.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0Q=new A.o(!0,B.a2,null,null,null,null,10.5,B.E,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0V=new A.o(!0,B.a2,null,null,null,null,12,null,B.bw,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1C=new A.o(!0,B.f,null,null,null,null,10.5,B.E,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3Y=new A.o(!0,B.f,null,null,null,null,10.5,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awM=new A.o(!0,B.f,null,null,null,null,10.5,B.aN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5j=new A.o(!0,B.f,null,null,null,null,19,B.a9,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8J=new A.o(!0,B.f,null,null,null,null,10.5,B.K,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8W=new A.o(!0,B.bq,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e75=new A.o(!0,B.Yr,null,null,null,null,11.5,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eoX=new A.F("Esta cena est\xe1 sem narra\xe7\xe3o. O texto segue na tela e avan\xe7a sozinho.",null,D.e75,B.I,null,null,null,null,null,null,null)
D.f6s=new A.z("boletim-cena-imagem-topo",x.O)
D.f71=new A.z("boletins-capa-hero",x.O)
D.f7c=new A.z("boletim-entrada-luz",x.O)
D.f7G=new A.z("boletim-abertura-gradiente-tipo",x.O)
D.f7N=new A.z("boletim-player-tela-toda",x.O)
D.f7Z=new A.z("boletim-abertura-capa-tipo",x.O)
D.fae=new A.z("boletins-faixa-datas",x.O)
D.fdg=new A.z("boletim-ken-burns",x.O)
D.fdC=new A.z("boletim-progresso-sobre-imagem",x.O)
D.fdK=new A.z("boletins-painel-onda",x.O)
D.feE=new A.z("boletins-capa-efeito-laranja-embaixo",x.O)
D.ffK=new A.z("boletins-selo-horario",x.O)
D.ffQ=new A.z("boletim-fundo-noticiario",x.O)})()};
(a=>{a["Buwwgr8CJ4SLjaD4dgL14GnJrSE="]=a.current})($__dart_deferred_initializers__);