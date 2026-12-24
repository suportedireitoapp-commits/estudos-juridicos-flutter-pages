((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,D,C,T,U,F,I,V,W,X,Y,Z,B={axn:function axn(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},awq:function awq(d,e){this.c=d
this.a=e},bhQ:function bhQ(d,e){this.a=d
this.b=e},bhP:function bhP(d,e){this.a=d
this.b=e},axo:function axo(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},aEN:function aEN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},bS_:function bS_(){},bRZ:function bRZ(d){this.a=d},
Cp(d){var x,w,v=A.z5.h(0,d)
if(v==null)return null
for(x=0;x<13;++x){w=A.a6U[x]
if(w.a===v)return w}return null},
dUN(d){var x=y.k
x=D.G(new D.R(A.a8E,new B.dKl(d),x),x.i("K.E"))
C.c.b9(x,new B.dKm())
return x},
Ms(d,e){var x,w
for(x=0;x<100;++x){w=A.a8E[x]
if(w.a===d&&w.b===e)return w}return null},
aqN(d){var x,w={}
w.a=d.toLowerCase()
A.cU0.aU(0,new B.dJC(w))
w=w.a
x=D.V("[^a-z0-9]+",!0,!1,!1,!1)
return C.b.q(D.a7(w,x," "))},
eMP(d,e){var x,w=y.V,v=new D.R(D.a(B.aqN(e).split(" "),w),new B.dHQ(),y.B)
if(!v.gS(0).t())return!0
w=D.a([d.b,d.c,d.d],w)
C.c.v(w,d.r)
x=B.aqN(C.c.a3(w," "))
return v.cH(0,new B.dHR(x,D.a7(x," ","")))},
eJ5(d){var x,w,v=d.a
if(v==="cf88")return"codigos"
x=d.e
if(x==="constituicao")return"constituicoes-antigas"
if(x==="codigo")return"codigos"
if(x==="oab")return"oab"
if(x==="estatuto"||C.b.O(d.b,"Estatuto"))return"estatutos"
if(C.S4.k(0,v))return"leis-penais"
w=d.d
x=D.V("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(x.b.test(w))return"complementares"
if(C.b.O(w,"Decreto-Lei"))return"decretos-leis"
x=D.V("^Decreto\\b",!0,!1,!1,!1)
if(x.b.test(w))return"decretos"
if(!C.b.k(w,"Medida Provis\xf3ria")){x=D.V("^MP\\b",!0,!1,!1,!1)
x=x.b.test(w)}else x=!0
if(x)return"medidas-provisorias"
if(C.S6.k(0,v))return"leis-especiais"
return"ordinarias"},
a3s(d){var x=y.c,w=D.G(new D.R(A.aat,new B.dHU(d),x),x.i("K.E"))
return w},
eCJ(d){var x,w,v
if(d==null)x=null
else{w=J.a3(d)
w=D.a7(w,"#","")
x=w}if(x==null)x=""
v=D.b9(x,16)
if(v==null||x.length!==6)return M.L6
return D.db((v|4278190080)>>>0)},
dPY(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l="pilula_id"
if(!y.f.b(d))return m
x=new B.bue(d)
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
p=B.eCJ(w.h(d,"cor"))
o=w.h(d,"duracao")
o=o==null?m:J.a3(o)
w=w.h(d,"audio_url")
w=w==null?m:J.a3(w)
n=v==null?m:J.a3(v)
return new B.lE(u,t,s,r,q,x,p,o,w,D.ey(n==null?"":n))},
evO(d){return new B.KJ(d,null)},
dw5(d,e,f,g,h,i,j,k){return D.ad(d,!1).ai(D.bk(new B.dwa(e,k,g,h,f,i,j),new D.ft("atalho-"+e,null),y.H))},
e8r(d){var x,w,v,u,t,s
for(x=d.toLowerCase().split(""),w=x.length,v=0,u="";v<w;++v){t=x[v]
s=C.nw.h(0,t)
u+=s==null?t:s}return u.charCodeAt(0)==0?u:u},
bL:function bL(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cu:function cu(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
oa:function oa(d,e,f,g,h){var _=this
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
dKl:function dKl(d){this.a=d},
dKm:function dKm(){},
dJC:function dJC(d){this.a=d},
dHQ:function dHQ(){},
dHR:function dHR(d,e){this.a=d
this.b=e},
dHU:function dHU(d){this.a=d},
of:function of(d,e){this.a=d
this.b=e},
lE:function lE(d,e,f,g,h,i,j,k,l,m){var _=this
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
bue:function bue(d){this.a=d},
buf:function buf(){},
buj:function buj(d){this.a=d},
bug:function bug(){},
buh:function buh(d){this.a=d},
bui:function bui(d){this.a=d},
buk:function buk(d){this.a=d},
vq:function vq(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=g},
KJ:function KJ(d,e){this.e=d
this.a=e},
amL:function amL(d,e,f,g,h,i){var _=this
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
_.c=_.a=_.cy=_.cx=_.CW=_.ch=_.ay=null},
df3:function df3(d,e){this.a=d
this.b=e},
df4:function df4(d,e){this.a=d
this.b=e},
df_:function df_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dfm:function dfm(d){this.a=d},
deX:function deX(d){this.a=d},
deY:function deY(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dfw:function dfw(d){this.a=d},
dfx:function dfx(d){this.a=d},
dfv:function dfv(d,e){this.a=d
this.b=e},
deW:function deW(d){this.a=d},
deV:function deV(d,e){this.a=d
this.b=e},
deQ:function deQ(d,e,f){this.a=d
this.b=e
this.c=f},
deR:function deR(d,e){this.a=d
this.b=e},
df2:function df2(){},
dfy:function dfy(d){this.a=d},
deZ:function deZ(d,e){this.a=d
this.b=e},
df0:function df0(d,e){this.a=d
this.b=e},
df1:function df1(d){this.a=d},
dfz:function dfz(d){this.a=d},
dfs:function dfs(d){this.a=d},
dft:function dft(d){this.a=d},
dfu:function dfu(d){this.a=d},
dfr:function dfr(d){this.a=d},
deO:function deO(d,e,f){this.a=d
this.b=e
this.c=f},
deP:function deP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
deN:function deN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
deD:function deD(d,e){this.a=d
this.b=e},
deE:function deE(d,e){this.a=d
this.b=e},
deF:function deF(d,e){this.a=d
this.b=e},
deG:function deG(){},
deH:function deH(){},
deI:function deI(){},
deJ:function deJ(){},
deK:function deK(d){this.a=d},
deL:function deL(d){this.a=d},
deM:function deM(d){this.a=d},
deU:function deU(d,e,f){this.a=d
this.b=e
this.c=f},
deS:function deS(d){this.a=d},
deT:function deT(d,e){this.a=d
this.b=e},
dfd:function dfd(d){this.a=d},
dfe:function dfe(d){this.a=d},
dff:function dff(d){this.a=d},
dfg:function dfg(d){this.a=d},
dfh:function dfh(d,e){this.a=d
this.b=e},
dfi:function dfi(d){this.a=d},
dfj:function dfj(d,e){this.a=d
this.b=e},
dfl:function dfl(d){this.a=d},
dfb:function dfb(){},
dfk:function dfk(d){this.a=d},
dfc:function dfc(d){this.a=d},
dfo:function dfo(d,e,f){this.a=d
this.b=e
this.c=f},
dfn:function dfn(d,e,f){this.a=d
this.b=e
this.c=f},
df7:function df7(d,e){this.a=d
this.b=e},
df9:function df9(d,e,f){this.a=d
this.b=e
this.c=f},
df8:function df8(d,e){this.a=d
this.b=e},
df6:function df6(d,e){this.a=d
this.b=e},
dfa:function dfa(d){this.a=d},
df5:function df5(d){this.a=d},
dfp:function dfp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dfq:function dfq(d,e){this.a=d
this.b=e},
dwa:function dwa(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
T9:function T9(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aTK:function aTK(d){var _=this
_.d=d
_.e=""
_.c=_.a=null},
cI0:function cI0(d){this.a=d},
cI1:function cI1(d){this.a=d},
cId:function cId(d){this.a=d},
cHQ:function cHQ(d,e){this.a=d
this.b=e},
cI2:function cI2(d){this.a=d},
cHR:function cHR(d){this.a=d},
cIf:function cIf(d,e){this.a=d
this.b=e},
cHP:function cHP(d,e){this.a=d
this.b=e}},A,Q,A_,R,E,N,O,A0,A1,A2,A3,A4,A5,A6,A7,A8,K,A9,Aa,Ab,Ac,G,Ad,Ae,Af,H,Ag,Ah,Ai,Aj,Ak,Al,Am,An,Ao,Ap,Aq,Ar,P,L,As,S,M,At,Au
J=c[1]
D=c[0]
C=c[2]
T=c[190]
U=c[786]
F=c[173]
I=c[375]
V=c[374]
W=c[623]
X=c[621]
Y=c[261]
Z=c[791]
B=a.updateHolder(c[23],B)
A=c[880]
Q=c[87]
A_=c[665]
R=c[152]
E=c[115]
N=c[881]
O=c[630]
A0=c[451]
A1=c[847]
A2=c[443]
A3=c[251]
A4=c[385]
A5=c[522]
A6=c[430]
A7=c[290]
A8=c[198]
K=c[241]
A9=c[189]
Aa=c[178]
Ab=c[471]
Ac=c[211]
G=c[181]
Ad=c[827]
Ae=c[506]
Af=c[289]
H=c[357]
Ag=c[882]
Ah=c[249]
Ai=c[435]
Aj=c[394]
Ak=c[232]
Al=c[224]
Am=c[363]
An=c[412]
Ao=c[619]
Ap=c[216]
Aq=c[392]
Ar=c[624]
P=c[163]
L=c[206]
As=c[311]
S=c[229]
M=c[390]
At=c[200]
Au=c[410]
B.axn.prototype={}
B.awq.prototype={
A(d){var x,w=D.ac(d,C.Y,y.l).w.a.a
if(w>=1024)x=8
else x=w>=640?6:4
return D.dq(new B.bhQ(this,x))}}
B.axo.prototype={}
B.aEN.prototype={
A(d){var x=null
return new D.ab(x,84,Ah.fV(!0,180,x,new B.bRZ(this),this.c.length,x,new D.O(0,0,this.e,0),x,x,C.F,new B.bS_(),!1),x)}}
B.bL.prototype={}
B.cu.prototype={}
B.oa.prototype={}
B.cC.prototype={
gbUt(){var x=this.b,w="Art. "+x
return x<=9?w+"\xba":w},
gaq(){return this.c},
gfo(){return this.d}}
B.of.prototype={}
B.lE.prototype={
a5G(d){var x=this
return new B.lE(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,d)},
axx(){var x=this
return D.a5(["pilula_id",x.a,"lei_id",x.b,"lei_nome",x.c,"artigo_numero",x.d,"artigo_rotulo",x.e,"titulo",x.f,"cor","#"+C.b.aM(C.m.mP(x.r.J()&16777215,16),6,"0").toUpperCase(),"duracao",x.w,"audio_url",x.x],y.N,y.z)},
aqE(){var x=D.ca(this.axx(),y.N,y.z),w=this.y
x.m(0,"criado_em",(w==null?new D.aL(Date.now(),0,!1):w).cU().c4())
return x},
aqF(){var x=D.ca(this.axx(),y.N,y.z),w=this.y
x.m(0,"ultimo_acesso_em",(w==null?new D.aL(Date.now(),0,!1):w).cU().c4())
return x},
gaq(){return this.f},
gfo(){return this.w}}
B.buf.prototype={
yr(d){return this.bzL(d)},
bzL(d){var x=0,w=D.l(y.d),v,u=2,t=[],s,r,q,p,o
var $async$yr=D.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return D.b(Q.aqG(d),$async$yr)
case 7:s=f
if(s==null||s.length===0){q=D.a([],y.s)
v=q
x=1
break}r=C.U.bA(0,s,null)
if(!y._.b(r)){q=D.a([],y.s)
v=q
x=1
break}q=y.L
q=D.G(new D.e_(J.bC(r,B.eOe(),y.X),q),q.i("K.E"))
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
Ca(d,e,f){return this.brR(d,e,f)},
brR(d,e,f){var x=0,w=D.l(y.H),v=1,u=[],t,s,r,q,p,o,n
var $async$Ca=D.h(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:v=3
t=D.a([],y.t)
for(r=e.length,q=0;q<e.length;e.length===r||(0,D.I)(e),++q){s=e[q]
p=f?s.aqE():s.aqF()
J.bi(t,p)}x=6
return D.b(Q.TY(d,C.U.bi(t,null)),$async$Ca)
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
return D.k($async$Ca,w)},
gaee(){var x,w
try{x=$.b1().b
x===$&&D.f()
return x}catch(w){return null}},
hb(){var x=0,w=D.l(y.K),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9
var $async$hb=D.h(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b9=J
x=3
return D.b(Ak.mP("pilulas_favoritos_excluidos_v1",null,null),$async$hb)
case 3:b2=b9.tM(c1)
b9=J
x=4
return D.b(s.yr("pilulas_favoritos_v1"),$async$hb)
case 4:b3=b9.bO(c1,new B.buj(b2))
b4=D.G(b3,b3.$ti.i("K.E"))
b5=b4
x=5
return D.b(s.yr("pilulas_recentes_v1"),$async$hb)
case 5:b6=c1
b7=s.gaee()
b3=b7
if(b3==null)a5=null
else{b3=b3.gaN().e.a
a5=b3==null?null:b3.r}r=a5
if(b7==null||r==null){v=new D.a1R(b5,b6)
x=1
break}u=7
b3=b2,b3=D.dd(b3,b3.r,D.N(b3).c),a6=b3.$ti.c
case 10:if(!b3.t()){x=11
break}a7=b3.d
q=a7==null?a6.a(a7):a7
x=12
return D.b(b7.a0("pilulas_favoritos").hm(0).aa("user_id",r.a).aa("pilula_id",q),$async$hb)
case 12:x=10
break
case 11:x=J.aq(b5)!==0?13:14
break
case 13:b3=b7.a0("pilulas_favoritos")
p=D.a([],y.t)
for(a6=b5,a7=a6.length,a8=y.N,a9=y.z,b0=0;b0<a6.length;a6.length===a7||(0,D.I)(a6),++b0){o=a6[b0]
n=D.H(a8,a9)
J.bm(n,"user_id",r.a)
J.e4(n,o.aqE())
J.bi(p,n)}x=15
return D.b(b3.Fs(p,!0,"user_id,pilula_id"),$async$hb)
case 15:case 14:x=J.ch(b6)?16:17
break
case 16:p=b7.a0("pilulas_recentes")
m=D.a([],y.t)
for(n=J.aj(b6),b3=y.N,a6=y.z;n.t();){l=n.gC(n)
k=D.H(b3,a6)
J.bm(k,"user_id",r.a)
J.e4(k,l.aqF())
J.bi(m,k)}x=18
return D.b(p.Fs(m,!0,"user_id,pilula_id"),$async$hb)
case 18:case 17:x=19
return D.b(b7.a0("pilulas_favoritos").je(0).aa("user_id",r.a).cb(0,"created_at",!1).bD(200),$async$hb)
case 19:j=c1
x=20
return D.b(b7.a0("pilulas_recentes").je(0).aa("user_id",r.a).cb(0,"ultimo_acesso_em",!1).bD(30),$async$hb)
case 20:i=c1
p=y.s
h=D.a([],p)
for(n=J.aj(j);n.t();){g=n.gC(n)
f=B.dPY(s.bAe(g))
e=null
if(f!=null){e=f
if(!J.mk(b2,e.a))J.bi(h,e)}}d=s.aEn(b5,h)
a0=D.a([],p)
for(p=J.aj(i);p.t();){a1=p.gC(p)
a2=B.dPY(a1)
a3=null
if(a2!=null){a3=a2
J.bi(a0,a3)}}p=s.aEn(b6,a0)
a4=D.c3(p,0,D.cw(30,"count",y.S),D.a_(p).c).bm(0)
x=21
return D.b(s.Ca("pilulas_favoritos_v1",d,!0),$async$hb)
case 21:x=22
return D.b(s.Ca("pilulas_recentes_v1",a4,!1),$async$hb)
case 22:v=new D.a1R(d,a4)
x=1
break
u=2
x=9
break
case 7:u=6
b8=t.pop()
v=new D.a1R(b5,b6)
x=1
break
x=9
break
case 6:x=2
break
case 9:case 1:return D.j(v,w)
case 2:return D.i(t.at(-1),w)}})
return D.k($async$hb,w)},
bAe(d){var x,w,v,u="criado_em"
if(!y.f.b(d))return C.bK
x=y.N
w=y.z
v=J.cX(d)
w=D.ca(v.mv(d,x,w),x,w)
x=v.h(d,"created_at")
w.m(0,u,x==null?v.h(d,u):x)
return w},
aEn(d,e){var x,w,v,u,t,s,r,q,p,o=y.A,n=D.H(y.N,o)
o=D.G(d,o)
C.c.v(o,e)
x=o.length
w=0
for(;w<o.length;o.length===x||(0,D.I)(o),++w){v=o[w]
u=v.a
t=n.h(0,u)
s=!0
if(t!=null){r=v.y
if(r==null)r=D.di(0,1,1,0,0,0)
q=t.y
if(q==null)q=D.di(0,1,1,0,0,0)
p=r.a
if(p<=q.gdY())s=p===q.gdY()&&r.b>q.gj9()}if(s)n.m(0,u,v)}o=n.$ti.i("bn<2>")
o=D.G(new D.bn(n,o),o.i("K.E"))
C.c.b9(o,new B.bug())
return o},
zb(d){return this.bTX(d)},
bTX(d){var x=0,w=D.l(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$zb=D.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return D.b(s.yr("pilulas_favoritos_v1"),$async$zb)
case 3:k=f
j=J.cX(k)
i=j.aP(k,new B.buh(d))
h=new D.aL(Date.now(),0,!1)
if(i){j=j.ee(k,new B.bui(d))
o=D.G(j,j.$ti.i("K.E"))}else{j=D.a([d.a5G(h)],y.s)
C.c.v(j,k)
o=j}x=4
return D.b(s.Ca("pilulas_favoritos_v1",o,!0),$async$zb)
case 4:j=d.a
x=5
return D.b(Al.Mt("pilulas_favoritos_excluidos_v1",j,i),$async$zb)
case 5:r=s.gaee()
n=r
if(n==null)m=null
else{n=n.gaN().e.a
m=n==null?null:n.r}q=m
x=r!=null&&q!=null?6:7
break
case 6:u=9
x=i?12:14
break
case 12:x=15
return D.b(r.a0("pilulas_favoritos").hm(0).aa("user_id",q.a).aa("pilula_id",j),$async$zb)
case 15:x=13
break
case 14:j=r.a0("pilulas_favoritos")
p=D.H(y.N,y.z)
J.bm(p,"user_id",q.a)
J.e4(p,d.a5G(h).aqE())
J.bm(p,"created_at",h.cU().c4())
x=16
return D.b(j.Fs(p,!0,"user_id,pilula_id"),$async$zb)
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
return D.k($async$zb,w)},
F3(d){return this.c95(d)},
c95(d){var x=0,w=D.l(y.d),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$F3=D.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=new D.aL(Date.now(),0,!1)
k=D.a([d.a5G(l)],y.s)
i=C.c
h=k
g=J
x=3
return D.b(s.yr("pilulas_recentes_v1"),$async$F3)
case 3:i.v(h,g.bO(f,new B.buk(d)))
o=D.c3(k,0,D.cw(30,"count",y.S),y.A).bm(0)
x=4
return D.b(s.Ca("pilulas_recentes_v1",o,!1),$async$F3)
case 4:r=s.gaee()
k=r
if(k==null)n=null
else{k=k.gaN().e.a
n=k==null?null:k.r}q=n
x=r!=null&&q!=null?5:6
break
case 5:u=8
k=r.a0("pilulas_recentes")
p=D.H(y.N,y.z)
J.bm(p,"user_id",q.a)
J.e4(p,d.a5G(l).aqF())
x=11
return D.b(k.hf(p,"user_id,pilula_id"),$async$F3)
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
return D.k($async$F3,w)}}
B.vq.prototype={
gnH(){var x=this
return x.c.length===0&&x.b<=9?"Art. "+x.b+"\xba":"Art. "+x.a}}
B.KJ.prototype={
K(){var x=null,w=D.a([],y.F),v=$.ay()
return new B.amL(new D.e8(0,!0,x,x,x,w,v),new D.cj(C.aW,v),D.kg(!0,x,!0,!0,x,x,!1),A.F8,A.abS,A.abS)}}
B.amL.prototype={
ga2k(){var x=this.r
if(x===$){this.a.toString
x=this.r=new B.buf()}return x},
gta(){var x=this.ay
return x==null?this.ay=D.H(y.N,y.T):x},
gaLw(){var x,w,v,u,t=this.x,s=t==null?null:B.Cp(t.a)
if(s==null||s.e.length===0)return null
for(t=s.e,x=t.length,w=this.y,v=0;v<x;++v){u=t[v]
if(u.a===w)return u}return C.c.gN(t)},
a2(){var x,w=this
w.a7()
w.a.toString
x=$.cF()
w.cy=x.Vv()
w.a.toString
x.af(0,w.gavR())
w.cx=!0
w.ZP()
w.Oo()
w.a.toString},
p(){var x,w=this
w.aIZ(!0)
x=w.cx
if(x===!0){w.a.toString
x=$.cF()
x.W(0,w.gavR())}w.a.toString
x=$.cF()
x.EP(w.cy)
w.cy=null
w.d.p()
x=w.e
x.a1$=$.ay()
x.Y$=0
w.f.p()
w.a5()},
Cg(d){var x,w
if(R.dFQ(d,"",""))return null
for(x=0;x<138;++x){w=A.aat[x]
if(w.a===d)return w}return null},
ZP(){var x=0,w=D.l(y.H),v,u=this,t
var $async$ZP=D.h(function(d,e){if(d===1)return D.i(e,w)
for(;;)switch(x){case 0:x=3
return D.b(u.ga2k().hb(),$async$ZP)
case 3:t=e
if(u.c==null){x=1
break}u.l(new B.df3(u,t))
case 1:return D.j(v,w)}})
return D.k($async$ZP,w)},
Oo(){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p
var $async$Oo=D.h(function(d,e){if(d===1)return D.i(e,w)
for(;;)switch(x){case 0:x=3
return D.b(G.qX("pilulas"),$async$Oo)
case 3:p=e
if(u.c==null){x=1
break}u.l(new B.df4(u,p))
for(t=J.aj(u.at),s=J.P(p);t.t();){r=t.gC(t).a
q=s.h(p,r)
if((q==null?null:q.c)!==!0)G.j8("pilulas",r,!1,null,!0,null)}case 1:return D.j(v,w)}})
return D.k($async$Oo,w)},
bcf(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
l.a.toString
x=$.cF()
w=x.gfa()
if(w==null)return
v=w.a
u=v.split(":")
if(u.length!==2)return
t=l.Cg(u[0])
s=t==null
r=s?k:B.Cp(t.a)
q=D.b9(u[1],k)
if(s||r==null||q==null)return
if(B.Ms(r.a,q)==null)return
l.a.toString
s=x.at
p=s==null?k:C.m.ah(s.a,1000)
if(p==null)p=0
if(p<=0)return
o=C.m.U(C.l.ac(C.m.ah(x.as.a,1000)/p*100),0,100)
n=J.w(l.gta(),v)
x=n==null
v=x?k:n.b
m=v===!0||o>=95
if((x?k:n.a)===o){v=(x?k:n.b)!==m
x=v}else x=!0
if(x)if(l.c!=null)l.l(new B.df_(l,w,o,m,n))
l.bLh()},
aIZ(d){var x,w,v,u,t,s,r,q=this
q.a.toString
x=$.cF()
w=x.gfa()
if(w==null)return
v=q.gta()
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
G.j8("pilulas",u,!1,t.b,null,x)},
bLh(){return this.aIZ(!1)},
af8(d){return J.jq(this.at,new B.dfm(d))},
ID(d){return this.bbw(d)},
bbw(d){var x=0,w=D.l(y.H),v=this,u,t,s,r
var $async$ID=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:r=v.ga2k()
x=2
return D.b(r.zb(d),$async$ID)
case 2:x=3
return D.b(r.yr("pilulas_favoritos_v1"),$async$ID)
case 3:u=f
t=J.jq(u,new B.deX(d))
r=d.a
s=J.w(v.gta(),r)
if(v.c!=null)v.l(new B.deY(v,u,d,s,t))
G.j8("pilulas",r,!1,null,t,null)
return D.j(null,w)}})
return D.k($async$ID,w)},
ajS(d,e,f){var x=d.a,w=""+e.b
return new B.lE(x+":"+w,x,d.b,w,e.gbUt(),e.c,f,e.d,e.e,null)},
bnw(d){return this.af8(d.a)},
YS(d){return this.bbJ(d)},
bbJ(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o
var $async$YS=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:o=d.a.split(":")
if(o.length!==2){x=1
break}t=u.Cg(o[0])
s=t==null
r=s?null:B.Cp(t.a)
q=D.b9(o[1],null)
if(s||r==null||q==null){x=1
break}p=B.Ms(r.a,q)
if(p==null){x=1
break}x=3
return D.b(u.ID(u.ajS(t,p,r.d)),$async$YS)
case 3:case 1:return D.j(v,w)}})
return D.k($async$YS,w)},
So(d,e,f,g){return this.bPU(d,e,f,g)},
Sn(d,e,f){return this.So(d,e,f,!0)},
bPU(d,a0,a1,a2){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$So=D.h(function(a3,a4){if(a3===1)return D.i(a4,w)
for(;;)switch(x){case 0:if(a2)G.j8("pilulas",d.a+":"+a1.b,!0,null,null,null)
t=B.dUN(a0.a)
s=C.c.kL(t,new B.dfw(a1))
r=a0.d
u.ga2k().F3(u.ajS(d,a1,r)).b2(new B.dfx(u),y.H)
u.a.toString
q=$.cF()
p=D.a([],y.I)
for(o=t.length,n=d.b+" \xb7 P\xedlulas",m=d.a,l=m+":",k=0;k<t.length;t.length===o||(0,D.I)(t),++k){j=t[k]
i=j.b
h=""+i
i=i<=9
g="Art. "+h
f=i?g+"\xba":g
e=C.G8.h(0,m)
if(e==null)e=H.ey
i=i?g+"\xba":g
p.push(new S.iL(l+h,f+" \xb7 "+j.c,n,j.e,r,e,i,j.f,j.r,null,null,null,C.f9,C.eW,null,null,null,null,!1,null,null,!0))}q.aWg(p,s<0?0:s)
r=u.c
if(r==null){x=1
break}u.a.toString
q=$.cF()
x=3
return D.b(D.wY(r,u.gad_(),u.gaf9(),q),$async$So)
case 3:case 1:return D.j(v,w)}})
return D.k($async$So,w)},
a27(){var x=0,w=D.l(y.H),v,u=this,t,s,r
var $async$a27=D.h(function(d,e){if(d===1)return D.i(e,w)
for(;;)switch(x){case 0:t=u.Cg("cp")
s=B.Cp("cp")
r=B.Ms("penal",5)
if(t==null||s==null||r==null){x=1
break}x=3
return D.b(u.Sn(t,s,r),$async$a27)
case 3:case 1:return D.j(v,w)}})
return D.k($async$a27,w)},
xy(d){return this.b9I(d)},
b9I(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l
var $async$xy=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:l=u.Cg(d.b)
if(l==null){x=1
break}t=l.a
s=B.Cp(t)
r=D.b9(d.d,null)
q=s!=null
p=q&&r!=null?B.Ms(s.a,r):null
x=q&&p!=null?3:4
break
case 3:x=5
return D.b(u.yC(l),$async$xy)
case 5:x=u.c!=null?6:7
break
case 6:x=8
return D.b(u.Sn(l,s,p),$async$xy)
case 8:case 7:x=1
break
case 4:q=d.x
x=q!=null&&q.length!==0?9:10
break
case 9:o=d.a
G.j8("pilulas",o,!0,null,null,null)
u.ga2k().F3(d).b2(new B.deW(u),y.H)
u.a.toString
n=$.cF()
m=d.e
t=C.G8.h(0,t)
if(t==null)t=H.ey
n.ly(D.a([S.qn(null,null,null,d.r,M.fp,null,null,!1,null,null,t,o,!0,null,null,m,d.c+" \xb7 P\xedlulas",C.eW,m+" \xb7 "+d.f,C.f9,null,q)],y.I))
t=u.c
if(t==null){x=1
break}u.a.toString
x=11
return D.b(D.wY(t,u.gad_(),u.gaf9(),n),$async$xy)
case 11:x=1
break
case 10:x=12
return D.b(u.yC(l),$async$xy)
case 12:case 1:return D.j(v,w)}})
return D.k($async$xy,w)},
yC(d){return this.b9t(d)},
b9t(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q
var $async$yC=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:r=d.a
q=B.Cp(r)
u.l(new B.deQ(u,d,q))
if(q==null){x=1
break}x=3
return D.b(u.Oh(r),$async$yC)
case 3:t=f
if(u.c!=null){s=u.x
r=(s==null?null:s.a)!==r}else r=!0
if(r){x=1
break}u.l(new B.deR(u,t))
case 1:return D.j(v,w)}})
return D.k($async$yC,w)},
Oh(d){return this.bhj(d)},
bhj(d){var x=0,w=D.l(y.G),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Oh=D.h(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:u=4
x=7
return D.b(Ac.a3h("",d,""),$async$Oh)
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
l=D.V("^(\\d+)(.*)$",!0,!1,!1,!1).bp(o)
if(l==null){q=C.c.a3(J.MC(n,"\n")," \xb7 ")
continue}h=l.b[1]
h.toString
h=D.eW(h,null,null)
g=l.b[2]
g.toString
k=new B.vq(o,h,C.b.q(g),q)
j=J.w(r,o)
if(j!=null)h=j.e.length===0&&J.aq(q)!==0
else h=!0
if(h)J.bm(r,o,k)}i=r
h=D.N(i).i("bn<2>")
i=D.G(new D.bn(i,h),h.i("K.E"))
C.c.b9(i,new B.df2())
v=i
x=1
break
u=2
x=6
break
case 4:u=3
e=t.pop()
v=A.F8
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return D.j(v,w)
case 2:return D.i(t.at(-1),w)}})
return D.k($async$Oh,w)},
bGO(){var x,w=this
if(w.x!=null)w.l(new B.dfy(w))
else{x=w.c
x.toString
D.ad(x,!1).dc()}},
avG(d){this.l(new B.deZ(this,d))},
gbdb(){var x,w=this,v=w.x,u=v==null?null:B.Cp(v.a),t=w.gaLw()
if(u==null||t==null)return A.F8
x=B.aqN(w.w)
if(x.length!==0){v=J.bO(w.Q,new B.df0(u,x))
v=D.G(v,v.$ti.i("K.E"))
return v}v=J.bO(w.Q,new B.df1(t))
v=D.G(v,v.$ti.i("K.E"))
return v},
A(d){var x,w,v,u,t,s,r=this,q=null,p=D.ac(d,C.Y,y.l).w.a.a
if(p>=1024)x=56
else x=p>=640?32:24
w=r.d
v=r.bFi(d,x)
u=r.x==null?r.bkn(d,x):r.bkm(d,x)
t=y.p
u=K.nK(q,C.t,w,C.D,C.bC,q,q,!1,q,q,C.A,D.a([new K.da(v,q),new K.da(D.aS(new D.b7(A_.Wv,new D.B(new D.O(x,0,x,0),u,q),q),q,q,q),q),A.dPw],t))
v=A9.GY("pilulas",M.L6,320,new B.dfz(r),r.gaio(),"Digite lei, sigla, artigo ou tema\u2026",w)
w=Aa.a5d(A.feU,M.L6,96,w)
r.a.toString
s=$.cF()
return D.by(q,C.M,new D.aN(C.V,q,C.a0,C.t,D.a([u,v,w,D.bh(10,D.cg(!0,D.dPC(q,r.gad_(),r.gaf9(),!0,s),C.X,!1),q,q,0,0,q,q)],t),q),q,q,q)},
bFi(d,e){var x,w,v,u,t=this,s=null,r=t.x,q=r==null,p=q?s:B.Cp(r.a),o=p==null,n=o?s:p.d
if(n==null){n=q?s:r.f
x=n}else x=n
if(x==null)x=C.qn
n=q?s:r.b
if(n==null)n="P\xedlulas"
w=!q
v=w?r.d+" \xb7 P\xedlulas em \xe1udio, um artigo por vez":"Um artigo por vez, em \xe1udio curto, para entender hoje e lembrar amanh\xe3."
q=q?C.lY:x
u=w&&!o?"Digite o n\xfamero do artigo\u2026":"Digite lei, sigla, artigo ou tema\u2026"
o=w&&!o?"Artigos de "+r.b+" \xb7 busque pelo n\xfamero ou escolha um t\xedtulo":"Busca s\xf3 das P\xedlulas, p\xedlula pronta toca play direto"
w=w?Aq.abT:At.a3d(new B.dfr(t),new B.dfs(t),new B.dft(t),new B.dfu(t))
return Ap.IM(w,t.e,t.f,u,o,"pilulas",x,q,v,"assets/images/pilulas-painel.webp",t.gbc7(),t.gaio(),n,"em \xe1udio")},
Nh(d,e){return this.b9e(d,e)},
b9e(d,e){var x=0,w=D.l(y.H),v,u=this,t,s,r
var $async$Nh=D.h(function(f,g){if(f===1)return D.i(g,w)
for(;;)switch(x){case 0:x=J.ch(u.Q)?3:5
break
case 3:g=u.Q
x=4
break
case 5:x=6
return D.b(u.Oh(d.a),$async$Nh)
case 6:case 4:r=g
if(u.c==null){x=1
break}t=D.a([],y.n)
for(s=J.aj(r);s.t();)t.push(new B.deO(s.gC(s),e,d).$0())
s=u.c
s.toString
x=7
return D.b(D.dk(C.J,null,new B.deP(u,d,t,e),null,s,!0,!0,!0,null,null,null,!1,!1,y.H),$async$Nh)
case 7:u.Oo()
case 1:return D.j(v,w)}})
return D.k($async$Nh,w)},
bGL(d){var x,w,v,u,t,s=null,r=d.split(":")
if(r.length!==2)return s
x=this.Cg(r[0])
w=x==null
v=w?s:B.Cp(x.a)
u=D.b9(r[1],s)
if(w||v==null||u==null)return s
t=B.Ms(v.a,u)
if(t==null)return s
return new D.aH(x,v,t)},
n2(d){return this.b8p(d)},
b8p(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$n2=D.h(function(e,a0){if(e===1)return D.i(a0,w)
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
return D.b(P.Qf("pilulas"),$async$n2)
case 9:t=a0
s=u.c
if(s==null){x=1
break}r=D.a([],y.Y)
for(q=J.aj(t);q.t();){p=q.gC(q)
o=J.P(p)
n=u.bGL(D.n(o.h(p,"chave")))
m={}
m.a=null
if(n!=null){m.a=n
l=n.c
k=l.b
j="Art. "+k
k=k<=9?j+"\xba":j
r.push(new F.eC(k+" \xb7 "+l.c,n.a.b+" \xb7 "+D.n(o.h(p,"aberturas"))+" aberturas \xb7 "+D.n(o.h(p,"pessoas"))+" alunos",C.dO,n.b.d,new B.deD(m,u)))}}x=10
return D.b(B.dw5(s,"pilulas-em-alta",C.qn,"As p\xedlulas mais ouvidas por todos os alunos.",C.dO,r,"Ainda sem p\xedlulas ouvidas registradas. O ranking nasce das ouvidas de verdade.","Em Alta"),$async$n2)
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
r.push(new F.eC(o+" \xb7 "+m,l,C.de,p.r,new B.deE(u,p)))}x=11
return D.b(B.dw5(s,"pilulas-favoritos",C.qn,"P\xedlulas que voc\xea guardou com o cora\xe7\xe3o.",C.c8,r,"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma p\xedlula para guardar aqui.","Favoritos"),$async$n2)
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
r.push(new F.eC(o+" \xb7 "+m,l,H.ey,p.r,new B.deF(u,p)))}x=12
return D.b(B.dw5(s,"pilulas-recentes",C.qn,"O que voc\xea ouviu por \xfaltimo nas P\xedlulas.",C.dY,r,"Nada ouvido ainda. Comece pelos c\xf3digos principais ou pelo Em Alta.","Recentes"),$async$n2)
case 12:x=4
break
case 8:i=C.c.cf(A.FC,0,new B.deG())
s=J.bO(J.hp(u.gta()),new B.deH())
h=s.gD(s)
s=J.bO(J.hp(u.gta()),new B.deI())
g=s.gD(s)
f=J.kE(J.hp(u.gta()),0,new B.deJ())
s=u.c
s.toString
r=h===0?"Ou\xe7a uma p\xedlula at\xe9 95% para concluir a primeira.":"Conclu\xedda \xe9 p\xedlula ouvida at\xe9 95% ou mais."
q=g===0?"P\xedlula come\xe7ada e n\xe3o conclu\xedda aparece aqui.":"Continue de onde parou pelos Recentes."
p=J.aq(u.at)
o=J.bG(u.at)?"Toque no cora\xe7\xe3o de uma p\xedlula para guardar.":"P\xedlulas guardadas para ouvir de novo."
m=J.aq(u.ax)
l=J.bG(u.ax)?"O que voc\xea ouvir aparece aqui.":"\xdaltimas p\xedlulas ouvidas."
x=13
return D.b(B.dw5(s,"pilulas-desempenho",C.qn,"Seu avan\xe7o nas P\xedlulas, salvo na sua conta.",C.f8,D.a([new F.eC(""+h+" de 100 p\xedlulas conclu\xeddas",r,Am.hB,null,null),new F.eC(""+g+" em andamento",q,H.ey,null,new B.deK(u)),new F.eC(D.n(f)+" aberturas registradas","Plays das p\xedlulas salvos na sua conta.",C.du,null,null),new F.eC("100 p\xedlulas prontas","\xc1udio curto de um artigo por vez, nas leis com \xe1rea pronta.",H.ey,null,null),new F.eC(""+i+" leis no cat\xe1logo","C\xf3digos principais primeiro, depois o Explorar Cat\xe1logo.",C.aO,null,null),new F.eC(""+p+" favoritos",o,C.c8,null,new B.deL(u)),new F.eC(""+m+" recentes",l,C.dY,null,new B.deM(u))],y.Y),"","Desempenho"),$async$n2)
case 13:x=4
break
case 4:case 1:return D.j(v,w)}})
return D.k($async$n2,w)},
auJ(d,e){var x=this.c
x.toString
D.ad(x,!1).ai(D.bk(new B.deU(this,d,e),null,y.z))},
aim(d){var x=null,w=D.a([D.t(x,x,C.h,x,x,new D.u(C.o,x,x,D.r(999),x,x,C.k),x,20,x,x,x,x,x,4),C.P,new D.bP(1,C.ao,D.d(d.toUpperCase(),x,x,x,x,x,A.dVJ,x,x,x),x)],y.p)
return D.M(w,C.j,x,C.d,C.e,0,x,x)},
bkn(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null
if(C.b.q(f.w).length!==0){x=D.a([],y.J)
for(w=0;w<10;++w){v=B.a3s(A.FC[w].a)
C.c.v(x,new D.R(v,new B.dfd(f),D.a_(v).i("R<1>")))}v=D.a([],y.o)
for(w=0;w<13;++w){u=A.a6U[w]
for(t=B.dUN(u.a),s=t.length,r=u.c,q=u.b,p=0;p<t.length;t.length===s||(0,D.I)(t),++p){o=t[p]
n=o.b
m=""+n
l="Art. "+m
m=B.aqN((n<=9?l+"\xba":l)+" "+m+" "+o.c+" "+r+" "+q)
l=B.aqN(f.w)
if(D.dp(m,l,0)){n=A.z5.gbV(A.z5)
if(f.Cg(n.hc(n,new B.dfe(u)).a)!=null){n=A.z5.gbV(A.z5)
n=f.Cg(n.hc(n,new B.dff(u)).a)
n.toString
v.push(new D.aH(n,u,o))}}}}if(x.length===0&&v.length===0){x=D.r(24)
return D.t(e,D.x(D.a([D.ak(C.cU,C.f.j(0.4),e,e,e,36),C.y,A.el0,C.ad,D.d("Tente a sigla, o n\xfamero da lei ou outro tema.",e,e,e,e,e,D.af(e,e,C.f.j(0.55),e,e,e,e,e,e,e,e,14,e,e,e,e,e,!0,e,e,e,e,e,e,e,e),e,e,e),C.L,D.fy(A.ehl,e,new B.dfg(f),D.hw(e,e,e,e,e,e,e,e,e,C.f,e,Ai.mz,e,e,new D.bf(D.r(999),C.z),e,e,e,e,e))],y.p),C.j,e,C.d,C.e,0,C.i),C.h,e,e,new D.u(C.x,e,e,x,e,e,C.k),e,e,e,e,Ab.iw,e,e,e)}t=y.p
s=D.a([],t)
if(v.length!==0){r=D.a([f.aim("P\xedlulas prontas, toque para ouvir"),C.y],t)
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
C.c.v(r,D.a([new L.os((l<=9?i+"\xba":i)+" \xb7 "+o.c,k.b+" \xb7 "+o.d,u.d,!0,!1,e,new B.dfh(m,f),e,e,e,e,e,new D.z("pilulas-busca-"+k.a+"-"+j,n),e,e),C.Z],t))}r.push(C.aa)
C.c.v(s,r)}if(x.length!==0)C.c.v(s,D.a([f.aim("Leis"),C.y,f.brO(d,x)],t))
return D.x(s,C.ax,e,C.d,C.e,0,C.i)}x=D.a([],y.J)
for(w=0;w<9;++w){h=A.cho[w]
v=B.a3s("codigos")
C.c.v(x,new D.R(v,new B.dfi(h),D.a_(v).i("R<1>")))}v=f.aim("C\xf3digos principais")
t=D.a([],y.Z)
for(s=x.length,w=0;w<x.length;x.length===s||(0,D.I)(x),++w){k=x[w]
r=k.a
q=A.cZL.h(0,r)
if(q==null)q=k.b
t.push(new B.axn(k.c,q,k.f,new B.dfj(f,k),r==="cp"))}x=D.a([],y.U)
for(w=0;w<10;++w){g=A.aav[w]
s=A.Qx.h(0,g.a)
s.toString
if(B.a3s(s).length!==0)x.push(g)}s=D.H(y.N,y.S)
for(w=0;w<10;++w){r=A.aav[w].a
q=A.Qx.h(0,r)
q.toString
s.m(0,r,B.a3s(q).length)}return D.x(D.a([v,C.L,new B.awq(t,e),C.jp,new D.HP(new B.dfk(f),new B.dfl(f),C.qn,s,x,e)],y.p),C.ax,e,C.d,C.e,0,C.i)},
bjg(d,e,f,g){var x=D.ac(d,C.Y,y.l).w.a.a
if(x>=1280)return g
if(x>=768)return f
return e},
aCD(d,e,f){var x=e.length
return D.nM(null,C.D,new D.kA(this.bjg(d,1,2,2),10,10,1,78),new B.dfo(this,e,f),x,null,null,C.d2,!0)},
brO(d,e){return this.aCD(d,e,null)},
bkm(a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.x,d=e.a,a0=B.Cp(d),a1=g.gaLw()
if(a0==null||a1==null){d=D.r(28)
x=y.p
return D.t(f,D.x(D.a([A.bvq,C.L,A.ehL,C.N,new D.b7(C.ob,D.d("As p\xedlulas de "+e.b+" ("+e.d+") est\xe3o em produ\xe7\xe3o, um artigo por vez. Enquanto isso, ou\xe7a o artigo 5\xba do C\xf3digo Penal.",f,f,f,f,f,D.af(f,f,C.f.j(0.6),f,f,f,f,f,f,f,f,14,f,f,f,f,1.55,!0,f,f,f,f,f,f,f,f),C.I,f,f),f),C.bn,D.cv(C.pH,D.a([A3.d1(A.bxb,f,A.ec3,g.gbF2(),D.bU(C.lR,f,f,f,f,C.f,f,C.lu,f,f,new D.bf(D.r(999),C.z),f,f,N.Il)),D.fy(A.emL,f,g.gaio(),D.hw(f,f,f,f,f,f,f,f,f,C.f,f,C.lu,f,f,new D.bf(D.r(999),C.z),f,f,f,N.Il,f))],x),C.aM,f,12,12)],x),C.j,f,C.d,C.e,0,C.i),C.h,f,f,new D.u(C.u0,f,f,d,f,f,C.k),f,f,f,f,Aj.y5,f,f,f)}w=g.gbdb()
v=D.c3(w,0,D.cw(g.z,"count",y.S),D.a_(w).c).bm(0)
x=C.b.q(g.w).length===0
u=B.dUN(a0.a)
t=new D.R(u,new B.df7(g,e),D.a_(u).i("R<1>")).gD(0)
s=y.O
r=u.length
q=r===0?0:t/r
p=a0.d
o=D.a([],y.v)
for(n=a0.e,m=n.length,l=a1.a,k=0;k<m;++k){j=n[k]
i=j.a===l&&x
o.push(new B.axo(j.b,j.c,j.d,i,new B.df8(g,j)))}n=y.p
p=D.a([new T.ya(""+t+" de "+r+" p\xedlulas conclu\xeddas nesta lei",q,p,f,"Estrutura da lei",new B.df9(g,e,a0),new D.z("pilulas-folha-lei-"+d,s),f,new D.z("pilulas-progresso-lei-"+d,s)),C.aK,new L.oW("T\xedtulos",f,C.kn,p,f),C.y,new B.aEN(o,p,a3,f),C.aK,D.d(!x?"Artigos encontrados":a1.b+" \xb7 "+a1.c,f,f,f,f,f,A6.jq,f,f,f),C.y],n)
if(g.as)p.push(A.b7m)
else if(v.length===0){d=D.r(16)
p.push(D.t(f,D.d("Nenhum artigo com esse n\xfamero em "+e.b+". Confira o n\xfamero e tente de novo.",f,f,f,f,f,D.af(f,f,C.f.j(0.6),f,f,f,f,f,f,f,f,14,f,f,f,f,f,!0,f,f,f,f,f,f,f,f),f,f,f),C.h,f,f,new D.u(C.x,f,f,d,f,f,C.k),f,f,f,f,C.an,f,f,f))}else for(h=0;h<v.length;++h)C.c.v(p,D.a([g.bAa(e,a0,v[h]),C.N],n))
if(g.z<w.length)p.push(D.fy(A.ee7,f,new B.dfa(g),D.hw(f,f,C.f.j(0.05),f,f,f,f,f,f,C.f,f,Ag.ic,f,f,new D.bf(D.r(16),C.z),f,f,f,N.Il,f)))
return D.x(p,C.ax,f,C.d,C.e,0,C.i)},
bAa(d,e,f){var x,w,v,u,t=this,s=null,r=f.c.length===0?B.Ms(e.a,f.b):s,q=r!=null,p=q?t.ajS(d,r,e.d):s,o=p==null,n=o?s:J.w(t.gta(),p.a),m=q?f.gnH()+" \xb7 "+r.c:f.gnH()
if(q){x=r.d
w=n==null
if((w?s:n.b)===!0)w=" \xb7 Conclu\xedda"
else{w=w?s:n.a
w=(w==null?0:w)>0?" \xb7 "+n.a+"% ouvido":""}w=x+" \xb7 S\xf3 escutar"+w
x=w}else x=""
w=n==null?s:n.a
w=(w==null?0:w)>0?n.a/100:s
v=q?new B.dfp(t,d,e,r):s
u=o?s:t.af8(p.a)
o=o?s:new B.dfq(t,p)
return L.ot(s,s,!1,e.d,q,u,s,o,v,w,s,x,m,s)}}
B.T9.prototype={
K(){return new B.aTK(new D.cj(C.aW,$.ay()))},
gaq(){return this.d}}
B.aTK.prototype={
p(){var x=this.d
x.a1$=$.ay()
x.Y$=0
this.a5()},
A(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=B.e8r(C.b.q(o.e)),l=o.a
if(m.length===0)x=l.w
else{l=l.w
w=D.a_(l).i("R<1>")
x=D.G(new D.R(l,new B.cI0(m),w),w.i("K.E"))}l=o.a
w=l.c
v=y.O
u=y.p
l=D.a([new D.dK(new B.cI1(d),"Voltar",new D.z("voltar-tela-atalho-"+w,v)),C.W,D.ak(l.f,l.r,n,n,n,28),C.ah,D.a0(D.d(l.d,n,1,C.w,n,n,V.pv,n,n,n),1)],u)
t=o.a.w.length
if(t!==0)l.push(D.d(""+x.length+" de "+t,n,n,n,n,n,A.e2M,n,n,n))
l=D.M(l,C.j,n,C.d,C.e,0,n,n)
t=o.a
s=D.d(t.e,n,n,n,n,n,Au.Ig,n,n,n)
r=t.c
t=t.d
q=o.e.length===0?n:D.b6(n,n,n,n,A.bs2,n,new D.z("limpar-busca-tela-atalho-"+r,v),new B.cI2(o),n,n,n,"Limpar busca",n)
p=D.db(4281217078)
r=D.cT(n,C.r,!1,n,!0,C.t,n,D.cV(),o.d,n,n,n,n,n,2,D.ed(n,new D.cb(4,D.r(16),C.z),n,n,n,n,n,n,!0,new D.cb(4,D.r(16),C.z),n,n,n,n,n,p,!0,n,n,n,n,new D.cb(4,D.r(16),new D.as(o.a.r,1,C.C,-1)),n,n,n,n,n,n,n,n,Ao.mD,"Buscar em "+t,n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,A.bwD,n,n,n,n,n,n,q,n,n,n,n,n,n),C.D,!0,n,n,!0,n,!1,n,C.aJ,n,n,n,new D.z("busca-tela-atalho-"+r,v),n,n,n,n,n,1,n,n,!1,"\u2022",n,new B.cId(o),n,n,n,!1,n,n,!1,n,!0,n,C.an,n,n,n,n,n,n,n,n,n,n,n,C.bB,!0,C.ai,n,C.aR,n,C.jP,n,n)
t=x.length
if(t===0){t=o.a
if(t.w.length===0){t=t.x
if(t.length===0)t="Nada aqui ainda."}else t='Nada encontrado para "'+C.b.q(o.e)+'" em '+t.d+". Limpe a busca para ver tudo."
t=new D.B(I.y4,D.d(t,n,n,n,n,n,An.wn,C.I,n,n),n)}else t=D.jm(!0,n,n,new B.cIf(o,x),t,n,n,n,I.y3,n,n,C.A)
return D.by(n,C.M,D.cg(!0,D.aS(new D.b7(C.iV,D.x(D.a([new D.B(I.um,l,n),new D.B(I.uo,s,n),new D.B(I.un,r,n),D.a0(t,1)],u),C.n,n,C.d,C.e,0,C.i),n),n,n,n),C.X,!0),n,n,new D.z("tela-atalho-aprenda-audio-"+w,v))}}
var z=a.updateTypes(["C(lE)","C(cC)","C(bL)","~()","bF(L<lE>)","C(vq)","C(fr)","p(cC,cC)","p(lE,lE)","C(iL)","a9<~>(iL)","a9<~>()","a9<~>(bL)","~(c)","p(vq,vq)","kN()","vN(D)","~(kN)","p(p,of)","p(p,fr)","~(bL)","p(bL,bL)","C(of)","T9(D)","C(eC)","lE?(Q?)"])
B.bhQ.prototype={
$2(d,e){var x=this.b,w=Math.min((e.b-12*(x-1))/x,74),v=this.a
return D.nM(null,C.D,new D.kA(x,12,12,1,w*1.04+36),new B.bhP(v,w),v.c.length,null,null,C.d2,!0)},
$S:128}
B.bhP.prototype={
$2(d,e){var x,w,v=null,u=this.a.c[e],t=D.r(16),s=this.b,r=u.c,q=y.W
r=D.a([r,D.e0(r,-0.28)],q)
x=D.r(16)
w=y.p
q=D.a([D.bh(v,D.t(v,v,C.h,v,v,new D.u(v,v,v,As.JA,v,new D.aZ(C.aT,C.b7,C.R,D.a([C.f.j(0.2),C.J],q),v,v),C.k),v,v,v,v,v,v,v,v),s*0.52,v,0,0,0,v),D.aS(new D.B(C.cv,D.df(C.v,D.d(u.a,v,1,v,v,v,A.dXp,v,v,v),C.h,C.aU),v),v,v,v)],w)
if(u.e)q.push(D.bh(6,D.t(v,A.brz,C.h,v,v,A1.Bm,v,20,v,v,v,v,v,20),v,v,v,6,v,v))
return D.aB(!1,t,!0,D.x(D.a([D.t(v,new D.aN(C.V,v,C.a0,C.t,q,v),C.h,v,v,new D.u(v,v,v,x,A.c8_,new D.aZ(C.aP,C.b5,C.R,r,v,v),C.k),v,s*1.04,v,v,v,v,v,s),C.ak,new D.ab(v,30,D.d(u.b,v,2,C.w,v,v,D.af(v,v,C.f.j(0.8),v,v,v,v,v,v,v,v,11.5,v,v,C.aN,v,1.2,!0,v,v,v,v,v,v,v,v),C.I,v,v),v)],w),C.j,v,C.d,C.e,0,C.i),v,!0,v,v,v,v,v,v,v,v,v,v,v,u.d,v,v,v,v,v,v,v)},
$S:191}
B.bS_.prototype={
$2(d,e){return C.ah},
$S:11}
B.bRZ.prototype={
$2(d,e){var x,w=null,v=this.a,u=v.c[e],t=D.r(16),s=u.d
if(s){v=v.d
v=new D.aZ(C.aP,C.b5,C.R,D.a([v,D.e0(v,-0.28)],y.W),w,w)}else v=w
if(s)s=w
else s=C.f.j((e&1)===0?0.055:0.02)
x=D.r(16)
return new D.ab(168,w,D.aY(!1,C.G,!0,w,D.aB(!1,t,!0,D.t(w,D.x(D.a([D.d(u.a.toUpperCase(),w,1,C.w,w,w,D.af(w,w,C.f.j(0.75),w,w,w,w,w,w,w,w,10.5,w,w,C.K,w,w,!0,w,1.2,w,w,w,w,w,w),w,w,w),C.aD,D.a0(D.d(u.b,w,2,C.w,w,w,A.dXx,w,w,w),1),D.d(u.c,w,1,C.w,w,w,D.af(w,w,C.f.j(0.7),w,w,w,w,w,w,w,w,11,w,w,C.K,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],y.p),C.n,w,C.d,C.e,0,C.i),C.h,w,w,new D.u(s,w,w,x,w,v,C.k),w,w,w,w,C.bg,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,u.e,w,w,w,w,w,w,w),C.h,C.J,0,w,w,w,w,w,C.T),w)},
$S:11}
B.dKl.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dKm.prototype={
$2(d,e){return C.m.ab(d.b,e.b)},
$S:z+7}
B.dJC.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=D.a7(w,d,e)},
$S:30}
B.dHQ.prototype={
$1(d){return d.length!==0},
$S:1}
B.dHR.prototype={
$1(d){return C.b.k(this.a,d)||C.b.k(this.b,d)},
$S:1}
B.dHU.prototype={
$1(d){return!R.dFQ(d.a,d.c,"")&&B.eJ5(d)===this.a},
$S:z+2}
B.bue.prototype={
$1(d){var x=J.w(this.a,d)
x=x==null?null:J.a3(x)
return x==null?"":x},
$S:7}
B.buj.prototype={
$1(d){return!this.a.k(0,d.a)},
$S:z+0}
B.bug.prototype={
$2(d,e){var x,w=e.y
if(w==null)w=D.di(0,1,1,0,0,0)
x=d.y
return w.ab(0,x==null?D.di(0,1,1,0,0,0):x)},
$S:z+8}
B.buh.prototype={
$1(d){return d.a===this.a.a},
$S:z+0}
B.bui.prototype={
$1(d){return d.a!==this.a.a},
$S:z+0}
B.buk.prototype={
$1(d){return d.a!==this.a.a},
$S:z+0}
B.df3.prototype={
$0(){var x=this.a,w=this.b
x.at=w.a
x.ax=w.b},
$S:0}
B.df4.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.df_.prototype={
$0(){var x=this,w=x.a,v=D.ca(w.gta(),y.N,y.T),u=x.b.a,t=x.e,s=t==null,r=s?null:t.c
if(r==null)r=w.af8(u)
t=s?null:t.d
if(t==null)t=0
v.m(0,u,new G.fr(x.c,x.d,r,t))
return w.ay=v},
$S:0}
B.dfm.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.deX.prototype={
$1(d){return d.a===this.a.a},
$S:z+0}
B.deY.prototype={
$0(){var x,w,v,u,t,s=this,r=s.a
r.at=s.b
x=D.ca(r.gta(),y.N,y.T)
w=s.d
v=w==null
u=v?null:w.a
if(u==null)u=0
t=v?null:w.b
w=v?null:w.d
if(w==null)w=0
x.m(0,s.c.a,new G.fr(u,t===!0,s.e,w))
r.ay=x},
$S:0}
B.dfw.prototype={
$1(d){return d.b===this.a.b},
$S:z+1}
B.dfx.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.dfv(x,d))},
$S:z+4}
B.dfv.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.deW.prototype={
$1(d){var x=this.a
if(x.c!=null)x.l(new B.deV(x,d))},
$S:z+4}
B.deV.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.deQ.prototype={
$0(){var x,w,v=this.a
v.x=this.b
x=this.c
w=x==null
if(w)x=null
else{x=D.fn(x.e)
x=x==null?null:x.a}v.y=x==null?"":x
v.z=60
v.w=""
v.e.co(0,C.c3)
v.Q=A.F8
v.as=!w},
$S:0}
B.deR.prototype={
$0(){var x=this.a
x.Q=this.b
x.as=!1},
$S:0}
B.df2.prototype={
$2(d,e){var x=C.m.ab(d.b,e.b)
return!J.A(x,0)?x:C.b.ab(d.c,e.c)},
$S:z+14}
B.dfy.prototype={
$0(){var x=this.a
x.x=null
x.w=""
x.e.co(0,C.c3)},
$S:0}
B.deZ.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v
w.z=60
x=w.x
if(x!=null)v=B.Cp(x.a)==null&&C.b.q(v).length!==0
else v=!1
if(v)w.x=null},
$S:0}
B.df0.prototype={
$1(d){var x=d.c.length===0?B.Ms(this.a.a,d.b):null,w=d.gnH(),v=x==null?null:x.c
if(v==null)v=""
return C.b.k(B.aqN(w+" "+v),this.b)},
$S:z+5}
B.df1.prototype={
$1(d){var x=d.b,w=this.a
return x>=w.e&&x<=w.f},
$S:z+5}
B.dfz.prototype={
$0(){var x=this.a
return A8.zx(x.d,x.f)},
$S:0}
B.dfs.prototype={
$0(){return this.a.n2("alta")},
$S:0}
B.dft.prototype={
$0(){return this.a.n2("favoritos")},
$S:0}
B.dfu.prototype={
$0(){return this.a.n2("recentes")},
$S:0}
B.dfr.prototype={
$0(){return this.a.n2("desempenho")},
$S:0}
B.deO.prototype={
$0(){var x=this.a,w=x.c.length===0?B.Ms(this.b.a,x.b):null,v=this.c,u=w==null,t=u?x.gnH():x.gnH()+" \xb7 "+w.c,s=v.b
s=u?s+" \xb7 p\xedlula em produ\xe7\xe3o":s+" \xb7 "+w.d
return new P.kN(v.a+":"+x.b,t,s,!u)},
$S:z+15}
B.deP.prototype={
$1(d){var x=this,w=x.b
return new P.vN(w.b+" \xb7 P\xedlulas","pilulas",x.c,new B.deN(x.a,d,x.d,w),null)},
$S:z+16}
B.deN.prototype={
$1(d){var x,w,v=this
D.ad(v.b,!1).bY()
x=D.b9(C.c.gal(d.b.split(":")),null)
w=x==null?null:B.Ms(v.c.a,x)
if(w!=null)v.a.So(v.d,v.c,w,!1)},
$S:z+17}
B.deD.prototype={
$0(){var x=this.a.a
return this.b.Sn(x.a,x.b,x.c)},
$S:0}
B.deE.prototype={
$0(){return this.a.xy(this.b)},
$S:0}
B.deF.prototype={
$0(){return this.a.xy(this.b)},
$S:0}
B.deG.prototype={
$2(d,e){return d+B.a3s(e.a).length},
$S:z+18}
B.deH.prototype={
$1(d){return d.b},
$S:z+6}
B.deI.prototype={
$1(d){return!d.b&&d.a>0},
$S:z+6}
B.deJ.prototype={
$2(d,e){return d+e.d},
$S:z+19}
B.deK.prototype={
$0(){return this.a.n2("recentes")},
$S:0}
B.deL.prototype={
$0(){return this.a.n2("favoritos")},
$S:0}
B.deM.prototype={
$0(){return this.a.n2("recentes")},
$S:0}
B.deU.prototype={
$1(d){var x=null,w=D.ac(d,C.by,y.l).w,v=D.a0(D.d(this.b,x,1,C.w,x,x,C.HV,x,x,x),1),u=this.c,t=u.length,s=t===1?"lei":"leis",r=y.p
r=D.a([D.M(D.a([new D.dK(new B.deS(d),"Voltar",x),v,D.d(""+t+" "+s,x,x,x,x,x,D.af(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,12.5,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],r),C.j,x,C.d,C.e,0,x,x),C.y],r)
if(u.length===0)r.push(new D.B(Z.ke,D.d("Nenhuma lei nesta categoria no cat\xe1logo.",x,x,x,x,x,D.af(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),C.I,x,x),x))
else{v=this.a
r.push(v.aCD(d,u,new B.deT(v,d)))}return D.by(x,C.M,D.bo(!0,x,r,x,x,new D.O(16,w.r.b+8,16,28),x,x,C.A,!1),x,x,x)},
$S:186}
B.deS.prototype={
$0(){return D.ad(this.a,!1).dc()},
$S:0}
B.deT.prototype={
$1(d){D.ad(this.b,!1).bY()
this.a.yC(d)},
$S:z+20}
B.dfd.prototype={
$1(d){return B.eMP(d,this.a.w)},
$S:z+2}
B.dfe.prototype={
$1(d){return d.b===this.a.a},
$S:337}
B.dff.prototype={
$1(d){return d.b===this.a.a},
$S:337}
B.dfg.prototype={
$0(){var x=this.a
x.e.co(0,C.c3)
x.avG("")},
$S:0}
B.dfh.prototype={
$0(){var x=this.a
return this.b.Sn(x.c,x.b,x.a)},
$S:0}
B.dfi.prototype={
$1(d){return d.a===this.a},
$S:z+2}
B.dfj.prototype={
$0(){return this.a.yC(this.b)},
$S:0}
B.dfl.prototype={
$0(){var x,w=D.a([],y.J)
for(x=0;x<10;++x)C.c.v(w,B.a3s(A.FC[x].a))
C.c.b9(w,new B.dfb())
this.a.auJ("Todas as leis",w)},
$S:0}
B.dfb.prototype={
$2(d,e){return C.b.ab(d.b,e.b)},
$S:z+21}
B.dfk.prototype={
$1(d){var x=C.c.hc(A.FC,new B.dfc(d))
this.a.auJ(x.b,B.a3s(x.a))},
$S:241}
B.dfc.prototype={
$1(d){return d.a===A.Qx.h(0,this.a.a)},
$S:z+22}
B.dfo.prototype={
$2(d,e){var x=null,w=this.b[e],v=D.r(16),u=D.r(16),t=C.G8.h(0,w.a),s=y.p
return D.aY(!1,C.G,!0,x,D.aB(!1,v,!0,D.t(x,D.M(D.a([D.ak(t==null?C.kn:t,C.es,x,x,x,24),C.W,D.a0(D.x(D.a([D.d(w.b,x,2,C.w,x,x,Ad.awn,x,x,x),D.d(w.d,x,1,C.w,x,x,D.af(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,12,x,x,C.aN,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],s),C.n,x,C.ap,C.e,0,C.i),1),D.ak(C.bX,C.f.j(0.35),x,x,x,18)],s),C.j,x,C.d,C.e,0,x,x),C.h,x,x,new D.u(C.x,x,x,u,x,x,C.k),x,x,x,x,A5.m2,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.dfn(this.a,this.c,w),x,x,x,x,x,x,x),C.h,C.J,0,x,x,x,x,x,C.T)},
$S:67}
B.dfn.prototype={
$0(){var x=this.b
if(x==null)x=this.a.gbGN()
return x.$1(this.c)},
$S:0}
B.df7.prototype={
$1(d){var x=J.w(this.a.gta(),this.b.a+":"+d.b)
x=x==null?null:x.b
return x===!0},
$S:z+1}
B.df9.prototype={
$0(){return this.a.Nh(this.b,this.c)},
$S:0}
B.df8.prototype={
$0(){var x=this.a
return x.l(new B.df6(x,this.b))},
$S:0}
B.df6.prototype={
$0(){var x=this.a
x.y=this.b.a
x.w=""
x.e.co(0,C.c3)
x.z=60},
$S:0}
B.dfa.prototype={
$0(){var x=this.a
return x.l(new B.df5(x))},
$S:0}
B.df5.prototype={
$0(){return this.a.z+=60},
$S:0}
B.dfp.prototype={
$0(){var x=this
return x.a.Sn(x.b,x.c,x.d)},
$S:0}
B.dfq.prototype={
$0(){return this.a.ID(this.b)},
$S:0}
B.dwa.prototype={
$1(d){var x=this
return new B.T9(x.a,x.b,x.c,x.d,x.e,x.f,x.r,null)},
$S:z+23}
B.cI0.prototype={
$1(d){return C.b.k(B.e8r(d.a+" "+d.b),this.a)},
$S:z+24}
B.cI1.prototype={
$0(){return D.ad(this.a,!1).dc()},
$S:0}
B.cId.prototype={
$1(d){var x=this.a
return x.l(new B.cHQ(x,d))},
$S:2}
B.cHQ.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cI2.prototype={
$0(){var x=this.a
x.d.co(0,C.c3)
x.l(new B.cHR(x))},
$S:0}
B.cHR.prototype={
$0(){return this.a.e=""},
$S:0}
B.cIf.prototype={
$2(d,e){var x,w=null,v=this.b[e],u=D.db(4281217078),t=D.r(16),s=D.r(16),r=v.e==null,q=r?w:new B.cHP(d,v),p=v.d
if(p==null)p=this.a.a.r
x=y.p
x=D.a([D.ak(v.c,p,w,w,w,26),C.W,D.a0(D.x(D.a([D.d(v.a,w,w,w,w,w,W.U7,w,w,w),C.aD,D.d(v.b,w,w,w,w,w,Ar.Ue,w,w,w)],x),C.n,w,C.d,C.e,0,C.i),1)],x)
if(!r)x.push(X.yx)
return new D.B(Y.bt,D.aY(!1,C.G,!0,t,D.aB(!1,s,!0,new D.B(C.bf,D.M(x,C.j,w,C.d,C.e,0,w,w),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,q,w,w,w,w,w,w,w),C.h,u,0,w,w,w,w,w,C.T),w)},
$S:80}
B.cHP.prototype={
$0(){D.ad(this.a,!1).bY()
this.b.e.$0()},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(B,"eOe","dPY",25)
var u
w(u=B.amL.prototype,"gavR","bcf",3)
v(u,"gaf9","bnw",9)
v(u,"gad_","YS",10)
w(u,"gbF2","a27",11)
v(u,"gbGN","yC",12)
w(u,"gaio","bGO",3)
v(u,"gbc7","avG",13)})();(function inheritance(){var x=a.inheritMany
x(D.Q,[B.axn,B.axo,B.bL,B.cu,B.oa,B.cC,B.of,B.lE,B.buf,B.vq])
x(D.Z,[B.awq,B.aEN])
x(D.cI,[B.bhQ,B.bhP,B.bS_,B.bRZ,B.dKm,B.dJC,B.bug,B.df2,B.deG,B.deJ,B.dfb,B.dfo,B.cIf])
x(D.bV,[B.dKl,B.dHQ,B.dHR,B.dHU,B.bue,B.buj,B.buh,B.bui,B.buk,B.dfm,B.deX,B.dfw,B.dfx,B.deW,B.df0,B.df1,B.deP,B.deN,B.deH,B.deI,B.deU,B.deT,B.dfd,B.dfe,B.dff,B.dfi,B.dfk,B.dfc,B.df7,B.dwa,B.cI0,B.cId])
x(D.Y,[B.KJ,B.T9])
x(D.a6,[B.amL,B.aTK])
x(D.ci,[B.df3,B.df4,B.df_,B.deY,B.dfv,B.deV,B.deQ,B.deR,B.dfy,B.deZ,B.dfz,B.dfs,B.dft,B.dfu,B.dfr,B.deO,B.deD,B.deE,B.deF,B.deK,B.deL,B.deM,B.deS,B.dfg,B.dfh,B.dfj,B.dfl,B.dfn,B.df9,B.df8,B.df6,B.dfa,B.df5,B.dfp,B.dfq,B.cI1,B.cHQ,B.cI2,B.cHR,B.cHP])})()
D.bE(b.typeUniverse,JSON.parse('{"awq":{"Z":[],"m":[]},"aEN":{"Z":[],"m":[]},"T9":{"Y":[],"m":[]},"KJ":{"Y":[],"m":[]},"amL":{"a6":["KJ"]},"aTK":{"a6":["T9"]}}'))
var y=(function rtii(){var x=D.J
return{D:x("vq"),w:x("a1<c,c>"),W:x("q<E>"),I:x("q<iL>"),U:x("q<jv>"),Z:x("q<axn>"),n:x("q<kN>"),Y:x("q<eC>"),v:x("q<axo>"),J:x("q<bL>"),t:x("q<U<c,@>>"),j:x("q<ar>"),s:x("q<lE>"),o:x("q<+(bL,oa,cC)>"),F:x("q<fO>"),V:x("q<c>"),E:x("q<cu>"),p:x("q<m>"),G:x("L<vq>"),d:x("L<lE>"),_:x("L<@>"),f:x("U<@,@>"),l:x("d4"),A:x("lE"),T:x("fr"),K:x("+favoritos,recentes(L<lE>,L<lE>)"),N:x("c"),O:x("z<c>"),c:x("R<bL>"),k:x("R<cC>"),B:x("R<c>"),L:x("e_<lE>"),y:x("C"),z:x("@"),S:x("p"),X:x("lE?"),H:x("~")}})();(function constants(){var x=a.makeConstList
A.fcZ=new D.z("pilulas-esqueleto-artigos",y.O)
A.b7m=new L.ql(8,A.fcZ)
A.brz=new D.a4(C.dM,13,C.xs,null,null,null)
A.bs2=new D.a4(C.cL,null,O.fw,null,null,null)
A.bvq=new D.a4(H.ey,44,C.bq,null,null,null)
A.bwD=new D.a4(C.cU,null,O.fw,null,null,null)
A.bxb=new D.a4(C.dM,18,null,null,null,null)
A.esf=new B.cu("pg-i","T\xedtulo I","Da aplica\xe7\xe3o da lei penal","Arts. 1\xba a 12",1,12)
A.es_=new B.cu("pg-ii","T\xedtulo II","Do crime","Arts. 13 a 25",13,25)
A.eqR=new B.cu("pg-iii","T\xedtulo III","Da imputabilidade penal","Arts. 26 a 28",26,28)
A.esz=new B.cu("pg-iv","T\xedtulo IV","Do concurso de pessoas","Arts. 29 a 31",29,31)
A.eqO=new B.cu("pg-v","T\xedtulo V","Das penas","Arts. 32 a 95",32,95)
A.erG=new B.cu("pg-vi","T\xedtulo VI","Das medidas de seguran\xe7a","Arts. 96 a 99",96,99)
A.ert=new B.cu("pg-vii","T\xedtulo VII","Da a\xe7\xe3o penal","Arts. 100 a 106",100,106)
A.esj=new B.cu("pg-viii","T\xedtulo VIII","Da extin\xe7\xe3o da punibilidade","Arts. 107 a 120",107,120)
A.eqU=new B.cu("pe-i","T\xedtulo I","Dos crimes contra a pessoa","Arts. 121 a 154-B",121,154)
A.er1=new B.cu("pe-ii","T\xedtulo II","Dos crimes contra o patrim\xf4nio","Arts. 155 a 183-A",155,183)
A.erA=new B.cu("pe-iii","T\xedtulo III","Dos crimes contra a propriedade imaterial","Arts. 184 a 196",184,196)
A.esn=new B.cu("pe-iv","T\xedtulo IV","Dos crimes contra a organiza\xe7\xe3o do trabalho","Arts. 197 a 207",197,207)
A.er2=new B.cu("pe-v","T\xedtulo V","Dos crimes contra o sentimento religioso e contra o respeito aos mortos","Arts. 208 a 212",208,212)
A.er0=new B.cu("pe-vi","T\xedtulo VI","Dos crimes contra a dignidade sexual","Arts. 213 a 234-C",213,234)
A.er3=new B.cu("pe-vii","T\xedtulo VII","Dos crimes contra a fam\xedlia","Arts. 235 a 249",235,249)
A.esq=new B.cu("pe-viii","T\xedtulo VIII","Dos crimes contra a incolumidade p\xfablica","Arts. 250 a 285",250,285)
A.erB=new B.cu("pe-ix","T\xedtulo IX","Dos crimes contra a paz p\xfablica","Arts. 286 a 288-A",286,288)
A.erf=new B.cu("pe-x","T\xedtulo X","Dos crimes contra a f\xe9 p\xfablica","Arts. 289 a 311-A",289,311)
A.esi=new B.cu("pe-xi","T\xedtulo XI","Dos crimes contra a administra\xe7\xe3o p\xfablica","Arts. 312 a 359-H",312,359)
A.ess=new B.cu("pe-xii","T\xedtulo XII","Dos crimes contra o Estado Democr\xe1tico de Direito","Arts. 359-I a 359-U",359,359)
A.c2U=x([A.esf,A.es_,A.eqR,A.esz,A.eqO,A.erG,A.ert,A.esj,A.eqU,A.er1,A.erA,A.esn,A.er2,A.er0,A.er3,A.esq,A.erB,A.erf,A.esi,A.ess],y.E)
A.aDp=new B.oa("penal","Direito Penal","C\xf3digo Penal",C.lR,A.c2U)
A.es8=new B.cu("cc-i","T\xedtulo I","Das pessoas naturais","Arts. 1\xba a 39",1,39)
A.est=new B.cu("cc-ii","T\xedtulo II","Das pessoas jur\xeddicas","Arts. 40\xba a 69",40,69)
A.ere=new B.cu("cc-iii","T\xedtulo III","Do domic\xedlio","Arts. 70\xba a 78",70,78)
A.erF=new B.cu("cc-bens","T\xedtulo \xfanico","Das diferentes classes de bens","Arts. 79\xba a 103",79,103)
A.eru=new B.cu("cc-negocio","T\xedtulo I","Do neg\xf3cio jur\xeddico","Arts. 104\xba a 184",104,184)
A.eqS=new B.cu("cc-licitos","T\xedtulo II","Dos atos jur\xeddicos l\xedcitos","Art. 185\xba",185,185)
A.erC=new B.cu("cc-ilicitos","T\xedtulo III","Dos atos il\xedcitos","Arts. 186\xba a 188",186,188)
A.erg=new B.cu("cc-prescricao","T\xedtulo IV","Da prescri\xe7\xe3o e da decad\xeancia","Arts. 189\xba a 211",189,211)
A.erR=new B.cu("cc-prova","T\xedtulo V","Da prova","Arts. 212\xba a 232",212,232)
A.erl=new B.cu("cc-obrigacoes","T\xedtulo I","Das modalidades das obriga\xe7\xf5es","Arts. 233\xba a 285",233,285)
A.eqW=new B.cu("cc-transmissao","T\xedtulo II","Da transmiss\xe3o das obriga\xe7\xf5es","Arts. 286\xba a 303",286,303)
A.esu=new B.cu("cc-adimplemento","T\xedtulo III","Do adimplemento e extin\xe7\xe3o das obriga\xe7\xf5es","Arts. 304\xba a 388",304,388)
A.erY=new B.cu("cc-inadimplemento","T\xedtulo IV","Do inadimplemento das obriga\xe7\xf5es","Arts. 389\xba a 420",389,420)
A.era=new B.cu("cc-contratos-geral","T\xedtulo V","Dos contratos em geral","Arts. 421\xba a 480",421,480)
A.es0=new B.cu("cc-contratos","T\xedtulo VI","Das v\xe1rias esp\xe9cies de contratos","Arts. 481\xba a 853",481,853)
A.esl=new B.cu("cc-unilaterais","T\xedtulo VII","Dos atos unilaterais","Arts. 854\xba a 886",854,886)
A.erh=new B.cu("cc-credito","T\xedtulo VIII","Dos t\xedtulos de cr\xe9dito","Arts. 887\xba a 926",887,926)
A.eqP=new B.cu("cc-responsabilidade","T\xedtulo IX","Da responsabilidade civil","Arts. 927\xba a 954",927,954)
A.erm=new B.cu("cc-privilegios","T\xedtulo X","Das prefer\xeancias e privil\xe9gios credit\xf3rios","Arts. 955\xba a 965",955,965)
A.eri=new B.cu("cc-empresario","T\xedtulo I","Do empres\xe1rio","Arts. 966\xba a 980",966,980)
A.eso=new B.cu("cc-sociedade","T\xedtulo II","Da sociedade","Arts. 981\xba a 1141",981,1141)
A.erN=new B.cu("cc-estabelecimento","T\xedtulo III","Do estabelecimento","Arts. 1142\xba a 1149",1142,1149)
A.ers=new B.cu("cc-complementares","T\xedtulo IV","Dos institutos complementares","Arts. 1150\xba a 1195",1150,1195)
A.erb=new B.cu("cc-posse","T\xedtulo I","Da posse","Arts. 1196\xba a 1224",1196,1224)
A.es4=new B.cu("cc-direitos-reais","T\xedtulo II","Dos direitos reais","Arts. 1225\xba a 1227",1225,1227)
A.erQ=new B.cu("cc-propriedade","T\xedtulo III","Da propriedade","Arts. 1228\xba a 1360",1228,1360)
A.esb=new B.cu("cc-superficie","T\xedtulo IV","Da superf\xedcie","Arts. 1361\xba a 1377",1361,1377)
A.err=new B.cu("cc-servidoes","T\xedtulo V","Das servid\xf5es","Arts. 1378\xba a 1389",1378,1389)
A.erz=new B.cu("cc-usufruto","T\xedtulo VI","Do usufruto","Arts. 1390\xba a 1411",1390,1411)
A.erJ=new B.cu("cc-uso","T\xedtulo VII","Do uso","Arts. 1412\xba a 1416",1412,1416)
A.erH=new B.cu("cc-habitacao","T\xedtulo VIII","Da habita\xe7\xe3o","Arts. 1417\xba a 1418",1417,1418)
A.erD=new B.cu("cc-promitente","T\xedtulo IX","Do direito do promitente comprador","Arts. 1419\xba a 1422",1419,1422)
A.eqT=new B.cu("cc-garantias","T\xedtulo X","Do penhor, da hipoteca e da anticrese","Arts. 1423\xba a 1510",1423,1510)
A.esd=new B.cu("cc-familia-pessoal","T\xedtulo I","Do direito pessoal","Arts. 1511\xba a 1638",1511,1638)
A.er5=new B.cu("cc-familia-patrimonial","T\xedtulo II","Do direito patrimonial","Arts. 1639\xba a 1722",1639,1722)
A.es2=new B.cu("cc-uniao","T\xedtulo III","Da uni\xe3o est\xe1vel","Arts. 1723\xba a 1727",1723,1727)
A.erv=new B.cu("cc-tutela","T\xedtulo IV","Da tutela","Arts. 1728\xba a 1763",1728,1763)
A.esp=new B.cu("cc-curatela","T\xedtulo V","Da curatela","Arts. 1764\xba a 1783",1764,1783)
A.ero=new B.cu("cc-sucessao-geral","T\xedtulo I","Da sucess\xe3o em geral","Arts. 1784\xba a 1856",1784,1856)
A.esA=new B.cu("cc-sucessao-legitima","T\xedtulo II","Da sucess\xe3o leg\xedtima","Arts. 1857\xba a 1935",1857,1935)
A.erX=new B.cu("cc-sucessao-testamentaria","T\xedtulo III","Da sucess\xe3o testament\xe1ria","Arts. 1936\xba a 2027",1936,2027)
A.eqZ=new B.cu("cc-inventario","T\xedtulo IV","Do invent\xe1rio e da partilha","Arts. 2028\xba a 2046",2028,2046)
A.cpO=x([A.es8,A.est,A.ere,A.erF,A.eru,A.eqS,A.erC,A.erg,A.erR,A.erl,A.eqW,A.esu,A.erY,A.era,A.es0,A.esl,A.erh,A.eqP,A.erm,A.eri,A.eso,A.erN,A.ers,A.erb,A.es4,A.erQ,A.esb,A.err,A.erz,A.erJ,A.erH,A.erD,A.eqT,A.esd,A.er5,A.es2,A.erv,A.esp,A.ero,A.esA,A.erX,A.eqZ],y.E)
A.aDi=new B.oa("civil","Direito Civil","C\xf3digo Civil",C.cZ,A.cpO)
A.erj=new B.cu("cf-i","T\xedtulo I","Dos princ\xedpios fundamentais","Arts. 1\xba a 4",1,4)
A.erq=new B.cu("cf-ii","T\xedtulo II","Dos direitos e garantias fundamentais","Arts. 5\xba a 17",5,17)
A.erI=new B.cu("cf-iii","T\xedtulo III","Da organiza\xe7\xe3o do Estado","Arts. 18\xba a 43",18,43)
A.es5=new B.cu("cf-iv","T\xedtulo IV","Da organiza\xe7\xe3o dos Poderes","Arts. 44\xba a 135",44,135)
A.esv=new B.cu("cf-v","T\xedtulo V","Da defesa do Estado e das institui\xe7\xf5es democr\xe1ticas","Arts. 136\xba a 144",136,144)
A.erU=new B.cu("cf-vi","T\xedtulo VI","Da tributa\xe7\xe3o e do or\xe7amento","Arts. 145\xba a 169",145,169)
A.ery=new B.cu("cf-vii","T\xedtulo VII","Da ordem econ\xf4mica e financeira","Arts. 170\xba a 192",170,192)
A.erV=new B.cu("cf-viii","T\xedtulo VIII","Da ordem social","Arts. 193\xba a 232",193,232)
A.erd=new B.cu("cf-ix","T\xedtulo IX","Das disposi\xe7\xf5es constitucionais gerais","Arts. 233\xba a 250",233,250)
A.caZ=x([A.erj,A.erq,A.erI,A.es5,A.esv,A.erU,A.ery,A.erV,A.erd],y.E)
A.aDh=new B.oa("constitucional","Direito Constitucional","Constitui\xe7\xe3o Federal",C.bv,A.caZ)
A.esr=new B.cu("adm-i","T\xedtulo I","Disposi\xe7\xf5es preliminares","Arts. 1\xba a 4",1,4)
A.esa=new B.cu("adm-ii","T\xedtulo II","Do regime jur\xeddico","Arts. 5\xba a 142",5,142)
A.esx=new B.cu("adm-iii","T\xedtulo III","Do processo administrativo disciplinar","Arts. 143\xba a 182",143,182)
A.es1=new B.cu("adm-iv","T\xedtulo IV","Da seguridade social do servidor","Arts. 183\xba a 230",183,230)
A.ese=new B.cu("adm-v","T\xedtulo V","Das disposi\xe7\xf5es gerais e finais","Arts. 231\xba a 253",231,253)
A.c4t=x([A.esr,A.esa,A.esx,A.es1,A.ese],y.E)
A.aDk=new B.oa("administrativo","Direito Administrativo","Lei 8.112 e licita\xe7\xf5es",C.al,A.c4t)
A.erS=new B.cu("cpc-todos","T\xedtulo \xfanico","C\xf3digo de Processo Civil","Arts. 1\xba a 1095",1,1095)
A.cpy=x([A.erS],y.E)
A.aDl=new B.oa("processo-civil","Processo Civil","C\xf3digo de Processo Civil",C.co,A.cpy)
A.erp=new B.cu("cpp-todos","T\xedtulo \xfanico","C\xf3digo de Processo Penal","Arts. 1\xba a 811",1,811)
A.c_w=x([A.erp],y.E)
A.aDf=new B.oa("processo-penal","Processo Penal","C\xf3digo de Processo Penal",C.q8,A.c_w)
A.erO=new B.cu("clt-i","T\xedtulo I","Introdu\xe7\xe3o","Arts. 1\xba a 12",1,12)
A.eqX=new B.cu("clt-ii","T\xedtulo II","Das normas gerais de tutela do trabalho","Arts. 13\xba a 223",13,223)
A.esm=new B.cu("clt-iii","T\xedtulo III","Das normas especiais de tutela do trabalho","Arts. 224\xba a 441",224,441)
A.esg=new B.cu("clt-iv","T\xedtulo IV","Do contrato individual do trabalho","Arts. 442\xba a 510",442,510)
A.erM=new B.cu("clt-v","T\xedtulo V","Da organiza\xe7\xe3o sindical","Arts. 511\xba a 610",511,610)
A.eqY=new B.cu("clt-vi","T\xedtulo VI","Das conven\xe7\xf5es coletivas de trabalho","Arts. 611\xba a 625",611,625)
A.erk=new B.cu("clt-vii","T\xedtulo VII","Do processo de multas administrativas","Arts. 626\xba a 642",626,642)
A.er_=new B.cu("clt-viii","T\xedtulo VIII","Da Justi\xe7a do Trabalho","Arts. 643\xba a 735",643,735)
A.er9=new B.cu("clt-ix","T\xedtulo IX","Do Minist\xe9rio P\xfablico do Trabalho","Arts. 736\xba a 762",736,762)
A.es6=new B.cu("clt-x","T\xedtulo X","Do processo judici\xe1rio do trabalho","Arts. 763\xba a 910",763,910)
A.es7=new B.cu("clt-xi","T\xedtulo XI","Disposi\xe7\xf5es finais e transit\xf3rias","Arts. 911\xba a 922",911,922)
A.cMr=x([A.erO,A.eqX,A.esm,A.esg,A.erM,A.eqY,A.erk,A.er_,A.er9,A.es6,A.es7],y.E)
A.aDd=new B.oa("trabalho","Direito do Trabalho","CLT",C.lT,A.cMr)
A.er6=new B.cu("ctn-sistema","T\xedtulo I","Do sistema tribut\xe1rio nacional","Arts. 1\xba a 95",1,95)
A.erK=new B.cu("ctn-legislacao","T\xedtulo I","Da legisla\xe7\xe3o tribut\xe1ria","Arts. 96\xba a 112",96,112)
A.erP=new B.cu("ctn-obrigacao","T\xedtulo II","Da obriga\xe7\xe3o tribut\xe1ria","Arts. 113\xba a 138",113,138)
A.es9=new B.cu("ctn-credito","T\xedtulo III","Do cr\xe9dito tribut\xe1rio","Arts. 139\xba a 193",139,193)
A.erW=new B.cu("ctn-administracao","T\xedtulo IV","Da administra\xe7\xe3o tribut\xe1ria","Arts. 194\xba a 208",194,208)
A.erc=new B.cu("ctn-finais","Disposi\xe7\xf5es finais","Disposi\xe7\xf5es finais e transit\xf3rias","Arts. 209\xba a 218",209,218)
A.cRi=x([A.er6,A.erK,A.erP,A.es9,A.erW,A.erc],y.E)
A.aDj=new B.oa("tributario","Direito Tribut\xe1rio","C\xf3digo Tribut\xe1rio Nacional",C.bs,A.cRi)
A.esw=new B.cu("cdc-i","T\xedtulo I","Dos direitos do consumidor","Arts. 1\xba a 60",1,60)
A.er8=new B.cu("cdc-ii","T\xedtulo II","Das infra\xe7\xf5es penais","Arts. 61\xba a 80",61,80)
A.erE=new B.cu("cdc-iii","T\xedtulo III","Da defesa do consumidor em ju\xedzo","Arts. 81\xba a 104",81,104)
A.erw=new B.cu("cdc-iv","T\xedtulo IV","Do Sistema Nacional de Defesa do Consumidor","Arts. 105\xba a 108",105,108)
A.erx=new B.cu("cdc-v","T\xedtulo V","Da conven\xe7\xe3o coletiva de consumo","Arts. 109\xba a 112",109,112)
A.esc=new B.cu("cdc-vi","T\xedtulo VI","Disposi\xe7\xf5es finais","Arts. 113\xba a 119",113,119)
A.cwF=x([A.esw,A.er8,A.erE,A.erw,A.erx,A.esc],y.E)
A.aDg=new B.oa("consumidor","Direito do Consumidor","C\xf3digo de Defesa do Consumidor",C.da,A.cwF)
A.eqQ=new B.cu("emp-i","T\xedtulo I","Do empres\xe1rio","Arts. 966\xba a 980",966,980)
A.esy=new B.cu("emp-ii","T\xedtulo II","Da sociedade","Arts. 981\xba a 1141",981,1141)
A.erT=new B.cu("emp-iii","T\xedtulo III","Do estabelecimento","Arts. 1142\xba a 1149",1142,1149)
A.erZ=new B.cu("emp-iv","T\xedtulo IV","Dos institutos complementares","Arts. 1150\xba a 1195",1150,1195)
A.cEO=x([A.eqQ,A.esy,A.erT,A.erZ],y.E)
A.aDo=new B.oa("empresarial","Direito Empresarial","C\xf3digo Civil e Lei das S.A.",Af.hU,A.cEO)
A.erL=new B.cu("prev-i","T\xedtulo I","Da finalidade e dos princ\xedpios b\xe1sicos da previd\xeancia social","Arts. 1\xba a 5",1,5)
A.ern=new B.cu("prev-ii","T\xedtulo II","Do plano de benef\xedcios da previd\xeancia social","Arts. 6\xba a 103",6,103)
A.es3=new B.cu("prev-iii","T\xedtulo III","Da organiza\xe7\xe3o da previd\xeancia social","Arts. 104\xba a 124",104,124)
A.eqN=new B.cu("prev-iv","T\xedtulo IV","Das disposi\xe7\xf5es gerais e transit\xf3rias","Arts. 125\xba a 156",125,156)
A.cRg=x([A.erL,A.ern,A.es3,A.eqN],y.E)
A.aDn=new B.oa("previdenciario","Direito Previdenci\xe1rio","Lei 8.213",A7.bE,A.cRg)
A.esk=new B.cu("amb-todos","T\xedtulo \xfanico","Lei 6.938, Pol\xedtica Nacional do Meio Ambiente","Arts. 1\xba a 21",1,21)
A.cnl=x([A.esk],y.E)
A.aDe=new B.oa("ambiental","Direito Ambiental","Lei 6.938 e Lei 9.605",A2.j3,A.cnl)
A.er7=new B.cu("eca-i","Livro I, T\xedtulo I","Disposi\xe7\xf5es preliminares","Arts. 1\xba a 6",1,6)
A.esh=new B.cu("eca-ii","Livro I, T\xedtulo II","Dos direitos fundamentais","Arts. 7\xba a 69",7,69)
A.eqV=new B.cu("eca-iii","Livro I, T\xedtulo III","Da preven\xe7\xe3o","Arts. 70\xba a 85",70,85)
A.er4=new B.cu("eca-iv","Livro II","Parte especial","Arts. 86\xba a 267",86,267)
A.cLK=x([A.er7,A.esh,A.eqV,A.er4],y.E)
A.aDm=new B.oa("crianca-adolescente","Crian\xe7a e Adolescente","Estatuto da Crian\xe7a e do Adolescente",C.db,A.cLK)
A.a6U=x([A.aDp,A.aDi,A.aDh,A.aDk,A.aDl,A.aDf,A.aDd,A.aDj,A.aDg,A.aDo,A.aDn,A.aDe,A.aDm],D.J("q<oa>"))
A.aLU=new D.bt(0,C.ar,C.tW,C.h0,14)
A.c8_=x([A.aLU],D.J("q<bt>"))
A.dkv=new E.ar("Quando uma conduta \xe9 crime?","S\xf3 quando lei anterior j\xe1 definia aquela conduta como crime.")
A.dmd=new E.ar("E a pena, de onde vem?","Tamb\xe9m precisa estar cominada em lei anterior ao fato.")
A.dhY=new E.ar("Lei nova pode punir fato antigo?","N\xe3o. Sem lei anterior, n\xe3o h\xe1 crime nem pena para aquele fato.")
A.dmC=new E.ar("Como eu lembro amanh\xe3?","Primeiro a lei avisa, s\xf3 depois o Estado pode punir.")
A.cfY=x([A.dkv,A.dmd,A.dhY,A.dmC],y.j)
A.dq_=new B.cC("penal",1,"Legalidade","2 min 10 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-1.mp3",A.cfY,"Resumo em uma frase: sem lei anterior definindo o crime e a pena, ningu\xe9m pode ser punido.")
A.djr=new E.ar("Lei nova deixou de ser crime, e agora?","Ningu\xe9m pode ser punido e apagam-se os efeitos penais da condena\xe7\xe3o.")
A.djb=new E.ar("Lei nova diminuiu a pena?","Vale para fatos anteriores, mesmo com senten\xe7a transitada em julgado.")
A.dmn=new E.ar("Lei nova aumentou a pena?","N\xe3o volta para prejudicar. S\xf3 vale para fatos depois dela.")
A.djk=new E.ar("Como eu lembro amanh\xe3?","Lei que ajuda volta no tempo. Lei que prejudica, n\xe3o.")
A.co7=x([A.djr,A.djb,A.dmn,A.djk],y.j)
A.dqW=new B.cC("penal",2,"Lei penal no tempo","2 min 13 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-2.mp3",A.co7,"Resumo em uma frase: lei posterior mais leve beneficia a pessoa, lei mais grave n\xe3o retroage.")
A.dha=new E.ar("O que \xe9 lei tempor\xe1ria?","Lei com prazo certo para acabar, feita para um per\xedodo determinado.")
A.dk2=new E.ar("E lei excepcional?","Lei para situa\xe7\xe3o fora do normal, dura enquanto durar a emerg\xeancia.")
A.dl3=new E.ar("Acabou a lei, escapa quem agiu nela?","N\xe3o. Aplica-se ao fato praticado durante a sua vig\xeancia.")
A.dn_=new E.ar("Como eu lembro amanh\xe3?","Nasceu para acabar, mas quem agiu enquanto valia continua respondendo.")
A.cAm=x([A.dha,A.dk2,A.dl3,A.dn_],y.j)
A.dre=new B.cC("penal",3,"Lei excepcional ou tempor\xe1ria","2 min 11 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-3.mp3",A.cAm,"Resumo em uma frase: o fim da lei tempor\xe1ria ou excepcional n\xe3o apaga o fato cometido durante a vig\xeancia.")
A.dky=new E.ar("Qual momento conta como tempo do crime?","O momento da a\xe7\xe3o ou da omiss\xe3o.")
A.djE=new E.ar("O resultado posterior muda a data do crime?","N\xe3o, ainda que o resultado ocorra em outro momento.")
A.dkO=new E.ar("Por que a regra importa?","Ela ajuda a definir a lei aplic\xe1vel e circunst\xe2ncias ligadas \xe0 data da conduta.")
A.di5=new E.ar("No envenenamento com morte dias depois, qual data vale?","A data em que a pessoa envenenou, pois foi o momento da a\xe7\xe3o.")
A.cRJ=x([A.dky,A.djE,A.dkO,A.di5],y.j)
A.dpT=new B.cC("penal",4,"Tempo do crime","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-4.mp3",A.cRJ,"O crime \xe9 considerado praticado no momento da a\xe7\xe3o ou da omiss\xe3o, mesmo que o resultado aconte\xe7a depois.")
A.dlp=new E.ar("Qual \xe9 a regra principal do artigo 5\xba?","Crime cometido no territ\xf3rio brasileiro segue a lei brasileira. Isso \xe9 a territorialidade.")
A.dk3=new E.ar("E navio ou avi\xe3o brasileiro l\xe1 fora?","Continua sendo peda\xe7o do Brasil. Se for do governo, sempre. Se for particular, s\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente.")
A.dno=new E.ar("E navio ou avi\xe3o estrangeiro particular aqui dentro?","Responde pela lei brasileira quando est\xe1 em pouso no Brasil, em porto brasileiro ou no mar territorial.")
A.dn0=new E.ar("Como eu lembro disso amanh\xe3?","Brasileiro l\xe1 fora carrega um peda\xe7o do Brasil. Estrangeiro aqui dentro responde pela lei daqui.")
A.ccL=x([A.dlp,A.dk3,A.dno,A.dn0],y.j)
A.dq4=new B.cC("penal",5,"Territorialidade","2 min 16 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-5.mp3",A.ccL,"Resumo em uma frase: dentro da casa, regra da casa. C\xf4modo brasileiro passeando continua sendo casa. Visita estrangeira dentro da casa segue a regra da casa.")
A.dhy=new E.ar("Onde o crime \xe9 considerado praticado?","Onde ocorreu a a\xe7\xe3o ou omiss\xe3o, no todo ou em parte, e onde se produziu ou deveria produzir-se o resultado.")
A.dnb=new E.ar("Pode haver mais de um lugar do crime?","Sim, o lugar da conduta e o lugar do resultado podem contar.")
A.dks=new E.ar("E se o resultado n\xe3o acontecer?","Conta o lugar onde ele deveria produzir-se.")
A.djU=new E.ar("No envio de explosivo entre cidades, quais lugares contam?","A cidade do envio e a cidade do resultado.")
A.cJv=x([A.dhy,A.dnb,A.dks,A.djU],y.j)
A.dq9=new B.cC("penal",6,"Lugar do crime","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-6.mp3",A.cJv,"O lugar do crime \xe9 onde ocorreu a conduta, no todo ou em parte, e onde se produziu ou deveria produzir-se o resultado.")
A.dje=new E.ar("O que \xe9 extraterritorialidade?","\xc9 a aplica\xe7\xe3o da lei brasileira a crime cometido fora do territ\xf3rio nacional, nos casos previstos.")
A.di9=new E.ar("Cite um caso em que a lei brasileira sempre se aplica.","Crime contra a vida ou a liberdade do Presidente da Rep\xfablica, ou contra o patrim\xf4nio p\xfablico brasileiro.")
A.dmA=new E.ar("Quais condi\xe7\xf5es existem nos outros casos?","Entre elas, entrar no Brasil, o fato ser crime no pa\xeds de origem e n\xe3o ter havido absolvi\xe7\xe3o ou pena cumprida no exterior.")
A.djc=new E.ar("Crime de brasileiro no exterior pode ser julgado aqui?","Sim, se as condi\xe7\xf5es do artigo s\xe9timo forem atendidas.")
A.cdQ=x([A.dje,A.di9,A.dmA,A.djc],y.j)
A.dq8=new B.cC("penal",7,"Extraterritorialidade","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-7.mp3",A.cdQ,"A lei brasileira alcan\xe7a certos crimes cometidos no exterior, sempre em casos graves contra o Brasil e, em outros, mediante condi\xe7\xf5es.")
A.dm0=new E.ar("A pena cumprida no estrangeiro conta no Brasil?","Sim, ela atenua ou \xe9 computada na pena brasileira.")
A.diR=new E.ar("Quando ela \xe9 computada?","Quando a pena estrangeira e a brasileira s\xe3o id\xeanticas.")
A.dn9=new E.ar("Quando ela apenas atenua?","Quando as penas s\xe3o diversas, de naturezas diferentes.")
A.dkm=new E.ar("Se cumpriu dois anos fora e foi condenado a tr\xeas aqui, o que ocorre?","Os dois anos s\xe3o computados, restando em regra um ano.")
A.co6=x([A.dm0,A.diR,A.dn9,A.dkm],y.j)
A.dro=new B.cC("penal",8,"Pena cumprida no estrangeiro","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-8.mp3",A.co6,"A pena cumprida no estrangeiro pelo mesmo fato \xe9 computada na pena brasileira id\xeantica ou a atenua quando diversa.")
A.dmI=new E.ar("Senten\xe7a estrangeira vale automaticamente no Brasil?","N\xe3o, ela precisa ser homologada para produzir os efeitos previstos.")
A.dj3=new E.ar("Para que serve a homologa\xe7\xe3o?","Para obrigar \xe0 repara\xe7\xe3o do dano, restitui\xe7\xf5es, outros efeitos civis e sujeitar a medida de seguran\xe7a.")
A.dhX=new E.ar("O que significa homologar?","Reconhecer oficialmente a decis\xe3o estrangeira para valer no Brasil.")
A.djZ=new E.ar("Qual condi\xe7\xe3o pode ser exigida?","Tratado ou requisi\xe7\xe3o do Ministro da Justi\xe7a, quando a lei brasileira produz os mesmos efeitos.")
A.c0L=x([A.dmI,A.dj3,A.dhX,A.djZ],y.j)
A.dqb=new B.cC("penal",9,"Efic\xe1cia de senten\xe7a estrangeira","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-9.mp3",A.c0L,"A senten\xe7a estrangeira homologada no Brasil pode obrigar \xe0 repara\xe7\xe3o, restitui\xe7\xf5es e efeitos civis, e sujeitar o condenado a medida de seguran\xe7a.")
A.dmH=new E.ar("Como se conta o prazo penal?","O dia do come\xe7o \xe9 inclu\xeddo no c\xf4mputo.")
A.dmk=new E.ar("Como contam dias, meses e anos?","Pelo calend\xe1rio comum.")
A.dl0=new E.ar("Prazo de cinco dias come\xe7ando no dia dez termina quando?","No dia quatorze, pois o dia dez j\xe1 conta como primeiro.")
A.dkR=new E.ar("Essa regra \xe9 igual \xe0 de outras \xe1reas?","N\xe3o, no Direito Penal o dia do come\xe7o conta.")
A.cvH=x([A.dmH,A.dmk,A.dl0,A.dkR],y.j)
A.dqk=new B.cC("penal",10,"Contagem de prazo","2 min 20 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-10.mp3",A.cvH,"No prazo penal, o dia do come\xe7o \xe9 inclu\xeddo e dias, meses e anos seguem o calend\xe1rio comum.")
A.dlL=new E.ar("Quem \xe9 capaz de direitos e deveres na ordem civil?","Toda pessoa.")
A.dhv=new E.ar("Uma crian\xe7a pode ter direitos?","Sim, pode ser titular de direitos, embora seja representada nos atos.")
A.diG=new E.ar("Ter direitos \xe9 o mesmo que exercer atos sozinho?","N\xe3o, s\xe3o ideias diferentes tratadas nos artigos seguintes.")
A.dna=new E.ar("Um beb\xea pode receber heran\xe7a?","Sim, pois toda pessoa \xe9 capaz de direitos.")
A.c7Q=x([A.dlL,A.dhv,A.diG,A.dna],y.j)
A.dqF=new B.cC("civil",1,"Capacidade de direitos e deveres","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-1.mp3",A.c7Q,"Toda pessoa \xe9 capaz de direitos e deveres na ordem civil.")
A.diP=new E.ar("Quando come\xe7a a personalidade civil?","Do nascimento com vida.")
A.dm6=new E.ar("Quem \xe9 o nascituro?","A crian\xe7a concebida e ainda n\xe3o nascida.")
A.dhl=new E.ar("Os direitos do nascituro s\xe3o protegidos desde quando?","Desde a concep\xe7\xe3o, a lei os p\xf5e a salvo.")
A.djD=new E.ar("Heran\xe7a pode ficar reservada para beb\xea n\xe3o nascido?","Sim, aguardando o nascimento com vida.")
A.c3S=x([A.diP,A.dm6,A.dhl,A.djD],y.j)
A.dqa=new B.cC("civil",2,"Come\xe7o da personalidade civil","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-2.mp3",A.c3S,"A personalidade civil come\xe7a do nascimento com vida, e os direitos do nascituro s\xe3o protegidos desde a concep\xe7\xe3o.")
A.diH=new E.ar("Quem \xe9 absolutamente incapaz hoje?","Os menores de dezesseis anos.")
A.dkA=new E.ar("Isso significa que a crian\xe7a n\xe3o tem direitos?","N\xe3o, ela tem direitos, mas \xe9 representada nos atos.")
A.dh5=new E.ar("Quem age pelo menor de dezesseis anos?","O representante legal, em regra os pais ou o tutor.")
A.dhz=new E.ar("Contrato assinado sozinho por crian\xe7a de dez anos \xe9 v\xe1lido?","Em regra n\xe3o, pode ser nulo por falta de capacidade.")
A.cpc=x([A.diH,A.dkA,A.dh5,A.dhz],y.j)
A.dqz=new B.cC("civil",3,"Absolutamente incapazes","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-3.mp3",A.cpc,"Os menores de dezesseis anos s\xe3o absolutamente incapazes de exercer pessoalmente os atos da vida civil e s\xe3o representados.")
A.dkS=new E.ar("Quem s\xe3o os relativamente incapazes?","Maiores de dezesseis e menores de dezoito anos, \xe9brios habituais e viciados em t\xf3xico, quem n\xe3o pode exprimir vontade e os pr\xf3digos.")
A.djQ=new E.ar("Qual a diferen\xe7a para o absolutamente incapaz?","O relativamente incapaz \xe9 assistido e participa do ato; o absolutamente \xe9 representado.")
A.dhf=new E.ar("Quem \xe9 o pr\xf3digo?","Quem gasta os bens de forma descontrolada, pondo em risco o patrim\xf4nio.")
A.dil=new E.ar("Adolescente de dezessete anos precisa de assist\xeancia?","Sim, para certos atos da vida civil.")
A.cRA=x([A.dkS,A.djQ,A.dhf,A.dil],y.j)
A.dqc=new B.cC("civil",4,"Relativamente incapazes","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-4.mp3",A.cRA,"Relativamente incapazes participam dos atos da vida civil com assist\xeancia, como adolescentes de dezesseis a dezoito anos e pr\xf3digos.")
A.dkM=new E.ar("Quando cessa a menoridade?","Aos dezoito anos completos.")
A.did=new E.ar("O que \xe9 emancipa\xe7\xe3o?","\xc9 a cessa\xe7\xe3o antecipada da incapacidade do menor, nos casos da lei.")
A.dis=new E.ar("Cite um caso de emancipa\xe7\xe3o.","Casamento, concess\xe3o dos pais, emprego p\xfablico efetivo, formatura superior ou economia pr\xf3pria.")
A.dm3=new E.ar("Emancipa\xe7\xe3o vale para tudo?","Ela trata da capacidade civil; outras leis podem manter idades m\xednimas pr\xf3prias.")
A.cAa=x([A.dkM,A.did,A.dis,A.dm3],y.j)
A.dqd=new B.cC("civil",5,"Fim da menoridade e emancipa\xe7\xe3o","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-5.mp3",A.cAa,"A menoridade cessa aos dezoito anos, e antes disso a incapacidade pode cessar pela emancipa\xe7\xe3o nos casos previstos em lei.")
A.dl1=new E.ar("Quando termina a exist\xeancia da pessoa natural?","Com a morte.")
A.dhw=new E.ar("Quem \xe9 o ausente?","Quem desaparece do domic\xedlio sem not\xedcias nem representante.")
A.dnn=new E.ar("Quando se presume a morte do ausente?","Nos casos em que a lei autoriza a abertura de sucess\xe3o definitiva.")
A.djI=new E.ar("O que acontece com os bens ap\xf3s a morte?","Abre se a sucess\xe3o para transmiss\xe3o aos herdeiros, conforme a lei.")
A.cMi=x([A.dl1,A.dhw,A.dnn,A.djI],y.j)
A.dpS=new B.cC("civil",6,"Fim da exist\xeancia da pessoa natural","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-6.mp3",A.cMi,"A exist\xeancia da pessoa natural termina com a morte, presumida quanto ao ausente nos casos de sucess\xe3o definitiva.")
A.dmg=new E.ar("Quando cabe morte presumida sem aus\xeancia?","Quando \xe9 extremamente prov\xe1vel a morte de quem estava em perigo de vida, ou desaparecido em guerra n\xe3o encontrado at\xe9 dois anos ap\xf3s seu t\xe9rmino.")
A.dlZ=new E.ar("\xc9 preciso fazer buscas antes?","Sim, a declara\xe7\xe3o s\xf3 pode ser requerida depois de esgotadas buscas e investiga\xe7\xf5es.")
A.dhd=new E.ar("O que a senten\xe7a deve fixar?","A data prov\xe1vel do falecimento.")
A.dkw=new E.ar("Qual a diferen\xe7a para o ausente do artigo sexto?","Aqui a declara\xe7\xe3o \xe9 direta, sem decreta\xe7\xe3o de aus\xeancia, pelas circunst\xe2ncias do caso.")
A.ctU=x([A.dmg,A.dlZ,A.dhd,A.dkw],y.j)
A.drn=new B.cC("civil",7,"Morte presumida","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-7.mp3",A.ctU,"A morte presumida sem aus\xeancia cabe em perigo de vida com morte extremamente prov\xe1vel ou desaparecimento em guerra, ap\xf3s buscas esgotadas.")
A.diz=new E.ar("O que presume o artigo oitavo?","Que morreram simultaneamente, se n\xe3o for poss\xedvel saber quem morreu primeiro.")
A.dnh=new E.ar("Como isso se chama?","Comori\xeancia, ou morte simult\xe2nea presumida.")
A.dlS=new E.ar("Um herda do outro na morte simult\xe2nea?","N\xe3o, os bens de cada um v\xe3o aos respectivos herdeiros.")
A.dn8=new E.ar("E se houver prova da ordem das mortes?","Usa se a prova, e quem sobreviveu pode herdar de quem morreu antes.")
A.cgz=x([A.diz,A.dnh,A.dlS,A.dn8],y.j)
A.dq2=new B.cC("civil",8,"Morte simult\xe2nea","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-8.mp3",A.cgz,"Se pessoas morrem na mesma ocasi\xe3o sem prova da ordem, presumem-se simultaneamente mortas e uma n\xe3o herda da outra.")
A.djg=new E.ar("Quais atos ser\xe3o registrados em registro p\xfablico?","Nascimentos, casamentos, \xf3bitos, emancipa\xe7\xe3o, interdi\xe7\xe3o e senten\xe7a declarat\xf3ria de aus\xeancia e morte presumida.")
A.dl9=new E.ar("Para que serve o registro p\xfablico?","Para dar publicidade e prova segura dos fatos da vida civil.")
A.dk1=new E.ar("Emancipa\xe7\xe3o precisa de registro?","Sim, por outorga dos pais ou por senten\xe7a do juiz.")
A.dip=new E.ar("Por que registrar a interdi\xe7\xe3o?","Para proteger a pessoa e informar terceiros de que ela precisa de curador para certos atos.")
A.cqv=x([A.djg,A.dl9,A.dk1,A.dip],y.j)
A.dr2=new B.cC("civil",9,"Atos sujeitos a registro","2 min 17 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-9.mp3",A.cqv,"Nascimentos, casamentos, \xf3bitos, emancipa\xe7\xe3o, interdi\xe7\xe3o e senten\xe7a de aus\xeancia ou morte presumida s\xe3o registrados em registro p\xfablico.")
A.dkq=new E.ar("O que \xe9 averba\xe7\xe3o?","\xc9 a anota\xe7\xe3o oficial de uma mudan\xe7a em registro j\xe1 existente.")
A.dk0=new E.ar("Quais senten\xe7as s\xe3o averbadas?","As que decretam nulidade ou anula\xe7\xe3o de casamento, div\xf3rcio, separa\xe7\xe3o judicial e restabelecimento da sociedade conjugal.")
A.dkz=new E.ar("Reconhecimento de filia\xe7\xe3o \xe9 averbado?","Sim, atos judiciais ou extrajudiciais que declaram ou reconhecem a filia\xe7\xe3o.")
A.diW=new E.ar("Ado\xe7\xe3o \xe9 averbada?","Sim, os atos judiciais ou extrajudiciais de ado\xe7\xe3o.")
A.csm=x([A.dkq,A.dk0,A.dkz,A.diW],y.j)
A.drm=new B.cC("civil",10,"Atos sujeitos a averba\xe7\xe3o","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-10.mp3",A.csm,"S\xe3o averbados div\xf3rcio e outras mudan\xe7as do casamento, reconhecimento de filia\xe7\xe3o e ado\xe7\xe3o, atualizando o registro p\xfablico.")
A.dmr=new E.ar("Quais s\xe3o os cinco fundamentos da Rep\xfablica?","Soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa, e pluralismo pol\xedtico.")
A.dmZ=new E.ar("O que significa soberania?","Que o Brasil manda em si mesmo, sem outro pa\xeds dando ordens aqui dentro.")
A.dko=new E.ar("De quem emana todo o poder?","Do povo, que o exerce por representantes eleitos ou diretamente, nos termos da Constitui\xe7\xe3o.")
A.dkV=new E.ar("O que \xe9 pluralismo pol\xedtico?","A conviv\xeancia de ideias, partidos e opini\xf5es diferentes, sem uma \xfanica vis\xe3o obrigat\xf3ria.")
A.cBx=x([A.dmr,A.dmZ,A.dko,A.dkV],y.j)
A.dr6=new B.cC("constitucional",1,"Fundamentos da Rep\xfablica e poder do povo","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-1.mp3",A.cBx,"O Brasil \xe9 Estado Democr\xe1tico de Direito com cinco fundamentos, e todo o poder emana do povo.")
A.di8=new E.ar("Quais s\xe3o os tr\xeas Poderes da Uni\xe3o?","Legislativo, Executivo e Judici\xe1rio.")
A.dmG=new E.ar("Qual \xe9 a fun\xe7\xe3o principal de cada Poder?","O Legislativo faz as leis, o Executivo administra e executa, e o Judici\xe1rio julga os conflitos.")
A.dhp=new E.ar("O que significa Poderes independentes e harm\xf4nicos?","Nenhum \xe9 empregado do outro, mas todos devem conviver em equil\xedbrio.")
A.dmR=new E.ar("O que s\xe3o freios e contrapesos?","Mecanismos de controle m\xfatuo, como o veto presidencial e o controle de constitucionalidade pelo Judici\xe1rio.")
A.c9a=x([A.di8,A.dmG,A.dhp,A.dmR],y.j)
A.dr8=new B.cC("constitucional",2,"Separa\xe7\xe3o dos Poderes","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-2.mp3",A.c9a,"Legislativo, Executivo e Judici\xe1rio s\xe3o independentes e harm\xf4nicos entre si.")
A.dik=new E.ar("Quais s\xe3o os quatro objetivos fundamentais?","Construir sociedade livre, justa e solid\xe1ria; garantir o desenvolvimento nacional; erradicar a pobreza e reduzir desigualdades; promover o bem de todos sem discrimina\xe7\xe3o.")
A.dkd=new E.ar("Erradicar e reduzir s\xe3o a mesma coisa no artigo?","N\xe3o. A pobreza e a marginaliza\xe7\xe3o devem ser erradicadas, e as desigualdades sociais e regionais devem ser reduzidas.")
A.dka=new E.ar("O que significa sociedade solid\xe1ria?","Aquela em que ningu\xe9m \xe9 abandonado \xe0 pr\xf3pria sorte.")
A.djR=new E.ar("A lista de preconceitos do artigo \xe9 fechada?","N\xe3o. Ele cita exemplos e pro\xedbe quaisquer outras formas de discrimina\xe7\xe3o.")
A.cm_=x([A.dik,A.dkd,A.dka,A.djR],y.j)
A.drh=new B.cC("constitucional",3,"Objetivos fundamentais da Rep\xfablica","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-3.mp3",A.cm_,"Quatro objetivos: sociedade livre, justa e solid\xe1ria, desenvolvimento, fim da pobreza e bem de todos sem discrimina\xe7\xe3o.")
A.dkU=new E.ar("Quantos princ\xedpios regem as rela\xe7\xf5es internacionais do Brasil?","Dez princ\xedpios, listados nos incisos do artigo quarto.")
A.dmE=new E.ar("O que \xe9 n\xe3o interven\xe7\xe3o?","A regra de n\xe3o se meter nos assuntos internos de outro Estado.")
A.dmM=new E.ar("O que \xe9 autodetermina\xe7\xe3o dos povos?","O direito de cada povo escolher seu pr\xf3prio destino pol\xedtico.")
A.dlF=new E.ar("O que diz o par\xe1grafo \xfanico?","Que o Brasil buscar\xe1 a integra\xe7\xe3o econ\xf4mica, pol\xedtica, social e cultural dos povos da Am\xe9rica Latina.")
A.czj=x([A.dkU,A.dmE,A.dmM,A.dlF],y.j)
A.drb=new B.cC("constitucional",4,"Princ\xedpios das rela\xe7\xf5es internacionais","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-4.mp3",A.czj,"Nas rela\xe7\xf5es internacionais valem paz, direitos humanos, n\xe3o interven\xe7\xe3o, igualdade entre Estados e asilo pol\xedtico.")
A.dlK=new E.ar("Quais s\xe3o os cinco direitos do caput do artigo quinto?","Vida, liberdade, igualdade, seguran\xe7a e propriedade.")
A.djl=new E.ar("Para quem o artigo quinto garante esses direitos?","Para brasileiros e estrangeiros residentes no pa\xeds.")
A.dne=new E.ar("O que significa igualdade perante a lei?","Que a regra vale para todos, sem distin\xe7\xe3o de qualquer natureza.")
A.dmc=new E.ar("Quando algu\xe9m pode entrar na casa de outra pessoa sem consentimento?","Nas hip\xf3teses da Constitui\xe7\xe3o, como flagrante delito, desastre, socorro ou ordem judicial durante o dia.")
A.c98=x([A.dlK,A.djl,A.dne,A.dmc],y.j)
A.dqX=new B.cC("constitucional",5,"Direitos e garantias fundamentais","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-5.mp3",A.c98,"Todos s\xe3o iguais perante a lei, com garantia de vida, liberdade, igualdade, seguran\xe7a e propriedade.")
A.dh7=new E.ar("Quais s\xe3o os direitos sociais do artigo sexto?","Educa\xe7\xe3o, sa\xfade, alimenta\xe7\xe3o, trabalho, moradia, transporte, lazer, seguran\xe7a, previd\xeancia social, prote\xe7\xe3o \xe0 maternidade e \xe0 inf\xe2ncia e assist\xeancia aos desamparados.")
A.dmL=new E.ar("Por que o transporte entrou na lista?","Porque sem se deslocar a pessoa n\xe3o chega ao emprego, \xe0 escola nem ao hospital.")
A.dmF=new E.ar("O que \xe9 assist\xeancia aos desamparados?","A rede de prote\xe7\xe3o para quem n\xe3o consegue se manter sozinho e n\xe3o tem quem o sustente.")
A.dkj=new E.ar("Os direitos sociais dependem de qu\xea para sair do papel?","De pol\xedticas p\xfablicas, or\xe7amento e normas que detalham cada direito.")
A.cJm=x([A.dh7,A.dmL,A.dmF,A.dkj],y.j)
A.dqY=new B.cC("constitucional",6,"Direitos sociais","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-6.mp3",A.cJm,"Educa\xe7\xe3o, sa\xfade, alimenta\xe7\xe3o, trabalho, moradia, transporte, lazer e prote\xe7\xe3o social s\xe3o direitos sociais.")
A.dlX=new E.ar("Qual \xe9 a jornada normal m\xe1xima prevista?","Oito horas di\xe1rias e quarenta e quatro horas semanais.")
A.djn=new E.ar("Quanto a mais valem as f\xe9rias?","Pelo menos um ter\xe7o a mais do que o sal\xe1rio normal.")
A.dk9=new E.ar("Quanto vale a hora extra, no m\xednimo?","Pelo menos cinquenta por cento a mais que a remunera\xe7\xe3o normal.")
A.dn3=new E.ar("\xc9 permitido pagar menos por motivo de sexo ou cor?","N\xe3o. A Constitui\xe7\xe3o pro\xedbe diferen\xe7a de sal\xe1rios por sexo, idade, cor ou estado civil.")
A.cEi=x([A.dlX,A.djn,A.dk9,A.dn3],y.j)
A.dq1=new B.cC("constitucional",7,"Direitos dos trabalhadores urbanos e rurais","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-7.mp3",A.cEi,"Sal\xe1rio m\xednimo, jornada de oito horas, f\xe9rias com um ter\xe7o a mais, d\xe9cimo terceiro e FGTS protegem o trabalhador.")
A.dhM=new E.ar("O Estado pode autorizar ou proibir a funda\xe7\xe3o de um sindicato?","N\xe3o pode exigir autoriza\xe7\xe3o nem interferir, ressalvado o registro no \xf3rg\xe3o competente.")
A.dlu=new E.ar("O que \xe9 unicidade sindical?","S\xf3 pode existir um sindicato por categoria na mesma base territorial, que n\xe3o pode ser menor que um munic\xedpio.")
A.dhj=new E.ar("Algu\xe9m pode ser obrigado a se filiar a sindicato?","N\xe3o. Ningu\xe9m \xe9 obrigado a se filiar ou a se manter filiado.")
A.djf=new E.ar("O dirigente sindical tem alguma prote\xe7\xe3o?","Sim. N\xe3o pode ser dispensado do registro da candidatura at\xe9 um ano ap\xf3s o mandato, salvo falta grave.")
A.cBO=x([A.dhM,A.dlu,A.dhj,A.djf],y.j)
A.dpY=new B.cC("constitucional",8,"Liberdade de associa\xe7\xe3o profissional e sindical","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-8.mp3",A.cBO,"Associa\xe7\xe3o sindical \xe9 livre, sem interfer\xeancia do Estado, com unicidade por categoria e filia\xe7\xe3o volunt\xe1ria.")
A.dkh=new E.ar("Quem decide sobre a oportunidade e os interesses da greve?","Os pr\xf3prios trabalhadores.")
A.dj_=new E.ar("A greve \xe9 um direito absoluto?","N\xe3o. A lei define servi\xe7os essenciais e o atendimento das necessidades inadi\xe1veis da comunidade.")
A.dhc=new E.ar("O que acontece em caso de abuso na greve?","Os respons\xe1veis ficam sujeitos \xe0s penas da lei.")
A.diw=new E.ar("Por que a greve existe como direito?","Para equilibrar a rela\xe7\xe3o entre empregado e empregador na negocia\xe7\xe3o coletiva.")
A.cnG=x([A.dkh,A.dj_,A.dhc,A.diw],y.j)
A.dr4=new B.cC("constitucional",9,"Direito de greve","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-9.mp3",A.cnG,"Greve \xe9 direito dos trabalhadores, com atendimento m\xednimo nos servi\xe7os essenciais e puni\xe7\xe3o para abusos.")
A.dhs=new E.ar("O que o artigo d\xe9cimo assegura?","A participa\xe7\xe3o de trabalhadores e empregadores nos colegiados de \xf3rg\xe3os p\xfablicos que tratam de seus interesses profissionais ou previdenci\xe1rios.")
A.diZ=new E.ar("O que \xe9 um colegiado?","Um grupo de pessoas que discute e decide junto, como um conselho.")
A.dms=new E.ar("Quais interesses est\xe3o em jogo?","Interesses profissionais, ligados ao trabalho, e previdenci\xe1rios, ligados \xe0 previd\xeancia social.")
A.diS=new E.ar("Por que essa participa\xe7\xe3o importa?","Melhora a decis\xe3o e d\xe1 legitimidade, ouvindo quem vive o problema no dia a dia.")
A.c2R=x([A.dhs,A.diZ,A.dms,A.diS],y.j)
A.dqx=new B.cC("constitucional",10,"Participa\xe7\xe3o nos colegiados de \xf3rg\xe3os p\xfablicos","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-10.mp3",A.c2R,"Trabalhadores e empregadores participam dos colegiados p\xfablicos sobre temas profissionais e previdenci\xe1rios.")
A.djX=new E.ar("Para quem vale a Lei 8.112?","Para os servidores p\xfablicos civis da Uni\xe3o, das autarquias e das funda\xe7\xf5es p\xfablicas federais.")
A.dj1=new E.ar("Como se chama esse regime?","Regime estatut\xe1rio, porque as regras est\xe3o no estatuto, que \xe9 a pr\xf3pria lei.")
A.dhQ=new E.ar("Servidor estadual segue essa lei?","N\xe3o. Segue o estatuto do seu estado. O municipal segue o do munic\xedpio.")
A.diK=new E.ar("Empregado de empresa estatal segue esse estatuto?","Em regra n\xe3o. Segue a Consolida\xe7\xe3o das Leis do Trabalho.")
A.csg=x([A.djX,A.dj1,A.dhQ,A.diK],y.j)
A.dqg=new B.cC("administrativo",1,"Regime jur\xeddico dos servidores federais","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-1.mp3",A.csg,"A Lei 8.112 rege os servidores civis da Uni\xe3o, autarquias e funda\xe7\xf5es p\xfablicas federais.")
A.dl2=new E.ar("Qual \xe9 a defini\xe7\xe3o de servidor na Lei 8.112?","A pessoa legalmente investida em cargo p\xfablico.")
A.dm7=new E.ar("Terceirizado que trabalha em \xf3rg\xe3o p\xfablico \xe9 servidor?","N\xe3o, porque n\xe3o foi investido em cargo p\xfablico.")
A.dkt=new E.ar("Quando ocorre a investidura?","Com a posse, conforme o artigo s\xe9timo da lei.")
A.dmw=new E.ar("Estagi\xe1rio \xe9 servidor?","N\xe3o. Est\xe1gio segue regras pr\xf3prias e n\xe3o \xe9 investidura em cargo p\xfablico.")
A.cNt=x([A.dl2,A.dm7,A.dkt,A.dmw],y.j)
A.dqL=new B.cC("administrativo",2,"Quem \xe9 servidor p\xfablico","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-2.mp3",A.cNt,"Servidor \xe9 a pessoa legalmente investida em cargo p\xfablico.")
A.djm=new E.ar("O que \xe9 cargo p\xfablico?","O conjunto de atribui\xe7\xf5es e responsabilidades previstas na estrutura organizacional, cometidas a um servidor.")
A.dn1=new E.ar("Como um cargo p\xfablico \xe9 criado?","Por lei, com denomina\xe7\xe3o pr\xf3pria e vencimento pago pelos cofres p\xfablicos.")
A.djs=new E.ar("Quem pode ocupar um cargo p\xfablico?","Todos os brasileiros que preencham os requisitos estabelecidos em lei.")
A.dke=new E.ar("Cargo vago deixa de existir?","N\xe3o. Ele continua na estrutura at\xe9 ser provido ou extinto por lei.")
A.cgx=x([A.djm,A.dn1,A.djs,A.dke],y.j)
A.dqQ=new B.cC("administrativo",3,"O que \xe9 cargo p\xfablico","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-3.mp3",A.cgx,"Cargo p\xfablico \xe9 criado por lei, tem nome pr\xf3prio e vencimento pago pelos cofres p\xfablicos.")
A.dhW=new E.ar("Qual \xe9 a regra do artigo quarto?","\xc9 proibida a presta\xe7\xe3o de servi\xe7os gratuitos, salvo os casos previstos em lei.")
A.dit=new E.ar("Por que essa proibi\xe7\xe3o existe?","Para proteger o trabalhador, o interesse p\xfablico e evitar burla ao concurso p\xfablico.")
A.dji=new E.ar("Existe servi\xe7o volunt\xe1rio permitido?","Sim, nos casos previstos em lei, com regras pr\xf3prias e sem v\xednculo empregat\xedcio.")
A.dmh=new E.ar("Trabalhar de gra\xe7a num \xf3rg\xe3o para ganhar experi\xeancia \xe9 permitido?","N\xe3o, fora das hip\xf3teses previstas em lei.")
A.c15=x([A.dhW,A.dit,A.dji,A.dmh],y.j)
A.dqn=new B.cC("administrativo",4,"Proibi\xe7\xe3o de servi\xe7o gratuito","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-4.mp3",A.c15,"Servi\xe7o gratuito \xe0 administra\xe7\xe3o \xe9 proibido, salvo os casos previstos em lei.")
A.dlY=new E.ar("Quais s\xe3o os seis requisitos b\xe1sicos de investidura?","Nacionalidade brasileira, gozo dos direitos pol\xedticos, quita\xe7\xe3o militar e eleitoral, escolaridade exigida, idade m\xednima de dezoito anos e aptid\xe3o f\xedsica e mental.")
A.di0=new E.ar("Estrangeiro pode ocupar cargo p\xfablico?","Nos casos previstos em lei, como professores e cientistas em universidades e institui\xe7\xf5es de pesquisa federais.")
A.dhG=new E.ar("Como se comprova a aptid\xe3o f\xedsica e mental?","Em inspe\xe7\xe3o m\xe9dica oficial.")
A.diq=new E.ar("Outros requisitos podem ser exigidos?","Sim, quando as atribui\xe7\xf5es do cargo justificarem e a lei estabelecer.")
A.cnJ=x([A.dlY,A.di0,A.dhG,A.diq],y.j)
A.dqP=new B.cC("administrativo",5,"Requisitos para investidura em cargo p\xfablico","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-5.mp3",A.cnJ,"Seis requisitos b\xe1sicos: nacionalidade, direitos pol\xedticos, quita\xe7\xe3o, escolaridade, dezoito anos e aptid\xe3o.")
A.dic=new E.ar("O que \xe9 provimento?","O ato de preencher um cargo p\xfablico vago, colocando uma pessoa nele.")
A.dkK=new E.ar("Quem faz o provimento?","A autoridade competente de cada Poder, mediante ato formal.")
A.dn4=new E.ar("Cada Poder prov\xea os pr\xf3prios cargos?","Sim, respeitando a independ\xeancia entre os Poderes.")
A.dld=new E.ar("Onde est\xe3o as formas de provimento?","No artigo oitavo da lei, como nomea\xe7\xe3o, promo\xe7\xe3o e reintegra\xe7\xe3o.")
A.cAD=x([A.dic,A.dkK,A.dn4,A.dld],y.j)
A.dpZ=new B.cC("administrativo",6,"Provimento dos cargos p\xfablicos","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-6.mp3",A.cAD,"Provimento \xe9 ato da autoridade competente de cada Poder para preencher cargo vago.")
A.dkD=new E.ar("Quando ocorre a investidura em cargo p\xfablico?","Com a posse.")
A.dki=new E.ar("A aprova\xe7\xe3o no concurso j\xe1 investe a pessoa no cargo?","N\xe3o. Nem a aprova\xe7\xe3o nem a nomea\xe7\xe3o. A investidura \xe9 com a posse.")
A.dmD=new E.ar("O que acontece se o nomeado n\xe3o tomar posse no prazo?","A nomea\xe7\xe3o pode ser tornada sem efeito.")
A.dla=new E.ar("Qual \xe9 a sequ\xeancia at\xe9 o exerc\xedcio?","Aprova\xe7\xe3o, nomea\xe7\xe3o, posse com investidura e exerc\xedcio.")
A.cna=x([A.dkD,A.dki,A.dmD,A.dla],y.j)
A.dqp=new B.cC("administrativo",7,"Investidura com a posse","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-7.mp3",A.cna,"A investidura em cargo p\xfablico ocorre com a posse.")
A.djJ=new E.ar("Quais s\xe3o as sete formas de provimento?","Nomea\xe7\xe3o, promo\xe7\xe3o, readapta\xe7\xe3o, revers\xe3o, aproveitamento, reintegra\xe7\xe3o e recondu\xe7\xe3o.")
A.die=new E.ar("O que \xe9 reintegra\xe7\xe3o?","O retorno do servidor demitido quando a demiss\xe3o \xe9 anulada, com ressarcimento das vantagens.")
A.djH=new E.ar("O que \xe9 readapta\xe7\xe3o?","A coloca\xe7\xe3o do servidor com limita\xe7\xe3o f\xedsica ou mental em cargo compat\xedvel com sua condi\xe7\xe3o.")
A.dlE=new E.ar("O que \xe9 recondu\xe7\xe3o?","O retorno do servidor est\xe1vel ao cargo anteriormente ocupado, nas hip\xf3teses da lei.")
A.c9n=x([A.djJ,A.die,A.djH,A.dlE],y.j)
A.dq0=new B.cC("administrativo",8,"Formas de provimento","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-8.mp3",A.c9n,"Sete formas de provimento: nomea\xe7\xe3o, promo\xe7\xe3o, readapta\xe7\xe3o, revers\xe3o, aproveitamento, reintegra\xe7\xe3o e recondu\xe7\xe3o.")
A.djo=new E.ar("Quais s\xe3o os dois tipos de nomea\xe7\xe3o do artigo nono?","Em car\xe1ter efetivo e em comiss\xe3o, inclusive na condi\xe7\xe3o de interino.")
A.dhh=new E.ar("Cargo efetivo exige o qu\xea?","Concurso p\xfablico de provas ou de provas e t\xedtulos.")
A.dlt=new E.ar("Cargo em comiss\xe3o \xe9 de que natureza?","De confian\xe7a, com livre nomea\xe7\xe3o e livre exonera\xe7\xe3o, para dire\xe7\xe3o, chefia e assessoramento.")
A.dlg=new E.ar("O que o servidor efetivo adquire ap\xf3s o est\xe1gio probat\xf3rio?","Estabilidade, ap\xf3s avalia\xe7\xe3o de desempenho.")
A.cfc=x([A.djo,A.dhh,A.dlt,A.dlg],y.j)
A.dqO=new B.cC("administrativo",9,"Nomea\xe7\xe3o para cargo efetivo e em comiss\xe3o","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-9.mp3",A.cfc,"Nomea\xe7\xe3o efetiva vem de concurso; nomea\xe7\xe3o em comiss\xe3o \xe9 cargo de confian\xe7a, livre nomea\xe7\xe3o e exonera\xe7\xe3o.")
A.dmB=new E.ar("A nomea\xe7\xe3o para cargo efetivo depende de qu\xea?","De pr\xe9via habilita\xe7\xe3o em concurso p\xfablico de provas ou de provas e t\xedtulos.")
A.dkX=new E.ar("Qual \xe9 a validade do concurso?","At\xe9 dois anos, prorrog\xe1vel uma \xfanica vez por igual per\xedodo.")
A.dhV=new E.ar("Pode abrir novo concurso com aprovados aguardando?","N\xe3o, enquanto houver aprovado em concurso anterior com validade n\xe3o expirada.")
A.dif=new E.ar("Qual \xe9 a reserva de vagas para pessoas com defici\xeancia?","At\xe9 vinte por cento das vagas oferecidas no edital.")
A.c8Z=x([A.dmB,A.dkX,A.dhV,A.dif],y.j)
A.dr_=new B.cC("administrativo",10,"Concurso p\xfablico, validade e reserva de vagas","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-10.mp3",A.c8Z,"Cargo efetivo exige concurso, respeitando classifica\xe7\xe3o, validade de at\xe9 dois anos prorrog\xe1vel uma vez e reserva de vagas.")
A.dnq=new E.ar("Qual \xe9 a regra central do artigo primeiro?","O processo civil segue a Constitui\xe7\xe3o e o C\xf3digo.")
A.dmX=new E.ar("O que significa ordenar e disciplinar o processo?","As etapas e os atos do processo devem respeitar direitos fundamentais.")
A.dkY=new E.ar("Como o juiz deve interpretar uma regra com mais de uma leitura poss\xedvel?","Quando uma regra admite mais de uma leitura, vale a leitura compat\xedvel com a Constitui\xe7\xe3o.")
A.dlN=new E.ar("Qual exemplo mostra essa prote\xe7\xe3o na pr\xe1tica?","Uma cobran\xe7a n\xe3o pode atropelar o direito de defesa de quem \xe9 cobrado.")
A.cRm=x([A.dnq,A.dmX,A.dkY,A.dlN],y.j)
A.dqT=new B.cC("processo-civil",1,"A Constitui\xe7\xe3o manda no processo civil","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-1.mp3",A.cRm,"O artigo primeiro manda organizar, disciplinar e interpretar o processo civil conforme os valores e as normas fundamentais da Constitui\xe7\xe3o, sem abandonar as regras do pr\xf3prio C\xf3digo de Processo Civil.")
A.djj=new E.ar("Quem come\xe7a o processo civil?","Quem tem interesse provoca o Judici\xe1rio.")
A.dj4=new E.ar("Quem faz o processo andar depois do in\xedcio?","Depois do in\xedcio, o juiz faz o processo caminhar.")
A.dlU=new E.ar("Existem exce\xe7\xf5es a essa regra?","A lei pode prever situa\xe7\xf5es diferentes.")
A.dhg=new E.ar("Como isso aparece em uma cobran\xe7a de aluguel?","A pessoa entra com a a\xe7\xe3o e o juiz determina os atos seguintes.")
A.cw0=x([A.djj,A.dj4,A.dlU,A.dhg],y.j)
A.dqf=new B.cC("processo-civil",2,"Quem come\xe7a o processo e quem faz ele andar","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-2.mp3",A.cw0,"O processo civil come\xe7a por iniciativa da parte interessada e depois se desenvolve por impulso oficial, salvo as exce\xe7\xf5es previstas em lei.")
A.dlo=new E.ar("Amea\xe7a ou les\xe3o a direito pode ficar fora do Judici\xe1rio?","Amea\xe7a ou les\xe3o a direito pode ser levada ao juiz.")
A.diA=new E.ar("A arbitragem \xe9 permitida?","\xc9 permitida na forma da lei.")
A.dmy=new E.ar("O Estado deve promover solu\xe7\xe3o consensual?","O Estado deve promov\xea-la sempre que poss\xedvel.")
A.dkf=new E.ar("Quem deve estimular concilia\xe7\xe3o e media\xe7\xe3o?","Ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico.")
A.cEX=x([A.dlo,A.diA,A.dmy,A.dkf],y.j)
A.dr7=new B.cC("processo-civil",3,"Nenhum direito fica sem porta no Judici\xe1rio","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-3.mp3",A.cEX,"Amea\xe7a ou les\xe3o a direito n\xe3o pode ser exclu\xedda da aprecia\xe7\xe3o do Judici\xe1rio, e o artigo tamb\xe9m estimula arbitragem, concilia\xe7\xe3o, media\xe7\xe3o e outros meios consensuais.")
A.dhu=new E.ar("O que \xe9 prazo razo\xe1vel no processo?","O processo n\xe3o pode demorar sem justificativa.")
A.di1=new E.ar("O que significa solu\xe7\xe3o integral do m\xe9rito?","O juiz deve enfrentar o m\xe9rito do conflito.")
A.dmm=new E.ar("O que \xe9 atividade satisfativa?","O resultado precisa produzir efeito pr\xe1tico.")
A.dlq=new E.ar("Qual exemplo mostra resultado de verdade?","Ganhar a cobran\xe7a e conseguir receber o valor.")
A.c75=x([A.dhu,A.di1,A.dmm,A.dlq],y.j)
A.dqM=new B.cC("processo-civil",4,"Decis\xe3o em prazo razo\xe1vel e resultado de verdade","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-4.mp3",A.c75,"As partes t\xeam direito a obter, em prazo razo\xe1vel, a solu\xe7\xe3o integral do m\xe9rito, incluindo a atividade que torna o resultado efetivo na vida real.")
A.dht=new E.ar("Quem deve agir com boa f\xe9 no processo?","Todos que participam do processo.")
A.dmb=new E.ar("O que significa boa f\xe9 aqui?","Lealdade, honestidade e coer\xeancia.")
A.dhN=new E.ar("O que a boa f\xe9 pro\xedbe?","Mentira, manobra desleal e abuso de direito processual.")
A.diF=new E.ar("Qual exemplo fere a boa f\xe9?","N\xe3o esconder documento decisivo nem inventar fato.")
A.cHY=x([A.dht,A.dmb,A.dhN,A.diF],y.j)
A.dqS=new B.cC("processo-civil",5,"Boa f\xe9 para todo mundo no processo","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-5.mp3",A.cHY,"Toda pessoa que participa do processo, de qualquer forma, deve se comportar de acordo com a boa f\xe9, com lealdade, honestidade e respeito \xe0s regras.")
A.dn5=new E.ar("Quem tem dever de cooperar no processo?","Vale para todos os sujeitos do processo.")
A.dhD=new E.ar("Qual \xe9 o objetivo da coopera\xe7\xe3o?","Decis\xe3o de m\xe9rito justa e efetiva.")
A.dmx=new E.ar("A coopera\xe7\xe3o ajuda no tempo do processo?","A coopera\xe7\xe3o tamb\xe9m ajuda no prazo razo\xe1vel.")
A.dnl=new E.ar("Como cooperar na pr\xe1tica?","Entregar documentos e esclarecer pontos confusos.")
A.cFz=x([A.dn5,A.dhD,A.dmx,A.dnl],y.j)
A.dqt=new B.cC("processo-civil",6,"Coopera\xe7\xe3o para uma decis\xe3o justa e efetiva","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-6.mp3",A.cFz,"Todos os sujeitos do processo devem cooperar entre si para obter, em tempo razo\xe1vel, uma decis\xe3o de m\xe9rito justa e efetiva.")
A.dmq=new E.ar("O que \xe9 paridade de tratamento?","Tratamento equilibrado entre as partes.")
A.dii=new E.ar("Em quais pontos a paridade deve valer?","Direitos, defesa, \xf4nus, deveres e san\xe7\xf5es.")
A.dlW=new E.ar("O que \xe9 contradit\xf3rio efetivo?","Chance real de falar e influenciar a decis\xe3o.")
A.djW=new E.ar("Qual \xe9 o papel do juiz nessa garantia?","Zelar para que o equil\xedbrio aconte\xe7a.")
A.c6h=x([A.dmq,A.dii,A.dlW,A.djW],y.j)
A.dqK=new B.cC("processo-civil",7,"Tratamento igual para os dois lados","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-7.mp3",A.c6h,"As partes t\xeam paridade de tratamento em direitos, defesa, \xf4nus, deveres e san\xe7\xf5es, e o juiz deve zelar pelo contradit\xf3rio efetivo.")
A.dir=new E.ar("O que s\xe3o fins sociais na decis\xe3o judicial?","A decis\xe3o deve servir \xe0 sociedade.")
A.djw=new E.ar("Por que o bem comum importa?","O interesse coletivo entra na aplica\xe7\xe3o da lei.")
A.dl6=new E.ar("Como a dignidade humana deve ser tratada?","Deve ser resguardada e promovida.")
A.djB=new E.ar("Quais crit\xe9rios o juiz deve observar?","Proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.")
A.chv=x([A.dir,A.djw,A.dl6,A.djB],y.j)
A.dqC=new B.cC("processo-civil",8,"O juiz decide olhando para a sociedade e para a dignidade","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-8.mp3",A.chv,"Ao aplicar o ordenamento jur\xeddico, o juiz deve atender aos fins sociais e ao bem comum, proteger a dignidade humana e observar proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.")
A.diE=new E.ar("Qual \xe9 a regra geral sobre ouvir a parte?","Ouvir antes de decidir contra algu\xe9m.")
A.dmt=new E.ar("Qual \xe9 a exce\xe7\xe3o de urg\xeancia?","Tutela provis\xf3ria de urg\xeancia.")
A.div=new E.ar("Quais hip\xf3teses de tutela da evid\xeancia s\xe3o exce\xe7\xe3o?","Hip\xf3teses dos incisos dois e tr\xeas do artigo trezentos e onze.")
A.dlr=new E.ar("Qual \xe9 a outra exce\xe7\xe3o prevista?","Decis\xe3o prevista no artigo setecentos e um.")
A.c9N=x([A.diE,A.dmt,A.div,A.dlr],y.j)
A.dqZ=new B.cC("processo-civil",9,"Ningu\xe9m perde sem ser ouvido antes","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-9.mp3",A.c9N,"Em regra, n\xe3o se profere decis\xe3o contra uma parte sem que ela seja previamente ouvida, com exce\xe7\xf5es legais para tutela de urg\xeancia, certas hip\xf3teses de tutela da evid\xeancia e a decis\xe3o do artigo setecentos e um.")
A.djp=new E.ar("O que o artigo d\xe9cimo pro\xedbe?","Decis\xe3o surpresa sobre o fundamento.")
A.dkC=new E.ar("A regra vale em quais graus de jurisdi\xe7\xe3o?","Primeira inst\xe2ncia e tribunais.")
A.dl_=new E.ar("Vale mesmo em mat\xe9ria de of\xedcio?","A parte deve poder se manifestar.")
A.dkI=new E.ar("Qual exemplo mostra a regra funcionando?","Juiz percebe prescri\xe7\xe3o e abre prazo para debate.")
A.cBl=x([A.djp,A.dkC,A.dl_,A.dkI],y.j)
A.dq6=new B.cC("processo-civil",10,"Nada de decis\xe3o surpresa sobre o fundamento","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-10.mp3",A.cBl,"O juiz n\xe3o pode decidir com base em fundamento sobre o qual as partes n\xe3o tiveram oportunidade de se manifestar, mesmo em mat\xe9ria que ele deva conhecer de of\xedcio.")
A.djT=new E.ar("Qual \xe9 a regra geral do artigo primeiro?","O C\xf3digo vale em todo o territ\xf3rio brasileiro.")
A.dmo=new E.ar("Quais tratados e regras s\xe3o ressalvados?","Tratados e regras de direito internacional.")
A.djt=new E.ar("O que s\xe3o as prerrogativas constitucionais citadas?","Presidente, ministros e ministros do Supremo em situa\xe7\xf5es constitucionais.")
A.dhJ=new E.ar("Quais processos especiais o texto menciona?","Processos da Justi\xe7a Militar e hip\xf3teses especiais do texto.")
A.cR9=x([A.djT,A.dmo,A.djt,A.dhJ],y.j)
A.dq3=new B.cC("processo-penal",1,"Onde vale o C\xf3digo de Processo Penal","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-1.mp3",A.cR9,"O processo penal \xe9 regido pelo C\xf3digo de Processo Penal em todo o territ\xf3rio brasileiro, com ressalvas para tratados, prerrogativas constitucionais, Justi\xe7a Militar e processos especiais indicados no texto.")
A.di4=new E.ar("Quando a lei processual penal nova come\xe7a a valer?","A lei processual nova vale desde logo.")
A.dhL=new E.ar("Os atos feitos sob a lei anterior continuam v\xe1lidos?","Continuam v\xe1lidos se foram feitos sob a lei antiga.")
A.dj2=new E.ar("Qual \xe9 a ideia central do artigo?","N\xe3o refazer o passado s\xf3 porque a regra mudou.")
A.di_=new E.ar("Como isso aparece em uma audi\xeancia futura?","Nova regra de audi\xeancia vale para audi\xeancias futuras.")
A.c99=x([A.di4,A.dhL,A.dj2,A.di_],y.j)
A.dqu=new B.cC("processo-penal",2,"Lei processual nova vale desde logo","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-2.mp3",A.c99,"A lei processual penal se aplica desde logo aos atos futuros, sem prejudicar a validade dos atos j\xe1 realizados sob a lei anterior.")
A.dh8=new E.ar("O que \xe9 interpreta\xe7\xe3o extensiva?","Ampliar o alcance da regra dentro do seu sentido.")
A.djN=new E.ar("O que \xe9 aplica\xe7\xe3o anal\xf3gica?","Aplicar solu\xe7\xe3o de caso parecido a situa\xe7\xe3o sem regra pr\xf3pria.")
A.djV=new E.ar("Para que servem os princ\xedpios gerais de direito?","Ajudam a completar o sistema jur\xeddico.")
A.di2=new E.ar("Qual \xe9 o limite dessas ferramentas?","N\xe3o criar crime nem pena por analogia prejudicial.")
A.cnk=x([A.dh8,A.djN,A.djV,A.di2],y.j)
A.drl=new B.cC("processo-penal",3,"Quando a lei processual n\xe3o traz a resposta pronta","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-3.mp3",A.cnk,"A lei processual penal admite interpreta\xe7\xe3o extensiva, aplica\xe7\xe3o anal\xf3gica e suplemento dos princ\xedpios gerais de direito para preencher lacunas e resolver d\xfavidas.")
A.dlM=new E.ar("Quem exerce a pol\xedcia judici\xe1ria?","Autoridades policiais em suas circunscri\xe7\xf5es.")
A.dku=new E.ar("Qual \xe9 a finalidade da pol\xedcia judici\xe1ria?","Apurar infra\xe7\xf5es penais e autoria.")
A.dm1=new E.ar("O que \xe9 circunscri\xe7\xe3o?","\xc1rea territorial de atua\xe7\xe3o da autoridade.")
A.dkQ=new E.ar("Autoridades administrativas podem ter fun\xe7\xe3o semelhante?","Autoridades administrativas podem ter fun\xe7\xe3o semelhante por lei.")
A.cJt=x([A.dlM,A.dku,A.dm1,A.dkQ],y.j)
A.dq7=new B.cC("processo-penal",4,"Pol\xedcia judici\xe1ria apura o fato e a autoria","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-4.mp3",A.cJt,"A pol\xedcia judici\xe1ria \xe9 exercida pelas autoridades policiais em suas circunscri\xe7\xf5es e tem por fim apurar infra\xe7\xf5es penais e sua autoria, sem excluir autoridades administrativas com a mesma fun\xe7\xe3o por lei.")
A.djh=new E.ar("Quando o inqu\xe9rito come\xe7a de of\xedcio?","A pr\xf3pria autoridade policial inicia nos crimes de a\xe7\xe3o p\xfablica.")
A.dhP=new E.ar("Quem pode requisitar ou requerer o inqu\xe9rito?","Juiz, Minist\xe9rio P\xfablico, ofendido ou representante.")
A.dj0=new E.ar("Sem representa\xe7\xe3o, o inqu\xe9rito pode come\xe7ar?","Sem ela, certos inqu\xe9ritos n\xe3o come\xe7am.")
A.dhR=new E.ar("Como fica o crime de a\xe7\xe3o privada?","S\xf3 a requerimento de quem pode intent\xe1-la.")
A.chu=x([A.djh,A.dhP,A.dj0,A.dhR],y.j)
A.dqs=new B.cC("processo-penal",5,"Como o inqu\xe9rito policial come\xe7a","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-5.mp3",A.chu,"Nos crimes de a\xe7\xe3o p\xfablica, o inqu\xe9rito pode come\xe7ar de of\xedcio, por requisi\xe7\xe3o judicial ou do Minist\xe9rio P\xfablico, ou a requerimento do ofendido ou de seu representante, com regras especiais para representa\xe7\xe3o e a\xe7\xe3o privada.")
A.dnp=new E.ar("O que fazer com o local do fato?","Preservar estado e conserva\xe7\xe3o at\xe9 os peritos.")
A.djd=new E.ar("Como tratar objetos e provas?","Apreender objetos e colher elementos de esclarecimento.")
A.djL=new E.ar("Quem deve ser ouvido no in\xedcio?","Ouvir ofendido e indiciado com as garantias aplic\xe1veis.")
A.dmQ=new E.ar("O que mais deve ser apurado sobre o indiciado e seus filhos?","Antecedentes, vida pregressa e informa\xe7\xf5es sobre filhos da pessoa presa.")
A.ctX=x([A.dnp,A.djd,A.djL,A.dmQ],y.j)
A.dqE=new B.cC("processo-penal",6,"Primeiros cuidados da pol\xedcia ao saber do crime","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-6.mp3",A.ctX,"Ao saber da infra\xe7\xe3o penal, a autoridade policial deve preservar o local, apreender objetos ligados ao fato ap\xf3s libera\xe7\xe3o pericial, colher provas, ouvir envolvidos e adotar as demais provid\xeancias listadas no artigo.")
A.dij=new E.ar("Para que serve a reprodu\xe7\xe3o simulada?","Testar se o fato poderia ocorrer daquele modo.")
A.dhH=new E.ar("Quem pode realiz\xe1-la?","A autoridade policial.")
A.dni=new E.ar("Qual \xe9 o limite expresso no artigo?","N\xe3o contrariar moralidade nem ordem p\xfablica.")
A.dhI=new E.ar("Qual exemplo mostra sua utilidade?","Simular trajeto, tempo e campo de vis\xe3o.")
A.cFq=x([A.dij,A.dhH,A.dni,A.dhI],y.j)
A.dpQ=new B.cC("processo-penal",7,"Reprodu\xe7\xe3o simulada dos fatos","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-7.mp3",A.cFq,"Para verificar se a infra\xe7\xe3o poderia ter sido praticada de determinado modo, a autoridade policial pode fazer a reprodu\xe7\xe3o simulada dos fatos, desde que n\xe3o contrarie a moralidade ou a ordem p\xfablica.")
A.dmN=new E.ar("Qual \xe9 a situa\xe7\xe3o tratada no artigo oitavo?","Pris\xe3o em flagrante.")
A.dn7=new E.ar("O que o artigo manda observar?","Observar o cap\xedtulo espec\xedfico do C\xf3digo.")
A.dlb=new E.ar("Para que servem essas regras pr\xf3prias?","Aplicar hip\xf3teses, formalidades e garantias pr\xf3prias.")
A.dkJ=new E.ar("Como isso aparece em uma deten\xe7\xe3o ap\xf3s furto?","Pessoa detida logo ap\xf3s o fato \xe9 levada \xe0 autoridade policial.")
A.c1C=x([A.dmN,A.dn7,A.dlb,A.dkJ],y.j)
A.dqU=new B.cC("processo-penal",8,"Pris\xe3o em flagrante segue regras pr\xf3prias","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-8.mp3",A.c1C,"Havendo pris\xe3o em flagrante, deve ser observado o cap\xedtulo do C\xf3digo que trata especificamente dessa pris\xe3o, com suas hip\xf3teses, formalidades e garantias.")
A.dlf=new E.ar("Como as pe\xe7as do inqu\xe9rito devem ficar?","As pe\xe7as do inqu\xe9rito ficam reunidas.")
A.dmi=new E.ar("Por que reduzir os atos a escrito?","Registro formal dos atos.")
A.dhS=new E.ar("Para que serve a rubrica da autoridade?","A autoridade rubrica as pe\xe7as datilografadas.")
A.dkW=new E.ar("Qual \xe9 a finalidade dessa organiza\xe7\xe3o?","Organiza\xe7\xe3o, controle e confiabilidade.")
A.cR7=x([A.dlf,A.dmi,A.dhS,A.dkW],y.j)
A.drk=new B.cC("processo-penal",9,"Inqu\xe9rito organizado em um s\xf3 processado","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-9.mp3",A.cR7,"Todas as pe\xe7as do inqu\xe9rito policial devem ficar reunidas em um s\xf3 processado, reduzidas a escrito ou datilografadas e, nesse caso, rubricadas pela autoridade.")
A.dhA=new E.ar("Qual \xe9 o prazo do inqu\xe9rito com indiciado preso?","Prazo de dez dias.")
A.djG=new E.ar("Qual \xe9 o prazo com indiciado solto?","Prazo de trinta dias, com ou sem fian\xe7a.")
A.dih=new E.ar("O que acontece no relat\xf3rio final?","A autoridade relata o apurado e envia ao juiz.")
A.dhF=new E.ar("E se o fato for dif\xedcil e o indiciado estiver solto?","Com indiciado solto, pode pedir devolu\xe7\xe3o para novas dilig\xeancias.")
A.cFK=x([A.dhA,A.djG,A.dih,A.dhF],y.j)
A.dqA=new B.cC("processo-penal",10,"Prazos para terminar o inqu\xe9rito","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-10.mp3",A.cFK,"O inqu\xe9rito deve terminar em dez dias se o indiciado estiver preso em flagrante ou preventivamente, e em trinta dias se estiver solto, com relat\xf3rio final e possibilidade de novas dilig\xeancias quando o fato for dif\xedcil e o indiciado estiver solto.")
A.dhC=new E.ar("Para que serve a CLT?","Re\xfane as regras das rela\xe7\xf5es individuais e coletivas de trabalho.")
A.dmO=new E.ar("Rela\xe7\xf5es individuais s\xe3o o qu\xea?","As rela\xe7\xf5es entre um empregado e o seu empregador.")
A.djv=new E.ar("Rela\xe7\xf5es coletivas envolvem quem?","Grupos, como sindicatos e categorias de trabalhadores.")
A.dhT=new E.ar("Onde procurar a regra do trabalho?","Primeiro na CLT, o conjunto central dessas normas.")
A.cLb=x([A.dhC,A.dmO,A.djv,A.dhT],y.j)
A.drf=new B.cC("trabalho",1,"O que \xe9 a CLT","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-1.mp3",A.cLb,"A CLT concentra as regras do trabalho no Brasil, para o empregado sozinho e para os trabalhadores em grupo.")
A.dlG=new E.ar("Quem \xe9 empregador?","A empresa que assume os riscos, admite, assalaria e dirige o trabalho pessoal.")
A.dkT=new E.ar("Quem arca com o preju\xedzo do neg\xf3cio?","A empresa, nunca o empregado.")
A.djA=new E.ar("Quem se equipara a empregador?","Profissionais liberais e entidades sem fins lucrativos que contratam empregados.")
A.dhb=new E.ar("Mesmos s\xf3cios formam grupo de empresas?","N\xe3o sozinho. \xc9 preciso interesse integrado, comunh\xe3o de interesses e atua\xe7\xe3o conjunta.")
A.cKa=x([A.dlG,A.dkT,A.djA,A.dhb],y.j)
A.dqh=new B.cC("trabalho",2,"Quem \xe9 o empregador","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-2.mp3",A.cKa,"Empregador \xe9 quem assume o risco, contrata, paga e comanda o trabalho.")
A.di3=new E.ar("Quem \xe9 empregado?","Pessoa f\xedsica que presta servi\xe7o n\xe3o eventual, sob depend\xeancia e mediante sal\xe1rio.")
A.dh9=new E.ar("Empresa pode ser empregada?","N\xe3o. Empregado \xe9 sempre pessoa f\xedsica.")
A.dl7=new E.ar("O que \xe9 servi\xe7o n\xe3o eventual?","Trabalho cont\xednuo e regular, n\xe3o um bico isolado.")
A.dkr=new E.ar("Trabalho manual vale menos?","N\xe3o. N\xe3o h\xe1 distin\xe7\xe3o entre trabalho intelectual, t\xe9cnico ou manual.")
A.chy=x([A.di3,A.dh9,A.dl7,A.dkr],y.j)
A.dqw=new B.cC("trabalho",3,"Quem \xe9 o empregado","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-3.mp3",A.chy,"Empregado \xe9 pessoa f\xedsica, com trabalho cont\xednuo, subordina\xe7\xe3o e sal\xe1rio.")
A.dhU=new E.ar("O que conta como servi\xe7o efetivo?","O per\xedodo \xe0 disposi\xe7\xe3o do empregador, executando ou aguardando ordens.")
A.dj8=new E.ar("Esperar ordem conta?","Sim, porque o empregado n\xe3o est\xe1 livre nesse tempo.")
A.dlD=new E.ar("Existe exce\xe7\xe3o?","Sim, quando regra especial disser expressamente o contr\xe1rio.")
A.dmP=new E.ar("A empresa pode decidir sozinha?","N\xe3o. \xc9 preciso disposi\xe7\xe3o expressa na lei.")
A.ckr=x([A.dhU,A.dj8,A.dlD,A.dmP],y.j)
A.dqy=new B.cC("trabalho",4,"Tempo de servi\xe7o efetivo","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-4.mp3",A.ckr,"Tempo \xe0 disposi\xe7\xe3o do empregador \xe9 tempo de servi\xe7o, mesmo aguardando ordens.")
A.dm4=new E.ar("Trabalho de igual valor pede o qu\xea?","Sal\xe1rio igual, sem distin\xe7\xe3o de sexo.")
A.dll=new E.ar("O que define o sal\xe1rio?","O valor do trabalho, e n\xe3o quem o realiza.")
A.dm_=new E.ar("Igual valor \xe9 s\xf3 cargo id\xeantico?","N\xe3o. Olha-se a realidade do trabalho, a responsabilidade e a entrega.")
A.djO=new E.ar("Diferen\xe7a sem justificativa vale?","N\xe3o. Deve ser corrigida, com cobran\xe7a dos atrasados.")
A.cO5=x([A.dm4,A.dll,A.dm_,A.djO],y.j)
A.dqj=new B.cC("trabalho",5,"Sal\xe1rio igual para trabalho igual","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-5.mp3",A.cO5,"Sal\xe1rio se mede pelo valor do trabalho, nunca pelo sexo de quem trabalha.")
A.dmK=new E.ar("Trabalhar em casa muda os direitos?","N\xe3o, havendo rela\xe7\xe3o de emprego os direitos s\xe3o os mesmos.")
A.djx=new E.ar("O que define o emprego?","Trabalho cont\xednuo, subordina\xe7\xe3o e sal\xe1rio, e n\xe3o o endere\xe7o.")
A.dix=new E.ar("Ordem por aplicativo conta?","Sim. Meios telem\xe1ticos equivalem ao comando pessoal e direto.")
A.dkZ=new E.ar("Controle por sistema \xe9 subordina\xe7\xe3o?","Sim, do mesmo jeito que o chefe presente na sala.")
A.c_D=x([A.dmK,A.djx,A.dix,A.dkZ],y.j)
A.dqq=new B.cC("trabalho",6,"Trabalho em casa","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-6.mp3",A.c_D,"O lugar do trabalho n\xe3o muda o direito. Em casa ou na empresa, o v\xednculo \xe9 o mesmo.")
A.dnc=new E.ar("A CLT vale para todos?","N\xe3o. Dom\xe9sticos, rurais e funcion\xe1rios p\xfablicos ficam fora, em regra.")
A.diC=new E.ar("Quem \xe9 empregado dom\xe9stico?","Quem presta servi\xe7o n\xe3o econ\xf4mico a pessoa ou fam\xedlia, na resid\xeancia.")
A.dm2=new E.ar("Quem \xe9 trabalhador rural?","Quem exerce fun\xe7\xe3o ligada \xe0 agricultura e \xe0 pecu\xe1ria, sem car\xe1ter industrial ou comercial.")
A.dk5=new E.ar("Esses grupos est\xe3o desprotegidos?","N\xe3o. Seguem leis e regimes pr\xf3prios.")
A.ctW=x([A.dnc,A.diC,A.dm2,A.dk5],y.j)
A.dqG=new B.cC("trabalho",7,"Quem fica fora da CLT","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-7.mp3",A.ctW,"Dom\xe9sticos, rurais e servidores p\xfablicos t\xeam regimes pr\xf3prios, fora da CLT.")
A.dl5=new E.ar("Sem regra para o caso, decide como?","Por jurisprud\xeancia, analogia, equidade, princ\xedpios, usos e costumes e direito comparado.")
A.djy=new E.ar("O que \xe9 jurisprud\xeancia?","O conjunto de decis\xf5es dos tribunais em casos parecidos.")
A.dmW=new E.ar("O que \xe9 analogia?","Aplicar ao caso novo a solu\xe7\xe3o de caso semelhante j\xe1 regulado.")
A.dkx=new E.ar("Qual \xe9 o limite da decis\xe3o?","Nenhum interesse particular ou de classe prevalece sobre o interesse p\xfablico.")
A.csq=x([A.dl5,A.djy,A.dmW,A.dkx],y.j)
A.drg=new B.cC("trabalho",8,"Quando falta regra na lei","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-8.mp3",A.csq,"Faltando lei, o juiz usa decis\xf5es anteriores, semelhan\xe7as, equidade e princ\xedpios, protegendo o interesse p\xfablico.")
A.dlV=new E.ar("Acordo para fugir da CLT vale?","N\xe3o. \xc9 nulo de pleno direito.")
A.diQ=new E.ar("Quais atos s\xe3o nulos?","Os praticados para desvirtuar, impedir ou fraudar a CLT.")
A.dmf=new E.ar("Nulo de pleno direito significa o qu\xea?","N\xe3o vale, como se nunca tivesse existido, de forma autom\xe1tica.")
A.dkn=new E.ar("O que vence, papel ou realidade?","A realidade dos fatos da rela\xe7\xe3o de trabalho.")
A.cwQ=x([A.dlV,A.diQ,A.dmf,A.dkn],y.j)
A.drp=new B.cC("trabalho",9,"Fraude \xe0 CLT \xe9 nula","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-9.mp3",A.cwQ,"Truque para fugir da CLT n\xe3o vale. A realidade do trabalho fala mais alto que o papel.")
A.din=new E.ar("Empresa mudou de dono, e os direitos?","Continuam. Altera\xe7\xe3o na estrutura jur\xeddica n\xe3o afeta direitos adquiridos.")
A.dhr=new E.ar("O que \xe9 estrutura jur\xeddica?","A forma legal da empresa, s\xf3cios, tipo de sociedade e nome registrado.")
A.djz=new E.ar("O tempo de servi\xe7o zera?","N\xe3o. O contrato continua e o tempo segue contando.")
A.dlk=new E.ar("Quem assume as obriga\xe7\xf5es?","O novo respons\xe1vel pela empresa.")
A.cDI=x([A.din,A.dhr,A.djz,A.dlk],y.j)
A.dpU=new B.cC("trabalho",10,"Mudan\xe7a na empresa","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-10.mp3",A.cDI,"A empresa pode mudar de dono e de forma. Os direitos j\xe1 adquiridos n\xe3o mudam junto.")
A.diy=new E.ar("Para que serve o CTN?","Regula o sistema tribut\xe1rio e traz as normas gerais do direito tribut\xe1rio.")
A.dlh=new E.ar("Vale para quais entes?","Uni\xe3o, estados, Distrito Federal e munic\xedpios.")
A.dkH=new E.ar("O CTN cria cada imposto?","N\xe3o. Ele traz as regras gerais de funcionamento do sistema.")
A.di6=new E.ar("Qual \xe9 o fundamento dele?","A Constitui\xe7\xe3o Federal.")
A.cmy=x([A.diy,A.dlh,A.dkH,A.di6],y.j)
A.dqN=new B.cC("tributario",1,"Para que serve o CTN","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-1.mp3",A.cmy,"O CTN \xe9 a lei geral que organiza o sistema tribut\xe1rio brasileiro para todos os entes.")
A.dlC=new E.ar("O que rege o sistema tribut\xe1rio?","Constitui\xe7\xe3o, leis complementares, resolu\xe7\xf5es do Senado e leis de cada ente.")
A.dlm=new E.ar("Quem desenha o mapa dos tributos?","A Constitui\xe7\xe3o, definindo a compet\xeancia de cada ente.")
A.dmY=new E.ar("Cada ente legisla onde?","S\xf3 dentro dos limites da sua compet\xeancia.")
A.djS=new E.ar("Munic\xedpio pode criar imposto estadual?","N\xe3o. Seria invas\xe3o de compet\xeancia e cobran\xe7a inv\xe1lida.")
A.cEL=x([A.dlC,A.dlm,A.dmY,A.djS],y.j)
A.drc=new B.cC("tributario",2,"As regras do sistema tribut\xe1rio","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-2.mp3",A.cEL,"O sistema tribut\xe1rio \xe9 uma pir\xe2mide de regras, com a Constitui\xe7\xe3o no topo.")
A.djP=new E.ar("O que \xe9 tributo?","Presta\xe7\xe3o pecuni\xe1ria compuls\xf3ria, criada por lei, que n\xe3o \xe9 san\xe7\xe3o de ato il\xedcito.")
A.diL=new E.ar("Compuls\xf3ria significa o qu\xea?","Obrigat\xf3ria. N\xe3o \xe9 escolha nem doa\xe7\xe3o.")
A.dlj=new E.ar("Multa \xe9 tributo?","N\xe3o. Multa \xe9 puni\xe7\xe3o por infra\xe7\xe3o.")
A.dkk=new E.ar("Como o tributo \xe9 cobrado?","Por atividade administrativa plenamente vinculada \xe0 lei.")
A.cah=x([A.djP,A.diL,A.dlj,A.dkk],y.j)
A.dqe=new B.cC("tributario",3,"O que \xe9 tributo","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-3.mp3",A.cah,"Tributo \xe9 pagamento obrigat\xf3rio em dinheiro, criado por lei, sem ser castigo.")
A.dkp=new E.ar("O que define a natureza do tributo?","O fato gerador da respectiva obriga\xe7\xe3o.")
A.diT=new E.ar("O nome dado pela lei importa?","N\xe3o. Denomina\xe7\xe3o e caracter\xedsticas formais s\xe3o irrelevantes.")
A.dlR=new E.ar("O destino do dinheiro importa?","N\xe3o. A destina\xe7\xe3o da arrecada\xe7\xe3o tamb\xe9m \xe9 irrelevante.")
A.dk4=new E.ar("O que \xe9 fato gerador?","O acontecimento que faz nascer a obriga\xe7\xe3o de pagar.")
A.cFW=x([A.dkp,A.diT,A.dlR,A.dk4],y.j)
A.dqJ=new B.cC("tributario",4,"Natureza do tributo e fato gerador","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-4.mp3",A.cFW,"Em tributo, o nome n\xe3o manda. Quem revela a natureza da cobran\xe7a \xe9 o fato gerador.")
A.dli=new E.ar("Quais s\xe3o as esp\xe9cies de tributo?","Impostos, taxas e contribui\xe7\xf5es de melhoria.")
A.dlv=new E.ar("Imposto exige servi\xe7o em troca?","N\xe3o. Ele financia a m\xe1quina p\xfablica como um todo.")
A.dkG=new E.ar("Taxa \xe9 cobrada por qu\xea?","Por servi\xe7o p\xfablico espec\xedfico ou pelo exerc\xedcio do poder de pol\xedcia.")
A.dkN=new E.ar("Contribui\xe7\xe3o de melhoria cobra de quem?","De quem teve o im\xf3vel valorizado por obra p\xfablica.")
A.cvn=x([A.dli,A.dlv,A.dkG,A.dkN],y.j)
A.dqV=new B.cC("tributario",5,"Impostos, taxas e contribui\xe7\xf5es de melhoria","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-5.mp3",A.cvn,"Imposto financia tudo, taxa paga servi\xe7o ou fiscaliza\xe7\xe3o e contribui\xe7\xe3o de melhoria cobra do valorizado pela obra.")
A.dh6=new E.ar("Compet\xeancia tribut\xe1ria inclui o qu\xea?","A compet\xeancia legislativa plena sobre o tributo atribu\xeddo.")
A.dmU=new E.ar("Plena significa ilimitada?","N\xe3o. Valem os limites da Constitui\xe7\xe3o e das normas gerais.")
A.djC=new E.ar("O ente precisa de autoriza\xe7\xe3o de outro?","N\xe3o. Dentro do seu campo, legisla por inteiro.")
A.dm5=new E.ar("Quais leis limitam estados e munic\xedpios?","Constitui\xe7\xf5es estaduais, leis org\xe2nicas e o pr\xf3prio CTN.")
A.cIj=x([A.dh6,A.dmU,A.djC,A.dm5],y.j)
A.dqB=new B.cC("tributario",6,"Compet\xeancia tribut\xe1ria plena","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-6.mp3",A.cIj,"Quem tem compet\xeancia legisla por completo sobre o seu tributo, dentro da moldura constitucional.")
A.dmp=new E.ar("Pode delegar o poder de criar tributo?","N\xe3o. A compet\xeancia tribut\xe1ria \xe9 indeleg\xe1vel.")
A.dju=new E.ar("O que pode ser atribu\xeddo a outro ente?","Arrecadar, fiscalizar e executar atos em mat\xe9ria tribut\xe1ria.")
A.diM=new E.ar("A atribui\xe7\xe3o pode ser revogada?","Sim, a qualquer tempo, por ato unilateral de quem a conferiu.")
A.djY=new E.ar("Banco que recebe guia \xe9 delega\xe7\xe3o?","N\xe3o. \xc9 s\xf3 tarefa operacional de arrecada\xe7\xe3o.")
A.ccU=x([A.dmp,A.dju,A.diM,A.djY],y.j)
A.dpR=new B.cC("tributario",7,"Compet\xeancia n\xe3o se delega","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-7.mp3",A.ccU,"O poder de criar tributo n\xe3o se delega. S\xf3 o trabalho de arrecadar e fiscalizar muda de m\xe3os.")
A.dhZ=new E.ar("Ente n\xe3o criou o tributo, outro pode?","N\xe3o. O n\xe3o exerc\xedcio n\xe3o transfere a compet\xeancia.")
A.dlP=new E.ar("A compet\xeancia se perde com o tempo?","N\xe3o. Continua com o ente que a Constitui\xe7\xe3o escolheu.")
A.dl8=new E.ar("Por que essa regra existe?","Para manter o equil\xedbrio da federa\xe7\xe3o e a seguran\xe7a do contribuinte.")
A.dkL=new E.ar("O ente pode criar depois?","Sim, pode exercer a compet\xeancia quando resolver.")
A.csX=x([A.dhZ,A.dlP,A.dl8,A.dkL],y.j)
A.dpV=new B.cC("tributario",8,"N\xe3o usar a compet\xeancia","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-8.mp3",A.csX,"Compet\xeancia tribut\xe1ria n\xe3o se perde por falta de uso e n\xe3o passa para outro ente.")
A.dmT=new E.ar("Pode criar tributo sem lei?","N\xe3o. \xc9 vedado instituir ou majorar tributo sem lei.")
A.dkg=new E.ar("Pode cobrar sobre fato passado?","N\xe3o. Fato anterior \xe0 lei n\xe3o pode ser tributado por ela.")
A.dmj=new E.ar("Um ente cobra imposto do outro?","N\xe3o. Vale a imunidade rec\xedproca entre os entes.")
A.djM=new E.ar("Livro e templo pagam imposto?","N\xe3o. H\xe1 imunidade para templos, livros, jornais, peri\xf3dicos e papel de impress\xe3o.")
A.cLu=x([A.dmT,A.dkg,A.dmj,A.djM],y.j)
A.dqR=new B.cC("tributario",9,"Limites ao poder de tributar","2 min 20 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-9.mp3",A.cLu,"O artigo nove re\xfane as cercas do poder de tributar e protege contribuinte, entes, religi\xe3o, educa\xe7\xe3o e cultura.")
A.dlz=new E.ar("Pode tributar para barrar o tr\xe1fego?","N\xe3o. \xc9 vedado limitar o tr\xe1fego de pessoas ou bens por tributos.")
A.dle=new E.ar("Vale entre estados e munic\xedpios?","Sim, para tributos interestaduais e intermunicipais.")
A.dhK=new E.ar("Qual \xe9 a exce\xe7\xe3o?","O ped\xe1gio pelo uso de vias conservadas pelo poder p\xfablico.")
A.dnm=new E.ar("Por que o ped\xe1gio \xe9 permitido?","Porque paga a conserva\xe7\xe3o da via, e n\xe3o \xe9 barreira de circula\xe7\xe3o.")
A.cm0=x([A.dlz,A.dle,A.dhK,A.dnm],y.j)
A.dr5=new B.cC("tributario",10,"Tributo n\xe3o pode barrar a circula\xe7\xe3o","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-10.mp3",A.cm0,"Tributo n\xe3o vira barreira entre estados e munic\xedpios. S\xf3 o ped\xe1gio pela via conservada fica fora da proibi\xe7\xe3o.")
A.dk7=new E.ar("O que o artigo primeiro estabelece?","Normas de prote\xe7\xe3o e defesa do consumidor.")
A.diV=new E.ar("Essas normas s\xe3o de que natureza?","De ordem p\xfablica e de interesse social.")
A.dhn=new E.ar("Um contrato pode afastar essa prote\xe7\xe3o?","N\xe3o, a cl\xe1usula que retira direito do c\xf3digo pode ser inv\xe1lida.")
A.dk6=new E.ar("Por que o interesse \xe9 social?","Porque o problema repetido de muitos consumidores vira problema coletivo.")
A.c2G=x([A.dk7,A.diV,A.dhn,A.dk6],y.j)
A.dra=new B.cC("consumidor",1,"Prote\xe7\xe3o do consumidor \xe9 assunto de todos","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-1.mp3",A.c2G,"O C\xf3digo de Defesa do Consumidor protege quem compra por regra de ordem p\xfablica e de interesse social, que contrato nenhum pode afastar.")
A.dlx=new E.ar("Quem \xe9 consumidor?","Quem adquire ou utiliza produto ou servi\xe7o como destinat\xe1rio final.")
A.dig=new E.ar("Empresa pode ser consumidora?","Sim, pessoa jur\xeddica tamb\xe9m pode ser consumidora.")
A.dn2=new E.ar("Quem usa sem ter comprado \xe9 consumidor?","Sim, a lei fala em adquire ou utiliza.")
A.dib=new E.ar("A coletividade \xe9 protegida?","Sim, o par\xe1grafo \xfanico equipara a coletividade a consumidor.")
A.cqO=x([A.dlx,A.dig,A.dn2,A.dib],y.j)
A.dr1=new B.cC("consumidor",2,"Quem \xe9 consumidor","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-2.mp3",A.cqO,"Consumidor \xe9 pessoa f\xedsica, jur\xeddica ou coletividade que adquire ou utiliza produto ou servi\xe7o como destinat\xe1rio final.")
A.dim=new E.ar("Quem \xe9 fornecedor?","Quem produz, distribui, comercializa produto ou presta servi\xe7o.")
A.diB=new E.ar("\xd3rg\xe3o p\xfablico pode ser fornecedor?","Sim, pessoa jur\xeddica p\xfablica tamb\xe9m entra na defini\xe7\xe3o.")
A.dhq=new E.ar("O que \xe9 produto?","Qualquer bem m\xf3vel ou im\xf3vel, material ou imaterial.")
A.dhm=new E.ar("Banco e seguro s\xe3o servi\xe7o?","Sim, inclusive atividades banc\xe1rias, financeiras, de cr\xe9dito e securit\xe1rias.")
A.cg0=x([A.dim,A.diB,A.dhq,A.dhm],y.j)
A.dqv=new B.cC("consumidor",3,"Quem \xe9 fornecedor, produto e servi\xe7o","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-3.mp3",A.cg0,"Fornecedor \xe9 toda a cadeia que produz, importa, distribui, vende ou presta servi\xe7o, e produto e servi\xe7o t\xeam defini\xe7\xe3o ampla.")
A.dm8=new E.ar("Qual \xe9 o objetivo da pol\xedtica nacional?","Atender necessidades do consumidor com dignidade, sa\xfade, seguran\xe7a e harmonia.")
A.dln=new E.ar("Qual \xe9 o primeiro princ\xedpio?","Reconhecer a vulnerabilidade do consumidor no mercado.")
A.dlT=new E.ar("A lei quer guerra com as empresas?","N\xe3o, quer harmoniza\xe7\xe3o de interesses com prote\xe7\xe3o do lado mais fraco.")
A.dmV=new E.ar("Educa\xe7\xe3o do consumidor entra onde?","\xc9 princ\xedpio expresso, junto com informa\xe7\xe3o sobre direitos e deveres.")
A.c3L=x([A.dm8,A.dln,A.dlT,A.dmV],y.j)
A.drj=new B.cC("consumidor",4,"A pol\xedtica nacional das rela\xe7\xf5es de consumo","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-4.mp3",A.c3L,"A pol\xedtica nacional protege o consumidor vulner\xe1vel com educa\xe7\xe3o, fiscaliza\xe7\xe3o e harmonia entre quem compra e quem vende.")
A.dkc=new E.ar("Quem ajuda o consumidor carente?","A assist\xeancia jur\xeddica integral e gratuita.")
A.dma=new E.ar("Quem cuida dos casos coletivos?","As promotorias de justi\xe7a de defesa do consumidor.")
A.dlw=new E.ar("Onde resolver conflito de menor valor?","Nos juizados especiais de pequenas causas.")
A.diO=new E.ar("Associa\xe7\xf5es t\xeam papel na lei?","Sim, o poder p\xfablico deve estimular sua cria\xe7\xe3o e desenvolvimento.")
A.cnv=x([A.dkc,A.dma,A.dlw,A.diO],y.j)
A.dr3=new B.cC("consumidor",5,"Os instrumentos de defesa do consumidor","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-5.mp3",A.cnv,"Assist\xeancia gratuita, promotorias, delegacias especializadas, juizados e associa\xe7\xf5es executam a defesa do consumidor.")
A.dja=new E.ar("Qual \xe9 o primeiro direito b\xe1sico?","Prote\xe7\xe3o da vida, da sa\xfade e da seguran\xe7a.")
A.dmu=new E.ar("Informa\xe7\xe3o clara \xe9 direito b\xe1sico?","Sim, com quantidade, caracter\xedsticas, qualidade, pre\xe7o e riscos.")
A.dhO=new E.ar("Quando inverte o \xf4nus da prova?","Quando a alega\xe7\xe3o \xe9 veross\xedmil ou o consumidor \xe9 hipossuficiente.")
A.dly=new E.ar("Dano moral entra na lista?","Sim, preven\xe7\xe3o e repara\xe7\xe3o de danos patrimoniais e morais.")
A.cxC=x([A.dja,A.dmu,A.dhO,A.dly],y.j)
A.dqI=new B.cC("consumidor",6,"Os direitos b\xe1sicos do consumidor","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-6.mp3",A.cxC,"O artigo sexto lista direitos b\xe1sicos como seguran\xe7a, informa\xe7\xe3o clara, prote\xe7\xe3o contra abusos e repara\xe7\xe3o de danos.")
A.di7=new E.ar("O c\xf3digo exclui outros direitos?","N\xe3o, ele \xe9 piso de prote\xe7\xe3o, n\xe3o teto.")
A.dng=new E.ar("Que outras fontes valem?","Tratados, outras leis, regulamentos, princ\xedpios, analogia, costumes e equidade.")
A.diJ=new E.ar("O que \xe9 responder solidariamente?","Cada respons\xe1vel pode ser cobrado pela repara\xe7\xe3o inteira.")
A.dho=new E.ar("Quem se acerta depois?","As empresas respons\xe1veis se acertam entre si.")
A.c4P=x([A.di7,A.dng,A.diJ,A.dho],y.j)
A.dqo=new B.cC("consumidor",7,"Outros direitos al\xe9m do c\xf3digo","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-7.mp3",A.c4P,"Direitos de outras leis, tratados e princ\xedpios somam ao c\xf3digo, e v\xe1rios autores da ofensa respondem solidariamente.")
A.dio=new E.ar("Produto pode oferecer risco?","S\xf3 o risco normal e previs\xedvel pela natureza e frui\xe7\xe3o.")
A.dmJ=new E.ar("Mesmo com risco normal, o que \xe9 obrigat\xf3rio?","Dar informa\xe7\xf5es necess\xe1rias e adequadas ao consumidor.")
A.dls=new E.ar("Produto industrial informa como?","Por impressos apropriados que acompanham o produto.")
A.dkP=new E.ar("O que a lei pro\xedbe de verdade?","O risco escondido, sem aviso ao consumidor.")
A.cDK=x([A.dio,A.dmJ,A.dls,A.dkP],y.j)
A.dqH=new B.cC("consumidor",8,"Produtos e servi\xe7os n\xe3o podem oferecer risco escondido","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-8.mp3",A.cDK,"Produtos e servi\xe7os n\xe3o podem trazer risco escondido, e risco normal exige informa\xe7\xe3o clara que acompanha o produto.")
A.djF=new E.ar("Produto perigoso pode ser vendido?","Pode, mas com informa\xe7\xe3o ostensiva e adequada sobre o perigo.")
A.dk8=new E.ar("O que \xe9 informa\xe7\xe3o ostensiva?","Aviso bem vis\xedvel, que chama aten\xe7\xe3o de quem pega o produto.")
A.dml=new E.ar("Avisar \xe9 a \xfanica obriga\xe7\xe3o?","N\xe3o, outras medidas cab\xedveis podem ser exigidas em cada caso.")
A.dhe=new E.ar("Letra mi\xfada no verso basta?","N\xe3o, o aviso precisa ser ostensivo e compreens\xedvel.")
A.cnK=x([A.djF,A.dk8,A.dml,A.dhe],y.j)
A.dql=new B.cC("consumidor",9,"Aviso ostensivo para produto perigoso","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-9.mp3",A.cnK,"Produto potencialmente nocivo ou perigoso exige aviso ostensivo e adequado, sem preju\xedzo de outras medidas de prote\xe7\xe3o.")
A.djK=new E.ar("Produto de alto risco pode ser vendido?","N\xe3o, se o fornecedor sabe ou deveria saber do alto grau de perigo.")
A.dhk=new E.ar("E se o perigo aparece depois da venda?","Comunicar imediatamente autoridades e consumidores por an\xfancios.")
A.dlI=new E.ar("Quem paga os an\xfancios do chamamento?","O pr\xf3prio fornecedor, \xe0s suas expensas.")
A.diU=new E.ar("O governo tamb\xe9m alerta?","Sim, Uni\xe3o, estados, Distrito Federal e munic\xedpios devem informar.")
A.cj8=x([A.djK,A.dhk,A.dlI,A.diU],y.j)
A.dqm=new B.cC("consumidor",10,"Produto de alto risco n\xe3o pode ir ao mercado","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-10.mp3",A.cj8,"Produto de alto grau de perigo n\xe3o vai ao mercado, e perigo descoberto depois exige aviso imediato e chamamento.")
A.dn6=new E.ar("Sobre o que disp\xf5e o estatuto?","Sobre a prote\xe7\xe3o integral \xe0 crian\xe7a e ao adolescente.")
A.dlO=new E.ar("O que \xe9 prote\xe7\xe3o integral?","Garantir direitos em todas as \xe1reas da vida, sem peda\xe7os.")
A.dlA=new E.ar("Crian\xe7a \xe9 sujeito de direitos?","Sim, \xe9 pessoa completa, n\xe3o apenas algu\xe9m sob ordens dos adultos.")
A.diD=new E.ar("Quem divide a responsabilidade?","Fam\xedlia, comunidade, sociedade e poder p\xfablico.")
A.cxX=x([A.dn6,A.dlO,A.dlA,A.diD],y.j)
A.dr9=new B.cC("crianca-adolescente",1,"Prote\xe7\xe3o integral da crian\xe7a e do adolescente","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-1.mp3",A.cxX,"O estatuto garante prote\xe7\xe3o integral \xe0 crian\xe7a e ao adolescente, sujeitos de direitos em todas as \xe1reas da vida.")
A.dkF=new E.ar("Quem \xe9 crian\xe7a para o estatuto?","A pessoa at\xe9 doze anos de idade incompletos.")
A.dnf=new E.ar("Quem \xe9 adolescente?","A pessoa entre doze e dezoito anos de idade.")
A.dkE=new E.ar("Crian\xe7a responde como adolescente?","N\xe3o, para a crian\xe7a aplicam se medidas de prote\xe7\xe3o.")
A.diI=new E.ar("O estatuto alcan\xe7a maiores de dezoito?","Excepcionalmente, nos casos expressos, at\xe9 vinte e um anos.")
A.cw5=x([A.dkF,A.dnf,A.dkE,A.diI],y.j)
A.dqi=new B.cC("crianca-adolescente",2,"Quem \xe9 crian\xe7a e quem \xe9 adolescente","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-2.mp3",A.cw5,"Crian\xe7a tem at\xe9 doze anos incompletos, adolescente vai dos doze aos dezoito, com exce\xe7\xe3o expressa at\xe9 vinte e um.")
A.dnk=new E.ar("Crian\xe7a tem direitos fundamentais?","Sim, todos os inerentes \xe0 pessoa humana.")
A.diY=new E.ar("A prote\xe7\xe3o integral substitui esses direitos?","N\xe3o, ela se soma, sem preju\xedzo dos direitos fundamentais.")
A.dmv=new E.ar("Que desenvolvimento a lei garante?","F\xedsico, mental, moral, espiritual e social.")
A.dk_=new E.ar("Em que condi\xe7\xf5es?","Em condi\xe7\xf5es de liberdade e de dignidade.")
A.cL6=x([A.dnk,A.diY,A.dmv,A.dk_],y.j)
A.dqD=new B.cC("crianca-adolescente",3,"Todos os direitos fundamentais, sem preju\xedzo da prote\xe7\xe3o integral","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-3.mp3",A.cL6,"Crian\xe7a e adolescente t\xeam todos os direitos fundamentais, somados \xe0 prote\xe7\xe3o integral para se desenvolver com liberdade e dignidade.")
A.dhE=new E.ar("Quem tem o dever de assegurar os direitos?","Fam\xedlia, comunidade, sociedade em geral e poder p\xfablico.")
A.dj9=new E.ar("O que \xe9 prioridade absoluta?","Crian\xe7a e adolescente v\xeam primeiro, com primazia e preced\xeancia.")
A.dlJ=new E.ar("A prioridade vale no or\xe7amento?","Sim, destina\xe7\xe3o privilegiada de recursos p\xfablicos para inf\xe2ncia e juventude.")
A.dkb=new E.ar("Quais direitos entram na lista?","Vida, sa\xfade, alimenta\xe7\xe3o, educa\xe7\xe3o, esporte, lazer, cultura, dignidade e conviv\xeancia.")
A.c7c=x([A.dhE,A.dj9,A.dlJ,A.dkb],y.j)
A.dqr=new B.cC("crianca-adolescente",4,"Prioridade absoluta \xe9 dever de todos","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-4.mp3",A.c7c,"\xc9 dever de fam\xedlia, comunidade, sociedade e poder p\xfablico assegurar direitos da crian\xe7a e do adolescente com prioridade absoluta.")
A.djq=new E.ar("O que o artigo quinto pro\xedbe?","Neglig\xeancia, discrimina\xe7\xe3o, explora\xe7\xe3o, viol\xeancia, crueldade e opress\xe3o.")
A.dj7=new E.ar("Omiss\xe3o tamb\xe9m \xe9 punida?","Sim, atentado por a\xe7\xe3o ou omiss\xe3o aos direitos fundamentais.")
A.dmz=new E.ar("O que \xe9 neglig\xeancia?","Descuido, deixar de cuidar, alimentar, tratar e proteger.")
A.dme=new E.ar("Quem percebe sinais deve fazer o qu\xea?","Comunicar ao conselho tutelar ou \xe0s autoridades.")
A.c3P=x([A.djq,A.dj7,A.dmz,A.dme],y.j)
A.dpW=new B.cC("crianca-adolescente",5,"Nenhuma crian\xe7a pode ser v\xedtima de viol\xeancia ou neglig\xeancia","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-5.mp3",A.c3P,"Nenhuma crian\xe7a ou adolescente pode sofrer neglig\xeancia, discrimina\xe7\xe3o, explora\xe7\xe3o ou viol\xeancia, e a omiss\xe3o tamb\xe9m \xe9 punida.")
A.dlc=new E.ar("O que considerar ao interpretar o estatuto?","Fins sociais, bem comum, direitos e deveres e a condi\xe7\xe3o de pessoa em desenvolvimento.")
A.dhB=new E.ar("Crian\xe7a \xe9 adulto em miniatura?","N\xe3o, est\xe1 em desenvolvimento e precisa de prote\xe7\xe3o por fase.")
A.dkB=new E.ar("A voz do adolescente conta?","Sim, com autonomia crescente, sem decidir sozinha.")
A.dhi=new E.ar("Qual \xe9 o cora\xe7\xe3o do artigo sexto?","A condi\xe7\xe3o peculiar de pessoa em desenvolvimento.")
A.c1O=x([A.dlc,A.dhB,A.dkB,A.dhi],y.j)
A.dr0=new B.cC("crianca-adolescente",6,"Como interpretar o estatuto","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-6.mp3",A.c1O,"Interpretar o estatuto exige olhar fins sociais, bem comum e a condi\xe7\xe3o peculiar de pessoa em desenvolvimento.")
A.dlH=new E.ar("Qual direito o artigo s\xe9timo garante?","Prote\xe7\xe3o \xe0 vida e \xe0 sa\xfade da crian\xe7a e do adolescente.")
A.dlQ=new E.ar("Por qual meio?","Mediante pol\xedticas sociais p\xfablicas efetivas.")
A.dnd=new E.ar("Sa\xfade \xe9 s\xf3 tratar doen\xe7a?","N\xe3o, \xe9 nascimento e desenvolvimento sadio e harmonioso.")
A.dj6=new E.ar("Depende s\xf3 da fam\xedlia?","N\xe3o, o poder p\xfablico deve organizar servi\xe7os para todos.")
A.chs=x([A.dlH,A.dlQ,A.dnd,A.dj6],y.j)
A.dq5=new B.cC("crianca-adolescente",7,"Direito \xe0 vida e \xe0 sa\xfade desde o nascimento","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-7.mp3",A.chs,"Vida e sa\xfade s\xe3o protegidas por pol\xedticas p\xfablicas que permitem nascer e crescer de forma sadia, harmoniosa e digna.")
A.diu=new E.ar("O que \xe9 assegurado \xe0 gestante?","Atendimento humanizado na gravidez, no parto e no p\xf3s parto pelo Sistema \xdanico de Sa\xfade.")
A.dj5=new E.ar("Ela pode ter acompanhante?","Sim, acompanhante de sua prefer\xeancia no acompanhamento, no parto e no p\xf3s parto imediato.")
A.diX=new E.ar("Existe apoio psicol\xf3gico?","Sim, na gravidez e depois do parto, inclusive no estado emocional do p\xf3s parto.")
A.dhx=new E.ar("E apoio alimentar?","Sim, \xe0 gestante e \xe0 m\xe3e que amamenta, quando necessitarem.")
A.c2m=x([A.diu,A.dj5,A.diX,A.dhx],y.j)
A.dpX=new B.cC("crianca-adolescente",8,"Atendimento humanizado \xe0 gestante","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-8.mp3",A.c2m,"A gestante tem atendimento humanizado no Sistema \xdanico de Sa\xfade, com acompanhante, v\xednculo ao local do parto e apoio psicol\xf3gico.")
A.dnj=new E.ar("Quem deve propiciar condi\xe7\xf5es ao aleitamento?","Poder p\xfablico, institui\xe7\xf5es e empregadores.")
A.dm9=new E.ar("Por que condi\xe7\xf5es adequadas importam?","Sem tempo e lugar apropriados, a amamenta\xe7\xe3o \xe9 interrompida cedo.")
A.dmS=new E.ar("Filhos de m\xe3es presas est\xe3o inclu\xeddos?","Sim, inclusive aos filhos de m\xe3es em medida privativa de liberdade.")
A.diN=new E.ar("Aleitamento \xe9 o qu\xea?","\xc9 a amamenta\xe7\xe3o, que protege o beb\xea e fortalece o v\xednculo.")
A.cj0=x([A.dnj,A.dm9,A.dmS,A.diN],y.j)
A.drd=new B.cC("crianca-adolescente",9,"Condi\xe7\xf5es para amamentar","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-9.mp3",A.cj0,"Poder p\xfablico, institui\xe7\xf5es e empregadores devem garantir condi\xe7\xf5es adequadas ao aleitamento materno, inclusive para m\xe3es presas.")
A.dlB=new E.ar("Como o rec\xe9m nascido \xe9 identificado?","Pelo registro da impress\xe3o plantar e digital e da digital da m\xe3e.")
A.dl4=new E.ar("Por quanto tempo guardar o prontu\xe1rio?","Pelo prazo de dezoito anos, em prontu\xe1rios individuais.")
A.dkl=new E.ar("Que documento o hospital fornece?","Declara\xe7\xe3o de nascimento com as intercorr\xeancias do parto e do desenvolvimento do beb\xea.")
A.dia=new E.ar("O hospital apoia a amamenta\xe7\xe3o?","Sim, orientando sobre aleitamento, alojamento conjunto e bancos de leite.")
A.c2u=x([A.dlB,A.dl4,A.dkl,A.dia],y.j)
A.dri=new B.cC("crianca-adolescente",10,"Obriga\xe7\xf5es dos hospitais com o rec\xe9m nascido","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-10.mp3",A.c2u,"Hospitais identificam o rec\xe9m nascido, guardam prontu\xe1rio por dezoito anos, d\xe3o declara\xe7\xe3o de nascimento e apoiam a amamenta\xe7\xe3o.")
A.a8E=x([A.dq_,A.dqW,A.dre,A.dpT,A.dq4,A.dq9,A.dq8,A.dro,A.dqb,A.dqk,A.dqF,A.dqa,A.dqz,A.dqc,A.dqd,A.dpS,A.drn,A.dq2,A.dr2,A.drm,A.dr6,A.dr8,A.drh,A.drb,A.dqX,A.dqY,A.dq1,A.dpY,A.dr4,A.dqx,A.dqg,A.dqL,A.dqQ,A.dqn,A.dqP,A.dpZ,A.dqp,A.dq0,A.dqO,A.dr_,A.dqT,A.dqf,A.dr7,A.dqM,A.dqS,A.dqt,A.dqK,A.dqC,A.dqZ,A.dq6,A.dq3,A.dqu,A.drl,A.dq7,A.dqs,A.dqE,A.dpQ,A.dqU,A.drk,A.dqA,A.drf,A.dqh,A.dqw,A.dqy,A.dqj,A.dqq,A.dqG,A.drg,A.drp,A.dpU,A.dqN,A.drc,A.dqe,A.dqJ,A.dqV,A.dqB,A.dpR,A.dpV,A.dqR,A.dr5,A.dra,A.dr1,A.dqv,A.drj,A.dr3,A.dqI,A.dqo,A.dqH,A.dql,A.dqm,A.dr9,A.dqi,A.dqD,A.dqr,A.dpW,A.dr0,A.dq5,A.dpX,A.drd,A.dri],D.J("q<cC>"))
A.cho=x(["cf88","cp","cc","cpc","cpp","clt","ctn","cdc","ctb"],y.V)
A.bVj=new B.bL("cf88","Constitui\xe7\xe3o Federal de 1988","CF/88","Constitui\xe7\xe3o Cidad\xe3 de 1988","constituicao",C.bV,C.abi)
A.bU9=new B.bL("cf1969","Constitui\xe7\xe3o de 1967 (EC 01/1969)","EC 01/69","Constitui\xe7\xe3o da Rep\xfablica com reda\xe7\xe3o da EC n\xba 1/1969","constituicao",C.fz,C.adX)
A.bUW=new B.bL("cf1967","Constitui\xe7\xe3o de 1967","CF/1967","Constitui\xe7\xe3o do Brasil de 1967","constituicao",C.fz,C.a99)
A.bUo=new B.bL("cf1946","Constitui\xe7\xe3o de 1946","CF/1946","Constitui\xe7\xe3o dos Estados Unidos do Brasil de 1946","constituicao",C.dD,C.a8U)
A.bTJ=new B.bL("cf1937","Constitui\xe7\xe3o de 1937 (Polaca)","CF/1937","Constitui\xe7\xe3o de 1937 (Estado Novo / Get\xfalio Vargas)","constituicao",C.dD,C.adz)
A.bUf=new B.bL("cf1934","Constitui\xe7\xe3o de 1934","CF/1934","Constitui\xe7\xe3o dos Estados Unidos do Brasil de 1934","constituicao",C.f1,C.abc)
A.bUq=new B.bL("cf1891","Constitui\xe7\xe3o de 1891","CF/1891","Primeira Constitui\xe7\xe3o Republicana do Brasil","constituicao",C.f1,C.aff)
A.bUE=new B.bL("cf1824","Constitui\xe7\xe3o Imperial de 1824","CF/1824","Constitui\xe7\xe3o Pol\xedtica do Imp\xe9rio do Brasil de 1824","constituicao",C.tV,C.a5O)
A.bUZ=new B.bL("cp","C\xf3digo Penal","CP","Decreto-Lei n\xba 2.848/1940","codigo",C.ct,C.a5i)
A.bUN=new B.bL("cc","C\xf3digo Civil","CC","Lei n\xba 10.406/2002","codigo",C.al,C.a8L)
A.bUY=new B.bL("cpc","C\xf3digo de Processo Civil","CPC","Lei n\xba 13.105/2015","codigo",C.cZ,C.adx)
A.bUO=new B.bL("cpp","C\xf3digo de Processo Penal","CPP","Decreto-Lei n\xba 3.689/1941","codigo",C.fT,C.aeX)
A.bVo=new B.bL("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Lei n\xba 5.172/1966","codigo",C.am,C.a63)
A.bVl=new B.bL("cdc","C\xf3digo de Defesa do Consumidor","CDC","Lei n\xba 8.078/1990","codigo",C.eR,C.aaB)
A.bUF=new B.bL("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT","Decreto-Lei n\xba 5.452/1943","codigo",C.cF,C.a6n)
A.bTT=new B.bL("ctb","C\xf3digo de Tr\xe2nsito Brasileiro","CTB","Lei n\xba 9.503/1997","codigo",C.cp,C.aeH)
A.bTS=new B.bL("ce","C\xf3digo Eleitoral","CE","Lei n\xba 4.737/1965","codigo",C.er,C.aaH)
A.bTG=new B.bL("cpm","C\xf3digo Penal Militar","CPM","Decreto-Lei n\xba 1.001/1969","codigo",C.cK,C.a9q)
A.bV4=new B.bL("cppm","C\xf3digo de Processo Penal Militar","CPPM","Decreto-Lei n\xba 1.002/1969","codigo",C.eS,C.a6t)
A.bV_=new B.bL("cflor","C\xf3digo Florestal","CF/2012","Lei n\xba 12.651/2012","codigo",C.er,C.a8n)
A.bUT=new B.bL("ccom","C\xf3digo Comercial","CCom","Lei n\xba 556/1850","codigo",C.tX,C.aaq)
A.bUz=new B.bL("cba","C\xf3digo Brasileiro de Aeron\xe1utica","CBA","Lei n\xba 7.565/1986","codigo",C.iX,C.aeu)
A.bVL=new B.bL("cagua","C\xf3digo de \xc1guas","CAgua","Decreto n\xba 24.643/1934","codigo",C.fi,C.acP)
A.bTR=new B.bL("cmin","C\xf3digo de Minas","CMin","Decreto-Lei n\xba 227/1967","codigo",C.tM,C.aak)
A.bU0=new B.bL("ctel","C\xf3digo Brasileiro de Telecomunica\xe7\xf5es","CTel","Lei n\xba 4.117/1962","codigo",C.cx,C.a89)
A.bVy=new B.bL("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Lei n\xba 8.069/1990","estatuto",C.db,C.afh)
A.bUi=new B.bL("ei","Estatuto do Idoso","EI","Lei n\xba 10.741/2003","estatuto",C.cF,C.a5G)
A.bVa=new B.bL("epd","Estatuto da Pessoa com Defici\xeancia","PCD","Lei n\xba 13.146/2015","estatuto",C.or,C.afw)
A.bTW=new B.bL("eir","Estatuto da Igualdade Racial","EIR","Lei n\xba 12.288/2010","estatuto",C.al,C.afz)
A.bTX=new B.bL("ec","Estatuto da Cidade","EC","Lei n\xba 10.257/2001","estatuto",C.am,C.a8Q)
A.bVI=new B.bL("ed","Estatuto do Desarmamento","ED","Lei n\xba 10.826/2003","estatuto",C.ct,C.aeV)
A.bTK=new B.bL("eoab","Estatuto da OAB","EOAB","Estatuto da Advocacia e da OAB \xb7 Lei 8.906/94","estatuto",C.bb,C.aem)
A.bU4=new B.bL("et","Estatuto do Torcedor","ET","Lei n\xba 10.671/2003","estatuto",C.er,C.a81)
A.bUJ=new B.bL("ej","Estatuto da Juventude","EJ","Lei n\xba 12.852/2013","estatuto",C.BX,C.abb)
A.bUG=new B.bL("em","Estatuto dos Militares","EM","Lei n\xba 6.880/1980","estatuto",C.jZ,C.adI)
A.bVr=new B.bL("eind","Estatuto do \xcdndio","EInd","Lei n\xba 6.001/1973","estatuto",C.dD,C.ae5)
A.bUI=new B.bL("eterra","Estatuto da Terra","ETerra","Lei n\xba 4.504/1964","estatuto",C.dK,C.aeS)
A.bUk=new B.bL("emig","Estatuto da Migra\xe7\xe3o","EMig","Lei n\xba 13.445/2017","estatuto",C.fi,C.a6N)
A.bVm=new B.bL("eref","Estatuto do Refugiado","ERef","Lei n\xba 9.474/1997","estatuto",C.cx,C.a6Z)
A.bVC=new B.bL("emet","Estatuto da Metr\xf3pole","EMet","Lei n\xba 13.089/2015","estatuto",C.n4,C.adp)
A.bVH=new B.bL("emus","Estatuto dos Museus","EMus","Lei n\xba 11.904/2009","estatuto",C.bW,C.a9w)
A.bUA=new B.bL("eme","Estatuto Nacional da Microempresa","EME","LC n\xba 123/2006","estatuto",C.j0,C.afB)
A.bTY=new B.bL("epc","Estatuto da Pessoa com C\xe2ncer","EPC","Lei n\xba 14.238/2021","estatuto",C.cg,C.acG)
A.bVG=new B.bL("lep","Lei de Execu\xe7\xe3o Penal","LEP","Lei n\xba 7.210/1984","lei-especial",C.cK,C.ad8)
A.bUR=new B.bL("lmp","Lei Maria da Penha","LMP","Lei n\xba 11.340/2006","lei-especial",C.cg,C.a4T)
A.bU7=new B.bL("ld","Lei de Drogas","LD","Lei n\xba 11.343/2006","lei-especial",C.eS,C.aaf)
A.bVk=new B.bL("loc","Lei de Organiza\xe7\xe3o Criminosa","LOC","Lei n\xba 12.850/2013","lei-especial",C.hw,C.a7e)
A.bUc=new B.bL("laa","Lei de Abuso de Autoridade","LAA","Lei n\xba 13.869/2019","lei-especial",C.xd,C.afT)
A.bUP=new B.bL("lit","Lei de Intercepta\xe7\xe3o Telef\xf4nica","LIT","Lei n\xba 9.296/1996","lei-especial",C.cx,C.a8h)
A.bV2=new B.bL("l8112","Estatuto dos Servidores Federais","L8112","Lei n\xba 8.112/1990","lei-especial",C.bb,C.a9J)
A.bVt=new B.bL("lia","Lei de Improbidade Administrativa","LIA","Lei n\xba 8.429/1992","lei-especial",C.lP,C.ab4)
A.bU_=new B.bL("nll","Nova Lei de Licita\xe7\xf5es","NLL","Lei n\xba 14.133/2021","lei-especial",C.j2,C.aaN)
A.bUK=new B.bL("lms","Lei do Mandado de Seguran\xe7a","LMS","Lei n\xba 12.016/2009","lei-especial",C.f2,C.a9M)
A.bVF=new B.bL("lacp","Lei da A\xe7\xe3o Civil P\xfablica","LACP","Lei n\xba 7.347/1985","lei-especial",C.os,C.a5l)
A.bVB=new B.bL("lje","Lei dos Juizados Especiais","LJE","Lei n\xba 9.099/1995","lei-especial",C.j1,C.a7u)
A.bTL=new B.bL("lgpd","Lei Geral de Prote\xe7\xe3o de Dados","LGPD","Lei n\xba 13.709/2018","lei-especial",C.fi,C.aai)
A.bVu=new B.bL("mci","Marco Civil da Internet","MCI","Lei n\xba 12.965/2014","lei-especial",C.qp,C.af2)
A.bU1=new B.bL("lf","Lei de Fal\xeancias e Recupera\xe7\xe3o","LF","Lei n\xba 11.101/2005","lei-especial",C.tX,C.afN)
A.bVf=new B.bL("la","Lei de Arbitragem","LA","Lei n\xba 9.307/1996","lei-especial",C.oo,C.a7d)
A.bVd=new B.bL("li","Lei do Inquilinato","LI","Lei n\xba 8.245/1991","lei-especial",C.j0,C.a5j)
A.bUD=new B.bL("lrp","Lei de Registros P\xfablicos","LRP","Lei n\xba 6.015/1973","lei-especial",C.tM,C.a5M)
A.bV0=new B.bL("loman","Lei Org\xe2nica da Magistratura","LOMAN","LC n\xba 35/1979","lei-especial",C.jZ,C.a58)
A.bVp=new B.bL("lat","Lei Antiterrorismo","LAT","Lei n\xba 13.260/2016","lei-especial",C.n_,C.aac)
A.bUB=new B.bL("lindb","Lei de Introdu\xe7\xe3o \xe0s Normas do Direito Brasileiro","LINDB","Decreto-Lei n\xba 4.657/1942","lei-especial",C.eZ,C.adD)
A.bUC=new B.bL("lch","Lei de Crimes Hediondos","LCH","Lei n\xba 8.072/1990","lei-especial",C.hw,C.a5F)
A.bVi=new B.bL("ltort","Lei de Tortura","LTort","Lei n\xba 9.455/1997","lei-especial",C.f0,C.a9t)
A.bUj=new B.bL("lca","Lei de Crimes Ambientais","LCA","Lei n\xba 9.605/1998","lei-especial",C.KJ,C.adq)
A.bVw=new B.bL("lrac","Lei de Racismo","LRac","Lei n\xba 7.716/1989","lei-especial",C.f1,C.aez)
A.bVJ=new B.bL("llav","Lei de Lavagem de Dinheiro","LLav","Lei n\xba 9.613/1998","lei-especial",C.qb,C.aeB)
A.bUr=new B.bL("lpaf","Lei de Processo Administrativo Federal","LPAF","Lei n\xba 9.784/1999","lei-especial",C.C9,C.adh)
A.bUx=new B.bL("lrf","Lei de Responsabilidade Fiscal","LRF","LC n\xba 101/2000","lei-especial",C.n0,C.aa1)
A.bVK=new B.bL("lai","Lei de Acesso \xe0 Informa\xe7\xe3o","LAI","Lei n\xba 12.527/2011","lei-especial",C.qp,C.aeb)
A.bUe=new B.bL("lap","Lei da A\xe7\xe3o Popular","LAP","Lei n\xba 4.717/1965","lei-especial",C.cx,C.acK)
A.bUt=new B.bL("lcp","Lei de Contraven\xe7\xf5es Penais","LCP","Decreto-Lei n\xba 3.688/1941","lei-especial",C.eS,C.add)
A.bUv=new B.bL("ldb","Lei de Diretrizes e Bases da Educa\xe7\xe3o","LDB","Lei n\xba 9.394/1996","lei-especial",C.j2,C.afa)
A.bV7=new B.bL("lomp","Lei Org\xe2nica do Minist\xe9rio P\xfablico","LOMP","Lei n\xba 8.625/1993","lei-especial",C.f2,C.aec)
A.bVe=new B.bL("lsa","Lei das Sociedades por A\xe7\xf5es","LSA","Lei n\xba 6.404/1976","lei-especial",C.tX,C.aan)
A.bUH=new B.bL("lpi","Lei de Propriedade Industrial","LPI","Lei n\xba 9.279/1996","lei-especial",C.oo,C.afo)
A.bUQ=new B.bL("lda","Lei de Direitos Autorais","LDA","Lei n\xba 9.610/1998","lei-especial",C.fz,C.a7Q)
A.bV1=new B.bL("lace","Lei Anticorrup\xe7\xe3o Empresarial","LACE","Lei n\xba 12.846/2013","lei-especial",C.cK,C.aam)
A.bUX=new B.bL("lcon","Lei de Concess\xf5es","LCon","Lei n\xba 8.987/1995","lei-especial",C.iX,C.aaL)
A.bUu=new B.bL("lppp","Lei de PPPs","LPPP","Lei n\xba 11.079/2004","lei-especial",C.j2,C.a8f)
A.bUn=new B.bL("lhd","Lei do Habeas Data","LHD","Lei n\xba 9.507/1997","lei-especial",C.os,C.abI)
A.bVA=new B.bL("lmi","Lei do Mandado de Injun\xe7\xe3o","LMI","Lei n\xba 13.300/2016","lei-especial",C.cx,C.a5A)
A.bVb=new B.bL("lpp","Lei dos Partidos Pol\xedticos","LPP","Lei n\xba 9.096/1995","lei-especial",C.eZ,C.adM)
A.bUm=new B.bL("lele","Lei das Elei\xe7\xf5es","LEle","Lei n\xba 9.504/1997","lei-especial",C.qk,C.a6D)
A.bVn=new B.bL("lfl","Lei da Ficha Limpa","LFL","LC n\xba 135/2010","lei-especial",C.j1,C.a7g)
A.bVc=new B.bL("lcsf","Lei de Crimes contra o Sistema Financeiro","LCSF","Lei n\xba 7.492/1986","lei-especial",C.dD,C.a6d)
A.bTV=new B.bL("lpt","Lei de Prote\xe7\xe3o de Testemunhas","LPT","Lei n\xba 9.807/1999","lei-especial",C.jZ,C.a5m)
A.bVM=new B.bL("lpsu","Lei de Parcelamento do Solo Urbano","LPSU","Lei n\xba 6.766/1979","lei-especial",C.dK,C.abz)
A.bVq=new B.bL("lalp","Lei de Aliena\xe7\xe3o Parental","LAlP","Lei n\xba 12.318/2010","lei-especial",C.cg,C.aaE)
A.bUU=new B.bL("lalim","Lei de Alimentos","LAlim","Lei n\xba 5.478/1968","lei-especial",C.db,C.ad4)
A.bV6=new B.bL("lcade","Lei do CADE / Antitruste","LCADE","Lei n\xba 12.529/2011","lei-especial",C.lP,C.af5)
A.bTU=new B.bL("lsus","Lei do SUS","LSUS","Lei n\xba 8.080/1990","lei-especial",C.iZ,C.acM)
A.bUa=new B.bL("lbio","Lei de Biosseguran\xe7a","LBio","Lei n\xba 11.105/2005","lei-especial",C.qa,C.afL)
A.bV5=new B.bL("lci","Lei de Crimes Inform\xe1ticos","LCI","Lei n\xba 12.737/2012","lei-especial",C.qp,C.a5H)
A.bUp=new B.bL("line","Lei de Inelegibilidades","LIne","LC n\xba 64/1990","lei-especial",C.cx,C.acV)
A.bTP=new B.bL("lotcu","Lei Org\xe2nica do TCU","LOTCU","Lei n\xba 8.443/1992","lei-especial",C.jw,C.aek)
A.bVR=new B.bL("lle","Lei de Liberdade Econ\xf4mica","LLE","Lei n\xba 13.874/2019","lei-especial",C.oo,C.a5r)
A.bUh=new B.bL("ces","C\xf3digo de \xc9tica do Servidor P\xfablico","CES","Decreto n\xba 1.171/1994","lei-especial",C.jZ,C.a6B)
A.bVP=new B.bL("lmls","Marco Legal das Startups","LMLS","LC n\xba 182/2021","lei-especial",C.j0,C.a6J)
A.bU2=new B.bL("lrt","Reforma Tribut\xe1ria","LRT","LC n\xba 214/2025","lei-especial",C.n0,C.a50)
A.bU5=new B.bL("lei-desapropriacao","Lei de Desapropria\xe7\xe3o","LDES","Decreto-Lei n\xba 3.365/1941","lei-especial",C.fz,C.a57)
A.bTZ=new B.bL("lei-identificacao-criminal","Lei de Identifica\xe7\xe3o Criminal","LIC","Lei n\xba 12.037/2009","lei-especial",C.qk,C.ab5)
A.bUw=new B.bL("lei-adpf","Lei da ADPF","ADPF","Lei n\xba 9.882/1999","lei-especial",C.bb,C.adO)
A.bTO=new B.bL("lei-adi-adc","Lei da ADI e ADC","ADI/ADC","Lei n\xba 9.868/1999","lei-especial",C.lP,C.a7N)
A.bUM=new B.bL("lei-juizados-fazenda","Juizados Especiais da Fazenda P\xfablica","JEFP","Lei n\xba 12.153/2009","lei-especial",C.j1,C.a5w)
A.bUy=new B.bL("lei-juizados-federais","Juizados Especiais Federais","JEF","Lei n\xba 10.259/2001","lei-especial",C.iZ,C.afk)
A.bUd=new B.bL("lei-crimes-responsabilidade","Crimes de Responsabilidade","LCR","Lei n\xba 1.079/1950","lei-especial",C.eS,C.a8x)
A.bTQ=new B.bL("lei-crimes-tributario","Crimes contra a Ordem Tribut\xe1ria","LCOT","Lei n\xba 8.137/1990","lei-especial",C.dD,C.abm)
A.bU6=new B.bL("lei-defensoria","Lei Org\xe2nica da Defensoria P\xfablica","LODP","LC n\xba 80/1994","lei-especial",C.j2,C.a5e)
A.bVz=new B.bL("lei-governo-digital","Lei do Governo Digital","LGD","Lei n\xba 14.129/2021","lei-especial",C.fi,C.a4Y)
A.bV3=new B.bL("lei-residuos-solidos","Pol\xedtica Nacional de Res\xedduos S\xf3lidos","PNRS","Lei n\xba 12.305/2010","lei-especial",C.er,C.a7U)
A.bVx=new B.bL("lei-superendividamento","Lei do Superendividamento","LSUPER","Lei n\xba 14.181/2021","lei-especial",C.eR,C.a6m)
A.bTI=new B.bL("lei-greve","Lei de Greve","LGREV","Lei n\xba 7.783/1989","lei-especial",C.cK,C.a7J)
A.bVN=new B.bL("lei-prisao-temporaria","Lei de Pris\xe3o Tempor\xe1ria","LPTEMP","Lei n\xba 7.960/1989","lei-especial",C.hw,C.aeP)
A.bVO=new B.bL("lei-pacote-anticrime","Pacote Anticrime","PAC","Lei n\xba 13.964/2019","lei-especial",C.f0,C.afO)
A.bUg=new B.bL("lei-meio-ambiente","Pol\xedtica Nacional do Meio Ambiente","PNMA","Lei n\xba 6.938/1981","lei-especial",C.qa,C.aaW)
A.bVD=new B.bL("lei-recursos-hidricos","Pol\xedtica Nacional de Recursos H\xeddricos","PNRH","Lei n\xba 9.433/1997","lei-especial",C.iX,C.a9p)
A.bVE=new B.bL("lei-mediacao","Lei de Media\xe7\xe3o","LMED","Lei n\xba 13.140/2015","lei-especial",C.f2,C.abo)
A.bU8=new B.bL("lei-execucao-fiscal","Lei de Execu\xe7\xe3o Fiscal","LEF","Lei n\xba 6.830/1980","lei-especial",C.xc,C.a5u)
A.bV9=new B.bL("lei-henry-borel","Lei Henry Borel","LHB","Lei n\xba 14.344/2022","lei-especial",C.cg,C.a69)
A.bUl=new B.bL("lei-escuta-protegida","Lei da Escuta Protegida","LEPPROT","Lei n\xba 13.431/2017","lei-especial",C.n_,C.aa3)
A.bVg=new B.bL("lei-sinase","SINASE","SINASE","Lei n\xba 12.594/2012","lei-especial",C.cF,C.a6y)
A.bUs=new B.bL("lei-oscip","Lei das OSCIP","LOSCIP","Lei n\xba 9.790/1999","lei-especial",C.eZ,C.abJ)
A.bVh=new B.bL("lbps","Lei de Benef\xedcios da Previd\xeancia","LBPS","Lei n\xba 8.213/1991","previdenciario",C.iZ,C.afr)
A.bUL=new B.bL("lcss","Lei do Custeio da Seguridade Social","LCSS","Lei n\xba 8.212/1991","previdenciario",C.jv,C.acL)
A.bTM=new B.bL("lpc","Lei da Previd\xeancia Complementar","LPC","LC n\xba 109/2001","previdenciario",C.lT,C.a9u)
A.bTN=new B.bL("loas","Lei Org\xe2nica da Assist\xeancia Social","LOAS","Lei n\xba 8.742/1993","previdenciario",C.iZ,C.a6E)
A.bVv=new B.bL("ced2015","C\xf3digo de \xc9tica e Disciplina da OAB","CED/2015","C\xf3digo de \xc9tica e Disciplina (Resolu\xe7\xe3o 02/2015)","oab",C.ct,C.a8_)
A.bUb=new B.bL("ced1995","C\xf3digo de \xc9tica Hist\xf3rico de 1995","CED/1995","C\xf3digo de \xc9tica e Disciplina da OAB (Hist\xf3rico 1995)","oab",C.ct,C.adu)
A.bV8=new B.bL("reg_oab","Regulamento Geral da OAB","RG/OAB","Regulamento Geral do Estatuto da Advocacia e da OAB","oab",C.am,C.a6e)
A.bVs=new B.bL("prov205","Marketing e Publicidade na Internet","PROV. 205/21","Marketing e Publicidade Jur\xeddica na Internet","oab",C.al,C.acu)
A.bVQ=new B.bL("prov188","Investiga\xe7\xe3o Defensiva do Advogado","PROV. 188/18","Regulamenta o Exerc\xedcio da Investiga\xe7\xe3o Defensiva","oab",C.al,C.aaQ)
A.bUV=new B.bL("prov112","Sociedades de Advogados","PROV. 112/06","Sociedades Simples e Unipessoais de Advocacia","oab",C.al,C.abH)
A.bTH=new B.bL("prov144","Exame de Ordem Unificado","PROV. 144/11","Normas do Exame de Ordem Unificado Nacional","oab",C.al,C.abt)
A.bU3=new B.bL("res02","Aprova\xe7\xe3o do C\xf3digo de \xc9tica","RES. 02/15","Aprova o C\xf3digo de \xc9tica e Disciplina da OAB","oab",C.cF,C.a61)
A.bUS=new B.bL("res01","Regimento Interno do CFOAB","RES. 01/11","Regimento Interno do Conselho Federal da OAB","oab",C.cF,C.a4W)
A.aat=x([A.bVj,A.bU9,A.bUW,A.bUo,A.bTJ,A.bUf,A.bUq,A.bUE,A.bUZ,A.bUN,A.bUY,A.bUO,A.bVo,A.bVl,A.bUF,A.bTT,A.bTS,A.bTG,A.bV4,A.bV_,A.bUT,A.bUz,A.bVL,A.bTR,A.bU0,A.bVy,A.bUi,A.bVa,A.bTW,A.bTX,A.bVI,A.bTK,A.bU4,A.bUJ,A.bUG,A.bVr,A.bUI,A.bUk,A.bVm,A.bVC,A.bVH,A.bUA,A.bTY,A.bVG,A.bUR,A.bU7,A.bVk,A.bUc,A.bUP,A.bV2,A.bVt,A.bU_,A.bUK,A.bVF,A.bVB,A.bTL,A.bVu,A.bU1,A.bVf,A.bVd,A.bUD,A.bV0,A.bVp,A.bUB,A.bUC,A.bVi,A.bUj,A.bVw,A.bVJ,A.bUr,A.bUx,A.bVK,A.bUe,A.bUt,A.bUv,A.bV7,A.bVe,A.bUH,A.bUQ,A.bV1,A.bUX,A.bUu,A.bUn,A.bVA,A.bVb,A.bUm,A.bVn,A.bVc,A.bTV,A.bVM,A.bVq,A.bUU,A.bV6,A.bTU,A.bUa,A.bV5,A.bUp,A.bTP,A.bVR,A.bUh,A.bVP,A.bU2,A.bU5,A.bTZ,A.bUw,A.bTO,A.bUM,A.bUy,A.bUd,A.bTQ,A.bU6,A.bVz,A.bV3,A.bVx,A.bTI,A.bVN,A.bVO,A.bUg,A.bVD,A.bVE,A.bU8,A.bV9,A.bUl,A.bVg,A.bUs,A.bVh,A.bUL,A.bTM,A.bTN,A.bVv,A.bUb,A.bV8,A.bVs,A.bVQ,A.bUV,A.bTH,A.bU3,A.bUS],y.J)
A.bOc=new D.jv("C\xf3digos",C.kn,C.bb)
A.bO9=new D.jv("Estatutos",C.DM,C.fz)
A.bO8=new D.jv("Leis Penais",C.ex,C.cK)
A.bOb=new D.jv("OAB",C.df,C.ou)
A.bO6=new D.jv("Ordin\xe1rias",C.yi,C.fi)
A.bO2=new D.jv("Complementares",C.yi,C.qk)
A.bO7=new D.jv("Decretos",C.DM,C.iZ)
A.bO4=new D.jv("Decretos-Leis",C.DM,C.j0)
A.bO3=new D.jv("Leis Especiais",Ae.l8,C.cg)
A.aav=x([A.bOc,A.bO9,A.bO8,A.bOb,A.bO6,A.bO2,A.bO7,A.bO4,A.bO3,U.a4w],y.U)
A.F8=x([],D.J("q<vq>"))
A.abS=x([],y.s)
A.aPM=new B.of("codigos","C\xf3digos principais")
A.aPQ=new B.of("estatutos","Estatutos")
A.aPK=new B.of("leis-penais","Leis Penais")
A.aPR=new B.of("leis-especiais","Leis Especiais")
A.aPN=new B.of("ordinarias","Leis Ordin\xe1rias")
A.aPO=new B.of("complementares","Leis Complementares")
A.aPT=new B.of("decretos-leis","Decretos-Leis")
A.aPP=new B.of("decretos","Decretos")
A.aPL=new B.of("medidas-provisorias","Medidas Provis\xf3rias")
A.aPS=new B.of("oab","OAB")
A.FC=x([A.aPM,A.aPQ,A.aPK,A.aPR,A.aPN,A.aPO,A.aPT,A.aPP,A.aPL,A.aPS],D.J("q<of>"))
A.d7F={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xf3":12,"\xf2":13,"\xf4":14,"\xf5":15,"\xf6":16,"\xfa":17,"\xf9":18,"\xfb":19,"\xfc":20,"\xe7":21,"\xf1":22}
A.cU0=new D.a1(A.d7F,["a","a","a","a","a","e","e","e","e","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],y.w)
A.d7d={cf88:0,cp:1,cc:2,cpc:3,cpp:4,ctn:5,cdc:6,clt:7,ctb:8,ce:9,cpm:10,cppm:11,cflor:12,ccom:13,cba:14,cagua:15,cmin:16,ctel:17}
A.cZL=new D.a1(A.d7d,["Constitui\xe7\xe3o","Penal","Civil","Processo Civil","Processo Penal","Tribut\xe1rio","Consumidor","Trabalho","Tr\xe2nsito","Eleitoral","Penal Militar","Processo Penal Militar","Florestal","Comercial","Aeron\xe1utica","\xc1guas","Minas","Telecomunica\xe7\xf5es"],y.w)
A.d70={cp:0,cc:1,cf88:2,l8112:3,cpc:4,cpp:5,clt:6,ctn:7,cdc:8,eca:9,lbps:10,"lei-meio-ambiente":11}
A.z5=new D.a1(A.d70,["penal","civil","constitucional","administrativo","processo-civil","processo-penal","trabalho","tributario","consumidor","crianca-adolescente","previdenciario","ambiental"],y.w)
A.d8R={"C\xf3digos":0,Estatutos:1,"Leis Penais":2,OAB:3,"Ordin\xe1rias":4,Complementares:5,Decretos:6,"Decretos-Leis":7,"Leis Especiais":8,"Medidas Provis\xf3rias":9}
A.Qx=new D.a1(A.d8R,["codigos","estatutos","leis-penais","oab","ordinarias","complementares","decretos","decretos-leis","leis-especiais","medidas-provisorias"],y.w)
A.dPd=new D.ab(null,120,null,null)
A.dPw=new K.da(A.dPd,null)
A.dVJ=new D.o(!0,C.f,null,null,null,null,22,C.K,null,0.4,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dMy=new D.eI(C.cI,C.eE,4)
A.c4q=x([A.dMy],D.J("q<eI>"))
A.dXp=new D.o(!0,C.f,null,null,null,null,15,C.a9,null,-0.3,null,null,null,null,null,null,null,null,null,null,null,null,A.c4q,null,null,null)
A.dXx=new D.o(!0,C.f,null,null,null,null,13,C.a9,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e2M=new D.o(!0,O.fw,null,null,null,null,12.5,C.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ec3=new D.F("Ouvir o art. 5\xba do C\xf3digo Penal",null,null,null,null,null,null,null,null,null,null)
A.ee7=new D.F("Mostrar mais artigos",null,null,null,null,null,null,null,null,null,null)
A.ehl=new D.F("Limpar busca",null,null,null,null,null,null,null,null,null,null)
A.ehL=new D.F("P\xedlulas em breve",null,A0.wr,null,null,null,null,null,null,null,null)
A.el0=new D.F("Nenhuma lei encontrada",null,A4.dF,null,null,null,null,null,null,null,null)
A.emL=new D.F("Todas as leis",null,null,null,null,null,null,null,null,null,null)
A.feU=new D.z("voltar-topo-pilulas",y.O)})()};
(a=>{a["tak3hGwzTFQs0xe/Hsm8t73Xx3Y="]=a.current})($__dart_deferred_initializers__);