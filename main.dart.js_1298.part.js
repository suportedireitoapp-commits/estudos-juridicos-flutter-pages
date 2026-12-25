((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,D,C,S,T,U,O,V,K,N,W,X,Y,Z,A_,A0,A1,A2,P,B={axk:function axk(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},awn:function awn(d,e){this.c=d
this.a=e},bhU:function bhU(d,e){this.a=d
this.b=e},bhT:function bhT(d,e){this.a=d
this.b=e},axl:function axl(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},aEH:function aEH(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},bS7:function bS7(){},bS6:function bS6(d){this.a=d},
Cu(d){var x,w,v=A.zf.h(0,d)
if(v==null)return null
for(x=0;x<13;++x){w=A.a6E[x]
if(w.a===v)return w}return null},
dW6(d){var x=y.k
x=D.G(new D.R(A.a8o,new B.dLw(d),x),x.i("J.E"))
C.c.b9(x,new B.dLx())
return x},
Mz(d,e){var x,w
for(x=0;x<100;++x){w=A.a8o[x]
if(w.a===d&&w.b===e)return w}return null},
aqI(d){var x,w={}
w.a=d.toLowerCase()
A.cTs.aV(0,new B.dKN(w))
w=w.a
x=D.T("[^a-z0-9]+",!0,!1,!1,!1)
return C.b.q(D.a6(w,x," "))},
eO8(d,e){var x,w=y.V,v=new D.R(D.a(B.aqI(e).split(" "),w),new B.dJ0(),y.B)
if(!v.gS(0).t())return!0
w=D.a([d.b,d.c,d.d],w)
C.c.v(w,d.r)
x=B.aqI(C.c.a3(w," "))
return v.cG(0,new B.dJ1(x,D.a6(x," ","")))},
eKp(d){var x,w,v=d.a
if(v==="cf88")return"codigos"
x=d.e
if(x==="constituicao")return"constituicoes-antigas"
if(x==="codigo")return"codigos"
if(x==="oab")return"oab"
if(x==="estatuto"||C.b.O(d.b,"Estatuto"))return"estatutos"
if(C.Sj.k(0,v))return"leis-penais"
w=d.d
x=D.T("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(x.b.test(w))return"complementares"
if(C.b.O(w,"Decreto-Lei"))return"decretos-leis"
x=D.T("^Decreto\\b",!0,!1,!1,!1)
if(x.b.test(w))return"decretos"
if(!C.b.k(w,"Medida Provis\xf3ria")){x=D.T("^MP\\b",!0,!1,!1,!1)
x=x.b.test(w)}else x=!0
if(x)return"medidas-provisorias"
if(C.Sk.k(0,v))return"leis-especiais"
return"ordinarias"},
a3r(d){var x=y.c,w=D.G(new D.R(A.aae,new B.dJ4(d),x),x.i("J.E"))
return w},
eDW(d){var x,w,v
if(d==null)x=null
else{w=J.a3(d)
w=D.a6(w,"#","")
x=w}if(x==null)x=""
v=D.b7(x,16)
if(v==null||x.length!==6)return M.Lk
return D.d8((v|4278190080)>>>0)},
dRd(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l="pilula_id"
if(!y.f.b(d))return m
x=new B.buh(d)
if(J.aq(x.$1(l))===0)return m
w=J.P(d)
v=w.h(d,"criado_em")
if(v==null)v=w.h(d,"ultimo_acesso_em")
u=x.$1(l)
t=x.$1("lei_id")
s=x.$1("lei_nome")
r=x.$1("artigo_numero")
q=x.$1("artigo_rotulo")
x=x.$1("titulo")
p=B.eDW(w.h(d,"cor"))
o=w.h(d,"duracao")
o=o==null?m:J.a3(o)
w=w.h(d,"audio_url")
w=w==null?m:J.a3(w)
n=v==null?m:J.a3(v)
return new B.lG(u,t,s,r,q,x,p,o,w,D.en(n==null?"":n))},
ex_(d){return new B.KP(d,null)},
dx8(d,e,f,g,h,i,j,k){return D.ad(d,!1).ai(D.bk(new B.dxd(e,k,g,h,f,i,j),new D.fu("atalho-"+e,null),y.H))},
e9H(d){var x,w,v,u,t,s
for(x=d.toLowerCase().split(""),w=x.length,v=0,u="";v<w;++v){t=x[v]
s=C.nE.h(0,t)
u+=s==null?t:s}return u.charCodeAt(0)==0?u:u},
Ti:function Ti(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aTF:function aTF(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cI9:function cI9(d){this.a=d},
cIa:function cIa(d){this.a=d},
cIm:function cIm(d){this.a=d},
cHZ:function cHZ(d,e){this.a=d
this.b=e},
cIb:function cIb(d){this.a=d},
cI_:function cI_(d){this.a=d},
cIo:function cIo(d,e){this.a=d
this.b=e},
cHY:function cHY(d,e){this.a=d
this.b=e},
bJ:function bJ(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cv:function cv(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
oe:function oe(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cC:function cC(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dLw:function dLw(d){this.a=d},
dLx:function dLx(){},
dKN:function dKN(d){this.a=d},
dJ0:function dJ0(){},
dJ1:function dJ1(d,e){this.a=d
this.b=e},
dJ4:function dJ4(d){this.a=d},
oj:function oj(d,e){this.a=d
this.b=e},
lG:function lG(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
buh:function buh(d){this.a=d},
bui:function bui(){},
bum:function bum(d){this.a=d},
buj:function buj(){},
buk:function buk(d){this.a=d},
bul:function bul(d){this.a=d},
bun:function bun(d){this.a=d},
vp:function vp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=g},
KP:function KP(d,e){this.e=d
this.a=e},
amH:function amH(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=$
_.w=""
_.x=null
_.y=""
_.z=60
_.Q=g
_.as=!1
_.at=h
_.ax=i
_.c=_.a=_.cx=_.CW=_.ch=_.ay=null},
dg4:function dg4(d,e){this.a=d
this.b=e},
dg5:function dg5(d,e){this.a=d
this.b=e},
dg0:function dg0(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dgn:function dgn(d){this.a=d},
dfY:function dfY(d){this.a=d},
dfZ:function dfZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dgx:function dgx(d){this.a=d},
dgy:function dgy(d){this.a=d},
dgw:function dgw(d,e){this.a=d
this.b=e},
dfX:function dfX(d){this.a=d},
dfW:function dfW(d,e){this.a=d
this.b=e},
dfR:function dfR(d,e,f){this.a=d
this.b=e
this.c=f},
dfS:function dfS(d,e){this.a=d
this.b=e},
dg3:function dg3(){},
dgz:function dgz(d){this.a=d},
dg_:function dg_(d,e){this.a=d
this.b=e},
dg1:function dg1(d,e){this.a=d
this.b=e},
dg2:function dg2(d){this.a=d},
dgA:function dgA(d){this.a=d},
dgt:function dgt(d){this.a=d},
dgu:function dgu(d){this.a=d},
dgv:function dgv(d){this.a=d},
dgs:function dgs(d){this.a=d},
dfP:function dfP(d,e,f){this.a=d
this.b=e
this.c=f},
dfQ:function dfQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dfO:function dfO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dfE:function dfE(d,e){this.a=d
this.b=e},
dfF:function dfF(d,e){this.a=d
this.b=e},
dfG:function dfG(d,e){this.a=d
this.b=e},
dfH:function dfH(){},
dfI:function dfI(){},
dfJ:function dfJ(){},
dfK:function dfK(){},
dfL:function dfL(d){this.a=d},
dfM:function dfM(d){this.a=d},
dfN:function dfN(d){this.a=d},
dfV:function dfV(d,e,f){this.a=d
this.b=e
this.c=f},
dfT:function dfT(d){this.a=d},
dfU:function dfU(d,e){this.a=d
this.b=e},
dge:function dge(d){this.a=d},
dgf:function dgf(d){this.a=d},
dgg:function dgg(d){this.a=d},
dgh:function dgh(d){this.a=d},
dgi:function dgi(d,e){this.a=d
this.b=e},
dgj:function dgj(d){this.a=d},
dgk:function dgk(d,e){this.a=d
this.b=e},
dgm:function dgm(d){this.a=d},
dgc:function dgc(){},
dgl:function dgl(d){this.a=d},
dgd:function dgd(d){this.a=d},
dgp:function dgp(d,e,f){this.a=d
this.b=e
this.c=f},
dgo:function dgo(d,e,f){this.a=d
this.b=e
this.c=f},
dg8:function dg8(d,e){this.a=d
this.b=e},
dga:function dga(d,e,f){this.a=d
this.b=e
this.c=f},
dg9:function dg9(d,e){this.a=d
this.b=e},
dg7:function dg7(d,e){this.a=d
this.b=e},
dgb:function dgb(d){this.a=d},
dg6:function dg6(d){this.a=d},
dgq:function dgq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dgr:function dgr(d,e){this.a=d
this.b=e},
dxd:function dxd(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j}},A,A3,A4,F,I,A5,A6,A7,A8,A9,Aa,Ab,Ac,Ad,Ae,Af,Ag,L,Ah,Ai,Aj,Ak,G,Al,Am,An,Ao,H,Ap,Aq,Ar,As,At,Au,Q,R,M,E
J=c[1]
D=c[0]
C=c[2]
S=c[380]
T=c[419]
U=c[778]
O=c[86]
V=c[180]
K=c[205]
N=c[162]
W=c[300]
X=c[198]
Y=c[211]
Z=c[378]
A_=c[395]
A0=c[614]
A1=c[188]
A2=c[655]
P=c[624]
B=a.updateHolder(c[23],B)
A=c[860]
A3=c[371]
A4=c[773]
F=c[171]
I=c[362]
A5=c[859]
A6=c[397]
A7=c[618]
A8=c[615]
A9=c[434]
Aa=c[414]
Ab=c[830]
Ac=c[426]
Ad=c[245]
Ae=c[522]
Af=c[278]
Ag=c[196]
L=c[227]
Ah=c[187]
Ai=c[176]
Aj=c[276]
Ak=c[454]
G=c[179]
Al=c[813]
Am=c[507]
An=c[277]
Ao=c[445]
H=c[346]
Ap=c[472]
Aq=c[243]
Ar=c[226]
As=c[218]
At=c[350]
Au=c[617]
Q=c[150]
R=c[221]
M=c[376]
E=c[117]
B.axk.prototype={}
B.awn.prototype={
A(d){var x,w=D.ab(d,C.T,y.l).w.a.a
if(w>=1024)x=8
else x=w>=640?6:4
return D.dh(new B.bhU(this,x))}}
B.axl.prototype={}
B.aEH.prototype={
A(d){var x=null
return new D.ac(x,84,Aq.fU(!0,180,x,new B.bS6(this),this.c.length,x,new D.O(0,0,this.e,0),x,x,C.E,new B.bS7(),!1),x)}}
B.Ti.prototype={
K(){return new B.aTF(new D.ci(C.aS,$.aD()))},
gaq(){return this.d}}
B.aTF.prototype={
p(){var x=this.d
x.a1$=$.aD()
x.Y$=0
this.a5()},
A(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=B.e9H(C.b.q(o.e)),l=o.a
if(m.length===0)x=l.w
else{l=l.w
w=D.a0(l).i("R<1>")
x=D.G(new D.R(l,new B.cI9(m),w),w.i("J.E"))}l=o.a
w=l.c
v=y.O
u=y.p
l=D.a([new D.dL(new B.cIa(d),"Voltar",new D.z("voltar-tela-atalho-"+w,v)),C.U,D.al(l.f,l.r,n,n,n,28),C.ae,D.Z(D.d(l.d,n,1,C.x,n,n,C.k1,n,n,n),1)],u)
t=o.a.w.length
if(t!==0)l.push(D.d(""+x.length+" de "+t,n,n,n,n,n,A5.U0,n,n,n))
l=D.M(l,C.j,n,C.d,C.e,0,n,n)
t=o.a
s=D.d(t.e,n,n,n,n,n,A_.IA,n,n,n)
r=t.c
t=t.d
q=o.e.length===0?n:D.b5(n,n,n,n,A.brs,n,new D.z("limpar-busca-tela-atalho-"+r,v),new B.cIb(o),n,n,n,"Limpar busca",n)
p=D.d8(4281217078)
r=D.cT(n,C.t,!1,n,!0,C.v,n,D.cW(),o.d,n,n,n,n,n,2,D.eb(n,new D.cb(4,D.p(16),C.A),n,n,n,n,n,n,!0,new D.cb(4,D.p(16),C.A),n,n,n,n,n,p,!0,n,n,n,n,new D.cb(4,D.p(16),new D.as(o.a.r,1,C.D,-1)),n,n,n,n,n,n,n,n,A0.mJ,"Buscar em "+t,n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,A.bw3,n,n,n,n,n,n,q,n,n,n,n,n,n),C.G,!0,n,n,!0,n,!1,n,C.aH,n,n,n,new D.z("busca-tela-atalho-"+r,v),n,n,n,n,n,1,n,n,!1,"\u2022",n,new B.cIm(o),n,n,n,!1,n,n,!1,n,!0,n,C.ak,n,n,n,n,n,n,n,n,n,n,n,C.bz,!0,C.ag,n,C.aQ,n,C.jY,n,n)
t=x.length
if(t===0){t=o.a
if(t.w.length===0){t=t.x
if(t.length===0)t="Nada aqui ainda."}else t='Nada encontrado para "'+C.b.q(o.e)+'" em '+t.d+". Limpe a busca para ver tudo."
t=new D.B(I.yb,D.d(t,n,n,n,n,n,A6.wy,C.I,n,n),n)}else t=D.jl(!0,n,n,new B.cIo(o,x),t,n,n,n,I.ya,n,n,C.B)
return D.by(n,C.L,D.ch(!0,D.aR(new D.b2(C.j3,D.x(D.a([new D.B(I.uu,l,n),new D.B(I.uw,s,n),new D.B(I.uv,r,n),D.Z(t,1)],u),C.n,n,C.d,C.e,0,C.i),n),n,n,n),C.W,!0),n,n,new D.z("tela-atalho-aprenda-audio-"+w,v))}}
B.bJ.prototype={}
B.cv.prototype={}
B.oe.prototype={}
B.cC.prototype={
gbUK(){var x=this.b,w="Art. "+x
return x<=9?w+"\xba":w},
gaq(){return this.c},
gfn(){return this.d}}
B.oj.prototype={}
B.lG.prototype={
a5J(d){var x=this
return new B.lG(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,d)},
axr(){var x=this
return D.a5(["pilula_id",x.a,"lei_id",x.b,"lei_nome",x.c,"artigo_numero",x.d,"artigo_rotulo",x.e,"titulo",x.f,"cor","#"+C.b.aN(C.m.mM(x.r.J()&16777215,16),6,"0").toUpperCase(),"duracao",x.w,"audio_url",x.x],y.N,y.z)},
aqC(){var x=D.c9(this.axr(),y.N,y.z),w=this.y
x.m(0,"criado_em",(w==null?new D.aL(Date.now(),0,!1):w).cS().c4())
return x},
aqD(){var x=D.c9(this.axr(),y.N,y.z),w=this.y
x.m(0,"ultimo_acesso_em",(w==null?new D.aL(Date.now(),0,!1):w).cS().c4())
return x},
gaq(){return this.f},
gfn(){return this.w}}
B.bui.prototype={
yr(d){return this.bzY(d)},
bzY(d){var x=0,w=D.l(y.d),v,u=2,t=[],s,r,q,p,o
var $async$yr=D.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return D.b(O.aqC(d),$async$yr)
case 7:s=f
if(s==null||s.length===0){q=D.a([],y.s)
v=q
x=1
break}r=C.S.bx(0,s,null)
if(!y._.b(r)){q=D.a([],y.s)
v=q
x=1
break}q=y.K
q=D.G(new D.e2(J.bB(r,B.ePy(),y.X),q),q.i("J.E"))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
q=D.a([],y.s)
v=q
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return D.j(v,w)
case 2:return D.i(t.at(-1),w)}})
return D.k($async$yr,w)},
Cb(d,e,f){return this.bs3(d,e,f)},
bs3(d,e,f){var x=0,w=D.l(y.H),v=1,u=[],t,s,r,q,p,o,n
var $async$Cb=D.h(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:v=3
t=D.a([],y.t)
for(r=e.length,q=0;q<e.length;e.length===r||(0,D.I)(e),++q){s=e[q]
p=f?s.aqC():s.aqD()
J.be(t,p)}x=6
return D.b(O.U5(d,C.S.bi(t,null)),$async$Cb)
case 6:v=1
x=5
break
case 3:v=2
n=u.pop()
x=5
break
case 2:x=1
break
case 5:return D.j(null,w)
case 1:return D.i(u.at(-1),w)}})
return D.k($async$Cb,w)},
gaed(){var x,w
try{x=$.b_().b
x===$&&D.f()
return x}catch(w){return null}},
h7(){var x=0,w=D.l(y.G),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9
var $async$h7=D.h(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b9=J
x=3
return D.b(Ar.mR("pilulas_favoritos_excluidos_v1",null,null),$async$h7)
case 3:b2=b9.tK(c1)
b9=J
x=4
return D.b(s.yr("pilulas_favoritos_v1"),$async$h7)
case 4:b3=b9.bO(c1,new B.bum(b2))
b4=D.G(b3,b3.$ti.i("J.E"))
b5=b4
x=5
return D.b(s.yr("pilulas_recentes_v1"),$async$h7)
case 5:b6=c1
b7=s.gaed()
b3=b7
if(b3==null)a5=null
else{b3=b3.gaM().e.a
a5=b3==null?null:b3.r}r=a5
if(b7==null||r==null){v=new D.a1P(b5,b6)
x=1
break}u=7
b3=b2,b3=D.dc(b3,b3.r,D.N(b3).c),a6=b3.$ti.c
case 10:if(!b3.t()){x=11
break}a7=b3.d
q=a7==null?a6.a(a7):a7
x=12
return D.b(b7.a0("pilulas_favoritos").hj(0).a9("user_id",r.a).a9("pilula_id",q),$async$h7)
case 12:x=10
break
case 11:x=J.aq(b5)!==0?13:14
break
case 13:b3=b7.a0("pilulas_favoritos")
p=D.a([],y.t)
for(a6=b5,a7=a6.length,a8=y.N,a9=y.z,b0=0;b0<a6.length;a6.length===a7||(0,D.I)(a6),++b0){o=a6[b0]
n=D.H(a8,a9)
J.bo(n,"user_id",r.a)
J.e9(n,o.aqC())
J.be(p,n)}x=15
return D.b(b3.Fm(p,!0,"user_id,pilula_id"),$async$h7)
case 15:case 14:x=J.cf(b6)?16:17
break
case 16:p=b7.a0("pilulas_recentes")
m=D.a([],y.t)
for(n=J.aj(b6),b3=y.N,a6=y.z;n.t();){l=n.gC(n)
k=D.H(b3,a6)
J.bo(k,"user_id",r.a)
J.e9(k,l.aqD())
J.be(m,k)}x=18
return D.b(p.Fm(m,!0,"user_id,pilula_id"),$async$h7)
case 18:case 17:x=19
return D.b(b7.a0("pilulas_favoritos").iI(0).a9("user_id",r.a).cb(0,"created_at",!1).bB(200),$async$h7)
case 19:j=c1
x=20
return D.b(b7.a0("pilulas_recentes").iI(0).a9("user_id",r.a).cb(0,"ultimo_acesso_em",!1).bB(30),$async$h7)
case 20:i=c1
p=y.s
h=D.a([],p)
for(n=J.aj(j);n.t();){g=n.gC(n)
f=B.dRd(s.bAr(g))
e=null
if(f!=null){e=f
if(!J.mk(b2,e.a))J.be(h,e)}}d=s.aEg(b5,h)
a0=D.a([],p)
for(p=J.aj(i);p.t();){a1=p.gC(p)
a2=B.dRd(a1)
a3=null
if(a2!=null){a3=a2
J.be(a0,a3)}}p=s.aEg(b6,a0)
a4=D.c3(p,0,D.cx(30,"count",y.S),D.a0(p).c).bo(0)
x=21
return D.b(s.Cb("pilulas_favoritos_v1",d,!0),$async$h7)
case 21:x=22
return D.b(s.Cb("pilulas_recentes_v1",a4,!1),$async$h7)
case 22:v=new D.a1P(d,a4)
x=1
break
u=2
x=9
break
case 7:u=6
b8=t.pop()
v=new D.a1P(b5,b6)
x=1
break
x=9
break
case 6:x=2
break
case 9:case 1:return D.j(v,w)
case 2:return D.i(t.at(-1),w)}})
return D.k($async$h7,w)},
bAr(d){var x,w,v,u="criado_em"
if(!y.f.b(d))return C.bH
x=y.N
w=y.z
v=J.cV(d)
w=D.c9(v.ms(d,x,w),x,w)
x=v.h(d,"created_at")
w.m(0,u,x==null?v.h(d,u):x)
return w},
aEg(d,e){var x,w,v,u,t,s,r,q,p,o=y.A,n=D.H(y.N,o)
o=D.G(d,o)
C.c.v(o,e)
x=o.length
w=0
for(;w<o.length;o.length===x||(0,D.I)(o),++w){v=o[w]
u=v.a
t=n.h(0,u)
s=!0
if(t!=null){r=v.y
if(r==null)r=D.dg(0,1,1,0,0,0)
q=t.y
if(q==null)q=D.dg(0,1,1,0,0,0)
p=r.a
if(p<=q.gdY())s=p===q.gdY()&&r.b>q.gj8()}if(s)n.m(0,u,v)}o=n.$ti.i("bp<2>")
o=D.G(new D.bp(n,o),o.i("J.E"))
C.c.b9(o,new B.buj())
return o},
zc(d){return this.bUd(d)},
bUd(d){var x=0,w=D.l(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$zc=D.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return D.b(s.yr("pilulas_favoritos_v1"),$async$zc)
case 3:k=f
j=J.cV(k)
i=j.aO(k,new B.buk(d))
h=new D.aL(Date.now(),0,!1)
if(i){j=j.ed(k,new B.bul(d))
o=D.G(j,j.$ti.i("J.E"))}else{j=D.a([d.a5J(h)],y.s)
C.c.v(j,k)
o=j}x=4
return D.b(s.Cb("pilulas_favoritos_v1",o,!0),$async$zc)
case 4:j=d.a
x=5
return D.b(As.MA("pilulas_favoritos_excluidos_v1",j,i),$async$zc)
case 5:r=s.gaed()
n=r
if(n==null)m=null
else{n=n.gaM().e.a
m=n==null?null:n.r}q=m
x=r!=null&&q!=null?6:7
break
case 6:u=9
x=i?12:14
break
case 12:x=15
return D.b(r.a0("pilulas_favoritos").hj(0).a9("user_id",q.a).a9("pilula_id",j),$async$zc)
case 15:x=13
break
case 14:j=r.a0("pilulas_favoritos")
p=D.H(y.N,y.z)
J.bo(p,"user_id",q.a)
J.e9(p,d.a5J(h).aqC())
J.bo(p,"created_at",h.cS().c4())
x=16
return D.b(j.Fm(p,!0,"user_id,pilula_id"),$async$zc)
case 16:case 13:u=2
x=11
break
case 9:u=8
g=t.pop()
x=11
break
case 8:x=2
break
case 11:case 7:v=!i
x=1
break
case 1:return D.j(v,w)
case 2:return D.i(t.at(-1),w)}})
return D.k($async$zc,w)},
F_(d){return this.c9j(d)},
c9j(d){var x=0,w=D.l(y.d),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$F_=D.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=new D.aL(Date.now(),0,!1)
k=D.a([d.a5J(l)],y.s)
i=C.c
h=k
g=J
x=3
return D.b(s.yr("pilulas_recentes_v1"),$async$F_)
case 3:i.v(h,g.bO(f,new B.bun(d)))
o=D.c3(k,0,D.cx(30,"count",y.S),y.A).bo(0)
x=4
return D.b(s.Cb("pilulas_recentes_v1",o,!1),$async$F_)
case 4:r=s.gaed()
k=r
if(k==null)n=null
else{k=k.gaM().e.a
n=k==null?null:k.r}q=n
x=r!=null&&q!=null?5:6
break
case 5:u=8
k=r.a0("pilulas_recentes")
p=D.H(y.N,y.z)
J.bo(p,"user_id",q.a)
J.e9(p,d.a5J(l).aqD())
x=11
return D.b(k.hc(p,"user_id,pilula_id"),$async$F_)
case 11:u=2
x=10
break
case 8:u=7
j=t.pop()
x=10
break
case 7:x=2
break
case 10:case 6:v=o
x=1
break
case 1:return D.j(v,w)
case 2:return D.i(t.at(-1),w)}})
return D.k($async$F_,w)}}
B.vp.prototype={
gnE(){var x=this
return x.c.length===0&&x.b<=9?"Art. "+x.b+"\xba":"Art. "+x.a}}
B.KP.prototype={
K(){var x=null,w=D.i9(0,!0,x,x)
return new B.amH(w,new D.ci(C.aS,$.aD()),D.kf(!0,x,!0,!0,x,x,!1),A.Fq,A.abA,A.abA)}}
B.amH.prototype={
ga2m(){var x=this.r
if(x===$){this.a.toString
x=this.r=new B.bui()}return x},
gt8(){var x=this.ay
return x==null?this.ay=D.H(y.N,y.T):x},
gaLr(){var x,w,v,u,t=this.x,s=t==null?null:B.Cu(t.a)
if(s==null||s.e.length===0)return null
for(t=s.e,x=t.length,w=this.y,v=0;v<x;++v){u=t[v]
if(u.a===w)return u}return C.c.gN(t)},
a2(){var x,w=this
w.a7()
w.a.toString
x=$.cE()
x.af(0,w.gavJ())
w.cx=!0
w.ZN()
w.Oe()
w.a.toString},
p(){var x,w=this
w.aIU(!0)
x=w.cx
if(x===!0){w.a.toString
x=$.cE()
x.W(0,w.gavJ())}w.d.p()
x=w.e
x.a1$=$.aD()
x.Y$=0
w.f.p()
w.a5()},
Ch(d){var x,w
if(Q.dH1(d,"",""))return null
for(x=0;x<138;++x){w=A.aae[x]
if(w.a===d)return w}return null},
ZN(){var x=0,w=D.l(y.H),v,u=this,t
var $async$ZN=D.h(function(d,e){if(d===1)return D.i(e,w)
for(;;)switch(x){case 0:x=3
return D.b(u.ga2m().h7(),$async$ZN)
case 3:t=e
if(u.c==null){x=1
break}u.l(new B.dg4(u,t))
case 1:return D.j(v,w)}})
return D.k($async$ZN,w)},
Oe(){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p
var $async$Oe=D.h(function(d,e){if(d===1)return D.i(e,w)
for(;;)switch(x){case 0:x=3
return D.b(G.qZ("pilulas"),$async$Oe)
case 3:p=e
if(u.c==null){x=1
break}u.l(new B.dg5(u,p))
for(t=J.aj(u.at),s=J.P(p);t.t();){r=t.gC(t).a
q=s.h(p,r)
if((q==null?null:q.c)!==!0)G.j7("pilulas",r,!1,null,!0,null)}case 1:return D.j(v,w)}})
return D.k($async$Oe,w)},
bck(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
l.a.toString
x=$.cE()
w=x.gf0()
if(w==null)return
v=w.a
u=v.split(":")
if(u.length!==2)return
t=l.Ch(u[0])
s=t==null
r=s?k:B.Cu(t.a)
q=D.b7(u[1],k)
if(s||r==null||q==null)return
if(B.Mz(r.a,q)==null)return
l.a.toString
s=x.at
p=s==null?k:C.m.ah(s.a,1000)
if(p==null)p=0
if(p<=0)return
o=C.m.U(C.l.ac(C.m.ah(x.as.a,1000)/p*100),0,100)
n=J.w(l.gt8(),v)
x=n==null
v=x?k:n.b
m=v===!0||o>=95
if((x?k:n.a)===o){v=(x?k:n.b)!==m
x=v}else x=!0
if(x)if(l.c!=null)l.l(new B.dg0(l,w,o,m,n))
l.bLx()},
aIU(d){var x,w,v,u,t,s,r,q=this
q.a.toString
x=$.cE()
w=x.gf0()
if(w==null)return
v=q.gt8()
u=w.a
t=J.w(v,u)
if(t==null)return
s=q.CW
v=q.ch
r=!1
if(!d)if(v===u)if(s!=null){q.a.toString
if(x.r)if(Math.abs(t.a-s)<5)x=!(t.b&&s<95)
else x=r
else x=r}else x=r
else x=r
else x=r
if(x)return
q.ch=u
x=t.a
q.CW=x
G.j7("pilulas",u,!1,t.b,null,x)},
bLx(){return this.aIU(!1)},
af7(d){return J.je(this.at,new B.dgn(d))},
Ix(d){return this.bbv(d)},
bbv(d){var x=0,w=D.l(y.H),v=this,u,t,s,r
var $async$Ix=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:r=v.ga2m()
x=2
return D.b(r.zc(d),$async$Ix)
case 2:x=3
return D.b(r.yr("pilulas_favoritos_v1"),$async$Ix)
case 3:u=f
t=J.je(u,new B.dfY(d))
r=d.a
s=J.w(v.gt8(),r)
if(v.c!=null)v.l(new B.dfZ(v,u,d,s,t))
G.j7("pilulas",r,!1,null,t,null)
return D.j(null,w)}})
return D.k($async$Ix,w)},
ajS(d,e,f){var x=d.a,w=""+e.b
return new B.lG(x+":"+w,x,d.b,w,e.gbUK(),e.c,f,e.d,e.e,null)},
bnJ(d){return this.af7(d.a)},
YP(d){return this.bbI(d)},
bbI(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o
var $async$YP=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:o=d.a.split(":")
if(o.length!==2){x=1
break}t=u.Ch(o[0])
s=t==null
r=s?null:B.Cu(t.a)
q=D.b7(o[1],null)
if(s||r==null||q==null){x=1
break}p=B.Mz(r.a,q)
if(p==null){x=1
break}x=3
return D.b(u.Ix(u.ajS(t,p,r.d)),$async$YP)
case 3:case 1:return D.j(v,w)}})
return D.k($async$YP,w)},
Sk(d,e,f,g){return this.bQ9(d,e,f,g)},
Sj(d,e,f){return this.Sk(d,e,f,!0)},
bQ9(d,a0,a1,a2){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Sk=D.h(function(a3,a4){if(a3===1)return D.i(a4,w)
for(;;)switch(x){case 0:if(a2)G.j7("pilulas",d.a+":"+a1.b,!0,null,null,null)
t=B.dW6(a0.a)
s=C.c.kJ(t,new B.dgx(a1))
r=a0.d
u.ga2m().F_(u.ajS(d,a1,r)).b3(new B.dgy(u),y.H)
u.a.toString
q=$.cE()
p=D.a([],y.I)
for(o=t.length,n=d.b+" \xb7 P\xedlulas",m=d.a,l=m+":",k=0;k<t.length;t.length===o||(0,D.I)(t),++k){j=t[k]
i=j.b
h=""+i
i=i<=9
g="Art. "+h
f=i?g+"\xba":g
e=C.Gr.h(0,m)
if(e==null)e=H.eB
i=i?g+"\xba":g
p.push(new R.j0(l+h,f+" \xb7 "+j.c,n,j.e,r,e,i,j.f,j.r,null,null,null,C.eF,C.ep,null,null,null,null,!1,null,null,!0))}q.aWa(p,s<0?0:s)
r=u.c
if(r==null){x=1
break}u.a.toString
q=$.cE()
x=3
return D.b(D.wY(r,u.gad1(),u.gaf8(),q),$async$Sk)
case 3:case 1:return D.j(v,w)}})
return D.k($async$Sk,w)},
a2a(){var x=0,w=D.l(y.H),v,u=this,t,s,r
var $async$a2a=D.h(function(d,e){if(d===1)return D.i(e,w)
for(;;)switch(x){case 0:t=u.Ch("cp")
s=B.Cu("cp")
r=B.Mz("penal",5)
if(t==null||s==null||r==null){x=1
break}x=3
return D.b(u.Sj(t,s,r),$async$a2a)
case 3:case 1:return D.j(v,w)}})
return D.k($async$a2a,w)},
xx(d){return this.b9H(d)},
b9H(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$xx=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:l=u.Ch(d.b)
if(l==null){x=1
break}t=l.a
s=B.Cu(t)
r=D.b7(d.d,null)
q=s!=null
p=q&&r!=null?B.Mz(s.a,r):null
x=q&&p!=null?3:4
break
case 3:x=5
return D.b(u.yD(l),$async$xx)
case 5:x=u.c!=null?6:7
break
case 6:x=8
return D.b(u.Sj(l,s,p),$async$xx)
case 8:case 7:x=1
break
case 4:q=d.x
x=q!=null&&q.length!==0?9:10
break
case 9:o=d.a
G.j7("pilulas",o,!0,null,null,null)
u.ga2m().F_(d).b3(new B.dfX(u),y.H)
u.a.toString
n=$.cE()
m=d.e
t=C.Gr.h(0,t)
if(t==null)t=H.eB
n.kk(D.a([R.op(null,null,null,d.r,M.f1,null,null,!1,null,null,t,o,!0,null,null,m,d.c+" \xb7 P\xedlulas",C.ep,m+" \xb7 "+d.f,C.eF,null,q)],y.I))
t=u.c
if(t==null){x=1
break}u.a.toString
x=11
return D.b(D.wY(t,u.gad1(),u.gaf8(),n),$async$xx)
case 11:x=1
break
case 10:x=12
return D.b(u.yD(l),$async$xx)
case 12:case 1:return D.j(v,w)}})
return D.k($async$xx,w)},
yD(d){return this.b9q(d)},
b9q(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q
var $async$yD=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:r=d.a
q=B.Cu(r)
u.l(new B.dfR(u,d,q))
if(q==null){x=1
break}x=3
return D.b(u.O7(r),$async$yD)
case 3:t=f
if(u.c!=null){s=u.x
r=(s==null?null:s.a)!==r}else r=!0
if(r){x=1
break}u.l(new B.dfS(u,t))
case 1:return D.j(v,w)}})
return D.k($async$yD,w)},
O7(d){return this.bhu(d)},
bhu(d){var x=0,w=D.l(y.F),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$O7=D.h(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:u=4
x=7
return D.b(D.Mn("",d,""),$async$O7)
case 7:s=a1
r=D.H(y.N,y.D)
q=""
for(i=J.aj(s);i.t();){p=i.gC(i)
h=J.w(p,"numero")
o=C.b.q(D.n(h==null?"":h))
h=J.w(p,"texto")
n=C.b.q(D.n(h==null?"":h))
if(J.aq(o)===0||J.aq(n)===0)continue
h=J.w(p,"capitulo")
m=C.b.q(D.n(h==null?"":h))
if(J.aq(m)!==0)q=m
l=D.T("^(\\d+)(.*)$",!0,!1,!1,!1).br(o)
if(l==null){q=C.c.a3(J.MJ(n,"\n")," \xb7 ")
continue}h=l.b[1]
h.toString
h=D.eW(h,null,null)
g=l.b[2]
g.toString
k=new B.vp(o,h,C.b.q(g),q)
j=J.w(r,o)
if(j!=null)h=j.e.length===0&&J.aq(q)!==0
else h=!0
if(h)J.bo(r,o,k)}i=r
h=D.N(i).i("bp<2>")
i=D.G(new D.bp(i,h),h.i("J.E"))
C.c.b9(i,new B.dg3())
v=i
x=1
break
u=2
x=6
break
case 4:u=3
e=t.pop()
v=A.Fq
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return D.j(v,w)
case 2:return D.i(t.at(-1),w)}})
return D.k($async$O7,w)},
bH2(){var x,w=this
if(w.x!=null)w.l(new B.dgz(w))
else{x=w.c
x.toString
D.ad(x,!1).d7()}},
avy(d){this.l(new B.dg_(this,d))},
gbdi(){var x,w=this,v=w.x,u=v==null?null:B.Cu(v.a),t=w.gaLr()
if(u==null||t==null)return A.Fq
x=B.aqI(w.w)
if(x.length!==0){v=J.bO(w.Q,new B.dg1(u,x))
v=D.G(v,v.$ti.i("J.E"))
return v}v=J.bO(w.Q,new B.dg2(t))
v=D.G(v,v.$ti.i("J.E"))
return v},
A(d){var x,w,v,u,t,s,r=this,q=null,p=D.ab(d,C.T,y.l).w.a.a
if(p>=1024)x=56
else x=p>=640?32:24
r.a.toString
w=$.cE()
v=r.d
u=r.bFx(d,x)
t=r.x==null?r.bkB(d,x):r.bkA(d,x)
s=y.p
t=L.nO(q,v,q,q,D.a([new L.da(u,q),new L.da(D.aR(new D.b2(A2.Wn,new D.B(new D.O(x,0,x,0),t,q),q),q,q,q),q),A.dPh],s))
u=Ah.H2("pilulas",M.Lk,320,new B.dgA(r),r.gaio(),"Digite lei, sigla, artigo ou tema\u2026",v)
v=Ai.a5d(A.fdt,M.Lk,96,v)
r.a.toString
return V.brn(D.by(q,C.L,new D.aN(C.V,q,C.a_,C.v,D.a([t,u,v,D.bf(10,D.ch(!0,D.dQS(q,r.gad1(),r.gaf8(),!0,w),C.W,!1),q,q,0,0,q,q)],s),q),q,q,q),w)},
bFx(d,e){var x,w,v,u,t=this,s=null,r=t.x,q=r==null,p=q?s:B.Cu(r.a),o=p==null,n=o?s:p.d
if(n==null){n=q?s:r.f
x=n}else x=n
if(x==null)x=A.u7
n=q?s:r.b
if(n==null)n="P\xedlulas"
w=!q
v=w?r.d+" \xb7 P\xedlulas em \xe1udio, um artigo por vez":"Um artigo por vez, em \xe1udio curto, para entender hoje e lembrar amanh\xe3."
q=q?C.na:x
u=w&&!o?"Digite o n\xfamero do artigo\u2026":"Digite lei, sigla, artigo ou tema\u2026"
o=w&&!o?"Artigos de "+r.b+" \xb7 busque pelo n\xfamero ou escolha um t\xedtulo":"Busca s\xf3 das P\xedlulas, p\xedlula pronta toca play direto"
w=w?Z.abB:X.a3d(new B.dgs(t),new B.dgt(t),new B.dgu(t),new B.dgv(t))
return Y.IQ(w,t.e,t.f,u,o,"pilulas",x,q,v,"assets/images/pilulas-painel.webp",t.gbc6(),t.gaio(),n,"em \xe1udio")},
N8(d,e){return this.b9b(d,e)},
b9b(d,e){var x=0,w=D.l(y.H),v,u=this,t,s,r
var $async$N8=D.h(function(f,g){if(f===1)return D.i(g,w)
for(;;)switch(x){case 0:x=J.cf(u.Q)?3:5
break
case 3:g=u.Q
x=4
break
case 5:x=6
return D.b(u.O7(d.a),$async$N8)
case 6:case 4:r=g
if(u.c==null){x=1
break}t=D.a([],y.n)
for(s=J.aj(r);s.t();)t.push(new B.dfP(s.gC(s),e,d).$0())
s=u.c
s.toString
x=7
return D.b(D.dk(C.J,null,new B.dfQ(u,d,t,e),null,s,!0,!0,!0,null,null,null,!1,!1,y.H),$async$N8)
case 7:u.Oe()
case 1:return D.j(v,w)}})
return D.k($async$N8,w)},
bH_(d){var x,w,v,u,t,s=null,r=d.split(":")
if(r.length!==2)return s
x=this.Ch(r[0])
w=x==null
v=w?s:B.Cu(x.a)
u=D.b7(r[1],s)
if(w||v==null||u==null)return s
t=B.Mz(v.a,u)
if(t==null)return s
return new D.aG(x,v,t)},
mZ(d){return this.b8m(d)},
b8m(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$mZ=D.h(function(e,a0){if(e===1)return D.i(a0,w)
for(;;)switch(x){case 0:case 3:switch(d){case"alta":x=5
break
case"favoritos":x=6
break
case"recentes":x=7
break
case"desempenho":x=8
break
default:x=4
break}break
case 5:x=9
return D.b(N.Qk("pilulas"),$async$mZ)
case 9:t=a0
s=u.c
if(s==null){x=1
break}r=D.a([],y.Y)
for(q=J.aj(t);q.t();){p=q.gC(q)
o=J.P(p)
n=u.bH_(D.n(o.h(p,"chave")))
m={}
m.a=null
if(n!=null){m.a=n
l=n.c
k=l.b
j="Art. "+k
k=k<=9?j+"\xba":j
r.push(new F.eA(k+" \xb7 "+l.c,n.a.b+" \xb7 "+D.n(o.h(p,"aberturas"))+" aberturas \xb7 "+D.n(o.h(p,"pessoas"))+" alunos",C.dQ,n.b.d,new B.dfE(m,u)))}}x=10
return D.b(B.dx8(s,"pilulas-em-alta",A.u7,"As p\xedlulas mais ouvidas por todos os alunos.",C.dQ,r,"Ainda sem p\xedlulas ouvidas registradas. O ranking nasce das ouvidas de verdade.","Em Alta"),$async$mZ)
case 10:x=4
break
case 6:s=u.c
s.toString
r=D.a([],y.Y)
for(q=J.aj(u.at);q.t();){p=q.gC(q)
o=p.e
m=p.f
l=p.w
k=p.c
l=l==null?k:k+" \xb7 "+l
r.push(new F.eA(o+" \xb7 "+m,l,C.df,p.r,new B.dfF(u,p)))}x=11
return D.b(B.dx8(s,"pilulas-favoritos",A.u7,"P\xedlulas que voc\xea guardou com o cora\xe7\xe3o.",C.c7,r,"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma p\xedlula para guardar aqui.","Favoritos"),$async$mZ)
case 11:x=4
break
case 7:s=u.c
s.toString
r=D.a([],y.Y)
for(q=J.aj(u.ax);q.t();){p=q.gC(q)
o=p.e
m=p.f
l=p.w
k=p.c
l=l==null?k:k+" \xb7 "+l
r.push(new F.eA(o+" \xb7 "+m,l,H.eB,p.r,new B.dfG(u,p)))}x=12
return D.b(B.dx8(s,"pilulas-recentes",A.u7,"O que voc\xea ouviu por \xfaltimo nas P\xedlulas.",C.dY,r,"Nada ouvido ainda. Comece pelos c\xf3digos principais ou pelo Em Alta.","Recentes"),$async$mZ)
case 12:x=4
break
case 8:i=C.c.cf(A.FU,0,new B.dfH())
s=J.bO(J.hm(u.gt8()),new B.dfI())
h=s.gD(s)
s=J.bO(J.hm(u.gt8()),new B.dfJ())
g=s.gD(s)
f=J.kG(J.hm(u.gt8()),0,new B.dfK())
s=u.c
s.toString
r=h===0?"Ou\xe7a uma p\xedlula at\xe9 95% para concluir a primeira.":"Conclu\xedda \xe9 p\xedlula ouvida at\xe9 95% ou mais."
q=g===0?"P\xedlula come\xe7ada e n\xe3o conclu\xedda aparece aqui.":"Continue de onde parou pelos Recentes."
p=J.aq(u.at)
o=J.bF(u.at)?"Toque no cora\xe7\xe3o de uma p\xedlula para guardar.":"P\xedlulas guardadas para ouvir de novo."
m=J.aq(u.ax)
l=J.bF(u.ax)?"O que voc\xea ouvir aparece aqui.":"\xdaltimas p\xedlulas ouvidas."
x=13
return D.b(B.dx8(s,"pilulas-desempenho",A.u7,"Seu avan\xe7o nas P\xedlulas, salvo na sua conta.",C.fg,D.a([new F.eA(""+h+" de 100 p\xedlulas conclu\xeddas",r,At.hO,null,null),new F.eA(""+g+" em andamento",q,H.eB,null,new B.dfL(u)),new F.eA(D.n(f)+" aberturas registradas","Plays das p\xedlulas salvos na sua conta.",C.dw,null,null),new F.eA("100 p\xedlulas prontas","\xc1udio curto de um artigo por vez, nas leis com \xe1rea pronta.",H.eB,null,null),new F.eA(""+i+" leis no cat\xe1logo","C\xf3digos principais primeiro, depois o Explorar Cat\xe1logo.",C.aK,null,null),new F.eA(""+p+" favoritos",o,C.c7,null,new B.dfM(u)),new F.eA(""+m+" recentes",l,C.dY,null,new B.dfN(u))],y.Y),"","Desempenho"),$async$mZ)
case 13:x=4
break
case 4:case 1:return D.j(v,w)}})
return D.k($async$mZ,w)},
auA(d,e){var x=this.c
x.toString
D.ad(x,!1).ai(D.bk(new B.dfV(this,d,e),null,y.z))},
aim(d){var x=null,w=D.a([D.r(x,x,C.h,x,x,new D.u(C.o,x,x,D.p(999),x,x,C.k),x,20,x,x,x,x,x,4),C.O,new D.bU(1,C.al,D.d(d.toUpperCase(),x,x,x,x,x,A.dY8,x,x,x),x)],y.p)
return D.M(w,C.j,x,C.d,C.e,0,x,x)},
bkB(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
if(C.b.q(f.w).length!==0){x=D.a([],y.J)
for(w=0;w<10;++w){v=B.a3r(A.FU[w].a)
C.c.v(x,new D.R(v,new B.dge(f),D.a0(v).i("R<1>")))}v=D.a([],y.o)
for(w=0;w<13;++w){u=A.a6E[w]
for(t=B.dW6(u.a),s=t.length,r=u.c,q=u.b,p=0;p<t.length;t.length===s||(0,D.I)(t),++p){o=t[p]
n=o.b
m=""+n
l="Art. "+m
m=B.aqI((n<=9?l+"\xba":l)+" "+m+" "+o.c+" "+r+" "+q)
l=B.aqI(f.w)
if(D.ds(m,l,0)){n=A.zf.gbV(A.zf)
if(f.Ch(n.h9(n,new B.dgf(u)).a)!=null){n=A.zf.gbV(A.zf)
n=f.Ch(n.h9(n,new B.dgg(u)).a)
n.toString
v.push(new D.aG(n,u,o))}}}}if(x.length===0&&v.length===0){x=D.p(24)
return D.r(e,D.x(D.a([D.al(C.cX,C.f.j(0.4),e,e,e,36),C.z,A.elf,C.aa,D.d("Tente a sigla, o n\xfamero da lei ou outro tema.",e,e,e,e,e,D.af(e,e,C.f.j(0.55),e,e,e,e,e,e,e,e,14,e,e,e,e,e,!0,e,e,e,e,e,e,e,e),e,e,e),C.K,D.fr(A.efy,e,new B.dgh(f),D.hu(e,e,e,e,e,e,e,e,e,C.f,e,T.nR,e,e,new D.bg(D.p(999),C.A),e,e,e,e,e))],y.p),C.j,e,C.d,C.e,0,C.i),C.h,e,e,new D.u(C.y,e,e,x,e,e,C.k),e,e,e,e,Ak.iH,e,e,e)}t=y.p
s=D.a([],t)
if(v.length!==0){r=D.a([f.aim("P\xedlulas prontas, toque para ouvir"),C.z],t)
for(q=v.length,n=y.O,w=0;w<v.length;v.length===q||(0,D.I)(v),++w){m={}
l=v[w]
m.a=m.b=m.c=null
k=m.c=l.a
u=l.b
m.b=u
o=m.a=l.c
l=o.b
j=""+l
i="Art. "+j
C.c.v(r,D.a([new K.ox((l<=9?i+"\xba":i)+" \xb7 "+o.c,k.b+" \xb7 "+o.d,u.d,!0,!1,e,new B.dgi(m,f),e,e,e,e,e,new D.z("pilulas-busca-"+k.a+"-"+j,n),e,e),C.X],t))}r.push(C.a6)
C.c.v(s,r)}if(x.length!==0)C.c.v(s,D.a([f.aim("Leis"),C.z,f.bs0(d,x)],t))
return D.x(s,C.av,e,C.d,C.e,0,C.i)}x=D.a([],y.J)
for(w=0;w<9;++w){h=A.cgF[w]
v=B.a3r("codigos")
C.c.v(x,new D.R(v,new B.dgj(h),D.a0(v).i("R<1>")))}v=f.aim("C\xf3digos principais")
t=D.a([],y.Z)
for(s=x.length,w=0;w<x.length;x.length===s||(0,D.I)(x),++w){k=x[w]
r=k.a
q=A.cZc.h(0,r)
if(q==null)q=k.b
t.push(new B.axk(k.c,q,k.f,new B.dgk(f,k),r==="cp"))}x=D.a([],y.U)
for(w=0;w<10;++w){g=A.aag[w]
s=A.QJ.h(0,g.a)
s.toString
if(B.a3r(s).length!==0)x.push(g)}s=D.H(y.N,y.S)
for(w=0;w<10;++w){r=A.aag[w].a
q=A.QJ.h(0,r)
q.toString
s.m(0,r,B.a3r(q).length)}return D.x(D.a([v,C.K,new B.awn(t,e),C.jz,new D.HV(new B.dgl(f),new B.dgm(f),A.u7,s,x,e)],y.p),C.av,e,C.d,C.e,0,C.i)},
bju(d,e,f,g){var x=D.ab(d,C.T,y.l).w.a.a
if(x>=1280)return g
if(x>=768)return f
return e},
aCx(d,e,f){var x=e.length
return D.nQ(null,C.G,new D.kB(this.bju(d,1,2,2),10,10,1,78),new B.dgp(this,e,f),x,null,null,C.d5,!0)},
bs0(d,e){return this.aCx(d,e,null)},
bkA(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.x,d=e.a,a0=B.Cu(d),a1=g.gaLr()
if(a0==null||a1==null){d=D.p(28)
x=y.p
return D.r(f,D.x(D.a([A.buR,C.K,A.eg7,C.M,new D.b2(C.oj,D.d("As p\xedlulas de "+e.b+" ("+e.d+") est\xe3o em produ\xe7\xe3o, um artigo por vez. Enquanto isso, ou\xe7a o artigo 5\xba do C\xf3digo Penal.",f,f,f,f,f,D.af(f,f,C.f.j(0.6),f,f,f,f,f,f,f,f,14,f,f,f,f,1.55,!0,f,f,f,f,f,f,f,f),C.I,f,f),f),C.bp,D.cs(C.o5,D.a([Ad.d_(A.bwC,f,A.ea3,g.gbFe(),D.bP(C.lZ,f,f,f,f,C.f,f,C.hT,f,f,new D.bg(D.p(999),C.A),f,f,C.c4)),D.fr(A.el4,f,g.gaio(),D.hu(f,f,f,f,f,f,f,f,f,C.f,f,C.hT,f,f,new D.bg(D.p(999),C.A),f,f,f,C.c4,f))],x),C.aM,f,12,12)],x),C.j,f,C.d,C.e,0,C.i),C.h,f,f,new D.u(C.u9,f,f,d,f,f,C.k),f,f,f,f,S.yc,f,f,f)}w=g.gbdi()
v=D.c3(w,0,D.cx(g.z,"count",y.S),D.a0(w).c).bo(0)
x=C.b.q(g.w).length===0
u=B.dW6(a0.a)
t=new D.R(u,new B.dg8(g,e),D.a0(u).i("R<1>")).gD(0)
s=y.O
r=u.length
q=r===0?0:t/r
p=a0.d
o=D.a([],y.v)
for(n=a0.e,m=n.length,l=a1.a,k=0;k<m;++k){j=n[k]
i=j.a===l&&x
o.push(new B.axl(j.b,j.c,j.d,i,new B.dg9(g,j)))}n=y.p
p=D.a([new A1.yb(""+t+" de "+r+" p\xedlulas conclu\xeddas nesta lei",q,p,f,"Estrutura da lei",new B.dga(g,e,a0),new D.z("pilulas-folha-lei-"+d,s),f,new D.z("pilulas-progresso-lei-"+d,s)),C.aI,new K.p_("T\xedtulos",f,C.kz,p,f),C.z,new B.aEH(o,p,a3,f),C.aI,D.d(!x?"Artigos encontrados":a1.b+" \xb7 "+a1.c,f,f,f,f,f,Aa.e2,f,f,f),C.z],n)
if(g.as)p.push(A.b6J)
else if(v.length===0){d=D.p(16)
p.push(D.r(f,D.d("Nenhum artigo com esse n\xfamero em "+e.b+". Confira o n\xfamero e tente de novo.",f,f,f,f,f,D.af(f,f,C.f.j(0.6),f,f,f,f,f,f,f,f,14,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f),C.h,f,f,new D.u(C.y,f,f,d,f,f,C.k),f,f,f,f,C.ak,f,f,f))}else for(h=0;h<v.length;++h)C.c.v(p,D.a([g.bAn(e,a0,v[h]),C.M],n))
if(g.z<w.length)p.push(D.fr(A.ec8,f,new B.dgb(g),D.hu(f,f,C.f.j(0.05),f,f,f,f,f,f,C.f,f,Ap.ip,f,f,new D.bg(D.p(16),C.A),f,f,f,C.c4,f)))
return D.x(p,C.av,f,C.d,C.e,0,C.i)},
bAn(d,e,f){var x,w,v,u,t=this,s=null,r=f.c.length===0?B.Mz(e.a,f.b):s,q=r!=null,p=q?t.ajS(d,r,e.d):s,o=p==null,n=o?s:J.w(t.gt8(),p.a),m=q?f.gnE()+" \xb7 "+r.c:f.gnE()
if(q){x=r.d
w=n==null
if((w?s:n.b)===!0)w=" \xb7 Conclu\xedda"
else{w=w?s:n.a
w=(w==null?0:w)>0?" \xb7 "+n.a+"% ouvido":""}w=x+" \xb7 S\xf3 escutar"+w
x=w}else x=""
w=n==null?s:n.a
w=(w==null?0:w)>0?n.a/100:s
v=q?new B.dgq(t,d,e,r):s
u=o?s:t.af7(p.a)
o=o?s:new B.dgr(t,p)
return K.oy(s,s,!1,e.d,q,u,s,o,v,w,s,x,m,s)}}
var z=a.updateTypes(["C(lG)","C(cC)","C(bJ)","~()","bK(L<lG>)","C(vp)","C(fs)","C(eA)","o(cC,cC)","o(lG,lG)","C(j0)","a9<~>(j0)","a9<~>()","a9<~>(bJ)","~(c)","o(vp,vp)","kQ()","vL(D)","~(kQ)","o(o,oj)","o(o,fs)","~(bJ)","o(bJ,bJ)","C(oj)","Ti(D)","lG?(Q?)"])
B.bhU.prototype={
$2(d,e){var x=this.b,w=Math.min((e.b-12*(x-1))/x,74),v=this.a
return D.nQ(null,C.G,new D.kB(x,12,12,1,w*1.04+36),new B.bhT(v,w),v.c.length,null,null,C.d5,!0)},
$S:127}
B.bhT.prototype={
$2(d,e){var x,w,v=null,u=this.a.c[e],t=D.p(16),s=this.b,r=u.c,q=y.W
r=D.a([r,D.e_(r,-0.28)],q)
x=D.p(16)
w=y.p
q=D.a([D.bf(v,D.r(v,v,C.h,v,v,new D.u(v,v,v,W.JW,v,new D.aY(C.aT,C.b4,C.Q,D.a([C.f.j(0.2),C.J],q),v,v),C.k),v,v,v,v,v,v,v,v),s*0.52,v,0,0,0,v),D.aR(new D.B(C.cw,D.de(C.w,D.d(u.a,v,1,v,v,v,A.e5o,v,v,v),C.h,C.aN),v),v,v,v)],w)
if(u.e)q.push(D.bf(6,D.r(v,A.bqZ,C.h,v,v,Ab.Bt,v,20,v,v,v,v,v,20),v,v,v,6,v,v))
return D.aA(!1,t,!0,D.x(D.a([D.r(v,new D.aN(C.V,v,C.a_,C.v,q,v),C.h,v,v,new D.u(v,v,v,x,A.c7o,new D.aY(C.aO,C.b2,C.Q,r,v,v),C.k),v,s*1.04,v,v,v,v,v,s),C.ah,new D.ac(v,30,D.d(u.b,v,2,C.x,v,v,D.af(v,v,C.f.j(0.8),v,v,v,v,v,v,v,v,11.5,v,v,C.q,v,1.2,!0,v,v,v,v,v,v,v,v),C.I,v,v),v)],w),C.j,v,C.d,C.e,0,C.i),v,!0,v,v,v,v,v,v,v,v,v,v,v,u.d,v,v,v,v,v,v,v)},
$S:208}
B.bS7.prototype={
$2(d,e){return C.ae},
$S:11}
B.bS6.prototype={
$2(d,e){var x,w=null,v=this.a,u=v.c[e],t=D.p(16),s=u.d
if(s){v=v.d
v=new D.aY(C.aO,C.b2,C.Q,D.a([v,D.e_(v,-0.28)],y.W),w,w)}else v=w
if(s)s=w
else s=C.f.j((e&1)===0?0.055:0.02)
x=D.p(16)
return new D.ac(168,w,D.aX(!1,C.H,!0,w,D.aA(!1,t,!0,D.r(w,D.x(D.a([D.d(u.a.toUpperCase(),w,1,C.x,w,w,D.af(w,w,C.f.j(0.75),w,w,w,w,w,w,w,w,10.5,w,w,C.Y,w,w,!0,w,1.2,w,w,w,w,w,w),w,w,w),C.aD,D.Z(D.d(u.b,w,2,C.x,w,w,C.av8,w,w,w),1),D.d(u.c,w,1,C.x,w,w,D.af(w,w,C.f.j(0.7),w,w,w,w,w,w,w,w,11,w,w,C.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],y.p),C.n,w,C.d,C.e,0,C.i),C.h,w,w,new D.u(s,w,w,x,w,v,C.k),w,w,w,w,C.bc,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,u.e,w,w,w,w,w,w,w),C.h,C.J,0,w,w,w,w,w,C.R),w)},
$S:11}
B.cI9.prototype={
$1(d){return C.b.k(B.e9H(d.a+" "+d.b),this.a)},
$S:z+7}
B.cIa.prototype={
$0(){return D.ad(this.a,!1).d7()},
$S:0}
B.cIm.prototype={
$1(d){var x=this.a
return x.l(new B.cHZ(x,d))},
$S:3}
B.cHZ.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cIb.prototype={
$0(){var x=this.a
x.d.cc(0,C.bL)
x.l(new B.cI_(x))},
$S:0}
B.cI_.prototype={
$0(){return this.a.e=""},
$S:0}
B.cIo.prototype={
$2(d,e){var x,w=null,v=this.b[e],u=D.d8(4281217078),t=D.p(16),s=D.p(16),r=v.e==null,q=r?w:new B.cHY(d,v),p=v.d
if(p==null)p=this.a.a.r
x=y.p
x=D.a([D.al(v.c,p,w,w,w,26),C.U,D.Z(D.x(D.a([D.d(v.a,w,w,w,w,w,Au.t4,w,w,w),C.aD,D.d(v.b,w,w,w,w,w,A7.U7,w,w,w)],x),C.n,w,C.d,C.e,0,C.i),1)],x)
if(!r)x.push(A8.yF)
return new D.B(C.bo,D.aX(!1,C.H,!0,t,D.aA(!1,s,!0,new D.B(C.bd,D.M(x,C.j,w,C.d,C.e,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,q,w,w,w,w,w,w,w),C.h,u,0,w,w,w,w,w,C.R),w)},
$S:86}
B.cHY.prototype={
$0(){D.ad(this.a,!1).bX()
this.b.e.$0()},
$S:0}
B.dLw.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dLx.prototype={
$2(d,e){return C.m.ab(d.b,e.b)},
$S:z+8}
B.dKN.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=D.a6(w,d,e)},
$S:30}
B.dJ0.prototype={
$1(d){return d.length!==0},
$S:1}
B.dJ1.prototype={
$1(d){return C.b.k(this.a,d)||C.b.k(this.b,d)},
$S:1}
B.dJ4.prototype={
$1(d){return!Q.dH1(d.a,d.c,"")&&B.eKp(d)===this.a},
$S:z+2}
B.buh.prototype={
$1(d){var x=J.w(this.a,d)
x=x==null?null:J.a3(x)
return x==null?"":x},
$S:7}
B.bum.prototype={
$1(d){return!this.a.k(0,d.a)},
$S:z+0}
B.buj.prototype={
$2(d,e){var x,w=e.y
if(w==null)w=D.dg(0,1,1,0,0,0)
x=d.y
return w.ab(0,x==null?D.dg(0,1,1,0,0,0):x)},
$S:z+9}
B.buk.prototype={
$1(d){return d.a===this.a.a},
$S:z+0}
B.bul.prototype={
$1(d){return d.a!==this.a.a},
$S:z+0}
B.bun.prototype={
$1(d){return d.a!==this.a.a},
$S:z+0}
B.dg4.prototype={
$0(){var x=this.a,w=this.b
x.at=w.a
x.ax=w.b},
$S:0}
B.dg5.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.dg0.prototype={
$0(){var x=this,w=x.a,v=D.c9(w.gt8(),y.N,y.T),u=x.b.a,t=x.e,s=t==null,r=s?null:t.c
if(r==null)r=w.af7(u)
t=s?null:t.d
if(t==null)t=0
v.m(0,u,new G.fs(x.c,x.d,r,t))
return w.ay=v},
$S:0}
B.dgn.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.dfY.prototype={
$1(d){return d.a===this.a.a},
$S:z+0}
B.dfZ.prototype={
$0(){var x,w,v,u,t,s=this,r=s.a
r.at=s.b
x=D.c9(r.gt8(),y.N,y.T)
w=s.d
v=w==null
u=v?null:w.a
if(u==null)u=0
t=v?null:w.b
w=v?null:w.d
if(w==null)w=0
x.m(0,s.c.a,new G.fs(u,t===!0,s.e,w))
r.ay=x},
$S:0}
B.dgx.prototype={
$1(d){return d.b===this.a.b},
$S:z+1}
B.dgy.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.dgw(x,d))},
$S:z+4}
B.dgw.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.dfX.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.dfW(x,d))},
$S:z+4}
B.dfW.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.dfR.prototype={
$0(){var x,w,v=this.a
v.x=this.b
x=this.c
w=x==null
if(w)x=null
else{x=D.eQ(x.e)
x=x==null?null:x.a}v.y=x==null?"":x
v.z=60
v.w=""
v.e.cc(0,C.bL)
v.Q=A.Fq
v.as=!w},
$S:0}
B.dfS.prototype={
$0(){var x=this.a
x.Q=this.b
x.as=!1},
$S:0}
B.dg3.prototype={
$2(d,e){var x=C.m.ab(d.b,e.b)
return!J.A(x,0)?x:C.b.ab(d.c,e.c)},
$S:z+15}
B.dgz.prototype={
$0(){var x=this.a
x.x=null
x.w=""
x.e.cc(0,C.bL)},
$S:0}
B.dg_.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v
w.z=60
x=w.x
if(x!=null)v=B.Cu(x.a)==null&&C.b.q(v).length!==0
else v=!1
if(v)w.x=null},
$S:0}
B.dg1.prototype={
$1(d){var x=d.c.length===0?B.Mz(this.a.a,d.b):null,w=d.gnE(),v=x==null?null:x.c
if(v==null)v=""
return C.b.k(B.aqI(w+" "+v),this.b)},
$S:z+5}
B.dg2.prototype={
$1(d){var x=d.b,w=this.a
return x>=w.e&&x<=w.f},
$S:z+5}
B.dgA.prototype={
$0(){var x=this.a
return Ag.zv(x.d,x.f)},
$S:0}
B.dgt.prototype={
$0(){return this.a.mZ("alta")},
$S:0}
B.dgu.prototype={
$0(){return this.a.mZ("favoritos")},
$S:0}
B.dgv.prototype={
$0(){return this.a.mZ("recentes")},
$S:0}
B.dgs.prototype={
$0(){return this.a.mZ("desempenho")},
$S:0}
B.dfP.prototype={
$0(){var x=this.a,w=x.c.length===0?B.Mz(this.b.a,x.b):null,v=this.c,u=w==null,t=u?x.gnE():x.gnE()+" \xb7 "+w.c,s=v.b
s=u?s+" \xb7 p\xedlula em produ\xe7\xe3o":s+" \xb7 "+w.d
return new N.kQ(v.a+":"+x.b,t,s,!u)},
$S:z+16}
B.dfQ.prototype={
$1(d){var x=this,w=x.b
return new N.vL(w.b+" \xb7 P\xedlulas","pilulas",x.c,new B.dfO(x.a,d,x.d,w),null)},
$S:z+17}
B.dfO.prototype={
$1(d){var x,w,v=this
D.ad(v.b,!1).bX()
x=D.b7(C.c.gal(d.b.split(":")),null)
w=x==null?null:B.Mz(v.c.a,x)
if(w!=null)v.a.Sk(v.d,v.c,w,!1)},
$S:z+18}
B.dfE.prototype={
$0(){var x=this.a.a
return this.b.Sj(x.a,x.b,x.c)},
$S:0}
B.dfF.prototype={
$0(){return this.a.xx(this.b)},
$S:0}
B.dfG.prototype={
$0(){return this.a.xx(this.b)},
$S:0}
B.dfH.prototype={
$2(d,e){return d+B.a3r(e.a).length},
$S:z+19}
B.dfI.prototype={
$1(d){return d.b},
$S:z+6}
B.dfJ.prototype={
$1(d){return!d.b&&d.a>0},
$S:z+6}
B.dfK.prototype={
$2(d,e){return d+e.d},
$S:z+20}
B.dfL.prototype={
$0(){return this.a.mZ("recentes")},
$S:0}
B.dfM.prototype={
$0(){return this.a.mZ("favoritos")},
$S:0}
B.dfN.prototype={
$0(){return this.a.mZ("recentes")},
$S:0}
B.dfV.prototype={
$1(d){var x=null,w=D.ab(d,C.bv,y.l).w,v=D.Z(D.d(this.b,x,1,C.x,x,x,C.wr,x,x,x),1),u=this.c,t=u.length,s=t===1?"lei":"leis",r=y.p
r=D.a([D.M(D.a([new D.dL(new B.dfT(d),"Voltar",x),v,D.d(""+t+" "+s,x,x,x,x,x,D.af(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,12.5,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],r),C.j,x,C.d,C.e,0,x,x),C.z],r)
if(u.length===0)r.push(new D.B(U.kq,D.d("Nenhuma lei nesta categoria no cat\xe1logo.",x,x,x,x,x,D.af(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),C.I,x,x),x))
else{v=this.a
r.push(v.aCx(d,u,new B.dfU(v,d)))}return D.by(x,C.L,D.bn(!0,x,r,x,x,new D.O(16,w.r.b+8,16,28),x,x,C.B,!1),x,x,x)},
$S:189}
B.dfT.prototype={
$0(){return D.ad(this.a,!1).d7()},
$S:0}
B.dfU.prototype={
$1(d){D.ad(this.b,!1).bX()
this.a.yD(d)},
$S:z+21}
B.dge.prototype={
$1(d){return B.eO8(d,this.a.w)},
$S:z+2}
B.dgf.prototype={
$1(d){return d.b===this.a.a},
$S:307}
B.dgg.prototype={
$1(d){return d.b===this.a.a},
$S:307}
B.dgh.prototype={
$0(){var x=this.a
x.e.cc(0,C.bL)
x.avy("")},
$S:0}
B.dgi.prototype={
$0(){var x=this.a
return this.b.Sj(x.c,x.b,x.a)},
$S:0}
B.dgj.prototype={
$1(d){return d.a===this.a},
$S:z+2}
B.dgk.prototype={
$0(){return this.a.yD(this.b)},
$S:0}
B.dgm.prototype={
$0(){var x,w=D.a([],y.J)
for(x=0;x<10;++x)C.c.v(w,B.a3r(A.FU[x].a))
C.c.b9(w,new B.dgc())
this.a.auA("Todas as leis",w)},
$S:0}
B.dgc.prototype={
$2(d,e){return C.b.ab(d.b,e.b)},
$S:z+22}
B.dgl.prototype={
$1(d){var x=C.c.h9(A.FU,new B.dgd(d))
this.a.auA(x.b,B.a3r(x.a))},
$S:255}
B.dgd.prototype={
$1(d){return d.a===A.QJ.h(0,this.a.a)},
$S:z+23}
B.dgp.prototype={
$2(d,e){var x=null,w=this.b[e],v=D.p(16),u=D.p(16),t=C.Gr.h(0,w.a),s=y.p
return D.aX(!1,C.H,!0,x,D.aA(!1,v,!0,D.r(x,D.M(D.a([D.al(t==null?C.kz:t,C.eY,x,x,x,24),C.U,D.Z(D.x(D.a([D.d(w.b,x,2,C.x,x,x,Al.TV,x,x,x),D.d(w.d,x,1,C.x,x,x,D.af(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,12,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],s),C.n,x,C.am,C.e,0,C.i),1),D.al(C.bY,C.f.j(0.35),x,x,x,18)],s),C.j,x,C.d,C.e,0,x,x),C.h,x,x,new D.u(C.y,x,x,u,x,x,C.k),x,x,x,x,Ae.m8,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.dgo(this.a,this.c,w),x,x,x,x,x,x,x),C.h,C.J,0,x,x,x,x,x,C.R)},
$S:69}
B.dgo.prototype={
$0(){var x=this.b
if(x==null)x=this.a.gbH1()
return x.$1(this.c)},
$S:0}
B.dg8.prototype={
$1(d){var x=J.w(this.a.gt8(),this.b.a+":"+d.b)
x=x==null?null:x.b
return x===!0},
$S:z+1}
B.dga.prototype={
$0(){return this.a.N8(this.b,this.c)},
$S:0}
B.dg9.prototype={
$0(){var x=this.a
return x.l(new B.dg7(x,this.b))},
$S:0}
B.dg7.prototype={
$0(){var x=this.a
x.y=this.b.a
x.w=""
x.e.cc(0,C.bL)
x.z=60},
$S:0}
B.dgb.prototype={
$0(){var x=this.a
return x.l(new B.dg6(x))},
$S:0}
B.dg6.prototype={
$0(){return this.a.z+=60},
$S:0}
B.dgq.prototype={
$0(){var x=this
return x.a.Sj(x.b,x.c,x.d)},
$S:0}
B.dgr.prototype={
$0(){return this.a.Ix(this.b)},
$S:0}
B.dxd.prototype={
$1(d){var x=this
return new B.Ti(x.a,x.b,x.c,x.d,x.e,x.f,x.r,null)},
$S:z+24};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(B,"ePy","dRd",25)
var u
w(u=B.amH.prototype,"gavJ","bck",3)
v(u,"gaf8","bnJ",10)
v(u,"gad1","YP",11)
w(u,"gbFe","a2a",12)
v(u,"gbH1","yD",13)
w(u,"gaio","bH2",3)
v(u,"gbc6","avy",14)})();(function inheritance(){var x=a.inheritMany
x(D.Q,[B.axk,B.axl,B.bJ,B.cv,B.oe,B.cC,B.oj,B.lG,B.bui,B.vp])
x(D.a_,[B.awn,B.aEH])
x(D.cM,[B.bhU,B.bhT,B.bS7,B.bS6,B.cIo,B.dLx,B.dKN,B.buj,B.dg3,B.dfH,B.dfK,B.dgc,B.dgp])
x(D.Y,[B.Ti,B.KP])
x(D.a7,[B.aTF,B.amH])
x(D.c0,[B.cI9,B.cIm,B.dLw,B.dJ0,B.dJ1,B.dJ4,B.buh,B.bum,B.buk,B.bul,B.bun,B.dgn,B.dfY,B.dgx,B.dgy,B.dfX,B.dg1,B.dg2,B.dfQ,B.dfO,B.dfI,B.dfJ,B.dfV,B.dfU,B.dge,B.dgf,B.dgg,B.dgj,B.dgl,B.dgd,B.dg8,B.dxd])
x(D.cm,[B.cIa,B.cHZ,B.cIb,B.cI_,B.cHY,B.dg4,B.dg5,B.dg0,B.dfZ,B.dgw,B.dfW,B.dfR,B.dfS,B.dgz,B.dg_,B.dgA,B.dgt,B.dgu,B.dgv,B.dgs,B.dfP,B.dfE,B.dfF,B.dfG,B.dfL,B.dfM,B.dfN,B.dfT,B.dgh,B.dgi,B.dgk,B.dgm,B.dgo,B.dga,B.dg9,B.dg7,B.dgb,B.dg6,B.dgq,B.dgr])})()
D.bE(b.typeUniverse,JSON.parse('{"awn":{"a_":[],"m":[]},"aEH":{"a_":[],"m":[]},"Ti":{"Y":[],"m":[]},"aTF":{"a7":["Ti"]},"KP":{"Y":[],"m":[]},"amH":{"a7":["KP"]}}'))
var y=(function rtii(){var x=D.K
return{D:x("vp"),w:x("a2<c,c>"),W:x("q<F>"),I:x("q<j0>"),U:x("q<ju>"),Z:x("q<axk>"),n:x("q<kQ>"),Y:x("q<eA>"),v:x("q<axl>"),J:x("q<bJ>"),t:x("q<V<c,@>>"),j:x("q<ar>"),s:x("q<lG>"),o:x("q<+(bJ,oe,cC)>"),V:x("q<c>"),E:x("q<cv>"),p:x("q<m>"),F:x("L<vp>"),d:x("L<lG>"),_:x("L<@>"),f:x("V<@,@>"),l:x("d7"),A:x("lG"),T:x("fs"),G:x("+favoritos,recentes(L<lG>,L<lG>)"),N:x("c"),O:x("z<c>"),c:x("R<bJ>"),k:x("R<cC>"),B:x("R<c>"),K:x("e2<lG>"),y:x("C"),z:x("@"),S:x("o"),X:x("lG?"),H:x("~")}})();(function constants(){var x=a.makeConstList
A.u7=new D.F(1,0.5411764705882353,0.16862745098039217,0.8862745098039215,C.p)
A.fbu=new D.z("pilulas-esqueleto-artigos",y.O)
A.b6J=new K.qp(8,A.fbu)
A.bqZ=new D.a4(C.dO,13,C.xD,null,null,null)
A.brs=new D.a4(C.cN,null,P.h_,null,null,null)
A.buR=new D.a4(H.eB,44,C.bs,null,null,null)
A.bw3=new D.a4(C.cX,null,P.h_,null,null,null)
A.bwC=new D.a4(C.dO,18,null,null,null,null)
A.equ=new B.cv("pg-i","T\xedtulo I","Da aplica\xe7\xe3o da lei penal","Arts. 1\xba a 12",1,12)
A.eqe=new B.cv("pg-ii","T\xedtulo II","Do crime","Arts. 13 a 25",13,25)
A.ep5=new B.cv("pg-iii","T\xedtulo III","Da imputabilidade penal","Arts. 26 a 28",26,28)
A.eqO=new B.cv("pg-iv","T\xedtulo IV","Do concurso de pessoas","Arts. 29 a 31",29,31)
A.ep2=new B.cv("pg-v","T\xedtulo V","Das penas","Arts. 32 a 95",32,95)
A.epV=new B.cv("pg-vi","T\xedtulo VI","Das medidas de seguran\xe7a","Arts. 96 a 99",96,99)
A.epI=new B.cv("pg-vii","T\xedtulo VII","Da a\xe7\xe3o penal","Arts. 100 a 106",100,106)
A.eqy=new B.cv("pg-viii","T\xedtulo VIII","Da extin\xe7\xe3o da punibilidade","Arts. 107 a 120",107,120)
A.ep8=new B.cv("pe-i","T\xedtulo I","Dos crimes contra a pessoa","Arts. 121 a 154-B",121,154)
A.epg=new B.cv("pe-ii","T\xedtulo II","Dos crimes contra o patrim\xf4nio","Arts. 155 a 183-A",155,183)
A.epP=new B.cv("pe-iii","T\xedtulo III","Dos crimes contra a propriedade imaterial","Arts. 184 a 196",184,196)
A.eqC=new B.cv("pe-iv","T\xedtulo IV","Dos crimes contra a organiza\xe7\xe3o do trabalho","Arts. 197 a 207",197,207)
A.eph=new B.cv("pe-v","T\xedtulo V","Dos crimes contra o sentimento religioso e contra o respeito aos mortos","Arts. 208 a 212",208,212)
A.epf=new B.cv("pe-vi","T\xedtulo VI","Dos crimes contra a dignidade sexual","Arts. 213 a 234-C",213,234)
A.epi=new B.cv("pe-vii","T\xedtulo VII","Dos crimes contra a fam\xedlia","Arts. 235 a 249",235,249)
A.eqF=new B.cv("pe-viii","T\xedtulo VIII","Dos crimes contra a incolumidade p\xfablica","Arts. 250 a 285",250,285)
A.epQ=new B.cv("pe-ix","T\xedtulo IX","Dos crimes contra a paz p\xfablica","Arts. 286 a 288-A",286,288)
A.epu=new B.cv("pe-x","T\xedtulo X","Dos crimes contra a f\xe9 p\xfablica","Arts. 289 a 311-A",289,311)
A.eqx=new B.cv("pe-xi","T\xedtulo XI","Dos crimes contra a administra\xe7\xe3o p\xfablica","Arts. 312 a 359-H",312,359)
A.eqH=new B.cv("pe-xii","T\xedtulo XII","Dos crimes contra o Estado Democr\xe1tico de Direito","Arts. 359-I a 359-U",359,359)
A.c2s=x([A.equ,A.eqe,A.ep5,A.eqO,A.ep2,A.epV,A.epI,A.eqy,A.ep8,A.epg,A.epP,A.eqC,A.eph,A.epf,A.epi,A.eqF,A.epQ,A.epu,A.eqx,A.eqH],y.E)
A.aCH=new B.oe("penal","Direito Penal","C\xf3digo Penal",C.lZ,A.c2s)
A.eqn=new B.cv("cc-i","T\xedtulo I","Das pessoas naturais","Arts. 1\xba a 39",1,39)
A.eqI=new B.cv("cc-ii","T\xedtulo II","Das pessoas jur\xeddicas","Arts. 40\xba a 69",40,69)
A.ept=new B.cv("cc-iii","T\xedtulo III","Do domic\xedlio","Arts. 70\xba a 78",70,78)
A.epU=new B.cv("cc-bens","T\xedtulo \xfanico","Das diferentes classes de bens","Arts. 79\xba a 103",79,103)
A.epJ=new B.cv("cc-negocio","T\xedtulo I","Do neg\xf3cio jur\xeddico","Arts. 104\xba a 184",104,184)
A.ep6=new B.cv("cc-licitos","T\xedtulo II","Dos atos jur\xeddicos l\xedcitos","Art. 185\xba",185,185)
A.epR=new B.cv("cc-ilicitos","T\xedtulo III","Dos atos il\xedcitos","Arts. 186\xba a 188",186,188)
A.epv=new B.cv("cc-prescricao","T\xedtulo IV","Da prescri\xe7\xe3o e da decad\xeancia","Arts. 189\xba a 211",189,211)
A.eq5=new B.cv("cc-prova","T\xedtulo V","Da prova","Arts. 212\xba a 232",212,232)
A.epA=new B.cv("cc-obrigacoes","T\xedtulo I","Das modalidades das obriga\xe7\xf5es","Arts. 233\xba a 285",233,285)
A.epa=new B.cv("cc-transmissao","T\xedtulo II","Da transmiss\xe3o das obriga\xe7\xf5es","Arts. 286\xba a 303",286,303)
A.eqJ=new B.cv("cc-adimplemento","T\xedtulo III","Do adimplemento e extin\xe7\xe3o das obriga\xe7\xf5es","Arts. 304\xba a 388",304,388)
A.eqc=new B.cv("cc-inadimplemento","T\xedtulo IV","Do inadimplemento das obriga\xe7\xf5es","Arts. 389\xba a 420",389,420)
A.epp=new B.cv("cc-contratos-geral","T\xedtulo V","Dos contratos em geral","Arts. 421\xba a 480",421,480)
A.eqf=new B.cv("cc-contratos","T\xedtulo VI","Das v\xe1rias esp\xe9cies de contratos","Arts. 481\xba a 853",481,853)
A.eqA=new B.cv("cc-unilaterais","T\xedtulo VII","Dos atos unilaterais","Arts. 854\xba a 886",854,886)
A.epw=new B.cv("cc-credito","T\xedtulo VIII","Dos t\xedtulos de cr\xe9dito","Arts. 887\xba a 926",887,926)
A.ep3=new B.cv("cc-responsabilidade","T\xedtulo IX","Da responsabilidade civil","Arts. 927\xba a 954",927,954)
A.epB=new B.cv("cc-privilegios","T\xedtulo X","Das prefer\xeancias e privil\xe9gios credit\xf3rios","Arts. 955\xba a 965",955,965)
A.epx=new B.cv("cc-empresario","T\xedtulo I","Do empres\xe1rio","Arts. 966\xba a 980",966,980)
A.eqD=new B.cv("cc-sociedade","T\xedtulo II","Da sociedade","Arts. 981\xba a 1141",981,1141)
A.eq1=new B.cv("cc-estabelecimento","T\xedtulo III","Do estabelecimento","Arts. 1142\xba a 1149",1142,1149)
A.epH=new B.cv("cc-complementares","T\xedtulo IV","Dos institutos complementares","Arts. 1150\xba a 1195",1150,1195)
A.epq=new B.cv("cc-posse","T\xedtulo I","Da posse","Arts. 1196\xba a 1224",1196,1224)
A.eqj=new B.cv("cc-direitos-reais","T\xedtulo II","Dos direitos reais","Arts. 1225\xba a 1227",1225,1227)
A.eq4=new B.cv("cc-propriedade","T\xedtulo III","Da propriedade","Arts. 1228\xba a 1360",1228,1360)
A.eqq=new B.cv("cc-superficie","T\xedtulo IV","Da superf\xedcie","Arts. 1361\xba a 1377",1361,1377)
A.epG=new B.cv("cc-servidoes","T\xedtulo V","Das servid\xf5es","Arts. 1378\xba a 1389",1378,1389)
A.epO=new B.cv("cc-usufruto","T\xedtulo VI","Do usufruto","Arts. 1390\xba a 1411",1390,1411)
A.epY=new B.cv("cc-uso","T\xedtulo VII","Do uso","Arts. 1412\xba a 1416",1412,1416)
A.epW=new B.cv("cc-habitacao","T\xedtulo VIII","Da habita\xe7\xe3o","Arts. 1417\xba a 1418",1417,1418)
A.epS=new B.cv("cc-promitente","T\xedtulo IX","Do direito do promitente comprador","Arts. 1419\xba a 1422",1419,1422)
A.ep7=new B.cv("cc-garantias","T\xedtulo X","Do penhor, da hipoteca e da anticrese","Arts. 1423\xba a 1510",1423,1510)
A.eqs=new B.cv("cc-familia-pessoal","T\xedtulo I","Do direito pessoal","Arts. 1511\xba a 1638",1511,1638)
A.epk=new B.cv("cc-familia-patrimonial","T\xedtulo II","Do direito patrimonial","Arts. 1639\xba a 1722",1639,1722)
A.eqh=new B.cv("cc-uniao","T\xedtulo III","Da uni\xe3o est\xe1vel","Arts. 1723\xba a 1727",1723,1727)
A.epK=new B.cv("cc-tutela","T\xedtulo IV","Da tutela","Arts. 1728\xba a 1763",1728,1763)
A.eqE=new B.cv("cc-curatela","T\xedtulo V","Da curatela","Arts. 1764\xba a 1783",1764,1783)
A.epD=new B.cv("cc-sucessao-geral","T\xedtulo I","Da sucess\xe3o em geral","Arts. 1784\xba a 1856",1784,1856)
A.eqP=new B.cv("cc-sucessao-legitima","T\xedtulo II","Da sucess\xe3o leg\xedtima","Arts. 1857\xba a 1935",1857,1935)
A.eqb=new B.cv("cc-sucessao-testamentaria","T\xedtulo III","Da sucess\xe3o testament\xe1ria","Arts. 1936\xba a 2027",1936,2027)
A.epd=new B.cv("cc-inventario","T\xedtulo IV","Do invent\xe1rio e da partilha","Arts. 2028\xba a 2046",2028,2046)
A.cp2=x([A.eqn,A.eqI,A.ept,A.epU,A.epJ,A.ep6,A.epR,A.epv,A.eq5,A.epA,A.epa,A.eqJ,A.eqc,A.epp,A.eqf,A.eqA,A.epw,A.ep3,A.epB,A.epx,A.eqD,A.eq1,A.epH,A.epq,A.eqj,A.eq4,A.eqq,A.epG,A.epO,A.epY,A.epW,A.epS,A.ep7,A.eqs,A.epk,A.eqh,A.epK,A.eqE,A.epD,A.eqP,A.eqb,A.epd],y.E)
A.aCA=new B.oe("civil","Direito Civil","C\xf3digo Civil",C.d8,A.cp2)
A.epy=new B.cv("cf-i","T\xedtulo I","Dos princ\xedpios fundamentais","Arts. 1\xba a 4",1,4)
A.epF=new B.cv("cf-ii","T\xedtulo II","Dos direitos e garantias fundamentais","Arts. 5\xba a 17",5,17)
A.epX=new B.cv("cf-iii","T\xedtulo III","Da organiza\xe7\xe3o do Estado","Arts. 18\xba a 43",18,43)
A.eqk=new B.cv("cf-iv","T\xedtulo IV","Da organiza\xe7\xe3o dos Poderes","Arts. 44\xba a 135",44,135)
A.eqK=new B.cv("cf-v","T\xedtulo V","Da defesa do Estado e das institui\xe7\xf5es democr\xe1ticas","Arts. 136\xba a 144",136,144)
A.eq8=new B.cv("cf-vi","T\xedtulo VI","Da tributa\xe7\xe3o e do or\xe7amento","Arts. 145\xba a 169",145,169)
A.epN=new B.cv("cf-vii","T\xedtulo VII","Da ordem econ\xf4mica e financeira","Arts. 170\xba a 192",170,192)
A.eq9=new B.cv("cf-viii","T\xedtulo VIII","Da ordem social","Arts. 193\xba a 232",193,232)
A.eps=new B.cv("cf-ix","T\xedtulo IX","Das disposi\xe7\xf5es constitucionais gerais","Arts. 233\xba a 250",233,250)
A.cao=x([A.epy,A.epF,A.epX,A.eqk,A.eqK,A.eq8,A.epN,A.eq9,A.eps],y.E)
A.aCz=new B.oe("constitucional","Direito Constitucional","Constitui\xe7\xe3o Federal",C.bu,A.cao)
A.eqG=new B.cv("adm-i","T\xedtulo I","Disposi\xe7\xf5es preliminares","Arts. 1\xba a 4",1,4)
A.eqp=new B.cv("adm-ii","T\xedtulo II","Do regime jur\xeddico","Arts. 5\xba a 142",5,142)
A.eqM=new B.cv("adm-iii","T\xedtulo III","Do processo administrativo disciplinar","Arts. 143\xba a 182",143,182)
A.eqg=new B.cv("adm-iv","T\xedtulo IV","Da seguridade social do servidor","Arts. 183\xba a 230",183,230)
A.eqt=new B.cv("adm-v","T\xedtulo V","Das disposi\xe7\xf5es gerais e finais","Arts. 231\xba a 253",231,253)
A.c3Y=x([A.eqG,A.eqp,A.eqM,A.eqg,A.eqt],y.E)
A.aCC=new B.oe("administrativo","Direito Administrativo","Lei 8.112 e licita\xe7\xf5es",C.ai,A.c3Y)
A.eq6=new B.cv("cpc-todos","T\xedtulo \xfanico","C\xf3digo de Processo Civil","Arts. 1\xba a 1095",1,1095)
A.coO=x([A.eq6],y.E)
A.aCD=new B.oe("processo-civil","Processo Civil","C\xf3digo de Processo Civil",Aj.cp,A.coO)
A.epE=new B.cv("cpp-todos","T\xedtulo \xfanico","C\xf3digo de Processo Penal","Arts. 1\xba a 811",1,811)
A.bZZ=x([A.epE],y.E)
A.aCx=new B.oe("processo-penal","Processo Penal","C\xf3digo de Processo Penal",C.qj,A.bZZ)
A.eq2=new B.cv("clt-i","T\xedtulo I","Introdu\xe7\xe3o","Arts. 1\xba a 12",1,12)
A.epb=new B.cv("clt-ii","T\xedtulo II","Das normas gerais de tutela do trabalho","Arts. 13\xba a 223",13,223)
A.eqB=new B.cv("clt-iii","T\xedtulo III","Das normas especiais de tutela do trabalho","Arts. 224\xba a 441",224,441)
A.eqv=new B.cv("clt-iv","T\xedtulo IV","Do contrato individual do trabalho","Arts. 442\xba a 510",442,510)
A.eq0=new B.cv("clt-v","T\xedtulo V","Da organiza\xe7\xe3o sindical","Arts. 511\xba a 610",511,610)
A.epc=new B.cv("clt-vi","T\xedtulo VI","Das conven\xe7\xf5es coletivas de trabalho","Arts. 611\xba a 625",611,625)
A.epz=new B.cv("clt-vii","T\xedtulo VII","Do processo de multas administrativas","Arts. 626\xba a 642",626,642)
A.epe=new B.cv("clt-viii","T\xedtulo VIII","Da Justi\xe7a do Trabalho","Arts. 643\xba a 735",643,735)
A.epo=new B.cv("clt-ix","T\xedtulo IX","Do Minist\xe9rio P\xfablico do Trabalho","Arts. 736\xba a 762",736,762)
A.eql=new B.cv("clt-x","T\xedtulo X","Do processo judici\xe1rio do trabalho","Arts. 763\xba a 910",763,910)
A.eqm=new B.cv("clt-xi","T\xedtulo XI","Disposi\xe7\xf5es finais e transit\xf3rias","Arts. 911\xba a 922",911,922)
A.cLS=x([A.eq2,A.epb,A.eqB,A.eqv,A.eq0,A.epc,A.epz,A.epe,A.epo,A.eql,A.eqm],y.E)
A.aCv=new B.oe("trabalho","Direito do Trabalho","CLT",C.m1,A.cLS)
A.epl=new B.cv("ctn-sistema","T\xedtulo I","Do sistema tribut\xe1rio nacional","Arts. 1\xba a 95",1,95)
A.epZ=new B.cv("ctn-legislacao","T\xedtulo I","Da legisla\xe7\xe3o tribut\xe1ria","Arts. 96\xba a 112",96,112)
A.eq3=new B.cv("ctn-obrigacao","T\xedtulo II","Da obriga\xe7\xe3o tribut\xe1ria","Arts. 113\xba a 138",113,138)
A.eqo=new B.cv("ctn-credito","T\xedtulo III","Do cr\xe9dito tribut\xe1rio","Arts. 139\xba a 193",139,193)
A.eqa=new B.cv("ctn-administracao","T\xedtulo IV","Da administra\xe7\xe3o tribut\xe1ria","Arts. 194\xba a 208",194,208)
A.epr=new B.cv("ctn-finais","Disposi\xe7\xf5es finais","Disposi\xe7\xf5es finais e transit\xf3rias","Arts. 209\xba a 218",209,218)
A.cQJ=x([A.epl,A.epZ,A.eq3,A.eqo,A.eqa,A.epr],y.E)
A.aCB=new B.oe("tributario","Direito Tribut\xe1rio","C\xf3digo Tribut\xe1rio Nacional",C.bb,A.cQJ)
A.eqL=new B.cv("cdc-i","T\xedtulo I","Dos direitos do consumidor","Arts. 1\xba a 60",1,60)
A.epn=new B.cv("cdc-ii","T\xedtulo II","Das infra\xe7\xf5es penais","Arts. 61\xba a 80",61,80)
A.epT=new B.cv("cdc-iii","T\xedtulo III","Da defesa do consumidor em ju\xedzo","Arts. 81\xba a 104",81,104)
A.epL=new B.cv("cdc-iv","T\xedtulo IV","Do Sistema Nacional de Defesa do Consumidor","Arts. 105\xba a 108",105,108)
A.epM=new B.cv("cdc-v","T\xedtulo V","Da conven\xe7\xe3o coletiva de consumo","Arts. 109\xba a 112",109,112)
A.eqr=new B.cv("cdc-vi","T\xedtulo VI","Disposi\xe7\xf5es finais","Arts. 113\xba a 119",113,119)
A.cvV=x([A.eqL,A.epn,A.epT,A.epL,A.epM,A.eqr],y.E)
A.aCy=new B.oe("consumidor","Direito do Consumidor","C\xf3digo de Defesa do Consumidor",Ao.cT,A.cvV)
A.ep4=new B.cv("emp-i","T\xedtulo I","Do empres\xe1rio","Arts. 966\xba a 980",966,980)
A.eqN=new B.cv("emp-ii","T\xedtulo II","Da sociedade","Arts. 981\xba a 1141",981,1141)
A.eq7=new B.cv("emp-iii","T\xedtulo III","Do estabelecimento","Arts. 1142\xba a 1149",1142,1149)
A.eqd=new B.cv("emp-iv","T\xedtulo IV","Dos institutos complementares","Arts. 1150\xba a 1195",1150,1195)
A.cEd=x([A.ep4,A.eqN,A.eq7,A.eqd],y.E)
A.aCG=new B.oe("empresarial","Direito Empresarial","C\xf3digo Civil e Lei das S.A.",An.i4,A.cEd)
A.eq_=new B.cv("prev-i","T\xedtulo I","Da finalidade e dos princ\xedpios b\xe1sicos da previd\xeancia social","Arts. 1\xba a 5",1,5)
A.epC=new B.cv("prev-ii","T\xedtulo II","Do plano de benef\xedcios da previd\xeancia social","Arts. 6\xba a 103",6,103)
A.eqi=new B.cv("prev-iii","T\xedtulo III","Da organiza\xe7\xe3o da previd\xeancia social","Arts. 104\xba a 124",104,124)
A.ep1=new B.cv("prev-iv","T\xedtulo IV","Das disposi\xe7\xf5es gerais e transit\xf3rias","Arts. 125\xba a 156",125,156)
A.cQH=x([A.eq_,A.epC,A.eqi,A.ep1],y.E)
A.aCF=new B.oe("previdenciario","Direito Previdenci\xe1rio","Lei 8.213",Af.bC,A.cQH)
A.eqz=new B.cv("amb-todos","T\xedtulo \xfanico","Lei 6.938, Pol\xedtica Nacional do Meio Ambiente","Arts. 1\xba a 21",1,21)
A.cmD=x([A.eqz],y.E)
A.aCw=new B.oe("ambiental","Direito Ambiental","Lei 6.938 e Lei 9.605",Ac.kh,A.cmD)
A.epm=new B.cv("eca-i","Livro I, T\xedtulo I","Disposi\xe7\xf5es preliminares","Arts. 1\xba a 6",1,6)
A.eqw=new B.cv("eca-ii","Livro I, T\xedtulo II","Dos direitos fundamentais","Arts. 7\xba a 69",7,69)
A.ep9=new B.cv("eca-iii","Livro I, T\xedtulo III","Da preven\xe7\xe3o","Arts. 70\xba a 85",70,85)
A.epj=new B.cv("eca-iv","Livro II","Parte especial","Arts. 86\xba a 267",86,267)
A.cLc=x([A.epm,A.eqw,A.ep9,A.epj],y.E)
A.aCE=new B.oe("crianca-adolescente","Crian\xe7a e Adolescente","Estatuto da Crian\xe7a e do Adolescente",C.dn,A.cLc)
A.a6E=x([A.aCH,A.aCA,A.aCz,A.aCC,A.aCD,A.aCx,A.aCv,A.aCB,A.aCy,A.aCG,A.aCF,A.aCw,A.aCE],D.K("q<oe>"))
A.aL8=new D.bw(0,C.ap,C.u2,C.ha,14)
A.c7o=x([A.aL8],D.K("q<bw>"))
A.dk_=new E.ar("Quando uma conduta \xe9 crime?","S\xf3 quando lei anterior j\xe1 definia aquela conduta como crime.")
A.dlI=new E.ar("E a pena, de onde vem?","Tamb\xe9m precisa estar cominada em lei anterior ao fato.")
A.dhs=new E.ar("Lei nova pode punir fato antigo?","N\xe3o. Sem lei anterior, n\xe3o h\xe1 crime nem pena para aquele fato.")
A.dm6=new E.ar("Como eu lembro amanh\xe3?","Primeiro a lei avisa, s\xf3 depois o Estado pode punir.")
A.cfg=x([A.dk_,A.dlI,A.dhs,A.dm6],y.j)
A.dpu=new B.cC("penal",1,"Legalidade","2 min 10 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-1.mp3",A.cfg,"Resumo em uma frase: sem lei anterior definindo o crime e a pena, ningu\xe9m pode ser punido.")
A.diW=new E.ar("Lei nova deixou de ser crime, e agora?","Ningu\xe9m pode ser punido e apagam-se os efeitos penais da condena\xe7\xe3o.")
A.diG=new E.ar("Lei nova diminuiu a pena?","Vale para fatos anteriores, mesmo com senten\xe7a transitada em julgado.")
A.dlS=new E.ar("Lei nova aumentou a pena?","N\xe3o volta para prejudicar. S\xf3 vale para fatos depois dela.")
A.diP=new E.ar("Como eu lembro amanh\xe3?","Lei que ajuda volta no tempo. Lei que prejudica, n\xe3o.")
A.cnp=x([A.diW,A.diG,A.dlS,A.diP],y.j)
A.dqq=new B.cC("penal",2,"Lei penal no tempo","2 min 13 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-2.mp3",A.cnp,"Resumo em uma frase: lei posterior mais leve beneficia a pessoa, lei mais grave n\xe3o retroage.")
A.dgF=new E.ar("O que \xe9 lei tempor\xe1ria?","Lei com prazo certo para acabar, feita para um per\xedodo determinado.")
A.djx=new E.ar("E lei excepcional?","Lei para situa\xe7\xe3o fora do normal, dura enquanto durar a emerg\xeancia.")
A.dky=new E.ar("Acabou a lei, escapa quem agiu nela?","N\xe3o. Aplica-se ao fato praticado durante a sua vig\xeancia.")
A.dmu=new E.ar("Como eu lembro amanh\xe3?","Nasceu para acabar, mas quem agiu enquanto valia continua respondendo.")
A.czG=x([A.dgF,A.djx,A.dky,A.dmu],y.j)
A.dqJ=new B.cC("penal",3,"Lei excepcional ou tempor\xe1ria","2 min 11 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-3.mp3",A.czG,"Resumo em uma frase: o fim da lei tempor\xe1ria ou excepcional n\xe3o apaga o fato cometido durante a vig\xeancia.")
A.dk2=new E.ar("Qual momento conta como tempo do crime?","O momento da a\xe7\xe3o ou da omiss\xe3o.")
A.dj8=new E.ar("O resultado posterior muda a data do crime?","N\xe3o, ainda que o resultado ocorra em outro momento.")
A.dki=new E.ar("Por que a regra importa?","Ela ajuda a definir a lei aplic\xe1vel e circunst\xe2ncias ligadas \xe0 data da conduta.")
A.dhA=new E.ar("No envenenamento com morte dias depois, qual data vale?","A data em que a pessoa envenenou, pois foi o momento da a\xe7\xe3o.")
A.cR9=x([A.dk2,A.dj8,A.dki,A.dhA],y.j)
A.dpn=new B.cC("penal",4,"Tempo do crime","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-4.mp3",A.cR9,"O crime \xe9 considerado praticado no momento da a\xe7\xe3o ou da omiss\xe3o, mesmo que o resultado aconte\xe7a depois.")
A.dkU=new E.ar("Qual \xe9 a regra principal do artigo 5\xba?","Crime cometido no territ\xf3rio brasileiro segue a lei brasileira. Isso \xe9 a territorialidade.")
A.djy=new E.ar("E navio ou avi\xe3o brasileiro l\xe1 fora?","Continua sendo peda\xe7o do Brasil. Se for do governo, sempre. Se for particular, s\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente.")
A.dmT=new E.ar("E navio ou avi\xe3o estrangeiro particular aqui dentro?","Responde pela lei brasileira quando est\xe1 em pouso no Brasil, em porto brasileiro ou no mar territorial.")
A.dmv=new E.ar("Como eu lembro disso amanh\xe3?","Brasileiro l\xe1 fora carrega um peda\xe7o do Brasil. Estrangeiro aqui dentro responde pela lei daqui.")
A.cc7=x([A.dkU,A.djy,A.dmT,A.dmv],y.j)
A.dpz=new B.cC("penal",5,"Territorialidade","2 min 16 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-5.mp3",A.cc7,"Resumo em uma frase: dentro da casa, regra da casa. C\xf4modo brasileiro passeando continua sendo casa. Visita estrangeira dentro da casa segue a regra da casa.")
A.dh2=new E.ar("Onde o crime \xe9 considerado praticado?","Onde ocorreu a a\xe7\xe3o ou omiss\xe3o, no todo ou em parte, e onde se produziu ou deveria produzir-se o resultado.")
A.dmG=new E.ar("Pode haver mais de um lugar do crime?","Sim, o lugar da conduta e o lugar do resultado podem contar.")
A.djX=new E.ar("E se o resultado n\xe3o acontecer?","Conta o lugar onde ele deveria produzir-se.")
A.djo=new E.ar("No envio de explosivo entre cidades, quais lugares contam?","A cidade do envio e a cidade do resultado.")
A.cIU=x([A.dh2,A.dmG,A.djX,A.djo],y.j)
A.dpE=new B.cC("penal",6,"Lugar do crime","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-6.mp3",A.cIU,"O lugar do crime \xe9 onde ocorreu a conduta, no todo ou em parte, e onde se produziu ou deveria produzir-se o resultado.")
A.diJ=new E.ar("O que \xe9 extraterritorialidade?","\xc9 a aplica\xe7\xe3o da lei brasileira a crime cometido fora do territ\xf3rio nacional, nos casos previstos.")
A.dhE=new E.ar("Cite um caso em que a lei brasileira sempre se aplica.","Crime contra a vida ou a liberdade do Presidente da Rep\xfablica, ou contra o patrim\xf4nio p\xfablico brasileiro.")
A.dm4=new E.ar("Quais condi\xe7\xf5es existem nos outros casos?","Entre elas, entrar no Brasil, o fato ser crime no pa\xeds de origem e n\xe3o ter havido absolvi\xe7\xe3o ou pena cumprida no exterior.")
A.diH=new E.ar("Crime de brasileiro no exterior pode ser julgado aqui?","Sim, se as condi\xe7\xf5es do artigo s\xe9timo forem atendidas.")
A.cd9=x([A.diJ,A.dhE,A.dm4,A.diH],y.j)
A.dpD=new B.cC("penal",7,"Extraterritorialidade","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-7.mp3",A.cd9,"A lei brasileira alcan\xe7a certos crimes cometidos no exterior, sempre em casos graves contra o Brasil e, em outros, mediante condi\xe7\xf5es.")
A.dlv=new E.ar("A pena cumprida no estrangeiro conta no Brasil?","Sim, ela atenua ou \xe9 computada na pena brasileira.")
A.dil=new E.ar("Quando ela \xe9 computada?","Quando a pena estrangeira e a brasileira s\xe3o id\xeanticas.")
A.dmE=new E.ar("Quando ela apenas atenua?","Quando as penas s\xe3o diversas, de naturezas diferentes.")
A.djR=new E.ar("Se cumpriu dois anos fora e foi condenado a tr\xeas aqui, o que ocorre?","Os dois anos s\xe3o computados, restando em regra um ano.")
A.cno=x([A.dlv,A.dil,A.dmE,A.djR],y.j)
A.dqT=new B.cC("penal",8,"Pena cumprida no estrangeiro","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-8.mp3",A.cno,"A pena cumprida no estrangeiro pelo mesmo fato \xe9 computada na pena brasileira id\xeantica ou a atenua quando diversa.")
A.dmc=new E.ar("Senten\xe7a estrangeira vale automaticamente no Brasil?","N\xe3o, ela precisa ser homologada para produzir os efeitos previstos.")
A.diy=new E.ar("Para que serve a homologa\xe7\xe3o?","Para obrigar \xe0 repara\xe7\xe3o do dano, restitui\xe7\xf5es, outros efeitos civis e sujeitar a medida de seguran\xe7a.")
A.dhr=new E.ar("O que significa homologar?","Reconhecer oficialmente a decis\xe3o estrangeira para valer no Brasil.")
A.djt=new E.ar("Qual condi\xe7\xe3o pode ser exigida?","Tratado ou requisi\xe7\xe3o do Ministro da Justi\xe7a, quando a lei brasileira produz os mesmos efeitos.")
A.c0f=x([A.dmc,A.diy,A.dhr,A.djt],y.j)
A.dpG=new B.cC("penal",9,"Efic\xe1cia de senten\xe7a estrangeira","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-9.mp3",A.c0f,"A senten\xe7a estrangeira homologada no Brasil pode obrigar \xe0 repara\xe7\xe3o, restitui\xe7\xf5es e efeitos civis, e sujeitar o condenado a medida de seguran\xe7a.")
A.dmb=new E.ar("Como se conta o prazo penal?","O dia do come\xe7o \xe9 inclu\xeddo no c\xf4mputo.")
A.dlP=new E.ar("Como contam dias, meses e anos?","Pelo calend\xe1rio comum.")
A.dkv=new E.ar("Prazo de cinco dias come\xe7ando no dia dez termina quando?","No dia quatorze, pois o dia dez j\xe1 conta como primeiro.")
A.dkl=new E.ar("Essa regra \xe9 igual \xe0 de outras \xe1reas?","N\xe3o, no Direito Penal o dia do come\xe7o conta.")
A.cuZ=x([A.dmb,A.dlP,A.dkv,A.dkl],y.j)
A.dpP=new B.cC("penal",10,"Contagem de prazo","2 min 20 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-10.mp3",A.cuZ,"No prazo penal, o dia do come\xe7o \xe9 inclu\xeddo e dias, meses e anos seguem o calend\xe1rio comum.")
A.dlf=new E.ar("Quem \xe9 capaz de direitos e deveres na ordem civil?","Toda pessoa.")
A.dh_=new E.ar("Uma crian\xe7a pode ter direitos?","Sim, pode ser titular de direitos, embora seja representada nos atos.")
A.dia=new E.ar("Ter direitos \xe9 o mesmo que exercer atos sozinho?","N\xe3o, s\xe3o ideias diferentes tratadas nos artigos seguintes.")
A.dmF=new E.ar("Um beb\xea pode receber heran\xe7a?","Sim, pois toda pessoa \xe9 capaz de direitos.")
A.c7d=x([A.dlf,A.dh_,A.dia,A.dmF],y.j)
A.dq9=new B.cC("civil",1,"Capacidade de direitos e deveres","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-1.mp3",A.c7d,"Toda pessoa \xe9 capaz de direitos e deveres na ordem civil.")
A.dij=new E.ar("Quando come\xe7a a personalidade civil?","Do nascimento com vida.")
A.dlB=new E.ar("Quem \xe9 o nascituro?","A crian\xe7a concebida e ainda n\xe3o nascida.")
A.dgQ=new E.ar("Os direitos do nascituro s\xe3o protegidos desde quando?","Desde a concep\xe7\xe3o, a lei os p\xf5e a salvo.")
A.dj7=new E.ar("Heran\xe7a pode ficar reservada para beb\xea n\xe3o nascido?","Sim, aguardando o nascimento com vida.")
A.c3p=x([A.dij,A.dlB,A.dgQ,A.dj7],y.j)
A.dpF=new B.cC("civil",2,"Come\xe7o da personalidade civil","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-2.mp3",A.c3p,"A personalidade civil come\xe7a do nascimento com vida, e os direitos do nascituro s\xe3o protegidos desde a concep\xe7\xe3o.")
A.dib=new E.ar("Quem \xe9 absolutamente incapaz hoje?","Os menores de dezesseis anos.")
A.dk4=new E.ar("Isso significa que a crian\xe7a n\xe3o tem direitos?","N\xe3o, ela tem direitos, mas \xe9 representada nos atos.")
A.dgA=new E.ar("Quem age pelo menor de dezesseis anos?","O representante legal, em regra os pais ou o tutor.")
A.dh3=new E.ar("Contrato assinado sozinho por crian\xe7a de dez anos \xe9 v\xe1lido?","Em regra n\xe3o, pode ser nulo por falta de capacidade.")
A.cot=x([A.dib,A.dk4,A.dgA,A.dh3],y.j)
A.dq3=new B.cC("civil",3,"Absolutamente incapazes","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-3.mp3",A.cot,"Os menores de dezesseis anos s\xe3o absolutamente incapazes de exercer pessoalmente os atos da vida civil e s\xe3o representados.")
A.dkm=new E.ar("Quem s\xe3o os relativamente incapazes?","Maiores de dezesseis e menores de dezoito anos, \xe9brios habituais e viciados em t\xf3xico, quem n\xe3o pode exprimir vontade e os pr\xf3digos.")
A.djk=new E.ar("Qual a diferen\xe7a para o absolutamente incapaz?","O relativamente incapaz \xe9 assistido e participa do ato; o absolutamente \xe9 representado.")
A.dgK=new E.ar("Quem \xe9 o pr\xf3digo?","Quem gasta os bens de forma descontrolada, pondo em risco o patrim\xf4nio.")
A.dhQ=new E.ar("Adolescente de dezessete anos precisa de assist\xeancia?","Sim, para certos atos da vida civil.")
A.cR0=x([A.dkm,A.djk,A.dgK,A.dhQ],y.j)
A.dpH=new B.cC("civil",4,"Relativamente incapazes","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-4.mp3",A.cR0,"Relativamente incapazes participam dos atos da vida civil com assist\xeancia, como adolescentes de dezesseis a dezoito anos e pr\xf3digos.")
A.dkg=new E.ar("Quando cessa a menoridade?","Aos dezoito anos completos.")
A.dhI=new E.ar("O que \xe9 emancipa\xe7\xe3o?","\xc9 a cessa\xe7\xe3o antecipada da incapacidade do menor, nos casos da lei.")
A.dhX=new E.ar("Cite um caso de emancipa\xe7\xe3o.","Casamento, concess\xe3o dos pais, emprego p\xfablico efetivo, formatura superior ou economia pr\xf3pria.")
A.dly=new E.ar("Emancipa\xe7\xe3o vale para tudo?","Ela trata da capacidade civil; outras leis podem manter idades m\xednimas pr\xf3prias.")
A.czu=x([A.dkg,A.dhI,A.dhX,A.dly],y.j)
A.dpI=new B.cC("civil",5,"Fim da menoridade e emancipa\xe7\xe3o","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-5.mp3",A.czu,"A menoridade cessa aos dezoito anos, e antes disso a incapacidade pode cessar pela emancipa\xe7\xe3o nos casos previstos em lei.")
A.dkw=new E.ar("Quando termina a exist\xeancia da pessoa natural?","Com a morte.")
A.dh0=new E.ar("Quem \xe9 o ausente?","Quem desaparece do domic\xedlio sem not\xedcias nem representante.")
A.dmS=new E.ar("Quando se presume a morte do ausente?","Nos casos em que a lei autoriza a abertura de sucess\xe3o definitiva.")
A.djc=new E.ar("O que acontece com os bens ap\xf3s a morte?","Abre se a sucess\xe3o para transmiss\xe3o aos herdeiros, conforme a lei.")
A.cLK=x([A.dkw,A.dh0,A.dmS,A.djc],y.j)
A.dpm=new B.cC("civil",6,"Fim da exist\xeancia da pessoa natural","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-6.mp3",A.cLK,"A exist\xeancia da pessoa natural termina com a morte, presumida quanto ao ausente nos casos de sucess\xe3o definitiva.")
A.dlL=new E.ar("Quando cabe morte presumida sem aus\xeancia?","Quando \xe9 extremamente prov\xe1vel a morte de quem estava em perigo de vida, ou desaparecido em guerra n\xe3o encontrado at\xe9 dois anos ap\xf3s seu t\xe9rmino.")
A.dlt=new E.ar("\xc9 preciso fazer buscas antes?","Sim, a declara\xe7\xe3o s\xf3 pode ser requerida depois de esgotadas buscas e investiga\xe7\xf5es.")
A.dgI=new E.ar("O que a senten\xe7a deve fixar?","A data prov\xe1vel do falecimento.")
A.dk0=new E.ar("Qual a diferen\xe7a para o ausente do artigo sexto?","Aqui a declara\xe7\xe3o \xe9 direta, sem decreta\xe7\xe3o de aus\xeancia, pelas circunst\xe2ncias do caso.")
A.ct8=x([A.dlL,A.dlt,A.dgI,A.dk0],y.j)
A.dqS=new B.cC("civil",7,"Morte presumida","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-7.mp3",A.ct8,"A morte presumida sem aus\xeancia cabe em perigo de vida com morte extremamente prov\xe1vel ou desaparecimento em guerra, ap\xf3s buscas esgotadas.")
A.di3=new E.ar("O que presume o artigo oitavo?","Que morreram simultaneamente, se n\xe3o for poss\xedvel saber quem morreu primeiro.")
A.dmM=new E.ar("Como isso se chama?","Comori\xeancia, ou morte simult\xe2nea presumida.")
A.dlm=new E.ar("Um herda do outro na morte simult\xe2nea?","N\xe3o, os bens de cada um v\xe3o aos respectivos herdeiros.")
A.dmD=new E.ar("E se houver prova da ordem das mortes?","Usa se a prova, e quem sobreviveu pode herdar de quem morreu antes.")
A.cfR=x([A.di3,A.dmM,A.dlm,A.dmD],y.j)
A.dpx=new B.cC("civil",8,"Morte simult\xe2nea","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-8.mp3",A.cfR,"Se pessoas morrem na mesma ocasi\xe3o sem prova da ordem, presumem-se simultaneamente mortas e uma n\xe3o herda da outra.")
A.diL=new E.ar("Quais atos ser\xe3o registrados em registro p\xfablico?","Nascimentos, casamentos, \xf3bitos, emancipa\xe7\xe3o, interdi\xe7\xe3o e senten\xe7a declarat\xf3ria de aus\xeancia e morte presumida.")
A.dkE=new E.ar("Para que serve o registro p\xfablico?","Para dar publicidade e prova segura dos fatos da vida civil.")
A.djw=new E.ar("Emancipa\xe7\xe3o precisa de registro?","Sim, por outorga dos pais ou por senten\xe7a do juiz.")
A.dhU=new E.ar("Por que registrar a interdi\xe7\xe3o?","Para proteger a pessoa e informar terceiros de que ela precisa de curador para certos atos.")
A.cpK=x([A.diL,A.dkE,A.djw,A.dhU],y.j)
A.dqx=new B.cC("civil",9,"Atos sujeitos a registro","2 min 17 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-9.mp3",A.cpK,"Nascimentos, casamentos, \xf3bitos, emancipa\xe7\xe3o, interdi\xe7\xe3o e senten\xe7a de aus\xeancia ou morte presumida s\xe3o registrados em registro p\xfablico.")
A.djV=new E.ar("O que \xe9 averba\xe7\xe3o?","\xc9 a anota\xe7\xe3o oficial de uma mudan\xe7a em registro j\xe1 existente.")
A.djv=new E.ar("Quais senten\xe7as s\xe3o averbadas?","As que decretam nulidade ou anula\xe7\xe3o de casamento, div\xf3rcio, separa\xe7\xe3o judicial e restabelecimento da sociedade conjugal.")
A.dk3=new E.ar("Reconhecimento de filia\xe7\xe3o \xe9 averbado?","Sim, atos judiciais ou extrajudiciais que declaram ou reconhecem a filia\xe7\xe3o.")
A.diq=new E.ar("Ado\xe7\xe3o \xe9 averbada?","Sim, os atos judiciais ou extrajudiciais de ado\xe7\xe3o.")
A.crC=x([A.djV,A.djv,A.dk3,A.diq],y.j)
A.dqR=new B.cC("civil",10,"Atos sujeitos a averba\xe7\xe3o","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-10.mp3",A.crC,"S\xe3o averbados div\xf3rcio e outras mudan\xe7as do casamento, reconhecimento de filia\xe7\xe3o e ado\xe7\xe3o, atualizando o registro p\xfablico.")
A.dlW=new E.ar("Quais s\xe3o os cinco fundamentos da Rep\xfablica?","Soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa, e pluralismo pol\xedtico.")
A.dmt=new E.ar("O que significa soberania?","Que o Brasil manda em si mesmo, sem outro pa\xeds dando ordens aqui dentro.")
A.djT=new E.ar("De quem emana todo o poder?","Do povo, que o exerce por representantes eleitos ou diretamente, nos termos da Constitui\xe7\xe3o.")
A.dkp=new E.ar("O que \xe9 pluralismo pol\xedtico?","A conviv\xeancia de ideias, partidos e opini\xf5es diferentes, sem uma \xfanica vis\xe3o obrigat\xf3ria.")
A.cAT=x([A.dlW,A.dmt,A.djT,A.dkp],y.j)
A.dqB=new B.cC("constitucional",1,"Fundamentos da Rep\xfablica e poder do povo","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-1.mp3",A.cAT,"O Brasil \xe9 Estado Democr\xe1tico de Direito com cinco fundamentos, e todo o poder emana do povo.")
A.dhD=new E.ar("Quais s\xe3o os tr\xeas Poderes da Uni\xe3o?","Legislativo, Executivo e Judici\xe1rio.")
A.dma=new E.ar("Qual \xe9 a fun\xe7\xe3o principal de cada Poder?","O Legislativo faz as leis, o Executivo administra e executa, e o Judici\xe1rio julga os conflitos.")
A.dgU=new E.ar("O que significa Poderes independentes e harm\xf4nicos?","Nenhum \xe9 empregado do outro, mas todos devem conviver em equil\xedbrio.")
A.dml=new E.ar("O que s\xe3o freios e contrapesos?","Mecanismos de controle m\xfatuo, como o veto presidencial e o controle de constitucionalidade pelo Judici\xe1rio.")
A.c8C=x([A.dhD,A.dma,A.dgU,A.dml],y.j)
A.dqD=new B.cC("constitucional",2,"Separa\xe7\xe3o dos Poderes","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-2.mp3",A.c8C,"Legislativo, Executivo e Judici\xe1rio s\xe3o independentes e harm\xf4nicos entre si.")
A.dhP=new E.ar("Quais s\xe3o os quatro objetivos fundamentais?","Construir sociedade livre, justa e solid\xe1ria; garantir o desenvolvimento nacional; erradicar a pobreza e reduzir desigualdades; promover o bem de todos sem discrimina\xe7\xe3o.")
A.djI=new E.ar("Erradicar e reduzir s\xe3o a mesma coisa no artigo?","N\xe3o. A pobreza e a marginaliza\xe7\xe3o devem ser erradicadas, e as desigualdades sociais e regionais devem ser reduzidas.")
A.djF=new E.ar("O que significa sociedade solid\xe1ria?","Aquela em que ningu\xe9m \xe9 abandonado \xe0 pr\xf3pria sorte.")
A.djl=new E.ar("A lista de preconceitos do artigo \xe9 fechada?","N\xe3o. Ele cita exemplos e pro\xedbe quaisquer outras formas de discrimina\xe7\xe3o.")
A.clh=x([A.dhP,A.djI,A.djF,A.djl],y.j)
A.dqM=new B.cC("constitucional",3,"Objetivos fundamentais da Rep\xfablica","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-3.mp3",A.clh,"Quatro objetivos: sociedade livre, justa e solid\xe1ria, desenvolvimento, fim da pobreza e bem de todos sem discrimina\xe7\xe3o.")
A.dko=new E.ar("Quantos princ\xedpios regem as rela\xe7\xf5es internacionais do Brasil?","Dez princ\xedpios, listados nos incisos do artigo quarto.")
A.dm8=new E.ar("O que \xe9 n\xe3o interven\xe7\xe3o?","A regra de n\xe3o se meter nos assuntos internos de outro Estado.")
A.dmg=new E.ar("O que \xe9 autodetermina\xe7\xe3o dos povos?","O direito de cada povo escolher seu pr\xf3prio destino pol\xedtico.")
A.dl9=new E.ar("O que diz o par\xe1grafo \xfanico?","Que o Brasil buscar\xe1 a integra\xe7\xe3o econ\xf4mica, pol\xedtica, social e cultural dos povos da Am\xe9rica Latina.")
A.cyz=x([A.dko,A.dm8,A.dmg,A.dl9],y.j)
A.dqG=new B.cC("constitucional",4,"Princ\xedpios das rela\xe7\xf5es internacionais","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-4.mp3",A.cyz,"Nas rela\xe7\xf5es internacionais valem paz, direitos humanos, n\xe3o interven\xe7\xe3o, igualdade entre Estados e asilo pol\xedtico.")
A.dle=new E.ar("Quais s\xe3o os cinco direitos do caput do artigo quinto?","Vida, liberdade, igualdade, seguran\xe7a e propriedade.")
A.diQ=new E.ar("Para quem o artigo quinto garante esses direitos?","Para brasileiros e estrangeiros residentes no pa\xeds.")
A.dmJ=new E.ar("O que significa igualdade perante a lei?","Que a regra vale para todos, sem distin\xe7\xe3o de qualquer natureza.")
A.dlH=new E.ar("Quando algu\xe9m pode entrar na casa de outra pessoa sem consentimento?","Nas hip\xf3teses da Constitui\xe7\xe3o, como flagrante delito, desastre, socorro ou ordem judicial durante o dia.")
A.c8A=x([A.dle,A.diQ,A.dmJ,A.dlH],y.j)
A.dqr=new B.cC("constitucional",5,"Direitos e garantias fundamentais","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-5.mp3",A.c8A,"Todos s\xe3o iguais perante a lei, com garantia de vida, liberdade, igualdade, seguran\xe7a e propriedade.")
A.dgC=new E.ar("Quais s\xe3o os direitos sociais do artigo sexto?","Educa\xe7\xe3o, sa\xfade, alimenta\xe7\xe3o, trabalho, moradia, transporte, lazer, seguran\xe7a, previd\xeancia social, prote\xe7\xe3o \xe0 maternidade e \xe0 inf\xe2ncia e assist\xeancia aos desamparados.")
A.dmf=new E.ar("Por que o transporte entrou na lista?","Porque sem se deslocar a pessoa n\xe3o chega ao emprego, \xe0 escola nem ao hospital.")
A.dm9=new E.ar("O que \xe9 assist\xeancia aos desamparados?","A rede de prote\xe7\xe3o para quem n\xe3o consegue se manter sozinho e n\xe3o tem quem o sustente.")
A.djO=new E.ar("Os direitos sociais dependem de qu\xea para sair do papel?","De pol\xedticas p\xfablicas, or\xe7amento e normas que detalham cada direito.")
A.cIL=x([A.dgC,A.dmf,A.dm9,A.djO],y.j)
A.dqs=new B.cC("constitucional",6,"Direitos sociais","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-6.mp3",A.cIL,"Educa\xe7\xe3o, sa\xfade, alimenta\xe7\xe3o, trabalho, moradia, transporte, lazer e prote\xe7\xe3o social s\xe3o direitos sociais.")
A.dlr=new E.ar("Qual \xe9 a jornada normal m\xe1xima prevista?","Oito horas di\xe1rias e quarenta e quatro horas semanais.")
A.diS=new E.ar("Quanto a mais valem as f\xe9rias?","Pelo menos um ter\xe7o a mais do que o sal\xe1rio normal.")
A.djE=new E.ar("Quanto vale a hora extra, no m\xednimo?","Pelo menos cinquenta por cento a mais que a remunera\xe7\xe3o normal.")
A.dmy=new E.ar("\xc9 permitido pagar menos por motivo de sexo ou cor?","N\xe3o. A Constitui\xe7\xe3o pro\xedbe diferen\xe7a de sal\xe1rios por sexo, idade, cor ou estado civil.")
A.cDH=x([A.dlr,A.diS,A.djE,A.dmy],y.j)
A.dpw=new B.cC("constitucional",7,"Direitos dos trabalhadores urbanos e rurais","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-7.mp3",A.cDH,"Sal\xe1rio m\xednimo, jornada de oito horas, f\xe9rias com um ter\xe7o a mais, d\xe9cimo terceiro e FGTS protegem o trabalhador.")
A.dhg=new E.ar("O Estado pode autorizar ou proibir a funda\xe7\xe3o de um sindicato?","N\xe3o pode exigir autoriza\xe7\xe3o nem interferir, ressalvado o registro no \xf3rg\xe3o competente.")
A.dkZ=new E.ar("O que \xe9 unicidade sindical?","S\xf3 pode existir um sindicato por categoria na mesma base territorial, que n\xe3o pode ser menor que um munic\xedpio.")
A.dgO=new E.ar("Algu\xe9m pode ser obrigado a se filiar a sindicato?","N\xe3o. Ningu\xe9m \xe9 obrigado a se filiar ou a se manter filiado.")
A.diK=new E.ar("O dirigente sindical tem alguma prote\xe7\xe3o?","Sim. N\xe3o pode ser dispensado do registro da candidatura at\xe9 um ano ap\xf3s o mandato, salvo falta grave.")
A.cBa=x([A.dhg,A.dkZ,A.dgO,A.diK],y.j)
A.dps=new B.cC("constitucional",8,"Liberdade de associa\xe7\xe3o profissional e sindical","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-8.mp3",A.cBa,"Associa\xe7\xe3o sindical \xe9 livre, sem interfer\xeancia do Estado, com unicidade por categoria e filia\xe7\xe3o volunt\xe1ria.")
A.djM=new E.ar("Quem decide sobre a oportunidade e os interesses da greve?","Os pr\xf3prios trabalhadores.")
A.diu=new E.ar("A greve \xe9 um direito absoluto?","N\xe3o. A lei define servi\xe7os essenciais e o atendimento das necessidades inadi\xe1veis da comunidade.")
A.dgH=new E.ar("O que acontece em caso de abuso na greve?","Os respons\xe1veis ficam sujeitos \xe0s penas da lei.")
A.di0=new E.ar("Por que a greve existe como direito?","Para equilibrar a rela\xe7\xe3o entre empregado e empregador na negocia\xe7\xe3o coletiva.")
A.cmZ=x([A.djM,A.diu,A.dgH,A.di0],y.j)
A.dqz=new B.cC("constitucional",9,"Direito de greve","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-9.mp3",A.cmZ,"Greve \xe9 direito dos trabalhadores, com atendimento m\xednimo nos servi\xe7os essenciais e puni\xe7\xe3o para abusos.")
A.dgX=new E.ar("O que o artigo d\xe9cimo assegura?","A participa\xe7\xe3o de trabalhadores e empregadores nos colegiados de \xf3rg\xe3os p\xfablicos que tratam de seus interesses profissionais ou previdenci\xe1rios.")
A.dit=new E.ar("O que \xe9 um colegiado?","Um grupo de pessoas que discute e decide junto, como um conselho.")
A.dlX=new E.ar("Quais interesses est\xe3o em jogo?","Interesses profissionais, ligados ao trabalho, e previdenci\xe1rios, ligados \xe0 previd\xeancia social.")
A.dim=new E.ar("Por que essa participa\xe7\xe3o importa?","Melhora a decis\xe3o e d\xe1 legitimidade, ouvindo quem vive o problema no dia a dia.")
A.c2p=x([A.dgX,A.dit,A.dlX,A.dim],y.j)
A.dq1=new B.cC("constitucional",10,"Participa\xe7\xe3o nos colegiados de \xf3rg\xe3os p\xfablicos","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-10.mp3",A.c2p,"Trabalhadores e empregadores participam dos colegiados p\xfablicos sobre temas profissionais e previdenci\xe1rios.")
A.djr=new E.ar("Para quem vale a Lei 8.112?","Para os servidores p\xfablicos civis da Uni\xe3o, das autarquias e das funda\xe7\xf5es p\xfablicas federais.")
A.diw=new E.ar("Como se chama esse regime?","Regime estatut\xe1rio, porque as regras est\xe3o no estatuto, que \xe9 a pr\xf3pria lei.")
A.dhk=new E.ar("Servidor estadual segue essa lei?","N\xe3o. Segue o estatuto do seu estado. O municipal segue o do munic\xedpio.")
A.die=new E.ar("Empregado de empresa estatal segue esse estatuto?","Em regra n\xe3o. Segue a Consolida\xe7\xe3o das Leis do Trabalho.")
A.crw=x([A.djr,A.diw,A.dhk,A.die],y.j)
A.dpL=new B.cC("administrativo",1,"Regime jur\xeddico dos servidores federais","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-1.mp3",A.crw,"A Lei 8.112 rege os servidores civis da Uni\xe3o, autarquias e funda\xe7\xf5es p\xfablicas federais.")
A.dkx=new E.ar("Qual \xe9 a defini\xe7\xe3o de servidor na Lei 8.112?","A pessoa legalmente investida em cargo p\xfablico.")
A.dlC=new E.ar("Terceirizado que trabalha em \xf3rg\xe3o p\xfablico \xe9 servidor?","N\xe3o, porque n\xe3o foi investido em cargo p\xfablico.")
A.djY=new E.ar("Quando ocorre a investidura?","Com a posse, conforme o artigo s\xe9timo da lei.")
A.dm0=new E.ar("Estagi\xe1rio \xe9 servidor?","N\xe3o. Est\xe1gio segue regras pr\xf3prias e n\xe3o \xe9 investidura em cargo p\xfablico.")
A.cMU=x([A.dkx,A.dlC,A.djY,A.dm0],y.j)
A.dqf=new B.cC("administrativo",2,"Quem \xe9 servidor p\xfablico","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-2.mp3",A.cMU,"Servidor \xe9 a pessoa legalmente investida em cargo p\xfablico.")
A.diR=new E.ar("O que \xe9 cargo p\xfablico?","O conjunto de atribui\xe7\xf5es e responsabilidades previstas na estrutura organizacional, cometidas a um servidor.")
A.dmw=new E.ar("Como um cargo p\xfablico \xe9 criado?","Por lei, com denomina\xe7\xe3o pr\xf3pria e vencimento pago pelos cofres p\xfablicos.")
A.diX=new E.ar("Quem pode ocupar um cargo p\xfablico?","Todos os brasileiros que preencham os requisitos estabelecidos em lei.")
A.djJ=new E.ar("Cargo vago deixa de existir?","N\xe3o. Ele continua na estrutura at\xe9 ser provido ou extinto por lei.")
A.cfQ=x([A.diR,A.dmw,A.diX,A.djJ],y.j)
A.dqk=new B.cC("administrativo",3,"O que \xe9 cargo p\xfablico","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-3.mp3",A.cfQ,"Cargo p\xfablico \xe9 criado por lei, tem nome pr\xf3prio e vencimento pago pelos cofres p\xfablicos.")
A.dhq=new E.ar("Qual \xe9 a regra do artigo quarto?","\xc9 proibida a presta\xe7\xe3o de servi\xe7os gratuitos, salvo os casos previstos em lei.")
A.dhY=new E.ar("Por que essa proibi\xe7\xe3o existe?","Para proteger o trabalhador, o interesse p\xfablico e evitar burla ao concurso p\xfablico.")
A.diN=new E.ar("Existe servi\xe7o volunt\xe1rio permitido?","Sim, nos casos previstos em lei, com regras pr\xf3prias e sem v\xednculo empregat\xedcio.")
A.dlM=new E.ar("Trabalhar de gra\xe7a num \xf3rg\xe3o para ganhar experi\xeancia \xe9 permitido?","N\xe3o, fora das hip\xf3teses previstas em lei.")
A.c0A=x([A.dhq,A.dhY,A.diN,A.dlM],y.j)
A.dpS=new B.cC("administrativo",4,"Proibi\xe7\xe3o de servi\xe7o gratuito","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-4.mp3",A.c0A,"Servi\xe7o gratuito \xe0 administra\xe7\xe3o \xe9 proibido, salvo os casos previstos em lei.")
A.dls=new E.ar("Quais s\xe3o os seis requisitos b\xe1sicos de investidura?","Nacionalidade brasileira, gozo dos direitos pol\xedticos, quita\xe7\xe3o militar e eleitoral, escolaridade exigida, idade m\xednima de dezoito anos e aptid\xe3o f\xedsica e mental.")
A.dhv=new E.ar("Estrangeiro pode ocupar cargo p\xfablico?","Nos casos previstos em lei, como professores e cientistas em universidades e institui\xe7\xf5es de pesquisa federais.")
A.dha=new E.ar("Como se comprova a aptid\xe3o f\xedsica e mental?","Em inspe\xe7\xe3o m\xe9dica oficial.")
A.dhV=new E.ar("Outros requisitos podem ser exigidos?","Sim, quando as atribui\xe7\xf5es do cargo justificarem e a lei estabelecer.")
A.cn1=x([A.dls,A.dhv,A.dha,A.dhV],y.j)
A.dqj=new B.cC("administrativo",5,"Requisitos para investidura em cargo p\xfablico","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-5.mp3",A.cn1,"Seis requisitos b\xe1sicos: nacionalidade, direitos pol\xedticos, quita\xe7\xe3o, escolaridade, dezoito anos e aptid\xe3o.")
A.dhH=new E.ar("O que \xe9 provimento?","O ato de preencher um cargo p\xfablico vago, colocando uma pessoa nele.")
A.dke=new E.ar("Quem faz o provimento?","A autoridade competente de cada Poder, mediante ato formal.")
A.dmz=new E.ar("Cada Poder prov\xea os pr\xf3prios cargos?","Sim, respeitando a independ\xeancia entre os Poderes.")
A.dkI=new E.ar("Onde est\xe3o as formas de provimento?","No artigo oitavo da lei, como nomea\xe7\xe3o, promo\xe7\xe3o e reintegra\xe7\xe3o.")
A.czX=x([A.dhH,A.dke,A.dmz,A.dkI],y.j)
A.dpt=new B.cC("administrativo",6,"Provimento dos cargos p\xfablicos","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-6.mp3",A.czX,"Provimento \xe9 ato da autoridade competente de cada Poder para preencher cargo vago.")
A.dk7=new E.ar("Quando ocorre a investidura em cargo p\xfablico?","Com a posse.")
A.djN=new E.ar("A aprova\xe7\xe3o no concurso j\xe1 investe a pessoa no cargo?","N\xe3o. Nem a aprova\xe7\xe3o nem a nomea\xe7\xe3o. A investidura \xe9 com a posse.")
A.dm7=new E.ar("O que acontece se o nomeado n\xe3o tomar posse no prazo?","A nomea\xe7\xe3o pode ser tornada sem efeito.")
A.dkF=new E.ar("Qual \xe9 a sequ\xeancia at\xe9 o exerc\xedcio?","Aprova\xe7\xe3o, nomea\xe7\xe3o, posse com investidura e exerc\xedcio.")
A.cmr=x([A.dk7,A.djN,A.dm7,A.dkF],y.j)
A.dpU=new B.cC("administrativo",7,"Investidura com a posse","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-7.mp3",A.cmr,"A investidura em cargo p\xfablico ocorre com a posse.")
A.djd=new E.ar("Quais s\xe3o as sete formas de provimento?","Nomea\xe7\xe3o, promo\xe7\xe3o, readapta\xe7\xe3o, revers\xe3o, aproveitamento, reintegra\xe7\xe3o e recondu\xe7\xe3o.")
A.dhJ=new E.ar("O que \xe9 reintegra\xe7\xe3o?","O retorno do servidor demitido quando a demiss\xe3o \xe9 anulada, com ressarcimento das vantagens.")
A.djb=new E.ar("O que \xe9 readapta\xe7\xe3o?","A coloca\xe7\xe3o do servidor com limita\xe7\xe3o f\xedsica ou mental em cargo compat\xedvel com sua condi\xe7\xe3o.")
A.dl8=new E.ar("O que \xe9 recondu\xe7\xe3o?","O retorno do servidor est\xe1vel ao cargo anteriormente ocupado, nas hip\xf3teses da lei.")
A.c8N=x([A.djd,A.dhJ,A.djb,A.dl8],y.j)
A.dpv=new B.cC("administrativo",8,"Formas de provimento","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-8.mp3",A.c8N,"Sete formas de provimento: nomea\xe7\xe3o, promo\xe7\xe3o, readapta\xe7\xe3o, revers\xe3o, aproveitamento, reintegra\xe7\xe3o e recondu\xe7\xe3o.")
A.diT=new E.ar("Quais s\xe3o os dois tipos de nomea\xe7\xe3o do artigo nono?","Em car\xe1ter efetivo e em comiss\xe3o, inclusive na condi\xe7\xe3o de interino.")
A.dgM=new E.ar("Cargo efetivo exige o qu\xea?","Concurso p\xfablico de provas ou de provas e t\xedtulos.")
A.dkY=new E.ar("Cargo em comiss\xe3o \xe9 de que natureza?","De confian\xe7a, com livre nomea\xe7\xe3o e livre exonera\xe7\xe3o, para dire\xe7\xe3o, chefia e assessoramento.")
A.dkL=new E.ar("O que o servidor efetivo adquire ap\xf3s o est\xe1gio probat\xf3rio?","Estabilidade, ap\xf3s avalia\xe7\xe3o de desempenho.")
A.cev=x([A.diT,A.dgM,A.dkY,A.dkL],y.j)
A.dqi=new B.cC("administrativo",9,"Nomea\xe7\xe3o para cargo efetivo e em comiss\xe3o","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-9.mp3",A.cev,"Nomea\xe7\xe3o efetiva vem de concurso; nomea\xe7\xe3o em comiss\xe3o \xe9 cargo de confian\xe7a, livre nomea\xe7\xe3o e exonera\xe7\xe3o.")
A.dm5=new E.ar("A nomea\xe7\xe3o para cargo efetivo depende de qu\xea?","De pr\xe9via habilita\xe7\xe3o em concurso p\xfablico de provas ou de provas e t\xedtulos.")
A.dkr=new E.ar("Qual \xe9 a validade do concurso?","At\xe9 dois anos, prorrog\xe1vel uma \xfanica vez por igual per\xedodo.")
A.dhp=new E.ar("Pode abrir novo concurso com aprovados aguardando?","N\xe3o, enquanto houver aprovado em concurso anterior com validade n\xe3o expirada.")
A.dhK=new E.ar("Qual \xe9 a reserva de vagas para pessoas com defici\xeancia?","At\xe9 vinte por cento das vagas oferecidas no edital.")
A.c8q=x([A.dm5,A.dkr,A.dhp,A.dhK],y.j)
A.dqu=new B.cC("administrativo",10,"Concurso p\xfablico, validade e reserva de vagas","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-10.mp3",A.c8q,"Cargo efetivo exige concurso, respeitando classifica\xe7\xe3o, validade de at\xe9 dois anos prorrog\xe1vel uma vez e reserva de vagas.")
A.dmV=new E.ar("Qual \xe9 a regra central do artigo primeiro?","O processo civil segue a Constitui\xe7\xe3o e o C\xf3digo.")
A.dmr=new E.ar("O que significa ordenar e disciplinar o processo?","As etapas e os atos do processo devem respeitar direitos fundamentais.")
A.dks=new E.ar("Como o juiz deve interpretar uma regra com mais de uma leitura poss\xedvel?","Quando uma regra admite mais de uma leitura, vale a leitura compat\xedvel com a Constitui\xe7\xe3o.")
A.dlh=new E.ar("Qual exemplo mostra essa prote\xe7\xe3o na pr\xe1tica?","Uma cobran\xe7a n\xe3o pode atropelar o direito de defesa de quem \xe9 cobrado.")
A.cQN=x([A.dmV,A.dmr,A.dks,A.dlh],y.j)
A.dqn=new B.cC("processo-civil",1,"A Constitui\xe7\xe3o manda no processo civil","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-1.mp3",A.cQN,"O artigo primeiro manda organizar, disciplinar e interpretar o processo civil conforme os valores e as normas fundamentais da Constitui\xe7\xe3o, sem abandonar as regras do pr\xf3prio C\xf3digo de Processo Civil.")
A.diO=new E.ar("Quem come\xe7a o processo civil?","Quem tem interesse provoca o Judici\xe1rio.")
A.diz=new E.ar("Quem faz o processo andar depois do in\xedcio?","Depois do in\xedcio, o juiz faz o processo caminhar.")
A.dlo=new E.ar("Existem exce\xe7\xf5es a essa regra?","A lei pode prever situa\xe7\xf5es diferentes.")
A.dgL=new E.ar("Como isso aparece em uma cobran\xe7a de aluguel?","A pessoa entra com a a\xe7\xe3o e o juiz determina os atos seguintes.")
A.cvh=x([A.diO,A.diz,A.dlo,A.dgL],y.j)
A.dpK=new B.cC("processo-civil",2,"Quem come\xe7a o processo e quem faz ele andar","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-2.mp3",A.cvh,"O processo civil come\xe7a por iniciativa da parte interessada e depois se desenvolve por impulso oficial, salvo as exce\xe7\xf5es previstas em lei.")
A.dkT=new E.ar("Amea\xe7a ou les\xe3o a direito pode ficar fora do Judici\xe1rio?","Amea\xe7a ou les\xe3o a direito pode ser levada ao juiz.")
A.di4=new E.ar("A arbitragem \xe9 permitida?","\xc9 permitida na forma da lei.")
A.dm2=new E.ar("O Estado deve promover solu\xe7\xe3o consensual?","O Estado deve promov\xea-la sempre que poss\xedvel.")
A.djK=new E.ar("Quem deve estimular concilia\xe7\xe3o e media\xe7\xe3o?","Ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico.")
A.cEm=x([A.dkT,A.di4,A.dm2,A.djK],y.j)
A.dqC=new B.cC("processo-civil",3,"Nenhum direito fica sem porta no Judici\xe1rio","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-3.mp3",A.cEm,"Amea\xe7a ou les\xe3o a direito n\xe3o pode ser exclu\xedda da aprecia\xe7\xe3o do Judici\xe1rio, e o artigo tamb\xe9m estimula arbitragem, concilia\xe7\xe3o, media\xe7\xe3o e outros meios consensuais.")
A.dgZ=new E.ar("O que \xe9 prazo razo\xe1vel no processo?","O processo n\xe3o pode demorar sem justificativa.")
A.dhw=new E.ar("O que significa solu\xe7\xe3o integral do m\xe9rito?","O juiz deve enfrentar o m\xe9rito do conflito.")
A.dlR=new E.ar("O que \xe9 atividade satisfativa?","O resultado precisa produzir efeito pr\xe1tico.")
A.dkV=new E.ar("Qual exemplo mostra resultado de verdade?","Ganhar a cobran\xe7a e conseguir receber o valor.")
A.c6y=x([A.dgZ,A.dhw,A.dlR,A.dkV],y.j)
A.dqg=new B.cC("processo-civil",4,"Decis\xe3o em prazo razo\xe1vel e resultado de verdade","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-4.mp3",A.c6y,"As partes t\xeam direito a obter, em prazo razo\xe1vel, a solu\xe7\xe3o integral do m\xe9rito, incluindo a atividade que torna o resultado efetivo na vida real.")
A.dgY=new E.ar("Quem deve agir com boa f\xe9 no processo?","Todos que participam do processo.")
A.dlG=new E.ar("O que significa boa f\xe9 aqui?","Lealdade, honestidade e coer\xeancia.")
A.dhh=new E.ar("O que a boa f\xe9 pro\xedbe?","Mentira, manobra desleal e abuso de direito processual.")
A.di9=new E.ar("Qual exemplo fere a boa f\xe9?","N\xe3o esconder documento decisivo nem inventar fato.")
A.cHn=x([A.dgY,A.dlG,A.dhh,A.di9],y.j)
A.dqm=new B.cC("processo-civil",5,"Boa f\xe9 para todo mundo no processo","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-5.mp3",A.cHn,"Toda pessoa que participa do processo, de qualquer forma, deve se comportar de acordo com a boa f\xe9, com lealdade, honestidade e respeito \xe0s regras.")
A.dmA=new E.ar("Quem tem dever de cooperar no processo?","Vale para todos os sujeitos do processo.")
A.dh7=new E.ar("Qual \xe9 o objetivo da coopera\xe7\xe3o?","Decis\xe3o de m\xe9rito justa e efetiva.")
A.dm1=new E.ar("A coopera\xe7\xe3o ajuda no tempo do processo?","A coopera\xe7\xe3o tamb\xe9m ajuda no prazo razo\xe1vel.")
A.dmQ=new E.ar("Como cooperar na pr\xe1tica?","Entregar documentos e esclarecer pontos confusos.")
A.cEX=x([A.dmA,A.dh7,A.dm1,A.dmQ],y.j)
A.dpY=new B.cC("processo-civil",6,"Coopera\xe7\xe3o para uma decis\xe3o justa e efetiva","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-6.mp3",A.cEX,"Todos os sujeitos do processo devem cooperar entre si para obter, em tempo razo\xe1vel, uma decis\xe3o de m\xe9rito justa e efetiva.")
A.dlV=new E.ar("O que \xe9 paridade de tratamento?","Tratamento equilibrado entre as partes.")
A.dhN=new E.ar("Em quais pontos a paridade deve valer?","Direitos, defesa, \xf4nus, deveres e san\xe7\xf5es.")
A.dlq=new E.ar("O que \xe9 contradit\xf3rio efetivo?","Chance real de falar e influenciar a decis\xe3o.")
A.djq=new E.ar("Qual \xe9 o papel do juiz nessa garantia?","Zelar para que o equil\xedbrio aconte\xe7a.")
A.c5L=x([A.dlV,A.dhN,A.dlq,A.djq],y.j)
A.dqe=new B.cC("processo-civil",7,"Tratamento igual para os dois lados","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-7.mp3",A.c5L,"As partes t\xeam paridade de tratamento em direitos, defesa, \xf4nus, deveres e san\xe7\xf5es, e o juiz deve zelar pelo contradit\xf3rio efetivo.")
A.dhW=new E.ar("O que s\xe3o fins sociais na decis\xe3o judicial?","A decis\xe3o deve servir \xe0 sociedade.")
A.dj0=new E.ar("Por que o bem comum importa?","O interesse coletivo entra na aplica\xe7\xe3o da lei.")
A.dkB=new E.ar("Como a dignidade humana deve ser tratada?","Deve ser resguardada e promovida.")
A.dj5=new E.ar("Quais crit\xe9rios o juiz deve observar?","Proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.")
A.cgM=x([A.dhW,A.dj0,A.dkB,A.dj5],y.j)
A.dq6=new B.cC("processo-civil",8,"O juiz decide olhando para a sociedade e para a dignidade","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-8.mp3",A.cgM,"Ao aplicar o ordenamento jur\xeddico, o juiz deve atender aos fins sociais e ao bem comum, proteger a dignidade humana e observar proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.")
A.di8=new E.ar("Qual \xe9 a regra geral sobre ouvir a parte?","Ouvir antes de decidir contra algu\xe9m.")
A.dlY=new E.ar("Qual \xe9 a exce\xe7\xe3o de urg\xeancia?","Tutela provis\xf3ria de urg\xeancia.")
A.di_=new E.ar("Quais hip\xf3teses de tutela da evid\xeancia s\xe3o exce\xe7\xe3o?","Hip\xf3teses dos incisos dois e tr\xeas do artigo trezentos e onze.")
A.dkW=new E.ar("Qual \xe9 a outra exce\xe7\xe3o prevista?","Decis\xe3o prevista no artigo setecentos e um.")
A.c9c=x([A.di8,A.dlY,A.di_,A.dkW],y.j)
A.dqt=new B.cC("processo-civil",9,"Ningu\xe9m perde sem ser ouvido antes","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-9.mp3",A.c9c,"Em regra, n\xe3o se profere decis\xe3o contra uma parte sem que ela seja previamente ouvida, com exce\xe7\xf5es legais para tutela de urg\xeancia, certas hip\xf3teses de tutela da evid\xeancia e a decis\xe3o do artigo setecentos e um.")
A.diU=new E.ar("O que o artigo d\xe9cimo pro\xedbe?","Decis\xe3o surpresa sobre o fundamento.")
A.dk6=new E.ar("A regra vale em quais graus de jurisdi\xe7\xe3o?","Primeira inst\xe2ncia e tribunais.")
A.dku=new E.ar("Vale mesmo em mat\xe9ria de of\xedcio?","A parte deve poder se manifestar.")
A.dkc=new E.ar("Qual exemplo mostra a regra funcionando?","Juiz percebe prescri\xe7\xe3o e abre prazo para debate.")
A.cAH=x([A.diU,A.dk6,A.dku,A.dkc],y.j)
A.dpB=new B.cC("processo-civil",10,"Nada de decis\xe3o surpresa sobre o fundamento","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-10.mp3",A.cAH,"O juiz n\xe3o pode decidir com base em fundamento sobre o qual as partes n\xe3o tiveram oportunidade de se manifestar, mesmo em mat\xe9ria que ele deva conhecer de of\xedcio.")
A.djn=new E.ar("Qual \xe9 a regra geral do artigo primeiro?","O C\xf3digo vale em todo o territ\xf3rio brasileiro.")
A.dlT=new E.ar("Quais tratados e regras s\xe3o ressalvados?","Tratados e regras de direito internacional.")
A.diY=new E.ar("O que s\xe3o as prerrogativas constitucionais citadas?","Presidente, ministros e ministros do Supremo em situa\xe7\xf5es constitucionais.")
A.dhd=new E.ar("Quais processos especiais o texto menciona?","Processos da Justi\xe7a Militar e hip\xf3teses especiais do texto.")
A.cQy=x([A.djn,A.dlT,A.diY,A.dhd],y.j)
A.dpy=new B.cC("processo-penal",1,"Onde vale o C\xf3digo de Processo Penal","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-1.mp3",A.cQy,"O processo penal \xe9 regido pelo C\xf3digo de Processo Penal em todo o territ\xf3rio brasileiro, com ressalvas para tratados, prerrogativas constitucionais, Justi\xe7a Militar e processos especiais indicados no texto.")
A.dhz=new E.ar("Quando a lei processual penal nova come\xe7a a valer?","A lei processual nova vale desde logo.")
A.dhf=new E.ar("Os atos feitos sob a lei anterior continuam v\xe1lidos?","Continuam v\xe1lidos se foram feitos sob a lei antiga.")
A.dix=new E.ar("Qual \xe9 a ideia central do artigo?","N\xe3o refazer o passado s\xf3 porque a regra mudou.")
A.dhu=new E.ar("Como isso aparece em uma audi\xeancia futura?","Nova regra de audi\xeancia vale para audi\xeancias futuras.")
A.c8B=x([A.dhz,A.dhf,A.dix,A.dhu],y.j)
A.dpZ=new B.cC("processo-penal",2,"Lei processual nova vale desde logo","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-2.mp3",A.c8B,"A lei processual penal se aplica desde logo aos atos futuros, sem prejudicar a validade dos atos j\xe1 realizados sob a lei anterior.")
A.dgD=new E.ar("O que \xe9 interpreta\xe7\xe3o extensiva?","Ampliar o alcance da regra dentro do seu sentido.")
A.djh=new E.ar("O que \xe9 aplica\xe7\xe3o anal\xf3gica?","Aplicar solu\xe7\xe3o de caso parecido a situa\xe7\xe3o sem regra pr\xf3pria.")
A.djp=new E.ar("Para que servem os princ\xedpios gerais de direito?","Ajudam a completar o sistema jur\xeddico.")
A.dhx=new E.ar("Qual \xe9 o limite dessas ferramentas?","N\xe3o criar crime nem pena por analogia prejudicial.")
A.cmC=x([A.dgD,A.djh,A.djp,A.dhx],y.j)
A.dqQ=new B.cC("processo-penal",3,"Quando a lei processual n\xe3o traz a resposta pronta","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-3.mp3",A.cmC,"A lei processual penal admite interpreta\xe7\xe3o extensiva, aplica\xe7\xe3o anal\xf3gica e suplemento dos princ\xedpios gerais de direito para preencher lacunas e resolver d\xfavidas.")
A.dlg=new E.ar("Quem exerce a pol\xedcia judici\xe1ria?","Autoridades policiais em suas circunscri\xe7\xf5es.")
A.djZ=new E.ar("Qual \xe9 a finalidade da pol\xedcia judici\xe1ria?","Apurar infra\xe7\xf5es penais e autoria.")
A.dlw=new E.ar("O que \xe9 circunscri\xe7\xe3o?","\xc1rea territorial de atua\xe7\xe3o da autoridade.")
A.dkk=new E.ar("Autoridades administrativas podem ter fun\xe7\xe3o semelhante?","Autoridades administrativas podem ter fun\xe7\xe3o semelhante por lei.")
A.cIS=x([A.dlg,A.djZ,A.dlw,A.dkk],y.j)
A.dpC=new B.cC("processo-penal",4,"Pol\xedcia judici\xe1ria apura o fato e a autoria","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-4.mp3",A.cIS,"A pol\xedcia judici\xe1ria \xe9 exercida pelas autoridades policiais em suas circunscri\xe7\xf5es e tem por fim apurar infra\xe7\xf5es penais e sua autoria, sem excluir autoridades administrativas com a mesma fun\xe7\xe3o por lei.")
A.diM=new E.ar("Quando o inqu\xe9rito come\xe7a de of\xedcio?","A pr\xf3pria autoridade policial inicia nos crimes de a\xe7\xe3o p\xfablica.")
A.dhj=new E.ar("Quem pode requisitar ou requerer o inqu\xe9rito?","Juiz, Minist\xe9rio P\xfablico, ofendido ou representante.")
A.div=new E.ar("Sem representa\xe7\xe3o, o inqu\xe9rito pode come\xe7ar?","Sem ela, certos inqu\xe9ritos n\xe3o come\xe7am.")
A.dhl=new E.ar("Como fica o crime de a\xe7\xe3o privada?","S\xf3 a requerimento de quem pode intent\xe1-la.")
A.cgL=x([A.diM,A.dhj,A.div,A.dhl],y.j)
A.dpX=new B.cC("processo-penal",5,"Como o inqu\xe9rito policial come\xe7a","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-5.mp3",A.cgL,"Nos crimes de a\xe7\xe3o p\xfablica, o inqu\xe9rito pode come\xe7ar de of\xedcio, por requisi\xe7\xe3o judicial ou do Minist\xe9rio P\xfablico, ou a requerimento do ofendido ou de seu representante, com regras especiais para representa\xe7\xe3o e a\xe7\xe3o privada.")
A.dmU=new E.ar("O que fazer com o local do fato?","Preservar estado e conserva\xe7\xe3o at\xe9 os peritos.")
A.diI=new E.ar("Como tratar objetos e provas?","Apreender objetos e colher elementos de esclarecimento.")
A.djf=new E.ar("Quem deve ser ouvido no in\xedcio?","Ouvir ofendido e indiciado com as garantias aplic\xe1veis.")
A.dmk=new E.ar("O que mais deve ser apurado sobre o indiciado e seus filhos?","Antecedentes, vida pregressa e informa\xe7\xf5es sobre filhos da pessoa presa.")
A.ctb=x([A.dmU,A.diI,A.djf,A.dmk],y.j)
A.dq8=new B.cC("processo-penal",6,"Primeiros cuidados da pol\xedcia ao saber do crime","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-6.mp3",A.ctb,"Ao saber da infra\xe7\xe3o penal, a autoridade policial deve preservar o local, apreender objetos ligados ao fato ap\xf3s libera\xe7\xe3o pericial, colher provas, ouvir envolvidos e adotar as demais provid\xeancias listadas no artigo.")
A.dhO=new E.ar("Para que serve a reprodu\xe7\xe3o simulada?","Testar se o fato poderia ocorrer daquele modo.")
A.dhb=new E.ar("Quem pode realiz\xe1-la?","A autoridade policial.")
A.dmN=new E.ar("Qual \xe9 o limite expresso no artigo?","N\xe3o contrariar moralidade nem ordem p\xfablica.")
A.dhc=new E.ar("Qual exemplo mostra sua utilidade?","Simular trajeto, tempo e campo de vis\xe3o.")
A.cEP=x([A.dhO,A.dhb,A.dmN,A.dhc],y.j)
A.dpk=new B.cC("processo-penal",7,"Reprodu\xe7\xe3o simulada dos fatos","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-7.mp3",A.cEP,"Para verificar se a infra\xe7\xe3o poderia ter sido praticada de determinado modo, a autoridade policial pode fazer a reprodu\xe7\xe3o simulada dos fatos, desde que n\xe3o contrarie a moralidade ou a ordem p\xfablica.")
A.dmh=new E.ar("Qual \xe9 a situa\xe7\xe3o tratada no artigo oitavo?","Pris\xe3o em flagrante.")
A.dmC=new E.ar("O que o artigo manda observar?","Observar o cap\xedtulo espec\xedfico do C\xf3digo.")
A.dkG=new E.ar("Para que servem essas regras pr\xf3prias?","Aplicar hip\xf3teses, formalidades e garantias pr\xf3prias.")
A.dkd=new E.ar("Como isso aparece em uma deten\xe7\xe3o ap\xf3s furto?","Pessoa detida logo ap\xf3s o fato \xe9 levada \xe0 autoridade policial.")
A.c18=x([A.dmh,A.dmC,A.dkG,A.dkd],y.j)
A.dqo=new B.cC("processo-penal",8,"Pris\xe3o em flagrante segue regras pr\xf3prias","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-8.mp3",A.c18,"Havendo pris\xe3o em flagrante, deve ser observado o cap\xedtulo do C\xf3digo que trata especificamente dessa pris\xe3o, com suas hip\xf3teses, formalidades e garantias.")
A.dkK=new E.ar("Como as pe\xe7as do inqu\xe9rito devem ficar?","As pe\xe7as do inqu\xe9rito ficam reunidas.")
A.dlN=new E.ar("Por que reduzir os atos a escrito?","Registro formal dos atos.")
A.dhm=new E.ar("Para que serve a rubrica da autoridade?","A autoridade rubrica as pe\xe7as datilografadas.")
A.dkq=new E.ar("Qual \xe9 a finalidade dessa organiza\xe7\xe3o?","Organiza\xe7\xe3o, controle e confiabilidade.")
A.cQw=x([A.dkK,A.dlN,A.dhm,A.dkq],y.j)
A.dqP=new B.cC("processo-penal",9,"Inqu\xe9rito organizado em um s\xf3 processado","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-9.mp3",A.cQw,"Todas as pe\xe7as do inqu\xe9rito policial devem ficar reunidas em um s\xf3 processado, reduzidas a escrito ou datilografadas e, nesse caso, rubricadas pela autoridade.")
A.dh4=new E.ar("Qual \xe9 o prazo do inqu\xe9rito com indiciado preso?","Prazo de dez dias.")
A.dja=new E.ar("Qual \xe9 o prazo com indiciado solto?","Prazo de trinta dias, com ou sem fian\xe7a.")
A.dhM=new E.ar("O que acontece no relat\xf3rio final?","A autoridade relata o apurado e envia ao juiz.")
A.dh9=new E.ar("E se o fato for dif\xedcil e o indiciado estiver solto?","Com indiciado solto, pode pedir devolu\xe7\xe3o para novas dilig\xeancias.")
A.cF8=x([A.dh4,A.dja,A.dhM,A.dh9],y.j)
A.dq4=new B.cC("processo-penal",10,"Prazos para terminar o inqu\xe9rito","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-10.mp3",A.cF8,"O inqu\xe9rito deve terminar em dez dias se o indiciado estiver preso em flagrante ou preventivamente, e em trinta dias se estiver solto, com relat\xf3rio final e possibilidade de novas dilig\xeancias quando o fato for dif\xedcil e o indiciado estiver solto.")
A.dh6=new E.ar("Para que serve a CLT?","Re\xfane as regras das rela\xe7\xf5es individuais e coletivas de trabalho.")
A.dmi=new E.ar("Rela\xe7\xf5es individuais s\xe3o o qu\xea?","As rela\xe7\xf5es entre um empregado e o seu empregador.")
A.dj_=new E.ar("Rela\xe7\xf5es coletivas envolvem quem?","Grupos, como sindicatos e categorias de trabalhadores.")
A.dhn=new E.ar("Onde procurar a regra do trabalho?","Primeiro na CLT, o conjunto central dessas normas.")
A.cKB=x([A.dh6,A.dmi,A.dj_,A.dhn],y.j)
A.dqK=new B.cC("trabalho",1,"O que \xe9 a CLT","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-1.mp3",A.cKB,"A CLT concentra as regras do trabalho no Brasil, para o empregado sozinho e para os trabalhadores em grupo.")
A.dla=new E.ar("Quem \xe9 empregador?","A empresa que assume os riscos, admite, assalaria e dirige o trabalho pessoal.")
A.dkn=new E.ar("Quem arca com o preju\xedzo do neg\xf3cio?","A empresa, nunca o empregado.")
A.dj4=new E.ar("Quem se equipara a empregador?","Profissionais liberais e entidades sem fins lucrativos que contratam empregados.")
A.dgG=new E.ar("Mesmos s\xf3cios formam grupo de empresas?","N\xe3o sozinho. \xc9 preciso interesse integrado, comunh\xe3o de interesses e atua\xe7\xe3o conjunta.")
A.cJz=x([A.dla,A.dkn,A.dj4,A.dgG],y.j)
A.dpM=new B.cC("trabalho",2,"Quem \xe9 o empregador","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-2.mp3",A.cJz,"Empregador \xe9 quem assume o risco, contrata, paga e comanda o trabalho.")
A.dhy=new E.ar("Quem \xe9 empregado?","Pessoa f\xedsica que presta servi\xe7o n\xe3o eventual, sob depend\xeancia e mediante sal\xe1rio.")
A.dgE=new E.ar("Empresa pode ser empregada?","N\xe3o. Empregado \xe9 sempre pessoa f\xedsica.")
A.dkC=new E.ar("O que \xe9 servi\xe7o n\xe3o eventual?","Trabalho cont\xednuo e regular, n\xe3o um bico isolado.")
A.djW=new E.ar("Trabalho manual vale menos?","N\xe3o. N\xe3o h\xe1 distin\xe7\xe3o entre trabalho intelectual, t\xe9cnico ou manual.")
A.cgP=x([A.dhy,A.dgE,A.dkC,A.djW],y.j)
A.dq0=new B.cC("trabalho",3,"Quem \xe9 o empregado","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-3.mp3",A.cgP,"Empregado \xe9 pessoa f\xedsica, com trabalho cont\xednuo, subordina\xe7\xe3o e sal\xe1rio.")
A.dho=new E.ar("O que conta como servi\xe7o efetivo?","O per\xedodo \xe0 disposi\xe7\xe3o do empregador, executando ou aguardando ordens.")
A.diD=new E.ar("Esperar ordem conta?","Sim, porque o empregado n\xe3o est\xe1 livre nesse tempo.")
A.dl7=new E.ar("Existe exce\xe7\xe3o?","Sim, quando regra especial disser expressamente o contr\xe1rio.")
A.dmj=new E.ar("A empresa pode decidir sozinha?","N\xe3o. \xc9 preciso disposi\xe7\xe3o expressa na lei.")
A.cjI=x([A.dho,A.diD,A.dl7,A.dmj],y.j)
A.dq2=new B.cC("trabalho",4,"Tempo de servi\xe7o efetivo","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-4.mp3",A.cjI,"Tempo \xe0 disposi\xe7\xe3o do empregador \xe9 tempo de servi\xe7o, mesmo aguardando ordens.")
A.dlz=new E.ar("Trabalho de igual valor pede o qu\xea?","Sal\xe1rio igual, sem distin\xe7\xe3o de sexo.")
A.dkQ=new E.ar("O que define o sal\xe1rio?","O valor do trabalho, e n\xe3o quem o realiza.")
A.dlu=new E.ar("Igual valor \xe9 s\xf3 cargo id\xeantico?","N\xe3o. Olha-se a realidade do trabalho, a responsabilidade e a entrega.")
A.dji=new E.ar("Diferen\xe7a sem justificativa vale?","N\xe3o. Deve ser corrigida, com cobran\xe7a dos atrasados.")
A.cNt=x([A.dlz,A.dkQ,A.dlu,A.dji],y.j)
A.dpO=new B.cC("trabalho",5,"Sal\xe1rio igual para trabalho igual","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-5.mp3",A.cNt,"Sal\xe1rio se mede pelo valor do trabalho, nunca pelo sexo de quem trabalha.")
A.dme=new E.ar("Trabalhar em casa muda os direitos?","N\xe3o, havendo rela\xe7\xe3o de emprego os direitos s\xe3o os mesmos.")
A.dj1=new E.ar("O que define o emprego?","Trabalho cont\xednuo, subordina\xe7\xe3o e sal\xe1rio, e n\xe3o o endere\xe7o.")
A.di1=new E.ar("Ordem por aplicativo conta?","Sim. Meios telem\xe1ticos equivalem ao comando pessoal e direto.")
A.dkt=new E.ar("Controle por sistema \xe9 subordina\xe7\xe3o?","Sim, do mesmo jeito que o chefe presente na sala.")
A.c_6=x([A.dme,A.dj1,A.di1,A.dkt],y.j)
A.dpV=new B.cC("trabalho",6,"Trabalho em casa","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-6.mp3",A.c_6,"O lugar do trabalho n\xe3o muda o direito. Em casa ou na empresa, o v\xednculo \xe9 o mesmo.")
A.dmH=new E.ar("A CLT vale para todos?","N\xe3o. Dom\xe9sticos, rurais e funcion\xe1rios p\xfablicos ficam fora, em regra.")
A.di6=new E.ar("Quem \xe9 empregado dom\xe9stico?","Quem presta servi\xe7o n\xe3o econ\xf4mico a pessoa ou fam\xedlia, na resid\xeancia.")
A.dlx=new E.ar("Quem \xe9 trabalhador rural?","Quem exerce fun\xe7\xe3o ligada \xe0 agricultura e \xe0 pecu\xe1ria, sem car\xe1ter industrial ou comercial.")
A.djA=new E.ar("Esses grupos est\xe3o desprotegidos?","N\xe3o. Seguem leis e regimes pr\xf3prios.")
A.cta=x([A.dmH,A.di6,A.dlx,A.djA],y.j)
A.dqa=new B.cC("trabalho",7,"Quem fica fora da CLT","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-7.mp3",A.cta,"Dom\xe9sticos, rurais e servidores p\xfablicos t\xeam regimes pr\xf3prios, fora da CLT.")
A.dkA=new E.ar("Sem regra para o caso, decide como?","Por jurisprud\xeancia, analogia, equidade, princ\xedpios, usos e costumes e direito comparado.")
A.dj2=new E.ar("O que \xe9 jurisprud\xeancia?","O conjunto de decis\xf5es dos tribunais em casos parecidos.")
A.dmq=new E.ar("O que \xe9 analogia?","Aplicar ao caso novo a solu\xe7\xe3o de caso semelhante j\xe1 regulado.")
A.dk1=new E.ar("Qual \xe9 o limite da decis\xe3o?","Nenhum interesse particular ou de classe prevalece sobre o interesse p\xfablico.")
A.crG=x([A.dkA,A.dj2,A.dmq,A.dk1],y.j)
A.dqL=new B.cC("trabalho",8,"Quando falta regra na lei","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-8.mp3",A.crG,"Faltando lei, o juiz usa decis\xf5es anteriores, semelhan\xe7as, equidade e princ\xedpios, protegendo o interesse p\xfablico.")
A.dlp=new E.ar("Acordo para fugir da CLT vale?","N\xe3o. \xc9 nulo de pleno direito.")
A.dik=new E.ar("Quais atos s\xe3o nulos?","Os praticados para desvirtuar, impedir ou fraudar a CLT.")
A.dlK=new E.ar("Nulo de pleno direito significa o qu\xea?","N\xe3o vale, como se nunca tivesse existido, de forma autom\xe1tica.")
A.djS=new E.ar("O que vence, papel ou realidade?","A realidade dos fatos da rela\xe7\xe3o de trabalho.")
A.cw5=x([A.dlp,A.dik,A.dlK,A.djS],y.j)
A.dqU=new B.cC("trabalho",9,"Fraude \xe0 CLT \xe9 nula","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-9.mp3",A.cw5,"Truque para fugir da CLT n\xe3o vale. A realidade do trabalho fala mais alto que o papel.")
A.dhS=new E.ar("Empresa mudou de dono, e os direitos?","Continuam. Altera\xe7\xe3o na estrutura jur\xeddica n\xe3o afeta direitos adquiridos.")
A.dgW=new E.ar("O que \xe9 estrutura jur\xeddica?","A forma legal da empresa, s\xf3cios, tipo de sociedade e nome registrado.")
A.dj3=new E.ar("O tempo de servi\xe7o zera?","N\xe3o. O contrato continua e o tempo segue contando.")
A.dkP=new E.ar("Quem assume as obriga\xe7\xf5es?","O novo respons\xe1vel pela empresa.")
A.cD7=x([A.dhS,A.dgW,A.dj3,A.dkP],y.j)
A.dpo=new B.cC("trabalho",10,"Mudan\xe7a na empresa","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-10.mp3",A.cD7,"A empresa pode mudar de dono e de forma. Os direitos j\xe1 adquiridos n\xe3o mudam junto.")
A.di2=new E.ar("Para que serve o CTN?","Regula o sistema tribut\xe1rio e traz as normas gerais do direito tribut\xe1rio.")
A.dkM=new E.ar("Vale para quais entes?","Uni\xe3o, estados, Distrito Federal e munic\xedpios.")
A.dkb=new E.ar("O CTN cria cada imposto?","N\xe3o. Ele traz as regras gerais de funcionamento do sistema.")
A.dhB=new E.ar("Qual \xe9 o fundamento dele?","A Constitui\xe7\xe3o Federal.")
A.clO=x([A.di2,A.dkM,A.dkb,A.dhB],y.j)
A.dqh=new B.cC("tributario",1,"Para que serve o CTN","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-1.mp3",A.clO,"O CTN \xe9 a lei geral que organiza o sistema tribut\xe1rio brasileiro para todos os entes.")
A.dl6=new E.ar("O que rege o sistema tribut\xe1rio?","Constitui\xe7\xe3o, leis complementares, resolu\xe7\xf5es do Senado e leis de cada ente.")
A.dkR=new E.ar("Quem desenha o mapa dos tributos?","A Constitui\xe7\xe3o, definindo a compet\xeancia de cada ente.")
A.dms=new E.ar("Cada ente legisla onde?","S\xf3 dentro dos limites da sua compet\xeancia.")
A.djm=new E.ar("Munic\xedpio pode criar imposto estadual?","N\xe3o. Seria invas\xe3o de compet\xeancia e cobran\xe7a inv\xe1lida.")
A.cEa=x([A.dl6,A.dkR,A.dms,A.djm],y.j)
A.dqH=new B.cC("tributario",2,"As regras do sistema tribut\xe1rio","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-2.mp3",A.cEa,"O sistema tribut\xe1rio \xe9 uma pir\xe2mide de regras, com a Constitui\xe7\xe3o no topo.")
A.djj=new E.ar("O que \xe9 tributo?","Presta\xe7\xe3o pecuni\xe1ria compuls\xf3ria, criada por lei, que n\xe3o \xe9 san\xe7\xe3o de ato il\xedcito.")
A.dif=new E.ar("Compuls\xf3ria significa o qu\xea?","Obrigat\xf3ria. N\xe3o \xe9 escolha nem doa\xe7\xe3o.")
A.dkO=new E.ar("Multa \xe9 tributo?","N\xe3o. Multa \xe9 puni\xe7\xe3o por infra\xe7\xe3o.")
A.djP=new E.ar("Como o tributo \xe9 cobrado?","Por atividade administrativa plenamente vinculada \xe0 lei.")
A.c9I=x([A.djj,A.dif,A.dkO,A.djP],y.j)
A.dpJ=new B.cC("tributario",3,"O que \xe9 tributo","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-3.mp3",A.c9I,"Tributo \xe9 pagamento obrigat\xf3rio em dinheiro, criado por lei, sem ser castigo.")
A.djU=new E.ar("O que define a natureza do tributo?","O fato gerador da respectiva obriga\xe7\xe3o.")
A.din=new E.ar("O nome dado pela lei importa?","N\xe3o. Denomina\xe7\xe3o e caracter\xedsticas formais s\xe3o irrelevantes.")
A.dll=new E.ar("O destino do dinheiro importa?","N\xe3o. A destina\xe7\xe3o da arrecada\xe7\xe3o tamb\xe9m \xe9 irrelevante.")
A.djz=new E.ar("O que \xe9 fato gerador?","O acontecimento que faz nascer a obriga\xe7\xe3o de pagar.")
A.cFk=x([A.djU,A.din,A.dll,A.djz],y.j)
A.dqd=new B.cC("tributario",4,"Natureza do tributo e fato gerador","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-4.mp3",A.cFk,"Em tributo, o nome n\xe3o manda. Quem revela a natureza da cobran\xe7a \xe9 o fato gerador.")
A.dkN=new E.ar("Quais s\xe3o as esp\xe9cies de tributo?","Impostos, taxas e contribui\xe7\xf5es de melhoria.")
A.dl_=new E.ar("Imposto exige servi\xe7o em troca?","N\xe3o. Ele financia a m\xe1quina p\xfablica como um todo.")
A.dka=new E.ar("Taxa \xe9 cobrada por qu\xea?","Por servi\xe7o p\xfablico espec\xedfico ou pelo exerc\xedcio do poder de pol\xedcia.")
A.dkh=new E.ar("Contribui\xe7\xe3o de melhoria cobra de quem?","De quem teve o im\xf3vel valorizado por obra p\xfablica.")
A.cuD=x([A.dkN,A.dl_,A.dka,A.dkh],y.j)
A.dqp=new B.cC("tributario",5,"Impostos, taxas e contribui\xe7\xf5es de melhoria","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-5.mp3",A.cuD,"Imposto financia tudo, taxa paga servi\xe7o ou fiscaliza\xe7\xe3o e contribui\xe7\xe3o de melhoria cobra do valorizado pela obra.")
A.dgB=new E.ar("Compet\xeancia tribut\xe1ria inclui o qu\xea?","A compet\xeancia legislativa plena sobre o tributo atribu\xeddo.")
A.dmo=new E.ar("Plena significa ilimitada?","N\xe3o. Valem os limites da Constitui\xe7\xe3o e das normas gerais.")
A.dj6=new E.ar("O ente precisa de autoriza\xe7\xe3o de outro?","N\xe3o. Dentro do seu campo, legisla por inteiro.")
A.dlA=new E.ar("Quais leis limitam estados e munic\xedpios?","Constitui\xe7\xf5es estaduais, leis org\xe2nicas e o pr\xf3prio CTN.")
A.cHJ=x([A.dgB,A.dmo,A.dj6,A.dlA],y.j)
A.dq5=new B.cC("tributario",6,"Compet\xeancia tribut\xe1ria plena","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-6.mp3",A.cHJ,"Quem tem compet\xeancia legisla por completo sobre o seu tributo, dentro da moldura constitucional.")
A.dlU=new E.ar("Pode delegar o poder de criar tributo?","N\xe3o. A compet\xeancia tribut\xe1ria \xe9 indeleg\xe1vel.")
A.diZ=new E.ar("O que pode ser atribu\xeddo a outro ente?","Arrecadar, fiscalizar e executar atos em mat\xe9ria tribut\xe1ria.")
A.dig=new E.ar("A atribui\xe7\xe3o pode ser revogada?","Sim, a qualquer tempo, por ato unilateral de quem a conferiu.")
A.djs=new E.ar("Banco que recebe guia \xe9 delega\xe7\xe3o?","N\xe3o. \xc9 s\xf3 tarefa operacional de arrecada\xe7\xe3o.")
A.ccg=x([A.dlU,A.diZ,A.dig,A.djs],y.j)
A.dpl=new B.cC("tributario",7,"Compet\xeancia n\xe3o se delega","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-7.mp3",A.ccg,"O poder de criar tributo n\xe3o se delega. S\xf3 o trabalho de arrecadar e fiscalizar muda de m\xe3os.")
A.dht=new E.ar("Ente n\xe3o criou o tributo, outro pode?","N\xe3o. O n\xe3o exerc\xedcio n\xe3o transfere a compet\xeancia.")
A.dlj=new E.ar("A compet\xeancia se perde com o tempo?","N\xe3o. Continua com o ente que a Constitui\xe7\xe3o escolheu.")
A.dkD=new E.ar("Por que essa regra existe?","Para manter o equil\xedbrio da federa\xe7\xe3o e a seguran\xe7a do contribuinte.")
A.dkf=new E.ar("O ente pode criar depois?","Sim, pode exercer a compet\xeancia quando resolver.")
A.csb=x([A.dht,A.dlj,A.dkD,A.dkf],y.j)
A.dpp=new B.cC("tributario",8,"N\xe3o usar a compet\xeancia","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-8.mp3",A.csb,"Compet\xeancia tribut\xe1ria n\xe3o se perde por falta de uso e n\xe3o passa para outro ente.")
A.dmn=new E.ar("Pode criar tributo sem lei?","N\xe3o. \xc9 vedado instituir ou majorar tributo sem lei.")
A.djL=new E.ar("Pode cobrar sobre fato passado?","N\xe3o. Fato anterior \xe0 lei n\xe3o pode ser tributado por ela.")
A.dlO=new E.ar("Um ente cobra imposto do outro?","N\xe3o. Vale a imunidade rec\xedproca entre os entes.")
A.djg=new E.ar("Livro e templo pagam imposto?","N\xe3o. H\xe1 imunidade para templos, livros, jornais, peri\xf3dicos e papel de impress\xe3o.")
A.cKX=x([A.dmn,A.djL,A.dlO,A.djg],y.j)
A.dql=new B.cC("tributario",9,"Limites ao poder de tributar","2 min 20 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-9.mp3",A.cKX,"O artigo nove re\xfane as cercas do poder de tributar e protege contribuinte, entes, religi\xe3o, educa\xe7\xe3o e cultura.")
A.dl3=new E.ar("Pode tributar para barrar o tr\xe1fego?","N\xe3o. \xc9 vedado limitar o tr\xe1fego de pessoas ou bens por tributos.")
A.dkJ=new E.ar("Vale entre estados e munic\xedpios?","Sim, para tributos interestaduais e intermunicipais.")
A.dhe=new E.ar("Qual \xe9 a exce\xe7\xe3o?","O ped\xe1gio pelo uso de vias conservadas pelo poder p\xfablico.")
A.dmR=new E.ar("Por que o ped\xe1gio \xe9 permitido?","Porque paga a conserva\xe7\xe3o da via, e n\xe3o \xe9 barreira de circula\xe7\xe3o.")
A.cli=x([A.dl3,A.dkJ,A.dhe,A.dmR],y.j)
A.dqA=new B.cC("tributario",10,"Tributo n\xe3o pode barrar a circula\xe7\xe3o","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-10.mp3",A.cli,"Tributo n\xe3o vira barreira entre estados e munic\xedpios. S\xf3 o ped\xe1gio pela via conservada fica fora da proibi\xe7\xe3o.")
A.djC=new E.ar("O que o artigo primeiro estabelece?","Normas de prote\xe7\xe3o e defesa do consumidor.")
A.dip=new E.ar("Essas normas s\xe3o de que natureza?","De ordem p\xfablica e de interesse social.")
A.dgS=new E.ar("Um contrato pode afastar essa prote\xe7\xe3o?","N\xe3o, a cl\xe1usula que retira direito do c\xf3digo pode ser inv\xe1lida.")
A.djB=new E.ar("Por que o interesse \xe9 social?","Porque o problema repetido de muitos consumidores vira problema coletivo.")
A.c2e=x([A.djC,A.dip,A.dgS,A.djB],y.j)
A.dqF=new B.cC("consumidor",1,"Prote\xe7\xe3o do consumidor \xe9 assunto de todos","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-1.mp3",A.c2e,"O C\xf3digo de Defesa do Consumidor protege quem compra por regra de ordem p\xfablica e de interesse social, que contrato nenhum pode afastar.")
A.dl1=new E.ar("Quem \xe9 consumidor?","Quem adquire ou utiliza produto ou servi\xe7o como destinat\xe1rio final.")
A.dhL=new E.ar("Empresa pode ser consumidora?","Sim, pessoa jur\xeddica tamb\xe9m pode ser consumidora.")
A.dmx=new E.ar("Quem usa sem ter comprado \xe9 consumidor?","Sim, a lei fala em adquire ou utiliza.")
A.dhG=new E.ar("A coletividade \xe9 protegida?","Sim, o par\xe1grafo \xfanico equipara a coletividade a consumidor.")
A.cq2=x([A.dl1,A.dhL,A.dmx,A.dhG],y.j)
A.dqw=new B.cC("consumidor",2,"Quem \xe9 consumidor","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-2.mp3",A.cq2,"Consumidor \xe9 pessoa f\xedsica, jur\xeddica ou coletividade que adquire ou utiliza produto ou servi\xe7o como destinat\xe1rio final.")
A.dhR=new E.ar("Quem \xe9 fornecedor?","Quem produz, distribui, comercializa produto ou presta servi\xe7o.")
A.di5=new E.ar("\xd3rg\xe3o p\xfablico pode ser fornecedor?","Sim, pessoa jur\xeddica p\xfablica tamb\xe9m entra na defini\xe7\xe3o.")
A.dgV=new E.ar("O que \xe9 produto?","Qualquer bem m\xf3vel ou im\xf3vel, material ou imaterial.")
A.dgR=new E.ar("Banco e seguro s\xe3o servi\xe7o?","Sim, inclusive atividades banc\xe1rias, financeiras, de cr\xe9dito e securit\xe1rias.")
A.cfj=x([A.dhR,A.di5,A.dgV,A.dgR],y.j)
A.dq_=new B.cC("consumidor",3,"Quem \xe9 fornecedor, produto e servi\xe7o","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-3.mp3",A.cfj,"Fornecedor \xe9 toda a cadeia que produz, importa, distribui, vende ou presta servi\xe7o, e produto e servi\xe7o t\xeam defini\xe7\xe3o ampla.")
A.dlD=new E.ar("Qual \xe9 o objetivo da pol\xedtica nacional?","Atender necessidades do consumidor com dignidade, sa\xfade, seguran\xe7a e harmonia.")
A.dkS=new E.ar("Qual \xe9 o primeiro princ\xedpio?","Reconhecer a vulnerabilidade do consumidor no mercado.")
A.dln=new E.ar("A lei quer guerra com as empresas?","N\xe3o, quer harmoniza\xe7\xe3o de interesses com prote\xe7\xe3o do lado mais fraco.")
A.dmp=new E.ar("Educa\xe7\xe3o do consumidor entra onde?","\xc9 princ\xedpio expresso, junto com informa\xe7\xe3o sobre direitos e deveres.")
A.c3i=x([A.dlD,A.dkS,A.dln,A.dmp],y.j)
A.dqO=new B.cC("consumidor",4,"A pol\xedtica nacional das rela\xe7\xf5es de consumo","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-4.mp3",A.c3i,"A pol\xedtica nacional protege o consumidor vulner\xe1vel com educa\xe7\xe3o, fiscaliza\xe7\xe3o e harmonia entre quem compra e quem vende.")
A.djH=new E.ar("Quem ajuda o consumidor carente?","A assist\xeancia jur\xeddica integral e gratuita.")
A.dlF=new E.ar("Quem cuida dos casos coletivos?","As promotorias de justi\xe7a de defesa do consumidor.")
A.dl0=new E.ar("Onde resolver conflito de menor valor?","Nos juizados especiais de pequenas causas.")
A.dii=new E.ar("Associa\xe7\xf5es t\xeam papel na lei?","Sim, o poder p\xfablico deve estimular sua cria\xe7\xe3o e desenvolvimento.")
A.cmO=x([A.djH,A.dlF,A.dl0,A.dii],y.j)
A.dqy=new B.cC("consumidor",5,"Os instrumentos de defesa do consumidor","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-5.mp3",A.cmO,"Assist\xeancia gratuita, promotorias, delegacias especializadas, juizados e associa\xe7\xf5es executam a defesa do consumidor.")
A.diF=new E.ar("Qual \xe9 o primeiro direito b\xe1sico?","Prote\xe7\xe3o da vida, da sa\xfade e da seguran\xe7a.")
A.dlZ=new E.ar("Informa\xe7\xe3o clara \xe9 direito b\xe1sico?","Sim, com quantidade, caracter\xedsticas, qualidade, pre\xe7o e riscos.")
A.dhi=new E.ar("Quando inverte o \xf4nus da prova?","Quando a alega\xe7\xe3o \xe9 veross\xedmil ou o consumidor \xe9 hipossuficiente.")
A.dl2=new E.ar("Dano moral entra na lista?","Sim, preven\xe7\xe3o e repara\xe7\xe3o de danos patrimoniais e morais.")
A.cwP=x([A.diF,A.dlZ,A.dhi,A.dl2],y.j)
A.dqc=new B.cC("consumidor",6,"Os direitos b\xe1sicos do consumidor","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-6.mp3",A.cwP,"O artigo sexto lista direitos b\xe1sicos como seguran\xe7a, informa\xe7\xe3o clara, prote\xe7\xe3o contra abusos e repara\xe7\xe3o de danos.")
A.dhC=new E.ar("O c\xf3digo exclui outros direitos?","N\xe3o, ele \xe9 piso de prote\xe7\xe3o, n\xe3o teto.")
A.dmL=new E.ar("Que outras fontes valem?","Tratados, outras leis, regulamentos, princ\xedpios, analogia, costumes e equidade.")
A.did=new E.ar("O que \xe9 responder solidariamente?","Cada respons\xe1vel pode ser cobrado pela repara\xe7\xe3o inteira.")
A.dgT=new E.ar("Quem se acerta depois?","As empresas respons\xe1veis se acertam entre si.")
A.c4j=x([A.dhC,A.dmL,A.did,A.dgT],y.j)
A.dpT=new B.cC("consumidor",7,"Outros direitos al\xe9m do c\xf3digo","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-7.mp3",A.c4j,"Direitos de outras leis, tratados e princ\xedpios somam ao c\xf3digo, e v\xe1rios autores da ofensa respondem solidariamente.")
A.dhT=new E.ar("Produto pode oferecer risco?","S\xf3 o risco normal e previs\xedvel pela natureza e frui\xe7\xe3o.")
A.dmd=new E.ar("Mesmo com risco normal, o que \xe9 obrigat\xf3rio?","Dar informa\xe7\xf5es necess\xe1rias e adequadas ao consumidor.")
A.dkX=new E.ar("Produto industrial informa como?","Por impressos apropriados que acompanham o produto.")
A.dkj=new E.ar("O que a lei pro\xedbe de verdade?","O risco escondido, sem aviso ao consumidor.")
A.cD9=x([A.dhT,A.dmd,A.dkX,A.dkj],y.j)
A.dqb=new B.cC("consumidor",8,"Produtos e servi\xe7os n\xe3o podem oferecer risco escondido","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-8.mp3",A.cD9,"Produtos e servi\xe7os n\xe3o podem trazer risco escondido, e risco normal exige informa\xe7\xe3o clara que acompanha o produto.")
A.dj9=new E.ar("Produto perigoso pode ser vendido?","Pode, mas com informa\xe7\xe3o ostensiva e adequada sobre o perigo.")
A.djD=new E.ar("O que \xe9 informa\xe7\xe3o ostensiva?","Aviso bem vis\xedvel, que chama aten\xe7\xe3o de quem pega o produto.")
A.dlQ=new E.ar("Avisar \xe9 a \xfanica obriga\xe7\xe3o?","N\xe3o, outras medidas cab\xedveis podem ser exigidas em cada caso.")
A.dgJ=new E.ar("Letra mi\xfada no verso basta?","N\xe3o, o aviso precisa ser ostensivo e compreens\xedvel.")
A.cn2=x([A.dj9,A.djD,A.dlQ,A.dgJ],y.j)
A.dpQ=new B.cC("consumidor",9,"Aviso ostensivo para produto perigoso","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-9.mp3",A.cn2,"Produto potencialmente nocivo ou perigoso exige aviso ostensivo e adequado, sem preju\xedzo de outras medidas de prote\xe7\xe3o.")
A.dje=new E.ar("Produto de alto risco pode ser vendido?","N\xe3o, se o fornecedor sabe ou deveria saber do alto grau de perigo.")
A.dgP=new E.ar("E se o perigo aparece depois da venda?","Comunicar imediatamente autoridades e consumidores por an\xfancios.")
A.dlc=new E.ar("Quem paga os an\xfancios do chamamento?","O pr\xf3prio fornecedor, \xe0s suas expensas.")
A.dio=new E.ar("O governo tamb\xe9m alerta?","Sim, Uni\xe3o, estados, Distrito Federal e munic\xedpios devem informar.")
A.cir=x([A.dje,A.dgP,A.dlc,A.dio],y.j)
A.dpR=new B.cC("consumidor",10,"Produto de alto risco n\xe3o pode ir ao mercado","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-10.mp3",A.cir,"Produto de alto grau de perigo n\xe3o vai ao mercado, e perigo descoberto depois exige aviso imediato e chamamento.")
A.dmB=new E.ar("Sobre o que disp\xf5e o estatuto?","Sobre a prote\xe7\xe3o integral \xe0 crian\xe7a e ao adolescente.")
A.dli=new E.ar("O que \xe9 prote\xe7\xe3o integral?","Garantir direitos em todas as \xe1reas da vida, sem peda\xe7os.")
A.dl4=new E.ar("Crian\xe7a \xe9 sujeito de direitos?","Sim, \xe9 pessoa completa, n\xe3o apenas algu\xe9m sob ordens dos adultos.")
A.di7=new E.ar("Quem divide a responsabilidade?","Fam\xedlia, comunidade, sociedade e poder p\xfablico.")
A.cx9=x([A.dmB,A.dli,A.dl4,A.di7],y.j)
A.dqE=new B.cC("crianca-adolescente",1,"Prote\xe7\xe3o integral da crian\xe7a e do adolescente","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-1.mp3",A.cx9,"O estatuto garante prote\xe7\xe3o integral \xe0 crian\xe7a e ao adolescente, sujeitos de direitos em todas as \xe1reas da vida.")
A.dk9=new E.ar("Quem \xe9 crian\xe7a para o estatuto?","A pessoa at\xe9 doze anos de idade incompletos.")
A.dmK=new E.ar("Quem \xe9 adolescente?","A pessoa entre doze e dezoito anos de idade.")
A.dk8=new E.ar("Crian\xe7a responde como adolescente?","N\xe3o, para a crian\xe7a aplicam se medidas de prote\xe7\xe3o.")
A.dic=new E.ar("O estatuto alcan\xe7a maiores de dezoito?","Excepcionalmente, nos casos expressos, at\xe9 vinte e um anos.")
A.cvm=x([A.dk9,A.dmK,A.dk8,A.dic],y.j)
A.dpN=new B.cC("crianca-adolescente",2,"Quem \xe9 crian\xe7a e quem \xe9 adolescente","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-2.mp3",A.cvm,"Crian\xe7a tem at\xe9 doze anos incompletos, adolescente vai dos doze aos dezoito, com exce\xe7\xe3o expressa at\xe9 vinte e um.")
A.dmP=new E.ar("Crian\xe7a tem direitos fundamentais?","Sim, todos os inerentes \xe0 pessoa humana.")
A.dis=new E.ar("A prote\xe7\xe3o integral substitui esses direitos?","N\xe3o, ela se soma, sem preju\xedzo dos direitos fundamentais.")
A.dm_=new E.ar("Que desenvolvimento a lei garante?","F\xedsico, mental, moral, espiritual e social.")
A.dju=new E.ar("Em que condi\xe7\xf5es?","Em condi\xe7\xf5es de liberdade e de dignidade.")
A.cKw=x([A.dmP,A.dis,A.dm_,A.dju],y.j)
A.dq7=new B.cC("crianca-adolescente",3,"Todos os direitos fundamentais, sem preju\xedzo da prote\xe7\xe3o integral","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-3.mp3",A.cKw,"Crian\xe7a e adolescente t\xeam todos os direitos fundamentais, somados \xe0 prote\xe7\xe3o integral para se desenvolver com liberdade e dignidade.")
A.dh8=new E.ar("Quem tem o dever de assegurar os direitos?","Fam\xedlia, comunidade, sociedade em geral e poder p\xfablico.")
A.diE=new E.ar("O que \xe9 prioridade absoluta?","Crian\xe7a e adolescente v\xeam primeiro, com primazia e preced\xeancia.")
A.dld=new E.ar("A prioridade vale no or\xe7amento?","Sim, destina\xe7\xe3o privilegiada de recursos p\xfablicos para inf\xe2ncia e juventude.")
A.djG=new E.ar("Quais direitos entram na lista?","Vida, sa\xfade, alimenta\xe7\xe3o, educa\xe7\xe3o, esporte, lazer, cultura, dignidade e conviv\xeancia.")
A.c6F=x([A.dh8,A.diE,A.dld,A.djG],y.j)
A.dpW=new B.cC("crianca-adolescente",4,"Prioridade absoluta \xe9 dever de todos","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-4.mp3",A.c6F,"\xc9 dever de fam\xedlia, comunidade, sociedade e poder p\xfablico assegurar direitos da crian\xe7a e do adolescente com prioridade absoluta.")
A.diV=new E.ar("O que o artigo quinto pro\xedbe?","Neglig\xeancia, discrimina\xe7\xe3o, explora\xe7\xe3o, viol\xeancia, crueldade e opress\xe3o.")
A.diC=new E.ar("Omiss\xe3o tamb\xe9m \xe9 punida?","Sim, atentado por a\xe7\xe3o ou omiss\xe3o aos direitos fundamentais.")
A.dm3=new E.ar("O que \xe9 neglig\xeancia?","Descuido, deixar de cuidar, alimentar, tratar e proteger.")
A.dlJ=new E.ar("Quem percebe sinais deve fazer o qu\xea?","Comunicar ao conselho tutelar ou \xe0s autoridades.")
A.c3m=x([A.diV,A.diC,A.dm3,A.dlJ],y.j)
A.dpq=new B.cC("crianca-adolescente",5,"Nenhuma crian\xe7a pode ser v\xedtima de viol\xeancia ou neglig\xeancia","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-5.mp3",A.c3m,"Nenhuma crian\xe7a ou adolescente pode sofrer neglig\xeancia, discrimina\xe7\xe3o, explora\xe7\xe3o ou viol\xeancia, e a omiss\xe3o tamb\xe9m \xe9 punida.")
A.dkH=new E.ar("O que considerar ao interpretar o estatuto?","Fins sociais, bem comum, direitos e deveres e a condi\xe7\xe3o de pessoa em desenvolvimento.")
A.dh5=new E.ar("Crian\xe7a \xe9 adulto em miniatura?","N\xe3o, est\xe1 em desenvolvimento e precisa de prote\xe7\xe3o por fase.")
A.dk5=new E.ar("A voz do adolescente conta?","Sim, com autonomia crescente, sem decidir sozinha.")
A.dgN=new E.ar("Qual \xe9 o cora\xe7\xe3o do artigo sexto?","A condi\xe7\xe3o peculiar de pessoa em desenvolvimento.")
A.c1j=x([A.dkH,A.dh5,A.dk5,A.dgN],y.j)
A.dqv=new B.cC("crianca-adolescente",6,"Como interpretar o estatuto","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-6.mp3",A.c1j,"Interpretar o estatuto exige olhar fins sociais, bem comum e a condi\xe7\xe3o peculiar de pessoa em desenvolvimento.")
A.dlb=new E.ar("Qual direito o artigo s\xe9timo garante?","Prote\xe7\xe3o \xe0 vida e \xe0 sa\xfade da crian\xe7a e do adolescente.")
A.dlk=new E.ar("Por qual meio?","Mediante pol\xedticas sociais p\xfablicas efetivas.")
A.dmI=new E.ar("Sa\xfade \xe9 s\xf3 tratar doen\xe7a?","N\xe3o, \xe9 nascimento e desenvolvimento sadio e harmonioso.")
A.diB=new E.ar("Depende s\xf3 da fam\xedlia?","N\xe3o, o poder p\xfablico deve organizar servi\xe7os para todos.")
A.cgJ=x([A.dlb,A.dlk,A.dmI,A.diB],y.j)
A.dpA=new B.cC("crianca-adolescente",7,"Direito \xe0 vida e \xe0 sa\xfade desde o nascimento","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-7.mp3",A.cgJ,"Vida e sa\xfade s\xe3o protegidas por pol\xedticas p\xfablicas que permitem nascer e crescer de forma sadia, harmoniosa e digna.")
A.dhZ=new E.ar("O que \xe9 assegurado \xe0 gestante?","Atendimento humanizado na gravidez, no parto e no p\xf3s parto pelo Sistema \xdanico de Sa\xfade.")
A.diA=new E.ar("Ela pode ter acompanhante?","Sim, acompanhante de sua prefer\xeancia no acompanhamento, no parto e no p\xf3s parto imediato.")
A.dir=new E.ar("Existe apoio psicol\xf3gico?","Sim, na gravidez e depois do parto, inclusive no estado emocional do p\xf3s parto.")
A.dh1=new E.ar("E apoio alimentar?","Sim, \xe0 gestante e \xe0 m\xe3e que amamenta, quando necessitarem.")
A.c1U=x([A.dhZ,A.diA,A.dir,A.dh1],y.j)
A.dpr=new B.cC("crianca-adolescente",8,"Atendimento humanizado \xe0 gestante","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-8.mp3",A.c1U,"A gestante tem atendimento humanizado no Sistema \xdanico de Sa\xfade, com acompanhante, v\xednculo ao local do parto e apoio psicol\xf3gico.")
A.dmO=new E.ar("Quem deve propiciar condi\xe7\xf5es ao aleitamento?","Poder p\xfablico, institui\xe7\xf5es e empregadores.")
A.dlE=new E.ar("Por que condi\xe7\xf5es adequadas importam?","Sem tempo e lugar apropriados, a amamenta\xe7\xe3o \xe9 interrompida cedo.")
A.dmm=new E.ar("Filhos de m\xe3es presas est\xe3o inclu\xeddos?","Sim, inclusive aos filhos de m\xe3es em medida privativa de liberdade.")
A.dih=new E.ar("Aleitamento \xe9 o qu\xea?","\xc9 a amamenta\xe7\xe3o, que protege o beb\xea e fortalece o v\xednculo.")
A.cik=x([A.dmO,A.dlE,A.dmm,A.dih],y.j)
A.dqI=new B.cC("crianca-adolescente",9,"Condi\xe7\xf5es para amamentar","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-9.mp3",A.cik,"Poder p\xfablico, institui\xe7\xf5es e empregadores devem garantir condi\xe7\xf5es adequadas ao aleitamento materno, inclusive para m\xe3es presas.")
A.dl5=new E.ar("Como o rec\xe9m nascido \xe9 identificado?","Pelo registro da impress\xe3o plantar e digital e da digital da m\xe3e.")
A.dkz=new E.ar("Por quanto tempo guardar o prontu\xe1rio?","Pelo prazo de dezoito anos, em prontu\xe1rios individuais.")
A.djQ=new E.ar("Que documento o hospital fornece?","Declara\xe7\xe3o de nascimento com as intercorr\xeancias do parto e do desenvolvimento do beb\xea.")
A.dhF=new E.ar("O hospital apoia a amamenta\xe7\xe3o?","Sim, orientando sobre aleitamento, alojamento conjunto e bancos de leite.")
A.c21=x([A.dl5,A.dkz,A.djQ,A.dhF],y.j)
A.dqN=new B.cC("crianca-adolescente",10,"Obriga\xe7\xf5es dos hospitais com o rec\xe9m nascido","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-10.mp3",A.c21,"Hospitais identificam o rec\xe9m nascido, guardam prontu\xe1rio por dezoito anos, d\xe3o declara\xe7\xe3o de nascimento e apoiam a amamenta\xe7\xe3o.")
A.a8o=x([A.dpu,A.dqq,A.dqJ,A.dpn,A.dpz,A.dpE,A.dpD,A.dqT,A.dpG,A.dpP,A.dq9,A.dpF,A.dq3,A.dpH,A.dpI,A.dpm,A.dqS,A.dpx,A.dqx,A.dqR,A.dqB,A.dqD,A.dqM,A.dqG,A.dqr,A.dqs,A.dpw,A.dps,A.dqz,A.dq1,A.dpL,A.dqf,A.dqk,A.dpS,A.dqj,A.dpt,A.dpU,A.dpv,A.dqi,A.dqu,A.dqn,A.dpK,A.dqC,A.dqg,A.dqm,A.dpY,A.dqe,A.dq6,A.dqt,A.dpB,A.dpy,A.dpZ,A.dqQ,A.dpC,A.dpX,A.dq8,A.dpk,A.dqo,A.dqP,A.dq4,A.dqK,A.dpM,A.dq0,A.dq2,A.dpO,A.dpV,A.dqa,A.dqL,A.dqU,A.dpo,A.dqh,A.dqH,A.dpJ,A.dqd,A.dqp,A.dq5,A.dpl,A.dpp,A.dql,A.dqA,A.dqF,A.dqw,A.dq_,A.dqO,A.dqy,A.dqc,A.dpT,A.dqb,A.dpQ,A.dpR,A.dqE,A.dpN,A.dq7,A.dpW,A.dpq,A.dqv,A.dpA,A.dpr,A.dqI,A.dqN],D.K("q<cC>"))
A.cgF=x(["cf88","cp","cc","cpc","cpp","clt","ctn","cdc","ctb"],y.V)
A.bUM=new B.bJ("cf88","Constitui\xe7\xe3o Federal de 1988","CF/88","Constitui\xe7\xe3o Cidad\xe3 de 1988","constituicao",C.bU,C.ab1)
A.bTC=new B.bJ("cf1969","Constitui\xe7\xe3o de 1967 (EC 01/1969)","EC 01/69","Constitui\xe7\xe3o da Rep\xfablica com reda\xe7\xe3o da EC n\xba 1/1969","constituicao",C.fJ,C.adF)
A.bUo=new B.bJ("cf1967","Constitui\xe7\xe3o de 1967","CF/1967","Constitui\xe7\xe3o do Brasil de 1967","constituicao",C.fJ,C.a8U)
A.bTR=new B.bJ("cf1946","Constitui\xe7\xe3o de 1946","CF/1946","Constitui\xe7\xe3o dos Estados Unidos do Brasil de 1946","constituicao",C.dE,C.a8E)
A.bTb=new B.bJ("cf1937","Constitui\xe7\xe3o de 1937 (Polaca)","CF/1937","Constitui\xe7\xe3o de 1937 (Estado Novo / Get\xfalio Vargas)","constituicao",C.dE,C.adh)
A.bTI=new B.bJ("cf1934","Constitui\xe7\xe3o de 1934","CF/1934","Constitui\xe7\xe3o dos Estados Unidos do Brasil de 1934","constituicao",C.hl,C.aaW)
A.bTT=new B.bJ("cf1891","Constitui\xe7\xe3o de 1891","CF/1891","Primeira Constitui\xe7\xe3o Republicana do Brasil","constituicao",C.hl,C.aeZ)
A.bU6=new B.bJ("cf1824","Constitui\xe7\xe3o Imperial de 1824","CF/1824","Constitui\xe7\xe3o Pol\xedtica do Imp\xe9rio do Brasil de 1824","constituicao",C.u1,C.a5y)
A.bUr=new B.bJ("cp","C\xf3digo Penal","CP","Decreto-Lei n\xba 2.848/1940","codigo",C.cu,C.a50)
A.bUf=new B.bJ("cc","C\xf3digo Civil","CC","Lei n\xba 10.406/2002","codigo",C.ai,C.a8v)
A.bUq=new B.bJ("cpc","C\xf3digo de Processo Civil","CPC","Lei n\xba 13.105/2015","codigo",C.d8,C.adf)
A.bUg=new B.bJ("cpp","C\xf3digo de Processo Penal","CPP","Decreto-Lei n\xba 3.689/1941","codigo",C.h0,C.aeF)
A.bUR=new B.bJ("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Lei n\xba 5.172/1966","codigo",C.aj,C.a5O)
A.bUO=new B.bJ("cdc","C\xf3digo de Defesa do Consumidor","CDC","Lei n\xba 8.078/1990","codigo",C.f6,C.aal)
A.bU7=new B.bJ("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT","Decreto-Lei n\xba 5.452/1943","codigo",C.cG,C.a67)
A.bTl=new B.bJ("ctb","C\xf3digo de Tr\xe2nsito Brasileiro","CTB","Lei n\xba 9.503/1997","codigo",C.cq,C.aep)
A.bTk=new B.bJ("ce","C\xf3digo Eleitoral","CE","Lei n\xba 4.737/1965","codigo",C.ei,C.aar)
A.bT8=new B.bJ("cpm","C\xf3digo Penal Militar","CPM","Decreto-Lei n\xba 1.001/1969","codigo",C.cV,C.a9a)
A.bUx=new B.bJ("cppm","C\xf3digo de Processo Penal Militar","CPPM","Decreto-Lei n\xba 1.002/1969","codigo",C.eX,C.a6d)
A.bUs=new B.bJ("cflor","C\xf3digo Florestal","CF/2012","Lei n\xba 12.651/2012","codigo",C.ei,C.a87)
A.bUl=new B.bJ("ccom","C\xf3digo Comercial","CCom","Lei n\xba 556/1850","codigo",C.u3,C.aab)
A.bU1=new B.bJ("cba","C\xf3digo Brasileiro de Aeron\xe1utica","CBA","Lei n\xba 7.565/1986","codigo",C.jG,C.aec)
A.bVd=new B.bJ("cagua","C\xf3digo de \xc1guas","CAgua","Decreto n\xba 24.643/1934","codigo",C.fG,C.acx)
A.bTj=new B.bJ("cmin","C\xf3digo de Minas","CMin","Decreto-Lei n\xba 227/1967","codigo",C.tS,C.aa5)
A.bTt=new B.bJ("ctel","C\xf3digo Brasileiro de Telecomunica\xe7\xf5es","CTel","Lei n\xba 4.117/1962","codigo",C.cD,C.a7U)
A.bV0=new B.bJ("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Lei n\xba 8.069/1990","estatuto",C.dn,C.af0)
A.bTL=new B.bJ("ei","Estatuto do Idoso","EI","Lei n\xba 10.741/2003","estatuto",C.cG,C.a5q)
A.bUD=new B.bJ("epd","Estatuto da Pessoa com Defici\xeancia","PCD","Lei n\xba 13.146/2015","estatuto",C.oA,C.aff)
A.bTo=new B.bJ("eir","Estatuto da Igualdade Racial","EIR","Lei n\xba 12.288/2010","estatuto",C.ai,C.afi)
A.bTp=new B.bJ("ec","Estatuto da Cidade","EC","Lei n\xba 10.257/2001","estatuto",C.aj,C.a8A)
A.bVa=new B.bJ("ed","Estatuto do Desarmamento","ED","Lei n\xba 10.826/2003","estatuto",C.cu,C.aeD)
A.bTc=new B.bJ("eoab","Estatuto da OAB","EOAB","Estatuto da Advocacia e da OAB \xb7 Lei 8.906/94","estatuto",C.bj,C.ae4)
A.bTx=new B.bJ("et","Estatuto do Torcedor","ET","Lei n\xba 10.671/2003","estatuto",C.ei,C.a7M)
A.bUb=new B.bJ("ej","Estatuto da Juventude","EJ","Lei n\xba 12.852/2013","estatuto",C.Cd,C.aaV)
A.bU8=new B.bJ("em","Estatuto dos Militares","EM","Lei n\xba 6.880/1980","estatuto",C.ka,C.adq)
A.bUU=new B.bJ("eind","Estatuto do \xcdndio","EInd","Lei n\xba 6.001/1973","estatuto",C.dE,C.adO)
A.bUa=new B.bJ("eterra","Estatuto da Terra","ETerra","Lei n\xba 4.504/1964","estatuto",C.dM,C.aeA)
A.bTN=new B.bJ("emig","Estatuto da Migra\xe7\xe3o","EMig","Lei n\xba 13.445/2017","estatuto",C.fG,C.a6x)
A.bUP=new B.bJ("eref","Estatuto do Refugiado","ERef","Lei n\xba 9.474/1997","estatuto",C.cD,C.a6J)
A.bV4=new B.bJ("emet","Estatuto da Metr\xf3pole","EMet","Lei n\xba 13.089/2015","estatuto",C.nd,C.ad7)
A.bV9=new B.bJ("emus","Estatuto dos Museus","EMus","Lei n\xba 11.904/2009","estatuto",C.bV,C.a9g)
A.bU2=new B.bJ("eme","Estatuto Nacional da Microempresa","EME","LC n\xba 123/2006","estatuto",C.kd,C.afk)
A.bTq=new B.bJ("epc","Estatuto da Pessoa com C\xe2ncer","EPC","Lei n\xba 14.238/2021","estatuto",C.cn,C.aco)
A.bV8=new B.bJ("lep","Lei de Execu\xe7\xe3o Penal","LEP","Lei n\xba 7.210/1984","lei-especial",C.cV,C.acR)
A.bUj=new B.bJ("lmp","Lei Maria da Penha","LMP","Lei n\xba 11.340/2006","lei-especial",C.cn,C.a4B)
A.bTA=new B.bJ("ld","Lei de Drogas","LD","Lei n\xba 11.343/2006","lei-especial",C.eX,C.aa0)
A.bUN=new B.bJ("loc","Lei de Organiza\xe7\xe3o Criminosa","LOC","Lei n\xba 12.850/2013","lei-especial",C.iB,C.a6Z)
A.bTF=new B.bJ("laa","Lei de Abuso de Autoridade","LAA","Lei n\xba 13.869/2019","lei-especial",C.qe,C.afC)
A.bUh=new B.bJ("lit","Lei de Intercepta\xe7\xe3o Telef\xf4nica","LIT","Lei n\xba 9.296/1996","lei-especial",C.cD,C.a81)
A.bUv=new B.bJ("l8112","Estatuto dos Servidores Federais","L8112","Lei n\xba 8.112/1990","lei-especial",C.bj,C.a9t)
A.bUW=new B.bJ("lia","Lei de Improbidade Administrativa","LIA","Lei n\xba 8.429/1992","lei-especial",C.j4,C.aaO)
A.bTs=new B.bJ("nll","Nova Lei de Licita\xe7\xf5es","NLL","Lei n\xba 14.133/2021","lei-especial",C.jc,C.aax)
A.bUc=new B.bJ("lms","Lei do Mandado de Seguran\xe7a","LMS","Lei n\xba 12.016/2009","lei-especial",C.f8,C.a9w)
A.bV7=new B.bJ("lacp","Lei da A\xe7\xe3o Civil P\xfablica","LACP","Lei n\xba 7.347/1985","lei-especial",C.oC,C.a53)
A.bV3=new B.bJ("lje","Lei dos Juizados Especiais","LJE","Lei n\xba 9.099/1995","lei-especial",C.jb,C.a7e)
A.bTd=new B.bJ("lgpd","Lei Geral de Prote\xe7\xe3o de Dados","LGPD","Lei n\xba 13.709/2018","lei-especial",C.fG,C.aa3)
A.bUX=new B.bJ("mci","Marco Civil da Internet","MCI","Lei n\xba 12.965/2014","lei-especial",C.qv,C.aeL)
A.bTu=new B.bJ("lf","Lei de Fal\xeancias e Recupera\xe7\xe3o","LF","Lei n\xba 11.101/2005","lei-especial",C.u3,C.afw)
A.bUI=new B.bJ("la","Lei de Arbitragem","LA","Lei n\xba 9.307/1996","lei-especial",C.ox,C.a6Y)
A.bUG=new B.bJ("li","Lei do Inquilinato","LI","Lei n\xba 8.245/1991","lei-especial",C.kd,C.a51)
A.bU5=new B.bJ("lrp","Lei de Registros P\xfablicos","LRP","Lei n\xba 6.015/1973","lei-especial",C.tS,C.a5w)
A.bUt=new B.bJ("loman","Lei Org\xe2nica da Magistratura","LOMAN","LC n\xba 35/1979","lei-especial",C.ka,C.a4R)
A.bUS=new B.bJ("lat","Lei Antiterrorismo","LAT","Lei n\xba 13.260/2016","lei-especial",C.n6,C.a9Y)
A.bU3=new B.bJ("lindb","Lei de Introdu\xe7\xe3o \xe0s Normas do Direito Brasileiro","LINDB","Decreto-Lei n\xba 4.657/1942","lei-especial",C.f5,C.adl)
A.bU4=new B.bJ("lch","Lei de Crimes Hediondos","LCH","Lei n\xba 8.072/1990","lei-especial",C.iB,C.a5p)
A.bUL=new B.bJ("ltort","Lei de Tortura","LTort","Lei n\xba 9.455/1997","lei-especial",C.eh,C.a9d)
A.bTM=new B.bJ("lca","Lei de Crimes Ambientais","LCA","Lei n\xba 9.605/1998","lei-especial",C.L0,C.ad8)
A.bUZ=new B.bJ("lrac","Lei de Racismo","LRac","Lei n\xba 7.716/1989","lei-especial",C.hl,C.aeh)
A.bVb=new B.bJ("llav","Lei de Lavagem de Dinheiro","LLav","Lei n\xba 9.613/1998","lei-especial",C.tV,C.aej)
A.bTU=new B.bJ("lpaf","Lei de Processo Administrativo Federal","LPAF","Lei n\xba 9.784/1999","lei-especial",C.u6,C.ad_)
A.bU_=new B.bJ("lrf","Lei de Responsabilidade Fiscal","LRF","LC n\xba 101/2000","lei-especial",C.n8,C.a9N)
A.bVc=new B.bJ("lai","Lei de Acesso \xe0 Informa\xe7\xe3o","LAI","Lei n\xba 12.527/2011","lei-especial",C.qv,C.adU)
A.bTH=new B.bJ("lap","Lei da A\xe7\xe3o Popular","LAP","Lei n\xba 4.717/1965","lei-especial",C.cD,C.acs)
A.bTW=new B.bJ("lcp","Lei de Contraven\xe7\xf5es Penais","LCP","Decreto-Lei n\xba 3.688/1941","lei-especial",C.eX,C.acW)
A.bTY=new B.bJ("ldb","Lei de Diretrizes e Bases da Educa\xe7\xe3o","LDB","Lei n\xba 9.394/1996","lei-especial",C.jc,C.aeU)
A.bUA=new B.bJ("lomp","Lei Org\xe2nica do Minist\xe9rio P\xfablico","LOMP","Lei n\xba 8.625/1993","lei-especial",C.f8,C.adV)
A.bUH=new B.bJ("lsa","Lei das Sociedades por A\xe7\xf5es","LSA","Lei n\xba 6.404/1976","lei-especial",C.u3,C.aa8)
A.bU9=new B.bJ("lpi","Lei de Propriedade Industrial","LPI","Lei n\xba 9.279/1996","lei-especial",C.ox,C.af7)
A.bUi=new B.bJ("lda","Lei de Direitos Autorais","LDA","Lei n\xba 9.610/1998","lei-especial",C.fJ,C.a7A)
A.bUu=new B.bJ("lace","Lei Anticorrup\xe7\xe3o Empresarial","LACE","Lei n\xba 12.846/2013","lei-especial",C.cV,C.aa7)
A.bUp=new B.bJ("lcon","Lei de Concess\xf5es","LCon","Lei n\xba 8.987/1995","lei-especial",C.jG,C.aav)
A.bTX=new B.bJ("lppp","Lei de PPPs","LPPP","Lei n\xba 11.079/2004","lei-especial",C.jc,C.a8_)
A.bTQ=new B.bJ("lhd","Lei do Habeas Data","LHD","Lei n\xba 9.507/1997","lei-especial",C.oC,C.abr)
A.bV2=new B.bJ("lmi","Lei do Mandado de Injun\xe7\xe3o","LMI","Lei n\xba 13.300/2016","lei-especial",C.cD,C.a5j)
A.bUE=new B.bJ("lpp","Lei dos Partidos Pol\xedticos","LPP","Lei n\xba 9.096/1995","lei-especial",C.f5,C.adu)
A.bTP=new B.bJ("lele","Lei das Elei\xe7\xf5es","LEle","Lei n\xba 9.504/1997","lei-especial",C.qt,C.a6n)
A.bUQ=new B.bJ("lfl","Lei da Ficha Limpa","LFL","LC n\xba 135/2010","lei-especial",C.jb,C.a70)
A.bUF=new B.bJ("lcsf","Lei de Crimes contra o Sistema Financeiro","LCSF","Lei n\xba 7.492/1986","lei-especial",C.dE,C.a5Y)
A.bTn=new B.bJ("lpt","Lei de Prote\xe7\xe3o de Testemunhas","LPT","Lei n\xba 9.807/1999","lei-especial",C.ka,C.a54)
A.bVe=new B.bJ("lpsu","Lei de Parcelamento do Solo Urbano","LPSU","Lei n\xba 6.766/1979","lei-especial",C.dM,C.abi)
A.bUT=new B.bJ("lalp","Lei de Aliena\xe7\xe3o Parental","LAlP","Lei n\xba 12.318/2010","lei-especial",C.cn,C.aao)
A.bUm=new B.bJ("lalim","Lei de Alimentos","LAlim","Lei n\xba 5.478/1968","lei-especial",C.dn,C.acN)
A.bUz=new B.bJ("lcade","Lei do CADE / Antitruste","LCADE","Lei n\xba 12.529/2011","lei-especial",C.j4,C.aeO)
A.bTm=new B.bJ("lsus","Lei do SUS","LSUS","Lei n\xba 8.080/1990","lei-especial",C.j8,C.acu)
A.bTD=new B.bJ("lbio","Lei de Biosseguran\xe7a","LBio","Lei n\xba 11.105/2005","lei-especial",C.qk,C.afu)
A.bUy=new B.bJ("lci","Lei de Crimes Inform\xe1ticos","LCI","Lei n\xba 12.737/2012","lei-especial",C.qv,C.a5r)
A.bTS=new B.bJ("line","Lei de Inelegibilidades","LIne","LC n\xba 64/1990","lei-especial",C.cD,C.acD)
A.bTh=new B.bJ("lotcu","Lei Org\xe2nica do TCU","LOTCU","Lei n\xba 8.443/1992","lei-especial",C.tX,C.ae2)
A.bVj=new B.bJ("lle","Lei de Liberdade Econ\xf4mica","LLE","Lei n\xba 13.874/2019","lei-especial",C.ox,C.a59)
A.bTK=new B.bJ("ces","C\xf3digo de \xc9tica do Servidor P\xfablico","CES","Decreto n\xba 1.171/1994","lei-especial",C.ka,C.a6l)
A.bVh=new B.bJ("lmls","Marco Legal das Startups","LMLS","LC n\xba 182/2021","lei-especial",C.kd,C.a6t)
A.bTv=new B.bJ("lrt","Reforma Tribut\xe1ria","LRT","LC n\xba 214/2025","lei-especial",C.n8,C.a4J)
A.bTy=new B.bJ("lei-desapropriacao","Lei de Desapropria\xe7\xe3o","LDES","Decreto-Lei n\xba 3.365/1941","lei-especial",C.fJ,C.a4Q)
A.bTr=new B.bJ("lei-identificacao-criminal","Lei de Identifica\xe7\xe3o Criminal","LIC","Lei n\xba 12.037/2009","lei-especial",C.qt,C.aaP)
A.bTZ=new B.bJ("lei-adpf","Lei da ADPF","ADPF","Lei n\xba 9.882/1999","lei-especial",C.bj,C.adw)
A.bTg=new B.bJ("lei-adi-adc","Lei da ADI e ADC","ADI/ADC","Lei n\xba 9.868/1999","lei-especial",C.j4,C.a7x)
A.bUe=new B.bJ("lei-juizados-fazenda","Juizados Especiais da Fazenda P\xfablica","JEFP","Lei n\xba 12.153/2009","lei-especial",C.jb,C.a5f)
A.bU0=new B.bJ("lei-juizados-federais","Juizados Especiais Federais","JEF","Lei n\xba 10.259/2001","lei-especial",C.j8,C.af3)
A.bTG=new B.bJ("lei-crimes-responsabilidade","Crimes de Responsabilidade","LCR","Lei n\xba 1.079/1950","lei-especial",C.eX,C.a8h)
A.bTi=new B.bJ("lei-crimes-tributario","Crimes contra a Ordem Tribut\xe1ria","LCOT","Lei n\xba 8.137/1990","lei-especial",C.dE,C.ab5)
A.bTz=new B.bJ("lei-defensoria","Lei Org\xe2nica da Defensoria P\xfablica","LODP","LC n\xba 80/1994","lei-especial",C.jc,C.a4X)
A.bV1=new B.bJ("lei-governo-digital","Lei do Governo Digital","LGD","Lei n\xba 14.129/2021","lei-especial",C.fG,C.a4G)
A.bUw=new B.bJ("lei-residuos-solidos","Pol\xedtica Nacional de Res\xedduos S\xf3lidos","PNRS","Lei n\xba 12.305/2010","lei-especial",C.ei,C.a7E)
A.bV_=new B.bJ("lei-superendividamento","Lei do Superendividamento","LSUPER","Lei n\xba 14.181/2021","lei-especial",C.f6,C.a66)
A.bTa=new B.bJ("lei-greve","Lei de Greve","LGREV","Lei n\xba 7.783/1989","lei-especial",C.cV,C.a7t)
A.bVf=new B.bJ("lei-prisao-temporaria","Lei de Pris\xe3o Tempor\xe1ria","LPTEMP","Lei n\xba 7.960/1989","lei-especial",C.iB,C.aex)
A.bVg=new B.bJ("lei-pacote-anticrime","Pacote Anticrime","PAC","Lei n\xba 13.964/2019","lei-especial",C.eh,C.afx)
A.bTJ=new B.bJ("lei-meio-ambiente","Pol\xedtica Nacional do Meio Ambiente","PNMA","Lei n\xba 6.938/1981","lei-especial",C.qk,C.aaF)
A.bV5=new B.bJ("lei-recursos-hidricos","Pol\xedtica Nacional de Recursos H\xeddricos","PNRH","Lei n\xba 9.433/1997","lei-especial",C.jG,C.a99)
A.bV6=new B.bJ("lei-mediacao","Lei de Media\xe7\xe3o","LMED","Lei n\xba 13.140/2015","lei-especial",C.f8,C.ab7)
A.bTB=new B.bJ("lei-execucao-fiscal","Lei de Execu\xe7\xe3o Fiscal","LEF","Lei n\xba 6.830/1980","lei-especial",C.xn,C.a5d)
A.bUC=new B.bJ("lei-henry-borel","Lei Henry Borel","LHB","Lei n\xba 14.344/2022","lei-especial",C.cn,C.a5U)
A.bTO=new B.bJ("lei-escuta-protegida","Lei da Escuta Protegida","LEPPROT","Lei n\xba 13.431/2017","lei-especial",C.n6,C.a9P)
A.bUJ=new B.bJ("lei-sinase","SINASE","SINASE","Lei n\xba 12.594/2012","lei-especial",C.cG,C.a6i)
A.bTV=new B.bJ("lei-oscip","Lei das OSCIP","LOSCIP","Lei n\xba 9.790/1999","lei-especial",C.f5,C.abs)
A.bUK=new B.bJ("lbps","Lei de Benef\xedcios da Previd\xeancia","LBPS","Lei n\xba 8.213/1991","previdenciario",C.j8,C.afa)
A.bUd=new B.bJ("lcss","Lei do Custeio da Seguridade Social","LCSS","Lei n\xba 8.212/1991","previdenciario",C.jE,C.act)
A.bTe=new B.bJ("lpc","Lei da Previd\xeancia Complementar","LPC","LC n\xba 109/2001","previdenciario",C.m1,C.a9e)
A.bTf=new B.bJ("loas","Lei Org\xe2nica da Assist\xeancia Social","LOAS","Lei n\xba 8.742/1993","previdenciario",C.j8,C.a6o)
A.bUY=new B.bJ("ced2015","C\xf3digo de \xc9tica e Disciplina da OAB","CED/2015","C\xf3digo de \xc9tica e Disciplina (Resolu\xe7\xe3o 02/2015)","oab",C.cu,C.a7K)
A.bTE=new B.bJ("ced1995","C\xf3digo de \xc9tica Hist\xf3rico de 1995","CED/1995","C\xf3digo de \xc9tica e Disciplina da OAB (Hist\xf3rico 1995)","oab",C.cu,C.adc)
A.bUB=new B.bJ("reg_oab","Regulamento Geral da OAB","RG/OAB","Regulamento Geral do Estatuto da Advocacia e da OAB","oab",C.aj,C.a5Z)
A.bUV=new B.bJ("prov205","Marketing e Publicidade na Internet","PROV. 205/21","Marketing e Publicidade Jur\xeddica na Internet","oab",C.ai,C.acc)
A.bVi=new B.bJ("prov188","Investiga\xe7\xe3o Defensiva do Advogado","PROV. 188/18","Regulamenta o Exerc\xedcio da Investiga\xe7\xe3o Defensiva","oab",C.ai,C.aaA)
A.bUn=new B.bJ("prov112","Sociedades de Advogados","PROV. 112/06","Sociedades Simples e Unipessoais de Advocacia","oab",C.ai,C.abq)
A.bT9=new B.bJ("prov144","Exame de Ordem Unificado","PROV. 144/11","Normas do Exame de Ordem Unificado Nacional","oab",C.ai,C.abc)
A.bTw=new B.bJ("res02","Aprova\xe7\xe3o do C\xf3digo de \xc9tica","RES. 02/15","Aprova o C\xf3digo de \xc9tica e Disciplina da OAB","oab",C.cG,C.a5L)
A.bUk=new B.bJ("res01","Regimento Interno do CFOAB","RES. 01/11","Regimento Interno do Conselho Federal da OAB","oab",C.cG,C.a4E)
A.aae=x([A.bUM,A.bTC,A.bUo,A.bTR,A.bTb,A.bTI,A.bTT,A.bU6,A.bUr,A.bUf,A.bUq,A.bUg,A.bUR,A.bUO,A.bU7,A.bTl,A.bTk,A.bT8,A.bUx,A.bUs,A.bUl,A.bU1,A.bVd,A.bTj,A.bTt,A.bV0,A.bTL,A.bUD,A.bTo,A.bTp,A.bVa,A.bTc,A.bTx,A.bUb,A.bU8,A.bUU,A.bUa,A.bTN,A.bUP,A.bV4,A.bV9,A.bU2,A.bTq,A.bV8,A.bUj,A.bTA,A.bUN,A.bTF,A.bUh,A.bUv,A.bUW,A.bTs,A.bUc,A.bV7,A.bV3,A.bTd,A.bUX,A.bTu,A.bUI,A.bUG,A.bU5,A.bUt,A.bUS,A.bU3,A.bU4,A.bUL,A.bTM,A.bUZ,A.bVb,A.bTU,A.bU_,A.bVc,A.bTH,A.bTW,A.bTY,A.bUA,A.bUH,A.bU9,A.bUi,A.bUu,A.bUp,A.bTX,A.bTQ,A.bV2,A.bUE,A.bTP,A.bUQ,A.bUF,A.bTn,A.bVe,A.bUT,A.bUm,A.bUz,A.bTm,A.bTD,A.bUy,A.bTS,A.bTh,A.bVj,A.bTK,A.bVh,A.bTv,A.bTy,A.bTr,A.bTZ,A.bTg,A.bUe,A.bU0,A.bTG,A.bTi,A.bTz,A.bV1,A.bUw,A.bV_,A.bTa,A.bVf,A.bVg,A.bTJ,A.bV5,A.bV6,A.bTB,A.bUC,A.bTO,A.bUJ,A.bTV,A.bUK,A.bUd,A.bTe,A.bTf,A.bUY,A.bTE,A.bUB,A.bUV,A.bVi,A.bUn,A.bT9,A.bTw,A.bUk],y.J)
A.bNF=new D.ju("C\xf3digos",C.kz,C.bj)
A.bNC=new D.ju("Estatutos",C.E2,C.fJ)
A.bNB=new D.ju("Leis Penais",C.eA,C.cV)
A.bNE=new D.ju("OAB",C.dg,C.oE)
A.bNz=new D.ju("Ordin\xe1rias",C.yp,C.fG)
A.bNv=new D.ju("Complementares",C.yp,C.qt)
A.bNA=new D.ju("Decretos",C.E2,C.j8)
A.bNx=new D.ju("Decretos-Leis",C.E2,C.kd)
A.bNw=new D.ju("Leis Especiais",Am.ln,C.cn)
A.aag=x([A.bNF,A.bNC,A.bNB,A.bNE,A.bNz,A.bNv,A.bNA,A.bNx,A.bNw,A4.a4d],y.U)
A.Fq=x([],D.K("q<vp>"))
A.abA=x([],y.s)
A.aP0=new B.oj("codigos","C\xf3digos principais")
A.aP4=new B.oj("estatutos","Estatutos")
A.aOZ=new B.oj("leis-penais","Leis Penais")
A.aP5=new B.oj("leis-especiais","Leis Especiais")
A.aP1=new B.oj("ordinarias","Leis Ordin\xe1rias")
A.aP2=new B.oj("complementares","Leis Complementares")
A.aP7=new B.oj("decretos-leis","Decretos-Leis")
A.aP3=new B.oj("decretos","Decretos")
A.aP_=new B.oj("medidas-provisorias","Medidas Provis\xf3rias")
A.aP6=new B.oj("oab","OAB")
A.FU=x([A.aP0,A.aP4,A.aOZ,A.aP5,A.aP1,A.aP2,A.aP7,A.aP3,A.aP_,A.aP6],D.K("q<oj>"))
A.d76={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xf3":12,"\xf2":13,"\xf4":14,"\xf5":15,"\xf6":16,"\xfa":17,"\xf9":18,"\xfb":19,"\xfc":20,"\xe7":21,"\xf1":22}
A.cTs=new D.a2(A.d76,["a","a","a","a","a","e","e","e","e","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],y.w)
A.d6F={cf88:0,cp:1,cc:2,cpc:3,cpp:4,ctn:5,cdc:6,clt:7,ctb:8,ce:9,cpm:10,cppm:11,cflor:12,ccom:13,cba:14,cagua:15,cmin:16,ctel:17}
A.cZc=new D.a2(A.d6F,["Constitui\xe7\xe3o","Penal","Civil","Processo Civil","Processo Penal","Tribut\xe1rio","Consumidor","Trabalho","Tr\xe2nsito","Eleitoral","Penal Militar","Processo Penal Militar","Florestal","Comercial","Aeron\xe1utica","\xc1guas","Minas","Telecomunica\xe7\xf5es"],y.w)
A.d6s={cp:0,cc:1,cf88:2,l8112:3,cpc:4,cpp:5,clt:6,ctn:7,cdc:8,eca:9,lbps:10,"lei-meio-ambiente":11}
A.zf=new D.a2(A.d6s,["penal","civil","constitucional","administrativo","processo-civil","processo-penal","trabalho","tributario","consumidor","crianca-adolescente","previdenciario","ambiental"],y.w)
A.d8j={"C\xf3digos":0,Estatutos:1,"Leis Penais":2,OAB:3,"Ordin\xe1rias":4,Complementares:5,Decretos:6,"Decretos-Leis":7,"Leis Especiais":8,"Medidas Provis\xf3rias":9}
A.QJ=new D.a2(A.d8j,["codigos","estatutos","leis-penais","oab","ordinarias","complementares","decretos","decretos-leis","leis-especiais","medidas-provisorias"],y.w)
A.dOZ=new D.ac(null,120,null,null)
A.dPh=new L.da(A.dOZ,null)
A.dY8=new D.t(!0,C.f,null,null,null,null,22,C.ao,null,0.4,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dMj=new D.eI(C.cK,C.eJ,4)
A.c3V=x([A.dMj],D.K("q<eI>"))
A.e5o=new D.t(!0,C.f,null,null,null,null,15,C.Y,null,-0.3,null,null,null,null,null,null,null,null,null,null,null,null,A.c3V,null,null,null)
A.ea3=new D.E("Ouvir o art. 5\xba do C\xf3digo Penal",null,null,null,null,null,null,null,null,null,null)
A.ec8=new D.E("Mostrar mais artigos",null,null,null,null,null,null,null,null,null,null)
A.efy=new D.E("Limpar busca",null,null,null,null,null,null,null,null,null,null)
A.eg7=new D.E("P\xedlulas em breve",null,A9.wC,null,null,null,null,null,null,null,null)
A.el4=new D.E("Todas as leis",null,null,null,null,null,null,null,null,null,null)
A.elf=new D.E("Nenhuma lei encontrada",null,A3.cI,null,null,null,null,null,null,null,null)
A.fdt=new D.z("voltar-topo-pilulas",y.O)})()};
(a=>{a["N5PT70JREujyHEe1gm74Sh+aVSI="]=a.current})($__dart_deferred_initializers__);