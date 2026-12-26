((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,D,C,N,O,K,E,U,V,W,P,X,L,Y,Z,A_,A0,A1,A2,A3,A4,A5,A6,A7,Q,B={aCA:function aCA(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},aBx:function aBx(d,e){this.c=d
this.a=e},bpT:function bpT(d,e){this.a=d
this.b=e},bpS:function bpS(d,e){this.a=d
this.b=e},
A1(d){var x,w,v=A.rS.h(0,d)
if(v==null)return null
for(x=0;x<13;++x){w=A.abe[x]
if(w.a===v)return w}return null},
etX(d,e){var x
if(e.length===0)return
x=D.I(e,y.r)
C.c.bh(x,new B.e0t())
$.dNc.n(0,d,x)},
a5c(d){var x,w=$.dNc.h(0,d)
if(w!=null)return w
x=y.k
x=D.I(new D.V(A.agw,new B.e00(d),x),x.i("L.E"))
C.c.bh(x,new B.e01())
return x},
eth(d){var x,w,v,u=C.b.q(d),t=D.a5(u.toUpperCase(),"\xba",""),s=D.U("^(\\d[\\d.]*)\\s*-?\\s*([A-Z]+)?$",!0,!1,!1,!1).br(t)
if(s==null)return D.a5(t," ","")
u=s.b
x=u[1]
x.toString
w=D.eV(D.a5(x,".",""),null,null)
v=u[2]
if(v==null)v=""
u=""+w
return v.length===0?u:u+"-"+v},
a5b(d,e){var x,w,v,u,t,s=B.eth(e)
for(x=B.a5c(d),w=x.length,v=0;v<w;++v){u=x[v]
t=u.w
if((t.length===0?""+u.b:t)===s)return u}return null},
eUW(d){var x
if(d==null||d<=0)return"2 min"
x=C.k.a6(d)
return""+C.m.ai(x,60)+" min "+C.b.aP(""+C.m.a2(x,60),2,"0")+" s"},
etA(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=J.S(d),j=k.h(d,"area_id"),i=D.n(j==null?"":j)
j=k.h(d,"artigo")
x=B.eth(D.n(j==null?"":j))
for(w=0;w<100;++w){v=A.agw[w]
if(v.a===i){j=v.w
j=(j.length===0?""+v.b:j)===x}else j=!1
if(j)return v}u=k.h(d,"cornell")
j=D.c9(k.h(d,"numero"))
j=j==null?null:C.k.aa(j)
if(j==null)j=D.eV(C.c.gN(x.split("-")),null,null)
t=k.h(d,"titulo")
t=D.n(t==null?"Artigo "+x:t)
s=B.eUW(D.c9(k.h(d,"duracao_segundos")))
r=k.h(d,"audio_url")
r=D.le(D.n(r==null?"":r))
k=k.h(d,"resumo")
k=D.n(k==null?"":k)
q=D.a([],y.j)
if(y._.b(u))for(p=J.ag(u),o=y.f;p.t();){n=p.gC(p)
if(o.b(n)){m=J.S(n)
l=m.h(n,"pergunta")
l=D.n(l==null?"":l)
m=m.h(n,"resposta")
q.push(new E.au(l,D.n(m==null?"":m)))}}return new B.cv(i,j,t,s,r,q,k,x)},
erq(d){var x=$.dNc.h(0,d)
if(x!=null)return D.dC(x,y.x)
return $.eor.bu(0,d,new B.dUM(d))},
dUN(){var x=0,w=D.m(y.H),v
var $async$dUN=D.i(function(d,e){if(d===1)return D.j(e,w)
for(;;)switch(x){case 0:v=J.ag(A.amI.gc2(A.amI))
case 2:if(!v.t()){x=3
break}x=4
return D.b(B.erq(v.gC(v)),$async$dUN)
case 4:x=2
break
case 3:return D.k(null,w)}})
return D.l($async$dUN,w)},
av4(d){var x,w={}
w.a=d.toLowerCase()
A.d0h.ar(0,new B.e_h(w))
w=w.a
x=D.U("[^a-z0-9]+",!0,!1,!1,!1)
return C.b.q(D.a5(w,x," "))},
f45(d,e){var x,w=y.V,v=new D.V(D.a(B.av4(e).split(" "),w),new B.dYs(),y.F)
if(!v.gU(0).t())return!0
w=D.a([d.b,d.c,d.d],w)
C.c.v(w,d.r)
x=B.av4(C.c.a5(w," "))
return v.cK(0,new B.dYt(x,D.a5(x," ","")))},
f0h(d){var x,w,v=d.a
if(v==="cf88")return"codigos"
x=d.e
if(x==="constituicao")return"constituicoes-antigas"
if(x==="codigo")return"codigos"
if(x==="oab")return"oab"
if(x==="estatuto"||C.b.S(d.b,"Estatuto"))return"estatutos"
if(C.Ti.k(0,v))return"leis-penais"
w=d.d
x=D.U("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(x.b.test(w))return"complementares"
if(C.b.S(w,"Decreto-Lei"))return"decretos-leis"
x=D.U("^Decreto\\b",!0,!1,!1,!1)
if(x.b.test(w))return"decretos"
if(!C.b.k(w,"Medida Provis\xf3ria")){x=D.U("^MP\\b",!0,!1,!1,!1)
x=x.b.test(w)}else x=!0
if(x)return"medidas-provisorias"
if(C.Tk.k(0,v))return"leis-especiais"
return"ordinarias"},
a54(d){var x=y.u,w=D.I(new D.V(A.a8J,new B.dYw(d),x),x.i("L.E"))
return w},
eUB(d){var x,w,v
if(d==null)x=null
else{w=J.a0(d)
w=D.a5(w,"#","")
x=w}if(x==null)x=""
v=D.bb(x,16)
if(v==null||x.length!==6)return K.LZ
return D.dA((v|4278190080)>>>0)},
e5X(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l="pilula_id"
if(!y.f.b(d))return m
x=new B.bCv(d)
if(J.aq(x.$1(l))===0)return m
w=J.S(d)
v=w.h(d,"criado_em")
if(v==null)v=w.h(d,"ultimo_acesso_em")
u=x.$1(l)
t=x.$1("lei_id")
s=x.$1("lei_nome")
r=x.$1("artigo_numero")
q=x.$1("artigo_rotulo")
x=x.$1("titulo")
p=B.eUB(w.h(d,"cor"))
o=w.h(d,"duracao")
o=o==null?m:J.a0(o)
w=w.h(d,"audio_url")
w=w==null?m:J.a0(w)
n=v==null?m:J.a0(v)
return new B.lW(u,t,s,r,q,x,p,o,w,D.ej(n==null?"":n))},
eNv(d){return new B.LR(d,null)},
dMm(d,e,f,g,h,i,j,k){return D.af(d,!1).al(D.bn(new B.dMr(e,k,g,h,f,i,j),new D.fB("atalho-"+e,null),y.H))},
eYs(d){var x,w,v=D.U("\\d+",!0,!1,!1,!1).hd(0,d)
v=D.eU(v,new B.dR6(),D.N(v).i("L.E"),y.S)
x=D.I(v,D.N(v).i("L.E"))
v=x.length
if(v===0)return 0
if(C.b.k(d,"h")){v=C.c.gN(x)
w=x.length>1?x[1]*60:0
return v*3600+w}if(v===1)return C.c.gN(x)
return C.c.gN(x)*60+x[1]},
b5x(d){var x,w,v,u
if(d<60)return""+d+" s"
x=C.k.a6(d/60)
if(x<60)return""+x+" min"
w=C.m.ai(x,60)
v=C.m.a2(x,60)
u=""+w
return v===0?u+" h":u+" h "+C.b.aP(C.m.p(v),2,"0")+" min"},
epW(d){var x,w,v,u,t,s
for(x=d.toLowerCase().split(""),w=x.length,v=0,u="";v<w;++v){t=x[v]
s=C.o_.h(0,t)
u+=s==null?t:s}return u.charCodeAt(0)==0?u:u},
UA:function UA(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
b08:function b08(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cVA:function cVA(d){this.a=d},
cVB:function cVB(d){this.a=d},
cVN:function cVN(d){this.a=d},
cVp:function cVp(d,e){this.a=d
this.b=e},
cVC:function cVC(d){this.a=d},
cVq:function cVq(d){this.a=d},
cVP:function cVP(d,e){this.a=d
this.b=e},
cVo:function cVo(d,e){this.a=d
this.b=e},
bS:function bS(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cE:function cE(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
oM:function oM(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cv:function cv(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
e0t:function e0t(){},
e00:function e00(d){this.a=d},
e01:function e01(){},
dUM:function dUM(d){this.a=d},
e_h:function e_h(d){this.a=d},
dYs:function dYs(){},
dYt:function dYt(d,e){this.a=d
this.b=e},
dYw:function dYw(d){this.a=d},
oR:function oR(d,e){this.a=d
this.b=e},
lW:function lW(d,e,f,g,h,i,j,k,l,m){var _=this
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
bCv:function bCv(d){this.a=d},
bCw:function bCw(){},
bCA:function bCA(d){this.a=d},
bCx:function bCx(){},
bCy:function bCy(d){this.a=d},
bCz:function bCz(d){this.a=d},
bCB:function bCB(d){this.a=d},
uj:function uj(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
LR:function LR(d,e){this.e=d
this.a=e},
aq6:function aq6(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=$
_.x=""
_.y=null
_.z=""
_.Q=60
_.as=h
_.at=!1
_.ax=i
_.ay=j
_.c=_.a=_.cy=_.cx=_.CW=_.ch=null},
duN:function duN(d){this.a=d},
duM:function duM(){},
dud:function dud(d,e){this.a=d
this.b=e},
due:function due(d,e){this.a=d
this.b=e},
du8:function du8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
duw:function duw(d){this.a=d},
du5:function du5(d){this.a=d},
du6:function du6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
duI:function duI(d){this.a=d},
duJ:function duJ(d){this.a=d},
duH:function duH(d,e){this.a=d
this.b=e},
du4:function du4(d){this.a=d},
du3:function du3(d,e){this.a=d
this.b=e},
dtX:function dtX(d,e){this.a=d
this.b=e},
dtW:function dtW(d,e){this.a=d
this.b=e},
dtV:function dtV(){},
dtY:function dtY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dtZ:function dtZ(d,e){this.a=d
this.b=e},
duc:function duc(){},
duK:function duK(d){this.a=d},
du7:function du7(d,e){this.a=d
this.b=e},
du9:function du9(d,e){this.a=d
this.b=e},
dua:function dua(d){this.a=d},
duL:function duL(d){this.a=d},
duE:function duE(d){this.a=d},
duF:function duF(d){this.a=d},
duG:function duG(d){this.a=d},
duD:function duD(d){this.a=d},
dtL:function dtL(d,e){this.a=d
this.b=e},
dtM:function dtM(d,e){this.a=d
this.b=e},
dtN:function dtN(d,e){this.a=d
this.b=e},
dtO:function dtO(){},
dtP:function dtP(){},
dtQ:function dtQ(){},
dtR:function dtR(){},
dtS:function dtS(d){this.a=d},
dtT:function dtT(d){this.a=d},
dtU:function dtU(d){this.a=d},
du1:function du1(d,e,f){this.a=d
this.b=e
this.c=f},
du_:function du_(d){this.a=d},
du0:function du0(d,e){this.a=d
this.b=e},
dun:function dun(d){this.a=d},
duo:function duo(d){this.a=d},
dup:function dup(d){this.a=d},
duq:function duq(d){this.a=d},
dur:function dur(d,e){this.a=d
this.b=e},
dus:function dus(d){this.a=d},
dut:function dut(d,e){this.a=d
this.b=e},
duv:function duv(d){this.a=d},
dul:function dul(){},
duu:function duu(d){this.a=d},
dum:function dum(d){this.a=d},
duy:function duy(d,e,f){this.a=d
this.b=e
this.c=f},
dux:function dux(d,e,f){this.a=d
this.b=e
this.c=f},
duh:function duh(d,e){this.a=d
this.b=e},
duj:function duj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
dui:function dui(d,e){this.a=d
this.b=e},
dug:function dug(d,e){this.a=d
this.b=e},
duk:function duk(d){this.a=d},
duf:function duf(d){this.a=d},
duB:function duB(d){this.a=d},
duC:function duC(d,e){this.a=d
this.b=e},
du2:function du2(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
duz:function duz(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
duA:function duA(d,e){this.a=d
this.b=e},
dMr:function dMr(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dR6:function dR6(){},
aNh:function aNh(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
c62:function c62(){},
a42:function a42(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
dos:function dos(){}},A,A8,A9,F,I,R,Aa,Ab,Ac,Ad,Ae,Af,Ag,Ah,S,Ai,Aj,Ak,T,Al,Am,An,Ao,Ap,M,Aq,Ar,As,At,G,Au,Av,Aw,H,Ax,Ay,Az,AA,AB,AC
J=c[1]
D=c[0]
C=c[2]
N=c[174]
O=c[271]
K=c[449]
E=c[125]
U=c[267]
V=c[455]
W=c[494]
P=c[88]
X=c[221]
L=c[254]
Y=c[263]
Z=c[889]
A_=c[364]
A0=c[967]
A1=c[245]
A2=c[262]
A3=c[451]
A4=c[470]
A5=c[198]
A6=c[715]
A7=c[447]
Q=c[760]
B=a.updateHolder(c[23],B)
A=c[966]
A8=c[531]
A9=c[875]
F=c[209]
I=c[434]
R=c[151]
Aa=c[965]
Ab=c[472]
Ac=c[720]
Ad=c[717]
Ae=c[936]
Af=c[310]
Ag=c[490]
Ah=c[820]
S=c[721]
Ai=c[444]
Aj=c[518]
Ak=c[343]
T=c[489]
Al=c[933]
Am=c[507]
An=c[615]
Ao=c[488]
Ap=c[244]
M=c[280]
Aq=c[235]
Ar=c[216]
As=c[544]
At=c[171]
G=c[220]
Au=c[898]
Av=c[916]
Aw=c[658]
H=c[416]
Ax=c[596]
Ay=c[342]
Az=c[278]
AA=c[268]
AB=c[421]
AC=c[719]
B.aCA.prototype={}
B.aBx.prototype={
A(d){var x,w=D.ad(d,C.X,y.w).w.a.a
if(w>=1024)x=8
else x=w>=640?6:4
return D.d9(new B.bpT(this,x))}}
B.UA.prototype={
J(){return new B.b08(new D.cq(C.aX,$.aA()))},
gaq(){return this.d}}
B.b08.prototype={
m(){var x=this.d
x.a4$=$.aA()
x.Y$=0
this.Z()},
A(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=B.epW(C.b.q(o.e)),l=o.a
if(m.length===0)x=l.w
else{l=l.w
w=D.a2(l).i("V<1>")
x=D.I(new D.V(l,new B.cVA(m),w),w.i("L.E"))}l=o.a
w=l.c
v=y.O
u=y.p
l=D.a([new D.dV(new B.cVB(d),"Voltar",new D.z("voltar-tela-atalho-"+w,v)),C.U,D.am(l.f,l.r,n,n,n,28),C.ah,D.a1(D.d(l.d,n,1,C.x,n,n,C.km,n,n,n),1)],u)
t=o.a.w.length
if(t!==0)l.push(D.d(""+x.length+" de "+t,n,n,n,n,n,Aa.V9,n,n,n))
l=D.F(l,C.i,n,C.d,C.e,0,n)
t=o.a
s=D.d(t.e,n,n,n,n,n,A4.Jd,n,n,n)
r=t.c
t=t.d
q=o.e.length===0?n:D.bd(n,n,n,n,A.buZ,n,new D.z("limpar-busca-tela-atalho-"+r,v),new B.cVC(o),n,n,n,"Limpar busca",n)
p=D.dA(4281217078)
r=D.d5(n,C.u,!1,n,!0,C.t,n,D.d7(),o.d,n,n,n,n,n,2,D.en(n,new D.cb(4,D.r(16),C.A),n,n,n,n,n,n,!0,new D.cb(4,D.r(16),C.A),n,n,n,n,n,p,!0,n,n,n,n,new D.cb(4,D.r(16),new D.av(o.a.r,1,C.D,-1)),n,n,n,n,n,n,n,n,A6.lO,"Buscar em "+t,n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,A.bzv,n,n,n,n,n,n,q,n,n,n,n,n,n),C.E,!0,n,n,!0,n,!1,n,C.aT,n,n,n,new D.z("busca-tela-atalho-"+r,v),n,n,n,n,n,1,n,n,!1,"\u2022",n,new B.cVN(o),n,n,n,!1,n,n,!1,n,!0,n,C.ao,n,n,n,n,n,n,n,n,n,n,n,C.bu,!0,C.ag,n,C.b0,n,C.kj,n,n)
t=x.length
if(t===0){t=o.a
if(t.w.length===0){t=t.x
if(t.length===0)t="Nada aqui ainda."}else t='Nada encontrado para "'+C.b.q(o.e)+'" em '+t.d+". Limpe a busca para ver tudo."
t=new D.B(I.yu,D.d(t,n,n,n,n,n,Ab.B2,C.I,n,n),n)}else t=D.jO(!0,n,n,new B.cVP(o,x),t,n,n,n,I.yt,n,n,C.B)
return D.bD(n,C.L,D.cp(!0,D.aP(new D.b6(C.i8,D.x(D.a([new D.B(I.uF,l,n),new D.B(I.uH,s,n),new D.B(I.uG,r,n),D.a1(t,1)],u),C.n,n,C.d,C.e,0,C.j),n),n,n,n),C.W,!0),n,n,new D.z("tela-atalho-aprenda-audio-"+w,v))}}
B.bS.prototype={}
B.cE.prototype={}
B.oM.prototype={}
B.cv.prototype={
gc_B(){var x=this,w=x.w,v=w.length===0
if(C.b.k(v?""+x.b:w,"-"))w="Art. "+(v?""+x.b:w)
else{w=x.b
v="Art. "+w
w=w<=9?v+"\xba":v}return w},
gaq(){return this.c},
gdz(){return this.d}}
B.oR.prototype={}
B.lW.prototype={
a7x(d){var x=this
return new B.lW(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,d)},
azQ(){var x=this
return D.a6(["pilula_id",x.a,"lei_id",x.b,"lei_nome",x.c,"artigo_numero",x.d,"artigo_rotulo",x.e,"titulo",x.f,"cor","#"+C.b.aP(C.m.n3(x.r.M()&16777215,16),6,"0").toUpperCase(),"duracao",x.w,"audio_url",x.x],y.N,y.z)},
asS(){var x=D.ci(this.azQ(),y.N,y.z),w=this.y
x.n(0,"criado_em",(w==null?new D.aN(Date.now(),0,!1):w).d4().cd())
return x},
asT(){var x=D.ci(this.azQ(),y.N,y.z),w=this.y
x.n(0,"ultimo_acesso_em",(w==null?new D.aN(Date.now(),0,!1):w).d4().cd())
return x},
gaq(){return this.f},
gdz(){return this.w}}
B.bCw.prototype={
yR(d){return this.bEO(d)},
bEO(d){var x=0,w=D.m(y.d),v,u=2,t=[],s,r,q,p,o
var $async$yR=D.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return D.b(P.auZ(d),$async$yR)
case 7:s=f
if(s==null||s.length===0){q=D.a([],y.s)
v=q
x=1
break}r=C.R.bx(0,s,null)
if(!y._.b(r)){q=D.a([],y.s)
v=q
x=1
break}q=y.K
q=D.I(new D.ed(J.bI(r,B.f5w(),y.X),q),q.i("L.E"))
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
case 6:case 1:return D.k(v,w)
case 2:return D.j(t.at(-1),w)}})
return D.l($async$yR,w)},
CE(d,e,f){return this.bwG(d,e,f)},
bwG(d,e,f){var x=0,w=D.m(y.H),v=1,u=[],t,s,r,q,p,o,n
var $async$CE=D.i(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:v=3
t=D.a([],y.t)
for(r=e.length,q=0;q<e.length;e.length===r||(0,D.J)(e),++q){s=e[q]
p=f?s.asS():s.asT()
J.bf(t,p)}x=6
return D.b(P.Vn(d,C.R.bn(t,null)),$async$CE)
case 6:v=1
x=5
break
case 3:v=2
n=u.pop()
x=5
break
case 2:x=1
break
case 5:return D.k(null,w)
case 1:return D.j(u.at(-1),w)}})
return D.l($async$CE,w)},
gag9(){var x,w
try{x=$.b5().b
x===$&&D.e()
return x}catch(w){return null}},
hg(){var x=0,w=D.m(y.G),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9
var $async$hg=D.i(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b9=J
x=3
return D.b(Az.nf("pilulas_favoritos_excluidos_v1",null,null),$async$hg)
case 3:b2=b9.uh(c1)
b9=J
x=4
return D.b(s.yR("pilulas_favoritos_v1"),$async$hg)
case 4:b3=b9.bM(c1,new B.bCA(b2))
b4=D.I(b3,b3.$ti.i("L.E"))
b5=b4
x=5
return D.b(s.yR("pilulas_recentes_v1"),$async$hg)
case 5:b6=c1
b7=s.gag9()
b3=b7
if(b3==null)a5=null
else{b3=b3.gaO().e.a
a5=b3==null?null:b3.r}r=a5
if(b7==null||r==null){v=new D.a3n(b5,b6)
x=1
break}u=7
b3=b2,b3=D.cd(b3,b3.r,D.N(b3).c),a6=b3.$ti.c
case 10:if(!b3.t()){x=11
break}a7=b3.d
q=a7==null?a6.a(a7):a7
x=12
return D.b(b7.a3("pilulas_favoritos").hv(0).ab("user_id",r.a).ab("pilula_id",q),$async$hg)
case 12:x=10
break
case 11:x=J.aq(b5)!==0?13:14
break
case 13:b3=b7.a3("pilulas_favoritos")
p=D.a([],y.t)
for(a6=b5,a7=a6.length,a8=y.N,a9=y.z,b0=0;b0<a6.length;a6.length===a7||(0,D.J)(a6),++b0){o=a6[b0]
n=D.K(a8,a9)
J.bv(n,"user_id",r.a)
J.em(n,o.asS())
J.bf(p,n)}x=15
return D.b(b3.G2(p,!0,"user_id,pilula_id"),$async$hg)
case 15:case 14:x=J.ch(b6)?16:17
break
case 16:p=b7.a3("pilulas_recentes")
m=D.a([],y.t)
for(n=J.ag(b6),b3=y.N,a6=y.z;n.t();){l=n.gC(n)
k=D.K(b3,a6)
J.bv(k,"user_id",r.a)
J.em(k,l.asT())
J.bf(m,k)}x=18
return D.b(p.G2(m,!0,"user_id,pilula_id"),$async$hg)
case 18:case 17:x=19
return D.b(b7.a3("pilulas_favoritos").iY(0).ab("user_id",r.a).cl(0,"created_at",!1).bH(200),$async$hg)
case 19:j=c1
x=20
return D.b(b7.a3("pilulas_recentes").iY(0).ab("user_id",r.a).cl(0,"ultimo_acesso_em",!1).bH(30),$async$hg)
case 20:i=c1
p=y.s
h=D.a([],p)
for(n=J.ag(j);n.t();){g=n.gC(n)
f=B.e5X(s.bFl(g))
e=null
if(f!=null){e=f
if(!J.mb(b2,e.a))J.bf(h,e)}}d=s.aGN(b5,h)
a0=D.a([],p)
for(p=J.ag(i);p.t();){a1=p.gC(p)
a2=B.e5X(a1)
a3=null
if(a2!=null){a3=a2
J.bf(a0,a3)}}p=s.aGN(b6,a0)
a4=D.bV(p,0,D.cu(30,"count",y.S),D.a2(p).c).bv(0)
x=21
return D.b(s.CE("pilulas_favoritos_v1",d,!0),$async$hg)
case 21:x=22
return D.b(s.CE("pilulas_recentes_v1",a4,!1),$async$hg)
case 22:v=new D.a3n(d,a4)
x=1
break
u=2
x=9
break
case 7:u=6
b8=t.pop()
v=new D.a3n(b5,b6)
x=1
break
x=9
break
case 6:x=2
break
case 9:case 1:return D.k(v,w)
case 2:return D.j(t.at(-1),w)}})
return D.l($async$hg,w)},
bFl(d){var x,w,v,u="criado_em"
if(!y.f.b(d))return C.bN
x=y.N
w=y.z
v=J.d3(d)
w=D.ci(v.mK(d,x,w),x,w)
x=v.h(d,"created_at")
w.n(0,u,x==null?v.h(d,u):x)
return w},
aGN(d,e){var x,w,v,u,t,s,r,q,p,o=y.B,n=D.K(y.N,o)
o=D.I(d,o)
C.c.v(o,e)
x=o.length
w=0
for(;w<o.length;o.length===x||(0,D.J)(o),++w){v=o[w]
u=v.a
t=n.h(0,u)
s=!0
if(t!=null){r=v.y
if(r==null)r=D.du(0,1,1,0,0,0)
q=t.y
if(q==null)q=D.du(0,1,1,0,0,0)
p=r.a
if(p<=q.gdW())s=p===q.gdW()&&r.b>q.giS()}if(s)n.n(0,u,v)}o=n.$ti.i("bs<2>")
o=D.I(new D.bs(n,o),o.i("L.E"))
C.c.bh(o,new B.bCx())
return o},
zH(d){return this.c_4(d)},
c_4(d){var x=0,w=D.m(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$zH=D.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return D.b(s.yR("pilulas_favoritos_v1"),$async$zH)
case 3:k=f
j=J.d3(k)
i=j.aN(k,new B.bCy(d))
h=new D.aN(Date.now(),0,!1)
if(i){j=j.eo(k,new B.bCz(d))
o=D.I(j,j.$ti.i("L.E"))}else{j=D.a([d.a7x(h)],y.s)
C.c.v(j,k)
o=j}x=4
return D.b(s.CE("pilulas_favoritos_v1",o,!0),$async$zH)
case 4:j=d.a
x=5
return D.b(AA.NA("pilulas_favoritos_excluidos_v1",j,i),$async$zH)
case 5:r=s.gag9()
n=r
if(n==null)m=null
else{n=n.gaO().e.a
m=n==null?null:n.r}q=m
x=r!=null&&q!=null?6:7
break
case 6:u=9
x=i?12:14
break
case 12:x=15
return D.b(r.a3("pilulas_favoritos").hv(0).ab("user_id",q.a).ab("pilula_id",j),$async$zH)
case 15:x=13
break
case 14:j=r.a3("pilulas_favoritos")
p=D.K(y.N,y.z)
J.bv(p,"user_id",q.a)
J.em(p,d.a7x(h).asS())
J.bv(p,"created_at",h.d4().cd())
x=16
return D.b(j.G2(p,!0,"user_id,pilula_id"),$async$zH)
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
case 1:return D.k(v,w)
case 2:return D.j(t.at(-1),w)}})
return D.l($async$zH,w)},
FH(d){return this.cfB(d)},
cfB(d){var x=0,w=D.m(y.d),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$FH=D.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=new D.aN(Date.now(),0,!1)
k=D.a([d.a7x(l)],y.s)
i=C.c
h=k
g=J
x=3
return D.b(s.yR("pilulas_recentes_v1"),$async$FH)
case 3:i.v(h,g.bM(f,new B.bCB(d)))
o=D.bV(k,0,D.cu(30,"count",y.S),y.B).bv(0)
x=4
return D.b(s.CE("pilulas_recentes_v1",o,!1),$async$FH)
case 4:r=s.gag9()
k=r
if(k==null)n=null
else{k=k.gaO().e.a
n=k==null?null:k.r}q=n
x=r!=null&&q!=null?5:6
break
case 5:u=8
k=r.a3("pilulas_recentes")
p=D.K(y.N,y.z)
J.bv(p,"user_id",q.a)
J.em(p,d.a7x(l).asT())
x=11
return D.b(k.hC(p,"user_id,pilula_id"),$async$FH)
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
case 1:return D.k(v,w)
case 2:return D.j(t.at(-1),w)}})
return D.l($async$FH,w)}}
B.uj.prototype={
geb(){var x=this
return x.c.length===0&&x.b<=9?"Art. "+x.b+"\xba":"Art. "+x.a}}
B.LR.prototype={
J(){var x=null,w=D.ix(0,!0,x,x)
return new B.aq6(w,new D.cq(C.aX,$.aA()),D.jE(!0,x,!0,!0,x,x,!1),D.jE(!0,x,!0,!0,x,x,!1),A.FT,A.ad5,A.ad5)}}
B.aq6.prototype={
ga3S(){var x=this.w
if(x===$){this.a.toString
x=this.w=new B.bCw()}return x},
gqO(){var x=this.ch
return x==null?this.ch=D.K(y.N,y.T):x},
gaOs(){var x,w,v,u,t=this.y,s=t==null?null:B.A1(t.a)
if(s==null||s.e.length===0)return null
for(t=s.e,x=t.length,w=this.z,v=0;v<x;++v){u=t[v]
if(u.a===w)return u}return C.c.gN(t)},
a1(){var x,w=this
w.a7()
w.a.toString
x=$.cR()
x.aj(0,w.gay4())
w.cy=!0
w.a03()
w.a06()
w.So()
B.dUN().b9(new B.duN(w),y.H)
w.a.toString},
m(){var x,w=this
w.aLB(!0)
x=w.cy
if(x===!0){w.a.toString
x=$.cR()
x.T(0,w.gay4())}w.d.m()
x=w.e
x.a4$=$.aA()
x.Y$=0
w.f.m()
w.r.m()
w.Z()},
CM(d){var x,w
if(N.dWr(d,"",""))return null
for(x=0;x<138;++x){w=A.a8J[x]
if(w.a===d)return w}return null},
a03(){var x=0,w=D.m(y.H),v,u=this,t
var $async$a03=D.i(function(d,e){if(d===1)return D.j(e,w)
for(;;)switch(x){case 0:x=3
return D.b(u.ga3S().hg(),$async$a03)
case 3:t=e
if(u.c==null){x=1
break}u.l(new B.dud(u,t))
case 1:return D.k(v,w)}})
return D.l($async$a03,w)},
a06(){var x=0,w=D.m(y.H),v,u=this,t,s,r,q,p
var $async$a06=D.i(function(d,e){if(d===1)return D.j(e,w)
for(;;)switch(x){case 0:x=3
return D.b(G.rw("pilulas"),$async$a06)
case 3:p=e
if(u.c==null){x=1
break}u.l(new B.due(u,p))
for(t=J.ag(u.ax),s=J.S(p);t.t();){r=t.gC(t).a
q=s.h(p,r)
if((q==null?null:q.c)!==!0)G.jv("pilulas",r,!1,null,!0,null)}case 1:return D.k(v,w)}})
return D.l($async$a06,w)},
bgN(){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null
m.a.toString
x=$.cR()
w=x.gfe()
if(w==null)return
v=w.a
u=v.split(":")
if(u.length!==2)return
t=m.CM(u[0])
s=t==null
r=s?l:B.A1(t.a)
if(s||r==null)return
if(B.a5b(r.a,u[1])==null)return
m.a.toString
s=x.at
q=s==null?l:C.m.ai(s.a,1000)
if(q==null)q=0
if(q<=0)return
p=C.m.K(C.k.a6(C.m.ai(x.as.a,1000)/q*100),0,100)
o=J.w(m.gqO(),v)
x=o==null
v=x?l:o.b
n=v===!0||p>=95
if((x?l:o.a)===p){v=(x?l:o.b)!==n
x=v}else x=!0
if(x)if(m.c!=null)m.l(new B.du8(m,w,p,n,o))
m.bQU()},
aLB(d){var x,w,v,u,t,s,r,q=this
q.a.toString
x=$.cR()
w=x.gfe()
if(w==null)return
v=q.gqO()
u=w.a
t=J.w(v,u)
if(t==null)return
s=q.cx
v=q.CW
r=!1
if(!d)if(v===u)if(s!=null){q.a.toString
if(x.r)if(Math.abs(t.a-s)<5)x=!(t.b&&s<95)
else x=r
else x=r}else x=r
else x=r
else x=r
if(x)return
q.CW=u
x=t.a
q.cx=x
G.jv("pilulas",u,!1,t.b,null,x)},
bQU(){return this.aLB(!1)},
ah7(d){return J.jg(this.ax,new B.duw(d))},
Ja(d){return this.bfX(d)},
bfX(d){var x=0,w=D.m(y.H),v=this,u,t,s,r
var $async$Ja=D.i(function(e,f){if(e===1)return D.j(f,w)
for(;;)switch(x){case 0:r=v.ga3S()
x=2
return D.b(r.zH(d),$async$Ja)
case 2:x=3
return D.b(r.yR("pilulas_favoritos_v1"),$async$Ja)
case 3:u=f
t=J.jg(u,new B.du5(d))
r=d.a
s=J.w(v.gqO(),r)
if(v.c!=null)v.l(new B.du6(v,u,d,s,t))
G.jv("pilulas",r,!1,null,t,null)
return D.k(null,w)}})
return D.l($async$Ja,w)},
ama(d,e,f){var x=d.a,w=e.w,v=w.length===0,u=v?""+e.b:w
if(v)w=""+e.b
return new B.lW(x+":"+u,x,d.b,w,e.gc_B(),e.c,f,e.d,e.e,null)},
bsi(d){return this.ah7(d.a)},
a_3(d){return this.bg9(d)},
bg9(d){var x=0,w=D.m(y.H),v,u=this,t,s,r,q,p
var $async$a_3=D.i(function(e,f){if(e===1)return D.j(f,w)
for(;;)switch(x){case 0:p=d.a.split(":")
if(p.length!==2){x=1
break}t=u.CM(p[0])
s=t==null
r=s?null:B.A1(t.a)
if(s||r==null){x=1
break}q=B.a5b(r.a,p[1])
if(q==null){x=1
break}x=3
return D.b(u.Ja(u.ama(t,q,t.f)),$async$a_3)
case 3:case 1:return D.k(v,w)}})
return D.l($async$a_3,w)},
zx(d,e,f){return this.bVJ(d,e,f)},
bVJ(a0,a1,a2){var x=0,w=D.m(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$zx=D.i(function(a3,a4){if(a3===1)return D.j(a4,w)
for(;;)switch(x){case 0:f=a0.a
e=f+":"
d=a2.w
G.jv("pilulas",e+(d.length===0?""+a2.b:d),!0,null,null,null)
t=B.a5c(a1.a)
s=C.c.kv(t,new B.duI(a2))
d=a0.f
u.ga3S().FH(u.ama(a0,a2,d)).b9(new B.duJ(u),y.H)
u.a.toString
r=$.cR()
q=D.a([],y.I)
for(p=t.length,o=a0.b+" \xb7 P\xedlulas",n=0;n<t.length;t.length===p||(0,D.J)(t),++n){m=t[n]
l=m.w
k=l.length===0
j=k?""+m.b:l
i=k?""+m.b:l
if(D.dn(i,"-",0))i="Art. "+(k?""+m.b:l)
else{i=m.b
h="Art. "+i
i=i<=9?h+"\xba":h}h=C.GU.h(0,f)
if(h==null)h=H.eJ
g=k?""+m.b:l
if(D.dn(g,"-",0))l="Art. "+(k?""+m.b:l)
else{l=m.b
k="Art. "+l
l=l<=9?k+"\xba":k}q.push(new O.jl(e+j,i+" \xb7 "+m.c,o,m.e,d,h,l,m.f,m.r,null,null,null,C.eO,C.et,null,null,null,null,!1,null,null,!1,!0))}r.aZi(q,s<0?0:s)
f=u.c
if(f==null){x=1
break}u.a.toString
e=$.cR()
x=3
return D.b(D.xA(f,u.gaeY(),u.gah8(),e),$async$zx)
case 3:case 1:return D.k(v,w)}})
return D.l($async$zx,w)},
a3G(){var x=0,w=D.m(y.H),v,u=this,t,s,r
var $async$a3G=D.i(function(d,e){if(d===1)return D.j(e,w)
for(;;)switch(x){case 0:t=u.CM("cp")
s=B.A1("cp")
r=B.a5b("penal","5")
if(t==null||s==null||r==null){x=1
break}x=3
return D.b(u.zx(t,s,r),$async$a3G)
case 3:case 1:return D.k(v,w)}})
return D.l($async$a3G,w)},
xY(d){return this.be8(d)},
be8(d){var x=0,w=D.m(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$xY=D.i(function(e,f){if(e===1)return D.j(f,w)
for(;;)switch(x){case 0:m=u.CM(d.b)
if(m==null){x=1
break}t=m.a
s=B.A1(t)
r=s!=null
q=r?B.a5b(s.a,d.d):null
x=r&&q!=null?3:4
break
case 3:x=5
return D.b(u.z3(m),$async$xY)
case 5:x=u.c!=null?6:7
break
case 6:x=8
return D.b(u.zx(m,s,q),$async$xY)
case 8:case 7:x=1
break
case 4:r=d.x
x=r!=null&&r.length!==0?9:10
break
case 9:p=d.a
G.jv("pilulas",p,!0,null,null,null)
u.ga3S().FH(d).b9(new B.du4(u),y.H)
u.a.toString
o=$.cR()
n=d.e
t=C.GU.h(0,t)
if(t==null)t=H.eJ
o.kF(D.a([O.oY(null,null,null,d.r,K.f8,null,null,!1,null,null,t,p,!1,!0,null,null,n,d.c+" \xb7 P\xedlulas",C.et,n+" \xb7 "+d.f,C.eO,null,r)],y.I))
t=u.c
if(t==null){x=1
break}u.a.toString
x=11
return D.b(D.xA(t,u.gaeY(),u.gah8(),o),$async$xY)
case 11:x=1
break
case 10:x=12
return D.b(u.z3(m),$async$xY)
case 12:case 1:return D.k(v,w)}})
return D.l($async$xY,w)},
aJO(d){var x,w,v,u,t,s,r,q,p,o,n=B.A1(d.a)
if(n==null)return A.FT
x=D.a([],y.W)
for(w=B.a5c(n.a),v=w.length,u=0;u<w.length;w.length===v||(0,D.J)(w),++u){t=w[u]
s=t.w
r=s.length===0
q=r?""+t.b:s
p=t.b
o=r?""+p:s
if(D.dn(o,"-",0))s="-"+C.c.gam((r?""+p:s).split("-"))
else s=""
x.push(new B.uj(q,p,s,"",""))}return x},
So(){var x=0,w=D.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$So=D.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if($.e7S){x=1
break}$.e7S=!0
u=3
x=6
return D.b(D.fO(C.mf,null,y.H),$async$So)
case 6:o=J.ag(A.rS.gc2(A.rS))
case 7:if(!o.t()){x=8
break}q=o.gC(o)
if($.dub.W(0,q)){x=7
break}x=9
return D.b(r.P0(q),$async$So)
case 9:p=e
if(J.ch(p))$.dub.n(0,q,p)
x=7
break
case 8:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
$.e7S=!1
x=s.pop()
break
case 5:case 1:return D.k(v,w)
case 2:return D.j(t.at(-1),w)}})
return D.l($async$So,w)},
z3(d){return this.bdQ(d)},
bdQ(d){var x=0,w=D.m(y.H),v,u=this,t,s,r,q,p,o
var $async$z3=D.i(function(e,f){if(e===1)return D.j(f,w)
for(;;)switch(x){case 0:u.f.h8()
u.r.h8()
t=d.a
s=B.A1(t)
r=s!=null
if(r&&!$.dNc.W(0,s.a))B.erq(s.a).b9(new B.dtX(u,d),y.H)
q=$.dub.h(0,t)
p=q==null
u.l(new B.dtY(u,d,s,p?u.aJO(d):q))
if(!r||!p){x=1
break}x=3
return D.b(u.P0(t),$async$z3)
case 3:o=f
if(J.ch(o))$.dub.n(0,t,o)
if(u.c!=null){r=u.y
t=(r==null?null:r.a)!==t}else t=!0
if(t){x=1
break}u.l(new B.dtZ(u,o))
case 1:return D.k(v,w)}})
return D.l($async$z3,w)},
P0(d){return this.bm3(d)},
bm3(d){var x=0,w=D.m(y.D),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$P0=D.i(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:u=4
x=7
return D.b(U.Hv("",d,""),$async$P0)
case 7:s=a1
r=D.K(y.N,y.Z)
q=""
for(i=J.ag(s);i.t();){p=i.gC(i)
h=J.w(p,"numero")
o=C.b.q(D.n(h==null?"":h))
h=J.w(p,"texto")
n=C.b.q(D.n(h==null?"":h))
if(J.aq(o)===0||J.aq(n)===0)continue
h=J.w(p,"capitulo")
m=C.b.q(D.n(h==null?"":h))
if(J.aq(m)!==0)q=m
l=D.U("^(\\d+)(.*)$",!0,!1,!1,!1).br(o)
if(l==null){q=C.c.a5(J.NJ(n,"\n")," \xb7 ")
continue}h=l.b[1]
h.toString
h=D.eV(h,null,null)
g=l.b[2]
g.toString
k=new B.uj(o,h,C.b.q(g),n,q)
j=J.w(r,o)
if(j!=null)h=j.e.length===0&&J.aq(q)!==0
else h=!0
if(h)J.bv(r,o,k)}i=r
h=D.N(i).i("bs<2>")
i=D.I(new D.bs(i,h),h.i("L.E"))
C.c.bh(i,new B.duc())
v=i
x=1
break
u=2
x=6
break
case 4:u=3
e=t.pop()
v=A.FT
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return D.k(v,w)
case 2:return D.j(t.at(-1),w)}})
return D.l($async$P0,w)},
bMi(){var x,w=this
w.f.h8()
w.r.h8()
if(w.y!=null)w.l(new B.duK(w))
else{x=w.c
x.toString
D.af(x,!1).dd()}},
axU(d){this.l(new B.du7(this,d))},
gbhQ(){var x,w=this,v=w.y,u=v==null?null:B.A1(v.a),t=w.gaOs()
if(u==null||t==null)return A.FT
x=B.av4(w.x)
if(x.length!==0){v=J.bM(w.as,new B.du9(u,x))
v=D.I(v,v.$ti.i("L.E"))
return v}v=J.bM(w.as,new B.dua(t))
v=D.I(v,v.$ti.i("L.E"))
return v},
A(d){var x,w,v,u,t,s,r=this,q=null,p=D.ad(d,C.X,y.w).w.a.a
if(p>=1024)x=56
else x=p>=640?32:24
r.a.toString
w=$.cR()
v=r.d
u=r.bKH(d,x)
t=r.y==null?r.bpb(d,x):r.bpa(d,x)
s=y.p
t=M.oc(q,v,q,q,D.a([new M.dm(u,q),new M.dm(D.aP(new D.b6(Q.KM,new D.B(new D.P(x,0,x,0),t,q),q),q,q,q),q),A.dXO],s))
u=Aq.HW("pilulas",K.LZ,320,new B.duL(r),r.ga3Y(),"Digite lei, sigla, artigo ou tema\u2026",v)
v=Ar.a72(A.fn4,K.LZ,96,v)
r.a.toString
return X.bzF(D.bD(q,C.L,new D.aK(C.Q,q,C.Y,C.t,D.a([t,u,v,D.b8(10,D.cp(!0,D.e5B(q,r.gaeY(),r.gah8(),!0,w),C.W,!1),q,q,0,0,q,q)],s),q),q,q,q),w)},
bKH(d,e){var x,w,v,u,t,s,r=this,q=null,p="Digite o n\xfamero do artigo\u2026",o=r.y,n=o==null,m=n?q:B.A1(o.a),l=n?q:o.f
if(l==null)l=C.np
x=!n
if(x&&o.a==="cf88"&&m!=null){n=y.p
return D.aP(new D.b6(Q.KM,new D.B(new D.P(e,D.ad(d,C.bw,y.w).w.r.b+12,e,0),D.x(D.a([D.F(D.a([new D.dV(r.ga3Y(),"Voltar",q),C.U,D.a1(D.x(D.a([D.d(o.b,q,1,C.x,q,q,A.e2L,q,q,q),D.d("P\xedlulas em \xe1udio \xb7 um artigo por vez",q,q,q,q,q,D.ae(q,q,C.f.j(0.6),q,q,q,q,q,q,q,q,12.5,q,q,C.q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q)],n),C.n,q,C.d,C.e,0,C.j),1)],n),C.i,q,C.d,C.e,0,q),C.a8,L.ur(q,q,r.e,l,p,r.r,r.gaxT(),q)],n),C.as,q,C.d,C.e,0,C.j),q),q),q,q,q)}w=n?q:o.b
if(w==null)w="P\xedlulas"
v=x?o.d+" \xb7 P\xedlulas em \xe1udio, um artigo por vez":"Um artigo por vez, em \xe1udio curto, para entender hoje e lembrar amanh\xe3."
u=n?"assets/images/pilulas-painel.webp":"assets/capas-leis-mini/lei-cover-"+At.eru(o.a)+".webp"
n=n?C.lj:l
t=x&&m!=null?p:"Digite lei, sigla, artigo ou tema\u2026"
s=x&&m!=null?"Artigos de "+o.b+" \xb7 busque pelo n\xfamero ou escolha um t\xedtulo":"Busca s\xf3 das P\xedlulas, p\xedlula pronta toca play direto"
x=x?A3.ad6:A1.a4P(new B.duD(r),new B.duE(r),new B.duF(r),new B.duG(r))
return A2.JS(x,r.e,r.f,t,s,"pilulas",l,n,v,u,r.gaxT(),r.ga3Y(),!1,w,"em \xe1udio")},
bMf(d){var x,w,v,u,t=null,s=d.split(":")
if(s.length!==2)return t
x=this.CM(s[0])
w=x==null
v=w?t:B.A1(x.a)
if(w||v==null)return t
u=B.a5b(v.a,s[1])
if(u==null)return t
return new D.aJ(x,v,u)},
ng(d){return this.bcQ(d)},
bcQ(d){var x=0,w=D.m(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$ng=D.i(function(a0,a1){if(a0===1)return D.j(a1,w)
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
return D.b(A5.Rs("pilulas"),$async$ng)
case 9:t=a1
s=u.c
if(s==null){x=1
break}r=D.a([],y.Y)
for(q=J.ag(t);q.t();){p=q.gC(q)
o=J.S(p)
n=u.bMf(D.n(o.h(p,"chave")))
m={}
m.a=null
if(n!=null){m.a=n
l=n.c
k=l.w
j=k.length===0
i=j?""+l.b:k
if(D.dn(i,"-",0))k="Art. "+(j?""+l.b:k)
else{k=l.b
j="Art. "+k
k=k<=9?j+"\xba":j}r.push(new F.eI(k+" \xb7 "+l.c,n.a.b+" \xb7 "+D.n(o.h(p,"aberturas"))+" aberturas \xb7 "+D.n(o.h(p,"pessoas"))+" alunos",C.dY,n.b.d,new B.dtL(m,u)))}}x=10
return D.b(B.dMm(s,"pilulas-em-alta",C.np,"As p\xedlulas mais ouvidas por todos os alunos.",C.dY,r,"Ainda sem p\xedlulas ouvidas registradas. O ranking nasce das ouvidas de verdade.","Em Alta"),$async$ng)
case 10:x=4
break
case 6:s=u.c
s.toString
r=D.a([],y.Y)
for(q=J.ag(u.ax);q.t();){p=q.gC(q)
o=p.e
m=p.f
l=p.w
k=p.c
l=l==null?k:k+" \xb7 "+l
r.push(new F.eI(o+" \xb7 "+m,l,C.dr,p.r,new B.dtM(u,p)))}x=11
return D.b(B.dMm(s,"pilulas-favoritos",C.np,"P\xedlulas que voc\xea guardou com o cora\xe7\xe3o.",C.ci,r,"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma p\xedlula para guardar aqui.","Favoritos"),$async$ng)
case 11:x=4
break
case 7:s=u.c
s.toString
r=D.a([],y.Y)
for(q=J.ag(u.ay);q.t();){p=q.gC(q)
o=p.e
m=p.f
l=p.w
k=p.c
l=l==null?k:k+" \xb7 "+l
r.push(new F.eI(o+" \xb7 "+m,l,H.eJ,p.r,new B.dtN(u,p)))}x=12
return D.b(B.dMm(s,"pilulas-recentes",C.np,"O que voc\xea ouviu por \xfaltimo nas P\xedlulas.",C.e7,r,"Nada ouvido ainda. Comece pelos c\xf3digos principais ou pelo Em Alta.","Recentes"),$async$ng)
case 12:x=4
break
case 8:h=C.c.c1(A.Gn,0,new B.dtO())
s=J.bM(J.hI(u.gqO()),new B.dtP())
g=s.gD(s)
s=J.bM(J.hI(u.gqO()),new B.dtQ())
f=s.gD(s)
e=J.kI(J.hI(u.gqO()),0,new B.dtR())
s=u.c
s.toString
r=g===0?"Ou\xe7a uma p\xedlula at\xe9 95% para concluir a primeira.":"Conclu\xedda \xe9 p\xedlula ouvida at\xe9 95% ou mais."
q=f===0?"P\xedlula come\xe7ada e n\xe3o conclu\xedda aparece aqui.":"Continue de onde parou pelos Recentes."
p=J.aq(u.ax)
o=J.bG(u.ax)?"Toque no cora\xe7\xe3o de uma p\xedlula para guardar.":"P\xedlulas guardadas para ouvir de novo."
m=J.aq(u.ay)
l=J.bG(u.ay)?"O que voc\xea ouvir aparece aqui.":"\xdaltimas p\xedlulas ouvidas."
x=13
return D.b(B.dMm(s,"pilulas-desempenho",C.np,"Seu avan\xe7o nas P\xedlulas, salvo na sua conta.",C.f6,D.a([new F.eI(""+g+" de 6728 p\xedlulas conclu\xeddas",r,AB.hV,null,null),new F.eI(""+f+" em andamento",q,H.eJ,null,new B.dtS(u)),new F.eI(D.n(e)+" aberturas registradas","Plays das p\xedlulas salvos na sua conta.",C.dt,null,null),new F.eI("6728 p\xedlulas prontas","\xc1udio curto de um artigo por vez, nas leis com \xe1rea pronta.",H.eJ,null,null),new F.eI(""+h+" leis no cat\xe1logo","C\xf3digos principais primeiro, depois o Explorar Cat\xe1logo.",C.aU,null,null),new F.eI(""+p+" favoritos",o,C.ci,null,new B.dtT(u)),new F.eI(""+m+" recentes",l,C.e7,null,new B.dtU(u))],y.Y),"","Desempenho"),$async$ng)
case 13:x=4
break
case 4:case 1:return D.k(v,w)}})
return D.l($async$ng,w)},
awV(d,e){var x=this.c
x.toString
D.af(x,!1).al(D.bn(new B.du1(this,d,e),null,y.z))},
akx(d){var x=null,w=D.a([D.v(x,x,C.h,x,x,new D.t(C.o,x,x,D.r(999),x,x,C.l),x,20,x,x,x,x,x,4),C.N,new D.bR(1,C.ap,D.d(d.toUpperCase(),x,x,x,x,x,A.e5U,x,x,x),x)],y.p)
return D.F(w,C.i,x,C.d,C.e,0,x)},
bpb(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null
if(C.b.q(e.x).length!==0){x=D.a([],y.J)
for(w=0;w<10;++w){v=B.a54(A.Gn[w].a)
C.c.v(x,new D.V(v,new B.dun(e),D.a2(v).i("V<1>")))}v=D.a([],y.n)
for(w=0;w<13;++w){u=A.abe[w]
for(t=B.a5c(u.a),s=t.length,r=u.c,q=u.b,p=0;p<t.length;t.length===s||(0,D.J)(t),++p){o=t[p]
n=o.w
m=n.length===0
l=m?""+o.b:n
if(D.dn(l,"-",0))l="Art. "+(m?""+o.b:n)
else{l=o.b
k="Art. "+l
l=l<=9?k+"\xba":k}if(m)n=""+o.b
n=B.av4(l+" "+n+" "+o.c+" "+r+" "+q)
l=B.av4(e.x)
if(D.dn(n,l,0)){n=A.rS.gc0(A.rS)
if(e.CM(n.hi(n,new B.duo(u)).a)!=null){n=A.rS.gc0(A.rS)
n=e.CM(n.hi(n,new B.dup(u)).a)
n.toString
v.push(new D.aJ(n,u,o))}}}}if(x.length===0&&v.length===0){x=D.r(24)
return D.v(d,D.x(D.a([D.am(C.cW,C.f.j(0.4),d,d,d,36),C.z,A.euo,C.aa,D.d("Tente a sigla, o n\xfamero da lei ou outro tema.",d,d,d,d,d,D.ae(d,d,C.f.j(0.55),d,d,d,d,d,d,d,d,14,d,d,d,d,d,!0,d,d,d,d,d,d,d,d),d,d,d),C.J,D.fu(A.eoz,d,new B.duq(e),D.hi(d,d,d,d,d,d,d,d,d,C.f,d,W.pZ,d,d,new D.bl(D.r(999),C.A),d,d,d,d,d))],y.p),C.i,d,C.d,C.e,0,C.j),C.h,d,d,new D.t(C.y,d,d,x,d,d,C.l),d,d,d,d,As.jx,d,d,d)}t=y.p
s=D.a([],t)
if(v.length!==0){r=D.a([e.akx("P\xedlulas prontas, toque para ouvir"),C.z],t)
for(q=v.length,n=y.O,w=0;w<v.length;v.length===q||(0,D.J)(v),++w){m={}
l=v[w]
m.a=m.b=m.c=null
j=m.c=l.a
m.b=l.b
o=m.a=l.c
l=o.w
k=l.length===0
i=k?""+o.b:l
h=k?""+o.b:l
if(D.dn(h,"-",0))l="Art. "+(k?""+o.b:l)
else{l=o.b
k="Art. "+l
l=l<=9?k+"\xba":k}C.c.v(r,D.a([new L.ny(l+" \xb7 "+o.c,j.b+" \xb7 "+o.d,j.f,!0,!1,d,new B.dur(m,e),d,d,d,d,d,new D.z("pilulas-busca-"+j.a+"-"+i,n),d,64,d),C.a_],t))}r.push(C.a8)
C.c.v(s,r)}if(x.length!==0)C.c.v(s,D.a([e.akx("Leis"),C.z,e.bwD(a0,x)],t))
return D.x(s,C.as,d,C.d,C.e,0,C.j)}x=D.a([],y.J)
for(w=0;w<9;++w){g=A.cns[w]
v=B.a54("codigos")
C.c.v(x,new D.V(v,new B.dus(g),D.a2(v).i("V<1>")))}v=e.akx("C\xf3digos principais")
t=D.a([],y.b)
for(s=x.length,w=0;w<x.length;x.length===s||(0,D.J)(x),++w){j=x[w]
r=j.a
q=A.d61.h(0,r)
if(q==null)q=j.b
t.push(new B.aCA(j.c,q,j.f,new B.dut(e,j),r==="cp"))}x=D.a([],y.U)
for(w=0;w<10;++w){f=A.abK[w]
s=A.RC.h(0,f.a)
s.toString
if(B.a54(s).length!==0)x.push(f)}s=D.K(y.N,y.S)
for(w=0;w<10;++w){r=A.abK[w].a
q=A.RC.h(0,r)
q.toString
s.n(0,r,B.a54(q).length)}return D.x(D.a([v,C.J,new B.aBx(t,d),C.ki,new D.IP(new B.duu(e),new B.duv(e),C.np,s,x,d)],y.p),C.as,d,C.d,C.e,0,C.j)},
bo4(d,e,f,g){var x=D.ad(d,C.X,y.w).w.a.a
if(x>=1280)return g
if(x>=768)return f
return e},
aEZ(d,e,f){var x=e.length
return D.og(null,C.E,new D.kT(this.bo4(d,1,2,2),10,10,1,78),new B.duy(this,e,f),x,null,null,C.d6,!0)},
bwD(d,e){return this.aEZ(d,e,null)},
bpa(a9,b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4={},a5=a2.y,a6=a5.a,a7=B.A1(a6),a8=a2.gaOs()
if(a7==null||a8==null){a6=D.r(28)
x=y.p
return D.v(a3,D.x(D.a([A.byi,C.J,A.ep5,C.M,new D.b6(C.oE,D.d("As p\xedlulas de "+a5.b+" ("+a5.d+") est\xe3o em produ\xe7\xe3o, um artigo por vez. Enquanto isso, ou\xe7a o artigo 5\xba do C\xf3digo Penal.",a3,a3,a3,a3,a3,D.ae(a3,a3,C.f.j(0.6),a3,a3,a3,a3,a3,a3,a3,a3,14,a3,a3,a3,a3,1.55,!0,a3,a3,a3,a3,a3,a3,a3,a3),C.I,a3,a3),a3),C.bp,D.cH(C.n1,D.a([Af.dd(A.bA1,a3,A.ej4,a2.gbKn(),D.c_(C.m2,a3,a3,a3,a3,C.f,a3,C.hY,a3,a3,new D.bl(D.r(999),C.A),a3,a3,C.ca)),D.fu(A.eud,a3,a2.ga3Y(),D.hi(a3,a3,a3,a3,a3,a3,a3,a3,a3,C.f,a3,C.hY,a3,a3,new D.bl(D.r(999),C.A),a3,a3,a3,C.ca,a3))],x),C.b1,a3,12,12)],x),C.i,a3,C.d,C.e,0,C.j),C.h,a3,a3,new D.t(C.ur,a3,a3,a6,a3,a3,C.l),a3,a3,a3,a3,V.yv,a3,a3,a3)}w=a2.gbhQ()
v=D.bV(w,0,D.cu(a2.Q,"count",y.S),D.a2(w).c).bv(0)
x=C.b.q(a2.x).length===0
u=B.a5c(a7.a)
t=new D.V(u,new B.duh(a2,a5),D.a2(u).i("V<1>")).gD(0)
a4.a=a4.b=0
for(s=u.length,r=a6+":",q=y.N,p=y.T,o=0,n=0,m=0;o<u.length;u.length===s||(0,D.J)(u),++o,m=i){l=u[o]
k=B.eYs(l.d)
n=a2.ch
if(n==null)n=a2.ch=D.K(q,p)
m=l.w
n=J.w(n,r+(m.length===0?""+l.b:m))
n=n==null?a3:n.a
j=C.m.K(n==null?0:n,0,100)
n=a4.b+=k
i=a4.a+k*j/100
a4.a=i}s=a6==="cf88"
r=s?16:20
q=y.O
n=a2.aHW(a5,a7,u,t,C.k.a6(m),n)
p=a4.b
p=p===0?0:C.k.a6(a4.a/p*100)
m=a5.f
h=D.a([],y.v)
for(g=a7.e,f=g.length,e=a8.a,o=0;o<f;++o){d=g[o]
a0=d.a===e&&x
h.push(new R.Yh(d.b,d.d,a0,new B.dui(a2,d),a3))}g=y.p
s=D.a([new D.a9(a3,r,a3,a3),new B.aNh(a5,n,p,new D.z("pilulas-metas-lei-"+a6,q),new B.duj(a4,a2,a5,a7,u,t),new D.z("pilulas-progresso-lei-"+a6,q)),C.aR,new Y.ox("T\xedtulos",a3,C.k6,m,a3),C.z,new R.agB(h,m,b0,b0,s,a3),C.aR,D.d(!x?"Artigos encontrados":a8.b+" \xb7 "+a8.c,a3,a3,a3,a3,a3,T.dN,a3,a3,a3),C.z],g)
if(a2.at)s.push(A.b9T)
else if(v.length===0){a6=D.r(16)
s.push(D.v(a3,D.d("Nenhum artigo com esse n\xfamero em "+a5.b+". Confira o n\xfamero e tente de novo.",a3,a3,a3,a3,a3,D.ae(a3,a3,C.f.j(0.6),a3,a3,a3,a3,a3,a3,a3,a3,14,a3,a3,a3,a3,a3,!0,a3,a3,a3,a3,a3,a3,a3,a3),a3,a3,a3),C.h,a3,a3,new D.t(C.y,a3,a3,a6,a3,a3,C.l),a3,a3,a3,a3,C.ao,a3,a3,a3))}else for(a1=0;a1<v.length;++a1)C.c.v(s,D.a([a2.bFh(a5,a7,v[a1]),C.M],g))
if(a2.Q<w.length)s.push(D.fu(A.ela,a3,new B.duk(a2),D.hi(a3,a3,C.f.j(0.05),a3,a3,a3,a3,a3,a3,C.f,a3,C.j1,a3,a3,new D.bl(D.r(16),C.A),a3,a3,a3,C.ca,a3)))
return D.x(s,C.as,a3,C.d,C.e,0,C.j)},
aHW(a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4="Ritmo para zerar",a5=a9.length,a6=a5-b0
for(x=a8.e,w=x.length,v=D.a2(a9).i("V<1>"),u=v.i("L.E"),t=0,s=0,r=0,q=0;q<w;++q){p=D.I(new D.V(a9,new B.duB(x[q]),v),u)
if(p.length===0)continue
o=new D.V(p,new B.duC(this,a7),D.a2(p).i("V<1>")).gD(0)
n=p.length
if(o===n)++r
if(s===0||o/n>t/s){s=n
t=o}}m=D.a([],y.C)
x=y.S
v=D.as(x)
for(u=[1,3,5,10,15,25,50,75,100],l=u.length,q=0;q<l;++q){k=u[q]
if(k<a5)v.E(0,k)}if(a5>0)v.E(0,a5)
j=D.I(v,v.$ti.c)
C.c.ek(j)
for(v=j.length,u=""+a5,l="Voc\xea concluiu "+b0+" de "+u+" p\xedlulas desta lei.",i="Escutar todas as "+u+" p\xedlulas",q=0;q<j.length;j.length===v||(0,D.J)(j),++q){k=j[q]
if(k===a5)h=i
else{h=k===1?"p\xedlula":"p\xedlulas"
h="Escutar "+k+" "+h}m.push(new D.ea(["P\xedlulas escutadas",h,l,C.m.K(b0,0,k),k]))}g=C.k.es(b2/60)
v=D.as(x)
for(l=[5,10,15,20,30,45,60,90,120,180,240,360],i=l.length,q=0;q<i;++q){k=l[q]
if(k<g)v.E(0,k)}if(g>0)v.E(0,g)
f=D.I(v,v.$ti.c)
C.c.ek(f)
for(v=f.length,q=0;q<f.length;f.length===v||(0,D.J)(f),++q){k=f[q]
l=k===g
e=l?b2:k*60
l=l?"Escutar o tempo todo da lei, "+B.b5x(b2):"Escutar "+k+" minutos"
m.push(new D.ea(["Minutos escutados",l,B.b5x(b1)+" de "+B.b5x(b2)+" j\xe1 escutados.",C.m.K(b1,0,e),e]))}x=D.as(x)
if(w>0)x.E(0,1)
if(w>2)x.E(0,C.k.es(w/2))
if(w>1)x.E(0,w)
d=D.I(x,x.$ti.c)
C.c.ek(d)
for(x=d.length,v="Termine todas as p\xedlulas de um mesmo t\xedtulo. No t\xedtulo mais perto voc\xea fez "+t+" de "+s+".",l=r>0,i=""+w,h="Fechar todos os "+i+" t\xedtulos",i="Voc\xea j\xe1 fechou "+r+" de "+i+" t\xedtulos.",q=0;q<d.length;d.length===x||(0,D.J)(d),++q){k=d[q]
if(k===w&&k>1)a0=h
else{a0=k===1?"t\xedtulo":"t\xedtulos"
a0="Fechar "+k+" "+a0}a1=l?i:v
m.push(new D.ea(["T\xedtulos fechados",a0,a1,C.m.K(r,0,k),k]))}for(x=[30,14,7,3],w=x.length,v="Faltam "+a6+" p\xedlulas. Ouvindo ",l=a6===0,q=0;q<w;++q){a2=x[q]
a3=l?0:C.k.es(a6/a2)
i=""+a2
h=l?"Lei zerada, nada faltando.":v+a3+" por dia, voc\xea zera em at\xe9 "+i+" dias."
m.push(new D.ea([a4,"Zerar em "+i+" dias",h,b0,a5]))}m.push(new D.ea([a4,"Zerar a lei","Concluir todas as "+u+" p\xedlulas de "+a7.b+".",b0,a5]))
return m},
be3(d,e,f,g,h,i){var x=this.c
x.toString
D.af(x,!1).al(D.bn(new B.du2(this,d,g,f,h,i,e),new D.fB("pilulas-metas-"+d.a,null),y.H))},
bFh(d,e,f){var x,w,v,u,t=this,s=null,r=B.a5b(e.a,f.a),q=r!=null,p=q?t.ama(d,r,d.f):s,o=p==null,n=o?s:J.w(t.gqO(),p.a),m=q?f.geb()+" \xb7 "+r.c:f.geb()
if(q){x=r.d
w=n==null
if((w?s:n.b)===!0)w=" \xb7 Conclu\xedda"
else{w=w?s:n.a
w=(w==null?0:w)>0?" \xb7 "+n.a+"% ouvido":""}w=x+" \xb7 S\xf3 escutar"+w
x=w}else x=""
w=n==null?s:n.a
w=(w==null?0:w)>0?n.a/100:s
v=q?new B.duz(t,d,e,r):s
u=o?s:t.ah7(p.a)
o=o?s:new B.duA(t,p)
return L.p5(64,s,s,!1,d.f,q,u,s,o,v,w,s,x,m,s)}}
B.aNh.prototype={
A(a0){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.d,m=new D.V(n,new B.c62(),D.a2(n).i("V<1>")).gD(0),l=n.length,k=m>=l?l:m+1,j=m<l?n[m].a[1]:"Lei zerada",i=C.f.j(0.05),h=D.r(16),g=y.p,f=D.F(D.a([D.a1(D.d("Suas metas",o,o,o,o,o,Ao.ex,o,o,o),1),D.d(""+p.e+"%",o,o,o,o,o,A.e2k,o,o,o)],g),C.i,o,C.d,C.e,0,o),e=D.d(j,o,1,C.x,o,o,D.ae(o,o,C.f.j(0.65),o,o,o,o,o,o,o,o,13,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),d=D.a([],g)
for(x=y.O,w=p.c.f,v=0;u=n.length,v<u;++v){u=v<m
t=u?D.pF(w):C.f.j(0.08)
s=v===m
r=s?w:C.f.j(0.18)
q=new D.av(r,s?2:1,C.D,-1)
u=u?A.bxv:o
d.push(D.v(o,u,C.h,o,o,new D.t(t,o,new D.br(q,q,q,q),o,o,o,C.af),o,22,new D.z("pilulas-etapa-meta-"+v,x),o,o,o,o,22))}return D.v(o,D.x(D.a([f,C.aa,e,C.z,D.cH(C.aH,d,C.b1,o,6,6),C.z,D.F(D.a([D.a1(D.d("Meta "+k+" de "+u+" \xb7 "+m+" feitas",o,o,o,o,o,D.ae(o,o,C.f.j(0.75),o,o,o,o,o,o,o,o,13,o,o,o,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),1),D.cK(A.dQV,p.f,p.r,D.c_(D.pF(w),o,o,o,o,C.f,o,Au.oc,C.cg,o,new D.bl(D.r(999),C.A),o,o,C.ca))],g),C.i,o,C.d,C.e,0,o)],g),C.n,o,C.d,C.e,0,C.j),C.h,o,o,new D.t(i,o,o,h,o,o,C.l),o,o,o,o,C.bb,o,o,o)}}
B.a42.prototype={
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=p.w,m=new D.V(n,new B.dos(),D.a2(n).i("V<1>")).gD(0),l=D.eS(o,C.L,o,o,o,C.f,o,o,o,o,A.eqJ,o),k=p.c,j=y.p,i=D.a([D.d(k.b,o,o,o,o,o,A.eg_,o,o,o),C.ai,D.d("Voc\xea ouviu "+p.d+" de "+p.e+" p\xedlulas \xb7 "+B.b5x(p.f)+" escutados de "+B.b5x(p.r)+" \xb7 "+m+" de "+n.length+" metas conclu\xeddas",o,o,o,o,o,D.ae(o,o,C.f.j(0.65),o,o,o,o,o,o,o,o,14,o,o,o,o,1.45,!0,o,o,o,o,o,o,o,o),o,o,o),C.aR],j)
for(k=k.f,x=y.c,w=0;w<n.length;++w){v=D.a([],j)
if(w===0||n[w].a[0]!==n[w-1].a[0]){u=D.a([],j)
if(w>0)u.push(C.M)
u.push(D.d(n[w].a[0],o,o,o,o,o,Aw.Vo,o,o,o))
u.push(C.z)
C.c.v(v,u)}u=new D.ao(16,16)
t=n[w].a
s=t[4]
t=D.a([D.am(s>0&&t[3]>=s?Ag.ef:C.rk,k,o,o,o,22),C.ah,new D.aQ(1,C.P,D.d(t[1],o,o,o,o,o,T.dN,o,o,o),o)],j)
s=n[w].a
r=s[4]
if(r>0&&s[3]>=r)t.push(D.d("Conclu\xedda",o,o,o,o,o,new D.u(!0,k,o,o,o,o,13,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o))
t=D.F(t,C.i,o,C.d,C.e,0,o)
s=n[w].a[2]
r=C.f.j(0.65)
s=D.d(s,o,o,o,o,o,new D.u(!0,r,o,o,o,o,14,o,o,o,o,o,1.45,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o)
r=n[w].a
q=r[4]
r=q===0?0:C.k.K(r[3]/q,0,1)
q=new D.ao(999,999)
v.push(D.v(o,D.x(D.a([t,C.M,s,C.z,D.fW(C.f.j(0.12),new D.aD(q,q,q,q),o,o,7,r,new D.fl(k,x))],j),C.n,o,C.d,C.e,0,C.j),C.h,o,o,new D.t(C.y,o,o,new D.aD(u,u,u,u),o,o,C.l),o,o,o,o,C.ad,o,o,o))
v.push(C.z)
C.c.v(i,v)}return D.bD(l,C.L,D.bu(!0,o,i,o,o,Z.Nx,o,o,C.B,!1),o,o,o)}}
var z=a.updateTypes(["C(lW)","C(cv)","C(bS)","C(uj)","p(cv,cv)","~()","bN(O<lW>)","C(fF)","C(eI)","aa<O<cv>>()","p(lW,lW)","C(jl)","aa<~>(jl)","aa<~>()","aa<~>(bS)","~(c)","bN(O<cv>)","p(uj,uj)","p(p,oR)","p(p,fF)","~(bS)","p(bS,bS)","C(oR)","a42(A)","UA(A)","cv(X<c,@>)","lW?(T?)"])
B.bpT.prototype={
$2(d,e){var x=this.b,w=Math.min((e.b-12*(x-1))/x,74),v=this.a
return D.og(null,C.E,new D.kT(x,12,12,1,w*1.04+36),new B.bpS(v,w),v.c.length,null,null,C.d6,!0)},
$S:148}
B.bpS.prototype={
$2(d,e){var x,w,v=null,u=this.a.c[e],t=D.r(16),s=this.b,r=u.c,q=y.a
r=D.a([r,D.eb(r,-0.28)],q)
x=D.r(16)
w=y.p
q=D.a([D.b8(v,D.v(v,v,C.h,v,v,new D.t(v,v,v,A_.Kx,v,new D.aZ(C.aQ,C.aW,C.O,D.a([C.f.j(0.2),C.K],q),v,v),C.l),v,v,v,v,v,v,v,v),s*0.52,v,0,0,0,v),D.aP(new D.B(C.cO,new D.cM(C.aV,C.v,C.h,D.d(u.a,v,1,v,v,v,A.eeg,v,v,v),v),v),v,v,v)],w)
if(u.e)q.push(D.b8(6,D.v(v,A.buw,C.h,v,v,Al.BS,v,20,v,v,v,v,v,20),v,v,v,6,v,v))
return D.aG(!1,t,!0,D.x(D.a([D.v(v,new D.aK(C.Q,v,C.Y,C.t,q,v),C.h,v,v,new D.t(v,v,v,x,A.ce4,new D.aZ(C.aI,C.b2,C.O,r,v,v),C.l),v,s*1.04,v,v,v,v,v,s),C.ai,new D.a9(v,30,D.d(u.b,v,2,C.x,v,v,D.ae(v,v,C.f.j(0.8),v,v,v,v,v,v,v,v,11.5,v,v,C.q,v,1.2,!0,v,v,v,v,v,v,v,v),C.I,v,v),v)],w),C.i,v,C.d,C.e,0,C.j),v,!0,v,v,v,v,v,v,v,v,v,v,v,u.d,v,v,v,v,v,v,v)},
$S:231}
B.cVA.prototype={
$1(d){return C.b.k(B.epW(d.a+" "+d.b),this.a)},
$S:z+8}
B.cVB.prototype={
$0(){return D.af(this.a,!1).dd()},
$S:0}
B.cVN.prototype={
$1(d){var x=this.a
return x.l(new B.cVp(x,d))},
$S:2}
B.cVp.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cVC.prototype={
$0(){var x=this.a
x.d.cm(0,C.bO)
x.l(new B.cVq(x))},
$S:0}
B.cVq.prototype={
$0(){return this.a.e=""},
$S:0}
B.cVP.prototype={
$2(d,e){var x,w=null,v=this.b[e],u=D.dA(4281217078),t=D.r(16),s=D.r(16),r=v.e==null,q=r?w:new B.cVo(d,v),p=v.d
if(p==null)p=this.a.a.r
x=y.p
x=D.a([D.am(v.c,p,w,w,w,26),C.U,D.a1(D.x(D.a([D.d(v.a,w,w,w,w,w,AC.tq,w,w,w),C.aO,D.d(v.b,w,w,w,w,w,Ac.Vg,w,w,w)],x),C.n,w,C.d,C.e,0,C.j),1)],x)
if(!r)x.push(Ad.z1)
return new D.B(C.bm,D.b3(!1,C.H,!0,t,D.aG(!1,s,!0,new D.B(C.bb,D.F(x,C.i,w,C.d,C.e,0,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,q,w,w,w,w,w,w,w),C.h,u,0,w,w,w,w,w,C.T),w)},
$S:85}
B.cVo.prototype={
$0(){D.af(this.a,!1).cb()
this.b.e.$0()},
$S:0}
B.e0t.prototype={
$2(d,e){var x,w=d.b,v=e.b,u=C.m.ad(w,v)
if(u!==0)w=u
else{x=d.w
w=x.length===0?""+w:x
x=e.w
w=C.b.ad(w,x.length===0?""+v:x)}return w},
$S:z+4}
B.e00.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.e01.prototype={
$2(d,e){return C.m.ad(d.b,e.b)},
$S:z+4}
B.dUM.prototype={
$0(){var x=0,w=D.m(y.x),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$$0=D.i(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:u=4
g=r.a
q="pilulas-catalogo-regra652-"+g+".json"
x=7
return D.b(D.Ws(q),$async$$0)
case 7:p=a4
if(p!=null&&!C.bo.gae(p)){o=C.R.bx(0,C.aY.cu(0,p),null)
if(y._.b(o)&&J.ch(o)){n=D.a([],y.A)
for(f=J.ag(o),e=y.f,d=y.N,a0=y.z;f.t();){m=f.gC(f)
if(e.b(m))J.bf(n,B.etA(J.cL(m,d,a0)))}B.etX(g,n)
n=B.a5c(g)
v=n
s=[1]
x=5
break}}n=$.b5().b
n===$&&D.e()
l=n
k=D.a([],y.t)
j=0,n=y.P
case 8:x=11
return D.b(l.a3("pilulas_catalogo").aB(0,"area_id, artigo, numero, titulo, resumo, cornell, duracao_segundos, audio_url, ordem").ab("area_id",g).cl(0,"ordem",!0).iV(j,j+999),$async$$0)
case 11:i=a4
h=J.dB(i,n)
J.em(k,h)
if(J.aq(h)<1000){x=10
break}case 9:j+=1000
x=8
break
case 10:x=J.aq(k)!==0?12:13
break
case 12:x=14
return D.b(D.Wr(q,C.cU.bL(C.R.bn(k,null)),!0),$async$$0)
case 14:n=k
f=D.a2(n).i("ab<1,cv>")
n=D.I(new D.ab(n,B.f5x(),f),f.i("at.E"))
B.etX(g,n)
case 13:s.push(6)
x=5
break
case 4:u=3
a2=t.pop()
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
$.eor.I(0,r.a)
x=s.pop()
break
case 6:v=B.a5c(r.a)
x=1
break
case 1:return D.k(v,w)
case 2:return D.j(t.at(-1),w)}})
return D.l($async$$0,w)},
$S:z+9}
B.e_h.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=D.a5(w,d,e)},
$S:33}
B.dYs.prototype={
$1(d){return d.length!==0},
$S:1}
B.dYt.prototype={
$1(d){return C.b.k(this.a,d)||C.b.k(this.b,d)},
$S:1}
B.dYw.prototype={
$1(d){return!N.dWr(d.a,d.c,"")&&B.f0h(d)===this.a},
$S:z+2}
B.bCv.prototype={
$1(d){var x=J.w(this.a,d)
x=x==null?null:J.a0(x)
return x==null?"":x},
$S:7}
B.bCA.prototype={
$1(d){return!this.a.k(0,d.a)},
$S:z+0}
B.bCx.prototype={
$2(d,e){var x,w=e.y
if(w==null)w=D.du(0,1,1,0,0,0)
x=d.y
return w.ad(0,x==null?D.du(0,1,1,0,0,0):x)},
$S:z+10}
B.bCy.prototype={
$1(d){return d.a===this.a.a},
$S:z+0}
B.bCz.prototype={
$1(d){return d.a!==this.a.a},
$S:z+0}
B.bCB.prototype={
$1(d){return d.a!==this.a.a},
$S:z+0}
B.duN.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.duM())},
$S:24}
B.duM.prototype={
$0(){},
$S:0}
B.dud.prototype={
$0(){var x=this.a,w=this.b
x.ax=w.a
x.ay=w.b},
$S:0}
B.due.prototype={
$0(){return this.a.ch=this.b},
$S:0}
B.du8.prototype={
$0(){var x=this,w=x.a,v=D.ci(w.gqO(),y.N,y.T),u=x.b.a,t=x.e,s=t==null,r=s?null:t.c
if(r==null)r=w.ah7(u)
t=s?null:t.d
if(t==null)t=0
v.n(0,u,new G.fF(x.c,x.d,r,t))
return w.ch=v},
$S:0}
B.duw.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.du5.prototype={
$1(d){return d.a===this.a.a},
$S:z+0}
B.du6.prototype={
$0(){var x,w,v,u,t,s=this,r=s.a
r.ax=s.b
x=D.ci(r.gqO(),y.N,y.T)
w=s.d
v=w==null
u=v?null:w.a
if(u==null)u=0
t=v?null:w.b
w=v?null:w.d
if(w==null)w=0
x.n(0,s.c.a,new G.fF(u,t===!0,s.e,w))
r.ch=x},
$S:0}
B.duI.prototype={
$1(d){var x,w,v=d.w
if(v.length===0)v=""+d.b
x=this.a
w=x.w
return v===(w.length===0?""+x.b:w)},
$S:z+1}
B.duJ.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.duH(x,d))},
$S:z+6}
B.duH.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.du4.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.du3(x,d))},
$S:z+6}
B.du3.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.dtX.prototype={
$1(d){var x,w=this.a
if(w.c!=null){x=w.y
x=x==null?null:x.a
x=x!==this.b.a}else x=!0
if(x)return
w.l(new B.dtW(w,this.b))},
$S:z+16}
B.dtW.prototype={
$0(){var x=this.a
if(J.An(x.as,new B.dtV()))x.as=x.aJO(this.b)},
$S:0}
B.dtV.prototype={
$1(d){return d.d.length===0},
$S:z+3}
B.dtY.prototype={
$0(){var x,w,v=this,u=v.a
u.y=v.b
x=v.c
w=x==null
if(w)x=null
else{x=D.eW(x.e)
x=x==null?null:x.a}u.z=x==null?"":x
u.Q=60
u.x=""
u.e.cm(0,C.bO)
x=v.d
u.as=x
u.at=!w&&J.bG(x)},
$S:0}
B.dtZ.prototype={
$0(){var x=this.b
if(J.ch(x))this.a.as=x
this.a.at=!1},
$S:0}
B.duc.prototype={
$2(d,e){var x=C.m.ad(d.b,e.b)
return!J.D(x,0)?x:C.b.ad(d.c,e.c)},
$S:z+17}
B.duK.prototype={
$0(){var x=this.a
x.y=null
x.x=""
x.e.cm(0,C.bO)},
$S:0}
B.du7.prototype={
$0(){var x,w=this.a,v=this.b
w.x=v
w.Q=60
x=w.y
if(x!=null)v=B.A1(x.a)==null&&C.b.q(v).length!==0
else v=!1
if(v)w.y=null},
$S:0}
B.du9.prototype={
$1(d){var x=B.a5b(this.a.a,d.a),w=d.geb(),v=x==null?null:x.c
if(v==null)v=""
return C.b.k(B.av4(w+" "+v),this.b)},
$S:z+3}
B.dua.prototype={
$1(d){var x=d.b,w=this.a
return x>=w.e&&x<=w.f},
$S:z+3}
B.duL.prototype={
$0(){var x=this.a
return Ap.Ae(x.d,x.f)},
$S:0}
B.duE.prototype={
$0(){return this.a.ng("alta")},
$S:0}
B.duF.prototype={
$0(){return this.a.ng("favoritos")},
$S:0}
B.duG.prototype={
$0(){return this.a.ng("recentes")},
$S:0}
B.duD.prototype={
$0(){return this.a.ng("desempenho")},
$S:0}
B.dtL.prototype={
$0(){var x=this.a.a
return this.b.zx(x.a,x.b,x.c)},
$S:0}
B.dtM.prototype={
$0(){return this.a.xY(this.b)},
$S:0}
B.dtN.prototype={
$0(){return this.a.xY(this.b)},
$S:0}
B.dtO.prototype={
$2(d,e){return d+B.a54(e.a).length},
$S:z+18}
B.dtP.prototype={
$1(d){return d.b},
$S:z+7}
B.dtQ.prototype={
$1(d){return!d.b&&d.a>0},
$S:z+7}
B.dtR.prototype={
$2(d,e){return d+e.d},
$S:z+19}
B.dtS.prototype={
$0(){return this.a.ng("recentes")},
$S:0}
B.dtT.prototype={
$0(){return this.a.ng("favoritos")},
$S:0}
B.dtU.prototype={
$0(){return this.a.ng("recentes")},
$S:0}
B.du1.prototype={
$1(d){var x=null,w=D.ad(d,C.bw,y.w).w,v=D.a1(D.d(this.b,x,1,C.x,x,x,C.wz,x,x,x),1),u=this.c,t=u.length,s=t===1?"lei":"leis",r=y.p
r=D.a([D.F(D.a([new D.dV(new B.du_(d),"Voltar",x),v,D.d(""+t+" "+s,x,x,x,x,x,D.ae(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,12.5,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],r),C.i,x,C.d,C.e,0,x),C.z],r)
if(u.length===0)r.push(new D.B(Ah.ju,D.d("Nenhuma lei nesta categoria no cat\xe1logo.",x,x,x,x,x,D.ae(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),C.I,x,x),x))
else{v=this.a
r.push(v.aEZ(d,u,new B.du0(v,d)))}return D.bD(x,C.L,D.bu(!0,x,r,x,x,new D.P(16,w.r.b+8,16,28),x,x,C.B,!1),x,x,x)},
$S:196}
B.du_.prototype={
$0(){return D.af(this.a,!1).dd()},
$S:0}
B.du0.prototype={
$1(d){D.af(this.b,!1).cb()
this.a.z3(d)},
$S:z+20}
B.dun.prototype={
$1(d){return B.f45(d,this.a.x)},
$S:z+2}
B.duo.prototype={
$1(d){return d.b===this.a.a},
$S:301}
B.dup.prototype={
$1(d){return d.b===this.a.a},
$S:301}
B.duq.prototype={
$0(){var x=this.a
x.e.cm(0,C.bO)
x.axU("")},
$S:0}
B.dur.prototype={
$0(){var x=this.a
return this.b.zx(x.c,x.b,x.a)},
$S:0}
B.dus.prototype={
$1(d){return d.a===this.a},
$S:z+2}
B.dut.prototype={
$0(){return this.a.z3(this.b)},
$S:0}
B.duv.prototype={
$0(){var x,w=D.a([],y.J)
for(x=0;x<10;++x)C.c.v(w,B.a54(A.Gn[x].a))
C.c.bh(w,new B.dul())
this.a.awV("Todas as leis",w)},
$S:0}
B.dul.prototype={
$2(d,e){return C.b.ad(d.b,e.b)},
$S:z+21}
B.duu.prototype={
$1(d){var x=C.c.hi(A.Gn,new B.dum(d))
this.a.awV(x.b,B.a54(x.a))},
$S:232}
B.dum.prototype={
$1(d){return d.a===A.RC.h(0,this.a.a)},
$S:z+22}
B.duy.prototype={
$2(d,e){var x=null,w=this.b[e],v=D.r(16),u=D.r(16),t=C.GU.h(0,w.a),s=y.p
return D.b3(!1,C.H,!0,x,D.aG(!1,v,!0,D.v(x,D.F(D.a([D.am(t==null?C.k6:t,C.f_,x,x,x,24),C.U,D.a1(D.x(D.a([D.d(w.b,x,2,C.x,x,x,Av.V4,x,x,x),D.d(w.d,x,1,C.x,x,x,D.ae(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,12,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],s),C.n,x,C.aq,C.e,0,C.j),1),D.am(C.c1,C.f.j(0.35),x,x,x,18)],s),C.i,x,C.d,C.e,0,x),C.h,x,x,new D.t(C.y,x,x,u,x,x,C.l),x,x,x,x,An.nJ,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.dux(this.a,this.c,w),x,x,x,x,x,x,x),C.h,C.K,0,x,x,x,x,x,C.T)},
$S:76}
B.dux.prototype={
$0(){var x=this.b
if(x==null)x=this.a.gbMh()
return x.$1(this.c)},
$S:0}
B.duh.prototype={
$1(d){var x=this.a.gqO(),w=d.w
if(w.length===0)w=""+d.b
w=J.w(x,this.b.a+":"+w)
x=w==null?null:w.b
return x===!0},
$S:z+1}
B.duj.prototype={
$0(){var x=this,w=x.a
return x.b.be3(x.c,x.d,x.e,x.f,C.k.a6(w.a),w.b)},
$S:0}
B.dui.prototype={
$0(){var x=this.a
return x.l(new B.dug(x,this.b))},
$S:0}
B.dug.prototype={
$0(){var x=this.a
x.z=this.b.a
x.x=""
x.e.cm(0,C.bO)
x.Q=60},
$S:0}
B.duk.prototype={
$0(){var x=this.a
return x.l(new B.duf(x))},
$S:0}
B.duf.prototype={
$0(){return this.a.Q+=60},
$S:0}
B.duB.prototype={
$1(d){var x=d.b,w=this.a
return x>=w.e&&x<=w.f},
$S:z+1}
B.duC.prototype={
$1(d){var x=this.a.gqO(),w=d.w
if(w.length===0)w=""+d.b
w=J.w(x,this.b.a+":"+w)
x=w==null?null:w.b
return x===!0},
$S:z+1}
B.du2.prototype={
$1(d){var x=this,w=x.b,v=x.c,u=x.d,t=x.e,s=x.f
return new B.a42(w,v,u.length,t,s,x.a.aHW(w,x.r,u,v,t,s),null)},
$S:z+23}
B.duz.prototype={
$0(){var x=this
return x.a.zx(x.b,x.c,x.d)},
$S:0}
B.duA.prototype={
$0(){return this.a.Ja(this.b)},
$S:0}
B.dMr.prototype={
$1(d){var x=this
return new B.UA(x.a,x.b,x.c,x.d,x.e,x.f,x.r,null)},
$S:z+24}
B.dR6.prototype={
$1(d){var x=d.b[0]
x.toString
return D.eV(x,null,null)},
$S:1465}
B.c62.prototype={
$1(d){var x=d.a,w=x[4]
return w>0&&x[3]>=w},
$S:615}
B.dos.prototype={
$1(d){var x=d.a,w=x[4]
return w>0&&x[3]>=w},
$S:615};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(B,"f5x","etA",25)
x(B,"f5w","e5X",26)
var u
w(u=B.aq6.prototype,"gay4","bgN",5)
v(u,"gah8","bsi",11)
v(u,"gaeY","a_3",12)
w(u,"gbKn","a3G",13)
v(u,"gbMh","z3",14)
w(u,"ga3Y","bMi",5)
v(u,"gaxT","axU",15)})();(function inheritance(){var x=a.inheritMany
x(D.T,[B.aCA,B.bS,B.cE,B.oM,B.cv,B.oR,B.lW,B.bCw,B.uj])
x(D.R,[B.aBx,B.aNh,B.a42])
x(D.co,[B.bpT,B.bpS,B.cVP,B.e0t,B.e01,B.e_h,B.bCx,B.duc,B.dtO,B.dtR,B.dul,B.duy])
x(D.Q,[B.UA,B.LR])
x(D.Z,[B.b08,B.aq6])
x(D.bA,[B.cVA,B.cVN,B.e00,B.dYs,B.dYt,B.dYw,B.bCv,B.bCA,B.bCy,B.bCz,B.bCB,B.duN,B.duw,B.du5,B.duI,B.duJ,B.du4,B.dtX,B.dtV,B.du9,B.dua,B.dtP,B.dtQ,B.du1,B.du0,B.dun,B.duo,B.dup,B.dus,B.duu,B.dum,B.duh,B.duB,B.duC,B.du2,B.dMr,B.dR6,B.c62,B.dos])
x(D.c7,[B.cVB,B.cVp,B.cVC,B.cVq,B.cVo,B.dUM,B.duM,B.dud,B.due,B.du8,B.du6,B.duH,B.du3,B.dtW,B.dtY,B.dtZ,B.duK,B.du7,B.duL,B.duE,B.duF,B.duG,B.duD,B.dtL,B.dtM,B.dtN,B.dtS,B.dtT,B.dtU,B.du_,B.duq,B.dur,B.dut,B.duv,B.dux,B.duj,B.dui,B.dug,B.duk,B.duf,B.duz,B.duA])})()
D.bm(b.typeUniverse,JSON.parse('{"aBx":{"R":[],"h":[]},"UA":{"Q":[],"h":[]},"a42":{"R":[],"h":[]},"b08":{"Z":["UA"]},"LR":{"Q":[],"h":[]},"aq6":{"Z":["LR"]},"aNh":{"R":[],"h":[]}}'))
var y=(function rtii(){var x=D.G
return{c:x("fl<E?>"),Z:x("uj"),l:x("a4<c,c>"),W:x("o<uj>"),a:x("o<E>"),I:x("o<jl>"),U:x("o<jN>"),b:x("o<aCA>"),Y:x("o<eI>"),v:x("o<Yh>"),J:x("o<bS>"),t:x("o<X<c,@>>"),j:x("o<au>"),A:x("o<cv>"),s:x("o<lW>"),n:x("o<+(bS,oM,cv)>"),C:x("o<+(c,c,c,p,p)>"),V:x("o<c>"),E:x("o<cE>"),p:x("o<h>"),D:x("O<uj>"),x:x("O<cv>"),d:x("O<lW>"),_:x("O<@>"),P:x("X<c,@>"),f:x("X<@,@>"),w:x("dc"),r:x("cv"),B:x("lW"),T:x("fF"),G:x("+favoritos,recentes(O<lW>,O<lW>)"),N:x("c"),O:x("z<c>"),u:x("V<bS>"),k:x("V<cv>"),F:x("V<c>"),K:x("ed<lW>"),y:x("C"),z:x("@"),S:x("p"),X:x("lW?"),H:x("~")}})();(function constants(){var x=a.makeConstList
A.fl3=new D.z("pilulas-esqueleto-artigos",y.O)
A.b9T=new L.qZ(8,A.fl3)
A.buw=new D.a7(C.ds,13,C.xQ,null,null,null)
A.buZ=new D.a7(C.cP,null,S.ht,null,null,null)
A.bxv=new D.a7(C.dI,13,C.f,null,null,null)
A.byi=new D.a7(H.eJ,44,C.c_,null,null,null)
A.bzv=new D.a7(C.cW,null,S.ht,null,null,null)
A.bA1=new D.a7(C.ds,18,null,null,null,null)
A.aMG=new D.bt(0,C.am,C.um,C.fC,14)
A.ce4=x([A.aMG],D.G("o<bt>"))
A.bYq=new B.bS("cf88","Constitui\xe7\xe3o Federal de 1988","CF/88","Constitui\xe7\xe3o Cidad\xe3 de 1988","constituicao",C.an,C.acx)
A.bXM=new B.bS("cf1969","Constitui\xe7\xe3o de 1967 (EC 01/1969)","EC 01/69","Constitui\xe7\xe3o da Rep\xfablica com reda\xe7\xe3o da EC n\xba 1/1969","constituicao",C.hv,C.afa)
A.bYz=new B.bS("cf1967","Constitui\xe7\xe3o de 1967","CF/1967","Constitui\xe7\xe3o do Brasil de 1967","constituicao",C.hv,C.aam)
A.bY0=new B.bS("cf1946","Constitui\xe7\xe3o de 1946","CF/1946","Constitui\xe7\xe3o dos Estados Unidos do Brasil de 1946","constituicao",C.ea,C.aa6)
A.bXl=new B.bS("cf1937","Constitui\xe7\xe3o de 1937 (Polaca)","CF/1937","Constitui\xe7\xe3o de 1937 (Estado Novo / Get\xfalio Vargas)","constituicao",C.ea,C.aeN)
A.bXS=new B.bS("cf1934","Constitui\xe7\xe3o de 1934","CF/1934","Constitui\xe7\xe3o dos Estados Unidos do Brasil de 1934","constituicao",C.ic,C.acr)
A.bY2=new B.bS("cf1891","Constitui\xe7\xe3o de 1891","CF/1891","Primeira Constitui\xe7\xe3o Republicana do Brasil","constituicao",C.ic,C.agu)
A.bYf=new B.bS("cf1824","Constitui\xe7\xe3o Imperial de 1824","CF/1824","Constitui\xe7\xe3o Pol\xedtica do Imp\xe9rio do Brasil de 1824","constituicao",C.xI,C.a7_)
A.bYC=new B.bS("cp","C\xf3digo Penal","CP","Decreto-Lei n\xba 2.848/1940","codigo",C.cw,C.a6s)
A.bYo=new B.bS("cc","C\xf3digo Civil","CC","Lei n\xba 10.406/2002","codigo",C.ar,C.a9Y)
A.bYB=new B.bS("cpc","C\xf3digo de Processo Civil","CPC","Lei n\xba 13.105/2015","codigo",C.df,C.aeL)
A.bYp=new B.bS("cpp","C\xf3digo de Processo Penal","CPP","Decreto-Lei n\xba 3.689/1941","codigo",C.ha,C.agc)
A.bZ_=new B.bS("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Lei n\xba 5.172/1966","codigo",C.an,C.a7f)
A.bYX=new B.bS("cdc","C\xf3digo de Defesa do Consumidor","CDC","Lei n\xba 8.078/1990","codigo",C.fe,C.abQ)
A.bYg=new B.bS("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT","Decreto-Lei n\xba 5.452/1943","codigo",C.cF,C.a7z)
A.bXv=new B.bS("ctb","C\xf3digo de Tr\xe2nsito Brasileiro","CTB","Lei n\xba 9.503/1997","codigo",C.cs,C.afW)
A.bXu=new B.bS("ce","C\xf3digo Eleitoral","CE","Lei n\xba 4.737/1965","codigo",C.fu,C.abW)
A.bXi=new B.bS("cpm","C\xf3digo Penal Militar","CPM","Decreto-Lei n\xba 1.001/1969","codigo",C.cZ,C.aaE)
A.bYH=new B.bS("cppm","C\xf3digo de Processo Penal Militar","CPPM","Decreto-Lei n\xba 1.002/1969","codigo",C.eB,C.a7F)
A.bYD=new B.bS("cflor","C\xf3digo Florestal","CF/2012","Lei n\xba 12.651/2012","codigo",C.fu,C.a9B)
A.bYv=new B.bS("ccom","C\xf3digo Comercial","CCom","Lei n\xba 556/1850","codigo",C.un,C.abG)
A.bYa=new B.bS("cba","C\xf3digo Brasileiro de Aeron\xe1utica","CBA","Lei n\xba 7.565/1986","codigo",C.k0,C.afK)
A.bZn=new B.bS("cagua","C\xf3digo de \xc1guas","CAgua","Decreto n\xba 24.643/1934","codigo",C.ft,C.ae2)
A.bXt=new B.bS("cmin","C\xf3digo de Minas","CMin","Decreto-Lei n\xba 227/1967","codigo",C.ud,C.abA)
A.bXC=new B.bS("ctel","C\xf3digo Brasileiro de Telecomunica\xe7\xf5es","CTel","Lei n\xba 4.117/1962","codigo",C.cA,C.a9n)
A.bZ9=new B.bS("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Lei n\xba 8.069/1990","estatuto",C.dd,C.agx)
A.bXV=new B.bS("ei","Estatuto do Idoso","EI","Lei n\xba 10.741/2003","estatuto",C.cF,C.a6S)
A.bYN=new B.bS("epd","Estatuto da Pessoa com Defici\xeancia","PCD","Lei n\xba 13.146/2015","estatuto",C.oX,C.agL)
A.bXy=new B.bS("eir","Estatuto da Igualdade Racial","EIR","Lei n\xba 12.288/2010","estatuto",C.ar,C.agO)
A.bXz=new B.bS("ec","Estatuto da Cidade","EC","Lei n\xba 10.257/2001","estatuto",C.an,C.aa2)
A.bZj=new B.bS("ed","Estatuto do Desarmamento","ED","Lei n\xba 10.826/2003","estatuto",C.cw,C.aga)
A.bXm=new B.bS("eoab","Estatuto da OAB","EOAB","Estatuto da Advocacia e da OAB \xb7 Lei 8.906/94","estatuto",C.bl,C.afB)
A.bXG=new B.bS("et","Estatuto do Torcedor","ET","Lei n\xba 10.671/2003","estatuto",C.fu,C.a9f)
A.bYk=new B.bS("ej","Estatuto da Juventude","EJ","Lei n\xba 12.852/2013","estatuto",C.CD,C.acq)
A.bYh=new B.bS("em","Estatuto dos Militares","EM","Lei n\xba 6.880/1980","estatuto",C.kv,C.aeW)
A.bZ2=new B.bS("eind","Estatuto do \xcdndio","EInd","Lei n\xba 6.001/1973","estatuto",C.ea,C.afk)
A.bYj=new B.bS("eterra","Estatuto da Terra","ETerra","Lei n\xba 4.504/1964","estatuto",C.dS,C.ag6)
A.bXX=new B.bS("emig","Estatuto da Migra\xe7\xe3o","EMig","Lei n\xba 13.445/2017","estatuto",C.ft,C.a8_)
A.bYY=new B.bS("eref","Estatuto do Refugiado","ERef","Lei n\xba 9.474/1997","estatuto",C.cA,C.a8a)
A.bZd=new B.bS("emet","Estatuto da Metr\xf3pole","EMet","Lei n\xba 13.089/2015","estatuto",C.ns,C.aeC)
A.bZi=new B.bS("emus","Estatuto dos Museus","EMus","Lei n\xba 11.904/2009","estatuto",C.bU,C.aaK)
A.bYb=new B.bS("eme","Estatuto Nacional da Microempresa","EME","LC n\xba 123/2006","estatuto",C.kx,C.agQ)
A.bXA=new B.bS("epc","Estatuto da Pessoa com C\xe2ncer","EPC","Lei n\xba 14.238/2021","estatuto",C.cr,C.adU)
A.bZh=new B.bS("lep","Lei de Execu\xe7\xe3o Penal","LEP","Lei n\xba 7.210/1984","lei-especial",C.cZ,C.ael)
A.bYt=new B.bS("lmp","Lei Maria da Penha","LMP","Lei n\xba 11.340/2006","lei-especial",C.cr,C.a63)
A.bXK=new B.bS("ld","Lei de Drogas","LD","Lei n\xba 11.343/2006","lei-especial",C.eB,C.abv)
A.bYW=new B.bS("loc","Lei de Organiza\xe7\xe3o Criminosa","LOC","Lei n\xba 12.850/2013","lei-especial",C.jp,C.a8r)
A.bXP=new B.bS("laa","Lei de Abuso de Autoridade","LAA","Lei n\xba 13.869/2019","lei-especial",C.Cq,C.ah7)
A.bYr=new B.bS("lit","Lei de Intercepta\xe7\xe3o Telef\xf4nica","LIT","Lei n\xba 9.296/1996","lei-especial",C.cA,C.a9v)
A.bXI=new B.bS("l8112","Estatuto dos Servidores Federais","L8112","Lei n\xba 8.112/1990","lei-especial",C.ar,C.aaX)
A.bZl=new B.bS("lia","Lei de Improbidade Administrativa","LIA","Lei n\xba 8.429/1992","lei-especial",C.ar,C.acj)
A.bZ5=new B.bS("nll","Nova Lei de Licita\xe7\xf5es","NLL","Lei n\xba 14.133/2021","lei-especial",C.ar,C.ac2)
A.bYl=new B.bS("lms","Lei do Mandado de Seguran\xe7a","LMS","Lei n\xba 12.016/2009","lei-especial",C.h9,C.ab_)
A.bZg=new B.bS("lacp","Lei da A\xe7\xe3o Civil P\xfablica","LACP","Lei n\xba 7.347/1985","lei-especial",C.mb,C.a6v)
A.bZc=new B.bS("lje","Lei dos Juizados Especiais","LJE","Lei n\xba 9.099/1995","lei-especial",C.jq,C.a8H)
A.bXn=new B.bS("lgpd","Lei Geral de Prote\xe7\xe3o de Dados","LGPD","Lei n\xba 13.709/2018","lei-especial",C.ft,C.aby)
A.bZ4=new B.bS("mci","Marco Civil da Internet","MCI","Lei n\xba 12.965/2014","lei-especial",C.qL,C.agh)
A.bXD=new B.bS("lf","Lei de Fal\xeancias e Recupera\xe7\xe3o","LF","Lei n\xba 11.101/2005","lei-especial",C.un,C.ah1)
A.bYS=new B.bS("la","Lei de Arbitragem","LA","Lei n\xba 9.307/1996","lei-especial",C.oV,C.a8q)
A.bYQ=new B.bS("li","Lei do Inquilinato","LI","Lei n\xba 8.245/1991","lei-especial",C.kx,C.a6t)
A.bYe=new B.bS("lrp","Lei de Registros P\xfablicos","LRP","Lei n\xba 6.015/1973","lei-especial",C.ud,C.a6Y)
A.bYE=new B.bS("loman","Lei Org\xe2nica da Magistratura","LOMAN","LC n\xba 35/1979","lei-especial",C.kv,C.a6j)
A.bZ0=new B.bS("lat","Lei Antiterrorismo","LAT","Lei n\xba 13.260/2016","lei-especial",C.nk,C.abs)
A.bYc=new B.bS("lindb","Lei de Introdu\xe7\xe3o \xe0s Normas do Direito Brasileiro","LINDB","Decreto-Lei n\xba 4.657/1942","lei-especial",C.hs,C.aeR)
A.bYd=new B.bS("lch","Lei de Crimes Hediondos","LCH","Lei n\xba 8.072/1990","lei-especial",C.jp,C.a6Q)
A.bYV=new B.bS("ltort","Lei de Tortura","LTort","Lei n\xba 9.455/1997","lei-especial",C.eZ,C.aaH)
A.bXW=new B.bS("lca","Lei de Crimes Ambientais","LCA","Lei n\xba 9.605/1998","lei-especial",C.LE,C.aeD)
A.bZ7=new B.bS("lrac","Lei de Racismo","LRac","Lei n\xba 7.716/1989","lei-especial",C.ic,C.afP)
A.bZk=new B.bS("llav","Lei de Lavagem de Dinheiro","LLav","Lei n\xba 9.613/1998","lei-especial",C.oQ,C.afR)
A.bYx=new B.bS("lpaf","Lei de Processo Administrativo Federal","LPAF","Lei n\xba 9.784/1999","lei-especial",C.ar,C.aeu)
A.bY8=new B.bS("lrf","Lei de Responsabilidade Fiscal","LRF","LC n\xba 101/2000","lei-especial",C.nl,C.abh)
A.bZm=new B.bS("lai","Lei de Acesso \xe0 Informa\xe7\xe3o","LAI","Lei n\xba 12.527/2011","lei-especial",C.qL,C.afq)
A.bXR=new B.bS("lap","Lei da A\xe7\xe3o Popular","LAP","Lei n\xba 4.717/1965","lei-especial",C.cA,C.adY)
A.bY4=new B.bS("lcp","Lei de Contraven\xe7\xf5es Penais","LCP","Decreto-Lei n\xba 3.688/1941","lei-especial",C.eB,C.aeq)
A.bY6=new B.bS("ldb","Lei de Diretrizes e Bases da Educa\xe7\xe3o","LDB","Lei n\xba 9.394/1996","lei-especial",C.k2,C.agp)
A.bYK=new B.bS("lomp","Lei Org\xe2nica do Minist\xe9rio P\xfablico","LOMP","Lei n\xba 8.625/1993","lei-especial",C.h9,C.afr)
A.bYR=new B.bS("lsa","Lei das Sociedades por A\xe7\xf5es","LSA","Lei n\xba 6.404/1976","lei-especial",C.un,C.abD)
A.bYi=new B.bS("lpi","Lei de Propriedade Industrial","LPI","Lei n\xba 9.279/1996","lei-especial",C.oV,C.agD)
A.bYs=new B.bS("lda","Lei de Direitos Autorais","LDA","Lei n\xba 9.610/1998","lei-especial",C.hv,C.a93)
A.bYF=new B.bS("lace","Lei Anticorrup\xe7\xe3o Empresarial","LACE","Lei n\xba 12.846/2013","lei-especial",C.cZ,C.abC)
A.bYA=new B.bS("lcon","Lei de Concess\xf5es","LCon","Lei n\xba 8.987/1995","lei-especial",C.k0,C.ac0)
A.bY5=new B.bS("lppp","Lei de PPPs","LPPP","Lei n\xba 11.079/2004","lei-especial",C.k2,C.a9t)
A.bY_=new B.bS("lhd","Lei do Habeas Data","LHD","Lei n\xba 9.507/1997","lei-especial",C.mb,C.acX)
A.bZb=new B.bS("lmi","Lei do Mandado de Injun\xe7\xe3o","LMI","Lei n\xba 13.300/2016","lei-especial",C.cA,C.a6L)
A.bYO=new B.bS("lpp","Lei dos Partidos Pol\xedticos","LPP","Lei n\xba 9.096/1995","lei-especial",C.hs,C.af_)
A.bXZ=new B.bS("lele","Lei das Elei\xe7\xf5es","LEle","Lei n\xba 9.504/1997","lei-especial",C.qJ,C.a7P)
A.bYZ=new B.bS("lfl","Lei da Ficha Limpa","LFL","LC n\xba 135/2010","lei-especial",C.jq,C.a8t)
A.bYP=new B.bS("lcsf","Lei de Crimes contra o Sistema Financeiro","LCSF","Lei n\xba 7.492/1986","lei-especial",C.ea,C.a7p)
A.bXx=new B.bS("lpt","Lei de Prote\xe7\xe3o de Testemunhas","LPT","Lei n\xba 9.807/1999","lei-especial",C.kv,C.a6w)
A.bZo=new B.bS("lpsu","Lei de Parcelamento do Solo Urbano","LPSU","Lei n\xba 6.766/1979","lei-especial",C.dS,C.acO)
A.bZ1=new B.bS("lalp","Lei de Aliena\xe7\xe3o Parental","LAlP","Lei n\xba 12.318/2010","lei-especial",C.cr,C.abT)
A.bYw=new B.bS("lalim","Lei de Alimentos","LAlim","Lei n\xba 5.478/1968","lei-especial",C.dd,C.aeh)
A.bYJ=new B.bS("lcade","Lei do CADE / Antitruste","LCADE","Lei n\xba 12.529/2011","lei-especial",C.jX,C.agk)
A.bXw=new B.bS("lsus","Lei do SUS","LSUS","Lei n\xba 8.080/1990","lei-especial",C.jm,C.ae_)
A.bXN=new B.bS("lbio","Lei de Biosseguran\xe7a","LBio","Lei n\xba 11.105/2005","lei-especial",C.qA,C.ah_)
A.bYI=new B.bS("lci","Lei de Crimes Inform\xe1ticos","LCI","Lei n\xba 12.737/2012","lei-especial",C.qL,C.a6T)
A.bY1=new B.bS("line","Lei de Inelegibilidades","LIne","LC n\xba 64/1990","lei-especial",C.cA,C.ae7)
A.bXr=new B.bS("lotcu","Lei Org\xe2nica do TCU","LOTCU","Lei n\xba 8.443/1992","lei-especial",C.oR,C.afz)
A.bZt=new B.bS("lle","Lei de Liberdade Econ\xf4mica","LLE","Lei n\xba 13.874/2019","lei-especial",C.oV,C.a6B)
A.bXU=new B.bS("ces","C\xf3digo de \xc9tica do Servidor P\xfablico","CES","Decreto n\xba 1.171/1994","lei-especial",C.kv,C.a7N)
A.bZr=new B.bS("lmls","Marco Legal das Startups","LMLS","LC n\xba 182/2021","lei-especial",C.kx,C.a7V)
A.bXE=new B.bS("lrt","Reforma Tribut\xe1ria","LRT","LC n\xba 214/2025","lei-especial",C.nl,C.a6b)
A.bXH=new B.bS("lei-desapropriacao","Lei de Desapropria\xe7\xe3o","LDES","Decreto-Lei n\xba 3.365/1941","lei-especial",C.hv,C.a6i)
A.bXB=new B.bS("lei-identificacao-criminal","Lei de Identifica\xe7\xe3o Criminal","LIC","Lei n\xba 12.037/2009","lei-especial",C.qJ,C.ack)
A.bY7=new B.bS("lei-adpf","Lei da ADPF","ADPF","Lei n\xba 9.882/1999","lei-especial",C.bl,C.af1)
A.bXq=new B.bS("lei-adi-adc","Lei da ADI e ADC","ADI/ADC","Lei n\xba 9.868/1999","lei-especial",C.jX,C.a90)
A.bYn=new B.bS("lei-juizados-fazenda","Juizados Especiais da Fazenda P\xfablica","JEFP","Lei n\xba 12.153/2009","lei-especial",C.jq,C.a6H)
A.bY9=new B.bS("lei-juizados-federais","Juizados Especiais Federais","JEF","Lei n\xba 10.259/2001","lei-especial",C.jm,C.agz)
A.bXQ=new B.bS("lei-crimes-responsabilidade","Crimes de Responsabilidade","LCR","Lei n\xba 1.079/1950","lei-especial",C.eB,C.a9L)
A.bXs=new B.bS("lei-crimes-tributario","Crimes contra a Ordem Tribut\xe1ria","LCOT","Lei n\xba 8.137/1990","lei-especial",C.ea,C.acB)
A.bXJ=new B.bS("lei-defensoria","Lei Org\xe2nica da Defensoria P\xfablica","LODP","LC n\xba 80/1994","lei-especial",C.k2,C.a6o)
A.bZa=new B.bS("lei-governo-digital","Lei do Governo Digital","LGD","Lei n\xba 14.129/2021","lei-especial",C.ft,C.a68)
A.bYG=new B.bS("lei-residuos-solidos","Pol\xedtica Nacional de Res\xedduos S\xf3lidos","PNRS","Lei n\xba 12.305/2010","lei-especial",C.fu,C.a97)
A.bZ8=new B.bS("lei-superendividamento","Lei do Superendividamento","LSUPER","Lei n\xba 14.181/2021","lei-especial",C.fe,C.a7y)
A.bXk=new B.bS("lei-greve","Lei de Greve","LGREV","Lei n\xba 7.783/1989","lei-especial",C.cZ,C.a8X)
A.bZp=new B.bS("lei-prisao-temporaria","Lei de Pris\xe3o Tempor\xe1ria","LPTEMP","Lei n\xba 7.960/1989","lei-especial",C.jp,C.ag3)
A.bZq=new B.bS("lei-pacote-anticrime","Pacote Anticrime","PAC","Lei n\xba 13.964/2019","lei-especial",C.eZ,C.ah2)
A.bXT=new B.bS("lei-meio-ambiente","Pol\xedtica Nacional do Meio Ambiente","PNMA","Lei n\xba 6.938/1981","lei-especial",C.qA,C.aca)
A.bZe=new B.bS("lei-recursos-hidricos","Pol\xedtica Nacional de Recursos H\xeddricos","PNRH","Lei n\xba 9.433/1997","lei-especial",C.k0,C.aaD)
A.bZf=new B.bS("lei-mediacao","Lei de Media\xe7\xe3o","LMED","Lei n\xba 13.140/2015","lei-especial",C.h9,C.acD)
A.bXL=new B.bS("lei-execucao-fiscal","Lei de Execu\xe7\xe3o Fiscal","LEF","Lei n\xba 6.830/1980","lei-especial",C.xA,C.a6F)
A.bYM=new B.bS("lei-henry-borel","Lei Henry Borel","LHB","Lei n\xba 14.344/2022","lei-especial",C.cr,C.a7l)
A.bXY=new B.bS("lei-escuta-protegida","Lei da Escuta Protegida","LEPPROT","Lei n\xba 13.431/2017","lei-especial",C.nk,C.abj)
A.bYT=new B.bS("lei-sinase","SINASE","SINASE","Lei n\xba 12.594/2012","lei-especial",C.cF,C.a7K)
A.bY3=new B.bS("lei-oscip","Lei das OSCIP","LOSCIP","Lei n\xba 9.790/1999","lei-especial",C.hs,C.acY)
A.bYU=new B.bS("lbps","Lei de Benef\xedcios da Previd\xeancia","LBPS","Lei n\xba 8.213/1991","previdenciario",C.jm,C.agG)
A.bYm=new B.bS("lcss","Lei do Custeio da Seguridade Social","LCSS","Lei n\xba 8.212/1991","previdenciario",C.jY,C.adZ)
A.bXo=new B.bS("lpc","Lei da Previd\xeancia Complementar","LPC","LC n\xba 109/2001","previdenciario",C.m4,C.aaI)
A.bXp=new B.bS("loas","Lei Org\xe2nica da Assist\xeancia Social","LOAS","Lei n\xba 8.742/1993","previdenciario",C.jm,C.a7Q)
A.bZ6=new B.bS("ced2015","C\xf3digo de \xc9tica e Disciplina da OAB","CED/2015","C\xf3digo de \xc9tica e Disciplina (Resolu\xe7\xe3o 02/2015)","oab",C.cw,C.a9d)
A.bXO=new B.bS("ced1995","C\xf3digo de \xc9tica Hist\xf3rico de 1995","CED/1995","C\xf3digo de \xc9tica e Disciplina da OAB (Hist\xf3rico 1995)","oab",C.cw,C.aeH)
A.bYL=new B.bS("reg_oab","Regulamento Geral da OAB","RG/OAB","Regulamento Geral do Estatuto da Advocacia e da OAB","oab",C.an,C.a7q)
A.bZ3=new B.bS("prov205","Marketing e Publicidade na Internet","PROV. 205/21","Marketing e Publicidade Jur\xeddica na Internet","oab",C.ar,C.adI)
A.bZs=new B.bS("prov188","Investiga\xe7\xe3o Defensiva do Advogado","PROV. 188/18","Regulamenta o Exerc\xedcio da Investiga\xe7\xe3o Defensiva","oab",C.ar,C.ac5)
A.bYy=new B.bS("prov112","Sociedades de Advogados","PROV. 112/06","Sociedades Simples e Unipessoais de Advocacia","oab",C.ar,C.acW)
A.bXj=new B.bS("prov144","Exame de Ordem Unificado","PROV. 144/11","Normas do Exame de Ordem Unificado Nacional","oab",C.ar,C.acI)
A.bXF=new B.bS("res02","Aprova\xe7\xe3o do C\xf3digo de \xc9tica","RES. 02/15","Aprova o C\xf3digo de \xc9tica e Disciplina da OAB","oab",C.cF,C.a7c)
A.bYu=new B.bS("res01","Regimento Interno do CFOAB","RES. 01/11","Regimento Interno do Conselho Federal da OAB","oab",C.cF,C.a66)
A.a8J=x([A.bYq,A.bXM,A.bYz,A.bY0,A.bXl,A.bXS,A.bY2,A.bYf,A.bYC,A.bYo,A.bYB,A.bYp,A.bZ_,A.bYX,A.bYg,A.bXv,A.bXu,A.bXi,A.bYH,A.bYD,A.bYv,A.bYa,A.bZn,A.bXt,A.bXC,A.bZ9,A.bXV,A.bYN,A.bXy,A.bXz,A.bZj,A.bXm,A.bXG,A.bYk,A.bYh,A.bZ2,A.bYj,A.bXX,A.bYY,A.bZd,A.bZi,A.bYb,A.bXA,A.bZh,A.bYt,A.bXK,A.bYW,A.bXP,A.bYr,A.bXI,A.bZl,A.bZ5,A.bYl,A.bZg,A.bZc,A.bXn,A.bZ4,A.bXD,A.bYS,A.bYQ,A.bYe,A.bYE,A.bZ0,A.bYc,A.bYd,A.bYV,A.bXW,A.bZ7,A.bZk,A.bYx,A.bY8,A.bZm,A.bXR,A.bY4,A.bY6,A.bYK,A.bYR,A.bYi,A.bYs,A.bYF,A.bYA,A.bY5,A.bY_,A.bZb,A.bYO,A.bXZ,A.bYZ,A.bYP,A.bXx,A.bZo,A.bZ1,A.bYw,A.bYJ,A.bXw,A.bXN,A.bYI,A.bY1,A.bXr,A.bZt,A.bXU,A.bZr,A.bXE,A.bXH,A.bXB,A.bY7,A.bXq,A.bYn,A.bY9,A.bXQ,A.bXs,A.bXJ,A.bZa,A.bYG,A.bZ8,A.bXk,A.bZp,A.bZq,A.bXT,A.bZe,A.bZf,A.bXL,A.bYM,A.bXY,A.bYT,A.bY3,A.bYU,A.bYm,A.bXo,A.bXp,A.bZ6,A.bXO,A.bYL,A.bZ3,A.bZs,A.bYy,A.bXj,A.bXF,A.bYu],y.J)
A.cns=x(["cf88","cp","cc","cpc","cpp","clt","ctn","cdc","ctb"],y.V)
A.ezE=new B.cE("pg-i","T\xedtulo I","Da aplica\xe7\xe3o da lei penal","Arts. 1\xba a 12",1,12)
A.ezn=new B.cE("pg-ii","T\xedtulo II","Do crime","Arts. 13 a 25",13,25)
A.eye=new B.cE("pg-iii","T\xedtulo III","Da imputabilidade penal","Arts. 26 a 28",26,28)
A.ezY=new B.cE("pg-iv","T\xedtulo IV","Do concurso de pessoas","Arts. 29 a 31",29,31)
A.eyb=new B.cE("pg-v","T\xedtulo V","Das penas","Arts. 32 a 95",32,95)
A.ez3=new B.cE("pg-vi","T\xedtulo VI","Das medidas de seguran\xe7a","Arts. 96 a 99",96,99)
A.eyR=new B.cE("pg-vii","T\xedtulo VII","Da a\xe7\xe3o penal","Arts. 100 a 106",100,106)
A.ezI=new B.cE("pg-viii","T\xedtulo VIII","Da extin\xe7\xe3o da punibilidade","Arts. 107 a 120",107,120)
A.eyh=new B.cE("pe-i","T\xedtulo I","Dos crimes contra a pessoa","Arts. 121 a 154-B",121,154)
A.eyp=new B.cE("pe-ii","T\xedtulo II","Dos crimes contra o patrim\xf4nio","Arts. 155 a 183-A",155,183)
A.eyY=new B.cE("pe-iii","T\xedtulo III","Dos crimes contra a propriedade imaterial","Arts. 184 a 196",184,196)
A.ezM=new B.cE("pe-iv","T\xedtulo IV","Dos crimes contra a organiza\xe7\xe3o do trabalho","Arts. 197 a 207",197,207)
A.eyq=new B.cE("pe-v","T\xedtulo V","Dos crimes contra o sentimento religioso e contra o respeito aos mortos","Arts. 208 a 212",208,212)
A.eyo=new B.cE("pe-vi","T\xedtulo VI","Dos crimes contra a dignidade sexual","Arts. 213 a 234-C",213,234)
A.eyr=new B.cE("pe-vii","T\xedtulo VII","Dos crimes contra a fam\xedlia","Arts. 235 a 249",235,249)
A.ezP=new B.cE("pe-viii","T\xedtulo VIII","Dos crimes contra a incolumidade p\xfablica","Arts. 250 a 285",250,285)
A.eyZ=new B.cE("pe-ix","T\xedtulo IX","Dos crimes contra a paz p\xfablica","Arts. 286 a 288-A",286,288)
A.eyD=new B.cE("pe-x","T\xedtulo X","Dos crimes contra a f\xe9 p\xfablica","Arts. 289 a 311-A",289,311)
A.ezH=new B.cE("pe-xi","T\xedtulo XI","Dos crimes contra a administra\xe7\xe3o p\xfablica","Arts. 312 a 359-H",312,359)
A.ezR=new B.cE("pe-xii","T\xedtulo XII","Dos crimes contra o Estado Democr\xe1tico de Direito","Arts. 359-I a 359-U",359,359)
A.ezC=new B.cE("pe-finais","Disposi\xe7\xf5es Finais","Disposi\xe7\xf5es finais","Arts. 360 a 361",360,361)
A.cdD=x([A.ezE,A.ezn,A.eye,A.ezY,A.eyb,A.ez3,A.eyR,A.ezI,A.eyh,A.eyp,A.eyY,A.ezM,A.eyq,A.eyo,A.eyr,A.ezP,A.eyZ,A.eyD,A.ezH,A.ezR,A.ezC],y.E)
A.aEf=new B.oM("penal","Direito Penal","C\xf3digo Penal",C.m2,A.cdD)
A.ezw=new B.cE("cc-i","T\xedtulo I","Das pessoas naturais","Arts. 1\xba a 39",1,39)
A.ezS=new B.cE("cc-ii","T\xedtulo II","Das pessoas jur\xeddicas","Arts. 40\xba a 69",40,69)
A.eyC=new B.cE("cc-iii","T\xedtulo III","Do domic\xedlio","Arts. 70\xba a 78",70,78)
A.ez2=new B.cE("cc-bens","T\xedtulo \xfanico","Das diferentes classes de bens","Arts. 79\xba a 103",79,103)
A.eyS=new B.cE("cc-negocio","T\xedtulo I","Do neg\xf3cio jur\xeddico","Arts. 104\xba a 184",104,184)
A.eyf=new B.cE("cc-licitos","T\xedtulo II","Dos atos jur\xeddicos l\xedcitos","Art. 185\xba",185,185)
A.ez_=new B.cE("cc-ilicitos","T\xedtulo III","Dos atos il\xedcitos","Arts. 186\xba a 188",186,188)
A.eyE=new B.cE("cc-prescricao","T\xedtulo IV","Da prescri\xe7\xe3o e da decad\xeancia","Arts. 189\xba a 211",189,211)
A.eze=new B.cE("cc-prova","T\xedtulo V","Da prova","Arts. 212\xba a 232",212,232)
A.eyJ=new B.cE("cc-obrigacoes","T\xedtulo I","Das modalidades das obriga\xe7\xf5es","Arts. 233\xba a 285",233,285)
A.eyj=new B.cE("cc-transmissao","T\xedtulo II","Da transmiss\xe3o das obriga\xe7\xf5es","Arts. 286\xba a 303",286,303)
A.ezT=new B.cE("cc-adimplemento","T\xedtulo III","Do adimplemento e extin\xe7\xe3o das obriga\xe7\xf5es","Arts. 304\xba a 388",304,388)
A.ezl=new B.cE("cc-inadimplemento","T\xedtulo IV","Do inadimplemento das obriga\xe7\xf5es","Arts. 389\xba a 420",389,420)
A.eyy=new B.cE("cc-contratos-geral","T\xedtulo V","Dos contratos em geral","Arts. 421\xba a 480",421,480)
A.ezo=new B.cE("cc-contratos","T\xedtulo VI","Das v\xe1rias esp\xe9cies de contratos","Arts. 481\xba a 853",481,853)
A.ezK=new B.cE("cc-unilaterais","T\xedtulo VII","Dos atos unilaterais","Arts. 854\xba a 886",854,886)
A.eyF=new B.cE("cc-credito","T\xedtulo VIII","Dos t\xedtulos de cr\xe9dito","Arts. 887\xba a 926",887,926)
A.eyc=new B.cE("cc-responsabilidade","T\xedtulo IX","Da responsabilidade civil","Arts. 927\xba a 954",927,954)
A.eyK=new B.cE("cc-privilegios","T\xedtulo X","Das prefer\xeancias e privil\xe9gios credit\xf3rios","Arts. 955\xba a 965",955,965)
A.eyG=new B.cE("cc-empresario","T\xedtulo I","Do empres\xe1rio","Arts. 966\xba a 980",966,980)
A.ezN=new B.cE("cc-sociedade","T\xedtulo II","Da sociedade","Arts. 981\xba a 1141",981,1141)
A.eza=new B.cE("cc-estabelecimento","T\xedtulo III","Do estabelecimento","Arts. 1142\xba a 1149",1142,1149)
A.eyQ=new B.cE("cc-complementares","T\xedtulo IV","Dos institutos complementares","Arts. 1150\xba a 1195",1150,1195)
A.eyz=new B.cE("cc-posse","T\xedtulo I","Da posse","Arts. 1196\xba a 1224",1196,1224)
A.ezs=new B.cE("cc-direitos-reais","T\xedtulo II","Dos direitos reais","Arts. 1225\xba a 1227",1225,1227)
A.ezd=new B.cE("cc-propriedade","T\xedtulo III","Da propriedade","Arts. 1228\xba a 1360",1228,1360)
A.ezz=new B.cE("cc-superficie","T\xedtulo IV","Da superf\xedcie","Arts. 1361\xba a 1377",1361,1377)
A.eyP=new B.cE("cc-servidoes","T\xedtulo V","Das servid\xf5es","Arts. 1378\xba a 1389",1378,1389)
A.eyX=new B.cE("cc-usufruto","T\xedtulo VI","Do usufruto","Arts. 1390\xba a 1411",1390,1411)
A.ez6=new B.cE("cc-uso","T\xedtulo VII","Do uso","Arts. 1412\xba a 1416",1412,1416)
A.ez4=new B.cE("cc-habitacao","T\xedtulo VIII","Da habita\xe7\xe3o","Arts. 1417\xba a 1418",1417,1418)
A.ez0=new B.cE("cc-promitente","T\xedtulo IX","Do direito do promitente comprador","Arts. 1419\xba a 1422",1419,1422)
A.eyg=new B.cE("cc-garantias","T\xedtulo X","Do penhor, da hipoteca e da anticrese","Arts. 1423\xba a 1510",1423,1510)
A.ezB=new B.cE("cc-familia-pessoal","T\xedtulo I","Do direito pessoal","Arts. 1511\xba a 1638",1511,1638)
A.eyt=new B.cE("cc-familia-patrimonial","T\xedtulo II","Do direito patrimonial","Arts. 1639\xba a 1722",1639,1722)
A.ezq=new B.cE("cc-uniao","T\xedtulo III","Da uni\xe3o est\xe1vel","Arts. 1723\xba a 1727",1723,1727)
A.eyT=new B.cE("cc-tutela","T\xedtulo IV","Da tutela","Arts. 1728\xba a 1763",1728,1763)
A.ezO=new B.cE("cc-curatela","T\xedtulo V","Da curatela","Arts. 1764\xba a 1783",1764,1783)
A.eyM=new B.cE("cc-sucessao-geral","T\xedtulo I","Da sucess\xe3o em geral","Arts. 1784\xba a 1856",1784,1856)
A.ezZ=new B.cE("cc-sucessao-legitima","T\xedtulo II","Da sucess\xe3o leg\xedtima","Arts. 1857\xba a 1935",1857,1935)
A.ezk=new B.cE("cc-sucessao-testamentaria","T\xedtulo III","Da sucess\xe3o testament\xe1ria","Arts. 1936\xba a 2027",1936,2027)
A.eym=new B.cE("cc-inventario","T\xedtulo IV","Do invent\xe1rio e da partilha","Arts. 2028\xba a 2046",2028,2046)
A.cw2=x([A.ezw,A.ezS,A.eyC,A.ez2,A.eyS,A.eyf,A.ez_,A.eyE,A.eze,A.eyJ,A.eyj,A.ezT,A.ezl,A.eyy,A.ezo,A.ezK,A.eyF,A.eyc,A.eyK,A.eyG,A.ezN,A.eza,A.eyQ,A.eyz,A.ezs,A.ezd,A.ezz,A.eyP,A.eyX,A.ez6,A.ez4,A.ez0,A.eyg,A.ezB,A.eyt,A.ezq,A.eyT,A.ezO,A.eyM,A.ezZ,A.ezk,A.eym],y.E)
A.aE8=new B.oM("civil","Direito Civil","C\xf3digo Civil",C.df,A.cw2)
A.eyH=new B.cE("cf-i","T\xedtulo I","Dos princ\xedpios fundamentais","Arts. 1\xba a 4",1,4)
A.eyO=new B.cE("cf-ii","T\xedtulo II","Dos direitos e garantias fundamentais","Arts. 5\xba a 17",5,17)
A.ez5=new B.cE("cf-iii","T\xedtulo III","Da organiza\xe7\xe3o do Estado","Arts. 18\xba a 43",18,43)
A.ezt=new B.cE("cf-iv","T\xedtulo IV","Da organiza\xe7\xe3o dos Poderes","Arts. 44\xba a 135",44,135)
A.ezU=new B.cE("cf-v","T\xedtulo V","Da defesa do Estado e das institui\xe7\xf5es democr\xe1ticas","Arts. 136\xba a 144",136,144)
A.ezh=new B.cE("cf-vi","T\xedtulo VI","Da tributa\xe7\xe3o e do or\xe7amento","Arts. 145\xba a 169",145,169)
A.eyW=new B.cE("cf-vii","T\xedtulo VII","Da ordem econ\xf4mica e financeira","Arts. 170\xba a 192",170,192)
A.ezi=new B.cE("cf-viii","T\xedtulo VIII","Da ordem social","Arts. 193\xba a 232",193,232)
A.eyB=new B.cE("cf-ix","T\xedtulo IX","Das disposi\xe7\xf5es constitucionais gerais","Arts. 233\xba a 250",233,250)
A.ch4=x([A.eyH,A.eyO,A.ez5,A.ezt,A.ezU,A.ezh,A.eyW,A.ezi,A.eyB],y.E)
A.aEg=new B.oM("constitucional","Direito Constitucional","Constitui\xe7\xe3o Federal",C.an,A.ch4)
A.ezQ=new B.cE("adm-i","T\xedtulo I","Disposi\xe7\xf5es preliminares","Arts. 1\xba a 4",1,4)
A.ezy=new B.cE("adm-ii","T\xedtulo II","Do regime jur\xeddico","Arts. 5\xba a 142",5,142)
A.ezW=new B.cE("adm-iii","T\xedtulo III","Do processo administrativo disciplinar","Arts. 143\xba a 182",143,182)
A.ezp=new B.cE("adm-iv","T\xedtulo IV","Da seguridade social do servidor","Arts. 183\xba a 230",183,230)
A.ezD=new B.cE("adm-v","T\xedtulo V","Das disposi\xe7\xf5es gerais e finais","Arts. 231\xba a 253",231,253)
A.car=x([A.ezQ,A.ezy,A.ezW,A.ezp,A.ezD],y.E)
A.aEa=new B.oM("administrativo","Direito Administrativo","Lei 8.112 e licita\xe7\xf5es",C.ar,A.car)
A.ezf=new B.cE("cpc-todos","T\xedtulo \xfanico","C\xf3digo de Processo Civil","Arts. 1\xba a 1095",1,1095)
A.cvN=x([A.ezf],y.E)
A.aEb=new B.oM("processo-civil","Processo Civil","C\xf3digo de Processo Civil",C.cq,A.cvN)
A.eyN=new B.cE("cpp-todos","T\xedtulo \xfanico","C\xf3digo de Processo Penal","Arts. 1\xba a 811",1,811)
A.c5p=x([A.eyN],y.E)
A.aE6=new B.oM("processo-penal","Processo Penal","C\xf3digo de Processo Penal",A8.qz,A.c5p)
A.ezb=new B.cE("clt-i","T\xedtulo I","Introdu\xe7\xe3o","Arts. 1\xba a 12",1,12)
A.eyk=new B.cE("clt-ii","T\xedtulo II","Das normas gerais de tutela do trabalho","Arts. 13\xba a 223",13,223)
A.ezL=new B.cE("clt-iii","T\xedtulo III","Das normas especiais de tutela do trabalho","Arts. 224\xba a 441",224,441)
A.ezF=new B.cE("clt-iv","T\xedtulo IV","Do contrato individual do trabalho","Arts. 442\xba a 510",442,510)
A.ez9=new B.cE("clt-v","T\xedtulo V","Da organiza\xe7\xe3o sindical","Arts. 511\xba a 610",511,610)
A.eyl=new B.cE("clt-vi","T\xedtulo VI","Das conven\xe7\xf5es coletivas de trabalho","Arts. 611\xba a 625",611,625)
A.eyI=new B.cE("clt-vii","T\xedtulo VII","Do processo de multas administrativas","Arts. 626\xba a 642",626,642)
A.eyn=new B.cE("clt-viii","T\xedtulo VIII","Da Justi\xe7a do Trabalho","Arts. 643\xba a 735",643,735)
A.eyx=new B.cE("clt-ix","T\xedtulo IX","Do Minist\xe9rio P\xfablico do Trabalho","Arts. 736\xba a 762",736,762)
A.ezu=new B.cE("clt-x","T\xedtulo X","Do processo judici\xe1rio do trabalho","Arts. 763\xba a 910",763,910)
A.ezv=new B.cE("clt-xi","T\xedtulo XI","Disposi\xe7\xf5es finais e transit\xf3rias","Arts. 911\xba a 922",911,922)
A.cTH=x([A.ezb,A.eyk,A.ezL,A.ezF,A.ez9,A.eyl,A.eyI,A.eyn,A.eyx,A.ezu,A.ezv],y.E)
A.aE4=new B.oM("trabalho","Direito do Trabalho","CLT",C.m4,A.cTH)
A.eyu=new B.cE("ctn-sistema","T\xedtulo I","Do sistema tribut\xe1rio nacional","Arts. 1\xba a 95",1,95)
A.ez7=new B.cE("ctn-legislacao","T\xedtulo I","Da legisla\xe7\xe3o tribut\xe1ria","Arts. 96\xba a 112",96,112)
A.ezc=new B.cE("ctn-obrigacao","T\xedtulo II","Da obriga\xe7\xe3o tribut\xe1ria","Arts. 113\xba a 138",113,138)
A.ezx=new B.cE("ctn-credito","T\xedtulo III","Do cr\xe9dito tribut\xe1rio","Arts. 139\xba a 193",139,193)
A.ezj=new B.cE("ctn-administracao","T\xedtulo IV","Da administra\xe7\xe3o tribut\xe1ria","Arts. 194\xba a 208",194,208)
A.eyA=new B.cE("ctn-finais","Disposi\xe7\xf5es finais","Disposi\xe7\xf5es finais e transit\xf3rias","Arts. 209\xba a 218",209,218)
A.cYy=x([A.eyu,A.ez7,A.ezc,A.ezx,A.ezj,A.eyA],y.E)
A.aE9=new B.oM("tributario","Direito Tribut\xe1rio","C\xf3digo Tribut\xe1rio Nacional",C.be,A.cYy)
A.ezV=new B.cE("cdc-i","T\xedtulo I","Dos direitos do consumidor","Arts. 1\xba a 60",1,60)
A.eyw=new B.cE("cdc-ii","T\xedtulo II","Das infra\xe7\xf5es penais","Arts. 61\xba a 80",61,80)
A.ez1=new B.cE("cdc-iii","T\xedtulo III","Da defesa do consumidor em ju\xedzo","Arts. 81\xba a 104",81,104)
A.eyU=new B.cE("cdc-iv","T\xedtulo IV","Do Sistema Nacional de Defesa do Consumidor","Arts. 105\xba a 108",105,108)
A.eyV=new B.cE("cdc-v","T\xedtulo V","Da conven\xe7\xe3o coletiva de consumo","Arts. 109\xba a 112",109,112)
A.ezA=new B.cE("cdc-vi","T\xedtulo VI","Disposi\xe7\xf5es finais","Arts. 113\xba a 119",113,119)
A.cDa=x([A.ezV,A.eyw,A.ez1,A.eyU,A.eyV,A.ezA],y.E)
A.aE7=new B.oM("consumidor","Direito do Consumidor","C\xf3digo de Defesa do Consumidor",C.cN,A.cDa)
A.eyd=new B.cE("emp-i","T\xedtulo I","Do empres\xe1rio","Arts. 966\xba a 980",966,980)
A.ezX=new B.cE("emp-ii","T\xedtulo II","Da sociedade","Arts. 981\xba a 1141",981,1141)
A.ezg=new B.cE("emp-iii","T\xedtulo III","Do estabelecimento","Arts. 1142\xba a 1149",1142,1149)
A.ezm=new B.cE("emp-iv","T\xedtulo IV","Dos institutos complementares","Arts. 1150\xba a 1195",1150,1195)
A.cLH=x([A.eyd,A.ezX,A.ezg,A.ezm],y.E)
A.aEe=new B.oM("empresarial","Direito Empresarial","C\xf3digo Civil e Lei das S.A.",Ay.ib,A.cLH)
A.ez8=new B.cE("prev-i","T\xedtulo I","Da finalidade e dos princ\xedpios b\xe1sicos da previd\xeancia social","Arts. 1\xba a 5",1,5)
A.eyL=new B.cE("prev-ii","T\xedtulo II","Do plano de benef\xedcios da previd\xeancia social","Arts. 6\xba a 103",6,103)
A.ezr=new B.cE("prev-iii","T\xedtulo III","Da organiza\xe7\xe3o da previd\xeancia social","Arts. 104\xba a 124",104,124)
A.eya=new B.cE("prev-iv","T\xedtulo IV","Das disposi\xe7\xf5es gerais e transit\xf3rias","Arts. 125\xba a 156",125,156)
A.cYx=x([A.ez8,A.eyL,A.ezr,A.eya],y.E)
A.aEd=new B.oM("previdenciario","Direito Previdenci\xe1rio","Lei 8.213",Ak.bF,A.cYx)
A.ezJ=new B.cE("amb-todos","T\xedtulo \xfanico","Lei 6.938, Pol\xedtica Nacional do Meio Ambiente","Arts. 1\xba a 21",1,21)
A.ctA=x([A.ezJ],y.E)
A.aE5=new B.oM("ambiental","Direito Ambiental","Lei 6.938 e Lei 9.605",Am.kA,A.ctA)
A.eyv=new B.cE("eca-i","Livro I, T\xedtulo I","Disposi\xe7\xf5es preliminares","Arts. 1\xba a 6",1,6)
A.ezG=new B.cE("eca-ii","Livro I, T\xedtulo II","Dos direitos fundamentais","Arts. 7\xba a 69",7,69)
A.eyi=new B.cE("eca-iii","Livro I, T\xedtulo III","Da preven\xe7\xe3o","Arts. 70\xba a 85",70,85)
A.eys=new B.cE("eca-iv","Livro II","Parte especial","Arts. 86\xba a 267",86,267)
A.cT0=x([A.eyv,A.ezG,A.eyi,A.eys],y.E)
A.aEc=new B.oM("crianca-adolescente","Crian\xe7a e Adolescente","Estatuto da Crian\xe7a e do Adolescente",C.dd,A.cT0)
A.abe=x([A.aEf,A.aE8,A.aEg,A.aEa,A.aEb,A.aE6,A.aE4,A.aE9,A.aE7,A.aEe,A.aEd,A.aE5,A.aEc],D.G("o<oM>"))
A.bRQ=new D.jN("C\xf3digos",C.k6,C.bl)
A.bRN=new D.jN("Estatutos",C.Eu,C.hv)
A.bRM=new D.jN("Leis Penais",C.eI,C.cZ)
A.bRP=new D.jN("OAB",C.dh,A0.oZ)
A.bRK=new D.jN("Ordin\xe1rias",C.yK,C.ft)
A.bRG=new D.jN("Complementares",C.yK,C.qJ)
A.bRL=new D.jN("Decretos",C.Eu,C.jm)
A.bRI=new D.jN("Decretos-Leis",C.Eu,C.kx)
A.bRH=new D.jN("Leis Especiais",Ax.lr,C.cr)
A.abK=x([A.bRQ,A.bRN,A.bRM,A.bRP,A.bRK,A.bRG,A.bRL,A.bRI,A.bRH,A9.a5H],y.U)
A.FT=x([],y.W)
A.ad5=x([],y.s)
A.aQH=new B.oR("codigos","C\xf3digos principais")
A.aQL=new B.oR("estatutos","Estatutos")
A.aQF=new B.oR("leis-penais","Leis Penais")
A.aQM=new B.oR("leis-especiais","Leis Especiais")
A.aQI=new B.oR("ordinarias","Leis Ordin\xe1rias")
A.aQJ=new B.oR("complementares","Leis Complementares")
A.aQO=new B.oR("decretos-leis","Decretos-Leis")
A.aQK=new B.oR("decretos","Decretos")
A.aQG=new B.oR("medidas-provisorias","Medidas Provis\xf3rias")
A.aQN=new B.oR("oab","OAB")
A.Gn=x([A.aQH,A.aQL,A.aQF,A.aQM,A.aQI,A.aQJ,A.aQO,A.aQK,A.aQG,A.aQN],D.G("o<oR>"))
A.drR=new E.au("Quando uma conduta \xe9 crime?","S\xf3 quando lei anterior j\xe1 definia aquela conduta como crime.")
A.dtz=new E.au("E a pena, de onde vem?","Tamb\xe9m precisa estar cominada em lei anterior ao fato.")
A.dpj=new E.au("Lei nova pode punir fato antigo?","N\xe3o. Sem lei anterior, n\xe3o h\xe1 crime nem pena para aquele fato.")
A.dtY=new E.au("Como eu lembro amanh\xe3?","Primeiro a lei avisa, s\xf3 depois o Estado pode punir.")
A.cm3=x([A.drR,A.dtz,A.dpj,A.dtY],y.j)
A.dxV=new B.cv("penal",1,"Legalidade","2 min 10 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-1.mp3",A.cm3,"Resumo em uma frase: sem lei anterior definindo o crime e a pena, ningu\xe9m pode ser punido.","")
A.dqN=new E.au("Lei nova deixou de ser crime, e agora?","Ningu\xe9m pode ser punido e apagam-se os efeitos penais da condena\xe7\xe3o.")
A.dqx=new E.au("Lei nova diminuiu a pena?","Vale para fatos anteriores, mesmo com senten\xe7a transitada em julgado.")
A.dtJ=new E.au("Lei nova aumentou a pena?","N\xe3o volta para prejudicar. S\xf3 vale para fatos depois dela.")
A.dqG=new E.au("Como eu lembro amanh\xe3?","Lei que ajuda volta no tempo. Lei que prejudica, n\xe3o.")
A.cuo=x([A.dqN,A.dqx,A.dtJ,A.dqG],y.j)
A.dxq=new B.cv("penal",2,"Lei penal no tempo","2 min 13 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-2.mp3",A.cuo,"Resumo em uma frase: lei posterior mais leve beneficia a pessoa, lei mais grave n\xe3o retroage.","")
A.dow=new E.au("O que \xe9 lei tempor\xe1ria?","Lei com prazo certo para acabar, feita para um per\xedodo determinado.")
A.dro=new E.au("E lei excepcional?","Lei para situa\xe7\xe3o fora do normal, dura enquanto durar a emerg\xeancia.")
A.dsp=new E.au("Acabou a lei, escapa quem agiu nela?","N\xe3o. Aplica-se ao fato praticado durante a sua vig\xeancia.")
A.dul=new E.au("Como eu lembro amanh\xe3?","Nasceu para acabar, mas quem agiu enquanto valia continua respondendo.")
A.cH0=x([A.dow,A.dro,A.dsp,A.dul],y.j)
A.dyz=new B.cv("penal",3,"Lei excepcional ou tempor\xe1ria","2 min 11 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-3.mp3",A.cH0,"Resumo em uma frase: o fim da lei tempor\xe1ria ou excepcional n\xe3o apaga o fato cometido durante a vig\xeancia.","")
A.drU=new E.au("Qual momento conta como tempo do crime?","O momento da a\xe7\xe3o ou da omiss\xe3o.")
A.dr_=new E.au("O resultado posterior muda a data do crime?","N\xe3o, ainda que o resultado ocorra em outro momento.")
A.ds9=new E.au("Por que a regra importa?","Ela ajuda a definir a lei aplic\xe1vel e circunst\xe2ncias ligadas \xe0 data da conduta.")
A.dpr=new E.au("No envenenamento com morte dias depois, qual data vale?","A data em que a pessoa envenenou, pois foi o momento da a\xe7\xe3o.")
A.cYY=x([A.drU,A.dr_,A.ds9,A.dpr],y.j)
A.dxk=new B.cv("penal",4,"Tempo do crime","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-4.mp3",A.cYY,"O crime \xe9 considerado praticado no momento da a\xe7\xe3o ou da omiss\xe3o, mesmo que o resultado aconte\xe7a depois.","")
A.dsL=new E.au("Qual \xe9 a regra principal do artigo 5\xba?","Crime cometido no territ\xf3rio brasileiro segue a lei brasileira. Isso \xe9 a territorialidade.")
A.drp=new E.au("E navio ou avi\xe3o brasileiro l\xe1 fora?","Continua sendo peda\xe7o do Brasil. Se for do governo, sempre. Se for particular, s\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente.")
A.duK=new E.au("E navio ou avi\xe3o estrangeiro particular aqui dentro?","Responde pela lei brasileira quando est\xe1 em pouso no Brasil, em porto brasileiro ou no mar territorial.")
A.dum=new E.au("Como eu lembro disso amanh\xe3?","Brasileiro l\xe1 fora carrega um peda\xe7o do Brasil. Estrangeiro aqui dentro responde pela lei daqui.")
A.ciR=x([A.dsL,A.drp,A.duK,A.dum],y.j)
A.dxN=new B.cv("penal",5,"Territorialidade","2 min 16 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-5.mp3",A.ciR,"Resumo em uma frase: dentro da casa, regra da casa. C\xf4modo brasileiro passeando continua sendo casa. Visita estrangeira dentro da casa segue a regra da casa.","")
A.doU=new E.au("Onde o crime \xe9 considerado praticado?","Onde ocorreu a a\xe7\xe3o ou omiss\xe3o, no todo ou em parte, e onde se produziu ou deveria produzir-se o resultado.")
A.dux=new E.au("Pode haver mais de um lugar do crime?","Sim, o lugar da conduta e o lugar do resultado podem contar.")
A.drO=new E.au("E se o resultado n\xe3o acontecer?","Conta o lugar onde ele deveria produzir-se.")
A.drf=new E.au("No envio de explosivo entre cidades, quais lugares contam?","A cidade do envio e a cidade do resultado.")
A.cQF=x([A.doU,A.dux,A.drO,A.drf],y.j)
A.dxM=new B.cv("penal",6,"Lugar do crime","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-6.mp3",A.cQF,"O lugar do crime \xe9 onde ocorreu a conduta, no todo ou em parte, e onde se produziu ou deveria produzir-se o resultado.","")
A.dqA=new E.au("O que \xe9 extraterritorialidade?","\xc9 a aplica\xe7\xe3o da lei brasileira a crime cometido fora do territ\xf3rio nacional, nos casos previstos.")
A.dpv=new E.au("Cite um caso em que a lei brasileira sempre se aplica.","Crime contra a vida ou a liberdade do Presidente da Rep\xfablica, ou contra o patrim\xf4nio p\xfablico brasileiro.")
A.dtW=new E.au("Quais condi\xe7\xf5es existem nos outros casos?","Entre elas, entrar no Brasil, o fato ser crime no pa\xeds de origem e n\xe3o ter havido absolvi\xe7\xe3o ou pena cumprida no exterior.")
A.dqy=new E.au("Crime de brasileiro no exterior pode ser julgado aqui?","Sim, se as condi\xe7\xf5es do artigo s\xe9timo forem atendidas.")
A.cjV=x([A.dqA,A.dpv,A.dtW,A.dqy],y.j)
A.dyA=new B.cv("penal",7,"Extraterritorialidade","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-7.mp3",A.cjV,"A lei brasileira alcan\xe7a certos crimes cometidos no exterior, sempre em casos graves contra o Brasil e, em outros, mediante condi\xe7\xf5es.","")
A.dtm=new E.au("A pena cumprida no estrangeiro conta no Brasil?","Sim, ela atenua ou \xe9 computada na pena brasileira.")
A.dqc=new E.au("Quando ela \xe9 computada?","Quando a pena estrangeira e a brasileira s\xe3o id\xeanticas.")
A.duv=new E.au("Quando ela apenas atenua?","Quando as penas s\xe3o diversas, de naturezas diferentes.")
A.drI=new E.au("Se cumpriu dois anos fora e foi condenado a tr\xeas aqui, o que ocorre?","Os dois anos s\xe3o computados, restando em regra um ano.")
A.cun=x([A.dtm,A.dqc,A.duv,A.drI],y.j)
A.dyj=new B.cv("penal",8,"Pena cumprida no estrangeiro","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-8.mp3",A.cun,"A pena cumprida no estrangeiro pelo mesmo fato \xe9 computada na pena brasileira id\xeantica ou a atenua quando diversa.","")
A.du3=new E.au("Senten\xe7a estrangeira vale automaticamente no Brasil?","N\xe3o, ela precisa ser homologada para produzir os efeitos previstos.")
A.dqp=new E.au("Para que serve a homologa\xe7\xe3o?","Para obrigar \xe0 repara\xe7\xe3o do dano, restitui\xe7\xf5es, outros efeitos civis e sujeitar a medida de seguran\xe7a.")
A.dpi=new E.au("O que significa homologar?","Reconhecer oficialmente a decis\xe3o estrangeira para valer no Brasil.")
A.drk=new E.au("Qual condi\xe7\xe3o pode ser exigida?","Tratado ou requisi\xe7\xe3o do Ministro da Justi\xe7a, quando a lei brasileira produz os mesmos efeitos.")
A.c6F=x([A.du3,A.dqp,A.dpi,A.drk],y.j)
A.dxA=new B.cv("penal",9,"Efic\xe1cia de senten\xe7a estrangeira","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-9.mp3",A.c6F,"A senten\xe7a estrangeira homologada no Brasil pode obrigar \xe0 repara\xe7\xe3o, restitui\xe7\xf5es e efeitos civis, e sujeitar o condenado a medida de seguran\xe7a.","")
A.du2=new E.au("Como se conta o prazo penal?","O dia do come\xe7o \xe9 inclu\xeddo no c\xf4mputo.")
A.dtG=new E.au("Como contam dias, meses e anos?","Pelo calend\xe1rio comum.")
A.dsm=new E.au("Prazo de cinco dias come\xe7ando no dia dez termina quando?","No dia quatorze, pois o dia dez j\xe1 conta como primeiro.")
A.dsc=new E.au("Essa regra \xe9 igual \xe0 de outras \xe1reas?","N\xe3o, no Direito Penal o dia do come\xe7o conta.")
A.cCd=x([A.du2,A.dtG,A.dsm,A.dsc],y.j)
A.dyf=new B.cv("penal",10,"Contagem de prazo","2 min 20 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-10.mp3",A.cCd,"No prazo penal, o dia do come\xe7o \xe9 inclu\xeddo e dias, meses e anos seguem o calend\xe1rio comum.","")
A.dt6=new E.au("Quem \xe9 capaz de direitos e deveres na ordem civil?","Toda pessoa.")
A.doR=new E.au("Uma crian\xe7a pode ter direitos?","Sim, pode ser titular de direitos, embora seja representada nos atos.")
A.dq1=new E.au("Ter direitos \xe9 o mesmo que exercer atos sozinho?","N\xe3o, s\xe3o ideias diferentes tratadas nos artigos seguintes.")
A.duw=new E.au("Um beb\xea pode receber heran\xe7a?","Sim, pois toda pessoa \xe9 capaz de direitos.")
A.cdT=x([A.dt6,A.doR,A.dq1,A.duw],y.j)
A.dxL=new B.cv("civil",1,"Capacidade de direitos e deveres","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-1.mp3",A.cdT,"Toda pessoa \xe9 capaz de direitos e deveres na ordem civil.","")
A.dqa=new E.au("Quando come\xe7a a personalidade civil?","Do nascimento com vida.")
A.dts=new E.au("Quem \xe9 o nascituro?","A crian\xe7a concebida e ainda n\xe3o nascida.")
A.doH=new E.au("Os direitos do nascituro s\xe3o protegidos desde quando?","Desde a concep\xe7\xe3o, a lei os p\xf5e a salvo.")
A.dqZ=new E.au("Heran\xe7a pode ficar reservada para beb\xea n\xe3o nascido?","Sim, aguardando o nascimento com vida.")
A.c9U=x([A.dqa,A.dts,A.doH,A.dqZ],y.j)
A.dyl=new B.cv("civil",2,"Come\xe7o da personalidade civil","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-2.mp3",A.c9U,"A personalidade civil come\xe7a do nascimento com vida, e os direitos do nascituro s\xe3o protegidos desde a concep\xe7\xe3o.","")
A.dq2=new E.au("Quem \xe9 absolutamente incapaz hoje?","Os menores de dezesseis anos.")
A.drW=new E.au("Isso significa que a crian\xe7a n\xe3o tem direitos?","N\xe3o, ela tem direitos, mas \xe9 representada nos atos.")
A.dor=new E.au("Quem age pelo menor de dezesseis anos?","O representante legal, em regra os pais ou o tutor.")
A.doV=new E.au("Contrato assinado sozinho por crian\xe7a de dez anos \xe9 v\xe1lido?","Em regra n\xe3o, pode ser nulo por falta de capacidade.")
A.cvu=x([A.dq2,A.drW,A.dor,A.doV],y.j)
A.dy5=new B.cv("civil",3,"Absolutamente incapazes","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-3.mp3",A.cvu,"Os menores de dezesseis anos s\xe3o absolutamente incapazes de exercer pessoalmente os atos da vida civil e s\xe3o representados.","")
A.dsd=new E.au("Quem s\xe3o os relativamente incapazes?","Maiores de dezesseis e menores de dezoito anos, \xe9brios habituais e viciados em t\xf3xico, quem n\xe3o pode exprimir vontade e os pr\xf3digos.")
A.drb=new E.au("Qual a diferen\xe7a para o absolutamente incapaz?","O relativamente incapaz \xe9 assistido e participa do ato; o absolutamente \xe9 representado.")
A.doB=new E.au("Quem \xe9 o pr\xf3digo?","Quem gasta os bens de forma descontrolada, pondo em risco o patrim\xf4nio.")
A.dpH=new E.au("Adolescente de dezessete anos precisa de assist\xeancia?","Sim, para certos atos da vida civil.")
A.cYO=x([A.dsd,A.drb,A.doB,A.dpH],y.j)
A.dxo=new B.cv("civil",4,"Relativamente incapazes","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-4.mp3",A.cYO,"Relativamente incapazes participam dos atos da vida civil com assist\xeancia, como adolescentes de dezesseis a dezoito anos e pr\xf3digos.","")
A.ds7=new E.au("Quando cessa a menoridade?","Aos dezoito anos completos.")
A.dpz=new E.au("O que \xe9 emancipa\xe7\xe3o?","\xc9 a cessa\xe7\xe3o antecipada da incapacidade do menor, nos casos da lei.")
A.dpO=new E.au("Cite um caso de emancipa\xe7\xe3o.","Casamento, concess\xe3o dos pais, emprego p\xfablico efetivo, formatura superior ou economia pr\xf3pria.")
A.dtp=new E.au("Emancipa\xe7\xe3o vale para tudo?","Ela trata da capacidade civil; outras leis podem manter idades m\xednimas pr\xf3prias.")
A.cGO=x([A.ds7,A.dpz,A.dpO,A.dtp],y.j)
A.dyw=new B.cv("civil",5,"Fim da menoridade e emancipa\xe7\xe3o","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-5.mp3",A.cGO,"A menoridade cessa aos dezoito anos, e antes disso a incapacidade pode cessar pela emancipa\xe7\xe3o nos casos previstos em lei.","")
A.dsn=new E.au("Quando termina a exist\xeancia da pessoa natural?","Com a morte.")
A.doS=new E.au("Quem \xe9 o ausente?","Quem desaparece do domic\xedlio sem not\xedcias nem representante.")
A.duJ=new E.au("Quando se presume a morte do ausente?","Nos casos em que a lei autoriza a abertura de sucess\xe3o definitiva.")
A.dr3=new E.au("O que acontece com os bens ap\xf3s a morte?","Abre se a sucess\xe3o para transmiss\xe3o aos herdeiros, conforme a lei.")
A.cTy=x([A.dsn,A.doS,A.duJ,A.dr3],y.j)
A.dxh=new B.cv("civil",6,"Fim da exist\xeancia da pessoa natural","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-6.mp3",A.cTy,"A exist\xeancia da pessoa natural termina com a morte, presumida quanto ao ausente nos casos de sucess\xe3o definitiva.","")
A.dtC=new E.au("Quando cabe morte presumida sem aus\xeancia?","Quando \xe9 extremamente prov\xe1vel a morte de quem estava em perigo de vida, ou desaparecido em guerra n\xe3o encontrado at\xe9 dois anos ap\xf3s seu t\xe9rmino.")
A.dtk=new E.au("\xc9 preciso fazer buscas antes?","Sim, a declara\xe7\xe3o s\xf3 pode ser requerida depois de esgotadas buscas e investiga\xe7\xf5es.")
A.doz=new E.au("O que a senten\xe7a deve fixar?","A data prov\xe1vel do falecimento.")
A.drS=new E.au("Qual a diferen\xe7a para o ausente do artigo sexto?","Aqui a declara\xe7\xe3o \xe9 direta, sem decreta\xe7\xe3o de aus\xeancia, pelas circunst\xe2ncias do caso.")
A.cAh=x([A.dtC,A.dtk,A.doz,A.drS],y.j)
A.dyr=new B.cv("civil",7,"Morte presumida","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-7.mp3",A.cAh,"A morte presumida sem aus\xeancia cabe em perigo de vida com morte extremamente prov\xe1vel ou desaparecimento em guerra, ap\xf3s buscas esgotadas.","")
A.dpV=new E.au("O que presume o artigo oitavo?","Que morreram simultaneamente, se n\xe3o for poss\xedvel saber quem morreu primeiro.")
A.duD=new E.au("Como isso se chama?","Comori\xeancia, ou morte simult\xe2nea presumida.")
A.dtd=new E.au("Um herda do outro na morte simult\xe2nea?","N\xe3o, os bens de cada um v\xe3o aos respectivos herdeiros.")
A.duu=new E.au("E se houver prova da ordem das mortes?","Usa se a prova, e quem sobreviveu pode herdar de quem morreu antes.")
A.cmF=x([A.dpV,A.duD,A.dtd,A.duu],y.j)
A.dxd=new B.cv("civil",8,"Morte simult\xe2nea","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-8.mp3",A.cmF,"Se pessoas morrem na mesma ocasi\xe3o sem prova da ordem, presumem-se simultaneamente mortas e uma n\xe3o herda da outra.","")
A.dqC=new E.au("Quais atos ser\xe3o registrados em registro p\xfablico?","Nascimentos, casamentos, \xf3bitos, emancipa\xe7\xe3o, interdi\xe7\xe3o e senten\xe7a declarat\xf3ria de aus\xeancia e morte presumida.")
A.dsv=new E.au("Para que serve o registro p\xfablico?","Para dar publicidade e prova segura dos fatos da vida civil.")
A.drn=new E.au("Emancipa\xe7\xe3o precisa de registro?","Sim, por outorga dos pais ou por senten\xe7a do juiz.")
A.dpL=new E.au("Por que registrar a interdi\xe7\xe3o?","Para proteger a pessoa e informar terceiros de que ela precisa de curador para certos atos.")
A.cwN=x([A.dqC,A.dsv,A.drn,A.dpL],y.j)
A.dxQ=new B.cv("civil",9,"Atos sujeitos a registro","2 min 17 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-9.mp3",A.cwN,"Nascimentos, casamentos, \xf3bitos, emancipa\xe7\xe3o, interdi\xe7\xe3o e senten\xe7a de aus\xeancia ou morte presumida s\xe3o registrados em registro p\xfablico.","")
A.drM=new E.au("O que \xe9 averba\xe7\xe3o?","\xc9 a anota\xe7\xe3o oficial de uma mudan\xe7a em registro j\xe1 existente.")
A.drm=new E.au("Quais senten\xe7as s\xe3o averbadas?","As que decretam nulidade ou anula\xe7\xe3o de casamento, div\xf3rcio, separa\xe7\xe3o judicial e restabelecimento da sociedade conjugal.")
A.drV=new E.au("Reconhecimento de filia\xe7\xe3o \xe9 averbado?","Sim, atos judiciais ou extrajudiciais que declaram ou reconhecem a filia\xe7\xe3o.")
A.dqh=new E.au("Ado\xe7\xe3o \xe9 averbada?","Sim, os atos judiciais ou extrajudiciais de ado\xe7\xe3o.")
A.cyJ=x([A.drM,A.drm,A.drV,A.dqh],y.j)
A.dyb=new B.cv("civil",10,"Atos sujeitos a averba\xe7\xe3o","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-10.mp3",A.cyJ,"S\xe3o averbados div\xf3rcio e outras mudan\xe7as do casamento, reconhecimento de filia\xe7\xe3o e ado\xe7\xe3o, atualizando o registro p\xfablico.","")
A.dtN=new E.au("Quais s\xe3o os cinco fundamentos da Rep\xfablica?","Soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa, e pluralismo pol\xedtico.")
A.duk=new E.au("O que significa soberania?","Que o Brasil manda em si mesmo, sem outro pa\xeds dando ordens aqui dentro.")
A.drK=new E.au("De quem emana todo o poder?","Do povo, que o exerce por representantes eleitos ou diretamente, nos termos da Constitui\xe7\xe3o.")
A.dsg=new E.au("O que \xe9 pluralismo pol\xedtico?","A conviv\xeancia de ideias, partidos e opini\xf5es diferentes, sem uma \xfanica vis\xe3o obrigat\xf3ria.")
A.cIe=x([A.dtN,A.duk,A.drK,A.dsg],y.j)
A.dyd=new B.cv("constitucional",1,"Fundamentos da Rep\xfablica e poder do povo","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-1.mp3",A.cIe,"O Brasil \xe9 Estado Democr\xe1tico de Direito com cinco fundamentos, e todo o poder emana do povo.","")
A.dpu=new E.au("Quais s\xe3o os tr\xeas Poderes da Uni\xe3o?","Legislativo, Executivo e Judici\xe1rio.")
A.du1=new E.au("Qual \xe9 a fun\xe7\xe3o principal de cada Poder?","O Legislativo faz as leis, o Executivo administra e executa, e o Judici\xe1rio julga os conflitos.")
A.doL=new E.au("O que significa Poderes independentes e harm\xf4nicos?","Nenhum \xe9 empregado do outro, mas todos devem conviver em equil\xedbrio.")
A.duc=new E.au("O que s\xe3o freios e contrapesos?","Mecanismos de controle m\xfatuo, como o veto presidencial e o controle de constitucionalidade pelo Judici\xe1rio.")
A.cfi=x([A.dpu,A.du1,A.doL,A.duc],y.j)
A.dyh=new B.cv("constitucional",2,"Separa\xe7\xe3o dos Poderes","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-2.mp3",A.cfi,"Legislativo, Executivo e Judici\xe1rio s\xe3o independentes e harm\xf4nicos entre si.","")
A.dpG=new E.au("Quais s\xe3o os quatro objetivos fundamentais?","Construir sociedade livre, justa e solid\xe1ria; garantir o desenvolvimento nacional; erradicar a pobreza e reduzir desigualdades; promover o bem de todos sem discrimina\xe7\xe3o.")
A.drz=new E.au("Erradicar e reduzir s\xe3o a mesma coisa no artigo?","N\xe3o. A pobreza e a marginaliza\xe7\xe3o devem ser erradicadas, e as desigualdades sociais e regionais devem ser reduzidas.")
A.drw=new E.au("O que significa sociedade solid\xe1ria?","Aquela em que ningu\xe9m \xe9 abandonado \xe0 pr\xf3pria sorte.")
A.drc=new E.au("A lista de preconceitos do artigo \xe9 fechada?","N\xe3o. Ele cita exemplos e pro\xedbe quaisquer outras formas de discrimina\xe7\xe3o.")
A.csh=x([A.dpG,A.drz,A.drw,A.drc],y.j)
A.dyL=new B.cv("constitucional",3,"Objetivos fundamentais da Rep\xfablica","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-3.mp3",A.csh,"Quatro objetivos: sociedade livre, justa e solid\xe1ria, desenvolvimento, fim da pobreza e bem de todos sem discrimina\xe7\xe3o.","")
A.dsf=new E.au("Quantos princ\xedpios regem as rela\xe7\xf5es internacionais do Brasil?","Dez princ\xedpios, listados nos incisos do artigo quarto.")
A.du_=new E.au("O que \xe9 n\xe3o interven\xe7\xe3o?","A regra de n\xe3o se meter nos assuntos internos de outro Estado.")
A.du7=new E.au("O que \xe9 autodetermina\xe7\xe3o dos povos?","O direito de cada povo escolher seu pr\xf3prio destino pol\xedtico.")
A.dt0=new E.au("O que diz o par\xe1grafo \xfanico?","Que o Brasil buscar\xe1 a integra\xe7\xe3o econ\xf4mica, pol\xedtica, social e cultural dos povos da Am\xe9rica Latina.")
A.cFS=x([A.dsf,A.du_,A.du7,A.dt0],y.j)
A.dyq=new B.cv("constitucional",4,"Princ\xedpios das rela\xe7\xf5es internacionais","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-4.mp3",A.cFS,"Nas rela\xe7\xf5es internacionais valem paz, direitos humanos, n\xe3o interven\xe7\xe3o, igualdade entre Estados e asilo pol\xedtico.","")
A.dt5=new E.au("Quais s\xe3o os cinco direitos do caput do artigo quinto?","Vida, liberdade, igualdade, seguran\xe7a e propriedade.")
A.dqH=new E.au("Para quem o artigo quinto garante esses direitos?","Para brasileiros e estrangeiros residentes no pa\xeds.")
A.duA=new E.au("O que significa igualdade perante a lei?","Que a regra vale para todos, sem distin\xe7\xe3o de qualquer natureza.")
A.dty=new E.au("Quando algu\xe9m pode entrar na casa de outra pessoa sem consentimento?","Nas hip\xf3teses da Constitui\xe7\xe3o, como flagrante delito, desastre, socorro ou ordem judicial durante o dia.")
A.cfg=x([A.dt5,A.dqH,A.duA,A.dty],y.j)
A.dxj=new B.cv("constitucional",5,"Direitos e garantias fundamentais","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-5.mp3",A.cfg,"Todos s\xe3o iguais perante a lei, com garantia de vida, liberdade, igualdade, seguran\xe7a e propriedade.","")
A.dot=new E.au("Quais s\xe3o os direitos sociais do artigo sexto?","Educa\xe7\xe3o, sa\xfade, alimenta\xe7\xe3o, trabalho, moradia, transporte, lazer, seguran\xe7a, previd\xeancia social, prote\xe7\xe3o \xe0 maternidade e \xe0 inf\xe2ncia e assist\xeancia aos desamparados.")
A.du6=new E.au("Por que o transporte entrou na lista?","Porque sem se deslocar a pessoa n\xe3o chega ao emprego, \xe0 escola nem ao hospital.")
A.du0=new E.au("O que \xe9 assist\xeancia aos desamparados?","A rede de prote\xe7\xe3o para quem n\xe3o consegue se manter sozinho e n\xe3o tem quem o sustente.")
A.drF=new E.au("Os direitos sociais dependem de qu\xea para sair do papel?","De pol\xedticas p\xfablicas, or\xe7amento e normas que detalham cada direito.")
A.cQv=x([A.dot,A.du6,A.du0,A.drF],y.j)
A.dy_=new B.cv("constitucional",6,"Direitos sociais","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-6.mp3",A.cQv,"Educa\xe7\xe3o, sa\xfade, alimenta\xe7\xe3o, trabalho, moradia, transporte, lazer e prote\xe7\xe3o social s\xe3o direitos sociais.","")
A.dti=new E.au("Qual \xe9 a jornada normal m\xe1xima prevista?","Oito horas di\xe1rias e quarenta e quatro horas semanais.")
A.dqJ=new E.au("Quanto a mais valem as f\xe9rias?","Pelo menos um ter\xe7o a mais do que o sal\xe1rio normal.")
A.drv=new E.au("Quanto vale a hora extra, no m\xednimo?","Pelo menos cinquenta por cento a mais que a remunera\xe7\xe3o normal.")
A.dup=new E.au("\xc9 permitido pagar menos por motivo de sexo ou cor?","N\xe3o. A Constitui\xe7\xe3o pro\xedbe diferen\xe7a de sal\xe1rios por sexo, idade, cor ou estado civil.")
A.cLa=x([A.dti,A.dqJ,A.drv,A.dup],y.j)
A.dxJ=new B.cv("constitucional",7,"Direitos dos trabalhadores urbanos e rurais","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-7.mp3",A.cLa,"Sal\xe1rio m\xednimo, jornada de oito horas, f\xe9rias com um ter\xe7o a mais, d\xe9cimo terceiro e FGTS protegem o trabalhador.","")
A.dp7=new E.au("O Estado pode autorizar ou proibir a funda\xe7\xe3o de um sindicato?","N\xe3o pode exigir autoriza\xe7\xe3o nem interferir, ressalvado o registro no \xf3rg\xe3o competente.")
A.dsQ=new E.au("O que \xe9 unicidade sindical?","S\xf3 pode existir um sindicato por categoria na mesma base territorial, que n\xe3o pode ser menor que um munic\xedpio.")
A.doF=new E.au("Algu\xe9m pode ser obrigado a se filiar a sindicato?","N\xe3o. Ningu\xe9m \xe9 obrigado a se filiar ou a se manter filiado.")
A.dqB=new E.au("O dirigente sindical tem alguma prote\xe7\xe3o?","Sim. N\xe3o pode ser dispensado do registro da candidatura at\xe9 um ano ap\xf3s o mandato, salvo falta grave.")
A.cIw=x([A.dp7,A.dsQ,A.doF,A.dqB],y.j)
A.dxO=new B.cv("constitucional",8,"Liberdade de associa\xe7\xe3o profissional e sindical","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-8.mp3",A.cIw,"Associa\xe7\xe3o sindical \xe9 livre, sem interfer\xeancia do Estado, com unicidade por categoria e filia\xe7\xe3o volunt\xe1ria.","")
A.drD=new E.au("Quem decide sobre a oportunidade e os interesses da greve?","Os pr\xf3prios trabalhadores.")
A.dql=new E.au("A greve \xe9 um direito absoluto?","N\xe3o. A lei define servi\xe7os essenciais e o atendimento das necessidades inadi\xe1veis da comunidade.")
A.doy=new E.au("O que acontece em caso de abuso na greve?","Os respons\xe1veis ficam sujeitos \xe0s penas da lei.")
A.dpS=new E.au("Por que a greve existe como direito?","Para equilibrar a rela\xe7\xe3o entre empregado e empregador na negocia\xe7\xe3o coletiva.")
A.ctX=x([A.drD,A.dql,A.doy,A.dpS],y.j)
A.dyn=new B.cv("constitucional",9,"Direito de greve","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-9.mp3",A.ctX,"Greve \xe9 direito dos trabalhadores, com atendimento m\xednimo nos servi\xe7os essenciais e puni\xe7\xe3o para abusos.","")
A.doO=new E.au("O que o artigo d\xe9cimo assegura?","A participa\xe7\xe3o de trabalhadores e empregadores nos colegiados de \xf3rg\xe3os p\xfablicos que tratam de seus interesses profissionais ou previdenci\xe1rios.")
A.dqk=new E.au("O que \xe9 um colegiado?","Um grupo de pessoas que discute e decide junto, como um conselho.")
A.dtO=new E.au("Quais interesses est\xe3o em jogo?","Interesses profissionais, ligados ao trabalho, e previdenci\xe1rios, ligados \xe0 previd\xeancia social.")
A.dqd=new E.au("Por que essa participa\xe7\xe3o importa?","Melhora a decis\xe3o e d\xe1 legitimidade, ouvindo quem vive o problema no dia a dia.")
A.c8U=x([A.doO,A.dqk,A.dtO,A.dqd],y.j)
A.dxB=new B.cv("constitucional",10,"Participa\xe7\xe3o nos colegiados de \xf3rg\xe3os p\xfablicos","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-10.mp3",A.c8U,"Trabalhadores e empregadores participam dos colegiados p\xfablicos sobre temas profissionais e previdenci\xe1rios.","")
A.dri=new E.au("Para quem vale a Lei 8.112?","Para os servidores p\xfablicos civis da Uni\xe3o, das autarquias e das funda\xe7\xf5es p\xfablicas federais.")
A.dqn=new E.au("Como se chama esse regime?","Regime estatut\xe1rio, porque as regras est\xe3o no estatuto, que \xe9 a pr\xf3pria lei.")
A.dpb=new E.au("Servidor estadual segue essa lei?","N\xe3o. Segue o estatuto do seu estado. O municipal segue o do munic\xedpio.")
A.dq5=new E.au("Empregado de empresa estatal segue esse estatuto?","Em regra n\xe3o. Segue a Consolida\xe7\xe3o das Leis do Trabalho.")
A.cyD=x([A.dri,A.dqn,A.dpb,A.dq5],y.j)
A.dyt=new B.cv("administrativo",1,"Regime jur\xeddico dos servidores federais","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-1.mp3",A.cyD,"A Lei 8.112 rege os servidores civis da Uni\xe3o, autarquias e funda\xe7\xf5es p\xfablicas federais.","")
A.dso=new E.au("Qual \xe9 a defini\xe7\xe3o de servidor na Lei 8.112?","A pessoa legalmente investida em cargo p\xfablico.")
A.dtt=new E.au("Terceirizado que trabalha em \xf3rg\xe3o p\xfablico \xe9 servidor?","N\xe3o, porque n\xe3o foi investido em cargo p\xfablico.")
A.drP=new E.au("Quando ocorre a investidura?","Com a posse, conforme o artigo s\xe9timo da lei.")
A.dtS=new E.au("Estagi\xe1rio \xe9 servidor?","N\xe3o. Est\xe1gio segue regras pr\xf3prias e n\xe3o \xe9 investidura em cargo p\xfablico.")
A.cUJ=x([A.dso,A.dtt,A.drP,A.dtS],y.j)
A.dym=new B.cv("administrativo",2,"Quem \xe9 servidor p\xfablico","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-2.mp3",A.cUJ,"Servidor \xe9 a pessoa legalmente investida em cargo p\xfablico.","")
A.dqI=new E.au("O que \xe9 cargo p\xfablico?","O conjunto de atribui\xe7\xf5es e responsabilidades previstas na estrutura organizacional, cometidas a um servidor.")
A.dun=new E.au("Como um cargo p\xfablico \xe9 criado?","Por lei, com denomina\xe7\xe3o pr\xf3pria e vencimento pago pelos cofres p\xfablicos.")
A.dqO=new E.au("Quem pode ocupar um cargo p\xfablico?","Todos os brasileiros que preencham os requisitos estabelecidos em lei.")
A.drA=new E.au("Cargo vago deixa de existir?","N\xe3o. Ele continua na estrutura at\xe9 ser provido ou extinto por lei.")
A.cmE=x([A.dqI,A.dun,A.dqO,A.drA],y.j)
A.dxi=new B.cv("administrativo",3,"O que \xe9 cargo p\xfablico","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-3.mp3",A.cmE,"Cargo p\xfablico \xe9 criado por lei, tem nome pr\xf3prio e vencimento pago pelos cofres p\xfablicos.","")
A.dph=new E.au("Qual \xe9 a regra do artigo quarto?","\xc9 proibida a presta\xe7\xe3o de servi\xe7os gratuitos, salvo os casos previstos em lei.")
A.dpP=new E.au("Por que essa proibi\xe7\xe3o existe?","Para proteger o trabalhador, o interesse p\xfablico e evitar burla ao concurso p\xfablico.")
A.dqE=new E.au("Existe servi\xe7o volunt\xe1rio permitido?","Sim, nos casos previstos em lei, com regras pr\xf3prias e sem v\xednculo empregat\xedcio.")
A.dtD=new E.au("Trabalhar de gra\xe7a num \xf3rg\xe3o para ganhar experi\xeancia \xe9 permitido?","N\xe3o, fora das hip\xf3teses previstas em lei.")
A.c70=x([A.dph,A.dpP,A.dqE,A.dtD],y.j)
A.dyD=new B.cv("administrativo",4,"Proibi\xe7\xe3o de servi\xe7o gratuito","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-4.mp3",A.c70,"Servi\xe7o gratuito \xe0 administra\xe7\xe3o \xe9 proibido, salvo os casos previstos em lei.","")
A.dtj=new E.au("Quais s\xe3o os seis requisitos b\xe1sicos de investidura?","Nacionalidade brasileira, gozo dos direitos pol\xedticos, quita\xe7\xe3o militar e eleitoral, escolaridade exigida, idade m\xednima de dezoito anos e aptid\xe3o f\xedsica e mental.")
A.dpm=new E.au("Estrangeiro pode ocupar cargo p\xfablico?","Nos casos previstos em lei, como professores e cientistas em universidades e institui\xe7\xf5es de pesquisa federais.")
A.dp1=new E.au("Como se comprova a aptid\xe3o f\xedsica e mental?","Em inspe\xe7\xe3o m\xe9dica oficial.")
A.dpM=new E.au("Outros requisitos podem ser exigidos?","Sim, quando as atribui\xe7\xf5es do cargo justificarem e a lei estabelecer.")
A.cu_=x([A.dtj,A.dpm,A.dp1,A.dpM],y.j)
A.dye=new B.cv("administrativo",5,"Requisitos para investidura em cargo p\xfablico","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-5.mp3",A.cu_,"Seis requisitos b\xe1sicos: nacionalidade, direitos pol\xedticos, quita\xe7\xe3o, escolaridade, dezoito anos e aptid\xe3o.","")
A.dpy=new E.au("O que \xe9 provimento?","O ato de preencher um cargo p\xfablico vago, colocando uma pessoa nele.")
A.ds5=new E.au("Quem faz o provimento?","A autoridade competente de cada Poder, mediante ato formal.")
A.duq=new E.au("Cada Poder prov\xea os pr\xf3prios cargos?","Sim, respeitando a independ\xeancia entre os Poderes.")
A.dsz=new E.au("Onde est\xe3o as formas de provimento?","No artigo oitavo da lei, como nomea\xe7\xe3o, promo\xe7\xe3o e reintegra\xe7\xe3o.")
A.cHh=x([A.dpy,A.ds5,A.duq,A.dsz],y.j)
A.dxK=new B.cv("administrativo",6,"Provimento dos cargos p\xfablicos","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-6.mp3",A.cHh,"Provimento \xe9 ato da autoridade competente de cada Poder para preencher cargo vago.","")
A.drZ=new E.au("Quando ocorre a investidura em cargo p\xfablico?","Com a posse.")
A.drE=new E.au("A aprova\xe7\xe3o no concurso j\xe1 investe a pessoa no cargo?","N\xe3o. Nem a aprova\xe7\xe3o nem a nomea\xe7\xe3o. A investidura \xe9 com a posse.")
A.dtZ=new E.au("O que acontece se o nomeado n\xe3o tomar posse no prazo?","A nomea\xe7\xe3o pode ser tornada sem efeito.")
A.dsw=new E.au("Qual \xe9 a sequ\xeancia at\xe9 o exerc\xedcio?","Aprova\xe7\xe3o, nomea\xe7\xe3o, posse com investidura e exerc\xedcio.")
A.ctq=x([A.drZ,A.drE,A.dtZ,A.dsw],y.j)
A.dxD=new B.cv("administrativo",7,"Investidura com a posse","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-7.mp3",A.ctq,"A investidura em cargo p\xfablico ocorre com a posse.","")
A.dr4=new E.au("Quais s\xe3o as sete formas de provimento?","Nomea\xe7\xe3o, promo\xe7\xe3o, readapta\xe7\xe3o, revers\xe3o, aproveitamento, reintegra\xe7\xe3o e recondu\xe7\xe3o.")
A.dpA=new E.au("O que \xe9 reintegra\xe7\xe3o?","O retorno do servidor demitido quando a demiss\xe3o \xe9 anulada, com ressarcimento das vantagens.")
A.dr2=new E.au("O que \xe9 readapta\xe7\xe3o?","A coloca\xe7\xe3o do servidor com limita\xe7\xe3o f\xedsica ou mental em cargo compat\xedvel com sua condi\xe7\xe3o.")
A.dt_=new E.au("O que \xe9 recondu\xe7\xe3o?","O retorno do servidor est\xe1vel ao cargo anteriormente ocupado, nas hip\xf3teses da lei.")
A.cft=x([A.dr4,A.dpA,A.dr2,A.dt_],y.j)
A.dyC=new B.cv("administrativo",8,"Formas de provimento","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-8.mp3",A.cft,"Sete formas de provimento: nomea\xe7\xe3o, promo\xe7\xe3o, readapta\xe7\xe3o, revers\xe3o, aproveitamento, reintegra\xe7\xe3o e recondu\xe7\xe3o.","")
A.dqK=new E.au("Quais s\xe3o os dois tipos de nomea\xe7\xe3o do artigo nono?","Em car\xe1ter efetivo e em comiss\xe3o, inclusive na condi\xe7\xe3o de interino.")
A.doD=new E.au("Cargo efetivo exige o qu\xea?","Concurso p\xfablico de provas ou de provas e t\xedtulos.")
A.dsP=new E.au("Cargo em comiss\xe3o \xe9 de que natureza?","De confian\xe7a, com livre nomea\xe7\xe3o e livre exonera\xe7\xe3o, para dire\xe7\xe3o, chefia e assessoramento.")
A.dsC=new E.au("O que o servidor efetivo adquire ap\xf3s o est\xe1gio probat\xf3rio?","Estabilidade, ap\xf3s avalia\xe7\xe3o de desempenho.")
A.clh=x([A.dqK,A.doD,A.dsP,A.dsC],y.j)
A.dxw=new B.cv("administrativo",9,"Nomea\xe7\xe3o para cargo efetivo e em comiss\xe3o","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-9.mp3",A.clh,"Nomea\xe7\xe3o efetiva vem de concurso; nomea\xe7\xe3o em comiss\xe3o \xe9 cargo de confian\xe7a, livre nomea\xe7\xe3o e exonera\xe7\xe3o.","")
A.dtX=new E.au("A nomea\xe7\xe3o para cargo efetivo depende de qu\xea?","De pr\xe9via habilita\xe7\xe3o em concurso p\xfablico de provas ou de provas e t\xedtulos.")
A.dsi=new E.au("Qual \xe9 a validade do concurso?","At\xe9 dois anos, prorrog\xe1vel uma \xfanica vez por igual per\xedodo.")
A.dpg=new E.au("Pode abrir novo concurso com aprovados aguardando?","N\xe3o, enquanto houver aprovado em concurso anterior com validade n\xe3o expirada.")
A.dpB=new E.au("Qual \xe9 a reserva de vagas para pessoas com defici\xeancia?","At\xe9 vinte por cento das vagas oferecidas no edital.")
A.cf6=x([A.dtX,A.dsi,A.dpg,A.dpB],y.j)
A.dyB=new B.cv("administrativo",10,"Concurso p\xfablico, validade e reserva de vagas","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-10.mp3",A.cf6,"Cargo efetivo exige concurso, respeitando classifica\xe7\xe3o, validade de at\xe9 dois anos prorrog\xe1vel uma vez e reserva de vagas.","")
A.duM=new E.au("Qual \xe9 a regra central do artigo primeiro?","O processo civil segue a Constitui\xe7\xe3o e o C\xf3digo.")
A.dui=new E.au("O que significa ordenar e disciplinar o processo?","As etapas e os atos do processo devem respeitar direitos fundamentais.")
A.dsj=new E.au("Como o juiz deve interpretar uma regra com mais de uma leitura poss\xedvel?","Quando uma regra admite mais de uma leitura, vale a leitura compat\xedvel com a Constitui\xe7\xe3o.")
A.dt8=new E.au("Qual exemplo mostra essa prote\xe7\xe3o na pr\xe1tica?","Uma cobran\xe7a n\xe3o pode atropelar o direito de defesa de quem \xe9 cobrado.")
A.cYC=x([A.duM,A.dui,A.dsj,A.dt8],y.j)
A.dyK=new B.cv("processo-civil",1,"A Constitui\xe7\xe3o manda no processo civil","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-1.mp3",A.cYC,"O artigo primeiro manda organizar, disciplinar e interpretar o processo civil conforme os valores e as normas fundamentais da Constitui\xe7\xe3o, sem abandonar as regras do pr\xf3prio C\xf3digo de Processo Civil.","")
A.dqF=new E.au("Quem come\xe7a o processo civil?","Quem tem interesse provoca o Judici\xe1rio.")
A.dqq=new E.au("Quem faz o processo andar depois do in\xedcio?","Depois do in\xedcio, o juiz faz o processo caminhar.")
A.dtf=new E.au("Existem exce\xe7\xf5es a essa regra?","A lei pode prever situa\xe7\xf5es diferentes.")
A.doC=new E.au("Como isso aparece em uma cobran\xe7a de aluguel?","A pessoa entra com a a\xe7\xe3o e o juiz determina os atos seguintes.")
A.cCw=x([A.dqF,A.dqq,A.dtf,A.doC],y.j)
A.dxp=new B.cv("processo-civil",2,"Quem come\xe7a o processo e quem faz ele andar","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-2.mp3",A.cCw,"O processo civil come\xe7a por iniciativa da parte interessada e depois se desenvolve por impulso oficial, salvo as exce\xe7\xf5es previstas em lei.","")
A.dsK=new E.au("Amea\xe7a ou les\xe3o a direito pode ficar fora do Judici\xe1rio?","Amea\xe7a ou les\xe3o a direito pode ser levada ao juiz.")
A.dpW=new E.au("A arbitragem \xe9 permitida?","\xc9 permitida na forma da lei.")
A.dtU=new E.au("O Estado deve promover solu\xe7\xe3o consensual?","O Estado deve promov\xea-la sempre que poss\xedvel.")
A.drB=new E.au("Quem deve estimular concilia\xe7\xe3o e media\xe7\xe3o?","Ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico.")
A.cLQ=x([A.dsK,A.dpW,A.dtU,A.drB],y.j)
A.dy2=new B.cv("processo-civil",3,"Nenhum direito fica sem porta no Judici\xe1rio","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-3.mp3",A.cLQ,"Amea\xe7a ou les\xe3o a direito n\xe3o pode ser exclu\xedda da aprecia\xe7\xe3o do Judici\xe1rio, e o artigo tamb\xe9m estimula arbitragem, concilia\xe7\xe3o, media\xe7\xe3o e outros meios consensuais.","")
A.doQ=new E.au("O que \xe9 prazo razo\xe1vel no processo?","O processo n\xe3o pode demorar sem justificativa.")
A.dpn=new E.au("O que significa solu\xe7\xe3o integral do m\xe9rito?","O juiz deve enfrentar o m\xe9rito do conflito.")
A.dtI=new E.au("O que \xe9 atividade satisfativa?","O resultado precisa produzir efeito pr\xe1tico.")
A.dsM=new E.au("Qual exemplo mostra resultado de verdade?","Ganhar a cobran\xe7a e conseguir receber o valor.")
A.cd7=x([A.doQ,A.dpn,A.dtI,A.dsM],y.j)
A.dxg=new B.cv("processo-civil",4,"Decis\xe3o em prazo razo\xe1vel e resultado de verdade","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-4.mp3",A.cd7,"As partes t\xeam direito a obter, em prazo razo\xe1vel, a solu\xe7\xe3o integral do m\xe9rito, incluindo a atividade que torna o resultado efetivo na vida real.","")
A.doP=new E.au("Quem deve agir com boa f\xe9 no processo?","Todos que participam do processo.")
A.dtx=new E.au("O que significa boa f\xe9 aqui?","Lealdade, honestidade e coer\xeancia.")
A.dp8=new E.au("O que a boa f\xe9 pro\xedbe?","Mentira, manobra desleal e abuso de direito processual.")
A.dq0=new E.au("Qual exemplo fere a boa f\xe9?","N\xe3o esconder documento decisivo nem inventar fato.")
A.cP0=x([A.doP,A.dtx,A.dp8,A.dq0],y.j)
A.dxl=new B.cv("processo-civil",5,"Boa f\xe9 para todo mundo no processo","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-5.mp3",A.cP0,"Toda pessoa que participa do processo, de qualquer forma, deve se comportar de acordo com a boa f\xe9, com lealdade, honestidade e respeito \xe0s regras.","")
A.dur=new E.au("Quem tem dever de cooperar no processo?","Vale para todos os sujeitos do processo.")
A.doZ=new E.au("Qual \xe9 o objetivo da coopera\xe7\xe3o?","Decis\xe3o de m\xe9rito justa e efetiva.")
A.dtT=new E.au("A coopera\xe7\xe3o ajuda no tempo do processo?","A coopera\xe7\xe3o tamb\xe9m ajuda no prazo razo\xe1vel.")
A.duH=new E.au("Como cooperar na pr\xe1tica?","Entregar documentos e esclarecer pontos confusos.")
A.cMs=x([A.dur,A.doZ,A.dtT,A.duH],y.j)
A.dxv=new B.cv("processo-civil",6,"Coopera\xe7\xe3o para uma decis\xe3o justa e efetiva","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-6.mp3",A.cMs,"Todos os sujeitos do processo devem cooperar entre si para obter, em tempo razo\xe1vel, uma decis\xe3o de m\xe9rito justa e efetiva.","")
A.dtM=new E.au("O que \xe9 paridade de tratamento?","Tratamento equilibrado entre as partes.")
A.dpE=new E.au("Em quais pontos a paridade deve valer?","Direitos, defesa, \xf4nus, deveres e san\xe7\xf5es.")
A.dth=new E.au("O que \xe9 contradit\xf3rio efetivo?","Chance real de falar e influenciar a decis\xe3o.")
A.drh=new E.au("Qual \xe9 o papel do juiz nessa garantia?","Zelar para que o equil\xedbrio aconte\xe7a.")
A.ccj=x([A.dtM,A.dpE,A.dth,A.drh],y.j)
A.dyF=new B.cv("processo-civil",7,"Tratamento igual para os dois lados","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-7.mp3",A.ccj,"As partes t\xeam paridade de tratamento em direitos, defesa, \xf4nus, deveres e san\xe7\xf5es, e o juiz deve zelar pelo contradit\xf3rio efetivo.","")
A.dpN=new E.au("O que s\xe3o fins sociais na decis\xe3o judicial?","A decis\xe3o deve servir \xe0 sociedade.")
A.dqS=new E.au("Por que o bem comum importa?","O interesse coletivo entra na aplica\xe7\xe3o da lei.")
A.dss=new E.au("Como a dignidade humana deve ser tratada?","Deve ser resguardada e promovida.")
A.dqX=new E.au("Quais crit\xe9rios o juiz deve observar?","Proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.")
A.cnA=x([A.dpN,A.dqS,A.dss,A.dqX],y.j)
A.dxH=new B.cv("processo-civil",8,"O juiz decide olhando para a sociedade e para a dignidade","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-8.mp3",A.cnA,"Ao aplicar o ordenamento jur\xeddico, o juiz deve atender aos fins sociais e ao bem comum, proteger a dignidade humana e observar proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.","")
A.dq_=new E.au("Qual \xe9 a regra geral sobre ouvir a parte?","Ouvir antes de decidir contra algu\xe9m.")
A.dtP=new E.au("Qual \xe9 a exce\xe7\xe3o de urg\xeancia?","Tutela provis\xf3ria de urg\xeancia.")
A.dpR=new E.au("Quais hip\xf3teses de tutela da evid\xeancia s\xe3o exce\xe7\xe3o?","Hip\xf3teses dos incisos dois e tr\xeas do artigo trezentos e onze.")
A.dsN=new E.au("Qual \xe9 a outra exce\xe7\xe3o prevista?","Decis\xe3o prevista no artigo setecentos e um.")
A.cfR=x([A.dq_,A.dtP,A.dpR,A.dsN],y.j)
A.dxb=new B.cv("processo-civil",9,"Ningu\xe9m perde sem ser ouvido antes","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-9.mp3",A.cfR,"Em regra, n\xe3o se profere decis\xe3o contra uma parte sem que ela seja previamente ouvida, com exce\xe7\xf5es legais para tutela de urg\xeancia, certas hip\xf3teses de tutela da evid\xeancia e a decis\xe3o do artigo setecentos e um.","")
A.dqL=new E.au("O que o artigo d\xe9cimo pro\xedbe?","Decis\xe3o surpresa sobre o fundamento.")
A.drY=new E.au("A regra vale em quais graus de jurisdi\xe7\xe3o?","Primeira inst\xe2ncia e tribunais.")
A.dsl=new E.au("Vale mesmo em mat\xe9ria de of\xedcio?","A parte deve poder se manifestar.")
A.ds3=new E.au("Qual exemplo mostra a regra funcionando?","Juiz percebe prescri\xe7\xe3o e abre prazo para debate.")
A.cI3=x([A.dqL,A.drY,A.dsl,A.ds3],y.j)
A.dxS=new B.cv("processo-civil",10,"Nada de decis\xe3o surpresa sobre o fundamento","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-10.mp3",A.cI3,"O juiz n\xe3o pode decidir com base em fundamento sobre o qual as partes n\xe3o tiveram oportunidade de se manifestar, mesmo em mat\xe9ria que ele deva conhecer de of\xedcio.","")
A.dre=new E.au("Qual \xe9 a regra geral do artigo primeiro?","O C\xf3digo vale em todo o territ\xf3rio brasileiro.")
A.dtK=new E.au("Quais tratados e regras s\xe3o ressalvados?","Tratados e regras de direito internacional.")
A.dqP=new E.au("O que s\xe3o as prerrogativas constitucionais citadas?","Presidente, ministros e ministros do Supremo em situa\xe7\xf5es constitucionais.")
A.dp4=new E.au("Quais processos especiais o texto menciona?","Processos da Justi\xe7a Militar e hip\xf3teses especiais do texto.")
A.cYo=x([A.dre,A.dtK,A.dqP,A.dp4],y.j)
A.dxy=new B.cv("processo-penal",1,"Onde vale o C\xf3digo de Processo Penal","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-1.mp3",A.cYo,"O processo penal \xe9 regido pelo C\xf3digo de Processo Penal em todo o territ\xf3rio brasileiro, com ressalvas para tratados, prerrogativas constitucionais, Justi\xe7a Militar e processos especiais indicados no texto.","")
A.dpq=new E.au("Quando a lei processual penal nova come\xe7a a valer?","A lei processual nova vale desde logo.")
A.dp6=new E.au("Os atos feitos sob a lei anterior continuam v\xe1lidos?","Continuam v\xe1lidos se foram feitos sob a lei antiga.")
A.dqo=new E.au("Qual \xe9 a ideia central do artigo?","N\xe3o refazer o passado s\xf3 porque a regra mudou.")
A.dpl=new E.au("Como isso aparece em uma audi\xeancia futura?","Nova regra de audi\xeancia vale para audi\xeancias futuras.")
A.cfh=x([A.dpq,A.dp6,A.dqo,A.dpl],y.j)
A.dy9=new B.cv("processo-penal",2,"Lei processual nova vale desde logo","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-2.mp3",A.cfh,"A lei processual penal se aplica desde logo aos atos futuros, sem prejudicar a validade dos atos j\xe1 realizados sob a lei anterior.","")
A.dou=new E.au("O que \xe9 interpreta\xe7\xe3o extensiva?","Ampliar o alcance da regra dentro do seu sentido.")
A.dr8=new E.au("O que \xe9 aplica\xe7\xe3o anal\xf3gica?","Aplicar solu\xe7\xe3o de caso parecido a situa\xe7\xe3o sem regra pr\xf3pria.")
A.drg=new E.au("Para que servem os princ\xedpios gerais de direito?","Ajudam a completar o sistema jur\xeddico.")
A.dpo=new E.au("Qual \xe9 o limite dessas ferramentas?","N\xe3o criar crime nem pena por analogia prejudicial.")
A.ctz=x([A.dou,A.dr8,A.drg,A.dpo],y.j)
A.dy4=new B.cv("processo-penal",3,"Quando a lei processual n\xe3o traz a resposta pronta","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-3.mp3",A.ctz,"A lei processual penal admite interpreta\xe7\xe3o extensiva, aplica\xe7\xe3o anal\xf3gica e suplemento dos princ\xedpios gerais de direito para preencher lacunas e resolver d\xfavidas.","")
A.dt7=new E.au("Quem exerce a pol\xedcia judici\xe1ria?","Autoridades policiais em suas circunscri\xe7\xf5es.")
A.drQ=new E.au("Qual \xe9 a finalidade da pol\xedcia judici\xe1ria?","Apurar infra\xe7\xf5es penais e autoria.")
A.dtn=new E.au("O que \xe9 circunscri\xe7\xe3o?","\xc1rea territorial de atua\xe7\xe3o da autoridade.")
A.dsb=new E.au("Autoridades administrativas podem ter fun\xe7\xe3o semelhante?","Autoridades administrativas podem ter fun\xe7\xe3o semelhante por lei.")
A.cQD=x([A.dt7,A.drQ,A.dtn,A.dsb],y.j)
A.dxP=new B.cv("processo-penal",4,"Pol\xedcia judici\xe1ria apura o fato e a autoria","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-4.mp3",A.cQD,"A pol\xedcia judici\xe1ria \xe9 exercida pelas autoridades policiais em suas circunscri\xe7\xf5es e tem por fim apurar infra\xe7\xf5es penais e sua autoria, sem excluir autoridades administrativas com a mesma fun\xe7\xe3o por lei.","")
A.dqD=new E.au("Quando o inqu\xe9rito come\xe7a de of\xedcio?","A pr\xf3pria autoridade policial inicia nos crimes de a\xe7\xe3o p\xfablica.")
A.dpa=new E.au("Quem pode requisitar ou requerer o inqu\xe9rito?","Juiz, Minist\xe9rio P\xfablico, ofendido ou representante.")
A.dqm=new E.au("Sem representa\xe7\xe3o, o inqu\xe9rito pode come\xe7ar?","Sem ela, certos inqu\xe9ritos n\xe3o come\xe7am.")
A.dpc=new E.au("Como fica o crime de a\xe7\xe3o privada?","S\xf3 a requerimento de quem pode intent\xe1-la.")
A.cnz=x([A.dqD,A.dpa,A.dqm,A.dpc],y.j)
A.dxX=new B.cv("processo-penal",5,"Como o inqu\xe9rito policial come\xe7a","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-5.mp3",A.cnz,"Nos crimes de a\xe7\xe3o p\xfablica, o inqu\xe9rito pode come\xe7ar de of\xedcio, por requisi\xe7\xe3o judicial ou do Minist\xe9rio P\xfablico, ou a requerimento do ofendido ou de seu representante, com regras especiais para representa\xe7\xe3o e a\xe7\xe3o privada.","")
A.duL=new E.au("O que fazer com o local do fato?","Preservar estado e conserva\xe7\xe3o at\xe9 os peritos.")
A.dqz=new E.au("Como tratar objetos e provas?","Apreender objetos e colher elementos de esclarecimento.")
A.dr6=new E.au("Quem deve ser ouvido no in\xedcio?","Ouvir ofendido e indiciado com as garantias aplic\xe1veis.")
A.dub=new E.au("O que mais deve ser apurado sobre o indiciado e seus filhos?","Antecedentes, vida pregressa e informa\xe7\xf5es sobre filhos da pessoa presa.")
A.cAk=x([A.duL,A.dqz,A.dr6,A.dub],y.j)
A.dyH=new B.cv("processo-penal",6,"Primeiros cuidados da pol\xedcia ao saber do crime","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-6.mp3",A.cAk,"Ao saber da infra\xe7\xe3o penal, a autoridade policial deve preservar o local, apreender objetos ligados ao fato ap\xf3s libera\xe7\xe3o pericial, colher provas, ouvir envolvidos e adotar as demais provid\xeancias listadas no artigo.","")
A.dpF=new E.au("Para que serve a reprodu\xe7\xe3o simulada?","Testar se o fato poderia ocorrer daquele modo.")
A.dp2=new E.au("Quem pode realiz\xe1-la?","A autoridade policial.")
A.duE=new E.au("Qual \xe9 o limite expresso no artigo?","N\xe3o contrariar moralidade nem ordem p\xfablica.")
A.dp3=new E.au("Qual exemplo mostra sua utilidade?","Simular trajeto, tempo e campo de vis\xe3o.")
A.cMk=x([A.dpF,A.dp2,A.duE,A.dp3],y.j)
A.dxI=new B.cv("processo-penal",7,"Reprodu\xe7\xe3o simulada dos fatos","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-7.mp3",A.cMk,"Para verificar se a infra\xe7\xe3o poderia ter sido praticada de determinado modo, a autoridade policial pode fazer a reprodu\xe7\xe3o simulada dos fatos, desde que n\xe3o contrarie a moralidade ou a ordem p\xfablica.","")
A.du8=new E.au("Qual \xe9 a situa\xe7\xe3o tratada no artigo oitavo?","Pris\xe3o em flagrante.")
A.dut=new E.au("O que o artigo manda observar?","Observar o cap\xedtulo espec\xedfico do C\xf3digo.")
A.dsx=new E.au("Para que servem essas regras pr\xf3prias?","Aplicar hip\xf3teses, formalidades e garantias pr\xf3prias.")
A.ds4=new E.au("Como isso aparece em uma deten\xe7\xe3o ap\xf3s furto?","Pessoa detida logo ap\xf3s o fato \xe9 levada \xe0 autoridade policial.")
A.c7B=x([A.du8,A.dut,A.dsx,A.ds4],y.j)
A.dxz=new B.cv("processo-penal",8,"Pris\xe3o em flagrante segue regras pr\xf3prias","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-8.mp3",A.c7B,"Havendo pris\xe3o em flagrante, deve ser observado o cap\xedtulo do C\xf3digo que trata especificamente dessa pris\xe3o, com suas hip\xf3teses, formalidades e garantias.","")
A.dsB=new E.au("Como as pe\xe7as do inqu\xe9rito devem ficar?","As pe\xe7as do inqu\xe9rito ficam reunidas.")
A.dtE=new E.au("Por que reduzir os atos a escrito?","Registro formal dos atos.")
A.dpd=new E.au("Para que serve a rubrica da autoridade?","A autoridade rubrica as pe\xe7as datilografadas.")
A.dsh=new E.au("Qual \xe9 a finalidade dessa organiza\xe7\xe3o?","Organiza\xe7\xe3o, controle e confiabilidade.")
A.cYl=x([A.dsB,A.dtE,A.dpd,A.dsh],y.j)
A.dxR=new B.cv("processo-penal",9,"Inqu\xe9rito organizado em um s\xf3 processado","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-9.mp3",A.cYl,"Todas as pe\xe7as do inqu\xe9rito policial devem ficar reunidas em um s\xf3 processado, reduzidas a escrito ou datilografadas e, nesse caso, rubricadas pela autoridade.","")
A.doW=new E.au("Qual \xe9 o prazo do inqu\xe9rito com indiciado preso?","Prazo de dez dias.")
A.dr1=new E.au("Qual \xe9 o prazo com indiciado solto?","Prazo de trinta dias, com ou sem fian\xe7a.")
A.dpD=new E.au("O que acontece no relat\xf3rio final?","A autoridade relata o apurado e envia ao juiz.")
A.dp0=new E.au("E se o fato for dif\xedcil e o indiciado estiver solto?","Com indiciado solto, pode pedir devolu\xe7\xe3o para novas dilig\xeancias.")
A.cMF=x([A.doW,A.dr1,A.dpD,A.dp0],y.j)
A.dxe=new B.cv("processo-penal",10,"Prazos para terminar o inqu\xe9rito","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-10.mp3",A.cMF,"O inqu\xe9rito deve terminar em dez dias se o indiciado estiver preso em flagrante ou preventivamente, e em trinta dias se estiver solto, com relat\xf3rio final e possibilidade de novas dilig\xeancias quando o fato for dif\xedcil e o indiciado estiver solto.","")
A.doY=new E.au("Para que serve a CLT?","Re\xfane as regras das rela\xe7\xf5es individuais e coletivas de trabalho.")
A.du9=new E.au("Rela\xe7\xf5es individuais s\xe3o o qu\xea?","As rela\xe7\xf5es entre um empregado e o seu empregador.")
A.dqR=new E.au("Rela\xe7\xf5es coletivas envolvem quem?","Grupos, como sindicatos e categorias de trabalhadores.")
A.dpe=new E.au("Onde procurar a regra do trabalho?","Primeiro na CLT, o conjunto central dessas normas.")
A.cSo=x([A.doY,A.du9,A.dqR,A.dpe],y.j)
A.dy6=new B.cv("trabalho",1,"O que \xe9 a CLT","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-1.mp3",A.cSo,"A CLT concentra as regras do trabalho no Brasil, para o empregado sozinho e para os trabalhadores em grupo.","")
A.dt1=new E.au("Quem \xe9 empregador?","A empresa que assume os riscos, admite, assalaria e dirige o trabalho pessoal.")
A.dse=new E.au("Quem arca com o preju\xedzo do neg\xf3cio?","A empresa, nunca o empregado.")
A.dqW=new E.au("Quem se equipara a empregador?","Profissionais liberais e entidades sem fins lucrativos que contratam empregados.")
A.dox=new E.au("Mesmos s\xf3cios formam grupo de empresas?","N\xe3o sozinho. \xc9 preciso interesse integrado, comunh\xe3o de interesses e atua\xe7\xe3o conjunta.")
A.cRl=x([A.dt1,A.dse,A.dqW,A.dox],y.j)
A.dxx=new B.cv("trabalho",2,"Quem \xe9 o empregador","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-2.mp3",A.cRl,"Empregador \xe9 quem assume o risco, contrata, paga e comanda o trabalho.","")
A.dpp=new E.au("Quem \xe9 empregado?","Pessoa f\xedsica que presta servi\xe7o n\xe3o eventual, sob depend\xeancia e mediante sal\xe1rio.")
A.dov=new E.au("Empresa pode ser empregada?","N\xe3o. Empregado \xe9 sempre pessoa f\xedsica.")
A.dst=new E.au("O que \xe9 servi\xe7o n\xe3o eventual?","Trabalho cont\xednuo e regular, n\xe3o um bico isolado.")
A.drN=new E.au("Trabalho manual vale menos?","N\xe3o. N\xe3o h\xe1 distin\xe7\xe3o entre trabalho intelectual, t\xe9cnico ou manual.")
A.cnC=x([A.dpp,A.dov,A.dst,A.drN],y.j)
A.dy3=new B.cv("trabalho",3,"Quem \xe9 o empregado","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-3.mp3",A.cnC,"Empregado \xe9 pessoa f\xedsica, com trabalho cont\xednuo, subordina\xe7\xe3o e sal\xe1rio.","")
A.dpf=new E.au("O que conta como servi\xe7o efetivo?","O per\xedodo \xe0 disposi\xe7\xe3o do empregador, executando ou aguardando ordens.")
A.dqu=new E.au("Esperar ordem conta?","Sim, porque o empregado n\xe3o est\xe1 livre nesse tempo.")
A.dsZ=new E.au("Existe exce\xe7\xe3o?","Sim, quando regra especial disser expressamente o contr\xe1rio.")
A.dua=new E.au("A empresa pode decidir sozinha?","N\xe3o. \xc9 preciso disposi\xe7\xe3o expressa na lei.")
A.cqE=x([A.dpf,A.dqu,A.dsZ,A.dua],y.j)
A.dxW=new B.cv("trabalho",4,"Tempo de servi\xe7o efetivo","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-4.mp3",A.cqE,"Tempo \xe0 disposi\xe7\xe3o do empregador \xe9 tempo de servi\xe7o, mesmo aguardando ordens.","")
A.dtq=new E.au("Trabalho de igual valor pede o qu\xea?","Sal\xe1rio igual, sem distin\xe7\xe3o de sexo.")
A.dsH=new E.au("O que define o sal\xe1rio?","O valor do trabalho, e n\xe3o quem o realiza.")
A.dtl=new E.au("Igual valor \xe9 s\xf3 cargo id\xeantico?","N\xe3o. Olha-se a realidade do trabalho, a responsabilidade e a entrega.")
A.dr9=new E.au("Diferen\xe7a sem justificativa vale?","N\xe3o. Deve ser corrigida, com cobran\xe7a dos atrasados.")
A.cVh=x([A.dtq,A.dsH,A.dtl,A.dr9],y.j)
A.dyE=new B.cv("trabalho",5,"Sal\xe1rio igual para trabalho igual","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-5.mp3",A.cVh,"Sal\xe1rio se mede pelo valor do trabalho, nunca pelo sexo de quem trabalha.","")
A.du5=new E.au("Trabalhar em casa muda os direitos?","N\xe3o, havendo rela\xe7\xe3o de emprego os direitos s\xe3o os mesmos.")
A.dqT=new E.au("O que define o emprego?","Trabalho cont\xednuo, subordina\xe7\xe3o e sal\xe1rio, e n\xe3o o endere\xe7o.")
A.dpT=new E.au("Ordem por aplicativo conta?","Sim. Meios telem\xe1ticos equivalem ao comando pessoal e direto.")
A.dsk=new E.au("Controle por sistema \xe9 subordina\xe7\xe3o?","Sim, do mesmo jeito que o chefe presente na sala.")
A.c5x=x([A.du5,A.dqT,A.dpT,A.dsk],y.j)
A.dya=new B.cv("trabalho",6,"Trabalho em casa","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-6.mp3",A.c5x,"O lugar do trabalho n\xe3o muda o direito. Em casa ou na empresa, o v\xednculo \xe9 o mesmo.","")
A.duy=new E.au("A CLT vale para todos?","N\xe3o. Dom\xe9sticos, rurais e funcion\xe1rios p\xfablicos ficam fora, em regra.")
A.dpY=new E.au("Quem \xe9 empregado dom\xe9stico?","Quem presta servi\xe7o n\xe3o econ\xf4mico a pessoa ou fam\xedlia, na resid\xeancia.")
A.dto=new E.au("Quem \xe9 trabalhador rural?","Quem exerce fun\xe7\xe3o ligada \xe0 agricultura e \xe0 pecu\xe1ria, sem car\xe1ter industrial ou comercial.")
A.drr=new E.au("Esses grupos est\xe3o desprotegidos?","N\xe3o. Seguem leis e regimes pr\xf3prios.")
A.cAj=x([A.duy,A.dpY,A.dto,A.drr],y.j)
A.dxE=new B.cv("trabalho",7,"Quem fica fora da CLT","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-7.mp3",A.cAj,"Dom\xe9sticos, rurais e servidores p\xfablicos t\xeam regimes pr\xf3prios, fora da CLT.","")
A.dsr=new E.au("Sem regra para o caso, decide como?","Por jurisprud\xeancia, analogia, equidade, princ\xedpios, usos e costumes e direito comparado.")
A.dqU=new E.au("O que \xe9 jurisprud\xeancia?","O conjunto de decis\xf5es dos tribunais em casos parecidos.")
A.duh=new E.au("O que \xe9 analogia?","Aplicar ao caso novo a solu\xe7\xe3o de caso semelhante j\xe1 regulado.")
A.drT=new E.au("Qual \xe9 o limite da decis\xe3o?","Nenhum interesse particular ou de classe prevalece sobre o interesse p\xfablico.")
A.cyN=x([A.dsr,A.dqU,A.duh,A.drT],y.j)
A.dxn=new B.cv("trabalho",8,"Quando falta regra na lei","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-8.mp3",A.cyN,"Faltando lei, o juiz usa decis\xf5es anteriores, semelhan\xe7as, equidade e princ\xedpios, protegendo o interesse p\xfablico.","")
A.dtg=new E.au("Acordo para fugir da CLT vale?","N\xe3o. \xc9 nulo de pleno direito.")
A.dqb=new E.au("Quais atos s\xe3o nulos?","Os praticados para desvirtuar, impedir ou fraudar a CLT.")
A.dtB=new E.au("Nulo de pleno direito significa o qu\xea?","N\xe3o vale, como se nunca tivesse existido, de forma autom\xe1tica.")
A.drJ=new E.au("O que vence, papel ou realidade?","A realidade dos fatos da rela\xe7\xe3o de trabalho.")
A.cDl=x([A.dtg,A.dqb,A.dtB,A.drJ],y.j)
A.dxU=new B.cv("trabalho",9,"Fraude \xe0 CLT \xe9 nula","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-9.mp3",A.cDl,"Truque para fugir da CLT n\xe3o vale. A realidade do trabalho fala mais alto que o papel.","")
A.dpJ=new E.au("Empresa mudou de dono, e os direitos?","Continuam. Altera\xe7\xe3o na estrutura jur\xeddica n\xe3o afeta direitos adquiridos.")
A.doN=new E.au("O que \xe9 estrutura jur\xeddica?","A forma legal da empresa, s\xf3cios, tipo de sociedade e nome registrado.")
A.dqV=new E.au("O tempo de servi\xe7o zera?","N\xe3o. O contrato continua e o tempo segue contando.")
A.dsG=new E.au("Quem assume as obriga\xe7\xf5es?","O novo respons\xe1vel pela empresa.")
A.cKB=x([A.dpJ,A.doN,A.dqV,A.dsG],y.j)
A.dyx=new B.cv("trabalho",10,"Mudan\xe7a na empresa","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-10.mp3",A.cKB,"A empresa pode mudar de dono e de forma. Os direitos j\xe1 adquiridos n\xe3o mudam junto.","")
A.dpU=new E.au("Para que serve o CTN?","Regula o sistema tribut\xe1rio e traz as normas gerais do direito tribut\xe1rio.")
A.dsD=new E.au("Vale para quais entes?","Uni\xe3o, estados, Distrito Federal e munic\xedpios.")
A.ds2=new E.au("O CTN cria cada imposto?","N\xe3o. Ele traz as regras gerais de funcionamento do sistema.")
A.dps=new E.au("Qual \xe9 o fundamento dele?","A Constitui\xe7\xe3o Federal.")
A.csO=x([A.dpU,A.dsD,A.ds2,A.dps],y.j)
A.dxG=new B.cv("tributario",1,"Para que serve o CTN","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-1.mp3",A.csO,"O CTN \xe9 a lei geral que organiza o sistema tribut\xe1rio brasileiro para todos os entes.","")
A.dsY=new E.au("O que rege o sistema tribut\xe1rio?","Constitui\xe7\xe3o, leis complementares, resolu\xe7\xf5es do Senado e leis de cada ente.")
A.dsI=new E.au("Quem desenha o mapa dos tributos?","A Constitui\xe7\xe3o, definindo a compet\xeancia de cada ente.")
A.duj=new E.au("Cada ente legisla onde?","S\xf3 dentro dos limites da sua compet\xeancia.")
A.drd=new E.au("Munic\xedpio pode criar imposto estadual?","N\xe3o. Seria invas\xe3o de compet\xeancia e cobran\xe7a inv\xe1lida.")
A.cLE=x([A.dsY,A.dsI,A.duj,A.drd],y.j)
A.dy0=new B.cv("tributario",2,"As regras do sistema tribut\xe1rio","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-2.mp3",A.cLE,"O sistema tribut\xe1rio \xe9 uma pir\xe2mide de regras, com a Constitui\xe7\xe3o no topo.","")
A.dra=new E.au("O que \xe9 tributo?","Presta\xe7\xe3o pecuni\xe1ria compuls\xf3ria, criada por lei, que n\xe3o \xe9 san\xe7\xe3o de ato il\xedcito.")
A.dq6=new E.au("Compuls\xf3ria significa o qu\xea?","Obrigat\xf3ria. N\xe3o \xe9 escolha nem doa\xe7\xe3o.")
A.dsF=new E.au("Multa \xe9 tributo?","N\xe3o. Multa \xe9 puni\xe7\xe3o por infra\xe7\xe3o.")
A.drG=new E.au("Como o tributo \xe9 cobrado?","Por atividade administrativa plenamente vinculada \xe0 lei.")
A.cgn=x([A.dra,A.dq6,A.dsF,A.drG],y.j)
A.dyg=new B.cv("tributario",3,"O que \xe9 tributo","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-3.mp3",A.cgn,"Tributo \xe9 pagamento obrigat\xf3rio em dinheiro, criado por lei, sem ser castigo.","")
A.drL=new E.au("O que define a natureza do tributo?","O fato gerador da respectiva obriga\xe7\xe3o.")
A.dqe=new E.au("O nome dado pela lei importa?","N\xe3o. Denomina\xe7\xe3o e caracter\xedsticas formais s\xe3o irrelevantes.")
A.dtc=new E.au("O destino do dinheiro importa?","N\xe3o. A destina\xe7\xe3o da arrecada\xe7\xe3o tamb\xe9m \xe9 irrelevante.")
A.drq=new E.au("O que \xe9 fato gerador?","O acontecimento que faz nascer a obriga\xe7\xe3o de pagar.")
A.cMR=x([A.drL,A.dqe,A.dtc,A.drq],y.j)
A.dyo=new B.cv("tributario",4,"Natureza do tributo e fato gerador","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-4.mp3",A.cMR,"Em tributo, o nome n\xe3o manda. Quem revela a natureza da cobran\xe7a \xe9 o fato gerador.","")
A.dsE=new E.au("Quais s\xe3o as esp\xe9cies de tributo?","Impostos, taxas e contribui\xe7\xf5es de melhoria.")
A.dsR=new E.au("Imposto exige servi\xe7o em troca?","N\xe3o. Ele financia a m\xe1quina p\xfablica como um todo.")
A.ds1=new E.au("Taxa \xe9 cobrada por qu\xea?","Por servi\xe7o p\xfablico espec\xedfico ou pelo exerc\xedcio do poder de pol\xedcia.")
A.ds8=new E.au("Contribui\xe7\xe3o de melhoria cobra de quem?","De quem teve o im\xf3vel valorizado por obra p\xfablica.")
A.cBQ=x([A.dsE,A.dsR,A.ds1,A.ds8],y.j)
A.dxt=new B.cv("tributario",5,"Impostos, taxas e contribui\xe7\xf5es de melhoria","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-5.mp3",A.cBQ,"Imposto financia tudo, taxa paga servi\xe7o ou fiscaliza\xe7\xe3o e contribui\xe7\xe3o de melhoria cobra do valorizado pela obra.","")
A.dos=new E.au("Compet\xeancia tribut\xe1ria inclui o qu\xea?","A compet\xeancia legislativa plena sobre o tributo atribu\xeddo.")
A.duf=new E.au("Plena significa ilimitada?","N\xe3o. Valem os limites da Constitui\xe7\xe3o e das normas gerais.")
A.dqY=new E.au("O ente precisa de autoriza\xe7\xe3o de outro?","N\xe3o. Dentro do seu campo, legisla por inteiro.")
A.dtr=new E.au("Quais leis limitam estados e munic\xedpios?","Constitui\xe7\xf5es estaduais, leis org\xe2nicas e o pr\xf3prio CTN.")
A.cPn=x([A.dos,A.duf,A.dqY,A.dtr],y.j)
A.dxY=new B.cv("tributario",6,"Compet\xeancia tribut\xe1ria plena","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-6.mp3",A.cPn,"Quem tem compet\xeancia legisla por completo sobre o seu tributo, dentro da moldura constitucional.","")
A.dtL=new E.au("Pode delegar o poder de criar tributo?","N\xe3o. A compet\xeancia tribut\xe1ria \xe9 indeleg\xe1vel.")
A.dqQ=new E.au("O que pode ser atribu\xeddo a outro ente?","Arrecadar, fiscalizar e executar atos em mat\xe9ria tribut\xe1ria.")
A.dq7=new E.au("A atribui\xe7\xe3o pode ser revogada?","Sim, a qualquer tempo, por ato unilateral de quem a conferiu.")
A.drj=new E.au("Banco que recebe guia \xe9 delega\xe7\xe3o?","N\xe3o. \xc9 s\xf3 tarefa operacional de arrecada\xe7\xe3o.")
A.cj_=x([A.dtL,A.dqQ,A.dq7,A.drj],y.j)
A.dxm=new B.cv("tributario",7,"Compet\xeancia n\xe3o se delega","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-7.mp3",A.cj_,"O poder de criar tributo n\xe3o se delega. S\xf3 o trabalho de arrecadar e fiscalizar muda de m\xe3os.","")
A.dpk=new E.au("Ente n\xe3o criou o tributo, outro pode?","N\xe3o. O n\xe3o exerc\xedcio n\xe3o transfere a compet\xeancia.")
A.dta=new E.au("A compet\xeancia se perde com o tempo?","N\xe3o. Continua com o ente que a Constitui\xe7\xe3o escolheu.")
A.dsu=new E.au("Por que essa regra existe?","Para manter o equil\xedbrio da federa\xe7\xe3o e a seguran\xe7a do contribuinte.")
A.ds6=new E.au("O ente pode criar depois?","Sim, pode exercer a compet\xeancia quando resolver.")
A.czi=x([A.dpk,A.dta,A.dsu,A.ds6],y.j)
A.dyc=new B.cv("tributario",8,"N\xe3o usar a compet\xeancia","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-8.mp3",A.czi,"Compet\xeancia tribut\xe1ria n\xe3o se perde por falta de uso e n\xe3o passa para outro ente.","")
A.due=new E.au("Pode criar tributo sem lei?","N\xe3o. \xc9 vedado instituir ou majorar tributo sem lei.")
A.drC=new E.au("Pode cobrar sobre fato passado?","N\xe3o. Fato anterior \xe0 lei n\xe3o pode ser tributado por ela.")
A.dtF=new E.au("Um ente cobra imposto do outro?","N\xe3o. Vale a imunidade rec\xedproca entre os entes.")
A.dr7=new E.au("Livro e templo pagam imposto?","N\xe3o. H\xe1 imunidade para templos, livros, jornais, peri\xf3dicos e papel de impress\xe3o.")
A.cSK=x([A.due,A.drC,A.dtF,A.dr7],y.j)
A.dyJ=new B.cv("tributario",9,"Limites ao poder de tributar","2 min 20 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-9.mp3",A.cSK,"O artigo nove re\xfane as cercas do poder de tributar e protege contribuinte, entes, religi\xe3o, educa\xe7\xe3o e cultura.","")
A.dsV=new E.au("Pode tributar para barrar o tr\xe1fego?","N\xe3o. \xc9 vedado limitar o tr\xe1fego de pessoas ou bens por tributos.")
A.dsA=new E.au("Vale entre estados e munic\xedpios?","Sim, para tributos interestaduais e intermunicipais.")
A.dp5=new E.au("Qual \xe9 a exce\xe7\xe3o?","O ped\xe1gio pelo uso de vias conservadas pelo poder p\xfablico.")
A.duI=new E.au("Por que o ped\xe1gio \xe9 permitido?","Porque paga a conserva\xe7\xe3o da via, e n\xe3o \xe9 barreira de circula\xe7\xe3o.")
A.csi=x([A.dsV,A.dsA,A.dp5,A.duI],y.j)
A.dy7=new B.cv("tributario",10,"Tributo n\xe3o pode barrar a circula\xe7\xe3o","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-10.mp3",A.csi,"Tributo n\xe3o vira barreira entre estados e munic\xedpios. S\xf3 o ped\xe1gio pela via conservada fica fora da proibi\xe7\xe3o.","")
A.drt=new E.au("O que o artigo primeiro estabelece?","Normas de prote\xe7\xe3o e defesa do consumidor.")
A.dqg=new E.au("Essas normas s\xe3o de que natureza?","De ordem p\xfablica e de interesse social.")
A.doJ=new E.au("Um contrato pode afastar essa prote\xe7\xe3o?","N\xe3o, a cl\xe1usula que retira direito do c\xf3digo pode ser inv\xe1lida.")
A.drs=new E.au("Por que o interesse \xe9 social?","Porque o problema repetido de muitos consumidores vira problema coletivo.")
A.c8I=x([A.drt,A.dqg,A.doJ,A.drs],y.j)
A.dyi=new B.cv("consumidor",1,"Prote\xe7\xe3o do consumidor \xe9 assunto de todos","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-1.mp3",A.c8I,"O C\xf3digo de Defesa do Consumidor protege quem compra por regra de ordem p\xfablica e de interesse social, que contrato nenhum pode afastar.","")
A.dsT=new E.au("Quem \xe9 consumidor?","Quem adquire ou utiliza produto ou servi\xe7o como destinat\xe1rio final.")
A.dpC=new E.au("Empresa pode ser consumidora?","Sim, pessoa jur\xeddica tamb\xe9m pode ser consumidora.")
A.duo=new E.au("Quem usa sem ter comprado \xe9 consumidor?","Sim, a lei fala em adquire ou utiliza.")
A.dpx=new E.au("A coletividade \xe9 protegida?","Sim, o par\xe1grafo \xfanico equipara a coletividade a consumidor.")
A.cx5=x([A.dsT,A.dpC,A.duo,A.dpx],y.j)
A.dyv=new B.cv("consumidor",2,"Quem \xe9 consumidor","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-2.mp3",A.cx5,"Consumidor \xe9 pessoa f\xedsica, jur\xeddica ou coletividade que adquire ou utiliza produto ou servi\xe7o como destinat\xe1rio final.","")
A.dpI=new E.au("Quem \xe9 fornecedor?","Quem produz, distribui, comercializa produto ou presta servi\xe7o.")
A.dpX=new E.au("\xd3rg\xe3o p\xfablico pode ser fornecedor?","Sim, pessoa jur\xeddica p\xfablica tamb\xe9m entra na defini\xe7\xe3o.")
A.doM=new E.au("O que \xe9 produto?","Qualquer bem m\xf3vel ou im\xf3vel, material ou imaterial.")
A.doI=new E.au("Banco e seguro s\xe3o servi\xe7o?","Sim, inclusive atividades banc\xe1rias, financeiras, de cr\xe9dito e securit\xe1rias.")
A.cm6=x([A.dpI,A.dpX,A.doM,A.doI],y.j)
A.dyG=new B.cv("consumidor",3,"Quem \xe9 fornecedor, produto e servi\xe7o","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-3.mp3",A.cm6,"Fornecedor \xe9 toda a cadeia que produz, importa, distribui, vende ou presta servi\xe7o, e produto e servi\xe7o t\xeam defini\xe7\xe3o ampla.","")
A.dtu=new E.au("Qual \xe9 o objetivo da pol\xedtica nacional?","Atender necessidades do consumidor com dignidade, sa\xfade, seguran\xe7a e harmonia.")
A.dsJ=new E.au("Qual \xe9 o primeiro princ\xedpio?","Reconhecer a vulnerabilidade do consumidor no mercado.")
A.dte=new E.au("A lei quer guerra com as empresas?","N\xe3o, quer harmoniza\xe7\xe3o de interesses com prote\xe7\xe3o do lado mais fraco.")
A.dug=new E.au("Educa\xe7\xe3o do consumidor entra onde?","\xc9 princ\xedpio expresso, junto com informa\xe7\xe3o sobre direitos e deveres.")
A.c9M=x([A.dtu,A.dsJ,A.dte,A.dug],y.j)
A.dyu=new B.cv("consumidor",4,"A pol\xedtica nacional das rela\xe7\xf5es de consumo","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-4.mp3",A.c9M,"A pol\xedtica nacional protege o consumidor vulner\xe1vel com educa\xe7\xe3o, fiscaliza\xe7\xe3o e harmonia entre quem compra e quem vende.","")
A.dry=new E.au("Quem ajuda o consumidor carente?","A assist\xeancia jur\xeddica integral e gratuita.")
A.dtw=new E.au("Quem cuida dos casos coletivos?","As promotorias de justi\xe7a de defesa do consumidor.")
A.dsS=new E.au("Onde resolver conflito de menor valor?","Nos juizados especiais de pequenas causas.")
A.dq9=new E.au("Associa\xe7\xf5es t\xeam papel na lei?","Sim, o poder p\xfablico deve estimular sua cria\xe7\xe3o e desenvolvimento.")
A.ctM=x([A.dry,A.dtw,A.dsS,A.dq9],y.j)
A.dxf=new B.cv("consumidor",5,"Os instrumentos de defesa do consumidor","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-5.mp3",A.ctM,"Assist\xeancia gratuita, promotorias, delegacias especializadas, juizados e associa\xe7\xf5es executam a defesa do consumidor.","")
A.dqw=new E.au("Qual \xe9 o primeiro direito b\xe1sico?","Prote\xe7\xe3o da vida, da sa\xfade e da seguran\xe7a.")
A.dtQ=new E.au("Informa\xe7\xe3o clara \xe9 direito b\xe1sico?","Sim, com quantidade, caracter\xedsticas, qualidade, pre\xe7o e riscos.")
A.dp9=new E.au("Quando inverte o \xf4nus da prova?","Quando a alega\xe7\xe3o \xe9 veross\xedmil ou o consumidor \xe9 hipossuficiente.")
A.dsU=new E.au("Dano moral entra na lista?","Sim, preven\xe7\xe3o e repara\xe7\xe3o de danos patrimoniais e morais.")
A.cE5=x([A.dqw,A.dtQ,A.dp9,A.dsU],y.j)
A.dys=new B.cv("consumidor",6,"Os direitos b\xe1sicos do consumidor","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-6.mp3",A.cE5,"O artigo sexto lista direitos b\xe1sicos como seguran\xe7a, informa\xe7\xe3o clara, prote\xe7\xe3o contra abusos e repara\xe7\xe3o de danos.","")
A.dpt=new E.au("O c\xf3digo exclui outros direitos?","N\xe3o, ele \xe9 piso de prote\xe7\xe3o, n\xe3o teto.")
A.duC=new E.au("Que outras fontes valem?","Tratados, outras leis, regulamentos, princ\xedpios, analogia, costumes e equidade.")
A.dq4=new E.au("O que \xe9 responder solidariamente?","Cada respons\xe1vel pode ser cobrado pela repara\xe7\xe3o inteira.")
A.doK=new E.au("Quem se acerta depois?","As empresas respons\xe1veis se acertam entre si.")
A.caN=x([A.dpt,A.duC,A.dq4,A.doK],y.j)
A.dxu=new B.cv("consumidor",7,"Outros direitos al\xe9m do c\xf3digo","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-7.mp3",A.caN,"Direitos de outras leis, tratados e princ\xedpios somam ao c\xf3digo, e v\xe1rios autores da ofensa respondem solidariamente.","")
A.dpK=new E.au("Produto pode oferecer risco?","S\xf3 o risco normal e previs\xedvel pela natureza e frui\xe7\xe3o.")
A.du4=new E.au("Mesmo com risco normal, o que \xe9 obrigat\xf3rio?","Dar informa\xe7\xf5es necess\xe1rias e adequadas ao consumidor.")
A.dsO=new E.au("Produto industrial informa como?","Por impressos apropriados que acompanham o produto.")
A.dsa=new E.au("O que a lei pro\xedbe de verdade?","O risco escondido, sem aviso ao consumidor.")
A.cKD=x([A.dpK,A.du4,A.dsO,A.dsa],y.j)
A.dyp=new B.cv("consumidor",8,"Produtos e servi\xe7os n\xe3o podem oferecer risco escondido","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-8.mp3",A.cKD,"Produtos e servi\xe7os n\xe3o podem trazer risco escondido, e risco normal exige informa\xe7\xe3o clara que acompanha o produto.","")
A.dr0=new E.au("Produto perigoso pode ser vendido?","Pode, mas com informa\xe7\xe3o ostensiva e adequada sobre o perigo.")
A.dru=new E.au("O que \xe9 informa\xe7\xe3o ostensiva?","Aviso bem vis\xedvel, que chama aten\xe7\xe3o de quem pega o produto.")
A.dtH=new E.au("Avisar \xe9 a \xfanica obriga\xe7\xe3o?","N\xe3o, outras medidas cab\xedveis podem ser exigidas em cada caso.")
A.doA=new E.au("Letra mi\xfada no verso basta?","N\xe3o, o aviso precisa ser ostensivo e compreens\xedvel.")
A.cu1=x([A.dr0,A.dru,A.dtH,A.doA],y.j)
A.dxT=new B.cv("consumidor",9,"Aviso ostensivo para produto perigoso","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-9.mp3",A.cu1,"Produto potencialmente nocivo ou perigoso exige aviso ostensivo e adequado, sem preju\xedzo de outras medidas de prote\xe7\xe3o.","")
A.dr5=new E.au("Produto de alto risco pode ser vendido?","N\xe3o, se o fornecedor sabe ou deveria saber do alto grau de perigo.")
A.doG=new E.au("E se o perigo aparece depois da venda?","Comunicar imediatamente autoridades e consumidores por an\xfancios.")
A.dt3=new E.au("Quem paga os an\xfancios do chamamento?","O pr\xf3prio fornecedor, \xe0s suas expensas.")
A.dqf=new E.au("O governo tamb\xe9m alerta?","Sim, Uni\xe3o, estados, Distrito Federal e munic\xedpios devem informar.")
A.cpj=x([A.dr5,A.doG,A.dt3,A.dqf],y.j)
A.dxF=new B.cv("consumidor",10,"Produto de alto risco n\xe3o pode ir ao mercado","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-10.mp3",A.cpj,"Produto de alto grau de perigo n\xe3o vai ao mercado, e perigo descoberto depois exige aviso imediato e chamamento.","")
A.dus=new E.au("Sobre o que disp\xf5e o estatuto?","Sobre a prote\xe7\xe3o integral \xe0 crian\xe7a e ao adolescente.")
A.dt9=new E.au("O que \xe9 prote\xe7\xe3o integral?","Garantir direitos em todas as \xe1reas da vida, sem peda\xe7os.")
A.dsW=new E.au("Crian\xe7a \xe9 sujeito de direitos?","Sim, \xe9 pessoa completa, n\xe3o apenas algu\xe9m sob ordens dos adultos.")
A.dpZ=new E.au("Quem divide a responsabilidade?","Fam\xedlia, comunidade, sociedade e poder p\xfablico.")
A.cEr=x([A.dus,A.dt9,A.dsW,A.dpZ],y.j)
A.dxc=new B.cv("crianca-adolescente",1,"Prote\xe7\xe3o integral da crian\xe7a e do adolescente","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-1.mp3",A.cEr,"O estatuto garante prote\xe7\xe3o integral \xe0 crian\xe7a e ao adolescente, sujeitos de direitos em todas as \xe1reas da vida.","")
A.ds0=new E.au("Quem \xe9 crian\xe7a para o estatuto?","A pessoa at\xe9 doze anos de idade incompletos.")
A.duB=new E.au("Quem \xe9 adolescente?","A pessoa entre doze e dezoito anos de idade.")
A.ds_=new E.au("Crian\xe7a responde como adolescente?","N\xe3o, para a crian\xe7a aplicam se medidas de prote\xe7\xe3o.")
A.dq3=new E.au("O estatuto alcan\xe7a maiores de dezoito?","Excepcionalmente, nos casos expressos, at\xe9 vinte e um anos.")
A.cCB=x([A.ds0,A.duB,A.ds_,A.dq3],y.j)
A.dxs=new B.cv("crianca-adolescente",2,"Quem \xe9 crian\xe7a e quem \xe9 adolescente","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-2.mp3",A.cCB,"Crian\xe7a tem at\xe9 doze anos incompletos, adolescente vai dos doze aos dezoito, com exce\xe7\xe3o expressa at\xe9 vinte e um.","")
A.duG=new E.au("Crian\xe7a tem direitos fundamentais?","Sim, todos os inerentes \xe0 pessoa humana.")
A.dqj=new E.au("A prote\xe7\xe3o integral substitui esses direitos?","N\xe3o, ela se soma, sem preju\xedzo dos direitos fundamentais.")
A.dtR=new E.au("Que desenvolvimento a lei garante?","F\xedsico, mental, moral, espiritual e social.")
A.drl=new E.au("Em que condi\xe7\xf5es?","Em condi\xe7\xf5es de liberdade e de dignidade.")
A.cSj=x([A.duG,A.dqj,A.dtR,A.drl],y.j)
A.dxC=new B.cv("crianca-adolescente",3,"Todos os direitos fundamentais, sem preju\xedzo da prote\xe7\xe3o integral","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-3.mp3",A.cSj,"Crian\xe7a e adolescente t\xeam todos os direitos fundamentais, somados \xe0 prote\xe7\xe3o integral para se desenvolver com liberdade e dignidade.","")
A.dp_=new E.au("Quem tem o dever de assegurar os direitos?","Fam\xedlia, comunidade, sociedade em geral e poder p\xfablico.")
A.dqv=new E.au("O que \xe9 prioridade absoluta?","Crian\xe7a e adolescente v\xeam primeiro, com primazia e preced\xeancia.")
A.dt4=new E.au("A prioridade vale no or\xe7amento?","Sim, destina\xe7\xe3o privilegiada de recursos p\xfablicos para inf\xe2ncia e juventude.")
A.drx=new E.au("Quais direitos entram na lista?","Vida, sa\xfade, alimenta\xe7\xe3o, educa\xe7\xe3o, esporte, lazer, cultura, dignidade e conviv\xeancia.")
A.cde=x([A.dp_,A.dqv,A.dt4,A.drx],y.j)
A.dyy=new B.cv("crianca-adolescente",4,"Prioridade absoluta \xe9 dever de todos","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-4.mp3",A.cde,"\xc9 dever de fam\xedlia, comunidade, sociedade e poder p\xfablico assegurar direitos da crian\xe7a e do adolescente com prioridade absoluta.","")
A.dqM=new E.au("O que o artigo quinto pro\xedbe?","Neglig\xeancia, discrimina\xe7\xe3o, explora\xe7\xe3o, viol\xeancia, crueldade e opress\xe3o.")
A.dqt=new E.au("Omiss\xe3o tamb\xe9m \xe9 punida?","Sim, atentado por a\xe7\xe3o ou omiss\xe3o aos direitos fundamentais.")
A.dtV=new E.au("O que \xe9 neglig\xeancia?","Descuido, deixar de cuidar, alimentar, tratar e proteger.")
A.dtA=new E.au("Quem percebe sinais deve fazer o qu\xea?","Comunicar ao conselho tutelar ou \xe0s autoridades.")
A.c9R=x([A.dqM,A.dqt,A.dtV,A.dtA],y.j)
A.dxr=new B.cv("crianca-adolescente",5,"Nenhuma crian\xe7a pode ser v\xedtima de viol\xeancia ou neglig\xeancia","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-5.mp3",A.c9R,"Nenhuma crian\xe7a ou adolescente pode sofrer neglig\xeancia, discrimina\xe7\xe3o, explora\xe7\xe3o ou viol\xeancia, e a omiss\xe3o tamb\xe9m \xe9 punida.","")
A.dsy=new E.au("O que considerar ao interpretar o estatuto?","Fins sociais, bem comum, direitos e deveres e a condi\xe7\xe3o de pessoa em desenvolvimento.")
A.doX=new E.au("Crian\xe7a \xe9 adulto em miniatura?","N\xe3o, est\xe1 em desenvolvimento e precisa de prote\xe7\xe3o por fase.")
A.drX=new E.au("A voz do adolescente conta?","Sim, com autonomia crescente, sem decidir sozinha.")
A.doE=new E.au("Qual \xe9 o cora\xe7\xe3o do artigo sexto?","A condi\xe7\xe3o peculiar de pessoa em desenvolvimento.")
A.c7M=x([A.dsy,A.doX,A.drX,A.doE],y.j)
A.dy1=new B.cv("crianca-adolescente",6,"Como interpretar o estatuto","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-6.mp3",A.c7M,"Interpretar o estatuto exige olhar fins sociais, bem comum e a condi\xe7\xe3o peculiar de pessoa em desenvolvimento.","")
A.dt2=new E.au("Qual direito o artigo s\xe9timo garante?","Prote\xe7\xe3o \xe0 vida e \xe0 sa\xfade da crian\xe7a e do adolescente.")
A.dtb=new E.au("Por qual meio?","Mediante pol\xedticas sociais p\xfablicas efetivas.")
A.duz=new E.au("Sa\xfade \xe9 s\xf3 tratar doen\xe7a?","N\xe3o, \xe9 nascimento e desenvolvimento sadio e harmonioso.")
A.dqs=new E.au("Depende s\xf3 da fam\xedlia?","N\xe3o, o poder p\xfablico deve organizar servi\xe7os para todos.")
A.cnx=x([A.dt2,A.dtb,A.duz,A.dqs],y.j)
A.dy8=new B.cv("crianca-adolescente",7,"Direito \xe0 vida e \xe0 sa\xfade desde o nascimento","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-7.mp3",A.cnx,"Vida e sa\xfade s\xe3o protegidas por pol\xedticas p\xfablicas que permitem nascer e crescer de forma sadia, harmoniosa e digna.","")
A.dpQ=new E.au("O que \xe9 assegurado \xe0 gestante?","Atendimento humanizado na gravidez, no parto e no p\xf3s parto pelo Sistema \xdanico de Sa\xfade.")
A.dqr=new E.au("Ela pode ter acompanhante?","Sim, acompanhante de sua prefer\xeancia no acompanhamento, no parto e no p\xf3s parto imediato.")
A.dqi=new E.au("Existe apoio psicol\xf3gico?","Sim, na gravidez e depois do parto, inclusive no estado emocional do p\xf3s parto.")
A.doT=new E.au("E apoio alimentar?","Sim, \xe0 gestante e \xe0 m\xe3e que amamenta, quando necessitarem.")
A.c8o=x([A.dpQ,A.dqr,A.dqi,A.doT],y.j)
A.dyI=new B.cv("crianca-adolescente",8,"Atendimento humanizado \xe0 gestante","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-8.mp3",A.c8o,"A gestante tem atendimento humanizado no Sistema \xdanico de Sa\xfade, com acompanhante, v\xednculo ao local do parto e apoio psicol\xf3gico.","")
A.duF=new E.au("Quem deve propiciar condi\xe7\xf5es ao aleitamento?","Poder p\xfablico, institui\xe7\xf5es e empregadores.")
A.dtv=new E.au("Por que condi\xe7\xf5es adequadas importam?","Sem tempo e lugar apropriados, a amamenta\xe7\xe3o \xe9 interrompida cedo.")
A.dud=new E.au("Filhos de m\xe3es presas est\xe3o inclu\xeddos?","Sim, inclusive aos filhos de m\xe3es em medida privativa de liberdade.")
A.dq8=new E.au("Aleitamento \xe9 o qu\xea?","\xc9 a amamenta\xe7\xe3o, que protege o beb\xea e fortalece o v\xednculo.")
A.cpb=x([A.duF,A.dtv,A.dud,A.dq8],y.j)
A.dyk=new B.cv("crianca-adolescente",9,"Condi\xe7\xf5es para amamentar","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-9.mp3",A.cpb,"Poder p\xfablico, institui\xe7\xf5es e empregadores devem garantir condi\xe7\xf5es adequadas ao aleitamento materno, inclusive para m\xe3es presas.","")
A.dsX=new E.au("Como o rec\xe9m nascido \xe9 identificado?","Pelo registro da impress\xe3o plantar e digital e da digital da m\xe3e.")
A.dsq=new E.au("Por quanto tempo guardar o prontu\xe1rio?","Pelo prazo de dezoito anos, em prontu\xe1rios individuais.")
A.drH=new E.au("Que documento o hospital fornece?","Declara\xe7\xe3o de nascimento com as intercorr\xeancias do parto e do desenvolvimento do beb\xea.")
A.dpw=new E.au("O hospital apoia a amamenta\xe7\xe3o?","Sim, orientando sobre aleitamento, alojamento conjunto e bancos de leite.")
A.c8v=x([A.dsX,A.dsq,A.drH,A.dpw],y.j)
A.dxZ=new B.cv("crianca-adolescente",10,"Obriga\xe7\xf5es dos hospitais com o rec\xe9m nascido","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-10.mp3",A.c8v,"Hospitais identificam o rec\xe9m nascido, guardam prontu\xe1rio por dezoito anos, d\xe3o declara\xe7\xe3o de nascimento e apoiam a amamenta\xe7\xe3o.","")
A.agw=x([A.dxV,A.dxq,A.dyz,A.dxk,A.dxN,A.dxM,A.dyA,A.dyj,A.dxA,A.dyf,A.dxL,A.dyl,A.dy5,A.dxo,A.dyw,A.dxh,A.dyr,A.dxd,A.dxQ,A.dyb,A.dyd,A.dyh,A.dyL,A.dyq,A.dxj,A.dy_,A.dxJ,A.dxO,A.dyn,A.dxB,A.dyt,A.dym,A.dxi,A.dyD,A.dye,A.dxK,A.dxD,A.dyC,A.dxw,A.dyB,A.dyK,A.dxp,A.dy2,A.dxg,A.dxl,A.dxv,A.dyF,A.dxH,A.dxb,A.dxS,A.dxy,A.dy9,A.dy4,A.dxP,A.dxX,A.dyH,A.dxI,A.dxz,A.dxR,A.dxe,A.dy6,A.dxx,A.dy3,A.dxW,A.dyE,A.dya,A.dxE,A.dxn,A.dxU,A.dyx,A.dxG,A.dy0,A.dyg,A.dyo,A.dxt,A.dxY,A.dxm,A.dyc,A.dyJ,A.dy7,A.dyi,A.dyv,A.dyG,A.dyu,A.dxf,A.dys,A.dxu,A.dyp,A.dxT,A.dxF,A.dxc,A.dxs,A.dxC,A.dyy,A.dxr,A.dy1,A.dy8,A.dyI,A.dyk,A.dxZ],y.A)
A.dfa={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xf3":12,"\xf2":13,"\xf4":14,"\xf5":15,"\xf6":16,"\xfa":17,"\xf9":18,"\xfb":19,"\xfc":20,"\xe7":21,"\xf1":22}
A.d0h=new D.a4(A.dfa,["a","a","a","a","a","e","e","e","e","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],y.l)
A.deJ={cf88:0,cp:1,cc:2,cpc:3,cpp:4,ctn:5,cdc:6,clt:7,ctb:8,ce:9,cpm:10,cppm:11,cflor:12,ccom:13,cba:14,cagua:15,cmin:16,ctel:17}
A.d61=new D.a4(A.deJ,["Constitui\xe7\xe3o","Penal","Civil","Processo Civil","Processo Penal","Tribut\xe1rio","Consumidor","Trabalho","Tr\xe2nsito","Eleitoral","Penal Militar","Processo Penal Militar","Florestal","Comercial","Aeron\xe1utica","\xc1guas","Minas","Telecomunica\xe7\xf5es"],y.l)
A.dew={cp:0,cc:1,cf88:2,l8112:3,cpc:4,cpp:5,clt:6,ctn:7,cdc:8,eca:9,lbps:10,"lei-meio-ambiente":11}
A.rS=new D.a4(A.dew,["penal","civil","constitucional","administrativo","processo-civil","processo-penal","trabalho","tributario","consumidor","crianca-adolescente","previdenciario","ambiental"],y.l)
A.def={penal:0,civil:1,constitucional:2,administrativo:3,"processo-civil":4,"processo-penal":5,trabalho:6,tributario:7,consumidor:8,"crianca-adolescente":9}
A.amI=new D.a4(A.def,[434,2092,283,263,1074,853,1025,245,130,329],D.G("a4<c,p>"))
A.dgo={"C\xf3digos":0,Estatutos:1,"Leis Penais":2,OAB:3,"Ordin\xe1rias":4,Complementares:5,Decretos:6,"Decretos-Leis":7,"Leis Especiais":8,"Medidas Provis\xf3rias":9}
A.RC=new D.a4(A.dgo,["codigos","estatutos","leis-penais","oab","ordinarias","complementares","decretos","decretos-leis","leis-especiais","medidas-provisorias"],y.l)
A.cb6=x([Ae.ays,C.bC,A7.Py],y.p)
A.dQV=new D.dl(C.a9,C.d,C.F,C.i,null,C.j,null,0,A.cb6,null)
A.dXu=new D.a9(null,120,null,null)
A.dXO=new M.dm(A.dXu,null)
A.e2k=new D.u(!0,C.f,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e2L=new D.u(!0,C.f,null,null,null,null,19,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e5U=new D.u(!0,C.f,null,null,null,null,22,C.al,null,0.4,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dUF=new D.eX(C.cH,C.dZ,4)
A.cao=x([A.dUF],D.G("o<eX>"))
A.eeg=new D.u(!0,C.f,null,null,null,null,15,C.V,null,-0.3,null,null,null,null,null,null,null,null,null,null,null,null,A.cao,null,null,null)
A.eg_=new D.u(!0,C.f,null,null,null,null,22,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ej4=new D.H("Ouvir o art. 5\xba do C\xf3digo Penal",null,null,null,null,null,null,null,null,null,null)
A.ela=new D.H("Mostrar mais artigos",null,null,null,null,null,null,null,null,null,null)
A.eoz=new D.H("Limpar busca",null,null,null,null,null,null,null,null,null,null)
A.ep5=new D.H("P\xedlulas em breve",null,Aj.wK,null,null,null,null,null,null,null,null)
A.eqJ=new D.H("Metas",null,null,null,null,null,null,null,null,null,null)
A.eud=new D.H("Todas as leis",null,null,null,null,null,null,null,null,null,null)
A.euo=new D.H("Nenhuma lei encontrada",null,Ai.cJ,null,null,null,null,null,null,null,null)
A.fn4=new D.z("voltar-topo-pilulas",y.O)})();(function staticFields(){$.dNc=D.K(y.N,y.x)
$.eor=D.K(y.N,D.G("aa<O<cv>>"))
$.dub=D.K(y.N,y.D)
$.e7S=!1})()};
(a=>{a["FbuG3jKfwdRerPo3PQfX6Ek+a38="]=a.current})($__dart_deferred_initializers__);