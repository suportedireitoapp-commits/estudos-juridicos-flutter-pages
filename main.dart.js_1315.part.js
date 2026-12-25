((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,D,C,S,T,U,O,V,K,N,W,P,X,Y,Z,A_,A0,A1,A2,A3,B={axp:function axp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},aws:function aws(d,e){this.c=d
this.a=e},bi3:function bi3(d,e){this.a=d
this.b=e},bi2:function bi2(d,e){this.a=d
this.b=e},axq:function axq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},aEM:function aEM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},bSl:function bSl(){},bSk:function bSk(d){this.a=d},
Cv(d){var x,w,v=A.zh.h(0,d)
if(v==null)return null
for(x=0;x<13;++x){w=A.a6F[x]
if(w.a===v)return w}return null},
dWt(d){var x=y.k
x=D.G(new D.S(A.a8p,new B.dLP(d),x),x.i("J.E"))
C.c.b9(x,new B.dLQ())
return x},
Mz(d,e){var x,w
for(x=0;x<100;++x){w=A.a8p[x]
if(w.a===d&&w.b===e)return w}return null},
aqM(d){var x,w={}
w.a=d.toLowerCase()
A.cTp.aU(0,new B.dL5(w))
w=w.a
x=D.R("[^a-z0-9]+",!0,!1,!1,!1)
return C.b.q(D.a6(w,x," "))},
eOB(d,e){var x,w=y.V,v=new D.S(D.a(B.aqM(e).split(" "),w),new B.dJk(),y.B)
if(!v.gS(0).t())return!0
w=D.a([d.b,d.c,d.d],w)
C.c.v(w,d.r)
x=B.aqM(C.c.a3(w," "))
return v.cG(0,new B.dJl(x,D.a6(x," ","")))},
eKQ(d){var x,w,v=d.a
if(v==="cf88")return"codigos"
x=d.e
if(x==="constituicao")return"constituicoes-antigas"
if(x==="codigo")return"codigos"
if(x==="oab")return"oab"
if(x==="estatuto"||C.b.O(d.b,"Estatuto"))return"estatutos"
if(C.Sq.k(0,v))return"leis-penais"
w=d.d
x=D.R("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(x.b.test(w))return"complementares"
if(C.b.O(w,"Decreto-Lei"))return"decretos-leis"
x=D.R("^Decreto\\b",!0,!1,!1,!1)
if(x.b.test(w))return"decretos"
if(!C.b.k(w,"Medida Provis\xf3ria")){x=D.R("^MP\\b",!0,!1,!1,!1)
x=x.b.test(w)}else x=!0
if(x)return"medidas-provisorias"
if(C.Sr.k(0,v))return"leis-especiais"
return"ordinarias"},
a3u(d){var x=y.c,w=D.G(new D.S(A.aaf,new B.dJo(d),x),x.i("J.E"))
return w},
eEm(d){var x,w,v
if(d==null)x=null
else{w=J.a2(d)
w=D.a6(w,"#","")
x=w}if(x==null)x=""
v=D.b7(x,16)
if(v==null||x.length!==6)return M.Lt
return D.d8((v|4278190080)>>>0)},
dRx(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l="pilula_id"
if(!y.f.b(d))return m
x=new B.bur(d)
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
p=B.eEm(w.h(d,"cor"))
o=w.h(d,"duracao")
o=o==null?m:J.a2(o)
w=w.h(d,"audio_url")
w=w==null?m:J.a2(w)
n=v==null?m:J.a2(v)
return new B.lF(u,t,s,r,q,x,p,o,w,D.en(n==null?"":n))},
exq(d){return new B.KP(d,null)},
dxq(d,e,f,g,h,i,j,k){return D.ad(d,!1).ai(D.bl(new B.dxv(e,k,g,h,f,i,j),new D.fu("atalho-"+e,null),y.H))},
ea6(d){var x,w,v,u,t,s
for(x=d.toLowerCase().split(""),w=x.length,v=0,u="";v<w;++v){t=x[v]
s=C.nE.h(0,t)
u+=s==null?t:s}return u.charCodeAt(0)==0?u:u},
Tj:function Tj(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aTL:function aTL(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cIm:function cIm(d){this.a=d},
cIn:function cIn(d){this.a=d},
cIz:function cIz(d){this.a=d},
cIb:function cIb(d,e){this.a=d
this.b=e},
cIo:function cIo(d){this.a=d},
cIc:function cIc(d){this.a=d},
cIB:function cIB(d,e){this.a=d
this.b=e},
cIa:function cIa(d,e){this.a=d
this.b=e},
bL:function bL(d,e,f,g,h,i,j){var _=this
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
dLP:function dLP(d){this.a=d},
dLQ:function dLQ(){},
dL5:function dL5(d){this.a=d},
dJk:function dJk(){},
dJl:function dJl(d,e){this.a=d
this.b=e},
dJo:function dJo(d){this.a=d},
oj:function oj(d,e){this.a=d
this.b=e},
lF:function lF(d,e,f,g,h,i,j,k,l,m){var _=this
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
bur:function bur(d){this.a=d},
bus:function bus(){},
buw:function buw(d){this.a=d},
but:function but(){},
buu:function buu(d){this.a=d},
buv:function buv(d){this.a=d},
bux:function bux(d){this.a=d},
vp:function vp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=g},
KP:function KP(d,e){this.e=d
this.a=e},
amK:function amK(d,e,f,g,h,i){var _=this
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
dgl:function dgl(d,e){this.a=d
this.b=e},
dgm:function dgm(d,e){this.a=d
this.b=e},
dgh:function dgh(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dgE:function dgE(d){this.a=d},
dge:function dge(d){this.a=d},
dgf:function dgf(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dgO:function dgO(d){this.a=d},
dgP:function dgP(d){this.a=d},
dgN:function dgN(d,e){this.a=d
this.b=e},
dgd:function dgd(d){this.a=d},
dgc:function dgc(d,e){this.a=d
this.b=e},
dg7:function dg7(d,e,f){this.a=d
this.b=e
this.c=f},
dg8:function dg8(d,e){this.a=d
this.b=e},
dgk:function dgk(){},
dgQ:function dgQ(d){this.a=d},
dgg:function dgg(d,e){this.a=d
this.b=e},
dgi:function dgi(d,e){this.a=d
this.b=e},
dgj:function dgj(d){this.a=d},
dgR:function dgR(d){this.a=d},
dgK:function dgK(d){this.a=d},
dgL:function dgL(d){this.a=d},
dgM:function dgM(d){this.a=d},
dgJ:function dgJ(d){this.a=d},
dg5:function dg5(d,e,f){this.a=d
this.b=e
this.c=f},
dg6:function dg6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dg4:function dg4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dfV:function dfV(d,e){this.a=d
this.b=e},
dfW:function dfW(d,e){this.a=d
this.b=e},
dfX:function dfX(d,e){this.a=d
this.b=e},
dfY:function dfY(){},
dfZ:function dfZ(){},
dg_:function dg_(){},
dg0:function dg0(){},
dg1:function dg1(d){this.a=d},
dg2:function dg2(d){this.a=d},
dg3:function dg3(d){this.a=d},
dgb:function dgb(d,e,f){this.a=d
this.b=e
this.c=f},
dg9:function dg9(d){this.a=d},
dga:function dga(d,e){this.a=d
this.b=e},
dgv:function dgv(d){this.a=d},
dgw:function dgw(d){this.a=d},
dgx:function dgx(d){this.a=d},
dgy:function dgy(d){this.a=d},
dgz:function dgz(d,e){this.a=d
this.b=e},
dgA:function dgA(d){this.a=d},
dgB:function dgB(d,e){this.a=d
this.b=e},
dgD:function dgD(d){this.a=d},
dgt:function dgt(){},
dgC:function dgC(d){this.a=d},
dgu:function dgu(d){this.a=d},
dgG:function dgG(d,e,f){this.a=d
this.b=e
this.c=f},
dgF:function dgF(d,e,f){this.a=d
this.b=e
this.c=f},
dgp:function dgp(d,e){this.a=d
this.b=e},
dgr:function dgr(d,e,f){this.a=d
this.b=e
this.c=f},
dgq:function dgq(d,e){this.a=d
this.b=e},
dgo:function dgo(d,e){this.a=d
this.b=e},
dgs:function dgs(d){this.a=d},
dgn:function dgn(d){this.a=d},
dgH:function dgH(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dgI:function dgI(d,e){this.a=d
this.b=e},
dxv:function dxv(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j}},A,A4,F,I,A5,A6,A7,A8,A9,Aa,Ab,Ac,Ad,Ae,Af,Ag,L,Ah,Ai,Aj,Ak,G,Al,Am,An,Ao,H,Ap,Aq,Ar,As,At,Au,Q,R,M,E
J=c[1]
D=c[0]
C=c[2]
S=c[380]
T=c[419]
U=c[778]
O=c[86]
V=c[181]
K=c[206]
N=c[163]
W=c[300]
P=c[625]
X=c[198]
Y=c[212]
Z=c[378]
A_=c[395]
A0=c[615]
A1=c[371]
A2=c[189]
A3=c[655]
B=a.updateHolder(c[23],B)
A=c[860]
A4=c[773]
F=c[172]
I=c[362]
A5=c[859]
A6=c[397]
A7=c[619]
A8=c[616]
A9=c[434]
Aa=c[414]
Ab=c[830]
Ac=c[426]
Ad=c[246]
Ae=c[522]
Af=c[279]
Ag=c[196]
L=c[228]
Ah=c[188]
Ai=c[177]
Aj=c[277]
Ak=c[454]
G=c[180]
Al=c[813]
Am=c[507]
An=c[278]
Ao=c[445]
H=c[346]
Ap=c[472]
Aq=c[244]
Ar=c[227]
As=c[219]
At=c[350]
Au=c[618]
Q=c[151]
R=c[222]
M=c[376]
E=c[117]
B.axp.prototype={}
B.aws.prototype={
A(d){var x,w=D.ab(d,C.T,y.l).w.a.a
if(w>=1024)x=8
else x=w>=640?6:4
return D.dk(new B.bi3(this,x))}}
B.axq.prototype={}
B.aEM.prototype={
A(d){var x=null
return new D.ac(x,84,Aq.fU(!0,180,x,new B.bSk(this),this.c.length,x,new D.O(0,0,this.e,0),x,x,C.F,new B.bSl(),!1),x)}}
B.Tj.prototype={
K(){return new B.aTL(new D.ci(C.aS,$.aD()))},
gaq(){return this.d}}
B.aTL.prototype={
p(){var x=this.d
x.a1$=$.aD()
x.Y$=0
this.a5()},
A(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=B.ea6(C.b.q(o.e)),l=o.a
if(m.length===0)x=l.w
else{l=l.w
w=D.a3(l).i("S<1>")
x=D.G(new D.S(l,new B.cIm(m),w),w.i("J.E"))}l=o.a
w=l.c
v=y.O
u=y.p
l=D.a([new D.dL(new B.cIn(d),"Voltar",new D.z("voltar-tela-atalho-"+w,v)),C.U,D.al(l.f,l.r,n,n,n,28),C.ad,D.Z(D.d(l.d,n,1,C.y,n,n,C.k1,n,n,n),1)],u)
t=o.a.w.length
if(t!==0)l.push(D.d(""+x.length+" de "+t,n,n,n,n,n,A5.U6,n,n,n))
l=D.M(l,C.j,n,C.d,C.e,0,n,n)
t=o.a
s=D.d(t.e,n,n,n,n,n,A_.IF,n,n,n)
r=t.c
t=t.d
q=o.e.length===0?n:D.b5(n,n,n,n,A.bro,n,new D.z("limpar-busca-tela-atalho-"+r,v),new B.cIo(o),n,n,n,"Limpar busca",n)
p=D.d8(4281217078)
r=D.cT(n,C.t,!1,n,!0,C.v,n,D.cW(),o.d,n,n,n,n,n,2,D.ea(n,new D.cb(4,D.p(16),C.A),n,n,n,n,n,n,!0,new D.cb(4,D.p(16),C.A),n,n,n,n,n,p,!0,n,n,n,n,new D.cb(4,D.p(16),new D.as(o.a.r,1,C.D,-1)),n,n,n,n,n,n,n,n,A0.mK,"Buscar em "+t,n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,A.bw_,n,n,n,n,n,n,q,n,n,n,n,n,n),C.H,!0,n,n,!0,n,!1,n,C.aH,n,n,n,new D.z("busca-tela-atalho-"+r,v),n,n,n,n,n,1,n,n,!1,"\u2022",n,new B.cIz(o),n,n,n,!1,n,n,!1,n,!0,n,C.ak,n,n,n,n,n,n,n,n,n,n,n,C.bA,!0,C.ag,n,C.aQ,n,C.jY,n,n)
t=x.length
if(t===0){t=o.a
if(t.w.length===0){t=t.x
if(t.length===0)t="Nada aqui ainda."}else t='Nada encontrado para "'+C.b.q(o.e)+'" em '+t.d+". Limpe a busca para ver tudo."
t=new D.B(I.ya,D.d(t,n,n,n,n,n,A6.wy,C.I,n,n),n)}else t=D.j1(!0,n,n,new B.cIB(o,x),t,n,n,n,I.y9,n,n,C.B)
return D.by(n,C.L,D.ch(!0,D.aR(new D.b4(C.j3,D.x(D.a([new D.B(I.uv,l,n),new D.B(I.ux,s,n),new D.B(I.uw,r,n),D.Z(t,1)],u),C.n,n,C.d,C.e,0,C.i),n),n,n,n),C.W,!0),n,n,new D.z("tela-atalho-aprenda-audio-"+w,v))}}
B.bL.prototype={}
B.cv.prototype={}
B.oe.prototype={}
B.cC.prototype={
gbUM(){var x=this.b,w="Art. "+x
return x<=9?w+"\xba":w},
gaq(){return this.c},
gfn(){return this.d}}
B.oj.prototype={}
B.lF.prototype={
a5J(d){var x=this
return new B.lF(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,d)},
axt(){var x=this
return D.a5(["pilula_id",x.a,"lei_id",x.b,"lei_nome",x.c,"artigo_numero",x.d,"artigo_rotulo",x.e,"titulo",x.f,"cor","#"+C.b.aN(C.m.mM(x.r.J()&16777215,16),6,"0").toUpperCase(),"duracao",x.w,"audio_url",x.x],y.N,y.z)},
aqE(){var x=D.c9(this.axt(),y.N,y.z),w=this.y
x.m(0,"criado_em",(w==null?new D.aK(Date.now(),0,!1):w).cS().c4())
return x},
aqF(){var x=D.c9(this.axt(),y.N,y.z),w=this.y
x.m(0,"ultimo_acesso_em",(w==null?new D.aK(Date.now(),0,!1):w).cS().c4())
return x},
gaq(){return this.f},
gfn(){return this.w}}
B.bus.prototype={
yr(d){return this.bzY(d)},
bzY(d){var x=0,w=D.l(y.d),v,u=2,t=[],s,r,q,p,o
var $async$yr=D.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return D.b(O.aqG(d),$async$yr)
case 7:s=f
if(s==null||s.length===0){q=D.a([],y.s)
v=q
x=1
break}r=C.R.bu(0,s,null)
if(!y._.b(r)){q=D.a([],y.s)
v=q
x=1
break}q=y.K
q=D.G(new D.e2(J.bB(r,B.eQ1(),y.X),q),q.i("J.E"))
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
p=f?s.aqE():s.aqF()
J.be(t,p)}x=6
return D.b(O.U7(d,C.R.bh(t,null)),$async$Cb)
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
gaee(){var x,w
try{x=$.b_().b
x===$&&D.f()
return x}catch(w){return null}},
h7(){var x=0,w=D.l(y.G),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9
var $async$h7=D.h(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b9=J
x=3
return D.b(Ar.mQ("pilulas_favoritos_excluidos_v1",null,null),$async$h7)
case 3:b2=b9.tK(c1)
b9=J
x=4
return D.b(s.yr("pilulas_favoritos_v1"),$async$h7)
case 4:b3=b9.bG(c1,new B.buw(b2))
b4=D.G(b3,b3.$ti.i("J.E"))
b5=b4
x=5
return D.b(s.yr("pilulas_recentes_v1"),$async$h7)
case 5:b6=c1
b7=s.gaee()
b3=b7
if(b3==null)a5=null
else{b3=b3.gaM().e.a
a5=b3==null?null:b3.r}r=a5
if(b7==null||r==null){v=new D.a1T(b5,b6)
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
J.ei(n,o.aqE())
J.be(p,n)}x=15
return D.b(b3.Fm(p,!0,"user_id,pilula_id"),$async$h7)
case 15:case 14:x=J.cf(b6)?16:17
break
case 16:p=b7.a0("pilulas_recentes")
m=D.a([],y.t)
for(n=J.aj(b6),b3=y.N,a6=y.z;n.t();){l=n.gC(n)
k=D.H(b3,a6)
J.bo(k,"user_id",r.a)
J.ei(k,l.aqF())
J.be(m,k)}x=18
return D.b(p.Fm(m,!0,"user_id,pilula_id"),$async$h7)
case 18:case 17:x=19
return D.b(b7.a0("pilulas_favoritos").iJ(0).a9("user_id",r.a).cc(0,"created_at",!1).bB(200),$async$h7)
case 19:j=c1
x=20
return D.b(b7.a0("pilulas_recentes").iJ(0).a9("user_id",r.a).cc(0,"ultimo_acesso_em",!1).bB(30),$async$h7)
case 20:i=c1
p=y.s
h=D.a([],p)
for(n=J.aj(j);n.t();){g=n.gC(n)
f=B.dRx(s.bAr(g))
e=null
if(f!=null){e=f
if(!J.mj(b2,e.a))J.be(h,e)}}d=s.aEh(b5,h)
a0=D.a([],p)
for(p=J.aj(i);p.t();){a1=p.gC(p)
a2=B.dRx(a1)
a3=null
if(a2!=null){a3=a2
J.be(a0,a3)}}p=s.aEh(b6,a0)
a4=D.c3(p,0,D.cx(30,"count",y.S),D.a3(p).c).bo(0)
x=21
return D.b(s.Cb("pilulas_favoritos_v1",d,!0),$async$h7)
case 21:x=22
return D.b(s.Cb("pilulas_recentes_v1",a4,!1),$async$h7)
case 22:v=new D.a1T(d,a4)
x=1
break
u=2
x=9
break
case 7:u=6
b8=t.pop()
v=new D.a1T(b5,b6)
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
v=J.cU(d)
w=D.c9(v.ms(d,x,w),x,w)
x=v.h(d,"created_at")
w.m(0,u,x==null?v.h(d,u):x)
return w},
aEh(d,e){var x,w,v,u,t,s,r,q,p,o=y.A,n=D.H(y.N,o)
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
if(p<=q.gdF())s=p===q.gdF()&&r.b>q.giD()}if(s)n.m(0,u,v)}o=n.$ti.i("bp<2>")
o=D.G(new D.bp(n,o),o.i("J.E"))
C.c.b9(o,new B.but())
return o},
zc(d){return this.bUf(d)},
bUf(d){var x=0,w=D.l(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$zc=D.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return D.b(s.yr("pilulas_favoritos_v1"),$async$zc)
case 3:k=f
j=J.cU(k)
i=j.aO(k,new B.buu(d))
h=new D.aK(Date.now(),0,!1)
if(i){j=j.ed(k,new B.buv(d))
o=D.G(j,j.$ti.i("J.E"))}else{j=D.a([d.a5J(h)],y.s)
C.c.v(j,k)
o=j}x=4
return D.b(s.Cb("pilulas_favoritos_v1",o,!0),$async$zc)
case 4:j=d.a
x=5
return D.b(As.MA("pilulas_favoritos_excluidos_v1",j,i),$async$zc)
case 5:r=s.gaee()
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
J.ei(p,d.a5J(h).aqE())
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
F_(d){return this.c9l(d)},
c9l(d){var x=0,w=D.l(y.d),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$F_=D.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=new D.aK(Date.now(),0,!1)
k=D.a([d.a5J(l)],y.s)
i=C.c
h=k
g=J
x=3
return D.b(s.yr("pilulas_recentes_v1"),$async$F_)
case 3:i.v(h,g.bG(f,new B.bux(d)))
o=D.c3(k,0,D.cx(30,"count",y.S),y.A).bo(0)
x=4
return D.b(s.Cb("pilulas_recentes_v1",o,!1),$async$F_)
case 4:r=s.gaee()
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
J.ei(p,d.a5J(l).aqF())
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
gnD(){var x=this
return x.c.length===0&&x.b<=9?"Art. "+x.b+"\xba":"Art. "+x.a}}
B.KP.prototype={
K(){var x=null,w=D.i9(0,!0,x,x)
return new B.amK(w,new D.ci(C.aS,$.aD()),D.kf(!0,x,!0,!0,x,x,!1),A.Fv,A.abB,A.abB)}}
B.amK.prototype={
ga2n(){var x=this.r
if(x===$){this.a.toString
x=this.r=new B.bus()}return x},
gt9(){var x=this.ay
return x==null?this.ay=D.H(y.N,y.T):x},
gaLs(){var x,w,v,u,t=this.x,s=t==null?null:B.Cv(t.a)
if(s==null||s.e.length===0)return null
for(t=s.e,x=t.length,w=this.y,v=0;v<x;++v){u=t[v]
if(u.a===w)return u}return C.c.gN(t)},
a2(){var x,w=this
w.a7()
w.a.toString
x=$.cE()
x.af(0,w.gavL())
w.cx=!0
w.ZO()
w.Og()
w.a.toString},
p(){var x,w=this
w.aIV(!0)
x=w.cx
if(x===!0){w.a.toString
x=$.cE()
x.W(0,w.gavL())}w.d.p()
x=w.e
x.a1$=$.aD()
x.Y$=0
w.f.p()
w.a5()},
Ch(d){var x,w
if(Q.dHk(d,"",""))return null
for(x=0;x<138;++x){w=A.aaf[x]
if(w.a===d)return w}return null},
ZO(){var x=0,w=D.l(y.H),v,u=this,t
var $async$ZO=D.h(function(d,e){if(d===1)return D.i(e,w)
for(;;)switch(x){case 0:x=3
return D.b(u.ga2n().h7(),$async$ZO)
case 3:t=e
if(u.c==null){x=1
break}u.l(new B.dgl(u,t))
case 1:return D.j(v,w)}})
return D.k($async$ZO,w)},
Og(){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p
var $async$Og=D.h(function(d,e){if(d===1)return D.i(e,w)
for(;;)switch(x){case 0:x=3
return D.b(G.qZ("pilulas"),$async$Og)
case 3:p=e
if(u.c==null){x=1
break}u.l(new B.dgm(u,p))
for(t=J.aj(u.at),s=J.P(p);t.t();){r=t.gC(t).a
q=s.h(p,r)
if((q==null?null:q.c)!==!0)G.j7("pilulas",r,!1,null,!0,null)}case 1:return D.j(v,w)}})
return D.k($async$Og,w)},
bcj(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
l.a.toString
x=$.cE()
w=x.gf0()
if(w==null)return
v=w.a
u=v.split(":")
if(u.length!==2)return
t=l.Ch(u[0])
s=t==null
r=s?k:B.Cv(t.a)
q=D.b7(u[1],k)
if(s||r==null||q==null)return
if(B.Mz(r.a,q)==null)return
l.a.toString
s=x.at
p=s==null?k:C.m.ah(s.a,1000)
if(p==null)p=0
if(p<=0)return
o=C.m.U(C.l.ac(C.m.ah(x.as.a,1000)/p*100),0,100)
n=J.w(l.gt9(),v)
x=n==null
v=x?k:n.b
m=v===!0||o>=95
if((x?k:n.a)===o){v=(x?k:n.b)!==m
x=v}else x=!0
if(x)if(l.c!=null)l.l(new B.dgh(l,w,o,m,n))
l.bLz()},
aIV(d){var x,w,v,u,t,s,r,q=this
q.a.toString
x=$.cE()
w=x.gf0()
if(w==null)return
v=q.gt9()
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
bLz(){return this.aIV(!1)},
af8(d){return J.je(this.at,new B.dgE(d))},
Ix(d){return this.bbu(d)},
bbu(d){var x=0,w=D.l(y.H),v=this,u,t,s,r
var $async$Ix=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:r=v.ga2n()
x=2
return D.b(r.zc(d),$async$Ix)
case 2:x=3
return D.b(r.yr("pilulas_favoritos_v1"),$async$Ix)
case 3:u=f
t=J.je(u,new B.dge(d))
r=d.a
s=J.w(v.gt9(),r)
if(v.c!=null)v.l(new B.dgf(v,u,d,s,t))
G.j7("pilulas",r,!1,null,t,null)
return D.j(null,w)}})
return D.k($async$Ix,w)},
ajT(d,e,f){var x=d.a,w=""+e.b
return new B.lF(x+":"+w,x,d.b,w,e.gbUM(),e.c,f,e.d,e.e,null)},
bnI(d){return this.af8(d.a)},
YQ(d){return this.bbH(d)},
bbH(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o
var $async$YQ=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:o=d.a.split(":")
if(o.length!==2){x=1
break}t=u.Ch(o[0])
s=t==null
r=s?null:B.Cv(t.a)
q=D.b7(o[1],null)
if(s||r==null||q==null){x=1
break}p=B.Mz(r.a,q)
if(p==null){x=1
break}x=3
return D.b(u.Ix(u.ajT(t,p,r.d)),$async$YQ)
case 3:case 1:return D.j(v,w)}})
return D.k($async$YQ,w)},
Sm(d,e,f,g){return this.bQa(d,e,f,g)},
Sl(d,e,f){return this.Sm(d,e,f,!0)},
bQa(d,a0,a1,a2){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Sm=D.h(function(a3,a4){if(a3===1)return D.i(a4,w)
for(;;)switch(x){case 0:if(a2)G.j7("pilulas",d.a+":"+a1.b,!0,null,null,null)
t=B.dWt(a0.a)
s=C.c.kJ(t,new B.dgO(a1))
r=a0.d
u.ga2n().F_(u.ajT(d,a1,r)).b3(new B.dgP(u),y.H)
u.a.toString
q=$.cE()
p=D.a([],y.I)
for(o=t.length,n=d.b+" \xb7 P\xedlulas",m=d.a,l=m+":",k=0;k<t.length;t.length===o||(0,D.I)(t),++k){j=t[k]
i=j.b
h=""+i
i=i<=9
g="Art. "+h
f=i?g+"\xba":g
e=C.Gw.h(0,m)
if(e==null)e=H.eB
i=i?g+"\xba":g
p.push(new R.j_(l+h,f+" \xb7 "+j.c,n,j.e,r,e,i,j.f,j.r,null,null,null,C.eF,C.ep,null,null,null,null,!1,null,null,!0))}q.aWa(p,s<0?0:s)
r=u.c
if(r==null){x=1
break}u.a.toString
q=$.cE()
x=3
return D.b(D.wY(r,u.gad1(),u.gaf9(),q),$async$Sm)
case 3:case 1:return D.j(v,w)}})
return D.k($async$Sm,w)},
a2b(){var x=0,w=D.l(y.H),v,u=this,t,s,r
var $async$a2b=D.h(function(d,e){if(d===1)return D.i(e,w)
for(;;)switch(x){case 0:t=u.Ch("cp")
s=B.Cv("cp")
r=B.Mz("penal",5)
if(t==null||s==null||r==null){x=1
break}x=3
return D.b(u.Sl(t,s,r),$async$a2b)
case 3:case 1:return D.j(v,w)}})
return D.k($async$a2b,w)},
xw(d){return this.b9G(d)},
b9G(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$xw=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:l=u.Ch(d.b)
if(l==null){x=1
break}t=l.a
s=B.Cv(t)
r=D.b7(d.d,null)
q=s!=null
p=q&&r!=null?B.Mz(s.a,r):null
x=q&&p!=null?3:4
break
case 3:x=5
return D.b(u.yD(l),$async$xw)
case 5:x=u.c!=null?6:7
break
case 6:x=8
return D.b(u.Sl(l,s,p),$async$xw)
case 8:case 7:x=1
break
case 4:q=d.x
x=q!=null&&q.length!==0?9:10
break
case 9:o=d.a
G.j7("pilulas",o,!0,null,null,null)
u.ga2n().F_(d).b3(new B.dgd(u),y.H)
u.a.toString
n=$.cE()
m=d.e
t=C.Gw.h(0,t)
if(t==null)t=H.eB
n.kk(D.a([R.op(null,null,null,d.r,M.f0,null,null,!1,null,null,t,o,!0,null,null,m,d.c+" \xb7 P\xedlulas",C.ep,m+" \xb7 "+d.f,C.eF,null,q)],y.I))
t=u.c
if(t==null){x=1
break}u.a.toString
x=11
return D.b(D.wY(t,u.gad1(),u.gaf9(),n),$async$xw)
case 11:x=1
break
case 10:x=12
return D.b(u.yD(l),$async$xw)
case 12:case 1:return D.j(v,w)}})
return D.k($async$xw,w)},
yD(d){return this.b9p(d)},
b9p(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q
var $async$yD=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:r=d.a
q=B.Cv(r)
u.l(new B.dg7(u,d,q))
if(q==null){x=1
break}x=3
return D.b(u.O9(r),$async$yD)
case 3:t=f
if(u.c!=null){s=u.x
r=(s==null?null:s.a)!==r}else r=!0
if(r){x=1
break}u.l(new B.dg8(u,t))
case 1:return D.j(v,w)}})
return D.k($async$yD,w)},
O9(d){return this.bht(d)},
bht(d){var x=0,w=D.l(y.F),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$O9=D.h(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:u=4
x=7
return D.b(D.Mn("",d,""),$async$O9)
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
l=D.R("^(\\d+)(.*)$",!0,!1,!1,!1).br(o)
if(l==null){q=C.c.a3(J.MJ(n,"\n")," \xb7 ")
continue}h=l.b[1]
h.toString
h=D.eY(h,null,null)
g=l.b[2]
g.toString
k=new B.vp(o,h,C.b.q(g),q)
j=J.w(r,o)
if(j!=null)h=j.e.length===0&&J.aq(q)!==0
else h=!0
if(h)J.bo(r,o,k)}i=r
h=D.N(i).i("bp<2>")
i=D.G(new D.bp(i,h),h.i("J.E"))
C.c.b9(i,new B.dgk())
v=i
x=1
break
u=2
x=6
break
case 4:u=3
e=t.pop()
v=A.Fv
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return D.j(v,w)
case 2:return D.i(t.at(-1),w)}})
return D.k($async$O9,w)},
bH4(){var x,w=this
if(w.x!=null)w.l(new B.dgQ(w))
else{x=w.c
x.toString
D.ad(x,!1).d8()}},
avA(d){this.l(new B.dgg(this,d))},
gbdh(){var x,w=this,v=w.x,u=v==null?null:B.Cv(v.a),t=w.gaLs()
if(u==null||t==null)return A.Fv
x=B.aqM(w.w)
if(x.length!==0){v=J.bG(w.Q,new B.dgi(u,x))
v=D.G(v,v.$ti.i("J.E"))
return v}v=J.bG(w.Q,new B.dgj(t))
v=D.G(v,v.$ti.i("J.E"))
return v},
A(d){var x,w,v,u,t,s,r=this,q=null,p=D.ab(d,C.T,y.l).w.a.a
if(p>=1024)x=56
else x=p>=640?32:24
r.a.toString
w=$.cE()
v=r.d
u=r.bFz(d,x)
t=r.x==null?r.bkA(d,x):r.bkz(d,x)
s=y.p
t=L.nO(q,v,q,q,D.a([new L.da(u,q),new L.da(D.aR(new D.b4(A3.Wt,new D.B(new D.O(x,0,x,0),t,q),q),q,q,q),q),A.dPk],s))
u=Ah.H3("pilulas",M.Lt,320,new B.dgR(r),r.gaip(),"Digite lei, sigla, artigo ou tema\u2026",v)
v=Ai.a5h(A.fdy,M.Lt,96,v)
r.a.toString
return V.brx(D.by(q,C.L,new D.aN(C.V,q,C.a_,C.v,D.a([t,u,v,D.bd(10,D.ch(!0,D.dRb(q,r.gad1(),r.gaf9(),!0,w),C.W,!1),q,q,0,0,q,q)],s),q),q,q,q),w)},
bFz(d,e){var x,w,v,u,t=this,s=null,r=t.x,q=r==null,p=q?s:B.Cv(r.a),o=p==null,n=o?s:p.d
if(n==null){n=q?s:r.f
x=n}else x=n
if(x==null)x=A.u7
n=q?s:r.b
if(n==null)n="P\xedlulas"
w=!q
v=w?r.d+" \xb7 P\xedlulas em \xe1udio, um artigo por vez":"Um artigo por vez, em \xe1udio curto, para entender hoje e lembrar amanh\xe3."
q=q?C.nb:x
u=w&&!o?"Digite o n\xfamero do artigo\u2026":"Digite lei, sigla, artigo ou tema\u2026"
o=w&&!o?"Artigos de "+r.b+" \xb7 busque pelo n\xfamero ou escolha um t\xedtulo":"Busca s\xf3 das P\xedlulas, p\xedlula pronta toca play direto"
w=w?Z.abC:X.a3g(new B.dgJ(t),new B.dgK(t),new B.dgL(t),new B.dgM(t))
return Y.IQ(w,t.e,t.f,u,o,"pilulas",x,q,v,"assets/images/pilulas-painel.webp",t.gbc5(),t.gaip(),n,"em \xe1udio")},
N9(d,e){return this.b9a(d,e)},
b9a(d,e){var x=0,w=D.l(y.H),v,u=this,t,s,r
var $async$N9=D.h(function(f,g){if(f===1)return D.i(g,w)
for(;;)switch(x){case 0:x=J.cf(u.Q)?3:5
break
case 3:g=u.Q
x=4
break
case 5:x=6
return D.b(u.O9(d.a),$async$N9)
case 6:case 4:r=g
if(u.c==null){x=1
break}t=D.a([],y.n)
for(s=J.aj(r);s.t();)t.push(new B.dg5(s.gC(s),e,d).$0())
s=u.c
s.toString
x=7
return D.b(D.dl(C.J,null,new B.dg6(u,d,t,e),null,s,!0,!0,!0,null,null,null,!1,!1,y.H),$async$N9)
case 7:u.Og()
case 1:return D.j(v,w)}})
return D.k($async$N9,w)},
bH1(d){var x,w,v,u,t,s=null,r=d.split(":")
if(r.length!==2)return s
x=this.Ch(r[0])
w=x==null
v=w?s:B.Cv(x.a)
u=D.b7(r[1],s)
if(w||v==null||u==null)return s
t=B.Mz(v.a,u)
if(t==null)return s
return new D.aG(x,v,t)},
mZ(d){return this.b8l(d)},
b8l(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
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
return D.b(N.Ql("pilulas"),$async$mZ)
case 9:t=a0
s=u.c
if(s==null){x=1
break}r=D.a([],y.Y)
for(q=J.aj(t);q.t();){p=q.gC(q)
o=J.P(p)
n=u.bH1(D.n(o.h(p,"chave")))
m={}
m.a=null
if(n!=null){m.a=n
l=n.c
k=l.b
j="Art. "+k
k=k<=9?j+"\xba":j
r.push(new F.eB(k+" \xb7 "+l.c,n.a.b+" \xb7 "+D.n(o.h(p,"aberturas"))+" aberturas \xb7 "+D.n(o.h(p,"pessoas"))+" alunos",C.dR,n.b.d,new B.dfV(m,u)))}}x=10
return D.b(B.dxq(s,"pilulas-em-alta",A.u7,"As p\xedlulas mais ouvidas por todos os alunos.",C.dR,r,"Ainda sem p\xedlulas ouvidas registradas. O ranking nasce das ouvidas de verdade.","Em Alta"),$async$mZ)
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
r.push(new F.eB(o+" \xb7 "+m,l,C.df,p.r,new B.dfW(u,p)))}x=11
return D.b(B.dxq(s,"pilulas-favoritos",A.u7,"P\xedlulas que voc\xea guardou com o cora\xe7\xe3o.",C.c3,r,"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma p\xedlula para guardar aqui.","Favoritos"),$async$mZ)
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
r.push(new F.eB(o+" \xb7 "+m,l,H.eB,p.r,new B.dfX(u,p)))}x=12
return D.b(B.dxq(s,"pilulas-recentes",A.u7,"O que voc\xea ouviu por \xfaltimo nas P\xedlulas.",C.dY,r,"Nada ouvido ainda. Comece pelos c\xf3digos principais ou pelo Em Alta.","Recentes"),$async$mZ)
case 12:x=4
break
case 8:i=C.c.cg(A.FZ,0,new B.dfY())
s=J.bG(J.hm(u.gt9()),new B.dfZ())
h=s.gD(s)
s=J.bG(J.hm(u.gt9()),new B.dg_())
g=s.gD(s)
f=J.kH(J.hm(u.gt9()),0,new B.dg0())
s=u.c
s.toString
r=h===0?"Ou\xe7a uma p\xedlula at\xe9 95% para concluir a primeira.":"Conclu\xedda \xe9 p\xedlula ouvida at\xe9 95% ou mais."
q=g===0?"P\xedlula come\xe7ada e n\xe3o conclu\xedda aparece aqui.":"Continue de onde parou pelos Recentes."
p=J.aq(u.at)
o=J.bE(u.at)?"Toque no cora\xe7\xe3o de uma p\xedlula para guardar.":"P\xedlulas guardadas para ouvir de novo."
m=J.aq(u.ax)
l=J.bE(u.ax)?"O que voc\xea ouvir aparece aqui.":"\xdaltimas p\xedlulas ouvidas."
x=13
return D.b(B.dxq(s,"pilulas-desempenho",A.u7,"Seu avan\xe7o nas P\xedlulas, salvo na sua conta.",C.fg,D.a([new F.eB(""+h+" de 100 p\xedlulas conclu\xeddas",r,At.hO,null,null),new F.eB(""+g+" em andamento",q,H.eB,null,new B.dg1(u)),new F.eB(D.n(f)+" aberturas registradas","Plays das p\xedlulas salvos na sua conta.",C.dx,null,null),new F.eB("100 p\xedlulas prontas","\xc1udio curto de um artigo por vez, nas leis com \xe1rea pronta.",H.eB,null,null),new F.eB(""+i+" leis no cat\xe1logo","C\xf3digos principais primeiro, depois o Explorar Cat\xe1logo.",C.aK,null,null),new F.eB(""+p+" favoritos",o,C.c3,null,new B.dg2(u)),new F.eB(""+m+" recentes",l,C.dY,null,new B.dg3(u))],y.Y),"","Desempenho"),$async$mZ)
case 13:x=4
break
case 4:case 1:return D.j(v,w)}})
return D.k($async$mZ,w)},
auC(d,e){var x=this.c
x.toString
D.ad(x,!1).ai(D.bl(new B.dgb(this,d,e),null,y.z))},
aio(d){var x=null,w=D.a([D.r(x,x,C.h,x,x,new D.u(C.o,x,x,D.p(999),x,x,C.k),x,20,x,x,x,x,x,4),C.O,new D.bU(1,C.am,D.d(d.toUpperCase(),x,x,x,x,x,A.dYb,x,x,x),x)],y.p)
return D.M(w,C.j,x,C.d,C.e,0,x,x)},
bkA(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
if(C.b.q(f.w).length!==0){x=D.a([],y.J)
for(w=0;w<10;++w){v=B.a3u(A.FZ[w].a)
C.c.v(x,new D.S(v,new B.dgv(f),D.a3(v).i("S<1>")))}v=D.a([],y.o)
for(w=0;w<13;++w){u=A.a6F[w]
for(t=B.dWt(u.a),s=t.length,r=u.c,q=u.b,p=0;p<t.length;t.length===s||(0,D.I)(t),++p){o=t[p]
n=o.b
m=""+n
l="Art. "+m
m=B.aqM((n<=9?l+"\xba":l)+" "+m+" "+o.c+" "+r+" "+q)
l=B.aqM(f.w)
if(D.dp(m,l,0)){n=A.zh.gbW(A.zh)
if(f.Ch(n.h9(n,new B.dgw(u)).a)!=null){n=A.zh.gbW(A.zh)
n=f.Ch(n.h9(n,new B.dgx(u)).a)
n.toString
v.push(new D.aG(n,u,o))}}}}if(x.length===0&&v.length===0){x=D.p(24)
return D.r(e,D.x(D.a([D.al(C.cS,C.f.j(0.4),e,e,e,36),C.z,A.elj,C.aa,D.d("Tente a sigla, o n\xfamero da lei ou outro tema.",e,e,e,e,e,D.ae(e,e,C.f.j(0.55),e,e,e,e,e,e,e,e,14,e,e,e,e,e,!0,e,e,e,e,e,e,e,e),e,e,e),C.K,D.fr(A.efC,e,new B.dgy(f),D.hu(e,e,e,e,e,e,e,e,e,C.f,e,T.nR,e,e,new D.bh(D.p(999),C.A),e,e,e,e,e))],y.p),C.j,e,C.d,C.e,0,C.i),C.h,e,e,new D.u(C.x,e,e,x,e,e,C.k),e,e,e,e,Ak.iH,e,e,e)}t=y.p
s=D.a([],t)
if(v.length!==0){r=D.a([f.aio("P\xedlulas prontas, toque para ouvir"),C.z],t)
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
C.c.v(r,D.a([new K.ox((l<=9?i+"\xba":i)+" \xb7 "+o.c,k.b+" \xb7 "+o.d,u.d,!0,!1,e,new B.dgz(m,f),e,e,e,e,e,new D.z("pilulas-busca-"+k.a+"-"+j,n),e,e),C.X],t))}r.push(C.a6)
C.c.v(s,r)}if(x.length!==0)C.c.v(s,D.a([f.aio("Leis"),C.z,f.bs0(d,x)],t))
return D.x(s,C.av,e,C.d,C.e,0,C.i)}x=D.a([],y.J)
for(w=0;w<9;++w){h=A.cgE[w]
v=B.a3u("codigos")
C.c.v(x,new D.S(v,new B.dgA(h),D.a3(v).i("S<1>")))}v=f.aio("C\xf3digos principais")
t=D.a([],y.Z)
for(s=x.length,w=0;w<x.length;x.length===s||(0,D.I)(x),++w){k=x[w]
r=k.a
q=A.cZ9.h(0,r)
if(q==null)q=k.b
t.push(new B.axp(k.c,q,k.f,new B.dgB(f,k),r==="cp"))}x=D.a([],y.U)
for(w=0;w<10;++w){g=A.aah[w]
s=A.QR.h(0,g.a)
s.toString
if(B.a3u(s).length!==0)x.push(g)}s=D.H(y.N,y.S)
for(w=0;w<10;++w){r=A.aah[w].a
q=A.QR.h(0,r)
q.toString
s.m(0,r,B.a3u(q).length)}return D.x(D.a([v,C.K,new B.aws(t,e),C.jz,new D.HV(new B.dgC(f),new B.dgD(f),A.u7,s,x,e)],y.p),C.av,e,C.d,C.e,0,C.i)},
bjt(d,e,f,g){var x=D.ab(d,C.T,y.l).w.a.a
if(x>=1280)return g
if(x>=768)return f
return e},
aCy(d,e,f){var x=e.length
return D.nQ(null,C.H,new D.kC(this.bjt(d,1,2,2),10,10,1,78),new B.dgG(this,e,f),x,null,null,C.cY,!0)},
bs0(d,e){return this.aCy(d,e,null)},
bkz(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.x,d=e.a,a0=B.Cv(d),a1=g.gaLs()
if(a0==null||a1==null){d=D.p(28)
x=y.p
return D.r(f,D.x(D.a([A.buN,C.K,A.egb,C.M,new D.b4(C.oj,D.d("As p\xedlulas de "+e.b+" ("+e.d+") est\xe3o em produ\xe7\xe3o, um artigo por vez. Enquanto isso, ou\xe7a o artigo 5\xba do C\xf3digo Penal.",f,f,f,f,f,D.ae(f,f,C.f.j(0.6),f,f,f,f,f,f,f,f,14,f,f,f,f,1.55,!0,f,f,f,f,f,f,f,f),C.I,f,f),f),C.bq,D.cs(C.o5,D.a([Ad.d_(A.bwy,f,A.ea7,g.gbFg(),D.bP(C.lZ,f,f,f,f,C.f,f,C.hT,f,f,new D.bh(D.p(999),C.A),f,f,C.c5)),D.fr(A.el8,f,g.gaip(),D.hu(f,f,f,f,f,f,f,f,f,C.f,f,C.hT,f,f,new D.bh(D.p(999),C.A),f,f,f,C.c5,f))],x),C.aM,f,12,12)],x),C.j,f,C.d,C.e,0,C.i),C.h,f,f,new D.u(C.u9,f,f,d,f,f,C.k),f,f,f,f,S.yb,f,f,f)}w=g.gbdh()
v=D.c3(w,0,D.cx(g.z,"count",y.S),D.a3(w).c).bo(0)
x=C.b.q(g.w).length===0
u=B.dWt(a0.a)
t=new D.S(u,new B.dgp(g,e),D.a3(u).i("S<1>")).gD(0)
s=y.O
r=u.length
q=r===0?0:t/r
p=a0.d
o=D.a([],y.v)
for(n=a0.e,m=n.length,l=a1.a,k=0;k<m;++k){j=n[k]
i=j.a===l&&x
o.push(new B.axq(j.b,j.c,j.d,i,new B.dgq(g,j)))}n=y.p
p=D.a([new A2.yb(""+t+" de "+r+" p\xedlulas conclu\xeddas nesta lei",q,p,f,"Estrutura da lei",new B.dgr(g,e,a0),new D.z("pilulas-folha-lei-"+d,s),f,new D.z("pilulas-progresso-lei-"+d,s)),C.aI,new K.p_("T\xedtulos",f,C.kz,p,f),C.z,new B.aEM(o,p,a3,f),C.aI,D.d(!x?"Artigos encontrados":a1.b+" \xb7 "+a1.c,f,f,f,f,f,Aa.e2,f,f,f),C.z],n)
if(g.as)p.push(A.b6G)
else if(v.length===0){d=D.p(16)
p.push(D.r(f,D.d("Nenhum artigo com esse n\xfamero em "+e.b+". Confira o n\xfamero e tente de novo.",f,f,f,f,f,D.ae(f,f,C.f.j(0.6),f,f,f,f,f,f,f,f,14,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f),C.h,f,f,new D.u(C.x,f,f,d,f,f,C.k),f,f,f,f,C.ak,f,f,f))}else for(h=0;h<v.length;++h)C.c.v(p,D.a([g.bAn(e,a0,v[h]),C.M],n))
if(g.z<w.length)p.push(D.fr(A.ecb,f,new B.dgs(g),D.hu(f,f,C.f.j(0.05),f,f,f,f,f,f,C.f,f,Ap.ip,f,f,new D.bh(D.p(16),C.A),f,f,f,C.c5,f)))
return D.x(p,C.av,f,C.d,C.e,0,C.i)},
bAn(d,e,f){var x,w,v,u,t=this,s=null,r=f.c.length===0?B.Mz(e.a,f.b):s,q=r!=null,p=q?t.ajT(d,r,e.d):s,o=p==null,n=o?s:J.w(t.gt9(),p.a),m=q?f.gnD()+" \xb7 "+r.c:f.gnD()
if(q){x=r.d
w=n==null
if((w?s:n.b)===!0)w=" \xb7 Conclu\xedda"
else{w=w?s:n.a
w=(w==null?0:w)>0?" \xb7 "+n.a+"% ouvido":""}w=x+" \xb7 S\xf3 escutar"+w
x=w}else x=""
w=n==null?s:n.a
w=(w==null?0:w)>0?n.a/100:s
v=q?new B.dgH(t,d,e,r):s
u=o?s:t.af8(p.a)
o=o?s:new B.dgI(t,p)
return K.oy(s,s,!1,e.d,q,u,s,o,v,w,s,x,m,s)}}
var z=a.updateTypes(["C(lF)","C(cC)","C(bL)","~()","bH(L<lF>)","C(vp)","C(fs)","C(eB)","o(cC,cC)","o(lF,lF)","C(j_)","a9<~>(j_)","a9<~>()","a9<~>(bL)","~(c)","o(vp,vp)","kR()","vL(D)","~(kR)","o(o,oj)","o(o,fs)","~(bL)","o(bL,bL)","C(oj)","Tj(D)","lF?(Q?)"])
B.bi3.prototype={
$2(d,e){var x=this.b,w=Math.min((e.b-12*(x-1))/x,74),v=this.a
return D.nQ(null,C.H,new D.kC(x,12,12,1,w*1.04+36),new B.bi2(v,w),v.c.length,null,null,C.cY,!0)},
$S:130}
B.bi2.prototype={
$2(d,e){var x,w,v=null,u=this.a.c[e],t=D.p(16),s=this.b,r=u.c,q=y.W
r=D.a([r,D.e_(r,-0.28)],q)
x=D.p(16)
w=y.p
q=D.a([D.bd(v,D.r(v,v,C.h,v,v,new D.u(v,v,v,W.K0,v,new D.aY(C.aT,C.b4,C.Q,D.a([C.f.j(0.2),C.J],q),v,v),C.k),v,v,v,v,v,v,v,v),s*0.52,v,0,0,0,v),D.aR(new D.B(C.cw,D.de(C.w,D.d(u.a,v,1,v,v,v,A.e5r,v,v,v),C.h,C.aN),v),v,v,v)],w)
if(u.e)q.push(D.bd(6,D.r(v,A.bqV,C.h,v,v,Ab.By,v,20,v,v,v,v,v,20),v,v,v,6,v,v))
return D.aA(!1,t,!0,D.x(D.a([D.r(v,new D.aN(C.V,v,C.a_,C.v,q,v),C.h,v,v,new D.u(v,v,v,x,A.c7m,new D.aY(C.aO,C.b2,C.Q,r,v,v),C.k),v,s*1.04,v,v,v,v,v,s),C.ah,new D.ac(v,30,D.d(u.b,v,2,C.y,v,v,D.ae(v,v,C.f.j(0.8),v,v,v,v,v,v,v,v,11.5,v,v,C.q,v,1.2,!0,v,v,v,v,v,v,v,v),C.I,v,v),v)],w),C.j,v,C.d,C.e,0,C.i),v,!0,v,v,v,v,v,v,v,v,v,v,v,u.d,v,v,v,v,v,v,v)},
$S:245}
B.bSl.prototype={
$2(d,e){return C.ad},
$S:12}
B.bSk.prototype={
$2(d,e){var x,w=null,v=this.a,u=v.c[e],t=D.p(16),s=u.d
if(s){v=v.d
v=new D.aY(C.aO,C.b2,C.Q,D.a([v,D.e_(v,-0.28)],y.W),w,w)}else v=w
if(s)s=w
else s=C.f.j((e&1)===0?0.055:0.02)
x=D.p(16)
return new D.ac(168,w,D.aX(!1,C.G,!0,w,D.aA(!1,t,!0,D.r(w,D.x(D.a([D.d(u.a.toUpperCase(),w,1,C.y,w,w,D.ae(w,w,C.f.j(0.75),w,w,w,w,w,w,w,w,10.5,w,w,C.Y,w,w,!0,w,1.2,w,w,w,w,w,w),w,w,w),C.aD,D.Z(D.d(u.b,w,2,C.y,w,w,C.av6,w,w,w),1),D.d(u.c,w,1,C.y,w,w,D.ae(w,w,C.f.j(0.7),w,w,w,w,w,w,w,w,11,w,w,C.q,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],y.p),C.n,w,C.d,C.e,0,C.i),C.h,w,w,new D.u(s,w,w,x,w,v,C.k),w,w,w,w,C.bc,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,u.e,w,w,w,w,w,w,w),C.h,C.J,0,w,w,w,w,w,C.S),w)},
$S:12}
B.cIm.prototype={
$1(d){return C.b.k(B.ea6(d.a+" "+d.b),this.a)},
$S:z+7}
B.cIn.prototype={
$0(){return D.ad(this.a,!1).d8()},
$S:0}
B.cIz.prototype={
$1(d){var x=this.a
return x.l(new B.cIb(x,d))},
$S:3}
B.cIb.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cIo.prototype={
$0(){var x=this.a
x.d.cd(0,C.bL)
x.l(new B.cIc(x))},
$S:0}
B.cIc.prototype={
$0(){return this.a.e=""},
$S:0}
B.cIB.prototype={
$2(d,e){var x,w=null,v=this.b[e],u=D.d8(4281217078),t=D.p(16),s=D.p(16),r=v.e==null,q=r?w:new B.cIa(d,v),p=v.d
if(p==null)p=this.a.a.r
x=y.p
x=D.a([D.al(v.c,p,w,w,w,26),C.U,D.Z(D.x(D.a([D.d(v.a,w,w,w,w,w,Au.t3,w,w,w),C.aD,D.d(v.b,w,w,w,w,w,A7.Ud,w,w,w)],x),C.n,w,C.d,C.e,0,C.i),1)],x)
if(!r)x.push(A8.yF)
return new D.B(C.bm,D.aX(!1,C.G,!0,t,D.aA(!1,s,!0,new D.B(C.bd,D.M(x,C.j,w,C.d,C.e,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,q,w,w,w,w,w,w,w),C.h,u,0,w,w,w,w,w,C.S),w)},
$S:91}
B.cIa.prototype={
$0(){D.ad(this.a,!1).bY()
this.b.e.$0()},
$S:0}
B.dLP.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dLQ.prototype={
$2(d,e){return C.m.ab(d.b,e.b)},
$S:z+8}
B.dL5.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=D.a6(w,d,e)},
$S:31}
B.dJk.prototype={
$1(d){return d.length!==0},
$S:1}
B.dJl.prototype={
$1(d){return C.b.k(this.a,d)||C.b.k(this.b,d)},
$S:1}
B.dJo.prototype={
$1(d){return!Q.dHk(d.a,d.c,"")&&B.eKQ(d)===this.a},
$S:z+2}
B.bur.prototype={
$1(d){var x=J.w(this.a,d)
x=x==null?null:J.a2(x)
return x==null?"":x},
$S:7}
B.buw.prototype={
$1(d){return!this.a.k(0,d.a)},
$S:z+0}
B.but.prototype={
$2(d,e){var x,w=e.y
if(w==null)w=D.dg(0,1,1,0,0,0)
x=d.y
return w.ab(0,x==null?D.dg(0,1,1,0,0,0):x)},
$S:z+9}
B.buu.prototype={
$1(d){return d.a===this.a.a},
$S:z+0}
B.buv.prototype={
$1(d){return d.a!==this.a.a},
$S:z+0}
B.bux.prototype={
$1(d){return d.a!==this.a.a},
$S:z+0}
B.dgl.prototype={
$0(){var x=this.a,w=this.b
x.at=w.a
x.ax=w.b},
$S:0}
B.dgm.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.dgh.prototype={
$0(){var x=this,w=x.a,v=D.c9(w.gt9(),y.N,y.T),u=x.b.a,t=x.e,s=t==null,r=s?null:t.c
if(r==null)r=w.af8(u)
t=s?null:t.d
if(t==null)t=0
v.m(0,u,new G.fs(x.c,x.d,r,t))
return w.ay=v},
$S:0}
B.dgE.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.dge.prototype={
$1(d){return d.a===this.a.a},
$S:z+0}
B.dgf.prototype={
$0(){var x,w,v,u,t,s=this,r=s.a
r.at=s.b
x=D.c9(r.gt9(),y.N,y.T)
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
B.dgO.prototype={
$1(d){return d.b===this.a.b},
$S:z+1}
B.dgP.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.dgN(x,d))},
$S:z+4}
B.dgN.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.dgd.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.dgc(x,d))},
$S:z+4}
B.dgc.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.dg7.prototype={
$0(){var x,w,v=this.a
v.x=this.b
x=this.c
w=x==null
if(w)x=null
else{x=D.eQ(x.e)
x=x==null?null:x.a}v.y=x==null?"":x
v.z=60
v.w=""
v.e.cd(0,C.bL)
v.Q=A.Fv
v.as=!w},
$S:0}
B.dg8.prototype={
$0(){var x=this.a
x.Q=this.b
x.as=!1},
$S:0}
B.dgk.prototype={
$2(d,e){var x=C.m.ab(d.b,e.b)
return!J.A(x,0)?x:C.b.ab(d.c,e.c)},
$S:z+15}
B.dgQ.prototype={
$0(){var x=this.a
x.x=null
x.w=""
x.e.cd(0,C.bL)},
$S:0}
B.dgg.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v
w.z=60
x=w.x
if(x!=null)v=B.Cv(x.a)==null&&C.b.q(v).length!==0
else v=!1
if(v)w.x=null},
$S:0}
B.dgi.prototype={
$1(d){var x=d.c.length===0?B.Mz(this.a.a,d.b):null,w=d.gnD(),v=x==null?null:x.c
if(v==null)v=""
return C.b.k(B.aqM(w+" "+v),this.b)},
$S:z+5}
B.dgj.prototype={
$1(d){var x=d.b,w=this.a
return x>=w.e&&x<=w.f},
$S:z+5}
B.dgR.prototype={
$0(){var x=this.a
return Ag.zw(x.d,x.f)},
$S:0}
B.dgK.prototype={
$0(){return this.a.mZ("alta")},
$S:0}
B.dgL.prototype={
$0(){return this.a.mZ("favoritos")},
$S:0}
B.dgM.prototype={
$0(){return this.a.mZ("recentes")},
$S:0}
B.dgJ.prototype={
$0(){return this.a.mZ("desempenho")},
$S:0}
B.dg5.prototype={
$0(){var x=this.a,w=x.c.length===0?B.Mz(this.b.a,x.b):null,v=this.c,u=w==null,t=u?x.gnD():x.gnD()+" \xb7 "+w.c,s=v.b
s=u?s+" \xb7 p\xedlula em produ\xe7\xe3o":s+" \xb7 "+w.d
return new N.kR(v.a+":"+x.b,t,s,!u)},
$S:z+16}
B.dg6.prototype={
$1(d){var x=this,w=x.b
return new N.vL(w.b+" \xb7 P\xedlulas","pilulas",x.c,new B.dg4(x.a,d,x.d,w),null)},
$S:z+17}
B.dg4.prototype={
$1(d){var x,w,v=this
D.ad(v.b,!1).bY()
x=D.b7(C.c.gam(d.b.split(":")),null)
w=x==null?null:B.Mz(v.c.a,x)
if(w!=null)v.a.Sm(v.d,v.c,w,!1)},
$S:z+18}
B.dfV.prototype={
$0(){var x=this.a.a
return this.b.Sl(x.a,x.b,x.c)},
$S:0}
B.dfW.prototype={
$0(){return this.a.xw(this.b)},
$S:0}
B.dfX.prototype={
$0(){return this.a.xw(this.b)},
$S:0}
B.dfY.prototype={
$2(d,e){return d+B.a3u(e.a).length},
$S:z+19}
B.dfZ.prototype={
$1(d){return d.b},
$S:z+6}
B.dg_.prototype={
$1(d){return!d.b&&d.a>0},
$S:z+6}
B.dg0.prototype={
$2(d,e){return d+e.d},
$S:z+20}
B.dg1.prototype={
$0(){return this.a.mZ("recentes")},
$S:0}
B.dg2.prototype={
$0(){return this.a.mZ("favoritos")},
$S:0}
B.dg3.prototype={
$0(){return this.a.mZ("recentes")},
$S:0}
B.dgb.prototype={
$1(d){var x=null,w=D.ab(d,C.bv,y.l).w,v=D.Z(D.d(this.b,x,1,C.y,x,x,C.wr,x,x,x),1),u=this.c,t=u.length,s=t===1?"lei":"leis",r=y.p
r=D.a([D.M(D.a([new D.dL(new B.dg9(d),"Voltar",x),v,D.d(""+t+" "+s,x,x,x,x,x,D.ae(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,12.5,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],r),C.j,x,C.d,C.e,0,x,x),C.z],r)
if(u.length===0)r.push(new D.B(U.kq,D.d("Nenhuma lei nesta categoria no cat\xe1logo.",x,x,x,x,x,D.ae(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),C.I,x,x),x))
else{v=this.a
r.push(v.aCy(d,u,new B.dga(v,d)))}return D.by(x,C.L,D.bn(!0,x,r,x,x,new D.O(16,w.r.b+8,16,28),x,x,C.B,!1),x,x,x)},
$S:190}
B.dg9.prototype={
$0(){return D.ad(this.a,!1).d8()},
$S:0}
B.dga.prototype={
$1(d){D.ad(this.b,!1).bY()
this.a.yD(d)},
$S:z+21}
B.dgv.prototype={
$1(d){return B.eOB(d,this.a.w)},
$S:z+2}
B.dgw.prototype={
$1(d){return d.b===this.a.a},
$S:304}
B.dgx.prototype={
$1(d){return d.b===this.a.a},
$S:304}
B.dgy.prototype={
$0(){var x=this.a
x.e.cd(0,C.bL)
x.avA("")},
$S:0}
B.dgz.prototype={
$0(){var x=this.a
return this.b.Sl(x.c,x.b,x.a)},
$S:0}
B.dgA.prototype={
$1(d){return d.a===this.a},
$S:z+2}
B.dgB.prototype={
$0(){return this.a.yD(this.b)},
$S:0}
B.dgD.prototype={
$0(){var x,w=D.a([],y.J)
for(x=0;x<10;++x)C.c.v(w,B.a3u(A.FZ[x].a))
C.c.b9(w,new B.dgt())
this.a.auC("Todas as leis",w)},
$S:0}
B.dgt.prototype={
$2(d,e){return C.b.ab(d.b,e.b)},
$S:z+22}
B.dgC.prototype={
$1(d){var x=C.c.h9(A.FZ,new B.dgu(d))
this.a.auC(x.b,B.a3u(x.a))},
$S:222}
B.dgu.prototype={
$1(d){return d.a===A.QR.h(0,this.a.a)},
$S:z+23}
B.dgG.prototype={
$2(d,e){var x=null,w=this.b[e],v=D.p(16),u=D.p(16),t=C.Gw.h(0,w.a),s=y.p
return D.aX(!1,C.G,!0,x,D.aA(!1,v,!0,D.r(x,D.M(D.a([D.al(t==null?C.kz:t,C.eX,x,x,x,24),C.U,D.Z(D.x(D.a([D.d(w.b,x,2,C.y,x,x,Al.U0,x,x,x),D.d(w.d,x,1,C.y,x,x,D.ae(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,12,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],s),C.n,x,C.al,C.e,0,C.i),1),D.al(C.bY,C.f.j(0.35),x,x,x,18)],s),C.j,x,C.d,C.e,0,x,x),C.h,x,x,new D.u(C.x,x,x,u,x,x,C.k),x,x,x,x,Ae.m8,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.dgF(this.a,this.c,w),x,x,x,x,x,x,x),C.h,C.J,0,x,x,x,x,x,C.S)},
$S:73}
B.dgF.prototype={
$0(){var x=this.b
if(x==null)x=this.a.gbH3()
return x.$1(this.c)},
$S:0}
B.dgp.prototype={
$1(d){var x=J.w(this.a.gt9(),this.b.a+":"+d.b)
x=x==null?null:x.b
return x===!0},
$S:z+1}
B.dgr.prototype={
$0(){return this.a.N9(this.b,this.c)},
$S:0}
B.dgq.prototype={
$0(){var x=this.a
return x.l(new B.dgo(x,this.b))},
$S:0}
B.dgo.prototype={
$0(){var x=this.a
x.y=this.b.a
x.w=""
x.e.cd(0,C.bL)
x.z=60},
$S:0}
B.dgs.prototype={
$0(){var x=this.a
return x.l(new B.dgn(x))},
$S:0}
B.dgn.prototype={
$0(){return this.a.z+=60},
$S:0}
B.dgH.prototype={
$0(){var x=this
return x.a.Sl(x.b,x.c,x.d)},
$S:0}
B.dgI.prototype={
$0(){return this.a.Ix(this.b)},
$S:0}
B.dxv.prototype={
$1(d){var x=this
return new B.Tj(x.a,x.b,x.c,x.d,x.e,x.f,x.r,null)},
$S:z+24};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(B,"eQ1","dRx",25)
var u
w(u=B.amK.prototype,"gavL","bcj",3)
v(u,"gaf9","bnI",10)
v(u,"gad1","YQ",11)
w(u,"gbFg","a2b",12)
v(u,"gbH3","yD",13)
w(u,"gaip","bH4",3)
v(u,"gbc5","avA",14)})();(function inheritance(){var x=a.inheritMany
x(D.Q,[B.axp,B.axq,B.bL,B.cv,B.oe,B.cC,B.oj,B.lF,B.bus,B.vp])
x(D.a_,[B.aws,B.aEM])
x(D.cK,[B.bi3,B.bi2,B.bSl,B.bSk,B.cIB,B.dLQ,B.dL5,B.but,B.dgk,B.dfY,B.dg0,B.dgt,B.dgG])
x(D.X,[B.Tj,B.KP])
x(D.a7,[B.aTL,B.amK])
x(D.c0,[B.cIm,B.cIz,B.dLP,B.dJk,B.dJl,B.dJo,B.bur,B.buw,B.buu,B.buv,B.bux,B.dgE,B.dge,B.dgO,B.dgP,B.dgd,B.dgi,B.dgj,B.dg6,B.dg4,B.dfZ,B.dg_,B.dgb,B.dga,B.dgv,B.dgw,B.dgx,B.dgA,B.dgC,B.dgu,B.dgp,B.dxv])
x(D.ck,[B.cIn,B.cIb,B.cIo,B.cIc,B.cIa,B.dgl,B.dgm,B.dgh,B.dgf,B.dgN,B.dgc,B.dg7,B.dg8,B.dgQ,B.dgg,B.dgR,B.dgK,B.dgL,B.dgM,B.dgJ,B.dg5,B.dfV,B.dfW,B.dfX,B.dg1,B.dg2,B.dg3,B.dg9,B.dgy,B.dgz,B.dgB,B.dgD,B.dgF,B.dgr,B.dgq,B.dgo,B.dgs,B.dgn,B.dgH,B.dgI])})()
D.bF(b.typeUniverse,JSON.parse('{"aws":{"a_":[],"m":[]},"aEM":{"a_":[],"m":[]},"Tj":{"X":[],"m":[]},"aTL":{"a7":["Tj"]},"KP":{"X":[],"m":[]},"amK":{"a7":["KP"]}}'))
var y=(function rtii(){var x=D.K
return{D:x("vp"),w:x("a1<c,c>"),W:x("q<F>"),I:x("q<j_>"),U:x("q<ju>"),Z:x("q<axp>"),n:x("q<kR>"),Y:x("q<eB>"),v:x("q<axq>"),J:x("q<bL>"),t:x("q<U<c,@>>"),j:x("q<ar>"),s:x("q<lF>"),o:x("q<+(bL,oe,cC)>"),V:x("q<c>"),E:x("q<cv>"),p:x("q<m>"),F:x("L<vp>"),d:x("L<lF>"),_:x("L<@>"),f:x("U<@,@>"),l:x("d5"),A:x("lF"),T:x("fs"),G:x("+favoritos,recentes(L<lF>,L<lF>)"),N:x("c"),O:x("z<c>"),c:x("S<bL>"),k:x("S<cC>"),B:x("S<c>"),K:x("e2<lF>"),y:x("C"),z:x("@"),S:x("o"),X:x("lF?"),H:x("~")}})();(function constants(){var x=a.makeConstList
A.u7=new D.F(1,0.5411764705882353,0.16862745098039217,0.8862745098039215,C.p)
A.fby=new D.z("pilulas-esqueleto-artigos",y.O)
A.b6G=new K.qo(8,A.fby)
A.bqV=new D.a4(C.dw,13,C.xD,null,null,null)
A.bro=new D.a4(C.cN,null,P.h_,null,null,null)
A.buN=new D.a4(H.eB,44,C.bs,null,null,null)
A.bw_=new D.a4(C.cS,null,P.h_,null,null,null)
A.bwy=new D.a4(C.dw,18,null,null,null,null)
A.eqy=new B.cv("pg-i","T\xedtulo I","Da aplica\xe7\xe3o da lei penal","Arts. 1\xba a 12",1,12)
A.eqi=new B.cv("pg-ii","T\xedtulo II","Do crime","Arts. 13 a 25",13,25)
A.ep9=new B.cv("pg-iii","T\xedtulo III","Da imputabilidade penal","Arts. 26 a 28",26,28)
A.eqS=new B.cv("pg-iv","T\xedtulo IV","Do concurso de pessoas","Arts. 29 a 31",29,31)
A.ep6=new B.cv("pg-v","T\xedtulo V","Das penas","Arts. 32 a 95",32,95)
A.epZ=new B.cv("pg-vi","T\xedtulo VI","Das medidas de seguran\xe7a","Arts. 96 a 99",96,99)
A.epM=new B.cv("pg-vii","T\xedtulo VII","Da a\xe7\xe3o penal","Arts. 100 a 106",100,106)
A.eqC=new B.cv("pg-viii","T\xedtulo VIII","Da extin\xe7\xe3o da punibilidade","Arts. 107 a 120",107,120)
A.epc=new B.cv("pe-i","T\xedtulo I","Dos crimes contra a pessoa","Arts. 121 a 154-B",121,154)
A.epk=new B.cv("pe-ii","T\xedtulo II","Dos crimes contra o patrim\xf4nio","Arts. 155 a 183-A",155,183)
A.epT=new B.cv("pe-iii","T\xedtulo III","Dos crimes contra a propriedade imaterial","Arts. 184 a 196",184,196)
A.eqG=new B.cv("pe-iv","T\xedtulo IV","Dos crimes contra a organiza\xe7\xe3o do trabalho","Arts. 197 a 207",197,207)
A.epl=new B.cv("pe-v","T\xedtulo V","Dos crimes contra o sentimento religioso e contra o respeito aos mortos","Arts. 208 a 212",208,212)
A.epj=new B.cv("pe-vi","T\xedtulo VI","Dos crimes contra a dignidade sexual","Arts. 213 a 234-C",213,234)
A.epm=new B.cv("pe-vii","T\xedtulo VII","Dos crimes contra a fam\xedlia","Arts. 235 a 249",235,249)
A.eqJ=new B.cv("pe-viii","T\xedtulo VIII","Dos crimes contra a incolumidade p\xfablica","Arts. 250 a 285",250,285)
A.epU=new B.cv("pe-ix","T\xedtulo IX","Dos crimes contra a paz p\xfablica","Arts. 286 a 288-A",286,288)
A.epy=new B.cv("pe-x","T\xedtulo X","Dos crimes contra a f\xe9 p\xfablica","Arts. 289 a 311-A",289,311)
A.eqB=new B.cv("pe-xi","T\xedtulo XI","Dos crimes contra a administra\xe7\xe3o p\xfablica","Arts. 312 a 359-H",312,359)
A.eqL=new B.cv("pe-xii","T\xedtulo XII","Dos crimes contra o Estado Democr\xe1tico de Direito","Arts. 359-I a 359-U",359,359)
A.c2q=x([A.eqy,A.eqi,A.ep9,A.eqS,A.ep6,A.epZ,A.epM,A.eqC,A.epc,A.epk,A.epT,A.eqG,A.epl,A.epj,A.epm,A.eqJ,A.epU,A.epy,A.eqB,A.eqL],y.E)
A.aCF=new B.oe("penal","Direito Penal","C\xf3digo Penal",C.lZ,A.c2q)
A.eqr=new B.cv("cc-i","T\xedtulo I","Das pessoas naturais","Arts. 1\xba a 39",1,39)
A.eqM=new B.cv("cc-ii","T\xedtulo II","Das pessoas jur\xeddicas","Arts. 40\xba a 69",40,69)
A.epx=new B.cv("cc-iii","T\xedtulo III","Do domic\xedlio","Arts. 70\xba a 78",70,78)
A.epY=new B.cv("cc-bens","T\xedtulo \xfanico","Das diferentes classes de bens","Arts. 79\xba a 103",79,103)
A.epN=new B.cv("cc-negocio","T\xedtulo I","Do neg\xf3cio jur\xeddico","Arts. 104\xba a 184",104,184)
A.epa=new B.cv("cc-licitos","T\xedtulo II","Dos atos jur\xeddicos l\xedcitos","Art. 185\xba",185,185)
A.epV=new B.cv("cc-ilicitos","T\xedtulo III","Dos atos il\xedcitos","Arts. 186\xba a 188",186,188)
A.epz=new B.cv("cc-prescricao","T\xedtulo IV","Da prescri\xe7\xe3o e da decad\xeancia","Arts. 189\xba a 211",189,211)
A.eq9=new B.cv("cc-prova","T\xedtulo V","Da prova","Arts. 212\xba a 232",212,232)
A.epE=new B.cv("cc-obrigacoes","T\xedtulo I","Das modalidades das obriga\xe7\xf5es","Arts. 233\xba a 285",233,285)
A.epe=new B.cv("cc-transmissao","T\xedtulo II","Da transmiss\xe3o das obriga\xe7\xf5es","Arts. 286\xba a 303",286,303)
A.eqN=new B.cv("cc-adimplemento","T\xedtulo III","Do adimplemento e extin\xe7\xe3o das obriga\xe7\xf5es","Arts. 304\xba a 388",304,388)
A.eqg=new B.cv("cc-inadimplemento","T\xedtulo IV","Do inadimplemento das obriga\xe7\xf5es","Arts. 389\xba a 420",389,420)
A.ept=new B.cv("cc-contratos-geral","T\xedtulo V","Dos contratos em geral","Arts. 421\xba a 480",421,480)
A.eqj=new B.cv("cc-contratos","T\xedtulo VI","Das v\xe1rias esp\xe9cies de contratos","Arts. 481\xba a 853",481,853)
A.eqE=new B.cv("cc-unilaterais","T\xedtulo VII","Dos atos unilaterais","Arts. 854\xba a 886",854,886)
A.epA=new B.cv("cc-credito","T\xedtulo VIII","Dos t\xedtulos de cr\xe9dito","Arts. 887\xba a 926",887,926)
A.ep7=new B.cv("cc-responsabilidade","T\xedtulo IX","Da responsabilidade civil","Arts. 927\xba a 954",927,954)
A.epF=new B.cv("cc-privilegios","T\xedtulo X","Das prefer\xeancias e privil\xe9gios credit\xf3rios","Arts. 955\xba a 965",955,965)
A.epB=new B.cv("cc-empresario","T\xedtulo I","Do empres\xe1rio","Arts. 966\xba a 980",966,980)
A.eqH=new B.cv("cc-sociedade","T\xedtulo II","Da sociedade","Arts. 981\xba a 1141",981,1141)
A.eq5=new B.cv("cc-estabelecimento","T\xedtulo III","Do estabelecimento","Arts. 1142\xba a 1149",1142,1149)
A.epL=new B.cv("cc-complementares","T\xedtulo IV","Dos institutos complementares","Arts. 1150\xba a 1195",1150,1195)
A.epu=new B.cv("cc-posse","T\xedtulo I","Da posse","Arts. 1196\xba a 1224",1196,1224)
A.eqn=new B.cv("cc-direitos-reais","T\xedtulo II","Dos direitos reais","Arts. 1225\xba a 1227",1225,1227)
A.eq8=new B.cv("cc-propriedade","T\xedtulo III","Da propriedade","Arts. 1228\xba a 1360",1228,1360)
A.equ=new B.cv("cc-superficie","T\xedtulo IV","Da superf\xedcie","Arts. 1361\xba a 1377",1361,1377)
A.epK=new B.cv("cc-servidoes","T\xedtulo V","Das servid\xf5es","Arts. 1378\xba a 1389",1378,1389)
A.epS=new B.cv("cc-usufruto","T\xedtulo VI","Do usufruto","Arts. 1390\xba a 1411",1390,1411)
A.eq1=new B.cv("cc-uso","T\xedtulo VII","Do uso","Arts. 1412\xba a 1416",1412,1416)
A.eq_=new B.cv("cc-habitacao","T\xedtulo VIII","Da habita\xe7\xe3o","Arts. 1417\xba a 1418",1417,1418)
A.epW=new B.cv("cc-promitente","T\xedtulo IX","Do direito do promitente comprador","Arts. 1419\xba a 1422",1419,1422)
A.epb=new B.cv("cc-garantias","T\xedtulo X","Do penhor, da hipoteca e da anticrese","Arts. 1423\xba a 1510",1423,1510)
A.eqw=new B.cv("cc-familia-pessoal","T\xedtulo I","Do direito pessoal","Arts. 1511\xba a 1638",1511,1638)
A.epo=new B.cv("cc-familia-patrimonial","T\xedtulo II","Do direito patrimonial","Arts. 1639\xba a 1722",1639,1722)
A.eql=new B.cv("cc-uniao","T\xedtulo III","Da uni\xe3o est\xe1vel","Arts. 1723\xba a 1727",1723,1727)
A.epO=new B.cv("cc-tutela","T\xedtulo IV","Da tutela","Arts. 1728\xba a 1763",1728,1763)
A.eqI=new B.cv("cc-curatela","T\xedtulo V","Da curatela","Arts. 1764\xba a 1783",1764,1783)
A.epH=new B.cv("cc-sucessao-geral","T\xedtulo I","Da sucess\xe3o em geral","Arts. 1784\xba a 1856",1784,1856)
A.eqT=new B.cv("cc-sucessao-legitima","T\xedtulo II","Da sucess\xe3o leg\xedtima","Arts. 1857\xba a 1935",1857,1935)
A.eqf=new B.cv("cc-sucessao-testamentaria","T\xedtulo III","Da sucess\xe3o testament\xe1ria","Arts. 1936\xba a 2027",1936,2027)
A.eph=new B.cv("cc-inventario","T\xedtulo IV","Do invent\xe1rio e da partilha","Arts. 2028\xba a 2046",2028,2046)
A.cp0=x([A.eqr,A.eqM,A.epx,A.epY,A.epN,A.epa,A.epV,A.epz,A.eq9,A.epE,A.epe,A.eqN,A.eqg,A.ept,A.eqj,A.eqE,A.epA,A.ep7,A.epF,A.epB,A.eqH,A.eq5,A.epL,A.epu,A.eqn,A.eq8,A.equ,A.epK,A.epS,A.eq1,A.eq_,A.epW,A.epb,A.eqw,A.epo,A.eql,A.epO,A.eqI,A.epH,A.eqT,A.eqf,A.eph],y.E)
A.aCy=new B.oe("civil","Direito Civil","C\xf3digo Civil",C.d8,A.cp0)
A.epC=new B.cv("cf-i","T\xedtulo I","Dos princ\xedpios fundamentais","Arts. 1\xba a 4",1,4)
A.epJ=new B.cv("cf-ii","T\xedtulo II","Dos direitos e garantias fundamentais","Arts. 5\xba a 17",5,17)
A.eq0=new B.cv("cf-iii","T\xedtulo III","Da organiza\xe7\xe3o do Estado","Arts. 18\xba a 43",18,43)
A.eqo=new B.cv("cf-iv","T\xedtulo IV","Da organiza\xe7\xe3o dos Poderes","Arts. 44\xba a 135",44,135)
A.eqO=new B.cv("cf-v","T\xedtulo V","Da defesa do Estado e das institui\xe7\xf5es democr\xe1ticas","Arts. 136\xba a 144",136,144)
A.eqc=new B.cv("cf-vi","T\xedtulo VI","Da tributa\xe7\xe3o e do or\xe7amento","Arts. 145\xba a 169",145,169)
A.epR=new B.cv("cf-vii","T\xedtulo VII","Da ordem econ\xf4mica e financeira","Arts. 170\xba a 192",170,192)
A.eqd=new B.cv("cf-viii","T\xedtulo VIII","Da ordem social","Arts. 193\xba a 232",193,232)
A.epw=new B.cv("cf-ix","T\xedtulo IX","Das disposi\xe7\xf5es constitucionais gerais","Arts. 233\xba a 250",233,250)
A.caq=x([A.epC,A.epJ,A.eq0,A.eqo,A.eqO,A.eqc,A.epR,A.eqd,A.epw],y.E)
A.aCx=new B.oe("constitucional","Direito Constitucional","Constitui\xe7\xe3o Federal",C.bu,A.caq)
A.eqK=new B.cv("adm-i","T\xedtulo I","Disposi\xe7\xf5es preliminares","Arts. 1\xba a 4",1,4)
A.eqt=new B.cv("adm-ii","T\xedtulo II","Do regime jur\xeddico","Arts. 5\xba a 142",5,142)
A.eqQ=new B.cv("adm-iii","T\xedtulo III","Do processo administrativo disciplinar","Arts. 143\xba a 182",143,182)
A.eqk=new B.cv("adm-iv","T\xedtulo IV","Da seguridade social do servidor","Arts. 183\xba a 230",183,230)
A.eqx=new B.cv("adm-v","T\xedtulo V","Das disposi\xe7\xf5es gerais e finais","Arts. 231\xba a 253",231,253)
A.c3U=x([A.eqK,A.eqt,A.eqQ,A.eqk,A.eqx],y.E)
A.aCA=new B.oe("administrativo","Direito Administrativo","Lei 8.112 e licita\xe7\xf5es",C.ai,A.c3U)
A.eqa=new B.cv("cpc-todos","T\xedtulo \xfanico","C\xf3digo de Processo Civil","Arts. 1\xba a 1095",1,1095)
A.coM=x([A.eqa],y.E)
A.aCB=new B.oe("processo-civil","Processo Civil","C\xf3digo de Processo Civil",Aj.cp,A.coM)
A.epI=new B.cv("cpp-todos","T\xedtulo \xfanico","C\xf3digo de Processo Penal","Arts. 1\xba a 811",1,811)
A.bZX=x([A.epI],y.E)
A.aCv=new B.oe("processo-penal","Processo Penal","C\xf3digo de Processo Penal",C.qj,A.bZX)
A.eq6=new B.cv("clt-i","T\xedtulo I","Introdu\xe7\xe3o","Arts. 1\xba a 12",1,12)
A.epf=new B.cv("clt-ii","T\xedtulo II","Das normas gerais de tutela do trabalho","Arts. 13\xba a 223",13,223)
A.eqF=new B.cv("clt-iii","T\xedtulo III","Das normas especiais de tutela do trabalho","Arts. 224\xba a 441",224,441)
A.eqz=new B.cv("clt-iv","T\xedtulo IV","Do contrato individual do trabalho","Arts. 442\xba a 510",442,510)
A.eq4=new B.cv("clt-v","T\xedtulo V","Da organiza\xe7\xe3o sindical","Arts. 511\xba a 610",511,610)
A.epg=new B.cv("clt-vi","T\xedtulo VI","Das conven\xe7\xf5es coletivas de trabalho","Arts. 611\xba a 625",611,625)
A.epD=new B.cv("clt-vii","T\xedtulo VII","Do processo de multas administrativas","Arts. 626\xba a 642",626,642)
A.epi=new B.cv("clt-viii","T\xedtulo VIII","Da Justi\xe7a do Trabalho","Arts. 643\xba a 735",643,735)
A.eps=new B.cv("clt-ix","T\xedtulo IX","Do Minist\xe9rio P\xfablico do Trabalho","Arts. 736\xba a 762",736,762)
A.eqp=new B.cv("clt-x","T\xedtulo X","Do processo judici\xe1rio do trabalho","Arts. 763\xba a 910",763,910)
A.eqq=new B.cv("clt-xi","T\xedtulo XI","Disposi\xe7\xf5es finais e transit\xf3rias","Arts. 911\xba a 922",911,922)
A.cLQ=x([A.eq6,A.epf,A.eqF,A.eqz,A.eq4,A.epg,A.epD,A.epi,A.eps,A.eqp,A.eqq],y.E)
A.aCt=new B.oe("trabalho","Direito do Trabalho","CLT",C.m1,A.cLQ)
A.epp=new B.cv("ctn-sistema","T\xedtulo I","Do sistema tribut\xe1rio nacional","Arts. 1\xba a 95",1,95)
A.eq2=new B.cv("ctn-legislacao","T\xedtulo I","Da legisla\xe7\xe3o tribut\xe1ria","Arts. 96\xba a 112",96,112)
A.eq7=new B.cv("ctn-obrigacao","T\xedtulo II","Da obriga\xe7\xe3o tribut\xe1ria","Arts. 113\xba a 138",113,138)
A.eqs=new B.cv("ctn-credito","T\xedtulo III","Do cr\xe9dito tribut\xe1rio","Arts. 139\xba a 193",139,193)
A.eqe=new B.cv("ctn-administracao","T\xedtulo IV","Da administra\xe7\xe3o tribut\xe1ria","Arts. 194\xba a 208",194,208)
A.epv=new B.cv("ctn-finais","Disposi\xe7\xf5es finais","Disposi\xe7\xf5es finais e transit\xf3rias","Arts. 209\xba a 218",209,218)
A.cQF=x([A.epp,A.eq2,A.eq7,A.eqs,A.eqe,A.epv],y.E)
A.aCz=new B.oe("tributario","Direito Tribut\xe1rio","C\xf3digo Tribut\xe1rio Nacional",C.bb,A.cQF)
A.eqP=new B.cv("cdc-i","T\xedtulo I","Dos direitos do consumidor","Arts. 1\xba a 60",1,60)
A.epr=new B.cv("cdc-ii","T\xedtulo II","Das infra\xe7\xf5es penais","Arts. 61\xba a 80",61,80)
A.epX=new B.cv("cdc-iii","T\xedtulo III","Da defesa do consumidor em ju\xedzo","Arts. 81\xba a 104",81,104)
A.epP=new B.cv("cdc-iv","T\xedtulo IV","Do Sistema Nacional de Defesa do Consumidor","Arts. 105\xba a 108",105,108)
A.epQ=new B.cv("cdc-v","T\xedtulo V","Da conven\xe7\xe3o coletiva de consumo","Arts. 109\xba a 112",109,112)
A.eqv=new B.cv("cdc-vi","T\xedtulo VI","Disposi\xe7\xf5es finais","Arts. 113\xba a 119",113,119)
A.cvV=x([A.eqP,A.epr,A.epX,A.epP,A.epQ,A.eqv],y.E)
A.aCw=new B.oe("consumidor","Direito do Consumidor","C\xf3digo de Defesa do Consumidor",Ao.cU,A.cvV)
A.ep8=new B.cv("emp-i","T\xedtulo I","Do empres\xe1rio","Arts. 966\xba a 980",966,980)
A.eqR=new B.cv("emp-ii","T\xedtulo II","Da sociedade","Arts. 981\xba a 1141",981,1141)
A.eqb=new B.cv("emp-iii","T\xedtulo III","Do estabelecimento","Arts. 1142\xba a 1149",1142,1149)
A.eqh=new B.cv("emp-iv","T\xedtulo IV","Dos institutos complementares","Arts. 1150\xba a 1195",1150,1195)
A.cEd=x([A.ep8,A.eqR,A.eqb,A.eqh],y.E)
A.aCE=new B.oe("empresarial","Direito Empresarial","C\xf3digo Civil e Lei das S.A.",An.i4,A.cEd)
A.eq3=new B.cv("prev-i","T\xedtulo I","Da finalidade e dos princ\xedpios b\xe1sicos da previd\xeancia social","Arts. 1\xba a 5",1,5)
A.epG=new B.cv("prev-ii","T\xedtulo II","Do plano de benef\xedcios da previd\xeancia social","Arts. 6\xba a 103",6,103)
A.eqm=new B.cv("prev-iii","T\xedtulo III","Da organiza\xe7\xe3o da previd\xeancia social","Arts. 104\xba a 124",104,124)
A.ep5=new B.cv("prev-iv","T\xedtulo IV","Das disposi\xe7\xf5es gerais e transit\xf3rias","Arts. 125\xba a 156",125,156)
A.cQD=x([A.eq3,A.epG,A.eqm,A.ep5],y.E)
A.aCD=new B.oe("previdenciario","Direito Previdenci\xe1rio","Lei 8.213",Af.bC,A.cQD)
A.eqD=new B.cv("amb-todos","T\xedtulo \xfanico","Lei 6.938, Pol\xedtica Nacional do Meio Ambiente","Arts. 1\xba a 21",1,21)
A.cmD=x([A.eqD],y.E)
A.aCu=new B.oe("ambiental","Direito Ambiental","Lei 6.938 e Lei 9.605",Ac.kh,A.cmD)
A.epq=new B.cv("eca-i","Livro I, T\xedtulo I","Disposi\xe7\xf5es preliminares","Arts. 1\xba a 6",1,6)
A.eqA=new B.cv("eca-ii","Livro I, T\xedtulo II","Dos direitos fundamentais","Arts. 7\xba a 69",7,69)
A.epd=new B.cv("eca-iii","Livro I, T\xedtulo III","Da preven\xe7\xe3o","Arts. 70\xba a 85",70,85)
A.epn=new B.cv("eca-iv","Livro II","Parte especial","Arts. 86\xba a 267",86,267)
A.cLa=x([A.epq,A.eqA,A.epd,A.epn],y.E)
A.aCC=new B.oe("crianca-adolescente","Crian\xe7a e Adolescente","Estatuto da Crian\xe7a e do Adolescente",C.dm,A.cLa)
A.a6F=x([A.aCF,A.aCy,A.aCx,A.aCA,A.aCB,A.aCv,A.aCt,A.aCz,A.aCw,A.aCE,A.aCD,A.aCu,A.aCC],D.K("q<oe>"))
A.aL3=new D.bw(0,C.ap,C.u2,C.ha,14)
A.c7m=x([A.aL3],D.K("q<bw>"))
A.dk2=new E.ar("Quando uma conduta \xe9 crime?","S\xf3 quando lei anterior j\xe1 definia aquela conduta como crime.")
A.dlL=new E.ar("E a pena, de onde vem?","Tamb\xe9m precisa estar cominada em lei anterior ao fato.")
A.dhv=new E.ar("Lei nova pode punir fato antigo?","N\xe3o. Sem lei anterior, n\xe3o h\xe1 crime nem pena para aquele fato.")
A.dm9=new E.ar("Como eu lembro amanh\xe3?","Primeiro a lei avisa, s\xf3 depois o Estado pode punir.")
A.cfg=x([A.dk2,A.dlL,A.dhv,A.dm9],y.j)
A.dpx=new B.cC("penal",1,"Legalidade","2 min 10 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-1.mp3",A.cfg,"Resumo em uma frase: sem lei anterior definindo o crime e a pena, ningu\xe9m pode ser punido.")
A.diZ=new E.ar("Lei nova deixou de ser crime, e agora?","Ningu\xe9m pode ser punido e apagam-se os efeitos penais da condena\xe7\xe3o.")
A.diJ=new E.ar("Lei nova diminuiu a pena?","Vale para fatos anteriores, mesmo com senten\xe7a transitada em julgado.")
A.dlV=new E.ar("Lei nova aumentou a pena?","N\xe3o volta para prejudicar. S\xf3 vale para fatos depois dela.")
A.diS=new E.ar("Como eu lembro amanh\xe3?","Lei que ajuda volta no tempo. Lei que prejudica, n\xe3o.")
A.cno=x([A.diZ,A.diJ,A.dlV,A.diS],y.j)
A.dqt=new B.cC("penal",2,"Lei penal no tempo","2 min 13 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-2.mp3",A.cno,"Resumo em uma frase: lei posterior mais leve beneficia a pessoa, lei mais grave n\xe3o retroage.")
A.dgI=new E.ar("O que \xe9 lei tempor\xe1ria?","Lei com prazo certo para acabar, feita para um per\xedodo determinado.")
A.djA=new E.ar("E lei excepcional?","Lei para situa\xe7\xe3o fora do normal, dura enquanto durar a emerg\xeancia.")
A.dkB=new E.ar("Acabou a lei, escapa quem agiu nela?","N\xe3o. Aplica-se ao fato praticado durante a sua vig\xeancia.")
A.dmx=new E.ar("Como eu lembro amanh\xe3?","Nasceu para acabar, mas quem agiu enquanto valia continua respondendo.")
A.czF=x([A.dgI,A.djA,A.dkB,A.dmx],y.j)
A.dqM=new B.cC("penal",3,"Lei excepcional ou tempor\xe1ria","2 min 11 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-3.mp3",A.czF,"Resumo em uma frase: o fim da lei tempor\xe1ria ou excepcional n\xe3o apaga o fato cometido durante a vig\xeancia.")
A.dk5=new E.ar("Qual momento conta como tempo do crime?","O momento da a\xe7\xe3o ou da omiss\xe3o.")
A.djb=new E.ar("O resultado posterior muda a data do crime?","N\xe3o, ainda que o resultado ocorra em outro momento.")
A.dkl=new E.ar("Por que a regra importa?","Ela ajuda a definir a lei aplic\xe1vel e circunst\xe2ncias ligadas \xe0 data da conduta.")
A.dhD=new E.ar("No envenenamento com morte dias depois, qual data vale?","A data em que a pessoa envenenou, pois foi o momento da a\xe7\xe3o.")
A.cR6=x([A.dk5,A.djb,A.dkl,A.dhD],y.j)
A.dpq=new B.cC("penal",4,"Tempo do crime","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-4.mp3",A.cR6,"O crime \xe9 considerado praticado no momento da a\xe7\xe3o ou da omiss\xe3o, mesmo que o resultado aconte\xe7a depois.")
A.dkX=new E.ar("Qual \xe9 a regra principal do artigo 5\xba?","Crime cometido no territ\xf3rio brasileiro segue a lei brasileira. Isso \xe9 a territorialidade.")
A.djB=new E.ar("E navio ou avi\xe3o brasileiro l\xe1 fora?","Continua sendo peda\xe7o do Brasil. Se for do governo, sempre. Se for particular, s\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente.")
A.dmW=new E.ar("E navio ou avi\xe3o estrangeiro particular aqui dentro?","Responde pela lei brasileira quando est\xe1 em pouso no Brasil, em porto brasileiro ou no mar territorial.")
A.dmy=new E.ar("Como eu lembro disso amanh\xe3?","Brasileiro l\xe1 fora carrega um peda\xe7o do Brasil. Estrangeiro aqui dentro responde pela lei daqui.")
A.cc8=x([A.dkX,A.djB,A.dmW,A.dmy],y.j)
A.dpC=new B.cC("penal",5,"Territorialidade","2 min 16 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-5.mp3",A.cc8,"Resumo em uma frase: dentro da casa, regra da casa. C\xf4modo brasileiro passeando continua sendo casa. Visita estrangeira dentro da casa segue a regra da casa.")
A.dh5=new E.ar("Onde o crime \xe9 considerado praticado?","Onde ocorreu a a\xe7\xe3o ou omiss\xe3o, no todo ou em parte, e onde se produziu ou deveria produzir-se o resultado.")
A.dmJ=new E.ar("Pode haver mais de um lugar do crime?","Sim, o lugar da conduta e o lugar do resultado podem contar.")
A.dk_=new E.ar("E se o resultado n\xe3o acontecer?","Conta o lugar onde ele deveria produzir-se.")
A.djr=new E.ar("No envio de explosivo entre cidades, quais lugares contam?","A cidade do envio e a cidade do resultado.")
A.cIT=x([A.dh5,A.dmJ,A.dk_,A.djr],y.j)
A.dpH=new B.cC("penal",6,"Lugar do crime","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-6.mp3",A.cIT,"O lugar do crime \xe9 onde ocorreu a conduta, no todo ou em parte, e onde se produziu ou deveria produzir-se o resultado.")
A.diM=new E.ar("O que \xe9 extraterritorialidade?","\xc9 a aplica\xe7\xe3o da lei brasileira a crime cometido fora do territ\xf3rio nacional, nos casos previstos.")
A.dhH=new E.ar("Cite um caso em que a lei brasileira sempre se aplica.","Crime contra a vida ou a liberdade do Presidente da Rep\xfablica, ou contra o patrim\xf4nio p\xfablico brasileiro.")
A.dm7=new E.ar("Quais condi\xe7\xf5es existem nos outros casos?","Entre elas, entrar no Brasil, o fato ser crime no pa\xeds de origem e n\xe3o ter havido absolvi\xe7\xe3o ou pena cumprida no exterior.")
A.diK=new E.ar("Crime de brasileiro no exterior pode ser julgado aqui?","Sim, se as condi\xe7\xf5es do artigo s\xe9timo forem atendidas.")
A.cd9=x([A.diM,A.dhH,A.dm7,A.diK],y.j)
A.dpG=new B.cC("penal",7,"Extraterritorialidade","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-7.mp3",A.cd9,"A lei brasileira alcan\xe7a certos crimes cometidos no exterior, sempre em casos graves contra o Brasil e, em outros, mediante condi\xe7\xf5es.")
A.dly=new E.ar("A pena cumprida no estrangeiro conta no Brasil?","Sim, ela atenua ou \xe9 computada na pena brasileira.")
A.dio=new E.ar("Quando ela \xe9 computada?","Quando a pena estrangeira e a brasileira s\xe3o id\xeanticas.")
A.dmH=new E.ar("Quando ela apenas atenua?","Quando as penas s\xe3o diversas, de naturezas diferentes.")
A.djU=new E.ar("Se cumpriu dois anos fora e foi condenado a tr\xeas aqui, o que ocorre?","Os dois anos s\xe3o computados, restando em regra um ano.")
A.cnn=x([A.dly,A.dio,A.dmH,A.djU],y.j)
A.dqW=new B.cC("penal",8,"Pena cumprida no estrangeiro","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-8.mp3",A.cnn,"A pena cumprida no estrangeiro pelo mesmo fato \xe9 computada na pena brasileira id\xeantica ou a atenua quando diversa.")
A.dmf=new E.ar("Senten\xe7a estrangeira vale automaticamente no Brasil?","N\xe3o, ela precisa ser homologada para produzir os efeitos previstos.")
A.diB=new E.ar("Para que serve a homologa\xe7\xe3o?","Para obrigar \xe0 repara\xe7\xe3o do dano, restitui\xe7\xf5es, outros efeitos civis e sujeitar a medida de seguran\xe7a.")
A.dhu=new E.ar("O que significa homologar?","Reconhecer oficialmente a decis\xe3o estrangeira para valer no Brasil.")
A.djw=new E.ar("Qual condi\xe7\xe3o pode ser exigida?","Tratado ou requisi\xe7\xe3o do Ministro da Justi\xe7a, quando a lei brasileira produz os mesmos efeitos.")
A.c0c=x([A.dmf,A.diB,A.dhu,A.djw],y.j)
A.dpJ=new B.cC("penal",9,"Efic\xe1cia de senten\xe7a estrangeira","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-9.mp3",A.c0c,"A senten\xe7a estrangeira homologada no Brasil pode obrigar \xe0 repara\xe7\xe3o, restitui\xe7\xf5es e efeitos civis, e sujeitar o condenado a medida de seguran\xe7a.")
A.dme=new E.ar("Como se conta o prazo penal?","O dia do come\xe7o \xe9 inclu\xeddo no c\xf4mputo.")
A.dlS=new E.ar("Como contam dias, meses e anos?","Pelo calend\xe1rio comum.")
A.dky=new E.ar("Prazo de cinco dias come\xe7ando no dia dez termina quando?","No dia quatorze, pois o dia dez j\xe1 conta como primeiro.")
A.dko=new E.ar("Essa regra \xe9 igual \xe0 de outras \xe1reas?","N\xe3o, no Direito Penal o dia do come\xe7o conta.")
A.cuY=x([A.dme,A.dlS,A.dky,A.dko],y.j)
A.dpS=new B.cC("penal",10,"Contagem de prazo","2 min 20 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-10.mp3",A.cuY,"No prazo penal, o dia do come\xe7o \xe9 inclu\xeddo e dias, meses e anos seguem o calend\xe1rio comum.")
A.dli=new E.ar("Quem \xe9 capaz de direitos e deveres na ordem civil?","Toda pessoa.")
A.dh2=new E.ar("Uma crian\xe7a pode ter direitos?","Sim, pode ser titular de direitos, embora seja representada nos atos.")
A.did=new E.ar("Ter direitos \xe9 o mesmo que exercer atos sozinho?","N\xe3o, s\xe3o ideias diferentes tratadas nos artigos seguintes.")
A.dmI=new E.ar("Um beb\xea pode receber heran\xe7a?","Sim, pois toda pessoa \xe9 capaz de direitos.")
A.c7b=x([A.dli,A.dh2,A.did,A.dmI],y.j)
A.dqc=new B.cC("civil",1,"Capacidade de direitos e deveres","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-1.mp3",A.c7b,"Toda pessoa \xe9 capaz de direitos e deveres na ordem civil.")
A.dim=new E.ar("Quando come\xe7a a personalidade civil?","Do nascimento com vida.")
A.dlE=new E.ar("Quem \xe9 o nascituro?","A crian\xe7a concebida e ainda n\xe3o nascida.")
A.dgT=new E.ar("Os direitos do nascituro s\xe3o protegidos desde quando?","Desde a concep\xe7\xe3o, a lei os p\xf5e a salvo.")
A.dja=new E.ar("Heran\xe7a pode ficar reservada para beb\xea n\xe3o nascido?","Sim, aguardando o nascimento com vida.")
A.c3n=x([A.dim,A.dlE,A.dgT,A.dja],y.j)
A.dpI=new B.cC("civil",2,"Come\xe7o da personalidade civil","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-2.mp3",A.c3n,"A personalidade civil come\xe7a do nascimento com vida, e os direitos do nascituro s\xe3o protegidos desde a concep\xe7\xe3o.")
A.die=new E.ar("Quem \xe9 absolutamente incapaz hoje?","Os menores de dezesseis anos.")
A.dk7=new E.ar("Isso significa que a crian\xe7a n\xe3o tem direitos?","N\xe3o, ela tem direitos, mas \xe9 representada nos atos.")
A.dgD=new E.ar("Quem age pelo menor de dezesseis anos?","O representante legal, em regra os pais ou o tutor.")
A.dh6=new E.ar("Contrato assinado sozinho por crian\xe7a de dez anos \xe9 v\xe1lido?","Em regra n\xe3o, pode ser nulo por falta de capacidade.")
A.cos=x([A.die,A.dk7,A.dgD,A.dh6],y.j)
A.dq6=new B.cC("civil",3,"Absolutamente incapazes","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-3.mp3",A.cos,"Os menores de dezesseis anos s\xe3o absolutamente incapazes de exercer pessoalmente os atos da vida civil e s\xe3o representados.")
A.dkp=new E.ar("Quem s\xe3o os relativamente incapazes?","Maiores de dezesseis e menores de dezoito anos, \xe9brios habituais e viciados em t\xf3xico, quem n\xe3o pode exprimir vontade e os pr\xf3digos.")
A.djn=new E.ar("Qual a diferen\xe7a para o absolutamente incapaz?","O relativamente incapaz \xe9 assistido e participa do ato; o absolutamente \xe9 representado.")
A.dgN=new E.ar("Quem \xe9 o pr\xf3digo?","Quem gasta os bens de forma descontrolada, pondo em risco o patrim\xf4nio.")
A.dhT=new E.ar("Adolescente de dezessete anos precisa de assist\xeancia?","Sim, para certos atos da vida civil.")
A.cQX=x([A.dkp,A.djn,A.dgN,A.dhT],y.j)
A.dpK=new B.cC("civil",4,"Relativamente incapazes","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-4.mp3",A.cQX,"Relativamente incapazes participam dos atos da vida civil com assist\xeancia, como adolescentes de dezesseis a dezoito anos e pr\xf3digos.")
A.dkj=new E.ar("Quando cessa a menoridade?","Aos dezoito anos completos.")
A.dhL=new E.ar("O que \xe9 emancipa\xe7\xe3o?","\xc9 a cessa\xe7\xe3o antecipada da incapacidade do menor, nos casos da lei.")
A.di_=new E.ar("Cite um caso de emancipa\xe7\xe3o.","Casamento, concess\xe3o dos pais, emprego p\xfablico efetivo, formatura superior ou economia pr\xf3pria.")
A.dlB=new E.ar("Emancipa\xe7\xe3o vale para tudo?","Ela trata da capacidade civil; outras leis podem manter idades m\xednimas pr\xf3prias.")
A.czt=x([A.dkj,A.dhL,A.di_,A.dlB],y.j)
A.dpL=new B.cC("civil",5,"Fim da menoridade e emancipa\xe7\xe3o","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-5.mp3",A.czt,"A menoridade cessa aos dezoito anos, e antes disso a incapacidade pode cessar pela emancipa\xe7\xe3o nos casos previstos em lei.")
A.dkz=new E.ar("Quando termina a exist\xeancia da pessoa natural?","Com a morte.")
A.dh3=new E.ar("Quem \xe9 o ausente?","Quem desaparece do domic\xedlio sem not\xedcias nem representante.")
A.dmV=new E.ar("Quando se presume a morte do ausente?","Nos casos em que a lei autoriza a abertura de sucess\xe3o definitiva.")
A.djf=new E.ar("O que acontece com os bens ap\xf3s a morte?","Abre se a sucess\xe3o para transmiss\xe3o aos herdeiros, conforme a lei.")
A.cLI=x([A.dkz,A.dh3,A.dmV,A.djf],y.j)
A.dpp=new B.cC("civil",6,"Fim da exist\xeancia da pessoa natural","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-6.mp3",A.cLI,"A exist\xeancia da pessoa natural termina com a morte, presumida quanto ao ausente nos casos de sucess\xe3o definitiva.")
A.dlO=new E.ar("Quando cabe morte presumida sem aus\xeancia?","Quando \xe9 extremamente prov\xe1vel a morte de quem estava em perigo de vida, ou desaparecido em guerra n\xe3o encontrado at\xe9 dois anos ap\xf3s seu t\xe9rmino.")
A.dlw=new E.ar("\xc9 preciso fazer buscas antes?","Sim, a declara\xe7\xe3o s\xf3 pode ser requerida depois de esgotadas buscas e investiga\xe7\xf5es.")
A.dgL=new E.ar("O que a senten\xe7a deve fixar?","A data prov\xe1vel do falecimento.")
A.dk3=new E.ar("Qual a diferen\xe7a para o ausente do artigo sexto?","Aqui a declara\xe7\xe3o \xe9 direta, sem decreta\xe7\xe3o de aus\xeancia, pelas circunst\xe2ncias do caso.")
A.ct7=x([A.dlO,A.dlw,A.dgL,A.dk3],y.j)
A.dqV=new B.cC("civil",7,"Morte presumida","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-7.mp3",A.ct7,"A morte presumida sem aus\xeancia cabe em perigo de vida com morte extremamente prov\xe1vel ou desaparecimento em guerra, ap\xf3s buscas esgotadas.")
A.di6=new E.ar("O que presume o artigo oitavo?","Que morreram simultaneamente, se n\xe3o for poss\xedvel saber quem morreu primeiro.")
A.dmP=new E.ar("Como isso se chama?","Comori\xeancia, ou morte simult\xe2nea presumida.")
A.dlp=new E.ar("Um herda do outro na morte simult\xe2nea?","N\xe3o, os bens de cada um v\xe3o aos respectivos herdeiros.")
A.dmG=new E.ar("E se houver prova da ordem das mortes?","Usa se a prova, e quem sobreviveu pode herdar de quem morreu antes.")
A.cfQ=x([A.di6,A.dmP,A.dlp,A.dmG],y.j)
A.dpA=new B.cC("civil",8,"Morte simult\xe2nea","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-8.mp3",A.cfQ,"Se pessoas morrem na mesma ocasi\xe3o sem prova da ordem, presumem-se simultaneamente mortas e uma n\xe3o herda da outra.")
A.diO=new E.ar("Quais atos ser\xe3o registrados em registro p\xfablico?","Nascimentos, casamentos, \xf3bitos, emancipa\xe7\xe3o, interdi\xe7\xe3o e senten\xe7a declarat\xf3ria de aus\xeancia e morte presumida.")
A.dkH=new E.ar("Para que serve o registro p\xfablico?","Para dar publicidade e prova segura dos fatos da vida civil.")
A.djz=new E.ar("Emancipa\xe7\xe3o precisa de registro?","Sim, por outorga dos pais ou por senten\xe7a do juiz.")
A.dhX=new E.ar("Por que registrar a interdi\xe7\xe3o?","Para proteger a pessoa e informar terceiros de que ela precisa de curador para certos atos.")
A.cpI=x([A.diO,A.dkH,A.djz,A.dhX],y.j)
A.dqA=new B.cC("civil",9,"Atos sujeitos a registro","2 min 17 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-9.mp3",A.cpI,"Nascimentos, casamentos, \xf3bitos, emancipa\xe7\xe3o, interdi\xe7\xe3o e senten\xe7a de aus\xeancia ou morte presumida s\xe3o registrados em registro p\xfablico.")
A.djY=new E.ar("O que \xe9 averba\xe7\xe3o?","\xc9 a anota\xe7\xe3o oficial de uma mudan\xe7a em registro j\xe1 existente.")
A.djy=new E.ar("Quais senten\xe7as s\xe3o averbadas?","As que decretam nulidade ou anula\xe7\xe3o de casamento, div\xf3rcio, separa\xe7\xe3o judicial e restabelecimento da sociedade conjugal.")
A.dk6=new E.ar("Reconhecimento de filia\xe7\xe3o \xe9 averbado?","Sim, atos judiciais ou extrajudiciais que declaram ou reconhecem a filia\xe7\xe3o.")
A.dit=new E.ar("Ado\xe7\xe3o \xe9 averbada?","Sim, os atos judiciais ou extrajudiciais de ado\xe7\xe3o.")
A.crA=x([A.djY,A.djy,A.dk6,A.dit],y.j)
A.dqU=new B.cC("civil",10,"Atos sujeitos a averba\xe7\xe3o","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-10.mp3",A.crA,"S\xe3o averbados div\xf3rcio e outras mudan\xe7as do casamento, reconhecimento de filia\xe7\xe3o e ado\xe7\xe3o, atualizando o registro p\xfablico.")
A.dlZ=new E.ar("Quais s\xe3o os cinco fundamentos da Rep\xfablica?","Soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa, e pluralismo pol\xedtico.")
A.dmw=new E.ar("O que significa soberania?","Que o Brasil manda em si mesmo, sem outro pa\xeds dando ordens aqui dentro.")
A.djW=new E.ar("De quem emana todo o poder?","Do povo, que o exerce por representantes eleitos ou diretamente, nos termos da Constitui\xe7\xe3o.")
A.dks=new E.ar("O que \xe9 pluralismo pol\xedtico?","A conviv\xeancia de ideias, partidos e opini\xf5es diferentes, sem uma \xfanica vis\xe3o obrigat\xf3ria.")
A.cAS=x([A.dlZ,A.dmw,A.djW,A.dks],y.j)
A.dqE=new B.cC("constitucional",1,"Fundamentos da Rep\xfablica e poder do povo","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-1.mp3",A.cAS,"O Brasil \xe9 Estado Democr\xe1tico de Direito com cinco fundamentos, e todo o poder emana do povo.")
A.dhG=new E.ar("Quais s\xe3o os tr\xeas Poderes da Uni\xe3o?","Legislativo, Executivo e Judici\xe1rio.")
A.dmd=new E.ar("Qual \xe9 a fun\xe7\xe3o principal de cada Poder?","O Legislativo faz as leis, o Executivo administra e executa, e o Judici\xe1rio julga os conflitos.")
A.dgX=new E.ar("O que significa Poderes independentes e harm\xf4nicos?","Nenhum \xe9 empregado do outro, mas todos devem conviver em equil\xedbrio.")
A.dmo=new E.ar("O que s\xe3o freios e contrapesos?","Mecanismos de controle m\xfatuo, como o veto presidencial e o controle de constitucionalidade pelo Judici\xe1rio.")
A.c8E=x([A.dhG,A.dmd,A.dgX,A.dmo],y.j)
A.dqG=new B.cC("constitucional",2,"Separa\xe7\xe3o dos Poderes","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-2.mp3",A.c8E,"Legislativo, Executivo e Judici\xe1rio s\xe3o independentes e harm\xf4nicos entre si.")
A.dhS=new E.ar("Quais s\xe3o os quatro objetivos fundamentais?","Construir sociedade livre, justa e solid\xe1ria; garantir o desenvolvimento nacional; erradicar a pobreza e reduzir desigualdades; promover o bem de todos sem discrimina\xe7\xe3o.")
A.djL=new E.ar("Erradicar e reduzir s\xe3o a mesma coisa no artigo?","N\xe3o. A pobreza e a marginaliza\xe7\xe3o devem ser erradicadas, e as desigualdades sociais e regionais devem ser reduzidas.")
A.djI=new E.ar("O que significa sociedade solid\xe1ria?","Aquela em que ningu\xe9m \xe9 abandonado \xe0 pr\xf3pria sorte.")
A.djo=new E.ar("A lista de preconceitos do artigo \xe9 fechada?","N\xe3o. Ele cita exemplos e pro\xedbe quaisquer outras formas de discrimina\xe7\xe3o.")
A.clj=x([A.dhS,A.djL,A.djI,A.djo],y.j)
A.dqP=new B.cC("constitucional",3,"Objetivos fundamentais da Rep\xfablica","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-3.mp3",A.clj,"Quatro objetivos: sociedade livre, justa e solid\xe1ria, desenvolvimento, fim da pobreza e bem de todos sem discrimina\xe7\xe3o.")
A.dkr=new E.ar("Quantos princ\xedpios regem as rela\xe7\xf5es internacionais do Brasil?","Dez princ\xedpios, listados nos incisos do artigo quarto.")
A.dmb=new E.ar("O que \xe9 n\xe3o interven\xe7\xe3o?","A regra de n\xe3o se meter nos assuntos internos de outro Estado.")
A.dmj=new E.ar("O que \xe9 autodetermina\xe7\xe3o dos povos?","O direito de cada povo escolher seu pr\xf3prio destino pol\xedtico.")
A.dlc=new E.ar("O que diz o par\xe1grafo \xfanico?","Que o Brasil buscar\xe1 a integra\xe7\xe3o econ\xf4mica, pol\xedtica, social e cultural dos povos da Am\xe9rica Latina.")
A.cyy=x([A.dkr,A.dmb,A.dmj,A.dlc],y.j)
A.dqJ=new B.cC("constitucional",4,"Princ\xedpios das rela\xe7\xf5es internacionais","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-4.mp3",A.cyy,"Nas rela\xe7\xf5es internacionais valem paz, direitos humanos, n\xe3o interven\xe7\xe3o, igualdade entre Estados e asilo pol\xedtico.")
A.dlh=new E.ar("Quais s\xe3o os cinco direitos do caput do artigo quinto?","Vida, liberdade, igualdade, seguran\xe7a e propriedade.")
A.diT=new E.ar("Para quem o artigo quinto garante esses direitos?","Para brasileiros e estrangeiros residentes no pa\xeds.")
A.dmM=new E.ar("O que significa igualdade perante a lei?","Que a regra vale para todos, sem distin\xe7\xe3o de qualquer natureza.")
A.dlK=new E.ar("Quando algu\xe9m pode entrar na casa de outra pessoa sem consentimento?","Nas hip\xf3teses da Constitui\xe7\xe3o, como flagrante delito, desastre, socorro ou ordem judicial durante o dia.")
A.c8C=x([A.dlh,A.diT,A.dmM,A.dlK],y.j)
A.dqu=new B.cC("constitucional",5,"Direitos e garantias fundamentais","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-5.mp3",A.c8C,"Todos s\xe3o iguais perante a lei, com garantia de vida, liberdade, igualdade, seguran\xe7a e propriedade.")
A.dgF=new E.ar("Quais s\xe3o os direitos sociais do artigo sexto?","Educa\xe7\xe3o, sa\xfade, alimenta\xe7\xe3o, trabalho, moradia, transporte, lazer, seguran\xe7a, previd\xeancia social, prote\xe7\xe3o \xe0 maternidade e \xe0 inf\xe2ncia e assist\xeancia aos desamparados.")
A.dmi=new E.ar("Por que o transporte entrou na lista?","Porque sem se deslocar a pessoa n\xe3o chega ao emprego, \xe0 escola nem ao hospital.")
A.dmc=new E.ar("O que \xe9 assist\xeancia aos desamparados?","A rede de prote\xe7\xe3o para quem n\xe3o consegue se manter sozinho e n\xe3o tem quem o sustente.")
A.djR=new E.ar("Os direitos sociais dependem de qu\xea para sair do papel?","De pol\xedticas p\xfablicas, or\xe7amento e normas que detalham cada direito.")
A.cIK=x([A.dgF,A.dmi,A.dmc,A.djR],y.j)
A.dqv=new B.cC("constitucional",6,"Direitos sociais","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-6.mp3",A.cIK,"Educa\xe7\xe3o, sa\xfade, alimenta\xe7\xe3o, trabalho, moradia, transporte, lazer e prote\xe7\xe3o social s\xe3o direitos sociais.")
A.dlu=new E.ar("Qual \xe9 a jornada normal m\xe1xima prevista?","Oito horas di\xe1rias e quarenta e quatro horas semanais.")
A.diV=new E.ar("Quanto a mais valem as f\xe9rias?","Pelo menos um ter\xe7o a mais do que o sal\xe1rio normal.")
A.djH=new E.ar("Quanto vale a hora extra, no m\xednimo?","Pelo menos cinquenta por cento a mais que a remunera\xe7\xe3o normal.")
A.dmB=new E.ar("\xc9 permitido pagar menos por motivo de sexo ou cor?","N\xe3o. A Constitui\xe7\xe3o pro\xedbe diferen\xe7a de sal\xe1rios por sexo, idade, cor ou estado civil.")
A.cDH=x([A.dlu,A.diV,A.djH,A.dmB],y.j)
A.dpz=new B.cC("constitucional",7,"Direitos dos trabalhadores urbanos e rurais","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-7.mp3",A.cDH,"Sal\xe1rio m\xednimo, jornada de oito horas, f\xe9rias com um ter\xe7o a mais, d\xe9cimo terceiro e FGTS protegem o trabalhador.")
A.dhj=new E.ar("O Estado pode autorizar ou proibir a funda\xe7\xe3o de um sindicato?","N\xe3o pode exigir autoriza\xe7\xe3o nem interferir, ressalvado o registro no \xf3rg\xe3o competente.")
A.dl1=new E.ar("O que \xe9 unicidade sindical?","S\xf3 pode existir um sindicato por categoria na mesma base territorial, que n\xe3o pode ser menor que um munic\xedpio.")
A.dgR=new E.ar("Algu\xe9m pode ser obrigado a se filiar a sindicato?","N\xe3o. Ningu\xe9m \xe9 obrigado a se filiar ou a se manter filiado.")
A.diN=new E.ar("O dirigente sindical tem alguma prote\xe7\xe3o?","Sim. N\xe3o pode ser dispensado do registro da candidatura at\xe9 um ano ap\xf3s o mandato, salvo falta grave.")
A.cB9=x([A.dhj,A.dl1,A.dgR,A.diN],y.j)
A.dpv=new B.cC("constitucional",8,"Liberdade de associa\xe7\xe3o profissional e sindical","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-8.mp3",A.cB9,"Associa\xe7\xe3o sindical \xe9 livre, sem interfer\xeancia do Estado, com unicidade por categoria e filia\xe7\xe3o volunt\xe1ria.")
A.djP=new E.ar("Quem decide sobre a oportunidade e os interesses da greve?","Os pr\xf3prios trabalhadores.")
A.dix=new E.ar("A greve \xe9 um direito absoluto?","N\xe3o. A lei define servi\xe7os essenciais e o atendimento das necessidades inadi\xe1veis da comunidade.")
A.dgK=new E.ar("O que acontece em caso de abuso na greve?","Os respons\xe1veis ficam sujeitos \xe0s penas da lei.")
A.di3=new E.ar("Por que a greve existe como direito?","Para equilibrar a rela\xe7\xe3o entre empregado e empregador na negocia\xe7\xe3o coletiva.")
A.cmZ=x([A.djP,A.dix,A.dgK,A.di3],y.j)
A.dqC=new B.cC("constitucional",9,"Direito de greve","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-9.mp3",A.cmZ,"Greve \xe9 direito dos trabalhadores, com atendimento m\xednimo nos servi\xe7os essenciais e puni\xe7\xe3o para abusos.")
A.dh_=new E.ar("O que o artigo d\xe9cimo assegura?","A participa\xe7\xe3o de trabalhadores e empregadores nos colegiados de \xf3rg\xe3os p\xfablicos que tratam de seus interesses profissionais ou previdenci\xe1rios.")
A.diw=new E.ar("O que \xe9 um colegiado?","Um grupo de pessoas que discute e decide junto, como um conselho.")
A.dm_=new E.ar("Quais interesses est\xe3o em jogo?","Interesses profissionais, ligados ao trabalho, e previdenci\xe1rios, ligados \xe0 previd\xeancia social.")
A.dip=new E.ar("Por que essa participa\xe7\xe3o importa?","Melhora a decis\xe3o e d\xe1 legitimidade, ouvindo quem vive o problema no dia a dia.")
A.c2n=x([A.dh_,A.diw,A.dm_,A.dip],y.j)
A.dq4=new B.cC("constitucional",10,"Participa\xe7\xe3o nos colegiados de \xf3rg\xe3os p\xfablicos","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-10.mp3",A.c2n,"Trabalhadores e empregadores participam dos colegiados p\xfablicos sobre temas profissionais e previdenci\xe1rios.")
A.dju=new E.ar("Para quem vale a Lei 8.112?","Para os servidores p\xfablicos civis da Uni\xe3o, das autarquias e das funda\xe7\xf5es p\xfablicas federais.")
A.diz=new E.ar("Como se chama esse regime?","Regime estatut\xe1rio, porque as regras est\xe3o no estatuto, que \xe9 a pr\xf3pria lei.")
A.dhn=new E.ar("Servidor estadual segue essa lei?","N\xe3o. Segue o estatuto do seu estado. O municipal segue o do munic\xedpio.")
A.dih=new E.ar("Empregado de empresa estatal segue esse estatuto?","Em regra n\xe3o. Segue a Consolida\xe7\xe3o das Leis do Trabalho.")
A.cru=x([A.dju,A.diz,A.dhn,A.dih],y.j)
A.dpO=new B.cC("administrativo",1,"Regime jur\xeddico dos servidores federais","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-1.mp3",A.cru,"A Lei 8.112 rege os servidores civis da Uni\xe3o, autarquias e funda\xe7\xf5es p\xfablicas federais.")
A.dkA=new E.ar("Qual \xe9 a defini\xe7\xe3o de servidor na Lei 8.112?","A pessoa legalmente investida em cargo p\xfablico.")
A.dlF=new E.ar("Terceirizado que trabalha em \xf3rg\xe3o p\xfablico \xe9 servidor?","N\xe3o, porque n\xe3o foi investido em cargo p\xfablico.")
A.dk0=new E.ar("Quando ocorre a investidura?","Com a posse, conforme o artigo s\xe9timo da lei.")
A.dm3=new E.ar("Estagi\xe1rio \xe9 servidor?","N\xe3o. Est\xe1gio segue regras pr\xf3prias e n\xe3o \xe9 investidura em cargo p\xfablico.")
A.cMR=x([A.dkA,A.dlF,A.dk0,A.dm3],y.j)
A.dqi=new B.cC("administrativo",2,"Quem \xe9 servidor p\xfablico","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-2.mp3",A.cMR,"Servidor \xe9 a pessoa legalmente investida em cargo p\xfablico.")
A.diU=new E.ar("O que \xe9 cargo p\xfablico?","O conjunto de atribui\xe7\xf5es e responsabilidades previstas na estrutura organizacional, cometidas a um servidor.")
A.dmz=new E.ar("Como um cargo p\xfablico \xe9 criado?","Por lei, com denomina\xe7\xe3o pr\xf3pria e vencimento pago pelos cofres p\xfablicos.")
A.dj_=new E.ar("Quem pode ocupar um cargo p\xfablico?","Todos os brasileiros que preencham os requisitos estabelecidos em lei.")
A.djM=new E.ar("Cargo vago deixa de existir?","N\xe3o. Ele continua na estrutura at\xe9 ser provido ou extinto por lei.")
A.cfP=x([A.diU,A.dmz,A.dj_,A.djM],y.j)
A.dqn=new B.cC("administrativo",3,"O que \xe9 cargo p\xfablico","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-3.mp3",A.cfP,"Cargo p\xfablico \xe9 criado por lei, tem nome pr\xf3prio e vencimento pago pelos cofres p\xfablicos.")
A.dht=new E.ar("Qual \xe9 a regra do artigo quarto?","\xc9 proibida a presta\xe7\xe3o de servi\xe7os gratuitos, salvo os casos previstos em lei.")
A.di0=new E.ar("Por que essa proibi\xe7\xe3o existe?","Para proteger o trabalhador, o interesse p\xfablico e evitar burla ao concurso p\xfablico.")
A.diQ=new E.ar("Existe servi\xe7o volunt\xe1rio permitido?","Sim, nos casos previstos em lei, com regras pr\xf3prias e sem v\xednculo empregat\xedcio.")
A.dlP=new E.ar("Trabalhar de gra\xe7a num \xf3rg\xe3o para ganhar experi\xeancia \xe9 permitido?","N\xe3o, fora das hip\xf3teses previstas em lei.")
A.c0x=x([A.dht,A.di0,A.diQ,A.dlP],y.j)
A.dpV=new B.cC("administrativo",4,"Proibi\xe7\xe3o de servi\xe7o gratuito","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-4.mp3",A.c0x,"Servi\xe7o gratuito \xe0 administra\xe7\xe3o \xe9 proibido, salvo os casos previstos em lei.")
A.dlv=new E.ar("Quais s\xe3o os seis requisitos b\xe1sicos de investidura?","Nacionalidade brasileira, gozo dos direitos pol\xedticos, quita\xe7\xe3o militar e eleitoral, escolaridade exigida, idade m\xednima de dezoito anos e aptid\xe3o f\xedsica e mental.")
A.dhy=new E.ar("Estrangeiro pode ocupar cargo p\xfablico?","Nos casos previstos em lei, como professores e cientistas em universidades e institui\xe7\xf5es de pesquisa federais.")
A.dhd=new E.ar("Como se comprova a aptid\xe3o f\xedsica e mental?","Em inspe\xe7\xe3o m\xe9dica oficial.")
A.dhY=new E.ar("Outros requisitos podem ser exigidos?","Sim, quando as atribui\xe7\xf5es do cargo justificarem e a lei estabelecer.")
A.cn1=x([A.dlv,A.dhy,A.dhd,A.dhY],y.j)
A.dqm=new B.cC("administrativo",5,"Requisitos para investidura em cargo p\xfablico","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-5.mp3",A.cn1,"Seis requisitos b\xe1sicos: nacionalidade, direitos pol\xedticos, quita\xe7\xe3o, escolaridade, dezoito anos e aptid\xe3o.")
A.dhK=new E.ar("O que \xe9 provimento?","O ato de preencher um cargo p\xfablico vago, colocando uma pessoa nele.")
A.dkh=new E.ar("Quem faz o provimento?","A autoridade competente de cada Poder, mediante ato formal.")
A.dmC=new E.ar("Cada Poder prov\xea os pr\xf3prios cargos?","Sim, respeitando a independ\xeancia entre os Poderes.")
A.dkL=new E.ar("Onde est\xe3o as formas de provimento?","No artigo oitavo da lei, como nomea\xe7\xe3o, promo\xe7\xe3o e reintegra\xe7\xe3o.")
A.czW=x([A.dhK,A.dkh,A.dmC,A.dkL],y.j)
A.dpw=new B.cC("administrativo",6,"Provimento dos cargos p\xfablicos","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-6.mp3",A.czW,"Provimento \xe9 ato da autoridade competente de cada Poder para preencher cargo vago.")
A.dka=new E.ar("Quando ocorre a investidura em cargo p\xfablico?","Com a posse.")
A.djQ=new E.ar("A aprova\xe7\xe3o no concurso j\xe1 investe a pessoa no cargo?","N\xe3o. Nem a aprova\xe7\xe3o nem a nomea\xe7\xe3o. A investidura \xe9 com a posse.")
A.dma=new E.ar("O que acontece se o nomeado n\xe3o tomar posse no prazo?","A nomea\xe7\xe3o pode ser tornada sem efeito.")
A.dkI=new E.ar("Qual \xe9 a sequ\xeancia at\xe9 o exerc\xedcio?","Aprova\xe7\xe3o, nomea\xe7\xe3o, posse com investidura e exerc\xedcio.")
A.cmr=x([A.dka,A.djQ,A.dma,A.dkI],y.j)
A.dpX=new B.cC("administrativo",7,"Investidura com a posse","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-7.mp3",A.cmr,"A investidura em cargo p\xfablico ocorre com a posse.")
A.djg=new E.ar("Quais s\xe3o as sete formas de provimento?","Nomea\xe7\xe3o, promo\xe7\xe3o, readapta\xe7\xe3o, revers\xe3o, aproveitamento, reintegra\xe7\xe3o e recondu\xe7\xe3o.")
A.dhM=new E.ar("O que \xe9 reintegra\xe7\xe3o?","O retorno do servidor demitido quando a demiss\xe3o \xe9 anulada, com ressarcimento das vantagens.")
A.dje=new E.ar("O que \xe9 readapta\xe7\xe3o?","A coloca\xe7\xe3o do servidor com limita\xe7\xe3o f\xedsica ou mental em cargo compat\xedvel com sua condi\xe7\xe3o.")
A.dlb=new E.ar("O que \xe9 recondu\xe7\xe3o?","O retorno do servidor est\xe1vel ao cargo anteriormente ocupado, nas hip\xf3teses da lei.")
A.c8P=x([A.djg,A.dhM,A.dje,A.dlb],y.j)
A.dpy=new B.cC("administrativo",8,"Formas de provimento","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-8.mp3",A.c8P,"Sete formas de provimento: nomea\xe7\xe3o, promo\xe7\xe3o, readapta\xe7\xe3o, revers\xe3o, aproveitamento, reintegra\xe7\xe3o e recondu\xe7\xe3o.")
A.diW=new E.ar("Quais s\xe3o os dois tipos de nomea\xe7\xe3o do artigo nono?","Em car\xe1ter efetivo e em comiss\xe3o, inclusive na condi\xe7\xe3o de interino.")
A.dgP=new E.ar("Cargo efetivo exige o qu\xea?","Concurso p\xfablico de provas ou de provas e t\xedtulos.")
A.dl0=new E.ar("Cargo em comiss\xe3o \xe9 de que natureza?","De confian\xe7a, com livre nomea\xe7\xe3o e livre exonera\xe7\xe3o, para dire\xe7\xe3o, chefia e assessoramento.")
A.dkO=new E.ar("O que o servidor efetivo adquire ap\xf3s o est\xe1gio probat\xf3rio?","Estabilidade, ap\xf3s avalia\xe7\xe3o de desempenho.")
A.ceu=x([A.diW,A.dgP,A.dl0,A.dkO],y.j)
A.dql=new B.cC("administrativo",9,"Nomea\xe7\xe3o para cargo efetivo e em comiss\xe3o","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-9.mp3",A.ceu,"Nomea\xe7\xe3o efetiva vem de concurso; nomea\xe7\xe3o em comiss\xe3o \xe9 cargo de confian\xe7a, livre nomea\xe7\xe3o e exonera\xe7\xe3o.")
A.dm8=new E.ar("A nomea\xe7\xe3o para cargo efetivo depende de qu\xea?","De pr\xe9via habilita\xe7\xe3o em concurso p\xfablico de provas ou de provas e t\xedtulos.")
A.dku=new E.ar("Qual \xe9 a validade do concurso?","At\xe9 dois anos, prorrog\xe1vel uma \xfanica vez por igual per\xedodo.")
A.dhs=new E.ar("Pode abrir novo concurso com aprovados aguardando?","N\xe3o, enquanto houver aprovado em concurso anterior com validade n\xe3o expirada.")
A.dhN=new E.ar("Qual \xe9 a reserva de vagas para pessoas com defici\xeancia?","At\xe9 vinte por cento das vagas oferecidas no edital.")
A.c8r=x([A.dm8,A.dku,A.dhs,A.dhN],y.j)
A.dqx=new B.cC("administrativo",10,"Concurso p\xfablico, validade e reserva de vagas","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-10.mp3",A.c8r,"Cargo efetivo exige concurso, respeitando classifica\xe7\xe3o, validade de at\xe9 dois anos prorrog\xe1vel uma vez e reserva de vagas.")
A.dmY=new E.ar("Qual \xe9 a regra central do artigo primeiro?","O processo civil segue a Constitui\xe7\xe3o e o C\xf3digo.")
A.dmu=new E.ar("O que significa ordenar e disciplinar o processo?","As etapas e os atos do processo devem respeitar direitos fundamentais.")
A.dkv=new E.ar("Como o juiz deve interpretar uma regra com mais de uma leitura poss\xedvel?","Quando uma regra admite mais de uma leitura, vale a leitura compat\xedvel com a Constitui\xe7\xe3o.")
A.dlk=new E.ar("Qual exemplo mostra essa prote\xe7\xe3o na pr\xe1tica?","Uma cobran\xe7a n\xe3o pode atropelar o direito de defesa de quem \xe9 cobrado.")
A.cQJ=x([A.dmY,A.dmu,A.dkv,A.dlk],y.j)
A.dqq=new B.cC("processo-civil",1,"A Constitui\xe7\xe3o manda no processo civil","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-1.mp3",A.cQJ,"O artigo primeiro manda organizar, disciplinar e interpretar o processo civil conforme os valores e as normas fundamentais da Constitui\xe7\xe3o, sem abandonar as regras do pr\xf3prio C\xf3digo de Processo Civil.")
A.diR=new E.ar("Quem come\xe7a o processo civil?","Quem tem interesse provoca o Judici\xe1rio.")
A.diC=new E.ar("Quem faz o processo andar depois do in\xedcio?","Depois do in\xedcio, o juiz faz o processo caminhar.")
A.dlr=new E.ar("Existem exce\xe7\xf5es a essa regra?","A lei pode prever situa\xe7\xf5es diferentes.")
A.dgO=new E.ar("Como isso aparece em uma cobran\xe7a de aluguel?","A pessoa entra com a a\xe7\xe3o e o juiz determina os atos seguintes.")
A.cvg=x([A.diR,A.diC,A.dlr,A.dgO],y.j)
A.dpN=new B.cC("processo-civil",2,"Quem come\xe7a o processo e quem faz ele andar","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-2.mp3",A.cvg,"O processo civil come\xe7a por iniciativa da parte interessada e depois se desenvolve por impulso oficial, salvo as exce\xe7\xf5es previstas em lei.")
A.dkW=new E.ar("Amea\xe7a ou les\xe3o a direito pode ficar fora do Judici\xe1rio?","Amea\xe7a ou les\xe3o a direito pode ser levada ao juiz.")
A.di7=new E.ar("A arbitragem \xe9 permitida?","\xc9 permitida na forma da lei.")
A.dm5=new E.ar("O Estado deve promover solu\xe7\xe3o consensual?","O Estado deve promov\xea-la sempre que poss\xedvel.")
A.djN=new E.ar("Quem deve estimular concilia\xe7\xe3o e media\xe7\xe3o?","Ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico.")
A.cEm=x([A.dkW,A.di7,A.dm5,A.djN],y.j)
A.dqF=new B.cC("processo-civil",3,"Nenhum direito fica sem porta no Judici\xe1rio","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-3.mp3",A.cEm,"Amea\xe7a ou les\xe3o a direito n\xe3o pode ser exclu\xedda da aprecia\xe7\xe3o do Judici\xe1rio, e o artigo tamb\xe9m estimula arbitragem, concilia\xe7\xe3o, media\xe7\xe3o e outros meios consensuais.")
A.dh1=new E.ar("O que \xe9 prazo razo\xe1vel no processo?","O processo n\xe3o pode demorar sem justificativa.")
A.dhz=new E.ar("O que significa solu\xe7\xe3o integral do m\xe9rito?","O juiz deve enfrentar o m\xe9rito do conflito.")
A.dlU=new E.ar("O que \xe9 atividade satisfativa?","O resultado precisa produzir efeito pr\xe1tico.")
A.dkY=new E.ar("Qual exemplo mostra resultado de verdade?","Ganhar a cobran\xe7a e conseguir receber o valor.")
A.c6w=x([A.dh1,A.dhz,A.dlU,A.dkY],y.j)
A.dqj=new B.cC("processo-civil",4,"Decis\xe3o em prazo razo\xe1vel e resultado de verdade","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-4.mp3",A.c6w,"As partes t\xeam direito a obter, em prazo razo\xe1vel, a solu\xe7\xe3o integral do m\xe9rito, incluindo a atividade que torna o resultado efetivo na vida real.")
A.dh0=new E.ar("Quem deve agir com boa f\xe9 no processo?","Todos que participam do processo.")
A.dlJ=new E.ar("O que significa boa f\xe9 aqui?","Lealdade, honestidade e coer\xeancia.")
A.dhk=new E.ar("O que a boa f\xe9 pro\xedbe?","Mentira, manobra desleal e abuso de direito processual.")
A.dic=new E.ar("Qual exemplo fere a boa f\xe9?","N\xe3o esconder documento decisivo nem inventar fato.")
A.cHn=x([A.dh0,A.dlJ,A.dhk,A.dic],y.j)
A.dqp=new B.cC("processo-civil",5,"Boa f\xe9 para todo mundo no processo","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-5.mp3",A.cHn,"Toda pessoa que participa do processo, de qualquer forma, deve se comportar de acordo com a boa f\xe9, com lealdade, honestidade e respeito \xe0s regras.")
A.dmD=new E.ar("Quem tem dever de cooperar no processo?","Vale para todos os sujeitos do processo.")
A.dha=new E.ar("Qual \xe9 o objetivo da coopera\xe7\xe3o?","Decis\xe3o de m\xe9rito justa e efetiva.")
A.dm4=new E.ar("A coopera\xe7\xe3o ajuda no tempo do processo?","A coopera\xe7\xe3o tamb\xe9m ajuda no prazo razo\xe1vel.")
A.dmT=new E.ar("Como cooperar na pr\xe1tica?","Entregar documentos e esclarecer pontos confusos.")
A.cEX=x([A.dmD,A.dha,A.dm4,A.dmT],y.j)
A.dq0=new B.cC("processo-civil",6,"Coopera\xe7\xe3o para uma decis\xe3o justa e efetiva","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-6.mp3",A.cEX,"Todos os sujeitos do processo devem cooperar entre si para obter, em tempo razo\xe1vel, uma decis\xe3o de m\xe9rito justa e efetiva.")
A.dlY=new E.ar("O que \xe9 paridade de tratamento?","Tratamento equilibrado entre as partes.")
A.dhQ=new E.ar("Em quais pontos a paridade deve valer?","Direitos, defesa, \xf4nus, deveres e san\xe7\xf5es.")
A.dlt=new E.ar("O que \xe9 contradit\xf3rio efetivo?","Chance real de falar e influenciar a decis\xe3o.")
A.djt=new E.ar("Qual \xe9 o papel do juiz nessa garantia?","Zelar para que o equil\xedbrio aconte\xe7a.")
A.c5J=x([A.dlY,A.dhQ,A.dlt,A.djt],y.j)
A.dqh=new B.cC("processo-civil",7,"Tratamento igual para os dois lados","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-7.mp3",A.c5J,"As partes t\xeam paridade de tratamento em direitos, defesa, \xf4nus, deveres e san\xe7\xf5es, e o juiz deve zelar pelo contradit\xf3rio efetivo.")
A.dhZ=new E.ar("O que s\xe3o fins sociais na decis\xe3o judicial?","A decis\xe3o deve servir \xe0 sociedade.")
A.dj3=new E.ar("Por que o bem comum importa?","O interesse coletivo entra na aplica\xe7\xe3o da lei.")
A.dkE=new E.ar("Como a dignidade humana deve ser tratada?","Deve ser resguardada e promovida.")
A.dj8=new E.ar("Quais crit\xe9rios o juiz deve observar?","Proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.")
A.cgL=x([A.dhZ,A.dj3,A.dkE,A.dj8],y.j)
A.dq9=new B.cC("processo-civil",8,"O juiz decide olhando para a sociedade e para a dignidade","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-8.mp3",A.cgL,"Ao aplicar o ordenamento jur\xeddico, o juiz deve atender aos fins sociais e ao bem comum, proteger a dignidade humana e observar proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.")
A.dib=new E.ar("Qual \xe9 a regra geral sobre ouvir a parte?","Ouvir antes de decidir contra algu\xe9m.")
A.dm0=new E.ar("Qual \xe9 a exce\xe7\xe3o de urg\xeancia?","Tutela provis\xf3ria de urg\xeancia.")
A.di2=new E.ar("Quais hip\xf3teses de tutela da evid\xeancia s\xe3o exce\xe7\xe3o?","Hip\xf3teses dos incisos dois e tr\xeas do artigo trezentos e onze.")
A.dkZ=new E.ar("Qual \xe9 a outra exce\xe7\xe3o prevista?","Decis\xe3o prevista no artigo setecentos e um.")
A.c9e=x([A.dib,A.dm0,A.di2,A.dkZ],y.j)
A.dqw=new B.cC("processo-civil",9,"Ningu\xe9m perde sem ser ouvido antes","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-9.mp3",A.c9e,"Em regra, n\xe3o se profere decis\xe3o contra uma parte sem que ela seja previamente ouvida, com exce\xe7\xf5es legais para tutela de urg\xeancia, certas hip\xf3teses de tutela da evid\xeancia e a decis\xe3o do artigo setecentos e um.")
A.diX=new E.ar("O que o artigo d\xe9cimo pro\xedbe?","Decis\xe3o surpresa sobre o fundamento.")
A.dk9=new E.ar("A regra vale em quais graus de jurisdi\xe7\xe3o?","Primeira inst\xe2ncia e tribunais.")
A.dkx=new E.ar("Vale mesmo em mat\xe9ria de of\xedcio?","A parte deve poder se manifestar.")
A.dkf=new E.ar("Qual exemplo mostra a regra funcionando?","Juiz percebe prescri\xe7\xe3o e abre prazo para debate.")
A.cAG=x([A.diX,A.dk9,A.dkx,A.dkf],y.j)
A.dpE=new B.cC("processo-civil",10,"Nada de decis\xe3o surpresa sobre o fundamento","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-10.mp3",A.cAG,"O juiz n\xe3o pode decidir com base em fundamento sobre o qual as partes n\xe3o tiveram oportunidade de se manifestar, mesmo em mat\xe9ria que ele deva conhecer de of\xedcio.")
A.djq=new E.ar("Qual \xe9 a regra geral do artigo primeiro?","O C\xf3digo vale em todo o territ\xf3rio brasileiro.")
A.dlW=new E.ar("Quais tratados e regras s\xe3o ressalvados?","Tratados e regras de direito internacional.")
A.dj0=new E.ar("O que s\xe3o as prerrogativas constitucionais citadas?","Presidente, ministros e ministros do Supremo em situa\xe7\xf5es constitucionais.")
A.dhg=new E.ar("Quais processos especiais o texto menciona?","Processos da Justi\xe7a Militar e hip\xf3teses especiais do texto.")
A.cQu=x([A.djq,A.dlW,A.dj0,A.dhg],y.j)
A.dpB=new B.cC("processo-penal",1,"Onde vale o C\xf3digo de Processo Penal","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-1.mp3",A.cQu,"O processo penal \xe9 regido pelo C\xf3digo de Processo Penal em todo o territ\xf3rio brasileiro, com ressalvas para tratados, prerrogativas constitucionais, Justi\xe7a Militar e processos especiais indicados no texto.")
A.dhC=new E.ar("Quando a lei processual penal nova come\xe7a a valer?","A lei processual nova vale desde logo.")
A.dhi=new E.ar("Os atos feitos sob a lei anterior continuam v\xe1lidos?","Continuam v\xe1lidos se foram feitos sob a lei antiga.")
A.diA=new E.ar("Qual \xe9 a ideia central do artigo?","N\xe3o refazer o passado s\xf3 porque a regra mudou.")
A.dhx=new E.ar("Como isso aparece em uma audi\xeancia futura?","Nova regra de audi\xeancia vale para audi\xeancias futuras.")
A.c8D=x([A.dhC,A.dhi,A.diA,A.dhx],y.j)
A.dq1=new B.cC("processo-penal",2,"Lei processual nova vale desde logo","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-2.mp3",A.c8D,"A lei processual penal se aplica desde logo aos atos futuros, sem prejudicar a validade dos atos j\xe1 realizados sob a lei anterior.")
A.dgG=new E.ar("O que \xe9 interpreta\xe7\xe3o extensiva?","Ampliar o alcance da regra dentro do seu sentido.")
A.djk=new E.ar("O que \xe9 aplica\xe7\xe3o anal\xf3gica?","Aplicar solu\xe7\xe3o de caso parecido a situa\xe7\xe3o sem regra pr\xf3pria.")
A.djs=new E.ar("Para que servem os princ\xedpios gerais de direito?","Ajudam a completar o sistema jur\xeddico.")
A.dhA=new E.ar("Qual \xe9 o limite dessas ferramentas?","N\xe3o criar crime nem pena por analogia prejudicial.")
A.cmC=x([A.dgG,A.djk,A.djs,A.dhA],y.j)
A.dqT=new B.cC("processo-penal",3,"Quando a lei processual n\xe3o traz a resposta pronta","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-3.mp3",A.cmC,"A lei processual penal admite interpreta\xe7\xe3o extensiva, aplica\xe7\xe3o anal\xf3gica e suplemento dos princ\xedpios gerais de direito para preencher lacunas e resolver d\xfavidas.")
A.dlj=new E.ar("Quem exerce a pol\xedcia judici\xe1ria?","Autoridades policiais em suas circunscri\xe7\xf5es.")
A.dk1=new E.ar("Qual \xe9 a finalidade da pol\xedcia judici\xe1ria?","Apurar infra\xe7\xf5es penais e autoria.")
A.dlz=new E.ar("O que \xe9 circunscri\xe7\xe3o?","\xc1rea territorial de atua\xe7\xe3o da autoridade.")
A.dkn=new E.ar("Autoridades administrativas podem ter fun\xe7\xe3o semelhante?","Autoridades administrativas podem ter fun\xe7\xe3o semelhante por lei.")
A.cIR=x([A.dlj,A.dk1,A.dlz,A.dkn],y.j)
A.dpF=new B.cC("processo-penal",4,"Pol\xedcia judici\xe1ria apura o fato e a autoria","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-4.mp3",A.cIR,"A pol\xedcia judici\xe1ria \xe9 exercida pelas autoridades policiais em suas circunscri\xe7\xf5es e tem por fim apurar infra\xe7\xf5es penais e sua autoria, sem excluir autoridades administrativas com a mesma fun\xe7\xe3o por lei.")
A.diP=new E.ar("Quando o inqu\xe9rito come\xe7a de of\xedcio?","A pr\xf3pria autoridade policial inicia nos crimes de a\xe7\xe3o p\xfablica.")
A.dhm=new E.ar("Quem pode requisitar ou requerer o inqu\xe9rito?","Juiz, Minist\xe9rio P\xfablico, ofendido ou representante.")
A.diy=new E.ar("Sem representa\xe7\xe3o, o inqu\xe9rito pode come\xe7ar?","Sem ela, certos inqu\xe9ritos n\xe3o come\xe7am.")
A.dho=new E.ar("Como fica o crime de a\xe7\xe3o privada?","S\xf3 a requerimento de quem pode intent\xe1-la.")
A.cgK=x([A.diP,A.dhm,A.diy,A.dho],y.j)
A.dq_=new B.cC("processo-penal",5,"Como o inqu\xe9rito policial come\xe7a","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-5.mp3",A.cgK,"Nos crimes de a\xe7\xe3o p\xfablica, o inqu\xe9rito pode come\xe7ar de of\xedcio, por requisi\xe7\xe3o judicial ou do Minist\xe9rio P\xfablico, ou a requerimento do ofendido ou de seu representante, com regras especiais para representa\xe7\xe3o e a\xe7\xe3o privada.")
A.dmX=new E.ar("O que fazer com o local do fato?","Preservar estado e conserva\xe7\xe3o at\xe9 os peritos.")
A.diL=new E.ar("Como tratar objetos e provas?","Apreender objetos e colher elementos de esclarecimento.")
A.dji=new E.ar("Quem deve ser ouvido no in\xedcio?","Ouvir ofendido e indiciado com as garantias aplic\xe1veis.")
A.dmn=new E.ar("O que mais deve ser apurado sobre o indiciado e seus filhos?","Antecedentes, vida pregressa e informa\xe7\xf5es sobre filhos da pessoa presa.")
A.cta=x([A.dmX,A.diL,A.dji,A.dmn],y.j)
A.dqb=new B.cC("processo-penal",6,"Primeiros cuidados da pol\xedcia ao saber do crime","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-6.mp3",A.cta,"Ao saber da infra\xe7\xe3o penal, a autoridade policial deve preservar o local, apreender objetos ligados ao fato ap\xf3s libera\xe7\xe3o pericial, colher provas, ouvir envolvidos e adotar as demais provid\xeancias listadas no artigo.")
A.dhR=new E.ar("Para que serve a reprodu\xe7\xe3o simulada?","Testar se o fato poderia ocorrer daquele modo.")
A.dhe=new E.ar("Quem pode realiz\xe1-la?","A autoridade policial.")
A.dmQ=new E.ar("Qual \xe9 o limite expresso no artigo?","N\xe3o contrariar moralidade nem ordem p\xfablica.")
A.dhf=new E.ar("Qual exemplo mostra sua utilidade?","Simular trajeto, tempo e campo de vis\xe3o.")
A.cEP=x([A.dhR,A.dhe,A.dmQ,A.dhf],y.j)
A.dpn=new B.cC("processo-penal",7,"Reprodu\xe7\xe3o simulada dos fatos","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-7.mp3",A.cEP,"Para verificar se a infra\xe7\xe3o poderia ter sido praticada de determinado modo, a autoridade policial pode fazer a reprodu\xe7\xe3o simulada dos fatos, desde que n\xe3o contrarie a moralidade ou a ordem p\xfablica.")
A.dmk=new E.ar("Qual \xe9 a situa\xe7\xe3o tratada no artigo oitavo?","Pris\xe3o em flagrante.")
A.dmF=new E.ar("O que o artigo manda observar?","Observar o cap\xedtulo espec\xedfico do C\xf3digo.")
A.dkJ=new E.ar("Para que servem essas regras pr\xf3prias?","Aplicar hip\xf3teses, formalidades e garantias pr\xf3prias.")
A.dkg=new E.ar("Como isso aparece em uma deten\xe7\xe3o ap\xf3s furto?","Pessoa detida logo ap\xf3s o fato \xe9 levada \xe0 autoridade policial.")
A.c15=x([A.dmk,A.dmF,A.dkJ,A.dkg],y.j)
A.dqr=new B.cC("processo-penal",8,"Pris\xe3o em flagrante segue regras pr\xf3prias","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-8.mp3",A.c15,"Havendo pris\xe3o em flagrante, deve ser observado o cap\xedtulo do C\xf3digo que trata especificamente dessa pris\xe3o, com suas hip\xf3teses, formalidades e garantias.")
A.dkN=new E.ar("Como as pe\xe7as do inqu\xe9rito devem ficar?","As pe\xe7as do inqu\xe9rito ficam reunidas.")
A.dlQ=new E.ar("Por que reduzir os atos a escrito?","Registro formal dos atos.")
A.dhp=new E.ar("Para que serve a rubrica da autoridade?","A autoridade rubrica as pe\xe7as datilografadas.")
A.dkt=new E.ar("Qual \xe9 a finalidade dessa organiza\xe7\xe3o?","Organiza\xe7\xe3o, controle e confiabilidade.")
A.cQr=x([A.dkN,A.dlQ,A.dhp,A.dkt],y.j)
A.dqS=new B.cC("processo-penal",9,"Inqu\xe9rito organizado em um s\xf3 processado","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-9.mp3",A.cQr,"Todas as pe\xe7as do inqu\xe9rito policial devem ficar reunidas em um s\xf3 processado, reduzidas a escrito ou datilografadas e, nesse caso, rubricadas pela autoridade.")
A.dh7=new E.ar("Qual \xe9 o prazo do inqu\xe9rito com indiciado preso?","Prazo de dez dias.")
A.djd=new E.ar("Qual \xe9 o prazo com indiciado solto?","Prazo de trinta dias, com ou sem fian\xe7a.")
A.dhP=new E.ar("O que acontece no relat\xf3rio final?","A autoridade relata o apurado e envia ao juiz.")
A.dhc=new E.ar("E se o fato for dif\xedcil e o indiciado estiver solto?","Com indiciado solto, pode pedir devolu\xe7\xe3o para novas dilig\xeancias.")
A.cF8=x([A.dh7,A.djd,A.dhP,A.dhc],y.j)
A.dq7=new B.cC("processo-penal",10,"Prazos para terminar o inqu\xe9rito","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-10.mp3",A.cF8,"O inqu\xe9rito deve terminar em dez dias se o indiciado estiver preso em flagrante ou preventivamente, e em trinta dias se estiver solto, com relat\xf3rio final e possibilidade de novas dilig\xeancias quando o fato for dif\xedcil e o indiciado estiver solto.")
A.dh9=new E.ar("Para que serve a CLT?","Re\xfane as regras das rela\xe7\xf5es individuais e coletivas de trabalho.")
A.dml=new E.ar("Rela\xe7\xf5es individuais s\xe3o o qu\xea?","As rela\xe7\xf5es entre um empregado e o seu empregador.")
A.dj2=new E.ar("Rela\xe7\xf5es coletivas envolvem quem?","Grupos, como sindicatos e categorias de trabalhadores.")
A.dhq=new E.ar("Onde procurar a regra do trabalho?","Primeiro na CLT, o conjunto central dessas normas.")
A.cKA=x([A.dh9,A.dml,A.dj2,A.dhq],y.j)
A.dqN=new B.cC("trabalho",1,"O que \xe9 a CLT","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-1.mp3",A.cKA,"A CLT concentra as regras do trabalho no Brasil, para o empregado sozinho e para os trabalhadores em grupo.")
A.dld=new E.ar("Quem \xe9 empregador?","A empresa que assume os riscos, admite, assalaria e dirige o trabalho pessoal.")
A.dkq=new E.ar("Quem arca com o preju\xedzo do neg\xf3cio?","A empresa, nunca o empregado.")
A.dj7=new E.ar("Quem se equipara a empregador?","Profissionais liberais e entidades sem fins lucrativos que contratam empregados.")
A.dgJ=new E.ar("Mesmos s\xf3cios formam grupo de empresas?","N\xe3o sozinho. \xc9 preciso interesse integrado, comunh\xe3o de interesses e atua\xe7\xe3o conjunta.")
A.cJy=x([A.dld,A.dkq,A.dj7,A.dgJ],y.j)
A.dpP=new B.cC("trabalho",2,"Quem \xe9 o empregador","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-2.mp3",A.cJy,"Empregador \xe9 quem assume o risco, contrata, paga e comanda o trabalho.")
A.dhB=new E.ar("Quem \xe9 empregado?","Pessoa f\xedsica que presta servi\xe7o n\xe3o eventual, sob depend\xeancia e mediante sal\xe1rio.")
A.dgH=new E.ar("Empresa pode ser empregada?","N\xe3o. Empregado \xe9 sempre pessoa f\xedsica.")
A.dkF=new E.ar("O que \xe9 servi\xe7o n\xe3o eventual?","Trabalho cont\xednuo e regular, n\xe3o um bico isolado.")
A.djZ=new E.ar("Trabalho manual vale menos?","N\xe3o. N\xe3o h\xe1 distin\xe7\xe3o entre trabalho intelectual, t\xe9cnico ou manual.")
A.cgO=x([A.dhB,A.dgH,A.dkF,A.djZ],y.j)
A.dq3=new B.cC("trabalho",3,"Quem \xe9 o empregado","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-3.mp3",A.cgO,"Empregado \xe9 pessoa f\xedsica, com trabalho cont\xednuo, subordina\xe7\xe3o e sal\xe1rio.")
A.dhr=new E.ar("O que conta como servi\xe7o efetivo?","O per\xedodo \xe0 disposi\xe7\xe3o do empregador, executando ou aguardando ordens.")
A.diG=new E.ar("Esperar ordem conta?","Sim, porque o empregado n\xe3o est\xe1 livre nesse tempo.")
A.dla=new E.ar("Existe exce\xe7\xe3o?","Sim, quando regra especial disser expressamente o contr\xe1rio.")
A.dmm=new E.ar("A empresa pode decidir sozinha?","N\xe3o. \xc9 preciso disposi\xe7\xe3o expressa na lei.")
A.cjJ=x([A.dhr,A.diG,A.dla,A.dmm],y.j)
A.dq5=new B.cC("trabalho",4,"Tempo de servi\xe7o efetivo","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-4.mp3",A.cjJ,"Tempo \xe0 disposi\xe7\xe3o do empregador \xe9 tempo de servi\xe7o, mesmo aguardando ordens.")
A.dlC=new E.ar("Trabalho de igual valor pede o qu\xea?","Sal\xe1rio igual, sem distin\xe7\xe3o de sexo.")
A.dkT=new E.ar("O que define o sal\xe1rio?","O valor do trabalho, e n\xe3o quem o realiza.")
A.dlx=new E.ar("Igual valor \xe9 s\xf3 cargo id\xeantico?","N\xe3o. Olha-se a realidade do trabalho, a responsabilidade e a entrega.")
A.djl=new E.ar("Diferen\xe7a sem justificativa vale?","N\xe3o. Deve ser corrigida, com cobran\xe7a dos atrasados.")
A.cNq=x([A.dlC,A.dkT,A.dlx,A.djl],y.j)
A.dpR=new B.cC("trabalho",5,"Sal\xe1rio igual para trabalho igual","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-5.mp3",A.cNq,"Sal\xe1rio se mede pelo valor do trabalho, nunca pelo sexo de quem trabalha.")
A.dmh=new E.ar("Trabalhar em casa muda os direitos?","N\xe3o, havendo rela\xe7\xe3o de emprego os direitos s\xe3o os mesmos.")
A.dj4=new E.ar("O que define o emprego?","Trabalho cont\xednuo, subordina\xe7\xe3o e sal\xe1rio, e n\xe3o o endere\xe7o.")
A.di4=new E.ar("Ordem por aplicativo conta?","Sim. Meios telem\xe1ticos equivalem ao comando pessoal e direto.")
A.dkw=new E.ar("Controle por sistema \xe9 subordina\xe7\xe3o?","Sim, do mesmo jeito que o chefe presente na sala.")
A.c_4=x([A.dmh,A.dj4,A.di4,A.dkw],y.j)
A.dpY=new B.cC("trabalho",6,"Trabalho em casa","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-6.mp3",A.c_4,"O lugar do trabalho n\xe3o muda o direito. Em casa ou na empresa, o v\xednculo \xe9 o mesmo.")
A.dmK=new E.ar("A CLT vale para todos?","N\xe3o. Dom\xe9sticos, rurais e funcion\xe1rios p\xfablicos ficam fora, em regra.")
A.di9=new E.ar("Quem \xe9 empregado dom\xe9stico?","Quem presta servi\xe7o n\xe3o econ\xf4mico a pessoa ou fam\xedlia, na resid\xeancia.")
A.dlA=new E.ar("Quem \xe9 trabalhador rural?","Quem exerce fun\xe7\xe3o ligada \xe0 agricultura e \xe0 pecu\xe1ria, sem car\xe1ter industrial ou comercial.")
A.djD=new E.ar("Esses grupos est\xe3o desprotegidos?","N\xe3o. Seguem leis e regimes pr\xf3prios.")
A.ct9=x([A.dmK,A.di9,A.dlA,A.djD],y.j)
A.dqd=new B.cC("trabalho",7,"Quem fica fora da CLT","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-7.mp3",A.ct9,"Dom\xe9sticos, rurais e servidores p\xfablicos t\xeam regimes pr\xf3prios, fora da CLT.")
A.dkD=new E.ar("Sem regra para o caso, decide como?","Por jurisprud\xeancia, analogia, equidade, princ\xedpios, usos e costumes e direito comparado.")
A.dj5=new E.ar("O que \xe9 jurisprud\xeancia?","O conjunto de decis\xf5es dos tribunais em casos parecidos.")
A.dmt=new E.ar("O que \xe9 analogia?","Aplicar ao caso novo a solu\xe7\xe3o de caso semelhante j\xe1 regulado.")
A.dk4=new E.ar("Qual \xe9 o limite da decis\xe3o?","Nenhum interesse particular ou de classe prevalece sobre o interesse p\xfablico.")
A.crE=x([A.dkD,A.dj5,A.dmt,A.dk4],y.j)
A.dqO=new B.cC("trabalho",8,"Quando falta regra na lei","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-8.mp3",A.crE,"Faltando lei, o juiz usa decis\xf5es anteriores, semelhan\xe7as, equidade e princ\xedpios, protegendo o interesse p\xfablico.")
A.dls=new E.ar("Acordo para fugir da CLT vale?","N\xe3o. \xc9 nulo de pleno direito.")
A.din=new E.ar("Quais atos s\xe3o nulos?","Os praticados para desvirtuar, impedir ou fraudar a CLT.")
A.dlN=new E.ar("Nulo de pleno direito significa o qu\xea?","N\xe3o vale, como se nunca tivesse existido, de forma autom\xe1tica.")
A.djV=new E.ar("O que vence, papel ou realidade?","A realidade dos fatos da rela\xe7\xe3o de trabalho.")
A.cw5=x([A.dls,A.din,A.dlN,A.djV],y.j)
A.dqX=new B.cC("trabalho",9,"Fraude \xe0 CLT \xe9 nula","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-9.mp3",A.cw5,"Truque para fugir da CLT n\xe3o vale. A realidade do trabalho fala mais alto que o papel.")
A.dhV=new E.ar("Empresa mudou de dono, e os direitos?","Continuam. Altera\xe7\xe3o na estrutura jur\xeddica n\xe3o afeta direitos adquiridos.")
A.dgZ=new E.ar("O que \xe9 estrutura jur\xeddica?","A forma legal da empresa, s\xf3cios, tipo de sociedade e nome registrado.")
A.dj6=new E.ar("O tempo de servi\xe7o zera?","N\xe3o. O contrato continua e o tempo segue contando.")
A.dkS=new E.ar("Quem assume as obriga\xe7\xf5es?","O novo respons\xe1vel pela empresa.")
A.cD7=x([A.dhV,A.dgZ,A.dj6,A.dkS],y.j)
A.dpr=new B.cC("trabalho",10,"Mudan\xe7a na empresa","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-10.mp3",A.cD7,"A empresa pode mudar de dono e de forma. Os direitos j\xe1 adquiridos n\xe3o mudam junto.")
A.di5=new E.ar("Para que serve o CTN?","Regula o sistema tribut\xe1rio e traz as normas gerais do direito tribut\xe1rio.")
A.dkP=new E.ar("Vale para quais entes?","Uni\xe3o, estados, Distrito Federal e munic\xedpios.")
A.dke=new E.ar("O CTN cria cada imposto?","N\xe3o. Ele traz as regras gerais de funcionamento do sistema.")
A.dhE=new E.ar("Qual \xe9 o fundamento dele?","A Constitui\xe7\xe3o Federal.")
A.clQ=x([A.di5,A.dkP,A.dke,A.dhE],y.j)
A.dqk=new B.cC("tributario",1,"Para que serve o CTN","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-1.mp3",A.clQ,"O CTN \xe9 a lei geral que organiza o sistema tribut\xe1rio brasileiro para todos os entes.")
A.dl9=new E.ar("O que rege o sistema tribut\xe1rio?","Constitui\xe7\xe3o, leis complementares, resolu\xe7\xf5es do Senado e leis de cada ente.")
A.dkU=new E.ar("Quem desenha o mapa dos tributos?","A Constitui\xe7\xe3o, definindo a compet\xeancia de cada ente.")
A.dmv=new E.ar("Cada ente legisla onde?","S\xf3 dentro dos limites da sua compet\xeancia.")
A.djp=new E.ar("Munic\xedpio pode criar imposto estadual?","N\xe3o. Seria invas\xe3o de compet\xeancia e cobran\xe7a inv\xe1lida.")
A.cEa=x([A.dl9,A.dkU,A.dmv,A.djp],y.j)
A.dqK=new B.cC("tributario",2,"As regras do sistema tribut\xe1rio","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-2.mp3",A.cEa,"O sistema tribut\xe1rio \xe9 uma pir\xe2mide de regras, com a Constitui\xe7\xe3o no topo.")
A.djm=new E.ar("O que \xe9 tributo?","Presta\xe7\xe3o pecuni\xe1ria compuls\xf3ria, criada por lei, que n\xe3o \xe9 san\xe7\xe3o de ato il\xedcito.")
A.dii=new E.ar("Compuls\xf3ria significa o qu\xea?","Obrigat\xf3ria. N\xe3o \xe9 escolha nem doa\xe7\xe3o.")
A.dkR=new E.ar("Multa \xe9 tributo?","N\xe3o. Multa \xe9 puni\xe7\xe3o por infra\xe7\xe3o.")
A.djS=new E.ar("Como o tributo \xe9 cobrado?","Por atividade administrativa plenamente vinculada \xe0 lei.")
A.c9K=x([A.djm,A.dii,A.dkR,A.djS],y.j)
A.dpM=new B.cC("tributario",3,"O que \xe9 tributo","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-3.mp3",A.c9K,"Tributo \xe9 pagamento obrigat\xf3rio em dinheiro, criado por lei, sem ser castigo.")
A.djX=new E.ar("O que define a natureza do tributo?","O fato gerador da respectiva obriga\xe7\xe3o.")
A.diq=new E.ar("O nome dado pela lei importa?","N\xe3o. Denomina\xe7\xe3o e caracter\xedsticas formais s\xe3o irrelevantes.")
A.dlo=new E.ar("O destino do dinheiro importa?","N\xe3o. A destina\xe7\xe3o da arrecada\xe7\xe3o tamb\xe9m \xe9 irrelevante.")
A.djC=new E.ar("O que \xe9 fato gerador?","O acontecimento que faz nascer a obriga\xe7\xe3o de pagar.")
A.cFk=x([A.djX,A.diq,A.dlo,A.djC],y.j)
A.dqg=new B.cC("tributario",4,"Natureza do tributo e fato gerador","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-4.mp3",A.cFk,"Em tributo, o nome n\xe3o manda. Quem revela a natureza da cobran\xe7a \xe9 o fato gerador.")
A.dkQ=new E.ar("Quais s\xe3o as esp\xe9cies de tributo?","Impostos, taxas e contribui\xe7\xf5es de melhoria.")
A.dl2=new E.ar("Imposto exige servi\xe7o em troca?","N\xe3o. Ele financia a m\xe1quina p\xfablica como um todo.")
A.dkd=new E.ar("Taxa \xe9 cobrada por qu\xea?","Por servi\xe7o p\xfablico espec\xedfico ou pelo exerc\xedcio do poder de pol\xedcia.")
A.dkk=new E.ar("Contribui\xe7\xe3o de melhoria cobra de quem?","De quem teve o im\xf3vel valorizado por obra p\xfablica.")
A.cuC=x([A.dkQ,A.dl2,A.dkd,A.dkk],y.j)
A.dqs=new B.cC("tributario",5,"Impostos, taxas e contribui\xe7\xf5es de melhoria","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-5.mp3",A.cuC,"Imposto financia tudo, taxa paga servi\xe7o ou fiscaliza\xe7\xe3o e contribui\xe7\xe3o de melhoria cobra do valorizado pela obra.")
A.dgE=new E.ar("Compet\xeancia tribut\xe1ria inclui o qu\xea?","A compet\xeancia legislativa plena sobre o tributo atribu\xeddo.")
A.dmr=new E.ar("Plena significa ilimitada?","N\xe3o. Valem os limites da Constitui\xe7\xe3o e das normas gerais.")
A.dj9=new E.ar("O ente precisa de autoriza\xe7\xe3o de outro?","N\xe3o. Dentro do seu campo, legisla por inteiro.")
A.dlD=new E.ar("Quais leis limitam estados e munic\xedpios?","Constitui\xe7\xf5es estaduais, leis org\xe2nicas e o pr\xf3prio CTN.")
A.cHI=x([A.dgE,A.dmr,A.dj9,A.dlD],y.j)
A.dq8=new B.cC("tributario",6,"Compet\xeancia tribut\xe1ria plena","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-6.mp3",A.cHI,"Quem tem compet\xeancia legisla por completo sobre o seu tributo, dentro da moldura constitucional.")
A.dlX=new E.ar("Pode delegar o poder de criar tributo?","N\xe3o. A compet\xeancia tribut\xe1ria \xe9 indeleg\xe1vel.")
A.dj1=new E.ar("O que pode ser atribu\xeddo a outro ente?","Arrecadar, fiscalizar e executar atos em mat\xe9ria tribut\xe1ria.")
A.dij=new E.ar("A atribui\xe7\xe3o pode ser revogada?","Sim, a qualquer tempo, por ato unilateral de quem a conferiu.")
A.djv=new E.ar("Banco que recebe guia \xe9 delega\xe7\xe3o?","N\xe3o. \xc9 s\xf3 tarefa operacional de arrecada\xe7\xe3o.")
A.cch=x([A.dlX,A.dj1,A.dij,A.djv],y.j)
A.dpo=new B.cC("tributario",7,"Compet\xeancia n\xe3o se delega","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-7.mp3",A.cch,"O poder de criar tributo n\xe3o se delega. S\xf3 o trabalho de arrecadar e fiscalizar muda de m\xe3os.")
A.dhw=new E.ar("Ente n\xe3o criou o tributo, outro pode?","N\xe3o. O n\xe3o exerc\xedcio n\xe3o transfere a compet\xeancia.")
A.dlm=new E.ar("A compet\xeancia se perde com o tempo?","N\xe3o. Continua com o ente que a Constitui\xe7\xe3o escolheu.")
A.dkG=new E.ar("Por que essa regra existe?","Para manter o equil\xedbrio da federa\xe7\xe3o e a seguran\xe7a do contribuinte.")
A.dki=new E.ar("O ente pode criar depois?","Sim, pode exercer a compet\xeancia quando resolver.")
A.csa=x([A.dhw,A.dlm,A.dkG,A.dki],y.j)
A.dps=new B.cC("tributario",8,"N\xe3o usar a compet\xeancia","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-8.mp3",A.csa,"Compet\xeancia tribut\xe1ria n\xe3o se perde por falta de uso e n\xe3o passa para outro ente.")
A.dmq=new E.ar("Pode criar tributo sem lei?","N\xe3o. \xc9 vedado instituir ou majorar tributo sem lei.")
A.djO=new E.ar("Pode cobrar sobre fato passado?","N\xe3o. Fato anterior \xe0 lei n\xe3o pode ser tributado por ela.")
A.dlR=new E.ar("Um ente cobra imposto do outro?","N\xe3o. Vale a imunidade rec\xedproca entre os entes.")
A.djj=new E.ar("Livro e templo pagam imposto?","N\xe3o. H\xe1 imunidade para templos, livros, jornais, peri\xf3dicos e papel de impress\xe3o.")
A.cKV=x([A.dmq,A.djO,A.dlR,A.djj],y.j)
A.dqo=new B.cC("tributario",9,"Limites ao poder de tributar","2 min 20 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-9.mp3",A.cKV,"O artigo nove re\xfane as cercas do poder de tributar e protege contribuinte, entes, religi\xe3o, educa\xe7\xe3o e cultura.")
A.dl6=new E.ar("Pode tributar para barrar o tr\xe1fego?","N\xe3o. \xc9 vedado limitar o tr\xe1fego de pessoas ou bens por tributos.")
A.dkM=new E.ar("Vale entre estados e munic\xedpios?","Sim, para tributos interestaduais e intermunicipais.")
A.dhh=new E.ar("Qual \xe9 a exce\xe7\xe3o?","O ped\xe1gio pelo uso de vias conservadas pelo poder p\xfablico.")
A.dmU=new E.ar("Por que o ped\xe1gio \xe9 permitido?","Porque paga a conserva\xe7\xe3o da via, e n\xe3o \xe9 barreira de circula\xe7\xe3o.")
A.clk=x([A.dl6,A.dkM,A.dhh,A.dmU],y.j)
A.dqD=new B.cC("tributario",10,"Tributo n\xe3o pode barrar a circula\xe7\xe3o","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-10.mp3",A.clk,"Tributo n\xe3o vira barreira entre estados e munic\xedpios. S\xf3 o ped\xe1gio pela via conservada fica fora da proibi\xe7\xe3o.")
A.djF=new E.ar("O que o artigo primeiro estabelece?","Normas de prote\xe7\xe3o e defesa do consumidor.")
A.dis=new E.ar("Essas normas s\xe3o de que natureza?","De ordem p\xfablica e de interesse social.")
A.dgV=new E.ar("Um contrato pode afastar essa prote\xe7\xe3o?","N\xe3o, a cl\xe1usula que retira direito do c\xf3digo pode ser inv\xe1lida.")
A.djE=new E.ar("Por que o interesse \xe9 social?","Porque o problema repetido de muitos consumidores vira problema coletivo.")
A.c2c=x([A.djF,A.dis,A.dgV,A.djE],y.j)
A.dqI=new B.cC("consumidor",1,"Prote\xe7\xe3o do consumidor \xe9 assunto de todos","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-1.mp3",A.c2c,"O C\xf3digo de Defesa do Consumidor protege quem compra por regra de ordem p\xfablica e de interesse social, que contrato nenhum pode afastar.")
A.dl4=new E.ar("Quem \xe9 consumidor?","Quem adquire ou utiliza produto ou servi\xe7o como destinat\xe1rio final.")
A.dhO=new E.ar("Empresa pode ser consumidora?","Sim, pessoa jur\xeddica tamb\xe9m pode ser consumidora.")
A.dmA=new E.ar("Quem usa sem ter comprado \xe9 consumidor?","Sim, a lei fala em adquire ou utiliza.")
A.dhJ=new E.ar("A coletividade \xe9 protegida?","Sim, o par\xe1grafo \xfanico equipara a coletividade a consumidor.")
A.cq0=x([A.dl4,A.dhO,A.dmA,A.dhJ],y.j)
A.dqz=new B.cC("consumidor",2,"Quem \xe9 consumidor","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-2.mp3",A.cq0,"Consumidor \xe9 pessoa f\xedsica, jur\xeddica ou coletividade que adquire ou utiliza produto ou servi\xe7o como destinat\xe1rio final.")
A.dhU=new E.ar("Quem \xe9 fornecedor?","Quem produz, distribui, comercializa produto ou presta servi\xe7o.")
A.di8=new E.ar("\xd3rg\xe3o p\xfablico pode ser fornecedor?","Sim, pessoa jur\xeddica p\xfablica tamb\xe9m entra na defini\xe7\xe3o.")
A.dgY=new E.ar("O que \xe9 produto?","Qualquer bem m\xf3vel ou im\xf3vel, material ou imaterial.")
A.dgU=new E.ar("Banco e seguro s\xe3o servi\xe7o?","Sim, inclusive atividades banc\xe1rias, financeiras, de cr\xe9dito e securit\xe1rias.")
A.cfj=x([A.dhU,A.di8,A.dgY,A.dgU],y.j)
A.dq2=new B.cC("consumidor",3,"Quem \xe9 fornecedor, produto e servi\xe7o","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-3.mp3",A.cfj,"Fornecedor \xe9 toda a cadeia que produz, importa, distribui, vende ou presta servi\xe7o, e produto e servi\xe7o t\xeam defini\xe7\xe3o ampla.")
A.dlG=new E.ar("Qual \xe9 o objetivo da pol\xedtica nacional?","Atender necessidades do consumidor com dignidade, sa\xfade, seguran\xe7a e harmonia.")
A.dkV=new E.ar("Qual \xe9 o primeiro princ\xedpio?","Reconhecer a vulnerabilidade do consumidor no mercado.")
A.dlq=new E.ar("A lei quer guerra com as empresas?","N\xe3o, quer harmoniza\xe7\xe3o de interesses com prote\xe7\xe3o do lado mais fraco.")
A.dms=new E.ar("Educa\xe7\xe3o do consumidor entra onde?","\xc9 princ\xedpio expresso, junto com informa\xe7\xe3o sobre direitos e deveres.")
A.c3g=x([A.dlG,A.dkV,A.dlq,A.dms],y.j)
A.dqR=new B.cC("consumidor",4,"A pol\xedtica nacional das rela\xe7\xf5es de consumo","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-4.mp3",A.c3g,"A pol\xedtica nacional protege o consumidor vulner\xe1vel com educa\xe7\xe3o, fiscaliza\xe7\xe3o e harmonia entre quem compra e quem vende.")
A.djK=new E.ar("Quem ajuda o consumidor carente?","A assist\xeancia jur\xeddica integral e gratuita.")
A.dlI=new E.ar("Quem cuida dos casos coletivos?","As promotorias de justi\xe7a de defesa do consumidor.")
A.dl3=new E.ar("Onde resolver conflito de menor valor?","Nos juizados especiais de pequenas causas.")
A.dil=new E.ar("Associa\xe7\xf5es t\xeam papel na lei?","Sim, o poder p\xfablico deve estimular sua cria\xe7\xe3o e desenvolvimento.")
A.cmO=x([A.djK,A.dlI,A.dl3,A.dil],y.j)
A.dqB=new B.cC("consumidor",5,"Os instrumentos de defesa do consumidor","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-5.mp3",A.cmO,"Assist\xeancia gratuita, promotorias, delegacias especializadas, juizados e associa\xe7\xf5es executam a defesa do consumidor.")
A.diI=new E.ar("Qual \xe9 o primeiro direito b\xe1sico?","Prote\xe7\xe3o da vida, da sa\xfade e da seguran\xe7a.")
A.dm1=new E.ar("Informa\xe7\xe3o clara \xe9 direito b\xe1sico?","Sim, com quantidade, caracter\xedsticas, qualidade, pre\xe7o e riscos.")
A.dhl=new E.ar("Quando inverte o \xf4nus da prova?","Quando a alega\xe7\xe3o \xe9 veross\xedmil ou o consumidor \xe9 hipossuficiente.")
A.dl5=new E.ar("Dano moral entra na lista?","Sim, preven\xe7\xe3o e repara\xe7\xe3o de danos patrimoniais e morais.")
A.cwP=x([A.diI,A.dm1,A.dhl,A.dl5],y.j)
A.dqf=new B.cC("consumidor",6,"Os direitos b\xe1sicos do consumidor","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-6.mp3",A.cwP,"O artigo sexto lista direitos b\xe1sicos como seguran\xe7a, informa\xe7\xe3o clara, prote\xe7\xe3o contra abusos e repara\xe7\xe3o de danos.")
A.dhF=new E.ar("O c\xf3digo exclui outros direitos?","N\xe3o, ele \xe9 piso de prote\xe7\xe3o, n\xe3o teto.")
A.dmO=new E.ar("Que outras fontes valem?","Tratados, outras leis, regulamentos, princ\xedpios, analogia, costumes e equidade.")
A.dig=new E.ar("O que \xe9 responder solidariamente?","Cada respons\xe1vel pode ser cobrado pela repara\xe7\xe3o inteira.")
A.dgW=new E.ar("Quem se acerta depois?","As empresas respons\xe1veis se acertam entre si.")
A.c4g=x([A.dhF,A.dmO,A.dig,A.dgW],y.j)
A.dpW=new B.cC("consumidor",7,"Outros direitos al\xe9m do c\xf3digo","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-7.mp3",A.c4g,"Direitos de outras leis, tratados e princ\xedpios somam ao c\xf3digo, e v\xe1rios autores da ofensa respondem solidariamente.")
A.dhW=new E.ar("Produto pode oferecer risco?","S\xf3 o risco normal e previs\xedvel pela natureza e frui\xe7\xe3o.")
A.dmg=new E.ar("Mesmo com risco normal, o que \xe9 obrigat\xf3rio?","Dar informa\xe7\xf5es necess\xe1rias e adequadas ao consumidor.")
A.dl_=new E.ar("Produto industrial informa como?","Por impressos apropriados que acompanham o produto.")
A.dkm=new E.ar("O que a lei pro\xedbe de verdade?","O risco escondido, sem aviso ao consumidor.")
A.cD9=x([A.dhW,A.dmg,A.dl_,A.dkm],y.j)
A.dqe=new B.cC("consumidor",8,"Produtos e servi\xe7os n\xe3o podem oferecer risco escondido","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-8.mp3",A.cD9,"Produtos e servi\xe7os n\xe3o podem trazer risco escondido, e risco normal exige informa\xe7\xe3o clara que acompanha o produto.")
A.djc=new E.ar("Produto perigoso pode ser vendido?","Pode, mas com informa\xe7\xe3o ostensiva e adequada sobre o perigo.")
A.djG=new E.ar("O que \xe9 informa\xe7\xe3o ostensiva?","Aviso bem vis\xedvel, que chama aten\xe7\xe3o de quem pega o produto.")
A.dlT=new E.ar("Avisar \xe9 a \xfanica obriga\xe7\xe3o?","N\xe3o, outras medidas cab\xedveis podem ser exigidas em cada caso.")
A.dgM=new E.ar("Letra mi\xfada no verso basta?","N\xe3o, o aviso precisa ser ostensivo e compreens\xedvel.")
A.cn2=x([A.djc,A.djG,A.dlT,A.dgM],y.j)
A.dpT=new B.cC("consumidor",9,"Aviso ostensivo para produto perigoso","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-9.mp3",A.cn2,"Produto potencialmente nocivo ou perigoso exige aviso ostensivo e adequado, sem preju\xedzo de outras medidas de prote\xe7\xe3o.")
A.djh=new E.ar("Produto de alto risco pode ser vendido?","N\xe3o, se o fornecedor sabe ou deveria saber do alto grau de perigo.")
A.dgS=new E.ar("E se o perigo aparece depois da venda?","Comunicar imediatamente autoridades e consumidores por an\xfancios.")
A.dlf=new E.ar("Quem paga os an\xfancios do chamamento?","O pr\xf3prio fornecedor, \xe0s suas expensas.")
A.dir=new E.ar("O governo tamb\xe9m alerta?","Sim, Uni\xe3o, estados, Distrito Federal e munic\xedpios devem informar.")
A.cir=x([A.djh,A.dgS,A.dlf,A.dir],y.j)
A.dpU=new B.cC("consumidor",10,"Produto de alto risco n\xe3o pode ir ao mercado","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-10.mp3",A.cir,"Produto de alto grau de perigo n\xe3o vai ao mercado, e perigo descoberto depois exige aviso imediato e chamamento.")
A.dmE=new E.ar("Sobre o que disp\xf5e o estatuto?","Sobre a prote\xe7\xe3o integral \xe0 crian\xe7a e ao adolescente.")
A.dll=new E.ar("O que \xe9 prote\xe7\xe3o integral?","Garantir direitos em todas as \xe1reas da vida, sem peda\xe7os.")
A.dl7=new E.ar("Crian\xe7a \xe9 sujeito de direitos?","Sim, \xe9 pessoa completa, n\xe3o apenas algu\xe9m sob ordens dos adultos.")
A.dia=new E.ar("Quem divide a responsabilidade?","Fam\xedlia, comunidade, sociedade e poder p\xfablico.")
A.cx9=x([A.dmE,A.dll,A.dl7,A.dia],y.j)
A.dqH=new B.cC("crianca-adolescente",1,"Prote\xe7\xe3o integral da crian\xe7a e do adolescente","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-1.mp3",A.cx9,"O estatuto garante prote\xe7\xe3o integral \xe0 crian\xe7a e ao adolescente, sujeitos de direitos em todas as \xe1reas da vida.")
A.dkc=new E.ar("Quem \xe9 crian\xe7a para o estatuto?","A pessoa at\xe9 doze anos de idade incompletos.")
A.dmN=new E.ar("Quem \xe9 adolescente?","A pessoa entre doze e dezoito anos de idade.")
A.dkb=new E.ar("Crian\xe7a responde como adolescente?","N\xe3o, para a crian\xe7a aplicam se medidas de prote\xe7\xe3o.")
A.dif=new E.ar("O estatuto alcan\xe7a maiores de dezoito?","Excepcionalmente, nos casos expressos, at\xe9 vinte e um anos.")
A.cvl=x([A.dkc,A.dmN,A.dkb,A.dif],y.j)
A.dpQ=new B.cC("crianca-adolescente",2,"Quem \xe9 crian\xe7a e quem \xe9 adolescente","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-2.mp3",A.cvl,"Crian\xe7a tem at\xe9 doze anos incompletos, adolescente vai dos doze aos dezoito, com exce\xe7\xe3o expressa at\xe9 vinte e um.")
A.dmS=new E.ar("Crian\xe7a tem direitos fundamentais?","Sim, todos os inerentes \xe0 pessoa humana.")
A.div=new E.ar("A prote\xe7\xe3o integral substitui esses direitos?","N\xe3o, ela se soma, sem preju\xedzo dos direitos fundamentais.")
A.dm2=new E.ar("Que desenvolvimento a lei garante?","F\xedsico, mental, moral, espiritual e social.")
A.djx=new E.ar("Em que condi\xe7\xf5es?","Em condi\xe7\xf5es de liberdade e de dignidade.")
A.cKv=x([A.dmS,A.div,A.dm2,A.djx],y.j)
A.dqa=new B.cC("crianca-adolescente",3,"Todos os direitos fundamentais, sem preju\xedzo da prote\xe7\xe3o integral","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-3.mp3",A.cKv,"Crian\xe7a e adolescente t\xeam todos os direitos fundamentais, somados \xe0 prote\xe7\xe3o integral para se desenvolver com liberdade e dignidade.")
A.dhb=new E.ar("Quem tem o dever de assegurar os direitos?","Fam\xedlia, comunidade, sociedade em geral e poder p\xfablico.")
A.diH=new E.ar("O que \xe9 prioridade absoluta?","Crian\xe7a e adolescente v\xeam primeiro, com primazia e preced\xeancia.")
A.dlg=new E.ar("A prioridade vale no or\xe7amento?","Sim, destina\xe7\xe3o privilegiada de recursos p\xfablicos para inf\xe2ncia e juventude.")
A.djJ=new E.ar("Quais direitos entram na lista?","Vida, sa\xfade, alimenta\xe7\xe3o, educa\xe7\xe3o, esporte, lazer, cultura, dignidade e conviv\xeancia.")
A.c6D=x([A.dhb,A.diH,A.dlg,A.djJ],y.j)
A.dpZ=new B.cC("crianca-adolescente",4,"Prioridade absoluta \xe9 dever de todos","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-4.mp3",A.c6D,"\xc9 dever de fam\xedlia, comunidade, sociedade e poder p\xfablico assegurar direitos da crian\xe7a e do adolescente com prioridade absoluta.")
A.diY=new E.ar("O que o artigo quinto pro\xedbe?","Neglig\xeancia, discrimina\xe7\xe3o, explora\xe7\xe3o, viol\xeancia, crueldade e opress\xe3o.")
A.diF=new E.ar("Omiss\xe3o tamb\xe9m \xe9 punida?","Sim, atentado por a\xe7\xe3o ou omiss\xe3o aos direitos fundamentais.")
A.dm6=new E.ar("O que \xe9 neglig\xeancia?","Descuido, deixar de cuidar, alimentar, tratar e proteger.")
A.dlM=new E.ar("Quem percebe sinais deve fazer o qu\xea?","Comunicar ao conselho tutelar ou \xe0s autoridades.")
A.c3k=x([A.diY,A.diF,A.dm6,A.dlM],y.j)
A.dpt=new B.cC("crianca-adolescente",5,"Nenhuma crian\xe7a pode ser v\xedtima de viol\xeancia ou neglig\xeancia","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-5.mp3",A.c3k,"Nenhuma crian\xe7a ou adolescente pode sofrer neglig\xeancia, discrimina\xe7\xe3o, explora\xe7\xe3o ou viol\xeancia, e a omiss\xe3o tamb\xe9m \xe9 punida.")
A.dkK=new E.ar("O que considerar ao interpretar o estatuto?","Fins sociais, bem comum, direitos e deveres e a condi\xe7\xe3o de pessoa em desenvolvimento.")
A.dh8=new E.ar("Crian\xe7a \xe9 adulto em miniatura?","N\xe3o, est\xe1 em desenvolvimento e precisa de prote\xe7\xe3o por fase.")
A.dk8=new E.ar("A voz do adolescente conta?","Sim, com autonomia crescente, sem decidir sozinha.")
A.dgQ=new E.ar("Qual \xe9 o cora\xe7\xe3o do artigo sexto?","A condi\xe7\xe3o peculiar de pessoa em desenvolvimento.")
A.c1g=x([A.dkK,A.dh8,A.dk8,A.dgQ],y.j)
A.dqy=new B.cC("crianca-adolescente",6,"Como interpretar o estatuto","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-6.mp3",A.c1g,"Interpretar o estatuto exige olhar fins sociais, bem comum e a condi\xe7\xe3o peculiar de pessoa em desenvolvimento.")
A.dle=new E.ar("Qual direito o artigo s\xe9timo garante?","Prote\xe7\xe3o \xe0 vida e \xe0 sa\xfade da crian\xe7a e do adolescente.")
A.dln=new E.ar("Por qual meio?","Mediante pol\xedticas sociais p\xfablicas efetivas.")
A.dmL=new E.ar("Sa\xfade \xe9 s\xf3 tratar doen\xe7a?","N\xe3o, \xe9 nascimento e desenvolvimento sadio e harmonioso.")
A.diE=new E.ar("Depende s\xf3 da fam\xedlia?","N\xe3o, o poder p\xfablico deve organizar servi\xe7os para todos.")
A.cgI=x([A.dle,A.dln,A.dmL,A.diE],y.j)
A.dpD=new B.cC("crianca-adolescente",7,"Direito \xe0 vida e \xe0 sa\xfade desde o nascimento","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-7.mp3",A.cgI,"Vida e sa\xfade s\xe3o protegidas por pol\xedticas p\xfablicas que permitem nascer e crescer de forma sadia, harmoniosa e digna.")
A.di1=new E.ar("O que \xe9 assegurado \xe0 gestante?","Atendimento humanizado na gravidez, no parto e no p\xf3s parto pelo Sistema \xdanico de Sa\xfade.")
A.diD=new E.ar("Ela pode ter acompanhante?","Sim, acompanhante de sua prefer\xeancia no acompanhamento, no parto e no p\xf3s parto imediato.")
A.diu=new E.ar("Existe apoio psicol\xf3gico?","Sim, na gravidez e depois do parto, inclusive no estado emocional do p\xf3s parto.")
A.dh4=new E.ar("E apoio alimentar?","Sim, \xe0 gestante e \xe0 m\xe3e que amamenta, quando necessitarem.")
A.c1R=x([A.di1,A.diD,A.diu,A.dh4],y.j)
A.dpu=new B.cC("crianca-adolescente",8,"Atendimento humanizado \xe0 gestante","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-8.mp3",A.c1R,"A gestante tem atendimento humanizado no Sistema \xdanico de Sa\xfade, com acompanhante, v\xednculo ao local do parto e apoio psicol\xf3gico.")
A.dmR=new E.ar("Quem deve propiciar condi\xe7\xf5es ao aleitamento?","Poder p\xfablico, institui\xe7\xf5es e empregadores.")
A.dlH=new E.ar("Por que condi\xe7\xf5es adequadas importam?","Sem tempo e lugar apropriados, a amamenta\xe7\xe3o \xe9 interrompida cedo.")
A.dmp=new E.ar("Filhos de m\xe3es presas est\xe3o inclu\xeddos?","Sim, inclusive aos filhos de m\xe3es em medida privativa de liberdade.")
A.dik=new E.ar("Aleitamento \xe9 o qu\xea?","\xc9 a amamenta\xe7\xe3o, que protege o beb\xea e fortalece o v\xednculo.")
A.cij=x([A.dmR,A.dlH,A.dmp,A.dik],y.j)
A.dqL=new B.cC("crianca-adolescente",9,"Condi\xe7\xf5es para amamentar","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-9.mp3",A.cij,"Poder p\xfablico, institui\xe7\xf5es e empregadores devem garantir condi\xe7\xf5es adequadas ao aleitamento materno, inclusive para m\xe3es presas.")
A.dl8=new E.ar("Como o rec\xe9m nascido \xe9 identificado?","Pelo registro da impress\xe3o plantar e digital e da digital da m\xe3e.")
A.dkC=new E.ar("Por quanto tempo guardar o prontu\xe1rio?","Pelo prazo de dezoito anos, em prontu\xe1rios individuais.")
A.djT=new E.ar("Que documento o hospital fornece?","Declara\xe7\xe3o de nascimento com as intercorr\xeancias do parto e do desenvolvimento do beb\xea.")
A.dhI=new E.ar("O hospital apoia a amamenta\xe7\xe3o?","Sim, orientando sobre aleitamento, alojamento conjunto e bancos de leite.")
A.c1Z=x([A.dl8,A.dkC,A.djT,A.dhI],y.j)
A.dqQ=new B.cC("crianca-adolescente",10,"Obriga\xe7\xf5es dos hospitais com o rec\xe9m nascido","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-10.mp3",A.c1Z,"Hospitais identificam o rec\xe9m nascido, guardam prontu\xe1rio por dezoito anos, d\xe3o declara\xe7\xe3o de nascimento e apoiam a amamenta\xe7\xe3o.")
A.a8p=x([A.dpx,A.dqt,A.dqM,A.dpq,A.dpC,A.dpH,A.dpG,A.dqW,A.dpJ,A.dpS,A.dqc,A.dpI,A.dq6,A.dpK,A.dpL,A.dpp,A.dqV,A.dpA,A.dqA,A.dqU,A.dqE,A.dqG,A.dqP,A.dqJ,A.dqu,A.dqv,A.dpz,A.dpv,A.dqC,A.dq4,A.dpO,A.dqi,A.dqn,A.dpV,A.dqm,A.dpw,A.dpX,A.dpy,A.dql,A.dqx,A.dqq,A.dpN,A.dqF,A.dqj,A.dqp,A.dq0,A.dqh,A.dq9,A.dqw,A.dpE,A.dpB,A.dq1,A.dqT,A.dpF,A.dq_,A.dqb,A.dpn,A.dqr,A.dqS,A.dq7,A.dqN,A.dpP,A.dq3,A.dq5,A.dpR,A.dpY,A.dqd,A.dqO,A.dqX,A.dpr,A.dqk,A.dqK,A.dpM,A.dqg,A.dqs,A.dq8,A.dpo,A.dps,A.dqo,A.dqD,A.dqI,A.dqz,A.dq2,A.dqR,A.dqB,A.dqf,A.dpW,A.dqe,A.dpT,A.dpU,A.dqH,A.dpQ,A.dqa,A.dpZ,A.dpt,A.dqy,A.dpD,A.dpu,A.dqL,A.dqQ],D.K("q<cC>"))
A.cgE=x(["cf88","cp","cc","cpc","cpp","clt","ctn","cdc","ctb"],y.V)
A.bUI=new B.bL("cf88","Constitui\xe7\xe3o Federal de 1988","CF/88","Constitui\xe7\xe3o Cidad\xe3 de 1988","constituicao",C.bT,C.ab2)
A.bTy=new B.bL("cf1969","Constitui\xe7\xe3o de 1967 (EC 01/1969)","EC 01/69","Constitui\xe7\xe3o da Rep\xfablica com reda\xe7\xe3o da EC n\xba 1/1969","constituicao",C.fJ,C.adF)
A.bUk=new B.bL("cf1967","Constitui\xe7\xe3o de 1967","CF/1967","Constitui\xe7\xe3o do Brasil de 1967","constituicao",C.fJ,C.a8V)
A.bTN=new B.bL("cf1946","Constitui\xe7\xe3o de 1946","CF/1946","Constitui\xe7\xe3o dos Estados Unidos do Brasil de 1946","constituicao",C.dF,C.a8F)
A.bT7=new B.bL("cf1937","Constitui\xe7\xe3o de 1937 (Polaca)","CF/1937","Constitui\xe7\xe3o de 1937 (Estado Novo / Get\xfalio Vargas)","constituicao",C.dF,C.adh)
A.bTE=new B.bL("cf1934","Constitui\xe7\xe3o de 1934","CF/1934","Constitui\xe7\xe3o dos Estados Unidos do Brasil de 1934","constituicao",C.hl,C.aaX)
A.bTP=new B.bL("cf1891","Constitui\xe7\xe3o de 1891","CF/1891","Primeira Constitui\xe7\xe3o Republicana do Brasil","constituicao",C.hl,C.aeZ)
A.bU2=new B.bL("cf1824","Constitui\xe7\xe3o Imperial de 1824","CF/1824","Constitui\xe7\xe3o Pol\xedtica do Imp\xe9rio do Brasil de 1824","constituicao",C.u1,C.a5z)
A.bUn=new B.bL("cp","C\xf3digo Penal","CP","Decreto-Lei n\xba 2.848/1940","codigo",C.cu,C.a51)
A.bUb=new B.bL("cc","C\xf3digo Civil","CC","Lei n\xba 10.406/2002","codigo",C.ai,C.a8w)
A.bUm=new B.bL("cpc","C\xf3digo de Processo Civil","CPC","Lei n\xba 13.105/2015","codigo",C.d8,C.adf)
A.bUc=new B.bL("cpp","C\xf3digo de Processo Penal","CPP","Decreto-Lei n\xba 3.689/1941","codigo",C.h0,C.aeF)
A.bUN=new B.bL("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Lei n\xba 5.172/1966","codigo",C.aj,C.a5P)
A.bUK=new B.bL("cdc","C\xf3digo de Defesa do Consumidor","CDC","Lei n\xba 8.078/1990","codigo",C.f6,C.aam)
A.bU3=new B.bL("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT","Decreto-Lei n\xba 5.452/1943","codigo",C.cG,C.a68)
A.bTh=new B.bL("ctb","C\xf3digo de Tr\xe2nsito Brasileiro","CTB","Lei n\xba 9.503/1997","codigo",C.cq,C.aep)
A.bTg=new B.bL("ce","C\xf3digo Eleitoral","CE","Lei n\xba 4.737/1965","codigo",C.ei,C.aas)
A.bT4=new B.bL("cpm","C\xf3digo Penal Militar","CPM","Decreto-Lei n\xba 1.001/1969","codigo",C.cW,C.a9b)
A.bUt=new B.bL("cppm","C\xf3digo de Processo Penal Militar","CPPM","Decreto-Lei n\xba 1.002/1969","codigo",C.eW,C.a6e)
A.bUo=new B.bL("cflor","C\xf3digo Florestal","CF/2012","Lei n\xba 12.651/2012","codigo",C.ei,C.a88)
A.bUh=new B.bL("ccom","C\xf3digo Comercial","CCom","Lei n\xba 556/1850","codigo",C.u3,C.aac)
A.bTY=new B.bL("cba","C\xf3digo Brasileiro de Aeron\xe1utica","CBA","Lei n\xba 7.565/1986","codigo",C.jG,C.aec)
A.bV9=new B.bL("cagua","C\xf3digo de \xc1guas","CAgua","Decreto n\xba 24.643/1934","codigo",C.fG,C.acx)
A.bTf=new B.bL("cmin","C\xf3digo de Minas","CMin","Decreto-Lei n\xba 227/1967","codigo",C.tR,C.aa6)
A.bTp=new B.bL("ctel","C\xf3digo Brasileiro de Telecomunica\xe7\xf5es","CTel","Lei n\xba 4.117/1962","codigo",C.cD,C.a7V)
A.bUX=new B.bL("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Lei n\xba 8.069/1990","estatuto",C.dm,C.af0)
A.bTH=new B.bL("ei","Estatuto do Idoso","EI","Lei n\xba 10.741/2003","estatuto",C.cG,C.a5r)
A.bUz=new B.bL("epd","Estatuto da Pessoa com Defici\xeancia","PCD","Lei n\xba 13.146/2015","estatuto",C.oA,C.aff)
A.bTk=new B.bL("eir","Estatuto da Igualdade Racial","EIR","Lei n\xba 12.288/2010","estatuto",C.ai,C.afi)
A.bTl=new B.bL("ec","Estatuto da Cidade","EC","Lei n\xba 10.257/2001","estatuto",C.aj,C.a8B)
A.bV6=new B.bL("ed","Estatuto do Desarmamento","ED","Lei n\xba 10.826/2003","estatuto",C.cu,C.aeD)
A.bT8=new B.bL("eoab","Estatuto da OAB","EOAB","Estatuto da Advocacia e da OAB \xb7 Lei 8.906/94","estatuto",C.bj,C.ae4)
A.bTt=new B.bL("et","Estatuto do Torcedor","ET","Lei n\xba 10.671/2003","estatuto",C.ei,C.a7N)
A.bU7=new B.bL("ej","Estatuto da Juventude","EJ","Lei n\xba 12.852/2013","estatuto",C.Ci,C.aaW)
A.bU4=new B.bL("em","Estatuto dos Militares","EM","Lei n\xba 6.880/1980","estatuto",C.ka,C.adq)
A.bUQ=new B.bL("eind","Estatuto do \xcdndio","EInd","Lei n\xba 6.001/1973","estatuto",C.dF,C.adO)
A.bU6=new B.bL("eterra","Estatuto da Terra","ETerra","Lei n\xba 4.504/1964","estatuto",C.dO,C.aeA)
A.bTJ=new B.bL("emig","Estatuto da Migra\xe7\xe3o","EMig","Lei n\xba 13.445/2017","estatuto",C.fG,C.a6y)
A.bUL=new B.bL("eref","Estatuto do Refugiado","ERef","Lei n\xba 9.474/1997","estatuto",C.cD,C.a6K)
A.bV0=new B.bL("emet","Estatuto da Metr\xf3pole","EMet","Lei n\xba 13.089/2015","estatuto",C.ne,C.ad7)
A.bV5=new B.bL("emus","Estatuto dos Museus","EMus","Lei n\xba 11.904/2009","estatuto",C.bU,C.a9h)
A.bTZ=new B.bL("eme","Estatuto Nacional da Microempresa","EME","LC n\xba 123/2006","estatuto",C.kd,C.afk)
A.bTm=new B.bL("epc","Estatuto da Pessoa com C\xe2ncer","EPC","Lei n\xba 14.238/2021","estatuto",C.cn,C.aco)
A.bV4=new B.bL("lep","Lei de Execu\xe7\xe3o Penal","LEP","Lei n\xba 7.210/1984","lei-especial",C.cW,C.acR)
A.bUf=new B.bL("lmp","Lei Maria da Penha","LMP","Lei n\xba 11.340/2006","lei-especial",C.cn,C.a4C)
A.bTw=new B.bL("ld","Lei de Drogas","LD","Lei n\xba 11.343/2006","lei-especial",C.eW,C.aa1)
A.bUJ=new B.bL("loc","Lei de Organiza\xe7\xe3o Criminosa","LOC","Lei n\xba 12.850/2013","lei-especial",C.iB,C.a7_)
A.bTB=new B.bL("laa","Lei de Abuso de Autoridade","LAA","Lei n\xba 13.869/2019","lei-especial",C.qe,C.afC)
A.bUd=new B.bL("lit","Lei de Intercepta\xe7\xe3o Telef\xf4nica","LIT","Lei n\xba 9.296/1996","lei-especial",C.cD,C.a82)
A.bUr=new B.bL("l8112","Estatuto dos Servidores Federais","L8112","Lei n\xba 8.112/1990","lei-especial",C.bj,C.a9u)
A.bUS=new B.bL("lia","Lei de Improbidade Administrativa","LIA","Lei n\xba 8.429/1992","lei-especial",C.j4,C.aaP)
A.bTo=new B.bL("nll","Nova Lei de Licita\xe7\xf5es","NLL","Lei n\xba 14.133/2021","lei-especial",C.jc,C.aay)
A.bU8=new B.bL("lms","Lei do Mandado de Seguran\xe7a","LMS","Lei n\xba 12.016/2009","lei-especial",C.f8,C.a9x)
A.bV3=new B.bL("lacp","Lei da A\xe7\xe3o Civil P\xfablica","LACP","Lei n\xba 7.347/1985","lei-especial",C.oC,C.a54)
A.bV_=new B.bL("lje","Lei dos Juizados Especiais","LJE","Lei n\xba 9.099/1995","lei-especial",C.jb,C.a7f)
A.bT9=new B.bL("lgpd","Lei Geral de Prote\xe7\xe3o de Dados","LGPD","Lei n\xba 13.709/2018","lei-especial",C.fG,C.aa4)
A.bUT=new B.bL("mci","Marco Civil da Internet","MCI","Lei n\xba 12.965/2014","lei-especial",C.qu,C.aeL)
A.bTq=new B.bL("lf","Lei de Fal\xeancias e Recupera\xe7\xe3o","LF","Lei n\xba 11.101/2005","lei-especial",C.u3,C.afw)
A.bUE=new B.bL("la","Lei de Arbitragem","LA","Lei n\xba 9.307/1996","lei-especial",C.ox,C.a6Z)
A.bUC=new B.bL("li","Lei do Inquilinato","LI","Lei n\xba 8.245/1991","lei-especial",C.kd,C.a52)
A.bU1=new B.bL("lrp","Lei de Registros P\xfablicos","LRP","Lei n\xba 6.015/1973","lei-especial",C.tR,C.a5x)
A.bUp=new B.bL("loman","Lei Org\xe2nica da Magistratura","LOMAN","LC n\xba 35/1979","lei-especial",C.ka,C.a4S)
A.bUO=new B.bL("lat","Lei Antiterrorismo","LAT","Lei n\xba 13.260/2016","lei-especial",C.n7,C.a9Z)
A.bU_=new B.bL("lindb","Lei de Introdu\xe7\xe3o \xe0s Normas do Direito Brasileiro","LINDB","Decreto-Lei n\xba 4.657/1942","lei-especial",C.f5,C.adl)
A.bU0=new B.bL("lch","Lei de Crimes Hediondos","LCH","Lei n\xba 8.072/1990","lei-especial",C.iB,C.a5q)
A.bUH=new B.bL("ltort","Lei de Tortura","LTort","Lei n\xba 9.455/1997","lei-especial",C.eh,C.a9e)
A.bTI=new B.bL("lca","Lei de Crimes Ambientais","LCA","Lei n\xba 9.605/1998","lei-especial",C.L6,C.ad8)
A.bUV=new B.bL("lrac","Lei de Racismo","LRac","Lei n\xba 7.716/1989","lei-especial",C.hl,C.aeh)
A.bV7=new B.bL("llav","Lei de Lavagem de Dinheiro","LLav","Lei n\xba 9.613/1998","lei-especial",C.tU,C.aej)
A.bTQ=new B.bL("lpaf","Lei de Processo Administrativo Federal","LPAF","Lei n\xba 9.784/1999","lei-especial",C.u6,C.ad_)
A.bTW=new B.bL("lrf","Lei de Responsabilidade Fiscal","LRF","LC n\xba 101/2000","lei-especial",C.n9,C.a9O)
A.bV8=new B.bL("lai","Lei de Acesso \xe0 Informa\xe7\xe3o","LAI","Lei n\xba 12.527/2011","lei-especial",C.qu,C.adU)
A.bTD=new B.bL("lap","Lei da A\xe7\xe3o Popular","LAP","Lei n\xba 4.717/1965","lei-especial",C.cD,C.acs)
A.bTS=new B.bL("lcp","Lei de Contraven\xe7\xf5es Penais","LCP","Decreto-Lei n\xba 3.688/1941","lei-especial",C.eW,C.acW)
A.bTU=new B.bL("ldb","Lei de Diretrizes e Bases da Educa\xe7\xe3o","LDB","Lei n\xba 9.394/1996","lei-especial",C.jc,C.aeU)
A.bUw=new B.bL("lomp","Lei Org\xe2nica do Minist\xe9rio P\xfablico","LOMP","Lei n\xba 8.625/1993","lei-especial",C.f8,C.adV)
A.bUD=new B.bL("lsa","Lei das Sociedades por A\xe7\xf5es","LSA","Lei n\xba 6.404/1976","lei-especial",C.u3,C.aa9)
A.bU5=new B.bL("lpi","Lei de Propriedade Industrial","LPI","Lei n\xba 9.279/1996","lei-especial",C.ox,C.af7)
A.bUe=new B.bL("lda","Lei de Direitos Autorais","LDA","Lei n\xba 9.610/1998","lei-especial",C.fJ,C.a7B)
A.bUq=new B.bL("lace","Lei Anticorrup\xe7\xe3o Empresarial","LACE","Lei n\xba 12.846/2013","lei-especial",C.cW,C.aa8)
A.bUl=new B.bL("lcon","Lei de Concess\xf5es","LCon","Lei n\xba 8.987/1995","lei-especial",C.jG,C.aaw)
A.bTT=new B.bL("lppp","Lei de PPPs","LPPP","Lei n\xba 11.079/2004","lei-especial",C.jc,C.a80)
A.bTM=new B.bL("lhd","Lei do Habeas Data","LHD","Lei n\xba 9.507/1997","lei-especial",C.oC,C.abs)
A.bUZ=new B.bL("lmi","Lei do Mandado de Injun\xe7\xe3o","LMI","Lei n\xba 13.300/2016","lei-especial",C.cD,C.a5k)
A.bUA=new B.bL("lpp","Lei dos Partidos Pol\xedticos","LPP","Lei n\xba 9.096/1995","lei-especial",C.f5,C.adu)
A.bTL=new B.bL("lele","Lei das Elei\xe7\xf5es","LEle","Lei n\xba 9.504/1997","lei-especial",C.qs,C.a6o)
A.bUM=new B.bL("lfl","Lei da Ficha Limpa","LFL","LC n\xba 135/2010","lei-especial",C.jb,C.a71)
A.bUB=new B.bL("lcsf","Lei de Crimes contra o Sistema Financeiro","LCSF","Lei n\xba 7.492/1986","lei-especial",C.dF,C.a5Z)
A.bTj=new B.bL("lpt","Lei de Prote\xe7\xe3o de Testemunhas","LPT","Lei n\xba 9.807/1999","lei-especial",C.ka,C.a55)
A.bVa=new B.bL("lpsu","Lei de Parcelamento do Solo Urbano","LPSU","Lei n\xba 6.766/1979","lei-especial",C.dO,C.abj)
A.bUP=new B.bL("lalp","Lei de Aliena\xe7\xe3o Parental","LAlP","Lei n\xba 12.318/2010","lei-especial",C.cn,C.aap)
A.bUi=new B.bL("lalim","Lei de Alimentos","LAlim","Lei n\xba 5.478/1968","lei-especial",C.dm,C.acN)
A.bUv=new B.bL("lcade","Lei do CADE / Antitruste","LCADE","Lei n\xba 12.529/2011","lei-especial",C.j4,C.aeO)
A.bTi=new B.bL("lsus","Lei do SUS","LSUS","Lei n\xba 8.080/1990","lei-especial",C.j8,C.acu)
A.bTz=new B.bL("lbio","Lei de Biosseguran\xe7a","LBio","Lei n\xba 11.105/2005","lei-especial",C.qk,C.afu)
A.bUu=new B.bL("lci","Lei de Crimes Inform\xe1ticos","LCI","Lei n\xba 12.737/2012","lei-especial",C.qu,C.a5s)
A.bTO=new B.bL("line","Lei de Inelegibilidades","LIne","LC n\xba 64/1990","lei-especial",C.cD,C.acD)
A.bTd=new B.bL("lotcu","Lei Org\xe2nica do TCU","LOTCU","Lei n\xba 8.443/1992","lei-especial",C.tW,C.ae2)
A.bVf=new B.bL("lle","Lei de Liberdade Econ\xf4mica","LLE","Lei n\xba 13.874/2019","lei-especial",C.ox,C.a5a)
A.bTG=new B.bL("ces","C\xf3digo de \xc9tica do Servidor P\xfablico","CES","Decreto n\xba 1.171/1994","lei-especial",C.ka,C.a6m)
A.bVd=new B.bL("lmls","Marco Legal das Startups","LMLS","LC n\xba 182/2021","lei-especial",C.kd,C.a6u)
A.bTr=new B.bL("lrt","Reforma Tribut\xe1ria","LRT","LC n\xba 214/2025","lei-especial",C.n9,C.a4K)
A.bTu=new B.bL("lei-desapropriacao","Lei de Desapropria\xe7\xe3o","LDES","Decreto-Lei n\xba 3.365/1941","lei-especial",C.fJ,C.a4R)
A.bTn=new B.bL("lei-identificacao-criminal","Lei de Identifica\xe7\xe3o Criminal","LIC","Lei n\xba 12.037/2009","lei-especial",C.qs,C.aaQ)
A.bTV=new B.bL("lei-adpf","Lei da ADPF","ADPF","Lei n\xba 9.882/1999","lei-especial",C.bj,C.adw)
A.bTc=new B.bL("lei-adi-adc","Lei da ADI e ADC","ADI/ADC","Lei n\xba 9.868/1999","lei-especial",C.j4,C.a7y)
A.bUa=new B.bL("lei-juizados-fazenda","Juizados Especiais da Fazenda P\xfablica","JEFP","Lei n\xba 12.153/2009","lei-especial",C.jb,C.a5g)
A.bTX=new B.bL("lei-juizados-federais","Juizados Especiais Federais","JEF","Lei n\xba 10.259/2001","lei-especial",C.j8,C.af3)
A.bTC=new B.bL("lei-crimes-responsabilidade","Crimes de Responsabilidade","LCR","Lei n\xba 1.079/1950","lei-especial",C.eW,C.a8i)
A.bTe=new B.bL("lei-crimes-tributario","Crimes contra a Ordem Tribut\xe1ria","LCOT","Lei n\xba 8.137/1990","lei-especial",C.dF,C.ab6)
A.bTv=new B.bL("lei-defensoria","Lei Org\xe2nica da Defensoria P\xfablica","LODP","LC n\xba 80/1994","lei-especial",C.jc,C.a4Y)
A.bUY=new B.bL("lei-governo-digital","Lei do Governo Digital","LGD","Lei n\xba 14.129/2021","lei-especial",C.fG,C.a4H)
A.bUs=new B.bL("lei-residuos-solidos","Pol\xedtica Nacional de Res\xedduos S\xf3lidos","PNRS","Lei n\xba 12.305/2010","lei-especial",C.ei,C.a7F)
A.bUW=new B.bL("lei-superendividamento","Lei do Superendividamento","LSUPER","Lei n\xba 14.181/2021","lei-especial",C.f6,C.a67)
A.bT6=new B.bL("lei-greve","Lei de Greve","LGREV","Lei n\xba 7.783/1989","lei-especial",C.cW,C.a7u)
A.bVb=new B.bL("lei-prisao-temporaria","Lei de Pris\xe3o Tempor\xe1ria","LPTEMP","Lei n\xba 7.960/1989","lei-especial",C.iB,C.aex)
A.bVc=new B.bL("lei-pacote-anticrime","Pacote Anticrime","PAC","Lei n\xba 13.964/2019","lei-especial",C.eh,C.afx)
A.bTF=new B.bL("lei-meio-ambiente","Pol\xedtica Nacional do Meio Ambiente","PNMA","Lei n\xba 6.938/1981","lei-especial",C.qk,C.aaG)
A.bV1=new B.bL("lei-recursos-hidricos","Pol\xedtica Nacional de Recursos H\xeddricos","PNRH","Lei n\xba 9.433/1997","lei-especial",C.jG,C.a9a)
A.bV2=new B.bL("lei-mediacao","Lei de Media\xe7\xe3o","LMED","Lei n\xba 13.140/2015","lei-especial",C.f8,C.ab8)
A.bTx=new B.bL("lei-execucao-fiscal","Lei de Execu\xe7\xe3o Fiscal","LEF","Lei n\xba 6.830/1980","lei-especial",C.xn,C.a5e)
A.bUy=new B.bL("lei-henry-borel","Lei Henry Borel","LHB","Lei n\xba 14.344/2022","lei-especial",C.cn,C.a5V)
A.bTK=new B.bL("lei-escuta-protegida","Lei da Escuta Protegida","LEPPROT","Lei n\xba 13.431/2017","lei-especial",C.n7,C.a9Q)
A.bUF=new B.bL("lei-sinase","SINASE","SINASE","Lei n\xba 12.594/2012","lei-especial",C.cG,C.a6j)
A.bTR=new B.bL("lei-oscip","Lei das OSCIP","LOSCIP","Lei n\xba 9.790/1999","lei-especial",C.f5,C.abt)
A.bUG=new B.bL("lbps","Lei de Benef\xedcios da Previd\xeancia","LBPS","Lei n\xba 8.213/1991","previdenciario",C.j8,C.afa)
A.bU9=new B.bL("lcss","Lei do Custeio da Seguridade Social","LCSS","Lei n\xba 8.212/1991","previdenciario",C.jE,C.act)
A.bTa=new B.bL("lpc","Lei da Previd\xeancia Complementar","LPC","LC n\xba 109/2001","previdenciario",C.m1,C.a9f)
A.bTb=new B.bL("loas","Lei Org\xe2nica da Assist\xeancia Social","LOAS","Lei n\xba 8.742/1993","previdenciario",C.j8,C.a6p)
A.bUU=new B.bL("ced2015","C\xf3digo de \xc9tica e Disciplina da OAB","CED/2015","C\xf3digo de \xc9tica e Disciplina (Resolu\xe7\xe3o 02/2015)","oab",C.cu,C.a7L)
A.bTA=new B.bL("ced1995","C\xf3digo de \xc9tica Hist\xf3rico de 1995","CED/1995","C\xf3digo de \xc9tica e Disciplina da OAB (Hist\xf3rico 1995)","oab",C.cu,C.adc)
A.bUx=new B.bL("reg_oab","Regulamento Geral da OAB","RG/OAB","Regulamento Geral do Estatuto da Advocacia e da OAB","oab",C.aj,C.a6_)
A.bUR=new B.bL("prov205","Marketing e Publicidade na Internet","PROV. 205/21","Marketing e Publicidade Jur\xeddica na Internet","oab",C.ai,C.acc)
A.bVe=new B.bL("prov188","Investiga\xe7\xe3o Defensiva do Advogado","PROV. 188/18","Regulamenta o Exerc\xedcio da Investiga\xe7\xe3o Defensiva","oab",C.ai,C.aaB)
A.bUj=new B.bL("prov112","Sociedades de Advogados","PROV. 112/06","Sociedades Simples e Unipessoais de Advocacia","oab",C.ai,C.abr)
A.bT5=new B.bL("prov144","Exame de Ordem Unificado","PROV. 144/11","Normas do Exame de Ordem Unificado Nacional","oab",C.ai,C.abd)
A.bTs=new B.bL("res02","Aprova\xe7\xe3o do C\xf3digo de \xc9tica","RES. 02/15","Aprova o C\xf3digo de \xc9tica e Disciplina da OAB","oab",C.cG,C.a5M)
A.bUg=new B.bL("res01","Regimento Interno do CFOAB","RES. 01/11","Regimento Interno do Conselho Federal da OAB","oab",C.cG,C.a4F)
A.aaf=x([A.bUI,A.bTy,A.bUk,A.bTN,A.bT7,A.bTE,A.bTP,A.bU2,A.bUn,A.bUb,A.bUm,A.bUc,A.bUN,A.bUK,A.bU3,A.bTh,A.bTg,A.bT4,A.bUt,A.bUo,A.bUh,A.bTY,A.bV9,A.bTf,A.bTp,A.bUX,A.bTH,A.bUz,A.bTk,A.bTl,A.bV6,A.bT8,A.bTt,A.bU7,A.bU4,A.bUQ,A.bU6,A.bTJ,A.bUL,A.bV0,A.bV5,A.bTZ,A.bTm,A.bV4,A.bUf,A.bTw,A.bUJ,A.bTB,A.bUd,A.bUr,A.bUS,A.bTo,A.bU8,A.bV3,A.bV_,A.bT9,A.bUT,A.bTq,A.bUE,A.bUC,A.bU1,A.bUp,A.bUO,A.bU_,A.bU0,A.bUH,A.bTI,A.bUV,A.bV7,A.bTQ,A.bTW,A.bV8,A.bTD,A.bTS,A.bTU,A.bUw,A.bUD,A.bU5,A.bUe,A.bUq,A.bUl,A.bTT,A.bTM,A.bUZ,A.bUA,A.bTL,A.bUM,A.bUB,A.bTj,A.bVa,A.bUP,A.bUi,A.bUv,A.bTi,A.bTz,A.bUu,A.bTO,A.bTd,A.bVf,A.bTG,A.bVd,A.bTr,A.bTu,A.bTn,A.bTV,A.bTc,A.bUa,A.bTX,A.bTC,A.bTe,A.bTv,A.bUY,A.bUs,A.bUW,A.bT6,A.bVb,A.bVc,A.bTF,A.bV1,A.bV2,A.bTx,A.bUy,A.bTK,A.bUF,A.bTR,A.bUG,A.bU9,A.bTa,A.bTb,A.bUU,A.bTA,A.bUx,A.bUR,A.bVe,A.bUj,A.bT5,A.bTs,A.bUg],y.J)
A.bNB=new D.ju("C\xf3digos",C.kz,C.bj)
A.bNy=new D.ju("Estatutos",C.E7,C.fJ)
A.bNx=new D.ju("Leis Penais",C.eA,C.cW)
A.bNA=new D.ju("OAB",C.dq,C.oE)
A.bNv=new D.ju("Ordin\xe1rias",C.yp,C.fG)
A.bNr=new D.ju("Complementares",C.yp,C.qs)
A.bNw=new D.ju("Decretos",C.E7,C.j8)
A.bNt=new D.ju("Decretos-Leis",C.E7,C.kd)
A.bNs=new D.ju("Leis Especiais",Am.lm,C.cn)
A.aah=x([A.bNB,A.bNy,A.bNx,A.bNA,A.bNv,A.bNr,A.bNw,A.bNt,A.bNs,A4.a4e],y.U)
A.Fv=x([],D.K("q<vp>"))
A.abB=x([],y.s)
A.aOW=new B.oj("codigos","C\xf3digos principais")
A.aP_=new B.oj("estatutos","Estatutos")
A.aOU=new B.oj("leis-penais","Leis Penais")
A.aP0=new B.oj("leis-especiais","Leis Especiais")
A.aOX=new B.oj("ordinarias","Leis Ordin\xe1rias")
A.aOY=new B.oj("complementares","Leis Complementares")
A.aP2=new B.oj("decretos-leis","Decretos-Leis")
A.aOZ=new B.oj("decretos","Decretos")
A.aOV=new B.oj("medidas-provisorias","Medidas Provis\xf3rias")
A.aP1=new B.oj("oab","OAB")
A.FZ=x([A.aOW,A.aP_,A.aOU,A.aP0,A.aOX,A.aOY,A.aP2,A.aOZ,A.aOV,A.aP1],D.K("q<oj>"))
A.d75={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xf3":12,"\xf2":13,"\xf4":14,"\xf5":15,"\xf6":16,"\xfa":17,"\xf9":18,"\xfb":19,"\xfc":20,"\xe7":21,"\xf1":22}
A.cTp=new D.a1(A.d75,["a","a","a","a","a","e","e","e","e","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],y.w)
A.d6E={cf88:0,cp:1,cc:2,cpc:3,cpp:4,ctn:5,cdc:6,clt:7,ctb:8,ce:9,cpm:10,cppm:11,cflor:12,ccom:13,cba:14,cagua:15,cmin:16,ctel:17}
A.cZ9=new D.a1(A.d6E,["Constitui\xe7\xe3o","Penal","Civil","Processo Civil","Processo Penal","Tribut\xe1rio","Consumidor","Trabalho","Tr\xe2nsito","Eleitoral","Penal Militar","Processo Penal Militar","Florestal","Comercial","Aeron\xe1utica","\xc1guas","Minas","Telecomunica\xe7\xf5es"],y.w)
A.d6r={cp:0,cc:1,cf88:2,l8112:3,cpc:4,cpp:5,clt:6,ctn:7,cdc:8,eca:9,lbps:10,"lei-meio-ambiente":11}
A.zh=new D.a1(A.d6r,["penal","civil","constitucional","administrativo","processo-civil","processo-penal","trabalho","tributario","consumidor","crianca-adolescente","previdenciario","ambiental"],y.w)
A.d8i={"C\xf3digos":0,Estatutos:1,"Leis Penais":2,OAB:3,"Ordin\xe1rias":4,Complementares:5,Decretos:6,"Decretos-Leis":7,"Leis Especiais":8,"Medidas Provis\xf3rias":9}
A.QR=new D.a1(A.d8i,["codigos","estatutos","leis-penais","oab","ordinarias","complementares","decretos","decretos-leis","leis-especiais","medidas-provisorias"],y.w)
A.dP1=new D.ac(null,120,null,null)
A.dPk=new L.da(A.dP1,null)
A.dYb=new D.t(!0,C.f,null,null,null,null,22,C.ao,null,0.4,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dMm=new D.eI(C.cK,C.eJ,4)
A.c3R=x([A.dMm],D.K("q<eI>"))
A.e5r=new D.t(!0,C.f,null,null,null,null,15,C.Y,null,-0.3,null,null,null,null,null,null,null,null,null,null,null,null,A.c3R,null,null,null)
A.ea7=new D.E("Ouvir o art. 5\xba do C\xf3digo Penal",null,null,null,null,null,null,null,null,null,null)
A.ecb=new D.E("Mostrar mais artigos",null,null,null,null,null,null,null,null,null,null)
A.efC=new D.E("Limpar busca",null,null,null,null,null,null,null,null,null,null)
A.egb=new D.E("P\xedlulas em breve",null,A9.wC,null,null,null,null,null,null,null,null)
A.el8=new D.E("Todas as leis",null,null,null,null,null,null,null,null,null,null)
A.elj=new D.E("Nenhuma lei encontrada",null,A1.cI,null,null,null,null,null,null,null,null)
A.fdy=new D.z("voltar-topo-pilulas",y.O)})()};
(a=>{a["7YxhDyGYZ+h3XdwWqNdazDqkKAc="]=a.current})($__dart_deferred_initializers__);