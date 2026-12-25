((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,N,C={
dUV(d,e){if(e<=0||d.a===0)return!1
if(d.k(0,e-1))return!0
return new A.R(d,new C.dEC(e),A.N(d).i("R<1>")).gD(0)/e>=0.9},
e2J(d){var w,v,u,t,s,r=x.g.a(d.h(0,"cenas_concluidas"))
if(r==null)r=[]
w=x.Y
v=A.ck(new A.e2(J.bB(r,new C.bwc(),x.u),w),w.i("J.E"))
w=A.c7(d.h(0,"total_cenas"))
u=w==null?null:B.l.a8(w)
if(u==null)u=0
r=d.h(0,"boletim_id")
r=A.n(r==null?"":r)
w=A.c7(d.h(0,"cena_atual"))
w=w==null?null:B.l.a8(w)
if(w==null)w=0
t=J.A(d.h(0,"completo"),!0)||C.dUV(v,u)
s=d.h(0,"atualizado_em")
return new C.qT(r,w,u,v,t,A.en(A.n(s==null?"":s)))},
aYE(){var w=0,v=A.l(x.l),u,t,s,r,q,p,o,n,m,l,k,j
var $async$aYE=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:k=A
j=J
w=3
return A.b(A.bl(),$async$aYE)
case 3:l=k.bh(j.w(e.a,"boletins_progresso_v1"))
if(l==null||l.length===0){u=A.H(x.N,x.k)
w=1
break}try{q=x.f
p=x.N
o=x.z
t=J.cY(q.a(B.S.bx(0,l,null)),p,o)
s=A.H(p,x.k)
for(n=J.dl(t),n=n.gS(n);n.t();){r=n.gC(n)
J.bo(s,r.a,C.e2J(J.cY(q.a(r.b),p,o)))}u=s
w=1
break}catch(i){u=A.H(x.N,x.k)
w=1
break}case 1:return A.j(u,v)}})
return A.k($async$aYE,v)},
apT(d){var w=0,v=A.l(x.H),u,t,s,r,q,p
var $async$apT=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(A.bl(),$async$apT)
case 2:q=f
p=J.kb(J.hm(d))
B.c.b9(p,new C.dzO())
u=A.H(x.N,x.P)
for(t=A.c3(p,0,A.cx(200,"count",x.S),A.a0(p).c),s=t.$ti,t=new A.bi(t,t.gD(0),s.i("bi<at.E>")),s=s.i("at.E");t.t();){r=t.d
if(r==null)r=s.a(r)
u.m(0,r.a,r.aE())}w=3
return A.b(q.aQ("String","boletins_progresso_v1",B.S.bi(u,null)),$async$apT)
case 3:return A.j(null,v)}})
return A.k($async$apT,v)},
Ud(){var w=0,v=A.l(x.l),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$Ud=A.h(function(a6,a7){if(a6===1){s.push(a7)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.aYE(),$async$Ud)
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
return A.b(r.a0("boletim_progresso").aD(0,"boletim_id,cena_atual,total_cenas,cenas_concluidas,completo,atualizado_em").a9("user_id",q.a).cb(0,"atualizado_em",!1).bB(200),$async$Ud)
case 8:p=a7
for(g=J.fn(p,x.f),f=J.aj(g.a),g=g.$ti,e=new A.fW(f,g.i("fW<1>")),g=g.c,d=x.N,a0=x.z;e.t();){o=g.a(f.gC(f))
n=C.e2J(J.cY(o,d,a0))
if(n.a.length===0)continue
a1=n.a
a2=J.w(a4,n.a)
a2=a2==null?null:a2.aTN(n)
if(a2==null)a2=n
J.bo(a4,a1,a2)}w=9
return A.b(A.CA(),$async$Ud)
case 9:m=a7
for(g=m.b,g=g.gS(g);g.t();){l=g.gC(g)
if(!J.zE(l,"boletim-visto:"))continue
k=J.a3X(l,14)
j=J.w(a4,k)
if(j!=null&&!j.e)J.bo(a4,k,new C.qT(k,j.b,j.c,j.d,!0,j.f))
else if(j==null)J.bo(a4,k,new C.qT(k,0,0,B.asO,!0,null))}w=10
return A.b(C.apT(a4),$async$Ud)
case 10:t=2
w=7
break
case 5:t=4
a5=s.pop()
i=A.a1(a5)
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
return A.k($async$Ud,v)},
a3l(a0){var w=0,v=A.l(x.k),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a3l=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:w=3
return A.b(C.aYE(),$async$a3l)
case 3:j=a2
i=a0.a
h=J.P(j)
g=h.h(j,i)
f=g==null?null:g.aTN(a0)
e=f==null?a0:f
h.m(j,i,e)
w=4
return A.b(C.apT(j),$async$a3l)
case 4:w=e.e?5:6
break
case 5:w=7
return A.b(A.zp(B.r,A.dT(["boletim-visto:"+i,"boletim:"+i,"boletim-aviso:"+i],x.N),!1),$async$a3l)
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
B.c.ew(l)
w=12
return A.b(i.hc(A.a5(["user_id",h,"boletim_id",g,"cena_atual",n,"total_cenas",m,"cenas_concluidas",l,"completo",e.e,"atualizado_em",new A.aL(Date.now(),0,!1).cS().c4()],x.N,x.C),"user_id,boletim_id"),$async$a3l)
case 12:t=2
w=11
break
case 9:t=8
d=s.pop()
p=A.a1(d)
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
return A.k($async$a3l,v)},
dEC:function dEC(d){this.a=d},
qT:function qT(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bwc:function bwc(){},
dzO:function dzO(){},
eLH(d){if(d<=0)return B.bf
return A.cy(0,0,B.l.ac(B.l.U(d,8,60)*1000),0,0)},
eIM(d,e){var w,v=B.f9.ar(0,B.l.U(e,0,1))
switch(B.m.a4(d,4)){case 0:w=D.aAS
break
case 1:w=D.aAX
break
case 2:w=D.aAT
break
default:w=D.aAO
break}return A.dYN(w,new A.f1(-w.a,-w.b),v)},
dV1(d){var w
switch(C.x4(d)){case"noticias":w="assets/images/boletins/capa-abertura-noticias.webp"
break
case"concursos":w="assets/images/boletins/capa-abertura-concursos.webp"
break
default:w="assets/images/boletins/capa-abertura-leis.webp"
break}return w},
eLm(d,e){var w,v,u,t=A.en(e+"T12:00:00")
if(t==null)t=new A.aL(Date.now(),0,!1)
w=A.au(x.N)
for(v=13;v>=0;--v){u=t.eE(0-864e8*v)
w.E(0,""+A.cH(u)+"-"+B.b.aN(B.m.n(A.cA(u)),2,"0")+"-"+B.b.aN(B.m.n(A.d9(u)),2,"0"))}w.v(0,new A.R(d,new C.dGQ(e),A.N(d).i("R<1>")))
w=A.G(w,w.$ti.c)
B.c.b9(w,new C.dGR())
return w},
eTb(d,e){var w=d==="todos"?B.vv:A.a([d],x.T),v=A.a0(w).i("R<1>")
v=A.G(new A.R(w,new C.dNw(e),v),v.i("J.E"))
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
default:w=B.dE
break}return w},
dW0(d){var w
switch(C.x4(d)){case"noticias":w="Boletim de Not\xedcias"
break
case"concursos":w="Boletim de Concursos"
break
default:w="Boletim de Leis"
break}return w},
eea(d,e){var w
switch(C.x4(d)){case"noticias":w=e===1?"1 not\xedcia":""+e+" not\xedcias"
break
case"concursos":w=e===1?"1 concurso":""+e+" concursos"
break
default:w=e===1?"1 norma":""+e+" normas"
break}return w},
eS8(d){var w
switch(C.x4(d)){case"noticias":w="PR\xd3XIMA NOT\xcdCIA"
break
case"concursos":w="PR\xd3XIMO CONCURSO"
break
default:w="PR\xd3XIMA LEI"
break}return w},
b__(d){var w
switch(C.x4(d)){case"noticias":w="21h"
break
case"concursos":w="20h"
break
default:w="9h"
break}return w},
eK0(d,e,f){var w=A.a0(d)
w=A.eQ(new A.eL(new A.R(d,new C.dFh(),w.i("R<1>")),new C.dFi(),w.i("eL<1,c>")))
if(w==null)if(B.b.O(e,"http"))w=e
else w=C.x4(f)==="noticias"?y.h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/capa-juridico.webp"
return w},
jc(d){var w=d==null?null:B.b.q(J.a3(d))
return w==null?"":w},
e8q(d,e){var w,v=B.b.q(A.a6(d,"#",""))
if(v.length===6){w=A.b7("FF"+v,16)
if(w!=null)return A.d8(w)}return e},
eFg(d){var w,v,u
if(!B.b.O(d,"http"))return null
w=A.jA(d)
v=w==null?null:B.b.cI(w.gkH(w),A.T("^www\\.",!0,!1,!1,!1),"")
u=B.c.gN((v==null?"":v).split("."))
if(u.length===0)return null
return u[0].toUpperCase()+B.b.aA(u,1)},
e8V(d){var w=A.en(d+"T12:00:00")
if(w==null)return d
return D.aeN[A.ng(w)-1]+", "+B.b.aN(B.m.n(A.d9(w)),2,"0")+" de "+O.yS[A.cA(w)-1]},
aYn(){var w=new A.aL(Date.now(),0,!1).cS().eE(-108e8)
return""+A.cH(w)+"-"+B.b.aN(B.m.n(A.cA(w)),2,"0")+"-"+B.b.aN(B.m.n(A.d9(w)),2,"0")},
e67(d,e){var w,v,u,t=C.jc(d.h(0,"thumbnail_url")),s=d.h(0,"id"),r=C.x4(C.jc(d.h(0,"tipo")).length===0?e:C.jc(d.h(0,"tipo"))),q=C.jc(d.h(0,"data_ref")),p=C.jc(d.h(0,"titulo")),o=C.jc(d.h(0,"subtitulo")),n=C.jc(d.h(0,"status")).length===0?"pronto":C.jc(d.h(0,"status")),m=A.c7(d.h(0,"duracao_s"))
m=m==null?null:B.l.a8(m)
if(m==null)m=0
w=t.length===0?"":A.lt(t)
v=C.jc(d.h(0,"youtube_url"))
u=x.g.a(d.h(0,"roteiro_json"))
if(u==null)u=[]
u=J.fn(u,x.f)
u=A.eZ(u,new C.bW1(),u.$ti.i("J.E"),x.y)
u=A.G(u,A.N(u).i("J.E"))
return new C.mL(s,q,p,o,n,m,w,u,r,v,!1)},
e6d(d){var w,v,u="autor_nome"
C.jc(d.h(0,"id"))
w=C.jc(d.h(0,u)).length===0?"Usu\xe1rio":C.jc(d.h(0,u))
v=C.jc(d.h(0,"texto"))
C.jc(d.h(0,"created_at"))
return new C.RZ(w,v)},
dGQ:function dGQ(d){this.a=d},
dGR:function dGR(){},
dNw:function dNw(d){this.a=d},
dFh:function dFh(){},
dFi:function dFi(){},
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
mL:function mL(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
bW1:function bW1(){},
bW2:function bW2(){},
RZ:function RZ(d,e){this.b=d
this.c=e},
yB:function yB(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
alZ:function alZ(d,e){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.w=!0
_.z=_.y=_.x=!1
_.c=_.a=null},
cQ_:function cQ_(d){this.a=d},
cQ0:function cQ0(){},
cPR:function cPR(d){this.a=d},
cPQ:function cPQ(d,e){this.a=d
this.b=e},
cPS:function cPS(d){this.a=d},
cPT:function cPT(d,e){this.a=d
this.b=e},
cPP:function cPP(){},
cPU:function cPU(){},
cPV:function cPV(){},
cPW:function cPW(){},
cPX:function cPX(d,e){this.a=d
this.b=e},
cPY:function cPY(d,e){this.a=d
this.b=e},
cPZ:function cPZ(d){this.a=d},
cPM:function cPM(){},
cPN:function cPN(){},
cPO:function cPO(){},
cPr:function cPr(d,e){this.a=d
this.b=e},
cPu:function cPu(d,e,f){this.a=d
this.b=e
this.c=f},
cPv:function cPv(d){this.a=d},
cPt:function cPt(d){this.a=d},
cPw:function cPw(d){this.a=d},
cPs:function cPs(d,e){this.a=d
this.b=e},
cPI:function cPI(){},
cPJ:function cPJ(d){this.a=d},
cPL:function cPL(d,e){this.a=d
this.b=e},
cPK:function cPK(d,e){this.a=d
this.b=e},
cPx:function cPx(){},
cPy:function cPy(){},
cPz:function cPz(){},
cPB:function cPB(d,e){this.a=d
this.b=e},
cPA:function cPA(d){this.a=d},
cPE:function cPE(){},
cPF:function cPF(){},
cPH:function cPH(){},
cPG:function cPG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cPD:function cPD(d,e){this.a=d
this.b=e},
cPC:function cPC(d,e){this.a=d
this.b=e},
cQ1:function cQ1(){},
ajh:function ajh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aji:function aji(d,e,f,g,h,i,j,k){var _=this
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
_.bP$=k
_.c=_.a=null},
cu8:function cu8(d,e){this.a=d
this.b=e},
cu7:function cu7(){},
cun:function cun(d){this.a=d},
cum:function cum(d){this.a=d},
cua:function cua(d){this.a=d},
cub:function cub(d){this.a=d},
cu9:function cu9(d){this.a=d},
ctW:function ctW(d){this.a=d},
ctV:function ctV(d){this.a=d},
cuc:function cuc(d,e){this.a=d
this.b=e},
cu_:function cu_(d){this.a=d},
cu6:function cu6(d,e,f){this.a=d
this.b=e
this.c=f},
ctX:function ctX(d,e){this.a=d
this.b=e},
ctY:function ctY(d,e){this.a=d
this.b=e},
ctZ:function ctZ(d,e){this.a=d
this.b=e},
ctU:function ctU(d){this.a=d},
ctT:function ctT(d){this.a=d},
ctS:function ctS(d){this.a=d},
cu1:function cu1(){},
cu2:function cu2(){},
cu3:function cu3(d,e){this.a=d
this.b=e},
cu5:function cu5(){},
cu4:function cu4(){},
cu0:function cu0(){},
cud:function cud(d){this.a=d},
cue:function cue(){},
cuf:function cuf(){},
cug:function cug(){},
cuh:function cuh(d){this.a=d},
cui:function cui(d){this.a=d},
cuj:function cuj(d){this.a=d},
cuk:function cuk(d,e){this.a=d
this.b=e},
cul:function cul(d,e,f){this.a=d
this.b=e
this.c=f},
a0d:function a0d(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
Ta:function Ta(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
alc:function alc(d,e){var _=this
_.d=d
_.e=e
_.f=!0
_.r=!1
_.c=_.a=null},
cAR:function cAR(d,e){this.a=d
this.b=e},
cAQ:function cAQ(){},
cAS:function cAS(d){this.a=d},
cAT:function cAT(d){this.a=d},
cAU:function cAU(d,e){this.a=d
this.b=e},
cAV:function cAV(d){this.a=d},
cAW:function cAW(d){this.a=d},
cAY:function cAY(){},
cAX:function cAX(d){this.a=d},
cAZ:function cAZ(d){this.a=d},
ap5:function ap5(){},
aXC:function aXC(){}},D,O,P,Q,R,G,S,T,U,V,W,X,H,Y,E,Z,A_,A0,A1,A2,F,A3,A4,I,A5,A6,K,A7,A8,A9,Aa,Ab,Ac,Ad,Ae,L,M,Af,Ag
J=c[1]
A=c[0]
B=c[2]
N=c[567]
C=a.updateHolder(c[87],C)
D=c[937]
O=c[661]
P=c[925]
Q=c[234]
R=c[414]
G=c[364]
S=c[359]
T=c[349]
U=c[703]
V=c[384]
W=c[541]
X=c[555]
H=c[392]
Y=c[830]
E=c[818]
Z=c[279]
A_=c[334]
A0=c[335]
A1=c[509]
A2=c[938]
F=c[929]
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
Ab=c[139]
Ac=c[522]
Ad=c[452]
Ae=c[542]
L=c[383]
M=c[243]
Af=c[213]
Ag=c[498]
C.qT.prototype={
aE(){var w,v=this,u=v.d
u=A.G(u,A.N(u).c)
B.c.ew(u)
w=v.f
w=w==null?null:w.cS().c4()
return A.a5(["boletim_id",v.a,"cena_atual",v.b,"total_cenas",v.c,"cenas_concluidas",u,"completo",v.e,"atualizado_em",w],x.N,x.z)},
aTN(d){var w,v,u,t,s,r=this,q=A.ck(r.d,x.S)
q.v(0,d.d)
w=r.c
v=d.c
w=w>v?w:v
u=d.f
if(u==null)u=A.dg(2000,1,1,0,0,0)
t=r.f
s=u.iC(t==null?A.dg(2000,1,1,0,0,0):t)?d:r
u=r.e||d.e||C.dUV(q,w)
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
C.mL.prototype={
aE(){var w=this,v=w.w,u=A.a0(v).i("aa<1,V<c,@>>")
v=A.G(new A.aa(v,new C.bW2(),u),u.i("at.E"))
return A.a5(["id",w.a,"tipo",w.x,"data_ref",w.b,"titulo",w.c,"subtitulo",w.d,"status",w.e,"duracao_s",w.f,"thumbnail_url",w.r,"youtube_url",w.y,"roteiro_json",v],x.N,x.z)},
gaq(){return this.c},
gfn(){return this.f}}
C.RZ.prototype={}
C.yB.prototype={
K(){return new C.alZ(A.a([],x.K),A.H(x.N,x.k))}}
C.alZ.prototype={
ghu(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=w==null?"todos":C.x4(w)}return v},
gazt(){var w=this.e
return w===$?this.e=C.aYn():w},
gbOD(){switch(this.ghu()){case"noticias":var w="As manchetes que importam, todo dia"
break
case"concursos":w="Editais e vagas que importam, todo dia"
break
case"juridico":w="Seu v\xeddeo di\xe1rio de direito"
break
default:w="Leis, concursos e not\xedcias do dia"
break}return w},
gaEe(){var w=J.bO(this.f,new C.cQ_(this))
w=A.G(w,w.$ti.i("J.E"))
B.c.b9(w,new C.cQ0())
return w},
a2(){this.a7()
$.aJ.dq$.push(this)
this.lx()},
p(){$.aJ.jQ(this)
this.a5()},
oe(d){if(d===B.fp)this.lx()},
lx(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$lx=A.h(function(a4,a5){if(a4===1){s.push(a5)
w=t}for(;;)switch(w){case 0:C.Ud().b3(new C.cPR(r),x.H)
if(r.c!=null)r.l(new C.cPS(r))
q="boletins_snapshot_v2_todos"
t=4
w=7
return A.b(A.bl(),$async$lx)
case 7:p=a5
o=A.bh(J.w(p.a,q))
if(o!=null&&o.length!==0&&r.c!=null){r.l(new C.cPT(r,o))
r.aux()}t=2
w=6
break
case 4:t=3
a2=s.pop()
n=A.a1(a2)
m=A.ak(a2)
w=6
break
case 3:w=2
break
case 6:t=9
e=$.b_().b
e===$&&A.f()
w=12
return A.b(e.a0("boletins_juridicos").aD(0,"id,tipo,data_ref,titulo,subtitulo,status,duracao_s,roteiro_json,youtube_url,thumbnail_url,created_at").j3("status",["pronto","sem_leis"]).cb(0,"data_ref",!1).bB(90).aF(0,B.bf),$async$lx)
case 12:l=a5
e=J.fn(l,x.f)
e=A.eZ(e,new C.cPU(),e.$ti.i("J.E"),x.I)
d=A.N(e).i("R<J.E>")
a0=A.G(new A.R(e,new C.cPV(),d),d.i("J.E"))
k=a0
w=13
return A.b(A.bl(),$async$lx)
case 13:j=a5
w=J.aq(k)!==0?14:16
break
case 14:e=k
d=A.a0(e).i("aa<1,V<c,@>>")
e=A.G(new A.aa(e,new C.cPW(),d),d.i("at.E"))
w=17
return A.b(j.aQ("String",q,B.S.bi(e,null)),$async$lx)
case 17:w=15
break
case 16:w=18
return A.b(J.l5(j,q),$async$lx)
case 18:case 15:if(r.c!=null){r.l(new C.cPX(r,k))
r.aux()}t=2
w=11
break
case 9:t=8
a3=s.pop()
i=A.a1(a3)
h=A.ak(a3)
a1=J.a3(i)
w=B.b.k(a1,"PGRST205")||B.b.k(a1,"Could not find the table")||B.b.k(a1,"42P01")?19:20
break
case 19:w=21
return A.b(r.ZO("noticias"),$async$lx)
case 21:g=a5
if(r.c!=null)r.l(new C.cPY(r,g))
w=1
break
case 20:if(r.c!=null)r.l(new C.cPZ(r))
w=11
break
case 8:w=2
break
case 11:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$lx,v)},
ZO(d){return this.bhC(d)},
bhC(a4){var w=0,v=A.l(x.X),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$ZO=A.h(function(a5,a6){if(a5===1){s.push(a6)
w=t}for(;;)switch(w){case 0:a2=C.aYn()
if(a4==="concursos"){u=D.PW
w=1
break}if(a4==="juridico"){u=A.a([new C.mL("sem-leis-"+A.n(a2),a2,"Boletim de Leis, "+C.e8V(a2),"Aguardando carga oficial de leis (resenha_diaria) na base","sem_leis",0,"",D.cu_,"juridico","",!0)],x.K)
w=1
break}t=4
j=$.b_().b
j===$&&A.f()
w=7
return A.b(j.a0("noticias_juridicas").aD(0,"id,titulo,resumo,link,imagem_url,fonte,data_publicacao").r1("titulo","is",null).cb(0,"data_publicacao",!1).bB(10).aF(0,B.bf),$async$ZO)
case 7:r=a6
j=J.fn(r,x.f)
j=A.eZ(j,new C.cPM(),j.$ti.i("J.E"),x.P)
i=A.N(j).i("R<J.E>")
h=A.G(new A.R(j,new C.cPN(),i),i.i("J.E"))
q=h
if(J.aq(q)===0){u=D.PW
w=1
break}p=A.a([new C.nJ("intro","noticia","Boletim","Boletim de Not\xedcias","Boa noite. As "+J.aq(q)+" manchetes jur\xeddicas mais recentes da base para voc\xea conferir agora. Modo pr\xe9via sem narra\xe7\xe3o, com trilha de jornal.","",y.h,"#DC2626",8,"","","")],x.s)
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
J.be(p,new C.nJ("norma","noticia","Not\xedcia",f,e,"",d,"#DC2626",10,a0,"",""))}J.be(p,D.aGl)
n=p
m=B.l.ac(J.kG(n,0,new C.cPO()))
p=A.a([new C.mL("preview-noticias-"+A.n(a2),a2,"Boletim de Not\xedcias, pr\xe9via do dia",""+J.aq(q)+" manchetes reais, texto e trilha de jornal, sem narra\xe7\xe3o","pronto",m,"",n,"noticias","",!0)],x.K)
u=p
w=1
break
t=2
w=6
break
case 4:t=3
a3=s.pop()
l=A.a1(a3)
k=A.ak(a3)
u=D.PW
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$ZO,v)},
aux(){var w,v,u=this,t=u.a.d
if(t==null||t.length===0||u.z)return
for(w=J.aj(u.f);w.t();){v=w.gC(w)
if(A.n(v.a)===t&&v.e!=="sem_leis"){u.z=!0
$.aJ.p1$.push(new C.cPr(u,v))
return}}},
awE(d,e,f){var w,v,u,t=this
if(d.e==="sem_leis")return
w=t.c
w.toString
v=A.ab(w,B.aw,x.w).w.ax
w=t.c
w.toString
w=A.ad(w,!1)
u=f&&!v?Ag.li:B.cM
w.ai(A.bs0(null,!0,!0,new C.cPu(t,d,e),B.hK,null,u,new C.cPv(v),x.H)).b3(new C.cPw(t),x.a)},
beB(d){return this.awE(d,null,!1)},
bfr(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h="noticias",g="PlayfairDisplay",f=A.zj(a0),e=a1?0:A.ab(a0,B.bv,x.w).w.r.b,d=C.dV1(j.ghu()==="todos"?h:j.ghu())
switch(j.ghu()==="todos"?h:j.ghu()){case"noticias":w=Z.j9
break
case"concursos":w=Ad.qu
break
default:w=B.bb
break}v=A.aI(C.vd(j.ghu()==="todos"?h:j.ghu()),B.C,0.72)
v.toString
u=C.vd(j.ghu()==="todos"?h:j.ghu())
t=A.aI(C.vd(j.ghu()==="todos"?h:j.ghu()),B.C,0.52)
t.toString
s=x.W
v=A.a([u,t,v],s)
t=A.cZ(0,new A.pZ(A.dQ(d,B.aB,i,i,i,i,new C.cPI(),!1,B.aY,B.aV,!0,i,D.f5n,i,i,i),B.aB,!0,i),i,0,0,0)
u=A.cZ(0,new A.co(new A.u(i,i,i,i,i,new A.aY(B.a8,B.aB,B.Q,A.a([B.C.j(0.62),B.C.j(0.25),B.J],s),B.dx,i),B.k),B.aG,i,i),i,0,0,0)
r=C.vd(j.ghu()==="todos"?h:j.ghu()).j(0.18)
q=C.vd(j.ghu()==="todos"?h:j.ghu()).j(0.4)
p=A.aI(C.vd(j.ghu()==="todos"?h:j.ghu()),B.C,0.88)
p.toString
s=A.bf(0,new A.co(new A.u(i,i,i,i,i,new A.aY(B.aT,B.b4,B.Q,A.a([B.J,r,q,p],s),B.yO,i),B.k),B.aG,i,D.fdd),f*0.52,i,0,0,i,i)
p=A.cZ(0,A.Nb(90,!0,w,i,!0,!0),i,0,0,0)
r=A.bf(0,new A.AZ(C.vd(j.ghu()==="todos"?h:j.ghu()),w,!0,D.fch),i,i,0,0,i,i)
q=a1?460:230
o=A.d("Boletins",i,1,i,i,i,A.af(i,i,B.f,i,i,i,i,i,g,i,i,a1?32:28,i,i,B.q,i,1.02,!0,i,i,i,i,i,i,i,i),i,i,i)
switch(j.ghu()){case"noticias":n="de Not\xedcias"
break
case"concursos":n="de Concursos"
break
case"juridico":n="de Leis"
break
default:n="do dia"
break}m=x.p
n=A.a([o,A.d(n,i,1,i,i,i,A.af(i,i,w,i,i,i,i,i,g,i,i,a1?34:30,B.bx,i,B.q,i,1.02,!0,i,i,i,i,i,i,i,i),i,i,i),B.ah,A.d(j.gbOD(),i,2,i,i,i,A.af(i,i,B.f.j(0.92),i,i,i,i,i,g,i,i,13.5,B.bx,i,i,i,i,!0,i,i,i,i,i,i,i,i),i,i,i)],m)
if(j.ghu()!=="todos"){o=B.C.j(0.35)
l=A.p(999)
k=A.ah(w.j(0.65),1)
B.c.v(n,A.a([B.M,A.r(i,A.M(A.a([A.al(B.kB,w,i,i,i,13),A0.iR,new A.bU(1,B.al,A.d("Todo dia \xe0s "+C.b__(j.ghu())+", hor\xe1rio de Bras\xedlia",i,1,B.x,i,i,B.pJ,i,i,i),i)],m),B.j,i,B.d,B.F,0,i,i),B.h,i,i,new A.u(o,i,k,l,i,i,B.k),i,i,D.fej,i,A_.ks,i,i,i)],m))}return A.dE(B.eS,A.r(i,new A.aN(B.V,i,B.c0,B.v,A.a([t,u,s,p,r,new A.B(new A.O(a2,e+16,a2,24),A.x(A.a([new A.dL(new C.cPJ(a0),"Voltar",i),B.bF,new A.b2(new A.ay(0,q,0,1/0),A.x(n,B.n,i,B.d,B.e,0,B.i),i)],m),B.n,i,B.d,B.e,0,B.i),i)],m),i),B.h,i,i,new A.u(i,i,i,i,i,new A.aY(B.a8,B.aB,B.Q,v,B.z_,i),B.k),i,f,i,i,i,i,i,i),B.a1,i)},
bfv(){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=A.p(999),j=A.ah(B.f.j(0.1),1),i=x.p,h=A.a([],i)
for(w=x.O,v=0;v<4;++v){u=D.cEk[v]
t=u.a
s=m.d
if(s===$){r=m.a.c
s=m.d=r==null?"todos":C.x4(r)}if(s===t)r=t==="todos"?D.aVA:C.vd(t)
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
h.push(new A.aO(1,B.P,A.cK(l,A.iF(l,new A.aU(B.E,B.am,B.e,B.j,l,B.i,l,0,A.a([p,B.aL,new A.bU(1,B.al,A.d(u.b,l,1,B.x,l,l,new A.t(!0,n,l,l,l,l,13.5,B.q,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),l,l,l),l)],i),l),l,B.aF,new A.u(r,l,l,new A.aB(q,q,q,q),l,l,B.k),B.hm,l,l,l,l,A2.a_g,l,l),B.G,!1,new A.z("boletins-toggle-"+t,w),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.cPL(m,u),l,l,l,l,l,l,l,l,l,l,!1,B.aJ),l))}return A.r(l,A.M(h,B.j,l,B.d,B.e,0,l,l),B.h,l,l,new A.u(B.y,l,j,k,l,l,B.k),l,l,l,l,B.fc,l,l,l)},
bf3(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="boletim-tag-horario-"
if(a1.e==="sem_leis"){w=B.y.j(0.65)
v=A.p(18)
u=A.ah(B.f.j(0.12),1)
t=A.r(d,D.buX,B.h,d,d,new A.u(B.f.j(0.06),d,d,A.p(12),d,d,B.k),d,72,d,d,d,d,d,72)
s=x.p
r=A.a([],s)
q=a1.b
if(q.length!==0)r.push(A.d(C.e8V(q).toUpperCase(),d,d,d,d,d,D.e_q,d,d,d))
r.push(B.aa)
q=A.n(a1.a)
p=a1.x
o=C.vd(p).j(0.22)
n=A.p(999)
r.push(A.r(d,A.d("Leis \xe0s "+C.b__(p),d,d,d,d,d,F.II,d,d,d),B.h,d,d,new A.u(o,d,d,n,d,d,B.k),d,d,new A.z(a0+q,x.O),d,E.yf,d,d,d))
r.push(B.aa)
r.push(A.d(a1.c,d,2,B.x,d,d,D.dVX,d,d,d))
q=a1.d
if(q.length!==0)B.c.v(r,A.a([B.aa,A.d(q,d,2,B.x,d,d,D.e_y,d,d,d)],s))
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
t=A.a0(u)
s=t.i("R<1>")
i=new A.R(u,new C.cPx(),s).gD(0)
h=C.eK0(u,a1.r,w)
t=A.eQ(new A.eL(new A.R(u,new C.cPy(),s),new C.cPz(),t.i("eL<1,c>")))
g=C.e8q(t==null?"":t,m)
t=A.p(18)
s=A.ah(B.f.j(0.08),1)
r=x.p
q=A.dE(A.p(12),new A.ac(84,72,new A.aN(B.V,d,B.c0,B.v,A.a([A.hF(h,B.w,276,new C.cPA(a1),B.aV,!1,d,d,d,d,d,B.cj,d),new A.co(new A.u(d,d,d,d,d,new A.aY(B.aO,B.b2,B.Q,A.a([g.j(0.35),B.J],x.W),d,d),B.k),B.aG,d,d)],r),d),d),B.a1,d)
p=A.d(C.dW0(w).toUpperCase(),d,d,d,d,d,A.af(d,d,m,d,d,d,d,d,d,d,d,10.5,d,d,B.Y,d,d,!0,d,1,d,d,d,d,d,d),d,d,d)
o=A.n(v)
n=x.O
f=m.j(0.22)
e=A.p(999)
o=A.a([p,A.r(d,A.d("\xe0s "+C.b__(w),d,d,d,d,d,F.II,d,d,d),B.h,d,d,new A.u(f,d,d,e,d,d,B.k),d,d,new A.z(a0+o,n),d,E.yf,d,d,d)],r)
if(k){v=A.n(v)
o.push(A.r(d,D.dHF,B.h,d,d,new A.u(B.m0,d,d,A.p(999),d,d,B.k),d,d,new A.z("boletim-selo-visto-"+v,n),d,E.yf,d,d,d))}else if(j){v=A.n(v)
p=m.j(0.22)
f=A.p(999)
o.push(A.r(d,A.d("Continuar da cena "+(l.b+1),d,d,d,d,d,F.II,d,d,d),B.h,d,d,new A.u(p,d,d,f,d,d,B.k),d,d,new A.z("boletim-selo-retomar-"+v,n),d,E.yf,d,d,d))}v=A.a([A.cs(B.az,o,B.fm,d,4,6),B.aD,A.d(a1.c,d,2,B.x,d,d,A6.Ik,d,d,d)],r)
p=a1.d
if(p.length!==0)B.c.v(v,A.a([B.cB,A.d(p,d,2,B.x,d,d,K.Tx,d,d,d)],r))
v.push(B.ah)
v.push(A.M(A.a([D.bw7,B.bA,new A.bU(1,B.al,A.d(""+B.l.fA(a1.f/60)+" min \xb7 "+u.length+" cenas \xb7 "+C.eea(w,i),d,1,B.x,d,d,A7.mM,d,d,d),d)],r),B.j,d,B.d,B.e,0,d,d))
return A.cK(d,A.r(d,A.M(A.a([q,B.cf,A.Z(A.x(v,B.n,d,B.d,B.e,0,B.i),1),B.O,A.r(d,B.a3N,B.h,d,d,new A.u(m,d,d,d,d,d,B.ad),d,44,d,d,d,d,d,44)],r),B.j,d,B.d,B.e,0,d,d),B.h,d,d,new A.u(B.y,d,s,t,d,d,B.k),d,d,d,B.ce,B.bd,d,d,d),B.G,!1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new C.cPB(this,a1),d,d,d,d,d,d,d,d,d,d,!1,B.aJ)},
bfa(){var w=null,v=C.aYn(),u=J.bO(this.f,new C.cPE()),t=u.$ti.i("eL<1,c>"),s=A.ck(new A.eL(u,new C.cPF(),t),t.i("J.E")),r=C.eLm(s,v)
return new A.ac(w,76,M.fU(!0,w,w,new C.cPG(this,r,v,s),r.length,w,w,w,w,B.E,new C.cPH(),!1),D.f8G)},
A(a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=", hor\xe1rio de Bras\xedlia.",e=A.ab(a4,B.T,x.w).w.a.a>=1024,d=e?56:24,a0=h.gbeF(),a1=h.bfr(a4,e,d),a2=x.p,a3=A.a([h.bfa(),B.a6,h.bfv(),B.bJ],a2)
if(h.y){w=B.ai.j(0.12)
v=A.p(14)
u=A.ah(B.ai.j(0.35),1)
a3.push(A.r(g,A.M(A.a([D.bvu,B.ae,A.Z(A.d("Modo pr\xe9via com as manchetes reais de noticias_juridicas. Aplique docs/sql/boletins_juridicos_schema.sql na base para publicar com narra\xe7\xe3o.",g,g,g,g,g,D.e73,g,g,g),1)],a2),B.j,g,B.d,B.e,0,g,g),B.h,g,g,new A.u(w,g,u,v,g,g,B.k),g,g,g,B.fK,Ac.m8,g,g,g))}if(h.w&&J.bF(h.f))for(t=0;t<3;++t){w=new A.ap(18,18)
a3.push(A.r(g,g,B.h,g,g,new A.u(B.f.j(0.06),g,g,new A.aB(w,w,w,w),g,g,B.k),g,104,g,B.ce,g,g,g,g))}else if(h.x&&J.bF(h.f))a3.push(Ab.e03(a0))
else{w=A.a([],a2)
for(v=h.gaEe(),u=v.length,s=0;s<v.length;v.length===u||(0,A.I)(v),++s)w.push(h.bf3(v[s]))
for(v=h.gaEe(),v=new A.aa(v,new C.cQ1(),A.a0(v).i("aa<1,c>")).dc(0),v=C.eTb(h.ghu(),v),u=v.length,r=x.O,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){q=v[s]
p=C.vd(q)
o=h.e
if(o===$)o=h.e=C.aYn()
n=C.aYn()
m=B.y.j(0.6)
l=new A.ap(18,18)
k=new A.as(p.j(0.45),1,B.D,-1)
j=A.al(B.kB,p,g,g,g,26)
i=A.d(C.dW0(q),g,g,g,g,g,A9.An,g,g,g)
w.push(A.r(g,new A.aU(B.E,B.d,B.e,B.j,g,B.i,g,0,A.a([j,B.U,new A.aO(1,B.P,A.x(A.a([i,A.d(o===n?"Ainda n\xe3o saiu hoje. Ele chega todo dia \xe0s "+C.b__(q)+f:"Sem boletim neste dia. Ele sai todo dia \xe0s "+C.b__(q)+f,g,g,g,g,g,K.Tx,g,g,g)],a2),B.n,g,B.d,B.e,0,B.i),g)],a2),g),B.h,g,g,new A.u(m,g,new A.br(k,k,k,k),new A.aB(l,l,l,l),g,g,B.k),g,g,new A.z("boletins-faltando-"+q,r),B.ce,B.bd,g,g,g))}B.c.v(a3,w)}return A.r(g,Aa.e2W(A.bn(!0,g,A.a([a1,new A.B(new A.O(d,20,d,0),A.x(a3,B.n,g,B.d,B.e,0,B.i),g)],a2),g,g,B.uk,g,g,B.B,!1),a0),B.h,B.L,g,g,g,g,g,g,g,g,g,g)}}
C.ajh.prototype={
K(){var w=x.S
return new C.aji(A.pe(),A.pe(),A.pe(),A.au(w),A.H(w,x.i),A.H(w,w),null,null)}}
C.aji.prototype={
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
gOl(){var w=this.a.c.w
return w.length===0?null:w[this.as]},
aKj(d){var w,v,u=this
if(d!=null)u.x=d
if(!u.x||u.z||!u.y||!u.ax)u.gHZ().aX(0)
else{w=u.gHZ()
v=w.r
if(!(v!=null&&v.a!=null)){v=w.x
v===$&&A.f()
v=v<1}else v=!1
if(v)w.cg(0)}},
S5(){return this.aKj(null)},
agM(d,e){return A.dm(this.gHZ(),new C.cu8(this,e),d,null)},
agL(d){return this.agM(d,1)},
bnZ(d){if(this.z)return d
return A.kD(new C.cu7(),d,B.aC,B.nn,new A.z("boletim-entrada-cena-"+this.as,x.O),new A.aZ(0,1,x.t),x.Z)},
b6(){var w,v=this
v.bL()
w=v.c
w.toString
v.y=A.m9(w).a
w=v.c
w.toString
v.z=A.ab(w,B.aw,x.w).w.ax
v.S5()},
aiL(d){var w,v,u,t=this
if(d)t.at.E(0,t.as)
w=t.a.c.w.length
v=t.at
u=C.dUV(v,w)
C.a3l(new C.qT(A.n(t.a.c.a),t.as,w,A.ck(v,x.S),u,new A.aL(Date.now(),0,!1)))},
bJj(){return this.aiL(!1)},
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
t.CW=new A.dW(w,w.$ti.i("dW<1>")).cP(new C.cun(t))
t.yl()
t.Oh()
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
return A.b(n.MC("https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/news-bg.mp3"),$async$yl)
case 6:w=7
return A.b(n.jV(B.Go),$async$yl)
case 7:s.ay=!0
w=8
return A.b(s.qv(),$async$yl)
case 8:u=1
w=5
break
case 3:u=2
l=t.pop()
r=A.a1(l)
q=A.ak(l)
w=5
break
case 2:w=1
break
case 5:u=10
n=s.f
w=13
return A.b(n.ask(A.dZ2("assets/audio/swoosh.mp3",null,null)),$async$yl)
case 13:w=14
return A.b(n.hf(0.6),$async$yl)
case 14:s.ch=!0
u=1
w=12
break
case 10:u=9
k=t.pop()
p=A.a1(k)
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
break}n=r.gOl()
m=n==null?null:n.a
q=(m==null?"intro":m)==="norma"?0.06:0.12
t=4
m=r.e
w=7
return A.b(m.hf(q),$async$qv)
case 7:w=r.ax?8:10
break
case 8:w=11
return A.b(m.e4(0),$async$qv)
case 11:w=9
break
case 10:w=12
return A.b(m.dg(0),$async$qv)
case 12:case 9:t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.a1(k)
o=A.ak(k)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$qv,v)},
Ji(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Ji=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!r.ch){w=1
break}t=4
o=r.f
w=7
return A.b(o.fS(0,B.Z),$async$Ji)
case 7:w=8
return A.b(o.hf(0.6),$async$Ji)
case 8:w=9
return A.b(o.e4(0),$async$Ji)
case 9:t=2
w=6
break
case 4:t=3
m=s.pop()
q=A.a1(m)
p=A.ak(m)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Ji,v)},
va(d){return this.bxN(d)},
bxN(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$va=A.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:h=r.db
if(h!=null)h.T(0)
q=r.gOl()
if(q==null){w=1
break}p=++r.cx
k=r.gOl()
h=r.gHZ()
j=k==null?null:k.x
h.e=C.eLH(j==null?0:j)
h.aX(0)
h.sB(0,r.z?1:0)
r.S5()
if(d&&r.as>0&&q.a!=="intro"){r.Ji()
h=r.dx
if(h!=null)h.T(0)
if(r.c!=null)r.l(new C.cua(r))
r.ga4b().lg(0,0)
r.dx=A.cB(L.iE,new C.cub(r))}r.qv()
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
o=A.a1(g)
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
return A.b(h.MC(q.f),$async$va)
case 15:if(!J.A(p,r.cx)){w=1
break}w=16
return A.b(h.fS(0,B.Z),$async$va)
case 16:r.cy=p
w=r.ax?17:18
break
case 17:w=19
return A.b(h.e4(0),$async$va)
case 19:case 18:t=2
w=13
break
case 11:t=10
f=s.pop()
m=A.a1(f)
l=A.ak(f)
h=r.c
if(h!=null){h.a_(x.q).f.aJ(D.dQn)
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
w.db=A.cB(A.cy(0,0,0,0,v<3?8:B.l.ac(v)),new C.ctW(w))},
Zn(d){var w=this
if(d<0||d>=w.a.c.w.length)return
w.l(new C.cuc(w,d))
w.bJj()
w.va(!0)},
Bt(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$Bt=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.gOl()
r.l(new C.cu_(r))
r.S5()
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
q=A.a1(j)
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
return A.b(r.d.e4(0),$async$Bt)
case 19:t=2
w=18
break
case 16:t=15
i=s.pop()
o=A.a1(i)
n=A.ak(i)
w=18
break
case 15:w=2
break
case 18:case 13:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Bt,v)},
Oh(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$Oh=A.h(function(b2,b3){if(b2===1){s.push(b3)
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
return A.b(a0.a0("boletim_likes").aD(0,"scene_index,user_id").a9("boletim_id",q),$async$Oh)
case 7:o=b3
w=8
return A.b(b0.b.a0("boletim_comentarios").aD(0,"scene_index").a9("boletim_id",q),$async$Oh)
case 8:n=b3
b0=x.S
m=A.H(b0,x.i)
for(a0=x.f,a1=J.fn(o,a0),a2=J.aj(a1.a),a1=a1.$ti,a3=new A.fW(a2,a1.i("fW<1>")),a1=a1.c;a3.t();){l=a1.a(a2.gC(a2))
a4=A.c7(J.w(l,"scene_index"))
a5=a4==null?null:B.l.a8(a4)
k=a5==null?0:a5
a6=J.w(m,k)
j=a6==null?D.RP:a6
if(r.dy!=null){a4=J.w(l,"user_id")
a4=a4==null?null:B.b.q(J.a3(a4))
if(a4==null)a4=""
a7=a4===r.dy}else a7=!1
i=a7
a4=j.a
a8=j.b||i
J.bo(m,k,new A.SZ(a4+1,a8))}h=A.H(b0,b0)
for(b0=J.fn(n,a0),a0=J.aj(b0.a),b0=b0.$ti,a1=new A.fW(a0,b0.i("fW<1>")),b0=b0.c;a1.t();){g=b0.a(a0.gC(a0))
a2=A.c7(J.w(g,"scene_index"))
k=a2==null?null:B.l.a8(a2)
f=k==null?0:k
a2=J.w(h,f)
if(a2==null)a2=0
J.bo(h,f,a2+1)}if(r.c!=null)r.l(new C.cu6(r,m,h))
t=2
w=6
break
case 4:t=3
b1=s.pop()
e=A.a1(b1)
d=A.ak(b1)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Oh,v)},
Nt(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$Nt=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:k=r.fr.h(0,r.as)
j=k==null?D.RP:k
i=r.a.c
if(i.z){r.l(new C.ctX(r,j))
w=1
break}if(r.dy==null){r.c.a_(x.q).f.aJ(D.dPK)
w=1
break}i=i.a
q=A.n(i==null?"":i)
r.l(new C.ctY(r,j))
t=4
w=j.b?7:9
break
case 7:i=$.b_().b
i===$&&A.f()
i=i.a0("boletim_likes").hj(0).a9("boletim_id",q).a9("scene_index",r.as)
n=r.dy
n.toString
w=10
return A.b(i.a9("user_id",n),$async$Nt)
case 10:w=8
break
case 9:i=$.b_().b
i===$&&A.f()
i=i.a0("boletim_likes")
n=r.as
m=r.dy
m.toString
w=11
return A.b(i.eu(0,A.a5(["boletim_id",q,"scene_index",n,"user_id",m],x.N,x.C)),$async$Nt)
case 11:case 8:t=2
w=6
break
case 4:t=3
h=s.pop()
p=A.a1(h)
o=A.ak(h)
if(r.c!=null){r.l(new C.ctZ(r,j))
r.c.a_(x.q).f.aJ(D.dQ6)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Nt,v)},
N9(d){return this.b9c(d)},
b9c(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$N9=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(!B.b.O(d,"http")){r.c.a_(x.q).f.aJ(D.dQg)
w=1
break}q=A.jA(d)
if(q==null){w=1
break}t=4
w=7
return A.b(A.iX(q,B.ra,null),$async$N9)
case 7:t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.a1(m)
o=A.ak(m)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$N9,v)},
beD(){var w,v=this,u=null
if(v.a.c.z){v.c.a_(x.q).f.aJ(D.dQ9)
return}w=v.c
w.toString
A.dk(B.y,u,new C.ctU(v),u,w,!0,!0,!0,T.dA,u,u,!1,!1,x.H)},
bf5(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d=a0.r
d=B.b.O(d,"http")?d:y.e
w=C.eFg(a0.y)
v=C.x4(f.a.c.x)
u=C.vd(v)
t=f.a.c.w
s=new A.R(t,new C.cu1(),A.a0(t).i("R<1>")).gD(0)
r=B.c.cf(f.a.c.w,0,new C.cu2())
q=B.l.ah(r,60)
p=B.l.ac(B.l.a4(r,60))
o=q>0?""+q+"m "+B.b.aN(B.m.n(p),2,"0")+"s":""+p+"s"
t=a0.a
if(t==="intro"&&f.as===0){t=A.p(999)
t=A.r(e,A.d(C.dW0(v).toUpperCase(),e,e,e,e,e,A.af(e,e,B.f,e,e,e,e,e,e,e,e,11,e,e,B.Y,e,e,!0,e,3,e,e,e,e,e,e),e,e,e),B.h,e,e,new A.u(u,e,e,t,e,e,B.k),e,e,e,e,U.y5,e,e,e)
n=A.en(f.a.c.b+"T12:00:00")
if(n==null)n=new A.aL(Date.now(),0,!1)
m=B.b.aN(B.m.n(A.d9(n)),2,"0")
l=B.jm[A.cA(n)-1]
m=A.d(m+" de "+l+" de "+A.cH(n),e,e,e,e,e,A.af(e,e,B.f,e,e,e,e,e,e,e,e,a2?44:30,e,e,B.q,e,1.05,!0,e,e,e,e,e,e,e,e),B.I,e,e)
l=a2?17:15
l=A.d(a0.e,e,e,e,e,e,A.af(e,e,B.f.j(0.86),e,e,e,e,e,e,e,e,l,e,e,B.q,e,1.45,!0,e,e,e,e,e,e,e,e),B.I,e,e)
k=u.j(0.85)
j=A.p(999)
i=x.p
return A.aR(A.dz(A.x(A.a([B.aI,t,B.a6,m,B.z,new A.b2(D.aHv,l,e),B.aI,A.r(e,A.M(A.a([D.bs8,B.aL,A.d(o+" \xb7 "+C.eea(v,s),e,e,e,e,e,B.hU,e,e,e)],i),B.j,e,B.d,B.F,0,e,e),B.h,e,e,new A.u(k,e,e,j,e,e,B.k),e,e,e,e,B.lm,e,e,e)],i),B.j,e,B.d,B.F,0,B.i),e,B.G,e,D.b5K,e,e,!1,B.B),e,e,e)}m=x.p
l=A.a([],m)
if(t==="norma"){t=A.a([],m)
k=a0.c
if(k.length!==0){j=A.p(999)
t.push(A.r(e,A.d(k.toUpperCase(),e,e,e,e,e,D.dW_,e,e,e),B.h,e,e,new A.u(a1,e,e,j,e,e,B.k),e,e,e,e,B.fL,e,e,e))}if(w!=null){k=B.f.j(0.16)
j=A.p(999)
B.c.v(t,A.a([B.O,A.cK(e,A.r(e,A.d("via "+w,e,e,e,e,e,D.e_l,e,e,e),B.h,e,e,new A.u(k,e,e,j,e,e,B.k),e,e,e,e,B.fL,e,e,e),B.G,!1,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new C.cu3(f,a0),e,e,e,e,e,e,e,e,e,e,!1,B.aJ)],m))}B.c.v(l,A.a([A.M(t,B.j,e,B.d,B.e,0,e,e),B.a6],m))}l.push(A.d(a0.d,e,e,e,e,e,A.af(e,e,B.f,e,e,e,e,e,e,e,e,a2?38:25,e,e,B.q,e,1.15,!0,e,e,e,e,e,e,e,e),e,e,e))
l.push(B.X)
t=a2?17:14.5
l.push(A.d(a0.e,e,e,e,e,e,A.af(e,e,B.f.j(0.88),e,e,e,e,e,e,e,e,t,e,e,B.q,e,1.5,!0,e,e,e,e,e,e,e,e),e,e,e))
h=A.x(l,B.n,e,B.d,B.F,0,B.i)
l=f.c
l.toString
l=A.ab(l,B.T,x.w).w
t=a2?0.44:0.38
k=f.z?B.Z:B.nn
j=f.as
k=A.a([A.Bs(f.gaKi(),new A.hn(A.Ze(f.agL(A.hF(d,B.w,960,new C.cu4(),B.aV,!0,e,e,e,e,e,B.cj,e)),new A.z("boletim-cena-imagem-"+j+"-"+d,x.O)),k,e,B.aC,B.hI,A.zk(),new C.cu5(),e)),new A.co(new A.u(e,e,e,e,e,new A.aY(B.b4,B.aT,B.Q,A.a([B.C.j(0.42),B.J],x.W),e,e),B.k),B.aG,e,e)],m)
j=a2?48:20
i=a2?48:68
g=a2?A.aR(new A.b2(B.j3,new A.bV(B.a8,e,e,h,e),e),e,e,e):h
return A.x(A.a([new A.ac(1/0,l.a.b*t,new A.aN(B.V,e,B.c0,B.v,k,e),D.f4L),A.Z(A.dz(g,e,B.G,e,new A.O(j,18,i,24),e,e,!1,B.B),1)],m),B.av,e,B.d,B.e,0,B.i)},
A(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gOl(),f=g==null,e=f?h:g.w,d=C.e8q(e==null?"#3B82F6":e,B.d8)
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
if(o==null)o=D.RP
n=i.fx.h(0,i.as)
if(n==null)n=0
q=x.p
m=A.a([],q)
if(t)B.c.v(m,A.a([i.agL(A.dQ(C.dV1(v),B.aB,h,1280,h,h,new C.cud(u),!1,B.aY,B.aV,!1,h,D.f6m,h,h,h)),new A.co(new A.u(h,h,h,h,h,new A.aY(B.aT,B.b4,B.Q,A.a([B.C.j(0.38),B.C.j(0.55),B.L],x.W),B.dx,h),B.k),B.aG,h,D.f61)],q))
else if(w==="norma"){w=A.a([],q)
if(v==="noticias")w.push(i.agM(A.dQ("assets/images/boletins/fundo-noticiario.webp",B.aB,h,1080,h,h,new C.cue(),!1,B.aY,B.aV,!1,h,D.feq,h,h,h),0.55))
else w.push(A.fC(i.agM(A.hF(r,B.w,720,new C.cuf(),B.aV,!0,h,h,h,h,h,B.cj,h),0.55),h,0.28))
w.push(new A.co(new A.u(h,h,h,h,h,new A.aY(B.aT,B.b4,B.Q,A.a([d.j(0.22),B.C.j(0.85),B.C.j(0.98)],x.W),B.dx,h),B.k),B.aG,h,h))
B.c.v(m,w)}else B.c.v(m,A.a([A.Bs(i.gaKi(),i.agL(A.hF(r,B.w,1080,new C.cug(),B.aV,!0,h,h,h,h,h,B.cj,h))),new A.co(new A.u(h,h,h,h,h,new A.aY(B.aT,B.b4,B.Q,A.a([d.j(0.15),B.C.j(0.55),B.C.j(0.94)],x.W),A3.rf,h),B.k),B.aG,h,h)],q))
e=A.a([A.Z(f?D.aQi:i.bnZ(i.bf5(g,d,e.a.a>=1024)),1)],q)
if(s&&g.f.length===0){f=B.ai.j(0.2)
w=A.p(999)
e.push(A.r(h,D.ea9,B.h,h,h,new A.u(f,h,A.ah(B.k9.j(0.45),1),w,h,h,B.k),h,h,h,D.b4m,W.a_I,h,h,h))}f=i.as>0
w=f?new C.cuh(i):h
w=A.b5(h,h,h,h,A.al(B.a1W,B.f.j(f?1:0.3),h,h,h,30),h,h,w,h,h,h,"Cena anterior",h)
f=A.cK(h,A.r(h,A.al(i.ax?B.nt:B.dO,B.C,h,h,h,32),B.h,h,h,Y.Bt,h,64,h,h,h,h,h,64),B.G,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,i.gbeE(),h,h,h,h,h,h,h,h,h,h,!1,B.aJ)
l=i.as<i.a.c.w.length-1
k=l?new C.cui(i):h
f=A.a([A.M(A.a([w,H.rV,f,H.rV,A.b5(h,h,h,h,A.al(B.yt,B.f.j(l?1:0.3),h,h,h,30),h,h,k,h,h,h,"Pr\xf3xima cena",h)],q),B.j,h,B.am,B.e,0,h,h),B.X,A.d(""+(i.as+1)+" de "+i.a.c.w.length+" \xb7 "+p+"%",h,h,h,h,h,A.af(h,h,B.f.j(0.65),h,h,h,h,h,h,h,h,12,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],q)
if(s&&g.z.length!==0){w=g.z
l=g.Q
l=l.length!==0?" \xb7 "+l:""
B.c.v(f,A.a([B.aa,A.d(w+l+" \xb7 Openverse",h,h,h,h,h,A.af(h,h,B.f.j(0.65),h,h,h,h,h,h,h,h,10.5,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h)],q))}e.push(new A.B(X.MI,A.x(f,B.j,h,B.d,B.e,0,B.i),h))
m.push(A.ch(!0,A.x(e,B.j,h,B.d,B.e,0,B.i),B.W,!1))
f=A.a([B.C.j(0.45),B.J],x.W)
e=A.a([],q)
for(j=0;j<i.a.c.w.length;++j){w=i.as
if(j<w)w=B.f
else w=j===w?B.f.j(0.72):B.f.j(0.35)
l=new A.ap(999,999)
B.c.v(e,A.a([new A.aO(1,B.P,A.r(h,h,B.h,h,h,new A.u(w,h,h,new A.aB(l,l,l,l),h,h,B.k),h,3.5,h,h,h,h,h,h),h),B.bA],q))}w=B.C.j(0.35)
e.push(A.r(h,A.b5(h,h,h,h,G.ea,h,h,new C.cuj(a0),h,h,h,"Fechar boletim",h),B.h,h,h,new A.u(w,h,h,h,h,h,B.ad),h,h,h,h,h,h,h,h))
m.push(A.bf(h,new A.co(new A.u(h,h,h,h,h,new A.aY(B.aT,B.b4,B.Q,f,h,h),B.k),B.aG,A.ch(!1,new A.B(D.b3O,A.M(e,B.j,h,B.d,B.e,0,h,h),h),B.W,!0),D.fc9),h,h,0,0,0,h))
if(s&&g.a!=="intro"){f=o.b
e=f?B.df:B.c7
f=f?B.cu:B.f
f=A.a([new C.a0d(e,f,""+o.a,i.gbbM(),h,h),B.a6,new C.a0d(B.fN,B.f,""+n,i.gbeC(),h,h)],q)
if(g.a==="norma"&&B.b.O(g.y,"http"))B.c.v(f,A.a([B.a6,new C.a0d(N.hp,B.C,"Ver",new C.cuk(i,g),B.f,h)],q))
m.push(A.bf(132,A.x(f,B.j,h,B.d,B.e,0,B.i),h,h,h,12,h,h))}if(i.Q)m.push(new A.e0(!0,A.dm(i.ga4b(),new C.cul(i,u,v),h,h),h))
return A.Ze(new A.aN(B.V,h,B.c0,B.v,m,h),D.f6a)}}
C.a0d.prototype={
A(d){var w=this,v=null,u=w.r
if(u==null)u=B.f.j(0.14)
return A.cK(v,A.x(A.a([A.r(v,A.al(w.c,w.d,v,v,v,21),B.h,v,v,new A.u(u,v,v,v,v,v,B.ad),v,44,v,v,v,v,v,44),B.aa,A.d(w.e,v,v,v,v,v,V.lL,v,v,v)],x.p),B.j,v,B.d,B.e,0,B.i),B.G,!1,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,w.f,v,v,v,v,v,v,v,v,v,v,!1,B.aJ)}}
C.Ta.prototype={
K(){return new C.alc(new A.ci(B.aS,$.aD()),A.a([],x.V))},
bUw(){return this.f.$0()}}
C.alc.prototype={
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
return A.b(o.a0("boletim_comentarios").aD(0,"id,autor_nome,texto,created_at").a9("boletim_id",s.a.c).a9("scene_index",s.a.d).cb(0,"created_at",!1),$async$lx)
case 6:r=e
if(s.c!=null)s.l(new C.cAR(s,r))
u=1
w=5
break
case 3:u=2
m=t.pop()
q=A.a1(m)
p=A.ak(m)
if(s.c!=null)s.l(new C.cAS(s))
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$lx,v)},
NY(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$NY=A.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:f=r.d
e=B.b.q(f.a.a)
if(J.aq(e)===0||r.a.e==null){w=1
break}r.l(new C.cAT(r))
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
return A.b(l.eu(0,A.a5(["boletim_id",i,"scene_index",h,"user_id",k,"autor_nome",p,"texto",e],x.N,x.C)).aD(0,"id,autor_nome,texto,created_at").MJ(0),$async$NY)
case 7:o=a1
f.cc(0,B.bL)
r.a.bUw()
if(r.c!=null)r.l(new C.cAU(r,o))
t=2
w=6
break
case 4:t=3
d=s.pop()
n=A.a1(d)
m=A.ak(d)
if(r.c!=null){r.l(new C.cAV(r))
r.c.a_(x.q).f.aJ(D.dPY)}w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$NY,v)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=x.w,m=A.ab(d,B.fo,n).w
n=A.ab(d,B.T,n).w
w=x.p
v=A.M(A.a([D.b7g,A.b5(o,o,o,o,G.ea,o,o,new C.cAW(d),o,o,o,"Fechar",o)],w),B.j,o,B.d,B.e,0,o,o)
u=A.Dj(B.f.j(0.1),1,o)
if(p.f)t=D.aQ_
else{t=p.e.length
t=t===0?D.aPV:M.fU(!0,o,o,new C.cAX(p),t,o,B.ac,o,o,B.B,new C.cAY(),!1)}t=A.Z(t,1)
s=p.a.e!=null
r=s&&!p.r
s=s?"Escreva um coment\xe1rio\u2026":"Entre para comentar"
q=B.f.j(0.08)
r=A.Z(A.cT(o,B.t,!1,o,!0,B.v,o,A.cW(),p.d,o,o,o,o,o,2,A.eb(o,new A.cb(4,A.p(999),B.A),o,Ae.jM,o,o,o,o,!0,o,o,o,o,o,o,q,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bM,s,o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.G,!0,o,o,!0,r,!1,o,B.aH,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,new C.cAZ(p),o,!1,o,o,!1,o,!0,o,B.ak,o,o,o,o,o,o,o,o,o,o,o,B.bz,!0,B.ag,o,B.aQ,o,o,o,o),1)
s=A.hM(o,B.o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
return new A.B(new A.O(0,0,0,m.f.d),new A.ac(o,n.a.b*0.72,A.x(A.a([new A.B(D.b3T,v,o),u,t,A.ch(!0,new A.B(P.a_E,A.M(A.a([r,B.O,Af.vO(o,D.bth,o,p.a.e!=null&&!p.r?p.gbeG():o,s,"Enviar coment\xe1rio")],w),B.j,o,B.d,B.e,0,o,o),o),B.W,!1)],w),B.j,o,B.d,B.e,0,B.i),o),o)}}
C.ap5.prototype={
bg(){this.bU()
this.bT()
this.fU()},
p(){var w=this,v=w.bP$
if(v!=null)v.W(0,w.gfL())
w.bP$=null
w.a5()}}
C.aXC.prototype={}
var z=a.updateTypes(["C(nJ)","a9<~>()","C(mL)","c(nJ)","mL(V<@,@>)","U(U,nJ)","c(mL)","o(qT,qT)","nJ(V<@,@>)","V<c,@>(nJ)","o(mL,mL)","bK(V<c,qT>)","V<c,@>(mL)","~([C?])","~()","Ta(D)","RZ(V<@,@>)"])
C.dEC.prototype={
$1(d){return d>=0&&d<this.a},
$S:38}
C.bwc.prototype={
$1(d){A.c7(d)
return d==null?null:B.l.a8(d)},
$S:542}
C.dzO.prototype={
$2(d,e){var w,v=e.f
if(v==null)v=A.dg(2000,1,1,0,0,0)
w=d.f
return v.ab(0,w==null?A.dg(2000,1,1,0,0,0):w)},
$S:z+7}
C.dGQ.prototype={
$1(d){return B.b.ab(d,this.a)<=0},
$S:1}
C.dGR.prototype={
$2(d,e){return B.b.ab(e,d)},
$S:61}
C.dNw.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
C.dFh.prototype={
$1(d){return d.a==="norma"&&B.b.O(d.r,"http")},
$S:z+0}
C.dFi.prototype={
$1(d){return d.r},
$S:z+3}
C.bW1.prototype={
$1(d){var w,v,u,t,s,r="imagem_credito",q="tipo",p="tipo_label",o=x.N,n=x.z,m=J.cY(d,o,n),l=C.jc(m.h(0,"kind")),k=l==="intro"||l==="outro"||l==="norma"?l:"norma",j=x.f,i=j.b(m.h(0,r))?J.cY(j.a(m.h(0,r)),o,n):B.bH,h=C.jc(m.h(0,"audio_url")),g=C.jc(m.h(0,"imagem_url"))
o=C.jc(m.h(0,q)).length===0?"generico":C.jc(m.h(0,q))
n=C.jc(m.h(0,p)).length===0?C.jc(m.h(0,q)):C.jc(m.h(0,p))
j=C.jc(m.h(0,"titulo"))
w=C.jc(m.h(0,"texto"))
v=h.length===0?"":A.lt(h)
u=g.length===0?"":A.lt(g)
t=C.jc(m.h(0,"cor_hex")).length===0?"#3B82F6":C.jc(m.h(0,"cor_hex"))
s=A.c7(m.h(0,"duracao_s"))
if(s==null)s=null
if(s==null)s=8
return new C.nJ(k,o,n,j,w,v,u,t,s,C.jc(m.h(0,"url_fonte")),C.jc(i.h(0,"autor")),C.jc(i.h(0,"licenca")))},
$S:z+8}
C.bW2.prototype={
$1(d){return d.aE()},
$S:z+9}
C.cQ_.prototype={
$1(d){var w=this.a
if(d.b===w.gazt())w=w.ghu()==="todos"||d.x===w.ghu()
else w=!1
return w},
$S:z+2}
C.cQ0.prototype={
$2(d,e){return B.m.ab(B.c.cl(B.vv,d.x),B.c.cl(B.vv,e.x))},
$S:z+10}
C.cPR.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.cPQ(w,d))},
$S:z+11}
C.cPQ.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cPS.prototype={
$0(){var w=this.a
w.w=!0
w.x=!1},
$S:0}
C.cPT.prototype={
$0(){var w=this.a,v=J.fn(x.j.a(B.S.bx(0,this.b,null)),x.f)
v=A.eZ(v,new C.cPP(),v.$ti.i("J.E"),x.I)
v=A.G(v,A.N(v).i("J.E"))
w.f=v
w.w=!1},
$S:0}
C.cPP.prototype={
$1(d){return C.e67(J.cY(d,x.N,x.z),"juridico")},
$S:z+4}
C.cPU.prototype={
$1(d){return C.e67(J.cY(d,x.N,x.z),"juridico")},
$S:z+4}
C.cPV.prototype={
$1(d){var w
if(d.c.length!==0)w=d.e!=="sem_leis"||d.x==="juridico"
else w=!1
return w},
$S:z+2}
C.cPW.prototype={
$1(d){return d.aE()},
$S:z+12}
C.cPX.prototype={
$0(){var w=this.a
w.f=this.b
w.x=w.y=w.w=!1},
$S:0}
C.cPY.prototype={
$0(){var w=this.a
w.y=!0
w.f=this.b
w.x=w.w=!1},
$S:0}
C.cPZ.prototype={
$0(){var w=this.a
w.w=!1
w.x=J.bF(w.f)},
$S:0}
C.cPM.prototype={
$1(d){return J.cY(d,x.N,x.z)},
$S:45}
C.cPN.prototype={
$1(d){return C.jc(J.w(d,"titulo")).length>10},
$S:14}
C.cPO.prototype={
$2(d,e){return d+e.x},
$S:z+5}
C.cPr.prototype={
$1(d){var w=this.a
if(w.c!=null)w.awE(this.b,w.a.e,!0)},
$S:5}
C.cPu.prototype={
$3(d,e,f){var w=null,v=this.b
return A.by(w,B.L,new C.ajh(v,J.w(this.a.r,A.n(v.a)),this.c,w),w,w,w)},
$C:"$3",
$R:3,
$S:1348}
C.cPv.prototype={
$4(d,e,f,g){var w,v,u,t=null
if(this.a)return g
w=A.dn(B.aC,e,t)
v=x.L
u=x.t
return new A.e6(w,!1,A.hP(A.oO(B.w,new A.aN(B.V,t,B.c0,B.v,A.a([g,new A.e0(!0,A.dm(w,new C.cPt(w),t,t),t)],x.p),t),t,new A.b1(w,new A.aZ(0.94,1,u),u.i("b1<bu.T>"))),new A.b1(w,new A.aZ(D.ddk,B.N,v),v.i("b1<bu.T>")),t,!0),t)},
$C:"$4",
$R:4,
$S:178}
C.cPt.prototype={
$2(d,e){var w=null
return new A.co(new A.u(w,w,w,w,w,new A.kx(B.w,0.5,B.Q,w,0,A.a([B.f.j(0.28*(1-this.a.gB(0))),B.J],x.W),w,w),B.k),B.aG,w,D.f5y)},
$S:346}
C.cPw.prototype={
$1(d){var w=0,v=A.l(x.a),u=this,t,s
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(C.Ud(),$async$$1)
case 2:t=f
s=u.a
if(s.c!=null)s.l(new C.cPs(s,t))
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:244}
C.cPs.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cPI.prototype={
$3(d,e,f){return D.b_Z},
$S:108}
C.cPJ.prototype={
$0(){return A.ny(this.a,null)},
$S:0}
C.cPL.prototype={
$0(){var w=this.a,v=this.b
if(w.ghu()===v.a)return
w.l(new C.cPK(w,v))},
$S:0}
C.cPK.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.cPx.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.cPy.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.cPz.prototype={
$1(d){return d.w},
$S:z+3}
C.cPB.prototype={
$0(){return this.a.beB(this.b)},
$S:0}
C.cPA.prototype={
$3(d,e,f){var w=null
return A.dQ(C.dV1(this.a.x),B.w,w,276,w,w,w,!1,B.aY,B.aV,!1,w,w,w,w,w)},
$S:337}
C.cPE.prototype={
$1(d){return d.e!=="sem_leis"},
$S:z+2}
C.cPF.prototype={
$1(d){return d.b},
$S:z+6}
C.cPH.prototype={
$2(d,e){return B.O},
$S:11}
C.cPG.prototype={
$2(d,e){var w,v,u,t,s,r,q=this,p=null,o=q.b[e],n=A.en(o+"T12:00:00"),m=q.a,l=o===m.gazt(),k=o===q.c
if(l)w=C.vd(m.ghu()==="todos"?"noticias":m.ghu())
else w=B.y
v=A.p(16)
u=k?B.f.j(0.75):B.f.j(0.1)
u=A.ah(u,k?1.6:1)
if(k)t="HOJE"
else t=n==null?"":D.aeN[A.ng(n)-1].toUpperCase()
t=A.d(t,p,1,p,p,p,A.af(p,p,l?B.f:B.a2,p,p,p,p,p,p,p,p,10,p,p,B.Y,p,p,!0,p,0.8,p,p,p,p,p,p),p,p,p)
s=A.d(n==null?o:""+A.d9(n),p,1,p,p,p,D.dVe,p,p,p)
if(q.d.k(0,o))r=l?B.f:I.kh
else r=B.J
return A.cK(p,A.r(p,A.x(A.a([t,s,A.r(p,p,B.h,p,p,new A.u(r,p,p,p,p,p,B.ad),p,6,p,p,p,p,p,6)],x.p),B.j,p,B.am,B.e,0,B.i),B.h,p,p,new A.u(w,p,u,v,p,p,B.k),p,p,p,p,A8.Mi,p,p,56),B.G,!1,new A.z("boletins-data-"+o,x.O),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,new C.cPD(m,o),p,p,p,p,p,p,p,p,p,p,!1,B.aJ)},
$S:288}
C.cPD.prototype={
$0(){var w=this.a
return w.l(new C.cPC(w,this.b))},
$S:0}
C.cPC.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cQ1.prototype={
$1(d){return d.x},
$S:z+6}
C.cu8.prototype={
$2(d,e){var w,v,u,t,s=this.a
if(s.z){e.toString
return e}w=s.as
v=s.gHZ()
u=v.x
u===$&&A.f()
u=B.f9.ar(0,B.l.U(u,0,1))*0.12
t=(w&1)===0?1.04+u:1.16-u
return A.hQ(C.eIM(s.as,v.x),e,D.fbM,1+(t-1)*this.b,null,null)},
$S:75}
C.cu7.prototype={
$3(d,e,f){return A.fC(A.hz(f,new A.v(0,(1-e)*18)),null,e)},
$S:74}
C.cun.prototype={
$1(d){var w,v
if(d.b===B.mD){w=this.a
w=w.cy===w.cx}else w=!1
if(w){w=this.a
w.cy=-1
w.aiL(!0)
v=w.as
if(v<w.a.c.w.length-1)w.Zn(v+1)
else if(w.c!=null){w.l(new C.cum(w))
w.S5()
w.qv()}}},
$S:183}
C.cum.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cua.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.cub.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cu9(w))},
$S:0}
C.cu9.prototype={
$0(){return this.a.Q=!1},
$S:0}
C.ctW.prototype={
$0(){var w,v=this.a
if(v.c==null||!v.ax)return
v.aiL(!0)
w=v.as+1
if(w<v.a.c.w.length)v.Zn(w)
else{v.l(new C.ctV(v))
v.qv()}},
$S:0}
C.ctV.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cuc.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cu_.prototype={
$0(){var w=this.a
return w.ax=!w.ax},
$S:0}
C.cu6.prototype={
$0(){var w=this.a,v=w.fr
v.a6(0)
v.v(0,this.b)
w=w.fx
w.a6(0)
w.v(0,this.c)},
$S:0}
C.ctX.prototype={
$0(){var w=this.a,v=w.as,u=this.b,t=u.b
u=u.a
u=t?u-1:u+1
w.fr.m(0,v,new A.SZ(u,!t))},
$S:0}
C.ctY.prototype={
$0(){var w=this.a,v=w.as,u=this.b,t=u.b
u=u.a
u=t?u-1:u+1
w.fr.m(0,v,new A.SZ(u,!t))},
$S:0}
C.ctZ.prototype={
$0(){var w=this.a,v=this.b
w.fr.m(0,w.as,v)
return v},
$S:0}
C.ctU.prototype={
$1(d){var w=this.a,v=w.a.c.a
return new C.Ta(A.n(v==null?"":v),w.as,w.dy,new C.ctT(w),null)},
$S:z+15}
C.ctT.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.ctS(w))},
$S:0}
C.ctS.prototype={
$0(){var w,v=this.a,u=v.fx
v=v.as
w=u.h(0,v)
u.m(0,v,(w==null?0:w)+1)},
$S:0}
C.cu1.prototype={
$1(d){return d.a==="norma"},
$S:z+0}
C.cu2.prototype={
$2(d,e){var w=e.x
return d+(w<=0?8:w)},
$S:z+5}
C.cu3.prototype={
$0(){return this.a.N9(this.b.y)},
$S:0}
C.cu5.prototype={
$2(d,e){var w=A.G(e,x.m)
if(d!=null)w.push(d)
return new A.aN(B.V,null,B.c0,B.v,w,null)},
$S:546}
C.cu4.prototype={
$3(d,e,f){var w=null
return A.hF(y.e,B.w,960,new C.cu0(),B.aV,!1,w,w,w,w,w,B.cj,w)},
$S:337}
C.cu0.prototype={
$3(d,e,f){var w=null
return A.r(w,w,B.h,D.XM,w,w,w,w,w,w,w,w,w,w)},
$S:42}
C.cud.prototype={
$3(d,e,f){var w=null,v=A.aI(this.a,B.C,0.35)
v.toString
return new A.co(new A.u(w,w,w,w,w,new A.aY(B.aT,B.b4,B.Q,A.a([v,B.L],x.W),w,w),B.k),B.aG,w,w)},
$S:108}
C.cue.prototype={
$3(d,e,f){var w=null
return A.r(w,w,B.h,D.YL,w,w,w,w,w,w,w,w,w,w)},
$S:42}
C.cuf.prototype={
$3(d,e,f){var w=null
return A.r(w,w,B.h,D.YL,w,w,w,w,w,w,w,w,w,w)},
$S:42}
C.cug.prototype={
$3(d,e,f){var w=null
return A.r(w,w,B.h,D.XM,w,w,w,w,w,w,w,w,w,w)},
$S:42}
C.cuh.prototype={
$0(){var w=this.a
return w.Zn(w.as-1)},
$S:0}
C.cui.prototype={
$0(){var w=this.a
return w.Zn(w.as+1)},
$S:0}
C.cuj.prototype={
$0(){return A.ny(this.a,null)},
$S:0}
C.cuk.prototype={
$0(){return this.a.N9(this.b.y)},
$S:0}
C.cul.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a.ga4b().x
r===$&&A.f()
w=D.b_b.ar(0,r)
v=A.ab(d,B.T,x.w).w
if(r<0.3)u=r/0.3
else u=r>0.7?(1-r)/0.3:1
r=this.b
v=A.hz(new A.co(new A.u(s,s,s,s,s,new A.aY(B.a8,B.aB,B.Q,A.a([B.J,r,r,B.J],x.W),D.cx4,s),B.k),B.aG,s,s),new A.v((-1+2*w)*v.a.a,0))
r=B.l.U(u,0,1)
t=x.p
return new A.aN(B.V,s,B.c0,B.v,A.a([v,A.aR(A.fC(A.hQ(B.w,A.x(A.a([A.d(C.eS8(this.c),s,s,s,s,s,A.af(s,s,B.f,s,s,s,s,s,s,s,s,12,s,s,B.Y,s,s,!0,s,4,s,s,s,s,s,s),s,s,s)],t),B.j,s,B.d,B.F,0,B.i),s,0.6+0.4*w,s,s),s,r),s,s,s)],t),s)},
$S:71}
C.cAR.prototype={
$0(){var w=this.a,v=J.fn(this.b,x.f)
v=A.eZ(v,new C.cAQ(),v.$ti.i("J.E"),x.Q)
v=A.G(v,A.N(v).i("J.E"))
w.e=v
w.f=!1},
$S:0}
C.cAQ.prototype={
$1(d){return C.e6d(J.cY(d,x.N,x.z))},
$S:z+16}
C.cAS.prototype={
$0(){return this.a.f=!1},
$S:0}
C.cAT.prototype={
$0(){return this.a.r=!0},
$S:0}
C.cAU.prototype={
$0(){var w=this.a
B.c.ec(w.e,0,C.e6d(J.cY(this.b,x.N,x.z)))
w.r=!1},
$S:0}
C.cAV.prototype={
$0(){return this.a.r=!1},
$S:0}
C.cAW.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.cAY.prototype={
$2(d,e){return B.z},
$S:11}
C.cAX.prototype={
$2(d,e){var w=null,v=this.a.e[e],u=v.b,t=x.p
return A.M(A.a([Q.Nt(B.o.j(0.25),A.d(u[0].toUpperCase(),w,w,w,w,w,S.bT,w,w,w),w,w,w,18),B.ae,A.Z(A.x(A.a([A.d(u,w,w,w,w,w,B.hU,w,w,w),B.aD,A.d(v.c,w,w,w,w,w,D.dUl,w,w,w)],t),B.n,w,B.d,B.e,0,B.i),1)],t),B.n,w,B.d,B.e,0,w,w)},
$S:1353}
C.cAZ.prototype={
$1(d){return this.a.NY()},
$S:3};(function aliases(){var w=C.ap5.prototype
w.b61=w.p})();(function installTearOffs(){var w=a._instance_0u,v=a.installInstanceTearOff
w(C.alZ.prototype,"gbeF","lx",1)
var u
v(u=C.aji.prototype,"gaKi",0,0,null,["$1","$0"],["aKj","S5"],13,0,0)
w(u,"gbeE","Bt",1)
w(u,"gbbM","Nt",1)
w(u,"gbeC","beD",14)
w(C.alc.prototype,"gbeG","NY",1)})();(function inheritance(){var w=a.mixinHard,v=a.mixin,u=a.inheritMany,t=a.inherit
u(A.c0,[C.dEC,C.bwc,C.dGQ,C.dNw,C.dFh,C.dFi,C.bW1,C.bW2,C.cQ_,C.cPR,C.cPP,C.cPU,C.cPV,C.cPW,C.cPM,C.cPN,C.cPr,C.cPu,C.cPv,C.cPw,C.cPI,C.cPx,C.cPy,C.cPz,C.cPA,C.cPE,C.cPF,C.cQ1,C.cu7,C.cun,C.ctU,C.cu1,C.cu4,C.cu0,C.cud,C.cue,C.cuf,C.cug,C.cAQ,C.cAZ])
u(A.Q,[C.qT,C.nJ,C.mL,C.RZ])
u(A.cM,[C.dzO,C.dGR,C.cQ0,C.cPO,C.cPt,C.cPH,C.cPG,C.cu8,C.cu2,C.cu5,C.cul,C.cAY,C.cAX])
u(A.Y,[C.yB,C.ajh,C.Ta])
u(A.a7,[C.aXC,C.ap5,C.alc])
t(C.alZ,C.aXC)
u(A.cm,[C.cPQ,C.cPS,C.cPT,C.cPX,C.cPY,C.cPZ,C.cPs,C.cPJ,C.cPL,C.cPK,C.cPB,C.cPD,C.cPC,C.cum,C.cua,C.cub,C.cu9,C.ctW,C.ctV,C.cuc,C.cu_,C.cu6,C.ctX,C.ctY,C.ctZ,C.ctT,C.ctS,C.cu3,C.cuh,C.cui,C.cuj,C.cuk,C.cAR,C.cAS,C.cAT,C.cAU,C.cAV,C.cAW])
t(C.aji,C.ap5)
t(C.a0d,A.a_)
w(C.ap5,A.iq)
v(C.aXC,A.h0)})()
A.bE(b.typeUniverse,JSON.parse('{"ajh":{"Y":[],"m":[]},"Ta":{"Y":[],"m":[]},"yB":{"Y":[],"m":[]},"alZ":{"a7":["yB"],"h0":[]},"aji":{"a7":["ajh"]},"a0d":{"a_":[],"m":[]},"alc":{"a7":["Ta"]}}'))
var y={h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/capa-noticias.webp",e:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/boletins/lei-padrao.webp"}
var x=(function rtii(){var w=A.K
return{y:w("nJ"),s:w("q<nJ>"),W:w("q<F>"),T:w("q<c>"),p:w("q<m>"),K:w("q<mL>"),V:w("q<RZ>"),X:w("L<mL>"),j:w("L<@>"),l:w("V<c,qT>"),P:w("V<c,@>"),f:w("V<@,@>"),w:w("d7"),a:w("bK"),C:w("Q"),k:w("qT"),i:w("+count,mine(o,C)"),N:w("c"),L:w("aZ<v>"),t:w("aZ<U>"),O:w("z<c>"),Y:w("e2<o>"),m:w("m"),I:w("mL"),Q:w("RZ"),q:w("ff"),Z:w("U"),z:w("@"),S:w("o"),g:w("L<@>?"),u:w("o?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aAO=new A.f1(-0.35,0.25)
D.aAS=new A.f1(-0.35,-0.2)
D.aAT=new A.f1(0.35,0.25)
D.aAX=new A.f1(0.35,-0.2)
D.aGl=new C.nJ("outro","noticia","Encerramento","Encerramento","\xc9 isso por hoje. Toque em qualquer fonte para ler a mat\xe9ria completa.","",y.h,"#DC2626",6,"","","")
D.aHv=new A.ay(0,460,0,1/0)
D.ehZ=new A.E("Seja o primeiro a comentar.",null,B.bM,null,null,null,null,null,null,null,null)
D.aPV=new A.cU(B.w,null,null,D.ehZ,null)
D.e9s=new A.E("Carregando...",null,B.bM,null,null,null,null,null,null,null,null)
D.aQ_=new A.cU(B.w,null,null,D.e9s,null)
D.eln=new A.E("Este boletim ainda n\xe3o tem cenas.",null,B.bz,null,null,null,null,null,null,null,null)
D.aQi=new A.cU(B.w,null,null,D.eln,null)
D.XM=new A.F(1,0.10196078431372549,0.07450980392156863,0.0196078431372549,B.p)
D.YL=new A.F(1,0.0784313725490196,0.06666666666666667,0.043137254901960784,B.p)
D.aVA=new A.F(1,0.21568627450980393,0.2549019607843137,0.3176470588235294,B.p)
D.b_b=new A.ih(0.7,0,0.3,1)
D.aT3=new A.F(1,0.10196078431372549,0.054901960784313725,0.0196078431372549,B.p)
D.cjK=w([B.f6,B.ow,D.aT3],x.W)
D.bYQ=new A.aY(B.oc,B.i0,B.Q,D.cjK,null,null)
D.aK1=new A.u(null,null,null,null,null,D.bYQ,B.k)
D.b_Z=new A.co(D.aK1,B.aG,null,null)
D.b3O=new A.O(16,10,8,14)
D.b3T=new A.O(16,12,8,10)
D.b4m=new A.O(16,6,16,4)
D.b5K=new A.O(24,72,24,16)
D.e8t=new A.E("Coment\xe1rios",null,R.e2,null,null,null,null,null,null,null,null)
D.b7g=new A.aO(1,B.P,D.e8t,null)
D.bs8=new A.a4(B.jg,15,B.f,null,null,null)
D.bp8=new A.ag(983367,"MaterialIcons",!0)
D.bth=new A.a4(D.bp8,18,B.f,null,null,null)
D.boj=new A.ag(61974,"MaterialIcons",!1)
D.buX=new A.a4(D.boj,28,B.a2,null,null,null)
D.bp0=new A.ag(63509,"MaterialIcons",!1)
D.bvu=new A.a4(D.bp0,18,B.bb,null,null,null)
D.bw7=new A.a4(B.jg,13.5,B.a2,null,null,null)
D.cu_=w([],x.s)
D.PW=w([],x.K)
D.cx4=w([0,0.4,0.6,1],A.K("q<U>"))
D.dBu=new A.aG("todos","Todos",A1.yD)
D.dDt=new A.aG("juridico","Leis",B.c_)
D.dBM=new A.aG("noticias","Not\xedcias",B.e9)
D.dBo=new A.aG("concursos","Concursos",B.ch)
D.cEk=w([D.dBu,D.dDt,D.dBM,D.dBo],A.K("q<+(c,c,ag)>"))
D.aeN=w(["seg","ter","qua","qui","sex","s\xe1b","dom"],x.T)
D.ddk=new A.v(0,0.07)
D.RP=new A.SZ(0,!1)
D.brc=new A.a4(A4.em,12,I.kh,null,null,null)
D.aX5=new A.F(1,0.7333333333333333,0.9686274509803922,0.8156862745098039,B.p)
D.e0C=new A.t(!0,D.aX5,null,null,null,null,10.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ec1=new A.E("Visto",null,D.e0C,null,null,null,null,null,null,null,null)
D.cP0=w([D.brc,A5.HO,D.ec1],x.p)
D.dHF=new A.aU(B.E,B.d,B.F,B.j,null,B.i,null,0,D.cP0,null)
D.ehh=new A.E("Entre para curtir.",null,null,null,null,null,null,null,null,null,null)
D.dPK=new A.ef(D.ehh,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.eas=new A.E("N\xe3o foi poss\xedvel enviar o coment\xe1rio.",null,null,null,null,null,null,null,null,null,null)
D.dPY=new A.ef(D.eas,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.edQ=new A.E("N\xe3o foi poss\xedvel salvar a curtida.",null,null,null,null,null,null,null,null,null,null)
D.dQ6=new A.ef(D.edQ,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.emf=new A.E("Coment\xe1rios dispon\xedveis ap\xf3s aplicar o schema na base.",null,null,null,null,null,null,null,null,null,null)
D.dQ9=new A.ef(D.emf,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.eeA=new A.E("Fonte n\xe3o dispon\xedvel para esta cena.",null,null,null,null,null,null,null,null,null,null)
D.dQg=new A.ef(D.eeA,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.e8h=new A.E("O \xe1udio desta cena n\xe3o conseguiu come\xe7ar.",null,null,null,null,null,null,null,null,null,null)
D.dQn=new A.ef(D.e8h,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.dUl=new A.t(!0,B.eY,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVe=new A.t(!0,B.f,null,null,null,null,19,B.ao,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVX=new A.t(!0,B.j6,null,null,null,null,14.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dW_=new A.t(!0,B.f,null,null,null,null,10.5,B.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_l=new A.t(!0,B.f,null,null,null,null,10.5,B.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_q=new A.t(!0,B.a2,null,null,null,null,10.5,B.Y,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_y=new A.t(!0,B.a2,null,null,null,null,12,null,B.bx,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e73=new A.t(!0,B.bs,null,null,null,null,12,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1L=new A.t(!0,B.Ye,null,null,null,null,11.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ea9=new A.E("Esta cena est\xe1 sem narra\xe7\xe3o. O texto segue na tela e avan\xe7a sozinho.",null,D.e1L,B.I,null,null,null,null,null,null,null)
D.f4L=new A.z("boletim-cena-imagem-topo",x.O)
D.f5n=new A.z("boletins-capa-hero",x.O)
D.f5y=new A.z("boletim-entrada-luz",x.O)
D.f61=new A.z("boletim-abertura-gradiente-tipo",x.O)
D.f6a=new A.z("boletim-player-tela-toda",x.O)
D.f6m=new A.z("boletim-abertura-capa-tipo",x.O)
D.f8G=new A.z("boletins-faixa-datas",x.O)
D.fbM=new A.z("boletim-ken-burns",x.O)
D.fc9=new A.z("boletim-progresso-sobre-imagem",x.O)
D.fch=new A.z("boletins-painel-onda",x.O)
D.fdd=new A.z("boletins-capa-efeito-laranja-embaixo",x.O)
D.fej=new A.z("boletins-selo-horario",x.O)
D.feq=new A.z("boletim-fundo-noticiario",x.O)})()};
(a=>{a["b3gzst/yQfyXNLyPWT+Fsv8ciCg="]=a.current})($__dart_deferred_initializers__);