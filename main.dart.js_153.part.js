((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,N,C={
dVh(d,e){if(e<=0||d.a===0)return!1
if(d.k(0,e-1))return!0
return new A.S(d,new C.dET(e),A.N(d).i("S<1>")).gD(0)/e>=0.9},
e36(d){var w,v,u,t,s,r=x.g.a(d.h(0,"cenas_concluidas"))
if(r==null)r=[]
w=x.Y
v=A.cl(new A.e2(J.bB(r,new C.bwm(),x.u),w),w.i("J.E"))
w=A.c7(d.h(0,"total_cenas"))
u=w==null?null:B.l.a8(w)
if(u==null)u=0
r=d.h(0,"boletim_id")
r=A.n(r==null?"":r)
w=A.c7(d.h(0,"cena_atual"))
w=w==null?null:B.l.a8(w)
if(w==null)w=0
t=J.A(d.h(0,"completo"),!0)||C.dVh(v,u)
s=d.h(0,"atualizado_em")
return new C.qT(r,w,u,v,t,A.en(A.n(s==null?"":s)))},
aYK(){var w=0,v=A.l(x.l),u,t,s,r,q,p,o,n,m,l,k,j
var $async$aYK=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:k=A
j=J
w=3
return A.b(A.bj(),$async$aYK)
case 3:l=k.bg(j.w(e.a,"boletins_progresso_v1"))
if(l==null||l.length===0){u=A.H(x.N,x.k)
w=1
break}try{q=x.f
p=x.N
o=x.z
t=J.cY(q.a(B.R.bu(0,l,null)),p,o)
s=A.H(p,x.k)
for(n=J.dj(t),n=n.gS(n);n.t();){r=n.gC(n)
J.bo(s,r.a,C.e36(J.cY(q.a(r.b),p,o)))}u=s
w=1
break}catch(i){u=A.H(x.N,x.k)
w=1
break}case 1:return A.j(u,v)}})
return A.k($async$aYK,v)},
apW(d){var w=0,v=A.l(x.H),u,t,s,r,q,p
var $async$apW=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.bj(),$async$apW)
case 2:q=f
p=J.kb(J.hm(d))
B.c.b9(p,new C.dA5())
u=A.H(x.N,x.P)
for(t=A.c3(p,0,A.cx(200,"count",x.S),A.a3(p).c),s=t.$ti,t=new A.bi(t,t.gD(0),s.i("bi<at.E>")),s=s.i("at.E");t.t();){r=t.d
if(r==null)r=s.a(r)
u.m(0,r.a,r.aE())}w=3
return A.b(q.aP("String","boletins_progresso_v1",B.R.bh(u,null)),$async$apW)
case 3:return A.j(null,v)}})
return A.k($async$apW,v)},
Uf(){var w=0,v=A.l(x.l),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Uf=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.aYK(),$async$Uf)
case 3:a4=a7
t=5
g=$.b_().b
g===$&&A.f()
r=g
g=r.gaM().e.a
q=g==null?null:g.r
if(q==null){u=a4
w=1
break}w=8
return A.b(r.a0("boletim_progresso").aD(0,"boletim_id,cena_atual,total_cenas,cenas_concluidas,completo,atualizado_em").a9("user_id",q.a).cc(0,"atualizado_em",!1).bB(200),$async$Uf)
case 8:p=a7
for(g=J.fl(p,x.f),f=J.aj(g.a),g=g.$ti,e=new A.fV(f,g.i("fV<1>")),g=g.c,d=x.N,a0=x.z;e.t();){o=g.a(f.gC(f))
n=C.e36(J.cY(o,d,a0))
if(n.a.length===0)continue
a1=n.a
a2=J.w(a4,n.a)
a2=a2==null?null:a2.aTN(n)
if(a2==null)a2=n
J.bo(a4,a1,a2)}w=9
return A.b(A.CB(),$async$Uf)
case 9:m=a7
for(g=m.b,g=g.gS(g);g.t();){l=g.gC(g)
if(!J.zF(l,"boletim-visto:"))continue
k=J.a4_(l,14)
j=J.w(a4,k)
if(j!=null&&!j.e)J.bo(a4,k,new C.qT(k,j.b,j.c,j.d,!0,j.f))
else if(j==null)J.bo(a4,k,new C.qT(k,0,0,B.asM,!0,null))}w=10
return A.b(C.apW(a4),$async$Uf)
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
return A.k($async$Uf,v)},
a3o(a0){var w=0,v=A.l(x.k),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a3o=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.aYK(),$async$a3o)
case 3:j=a2
i=a0.a
h=J.P(j)
g=h.h(j,i)
f=g==null?null:g.aTN(a0)
e=f==null?a0:f
h.m(j,i,e)
w=4
return A.b(C.apW(j),$async$a3o)
case 4:w=e.e?5:6
break
case 5:w=7
return A.b(A.zq(B.r,A.dU(["boletim-visto:"+i,"boletim:"+i,"boletim-aviso:"+i],x.N),!1),$async$a3o)
case 7:case 6:t=9
i=$.b_().b
i===$&&A.f()
r=i
i=r.gaM().e.a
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
B.c.ex(l)
w=12
return A.b(i.hc(A.a5(["user_id",h,"boletim_id",g,"cena_atual",n,"total_cenas",m,"cenas_concluidas",l,"completo",e.e,"atualizado_em",new A.aK(Date.now(),0,!1).cS().c4()],x.N,x.C),"user_id,boletim_id"),$async$a3o)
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
return A.k($async$a3o,v)},
dET:function dET(d){this.a=d},
qT:function qT(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bwm:function bwm(){},
dA5:function dA5(){},
eM8(d){if(d<=0)return B.bf
return A.cy(0,0,B.l.ac(B.l.U(d,8,60)*1000),0,0)},
eJc(d,e){var w,v=B.f9.ar(0,B.l.U(e,0,1))
switch(B.m.a4(d,4)){case 0:w=D.aAP
break
case 1:w=D.aAU
break
case 2:w=D.aAQ
break
default:w=D.aAL
break}return A.dZa(w,new A.eZ(-w.a,-w.b),v)},
dVo(d){var w
switch(C.x4(d)){case"noticias":w="assets/images/boletins/capa-abertura-noticias.webp"
break
case"concursos":w="assets/images/boletins/capa-abertura-concursos.webp"
break
default:w="assets/images/boletins/capa-abertura-leis.webp"
break}return w},
eLO(d,e){var w,v,u,t=A.en(e+"T12:00:00")
if(t==null)t=new A.aK(Date.now(),0,!1)
w=A.au(x.N)
for(v=13;v>=0;--v){u=t.ep(0-864e8*v)
w.E(0,""+A.cH(u)+"-"+B.b.aN(B.m.n(A.cB(u)),2,"0")+"-"+B.b.aN(B.m.n(A.d9(u)),2,"0"))}w.v(0,new A.S(d,new C.dH8(e),A.N(d).i("S<1>")))
w=A.G(w,w.$ti.c)
B.c.b9(w,new C.dH9())
return w},
eTG(d,e){var w=d==="todos"?B.vw:A.a([d],x.T),v=A.a3(w).i("S<1>")
v=A.G(new A.S(w,new C.dNQ(e),v),v.i("J.E"))
return v},
x4(d){var w
switch(d==null?null:B.b.q(d)){case"noticias":w="noticias"
break
case"concursos":w="concursos"
break
default:w="juridico"
break}return w},
vd(d){var w
switch(C.x4(d)){case"noticias":w=B.xJ
break
case"concursos":w=B.bj
break
default:w=B.dF
break}return w},
dWn(d){var w
switch(C.x4(d)){case"noticias":w="Boletim de Not\xedcias"
break
case"concursos":w="Boletim de Concursos"
break
default:w="Boletim de Leis"
break}return w},
eez(d,e){var w
switch(C.x4(d)){case"noticias":w=e===1?"1 not\xedcia":""+e+" not\xedcias"
break
case"concursos":w=e===1?"1 concurso":""+e+" concursos"
break
default:w=e===1?"1 norma":""+e+" normas"
break}return w},
eSC(d){var w
switch(C.x4(d)){case"noticias":w="PR\xd3XIMA NOT\xcdCIA"
break
case"concursos":w="PR\xd3XIMO CONCURSO"
break
default:w="PR\xd3XIMA LEI"
break}return w},
b_6(d){var w
switch(C.x4(d)){case"noticias":w="21h"
break
case"concursos":w="20h"
break
default:w="9h"
break}return w},
eKr(d,e,f){var w=A.a3(d)
w=A.eQ(new A.eL(new A.S(d,new C.dFA(),w.i("S<1>")),new C.dFB(),w.i("eL<1,c>")))
if(w==null)if(B.b.O(e,"http"))w=e
else w=C.x4(f)==="noticias"?y.h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/capa-juridico.webp"
return w},
jc(d){var w=d==null?null:B.b.q(J.a2(d))
return w==null?"":w},
e8Q(d,e){var w,v=B.b.q(A.a6(d,"#",""))
if(v.length===6){w=A.b7("FF"+v,16)
if(w!=null)return A.d8(w)}return e},
eFH(d){var w,v,u
if(!B.b.O(d,"http"))return null
w=A.jA(d)
v=w==null?null:B.b.cI(w.gkH(w),A.R("^www\\.",!0,!1,!1,!1),"")
u=B.c.gN((v==null?"":v).split("."))
if(u.length===0)return null
return u[0].toUpperCase()+B.b.az(u,1)},
e9k(d){var w=A.en(d+"T12:00:00")
if(w==null)return d
return D.aeN[A.ng(w)-1]+", "+B.b.aN(B.m.n(A.d9(w)),2,"0")+" de "+P.yT[A.cB(w)-1]},
aYt(){var w=new A.aK(Date.now(),0,!1).cS().ep(-108e8)
return""+A.cH(w)+"-"+B.b.aN(B.m.n(A.cB(w)),2,"0")+"-"+B.b.aN(B.m.n(A.d9(w)),2,"0")},
e6v(d,e){var w,v,u,t=C.jc(d.h(0,"thumbnail_url")),s=d.h(0,"id"),r=C.x4(C.jc(d.h(0,"tipo")).length===0?e:C.jc(d.h(0,"tipo"))),q=C.jc(d.h(0,"data_ref")),p=C.jc(d.h(0,"titulo")),o=C.jc(d.h(0,"subtitulo")),n=C.jc(d.h(0,"status")).length===0?"pronto":C.jc(d.h(0,"status")),m=A.c7(d.h(0,"duracao_s"))
m=m==null?null:B.l.a8(m)
if(m==null)m=0
w=t.length===0?"":A.ls(t)
v=C.jc(d.h(0,"youtube_url"))
u=x.g.a(d.h(0,"roteiro_json"))
if(u==null)u=[]
u=J.fl(u,x.f)
u=A.eU(u,new C.bWf(),u.$ti.i("J.E"),x.y)
u=A.G(u,A.N(u).i("J.E"))
return new C.mK(s,q,p,o,n,m,w,u,r,v,!1)},
e6B(d){var w,v,u="autor_nome"
C.jc(d.h(0,"id"))
w=C.jc(d.h(0,u)).length===0?"Usu\xe1rio":C.jc(d.h(0,u))
v=C.jc(d.h(0,"texto"))
C.jc(d.h(0,"created_at"))
return new C.S_(w,v)},
dH8:function dH8(d){this.a=d},
dH9:function dH9(){},
dNQ:function dNQ(d){this.a=d},
dFA:function dFA(){},
dFB:function dFB(){},
nJ:function nJ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
mK:function mK(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bWf:function bWf(){},
bWg:function bWg(){},
S_:function S_(d,e){this.b=d
this.c=e},
yC:function yC(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
am1:function am1(d,e){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.w=!0
_.z=_.y=_.x=!1
_.c=_.a=null},
cQc:function cQc(d){this.a=d},
cQd:function cQd(){},
cQ3:function cQ3(d){this.a=d},
cQ2:function cQ2(d,e){this.a=d
this.b=e},
cQ4:function cQ4(d){this.a=d},
cQ5:function cQ5(d,e){this.a=d
this.b=e},
cQ1:function cQ1(){},
cQ6:function cQ6(){},
cQ7:function cQ7(){},
cQ8:function cQ8(){},
cQ9:function cQ9(d,e){this.a=d
this.b=e},
cQa:function cQa(d,e){this.a=d
this.b=e},
cQb:function cQb(d){this.a=d},
cPZ:function cPZ(){},
cQ_:function cQ_(){},
cQ0:function cQ0(){},
cPE:function cPE(d,e){this.a=d
this.b=e},
cPH:function cPH(d,e,f){this.a=d
this.b=e
this.c=f},
cPI:function cPI(d){this.a=d},
cPG:function cPG(d){this.a=d},
cPJ:function cPJ(d){this.a=d},
cPF:function cPF(d,e){this.a=d
this.b=e},
cPV:function cPV(){},
cPW:function cPW(d){this.a=d},
cPY:function cPY(d,e){this.a=d
this.b=e},
cPX:function cPX(d,e){this.a=d
this.b=e},
cPK:function cPK(){},
cPL:function cPL(){},
cPM:function cPM(){},
cPO:function cPO(d,e){this.a=d
this.b=e},
cPN:function cPN(d){this.a=d},
cPR:function cPR(){},
cPS:function cPS(){},
cPU:function cPU(){},
cPT:function cPT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cPQ:function cPQ(d,e){this.a=d
this.b=e},
cPP:function cPP(d,e){this.a=d
this.b=e},
cQe:function cQe(){},
ajk:function ajk(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ajl:function ajl(d,e,f,g,h,i,j,k){var _=this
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
_.el$=j
_.bQ$=k
_.c=_.a=null},
cul:function cul(d,e){this.a=d
this.b=e},
cuk:function cuk(){},
cuA:function cuA(d){this.a=d},
cuz:function cuz(d){this.a=d},
cun:function cun(d){this.a=d},
cuo:function cuo(d){this.a=d},
cum:function cum(d){this.a=d},
cu8:function cu8(d){this.a=d},
cu7:function cu7(d){this.a=d},
cup:function cup(d,e){this.a=d
this.b=e},
cuc:function cuc(d){this.a=d},
cuj:function cuj(d,e,f){this.a=d
this.b=e
this.c=f},
cu9:function cu9(d,e){this.a=d
this.b=e},
cua:function cua(d,e){this.a=d
this.b=e},
cub:function cub(d,e){this.a=d
this.b=e},
cu6:function cu6(d){this.a=d},
cu5:function cu5(d){this.a=d},
cu4:function cu4(d){this.a=d},
cue:function cue(){},
cuf:function cuf(){},
cug:function cug(d,e){this.a=d
this.b=e},
cui:function cui(){},
cuh:function cuh(){},
cud:function cud(){},
cuq:function cuq(d){this.a=d},
cur:function cur(){},
cus:function cus(){},
cut:function cut(){},
cuu:function cuu(d){this.a=d},
cuv:function cuv(d){this.a=d},
cuw:function cuw(d){this.a=d},
cux:function cux(d,e){this.a=d
this.b=e},
cuy:function cuy(d,e,f){this.a=d
this.b=e
this.c=f},
a0g:function a0g(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Tb:function Tb(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
alf:function alf(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=!1
_.c=_.a=null},
cB3:function cB3(d,e){this.a=d
this.b=e},
cB2:function cB2(){},
cB4:function cB4(d){this.a=d},
cB5:function cB5(d){this.a=d},
cB6:function cB6(d,e){this.a=d
this.b=e},
cB7:function cB7(d){this.a=d},
cB8:function cB8(d){this.a=d},
cBa:function cBa(){},
cB9:function cB9(d){this.a=d},
cBb:function cBb(d){this.a=d},
ap8:function ap8(){},
aXI:function aXI(){}},D,O,P,Q,R,S,G,T,U,V,W,X,H,Y,E,Z,A_,A0,A1,A2,F,A3,A4,I,A5,A6,K,A7,A8,A9,Aa,Ab,Ac,Ad,Ae,L,M,Af,Ag
J=c[1]
A=c[0]
B=c[2]
N=c[568]
C=a.updateHolder(c[87],C)
D=c[938]
O=c[542]
P=c[661]
Q=c[926]
R=c[235]
S=c[414]
G=c[364]
T=c[359]
U=c[349]
V=c[703]
W=c[384]
X=c[556]
H=c[392]
Y=c[830]
E=c[818]
Z=c[280]
A_=c[334]
A0=c[335]
A1=c[509]
A2=c[939]
F=c[930]
A3=c[495]
A4=c[415]
I=c[426]
A5=c[679]
A6=c[488]
K=c[771]
A7=c[738]
A8=c[825]
A9=c[523]
Aa=c[122]
Ab=c[140]
Ac=c[522]
Ad=c[452]
Ae=c[543]
L=c[383]
M=c[244]
Af=c[214]
Ag=c[498]
C.qT.prototype={
aE(){var w,v=this,u=v.d
u=A.G(u,A.N(u).c)
B.c.ex(u)
w=v.f
w=w==null?null:w.cS().c4()
return A.a5(["boletim_id",v.a,"cena_atual",v.b,"total_cenas",v.c,"cenas_concluidas",u,"completo",v.e,"atualizado_em",w],x.N,x.z)},
aTN(d){var w,v,u,t,s,r=this,q=A.cl(r.d,x.S)
q.v(0,d.d)
w=r.c
v=d.c
w=w>v?w:v
u=d.f
if(u==null)u=A.dg(2000,1,1,0,0,0)
t=r.f
s=u.ig(t==null?A.dg(2000,1,1,0,0,0):t)?d:r
u=r.e||d.e||C.dVh(q,w)
return new C.qT(r.a,s.b,w,q,u,s.f)}}
C.nJ.prototype={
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
C.mK.prototype={
aE(){var w=this,v=w.w,u=A.a3(v).i("aa<1,U<c,@>>")
v=A.G(new A.aa(v,new C.bWg(),u),u.i("at.E"))
return A.a5(["id",w.a,"tipo",w.x,"data_ref",w.b,"titulo",w.c,"subtitulo",w.d,"status",w.e,"duracao_s",w.f,"thumbnail_url",w.r,"youtube_url",w.y,"roteiro_json",v],x.N,x.z)},
gaq(){return this.c},
gfn(){return this.f}}
C.S_.prototype={}
C.yC.prototype={
K(){return new C.am1(A.a([],x.K),A.H(x.N,x.k))}}
C.am1.prototype={
ghu(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=w==null?"todos":C.x4(w)}return v},
gazv(){var w=this.e
return w===$?this.e=C.aYt():w},
gbOF(){switch(this.ghu()){case"noticias":var w="As manchetes que importam, todo dia"
break
case"concursos":w="Editais e vagas que importam, todo dia"
break
case"juridico":w="Seu v\xeddeo di\xe1rio de direito"
break
default:w="Leis, concursos e not\xedcias do dia"
break}return w},
gaEf(){var w=J.bG(this.f,new C.cQc(this))
w=A.G(w,w.$ti.i("J.E"))
B.c.b9(w,new C.cQd())
return w},
a2(){this.a7()
$.aJ.dn$.push(this)
this.lx()},
p(){$.aJ.jR(this)
this.a5()},
od(d){if(d===B.fp)this.lx()},
lx(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$lx=A.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:C.Uf().b3(new C.cQ3(r),x.H)
if(r.c!=null)r.l(new C.cQ4(r))
q="boletins_snapshot_v2_todos"
t=4
w=7
return A.b(A.bj(),$async$lx)
case 7:p=a5
o=A.bg(J.w(p.a,q))
if(o!=null&&o.length!==0&&r.c!=null){r.l(new C.cQ5(r,o))
r.auz()}t=2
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
return A.b(e.a0("boletins_juridicos").aD(0,"id,tipo,data_ref,titulo,subtitulo,status,duracao_s,roteiro_json,youtube_url,thumbnail_url,created_at").iB("status",["pronto","sem_leis"]).cc(0,"data_ref",!1).bB(90).aF(0,B.bf),$async$lx)
case 12:l=a5
e=J.fl(l,x.f)
e=A.eU(e,new C.cQ6(),e.$ti.i("J.E"),x.I)
d=A.N(e).i("S<J.E>")
a0=A.G(new A.S(e,new C.cQ7(),d),d.i("J.E"))
k=a0
w=13
return A.b(A.bj(),$async$lx)
case 13:j=a5
w=J.aq(k)!==0?14:16
break
case 14:e=k
d=A.a3(e).i("aa<1,U<c,@>>")
e=A.G(new A.aa(e,new C.cQ8(),d),d.i("at.E"))
w=17
return A.b(j.aP("String",q,B.R.bh(e,null)),$async$lx)
case 17:w=15
break
case 16:w=18
return A.b(J.l5(j,q),$async$lx)
case 18:case 15:if(r.c!=null){r.l(new C.cQ9(r,k))
r.auz()}t=2
w=11
break
case 9:t=8
a3=s.pop()
i=A.a0(a3)
h=A.ak(a3)
a1=J.a2(i)
w=B.b.k(a1,"PGRST205")||B.b.k(a1,"Could not find the table")||B.b.k(a1,"42P01")?19:20
break
case 19:w=21
return A.b(r.ZP("noticias"),$async$lx)
case 21:g=a5
if(r.c!=null)r.l(new C.cQa(r,g))
w=1
break
case 20:if(r.c!=null)r.l(new C.cQb(r))
w=11
break
case 8:w=2
break
case 11:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$lx,v)},
ZP(d){return this.bhB(d)},
bhB(a4){var w=0,v=A.l(x.X),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$ZP=A.h(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a2=C.aYt()
if(a4==="concursos"){u=D.Q3
w=1
break}if(a4==="juridico"){u=A.a([new C.mK("sem-leis-"+A.n(a2),a2,"Boletim de Leis, "+C.e9k(a2),"Aguardando carga oficial de leis (resenha_diaria) na base","sem_leis",0,"",D.ctY,"juridico","",!0)],x.K)
w=1
break}t=4
j=$.b_().b
j===$&&A.f()
w=7
return A.b(j.a0("noticias_juridicas").aD(0,"id,titulo,resumo,link,imagem_url,fonte,data_publicacao").r1("titulo","is",null).cc(0,"data_publicacao",!1).bB(10).aF(0,B.bf),$async$ZP)
case 7:r=a6
j=J.fl(r,x.f)
j=A.eU(j,new C.cPZ(),j.$ti.i("J.E"),x.P)
i=A.N(j).i("S<J.E>")
h=A.G(new A.S(j,new C.cQ_(),i),i.i("J.E"))
q=h
if(J.aq(q)===0){u=D.Q3
w=1
break}p=A.a([new C.nJ("intro","noticia","Boletim","Boletim de Not\xedcias","Boa noite. As "+J.aq(q)+" manchetes jur\xeddicas mais recentes da base para voc\xea conferir agora. Modo pr\xe9via sem narra\xe7\xe3o, com trilha de jornal.","",y.h,"#DC2626",8,"","","")],x.s)
for(j=q,i=j.length,g=0;g<j.length;j.length===i||(0,A.I)(j),++g){o=j[g]
f=J.w(o,"titulo")
f=f==null?null:B.b.q(J.a2(f))
if(f==null)f=""
e=J.w(o,"resumo")
e=e==null?null:B.b.q(J.a2(e))
if((e==null?"":e).length===0){e=J.w(o,"titulo")
e=e==null?null:B.b.q(J.a2(e))
if(e==null)e=""}else{e=J.w(o,"resumo")
e=e==null?null:B.b.q(J.a2(e))
if(e==null)e=""}d=J.w(o,"imagem_url")
d=d==null?null:B.b.q(J.a2(d))
if(B.b.O(d==null?"":d,"http")){d=J.w(o,"imagem_url")
d=d==null?null:B.b.q(J.a2(d))
if(d==null)d=""}else d=y.h
a0=J.w(o,"link")
a0=a0==null?null:B.b.q(J.a2(a0))
if(a0==null)a0=""
J.be(p,new C.nJ("norma","noticia","Not\xedcia",f,e,"",d,"#DC2626",10,a0,"",""))}J.be(p,D.aGj)
n=p
m=B.l.ac(J.kH(n,0,new C.cQ0()))
p=A.a([new C.mK("preview-noticias-"+A.n(a2),a2,"Boletim de Not\xedcias, pr\xe9via do dia",""+J.aq(q)+" manchetes reais, texto e trilha de jornal, sem narra\xe7\xe3o","pronto",m,"",n,"noticias","",!0)],x.K)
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
u=D.Q3
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$ZP,v)},
auz(){var w,v,u=this,t=u.a.d
if(t==null||t.length===0||u.z)return
for(w=J.aj(u.f);w.t();){v=w.gC(w)
if(A.n(v.a)===t&&v.e!=="sem_leis"){u.z=!0
$.aJ.p1$.push(new C.cPE(u,v))
return}}},
awG(d,e,f){var w,v,u,t=this
if(d.e==="sem_leis")return
w=t.c
w.toString
v=A.ab(w,B.aw,x.w).w.ax
w=t.c
w.toString
w=A.ad(w,!1)
u=f&&!v?Ag.lh:B.cM
w.ai(A.bsa(null,!0,!0,new C.cPH(t,d,e),B.hL,null,u,new C.cPI(v),x.H)).b3(new C.cPJ(t),x.a)},
beA(d){return this.awG(d,null,!1)},
bfq(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="noticias",g="PlayfairDisplay",f=A.zk(a0),e=a1?0:A.ab(a0,B.bv,x.w).w.r.b,d=C.dVo(j.ghu()==="todos"?h:j.ghu())
switch(j.ghu()==="todos"?h:j.ghu()){case"noticias":w=Z.j9
break
case"concursos":w=Ad.qt
break
default:w=B.bb
break}v=A.aI(C.vd(j.ghu()==="todos"?h:j.ghu()),B.C,0.72)
v.toString
u=C.vd(j.ghu()==="todos"?h:j.ghu())
t=A.aI(C.vd(j.ghu()==="todos"?h:j.ghu()),B.C,0.52)
t.toString
s=x.W
v=A.a([u,t,v],s)
t=A.cZ(0,new A.pY(A.dQ(d,B.aB,i,i,i,i,new C.cPV(),!1,B.aY,B.aV,!0,i,D.f5r,i,i,i),B.aB,!0,i),i,0,0,0)
u=A.cZ(0,new A.co(new A.u(i,i,i,i,i,new A.aY(B.a8,B.aB,B.Q,A.a([B.C.j(0.62),B.C.j(0.25),B.J],s),B.dy,i),B.k),B.aG,i,i),i,0,0,0)
r=C.vd(j.ghu()==="todos"?h:j.ghu()).j(0.18)
q=C.vd(j.ghu()==="todos"?h:j.ghu()).j(0.4)
p=A.aI(C.vd(j.ghu()==="todos"?h:j.ghu()),B.C,0.88)
p.toString
s=A.bd(0,new A.co(new A.u(i,i,i,i,i,new A.aY(B.aT,B.b4,B.Q,A.a([B.J,r,q,p],s),B.yP,i),B.k),B.aG,i,D.fdi),f*0.52,i,0,0,i,i)
p=A.cZ(0,A.Nb(90,!0,w,i,!0,!0),i,0,0,0)
r=A.bd(0,new A.B_(C.vd(j.ghu()==="todos"?h:j.ghu()),w,!0,D.fcl),i,i,0,0,i,i)
q=a1?460:230
o=A.d("Boletins",i,1,i,i,i,A.ae(i,i,B.f,i,i,i,i,i,g,i,i,a1?32:28,i,i,B.q,i,1.02,!0,i,i,i,i,i,i,i,i),i,i,i)
switch(j.ghu()){case"noticias":n="de Not\xedcias"
break
case"concursos":n="de Concursos"
break
case"juridico":n="de Leis"
break
default:n="do dia"
break}m=x.p
n=A.a([o,A.d(n,i,1,i,i,i,A.ae(i,i,w,i,i,i,i,i,g,i,i,a1?34:30,B.bx,i,B.q,i,1.02,!0,i,i,i,i,i,i,i,i),i,i,i),B.ah,A.d(j.gbOF(),i,2,i,i,i,A.ae(i,i,B.f.j(0.92),i,i,i,i,i,g,i,i,13.5,B.bx,i,i,i,i,!0,i,i,i,i,i,i,i,i),i,i,i)],m)
if(j.ghu()!=="todos"){o=B.C.j(0.35)
l=A.p(999)
k=A.ah(w.j(0.65),1)
B.c.v(n,A.a([B.M,A.r(i,A.M(A.a([A.al(B.kB,w,i,i,i,13),A0.iR,new A.bU(1,B.am,A.d("Todo dia \xe0s "+C.b_6(j.ghu())+", hor\xe1rio de Bras\xedlia",i,1,B.y,i,i,B.pJ,i,i,i),i)],m),B.j,i,B.d,B.E,0,i,i),B.h,i,i,new A.u(o,i,k,l,i,i,B.k),i,i,D.feo,i,A_.ks,i,i,i)],m))}return A.dD(B.eS,A.r(i,new A.aN(B.V,i,B.c0,B.v,A.a([t,u,s,p,r,new A.B(new A.O(a2,e+16,a2,24),A.x(A.a([new A.dL(new C.cPW(a0),"Voltar",i),B.bF,new A.b4(new A.az(0,q,0,1/0),A.x(n,B.n,i,B.d,B.e,0,B.i),i)],m),B.n,i,B.d,B.e,0,B.i),i)],m),i),B.h,i,i,new A.u(i,i,i,i,i,new A.aY(B.a8,B.aB,B.Q,v,B.z1,i),B.k),i,f,i,i,i,i,i,i),B.a1,i)},
bfu(){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=A.p(999),j=A.ah(B.f.j(0.1),1),i=x.p,h=A.a([],i)
for(w=x.O,v=0;v<4;++v){u=D.cEk[v]
t=u.a
s=m.d
if(s===$){r=m.a.c
s=m.d=r==null?"todos":C.x4(r)}if(s===t)r=t==="todos"?D.aVv:C.vd(t)
else r=B.J
q=new A.ap(999,999)
s=m.d
if(s===$){p=m.a.c
s=p==null?"todos":C.x4(p)
m.d=s
o=s}else o=s
p=s===t?B.f:B.a2
p=A.al(u.c,p,l,l,l,16)
n=o===t?B.f:B.a2
h.push(new A.aO(1,B.P,A.cL(l,A.iF(l,new A.aU(B.F,B.al,B.e,B.j,l,B.i,l,0,A.a([p,B.aL,new A.bU(1,B.am,A.d(u.b,l,1,B.y,l,l,new A.t(!0,n,l,l,l,l,13.5,B.q,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l),l)],i),l),l,B.aF,new A.u(r,l,l,new A.ay(q,q,q,q),l,l,B.k),B.hm,l,l,l,l,A2.a_j,l,l),B.H,!1,new A.z("boletins-toggle-"+t,w),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.cPY(m,u),l,l,l,l,l,l,l,l,l,l,!1,B.aJ),l))}return A.r(l,A.M(h,B.j,l,B.d,B.e,0,l,l),B.h,l,l,new A.u(B.x,l,j,k,l,l,B.k),l,l,l,l,B.fc,l,l,l)},
bf2(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="boletim-tag-horario-"
if(a1.e==="sem_leis"){w=B.x.j(0.65)
v=A.p(18)
u=A.ah(B.f.j(0.12),1)
t=A.r(d,D.buT,B.h,d,d,new A.u(B.f.j(0.06),d,d,A.p(12),d,d,B.k),d,72,d,d,d,d,d,72)
s=x.p
r=A.a([],s)
q=a1.b
if(q.length!==0)r.push(A.d(C.e9k(q).toUpperCase(),d,d,d,d,d,D.e_u,d,d,d))
r.push(B.aa)
q=A.n(a1.a)
p=a1.x
o=C.vd(p).j(0.22)
n=A.p(999)
r.push(A.r(d,A.d("Leis \xe0s "+C.b_6(p),d,d,d,d,d,F.IN,d,d,d),B.h,d,d,new A.u(o,d,d,n,d,d,B.k),d,d,new A.z(a0+q,x.O),d,E.yf,d,d,d))
r.push(B.aa)
r.push(A.d(a1.c,d,2,B.y,d,d,D.dW_,d,d,d))
q=a1.d
if(q.length!==0)B.c.v(r,A.a([B.aa,A.d(q,d,2,B.y,d,d,D.e_C,d,d,d)],s))
return A.r(d,A.M(A.a([t,B.cf,A.Z(A.x(r,B.n,d,B.d,B.e,0,B.i),1)],s),B.j,d,B.d,B.e,0,d,d),B.h,d,d,new A.u(w,d,u,v,d,d,B.k),d,d,d,B.ce,B.bd,d,d,d)}w=a1.x
m=C.vd(w)
v=a1.a
l=J.w(this.r,A.n(v))
u=l==null
t=u?d:l.e
k=t===!0
j=!1
if(!k)if(!u){if(l.b>0){u=l.d
u=u.gbz(u)}else u=j
j=u}u=a1.w
t=A.a3(u)
s=t.i("S<1>")
i=new A.S(u,new C.cPK(),s).gD(0)
h=C.eKr(u,a1.r,w)
t=A.eQ(new A.eL(new A.S(u,new C.cPL(),s),new C.cPM(),t.i("eL<1,c>")))
g=C.e8Q(t==null?"":t,m)
t=A.p(18)
s=A.ah(B.f.j(0.08),1)
r=x.p
q=A.dD(A.p(12),new A.ac(84,72,new A.aN(B.V,d,B.c0,B.v,A.a([A.hE(h,B.w,276,new C.cPN(a1),B.aV,!1,d,d,d,d,d,B.cj,d),new A.co(new A.u(d,d,d,d,d,new A.aY(B.aO,B.b2,B.Q,A.a([g.j(0.35),B.J],x.W),d,d),B.k),B.aG,d,d)],r),d),d),B.a1,d)
p=A.d(C.dWn(w).toUpperCase(),d,d,d,d,d,A.ae(d,d,m,d,d,d,d,d,d,d,d,10.5,d,d,B.Y,d,d,!0,d,1,d,d,d,d,d,d),d,d,d)
o=A.n(v)
n=x.O
f=m.j(0.22)
e=A.p(999)
o=A.a([p,A.r(d,A.d("\xe0s "+C.b_6(w),d,d,d,d,d,F.IN,d,d,d),B.h,d,d,new A.u(f,d,d,e,d,d,B.k),d,d,new A.z(a0+o,n),d,E.yf,d,d,d)],r)
if(k){v=A.n(v)
o.push(A.r(d,D.dHI,B.h,d,d,new A.u(B.m0,d,d,A.p(999),d,d,B.k),d,d,new A.z("boletim-selo-visto-"+v,n),d,E.yf,d,d,d))}else if(j){v=A.n(v)
p=m.j(0.22)
f=A.p(999)
o.push(A.r(d,A.d("Continuar da cena "+(l.b+1),d,d,d,d,d,F.IN,d,d,d),B.h,d,d,new A.u(p,d,d,f,d,d,B.k),d,d,new A.z("boletim-selo-retomar-"+v,n),d,E.yf,d,d,d))}v=A.a([A.cs(B.az,o,B.fm,d,4,6),B.aD,A.d(a1.c,d,2,B.y,d,d,A6.Iq,d,d,d)],r)
p=a1.d
if(p.length!==0)B.c.v(v,A.a([B.cB,A.d(p,d,2,B.y,d,d,K.TD,d,d,d)],r))
v.push(B.ah)
v.push(A.M(A.a([D.bw3,B.bB,new A.bU(1,B.am,A.d(""+B.l.fA(a1.f/60)+" min \xb7 "+u.length+" cenas \xb7 "+C.eez(w,i),d,1,B.y,d,d,A7.mN,d,d,d),d)],r),B.j,d,B.d,B.e,0,d,d))
return A.cL(d,A.r(d,A.M(A.a([q,B.cf,A.Z(A.x(v,B.n,d,B.d,B.e,0,B.i),1),B.O,A.r(d,B.a3O,B.h,d,d,new A.u(m,d,d,d,d,d,B.ae),d,44,d,d,d,d,d,44)],r),B.j,d,B.d,B.e,0,d,d),B.h,d,d,new A.u(B.x,d,s,t,d,d,B.k),d,d,d,B.ce,B.bd,d,d,d),B.H,!1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new C.cPO(this,a1),d,d,d,d,d,d,d,d,d,d,!1,B.aJ)},
bf9(){var w=null,v=C.aYt(),u=J.bG(this.f,new C.cPR()),t=u.$ti.i("eL<1,c>"),s=A.cl(new A.eL(u,new C.cPS(),t),t.i("J.E")),r=C.eLO(s,v)
return new A.ac(w,76,M.fU(!0,w,w,new C.cPT(this,r,v,s),r.length,w,w,w,w,B.F,new C.cPU(),!1),D.f8K)},
A(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=", hor\xe1rio de Bras\xedlia.",e=A.ab(a4,B.T,x.w).w.a.a>=1024,d=e?56:24,a0=h.gbeE(),a1=h.bfq(a4,e,d),a2=x.p,a3=A.a([h.bf9(),B.a6,h.bfu(),B.bJ],a2)
if(h.y){w=B.ai.j(0.12)
v=A.p(14)
u=A.ah(B.ai.j(0.35),1)
a3.push(A.r(g,A.M(A.a([D.bvq,B.ad,A.Z(A.d("Modo pr\xe9via com as manchetes reais de noticias_juridicas. Aplique docs/sql/boletins_juridicos_schema.sql na base para publicar com narra\xe7\xe3o.",g,g,g,g,g,D.e77,g,g,g),1)],a2),B.j,g,B.d,B.e,0,g,g),B.h,g,g,new A.u(w,g,u,v,g,g,B.k),g,g,g,B.fK,Ac.m8,g,g,g))}if(h.w&&J.bE(h.f))for(t=0;t<3;++t){w=new A.ap(18,18)
a3.push(A.r(g,g,B.h,g,g,new A.u(B.f.j(0.06),g,g,new A.ay(w,w,w,w),g,g,B.k),g,104,g,B.ce,g,g,g,g))}else if(h.x&&J.bE(h.f))a3.push(Ab.e0r(a0))
else{w=A.a([],a2)
for(v=h.gaEf(),u=v.length,s=0;s<v.length;v.length===u||(0,A.I)(v),++s)w.push(h.bf2(v[s]))
for(v=h.gaEf(),v=new A.aa(v,new C.cQe(),A.a3(v).i("aa<1,c>")).dd(0),v=C.eTG(h.ghu(),v),u=v.length,r=x.O,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){q=v[s]
p=C.vd(q)
o=h.e
if(o===$)o=h.e=C.aYt()
n=C.aYt()
m=B.x.j(0.6)
l=new A.ap(18,18)
k=new A.as(p.j(0.45),1,B.D,-1)
j=A.al(B.kB,p,g,g,g,26)
i=A.d(C.dWn(q),g,g,g,g,g,A9.Aq,g,g,g)
w.push(A.r(g,new A.aU(B.F,B.d,B.e,B.j,g,B.i,g,0,A.a([j,B.U,new A.aO(1,B.P,A.x(A.a([i,A.d(o===n?"Ainda n\xe3o saiu hoje. Ele chega todo dia \xe0s "+C.b_6(q)+f:"Sem boletim neste dia. Ele sai todo dia \xe0s "+C.b_6(q)+f,g,g,g,g,g,K.TD,g,g,g)],a2),B.n,g,B.d,B.e,0,B.i),g)],a2),g),B.h,g,g,new A.u(m,g,new A.bq(k,k,k,k),new A.ay(l,l,l,l),g,g,B.k),g,g,new A.z("boletins-faltando-"+q,r),B.ce,B.bd,g,g,g))}B.c.v(a3,w)}return A.r(g,Aa.e3j(A.bn(!0,g,A.a([a1,new A.B(new A.O(d,20,d,0),A.x(a3,B.n,g,B.d,B.e,0,B.i),g)],a2),g,g,B.ul,g,g,B.B,!1),a0),B.h,B.L,g,g,g,g,g,g,g,g,g,g)}}
C.ajk.prototype={
K(){var w=x.S
return new C.ajl(A.pe(),A.pe(),A.pe(),A.au(w),A.H(w,x.i),A.H(w,w),null,null)}}
C.ajl.prototype={
gHZ(){var w,v=this,u=v.r
if(u===$){w=A.cu(null,B.bf,null,1,null,v)
v.r!==$&&A.ba()
v.r=w
u=w}return u},
ga4b(){var w,v=this,u=v.w
if(u===$){w=A.cu(null,L.iE,null,1,null,v)
v.w!==$&&A.ba()
v.w=w
u=w}return u},
gOn(){var w=this.a.c.w
return w.length===0?null:w[this.as]},
aKk(d){var w,v,u=this
if(d!=null)u.x=d
if(!u.x||u.z||!u.y||!u.ax)u.gHZ().aX(0)
else{w=u.gHZ()
v=w.r
if(!(v!=null&&v.a!=null)){v=w.x
v===$&&A.f()
v=v<1}else v=!1
if(v)w.ci(0)}},
S7(){return this.aKk(null)},
agN(d,e){return A.dm(this.gHZ(),new C.cul(this,e),d,null)},
agM(d){return this.agN(d,1)},
bnY(d){if(this.z)return d
return A.kE(new C.cuk(),d,B.aC,B.no,new A.z("boletim-entrada-cena-"+this.as,x.O),new A.aZ(0,1,x.t),x.Z)},
b6(){var w,v=this
v.bL()
w=v.c
w.toString
v.y=A.m8(w).a
w=v.c
w.toString
v.z=A.ab(w,B.aw,x.w).w.ax
v.S7()},
aiM(d){var w,v,u,t=this
if(d)t.at.E(0,t.as)
w=t.a.c.w.length
v=t.at
u=C.dVh(v,w)
C.a3o(new C.qT(A.n(t.a.c.a),t.as,w,A.cl(v,x.S),u,new A.aK(Date.now(),0,!1)))},
bJl(){return this.aiM(!1)},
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
t.CW=new A.dX(w,w.$ti.i("dX<1>")).cP(new C.cuA(t))
t.yl()
t.Oj()
t.va(!1)},
p(){var w,v,u=this,t=u.db
if(t!=null)t.T(0)
t=u.dx
if(t!=null)t.T(0)
t=u.CW
if(t!=null)t.T(0)
u.gHZ().p()
u.ga4b().p()
t=u.d
t.aX(0)
w=u.e
w.aX(0)
v=u.f
v.aX(0)
t.p()
w.p()
v.p()
u.b61()},
yl(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$yl=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
n=s.e
w=6
return A.b(n.MD("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/news-bg.mp3"),$async$yl)
case 6:w=7
return A.b(n.jW(B.Gt),$async$yl)
case 7:s.ay=!0
w=8
return A.b(s.qv(),$async$yl)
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
return A.b(n.asm(A.dZq("assets/audio/swoosh.mp3",null,null)),$async$yl)
case 13:w=14
return A.b(n.hf(0.6),$async$yl)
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
return A.k($async$yl,v)},
qv(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$qv=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ay){w=1
break}n=r.gOn()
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
Jj(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Jj=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ch){w=1
break}t=4
o=r.f
w=7
return A.b(o.fS(0,B.Z),$async$Jj)
case 7:w=8
return A.b(o.hf(0.6),$async$Jj)
case 8:w=9
return A.b(o.e5(0),$async$Jj)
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
return A.k($async$Jj,v)},
va(d){return this.bxN(d)},
bxN(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$va=A.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=r.db
if(h!=null)h.T(0)
q=r.gOn()
if(q==null){w=1
break}p=++r.cx
k=r.gOn()
h=r.gHZ()
j=k==null?null:k.x
h.e=C.eM8(j==null?0:j)
h.aX(0)
h.sB(0,r.z?1:0)
r.S7()
if(d&&r.as>0&&q.a!=="intro"){r.Jj()
h=r.dx
if(h!=null)h.T(0)
if(r.c!=null)r.l(new C.cun(r))
r.ga4b().lg(0,0)
r.dx=A.cA(L.iE,new C.cuo(r))}r.qv()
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
case 8:r.acV(q)
w=1
break
case 4:t=11
h=r.d
w=14
return A.b(h.aX(0),$async$va)
case 14:if(!J.A(p,r.cx)){w=1
break}w=15
return A.b(h.MD(q.f),$async$va)
case 15:if(!J.A(p,r.cx)){w=1
break}w=16
return A.b(h.fS(0,B.Z),$async$va)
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
if(h!=null){h.a_(x.q).f.aJ(D.dQq)
r.acV(q)}w=13
break
case 10:w=2
break
case 13:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$va,v)},
acV(d){var w=this,v=w.db
if(v!=null)v.T(0)
if(!w.ax)return
v=d.x
w.db=A.cA(A.cy(0,0,0,0,v<3?8:B.l.ac(v)),new C.cu8(w))},
Zo(d){var w=this
if(d<0||d>=w.a.c.w.length)return
w.l(new C.cup(w,d))
w.bJl()
w.va(!0)},
Bt(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$Bt=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.gOn()
r.l(new C.cuc(r))
r.S7()
w=!r.ax?3:4
break
case 3:m=r.db
if(m!=null)m.T(0)
t=6
w=9
return A.b(r.d.dg(0),$async$Bt)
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
return A.b(r.qv(),$async$Bt)
case 10:w=1
break
case 4:w=11
return A.b(r.qv(),$async$Bt)
case 11:if(k==null){w=1
break}w=k.f.length===0?12:14
break
case 12:r.acV(k)
w=13
break
case 14:t=16
w=19
return A.b(r.d.e5(0),$async$Bt)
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
return A.k($async$Bt,v)},
Oj(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$Oj=A.h(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:b0=r.a.c
if(b0.z){w=1
break}b0=b0.a
q=A.n(b0==null?"":b0)
if(J.aq(q)===0){w=1
break}t=4
b0=$.b_()
a0=b0.b
a0===$&&A.f()
a1=a0.gaM().e.a
p=a1==null?null:a1.r
a1=p
r.dy=a1==null?null:a1.a
w=7
return A.b(a0.a0("boletim_likes").aD(0,"scene_index,user_id").a9("boletim_id",q),$async$Oj)
case 7:o=b3
w=8
return A.b(b0.b.a0("boletim_comentarios").aD(0,"scene_index").a9("boletim_id",q),$async$Oj)
case 8:n=b3
b0=x.S
m=A.H(b0,x.i)
for(a0=x.f,a1=J.fl(o,a0),a2=J.aj(a1.a),a1=a1.$ti,a3=new A.fV(a2,a1.i("fV<1>")),a1=a1.c;a3.t();){l=a1.a(a2.gC(a2))
a4=A.c7(J.w(l,"scene_index"))
a5=a4==null?null:B.l.a8(a4)
k=a5==null?0:a5
a6=J.w(m,k)
j=a6==null?D.RW:a6
if(r.dy!=null){a4=J.w(l,"user_id")
a4=a4==null?null:B.b.q(J.a2(a4))
if(a4==null)a4=""
a7=a4===r.dy}else a7=!1
i=a7
a4=j.a
a8=j.b||i
J.bo(m,k,new A.T_(a4+1,a8))}h=A.H(b0,b0)
for(b0=J.fl(n,a0),a0=J.aj(b0.a),b0=b0.$ti,a1=new A.fV(a0,b0.i("fV<1>")),b0=b0.c;a1.t();){g=b0.a(a0.gC(a0))
a2=A.c7(J.w(g,"scene_index"))
k=a2==null?null:B.l.a8(a2)
f=k==null?0:k
a2=J.w(h,f)
if(a2==null)a2=0
J.bo(h,f,a2+1)}if(r.c!=null)r.l(new C.cuj(r,m,h))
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
return A.k($async$Oj,v)},
Nv(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Nv=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.fr.h(0,r.as)
j=k==null?D.RW:k
i=r.a.c
if(i.z){r.l(new C.cu9(r,j))
w=1
break}if(r.dy==null){r.c.a_(x.q).f.aJ(D.dPN)
w=1
break}i=i.a
q=A.n(i==null?"":i)
r.l(new C.cua(r,j))
t=4
w=j.b?7:9
break
case 7:i=$.b_().b
i===$&&A.f()
i=i.a0("boletim_likes").hj(0).a9("boletim_id",q).a9("scene_index",r.as)
n=r.dy
n.toString
w=10
return A.b(i.a9("user_id",n),$async$Nv)
case 10:w=8
break
case 9:i=$.b_().b
i===$&&A.f()
i=i.a0("boletim_likes")
n=r.as
m=r.dy
m.toString
w=11
return A.b(i.ev(0,A.a5(["boletim_id",q,"scene_index",n,"user_id",m],x.N,x.C)),$async$Nv)
case 11:case 8:t=2
w=6
break
case 4:t=3
h=s.pop()
p=A.a0(h)
o=A.ak(h)
if(r.c!=null){r.l(new C.cub(r,j))
r.c.a_(x.q).f.aJ(D.dQ9)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Nv,v)},
Na(d){return this.b9b(d)},
b9b(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Na=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(!B.b.O(d,"http")){r.c.a_(x.q).f.aJ(D.dQj)
w=1
break}q=A.jA(d)
if(q==null){w=1
break}t=4
w=7
return A.b(A.iW(q,B.r9,null),$async$Na)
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
return A.k($async$Na,v)},
beC(){var w,v=this,u=null
if(v.a.c.z){v.c.a_(x.q).f.aJ(D.dQc)
return}w=v.c
w.toString
A.dl(B.x,u,new C.cu6(v),u,w,!0,!0,!0,U.dI,u,u,!1,!1,x.H)},
bf4(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=a0.r
d=B.b.O(d,"http")?d:y.e
w=C.eFH(a0.y)
v=C.x4(f.a.c.x)
u=C.vd(v)
t=f.a.c.w
s=new A.S(t,new C.cue(),A.a3(t).i("S<1>")).gD(0)
r=B.c.cg(f.a.c.w,0,new C.cuf())
q=B.l.ah(r,60)
p=B.l.ac(B.l.a4(r,60))
o=q>0?""+q+"m "+B.b.aN(B.m.n(p),2,"0")+"s":""+p+"s"
t=a0.a
if(t==="intro"&&f.as===0){t=A.p(999)
t=A.r(e,A.d(C.dWn(v).toUpperCase(),e,e,e,e,e,A.ae(e,e,B.f,e,e,e,e,e,e,e,e,11,e,e,B.Y,e,e,!0,e,3,e,e,e,e,e,e),e,e,e),B.h,e,e,new A.u(u,e,e,t,e,e,B.k),e,e,e,e,V.y4,e,e,e)
n=A.en(f.a.c.b+"T12:00:00")
if(n==null)n=new A.aK(Date.now(),0,!1)
m=B.b.aN(B.m.n(A.d9(n)),2,"0")
l=B.jm[A.cB(n)-1]
m=A.d(m+" de "+l+" de "+A.cH(n),e,e,e,e,e,A.ae(e,e,B.f,e,e,e,e,e,e,e,e,a2?44:30,e,e,B.q,e,1.05,!0,e,e,e,e,e,e,e,e),B.I,e,e)
l=a2?17:15
l=A.d(a0.e,e,e,e,e,e,A.ae(e,e,B.f.j(0.86),e,e,e,e,e,e,e,e,l,e,e,B.q,e,1.45,!0,e,e,e,e,e,e,e,e),B.I,e,e)
k=u.j(0.85)
j=A.p(999)
i=x.p
return A.aR(A.dJ(A.x(A.a([B.aI,t,B.a6,m,B.z,new A.b4(D.aHt,l,e),B.aI,A.r(e,A.M(A.a([D.bs3,B.aL,A.d(o+" \xb7 "+C.eez(v,s),e,e,e,e,e,B.hU,e,e,e)],i),B.j,e,B.d,B.E,0,e,e),B.h,e,e,new A.u(k,e,e,j,e,e,B.k),e,e,e,e,B.ll,e,e,e)],i),B.j,e,B.d,B.E,0,B.i),e,B.H,e,D.b5G,e,e,!1,B.B),e,e,e)}m=x.p
l=A.a([],m)
if(t==="norma"){t=A.a([],m)
k=a0.c
if(k.length!==0){j=A.p(999)
t.push(A.r(e,A.d(k.toUpperCase(),e,e,e,e,e,D.dW2,e,e,e),B.h,e,e,new A.u(a1,e,e,j,e,e,B.k),e,e,e,e,B.fL,e,e,e))}if(w!=null){k=B.f.j(0.16)
j=A.p(999)
B.c.v(t,A.a([B.O,A.cL(e,A.r(e,A.d("via "+w,e,e,e,e,e,D.e_p,e,e,e),B.h,e,e,new A.u(k,e,e,j,e,e,B.k),e,e,e,e,B.fL,e,e,e),B.H,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cug(f,a0),e,e,e,e,e,e,e,e,e,e,!1,B.aJ)],m))}B.c.v(l,A.a([A.M(t,B.j,e,B.d,B.e,0,e,e),B.a6],m))}l.push(A.d(a0.d,e,e,e,e,e,A.ae(e,e,B.f,e,e,e,e,e,e,e,e,a2?38:25,e,e,B.q,e,1.15,!0,e,e,e,e,e,e,e,e),e,e,e))
l.push(B.X)
t=a2?17:14.5
l.push(A.d(a0.e,e,e,e,e,e,A.ae(e,e,B.f.j(0.88),e,e,e,e,e,e,e,e,t,e,e,B.q,e,1.5,!0,e,e,e,e,e,e,e,e),e,e,e))
h=A.x(l,B.n,e,B.d,B.E,0,B.i)
l=f.c
l.toString
l=A.ab(l,B.T,x.w).w
t=a2?0.44:0.38
k=f.z?B.Z:B.no
j=f.as
k=A.a([A.Bt(f.gaKj(),new A.hn(A.Zh(f.agM(A.hE(d,B.w,960,new C.cuh(),B.aV,!0,e,e,e,e,e,B.cj,e)),new A.z("boletim-cena-imagem-"+j+"-"+d,x.O)),k,e,B.aC,B.hJ,A.zl(),new C.cui(),e)),new A.co(new A.u(e,e,e,e,e,new A.aY(B.b4,B.aT,B.Q,A.a([B.C.j(0.42),B.J],x.W),e,e),B.k),B.aG,e,e)],m)
j=a2?48:20
i=a2?48:68
g=a2?A.aR(new A.b4(B.j3,new A.bW(B.a8,e,e,h,e),e),e,e,e):h
return A.x(A.a([new A.ac(1/0,l.a.b*t,new A.aN(B.V,e,B.c0,B.v,k,e),D.f4P),A.Z(A.dJ(g,e,B.H,e,new A.O(j,18,i,24),e,e,!1,B.B),1)],m),B.av,e,B.d,B.e,0,B.i)},
A(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gOn(),f=g==null,e=f?h:g.w,d=C.e8Q(e==null?"#3B82F6":e,B.d8)
e=A.ab(a0,B.T,x.w).w
w=f?h:g.a
v=C.x4(i.a.c.x)
u=C.vd(v)
t=(f?h:g.a)==="intro"&&i.as===0
s=!f
r=s&&B.b.O(g.r,"http")?g.r:y.e
q=i.a.c.w.length
p=q===0?0:B.l.ac((i.as+1)/q*100)
o=i.fr.h(0,i.as)
if(o==null)o=D.RW
n=i.fx.h(0,i.as)
if(n==null)n=0
q=x.p
m=A.a([],q)
if(t)B.c.v(m,A.a([i.agM(A.dQ(C.dVo(v),B.aB,h,1280,h,h,new C.cuq(u),!1,B.aY,B.aV,!1,h,D.f6q,h,h,h)),new A.co(new A.u(h,h,h,h,h,new A.aY(B.aT,B.b4,B.Q,A.a([B.C.j(0.38),B.C.j(0.55),B.L],x.W),B.dy,h),B.k),B.aG,h,D.f65)],q))
else if(w==="norma"){w=A.a([],q)
if(v==="noticias")w.push(i.agN(A.dQ("assets/images/boletins/fundo-noticiario.webp",B.aB,h,1080,h,h,new C.cur(),!1,B.aY,B.aV,!1,h,D.fev,h,h,h),0.55))
else w.push(A.fC(i.agN(A.hE(r,B.w,720,new C.cus(),B.aV,!0,h,h,h,h,h,B.cj,h),0.55),h,0.28))
w.push(new A.co(new A.u(h,h,h,h,h,new A.aY(B.aT,B.b4,B.Q,A.a([d.j(0.22),B.C.j(0.85),B.C.j(0.98)],x.W),B.dy,h),B.k),B.aG,h,h))
B.c.v(m,w)}else B.c.v(m,A.a([A.Bt(i.gaKj(),i.agM(A.hE(r,B.w,1080,new C.cut(),B.aV,!0,h,h,h,h,h,B.cj,h))),new A.co(new A.u(h,h,h,h,h,new A.aY(B.aT,B.b4,B.Q,A.a([d.j(0.15),B.C.j(0.55),B.C.j(0.94)],x.W),A3.re,h),B.k),B.aG,h,h)],q))
e=A.a([A.Z(f?D.aQd:i.bnY(i.bf4(g,d,e.a.a>=1024)),1)],q)
if(s&&g.f.length===0){f=B.ai.j(0.2)
w=A.p(999)
e.push(A.r(h,D.eac,B.h,h,h,new A.u(f,h,A.ah(B.k9.j(0.45),1),w,h,h,B.k),h,h,h,D.b4h,O.a_L,h,h,h))}f=i.as>0
w=f?new C.cuu(i):h
w=A.b5(h,h,h,h,A.al(B.a1Y,B.f.j(f?1:0.3),h,h,h,30),h,h,w,h,h,h,"Cena anterior",h)
f=A.cL(h,A.r(h,A.al(i.ax?B.nt:B.dw,B.C,h,h,h,32),B.h,h,h,Y.By,h,64,h,h,h,h,h,64),B.H,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,i.gbeD(),h,h,h,h,h,h,h,h,h,h,!1,B.aJ)
l=i.as<i.a.c.w.length-1
k=l?new C.cuv(i):h
f=A.a([A.M(A.a([w,H.rU,f,H.rU,A.b5(h,h,h,h,A.al(B.yt,B.f.j(l?1:0.3),h,h,h,30),h,h,k,h,h,h,"Pr\xf3xima cena",h)],q),B.j,h,B.al,B.e,0,h,h),B.X,A.d(""+(i.as+1)+" de "+i.a.c.w.length+" \xb7 "+p+"%",h,h,h,h,h,A.ae(h,h,B.f.j(0.65),h,h,h,h,h,h,h,h,12,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],q)
if(s&&g.z.length!==0){w=g.z
l=g.Q
l=l.length!==0?" \xb7 "+l:""
B.c.v(f,A.a([B.aa,A.d(w+l+" \xb7 Openverse",h,h,h,h,h,A.ae(h,h,B.f.j(0.65),h,h,h,h,h,h,h,h,10.5,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],q))}e.push(new A.B(X.MQ,A.x(f,B.j,h,B.d,B.e,0,B.i),h))
m.push(A.ch(!0,A.x(e,B.j,h,B.d,B.e,0,B.i),B.W,!1))
f=A.a([B.C.j(0.45),B.J],x.W)
e=A.a([],q)
for(j=0;j<i.a.c.w.length;++j){w=i.as
if(j<w)w=B.f
else w=j===w?B.f.j(0.72):B.f.j(0.35)
l=new A.ap(999,999)
B.c.v(e,A.a([new A.aO(1,B.P,A.r(h,h,B.h,h,h,new A.u(w,h,h,new A.ay(l,l,l,l),h,h,B.k),h,3.5,h,h,h,h,h,h),h),B.bB],q))}w=B.C.j(0.35)
e.push(A.r(h,A.b5(h,h,h,h,G.ea,h,h,new C.cuw(a0),h,h,h,"Fechar boletim",h),B.h,h,h,new A.u(w,h,h,h,h,h,B.ae),h,h,h,h,h,h,h,h))
m.push(A.bd(h,new A.co(new A.u(h,h,h,h,h,new A.aY(B.aT,B.b4,B.Q,f,h,h),B.k),B.aG,A.ch(!1,new A.B(D.b3J,A.M(e,B.j,h,B.d,B.e,0,h,h),h),B.W,!0),D.fcd),h,h,0,0,0,h))
if(s&&g.a!=="intro"){f=o.b
e=f?B.df:B.c3
f=f?B.cu:B.f
f=A.a([new C.a0g(e,f,""+o.a,i.gbbL(),h,h),B.a6,new C.a0g(B.fN,B.f,""+n,i.gbeB(),h,h)],q)
if(g.a==="norma"&&B.b.O(g.y,"http"))B.c.v(f,A.a([B.a6,new C.a0g(N.hq,B.C,"Ver",new C.cux(i,g),B.f,h)],q))
m.push(A.bd(132,A.x(f,B.j,h,B.d,B.e,0,B.i),h,h,h,12,h,h))}if(i.Q)m.push(new A.e0(!0,A.dm(i.ga4b(),new C.cuy(i,u,v),h,h),h))
return A.Zh(new A.aN(B.V,h,B.c0,B.v,m,h),D.f6e)}}
C.a0g.prototype={
A(d){var w=this,v=null,u=w.r
if(u==null)u=B.f.j(0.14)
return A.cL(v,A.x(A.a([A.r(v,A.al(w.c,w.d,v,v,v,21),B.h,v,v,new A.u(u,v,v,v,v,v,B.ae),v,44,v,v,v,v,v,44),B.aa,A.d(w.e,v,v,v,v,v,W.lL,v,v,v)],x.p),B.j,v,B.d,B.e,0,B.i),B.H,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,v,v,v,v,!1,B.aJ)}}
C.Tb.prototype={
K(){return new C.alf(new A.ci(B.aS,$.aD()),A.a([],x.V))},
bUy(){return this.f.$0()}}
C.alf.prototype={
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
return A.b(o.a0("boletim_comentarios").aD(0,"id,autor_nome,texto,created_at").a9("boletim_id",s.a.c).a9("scene_index",s.a.d).cc(0,"created_at",!1),$async$lx)
case 6:r=e
if(s.c!=null)s.l(new C.cB3(s,r))
u=1
w=5
break
case 3:u=2
m=t.pop()
q=A.a0(m)
p=A.ak(m)
if(s.c!=null)s.l(new C.cB4(s))
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$lx,v)},
O_(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$O_=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:f=r.d
e=B.b.q(f.a.a)
if(J.aq(e)===0||r.a.e==null){w=1
break}r.l(new C.cB5(r))
t=4
l=$.b_()
k=l.b
k===$&&A.f()
k=k.gaM().e.a
q=k==null?null:k.r
k=q
if(k==null)k=null
else{k=k.c
k=k==null?null:J.w(k,"full_name")}if(C.jc(k).length!==0){k=q
if(k==null)k=null
else{k=k.c
k=k==null?null:J.w(k,"full_name")}j=C.jc(k)}else j="Usu\xe1rio"
p=j
l=l.b.a0("boletim_comentarios")
k=r.a
i=k.c
h=k.d
k=k.e
k.toString
w=7
return A.b(l.ev(0,A.a5(["boletim_id",i,"scene_index",h,"user_id",k,"autor_nome",p,"texto",e],x.N,x.C)).aD(0,"id,autor_nome,texto,created_at").MK(0),$async$O_)
case 7:o=a1
f.cd(0,B.bL)
r.a.bUy()
if(r.c!=null)r.l(new C.cB6(r,o))
t=2
w=6
break
case 4:t=3
d=s.pop()
n=A.a0(d)
m=A.ak(d)
if(r.c!=null){r.l(new C.cB7(r))
r.c.a_(x.q).f.aJ(D.dQ0)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$O_,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.w,m=A.ab(d,B.fo,n).w
n=A.ab(d,B.T,n).w
w=x.p
v=A.M(A.a([D.b7d,A.b5(o,o,o,o,G.ea,o,o,new C.cB8(d),o,o,o,"Fechar",o)],w),B.j,o,B.d,B.e,0,o,o)
u=A.Dl(B.f.j(0.1),1,o)
if(p.f)t=D.aPV
else{t=p.e.length
t=t===0?D.aPQ:M.fU(!0,o,o,new C.cB9(p),t,o,B.ac,o,o,B.B,new C.cBa(),!1)}t=A.Z(t,1)
s=p.a.e!=null
r=s&&!p.r
s=s?"Escreva um coment\xe1rio\u2026":"Entre para comentar"
q=B.f.j(0.08)
r=A.Z(A.cT(o,B.t,!1,o,!0,B.v,o,A.cW(),p.d,o,o,o,o,o,2,A.ea(o,new A.cb(4,A.p(999),B.A),o,Ae.jM,o,o,o,o,!0,o,o,o,o,o,o,q,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bM,s,o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.H,!0,o,o,!0,r,!1,o,B.aH,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,new C.cBb(p),o,!1,o,o,!1,o,!0,o,B.ak,o,o,o,o,o,o,o,o,o,o,o,B.bA,!0,B.ag,o,B.aQ,o,o,o,o),1)
s=A.hM(o,B.o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
return new A.B(new A.O(0,0,0,m.f.d),new A.ac(o,n.a.b*0.72,A.x(A.a([new A.B(D.b3O,v,o),u,t,A.ch(!0,new A.B(Q.a_H,A.M(A.a([r,B.O,Af.vO(o,D.btd,o,p.a.e!=null&&!p.r?p.gbeF():o,s,"Enviar coment\xe1rio")],w),B.j,o,B.d,B.e,0,o,o),o),B.W,!1)],w),B.j,o,B.d,B.e,0,B.i),o),o)}}
C.ap8.prototype={
bg(){this.bU()
this.bT()
this.fU()},
p(){var w=this,v=w.bQ$
if(v!=null)v.W(0,w.gfL())
w.bQ$=null
w.a5()}}
C.aXI.prototype={}
var z=a.updateTypes(["C(nJ)","a9<~>()","C(mK)","c(nJ)","mK(U<@,@>)","V(V,nJ)","c(mK)","o(qT,qT)","nJ(U<@,@>)","U<c,@>(nJ)","o(mK,mK)","bH(U<c,qT>)","U<c,@>(mK)","~([C?])","~()","Tb(D)","S_(U<@,@>)"])
C.dET.prototype={
$1(d){return d>=0&&d<this.a},
$S:37}
C.bwm.prototype={
$1(d){A.c7(d)
return d==null?null:B.l.a8(d)},
$S:538}
C.dA5.prototype={
$2(d,e){var w,v=e.f
if(v==null)v=A.dg(2000,1,1,0,0,0)
w=d.f
return v.ab(0,w==null?A.dg(2000,1,1,0,0,0):w)},
$S:z+7}
C.dH8.prototype={
$1(d){return B.b.ab(d,this.a)<=0},
$S:1}
C.dH9.prototype={
$2(d,e){return B.b.ab(e,d)},
$S:63}
C.dNQ.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
C.dFA.prototype={
$1(d){return d.a==="norma"&&B.b.O(d.r,"http")},
$S:z+0}
C.dFB.prototype={
$1(d){return d.r},
$S:z+3}
C.bWf.prototype={
$1(d){var w,v,u,t,s,r="imagem_credito",q="tipo",p="tipo_label",o=x.N,n=x.z,m=J.cY(d,o,n),l=C.jc(m.h(0,"kind")),k=l==="intro"||l==="outro"||l==="norma"?l:"norma",j=x.f,i=j.b(m.h(0,r))?J.cY(j.a(m.h(0,r)),o,n):B.bH,h=C.jc(m.h(0,"audio_url")),g=C.jc(m.h(0,"imagem_url"))
o=C.jc(m.h(0,q)).length===0?"generico":C.jc(m.h(0,q))
n=C.jc(m.h(0,p)).length===0?C.jc(m.h(0,q)):C.jc(m.h(0,p))
j=C.jc(m.h(0,"titulo"))
w=C.jc(m.h(0,"texto"))
v=h.length===0?"":A.ls(h)
u=g.length===0?"":A.ls(g)
t=C.jc(m.h(0,"cor_hex")).length===0?"#3B82F6":C.jc(m.h(0,"cor_hex"))
s=A.c7(m.h(0,"duracao_s"))
if(s==null)s=null
if(s==null)s=8
return new C.nJ(k,o,n,j,w,v,u,t,s,C.jc(m.h(0,"url_fonte")),C.jc(i.h(0,"autor")),C.jc(i.h(0,"licenca")))},
$S:z+8}
C.bWg.prototype={
$1(d){return d.aE()},
$S:z+9}
C.cQc.prototype={
$1(d){var w=this.a
if(d.b===w.gazv())w=w.ghu()==="todos"||d.x===w.ghu()
else w=!1
return w},
$S:z+2}
C.cQd.prototype={
$2(d,e){return B.m.ab(B.c.cb(B.vw,d.x),B.c.cb(B.vw,e.x))},
$S:z+10}
C.cQ3.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.cQ2(w,d))},
$S:z+11}
C.cQ2.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cQ4.prototype={
$0(){var w=this.a
w.w=!0
w.x=!1},
$S:0}
C.cQ5.prototype={
$0(){var w=this.a,v=J.fl(x.j.a(B.R.bu(0,this.b,null)),x.f)
v=A.eU(v,new C.cQ1(),v.$ti.i("J.E"),x.I)
v=A.G(v,A.N(v).i("J.E"))
w.f=v
w.w=!1},
$S:0}
C.cQ1.prototype={
$1(d){return C.e6v(J.cY(d,x.N,x.z),"juridico")},
$S:z+4}
C.cQ6.prototype={
$1(d){return C.e6v(J.cY(d,x.N,x.z),"juridico")},
$S:z+4}
C.cQ7.prototype={
$1(d){var w
if(d.c.length!==0)w=d.e!=="sem_leis"||d.x==="juridico"
else w=!1
return w},
$S:z+2}
C.cQ8.prototype={
$1(d){return d.aE()},
$S:z+12}
C.cQ9.prototype={
$0(){var w=this.a
w.f=this.b
w.x=w.y=w.w=!1},
$S:0}
C.cQa.prototype={
$0(){var w=this.a
w.y=!0
w.f=this.b
w.x=w.w=!1},
$S:0}
C.cQb.prototype={
$0(){var w=this.a
w.w=!1
w.x=J.bE(w.f)},
$S:0}
C.cPZ.prototype={
$1(d){return J.cY(d,x.N,x.z)},
$S:45}
C.cQ_.prototype={
$1(d){return C.jc(J.w(d,"titulo")).length>10},
$S:15}
C.cQ0.prototype={
$2(d,e){return d+e.x},
$S:z+5}
C.cPE.prototype={
$1(d){var w=this.a
if(w.c!=null)w.awG(this.b,w.a.e,!0)},
$S:5}
C.cPH.prototype={
$3(d,e,f){var w=null,v=this.b
return A.by(w,B.L,new C.ajk(v,J.w(this.a.r,A.n(v.a)),this.c,w),w,w,w)},
$C:"$3",
$R:3,
$S:1341}
C.cPI.prototype={
$4(d,e,f,g){var w,v,u,t=null
if(this.a)return g
w=A.dn(B.aC,e,t)
v=x.L
u=x.t
return new A.e6(w,!1,A.hP(A.oO(B.w,new A.aN(B.V,t,B.c0,B.v,A.a([g,new A.e0(!0,A.dm(w,new C.cPG(w),t,t),t)],x.p),t),t,new A.b1(w,new A.aZ(0.94,1,u),u.i("b1<bu.T>"))),new A.b1(w,new A.aZ(D.ddm,B.N,v),v.i("b1<bu.T>")),t,!0),t)},
$C:"$4",
$R:4,
$S:180}
C.cPG.prototype={
$2(d,e){var w=null
return new A.co(new A.u(w,w,w,w,w,new A.ky(B.w,0.5,B.Q,w,0,A.a([B.f.j(0.28*(1-this.a.gB(0))),B.J],x.W),w,w),B.k),B.aG,w,D.f5C)},
$S:330}
C.cPJ.prototype={
$1(d){var w=0,v=A.l(x.a),u=this,t,s
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(C.Uf(),$async$$1)
case 2:t=f
s=u.a
if(s.c!=null)s.l(new C.cPF(s,t))
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:246}
C.cPF.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cPV.prototype={
$3(d,e,f){return D.b_U},
$S:108}
C.cPW.prototype={
$0(){return A.ny(this.a,null)},
$S:0}
C.cPY.prototype={
$0(){var w=this.a,v=this.b
if(w.ghu()===v.a)return
w.l(new C.cPX(w,v))},
$S:0}
C.cPX.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.cPK.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.cPL.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.cPM.prototype={
$1(d){return d.w},
$S:z+3}
C.cPO.prototype={
$0(){return this.a.beA(this.b)},
$S:0}
C.cPN.prototype={
$3(d,e,f){var w=null
return A.dQ(C.dVo(this.a.x),B.w,w,276,w,w,w,!1,B.aY,B.aV,!1,w,w,w,w,w)},
$S:332}
C.cPR.prototype={
$1(d){return d.e!=="sem_leis"},
$S:z+2}
C.cPS.prototype={
$1(d){return d.b},
$S:z+6}
C.cPU.prototype={
$2(d,e){return B.O},
$S:12}
C.cPT.prototype={
$2(d,e){var w,v,u,t,s,r,q=this,p=null,o=q.b[e],n=A.en(o+"T12:00:00"),m=q.a,l=o===m.gazv(),k=o===q.c
if(l)w=C.vd(m.ghu()==="todos"?"noticias":m.ghu())
else w=B.x
v=A.p(16)
u=k?B.f.j(0.75):B.f.j(0.1)
u=A.ah(u,k?1.6:1)
if(k)t="HOJE"
else t=n==null?"":D.aeN[A.ng(n)-1].toUpperCase()
t=A.d(t,p,1,p,p,p,A.ae(p,p,l?B.f:B.a2,p,p,p,p,p,p,p,p,10,p,p,B.Y,p,p,!0,p,0.8,p,p,p,p,p,p),p,p,p)
s=A.d(n==null?o:""+A.d9(n),p,1,p,p,p,D.dVh,p,p,p)
if(q.d.k(0,o))r=l?B.f:I.kh
else r=B.J
return A.cL(p,A.r(p,A.x(A.a([t,s,A.r(p,p,B.h,p,p,new A.u(r,p,p,p,p,p,B.ae),p,6,p,p,p,p,p,6)],x.p),B.j,p,B.al,B.e,0,B.i),B.h,p,p,new A.u(w,p,u,v,p,p,B.k),p,p,p,p,A8.Mr,p,p,56),B.H,!1,new A.z("boletins-data-"+o,x.O),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.cPQ(m,o),p,p,p,p,p,p,p,p,p,p,!1,B.aJ)},
$S:327}
C.cPQ.prototype={
$0(){var w=this.a
return w.l(new C.cPP(w,this.b))},
$S:0}
C.cPP.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cQe.prototype={
$1(d){return d.x},
$S:z+6}
C.cul.prototype={
$2(d,e){var w,v,u,t,s=this.a
if(s.z){e.toString
return e}w=s.as
v=s.gHZ()
u=v.x
u===$&&A.f()
u=B.f9.ar(0,B.l.U(u,0,1))*0.12
t=(w&1)===0?1.04+u:1.16-u
return A.hQ(C.eJc(s.as,v.x),e,D.fbQ,1+(t-1)*this.b,null,null)},
$S:67}
C.cuk.prototype={
$3(d,e,f){return A.fC(A.hG(f,new A.v(0,(1-e)*18)),null,e)},
$S:75}
C.cuA.prototype={
$1(d){var w,v
if(d.b===B.mE){w=this.a
w=w.cy===w.cx}else w=!1
if(w){w=this.a
w.cy=-1
w.aiM(!0)
v=w.as
if(v<w.a.c.w.length-1)w.Zo(v+1)
else if(w.c!=null){w.l(new C.cuz(w))
w.S7()
w.qv()}}},
$S:169}
C.cuz.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cun.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.cuo.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cum(w))},
$S:0}
C.cum.prototype={
$0(){return this.a.Q=!1},
$S:0}
C.cu8.prototype={
$0(){var w,v=this.a
if(v.c==null||!v.ax)return
v.aiM(!0)
w=v.as+1
if(w<v.a.c.w.length)v.Zo(w)
else{v.l(new C.cu7(v))
v.qv()}},
$S:0}
C.cu7.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cup.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cuc.prototype={
$0(){var w=this.a
return w.ax=!w.ax},
$S:0}
C.cuj.prototype={
$0(){var w=this.a,v=w.fr
v.a6(0)
v.v(0,this.b)
w=w.fx
w.a6(0)
w.v(0,this.c)},
$S:0}
C.cu9.prototype={
$0(){var w=this.a,v=w.as,u=this.b,t=u.b
u=u.a
u=t?u-1:u+1
w.fr.m(0,v,new A.T_(u,!t))},
$S:0}
C.cua.prototype={
$0(){var w=this.a,v=w.as,u=this.b,t=u.b
u=u.a
u=t?u-1:u+1
w.fr.m(0,v,new A.T_(u,!t))},
$S:0}
C.cub.prototype={
$0(){var w=this.a,v=this.b
w.fr.m(0,w.as,v)
return v},
$S:0}
C.cu6.prototype={
$1(d){var w=this.a,v=w.a.c.a
return new C.Tb(A.n(v==null?"":v),w.as,w.dy,new C.cu5(w),null)},
$S:z+15}
C.cu5.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cu4(w))},
$S:0}
C.cu4.prototype={
$0(){var w,v=this.a,u=v.fx
v=v.as
w=u.h(0,v)
u.m(0,v,(w==null?0:w)+1)},
$S:0}
C.cue.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.cuf.prototype={
$2(d,e){var w=e.x
return d+(w<=0?8:w)},
$S:z+5}
C.cug.prototype={
$0(){return this.a.Na(this.b.y)},
$S:0}
C.cui.prototype={
$2(d,e){var w=A.G(e,x.m)
if(d!=null)w.push(d)
return new A.aN(B.V,null,B.c0,B.v,w,null)},
$S:542}
C.cuh.prototype={
$3(d,e,f){var w=null
return A.hE(y.e,B.w,960,new C.cud(),B.aV,!1,w,w,w,w,w,B.cj,w)},
$S:332}
C.cud.prototype={
$3(d,e,f){var w=null
return A.r(w,w,B.h,D.XT,w,w,w,w,w,w,w,w,w,w)},
$S:42}
C.cuq.prototype={
$3(d,e,f){var w=null,v=A.aI(this.a,B.C,0.35)
v.toString
return new A.co(new A.u(w,w,w,w,w,new A.aY(B.aT,B.b4,B.Q,A.a([v,B.L],x.W),w,w),B.k),B.aG,w,w)},
$S:108}
C.cur.prototype={
$3(d,e,f){var w=null
return A.r(w,w,B.h,D.YP,w,w,w,w,w,w,w,w,w,w)},
$S:42}
C.cus.prototype={
$3(d,e,f){var w=null
return A.r(w,w,B.h,D.YP,w,w,w,w,w,w,w,w,w,w)},
$S:42}
C.cut.prototype={
$3(d,e,f){var w=null
return A.r(w,w,B.h,D.XT,w,w,w,w,w,w,w,w,w,w)},
$S:42}
C.cuu.prototype={
$0(){var w=this.a
return w.Zo(w.as-1)},
$S:0}
C.cuv.prototype={
$0(){var w=this.a
return w.Zo(w.as+1)},
$S:0}
C.cuw.prototype={
$0(){return A.ny(this.a,null)},
$S:0}
C.cux.prototype={
$0(){return this.a.Na(this.b.y)},
$S:0}
C.cuy.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a.ga4b().x
r===$&&A.f()
w=D.b_6.ar(0,r)
v=A.ab(d,B.T,x.w).w
if(r<0.3)u=r/0.3
else u=r>0.7?(1-r)/0.3:1
r=this.b
v=A.hG(new A.co(new A.u(s,s,s,s,s,new A.aY(B.a8,B.aB,B.Q,A.a([B.J,r,r,B.J],x.W),D.cx4,s),B.k),B.aG,s,s),new A.v((-1+2*w)*v.a.a,0))
r=B.l.U(u,0,1)
t=x.p
return new A.aN(B.V,s,B.c0,B.v,A.a([v,A.aR(A.fC(A.hQ(B.w,A.x(A.a([A.d(C.eSC(this.c),s,s,s,s,s,A.ae(s,s,B.f,s,s,s,s,s,s,s,s,12,s,s,B.Y,s,s,!0,s,4,s,s,s,s,s,s),s,s,s)],t),B.j,s,B.d,B.E,0,B.i),s,0.6+0.4*w,s,s),s,r),s,s,s)],t),s)},
$S:72}
C.cB3.prototype={
$0(){var w=this.a,v=J.fl(this.b,x.f)
v=A.eU(v,new C.cB2(),v.$ti.i("J.E"),x.Q)
v=A.G(v,A.N(v).i("J.E"))
w.e=v
w.f=!1},
$S:0}
C.cB2.prototype={
$1(d){return C.e6B(J.cY(d,x.N,x.z))},
$S:z+16}
C.cB4.prototype={
$0(){return this.a.f=!1},
$S:0}
C.cB5.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cB6.prototype={
$0(){var w=this.a
B.c.ec(w.e,0,C.e6B(J.cY(this.b,x.N,x.z)))
w.r=!1},
$S:0}
C.cB7.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cB8.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.cBa.prototype={
$2(d,e){return B.z},
$S:12}
C.cB9.prototype={
$2(d,e){var w=null,v=this.a.e[e],u=v.b,t=x.p
return A.M(A.a([R.Nt(B.o.j(0.25),A.d(u[0].toUpperCase(),w,w,w,w,w,T.bS,w,w,w),w,w,w,18),B.ad,A.Z(A.x(A.a([A.d(u,w,w,w,w,w,B.hU,w,w,w),B.aD,A.d(v.c,w,w,w,w,w,D.dUo,w,w,w)],t),B.n,w,B.d,B.e,0,B.i),1)],t),B.n,w,B.d,B.e,0,w,w)},
$S:1346}
C.cBb.prototype={
$1(d){return this.a.O_()},
$S:3};(function aliases(){var w=C.ap8.prototype
w.b61=w.p})();(function installTearOffs(){var w=a._instance_0u,v=a.installInstanceTearOff
w(C.am1.prototype,"gbeE","lx",1)
var u
v(u=C.ajl.prototype,"gaKj",0,0,null,["$1","$0"],["aKk","S7"],13,0,0)
w(u,"gbeD","Bt",1)
w(u,"gbbL","Nv",1)
w(u,"gbeB","beC",14)
w(C.alf.prototype,"gbeF","O_",1)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.c0,[C.dET,C.bwm,C.dH8,C.dNQ,C.dFA,C.dFB,C.bWf,C.bWg,C.cQc,C.cQ3,C.cQ1,C.cQ6,C.cQ7,C.cQ8,C.cPZ,C.cQ_,C.cPE,C.cPH,C.cPI,C.cPJ,C.cPV,C.cPK,C.cPL,C.cPM,C.cPN,C.cPR,C.cPS,C.cQe,C.cuk,C.cuA,C.cu6,C.cue,C.cuh,C.cud,C.cuq,C.cur,C.cus,C.cut,C.cB2,C.cBb])
u(A.Q,[C.qT,C.nJ,C.mK,C.S_])
u(A.cK,[C.dA5,C.dH9,C.cQd,C.cQ0,C.cPG,C.cPU,C.cPT,C.cul,C.cuf,C.cui,C.cuy,C.cBa,C.cB9])
u(A.X,[C.yC,C.ajk,C.Tb])
u(A.a7,[C.aXI,C.ap8,C.alf])
t(C.am1,C.aXI)
u(A.ck,[C.cQ2,C.cQ4,C.cQ5,C.cQ9,C.cQa,C.cQb,C.cPF,C.cPW,C.cPY,C.cPX,C.cPO,C.cPQ,C.cPP,C.cuz,C.cun,C.cuo,C.cum,C.cu8,C.cu7,C.cup,C.cuc,C.cuj,C.cu9,C.cua,C.cub,C.cu5,C.cu4,C.cug,C.cuu,C.cuv,C.cuw,C.cux,C.cB3,C.cB4,C.cB5,C.cB6,C.cB7,C.cB8])
t(C.ajl,C.ap8)
t(C.a0g,A.a_)
w(C.ap8,A.iq)
v(C.aXI,A.h0)})()
A.bF(b.typeUniverse,JSON.parse('{"ajk":{"X":[],"m":[]},"Tb":{"X":[],"m":[]},"yC":{"X":[],"m":[]},"am1":{"a7":["yC"],"h0":[]},"ajl":{"a7":["ajk"]},"a0g":{"a_":[],"m":[]},"alf":{"a7":["Tb"]}}'))
var y={h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/capa-noticias.webp",e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/lei-padrao.webp"}
var x=(function rtii(){var w=A.K
return{y:w("nJ"),s:w("q<nJ>"),W:w("q<F>"),T:w("q<c>"),p:w("q<m>"),K:w("q<mK>"),V:w("q<S_>"),X:w("L<mK>"),j:w("L<@>"),l:w("U<c,qT>"),P:w("U<c,@>"),f:w("U<@,@>"),w:w("d5"),a:w("bH"),C:w("Q"),k:w("qT"),i:w("+count,mine(o,C)"),N:w("c"),L:w("aZ<v>"),t:w("aZ<V>"),O:w("z<c>"),Y:w("e2<o>"),m:w("m"),I:w("mK"),Q:w("S_"),q:w("ff"),Z:w("V"),z:w("@"),S:w("o"),g:w("L<@>?"),u:w("o?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aAL=new A.eZ(-0.35,0.25)
D.aAP=new A.eZ(-0.35,-0.2)
D.aAQ=new A.eZ(0.35,0.25)
D.aAU=new A.eZ(0.35,-0.2)
D.aGj=new C.nJ("outro","noticia","Encerramento","Encerramento","\xc9 isso por hoje. Toque em qualquer fonte para ler a mat\xe9ria completa.","",y.h,"#DC2626",6,"","","")
D.aHt=new A.az(0,460,0,1/0)
D.ei2=new A.E("Seja o primeiro a comentar.",null,B.bM,null,null,null,null,null,null,null,null)
D.aPQ=new A.cV(B.w,null,null,D.ei2,null)
D.e9w=new A.E("Carregando...",null,B.bM,null,null,null,null,null,null,null,null)
D.aPV=new A.cV(B.w,null,null,D.e9w,null)
D.elq=new A.E("Este boletim ainda n\xe3o tem cenas.",null,B.bA,null,null,null,null,null,null,null,null)
D.aQd=new A.cV(B.w,null,null,D.elq,null)
D.XT=new A.F(1,0.10196078431372549,0.07450980392156863,0.0196078431372549,B.p)
D.YP=new A.F(1,0.0784313725490196,0.06666666666666667,0.043137254901960784,B.p)
D.aVv=new A.F(1,0.21568627450980393,0.2549019607843137,0.3176470588235294,B.p)
D.b_6=new A.ih(0.7,0,0.3,1)
D.aSZ=new A.F(1,0.10196078431372549,0.054901960784313725,0.0196078431372549,B.p)
D.cjL=w([B.f6,B.ow,D.aSZ],x.W)
D.bYN=new A.aY(B.oc,B.i0,B.Q,D.cjL,null,null)
D.aJX=new A.u(null,null,null,null,null,D.bYN,B.k)
D.b_U=new A.co(D.aJX,B.aG,null,null)
D.b3J=new A.O(16,10,8,14)
D.b3O=new A.O(16,12,8,10)
D.b4h=new A.O(16,6,16,4)
D.b5G=new A.O(24,72,24,16)
D.e8x=new A.E("Coment\xe1rios",null,S.e2,null,null,null,null,null,null,null,null)
D.b7d=new A.aO(1,B.P,D.e8x,null)
D.bs3=new A.a4(B.jg,15,B.f,null,null,null)
D.bp4=new A.ag(983367,"MaterialIcons",!0)
D.btd=new A.a4(D.bp4,18,B.f,null,null,null)
D.bog=new A.ag(61974,"MaterialIcons",!1)
D.buT=new A.a4(D.bog,28,B.a2,null,null,null)
D.boY=new A.ag(63509,"MaterialIcons",!1)
D.bvq=new A.a4(D.boY,18,B.bb,null,null,null)
D.bw3=new A.a4(B.jg,13.5,B.a2,null,null,null)
D.ctY=w([],x.s)
D.Q3=w([],x.K)
D.cx4=w([0,0.4,0.6,1],A.K("q<V>"))
D.dBx=new A.aG("todos","Todos",A1.yD)
D.dDw=new A.aG("juridico","Leis",B.c_)
D.dBP=new A.aG("noticias","Not\xedcias",B.e9)
D.dBr=new A.aG("concursos","Concursos",B.ch)
D.cEk=w([D.dBx,D.dDw,D.dBP,D.dBr],A.K("q<+(c,c,ag)>"))
D.aeN=w(["seg","ter","qua","qui","sex","s\xe1b","dom"],x.T)
D.ddm=new A.v(0,0.07)
D.RW=new A.T_(0,!1)
D.br8=new A.a4(A4.em,12,I.kh,null,null,null)
D.aX0=new A.F(1,0.7333333333333333,0.9686274509803922,0.8156862745098039,B.p)
D.e0H=new A.t(!0,D.aX0,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ec4=new A.E("Visto",null,D.e0H,null,null,null,null,null,null,null,null)
D.cOX=w([D.br8,A5.HT,D.ec4],x.p)
D.dHI=new A.aU(B.F,B.d,B.E,B.j,null,B.i,null,0,D.cOX,null)
D.ehl=new A.E("Entre para curtir.",null,null,null,null,null,null,null,null,null,null)
D.dPN=new A.ef(D.ehl,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.eav=new A.E("N\xe3o foi poss\xedvel enviar o coment\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.dQ0=new A.ef(D.eav,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.edU=new A.E("N\xe3o foi poss\xedvel salvar a curtida.",null,null,null,null,null,null,null,null,null,null)
D.dQ9=new A.ef(D.edU,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.emi=new A.E("Coment\xe1rios dispon\xedveis ap\xf3s aplicar o schema na base.",null,null,null,null,null,null,null,null,null,null)
D.dQc=new A.ef(D.emi,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.eeE=new A.E("Fonte n\xe3o dispon\xedvel para esta cena.",null,null,null,null,null,null,null,null,null,null)
D.dQj=new A.ef(D.eeE,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.e8l=new A.E("O \xe1udio desta cena n\xe3o conseguiu come\xe7ar.",null,null,null,null,null,null,null,null,null,null)
D.dQq=new A.ef(D.e8l,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.dUo=new A.t(!0,B.eX,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVh=new A.t(!0,B.f,null,null,null,null,19,B.ao,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dW_=new A.t(!0,B.j6,null,null,null,null,14.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dW2=new A.t(!0,B.f,null,null,null,null,10.5,B.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_p=new A.t(!0,B.f,null,null,null,null,10.5,B.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_u=new A.t(!0,B.a2,null,null,null,null,10.5,B.Y,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_C=new A.t(!0,B.a2,null,null,null,null,12,null,B.bx,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e77=new A.t(!0,B.bs,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1P=new A.t(!0,B.Yl,null,null,null,null,11.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eac=new A.E("Esta cena est\xe1 sem narra\xe7\xe3o. O texto segue na tela e avan\xe7a sozinho.",null,D.e1P,B.I,null,null,null,null,null,null,null)
D.f4P=new A.z("boletim-cena-imagem-topo",x.O)
D.f5r=new A.z("boletins-capa-hero",x.O)
D.f5C=new A.z("boletim-entrada-luz",x.O)
D.f65=new A.z("boletim-abertura-gradiente-tipo",x.O)
D.f6e=new A.z("boletim-player-tela-toda",x.O)
D.f6q=new A.z("boletim-abertura-capa-tipo",x.O)
D.f8K=new A.z("boletins-faixa-datas",x.O)
D.fbQ=new A.z("boletim-ken-burns",x.O)
D.fcd=new A.z("boletim-progresso-sobre-imagem",x.O)
D.fcl=new A.z("boletins-painel-onda",x.O)
D.fdi=new A.z("boletins-capa-efeito-laranja-embaixo",x.O)
D.feo=new A.z("boletins-selo-horario",x.O)
D.fev=new A.z("boletim-fundo-noticiario",x.O)})()};
(a=>{a["22gg+IGTMNlIsPz8Dz+Tq10K8E0="]=a.current})($__dart_deferred_initializers__);