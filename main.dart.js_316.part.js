((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,O,P,Q,R,S,G,T,H,U,V,W,X,C={
dVx(d,e){if(e<=0||d.a===0)return!1
if(d.k(0,e-1))return!0
return new A.R(d,new C.dF2(e),A.N(d).i("R<1>")).gD(0)/e>=0.9},
e3m(d){var w,v,u,t,s,r=x.g.a(d.h(0,"cenas_concluidas"))
if(r==null)r=[]
w=x.Y
v=A.cl(new A.e2(J.bB(r,new C.bwA(),x.u),w),w.i("J.E"))
w=A.c7(d.h(0,"total_cenas"))
u=w==null?null:B.l.a8(w)
if(u==null)u=0
r=d.h(0,"boletim_id")
r=A.n(r==null?"":r)
w=A.c7(d.h(0,"cena_atual"))
w=w==null?null:B.l.a8(w)
if(w==null)w=0
t=J.B(d.h(0,"completo"),!0)||C.dVx(v,u)
s=d.h(0,"atualizado_em")
return new C.qT(r,w,u,v,t,A.e6(A.n(s==null?"":s)))},
aYW(){var w=0,v=A.l(x.l),u,t,s,r,q,p,o,n,m,l,k,j
var $async$aYW=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:k=A
j=J
w=3
return A.b(A.bj(),$async$aYW)
case 3:l=k.bg(j.w(e.a,"boletins_progresso_v1"))
if(l==null||l.length===0){u=A.H(x.N,x.k)
w=1
break}try{q=x.f
p=x.N
o=x.z
t=J.cZ(q.a(B.R.bu(0,l,null)),p,o)
s=A.H(p,x.k)
for(n=J.dj(t),n=n.gS(n);n.t();){r=n.gC(n)
J.bn(s,r.a,C.e3m(J.cZ(q.a(r.b),p,o)))}u=s
w=1
break}catch(i){u=A.H(x.N,x.k)
w=1
break}case 1:return A.j(u,v)}})
return A.k($async$aYW,v)},
aq4(d){var w=0,v=A.l(x.H),u,t,s,r,q,p
var $async$aq4=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.bj(),$async$aq4)
case 2:q=f
p=J.kb(J.hn(d))
B.c.b9(p,new C.dAe())
u=A.H(x.N,x.P)
for(t=A.c3(p,0,A.cw(200,"count",x.S),A.a2(p).c),s=t.$ti,t=new A.bk(t,t.gD(0),s.i("bk<at.E>")),s=s.i("at.E");t.t();){r=t.d
if(r==null)r=s.a(r)
u.m(0,r.a,r.aE())}w=3
return A.b(q.aP("String","boletins_progresso_v1",B.R.bh(u,null)),$async$aq4)
case 3:return A.j(null,v)}})
return A.k($async$aq4,v)},
Uh(){var w=0,v=A.l(x.l),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Uh=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.aYW(),$async$Uh)
case 3:a4=a7
t=5
g=$.b_().b
g===$&&A.f()
r=g
g=r.gaL().e.a
q=g==null?null:g.r
if(q==null){u=a4
w=1
break}w=8
return A.b(r.a0("boletim_progresso").az(0,"boletim_id,cena_atual,total_cenas,cenas_concluidas,completo,atualizado_em").a9("user_id",q.a).ce(0,"atualizado_em",!1).bA(200),$async$Uh)
case 8:p=a7
for(g=J.fm(p,x.f),f=J.aj(g.a),g=g.$ti,e=new A.fV(f,g.i("fV<1>")),g=g.c,d=x.N,a0=x.z;e.t();){o=g.a(f.gC(f))
n=C.e3m(J.cZ(o,d,a0))
if(n.a.length===0)continue
a1=n.a
a2=J.w(a4,n.a)
a2=a2==null?null:a2.aTG(n)
if(a2==null)a2=n
J.bn(a4,a1,a2)}w=9
return A.b(A.CA(),$async$Uh)
case 9:m=a7
for(g=m.b,g=g.gS(g);g.t();){l=g.gC(g)
if(!J.zF(l,"boletim-visto:"))continue
k=J.a45(l,14)
j=J.w(a4,k)
if(j!=null&&!j.e)J.bn(a4,k,new C.qT(k,j.b,j.c,j.d,!0,j.f))
else if(j==null)J.bn(a4,k,new C.qT(k,0,0,B.asK,!0,null))}w=10
return A.b(C.aq4(a4),$async$Uh)
case 10:t=2
w=7
break
case 5:t=4
a5=s.pop()
i=A.a0(a5)
h=A.ak(a5)
w=7
break
case 4:w=2
break
case 7:u=a4
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Uh,v)},
a3t(a0){var w=0,v=A.l(x.k),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a3t=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.aYW(),$async$a3t)
case 3:j=a2
i=a0.a
h=J.P(j)
g=h.h(j,i)
f=g==null?null:g.aTG(a0)
e=f==null?a0:f
h.m(j,i,e)
w=4
return A.b(C.aq4(j),$async$a3t)
case 4:w=e.e?5:6
break
case 5:w=7
return A.b(A.zp(B.r,A.dU(["boletim-visto:"+i,"boletim:"+i,"boletim-aviso:"+i],x.N),!1),$async$a3t)
case 7:case 6:t=9
i=$.b_().b
i===$&&A.f()
r=i
i=r.gaL().e.a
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
B.c.eg(l)
w=12
return A.b(i.hc(A.a5(["user_id",h,"boletim_id",g,"cena_atual",n,"total_cenas",m,"cenas_concluidas",l,"completo",e.e,"atualizado_em",new A.aK(Date.now(),0,!1).cK().c4()],x.N,x.C),"user_id,boletim_id"),$async$a3t)
case 12:t=2
w=11
break
case 9:t=8
d=s.pop()
p=A.a0(d)
o=A.ak(d)
w=11
break
case 8:w=2
break
case 11:u=e
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a3t,v)},
dF2:function dF2(d){this.a=d},
qT:function qT(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bwA:function bwA(){},
dAe:function dAe(){},
eMy(d){if(d<=0)return B.bf
return A.cy(0,0,B.l.ab(B.l.U(d,8,60)*1000),0,0)},
eJB(d,e){var w,v=B.f9.ar(0,B.l.U(e,0,1))
switch(B.m.a4(d,4)){case 0:w=D.aAH
break
case 1:w=D.aAM
break
case 2:w=D.aAI
break
default:w=D.aAD
break}return A.dZp(w,new A.f_(-w.a,-w.b),v)},
dVE(d){var w
switch(C.x3(d)){case"noticias":w="assets/images/boletins/capa-abertura-noticias.webp"
break
case"concursos":w="assets/images/boletins/capa-abertura-concursos.webp"
break
default:w="assets/images/boletins/capa-abertura-leis.webp"
break}return w},
eMc(d,e){var w,v,u,t=A.e6(e+"T12:00:00")
if(t==null)t=new A.aK(Date.now(),0,!1)
w=A.au(x.N)
for(v=13;v>=0;--v){u=t.er(0-864e8*v)
w.E(0,""+A.cH(u)+"-"+B.b.aN(B.m.n(A.cB(u)),2,"0")+"-"+B.b.aN(B.m.n(A.d8(u)),2,"0"))}w.v(0,new A.R(d,new C.dHn(e),A.N(d).i("R<1>")))
w=A.G(w,w.$ti.c)
B.c.b9(w,new C.dHo())
return w},
eU6(d,e){var w=d==="todos"?B.vz:A.a([d],x.T),v=A.a2(w).i("R<1>")
v=A.G(new A.R(w,new C.dO4(e),v),v.i("J.E"))
return v},
x3(d){var w
switch(d==null?null:B.b.q(d)){case"noticias":w="noticias"
break
case"concursos":w="concursos"
break
default:w="juridico"
break}return w},
vg(d){var w
switch(C.x3(d)){case"noticias":w=B.xM
break
case"concursos":w=B.bj
break
default:w=B.dE
break}return w},
dWC(d){var w
switch(C.x3(d)){case"noticias":w="Boletim de Not\xedcias"
break
case"concursos":w="Boletim de Concursos"
break
default:w="Boletim de Leis"
break}return w},
eeS(d,e){var w
switch(C.x3(d)){case"noticias":w=e===1?"1 not\xedcia":""+e+" not\xedcias"
break
case"concursos":w=e===1?"1 concurso":""+e+" concursos"
break
default:w=e===1?"1 norma":""+e+" normas"
break}return w},
eT2(d){var w
switch(C.x3(d)){case"noticias":w="PR\xd3XIMA NOT\xcdCIA"
break
case"concursos":w="PR\xd3XIMO CONCURSO"
break
default:w="PR\xd3XIMA LEI"
break}return w},
b_k(d){var w
switch(C.x3(d)){case"noticias":w="21h"
break
case"concursos":w="20h"
break
default:w="9h"
break}return w},
eKQ(d,e,f){var w=A.a2(d)
w=A.eP(new A.eL(new A.R(d,new C.dFK(),w.i("R<1>")),new C.dFL(),w.i("eL<1,c>")))
if(w==null)if(B.b.O(e,"http"))w=e
else w=C.x3(f)==="noticias"?y.h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/capa-juridico.webp"
return w},
jd(d){var w=d==null?null:B.b.q(J.a1(d))
return w==null?"":w},
e97(d,e){var w,v=B.b.q(A.a6(d,"#",""))
if(v.length===6){w=A.b8("FF"+v,16)
if(w!=null)return A.d9(w)}return e},
eG4(d){var w,v,u
if(!B.b.O(d,"http"))return null
w=A.jA(d)
v=w==null?null:B.b.cI(w.gkI(w),A.S("^www\\.",!0,!1,!1,!1),"")
u=B.c.gN((v==null?"":v).split("."))
if(u.length===0)return null
return u[0].toUpperCase()+B.b.aA(u,1)},
e9C(d){var w=A.e6(d+"T12:00:00")
if(w==null)return d
return D.aeO[A.nf(w)-1]+", "+B.b.aN(B.m.n(A.d8(w)),2,"0")+" de "+Z.yX[A.cB(w)-1]},
aYF(){var w=new A.aK(Date.now(),0,!1).cK().er(-108e8)
return""+A.cH(w)+"-"+B.b.aN(B.m.n(A.cB(w)),2,"0")+"-"+B.b.aN(B.m.n(A.d8(w)),2,"0")},
e6N(d,e){var w,v,u,t=C.jd(d.h(0,"thumbnail_url")),s=d.h(0,"id"),r=C.x3(C.jd(d.h(0,"tipo")).length===0?e:C.jd(d.h(0,"tipo"))),q=C.jd(d.h(0,"data_ref")),p=C.jd(d.h(0,"titulo")),o=C.jd(d.h(0,"subtitulo")),n=C.jd(d.h(0,"status")).length===0?"pronto":C.jd(d.h(0,"status")),m=A.c7(d.h(0,"duracao_s"))
m=m==null?null:B.l.a8(m)
if(m==null)m=0
w=t.length===0?"":A.lq(t)
v=C.jd(d.h(0,"youtube_url"))
u=x.g.a(d.h(0,"roteiro_json"))
if(u==null)u=[]
u=J.fm(u,x.f)
u=A.eQ(u,new C.bWK(),u.$ti.i("J.E"),x.y)
u=A.G(u,A.N(u).i("J.E"))
return new C.mI(s,q,p,o,n,m,w,u,r,v,!1)},
e6T(d){var w,v,u="autor_nome"
C.jd(d.h(0,"id"))
w=C.jd(d.h(0,u)).length===0?"Usu\xe1rio":C.jd(d.h(0,u))
v=C.jd(d.h(0,"texto"))
C.jd(d.h(0,"created_at"))
return new C.S1(w,v)},
dHn:function dHn(d){this.a=d},
dHo:function dHo(){},
dO4:function dO4(d){this.a=d},
dFK:function dFK(){},
dFL:function dFL(){},
nI:function nI(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
mI:function mI(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bWK:function bWK(){},
bWL:function bWL(){},
S1:function S1(d,e){this.b=d
this.c=e},
yB:function yB(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ama:function ama(d,e){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.w=!0
_.z=_.y=_.x=!1
_.c=_.a=null},
cQE:function cQE(d){this.a=d},
cQF:function cQF(){},
cQv:function cQv(d){this.a=d},
cQu:function cQu(d,e){this.a=d
this.b=e},
cQw:function cQw(d){this.a=d},
cQx:function cQx(d,e){this.a=d
this.b=e},
cQt:function cQt(){},
cQy:function cQy(){},
cQz:function cQz(){},
cQA:function cQA(){},
cQB:function cQB(d,e){this.a=d
this.b=e},
cQC:function cQC(d,e){this.a=d
this.b=e},
cQD:function cQD(d){this.a=d},
cQq:function cQq(){},
cQr:function cQr(){},
cQs:function cQs(){},
cQ5:function cQ5(d,e){this.a=d
this.b=e},
cQ8:function cQ8(d,e,f){this.a=d
this.b=e
this.c=f},
cQ9:function cQ9(d){this.a=d},
cQ7:function cQ7(d){this.a=d},
cQa:function cQa(d){this.a=d},
cQ6:function cQ6(d,e){this.a=d
this.b=e},
cQm:function cQm(){},
cQn:function cQn(d){this.a=d},
cQp:function cQp(d,e){this.a=d
this.b=e},
cQo:function cQo(d,e){this.a=d
this.b=e},
cQb:function cQb(){},
cQc:function cQc(){},
cQd:function cQd(){},
cQf:function cQf(d,e){this.a=d
this.b=e},
cQe:function cQe(d){this.a=d},
cQi:function cQi(){},
cQj:function cQj(){},
cQl:function cQl(){},
cQk:function cQk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cQh:function cQh(d,e){this.a=d
this.b=e},
cQg:function cQg(d,e){this.a=d
this.b=e},
cQG:function cQG(){},
ajr:function ajr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ajs:function ajs(d,e,f,g,h,i,j,k){var _=this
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
_.bQ$=k
_.c=_.a=null},
cuK:function cuK(d,e){this.a=d
this.b=e},
cuJ:function cuJ(){},
cuZ:function cuZ(d){this.a=d},
cuY:function cuY(d){this.a=d},
cuM:function cuM(d){this.a=d},
cuN:function cuN(d){this.a=d},
cuL:function cuL(d){this.a=d},
cux:function cux(d){this.a=d},
cuw:function cuw(d){this.a=d},
cuO:function cuO(d,e){this.a=d
this.b=e},
cuB:function cuB(d){this.a=d},
cuI:function cuI(d,e,f){this.a=d
this.b=e
this.c=f},
cuy:function cuy(d,e){this.a=d
this.b=e},
cuz:function cuz(d,e){this.a=d
this.b=e},
cuA:function cuA(d,e){this.a=d
this.b=e},
cuv:function cuv(d){this.a=d},
cuu:function cuu(d){this.a=d},
cut:function cut(d){this.a=d},
cuD:function cuD(){},
cuE:function cuE(){},
cuF:function cuF(d,e){this.a=d
this.b=e},
cuH:function cuH(){},
cuG:function cuG(){},
cuC:function cuC(){},
cuP:function cuP(d){this.a=d},
cuQ:function cuQ(){},
cuR:function cuR(){},
cuS:function cuS(){},
cuT:function cuT(d){this.a=d},
cuU:function cuU(d){this.a=d},
cuV:function cuV(d){this.a=d},
cuW:function cuW(d,e){this.a=d
this.b=e},
cuX:function cuX(d,e,f){this.a=d
this.b=e
this.c=f},
a0j:function a0j(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Tc:function Tc(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
alo:function alo(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=!1
_.c=_.a=null},
cBv:function cBv(d,e){this.a=d
this.b=e},
cBu:function cBu(){},
cBw:function cBw(d){this.a=d},
cBx:function cBx(d){this.a=d},
cBy:function cBy(d,e){this.a=d
this.b=e},
cBz:function cBz(d){this.a=d},
cBA:function cBA(d){this.a=d},
cBC:function cBC(){},
cBB:function cBB(d){this.a=d},
cBD:function cBD(d){this.a=d},
aph:function aph(){},
aXU:function aXU(){}},D,Y,Z,A_,A0,I,A1,A2,K,A3,E,A4,A5,A6,A7,A8,F,L,A9,Aa,M,Ab,Ac,Ad,Ae,Af,Ag,Ah,Ai,N
J=c[1]
A=c[0]
B=c[2]
O=c[350]
P=c[361]
Q=c[571]
R=c[945]
S=c[417]
G=c[245]
T=c[386]
H=c[242]
U=c[497]
V=c[213]
W=c[234]
X=c[501]
C=a.updateHolder(c[86],C)
D=c[944]
Y=c[544]
Z=c[664]
A_=c[932]
A0=c[416]
I=c[366]
A1=c[706]
A2=c[558]
K=c[394]
A3=c[835]
E=c[823]
A4=c[280]
A5=c[335]
A6=c[336]
A7=c[455]
A8=c[511]
F=c[936]
L=c[429]
A9=c[682]
Aa=c[490]
M=c[773]
Ab=c[740]
Ac=c[830]
Ad=c[525]
Ae=c[121]
Af=c[138]
Ag=c[461]
Ah=c[524]
Ai=c[545]
N=c[385]
C.qT.prototype={
aE(){var w,v=this,u=v.d
u=A.G(u,A.N(u).c)
B.c.eg(u)
w=v.f
w=w==null?null:w.cK().c4()
return A.a5(["boletim_id",v.a,"cena_atual",v.b,"total_cenas",v.c,"cenas_concluidas",u,"completo",v.e,"atualizado_em",w],x.N,x.z)},
aTG(d){var w,v,u,t,s,r=this,q=A.cl(r.d,x.S)
q.v(0,d.d)
w=r.c
v=d.c
w=w>v?w:v
u=d.f
if(u==null)u=A.dg(2000,1,1,0,0,0)
t=r.f
s=u.hm(t==null?A.dg(2000,1,1,0,0,0):t)?d:r
u=r.e||d.e||C.dVx(q,w)
return new C.qT(r.a,s.b,w,q,u,s.f)}}
C.nI.prototype={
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
C.mI.prototype={
aE(){var w=this,v=w.w,u=A.a2(v).i("ab<1,V<c,@>>")
v=A.G(new A.ab(v,new C.bWL(),u),u.i("at.E"))
return A.a5(["id",w.a,"tipo",w.x,"data_ref",w.b,"titulo",w.c,"subtitulo",w.d,"status",w.e,"duracao_s",w.f,"thumbnail_url",w.r,"youtube_url",w.y,"roteiro_json",v],x.N,x.z)},
gaq(){return this.c},
gfo(){return this.f}}
C.S1.prototype={}
C.yB.prototype={
K(){return new C.ama(A.a([],x.K),A.H(x.N,x.k))}}
C.ama.prototype={
ghv(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=w==null?"todos":C.x3(w)}return v},
gazr(){var w=this.e
return w===$?this.e=C.aYF():w},
gbOs(){switch(this.ghv()){case"noticias":var w="As manchetes que importam, todo dia"
break
case"concursos":w="Editais e vagas que importam, todo dia"
break
case"juridico":w="Seu v\xeddeo di\xe1rio de direito"
break
default:w="Leis, concursos e not\xedcias do dia"
break}return w},
gaE9(){var w=J.bG(this.f,new C.cQE(this))
w=A.G(w,w.$ti.i("J.E"))
B.c.b9(w,new C.cQF())
return w},
a2(){this.a7()
$.aJ.dn$.push(this)
this.lx()},
p(){$.aJ.jS(this)
this.a5()},
oc(d){if(d===B.fp)this.lx()},
lx(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$lx=A.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:C.Uh().b3(new C.cQv(r),x.H)
if(r.c!=null)r.l(new C.cQw(r))
q="boletins_snapshot_v2_todos"
t=4
w=7
return A.b(A.bj(),$async$lx)
case 7:p=a5
o=A.bg(J.w(p.a,q))
if(o!=null&&o.length!==0&&r.c!=null){r.l(new C.cQx(r,o))
r.auu()}t=2
w=6
break
case 4:t=3
a2=s.pop()
n=A.a0(a2)
m=A.ak(a2)
w=6
break
case 3:w=2
break
case 6:t=9
e=$.b_().b
e===$&&A.f()
w=12
return A.b(e.a0("boletins_juridicos").az(0,"id,tipo,data_ref,titulo,subtitulo,status,duracao_s,roteiro_json,youtube_url,thumbnail_url,created_at").ih("status",["pronto","sem_leis"]).ce(0,"data_ref",!1).bA(90).aF(0,B.bf),$async$lx)
case 12:l=a5
e=J.fm(l,x.f)
e=A.eQ(e,new C.cQy(),e.$ti.i("J.E"),x.I)
d=A.N(e).i("R<J.E>")
a0=A.G(new A.R(e,new C.cQz(),d),d.i("J.E"))
k=a0
w=13
return A.b(A.bj(),$async$lx)
case 13:j=a5
w=J.aq(k)!==0?14:16
break
case 14:e=k
d=A.a2(e).i("ab<1,V<c,@>>")
e=A.G(new A.ab(e,new C.cQA(),d),d.i("at.E"))
w=17
return A.b(j.aP("String",q,B.R.bh(e,null)),$async$lx)
case 17:w=15
break
case 16:w=18
return A.b(J.l2(j,q),$async$lx)
case 18:case 15:if(r.c!=null){r.l(new C.cQB(r,k))
r.auu()}t=2
w=11
break
case 9:t=8
a3=s.pop()
i=A.a0(a3)
h=A.ak(a3)
a1=J.a1(i)
w=B.b.k(a1,"PGRST205")||B.b.k(a1,"Could not find the table")||B.b.k(a1,"42P01")?19:20
break
case 19:w=21
return A.b(r.ZF("noticias"),$async$lx)
case 21:g=a5
if(r.c!=null)r.l(new C.cQC(r,g))
w=1
break
case 20:if(r.c!=null)r.l(new C.cQD(r))
w=11
break
case 8:w=2
break
case 11:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$lx,v)},
ZF(d){return this.bhq(d)},
bhq(a4){var w=0,v=A.l(x.X),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$ZF=A.h(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a2=C.aYF()
if(a4==="concursos"){u=D.Q8
w=1
break}if(a4==="juridico"){u=A.a([new C.mI("sem-leis-"+A.n(a2),a2,"Boletim de Leis, "+C.e9C(a2),"Aguardando carga oficial de leis (resenha_diaria) na base","sem_leis",0,"",D.ctk,"juridico","",!0)],x.K)
w=1
break}t=4
j=$.b_().b
j===$&&A.f()
w=7
return A.b(j.a0("noticias_juridicas").az(0,"id,titulo,resumo,link,imagem_url,fonte,data_publicacao").r2("titulo","is",null).ce(0,"data_publicacao",!1).bA(10).aF(0,B.bf),$async$ZF)
case 7:r=a6
j=J.fm(r,x.f)
j=A.eQ(j,new C.cQq(),j.$ti.i("J.E"),x.P)
i=A.N(j).i("R<J.E>")
h=A.G(new A.R(j,new C.cQr(),i),i.i("J.E"))
q=h
if(J.aq(q)===0){u=D.Q8
w=1
break}p=A.a([new C.nI("intro","noticia","Boletim","Boletim de Not\xedcias","Boa noite. As "+J.aq(q)+" manchetes jur\xeddicas mais recentes da base para voc\xea conferir agora. Modo pr\xe9via sem narra\xe7\xe3o, com trilha de jornal.","",y.h,"#DC2626",8,"","","")],x.s)
for(j=q,i=j.length,g=0;g<j.length;j.length===i||(0,A.I)(j),++g){o=j[g]
f=J.w(o,"titulo")
f=f==null?null:B.b.q(J.a1(f))
if(f==null)f=""
e=J.w(o,"resumo")
e=e==null?null:B.b.q(J.a1(e))
if((e==null?"":e).length===0){e=J.w(o,"titulo")
e=e==null?null:B.b.q(J.a1(e))
if(e==null)e=""}else{e=J.w(o,"resumo")
e=e==null?null:B.b.q(J.a1(e))
if(e==null)e=""}d=J.w(o,"imagem_url")
d=d==null?null:B.b.q(J.a1(d))
if(B.b.O(d==null?"":d,"http")){d=J.w(o,"imagem_url")
d=d==null?null:B.b.q(J.a1(d))
if(d==null)d=""}else d=y.h
a0=J.w(o,"link")
a0=a0==null?null:B.b.q(J.a1(a0))
if(a0==null)a0=""
J.bh(p,new C.nI("norma","noticia","Not\xedcia",f,e,"",d,"#DC2626",10,a0,"",""))}J.bh(p,D.aGb)
n=p
m=B.l.ab(J.kG(n,0,new C.cQs()))
p=A.a([new C.mI("preview-noticias-"+A.n(a2),a2,"Boletim de Not\xedcias, pr\xe9via do dia",""+J.aq(q)+" manchetes reais, texto e trilha de jornal, sem narra\xe7\xe3o","pronto",m,"",n,"noticias","",!0)],x.K)
u=p
w=1
break
t=2
w=6
break
case 4:t=3
a3=s.pop()
l=A.a0(a3)
k=A.ak(a3)
u=D.Q8
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$ZF,v)},
auu(){var w,v,u=this,t=u.a.d
if(t==null||t.length===0||u.z)return
for(w=J.aj(u.f);w.t();){v=w.gC(w)
if(A.n(v.a)===t&&v.e!=="sem_leis"){u.z=!0
$.aJ.p1$.push(new C.cQ5(u,v))
return}}},
awB(d,e,f){var w,v,u,t=this
if(d.e==="sem_leis")return
w=t.c
w.toString
v=A.ac(w,B.aw,x.w).w.ax
w=t.c
w.toString
w=A.ad(w,!1)
u=f&&!v?X.lh:B.cM
w.ai(A.bso(null,!0,!0,new C.cQ8(t,d,e),B.hn,null,u,new C.cQ9(v),x.H)).b3(new C.cQa(t),x.a)},
beo(d){return this.awB(d,null,!1)},
bfe(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="noticias",g="PlayfairDisplay",f=A.Ct(a0),e=a1?0:A.ac(a0,B.bt,x.w).w.r.b,d=C.dVE(j.ghv()==="todos"?h:j.ghv())
switch(j.ghv()==="todos"?h:j.ghv()){case"noticias":w=A4.ja
break
case"concursos":w=A7.qu
break
default:w=B.bc
break}v=A.aI(C.vg(j.ghv()==="todos"?h:j.ghv()),B.C,0.72)
v.toString
u=C.vg(j.ghv()==="todos"?h:j.ghv())
t=A.aI(C.vg(j.ghv()==="todos"?h:j.ghv()),B.C,0.52)
t.toString
s=x.W
v=A.a([u,t,v],s)
t=A.cW(0,new A.pY(A.dR(d,B.aD,i,i,i,i,new C.cQm(),!1,B.aY,B.aV,!0,i,D.f55,i,i,i),B.aD,!0,i),i,0,0,0)
u=A.cW(0,new A.co(new A.u(i,i,i,i,i,new A.aY(B.a8,B.aD,B.Q,A.a([B.C.j(0.62),B.C.j(0.25),B.K],s),B.dF,i),B.k),B.aH,i,i),i,0,0,0)
r=C.vg(j.ghv()==="todos"?h:j.ghv()).j(0.18)
q=C.vg(j.ghv()==="todos"?h:j.ghv()).j(0.4)
p=A.aI(C.vg(j.ghv()==="todos"?h:j.ghv()),B.C,0.88)
p.toString
s=A.be(0,new A.co(new A.u(i,i,i,i,i,new A.aY(B.aR,B.b4,B.Q,A.a([B.K,r,q,p],s),B.yT,i),B.k),B.aH,i,D.fd_),f*0.52,i,0,0,i,i)
p=A.cW(0,A.Hp(90,!0,!1,w,i,!0,!0),i,0,0,0)
r=A.be(0,new A.B_(C.vg(j.ghv()==="todos"?h:j.ghv()),w,!0,D.fc2),i,i,0,0,i,i)
q=a1?460:230
o=A.d("Boletins",i,1,i,i,i,A.ae(i,i,B.f,i,i,i,i,i,g,i,i,a1?32:28,i,i,B.p,i,1.02,!0,i,i,i,i,i,i,i,i),i,i,i)
switch(j.ghv()){case"noticias":n="de Not\xedcias"
break
case"concursos":n="de Concursos"
break
case"juridico":n="de Leis"
break
default:n="do dia"
break}m=x.p
n=A.a([o,A.d(n,i,1,i,i,i,A.ae(i,i,w,i,i,i,i,i,g,i,i,a1?34:30,B.bA,i,B.p,i,1.02,!0,i,i,i,i,i,i,i,i),i,i,i),B.ah,A.d(j.gbOs(),i,2,i,i,i,A.ae(i,i,B.f.j(0.92),i,i,i,i,i,g,i,i,13.5,B.bA,i,i,i,i,!0,i,i,i,i,i,i,i,i),i,i,i)],m)
if(j.ghv()!=="todos"){o=B.C.j(0.35)
l=A.p(999)
k=A.ah(w.j(0.65),1)
B.c.v(n,A.a([B.M,A.r(i,A.M(A.a([A.al(B.kD,w,i,i,i,13),A6.iT,new A.bO(1,B.al,A.d("Todo dia \xe0s "+C.b_k(j.ghv())+", hor\xe1rio de Bras\xedlia",i,1,B.w,i,i,B.pK,i,i,i),i)],m),B.j,i,B.d,B.E,0,i,i),B.h,i,i,new A.u(o,i,k,l,i,i,B.k),i,i,D.fe4,i,A5.kv,i,i,i)],m))}return A.dE(B.f3,A.r(i,new A.aN(B.U,i,B.bZ,B.v,A.a([t,u,s,p,r,new A.C(new A.O(a2,e+16,a2,24),A.x(A.a([new A.dL(new C.cQn(a0),"Voltar",i),B.bE,new A.b4(new A.aC(0,q,0,1/0),A.x(n,B.n,i,B.d,B.e,0,B.i),i)],m),B.n,i,B.d,B.e,0,B.i),i)],m),i),B.h,i,i,new A.u(i,i,i,i,i,new A.aY(B.a8,B.aD,B.Q,v,B.z5,i),B.k),i,f,i,i,i,i,i,i),B.a1,i)},
bfi(){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=A.p(999),j=A.ah(B.f.j(0.1),1),i=x.p,h=A.a([],i)
for(w=x.O,v=0;v<4;++v){u=D.cDF[v]
t=u.a
s=m.d
if(s===$){r=m.a.c
s=m.d=r==null?"todos":C.x3(r)}if(s===t)r=t==="todos"?D.aV8:C.vg(t)
else r=B.K
q=new A.ap(999,999)
s=m.d
if(s===$){p=m.a.c
s=p==null?"todos":C.x3(p)
m.d=s
o=s}else o=s
p=s===t?B.f:B.a2
p=A.al(u.c,p,l,l,l,16)
n=o===t?B.f:B.a2
h.push(new A.aO(1,B.P,A.cL(l,A.iE(l,new A.aV(B.F,B.am,B.e,B.j,l,B.i,l,0,A.a([p,B.aS,new A.bO(1,B.al,A.d(u.b,l,1,B.w,l,l,new A.t(!0,n,l,l,l,l,13.5,B.p,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l),l)],i),l),l,B.aG,new A.u(r,l,l,new A.ay(q,q,q,q),l,l,B.k),B.hm,l,l,l,l,R.a_n,l,l),B.G,!1,new A.z("boletins-toggle-"+t,w),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.cQp(m,u),l,l,l,l,l,l,l,l,l,l,!1,B.aJ),l))}return A.r(l,A.M(h,B.j,l,B.d,B.e,0,l,l),B.h,l,l,new A.u(B.y,l,j,k,l,l,B.k),l,l,l,l,B.eX,l,l,l)},
beR(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="boletim-tag-horario-"
if(a1.e==="sem_leis"){w=B.y.j(0.65)
v=A.p(18)
u=A.ah(B.f.j(0.12),1)
t=A.r(d,D.bum,B.h,d,d,new A.u(B.f.j(0.06),d,d,A.p(12),d,d,B.k),d,72,d,d,d,d,d,72)
s=x.p
r=A.a([],s)
q=a1.b
if(q.length!==0)r.push(A.d(C.e9C(q).toUpperCase(),d,d,d,d,d,D.dZV,d,d,d))
r.push(B.aa)
q=A.n(a1.a)
p=a1.x
o=C.vg(p).j(0.22)
n=A.p(999)
r.push(A.r(d,A.d("Leis \xe0s "+C.b_k(p),d,d,d,d,d,F.IT,d,d,d),B.h,d,d,new A.u(o,d,d,n,d,d,B.k),d,d,new A.z(a0+q,x.O),d,E.yl,d,d,d))
r.push(B.aa)
r.push(A.d(a1.c,d,2,B.w,d,d,D.dVr,d,d,d))
q=a1.d
if(q.length!==0)B.c.v(r,A.a([B.aa,A.d(q,d,2,B.w,d,d,D.e_2,d,d,d)],s))
return A.r(d,A.M(A.a([t,B.cf,A.Z(A.x(r,B.n,d,B.d,B.e,0,B.i),1)],s),B.j,d,B.d,B.e,0,d,d),B.h,d,d,new A.u(w,d,u,v,d,d,B.k),d,d,d,B.cg,B.bd,d,d,d)}w=a1.x
m=C.vg(w)
v=a1.a
l=J.w(this.r,A.n(v))
u=l==null
t=u?d:l.e
k=t===!0
j=!1
if(!k)if(!u){if(l.b>0){u=l.d
u=u.gby(u)}else u=j
j=u}u=a1.w
t=A.a2(u)
s=t.i("R<1>")
i=new A.R(u,new C.cQb(),s).gD(0)
h=C.eKQ(u,a1.r,w)
t=A.eP(new A.eL(new A.R(u,new C.cQc(),s),new C.cQd(),t.i("eL<1,c>")))
g=C.e97(t==null?"":t,m)
t=A.p(18)
s=A.ah(B.f.j(0.08),1)
r=x.p
q=A.dE(A.p(12),new A.aa(84,72,new A.aN(B.U,d,B.bZ,B.v,A.a([A.hG(h,B.x,276,new C.cQe(a1),B.aV,!1,d,d,d,d,d,B.ci,d),new A.co(new A.u(d,d,d,d,d,new A.aY(B.aN,B.b2,B.Q,A.a([g.j(0.35),B.K],x.W),d,d),B.k),B.aH,d,d)],r),d),d),B.a1,d)
p=A.d(C.dWC(w).toUpperCase(),d,d,d,d,d,A.ae(d,d,m,d,d,d,d,d,d,d,d,10.5,d,d,B.Y,d,d,!0,d,1,d,d,d,d,d,d),d,d,d)
o=A.n(v)
n=x.O
f=m.j(0.22)
e=A.p(999)
o=A.a([p,A.r(d,A.d("\xe0s "+C.b_k(w),d,d,d,d,d,F.IT,d,d,d),B.h,d,d,new A.u(f,d,d,e,d,d,B.k),d,d,new A.z(a0+o,n),d,E.yl,d,d,d)],r)
if(k){v=A.n(v)
o.push(A.r(d,D.dH7,B.h,d,d,new A.u(B.n8,d,d,A.p(999),d,d,B.k),d,d,new A.z("boletim-selo-visto-"+v,n),d,E.yl,d,d,d))}else if(j){v=A.n(v)
p=m.j(0.22)
f=A.p(999)
o.push(A.r(d,A.d("Continuar da cena "+(l.b+1),d,d,d,d,d,F.IT,d,d,d),B.h,d,d,new A.u(p,d,d,f,d,d,B.k),d,d,new A.z("boletim-selo-retomar-"+v,n),d,E.yl,d,d,d))}v=A.a([A.cv(B.az,o,B.fm,d,4,6),B.aF,A.d(a1.c,d,2,B.w,d,d,Aa.Iv,d,d,d)],r)
p=a1.d
if(p.length!==0)B.c.v(v,A.a([B.cx,A.d(p,d,2,B.w,d,d,M.TI,d,d,d)],r))
v.push(B.ah)
v.push(A.M(A.a([D.bvx,B.bx,new A.bO(1,B.al,A.d(""+B.l.f9(a1.f/60)+" min \xb7 "+u.length+" cenas \xb7 "+C.eeS(w,i),d,1,B.w,d,d,Ab.mP,d,d,d),d)],r),B.j,d,B.d,B.e,0,d,d))
return A.cL(d,A.r(d,A.M(A.a([q,B.cf,A.Z(A.x(v,B.n,d,B.d,B.e,0,B.i),1),B.O,A.r(d,B.a3P,B.h,d,d,new A.u(m,d,d,d,d,d,B.af),d,44,d,d,d,d,d,44)],r),B.j,d,B.d,B.e,0,d,d),B.h,d,d,new A.u(B.y,d,s,t,d,d,B.k),d,d,d,B.cg,B.bd,d,d,d),B.G,!1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new C.cQf(this,a1),d,d,d,d,d,d,d,d,d,d,!1,B.aJ)},
beY(){var w=null,v=C.aYF(),u=J.bG(this.f,new C.cQi()),t=u.$ti.i("eL<1,c>"),s=A.cl(new A.eL(u,new C.cQj(),t),t.i("J.E")),r=C.eMc(s,v)
return new A.aa(w,76,G.fO(!0,w,w,new C.cQk(this,r,v,s),r.length,w,w,w,w,B.F,new C.cQl(),!1),D.f8p)},
A(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=", hor\xe1rio de Bras\xedlia.",e=A.ac(a4,B.T,x.w).w.a.a>=1024,d=e?56:24,a0=h.gbes(),a1=h.bfe(a4,e,d),a2=x.p,a3=A.a([h.beY(),B.a7,h.bfi(),B.bK],a2)
if(h.y){w=B.ai.j(0.12)
v=A.p(14)
u=A.ah(B.ai.j(0.35),1)
a3.push(A.r(g,A.M(A.a([D.buU,B.ad,A.Z(A.d("Modo pr\xe9via com as manchetes reais de noticias_juridicas. Aplique docs/sql/boletins_juridicos_schema.sql na base para publicar com narra\xe7\xe3o.",g,g,g,g,g,D.e6D,g,g,g),1)],a2),B.j,g,B.d,B.e,0,g,g),B.h,g,g,new A.u(w,g,u,v,g,g,B.k),g,g,g,B.hN,Ah.nt,g,g,g))}if(h.w&&J.bD(h.f))for(t=0;t<3;++t){w=new A.ap(18,18)
a3.push(A.r(g,g,B.h,g,g,new A.u(B.f.j(0.06),g,g,new A.ay(w,w,w,w),g,g,B.k),g,104,g,B.cg,g,g,g,g))}else if(h.x&&J.bD(h.f))a3.push(Af.e0G(a0))
else{w=A.a([],a2)
for(v=h.gaE9(),u=v.length,s=0;s<v.length;v.length===u||(0,A.I)(v),++s)w.push(h.beR(v[s]))
for(v=h.gaE9(),v=new A.ab(v,new C.cQG(),A.a2(v).i("ab<1,c>")).dd(0),v=C.eU6(h.ghv(),v),u=v.length,r=x.O,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){q=v[s]
p=C.vg(q)
o=h.e
if(o===$)o=h.e=C.aYF()
n=C.aYF()
m=B.y.j(0.6)
l=new A.ap(18,18)
k=new A.as(p.j(0.45),1,B.D,-1)
j=A.al(B.kD,p,g,g,g,26)
i=A.d(C.dWC(q),g,g,g,g,g,Ad.Av,g,g,g)
w.push(A.r(g,new A.aV(B.F,B.d,B.e,B.j,g,B.i,g,0,A.a([j,B.V,new A.aO(1,B.P,A.x(A.a([i,A.d(o===n?"Ainda n\xe3o saiu hoje. Ele chega todo dia \xe0s "+C.b_k(q)+f:"Sem boletim neste dia. Ele sai todo dia \xe0s "+C.b_k(q)+f,g,g,g,g,g,M.TI,g,g,g)],a2),B.n,g,B.d,B.e,0,B.i),g)],a2),g),B.h,g,g,new A.u(m,g,new A.bq(k,k,k,k),new A.ay(l,l,l,l),g,g,B.k),g,g,new A.z("boletins-faltando-"+q,r),B.cg,B.bd,g,g,g))}B.c.v(a3,w)}return A.r(g,Ae.e3z(A.bo(!0,g,A.a([a1,new A.C(new A.O(d,20,d,0),A.x(a3,B.n,g,B.d,B.e,0,B.i),g)],a2),g,g,Ag.y3,g,g,B.B,!1),a0),B.h,B.L,g,g,g,g,g,g,g,g,g,g)}}
C.ajr.prototype={
K(){var w=x.S
return new C.ajs(A.pe(),A.pe(),A.pe(),A.au(w),A.H(w,x.i),A.H(w,w),null,null)}}
C.ajs.prototype={
gHZ(){var w,v=this,u=v.r
if(u===$){w=A.ct(null,B.bf,null,1,null,v)
v.r!==$&&A.ba()
v.r=w
u=w}return u},
ga42(){var w,v=this,u=v.w
if(u===$){w=A.ct(null,N.iF,null,1,null,v)
v.w!==$&&A.ba()
v.w=w
u=w}return u},
gOg(){var w=this.a.c.w
return w.length===0?null:w[this.as]},
aKe(d){var w,v,u=this
if(d!=null)u.x=d
if(!u.x||u.z||!u.y||!u.ax)u.gHZ().aX(0)
else{w=u.gHZ()
v=w.r
if(!(v!=null&&v.a!=null)){v=w.x
v===$&&A.f()
v=v<1}else v=!1
if(v)w.ci(0)}},
S2(){return this.aKe(null)},
agJ(d,e){return A.dl(this.gHZ(),new C.cuK(this,e),d,null)},
agI(d){return this.agJ(d,1)},
bnL(d){if(this.z)return d
return A.kC(new C.cuJ(),d,B.aA,B.nr,new A.z("boletim-entrada-cena-"+this.as,x.O),new A.aZ(0,1,x.t),x.Z)},
b6(){var w,v=this
v.bL()
w=v.c
w.toString
v.y=A.m7(w).a
w=v.c
w.toString
v.z=A.ac(w,B.aw,x.w).w.ax
v.S2()},
aiG(d){var w,v,u,t=this
if(d)t.at.E(0,t.as)
w=t.a.c.w.length
v=t.at
u=C.dVx(v,w)
C.a3t(new C.qT(A.n(t.a.c.a),t.as,w,A.cl(v,x.S),u,new A.aK(Date.now(),0,!1)))},
bJ8(){return this.aiG(!1)},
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
t.as=B.m.U(w,0,u===0?0:u-1)}w=t.d.aa
t.CW=new A.dW(w,w.$ti.i("dW<1>")).cQ(new C.cuZ(t))
t.yj()
t.Oc()
t.va(!1)},
p(){var w,v,u=this,t=u.db
if(t!=null)t.T(0)
t=u.dx
if(t!=null)t.T(0)
t=u.CW
if(t!=null)t.T(0)
u.gHZ().p()
u.ga42().p()
t=u.d
t.aX(0)
w=u.e
w.aX(0)
v=u.f
v.aX(0)
t.p()
w.p()
v.p()
u.b5U()},
yj(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$yj=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=s.e
w=6
return A.b(n.MA("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/news-bg.mp3"),$async$yj)
case 6:w=7
return A.b(n.jX(B.Gy),$async$yj)
case 7:s.ay=!0
w=8
return A.b(s.qv(),$async$yj)
case 8:u=1
w=5
break
case 3:u=2
l=t.pop()
r=A.a0(l)
q=A.ak(l)
w=5
break
case 2:w=1
break
case 5:u=10
n=s.f
w=13
return A.b(n.asd(A.dZF("assets/audio/swoosh.mp3",null,null)),$async$yj)
case 13:w=14
return A.b(n.hf(0.6),$async$yj)
case 14:s.ch=!0
u=1
w=12
break
case 10:u=9
k=t.pop()
p=A.a0(k)
o=A.ak(k)
w=12
break
case 9:w=1
break
case 12:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$yj,v)},
qv(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$qv=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ay){w=1
break}n=r.gOg()
m=n==null?null:n.a
q=(m==null?"intro":m)==="norma"?0.06:0.12
t=4
m=r.e
w=7
return A.b(m.hf(q),$async$qv)
case 7:w=r.ax?8:10
break
case 8:w=11
return A.b(m.e5(0),$async$qv)
case 11:w=9
break
case 10:w=12
return A.b(m.dg(0),$async$qv)
case 12:case 9:t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.a0(k)
o=A.ak(k)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$qv,v)},
Jg(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Jg=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ch){w=1
break}t=4
o=r.f
w=7
return A.b(o.fS(0,B.a_),$async$Jg)
case 7:w=8
return A.b(o.hf(0.6),$async$Jg)
case 8:w=9
return A.b(o.e5(0),$async$Jg)
case 9:t=2
w=6
break
case 4:t=3
m=s.pop()
q=A.a0(m)
p=A.ak(m)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Jg,v)},
va(d){return this.bxA(d)},
bxA(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$va=A.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=r.db
if(h!=null)h.T(0)
q=r.gOg()
if(q==null){w=1
break}p=++r.cx
k=r.gOg()
h=r.gHZ()
j=k==null?null:k.x
h.e=C.eMy(j==null?0:j)
h.aX(0)
h.sB(0,r.z?1:0)
r.S2()
if(d&&r.as>0&&q.a!=="intro"){r.Jg()
h=r.dx
if(h!=null)h.T(0)
if(r.c!=null)r.l(new C.cuM(r))
r.ga42().lg(0,0)
r.dx=A.cx(N.iF,new C.cuN(r))}r.qv()
w=q.f.length===0?3:4
break
case 3:t=6
w=9
return A.b(r.d.aX(0),$async$va)
case 9:t=2
w=8
break
case 6:t=5
g=s.pop()
o=A.a0(g)
n=A.ak(g)
w=8
break
case 5:w=2
break
case 8:r.acR(q)
w=1
break
case 4:t=11
h=r.d
w=14
return A.b(h.aX(0),$async$va)
case 14:if(!J.B(p,r.cx)){w=1
break}w=15
return A.b(h.MA(q.f),$async$va)
case 15:if(!J.B(p,r.cx)){w=1
break}w=16
return A.b(h.fS(0,B.a_),$async$va)
case 16:r.cy=p
w=r.ax?17:18
break
case 17:w=19
return A.b(h.e5(0),$async$va)
case 19:case 18:t=2
w=13
break
case 11:t=10
f=s.pop()
m=A.a0(f)
l=A.ak(f)
h=r.c
if(h!=null){h.a_(x.q).f.aK(D.dPP)
r.acR(q)}w=13
break
case 10:w=2
break
case 13:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$va,v)},
acR(d){var w=this,v=w.db
if(v!=null)v.T(0)
if(!w.ax)return
v=d.x
w.db=A.cx(A.cy(0,0,0,0,v<3?8:B.l.ab(v)),new C.cux(w))},
Zf(d){var w=this
if(d<0||d>=w.a.c.w.length)return
w.l(new C.cuO(w,d))
w.bJ8()
w.va(!0)},
Bs(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$Bs=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.gOg()
r.l(new C.cuB(r))
r.S2()
w=!r.ax?3:4
break
case 3:m=r.db
if(m!=null)m.T(0)
t=6
w=9
return A.b(r.d.dg(0),$async$Bs)
case 9:t=2
w=8
break
case 6:t=5
j=s.pop()
q=A.a0(j)
p=A.ak(j)
w=8
break
case 5:w=2
break
case 8:w=10
return A.b(r.qv(),$async$Bs)
case 10:w=1
break
case 4:w=11
return A.b(r.qv(),$async$Bs)
case 11:if(k==null){w=1
break}w=k.f.length===0?12:14
break
case 12:r.acR(k)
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
o=A.a0(i)
n=A.ak(i)
w=18
break
case 15:w=2
break
case 18:case 13:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Bs,v)},
Oc(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$Oc=A.h(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:b0=r.a.c
if(b0.z){w=1
break}b0=b0.a
q=A.n(b0==null?"":b0)
if(J.aq(q)===0){w=1
break}t=4
b0=$.b_()
a0=b0.b
a0===$&&A.f()
a1=a0.gaL().e.a
p=a1==null?null:a1.r
a1=p
r.dy=a1==null?null:a1.a
w=7
return A.b(a0.a0("boletim_likes").az(0,"scene_index,user_id").a9("boletim_id",q),$async$Oc)
case 7:o=b3
w=8
return A.b(b0.b.a0("boletim_comentarios").az(0,"scene_index").a9("boletim_id",q),$async$Oc)
case 8:n=b3
b0=x.S
m=A.H(b0,x.i)
for(a0=x.f,a1=J.fm(o,a0),a2=J.aj(a1.a),a1=a1.$ti,a3=new A.fV(a2,a1.i("fV<1>")),a1=a1.c;a3.t();){l=a1.a(a2.gC(a2))
a4=A.c7(J.w(l,"scene_index"))
a5=a4==null?null:B.l.a8(a4)
k=a5==null?0:a5
a6=J.w(m,k)
j=a6==null?D.S0:a6
if(r.dy!=null){a4=J.w(l,"user_id")
a4=a4==null?null:B.b.q(J.a1(a4))
if(a4==null)a4=""
a7=a4===r.dy}else a7=!1
i=a7
a4=j.a
a8=j.b||i
J.bn(m,k,new A.T0(a4+1,a8))}h=A.H(b0,b0)
for(b0=J.fm(n,a0),a0=J.aj(b0.a),b0=b0.$ti,a1=new A.fV(a0,b0.i("fV<1>")),b0=b0.c;a1.t();){g=b0.a(a0.gC(a0))
a2=A.c7(J.w(g,"scene_index"))
k=a2==null?null:B.l.a8(a2)
f=k==null?0:k
a2=J.w(h,f)
if(a2==null)a2=0
J.bn(h,f,a2+1)}if(r.c!=null)r.l(new C.cuI(r,m,h))
t=2
w=6
break
case 4:t=3
b1=s.pop()
e=A.a0(b1)
d=A.ak(b1)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Oc,v)},
Nr(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Nr=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.fr.h(0,r.as)
j=k==null?D.S0:k
i=r.a.c
if(i.z){r.l(new C.cuy(r,j))
w=1
break}if(r.dy==null){r.c.a_(x.q).f.aK(D.dPa)
w=1
break}i=i.a
q=A.n(i==null?"":i)
r.l(new C.cuz(r,j))
t=4
w=j.b?7:9
break
case 7:i=$.b_().b
i===$&&A.f()
i=i.a0("boletim_likes").hj(0).a9("boletim_id",q).a9("scene_index",r.as)
n=r.dy
n.toString
w=10
return A.b(i.a9("user_id",n),$async$Nr)
case 10:w=8
break
case 9:i=$.b_().b
i===$&&A.f()
i=i.a0("boletim_likes")
n=r.as
m=r.dy
m.toString
w=11
return A.b(i.ex(0,A.a5(["boletim_id",q,"scene_index",n,"user_id",m],x.N,x.C)),$async$Nr)
case 11:case 8:t=2
w=6
break
case 4:t=3
h=s.pop()
p=A.a0(h)
o=A.ak(h)
if(r.c!=null){r.l(new C.cuA(r,j))
r.c.a_(x.q).f.aK(D.dPy)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Nr,v)},
N6(d){return this.b90(d)},
b90(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$N6=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(!B.b.O(d,"http")){r.c.a_(x.q).f.aK(D.dPI)
w=1
break}q=A.jA(d)
if(q==null){w=1
break}t=4
w=7
return A.b(A.iW(q,B.rb,null),$async$N6)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.a0(m)
o=A.ak(m)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$N6,v)},
beq(){var w,v=this,u=null
if(v.a.c.z){v.c.a_(x.q).f.aK(D.dPB)
return}w=v.c
w.toString
A.dp(B.y,u,new C.cuv(v),u,w,!0,!0,!0,O.dH,u,u,!1,!1,x.H)},
beT(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=a0.r
d=B.b.O(d,"http")?d:y.e
w=C.eG4(a0.y)
v=C.x3(f.a.c.x)
u=C.vg(v)
t=f.a.c.w
s=new A.R(t,new C.cuD(),A.a2(t).i("R<1>")).gD(0)
r=B.c.ca(f.a.c.w,0,new C.cuE())
q=B.l.ah(r,60)
p=B.l.ab(B.l.a4(r,60))
o=q>0?""+q+"m "+B.b.aN(B.m.n(p),2,"0")+"s":""+p+"s"
t=a0.a
if(t==="intro"&&f.as===0){t=A.p(999)
t=A.r(e,A.d(C.dWC(v).toUpperCase(),e,e,e,e,e,A.ae(e,e,B.f,e,e,e,e,e,e,e,e,11,e,e,B.Y,e,e,!0,e,3,e,e,e,e,e,e),e,e,e),B.h,e,e,new A.u(u,e,e,t,e,e,B.k),e,e,e,e,A1.y9,e,e,e)
n=A.e6(f.a.c.b+"T12:00:00")
if(n==null)n=new A.aK(Date.now(),0,!1)
m=B.b.aN(B.m.n(A.d8(n)),2,"0")
l=B.jm[A.cB(n)-1]
m=A.d(m+" de "+l+" de "+A.cH(n),e,e,e,e,e,A.ae(e,e,B.f,e,e,e,e,e,e,e,e,a2?44:30,e,e,B.p,e,1.05,!0,e,e,e,e,e,e,e,e),B.I,e,e)
l=a2?17:15
l=A.d(a0.e,e,e,e,e,e,A.ae(e,e,B.f.j(0.86),e,e,e,e,e,e,e,e,l,e,e,B.p,e,1.45,!0,e,e,e,e,e,e,e,e),B.I,e,e)
k=u.j(0.85)
j=A.p(999)
i=x.p
return A.aR(A.dF(A.x(A.a([B.aE,t,B.a7,m,B.z,new A.b4(D.aHl,l,e),B.aE,A.r(e,A.M(A.a([D.bry,B.aS,A.d(o+" \xb7 "+C.eeS(v,s),e,e,e,e,e,B.hV,e,e,e)],i),B.j,e,B.d,B.E,0,e,e),B.h,e,e,new A.u(k,e,e,j,e,e,B.k),e,e,e,e,B.lk,e,e,e)],i),B.j,e,B.d,B.E,0,B.i),e,B.G,e,D.b59,e,e,!1,B.B),e,e,e)}m=x.p
l=A.a([],m)
if(t==="norma"){t=A.a([],m)
k=a0.c
if(k.length!==0){j=A.p(999)
t.push(A.r(e,A.d(k.toUpperCase(),e,e,e,e,e,D.dVu,e,e,e),B.h,e,e,new A.u(a1,e,e,j,e,e,B.k),e,e,e,e,B.fJ,e,e,e))}if(w!=null){k=B.f.j(0.16)
j=A.p(999)
B.c.v(t,A.a([B.O,A.cL(e,A.r(e,A.d("via "+w,e,e,e,e,e,D.dZQ,e,e,e),B.h,e,e,new A.u(k,e,e,j,e,e,B.k),e,e,e,e,B.fJ,e,e,e),B.G,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cuF(f,a0),e,e,e,e,e,e,e,e,e,e,!1,B.aJ)],m))}B.c.v(l,A.a([A.M(t,B.j,e,B.d,B.e,0,e,e),B.a7],m))}l.push(A.d(a0.d,e,e,e,e,e,A.ae(e,e,B.f,e,e,e,e,e,e,e,e,a2?38:25,e,e,B.p,e,1.15,!0,e,e,e,e,e,e,e,e),e,e,e))
l.push(B.X)
t=a2?17:14.5
l.push(A.d(a0.e,e,e,e,e,e,A.ae(e,e,B.f.j(0.88),e,e,e,e,e,e,e,e,t,e,e,B.p,e,1.5,!0,e,e,e,e,e,e,e,e),e,e,e))
h=A.x(l,B.n,e,B.d,B.E,0,B.i)
l=f.c
l.toString
l=A.ac(l,B.T,x.w).w
t=a2?0.44:0.38
k=f.z?B.a_:B.nr
j=f.as
k=A.a([A.Bt(f.gaKd(),new A.ho(A.Zj(f.agI(A.hG(d,B.x,960,new C.cuG(),B.aV,!0,e,e,e,e,e,B.ci,e)),new A.z("boletim-cena-imagem-"+j+"-"+d,x.O)),k,e,B.aA,B.hL,A.zk(),new C.cuH(),e)),new A.co(new A.u(e,e,e,e,e,new A.aY(B.b4,B.aR,B.Q,A.a([B.C.j(0.42),B.K],x.W),e,e),B.k),B.aH,e,e)],m)
j=a2?48:20
i=a2?48:68
g=a2?A.aR(new A.b4(B.j4,new A.bW(B.a8,e,e,h,e),e),e,e,e):h
return A.x(A.a([new A.aa(1/0,l.a.b*t,new A.aN(B.U,e,B.bZ,B.v,k,e),D.f4t),A.Z(A.dF(g,e,B.G,e,new A.O(j,18,i,24),e,e,!1,B.B),1)],m),B.av,e,B.d,B.e,0,B.i)},
A(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gOg(),f=g==null,e=f?h:g.w,d=C.e97(e==null?"#3B82F6":e,B.d7)
e=A.ac(a0,B.T,x.w).w
w=f?h:g.a
v=C.x3(i.a.c.x)
u=C.vg(v)
t=(f?h:g.a)==="intro"&&i.as===0
s=!f
r=s&&B.b.O(g.r,"http")?g.r:y.e
q=i.a.c.w.length
p=q===0?0:B.l.ab((i.as+1)/q*100)
o=i.fr.h(0,i.as)
if(o==null)o=D.S0
n=i.fx.h(0,i.as)
if(n==null)n=0
q=x.p
m=A.a([],q)
if(t)B.c.v(m,A.a([i.agI(A.dR(C.dVE(v),B.aD,h,1280,h,h,new C.cuP(u),!1,B.aY,B.aV,!1,h,D.f65,h,h,h)),new A.co(new A.u(h,h,h,h,h,new A.aY(B.aR,B.b4,B.Q,A.a([B.C.j(0.38),B.C.j(0.55),B.L],x.W),B.dF,h),B.k),B.aH,h,D.f5L)],q))
else if(w==="norma"){w=A.a([],q)
if(v==="noticias")w.push(i.agJ(A.dR("assets/images/boletins/fundo-noticiario.webp",B.aD,h,1080,h,h,new C.cuQ(),!1,B.aY,B.aV,!1,h,D.feb,h,h,h),0.55))
else w.push(A.fC(i.agJ(A.hG(r,B.x,720,new C.cuR(),B.aV,!0,h,h,h,h,h,B.ci,h),0.55),h,0.28))
w.push(new A.co(new A.u(h,h,h,h,h,new A.aY(B.aR,B.b4,B.Q,A.a([d.j(0.22),B.C.j(0.85),B.C.j(0.98)],x.W),B.dF,h),B.k),B.aH,h,h))
B.c.v(m,w)}else B.c.v(m,A.a([A.Bt(i.gaKd(),i.agI(A.hG(r,B.x,1080,new C.cuS(),B.aV,!0,h,h,h,h,h,B.ci,h))),new A.co(new A.u(h,h,h,h,h,new A.aY(B.aR,B.b4,B.Q,A.a([d.j(0.15),B.C.j(0.55),B.C.j(0.94)],x.W),U.rg,h),B.k),B.aH,h,h)],q))
e=A.a([A.Z(f?D.aQ0:i.bnL(i.beT(g,d,e.a.a>=1024)),1)],q)
if(s&&g.f.length===0){f=B.ai.j(0.2)
w=A.p(999)
e.push(A.r(h,D.e9L,B.h,h,h,new A.u(f,h,A.ah(B.kb.j(0.45),1),w,h,h,B.k),h,h,h,D.b3L,Y.a_R,h,h,h))}f=i.as>0
w=f?new C.cuT(i):h
w=A.b5(h,h,h,h,A.al(B.a22,B.f.j(f?1:0.3),h,h,h,30),h,h,w,h,h,h,"Cena anterior",h)
f=A.cL(h,A.r(h,A.al(i.ax?B.nx:B.dw,B.C,h,h,h,32),B.h,h,h,A3.BD,h,64,h,h,h,h,h,64),B.G,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,i.gber(),h,h,h,h,h,h,h,h,h,h,!1,B.aJ)
l=i.as<i.a.c.w.length-1
k=l?new C.cuU(i):h
f=A.a([A.M(A.a([w,K.rX,f,K.rX,A.b5(h,h,h,h,A.al(B.yz,B.f.j(l?1:0.3),h,h,h,30),h,h,k,h,h,h,"Pr\xf3xima cena",h)],q),B.j,h,B.am,B.e,0,h,h),B.X,A.d(""+(i.as+1)+" de "+i.a.c.w.length+" \xb7 "+p+"%",h,h,h,h,h,A.ae(h,h,B.f.j(0.65),h,h,h,h,h,h,h,h,12,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],q)
if(s&&g.z.length!==0){w=g.z
l=g.Q
l=l.length!==0?" \xb7 "+l:""
B.c.v(f,A.a([B.aa,A.d(w+l+" \xb7 Openverse",h,h,h,h,h,A.ae(h,h,B.f.j(0.65),h,h,h,h,h,h,h,h,10.5,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],q))}e.push(new A.C(A2.MV,A.x(f,B.j,h,B.d,B.e,0,B.i),h))
m.push(A.cg(!0,A.x(e,B.j,h,B.d,B.e,0,B.i),B.W,!1))
f=A.a([B.C.j(0.45),B.K],x.W)
e=A.a([],q)
for(j=0;j<i.a.c.w.length;++j){w=i.as
if(j<w)w=B.f
else w=j===w?B.f.j(0.72):B.f.j(0.35)
l=new A.ap(999,999)
B.c.v(e,A.a([new A.aO(1,B.P,A.r(h,h,B.h,h,h,new A.u(w,h,h,new A.ay(l,l,l,l),h,h,B.k),h,3.5,h,h,h,h,h,h),h),B.bx],q))}w=B.C.j(0.35)
e.push(A.r(h,A.b5(h,h,h,h,I.eb,h,h,new C.cuV(a0),h,h,h,"Fechar boletim",h),B.h,h,h,new A.u(w,h,h,h,h,h,B.af),h,h,h,h,h,h,h,h))
m.push(A.be(h,new A.co(new A.u(h,h,h,h,h,new A.aY(B.aR,B.b4,B.Q,f,h,h),B.k),B.aH,A.cg(!1,new A.C(D.b3b,A.M(e,B.j,h,B.d,B.e,0,h,h),h),B.W,!0),D.fbV),h,h,0,0,0,h))
if(s&&g.a!=="intro"){f=o.b
e=f?B.df:B.c4
f=f?B.cu:B.f
f=A.a([new C.a0j(e,f,""+o.a,i.gbby(),h,h),B.a7,new C.a0j(B.fK,B.f,""+n,i.gbep(),h,h)],q)
if(g.a==="norma"&&B.b.O(g.y,"http"))B.c.v(f,A.a([B.a7,new C.a0j(Q.hr,B.C,"Ver",new C.cuW(i,g),B.f,h)],q))
m.push(A.be(132,A.x(f,B.j,h,B.d,B.e,0,B.i),h,h,h,12,h,h))}if(i.Q)m.push(new A.dZ(!0,A.dl(i.ga42(),new C.cuX(i,u,v),h,h),h))
return A.Zj(new A.aN(B.U,h,B.bZ,B.v,m,h),D.f5U)}}
C.a0j.prototype={
A(d){var w=this,v=null,u=w.r
if(u==null)u=B.f.j(0.14)
return A.cL(v,A.x(A.a([A.r(v,A.al(w.c,w.d,v,v,v,21),B.h,v,v,new A.u(u,v,v,v,v,v,B.af),v,44,v,v,v,v,v,44),B.aa,A.d(w.e,v,v,v,v,v,T.lM,v,v,v)],x.p),B.j,v,B.d,B.e,0,B.i),B.G,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,v,v,v,v,!1,B.aJ)}}
C.Tc.prototype={
K(){return new C.alo(new A.ci(B.aQ,$.aD()),A.a([],x.V))},
bUk(){return this.f.$0()}}
C.alo.prototype={
a2(){this.a7()
this.lx()},
p(){var w=this.d
w.a1$=$.aD()
w.Y$=0
this.a5()},
lx(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$lx=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
o=$.b_().b
o===$&&A.f()
w=6
return A.b(o.a0("boletim_comentarios").az(0,"id,autor_nome,texto,created_at").a9("boletim_id",s.a.c).a9("scene_index",s.a.d).ce(0,"created_at",!1),$async$lx)
case 6:r=e
if(s.c!=null)s.l(new C.cBv(s,r))
u=1
w=5
break
case 3:u=2
m=t.pop()
q=A.a0(m)
p=A.ak(m)
if(s.c!=null)s.l(new C.cBw(s))
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$lx,v)},
NU(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$NU=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:f=r.d
e=B.b.q(f.a.a)
if(J.aq(e)===0||r.a.e==null){w=1
break}r.l(new C.cBx(r))
t=4
l=$.b_()
k=l.b
k===$&&A.f()
k=k.gaL().e.a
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
return A.b(l.ex(0,A.a5(["boletim_id",i,"scene_index",h,"user_id",k,"autor_nome",p,"texto",e],x.N,x.C)).az(0,"id,autor_nome,texto,created_at").MH(0),$async$NU)
case 7:o=a1
f.cb(0,B.bG)
r.a.bUk()
if(r.c!=null)r.l(new C.cBy(r,o))
t=2
w=6
break
case 4:t=3
d=s.pop()
n=A.a0(d)
m=A.ak(d)
if(r.c!=null){r.l(new C.cBz(r))
r.c.a_(x.q).f.aK(D.dPp)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$NU,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.w,m=A.ac(d,B.fo,n).w
n=A.ac(d,B.T,n).w
w=x.p
v=A.M(A.a([D.b6G,A.b5(o,o,o,o,I.eb,o,o,new C.cBA(d),o,o,o,"Fechar",o)],w),B.j,o,B.d,B.e,0,o,o)
u=A.Dj(B.f.j(0.1),1,o)
if(p.f)t=D.aPI
else{t=p.e.length
t=t===0?D.aPD:G.fO(!0,o,o,new C.cBB(p),t,o,B.ac,o,o,B.B,new C.cBC(),!1)}t=A.Z(t,1)
s=p.a.e!=null
r=s&&!p.r
s=s?"Escreva um coment\xe1rio\u2026":"Entre para comentar"
q=B.f.j(0.08)
r=A.Z(A.cT(o,B.t,!1,o,!0,B.v,o,A.cX(),p.d,o,o,o,o,o,2,A.eb(o,new A.cb(4,A.p(999),B.A),o,Ai.jP,o,o,o,o,!0,o,o,o,o,o,o,q,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bM,s,o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.G,!0,o,o,!0,r,!1,o,B.aI,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,new C.cBD(p),o,!1,o,o,!1,o,!0,o,B.ak,o,o,o,o,o,o,o,o,o,o,o,B.bz,!0,B.ag,o,B.aP,o,o,o,o),1)
s=A.hM(o,B.o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
return new A.C(new A.O(0,0,0,m.f.d),new A.aa(o,n.a.b*0.72,A.x(A.a([new A.C(D.b3g,v,o),u,t,A.cg(!0,new A.C(A_.a_N,A.M(A.a([r,B.O,V.vO(o,D.bsI,o,p.a.e!=null&&!p.r?p.gbet():o,s,"Enviar coment\xe1rio")],w),B.j,o,B.d,B.e,0,o,o),o),B.W,!1)],w),B.j,o,B.d,B.e,0,B.i),o),o)}}
C.aph.prototype={
bg(){this.bV()
this.bT()
this.fT()},
p(){var w=this,v=w.bQ$
if(v!=null)v.W(0,w.gfL())
w.bQ$=null
w.a5()}}
C.aXU.prototype={}
var z=a.updateTypes(["A(nI)","a9<~>()","A(mI)","c(nI)","mI(V<@,@>)","U(U,nI)","c(mI)","o(qT,qT)","nI(V<@,@>)","V<c,@>(nI)","o(mI,mI)","bH(V<c,qT>)","V<c,@>(mI)","~([A?])","~()","Tc(D)","S1(V<@,@>)"])
C.dF2.prototype={
$1(d){return d>=0&&d<this.a},
$S:37}
C.bwA.prototype={
$1(d){A.c7(d)
return d==null?null:B.l.a8(d)},
$S:572}
C.dAe.prototype={
$2(d,e){var w,v=e.f
if(v==null)v=A.dg(2000,1,1,0,0,0)
w=d.f
return v.ac(0,w==null?A.dg(2000,1,1,0,0,0):w)},
$S:z+7}
C.dHn.prototype={
$1(d){return B.b.ac(d,this.a)<=0},
$S:1}
C.dHo.prototype={
$2(d,e){return B.b.ac(e,d)},
$S:63}
C.dO4.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
C.dFK.prototype={
$1(d){return d.a==="norma"&&B.b.O(d.r,"http")},
$S:z+0}
C.dFL.prototype={
$1(d){return d.r},
$S:z+3}
C.bWK.prototype={
$1(d){var w,v,u,t,s,r="imagem_credito",q="tipo",p="tipo_label",o=x.N,n=x.z,m=J.cZ(d,o,n),l=C.jd(m.h(0,"kind")),k=l==="intro"||l==="outro"||l==="norma"?l:"norma",j=x.f,i=j.b(m.h(0,r))?J.cZ(j.a(m.h(0,r)),o,n):B.bI,h=C.jd(m.h(0,"audio_url")),g=C.jd(m.h(0,"imagem_url"))
o=C.jd(m.h(0,q)).length===0?"generico":C.jd(m.h(0,q))
n=C.jd(m.h(0,p)).length===0?C.jd(m.h(0,q)):C.jd(m.h(0,p))
j=C.jd(m.h(0,"titulo"))
w=C.jd(m.h(0,"texto"))
v=h.length===0?"":A.lq(h)
u=g.length===0?"":A.lq(g)
t=C.jd(m.h(0,"cor_hex")).length===0?"#3B82F6":C.jd(m.h(0,"cor_hex"))
s=A.c7(m.h(0,"duracao_s"))
if(s==null)s=null
if(s==null)s=8
return new C.nI(k,o,n,j,w,v,u,t,s,C.jd(m.h(0,"url_fonte")),C.jd(i.h(0,"autor")),C.jd(i.h(0,"licenca")))},
$S:z+8}
C.bWL.prototype={
$1(d){return d.aE()},
$S:z+9}
C.cQE.prototype={
$1(d){var w=this.a
if(d.b===w.gazr())w=w.ghv()==="todos"||d.x===w.ghv()
else w=!1
return w},
$S:z+2}
C.cQF.prototype={
$2(d,e){return B.m.ac(B.c.cd(B.vz,d.x),B.c.cd(B.vz,e.x))},
$S:z+10}
C.cQv.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.cQu(w,d))},
$S:z+11}
C.cQu.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cQw.prototype={
$0(){var w=this.a
w.w=!0
w.x=!1},
$S:0}
C.cQx.prototype={
$0(){var w=this.a,v=J.fm(x.j.a(B.R.bu(0,this.b,null)),x.f)
v=A.eQ(v,new C.cQt(),v.$ti.i("J.E"),x.I)
v=A.G(v,A.N(v).i("J.E"))
w.f=v
w.w=!1},
$S:0}
C.cQt.prototype={
$1(d){return C.e6N(J.cZ(d,x.N,x.z),"juridico")},
$S:z+4}
C.cQy.prototype={
$1(d){return C.e6N(J.cZ(d,x.N,x.z),"juridico")},
$S:z+4}
C.cQz.prototype={
$1(d){var w
if(d.c.length!==0)w=d.e!=="sem_leis"||d.x==="juridico"
else w=!1
return w},
$S:z+2}
C.cQA.prototype={
$1(d){return d.aE()},
$S:z+12}
C.cQB.prototype={
$0(){var w=this.a
w.f=this.b
w.x=w.y=w.w=!1},
$S:0}
C.cQC.prototype={
$0(){var w=this.a
w.y=!0
w.f=this.b
w.x=w.w=!1},
$S:0}
C.cQD.prototype={
$0(){var w=this.a
w.w=!1
w.x=J.bD(w.f)},
$S:0}
C.cQq.prototype={
$1(d){return J.cZ(d,x.N,x.z)},
$S:45}
C.cQr.prototype={
$1(d){return C.jd(J.w(d,"titulo")).length>10},
$S:15}
C.cQs.prototype={
$2(d,e){return d+e.x},
$S:z+5}
C.cQ5.prototype={
$1(d){var w=this.a
if(w.c!=null)w.awB(this.b,w.a.e,!0)},
$S:5}
C.cQ8.prototype={
$3(d,e,f){var w=null,v=this.b
return A.bx(w,B.L,new C.ajr(v,J.w(this.a.r,A.n(v.a)),this.c,w),w,w,w)},
$C:"$3",
$R:3,
$S:1346}
C.cQ9.prototype={
$4(d,e,f,g){var w,v,u,t=null
if(this.a)return g
w=A.dm(B.aA,e,t)
v=x.L
u=x.t
return new A.e7(w,!1,A.hP(A.oP(B.x,new A.aN(B.U,t,B.bZ,B.v,A.a([g,new A.dZ(!0,A.dl(w,new C.cQ7(w),t,t),t)],x.p),t),t,new A.b1(w,new A.aZ(0.94,1,u),u.i("b1<bu.T>"))),new A.b1(w,new A.aZ(D.dcJ,B.N,v),v.i("b1<bu.T>")),t,!0),t)},
$C:"$4",
$R:4,
$S:176}
C.cQ7.prototype={
$2(d,e){var w=null
return new A.co(new A.u(w,w,w,w,w,new A.kS(B.x,0.5,B.Q,w,0,A.a([B.f.j(0.28*(1-this.a.gB(0))),B.K],x.W),w,w),B.k),B.aH,w,D.f5g)},
$S:287}
C.cQa.prototype={
$1(d){var w=0,v=A.l(x.a),u=this,t,s
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(C.Uh(),$async$$1)
case 2:t=f
s=u.a
if(s.c!=null)s.l(new C.cQ6(s,t))
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:254}
C.cQ6.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cQm.prototype={
$3(d,e,f){return D.b_o},
$S:117}
C.cQn.prototype={
$0(){return H.ob(this.a,null)},
$S:0}
C.cQp.prototype={
$0(){var w=this.a,v=this.b
if(w.ghv()===v.a)return
w.l(new C.cQo(w,v))},
$S:0}
C.cQo.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.cQb.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.cQc.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.cQd.prototype={
$1(d){return d.w},
$S:z+3}
C.cQf.prototype={
$0(){return this.a.beo(this.b)},
$S:0}
C.cQe.prototype={
$3(d,e,f){var w=null
return A.dR(C.dVE(this.a.x),B.x,w,276,w,w,w,!1,B.aY,B.aV,!1,w,w,w,w,w)},
$S:261}
C.cQi.prototype={
$1(d){return d.e!=="sem_leis"},
$S:z+2}
C.cQj.prototype={
$1(d){return d.b},
$S:z+6}
C.cQl.prototype={
$2(d,e){return B.O},
$S:11}
C.cQk.prototype={
$2(d,e){var w,v,u,t,s,r,q=this,p=null,o=q.b[e],n=A.e6(o+"T12:00:00"),m=q.a,l=o===m.gazr(),k=o===q.c
if(l)w=C.vg(m.ghv()==="todos"?"noticias":m.ghv())
else w=B.y
v=A.p(16)
u=k?B.f.j(0.75):B.f.j(0.1)
u=A.ah(u,k?1.6:1)
if(k)t="HOJE"
else t=n==null?"":D.aeO[A.nf(n)-1].toUpperCase()
t=A.d(t,p,1,p,p,p,A.ae(p,p,l?B.f:B.a2,p,p,p,p,p,p,p,p,10,p,p,B.Y,p,p,!0,p,0.8,p,p,p,p,p,p),p,p,p)
s=A.d(n==null?o:""+A.d8(n),p,1,p,p,p,D.dUI,p,p,p)
if(q.d.k(0,o))r=l?B.f:L.ki
else r=B.K
return A.cL(p,A.r(p,A.x(A.a([t,s,A.r(p,p,B.h,p,p,new A.u(r,p,p,p,p,p,B.af),p,6,p,p,p,p,p,6)],x.p),B.j,p,B.am,B.e,0,B.i),B.h,p,p,new A.u(w,p,u,v,p,p,B.k),p,p,p,p,Ac.Mv,p,p,56),B.G,!1,new A.z("boletins-data-"+o,x.O),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.cQh(m,o),p,p,p,p,p,p,p,p,p,p,!1,B.aJ)},
$S:266}
C.cQh.prototype={
$0(){var w=this.a
return w.l(new C.cQg(w,this.b))},
$S:0}
C.cQg.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cQG.prototype={
$1(d){return d.x},
$S:z+6}
C.cuK.prototype={
$2(d,e){var w,v,u,t,s=this.a
if(s.z){e.toString
return e}w=s.as
v=s.gHZ()
u=v.x
u===$&&A.f()
u=B.f9.ar(0,B.l.U(u,0,1))*0.12
t=(w&1)===0?1.04+u:1.16-u
return A.hQ(C.eJB(s.as,v.x),e,D.fbx,1+(t-1)*this.b,null,null)},
$S:72}
C.cuJ.prototype={
$3(d,e,f){return A.fC(A.hl(f,new A.v(0,(1-e)*18)),null,e)},
$S:73}
C.cuZ.prototype={
$1(d){var w,v
if(d.b===B.mE){w=this.a
w=w.cy===w.cx}else w=!1
if(w){w=this.a
w.cy=-1
w.aiG(!0)
v=w.as
if(v<w.a.c.w.length-1)w.Zf(v+1)
else if(w.c!=null){w.l(new C.cuY(w))
w.S2()
w.qv()}}},
$S:172}
C.cuY.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cuM.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.cuN.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cuL(w))},
$S:0}
C.cuL.prototype={
$0(){return this.a.Q=!1},
$S:0}
C.cux.prototype={
$0(){var w,v=this.a
if(v.c==null||!v.ax)return
v.aiG(!0)
w=v.as+1
if(w<v.a.c.w.length)v.Zf(w)
else{v.l(new C.cuw(v))
v.qv()}},
$S:0}
C.cuw.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cuO.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cuB.prototype={
$0(){var w=this.a
return w.ax=!w.ax},
$S:0}
C.cuI.prototype={
$0(){var w=this.a,v=w.fr
v.a6(0)
v.v(0,this.b)
w=w.fx
w.a6(0)
w.v(0,this.c)},
$S:0}
C.cuy.prototype={
$0(){var w=this.a,v=w.as,u=this.b,t=u.b
u=u.a
u=t?u-1:u+1
w.fr.m(0,v,new A.T0(u,!t))},
$S:0}
C.cuz.prototype={
$0(){var w=this.a,v=w.as,u=this.b,t=u.b
u=u.a
u=t?u-1:u+1
w.fr.m(0,v,new A.T0(u,!t))},
$S:0}
C.cuA.prototype={
$0(){var w=this.a,v=this.b
w.fr.m(0,w.as,v)
return v},
$S:0}
C.cuv.prototype={
$1(d){var w=this.a,v=w.a.c.a
return new C.Tc(A.n(v==null?"":v),w.as,w.dy,new C.cuu(w),null)},
$S:z+15}
C.cuu.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cut(w))},
$S:0}
C.cut.prototype={
$0(){var w,v=this.a,u=v.fx
v=v.as
w=u.h(0,v)
u.m(0,v,(w==null?0:w)+1)},
$S:0}
C.cuD.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.cuE.prototype={
$2(d,e){var w=e.x
return d+(w<=0?8:w)},
$S:z+5}
C.cuF.prototype={
$0(){return this.a.N6(this.b.y)},
$S:0}
C.cuH.prototype={
$2(d,e){var w=A.G(e,x.m)
if(d!=null)w.push(d)
return new A.aN(B.U,null,B.bZ,B.v,w,null)},
$S:566}
C.cuG.prototype={
$3(d,e,f){var w=null
return A.hG(y.e,B.x,960,new C.cuC(),B.aV,!1,w,w,w,w,w,B.ci,w)},
$S:261}
C.cuC.prototype={
$3(d,e,f){var w=null
return A.r(w,w,B.h,D.XW,w,w,w,w,w,w,w,w,w,w)},
$S:41}
C.cuP.prototype={
$3(d,e,f){var w=null,v=A.aI(this.a,B.C,0.35)
v.toString
return new A.co(new A.u(w,w,w,w,w,new A.aY(B.aR,B.b4,B.Q,A.a([v,B.L],x.W),w,w),B.k),B.aH,w,w)},
$S:117}
C.cuQ.prototype={
$3(d,e,f){var w=null
return A.r(w,w,B.h,D.YR,w,w,w,w,w,w,w,w,w,w)},
$S:41}
C.cuR.prototype={
$3(d,e,f){var w=null
return A.r(w,w,B.h,D.YR,w,w,w,w,w,w,w,w,w,w)},
$S:41}
C.cuS.prototype={
$3(d,e,f){var w=null
return A.r(w,w,B.h,D.XW,w,w,w,w,w,w,w,w,w,w)},
$S:41}
C.cuT.prototype={
$0(){var w=this.a
return w.Zf(w.as-1)},
$S:0}
C.cuU.prototype={
$0(){var w=this.a
return w.Zf(w.as+1)},
$S:0}
C.cuV.prototype={
$0(){return H.ob(this.a,null)},
$S:0}
C.cuW.prototype={
$0(){return this.a.N6(this.b.y)},
$S:0}
C.cuX.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a.ga42().x
r===$&&A.f()
w=D.aZB.ar(0,r)
v=A.ac(d,B.T,x.w).w
if(r<0.3)u=r/0.3
else u=r>0.7?(1-r)/0.3:1
r=this.b
v=A.hl(new A.co(new A.u(s,s,s,s,s,new A.aY(B.a8,B.aD,B.Q,A.a([B.K,r,r,B.K],x.W),D.cws,s),B.k),B.aH,s,s),new A.v((-1+2*w)*v.a.a,0))
r=B.l.U(u,0,1)
t=x.p
return new A.aN(B.U,s,B.bZ,B.v,A.a([v,A.aR(A.fC(A.hQ(B.x,A.x(A.a([A.d(C.eT2(this.c),s,s,s,s,s,A.ae(s,s,B.f,s,s,s,s,s,s,s,s,12,s,s,B.Y,s,s,!0,s,4,s,s,s,s,s,s),s,s,s)],t),B.j,s,B.d,B.E,0,B.i),s,0.6+0.4*w,s,s),s,r),s,s,s)],t),s)},
$S:69}
C.cBv.prototype={
$0(){var w=this.a,v=J.fm(this.b,x.f)
v=A.eQ(v,new C.cBu(),v.$ti.i("J.E"),x.Q)
v=A.G(v,A.N(v).i("J.E"))
w.e=v
w.f=!1},
$S:0}
C.cBu.prototype={
$1(d){return C.e6T(J.cZ(d,x.N,x.z))},
$S:z+16}
C.cBw.prototype={
$0(){return this.a.f=!1},
$S:0}
C.cBx.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cBy.prototype={
$0(){var w=this.a
B.c.ec(w.e,0,C.e6T(J.cZ(this.b,x.N,x.z)))
w.r=!1},
$S:0}
C.cBz.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cBA.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.cBC.prototype={
$2(d,e){return B.z},
$S:11}
C.cBB.prototype={
$2(d,e){var w=null,v=this.a.e[e],u=v.b,t=x.p
return A.M(A.a([W.Nt(B.o.j(0.25),A.d(u[0].toUpperCase(),w,w,w,w,w,P.c_,w,w,w),w,w,w,18),B.ad,A.Z(A.x(A.a([A.d(u,w,w,w,w,w,B.hV,w,w,w),B.aF,A.d(v.c,w,w,w,w,w,D.dTN,w,w,w)],t),B.n,w,B.d,B.e,0,B.i),1)],t),B.n,w,B.d,B.e,0,w,w)},
$S:1351}
C.cBD.prototype={
$1(d){return this.a.NU()},
$S:3};(function aliases(){var w=C.aph.prototype
w.b5U=w.p})();(function installTearOffs(){var w=a._instance_0u,v=a.installInstanceTearOff
w(C.ama.prototype,"gbes","lx",1)
var u
v(u=C.ajs.prototype,"gaKd",0,0,null,["$1","$0"],["aKe","S2"],13,0,0)
w(u,"gber","Bs",1)
w(u,"gbby","Nr",1)
w(u,"gbep","beq",14)
w(C.alo.prototype,"gbet","NU",1)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.bY,[C.dF2,C.bwA,C.dHn,C.dO4,C.dFK,C.dFL,C.bWK,C.bWL,C.cQE,C.cQv,C.cQt,C.cQy,C.cQz,C.cQA,C.cQq,C.cQr,C.cQ5,C.cQ8,C.cQ9,C.cQa,C.cQm,C.cQb,C.cQc,C.cQd,C.cQe,C.cQi,C.cQj,C.cQG,C.cuJ,C.cuZ,C.cuv,C.cuD,C.cuG,C.cuC,C.cuP,C.cuQ,C.cuR,C.cuS,C.cBu,C.cBD])
u(A.Q,[C.qT,C.nI,C.mI,C.S1])
u(A.cK,[C.dAe,C.dHo,C.cQF,C.cQs,C.cQ7,C.cQl,C.cQk,C.cuK,C.cuE,C.cuH,C.cuX,C.cBC,C.cBB])
u(A.X,[C.yB,C.ajr,C.Tc])
u(A.a7,[C.aXU,C.aph,C.alo])
t(C.ama,C.aXU)
u(A.ck,[C.cQu,C.cQw,C.cQx,C.cQB,C.cQC,C.cQD,C.cQ6,C.cQn,C.cQp,C.cQo,C.cQf,C.cQh,C.cQg,C.cuY,C.cuM,C.cuN,C.cuL,C.cux,C.cuw,C.cuO,C.cuB,C.cuI,C.cuy,C.cuz,C.cuA,C.cuu,C.cut,C.cuF,C.cuT,C.cuU,C.cuV,C.cuW,C.cBv,C.cBw,C.cBx,C.cBy,C.cBz,C.cBA])
t(C.ajs,C.aph)
t(C.a0j,A.a_)
w(C.aph,A.iq)
v(C.aXU,A.h0)})()
A.bF(b.typeUniverse,JSON.parse('{"ajr":{"X":[],"m":[]},"Tc":{"X":[],"m":[]},"yB":{"X":[],"m":[]},"ama":{"a7":["yB"],"h0":[]},"ajs":{"a7":["ajr"]},"a0j":{"a_":[],"m":[]},"alo":{"a7":["Tc"]}}'))
var y={h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/capa-noticias.webp",e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/lei-padrao.webp"}
var x=(function rtii(){var w=A.K
return{y:w("nI"),s:w("q<nI>"),W:w("q<F>"),T:w("q<c>"),p:w("q<m>"),K:w("q<mI>"),V:w("q<S1>"),X:w("L<mI>"),j:w("L<@>"),l:w("V<c,qT>"),P:w("V<c,@>"),f:w("V<@,@>"),w:w("d5"),a:w("bH"),C:w("Q"),k:w("qT"),i:w("+count,mine(o,A)"),N:w("c"),L:w("aZ<v>"),t:w("aZ<U>"),O:w("z<c>"),Y:w("e2<o>"),m:w("m"),I:w("mI"),Q:w("S1"),q:w("fl"),Z:w("U"),z:w("@"),S:w("o"),g:w("L<@>?"),u:w("o?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aAD=new A.f_(-0.35,0.25)
D.aAH=new A.f_(-0.35,-0.2)
D.aAI=new A.f_(0.35,0.25)
D.aAM=new A.f_(0.35,-0.2)
D.aGb=new C.nI("outro","noticia","Encerramento","Encerramento","\xc9 isso por hoje. Toque em qualquer fonte para ler a mat\xe9ria completa.","",y.h,"#DC2626",6,"","","")
D.aHl=new A.aC(0,460,0,1/0)
D.ehH=new A.E("Seja o primeiro a comentar.",null,B.bM,null,null,null,null,null,null,null,null)
D.aPD=new A.cV(B.x,null,null,D.ehH,null)
D.e93=new A.E("Carregando...",null,B.bM,null,null,null,null,null,null,null,null)
D.aPI=new A.cV(B.x,null,null,D.e93,null)
D.el6=new A.E("Este boletim ainda n\xe3o tem cenas.",null,B.bz,null,null,null,null,null,null,null,null)
D.aQ0=new A.cV(B.x,null,null,D.el6,null)
D.XW=new A.F(1,0.10196078431372549,0.07450980392156863,0.0196078431372549,B.q)
D.YR=new A.F(1,0.0784313725490196,0.06666666666666667,0.043137254901960784,B.q)
D.aV8=new A.F(1,0.21568627450980393,0.2549019607843137,0.3176470588235294,B.q)
D.aZB=new A.ih(0.7,0,0.3,1)
D.aSL=new A.F(1,0.10196078431372549,0.054901960784313725,0.0196078431372549,B.q)
D.cj5=w([B.f6,B.na,D.aSL],x.W)
D.bYc=new A.aY(B.og,B.hF,B.Q,D.cj5,null,null)
D.aJJ=new A.u(null,null,null,null,null,D.bYc,B.k)
D.b_o=new A.co(D.aJJ,B.aH,null,null)
D.b3b=new A.O(16,10,8,14)
D.b3g=new A.O(16,12,8,10)
D.b3L=new A.O(16,6,16,4)
D.b59=new A.O(24,72,24,16)
D.e84=new A.E("Coment\xe1rios",null,A0.dI,null,null,null,null,null,null,null,null)
D.b6G=new A.aO(1,B.P,D.e84,null)
D.bry=new A.a4(B.jg,15,B.f,null,null,null)
D.boA=new A.af(983367,"MaterialIcons",!0)
D.bsI=new A.a4(D.boA,18,B.f,null,null,null)
D.bnL=new A.af(61974,"MaterialIcons",!1)
D.bum=new A.a4(D.bnL,28,B.a2,null,null,null)
D.bot=new A.af(63509,"MaterialIcons",!1)
D.buU=new A.a4(D.bot,18,B.bc,null,null,null)
D.bvx=new A.a4(B.jg,13.5,B.a2,null,null,null)
D.ctk=w([],x.s)
D.Q8=w([],x.K)
D.cws=w([0,0.4,0.6,1],A.K("q<U>"))
D.dAX=new A.aG("todos","Todos",A8.yI)
D.dCW=new A.aG("juridico","Leis",B.c1)
D.dBe=new A.aG("noticias","Not\xedcias",B.ea)
D.dAR=new A.aG("concursos","Concursos",B.ck)
D.cDF=w([D.dAX,D.dCW,D.dBe,D.dAR],A.K("q<+(c,c,af)>"))
D.aeO=w(["seg","ter","qua","qui","sex","s\xe1b","dom"],x.T)
D.dcJ=new A.v(0,0.07)
D.S0=new A.T0(0,!1)
D.bqC=new A.a4(S.e8,12,L.ki,null,null,null)
D.aWx=new A.F(1,0.7333333333333333,0.9686274509803922,0.8156862745098039,B.q)
D.e06=new A.t(!0,D.aWx,null,null,null,null,10.5,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebH=new A.E("Visto",null,D.e06,null,null,null,null,null,null,null,null)
D.cOi=w([D.bqC,A9.SX,D.ebH],x.p)
D.dH7=new A.aV(B.F,B.d,B.E,B.j,null,B.i,null,0,D.cOi,null)
D.egZ=new A.E("Entre para curtir.",null,null,null,null,null,null,null,null,null,null)
D.dPa=new A.eg(D.egZ,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.ea3=new A.E("N\xe3o foi poss\xedvel enviar o coment\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.dPp=new A.eg(D.ea3,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.edw=new A.E("N\xe3o foi poss\xedvel salvar a curtida.",null,null,null,null,null,null,null,null,null,null)
D.dPy=new A.eg(D.edw,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.elY=new A.E("Coment\xe1rios dispon\xedveis ap\xf3s aplicar o schema na base.",null,null,null,null,null,null,null,null,null,null)
D.dPB=new A.eg(D.elY,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.eeh=new A.E("Fonte n\xe3o dispon\xedvel para esta cena.",null,null,null,null,null,null,null,null,null,null)
D.dPI=new A.eg(D.eeh,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.e7T=new A.E("O \xe1udio desta cena n\xe3o conseguiu come\xe7ar.",null,null,null,null,null,null,null,null,null,null)
D.dPP=new A.eg(D.e7T,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.dTN=new A.t(!0,B.eU,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dUI=new A.t(!0,B.f,null,null,null,null,19,B.an,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVr=new A.t(!0,B.j6,null,null,null,null,14.5,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVu=new A.t(!0,B.f,null,null,null,null,10.5,B.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZQ=new A.t(!0,B.f,null,null,null,null,10.5,B.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZV=new A.t(!0,B.a2,null,null,null,null,10.5,B.Y,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_2=new A.t(!0,B.a2,null,null,null,null,12,null,B.bA,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6D=new A.t(!0,B.bs,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1f=new A.t(!0,B.Yo,null,null,null,null,11.5,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9L=new A.E("Esta cena est\xe1 sem narra\xe7\xe3o. O texto segue na tela e avan\xe7a sozinho.",null,D.e1f,B.I,null,null,null,null,null,null,null)
D.f4t=new A.z("boletim-cena-imagem-topo",x.O)
D.f55=new A.z("boletins-capa-hero",x.O)
D.f5g=new A.z("boletim-entrada-luz",x.O)
D.f5L=new A.z("boletim-abertura-gradiente-tipo",x.O)
D.f5U=new A.z("boletim-player-tela-toda",x.O)
D.f65=new A.z("boletim-abertura-capa-tipo",x.O)
D.f8p=new A.z("boletins-faixa-datas",x.O)
D.fbx=new A.z("boletim-ken-burns",x.O)
D.fbV=new A.z("boletim-progresso-sobre-imagem",x.O)
D.fc2=new A.z("boletins-painel-onda",x.O)
D.fd_=new A.z("boletins-capa-efeito-laranja-embaixo",x.O)
D.fe4=new A.z("boletins-selo-horario",x.O)
D.feb=new A.z("boletim-fundo-noticiario",x.O)})()};
(a=>{a["pmcgPNU81bp5Hg2FnWSoQcFq2cs="]=a.current})($__dart_deferred_initializers__);