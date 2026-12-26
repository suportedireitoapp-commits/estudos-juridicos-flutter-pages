((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Q,R,C={
ecM(d,e){if(A.n(e)==="blog-filosofos-01-platao")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/platao-narracao.mp3"
if(A.n(e)==="blog-senado-01-senado-federal")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-narracao.mp3"
if(A.n(e)==="blog-casos-01-suzane-von-richthofen")return y.b
return B.b.q(d)},
eNd(d,e){if(A.n(d)==="blog-filosofos-01-platao")return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/platao-capa.webp"
if(A.n(d)==="blog-senado-01-senado-federal")return y.i
if(A.n(d)==="blog-casos-01-suzane-von-richthofen")return y.h
return B.b.q(e)},
a3f(d){var w=d==null?null:B.b.q(J.a1(d))
return w==null?"":w},
eU7(d){var w,v,u=B.b.q(d)
if(u===u.toUpperCase()){w=A.S("[A-Z\xc0-\xda]",!0,!1,!1,!1)
v=w.b.test(u)}else v=!1
if(!v)return u
return A.fW(u.toLowerCase(),A.S("(^\\p{L})|([:\u2014\u2013-]\\s*\\p{L})",!0,!1,!1,!0),new C.dO5(),null)},
ebu(d,e){return e*9/16+64+100.5*B.l.U(d,1,2)},
efg(d){var w,v,u,t,s,r,q,p,o,n,m=B.b.q(d),l=m.length
if(l===0)return B.t
w=A.a([],x.s)
for(v=0,u=0;u<l;++u){t=m[u]
s=u-v+1
if(A.dD(".!?;:",t,0)){r=u+1
q=r===l||m[r]===" "}else q=!1
if(!(t===","&&s>=95))p=t===" "&&s>=150
else p=!0
if(q&&s>=25||p){o=u+1
n=B.b.q(B.b.Z(m,v,o))
if(n.length!==0)w.push(n)
v=o
for(;;){if(!(v<l&&m[v]===" "))break;++v}u=v-1}}if(v<l){n=B.b.q(B.b.aA(m,v))
if(n.length!==0)w.push(n)}return w},
eU1(d){var w=A.fW(d,A.S("\\[([^\\]]*)\\]\\((?:https?://[^)\\s]+)\\)",!0,!1,!1,!1),new C.dO1(),null),v=A.S("https?://[^\\s)]+",!0,!1,!1,!1)
w=A.a6(w,v,"")
w=A.a6(w,"**","")
w=A.a6(w,"__","")
w=A.a6(w,"~~","")
w=A.a6(w,"`","")
v=A.S("(^|\\s)\\*([^*]+)\\*",!0,!1,!1,!1)
w=A.a6(w,v,"$1$2")
v=A.S("\\s+",!0,!1,!1,!1)
return B.b.q(A.a6(w,v," "))},
dNl(d){var w,v,u,t,s,r=A.a([],x.s),q=A.a6(d,"\r\n","\n").split("\n"),p=q.length,o=!1,n=0
for(;n<q.length;q.length===p||(0,A.I)(q),++n){w=B.b.q(q[n])
if(B.b.O(w,":::")){o=w!==":::"
continue}if(o)continue
if(w.length===0||B.b.O(w,"![")||B.b.O(w,"|")||w==="---"||w==="***"||B.b.O(w,"Foto:")||B.b.O(w,"Fonte:")||B.b.O(w,"Legenda:")||B.b.O(w,"Figura"))continue
v=A.S("^#{1,6}\\s+",!0,!1,!1,!1)
v=A.h2(w,v,"",0)
u=A.S("^[-*\u2022]\\s+",!0,!1,!1,!1)
v=A.h2(v,u,"",0)
u=A.S("^\\d+[.)]\\s+",!0,!1,!1,!1)
v=A.h2(v,u,"",0)
u=A.S("^>\\s?",!0,!1,!1,!1)
for(v=C.efg(A.h2(v,u,"",0)),u=v.length,t=0;t<v.length;v.length===u||(0,A.I)(v),++t){s=C.eU1(v[t])
if(s.length!==0)r.push(s)}o=!1}return r},
eOn(d,e,f){var w,v,u,t,s,r,q
if(d.length===0)return-1
w=e==null?null:B.m.ah(e.a,1000)
if(w==null)w=0
if(w<=0)return 0
v=B.l.U(B.m.ah(f.a,1000)/w,0,0.999999)
u=A.a([],x.X)
for(t=d.length,s=0;s<d.length;d.length===t||(0,A.I)(d),++s)u.push(d[s].length+12)
r=v*B.c.ca(u,0,new C.dJ5())
for(t=u.length,q=0;q<t;++q){r-=u[q]
if(r<0)return q}return d.length-1},
b_w(d){var w,v,u,t,s,r,q,p,o,n,m={},l=A.a6(d,"\r\n","\n").split("\n"),k=x.s,j=A.a([],k)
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
continue}j.push(u);++w}r=new C.dLK()
q=A.a([],k)
m.a=A.a([],k)
m.b=0
p=new C.dLJ(m,q)
for(k=j.length,o=0;o<j.length;j.length===k||(0,A.I)(j),++o){s=j[o]
v=A.S("^#{1,6}\\s",!0,!1,!1,!1)
u=B.b.q(s)
if(v.b.test(u)&&m.b>300)p.$0()
n=r.$1(s)
v=m.b
if(v>0&&v+n>900)p.$0()
m.a.push(s)
m.b+=n}p.$0()
return q},
eQd(d,e){var w,v,u
if(d.length===0||e<0)return 0
for(w=0,v=0;u=d.length,v<u;++v){w+=C.dNl(d[v]).length
if(e<w)return v}return u-1},
dJ4(d,e){var w=null
return new A.nR(A.nx(d),B.aV,B.x,e,B.aY,w,w,A.r(B.x,D.a3T,B.h,B.j7,w,w,w,w,w,w,w,w,w,w),w)},
eBq(d,e,f,g,h,i,j){return new C.tq(d,e,f,g,h,i,j)},
eBr(d){var w=J.P(d),v=w.h(d,"id"),u=C.a3f(w.h(d,"titulo")),t=C.a3f(w.h(d,"resumo")),s=C.eNd(w.h(d,"id"),C.a3f(w.h(d,"imagem_url"))),r=C.a3f(w.h(d,"categoria")),q=C.a3f(w.h(d,"tempo_leitura_min")),p=w.h(d,"id")
return new C.tq(v,u,t,s,r,q,C.ecM(C.a3f(w.h(d,"audio_url")),p))},
dUb(d){var w=A.a([D.azz],x.k)
B.c.v(w,$.dYF())
B.c.v(w,new A.R(d,new C.dyC(),A.a2(d).i("R<1>")))
return w},
ewN(){return new C.K9(null)},
eAj(d){var w=null
return A.fW(A.fW(A.fW(A.fW(d,A.S("\\*\\*([^\\*\\n]+?)\\s+\\*\\*",!0,!1,!1,!1),new C.cjP(),w),A.S("\\*\\*([^\\*\\n]+?)\\*\\*(?=[a-zA-Z0-9\xc0-\xff])",!0,!1,!1,!1),new C.cjQ(),w),A.S("(^|[^\\*])\\*([^\\*\\n]+?)\\s+\\*(?!\\*)",!0,!1,!1,!1),new C.cjR(),w),A.S("[ \\t]+([.,;:!?])",!0,!1,!1,!1),new C.cjS(),w)},
dO5:function dO5(){},
dO1:function dO1(){},
dJ5:function dJ5(){},
dLK:function dLK(){},
dLJ:function dLJ(d,e){this.a=d
this.b=e},
tq:function tq(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dyC:function dyC(){},
K9:function K9(d){this.a=d},
aU7:function aU7(d,e,f){var _=this
_.d=d
_.e=e
_.f=!0
_.w=_.r=!1
_.x=""
_.y=f
_.z="todas"
_.c=_.a=null},
cPH:function cPH(d,e){this.a=d
this.b=e},
cPI:function cPI(){},
cPJ:function cPJ(){},
cPK:function cPK(d,e){this.a=d
this.b=e},
cPL:function cPL(d){this.a=d},
cPS:function cPS(d,e){this.a=d
this.b=e},
cPF:function cPF(){},
cPG:function cPG(d){this.a=d},
cPW:function cPW(d){this.a=d},
cPV:function cPV(d,e){this.a=d
this.b=e},
cPX:function cPX(d){this.a=d},
cPY:function cPY(d){this.a=d},
cPU:function cPU(d){this.a=d},
cPZ:function cPZ(d){this.a=d},
cQ_:function cQ_(d,e){this.a=d
this.b=e},
cPT:function cPT(d,e){this.a=d
this.b=e},
cQ0:function cQ0(){},
cQ1:function cQ1(d,e){this.a=d
this.b=e},
cQ3:function cQ3(){},
cQ2:function cQ2(d,e){this.a=d
this.b=e},
cPN:function cPN(d){this.a=d},
cPO:function cPO(d,e){this.a=d
this.b=e},
cPM:function cPM(d,e){this.a=d
this.b=e},
cPQ:function cPQ(){},
cPP:function cPP(d,e,f){this.a=d
this.b=e
this.c=f},
cPR:function cPR(d,e){this.a=d
this.b=e},
So:function So(d,e){this.c=d
this.a=e},
ahj:function ahj(d,e,f,g,h){var _=this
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
c9R:function c9R(d){this.a=d},
c9Q:function c9Q(d,e){this.a=d
this.b=e},
c9S:function c9S(d){this.a=d},
c9P:function c9P(d){this.a=d},
c9K:function c9K(d){this.a=d},
c9M:function c9M(){},
c9w:function c9w(d,e){this.a=d
this.b=e},
c9D:function c9D(d){this.a=d},
c9E:function c9E(d){this.a=d},
c9C:function c9C(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c9B:function c9B(){},
c9x:function c9x(d,e){this.a=d
this.b=e},
c9F:function c9F(d,e){this.a=d
this.b=e},
c9i:function c9i(d){this.a=d},
c9h:function c9h(d){this.a=d},
c9g:function c9g(d,e,f){this.a=d
this.b=e
this.c=f},
c9f:function c9f(){},
c9q:function c9q(d,e){this.a=d
this.b=e},
c9p:function c9p(d,e){this.a=d
this.b=e},
c9m:function c9m(){},
c9l:function c9l(d){this.a=d},
c9n:function c9n(d,e,f){this.a=d
this.b=e
this.c=f},
c9k:function c9k(){},
c9o:function c9o(d,e,f){this.a=d
this.b=e
this.c=f},
c9j:function c9j(){},
c9I:function c9I(d,e){this.a=d
this.b=e},
c9J:function c9J(d){this.a=d},
c9H:function c9H(d){this.a=d},
c9G:function c9G(d){this.a=d},
c9y:function c9y(d,e){this.a=d
this.b=e},
c9z:function c9z(d){this.a=d},
c9A:function c9A(d){this.a=d},
c9s:function c9s(d){this.a=d},
c9t:function c9t(d){this.a=d},
c9u:function c9u(d,e){this.a=d
this.b=e},
c9r:function c9r(d){this.a=d},
c9v:function c9v(d){this.a=d},
c9L:function c9L(d){this.a=d},
c9N:function c9N(d,e){this.a=d
this.b=e},
c9O:function c9O(d){this.a=d},
a7D:function a7D(d,e){this.c=d
this.a=e},
aL0:function aL0(d,e){var _=this
_.d=$
_.cl$=d
_.au$=e
_.c=_.a=null},
c8e:function c8e(d){this.a=d},
aL1:function aL1(d,e,f){this.b=d
this.c=e
this.a=f},
a87:function a87(d,e){this.c=d
this.a=e},
aEf:function aEf(d,e,f){this.c=d
this.d=e
this.a=f},
bKB:function bKB(d){this.a=d},
a9b:function a9b(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aNn:function aNn(){this.d=0
this.c=this.a=null},
cjP:function cjP(){},
cjQ:function cjQ(){},
cjR:function cjR(){},
cjS:function cjS(){},
cjN:function cjN(d,e){this.a=d
this.b=e},
cjO:function cjO(d,e){this.a=d
this.b=e},
cjM:function cjM(){},
cjF:function cjF(d){this.a=d},
cjL:function cjL(d,e,f){this.a=d
this.b=e
this.c=f},
cjG:function cjG(){},
cjH:function cjH(d,e,f){this.a=d
this.b=e
this.c=f},
cjJ:function cjJ(){},
cjI:function cjI(d,e){this.a=d
this.b=e},
cjK:function cjK(d,e){this.a=d
this.b=e},
aoS:function aoS(){},
eU5(d){var w,v
for(w=0;w<5;++w){v=D.adA[w]
if(v.amf(d))return v}return D.axx},
Lb:function Lb(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bSe:function bSe(d){this.a=d},
a3n(d){var w,v
for(w=0;w<5;++w){v=D.aaK[w]
if(v.a===A.n(d))return v}return null},
Hd:function Hd(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.e=g
_.f=h}},D,S,F,T,U,V,W,X,Y,Z,A_,A0,A1,K,A2,L,G,A3,A4,A5,A6,A7,A8,A9,M,Aa,Ab,Ac,Ad,Ae,Af,Ag,E,Ah,Ai,Aj,H,Ak,Al,Am,N,I,An,Ao,Ap,Aq,Ar,As,O,At,P
J=c[1]
A=c[0]
B=c[2]
Q=c[470]
R=c[518]
C=a.updateHolder(c[24],C)
D=c[496]
S=c[512]
F=c[85]
T=c[119]
U=c[290]
V=c[431]
W=c[158]
X=c[187]
Y=c[408]
Z=c[510]
A_=c[374]
A0=c[499]
A1=c[500]
K=c[505]
A2=c[395]
L=c[313]
G=c[245]
A3=c[497]
A4=c[213]
A5=c[515]
A6=c[230]
A7=c[323]
A8=c[501]
A9=c[507]
M=c[506]
Aa=c[517]
Ab=c[289]
Ac=c[335]
Ad=c[336]
Ae=c[511]
Af=c[410]
Ag=c[513]
E=c[227]
Ah=c[479]
Ai=c[360]
Aj=c[463]
H=c[186]
Ak=c[440]
Al=c[155]
Am=c[309]
N=c[503]
I=c[236]
An=c[502]
Ao=c[508]
Ap=c[516]
Aq=c[509]
Ar=c[514]
As=c[504]
O=c[226]
At=c[219]
P=c[498]
C.tq.prototype={
aE(){var w=this
return A.a5(["id",w.a,"titulo",w.b,"resumo",w.c,"imagem_url",w.d,"categoria",w.e,"tempo_leitura_min",w.f,"audio_url",w.r],x.N,x.z)},
gaq(){return this.b}}
C.K9.prototype={
K(){var w=A.a([D.azz],x.k)
B.c.v(w,$.dYF())
return new C.aU7(w,A.au(x.N),new A.ci(B.aQ,$.aD()))}}
C.aU7.prototype={
a2(){this.a7()
this.Br()},
p(){var w=this.y
w.a1$=$.aD()
w.Y$=0
this.a5()},
Br(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Br=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
w=6
return A.b(A.bj(),$async$Br)
case 6:r=e
k=r.f5("blog_lidos_v1")
if(k==null)k=A.a([],x.s)
s.e=A.h6(k,A.a2(k).c)
q=A.bg(J.w(r.a,"blog_home_cache_v4"))
if(q!=null&&q.length!==0&&s.c!=null)s.l(new C.cPH(s,q))
u=1
w=5
break
case 3:u=2
g=t.pop()
p=A.a0(g)
o=A.ak(g)
w=5
break
case 2:w=1
break
case 5:u=8
k=$.b_().b
k===$&&A.f()
w=11
return A.b(k.a0("blog_edicao_posts").az(0,"id, titulo, resumo, imagem_url, categoria, tempo_leitura_min, audio_url").a9("publicado",!0).ce(0,"data_publicacao",!1).bA(1000).aF(0,B.bf),$async$Br)
case 11:n=e
k=J.dv(n,x.P)
k=new A.ab(k,C.ebM(),A.N(k).i("ab<b0.E,tq>")).bE(0,new C.cPI())
i=A.G(k,k.$ti.i("J.E"))
m=i
w=12
return A.b(A.bj(),$async$Br)
case 12:l=e
k=m
h=A.a2(k).i("ab<1,V<c,@>>")
k=A.G(new A.ab(k,new C.cPJ(),h),h.i("at.E"))
w=13
return A.b(l.aP("String","blog_home_cache_v4",B.R.bh(k,null)),$async$Br)
case 13:if(s.c!=null)s.l(new C.cPK(s,m))
u=1
w=10
break
case 8:u=7
f=t.pop()
if(s.c!=null)s.l(new C.cPL(s))
w=10
break
case 7:w=1
break
case 10:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Br,v)},
gawx(){var w,v,u,t,s=A.au(x.N)
for(w=this.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.I)(w),++u){t=w[u].e
if(t.length!==0)s.E(0,t)}w=A.G(s,s.$ti.c)
B.c.eg(w)
return w},
gbem(){var w=B.b.q(this.x),v=this.d,u=A.a2(v).i("R<1>")
w=A.G(new A.R(v,new C.cPS(this,w.toLowerCase()),u),u.i("J.E"))
return w},
Na(d){return this.b9z(d)},
b9z(d){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$Na=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t.e.E(0,A.n(d.a))
w=3
return A.b(A.bj(),$async$Na)
case 3:s=f
r=t.e
r=A.G(r,A.N(r).c)
w=4
return A.b(s.aP("StringList","blog_lidos_v1",r),$async$Na)
case 4:if(t.c==null){w=1
break}t.l(new C.cPF())
r=t.c
r.toString
A.dp(B.y,null,new C.cPG(d),null,r,!0,!0,!0,B.py,null,null,!1,!1,x.H)
case 1:return A.j(u,v)}})
return A.k($async$Na,v)},
A(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="PlayfairDisplay",h=x.w,g=A.ac(a6,B.T,h).w.a.a>=1024,f=g?32:16,e=g?0:A.ac(a6,B.bt,h).w.r.b,d=g?225:250+e,a0=k.gbem(),a1=g?d:d-32,a2=A.asY(j,D.f5C,k.y,B.o,D.f5o,new C.cPW(k),j,"Digite artigo, tema ou palavra-chave\u2026","Busque rapidamente por n\xfamero do artigo, sigla do c\xf3digo ou palavra-chave","Tudo do Direito, em segundos"),a3=A.cW(0,new A.pY(A.dR("assets/images/blog/blog-filosofo-roxo.webp",D.VA,j,j,j,j,j,!1,B.aY,B.aV,!0,j,j,j,j,j),D.VA,!0,j),j,0,0,0),a4=x.W,a5=A.cW(0,new A.co(new A.u(j,j,j,j,j,new A.aY(B.b4,B.aR,B.Q,A.a([B.C.j(0.85),B.C.j(0.25),B.C.j(0.1)],a4),A3.rg,j),B.k),B.aH,j,j),j,0,0,0)
a4=A.cW(0,new A.co(new A.u(j,j,j,j,j,new A.aY(B.a8,B.aD,B.Q,A.a([B.j7.j(0.85),B.K,B.K],a4),j,j),B.k),B.aH,j,j),j,0,0,0)
w=x.p
v=A.a([],w)
if(!g)v.push(new A.dL(new C.cPX(a6),"Voltar",j))
else v.push(A7.nY)
u=k.w?B.o:B.C.j(0.4)
v.push(A.cL(j,A.r(j,D.brm,B.h,j,j,new A.u(u,j,A.ah(k.w?B.o:B.f.j(0.1),1),j,j,j,B.af),j,48,j,j,j,j,j,48),B.G,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new C.cPY(k),j,j,j,j,j,j,j,j,j,j,!1,B.aJ))
v=A.be(j,A.M(v,B.j,j,B.em,B.e,0,j,j),j,j,16,16,e+20,j)
u=g?40:20
t=g?40:20
s=A.d("Blog Jur\xeddico",j,j,j,j,j,A.ae(j,j,B.f,j,B.ab,j,j,j,i,j,j,g?34:26,B.bA,j,B.Y,j,1.05,!0,j,-0.4,j,j,j,j,j,j),j,j,j)
r=A.r(j,j,B.h,j,j,new A.u(B.f.j(0.4),j,j,A.p(999),j,j,B.k),j,34,j,j,j,j,j,2)
q=A.ae(j,j,B.f.j(0.9),j,B.ab,j,j,j,i,j,j,12,B.bA,j,j,j,1.25,!0,j,j,j,j,j,j,j,j)
t=A.a([new E.da(new A.aN(B.U,j,B.Z,B.v,A.a([new A.C(new A.O(0,a1,0,0),a2,j),A.be(j,A.r(j,new A.aN(B.U,j,B.Z,B.v,A.a([a3,a5,a4,D.drC,Y.w0,v,A.be(36,A.x(A.a([s,B.X,new A.b4(B.on,A.M(A.a([r,B.ad,A.Z(A.Bm(B.cn,j,j,j,B.e1,j,j,!0,j,A.bA(A.a([D.dT2,A.bA(j,j,j,j,j,j,j,j,j,D.awt,""+k.gawx().length+" trilhas"),D.dTt,A.bA(j,j,j,j,j,j,j,j,j,D.awt,""+k.d.length+" artigos"),D.dSw],x.R),j,j,j,j,j,j,j,j,q,j),B.ag,j,j,B.aT,B.bP),1)],w),B.j,j,B.d,B.e,0,j,j),j)],w),B.n,j,B.d,B.e,0,B.i),j,j,u,t,j,j)],w),j),B.a1,j,j,Aj.x9,j,d,j,j,j,j,j,j),j,j,0,0,0,j)],w),j),j)],w)
if(k.w){a1=A.p(16)
a2=A.ah(B.o.j(0.3),1)
t.push(new E.da(new A.C(new A.O(f,16,f,0),A.r(j,A.x(A.a([D.dHi,B.M,A.d("Artigos profundos, did\xe1ticos e sem juridiqu\xeas, divididos em trilhas fundamentais. Cada trilha re\xfane artigos com tabelas comparativas, exemplos pr\xe1ticos e an\xe1lises dos bastidores do poder.",j,j,j,j,j,A.ae(j,j,B.f.j(0.65),j,j,j,j,j,j,j,j,12,j,j,j,j,1.55,!0,j,j,j,j,j,j,j,j),j,j,j)],w),B.n,j,B.d,B.e,0,B.i),B.h,j,j,new A.u(B.y,j,a2,a1,j,j,B.k),j,j,j,j,B.ac,j,j,j),j),j))}if(k.d.length!==0&&k.x.length===0)for(p=0;p<5;++p){o=D.adA[p]
if(B.c.aO(k.d,new C.cPZ(o)))t.push(new E.da(k.bhu(o,f),j))}a1=A.a([],w)
a2=A.a([A_.S1,D.dzu,D.dtM],x.L)
for(a3=k.gawx(),a4=a3.length,p=0;p<a3.length;a3.length===a4||(0,A.I)(a3),++p){n=a3[p]
a2.push(new A.Y(n,n))}a3=a2.length
p=0
for(;p<a2.length;a2.length===a3||(0,A.I)(a2),++p){m=a2[p]
a4=m.a
a5=k.z===a4?B.o:B.qf
v=new A.ap(999,999)
l=new A.as(B.f.j(0.1),1,B.D,-1)
a4=k.z===a4?B.f:B.a2
a1.push(new A.C(Ai.iG,A.cL(j,A.r(B.x,A.d(m.b,j,j,j,j,j,new A.t(!0,a4,j,j,j,j,12.5,B.p,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j),B.h,j,P.q3,new A.u(a5,j,new A.bq(l,l,l,l),new A.ay(v,v,v,v),j,j,B.k),j,j,j,j,A0.ya,j,j,j),B.G,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new C.cQ_(k,m),j,j,j,j,j,j,j,j,j,j,!1,B.aJ),j))}t.push(new E.da(new A.C(new A.O(f,24,f,0),A.x(A.a([A.dF(A.M(a1,B.j,j,B.d,B.e,0,j,j),j,B.G,j,j,j,j,!1,B.F),B.aE],w),B.n,j,B.d,B.e,0,B.i),j),j))
if(k.f&&k.d.length===0)t.push(new A.ip(new A.O(f,0,f,110),new A.r_(new A.oS(new C.cQ0(),3,!0,!0,!0,0,A.x4(),j),j),j))
else{a1=a0.length
if(a1===0)t.push(D.dOO)
else if(g){if(a1>60)a1=60
h=A.ac(a6,B.T,h).w
a2=A.cA(a6,B.bv)
a2=a2==null?j:a2.gc_()
t.push(new A.ip(new A.O(f,0,f,110),W.aDp(!0,!0,new A.kA(3,14,14,1,C.ebu((a2==null?B.aT:a2).aW(0,1),(h.a.a-f*2-28)/3)),new C.cQ1(k,a0),a1),j))}else{h=a1>60?60:a1
t.push(new A.ip(new A.O(f,0,f,110),X.JM(new C.cQ2(k,a0),h,j,new C.cQ3()),j))}}return A.r(j,E.nN(j,j,j,j,t),B.h,B.L,j,j,j,j,j,j,j,j,j,j)},
bhu(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.d,i=A.a2(j).i("R<1>"),h=A.G(new A.R(j,new C.cPN(d),i),i.i("J.E"))
if(h.length===0)return B.b5
j=d.a
w=j==="casos-juridicos"?248:228
i=d.e
v=A.a([i.j(0.92),A1.YX],x.W)
u=A.ah(d.f.j(0.45),1)
t=A.p(20)
s=A.a([new A.bv(0,B.ap,i.j(0.35),B.fP,22)],x.V)
r=B.C.j(0.32)
q=A.ah(B.f.j(0.35),1)
p=A.p(16)
p=A.r(k,A.al(d.d,B.f,k,k,k,28),B.h,k,k,new A.u(r,k,q,p,k,k,B.k),k,52,k,k,k,k,k,52)
q=x.p
r=A.Z(A.x(A.a([A.d(d.b,k,k,k,k,k,D.e5I,k,k,k),B.cx,A.d(d.c,k,k,k,k,k,A.ae(k,k,B.f.j(0.82),k,k,k,k,k,k,k,k,12,k,k,k,k,1.35,!0,k,k,k,k,k,k,k,k),k,k,k)],q),B.n,k,B.d,B.e,0,B.i),1)
o=A.p(999)
n=h.length
m=n===1?"artigo":"artigos"
v=A.r(k,A.M(A.a([p,B.cf,r,B.ad,A.cL(k,A.r(B.x,A.d(""+n+" "+m,k,k,k,k,k,A.ae(k,k,i,k,k,k,k,k,k,k,k,11.5,k,k,B.p,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),B.h,k,P.q3,new A.u(B.f,k,k,o,k,k,B.k),k,k,k,k,B.oU,k,k,k),B.G,!1,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,new C.cPO(l,h),k,k,k,k,k,k,k,k,k,k,!1,B.aJ)],q),B.j,k,B.d,B.e,0,k,k),B.h,k,k,new A.u(k,k,u,t,s,new A.aY(B.aN,B.b2,B.Q,v,k,k),B.k),k,k,k,k,B.ac,k,k,k)
s=l.c
s.toString
s=A.cA(s,B.bv)
i=s==null?k:s.gc_()
return A.x(A.a([new A.C(new A.O(e,24,e,0),v,k),B.a7,new A.aa(k,C.ebu((i==null?B.aT:i).aW(0,1),w),G.fO(!0,k,k,new C.cPP(l,h,w),A.c3(h,0,A.cw(10,"count",x.r),A.a2(h).c).gD(0),k,new A.O(e,0,0,0),k,B.pX,B.F,new C.cPQ(),!1),k)],q),B.n,new A.z("carrossel-blog-"+j,x.O),B.d,B.e,0,B.i)},
aww(d,e,f){var w,v,u,t,s,r,q=null,p=d.e,o=C.eU5(p),n=o.a==="casos-juridicos",m=A.p(20),l=n?o.e.j(0.85):B.f.j(0.1)
l=A.ah(l,n?1.6:1)
w=n?A.a([new A.bv(0,B.ap,o.e.j(0.38),B.fP,22)],x.V):q
v=x.p
u=A.a([],v)
t=d.d
if(t.length!==0)u.push(C.dJ4(t,720))
else u.push(A.r(q,q,B.h,D.Z8,q,q,q,q,q,q,q,q,q,q))
if(n)B.c.v(u,A.a([A.cW(0,new A.co(new A.u(q,q,q,q,q,new A.aY(B.aR,B.b4,B.Q,A.a([B.K,B.C.j(0.18),D.Z8.j(0.88)],x.W),B.dF,q),B.k),B.aH,q,q),q,0,0,0),A.be(12,A.mF(-0.04,A.r(q,D.efZ,B.h,q,q,new A.u(B.cV,q,q,A.p(4),A.a([new A.bv(0,B.ap,B.C.j(0.45),B.lD,8)],x.V),q,B.k),q,q,q,q,Ac.kv,q,q,q)),q,q,12,q,q,q)],v))
if(f!=null){t=B.cV.j(0.9)
s=A.ah(B.c6.j(0.4),1)
r=A.p(999)
u.push(A.be(q,A.r(B.x,A.d(A.n(f),q,q,q,q,q,D.e5L,q,q,q),B.h,q,D.aHk,new A.u(t,q,s,r,q,q,B.k),q,q,q,q,B.h4,q,q,q),q,q,10,q,10,q))}if(this.e.k(0,A.n(d.a)))u.push(A.be(q,A.r(q,D.ehz,B.h,q,q,new A.u(B.o,q,q,A.p(999),q,q,B.k),q,q,q,q,B.h4,q,q,q),q,q,q,10,10,q))
t=A.a([],v)
if(p.length!==0)t.push(A.d(p.toUpperCase(),q,1,B.w,q,q,A.ae(q,q,o.f,q,q,q,q,q,q,q,q,10,q,q,B.Y,q,q,!0,q,1.2,q,q,q,q,q,q),q,q,q))
t.push(B.ah)
t.push(A.d(C.eU7(d.b),q,2,B.w,q,q,D.dV9,q,q,q))
p=d.c
if(p.length!==0)B.c.v(t,A.a([B.ah,A.d(p,q,2,B.w,q,q,A.ae(q,q,B.f.j(0.6),q,q,q,q,q,q,q,q,12.5,q,q,q,q,1.45,!0,q,q,q,q,q,q,q,q),q,q,q)],v))
t.push(B.z)
p=A.a([],v)
s=d.f
if(s.length!==0)B.c.v(p,A.a([D.bpl,Ad.iT,new A.bO(1,B.al,A.d(s+" min",q,1,B.w,q,q,B.pK,q,q,q),q)],v))
p.push(B.bE)
if(d.r.length!==0)B.c.v(p,A.a([D.bs1,B.O],v))
p.push(D.b9a)
p.push(D.brJ)
t.push(A.M(p,B.j,q,B.d,B.e,0,q,q))
return A.cL(q,A.r(q,A.x(A.a([new I.j_(1.7777777777777777,new A.aN(B.U,q,B.bZ,B.v,u,q),q),new A.C(B.ac,A.x(t,B.n,q,B.d,B.e,0,B.i),q)],v),B.n,q,B.d,B.e,0,B.i),B.a1,q,q,new A.u(B.y,q,l,m,w,q,B.k),q,q,q,q,q,q,q,e),B.G,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new C.cPR(this,d),q,q,q,q,q,q,q,q,q,q,!1,B.aJ)},
awv(d){return this.aww(d,null,null)}}
C.So.prototype={
K(){return new C.ahj(A.pe(),new A.c8(null,x.A),A.DX(0,1),A.pe(),B.t)}}
C.ahj.prototype={
a2(){var w,v=this
v.a7()
if(A.n(v.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a3n(v.a.c.a)!=null){w=C.a3n(v.a.c.a)
w=w==null?null:w.f
v.d=w==null?y.c:w
v.e=!1}v.ID()
w=v.f
v.y=w.ga9w().cQ(new C.c9R(v))
w=w.aa
v.z=new A.dW(w,w.$ti.i("dW<1>")).cQ(new C.c9S(v))
v.Zc()
v.GP()},
p(){var w=this,v=w.dy
if(v!=null)v.T(0)
v=w.y
if(v!=null)v.T(0)
v=w.z
if(v!=null)v.T(0)
w.as.p()
w.at.p()
w.f.p()
w.a5()},
bKP(){$.aJ.p1$.push(new C.c9K(this))},
ID(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$ID=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.ax){w=1
break}t=4
o=r.at
w=7
return A.b(o.abG(A.FM().aj("assets/assets/audio/blog/transicao-pagina.mp3").n(0),!1),$async$ID)
case 7:w=8
return A.b(o.hf(0.32),$async$ID)
case 8:r.ax=!0
t=2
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
return A.k($async$ID,v)},
Jh(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Jh=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=3
return A.b(r.ID(),$async$Jh)
case 3:if(!r.ax){w=1
break}t=5
o=r.at
w=8
return A.b(o.fS(0,B.a_),$async$Jh)
case 8:w=9
return A.b(o.hf(0.32),$async$Jh)
case 9:o.e5(0).bU(new C.c9M())
t=2
w=7
break
case 5:t=4
m=s.pop()
q=A.a0(m)
p=A.ak(m)
w=7
break
case 4:w=2
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Jh,v)},
Q5(d){var w,v,u=this,t=B.m.U(d,0,1+(u.e?B.t:C.b_w(u.d)).length-1)
if(t===u.ay||u.as.f.length===0)return
w=u.c
w.toString
v=u.as
if(A.ac(w,B.aw,x.w).w.ax)v.a89(t)
else v.zf(t,B.aA,A8.lh)},
bco(d){var w=this
if(d===w.ay)return
w.l(new C.c9w(w,d))
w.Jh()},
auL(d){var w,v,u=this,t=A.n(u.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a3n(u.a.c.a)!=null?2:1
if(d<t)w=0
else{v=u.e?B.t:C.b_w(u.d)
w=1+C.eQd(v,d-t)}if(w!==u.ay)u.Q5(w)
else u.bKP()},
bcg(d){var w,v,u,t=this
if(d instanceof A.pJ){t.ch=0
return!1}if(d instanceof A.w9){t.ch=t.ch+d.e
w=new A.aK(Date.now(),0,!1)
v=t.CW
u=v==null||w.cX(v).a>65e4
if(u&&t.ch>48){t.CW=w
t.ch=0
t.Q5(t.ay+1)}else if(u&&t.ch<-48){t.CW=w
t.ch=0
t.Q5(t.ay-1)}}return!1},
Zc(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$Zc=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(A.n(r.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a3n(r.a.c.a)!=null){n=C.a3n(r.a.c.a)
n=n==null?null:n.f
r.d=n==null?y.c:n
if(r.c!=null)r.l(new C.c9D(r))
w=1
break}t=4
n=$.b_().b
n===$&&A.f()
n=n.a0("blog_edicao_posts").az(0,"conteudo_md")
m=r.a.c.a
w=7
return A.b(n.a9("id",m==null?A.TJ(m):m).eq().aF(0,B.bf),$async$Zc)
case 7:q=e
n=q
r.d=C.a3f(n==null?null:J.w(n,"conteudo_md"))
t=2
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
case 6:if(r.c!=null)r.l(new C.c9E(r))
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Zc,v)},
Cj(d){return this.bAV(d)},
bAV(d){var w=0,v=A.l(x.P),u,t,s,r,q,p
var $async$Cj=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=3
return A.b(F.aqO(d),$async$Cj)
case 3:p=f
if(p==null||p.length===0){u=A.H(x.N,x.z)
w=1
break}try{t=B.R.bu(0,p,null)
s=x.N
r=x.z
s=x.f.b(t)?A.bR(t,s,r):A.H(s,r)
u=s
w=1
break}catch(o){u=A.H(x.N,x.z)
w=1
break}case 1:return A.j(u,v)}})
return A.k($async$Cj,v)},
GP(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$GP=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(O.mO("blog_favoritos_v1",null,null),$async$GP)
case 2:t=e
w=3
return A.b(u.Cj("blog_avaliacoes_v1"),$async$GP)
case 3:s=e
w=4
return A.b(u.Cj("blog_comentarios_v1"),$async$GP)
case 4:r=e
if(u.c!=null)u.l(new C.c9C(u,t,s,r))
return A.j(null,v)}})
return A.k($async$GP,v)},
NR(d){return this.bdL(d)},
bdL(d){var w=0,v=A.l(x.H),u=this,t
var $async$NR=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.Cj("blog_avaliacoes_v1"),$async$NR)
case 2:t=f
J.bn(t,A.n(u.a.c.a),B.m.U(d,1,5))
w=3
return A.b(F.U9("blog_avaliacoes_v1",B.R.bh(t,null)),$async$NR)
case 3:if(u.c!=null)u.l(new C.c9x(u,d))
return A.j(null,v)}})
return A.k($async$NR,v)},
GW(d){return this.bjk(d)},
bjk(d){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$GW=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=B.b.q(d)
if(q.length===0){w=1
break}w=3
return A.b(t.Cj("blog_comentarios_v1"),$async$GW)
case 3:s=f
r=A.G(t.db,x.N)
r.push(q)
J.bn(s,A.n(t.a.c.a),r)
w=4
return A.b(F.U9("blog_comentarios_v1",B.R.bh(s,null)),$async$GW)
case 4:if(t.c!=null)t.l(new C.c9F(t,r))
case 1:return A.j(u,v)}})
return A.k($async$GW,v)},
b8m(){var w=null,v=this.c
v.toString
A.dp(B.qf,w,new C.c9i(this),w,v,!0,!0,!1,B.py,w,w,!1,!1,x.H)},
bej(){var w=null,v=new A.ci(B.aQ,$.aD()),u=this.c
u.toString
A.dp(B.qf,w,new C.c9q(this,v),w,u,!0,!0,!0,B.py,w,w,!1,!1,x.H).fj(v.geh())},
Cn(d){var w,v=this
if(v.c==null)return
w=v.dy
if(w!=null)w.T(0)
v.l(new C.c9I(v,d))
v.dy=A.cx(B.a9,new C.c9J(v))},
NS(){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$NS=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=J
w=2
return A.b(O.mO("blog_favoritos_v1",null,null),$async$NS)
case 2:t=q.tK(e)
s=u.cx
r=u.a
if(s)t.H(0,A.n(r.c.a))
else t.E(0,A.n(r.c.a))
s=A.G(t,A.N(t).c)
w=3
return A.b(At.zq("blog_favoritos_v1",s,null,null),$async$NS)
case 3:if(u.c!=null){u.l(new C.c9G(u))
u.Cn(u.cx?"Artigo favoritado.":"Artigo removido dos favoritos.")}return A.j(null,v)}})
return A.k($async$NS,v)},
Zd(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Zd=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
p=$.ro()
o=s.a.c
n=o.b
w=6
return A.b(p.hr(0,A6.t9(null,null,n,n+"\n\n"+o.c)),$async$Zd)
case 6:u=1
w=5
break
case 3:u=2
l=t.pop()
r=A.a0(l)
q=A.ak(l)
if(s.c!=null)s.Cn("N\xe3o foi poss\xedvel abrir o compartilhamento agora.")
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Zd,v)},
Zh(d,e,f,g){var w=null,v=A.p(999),u=A.al(d,g?B.c6:B.f,w,w,w,23)
return A.o3(A.az(!1,v,!0,new A.aa(w,58,A.x(A.a([u,B.cx,A.db(B.x,A.d(e,w,1,w,w,w,A.ae(w,w,g?B.c6:B.f,w,w,w,w,w,w,w,w,11,w,w,B.p,w,1.1,!0,w,w,w,w,w,w,w,w),w,w,w),B.h,B.aL)],x.p),B.j,w,B.am,B.e,0,B.i),w),w,!0,w,w,w,w,w,w,w,w,w,w,w,f,w,w,w,w,w,w,w),e)},
bey(d,e,f){return this.Zh(d,e,f,!1)},
awQ(d,e,f,g,h,i){var w=null,v=e?B.o:B.o.j(0.35),u=e?8:0,t=B.o.j(0.5),s=e?d:new C.c9y(this,f)
return A.o3(A.aX(!1,B.H,!0,w,A.az(!1,w,!0,new A.aa(48,48,A.al(h,B.f.j(e?1:0.45),w,w,w,22),w),B.b1,!0,w,w,w,w,g,w,w,w,w,w,w,s,w,w,w,w,w,w,w),B.h,v,u,w,t,B.b1,w,w,B.S),i)},
beD(){var w=this,v=w.awQ(new C.c9z(w),w.ay>0,"Voc\xea j\xe1 est\xe1 na primeira tela do artigo.",D.fba,B.qV,"Voltar tela"),u=w.ay
return A.x(A.a([v,B.X,w.awQ(new C.c9A(w),u<1+(w.e?B.t:C.b_w(w.d)).length-1,"Voc\xea j\xe1 est\xe1 na \xfaltima tela do artigo.",D.fd6,An.qU,"Descer tela")],x.p),B.j,null,B.d,B.E,0,B.i)},
rE(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j
var $async$rE=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=r.r?3:4
break
case 3:++r.fr
w=5
return A.b(r.f.dg(0),$async$rE)
case 5:if(r.c!=null)r.l(new C.c9s(r))
w=1
break
case 4:m=r.a.c
q=C.ecM(m.r,m.a)
if(J.aq(q)===0){r.Cn("A narra\xe7\xe3o gravada deste artigo ainda est\xe1 sendo gerada.")
w=1
break}p=++r.fr
if(r.c!=null){r.l(new C.c9t(r))
r.auL(r.x)}t=7
w=!r.w?10:11
break
case 10:m=J.zF(q,"assets/")
w=m?12:14
break
case 12:w=15
return A.b(r.f.abG(A.FM().aj("assets/"+q).n(0),!1),$async$rE)
case 15:w=13
break
case 14:m=r.f
w=J.zF(q,"assets/")?16:18
break
case 16:w=19
return A.b(m.aZK(q,!1),$async$rE)
case 19:w=17
break
case 18:w=20
return A.b(m.abG(q,!1),$async$rE)
case 20:A.a5x(q,!1)
case 17:case 13:r.w=!0
case 11:if(!J.B(p,r.fr)||r.c==null){w=1
break}m=r.f
w=21
return A.b(m.hf(1),$async$rE)
case 21:w=22
return A.b(m.hq(1),$async$rE)
case 22:l=m.k3
w=(l.e.b!==B.bg?l.gB(0):null).a.a===B.mE?23:24
break
case 23:w=25
return A.b(m.fS(0,B.a_),$async$rE)
case 25:case 24:if(!J.B(p,r.fr)||r.c==null){w=1
break}m.e5(0).bU(new C.c9u(r,p))
t=2
w=9
break
case 7:t=6
j=s.pop()
o=A.a0(j)
n=A.ak(j)
m=r.w=!1
if(r.c!=null?J.B(p,r.fr):m){r.l(new C.c9v(r))
r.Cn("A narra\xe7\xe3o n\xe3o conseguiu come\xe7ar agora.")}w=9
break
case 6:w=2
break
case 9:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$rE,v)},
bOV(){var w,v,u,t,s,r=this,q=null,p=new C.c9L(r),o=r.c
o.toString
w=x.w
o=A.ac(o,B.T,w).w
v=r.c
v.toString
v=B.m.U(B.l.ab(o.a.a*A.ac(v,B.f2,w).w.b),720,1600)
o=x.V
u=A.mF(-0.035,A.r(q,D.e9z,B.h,q,q,new A.u(B.cV,q,q,A.p(4),A.a([new A.bv(0,B.ap,B.C.j(0.5),B.nN,12)],o),q,B.k),q,q,q,q,B.uu,q,q,q))
t=r.c
t.toString
w=A.ac(t,B.T,w).w
t=A.p(6)
o=A.a([new A.bv(0,B.ap,B.C.j(0.55),B.rF,24)],o)
s=x.p
return new A.fi(r.gad7(),new A.aN(B.U,q,B.bZ,B.v,A.a([new T.a68(D.b5Z,new A.nR(y.h,B.aV,B.x,v,B.aY,q,q,q,q),q),D.b_i,A.dF(A.x(A.a([u,new A.aa(q,w.a.b*0.24,q,q),A.mF(-0.012,A.r(q,A.x(A.a([D.efE,B.z,p.$2(0,A.d(r.a.c.b,q,q,q,q,q,D.dV4,q,q,q)),B.a7,p.$2(1,A.d(r.a.c.c,q,q,q,q,q,D.dY5,q,q,q)),B.bK,D.dHj,B.X,D.ekb],s),B.n,q,B.d,B.e,0,B.i),B.h,q,q,new A.u(q,q,q,t,o,D.a4r,B.k),q,q,q,q,D.b4P,q,q,1/0))],s),B.n,q,B.d,B.e,0,B.i),q,B.G,q,D.b4F,B.m_,q,!1,B.B)],s),q),q,x.S)},
bOU(){var w,v,u,t,s,r,q,p=this,o=null
if(A.n(p.a.c.a)==="blog-casos-01-suzane-von-richthofen")w=p.bOV()
else{w=x.p
v=A.a([],w)
u=p.a.c.d
if(u.length!==0)v.push(A.dE(B.jD,new I.j_(1.7777777777777777,C.dJ4(u,1080),o),B.a1,o))
u=A.d(p.a.c.e.toUpperCase(),o,o,o,o,o,D.dZS,o,o,o)
t=p.x===0
s=t?p.Q:o
t=t?B.o.j(0.42):B.K
r=A.p(8)
s=A.a([u,B.M,A.r(o,A.d(p.a.c.b,o,o,o,o,o,D.dU6,o,o,o),B.h,o,o,new A.u(t,o,o,r,o,o,B.k),o,o,s,o,N.N1,o,o,o)],w)
u=p.a.c.f
if(u.length!==0)B.c.v(s,A.a([B.X,A.d(u+" min de leitura",o,o,o,o,o,B.bD,o,o,o)],w))
u=p.a.c.c
if(u.length!==0)B.c.v(s,A.a([B.bK,A.d(u,o,o,o,o,o,A.ae(o,o,B.f.j(0.82),o,o,o,o,o,o,o,o,16,o,o,o,o,1.65,!0,o,o,o,o,o,o,o,o),o,o,o)],w))
s.push(As.iU)
if(p.e)for(q=0;q<6;++q){w=new A.ap(8,8)
s.push(A.r(o,o,B.h,o,o,new A.u(B.f.j(0.07),o,o,new A.ay(w,w,w,w),o,o,B.k),o,16,o,B.bk,o,o,o,o))}else{u=C.b_w(p.d)
if(1+u.length>1)s.push(A.M(A.a([D.bpK,B.aS,A.Z(A.d("Des\xe7a para ler o artigo completo, tela por tela.",o,o,o,o,o,A.ae(o,o,B.f.j(0.75),o,o,o,o,o,o,o,o,13.5,o,o,B.p,o,o,!0,o,o,o,o,o,o,o,o),o,o,o),1)],w),B.j,o,B.d,B.e,0,o,o))}v.push(new A.C(D.b53,A.x(s,B.n,o,B.d,B.e,0,B.i),o))
w=new A.fi(p.gad7(),A.dF(A.x(v,B.n,o,B.d,B.e,0,B.i),o,B.G,o,B.W,B.m_,o,!1,B.B),o,x.S)}return w},
bP3(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="blog-casos-01-suzane-von-richthofen"
for(w=0,v=0;v<d;++v)w+=C.dNl(e[v]).length
u=C.dNl(e[d]).length
t=k.x
s=t-(A.n(k.a.c.a)===i?2:1)
r=s>=w&&s<w+u
t=A.n(k.a.c.a)===i?D.aJy:j
q=x.p
p=A.a([],q)
if(A.n(k.a.c.a)===i)p.push(A.cW(0,new C.a7D(d,j),j,0,0,0))
o=k.a.c
o=A.d(o.e.toUpperCase(),j,1,B.w,j,j,A.ae(j,j,A.n(o.a)===i?B.eT:B.c6,j,j,j,j,j,j,j,j,10.5,j,j,B.Y,j,j,!0,j,1.3,j,j,j,j,j,j),j,j,j)
n=e[d]
m=A.n(k.a.c.a)
l=r?k.Q:j
p.push(A.dF(A.x(A.a([o,B.ah,new C.a9b(n,w,s,l,m===i,k.gbBQ(),j)],q),B.n,j,B.d,B.e,0,B.i),j,B.G,j,D.b5a,B.m_,j,!1,B.B))
return new A.fi(k.gad7(),A.r(j,new A.aN(B.U,j,B.Z,B.v,p,j),B.h,j,j,t,j,j,j,j,j,j,j,j),j,x.S)},
A(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.e?B.t:C.b_w(i.d),f=1+g.length,e=A.ac(a3,B.T,x.w).w,d=A.Po(!1,B.v,i.as,new C.c9N(i,g),f,D.f4W,i.gbcn(),!0,B.B),a0=B.C.j(0.55),a1=A.ah(B.o.j(0.55),1),a2=A.p(999)
a2=A.be(h,A.r(h,A.d("Tela "+(i.ay+1)+" de "+f,h,h,h,h,h,D.dZW,h,h,h),B.h,h,h,new A.u(a0,h,a1,a2,h,h,B.k),h,h,D.f5X,h,B.fb,h,h,h),h,h,h,16,52,h)
a1=A.be(118,i.beD(),h,h,h,16,h,h)
a0=A.be(h,A.aR(A.o3(A.aX(!1,B.H,!0,h,A.az(!1,A.p(999),!0,new A.aa(64,48,A.aR(A.r(h,Q.Ez,B.h,h,h,new A.u(B.C.j(0.45),h,h,A.p(999),h,h,B.k),h,30,h,h,h,h,h,64),h,h,h),h),h,!0,h,h,h,h,D.f8Z,h,h,h,h,h,h,new C.c9O(a3),h,h,h,h,h,h,h),B.h,h,0,h,h,h,h,h,B.hw),"Abaixar artigo"),h,h,h),h,h,0,0,10,h)
w=B.y.j(0.97)
v=A.ah(B.o.j(0.45),1)
u=A.p(32)
t=x.V
s=A.a([new A.bv(0,B.ap,B.o.j(0.35),B.h8,34),B.WJ],t)
r=i.cx
q=r?B.df:B.c4
r=A.Z(i.Zh(q,"Favoritar",i.gbel(),r),1)
q=i.cy>0
p=q?K.hP:M.jh
q=A.Z(i.Zh(p,"Avaliar",i.gb8l(),q),1)
p=i.r
o=p?"Pausar narra\xe7\xe3o":"Ouvir narra\xe7\xe3o"
n=A.p(999)
m=i.gbbz()
l=A.ah(B.y,4)
t=A.a([new A.bv(0,B.ap,B.o.j(0.55),B.il,22)],t)
k=i.r
j=k?B.nx:B.dw
p=A.be(h,new A.DV(A.r(h,new A.ho(A.al(j,B.f,new A.z(k,x.l),h,h,34),A2.e4,h,B.aG,B.aG,A.zk(),A.jD(),h),B.h,h,h,new A.u(h,h,l,h,t,D.bXv,B.af),h,72,h,h,h,h,h,72),p,B.o,72,h),h,h,h,h,-56,h)
t=A.be(h,A.cL(B.cj,h,B.G,!1,D.fec,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,m,h,h,h,h,h,h,h,h,h,h,!1,B.aJ),116,h,0,0,-56,h)
l=x.p
l=A.a([d,a2,a1,a0,A.be(0,new A.bW(B.b4,h,h,new A.b4(B.Bz,new A.C(B.a_u,A.r(h,A.cg(!0,A.M(A.a([r,q,A.Z(A.o3(A.az(!1,n,!0,new A.aa(92,58,new A.aN(B.x,h,B.Z,B.h,A.a([p,t,A.be(0,A.d(k?"Pausar":"Ouvir",h,h,h,h,h,D.dWI,h,h,h),h,h,h,h,h,h)],l),h),h),h,!0,h,h,h,h,h,h,h,h,h,h,h,m,h,h,h,h,h,h,h),o),1),A.Z(i.bey(A9.mg,"Compartilhar",i.gbek()),1),A.Z(i.Zh(B.fK,"Comentar",i.gbei(),i.db.length!==0),1)],l),B.d8,h,B.d,B.e,0,h,h),B.W,!1),B.h,h,h,new A.u(w,h,v,u,s,h,B.k),h,h,D.f5S,B.Dr,B.dQ,h,h,h),h),h),h),h,h,0,0,h,h)],l)
if(i.dx!=null){d=B.y.j(0.97)
a0=A.ah(B.o.j(0.55),1)
a1=A.p(16)
a2=i.dx
a2.toString
l.push(A.be(132,new A.dZ(!0,A.by(h,h,h,A.r(h,A.d(a2,h,h,h,h,h,D.e3Z,h,h,h),B.h,h,h,new A.u(d,h,a0,a1,D.coD,h,B.k),h,h,D.f5G,h,Am.e5,h,h,h),!1,h,h,h,!1,h,!1,h,h,h,h,h,h,h,h,h,h,h,h,h,h,!0,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a6,h),h),h,h,16,76,h,h))}return new A.aa(h,e.a.b,new A.aN(B.U,h,B.Z,B.v,l,h),h)}}
C.a7D.prototype={
K(){return new C.aL0(null,null)}}
C.aL0.prototype={
gOR(){var w,v=this,u=v.d
if(u===$){w=A.ct(null,B.a_a,null,1,null,v)
v.d!==$&&A.ba()
v.d=w
u=w}return u},
b6(){var w,v,u=this
u.bL()
w=u.c
w.toString
if(A.ac(w,B.aw,x.w).w.ax)u.gOR().aX(0)
else{w=u.gOR()
v=w.r
if(!(v!=null&&v.a!=null))w.wR(0,!0)}},
p(){this.gOR().p()
this.b5u()},
A(d){var w=null
return new A.dZ(!0,new A.dM(A.dl(this.gOR(),new C.c8e(this),w,w),w),w)}}
C.aL1.prototype={
aM(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1
$.aH()
w=A.b3()
w.r=B.j7.j(0.045).gB(0)
for(v=a3.a,u=a3.b,t=34;t<v;t+=34)a2.bM(new A.v(t,0),new A.v(t,u),w)
for(s=34;s<u;s+=34)a2.bM(new A.v(0,s),new A.v(v,s),w)
$.aH()
r=A.b3()
r.r=B.eT.j(0.1).gB(0)
r.b=B.b8
r.c=2
q=v-58
p=u-150
a2.b0(new A.v(q,p),42,r)
a2.b0(new A.v(q,p),31,r)
o=A.b3()
o.r=B.eT.j(0.05).gB(0)
a2.b0(new A.v(v-6,70),54,o)
a2.b0(new A.v(2,u-90),64,o)
n=A.b3()
n.r=B.eT.j(0.16).gB(0)
p=this.b
m=46+26*p
q=v-13
a2.b7(A.d2(new A.ag(q,0,q+3.5,0+m),B.jx),n)
a2.b0(new A.v(v-11.2,m+3),3.4,n)
q=1-p
l=28+18*q
a2.b7(A.d2(new A.ag(2,0,5,0+l),B.jx),n)
a2.b0(new A.v(3.5,l+3),2.8,n)
k=A.b3()
k.r=B.eT.j(0.22).gB(0)
k.c=1.2
k.b=B.b8
v-=12
a2.bM(new A.v(12,120),new A.v(v,210),k)
a2.bM(new A.v(v,u-260),new A.v(12,u-170),k)
j=A.b3()
j.r=B.eT.j(0.5).gB(0)
j.c=1.6
j.b=B.b8
v=A.a([],x.g)
for(i=u-220,h=this.c,g=0;g<5;++g)v.push(new A.v(11+(B.m.a4(g+h,2)===0?0:5),90+g*i/4))
i=$.aH()
h=A.a([],x.v)
f=new A.bV(i.r,B.ao,null,null,h)
f.L(new A.cQ(B.c.gN(v).a,0))
for(i=v.length,e=0;e<v.length;v.length===i||(0,A.I)(v),++e){d=v[e]
a0=new A.bl(d.a,d.b)
h.push(a0)
a1=f.f
if(a1!=null)a0.cW(a1)
f.dl()}f.L(new A.bl(B.c.gam(v).a,u))
a2.bv(f,j)
for(g=0;g<v.length;++g){u=B.m.a4(g,2)===0?p:q
i=v[g]
$.aH()
h=new A.de(B.b3,B.aX,B.b9,B.ba,B.b7)
h.r=B.eT.j(0.28).gB(0)
a2.b0(i,5*(0.75+0.25*u),h)
h=v[g]
u=new A.de(B.b3,B.aX,B.b9,B.ba,B.b7)
u.r=B.eT.gB(0)
a2.b0(h,2.6,u)}},
cL(d){return d.b!==this.b||d.c!==this.c}}
C.a87.prototype={
A(d){var w=null
return new A.dZ(!0,A.mF(this.c,A.r(w,w,B.h,w,w,new A.u(w,w,w,A.p(4),A.a([new A.bv(0,B.ap,B.C.j(0.25),B.eI,3)],x.V),D.bXE,B.k),w,9,D.f82,w,w,w,w,34)),w)}}
C.aEf.prototype={
A(d){var w,v
if(A.ac(d,B.aw,x.w).w.ax)return this.d
w=this.c
v=B.m.U(w,0,8)*90
return A.kC(new C.bKB(v),this.d,B.aA,A.cy(0,0,620+v,0,0),new A.z("surgimento-caso-blog-"+w,x.O),new A.aZ(0,1,x.t),x.Y)},
glX(){return this.c}}
C.a9b.prototype={
K(){return new C.aNn()}}
C.aNn.prototype={
NQ(d){return this.b80(d)},
b80(d){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$NQ=A.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:n=A.jA(d)
m=!1
if(n!=null)p=n.gee()==="http"||n.gee()==="https"
else p=!1
w=p?2:3
break
case 2:u=5
w=8
return A.b(A.iW(n,B.ec,null),$async$NQ)
case 8:m=f
u=1
w=7
break
case 5:u=4
l=t.pop()
r=A.a0(l)
q=A.ak(l)
w=7
break
case 4:w=1
break
case 7:case 3:if(!m&&s.c!=null)s.a.w.$1("N\xe3o foi poss\xedvel abrir este link agora.")
return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$NQ,v)},
xJ(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=A.a([],x.R)
for(w=d;w.length!==0;){v=$.eia().bo(w)
if(v==null){m.push(new A.bm(w,n,n,B.a3,n,n,n,n,n,n,e))
break}u=v.b
t=u.index
if(t>0){s=B.b.Z(w,0,t)
m.push(new A.bm(s,n,n,B.a3,n,n,n,n,n,n,e))}s=u[1]
if(s!=null){r=u[2]
r.toString
q=s
q.toString
if(B.b.q(q).length===0)s="Abrir link"
else{s=s
s.toString}m.push(new A.uX(A.cL(n,A.d(s,n,n,n,n,n,e.Tp(B.c6,B.ab),n,n,n),B.G,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.cjN(this,r),n,n,n,n,n,n,n,n,n,n,!1,B.aJ),B.vY,B.bp,n))}else{s=u[3]
if(s!=null||u[4]!=null){p=s
if(p==null){s=u[4]
s.toString
p=s}s=A.S("[^a-zA-Z\xc0-\xff]",!0,!1,!1,!1)
o=A.a6(p,s,"")
s=e.pq(o.length>=3&&o===o.toUpperCase()?D.CB:B.c6,B.p)
m.push(new A.bm(p,n,n,B.a3,n,n,n,n,n,n,s))}else{s=u[5]
if(s!=null){r=e.aPf(B.t3)
m.push(new A.bm(s,n,n,B.a3,n,n,n,n,n,n,r))}else{s=u[6]
if(s!=null){r=e.JW(B.bA)
m.push(new A.bm(s,n,n,B.a3,n,n,n,n,n,n,r))}else{s=u[7]
if(s!=null){r=e.bYG(Ao.ev,"monospace",14)
m.push(new A.bm(s,n,n,B.a3,n,n,n,n,n,n,r))}else{s=u[8]
if(s!=null){s=s
s.toString
m.push(new A.uX(A.cL(n,A.d(s,n,n,n,n,n,e.Tp(B.c6,B.ab),n,n,n),B.G,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new C.cjO(this,s),n,n,n,n,n,n,n,n,n,n,!1,B.aJ),B.vY,B.bp,n))}}}}}}w=B.b.aA(w,t+u[0].length)}return m},
a34(d,e){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=C.efg(d),k=l.length
if(k===0)return new A.ajQ(!1,A.eF(A.bA(n.xJ(d,e),m,m,m,m,m,m,m,m,m,m),m,m,m,e,m))
w=n.d
k=w+k
n.d=k
v=n.a.e
u=v>=w&&v<k
t=A.a([],x.R)
for(k=e.b,v=x.q,s=0;s<l.length;++s){r=n.a
q=w+s===r.e
if(q)r=r.r?B.ai.j(0.45):B.o.j(0.48)
else r=m
if(q)p=A.a([new A.eI((n.a.r?B.ai:B.c6).j(0.85),B.N,12)],v)
else p=m
o=e.bYF(r,k,p)
B.c.v(t,n.xJ(l[s],o))
if(s<l.length-1)t.push(new A.bm(" ",m,m,B.a3,m,m,m,m,m,m,o))}return new A.ajQ(u,A.eF(A.bA(t,m,m,m,m,m,m,m,m,m,m),m,m,m,e,m))},
ZW(d){var w=d.a&&this.a.f!=null,v=d.b
return w?new A.h5(v,this.a.f):v},
awy(d){var w=B.b.q(d),v=x.e
w=A.G(new A.ab(A.a(B.b.Z(w,1,w.length-1).split("|"),x.s),new C.cjM(),v),v.i("at.E"))
return w},
beh(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=new C.cjF(e),h=new C.cjL(k,d,g)
if(d==="personagens"){w=A.a([i.$1(U.qZ),B.a7],x.p)
for(v=x.t,u=x.i,t=0;t<f.length;++t)w.push(new A.BY(new A.aZ(0,1,v),new C.cjG(),new A.e5(new C.cjH(k,f,t),j),B.aA,new A.b2(1000*(450+t*140)),j,j,u))
return h.$1(A.x(w,B.n,j,B.d,B.e,0,B.i))}if(d==="cenas"){w=i.$1(D.bnT)
return h.$1(A.x(A.a([w,B.ah,A.d("Arraste para o lado e veja as cenas reais",j,j,j,j,j,(k.a.r?D.hW:D.hX).zo(12.5,1.4),j,j,j),B.z,new A.aa(j,292,G.fO(!0,j,j,new C.cjI(k,f),f.length,new A.z("carrossel-cenas-blog-"+g,x.O),j,j,j,B.F,new C.cjJ(),!1),j)],x.p),B.n,j,B.d,B.e,0,B.i))}if(d==="destaque"){w=A.a([i.$1(Aq.lm),B.z],x.p)
for(v=f.length,s=0;s<f.length;f.length===v||(0,A.I)(f),++s){r=f[s]
u=(k.a.r?D.hW:D.hX).zo(16,1.55)
q=k.xJ(r,u)
w.push(new A.C(Z.kr,A.eF(new A.bm(j,q,j,B.a3,j,j,j,j,j,j,j),j,j,j,u,j),j))}return h.$1(A.x(w,B.n,j,B.d,B.e,0,B.i))}if(d==="quadros")return h.$1(A.x(A.a([i.$1(Ae.yI),B.a7,A.dn(new C.cjK(k,f))],x.p),B.n,j,B.d,B.e,0,B.i))
w=x.p
v=A.a([i.$1(B.ib),B.a7],w)
for(t=0;u=f.length,t<u;t=o){u=t===u-1?B.o.j(0.38):B.f.j(0.06)
p=new A.as(t===f.length-1?B.c6:B.o.j(0.45),1,B.D,-1)
q=new A.ap(16,16)
o=t+1
n=A.r(B.x,A.d(""+o,j,j,j,j,j,B.hV,j,j,j),B.h,j,j,D.aI2,j,28,j,j,j,j,j,28)
m=f[t]
l=(k.a.r?D.hW:D.hX).zo(15,1.5)
m=k.xJ(m,l)
u=A.a([A.r(j,new A.aV(B.F,B.d,B.e,B.n,j,B.i,j,0,A.a([n,B.ad,new A.aO(1,B.P,A.eF(new A.bm(j,m,j,B.a3,j,j,j,j,j,j,j),j,j,j,l,j),j)],w),j),B.h,j,j,new A.u(u,j,new A.bq(p,p,p,p),new A.ay(q,q,q,q),j,j,B.k),j,j,j,j,B.hO,j,j,1/0)],w)
if(t<f.length-1)u.push(D.aPq)
B.c.v(v,u)}return h.$1(A.x(v,B.n,j,B.d,B.e,0,B.i))},
A(c7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=this,c4=null,c5="|",c6=c3.a
c3.d=c6.d
c6=c6.c
w=C.eAj(A.a6(c6,"\r\n","\n")).split("\n")
c6=x.p
v=A.a([],c6)
for(u=x.T,t=x.V,s=x.O,r=x.E,q=x.s,p=0,o=0,n=0;m=w.length,n<m;){l=w[n]
k=B.b.q(l)
if(k.length===0){++n
continue}j=$.eiE().bo(k)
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
v.push(c3.beh(i,h,g,p))
p=e
continue}d=$.ej5().bo(k)
if(d!=null){m=d.b
l=m[1]
l.toString
a0=B.b.q(l)
l=c3.a.r
i=l?6:0
if(l){l=B.f.j(0.72)
a1=new A.as(B.eT.j(0.55),1,B.D,-1)
a2=new A.ap(20,20)
a2=new A.u(l,c4,new A.bq(a1,a1,a1,a1),new A.ay(a2,a2,a2,a2),A.a([new A.bv(0,B.ap,B.j7.j(0.18),B.fP,18)],t),c4,B.k)
l=a2}else l=c4
a2=new A.ap(16,16)
a3=a0.length===0
a4=a3?"Imagem do artigo":a0
m=m[2]
m.toString
m=A.nx(m)
a5=A.r(B.x,D.a3T,B.h,B.j7,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4)
m=A.a([A.r(c4,new A.tV(new A.ay(a2,a2,a2,a2),B.a1,new A.le(new A.t8(c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,!0,c4,c4,c4,c4,c4,c4,c4,a4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,c4,B.a6,c4,c4,c4,c4),!1,!1,c4,!1,!1,new I.j_(1.6,new A.nR(m,B.aV,B.x,1080,B.aY,c4,c4,a5,c4),c4),c4),c4),B.h,c4,c4,l,c4,c4,c4,c4,new A.O(i,i,i,i),c4,c4,c4)],c6)
if(!a3&&a0!=="imagem"&&a0!=="ilustracao")m.push(new A.C(V.Mu,A.d(a0,c4,c4,c4,c4,c4,D.e2I,B.I,c4,c4),c4))
v.push(new A.C(L.ks,A.x(m,B.j,c4,B.d,B.e,0,B.i),c4));++n
continue}i=!1
if(B.b.O(k,c5))if(B.b.cJ(k,c5)){i=l.length
if(1>i)A.aF(A.fy(1,0,i,c4,c4))
i=A.dD(l,c5,1)}a2=!1
if(i){i=n+1
if(i<m){i=w[i]
a2=A.S("^\\|[\\s:\\-|]+\\|$",!0,!1,!1,!1)
i=B.b.q(i)
i=a2.b.test(i)}else i=a2}else i=a2
if(i){a6=c3.awy(l)
n+=2
a7=A.a([],r)
for(;;){l=!1
if(n<m){i=w[n]
a2=B.b.q(i)
if(B.b.O(a2,c5))if(B.b.cJ(a2,c5)){l=i.length
if(1>l)A.aF(A.fy(1,0,l,c4,c4))
l=A.dD(i,c5,1)}}if(!l)break
a7.push(c3.awy(w[n]));++n}a8=o+1
m=c3.a.r?B.u6:D.aWn
a1=new A.as(B.o.j(0.55),1,B.D,-1)
l=new A.ap(18,18)
i=A.a([new A.bv(0,B.ap,B.o.j(0.22),B.il,18)],t)
a2=Al.bKV(B.o.j(0.35))
a3=c3.a.r?B.j7:D.aW8
a4=A.a([],c6)
for(a5=a6.length,a9=0;a9<a6.length;a6.length===a5||(0,A.I)(a6),++a9){b0=a6[a9]
b1=(c3.a.r?D.hW:D.hX).aPz(B.c6,13,B.p)
b2=c3.xJ(b0,b1)
a4.push(new A.C(B.ho,A.eF(new A.bm(c4,b2,c4,B.a3,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,b1,c4),c4))}a3=A.a([new H.k3(new A.u(a3,c4,c4,c4,c4,c4,B.k),a4)],u)
for(a4=a7.length,a9=0;a9<a7.length;a7.length===a4||(0,A.I)(a7),++a9){b3=a7[a9]
a5=A.a([],c6)
for(b0=0;b0<a6.length;++b0){b1=b0<b3.length?b3[b0]:""
b2=(c3.a.r?D.hW:D.hX).zo(13,1.45)
b1=c3.xJ(b1,b2)
a5.push(new A.C(B.ho,A.eF(new A.bm(c4,b1,c4,B.a3,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,b2,c4),c4))}a3.push(new H.k3(c4,a5))}v.push(A.r(c4,new A.JJ(B.F,!1,c4,c4,c4,H.ZM(a2,a3,c4,S.WV,Ak.t0),B.G,c4,c4),B.a1,c4,c4,new A.u(m,c4,new A.bq(a1,a1,a1,a1),new A.ay(l,l,l,l),i,c4,B.k),c4,c4,new A.z("tabela-blog-"+o,s),L.ks,c4,c4,c4,c4))
o=a8
continue}b4=$.ekq().bo(k)
if(b4!=null){m=b4.b
b5=m[1].length
m=m[2]
m.toString
l=A.S("[^a-zA-Z\xc0-\xff]",!0,!1,!1,!1)
b6=A.a6(m,l,"")
b7=b6.length>=3&&b6===b6.toUpperCase()
l=b5===1
if(l)i=24
else i=b5===2?20:16
a2=c3.a.r
a3=a2?D.hW:D.hX
if(l)a4=24
else a4=b5===2?20:18
a5=b7?0.4:0
if(a2)l=D.aWA
else if(l)l=B.c6
else l=b5===2?D.CB:B.c6
v.push(new A.C(new A.O(0,i,0,10),c3.ZW(c3.a34(m,a3.bZ8(l,B.ab,"PlusJakartaSans",a4,B.Y,1.25,a5))),c4));++n
continue}f=$.ejc().bo(k)
b8=$.ejS().bo(k)
m=f==null
if(!m||b8!=null){b9=!m?"\u2022":A.n(b8.b[1])+"."
c0=m?c4:f.b[1]
if(c0==null){m=b8.b[2]
m.toString
c0=m}m=A.d(b9,c4,c4,c4,c4,c4,(c3.a.r?D.hW:D.hX).pq(B.c6,B.p),c4,c4,c4)
v.push(new A.C(D.b5N,new A.aV(B.F,B.d,B.e,B.n,c4,B.i,c4,0,A.a([new A.aa(24,c4,m,c4),new A.aO(1,B.P,c3.ZW(c3.a34(c0,c3.a.r?D.hW:D.hX)),c4)],c6),c4),c4));++n
continue}if(B.b.O(k,"> ")){m=B.o.j(0.1)
l=B.b.aA(k,2)
v.push(A.r(c4,c3.ZW(c3.a34(l,c3.a.r?D.hW:D.hX)),B.h,c4,c4,new A.u(m,c4,D.aGV,D.aGe,c4,c4,B.k),c4,c4,c4,B.i8,B.y8,c4,c4,c4));++n
continue}if(k==="---"||k==="***"){v.push(D.b0l);++n
continue}c1=B.b.O(k,"Foto:")||B.b.O(k,"Fonte:")||B.b.O(k,"Legenda:")||B.b.O(k,"Figura")
m=c1?0:16
if(c1){l=(c3.a.r?D.hW:D.hX).bYK(B.a2,12,B.bA)
i=c3.xJ(k,l)
l=new A.cV(B.x,c4,c4,A.eF(new A.bm(c4,i,c4,B.a3,c4,c4,c4,c4,c4,c4,c4),c4,c4,c4,l,c4),c4)}else l=c3.ZW(c3.a34(k,c3.a.r?D.hW:D.hX))
v.push(new A.C(new A.O(0,m,0,16),l,c4));++n}if(c3.a.r){c6=A.a([],c6)
for(c2=0;c2<v.length;++c2)c6.push(new C.aEf(c2,v[c2],c4))}else c6=v
return A.x(c6,B.n,c4,B.d,B.e,0,B.i)}}
C.aoS.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bV()
this.bT()
this.cV()}}
C.Lb.prototype={
amf(d){return B.c.aO(this.r,new C.bSe(B.b.q(d).toLowerCase()))},
gaq(){return this.b}}
C.Hd.prototype={
gaq(){return this.b}}
var z=a.updateTypes(["A(tq)","a9<~>()","~()","V<c,@>(tq)","So(D)","~(o)","A(jn)","~(c)","tq(V<c,@>)"])
C.dO5.prototype={
$1(d){return d.dr(0).toUpperCase()},
$S:14}
C.dO1.prototype={
$1(d){var w=d.dr(1)
w.toString
if(B.b.q(w).length===0)w="Abrir link"
else{w=d.dr(1)
w.toString}return w},
$S:14}
C.dJ5.prototype={
$2(d,e){return d+e},
$S:48}
C.dLK.prototype={
$1(d){var w=B.b.q(d),v=A.S("^!\\[[^\\]]*\\]\\([^)\\s]+\\)$",!0,!1,!1,!1)
if(v.b.test(w))return 300
if(B.b.O(w,"Foto:"))return 90
if(B.b.O(w,":::cenas"))return 700
if(B.b.O(w,":::personagens"))return 900
if(B.b.O(w,":::"))return 300+B.l.ab(w.length*0.4)
if(B.b.O(w,"|"))return 380+B.l.ab(w.length*0.5)
v=A.S("^#{1,6}\\s",!0,!1,!1,!1)
if(v.b.test(w))return 150+w.length
return w.length+70},
$S:88}
C.dLJ.prototype={
$0(){var w=this.a,v=w.a
if(v.length===0)return
this.b.push(B.c.a3(v,"\n\n"))
w.a=A.a([],x.s)
w.b=0},
$S:0}
C.dyC.prototype={
$1(d){var w=d.a
return A.n(w)!=="blog-casos-01-suzane-von-richthofen"&&C.a3n(w)==null&&!D.dKd.k(0,B.b.q(d.e))},
$S:z+0}
C.cPH.prototype={
$0(){var w=this.a,v=J.dv(x.j.a(B.R.bu(0,this.b,null)),x.P),u=A.N(v).i("ab<b0.E,tq>")
v=A.G(new A.ab(v,C.ebM(),u),u.i("at.E"))
w.d=C.dUb(v)
w.f=!1},
$S:0}
C.cPI.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.cPJ.prototype={
$1(d){return d.aE()},
$S:z+3}
C.cPK.prototype={
$0(){var w=this.a
w.d=C.dUb(this.b)
w.f=!1},
$S:0}
C.cPL.prototype={
$0(){var w=this.a
w.d=C.dUb(w.d)
w.r=w.f=!1},
$S:0}
C.cPS.prototype={
$1(d){var w=this.a
if(w.z==="nao-lidos"&&w.e.k(0,A.n(d.a)))return!1
w=w.z
if(w!=="todas"&&w!=="nao-lidos"&&w!=="em-alta")if(d.e!==w)return!1
w=this.b
if(w.length===0)return!0
return B.b.k(d.b.toLowerCase(),w)||B.b.k(d.c.toLowerCase(),w)||B.b.k(d.e.toLowerCase(),w)},
$S:z+0}
C.cPF.prototype={
$0(){},
$S:0}
C.cPG.prototype={
$1(d){return new C.So(this.a,null)},
$S:z+4}
C.cPW.prototype={
$1(d){var w=this.a
return w.l(new C.cPV(w,d))},
$S:3}
C.cPV.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cPX.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.cPY.prototype={
$0(){var w=this.a
return w.l(new C.cPU(w))},
$S:0}
C.cPU.prototype={
$0(){var w=this.a
return w.w=!w.w},
$S:0}
C.cPZ.prototype={
$1(d){return this.a.amf(d.e)},
$S:z+0}
C.cQ_.prototype={
$0(){var w=this.a
return w.l(new C.cPT(w,this.b))},
$S:0}
C.cPT.prototype={
$0(){return this.a.z=this.b.a},
$S:0}
C.cQ0.prototype={
$2(d,e){var w=null
return A.r(w,w,B.h,w,w,new A.u(B.f.j(0.06),w,w,A.p(20),w,w,B.k),w,220,w,B.hN,w,w,w,w)},
$S:128}
C.cQ1.prototype={
$2(d,e){return this.a.awv(this.b[e])},
$S:23}
C.cQ3.prototype={
$2(d,e){return B.a7},
$S:11}
C.cQ2.prototype={
$2(d,e){return this.a.awv(this.b[e])},
$S:23}
C.cPN.prototype={
$1(d){return this.a.amf(d.e)},
$S:z+0}
C.cPO.prototype={
$0(){var w=this.a
return w.l(new C.cPM(w,this.b))},
$S:0}
C.cPM.prototype={
$0(){return this.a.z=B.c.gN(this.b).e},
$S:0}
C.cPQ.prototype={
$2(d,e){return B.cf},
$S:11}
C.cPP.prototype={
$2(d,e){return this.a.aww(this.b[e],this.c,e+1)},
$S:23}
C.cPR.prototype={
$0(){return this.a.Na(this.b)},
$S:0}
C.c9R.prototype={
$1(d){var w,v,u,t=this.a
if(!t.w||!t.r||t.c==null)return
w=A.a([t.a.c.b],x.s)
if(A.n(t.a.c.a)==="blog-casos-01-suzane-von-richthofen"||C.a3n(t.a.c.a)!=null)w.push(t.a.c.c)
v=t.d
B.c.v(w,C.dNl(v.length===0?t.a.c.c:v))
v=t.f.k3
u=C.eOn(w,(v.e.b!==B.bg?v.gB(0):null).a.e,d)
if(u>=0&&u!==t.x){t.l(new C.c9Q(t,u))
t.auL(u)}},
$S:5}
C.c9Q.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.c9S.prototype={
$1(d){var w=this.a
if(w.c==null||!w.w)return
if(d.b===B.mE)w.l(new C.c9P(w))},
$S:172}
C.c9P.prototype={
$0(){var w=this.a
w.r=!1
w.x=-1},
$S:0}
C.c9K.prototype={
$1(d){var w=this.a,v=$.aJ.aR$.x.h(0,w.Q)
if(v==null||w.c==null)return
w=w.c.pY(x.w)
w=w==null?null:w.w.ax
A.qW(v,0.32,B.iR,B.aA,w===!0?B.a_:B.dv)},
$S:5}
C.c9M.prototype={
$2(d,e){},
$S:21}
C.c9w.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.c9D.prototype={
$0(){return this.a.e=!1},
$S:0}
C.c9E.prototype={
$0(){var w=this.a
if(w.d.length===0)w.d=w.a.c.c
w.e=!1},
$S:0}
C.c9C.prototype={
$0(){var w,v,u=this,t=u.a
t.cx=J.mi(u.b,A.n(t.a.c.a))
w=A.c7(J.w(u.c,A.n(t.a.c.a)))
w=w==null?null:B.l.a8(w)
t.cy=w==null?0:w
v=J.w(u.d,A.n(t.a.c.a))
if(x.j.b(v)){w=J.bB(v,new C.c9B(),x.N)
w=A.G(w,w.$ti.i("at.E"))}else w=B.t
t.db=w},
$S:0}
C.c9B.prototype={
$1(d){return A.n(d)},
$S:24}
C.c9x.prototype={
$0(){return this.a.cy=B.m.U(this.b,1,5)},
$S:0}
C.c9F.prototype={
$0(){return this.a.db=this.b},
$S:0}
C.c9i.prototype={
$1(d){return new A.k2(new C.c9h(this.a),null)},
$S:77}
C.c9h.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=A.r(p,p,B.h,p,p,new A.u(B.c6.j(0.55),p,p,A.p(999),p,p,B.k),p,5,p,p,p,p,p,44),n=this.a,m=n.cy
m=A.d(m===0?"Toque nas estrelas, de 1 a 5.":"Sua nota: "+m+" de 5.",p,p,p,p,p,B.iX,p,p,p)
w=x.p
v=A.a([],w)
for(u=x.O,t=1;t<=5;++t){s=""+t
r=t<=n.cy
q=r?K.hP:M.jh
v.push(A.b5(p,p,p,p,A.al(q,r?B.c6:B.la,p,p,p,p),38,new A.z("avaliar-blog-"+s,u),new C.c9g(n,t,e),p,p,p,s+" de 5",p))}return A.cg(!0,new A.C(D.b4Z,A.x(A.a([o,B.bK,D.ecY,B.ah,m,B.a7,A.M(v,B.j,p,B.am,B.e,0,p,p)],w),B.j,p,B.d,B.E,0,B.i),p),B.W,!0)},
$S:186}
C.c9g.prototype={
$0(){var w=0,v=A.l(x.H),u=this
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a.NR(u.b),$async$$0)
case 2:u.c.$1(new C.c9f())
return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
C.c9f.prototype={
$0(){},
$S:0}
C.c9q.prototype={
$1(d){return new A.k2(new C.c9p(this.a,this.b),null)},
$S:77}
C.c9p.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=x.w,p=A.ac(d,B.fo,q).w
q=A.ac(d,B.T,q).w
w=A.aR(A.r(r,r,B.h,r,r,new A.u(B.c6.j(0.55),r,r,A.p(999),r,r,B.k),r,5,r,r,r,r,r,44),r,r,r)
v=this.a
u=v.db.length
u=u===0?D.df4:G.fO(!0,r,r,new C.c9l(v),u,r,r,r,r,B.B,new C.c9m(),!0)
t=this.b
s=x.p
return A.cg(!0,new A.C(new A.O(24,14,24,24+p.f.d),new A.b4(new A.aC(0,1/0,0,q.a.b*0.72),A.x(A.a([w,B.bK,D.elb,B.z,new A.bO(1,B.al,u,r),B.a7,A.M(A.a([A.Z(A.cT(r,B.t,!1,r,!0,B.v,r,A.cX(),t,r,r,r,r,r,2,A.eb(r,new A.cb(4,A.p(18),new A.as(B.o.j(0.45),1,B.D,-1)),r,r,r,r,r,r,!0,new A.cb(4,A.p(18),new A.as(B.o.j(0.45),1,B.D,-1)),r,r,r,r,r,B.y,!0,r,r,r,r,new A.cb(4,A.p(18),D.aGS),r,r,r,r,r,r,r,r,r,"Escreva seu coment\xe1rio...",r,r,r,r,r,r,r,r,r,r,!0,!0,!1,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),B.G,!0,r,r,!0,r,!1,r,B.aI,r,r,r,D.f5A,r,r,r,r,r,4,1,r,!1,"\u2022",r,r,r,new C.c9n(v,t,e),r,!1,r,r,!1,r,!0,r,B.ak,r,r,r,r,r,r,r,r,r,r,r,r,!0,B.ag,r,B.aP,r,B.Ih,r,r),1),B.ad,A4.vO(r,D.bsl,D.f3R,new C.c9o(v,t,e),A.hM(r,B.o,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),"Enviar coment\xe1rio")],s),B.d8,r,B.d,B.e,0,r,r)],s),B.n,r,B.d,B.E,0,B.i),r),r),B.W,!0)},
$S:186}
C.c9m.prototype={
$2(d,e){return B.M},
$S:11}
C.c9l.prototype={
$2(d,e){var w=null,v=B.o.j(0.16),u=A.ah(B.o.j(0.35),1),t=A.p(16)
return A.r(w,A.d(this.a.db[e],w,w,w,w,w,B.bz,w,w,w),B.h,w,w,new A.u(v,w,u,t,w,w,B.k),w,w,w,w,B.bb,w,w,w)},
$S:128}
C.c9n.prototype={
$1(d){return this.aX8(d)},
aX8(d){var w=0,v=A.l(x.H),u=this
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.a.GW(d),$async$$1)
case 2:u.b.cb(0,B.bG)
u.c.$1(new C.c9k())
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:1341}
C.c9k.prototype={
$0(){},
$S:0}
C.c9o.prototype={
$0(){var w=0,v=A.l(x.H),u=this,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.b
w=2
return A.b(u.a.GW(t.a.a),$async$$0)
case 2:t.cb(0,B.bG)
u.c.$1(new C.c9j())
return A.j(null,v)}})
return A.k($async$$0,v)},
$S:2}
C.c9j.prototype={
$0(){},
$S:0}
C.c9I.prototype={
$0(){return this.a.dx=this.b},
$S:0}
C.c9J.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.c9H(w))},
$S:0}
C.c9H.prototype={
$0(){return this.a.dx=null},
$S:0}
C.c9G.prototype={
$0(){var w=this.a
return w.cx=!w.cx},
$S:0}
C.c9y.prototype={
$0(){return this.a.Cn(this.b)},
$S:0}
C.c9z.prototype={
$0(){var w=this.a
return w.Q5(w.ay-1)},
$S:0}
C.c9A.prototype={
$0(){var w=this.a
return w.Q5(w.ay+1)},
$S:0}
C.c9s.prototype={
$0(){this.a.r=!1},
$S:0}
C.c9t.prototype={
$0(){var w=this.a
w.r=!0
if(w.x<0)w.x=0},
$S:0}
C.c9u.prototype={
$2(d,e){var w=this.a,v=w.w=!1
if(w.c!=null?this.b===w.fr:v){w.l(new C.c9r(w))
w.Cn("A narra\xe7\xe3o n\xe3o conseguiu come\xe7ar agora.")}},
$S:21}
C.c9r.prototype={
$0(){return this.a.r=!1},
$S:0}
C.c9v.prototype={
$0(){return this.a.r=!1},
$S:0}
C.c9L.prototype={
$2(d,e){var w,v=null,u=this.a,t=u.x===d,s=t?u.Q:v
t=t?B.ai.j(0.42):B.K
w=A.p(8)
return A.r(v,e,B.h,v,v,new A.u(t,v,v,w,u.x===d?A.a([new A.bv(1,B.ap,B.ai.j(0.55),B.N,18)],x.V):v,v,B.k),v,v,s,v,N.N1,v,v,v)},
$S:1342}
C.c9N.prototype={
$2(d,e){var w=this.a
return e===0?w.bOU():w.bP3(e-1,this.b)},
$S:23}
C.c9O.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.c8e.prototype={
$2(d,e){var w=this.a,v=w.gOR().x
v===$&&A.f()
return A.eW(null,null,D.faS,new C.aL1(v,w.a.c,null),B.SV)},
$S:133}
C.bKB.prototype={
$3(d,e,f){var w=null,v=this.a,u=B.l.U((e*(620+v)-v)/620,0,1)
return A.fC(A.hl(A.hQ(B.x,f,w,0.985+0.015*u,w,w),new A.v(0,26*(1-u))),w,u)},
$S:73}
C.cjP.prototype={
$1(d){return"**"+A.n(d.dr(1))+"** "},
$S:14}
C.cjQ.prototype={
$1(d){return"**"+A.n(d.dr(1))+"** "},
$S:14}
C.cjR.prototype={
$1(d){return A.n(d.dr(1))+"*"+A.n(d.dr(2))+"* "},
$S:14}
C.cjS.prototype={
$1(d){var w=d.dr(1)
w.toString
return w},
$S:14}
C.cjN.prototype={
$0(){return this.a.NQ(this.b)},
$S:0}
C.cjO.prototype={
$0(){return this.a.NQ(this.b)},
$S:0}
C.cjM.prototype={
$1(d){return B.b.q(d)},
$S:7}
C.cjF.prototype={
$1(d){var w=null,v=A.p(10)
return A.M(A.a([A.r(w,A.al(d,B.f,w,w,w,19),B.h,w,w,new A.u(w,w,w,v,w,D.a4s,B.k),w,34,w,w,w,w,w,34),B.ad,A.Z(A.d(this.a,w,w,w,w,w,D.dUy,w,w,w),1)],x.p),B.j,w,B.d,B.e,0,w,w)},
$S:1343}
C.cjL.prototype={
$1(d){var w=null,v=this.a,u=v.a.r,t=u?D.cmM:D.cBd,s=A.ah((u?B.eT:B.o).j(0.55),1),r=A.p(20),q=A.a([new A.bv(0,B.ap,B.o.j(0.25),B.fP,20)],x.V)
v=v.a.r?new A.aN(B.U,w,B.Z,B.h,A.a([d,D.drP,D.drL],x.p),w):d
return A.r(w,v,B.h,w,w,new A.u(w,w,s,r,q,new A.aY(B.aN,B.b2,B.Q,t,w,w),B.k),w,w,new A.z("bloco-visual-blog-"+this.b+"-"+this.c,x.O),Ag.a_q,B.ac,w,w,w)},
$S:264}
C.cjG.prototype={
$3(d,e,f){return A.fC(A.hl(f,new A.v(0,18*(1-e))),null,e)},
$S:73}
C.cjH.prototype={
$1(d){var w,v,u=null,t=this.b[this.c].split("|"),s=B.f.j(0.55),r=A.p(16),q=A.ah(B.o.j(0.35),1),p=A.dE(Af.x3,new A.aa(104,124,C.dJ4(B.b.q(t[0]),u),u),B.a1,u),o=t.length,n=o>1?B.b.q(t[1]):"",m=this.a
n=A.d(n,u,u,u,u,u,(m.a.r?D.hW:D.hX).aPA(17,B.an,1.3),u,u,u)
w=o>2?B.b.q(t[2]):""
v=x.p
w=A.a([n,B.aa,A.d(w,u,u,u,u,u,(m.a.r?D.hW:D.hX).zo(14,1.45),u,u,u)],v)
if(o>3){o=B.b.q(t[3])
w.push(A.d(o,u,u,u,u,u,(m.a.r?D.hW:D.hX).zo(11,1.35),u,u,u))}return A.r(u,A.M(A.a([p,B.cf,A.Z(new A.C(D.b5i,A.x(w,B.n,u,B.d,B.e,0,B.i),u),1),B.ad],v),B.j,u,B.d,B.e,0,u,u),B.h,u,u,new A.u(s,u,q,r,u,u,B.k),u,u,u,B.cg,u,u,u,u)},
$S:440}
C.cjJ.prototype={
$2(d,e){return B.V},
$S:11}
C.cjI.prototype={
$2(d,e){var w,v=null,u=this.b[e].split("|"),t=u.length,s=t!==0?B.b.q(u[0]):"",r=t>1?B.b.q(u[1]):"",q=t>2?B.b.q(u[2]):""
t=A.dE(A.p(14),new A.aa(248,176,C.dJ4(s,720),v),B.a1,v)
w=this.a
t=A.a([t,B.M,A.d(r,v,3,B.w,v,v,(w.a.r?D.hW:D.hX).aPA(13.5,B.p,1.4),v,v,v)],x.p)
if(q.length!==0)t.push(A.d(q,v,2,B.w,v,v,(w.a.r?D.hW:D.hX).zo(11,1.35),v,v,v))
return new A.aa(248,v,A.x(t,B.n,v,B.d,B.e,0,B.i),v)},
$S:11}
C.cjK.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.b,j=k>=520?3:2,i=(k-(j-1)*10)/j
k=x.p
w=A.a([],k)
for(v=this.b,u=this.a,t=0;t<v.length;t=p){s=B.f.j(0.06)
r=new A.as(B.o.j(0.45),1,B.D,-1)
q=new A.ap(16,16)
p=t+1
o=A.r(B.x,A.d(""+p,l,l,l,l,l,B.hV,l,l,l),B.h,l,l,B.hI,l,26,l,l,l,l,l,26)
n=v[t]
m=(u.a.r?D.hW:D.hX).zo(14,1.45)
n=u.xJ(n,m)
w.push(new A.aa(i,l,A.r(l,A.x(A.a([o,B.M,A.eF(new A.bm(l,n,l,B.a3,l,l,l,l,l,l,l),l,l,l,m,l)],k),B.n,l,B.d,B.e,0,B.i),B.h,l,l,new A.u(s,l,new A.bq(r,r,r,r),new A.ay(q,q,q,q),l,l,B.k),l,l,l,l,B.bb,l,l,l),l))}return A.cv(B.az,w,B.aM,l,10,10)},
$S:120}
C.bSe.prototype={
$1(d){return B.b.k(this.a,d.toLowerCase())},
$S:1};(function aliases(){var w=C.aoS.prototype
w.b5u=w.p})();(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_0u
w(C,"ebM","eBr",8)
var t
v(t=C.ahj.prototype,"gbcn","bco",5)
v(t,"gad7","bcg",6)
u(t,"gb8l","b8m",2)
u(t,"gbei","bej",2)
v(t,"gbBQ","Cn",7)
u(t,"gbel","NS",1)
u(t,"gbek","Zd",1)
u(t,"gbbz","rE",1)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bY,[C.dO5,C.dO1,C.dLK,C.dyC,C.cPI,C.cPJ,C.cPS,C.cPG,C.cPW,C.cPZ,C.cPN,C.c9R,C.c9S,C.c9K,C.c9B,C.c9i,C.c9q,C.c9n,C.bKB,C.cjP,C.cjQ,C.cjR,C.cjS,C.cjM,C.cjF,C.cjL,C.cjG,C.cjH,C.bSe])
v(A.cK,[C.dJ5,C.cQ0,C.cQ1,C.cQ3,C.cQ2,C.cPQ,C.cPP,C.c9M,C.c9h,C.c9p,C.c9m,C.c9l,C.c9u,C.c9L,C.c9N,C.c8e,C.cjJ,C.cjI,C.cjK])
v(A.ck,[C.dLJ,C.cPH,C.cPK,C.cPL,C.cPF,C.cPV,C.cPX,C.cPY,C.cPU,C.cQ_,C.cPT,C.cPO,C.cPM,C.cPR,C.c9Q,C.c9P,C.c9w,C.c9D,C.c9E,C.c9C,C.c9x,C.c9F,C.c9g,C.c9f,C.c9k,C.c9o,C.c9j,C.c9I,C.c9J,C.c9H,C.c9G,C.c9y,C.c9z,C.c9A,C.c9s,C.c9t,C.c9r,C.c9v,C.c9O,C.cjN,C.cjO])
v(A.Q,[C.tq,C.Lb,C.Hd])
v(A.X,[C.K9,C.So,C.a7D,C.a9b])
v(A.a7,[C.aU7,C.ahj,C.aoS,C.aNn])
u(C.aL0,C.aoS)
u(C.aL1,A.kr)
v(A.a_,[C.a87,C.aEf])
w(C.aoS,A.er)})()
A.bF(b.typeUniverse,JSON.parse('{"So":{"X":[],"m":[]},"a7D":{"X":[],"m":[]},"a9b":{"X":[],"m":[]},"K9":{"X":[],"m":[]},"aU7":{"a7":["K9"]},"ahj":{"a7":["So"]},"aL0":{"a7":["a7D"]},"aL1":{"b7":[]},"a87":{"a_":[],"m":[]},"aEf":{"a_":[],"m":[]},"aNn":{"a7":["a9b"]}}'))
var y={c:"## Antes da madrugada\n\nManfred Albert von Richthofen era engenheiro. Mar\xedsia von Richthofen era psiquiatra. O casal morava com os filhos numa casa do Brooklin, na zona sul de S\xe3o Paulo, perto do Campo Belo.\n\n:::quadros Quem era a fam\xedlia\n**Manfred**, engenheiro, diretor de engenharia\n**Mar\xedsia**, psiquiatra, consult\xf3rio pr\xf3prio\n**Suzane**, filha mais velha, estudante de Direito\n**Andreas**, filho ca\xe7ula, quinze anos em 2002\n:::\n\n![Fam\xedlia Richthofen reunida antes do crime](assets/images/blog/familia-richthofen-real.jpg)\nFoto: Suzane, Andreas, Mar\xedsia e Manfred. Fonte: Wikimedia Commons.\n\n![Vista real do Campo Belo, na zona sul de S\xe3o Paulo](assets/images/blog/suzane-campo-belo-real.jpg)\nFoto: Campo Belo, S\xe3o Paulo. Fonte: Wikimedia Commons.\n\nSuzane, a filha mais velha, tinha dezoito anos e estudava Direito. Ela namorava Daniel Cravinhos, de vinte e um anos. Os pais n\xe3o aprovavam o namoro e tentaram afastar os dois.\n\n:::destaque Cap\xedtulo um, a fam\xedlia\nAntes do crime, uma casa, dois filhos e um namoro que os pais tentaram interromper. O document\xe1rio come\xe7a pelas v\xedtimas, n\xe3o pela manchete.\n:::\n\n:::personagens Personagens principais do caso\nassets/images/blog/personagem-manfred-real.jpg|Manfred von Richthofen|A v\xedtima, engenheiro|Fonte: Wikimedia Commons\nassets/images/blog/personagem-marisia-real.jpg|Mar\xedsia von Richthofen|A v\xedtima, psiquiatra|Fonte: Wikimedia Commons\nassets/images/blog/personagem-suzane-real.jpg|Suzane von Richthofen|A filha, dezoito anos na \xe9poca|Fonte: Wikimedia Commons\nassets/images/blog/personagem-daniel-real.jpg|Daniel Cravinhos|O namorado, vinte e um anos|Fonte: Wikimedia Commons\nassets/images/blog/personagem-cristian-real.jpg|Cristian Cravinhos|Irm\xe3o de Daniel, chamado para o plano|Fonte: Wikimedia Commons\n:::\n\n## O plano por tr\xe1s da encena\xe7\xe3o\n\nSegundo a investiga\xe7\xe3o e a senten\xe7a do j\xfari, Suzane e Daniel planejaram matar Manfred e Mar\xedsia. Cristian Cravinhos, irm\xe3o de Daniel, entrou no plano.\n\nA ideia era fazer a cena parecer um latroc\xednio, o roubo seguido de morte. Com os pais mortos, Suzane herdaria o patrim\xf4nio da fam\xedlia e ficaria livre para viver com Daniel.\n\n:::quadros Tr\xeas pap\xe9is no plano\n**Suzane**, abriu a porta e sustentou a vers\xe3o\n**Daniel**, namorado, entrou na casa naquela noite\n**Cristian**, irm\xe3o de Daniel, chamado para participar\n**Encena\xe7\xe3o**, fazer parecer latroc\xednio, roubo seguido de morte\n:::\n\n:::destaque O fio da investiga\xe7\xe3o\nPorta aberta por dentro, cena mexida e heran\xe7a no centro. Tr\xeas pontos que a pol\xedcia ligou um ao outro.\n:::\n\n:::fluxo Como a encena\xe7\xe3o foi montada\nO plano \xe9 combinado entre Suzane, Daniel e Cristian\nA porta da casa \xe9 aberta por dentro, sem arrombamento\nObjetos s\xe3o mexidos para parecer um assalto\nA vers\xe3o do latroc\xednio \xe9 contada \xe0 pol\xedcia\nA investiga\xe7\xe3o encontra contradi\xe7\xf5es e a encena\xe7\xe3o cai\n:::\n\n## A madrugada de 31 de outubro de 2002\n\nNa madrugada de 31 de outubro de 2002, Suzane abriu a porta da casa para Daniel e Cristian entrarem. Manfred e Mar\xedsia foram mortos enquanto dormiam.\n\nDepois, objetos foram mexidos para sustentar a hist\xf3ria de um assalto. Suzane saiu com os irm\xe3os e, ao voltar, apresentou a vers\xe3o de que tinha encontrado os pais mortos.\n\n:::fluxo A noite em ordem, sem detalhe de viol\xeancia\nA porta \xe9 aberta por dentro\nA casa \xe9 mexida para parecer assalto\nOs tr\xeas saem e voltam com a vers\xe3o pronta\nA pol\xedcia \xe9 chamada e a cena come\xe7a a ser lida\n:::\n\n:::destaque 31 de outubro de 2002\nA madrugada em que a vers\xe3o do assalto nasceu e come\xe7ou a cair.\n:::\n\nEste caso \xe9 contado aqui pelo processo e pela mem\xf3ria das v\xedtimas. O detalhe da viol\xeancia n\xe3o ensina Direito e n\xe3o precisa ser repetido.\n\n:::destaque Cap\xedtulo do mist\xe9rio\nO assalto parecia simples demais. Porta sem arrombamento, cena arrumada e vers\xe3o com contradi\xe7\xf5es. \xc9 aqui que a investiga\xe7\xe3o vira a chave do caso.\n:::\n\n## A investiga\xe7\xe3o desmonta o assalto\n\n:::quadros Quadro de provas da investiga\xe7\xe3o\n**Porta**, sem arrombamento convincente\n**Cena**, objetos mexidos para parecer assalto\n**Vers\xe3o**, contradi\xe7\xf5es nos depoimentos\n**Compra**, movimento de Cristian chamou aten\xe7\xe3o\n:::\n\n\nA pol\xedcia estranhou a cena desde o come\xe7o. N\xe3o havia sinais convincentes de entrada for\xe7ada, e a vers\xe3o apresentada tinha contradi\xe7\xf5es.\n\nUma compra feita por Cristian poucos dias depois chamou a aten\xe7\xe3o dos investigadores. Os depoimentos apertaram o cerco sobre os tr\xeas.\n\n:::destaque Oito dias\nDe 31 de outubro a 8 de novembro de 2002. Em oito dias, a vers\xe3o do assalto caiu e os tr\xeas confessaram.\n:::\n\n![Daniel e Cristian Cravinhos apresentados no Departamento de Homic\xeddios](assets/images/blog/cravinhos-delegacia-real.jpg)\nFoto: irm\xe3os Cravinhos no Departamento de Homic\xeddios. Fonte: Best of Web.\n\nEm 8 de novembro de 2002, oito dias depois das mortes, Suzane, Daniel e Cristian confessaram a participa\xe7\xe3o no crime e foram presos.\n\n:::cenas Cenas reais da investiga\xe7\xe3o e do j\xfari\nassets/images/blog/cravinhos-delegacia-real.jpg|Os irm\xe3os Cravinhos apresentados \xe0 imprensa|Fonte: Best of Web\nassets/images/blog/suzane-escolta-juri-real.jpg|Suzane escoltada chegando ao julgamento|Fonte: RD1\nassets/images/blog/suzane-juri-2006-real.jpg|Suzane deixando a delegacia para o segundo dia do j\xfari, em 2006|Fonte: UOL\nassets/images/blog/suzane-forum-barra-funda-real.jpg|F\xf3rum Criminal da Barra Funda, onde o j\xfari aconteceu|Fonte: Giro Mar\xedlia\nassets/images/blog/suzane-tremembe-cela-real.jpg|Suzane anos depois, na penitenci\xe1ria de Trememb\xe9|Fonte: Observat\xf3rio do Cinema\nassets/images/blog/suzane-tremembe-real.jpg|Port\xe3o da Penitenci\xe1ria Feminina II de Trememb\xe9|Fonte: Engetal\n:::\n\n:::fluxo A reconstitui\xe7\xe3o, 13 de novembro de 2002\nOs tr\xeas voltam \xe0 casa com a pol\xedcia\nCada um mostra o que fez naquela noite\nA din\xe2mica \xe9 registrada para a investiga\xe7\xe3o\nO irm\xe3o Andreas reencontra Suzane nesse dia\n:::\n\n## Linha do tempo do caso\n\nQuatro anos separaram o crime do julgamento. Depois da condena\xe7\xe3o, foram mais de dezesseis anos at\xe9 o regime aberto. Veja a sequ\xeancia completa no quadro abaixo.\n\n:::quadros Datas que importam\n**2002**, crime, confiss\xe3o e pris\xe3o\n**2006**, j\xfari e condena\xe7\xe3o\n**2015**, progress\xe3o ao semiaberto\n**2023**, regime aberto em 11 de janeiro\n:::\n\n:::fluxo Linha do tempo, de 2002 ao regime aberto\n31 de outubro de 2002, Manfred e Mar\xedsia s\xe3o mortos\n8 de novembro de 2002, os tr\xeas confessam e s\xe3o presos\nJulho de 2006, Tribunal do J\xfari na Barra Funda\n22 de julho de 2006, condena\xe7\xe3o dos tr\xeas\n2014 em diante, sa\xeddas tempor\xe1rias e progress\xf5es avaliadas pela Justi\xe7a\n11 de janeiro de 2023, Suzane progride ao regime aberto\n:::\n\n:::destaque Cap\xedtulo da revela\xe7\xe3o\nQuatro anos depois, as provas chegam diante de sete jurados. O que a investiga\xe7\xe3o ligou pelo fio, o j\xfari decide em p\xfablico.\n:::\n\n:::destaque O pa\xeds na fila do j\xfari\nCinco mil pessoas se inscreveram para oitenta lugares na plateia. A TV Justi\xe7a cogitou transmitir, e a autoriza\xe7\xe3o final foi negada.\n:::\n\n## O j\xfari de 2006\n\n:::quadros O j\xfari em n\xfameros\n**7 jurados**, pessoas comuns decidindo o fato\n**4 anos**, do crime ao julgamento\n**3 r\xe9us**, Suzane, Daniel e Cristian\n**2 v\xedtimas**, Manfred e Mar\xedsia, cada pena contada\n:::\n\n\nO julgamento aconteceu em julho de 2006, no F\xf3rum Criminal da Barra Funda, em S\xe3o Paulo. Foram dias de debates, com o pa\xeds inteiro acompanhando.\n\n![Entrada real do F\xf3rum Criminal da Barra Funda, em S\xe3o Paulo](assets/images/blog/suzane-forum-barra-funda-real.jpg)\nFoto: F\xf3rum Criminal da Barra Funda. Fonte: Giro Mar\xedlia.\n\n![Suzane escoltada a caminho do segundo dia do j\xfari, em 2006](assets/images/blog/suzane-juri-2006-real.jpg)\nFoto: Suzane escoltada no julgamento de 2006. Fonte: UOL.\n\nNo Tribunal do J\xfari, quem decide se houve crime e quem \xe9 o autor s\xe3o sete jurados, pessoas comuns sorteadas. O juiz presidente conduz o julgamento e aplica a pena conforme a decis\xe3o dos jurados.\n\n:::quadros Quem decide no Tribunal do J\xfari\n**Sete jurados**, decidem o fato e a autoria\n**Juiz presidente**, conduz e aplica a pena\n**Promotor**, sustenta a acusa\xe7\xe3o\n**Defesa**, sustenta a vers\xe3o dos r\xe9us\n:::\n\nNa madrugada de 22 de julho de 2006, o Tribunal do J\xfari condenou os tr\xeas. Suzane e Daniel receberam trinta e nove anos e seis meses de pris\xe3o. Cristian recebeu trinta e oito anos e seis meses.\n\n| Condenado | Pena total | O que pesou |\n| --- | --- | --- |\n| Suzane von Richthofen | 39 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n| Daniel Cravinhos | 39 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n| Cristian Cravinhos | 38 anos e 6 meses | Dois homic\xeddios qualificados e fraude processual |\n\n:::destaque 39 anos e 6 meses\nA pena de Suzane e Daniel, somando dois homic\xeddios qualificados e a fraude processual.\n:::\n\n## Por que a pena foi t\xe3o alta\n\nO j\xfari reconheceu dois homic\xeddios qualificados. Pesaram o motivo torpe, o meio cruel e o recurso que dificultou a defesa das v\xedtimas, que dormiam.\n\nTamb\xe9m entrou a fraude processual, pela encena\xe7\xe3o do assalto. As penas dos dois homic\xeddios foram somadas, porque eram dois crimes contra duas pessoas.\n\n:::fluxo A conta da pena, passo a passo\nPrimeiro homic\xeddio qualificado, dezenove anos e seis meses\nSegundo homic\xeddio qualificado, mais dezenove anos e seis meses\nFraude processual, mais seis meses\nTotal de Suzane e Daniel, trinta e nove anos e seis meses\n:::\n\n:::quadros As qualificadoras reconhecidas pelo j\xfari\n**Motivo torpe**, matar para herdar e viver o namoro\n**Meio cruel**, sofrimento desnecess\xe1rio das v\xedtimas\n**Defesa dificultada**, v\xedtimas dormindo, sem chance de reagir\n**Fraude processual**, a encena\xe7\xe3o do assalto para enganar a pol\xedcia\n:::\n\n## Indignidade, ningu\xe9m herda de quem matou\n\nA Justi\xe7a ainda declarou Suzane indigna de receber a heran\xe7a dos pais. Quem mata para herdar n\xe3o pode lucrar com a morte que provocou.\n\n:::quadros Andreas, o irm\xe3o que ficou\n**Quinze anos**, idade dele em 2002\n**Heran\xe7a**, ficou com ele, Suzane foi exclu\xedda\n**Sil\xeancio**, escolheu n\xe3o virar personagem p\xfablico\n**Mem\xf3ria**, \xe9 por ele tamb\xe9m que o caso pede respeito\n:::\n\n:::destaque A regra da indignidade sucess\xf3ria\nQuem pratica homic\xeddio doloso contra o autor da heran\xe7a \xe9 exclu\xeddo da sucess\xe3o, como se nunca tivesse sido herdeiro.\nA regra est\xe1 no artigo 1.814 do C\xf3digo Civil e protege a fam\xedlia e a mem\xf3ria da v\xedtima.\n:::\n\n## Da pris\xe3o ao regime aberto\n\n:::fluxo A pena andando, etapa por etapa\nRegime fechado, penitenci\xe1ria\nSemiaberto, trabalho e sa\xeddas avaliadas\nAberto, recolhimento e condi\xe7\xf5es do juiz\nCondena\xe7\xe3o continua, sem perd\xe3o\n:::\n\n\nSuzane cumpriu anos em regime fechado e depois progrediu para o semiaberto. Em 11 de janeiro de 2023, a Justi\xe7a concedeu o regime aberto e ela deixou a penitenci\xe1ria de Trememb\xe9.\n\n![Suzane na penitenci\xe1ria de Trememb\xe9, anos depois da condena\xe7\xe3o](assets/images/blog/suzane-tremembe-cela-real.jpg)\nFoto: Suzane em Trememb\xe9. Fonte: Observat\xf3rio do Cinema.\n\n![Port\xe3o real da Penitenci\xe1ria Feminina II de Trememb\xe9](assets/images/blog/suzane-tremembe-real.jpg)\nFoto: Penitenci\xe1ria Feminina II de Trememb\xe9. Fonte: Engetal.\n\n| Regime | Como a pena \xe9 cumprida | O que a Justi\xe7a avalia |\n| --- | --- | --- |\n| Fechado | Penitenci\xe1ria, sem sair | In\xedcio da pena longa |\n| Semiaberto | Col\xf4nia ou trabalho externo de dia | Bom comportamento e tempo cumprido |\n| Aberto | Recolhimento \xe0 noite e nos dias de folga | Confian\xe7a e cumprimento das condi\xe7\xf5es |\n\nRegime aberto n\xe3o \xe9 perd\xe3o nem fim da pena. \xc9 a etapa final da execu\xe7\xe3o, com condi\xe7\xf5es impostas pelo juiz e recolhimento nos hor\xe1rios determinados. A condena\xe7\xe3o continua existindo.\n\n## O que este caso ensina\n\nO caso Richthofen ensina quatro li\xe7\xf5es de Direito. Primeira, a encena\xe7\xe3o de um crime tamb\xe9m \xe9 crime, a fraude processual. Segunda, cada v\xedtima conta, e as penas podem ser somadas. Terceira, ningu\xe9m pode herdar da pessoa que matou. Quarta, progredir de regime n\xe3o apaga a condena\xe7\xe3o, porque a pena continua sendo cumprida.\n\n:::quadros Curiosidades jur\xeddicas do caso\n**Lei nova**, em 2023 a exclus\xe3o do herdeiro indigno ficou autom\xe1tica ap\xf3s condena\xe7\xe3o definitiva, artigo 1.815-A do C\xf3digo Civil\n**Remi\xe7\xe3o**, trabalho e estudo reduzem dias da pena\n**Regime aberto**, n\xe3o \xe9 liberdade condicional nem perd\xe3o\n**Descumprir condi\xe7\xe3o**, pode regredir de regime\n:::\n\n:::quadros As quatro li\xe7\xf5es jur\xeddicas do caso\n**Fraude processual**, encenar crime tamb\xe9m \xe9 crime\n**Soma de penas**, cada v\xedtima conta separadamente\n**Indignidade**, quem mata n\xe3o herda da v\xedtima\n**Progress\xe3o**, mudar de regime n\xe3o apaga a condena\xe7\xe3o\n:::\n\nNo centro de tudo, ficam Manfred e Mar\xedsia. Antes de virar processo, manchete e filme, eles eram duas pessoas, um casal e pais de dois filhos. \xc9 por eles que este caso precisa ser contado com respeito.\n\n![Manfred e Mar\xedsia von Richthofen, recorte da foto de fam\xedlia](assets/images/blog/casal-richthofen-real.jpg)\nFoto: Manfred e Mar\xedsia, recorte da foto de fam\xedlia. Fonte: Wikimedia Commons.\n\n:::fluxo Cap\xedtulos deste document\xe1rio\nA fam\xedlia e o namoro proibido\nO plano e a encena\xe7\xe3o do assalto\nA investiga\xe7\xe3o e a reconstitui\xe7\xe3o\nO j\xfari de 2006 e a conta da pena\nIndignidade, regimes e li\xe7\xf5es\n:::\n\n:::destaque O que o tempo n\xe3o apaga\nEm 2026 o caso voltou ao debate com um document\xe1rio de entrevistas. Vers\xe3o em c\xe2mera n\xe3o muda senten\xe7a, pena nem o que o j\xfari decidiu em 2006.\n:::\n\nFoto: blocos visuais novos desta expans\xe3o ficam fora da narra\xe7\xe3o, para a voz e o grifo continuarem sincronizados.\n\nPersonagens e fam\xedlia, Wikimedia Commons. Fontes das imagens reais desta tela: Suzane escoltada, Murderpedia e UOL. Campo Belo, Wikimedia Commons. Irm\xe3os Cravinhos, Best of Web. Escolta do j\xfari, RD1. F\xf3rum Criminal da Barra Funda, Giro Mar\xedlia. Trememb\xe9, Engetal e Observat\xf3rio do Cinema.\n",b:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/suzane-narracao.mp3",i:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/senado-capa.webp",h:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/images/blog/suzane-capa-real.jpg"}
var x=(function rtii(){var w=A.K
return{V:w("q<bv>"),W:w("q<F>"),R:w("q<fM>"),E:w("q<L<c>>"),g:w("q<v>"),v:w("q<fk>"),L:w("q<+(c,c)>"),q:w("q<eI>"),s:w("q<c>"),T:w("q<k3>"),p:w("q<m>"),k:w("q<tq>"),X:w("q<o>"),A:w("c8<a7<X>>"),j:w("L<@>"),P:w("V<c,@>"),f:w("V<@,@>"),e:w("ab<c,c>"),w:w("d5"),S:w("fi<jn>"),N:w("c"),i:w("BY<U>"),t:w("aZ<U>"),O:w("z<c>"),l:w("z<A>"),Y:w("U"),z:w("@"),r:w("o"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.VA=new A.f_(0.44,0)
D.aGe=new A.ay(B.aB,B.fh,B.aB,B.fh)
D.aGS=new A.as(B.c6,1,B.D,-1)
D.aGI=new A.as(B.o,4,B.D,-1)
D.aGV=new A.bq(B.A,B.A,B.A,D.aGI)
D.aHk=new A.aC(32,1/0,28,1/0)
D.CB=new A.F(1,1,0.4196078431372549,0.5058823529411764,B.q)
D.caM=w([D.CB,B.o],x.W)
D.a4s=new A.aY(B.a8,B.aD,B.Q,D.caM,null,null)
D.aI2=new A.u(null,null,null,null,null,D.a4s,B.af)
D.aWa=new A.F(1,0.9803921568627451,0.9529411764705882,0.8745098039215686,B.q)
D.aUX=new A.F(1,0.9450980392156862,0.8980392156862745,0.7843137254901961,B.q)
D.cDk=w([D.aWa,D.aUX],x.W)
D.a4r=new A.aY(B.aN,B.b2,B.Q,D.cDk,null,null)
D.aJy=new A.u(null,null,null,null,null,D.a4r,B.k)
D.boo=new A.af(62837,"MaterialIcons",!1)
D.bst=new A.a4(D.boo,22,B.c6,null,null,null)
D.df9=new A.C(Ar.Mt,D.bst,null)
D.aPq=new A.cV(B.x,null,null,D.df9,null)
D.Z8=new A.F(1,0.27058823529411763,0.0392156862745098,0.0392156862745098,B.q)
D.aW8=new A.F(1,0.23137254901960785,0.11372549019607843,0.45098039215686275,B.q)
D.aWn=new A.F(1,0.12941176470588237,0.08627450980392157,0.2196078431372549,B.q)
D.aWA=new A.F(1,0.5411764705882353,0.10980392156862745,0.1568627450980392,B.q)
D.aVB=new A.F(0.13333333333333333,0,0,0,B.q)
D.aWe=new A.F(0.9019607843137255,0.027450980392156862,0.027450980392156862,0.027450980392156862,B.q)
D.c3s=w([B.ke,D.aVB,D.aWe],x.W)
D.bXy=new A.aY(B.aR,B.b4,B.Q,D.c3s,B.a5J,null)
D.aIz=new A.u(null,null,null,null,null,D.bXy,B.k)
D.b_i=new A.co(D.aIz,B.aH,null,null)
D.b0l=new A.hV(32,null,null,null,B.ka,null)
D.b4F=new A.O(20,74,20,150)
D.b4P=new A.O(22,24,22,24)
D.b4Z=new A.O(24,14,24,28)
D.b53=new A.O(24,22,24,150)
D.b5a=new A.O(24,88,24,150)
D.b5i=new A.O(2,12,2,12)
D.b5N=new A.O(8,4,0,4)
D.czX=w([0.72,0.18,0.08,0,0,0.18,0.72,0.08,0,0,0.18,0.18,0.62,0,0,0,0,0,1,0],A.K("q<U>"))
D.b5Z=new A.xx(null,null,D.czX,B.C4)
D.e3A=new A.t(!0,B.o,null,null,null,null,12,B.p,null,null,null,null,null,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.el8=new A.E("Ler artigo",null,D.e3A,B.mK,null,null,B.w,null,1,null,null)
D.b9a=new A.bO(1,B.al,D.el8,null)
D.bnT=new A.af(62109,"MaterialIcons",!1)
D.bpl=new A.a4(B.jg,14,B.a2,null,null,null)
D.bpK=new A.a4(Ah.ln,22,B.c6,null,null,null)
D.brm=new A.a4(Ab.i9,20,B.f,null,null,null)
D.brJ=new A.a4(B.bX,14,B.o,null,null,null)
D.bs1=new A.a4(B.cY,16,B.c6,null,null,null)
D.bsl=new A.a4(A5.uS,null,B.f,null,null,null)
D.bmS=new A.af(61183,"MaterialIcons",!1)
D.a3T=new A.a4(D.bmS,40,B.f,null,null,null)
D.c13=w([D.CB,B.o,B.iC],x.W)
D.bXv=new A.aY(B.aN,B.b2,B.Q,D.c13,null,null)
D.aRx=new A.F(1,0.8392156862745098,0.8274509803921568,0.8196078431372549,B.q)
D.aTW=new A.F(1,0.9058823529411765,0.8980392156862745,0.8941176470588236,B.q)
D.c3_=w([D.aRx,B.tU,D.aTW],x.W)
D.bXE=new A.aY(B.a8,B.aD,B.Q,D.c3_,null,null)
D.aDA=new C.Hd("blog-senado-cronologia-01-nascimento","Senado Federal: do papel de 1824 \xe0 Casa da Federa\xe7\xe3o","Criado pela Constitui\xe7\xe3o de 1824 e instalado em 1826, o Senado mudou de sede, de regime e de fun\xe7\xe3o at\xe9 virar a Casa dos estados e do Distrito Federal.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-01-nascimento.mp3","## 1824, nasce no papel\n\nA primeira Constitui\xe7\xe3o do Brasil, outorgada em 25 de mar\xe7o de 1824, criou a Assembleia Geral com duas Casas, C\xe2mara dos Deputados e Senado. O desenho era bicameral, mas ainda n\xe3o era o Senado da Federa\xe7\xe3o de hoje. O Brasil imperial era um Estado unit\xe1rio, as prov\xedncias n\xe3o tinham autonomia como os estados atuais, e os senadores tinham mandato vital\xedcio.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1826, abre as portas\n\nEm 6 de maio de 1826 aconteceu a sess\xe3o de abertura da primeira legislatura, no Pal\xe1cio do Conde dos Arcos, no Rio de Janeiro. Eram cinquenta senadores, escolhidos pelo imperador a partir de listas tr\xedplices das prov\xedncias. A exig\xeancia inclu\xeda idade m\xednima de quarenta anos e renda alta para a \xe9poca. Era uma Casa de elite, pensada para dar estabilidade ao Imp\xe9rio.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\n1824, Constitui\xe7\xe3o cria o Senado\n1826, primeira sess\xe3o no Rio de Janeiro\n1891, Rep\xfablica recria a Casa federativa\n1960, mudan\xe7a para Bras\xedlia\n1988, Senado atual, oitenta e um senadores\n:::\n\n## 1889 a 1891, muda o regime\n\nCom a Proclama\xe7\xe3o da Rep\xfablica, em 1889, o Senado do Imp\xe9rio acabou. A Constitui\xe7\xe3o de 1891 recriou a Casa em modelo federativo, inspirado no Senado dos Estados Unidos. A partir da\xed, cada estado passou a ter representa\xe7\xe3o igual, porque a fun\xe7\xe3o central deixou de ser proteger a Coroa e passou a ser equilibrar a Federa\xe7\xe3o.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1925 a 1960, troca de endere\xe7o\n\nO Senado funcionou no Pal\xe1cio do Conde dos Arcos at\xe9 o fim de 1924 e depois se mudou para o Pal\xe1cio Monroe, ainda no Rio de Janeiro. Em 1960, com a inaugura\xe7\xe3o de Bras\xedlia, a Casa foi para o Pal\xe1cio do Congresso Nacional, projetado por Oscar Niemeyer, onde funciona at\xe9 hoje ao lado da C\xe2mara dos Deputados.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## 1988, o Senado de hoje\n\nA Constitui\xe7\xe3o de 1988 consolidou o Senado como Casa dos estados e do Distrito Federal. S\xe3o oitenta e um senadores, tr\xeas por estado e tr\xeas pelo Distrito Federal, com mandato de oito anos e idade m\xednima de trinta e cinco anos. Al\xe9m de fazer leis, a Casa sabatina autoridades, fiscaliza, julga crimes de responsabilidade e controla limites da d\xedvida p\xfablica.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nCriado pela Constitui\xe7\xe3o de 1824 e instalado em 1826, o Senado mudou de sede, de regime e de fun\xe7\xe3o at\xe9 virar a Casa dos estados e do Distrito Federal.\n:::")
D.aDB=new C.Hd("blog-senado-cronologia-02-projeto-vira-lei","Cronologia de uma lei: o caminho at\xe9 o Senado e depois dele","Um projeto pode nascer na C\xe2mara, no Senado, no Executivo ou por iniciativa popular. Depois ele atravessa comiss\xf5es, plen\xe1rio, san\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-02-projeto-vira-lei.mp3","## Primeiro, algu\xe9m apresenta\n\nA hist\xf3ria come\xe7a com a apresenta\xe7\xe3o do projeto. Podem propor parlamentares, comiss\xf5es, o presidente da Rep\xfablica, tribunais superiores, o procurador-geral e tamb\xe9m os cidad\xe3os, por iniciativa popular. A Casa onde o texto nasce \xe9 a Casa iniciadora. A outra Casa entra depois como revisora.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Depois, as comiss\xf5es examinam\n\nAntes do plen\xe1rio, o projeto passa por comiss\xf5es tem\xe1ticas. Ali ele recebe relator, audi\xeancias p\xfablicas, emendas e parecer. A Comiss\xe3o de Constitui\xe7\xe3o e Justi\xe7a examina se o texto respeita a Constitui\xe7\xe3o. Muitos projetos s\xe3o aprovados de forma terminativa nas comiss\xf5es, sem ir ao plen\xe1rio, salvo recurso.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nApresenta\xe7\xe3o do projeto\nComiss\xf5es e relator\nPlen\xe1rio da Casa iniciadora\nRevis\xe3o na outra Casa\nSan\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o\n:::\n\n## No Senado, revis\xe3o de verdade\n\nQuando o projeto vem da C\xe2mara, o Senado pode aprovar sem mudar, rejeitar ou emendar. Se emendar, o texto volta para a C\xe2mara decidir sobre as mudan\xe7as. Se nascer no Senado, o caminho se inverte. Esse vai e volta \xe9 o cora\xe7\xe3o do bicameralismo, nenhuma Casa faz lei sozinha.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## San\xe7\xe3o, veto e promulga\xe7\xe3o\n\nAprovado nas duas Casas, o projeto vai ao presidente da Rep\xfablica, que pode sancionar ou vetar, no todo ou em parte. Se houver veto, o Congresso pode derrub\xe1-lo em sess\xe3o conjunta. Sancionada ou promulgada, a lei \xe9 publicada no Di\xe1rio Oficial e s\xf3 ent\xe3o come\xe7a a produzir efeitos, respeitada a vac\xe2ncia prevista.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Por que a cronologia importa\n\nCada etapa tem prazo, qu\xf3rum e regra pr\xf3pria. Lei complementar exige maioria absoluta. Emenda \xe0 Constitui\xe7\xe3o exige tr\xeas quintos em dois turnos nas duas Casas e n\xe3o vai \xe0 san\xe7\xe3o presidencial. Entender a ordem evita confundir projeto aprovado com lei vigente, que s\xe3o momentos diferentes.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nUm projeto pode nascer na C\xe2mara, no Senado, no Executivo ou por iniciativa popular. Depois ele atravessa comiss\xf5es, plen\xe1rio, san\xe7\xe3o ou veto, promulga\xe7\xe3o e publica\xe7\xe3o.\n:::")
D.aDx=new C.Hd("blog-senado-cronologia-03-sabatina","Sabatina no Senado: a cronologia de uma nomea\xe7\xe3o","Ministros do Supremo, diretores do Banco Central e outras autoridades s\xf3 assumem depois de indica\xe7\xe3o, argui\xe7\xe3o p\xfablica e voto secreto no Senado.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-03-sabatina.mp3","## A indica\xe7\xe3o chega\n\nO processo come\xe7a fora do Senado, com a indica\xe7\xe3o feita pela autoridade competente, em geral o presidente da Rep\xfablica. A mensagem chega \xe0 Casa com curr\xedculo e documentos. Sem essa etapa, n\xe3o h\xe1 sabatina, porque o Senado aprova previamente a escolha, mas n\xe3o escolhe o nome no lugar de quem indica.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## A comiss\xe3o argui em p\xfablico\n\nO indicado \xe9 ouvido pela comiss\xe3o competente, normalmente a Comiss\xe3o de Constitui\xe7\xe3o e Justi\xe7a. Senadores perguntam sobre trajet\xf3ria, ideias, conflitos de interesse e compromissos. \xc9 a argui\xe7\xe3o p\xfablica prevista no artigo cinquenta e dois da Constitui\xe7\xe3o. A sess\xe3o \xe9 transmitida e vira registro p\xfablico da nomea\xe7\xe3o.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nIndica\xe7\xe3o formal\nArgui\xe7\xe3o p\xfablica na comiss\xe3o\nParecer e voto da comiss\xe3o\nVoto secreto no plen\xe1rio\nNomea\xe7\xe3o e posse\n:::\n\n## O relat\xf3rio e o voto da comiss\xe3o\n\nDepois das perguntas, o relator apresenta parecer e a comiss\xe3o vota. Se aprovar, a indica\xe7\xe3o segue para o plen\xe1rio. Se rejeitar, o caminho fica muito mais dif\xedcil, porque o plen\xe1rio ainda pode decidir, mas o sinal pol\xedtico \xe9 forte. A comiss\xe3o funciona como filtro t\xe9cnico e pol\xedtico.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Plen\xe1rio decide em voto secreto\n\nNo plen\xe1rio, a aprova\xe7\xe3o \xe9 por voto secreto. Para ministros do Supremo Tribunal Federal, a Constitui\xe7\xe3o exige maioria absoluta do Senado. Aprovado, o nome volta para a nomea\xe7\xe3o formal e a posse. Rejeitado, a vaga continua aberta e uma nova indica\xe7\xe3o precisa ser feita.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Quem passa por esse caminho\n\nPassam pela sabatina magistrados nos casos constitucionais, ministros do Tribunal de Contas indicados pelo presidente, presidente e diretores do Banco Central, procurador-geral da Rep\xfablica e outras autoridades previstas em lei. Chefes de miss\xe3o diplom\xe1tica tamb\xe9m s\xe3o aprovados, mas em sess\xe3o secreta.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nMinistros do Supremo, diretores do Banco Central e outras autoridades s\xf3 assumem depois de indica\xe7\xe3o, argui\xe7\xe3o p\xfablica e voto secreto no Senado.\n:::")
D.aDz=new C.Hd("blog-senado-cronologia-04-cpi","CPI no Senado: da assinatura ao relat\xf3rio final","Comiss\xe3o Parlamentar de Inqu\xe9rito investiga fato determinado, pode convocar, requisitar documentos e termina com relat\xf3rio, sem condenar ningu\xe9m.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-04-cpi.mp3","## Nasce com fato determinado\n\nUma CPI n\xe3o investiga qualquer assunto. A Constitui\xe7\xe3o exige fato determinado e prazo certo, com requerimento de um ter\xe7o dos membros da Casa. No Senado, isso significa vinte e sete assinaturas. O objeto precisa estar claro desde o nascimento, porque \xe9 ele que limita o poder de investiga\xe7\xe3o.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Instala, escolhe comando e planeja\n\nInstalada a comiss\xe3o, s\xe3o eleitos presidente e vice-presidente, e o relator \xe9 designado. A CPI define roteiro, pede documentos, marca depoimentos e pode criar subcomiss\xf5es. O trabalho \xe9 pol\xedtico e jur\xeddico ao mesmo tempo, com transmiss\xe3o p\xfablica na maior parte das sess\xf5es.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nRequerimento com fato determinado\nInstala\xe7\xe3o e escolha do relator\nDepoimentos e documentos\nRelat\xf3rio e vota\xe7\xe3o\nEncaminhamento ao Minist\xe9rio P\xfablico\n:::\n\n## Poderes de investiga\xe7\xe3o\n\nA CPI tem poderes de investiga\xe7\xe3o pr\xf3prios das autoridades judiciais. Pode convocar testemunhas e investigados, requisitar documentos, quebrar sigilos banc\xe1rio, fiscal e telef\xf4nico nos limites da Constitui\xe7\xe3o e pedir medidas ao Judici\xe1rio quando necess\xe1rio. Quem \xe9 convocado tem direitos, inclusive o de n\xe3o se autoincriminar.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O relat\xf3rio fecha o ciclo\n\nNo fim, o relator apresenta relat\xf3rio com conclus\xf5es e pedidos de indiciamento, quando entende haver ind\xedcios de crime. A comiss\xe3o vota o texto. Se aprovado, ele \xe9 encaminhado ao Minist\xe9rio P\xfablico e a outros \xf3rg\xe3os, que decidem se denunciam, arquivam ou pedem novas dilig\xeancias.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O que a CPI n\xe3o faz\n\nCPI n\xe3o julga, n\xe3o condena e n\xe3o prende por conta pr\xf3pria, salvo pris\xe3o em flagrante nas hip\xf3teses legais. A for\xe7a dela est\xe1 em expor fatos, produzir prova e pressionar institui\xe7\xf5es. A puni\xe7\xe3o, se houver, vem depois, no processo judicial ou administrativo pr\xf3prio.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nComiss\xe3o Parlamentar de Inqu\xe9rito investiga fato determinado, pode convocar, requisitar documentos e termina com relat\xf3rio, sem condenar ningu\xe9m.\n:::")
D.aDy=new C.Hd("blog-senado-cronologia-05-impeachment","Impeachment no Senado: a cronologia do julgamento","A C\xe2mara autoriza, o Senado processa e julga. A condena\xe7\xe3o exige dois ter\xe7os e pode tirar o cargo e inabilitar por oito anos.","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audio/blog/senado-cronologia-05-impeachment.mp3","## A den\xfancia come\xe7a na C\xe2mara\n\nO processo por crime de responsabilidade do presidente da Rep\xfablica come\xe7a com den\xfancia apresentada \xe0 C\xe2mara dos Deputados. Uma comiss\xe3o especial analisa a admissibilidade e o plen\xe1rio decide se autoriza a instaura\xe7\xe3o. Sem autoriza\xe7\xe3o de dois ter\xe7os dos deputados, o caso n\xe3o chega ao Senado.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O Senado recebe e instaura\n\nAutorizado o processo, o Senado forma comiss\xe3o especial, ouve a defesa e decide sobre a instaura\xe7\xe3o. Se aceitar a den\xfancia, o presidente \xe9 afastado do cargo por at\xe9 cento e oitenta dias, e o vice-presidente assume interinamente. Se o julgamento n\xe3o terminar nesse prazo, o afastamento cessa, sem preju\xedzo do processo.\n\n![Plen\xe1rio do Senado Federal](assets/images/blog/senado-plenario.webp)\nFoto: Plen\xe1rio do Senado Federal. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::fluxo Cronologia em ordem\nDen\xfancia e comiss\xe3o na C\xe2mara\nAutoriza\xe7\xe3o por dois ter\xe7os dos deputados\nInstaura\xe7\xe3o e afastamento no Senado\nInstru\xe7\xe3o e defesa\nJulgamento por dois ter\xe7os dos senadores\n:::\n\n## Instru\xe7\xe3o, defesa e debates\n\nNa fase de instru\xe7\xe3o, s\xe3o ouvidas testemunhas, juntadas provas e apresentadas alega\xe7\xf5es. O acusado tem direito \xe0 defesa ampla, com advogados, e pode se manifestar. O presidente do Supremo Tribunal Federal preside o julgamento no Senado, garantindo o rito previsto na Constitui\xe7\xe3o e na lei.\n\n![Projeto de lei em tramita\xe7\xe3o no Senado](assets/images/blog/senado-projeto-lei.webp)\nFoto: Projeto de lei em tramita\xe7\xe3o no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## O julgamento e os dois ter\xe7os\n\nNo julgamento final, cada senador vota nominalmente. A condena\xe7\xe3o s\xf3 acontece com dois ter\xe7os dos votos do Senado. Se n\xe3o atingir esse n\xfamero, o presidente \xe9 absolvido e volta ao cargo, se ainda estiver afastado. \xc9 um julgamento pol\xedtico com forma jur\xeddica, n\xe3o um processo penal comum.\n\n![Sabatina de autoridade no Senado](assets/images/blog/senado-sabatina.webp)\nFoto: Sabatina de autoridade no Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n## Os efeitos da condena\xe7\xe3o\n\nCondenado, o presidente perde o cargo e fica inabilitado por oito anos para exercer fun\xe7\xe3o p\xfablica. A Constitui\xe7\xe3o separa esse efeito das san\xe7\xf5es judiciais cab\xedveis, que podem vir depois em processo pr\xf3prio. O mesmo desenho vale, com adapta\xe7\xf5es, para outras autoridades julgadas pelo Senado.\n\n![Congresso Nacional e a c\xfapula do Senado](assets/images/blog/senado-capa.webp)\nFoto: Congresso Nacional e a c\xfapula do Senado. Fonte: acervo visual do Blog Estudos Jur\xeddicos.\n\n:::destaque Para guardar\nA C\xe2mara autoriza, o Senado processa e julga. A condena\xe7\xe3o exige dois ter\xe7os e pode tirar o cargo e inabilitar por oito anos.\n:::")
D.aaK=w([D.aDA,D.aDB,D.aDx,D.aDz,D.aDy],A.K("q<Hd>"))
D.aW6=new A.F(1,0.9921568627450981,0.9098039215686274,0.8431372549019608,B.q)
D.cmM=w([B.u6,D.aW6],x.W)
D.aK9=new A.bv(0,B.ap,B.k9,B.fP,24)
D.coD=w([D.aK9],x.V)
D.aRh=new A.F(1,0.16470588235294117,0.10196078431372549,0.3058823529411765,B.q)
D.aVy=new A.F(1,0.10588235294117647,0.07058823529411765,0.2,B.q)
D.cBd=w([D.aRh,D.aVy],x.W)
D.bnj=new A.af(61587,"MaterialIcons",!1)
D.c9r=w(["Casos Jur\xeddicos","Caso Jur\xeddico"],x.s)
D.eoa=new C.Lb("casos-juridicos","Casos Jur\xeddicos","Hist\xf3rias reais, processo e julgamento, sem sensacionalismo",D.bnj,B.eT,B.m2,D.c9r)
D.cll=w(["Como ler uma lei","Tutorial","Tutoriais","O que \xe9 lei"],x.s)
D.eo8=new C.Lb("tutoriais-juridicos","Tutoriais Jur\xeddicos","Aprenda o passo a passo, do zero ao uso na pr\xe1tica",B.ck,B.nh,B.Zk,D.cll)
D.cfE=w(["Fil\xf3sofos do Direito","Fil\xf3sofos"],x.s)
D.axx=new C.Lb("filosofos-do-direito","Fil\xf3sofos do Direito","As ideias que moldaram a Justi\xe7a, pessoa por pessoa",B.fu,B.cC,B.ne,D.cfE)
D.ccf=w(["Quem faz as leis","Poderes e institui\xe7\xf5es","Senado Federal","Institui\xe7\xf5es"],x.s)
D.eo7=new C.Lb("instituicoes-e-poderes","Institui\xe7\xf5es e Poderes","Quem faz a lei, quem julga e quem fiscaliza",B.e9,B.jF,B.hK,D.ccf)
D.csg=w(["Seus direitos","Direitos e Justi\xe7a"],x.s)
D.eo9=new C.Lb("direitos-e-justica","Direitos e Justi\xe7a","Seus direitos explicados com exemplos da vida real",B.cd,B.dE,B.kb,D.csg)
D.adA=w([D.eoa,D.eo8,D.axx,D.eo7,D.eo9],A.K("q<Lb>"))
D.eju=new A.E("Nenhum coment\xe1rio seu ainda. Escreva o primeiro.",null,B.iX,null,null,null,null,null,null,null,null)
D.df4=new A.C(B.y5,D.eju,null)
D.aLe=new A.pg(!1,!1,B.bS,!0,90,!0,!0,null)
D.drC=new A.e0(0,0,0,0,null,null,D.aLe,null)
D.blv=new C.a87(0.12,null)
D.drL=new A.e0(null,-20,18,null,null,null,D.blv,null)
D.blw=new C.a87(-0.12,null)
D.drP=new A.e0(18,-20,null,null,null,null,D.blw,null)
D.dtM=new A.Y("nao-lidos","N\xe3o lidos")
D.dzu=new A.Y("em-alta","Em Alta")
D.e9E=new A.E("Como funciona o Blog Jur\xeddico",null,B.hd,null,null,null,null,null,null,null,null)
D.b7I=new A.aO(1,B.P,D.e9E,null)
D.czI=w([Ap.OO,B.O,D.b7I],x.p)
D.dHi=new A.aV(B.F,B.d,B.e,B.j,null,B.i,null,0,D.czI,null)
D.btM=new A.a4(B.cY,18,B.eT,null,null,null)
D.e0b=new A.t(!0,B.j7,null,null,null,null,13.5,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7K=new A.E("Ou\xe7a a narra\xe7\xe3o e des\xe7a tela por tela.",null,D.e0b,null,null,null,null,null,null,null,null)
D.b7X=new A.aO(1,B.P,D.e7K,null)
D.cwh=w([D.btM,B.O,D.b7X],x.p)
D.dHj=new A.aV(B.F,B.d,B.e,B.j,null,B.i,null,0,D.cwh,null)
D.d7h={"Como ler uma lei sem se perder":0,"O que \xe9 lei e como ela surgiu":1,"Poderes e institui\xe7\xf5es do Brasil":2,"Quem faz as leis: C\xe2mara, Senado e Congresso":3,"Seus direitos e como a Justi\xe7a funciona":4}
D.dKd=new A.c5(D.d7h,5,A.K("c5<c>"))
D.ehY=new A.E("Nenhum artigo publicado na base agora.",null,B.bM,null,null,null,null,null,null,null,null)
D.aPY=new A.cV(B.x,null,null,D.ehY,null)
D.dfI=new A.C(Aa.uq,D.aPY,null)
D.dOO=new E.da(D.dfI,null)
D.dSw=new A.bm(" com narra\xe7\xe3o.",null,null,B.a3,null,null,null,null,null,null,null)
D.dT2=new A.bm("Artigos, conceitos e bastidores do Direito, em ",null,null,B.a3,null,null,null,null,null,null,null)
D.dTt=new A.bm(" e ",null,null,B.a3,null,null,null,null,null,null,null)
D.dU6=new A.t(!0,B.c6,null,"PlusJakartaSans",null,null,24,B.fe,null,-0.4,null,null,1.15,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.dUy=new A.t(!0,B.c6,null,"PlusJakartaSans",null,null,16,B.p,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aVU=new A.F(1,0.1411764705882353,0.11372549019607843,0.23921568627450981,B.q)
D.dV4=new A.t(!0,D.aVU,null,"PlayfairDisplay",null,null,34,B.e7,null,-0.5,null,null,1.08,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.dV9=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,14.5,B.Y,null,-0.3,null,null,1.25,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.dWI=new A.t(!0,B.c6,null,null,null,null,11,B.p,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Yp=new A.F(1,0.22745098039215686,0.19607843137254902,0.3411764705882353,B.q)
D.dY5=new A.t(!0,D.Yp,null,null,null,null,16,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZS=new A.t(!0,B.c6,null,null,null,null,11,B.Y,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZW=new A.t(!0,B.c6,null,null,null,null,12,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hW=new A.t(!0,D.Yp,null,null,null,null,17,null,null,null,null,null,1.75,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.e2I=new A.t(!0,B.a2,null,null,null,null,12,null,B.bA,null,null,null,null,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.awt=new A.t(!0,B.c6,null,null,null,null,null,B.p,B.DY,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3Z=new A.t(!0,B.f,null,null,null,null,13.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.hX=new A.t(!0,B.ey,null,null,null,null,17,null,null,null,null,null,1.75,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.e5I=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,19,B.an,null,-0.3,null,null,null,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.e5L=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,13,B.p,null,null,null,null,null,null,null,null,null,B.ab,null,null,null,null,null,null,null,null)
D.dW5=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,12,B.Y,null,1.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9z=new A.E("CASO JUR\xcdDICO \xb7 HIST\xd3RIA REAL",null,D.dW5,null,null,null,null,null,null,null,null)
D.avo=new A.t(!0,B.c6,null,null,null,null,20,B.an,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecY=new A.E("Avaliar artigo",null,D.avo,null,null,null,null,null,null,null,null)
D.dW_=new A.t(!0,B.eT,null,null,null,null,10.5,B.Y,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efE=new A.E("PROCESSO \xb7 J\xdaRI \xb7 MEM\xd3RIA DAS V\xcdTIMAS",null,D.dW_,null,null,null,null,null,null,null,null)
D.dWV=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,11,B.Y,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efZ=new A.E("CASO REAL",null,D.dWV,null,null,null,null,null,null,null,null)
D.ehz=new A.E("Lido",null,R.Um,null,null,null,null,null,null,null,null)
D.aTP=new A.F(1,0.4196078431372549,0.36470588235294116,0.2627450980392157,B.q)
D.dUO=new A.t(!0,D.aTP,null,null,null,null,11,null,B.bA,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ekb=new A.E("Foto real: Suzane escoltada. Fonte: Murderpedia.",null,D.dUO,null,null,null,null,null,null,null,null)
D.elb=new A.E("Coment\xe1rios",null,D.avo,null,null,null,null,null,null,null,null)
D.f3R=new A.z("enviar-comentario-blog",x.O)
D.f4W=new A.z("leitor-blog-por-telas",x.O)
D.f5o=new A.z("blog-busca-padrao-inicio",x.O)
D.f5A=new A.z("campo-comentario-blog",x.O)
D.f5C=new A.z("blog-busca-campo",x.O)
D.f5G=new A.z("aviso-folha-blog",x.O)
D.f5S=new A.z("menu-flutuante-blog",x.O)
D.f5X=new A.z("indicador-tela-blog",x.O)
D.f82=new A.z("grampo-caso-blog",x.O)
D.f8Z=new A.z("abaixar-folha-blog",x.O)
D.faS=new A.z("fio-investigacao-caso",x.O)
D.fba=new A.z("voltar-tela-blog",x.O)
D.fd6=new A.z("descer-tela-blog",x.O)
D.fec=new A.z("area-toque-ouvir-blog",x.O)
D.azz=new C.tq("blog-casos-01-suzane-von-richthofen","Caso Richthofen: a filha, o plano e o j\xfari que parou o Brasil","Manfred e Mar\xedsia von Richthofen foram mortos na madrugada de 31 de outubro de 2002. A investiga\xe7\xe3o desmontou a encena\xe7\xe3o de um assalto, chegou \xe0 filha do casal e terminou num dos j\xfaris mais acompanhados da hist\xf3ria do pa\xeds.",y.h,"Casos Jur\xeddicos","5",y.b)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"f_S","eiE",()=>A.S("^:::(fluxo|quadros|destaque|cenas|personagens)\\s*(.*)$",!0,!1,!1,!1))
w($,"f0x","ej5",()=>A.S("^!\\[([^\\]]*)\\]\\(((?:https?://|assets/)[^)\\s]+)\\)$",!0,!1,!1,!1))
w($,"f2z","ekq",()=>A.S("^(#{1,6})\\s+(.*)$",!0,!1,!1,!1))
w($,"f0E","ejc",()=>A.S("^[-*\u2022]\\s+(.*)$",!0,!1,!1,!1))
w($,"f1C","ejS",()=>A.S("^(\\d+)[.)]\\s+(.*)$",!0,!1,!1,!1))
w($,"f1M","dYF",()=>{var v,u,t=A.a([],x.k)
for(v=0;v<5;++v){u=D.aaK[v]
t.push(C.eBq(u.a,u.b,u.c,y.i,"Senado Federal","4",u.e))}return t})
w($,"f_d","eia",()=>A.S("\\[([^\\]]*)\\]\\((https?://[^)\\s]+)\\)|\\*\\*([^*]+)\\*\\*|__([^_]+)__|~~([^~\\n]+)~~|\\*([^*\\n]+)\\*|`([^`\\n]+)`|(https?://[^\\s)]+)",!0,!1,!1,!1))})()};
(a=>{a["rkobLxGSkWw7CLPLXl1koSZcxoM="]=a.current})($__dart_deferred_initializers__);