((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,D,C,N,E,R,L,M,S,T,U,V,W,X,Y,Z,A_,A0,O,A1,I,A2,A3,A4,A5,A6,A7,A8,G,A9,Aa,Ab,Ac,H,Ad,Ae,Af,Ag,Ah,F,Ai,Aj,Ak,Al,P,K,Am,B={
Bp(d){var x,w,v=A.yU.h(0,d)
if(v==null)return null
for(x=0;x<13;++x){w=A.a5j[x]
if(w.a===v)return w}return null},
dGQ(d){var x=y.k
x=D.G(new D.Y(A.a72,new B.dwC(d),x),x.i("M.E"))
C.c.by(x,new B.dwD())
return x},
L6(d,e){var x,w
for(x=0;x<100;++x){w=A.a72[x]
if(w.a===d&&w.b===e)return w}return null},
aoJ(d){var x,w={}
w.a=d.toLowerCase()
A.cQ1.aW(0,new B.dvX(w))
w=w.a
x=D.W("[^a-z0-9]+",!0,!1,!1,!1)
return C.b.u(D.aa(w,x," "))},
exd(d,e){var x,w=y.V,v=new D.Y(D.a(B.aoJ(e).split(" "),w),new B.dud(),y.B)
if(!v.gR(0).q())return!0
w=D.a([d.b,d.c,d.d],w)
C.c.v(w,d.r)
x=B.aoJ(C.c.a3(w," "))
return v.cF(0,new B.due(x,D.aa(x," ","")))},
etN(d){var x,w,v=d.a
if(v==="cf88")return"codigos"
x=d.e
if(x==="constituicao")return"constituicoes-antigas"
if(x==="codigo")return"codigos"
if(x==="oab")return"oab"
if(x==="estatuto"||C.b.S(d.b,"Estatuto"))return"estatutos"
if(C.QR.k(0,v))return"leis-penais"
w=d.d
x=D.W("^LC\\b|Lei Complementar",!1,!1,!1,!1)
if(x.b.test(w))return"complementares"
if(C.b.S(w,"Decreto-Lei"))return"decretos-leis"
x=D.W("^Decreto\\b",!0,!1,!1,!1)
if(x.b.test(w))return"decretos"
if(!C.b.k(w,"Medida Provis\xf3ria")){x=D.W("^MP\\b",!0,!1,!1,!1)
x=x.b.test(w)}else x=!0
if(x)return"medidas-provisorias"
if(C.QU.k(0,v))return"leis-especiais"
return"ordinarias"},
a1X(d){var x=y.r,w=D.G(new D.Y(A.a8N,new B.duh(d),x),x.i("M.E"))
return w},
enE(d){var x,w,v
if(d==null)x=null
else{w=J.a7(d)
w=D.aa(w,"#","")
x=w}if(x==null)x=""
v=D.bg(x,16)
if(v==null||x.length!==6)return K.K8
return D.d9((v|4278190080)>>>0)},
dCd(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l="pilula_id"
if(!y.f.b(d))return m
x=new B.bqi(d)
if(J.at(x.$1(l))===0)return m
w=J.R(d)
v=w.h(d,"criado_em")
if(v==null)v=w.h(d,"ultimo_acesso_em")
u=x.$1(l)
t=x.$1("lei_id")
s=x.$1("lei_nome")
r=x.$1("artigo_numero")
q=x.$1("artigo_rotulo")
x=x.$1("titulo")
p=B.enE(w.h(d,"cor"))
o=w.h(d,"duracao")
o=o==null?m:J.a7(o)
w=w.h(d,"audio_url")
w=w==null?m:J.a7(w)
n=v==null?m:J.a7(v)
return new B.mg(u,t,s,r,q,x,p,o,w,D.eX(n==null?"":n))},
egM(d){return new B.Jn(d,null)},
bG:function bG(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
cn:function cn(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
nO:function nO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cu:function cu(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dwC:function dwC(d){this.a=d},
dwD:function dwD(){},
dvX:function dvX(d){this.a=d},
dud:function dud(){},
due:function due(d,e){this.a=d
this.b=e},
duh:function duh(d){this.a=d},
nT:function nT(d,e){this.a=d
this.b=e},
mg:function mg(d,e,f,g,h,i,j,k,l,m){var _=this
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
bqi:function bqi(d){this.a=d},
bqj:function bqj(){},
bqn:function bqn(d){this.a=d},
bqk:function bqk(){},
bql:function bql(d){this.a=d},
bqm:function bqm(d){this.a=d},
bqo:function bqo(d){this.a=d},
uN:function uN(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.e=g},
Jn:function Jn(d,e){this.e=d
this.a=e},
akN:function akN(d,e,f,g,h,i){var _=this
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
d3B:function d3B(d,e){this.a=d
this.b=e},
d3C:function d3C(d,e){this.a=d
this.b=e},
d3w:function d3w(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d3V:function d3V(d){this.a=d},
d3t:function d3t(d){this.a=d},
d3u:function d3u(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
d4f:function d4f(d){this.a=d},
d4g:function d4g(d,e){this.a=d
this.b=e},
d3s:function d3s(d,e){this.a=d
this.b=e},
d3n:function d3n(d,e,f){this.a=d
this.b=e
this.c=f},
d3o:function d3o(d,e){this.a=d
this.b=e},
d3A:function d3A(){},
d4h:function d4h(d){this.a=d},
d3v:function d3v(d,e){this.a=d
this.b=e},
d3x:function d3x(d,e){this.a=d
this.b=e},
d3y:function d3y(d){this.a=d},
d4i:function d4i(d){this.a=d},
d4b:function d4b(d){this.a=d},
d4c:function d4c(d){this.a=d},
d4d:function d4d(d){this.a=d},
d4e:function d4e(d){this.a=d},
d3l:function d3l(d,e,f){this.a=d
this.b=e
this.c=f},
d3m:function d3m(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d3k:function d3k(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d3W:function d3W(d,e){this.a=d
this.b=e},
d3X:function d3X(d,e){this.a=d
this.b=e},
d3Y:function d3Y(d,e){this.a=d
this.b=e},
d3Z:function d3Z(){},
d4_:function d4_(){},
d40:function d40(){},
d41:function d41(){},
d42:function d42(d){this.a=d},
d43:function d43(d){this.a=d},
d44:function d44(d){this.a=d},
d3r:function d3r(d,e,f){this.a=d
this.b=e
this.c=f},
d3p:function d3p(d){this.a=d},
d3q:function d3q(d,e){this.a=d
this.b=e},
d3N:function d3N(d){this.a=d},
d3O:function d3O(d){this.a=d},
d3P:function d3P(d){this.a=d},
d3Q:function d3Q(d){this.a=d},
d3R:function d3R(d,e){this.a=d
this.b=e},
d3S:function d3S(d){this.a=d},
d3U:function d3U(d){this.a=d},
d3L:function d3L(){},
d3T:function d3T(d){this.a=d},
d3M:function d3M(d){this.a=d},
d48:function d48(d,e,f){this.a=d
this.b=e
this.c=f},
d47:function d47(d,e,f){this.a=d
this.b=e
this.c=f},
d3z:function d3z(d,e){this.a=d
this.b=e},
d46:function d46(d,e,f){this.a=d
this.b=e
this.c=f},
d45:function d45(d,e,f){this.a=d
this.b=e
this.c=f},
d3G:function d3G(d,e){this.a=d
this.b=e},
d3H:function d3H(d,e,f){this.a=d
this.b=e
this.c=f},
d3J:function d3J(){},
d3I:function d3I(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d3F:function d3F(d,e){this.a=d
this.b=e},
d3D:function d3D(d,e){this.a=d
this.b=e},
d3K:function d3K(d){this.a=d},
d3E:function d3E(d){this.a=d},
d49:function d49(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d4a:function d4a(d,e){this.a=d
this.b=e}},A,Q,An,Ao,Ap
J=c[1]
D=c[0]
C=c[2]
N=c[151]
E=c[110]
R=c[757]
L=c[162]
M=c[853]
S=c[350]
T=c[355]
U=c[299]
V=c[856]
W=c[457]
X=c[855]
Y=c[762]
Z=c[435]
A_=c[415]
A0=c[649]
O=c[399]
A1=c[191]
I=c[233]
A2=c[183]
A3=c[172]
A4=c[446]
A5=c[282]
A6=c[242]
A7=c[205]
A8=c[458]
G=c[174]
A9=c[796]
Aa=c[497]
Ab=c[521]
Ac=c[450]
H=c[343]
Ad=c[854]
Ae=c[374]
Af=c[420]
Ag=c[239]
Ah=c[384]
F=c[196]
Ai=c[428]
Aj=c[190]
Ak=c[852]
Al=c[313]
P=c[222]
K=c[378]
Am=c[396]
B=a.updateHolder(c[19],B)
A=c[851]
Q=c[84]
An=c[221]
Ao=c[210]
Ap=c[630]
B.bG.prototype={}
B.cn.prototype={}
B.nO.prototype={}
B.cu.prototype={
gbPO(){var x=this.b,w="Art. "+x
return x<=9?w+"\xba":w}}
B.nT.prototype={}
B.mg.prototype={
a43(d){var x=this
return new B.mg(x.a,x.b,x.c,x.d,x.e,x.f,x.r,x.w,x.x,d)},
avz(){var x=this
return D.a4(["pilula_id",x.a,"lei_id",x.b,"lei_nome",x.c,"artigo_numero",x.d,"artigo_rotulo",x.e,"titulo",x.f,"cor","#"+C.b.aR(C.m.mJ(x.r.J()&16777215,16),6,"0").toUpperCase(),"duracao",x.w,"audio_url",x.x],y.N,y.z)},
aoE(){var x=D.ca(this.avz(),y.N,y.z),w=this.y
x.m(0,"criado_em",(w==null?new D.aQ(Date.now(),0,!1):w).dA().cc())
return x},
aoF(){var x=D.ca(this.avz(),y.N,y.z),w=this.y
x.m(0,"ultimo_acesso_em",(w==null?new D.aQ(Date.now(),0,!1):w).dA().cc())
return x}}
B.bqj.prototype={
y_(d){return this.bvQ(d)},
bvQ(d){var x=0,w=D.l(y.d),v,u=2,t=[],s,r,q,p,o
var $async$y_=D.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return D.b(Q.aoE(d),$async$y_)
case 7:s=f
if(s==null||s.length===0){q=D.a([],y.s)
v=q
x=1
break}r=C.X.bz(0,s,null)
if(!y._.b(r)){q=D.a([],y.s)
v=q
x=1
break}q=y.W
q=D.G(new D.e_(J.bC(r,B.eyz(),y.X),q),q.i("M.E"))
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
return D.k($async$y_,w)},
By(d,e,f){return this.bo9(d,e,f)},
bo9(d,e,f){var x=0,w=D.l(y.H),v=1,u=[],t,s,r,q,p,o,n
var $async$By=D.h(function(g,h){if(g===1){u.push(h)
x=v}for(;;)switch(x){case 0:v=3
t=D.a([],y.t)
for(r=e.length,q=0;q<e.length;e.length===r||(0,D.J)(e),++q){s=e[q]
p=f?s.aoE():s.aoF()
J.bc(t,p)}x=6
return D.b(Q.Sx(d,C.X.bp(t,null)),$async$By)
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
return D.k($async$By,w)},
gacm(){var x,w
try{x=$.bb().b
x===$&&D.f()
return x}catch(w){return null}},
il(){var x=0,w=D.l(y.K),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9
var $async$il=D.h(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b9=J
x=3
return D.b(An.my("pilulas_favoritos_excluidos_v1",null,null),$async$il)
case 3:b2=b9.qT(c1)
b9=J
x=4
return D.b(s.y_("pilulas_favoritos_v1"),$async$il)
case 4:b3=b9.cm(c1,new B.bqn(b2))
b4=D.G(b3,b3.$ti.i("M.E"))
b5=b4
x=5
return D.b(s.y_("pilulas_recentes_v1"),$async$il)
case 5:b6=c1
b7=s.gacm()
b3=b7
if(b3==null)a5=null
else{b3=b3.gaL().e.a
a5=b3==null?null:b3.r}r=a5
if(b7==null||r==null){v=new D.a0t(b5,b6)
x=1
break}u=7
b3=b2,b3=D.dc(b3,b3.r,D.N(b3).c),a6=b3.$ti.c
case 10:if(!b3.q()){x=11
break}a7=b3.d
q=a7==null?a6.a(a7):a7
x=12
return D.b(b7.a1("pilulas_favoritos").he(0).ac("user_id",r.a).ac("pilula_id",q),$async$il)
case 12:x=10
break
case 11:x=J.at(b5)!==0?13:14
break
case 13:b3=b7.a1("pilulas_favoritos")
p=D.a([],y.t)
for(a6=b5,a7=a6.length,a8=y.N,a9=y.z,b0=0;b0<a6.length;a6.length===a7||(0,D.J)(a6),++b0){o=a6[b0]
n=D.I(a8,a9)
J.bq(n,"user_id",r.a)
J.ev(n,o.aoE())
J.bc(p,n)}x=15
return D.b(b3.EG(p,!0,"user_id,pilula_id"),$async$il)
case 15:case 14:x=J.ct(b6)?16:17
break
case 16:p=b7.a1("pilulas_recentes")
m=D.a([],y.t)
for(n=J.aj(b6),b3=y.N,a6=y.z;n.q();){l=n.gC(n)
k=D.I(b3,a6)
J.bq(k,"user_id",r.a)
J.ev(k,l.aoF())
J.bc(m,k)}x=18
return D.b(p.EG(m,!0,"user_id,pilula_id"),$async$il)
case 18:case 17:x=19
return D.b(b7.a1("pilulas_favoritos").ig(0).ac("user_id",r.a).cf(0,"created_at",!1).bR(200),$async$il)
case 19:j=c1
x=20
return D.b(b7.a1("pilulas_recentes").ig(0).ac("user_id",r.a).cf(0,"ultimo_acesso_em",!1).bR(30),$async$il)
case 20:i=c1
p=y.s
h=D.a([],p)
for(n=J.aj(j);n.q();){g=n.gC(n)
f=B.dCd(s.bwg(g))
e=null
if(f!=null){e=f
if(!J.lX(b2,e.a))J.bc(h,e)}}d=s.aC9(b5,h)
a0=D.a([],p)
for(p=J.aj(i);p.q();){a1=p.gC(p)
a2=B.dCd(a1)
a3=null
if(a2!=null){a3=a2
J.bc(a0,a3)}}p=s.aC9(b6,a0)
a4=D.ce(p,0,D.cS(30,"count",y.S),D.a0(p).c).bu(0)
x=21
return D.b(s.By("pilulas_favoritos_v1",d,!0),$async$il)
case 21:x=22
return D.b(s.By("pilulas_recentes_v1",a4,!1),$async$il)
case 22:v=new D.a0t(d,a4)
x=1
break
u=2
x=9
break
case 7:u=6
b8=t.pop()
v=new D.a0t(b5,b6)
x=1
break
x=9
break
case 6:x=2
break
case 9:case 1:return D.j(v,w)
case 2:return D.i(t.at(-1),w)}})
return D.k($async$il,w)},
bwg(d){var x,w,v,u="criado_em"
if(!y.f.b(d))return C.c_
x=y.N
w=y.z
v=J.cT(d)
w=D.ca(v.mo(d,x,w),x,w)
x=v.h(d,"created_at")
w.m(0,u,x==null?v.h(d,u):x)
return w},
aC9(d,e){var x,w,v,u,t,s,r,q,p,o=y.A,n=D.I(y.N,o)
o=D.G(d,o)
C.c.v(o,e)
x=o.length
w=0
for(;w<o.length;o.length===x||(0,D.J)(o),++w){v=o[w]
u=v.a
t=n.h(0,u)
s=!0
if(t!=null){r=v.y
if(r==null)r=D.e3(0,1,1,0,0,0)
q=t.y
if(q==null)q=D.e3(0,1,1,0,0,0)
p=r.a
if(p<=q.gef())s=p===q.gef()&&r.b>q.gk6()}if(s)n.m(0,u,v)}o=n.$ti.i("bo<2>")
o=D.G(new D.bo(n,o),o.i("M.E"))
C.c.by(o,new B.bqk())
return o},
yN(d){return this.bPk(d)},
bPk(d){var x=0,w=D.l(y.y),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$yN=D.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return D.b(s.y_("pilulas_favoritos_v1"),$async$yN)
case 3:k=f
j=J.cT(k)
i=j.aT(k,new B.bql(d))
h=new D.aQ(Date.now(),0,!1)
if(i){j=j.er(k,new B.bqm(d))
o=D.G(j,j.$ti.i("M.E"))}else{j=D.a([d.a43(h)],y.s)
C.c.v(j,k)
o=j}x=4
return D.b(s.By("pilulas_favoritos_v1",o,!0),$async$yN)
case 4:j=d.a
x=5
return D.b(Ao.L7("pilulas_favoritos_excluidos_v1",j,i),$async$yN)
case 5:r=s.gacm()
n=r
if(n==null)m=null
else{n=n.gaL().e.a
m=n==null?null:n.r}q=m
x=r!=null&&q!=null?6:7
break
case 6:u=9
x=i?12:14
break
case 12:x=15
return D.b(r.a1("pilulas_favoritos").he(0).ac("user_id",q.a).ac("pilula_id",j),$async$yN)
case 15:x=13
break
case 14:j=r.a1("pilulas_favoritos")
p=D.I(y.N,y.z)
J.bq(p,"user_id",q.a)
J.ev(p,d.a43(h).aoE())
J.bq(p,"created_at",h.dA().cc())
x=16
return D.b(j.EG(p,!0,"user_id,pilula_id"),$async$yN)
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
return D.k($async$yN,w)},
Ej(d){return this.c4c(d)},
c4c(d){var x=0,w=D.l(y.d),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Ej=D.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=new D.aQ(Date.now(),0,!1)
k=D.a([d.a43(l)],y.s)
i=C.c
h=k
g=J
x=3
return D.b(s.y_("pilulas_recentes_v1"),$async$Ej)
case 3:i.v(h,g.cm(f,new B.bqo(d)))
o=D.ce(k,0,D.cS(30,"count",y.S),y.A).bu(0)
x=4
return D.b(s.By("pilulas_recentes_v1",o,!1),$async$Ej)
case 4:r=s.gacm()
k=r
if(k==null)n=null
else{k=k.gaL().e.a
n=k==null?null:k.r}q=n
x=r!=null&&q!=null?5:6
break
case 5:u=8
k=r.a1("pilulas_recentes")
p=D.I(y.N,y.z)
J.bq(p,"user_id",q.a)
J.ev(p,d.a43(l).aoF())
x=11
return D.b(k.hw(p,"user_id,pilula_id"),$async$Ej)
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
return D.k($async$Ej,w)}}
B.uN.prototype={
gnC(){var x=this
return x.c.length===0&&x.b<=9?"Art. "+x.b+"\xba":"Art. "+x.a}}
B.Jn.prototype={
M(){var x=null,w=D.a([],y.F),v=$.aF()
return new B.akN(new D.eF(0,!0,x,x,x,w,v),new D.cR(C.bj,v),D.kf(!0,x,!0,!0,x,x,!1),A.Ep,A.aa8,A.aa8)}}
B.akN.prototype={
ga0P(){var x=this.r
if(x===$){this.a.toString
x=this.r=new B.bqj()}return x},
gn8(){var x=this.ay
return x==null?this.ay=D.I(y.N,y.T):x},
gaJ3(){var x,w,v,u,t=this.x,s=t==null?null:B.Bp(t.a)
if(s==null||s.e.length===0)return null
for(t=s.e,x=t.length,w=this.y,v=0;v<x;++v){u=t[v]
if(u.a===w)return u}return C.c.gP(t)},
a0(){var x,w=this
w.a6()
w.a.toString
x=$.cB()
x.Uh()
w.a.toString
x.af(0,w.gatS())
w.cx=!0
w.Yv()
w.No()
w.a.toString},
p(){var x,w=this
w.aGx(!0)
x=w.cx
if(x===!0){w.a.toString
x=$.cB()
x.V(0,w.gatS())}w.a.toString
x=$.cB()
x.E4()
w.d.p()
x=w.e
x.a5$=$.aF()
x.a_$=0
w.f.p()
w.a7()},
BG(d){var x,w
if(N.dsv(d,"",""))return null
for(x=0;x<138;++x){w=A.a8N[x]
if(w.a===d)return w}return null},
Yv(){var x=0,w=D.l(y.H),v,u=this,t
var $async$Yv=D.h(function(d,e){if(d===1)return D.i(e,w)
for(;;)switch(x){case 0:x=3
return D.b(u.ga0P().il(),$async$Yv)
case 3:t=e
if(u.c==null){x=1
break}u.l(new B.d3B(u,t))
case 1:return D.j(v,w)}})
return D.k($async$Yv,w)},
No(){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p
var $async$No=D.h(function(d,e){if(d===1)return D.i(e,w)
for(;;)switch(x){case 0:x=3
return D.b(G.qo("pilulas"),$async$No)
case 3:p=e
if(u.c==null){x=1
break}u.l(new B.d3C(u,p))
for(t=J.aj(u.at),s=J.R(p);t.q();){r=t.gC(t).a
q=s.h(p,r)
if((q==null?null:q.c)!==!0)G.ja("pilulas",r,!1,null,!0,null)}case 1:return D.j(v,w)}})
return D.k($async$No,w)},
b9g(){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null
l.a.toString
x=$.cB()
w=x.gf_()
if(w==null)return
v=w.a
u=v.split(":")
if(u.length!==2)return
t=l.BG(u[0])
s=t==null
r=s?k:B.Bp(t.a)
q=D.bg(u[1],k)
if(s||r==null||q==null)return
if(B.L6(r.a,q)==null)return
l.a.toString
s=x.at
p=s==null?k:C.m.ai(s.a,1000)
if(p==null)p=0
if(p<=0)return
o=C.m.Z(C.l.ab(C.m.ai(x.as.a,1000)/p*100),0,100)
n=J.x(l.gn8(),v)
x=n==null
v=x?k:n.b
m=v===!0||o>=95
if((x?k:n.a)===o){v=(x?k:n.b)!==m
x=v}else x=!0
if(x)if(l.c!=null)l.l(new B.d3w(l,w,o,m,n))
l.bGV()},
aGx(d){var x,w,v,u,t,s,r,q=this
q.a.toString
x=$.cB()
w=x.gf_()
if(w==null)return
v=q.gn8()
u=w.a
t=J.x(v,u)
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
G.ja("pilulas",u,!1,t.b,null,x)},
bGV(){return this.aGx(!1)},
Ok(d){return J.iI(this.at,new B.d3V(d))},
Hz(d){return this.b8z(d)},
b8z(d){var x=0,w=D.l(y.H),v=this,u,t,s,r
var $async$Hz=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:r=v.ga0P()
x=2
return D.b(r.yN(d),$async$Hz)
case 2:x=3
return D.b(r.y_("pilulas_favoritos_v1"),$async$Hz)
case 3:u=f
t=J.iI(u,new B.d3t(d))
r=d.a
s=J.x(v.gn8(),r)
if(v.c!=null)v.l(new B.d3u(v,u,d,s,t))
G.ja("pilulas",r,!1,null,t,null)
return D.j(null,w)}})
return D.k($async$Hz,w)},
ahT(d,e,f){var x=d.a,w=""+e.b
return new B.mg(x+":"+w,x,d.b,w,e.gbPO(),e.c,f,e.d,e.e,null)},
bk_(d){return this.Ok(d.a)},
Xx(d){return this.b8K(d)},
b8K(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o
var $async$Xx=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:o=d.a.split(":")
if(o.length!==2){x=1
break}t=u.BG(o[0])
s=t==null
r=s?null:B.Bp(t.a)
q=D.bg(o[1],null)
if(s||r==null||q==null){x=1
break}p=B.L6(r.a,q)
if(p==null){x=1
break}x=3
return D.b(u.Hz(u.ahT(t,p,r.d)),$async$Xx)
case 3:case 1:return D.j(v,w)}})
return D.k($async$Xx,w)},
Cq(d,e,f,g){return this.bLp(d,e,f,g)},
Rd(d,e,f){return this.Cq(d,e,f,!0)},
bLp(a0,a1,a2,a3){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Cq=D.h(function(a4,a5){if(a4===1)return D.i(a5,w)
for(;;)switch(x){case 0:if(a3)G.ja("pilulas",a0.a+":"+a2.b,!0,null,null,null)
t=B.dGQ(a1.a)
s=C.c.mw(t,new B.d4f(a2))
r=a1.d
x=3
return D.b(u.ga0P().Ej(u.ahT(a0,a2,r)),$async$Cq)
case 3:q=a5
if(u.c==null){x=1
break}u.l(new B.d4g(u,q))
u.a.toString
p=$.cB()
o=D.a([],y.I)
for(n=t.length,m=a0.b+" \xb7 P\xedlulas",l=a0.a,k=l+":",j=0;j<t.length;t.length===n||(0,D.J)(t),++j){i=t[j]
h=i.b
g=""+h
h=h<=9
f="Art. "+g
e=h?f+"\xba":f
d=C.Fj.h(0,l)
if(d==null)d=H.eZ
h=h?f+"\xba":f
o.push(new P.iM(k+g,e+" \xb7 "+i.c,m,i.e,r,d,h,i.f,i.r,null,null,null,C.f0,C.eN,null,null,null,null,!1,null,null))}x=4
return D.b(p.aoJ(o,s<0?0:s),$async$Cq)
case 4:r=u.c
if(r==null){x=1
break}u.a.toString
p=$.cB()
x=5
return D.b(D.Fk(r,u.gabe(),u.gadi(),p),$async$Cq)
case 5:case 1:return D.j(v,w)}})
return D.k($async$Cq,w)},
a0B(){var x=0,w=D.l(y.H),v,u=this,t,s,r
var $async$a0B=D.h(function(d,e){if(d===1)return D.i(e,w)
for(;;)switch(x){case 0:t=u.BG("cp")
s=B.Bp("cp")
r=B.L6("penal",5)
if(t==null||s==null||r==null){x=1
break}x=3
return D.b(u.Rd(t,s,r),$async$a0B)
case 3:case 1:return D.j(v,w)}})
return D.k($async$a0B,w)},
rs(d){return this.b6K(d)},
b6K(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$rs=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:k=u.BG(d.b)
if(k==null){x=1
break}t=k.a
s=B.Bp(t)
r=D.bg(d.d,null)
q=s!=null
p=q&&r!=null?B.L6(s.a,r):null
x=q&&p!=null?3:4
break
case 3:x=5
return D.b(u.yc(k),$async$rs)
case 5:x=u.c!=null?6:7
break
case 6:x=8
return D.b(u.Rd(k,s,p),$async$rs)
case 8:case 7:x=1
break
case 4:q=d.x
x=q!=null&&q.length!==0?9:10
break
case 9:o=d.a
G.ja("pilulas",o,!0,null,null,null)
x=11
return D.b(u.ga0P().Ej(d),$async$rs)
case 11:n=f
if(u.c==null){x=1
break}u.l(new B.d3s(u,n))
u.a.toString
m=$.cB()
l=d.e
t=C.Fj.h(0,t)
if(t==null)t=H.eZ
x=12
return D.b(m.m1(D.a([P.rb(null,null,null,d.r,K.fh,null,null,!1,null,null,t,o,null,null,l,d.c+" \xb7 P\xedlulas",C.eN,l+" \xb7 "+d.f,C.f0,null,q)],y.I)),$async$rs)
case 12:t=u.c
if(t==null){x=1
break}u.a.toString
x=13
return D.b(D.Fk(t,u.gabe(),u.gadi(),m),$async$rs)
case 13:x=1
break
case 10:x=14
return D.b(u.yc(k),$async$rs)
case 14:case 1:return D.j(v,w)}})
return D.k($async$rs,w)},
yc(d){return this.b6w(d)},
b6w(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q
var $async$yc=D.h(function(e,f){if(e===1)return D.i(f,w)
for(;;)switch(x){case 0:r=d.a
q=B.Bp(r)
u.l(new B.d3n(u,d,q))
if(q==null){x=1
break}x=3
return D.b(u.Nh(r),$async$yc)
case 3:t=f
if(u.c!=null){s=u.x
r=(s==null?null:s.a)!==r}else r=!0
if(r){x=1
break}u.l(new B.d3o(u,t))
case 1:return D.j(v,w)}})
return D.k($async$yc,w)},
Nh(d){return this.be_(d)},
be_(d){var x=0,w=D.l(y.G),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Nh=D.h(function(a0,a1){if(a0===1){t.push(a1)
x=u}for(;;)switch(x){case 0:u=4
x=7
return D.b(A7.a1O("",d,""),$async$Nh)
case 7:s=a1
r=D.I(y.N,y.D)
q=""
for(i=J.aj(s);i.q();){p=i.gC(i)
h=J.x(p,"numero")
o=C.b.u(D.n(h==null?"":h))
h=J.x(p,"texto")
n=C.b.u(D.n(h==null?"":h))
if(J.at(o)===0||J.at(n)===0)continue
h=J.x(p,"capitulo")
m=C.b.u(D.n(h==null?"":h))
if(J.at(m)!==0)q=m
l=D.W("^(\\d+)(.*)$",!0,!1,!1,!1).bD(o)
if(l==null){q=C.c.a3(J.Lh(n,"\n")," \xb7 ")
continue}h=l.b[1]
h.toString
h=D.ff(h,null,null)
g=l.b[2]
g.toString
k=new B.uN(o,h,C.b.u(g),q)
j=J.x(r,o)
if(j!=null)h=j.e.length===0&&J.at(q)!==0
else h=!0
if(h)J.bq(r,o,k)}i=r
h=D.N(i).i("bo<2>")
i=D.G(new D.bo(i,h),h.i("M.E"))
C.c.by(i,new B.d3A())
v=i
x=1
break
u=2
x=6
break
case 4:u=3
e=t.pop()
v=A.Ep
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return D.j(v,w)
case 2:return D.i(t.at(-1),w)}})
return D.k($async$Nh,w)},
bCO(){var x,w=this
if(w.x!=null)w.l(new B.d4h(w))
else{x=w.c
x.toString
D.ai(x,!1).e1()}},
atG(d){this.l(new B.d3v(this,d))},
gba7(){var x,w=this,v=w.x,u=v==null?null:B.Bp(v.a),t=w.gaJ3()
if(u==null||t==null)return A.Ep
x=B.aoJ(w.w)
if(x.length!==0){v=J.cm(w.Q,new B.d3x(u,x))
v=D.G(v,v.$ti.i("M.E"))
return v}v=J.cm(w.Q,new B.d3y(t))
v=D.G(v,v.$ti.i("M.E"))
return v},
A(d){var x,w,v,u,t,s,r=this,q=null,p=D.af(d,C.Z,y.l).w.a.a
if(p>=1024)x=56
else x=p>=640?32:24
w=r.d
v=r.bBh(d,x)
u=r.x==null?r.bgW(d,x):r.bgV(d,x)
t=y.p
u=I.nW(q,C.r,w,C.E,C.bM,q,q,!1,q,q,C.C,D.a([new I.di(v,q),new I.di(D.aZ(new D.bd(Ap.V0,new D.B(new D.O(x,0,x,0),u,q),q),q,q,q),q),A.dK4],t))
v=A2.FL("pilulas",K.K8,320,new B.d4i(r),r.gags(),"Digite lei, sigla, artigo ou tema\u2026",w)
w=A3.a3y(A.f6U,K.K8,96,w)
r.a.toString
s=$.cB()
return D.bP(q,C.R,new D.aO(C.U,q,C.a1,C.r,D.a([u,v,w,D.bj(10,D.cj(!0,D.dBR(q,r.gabe(),r.gadi(),!0,s),C.W,!1),q,q,0,0,q,q)],t),q),q,q,q)},
bBh(d,e){var x,w,v,u,t=this,s=null,r=t.x,q=r==null,p=q?s:B.Bp(r.a),o=p==null,n=o?s:p.d
if(n==null){n=q?s:r.f
x=n}else x=n
if(x==null)x=C.qd
n=q?s:r.b
if(n==null)n="P\xedlulas"
w=!q
v=w?r.d+" \xb7 P\xedlulas em \xe1udio, um artigo por vez":"Um artigo por vez, em \xe1udio curto, para entender hoje e lembrar amanh\xe3."
q=q?C.oj:x
u=w&&!o?"Digite o n\xfamero do artigo\u2026":"Digite lei, sigla, artigo ou tema\u2026"
o=w&&!o?"Artigos de "+r.b+" \xb7 busque pelo n\xfamero ou escolha um t\xedtulo":"Busca s\xf3 das P\xedlulas, p\xedlula pronta toca play direto"
w=w?Ak.cqm:D.a([new D.d5([C.d1,"Em Alta",new B.d4b(t),!1]),new D.d5([C.ca,"Favoritos",new B.d4c(t),!1]),new D.d5([C.d0,"Recentes",new B.d4d(t),!1]),new D.d5([C.es,"Desempenho",new B.d4e(t),!1])],y.R)
return Aj.Wg(w,t.e,t.f,u,o,"pilulas",x,q,v,"assets/images/pilulas-painel.webp",t.gb97(),t.gags(),n,"em \xe1udio")},
Mh(d,e){return this.b6j(d,e)},
b6j(d,e){var x=0,w=D.l(y.H),v,u=this,t,s,r
var $async$Mh=D.h(function(f,g){if(f===1)return D.i(g,w)
for(;;)switch(x){case 0:x=J.ct(u.Q)?3:5
break
case 3:g=u.Q
x=4
break
case 5:x=6
return D.b(u.Nh(d.a),$async$Mh)
case 6:case 4:r=g
if(u.c==null){x=1
break}t=D.a([],y.n)
for(s=J.aj(r);s.q();)t.push(new B.d3l(s.gC(s),e,d).$0())
s=u.c
s.toString
x=7
return D.b(D.d6(C.H,null,new B.d3m(u,d,t,e),null,s,!0,!0,!0,null,null,!1,!1,y.H),$async$Mh)
case 7:u.No()
case 1:return D.j(v,w)}})
return D.k($async$Mh,w)},
bCL(d){var x,w,v,u,t,s=null,r=d.split(":")
if(r.length!==2)return s
x=this.BG(r[0])
w=x==null
v=w?s:B.Bp(x.a)
u=D.bg(r[1],s)
if(w||v==null||u==null)return s
t=B.L6(v.a,u)
if(t==null)return s
return new D.aH(x,v,t)},
n2(d){return this.bmu(d)},
bmu(d){var x=0,w=D.l(y.H),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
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
return D.b(L.OU("pilulas"),$async$n2)
case 9:t=a0
s=u.c
if(s==null){x=1
break}r=D.a([],y.Y)
for(q=J.aj(t);q.q();){p=q.gC(q)
o=J.R(p)
n=u.bCL(D.n(o.h(p,"chave")))
m={}
m.a=null
if(n!=null){m.a=n
l=n.c
k=l.b
j="Art. "+k
k=k<=9?j+"\xba":j
r.push(new F.eD(k+" \xb7 "+l.c,n.a.b+" \xb7 "+D.n(o.h(p,"aberturas"))+" aberturas \xb7 "+D.n(o.h(p,"pessoas"))+" alunos",C.d1,n.b.d,new B.d3W(m,u)))}}x=10
return D.b(F.jL(s,"pilulas-em-alta",C.qd,"As p\xedlulas mais ouvidas por todos os alunos.",C.d1,r,"Ainda sem p\xedlulas ouvidas registradas. O ranking nasce das ouvidas de verdade.","Em Alta"),$async$n2)
case 10:x=4
break
case 6:s=u.c
s.toString
r=D.a([],y.Y)
for(q=J.aj(u.at);q.q();){p=q.gC(q)
o=p.e
m=p.f
l=p.w
k=p.c
l=l==null?k:k+" \xb7 "+l
r.push(new F.eD(o+" \xb7 "+m,l,C.cW,p.r,new B.d3X(u,p)))}x=11
return D.b(F.jL(s,"pilulas-favoritos",C.qd,"P\xedlulas que voc\xea guardou com o cora\xe7\xe3o.",C.ca,r,"Nenhum favorito ainda. Toque no cora\xe7\xe3o de uma p\xedlula para guardar aqui.","Favoritos"),$async$n2)
case 11:x=4
break
case 7:s=u.c
s.toString
r=D.a([],y.Y)
for(q=J.aj(u.ax);q.q();){p=q.gC(q)
o=p.e
m=p.f
l=p.w
k=p.c
l=l==null?k:k+" \xb7 "+l
r.push(new F.eD(o+" \xb7 "+m,l,H.eZ,p.r,new B.d3Y(u,p)))}x=12
return D.b(F.jL(s,"pilulas-recentes",C.qd,"O que voc\xea ouviu por \xfaltimo nas P\xedlulas.",C.d0,r,"Nada ouvido ainda. Comece pelos c\xf3digos principais ou pelo Em Alta.","Recentes"),$async$n2)
case 12:x=4
break
case 8:i=C.c.cq(A.EO,0,new B.d3Z())
s=J.cm(J.im(u.gn8()),new B.d4_())
h=s.gD(s)
s=J.cm(J.im(u.gn8()),new B.d40())
g=s.gD(s)
f=J.nN(J.im(u.gn8()),0,new B.d41())
s=u.c
s.toString
r=h===0?"Ou\xe7a uma p\xedlula at\xe9 95% para concluir a primeira.":"Conclu\xedda \xe9 p\xedlula ouvida at\xe9 95% ou mais."
q=g===0?"P\xedlula come\xe7ada e n\xe3o conclu\xedda aparece aqui.":"Continue de onde parou pelos Recentes."
p=J.at(u.at)
o=J.bD(u.at)?"Toque no cora\xe7\xe3o de uma p\xedlula para guardar.":"P\xedlulas guardadas para ouvir de novo."
m=J.at(u.ax)
l=J.bD(u.ax)?"O que voc\xea ouvir aparece aqui.":"\xdaltimas p\xedlulas ouvidas."
x=13
return D.b(F.jL(s,"pilulas-desempenho",C.qd,"Seu avan\xe7o nas P\xedlulas, salvo na sua conta.",C.es,D.a([new F.eD(""+h+" de 100 p\xedlulas conclu\xeddas",r,S.ik,null,null),new F.eD(""+g+" em andamento",q,H.eZ,null,new B.d42(u)),new F.eD(D.n(f)+" aberturas registradas","Plays das p\xedlulas salvos na sua conta.",C.dv,null,null),new F.eD("100 p\xedlulas prontas","\xc1udio curto de um artigo por vez, nas leis com \xe1rea pronta.",H.eZ,null,null),new F.eD(""+i+" leis no cat\xe1logo","C\xf3digos principais primeiro, depois o Explorar Cat\xe1logo.",C.b6,null,null),new F.eD(""+p+" favoritos",o,C.ca,null,new B.d43(u)),new F.eD(""+m+" recentes",l,C.d0,null,new B.d44(u))],y.Y),"","Desempenho"),$async$n2)
case 13:x=4
break
case 4:case 1:return D.j(v,w)}})
return D.k($async$n2,w)},
asH(d,e){var x=this.c
x.toString
D.ai(x,!1).aq(D.bs(new B.d3r(this,d,e),null,y.z))},
agr(d){var x=null,w=D.a([D.q(x,x,C.h,x,x,new D.u(C.o,x,x,D.p(999),x,x,C.k),x,20,x,x,x,x,x,4),C.Q,new D.bQ(1,C.am,D.d(d.toUpperCase(),x,x,x,x,x,T.atf,x,x,x),x)],y.p)
return D.K(w,C.j,x,C.d,C.e,0,x,x)},
bgW(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null
if(C.b.u(a2.w).length!==0){x=D.a([],y.J)
for(w=0;w<10;++w){v=B.a1X(A.EO[w].a)
C.c.v(x,new D.Y(v,new B.d3N(a2),D.a0(v).i("Y<1>")))}v=D.a([],y.o)
for(w=0;w<13;++w){u=A.a5j[w]
for(t=B.dGQ(u.a),s=t.length,r=u.c,q=u.b,p=0;p<t.length;t.length===s||(0,D.J)(t),++p){o=t[p]
n=o.b
m=""+n
l="Art. "+m
m=B.aoJ((n<=9?l+"\xba":l)+" "+m+" "+o.c+" "+r+" "+q)
l=B.aoJ(a2.w)
if(D.fu(m,l,0)){n=A.yU.gbP(A.yU)
if(a2.BG(n.h1(n,new B.d3O(u)).a)!=null){n=A.yU.gbP(A.yU)
n=a2.BG(n.h1(n,new B.d3P(u)).a)
n.toString
v.push(new D.aH(n,u,o))}}}}if(x.length===0&&v.length===0){x=C.f.j(0.035)
v=D.p(24)
t=D.ab(C.f.j(0.1),1)
s=D.al(C.dl,C.f.j(0.4),a3,a3,a3,36)
r=D.d("Tente a sigla, o n\xfamero da lei ou outro tema.",a3,a3,a3,a3,a3,D.ad(a3,a3,C.f.j(0.55),a3,a3,a3,a3,a3,a3,a3,a3,14,a3,a3,a3,a3,a3,!0,a3,a3,a3,a3,a3,a3,a3,a3),a3,a3,a3)
q=C.f.j(0.2)
return D.q(a3,D.w(D.a([s,C.y,A.ef2,C.af,r,C.L,D.hz(A.ebt,a3,new B.d3Q(a2),D.hJ(a3,a3,a3,a3,a3,a3,a3,a3,a3,C.f,a3,Af.pm,a3,a3,new D.bh(D.p(999),C.z),new D.ar(q,1,C.A,-1),a3,a3,a3,a3))],y.p),C.j,a3,C.d,C.e,0,C.i),C.h,a3,a3,new D.u(x,a3,t,v,a3,a3,C.k),a3,a3,a3,a3,A8.hG,a3,a3,a3)}t=y.p
s=D.a([],t)
if(v.length!==0){r=D.a([a2.agr("P\xedlulas prontas, toque para ouvir"),C.y],t)
for(q=v.length,n=y.O,w=0;w<v.length;v.length===q||(0,D.J)(v),++w){m={}
l=v[w]
m.a=m.b=m.c=null
k=m.c=l.a
u=l.b
m.b=u
o=m.a=l.c
l=C.f.j(0.05)
j=new D.ao(16,16)
i=o.b
h=""+i
g=new D.ao(16,16)
f=D.al(C.kW,u.d,a3,a3,a3,34)
e="Art. "+h
e=D.d((i<=9?e+"\xba":e)+" \xb7 "+o.c,a3,a3,a3,a3,a3,Am.rP,a3,a3,a3)
d=C.f.j(0.55)
C.c.v(r,D.a([new D.fn(D.au(!1,new D.az(g,g,g,g),!0,new D.B(C.bc,new D.aV(C.G,C.d,C.e,C.j,a3,C.i,a3,0,D.a([f,C.S,new D.aN(1,C.P,D.w(D.a([e,D.d(k.b+" \xb7 "+o.d,a3,a3,a3,a3,a3,new D.o(!0,d,a3,a3,a3,a3,12,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,a3,a3)],t),C.n,a3,C.d,C.e,0,C.i),a3)],t),a3),a3),a3,!0,a3,a3,a3,a3,new D.F("pilulas-busca-"+k.a+"-"+h,n),a3,a3,a3,a3,a3,a3,new B.d3R(m,a2),a3,a3,a3,a3,a3,a3,a3),C.O,!1,0,l,a3,a3,a3,a3,!0,C.h,C.D,new D.az(j,j,j,j),a3),C.Y],t))}r.push(C.ag)
C.c.v(s,r)}if(x.length!==0)C.c.v(s,D.a([a2.agr("Leis"),C.y,a2.bo5(a4,x)],t))
return D.w(s,C.aC,a3,C.d,C.e,0,C.i)}x=D.a([],y.J)
for(w=0;w<9;++w){a0=A.cdL[w]
v=B.a1X("codigos")
C.c.v(x,new D.Y(v,new B.d3S(a0),D.a0(v).i("Y<1>")))}v=a2.agr("C\xf3digos principais")
x=a2.bo8(a4,x)
t=D.a([],y.U)
for(w=0;w<10;++w){a1=A.a8P[w]
s=A.Pi.h(0,a1.a)
s.toString
if(B.a1X(s).length!==0)t.push(a1)}s=D.I(y.N,y.S)
for(w=0;w<10;++w){r=A.a8P[w].a
q=A.Pi.h(0,r)
q.toString
s.m(0,r,B.a1X(q).length)}return D.w(D.a([v,C.L,x,C.j9,new D.Gx(new B.d3T(a2),new B.d3U(a2),C.qd,s,t,a3)],y.p),C.aC,a3,C.d,C.e,0,C.i)},
awN(d,e,f,g){var x=D.af(d,C.Z,y.l).w.a.a
if(x>=1280)return g
if(x>=768)return f
return e},
bo8(d,e){return D.dO(new B.d48(this,this.awN(d,4,8,8),e))},
bbc(d,e){var x=null,w=D.p(16),v=D.dGl(d.f),u=D.p(16),t=D.ab(C.f.j(0.2),1),s=y.p,r=D.a([D.bj(x,D.q(x,x,C.h,x,x,new D.u(x,x,x,U.IG,x,new D.b1(C.aW,C.b8,C.T,D.a([C.f.j(0.2),C.H],y.Z),x,x),C.k),x,x,x,x,x,x,x,x),e*0.52,x,0,0,0,x),D.aZ(D.d(d.c,x,x,x,x,x,A.dS0,x,x,x),x,x,x)],s),q=d.a
if(q==="cp")r.push(D.bj(6,D.q(x,A.boG,C.h,x,x,Ab.wJ,x,20,x,x,x,x,x,20),x,x,x,6,x,x))
v=D.q(x,new D.aO(C.U,x,C.a1,C.r,r,x),C.h,x,x,new D.u(x,x,t,u,A.c4E,v,C.k),x,e*1.04,x,x,x,x,x,e)
q=A.cVK.h(0,q)
u=q==null?d.b:q
return D.au(!1,w,!0,D.w(D.a([v,C.al,new D.ac(x,30,D.d(u,x,2,C.v,x,x,D.ad(x,x,C.f.j(0.8),x,x,x,x,x,x,x,x,11.5,x,x,C.aI,x,1.2,!0,x,x,x,x,x,x,x,x),C.K,x,x),x)],s),C.j,x,C.d,C.e,0,C.i),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.d3z(this,d),x,x,x,x,x,x,x)},
aAs(d,e,f){var x=e.length
return D.oW(null,C.E,new D.kW(this.awN(d,1,2,2),10,10,1,78),new B.d46(this,e,f),x,null,null,C.cX,!0)},
bo5(d,e){return this.aAs(d,e,null)},
bgV(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.x,f=g.a,e=B.Bp(f),d=i.gaJ3()
if(e==null||d==null){f=D.p(28)
x=D.ab(C.f.j(0.1),1)
w=D.d("As p\xedlulas de "+g.b+" ("+g.d+") est\xe3o em produ\xe7\xe3o, um artigo por vez. Enquanto isso, ou\xe7a o artigo 5\xba do C\xf3digo Penal.",h,h,h,h,h,D.ad(h,h,C.f.j(0.6),h,h,h,h,h,h,h,h,14,h,h,h,h,1.55,!0,h,h,h,h,h,h,h,h),C.K,h,h)
v=A6.d3(A.bu4,h,A.e6h,i.gbB3(),D.bW(C.kE,h,h,h,h,C.f,h,C.lk,h,h,new D.bh(D.p(999),C.z),h,h,M.Hn))
u=C.f.j(0.2)
t=y.p
return D.q(h,D.w(D.a([A.bst,C.L,A.ebU,C.N,new D.bd(C.o3,w,h),C.bm,D.cs(C.pB,D.a([v,D.hz(A.egU,h,i.gags(),D.hJ(h,h,h,h,h,h,h,h,h,C.f,h,C.lk,h,h,new D.bh(D.p(999),C.z),new D.ar(u,1,C.A,-1),h,h,M.Hn,h))],t),C.aM,h,12,12)],t),C.j,h,C.d,C.e,0,C.i),C.h,h,h,new D.u(C.tV,h,x,f,h,h,C.k),h,h,h,h,Ah.ug,h,h,h)}s=i.gba7()
r=D.ce(s,0,D.cS(i.z,"count",y.S),D.a0(s).c).bu(0)
q=C.b.u(i.w).length!==0
p=B.dGQ(e.a)
o=new D.Y(p,new B.d3G(i,g),D.a0(p).i("Y<1>")).gD(0)
x=y.O
w=C.f.j(0.05)
v=D.p(16)
u=D.ab(C.f.j(0.1),1)
t=D.Z(D.d(""+o+" de "+p.length+" p\xedlulas conclu\xeddas nesta lei",h,h,h,h,h,A.e2w,h,h,h),1)
n=e.d
m=y.p
t=D.K(D.a([t,D.or(A.bnl,new D.F("pilulas-folha-lei-"+f,x),A.efs,new B.d3H(i,g,e),D.iB(h,h,h,h,h,h,h,h,h,h,h,n,h,h,h,h,h,h,h,h,h,h,h,h,h,h))],m),C.j,h,C.d,C.e,0,h,h)
l=D.p(999)
k=p.length
k=k===0?0:o/k
x=D.q(h,D.w(D.a([t,C.N,D.cF(l,D.eI(C.f.j(0.12),h,h,h,7,h,h,k,new D.fx(n,y.c)),C.V,h)],m),C.n,h,C.d,C.e,0,C.i),C.h,h,h,new D.u(w,h,u,v,h,h,C.k),h,h,new D.F("pilulas-progresso-lei-"+f,x),h,C.bc,h,h,h)
n=D.K(D.a([D.al(C.kV,n,h,h,h,20),C.Q,A.ei7],m),C.j,h,C.d,C.e,0,h,h)
f=Ag.hh(!0,180,h,new B.d3I(i,e,d,q),e.e.length,h,new D.O(0,0,a1,0),h,h,C.G,new B.d3J(),!1)
f=D.a([x,C.aG,n,C.y,new D.ac(h,84,f,h),C.aG,D.d(q?"Artigos encontrados":d.b+" \xb7 "+d.c,h,h,h,h,h,A_.jJ,h,h,h),C.y],m)
if(i.as)f.push(A.dbJ)
else if(r.length===0){x=C.f.j(0.035)
w=D.p(16)
v=D.ab(C.f.j(0.1),1)
f.push(D.q(h,D.d("Nenhum artigo com esse n\xfamero em "+g.b+". Confira o n\xfamero e tente de novo.",h,h,h,h,h,D.ad(h,h,C.f.j(0.6),h,h,h,h,h,h,h,h,14,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h,h),C.h,h,h,new D.u(x,h,v,w,h,h,C.k),h,h,h,h,C.aq,h,h,h))}else for(j=0;j<r.length;++j)C.c.v(f,D.a([i.bwd(g,e,r[j],j),C.N],m))
if(i.z<s.length){x=C.f.j(0.05)
w=C.f.j(0.15)
f.push(D.hz(A.e8j,h,new B.d3K(i),D.hJ(h,h,x,h,h,h,h,h,h,C.f,h,Ad.iu,h,h,new D.bh(D.p(16),C.z),new D.ar(w,1,C.A,-1),h,h,M.Hn,h)))}return D.w(f,C.aC,h,C.d,C.e,0,C.i)},
bwd(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=f.c.length===0?B.L6(e.a,f.b):l,j=k!=null,i=j?m.ahT(d,k,e.d):l
if(j)x=C.f.j(0.07)
else x=C.f.j((g&1)===0?0.04:0.015)
w=D.p(12)
if(j)v=0.25
else v=(g&1)===0?0.07:0.05
v=D.ab(C.f.j(v),1)
u=D.p(12)
t=j?new B.d49(m,d,e,k):l
s=j?e.d:A.aTr
r=j?C.dT:C.ii
s=D.q(l,D.al(r,j?C.f:C.f.j(0.55),l,l,l,18),C.h,l,l,new D.u(s,l,l,l,l,l,C.ad),l,36,l,l,l,l,l,36)
r=y.p
q=D.a([D.d(j?f.gnC()+" \xb7 "+k.c:f.gnC(),l,1,C.v,l,l,X.av7,l,l,l)],r)
if(j){p=k.d
o=m.gn8()
n=i.a
o=J.x(o,n)
if((o==null?l:o.b)===!0)o=" \xb7 Conclu\xedda"
else{o=J.x(m.gn8(),n)
o=o==null?l:o.a
o=(o==null?0:o)>0?" \xb7 "+J.x(m.gn8(),n).a+"% ouvido":""}q.push(D.d(p+" \xb7 S\xf3 escutar"+o,l,l,l,l,l,D.ad(l,l,C.f.j(0.55),l,l,l,l,l,l,l,l,12,l,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l))}if(j){p=J.x(m.gn8(),i.a)
p=p==null?l:p.a
p=(p==null?0:p)>0}else p=!1
if(p){p=D.p(999)
o=J.x(m.gn8(),i.a).a
C.c.v(q,D.a([C.al,D.cF(p,D.eI(C.f.j(0.12),l,l,l,4,l,l,o/100,new D.fx(e.d,y.c)),C.V,l)],r))}s=D.a([s,C.S,D.Z(D.w(q,C.n,l,C.d,C.e,0,C.i),1)],r)
if(j)s.push(A.dDc)
else s.push(D.d("EM BREVE",l,l,l,l,l,D.ad(l,l,C.f.j(0.45),l,l,l,l,l,l,l,l,11,l,l,C.I,l,l,!0,l,0.6,l,l,l,l,l,l),l,l,l))
u=D.a([D.Z(D.au(!1,u,!0,new D.B(O.oB,D.K(s,C.j,l,C.d,C.e,0,l,l),l),l,!0,l,l,l,l,l,l,l,l,l,l,l,t,l,l,l,l,l,l,l),1)],r)
if(i!=null){t=i.a
s=m.Ok(t)?"Remover dos favoritos":"Adicionar aos favoritos"
r=m.Ok(t)?C.cW:C.ca
u.push(D.aW(l,l,l,l,D.al(r,m.Ok(t)?C.d7:C.f.j(0.8),l,l,l,20),l,l,new B.d4a(m,i),l,l,l,s,l))}return D.q(l,D.K(u,C.j,l,C.d,C.e,0,l,l),C.h,l,A.aFT,new D.u(x,l,v,w,l,l,C.k),l,l,l,l,l,l,l,l)}}
var z=a.updateTypes(["A(mg)","A(cu)","A(bG)","~()","A(uN)","A(fi)","t(cu,cu)","t(mg,mg)","A(iM)","a9<~>(iM)","a9<~>()","a9<~>(bG)","~(c)","t(uN,uN)","kv()","v4(E)","~(kv)","t(t,nT)","t(t,fi)","~(bG)","t(bG,bG)","A(nT)","mg?(P?)"])
B.dwC.prototype={
$1(d){return d.a===this.a},
$S:z+1}
B.dwD.prototype={
$2(d,e){return C.m.ag(d.b,e.b)},
$S:z+6}
B.dvX.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=D.aa(w,d,e)},
$S:36}
B.dud.prototype={
$1(d){return d.length!==0},
$S:1}
B.due.prototype={
$1(d){return C.b.k(this.a,d)||C.b.k(this.b,d)},
$S:1}
B.duh.prototype={
$1(d){return!N.dsv(d.a,d.c,"")&&B.etN(d)===this.a},
$S:z+2}
B.bqi.prototype={
$1(d){var x=J.x(this.a,d)
x=x==null?null:J.a7(x)
return x==null?"":x},
$S:7}
B.bqn.prototype={
$1(d){return!this.a.k(0,d.a)},
$S:z+0}
B.bqk.prototype={
$2(d,e){var x,w=e.y
if(w==null)w=D.e3(0,1,1,0,0,0)
x=d.y
return w.ag(0,x==null?D.e3(0,1,1,0,0,0):x)},
$S:z+7}
B.bql.prototype={
$1(d){return d.a===this.a.a},
$S:z+0}
B.bqm.prototype={
$1(d){return d.a!==this.a.a},
$S:z+0}
B.bqo.prototype={
$1(d){return d.a!==this.a.a},
$S:z+0}
B.d3B.prototype={
$0(){var x=this.a,w=this.b
x.at=w.a
x.ax=w.b},
$S:0}
B.d3C.prototype={
$0(){return this.a.ay=this.b},
$S:0}
B.d3w.prototype={
$0(){var x=this,w=x.a,v=D.ca(w.gn8(),y.N,y.T),u=x.b.a,t=x.e,s=t==null,r=s?null:t.c
if(r==null)r=w.Ok(u)
t=s?null:t.d
if(t==null)t=0
v.m(0,u,new G.fi(x.c,x.d,r,t))
return w.ay=v},
$S:0}
B.d3V.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.d3t.prototype={
$1(d){return d.a===this.a.a},
$S:z+0}
B.d3u.prototype={
$0(){var x,w,v,u,t,s=this,r=s.a
r.at=s.b
x=D.ca(r.gn8(),y.N,y.T)
w=s.d
v=w==null
u=v?null:w.a
if(u==null)u=0
t=v?null:w.b
w=v?null:w.d
if(w==null)w=0
x.m(0,s.c.a,new G.fi(u,t===!0,s.e,w))
r.ay=x},
$S:0}
B.d4f.prototype={
$1(d){return d.b===this.a.b},
$S:z+1}
B.d4g.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.d3s.prototype={
$0(){return this.a.ax=this.b},
$S:0}
B.d3n.prototype={
$0(){var x,w,v=this.a
v.x=this.b
x=this.c
w=x==null
if(w)x=null
else{x=D.h7(x.e)
x=x==null?null:x.a}v.y=x==null?"":x
v.z=60
v.w=""
v.e.cA(0,C.ch)
v.Q=A.Ep
v.as=!w},
$S:0}
B.d3o.prototype={
$0(){var x=this.a
x.Q=this.b
x.as=!1},
$S:0}
B.d3A.prototype={
$2(d,e){var x=C.m.ag(d.b,e.b)
return!J.z(x,0)?x:C.b.ag(d.c,e.c)},
$S:z+13}
B.d4h.prototype={
$0(){var x=this.a
x.x=null
x.w=""
x.e.cA(0,C.ch)},
$S:0}
B.d3v.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v
w.z=60
x=w.x
if(x!=null)v=B.Bp(x.a)==null&&C.b.u(v).length!==0
else v=!1
if(v)w.x=null},
$S:0}
B.d3x.prototype={
$1(d){var x=d.c.length===0?B.L6(this.a.a,d.b):null,w=d.gnC(),v=x==null?null:x.c
if(v==null)v=""
return C.b.k(B.aoJ(w+" "+v),this.b)},
$S:z+4}
B.d3y.prototype={
$1(d){var x=d.b,w=this.a
return x>=w.e&&x<=w.f},
$S:z+4}
B.d4i.prototype={
$0(){var x=this.a
return A1.yH(x.d,x.f)},
$S:0}
B.d4b.prototype={
$0(){return this.a.n2("alta")},
$S:0}
B.d4c.prototype={
$0(){return this.a.n2("favoritos")},
$S:0}
B.d4d.prototype={
$0(){return this.a.n2("recentes")},
$S:0}
B.d4e.prototype={
$0(){return this.a.n2("desempenho")},
$S:0}
B.d3l.prototype={
$0(){var x=this.a,w=x.c.length===0?B.L6(this.b.a,x.b):null,v=this.c,u=w==null,t=u?x.gnC():x.gnC()+" \xb7 "+w.c,s=v.b
s=u?s+" \xb7 p\xedlula em produ\xe7\xe3o":s+" \xb7 "+w.d
return new L.kv(v.a+":"+x.b,t,s,!u)},
$S:z+14}
B.d3m.prototype={
$1(d){var x=this,w=x.b
return new L.v4(w.b+" \xb7 P\xedlulas","pilulas",x.c,new B.d3k(x.a,d,x.d,w),null)},
$S:z+15}
B.d3k.prototype={
$1(d){var x,w,v=this
D.ai(v.b,!1).c5()
x=D.bg(C.c.gal(d.b.split(":")),null)
w=x==null?null:B.L6(v.c.a,x)
if(w!=null)v.a.Cq(v.d,v.c,w,!1)},
$S:z+16}
B.d3W.prototype={
$0(){var x=this.a.a
return this.b.Rd(x.a,x.b,x.c)},
$S:0}
B.d3X.prototype={
$0(){return this.a.rs(this.b)},
$S:0}
B.d3Y.prototype={
$0(){return this.a.rs(this.b)},
$S:0}
B.d3Z.prototype={
$2(d,e){return d+B.a1X(e.a).length},
$S:z+17}
B.d4_.prototype={
$1(d){return d.b},
$S:z+5}
B.d40.prototype={
$1(d){return!d.b&&d.a>0},
$S:z+5}
B.d41.prototype={
$2(d,e){return d+e.d},
$S:z+18}
B.d42.prototype={
$0(){return this.a.n2("recentes")},
$S:0}
B.d43.prototype={
$0(){return this.a.n2("favoritos")},
$S:0}
B.d44.prototype={
$0(){return this.a.n2("recentes")},
$S:0}
B.d3r.prototype={
$1(d){var x=null,w=D.af(d,C.bz,y.l).w,v=D.aW(x,C.hx,x,x,Al.im,x,x,new B.d3p(d),x,x,x,"Voltar",x),u=D.Z(D.d(this.b,x,1,C.v,x,x,C.w2,x,x,x),1),t=this.c,s=t.length,r=s===1?"lei":"leis",q=y.p
q=D.a([D.K(D.a([v,u,D.d(""+s+" "+r,x,x,x,x,x,D.ad(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,12.5,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],q),C.j,x,C.d,C.e,0,x,x),C.y],q)
if(t.length===0)q.push(new D.B(Y.k5,D.d("Nenhuma lei nesta categoria no cat\xe1logo.",x,x,x,x,x,D.ad(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,x,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),C.K,x,x),x))
else{v=this.a
q.push(v.aAs(d,t,new B.d3q(v,d)))}return D.bP(x,C.R,D.bv(!0,x,q,x,x,new D.O(16,w.r.b+8,16,28),x,x,C.C,!1),x,x,x)},
$S:182}
B.d3p.prototype={
$0(){return D.ai(this.a,!1).e1()},
$S:0}
B.d3q.prototype={
$1(d){D.ai(this.b,!1).c5()
this.a.yc(d)},
$S:z+19}
B.d3N.prototype={
$1(d){return B.exd(d,this.a.w)},
$S:z+2}
B.d3O.prototype={
$1(d){return d.b===this.a.a},
$S:294}
B.d3P.prototype={
$1(d){return d.b===this.a.a},
$S:294}
B.d3Q.prototype={
$0(){var x=this.a
x.e.cA(0,C.ch)
x.atG("")},
$S:0}
B.d3R.prototype={
$0(){var x=this.a
return this.b.Rd(x.c,x.b,x.a)},
$S:0}
B.d3S.prototype={
$1(d){return d.a===this.a},
$S:z+2}
B.d3U.prototype={
$0(){var x,w=D.a([],y.J)
for(x=0;x<10;++x)C.c.v(w,B.a1X(A.EO[x].a))
C.c.by(w,new B.d3L())
this.a.asH("Todas as leis",w)},
$S:0}
B.d3L.prototype={
$2(d,e){return C.b.ag(d.b,e.b)},
$S:z+20}
B.d3T.prototype={
$1(d){var x=C.c.h1(A.EO,new B.d3M(d))
this.a.asH(x.b,B.a1X(x.a))},
$S:204}
B.d3M.prototype={
$1(d){return d.a===A.Pi.h(0,this.a.a)},
$S:z+21}
B.d48.prototype={
$2(d,e){var x=this.b,w=Math.min((e.b-12*(x-1))/x,74),v=this.c
return D.oW(null,C.E,new D.kW(x,12,12,1,w*1.04+36),new B.d47(this.a,v,w),v.length,null,null,C.cX,!0)},
$S:125}
B.d47.prototype={
$2(d,e){return this.a.bbc(this.b[e],this.c)},
$S:24}
B.d3z.prototype={
$0(){return this.a.yc(this.b)},
$S:0}
B.d46.prototype={
$2(d,e){var x=null,w=this.b[e],v=D.p(16),u=D.p(16),t=D.ab(C.f.j(0.1),1),s=C.Fj.h(0,w.a),r=y.p
return D.aR(!1,C.D,!0,x,D.au(!1,v,!0,D.q(x,D.K(D.a([D.al(s==null?C.kV:s,C.em,x,x,x,24),C.S,D.Z(D.w(D.a([D.d(w.b,x,2,C.v,x,x,A9.auc,x,x,x),D.d(w.d,x,1,C.v,x,x,D.ad(x,x,C.f.j(0.55),x,x,x,x,x,x,x,x,12,x,x,C.aI,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],r),C.n,x,C.ak,C.e,0,C.i),1),D.al(C.c0,C.f.j(0.35),x,x,x,18)],r),C.j,x,C.d,C.e,0,x,x),C.h,x,x,new D.u(A.aPY,x,t,u,x,x,C.k),x,x,x,x,O.oB,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.d45(this.a,this.c,w),x,x,x,x,x,x,x),C.h,C.H,0,x,x,x,x,x,C.O)},
$S:63}
B.d45.prototype={
$0(){var x=this.b
if(x==null)x=this.a.gbCN()
return x.$1(this.c)},
$S:0}
B.d3G.prototype={
$1(d){var x=J.x(this.a.gn8(),this.b.a+":"+d.b)
x=x==null?null:x.b
return x===!0},
$S:z+1}
B.d3H.prototype={
$0(){return this.a.Mh(this.b,this.c)},
$S:0}
B.d3J.prototype={
$2(d,e){return C.ai},
$S:12}
B.d3I.prototype={
$2(d,e){var x,w,v,u=this,t=null,s=u.b,r=s.e[e],q=r.a===u.c.a&&!u.d,p=D.p(16)
s=q?D.dGl(s.d):t
if(q)x=t
else x=C.f.j((e&1)===0?0.055:0.02)
w=D.p(16)
v=D.ab(q?C.f.j(0.7):C.f.j(0.1),1)
return new D.ac(168,t,D.aR(!1,C.D,!0,t,D.au(!1,p,!0,D.q(t,D.w(D.a([D.d(r.b.toUpperCase(),t,1,C.v,t,t,D.ad(t,t,C.f.j(0.75),t,t,t,t,t,t,t,t,10.5,t,t,C.I,t,t,!0,t,1.2,t,t,t,t,t,t),t,t,t),C.aK,D.Z(D.d(r.c,t,2,C.v,t,t,A.dS9,t,t,t),1),D.d(r.d,t,t,t,t,t,D.ad(t,t,C.f.j(0.7),t,t,t,t,t,t,t,t,11,t,t,C.I,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],y.p),C.n,t,C.d,C.e,0,C.i),C.h,t,t,new D.u(x,t,v,w,t,s,C.k),t,t,t,t,C.b5,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new B.d3F(u.a,r),t,t,t,t,t,t,t),C.h,C.H,0,t,t,t,t,t,C.O),t)},
$S:12}
B.d3F.prototype={
$0(){var x=this.a
return x.l(new B.d3D(x,this.b))},
$S:0}
B.d3D.prototype={
$0(){var x=this.a
x.y=this.b.a
x.w=""
x.e.cA(0,C.ch)
x.z=60},
$S:0}
B.d3K.prototype={
$0(){var x=this.a
return x.l(new B.d3E(x))},
$S:0}
B.d3E.prototype={
$0(){return this.a.z+=60},
$S:0}
B.d49.prototype={
$0(){var x=this
return x.a.Rd(x.b,x.c,x.d)},
$S:0}
B.d4a.prototype={
$0(){return this.a.Hz(this.b)},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(B,"eyz","dCd",22)
var u
w(u=B.akN.prototype,"gatS","b9g",3)
v(u,"gadi","bk_",8)
v(u,"gabe","Xx",9)
w(u,"gbB3","a0B",10)
v(u,"gbCN","yc",11)
w(u,"gags","bCO",3)
v(u,"gb97","atG",12)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(D.P,[B.bG,B.cn,B.nO,B.cu,B.nT,B.mg,B.bqj,B.uN])
x(D.bV,[B.dwC,B.dud,B.due,B.duh,B.bqi,B.bqn,B.bql,B.bqm,B.bqo,B.d3V,B.d3t,B.d4f,B.d3x,B.d3y,B.d3m,B.d3k,B.d4_,B.d40,B.d3r,B.d3q,B.d3N,B.d3O,B.d3P,B.d3S,B.d3T,B.d3M,B.d3G])
x(D.cG,[B.dwD,B.dvX,B.bqk,B.d3A,B.d3Z,B.d41,B.d3L,B.d48,B.d47,B.d46,B.d3J,B.d3I])
w(B.Jn,D.X)
w(B.akN,D.a6)
x(D.cg,[B.d3B,B.d3C,B.d3w,B.d3u,B.d4g,B.d3s,B.d3n,B.d3o,B.d4h,B.d3v,B.d4i,B.d4b,B.d4c,B.d4d,B.d4e,B.d3l,B.d3W,B.d3X,B.d3Y,B.d42,B.d43,B.d44,B.d3p,B.d3Q,B.d3R,B.d3U,B.d3z,B.d45,B.d3H,B.d3F,B.d3D,B.d3K,B.d3E,B.d49,B.d4a])})()
D.bH(b.typeUniverse,JSON.parse('{"Jn":{"X":[],"m":[]},"akN":{"a6":["Jn"]}}'))
var y=(function rtii(){var x=D.H
return{c:x("fx<C?>"),D:x("uN"),w:x("a_<c,c>"),Z:x("r<C>"),I:x("r<iM>"),U:x("r<ji>"),n:x("r<kv>"),Y:x("r<eD>"),J:x("r<bG>"),t:x("r<U<c,@>>"),j:x("r<aq>"),s:x("r<mg>"),o:x("r<+(bG,nO,cu)>"),R:x("r<+(ag,c,~()?,A)>"),F:x("r<fY>"),V:x("r<c>"),E:x("r<cn>"),p:x("r<m>"),G:x("L<uN>"),d:x("L<mg>"),_:x("L<@>"),f:x("U<@,@>"),l:x("d7"),A:x("mg"),T:x("fi"),K:x("+favoritos,recentes(L<mg>,L<mg>)"),N:x("c"),O:x("F<c>"),r:x("Y<bG>"),k:x("Y<cu>"),B:x("Y<c>"),W:x("e_<mg>"),y:x("A"),z:x("@"),S:x("t"),X:x("mg?"),H:x("~")}})();(function constants(){var x=a.makeConstList
A.aFT=new D.aB(0,1/0,56,1/0)
A.aPY=new D.C(0.8,0.09411764705882353,0.09411764705882353,0.10588235294117647,C.p)
A.aTr=new D.C(1,0.14901960784313725,0.14901960784313725,0.16862745098039217,C.p)
A.bnl=new D.a3(V.MX,18,null,null,null,null)
A.boG=new D.a3(C.dT,13,C.xo,null,null,null)
A.bst=new D.a3(H.eZ,44,C.bo,null,null,null)
A.bu4=new D.a3(C.dT,18,null,null,null,null)
A.em6=new B.cn("pg-i","T\xedtulo I","Da aplica\xe7\xe3o da lei penal","Arts. 1\xba a 12",1,12)
A.elR=new B.cn("pg-ii","T\xedtulo II","Do crime","Arts. 13 a 25",13,25)
A.ekI=new B.cn("pg-iii","T\xedtulo III","Da imputabilidade penal","Arts. 26 a 28",26,28)
A.emq=new B.cn("pg-iv","T\xedtulo IV","Do concurso de pessoas","Arts. 29 a 31",29,31)
A.ekF=new B.cn("pg-v","T\xedtulo V","Das penas","Arts. 32 a 95",32,95)
A.elx=new B.cn("pg-vi","T\xedtulo VI","Das medidas de seguran\xe7a","Arts. 96 a 99",96,99)
A.elk=new B.cn("pg-vii","T\xedtulo VII","Da a\xe7\xe3o penal","Arts. 100 a 106",100,106)
A.ema=new B.cn("pg-viii","T\xedtulo VIII","Da extin\xe7\xe3o da punibilidade","Arts. 107 a 120",107,120)
A.ekL=new B.cn("pe-i","T\xedtulo I","Dos crimes contra a pessoa","Arts. 121 a 154-B",121,154)
A.ekT=new B.cn("pe-ii","T\xedtulo II","Dos crimes contra o patrim\xf4nio","Arts. 155 a 183-A",155,183)
A.elr=new B.cn("pe-iii","T\xedtulo III","Dos crimes contra a propriedade imaterial","Arts. 184 a 196",184,196)
A.eme=new B.cn("pe-iv","T\xedtulo IV","Dos crimes contra a organiza\xe7\xe3o do trabalho","Arts. 197 a 207",197,207)
A.ekU=new B.cn("pe-v","T\xedtulo V","Dos crimes contra o sentimento religioso e contra o respeito aos mortos","Arts. 208 a 212",208,212)
A.ekS=new B.cn("pe-vi","T\xedtulo VI","Dos crimes contra a dignidade sexual","Arts. 213 a 234-C",213,234)
A.ekV=new B.cn("pe-vii","T\xedtulo VII","Dos crimes contra a fam\xedlia","Arts. 235 a 249",235,249)
A.emh=new B.cn("pe-viii","T\xedtulo VIII","Dos crimes contra a incolumidade p\xfablica","Arts. 250 a 285",250,285)
A.els=new B.cn("pe-ix","T\xedtulo IX","Dos crimes contra a paz p\xfablica","Arts. 286 a 288-A",286,288)
A.el6=new B.cn("pe-x","T\xedtulo X","Dos crimes contra a f\xe9 p\xfablica","Arts. 289 a 311-A",289,311)
A.em9=new B.cn("pe-xi","T\xedtulo XI","Dos crimes contra a administra\xe7\xe3o p\xfablica","Arts. 312 a 359-H",312,359)
A.emj=new B.cn("pe-xii","T\xedtulo XII","Dos crimes contra o Estado Democr\xe1tico de Direito","Arts. 359-I a 359-U",359,359)
A.c_C=x([A.em6,A.elR,A.ekI,A.emq,A.ekF,A.elx,A.elk,A.ema,A.ekL,A.ekT,A.elr,A.eme,A.ekU,A.ekS,A.ekV,A.emh,A.els,A.el6,A.em9,A.emj],y.E)
A.aAR=new B.nO("penal","Direito Penal","C\xf3digo Penal",C.kE,A.c_C)
A.em_=new B.cn("cc-i","T\xedtulo I","Das pessoas naturais","Arts. 1\xba a 39",1,39)
A.emk=new B.cn("cc-ii","T\xedtulo II","Das pessoas jur\xeddicas","Arts. 40\xba a 69",40,69)
A.el5=new B.cn("cc-iii","T\xedtulo III","Do domic\xedlio","Arts. 70\xba a 78",70,78)
A.elw=new B.cn("cc-bens","T\xedtulo \xfanico","Das diferentes classes de bens","Arts. 79\xba a 103",79,103)
A.ell=new B.cn("cc-negocio","T\xedtulo I","Do neg\xf3cio jur\xeddico","Arts. 104\xba a 184",104,184)
A.ekJ=new B.cn("cc-licitos","T\xedtulo II","Dos atos jur\xeddicos l\xedcitos","Art. 185\xba",185,185)
A.elt=new B.cn("cc-ilicitos","T\xedtulo III","Dos atos il\xedcitos","Arts. 186\xba a 188",186,188)
A.el7=new B.cn("cc-prescricao","T\xedtulo IV","Da prescri\xe7\xe3o e da decad\xeancia","Arts. 189\xba a 211",189,211)
A.elI=new B.cn("cc-prova","T\xedtulo V","Da prova","Arts. 212\xba a 232",212,232)
A.elc=new B.cn("cc-obrigacoes","T\xedtulo I","Das modalidades das obriga\xe7\xf5es","Arts. 233\xba a 285",233,285)
A.ekN=new B.cn("cc-transmissao","T\xedtulo II","Da transmiss\xe3o das obriga\xe7\xf5es","Arts. 286\xba a 303",286,303)
A.eml=new B.cn("cc-adimplemento","T\xedtulo III","Do adimplemento e extin\xe7\xe3o das obriga\xe7\xf5es","Arts. 304\xba a 388",304,388)
A.elP=new B.cn("cc-inadimplemento","T\xedtulo IV","Do inadimplemento das obriga\xe7\xf5es","Arts. 389\xba a 420",389,420)
A.el1=new B.cn("cc-contratos-geral","T\xedtulo V","Dos contratos em geral","Arts. 421\xba a 480",421,480)
A.elS=new B.cn("cc-contratos","T\xedtulo VI","Das v\xe1rias esp\xe9cies de contratos","Arts. 481\xba a 853",481,853)
A.emc=new B.cn("cc-unilaterais","T\xedtulo VII","Dos atos unilaterais","Arts. 854\xba a 886",854,886)
A.el8=new B.cn("cc-credito","T\xedtulo VIII","Dos t\xedtulos de cr\xe9dito","Arts. 887\xba a 926",887,926)
A.ekG=new B.cn("cc-responsabilidade","T\xedtulo IX","Da responsabilidade civil","Arts. 927\xba a 954",927,954)
A.eld=new B.cn("cc-privilegios","T\xedtulo X","Das prefer\xeancias e privil\xe9gios credit\xf3rios","Arts. 955\xba a 965",955,965)
A.el9=new B.cn("cc-empresario","T\xedtulo I","Do empres\xe1rio","Arts. 966\xba a 980",966,980)
A.emf=new B.cn("cc-sociedade","T\xedtulo II","Da sociedade","Arts. 981\xba a 1141",981,1141)
A.elE=new B.cn("cc-estabelecimento","T\xedtulo III","Do estabelecimento","Arts. 1142\xba a 1149",1142,1149)
A.elj=new B.cn("cc-complementares","T\xedtulo IV","Dos institutos complementares","Arts. 1150\xba a 1195",1150,1195)
A.el2=new B.cn("cc-posse","T\xedtulo I","Da posse","Arts. 1196\xba a 1224",1196,1224)
A.elW=new B.cn("cc-direitos-reais","T\xedtulo II","Dos direitos reais","Arts. 1225\xba a 1227",1225,1227)
A.elH=new B.cn("cc-propriedade","T\xedtulo III","Da propriedade","Arts. 1228\xba a 1360",1228,1360)
A.em2=new B.cn("cc-superficie","T\xedtulo IV","Da superf\xedcie","Arts. 1361\xba a 1377",1361,1377)
A.eli=new B.cn("cc-servidoes","T\xedtulo V","Das servid\xf5es","Arts. 1378\xba a 1389",1378,1389)
A.elq=new B.cn("cc-usufruto","T\xedtulo VI","Do usufruto","Arts. 1390\xba a 1411",1390,1411)
A.elA=new B.cn("cc-uso","T\xedtulo VII","Do uso","Arts. 1412\xba a 1416",1412,1416)
A.ely=new B.cn("cc-habitacao","T\xedtulo VIII","Da habita\xe7\xe3o","Arts. 1417\xba a 1418",1417,1418)
A.elu=new B.cn("cc-promitente","T\xedtulo IX","Do direito do promitente comprador","Arts. 1419\xba a 1422",1419,1422)
A.ekK=new B.cn("cc-garantias","T\xedtulo X","Do penhor, da hipoteca e da anticrese","Arts. 1423\xba a 1510",1423,1510)
A.em4=new B.cn("cc-familia-pessoal","T\xedtulo I","Do direito pessoal","Arts. 1511\xba a 1638",1511,1638)
A.ekX=new B.cn("cc-familia-patrimonial","T\xedtulo II","Do direito patrimonial","Arts. 1639\xba a 1722",1639,1722)
A.elU=new B.cn("cc-uniao","T\xedtulo III","Da uni\xe3o est\xe1vel","Arts. 1723\xba a 1727",1723,1727)
A.elm=new B.cn("cc-tutela","T\xedtulo IV","Da tutela","Arts. 1728\xba a 1763",1728,1763)
A.emg=new B.cn("cc-curatela","T\xedtulo V","Da curatela","Arts. 1764\xba a 1783",1764,1783)
A.elf=new B.cn("cc-sucessao-geral","T\xedtulo I","Da sucess\xe3o em geral","Arts. 1784\xba a 1856",1784,1856)
A.emr=new B.cn("cc-sucessao-legitima","T\xedtulo II","Da sucess\xe3o leg\xedtima","Arts. 1857\xba a 1935",1857,1935)
A.elO=new B.cn("cc-sucessao-testamentaria","T\xedtulo III","Da sucess\xe3o testament\xe1ria","Arts. 1936\xba a 2027",1936,2027)
A.ekQ=new B.cn("cc-inventario","T\xedtulo IV","Do invent\xe1rio e da partilha","Arts. 2028\xba a 2046",2028,2046)
A.cm1=x([A.em_,A.emk,A.el5,A.elw,A.ell,A.ekJ,A.elt,A.el7,A.elI,A.elc,A.ekN,A.eml,A.elP,A.el1,A.elS,A.emc,A.el8,A.ekG,A.eld,A.el9,A.emf,A.elE,A.elj,A.el2,A.elW,A.elH,A.em2,A.eli,A.elq,A.elA,A.ely,A.elu,A.ekK,A.em4,A.ekX,A.elU,A.elm,A.emg,A.elf,A.emr,A.elO,A.ekQ],y.E)
A.aAK=new B.nO("civil","Direito Civil","C\xf3digo Civil",C.dt,A.cm1)
A.ela=new B.cn("cf-i","T\xedtulo I","Dos princ\xedpios fundamentais","Arts. 1\xba a 4",1,4)
A.elh=new B.cn("cf-ii","T\xedtulo II","Dos direitos e garantias fundamentais","Arts. 5\xba a 17",5,17)
A.elz=new B.cn("cf-iii","T\xedtulo III","Da organiza\xe7\xe3o do Estado","Arts. 18\xba a 43",18,43)
A.elX=new B.cn("cf-iv","T\xedtulo IV","Da organiza\xe7\xe3o dos Poderes","Arts. 44\xba a 135",44,135)
A.emm=new B.cn("cf-v","T\xedtulo V","Da defesa do Estado e das institui\xe7\xf5es democr\xe1ticas","Arts. 136\xba a 144",136,144)
A.elL=new B.cn("cf-vi","T\xedtulo VI","Da tributa\xe7\xe3o e do or\xe7amento","Arts. 145\xba a 169",145,169)
A.elp=new B.cn("cf-vii","T\xedtulo VII","Da ordem econ\xf4mica e financeira","Arts. 170\xba a 192",170,192)
A.elM=new B.cn("cf-viii","T\xedtulo VIII","Da ordem social","Arts. 193\xba a 232",193,232)
A.el4=new B.cn("cf-ix","T\xedtulo IX","Das disposi\xe7\xf5es constitucionais gerais","Arts. 233\xba a 250",233,250)
A.c7z=x([A.ela,A.elh,A.elz,A.elX,A.emm,A.elL,A.elp,A.elM,A.el4],y.E)
A.aAJ=new B.nO("constitucional","Direito Constitucional","Constitui\xe7\xe3o Federal",C.bA,A.c7z)
A.emi=new B.cn("adm-i","T\xedtulo I","Disposi\xe7\xf5es preliminares","Arts. 1\xba a 4",1,4)
A.em1=new B.cn("adm-ii","T\xedtulo II","Do regime jur\xeddico","Arts. 5\xba a 142",5,142)
A.emo=new B.cn("adm-iii","T\xedtulo III","Do processo administrativo disciplinar","Arts. 143\xba a 182",143,182)
A.elT=new B.cn("adm-iv","T\xedtulo IV","Da seguridade social do servidor","Arts. 183\xba a 230",183,230)
A.em5=new B.cn("adm-v","T\xedtulo V","Das disposi\xe7\xf5es gerais e finais","Arts. 231\xba a 253",231,253)
A.c19=x([A.emi,A.em1,A.emo,A.elT,A.em5],y.E)
A.aAM=new B.nO("administrativo","Direito Administrativo","Lei 8.112 e licita\xe7\xf5es",C.an,A.c19)
A.elJ=new B.cn("cpc-todos","T\xedtulo \xfanico","C\xf3digo de Processo Civil","Arts. 1\xba a 1095",1,1095)
A.clM=x([A.elJ],y.E)
A.aAN=new B.nO("processo-civil","Processo Civil","C\xf3digo de Processo Civil",A5.ds,A.clM)
A.elg=new B.cn("cpp-todos","T\xedtulo \xfanico","C\xf3digo de Processo Penal","Arts. 1\xba a 811",1,811)
A.bXe=x([A.elg],y.E)
A.aAH=new B.nO("processo-penal","Processo Penal","C\xf3digo de Processo Penal",C.q3,A.bXe)
A.elF=new B.cn("clt-i","T\xedtulo I","Introdu\xe7\xe3o","Arts. 1\xba a 12",1,12)
A.ekO=new B.cn("clt-ii","T\xedtulo II","Das normas gerais de tutela do trabalho","Arts. 13\xba a 223",13,223)
A.emd=new B.cn("clt-iii","T\xedtulo III","Das normas especiais de tutela do trabalho","Arts. 224\xba a 441",224,441)
A.em7=new B.cn("clt-iv","T\xedtulo IV","Do contrato individual do trabalho","Arts. 442\xba a 510",442,510)
A.elD=new B.cn("clt-v","T\xedtulo V","Da organiza\xe7\xe3o sindical","Arts. 511\xba a 610",511,610)
A.ekP=new B.cn("clt-vi","T\xedtulo VI","Das conven\xe7\xf5es coletivas de trabalho","Arts. 611\xba a 625",611,625)
A.elb=new B.cn("clt-vii","T\xedtulo VII","Do processo de multas administrativas","Arts. 626\xba a 642",626,642)
A.ekR=new B.cn("clt-viii","T\xedtulo VIII","Da Justi\xe7a do Trabalho","Arts. 643\xba a 735",643,735)
A.el0=new B.cn("clt-ix","T\xedtulo IX","Do Minist\xe9rio P\xfablico do Trabalho","Arts. 736\xba a 762",736,762)
A.elY=new B.cn("clt-x","T\xedtulo X","Do processo judici\xe1rio do trabalho","Arts. 763\xba a 910",763,910)
A.elZ=new B.cn("clt-xi","T\xedtulo XI","Disposi\xe7\xf5es finais e transit\xf3rias","Arts. 911\xba a 922",911,922)
A.cIr=x([A.elF,A.ekO,A.emd,A.em7,A.elD,A.ekP,A.elb,A.ekR,A.el0,A.elY,A.elZ],y.E)
A.aAF=new B.nO("trabalho","Direito do Trabalho","CLT",C.lK,A.cIr)
A.ekY=new B.cn("ctn-sistema","T\xedtulo I","Do sistema tribut\xe1rio nacional","Arts. 1\xba a 95",1,95)
A.elB=new B.cn("ctn-legislacao","T\xedtulo I","Da legisla\xe7\xe3o tribut\xe1ria","Arts. 96\xba a 112",96,112)
A.elG=new B.cn("ctn-obrigacao","T\xedtulo II","Da obriga\xe7\xe3o tribut\xe1ria","Arts. 113\xba a 138",113,138)
A.em0=new B.cn("ctn-credito","T\xedtulo III","Do cr\xe9dito tribut\xe1rio","Arts. 139\xba a 193",139,193)
A.elN=new B.cn("ctn-administracao","T\xedtulo IV","Da administra\xe7\xe3o tribut\xe1ria","Arts. 194\xba a 208",194,208)
A.el3=new B.cn("ctn-finais","Disposi\xe7\xf5es finais","Disposi\xe7\xf5es finais e transit\xf3rias","Arts. 209\xba a 218",209,218)
A.cNj=x([A.ekY,A.elB,A.elG,A.em0,A.elN,A.el3],y.E)
A.aAL=new B.nO("tributario","Direito Tribut\xe1rio","C\xf3digo Tribut\xe1rio Nacional",C.bs,A.cNj)
A.emn=new B.cn("cdc-i","T\xedtulo I","Dos direitos do consumidor","Arts. 1\xba a 60",1,60)
A.el_=new B.cn("cdc-ii","T\xedtulo II","Das infra\xe7\xf5es penais","Arts. 61\xba a 80",61,80)
A.elv=new B.cn("cdc-iii","T\xedtulo III","Da defesa do consumidor em ju\xedzo","Arts. 81\xba a 104",81,104)
A.eln=new B.cn("cdc-iv","T\xedtulo IV","Do Sistema Nacional de Defesa do Consumidor","Arts. 105\xba a 108",105,108)
A.elo=new B.cn("cdc-v","T\xedtulo V","Da conven\xe7\xe3o coletiva de consumo","Arts. 109\xba a 112",109,112)
A.em3=new B.cn("cdc-vi","T\xedtulo VI","Disposi\xe7\xf5es finais","Arts. 113\xba a 119",113,119)
A.csQ=x([A.emn,A.el_,A.elv,A.eln,A.elo,A.em3],y.E)
A.aAI=new B.nO("consumidor","Direito do Consumidor","C\xf3digo de Defesa do Consumidor",C.cL,A.csQ)
A.ekH=new B.cn("emp-i","T\xedtulo I","Do empres\xe1rio","Arts. 966\xba a 980",966,980)
A.emp=new B.cn("emp-ii","T\xedtulo II","Da sociedade","Arts. 981\xba a 1141",981,1141)
A.elK=new B.cn("emp-iii","T\xedtulo III","Do estabelecimento","Arts. 1142\xba a 1149",1142,1149)
A.elQ=new B.cn("emp-iv","T\xedtulo IV","Dos institutos complementares","Arts. 1150\xba a 1195",1150,1195)
A.cAW=x([A.ekH,A.emp,A.elK,A.elQ],y.E)
A.aAQ=new B.nO("empresarial","Direito Empresarial","C\xf3digo Civil e Lei das S.A.",Ac.i7,A.cAW)
A.elC=new B.cn("prev-i","T\xedtulo I","Da finalidade e dos princ\xedpios b\xe1sicos da previd\xeancia social","Arts. 1\xba a 5",1,5)
A.ele=new B.cn("prev-ii","T\xedtulo II","Do plano de benef\xedcios da previd\xeancia social","Arts. 6\xba a 103",6,103)
A.elV=new B.cn("prev-iii","T\xedtulo III","Da organiza\xe7\xe3o da previd\xeancia social","Arts. 104\xba a 124",104,124)
A.ekE=new B.cn("prev-iv","T\xedtulo IV","Das disposi\xe7\xf5es gerais e transit\xf3rias","Arts. 125\xba a 156",125,156)
A.cNh=x([A.elC,A.ele,A.elV,A.ekE],y.E)
A.aAP=new B.nO("previdenciario","Direito Previdenci\xe1rio","Lei 8.213",A4.bE,A.cNh)
A.emb=new B.cn("amb-todos","T\xedtulo \xfanico","Lei 6.938, Pol\xedtica Nacional do Meio Ambiente","Arts. 1\xba a 21",1,21)
A.cjC=x([A.emb],y.E)
A.aAG=new B.nO("ambiental","Direito Ambiental","Lei 6.938 e Lei 9.605",Ai.kH,A.cjC)
A.ekZ=new B.cn("eca-i","Livro I, T\xedtulo I","Disposi\xe7\xf5es preliminares","Arts. 1\xba a 6",1,6)
A.em8=new B.cn("eca-ii","Livro I, T\xedtulo II","Dos direitos fundamentais","Arts. 7\xba a 69",7,69)
A.ekM=new B.cn("eca-iii","Livro I, T\xedtulo III","Da preven\xe7\xe3o","Arts. 70\xba a 85",70,85)
A.ekW=new B.cn("eca-iv","Livro II","Parte especial","Arts. 86\xba a 267",86,267)
A.cHJ=x([A.ekZ,A.em8,A.ekM,A.ekW],y.E)
A.aAO=new B.nO("crianca-adolescente","Crian\xe7a e Adolescente","Estatuto da Crian\xe7a e do Adolescente",C.d7,A.cHJ)
A.a5j=x([A.aAR,A.aAK,A.aAJ,A.aAM,A.aAN,A.aAH,A.aAF,A.aAL,A.aAI,A.aAQ,A.aAP,A.aAG,A.aAO],D.H("r<nO>"))
A.aJo=new D.bx(0,C.at,C.tR,C.ho,14)
A.c4E=x([A.aJo],D.H("r<bx>"))
A.dfT=new E.aq("Quando uma conduta \xe9 crime?","S\xf3 quando lei anterior j\xe1 definia aquela conduta como crime.")
A.dhB=new E.aq("E a pena, de onde vem?","Tamb\xe9m precisa estar cominada em lei anterior ao fato.")
A.ddl=new E.aq("Lei nova pode punir fato antigo?","N\xe3o. Sem lei anterior, n\xe3o h\xe1 crime nem pena para aquele fato.")
A.di_=new E.aq("Como eu lembro amanh\xe3?","Primeiro a lei avisa, s\xf3 depois o Estado pode punir.")
A.ccm=x([A.dfT,A.dhB,A.ddl,A.di_],y.j)
A.dln=new B.cu("penal",1,"Legalidade","2 min 10 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-1.mp3",A.ccm,"Resumo em uma frase: sem lei anterior definindo o crime e a pena, ningu\xe9m pode ser punido.")
A.deP=new E.aq("Lei nova deixou de ser crime, e agora?","Ningu\xe9m pode ser punido e apagam-se os efeitos penais da condena\xe7\xe3o.")
A.dez=new E.aq("Lei nova diminuiu a pena?","Vale para fatos anteriores, mesmo com senten\xe7a transitada em julgado.")
A.dhL=new E.aq("Lei nova aumentou a pena?","N\xe3o volta para prejudicar. S\xf3 vale para fatos depois dela.")
A.deI=new E.aq("Como eu lembro amanh\xe3?","Lei que ajuda volta no tempo. Lei que prejudica, n\xe3o.")
A.ckn=x([A.deP,A.dez,A.dhL,A.deI],y.j)
A.dmj=new B.cu("penal",2,"Lei penal no tempo","2 min 13 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-2.mp3",A.ckn,"Resumo em uma frase: lei posterior mais leve beneficia a pessoa, lei mais grave n\xe3o retroage.")
A.dcy=new E.aq("O que \xe9 lei tempor\xe1ria?","Lei com prazo certo para acabar, feita para um per\xedodo determinado.")
A.dfq=new E.aq("E lei excepcional?","Lei para situa\xe7\xe3o fora do normal, dura enquanto durar a emerg\xeancia.")
A.dgr=new E.aq("Acabou a lei, escapa quem agiu nela?","N\xe3o. Aplica-se ao fato praticado durante a sua vig\xeancia.")
A.din=new E.aq("Como eu lembro amanh\xe3?","Nasceu para acabar, mas quem agiu enquanto valia continua respondendo.")
A.cwt=x([A.dcy,A.dfq,A.dgr,A.din],y.j)
A.dmC=new B.cu("penal",3,"Lei excepcional ou tempor\xe1ria","2 min 11 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-3.mp3",A.cwt,"Resumo em uma frase: o fim da lei tempor\xe1ria ou excepcional n\xe3o apaga o fato cometido durante a vig\xeancia.")
A.dfW=new E.aq("Qual momento conta como tempo do crime?","O momento da a\xe7\xe3o ou da omiss\xe3o.")
A.df1=new E.aq("O resultado posterior muda a data do crime?","N\xe3o, ainda que o resultado ocorra em outro momento.")
A.dgb=new E.aq("Por que a regra importa?","Ela ajuda a definir a lei aplic\xe1vel e circunst\xe2ncias ligadas \xe0 data da conduta.")
A.ddt=new E.aq("No envenenamento com morte dias depois, qual data vale?","A data em que a pessoa envenenou, pois foi o momento da a\xe7\xe3o.")
A.cNJ=x([A.dfW,A.df1,A.dgb,A.ddt],y.j)
A.dlg=new B.cu("penal",4,"Tempo do crime","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-4.mp3",A.cNJ,"O crime \xe9 considerado praticado no momento da a\xe7\xe3o ou da omiss\xe3o, mesmo que o resultado aconte\xe7a depois.")
A.dgN=new E.aq("Qual \xe9 a regra principal do artigo 5\xba?","Crime cometido no territ\xf3rio brasileiro segue a lei brasileira. Isso \xe9 a territorialidade.")
A.dfr=new E.aq("E navio ou avi\xe3o brasileiro l\xe1 fora?","Continua sendo peda\xe7o do Brasil. Se for do governo, sempre. Se for particular, s\xf3 em alto-mar ou no espa\xe7o a\xe9reo correspondente.")
A.diM=new E.aq("E navio ou avi\xe3o estrangeiro particular aqui dentro?","Responde pela lei brasileira quando est\xe1 em pouso no Brasil, em porto brasileiro ou no mar territorial.")
A.dio=new E.aq("Como eu lembro disso amanh\xe3?","Brasileiro l\xe1 fora carrega um peda\xe7o do Brasil. Estrangeiro aqui dentro responde pela lei daqui.")
A.c9h=x([A.dgN,A.dfr,A.diM,A.dio],y.j)
A.dls=new B.cu("penal",5,"Territorialidade","2 min 16 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-5.mp3",A.c9h,"Resumo em uma frase: dentro da casa, regra da casa. C\xf4modo brasileiro passeando continua sendo casa. Visita estrangeira dentro da casa segue a regra da casa.")
A.dcW=new E.aq("Onde o crime \xe9 considerado praticado?","Onde ocorreu a a\xe7\xe3o ou omiss\xe3o, no todo ou em parte, e onde se produziu ou deveria produzir-se o resultado.")
A.diz=new E.aq("Pode haver mais de um lugar do crime?","Sim, o lugar da conduta e o lugar do resultado podem contar.")
A.dfQ=new E.aq("E se o resultado n\xe3o acontecer?","Conta o lugar onde ele deveria produzir-se.")
A.dfh=new E.aq("No envio de explosivo entre cidades, quais lugares contam?","A cidade do envio e a cidade do resultado.")
A.cFw=x([A.dcW,A.diz,A.dfQ,A.dfh],y.j)
A.dlx=new B.cu("penal",6,"Lugar do crime","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-6.mp3",A.cFw,"O lugar do crime \xe9 onde ocorreu a conduta, no todo ou em parte, e onde se produziu ou deveria produzir-se o resultado.")
A.deC=new E.aq("O que \xe9 extraterritorialidade?","\xc9 a aplica\xe7\xe3o da lei brasileira a crime cometido fora do territ\xf3rio nacional, nos casos previstos.")
A.ddx=new E.aq("Cite um caso em que a lei brasileira sempre se aplica.","Crime contra a vida ou a liberdade do Presidente da Rep\xfablica, ou contra o patrim\xf4nio p\xfablico brasileiro.")
A.dhY=new E.aq("Quais condi\xe7\xf5es existem nos outros casos?","Entre elas, entrar no Brasil, o fato ser crime no pa\xeds de origem e n\xe3o ter havido absolvi\xe7\xe3o ou pena cumprida no exterior.")
A.deA=new E.aq("Crime de brasileiro no exterior pode ser julgado aqui?","Sim, se as condi\xe7\xf5es do artigo s\xe9timo forem atendidas.")
A.cag=x([A.deC,A.ddx,A.dhY,A.deA],y.j)
A.dlw=new B.cu("penal",7,"Extraterritorialidade","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-7.mp3",A.cag,"A lei brasileira alcan\xe7a certos crimes cometidos no exterior, sempre em casos graves contra o Brasil e, em outros, mediante condi\xe7\xf5es.")
A.dho=new E.aq("A pena cumprida no estrangeiro conta no Brasil?","Sim, ela atenua ou \xe9 computada na pena brasileira.")
A.dee=new E.aq("Quando ela \xe9 computada?","Quando a pena estrangeira e a brasileira s\xe3o id\xeanticas.")
A.dix=new E.aq("Quando ela apenas atenua?","Quando as penas s\xe3o diversas, de naturezas diferentes.")
A.dfK=new E.aq("Se cumpriu dois anos fora e foi condenado a tr\xeas aqui, o que ocorre?","Os dois anos s\xe3o computados, restando em regra um ano.")
A.ckm=x([A.dho,A.dee,A.dix,A.dfK],y.j)
A.dmM=new B.cu("penal",8,"Pena cumprida no estrangeiro","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-8.mp3",A.ckm,"A pena cumprida no estrangeiro pelo mesmo fato \xe9 computada na pena brasileira id\xeantica ou a atenua quando diversa.")
A.di5=new E.aq("Senten\xe7a estrangeira vale automaticamente no Brasil?","N\xe3o, ela precisa ser homologada para produzir os efeitos previstos.")
A.der=new E.aq("Para que serve a homologa\xe7\xe3o?","Para obrigar \xe0 repara\xe7\xe3o do dano, restitui\xe7\xf5es, outros efeitos civis e sujeitar a medida de seguran\xe7a.")
A.ddk=new E.aq("O que significa homologar?","Reconhecer oficialmente a decis\xe3o estrangeira para valer no Brasil.")
A.dfm=new E.aq("Qual condi\xe7\xe3o pode ser exigida?","Tratado ou requisi\xe7\xe3o do Ministro da Justi\xe7a, quando a lei brasileira produz os mesmos efeitos.")
A.bYr=x([A.di5,A.der,A.ddk,A.dfm],y.j)
A.dlz=new B.cu("penal",9,"Efic\xe1cia de senten\xe7a estrangeira","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-9.mp3",A.bYr,"A senten\xe7a estrangeira homologada no Brasil pode obrigar \xe0 repara\xe7\xe3o, restitui\xe7\xf5es e efeitos civis, e sujeitar o condenado a medida de seguran\xe7a.")
A.di4=new E.aq("Como se conta o prazo penal?","O dia do come\xe7o \xe9 inclu\xeddo no c\xf4mputo.")
A.dhI=new E.aq("Como contam dias, meses e anos?","Pelo calend\xe1rio comum.")
A.dgo=new E.aq("Prazo de cinco dias come\xe7ando no dia dez termina quando?","No dia quatorze, pois o dia dez j\xe1 conta como primeiro.")
A.dge=new E.aq("Essa regra \xe9 igual \xe0 de outras \xe1reas?","N\xe3o, no Direito Penal o dia do come\xe7o conta.")
A.crS=x([A.di4,A.dhI,A.dgo,A.dge],y.j)
A.dlI=new B.cu("penal",10,"Contagem de prazo","2 min 20 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-10.mp3",A.crS,"No prazo penal, o dia do come\xe7o \xe9 inclu\xeddo e dias, meses e anos seguem o calend\xe1rio comum.")
A.dh8=new E.aq("Quem \xe9 capaz de direitos e deveres na ordem civil?","Toda pessoa.")
A.dcT=new E.aq("Uma crian\xe7a pode ter direitos?","Sim, pode ser titular de direitos, embora seja representada nos atos.")
A.de3=new E.aq("Ter direitos \xe9 o mesmo que exercer atos sozinho?","N\xe3o, s\xe3o ideias diferentes tratadas nos artigos seguintes.")
A.diy=new E.aq("Um beb\xea pode receber heran\xe7a?","Sim, pois toda pessoa \xe9 capaz de direitos.")
A.c4u=x([A.dh8,A.dcT,A.de3,A.diy],y.j)
A.dm2=new B.cu("civil",1,"Capacidade de direitos e deveres","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-1.mp3",A.c4u,"Toda pessoa \xe9 capaz de direitos e deveres na ordem civil.")
A.dec=new E.aq("Quando come\xe7a a personalidade civil?","Do nascimento com vida.")
A.dhu=new E.aq("Quem \xe9 o nascituro?","A crian\xe7a concebida e ainda n\xe3o nascida.")
A.dcJ=new E.aq("Os direitos do nascituro s\xe3o protegidos desde quando?","Desde a concep\xe7\xe3o, a lei os p\xf5e a salvo.")
A.df0=new E.aq("Heran\xe7a pode ficar reservada para beb\xea n\xe3o nascido?","Sim, aguardando o nascimento com vida.")
A.c0C=x([A.dec,A.dhu,A.dcJ,A.df0],y.j)
A.dly=new B.cu("civil",2,"Come\xe7o da personalidade civil","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-2.mp3",A.c0C,"A personalidade civil come\xe7a do nascimento com vida, e os direitos do nascituro s\xe3o protegidos desde a concep\xe7\xe3o.")
A.de4=new E.aq("Quem \xe9 absolutamente incapaz hoje?","Os menores de dezesseis anos.")
A.dfY=new E.aq("Isso significa que a crian\xe7a n\xe3o tem direitos?","N\xe3o, ela tem direitos, mas \xe9 representada nos atos.")
A.dct=new E.aq("Quem age pelo menor de dezesseis anos?","O representante legal, em regra os pais ou o tutor.")
A.dcX=new E.aq("Contrato assinado sozinho por crian\xe7a de dez anos \xe9 v\xe1lido?","Em regra n\xe3o, pode ser nulo por falta de capacidade.")
A.clr=x([A.de4,A.dfY,A.dct,A.dcX],y.j)
A.dlX=new B.cu("civil",3,"Absolutamente incapazes","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-3.mp3",A.clr,"Os menores de dezesseis anos s\xe3o absolutamente incapazes de exercer pessoalmente os atos da vida civil e s\xe3o representados.")
A.dgf=new E.aq("Quem s\xe3o os relativamente incapazes?","Maiores de dezesseis e menores de dezoito anos, \xe9brios habituais e viciados em t\xf3xico, quem n\xe3o pode exprimir vontade e os pr\xf3digos.")
A.dfd=new E.aq("Qual a diferen\xe7a para o absolutamente incapaz?","O relativamente incapaz \xe9 assistido e participa do ato; o absolutamente \xe9 representado.")
A.dcD=new E.aq("Quem \xe9 o pr\xf3digo?","Quem gasta os bens de forma descontrolada, pondo em risco o patrim\xf4nio.")
A.ddJ=new E.aq("Adolescente de dezessete anos precisa de assist\xeancia?","Sim, para certos atos da vida civil.")
A.cNA=x([A.dgf,A.dfd,A.dcD,A.ddJ],y.j)
A.dlA=new B.cu("civil",4,"Relativamente incapazes","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-4.mp3",A.cNA,"Relativamente incapazes participam dos atos da vida civil com assist\xeancia, como adolescentes de dezesseis a dezoito anos e pr\xf3digos.")
A.dg9=new E.aq("Quando cessa a menoridade?","Aos dezoito anos completos.")
A.ddB=new E.aq("O que \xe9 emancipa\xe7\xe3o?","\xc9 a cessa\xe7\xe3o antecipada da incapacidade do menor, nos casos da lei.")
A.ddQ=new E.aq("Cite um caso de emancipa\xe7\xe3o.","Casamento, concess\xe3o dos pais, emprego p\xfablico efetivo, formatura superior ou economia pr\xf3pria.")
A.dhr=new E.aq("Emancipa\xe7\xe3o vale para tudo?","Ela trata da capacidade civil; outras leis podem manter idades m\xednimas pr\xf3prias.")
A.cwg=x([A.dg9,A.ddB,A.ddQ,A.dhr],y.j)
A.dlB=new B.cu("civil",5,"Fim da menoridade e emancipa\xe7\xe3o","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-5.mp3",A.cwg,"A menoridade cessa aos dezoito anos, e antes disso a incapacidade pode cessar pela emancipa\xe7\xe3o nos casos previstos em lei.")
A.dgp=new E.aq("Quando termina a exist\xeancia da pessoa natural?","Com a morte.")
A.dcU=new E.aq("Quem \xe9 o ausente?","Quem desaparece do domic\xedlio sem not\xedcias nem representante.")
A.diL=new E.aq("Quando se presume a morte do ausente?","Nos casos em que a lei autoriza a abertura de sucess\xe3o definitiva.")
A.df5=new E.aq("O que acontece com os bens ap\xf3s a morte?","Abre se a sucess\xe3o para transmiss\xe3o aos herdeiros, conforme a lei.")
A.cIi=x([A.dgp,A.dcU,A.diL,A.df5],y.j)
A.dlf=new B.cu("civil",6,"Fim da exist\xeancia da pessoa natural","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-6.mp3",A.cIi,"A exist\xeancia da pessoa natural termina com a morte, presumida quanto ao ausente nos casos de sucess\xe3o definitiva.")
A.dhE=new E.aq("Quando cabe morte presumida sem aus\xeancia?","Quando \xe9 extremamente prov\xe1vel a morte de quem estava em perigo de vida, ou desaparecido em guerra n\xe3o encontrado at\xe9 dois anos ap\xf3s seu t\xe9rmino.")
A.dhm=new E.aq("\xc9 preciso fazer buscas antes?","Sim, a declara\xe7\xe3o s\xf3 pode ser requerida depois de esgotadas buscas e investiga\xe7\xf5es.")
A.dcB=new E.aq("O que a senten\xe7a deve fixar?","A data prov\xe1vel do falecimento.")
A.dfU=new E.aq("Qual a diferen\xe7a para o ausente do artigo sexto?","Aqui a declara\xe7\xe3o \xe9 direta, sem decreta\xe7\xe3o de aus\xeancia, pelas circunst\xe2ncias do caso.")
A.cq3=x([A.dhE,A.dhm,A.dcB,A.dfU],y.j)
A.dmL=new B.cu("civil",7,"Morte presumida","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-7.mp3",A.cq3,"A morte presumida sem aus\xeancia cabe em perigo de vida com morte extremamente prov\xe1vel ou desaparecimento em guerra, ap\xf3s buscas esgotadas.")
A.ddX=new E.aq("O que presume o artigo oitavo?","Que morreram simultaneamente, se n\xe3o for poss\xedvel saber quem morreu primeiro.")
A.diF=new E.aq("Como isso se chama?","Comori\xeancia, ou morte simult\xe2nea presumida.")
A.dhf=new E.aq("Um herda do outro na morte simult\xe2nea?","N\xe3o, os bens de cada um v\xe3o aos respectivos herdeiros.")
A.diw=new E.aq("E se houver prova da ordem das mortes?","Usa se a prova, e quem sobreviveu pode herdar de quem morreu antes.")
A.ccX=x([A.ddX,A.diF,A.dhf,A.diw],y.j)
A.dlq=new B.cu("civil",8,"Morte simult\xe2nea","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-8.mp3",A.ccX,"Se pessoas morrem na mesma ocasi\xe3o sem prova da ordem, presumem-se simultaneamente mortas e uma n\xe3o herda da outra.")
A.deE=new E.aq("Quais atos ser\xe3o registrados em registro p\xfablico?","Nascimentos, casamentos, \xf3bitos, emancipa\xe7\xe3o, interdi\xe7\xe3o e senten\xe7a declarat\xf3ria de aus\xeancia e morte presumida.")
A.dgx=new E.aq("Para que serve o registro p\xfablico?","Para dar publicidade e prova segura dos fatos da vida civil.")
A.dfp=new E.aq("Emancipa\xe7\xe3o precisa de registro?","Sim, por outorga dos pais ou por senten\xe7a do juiz.")
A.ddN=new E.aq("Por que registrar a interdi\xe7\xe3o?","Para proteger a pessoa e informar terceiros de que ela precisa de curador para certos atos.")
A.cmH=x([A.deE,A.dgx,A.dfp,A.ddN],y.j)
A.dmq=new B.cu("civil",9,"Atos sujeitos a registro","2 min 17 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-9.mp3",A.cmH,"Nascimentos, casamentos, \xf3bitos, emancipa\xe7\xe3o, interdi\xe7\xe3o e senten\xe7a de aus\xeancia ou morte presumida s\xe3o registrados em registro p\xfablico.")
A.dfO=new E.aq("O que \xe9 averba\xe7\xe3o?","\xc9 a anota\xe7\xe3o oficial de uma mudan\xe7a em registro j\xe1 existente.")
A.dfo=new E.aq("Quais senten\xe7as s\xe3o averbadas?","As que decretam nulidade ou anula\xe7\xe3o de casamento, div\xf3rcio, separa\xe7\xe3o judicial e restabelecimento da sociedade conjugal.")
A.dfX=new E.aq("Reconhecimento de filia\xe7\xe3o \xe9 averbado?","Sim, atos judiciais ou extrajudiciais que declaram ou reconhecem a filia\xe7\xe3o.")
A.dej=new E.aq("Ado\xe7\xe3o \xe9 averbada?","Sim, os atos judiciais ou extrajudiciais de ado\xe7\xe3o.")
A.cow=x([A.dfO,A.dfo,A.dfX,A.dej],y.j)
A.dmK=new B.cu("civil",10,"Atos sujeitos a averba\xe7\xe3o","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-civil/artigo-10.mp3",A.cow,"S\xe3o averbados div\xf3rcio e outras mudan\xe7as do casamento, reconhecimento de filia\xe7\xe3o e ado\xe7\xe3o, atualizando o registro p\xfablico.")
A.dhP=new E.aq("Quais s\xe3o os cinco fundamentos da Rep\xfablica?","Soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa, e pluralismo pol\xedtico.")
A.dim=new E.aq("O que significa soberania?","Que o Brasil manda em si mesmo, sem outro pa\xeds dando ordens aqui dentro.")
A.dfM=new E.aq("De quem emana todo o poder?","Do povo, que o exerce por representantes eleitos ou diretamente, nos termos da Constitui\xe7\xe3o.")
A.dgi=new E.aq("O que \xe9 pluralismo pol\xedtico?","A conviv\xeancia de ideias, partidos e opini\xf5es diferentes, sem uma \xfanica vis\xe3o obrigat\xf3ria.")
A.cxD=x([A.dhP,A.dim,A.dfM,A.dgi],y.j)
A.dmu=new B.cu("constitucional",1,"Fundamentos da Rep\xfablica e poder do povo","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-1.mp3",A.cxD,"O Brasil \xe9 Estado Democr\xe1tico de Direito com cinco fundamentos, e todo o poder emana do povo.")
A.ddw=new E.aq("Quais s\xe3o os tr\xeas Poderes da Uni\xe3o?","Legislativo, Executivo e Judici\xe1rio.")
A.di3=new E.aq("Qual \xe9 a fun\xe7\xe3o principal de cada Poder?","O Legislativo faz as leis, o Executivo administra e executa, e o Judici\xe1rio julga os conflitos.")
A.dcN=new E.aq("O que significa Poderes independentes e harm\xf4nicos?","Nenhum \xe9 empregado do outro, mas todos devem conviver em equil\xedbrio.")
A.die=new E.aq("O que s\xe3o freios e contrapesos?","Mecanismos de controle m\xfatuo, como o veto presidencial e o controle de constitucionalidade pelo Judici\xe1rio.")
A.c5M=x([A.ddw,A.di3,A.dcN,A.die],y.j)
A.dmw=new B.cu("constitucional",2,"Separa\xe7\xe3o dos Poderes","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-2.mp3",A.c5M,"Legislativo, Executivo e Judici\xe1rio s\xe3o independentes e harm\xf4nicos entre si.")
A.ddI=new E.aq("Quais s\xe3o os quatro objetivos fundamentais?","Construir sociedade livre, justa e solid\xe1ria; garantir o desenvolvimento nacional; erradicar a pobreza e reduzir desigualdades; promover o bem de todos sem discrimina\xe7\xe3o.")
A.dfB=new E.aq("Erradicar e reduzir s\xe3o a mesma coisa no artigo?","N\xe3o. A pobreza e a marginaliza\xe7\xe3o devem ser erradicadas, e as desigualdades sociais e regionais devem ser reduzidas.")
A.dfy=new E.aq("O que significa sociedade solid\xe1ria?","Aquela em que ningu\xe9m \xe9 abandonado \xe0 pr\xf3pria sorte.")
A.dfe=new E.aq("A lista de preconceitos do artigo \xe9 fechada?","N\xe3o. Ele cita exemplos e pro\xedbe quaisquer outras formas de discrimina\xe7\xe3o.")
A.cil=x([A.ddI,A.dfB,A.dfy,A.dfe],y.j)
A.dmF=new B.cu("constitucional",3,"Objetivos fundamentais da Rep\xfablica","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-3.mp3",A.cil,"Quatro objetivos: sociedade livre, justa e solid\xe1ria, desenvolvimento, fim da pobreza e bem de todos sem discrimina\xe7\xe3o.")
A.dgh=new E.aq("Quantos princ\xedpios regem as rela\xe7\xf5es internacionais do Brasil?","Dez princ\xedpios, listados nos incisos do artigo quarto.")
A.di1=new E.aq("O que \xe9 n\xe3o interven\xe7\xe3o?","A regra de n\xe3o se meter nos assuntos internos de outro Estado.")
A.di9=new E.aq("O que \xe9 autodetermina\xe7\xe3o dos povos?","O direito de cada povo escolher seu pr\xf3prio destino pol\xedtico.")
A.dh2=new E.aq("O que diz o par\xe1grafo \xfanico?","Que o Brasil buscar\xe1 a integra\xe7\xe3o econ\xf4mica, pol\xedtica, social e cultural dos povos da Am\xe9rica Latina.")
A.cvp=x([A.dgh,A.di1,A.di9,A.dh2],y.j)
A.dmz=new B.cu("constitucional",4,"Princ\xedpios das rela\xe7\xf5es internacionais","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-4.mp3",A.cvp,"Nas rela\xe7\xf5es internacionais valem paz, direitos humanos, n\xe3o interven\xe7\xe3o, igualdade entre Estados e asilo pol\xedtico.")
A.dh7=new E.aq("Quais s\xe3o os cinco direitos do caput do artigo quinto?","Vida, liberdade, igualdade, seguran\xe7a e propriedade.")
A.deJ=new E.aq("Para quem o artigo quinto garante esses direitos?","Para brasileiros e estrangeiros residentes no pa\xeds.")
A.diC=new E.aq("O que significa igualdade perante a lei?","Que a regra vale para todos, sem distin\xe7\xe3o de qualquer natureza.")
A.dhA=new E.aq("Quando algu\xe9m pode entrar na casa de outra pessoa sem consentimento?","Nas hip\xf3teses da Constitui\xe7\xe3o, como flagrante delito, desastre, socorro ou ordem judicial durante o dia.")
A.c5K=x([A.dh7,A.deJ,A.diC,A.dhA],y.j)
A.dmk=new B.cu("constitucional",5,"Direitos e garantias fundamentais","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-5.mp3",A.c5K,"Todos s\xe3o iguais perante a lei, com garantia de vida, liberdade, igualdade, seguran\xe7a e propriedade.")
A.dcv=new E.aq("Quais s\xe3o os direitos sociais do artigo sexto?","Educa\xe7\xe3o, sa\xfade, alimenta\xe7\xe3o, trabalho, moradia, transporte, lazer, seguran\xe7a, previd\xeancia social, prote\xe7\xe3o \xe0 maternidade e \xe0 inf\xe2ncia e assist\xeancia aos desamparados.")
A.di8=new E.aq("Por que o transporte entrou na lista?","Porque sem se deslocar a pessoa n\xe3o chega ao emprego, \xe0 escola nem ao hospital.")
A.di2=new E.aq("O que \xe9 assist\xeancia aos desamparados?","A rede de prote\xe7\xe3o para quem n\xe3o consegue se manter sozinho e n\xe3o tem quem o sustente.")
A.dfH=new E.aq("Os direitos sociais dependem de qu\xea para sair do papel?","De pol\xedticas p\xfablicas, or\xe7amento e normas que detalham cada direito.")
A.cFm=x([A.dcv,A.di8,A.di2,A.dfH],y.j)
A.dml=new B.cu("constitucional",6,"Direitos sociais","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-6.mp3",A.cFm,"Educa\xe7\xe3o, sa\xfade, alimenta\xe7\xe3o, trabalho, moradia, transporte, lazer e prote\xe7\xe3o social s\xe3o direitos sociais.")
A.dhk=new E.aq("Qual \xe9 a jornada normal m\xe1xima prevista?","Oito horas di\xe1rias e quarenta e quatro horas semanais.")
A.deL=new E.aq("Quanto a mais valem as f\xe9rias?","Pelo menos um ter\xe7o a mais do que o sal\xe1rio normal.")
A.dfx=new E.aq("Quanto vale a hora extra, no m\xednimo?","Pelo menos cinquenta por cento a mais que a remunera\xe7\xe3o normal.")
A.dir=new E.aq("\xc9 permitido pagar menos por motivo de sexo ou cor?","N\xe3o. A Constitui\xe7\xe3o pro\xedbe diferen\xe7a de sal\xe1rios por sexo, idade, cor ou estado civil.")
A.cAp=x([A.dhk,A.deL,A.dfx,A.dir],y.j)
A.dlp=new B.cu("constitucional",7,"Direitos dos trabalhadores urbanos e rurais","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-7.mp3",A.cAp,"Sal\xe1rio m\xednimo, jornada de oito horas, f\xe9rias com um ter\xe7o a mais, d\xe9cimo terceiro e FGTS protegem o trabalhador.")
A.dd9=new E.aq("O Estado pode autorizar ou proibir a funda\xe7\xe3o de um sindicato?","N\xe3o pode exigir autoriza\xe7\xe3o nem interferir, ressalvado o registro no \xf3rg\xe3o competente.")
A.dgS=new E.aq("O que \xe9 unicidade sindical?","S\xf3 pode existir um sindicato por categoria na mesma base territorial, que n\xe3o pode ser menor que um munic\xedpio.")
A.dcH=new E.aq("Algu\xe9m pode ser obrigado a se filiar a sindicato?","N\xe3o. Ningu\xe9m \xe9 obrigado a se filiar ou a se manter filiado.")
A.deD=new E.aq("O dirigente sindical tem alguma prote\xe7\xe3o?","Sim. N\xe3o pode ser dispensado do registro da candidatura at\xe9 um ano ap\xf3s o mandato, salvo falta grave.")
A.cxU=x([A.dd9,A.dgS,A.dcH,A.deD],y.j)
A.dll=new B.cu("constitucional",8,"Liberdade de associa\xe7\xe3o profissional e sindical","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-8.mp3",A.cxU,"Associa\xe7\xe3o sindical \xe9 livre, sem interfer\xeancia do Estado, com unicidade por categoria e filia\xe7\xe3o volunt\xe1ria.")
A.dfF=new E.aq("Quem decide sobre a oportunidade e os interesses da greve?","Os pr\xf3prios trabalhadores.")
A.den=new E.aq("A greve \xe9 um direito absoluto?","N\xe3o. A lei define servi\xe7os essenciais e o atendimento das necessidades inadi\xe1veis da comunidade.")
A.dcA=new E.aq("O que acontece em caso de abuso na greve?","Os respons\xe1veis ficam sujeitos \xe0s penas da lei.")
A.ddU=new E.aq("Por que a greve existe como direito?","Para equilibrar a rela\xe7\xe3o entre empregado e empregador na negocia\xe7\xe3o coletiva.")
A.cjY=x([A.dfF,A.den,A.dcA,A.ddU],y.j)
A.dms=new B.cu("constitucional",9,"Direito de greve","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-9.mp3",A.cjY,"Greve \xe9 direito dos trabalhadores, com atendimento m\xednimo nos servi\xe7os essenciais e puni\xe7\xe3o para abusos.")
A.dcQ=new E.aq("O que o artigo d\xe9cimo assegura?","A participa\xe7\xe3o de trabalhadores e empregadores nos colegiados de \xf3rg\xe3os p\xfablicos que tratam de seus interesses profissionais ou previdenci\xe1rios.")
A.dem=new E.aq("O que \xe9 um colegiado?","Um grupo de pessoas que discute e decide junto, como um conselho.")
A.dhQ=new E.aq("Quais interesses est\xe3o em jogo?","Interesses profissionais, ligados ao trabalho, e previdenci\xe1rios, ligados \xe0 previd\xeancia social.")
A.def=new E.aq("Por que essa participa\xe7\xe3o importa?","Melhora a decis\xe3o e d\xe1 legitimidade, ouvindo quem vive o problema no dia a dia.")
A.c_z=x([A.dcQ,A.dem,A.dhQ,A.def],y.j)
A.dlV=new B.cu("constitucional",10,"Participa\xe7\xe3o nos colegiados de \xf3rg\xe3os p\xfablicos","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/constituicao-federal/artigo-10.mp3",A.c_z,"Trabalhadores e empregadores participam dos colegiados p\xfablicos sobre temas profissionais e previdenci\xe1rios.")
A.dfk=new E.aq("Para quem vale a Lei 8.112?","Para os servidores p\xfablicos civis da Uni\xe3o, das autarquias e das funda\xe7\xf5es p\xfablicas federais.")
A.dep=new E.aq("Como se chama esse regime?","Regime estatut\xe1rio, porque as regras est\xe3o no estatuto, que \xe9 a pr\xf3pria lei.")
A.ddd=new E.aq("Servidor estadual segue essa lei?","N\xe3o. Segue o estatuto do seu estado. O municipal segue o do munic\xedpio.")
A.de7=new E.aq("Empregado de empresa estatal segue esse estatuto?","Em regra n\xe3o. Segue a Consolida\xe7\xe3o das Leis do Trabalho.")
A.cor=x([A.dfk,A.dep,A.ddd,A.de7],y.j)
A.dlE=new B.cu("administrativo",1,"Regime jur\xeddico dos servidores federais","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-1.mp3",A.cor,"A Lei 8.112 rege os servidores civis da Uni\xe3o, autarquias e funda\xe7\xf5es p\xfablicas federais.")
A.dgq=new E.aq("Qual \xe9 a defini\xe7\xe3o de servidor na Lei 8.112?","A pessoa legalmente investida em cargo p\xfablico.")
A.dhv=new E.aq("Terceirizado que trabalha em \xf3rg\xe3o p\xfablico \xe9 servidor?","N\xe3o, porque n\xe3o foi investido em cargo p\xfablico.")
A.dfR=new E.aq("Quando ocorre a investidura?","Com a posse, conforme o artigo s\xe9timo da lei.")
A.dhU=new E.aq("Estagi\xe1rio \xe9 servidor?","N\xe3o. Est\xe1gio segue regras pr\xf3prias e n\xe3o \xe9 investidura em cargo p\xfablico.")
A.cJt=x([A.dgq,A.dhv,A.dfR,A.dhU],y.j)
A.dm8=new B.cu("administrativo",2,"Quem \xe9 servidor p\xfablico","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-2.mp3",A.cJt,"Servidor \xe9 a pessoa legalmente investida em cargo p\xfablico.")
A.deK=new E.aq("O que \xe9 cargo p\xfablico?","O conjunto de atribui\xe7\xf5es e responsabilidades previstas na estrutura organizacional, cometidas a um servidor.")
A.dip=new E.aq("Como um cargo p\xfablico \xe9 criado?","Por lei, com denomina\xe7\xe3o pr\xf3pria e vencimento pago pelos cofres p\xfablicos.")
A.deQ=new E.aq("Quem pode ocupar um cargo p\xfablico?","Todos os brasileiros que preencham os requisitos estabelecidos em lei.")
A.dfC=new E.aq("Cargo vago deixa de existir?","N\xe3o. Ele continua na estrutura at\xe9 ser provido ou extinto por lei.")
A.ccW=x([A.deK,A.dip,A.deQ,A.dfC],y.j)
A.dmd=new B.cu("administrativo",3,"O que \xe9 cargo p\xfablico","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-3.mp3",A.ccW,"Cargo p\xfablico \xe9 criado por lei, tem nome pr\xf3prio e vencimento pago pelos cofres p\xfablicos.")
A.ddj=new E.aq("Qual \xe9 a regra do artigo quarto?","\xc9 proibida a presta\xe7\xe3o de servi\xe7os gratuitos, salvo os casos previstos em lei.")
A.ddR=new E.aq("Por que essa proibi\xe7\xe3o existe?","Para proteger o trabalhador, o interesse p\xfablico e evitar burla ao concurso p\xfablico.")
A.deG=new E.aq("Existe servi\xe7o volunt\xe1rio permitido?","Sim, nos casos previstos em lei, com regras pr\xf3prias e sem v\xednculo empregat\xedcio.")
A.dhF=new E.aq("Trabalhar de gra\xe7a num \xf3rg\xe3o para ganhar experi\xeancia \xe9 permitido?","N\xe3o, fora das hip\xf3teses previstas em lei.")
A.bYN=x([A.ddj,A.ddR,A.deG,A.dhF],y.j)
A.dlL=new B.cu("administrativo",4,"Proibi\xe7\xe3o de servi\xe7o gratuito","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-4.mp3",A.bYN,"Servi\xe7o gratuito \xe0 administra\xe7\xe3o \xe9 proibido, salvo os casos previstos em lei.")
A.dhl=new E.aq("Quais s\xe3o os seis requisitos b\xe1sicos de investidura?","Nacionalidade brasileira, gozo dos direitos pol\xedticos, quita\xe7\xe3o militar e eleitoral, escolaridade exigida, idade m\xednima de dezoito anos e aptid\xe3o f\xedsica e mental.")
A.ddo=new E.aq("Estrangeiro pode ocupar cargo p\xfablico?","Nos casos previstos em lei, como professores e cientistas em universidades e institui\xe7\xf5es de pesquisa federais.")
A.dd3=new E.aq("Como se comprova a aptid\xe3o f\xedsica e mental?","Em inspe\xe7\xe3o m\xe9dica oficial.")
A.ddO=new E.aq("Outros requisitos podem ser exigidos?","Sim, quando as atribui\xe7\xf5es do cargo justificarem e a lei estabelecer.")
A.ck0=x([A.dhl,A.ddo,A.dd3,A.ddO],y.j)
A.dmc=new B.cu("administrativo",5,"Requisitos para investidura em cargo p\xfablico","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-5.mp3",A.ck0,"Seis requisitos b\xe1sicos: nacionalidade, direitos pol\xedticos, quita\xe7\xe3o, escolaridade, dezoito anos e aptid\xe3o.")
A.ddA=new E.aq("O que \xe9 provimento?","O ato de preencher um cargo p\xfablico vago, colocando uma pessoa nele.")
A.dg7=new E.aq("Quem faz o provimento?","A autoridade competente de cada Poder, mediante ato formal.")
A.dis=new E.aq("Cada Poder prov\xea os pr\xf3prios cargos?","Sim, respeitando a independ\xeancia entre os Poderes.")
A.dgB=new E.aq("Onde est\xe3o as formas de provimento?","No artigo oitavo da lei, como nomea\xe7\xe3o, promo\xe7\xe3o e reintegra\xe7\xe3o.")
A.cwK=x([A.ddA,A.dg7,A.dis,A.dgB],y.j)
A.dlm=new B.cu("administrativo",6,"Provimento dos cargos p\xfablicos","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-6.mp3",A.cwK,"Provimento \xe9 ato da autoridade competente de cada Poder para preencher cargo vago.")
A.dg0=new E.aq("Quando ocorre a investidura em cargo p\xfablico?","Com a posse.")
A.dfG=new E.aq("A aprova\xe7\xe3o no concurso j\xe1 investe a pessoa no cargo?","N\xe3o. Nem a aprova\xe7\xe3o nem a nomea\xe7\xe3o. A investidura \xe9 com a posse.")
A.di0=new E.aq("O que acontece se o nomeado n\xe3o tomar posse no prazo?","A nomea\xe7\xe3o pode ser tornada sem efeito.")
A.dgy=new E.aq("Qual \xe9 a sequ\xeancia at\xe9 o exerc\xedcio?","Aprova\xe7\xe3o, nomea\xe7\xe3o, posse com investidura e exerc\xedcio.")
A.cjs=x([A.dg0,A.dfG,A.di0,A.dgy],y.j)
A.dlN=new B.cu("administrativo",7,"Investidura com a posse","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-7.mp3",A.cjs,"A investidura em cargo p\xfablico ocorre com a posse.")
A.df6=new E.aq("Quais s\xe3o as sete formas de provimento?","Nomea\xe7\xe3o, promo\xe7\xe3o, readapta\xe7\xe3o, revers\xe3o, aproveitamento, reintegra\xe7\xe3o e recondu\xe7\xe3o.")
A.ddC=new E.aq("O que \xe9 reintegra\xe7\xe3o?","O retorno do servidor demitido quando a demiss\xe3o \xe9 anulada, com ressarcimento das vantagens.")
A.df4=new E.aq("O que \xe9 readapta\xe7\xe3o?","A coloca\xe7\xe3o do servidor com limita\xe7\xe3o f\xedsica ou mental em cargo compat\xedvel com sua condi\xe7\xe3o.")
A.dh1=new E.aq("O que \xe9 recondu\xe7\xe3o?","O retorno do servidor est\xe1vel ao cargo anteriormente ocupado, nas hip\xf3teses da lei.")
A.c5Z=x([A.df6,A.ddC,A.df4,A.dh1],y.j)
A.dlo=new B.cu("administrativo",8,"Formas de provimento","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-8.mp3",A.c5Z,"Sete formas de provimento: nomea\xe7\xe3o, promo\xe7\xe3o, readapta\xe7\xe3o, revers\xe3o, aproveitamento, reintegra\xe7\xe3o e recondu\xe7\xe3o.")
A.deM=new E.aq("Quais s\xe3o os dois tipos de nomea\xe7\xe3o do artigo nono?","Em car\xe1ter efetivo e em comiss\xe3o, inclusive na condi\xe7\xe3o de interino.")
A.dcF=new E.aq("Cargo efetivo exige o qu\xea?","Concurso p\xfablico de provas ou de provas e t\xedtulos.")
A.dgR=new E.aq("Cargo em comiss\xe3o \xe9 de que natureza?","De confian\xe7a, com livre nomea\xe7\xe3o e livre exonera\xe7\xe3o, para dire\xe7\xe3o, chefia e assessoramento.")
A.dgE=new E.aq("O que o servidor efetivo adquire ap\xf3s o est\xe1gio probat\xf3rio?","Estabilidade, ap\xf3s avalia\xe7\xe3o de desempenho.")
A.cbA=x([A.deM,A.dcF,A.dgR,A.dgE],y.j)
A.dmb=new B.cu("administrativo",9,"Nomea\xe7\xe3o para cargo efetivo e em comiss\xe3o","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-9.mp3",A.cbA,"Nomea\xe7\xe3o efetiva vem de concurso; nomea\xe7\xe3o em comiss\xe3o \xe9 cargo de confian\xe7a, livre nomea\xe7\xe3o e exonera\xe7\xe3o.")
A.dhZ=new E.aq("A nomea\xe7\xe3o para cargo efetivo depende de qu\xea?","De pr\xe9via habilita\xe7\xe3o em concurso p\xfablico de provas ou de provas e t\xedtulos.")
A.dgk=new E.aq("Qual \xe9 a validade do concurso?","At\xe9 dois anos, prorrog\xe1vel uma \xfanica vez por igual per\xedodo.")
A.ddi=new E.aq("Pode abrir novo concurso com aprovados aguardando?","N\xe3o, enquanto houver aprovado em concurso anterior com validade n\xe3o expirada.")
A.ddD=new E.aq("Qual \xe9 a reserva de vagas para pessoas com defici\xeancia?","At\xe9 vinte por cento das vagas oferecidas no edital.")
A.c5z=x([A.dhZ,A.dgk,A.ddi,A.ddD],y.j)
A.dmn=new B.cu("administrativo",10,"Concurso p\xfablico, validade e reserva de vagas","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/lei-8112/artigo-10.mp3",A.c5z,"Cargo efetivo exige concurso, respeitando classifica\xe7\xe3o, validade de at\xe9 dois anos prorrog\xe1vel uma vez e reserva de vagas.")
A.diO=new E.aq("Qual \xe9 a regra central do artigo primeiro?","O processo civil segue a Constitui\xe7\xe3o e o C\xf3digo.")
A.dik=new E.aq("O que significa ordenar e disciplinar o processo?","As etapas e os atos do processo devem respeitar direitos fundamentais.")
A.dgl=new E.aq("Como o juiz deve interpretar uma regra com mais de uma leitura poss\xedvel?","Quando uma regra admite mais de uma leitura, vale a leitura compat\xedvel com a Constitui\xe7\xe3o.")
A.dha=new E.aq("Qual exemplo mostra essa prote\xe7\xe3o na pr\xe1tica?","Uma cobran\xe7a n\xe3o pode atropelar o direito de defesa de quem \xe9 cobrado.")
A.cNn=x([A.diO,A.dik,A.dgl,A.dha],y.j)
A.dmg=new B.cu("processo-civil",1,"A Constitui\xe7\xe3o manda no processo civil","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-1.mp3",A.cNn,"O artigo primeiro manda organizar, disciplinar e interpretar o processo civil conforme os valores e as normas fundamentais da Constitui\xe7\xe3o, sem abandonar as regras do pr\xf3prio C\xf3digo de Processo Civil.")
A.deH=new E.aq("Quem come\xe7a o processo civil?","Quem tem interesse provoca o Judici\xe1rio.")
A.des=new E.aq("Quem faz o processo andar depois do in\xedcio?","Depois do in\xedcio, o juiz faz o processo caminhar.")
A.dhh=new E.aq("Existem exce\xe7\xf5es a essa regra?","A lei pode prever situa\xe7\xf5es diferentes.")
A.dcE=new E.aq("Como isso aparece em uma cobran\xe7a de aluguel?","A pessoa entra com a a\xe7\xe3o e o juiz determina os atos seguintes.")
A.csb=x([A.deH,A.des,A.dhh,A.dcE],y.j)
A.dlD=new B.cu("processo-civil",2,"Quem come\xe7a o processo e quem faz ele andar","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-2.mp3",A.csb,"O processo civil come\xe7a por iniciativa da parte interessada e depois se desenvolve por impulso oficial, salvo as exce\xe7\xf5es previstas em lei.")
A.dgM=new E.aq("Amea\xe7a ou les\xe3o a direito pode ficar fora do Judici\xe1rio?","Amea\xe7a ou les\xe3o a direito pode ser levada ao juiz.")
A.ddY=new E.aq("A arbitragem \xe9 permitida?","\xc9 permitida na forma da lei.")
A.dhW=new E.aq("O Estado deve promover solu\xe7\xe3o consensual?","O Estado deve promov\xea-la sempre que poss\xedvel.")
A.dfD=new E.aq("Quem deve estimular concilia\xe7\xe3o e media\xe7\xe3o?","Ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico.")
A.cB3=x([A.dgM,A.ddY,A.dhW,A.dfD],y.j)
A.dmv=new B.cu("processo-civil",3,"Nenhum direito fica sem porta no Judici\xe1rio","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-3.mp3",A.cB3,"Amea\xe7a ou les\xe3o a direito n\xe3o pode ser exclu\xedda da aprecia\xe7\xe3o do Judici\xe1rio, e o artigo tamb\xe9m estimula arbitragem, concilia\xe7\xe3o, media\xe7\xe3o e outros meios consensuais.")
A.dcS=new E.aq("O que \xe9 prazo razo\xe1vel no processo?","O processo n\xe3o pode demorar sem justificativa.")
A.ddp=new E.aq("O que significa solu\xe7\xe3o integral do m\xe9rito?","O juiz deve enfrentar o m\xe9rito do conflito.")
A.dhK=new E.aq("O que \xe9 atividade satisfativa?","O resultado precisa produzir efeito pr\xe1tico.")
A.dgO=new E.aq("Qual exemplo mostra resultado de verdade?","Ganhar a cobran\xe7a e conseguir receber o valor.")
A.c3L=x([A.dcS,A.ddp,A.dhK,A.dgO],y.j)
A.dm9=new B.cu("processo-civil",4,"Decis\xe3o em prazo razo\xe1vel e resultado de verdade","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-4.mp3",A.c3L,"As partes t\xeam direito a obter, em prazo razo\xe1vel, a solu\xe7\xe3o integral do m\xe9rito, incluindo a atividade que torna o resultado efetivo na vida real.")
A.dcR=new E.aq("Quem deve agir com boa f\xe9 no processo?","Todos que participam do processo.")
A.dhz=new E.aq("O que significa boa f\xe9 aqui?","Lealdade, honestidade e coer\xeancia.")
A.dda=new E.aq("O que a boa f\xe9 pro\xedbe?","Mentira, manobra desleal e abuso de direito processual.")
A.de2=new E.aq("Qual exemplo fere a boa f\xe9?","N\xe3o esconder documento decisivo nem inventar fato.")
A.cE2=x([A.dcR,A.dhz,A.dda,A.de2],y.j)
A.dmf=new B.cu("processo-civil",5,"Boa f\xe9 para todo mundo no processo","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-5.mp3",A.cE2,"Toda pessoa que participa do processo, de qualquer forma, deve se comportar de acordo com a boa f\xe9, com lealdade, honestidade e respeito \xe0s regras.")
A.dit=new E.aq("Quem tem dever de cooperar no processo?","Vale para todos os sujeitos do processo.")
A.dd0=new E.aq("Qual \xe9 o objetivo da coopera\xe7\xe3o?","Decis\xe3o de m\xe9rito justa e efetiva.")
A.dhV=new E.aq("A coopera\xe7\xe3o ajuda no tempo do processo?","A coopera\xe7\xe3o tamb\xe9m ajuda no prazo razo\xe1vel.")
A.diJ=new E.aq("Como cooperar na pr\xe1tica?","Entregar documentos e esclarecer pontos confusos.")
A.cBF=x([A.dit,A.dd0,A.dhV,A.diJ],y.j)
A.dlR=new B.cu("processo-civil",6,"Coopera\xe7\xe3o para uma decis\xe3o justa e efetiva","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-6.mp3",A.cBF,"Todos os sujeitos do processo devem cooperar entre si para obter, em tempo razo\xe1vel, uma decis\xe3o de m\xe9rito justa e efetiva.")
A.dhO=new E.aq("O que \xe9 paridade de tratamento?","Tratamento equilibrado entre as partes.")
A.ddG=new E.aq("Em quais pontos a paridade deve valer?","Direitos, defesa, \xf4nus, deveres e san\xe7\xf5es.")
A.dhj=new E.aq("O que \xe9 contradit\xf3rio efetivo?","Chance real de falar e influenciar a decis\xe3o.")
A.dfj=new E.aq("Qual \xe9 o papel do juiz nessa garantia?","Zelar para que o equil\xedbrio aconte\xe7a.")
A.c2Y=x([A.dhO,A.ddG,A.dhj,A.dfj],y.j)
A.dm7=new B.cu("processo-civil",7,"Tratamento igual para os dois lados","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-7.mp3",A.c2Y,"As partes t\xeam paridade de tratamento em direitos, defesa, \xf4nus, deveres e san\xe7\xf5es, e o juiz deve zelar pelo contradit\xf3rio efetivo.")
A.ddP=new E.aq("O que s\xe3o fins sociais na decis\xe3o judicial?","A decis\xe3o deve servir \xe0 sociedade.")
A.deU=new E.aq("Por que o bem comum importa?","O interesse coletivo entra na aplica\xe7\xe3o da lei.")
A.dgu=new E.aq("Como a dignidade humana deve ser tratada?","Deve ser resguardada e promovida.")
A.deZ=new E.aq("Quais crit\xe9rios o juiz deve observar?","Proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.")
A.cdS=x([A.ddP,A.deU,A.dgu,A.deZ],y.j)
A.dm_=new B.cu("processo-civil",8,"O juiz decide olhando para a sociedade e para a dignidade","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-8.mp3",A.cdS,"Ao aplicar o ordenamento jur\xeddico, o juiz deve atender aos fins sociais e ao bem comum, proteger a dignidade humana e observar proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.")
A.de1=new E.aq("Qual \xe9 a regra geral sobre ouvir a parte?","Ouvir antes de decidir contra algu\xe9m.")
A.dhR=new E.aq("Qual \xe9 a exce\xe7\xe3o de urg\xeancia?","Tutela provis\xf3ria de urg\xeancia.")
A.ddT=new E.aq("Quais hip\xf3teses de tutela da evid\xeancia s\xe3o exce\xe7\xe3o?","Hip\xf3teses dos incisos dois e tr\xeas do artigo trezentos e onze.")
A.dgP=new E.aq("Qual \xe9 a outra exce\xe7\xe3o prevista?","Decis\xe3o prevista no artigo setecentos e um.")
A.c6n=x([A.de1,A.dhR,A.ddT,A.dgP],y.j)
A.dmm=new B.cu("processo-civil",9,"Ningu\xe9m perde sem ser ouvido antes","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-9.mp3",A.c6n,"Em regra, n\xe3o se profere decis\xe3o contra uma parte sem que ela seja previamente ouvida, com exce\xe7\xf5es legais para tutela de urg\xeancia, certas hip\xf3teses de tutela da evid\xeancia e a decis\xe3o do artigo setecentos e um.")
A.deN=new E.aq("O que o artigo d\xe9cimo pro\xedbe?","Decis\xe3o surpresa sobre o fundamento.")
A.dg_=new E.aq("A regra vale em quais graus de jurisdi\xe7\xe3o?","Primeira inst\xe2ncia e tribunais.")
A.dgn=new E.aq("Vale mesmo em mat\xe9ria de of\xedcio?","A parte deve poder se manifestar.")
A.dg5=new E.aq("Qual exemplo mostra a regra funcionando?","Juiz percebe prescri\xe7\xe3o e abre prazo para debate.")
A.cxr=x([A.deN,A.dg_,A.dgn,A.dg5],y.j)
A.dlu=new B.cu("processo-civil",10,"Nada de decis\xe3o surpresa sobre o fundamento","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-civil/artigo-10.mp3",A.cxr,"O juiz n\xe3o pode decidir com base em fundamento sobre o qual as partes n\xe3o tiveram oportunidade de se manifestar, mesmo em mat\xe9ria que ele deva conhecer de of\xedcio.")
A.dfg=new E.aq("Qual \xe9 a regra geral do artigo primeiro?","O C\xf3digo vale em todo o territ\xf3rio brasileiro.")
A.dhM=new E.aq("Quais tratados e regras s\xe3o ressalvados?","Tratados e regras de direito internacional.")
A.deR=new E.aq("O que s\xe3o as prerrogativas constitucionais citadas?","Presidente, ministros e ministros do Supremo em situa\xe7\xf5es constitucionais.")
A.dd6=new E.aq("Quais processos especiais o texto menciona?","Processos da Justi\xe7a Militar e hip\xf3teses especiais do texto.")
A.cNa=x([A.dfg,A.dhM,A.deR,A.dd6],y.j)
A.dlr=new B.cu("processo-penal",1,"Onde vale o C\xf3digo de Processo Penal","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-1.mp3",A.cNa,"O processo penal \xe9 regido pelo C\xf3digo de Processo Penal em todo o territ\xf3rio brasileiro, com ressalvas para tratados, prerrogativas constitucionais, Justi\xe7a Militar e processos especiais indicados no texto.")
A.dds=new E.aq("Quando a lei processual penal nova come\xe7a a valer?","A lei processual nova vale desde logo.")
A.dd8=new E.aq("Os atos feitos sob a lei anterior continuam v\xe1lidos?","Continuam v\xe1lidos se foram feitos sob a lei antiga.")
A.deq=new E.aq("Qual \xe9 a ideia central do artigo?","N\xe3o refazer o passado s\xf3 porque a regra mudou.")
A.ddn=new E.aq("Como isso aparece em uma audi\xeancia futura?","Nova regra de audi\xeancia vale para audi\xeancias futuras.")
A.c5L=x([A.dds,A.dd8,A.deq,A.ddn],y.j)
A.dlS=new B.cu("processo-penal",2,"Lei processual nova vale desde logo","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-2.mp3",A.c5L,"A lei processual penal se aplica desde logo aos atos futuros, sem prejudicar a validade dos atos j\xe1 realizados sob a lei anterior.")
A.dcw=new E.aq("O que \xe9 interpreta\xe7\xe3o extensiva?","Ampliar o alcance da regra dentro do seu sentido.")
A.dfa=new E.aq("O que \xe9 aplica\xe7\xe3o anal\xf3gica?","Aplicar solu\xe7\xe3o de caso parecido a situa\xe7\xe3o sem regra pr\xf3pria.")
A.dfi=new E.aq("Para que servem os princ\xedpios gerais de direito?","Ajudam a completar o sistema jur\xeddico.")
A.ddq=new E.aq("Qual \xe9 o limite dessas ferramentas?","N\xe3o criar crime nem pena por analogia prejudicial.")
A.cjB=x([A.dcw,A.dfa,A.dfi,A.ddq],y.j)
A.dmJ=new B.cu("processo-penal",3,"Quando a lei processual n\xe3o traz a resposta pronta","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-3.mp3",A.cjB,"A lei processual penal admite interpreta\xe7\xe3o extensiva, aplica\xe7\xe3o anal\xf3gica e suplemento dos princ\xedpios gerais de direito para preencher lacunas e resolver d\xfavidas.")
A.dh9=new E.aq("Quem exerce a pol\xedcia judici\xe1ria?","Autoridades policiais em suas circunscri\xe7\xf5es.")
A.dfS=new E.aq("Qual \xe9 a finalidade da pol\xedcia judici\xe1ria?","Apurar infra\xe7\xf5es penais e autoria.")
A.dhp=new E.aq("O que \xe9 circunscri\xe7\xe3o?","\xc1rea territorial de atua\xe7\xe3o da autoridade.")
A.dgd=new E.aq("Autoridades administrativas podem ter fun\xe7\xe3o semelhante?","Autoridades administrativas podem ter fun\xe7\xe3o semelhante por lei.")
A.cFu=x([A.dh9,A.dfS,A.dhp,A.dgd],y.j)
A.dlv=new B.cu("processo-penal",4,"Pol\xedcia judici\xe1ria apura o fato e a autoria","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-4.mp3",A.cFu,"A pol\xedcia judici\xe1ria \xe9 exercida pelas autoridades policiais em suas circunscri\xe7\xf5es e tem por fim apurar infra\xe7\xf5es penais e sua autoria, sem excluir autoridades administrativas com a mesma fun\xe7\xe3o por lei.")
A.deF=new E.aq("Quando o inqu\xe9rito come\xe7a de of\xedcio?","A pr\xf3pria autoridade policial inicia nos crimes de a\xe7\xe3o p\xfablica.")
A.ddc=new E.aq("Quem pode requisitar ou requerer o inqu\xe9rito?","Juiz, Minist\xe9rio P\xfablico, ofendido ou representante.")
A.deo=new E.aq("Sem representa\xe7\xe3o, o inqu\xe9rito pode come\xe7ar?","Sem ela, certos inqu\xe9ritos n\xe3o come\xe7am.")
A.dde=new E.aq("Como fica o crime de a\xe7\xe3o privada?","S\xf3 a requerimento de quem pode intent\xe1-la.")
A.cdR=x([A.deF,A.ddc,A.deo,A.dde],y.j)
A.dlQ=new B.cu("processo-penal",5,"Como o inqu\xe9rito policial come\xe7a","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-5.mp3",A.cdR,"Nos crimes de a\xe7\xe3o p\xfablica, o inqu\xe9rito pode come\xe7ar de of\xedcio, por requisi\xe7\xe3o judicial ou do Minist\xe9rio P\xfablico, ou a requerimento do ofendido ou de seu representante, com regras especiais para representa\xe7\xe3o e a\xe7\xe3o privada.")
A.diN=new E.aq("O que fazer com o local do fato?","Preservar estado e conserva\xe7\xe3o at\xe9 os peritos.")
A.deB=new E.aq("Como tratar objetos e provas?","Apreender objetos e colher elementos de esclarecimento.")
A.df8=new E.aq("Quem deve ser ouvido no in\xedcio?","Ouvir ofendido e indiciado com as garantias aplic\xe1veis.")
A.did=new E.aq("O que mais deve ser apurado sobre o indiciado e seus filhos?","Antecedentes, vida pregressa e informa\xe7\xf5es sobre filhos da pessoa presa.")
A.cq6=x([A.diN,A.deB,A.df8,A.did],y.j)
A.dm1=new B.cu("processo-penal",6,"Primeiros cuidados da pol\xedcia ao saber do crime","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-6.mp3",A.cq6,"Ao saber da infra\xe7\xe3o penal, a autoridade policial deve preservar o local, apreender objetos ligados ao fato ap\xf3s libera\xe7\xe3o pericial, colher provas, ouvir envolvidos e adotar as demais provid\xeancias listadas no artigo.")
A.ddH=new E.aq("Para que serve a reprodu\xe7\xe3o simulada?","Testar se o fato poderia ocorrer daquele modo.")
A.dd4=new E.aq("Quem pode realiz\xe1-la?","A autoridade policial.")
A.diG=new E.aq("Qual \xe9 o limite expresso no artigo?","N\xe3o contrariar moralidade nem ordem p\xfablica.")
A.dd5=new E.aq("Qual exemplo mostra sua utilidade?","Simular trajeto, tempo e campo de vis\xe3o.")
A.cBx=x([A.ddH,A.dd4,A.diG,A.dd5],y.j)
A.dld=new B.cu("processo-penal",7,"Reprodu\xe7\xe3o simulada dos fatos","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-7.mp3",A.cBx,"Para verificar se a infra\xe7\xe3o poderia ter sido praticada de determinado modo, a autoridade policial pode fazer a reprodu\xe7\xe3o simulada dos fatos, desde que n\xe3o contrarie a moralidade ou a ordem p\xfablica.")
A.dia=new E.aq("Qual \xe9 a situa\xe7\xe3o tratada no artigo oitavo?","Pris\xe3o em flagrante.")
A.div=new E.aq("O que o artigo manda observar?","Observar o cap\xedtulo espec\xedfico do C\xf3digo.")
A.dgz=new E.aq("Para que servem essas regras pr\xf3prias?","Aplicar hip\xf3teses, formalidades e garantias pr\xf3prias.")
A.dg6=new E.aq("Como isso aparece em uma deten\xe7\xe3o ap\xf3s furto?","Pessoa detida logo ap\xf3s o fato \xe9 levada \xe0 autoridade policial.")
A.bZj=x([A.dia,A.div,A.dgz,A.dg6],y.j)
A.dmh=new B.cu("processo-penal",8,"Pris\xe3o em flagrante segue regras pr\xf3prias","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-8.mp3",A.bZj,"Havendo pris\xe3o em flagrante, deve ser observado o cap\xedtulo do C\xf3digo que trata especificamente dessa pris\xe3o, com suas hip\xf3teses, formalidades e garantias.")
A.dgD=new E.aq("Como as pe\xe7as do inqu\xe9rito devem ficar?","As pe\xe7as do inqu\xe9rito ficam reunidas.")
A.dhG=new E.aq("Por que reduzir os atos a escrito?","Registro formal dos atos.")
A.ddf=new E.aq("Para que serve a rubrica da autoridade?","A autoridade rubrica as pe\xe7as datilografadas.")
A.dgj=new E.aq("Qual \xe9 a finalidade dessa organiza\xe7\xe3o?","Organiza\xe7\xe3o, controle e confiabilidade.")
A.cN7=x([A.dgD,A.dhG,A.ddf,A.dgj],y.j)
A.dmI=new B.cu("processo-penal",9,"Inqu\xe9rito organizado em um s\xf3 processado","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-9.mp3",A.cN7,"Todas as pe\xe7as do inqu\xe9rito policial devem ficar reunidas em um s\xf3 processado, reduzidas a escrito ou datilografadas e, nesse caso, rubricadas pela autoridade.")
A.dcY=new E.aq("Qual \xe9 o prazo do inqu\xe9rito com indiciado preso?","Prazo de dez dias.")
A.df3=new E.aq("Qual \xe9 o prazo com indiciado solto?","Prazo de trinta dias, com ou sem fian\xe7a.")
A.ddF=new E.aq("O que acontece no relat\xf3rio final?","A autoridade relata o apurado e envia ao juiz.")
A.dd2=new E.aq("E se o fato for dif\xedcil e o indiciado estiver solto?","Com indiciado solto, pode pedir devolu\xe7\xe3o para novas dilig\xeancias.")
A.cBQ=x([A.dcY,A.df3,A.ddF,A.dd2],y.j)
A.dlY=new B.cu("processo-penal",10,"Prazos para terminar o inqu\xe9rito","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-processo-penal/artigo-10.mp3",A.cBQ,"O inqu\xe9rito deve terminar em dez dias se o indiciado estiver preso em flagrante ou preventivamente, e em trinta dias se estiver solto, com relat\xf3rio final e possibilidade de novas dilig\xeancias quando o fato for dif\xedcil e o indiciado estiver solto.")
A.dd_=new E.aq("Para que serve a CLT?","Re\xfane as regras das rela\xe7\xf5es individuais e coletivas de trabalho.")
A.dib=new E.aq("Rela\xe7\xf5es individuais s\xe3o o qu\xea?","As rela\xe7\xf5es entre um empregado e o seu empregador.")
A.deT=new E.aq("Rela\xe7\xf5es coletivas envolvem quem?","Grupos, como sindicatos e categorias de trabalhadores.")
A.ddg=new E.aq("Onde procurar a regra do trabalho?","Primeiro na CLT, o conjunto central dessas normas.")
A.cHc=x([A.dd_,A.dib,A.deT,A.ddg],y.j)
A.dmD=new B.cu("trabalho",1,"O que \xe9 a CLT","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-1.mp3",A.cHc,"A CLT concentra as regras do trabalho no Brasil, para o empregado sozinho e para os trabalhadores em grupo.")
A.dh3=new E.aq("Quem \xe9 empregador?","A empresa que assume os riscos, admite, assalaria e dirige o trabalho pessoal.")
A.dgg=new E.aq("Quem arca com o preju\xedzo do neg\xf3cio?","A empresa, nunca o empregado.")
A.deY=new E.aq("Quem se equipara a empregador?","Profissionais liberais e entidades sem fins lucrativos que contratam empregados.")
A.dcz=new E.aq("Mesmos s\xf3cios formam grupo de empresas?","N\xe3o sozinho. \xc9 preciso interesse integrado, comunh\xe3o de interesses e atua\xe7\xe3o conjunta.")
A.cGb=x([A.dh3,A.dgg,A.deY,A.dcz],y.j)
A.dlF=new B.cu("trabalho",2,"Quem \xe9 o empregador","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-2.mp3",A.cGb,"Empregador \xe9 quem assume o risco, contrata, paga e comanda o trabalho.")
A.ddr=new E.aq("Quem \xe9 empregado?","Pessoa f\xedsica que presta servi\xe7o n\xe3o eventual, sob depend\xeancia e mediante sal\xe1rio.")
A.dcx=new E.aq("Empresa pode ser empregada?","N\xe3o. Empregado \xe9 sempre pessoa f\xedsica.")
A.dgv=new E.aq("O que \xe9 servi\xe7o n\xe3o eventual?","Trabalho cont\xednuo e regular, n\xe3o um bico isolado.")
A.dfP=new E.aq("Trabalho manual vale menos?","N\xe3o. N\xe3o h\xe1 distin\xe7\xe3o entre trabalho intelectual, t\xe9cnico ou manual.")
A.cdV=x([A.ddr,A.dcx,A.dgv,A.dfP],y.j)
A.dlU=new B.cu("trabalho",3,"Quem \xe9 o empregado","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-3.mp3",A.cdV,"Empregado \xe9 pessoa f\xedsica, com trabalho cont\xednuo, subordina\xe7\xe3o e sal\xe1rio.")
A.ddh=new E.aq("O que conta como servi\xe7o efetivo?","O per\xedodo \xe0 disposi\xe7\xe3o do empregador, executando ou aguardando ordens.")
A.dew=new E.aq("Esperar ordem conta?","Sim, porque o empregado n\xe3o est\xe1 livre nesse tempo.")
A.dh0=new E.aq("Existe exce\xe7\xe3o?","Sim, quando regra especial disser expressamente o contr\xe1rio.")
A.dic=new E.aq("A empresa pode decidir sozinha?","N\xe3o. \xc9 preciso disposi\xe7\xe3o expressa na lei.")
A.cgP=x([A.ddh,A.dew,A.dh0,A.dic],y.j)
A.dlW=new B.cu("trabalho",4,"Tempo de servi\xe7o efetivo","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-4.mp3",A.cgP,"Tempo \xe0 disposi\xe7\xe3o do empregador \xe9 tempo de servi\xe7o, mesmo aguardando ordens.")
A.dhs=new E.aq("Trabalho de igual valor pede o qu\xea?","Sal\xe1rio igual, sem distin\xe7\xe3o de sexo.")
A.dgJ=new E.aq("O que define o sal\xe1rio?","O valor do trabalho, e n\xe3o quem o realiza.")
A.dhn=new E.aq("Igual valor \xe9 s\xf3 cargo id\xeantico?","N\xe3o. Olha-se a realidade do trabalho, a responsabilidade e a entrega.")
A.dfb=new E.aq("Diferen\xe7a sem justificativa vale?","N\xe3o. Deve ser corrigida, com cobran\xe7a dos atrasados.")
A.cK5=x([A.dhs,A.dgJ,A.dhn,A.dfb],y.j)
A.dlH=new B.cu("trabalho",5,"Sal\xe1rio igual para trabalho igual","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-5.mp3",A.cK5,"Sal\xe1rio se mede pelo valor do trabalho, nunca pelo sexo de quem trabalha.")
A.di7=new E.aq("Trabalhar em casa muda os direitos?","N\xe3o, havendo rela\xe7\xe3o de emprego os direitos s\xe3o os mesmos.")
A.deV=new E.aq("O que define o emprego?","Trabalho cont\xednuo, subordina\xe7\xe3o e sal\xe1rio, e n\xe3o o endere\xe7o.")
A.ddV=new E.aq("Ordem por aplicativo conta?","Sim. Meios telem\xe1ticos equivalem ao comando pessoal e direto.")
A.dgm=new E.aq("Controle por sistema \xe9 subordina\xe7\xe3o?","Sim, do mesmo jeito que o chefe presente na sala.")
A.bXk=x([A.di7,A.deV,A.ddV,A.dgm],y.j)
A.dlO=new B.cu("trabalho",6,"Trabalho em casa","2 min 26 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-6.mp3",A.bXk,"O lugar do trabalho n\xe3o muda o direito. Em casa ou na empresa, o v\xednculo \xe9 o mesmo.")
A.diA=new E.aq("A CLT vale para todos?","N\xe3o. Dom\xe9sticos, rurais e funcion\xe1rios p\xfablicos ficam fora, em regra.")
A.de_=new E.aq("Quem \xe9 empregado dom\xe9stico?","Quem presta servi\xe7o n\xe3o econ\xf4mico a pessoa ou fam\xedlia, na resid\xeancia.")
A.dhq=new E.aq("Quem \xe9 trabalhador rural?","Quem exerce fun\xe7\xe3o ligada \xe0 agricultura e \xe0 pecu\xe1ria, sem car\xe1ter industrial ou comercial.")
A.dft=new E.aq("Esses grupos est\xe3o desprotegidos?","N\xe3o. Seguem leis e regimes pr\xf3prios.")
A.cq5=x([A.diA,A.de_,A.dhq,A.dft],y.j)
A.dm3=new B.cu("trabalho",7,"Quem fica fora da CLT","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-7.mp3",A.cq5,"Dom\xe9sticos, rurais e servidores p\xfablicos t\xeam regimes pr\xf3prios, fora da CLT.")
A.dgt=new E.aq("Sem regra para o caso, decide como?","Por jurisprud\xeancia, analogia, equidade, princ\xedpios, usos e costumes e direito comparado.")
A.deW=new E.aq("O que \xe9 jurisprud\xeancia?","O conjunto de decis\xf5es dos tribunais em casos parecidos.")
A.dij=new E.aq("O que \xe9 analogia?","Aplicar ao caso novo a solu\xe7\xe3o de caso semelhante j\xe1 regulado.")
A.dfV=new E.aq("Qual \xe9 o limite da decis\xe3o?","Nenhum interesse particular ou de classe prevalece sobre o interesse p\xfablico.")
A.coA=x([A.dgt,A.deW,A.dij,A.dfV],y.j)
A.dmE=new B.cu("trabalho",8,"Quando falta regra na lei","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-8.mp3",A.coA,"Faltando lei, o juiz usa decis\xf5es anteriores, semelhan\xe7as, equidade e princ\xedpios, protegendo o interesse p\xfablico.")
A.dhi=new E.aq("Acordo para fugir da CLT vale?","N\xe3o. \xc9 nulo de pleno direito.")
A.ded=new E.aq("Quais atos s\xe3o nulos?","Os praticados para desvirtuar, impedir ou fraudar a CLT.")
A.dhD=new E.aq("Nulo de pleno direito significa o qu\xea?","N\xe3o vale, como se nunca tivesse existido, de forma autom\xe1tica.")
A.dfL=new E.aq("O que vence, papel ou realidade?","A realidade dos fatos da rela\xe7\xe3o de trabalho.")
A.ct0=x([A.dhi,A.ded,A.dhD,A.dfL],y.j)
A.dmN=new B.cu("trabalho",9,"Fraude \xe0 CLT \xe9 nula","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-9.mp3",A.ct0,"Truque para fugir da CLT n\xe3o vale. A realidade do trabalho fala mais alto que o papel.")
A.ddL=new E.aq("Empresa mudou de dono, e os direitos?","Continuam. Altera\xe7\xe3o na estrutura jur\xeddica n\xe3o afeta direitos adquiridos.")
A.dcP=new E.aq("O que \xe9 estrutura jur\xeddica?","A forma legal da empresa, s\xf3cios, tipo de sociedade e nome registrado.")
A.deX=new E.aq("O tempo de servi\xe7o zera?","N\xe3o. O contrato continua e o tempo segue contando.")
A.dgI=new E.aq("Quem assume as obriga\xe7\xf5es?","O novo respons\xe1vel pela empresa.")
A.czP=x([A.ddL,A.dcP,A.deX,A.dgI],y.j)
A.dlh=new B.cu("trabalho",10,"Mudan\xe7a na empresa","2 min 21 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/clt/artigo-10.mp3",A.czP,"A empresa pode mudar de dono e de forma. Os direitos j\xe1 adquiridos n\xe3o mudam junto.")
A.ddW=new E.aq("Para que serve o CTN?","Regula o sistema tribut\xe1rio e traz as normas gerais do direito tribut\xe1rio.")
A.dgF=new E.aq("Vale para quais entes?","Uni\xe3o, estados, Distrito Federal e munic\xedpios.")
A.dg4=new E.aq("O CTN cria cada imposto?","N\xe3o. Ele traz as regras gerais de funcionamento do sistema.")
A.ddu=new E.aq("Qual \xe9 o fundamento dele?","A Constitui\xe7\xe3o Federal.")
A.ciS=x([A.ddW,A.dgF,A.dg4,A.ddu],y.j)
A.dma=new B.cu("tributario",1,"Para que serve o CTN","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-1.mp3",A.ciS,"O CTN \xe9 a lei geral que organiza o sistema tribut\xe1rio brasileiro para todos os entes.")
A.dh_=new E.aq("O que rege o sistema tribut\xe1rio?","Constitui\xe7\xe3o, leis complementares, resolu\xe7\xf5es do Senado e leis de cada ente.")
A.dgK=new E.aq("Quem desenha o mapa dos tributos?","A Constitui\xe7\xe3o, definindo a compet\xeancia de cada ente.")
A.dil=new E.aq("Cada ente legisla onde?","S\xf3 dentro dos limites da sua compet\xeancia.")
A.dff=new E.aq("Munic\xedpio pode criar imposto estadual?","N\xe3o. Seria invas\xe3o de compet\xeancia e cobran\xe7a inv\xe1lida.")
A.cAT=x([A.dh_,A.dgK,A.dil,A.dff],y.j)
A.dmA=new B.cu("tributario",2,"As regras do sistema tribut\xe1rio","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-2.mp3",A.cAT,"O sistema tribut\xe1rio \xe9 uma pir\xe2mide de regras, com a Constitui\xe7\xe3o no topo.")
A.dfc=new E.aq("O que \xe9 tributo?","Presta\xe7\xe3o pecuni\xe1ria compuls\xf3ria, criada por lei, que n\xe3o \xe9 san\xe7\xe3o de ato il\xedcito.")
A.de8=new E.aq("Compuls\xf3ria significa o qu\xea?","Obrigat\xf3ria. N\xe3o \xe9 escolha nem doa\xe7\xe3o.")
A.dgH=new E.aq("Multa \xe9 tributo?","N\xe3o. Multa \xe9 puni\xe7\xe3o por infra\xe7\xe3o.")
A.dfI=new E.aq("Como o tributo \xe9 cobrado?","Por atividade administrativa plenamente vinculada \xe0 lei.")
A.c6S=x([A.dfc,A.de8,A.dgH,A.dfI],y.j)
A.dlC=new B.cu("tributario",3,"O que \xe9 tributo","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-3.mp3",A.c6S,"Tributo \xe9 pagamento obrigat\xf3rio em dinheiro, criado por lei, sem ser castigo.")
A.dfN=new E.aq("O que define a natureza do tributo?","O fato gerador da respectiva obriga\xe7\xe3o.")
A.deg=new E.aq("O nome dado pela lei importa?","N\xe3o. Denomina\xe7\xe3o e caracter\xedsticas formais s\xe3o irrelevantes.")
A.dhe=new E.aq("O destino do dinheiro importa?","N\xe3o. A destina\xe7\xe3o da arrecada\xe7\xe3o tamb\xe9m \xe9 irrelevante.")
A.dfs=new E.aq("O que \xe9 fato gerador?","O acontecimento que faz nascer a obriga\xe7\xe3o de pagar.")
A.cC1=x([A.dfN,A.deg,A.dhe,A.dfs],y.j)
A.dm6=new B.cu("tributario",4,"Natureza do tributo e fato gerador","2 min 19 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-4.mp3",A.cC1,"Em tributo, o nome n\xe3o manda. Quem revela a natureza da cobran\xe7a \xe9 o fato gerador.")
A.dgG=new E.aq("Quais s\xe3o as esp\xe9cies de tributo?","Impostos, taxas e contribui\xe7\xf5es de melhoria.")
A.dgT=new E.aq("Imposto exige servi\xe7o em troca?","N\xe3o. Ele financia a m\xe1quina p\xfablica como um todo.")
A.dg3=new E.aq("Taxa \xe9 cobrada por qu\xea?","Por servi\xe7o p\xfablico espec\xedfico ou pelo exerc\xedcio do poder de pol\xedcia.")
A.dga=new E.aq("Contribui\xe7\xe3o de melhoria cobra de quem?","De quem teve o im\xf3vel valorizado por obra p\xfablica.")
A.cry=x([A.dgG,A.dgT,A.dg3,A.dga],y.j)
A.dmi=new B.cu("tributario",5,"Impostos, taxas e contribui\xe7\xf5es de melhoria","2 min 18 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-5.mp3",A.cry,"Imposto financia tudo, taxa paga servi\xe7o ou fiscaliza\xe7\xe3o e contribui\xe7\xe3o de melhoria cobra do valorizado pela obra.")
A.dcu=new E.aq("Compet\xeancia tribut\xe1ria inclui o qu\xea?","A compet\xeancia legislativa plena sobre o tributo atribu\xeddo.")
A.dih=new E.aq("Plena significa ilimitada?","N\xe3o. Valem os limites da Constitui\xe7\xe3o e das normas gerais.")
A.df_=new E.aq("O ente precisa de autoriza\xe7\xe3o de outro?","N\xe3o. Dentro do seu campo, legisla por inteiro.")
A.dht=new E.aq("Quais leis limitam estados e munic\xedpios?","Constitui\xe7\xf5es estaduais, leis org\xe2nicas e o pr\xf3prio CTN.")
A.cEm=x([A.dcu,A.dih,A.df_,A.dht],y.j)
A.dlZ=new B.cu("tributario",6,"Compet\xeancia tribut\xe1ria plena","2 min 30 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-6.mp3",A.cEm,"Quem tem compet\xeancia legisla por completo sobre o seu tributo, dentro da moldura constitucional.")
A.dhN=new E.aq("Pode delegar o poder de criar tributo?","N\xe3o. A compet\xeancia tribut\xe1ria \xe9 indeleg\xe1vel.")
A.deS=new E.aq("O que pode ser atribu\xeddo a outro ente?","Arrecadar, fiscalizar e executar atos em mat\xe9ria tribut\xe1ria.")
A.de9=new E.aq("A atribui\xe7\xe3o pode ser revogada?","Sim, a qualquer tempo, por ato unilateral de quem a conferiu.")
A.dfl=new E.aq("Banco que recebe guia \xe9 delega\xe7\xe3o?","N\xe3o. \xc9 s\xf3 tarefa operacional de arrecada\xe7\xe3o.")
A.c9q=x([A.dhN,A.deS,A.de9,A.dfl],y.j)
A.dle=new B.cu("tributario",7,"Compet\xeancia n\xe3o se delega","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-7.mp3",A.c9q,"O poder de criar tributo n\xe3o se delega. S\xf3 o trabalho de arrecadar e fiscalizar muda de m\xe3os.")
A.ddm=new E.aq("Ente n\xe3o criou o tributo, outro pode?","N\xe3o. O n\xe3o exerc\xedcio n\xe3o transfere a compet\xeancia.")
A.dhc=new E.aq("A compet\xeancia se perde com o tempo?","N\xe3o. Continua com o ente que a Constitui\xe7\xe3o escolheu.")
A.dgw=new E.aq("Por que essa regra existe?","Para manter o equil\xedbrio da federa\xe7\xe3o e a seguran\xe7a do contribuinte.")
A.dg8=new E.aq("O ente pode criar depois?","Sim, pode exercer a compet\xeancia quando resolver.")
A.cp6=x([A.ddm,A.dhc,A.dgw,A.dg8],y.j)
A.dli=new B.cu("tributario",8,"N\xe3o usar a compet\xeancia","2 min 29 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-8.mp3",A.cp6,"Compet\xeancia tribut\xe1ria n\xe3o se perde por falta de uso e n\xe3o passa para outro ente.")
A.dig=new E.aq("Pode criar tributo sem lei?","N\xe3o. \xc9 vedado instituir ou majorar tributo sem lei.")
A.dfE=new E.aq("Pode cobrar sobre fato passado?","N\xe3o. Fato anterior \xe0 lei n\xe3o pode ser tributado por ela.")
A.dhH=new E.aq("Um ente cobra imposto do outro?","N\xe3o. Vale a imunidade rec\xedproca entre os entes.")
A.df9=new E.aq("Livro e templo pagam imposto?","N\xe3o. H\xe1 imunidade para templos, livros, jornais, peri\xf3dicos e papel de impress\xe3o.")
A.cHu=x([A.dig,A.dfE,A.dhH,A.df9],y.j)
A.dme=new B.cu("tributario",9,"Limites ao poder de tributar","2 min 20 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-9.mp3",A.cHu,"O artigo nove re\xfane as cercas do poder de tributar e protege contribuinte, entes, religi\xe3o, educa\xe7\xe3o e cultura.")
A.dgX=new E.aq("Pode tributar para barrar o tr\xe1fego?","N\xe3o. \xc9 vedado limitar o tr\xe1fego de pessoas ou bens por tributos.")
A.dgC=new E.aq("Vale entre estados e munic\xedpios?","Sim, para tributos interestaduais e intermunicipais.")
A.dd7=new E.aq("Qual \xe9 a exce\xe7\xe3o?","O ped\xe1gio pelo uso de vias conservadas pelo poder p\xfablico.")
A.diK=new E.aq("Por que o ped\xe1gio \xe9 permitido?","Porque paga a conserva\xe7\xe3o da via, e n\xe3o \xe9 barreira de circula\xe7\xe3o.")
A.cim=x([A.dgX,A.dgC,A.dd7,A.diK],y.j)
A.dmt=new B.cu("tributario",10,"Tributo n\xe3o pode barrar a circula\xe7\xe3o","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-tributario-nacional/artigo-10.mp3",A.cim,"Tributo n\xe3o vira barreira entre estados e munic\xedpios. S\xf3 o ped\xe1gio pela via conservada fica fora da proibi\xe7\xe3o.")
A.dfv=new E.aq("O que o artigo primeiro estabelece?","Normas de prote\xe7\xe3o e defesa do consumidor.")
A.dei=new E.aq("Essas normas s\xe3o de que natureza?","De ordem p\xfablica e de interesse social.")
A.dcL=new E.aq("Um contrato pode afastar essa prote\xe7\xe3o?","N\xe3o, a cl\xe1usula que retira direito do c\xf3digo pode ser inv\xe1lida.")
A.dfu=new E.aq("Por que o interesse \xe9 social?","Porque o problema repetido de muitos consumidores vira problema coletivo.")
A.c_o=x([A.dfv,A.dei,A.dcL,A.dfu],y.j)
A.dmy=new B.cu("consumidor",1,"Prote\xe7\xe3o do consumidor \xe9 assunto de todos","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-1.mp3",A.c_o,"O C\xf3digo de Defesa do Consumidor protege quem compra por regra de ordem p\xfablica e de interesse social, que contrato nenhum pode afastar.")
A.dgV=new E.aq("Quem \xe9 consumidor?","Quem adquire ou utiliza produto ou servi\xe7o como destinat\xe1rio final.")
A.ddE=new E.aq("Empresa pode ser consumidora?","Sim, pessoa jur\xeddica tamb\xe9m pode ser consumidora.")
A.diq=new E.aq("Quem usa sem ter comprado \xe9 consumidor?","Sim, a lei fala em adquire ou utiliza.")
A.ddz=new E.aq("A coletividade \xe9 protegida?","Sim, o par\xe1grafo \xfanico equipara a coletividade a consumidor.")
A.cn_=x([A.dgV,A.ddE,A.diq,A.ddz],y.j)
A.dmp=new B.cu("consumidor",2,"Quem \xe9 consumidor","2 min 23 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-2.mp3",A.cn_,"Consumidor \xe9 pessoa f\xedsica, jur\xeddica ou coletividade que adquire ou utiliza produto ou servi\xe7o como destinat\xe1rio final.")
A.ddK=new E.aq("Quem \xe9 fornecedor?","Quem produz, distribui, comercializa produto ou presta servi\xe7o.")
A.ddZ=new E.aq("\xd3rg\xe3o p\xfablico pode ser fornecedor?","Sim, pessoa jur\xeddica p\xfablica tamb\xe9m entra na defini\xe7\xe3o.")
A.dcO=new E.aq("O que \xe9 produto?","Qualquer bem m\xf3vel ou im\xf3vel, material ou imaterial.")
A.dcK=new E.aq("Banco e seguro s\xe3o servi\xe7o?","Sim, inclusive atividades banc\xe1rias, financeiras, de cr\xe9dito e securit\xe1rias.")
A.ccp=x([A.ddK,A.ddZ,A.dcO,A.dcK],y.j)
A.dlT=new B.cu("consumidor",3,"Quem \xe9 fornecedor, produto e servi\xe7o","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-3.mp3",A.ccp,"Fornecedor \xe9 toda a cadeia que produz, importa, distribui, vende ou presta servi\xe7o, e produto e servi\xe7o t\xeam defini\xe7\xe3o ampla.")
A.dhw=new E.aq("Qual \xe9 o objetivo da pol\xedtica nacional?","Atender necessidades do consumidor com dignidade, sa\xfade, seguran\xe7a e harmonia.")
A.dgL=new E.aq("Qual \xe9 o primeiro princ\xedpio?","Reconhecer a vulnerabilidade do consumidor no mercado.")
A.dhg=new E.aq("A lei quer guerra com as empresas?","N\xe3o, quer harmoniza\xe7\xe3o de interesses com prote\xe7\xe3o do lado mais fraco.")
A.dii=new E.aq("Educa\xe7\xe3o do consumidor entra onde?","\xc9 princ\xedpio expresso, junto com informa\xe7\xe3o sobre direitos e deveres.")
A.c0v=x([A.dhw,A.dgL,A.dhg,A.dii],y.j)
A.dmH=new B.cu("consumidor",4,"A pol\xedtica nacional das rela\xe7\xf5es de consumo","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-4.mp3",A.c0v,"A pol\xedtica nacional protege o consumidor vulner\xe1vel com educa\xe7\xe3o, fiscaliza\xe7\xe3o e harmonia entre quem compra e quem vende.")
A.dfA=new E.aq("Quem ajuda o consumidor carente?","A assist\xeancia jur\xeddica integral e gratuita.")
A.dhy=new E.aq("Quem cuida dos casos coletivos?","As promotorias de justi\xe7a de defesa do consumidor.")
A.dgU=new E.aq("Onde resolver conflito de menor valor?","Nos juizados especiais de pequenas causas.")
A.deb=new E.aq("Associa\xe7\xf5es t\xeam papel na lei?","Sim, o poder p\xfablico deve estimular sua cria\xe7\xe3o e desenvolvimento.")
A.cjN=x([A.dfA,A.dhy,A.dgU,A.deb],y.j)
A.dmr=new B.cu("consumidor",5,"Os instrumentos de defesa do consumidor","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-5.mp3",A.cjN,"Assist\xeancia gratuita, promotorias, delegacias especializadas, juizados e associa\xe7\xf5es executam a defesa do consumidor.")
A.dey=new E.aq("Qual \xe9 o primeiro direito b\xe1sico?","Prote\xe7\xe3o da vida, da sa\xfade e da seguran\xe7a.")
A.dhS=new E.aq("Informa\xe7\xe3o clara \xe9 direito b\xe1sico?","Sim, com quantidade, caracter\xedsticas, qualidade, pre\xe7o e riscos.")
A.ddb=new E.aq("Quando inverte o \xf4nus da prova?","Quando a alega\xe7\xe3o \xe9 veross\xedmil ou o consumidor \xe9 hipossuficiente.")
A.dgW=new E.aq("Dano moral entra na lista?","Sim, preven\xe7\xe3o e repara\xe7\xe3o de danos patrimoniais e morais.")
A.ctM=x([A.dey,A.dhS,A.ddb,A.dgW],y.j)
A.dm5=new B.cu("consumidor",6,"Os direitos b\xe1sicos do consumidor","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-6.mp3",A.ctM,"O artigo sexto lista direitos b\xe1sicos como seguran\xe7a, informa\xe7\xe3o clara, prote\xe7\xe3o contra abusos e repara\xe7\xe3o de danos.")
A.ddv=new E.aq("O c\xf3digo exclui outros direitos?","N\xe3o, ele \xe9 piso de prote\xe7\xe3o, n\xe3o teto.")
A.diE=new E.aq("Que outras fontes valem?","Tratados, outras leis, regulamentos, princ\xedpios, analogia, costumes e equidade.")
A.de6=new E.aq("O que \xe9 responder solidariamente?","Cada respons\xe1vel pode ser cobrado pela repara\xe7\xe3o inteira.")
A.dcM=new E.aq("Quem se acerta depois?","As empresas respons\xe1veis se acertam entre si.")
A.c1v=x([A.ddv,A.diE,A.de6,A.dcM],y.j)
A.dlM=new B.cu("consumidor",7,"Outros direitos al\xe9m do c\xf3digo","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-7.mp3",A.c1v,"Direitos de outras leis, tratados e princ\xedpios somam ao c\xf3digo, e v\xe1rios autores da ofensa respondem solidariamente.")
A.ddM=new E.aq("Produto pode oferecer risco?","S\xf3 o risco normal e previs\xedvel pela natureza e frui\xe7\xe3o.")
A.di6=new E.aq("Mesmo com risco normal, o que \xe9 obrigat\xf3rio?","Dar informa\xe7\xf5es necess\xe1rias e adequadas ao consumidor.")
A.dgQ=new E.aq("Produto industrial informa como?","Por impressos apropriados que acompanham o produto.")
A.dgc=new E.aq("O que a lei pro\xedbe de verdade?","O risco escondido, sem aviso ao consumidor.")
A.czR=x([A.ddM,A.di6,A.dgQ,A.dgc],y.j)
A.dm4=new B.cu("consumidor",8,"Produtos e servi\xe7os n\xe3o podem oferecer risco escondido","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-8.mp3",A.czR,"Produtos e servi\xe7os n\xe3o podem trazer risco escondido, e risco normal exige informa\xe7\xe3o clara que acompanha o produto.")
A.df2=new E.aq("Produto perigoso pode ser vendido?","Pode, mas com informa\xe7\xe3o ostensiva e adequada sobre o perigo.")
A.dfw=new E.aq("O que \xe9 informa\xe7\xe3o ostensiva?","Aviso bem vis\xedvel, que chama aten\xe7\xe3o de quem pega o produto.")
A.dhJ=new E.aq("Avisar \xe9 a \xfanica obriga\xe7\xe3o?","N\xe3o, outras medidas cab\xedveis podem ser exigidas em cada caso.")
A.dcC=new E.aq("Letra mi\xfada no verso basta?","N\xe3o, o aviso precisa ser ostensivo e compreens\xedvel.")
A.ck1=x([A.df2,A.dfw,A.dhJ,A.dcC],y.j)
A.dlJ=new B.cu("consumidor",9,"Aviso ostensivo para produto perigoso","2 min 24 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-9.mp3",A.ck1,"Produto potencialmente nocivo ou perigoso exige aviso ostensivo e adequado, sem preju\xedzo de outras medidas de prote\xe7\xe3o.")
A.df7=new E.aq("Produto de alto risco pode ser vendido?","N\xe3o, se o fornecedor sabe ou deveria saber do alto grau de perigo.")
A.dcI=new E.aq("E se o perigo aparece depois da venda?","Comunicar imediatamente autoridades e consumidores por an\xfancios.")
A.dh5=new E.aq("Quem paga os an\xfancios do chamamento?","O pr\xf3prio fornecedor, \xe0s suas expensas.")
A.deh=new E.aq("O governo tamb\xe9m alerta?","Sim, Uni\xe3o, estados, Distrito Federal e munic\xedpios devem informar.")
A.cfw=x([A.df7,A.dcI,A.dh5,A.deh],y.j)
A.dlK=new B.cu("consumidor",10,"Produto de alto risco n\xe3o pode ir ao mercado","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-defesa-consumidor/artigo-10.mp3",A.cfw,"Produto de alto grau de perigo n\xe3o vai ao mercado, e perigo descoberto depois exige aviso imediato e chamamento.")
A.diu=new E.aq("Sobre o que disp\xf5e o estatuto?","Sobre a prote\xe7\xe3o integral \xe0 crian\xe7a e ao adolescente.")
A.dhb=new E.aq("O que \xe9 prote\xe7\xe3o integral?","Garantir direitos em todas as \xe1reas da vida, sem peda\xe7os.")
A.dgY=new E.aq("Crian\xe7a \xe9 sujeito de direitos?","Sim, \xe9 pessoa completa, n\xe3o apenas algu\xe9m sob ordens dos adultos.")
A.de0=new E.aq("Quem divide a responsabilidade?","Fam\xedlia, comunidade, sociedade e poder p\xfablico.")
A.cu6=x([A.diu,A.dhb,A.dgY,A.de0],y.j)
A.dmx=new B.cu("crianca-adolescente",1,"Prote\xe7\xe3o integral da crian\xe7a e do adolescente","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-1.mp3",A.cu6,"O estatuto garante prote\xe7\xe3o integral \xe0 crian\xe7a e ao adolescente, sujeitos de direitos em todas as \xe1reas da vida.")
A.dg2=new E.aq("Quem \xe9 crian\xe7a para o estatuto?","A pessoa at\xe9 doze anos de idade incompletos.")
A.diD=new E.aq("Quem \xe9 adolescente?","A pessoa entre doze e dezoito anos de idade.")
A.dg1=new E.aq("Crian\xe7a responde como adolescente?","N\xe3o, para a crian\xe7a aplicam se medidas de prote\xe7\xe3o.")
A.de5=new E.aq("O estatuto alcan\xe7a maiores de dezoito?","Excepcionalmente, nos casos expressos, at\xe9 vinte e um anos.")
A.csg=x([A.dg2,A.diD,A.dg1,A.de5],y.j)
A.dlG=new B.cu("crianca-adolescente",2,"Quem \xe9 crian\xe7a e quem \xe9 adolescente","2 min 22 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-2.mp3",A.csg,"Crian\xe7a tem at\xe9 doze anos incompletos, adolescente vai dos doze aos dezoito, com exce\xe7\xe3o expressa at\xe9 vinte e um.")
A.diI=new E.aq("Crian\xe7a tem direitos fundamentais?","Sim, todos os inerentes \xe0 pessoa humana.")
A.del=new E.aq("A prote\xe7\xe3o integral substitui esses direitos?","N\xe3o, ela se soma, sem preju\xedzo dos direitos fundamentais.")
A.dhT=new E.aq("Que desenvolvimento a lei garante?","F\xedsico, mental, moral, espiritual e social.")
A.dfn=new E.aq("Em que condi\xe7\xf5es?","Em condi\xe7\xf5es de liberdade e de dignidade.")
A.cH7=x([A.diI,A.del,A.dhT,A.dfn],y.j)
A.dm0=new B.cu("crianca-adolescente",3,"Todos os direitos fundamentais, sem preju\xedzo da prote\xe7\xe3o integral","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-3.mp3",A.cH7,"Crian\xe7a e adolescente t\xeam todos os direitos fundamentais, somados \xe0 prote\xe7\xe3o integral para se desenvolver com liberdade e dignidade.")
A.dd1=new E.aq("Quem tem o dever de assegurar os direitos?","Fam\xedlia, comunidade, sociedade em geral e poder p\xfablico.")
A.dex=new E.aq("O que \xe9 prioridade absoluta?","Crian\xe7a e adolescente v\xeam primeiro, com primazia e preced\xeancia.")
A.dh6=new E.aq("A prioridade vale no or\xe7amento?","Sim, destina\xe7\xe3o privilegiada de recursos p\xfablicos para inf\xe2ncia e juventude.")
A.dfz=new E.aq("Quais direitos entram na lista?","Vida, sa\xfade, alimenta\xe7\xe3o, educa\xe7\xe3o, esporte, lazer, cultura, dignidade e conviv\xeancia.")
A.c3S=x([A.dd1,A.dex,A.dh6,A.dfz],y.j)
A.dlP=new B.cu("crianca-adolescente",4,"Prioridade absoluta \xe9 dever de todos","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-4.mp3",A.c3S,"\xc9 dever de fam\xedlia, comunidade, sociedade e poder p\xfablico assegurar direitos da crian\xe7a e do adolescente com prioridade absoluta.")
A.deO=new E.aq("O que o artigo quinto pro\xedbe?","Neglig\xeancia, discrimina\xe7\xe3o, explora\xe7\xe3o, viol\xeancia, crueldade e opress\xe3o.")
A.dev=new E.aq("Omiss\xe3o tamb\xe9m \xe9 punida?","Sim, atentado por a\xe7\xe3o ou omiss\xe3o aos direitos fundamentais.")
A.dhX=new E.aq("O que \xe9 neglig\xeancia?","Descuido, deixar de cuidar, alimentar, tratar e proteger.")
A.dhC=new E.aq("Quem percebe sinais deve fazer o qu\xea?","Comunicar ao conselho tutelar ou \xe0s autoridades.")
A.c0z=x([A.deO,A.dev,A.dhX,A.dhC],y.j)
A.dlj=new B.cu("crianca-adolescente",5,"Nenhuma crian\xe7a pode ser v\xedtima de viol\xeancia ou neglig\xeancia","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-5.mp3",A.c0z,"Nenhuma crian\xe7a ou adolescente pode sofrer neglig\xeancia, discrimina\xe7\xe3o, explora\xe7\xe3o ou viol\xeancia, e a omiss\xe3o tamb\xe9m \xe9 punida.")
A.dgA=new E.aq("O que considerar ao interpretar o estatuto?","Fins sociais, bem comum, direitos e deveres e a condi\xe7\xe3o de pessoa em desenvolvimento.")
A.dcZ=new E.aq("Crian\xe7a \xe9 adulto em miniatura?","N\xe3o, est\xe1 em desenvolvimento e precisa de prote\xe7\xe3o por fase.")
A.dfZ=new E.aq("A voz do adolescente conta?","Sim, com autonomia crescente, sem decidir sozinha.")
A.dcG=new E.aq("Qual \xe9 o cora\xe7\xe3o do artigo sexto?","A condi\xe7\xe3o peculiar de pessoa em desenvolvimento.")
A.bZv=x([A.dgA,A.dcZ,A.dfZ,A.dcG],y.j)
A.dmo=new B.cu("crianca-adolescente",6,"Como interpretar o estatuto","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-6.mp3",A.bZv,"Interpretar o estatuto exige olhar fins sociais, bem comum e a condi\xe7\xe3o peculiar de pessoa em desenvolvimento.")
A.dh4=new E.aq("Qual direito o artigo s\xe9timo garante?","Prote\xe7\xe3o \xe0 vida e \xe0 sa\xfade da crian\xe7a e do adolescente.")
A.dhd=new E.aq("Por qual meio?","Mediante pol\xedticas sociais p\xfablicas efetivas.")
A.diB=new E.aq("Sa\xfade \xe9 s\xf3 tratar doen\xe7a?","N\xe3o, \xe9 nascimento e desenvolvimento sadio e harmonioso.")
A.deu=new E.aq("Depende s\xf3 da fam\xedlia?","N\xe3o, o poder p\xfablico deve organizar servi\xe7os para todos.")
A.cdP=x([A.dh4,A.dhd,A.diB,A.deu],y.j)
A.dlt=new B.cu("crianca-adolescente",7,"Direito \xe0 vida e \xe0 sa\xfade desde o nascimento","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-7.mp3",A.cdP,"Vida e sa\xfade s\xe3o protegidas por pol\xedticas p\xfablicas que permitem nascer e crescer de forma sadia, harmoniosa e digna.")
A.ddS=new E.aq("O que \xe9 assegurado \xe0 gestante?","Atendimento humanizado na gravidez, no parto e no p\xf3s parto pelo Sistema \xdanico de Sa\xfade.")
A.det=new E.aq("Ela pode ter acompanhante?","Sim, acompanhante de sua prefer\xeancia no acompanhamento, no parto e no p\xf3s parto imediato.")
A.dek=new E.aq("Existe apoio psicol\xf3gico?","Sim, na gravidez e depois do parto, inclusive no estado emocional do p\xf3s parto.")
A.dcV=new E.aq("E apoio alimentar?","Sim, \xe0 gestante e \xe0 m\xe3e que amamenta, quando necessitarem.")
A.c_3=x([A.ddS,A.det,A.dek,A.dcV],y.j)
A.dlk=new B.cu("crianca-adolescente",8,"Atendimento humanizado \xe0 gestante","2 min 27 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-8.mp3",A.c_3,"A gestante tem atendimento humanizado no Sistema \xdanico de Sa\xfade, com acompanhante, v\xednculo ao local do parto e apoio psicol\xf3gico.")
A.diH=new E.aq("Quem deve propiciar condi\xe7\xf5es ao aleitamento?","Poder p\xfablico, institui\xe7\xf5es e empregadores.")
A.dhx=new E.aq("Por que condi\xe7\xf5es adequadas importam?","Sem tempo e lugar apropriados, a amamenta\xe7\xe3o \xe9 interrompida cedo.")
A.dif=new E.aq("Filhos de m\xe3es presas est\xe3o inclu\xeddos?","Sim, inclusive aos filhos de m\xe3es em medida privativa de liberdade.")
A.dea=new E.aq("Aleitamento \xe9 o qu\xea?","\xc9 a amamenta\xe7\xe3o, que protege o beb\xea e fortalece o v\xednculo.")
A.cfo=x([A.diH,A.dhx,A.dif,A.dea],y.j)
A.dmB=new B.cu("crianca-adolescente",9,"Condi\xe7\xf5es para amamentar","2 min 28 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-9.mp3",A.cfo,"Poder p\xfablico, institui\xe7\xf5es e empregadores devem garantir condi\xe7\xf5es adequadas ao aleitamento materno, inclusive para m\xe3es presas.")
A.dgZ=new E.aq("Como o rec\xe9m nascido \xe9 identificado?","Pelo registro da impress\xe3o plantar e digital e da digital da m\xe3e.")
A.dgs=new E.aq("Por quanto tempo guardar o prontu\xe1rio?","Pelo prazo de dezoito anos, em prontu\xe1rios individuais.")
A.dfJ=new E.aq("Que documento o hospital fornece?","Declara\xe7\xe3o de nascimento com as intercorr\xeancias do parto e do desenvolvimento do beb\xea.")
A.ddy=new E.aq("O hospital apoia a amamenta\xe7\xe3o?","Sim, orientando sobre aleitamento, alojamento conjunto e bancos de leite.")
A.c_b=x([A.dgZ,A.dgs,A.dfJ,A.ddy],y.j)
A.dmG=new B.cu("crianca-adolescente",10,"Obriga\xe7\xf5es dos hospitais com o rec\xe9m nascido","2 min 25 s","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/eca/artigo-10.mp3",A.c_b,"Hospitais identificam o rec\xe9m nascido, guardam prontu\xe1rio por dezoito anos, d\xe3o declara\xe7\xe3o de nascimento e apoiam a amamenta\xe7\xe3o.")
A.a72=x([A.dln,A.dmj,A.dmC,A.dlg,A.dls,A.dlx,A.dlw,A.dmM,A.dlz,A.dlI,A.dm2,A.dly,A.dlX,A.dlA,A.dlB,A.dlf,A.dmL,A.dlq,A.dmq,A.dmK,A.dmu,A.dmw,A.dmF,A.dmz,A.dmk,A.dml,A.dlp,A.dll,A.dms,A.dlV,A.dlE,A.dm8,A.dmd,A.dlL,A.dmc,A.dlm,A.dlN,A.dlo,A.dmb,A.dmn,A.dmg,A.dlD,A.dmv,A.dm9,A.dmf,A.dlR,A.dm7,A.dm_,A.dmm,A.dlu,A.dlr,A.dlS,A.dmJ,A.dlv,A.dlQ,A.dm1,A.dld,A.dmh,A.dmI,A.dlY,A.dmD,A.dlF,A.dlU,A.dlW,A.dlH,A.dlO,A.dm3,A.dmE,A.dmN,A.dlh,A.dma,A.dmA,A.dlC,A.dm6,A.dmi,A.dlZ,A.dle,A.dli,A.dme,A.dmt,A.dmy,A.dmp,A.dlT,A.dmH,A.dmr,A.dm5,A.dlM,A.dm4,A.dlJ,A.dlK,A.dmx,A.dlG,A.dm0,A.dlP,A.dlj,A.dmo,A.dlt,A.dlk,A.dmB,A.dmG],D.H("r<cu>"))
A.cdL=x(["cf88","cp","cc","cpc","cpp","clt","ctn","cdc","ctb"],y.V)
A.bS6=new B.bG("cf88","Constitui\xe7\xe3o Federal de 1988","CF/88","Constitui\xe7\xe3o Cidad\xe3 de 1988","constituicao",C.br,C.a9B)
A.bQX=new B.bG("cf1969","Constitui\xe7\xe3o de 1967 (EC 01/1969)","EC 01/69","Constitui\xe7\xe3o da Rep\xfablica com reda\xe7\xe3o da EC n\xba 1/1969","constituicao",C.fZ,C.acb)
A.bRJ=new B.bG("cf1967","Constitui\xe7\xe3o de 1967","CF/1967","Constitui\xe7\xe3o do Brasil de 1967","constituicao",C.fZ,C.a7w)
A.bRb=new B.bG("cf1946","Constitui\xe7\xe3o de 1946","CF/1946","Constitui\xe7\xe3o dos Estados Unidos do Brasil de 1946","constituicao",C.dk,C.a7h)
A.bQw=new B.bG("cf1937","Constitui\xe7\xe3o de 1937 (Polaca)","CF/1937","Constitui\xe7\xe3o de 1937 (Estado Novo / Get\xfalio Vargas)","constituicao",C.dk,C.abP)
A.bR2=new B.bG("cf1934","Constitui\xe7\xe3o de 1934","CF/1934","Constitui\xe7\xe3o dos Estados Unidos do Brasil de 1934","constituicao",C.f9,C.a9w)
A.bRd=new B.bG("cf1891","Constitui\xe7\xe3o de 1891","CF/1891","Primeira Constitui\xe7\xe3o Republicana do Brasil","constituicao",C.f9,C.adt)
A.bRr=new B.bG("cf1824","Constitui\xe7\xe3o Imperial de 1824","CF/1824","Constitui\xe7\xe3o Pol\xedtica do Imp\xe9rio do Brasil de 1824","constituicao",C.xe,C.a4d)
A.bRM=new B.bG("cp","C\xf3digo Penal","CP","Decreto-Lei n\xba 2.848/1940","codigo",C.cx,C.a3I)
A.bRA=new B.bG("cc","C\xf3digo Civil","CC","Lei n\xba 10.406/2002","codigo",C.an,C.a79)
A.bRL=new B.bG("cpc","C\xf3digo de Processo Civil","CPC","Lei n\xba 13.105/2015","codigo",C.dt,C.abN)
A.bRB=new B.bG("cpp","C\xf3digo de Processo Penal","CPP","Decreto-Lei n\xba 3.689/1941","codigo",C.hB,C.ada)
A.bSb=new B.bG("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Lei n\xba 5.172/1966","codigo",C.ap,C.a4s)
A.bS8=new B.bG("cdc","C\xf3digo de Defesa do Consumidor","CDC","Lei n\xba 8.078/1990","codigo",C.eQ,C.a8V)
A.bRs=new B.bG("clt","Consolida\xe7\xe3o das Leis do Trabalho","CLT","Decreto-Lei n\xba 5.452/1943","codigo",C.cM,C.a4N)
A.bQG=new B.bG("ctb","C\xf3digo de Tr\xe2nsito Brasileiro","CTB","Lei n\xba 9.503/1997","codigo",C.k0,C.acU)
A.bQF=new B.bG("ce","C\xf3digo Eleitoral","CE","Lei n\xba 4.737/1965","codigo",C.e6,C.a90)
A.bQt=new B.bG("cpm","C\xf3digo Penal Militar","CPM","Decreto-Lei n\xba 1.001/1969","codigo",C.cH,C.a7P)
A.bRS=new B.bG("cppm","C\xf3digo de Processo Penal Militar","CPPM","Decreto-Lei n\xba 1.002/1969","codigo",C.eH,C.a4T)
A.bRN=new B.bG("cflor","C\xf3digo Florestal","CF/2012","Lei n\xba 12.651/2012","codigo",C.e6,C.a6M)
A.bRG=new B.bG("ccom","C\xf3digo Comercial","CCom","Lei n\xba 556/1850","codigo",C.tS,C.a8L)
A.bRm=new B.bG("cba","C\xf3digo Brasileiro de Aeron\xe1utica","CBA","Lei n\xba 7.565/1986","codigo",C.ji,C.acI)
A.bSy=new B.bG("cagua","C\xf3digo de \xc1guas","CAgua","Decreto n\xba 24.643/1934","codigo",C.f7,C.ab5)
A.bQE=new B.bG("cmin","C\xf3digo de Minas","CMin","Decreto-Lei n\xba 227/1967","codigo",C.tH,C.a8F)
A.bQO=new B.bG("ctel","C\xf3digo Brasileiro de Telecomunica\xe7\xf5es","CTel","Lei n\xba 4.117/1962","codigo",C.cm,C.a6z)
A.bSl=new B.bG("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Lei n\xba 8.069/1990","estatuto",C.d7,C.adv)
A.bR5=new B.bG("ei","Estatuto do Idoso","EI","Lei n\xba 10.741/2003","estatuto",C.cM,C.a45)
A.bRY=new B.bG("epd","Estatuto da Pessoa com Defici\xeancia","PCD","Lei n\xba 13.146/2015","estatuto",C.lQ,C.adK)
A.bQJ=new B.bG("eir","Estatuto da Igualdade Racial","EIR","Lei n\xba 12.288/2010","estatuto",C.an,C.adM)
A.bQK=new B.bG("ec","Estatuto da Cidade","EC","Lei n\xba 10.257/2001","estatuto",C.ap,C.a7e)
A.bSv=new B.bG("ed","Estatuto do Desarmamento","ED","Lei n\xba 10.826/2003","estatuto",C.cx,C.ad8)
A.bQx=new B.bG("eoab","Estatuto da OAB","EOAB","Estatuto da Advocacia e da OAB \xb7 Lei 8.906/94","estatuto",C.aE,C.acB)
A.bQS=new B.bG("et","Estatuto do Torcedor","ET","Lei n\xba 10.671/2003","estatuto",C.e6,C.a6r)
A.bRw=new B.bG("ej","Estatuto da Juventude","EJ","Lei n\xba 12.852/2013","estatuto",C.Bn,C.a9v)
A.bRt=new B.bG("em","Estatuto dos Militares","EM","Lei n\xba 6.880/1980","estatuto",C.jV,C.abX)
A.bSe=new B.bG("eind","Estatuto do \xcdndio","EInd","Lei n\xba 6.001/1973","estatuto",C.dk,C.ack)
A.bRv=new B.bG("eterra","Estatuto da Terra","ETerra","Lei n\xba 4.504/1964","estatuto",C.dO,C.ad4)
A.bR7=new B.bG("emig","Estatuto da Migra\xe7\xe3o","EMig","Lei n\xba 13.445/2017","estatuto",C.f7,C.a5c)
A.bS9=new B.bG("eref","Estatuto do Refugiado","ERef","Lei n\xba 9.474/1997","estatuto",C.cm,C.a5p)
A.bSp=new B.bG("emet","Estatuto da Metr\xf3pole","EMet","Lei n\xba 13.089/2015","estatuto",C.oq,C.abF)
A.bSu=new B.bG("emus","Estatuto dos Museus","EMus","Lei n\xba 11.904/2009","estatuto",C.bS,C.a7V)
A.bRn=new B.bG("eme","Estatuto Nacional da Microempresa","EME","LC n\xba 123/2006","estatuto",C.iG,C.adO)
A.bQL=new B.bG("epc","Estatuto da Pessoa com C\xe2ncer","EPC","Lei n\xba 14.238/2021","estatuto",C.cq,C.aaY)
A.bSt=new B.bG("lep","Lei de Execu\xe7\xe3o Penal","LEP","Lei n\xba 7.210/1984","lei-especial",C.cH,C.abp)
A.bRE=new B.bG("lmp","Lei Maria da Penha","LMP","Lei n\xba 11.340/2006","lei-especial",C.cq,C.a3j)
A.bQV=new B.bG("ld","Lei de Drogas","LD","Lei n\xba 11.343/2006","lei-especial",C.eH,C.a8B)
A.bS7=new B.bG("loc","Lei de Organiza\xe7\xe3o Criminosa","LOC","Lei n\xba 12.850/2013","lei-especial",C.he,C.a5E)
A.bR_=new B.bG("laa","Lei de Abuso de Autoridade","LAA","Lei n\xba 13.869/2019","lei-especial",C.x2,C.ae5)
A.bRC=new B.bG("lit","Lei de Intercepta\xe7\xe3o Telef\xf4nica","LIT","Lei n\xba 9.296/1996","lei-especial",C.cm,C.a6G)
A.bRQ=new B.bG("l8112","Estatuto dos Servidores Federais","L8112","Lei n\xba 8.112/1990","lei-especial",C.aE,C.a86)
A.bSg=new B.bG("lia","Lei de Improbidade Administrativa","LIA","Lei n\xba 8.429/1992","lei-especial",C.jT,C.a9o)
A.bQN=new B.bG("nll","Nova Lei de Licita\xe7\xf5es","NLL","Lei n\xba 14.133/2021","lei-especial",C.lT,C.a96)
A.bRx=new B.bG("lms","Lei do Mandado de Seguran\xe7a","LMS","Lei n\xba 12.016/2009","lei-especial",C.lR,C.a89)
A.bSs=new B.bG("lacp","Lei da A\xe7\xe3o Civil P\xfablica","LACP","Lei n\xba 7.347/1985","lei-especial",C.om,C.a3L)
A.bSo=new B.bG("lje","Lei dos Juizados Especiais","LJE","Lei n\xba 9.099/1995","lei-especial",C.jn,C.a5V)
A.bQy=new B.bG("lgpd","Lei Geral de Prote\xe7\xe3o de Dados","LGPD","Lei n\xba 13.709/2018","lei-especial",C.f7,C.a8D)
A.bSh=new B.bG("mci","Marco Civil da Internet","MCI","Lei n\xba 12.965/2014","lei-especial",C.qf,C.adf)
A.bQP=new B.bG("lf","Lei de Fal\xeancias e Recupera\xe7\xe3o","LF","Lei n\xba 11.101/2005","lei-especial",C.tS,C.ae_)
A.bS2=new B.bG("la","Lei de Arbitragem","LA","Lei n\xba 9.307/1996","lei-especial",C.og,C.a5D)
A.bS0=new B.bG("li","Lei do Inquilinato","LI","Lei n\xba 8.245/1991","lei-especial",C.iG,C.a3J)
A.bRq=new B.bG("lrp","Lei de Registros P\xfablicos","LRP","Lei n\xba 6.015/1973","lei-especial",C.tH,C.a4b)
A.bRO=new B.bG("loman","Lei Org\xe2nica da Magistratura","LOMAN","LC n\xba 35/1979","lei-especial",C.jV,C.a3y)
A.bSc=new B.bG("lat","Lei Antiterrorismo","LAT","Lei n\xba 13.260/2016","lei-especial",C.of,C.a8y)
A.bRo=new B.bG("lindb","Lei de Introdu\xe7\xe3o \xe0s Normas do Direito Brasileiro","LINDB","Decreto-Lei n\xba 4.657/1942","lei-especial",C.fJ,C.abT)
A.bRp=new B.bG("lch","Lei de Crimes Hediondos","LCH","Lei n\xba 8.072/1990","lei-especial",C.he,C.a44)
A.bS5=new B.bG("ltort","Lei de Tortura","LTort","Lei n\xba 9.455/1997","lei-especial",C.f8,C.a7S)
A.bR6=new B.bG("lca","Lei de Crimes Ambientais","LCA","Lei n\xba 9.605/1998","lei-especial",C.JO,C.abG)
A.bSj=new B.bG("lrac","Lei de Racismo","LRac","Lei n\xba 7.716/1989","lei-especial",C.f9,C.acM)
A.bSw=new B.bG("llav","Lei de Lavagem de Dinheiro","LLav","Lei n\xba 9.613/1998","lei-especial",C.tL,C.acO)
A.bRe=new B.bG("lpaf","Lei de Processo Administrativo Federal","LPAF","Lei n\xba 9.784/1999","lei-especial",C.BC,C.abx)
A.bRk=new B.bG("lrf","Lei de Responsabilidade Fiscal","LRF","LC n\xba 101/2000","lei-especial",C.oi,C.a8o)
A.bSx=new B.bG("lai","Lei de Acesso \xe0 Informa\xe7\xe3o","LAI","Lei n\xba 12.527/2011","lei-especial",C.qf,C.acq)
A.bR1=new B.bG("lap","Lei da A\xe7\xe3o Popular","LAP","Lei n\xba 4.717/1965","lei-especial",C.cm,C.ab1)
A.bRg=new B.bG("lcp","Lei de Contraven\xe7\xf5es Penais","LCP","Decreto-Lei n\xba 3.688/1941","lei-especial",C.eH,C.abt)
A.bRi=new B.bG("ldb","Lei de Diretrizes e Bases da Educa\xe7\xe3o","LDB","Lei n\xba 9.394/1996","lei-especial",C.lT,C.adn)
A.bRV=new B.bG("lomp","Lei Org\xe2nica do Minist\xe9rio P\xfablico","LOMP","Lei n\xba 8.625/1993","lei-especial",C.lR,C.acr)
A.bS1=new B.bG("lsa","Lei das Sociedades por A\xe7\xf5es","LSA","Lei n\xba 6.404/1976","lei-especial",C.tS,C.a8I)
A.bRu=new B.bG("lpi","Lei de Propriedade Industrial","LPI","Lei n\xba 9.279/1996","lei-especial",C.og,C.adC)
A.bRD=new B.bG("lda","Lei de Direitos Autorais","LDA","Lei n\xba 9.610/1998","lei-especial",C.fZ,C.a6f)
A.bRP=new B.bG("lace","Lei Anticorrup\xe7\xe3o Empresarial","LACE","Lei n\xba 12.846/2013","lei-especial",C.cH,C.a8H)
A.bRK=new B.bG("lcon","Lei de Concess\xf5es","LCon","Lei n\xba 8.987/1995","lei-especial",C.ji,C.a94)
A.bRh=new B.bG("lppp","Lei de PPPs","LPPP","Lei n\xba 11.079/2004","lei-especial",C.lT,C.a6F)
A.bRa=new B.bG("lhd","Lei do Habeas Data","LHD","Lei n\xba 9.507/1997","lei-especial",C.om,C.aa0)
A.bSn=new B.bG("lmi","Lei do Mandado de Injun\xe7\xe3o","LMI","Lei n\xba 13.300/2016","lei-especial",C.cm,C.a4_)
A.bRZ=new B.bG("lpp","Lei dos Partidos Pol\xedticos","LPP","Lei n\xba 9.096/1995","lei-especial",C.fJ,C.ac0)
A.bR9=new B.bG("lele","Lei das Elei\xe7\xf5es","LEle","Lei n\xba 9.504/1997","lei-especial",C.qc,C.a52)
A.bSa=new B.bG("lfl","Lei da Ficha Limpa","LFL","LC n\xba 135/2010","lei-especial",C.jn,C.a5H)
A.bS_=new B.bG("lcsf","Lei de Crimes contra o Sistema Financeiro","LCSF","Lei n\xba 7.492/1986","lei-especial",C.dk,C.a4C)
A.bQI=new B.bG("lpt","Lei de Prote\xe7\xe3o de Testemunhas","LPT","Lei n\xba 9.807/1999","lei-especial",C.jV,C.a3M)
A.bSz=new B.bG("lpsu","Lei de Parcelamento do Solo Urbano","LPSU","Lei n\xba 6.766/1979","lei-especial",C.dO,C.a9R)
A.bSd=new B.bG("lalp","Lei de Aliena\xe7\xe3o Parental","LAlP","Lei n\xba 12.318/2010","lei-especial",C.cq,C.a8Y)
A.bRH=new B.bG("lalim","Lei de Alimentos","LAlim","Lei n\xba 5.478/1968","lei-especial",C.d7,C.abl)
A.bRU=new B.bG("lcade","Lei do CADE / Antitruste","LCADE","Lei n\xba 12.529/2011","lei-especial",C.jT,C.adh)
A.bQH=new B.bG("lsus","Lei do SUS","LSUS","Lei n\xba 8.080/1990","lei-especial",C.jj,C.ab3)
A.bQY=new B.bG("lbio","Lei de Biosseguran\xe7a","LBio","Lei n\xba 11.105/2005","lei-especial",C.q5,C.adY)
A.bRT=new B.bG("lci","Lei de Crimes Inform\xe1ticos","LCI","Lei n\xba 12.737/2012","lei-especial",C.qf,C.a46)
A.bRc=new B.bG("line","Lei de Inelegibilidades","LIne","LC n\xba 64/1990","lei-especial",C.cm,C.abb)
A.bQC=new B.bG("lotcu","Lei Org\xe2nica do TCU","LOTCU","Lei n\xba 8.443/1992","lei-especial",C.i5,C.acz)
A.bSE=new B.bG("lle","Lei de Liberdade Econ\xf4mica","LLE","Lei n\xba 13.874/2019","lei-especial",C.og,C.a3R)
A.bR4=new B.bG("ces","C\xf3digo de \xc9tica do Servidor P\xfablico","CES","Decreto n\xba 1.171/1994","lei-especial",C.jV,C.a50)
A.bSC=new B.bG("lmls","Marco Legal das Startups","LMLS","LC n\xba 182/2021","lei-especial",C.iG,C.a58)
A.bQQ=new B.bG("lrt","Reforma Tribut\xe1ria","LRT","LC n\xba 214/2025","lei-especial",C.oi,C.a3r)
A.bQT=new B.bG("lei-desapropriacao","Lei de Desapropria\xe7\xe3o","LDES","Decreto-Lei n\xba 3.365/1941","lei-especial",C.fZ,C.a3x)
A.bQM=new B.bG("lei-identificacao-criminal","Lei de Identifica\xe7\xe3o Criminal","LIC","Lei n\xba 12.037/2009","lei-especial",C.qc,C.a9p)
A.bRj=new B.bG("lei-adpf","Lei da ADPF","ADPF","Lei n\xba 9.882/1999","lei-especial",C.aE,C.ac2)
A.bQB=new B.bG("lei-adi-adc","Lei da ADI e ADC","ADI/ADC","Lei n\xba 9.868/1999","lei-especial",C.jT,C.a6c)
A.bRz=new B.bG("lei-juizados-fazenda","Juizados Especiais da Fazenda P\xfablica","JEFP","Lei n\xba 12.153/2009","lei-especial",C.jn,C.a3W)
A.bRl=new B.bG("lei-juizados-federais","Juizados Especiais Federais","JEF","Lei n\xba 10.259/2001","lei-especial",C.jj,C.ady)
A.bR0=new B.bG("lei-crimes-responsabilidade","Crimes de Responsabilidade","LCR","Lei n\xba 1.079/1950","lei-especial",C.eH,C.a6W)
A.bQD=new B.bG("lei-crimes-tributario","Crimes contra a Ordem Tribut\xe1ria","LCOT","Lei n\xba 8.137/1990","lei-especial",C.dk,C.a9F)
A.bQU=new B.bG("lei-defensoria","Lei Org\xe2nica da Defensoria P\xfablica","LODP","LC n\xba 80/1994","lei-especial",C.lT,C.a3E)
A.bSm=new B.bG("lei-governo-digital","Lei do Governo Digital","LGD","Lei n\xba 14.129/2021","lei-especial",C.f7,C.a3o)
A.bRR=new B.bG("lei-residuos-solidos","Pol\xedtica Nacional de Res\xedduos S\xf3lidos","PNRS","Lei n\xba 12.305/2010","lei-especial",C.e6,C.a6j)
A.bSk=new B.bG("lei-superendividamento","Lei do Superendividamento","LSUPER","Lei n\xba 14.181/2021","lei-especial",C.eQ,C.a4M)
A.bQv=new B.bG("lei-greve","Lei de Greve","LGREV","Lei n\xba 7.783/1989","lei-especial",C.cH,C.a68)
A.bSA=new B.bG("lei-prisao-temporaria","Lei de Pris\xe3o Tempor\xe1ria","LPTEMP","Lei n\xba 7.960/1989","lei-especial",C.he,C.ad1)
A.bSB=new B.bG("lei-pacote-anticrime","Pacote Anticrime","PAC","Lei n\xba 13.964/2019","lei-especial",C.f8,C.ae0)
A.bR3=new B.bG("lei-meio-ambiente","Pol\xedtica Nacional do Meio Ambiente","PNMA","Lei n\xba 6.938/1981","lei-especial",C.q5,C.a9f)
A.bSq=new B.bG("lei-recursos-hidricos","Pol\xedtica Nacional de Recursos H\xeddricos","PNRH","Lei n\xba 9.433/1997","lei-especial",C.ji,C.a7O)
A.bSr=new B.bG("lei-mediacao","Lei de Media\xe7\xe3o","LMED","Lei n\xba 13.140/2015","lei-especial",C.lR,C.a9H)
A.bQW=new B.bG("lei-execucao-fiscal","Lei de Execu\xe7\xe3o Fiscal","LEF","Lei n\xba 6.830/1980","lei-especial",C.x1,C.a3U)
A.bRX=new B.bG("lei-henry-borel","Lei Henry Borel","LHB","Lei n\xba 14.344/2022","lei-especial",C.cq,C.a4y)
A.bR8=new B.bG("lei-escuta-protegida","Lei da Escuta Protegida","LEPPROT","Lei n\xba 13.431/2017","lei-especial",C.of,C.a8q)
A.bS3=new B.bG("lei-sinase","SINASE","SINASE","Lei n\xba 12.594/2012","lei-especial",C.cM,C.a4Y)
A.bRf=new B.bG("lei-oscip","Lei das OSCIP","LOSCIP","Lei n\xba 9.790/1999","lei-especial",C.fJ,C.aa1)
A.bS4=new B.bG("lbps","Lei de Benef\xedcios da Previd\xeancia","LBPS","Lei n\xba 8.213/1991","previdenciario",C.jj,C.adF)
A.bRy=new B.bG("lcss","Lei do Custeio da Seguridade Social","LCSS","Lei n\xba 8.212/1991","previdenciario",C.jU,C.ab2)
A.bQz=new B.bG("lpc","Lei da Previd\xeancia Complementar","LPC","LC n\xba 109/2001","previdenciario",C.lK,C.a7T)
A.bQA=new B.bG("loas","Lei Org\xe2nica da Assist\xeancia Social","LOAS","Lei n\xba 8.742/1993","previdenciario",C.jj,C.a53)
A.bSi=new B.bG("ced2015","C\xf3digo de \xc9tica e Disciplina da OAB","CED/2015","C\xf3digo de \xc9tica e Disciplina (Resolu\xe7\xe3o 02/2015)","oab",C.cx,C.a6p)
A.bQZ=new B.bG("ced1995","C\xf3digo de \xc9tica Hist\xf3rico de 1995","CED/1995","C\xf3digo de \xc9tica e Disciplina da OAB (Hist\xf3rico 1995)","oab",C.cx,C.abJ)
A.bRW=new B.bG("reg_oab","Regulamento Geral da OAB","RG/OAB","Regulamento Geral do Estatuto da Advocacia e da OAB","oab",C.ap,C.a4D)
A.bSf=new B.bG("prov205","Marketing e Publicidade na Internet","PROV. 205/21","Marketing e Publicidade Jur\xeddica na Internet","oab",C.an,C.aaM)
A.bSD=new B.bG("prov188","Investiga\xe7\xe3o Defensiva do Advogado","PROV. 188/18","Regulamenta o Exerc\xedcio da Investiga\xe7\xe3o Defensiva","oab",C.an,C.a99)
A.bRI=new B.bG("prov112","Sociedades de Advogados","PROV. 112/06","Sociedades Simples e Unipessoais de Advocacia","oab",C.an,C.aa_)
A.bQu=new B.bG("prov144","Exame de Ordem Unificado","PROV. 144/11","Normas do Exame de Ordem Unificado Nacional","oab",C.an,C.a9M)
A.bQR=new B.bG("res02","Aprova\xe7\xe3o do C\xf3digo de \xc9tica","RES. 02/15","Aprova o C\xf3digo de \xc9tica e Disciplina da OAB","oab",C.cM,C.a4q)
A.bRF=new B.bG("res01","Regimento Interno do CFOAB","RES. 01/11","Regimento Interno do Conselho Federal da OAB","oab",C.cM,C.a3n)
A.a8N=x([A.bS6,A.bQX,A.bRJ,A.bRb,A.bQw,A.bR2,A.bRd,A.bRr,A.bRM,A.bRA,A.bRL,A.bRB,A.bSb,A.bS8,A.bRs,A.bQG,A.bQF,A.bQt,A.bRS,A.bRN,A.bRG,A.bRm,A.bSy,A.bQE,A.bQO,A.bSl,A.bR5,A.bRY,A.bQJ,A.bQK,A.bSv,A.bQx,A.bQS,A.bRw,A.bRt,A.bSe,A.bRv,A.bR7,A.bS9,A.bSp,A.bSu,A.bRn,A.bQL,A.bSt,A.bRE,A.bQV,A.bS7,A.bR_,A.bRC,A.bRQ,A.bSg,A.bQN,A.bRx,A.bSs,A.bSo,A.bQy,A.bSh,A.bQP,A.bS2,A.bS0,A.bRq,A.bRO,A.bSc,A.bRo,A.bRp,A.bS5,A.bR6,A.bSj,A.bSw,A.bRe,A.bRk,A.bSx,A.bR1,A.bRg,A.bRi,A.bRV,A.bS1,A.bRu,A.bRD,A.bRP,A.bRK,A.bRh,A.bRa,A.bSn,A.bRZ,A.bR9,A.bSa,A.bS_,A.bQI,A.bSz,A.bSd,A.bRH,A.bRU,A.bQH,A.bQY,A.bRT,A.bRc,A.bQC,A.bSE,A.bR4,A.bSC,A.bQQ,A.bQT,A.bQM,A.bRj,A.bQB,A.bRz,A.bRl,A.bR0,A.bQD,A.bQU,A.bSm,A.bRR,A.bSk,A.bQv,A.bSA,A.bSB,A.bR3,A.bSq,A.bSr,A.bQW,A.bRX,A.bR8,A.bS3,A.bRf,A.bS4,A.bRy,A.bQz,A.bQA,A.bSi,A.bQZ,A.bRW,A.bSf,A.bSD,A.bRI,A.bQu,A.bQR,A.bRF],y.J)
A.bL1=new D.ji("C\xf3digos",C.kV,C.aE)
A.bKZ=new D.ji("Estatutos",C.D4,C.fZ)
A.bKY=new D.ji("Leis Penais",C.eq,C.cH)
A.bL0=new D.ji("OAB",C.dc,C.oo)
A.bKW=new D.ji("Ordin\xe1rias",C.y7,C.f7)
A.bKS=new D.ji("Complementares",C.y7,C.qc)
A.bKX=new D.ji("Decretos",C.D4,C.jj)
A.bKU=new D.ji("Decretos-Leis",C.D4,C.iG)
A.bKT=new D.ji("Leis Especiais",Aa.kS,C.cq)
A.a8P=x([A.bL1,A.bKZ,A.bKY,A.bL0,A.bKW,A.bKS,A.bKX,A.bKU,A.bKT,R.a2Y],y.U)
A.Ep=x([],D.H("r<uN>"))
A.aa8=x([],y.s)
A.aNe=new B.nT("codigos","C\xf3digos principais")
A.aNi=new B.nT("estatutos","Estatutos")
A.aNc=new B.nT("leis-penais","Leis Penais")
A.aNj=new B.nT("leis-especiais","Leis Especiais")
A.aNf=new B.nT("ordinarias","Leis Ordin\xe1rias")
A.aNg=new B.nT("complementares","Leis Complementares")
A.aNl=new B.nT("decretos-leis","Decretos-Leis")
A.aNh=new B.nT("decretos","Decretos")
A.aNd=new B.nT("medidas-provisorias","Medidas Provis\xf3rias")
A.aNk=new B.nT("oab","OAB")
A.EO=x([A.aNe,A.aNi,A.aNc,A.aNj,A.aNf,A.aNg,A.aNl,A.aNh,A.aNd,A.aNk],D.H("r<nT>"))
A.d3k={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xf3":12,"\xf2":13,"\xf4":14,"\xf5":15,"\xf6":16,"\xfa":17,"\xf9":18,"\xfb":19,"\xfc":20,"\xe7":21,"\xf1":22}
A.cQ1=new D.a_(A.d3k,["a","a","a","a","a","e","e","e","e","i","i","i","o","o","o","o","o","u","u","u","u","c","n"],y.w)
A.d2T={cf88:0,cp:1,cc:2,cpc:3,cpp:4,ctn:5,cdc:6,clt:7,ctb:8,ce:9,cpm:10,cppm:11,cflor:12,ccom:13,cba:14,cagua:15,cmin:16,ctel:17}
A.cVK=new D.a_(A.d2T,["Constitui\xe7\xe3o","Penal","Civil","Processo Civil","Processo Penal","Tribut\xe1rio","Consumidor","Trabalho","Tr\xe2nsito","Eleitoral","Penal Militar","Processo Penal Militar","Florestal","Comercial","Aeron\xe1utica","\xc1guas","Minas","Telecomunica\xe7\xf5es"],y.w)
A.d2H={cp:0,cc:1,cf88:2,l8112:3,cpc:4,cpp:5,clt:6,ctn:7,cdc:8,eca:9,lbps:10,"lei-meio-ambiente":11}
A.yU=new D.a_(A.d2H,["penal","civil","constitucional","administrativo","processo-civil","processo-penal","trabalho","tributario","consumidor","crianca-adolescente","previdenciario","ambiental"],y.w)
A.d4q={"C\xf3digos":0,Estatutos:1,"Leis Penais":2,OAB:3,"Ordin\xe1rias":4,Complementares:5,Decretos:6,"Decretos-Leis":7,"Leis Especiais":8,"Medidas Provis\xf3rias":9}
A.Pi=new D.a_(A.d4q,["codigos","estatutos","leis-penais","oab","ordinarias","complementares","decretos","decretos-leis","leis-especiais","medidas-provisorias"],y.w)
A.dbJ=new D.B(W.a_m,C.eF,null)
A.ebf=new D.D("Ouvir",null,C.ix,null,null,null,null,null,null,null,null)
A.btR=new D.a3(C.c0,16,C.f,null,null,null)
A.cN9=x([A.ebf,A.btR],y.p)
A.dDc=new D.aV(C.G,C.d,C.J,C.j,null,C.i,null,0,A.cN9,null)
A.dJM=new D.ac(null,120,null,null)
A.dK4=new I.di(A.dJM,null)
A.dHd=new D.el(C.cF,C.ee,4)
A.c17=x([A.dHd],D.H("r<el>"))
A.dS0=new D.o(!0,C.f,null,null,null,null,15,C.a4,null,-0.3,null,null,null,null,null,null,null,null,null,null,null,null,A.c17,null,null,null)
A.dS9=new D.o(!0,C.f,null,null,null,null,13,C.a4,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e2w=new D.o(!0,C.f,null,null,null,null,13.5,C.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e6h=new D.D("Ouvir o art. 5\xba do C\xf3digo Penal",null,null,null,null,null,null,null,null,null,null)
A.e8j=new D.D("Mostrar mais artigos",null,null,null,null,null,null,null,null,null,null)
A.ebt=new D.D("Limpar busca",null,null,null,null,null,null,null,null,null,null)
A.ebU=new D.D("P\xedlulas em breve",null,Z.wh,null,null,null,null,null,null,null,null)
A.ef2=new D.D("Nenhuma lei encontrada",null,Ae.dK,null,null,null,null,null,null,null,null)
A.efs=new D.D("Estrutura da lei",null,null,null,null,null,null,null,null,null,null)
A.egU=new D.D("Todas as leis",null,null,null,null,null,null,null,null,null,null)
A.ei7=new D.D("T\xedtulos",null,A0.rQ,null,null,null,null,null,null,null,null)
A.f6U=new D.F("voltar-topo-pilulas",y.O)})()};
(a=>{a["sO1yegxeqs58uCQ5YwOBkNj9IlQ="]=a.current})($__dart_deferred_initializers__);