((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,R,S,T,U,V,C={
esk(d,e){if(A.n(e)==="blog-filosofos-01-platao")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/platao-narracao.mp3"
if(A.n(e)==="blog-senado-01-senado-federal")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-narracao.mp3"
if(A.n(e)==="blog-casos-01-suzane-von-richthofen")return y.b
return B.b.q(d)},
f2h(d,e){if(A.n(d)==="blog-filosofos-01-platao")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/platao-capa.webp"
if(A.n(d)==="blog-senado-01-senado-federal")return y.i
if(A.n(d)==="blog-casos-01-suzane-von-richthofen")return y.h
return B.b.q(e)},
a4J(d){var w=d==null?null:B.b.q(J.a0(d))
return w==null?"":w},
f9e(d){var w,v,u=B.b.q(d)
if(u===u.toUpperCase()){w=A.U("[A-Z\xc0-\xda]",!0,!1,!1,!1)
v=w.b.test(u)}else v=!1
if(!v)return u
return A.h5(u.toLowerCase(),A.U("(^\\p{L})|([:\u2014\u2013-]\\s*\\p{L})",!0,!1,!1,!0),new C.e25(),null)},
er1(d,e){return e*9/16+64+100.5*B.k.K(d,1,2)},
euV(d){var w,v,u,t,s,r,q,p,o,n,m=B.b.q(d),l=m.length
if(l===0)return B.u
w=A.a([],x.s)
for(v=0,u=0;u<l;++u){t=m[u]
s=u-v+1
if(A.dn(".!?;:",t,0)){r=u+1
q=r===l||m[r]===" "}else q=!1
if(!(t===","&&s>=95))p=t===" "&&s>=150
else p=!0
if(q&&s>=25||p){o=u+1
n=B.b.q(B.b.a_(m,v,o))
if(n.length!==0)w.push(n)
v=o
for(;;){if(!(v<l&&m[v]===" "))break;++v}u=v-1}}if(v<l){n=B.b.q(B.b.aC(m,v))
if(n.length!==0)w.push(n)}return w},
f98(d){var w=A.h5(d,A.U("\\[([^\\]]*)\\]\\((?:https?://[^)\\s]+)\\)",!0,!1,!1,!1),new C.e21(),null),v=A.U("https?://[^\\s)]+",!0,!1,!1,!1)
w=A.a5(w,v,"")
w=A.a5(w,"**","")
w=A.a5(w,"__","")
w=A.a5(w,"~~","")
w=A.a5(w,"`","")
v=A.U("(^|\\s)\\*([^*]+)\\*",!0,!1,!1,!1)
w=A.a5(w,v,"$1$2")
v=A.U("\\s+",!0,!1,!1,!1)
return B.b.q(A.a5(w,v," "))},
e1j(d){var w,v,u,t,s,r=A.a([],x.s),q=A.a5(d,"\r\n","\n").split("\n"),p=q.length,o=!1,n=0
for(;n<q.length;q.length===p||(0,A.J)(q),++n){w=B.b.q(q[n])
if(B.b.S(w,":::")){o=w!==":::"
continue}if(o)continue
if(w.length===0||B.b.S(w,"![")||B.b.S(w,"|")||w==="---"||w==="***"||B.b.S(w,"Foto:")||B.b.S(w,"Fonte:")||B.b.S(w,"Legenda:")||B.b.S(w,"Figura"))continue
v=A.U("^#{1,6}\\s+",!0,!1,!1,!1)
v=A.h6(w,v,"",0)
u=A.U("^[-*\u2022]\\s+",!0,!1,!1,!1)
v=A.h6(v,u,"",0)
u=A.U("^\\d+[.)]\\s+",!0,!1,!1,!1)
v=A.h6(v,u,"",0)
u=A.U("^>\\s?",!0,!1,!1,!1)
for(v=C.euV(A.h6(v,u,"",0)),u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t){s=C.f98(v[t])
if(s.length!==0)r.push(s)}o=!1}return r},
f3s(d,e,f){var w,v,u,t,s,r,q
if(d.length===0)return-1
w=e==null?null:B.m.ai(e.a,1000)
if(w==null)w=0
if(w<=0)return 0
v=B.k.K(B.m.ai(f.a,1000)/w,0,0.999999)
u=A.a([],x.X)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.J)(d),++s)u.push(d[s].length+12)
r=v*B.c.c1(u,0,new C.dXZ())
for(t=u.length,q=0;q<t;++q){r-=u[q]
if(r<0)return q}return d.length-1},
b6W(d){var w,v,u,t,s,r,q,p,o,n,m={},l=A.a5(d,"\r\n","\n").split("\n"),k=x.s,j=A.a([],k)
for(w=0;v=l.length,w<v;){u=l[w]
t=B.b.q(u)
if(t.length===0){++w
continue}if(B.b.S(t,":::")&&t!==":::"){s=A.a([u],k);++w
for(;;){u=w<v
if(!(u&&B.b.q(l[w])!==":::"))break
s.push(l[w]);++w}if(u){s.push(l[w]);++w}j.push(B.c.a5(s,"\n"))
continue}if(B.b.S(t,"|")){s=A.a([],k)
for(;;){if(!(w<v&&B.b.S(B.b.q(l[w]),"|")))break
s.push(l[w]);++w}j.push(B.c.a5(s,"\n"))
continue}j.push(u);++w}r=new C.e_H()
q=A.a([],k)
m.a=A.a([],k)
m.b=0
p=new C.e_G(m,q)
for(k=j.length,o=0;o<j.length;j.length===k||(0,A.J)(j),++o){s=j[o]
v=A.U("^#{1,6}\\s",!0,!1,!1,!1)
u=B.b.q(s)
if(v.b.test(u)&&m.b>300)p.$0()
n=r.$1(s)
v=m.b
if(v>0&&v+n>900)p.$0()
m.a.push(s)
m.b+=n}p.$0()
return q},
f5h(d,e){var w,v,u
if(d.length===0||e<0)return 0
for(w=0,v=0;u=d.length,v<u;++v){w+=C.e1j(d[v]).length
if(e<w)return v}return u-1},
dXY(d,e){var w=null
return new A.oj(A.nZ(d),B.b3,B.v,e,B.b5,w,w,A.v(B.v,D.a5i,B.h,B.eZ,w,w,w,w,w,w,w,w,w,w),w)},
eRe(d,e,f,g,h,i,j){return new C.u_(d,e,f,g,h,i,j)},
eRf(d){var w=J.S(d),v=w.h(d,"id"),u=C.a4J(w.h(d,"titulo")),t=C.a4J(w.h(d,"resumo")),s=C.f2h(w.h(d,"id"),C.a4J(w.h(d,"imagem_url"))),r=C.a4J(w.h(d,"categoria")),q=C.a4J(w.h(d,"tempo_leitura_min")),p=w.h(d,"id")
return new C.u_(v,u,t,s,r,q,C.esk(C.a4J(w.h(d,"audio_url")),p))},
e8o(d){var w=A.a([D.aB7],x.k)
B.c.v(w,$.ecX())
B.c.v(w,new A.V(d,new C.dNp(),A.a2(d).i("V<1>")))
return w},
eMy(){return new C.La(null)},
eQ7(d){var w=null
return A.h5(A.h5(A.h5(A.h5(d,A.U("\\*\\*([^\\*\\n]+?)\\s+\\*\\*",!0,!1,!1,!1),new C.cup(),w),A.U("\\*\\*([^\\*\\n]+?)\\*\\*(?=[a-zA-Z0-9\xc0-\xff])",!0,!1,!1,!1),new C.cuq(),w),A.U("(^|[^\\*])\\*([^\\*\\n]+?)\\s+\\*(?!\\*)",!0,!1,!1,!1),new C.cur(),w),A.U("[ \\t]+([.,;:!?])",!0,!1,!1,!1),new C.cus(),w)},
e25:function e25(){},
e21:function e21(){},
dXZ:function dXZ(){},
e_H:function e_H(){},
e_G:function e_G(d,e){this.a=d
this.b=e},
u_:function u_(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dNp:function dNp(){},
La:function La(d){this.a=d},
b0k:function b0k(d,e,f){var _=this
_.d=d
_.e=e
_.f=!0
_.w=_.r=!1
_.x=""
_.y=f
_.z="todas"
_.c=_.a=null},
d1x:function d1x(d,e){this.a=d
this.b=e},
d1y:function d1y(){},
d1z:function d1z(){},
d1A:function d1A(d,e){this.a=d
this.b=e},
d1B:function d1B(d){this.a=d},
d1I:function d1I(d,e){this.a=d
this.b=e},
d1v:function d1v(){},
d1w:function d1w(d){this.a=d},
d1M:function d1M(d){this.a=d},
d1L:function d1L(d,e){this.a=d
this.b=e},
d1N:function d1N(d){this.a=d},
d1O:function d1O(d){this.a=d},
d1K:function d1K(d){this.a=d},
d1P:function d1P(d){this.a=d},
d1Q:function d1Q(d,e){this.a=d
this.b=e},
d1J:function d1J(d,e){this.a=d
this.b=e},
d1R:function d1R(){},
d1S:function d1S(d,e){this.a=d
this.b=e},
d1U:function d1U(){},
d1T:function d1T(d,e){this.a=d
this.b=e},
d1D:function d1D(d){this.a=d},
d1E:function d1E(d,e){this.a=d
this.b=e},
d1C:function d1C(d,e){this.a=d
this.b=e},
d1G:function d1G(){},
d1F:function d1F(d,e,f){this.a=d
this.b=e
this.c=f},
d1H:function d1H(d,e){this.a=d
this.b=e},
TD:function TD(d,e){this.c=d
this.a=e},
akj:function akj(d,e,f,g,h){var _=this
_.d=""
_.e=!0
_.f=d
_.w=_.r=!1
_.x=-1
_.z=_.y=null
_.Q=e
_.as=f
_.at=g
_.ax=!1
_.ch=_.ay=0
_.CW=null
_.cx=!1
_.cy=0
_.db=h
_.dy=_.dx=null
_.fr=0
_.c=_.a=null},
ciM:function ciM(d){this.a=d},
ciL:function ciL(d,e){this.a=d
this.b=e},
ciN:function ciN(d){this.a=d},
ciK:function ciK(d){this.a=d},
ciF:function ciF(d){this.a=d},
ciH:function ciH(){},
cir:function cir(d,e){this.a=d
this.b=e},
ciy:function ciy(d){this.a=d},
ciz:function ciz(d){this.a=d},
cix:function cix(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ciw:function ciw(){},
cis:function cis(d,e){this.a=d
this.b=e},
ciA:function ciA(d,e){this.a=d
this.b=e},
cid:function cid(d){this.a=d},
cic:function cic(d){this.a=d},
cib:function cib(d,e,f){this.a=d
this.b=e
this.c=f},
cia:function cia(){},
cil:function cil(d,e){this.a=d
this.b=e},
cik:function cik(d,e){this.a=d
this.b=e},
cih:function cih(){},
cig:function cig(d){this.a=d},
cii:function cii(d,e,f){this.a=d
this.b=e
this.c=f},
cif:function cif(){},
cij:function cij(d,e,f){this.a=d
this.b=e
this.c=f},
cie:function cie(){},
ciD:function ciD(d,e){this.a=d
this.b=e},
ciE:function ciE(d){this.a=d},
ciC:function ciC(d){this.a=d},
ciB:function ciB(d){this.a=d},
cit:function cit(d,e){this.a=d
this.b=e},
ciu:function ciu(d){this.a=d},
civ:function civ(d){this.a=d},
cin:function cin(d){this.a=d},
cio:function cio(d){this.a=d},
cip:function cip(d,e){this.a=d
this.b=e},
cim:function cim(d){this.a=d},
ciq:function ciq(d){this.a=d},
ciG:function ciG(d){this.a=d},
ciI:function ciI(d,e){this.a=d
this.b=e},
ciJ:function ciJ(d){this.a=d},
a9r:function a9r(d,e){this.c=d
this.a=e},
aQY:function aQY(d,e){var _=this
_.d=$
_.cr$=d
_.az$=e
_.c=_.a=null},
ch0:function ch0(d){this.a=d},
aQZ:function aQZ(d,e,f){this.b=d
this.c=e
this.a=f},
aa1:function aa1(d,e){this.c=d
this.a=e},
aJB:function aJB(d,e,f){this.c=d
this.d=e
this.a=f},
bSP:function bSP(d){this.a=d},
abk:function abk(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aTN:function aTN(){this.d=0
this.c=this.a=null},
cup:function cup(){},
cuq:function cuq(){},
cur:function cur(){},
cus:function cus(){},
cun:function cun(d,e){this.a=d
this.b=e},
cuo:function cuo(d,e){this.a=d
this.b=e},
cum:function cum(){},
cuf:function cuf(d){this.a=d},
cul:function cul(d,e,f){this.a=d
this.b=e
this.c=f},
cug:function cug(){},
cuh:function cuh(d,e,f){this.a=d
this.b=e
this.c=f},
cuj:function cuj(){},
cui:function cui(d,e){this.a=d
this.b=e},
cuk:function cuk(d,e){this.a=d
this.b=e},
aso:function aso(){},
f9c(d){var w,v
for(w=0;w<5;++w){v=D.af4[w]
if(v.aoD(d))return v}return D.az2},
Mc:function Mc(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
c_p:function c_p(d){this.a=d},
a4R(d){var w,v
for(w=0;w<5;++w){v=D.acd[w]
if(v.a===A.n(d))return v}return null},
I5:function I5(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.e=g
_.f=h},
aKV:function aKV(d){this.a=d},
aHa:function aHa(d){this.a=d},
aCo:function aCo(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
brW:function brW(d){this.a=d},
brV:function brV(d){this.a=d},
aSC:function aSC(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
cqU:function cqU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cqV:function cqV(d){this.a=d},
a9v:function a9v(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
aR_:function aR_(d,e,f,g,h,i,j,k,l,m){var _=this
_.d=d
_.y=_.x=_.w=_.r=_.f=_.e=$
_.z=e
_.mb$=f
_.wI$=g
_.oC$=h
_.EW$=i
_.b4$=j
_.b2$=k
_.bS$=l
_.b6$=m
_.c=_.a=null},
ch2:function ch2(d){this.a=d},
ch1:function ch1(d){this.a=d},
aRM:function aRM(d,e,f){this.b=d
this.c=e
this.a=f},
asp:function asp(){},
b3m:function b3m(){}},D,W,F,X,Y,Z,A_,A0,A1,A2,A3,A4,K,A5,L,G,A6,A7,A8,A9,Aa,Ab,M,Ac,Ad,Ae,Af,Ag,Ah,Ai,Aj,Ak,Al,Am,An,Ao,Ap,E,Aq,Ar,As,At,Au,H,Av,Aw,N,Ax,Ay,O,P,Az,AA,I,AB,AC,AD,AE,Q,AF,AG
J=c[1]
A=c[0]
B=c[2]
R=c[303]
S=c[468]
T=c[605]
U=c[557]
V=c[609]
C=a.updateHolder(c[24],C)
D=c[586]
W=c[600]
F=c[88]
X=c[129]
Y=c[354]
Z=c[509]
A_=c[191]
A0=c[228]
A1=c[481]
A2=c[445]
A3=c[588]
A4=c[589]
K=c[592]
A5=c[597]
L=c[378]
G=c[306]
A6=c[587]
A7=c[284]
A8=c[247]
A9=c[604]
Aa=c[590]
Ab=c[594]
M=c[593]
Ac=c[388]
Ad=c[608]
Ae=c[353]
Af=c[606]
Ag=c[405]
Ah=c[406]
Ai=c[598]
Aj=c[161]
Ak=c[309]
Al=c[308]
Am=c[307]
An=c[206]
Ao=c[305]
Ap=c[483]
E=c[280]
Aq=c[430]
Ar=c[550]
As=c[602]
At=c[566]
Au=c[131]
H=c[227]
Av=c[524]
Aw=c[183]
N=c[87]
Ax=c[601]
Ay=c[599]
O=c[591]
P=c[392]
Az=c[502]
AA=c[374]
I=c[292]
AB=c[595]
AC=c[607]
AD=c[596]
AE=c[603]
Q=c[278]
AF=c[269]
AG=c[538]
C.u_.prototype={
aJ(){var w=this
return A.a6(["id",w.a,"titulo",w.b,"resumo",w.c,"imagem_url",w.d,"categoria",w.e,"tempo_leitura_min",w.f,"audio_url",w.r],x.N,x.z)},
gaq(){return this.b}}
C.La.prototype={
J(){var w=A.a([D.aB7],x.k)
B.c.v(w,$.ecX())
return new C.b0k(w,A.as(x.N),new A.cq(B.aX,$.aA()))}}
C.b0k.prototype={
a1(){this.a7()
this.BU()},
m(){var w=this.y
w.a4$=$.aA()
w.Y$=0
this.Z()},
BU(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$BU=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$BU)
case 6:r=e
k=r.fh("blog_lidos_v1")
if(k==null)k=A.a([],x.s)
s.e=A.ho(k,A.a2(k).c)
q=A.bh(J.w(r.a,"blog_home_cache_v4"))
if(q!=null&&q.length!==0&&s.c!=null)s.l(new C.d1x(s,q))
u=1
w=5
break
case 3:u=2
g=t.pop()
p=A.a3(g)
o=A.al(g)
w=5
break
case 2:w=1
break
case 5:u=8
k=$.b5().b
k===$&&A.e()
w=11
return A.b(k.a3("blog_edicao_posts").aB(0,"id, titulo, resumo, imagem_url, categoria, tempo_leitura_min, audio_url").ab("publicado",!0).cl(0,"data_publicacao",!1).bH(1000).aH(0,B.bf),$async$BU)
case 11:n=e
k=J.dB(n,x.P)
k=new A.ab(k,C.erj(),A.N(k).i("ab<b7.E,u_>")).bK(0,new C.d1y())
i=A.I(k,k.$ti.i("L.E"))
m=i
w=12
return A.b(A.bj(),$async$BU)
case 12:l=e
k=m
h=A.a2(k).i("ab<1,X<c,@>>")
k=A.I(new A.ab(k,new C.d1z(),h),h.i("at.E"))
w=13
return A.b(l.aW("String","blog_home_cache_v4",B.R.bn(k,null)),$async$BU)
case 13:if(s.c!=null)s.l(new C.d1A(s,m))
u=1
w=10
break
case 8:u=7
f=t.pop()
if(s.c!=null)s.l(new C.d1B(s))
w=10
break
case 7:w=1
break
case 10:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$BU,v)},
gayX(){var w,v,u,t,s=A.as(x.N)
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u].e
if(t.length!==0)s.E(0,t)}w=A.I(s,s.$ti.c)
B.c.ek(w)
return w},
gbj4(){var w=B.b.q(this.x),v=this.d,u=A.a2(v).i("V<1>")
w=A.I(new A.V(v,new C.d1I(this,w.toLowerCase()),u),u.i("L.E"))
return w},
NZ(d){return this.bec(d)},
bec(d){var w=0,v=A.m(x.H),u,t=this,s,r
var $async$NZ=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t.e.E(0,A.n(d.a))
w=3
return A.b(A.bj(),$async$NZ)
case 3:s=f
r=t.e
r=A.I(r,A.N(r).c)
w=4
return A.b(s.aW("StringList","blog_lidos_v1",r),$async$NZ)
case 4:if(t.c==null){w=1
break}t.l(new C.d1v())
r=t.c
r.toString
A.dI(B.y,null,new C.d1w(d),null,r,!0,!0,!0,B.pV,null,null,!1,!1,x.H)
case 1:return A.k(u,v)}})
return A.l($async$NZ,v)},
A(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="PlayfairDisplay",h=x.w,g=A.ad(a6,B.X,h).w.a.a>=1024,f=g?32:16,e=g?0:A.ad(a6,B.bw,h).w.r.b,d=g?225:250+e,a0=k.gbj4(),a1=g?d:d-32,a2=A.axj(j,D.ffl,k.y,B.o,D.ff7,new C.d1M(k),j,"Digite artigo, tema ou palavra-chave\u2026","Busque rapidamente por n\xfamero do artigo, sigla do c\xf3digo ou palavra-chave","Tudo do Direito, em segundos"),a3=A.cN(0,new A.qx(A.dY("assets/images/blog/blog-filosofo-roxo.webp",D.WH,j,j,j,j,j,!1,B.b5,B.b3,!0,j,j,j,j,j),D.WH,!0,j),j,0,0,0),a4=x.W,a5=A.cN(0,new A.c8(new A.t(j,j,j,j,j,new A.aZ(B.aW,B.aQ,B.O,A.a([B.C.j(0.85),B.C.j(0.25),B.C.j(0.1)],a4),A6.rz,j),B.l),B.ax,j,j),j,0,0,0)
a4=A.cN(0,new A.c8(new A.t(j,j,j,j,j,new A.aZ(B.a2,B.aE,B.O,A.a([B.oQ.j(0.85),B.K,B.K],a4),j,j),B.l),B.ax,j,j),j,0,0,0)
w=x.p
v=A.a([],w)
if(!g)v.push(new A.dV(new C.d1N(a6),"Voltar",j))
else v.push(Ac.od)
u=k.w?B.o:B.C.j(0.4)
v.push(A.ca(j,A.v(j,D.bvs,B.h,j,j,new A.t(u,j,A.ai(k.w?B.o:B.f.j(0.1),1),j,j,j,B.af),j,48,j,j,j,j,j,48),B.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new C.d1O(k),j,j,j,j,j,j,j,j,j,j,j,!1,B.at))
v=A.b8(j,A.F(v,B.i,j,B.es,B.e,0,j),j,j,16,16,e+20,j)
u=g?40:20
t=g?40:20
s=A.d("Blog Jur\xeddico",j,j,j,j,j,A.ae(j,j,B.f,j,B.ae,j,j,j,i,j,j,g?34:26,B.bG,j,B.V,j,1.05,!0,j,-0.4,j,j,j,j,j,j),j,j,j)
r=A.v(j,j,B.h,j,j,new A.t(B.f.j(0.4),j,j,A.r(999),j,j,B.l),j,34,j,j,j,j,j,2)
q=A.ae(j,j,B.f.j(0.9),j,B.ae,j,j,j,i,j,j,12,B.bG,j,j,j,1.25,!0,j,j,j,j,j,j,j,j)
t=A.a([new E.dm(new A.aK(B.Q,j,B.Y,B.t,A.a([new A.B(new A.P(0,a1,0,0),a2,j),A.b8(j,A.v(j,new A.aK(B.Q,j,B.Y,B.t,A.a([a3,a5,a4,D.dA3,A1.w4,D.dAb,v,A.b8(36,A.x(A.a([s,B.a_,new A.b6(B.oE,A.F(A.a([r,B.ah,A.a1(A.yY(B.c3,j,j,j,B.en,j,j,!0,j,A.bB(A.a([D.e1d,A.bB(j,j,j,j,j,j,j,j,j,D.axY,""+k.gayX().length+" trilhas"),D.e1E,A.bB(j,j,j,j,j,j,j,j,j,D.axY,""+k.d.length+" artigos"),D.e0H],x.R),j,j,j,j,j,j,j,j,q,j),B.ag,j,j,B.aM,B.bE),1)],w),B.i,j,B.d,B.e,0,j),j)],w),B.n,j,B.d,B.e,0,B.j),j,j,u,t,j,j)],w),j),B.a0,j,j,Ar.xg,j,d,j,j,j,j,j,j),j,j,0,0,0,j)],w),j),j)],w)
if(k.w){a1=A.r(16)
a2=A.ai(B.o.j(0.3),1)
t.push(new E.dm(new A.B(new A.P(f,16,f,0),A.v(j,A.x(A.a([D.dQ7,B.M,A.d("Artigos profundos, did\xe1ticos e sem juridiqu\xeas, divididos em trilhas fundamentais. Cada trilha re\xfane artigos com tabelas comparativas, exemplos pr\xe1ticos e an\xe1lises dos bastidores do poder.",j,j,j,j,j,A.ae(j,j,B.f.j(0.65),j,j,j,j,j,j,j,j,12,j,j,j,j,1.55,!0,j,j,j,j,j,j,j,j),j,j,j)],w),B.n,j,B.d,B.e,0,B.j),B.h,j,j,new A.t(B.y,j,a2,a1,j,j,B.l),j,j,j,j,B.ad,j,j,j),j),j))}if(k.d.length!==0&&k.x.length===0)for(p=0;p<5;++p){o=D.af4[p]
if(B.c.aN(k.d,new C.d1P(o)))t.push(new E.dm(k.bmf(o,f),j))}a1=A.a([],w)
a2=A.a([A2.SN,D.dI8,D.dCk],x.L)
for(a3=k.gayX(),a4=a3.length,p=0;p<a3.length;a3.length===a4||(0,A.J)(a3),++p){n=a3[p]
a2.push(new A.W(n,n))}a3=a2.length
p=0
for(;p<a2.length;a2.length===a3||(0,A.J)(a2),++p){m=a2[p]
a4=m.a
a5=k.z===a4?B.o:B.qx
v=new A.ao(999,999)
l=new A.av(B.f.j(0.1),1,B.D,-1)
a4=k.z===a4?B.f:B.a4
a1.push(new A.B(Aq.iO,A.ca(j,A.v(B.v,A.d(m.b,j,j,j,j,j,new A.u(!0,a4,j,j,j,j,12.5,B.q,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j),B.h,j,P.oB,new A.t(a5,j,new A.br(l,l,l,l),new A.aD(v,v,v,v),j,j,B.l),j,j,j,j,A3.yo,j,j,j),B.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new C.d1Q(k,m),j,j,j,j,j,j,j,j,j,j,j,!1,B.at),j))}t.push(new E.dm(new A.B(new A.P(f,24,f,0),A.x(A.a([A.dp(A.F(a1,B.i,j,B.d,B.e,0,j),j,B.E,j,j,j,j,!1,B.a9),B.aR],w),B.n,j,B.d,B.e,0,B.j),j),j))
if(k.f&&k.d.length===0)t.push(new A.iJ(new A.P(f,0,f,110),new A.ry(new A.po(new C.d1R(),3,!0,!0,!0,0,A.xI(),j),j),j))
else{a1=a0.length
if(a1===0)t.push(D.dXU)
else if(g){if(a1>60)a1=60
h=A.ad(a6,B.X,h).w
a2=A.bO(a6,B.bq)
a2=a2==null?j:a2.gbU()
t.push(new A.iJ(new A.P(f,0,f,110),A_.aIK(!0,!0,new A.kT(3,14,14,1,C.er1((a2==null?B.aM:a2).b1(0,1),(h.a.a-f*2-28)/3)),new C.d1S(k,a0),a1),j))}else{h=a1>60?60:a1
t.push(new A.iJ(new A.P(f,0,f,110),A0.KN(new C.d1T(k,a0),h,j,new C.d1U()),j))}}return A.v(j,E.oc(j,j,j,j,t),B.h,B.L,j,j,j,j,j,j,j,j,j,j)},
bmf(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.d,i=A.a2(j).i("V<1>"),h=A.I(new A.V(j,new C.d1D(d),i),i.i("L.E"))
if(h.length===0)return B.ba
j=d.a
w=j==="casos-juridicos"?248:228
i=d.e
v=A.a([i.j(0.92),A4.a_e],x.W)
u=A.ai(d.f.j(0.45),1)
t=A.r(20)
s=A.a([new A.bt(0,B.am,i.j(0.35),B.fC,22)],x.V)
r=B.C.j(0.32)
q=A.ai(B.f.j(0.35),1)
p=A.r(16)
p=A.v(k,A.am(d.d,B.f,k,k,k,28),B.h,k,k,new A.t(r,k,q,p,k,k,B.l),k,52,k,k,k,k,k,52)
q=x.p
r=A.a1(A.x(A.a([A.d(d.b,k,k,k,k,k,D.ef1,k,k,k),B.cz,A.d(d.c,k,k,k,k,k,A.ae(k,k,B.f.j(0.82),k,k,k,k,k,k,k,k,12,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k)],q),B.n,k,B.d,B.e,0,B.j),1)
o=A.r(999)
n=h.length
m=n===1?"artigo":"artigos"
v=A.v(k,A.F(A.a([p,B.cd,r,B.ah,A.ca(k,A.v(B.v,A.d(""+n+" "+m,k,k,k,k,k,A.ae(k,k,i,k,k,k,k,k,k,k,k,11.5,k,k,B.q,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),B.h,k,P.oB,new A.t(B.f,k,k,o,k,k,B.l),k,k,k,k,B.pb,k,k,k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.d1E(l,h),k,k,k,k,k,k,k,k,k,k,k,!1,B.at)],q),B.i,k,B.d,B.e,0,k),B.h,k,k,new A.t(k,k,u,t,s,new A.aZ(B.aI,B.b2,B.O,v,k,k),B.l),k,k,k,k,B.ad,k,k,k)
s=l.c
s.toString
s=A.bO(s,B.bq)
i=s==null?k:s.gbU()
return A.x(A.a([new A.B(new A.P(e,24,e,0),v,k),B.a8,new A.a9(k,C.er1((i==null?B.aM:i).b1(0,1),w),G.h2(!0,k,k,new C.d1F(l,h,w),A.bV(h,0,A.cu(10,"count",x.r),A.a2(h).c).gD(0),k,new A.P(e,0,0,0),k,B.qi,B.a9,new C.d1G(),!1),k)],q),B.n,new A.z("carrossel-blog-"+j,x.O),B.d,B.e,0,B.j)},
ayW(d,e,f){var w,v,u,t,s,r,q=null,p=d.e,o=C.f9c(p),n=o.a==="casos-juridicos",m=A.r(20),l=n?o.e.j(0.85):B.f.j(0.1)
l=A.ai(l,n?1.6:1)
w=n?A.a([new A.bt(0,B.am,o.e.j(0.38),B.fC,22)],x.V):q
v=x.p
u=A.a([],v)
t=d.d
if(t.length!==0)u.push(C.dXY(t,720))
else u.push(A.v(q,q,B.h,D.a_v,q,q,q,q,q,q,q,q,q,q))
if(n)B.c.v(u,A.a([A.cN(0,new A.c8(new A.t(q,q,q,q,q,new A.aZ(B.aQ,B.aW,B.O,A.a([B.K,B.C.j(0.18),D.a_v.j(0.88)],x.W),B.dJ,q),B.l),B.ax,q,q),q,0,0,0),A.b8(12,A.lC(B.v,-0.04,A.v(q,D.epj,B.h,q,q,new A.t(B.cZ,q,q,A.r(4),A.a([new A.bt(0,B.am,B.C.j(0.45),B.kd,8)],x.V),q,B.l),q,q,q,q,Ag.kJ,q,q,q),q),q,q,12,q,q,q)],v))
if(f!=null){t=B.cZ.j(0.9)
s=A.ai(B.c6.j(0.4),1)
r=A.r(999)
u.push(A.b8(q,A.v(B.v,A.d(A.n(f),q,q,q,q,q,D.ef4,q,q,q),B.h,q,D.aJ4,new A.t(t,q,s,r,q,q,B.l),q,q,q,q,B.he,q,q,q),q,q,10,q,10,q))}if(this.e.k(0,A.n(d.a)))u.push(A.b8(q,A.v(q,D.eqV,B.h,q,q,new A.t(B.o,q,q,A.r(999),q,q,B.l),q,q,q,q,B.he,q,q,q),q,q,q,10,10,q))
t=A.a([],v)
if(p.length!==0)t.push(A.d(p.toUpperCase(),q,1,B.x,q,q,A.ae(q,q,o.f,q,q,q,q,q,q,q,q,10,q,q,B.V,q,q,!0,q,1.2,q,q,q,q,q,q),q,q,q))
t.push(B.ai)
t.push(A.d(C.f9e(d.b),q,2,B.x,q,q,D.e3l,q,q,q))
p=d.c
if(p.length!==0)B.c.v(t,A.a([B.ai,A.d(p,q,2,B.x,q,q,A.ae(q,q,B.f.j(0.6),q,q,q,q,q,q,q,q,12.5,q,q,q,q,1.45,!0,q,q,q,q,q,q,q,q),q,q,q)],v))
t.push(B.z)
p=A.a([],v)
s=d.f
if(s.length!==0)B.c.v(p,A.a([D.bts,Ah.j2,new A.bR(1,B.ap,A.d(s+" min",q,1,B.x,q,q,B.q5,q,q,q),q)],v))
p.push(B.bJ)
if(d.r.length!==0)B.c.v(p,A.a([D.bw3,B.N],v))
p.push(D.bd8)
p.push(D.bvM)
t.push(A.F(p,B.i,q,B.d,B.e,0,q))
return A.ca(q,A.v(q,A.x(A.a([new I.jj(1.7777777777777777,new A.aK(B.Q,q,B.bK,B.t,u,q),q),new A.B(B.ad,A.x(t,B.n,q,B.d,B.e,0,B.j),q)],v),B.n,q,B.d,B.e,0,B.j),B.a0,q,q,new A.t(B.y,q,l,m,w,q,B.l),q,q,q,q,q,q,q,e),B.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new C.d1H(this,d),q,q,q,q,q,q,q,q,q,q,q,!1,B.at)},
ayV(d){return this.ayW(d,null,null)}}
C.TD.prototype={
J(){return new C.akj(A.pM(),new A.cg(null,x.A),A.EO(0,1),A.pM(),B.u)}}
C.akj.prototype={
a1(){var w,v=this
v.a7()
if(A.n(v.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a4R(v.a.c.a)!=null){w=C.a4R(v.a.c.a)
w=w==null?null:w.f
v.d=w==null?y.c:w
v.e=!1}v.Ji()
w=v.f
v.y=w.gabr().cZ(new C.ciM(v))
w=w.ac
v.z=new A.e9(w,w.$ti.i("e9<1>")).cZ(new C.ciN(v))
v.a_B()
v.Hv()},
m(){var w=this,v=w.dy
if(v!=null)v.V(0)
v=w.y
if(v!=null)v.V(0)
v=w.z
if(v!=null)v.V(0)
w.as.m()
w.at.m()
w.f.m()
w.Z()},
bQl(){$.aM.p1$.push(new C.ciF(this))},
Ji(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Ji=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.ax){w=1
break}t=4
o=r.at
w=7
return A.b(o.adE(A.GE().ao("assets/assets/audio/blog/transicao-pagina.mp3").p(0),!1),$async$Ji)
case 7:w=8
return A.b(o.hq(0.32),$async$Ji)
case 8:r.ax=!0
t=2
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
return A.l($async$Ji,v)},
K0(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$K0=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.Ji(),$async$K0)
case 3:if(!r.ax){w=1
break}t=5
o=r.at
w=8
return A.b(o.h_(0,B.Z),$async$K0)
case 8:w=9
return A.b(o.hq(0.32),$async$K0)
case 9:o.ej(0).c4(new C.ciH())
t=2
w=7
break
case 5:t=4
m=s.pop()
q=A.a3(m)
p=A.al(m)
w=7
break
case 4:w=2
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$K0,v)},
Rb(d){var w,v,u=this,t=B.m.K(d,0,1+(u.e?B.u:C.b6W(u.d)).length-1)
if(t===u.ay||u.as.f.length===0)return
w=u.c
w.toString
v=u.as
if(A.ad(w,B.ak,x.w).w.ax)v.aa2(t)
else v.zK(t,B.aw,Aa.fQ)},
bh6(d){var w=this
if(d===w.ay)return
w.l(new C.cir(w,d))
w.K0()},
ax9(d){var w,v,u=this,t=A.n(u.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a4R(u.a.c.a)!=null?2:1
if(d<t)w=0
else{v=u.e?B.u:C.b6W(u.d)
w=1+C.f5h(v,d-t)}if(w!==u.ay)u.Rb(w)
else u.bQl()},
bgZ(d){var w,v,u,t=this
if(d instanceof A.pl){t.ch=0
return!1}if(d instanceof A.wI){t.ch=t.ch+d.e
w=new A.aN(Date.now(),0,!1)
v=t.CW
u=v==null||w.cR(v).a>65e4
if(u&&t.ch>48){t.CW=w
t.ch=0
t.Rb(t.ay+1)}else if(u&&t.ch<-48){t.CW=w
t.ch=0
t.Rb(t.ay-1)}}return!1},
a_B(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$a_B=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(A.n(r.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a4R(r.a.c.a)!=null){n=C.a4R(r.a.c.a)
n=n==null?null:n.f
r.d=n==null?y.c:n
if(r.c!=null)r.l(new C.ciy(r))
w=1
break}t=4
n=$.b5().b
n===$&&A.e()
n=n.a3("blog_edicao_posts").aB(0,"conteudo_md")
m=r.a.c.a
w=7
return A.b(n.ab("id",m==null?A.UZ(m):m).ev().aH(0,B.bf),$async$a_B)
case 7:q=e
n=q
r.d=C.a4J(n==null?null:J.w(n,"conteudo_md"))
t=2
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
case 6:if(r.c!=null)r.l(new C.ciz(r))
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$a_B,v)},
CS(d){return this.bG7(d)},
bG7(d){var w=0,v=A.m(x.P),u,t,s,r,q,p
var $async$CS=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=3
return A.b(F.auZ(d),$async$CS)
case 3:p=f
if(p==null||p.length===0){u=A.K(x.N,x.z)
w=1
break}try{t=B.R.bx(0,p,null)
s=x.N
r=x.z
s=x.f.b(t)?A.bX(t,s,r):A.K(s,r)
u=s
w=1
break}catch(o){u=A.K(x.N,x.z)
w=1
break}case 1:return A.k(u,v)}})
return A.l($async$CS,v)},
Hv(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$Hv=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(Q.nf("blog_favoritos_v1",null,null),$async$Hv)
case 2:t=e
w=3
return A.b(u.CS("blog_avaliacoes_v1"),$async$Hv)
case 3:s=e
w=4
return A.b(u.CS("blog_comentarios_v1"),$async$Hv)
case 4:r=e
if(u.c!=null)u.l(new C.cix(u,t,s,r))
return A.k(null,v)}})
return A.l($async$Hv,v)},
OL(d){return this.biu(d)},
biu(d){var w=0,v=A.m(x.H),u=this,t
var $async$OL=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.CS("blog_avaliacoes_v1"),$async$OL)
case 2:t=f
J.bv(t,A.n(u.a.c.a),B.m.K(d,1,5))
w=3
return A.b(F.Vn("blog_avaliacoes_v1",B.R.bn(t,null)),$async$OL)
case 3:if(u.c!=null)u.l(new C.cis(u,d))
return A.k(null,v)}})
return A.l($async$OL,v)},
HB(d){return this.bo7(d)},
bo7(d){var w=0,v=A.m(x.H),u,t=this,s,r,q
var $async$HB=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=B.b.q(d)
if(q.length===0){w=1
break}w=3
return A.b(t.CS("blog_comentarios_v1"),$async$HB)
case 3:s=f
r=A.I(t.db,x.N)
r.push(q)
J.bv(s,A.n(t.a.c.a),r)
w=4
return A.b(F.Vn("blog_comentarios_v1",B.R.bn(s,null)),$async$HB)
case 4:if(t.c!=null)t.l(new C.ciA(t,r))
case 1:return A.k(u,v)}})
return A.l($async$HB,v)},
bd_(){var w=null,v=this.c
v.toString
A.dI(B.qx,w,new C.cid(this),w,v,!0,!0,!1,B.pV,w,w,!1,!1,x.H)},
bj1(){var w=null,v=new A.cq(B.aX,$.aA()),u=this.c
u.toString
A.dI(B.qx,w,new C.cil(this,v),w,u,!0,!0,!0,B.pV,w,w,!1,!1,x.H).fz(v.gey())},
CX(d){var w,v=this
if(v.c==null)return
w=v.dy
if(w!=null)w.V(0)
v.l(new C.ciD(v,d))
v.dy=A.cD(B.ab,new C.ciE(v))},
OM(){var w=0,v=A.m(x.H),u=this,t,s,r,q
var $async$OM=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:q=J
w=2
return A.b(Q.nf("blog_favoritos_v1",null,null),$async$OM)
case 2:t=q.uh(e)
s=u.cx
r=u.a
if(s)t.I(0,A.n(r.c.a))
else t.E(0,A.n(r.c.a))
s=A.I(t,A.N(t).c)
w=3
return A.b(AF.A7("blog_favoritos_v1",s,null,null),$async$OM)
case 3:if(u.c!=null){u.l(new C.ciB(u))
u.CX(u.cx?"Artigo favoritado.":"Artigo removido dos favoritos.")}return A.k(null,v)}})
return A.l($async$OM,v)},
a_C(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$a_C=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
p=$.rY()
o=s.a.c
n=o.b
w=6
return A.b(p.hE(0,A7.tJ(null,null,n,n+"\n\n"+o.c)),$async$a_C)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
r=A.a3(l)
q=A.al(l)
if(s.c!=null)s.CX("N\xe3o foi poss\xedvel abrir o compartilhamento agora.")
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$a_C,v)},
a_G(d,e,f,g){var w=null,v=A.r(999),u=A.am(d,g?B.c6:B.f,w,w,w,23)
return A.oz(A.aG(!1,v,!0,new A.a9(w,58,A.x(A.a([u,B.cz,new A.cM(B.aV,B.v,B.h,A.d(e,w,1,w,w,w,A.ae(w,w,g?B.c6:B.f,w,w,w,w,w,w,w,w,11,w,w,B.q,w,1.1,!0,w,w,w,w,w,w,w,w),w,w,w),w)],x.p),B.i,w,B.aq,B.e,0,B.j),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),e)},
bjg(d,e,f){return this.a_G(d,e,f,!1)},
azf(d,e,f,g,h,i){var w=null,v=e?B.o:B.o.j(0.35),u=e?8:0,t=B.o.j(0.5),s=e?d:new C.cit(this,f)
return A.oz(A.b3(!1,B.H,!0,w,A.aG(!1,w,!0,new A.a9(48,48,A.am(h,B.f.j(e?1:0.45),w,w,w,22),w),B.b8,!0,w,w,w,w,g,w,w,w,w,w,w,s,w,w,w,w,w,w,w),B.h,v,u,w,t,B.b8,w,w,B.T),i)},
bjl(){var w=this,v=w.azf(new C.ciu(w),w.ay>0,"Voc\xea j\xe1 est\xe1 na primeira tela do artigo.",D.fkZ,B.rb,"Voltar tela"),u=w.ay
return A.x(A.a([v,B.a_,w.azf(new C.civ(w),u<1+(w.e?B.u:C.b6W(w.d)).length-1,"Voc\xea j\xe1 est\xe1 na \xfaltima tela do artigo.",D.fmX,Az.pf,"Descer tela")],x.p),B.i,null,B.d,B.F,0,B.j)},
t3(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$t3=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=r.r?3:4
break
case 3:++r.fr
w=5
return A.b(r.f.dl(0),$async$t3)
case 5:if(r.c!=null)r.l(new C.cin(r))
w=1
break
case 4:m=r.a.c
q=C.esk(m.r,m.a)
if(J.aq(q)===0){r.CX("A narra\xe7\xe3o gravada deste artigo ainda est\xe1 sendo gerada.")
w=1
break}p=++r.fr
if(r.c!=null){r.l(new C.cio(r))
r.ax9(r.x)}t=7
w=!r.w?10:11
break
case 10:m=J.xL(q,"assets/")
w=m?12:14
break
case 12:w=15
return A.b(r.f.adE(A.GE().ao("assets/"+q).p(0),!1),$async$t3)
case 15:w=13
break
case 14:m=r.f
w=J.xL(q,"assets/")?16:18
break
case 16:w=19
return A.b(m.b24(q,!1),$async$t3)
case 19:w=17
break
case 18:w=20
return A.b(m.adE(q,!1),$async$t3)
case 20:A.a7b(q,!1)
case 17:case 13:r.w=!0
case 11:if(!J.D(p,r.fr)||r.c==null){w=1
break}m=r.f
w=21
return A.b(m.hq(1),$async$t3)
case 21:w=22
return A.b(m.hD(1),$async$t3)
case 22:l=m.k3
w=(l.e.b!==B.bh?l.gB(0):null).a.a===B.mQ?23:24
break
case 23:w=25
return A.b(m.h_(0,B.Z),$async$t3)
case 25:case 24:if(!J.D(p,r.fr)||r.c==null){w=1
break}m.ej(0).c4(new C.cip(r,p))
t=2
w=9
break
case 7:t=6
j=s.pop()
o=A.a3(j)
n=A.al(j)
m=r.w=!1
if(r.c!=null?J.D(p,r.fr):m){r.l(new C.ciq(r))
r.CX("A narra\xe7\xe3o n\xe3o conseguiu come\xe7ar agora.")}w=9
break
case 6:w=2
break
case 9:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$t3,v)},
bUH(){var w,v,u,t,s,r=this,q=null,p=new C.ciG(r),o=r.c
o.toString
w=x.w
o=A.ad(o,B.X,w).w
v=r.c
v.toString
v=B.m.K(B.k.a6(o.a.a*A.ad(v,B.fc,w).w.b),720,1600)
o=x.V
u=A.lC(B.v,-0.035,A.v(q,D.eiX,B.h,q,q,new A.t(B.cZ,q,q,A.r(4),A.a([new A.bt(0,B.am,B.C.j(0.5),B.mO,12)],o),q,B.l),q,q,q,q,B.qZ,q,q,q),q)
t=r.c
t.toString
w=A.ad(t,B.X,w).w
t=A.r(6)
o=A.a([new A.bt(0,B.am,B.C.j(0.55),B.rZ,24)],o)
s=x.p
return new A.fz(r.gaf7(),new A.aK(B.Q,q,B.bK,B.t,A.a([new X.a7P(D.b9G,new A.oj(y.h,B.b3,B.v,v,B.b5,q,q,q,q),q),D.b2L,A.dp(A.x(A.a([u,new A.a9(q,w.a.b*0.24,q,q),A.lC(B.v,-0.012,A.v(q,A.x(A.a([D.eoX,B.z,p.$2(0,A.d(r.a.c.b,q,q,q,q,q,D.e3g,q,q,q)),B.a8,p.$2(1,A.d(r.a.c.c,q,q,q,q,q,D.e6l,q,q,q)),B.by,D.dQp,B.a_,D.ety],s),B.n,q,B.d,B.e,0,B.j),B.h,q,q,new A.t(q,q,q,t,o,D.a5T,B.l),q,q,q,q,D.b8s,q,q,1/0),q)],s),B.n,q,B.d,B.e,0,B.j),q,B.E,q,D.b8i,B.m1,q,!1,B.B)],s),q),q,x.S)},
bUG(){var w,v,u,t,s,r,q,p=this,o=null
if(A.n(p.a.c.a)==="blog-casos-01-suzane-von-richthofen")w=p.bUH()
else{w=x.p
v=A.a([],w)
u=p.a.c.d
if(u.length!==0)v.push(A.dO(B.jW,new I.jj(1.7777777777777777,C.dXY(u,1080),o),B.a0,o))
u=A.d(p.a.c.e.toUpperCase(),o,o,o,o,o,D.e87,o,o,o)
t=p.x===0
s=t?p.Q:o
t=t?B.o.j(0.42):B.K
r=A.r(8)
s=A.a([u,B.M,A.v(o,A.d(p.a.c.b,o,o,o,o,o,D.e2h,o,o,o),B.h,o,o,new A.t(t,o,o,r,o,o,B.l),o,o,s,o,O.NB,o,o,o)],w)
u=p.a.c.f
if(u.length!==0)B.c.v(s,A.a([B.a_,A.d(u+" min de leitura",o,o,o,o,o,B.bz,o,o,o)],w))
u=p.a.c.c
if(u.length!==0)B.c.v(s,A.a([B.by,A.d(u,o,o,o,o,o,A.ae(o,o,B.f.j(0.82),o,o,o,o,o,o,o,o,16,o,o,o,o,1.65,!0,o,o,o,o,o,o,o,o),o,o,o)],w))
s.push(B.iA)
if(p.e)for(q=0;q<6;++q){w=new A.ao(8,8)
s.push(A.v(o,o,B.h,o,o,new A.t(B.f.j(0.07),o,o,new A.aD(w,w,w,w),o,o,B.l),o,16,o,B.bm,o,o,o,o))}else{u=C.b6W(p.d)
if(1+u.length>1)s.push(A.F(A.a([D.btR,B.b_,A.a1(A.d("Des\xe7a para ler o artigo completo, tela por tela.",o,o,o,o,o,A.ae(o,o,B.f.j(0.75),o,o,o,o,o,o,o,o,13.5,o,o,B.q,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),1)],w),B.i,o,B.d,B.e,0,o))}v.push(new A.B(D.b8J,A.x(s,B.n,o,B.d,B.e,0,B.j),o))
w=new A.fz(p.gaf7(),A.dp(A.x(v,B.n,o,B.d,B.e,0,B.j),o,B.E,o,B.W,B.m1,o,!1,B.B),o,x.S)}return w},
bUQ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="blog-casos-01-suzane-von-richthofen"
for(w=0,v=0;v<d;++v)w+=C.e1j(e[v]).length
u=C.e1j(e[d]).length
t=k.x
s=t-(A.n(k.a.c.a)===i?2:1)
r=s>=w&&s<w+u
t=A.n(k.a.c.a)===i?D.aLl:j
q=x.p
p=A.a([],q)
if(A.n(k.a.c.a)===i)p.push(A.cN(0,new C.a9r(d,j),j,0,0,0))
o=k.a.c
o=A.d(o.e.toUpperCase(),j,1,B.x,j,j,A.ae(j,j,A.n(o.a)===i?B.eB:B.c6,j,j,j,j,j,j,j,j,10.5,j,j,B.V,j,j,!0,j,1.3,j,j,j,j,j,j),j,j,j)
n=e[d]
m=A.n(k.a.c.a)
l=r?k.Q:j
p.push(A.dp(A.x(A.a([o,B.ai,new C.abk(n,w,s,l,m===i,k.gbH2(),j)],q),B.n,j,B.d,B.e,0,B.j),j,B.E,j,D.b8Q,B.m1,j,!1,B.B))
return new A.fz(k.gaf7(),A.v(j,new A.aK(B.Q,j,B.Y,B.t,p,j),B.h,j,j,t,j,j,j,j,j,j,j,j),j,x.S)},
A(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.e?B.u:C.b6W(i.d),f=1+g.length,e=A.ad(a3,B.X,x.w).w,d=A.Qv(!1,B.t,i.as,new C.ciI(i,g),f,D.feD,i.gbh5(),!0,B.B),a0=B.C.j(0.55),a1=A.ai(B.o.j(0.55),1),a2=A.r(999)
a2=A.b8(h,A.v(h,A.d("Tela "+(i.ay+1)+" de "+f,h,h,h,h,h,D.e8b,h,h,h),B.h,h,h,new A.t(a0,h,a1,a2,h,h,B.l),h,h,D.ffH,h,B.fh,h,h,h),h,h,h,16,52,h)
a1=A.b8(118,i.bjl(),h,h,h,16,h,h)
a0=A.b8(h,A.aP(A.oz(A.b3(!1,B.H,!0,h,A.aG(!1,A.r(999),!0,new A.a9(64,48,A.aP(A.v(h,U.ES,B.h,h,h,new A.t(B.C.j(0.45),h,h,A.r(999),h,h,B.l),h,30,h,h,h,h,h,64),h,h,h),h),h,!0,h,h,h,h,D.fiO,h,h,h,h,h,h,new C.ciJ(a3),h,h,h,h,h,h,h),B.h,h,0,h,h,h,h,h,B.hF),"Abaixar artigo"),h,h,h),h,h,0,0,10,h)
w=B.y.j(0.97)
v=A.ai(B.o.j(0.45),1)
u=A.r(32)
t=x.V
s=A.a([new A.bt(0,B.am,B.o.j(0.35),B.hI,34),B.XT],t)
r=i.cx
q=r?B.dr:B.ci
r=A.a1(i.a_G(q,"Favoritar",i.gbj3(),r),1)
q=i.cy>0
p=q?K.hU:M.jC
q=A.a1(i.a_G(p,"Avaliar",i.gbcZ(),q),1)
p=i.r
o=p?"Pausar narra\xe7\xe3o":"Ouvir narra\xe7\xe3o"
n=A.r(999)
m=i.gbge()
l=A.ai(B.y,4)
t=A.a([new A.bt(0,B.am,B.o.j(0.55),B.iv,22)],t)
k=i.r
j=k?B.nO:B.ds
p=A.b8(h,new A.EM(A.v(h,new A.fb(A.am(j,B.f,new A.z(k,x.l),h,h,34),S.dU,h,B.ac,B.ac,A.oH(),A.hW(),h),B.h,h,h,new A.t(h,h,l,h,t,D.c3u,B.af),h,72,h,h,h,h,h,72),p,B.o,72,h),h,h,h,h,-56,h)
t=A.b8(h,A.ca(B.bs,h,B.E,!1,D.fo2,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,m,h,h,h,h,h,h,h,h,h,h,h,!1,B.at),116,h,0,0,-56,h)
l=x.p
l=A.a([d,a2,a1,a0,A.b8(0,new A.bK(B.aW,h,h,new A.b6(B.BO,new A.B(B.a0Q,A.v(h,A.cp(!0,A.F(A.a([r,q,A.a1(A.oz(A.aG(!1,n,!0,new A.a9(92,58,new A.aK(B.v,h,B.Y,B.h,A.a([p,t,A.b8(0,A.d(k?"Pausar":"Ouvir",h,h,h,h,h,D.e4Y,h,h,h),h,h,h,h,h,h)],l),h),h),h,!0,h,h,h,h,h,h,h,h,h,h,h,m,h,h,h,h,h,h,h),o),1),A.a1(i.bjg(Ab.mr,"Compartilhar",i.gbj2()),1),A.a1(i.a_G(B.fU,"Comentar",i.gbj0(),i.db.length!==0),1)],l),B.d7,h,B.d,B.e,0,h),B.W,!1),B.h,h,h,new A.t(w,h,v,u,s,h,B.l),h,h,D.ffC,B.DH,B.dV,h,h,h),h),h),h),h,h,0,0,h,h)],l)
if(i.dx!=null){d=B.y.j(0.97)
a0=A.ai(B.o.j(0.55),1)
a1=A.r(16)
a2=i.dx
a2.toString
l.push(A.b8(132,new A.dL(!0,A.b4(h,h,h,A.v(h,A.d(a2,h,h,h,h,h,D.edg,h,h,h),B.h,h,h,new A.t(d,h,a0,a1,D.cwl,h,B.l),h,h,D.ffp,h,AA.ed,h,h,h),!1,h,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.S,h),h),h,h,16,76,h,h))}return new A.a9(h,e.a.b,new A.aK(B.Q,h,B.Y,B.t,l,h),h)}}
C.a9r.prototype={
J(){return new C.aQY(null,null)}}
C.aQY.prototype={
gPQ(){var w,v=this,u=v.d
if(u===$){w=A.bH(null,B.a0y,null,1,null,v)
v.d!==$&&A.aW()
v.d=w
u=w}return u},
ah(){var w,v,u=this
u.b5()
w=u.c
w.toString
if(A.ad(w,B.ak,x.w).w.ax)u.gPQ().aR(0)
else{w=u.gPQ()
v=w.r
if(!(v!=null&&v.a!=null))w.uO(0,!0)}},
m(){this.gPQ().m()
this.b94()},
A(d){var w=null
return new A.dL(!0,new A.da(A.cS(this.gPQ(),new C.ch0(this),w,w),w),w)}}
C.aQZ.prototype={
ag(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
$.ar()
w=A.aC()
w.r=B.eZ.j(0.045).gB(0)
for(v=a3.a,u=a3.b,t=34;t<v;t+=34)a2.bQ(new A.q(t,0),new A.q(t,u),w)
for(s=34;s<u;s+=34)a2.bQ(new A.q(0,s),new A.q(v,s),w)
$.ar()
r=A.aC()
r.r=B.eB.j(0.1).gB(0)
r.b=B.aB
r.c=2
q=v-58
p=u-150
a2.aX(new A.q(q,p),42,r)
a2.aX(new A.q(q,p),31,r)
o=A.aC()
o.r=B.eB.j(0.05).gB(0)
a2.aX(new A.q(v-6,70),54,o)
a2.aX(new A.q(2,u-90),64,o)
n=A.aC()
n.r=B.eB.j(0.16).gB(0)
p=this.b
m=46+26*p
q=v-13
a2.b7(A.d4(new A.ac(q,0,q+3.5,0+m),B.iZ),n)
a2.aX(new A.q(v-11.2,m+3),3.4,n)
q=1-p
l=28+18*q
a2.b7(A.d4(new A.ac(2,0,5,0+l),B.iZ),n)
a2.aX(new A.q(3.5,l+3),2.8,n)
k=A.aC()
k.r=B.eB.j(0.22).gB(0)
k.c=1.2
k.b=B.aB
v-=12
a2.bQ(new A.q(12,120),new A.q(v,210),k)
a2.bQ(new A.q(v,u-260),new A.q(12,u-170),k)
j=A.aC()
j.r=B.eB.j(0.5).gB(0)
j.c=1.6
j.b=B.aB
v=A.a([],x.g)
for(i=u-220,h=this.c,g=0;g<5;++g)v.push(new A.q(11+(B.m.a2(g+h,2)===0?0:5),90+g*i/4))
i=$.ar()
h=A.a([],x.v)
f=new A.bi(i.r,B.a7,null,null,h)
f.H(new A.c3(B.c.gN(v).a,0))
for(i=v.length,e=0;e<v.length;v.length===i||(0,A.J)(v),++e){d=v[e]
a0=new A.aY(d.a,d.b)
h.push(a0)
a1=f.f
if(a1!=null)a0.bw(a1)
f.bC()}f.H(new A.aY(B.c.gam(v).a,u))
a2.b0(f,j)
for(g=0;g<v.length;++g){u=B.m.a2(g,2)===0?p:q
i=v[g]
$.ar()
h=new A.cG(B.aG,B.az,B.aP,B.aS,B.aK)
h.r=B.eB.j(0.28).gB(0)
a2.aX(i,5*(0.75+0.25*u),h)
h=v[g]
u=new A.cG(B.aG,B.az,B.aP,B.aS,B.aK)
u.r=B.eB.gB(0)
a2.aX(h,2.6,u)}},
bj(d){return d.b!==this.b||d.c!==this.c}}
C.aa1.prototype={
A(d){var w=null
return new A.dL(!0,A.lC(B.v,this.c,A.v(w,w,B.h,w,w,new A.t(w,w,w,A.r(4),A.a([new A.bt(0,B.am,B.C.j(0.25),B.dZ,3)],x.V),D.c3D,B.l),w,9,D.fhR,w,w,w,w,34),w),w)}}
C.aJB.prototype={
A(d){var w,v
if(A.ad(d,B.ak,x.w).w.ax)return this.d
w=this.c
v=B.m.K(w,0,8)*90
return A.fp(new C.bSP(v),this.d,B.aw,A.cI(0,0,620+v,0,0),new A.z("surgimento-caso-blog-"+w,x.O),null,new A.aL(0,1,x.t),x.i)},
gnL(){return this.c}}
C.abk.prototype={
J(){return new C.aTN()}}
C.aTN.prototype={
OK(d){return this.bcC(d)},
bcC(d){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$OK=A.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:n=A.jT(d)
m=!1
if(n!=null)p=n.gew()==="http"||n.gew()==="https"
else p=!1
w=p?2:3
break
case 2:u=5
w=8
return A.b(A.je(n,B.ei,null),$async$OK)
case 8:m=f
u=1
w=7
break
case 5:u=4
l=t.pop()
r=A.a3(l)
q=A.al(l)
w=7
break
case 4:w=1
break
case 7:case 3:if(!m&&s.c!=null)s.a.w.$1("N\xe3o foi poss\xedvel abrir este link agora.")
return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$OK,v)},
yb(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.R)
for(w=d;w.length!==0;){v=$.exQ().br(w)
if(v==null){m.push(new A.bo(w,n,n,B.a3,n,n,n,n,n,n,e))
break}u=v.b
t=u.index
if(t>0){s=B.b.a_(w,0,t)
m.push(new A.bo(s,n,n,B.a3,n,n,n,n,n,n,e))}s=u[1]
if(s!=null){r=u[2]
r.toString
q=s
q.toString
if(B.b.q(q).length===0)s="Abrir link"
else{s=s
s.toString}m.push(new A.tT(A.ca(n,A.d(s,n,n,n,n,n,e.UK(B.c6,B.ae),n,n,n),B.E,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.cun(this,r),n,n,n,n,n,n,n,n,n,n,n,!1,B.at),B.w1,B.br,n))}else{s=u[3]
if(s!=null||u[4]!=null){p=s
if(p==null){s=u[4]
s.toString
p=s}s=A.U("[^a-zA-Z\xc0-\xff]",!0,!1,!1,!1)
o=A.a5(p,s,"")
s=e.pM(o.length>=3&&o===o.toUpperCase()?D.CT:B.c6,B.q)
m.push(new A.bo(p,n,n,B.a3,n,n,n,n,n,n,s))}else{s=u[5]
if(s!=null){r=e.aSr(B.to)
m.push(new A.bo(s,n,n,B.a3,n,n,n,n,n,n,r))}else{s=u[6]
if(s!=null){r=e.KJ(B.bG)
m.push(new A.bo(s,n,n,B.a3,n,n,n,n,n,n,r))}else{s=u[7]
if(s!=null){r=e.c3P(AB.eD,"monospace",14)
m.push(new A.bo(s,n,n,B.a3,n,n,n,n,n,n,r))}else{s=u[8]
if(s!=null){s=s
s.toString
m.push(new A.tT(A.ca(n,A.d(s,n,n,n,n,n,e.UK(B.c6,B.ae),n,n,n),B.E,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.cuo(this,s),n,n,n,n,n,n,n,n,n,n,n,!1,B.at),B.w1,B.br,n))}}}}}}w=B.b.aC(w,t+u[0].length)}return m},
a4O(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=C.euV(d),k=l.length
if(k===0)return new A.an0(!1,A.eO(A.bB(n.yb(d,e),m,m,m,m,m,m,m,m,m,m),m,m,m,e,m))
w=n.d
k=w+k
n.d=k
v=n.a.e
u=v>=w&&v<k
t=A.a([],x.R)
for(k=e.b,v=x.q,s=0;s<l.length;++s){r=n.a
q=w+s===r.e
if(q)r=r.r?B.ar.j(0.45):B.o.j(0.48)
else r=m
if(q)p=A.a([new A.eX((n.a.r?B.ar:B.c6).j(0.85),B.G,12)],v)
else p=m
o=e.c3O(r,k,p)
B.c.v(t,n.yb(l[s],o))
if(s<l.length-1)t.push(new A.bo(" ",m,m,B.a3,m,m,m,m,m,m,o))}return new A.an0(u,A.eO(A.bB(t,m,m,m,m,m,m,m,m,m,m),m,m,m,e,m))},
a0o(d){var w=d.a&&this.a.f!=null,v=d.b
return w?new A.hh(v,this.a.f):v},
ayY(d){var w=B.b.q(d),v=x.e
w=A.I(new A.ab(A.a(B.b.a_(w,1,w.length-1).split("|"),x.s),new C.cum(),v),v.i("at.E"))
return w},
bj_(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=new C.cuf(e),h=new C.cul(k,d,g)
if(d==="personagens"){w=A.a([i.$1(Y.rf),B.a8],x.p)
for(v=x.t,u=x.Y,t=0;t<f.length;++t)w.push(new A.oA(new A.aL(0,1,v),new C.cug(),new A.eh(new C.cuh(k,f,t),j),B.aw,new A.aS(1000*(450+t*140)),j,j,u))
return h.$1(A.x(w,B.n,j,B.d,B.e,0,B.j))}if(d==="cenas"){w=i.$1(D.bs_)
return h.$1(A.x(A.a([w,B.ai,A.d("Arraste para o lado e veja as cenas reais",j,j,j,j,j,(k.a.r?D.i0:D.i1).ww(12.5,1.4),j,j,j),B.z,new A.a9(j,292,G.h2(!0,j,j,new C.cui(k,f),f.length,new A.z("carrossel-cenas-blog-"+g,x.O),j,j,j,B.a9,new C.cuj(),!1),j)],x.p),B.n,j,B.d,B.e,0,B.j))}if(d==="destaque"){w=A.a([i.$1(AD.lr),B.z],x.p)
for(v=f.length,s=0;s<f.length;f.length===v||(0,A.J)(f),++s){r=f[s]
u=(k.a.r?D.i0:D.i1).ww(16,1.55)
q=k.yb(r,u)
w.push(new A.B(A5.kG,A.eO(new A.bo(j,q,j,B.a3,j,j,j,j,j,j,j),j,j,j,u,j),j))}return h.$1(A.x(w,B.n,j,B.d,B.e,0,B.j))}if(d==="quadros")return h.$1(A.x(A.a([i.$1(Ai.yZ),B.a8,A.d9(new C.cuk(k,f))],x.p),B.n,j,B.d,B.e,0,B.j))
w=x.p
v=A.a([i.$1(Ay.im),B.a8],w)
for(t=0;u=f.length,t<u;t=o){u=t===u-1?B.o.j(0.38):B.f.j(0.06)
p=new A.av(t===f.length-1?B.c6:B.o.j(0.45),1,B.D,-1)
q=new A.ao(16,16)
o=t+1
n=A.v(B.v,A.d(""+o,j,j,j,j,j,B.iC,j,j,j),B.h,j,j,D.aJN,j,28,j,j,j,j,j,28)
m=f[t]
l=(k.a.r?D.i0:D.i1).ww(15,1.5)
m=k.yb(m,l)
u=A.a([A.v(j,A.F(A.a([n,B.ah,new A.aQ(1,B.P,A.eO(new A.bo(j,m,j,B.a3,j,j,j,j,j,j,j),j,j,j,l,j),j)],w),B.n,j,B.d,B.e,0,j),B.h,j,j,new A.t(u,j,new A.br(p,p,p,p),new A.aD(q,q,q,q),j,j,B.l),j,j,j,j,B.hy,j,j,1/0)],w)
if(t<f.length-1)u.push(D.aRq)
B.c.v(v,u)}return h.$1(A.x(v,B.n,j,B.d,B.e,0,B.j))},
A(c7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=this,c4=null,c5="|",c6=c3.a
c3.d=c6.d
c6=c6.c
w=C.eQ7(A.a5(c6,"\r\n","\n")).split("\n")
c6=x.p
v=A.a([],c6)
for(u=x.T,t=x.V,s=x.O,r=x.E,q=x.s,p=0,o=0,n=0;m=w.length,n<m;){l=w[n]
k=B.b.q(l)
if(k.length===0){++n
continue}j=$.eyj().br(k)
if(j!=null){l=j.b
i=l[1]
i.toString
l=l[2]
l.toString
h=B.b.q(l);++n
g=A.a([],q)
for(;;){if(!(n<m&&B.b.q(w[n])!==":::"))break
f=B.b.q(w[n])
if(f.length!==0)g.push(f);++n}++n
e=p+1
v.push(c3.bj_(i,h,g,p))
p=e
continue}d=$.eyK().br(k)
if(d!=null){m=d.b
l=m[1]
l.toString
a0=B.b.q(l)
l=c3.a.r
i=l?6:0
if(l){l=B.f.j(0.72)
a1=new A.av(B.eB.j(0.55),1,B.D,-1)
a2=new A.ao(20,20)
a2=new A.t(l,c4,new A.br(a1,a1,a1,a1),new A.aD(a2,a2,a2,a2),A.a([new A.bt(0,B.am,B.eZ.j(0.18),B.fC,18)],t),c4,B.l)
l=a2}else l=c4
a2=new A.ao(16,16)
a3=a0.length===0
a4=a3?"Imagem do artigo":a0
m=m[2]
m.toString
m=A.nZ(m)
a5=A.v(B.v,D.a5i,B.h,B.eZ,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4)
m=A.a([A.v(c4,new A.ut(new A.aD(a2,a2,a2,a2),B.a0,new A.ko(new A.ou(c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,!0,c4,c4,c4,c4,c4,c4,c4,a4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,B.S,c4,c4,c4,c4),!1,!1,c4,!1,!1,new I.jj(1.6,new A.oj(m,B.b3,B.v,1080,B.b5,c4,c4,a5,c4),c4),c4),c4),B.h,c4,c4,l,c4,c4,c4,c4,new A.P(i,i,i,i),c4,c4,c4)],c6)
if(!a3&&a0!=="imagem"&&a0!=="ilustracao")m.push(new A.B(Z.N3,A.d(a0,c4,c4,c4,c4,c4,D.ebX,B.I,c4,c4),c4))
v.push(new A.B(L.kH,A.x(m,B.i,c4,B.d,B.e,0,B.j),c4));++n
continue}i=!1
if(B.b.S(k,c5))if(B.b.cS(k,c5)){i=l.length
if(1>i)A.az(A.fL(1,0,i,c4,c4))
i=A.dn(l,c5,1)}a2=!1
if(i){i=n+1
if(i<m){i=w[i]
a2=A.U("^\\|[\\s:\\-|]+\\|$",!0,!1,!1,!1)
i=B.b.q(i)
i=a2.b.test(i)}else i=a2}else i=a2
if(i){a6=c3.ayY(l)
n+=2
a7=A.a([],r)
for(;;){l=!1
if(n<m){i=w[n]
a2=B.b.q(i)
if(B.b.S(a2,c5))if(B.b.cS(a2,c5)){l=i.length
if(1>l)A.az(A.fL(1,0,l,c4,c4))
l=A.dn(i,c5,1)}}if(!l)break
a7.push(c3.ayY(w[n]));++n}a8=o+1
m=c3.a.r?B.CG:D.aZB
a1=new A.av(B.o.j(0.55),1,B.D,-1)
l=new A.ao(18,18)
i=A.a([new A.bt(0,B.am,B.o.j(0.22),B.iv,18)],t)
a2=Aw.bT8(B.o.j(0.35))
a3=c3.a.r?B.eZ:D.aZl
a4=A.a([],c6)
for(a5=a6.length,a9=0;a9<a6.length;a6.length===a5||(0,A.J)(a6),++a9){b0=a6[a9]
b1=(c3.a.r?D.i0:D.i1).a7O(B.c6,13,B.q)
b2=c3.yb(b0,b1)
a4.push(new A.B(B.hd,A.eO(new A.bo(c4,b2,c4,B.a3,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,b1,c4),c4))}a3=A.a([new H.kp(new A.t(a3,c4,c4,c4,c4,c4,B.l),a4)],u)
for(a4=a7.length,a9=0;a9<a7.length;a7.length===a4||(0,A.J)(a7),++a9){b3=a7[a9]
a5=A.a([],c6)
for(b0=0;b0<a6.length;++b0){b1=b0<b3.length?b3[b0]:""
b2=(c3.a.r?D.i0:D.i1).ww(13,1.45)
b1=c3.yb(b1,b2)
a5.push(new A.B(B.hd,A.eO(new A.bo(c4,b1,c4,B.a3,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,b2,c4),c4))}a3.push(new H.kp(c4,a5))}v.push(A.v(c4,new A.KK(B.a9,!1,c4,c4,c4,H.a0e(a2,a3,c4,W.Y5,Av.tl),B.E,c4,c4),B.a0,c4,c4,new A.t(m,c4,new A.br(a1,a1,a1,a1),new A.aD(l,l,l,l),i,c4,B.l),c4,c4,new A.z("tabela-blog-"+o,s),L.kH,c4,c4,c4,c4))
o=a8
continue}b4=$.eA6().br(k)
if(b4!=null){m=b4.b
b5=m[1].length
m=m[2]
m.toString
l=A.U("[^a-zA-Z\xc0-\xff]",!0,!1,!1,!1)
b6=A.a5(m,l,"")
b7=b6.length>=3&&b6===b6.toUpperCase()
l=b5===1
if(l)i=24
else i=b5===2?20:16
a2=c3.a.r
a3=a2?D.i0:D.i1
if(l)a4=24
else a4=b5===2?20:18
a5=b7?0.4:0
if(a2)l=D.aZT
else if(l)l=B.c6
else l=b5===2?D.CT:B.c6
v.push(new A.B(new A.P(0,i,0,10),c3.a0o(c3.a4O(m,a3.c4k(l,B.ae,"PlusJakartaSans",a4,B.V,1.25,a5))),c4));++n
continue}f=$.eyR().br(k)
b8=$.ezw().br(k)
m=f==null
if(!m||b8!=null){b9=!m?"\u2022":A.n(b8.b[1])+"."
c0=m?c4:f.b[1]
if(c0==null){m=b8.b[2]
m.toString
c0=m}m=A.d(b9,c4,c4,c4,c4,c4,(c3.a.r?D.i0:D.i1).pM(B.c6,B.q),c4,c4,c4)
v.push(new A.B(D.b9t,A.F(A.a([new A.a9(24,c4,m,c4),new A.aQ(1,B.P,c3.a0o(c3.a4O(c0,c3.a.r?D.i0:D.i1)),c4)],c6),B.n,c4,B.d,B.e,0,c4),c4));++n
continue}if(B.b.S(k,"> ")){m=B.o.j(0.1)
l=B.b.aC(k,2)
v.push(A.v(c4,c3.a0o(c3.a4O(l,c3.a.r?D.i0:D.i1)),B.h,c4,c4,new A.t(m,c4,D.aIE,D.aHY,c4,c4,B.l),c4,c4,c4,B.ih,B.yl,c4,c4,c4));++n
continue}if(k==="---"||k==="***"){v.push(D.b3S);++n
continue}c1=B.b.S(k,"Foto:")||B.b.S(k,"Fonte:")||B.b.S(k,"Legenda:")||B.b.S(k,"Figura")
m=c1?0:16
if(c1){l=(c3.a.r?D.i0:D.i1).c3T(B.a4,12,B.bG)
i=c3.yb(k,l)
l=new A.cV(B.v,c4,c4,A.eO(new A.bo(c4,i,c4,B.a3,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,l,c4),c4)}else l=c3.a0o(c3.a4O(k,c3.a.r?D.i0:D.i1))
v.push(new A.B(new A.P(0,m,0,16),l,c4));++n}if(c3.a.r){c6=A.a([],c6)
for(c2=0;c2<v.length;++c2)c6.push(new C.aJB(c2,v[c2],c4))}else c6=v
return A.x(c6,B.n,c4,B.d,B.e,0,B.j)}}
C.aso.prototype={
m(){var w=this,v=w.az$
if(v!=null)v.T(0,w.gcT())
w.az$=null
w.Z()},
aT(){this.ba()
this.c_()
this.cU()}}
C.Mc.prototype={
aoD(d){return B.c.aN(this.r,new C.c_p(B.b.q(d).toLowerCase()))},
gaq(){return this.b}}
C.I5.prototype={
gaq(){return this.b}}
C.aKV.prototype={
A(d){return new C.a9v(34,B.lj,1,B.ll,46,1,B.hZ,null)}}
C.aHa.prototype={
A(d){return new C.aCo(!0,D.dmu,7,0.14,3,B.qT,null,null)},
gdz(){return B.qT}}
C.aCo.prototype={
A(d){var w=this,v=null
return A.fp(new C.brV(w),new A.ew(!1,new A.dL(!1,new A.da(w.d,v),v),v),B.ac,R.ih(d,w.w),v,new C.brW(w),new A.aL(v,1,x.t),x.i)}}
C.aSC.prototype={
oX(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.b
if(e<=0)return new A.bi($.ar().r,B.a7,f,f,A.a([],x.v))
if(e>=1){e=new A.bi($.ar().r,B.a7,f,f,A.a([],x.v))
e.H(new A.md(new A.ac(0,0,0+d.a,0+d.b)))
return e}w=new A.xk()
w.rZ(g.e)
v=d.a
u=d.b
t=new A.q(v,u).gdw()
s=new A.bi($.ar().r,B.a7,f,f,A.a([],x.v))
for(r=g.c,q=0;q<r;++q){p=q*2.399963+w.mh()*0.6
o=Math.sqrt(q/r)*0.46
n=Math.cos(p)
m=Math.sin(p)
l=q===0
k=l?0:0.06+0.3*w.mh()
j=B.k.K((e-k)/(1-k),0,1)
i=w.mh()
if(j<=0)continue
h=D.b25.a8(0,j)
l=l?0.92:0.72
g.bCU(s,new A.q(v*(0.5+n*o),u*(0.5+m*o)),t*(0.34*h+0.66*j*j*j)*l,i*6.28)}return s},
bCU(d,e,f,g){var w,v,u,t,s,r,q,p=A.a([],x.g)
for(w=0;w<26;++w)p.push(new C.cqU(this,w,g,e,f).$0())
v=new C.cqV(p)
u=v.$1(25)
d.H(new A.c3(u.a,u.b))
for(t=d.r,w=0;w<26;++w){s=v.$1(w)
r=p[w]
r=new A.ec(r.a,r.b,s.a,s.b)
t.push(r)
q=d.f
if(q!=null)r.bw(q)
d.bC()}d.H(new A.di())},
qm(d){var w=this
return d.b!==w.b||d.c!==w.c||d.d!==w.d||d.e!==w.e}}
C.a9v.prototype={
J(){return new C.aR_(Au.e6s(21),B.ay,new A.dR(0,$.aA()),0,null,B.Z,A.as(x.y),null,1,!1)},
gjE(d){return this.c}}
C.aR_.prototype={
a1(){this.a7()
this.aFT()},
aFT(){var w,v,u,t,s,r=this,q=new A.xk()
q.rZ(8)
w=r.a.c
r.e=N.e5P(w)
r.f=N.e5P(w)
v=x.n
u=A.a([],v)
for(t=0;t<w;++t)u.push(q.mh())
r.r=u
u=A.a([],v)
for(t=0;t<w;++t)u.push(0.9+0.2*q.mh())
r.w=u
v=A.a([],v)
for(t=0;t<w;++t)v.push(0.35+0.65*q.mh())
r.x=v
r.y=A.db(w,0,!1,x.i)
for(t=0;t<w;++t){v=r.e
u=v.b
s=q.mh()
u.$flags&2&&A.bq(u)
u[t]=s
v=v.c
s=Math.pow(q.mh(),1.35)
v.$flags&2&&A.bq(v)
v[t]=1-0.86*s}},
garH(){return this.a.w},
aI(d){var w=this
w.aS(d)
if(d.c!==w.a.c)w.aFT()
w.nY()},
oq(a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.a,e=f.c,d=a1/Math.max(0.1,f.f.a/1e6)
for(w=g.r,v=g.e,u=g.z,t=u.a,u=u.b,s=g.y,r=g.w,q=0;q<e;++q){w===$&&A.e()
p=w[q]
r===$&&A.e()
p+=d*r[q]
w[q]=p
if(p<1)continue
w[q]=p-1
s===$&&A.e()
s[q]=1
for(o=0;o<e;++o){if(o===q)continue
v===$&&A.e()
p=v.b
n=(p[o]-p[q])*t
p=v.c
m=(p[o]-p[q])*u
l=n*n+m*m
if(l>26e3)continue
k=w[o]
if(k<0.14)continue
w[o]=Math.min(1,k+0.05*f.e*k*(1-l/26e3))}}j=Math.exp(-a1*3.4)
for(f=g.d,q=0;q<e;++q){w=g.y
w===$&&A.e()
w[q]=w[q]*j
w=g.e
w===$&&A.e()
i=f.a70(w.b[q]*2.4+q*0.37,w.c[q]*2.4,g.wI$*0.14)*9
w=g.x
w===$&&A.e()
h=0.02*w[q]*a1
w=g.e.b
v=w[q]
u=Math.cos(i)
w.$flags&2&&A.bq(w)
w[q]=v+u*h
u=g.e.c
v=u[q]
w=Math.sin(i)
u.$flags&2&&A.bq(u)
u[q]=v+w*h*0.8
w=g.e
v=w.b
if(v[q]<-0.05){v.$flags&2&&A.bq(v)
v[q]=1.05}if(v[q]>1.05){v.$flags&2&&A.bq(v)
v[q]=-0.05}w=w.c
v=B.k.K(w[q],0.06,1)
w.$flags&2&&A.bq(w)
w[q]=v}},
adH(){var w,v,u
for(w=this.a.c,v=this.y,u=0;u<w;++u){v===$&&A.e()
v[u]=B.m.a2(u,3)===0?0.8:0.18}},
bTU(d){var w,v,u,t,s,r,q,p=this
for(w=d.a,v=d.b,u=0;u<p.a.c;++u){t=p.e
t===$&&A.e()
s=t.b[u]
r=p.z
s=s*r.a-w
r=t.c[u]*r.b-v
q=Math.sqrt(s*s+r*r)
if(q<90){t=p.r
t===$&&A.e()
t[u]=1-0.0022*q}}p.nY()},
A(d){return A.d9(new C.ch2(this))}}
C.aRM.prototype={
ag(b4,b5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this.b,b3=b2.e
b3===$&&A.e()
w=b2.f
w===$&&A.e()
v=this.c
u=v.d
t=u.M()
s=A.aH(u,B.f,0.7).M()
for(u=b3.a,r=b2.x,b2=b2.y,q=b3.w,p=q.$flags|0,o=b3.r,n=o.$flags|0,m=b3.f,v=v.r,l=m.$flags|0,k=w.w,j=k.$flags|0,i=w.r,h=i.$flags|0,g=w.f,f=g.$flags|0,e=w.b,d=b3.b,a0=b5.a,a1=e.$flags|0,a2=w.c,a3=b3.c,a4=b5.b,a5=a2.$flags|0,a6=d.$flags|0,a7=a3.$flags|0,a8=0;a8<u;++a8){r===$&&A.e()
a9=r[a8]
b2===$&&A.e()
b0=b2[a8]
p&2&&A.bq(q)
q[a8]=t
n&2&&A.bq(o)
o[a8]=(0.05+0.85*b0)*a9
l&2&&A.bq(m)
m[a8]=v*a9*(0.45+0.75*b0)
j&2&&A.bq(k)
k[a8]=s
h&2&&A.bq(i)
i[a8]=(0.2+0.8*b0)*a9
f&2&&A.bq(g)
g[a8]=(1.6+2.2*b0)*a9*1.4
b1=d[a8]
a1&2&&A.bq(e)
e[a8]=b1*a0
b1=a3[a8]
a5&2&&A.bq(a2)
a2[a8]=b1*a4
b1=e[a8]
a6&2&&A.bq(d)
d[a8]=b1
b1=a2[a8]
a7&2&&A.bq(a3)
a3[a8]=b1}b3.apz(b4,B.x9,Ax.ao8)
w.c5O(b4,B.x9)
for(a8=0;a8<u;++a8){b2=e[a8]
a6&2&&A.bq(d)
d[a8]=b2/a0
b2=a2[a8]
a7&2&&A.bq(a3)
a3[a8]=b2/a4}},
bj(d){return!0}}
C.asp.prototype={
aT(){var w=this
w.ba()
w.dQ()
w.b4$.ar(0,w.gdR())},
ah(){var w,v,u,t,s=this
s.b5()
w=s.c
w.toString
s.bS$=Ak.fo(w)
w=s.c
w.toString
v=Al.ft(w)
if(s.b6$&&!v)for(w=s.b4$,w=A.cd(w,w.r,A.N(w).c),u=w.$ti.c;w.t();){t=w.d;(t==null?u.a(t):t).as=!0}s.b6$=v},
m(){var w=this,v=w.b2$
if(v!=null)v.T(0,w.gdI())
w.b2$=null
w.Z()}}
C.b3m.prototype={
ah(){this.b95()
this.nY()},
m(){var w=this.oC$
if(w!=null)w.m()
w=this.mb$
w.a4$=$.aA()
w.Y$=0
this.b96()}}
var z=a.updateTypes(["C(u_)","aa<~>()","~()","X<c,@>(u_)","TD(A)","~(p)","C(j3)","~(c)","u_(X<c,@>)"])
C.e25.prototype={
$1(d){return d.dB(0).toUpperCase()},
$S:13}
C.e21.prototype={
$1(d){var w=d.dB(1)
w.toString
if(B.b.q(w).length===0)w="Abrir link"
else{w=d.dB(1)
w.toString}return w},
$S:13}
C.dXZ.prototype={
$2(d,e){return d+e},
$S:43}
C.e_H.prototype={
$1(d){var w=B.b.q(d),v=A.U("^!\\[[^\\]]*\\]\\([^)\\s]+\\)$",!0,!1,!1,!1)
if(v.b.test(w))return 300
if(B.b.S(w,"Foto:"))return 90
if(B.b.S(w,":::cenas"))return 700
if(B.b.S(w,":::personagens"))return 900
if(B.b.S(w,":::"))return 300+B.k.a6(w.length*0.4)
if(B.b.S(w,"|"))return 380+B.k.a6(w.length*0.5)
v=A.U("^#{1,6}\\s",!0,!1,!1,!1)
if(v.b.test(w))return 150+w.length
return w.length+70},
$S:93}
C.e_G.prototype={
$0(){var w=this.a,v=w.a
if(v.length===0)return
this.b.push(B.c.a5(v,"\n\n"))
w.a=A.a([],x.s)
w.b=0},
$S:0}
C.dNp.prototype={
$1(d){var w=d.a
return A.n(w)!=="blog-casos-01-suzane-von-richthofen"&&C.a4R(w)==null&&!D.dT6.k(0,B.b.q(d.e))},
$S:z+0}
C.d1x.prototype={
$0(){var w=this.a,v=J.dB(x.j.a(B.R.bx(0,this.b,null)),x.P),u=A.N(v).i("ab<b7.E,u_>")
v=A.I(new A.ab(v,C.erj(),u),u.i("at.E"))
w.d=C.e8o(v)
w.f=!1},
$S:0}
C.d1y.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.d1z.prototype={
$1(d){return d.aJ()},
$S:z+3}
C.d1A.prototype={
$0(){var w=this.a
w.d=C.e8o(this.b)
w.f=!1},
$S:0}
C.d1B.prototype={
$0(){var w=this.a
w.d=C.e8o(w.d)
w.r=w.f=!1},
$S:0}
C.d1I.prototype={
$1(d){var w=this.a
if(w.z==="nao-lidos"&&w.e.k(0,A.n(d.a)))return!1
w=w.z
if(w!=="todas"&&w!=="nao-lidos"&&w!=="em-alta")if(d.e!==w)return!1
w=this.b
if(w.length===0)return!0
return B.b.k(d.b.toLowerCase(),w)||B.b.k(d.c.toLowerCase(),w)||B.b.k(d.e.toLowerCase(),w)},
$S:z+0}
C.d1v.prototype={
$0(){},
$S:0}
C.d1w.prototype={
$1(d){return new C.TD(this.a,null)},
$S:z+4}
C.d1M.prototype={
$1(d){var w=this.a
return w.l(new C.d1L(w,d))},
$S:2}
C.d1L.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.d1N.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.d1O.prototype={
$0(){var w=this.a
return w.l(new C.d1K(w))},
$S:0}
C.d1K.prototype={
$0(){var w=this.a
return w.w=!w.w},
$S:0}
C.d1P.prototype={
$1(d){return this.a.aoD(d.e)},
$S:z+0}
C.d1Q.prototype={
$0(){var w=this.a
return w.l(new C.d1J(w,this.b))},
$S:0}
C.d1J.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
C.d1R.prototype={
$2(d,e){var w=null
return A.v(w,w,B.h,w,w,new A.t(B.f.j(0.06),w,w,A.r(20),w,w,B.l),w,220,w,B.fR,w,w,w,w)},
$S:138}
C.d1S.prototype={
$2(d,e){return this.a.ayV(this.b[e])},
$S:27}
C.d1U.prototype={
$2(d,e){return B.a8},
$S:11}
C.d1T.prototype={
$2(d,e){return this.a.ayV(this.b[e])},
$S:27}
C.d1D.prototype={
$1(d){return this.a.aoD(d.e)},
$S:z+0}
C.d1E.prototype={
$0(){var w=this.a
return w.l(new C.d1C(w,this.b))},
$S:0}
C.d1C.prototype={
$0(){return this.a.z=B.c.gN(this.b).e},
$S:0}
C.d1G.prototype={
$2(d,e){return B.cd},
$S:11}
C.d1F.prototype={
$2(d,e){return this.a.ayW(this.b[e],this.c,e+1)},
$S:27}
C.d1H.prototype={
$0(){return this.a.NZ(this.b)},
$S:0}
C.ciM.prototype={
$1(d){var w,v,u,t=this.a
if(!t.w||!t.r||t.c==null)return
w=A.a([t.a.c.b],x.s)
if(A.n(t.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a4R(t.a.c.a)!=null)w.push(t.a.c.c)
v=t.d
B.c.v(w,C.e1j(v.length===0?t.a.c.c:v))
v=t.f.k3
u=C.f3s(w,(v.e.b!==B.bh?v.gB(0):null).a.e,d)
if(u>=0&&u!==t.x){t.l(new C.ciL(t,u))
t.ax9(u)}},
$S:4}
C.ciL.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.ciN.prototype={
$1(d){var w=this.a
if(w.c==null||!w.w)return
if(d.b===B.mQ)w.l(new C.ciK(w))},
$S:182}
C.ciK.prototype={
$0(){var w=this.a
w.r=!1
w.x=-1},
$S:0}
C.ciF.prototype={
$1(d){var w=this.a,v=$.aM.b_$.x.h(0,w.Q)
if(v==null||w.c==null)return
w=w.c.qk(x.w)
w=w==null?null:w.w.ax
A.tF(v,0.32,B.iy,B.aw,w===!0?B.Z:B.dH)},
$S:4}
C.ciH.prototype={
$2(d,e){},
$S:22}
C.cir.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.ciy.prototype={
$0(){return this.a.e=!1},
$S:0}
C.ciz.prototype={
$0(){var w=this.a
if(w.d.length===0)w.d=w.a.c.c
w.e=!1},
$S:0}
C.cix.prototype={
$0(){var w,v,u=this,t=u.a
t.cx=J.mb(u.b,A.n(t.a.c.a))
w=A.c9(J.w(u.c,A.n(t.a.c.a)))
w=w==null?null:B.k.aa(w)
t.cy=w==null?0:w
v=J.w(u.d,A.n(t.a.c.a))
if(x.j.b(v)){w=J.bI(v,new C.ciw(),x.N)
w=A.I(w,w.$ti.i("at.E"))}else w=B.u
t.db=w},
$S:0}
C.ciw.prototype={
$1(d){return A.n(d)},
$S:25}
C.cis.prototype={
$0(){return this.a.cy=B.m.K(this.b,1,5)},
$S:0}
C.ciA.prototype={
$0(){return this.a.db=this.b},
$S:0}
C.cid.prototype={
$1(d){return new A.lB(new C.cic(this.a),null)},
$S:78}
C.cic.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.v(p,p,B.h,p,p,new A.t(B.c6.j(0.55),p,p,A.r(999),p,p,B.l),p,5,p,p,p,p,p,44),n=this.a,m=n.cy
m=A.d(m===0?"Toque nas estrelas, de 1 a 5.":"Sua nota: "+m+" de 5.",p,p,p,p,p,B.j7,p,p,p)
w=x.p
v=A.a([],w)
for(u=x.O,t=1;t<=5;++t){s=""+t
r=t<=n.cy
q=r?K.hU:M.jC
v.push(A.bd(p,p,p,p,A.am(q,r?B.c6:B.m5,p,p,p,p),38,new A.z("avaliar-blog-"+s,u),new C.cib(n,t,e),p,p,p,s+" de 5",p))}return A.cp(!0,new A.B(D.b8D,A.x(A.a([o,B.by,D.emj,B.ai,m,B.a8,A.F(v,B.i,p,B.aq,B.e,0,p)],w),B.i,p,B.d,B.F,0,B.j),p),B.W,!0)},
$S:197}
C.cib.prototype={
$0(){var w=0,v=A.m(x.H),u=this
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a.OL(u.b),$async$$0)
case 2:u.c.$1(new C.cia())
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
C.cia.prototype={
$0(){},
$S:0}
C.cil.prototype={
$1(d){return new A.lB(new C.cik(this.a,this.b),null)},
$S:78}
C.cik.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=x.w,p=A.ad(d,B.fq,q).w
q=A.ad(d,B.X,q).w
w=A.aP(A.v(r,r,B.h,r,r,new A.t(B.c6.j(0.55),r,r,A.r(999),r,r,B.l),r,5,r,r,r,r,r,44),r,r,r)
v=this.a
u=v.db.length
u=u===0?D.dnr:G.h2(!0,r,r,new C.cig(v),u,r,r,r,r,B.B,new C.cih(),!0)
t=this.b
s=x.p
return A.cp(!0,new A.B(new A.P(24,14,24,24+p.f.d),new A.b6(new A.aE(0,1/0,0,q.a.b*0.72),A.x(A.a([w,B.by,D.euz,B.z,new A.bR(1,B.ap,u,r),B.a8,A.F(A.a([A.a1(A.d5(r,B.u,!1,r,!0,B.t,r,A.d7(),t,r,r,r,r,r,2,A.en(r,new A.cb(4,A.r(18),new A.av(B.o.j(0.45),1,B.D,-1)),r,r,r,r,r,r,!0,new A.cb(4,A.r(18),new A.av(B.o.j(0.45),1,B.D,-1)),r,r,r,r,r,B.y,!0,r,r,r,r,new A.cb(4,A.r(18),D.aIB),r,r,r,r,r,r,r,r,r,"Escreva seu coment\xe1rio...",r,r,r,r,r,r,r,r,r,r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),B.E,!0,r,r,!0,r,!1,r,B.aT,r,r,r,D.ffj,r,r,r,r,r,4,1,r,!1,"\u2022",r,r,r,new C.cii(v,t,e),r,!1,r,r,!1,r,!0,r,B.ao,r,r,r,r,r,r,r,r,r,r,r,r,!0,B.ag,r,B.b0,r,B.IJ,r,r),1),B.ah,A8.yk(r,D.bwn,D.fdy,new C.cij(v,t,e),A.ig(r,B.o,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),"Enviar coment\xe1rio")],s),B.d7,r,B.d,B.e,0,r)],s),B.n,r,B.d,B.F,0,B.j),r),r),B.W,!0)},
$S:197}
C.cih.prototype={
$2(d,e){return B.M},
$S:11}
C.cig.prototype={
$2(d,e){var w=null,v=B.o.j(0.16),u=A.ai(B.o.j(0.35),1),t=A.r(16)
return A.v(w,A.d(this.a.db[e],w,w,w,w,w,B.bu,w,w,w),B.h,w,w,new A.t(v,w,u,t,w,w,B.l),w,w,w,w,B.bc,w,w,w)},
$S:138}
C.cii.prototype={
$1(d){return this.b_p(d)},
b_p(d){var w=0,v=A.m(x.H),u=this
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a.HB(d),$async$$1)
case 2:u.b.cm(0,B.bO)
u.c.$1(new C.cif())
return A.k(null,v)}})
return A.l($async$$1,v)},
$S:1349}
C.cif.prototype={
$0(){},
$S:0}
C.cij.prototype={
$0(){var w=0,v=A.m(x.H),u=this,t
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.b
w=2
return A.b(u.a.HB(t.a.a),$async$$0)
case 2:t.cm(0,B.bO)
u.c.$1(new C.cie())
return A.k(null,v)}})
return A.l($async$$0,v)},
$S:3}
C.cie.prototype={
$0(){},
$S:0}
C.ciD.prototype={
$0(){return this.a.dx=this.b},
$S:0}
C.ciE.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.ciC(w))},
$S:0}
C.ciC.prototype={
$0(){return this.a.dx=null},
$S:0}
C.ciB.prototype={
$0(){var w=this.a
return w.cx=!w.cx},
$S:0}
C.cit.prototype={
$0(){return this.a.CX(this.b)},
$S:0}
C.ciu.prototype={
$0(){var w=this.a
return w.Rb(w.ay-1)},
$S:0}
C.civ.prototype={
$0(){var w=this.a
return w.Rb(w.ay+1)},
$S:0}
C.cin.prototype={
$0(){this.a.r=!1},
$S:0}
C.cio.prototype={
$0(){var w=this.a
w.r=!0
if(w.x<0)w.x=0},
$S:0}
C.cip.prototype={
$2(d,e){var w=this.a,v=w.w=!1
if(w.c!=null?this.b===w.fr:v){w.l(new C.cim(w))
w.CX("A narra\xe7\xe3o n\xe3o conseguiu come\xe7ar agora.")}},
$S:22}
C.cim.prototype={
$0(){return this.a.r=!1},
$S:0}
C.ciq.prototype={
$0(){return this.a.r=!1},
$S:0}
C.ciG.prototype={
$2(d,e){var w,v=null,u=this.a,t=u.x===d,s=t?u.Q:v
t=t?B.ar.j(0.42):B.K
w=A.r(8)
return A.v(v,e,B.h,v,v,new A.t(t,v,v,w,u.x===d?A.a([new A.bt(1,B.am,B.ar.j(0.55),B.G,18)],x.V):v,v,B.l),v,v,s,v,O.NB,v,v,v)},
$S:1350}
C.ciI.prototype={
$2(d,e){var w=this.a
return e===0?w.bUG():w.bUQ(e-1,this.b)},
$S:27}
C.ciJ.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.ch0.prototype={
$2(d,e){var w=this.a,v=w.gPQ().x
v===$&&A.e()
return A.cB(null,null,D.fkF,new C.aQZ(v,w.a.c,null),B.Ag)},
$S:103}
C.bSP.prototype={
$3(d,e,f){var w=null,v=this.a,u=B.k.K((e*(620+v)-v)/620,0,1)
return A.fj(A.f_(A.eP(B.v,f,w,0.985+0.015*u,w,w),new A.q(0,26*(1-u))),w,u)},
$S:86}
C.cup.prototype={
$1(d){return"**"+A.n(d.dB(1))+"** "},
$S:13}
C.cuq.prototype={
$1(d){return"**"+A.n(d.dB(1))+"** "},
$S:13}
C.cur.prototype={
$1(d){return A.n(d.dB(1))+"*"+A.n(d.dB(2))+"* "},
$S:13}
C.cus.prototype={
$1(d){var w=d.dB(1)
w.toString
return w},
$S:13}
C.cun.prototype={
$0(){return this.a.OK(this.b)},
$S:0}
C.cuo.prototype={
$0(){return this.a.OK(this.b)},
$S:0}
C.cum.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.cuf.prototype={
$1(d){var w=null,v=A.r(10)
return A.F(A.a([A.v(w,A.am(d,B.f,w,w,w,19),B.h,w,w,new A.t(w,w,w,v,w,D.a5U,B.l),w,34,w,w,w,w,w,34),B.ah,A.a1(A.d(this.a,w,w,w,w,w,D.e2K,w,w,w),1)],x.p),B.i,w,B.d,B.e,0,w)},
$S:1351}
C.cul.prototype={
$1(d){var w=null,v=this.a,u=v.a.r,t=u?D.cur:D.cJm,s=A.ai((u?B.eB:B.o).j(0.55),1),r=A.r(20),q=A.a([new A.bt(0,B.am,B.o.j(0.25),B.fC,20)],x.V)
v=v.a.r?new A.aK(B.Q,w,B.Y,B.h,A.a([d,D.dAh,D.dAd],x.p),w):d
return A.v(w,v,B.h,w,w,new A.t(w,w,s,r,q,new A.aZ(B.aI,B.b2,B.O,t,w,w),B.l),w,w,new A.z("bloco-visual-blog-"+this.b+"-"+this.c,x.O),As.N1,B.ad,w,w,w)},
$S:337}
C.cug.prototype={
$3(d,e,f){return A.fj(A.f_(f,new A.q(0,18*(1-e))),null,e)},
$S:86}
C.cuh.prototype={
$1(d){var w,v,u=null,t=this.b[this.c].split("|"),s=B.f.j(0.55),r=A.r(16),q=A.ai(B.o.j(0.35),1),p=A.dO(Ap.xb,new A.a9(104,124,C.dXY(B.b.q(t[0]),u),u),B.a0,u),o=t.length,n=o>1?B.b.q(t[1]):"",m=this.a
n=A.d(n,u,u,u,u,u,(m.a.r?D.i0:D.i1).aSM(17,B.al,1.3),u,u,u)
w=o>2?B.b.q(t[2]):""
v=x.p
w=A.a([n,B.aa,A.d(w,u,u,u,u,u,(m.a.r?D.i0:D.i1).ww(14,1.45),u,u,u)],v)
if(o>3){o=B.b.q(t[3])
w.push(A.d(o,u,u,u,u,u,(m.a.r?D.i0:D.i1).ww(11,1.35),u,u,u))}return A.v(u,A.F(A.a([p,B.cd,A.a1(new A.B(D.b8Z,A.x(w,B.n,u,B.d,B.e,0,B.j),u),1),B.ah],v),B.i,u,B.d,B.e,0,u),B.h,u,u,new A.t(s,u,q,r,u,u,B.l),u,u,u,B.cn,u,u,u,u)},
$S:293}
C.cuj.prototype={
$2(d,e){return B.U},
$S:11}
C.cui.prototype={
$2(d,e){var w,v=null,u=this.b[e].split("|"),t=u.length,s=t!==0?B.b.q(u[0]):"",r=t>1?B.b.q(u[1]):"",q=t>2?B.b.q(u[2]):""
t=A.dO(A.r(14),new A.a9(248,176,C.dXY(s,720),v),B.a0,v)
w=this.a
t=A.a([t,B.M,A.d(r,v,3,B.x,v,v,(w.a.r?D.i0:D.i1).aSM(13.5,B.q,1.4),v,v,v)],x.p)
if(q.length!==0)t.push(A.d(q,v,2,B.x,v,v,(w.a.r?D.i0:D.i1).ww(11,1.35),v,v,v))
return new A.a9(248,v,A.x(t,B.n,v,B.d,B.e,0,B.j),v)},
$S:11}
C.cuk.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.b,j=k>=520?3:2,i=(k-(j-1)*10)/j
k=x.p
w=A.a([],k)
for(v=this.b,u=this.a,t=0;t<v.length;t=p){s=B.f.j(0.06)
r=new A.av(B.o.j(0.45),1,B.D,-1)
q=new A.ao(16,16)
p=t+1
o=A.v(B.v,A.d(""+p,l,l,l,l,l,B.iC,l,l,l),B.h,l,l,B.i9,l,26,l,l,l,l,l,26)
n=v[t]
m=(u.a.r?D.i0:D.i1).ww(14,1.45)
n=u.yb(n,m)
w.push(new A.a9(i,l,A.v(l,A.x(A.a([o,B.M,A.eO(new A.bo(l,n,l,B.a3,l,l,l,l,l,l,l),l,l,l,m,l)],k),B.n,l,B.d,B.e,0,B.j),B.h,l,l,new A.t(s,l,new A.br(r,r,r,r),new A.aD(q,q,q,q),l,l,B.l),l,l,l,l,B.bc,l,l,l),l))}return A.cH(B.aH,w,B.b1,l,10,10)},
$S:113}
C.c_p.prototype={
$1(d){return B.b.k(this.a,d.toLowerCase())},
$S:1}
C.brW.prototype={
$0(){Ao.rg(this.a.x)},
$S:0}
C.brV.prototype={
$3(d,e,f){var w=this.a,v=e===1?B.h:B.a0
return A.AS(f,v,new C.aSC(e,w.e,w.f,w.r,null))},
$S:1353}
C.cqU.prototype={
$0(){var w=this,v=w.b/26*2*3.141592653589793,u=w.c,t=Math.sin(v*3+u),s=Math.sin(v*5-u*2)
u=Math.sin(v*11+u*3)
return w.d.ak(0,new A.q(Math.cos(v),Math.sin(v)).aY(0,w.e*(1+w.a.d*(t*0.5+s*0.32+u*0.18))))},
$S:535}
C.cqV.prototype={
$1(d){var w=this.a
return w[B.m.a2(d,26)].ak(0,w[(d+1)%26]).fA(0,2)},
$S:338}
C.ch2.prototype={
$2(d,e){var w,v,u=null,t=this.a
t.z=new A.ak(A.aF(1/0,e.a,e.b),A.aF(1/0,e.c,e.d))
w=A.a([],x.p)
w.push(t.a.x)
v=t.a
v.toString
w.push(A.ky(new A.da(A.cB(u,u,u,new C.aRM(t,v,t.mb$),B.ay),u),B.t,u))
return A.q6(B.bs,new A.aK(B.Q,u,B.bK,B.t,w,u),u,u,new C.ch1(t),u,u,u,u,u)},
$S:540}
C.ch1.prototype={
$1(d){return this.a.bTU(d.gem())},
$S:66};(function aliases(){var w=C.aso.prototype
w.b94=w.m
w=C.asp.prototype
w.b95=w.ah
w.b96=w.m})();(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_0u
w(C,"erj","eRf",8)
var t
v(t=C.akj.prototype,"gbh5","bh6",5)
v(t,"gaf7","bgZ",6)
u(t,"gbcZ","bd_",2)
u(t,"gbj0","bj1",2)
v(t,"gbH2","CX",7)
u(t,"gbj3","OM",1)
u(t,"gbj2","a_C",1)
u(t,"gbge","t3",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bA,[C.e25,C.e21,C.e_H,C.dNp,C.d1y,C.d1z,C.d1I,C.d1w,C.d1M,C.d1P,C.d1D,C.ciM,C.ciN,C.ciF,C.ciw,C.cid,C.cil,C.cii,C.bSP,C.cup,C.cuq,C.cur,C.cus,C.cum,C.cuf,C.cul,C.cug,C.cuh,C.c_p,C.brV,C.cqV,C.ch1])
v(A.co,[C.dXZ,C.d1R,C.d1S,C.d1U,C.d1T,C.d1G,C.d1F,C.ciH,C.cic,C.cik,C.cih,C.cig,C.cip,C.ciG,C.ciI,C.ch0,C.cuj,C.cui,C.cuk,C.ch2])
v(A.c7,[C.e_G,C.d1x,C.d1A,C.d1B,C.d1v,C.d1L,C.d1N,C.d1O,C.d1K,C.d1Q,C.d1J,C.d1E,C.d1C,C.d1H,C.ciL,C.ciK,C.cir,C.ciy,C.ciz,C.cix,C.cis,C.ciA,C.cib,C.cia,C.cif,C.cij,C.cie,C.ciD,C.ciE,C.ciC,C.ciB,C.cit,C.ciu,C.civ,C.cin,C.cio,C.cim,C.ciq,C.ciJ,C.cun,C.cuo,C.brW,C.cqU])
v(A.T,[C.u_,C.Mc,C.I5])
v(A.Q,[C.La,C.TD,C.a9r,C.abk,C.a9v])
v(A.Z,[C.b0k,C.akj,C.aso,C.aTN,C.asp])
u(C.aQY,C.aso)
v(A.bw,[C.aQZ,C.aRM])
v(A.R,[C.aa1,C.aJB,C.aKV,C.aHa,C.aCo])
u(C.aSC,A.y5)
u(C.b3m,C.asp)
u(C.aR_,C.b3m)
w(C.aso,A.es)
w(C.asp,Am.f6)
w(C.b3m,An.Fh)})()
A.bm(b.typeUniverse,JSON.parse('{"TD":{"Q":[],"h":[]},"a9r":{"Q":[],"h":[]},"abk":{"Q":[],"h":[]},"La":{"Q":[],"h":[]},"b0k":{"Z":["La"]},"akj":{"Z":["TD"]},"aQY":{"Z":["a9r"]},"aQZ":{"bw":[],"aO":[]},"aa1":{"R":[],"h":[]},"aJB":{"R":[],"h":[]},"aTN":{"Z":["abk"]},"aKV":{"R":[],"h":[]},"aHa":{"R":[],"h":[]},"aCo":{"R":[],"h":[]},"aSC":{"aO":[]},"a9v":{"Q":[],"h":[]},"aR_":{"Z":["a9v"]},"aRM":{"bw":[],"aO":[]}}'))
var y={c:"## Antes da madrugada\n\nManfred Albert von Richthofen era engenheiro. Mar\xedsia von Richthofen era psiquiatra. O casal morava com os filhos numa casa do Brooklin, na zona sul de S\xe3o Paulo, perto do Campo Belo.\n\n:::quadros Quem era a fam\xedlia\n**Manfred**, engenheiro, diretor de engenharia\n**Mar\xedsia**, psiquiatra, consult\xf3rio pr\xf3prio\n**Suzane**, filha mais velha, estudante de Direito\n**Andreas**, filho ca\xe7ula, quinze anos em 2002\n:::\n\n![Fam\xedlia Richthofen reunida antes do crime](assets/images/blog/familia-richthofen-real.jpg)\nFoto: Suzane, Andreas, Mar\xedsia e Manfred. Fonte: Wikimedia Commons.\n\n![Vista real do Campo Belo, na zona sul de S\xe3o Paulo](assets/images/blog/suzane-campo-belo-real.jpg)\nFoto: Campo Belo, S\xe3o Paulo. Fonte: Wikimedia Commons.\n\nSuzane, a filha mais velha, tinha dezoito anos e estudava Direito. Ela namorava Daniel Cravinhos, de vinte e um anos. Os pais n\xe3o aprovavam o namoro e tentaram afastar os dois.\n\n:::destaque Cap\xedtulo um, a fam\xedlia\nAntes do crime, uma casa, dois filhos e um namoro que os pais tentaram interromper. O document\xe1rio come\xe7a pelas v\xedtimas, n\xe3o pela manchete.\n:::\n\n:::personagens Personagens principais do caso\nassets/images/blog/personagem-manfred-real.jpg|Manfred von Richthofen|A v\xedtima, engenheiro|Fonte: Wikimedia Commons\nassets/images/blog/personagem-marisia-real.jpg|Mar\xedsia von Richthofen|A v\xedtima, psiquiatra|Fonte: Wikimedia Commons\nassets/images/blog/personagem-suzane-real.jpg|Suzane von Richthofen|A filha, dezoito anos na \xe9poca|Fonte: Wikimedia Commons\nassets/images/blog/personagem-daniel-real.jpg|Daniel Cravinhos|O namorado, vinte e um anos|Fonte: Wikimedia Commons\nassets/images/blog/personagem-cristian-real.jpg|Cristian Cravinhos|Irm\xe3o de Daniel, chamado para o plano|Fonte: Wikimedia Commons\n:::\n\n## O plano por tr\xe1s da encena\xe7\xe3o\n\nSegundo a investiga\xe7\xe3o e a senten\xe7a do j\xfari, Suzane e Daniel planejaram matar Manfred e Mar\xedsia. Cristian Cravinhos, irm\xe3o de Daniel, entrou no plano.\n\nA ideia era fazer a cena parecer um latroc\xednio, o roubo seguido de morte. Com os pais mortos, Suzane herdaria o patrim\xf4nio da fam\xedlia e ficaria livre para viver com Daniel.\n\n:::quadros Tr\xeas pap\xe9is no plano\n**Suzane**, abriu a porta e sustentou a vers\xe3o\n**Daniel**, namorado, entrou na casa naquela noite\n**Cristian**, irm\xe3o de Daniel, chamado para participar\n**Encena\xe7\xe3o**, fazer parecer latroc\xednio, roubo seguido de morte\n:::\n\n:::destaque O fio da investiga\xe7\xe3o\nPorta aberta por dentro, cena mexida e heran\xe7a no centro. Tr\xeas pontos que a pol\xedcia ligou um ao outro.\n:::\n\n:::fluxo Como a encena\xe7\xe3o foi montada\nO plano \xe9 combinado entre Suzane, Daniel e Cristian\nA porta da casa \xe9 aberta por dentro, sem arrombamento\nObjetos s\xe3o mexidos para parecer um assalto\nA vers\xe3o do latroc\xednio \xe9 contada \xe0 pol\xedcia\nA investiga\xe7\xe3o encontra contradi\xe7\xf5es e a encena\xe7\xe3o cai\n:::\n\n## A madrugada de 31 de outubro de 2002\n\nNa madrugada de 31 de outubro de 2002, Suzane abriu a porta da casa para Daniel e Cristian entrarem. Manfred e Mar\xedsia foram mortos enquanto dormiam.\n\nDepois, objetos foram mexidos para sustentar a hist\xf3ria de um assalto. Suzane saiu com os irm\xe3os e, ao voltar, apresentou a vers\xe3o de que tinha encontrado os pais mortos.\n\n:::fluxo A noite em ordem, sem detalhe de viol\xeancia\nA porta \xe9 aberta por dentro\nA casa \xe9 mexida para parecer assalto\nOs tr\xeas saem e voltam com a vers\xe3o pronta\nA pol\xedcia \xe9 chamada e a cena come\xe7a a ser lida\n:::\n\n:::destaque 31 de outubro de 2002\nA madrugada em que a vers\xe3o do assalto nasceu e come\xe7ou a cair.\n:::\n\nEste caso \xe9 contado aqui pelo processo e pela mem\xf3ria das v\xedtimas. O detalhe da viol\xeancia n\xe3o ensina Direito e n\xe3o precisa ser repetido.\n\n:::destaque Cap\xedtulo do mist\xe9rio\nO assalto parecia simples demais. Porta sem arrombamento, cena arrumada e vers\xe3o com contradi\xe7\xf5es. \xc9 aqui que a investiga\xe7\xe3o vira a chave do caso.\n:::\n\n## A investiga\xe7\xe3o desmonta o assalto\n\n:::quadros Quadro de provas da investiga\xe7\xe3o\n**Porta**, sem arrombamento convincente\n**Cena**, objetos mexidos para parecer assalto\n**Vers\xe3o**, contradi\xe7\xf5es nos depoimentos\n**Compra**, movimento de Cristian chamou aten\xe7\xe3o\n:::\n\n\nA pol\xedcia estranhou a cena desde o come\xe7o. N\xe3o havia sinais convincentes de entrada for\xe7ada, e a vers\xe3o apresentada tinha contradi\xe7\xf5es.\n\nUma compra feita por Cristian poucos dias depois chamou a aten\xe7\xe3o dos investigadores. Os depoimentos apertaram o cerco sobre os tr\xeas.\n\n:::destaque Oito dias\nDe 31 de outubro a 8 de novembro de 2002. Em oito dias, a vers\xe3o do assalto caiu e os tr\xeas confessaram.\n:::\n\n![Daniel e Cristian Cravinhos apresentados no Departamento de Homic\xeddios](assets/images/blog/cravinhos-delegacia-real.jpg)\nFoto: irm\xe3os Cravinhos no Departamento de Homic\xeddios. Fonte: Best of Web.\n\nEm 8 de novembro de 2002, oito dias depois das mortes, Suzane, Daniel e Cristian confessaram a participa\xe7\xe3o no crime e foram presos.\n\n:::cenas Cenas reais da investiga\xe7\xe3o e do j\xfari\nassets/images/blog/cravinhos-delegacia-real.jpg|Os irm\xe3os Cravinhos apresentados \xe0 imprensa|Fonte: Best of Web\nassets/images/blog/suzane-escolta-juri-real.jpg|Suzane escoltada chegando ao julgamento|Fonte: RD1\nassets/images/blog/suzane-juri-2006-real.jpg|Suzane deixando a delegacia para o segundo dia do j\xfari, em 2006|Fonte: UOL\nassets/images/blog/suzane-forum-barra-funda-real.jpg|F\xf3rum Criminal da Barra Funda, onde o j\xfari aconteceu|Fonte: Giro Mar\xedlia\nassets/images/blog/suzane-tremembe-cela-real.jpg|Suzane anos depois, na penitenci\xe1ria de Trememb\xe9|Fonte: Observat\xf3rio do Cinema\nassets/images/blog/suzane-tremembe-real.jpg|Port\xe3o da Penitenci\xe1ria Feminina II de Trememb\xe9|Fonte: Engetal\n:::\n\n:::fluxo A reconstitui\xe7\xe3o, 13 de novembro de 2002\nOs tr\xeas voltam \xe0 casa com a pol\xedcia\nCada um mostra o que fez naquela noite\nA din\xe2mica \xe9 registrada para a investiga\xe7\xe3o\nO irm\xe3o Andreas reencontra Suzane nesse dia\n:::\n\n## Linha do tempo do caso\n\nQuatro anos separaram o crime do julgamento. Depois da condena\xe7\xe3o, foram mais de dezesseis anos at\xe9 o regime aberto. Veja a sequ\xeancia completa no quadro abaixo.\n\n:::quadros Datas que importam\n**2002**, crime, confiss\xe3o e pris\xe3o\n**2006**, j\xfari e condena\xe7\xe3o\n**2015**, progress\xe3o ao semiaberto\n**2023**, regime aberto em 11 de janeiro\n:::\n\n:::fluxo Linha do tempo, de 2002 ao regime aberto\n31 de outubro de 2002, Manfred e Mar\xedsia s\xe3o mortos\n8 de novembro de 2002, os tr\xeas confessam e s\xe3o presos\nJulho de 2006, Tribunal do J\xfari na Barra Funda\n22 de julho de 2006, condena\xe7\xe3o dos tr\xeas\n2014 em diante, sa\xeddas tempor\xe1rias e progress\xf5es avaliadas pela Justi\xe7a\n11 de janeiro de 2023, Suzane progride ao regime aberto\n:::\n\n:::destaque Cap\xedtulo da revela\xe7\xe3o\nQuatro anos depois, as provas chegam diante de sete jurados. O que a investiga\xe7\xe3o ligou pelo fio, o j\xfari decide em p\xfablico.\n:::\n\n:::destaque O pa\xeds na fila do j\xfari\nCinco mil pessoas se inscreveram para oitenta lugares na plateia. A TV Justi\xe7a cogitou transmitir, e a autoriza\xe7\xe3o final foi negada.\n:::\n\n## O j\xfari de 2006\n\n:::quadros O j\xfari em n\xfameros\n**7 jurados**, pessoas comuns decidindo o fato\n**4 anos**, do crime ao julgamento\n**3 r\xe9us**, Suzane, Daniel e Cristian\n**2 v\xedtimas**, Manfred e Mar\xedsia, cada pena contada\n:::\n\n\nO julgamento aconteceu em julho de 2006, no F\xf3rum Criminal da Barra Funda, em S\xe3o Paulo. Foram dias de debates, com o pa\xeds inteiro acompanhando.\n\n![Entrada real do F\xf3rum Criminal da Barra Funda, em S\xe3o Paulo](assets/images/blog/suzane-forum-barra-funda-real.jpg)\nFoto: F\xf3rum Criminal da Barra Funda. Fonte: Giro Mar\xedlia.\n\n![Suzane escoltada a caminho do segundo dia do j\xfari, em 2006](assets/images/blog/suzane-juri-2006-real.jpg)\nFoto: Suzane escoltada no julgamento de 2006. Fonte: UOL.\n\nNo Tribunal do J\xfari, quem decide se houve crime e quem \xe9 o autor s\xe3o sete jurados, pessoas comuns sorteadas. O juiz presidente conduz o julgamento e aplica a pena conforme a decis\xe3o dos jurados.\n\n:::quadros Quem decide no Tribunal do J\xfari\n**Sete jurados**, decidem o fato e a autoria\n**Juiz presidente**, conduz e aplica a pena\n**Promotor**, sustenta a acusa\xe7\xe3o\n**Defesa**, sustenta a vers\xe3o dos r\xe9us\n:::\n\nNa madrugada de 22 de julho de 2006, o Tribunal do J\xfari condenou os tr\xeas. Suzane e Daniel receberam trinta e nove anos e seis meses de pris\xe3o. Cristian recebeu trinta e oito anos e seis meses.\n\n| Condenado | Pena total | O que pesou |\n| --- | --- | --- |\n| Suzane von Richthofen | 39 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n| Daniel Cravinhos | 39 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n| Cristian Cravinhos | 38 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n\n:::destaque 39 anos e 6 meses\nA pena de Suzane e Daniel, somando dois homic\xeddios qualificados e a fraude processual.\n:::\n\n## Por que a pena foi t\xe3o alta\n\nO j\xfari reconheceu dois homic\xeddios qualificados. Pesaram o motivo torpe, o meio cruel e o recurso que dificultou a defesa das v\xedtimas, que dormiam.\n\nTamb\xe9m entrou a fraude processual, pela encena\xe7\xe3o do assalto. As penas dos dois homic\xeddios foram somadas, porque eram dois crimes contra duas pessoas.\n\n:::fluxo A conta da pena, passo a passo\nPrimeiro homic\xeddio qualificado, dezenove anos e seis meses\nSegundo homic\xeddio qualificado, mais dezenove anos e seis meses\nFraude processual, mais seis meses\nTotal de Suzane e Daniel, trinta e nove anos e seis meses\n:::\n\n:::quadros As qualificadoras reconhecidas pelo j\xfari\n**Motivo torpe**, matar para herdar e viver o namoro\n**Meio cruel**, sofrimento desnecess\xe1rio das v\xedtimas\n**Defesa dificultada**, v\xedtimas dormindo, sem chance de reagir\n**Fraude processual**, a encena\xe7\xe3o do assalto para enganar a pol\xedcia\n:::\n\n## Indignidade, ningu\xe9m herda de quem matou\n\nA Justi\xe7a ainda declarou Suzane indigna de receber a heran\xe7a dos pais. Quem mata para herdar n\xe3o pode lucrar com a morte que provocou.\n\n:::quadros Andreas, o irm\xe3o que ficou\n**Quinze anos**, idade dele em 2002\n**Heran\xe7a**, ficou com ele, Suzane foi exclu\xedda\n**Sil\xeancio**, escolheu n\xe3o virar personagem p\xfablico\n**Mem\xf3ria**, \xe9 por ele tamb\xe9m que o caso pede respeito\n:::\n\n:::destaque A regra da indignidade sucess\xf3ria\nQuem pratica homic\xeddio doloso contra o autor da heran\xe7a \xe9 exclu\xeddo da sucess\xe3o, como se nunca tivesse sido herdeiro.\nA regra est\xe1 no artigo 1.814 do C\xf3digo Civil e protege a fam\xedlia e a mem\xf3ria da v\xedtima.\n:::\n\n## Da pris\xe3o ao regime aberto\n\n:::fluxo A pena andando, etapa por etapa\nRegime fechado, penitenci\xe1ria\nSemiaberto, trabalho e sa\xeddas avaliadas\nAberto, recolhimento e condi\xe7\xf5es do juiz\nCondena\xe7\xe3o continua, sem perd\xe3o\n:::\n\n\nSuzane cumpriu anos em regime fechado e depois progrediu para o semiaberto. Em 11 de janeiro de 2023, a Justi\xe7a concedeu o regime aberto e ela deixou a penitenci\xe1ria de Trememb\xe9.\n\n![Suzane na penitenci\xe1ria de Trememb\xe9, anos depois da condena\xe7\xe3o](assets/images/blog/suzane-tremembe-cela-real.jpg)\nFoto: Suzane em Trememb\xe9. Fonte: Observat\xf3rio do Cinema.\n\n![Port\xe3o real da Penitenci\xe1ria Feminina II de Trememb\xe9](assets/images/blog/suzane-tremembe-real.jpg)\nFoto: Penitenci\xe1ria Feminina II de Trememb\xe9. Fonte: Engetal.\n\n| Regime | Como a pena \xe9 cumprida | O que a Justi\xe7a avalia |\n| --- | --- | --- |\n| Fechado | Penitenci\xe1ria, sem sair | In\xedcio da pena longa |\n| Semiaberto | Col\xf4nia ou trabalho externo de dia | Bom comportamento e tempo cumprido |\n| Aberto | Recolhimento \xe0 noite e nos dias de folga | Confian\xe7a e cumprimento das condi\xe7\xf5es |\n\nRegime aberto n\xe3o \xe9 perd\xe3o nem fim da pena. \xc9 a etapa final da execu\xe7\xe3o, com condi\xe7\xf5es impostas pelo juiz e recolhimento nos hor\xe1rios determinados. A condena\xe7\xe3o continua existindo.\n\n## O que este caso ensina\n\nO caso Richthofen ensina quatro li\xe7\xf5es de Direito. Primeira, a encena\xe7\xe3o de um crime tamb\xe9m \xe9 crime, a fraude processual. Segunda, cada v\xedtima conta, e as penas podem ser somadas. Terceira, ningu\xe9m pode herdar da pessoa que matou. Quarta, progredir de regime n\xe3o apaga a condena\xe7\xe3o, porque a pena continua sendo cumprida.\n\n:::quadros Curiosidades jur\xeddicas do caso\n**Lei nova**, em 2023 a exclus\xe3o do herdeiro indigno ficou autom\xe1tica ap\xf3s condena\xe7\xe3o definitiva, artigo 1.815-A do C\xf3digo Civil\n**Remi\xe7\xe3o**, trabalho e estudo reduzem dias da pena\n**Regime aberto**, n\xe3o \xe9 liberdade condicional nem perd\xe3o\n**Descumprir condi\xe7\xe3o**, pode regredir de regime\n:::\n\n:::quadros As quatro li\xe7\xf5es jur\xeddicas do caso\n**Fraude processual**, encenar crime tamb\xe9m \xe9 crime\n**Soma de penas**, cada v\xedtima conta separadamente\n**Indignidade**, quem mata n\xe3o herda da v\xedtima\n**Progress\xe3o**, mudar de regime n\xe3o apaga a condena\xe7\xe3o\n:::\n\nNo centro de tudo, ficam Manfred e Mar\xedsia. Antes de virar processo, manchete e filme, eles eram duas pessoas, um casal e pais de dois filhos. \xc9 por eles que este caso precisa ser contado com respeito.\n\n![Manfred e Mar\xedsia von Richthofen, recorte da foto de fam\xedlia](assets/images/blog/casal-richthofen-real.jpg)\nFoto: Manfred e Mar\xedsia, recorte da foto de fam\xedlia. Fonte: Wikimedia Commons.\n\n:::fluxo Cap\xedtulos deste document\xe1rio\nA fam\xedlia e o namoro proibido\nO plano e a encena\xe7\xe3o do assalto\nA investiga\xe7\xe3o e a reconstitui\xe7\xe3o\nO j\xfari de 2006 e a conta da pena\nIndignidade, regimes e li\xe7\xf5es\n:::\n\n:::destaque O que o tempo n\xe3o apaga\nEm 2026 o caso voltou ao debate com um document\xe1rio de entrevistas. Vers\xe3o em c\xe2mera n\xe3o muda senten\xe7a, pena nem o que o j\xfari decidiu em 2006.\n:::\n\nFoto: blocos visuais novos desta expans\xe3o ficam fora da narra\xe7\xe3o, para a voz e o grifo continuarem sincronizados.\n\nPersonagens e fam\xedlia, Wikimedia Commons. Fontes das imagens reais desta tela: Suzane escoltada, Murderpedia e UOL. Campo Belo, Wikimedia Commons. Irm\xe3os Cravinhos, Best of Web. Escolta do j\xfari, RD1. F\xf3rum Criminal da Barra Funda, Giro Mar\xedlia. Trememb\xe9, Engetal e Observat\xf3rio do Cinema.\n",b:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/suzane-narracao.mp3",i:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/senado-capa.webp",h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/suzane-capa-real.jpg"}
var x=(function rtii(){var w=A.G
return{V:w("o<bt>"),W:w("o<E>"),R:w("o<fQ>"),E:w("o<O<c>>"),g:w("o<q>"),v:w("o<dG>"),L:w("o<+(c,c)>"),q:w("o<eX>"),s:w("o<c>"),T:w("o<kp>"),p:w("o<h>"),k:w("o<u_>"),n:w("o<M>"),X:w("o<p>"),A:w("cg<Z<Q>>"),j:w("O<@>"),P:w("X<c,@>"),f:w("X<@,@>"),e:w("ab<c,c>"),w:w("dc"),S:w("fz<j3>"),N:w("c"),Y:w("oA<M>"),t:w("aL<M>"),O:w("z<c>"),l:w("z<C>"),y:w("hw"),i:w("M"),z:w("@"),r:w("p"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.WH=new A.ep(0.44,0)
D.aHY=new A.aD(B.aD,B.eS,B.aD,B.eS)
D.aIB=new A.av(B.c6,1,B.D,-1)
D.aIr=new A.av(B.o,4,B.D,-1)
D.aIE=new A.br(B.A,B.A,B.A,D.aIr)
D.aJ4=new A.aE(32,1/0,28,1/0)
D.CT=new A.E(1,1,0.4196078431372549,0.5058823529411764,B.p)
D.ci8=w([D.CT,B.o],x.W)
D.a5U=new A.aZ(B.a2,B.aE,B.O,D.ci8,null,null)
D.aJN=new A.t(null,null,null,null,null,D.a5U,B.af)
D.aZn=new A.E(1,0.9803921568627451,0.9529411764705882,0.8745098039215686,B.p)
D.aXK=new A.E(1,0.9450980392156862,0.8980392156862745,0.7843137254901961,B.p)
D.cLt=w([D.aZn,D.aXK],x.W)
D.a5T=new A.aZ(B.aI,B.b2,B.O,D.cLt,null,null)
D.aLl=new A.t(null,null,null,null,null,D.a5T,B.l)
D.bsv=new A.ah(62837,"MaterialIcons",!1)
D.bww=new A.a7(D.bsv,22,B.c6,null,null,null)
D.dnu=new A.B(AE.N2,D.bww,null)
D.aRq=new A.cV(B.v,null,null,D.dnu,null)
D.a_v=new A.E(1,0.27058823529411763,0.0392156862745098,0.0392156862745098,B.p)
D.aZl=new A.E(1,0.23137254901960785,0.11372549019607843,0.45098039215686275,B.p)
D.aZB=new A.E(1,0.12941176470588237,0.08627450980392157,0.2196078431372549,B.p)
D.aZT=new A.E(1,0.5411764705882353,0.10980392156862745,0.1568627450980392,B.p)
D.b25=new A.hA(0.165,0.84,0.44,1)
D.aYv=new A.E(0.13333333333333333,0,0,0,B.p)
D.aZr=new A.E(0.9019607843137255,0.027450980392156862,0.027450980392156862,0.027450980392156862,B.p)
D.caB=w([B.kw,D.aYv,D.aZr],x.W)
D.c3x=new A.aZ(B.aQ,B.aW,B.O,D.caB,B.a7a,null)
D.aKj=new A.t(null,null,null,null,null,D.c3x,B.l)
D.b2L=new A.c8(D.aKj,B.ax,null,null)
D.b3S=new A.ip(32,null,null,null,B.ku,null)
D.b8i=new A.P(20,74,20,150)
D.b8s=new A.P(22,24,22,24)
D.b8D=new A.P(24,14,24,28)
D.b8J=new A.P(24,22,24,150)
D.b8Q=new A.P(24,88,24,150)
D.b8Z=new A.P(2,12,2,12)
D.b9t=new A.P(8,4,0,4)
D.cHY=w([0.72,0.18,0.08,0,0,0.18,0.72,0.08,0,0,0.18,0.18,0.62,0,0,0,0,0,1,0],x.n)
D.b9G=new A.wd(null,null,D.cHY,B.Ck)
D.ecR=new A.u(!0,B.o,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.eux=new A.H("Ler artigo",null,D.ecR,B.of,null,null,B.x,null,1,null,null)
D.bd8=new A.bR(1,B.ap,D.eux,null)
D.bs_=new A.ah(62109,"MaterialIcons",!1)
D.bts=new A.a7(B.jB,14,B.a4,null,null,null)
D.btR=new A.a7(At.ls,22,B.c6,null,null,null)
D.bvs=new A.a7(Ae.ik,20,B.f,null,null,null)
D.bvM=new A.a7(B.c1,14,B.o,null,null,null)
D.bw3=new A.a7(B.d1,16,B.c6,null,null,null)
D.bwn=new A.a7(A9.yO,null,B.f,null,null,null)
D.bqZ=new A.ah(61183,"MaterialIcons",!1)
D.a5i=new A.a7(D.bqZ,40,B.f,null,null,null)
D.c8a=w([D.CT,B.o,B.jp],x.W)
D.c3u=new A.aZ(B.aI,B.b2,B.O,D.c8a,null,null)
D.aTD=new A.E(1,0.8392156862745098,0.8274509803921568,0.8196078431372549,B.p)
D.aWu=new A.E(1,0.9058823529411765,0.8980392156862745,0.8941176470588236,B.p)
D.ca9=w([D.aTD,B.ud,D.aWu],x.W)
D.c3D=new A.aZ(B.a2,B.aE,B.O,D.ca9,null,null)
D.aFj=new C.I5("blog-senado-cronologia-01-nascimento","Senado Federal: do papel de 1824 \xe0 Casa da Federa\xe7\xe3o","Criado pela Constitui\xe7\xe3o de 1824 e instalado em 1826, o Senado mudou de sede, de regime e de fun\xe7\xe3o at\xe9 virar a Casa dos estados e do Distrito Federal.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-01-nascimento.mp3","## 1824, nasce no papel\n\nA primeira Constitui\xe7\xe3o do Brasil, outorgada em 25 de mar\xe7o de 1824, criou a Assembleia Geral com duas Casas, C\xe2mara dos Deputados e Senado. O desenho era bicameral, mas ainda n\xe3o era o Senado da Federa\xe7\xe3o de hoje. O Brasil imperial era um Estado unit\xe1rio, as prov\xedncias n\xe3o tinham autonomia como os estados atuais, e os senadores tinham mandato vital\xedcio.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1826, abre as portas\n\nEm 6 de maio de 1826 aconteceu a sess\xe3o de abertura da primeira legislatura, no Pal\xe1cio do Conde dos Arcos, no Rio de Janeiro. Eram cinquenta senadores, escolhidos pelo imperador a partir de listas tr\xedplices das prov\xedncias. A exig\xeancia inclu\xeda idade m\xednima de quarenta anos e renda alta para a \xe9poca. Era uma Casa de elite, pensada para dar estabilidade ao Imp\xe9rio.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\n1824, Constitui\xe7\xe3o cria o Senado\n1826, primeira sess\xe3o no Rio de Janeiro\n1891, Rep\xfablica recria a Casa federativa\n1960, mudan\xe7a para Bras\xedlia\n1988, Senado atual, oitenta e um senadores\n:::\n\n## 1889 a 1891, muda o regime\n\nCom a Proclama\xe7\xe3o da Rep\xfablica, em 1889, o Senado do Imp\xe9rio acabou. A Constitui\xe7\xe3o de 1891 recriou a Casa em modelo federativo, inspirado no Senado dos Estados Unidos. A partir da\xed, cada estado passou a ter representa\xe7\xe3o igual, porque a fun\xe7\xe3o central deixou de ser proteger a Coroa e passou a ser equilibrar a Federa\xe7\xe3o.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1925 a 1960, troca de endere\xe7o\n\nO Senado funcionou no Pal\xe1cio do Conde dos Arcos at\xe9 o fim de 1924 e depois se mudou para o Pal\xe1cio Monroe, ainda no Rio de Janeiro. Em 1960, com a inaugura\xe7\xe3o de Bras\xedlia, a Casa foi para o Pal\xe1cio do Congresso Nacional, projetado por Oscar Niemeyer, onde funciona at\xe9 hoje ao lado da C\xe2mara dos Deputados.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1988, o Senado de hoje\n\nA Constitui\xe7\xe3o de 1988 consolidou o Senado como Casa dos estados e do Distrito Federal. S\xe3o oitenta e um senadores, tr\xeas por estado e tr\xeas pelo Distrito Federal, com mandato de oito anos e idade m\xednima de trinta e cinco anos. Al\xe9m de fazer leis, a Casa sabatina autoridades, fiscaliza, julga crimes de responsabilidade e controla limites da d\xedvida p\xfablica.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nCriado pela Constitui\xe7\xe3o de 1824 e instalado em 1826, o Senado mudou de sede, de regime e de fun\xe7\xe3o at\xe9 virar a Casa dos estados e do Distrito Federal.\n:::")
D.aFk=new C.I5("blog-senado-cronologia-02-projeto-vira-lei","Cronologia de uma lei: o caminho at\xe9 o Senado e depois dele","Um projeto pode nascer na C\xe2mara, no Senado, no Executivo ou por iniciativa popular. Depois ele atravessa comiss\xf5es, plen\xe1rio, san\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-02-projeto-vira-lei.mp3","## Primeiro, algu\xe9m apresenta\n\nA hist\xf3ria come\xe7a com a apresenta\xe7\xe3o do projeto. Podem propor parlamentares, comiss\xf5es, o presidente da Rep\xfablica, tribunais superiores, o procurador-geral e tamb\xe9m os cidad\xe3os, por iniciativa popular. A Casa onde o texto nasce \xe9 a Casa iniciadora. A outra Casa entra depois como revisora.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Depois, as comiss\xf5es examinam\n\nAntes do plen\xe1rio, o projeto passa por comiss\xf5es tem\xe1ticas. Ali ele recebe relator, audi\xeancias p\xfablicas, emendas e parecer. A Comiss\xe3o de Constitui\xe7\xe3o e Justi\xe7a examina se o texto respeita a Constitui\xe7\xe3o. Muitos projetos s\xe3o aprovados de forma terminativa nas comiss\xf5es, sem ir ao plen\xe1rio, salvo recurso.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nApresenta\xe7\xe3o do projeto\nComiss\xf5es e relator\nPlen\xe1rio da Casa iniciadora\nRevis\xe3o na outra Casa\nSan\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o\n:::\n\n## No Senado, revis\xe3o de verdade\n\nQuando o projeto vem da C\xe2mara, o Senado pode aprovar sem mudar, rejeitar ou emendar. Se emendar, o texto volta para a C\xe2mara decidir sobre as mudan\xe7as. Se nascer no Senado, o caminho se inverte. Esse vai e volta \xe9 o cora\xe7\xe3o do bicameralismo, nenhuma Casa faz lei sozinha.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## San\xe7\xe3o, veto e promulga\xe7\xe3o\n\nAprovado nas duas Casas, o projeto vai ao presidente da Rep\xfablica, que pode sancionar ou vetar, no todo ou em parte. Se houver veto, o Congresso pode derrub\xe1-lo em sess\xe3o conjunta. Sancionada ou promulgada, a lei \xe9 publicada no Di\xe1rio Oficial e s\xf3 ent\xe3o come\xe7a a produzir efeitos, respeitada a vac\xe2ncia prevista.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Por que a cronologia importa\n\nCada etapa tem prazo, qu\xf3rum e regra pr\xf3pria. Lei complementar exige maioria absoluta. Emenda \xe0 Constitui\xe7\xe3o exige tr\xeas quintos em dois turnos nas duas Casas e n\xe3o vai \xe0 san\xe7\xe3o presidencial. Entender a ordem evita confundir projeto aprovado com lei vigente, que s\xe3o momentos diferentes.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nUm projeto pode nascer na C\xe2mara, no Senado, no Executivo ou por iniciativa popular. Depois ele atravessa comiss\xf5es, plen\xe1rio, san\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o.\n:::")
D.aFg=new C.I5("blog-senado-cronologia-03-sabatina","Sabatina no Senado: a cronologia de uma nomea\xe7\xe3o","Ministros do Supremo, diretores do Banco Central e outras autoridades s\xf3 assumem depois de indica\xe7\xe3o, argui\xe7\xe3o p\xfablica e voto secreto no Senado.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-03-sabatina.mp3","## A indica\xe7\xe3o chega\n\nO processo come\xe7a fora do Senado, com a indica\xe7\xe3o feita pela autoridade competente, em geral o presidente da Rep\xfablica. A mensagem chega \xe0 Casa com curr\xedculo e documentos. Sem essa etapa, n\xe3o h\xe1 sabatina, porque o Senado aprova previamente a escolha, mas n\xe3o escolhe o nome no lugar de quem indica.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## A comiss\xe3o argui em p\xfablico\n\nO indicado \xe9 ouvido pela comiss\xe3o competente, normalmente a Comiss\xe3o de Constitui\xe7\xe3o e Justi\xe7a. Senadores perguntam sobre trajet\xf3ria, ideias, conflitos de interesse e compromissos. \xc9 a argui\xe7\xe3o p\xfablica prevista no artigo cinquenta e dois da Constitui\xe7\xe3o. A sess\xe3o \xe9 transmitida e vira registro p\xfablico da nomea\xe7\xe3o.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nIndica\xe7\xe3o formal\nArgui\xe7\xe3o p\xfablica na comiss\xe3o\nParecer e voto da comiss\xe3o\nVoto secreto no plen\xe1rio\nNomea\xe7\xe3o e posse\n:::\n\n## O relat\xf3rio e o voto da comiss\xe3o\n\nDepois das perguntas, o relator apresenta parecer e a comiss\xe3o vota. Se aprovar, a indica\xe7\xe3o segue para o plen\xe1rio. Se rejeitar, o caminho fica muito mais dif\xedcil, porque o plen\xe1rio ainda pode decidir, mas o sinal pol\xedtico \xe9 forte. A comiss\xe3o funciona como filtro t\xe9cnico e pol\xedtico.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Plen\xe1rio decide em voto secreto\n\nNo plen\xe1rio, a aprova\xe7\xe3o \xe9 por voto secreto. Para ministros do Supremo Tribunal Federal, a Constitui\xe7\xe3o exige maioria absoluta do Senado. Aprovado, o nome volta para a nomea\xe7\xe3o formal e a posse. Rejeitado, a vaga continua aberta e uma nova indica\xe7\xe3o precisa ser feita.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Quem passa por esse caminho\n\nPassam pela sabatina magistrados nos casos constitucionais, ministros do Tribunal de Contas indicados pelo presidente, presidente e diretores do Banco Central, procurador-geral da Rep\xfablica e outras autoridades previstas em lei. Chefes de miss\xe3o diplom\xe1tica tamb\xe9m s\xe3o aprovados, mas em sess\xe3o secreta.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nMinistros do Supremo, diretores do Banco Central e outras autoridades s\xf3 assumem depois de indica\xe7\xe3o, argui\xe7\xe3o p\xfablica e voto secreto no Senado.\n:::")
D.aFi=new C.I5("blog-senado-cronologia-04-cpi","CPI no Senado: da assinatura ao relat\xf3rio final","Comiss\xe3o Parlamentar de Inqu\xe9rito investiga fato determinado, pode convocar, requisitar documentos e termina com relat\xf3rio, sem condenar ningu\xe9m.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-04-cpi.mp3","## Nasce com fato determinado\n\nUma CPI n\xe3o investiga qualquer assunto. A Constitui\xe7\xe3o exige fato determinado e prazo certo, com requerimento de um ter\xe7o dos membros da Casa. No Senado, isso significa vinte e sete assinaturas. O objeto precisa estar claro desde o nascimento, porque \xe9 ele que limita o poder de investiga\xe7\xe3o.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Instala, escolhe comando e planeja\n\nInstalada a comiss\xe3o, s\xe3o eleitos presidente e vice-presidente, e o relator \xe9 designado. A CPI define roteiro, pede documentos, marca depoimentos e pode criar subcomiss\xf5es. O trabalho \xe9 pol\xedtico e jur\xeddico ao mesmo tempo, com transmiss\xe3o p\xfablica na maior parte das sess\xf5es.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nRequerimento com fato determinado\nInstala\xe7\xe3o e escolha do relator\nDepoimentos e documentos\nRelat\xf3rio e vota\xe7\xe3o\nEncaminhamento ao Minist\xe9rio P\xfablico\n:::\n\n## Poderes de investiga\xe7\xe3o\n\nA CPI tem poderes de investiga\xe7\xe3o pr\xf3prios das autoridades judiciais. Pode convocar testemunhas e investigados, requisitar documentos, quebrar sigilos banc\xe1rio, fiscal e telef\xf4nico nos limites da Constitui\xe7\xe3o e pedir medidas ao Judici\xe1rio quando necess\xe1rio. Quem \xe9 convocado tem direitos, inclusive o de n\xe3o se autoincriminar.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O relat\xf3rio fecha o ciclo\n\nNo fim, o relator apresenta relat\xf3rio com conclus\xf5es e pedidos de indiciamento, quando entende haver ind\xedcios de crime. A comiss\xe3o vota o texto. Se aprovado, ele \xe9 encaminhado ao Minist\xe9rio P\xfablico e a outros \xf3rg\xe3os, que decidem se denunciam, arquivam ou pedem novas dilig\xeancias.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O que a CPI n\xe3o faz\n\nCPI n\xe3o julga, n\xe3o condena e n\xe3o prende por conta pr\xf3pria, salvo pris\xe3o em flagrante nas hip\xf3teses legais. A for\xe7a dela est\xe1 em expor fatos, produzir prova e pressionar institui\xe7\xf5es. A puni\xe7\xe3o, se houver, vem depois, no processo judicial ou administrativo pr\xf3prio.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nComiss\xe3o Parlamentar de Inqu\xe9rito investiga fato determinado, pode convocar, requisitar documentos e termina com relat\xf3rio, sem condenar ningu\xe9m.\n:::")
D.aFh=new C.I5("blog-senado-cronologia-05-impeachment","Impeachment no Senado: a cronologia do julgamento","A C\xe2mara autoriza, o Senado processa e julga. A condena\xe7\xe3o exige dois ter\xe7os e pode tirar o cargo e inabilitar por oito anos.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-05-impeachment.mp3","## A den\xfancia come\xe7a na C\xe2mara\n\nO processo por crime de responsabilidade do presidente da Rep\xfablica come\xe7a com den\xfancia apresentada \xe0 C\xe2mara dos Deputados. Uma comiss\xe3o especial analisa a admissibilidade e o plen\xe1rio decide se autoriza a instaura\xe7\xe3o. Sem autoriza\xe7\xe3o de dois ter\xe7os dos deputados, o caso n\xe3o chega ao Senado.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O Senado recebe e instaura\n\nAutorizado o processo, o Senado forma comiss\xe3o especial, ouve a defesa e decide sobre a instaura\xe7\xe3o. Se aceitar a den\xfancia, o presidente \xe9 afastado do cargo por at\xe9 cento e oitenta dias, e o vice-presidente assume interinamente. Se o julgamento n\xe3o terminar nesse prazo, o afastamento cessa, sem preju\xedzo do processo.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nDen\xfancia e comiss\xe3o na C\xe2mara\nAutoriza\xe7\xe3o por dois ter\xe7os dos deputados\nInstaura\xe7\xe3o e afastamento no Senado\nInstru\xe7\xe3o e defesa\nJulgamento por dois ter\xe7os dos senadores\n:::\n\n## Instru\xe7\xe3o, defesa e debates\n\nNa fase de instru\xe7\xe3o, s\xe3o ouvidas testemunhas, juntadas provas e apresentadas alega\xe7\xf5es. O acusado tem direito \xe0 defesa ampla, com advogados, e pode se manifestar. O presidente do Supremo Tribunal Federal preside o julgamento no Senado, garantindo o rito previsto na Constitui\xe7\xe3o e na lei.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O julgamento e os dois ter\xe7os\n\nNo julgamento final, cada senador vota nominalmente. A condena\xe7\xe3o s\xf3 acontece com dois ter\xe7os dos votos do Senado. Se n\xe3o atingir esse n\xfamero, o presidente \xe9 absolvido e volta ao cargo, se ainda estiver afastado. \xc9 um julgamento pol\xedtico com forma jur\xeddica, n\xe3o um processo penal comum.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Os efeitos da condena\xe7\xe3o\n\nCondenado, o presidente perde o cargo e fica inabilitado por oito anos para exercer fun\xe7\xe3o p\xfablica. A Constitui\xe7\xe3o separa esse efeito das san\xe7\xf5es judiciais cab\xedveis, que podem vir depois em processo pr\xf3prio. O mesmo desenho vale, com adapta\xe7\xf5es, para outras autoridades julgadas pelo Senado.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nA C\xe2mara autoriza, o Senado processa e julga. A condena\xe7\xe3o exige dois ter\xe7os e pode tirar o cargo e inabilitar por oito anos.\n:::")
D.acd=w([D.aFj,D.aFk,D.aFg,D.aFi,D.aFh],A.G("o<I5>"))
D.aZg=new A.E(1,0.9921568627450981,0.9098039215686274,0.8431372549019608,B.p)
D.cur=w([B.CG,D.aZg],x.W)
D.aLW=new A.bt(0,B.am,B.kt,B.fC,24)
D.cwl=w([D.aLW],x.V)
D.aTk=new A.E(1,0.16470588235294117,0.10196078431372549,0.3058823529411765,B.p)
D.aYr=new A.E(1,0.10588235294117647,0.07058823529411765,0.2,B.p)
D.cJm=w([D.aTk,D.aYr],x.W)
D.brq=new A.ah(61587,"MaterialIcons",!1)
D.cgK=w(["Casos Jur\xeddicos","Caso Jur\xeddico"],x.s)
D.exA=new C.Mc("casos-juridicos","Casos Jur\xeddicos","Hist\xf3rias reais, processo e julgamento, sem sensacionalismo",D.brq,B.eB,T.m8,D.cgK)
D.ct0=w(["Como ler uma lei","Tutorial","Tutoriais","O que \xe9 lei"],x.s)
D.exy=new C.Mc("tutoriais-juridicos","Tutoriais Jur\xeddicos","Aprenda o passo a passo, do zero ao uso na pr\xe1tica",B.co,B.mc,B.a_G,D.ct0)
D.cn8=w(["Fil\xf3sofos do Direito","Fil\xf3sofos"],x.s)
D.az2=new C.Mc("filosofos-do-direito","Fil\xf3sofos do Direito","As ideias que moldaram a Justi\xe7a, pessoa por pessoa",B.fW,B.cA,B.lj,D.cn8)
D.cjD=w(["Quem faz as leis","Poderes e institui\xe7\xf5es","Senado Federal","Institui\xe7\xf5es"],x.s)
D.exx=new C.Mc("instituicoes-e-poderes","Institui\xe7\xf5es e Poderes","Quem faz a lei, quem julga e quem fiscaliza",B.eg,B.jX,AG.iL,D.cjD)
D.cA4=w(["Seus direitos","Direitos e Justi\xe7a"],x.s)
D.exz=new C.Mc("direitos-e-justica","Direitos e Justi\xe7a","Seus direitos explicados com exemplos da vida real",B.ck,B.ea,Af.lh,D.cA4)
D.af4=w([D.exA,D.exy,D.az2,D.exx,D.exz],A.G("o<Mc>"))
D.b8F=new A.P(24,16,24,16)
D.erj=new A.H("Nenhum artigo publicado na base agora.",null,B.bQ,null,null,null,null,null,null,null,null)
D.dmu=new A.B(D.b8F,D.erj,null)
D.esQ=new A.H("Nenhum coment\xe1rio seu ainda. Escreva o primeiro.",null,B.j7,null,null,null,null,null,null,null,null)
D.dnr=new A.B(B.yi,D.esQ,null)
D.aN5=new A.pO(!1,!1,B.bU,!0,90,!0,!0,null)
D.dA3=new A.dz(0,0,0,0,null,null,D.aN5,null)
D.fdc=new C.aKV(null)
D.aR6=new Aj.E0(D.fdc,null)
D.bBp=new A.dL(!0,D.aR6,null)
D.dAb=new A.dz(0,0,0,0,null,null,D.bBp,null)
D.bpF=new C.aa1(0.12,null)
D.dAd=new A.dz(null,-20,18,null,null,null,D.bpF,null)
D.bpG=new C.aa1(-0.12,null)
D.dAh=new A.dz(18,-20,null,null,null,null,D.bpG,null)
D.dCk=new A.W("nao-lidos","N\xe3o lidos")
D.dI8=new A.W("em-alta","Em Alta")
D.ej2=new A.H("Como funciona o Blog Jur\xeddico",null,B.h5,null,null,null,null,null,null,null,null)
D.bbC=new A.aQ(1,B.P,D.ej2,null)
D.cHI=w([AC.Po,B.N,D.bbC],x.p)
D.dQ7=new A.dl(B.a9,B.d,B.e,B.i,null,B.j,null,0,D.cHI,null)
D.bxO=new A.a7(B.d1,18,B.eB,null,null,null)
D.e9k=new A.u(!0,B.eZ,null,null,null,null,13.5,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.elR=new A.H("Ou\xe7a a narra\xe7\xe3o e des\xe7a tela por tela.",null,D.e9k,null,null,null,null,null,null,null,null)
D.bbE=new A.aQ(1,B.P,D.elR,null)
D.cIh=w([D.bxO,B.N,D.bbE],x.p)
D.dQp=new A.dl(B.a9,B.d,B.e,B.i,null,B.j,null,0,D.cIh,null)
D.dg0={"Como ler uma lei sem se perder":0,"O que \xe9 lei e como ela surgiu":1,"Poderes e institui\xe7\xf5es do Brasil":2,"Quem faz as leis: C\xe2mara, Senado e Congresso":3,"Seus direitos e como a Justi\xe7a funciona":4}
D.dT6=new A.c5(D.dg0,5,A.G("c5<c>"))
D.dPl=new C.aHa(null)
D.aRO=new A.cV(B.v,null,null,D.dPl,null)
D.do2=new A.B(Ad.qX,D.aRO,null)
D.dXU=new E.dm(D.do2,null)
D.e0H=new A.bo(" com narra\xe7\xe3o.",null,null,B.a3,null,null,null,null,null,null,null)
D.e1d=new A.bo("Artigos, conceitos e bastidores do Direito, em ",null,null,B.a3,null,null,null,null,null,null,null)
D.e1E=new A.bo(" e ",null,null,B.a3,null,null,null,null,null,null,null)
D.e2h=new A.u(!0,B.c6,null,"PlusJakartaSans",null,null,24,B.d3,null,-0.4,null,null,1.15,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.e2K=new A.u(!0,B.c6,null,"PlusJakartaSans",null,null,16,B.q,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZ_=new A.E(1,0.1411764705882353,0.11372549019607843,0.23921568627450981,B.p)
D.e3g=new A.u(!0,D.aZ_,null,"PlayfairDisplay",null,null,34,B.e6,null,-0.5,null,null,1.08,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.e3l=new A.u(!0,B.f,null,"PlusJakartaSans",null,null,14.5,B.V,null,-0.3,null,null,1.25,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.e4Y=new A.u(!0,B.c6,null,null,null,null,11,B.q,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ZF=new A.E(1,0.22745098039215686,0.19607843137254902,0.3411764705882353,B.p)
D.e6l=new A.u(!0,D.ZF,null,null,null,null,16,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e87=new A.u(!0,B.c6,null,null,null,null,11,B.V,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8b=new A.u(!0,B.c6,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.i0=new A.u(!0,D.ZF,null,null,null,null,17,null,null,null,null,null,1.75,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.ebX=new A.u(!0,B.a4,null,null,null,null,12,null,B.bG,null,null,null,null,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.axY=new A.u(!0,B.c6,null,null,null,null,null,B.q,B.Eg,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edg=new A.u(!0,B.f,null,null,null,null,13.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.i1=new A.u(!0,B.eF,null,null,null,null,17,null,null,null,null,null,1.75,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.ef1=new A.u(!0,B.f,null,"PlusJakartaSans",null,null,19,B.al,null,-0.3,null,null,null,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.ef4=new A.u(!0,B.f,null,"PlusJakartaSans",null,null,13,B.q,null,null,null,null,null,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.e4j=new A.u(!0,B.f,null,"PlusJakartaSans",null,null,12,B.V,null,1.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eiX=new A.H("CASO JUR\xcdDICO \xb7 HIST\xd3RIA REAL",null,D.e4j,null,null,null,null,null,null,null,null)
D.awS=new A.u(!0,B.c6,null,null,null,null,20,B.al,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emj=new A.H("Avaliar artigo",null,D.awS,null,null,null,null,null,null,null,null)
D.e4e=new A.u(!0,B.eB,null,null,null,null,10.5,B.V,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eoX=new A.H("PROCESSO \xb7 J\xdaRI \xb7 MEM\xd3RIA DAS V\xcdTIMAS",null,D.e4e,null,null,null,null,null,null,null,null)
D.e5a=new A.u(!0,B.f,null,"PlusJakartaSans",null,null,11,B.V,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.epj=new A.H("CASO REAL",null,D.e5a,null,null,null,null,null,null,null,null)
D.eqV=new A.H("Lido",null,V.Vn,null,null,null,null,null,null,null,null)
D.aWm=new A.E(1,0.4196078431372549,0.36470588235294116,0.2627450980392157,B.p)
D.e3_=new A.u(!0,D.aWm,null,null,null,null,11,null,B.bG,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ety=new A.H("Foto real: Suzane escoltada. Fonte: Murderpedia.",null,D.e3_,null,null,null,null,null,null,null,null)
D.euz=new A.H("Coment\xe1rios",null,D.awS,null,null,null,null,null,null,null,null)
D.fdy=new A.z("enviar-comentario-blog",x.O)
D.feD=new A.z("leitor-blog-por-telas",x.O)
D.ff7=new A.z("blog-busca-padrao-inicio",x.O)
D.ffj=new A.z("campo-comentario-blog",x.O)
D.ffl=new A.z("blog-busca-campo",x.O)
D.ffp=new A.z("aviso-folha-blog",x.O)
D.ffC=new A.z("menu-flutuante-blog",x.O)
D.ffH=new A.z("indicador-tela-blog",x.O)
D.fhR=new A.z("grampo-caso-blog",x.O)
D.fiO=new A.z("abaixar-folha-blog",x.O)
D.fkF=new A.z("fio-investigacao-caso",x.O)
D.fkZ=new A.z("voltar-tela-blog",x.O)
D.fmX=new A.z("descer-tela-blog",x.O)
D.fo2=new A.z("area-toque-ouvir-blog",x.O)
D.aB7=new C.u_("blog-casos-01-suzane-von-richthofen","Caso Richthofen: a filha, o plano e o j\xfari que parou o Brasil","Manfred e Mar\xedsia von Richthofen foram mortos na madrugada de 31 de outubro de 2002. A investiga\xe7\xe3o desmontou a encena\xe7\xe3o de um assalto, chegou \xe0 filha do casal e terminou num dos j\xfaris mais acompanhados da hist\xf3ria do pa\xeds.",y.h,"Casos Jur\xeddicos","5",y.b)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"fg6","eyj",()=>A.U("^:::(fluxo|quadros|destaque|cenas|personagens)\\s*(.*)$",!0,!1,!1,!1))
w($,"fgM","eyK",()=>A.U("^!\\[([^\\]]*)\\]\\(((?:https?://|assets/)[^)\\s]+)\\)$",!0,!1,!1,!1))
w($,"fiQ","eA6",()=>A.U("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1))
w($,"fgT","eyR",()=>A.U("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1))
w($,"fhR","ezw",()=>A.U("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1))
w($,"fi0","ecX",()=>{var v,u,t=A.a([],x.k)
for(v=0;v<5;++v){u=D.acd[v]
t.push(C.eRe(u.a,u.b,u.c,y.i,"Senado Federal","4",u.e))}return t})
w($,"ffq","exQ",()=>A.U("\\[([^\\]]*)\\]\\((https?://[^)\\s]+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|~~([^~\\n]+)~~|\\*([^*\\n]+)\\*|`([^`\\n]+)`|(https?://[^\\s)]+)",!0,!1,!1,!1))})()};
(a=>{a["Sqfku/9qjAr/zdLaUBtQSDpNLMI="]=a.current})($__dart_deferred_initializers__);