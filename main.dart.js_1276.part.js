((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,S,T,U,V,W,C={
dXd(d,e){if(A.n(e)==="blog-filosofos-01-platao")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/platao-narracao.mp3"
if(A.n(e)==="blog-senado-01-senado-federal")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-narracao.mp3"
if(A.n(e)==="blog-casos-01-suzane-von-richthofen")return y.b
return B.b.u(d)},
evx(d,e){if(A.n(d)==="blog-filosofos-01-platao")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/platao-capa.webp"
if(A.n(d)==="blog-senado-01-senado-federal")return y.i
if(A.n(d)==="blog-casos-01-suzane-von-richthofen")return y.h
return B.b.u(e)},
a1I(d){var w=d==null?null:B.b.u(J.a7(d))
return w==null?"":w},
eC5(d){var w,v,u=B.b.u(d)
if(u===u.toUpperCase()){w=A.W("[A-Z\xc0-\xda]",!0,!1,!1,!1)
v=w.b.test(u)}else v=!1
if(!v)return u
return A.h1(u.toLowerCase(),A.W("(^\\p{L})|([:\u2014\u2013-]\\s*\\p{L})",!0,!1,!1,!0),new C.dyr(),null)},
dVX(d,e){return e*9/16+64+100.5*B.l.Z(d,1,2)},
dZy(d){var w,v,u,t,s,r,q,p,o,n,m=B.b.u(d),l=m.length
if(l===0)return B.u
w=A.a([],x.s)
for(v=0,u=0;u<l;++u){t=m[u]
s=u-v+1
if(A.fu(".!?;:",t,0)){r=u+1
q=r===l||m[r]===" "}else q=!1
if(!(t===","&&s>=95))p=t===" "&&s>=150
else p=!0
if(q&&s>=25||p){o=u+1
n=B.b.u(B.b.Y(m,v,o))
if(n.length!==0)w.push(n)
v=o
for(;;){if(!(v<l&&m[v]===" "))break;++v}u=v-1}}if(v<l){n=B.b.u(B.b.aK(m,v))
if(n.length!==0)w.push(n)}return w},
eC0(d){var w=A.h1(d,A.W("\\[([^\\]]*)\\]\\((?:https?://[^)\\s]+)\\)",!0,!1,!1,!1),new C.dyo(),null),v=A.W("https?://[^\\s)]+",!0,!1,!1,!1)
w=A.aa(w,v,"")
w=A.aa(w,"**","")
w=A.aa(w,"__","")
w=A.aa(w,"~~","")
w=A.aa(w,"`","")
v=A.W("(^|\\s)\\*([^*]+)\\*",!0,!1,!1,!1)
w=A.aa(w,v,"$1$2")
v=A.W("\\s+",!0,!1,!1,!1)
return B.b.u(A.aa(w,v," "))},
dxO(d){var w,v,u,t,s,r=A.a([],x.s),q=A.aa(d,"\r\n","\n").split("\n"),p=q.length,o=!1,n=0
for(;n<q.length;q.length===p||(0,A.J)(q),++n){w=B.b.u(q[n])
if(B.b.S(w,":::")){o=w!==":::"
continue}if(o)continue
if(w.length===0||B.b.S(w,"![")||B.b.S(w,"|")||w==="---"||w==="***"||B.b.S(w,"Foto:")||B.b.S(w,"Fonte:")||B.b.S(w,"Legenda:")||B.b.S(w,"Figura"))continue
v=A.W("^#{1,6}\\s+",!0,!1,!1,!1)
v=A.h9(w,v,"",0)
u=A.W("^[-*\u2022]\\s+",!0,!1,!1,!1)
v=A.h9(v,u,"",0)
u=A.W("^\\d+[.)]\\s+",!0,!1,!1,!1)
v=A.h9(v,u,"",0)
u=A.W("^>\\s?",!0,!1,!1,!1)
for(v=C.dZy(A.h9(v,u,"",0)),u=v.length,t=0;t<v.length;v.length===u||(0,A.J)(v),++t){s=C.eC0(v[t])
if(s.length!==0)r.push(s)}o=!1}return r},
ewD(d,e,f){var w,v,u,t,s,r,q
if(d.length===0)return-1
w=e==null?null:B.m.ai(e.a,1000)
if(w==null)w=0
if(w<=0)return 0
v=B.l.Z(B.m.ai(f.a,1000)/w,0,0.999999)
u=A.a([],x.X)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.J)(d),++s)u.push(d[s].length+12)
r=v*B.c.cq(u,0,new C.dtR())
for(t=u.length,q=0;q<t;++q){r-=u[q]
if(r<0)return q}return d.length-1},
aX1(d){var w,v,u,t,s,r,q,p,o,n,m={},l=A.aa(d,"\r\n","\n").split("\n"),k=x.s,j=A.a([],k)
for(w=0;v=l.length,w<v;){u=l[w]
t=B.b.u(u)
if(t.length===0){++w
continue}if(B.b.S(t,":::")&&t!==":::"){s=A.a([u],k);++w
for(;;){u=w<v
if(!(u&&B.b.u(l[w])!==":::"))break
s.push(l[w]);++w}if(u){s.push(l[w]);++w}j.push(B.c.a3(s,"\n"))
continue}if(B.b.S(t,"|")){s=A.a([],k)
for(;;){if(!(w<v&&B.b.S(B.b.u(l[w]),"|")))break
s.push(l[w]);++w}j.push(B.c.a3(s,"\n"))
continue}j.push(u);++w}r=new C.dwi()
q=A.a([],k)
m.a=A.a([],k)
m.b=0
p=new C.dwh(m,q)
for(k=j.length,o=0;o<j.length;j.length===k||(0,A.J)(j),++o){s=j[o]
v=A.W("^#{1,6}\\s",!0,!1,!1,!1)
u=B.b.u(s)
if(v.b.test(u)&&m.b>300)p.$0()
n=r.$1(s)
v=m.b
if(v>0&&v+n>900)p.$0()
m.a.push(s)
m.b+=n}p.$0()
return q},
eyk(d,e){var w,v,u
if(d.length===0||e<0)return 0
for(w=0,v=0;u=d.length,v<u;++v){w+=C.dxO(d[v]).length
if(e<w)return v}return u-1},
dtQ(d,e){var w=null
return new A.ns(A.pE(d),B.b0,B.x,e,B.b_,w,w,A.q(B.x,D.a2B,B.h,B.f8,w,w,w,w,w,w,w,w,w,w),w)},
eko(d,e,f,g,h,i,j){return new C.rY(d,e,f,g,h,i,j)},
ekp(d){var w=J.R(d),v=w.h(d,"id"),u=C.a1I(w.h(d,"titulo")),t=C.a1I(w.h(d,"resumo")),s=C.evx(w.h(d,"id"),C.a1I(w.h(d,"imagem_url"))),r=C.a1I(w.h(d,"categoria")),q=C.a1I(w.h(d,"tempo_leitura_min")),p=w.h(d,"id")
return new C.rY(v,u,t,s,r,q,C.dXd(C.a1I(w.h(d,"audio_url")),p))},
dEv(d){var w=A.a([D.axY],x.k)
B.c.v(w,$.dII())
B.c.v(w,new A.Y(d,new C.dkc(),A.a0(d).i("Y<1>")))
return w},
efQ(){return new C.IF(null)},
ejg(d){var w=null
return A.h1(A.h1(A.h1(A.h1(d,A.W("\\*\\*([^\\*\\n]+?)\\s+\\*\\*",!0,!1,!1,!1),new C.cda(),w),A.W("\\*\\*([^\\*\\n]+?)\\*\\*(?=[a-zA-Z0-9\xc0-\xff])",!0,!1,!1,!1),new C.cdb(),w),A.W("(^|[^\\*])\\*([^\\*\\n]+?)\\s+\\*(?!\\*)",!0,!1,!1,!1),new C.cdc(),w),A.W("[ \\t]+([.,;:!?])",!0,!1,!1,!1),new C.cdd(),w)},
dyr:function dyr(){},
dyo:function dyo(){},
dtR:function dtR(){},
dwi:function dwi(){},
dwh:function dwh(d,e){this.a=d
this.b=e},
rY:function rY(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dkc:function dkc(){},
IF:function IF(d){this.a=d},
aR9:function aR9(d,e,f){var _=this
_.d=d
_.e=e
_.f=!0
_.w=_.r=!1
_.x=""
_.y=f
_.z="todas"
_.c=_.a=null},
cG4:function cG4(d,e){this.a=d
this.b=e},
cG5:function cG5(){},
cG6:function cG6(){},
cG7:function cG7(d,e){this.a=d
this.b=e},
cG8:function cG8(d){this.a=d},
cGf:function cGf(d,e){this.a=d
this.b=e},
cG2:function cG2(){},
cG3:function cG3(d){this.a=d},
cGj:function cGj(d){this.a=d},
cGi:function cGi(d,e){this.a=d
this.b=e},
cGk:function cGk(d){this.a=d},
cGl:function cGl(d){this.a=d},
cGh:function cGh(d){this.a=d},
cGm:function cGm(d){this.a=d},
cGn:function cGn(d,e){this.a=d
this.b=e},
cGg:function cGg(d,e){this.a=d
this.b=e},
cGo:function cGo(){},
cGp:function cGp(d,e){this.a=d
this.b=e},
cGr:function cGr(){},
cGq:function cGq(d,e){this.a=d
this.b=e},
cGa:function cGa(d){this.a=d},
cGb:function cGb(d,e){this.a=d
this.b=e},
cG9:function cG9(d,e){this.a=d
this.b=e},
cGd:function cGd(){},
cGc:function cGc(d,e,f){this.a=d
this.b=e
this.c=f},
cGe:function cGe(d,e){this.a=d
this.b=e},
QY:function QY(d,e){this.c=d
this.a=e},
aff:function aff(d,e,f,g,h){var _=this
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
c3L:function c3L(d){this.a=d},
c3K:function c3K(d,e){this.a=d
this.b=e},
c3M:function c3M(d){this.a=d},
c3J:function c3J(d){this.a=d},
c3E:function c3E(d){this.a=d},
c3G:function c3G(){},
c3u:function c3u(d,e){this.a=d
this.b=e},
c3A:function c3A(d){this.a=d},
c3B:function c3B(d){this.a=d},
c3z:function c3z(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c3y:function c3y(){},
c3v:function c3v(d,e){this.a=d
this.b=e},
c3C:function c3C(d,e){this.a=d
this.b=e},
c3g:function c3g(d){this.a=d},
c3f:function c3f(d){this.a=d},
c3e:function c3e(d,e,f){this.a=d
this.b=e
this.c=f},
c3d:function c3d(){},
c3o:function c3o(d,e){this.a=d
this.b=e},
c3n:function c3n(d,e){this.a=d
this.b=e},
c3k:function c3k(){},
c3j:function c3j(d){this.a=d},
c3l:function c3l(d,e,f){this.a=d
this.b=e
this.c=f},
c3i:function c3i(){},
c3m:function c3m(d,e,f){this.a=d
this.b=e
this.c=f},
c3h:function c3h(){},
c3D:function c3D(d){this.a=d},
c3w:function c3w(d){this.a=d},
c3x:function c3x(d){this.a=d},
c3q:function c3q(d){this.a=d},
c3r:function c3r(d){this.a=d},
c3s:function c3s(d,e){this.a=d
this.b=e},
c3p:function c3p(d){this.a=d},
c3t:function c3t(d){this.a=d},
c3F:function c3F(d){this.a=d},
c3H:function c3H(d,e){this.a=d
this.b=e},
c3I:function c3I(d){this.a=d},
a5J:function a5J(d,e){this.c=d
this.a=e},
aId:function aId(d,e){var _=this
_.d=$
_.ce$=d
_.au$=e
_.c=_.a=null},
c24:function c24(d){this.a=d},
aIe:function aIe(d,e,f){this.b=d
this.c=e
this.a=f},
a6e:function a6e(d,e){this.c=d
this.a=e},
aBR:function aBR(d,e,f){this.c=d
this.d=e
this.a=f},
bFl:function bFl(d){this.a=d},
a7g:function a7g(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aKw:function aKw(){this.d=0
this.c=this.a=null},
cda:function cda(){},
cdb:function cdb(){},
cdc:function cdc(){},
cdd:function cdd(){},
cd8:function cd8(d,e){this.a=d
this.b=e},
cd9:function cd9(d,e){this.a=d
this.b=e},
cd7:function cd7(){},
cd0:function cd0(d){this.a=d},
cd6:function cd6(d,e,f){this.a=d
this.b=e
this.c=f},
cd1:function cd1(){},
cd2:function cd2(d,e,f){this.a=d
this.b=e
this.c=f},
cd4:function cd4(){},
cd3:function cd3(d,e){this.a=d
this.b=e},
cd5:function cd5(d,e){this.a=d
this.b=e},
amL:function amL(){},
eC4(d){var w,v
for(w=0;w<5;++w){v=D.ac5[w]
if(v.akh(d))return v}return D.aw0},
JH:function JH(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bNm:function bNm(d){this.a=d},
a1M(d){var w,v
for(w=0;w<5;++w){v=D.a9i[w]
if(v.a===A.n(d))return v}return null},
FW:function FW(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.e=g
_.f=h}},D,X,Y,Z,L,F,A_,M,A0,N,A1,E,A2,A3,A4,A5,A6,G,A7,A8,O,A9,Aa,Ab,Ac,Ad,Ae,Af,Ag,Ah,Ai,Aj,P,H,Ak,I,Al,Am,An,Ao,Ap,Aq,Ar,As,Q,At,K,R,Au
J=c[1]
A=c[0]
B=c[2]
S=c[499]
T=c[375]
U=c[492]
V=c[254]
W=c[506]
C=a.updateHolder(c[20],C)
D=c[484]
X=c[113]
Y=c[290]
Z=c[430]
L=c[493]
F=c[272]
A_=c[485]
M=c[346]
A0=c[323]
N=c[488]
A1=c[411]
E=c[233]
A2=c[395]
A3=c[489]
A4=c[364]
A5=c[463]
A6=c[337]
G=c[179]
A7=c[439]
A8=c[157]
O=c[491]
A9=c[490]
Aa=c[336]
Ab=c[501]
Ac=c[503]
Ad=c[496]
Ae=c[505]
Af=c[497]
Ag=c[500]
Ah=c[502]
Ai=c[498]
Aj=c[486]
P=c[312]
H=c[235]
Ak=c[229]
I=c[239]
Al=c[199]
Am=c[382]
An=c[159]
Ao=c[504]
Ap=c[283]
Aq=c[495]
Ar=c[468]
As=c[487]
Q=c[494]
At=c[180]
K=c[84]
R=c[221]
Au=c[215]
C.rY.prototype={
aC(){var w=this
return A.a4(["id",w.a,"titulo",w.b,"resumo",w.c,"imagem_url",w.d,"categoria",w.e,"tempo_leitura_min",w.f,"audio_url",w.r],x.N,x.z)}}
C.IF.prototype={
M(){var w=A.a([D.axY],x.k)
B.c.v(w,$.dII())
return new C.aR9(w,A.ay(x.N),new A.cR(B.bj,$.aF()))}}
C.aR9.prototype={
a0(){this.a6()
this.AV()},
p(){var w=this.y
w.a5$=$.aF()
w.a_$=0
this.a7()},
AV(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$AV=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bk(),$async$AV)
case 6:r=e
k=r.fu("blog_lidos_v1")
if(k==null)k=A.a([],x.s)
s.e=A.fU(k,A.a0(k).c)
q=A.bm(J.x(r.a,"blog_home_cache_v4"))
if(q!=null&&q.length!==0&&s.c!=null)s.l(new C.cG4(s,q))
u=1
w=5
break
case 3:u=2
g=t.pop()
p=A.a1(g)
o=A.an(g)
w=5
break
case 2:w=1
break
case 5:u=8
k=$.bb().b
k===$&&A.f()
w=11
return A.b(k.a1("blog_edicao_posts").aI(0,"id, titulo, resumo, imagem_url, categoria, tempo_leitura_min, audio_url").ac("publicado",!0).cf(0,"data_publicacao",!1).bR(1000).aJ(0,B.bk),$async$AV)
case 11:n=e
k=J.dp(n,x.P)
k=new A.a8(k,C.dWe(),A.N(k).i("a8<aU.E,rY>")).bC(0,new C.cG5())
i=A.G(k,k.$ti.i("M.E"))
m=i
w=12
return A.b(A.bk(),$async$AV)
case 12:l=e
k=m
h=A.a0(k).i("a8<1,U<c,@>>")
k=A.G(new A.a8(k,new C.cG6(),h),h.i("as.E"))
w=13
return A.b(l.aQ("String","blog_home_cache_v4",B.X.bp(k,null)),$async$AV)
case 13:if(s.c!=null)s.l(new C.cG7(s,m))
u=1
w=10
break
case 8:u=7
f=t.pop()
if(s.c!=null)s.l(new C.cG8(s))
w=10
break
case 7:w=1
break
case 10:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$AV,v)},
gauI(){var w,v,u,t,s=A.ay(x.N)
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u].e
if(t.length!==0)s.E(0,t)}w=A.G(s,s.$ti.c)
B.c.eL(w)
return w},
gbbk(){var w=B.b.u(this.x),v=this.d,u=A.a0(v).i("Y<1>")
w=A.G(new A.Y(v,new C.cGf(this,w.toLowerCase()),u),u.i("M.E"))
return w},
Ml(d){return this.b6O(d)},
b6O(d){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$Ml=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t.e.E(0,A.n(d.a))
w=3
return A.b(A.bk(),$async$Ml)
case 3:s=f
r=t.e
r=A.G(r,A.N(r).c)
w=4
return A.b(s.aQ("StringList","blog_lidos_v1",r),$async$Ml)
case 4:if(t.c==null){w=1
break}t.l(new C.cG2())
r=t.c
r.toString
A.d6(B.w,null,new C.cG3(d),null,r,!0,!0,!0,B.pj,null,!1,!1,x.H)
case 1:return A.j(u,v)}})
return A.k($async$Ml,v)},
A(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="PlayfairDisplay",h=x.w,g=A.af(a6,B.Z,h).w.a.a>=1024,f=g?32:16,e=g?0:A.af(a6,B.bz,h).w.r.b,d=g?225:250+e,a0=k.gbbk(),a1=g?d:d-32,a2=A.a3F(D.f0X,k.y,B.o,j,D.f0K,new C.cGj(k),j,"Digite artigo, tema ou palavra-chave\u2026","Busque rapidamente por n\xfamero do artigo, sigla do c\xf3digo ou palavra-chave","Tudo do Direito, em segundos"),a3=A.cW(0,new A.nE(A.dS("assets/images/blog/blog-filosofo-roxo.webp",D.U9,j,j,j,j,j,!1,B.b_,B.b0,!0,j,j,j,j,j),D.U9,j),j),a4=x.W,a5=A.cW(0,new A.cM(new A.u(j,j,j,j,j,new A.b1(B.b8,B.aW,B.T,A.a([B.B.j(0.85),B.B.j(0.25),B.B.j(0.1)],a4),A_.r_,j),B.k),B.aS,j,j),j)
a4=A.cW(0,new A.cM(new A.u(j,j,j,j,j,new A.b1(B.ac,B.aP,B.T,A.a([B.f8.j(0.85),B.H,B.H],a4),j,j),B.k),B.aS,j,j),j)
w=x.p
v=A.a([],w)
if(!g)v.push(A.cx(j,A.q(j,Aj.oQ,B.h,j,j,new A.u(B.B.j(0.4),j,A.ab(B.f.j(0.1),1),j,j,j,B.ad),j,48,j,j,j,j,j,48),B.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new C.cGk(a6),j,j,j,j,j,j,j,j,j,j,!1,B.aF))
else v.push(A0.mB)
u=k.w?B.o:B.B.j(0.4)
v.push(A.cx(j,A.q(j,D.bpv,B.h,j,j,new A.u(u,j,A.ab(k.w?B.o:B.f.j(0.1),1),j,j,j,B.ad),j,48,j,j,j,j,j,48),B.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new C.cGl(k),j,j,j,j,j,j,j,j,j,j,!1,B.aF))
v=A.bj(j,A.K(v,B.j,j,B.ec,B.e,0,j,j),j,j,16,16,e+20,j)
u=g?40:20
t=g?40:20
s=A.d("Blog Jur\xeddico",j,j,j,j,j,A.ad(j,j,B.f,j,B.ab,j,j,j,i,j,j,g?34:26,B.bw,j,B.F,j,1.05,!0,j,-0.4,j,j,j,j,j,j),j,j,j)
r=A.q(j,j,B.h,j,j,new A.u(B.f.j(0.4),j,j,A.p(999),j,j,B.k),j,34,j,j,j,j,j,2)
q=A.ad(j,j,B.f.j(0.9),j,B.ab,j,j,j,i,j,j,12,B.bw,j,j,j,1.25,!0,j,j,j,j,j,j,j,j)
t=A.a([new E.di(new A.aO(B.U,j,B.a1,B.r,A.a([new A.B(new A.O(0,a1,0,0),a2,j),A.bj(j,A.q(j,new A.aO(B.U,j,B.a1,B.r,A.a([a3,a5,a4,D.dog,Am.rs,v,A.bj(36,A.w(A.a([s,B.Y,new A.bd(B.o3,A.K(A.a([r,B.ai,A.Z(A.Ak(B.cf,j,j,j,B.eh,j,j,!0,j,A.bu(A.a([D.dOf,A.bu(j,j,j,j,j,j,j,j,j,D.avm,""+k.gauI().length+" trilhas"),D.dOI,A.bu(j,j,j,j,j,j,j,j,j,D.avm,""+k.d.length+" artigos"),D.dNM],x.R),j,j,j,j,j,j,j,j,q,j),B.ah,j,j,B.b2,B.bO),1)],w),B.j,j,B.d,B.e,0,j,j),j)],w),B.n,j,B.d,B.e,0,B.i),j,j,u,t,j,j)],w),j),B.V,j,j,A5.wK,j,d,j,j,j,j,j,j),j,j,0,0,0,j)],w),j),j)],w)
if(k.w){a1=A.p(16)
a2=A.ab(B.o.j(0.3),1)
t.push(new E.di(new A.B(new A.O(f,16,f,0),A.q(j,A.w(A.a([D.dDI,B.N,A.d("Artigos profundos, did\xe1ticos e sem juridiqu\xeas, divididos em trilhas fundamentais. Cada trilha re\xfane artigos com tabelas comparativas, exemplos pr\xe1ticos e an\xe1lises dos bastidores do poder.",j,j,j,j,j,A.ad(j,j,B.f.j(0.65),j,j,j,j,j,j,j,j,12,j,j,j,j,1.55,!0,j,j,j,j,j,j,j,j),j,j,j)],w),B.n,j,B.d,B.e,0,B.i),B.h,j,j,new A.u(B.w,j,a2,a1,j,j,B.k),j,j,j,j,B.ae,j,j,j),j),j))}if(k.d.length!==0&&k.x.length===0)for(p=0;p<5;++p){o=D.ac5[p]
if(B.c.aT(k.d,new C.cGm(o)))t.push(new E.di(k.be9(o,f),j))}a1=A.a([],w)
a2=A.a([T.Qp,D.dvN,D.dqi],x.L)
for(a3=k.gauI(),a4=a3.length,p=0;p<a3.length;a3.length===a4||(0,A.J)(a3),++p){n=a3[p]
a2.push(new A.V(n,n))}a3=a2.length
p=0
for(;p<a2.length;a2.length===a3||(0,A.J)(a2),++p){m=a2[p]
a4=m.a
a5=k.z===a4?B.o:B.q_
v=new A.ao(999,999)
l=new A.ar(B.f.j(0.1),1,B.A,-1)
a4=k.z===a4?B.f:B.a0
a1.push(new A.B(A4.ic,A.cx(j,A.q(j,A.d(m.b,j,j,j,j,j,new A.o(!0,a4,j,j,j,j,12.5,B.F,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j),B.h,j,j,new A.u(a5,j,new A.bi(l,l,l,l),new A.az(v,v,v,v),j,j,B.k),j,j,j,j,B.ue,j,j,j),B.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new C.cGn(k,m),j,j,j,j,j,j,j,j,j,j,!1,B.aF),j))}t.push(new E.di(new A.B(new A.O(f,24,f,0),A.w(A.a([A.dE(A.K(a1,B.j,j,B.d,B.e,0,j,j),j,B.E,j,j,j,j,!1,B.G),B.aG],w),B.n,j,B.d,B.e,0,B.i),j),j))
if(k.f&&k.d.length===0)t.push(new A.iT(new A.O(f,0,f,110),new A.qq(new A.oj(new C.cGo(),3,!0,!0,!0,0,A.wo(),j),j),j))
else{a1=a0.length
if(a1===0)t.push(D.dK9)
else if(g){if(a1>60)a1=60
h=A.af(a6,B.Z,h).w
a2=A.cC(a6,B.bL)
a2=a2==null?j:a2.gc0()
t.push(new A.iT(new A.O(f,0,f,110),An.aB_(!0,!0,new A.kW(3,14,14,1,C.dVX((a2==null?B.b2:a2).aV(0,1),(h.a.a-f*2-28)/3)),new C.cGp(k,a0),a1),j))}else{h=a1>60?60:a1
t.push(new A.iT(new A.O(f,0,f,110),At.Ik(new C.cGq(k,a0),h,j,new C.cGr()),j))}}return A.q(j,E.nW(j,B.r,j,B.E,B.bM,j,j,!1,j,j,B.C,t),B.h,B.R,j,j,j,j,j,j,j,j,j,j)},
be9(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.d,i=A.a0(j).i("Y<1>"),h=A.G(new A.Y(j,new C.cGa(d),i),i.i("M.E"))
if(h.length===0)return B.bg
j=d.a
w=j==="casos-juridicos"?248:228
i=d.e
v=A.a([i.j(0.92),As.XE],x.W)
u=A.ab(d.f.j(0.45),1)
t=A.p(20)
s=A.a([new A.bx(0,B.at,i.j(0.35),B.ho,22)],x.V)
r=B.B.j(0.32)
q=A.ab(B.f.j(0.35),1)
p=A.p(16)
p=A.q(k,A.al(d.d,B.f,k,k,k,28),B.h,k,k,new A.u(r,k,q,p,k,k,B.k),k,52,k,k,k,k,k,52)
q=x.p
r=A.Z(A.w(A.a([A.d(d.b,k,k,k,k,k,D.dY0,k,k,k),B.cd,A.d(d.c,k,k,k,k,k,A.ad(k,k,B.f.j(0.82),k,k,k,k,k,k,k,k,12,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k)],q),B.n,k,B.d,B.e,0,B.i),1)
o=A.p(999)
n=h.length
m=n===1?"artigo":"artigos"
v=A.q(k,A.K(A.a([p,B.ck,r,B.ai,A.cx(k,A.q(k,A.d(""+n+" "+m,k,k,k,k,k,A.ad(k,k,i,k,k,k,k,k,k,k,k,11.5,k,k,B.a4,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),B.h,k,k,new A.u(B.f,k,k,o,k,k,B.k),k,k,k,k,B.kO,k,k,k),B.E,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.cGb(l,h),k,k,k,k,k,k,k,k,k,k,!1,B.aF)],q),B.j,k,B.d,B.e,0,k,k),B.h,k,k,new A.u(k,k,u,t,s,new A.b1(B.aX,B.ba,B.T,v,k,k),B.k),k,k,k,k,B.ae,k,k,k)
s=l.c
s.toString
s=A.cC(s,B.bL)
i=s==null?k:s.gc0()
return A.w(A.a([new A.B(new A.O(e,24,e,0),v,k),B.ag,new A.ac(k,C.dVX((i==null?B.b2:i).aV(0,1),w),I.hh(!0,k,k,new C.cGc(l,h,w),A.ce(h,0,A.cS(10,"count",x.u),A.a0(h).c).gD(0),k,new A.O(e,0,0,0),k,B.t6,B.G,new C.cGd(),!1),k)],q),B.n,new A.F("carrossel-blog-"+j,x.O),B.d,B.e,0,B.i)},
auH(d,e,f){var w,v,u,t,s,r,q=null,p=d.e,o=C.eC4(p),n=o.a==="casos-juridicos",m=A.p(20),l=n?o.e.j(0.85):B.f.j(0.1)
l=A.ab(l,n?1.6:1)
w=n?A.a([new A.bx(0,B.at,o.e.j(0.38),B.ho,22)],x.V):q
v=x.p
u=A.a([],v)
t=d.d
if(t.length!==0)u.push(C.dtQ(t,720))
else u.push(A.q(q,q,B.h,D.XS,q,q,q,q,q,q,q,q,q,q))
if(n)B.c.v(u,A.a([A.cW(0,new A.cM(new A.u(q,q,q,q,q,new A.b1(B.aW,B.b8,B.T,A.a([B.H,B.B.j(0.18),D.XS.j(0.88)],x.W),B.dx,q),B.k),B.aS,q,q),q),A.bj(12,A.mm(-0.04,A.q(q,D.efh,B.h,q,q,new A.u(B.cH,q,q,A.p(4),A.a([new A.bx(0,B.at,B.B.j(0.45),B.le,8)],x.V),q,B.k),q,q,q,q,Aa.k7,q,q,q)),q,q,12,q,q,q)],v))
if(f!=null){t=B.cH.j(0.9)
s=A.ab(B.c4.j(0.4),1)
r=A.p(999)
u.push(A.bj(q,A.q(B.x,A.d(A.n(f),q,q,q,q,q,D.dRf,q,q,q),B.h,q,D.aFK,new A.u(t,q,s,r,q,q,B.k),q,q,q,q,N.hi,q,q,q),q,q,10,q,10,q))}if(this.e.k(0,A.n(d.a)))u.push(A.bj(q,A.q(q,D.e5C,B.h,q,q,new A.u(B.o,q,q,A.p(999),q,q,B.k),q,q,q,q,N.hi,q,q,q),q,q,q,10,10,q))
t=A.a([],v)
if(p.length!==0)t.push(A.d(p.toUpperCase(),q,1,B.v,q,q,A.ad(q,q,o.f,q,q,q,q,q,q,q,q,10,q,q,B.I,q,q,!0,q,1.2,q,q,q,q,q,q),q,q,q))
t.push(B.al)
t.push(A.d(C.eC5(d.b),q,2,B.v,q,q,D.e0r,q,q,q))
p=d.c
if(p.length!==0)B.c.v(t,A.a([B.al,A.d(p,q,2,B.v,q,q,A.ad(q,q,B.f.j(0.6),q,q,q,q,q,q,q,q,12.5,q,q,q,q,1.45,!0,q,q,q,q,q,q,q,q),q,q,q)],v))
t.push(B.y)
p=A.a([],v)
s=d.f
if(s.length!==0)B.c.v(p,A.a([D.bnB,A6.kj,new A.bQ(1,B.am,A.d(s+" min",q,1,B.v,q,q,D.dY9,q,q,q),q)],v))
p.push(B.bB)
if(d.r.length!==0)B.c.v(p,A.a([D.bqb,B.Q],v))
p.push(D.b7A)
p.push(D.bpS)
t.push(A.K(p,B.j,q,B.d,B.e,0,q,q))
return A.cx(q,A.q(q,A.w(A.a([new H.iL(1.7777777777777777,new A.aO(B.U,q,B.c6,B.r,u,q),q),new A.B(B.ae,A.w(t,B.n,q,B.d,B.e,0,B.i),q)],v),B.n,q,B.d,B.e,0,B.i),B.V,q,q,new A.u(B.w,q,l,m,w,q,B.k),q,q,q,q,q,q,q,e),B.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new C.cGe(this,d),q,q,q,q,q,q,q,q,q,q,!1,B.aF)},
auG(d){return this.auH(d,null,null)}}
C.QY.prototype={
M(){return new C.aff(A.oH(),new A.c1(null,x.A),A.Hq(0,1),A.oH(),B.u)}}
C.aff.prototype={
a0(){var w,v=this
v.a6()
if(A.n(v.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a1M(v.a.c.a)!=null){w=C.a1M(v.a.c.a)
w=w==null?null:w.f
v.d=w==null?y.c:w
v.e=!1}v.HH()
w=v.f
v.y=w.ga7P().cM(new C.c3L(v))
w=w.a8
v.z=new A.dP(w,w.$ti.i("dP<1>")).cM(new C.c3M(v))
v.Y2()
v.G6()},
p(){var w=this,v=w.y
if(v!=null)v.T(0)
v=w.z
if(v!=null)v.T(0)
w.as.p()
w.at.p()
w.f.p()
w.a7()},
bGn(){$.aM.p1$.push(new C.c3E(this))},
HH(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$HH=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.ax){w=1
break}t=4
o=r.at
w=7
return A.b(o.a9Z(A.EA().ah("assets/assets/audio/blog/transicao-pagina.mp3").n(0),!1),$async$HH)
case 7:w=8
return A.b(o.h9(0.32),$async$HH)
case 8:r.ax=!0
t=2
w=6
break
case 4:t=3
m=s.pop()
q=A.a1(m)
p=A.an(m)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$HH,v)},
Io(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Io=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.HH(),$async$Io)
case 3:if(!r.ax){w=1
break}t=5
o=r.at
w=8
return A.b(o.fW(0,B.a5),$async$Io)
case 8:w=9
return A.b(o.h9(0.32),$async$Io)
case 9:o.dX(0).bZ(new C.c3G())
t=2
w=7
break
case 5:t=4
m=s.pop()
q=A.a1(m)
p=A.an(m)
w=7
break
case 4:w=2
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Io,v)},
Pm(d){var w,v,u=this,t=B.m.Z(d,0,1+(u.e?B.u:C.aX1(u.d)).length-1)
if(t===u.ay||u.as.f.length===0)return
w=u.c
w.toString
v=u.as
if(A.af(w,B.aV,x.w).w.ax)v.a6x(t)
else v.CD(t,B.aN,B.lY)},
b9w(d){var w=this
if(d===w.ay)return
w.l(new C.c3u(w,d))
w.Io()},
asW(d){var w,v,u=this,t=A.n(u.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a1M(u.a.c.a)!=null?2:1
if(d<t)w=0
else{v=u.e?B.u:C.aX1(u.d)
w=1+C.eyk(v,d-t)}if(w!==u.ay)u.Pm(w)
else u.bGn()},
b9q(d){var w,v,u,t=this
if(d instanceof A.pc){t.ch=0
return!1}if(d instanceof A.vu){t.ch=t.ch+d.e
w=new A.aQ(Date.now(),0,!1)
v=t.CW
u=v==null||w.dd(v).a>65e4
if(u&&t.ch>48){t.CW=w
t.ch=0
t.Pm(t.ay+1)}else if(u&&t.ch<-48){t.CW=w
t.ch=0
t.Pm(t.ay-1)}}return!1},
Y2(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Y2=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(A.n(r.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a1M(r.a.c.a)!=null){n=C.a1M(r.a.c.a)
n=n==null?null:n.f
r.d=n==null?y.c:n
if(r.c!=null)r.l(new C.c3A(r))
w=1
break}t=4
n=$.bb().b
n===$&&A.f()
n=n.a1("blog_edicao_posts").aI(0,"conteudo_md")
m=r.a.c.a
w=7
return A.b(n.ac("id",m==null?A.S7(m):m).f9().aJ(0,B.bk),$async$Y2)
case 7:q=e
n=q
r.d=C.a1I(n==null?null:J.x(n,"conteudo_md"))
t=2
w=6
break
case 4:t=3
k=s.pop()
p=A.a1(k)
o=A.an(k)
w=6
break
case 3:w=2
break
case 6:if(r.c!=null)r.l(new C.c3B(r))
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Y2,v)},
BK(d){return this.bwX(d)},
bwX(d){var w=0,v=A.l(x.P),u,t,s,r,q,p
var $async$BK=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.b(K.aoE(d),$async$BK)
case 3:p=f
if(p==null||p.length===0){u=A.I(x.N,x.z)
w=1
break}try{t=B.X.bz(0,p,null)
s=x.N
r=x.z
s=x.f.b(t)?A.c5(t,s,r):A.I(s,r)
u=s
w=1
break}catch(o){u=A.I(x.N,x.z)
w=1
break}case 1:return A.j(u,v)}})
return A.k($async$BK,v)},
G6(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$G6=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(R.my("blog_favoritos_v1",null,null),$async$G6)
case 2:t=e
w=3
return A.b(u.BK("blog_avaliacoes_v1"),$async$G6)
case 3:s=e
w=4
return A.b(u.BK("blog_comentarios_v1"),$async$G6)
case 4:r=e
if(u.c!=null)u.l(new C.c3z(u,t,s,r))
return A.j(null,v)}})
return A.k($async$G6,v)},
N2(d){return this.baK(d)},
baK(d){var w=0,v=A.l(x.H),u=this,t
var $async$N2=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.BK("blog_avaliacoes_v1"),$async$N2)
case 2:t=f
J.bq(t,A.n(u.a.c.a),B.m.Z(d,1,5))
w=3
return A.b(K.Sx("blog_avaliacoes_v1",B.X.bp(t,null)),$async$N2)
case 3:if(u.c!=null)u.l(new C.c3v(u,d))
return A.j(null,v)}})
return A.k($async$N2,v)},
Gb(d){return this.bfT(d)},
bfT(d){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$Gb=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=B.b.u(d)
if(q.length===0){w=1
break}w=3
return A.b(t.BK("blog_comentarios_v1"),$async$Gb)
case 3:s=f
r=A.G(t.db,x.N)
r.push(q)
J.bq(s,A.n(t.a.c.a),r)
w=4
return A.b(K.Sx("blog_comentarios_v1",B.X.bp(s,null)),$async$Gb)
case 4:if(t.c!=null)t.l(new C.c3C(t,r))
case 1:return A.j(u,v)}})
return A.k($async$Gb,v)},
b5O(){var w=this.c
w.toString
A.d6(B.q_,null,new C.c3g(this),null,w,!0,!0,!1,B.pj,null,!1,!1,x.H)},
bbg(){var w=new A.cR(B.bj,$.aF()),v=this.c
v.toString
A.d6(B.q_,null,new C.c3o(this,w),null,v,!0,!0,!0,B.pj,null,!1,!1,x.H).fk(w.gec())},
N3(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$N3=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=J
w=2
return A.b(R.my("blog_favoritos_v1",null,null),$async$N3)
case 2:t=q.qT(e)
s=u.cx
r=u.a
if(s)t.H(0,A.n(r.c.a))
else t.E(0,A.n(r.c.a))
s=A.G(t,A.N(t).c)
w=3
return A.b(Au.yE("blog_favoritos_v1",s,null,null),$async$N3)
case 3:if(u.c!=null){u.l(new C.c3D(u))
s=u.c.X(x.q).f
s.ap(A.c6(null,null,null,null,null,B.r,null,A.d(u.cx?"Artigo favoritado.":"Artigo removido dos favoritos.",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))}return A.j(null,v)}})
return A.k($async$N3,v)},
bbi(){var w=$.qS(),v=this.a.c,u=v.b
return w.hk(0,Ak.rG(null,null,u,u+"\n\n"+v.c))},
Y6(d,e,f,g){var w=null,v=A.p(999),u=A.al(d,g?B.c4:B.f,w,w,w,23),t=g?B.I:B.a_
return A.pk(A.au(!1,v,!0,new A.ac(w,58,A.w(A.a([u,B.cd,A.dF(B.x,A.d(e,w,1,w,w,w,A.ad(w,w,g?B.c4:B.f,w,w,w,w,w,w,w,w,11,w,w,t,w,1.1,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,B.b4)],x.p),B.j,w,B.ak,B.e,0,B.i),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),e)},
bbv(d,e,f){return this.Y6(d,e,f,!1)},
av1(d,e,f,g,h){var w=null,v=e?B.o:B.o.j(0.35),u=e?8:0,t=B.o.j(0.5),s=e?d:w
return A.pk(A.aR(!1,B.D,!0,w,A.au(!1,w,!0,new A.ac(46,46,A.al(g,B.f.j(e?1:0.45),w,w,w,22),w),B.au,!0,w,w,w,w,f,w,w,w,w,w,w,s,w,w,w,w,w,w,w),B.h,v,u,w,t,B.au,w,w,B.O),h)},
bbC(){var w=this,v=w.av1(new C.c3w(w),w.ay>0,D.f5r,A3.uu,"Voltar tela"),u=w.ay
return A.w(A.a([v,B.Y,w.av1(new C.c3x(w),u<1+(w.e?B.u:C.aX1(w.d)).length-1,D.f6Q,A9.qD,"Descer tela")],x.p),B.j,null,B.d,B.J,0,B.i)},
rv(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$rv=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=r.r?3:4
break
case 3:++r.dx
w=5
return A.b(r.f.da(0),$async$rv)
case 5:if(r.c!=null)r.l(new C.c3q(r))
w=1
break
case 4:m=r.a.c
q=C.dXd(m.r,m.a)
if(J.at(q)===0){r.c.X(x.q).f.ap(D.dKK)
w=1
break}p=++r.dx
if(r.c!=null){r.l(new C.c3r(r))
r.asW(r.x)}t=7
w=!r.w?10:11
break
case 10:m=J.FI(q,"assets/")
w=m?12:14
break
case 12:w=15
return A.b(r.f.a9Z(A.EA().ah("assets/"+q).n(0),!1),$async$rv)
case 15:w=13
break
case 14:m=r.f
w=J.FI(q,"assets/")?16:18
break
case 16:w=19
return A.b(m.aXn(q,!1),$async$rv)
case 19:w=17
break
case 18:w=20
return A.b(m.a9Z(q,!1),$async$rv)
case 20:A.a3J(q,!1)
case 17:case 13:r.w=!0
case 11:if(!J.z(p,r.dx)||r.c==null){w=1
break}m=r.f
w=21
return A.b(m.h9(1),$async$rv)
case 21:w=22
return A.b(m.hj(1),$async$rv)
case 22:l=m.k3
w=(l.e.b!==B.bf?l.gB(0):null).a.a===B.mu?23:24
break
case 23:w=25
return A.b(m.fW(0,B.a5),$async$rv)
case 25:case 24:if(!J.z(p,r.dx)||r.c==null){w=1
break}m.dX(0).bZ(new C.c3s(r,p))
t=2
w=9
break
case 7:t=6
j=s.pop()
o=A.a1(j)
n=A.an(j)
m=r.w=!1
if(r.c!=null?J.z(p,r.dx):m){r.l(new C.c3t(r))
r.c.X(x.q).f.ap(D.arW)}w=9
break
case 6:w=2
break
case 9:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$rv,v)},
bKn(){var w,v,u=this,t=null,s=new C.c3F(u),r=x.V,q=A.mm(-0.035,A.q(t,D.ear,B.h,t,t,new A.u(B.cH,t,t,A.p(4),A.a([new A.bx(0,B.at,B.B.j(0.5),B.nw,12)],r),t,B.k),t,t,t,t,B.qq,t,t,t)),p=u.c
p.toString
p=A.af(p,B.Z,x.w).w
w=A.p(6)
r=A.a([new A.bx(0,B.at,B.B.j(0.55),B.rm,24)],r)
v=x.p
return new A.fo(u.gabn(),new A.aO(B.U,t,B.c6,B.r,A.a([new X.a4i(D.b4p,new A.ns(y.h,B.b0,B.x,t,B.b_,t,t,t,t),t),D.aZ3,A.dE(A.w(A.a([q,new A.ac(t,p.a.b*0.24,t,t),A.mm(-0.012,A.q(t,A.w(A.a([D.e7Y,B.y,s.$2(0,A.d(u.a.c.b,t,t,t,t,t,D.dQK,t,t,t)),B.ag,s.$2(1,A.d(u.a.c.c,t,t,t,t,t,D.dU8,t,t,t)),F.bH,D.dDw,B.Y,D.eg8],v),B.n,t,B.d,B.e,0,B.i),B.h,t,t,new A.u(t,t,t,w,r,D.a39,B.k),t,t,t,t,D.b3h,t,t,1/0))],v),B.n,t,B.d,B.e,0,B.i),t,B.E,t,D.b38,B.lF,t,!1,B.C)],v),t),t,x.S)},
bKm(){var w,v,u,t,s,r,q,p=this,o=null
if(A.n(p.a.c.a)==="blog-casos-01-suzane-von-richthofen")w=p.bKn()
else{w=x.p
v=A.a([],w)
u=p.a.c.d
if(u.length!==0)v.push(A.cF(B.jf,new H.iL(1.7777777777777777,C.dtQ(u,1080),o),B.V,o))
u=A.d(p.a.c.e.toUpperCase(),o,o,o,o,o,D.dQV,o,o,o)
t=p.x===0
s=t?p.Q:o
t=t?B.o.j(0.42):B.H
r=A.p(8)
s=A.a([u,B.N,A.q(o,A.d(p.a.c.b,o,o,o,o,o,D.dPx,o,o,o),B.h,o,o,new A.u(t,o,o,r,o,o,B.k),o,o,s,o,O.LC,o,o,o)],w)
u=p.a.c.f
if(u.length!==0)B.c.v(s,A.a([B.Y,A.d(u+" min de leitura",o,o,o,o,o,B.bt,o,o,o)],w))
u=p.a.c.c
if(u.length!==0)B.c.v(s,A.a([F.bH,A.d(u,o,o,o,o,o,A.ad(o,o,B.f.j(0.82),o,o,o,o,o,o,o,o,16,o,o,o,o,1.65,!0,o,o,o,o,o,o,o,o),o,o,o)],w))
s.push(U.vV)
if(p.e)for(q=0;q<6;++q){w=new A.ao(8,8)
s.push(A.q(o,o,B.h,o,o,new A.u(B.f.j(0.07),o,o,new A.az(w,w,w,w),o,o,B.k),o,16,o,V.bp,o,o,o,o))}else{u=C.aX1(p.d)
if(1+u.length>1)s.push(A.K(A.a([D.bo_,B.aQ,A.Z(A.d("Des\xe7a para ler o artigo completo, tela por tela.",o,o,o,o,o,A.ad(o,o,B.f.j(0.75),o,o,o,o,o,o,o,o,13.5,o,o,B.a_,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),1)],w),B.j,o,B.d,B.e,0,o,o))}v.push(new A.B(D.b3z,A.w(s,B.n,o,B.d,B.e,0,B.i),o))
w=new A.fo(p.gabn(),A.dE(A.w(v,B.n,o,B.d,B.e,0,B.i),o,B.E,o,B.W,B.lF,o,!1,B.C),o,x.S)}return w},
bKy(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="blog-casos-01-suzane-von-richthofen"
for(w=0,v=0;v<d;++v)w+=C.dxO(e[v]).length
u=C.dxO(e[d]).length
t=k.x
s=t-(A.n(k.a.c.a)===i?2:1)
r=s>=w&&s<w+u
t=A.n(k.a.c.a)===i?D.aI7:j
q=x.p
p=A.a([],q)
if(A.n(k.a.c.a)===i)p.push(A.cW(0,new C.a5J(d,j),j))
o=k.a.c
o=A.d(o.e.toUpperCase(),j,1,B.v,j,j,A.ad(j,j,A.n(o.a)===i?B.eH:B.c4,j,j,j,j,j,j,j,j,10.5,j,j,B.I,j,j,!0,j,1.3,j,j,j,j,j,j),j,j,j)
n=e[d]
m=A.n(k.a.c.a)
l=r?k.Q:j
p.push(A.dE(A.w(A.a([o,B.al,new C.a7g(n,w,s,l,m===i,j)],q),B.n,j,B.d,B.e,0,B.i),j,B.E,j,D.b3C,B.lF,j,!1,B.C))
return new A.fo(k.gabn(),A.q(j,new A.aO(B.U,j,B.a1,B.r,p,j),B.h,j,j,t,j,j,j,j,j,j,j,j),j,x.S)},
A(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.e?B.u:C.aX1(i.d),f=1+g.length,e=A.af(a3,B.Z,x.w).w,d=A.Wf(!1,B.r,i.as,new C.c3H(i,g),f,D.f0n,i.gb9v(),!0,B.C),a0=B.B.j(0.55),a1=A.ab(B.o.j(0.55),1),a2=A.p(999)
a2=A.bj(h,A.q(h,A.d("Tela "+(i.ay+1)+" de "+f,h,h,h,h,h,D.dWs,h,h,h),B.h,h,h,new A.u(a0,h,a1,a2,h,h,B.k),h,h,D.f1b,h,B.eW,h,h,h),h,h,h,16,52,h)
a1=A.bj(118,i.bbC(),h,h,h,16,h,h)
a0=B.B.j(0.45)
a0=A.bj(h,A.aZ(A.pk(A.aR(!1,B.D,!0,A.p(999),A.au(!1,A.p(999),!0,D.dJx,h,!0,h,h,h,h,D.f3B,h,h,h,h,h,h,new C.c3I(a3),h,h,h,h,h,h,h),B.h,a0,0,h,h,h,h,h,B.O),"Abaixar artigo"),h,h,h),h,h,0,0,10,h)
w=B.w.j(0.97)
v=A.ab(B.o.j(0.45),1)
u=A.p(32)
t=x.V
s=A.a([new A.bx(0,B.at,B.o.j(0.35),B.fQ,34),B.Vd],t)
r=i.cx
q=r?B.cW:B.ca
r=A.Z(i.Y6(q,"Favoritar",i.gbbj(),r),1)
q=i.cy>0
p=q?L.hJ:Q.ju
q=A.Z(i.Y6(p,"Avaliar",i.gb5N(),q),1)
p=i.r
o=p?"Pausar narra\xe7\xe3o":"Ouvir narra\xe7\xe3o"
n=A.p(999)
m=i.gb8P()
l=A.ab(B.w,4)
t=A.a([new A.bx(0,B.at,B.o.j(0.55),B.hT,22)],t)
k=i.r
j=k?B.nj:B.dT
p=A.bj(h,new A.CN(A.q(h,new A.hQ(A.al(j,B.f,new A.F(k,x.l),h,h,34),A2.e8,h,B.aJ,B.aJ,A.Bo(),A.k_(),h),B.h,h,h,new A.u(h,h,l,h,t,D.bVk,B.ad),h,72,h,h,h,h,h,72),p,B.o,72,h),h,h,h,h,-56,h)
t=A.bj(h,A.cx(B.bM,h,B.E,!1,D.f7D,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,m,h,h,h,h,h,h,h,h,h,h,!1,B.aF),116,h,0,0,-56,h)
l=x.p
return new A.ac(h,e.a.b,new A.aO(B.U,h,B.a1,B.r,A.a([d,a2,a1,a0,A.bj(0,new A.c_(B.b8,h,h,new A.bd(B.AQ,A.q(h,A.cj(!0,A.K(A.a([r,q,A.Z(A.pk(A.au(!1,n,!0,new A.ac(92,58,new A.aO(B.x,h,B.a1,B.h,A.a([p,t,A.bj(0,A.d(k?"Pausar":"Ouvir",h,h,h,h,h,D.e0a,h,h,h),h,h,h,h,h,h)],l),h),h),h,!0,h,h,h,h,h,h,h,h,h,h,h,m,h,h,h,h,h,h,h),o),1),A.Z(i.bbv(Aq.m7,"Compartilhar",i.gbbh()),1),A.Z(i.Y6(B.fc,"Comentar",i.gbbf(),i.db.length!==0),1)],l),B.dQ,h,B.d,B.e,0,h,h),B.W,!1),B.h,h,h,new A.u(w,h,v,u,s,h,B.k),h,h,D.f18,B.Cp,B.dG,h,h,h),h),h),h,h,0,0,h,h)],l),h),h)}}
C.a5J.prototype={
M(){return new C.aId(null,null)}}
C.aId.prototype={
gO6(){var w,v=this,u=v.d
if(u===$){w=A.cp(null,B.YV,null,1,null,v)
v.d!==$&&A.ba()
v.d=w
u=w}return u},
b7(){var w,v,u=this
u.bK()
w=u.c
w.toString
if(A.af(w,B.aV,x.w).w.ax)u.gO6().b0(0)
else{w=u.gO6()
v=w.r
if(!(v!=null&&v.a!=null))w.wu(0,!0)}},
p(){this.gO6().p()
this.b32()},
A(d){return new A.ej(!0,A.dq(this.gO6(),new C.c24(this),null,null),null)}}
C.aIe.prototype={
aH(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
$.aG()
w=A.b0()
w.r=B.f8.j(0.045).gB(0)
for(v=a3.a,u=a3.b,t=34;t<v;t+=34)a2.bI(new A.v(t,0),new A.v(t,u),w)
for(s=34;s<u;s+=34)a2.bI(new A.v(0,s),new A.v(v,s),w)
$.aG()
r=A.b0()
r.r=B.eH.j(0.1).gB(0)
r.b=B.bd
r.c=2
q=v-58
p=u-150
a2.aZ(new A.v(q,p),42,r)
a2.aZ(new A.v(q,p),31,r)
o=A.b0()
o.r=B.eH.j(0.05).gB(0)
a2.aZ(new A.v(v-6,70),54,o)
a2.aZ(new A.v(2,u-90),64,o)
n=A.b0()
n.r=B.eH.j(0.16).gB(0)
p=this.b
m=46+26*p
q=v-13
a2.b4(A.d_(new A.ae(q,0,q+3.5,0+m),B.j4),n)
a2.aZ(new A.v(v-11.2,m+3),3.4,n)
q=1-p
l=28+18*q
a2.b4(A.d_(new A.ae(2,0,5,0+l),B.j4),n)
a2.aZ(new A.v(3.5,l+3),2.8,n)
k=A.b0()
k.r=B.eH.j(0.22).gB(0)
k.c=1.2
k.b=B.bd
v-=12
a2.bI(new A.v(12,120),new A.v(v,210),k)
a2.bI(new A.v(v,u-260),new A.v(12,u-170),k)
j=A.b0()
j.r=B.eH.j(0.5).gB(0)
j.c=1.6
j.b=B.bd
v=A.a([],x.g)
for(i=u-220,h=this.c,g=0;g<5;++g)v.push(new A.v(11+(B.m.a2(g+h,2)===0?0:5),90+g*i/4))
i=$.aG()
h=A.a([],x.v)
f=new A.bR(i.r,B.ao,null,null,h)
f.K(new A.cN(B.c.gP(v).a,0))
for(i=v.length,e=0;e<v.length;v.length===i||(0,A.J)(v),++e){d=v[e]
a0=new A.bf(d.a,d.b)
h.push(a0)
a1=f.f
if(a1!=null)a0.cQ(a1)
f.dk()}f.K(new A.bf(B.c.gal(v).a,u))
a2.br(f,j)
for(g=0;g<v.length;++g){u=B.m.a2(g,2)===0?p:q
i=v[g]
$.aG()
h=new A.d8(B.b1,B.aT,B.b7,B.b9,B.b3)
h.r=B.eH.j(0.28).gB(0)
a2.aZ(i,5*(0.75+0.25*u),h)
h=v[g]
u=new A.d8(B.b1,B.aT,B.b7,B.b9,B.b3)
u.r=B.eH.gB(0)
a2.aZ(h,2.6,u)}},
cT(d){return d.b!==this.b||d.c!==this.c}}
C.a6e.prototype={
A(d){var w=null
return new A.ej(!0,A.mm(this.c,A.q(w,w,B.h,w,w,new A.u(w,w,w,A.p(4),A.a([new A.bx(0,B.at,B.B.j(0.25),B.ee,3)],x.V),D.bVt,B.k),w,9,D.f2T,w,w,w,w,34)),w)}}
C.aBR.prototype={
A(d){var w,v
if(A.af(d,B.aV,x.w).w.ax)return this.d
w=this.c
v=B.m.Z(w,0,8)*90
return A.n3(new C.bFl(v),this.d,B.aN,A.cJ(0,0,620+v,0,0),new A.F("surgimento-caso-blog-"+w,x.O),new A.b2(0,1,x.t),x.Y)}}
C.a7g.prototype={
M(){return new C.aKw()}}
C.aKw.prototype={
N1(d){return this.b5y(d)},
b5y(d){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n
var $async$N1=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:o=A.jY(d)
if(o==null){w=1
break}t=4
w=7
return A.b(A.i0(o,B.dU,null),$async$N1)
case 7:t=2
w=6
break
case 4:t=3
n=s.pop()
r=A.a1(n)
q=A.an(n)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$N1,v)},
xm(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.R)
for(w=d;w.length!==0;){v=$.e1q().bD(w)
if(v==null){m.push(new A.bl(w,n,n,B.a6,n,n,n,n,n,n,e))
break}u=v.b
t=u.index
if(t>0){s=B.b.Y(w,0,t)
m.push(new A.bl(s,n,n,B.a6,n,n,n,n,n,n,e))}s=u[1]
if(s!=null){r=u[2]
r.toString
q=s
q.toString
if(B.b.u(q).length===0)s="Abrir link"
else{s=s
s.toString}m.push(new A.un(A.cx(n,A.d(s,n,n,n,n,n,e.Sk(B.c4,B.ab),n,n,n),B.E,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.cd8(this,r),n,n,n,n,n,n,n,n,n,n,!1,B.aF),B.vy,B.bn,n))}else{s=u[3]
if(s!=null||u[4]!=null){p=s
if(p==null){s=u[4]
s.toString
p=s}s=A.W("[^a-zA-Z\xc0-\xff]",!0,!1,!1,!1)
o=A.aa(p,s,"")
s=e.qM(o.length>=3&&o===o.toUpperCase()?D.BF:B.c4,B.F)
m.push(new A.bl(p,n,n,B.a6,n,n,n,n,n,n,s))}else{s=u[5]
if(s!=null){r=e.aMX(B.rK)
m.push(new A.bl(s,n,n,B.a6,n,n,n,n,n,n,r))}else{s=u[6]
if(s!=null){r=e.J7(B.bw)
m.push(new A.bl(s,n,n,B.a6,n,n,n,n,n,n,r))}else{s=u[7]
if(s!=null){r=e.bTQ(Ad.e7,"monospace",14)
m.push(new A.bl(s,n,n,B.a6,n,n,n,n,n,n,r))}else{s=u[8]
if(s!=null){s=s
s.toString
m.push(new A.un(A.cx(n,A.d(s,n,n,n,n,n,e.Sk(B.c4,B.ab),n,n,n),B.E,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.cd9(this,s),n,n,n,n,n,n,n,n,n,n,!1,B.aF),B.vy,B.bn,n))}}}}}}w=B.b.aK(w,t+u[0].length)}return m},
a1G(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=C.dZy(d),k=l.length
if(k===0)return new A.ahS(!1,A.eK(A.bu(n.xm(d,e),m,m,m,m,m,m,m,m,m,m),m,m,m,e,m))
w=n.d
k=w+k
n.d=k
v=n.a.e
u=v>=w&&v<k
t=A.a([],x.R)
for(k=e.b,v=x.r,s=0;s<l.length;++s){r=n.a
q=w+s===r.e
if(q)r=r.r?B.an.j(0.45):B.o.j(0.48)
else r=m
if(q)p=A.a([new A.el((n.a.r?B.an:B.c4).j(0.85),B.M,12)],v)
else p=m
o=e.bTP(r,k,p)
B.c.v(t,n.xm(l[s],o))
if(s<l.length-1)t.push(new A.bl(" ",m,m,B.a6,m,m,m,m,m,m,o))}return new A.ahS(u,A.eK(A.bu(t,m,m,m,m,m,m,m,m,m,m),m,m,m,e,m))},
YM(d){var w=d.a&&this.a.f!=null,v=d.b
return w?new A.hI(v,this.a.f):v},
auJ(d){var w=B.b.u(d),v=x.e
w=A.G(new A.a8(A.a(B.b.Y(w,1,w.length-1).split("|"),x.s),new C.cd7(),v),v.i("as.E"))
return w},
bbe(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=new C.cd0(e),h=new C.cd6(k,d,g)
if(d==="personagens"){w=A.a([i.$1(Ap.oI),B.ag],x.p)
for(v=x.t,u=x.i,t=0;t<f.length;++t)w.push(new A.AQ(new A.b2(0,1,v),new C.cd1(),new A.e7(new C.cd2(k,f,t),j),B.aN,new A.b6(1000*(450+t*140)),j,j,u))
return h.$1(A.w(w,B.n,j,B.d,B.e,0,B.i))}if(d==="cenas"){w=i.$1(D.bm4)
return h.$1(A.w(A.a([w,B.al,A.d("Arraste para o lado e veja as cenas reais",j,j,j,j,j,(k.a.r?D.hq:D.hr).z_(12.5,1.4),j,j,j),B.y,new A.ac(j,292,I.hh(!0,j,j,new C.cd3(k,f),f.length,new A.F("carrossel-cenas-blog-"+g,x.O),j,j,j,B.G,new C.cd4(),!1),j)],x.p),B.n,j,B.d,B.e,0,B.i))}if(d==="destaque"){w=A.a([i.$1(Af.kS),B.y],x.p)
for(v=f.length,s=0;s<f.length;f.length===v||(0,A.J)(f),++s){r=f[s]
u=(k.a.r?D.hq:D.hr).z_(16,1.55)
q=k.xm(r,u)
w.push(new A.B(Ai.k4,A.eK(new A.bl(j,q,j,B.a6,j,j,j,j,j,j,j),j,j,j,u,j),j))}return h.$1(A.w(w,B.n,j,B.d,B.e,0,B.i))}if(d==="quadros")return h.$1(A.w(A.a([i.$1(S.Dm),B.ag,A.dO(new C.cd5(k,f))],x.p),B.n,j,B.d,B.e,0,B.i))
w=x.p
v=A.a([i.$1(B.hK),B.ag],w)
for(t=0;u=f.length,t<u;t=o){u=t===u-1?B.o.j(0.38):B.f.j(0.06)
p=new A.ar(t===f.length-1?B.c4:B.o.j(0.45),1,B.A,-1)
q=new A.ao(16,16)
o=t+1
n=A.q(B.x,A.d(""+o,j,j,j,j,j,M.rW,j,j,j),B.h,j,j,D.aGt,j,28,j,j,j,j,j,28)
m=f[t]
l=(k.a.r?D.hq:D.hr).z_(15,1.5)
m=k.xm(m,l)
u=A.a([A.q(j,new A.aV(B.G,B.d,B.e,B.n,j,B.i,j,0,A.a([n,B.ai,new A.aN(1,B.P,A.eK(new A.bl(j,m,j,B.a6,j,j,j,j,j,j,j),j,j,j,l,j),j)],w),j),B.h,j,j,new A.u(u,j,new A.bi(p,p,p,p),new A.az(q,q,q,q),j,j,B.k),j,j,j,j,B.ig,j,j,1/0)],w)
if(t<f.length-1)u.push(D.aNW)
B.c.v(v,u)}return h.$1(A.w(v,B.n,j,B.d,B.e,0,B.i))},
A(c7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=this,c4=null,c5="|",c6=c3.a
c3.d=c6.d
c6=c6.c
w=C.ejg(A.aa(c6,"\r\n","\n")).split("\n")
c6=x.p
v=A.a([],c6)
for(u=x.T,t=x.V,s=x.O,r=x.E,q=x.s,p=0,o=0,n=0;m=w.length,n<m;){l=w[n]
k=B.b.u(l)
if(k.length===0){++n
continue}j=A.W("^:::(fluxo|quadros|destaque|cenas|personagens)\\s*(.*)$",!0,!1,!1,!1).bD(k)
if(j!=null){l=j.b
i=l[1]
i.toString
l=l[2]
l.toString
h=B.b.u(l);++n
g=A.a([],q)
for(;;){if(!(n<m&&B.b.u(w[n])!==":::"))break
f=B.b.u(w[n])
if(f.length!==0)g.push(f);++n}++n
e=p+1
v.push(c3.bbe(i,h,g,p))
p=e
continue}d=A.W("^!\\[([^\\]]*)\\]\\(((?:https?://|assets/)[^)\\s]+)\\)$",!0,!1,!1,!1).bD(k)
if(d!=null){m=d.b
l=m[1]
l.toString
a0=B.b.u(l)
l=c3.a.r
i=l?6:0
if(l){l=B.f.j(0.72)
a1=new A.ar(B.eH.j(0.55),1,B.A,-1)
a2=new A.ao(20,20)
a2=new A.u(l,c4,new A.bi(a1,a1,a1,a1),new A.az(a2,a2,a2,a2),A.a([new A.bx(0,B.at,B.f8.j(0.18),B.ho,18)],t),c4,B.k)
l=a2}else l=c4
a2=new A.ao(16,16)
a3=a0.length===0
a4=a3?"Imagem do artigo":a0
m=m[2]
m.toString
m=A.pE(m)
a5=A.q(B.x,D.a2B,B.h,B.f8,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4)
m=A.a([A.q(c4,new A.pL(new A.az(a2,a2,a2,a2),B.V,new A.kx(new A.qm(c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,!0,c4,c4,c4,c4,c4,c4,c4,a4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,B.aa,c4,c4,c4,c4),!1,!1,c4,!1,!1,new H.iL(1.6,new A.ns(m,B.b0,B.x,1080,B.b_,c4,c4,a5,c4),c4),c4),c4),B.h,c4,c4,l,c4,c4,c4,c4,new A.O(i,i,i,i),c4,c4,c4)],c6)
if(!a3&&a0!=="imagem"&&a0!=="ilustracao")m.push(new A.B(Z.L7,A.d(a0,c4,c4,c4,c4,c4,D.e_2,B.K,c4,c4),c4))
v.push(new A.B(P.m0,A.w(m,B.j,c4,B.d,B.e,0,B.i),c4));++n
continue}i=!1
if(B.b.S(k,c5))if(B.b.cR(k,c5)){i=l.length
if(1>i)A.aE(A.fr(1,0,i,c4,c4))
i=A.fu(l,c5,1)}a2=!1
if(i){i=n+1
if(i<m){i=w[i]
a2=A.W("^\\|[\\s:\\-|]+\\|$",!0,!1,!1,!1)
i=B.b.u(i)
i=a2.b.test(i)}else i=a2}else i=a2
if(i){a6=c3.auJ(l)
n+=2
a7=A.a([],r)
for(;;){l=!1
if(n<m){i=w[n]
a2=B.b.u(i)
if(B.b.S(a2,c5))if(B.b.cR(a2,c5)){l=i.length
if(1>l)A.aE(A.fr(1,0,l,c4,c4))
l=A.fu(i,c5,1)}}if(!l)break
a7.push(c3.auJ(w[n]));++n}a8=o+1
m=c3.a.r?B.lM:D.aV7
a1=new A.ar(B.o.j(0.55),1,B.A,-1)
l=new A.ao(18,18)
i=A.a([new A.bx(0,B.at,B.o.j(0.22),B.hT,18)],t)
a2=A8.bFF(B.o.j(0.35))
a3=c3.a.r?B.f8:D.aUV
a4=A.a([],c6)
for(a5=a6.length,a9=0;a9<a6.length;a6.length===a5||(0,A.J)(a6),++a9){b0=a6[a9]
b1=(c3.a.r?D.hq:D.hr).bTW(B.c4,13,B.I)
b2=c3.xm(b0,b1)
a4.push(new A.B(B.eU,A.eK(new A.bl(c4,b2,c4,B.a6,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,b1,c4),c4))}a3=A.a([new G.jW(new A.u(a3,c4,c4,c4,c4,c4,B.k),a4)],u)
for(a4=a7.length,a9=0;a9<a7.length;a7.length===a4||(0,A.J)(a7),++a9){b3=a7[a9]
a5=A.a([],c6)
for(b0=0;b0<a6.length;++b0){b1=b0<b3.length?b3[b0]:""
b2=(c3.a.r?D.hq:D.hr).z_(13,1.45)
b1=c3.xm(b1,b2)
a5.push(new A.B(B.eU,A.eK(new A.bl(c4,b1,c4,B.a6,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,b2,c4),c4))}a3.push(new G.jW(c4,a5))}v.push(A.q(c4,new A.Dt(B.G,!1,c4,c4,c4,G.Yc(a2,a3,c4,Ag.J5,A7.rF),B.E,c4,c4),B.V,c4,c4,new A.u(m,c4,new A.bi(a1,a1,a1,a1),new A.az(l,l,l,l),i,c4,B.k),c4,c4,new A.F("tabela-blog-"+o,s),P.m0,c4,c4,c4,c4))
o=a8
continue}b4=A.W("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1).bD(k)
if(b4!=null){m=b4.b
b5=m[1].length
m=m[2]
m.toString
l=A.W("[^a-zA-Z\xc0-\xff]",!0,!1,!1,!1)
b6=A.aa(m,l,"")
b7=b6.length>=3&&b6===b6.toUpperCase()
l=b5===1
if(l)i=24
else i=b5===2?20:16
a2=c3.a.r
a3=a2?D.hq:D.hr
if(l)a4=24
else a4=b5===2?20:18
a5=b7?0.4:0
if(a2)l=D.aVn
else if(l)l=B.c4
else l=b5===2?D.BF:B.c4
v.push(new A.B(new A.O(0,i,0,10),c3.YM(c3.a1G(m,a3.bUi(l,B.ab,"PlusJakartaSans",a4,B.I,1.25,a5))),c4));++n
continue}f=A.W("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1).bD(k)
b8=A.W("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1).bD(k)
m=f==null
if(!m||b8!=null){b9=!m?"\u2022":A.n(b8.b[1])+"."
c0=m?c4:f.b[1]
if(c0==null){m=b8.b[2]
m.toString
c0=m}m=A.d(b9,c4,c4,c4,c4,c4,(c3.a.r?D.hq:D.hr).qM(B.c4,B.I),c4,c4,c4)
v.push(new A.B(D.b4f,new A.aV(B.G,B.d,B.e,B.n,c4,B.i,c4,0,A.a([new A.ac(24,c4,m,c4),new A.aN(1,B.P,c3.YM(c3.a1G(c0,c3.a.r?D.hq:D.hr)),c4)],c6),c4),c4));++n
continue}if(B.b.S(k,"> ")){m=B.o.j(0.1)
l=B.b.aK(k,2)
v.push(A.q(c4,c3.YM(c3.a1G(l,c3.a.r?D.hq:D.hr)),B.h,c4,c4,new A.u(m,c4,D.aFh,D.aEy,c4,c4,B.k),c4,c4,c4,B.ie,B.uc,c4,c4,c4));++n
continue}if(k==="---"||k==="***"){v.push(D.b_6);++n
continue}c1=B.b.S(k,"Foto:")||B.b.S(k,"Fonte:")||B.b.S(k,"Legenda:")||B.b.S(k,"Figura")
m=c1?0:16
if(c1){l=(c3.a.r?D.hq:D.hr).bTV(B.a0,12,B.bw)
i=c3.xm(k,l)
l=new A.cP(B.x,c4,c4,A.eK(new A.bl(c4,i,c4,B.a6,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,l,c4),c4)}else l=c3.YM(c3.a1G(k,c3.a.r?D.hq:D.hr))
v.push(new A.B(new A.O(0,m,0,16),l,c4));++n}if(c3.a.r){c6=A.a([],c6)
for(c2=0;c2<v.length;++c2)c6.push(new C.aBR(c2,v[c2],c4))}else c6=v
return A.w(c6,B.n,c4,B.d,B.e,0,B.i)}}
C.amL.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.V(0,w.gcV())
w.au$=null
w.a7()},
bf(){this.bV()
this.bS()
this.cW()}}
C.JH.prototype={
akh(d){return B.c.aT(this.r,new C.bNm(B.b.u(d).toLowerCase()))}}
C.FW.prototype={}
var z=a.updateTypes(["A(rY)","a9<~>()","~()","U<c,@>(rY)","QY(E)","~(t)","A(jD)","rY(U<c,@>)"])
C.dyr.prototype={
$1(d){return d.dE(0).toUpperCase()},
$S:14}
C.dyo.prototype={
$1(d){var w=d.dE(1)
w.toString
if(B.b.u(w).length===0)w="Abrir link"
else{w=d.dE(1)
w.toString}return w},
$S:14}
C.dtR.prototype={
$2(d,e){return d+e},
$S:46}
C.dwi.prototype={
$1(d){var w=B.b.u(d),v=A.W("^!\\[[^\\]]*\\]\\([^)\\s]+\\)$",!0,!1,!1,!1)
if(v.b.test(w))return 300
if(B.b.S(w,"Foto:"))return 90
if(B.b.S(w,":::cenas"))return 700
if(B.b.S(w,":::personagens"))return 900
if(B.b.S(w,":::"))return 300+B.l.ab(w.length*0.4)
if(B.b.S(w,"|"))return 380+B.l.ab(w.length*0.5)
v=A.W("^#{1,6}\\s",!0,!1,!1,!1)
if(v.b.test(w))return 150+w.length
return w.length+70},
$S:110}
C.dwh.prototype={
$0(){var w=this.a,v=w.a
if(v.length===0)return
this.b.push(B.c.a3(v,"\n\n"))
w.a=A.a([],x.s)
w.b=0},
$S:0}
C.dkc.prototype={
$1(d){var w=d.a
return A.n(w)!=="blog-casos-01-suzane-von-richthofen"&&C.a1M(w)==null&&!D.dFH.k(0,B.b.u(d.e))},
$S:z+0}
C.cG4.prototype={
$0(){var w=this.a,v=J.dp(x.j.a(B.X.bz(0,this.b,null)),x.P),u=A.N(v).i("a8<aU.E,rY>")
v=A.G(new A.a8(v,C.dWe(),u),u.i("as.E"))
w.d=C.dEv(v)
w.f=!1},
$S:0}
C.cG5.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.cG6.prototype={
$1(d){return d.aC()},
$S:z+3}
C.cG7.prototype={
$0(){var w=this.a
w.d=C.dEv(this.b)
w.f=!1},
$S:0}
C.cG8.prototype={
$0(){var w=this.a
w.d=C.dEv(w.d)
w.r=w.f=!1},
$S:0}
C.cGf.prototype={
$1(d){var w=this.a
if(w.z==="nao-lidos"&&w.e.k(0,A.n(d.a)))return!1
w=w.z
if(w!=="todas"&&w!=="nao-lidos"&&w!=="em-alta")if(d.e!==w)return!1
w=this.b
if(w.length===0)return!0
return B.b.k(d.b.toLowerCase(),w)||B.b.k(d.c.toLowerCase(),w)||B.b.k(d.e.toLowerCase(),w)},
$S:z+0}
C.cG2.prototype={
$0(){},
$S:0}
C.cG3.prototype={
$1(d){return new C.QY(this.a,null)},
$S:z+4}
C.cGj.prototype={
$1(d){var w=this.a
return w.l(new C.cGi(w,d))},
$S:2}
C.cGi.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cGk.prototype={
$0(){return A.hi(this.a)},
$S:0}
C.cGl.prototype={
$0(){var w=this.a
return w.l(new C.cGh(w))},
$S:0}
C.cGh.prototype={
$0(){var w=this.a
return w.w=!w.w},
$S:0}
C.cGm.prototype={
$1(d){return this.a.akh(d.e)},
$S:z+0}
C.cGn.prototype={
$0(){var w=this.a
return w.l(new C.cGg(w,this.b))},
$S:0}
C.cGg.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
C.cGo.prototype={
$2(d,e){var w=null
return A.q(w,w,B.h,w,w,new A.u(B.f.j(0.06),w,w,A.p(20),w,w,B.k),w,220,w,B.eT,w,w,w,w)},
$S:126}
C.cGp.prototype={
$2(d,e){return this.a.auG(this.b[e])},
$S:24}
C.cGr.prototype={
$2(d,e){return B.ag},
$S:12}
C.cGq.prototype={
$2(d,e){return this.a.auG(this.b[e])},
$S:24}
C.cGa.prototype={
$1(d){return this.a.akh(d.e)},
$S:z+0}
C.cGb.prototype={
$0(){var w=this.a
return w.l(new C.cG9(w,this.b))},
$S:0}
C.cG9.prototype={
$0(){return this.a.z=B.c.gP(this.b).e},
$S:0}
C.cGd.prototype={
$2(d,e){return B.ck},
$S:12}
C.cGc.prototype={
$2(d,e){return this.a.auH(this.b[e],this.c,e+1)},
$S:24}
C.cGe.prototype={
$0(){return this.a.Ml(this.b)},
$S:0}
C.c3L.prototype={
$1(d){var w,v,u,t=this.a
if(!t.w||!t.r||t.c==null)return
w=A.a([t.a.c.b],x.s)
if(A.n(t.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a1M(t.a.c.a)!=null)w.push(t.a.c.c)
v=t.d
B.c.v(w,C.dxO(v.length===0?t.a.c.c:v))
v=t.f.k3
u=C.ewD(w,(v.e.b!==B.bf?v.gB(0):null).a.e,d)
if(u>=0&&u!==t.x){t.l(new C.c3K(t,u))
t.asW(u)}},
$S:5}
C.c3K.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.c3M.prototype={
$1(d){var w=this.a
if(w.c==null||!w.w)return
if(d.b===B.mu)w.l(new C.c3J(w))},
$S:156}
C.c3J.prototype={
$0(){var w=this.a
w.r=!1
w.x=-1},
$S:0}
C.c3E.prototype={
$1(d){var w=this.a,v=$.aM.aM$.x.h(0,w.Q)
if(v==null||w.c==null)return
w=w.c.pU(x.w)
w=w==null?null:w.w.ax
A.ub(v,0.32,B.jD,B.aN,w===!0?B.a5:B.dS)},
$S:5}
C.c3G.prototype={
$2(d,e){},
$S:22}
C.c3u.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.c3A.prototype={
$0(){return this.a.e=!1},
$S:0}
C.c3B.prototype={
$0(){var w=this.a
if(w.d.length===0)w.d=w.a.c.c
w.e=!1},
$S:0}
C.c3z.prototype={
$0(){var w,v,u=this,t=u.a
t.cx=J.lX(u.b,A.n(t.a.c.a))
w=A.cc(J.x(u.c,A.n(t.a.c.a)))
w=w==null?null:B.l.a9(w)
t.cy=w==null?0:w
v=J.x(u.d,A.n(t.a.c.a))
if(x.j.b(v)){w=J.bC(v,new C.c3y(),x.N)
w=A.G(w,w.$ti.i("as.E"))}else w=B.u
t.db=w},
$S:0}
C.c3y.prototype={
$1(d){return A.n(d)},
$S:23}
C.c3v.prototype={
$0(){return this.a.cy=B.m.Z(this.b,1,5)},
$S:0}
C.c3C.prototype={
$0(){return this.a.db=this.b},
$S:0}
C.c3g.prototype={
$1(d){return new A.jV(new C.c3f(this.a),null)},
$S:84}
C.c3f.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.q(p,p,B.h,p,p,new A.u(B.c4.j(0.55),p,p,A.p(999),p,p,B.k),p,5,p,p,p,p,p,44),n=this.a,m=n.cy
m=A.d(m===0?"Toque nas estrelas, de 1 a 5.":"Sua nota: "+m+" de 5.",p,p,p,p,p,B.kq,p,p,p)
w=x.p
v=A.a([],w)
for(u=x.O,t=1;t<=5;++t){s=""+t
r=t<=n.cy
q=r?L.hJ:Q.ju
v.push(A.aW(p,p,p,p,A.al(q,r?B.c4:B.lL,p,p,p,p),38,new A.F("avaliar-blog-"+s,u),new C.c3e(n,t,e),p,p,p,s+" de 5",p))}return A.cj(!0,new A.B(D.b3s,A.w(A.a([o,F.bH,D.egJ,B.al,m,B.ag,A.K(v,B.j,p,B.ak,B.e,0,p,p)],w),B.j,p,B.d,B.J,0,B.i),p),B.W,!0)},
$S:174}
C.c3e.prototype={
$0(){var w=0,v=A.l(x.H),u=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a.N2(u.b),$async$$0)
case 2:u.c.$1(new C.c3d())
return A.j(null,v)}})
return A.k($async$$0,v)},
$S:4}
C.c3d.prototype={
$0(){},
$S:0}
C.c3o.prototype={
$1(d){return new A.jV(new C.c3n(this.a,this.b),null)},
$S:84}
C.c3n.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=x.w,p=A.af(d,B.jM,q).w
q=A.af(d,B.Z,q).w
w=A.aZ(A.q(r,r,B.h,r,r,new A.u(B.c4.j(0.55),r,r,A.p(999),r,r,B.k),r,5,r,r,r,r,r,44),r,r,r)
v=this.a
u=v.db.length
u=u===0?D.dbs:I.hh(!0,r,r,new C.c3j(v),u,r,r,r,r,B.C,new C.c3k(),!0)
t=this.b
s=x.p
return A.cj(!0,new A.B(new A.O(24,14,24,24+p.f.d),new A.bd(new A.aB(0,1/0,0,q.a.b*0.72),A.w(A.a([w,F.bH,D.ecx,B.y,new A.bQ(1,B.am,u,r),B.ag,A.K(A.a([A.Z(A.cU(r,B.u,!1,r,!0,B.r,r,A.cX(),t,r,r,r,r,r,2,A.ef(r,new A.cd(4,A.p(18),new A.ar(B.o.j(0.45),1,B.A,-1)),r,r,r,r,r,r,!0,new A.cd(4,A.p(18),new A.ar(B.o.j(0.45),1,B.A,-1)),r,r,r,r,r,B.w,!0,r,r,r,r,new A.cd(4,A.p(18),D.aFd),r,r,r,r,r,r,r,r,r,"Escreva seu coment\xe1rio...",r,r,r,r,r,r,r,r,r,r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),B.E,!0,r,r,!0,r,!1,r,B.aL,r,r,r,D.f0V,r,r,r,r,r,4,1,r,!1,"\u2022",r,r,r,new C.c3l(v,t,e),r,!1,r,r,!1,r,!0,r,B.aq,r,r,r,r,r,r,r,r,r,r,r,r,!0,B.ah,r,B.aU,r,B.GX,r,r),1),B.ai,Al.x0(r,D.bqw,D.f_E,new C.c3m(v,t,e),A.fA(r,B.o,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),"Enviar coment\xe1rio")],s),B.dQ,r,B.d,B.e,0,r,r)],s),B.n,r,B.d,B.J,0,B.i),r),r),B.W,!0)},
$S:174}
C.c3k.prototype={
$2(d,e){return B.N},
$S:12}
C.c3j.prototype={
$2(d,e){var w=null,v=B.o.j(0.16),u=A.ab(B.o.j(0.35),1),t=A.p(16)
return A.q(w,A.d(this.a.db[e],w,w,w,w,w,B.bD,w,w,w),B.h,w,w,new A.u(v,w,u,t,w,w,B.k),w,w,w,w,B.b5,w,w,w)},
$S:126}
C.c3l.prototype={
$1(d){return this.aUR(d)},
aUR(d){var w=0,v=A.l(x.H),u=this
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a.Gb(d),$async$$1)
case 2:u.b.cA(0,B.ch)
u.c.$1(new C.c3i())
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:1284}
C.c3i.prototype={
$0(){},
$S:0}
C.c3m.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.b
w=2
return A.b(u.a.Gb(t.a.a),$async$$0)
case 2:t.cA(0,B.ch)
u.c.$1(new C.c3h())
return A.j(null,v)}})
return A.k($async$$0,v)},
$S:4}
C.c3h.prototype={
$0(){},
$S:0}
C.c3D.prototype={
$0(){var w=this.a
return w.cx=!w.cx},
$S:0}
C.c3w.prototype={
$0(){var w=this.a
return w.Pm(w.ay-1)},
$S:0}
C.c3x.prototype={
$0(){var w=this.a
return w.Pm(w.ay+1)},
$S:0}
C.c3q.prototype={
$0(){this.a.r=!1},
$S:0}
C.c3r.prototype={
$0(){var w=this.a
w.r=!0
if(w.x<0)w.x=0},
$S:0}
C.c3s.prototype={
$2(d,e){var w=this.a,v=w.w=!1
if(w.c!=null?this.b===w.dx:v){w.l(new C.c3p(w))
w.c.X(x.q).f.ap(D.arW)}},
$S:22}
C.c3p.prototype={
$0(){return this.a.r=!1},
$S:0}
C.c3t.prototype={
$0(){return this.a.r=!1},
$S:0}
C.c3F.prototype={
$2(d,e){var w,v=null,u=this.a,t=u.x===d,s=t?u.Q:v
t=t?B.an.j(0.42):B.H
w=A.p(8)
return A.q(v,e,B.h,v,v,new A.u(t,v,v,w,u.x===d?A.a([new A.bx(1,B.at,B.an.j(0.55),B.M,18)],x.V):v,v,B.k),v,v,s,v,O.LC,v,v,v)},
$S:1285}
C.c3H.prototype={
$2(d,e){var w=this.a
return e===0?w.bKm():w.bKy(e-1,this.b)},
$S:24}
C.c3I.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
C.c24.prototype={
$2(d,e){var w=this.a,v=w.gO6().x
v===$&&A.f()
return A.eO(null,null,D.f59,new C.aIe(v,w.a.c,null),B.Rl)},
$S:90}
C.bFl.prototype={
$3(d,e,f){var w=null,v=this.a,u=B.l.Z((e*(620+v)-v)/620,0,1)
return A.fp(A.hN(A.hM(B.x,f,w,0.985+0.015*u,w,w),new A.v(0,26*(1-u))),w,u)},
$S:99}
C.cda.prototype={
$1(d){return"**"+A.n(d.dE(1))+"** "},
$S:14}
C.cdb.prototype={
$1(d){return"**"+A.n(d.dE(1))+"** "},
$S:14}
C.cdc.prototype={
$1(d){return A.n(d.dE(1))+"*"+A.n(d.dE(2))+"* "},
$S:14}
C.cdd.prototype={
$1(d){var w=d.dE(1)
w.toString
return w},
$S:14}
C.cd8.prototype={
$0(){return this.a.N1(this.b)},
$S:0}
C.cd9.prototype={
$0(){return this.a.N1(this.b)},
$S:0}
C.cd7.prototype={
$1(d){return B.b.u(d)},
$S:7}
C.cd0.prototype={
$1(d){var w=null,v=A.p(10)
return A.K(A.a([A.q(w,A.al(d,B.f,w,w,w,19),B.h,w,w,new A.u(w,w,w,v,w,D.a3a,B.k),w,34,w,w,w,w,w,34),B.ai,A.Z(A.d(this.a,w,w,w,w,w,D.dT1,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w)},
$S:1286}
C.cd6.prototype={
$1(d){var w=null,v=this.a,u=v.a.r,t=u?D.ckr:D.cyB,s=A.ab((u?B.eH:B.o).j(0.55),1),r=A.p(20),q=A.a([new A.bx(0,B.at,B.o.j(0.25),B.ho,20)],x.V)
v=v.a.r?new A.aO(B.U,w,B.a1,B.h,A.a([d,D.dol,D.doc],x.p),w):d
return A.q(w,v,B.h,w,w,new A.u(w,w,s,r,q,new A.b1(B.aX,B.ba,B.T,t,w,w),B.k),w,w,new A.F("bloco-visual-blog-"+this.b+"-"+this.c,x.O),Ab.Za,B.ae,w,w,w)},
$S:311}
C.cd1.prototype={
$3(d,e,f){return A.fp(A.hN(f,new A.v(0,18*(1-e))),null,e)},
$S:99}
C.cd2.prototype={
$1(d){var w,v,u=null,t=this.b[this.c].split("|"),s=B.f.j(0.55),r=A.p(16),q=A.ab(B.o.j(0.35),1),p=A.cF(A1.tj,new A.ac(104,124,C.dtQ(B.b.u(t[0]),u),u),B.V,u),o=t.length,n=o>1?B.b.u(t[1]):"",m=this.a
n=A.d(n,u,u,u,u,u,(m.a.r?D.hq:D.hr).aNh(17,B.I,1.3),u,u,u)
w=o>2?B.b.u(t[2]):""
v=x.p
w=A.a([n,B.af,A.d(w,u,u,u,u,u,(m.a.r?D.hq:D.hr).z_(14,1.45),u,u,u)],v)
if(o>3){o=B.b.u(t[3])
w.push(A.d(o,u,u,u,u,u,(m.a.r?D.hq:D.hr).z_(11,1.35),u,u,u))}return A.q(u,A.K(A.a([p,B.ck,A.Z(new A.B(D.b3K,A.w(w,B.n,u,B.d,B.e,0,B.i),u),1),B.ai],v),B.j,u,B.d,B.e,0,u,u),B.h,u,u,new A.u(s,u,q,r,u,u,B.k),u,u,u,B.cI,u,u,u,u)},
$S:497}
C.cd4.prototype={
$2(d,e){return B.S},
$S:12}
C.cd3.prototype={
$2(d,e){var w,v=null,u=this.b[e].split("|"),t=u.length,s=t!==0?B.b.u(u[0]):"",r=t>1?B.b.u(u[1]):"",q=t>2?B.b.u(u[2]):""
t=A.cF(A.p(14),new A.ac(248,176,C.dtQ(s,720),v),B.V,v)
w=this.a
t=A.a([t,B.N,A.d(r,v,3,B.v,v,v,(w.a.r?D.hq:D.hr).aNh(13.5,B.F,1.4),v,v,v)],x.p)
if(q.length!==0)t.push(A.d(q,v,2,B.v,v,v,(w.a.r?D.hq:D.hr).z_(11,1.35),v,v,v))
return new A.ac(248,v,A.w(t,B.n,v,B.d,B.e,0,B.i),v)},
$S:12}
C.cd5.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.b,j=k>=520?3:2,i=(k-(j-1)*10)/j
k=x.p
w=A.a([],k)
for(v=this.b,u=this.a,t=0;t<v.length;t=p){s=B.f.j(0.06)
r=new A.ar(B.o.j(0.45),1,B.A,-1)
q=new A.ao(16,16)
p=t+1
o=A.q(B.x,A.d(""+p,l,l,l,l,l,M.rW,l,l,l),B.h,l,l,B.fp,l,26,l,l,l,l,l,26)
n=v[t]
m=(u.a.r?D.hq:D.hr).z_(14,1.45)
n=u.xm(n,m)
w.push(new A.ac(i,l,A.q(l,A.w(A.a([o,B.N,A.eK(new A.bl(l,n,l,B.a6,l,l,l,l,l,l,l),l,l,l,m,l)],k),B.n,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(s,l,new A.bi(r,r,r,r),new A.az(q,q,q,q),l,l,B.k),l,l,l,l,B.b5,l,l,l),l))}return A.cs(B.aA,w,B.aM,l,10,10)},
$S:100}
C.bNm.prototype={
$1(d){return B.b.k(this.a,d.toLowerCase())},
$S:1};(function aliases(){var w=C.amL.prototype
w.b32=w.p})();(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_0u
w(C,"dWe","ekp",7)
var t
v(t=C.aff.prototype,"gb9v","b9w",5)
v(t,"gabn","b9q",6)
u(t,"gb5N","b5O",2)
u(t,"gbbf","bbg",2)
u(t,"gbbj","N3",1)
u(t,"gbbh","bbi",1)
u(t,"gb8P","rv",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bV,[C.dyr,C.dyo,C.dwi,C.dkc,C.cG5,C.cG6,C.cGf,C.cG3,C.cGj,C.cGm,C.cGa,C.c3L,C.c3M,C.c3E,C.c3y,C.c3g,C.c3o,C.c3l,C.bFl,C.cda,C.cdb,C.cdc,C.cdd,C.cd7,C.cd0,C.cd6,C.cd1,C.cd2,C.bNm])
v(A.cG,[C.dtR,C.cGo,C.cGp,C.cGr,C.cGq,C.cGd,C.cGc,C.c3G,C.c3f,C.c3n,C.c3k,C.c3j,C.c3s,C.c3F,C.c3H,C.c24,C.cd4,C.cd3,C.cd5])
v(A.cg,[C.dwh,C.cG4,C.cG7,C.cG8,C.cG2,C.cGi,C.cGk,C.cGl,C.cGh,C.cGn,C.cGg,C.cGb,C.cG9,C.cGe,C.c3K,C.c3J,C.c3u,C.c3A,C.c3B,C.c3z,C.c3v,C.c3C,C.c3e,C.c3d,C.c3i,C.c3m,C.c3h,C.c3D,C.c3w,C.c3x,C.c3q,C.c3r,C.c3p,C.c3t,C.c3I,C.cd8,C.cd9])
v(A.P,[C.rY,C.JH,C.FW])
v(A.X,[C.IF,C.QY,C.a5J,C.a7g])
v(A.a6,[C.aR9,C.aff,C.amL,C.aKw])
u(C.aId,C.amL)
u(C.aIe,A.kr)
v(A.a2,[C.a6e,C.aBR])
w(C.amL,A.em)})()
A.bH(b.typeUniverse,JSON.parse('{"QY":{"X":[],"m":[]},"a5J":{"X":[],"m":[]},"a7g":{"X":[],"m":[]},"IF":{"X":[],"m":[]},"aR9":{"a6":["IF"]},"aff":{"a6":["QY"]},"aId":{"a6":["a5J"]},"aIe":{"b3":[]},"a6e":{"a2":[],"m":[]},"aBR":{"a2":[],"m":[]},"aKw":{"a6":["a7g"]}}'))
var y={c:"## Antes da madrugada\n\nManfred Albert von Richthofen era engenheiro. Mar\xedsia von Richthofen era psiquiatra. O casal morava com os filhos numa casa do Brooklin, na zona sul de S\xe3o Paulo, perto do Campo Belo.\n\n:::quadros Quem era a fam\xedlia\n**Manfred**, engenheiro, diretor de engenharia\n**Mar\xedsia**, psiquiatra, consult\xf3rio pr\xf3prio\n**Suzane**, filha mais velha, estudante de Direito\n**Andreas**, filho ca\xe7ula, quinze anos em 2002\n:::\n\n![Fam\xedlia Richthofen reunida antes do crime](assets/images/blog/familia-richthofen-real.jpg)\nFoto: Suzane, Andreas, Mar\xedsia e Manfred. Fonte: Wikimedia Commons.\n\n![Vista real do Campo Belo, na zona sul de S\xe3o Paulo](assets/images/blog/suzane-campo-belo-real.jpg)\nFoto: Campo Belo, S\xe3o Paulo. Fonte: Wikimedia Commons.\n\nSuzane, a filha mais velha, tinha dezoito anos e estudava Direito. Ela namorava Daniel Cravinhos, de vinte e um anos. Os pais n\xe3o aprovavam o namoro e tentaram afastar os dois.\n\n:::destaque Cap\xedtulo um, a fam\xedlia\nAntes do crime, uma casa, dois filhos e um namoro que os pais tentaram interromper. O document\xe1rio come\xe7a pelas v\xedtimas, n\xe3o pela manchete.\n:::\n\n:::personagens Personagens principais do caso\nassets/images/blog/personagem-manfred-real.jpg|Manfred von Richthofen|A v\xedtima, engenheiro|Fonte: Wikimedia Commons\nassets/images/blog/personagem-marisia-real.jpg|Mar\xedsia von Richthofen|A v\xedtima, psiquiatra|Fonte: Wikimedia Commons\nassets/images/blog/personagem-suzane-real.jpg|Suzane von Richthofen|A filha, dezoito anos na \xe9poca|Fonte: Wikimedia Commons\nassets/images/blog/personagem-daniel-real.jpg|Daniel Cravinhos|O namorado, vinte e um anos|Fonte: Wikimedia Commons\nassets/images/blog/personagem-cristian-real.jpg|Cristian Cravinhos|Irm\xe3o de Daniel, chamado para o plano|Fonte: Wikimedia Commons\n:::\n\n## O plano por tr\xe1s da encena\xe7\xe3o\n\nSegundo a investiga\xe7\xe3o e a senten\xe7a do j\xfari, Suzane e Daniel planejaram matar Manfred e Mar\xedsia. Cristian Cravinhos, irm\xe3o de Daniel, entrou no plano.\n\nA ideia era fazer a cena parecer um latroc\xednio, o roubo seguido de morte. Com os pais mortos, Suzane herdaria o patrim\xf4nio da fam\xedlia e ficaria livre para viver com Daniel.\n\n:::quadros Tr\xeas pap\xe9is no plano\n**Suzane**, abriu a porta e sustentou a vers\xe3o\n**Daniel**, namorado, entrou na casa naquela noite\n**Cristian**, irm\xe3o de Daniel, chamado para participar\n**Encena\xe7\xe3o**, fazer parecer latroc\xednio, roubo seguido de morte\n:::\n\n:::destaque O fio da investiga\xe7\xe3o\nPorta aberta por dentro, cena mexida e heran\xe7a no centro. Tr\xeas pontos que a pol\xedcia ligou um ao outro.\n:::\n\n:::fluxo Como a encena\xe7\xe3o foi montada\nO plano \xe9 combinado entre Suzane, Daniel e Cristian\nA porta da casa \xe9 aberta por dentro, sem arrombamento\nObjetos s\xe3o mexidos para parecer um assalto\nA vers\xe3o do latroc\xednio \xe9 contada \xe0 pol\xedcia\nA investiga\xe7\xe3o encontra contradi\xe7\xf5es e a encena\xe7\xe3o cai\n:::\n\n## A madrugada de 31 de outubro de 2002\n\nNa madrugada de 31 de outubro de 2002, Suzane abriu a porta da casa para Daniel e Cristian entrarem. Manfred e Mar\xedsia foram mortos enquanto dormiam.\n\nDepois, objetos foram mexidos para sustentar a hist\xf3ria de um assalto. Suzane saiu com os irm\xe3os e, ao voltar, apresentou a vers\xe3o de que tinha encontrado os pais mortos.\n\n:::fluxo A noite em ordem, sem detalhe de viol\xeancia\nA porta \xe9 aberta por dentro\nA casa \xe9 mexida para parecer assalto\nOs tr\xeas saem e voltam com a vers\xe3o pronta\nA pol\xedcia \xe9 chamada e a cena come\xe7a a ser lida\n:::\n\n:::destaque 31 de outubro de 2002\nA madrugada em que a vers\xe3o do assalto nasceu e come\xe7ou a cair.\n:::\n\nEste caso \xe9 contado aqui pelo processo e pela mem\xf3ria das v\xedtimas. O detalhe da viol\xeancia n\xe3o ensina Direito e n\xe3o precisa ser repetido.\n\n:::destaque Cap\xedtulo do mist\xe9rio\nO assalto parecia simples demais. Porta sem arrombamento, cena arrumada e vers\xe3o com contradi\xe7\xf5es. \xc9 aqui que a investiga\xe7\xe3o vira a chave do caso.\n:::\n\n## A investiga\xe7\xe3o desmonta o assalto\n\n:::quadros Quadro de provas da investiga\xe7\xe3o\n**Porta**, sem arrombamento convincente\n**Cena**, objetos mexidos para parecer assalto\n**Vers\xe3o**, contradi\xe7\xf5es nos depoimentos\n**Compra**, movimento de Cristian chamou aten\xe7\xe3o\n:::\n\n\nA pol\xedcia estranhou a cena desde o come\xe7o. N\xe3o havia sinais convincentes de entrada for\xe7ada, e a vers\xe3o apresentada tinha contradi\xe7\xf5es.\n\nUma compra feita por Cristian poucos dias depois chamou a aten\xe7\xe3o dos investigadores. Os depoimentos apertaram o cerco sobre os tr\xeas.\n\n:::destaque Oito dias\nDe 31 de outubro a 8 de novembro de 2002. Em oito dias, a vers\xe3o do assalto caiu e os tr\xeas confessaram.\n:::\n\n![Daniel e Cristian Cravinhos apresentados no Departamento de Homic\xeddios](assets/images/blog/cravinhos-delegacia-real.jpg)\nFoto: irm\xe3os Cravinhos no Departamento de Homic\xeddios. Fonte: Best of Web.\n\nEm 8 de novembro de 2002, oito dias depois das mortes, Suzane, Daniel e Cristian confessaram a participa\xe7\xe3o no crime e foram presos.\n\n:::cenas Cenas reais da investiga\xe7\xe3o e do j\xfari\nassets/images/blog/cravinhos-delegacia-real.jpg|Os irm\xe3os Cravinhos apresentados \xe0 imprensa|Fonte: Best of Web\nassets/images/blog/suzane-escolta-juri-real.jpg|Suzane escoltada chegando ao julgamento|Fonte: RD1\nassets/images/blog/suzane-juri-2006-real.jpg|Suzane deixando a delegacia para o segundo dia do j\xfari, em 2006|Fonte: UOL\nassets/images/blog/suzane-forum-barra-funda-real.jpg|F\xf3rum Criminal da Barra Funda, onde o j\xfari aconteceu|Fonte: Giro Mar\xedlia\nassets/images/blog/suzane-tremembe-cela-real.jpg|Suzane anos depois, na penitenci\xe1ria de Trememb\xe9|Fonte: Observat\xf3rio do Cinema\nassets/images/blog/suzane-tremembe-real.jpg|Port\xe3o da Penitenci\xe1ria Feminina II de Trememb\xe9|Fonte: Engetal\n:::\n\n:::fluxo A reconstitui\xe7\xe3o, 13 de novembro de 2002\nOs tr\xeas voltam \xe0 casa com a pol\xedcia\nCada um mostra o que fez naquela noite\nA din\xe2mica \xe9 registrada para a investiga\xe7\xe3o\nO irm\xe3o Andreas reencontra Suzane nesse dia\n:::\n\n## Linha do tempo do caso\n\nQuatro anos separaram o crime do julgamento. Depois da condena\xe7\xe3o, foram mais de dezesseis anos at\xe9 o regime aberto. Veja a sequ\xeancia completa no quadro abaixo.\n\n:::quadros Datas que importam\n**2002**, crime, confiss\xe3o e pris\xe3o\n**2006**, j\xfari e condena\xe7\xe3o\n**2015**, progress\xe3o ao semiaberto\n**2023**, regime aberto em 11 de janeiro\n:::\n\n:::fluxo Linha do tempo, de 2002 ao regime aberto\n31 de outubro de 2002, Manfred e Mar\xedsia s\xe3o mortos\n8 de novembro de 2002, os tr\xeas confessam e s\xe3o presos\nJulho de 2006, Tribunal do J\xfari na Barra Funda\n22 de julho de 2006, condena\xe7\xe3o dos tr\xeas\n2014 em diante, sa\xeddas tempor\xe1rias e progress\xf5es avaliadas pela Justi\xe7a\n11 de janeiro de 2023, Suzane progride ao regime aberto\n:::\n\n:::destaque Cap\xedtulo da revela\xe7\xe3o\nQuatro anos depois, as provas chegam diante de sete jurados. O que a investiga\xe7\xe3o ligou pelo fio, o j\xfari decide em p\xfablico.\n:::\n\n:::destaque O pa\xeds na fila do j\xfari\nCinco mil pessoas se inscreveram para oitenta lugares na plateia. A TV Justi\xe7a cogitou transmitir, e a autoriza\xe7\xe3o final foi negada.\n:::\n\n## O j\xfari de 2006\n\n:::quadros O j\xfari em n\xfameros\n**7 jurados**, pessoas comuns decidindo o fato\n**4 anos**, do crime ao julgamento\n**3 r\xe9us**, Suzane, Daniel e Cristian\n**2 v\xedtimas**, Manfred e Mar\xedsia, cada pena contada\n:::\n\n\nO julgamento aconteceu em julho de 2006, no F\xf3rum Criminal da Barra Funda, em S\xe3o Paulo. Foram dias de debates, com o pa\xeds inteiro acompanhando.\n\n![Entrada real do F\xf3rum Criminal da Barra Funda, em S\xe3o Paulo](assets/images/blog/suzane-forum-barra-funda-real.jpg)\nFoto: F\xf3rum Criminal da Barra Funda. Fonte: Giro Mar\xedlia.\n\n![Suzane escoltada a caminho do segundo dia do j\xfari, em 2006](assets/images/blog/suzane-juri-2006-real.jpg)\nFoto: Suzane escoltada no julgamento de 2006. Fonte: UOL.\n\nNo Tribunal do J\xfari, quem decide se houve crime e quem \xe9 o autor s\xe3o sete jurados, pessoas comuns sorteadas. O juiz presidente conduz o julgamento e aplica a pena conforme a decis\xe3o dos jurados.\n\n:::quadros Quem decide no Tribunal do J\xfari\n**Sete jurados**, decidem o fato e a autoria\n**Juiz presidente**, conduz e aplica a pena\n**Promotor**, sustenta a acusa\xe7\xe3o\n**Defesa**, sustenta a vers\xe3o dos r\xe9us\n:::\n\nNa madrugada de 22 de julho de 2006, o Tribunal do J\xfari condenou os tr\xeas. Suzane e Daniel receberam trinta e nove anos e seis meses de pris\xe3o. Cristian recebeu trinta e oito anos e seis meses.\n\n| Condenado | Pena total | O que pesou |\n| --- | --- | --- |\n| Suzane von Richthofen | 39 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n| Daniel Cravinhos | 39 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n| Cristian Cravinhos | 38 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n\n:::destaque 39 anos e 6 meses\nA pena de Suzane e Daniel, somando dois homic\xeddios qualificados e a fraude processual.\n:::\n\n## Por que a pena foi t\xe3o alta\n\nO j\xfari reconheceu dois homic\xeddios qualificados. Pesaram o motivo torpe, o meio cruel e o recurso que dificultou a defesa das v\xedtimas, que dormiam.\n\nTamb\xe9m entrou a fraude processual, pela encena\xe7\xe3o do assalto. As penas dos dois homic\xeddios foram somadas, porque eram dois crimes contra duas pessoas.\n\n:::fluxo A conta da pena, passo a passo\nPrimeiro homic\xeddio qualificado, dezenove anos e seis meses\nSegundo homic\xeddio qualificado, mais dezenove anos e seis meses\nFraude processual, mais seis meses\nTotal de Suzane e Daniel, trinta e nove anos e seis meses\n:::\n\n:::quadros As qualificadoras reconhecidas pelo j\xfari\n**Motivo torpe**, matar para herdar e viver o namoro\n**Meio cruel**, sofrimento desnecess\xe1rio das v\xedtimas\n**Defesa dificultada**, v\xedtimas dormindo, sem chance de reagir\n**Fraude processual**, a encena\xe7\xe3o do assalto para enganar a pol\xedcia\n:::\n\n## Indignidade, ningu\xe9m herda de quem matou\n\nA Justi\xe7a ainda declarou Suzane indigna de receber a heran\xe7a dos pais. Quem mata para herdar n\xe3o pode lucrar com a morte que provocou.\n\n:::quadros Andreas, o irm\xe3o que ficou\n**Quinze anos**, idade dele em 2002\n**Heran\xe7a**, ficou com ele, Suzane foi exclu\xedda\n**Sil\xeancio**, escolheu n\xe3o virar personagem p\xfablico\n**Mem\xf3ria**, \xe9 por ele tamb\xe9m que o caso pede respeito\n:::\n\n:::destaque A regra da indignidade sucess\xf3ria\nQuem pratica homic\xeddio doloso contra o autor da heran\xe7a \xe9 exclu\xeddo da sucess\xe3o, como se nunca tivesse sido herdeiro.\nA regra est\xe1 no artigo 1.814 do C\xf3digo Civil e protege a fam\xedlia e a mem\xf3ria da v\xedtima.\n:::\n\n## Da pris\xe3o ao regime aberto\n\n:::fluxo A pena andando, etapa por etapa\nRegime fechado, penitenci\xe1ria\nSemiaberto, trabalho e sa\xeddas avaliadas\nAberto, recolhimento e condi\xe7\xf5es do juiz\nCondena\xe7\xe3o continua, sem perd\xe3o\n:::\n\n\nSuzane cumpriu anos em regime fechado e depois progrediu para o semiaberto. Em 11 de janeiro de 2023, a Justi\xe7a concedeu o regime aberto e ela deixou a penitenci\xe1ria de Trememb\xe9.\n\n![Suzane na penitenci\xe1ria de Trememb\xe9, anos depois da condena\xe7\xe3o](assets/images/blog/suzane-tremembe-cela-real.jpg)\nFoto: Suzane em Trememb\xe9. Fonte: Observat\xf3rio do Cinema.\n\n![Port\xe3o real da Penitenci\xe1ria Feminina II de Trememb\xe9](assets/images/blog/suzane-tremembe-real.jpg)\nFoto: Penitenci\xe1ria Feminina II de Trememb\xe9. Fonte: Engetal.\n\n| Regime | Como a pena \xe9 cumprida | O que a Justi\xe7a avalia |\n| --- | --- | --- |\n| Fechado | Penitenci\xe1ria, sem sair | In\xedcio da pena longa |\n| Semiaberto | Col\xf4nia ou trabalho externo de dia | Bom comportamento e tempo cumprido |\n| Aberto | Recolhimento \xe0 noite e nos dias de folga | Confian\xe7a e cumprimento das condi\xe7\xf5es |\n\nRegime aberto n\xe3o \xe9 perd\xe3o nem fim da pena. \xc9 a etapa final da execu\xe7\xe3o, com condi\xe7\xf5es impostas pelo juiz e recolhimento nos hor\xe1rios determinados. A condena\xe7\xe3o continua existindo.\n\n## O que este caso ensina\n\nO caso Richthofen ensina quatro li\xe7\xf5es de Direito. Primeira, a encena\xe7\xe3o de um crime tamb\xe9m \xe9 crime, a fraude processual. Segunda, cada v\xedtima conta, e as penas podem ser somadas. Terceira, ningu\xe9m pode herdar da pessoa que matou. Quarta, progredir de regime n\xe3o apaga a condena\xe7\xe3o, porque a pena continua sendo cumprida.\n\n:::quadros Curiosidades jur\xeddicas do caso\n**Lei nova**, em 2023 a exclus\xe3o do herdeiro indigno ficou autom\xe1tica ap\xf3s condena\xe7\xe3o definitiva, artigo 1.815-A do C\xf3digo Civil\n**Remi\xe7\xe3o**, trabalho e estudo reduzem dias da pena\n**Regime aberto**, n\xe3o \xe9 liberdade condicional nem perd\xe3o\n**Descumprir condi\xe7\xe3o**, pode regredir de regime\n:::\n\n:::quadros As quatro li\xe7\xf5es jur\xeddicas do caso\n**Fraude processual**, encenar crime tamb\xe9m \xe9 crime\n**Soma de penas**, cada v\xedtima conta separadamente\n**Indignidade**, quem mata n\xe3o herda da v\xedtima\n**Progress\xe3o**, mudar de regime n\xe3o apaga a condena\xe7\xe3o\n:::\n\nNo centro de tudo, ficam Manfred e Mar\xedsia. Antes de virar processo, manchete e filme, eles eram duas pessoas, um casal e pais de dois filhos. \xc9 por eles que este caso precisa ser contado com respeito.\n\n![Manfred e Mar\xedsia von Richthofen, recorte da foto de fam\xedlia](assets/images/blog/casal-richthofen-real.jpg)\nFoto: Manfred e Mar\xedsia, recorte da foto de fam\xedlia. Fonte: Wikimedia Commons.\n\n:::fluxo Cap\xedtulos deste document\xe1rio\nA fam\xedlia e o namoro proibido\nO plano e a encena\xe7\xe3o do assalto\nA investiga\xe7\xe3o e a reconstitui\xe7\xe3o\nO j\xfari de 2006 e a conta da pena\nIndignidade, regimes e li\xe7\xf5es\n:::\n\n:::destaque O que o tempo n\xe3o apaga\nEm 2026 o caso voltou ao debate com um document\xe1rio de entrevistas. Vers\xe3o em c\xe2mera n\xe3o muda senten\xe7a, pena nem o que o j\xfari decidiu em 2006.\n:::\n\nFoto: blocos visuais novos desta expans\xe3o ficam fora da narra\xe7\xe3o, para a voz e o grifo continuarem sincronizados.\n\nPersonagens e fam\xedlia, Wikimedia Commons. Fontes das imagens reais desta tela: Suzane escoltada, Murderpedia e UOL. Campo Belo, Wikimedia Commons. Irm\xe3os Cravinhos, Best of Web. Escolta do j\xfari, RD1. F\xf3rum Criminal da Barra Funda, Giro Mar\xedlia. Trememb\xe9, Engetal e Observat\xf3rio do Cinema.\n",b:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/suzane-narracao.mp3",i:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/senado-capa.webp",h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/suzane-capa-real.jpg"}
var x=(function rtii(){var w=A.H
return{V:w("r<bx>"),W:w("r<C>"),R:w("r<fH>"),E:w("r<L<c>>"),g:w("r<v>"),v:w("r<f0>"),L:w("r<+(c,c)>"),r:w("r<el>"),s:w("r<c>"),T:w("r<jW>"),p:w("r<m>"),k:w("r<rY>"),n:w("r<S>"),X:w("r<t>"),A:w("c1<a6<X>>"),j:w("L<@>"),P:w("U<c,@>"),f:w("U<@,@>"),e:w("a8<c,c>"),w:w("d7"),S:w("fo<jD>"),N:w("c"),i:w("AQ<S>"),t:w("b2<S>"),O:w("F<c>"),l:w("F<A>"),q:w("f5"),Y:w("S"),z:w("@"),u:w("t"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.U9=new A.fw(0.44,0)
D.aEy=new A.az(B.ay,B.fA,B.ay,B.fA)
D.aFd=new A.ar(B.c4,1,B.A,-1)
D.aF3=new A.ar(B.o,4,B.A,-1)
D.aFh=new A.bi(B.z,B.z,B.z,D.aF3)
D.aFK=new A.aB(32,1/0,28,1/0)
D.BF=new A.C(1,1,0.4196078431372549,0.5058823529411764,B.p)
D.c8A=w([D.BF,B.o],x.W)
D.a3a=new A.b1(B.ac,B.aP,B.T,D.c8A,null,null)
D.aGt=new A.u(null,null,null,null,null,D.a3a,B.ad)
D.aUX=new A.C(1,0.9803921568627451,0.9529411764705882,0.8745098039215686,B.p)
D.aTH=new A.C(1,0.9450980392156862,0.8980392156862745,0.7843137254901961,B.p)
D.cAJ=w([D.aUX,D.aTH],x.W)
D.a39=new A.b1(B.aX,B.ba,B.T,D.cAJ,null,null)
D.aI7=new A.u(null,null,null,null,null,D.a39,B.k)
D.bmy=new A.ag(62837,"MaterialIcons",!1)
D.bqE=new A.a3(D.bmy,22,B.c4,null,null,null)
D.dby=new A.B(Ah.L5,D.bqE,null)
D.aNW=new A.cP(B.x,null,null,D.dby,null)
D.XS=new A.C(1,0.27058823529411763,0.0392156862745098,0.0392156862745098,B.p)
D.aUV=new A.C(1,0.23137254901960785,0.11372549019607843,0.45098039215686275,B.p)
D.aV7=new A.C(1,0.12941176470588237,0.08627450980392157,0.2196078431372549,B.p)
D.aVn=new A.C(1,0.5411764705882353,0.10980392156862745,0.1568627450980392,B.p)
D.aUm=new A.C(0.13333333333333333,0,0,0,B.p)
D.aV_=new A.C(0.9019607843137255,0.027450980392156862,0.027450980392156862,0.027450980392156862,B.p)
D.c1j=w([B.jX,D.aUm,D.aV_],x.W)
D.c_H=w([0,0.42,1],x.n)
D.bVn=new A.b1(B.aW,B.b8,B.T,D.c1j,D.c_H,null)
D.aH1=new A.u(null,null,null,null,null,D.bVn,B.k)
D.aZ3=new A.cM(D.aH1,B.aS,null,null)
D.b_6=new A.hu(32,null,null,null,B.jR,null)
D.b38=new A.O(20,74,20,150)
D.b3h=new A.O(22,24,22,24)
D.b3s=new A.O(24,14,24,28)
D.b3z=new A.O(24,22,24,150)
D.b3C=new A.O(24,88,24,150)
D.b3K=new A.O(2,12,2,12)
D.b4f=new A.O(8,4,0,4)
D.cxl=w([0.72,0.18,0.08,0,0,0.18,0.72,0.08,0,0,0.18,0.18,0.62,0,0,0,0,0,1,0],x.n)
D.b4p=new A.wU(null,null,D.cxl,B.B9)
D.dTA=new A.o(!0,B.o,null,null,null,null,12,B.a_,null,null,null,null,null,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.eei=new A.D("Ler artigo",null,D.dTA,B.mC,null,null,B.v,null,1,null,null)
D.b7A=new A.bQ(1,B.am,D.eei,null)
D.bm4=new A.ag(62109,"MaterialIcons",!1)
D.bnB=new A.a3(B.ii,14,B.a0,null,null,null)
D.bo_=new A.a3(Ac.kT,22,B.c4,null,null,null)
D.bpv=new A.a3(Y.hI,20,B.f,null,null,null)
D.bpS=new A.a3(B.c0,14,B.o,null,null,null)
D.bqb=new A.a3(B.db,16,B.c4,null,null,null)
D.bqw=new A.a3(Ao.uz,null,B.f,null,null,null)
D.blb=new A.ag(61183,"MaterialIcons",!1)
D.a2B=new A.a3(D.blb,40,B.f,null,null,null)
D.bZU=w([D.BF,B.o,B.he],x.W)
D.bVk=new A.b1(B.aX,B.ba,B.T,D.bZU,null,null)
D.aQ4=new A.C(1,0.8392156862745098,0.8274509803921568,0.8196078431372549,B.p)
D.aSB=new A.C(1,0.9058823529411765,0.8980392156862745,0.8941176470588236,B.p)
D.c0R=w([D.aQ4,B.tH,D.aSB],x.W)
D.bVt=new A.b1(B.ac,B.aP,B.T,D.c0R,null,null)
D.aBU=new C.FW("blog-senado-cronologia-01-nascimento","Senado Federal: do papel de 1824 \xe0 Casa da Federa\xe7\xe3o","Criado pela Constitui\xe7\xe3o de 1824 e instalado em 1826, o Senado mudou de sede, de regime e de fun\xe7\xe3o at\xe9 virar a Casa dos estados e do Distrito Federal.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-01-nascimento.mp3","## 1824, nasce no papel\n\nA primeira Constitui\xe7\xe3o do Brasil, outorgada em 25 de mar\xe7o de 1824, criou a Assembleia Geral com duas Casas, C\xe2mara dos Deputados e Senado. O desenho era bicameral, mas ainda n\xe3o era o Senado da Federa\xe7\xe3o de hoje. O Brasil imperial era um Estado unit\xe1rio, as prov\xedncias n\xe3o tinham autonomia como os estados atuais, e os senadores tinham mandato vital\xedcio.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1826, abre as portas\n\nEm 6 de maio de 1826 aconteceu a sess\xe3o de abertura da primeira legislatura, no Pal\xe1cio do Conde dos Arcos, no Rio de Janeiro. Eram cinquenta senadores, escolhidos pelo imperador a partir de listas tr\xedplices das prov\xedncias. A exig\xeancia inclu\xeda idade m\xednima de quarenta anos e renda alta para a \xe9poca. Era uma Casa de elite, pensada para dar estabilidade ao Imp\xe9rio.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\n1824, Constitui\xe7\xe3o cria o Senado\n1826, primeira sess\xe3o no Rio de Janeiro\n1891, Rep\xfablica recria a Casa federativa\n1960, mudan\xe7a para Bras\xedlia\n1988, Senado atual, oitenta e um senadores\n:::\n\n## 1889 a 1891, muda o regime\n\nCom a Proclama\xe7\xe3o da Rep\xfablica, em 1889, o Senado do Imp\xe9rio acabou. A Constitui\xe7\xe3o de 1891 recriou a Casa em modelo federativo, inspirado no Senado dos Estados Unidos. A partir da\xed, cada estado passou a ter representa\xe7\xe3o igual, porque a fun\xe7\xe3o central deixou de ser proteger a Coroa e passou a ser equilibrar a Federa\xe7\xe3o.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1925 a 1960, troca de endere\xe7o\n\nO Senado funcionou no Pal\xe1cio do Conde dos Arcos at\xe9 o fim de 1924 e depois se mudou para o Pal\xe1cio Monroe, ainda no Rio de Janeiro. Em 1960, com a inaugura\xe7\xe3o de Bras\xedlia, a Casa foi para o Pal\xe1cio do Congresso Nacional, projetado por Oscar Niemeyer, onde funciona at\xe9 hoje ao lado da C\xe2mara dos Deputados.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1988, o Senado de hoje\n\nA Constitui\xe7\xe3o de 1988 consolidou o Senado como Casa dos estados e do Distrito Federal. S\xe3o oitenta e um senadores, tr\xeas por estado e tr\xeas pelo Distrito Federal, com mandato de oito anos e idade m\xednima de trinta e cinco anos. Al\xe9m de fazer leis, a Casa sabatina autoridades, fiscaliza, julga crimes de responsabilidade e controla limites da d\xedvida p\xfablica.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nCriado pela Constitui\xe7\xe3o de 1824 e instalado em 1826, o Senado mudou de sede, de regime e de fun\xe7\xe3o at\xe9 virar a Casa dos estados e do Distrito Federal.\n:::")
D.aBV=new C.FW("blog-senado-cronologia-02-projeto-vira-lei","Cronologia de uma lei: o caminho at\xe9 o Senado e depois dele","Um projeto pode nascer na C\xe2mara, no Senado, no Executivo ou por iniciativa popular. Depois ele atravessa comiss\xf5es, plen\xe1rio, san\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-02-projeto-vira-lei.mp3","## Primeiro, algu\xe9m apresenta\n\nA hist\xf3ria come\xe7a com a apresenta\xe7\xe3o do projeto. Podem propor parlamentares, comiss\xf5es, o presidente da Rep\xfablica, tribunais superiores, o procurador-geral e tamb\xe9m os cidad\xe3os, por iniciativa popular. A Casa onde o texto nasce \xe9 a Casa iniciadora. A outra Casa entra depois como revisora.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Depois, as comiss\xf5es examinam\n\nAntes do plen\xe1rio, o projeto passa por comiss\xf5es tem\xe1ticas. Ali ele recebe relator, audi\xeancias p\xfablicas, emendas e parecer. A Comiss\xe3o de Constitui\xe7\xe3o e Justi\xe7a examina se o texto respeita a Constitui\xe7\xe3o. Muitos projetos s\xe3o aprovados de forma terminativa nas comiss\xf5es, sem ir ao plen\xe1rio, salvo recurso.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nApresenta\xe7\xe3o do projeto\nComiss\xf5es e relator\nPlen\xe1rio da Casa iniciadora\nRevis\xe3o na outra Casa\nSan\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o\n:::\n\n## No Senado, revis\xe3o de verdade\n\nQuando o projeto vem da C\xe2mara, o Senado pode aprovar sem mudar, rejeitar ou emendar. Se emendar, o texto volta para a C\xe2mara decidir sobre as mudan\xe7as. Se nascer no Senado, o caminho se inverte. Esse vai e volta \xe9 o cora\xe7\xe3o do bicameralismo, nenhuma Casa faz lei sozinha.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## San\xe7\xe3o, veto e promulga\xe7\xe3o\n\nAprovado nas duas Casas, o projeto vai ao presidente da Rep\xfablica, que pode sancionar ou vetar, no todo ou em parte. Se houver veto, o Congresso pode derrub\xe1-lo em sess\xe3o conjunta. Sancionada ou promulgada, a lei \xe9 publicada no Di\xe1rio Oficial e s\xf3 ent\xe3o come\xe7a a produzir efeitos, respeitada a vac\xe2ncia prevista.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Por que a cronologia importa\n\nCada etapa tem prazo, qu\xf3rum e regra pr\xf3pria. Lei complementar exige maioria absoluta. Emenda \xe0 Constitui\xe7\xe3o exige tr\xeas quintos em dois turnos nas duas Casas e n\xe3o vai \xe0 san\xe7\xe3o presidencial. Entender a ordem evita confundir projeto aprovado com lei vigente, que s\xe3o momentos diferentes.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nUm projeto pode nascer na C\xe2mara, no Senado, no Executivo ou por iniciativa popular. Depois ele atravessa comiss\xf5es, plen\xe1rio, san\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o.\n:::")
D.aBR=new C.FW("blog-senado-cronologia-03-sabatina","Sabatina no Senado: a cronologia de uma nomea\xe7\xe3o","Ministros do Supremo, diretores do Banco Central e outras autoridades s\xf3 assumem depois de indica\xe7\xe3o, argui\xe7\xe3o p\xfablica e voto secreto no Senado.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-03-sabatina.mp3","## A indica\xe7\xe3o chega\n\nO processo come\xe7a fora do Senado, com a indica\xe7\xe3o feita pela autoridade competente, em geral o presidente da Rep\xfablica. A mensagem chega \xe0 Casa com curr\xedculo e documentos. Sem essa etapa, n\xe3o h\xe1 sabatina, porque o Senado aprova previamente a escolha, mas n\xe3o escolhe o nome no lugar de quem indica.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## A comiss\xe3o argui em p\xfablico\n\nO indicado \xe9 ouvido pela comiss\xe3o competente, normalmente a Comiss\xe3o de Constitui\xe7\xe3o e Justi\xe7a. Senadores perguntam sobre trajet\xf3ria, ideias, conflitos de interesse e compromissos. \xc9 a argui\xe7\xe3o p\xfablica prevista no artigo cinquenta e dois da Constitui\xe7\xe3o. A sess\xe3o \xe9 transmitida e vira registro p\xfablico da nomea\xe7\xe3o.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nIndica\xe7\xe3o formal\nArgui\xe7\xe3o p\xfablica na comiss\xe3o\nParecer e voto da comiss\xe3o\nVoto secreto no plen\xe1rio\nNomea\xe7\xe3o e posse\n:::\n\n## O relat\xf3rio e o voto da comiss\xe3o\n\nDepois das perguntas, o relator apresenta parecer e a comiss\xe3o vota. Se aprovar, a indica\xe7\xe3o segue para o plen\xe1rio. Se rejeitar, o caminho fica muito mais dif\xedcil, porque o plen\xe1rio ainda pode decidir, mas o sinal pol\xedtico \xe9 forte. A comiss\xe3o funciona como filtro t\xe9cnico e pol\xedtico.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Plen\xe1rio decide em voto secreto\n\nNo plen\xe1rio, a aprova\xe7\xe3o \xe9 por voto secreto. Para ministros do Supremo Tribunal Federal, a Constitui\xe7\xe3o exige maioria absoluta do Senado. Aprovado, o nome volta para a nomea\xe7\xe3o formal e a posse. Rejeitado, a vaga continua aberta e uma nova indica\xe7\xe3o precisa ser feita.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Quem passa por esse caminho\n\nPassam pela sabatina magistrados nos casos constitucionais, ministros do Tribunal de Contas indicados pelo presidente, presidente e diretores do Banco Central, procurador-geral da Rep\xfablica e outras autoridades previstas em lei. Chefes de miss\xe3o diplom\xe1tica tamb\xe9m s\xe3o aprovados, mas em sess\xe3o secreta.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nMinistros do Supremo, diretores do Banco Central e outras autoridades s\xf3 assumem depois de indica\xe7\xe3o, argui\xe7\xe3o p\xfablica e voto secreto no Senado.\n:::")
D.aBT=new C.FW("blog-senado-cronologia-04-cpi","CPI no Senado: da assinatura ao relat\xf3rio final","Comiss\xe3o Parlamentar de Inqu\xe9rito investiga fato determinado, pode convocar, requisitar documentos e termina com relat\xf3rio, sem condenar ningu\xe9m.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-04-cpi.mp3","## Nasce com fato determinado\n\nUma CPI n\xe3o investiga qualquer assunto. A Constitui\xe7\xe3o exige fato determinado e prazo certo, com requerimento de um ter\xe7o dos membros da Casa. No Senado, isso significa vinte e sete assinaturas. O objeto precisa estar claro desde o nascimento, porque \xe9 ele que limita o poder de investiga\xe7\xe3o.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Instala, escolhe comando e planeja\n\nInstalada a comiss\xe3o, s\xe3o eleitos presidente e vice-presidente, e o relator \xe9 designado. A CPI define roteiro, pede documentos, marca depoimentos e pode criar subcomiss\xf5es. O trabalho \xe9 pol\xedtico e jur\xeddico ao mesmo tempo, com transmiss\xe3o p\xfablica na maior parte das sess\xf5es.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nRequerimento com fato determinado\nInstala\xe7\xe3o e escolha do relator\nDepoimentos e documentos\nRelat\xf3rio e vota\xe7\xe3o\nEncaminhamento ao Minist\xe9rio P\xfablico\n:::\n\n## Poderes de investiga\xe7\xe3o\n\nA CPI tem poderes de investiga\xe7\xe3o pr\xf3prios das autoridades judiciais. Pode convocar testemunhas e investigados, requisitar documentos, quebrar sigilos banc\xe1rio, fiscal e telef\xf4nico nos limites da Constitui\xe7\xe3o e pedir medidas ao Judici\xe1rio quando necess\xe1rio. Quem \xe9 convocado tem direitos, inclusive o de n\xe3o se autoincriminar.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O relat\xf3rio fecha o ciclo\n\nNo fim, o relator apresenta relat\xf3rio com conclus\xf5es e pedidos de indiciamento, quando entende haver ind\xedcios de crime. A comiss\xe3o vota o texto. Se aprovado, ele \xe9 encaminhado ao Minist\xe9rio P\xfablico e a outros \xf3rg\xe3os, que decidem se denunciam, arquivam ou pedem novas dilig\xeancias.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O que a CPI n\xe3o faz\n\nCPI n\xe3o julga, n\xe3o condena e n\xe3o prende por conta pr\xf3pria, salvo pris\xe3o em flagrante nas hip\xf3teses legais. A for\xe7a dela est\xe1 em expor fatos, produzir prova e pressionar institui\xe7\xf5es. A puni\xe7\xe3o, se houver, vem depois, no processo judicial ou administrativo pr\xf3prio.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nComiss\xe3o Parlamentar de Inqu\xe9rito investiga fato determinado, pode convocar, requisitar documentos e termina com relat\xf3rio, sem condenar ningu\xe9m.\n:::")
D.aBS=new C.FW("blog-senado-cronologia-05-impeachment","Impeachment no Senado: a cronologia do julgamento","A C\xe2mara autoriza, o Senado processa e julga. A condena\xe7\xe3o exige dois ter\xe7os e pode tirar o cargo e inabilitar por oito anos.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-05-impeachment.mp3","## A den\xfancia come\xe7a na C\xe2mara\n\nO processo por crime de responsabilidade do presidente da Rep\xfablica come\xe7a com den\xfancia apresentada \xe0 C\xe2mara dos Deputados. Uma comiss\xe3o especial analisa a admissibilidade e o plen\xe1rio decide se autoriza a instaura\xe7\xe3o. Sem autoriza\xe7\xe3o de dois ter\xe7os dos deputados, o caso n\xe3o chega ao Senado.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O Senado recebe e instaura\n\nAutorizado o processo, o Senado forma comiss\xe3o especial, ouve a defesa e decide sobre a instaura\xe7\xe3o. Se aceitar a den\xfancia, o presidente \xe9 afastado do cargo por at\xe9 cento e oitenta dias, e o vice-presidente assume interinamente. Se o julgamento n\xe3o terminar nesse prazo, o afastamento cessa, sem preju\xedzo do processo.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nDen\xfancia e comiss\xe3o na C\xe2mara\nAutoriza\xe7\xe3o por dois ter\xe7os dos deputados\nInstaura\xe7\xe3o e afastamento no Senado\nInstru\xe7\xe3o e defesa\nJulgamento por dois ter\xe7os dos senadores\n:::\n\n## Instru\xe7\xe3o, defesa e debates\n\nNa fase de instru\xe7\xe3o, s\xe3o ouvidas testemunhas, juntadas provas e apresentadas alega\xe7\xf5es. O acusado tem direito \xe0 defesa ampla, com advogados, e pode se manifestar. O presidente do Supremo Tribunal Federal preside o julgamento no Senado, garantindo o rito previsto na Constitui\xe7\xe3o e na lei.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O julgamento e os dois ter\xe7os\n\nNo julgamento final, cada senador vota nominalmente. A condena\xe7\xe3o s\xf3 acontece com dois ter\xe7os dos votos do Senado. Se n\xe3o atingir esse n\xfamero, o presidente \xe9 absolvido e volta ao cargo, se ainda estiver afastado. \xc9 um julgamento pol\xedtico com forma jur\xeddica, n\xe3o um processo penal comum.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Os efeitos da condena\xe7\xe3o\n\nCondenado, o presidente perde o cargo e fica inabilitado por oito anos para exercer fun\xe7\xe3o p\xfablica. A Constitui\xe7\xe3o separa esse efeito das san\xe7\xf5es judiciais cab\xedveis, que podem vir depois em processo pr\xf3prio. O mesmo desenho vale, com adapta\xe7\xf5es, para outras autoridades julgadas pelo Senado.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nA C\xe2mara autoriza, o Senado processa e julga. A condena\xe7\xe3o exige dois ter\xe7os e pode tirar o cargo e inabilitar por oito anos.\n:::")
D.a9i=w([D.aBU,D.aBV,D.aBR,D.aBT,D.aBS],A.H("r<FW>"))
D.aUS=new A.C(1,0.9921568627450981,0.9098039215686274,0.8431372549019608,B.p)
D.ckr=w([B.lM,D.aUS],x.W)
D.aPM=new A.C(1,0.16470588235294117,0.10196078431372549,0.3058823529411765,B.p)
D.aUh=new A.C(1,0.10588235294117647,0.07058823529411765,0.2,B.p)
D.cyB=w([D.aPM,D.aUh],x.W)
D.blB=new A.ag(61587,"MaterialIcons",!1)
D.c7e=w(["Casos Jur\xeddicos","Caso Jur\xeddico"],x.s)
D.ekc=new C.JH("casos-juridicos","Casos Jur\xeddicos","Hist\xf3rias reais, processo e julgamento, sem sensacionalismo",D.blB,B.eH,B.lN,D.c7e)
D.cj2=w(["Como ler uma lei","Tutorial","Tutoriais","O que \xe9 lei"],x.s)
D.eka=new C.JH("tutoriais-juridicos","Tutoriais Jur\xeddicos","Aprenda o passo a passo, do zero ao uso na pr\xe1tica",B.cK,B.k_,B.Kh,D.cj2)
D.cdr=w(["Fil\xf3sofos do Direito","Fil\xf3sofos"],x.s)
D.aw0=new C.JH("filosofos-do-direito","Fil\xf3sofos do Direito","As ideias que moldaram a Justi\xe7a, pessoa por pessoa",B.fN,B.cm,B.oj,D.cdr)
D.c9Z=w(["Quem faz as leis","Poderes e institui\xe7\xf5es","Senado Federal","Institui\xe7\xf5es"],x.s)
D.ek9=new C.JH("instituicoes-e-poderes","Institui\xe7\xf5es e Poderes","Quem faz a lei, quem julga e quem fiscaliza",B.er,B.jT,B.jm,D.c9Z)
D.cpR=w(["Seus direitos","Direitos e Justi\xe7a"],x.s)
D.ekb=new C.JH("direitos-e-justica","Direitos e Justi\xe7a","Seus direitos explicados com exemplos da vida real",B.ct,B.dk,B.jS,D.cpR)
D.ac5=w([D.ekc,D.eka,D.aw0,D.ek9,D.ekb],A.H("r<JH>"))
D.efw=new A.D("Nenhum coment\xe1rio seu ainda. Escreva o primeiro.",null,B.kq,null,null,null,null,null,null,null,null)
D.dbs=new A.B(B.oz,D.efw,null)
D.bjQ=new C.a6e(0.12,null)
D.doc=new A.dw(null,-20,18,null,null,null,D.bjQ,null)
D.aJP=new A.nm(!1,!1,B.o,!0,90,null)
D.dog=new A.dw(0,0,0,0,null,null,D.aJP,null)
D.bjR=new C.a6e(-0.12,null)
D.dol=new A.dw(18,-20,null,null,null,null,D.bjR,null)
D.dqi=new A.V("nao-lidos","N\xe3o lidos")
D.dvN=new A.V("em-alta","Em Alta")
D.brV=new A.a3(B.db,18,B.eH,null,null,null)
D.dYr=new A.o(!0,B.f8,null,null,null,null,13.5,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4n=new A.D("Ou\xe7a a narra\xe7\xe3o e des\xe7a tela por tela.",null,D.dYr,null,null,null,null,null,null,null,null)
D.b4H=new A.aN(1,B.P,D.e4n,null)
D.c7M=w([D.brV,B.Q,D.b4H],x.p)
D.dDw=new A.aV(B.G,B.d,B.e,B.j,null,B.i,null,0,D.c7M,null)
D.efm=new A.D("Como funciona o Blog Jur\xeddico",null,B.ix,null,null,null,null,null,null,null,null)
D.b4M=new A.aN(1,B.P,D.efm,null)
D.cde=w([Ae.Nh,B.Q,D.b4M],x.p)
D.dDI=new A.aV(B.G,B.d,B.e,B.j,null,B.i,null,0,D.cde,null)
D.d44={"Como ler uma lei sem se perder":0,"O que \xe9 lei e como ela surgiu":1,"Poderes e institui\xe7\xf5es do Brasil":2,"Quem faz as leis: C\xe2mara, Senado e Congresso":3,"Seus direitos e como a Justi\xe7a funciona":4}
D.dFH=new A.c9(D.d44,5,A.H("c9<c>"))
D.dJx=new A.ac(64,30,Ar.Ds,null)
D.ee0=new A.D("Nenhum artigo publicado na base agora.",null,B.bK,null,null,null,null,null,null,null,null)
D.aOq=new A.cP(B.x,null,null,D.ee0,null)
D.dc7=new A.B(W.qn,D.aOq,null)
D.dK9=new E.di(D.dc7,null)
D.ec2=new A.D("A narra\xe7\xe3o n\xe3o conseguiu come\xe7ar agora.",null,null,null,null,null,null,null,null,null,null)
D.arW=new A.eh(D.ec2,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.ec3=new A.D("A narra\xe7\xe3o gravada deste artigo ainda est\xe1 sendo gerada.",null,null,null,null,null,null,null,null,null,null)
D.dKK=new A.eh(D.ec3,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.dNM=new A.bl(" com narra\xe7\xe3o.",null,null,B.a6,null,null,null,null,null,null,null)
D.dOf=new A.bl("Artigos, conceitos e bastidores do Direito, em ",null,null,B.a6,null,null,null,null,null,null,null)
D.dOI=new A.bl(" e ",null,null,B.a6,null,null,null,null,null,null,null)
D.dPx=new A.o(!0,B.c4,null,"PlusJakartaSans",null,null,24,B.I,null,-0.4,null,null,1.15,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.aUF=new A.C(1,0.1411764705882353,0.11372549019607843,0.23921568627450981,B.p)
D.dQK=new A.o(!0,D.aUF,null,"PlayfairDisplay",null,null,34,B.a4,null,-0.5,null,null,1.08,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.dQV=new A.o(!0,B.c4,null,null,null,null,11,B.I,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dRf=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,13,B.F,null,null,null,null,null,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.dT1=new A.o(!0,B.c4,null,"PlusJakartaSans",null,null,16,B.I,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.X2=new A.C(1,0.22745098039215686,0.19607843137254902,0.3411764705882353,B.p)
D.dU8=new A.o(!0,D.X2,null,null,null,null,16,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWs=new A.o(!0,B.c4,null,null,null,null,12,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dY0=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,19,B.a4,null,-0.3,null,null,null,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.dY9=new A.o(!0,B.f,null,null,null,null,11.5,B.aI,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hq=new A.o(!0,D.X2,null,null,null,null,17,null,null,null,null,null,1.75,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.e_2=new A.o(!0,B.a0,null,null,null,null,12,null,B.bw,null,null,null,null,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.e0a=new A.o(!0,B.c4,null,null,null,null,11,B.F,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0r=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,14.5,B.F,null,-0.3,null,null,1.25,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.hr=new A.o(!0,B.dE,null,null,null,null,17,null,null,null,null,null,1.75,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.avm=new A.o(!0,B.c4,null,null,null,null,null,B.F,B.CT,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dX9=new A.o(!0,B.f,null,null,null,null,10,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5C=new A.D("Lido",null,D.dX9,null,null,null,null,null,null,null,null)
D.dPI=new A.o(!0,B.eH,null,null,null,null,10.5,B.a4,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7Y=new A.D("PROCESSO \xb7 J\xdaRI \xb7 MEM\xd3RIA DAS V\xcdTIMAS",null,D.dPI,null,null,null,null,null,null,null,null)
D.dSJ=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,12,B.a4,null,1.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ear=new A.D("CASO JUR\xcdDICO \xb7 HIST\xd3RIA REAL",null,D.dSJ,null,null,null,null,null,null,null,null)
D.auU=new A.o(!0,B.c4,null,null,null,null,20,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecx=new A.D("Coment\xe1rios",null,D.auU,null,null,null,null,null,null,null,null)
D.e17=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,11,B.a4,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efh=new A.D("CASO REAL",null,D.e17,null,null,null,null,null,null,null,null)
D.aSu=new A.C(1,0.4196078431372549,0.36470588235294116,0.2627450980392157,B.p)
D.dQr=new A.o(!0,D.aSu,null,null,null,null,11,null,B.bw,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eg8=new A.D("Foto real: Suzane escoltada. Fonte: Murderpedia.",null,D.dQr,null,null,null,null,null,null,null,null)
D.egJ=new A.D("Avaliar artigo",null,D.auU,null,null,null,null,null,null,null,null)
D.f_E=new A.F("enviar-comentario-blog",x.O)
D.f0n=new A.F("leitor-blog-por-telas",x.O)
D.f0K=new A.F("blog-busca-padrao-inicio",x.O)
D.f0V=new A.F("campo-comentario-blog",x.O)
D.f0X=new A.F("blog-busca-campo",x.O)
D.f18=new A.F("menu-flutuante-blog",x.O)
D.f1b=new A.F("indicador-tela-blog",x.O)
D.f2T=new A.F("grampo-caso-blog",x.O)
D.f3B=new A.F("abaixar-folha-blog",x.O)
D.f59=new A.F("fio-investigacao-caso",x.O)
D.f5r=new A.F("voltar-tela-blog",x.O)
D.f6Q=new A.F("descer-tela-blog",x.O)
D.f7D=new A.F("area-toque-ouvir-blog",x.O)
D.axY=new C.rY("blog-casos-01-suzane-von-richthofen","Caso Richthofen: a filha, o plano e o j\xfari que parou o Brasil","Manfred e Mar\xedsia von Richthofen foram mortos na madrugada de 31 de outubro de 2002. A investiga\xe7\xe3o desmontou a encena\xe7\xe3o de um assalto, chegou \xe0 filha do casal e terminou num dos j\xfaris mais acompanhados da hist\xf3ria do pa\xeds.",y.h,"Casos Jur\xeddicos","5",y.b)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eKC","dII",()=>{var v,u,t=A.a([],x.k)
for(v=0;v<5;++v){u=D.a9i[v]
t.push(C.eko(u.a,u.b,u.c,y.i,"Senado Federal","4",u.e))}return t})
w($,"eIb","e1q",()=>A.W("\\[([^\\]]*)\\]\\((https?://[^)\\s]+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|~~([^~\\n]+)~~|\\*([^*\\n]+)\\*|`([^`\\n]+)`|(https?://[^\\s)]+)",!0,!1,!1,!1))})()};
(a=>{a["jQ2uNAH/XNggES3HBtcsMy5gc9U="]=a.current})($__dart_deferred_initializers__);