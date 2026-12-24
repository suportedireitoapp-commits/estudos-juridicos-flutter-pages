((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,S,T,U,V,W,X,Y,G,Z,A_,L,C={
eaO(d,e){if(A.n(e)==="blog-filosofos-01-platao")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/platao-narracao.mp3"
if(A.n(e)==="blog-senado-01-senado-federal")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-narracao.mp3"
if(A.n(e)==="blog-casos-01-suzane-von-richthofen")return y.b
return B.b.q(d)},
eL2(d,e){if(A.n(d)==="blog-filosofos-01-platao")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/platao-capa.webp"
if(A.n(d)==="blog-senado-01-senado-federal")return y.i
if(A.n(d)==="blog-casos-01-suzane-von-richthofen")return y.h
return B.b.q(e)},
a38(d){var w=d==null?null:B.b.q(J.a3(d))
return w==null?"":w},
eRU(d){var w,v,u=B.b.q(d)
if(u===u.toUpperCase()){w=A.V("[A-Z\xc0-\xda]",!0,!1,!1,!1)
v=w.b.test(u)}else v=!1
if(!v)return u
return A.h5(u.toLowerCase(),A.V("(^\\p{L})|([:\u2014\u2013-]\\s*\\p{L})",!0,!1,!1,!0),new C.dMi(),null)},
e9x(d,e){return e*9/16+64+100.5*B.l.U(d,1,2)},
edk(d){var w,v,u,t,s,r,q,p,o,n,m=B.b.q(d),l=m.length
if(l===0)return B.r
w=A.a([],x.s)
for(v=0,u=0;u<l;++u){t=m[u]
s=u-v+1
if(A.dp(".!?;:",t,0)){r=u+1
q=r===l||m[r]===" "}else q=!1
if(!(t===","&&s>=95))p=t===" "&&s>=150
else p=!0
if(q&&s>=25||p){o=u+1
n=B.b.q(B.b.Z(m,v,o))
if(n.length!==0)w.push(n)
v=o
for(;;){if(!(v<l&&m[v]===" "))break;++v}u=v-1}}if(v<l){n=B.b.q(B.b.aC(m,v))
if(n.length!==0)w.push(n)}return w},
eRO(d){var w=A.h5(d,A.V("\\[([^\\]]*)\\]\\((?:https?://[^)\\s]+)\\)",!0,!1,!1,!1),new C.dMe(),null),v=A.V("https?://[^\\s)]+",!0,!1,!1,!1)
w=A.a7(w,v,"")
w=A.a7(w,"**","")
w=A.a7(w,"__","")
w=A.a7(w,"~~","")
w=A.a7(w,"`","")
v=A.V("(^|\\s)\\*([^*]+)\\*",!0,!1,!1,!1)
w=A.a7(w,v,"$1$2")
v=A.V("\\s+",!0,!1,!1,!1)
return B.b.q(A.a7(w,v," "))},
dLB(d){var w,v,u,t,s,r=A.a([],x.s),q=A.a7(d,"\r\n","\n").split("\n"),p=q.length,o=!1,n=0
for(;n<q.length;q.length===p||(0,A.I)(q),++n){w=B.b.q(q[n])
if(B.b.O(w,":::")){o=w!==":::"
continue}if(o)continue
if(w.length===0||B.b.O(w,"![")||B.b.O(w,"|")||w==="---"||w==="***"||B.b.O(w,"Foto:")||B.b.O(w,"Fonte:")||B.b.O(w,"Legenda:")||B.b.O(w,"Figura"))continue
v=A.V("^#{1,6}\\s+",!0,!1,!1,!1)
v=A.h6(w,v,"",0)
u=A.V("^[-*\u2022]\\s+",!0,!1,!1,!1)
v=A.h6(v,u,"",0)
u=A.V("^\\d+[.)]\\s+",!0,!1,!1,!1)
v=A.h6(v,u,"",0)
u=A.V("^>\\s?",!0,!1,!1,!1)
for(v=C.edk(A.h6(v,u,"",0)),u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t){s=C.eRO(v[t])
if(s.length!==0)r.push(s)}o=!1}return r},
eMb(d,e,f){var w,v,u,t,s,r,q
if(d.length===0)return-1
w=e==null?null:B.m.ah(e.a,1000)
if(w==null)w=0
if(w<=0)return 0
v=B.l.U(B.m.ah(f.a,1000)/w,0,0.999999)
u=A.a([],x.X)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.I)(d),++s)u.push(d[s].length+12)
r=v*B.c.cf(u,0,new C.dHl())
for(t=u.length,q=0;q<t;++q){r-=u[q]
if(r<0)return q}return d.length-1},
b_b(d){var w,v,u,t,s,r,q,p,o,n,m={},l=A.a7(d,"\r\n","\n").split("\n"),k=x.s,j=A.a([],k)
for(w=0;v=l.length,w<v;){u=l[w]
t=B.b.q(u)
if(t.length===0){++w
continue}if(B.b.O(t,":::")&&t!==":::"){s=A.a([u],k);++w
for(;;){u=w<v
if(!(u&&B.b.q(l[w])!==":::"))break
s.push(l[w]);++w}if(u){s.push(l[w]);++w}j.push(B.c.a3(s,"\n"))
continue}if(B.b.O(t,"|")){s=A.a([],k)
for(;;){if(!(w<v&&B.b.O(B.b.q(l[w]),"|")))break
s.push(l[w]);++w}j.push(B.c.a3(s,"\n"))
continue}j.push(u);++w}r=new C.dK1()
q=A.a([],k)
m.a=A.a([],k)
m.b=0
p=new C.dK0(m,q)
for(k=j.length,o=0;o<j.length;j.length===k||(0,A.I)(j),++o){s=j[o]
v=A.V("^#{1,6}\\s",!0,!1,!1,!1)
u=B.b.q(s)
if(v.b.test(u)&&m.b>300)p.$0()
n=r.$1(s)
v=m.b
if(v>0&&v+n>900)p.$0()
m.a.push(s)
m.b+=n}p.$0()
return q},
eO_(d,e){var w,v,u
if(d.length===0||e<0)return 0
for(w=0,v=0;u=d.length,v<u;++v){w+=C.dLB(d[v]).length
if(e<w)return v}return u-1},
dHk(d,e){var w=null
return new A.ps(A.rm(d),B.b_,B.v,e,B.b1,w,w,A.t(B.v,D.a49,B.h,B.f0,w,w,w,w,w,w,w,w,w,w),w)},
ezq(d,e,f,g,h,i,j){return new C.tr(d,e,f,g,h,i,j)},
ezr(d){var w=J.P(d),v=w.h(d,"id"),u=C.a38(w.h(d,"titulo")),t=C.a38(w.h(d,"resumo")),s=C.eL2(w.h(d,"id"),C.a38(w.h(d,"imagem_url"))),r=C.a38(w.h(d,"categoria")),q=C.a38(w.h(d,"tempo_leitura_min")),p=w.h(d,"id")
return new C.tr(v,u,t,s,r,q,C.eaO(C.a38(w.h(d,"audio_url")),p))},
dSi(d){var w=A.a([D.aAq],x.k)
B.c.v(w,$.dWH())
B.c.v(w,new A.R(d,new C.dx7(),A.a_(d).i("R<1>")))
return w},
euR(){return new C.K2(null)},
eyi(d){var w=null
return A.h5(A.h5(A.h5(A.h5(d,A.V("\\*\\*([^\\*\\n]+?)\\s+\\*\\*",!0,!1,!1,!1),new C.ciO(),w),A.V("\\*\\*([^\\*\\n]+?)\\*\\*(?=[a-zA-Z0-9\xc0-\xff])",!0,!1,!1,!1),new C.ciP(),w),A.V("(^|[^\\*])\\*([^\\*\\n]+?)\\s+\\*(?!\\*)",!0,!1,!1,!1),new C.ciQ(),w),A.V("[ \\t]+([.,;:!?])",!0,!1,!1,!1),new C.ciR(),w)},
dMi:function dMi(){},
dMe:function dMe(){},
dHl:function dHl(){},
dK1:function dK1(){},
dK0:function dK0(d,e){this.a=d
this.b=e},
tr:function tr(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dx7:function dx7(){},
K2:function K2(d){this.a=d},
aTW:function aTW(d,e,f){var _=this
_.d=d
_.e=e
_.f=!0
_.w=_.r=!1
_.x=""
_.y=f
_.z="todas"
_.c=_.a=null},
cOJ:function cOJ(d,e){this.a=d
this.b=e},
cOK:function cOK(){},
cOL:function cOL(){},
cOM:function cOM(d,e){this.a=d
this.b=e},
cON:function cON(d){this.a=d},
cOU:function cOU(d,e){this.a=d
this.b=e},
cOH:function cOH(){},
cOI:function cOI(d){this.a=d},
cOY:function cOY(d){this.a=d},
cOX:function cOX(d,e){this.a=d
this.b=e},
cOZ:function cOZ(d){this.a=d},
cP_:function cP_(d){this.a=d},
cOW:function cOW(d){this.a=d},
cP0:function cP0(d){this.a=d},
cP1:function cP1(d,e){this.a=d
this.b=e},
cOV:function cOV(d,e){this.a=d
this.b=e},
cP2:function cP2(){},
cP3:function cP3(d,e){this.a=d
this.b=e},
cP5:function cP5(){},
cP4:function cP4(d,e){this.a=d
this.b=e},
cOP:function cOP(d){this.a=d},
cOQ:function cOQ(d,e){this.a=d
this.b=e},
cOO:function cOO(d,e){this.a=d
this.b=e},
cOS:function cOS(){},
cOR:function cOR(d,e,f){this.a=d
this.b=e
this.c=f},
cOT:function cOT(d,e){this.a=d
this.b=e},
Sd:function Sd(d,e){this.c=d
this.a=e},
aha:function aha(d,e,f,g,h){var _=this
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
_.dx=0
_.c=_.a=null},
c8Q:function c8Q(d){this.a=d},
c8P:function c8P(d,e){this.a=d
this.b=e},
c8R:function c8R(d){this.a=d},
c8O:function c8O(d){this.a=d},
c8J:function c8J(d){this.a=d},
c8L:function c8L(){},
c8z:function c8z(d,e){this.a=d
this.b=e},
c8F:function c8F(d){this.a=d},
c8G:function c8G(d){this.a=d},
c8E:function c8E(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c8D:function c8D(){},
c8A:function c8A(d,e){this.a=d
this.b=e},
c8H:function c8H(d,e){this.a=d
this.b=e},
c8l:function c8l(d){this.a=d},
c8k:function c8k(d){this.a=d},
c8j:function c8j(d,e,f){this.a=d
this.b=e
this.c=f},
c8i:function c8i(){},
c8t:function c8t(d,e){this.a=d
this.b=e},
c8s:function c8s(d,e){this.a=d
this.b=e},
c8p:function c8p(){},
c8o:function c8o(d){this.a=d},
c8q:function c8q(d,e,f){this.a=d
this.b=e
this.c=f},
c8n:function c8n(){},
c8r:function c8r(d,e,f){this.a=d
this.b=e
this.c=f},
c8m:function c8m(){},
c8I:function c8I(d){this.a=d},
c8B:function c8B(d){this.a=d},
c8C:function c8C(d){this.a=d},
c8v:function c8v(d){this.a=d},
c8w:function c8w(d){this.a=d},
c8x:function c8x(d,e){this.a=d
this.b=e},
c8u:function c8u(d){this.a=d},
c8y:function c8y(d){this.a=d},
c8K:function c8K(d){this.a=d},
c8M:function c8M(d,e){this.a=d
this.b=e},
c8N:function c8N(d){this.a=d},
a7t:function a7t(d,e){this.c=d
this.a=e},
aKP:function aKP(d,e){var _=this
_.d=$
_.cj$=d
_.au$=e
_.c=_.a=null},
c7l:function c7l(d){this.a=d},
aKQ:function aKQ(d,e,f){this.b=d
this.c=e
this.a=f},
a7Z:function a7Z(d,e){this.c=d
this.a=e},
aE3:function aE3(d,e,f){this.c=d
this.d=e
this.a=f},
bJK:function bJK(d){this.a=d},
a92:function a92(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aNa:function aNa(){this.d=0
this.c=this.a=null},
ciO:function ciO(){},
ciP:function ciP(){},
ciQ:function ciQ(){},
ciR:function ciR(){},
ciM:function ciM(d,e){this.a=d
this.b=e},
ciN:function ciN(d,e){this.a=d
this.b=e},
ciL:function ciL(){},
ciE:function ciE(d){this.a=d},
ciK:function ciK(d,e,f){this.a=d
this.b=e
this.c=f},
ciF:function ciF(){},
ciG:function ciG(d,e,f){this.a=d
this.b=e
this.c=f},
ciI:function ciI(){},
ciH:function ciH(d,e){this.a=d
this.b=e},
ciJ:function ciJ(d,e){this.a=d
this.b=e},
aoJ:function aoJ(){},
eRS(d){var w,v
for(w=0;w<5;++w){v=D.adR[w]
if(v.aml(d))return v}return D.ayl},
L4:function L4(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bRX:function bRX(d){this.a=d},
a3f(d){var w,v
for(w=0;w<5;++w){v=D.aaZ[w]
if(v.a===A.n(d))return v}return null},
H9:function H9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.e=g
_.f=h}},D,A0,A1,A2,A3,A4,A5,F,A6,M,N,A7,E,A8,A9,Aa,H,Ab,Ac,O,Ad,Ae,Af,Ag,Ah,Ai,Aj,Ak,I,P,Al,K,Am,An,Q,Ao,Ap,Aq,Ar,R,As,At
J=c[1]
A=c[0]
B=c[2]
S=c[187]
T=c[160]
U=c[301]
V=c[261]
W=c[482]
X=c[496]
Y=c[515]
G=c[87]
Z=c[300]
A_=c[386]
L=c[502]
C=a.updateHolder(c[24],C)
D=c[494]
A0=c[118]
A1=c[445]
A2=c[345]
A3=c[346]
A4=c[508]
A5=c[495]
F=c[279]
A6=c[332]
M=c[360]
N=c[497]
A7=c[425]
E=c[241]
A8=c[408]
A9=c[371]
Aa=c[475]
H=c[186]
Ab=c[455]
Ac=c[157]
O=c[500]
Ad=c[510]
Ae=c[512]
Af=c[499]
Ag=c[505]
Ah=c[514]
Ai=c[506]
Aj=c[511]
Ak=c[507]
I=c[242]
P=c[324]
Al=c[236]
K=c[249]
Am=c[222]
An=c[513]
Q=c[232]
Ao=c[225]
Ap=c[498]
Aq=c[504]
Ar=c[501]
R=c[503]
As=c[421]
At=c[509]
C.tr.prototype={
aE(){var w=this
return A.a5(["id",w.a,"titulo",w.b,"resumo",w.c,"imagem_url",w.d,"categoria",w.e,"tempo_leitura_min",w.f,"audio_url",w.r],x.N,x.z)},
gaq(){return this.b}}
C.K2.prototype={
K(){var w=A.a([D.aAq],x.k)
B.c.v(w,$.dWH())
return new C.aTW(w,A.au(x.N),new A.cj(B.aW,$.ay()))}}
C.aTW.prototype={
a2(){this.a7()
this.Br()},
p(){var w=this.y
w.a1$=$.ay()
w.Y$=0
this.a5()},
Br(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Br=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bl(),$async$Br)
case 6:r=e
k=r.f5("blog_lidos_v1")
if(k==null)k=A.a([],x.s)
s.e=A.h_(k,A.a_(k).c)
q=A.bg(J.w(r.a,"blog_home_cache_v4"))
if(q!=null&&q.length!==0&&s.c!=null)s.l(new C.cOJ(s,q))
u=1
w=5
break
case 3:u=2
g=t.pop()
p=A.a2(g)
o=A.am(g)
w=5
break
case 2:w=1
break
case 5:u=8
k=$.b1().b
k===$&&A.f()
w=11
return A.b(k.a0("blog_edicao_posts").aD(0,"id, titulo, resumo, imagem_url, categoria, tempo_leitura_min, audio_url").aa("publicado",!0).cb(0,"data_publicacao",!1).bD(1000).aL(0,B.bj),$async$Br)
case 11:n=e
k=J.dt(n,x.P)
k=new A.aa(k,C.e9P(),A.N(k).i("aa<aU.E,tr>")).bE(0,new C.cOK())
i=A.G(k,k.$ti.i("K.E"))
m=i
w=12
return A.b(A.bl(),$async$Br)
case 12:l=e
k=m
h=A.a_(k).i("aa<1,U<c,@>>")
k=A.G(new A.aa(k,new C.cOL(),h),h.i("at.E"))
w=13
return A.b(l.aQ("String","blog_home_cache_v4",B.U.bi(k,null)),$async$Br)
case 13:if(s.c!=null)s.l(new C.cOM(s,m))
u=1
w=10
break
case 8:u=7
f=t.pop()
if(s.c!=null)s.l(new C.cON(s))
w=10
break
case 7:w=1
break
case 10:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Br,v)},
gawI(){var w,v,u,t,s=A.au(x.N)
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u].e
if(t.length!==0)s.E(0,t)}w=A.G(s,s.$ti.c)
B.c.ew(w)
return w},
gbet(){var w=B.b.q(this.x),v=this.d,u=A.a_(v).i("R<1>")
w=A.G(new A.R(v,new C.cOU(this,w.toLowerCase()),u),u.i("K.E"))
return w},
Nl(d){return this.b9M(d)},
b9M(d){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$Nl=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t.e.E(0,A.n(d.a))
w=3
return A.b(A.bl(),$async$Nl)
case 3:s=f
r=t.e
r=A.G(r,A.N(r).c)
w=4
return A.b(s.aQ("StringList","blog_lidos_v1",r),$async$Nl)
case 4:if(t.c==null){w=1
break}t.l(new C.cOH())
r=t.c
r.toString
A.dk(B.x,null,new C.cOI(d),null,r,!0,!0,!0,B.pn,null,null,!1,!1,x.H)
case 1:return A.j(u,v)}})
return A.k($async$Nl,v)},
A(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="PlayfairDisplay",h=x.w,g=A.ac(a6,B.Y,h).w.a.a>=1024,f=g?32:16,e=g?0:A.ac(a6,B.by,h).w.r.b,d=g?225:250+e,a0=k.gbet(),a1=g?d:d-32,a2=A.asO(D.f7y,k.y,B.o,D.f7k,new C.cOY(k),j,"Digite artigo, tema ou palavra-chave\u2026","Busque rapidamente por n\xfamero do artigo, sigla do c\xf3digo ou palavra-chave","Tudo do Direito, em segundos"),a3=A.cW(0,new A.pV(A.dQ("assets/images/blog/blog-filosofo-roxo.webp",D.VA,j,j,j,j,j,!1,B.b1,B.b_,!0,j,j,j,j,j),D.VA,!0,j),j,0,0,0),a4=x.W,a5=A.cW(0,new A.co(new A.u(j,j,j,j,j,new A.aZ(B.b7,B.aT,B.R,A.a([B.B.j(0.85),B.B.j(0.25),B.B.j(0.1)],a4),A5.r7,j),B.k),B.aI,j,j),j,0,0,0)
a4=A.cW(0,new A.co(new A.u(j,j,j,j,j,new A.aZ(B.ab,B.aG,B.R,A.a([B.f0.j(0.85),B.J,B.J],a4),j,j),B.k),B.aI,j,j),j,0,0,0)
w=x.p
v=A.a([],w)
if(!g)v.push(new A.dK(new C.cOZ(a6),"Voltar",j))
else v.push(A6.nL)
u=k.w?B.o:B.B.j(0.4)
v.push(A.cN(j,A.t(j,D.bsy,B.h,j,j,new A.u(u,j,A.ah(k.w?B.o:B.f.j(0.1),1),j,j,j,B.ag),j,48,j,j,j,j,j,48),B.D,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new C.cP_(k),j,j,j,j,j,j,j,j,j,j,!1,B.aL))
v=A.bh(j,A.M(v,B.j,j,B.ek,B.e,0,j,j),j,j,16,16,e+20,j)
u=g?40:20
t=g?40:20
s=A.d("Blog Jur\xeddico",j,j,j,j,j,A.af(j,j,B.f,j,B.ae,j,j,j,i,j,j,g?34:26,B.bw,j,B.E,j,1.05,!0,j,-0.4,j,j,j,j,j,j),j,j,j)
r=A.t(j,j,B.h,j,j,new A.u(B.f.j(0.4),j,j,A.r(999),j,j,B.k),j,34,j,j,j,j,j,2)
q=A.af(j,j,B.f.j(0.9),j,B.ae,j,j,j,i,j,j,12,B.bw,j,j,j,1.25,!0,j,j,j,j,j,j,j,j)
t=A.a([new E.da(new A.aN(B.V,j,B.a0,B.t,A.a([new A.B(new A.O(0,a1,0,0),a2,j),A.bh(j,A.t(j,new A.aN(B.V,j,B.a0,B.t,A.a([a3,a5,a4,D.dsD,As.vP,v,A.bh(36,A.x(A.a([s,B.Z,new A.b7(B.ob,A.M(A.a([r,B.ah,A.a0(A.Bj(B.cm,j,j,j,B.ec,j,j,!0,j,A.bA(A.a([D.dTK,A.bA(j,j,j,j,j,j,j,j,j,D.axB,""+k.gawI().length+" trilhas"),D.dUc,A.bA(j,j,j,j,j,j,j,j,j,D.axB,""+k.d.length+" artigos"),D.dTf],x.R),j,j,j,j,j,j,j,j,q,j),B.ai,j,j,B.aX,B.bR),1)],w),B.j,j,B.d,B.e,0,j,j),j)],w),B.n,j,B.d,B.e,0,B.i),j,j,u,t,j,j)],w),j),B.a3,j,j,Aa.wV,j,d,j,j,j,j,j,j),j,j,0,0,0,j)],w),j),j)],w)
if(k.w){a1=A.r(16)
a2=A.ah(B.o.j(0.3),1)
t.push(new E.da(new A.B(new A.O(f,16,f,0),A.t(j,A.x(A.a([D.dIQ,B.N,A.d("Artigos profundos, did\xe1ticos e sem juridiqu\xeas, divididos em trilhas fundamentais. Cada trilha re\xfane artigos com tabelas comparativas, exemplos pr\xe1ticos e an\xe1lises dos bastidores do poder.",j,j,j,j,j,A.af(j,j,B.f.j(0.65),j,j,j,j,j,j,j,j,12,j,j,j,j,1.55,!0,j,j,j,j,j,j,j,j),j,j,j)],w),B.n,j,B.d,B.e,0,B.i),B.h,j,j,new A.u(B.x,j,a2,a1,j,j,B.k),j,j,j,j,B.af,j,j,j),j),j))}if(k.d.length!==0&&k.x.length===0)for(p=0;p<5;++p){o=D.adR[p]
if(B.c.aP(k.d,new C.cP0(o)))t.push(new E.da(k.bhu(o,f),j))}a1=A.a([],w)
a2=A.a([A_.RD,D.dAy,D.duP],x.L)
for(a3=k.gawI(),a4=a3.length,p=0;p<a3.length;a3.length===a4||(0,A.I)(a3),++p){n=a3[p]
a2.push(new A.X(n,n))}a3=a2.length
p=0
for(;p<a2.length;a2.length===a3||(0,A.I)(a2),++p){m=a2[p]
a4=m.a
a5=k.z===a4?B.o:B.q4
v=new A.ap(999,999)
l=new A.as(B.f.j(0.1),1,B.C,-1)
a4=k.z===a4?B.f:B.a2
a1.push(new A.B(A9.iu,A.cN(j,A.t(j,A.d(m.b,j,j,j,j,j,new A.o(!0,a4,j,j,j,j,12.5,B.E,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j),B.h,j,j,new A.u(a5,j,new A.br(l,l,l,l),new A.aC(v,v,v,v),j,j,B.k),j,j,j,j,B.uk,j,j,j),B.D,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new C.cP1(k,m),j,j,j,j,j,j,j,j,j,j,!1,B.aL),j))}t.push(new E.da(new A.B(new A.O(f,24,f,0),A.x(A.a([A.dE(A.M(a1,B.j,j,B.d,B.e,0,j,j),j,B.D,j,j,j,j,!1,B.F),B.aK],w),B.n,j,B.d,B.e,0,B.i),j),j))
if(k.f&&k.d.length===0)t.push(new A.iq(new A.O(f,0,f,110),new A.qZ(new A.oL(new C.cP2(),3,!0,!0,!0,0,A.x4(),j),j),j))
else{a1=a0.length
if(a1===0)t.push(D.dPC)
else if(g){if(a1>60)a1=60
h=A.ac(a6,B.Y,h).w
a2=A.cy(a6,B.bx)
a2=a2==null?j:a2.gc_()
t.push(new A.iq(new A.O(f,0,f,110),T.aDc(!0,!0,new A.kA(3,14,14,1,C.e9x((a2==null?B.aX:a2).aW(0,1),(h.a.a-f*2-28)/3)),new C.cP3(k,a0),a1),j))}else{h=a1>60?60:a1
t.push(new A.iq(new A.O(f,0,f,110),S.JG(new C.cP4(k,a0),h,j,new C.cP5()),j))}}return A.t(j,E.nK(j,B.t,j,B.D,B.bC,j,j,!1,j,j,B.A,t),B.h,B.M,j,j,j,j,j,j,j,j,j,j)},
bhu(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.d,i=A.a_(j).i("R<1>"),h=A.G(new A.R(j,new C.cOP(d),i),i.i("K.E"))
if(h.length===0)return B.b9
j=d.a
w=j==="casos-juridicos"?248:228
i=d.e
v=A.a([i.j(0.92),X.Z5],x.W)
u=A.ah(d.f.j(0.45),1)
t=A.r(20)
s=A.a([new A.bt(0,B.ar,i.j(0.35),B.h0,22)],x.V)
r=B.B.j(0.32)
q=A.ah(B.f.j(0.35),1)
p=A.r(16)
p=A.t(k,A.ak(d.d,B.f,k,k,k,28),B.h,k,k,new A.u(r,k,q,p,k,k,B.k),k,52,k,k,k,k,k,52)
q=x.p
r=A.a0(A.x(A.a([A.d(d.b,k,k,k,k,k,D.e2z,k,k,k),B.cD,A.d(d.c,k,k,k,k,k,A.af(k,k,B.f.j(0.82),k,k,k,k,k,k,k,k,12,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k)],q),B.n,k,B.d,B.e,0,B.i),1)
o=A.r(999)
n=h.length
m=n===1?"artigo":"artigos"
v=A.t(k,A.M(A.a([p,B.ci,r,B.ah,A.cN(k,A.t(k,A.d(""+n+" "+m,k,k,k,k,k,A.af(k,k,i,k,k,k,k,k,k,k,k,11.5,k,k,B.a9,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),B.h,k,k,new A.u(B.f,k,k,o,k,k,B.k),k,k,k,k,B.oH,k,k,k),B.D,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.cOQ(l,h),k,k,k,k,k,k,k,k,k,k,!1,B.aL)],q),B.j,k,B.d,B.e,0,k,k),B.h,k,k,new A.u(k,k,u,t,s,new A.aZ(B.aP,B.b5,B.R,v,k,k),B.k),k,k,k,k,B.af,k,k,k)
s=l.c
s.toString
s=A.cy(s,B.bx)
i=s==null?k:s.gc_()
return A.x(A.a([new A.B(new A.O(e,24,e,0),v,k),B.aa,new A.ab(k,C.e9x((i==null?B.aX:i).aW(0,1),w),K.fV(!0,k,k,new C.cOR(l,h,w),A.c3(h,0,A.cw(10,"count",x.u),A.a_(h).c).gD(0),k,new A.O(e,0,0,0),k,B.pO,B.F,new C.cOS(),!1),k)],q),B.n,new A.z("carrossel-blog-"+j,x.O),B.d,B.e,0,B.i)},
awH(d,e,f){var w,v,u,t,s,r,q=null,p=d.e,o=C.eRS(p),n=o.a==="casos-juridicos",m=A.r(20),l=n?o.e.j(0.85):B.f.j(0.1)
l=A.ah(l,n?1.6:1)
w=n?A.a([new A.bt(0,B.ar,o.e.j(0.38),B.h0,22)],x.V):q
v=x.p
u=A.a([],v)
t=d.d
if(t.length!==0)u.push(C.dHk(t,720))
else u.push(A.t(q,q,B.h,D.Zk,q,q,q,q,q,q,q,q,q,q))
if(n)B.c.v(u,A.a([A.cW(0,new A.co(new A.u(q,q,q,q,q,new A.aZ(B.aT,B.b7,B.R,A.a([B.J,B.B.j(0.18),D.Zk.j(0.88)],x.W),B.dv,q),B.k),B.aI,q,q),q,0,0,0),A.bh(12,A.lj(-0.04,A.t(q,D.elg,B.h,q,q,new A.u(B.cK,q,q,A.r(4),A.a([new A.bt(0,B.ar,B.B.j(0.45),B.lp,8)],x.V),q,B.k),q,q,q,q,A2.kg,q,q,q)),q,q,12,q,q,q)],v))
if(f!=null){t=B.cK.j(0.9)
s=A.ah(B.c6.j(0.4),1)
r=A.r(999)
u.push(A.bh(q,A.t(B.v,A.d(A.n(f),q,q,q,q,q,D.dWK,q,q,q),B.h,q,D.aIh,new A.u(t,q,s,r,q,q,B.k),q,q,q,q,N.he,q,q,q),q,q,10,q,10,q))}if(this.e.k(0,A.n(d.a)))u.push(A.bh(q,A.t(q,D.ebq,B.h,q,q,new A.u(B.o,q,q,A.r(999),q,q,B.k),q,q,q,q,N.he,q,q,q),q,q,q,10,10,q))
t=A.a([],v)
if(p.length!==0)t.push(A.d(p.toUpperCase(),q,1,B.w,q,q,A.af(q,q,o.f,q,q,q,q,q,q,q,q,10,q,q,B.K,q,q,!0,q,1.2,q,q,q,q,q,q),q,q,q))
t.push(B.ak)
t.push(A.d(C.eRU(d.b),q,2,B.w,q,q,D.e6f,q,q,q))
p=d.c
if(p.length!==0)B.c.v(t,A.a([B.ak,A.d(p,q,2,B.w,q,q,A.af(q,q,B.f.j(0.6),q,q,q,q,q,q,q,q,12.5,q,q,q,q,1.45,!0,q,q,q,q,q,q,q,q),q,q,q)],v))
t.push(B.y)
p=A.a([],v)
s=d.f
if(s.length!==0)B.c.v(p,A.a([D.bqv,A3.iH,new A.bP(1,B.ao,A.d(s+" min",q,1,B.w,q,q,B.awr,q,q,q),q)],v))
p.push(B.bH)
if(d.r.length!==0)B.c.v(p,A.a([D.btc,B.P],v))
p.push(D.bar)
p.push(D.bsU)
t.push(A.M(p,B.j,q,B.d,B.e,0,q,q))
return A.cN(q,A.t(q,A.x(A.a([new I.jg(1.7777777777777777,new A.aN(B.V,q,B.c1,B.t,u,q),q),new A.B(B.af,A.x(t,B.n,q,B.d,B.e,0,B.i),q)],v),B.n,q,B.d,B.e,0,B.i),B.a3,q,q,new A.u(B.x,q,l,m,w,q,B.k),q,q,q,q,q,q,q,e),B.D,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new C.cOT(this,d),q,q,q,q,q,q,q,q,q,q,!1,B.aL)},
awG(d){return this.awH(d,null,null)}}
C.Sd.prototype={
K(){return new C.aha(A.pa(),new A.c7(null,x.A),A.IL(0,1),A.pa(),B.r)}}
C.aha.prototype={
a2(){var w,v=this
v.a7()
if(A.n(v.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a3f(v.a.c.a)!=null){w=C.a3f(v.a.c.a)
w=w==null?null:w.f
v.d=w==null?y.c:w
v.e=!1}v.IK()
w=v.f
v.y=w.ga9x().cQ(new C.c8Q(v))
w=w.a9
v.z=new A.dY(w,w.$ti.i("dY<1>")).cQ(new C.c8R(v))
v.Zl()
v.GX()},
p(){var w=this,v=w.y
if(v!=null)v.T(0)
v=w.z
if(v!=null)v.T(0)
w.as.p()
w.at.p()
w.f.p()
w.a5()},
bKJ(){$.aJ.p1$.push(new C.c8J(this))},
IK(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$IK=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.ax){w=1
break}t=4
o=r.at
w=7
return A.b(o.abJ(A.BW().aj("assets/assets/audio/blog/transicao-pagina.mp3").n(0),!1),$async$IK)
case 7:w=8
return A.b(o.hi(0.32),$async$IK)
case 8:r.ax=!0
t=2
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
return A.k($async$IK,v)},
Jr(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Jr=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.IK(),$async$Jr)
case 3:if(!r.ax){w=1
break}t=5
o=r.at
w=8
return A.b(o.fV(0,B.a1),$async$Jr)
case 8:w=9
return A.b(o.hi(0.32),$async$Jr)
case 9:o.e5(0).bZ(new C.c8L())
t=2
w=7
break
case 5:t=4
m=s.pop()
q=A.a2(m)
p=A.am(m)
w=7
break
case 4:w=2
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Jr,v)},
Qi(d){var w,v,u=this,t=B.m.U(d,0,1+(u.e?B.r:C.b_b(u.d)).length-1)
if(t===u.ay||u.as.f.length===0)return
w=u.c
w.toString
v=u.as
if(A.ac(w,B.aB,x.w).w.ax)v.a8a(t)
else v.Dl(t,B.aE,Ap.l3)},
bcv(d){var w=this
if(d===w.ay)return
w.l(new C.c8z(w,d))
w.Jr()},
auY(d){var w,v,u=this,t=A.n(u.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a3f(u.a.c.a)!=null?2:1
if(d<t)w=0
else{v=u.e?B.r:C.b_b(u.d)
w=1+C.eO_(v,d-t)}if(w!==u.ay)u.Qi(w)
else u.bKJ()},
bcp(d){var w,v,u,t=this
if(d instanceof A.pJ){t.ch=0
return!1}if(d instanceof A.wc){t.ch=t.ch+d.e
w=new A.aL(Date.now(),0,!1)
v=t.CW
u=v==null||w.d3(v).a>65e4
if(u&&t.ch>48){t.CW=w
t.ch=0
t.Qi(t.ay+1)}else if(u&&t.ch<-48){t.CW=w
t.ch=0
t.Qi(t.ay-1)}}return!1},
Zl(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Zl=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(A.n(r.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a3f(r.a.c.a)!=null){n=C.a3f(r.a.c.a)
n=n==null?null:n.f
r.d=n==null?y.c:n
if(r.c!=null)r.l(new C.c8F(r))
w=1
break}t=4
n=$.b1().b
n===$&&A.f()
n=n.a0("blog_edicao_posts").aD(0,"conteudo_md")
m=r.a.c.a
w=7
return A.b(n.aa("id",m==null?A.Tz(m):m).f_().aL(0,B.bj),$async$Zl)
case 7:q=e
n=q
r.d=C.a38(n==null?null:J.w(n,"conteudo_md"))
t=2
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
case 6:if(r.c!=null)r.l(new C.c8G(r))
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Zl,v)},
Ck(d){return this.bAV(d)},
bAV(d){var w=0,v=A.l(x.P),u,t,s,r,q,p
var $async$Ck=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.b(G.aqG(d),$async$Ck)
case 3:p=f
if(p==null||p.length===0){u=A.H(x.N,x.z)
w=1
break}try{t=B.U.bA(0,p,null)
s=x.N
r=x.z
s=x.f.b(t)?A.bT(t,s,r):A.H(s,r)
u=s
w=1
break}catch(o){u=A.H(x.N,x.z)
w=1
break}case 1:return A.j(u,v)}})
return A.k($async$Ck,v)},
GX(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$GX=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(Q.mP("blog_favoritos_v1",null,null),$async$GX)
case 2:t=e
w=3
return A.b(u.Ck("blog_avaliacoes_v1"),$async$GX)
case 3:s=e
w=4
return A.b(u.Ck("blog_comentarios_v1"),$async$GX)
case 4:r=e
if(u.c!=null)u.l(new C.c8E(u,t,s,r))
return A.j(null,v)}})
return A.k($async$GX,v)},
O3(d){return this.bdQ(d)},
bdQ(d){var w=0,v=A.l(x.H),u=this,t
var $async$O3=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.Ck("blog_avaliacoes_v1"),$async$O3)
case 2:t=f
J.bm(t,A.n(u.a.c.a),B.m.U(d,1,5))
w=3
return A.b(G.TY("blog_avaliacoes_v1",B.U.bi(t,null)),$async$O3)
case 3:if(u.c!=null)u.l(new C.c8A(u,d))
return A.j(null,v)}})
return A.k($async$O3,v)},
H2(d){return this.bjj(d)},
bjj(d){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$H2=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=B.b.q(d)
if(q.length===0){w=1
break}w=3
return A.b(t.Ck("blog_comentarios_v1"),$async$H2)
case 3:s=f
r=A.G(t.db,x.N)
r.push(q)
J.bm(s,A.n(t.a.c.a),r)
w=4
return A.b(G.TY("blog_comentarios_v1",B.U.bi(s,null)),$async$H2)
case 4:if(t.c!=null)t.l(new C.c8H(t,r))
case 1:return A.j(u,v)}})
return A.k($async$H2,v)},
b8z(){var w=null,v=this.c
v.toString
A.dk(B.q4,w,new C.c8l(this),w,v,!0,!0,!1,B.pn,w,w,!1,!1,x.H)},
bep(){var w=null,v=new A.cj(B.aW,$.ay()),u=this.c
u.toString
A.dk(B.q4,w,new C.c8t(this,v),w,u,!0,!0,!0,B.pn,w,w,!1,!1,x.H).ft(v.geg())},
O4(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$O4=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=J
w=2
return A.b(Q.mP("blog_favoritos_v1",null,null),$async$O4)
case 2:t=q.tM(e)
s=u.cx
r=u.a
if(s)t.H(0,A.n(r.c.a))
else t.E(0,A.n(r.c.a))
s=A.G(t,A.N(t).c)
w=3
return A.b(Ao.zs("blog_favoritos_v1",s,null,null),$async$O4)
case 3:if(u.c!=null){u.l(new C.c8I(u))
s=u.c.a_(x.q).f
s.aJ(A.cK(null,null,null,null,null,B.t,null,A.d(u.cx?"Artigo favoritado.":"Artigo removido dos favoritos.",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))}return A.j(null,v)}})
return A.k($async$O4,v)},
ber(){var w=$.ro(),v=this.a.c,u=v.b
return w.ht(0,Al.ta(null,null,u,u+"\n\n"+v.c))},
Zp(d,e,f,g){var w=null,v=A.r(999),u=A.ak(d,g?B.c6:B.f,w,w,w,23),t=g?B.K:B.a_
return A.o_(A.aB(!1,v,!0,new A.ab(w,58,A.x(A.a([u,B.cD,A.df(B.v,A.d(e,w,1,w,w,w,A.af(w,w,g?B.c6:B.f,w,w,w,w,w,w,w,w,11,w,w,t,w,1.1,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,B.aU)],x.p),B.j,w,B.ap,B.e,0,B.i),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),e)},
beF(d,e,f){return this.Zp(d,e,f,!1)},
ax0(d,e,f,g,h){var w=null,v=e?B.o:B.o.j(0.35),u=e?8:0,t=B.o.j(0.5),s=e?d:w
return A.o_(A.aY(!1,B.G,!0,w,A.aB(!1,w,!0,new A.ab(46,46,A.ak(g,B.f.j(e?1:0.45),w,w,w,22),w),B.b4,!0,w,w,w,w,f,w,w,w,w,w,w,s,w,w,w,w,w,w,w),B.h,v,u,w,t,B.b4,w,w,B.T),h)},
beL(){var w=this,v=w.ax0(new C.c8B(w),w.ay>0,D.fcV,B.qO,"Voltar tela"),u=w.ay
return A.x(A.a([v,B.Z,w.ax0(new C.c8C(w),u<1+(w.e?B.r:C.b_b(w.d)).length-1,D.feM,Af.qN,"Descer tela")],x.p),B.j,null,B.d,B.H,0,B.i)},
rG(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$rG=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=r.r?3:4
break
case 3:++r.dx
w=5
return A.b(r.f.dh(0),$async$rG)
case 5:if(r.c!=null)r.l(new C.c8v(r))
w=1
break
case 4:m=r.a.c
q=C.eaO(m.r,m.a)
if(J.aq(q)===0){r.c.a_(x.q).f.aJ(D.dQe)
w=1
break}p=++r.dx
if(r.c!=null){r.l(new C.c8w(r))
r.auY(r.x)}t=7
w=!r.w?10:11
break
case 10:m=J.zG(q,"assets/")
w=m?12:14
break
case 12:w=15
return A.b(r.f.abJ(A.BW().aj("assets/"+q).n(0),!1),$async$rG)
case 15:w=13
break
case 14:m=r.f
w=J.zG(q,"assets/")?16:18
break
case 16:w=19
return A.b(m.aZY(q,!1),$async$rG)
case 19:w=17
break
case 18:w=20
return A.b(m.abJ(q,!1),$async$rG)
case 20:A.a5n(q,!1)
case 17:case 13:r.w=!0
case 11:if(!J.A(p,r.dx)||r.c==null){w=1
break}m=r.f
w=21
return A.b(m.hi(1),$async$rG)
case 21:w=22
return A.b(m.hs(1),$async$rG)
case 22:l=m.k3
w=(l.e.b!==B.bi?l.gB(0):null).a.a===B.mv?23:24
break
case 23:w=25
return A.b(m.fV(0,B.a1),$async$rG)
case 25:case 24:if(!J.A(p,r.dx)||r.c==null){w=1
break}m.e5(0).bZ(new C.c8x(r,p))
t=2
w=9
break
case 7:t=6
j=s.pop()
o=A.a2(j)
n=A.am(j)
m=r.w=!1
if(r.c!=null?J.A(p,r.dx):m){r.l(new C.c8y(r))
r.c.a_(x.q).f.aJ(D.au1)}w=9
break
case 6:w=2
break
case 9:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$rG,v)},
bOQ(){var w,v,u=this,t=null,s=new C.c8K(u),r=x.V,q=A.lj(-0.035,A.t(t,D.ego,B.h,t,t,new A.u(B.cK,t,t,A.r(4),A.a([new A.bt(0,B.ar,B.B.j(0.5),B.nA,12)],r),t,B.k),t,t,t,t,B.uj,t,t,t)),p=u.c
p.toString
p=A.ac(p,B.Y,x.w).w
w=A.r(6)
r=A.a([new A.bt(0,B.ar,B.B.j(0.55),B.rw,24)],r)
v=x.p
return new A.fj(u.gad8(),new A.aN(B.V,t,B.c1,B.t,A.a([new A0.a5Z(D.b7b,new A.ps(y.h,B.b_,B.v,t,B.b1,t,t,t,t),t),D.b0w,A.dE(A.x(A.a([q,new A.ab(t,p.a.b*0.24,t,t),A.lj(-0.012,A.t(t,A.x(A.a([D.edN,B.y,s.$2(0,A.d(u.a.c.b,t,t,t,t,t,D.dWc,t,t,t)),B.aa,s.$2(1,A.d(u.a.c.c,t,t,t,t,t,D.dZz,t,t,t)),F.bQ,D.dIE,B.Z,D.em6],v),B.n,t,B.d,B.e,0,B.i),B.h,t,t,new A.u(t,t,t,w,r,D.a4I,B.k),t,t,t,t,D.b62,t,t,1/0))],v),B.n,t,B.d,B.e,0,B.i),t,B.D,t,D.b5T,B.kW,t,!1,B.A)],v),t),t,x.S)},
bOP(){var w,v,u,t,s,r,q,p=this,o=null
if(A.n(p.a.c.a)==="blog-casos-01-suzane-von-richthofen")w=p.bOQ()
else{w=x.p
v=A.a([],w)
u=p.a.c.d
if(u.length!==0)v.push(A.dL(B.jt,new I.jg(1.7777777777777777,C.dHk(u,1080),o),B.a3,o))
u=A.d(p.a.c.e.toUpperCase(),o,o,o,o,o,D.dWo,o,o,o)
t=p.x===0
s=t?p.Q:o
t=t?B.o.j(0.42):B.J
r=A.r(8)
s=A.a([u,B.N,A.t(o,A.d(p.a.c.b,o,o,o,o,o,D.dV1,o,o,o),B.h,o,o,new A.u(t,o,o,r,o,o,B.k),o,o,s,o,O.MB,o,o,o)],w)
u=p.a.c.f
if(u.length!==0)B.c.v(s,A.a([B.Z,A.d(u+" min de leitura",o,o,o,o,o,B.bA,o,o,o)],w))
u=p.a.c.c
if(u.length!==0)B.c.v(s,A.a([F.bQ,A.d(u,o,o,o,o,o,A.af(o,o,B.f.j(0.82),o,o,o,o,o,o,o,o,16,o,o,o,o,1.65,!0,o,o,o,o,o,o,o,o),o,o,o)],w))
s.push(Ar.iJ)
if(p.e)for(q=0;q<6;++q){w=new A.ap(8,8)
s.push(A.t(o,o,B.h,o,o,new A.u(B.f.j(0.07),o,o,new A.aC(w,w,w,w),o,o,B.k),o,16,o,V.bt,o,o,o,o))}else{u=C.b_b(p.d)
if(1+u.length>1)s.push(A.M(A.a([D.bqU,B.aS,A.a0(A.d("Des\xe7a para ler o artigo completo, tela por tela.",o,o,o,o,o,A.af(o,o,B.f.j(0.75),o,o,o,o,o,o,o,o,13.5,o,o,B.a_,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),1)],w),B.j,o,B.d,B.e,0,o,o))}v.push(new A.B(D.b6h,A.x(s,B.n,o,B.d,B.e,0,B.i),o))
w=new A.fj(p.gad8(),A.dE(A.x(v,B.n,o,B.d,B.e,0,B.i),o,B.D,o,B.X,B.kW,o,!1,B.A),o,x.S)}return w},
bP0(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="blog-casos-01-suzane-von-richthofen"
for(w=0,v=0;v<d;++v)w+=C.dLB(e[v]).length
u=C.dLB(e[d]).length
t=k.x
s=t-(A.n(k.a.c.a)===i?2:1)
r=s>=w&&s<w+u
t=A.n(k.a.c.a)===i?D.aKD:j
q=x.p
p=A.a([],q)
if(A.n(k.a.c.a)===i)p.push(A.cW(0,new C.a7t(d,j),j,0,0,0))
o=k.a.c
o=A.d(o.e.toUpperCase(),j,1,B.w,j,j,A.af(j,j,A.n(o.a)===i?B.eS:B.c6,j,j,j,j,j,j,j,j,10.5,j,j,B.K,j,j,!0,j,1.3,j,j,j,j,j,j),j,j,j)
n=e[d]
m=A.n(k.a.c.a)
l=r?k.Q:j
p.push(A.dE(A.x(A.a([o,B.ak,new C.a92(n,w,s,l,m===i,j)],q),B.n,j,B.d,B.e,0,B.i),j,B.D,j,D.b6n,B.kW,j,!1,B.A))
return new A.fj(k.gad8(),A.t(j,new A.aN(B.V,j,B.a0,B.t,p,j),B.h,j,j,t,j,j,j,j,j,j,j,j),j,x.S)},
A(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.e?B.r:C.b_b(i.d),f=1+g.length,e=A.ac(a3,B.Y,x.w).w,d=A.XK(!1,B.t,i.as,new C.c8M(i,g),f,D.f6S,i.gbcu(),!0,B.A),a0=B.B.j(0.55),a1=A.ah(B.o.j(0.55),1),a2=A.r(999)
a2=A.bh(h,A.t(h,A.d("Tela "+(i.ay+1)+" de "+f,h,h,h,h,h,D.e13,h,h,h),B.h,h,h,new A.u(a0,h,a1,a2,h,h,B.k),h,h,D.f7Q,h,B.f4,h,h,h),h,h,h,16,52,h)
a1=A.bh(118,i.beL(),h,h,h,16,h,h)
a0=B.B.j(0.45)
a0=A.bh(h,A.aS(A.o_(A.aY(!1,B.G,!0,A.r(999),A.aB(!1,A.r(999),!0,D.dOV,h,!0,h,h,h,h,D.faO,h,h,h,h,h,h,new C.c8N(a3),h,h,h,h,h,h,h),B.h,a0,0,h,h,h,h,h,B.T),"Abaixar artigo"),h,h,h),h,h,0,0,10,h)
w=B.x.j(0.97)
v=A.ah(B.o.j(0.45),1)
u=A.r(32)
t=x.V
s=A.a([new A.bt(0,B.ar,B.o.j(0.35),B.h_,34),B.WG],t)
r=i.cx
q=r?B.de:B.c8
r=A.a0(i.Zp(q,"Favoritar",i.gbes(),r),1)
q=i.cy>0
p=q?L.hA:R.ja
q=A.a0(i.Zp(p,"Avaliar",i.gb8y(),q),1)
p=i.r
o=p?"Pausar narra\xe7\xe3o":"Ouvir narra\xe7\xe3o"
n=A.r(999)
m=i.gbbO()
l=A.ah(B.x,4)
t=A.a([new A.bt(0,B.ar,B.o.j(0.55),B.hG,22)],t)
k=i.r
j=k?B.nl:B.dM
p=A.bh(h,new A.DN(A.t(h,new A.hD(A.ak(j,B.f,new A.z(k,x.l),h,h,34),A8.e4,h,B.aH,B.aH,A.zm(),A.jX(),h),B.h,h,h,new A.u(h,h,l,h,t,D.bYG,B.ag),h,72,h,h,h,h,h,72),p,B.o,72,h),h,h,h,h,-56,h)
t=A.bh(h,A.cN(B.bC,h,B.D,!1,D.ffR,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,m,h,h,h,h,h,h,h,h,h,h,!1,B.aL),116,h,0,0,-56,h)
l=x.p
return new A.ab(h,e.a.b,new A.aN(B.V,h,B.a0,B.t,A.a([d,a2,a1,a0,A.bh(0,new A.bZ(B.b7,h,h,new A.b7(B.Bi,A.t(h,A.cg(!0,A.M(A.a([r,q,A.a0(A.o_(A.aB(!1,n,!0,new A.ab(92,58,new A.aN(B.v,h,B.a0,B.h,A.a([p,t,A.bh(0,A.d(k?"Pausar":"Ouvir",h,h,h,h,h,D.e5Z,h,h,h),h,h,h,h,h,h)],l),h),h),h,!0,h,h,h,h,h,h,h,h,h,h,h,m,h,h,h,h,h,h,h),o),1),A.a0(i.beF(Aq.m8,"Compartilhar",i.gbeq()),1),A.a0(i.Zp(B.fE,"Comentar",i.gbeo(),i.db.length!==0),1)],l),B.d5,h,B.d,B.e,0,h,h),B.X,!1),B.h,h,h,new A.u(w,h,v,u,s,h,B.k),h,h,D.f7M,B.D_,B.dL,h,h,h),h),h),h,h,0,0,h,h)],l),h),h)}}
C.a7t.prototype={
K(){return new C.aKP(null,null)}}
C.aKP.prototype={
gP5(){var w,v=this,u=v.d
if(u===$){w=A.cs(null,B.a_m,null,1,null,v)
v.d!==$&&A.bb()
v.d=w
u=w}return u},
bb(){var w,v,u=this
u.bR()
w=u.c
w.toString
if(A.ac(w,B.aB,x.w).w.ax)u.gP5().b_(0)
else{w=u.gP5()
v=w.r
if(!(v!=null&&v.a!=null))w.wU(0,!0)}},
p(){this.gP5().p()
this.b5F()},
A(d){return new A.e6(!0,A.dn(this.gP5(),new C.c7l(this),null,null),null)}}
C.aKQ.prototype={
aK(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
$.aG()
w=A.b3()
w.r=B.f0.j(0.045).gB(0)
for(v=a3.a,u=a3.b,t=34;t<v;t+=34)a2.bL(new A.v(t,0),new A.v(t,u),w)
for(s=34;s<u;s+=34)a2.bL(new A.v(0,s),new A.v(v,s),w)
$.aG()
r=A.b3()
r.r=B.eS.j(0.1).gB(0)
r.b=B.bc
r.c=2
q=v-58
p=u-150
a2.b0(new A.v(q,p),42,r)
a2.b0(new A.v(q,p),31,r)
o=A.b3()
o.r=B.eS.j(0.05).gB(0)
a2.b0(new A.v(v-6,70),54,o)
a2.b0(new A.v(2,u-90),64,o)
n=A.b3()
n.r=B.eS.j(0.16).gB(0)
p=this.b
m=46+26*p
q=v-13
a2.b6(A.d5(new A.ae(q,0,q+3.5,0+m),B.jm),n)
a2.b0(new A.v(v-11.2,m+3),3.4,n)
q=1-p
l=28+18*q
a2.b6(A.d5(new A.ae(2,0,5,0+l),B.jm),n)
a2.b0(new A.v(3.5,l+3),2.8,n)
k=A.b3()
k.r=B.eS.j(0.22).gB(0)
k.c=1.2
k.b=B.bc
v-=12
a2.bL(new A.v(12,120),new A.v(v,210),k)
a2.bL(new A.v(v,u-260),new A.v(12,u-170),k)
j=A.b3()
j.r=B.eS.j(0.5).gB(0)
j.c=1.6
j.b=B.bc
v=A.a([],x.g)
for(i=u-220,h=this.c,g=0;g<5;++g)v.push(new A.v(11+(B.m.a4(g+h,2)===0?0:5),90+g*i/4))
i=$.aG()
h=A.a([],x.v)
f=new A.bW(i.r,B.aq,null,null,h)
f.L(new A.cR(B.c.gN(v).a,0))
for(i=v.length,e=0;e<v.length;v.length===i||(0,A.I)(v),++e){d=v[e]
a0=new A.bj(d.a,d.b)
h.push(a0)
a1=f.f
if(a1!=null)a0.cY(a1)
f.dn()}f.L(new A.bj(B.c.gal(v).a,u))
a2.bt(f,j)
for(g=0;g<v.length;++g){u=B.m.a4(g,2)===0?p:q
i=v[g]
$.aG()
h=new A.de(B.b6,B.b0,B.bd,B.be,B.ba)
h.r=B.eS.j(0.28).gB(0)
a2.b0(i,5*(0.75+0.25*u),h)
h=v[g]
u=new A.de(B.b6,B.b0,B.bd,B.be,B.ba)
u.r=B.eS.gB(0)
a2.b0(h,2.6,u)}},
cK(d){return d.b!==this.b||d.c!==this.c}}
C.a7Z.prototype={
A(d){var w=null
return new A.e6(!0,A.lj(this.c,A.t(w,w,B.h,w,w,new A.u(w,w,w,A.r(4),A.a([new A.bt(0,B.ar,B.B.j(0.25),B.eE,3)],x.V),D.bYP,B.k),w,9,D.f9U,w,w,w,w,34)),w)}}
C.aE3.prototype={
A(d){var w,v
if(A.ac(d,B.aB,x.w).w.ax)return this.d
w=this.c
v=B.m.U(w,0,8)*90
return A.kB(new C.bJK(v),this.d,B.aE,A.cA(0,0,620+v,0,0),new A.z("surgimento-caso-blog-"+w,x.O),new A.b_(0,1,x.t),x.Y)},
gm0(){return this.c}}
C.a92.prototype={
K(){return new C.aNa()}}
C.aNa.prototype={
O2(d){return this.b8b(d)},
b8b(d){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n
var $async$O2=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=A.jQ(d)
if(o==null){w=1
break}t=4
w=7
return A.b(A.iD(o,B.dZ,null),$async$O2)
case 7:t=2
w=6
break
case 4:t=3
n=s.pop()
r=A.a2(n)
q=A.am(n)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$O2,v)},
xL(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.R)
for(w=d;w.length!==0;){v=$.egg().bp(w)
if(v==null){m.push(new A.bq(w,n,n,B.a7,n,n,n,n,n,n,e))
break}u=v.b
t=u.index
if(t>0){s=B.b.Z(w,0,t)
m.push(new A.bq(s,n,n,B.a7,n,n,n,n,n,n,e))}s=u[1]
if(s!=null){r=u[2]
r.toString
q=s
q.toString
if(B.b.q(q).length===0)s="Abrir link"
else{s=s
s.toString}m.push(new A.uW(A.cN(n,A.d(s,n,n,n,n,n,e.Tw(B.c6,B.ae),n,n,n),B.D,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.ciM(this,r),n,n,n,n,n,n,n,n,n,n,!1,B.aL),B.vM,B.bo,n))}else{s=u[3]
if(s!=null||u[4]!=null){p=s
if(p==null){s=u[4]
s.toString
p=s}s=A.V("[^a-zA-Z\xc0-\xff]",!0,!1,!1,!1)
o=A.a7(p,s,"")
s=e.tM(o.length>=3&&o===o.toUpperCase()?D.Cb:B.c6,B.E)
m.push(new A.bq(p,n,n,B.a7,n,n,n,n,n,n,s))}else{s=u[5]
if(s!=null){r=e.aPs(B.rV)
m.push(new A.bq(s,n,n,B.a7,n,n,n,n,n,n,r))}else{s=u[6]
if(s!=null){r=e.K7(B.bw)
m.push(new A.bq(s,n,n,B.a7,n,n,n,n,n,n,r))}else{s=u[7]
if(s!=null){r=e.bYB(Ag.et,"monospace",14)
m.push(new A.bq(s,n,n,B.a7,n,n,n,n,n,n,r))}else{s=u[8]
if(s!=null){s=s
s.toString
m.push(new A.uW(A.cN(n,A.d(s,n,n,n,n,n,e.Tw(B.c6,B.ae),n,n,n),B.D,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.ciN(this,s),n,n,n,n,n,n,n,n,n,n,!1,B.aL),B.vM,B.bo,n))}}}}}}w=B.b.aC(w,t+u[0].length)}return m},
a3d(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=C.edk(d),k=l.length
if(k===0)return new A.ajK(!1,A.eQ(A.bA(n.xL(d,e),m,m,m,m,m,m,m,m,m,m),m,m,m,e,m))
w=n.d
k=w+k
n.d=k
v=n.a.e
u=v>=w&&v<k
t=A.a([],x.R)
for(k=e.b,v=x.r,s=0;s<l.length;++s){r=n.a
q=w+s===r.e
if(q)r=r.r?B.al.j(0.45):B.o.j(0.48)
else r=m
if(q)p=A.a([new A.eI((n.a.r?B.al:B.c6).j(0.85),B.O,12)],v)
else p=m
o=e.bYA(r,k,p)
B.c.v(t,n.xL(l[s],o))
if(s<l.length-1)t.push(new A.bq(" ",m,m,B.a7,m,m,m,m,m,m,o))}return new A.ajK(u,A.eQ(A.bA(t,m,m,m,m,m,m,m,m,m,m),m,m,m,e,m))},
a_5(d){var w=d.a&&this.a.f!=null,v=d.b
return w?new A.hl(v,this.a.f):v},
awJ(d){var w=B.b.q(d),v=x.e
w=A.G(new A.aa(A.a(B.b.Z(w,1,w.length-1).split("|"),x.s),new C.ciL(),v),v.i("at.E"))
return w},
ben(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=new C.ciE(e),h=new C.ciK(k,d,g)
if(d==="personagens"){w=A.a([i.$1(U.qS),B.aa],x.p)
for(v=x.t,u=x.i,t=0;t<f.length;++t)w.push(new A.BS(new A.b_(0,1,v),new C.ciF(),new A.e5(new C.ciG(k,f,t),j),B.aE,new A.b4(1000*(450+t*140)),j,j,u))
return h.$1(A.x(w,B.n,j,B.d,B.e,0,B.i))}if(d==="cenas"){w=i.$1(D.bp0)
return h.$1(A.x(A.a([w,B.ak,A.d("Arraste para o lado e veja as cenas reais",j,j,j,j,j,(k.a.r?D.hK:D.hL).zm(12.5,1.4),j,j,j),B.y,new A.ab(j,292,K.fV(!0,j,j,new C.ciH(k,f),f.length,new A.z("carrossel-cenas-blog-"+g,x.O),j,j,j,B.F,new C.ciI(),!1),j)],x.p),B.n,j,B.d,B.e,0,B.i))}if(d==="destaque"){w=A.a([i.$1(Ai.l8),B.y],x.p)
for(v=f.length,s=0;s<f.length;f.length===v||(0,A.I)(f),++s){r=f[s]
u=(k.a.r?D.hK:D.hL).zm(16,1.55)
q=k.xL(r,u)
w.push(new A.B(Ak.kd,A.eQ(new A.bq(j,q,j,B.a7,j,j,j,j,j,j,j),j,j,j,u,j),j))}return h.$1(A.x(w,B.n,j,B.d,B.e,0,B.i))}if(d==="quadros")return h.$1(A.x(A.a([i.$1(A4.yw),B.aa,A.dq(new C.ciJ(k,f))],x.p),B.n,j,B.d,B.e,0,B.i))
w=x.p
v=A.a([i.$1(B.i1),B.aa],w)
for(t=0;u=f.length,t<u;t=o){u=t===u-1?B.o.j(0.38):B.f.j(0.06)
p=new A.as(t===f.length-1?B.c6:B.o.j(0.45),1,B.C,-1)
q=new A.ap(16,16)
o=t+1
n=A.t(B.v,A.d(""+o,j,j,j,j,j,M.t1,j,j,j),B.h,j,j,D.aJ0,j,28,j,j,j,j,j,28)
m=f[t]
l=(k.a.r?D.hK:D.hL).zm(15,1.5)
m=k.xL(m,l)
u=A.a([A.t(j,new A.aV(B.F,B.d,B.e,B.n,j,B.i,j,0,A.a([n,B.ah,new A.aO(1,B.Q,A.eQ(new A.bq(j,m,j,B.a7,j,j,j,j,j,j,j),j,j,j,l,j),j)],w),j),B.h,j,j,new A.u(u,j,new A.br(p,p,p,p),new A.aC(q,q,q,q),j,j,B.k),j,j,j,j,B.hz,j,j,1/0)],w)
if(t<f.length-1)u.push(D.aQv)
B.c.v(v,u)}return h.$1(A.x(v,B.n,j,B.d,B.e,0,B.i))},
A(c7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=this,c4=null,c5="|",c6=c3.a
c3.d=c6.d
c6=c6.c
w=C.eyi(A.a7(c6,"\r\n","\n")).split("\n")
c6=x.p
v=A.a([],c6)
for(u=x.T,t=x.V,s=x.O,r=x.E,q=x.s,p=0,o=0,n=0;m=w.length,n<m;){l=w[n]
k=B.b.q(l)
if(k.length===0){++n
continue}j=$.egK().bp(k)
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
v.push(c3.ben(i,h,g,p))
p=e
continue}d=$.ehb().bp(k)
if(d!=null){m=d.b
l=m[1]
l.toString
a0=B.b.q(l)
l=c3.a.r
i=l?6:0
if(l){l=B.f.j(0.72)
a1=new A.as(B.eS.j(0.55),1,B.C,-1)
a2=new A.ap(20,20)
a2=new A.u(l,c4,new A.br(a1,a1,a1,a1),new A.aC(a2,a2,a2,a2),A.a([new A.bt(0,B.ar,B.f0.j(0.18),B.h0,18)],t),c4,B.k)
l=a2}else l=c4
a2=new A.ap(16,16)
a3=a0.length===0
a4=a3?"Imagem do artigo":a0
m=m[2]
m.toString
m=A.rm(m)
a5=A.t(B.v,D.a49,B.h,B.f0,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4)
m=A.a([A.t(c4,new A.tW(new A.aC(a2,a2,a2,a2),B.a3,new A.le(new A.t9(c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,!0,c4,c4,c4,c4,c4,c4,c4,a4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,B.a8,c4,c4,c4,c4),!1,!1,c4,!1,!1,new I.jg(1.6,new A.ps(m,B.b_,B.v,1080,B.b1,c4,c4,a5,c4),c4),c4),c4),B.h,c4,c4,l,c4,c4,c4,c4,new A.O(i,i,i,i),c4,c4,c4)],c6)
if(!a3&&a0!=="imagem"&&a0!=="ilustracao")m.push(new A.B(A1.M5,A.d(a0,c4,c4,c4,c4,c4,D.e4L,B.I,c4,c4),c4))
v.push(new A.B(P.l6,A.x(m,B.j,c4,B.d,B.e,0,B.i),c4));++n
continue}i=!1
if(B.b.O(k,c5))if(B.b.cL(k,c5)){i=l.length
if(1>i)A.aF(A.fz(1,0,i,c4,c4))
i=A.dp(l,c5,1)}a2=!1
if(i){i=n+1
if(i<m){i=w[i]
a2=A.V("^\\|[\\s:\\-|]+\\|$",!0,!1,!1,!1)
i=B.b.q(i)
i=a2.b.test(i)}else i=a2}else i=a2
if(i){a6=c3.awJ(l)
n+=2
a7=A.a([],r)
for(;;){l=!1
if(n<m){i=w[n]
a2=B.b.q(i)
if(B.b.O(a2,c5))if(B.b.cL(a2,c5)){l=i.length
if(1>l)A.aF(A.fz(1,0,l,c4,c4))
l=A.dp(i,c5,1)}}if(!l)break
a7.push(c3.awJ(w[n]));++n}a8=o+1
m=c3.a.r?B.lU:D.aXy
a1=new A.as(B.o.j(0.55),1,B.C,-1)
l=new A.ap(18,18)
i=A.a([new A.bt(0,B.ar,B.o.j(0.22),B.hG,18)],t)
a2=Ac.bK3(B.o.j(0.35))
a3=c3.a.r?B.f0:D.aXk
a4=A.a([],c6)
for(a5=a6.length,a9=0;a9<a6.length;a6.length===a5||(0,A.I)(a6),++a9){b0=a6[a9]
b1=(c3.a.r?D.hK:D.hL).aPM(B.c6,13,B.K)
b2=c3.xL(b0,b1)
a4.push(new A.B(B.hc,A.eQ(new A.bq(c4,b2,c4,B.a7,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,b1,c4),c4))}a3=A.a([new H.k3(new A.u(a3,c4,c4,c4,c4,c4,B.k),a4)],u)
for(a4=a7.length,a9=0;a9<a7.length;a7.length===a4||(0,A.I)(a7),++a9){b3=a7[a9]
a5=A.a([],c6)
for(b0=0;b0<a6.length;++b0){b1=b0<b3.length?b3[b0]:""
b2=(c3.a.r?D.hK:D.hL).zm(13,1.45)
b1=c3.xL(b1,b2)
a5.push(new A.B(B.hc,A.eQ(new A.bq(c4,b1,c4,B.a7,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,b2,c4),c4))}a3.push(new H.k3(c4,a5))}v.push(A.t(c4,new A.JD(B.F,!1,c4,c4,c4,H.ZE(a2,a3,c4,At.WS,Ab.rR),B.D,c4,c4),B.a3,c4,c4,new A.u(m,c4,new A.br(a1,a1,a1,a1),new A.aC(l,l,l,l),i,c4,B.k),c4,c4,new A.z("tabela-blog-"+o,s),P.l6,c4,c4,c4,c4))
o=a8
continue}b4=$.eiw().bp(k)
if(b4!=null){m=b4.b
b5=m[1].length
m=m[2]
m.toString
l=A.V("[^a-zA-Z\xc0-\xff]",!0,!1,!1,!1)
b6=A.a7(m,l,"")
b7=b6.length>=3&&b6===b6.toUpperCase()
l=b5===1
if(l)i=24
else i=b5===2?20:16
a2=c3.a.r
a3=a2?D.hK:D.hL
if(l)a4=24
else a4=b5===2?20:18
a5=b7?0.4:0
if(a2)l=D.aXM
else if(l)l=B.c6
else l=b5===2?D.Cb:B.c6
v.push(new A.B(new A.O(0,i,0,10),c3.a_5(c3.a3d(m,a3.bZ3(l,B.ae,"PlusJakartaSans",a4,B.K,1.25,a5))),c4));++n
continue}f=$.ehi().bp(k)
b8=$.ehY().bp(k)
m=f==null
if(!m||b8!=null){b9=!m?"\u2022":A.n(b8.b[1])+"."
c0=m?c4:f.b[1]
if(c0==null){m=b8.b[2]
m.toString
c0=m}m=A.d(b9,c4,c4,c4,c4,c4,(c3.a.r?D.hK:D.hL).tM(B.c6,B.K),c4,c4,c4)
v.push(new A.B(D.b7_,new A.aV(B.F,B.d,B.e,B.n,c4,B.i,c4,0,A.a([new A.ab(24,c4,m,c4),new A.aO(1,B.Q,c3.a_5(c3.a3d(c0,c3.a.r?D.hK:D.hL)),c4)],c6),c4),c4));++n
continue}if(B.b.O(k,"> ")){m=B.o.j(0.1)
l=B.b.aC(k,2)
v.push(A.t(c4,c3.a_5(c3.a3d(l,c3.a.r?D.hK:D.hL)),B.h,c4,c4,new A.u(m,c4,D.aHQ,D.aH7,c4,c4,B.k),c4,c4,c4,B.hZ,B.xX,c4,c4,c4));++n
continue}if(k==="---"||k==="***"){v.push(D.b1z);++n
continue}c1=B.b.O(k,"Foto:")||B.b.O(k,"Fonte:")||B.b.O(k,"Legenda:")||B.b.O(k,"Figura")
m=c1?0:16
if(c1){l=(c3.a.r?D.hK:D.hL).bYF(B.a2,12,B.bw)
i=c3.xL(k,l)
l=new A.cU(B.v,c4,c4,A.eQ(new A.bq(c4,i,c4,B.a7,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,l,c4),c4)}else l=c3.a_5(c3.a3d(k,c3.a.r?D.hK:D.hL))
v.push(new A.B(new A.O(0,m,0,16),l,c4));++n}if(c3.a.r){c6=A.a([],c6)
for(c2=0;c2<v.length;++c2)c6.push(new C.aE3(c2,v[c2],c4))}else c6=v
return A.x(c6,B.n,c4,B.d,B.e,0,B.i)}}
C.aoJ.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcW())
w.au$=null
w.a5()},
bf(){this.bU()
this.bT()
this.cX()}}
C.L4.prototype={
aml(d){return B.c.aP(this.r,new C.bRX(B.b.q(d).toLowerCase()))},
gaq(){return this.b}}
C.H9.prototype={
gaq(){return this.b}}
var z=a.updateTypes(["C(tr)","a9<~>()","~()","U<c,@>(tr)","Sd(D)","~(p)","C(jo)","tr(U<c,@>)"])
C.dMi.prototype={
$1(d){return d.dA(0).toUpperCase()},
$S:15}
C.dMe.prototype={
$1(d){var w=d.dA(1)
w.toString
if(B.b.q(w).length===0)w="Abrir link"
else{w=d.dA(1)
w.toString}return w},
$S:15}
C.dHl.prototype={
$2(d,e){return d+e},
$S:58}
C.dK1.prototype={
$1(d){var w=B.b.q(d),v=A.V("^!\\[[^\\]]*\\]\\([^)\\s]+\\)$",!0,!1,!1,!1)
if(v.b.test(w))return 300
if(B.b.O(w,"Foto:"))return 90
if(B.b.O(w,":::cenas"))return 700
if(B.b.O(w,":::personagens"))return 900
if(B.b.O(w,":::"))return 300+B.l.ac(w.length*0.4)
if(B.b.O(w,"|"))return 380+B.l.ac(w.length*0.5)
v=A.V("^#{1,6}\\s",!0,!1,!1,!1)
if(v.b.test(w))return 150+w.length
return w.length+70},
$S:89}
C.dK0.prototype={
$0(){var w=this.a,v=w.a
if(v.length===0)return
this.b.push(B.c.a3(v,"\n\n"))
w.a=A.a([],x.s)
w.b=0},
$S:0}
C.dx7.prototype={
$1(d){var w=d.a
return A.n(w)!=="blog-casos-01-suzane-von-richthofen"&&C.a3f(w)==null&&!D.dL2.k(0,B.b.q(d.e))},
$S:z+0}
C.cOJ.prototype={
$0(){var w=this.a,v=J.dt(x.j.a(B.U.bA(0,this.b,null)),x.P),u=A.N(v).i("aa<aU.E,tr>")
v=A.G(new A.aa(v,C.e9P(),u),u.i("at.E"))
w.d=C.dSi(v)
w.f=!1},
$S:0}
C.cOK.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.cOL.prototype={
$1(d){return d.aE()},
$S:z+3}
C.cOM.prototype={
$0(){var w=this.a
w.d=C.dSi(this.b)
w.f=!1},
$S:0}
C.cON.prototype={
$0(){var w=this.a
w.d=C.dSi(w.d)
w.r=w.f=!1},
$S:0}
C.cOU.prototype={
$1(d){var w=this.a
if(w.z==="nao-lidos"&&w.e.k(0,A.n(d.a)))return!1
w=w.z
if(w!=="todas"&&w!=="nao-lidos"&&w!=="em-alta")if(d.e!==w)return!1
w=this.b
if(w.length===0)return!0
return B.b.k(d.b.toLowerCase(),w)||B.b.k(d.c.toLowerCase(),w)||B.b.k(d.e.toLowerCase(),w)},
$S:z+0}
C.cOH.prototype={
$0(){},
$S:0}
C.cOI.prototype={
$1(d){return new C.Sd(this.a,null)},
$S:z+4}
C.cOY.prototype={
$1(d){var w=this.a
return w.l(new C.cOX(w,d))},
$S:2}
C.cOX.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cOZ.prototype={
$0(){return A.dv(this.a)},
$S:0}
C.cP_.prototype={
$0(){var w=this.a
return w.l(new C.cOW(w))},
$S:0}
C.cOW.prototype={
$0(){var w=this.a
return w.w=!w.w},
$S:0}
C.cP0.prototype={
$1(d){return this.a.aml(d.e)},
$S:z+0}
C.cP1.prototype={
$0(){var w=this.a
return w.l(new C.cOV(w,this.b))},
$S:0}
C.cOV.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
C.cP2.prototype={
$2(d,e){var w=null
return A.t(w,w,B.h,w,w,new A.u(B.f.j(0.06),w,w,A.r(20),w,w,B.k),w,220,w,B.fC,w,w,w,w)},
$S:135}
C.cP3.prototype={
$2(d,e){return this.a.awG(this.b[e])},
$S:23}
C.cP5.prototype={
$2(d,e){return B.aa},
$S:11}
C.cP4.prototype={
$2(d,e){return this.a.awG(this.b[e])},
$S:23}
C.cOP.prototype={
$1(d){return this.a.aml(d.e)},
$S:z+0}
C.cOQ.prototype={
$0(){var w=this.a
return w.l(new C.cOO(w,this.b))},
$S:0}
C.cOO.prototype={
$0(){return this.a.z=B.c.gN(this.b).e},
$S:0}
C.cOS.prototype={
$2(d,e){return B.ci},
$S:11}
C.cOR.prototype={
$2(d,e){return this.a.awH(this.b[e],this.c,e+1)},
$S:23}
C.cOT.prototype={
$0(){return this.a.Nl(this.b)},
$S:0}
C.c8Q.prototype={
$1(d){var w,v,u,t=this.a
if(!t.w||!t.r||t.c==null)return
w=A.a([t.a.c.b],x.s)
if(A.n(t.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a3f(t.a.c.a)!=null)w.push(t.a.c.c)
v=t.d
B.c.v(w,C.dLB(v.length===0?t.a.c.c:v))
v=t.f.k3
u=C.eMb(w,(v.e.b!==B.bi?v.gB(0):null).a.e,d)
if(u>=0&&u!==t.x){t.l(new C.c8P(t,u))
t.auY(u)}},
$S:5}
C.c8P.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.c8R.prototype={
$1(d){var w=this.a
if(w.c==null||!w.w)return
if(d.b===B.mv)w.l(new C.c8O(w))},
$S:168}
C.c8O.prototype={
$0(){var w=this.a
w.r=!1
w.x=-1},
$S:0}
C.c8J.prototype={
$1(d){var w=this.a,v=$.aJ.aR$.x.h(0,w.Q)
if(v==null||w.c==null)return
w=w.c.q1(x.w)
w=w==null?null:w.w.ax
A.t5(v,0.32,B.jo,B.aE,w===!0?B.a1:B.dt)},
$S:5}
C.c8L.prototype={
$2(d,e){},
$S:21}
C.c8z.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.c8F.prototype={
$0(){return this.a.e=!1},
$S:0}
C.c8G.prototype={
$0(){var w=this.a
if(w.d.length===0)w.d=w.a.c.c
w.e=!1},
$S:0}
C.c8E.prototype={
$0(){var w,v,u=this,t=u.a
t.cx=J.mk(u.b,A.n(t.a.c.a))
w=A.c8(J.w(u.c,A.n(t.a.c.a)))
w=w==null?null:B.l.a8(w)
t.cy=w==null?0:w
v=J.w(u.d,A.n(t.a.c.a))
if(x.j.b(v)){w=J.bC(v,new C.c8D(),x.N)
w=A.G(w,w.$ti.i("at.E"))}else w=B.r
t.db=w},
$S:0}
C.c8D.prototype={
$1(d){return A.n(d)},
$S:24}
C.c8A.prototype={
$0(){return this.a.cy=B.m.U(this.b,1,5)},
$S:0}
C.c8H.prototype={
$0(){return this.a.db=this.b},
$S:0}
C.c8l.prototype={
$1(d){return new A.jP(new C.c8k(this.a),null)},
$S:69}
C.c8k.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.t(p,p,B.h,p,p,new A.u(B.c6.j(0.55),p,p,A.r(999),p,p,B.k),p,5,p,p,p,p,p,44),n=this.a,m=n.cy
m=A.d(m===0?"Toque nas estrelas, de 1 a 5.":"Sua nota: "+m+" de 5.",p,p,p,p,p,B.iN,p,p,p)
w=x.p
v=A.a([],w)
for(u=x.O,t=1;t<=5;++t){s=""+t
r=t<=n.cy
q=r?L.hA:R.ja
v.push(A.b6(p,p,p,p,A.ak(q,r?B.c6:B.l_,p,p,p,p),38,new A.z("avaliar-blog-"+s,u),new C.c8j(n,t,e),p,p,p,s+" de 5",p))}return A.cg(!0,new A.B(D.b6c,A.x(A.a([o,F.bQ,D.emB,B.ak,m,B.aa,A.M(v,B.j,p,B.ap,B.e,0,p,p)],w),B.j,p,B.d,B.H,0,B.i),p),B.X,!0)},
$S:166}
C.c8j.prototype={
$0(){var w=0,v=A.l(x.H),u=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a.O3(u.b),$async$$0)
case 2:u.c.$1(new C.c8i())
return A.j(null,v)}})
return A.k($async$$0,v)},
$S:3}
C.c8i.prototype={
$0(){},
$S:0}
C.c8t.prototype={
$1(d){return new A.jP(new C.c8s(this.a,this.b),null)},
$S:69}
C.c8s.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=x.w,p=A.ac(d,B.ft,q).w
q=A.ac(d,B.Y,q).w
w=A.aS(A.t(r,r,B.h,r,r,new A.u(B.c6.j(0.55),r,r,A.r(999),r,r,B.k),r,5,r,r,r,r,r,44),r,r,r)
v=this.a
u=v.db.length
u=u===0?D.dg1:K.fV(!0,r,r,new C.c8o(v),u,r,r,r,r,B.A,new C.c8p(),!0)
t=this.b
s=x.p
return A.cg(!0,new A.B(new A.O(24,14,24,24+p.f.d),new A.b7(new A.aD(0,1/0,0,q.a.b*0.72),A.x(A.a([w,F.bQ,D.eir,B.y,new A.bP(1,B.ao,u,r),B.aa,A.M(A.a([A.a0(A.cT(r,B.r,!1,r,!0,B.t,r,A.cV(),t,r,r,r,r,r,2,A.ed(r,new A.cb(4,A.r(18),new A.as(B.o.j(0.45),1,B.C,-1)),r,r,r,r,r,r,!0,new A.cb(4,A.r(18),new A.as(B.o.j(0.45),1,B.C,-1)),r,r,r,r,r,B.x,!0,r,r,r,r,new A.cb(4,A.r(18),D.aHM),r,r,r,r,r,r,r,r,r,"Escreva seu coment\xe1rio...",r,r,r,r,r,r,r,r,r,r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),B.D,!0,r,r,!0,r,!1,r,B.aJ,r,r,r,D.f7w,r,r,r,r,r,4,1,r,!1,"\u2022",r,r,r,new C.c8q(v,t,e),r,!1,r,r,!1,r,!0,r,B.an,r,r,r,r,r,r,r,r,r,r,r,r,!0,B.ai,r,B.aR,r,B.HQ,r,r),1),B.ah,Am.vQ(r,D.btw,D.f5T,new C.c8r(v,t,e),A.hO(r,B.o,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),"Enviar coment\xe1rio")],s),B.d5,r,B.d,B.e,0,r,r)],s),B.n,r,B.d,B.H,0,B.i),r),r),B.X,!0)},
$S:166}
C.c8p.prototype={
$2(d,e){return B.N},
$S:11}
C.c8o.prototype={
$2(d,e){var w=null,v=B.o.j(0.16),u=A.ah(B.o.j(0.35),1),t=A.r(16)
return A.t(w,A.d(this.a.db[e],w,w,w,w,w,B.bB,w,w,w),B.h,w,w,new A.u(v,w,u,t,w,w,B.k),w,w,w,w,B.bg,w,w,w)},
$S:135}
C.c8q.prototype={
$1(d){return this.aXo(d)},
aXo(d){var w=0,v=A.l(x.H),u=this
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a.H2(d),$async$$1)
case 2:u.b.co(0,B.c3)
u.c.$1(new C.c8n())
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:1337}
C.c8n.prototype={
$0(){},
$S:0}
C.c8r.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.b
w=2
return A.b(u.a.H2(t.a.a),$async$$0)
case 2:t.co(0,B.c3)
u.c.$1(new C.c8m())
return A.j(null,v)}})
return A.k($async$$0,v)},
$S:3}
C.c8m.prototype={
$0(){},
$S:0}
C.c8I.prototype={
$0(){var w=this.a
return w.cx=!w.cx},
$S:0}
C.c8B.prototype={
$0(){var w=this.a
return w.Qi(w.ay-1)},
$S:0}
C.c8C.prototype={
$0(){var w=this.a
return w.Qi(w.ay+1)},
$S:0}
C.c8v.prototype={
$0(){this.a.r=!1},
$S:0}
C.c8w.prototype={
$0(){var w=this.a
w.r=!0
if(w.x<0)w.x=0},
$S:0}
C.c8x.prototype={
$2(d,e){var w=this.a,v=w.w=!1
if(w.c!=null?this.b===w.dx:v){w.l(new C.c8u(w))
w.c.a_(x.q).f.aJ(D.au1)}},
$S:21}
C.c8u.prototype={
$0(){return this.a.r=!1},
$S:0}
C.c8y.prototype={
$0(){return this.a.r=!1},
$S:0}
C.c8K.prototype={
$2(d,e){var w,v=null,u=this.a,t=u.x===d,s=t?u.Q:v
t=t?B.al.j(0.42):B.J
w=A.r(8)
return A.t(v,e,B.h,v,v,new A.u(t,v,v,w,u.x===d?A.a([new A.bt(1,B.ar,B.al.j(0.55),B.O,18)],x.V):v,v,B.k),v,v,s,v,O.MB,v,v,v)},
$S:1338}
C.c8M.prototype={
$2(d,e){var w=this.a
return e===0?w.bOP():w.bP0(e-1,this.b)},
$S:23}
C.c8N.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
C.c7l.prototype={
$2(d,e){var w=this.a,v=w.gP5().x
v===$&&A.f()
return A.eO(null,null,D.fcE,new C.aKQ(v,w.a.c,null),B.Sv)},
$S:122}
C.bJK.prototype={
$3(d,e,f){var w=null,v=this.a,u=B.l.U((e*(620+v)-v)/620,0,1)
return A.h1(A.hn(A.hR(B.v,f,w,0.985+0.015*u,w,w),new A.v(0,26*(1-u))),w,u)},
$S:68}
C.ciO.prototype={
$1(d){return"**"+A.n(d.dA(1))+"** "},
$S:15}
C.ciP.prototype={
$1(d){return"**"+A.n(d.dA(1))+"** "},
$S:15}
C.ciQ.prototype={
$1(d){return A.n(d.dA(1))+"*"+A.n(d.dA(2))+"* "},
$S:15}
C.ciR.prototype={
$1(d){var w=d.dA(1)
w.toString
return w},
$S:15}
C.ciM.prototype={
$0(){return this.a.O2(this.b)},
$S:0}
C.ciN.prototype={
$0(){return this.a.O2(this.b)},
$S:0}
C.ciL.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.ciE.prototype={
$1(d){var w=null,v=A.r(10)
return A.M(A.a([A.t(w,A.ak(d,B.f,w,w,w,19),B.h,w,w,new A.u(w,w,w,v,w,D.a4J,B.k),w,34,w,w,w,w,w,34),B.ah,A.a0(A.d(this.a,w,w,w,w,w,D.dYp,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w)},
$S:1339}
C.ciK.prototype={
$1(d){var w=null,v=this.a,u=v.a.r,t=u?D.coa:D.cCu,s=A.ah((u?B.eS:B.o).j(0.55),1),r=A.r(20),q=A.a([new A.bt(0,B.ar,B.o.j(0.25),B.h0,20)],x.V)
v=v.a.r?new A.aN(B.V,w,B.a0,B.h,A.a([d,D.dsS,D.dsO],x.p),w):d
return A.t(w,v,B.h,w,w,new A.u(w,w,s,r,q,new A.aZ(B.aP,B.b5,B.R,t,w,w),B.k),w,w,new A.z("bloco-visual-blog-"+this.b+"-"+this.c,x.O),Ad.a_C,B.af,w,w,w)},
$S:338}
C.ciF.prototype={
$3(d,e,f){return A.h1(A.hn(f,new A.v(0,18*(1-e))),null,e)},
$S:68}
C.ciG.prototype={
$1(d){var w,v,u=null,t=this.b[this.c].split("|"),s=B.f.j(0.55),r=A.r(16),q=A.ah(B.o.j(0.35),1),p=A.dL(A7.tp,new A.ab(104,124,C.dHk(B.b.q(t[0]),u),u),B.a3,u),o=t.length,n=o>1?B.b.q(t[1]):"",m=this.a
n=A.d(n,u,u,u,u,u,(m.a.r?D.hK:D.hL).aPN(17,B.K,1.3),u,u,u)
w=o>2?B.b.q(t[2]):""
v=x.p
w=A.a([n,B.ad,A.d(w,u,u,u,u,u,(m.a.r?D.hK:D.hL).zm(14,1.45),u,u,u)],v)
if(o>3){o=B.b.q(t[3])
w.push(A.d(o,u,u,u,u,u,(m.a.r?D.hK:D.hL).zm(11,1.35),u,u,u))}return A.t(u,A.M(A.a([p,B.ci,A.a0(new A.B(D.b6v,A.x(w,B.n,u,B.d,B.e,0,B.i),u),1),B.ah],v),B.j,u,B.d,B.e,0,u,u),B.h,u,u,new A.u(s,u,q,r,u,u,B.k),u,u,u,B.cf,u,u,u,u)},
$S:457}
C.ciI.prototype={
$2(d,e){return B.W},
$S:11}
C.ciH.prototype={
$2(d,e){var w,v=null,u=this.b[e].split("|"),t=u.length,s=t!==0?B.b.q(u[0]):"",r=t>1?B.b.q(u[1]):"",q=t>2?B.b.q(u[2]):""
t=A.dL(A.r(14),new A.ab(248,176,C.dHk(s,720),v),B.a3,v)
w=this.a
t=A.a([t,B.N,A.d(r,v,3,B.w,v,v,(w.a.r?D.hK:D.hL).aPN(13.5,B.E,1.4),v,v,v)],x.p)
if(q.length!==0)t.push(A.d(q,v,2,B.w,v,v,(w.a.r?D.hK:D.hL).zm(11,1.35),v,v,v))
return new A.ab(248,v,A.x(t,B.n,v,B.d,B.e,0,B.i),v)},
$S:11}
C.ciJ.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.b,j=k>=520?3:2,i=(k-(j-1)*10)/j
k=x.p
w=A.a([],k)
for(v=this.b,u=this.a,t=0;t<v.length;t=p){s=B.f.j(0.06)
r=new A.as(B.o.j(0.45),1,B.C,-1)
q=new A.ap(16,16)
p=t+1
o=A.t(B.v,A.d(""+p,l,l,l,l,l,M.t1,l,l,l),B.h,l,l,B.hu,l,26,l,l,l,l,l,26)
n=v[t]
m=(u.a.r?D.hK:D.hL).zm(14,1.45)
n=u.xL(n,m)
w.push(new A.ab(i,l,A.t(l,A.x(A.a([o,B.N,A.eQ(new A.bq(l,n,l,B.a7,l,l,l,l,l,l,l),l,l,l,m,l)],k),B.n,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(s,l,new A.br(r,r,r,r),new A.aC(q,q,q,q),l,l,B.k),l,l,l,l,B.bg,l,l,l),l))}return A.cv(B.aA,w,B.aM,l,10,10)},
$S:99}
C.bRX.prototype={
$1(d){return B.b.k(this.a,d.toLowerCase())},
$S:1};(function aliases(){var w=C.aoJ.prototype
w.b5F=w.p})();(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_0u
w(C,"e9P","ezr",7)
var t
v(t=C.aha.prototype,"gbcu","bcv",5)
v(t,"gad8","bcp",6)
u(t,"gb8y","b8z",2)
u(t,"gbeo","bep",2)
u(t,"gbes","O4",1)
u(t,"gbeq","ber",1)
u(t,"gbbO","rG",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bV,[C.dMi,C.dMe,C.dK1,C.dx7,C.cOK,C.cOL,C.cOU,C.cOI,C.cOY,C.cP0,C.cOP,C.c8Q,C.c8R,C.c8J,C.c8D,C.c8l,C.c8t,C.c8q,C.bJK,C.ciO,C.ciP,C.ciQ,C.ciR,C.ciL,C.ciE,C.ciK,C.ciF,C.ciG,C.bRX])
v(A.cI,[C.dHl,C.cP2,C.cP3,C.cP5,C.cP4,C.cOS,C.cOR,C.c8L,C.c8k,C.c8s,C.c8p,C.c8o,C.c8x,C.c8K,C.c8M,C.c7l,C.ciI,C.ciH,C.ciJ])
v(A.ci,[C.dK0,C.cOJ,C.cOM,C.cON,C.cOH,C.cOX,C.cOZ,C.cP_,C.cOW,C.cP1,C.cOV,C.cOQ,C.cOO,C.cOT,C.c8P,C.c8O,C.c8z,C.c8F,C.c8G,C.c8E,C.c8A,C.c8H,C.c8j,C.c8i,C.c8n,C.c8r,C.c8m,C.c8I,C.c8B,C.c8C,C.c8v,C.c8w,C.c8u,C.c8y,C.c8N,C.ciM,C.ciN])
v(A.Q,[C.tr,C.L4,C.H9])
v(A.Y,[C.K2,C.Sd,C.a7t,C.a92])
v(A.a6,[C.aTW,C.aha,C.aoJ,C.aNa])
u(C.aKP,C.aoJ)
u(C.aKQ,A.ke)
v(A.Z,[C.a7Z,C.aE3])
w(C.aoJ,A.es)})()
A.bE(b.typeUniverse,JSON.parse('{"Sd":{"Y":[],"m":[]},"a7t":{"Y":[],"m":[]},"a92":{"Y":[],"m":[]},"K2":{"Y":[],"m":[]},"aTW":{"a6":["K2"]},"aha":{"a6":["Sd"]},"aKP":{"a6":["a7t"]},"aKQ":{"b5":[]},"a7Z":{"Z":[],"m":[]},"aE3":{"Z":[],"m":[]},"aNa":{"a6":["a92"]}}'))
var y={c:"## Antes da madrugada\n\nManfred Albert von Richthofen era engenheiro. Mar\xedsia von Richthofen era psiquiatra. O casal morava com os filhos numa casa do Brooklin, na zona sul de S\xe3o Paulo, perto do Campo Belo.\n\n:::quadros Quem era a fam\xedlia\n**Manfred**, engenheiro, diretor de engenharia\n**Mar\xedsia**, psiquiatra, consult\xf3rio pr\xf3prio\n**Suzane**, filha mais velha, estudante de Direito\n**Andreas**, filho ca\xe7ula, quinze anos em 2002\n:::\n\n![Fam\xedlia Richthofen reunida antes do crime](assets/images/blog/familia-richthofen-real.jpg)\nFoto: Suzane, Andreas, Mar\xedsia e Manfred. Fonte: Wikimedia Commons.\n\n![Vista real do Campo Belo, na zona sul de S\xe3o Paulo](assets/images/blog/suzane-campo-belo-real.jpg)\nFoto: Campo Belo, S\xe3o Paulo. Fonte: Wikimedia Commons.\n\nSuzane, a filha mais velha, tinha dezoito anos e estudava Direito. Ela namorava Daniel Cravinhos, de vinte e um anos. Os pais n\xe3o aprovavam o namoro e tentaram afastar os dois.\n\n:::destaque Cap\xedtulo um, a fam\xedlia\nAntes do crime, uma casa, dois filhos e um namoro que os pais tentaram interromper. O document\xe1rio come\xe7a pelas v\xedtimas, n\xe3o pela manchete.\n:::\n\n:::personagens Personagens principais do caso\nassets/images/blog/personagem-manfred-real.jpg|Manfred von Richthofen|A v\xedtima, engenheiro|Fonte: Wikimedia Commons\nassets/images/blog/personagem-marisia-real.jpg|Mar\xedsia von Richthofen|A v\xedtima, psiquiatra|Fonte: Wikimedia Commons\nassets/images/blog/personagem-suzane-real.jpg|Suzane von Richthofen|A filha, dezoito anos na \xe9poca|Fonte: Wikimedia Commons\nassets/images/blog/personagem-daniel-real.jpg|Daniel Cravinhos|O namorado, vinte e um anos|Fonte: Wikimedia Commons\nassets/images/blog/personagem-cristian-real.jpg|Cristian Cravinhos|Irm\xe3o de Daniel, chamado para o plano|Fonte: Wikimedia Commons\n:::\n\n## O plano por tr\xe1s da encena\xe7\xe3o\n\nSegundo a investiga\xe7\xe3o e a senten\xe7a do j\xfari, Suzane e Daniel planejaram matar Manfred e Mar\xedsia. Cristian Cravinhos, irm\xe3o de Daniel, entrou no plano.\n\nA ideia era fazer a cena parecer um latroc\xednio, o roubo seguido de morte. Com os pais mortos, Suzane herdaria o patrim\xf4nio da fam\xedlia e ficaria livre para viver com Daniel.\n\n:::quadros Tr\xeas pap\xe9is no plano\n**Suzane**, abriu a porta e sustentou a vers\xe3o\n**Daniel**, namorado, entrou na casa naquela noite\n**Cristian**, irm\xe3o de Daniel, chamado para participar\n**Encena\xe7\xe3o**, fazer parecer latroc\xednio, roubo seguido de morte\n:::\n\n:::destaque O fio da investiga\xe7\xe3o\nPorta aberta por dentro, cena mexida e heran\xe7a no centro. Tr\xeas pontos que a pol\xedcia ligou um ao outro.\n:::\n\n:::fluxo Como a encena\xe7\xe3o foi montada\nO plano \xe9 combinado entre Suzane, Daniel e Cristian\nA porta da casa \xe9 aberta por dentro, sem arrombamento\nObjetos s\xe3o mexidos para parecer um assalto\nA vers\xe3o do latroc\xednio \xe9 contada \xe0 pol\xedcia\nA investiga\xe7\xe3o encontra contradi\xe7\xf5es e a encena\xe7\xe3o cai\n:::\n\n## A madrugada de 31 de outubro de 2002\n\nNa madrugada de 31 de outubro de 2002, Suzane abriu a porta da casa para Daniel e Cristian entrarem. Manfred e Mar\xedsia foram mortos enquanto dormiam.\n\nDepois, objetos foram mexidos para sustentar a hist\xf3ria de um assalto. Suzane saiu com os irm\xe3os e, ao voltar, apresentou a vers\xe3o de que tinha encontrado os pais mortos.\n\n:::fluxo A noite em ordem, sem detalhe de viol\xeancia\nA porta \xe9 aberta por dentro\nA casa \xe9 mexida para parecer assalto\nOs tr\xeas saem e voltam com a vers\xe3o pronta\nA pol\xedcia \xe9 chamada e a cena come\xe7a a ser lida\n:::\n\n:::destaque 31 de outubro de 2002\nA madrugada em que a vers\xe3o do assalto nasceu e come\xe7ou a cair.\n:::\n\nEste caso \xe9 contado aqui pelo processo e pela mem\xf3ria das v\xedtimas. O detalhe da viol\xeancia n\xe3o ensina Direito e n\xe3o precisa ser repetido.\n\n:::destaque Cap\xedtulo do mist\xe9rio\nO assalto parecia simples demais. Porta sem arrombamento, cena arrumada e vers\xe3o com contradi\xe7\xf5es. \xc9 aqui que a investiga\xe7\xe3o vira a chave do caso.\n:::\n\n## A investiga\xe7\xe3o desmonta o assalto\n\n:::quadros Quadro de provas da investiga\xe7\xe3o\n**Porta**, sem arrombamento convincente\n**Cena**, objetos mexidos para parecer assalto\n**Vers\xe3o**, contradi\xe7\xf5es nos depoimentos\n**Compra**, movimento de Cristian chamou aten\xe7\xe3o\n:::\n\n\nA pol\xedcia estranhou a cena desde o come\xe7o. N\xe3o havia sinais convincentes de entrada for\xe7ada, e a vers\xe3o apresentada tinha contradi\xe7\xf5es.\n\nUma compra feita por Cristian poucos dias depois chamou a aten\xe7\xe3o dos investigadores. Os depoimentos apertaram o cerco sobre os tr\xeas.\n\n:::destaque Oito dias\nDe 31 de outubro a 8 de novembro de 2002. Em oito dias, a vers\xe3o do assalto caiu e os tr\xeas confessaram.\n:::\n\n![Daniel e Cristian Cravinhos apresentados no Departamento de Homic\xeddios](assets/images/blog/cravinhos-delegacia-real.jpg)\nFoto: irm\xe3os Cravinhos no Departamento de Homic\xeddios. Fonte: Best of Web.\n\nEm 8 de novembro de 2002, oito dias depois das mortes, Suzane, Daniel e Cristian confessaram a participa\xe7\xe3o no crime e foram presos.\n\n:::cenas Cenas reais da investiga\xe7\xe3o e do j\xfari\nassets/images/blog/cravinhos-delegacia-real.jpg|Os irm\xe3os Cravinhos apresentados \xe0 imprensa|Fonte: Best of Web\nassets/images/blog/suzane-escolta-juri-real.jpg|Suzane escoltada chegando ao julgamento|Fonte: RD1\nassets/images/blog/suzane-juri-2006-real.jpg|Suzane deixando a delegacia para o segundo dia do j\xfari, em 2006|Fonte: UOL\nassets/images/blog/suzane-forum-barra-funda-real.jpg|F\xf3rum Criminal da Barra Funda, onde o j\xfari aconteceu|Fonte: Giro Mar\xedlia\nassets/images/blog/suzane-tremembe-cela-real.jpg|Suzane anos depois, na penitenci\xe1ria de Trememb\xe9|Fonte: Observat\xf3rio do Cinema\nassets/images/blog/suzane-tremembe-real.jpg|Port\xe3o da Penitenci\xe1ria Feminina II de Trememb\xe9|Fonte: Engetal\n:::\n\n:::fluxo A reconstitui\xe7\xe3o, 13 de novembro de 2002\nOs tr\xeas voltam \xe0 casa com a pol\xedcia\nCada um mostra o que fez naquela noite\nA din\xe2mica \xe9 registrada para a investiga\xe7\xe3o\nO irm\xe3o Andreas reencontra Suzane nesse dia\n:::\n\n## Linha do tempo do caso\n\nQuatro anos separaram o crime do julgamento. Depois da condena\xe7\xe3o, foram mais de dezesseis anos at\xe9 o regime aberto. Veja a sequ\xeancia completa no quadro abaixo.\n\n:::quadros Datas que importam\n**2002**, crime, confiss\xe3o e pris\xe3o\n**2006**, j\xfari e condena\xe7\xe3o\n**2015**, progress\xe3o ao semiaberto\n**2023**, regime aberto em 11 de janeiro\n:::\n\n:::fluxo Linha do tempo, de 2002 ao regime aberto\n31 de outubro de 2002, Manfred e Mar\xedsia s\xe3o mortos\n8 de novembro de 2002, os tr\xeas confessam e s\xe3o presos\nJulho de 2006, Tribunal do J\xfari na Barra Funda\n22 de julho de 2006, condena\xe7\xe3o dos tr\xeas\n2014 em diante, sa\xeddas tempor\xe1rias e progress\xf5es avaliadas pela Justi\xe7a\n11 de janeiro de 2023, Suzane progride ao regime aberto\n:::\n\n:::destaque Cap\xedtulo da revela\xe7\xe3o\nQuatro anos depois, as provas chegam diante de sete jurados. O que a investiga\xe7\xe3o ligou pelo fio, o j\xfari decide em p\xfablico.\n:::\n\n:::destaque O pa\xeds na fila do j\xfari\nCinco mil pessoas se inscreveram para oitenta lugares na plateia. A TV Justi\xe7a cogitou transmitir, e a autoriza\xe7\xe3o final foi negada.\n:::\n\n## O j\xfari de 2006\n\n:::quadros O j\xfari em n\xfameros\n**7 jurados**, pessoas comuns decidindo o fato\n**4 anos**, do crime ao julgamento\n**3 r\xe9us**, Suzane, Daniel e Cristian\n**2 v\xedtimas**, Manfred e Mar\xedsia, cada pena contada\n:::\n\n\nO julgamento aconteceu em julho de 2006, no F\xf3rum Criminal da Barra Funda, em S\xe3o Paulo. Foram dias de debates, com o pa\xeds inteiro acompanhando.\n\n![Entrada real do F\xf3rum Criminal da Barra Funda, em S\xe3o Paulo](assets/images/blog/suzane-forum-barra-funda-real.jpg)\nFoto: F\xf3rum Criminal da Barra Funda. Fonte: Giro Mar\xedlia.\n\n![Suzane escoltada a caminho do segundo dia do j\xfari, em 2006](assets/images/blog/suzane-juri-2006-real.jpg)\nFoto: Suzane escoltada no julgamento de 2006. Fonte: UOL.\n\nNo Tribunal do J\xfari, quem decide se houve crime e quem \xe9 o autor s\xe3o sete jurados, pessoas comuns sorteadas. O juiz presidente conduz o julgamento e aplica a pena conforme a decis\xe3o dos jurados.\n\n:::quadros Quem decide no Tribunal do J\xfari\n**Sete jurados**, decidem o fato e a autoria\n**Juiz presidente**, conduz e aplica a pena\n**Promotor**, sustenta a acusa\xe7\xe3o\n**Defesa**, sustenta a vers\xe3o dos r\xe9us\n:::\n\nNa madrugada de 22 de julho de 2006, o Tribunal do J\xfari condenou os tr\xeas. Suzane e Daniel receberam trinta e nove anos e seis meses de pris\xe3o. Cristian recebeu trinta e oito anos e seis meses.\n\n| Condenado | Pena total | O que pesou |\n| --- | --- | --- |\n| Suzane von Richthofen | 39 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n| Daniel Cravinhos | 39 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n| Cristian Cravinhos | 38 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n\n:::destaque 39 anos e 6 meses\nA pena de Suzane e Daniel, somando dois homic\xeddios qualificados e a fraude processual.\n:::\n\n## Por que a pena foi t\xe3o alta\n\nO j\xfari reconheceu dois homic\xeddios qualificados. Pesaram o motivo torpe, o meio cruel e o recurso que dificultou a defesa das v\xedtimas, que dormiam.\n\nTamb\xe9m entrou a fraude processual, pela encena\xe7\xe3o do assalto. As penas dos dois homic\xeddios foram somadas, porque eram dois crimes contra duas pessoas.\n\n:::fluxo A conta da pena, passo a passo\nPrimeiro homic\xeddio qualificado, dezenove anos e seis meses\nSegundo homic\xeddio qualificado, mais dezenove anos e seis meses\nFraude processual, mais seis meses\nTotal de Suzane e Daniel, trinta e nove anos e seis meses\n:::\n\n:::quadros As qualificadoras reconhecidas pelo j\xfari\n**Motivo torpe**, matar para herdar e viver o namoro\n**Meio cruel**, sofrimento desnecess\xe1rio das v\xedtimas\n**Defesa dificultada**, v\xedtimas dormindo, sem chance de reagir\n**Fraude processual**, a encena\xe7\xe3o do assalto para enganar a pol\xedcia\n:::\n\n## Indignidade, ningu\xe9m herda de quem matou\n\nA Justi\xe7a ainda declarou Suzane indigna de receber a heran\xe7a dos pais. Quem mata para herdar n\xe3o pode lucrar com a morte que provocou.\n\n:::quadros Andreas, o irm\xe3o que ficou\n**Quinze anos**, idade dele em 2002\n**Heran\xe7a**, ficou com ele, Suzane foi exclu\xedda\n**Sil\xeancio**, escolheu n\xe3o virar personagem p\xfablico\n**Mem\xf3ria**, \xe9 por ele tamb\xe9m que o caso pede respeito\n:::\n\n:::destaque A regra da indignidade sucess\xf3ria\nQuem pratica homic\xeddio doloso contra o autor da heran\xe7a \xe9 exclu\xeddo da sucess\xe3o, como se nunca tivesse sido herdeiro.\nA regra est\xe1 no artigo 1.814 do C\xf3digo Civil e protege a fam\xedlia e a mem\xf3ria da v\xedtima.\n:::\n\n## Da pris\xe3o ao regime aberto\n\n:::fluxo A pena andando, etapa por etapa\nRegime fechado, penitenci\xe1ria\nSemiaberto, trabalho e sa\xeddas avaliadas\nAberto, recolhimento e condi\xe7\xf5es do juiz\nCondena\xe7\xe3o continua, sem perd\xe3o\n:::\n\n\nSuzane cumpriu anos em regime fechado e depois progrediu para o semiaberto. Em 11 de janeiro de 2023, a Justi\xe7a concedeu o regime aberto e ela deixou a penitenci\xe1ria de Trememb\xe9.\n\n![Suzane na penitenci\xe1ria de Trememb\xe9, anos depois da condena\xe7\xe3o](assets/images/blog/suzane-tremembe-cela-real.jpg)\nFoto: Suzane em Trememb\xe9. Fonte: Observat\xf3rio do Cinema.\n\n![Port\xe3o real da Penitenci\xe1ria Feminina II de Trememb\xe9](assets/images/blog/suzane-tremembe-real.jpg)\nFoto: Penitenci\xe1ria Feminina II de Trememb\xe9. Fonte: Engetal.\n\n| Regime | Como a pena \xe9 cumprida | O que a Justi\xe7a avalia |\n| --- | --- | --- |\n| Fechado | Penitenci\xe1ria, sem sair | In\xedcio da pena longa |\n| Semiaberto | Col\xf4nia ou trabalho externo de dia | Bom comportamento e tempo cumprido |\n| Aberto | Recolhimento \xe0 noite e nos dias de folga | Confian\xe7a e cumprimento das condi\xe7\xf5es |\n\nRegime aberto n\xe3o \xe9 perd\xe3o nem fim da pena. \xc9 a etapa final da execu\xe7\xe3o, com condi\xe7\xf5es impostas pelo juiz e recolhimento nos hor\xe1rios determinados. A condena\xe7\xe3o continua existindo.\n\n## O que este caso ensina\n\nO caso Richthofen ensina quatro li\xe7\xf5es de Direito. Primeira, a encena\xe7\xe3o de um crime tamb\xe9m \xe9 crime, a fraude processual. Segunda, cada v\xedtima conta, e as penas podem ser somadas. Terceira, ningu\xe9m pode herdar da pessoa que matou. Quarta, progredir de regime n\xe3o apaga a condena\xe7\xe3o, porque a pena continua sendo cumprida.\n\n:::quadros Curiosidades jur\xeddicas do caso\n**Lei nova**, em 2023 a exclus\xe3o do herdeiro indigno ficou autom\xe1tica ap\xf3s condena\xe7\xe3o definitiva, artigo 1.815-A do C\xf3digo Civil\n**Remi\xe7\xe3o**, trabalho e estudo reduzem dias da pena\n**Regime aberto**, n\xe3o \xe9 liberdade condicional nem perd\xe3o\n**Descumprir condi\xe7\xe3o**, pode regredir de regime\n:::\n\n:::quadros As quatro li\xe7\xf5es jur\xeddicas do caso\n**Fraude processual**, encenar crime tamb\xe9m \xe9 crime\n**Soma de penas**, cada v\xedtima conta separadamente\n**Indignidade**, quem mata n\xe3o herda da v\xedtima\n**Progress\xe3o**, mudar de regime n\xe3o apaga a condena\xe7\xe3o\n:::\n\nNo centro de tudo, ficam Manfred e Mar\xedsia. Antes de virar processo, manchete e filme, eles eram duas pessoas, um casal e pais de dois filhos. \xc9 por eles que este caso precisa ser contado com respeito.\n\n![Manfred e Mar\xedsia von Richthofen, recorte da foto de fam\xedlia](assets/images/blog/casal-richthofen-real.jpg)\nFoto: Manfred e Mar\xedsia, recorte da foto de fam\xedlia. Fonte: Wikimedia Commons.\n\n:::fluxo Cap\xedtulos deste document\xe1rio\nA fam\xedlia e o namoro proibido\nO plano e a encena\xe7\xe3o do assalto\nA investiga\xe7\xe3o e a reconstitui\xe7\xe3o\nO j\xfari de 2006 e a conta da pena\nIndignidade, regimes e li\xe7\xf5es\n:::\n\n:::destaque O que o tempo n\xe3o apaga\nEm 2026 o caso voltou ao debate com um document\xe1rio de entrevistas. Vers\xe3o em c\xe2mera n\xe3o muda senten\xe7a, pena nem o que o j\xfari decidiu em 2006.\n:::\n\nFoto: blocos visuais novos desta expans\xe3o ficam fora da narra\xe7\xe3o, para a voz e o grifo continuarem sincronizados.\n\nPersonagens e fam\xedlia, Wikimedia Commons. Fontes das imagens reais desta tela: Suzane escoltada, Murderpedia e UOL. Campo Belo, Wikimedia Commons. Irm\xe3os Cravinhos, Best of Web. Escolta do j\xfari, RD1. F\xf3rum Criminal da Barra Funda, Giro Mar\xedlia. Trememb\xe9, Engetal e Observat\xf3rio do Cinema.\n",b:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/suzane-narracao.mp3",i:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/senado-capa.webp",h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/suzane-capa-real.jpg"}
var x=(function rtii(){var w=A.J
return{V:w("q<bt>"),W:w("q<E>"),R:w("q<fU>"),E:w("q<L<c>>"),g:w("q<v>"),v:w("q<fe>"),L:w("q<+(c,c)>"),r:w("q<eI>"),s:w("q<c>"),T:w("q<k3>"),p:w("q<m>"),k:w("q<tr>"),X:w("q<p>"),A:w("c7<a6<Y>>"),j:w("L<@>"),P:w("U<c,@>"),f:w("U<@,@>"),e:w("aa<c,c>"),w:w("d4"),S:w("fj<jo>"),N:w("c"),i:w("BS<T>"),t:w("b_<T>"),O:w("z<c>"),l:w("z<C>"),q:w("fl"),Y:w("T"),z:w("@"),u:w("p"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.VA=new A.f0(0.44,0)
D.aH7=new A.aC(B.aC,B.fb,B.aC,B.fb)
D.aHM=new A.as(B.c6,1,B.C,-1)
D.aHC=new A.as(B.o,4,B.C,-1)
D.aHQ=new A.br(B.z,B.z,B.z,D.aHC)
D.aIh=new A.aD(32,1/0,28,1/0)
D.Cb=new A.E(1,1,0.4196078431372549,0.5058823529411764,B.p)
D.cc_=w([D.Cb,B.o],x.W)
D.a4J=new A.aZ(B.ab,B.aG,B.R,D.cc_,null,null)
D.aJ0=new A.u(null,null,null,null,null,D.a4J,B.ag)
D.aXm=new A.E(1,0.9803921568627451,0.9529411764705882,0.8745098039215686,B.p)
D.aW5=new A.E(1,0.9450980392156862,0.8980392156862745,0.7843137254901961,B.p)
D.cEB=w([D.aXm,D.aW5],x.W)
D.a4I=new A.aZ(B.aP,B.b5,B.R,D.cEB,null,null)
D.aKD=new A.u(null,null,null,null,null,D.a4I,B.k)
D.bpv=new A.ag(62837,"MaterialIcons",!1)
D.btD=new A.a4(D.bpv,22,B.c6,null,null,null)
D.dg8=new A.B(Aj.M4,D.btD,null)
D.aQv=new A.cU(B.v,null,null,D.dg8,null)
D.Zk=new A.E(1,0.27058823529411763,0.0392156862745098,0.0392156862745098,B.p)
D.aXk=new A.E(1,0.23137254901960785,0.11372549019607843,0.45098039215686275,B.p)
D.aXy=new A.E(1,0.12941176470588237,0.08627450980392157,0.2196078431372549,B.p)
D.aXM=new A.E(1,0.5411764705882353,0.10980392156862745,0.1568627450980392,B.p)
D.aWM=new A.E(0.13333333333333333,0,0,0,B.p)
D.aXp=new A.E(0.9019607843137255,0.027450980392156862,0.027450980392156862,0.027450980392156862,B.p)
D.c4D=w([B.k1,D.aWM,D.aXp],x.W)
D.bYJ=new A.aZ(B.aT,B.b7,B.R,D.c4D,B.a6_,null)
D.aJz=new A.u(null,null,null,null,null,D.bYJ,B.k)
D.b0w=new A.co(D.aJz,B.aI,null,null)
D.b1z=new A.hL(32,null,null,null,B.jX,null)
D.b5T=new A.O(20,74,20,150)
D.b62=new A.O(22,24,22,24)
D.b6c=new A.O(24,14,24,28)
D.b6h=new A.O(24,22,24,150)
D.b6n=new A.O(24,88,24,150)
D.b6v=new A.O(2,12,2,12)
D.b7_=new A.O(8,4,0,4)
D.cBf=w([0.72,0.18,0.08,0,0,0.18,0.72,0.08,0,0,0.18,0.18,0.62,0,0,0,0,0,1,0],A.J("q<T>"))
D.b7b=new A.xy(null,null,D.cBf,B.BG)
D.dYX=new A.o(!0,B.o,null,null,null,null,12,B.a_,null,null,null,null,null,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.eka=new A.F("Ler artigo",null,D.dYX,B.nN,null,null,B.w,null,1,null,null)
D.bar=new A.bP(1,B.ao,D.eka,null)
D.bp0=new A.ag(62109,"MaterialIcons",!1)
D.bqv=new A.a4(B.j9,14,B.a2,null,null,null)
D.bqU=new A.a4(Ae.l9,22,B.c6,null,null,null)
D.bsy=new A.a4(Z.i_,20,B.f,null,null,null)
D.bsU=new A.a4(B.bX,14,B.o,null,null,null)
D.btc=new A.a4(B.cV,16,B.c6,null,null,null)
D.btw=new A.a4(An.uH,null,B.f,null,null,null)
D.bo1=new A.ag(61183,"MaterialIcons",!1)
D.a49=new A.a4(D.bo1,40,B.f,null,null,null)
D.c2b=w([D.Cb,B.o,B.hw],x.W)
D.bYG=new A.aZ(B.aP,B.b5,B.R,D.c2b,null,null)
D.aSB=new A.E(1,0.8392156862745098,0.8274509803921568,0.8196078431372549,B.p)
D.aV4=new A.E(1,0.9058823529411765,0.8980392156862745,0.8941176470588236,B.p)
D.c48=w([D.aSB,B.tM,D.aV4],x.W)
D.bYP=new A.aZ(B.ab,B.aG,B.R,D.c48,null,null)
D.aEs=new C.H9("blog-senado-cronologia-01-nascimento","Senado Federal: do papel de 1824 \xe0 Casa da Federa\xe7\xe3o","Criado pela Constitui\xe7\xe3o de 1824 e instalado em 1826, o Senado mudou de sede, de regime e de fun\xe7\xe3o at\xe9 virar a Casa dos estados e do Distrito Federal.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-01-nascimento.mp3","## 1824, nasce no papel\n\nA primeira Constitui\xe7\xe3o do Brasil, outorgada em 25 de mar\xe7o de 1824, criou a Assembleia Geral com duas Casas, C\xe2mara dos Deputados e Senado. O desenho era bicameral, mas ainda n\xe3o era o Senado da Federa\xe7\xe3o de hoje. O Brasil imperial era um Estado unit\xe1rio, as prov\xedncias n\xe3o tinham autonomia como os estados atuais, e os senadores tinham mandato vital\xedcio.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1826, abre as portas\n\nEm 6 de maio de 1826 aconteceu a sess\xe3o de abertura da primeira legislatura, no Pal\xe1cio do Conde dos Arcos, no Rio de Janeiro. Eram cinquenta senadores, escolhidos pelo imperador a partir de listas tr\xedplices das prov\xedncias. A exig\xeancia inclu\xeda idade m\xednima de quarenta anos e renda alta para a \xe9poca. Era uma Casa de elite, pensada para dar estabilidade ao Imp\xe9rio.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\n1824, Constitui\xe7\xe3o cria o Senado\n1826, primeira sess\xe3o no Rio de Janeiro\n1891, Rep\xfablica recria a Casa federativa\n1960, mudan\xe7a para Bras\xedlia\n1988, Senado atual, oitenta e um senadores\n:::\n\n## 1889 a 1891, muda o regime\n\nCom a Proclama\xe7\xe3o da Rep\xfablica, em 1889, o Senado do Imp\xe9rio acabou. A Constitui\xe7\xe3o de 1891 recriou a Casa em modelo federativo, inspirado no Senado dos Estados Unidos. A partir da\xed, cada estado passou a ter representa\xe7\xe3o igual, porque a fun\xe7\xe3o central deixou de ser proteger a Coroa e passou a ser equilibrar a Federa\xe7\xe3o.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1925 a 1960, troca de endere\xe7o\n\nO Senado funcionou no Pal\xe1cio do Conde dos Arcos at\xe9 o fim de 1924 e depois se mudou para o Pal\xe1cio Monroe, ainda no Rio de Janeiro. Em 1960, com a inaugura\xe7\xe3o de Bras\xedlia, a Casa foi para o Pal\xe1cio do Congresso Nacional, projetado por Oscar Niemeyer, onde funciona at\xe9 hoje ao lado da C\xe2mara dos Deputados.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1988, o Senado de hoje\n\nA Constitui\xe7\xe3o de 1988 consolidou o Senado como Casa dos estados e do Distrito Federal. S\xe3o oitenta e um senadores, tr\xeas por estado e tr\xeas pelo Distrito Federal, com mandato de oito anos e idade m\xednima de trinta e cinco anos. Al\xe9m de fazer leis, a Casa sabatina autoridades, fiscaliza, julga crimes de responsabilidade e controla limites da d\xedvida p\xfablica.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nCriado pela Constitui\xe7\xe3o de 1824 e instalado em 1826, o Senado mudou de sede, de regime e de fun\xe7\xe3o at\xe9 virar a Casa dos estados e do Distrito Federal.\n:::")
D.aEt=new C.H9("blog-senado-cronologia-02-projeto-vira-lei","Cronologia de uma lei: o caminho at\xe9 o Senado e depois dele","Um projeto pode nascer na C\xe2mara, no Senado, no Executivo ou por iniciativa popular. Depois ele atravessa comiss\xf5es, plen\xe1rio, san\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-02-projeto-vira-lei.mp3","## Primeiro, algu\xe9m apresenta\n\nA hist\xf3ria come\xe7a com a apresenta\xe7\xe3o do projeto. Podem propor parlamentares, comiss\xf5es, o presidente da Rep\xfablica, tribunais superiores, o procurador-geral e tamb\xe9m os cidad\xe3os, por iniciativa popular. A Casa onde o texto nasce \xe9 a Casa iniciadora. A outra Casa entra depois como revisora.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Depois, as comiss\xf5es examinam\n\nAntes do plen\xe1rio, o projeto passa por comiss\xf5es tem\xe1ticas. Ali ele recebe relator, audi\xeancias p\xfablicas, emendas e parecer. A Comiss\xe3o de Constitui\xe7\xe3o e Justi\xe7a examina se o texto respeita a Constitui\xe7\xe3o. Muitos projetos s\xe3o aprovados de forma terminativa nas comiss\xf5es, sem ir ao plen\xe1rio, salvo recurso.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nApresenta\xe7\xe3o do projeto\nComiss\xf5es e relator\nPlen\xe1rio da Casa iniciadora\nRevis\xe3o na outra Casa\nSan\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o\n:::\n\n## No Senado, revis\xe3o de verdade\n\nQuando o projeto vem da C\xe2mara, o Senado pode aprovar sem mudar, rejeitar ou emendar. Se emendar, o texto volta para a C\xe2mara decidir sobre as mudan\xe7as. Se nascer no Senado, o caminho se inverte. Esse vai e volta \xe9 o cora\xe7\xe3o do bicameralismo, nenhuma Casa faz lei sozinha.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## San\xe7\xe3o, veto e promulga\xe7\xe3o\n\nAprovado nas duas Casas, o projeto vai ao presidente da Rep\xfablica, que pode sancionar ou vetar, no todo ou em parte. Se houver veto, o Congresso pode derrub\xe1-lo em sess\xe3o conjunta. Sancionada ou promulgada, a lei \xe9 publicada no Di\xe1rio Oficial e s\xf3 ent\xe3o come\xe7a a produzir efeitos, respeitada a vac\xe2ncia prevista.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Por que a cronologia importa\n\nCada etapa tem prazo, qu\xf3rum e regra pr\xf3pria. Lei complementar exige maioria absoluta. Emenda \xe0 Constitui\xe7\xe3o exige tr\xeas quintos em dois turnos nas duas Casas e n\xe3o vai \xe0 san\xe7\xe3o presidencial. Entender a ordem evita confundir projeto aprovado com lei vigente, que s\xe3o momentos diferentes.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nUm projeto pode nascer na C\xe2mara, no Senado, no Executivo ou por iniciativa popular. Depois ele atravessa comiss\xf5es, plen\xe1rio, san\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o.\n:::")
D.aEp=new C.H9("blog-senado-cronologia-03-sabatina","Sabatina no Senado: a cronologia de uma nomea\xe7\xe3o","Ministros do Supremo, diretores do Banco Central e outras autoridades s\xf3 assumem depois de indica\xe7\xe3o, argui\xe7\xe3o p\xfablica e voto secreto no Senado.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-03-sabatina.mp3","## A indica\xe7\xe3o chega\n\nO processo come\xe7a fora do Senado, com a indica\xe7\xe3o feita pela autoridade competente, em geral o presidente da Rep\xfablica. A mensagem chega \xe0 Casa com curr\xedculo e documentos. Sem essa etapa, n\xe3o h\xe1 sabatina, porque o Senado aprova previamente a escolha, mas n\xe3o escolhe o nome no lugar de quem indica.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## A comiss\xe3o argui em p\xfablico\n\nO indicado \xe9 ouvido pela comiss\xe3o competente, normalmente a Comiss\xe3o de Constitui\xe7\xe3o e Justi\xe7a. Senadores perguntam sobre trajet\xf3ria, ideias, conflitos de interesse e compromissos. \xc9 a argui\xe7\xe3o p\xfablica prevista no artigo cinquenta e dois da Constitui\xe7\xe3o. A sess\xe3o \xe9 transmitida e vira registro p\xfablico da nomea\xe7\xe3o.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nIndica\xe7\xe3o formal\nArgui\xe7\xe3o p\xfablica na comiss\xe3o\nParecer e voto da comiss\xe3o\nVoto secreto no plen\xe1rio\nNomea\xe7\xe3o e posse\n:::\n\n## O relat\xf3rio e o voto da comiss\xe3o\n\nDepois das perguntas, o relator apresenta parecer e a comiss\xe3o vota. Se aprovar, a indica\xe7\xe3o segue para o plen\xe1rio. Se rejeitar, o caminho fica muito mais dif\xedcil, porque o plen\xe1rio ainda pode decidir, mas o sinal pol\xedtico \xe9 forte. A comiss\xe3o funciona como filtro t\xe9cnico e pol\xedtico.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Plen\xe1rio decide em voto secreto\n\nNo plen\xe1rio, a aprova\xe7\xe3o \xe9 por voto secreto. Para ministros do Supremo Tribunal Federal, a Constitui\xe7\xe3o exige maioria absoluta do Senado. Aprovado, o nome volta para a nomea\xe7\xe3o formal e a posse. Rejeitado, a vaga continua aberta e uma nova indica\xe7\xe3o precisa ser feita.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Quem passa por esse caminho\n\nPassam pela sabatina magistrados nos casos constitucionais, ministros do Tribunal de Contas indicados pelo presidente, presidente e diretores do Banco Central, procurador-geral da Rep\xfablica e outras autoridades previstas em lei. Chefes de miss\xe3o diplom\xe1tica tamb\xe9m s\xe3o aprovados, mas em sess\xe3o secreta.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nMinistros do Supremo, diretores do Banco Central e outras autoridades s\xf3 assumem depois de indica\xe7\xe3o, argui\xe7\xe3o p\xfablica e voto secreto no Senado.\n:::")
D.aEr=new C.H9("blog-senado-cronologia-04-cpi","CPI no Senado: da assinatura ao relat\xf3rio final","Comiss\xe3o Parlamentar de Inqu\xe9rito investiga fato determinado, pode convocar, requisitar documentos e termina com relat\xf3rio, sem condenar ningu\xe9m.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-04-cpi.mp3","## Nasce com fato determinado\n\nUma CPI n\xe3o investiga qualquer assunto. A Constitui\xe7\xe3o exige fato determinado e prazo certo, com requerimento de um ter\xe7o dos membros da Casa. No Senado, isso significa vinte e sete assinaturas. O objeto precisa estar claro desde o nascimento, porque \xe9 ele que limita o poder de investiga\xe7\xe3o.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Instala, escolhe comando e planeja\n\nInstalada a comiss\xe3o, s\xe3o eleitos presidente e vice-presidente, e o relator \xe9 designado. A CPI define roteiro, pede documentos, marca depoimentos e pode criar subcomiss\xf5es. O trabalho \xe9 pol\xedtico e jur\xeddico ao mesmo tempo, com transmiss\xe3o p\xfablica na maior parte das sess\xf5es.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nRequerimento com fato determinado\nInstala\xe7\xe3o e escolha do relator\nDepoimentos e documentos\nRelat\xf3rio e vota\xe7\xe3o\nEncaminhamento ao Minist\xe9rio P\xfablico\n:::\n\n## Poderes de investiga\xe7\xe3o\n\nA CPI tem poderes de investiga\xe7\xe3o pr\xf3prios das autoridades judiciais. Pode convocar testemunhas e investigados, requisitar documentos, quebrar sigilos banc\xe1rio, fiscal e telef\xf4nico nos limites da Constitui\xe7\xe3o e pedir medidas ao Judici\xe1rio quando necess\xe1rio. Quem \xe9 convocado tem direitos, inclusive o de n\xe3o se autoincriminar.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O relat\xf3rio fecha o ciclo\n\nNo fim, o relator apresenta relat\xf3rio com conclus\xf5es e pedidos de indiciamento, quando entende haver ind\xedcios de crime. A comiss\xe3o vota o texto. Se aprovado, ele \xe9 encaminhado ao Minist\xe9rio P\xfablico e a outros \xf3rg\xe3os, que decidem se denunciam, arquivam ou pedem novas dilig\xeancias.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O que a CPI n\xe3o faz\n\nCPI n\xe3o julga, n\xe3o condena e n\xe3o prende por conta pr\xf3pria, salvo pris\xe3o em flagrante nas hip\xf3teses legais. A for\xe7a dela est\xe1 em expor fatos, produzir prova e pressionar institui\xe7\xf5es. A puni\xe7\xe3o, se houver, vem depois, no processo judicial ou administrativo pr\xf3prio.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nComiss\xe3o Parlamentar de Inqu\xe9rito investiga fato determinado, pode convocar, requisitar documentos e termina com relat\xf3rio, sem condenar ningu\xe9m.\n:::")
D.aEq=new C.H9("blog-senado-cronologia-05-impeachment","Impeachment no Senado: a cronologia do julgamento","A C\xe2mara autoriza, o Senado processa e julga. A condena\xe7\xe3o exige dois ter\xe7os e pode tirar o cargo e inabilitar por oito anos.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-05-impeachment.mp3","## A den\xfancia come\xe7a na C\xe2mara\n\nO processo por crime de responsabilidade do presidente da Rep\xfablica come\xe7a com den\xfancia apresentada \xe0 C\xe2mara dos Deputados. Uma comiss\xe3o especial analisa a admissibilidade e o plen\xe1rio decide se autoriza a instaura\xe7\xe3o. Sem autoriza\xe7\xe3o de dois ter\xe7os dos deputados, o caso n\xe3o chega ao Senado.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O Senado recebe e instaura\n\nAutorizado o processo, o Senado forma comiss\xe3o especial, ouve a defesa e decide sobre a instaura\xe7\xe3o. Se aceitar a den\xfancia, o presidente \xe9 afastado do cargo por at\xe9 cento e oitenta dias, e o vice-presidente assume interinamente. Se o julgamento n\xe3o terminar nesse prazo, o afastamento cessa, sem preju\xedzo do processo.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nDen\xfancia e comiss\xe3o na C\xe2mara\nAutoriza\xe7\xe3o por dois ter\xe7os dos deputados\nInstaura\xe7\xe3o e afastamento no Senado\nInstru\xe7\xe3o e defesa\nJulgamento por dois ter\xe7os dos senadores\n:::\n\n## Instru\xe7\xe3o, defesa e debates\n\nNa fase de instru\xe7\xe3o, s\xe3o ouvidas testemunhas, juntadas provas e apresentadas alega\xe7\xf5es. O acusado tem direito \xe0 defesa ampla, com advogados, e pode se manifestar. O presidente do Supremo Tribunal Federal preside o julgamento no Senado, garantindo o rito previsto na Constitui\xe7\xe3o e na lei.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O julgamento e os dois ter\xe7os\n\nNo julgamento final, cada senador vota nominalmente. A condena\xe7\xe3o s\xf3 acontece com dois ter\xe7os dos votos do Senado. Se n\xe3o atingir esse n\xfamero, o presidente \xe9 absolvido e volta ao cargo, se ainda estiver afastado. \xc9 um julgamento pol\xedtico com forma jur\xeddica, n\xe3o um processo penal comum.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Os efeitos da condena\xe7\xe3o\n\nCondenado, o presidente perde o cargo e fica inabilitado por oito anos para exercer fun\xe7\xe3o p\xfablica. A Constitui\xe7\xe3o separa esse efeito das san\xe7\xf5es judiciais cab\xedveis, que podem vir depois em processo pr\xf3prio. O mesmo desenho vale, com adapta\xe7\xf5es, para outras autoridades julgadas pelo Senado.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nA C\xe2mara autoriza, o Senado processa e julga. A condena\xe7\xe3o exige dois ter\xe7os e pode tirar o cargo e inabilitar por oito anos.\n:::")
D.aaZ=w([D.aEs,D.aEt,D.aEp,D.aEr,D.aEq],A.J("q<H9>"))
D.aXi=new A.E(1,0.9921568627450981,0.9098039215686274,0.8431372549019608,B.p)
D.coa=w([B.lU,D.aXi],x.W)
D.aSl=new A.E(1,0.16470588235294117,0.10196078431372549,0.3058823529411765,B.p)
D.aWI=new A.E(1,0.10588235294117647,0.07058823529411765,0.2,B.p)
D.cCu=w([D.aSl,D.aWI],x.W)
D.bot=new A.ag(61587,"MaterialIcons",!1)
D.caE=w(["Casos Jur\xeddicos","Caso Jur\xeddico"],x.s)
D.eqd=new C.L4("casos-juridicos","Casos Jur\xeddicos","Hist\xf3rias reais, processo e julgamento, sem sensacionalismo",D.bot,B.eS,B.lV,D.caE)
D.cmJ=w(["Como ler uma lei","Tutorial","Tutoriais","O que \xe9 lei"],x.s)
D.eqb=new C.L4("tutoriais-juridicos","Tutoriais Jur\xeddicos","Aprenda o passo a passo, do zero ao uso na pr\xe1tica",B.cw,B.k5,B.Lg,D.cmJ)
D.ch4=w(["Fil\xf3sofos do Direito","Fil\xf3sofos"],x.s)
D.ayl=new C.L4("filosofos-do-direito","Fil\xf3sofos do Direito","As ideias que moldaram a Justi\xe7a, pessoa por pessoa",B.fG,B.cx,B.lY,D.ch4)
D.cdx=w(["Quem faz as leis","Poderes e institui\xe7\xf5es","Senado Federal","Institui\xe7\xf5es"],x.s)
D.eqa=new C.L4("instituicoes-e-poderes","Institui\xe7\xf5es e Poderes","Quem faz a lei, quem julga e quem fiscaliza",B.e6,B.lP,B.jz,D.cdx)
D.ctH=w(["Seus direitos","Direitos e Justi\xe7a"],x.s)
D.eqc=new C.L4("direitos-e-justica","Direitos e Justi\xe7a","Seus direitos explicados com exemplos da vida real",B.cb,B.dD,B.jY,D.ctH)
D.adR=w([D.eqd,D.eqb,D.ayl,D.eqa,D.eqc],A.J("q<L4>"))
D.elt=new A.F("Nenhum coment\xe1rio seu ainda. Escreva o primeiro.",null,B.iN,null,null,null,null,null,null,null,null)
D.dg1=new A.B(B.xV,D.elt,null)
D.aMg=new A.pd(!1,!1,B.o,!0,90,!0,!0,null)
D.dsD=new A.dV(0,0,0,0,null,null,D.aMg,null)
D.bmH=new C.a7Z(0.12,null)
D.dsO=new A.dV(null,-20,18,null,null,null,D.bmH,null)
D.bmI=new C.a7Z(-0.12,null)
D.dsS=new A.dV(18,-20,null,null,null,null,D.bmI,null)
D.duP=new A.X("nao-lidos","N\xe3o lidos")
D.dAy=new A.X("em-alta","Em Alta")
D.buV=new A.a4(B.cV,18,B.eS,null,null,null)
D.e2Y=new A.o(!0,B.f0,null,null,null,null,13.5,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ea9=new A.F("Ou\xe7a a narra\xe7\xe3o e des\xe7a tela por tela.",null,D.e2Y,null,null,null,null,null,null,null,null)
D.b7A=new A.aO(1,B.Q,D.ea9,null)
D.cbb=w([D.buV,B.P,D.b7A],x.p)
D.dIE=new A.aV(B.F,B.d,B.e,B.j,null,B.i,null,0,D.cbb,null)
D.ell=new A.F("Como funciona o Blog Jur\xeddico",null,B.mF,null,null,null,null,null,null,null,null)
D.b7F=new A.aO(1,B.Q,D.ell,null)
D.cgR=w([Ah.Ol,B.P,D.b7F],x.p)
D.dIQ=new A.aV(B.F,B.d,B.e,B.j,null,B.i,null,0,D.cgR,null)
D.d8t={"Como ler uma lei sem se perder":0,"O que \xe9 lei e como ela surgiu":1,"Poderes e institui\xe7\xf5es do Brasil":2,"Quem faz as leis: C\xe2mara, Senado e Congresso":3,"Seus direitos e como a Justi\xe7a funciona":4}
D.dL2=new A.c6(D.d8t,5,A.J("c6<c>"))
D.dOV=new A.ab(64,30,W.Ea,null)
D.ejV=new A.F("Nenhum artigo publicado na base agora.",null,B.bN,null,null,null,null,null,null,null,null)
D.aR1=new A.cU(B.v,null,null,D.ejV,null)
D.dgK=new A.B(Y.uf,D.aR1,null)
D.dPC=new E.da(D.dgK,null)
D.ehU=new A.F("A narra\xe7\xe3o n\xe3o conseguiu come\xe7ar agora.",null,null,null,null,null,null,null,null,null,null)
D.au1=new A.ef(D.ehU,null,null,null,null,null,null,null,null,null,null,null,null,B.ac,!1,null,null,null,B.t,null)
D.ehV=new A.F("A narra\xe7\xe3o gravada deste artigo ainda est\xe1 sendo gerada.",null,null,null,null,null,null,null,null,null,null)
D.dQe=new A.ef(D.ehV,null,null,null,null,null,null,null,null,null,null,null,null,B.ac,!1,null,null,null,B.t,null)
D.dTf=new A.bq(" com narra\xe7\xe3o.",null,null,B.a7,null,null,null,null,null,null,null)
D.dTK=new A.bq("Artigos, conceitos e bastidores do Direito, em ",null,null,B.a7,null,null,null,null,null,null,null)
D.dUc=new A.bq(" e ",null,null,B.a7,null,null,null,null,null,null,null)
D.dV1=new A.o(!0,B.c6,null,"PlusJakartaSans",null,null,24,B.K,null,-0.4,null,null,1.15,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.aX5=new A.E(1,0.1411764705882353,0.11372549019607843,0.23921568627450981,B.p)
D.dWc=new A.o(!0,D.aX5,null,"PlayfairDisplay",null,null,34,B.a9,null,-0.5,null,null,1.08,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.dWo=new A.o(!0,B.c6,null,null,null,null,11,B.K,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWK=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,13,B.E,null,null,null,null,null,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.dYp=new A.o(!0,B.c6,null,"PlusJakartaSans",null,null,16,B.K,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Ys=new A.E(1,0.22745098039215686,0.19607843137254902,0.3411764705882353,B.p)
D.dZz=new A.o(!0,D.Ys,null,null,null,null,16,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e13=new A.o(!0,B.c6,null,null,null,null,12,B.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2z=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,19,B.a9,null,-0.3,null,null,null,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.hK=new A.o(!0,D.Ys,null,null,null,null,17,null,null,null,null,null,1.75,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.e4L=new A.o(!0,B.a2,null,null,null,null,12,null,B.bw,null,null,null,null,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.e5Z=new A.o(!0,B.c6,null,null,null,null,11,B.E,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6f=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,14.5,B.E,null,-0.3,null,null,1.25,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.hL=new A.o(!0,B.eg,null,null,null,null,17,null,null,null,null,null,1.75,null,null,null,null,B.ae,null,null,null,null,null,null,null,null)
D.axB=new A.o(!0,B.c6,null,null,null,null,null,B.E,B.Dy,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1K=new A.o(!0,B.f,null,null,null,null,10,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebq=new A.F("Lido",null,D.e1K,null,null,null,null,null,null,null,null)
D.dVc=new A.o(!0,B.eS,null,null,null,null,10.5,B.a9,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edN=new A.F("PROCESSO \xb7 J\xdaRI \xb7 MEM\xd3RIA DAS V\xcdTIMAS",null,D.dVc,null,null,null,null,null,null,null,null)
D.dY7=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,12,B.a9,null,1.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ego=new A.F("CASO JUR\xcdDICO \xb7 HIST\xd3RIA REAL",null,D.dY7,null,null,null,null,null,null,null,null)
D.ax7=new A.o(!0,B.c6,null,null,null,null,20,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eir=new A.F("Coment\xe1rios",null,D.ax7,null,null,null,null,null,null,null,null)
D.e6V=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,11,B.a9,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.elg=new A.F("CASO REAL",null,D.e6V,null,null,null,null,null,null,null,null)
D.aUZ=new A.E(1,0.4196078431372549,0.36470588235294116,0.2627450980392157,B.p)
D.dVV=new A.o(!0,D.aUZ,null,null,null,null,11,null,B.bw,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.em6=new A.F("Foto real: Suzane escoltada. Fonte: Murderpedia.",null,D.dVV,null,null,null,null,null,null,null,null)
D.emB=new A.F("Avaliar artigo",null,D.ax7,null,null,null,null,null,null,null,null)
D.f5T=new A.z("enviar-comentario-blog",x.O)
D.f6S=new A.z("leitor-blog-por-telas",x.O)
D.f7k=new A.z("blog-busca-padrao-inicio",x.O)
D.f7w=new A.z("campo-comentario-blog",x.O)
D.f7y=new A.z("blog-busca-campo",x.O)
D.f7M=new A.z("menu-flutuante-blog",x.O)
D.f7Q=new A.z("indicador-tela-blog",x.O)
D.f9U=new A.z("grampo-caso-blog",x.O)
D.faO=new A.z("abaixar-folha-blog",x.O)
D.fcE=new A.z("fio-investigacao-caso",x.O)
D.fcV=new A.z("voltar-tela-blog",x.O)
D.feM=new A.z("descer-tela-blog",x.O)
D.ffR=new A.z("area-toque-ouvir-blog",x.O)
D.aAq=new C.tr("blog-casos-01-suzane-von-richthofen","Caso Richthofen: a filha, o plano e o j\xfari que parou o Brasil","Manfred e Mar\xedsia von Richthofen foram mortos na madrugada de 31 de outubro de 2002. A investiga\xe7\xe3o desmontou a encena\xe7\xe3o de um assalto, chegou \xe0 filha do casal e terminou num dos j\xfaris mais acompanhados da hist\xf3ria do pa\xeds.",y.h,"Casos Jur\xeddicos","5",y.b)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eYD","egK",()=>A.V("^:::(fluxo|quadros|destaque|cenas|personagens)\\s*(.*)$",!0,!1,!1,!1))
w($,"eZi","ehb",()=>A.V("^!\\[([^\\]]*)\\]\\(((?:https?://|assets/)[^)\\s]+)\\)$",!0,!1,!1,!1))
w($,"f0k","eiw",()=>A.V("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1))
w($,"eZp","ehi",()=>A.V("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1))
w($,"f_n","ehY",()=>A.V("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1))
w($,"f_x","dWH",()=>{var v,u,t=A.a([],x.k)
for(v=0;v<5;++v){u=D.aaZ[v]
t.push(C.ezq(u.a,u.b,u.c,y.i,"Senado Federal","4",u.e))}return t})
w($,"eXZ","egg",()=>A.V("\\[([^\\]]*)\\]\\((https?://[^)\\s]+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|~~([^~\\n]+)~~|\\*([^*\\n]+)\\*|`([^`\\n]+)`|(https?://[^\\s)]+)",!0,!1,!1,!1))})()};
(a=>{a["PJ0WCizBYjODMZ4xboot4MCazZU="]=a.current})($__dart_deferred_initializers__);