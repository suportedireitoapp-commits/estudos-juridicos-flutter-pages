((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,F,K,L,M,N,O,P,Q,R,S,T,G,B={
elc(d,e,f,g,h,i,j,k,l){var x=B.b5l(e),w=B.b5l(e),v=A.U("[^a-z0-9]+",!0,!1,!1,!1)
w=A.a5(w,v,"-")
v=A.U("^-+|-+$",!0,!1,!1,!1)
return new B.kq(d,e,f,g,i,j,l,k,h,x,A.a5(w,v,""),B.b5l(e+" "+f+" "+g+" "+l+" "+B.e0K(i)))},
eNV(d){var x,w,v,u,t,s,r,q,p=null,o=J.S(d),n=o.h(d,"palavra"),m=n==null?p:J.a0(n)
if(m==null)m=""
n=o.h(d,"significado")
x=n==null?p:J.a0(n)
if(x==null)x=""
n=o.h(d,"categoria")
w=n==null?p:J.a0(n)
if(w==null)w=""
v=o.h(d,"latim")
n=J.fT(v)
if(!n.u(v,!0))u=(v==null?p:n.p(v).toLowerCase())==="true"||C.b.S(x,"Express\xe3o latina")
else u=!0
n=o.h(d,"letra")
n=n==null?p:J.a0(n)
if(n==null)n=""
t=o.h(d,"exemplo_pratico")
t=t==null?p:J.a0(t)
if(t==null)t=""
s=D.dTg.k(0,w)?w:B.eUa(x)
r=o.h(d,"traducao_latim")
r=r==null?p:J.a0(r)
if(r==null)r=""
q=o.h(d,"popularidade")
q=q==null?p:J.a0(q)
q=A.bb(q==null?"":q,p)
if(q==null)q=0
o=o.h(d,"audio_url")
return B.elc(n,m,x,t,A.le(o==null?p:J.a0(o)),s,u,q,r)},
b5l(d){var x,w=A.U("[\xe1\xe0\xe2\xe3\xe4]",!0,!1,!1,!1)
w=A.a5(d.toLowerCase(),w,"a")
x=A.U("[\xe9\xe8\xea\xeb]",!0,!1,!1,!1)
w=A.a5(w,x,"e")
x=A.U("[\xed\xec\xee\xef]",!0,!1,!1,!1)
w=A.a5(w,x,"i")
x=A.U("[\xf3\xf2\xf4\xf5\xf6]",!0,!1,!1,!1)
w=A.a5(w,x,"o")
x=A.U("[\xfa\xf9\xfb\xfc]",!0,!1,!1,!1)
w=A.a5(w,x,"u")
return A.a5(w,"\xe7","c")},
e0K(d){return C.c.eT(D.rv,new B.e0L(d),new B.e0M(d)).b},
eUa(d){var x=B.b5l(d)
if(C.b.k(x,"direito constitucional"))return"constitucional"
if(C.b.k(x,"direito penal"))return"penal"
if(C.b.k(x,"direito processual"))return"processual-civil"
if(C.b.k(x,"direito do trabalho"))return"trabalhista"
if(C.b.k(x,"direito tributario"))return"tributario"
if(C.b.k(x,"direito administrativo"))return"administrativo"
if(C.b.k(x,"direito empresarial"))return"empresarial"
if(C.b.k(x,"direito do consumidor"))return"consumidor"
if(C.b.k(x,"direito ambiental"))return"ambiental"
return"civil"},
eXj(d,e){if(e==="todas"||e==="em-alta")return!0
if(e==="latim")return d.f
return d.e===e},
eUM(d){var x=J.dB(y.j.a(C.R.bx(0,d,null)),y.a)
x=new A.ab(x,B.es_(),A.N(x).i("ab<b7.E,kq>")).bK(0,new B.dNP())
x=A.I(x,x.$ti.i("L.E"))
return x},
eUL(d){var x=J.dB(d,y.a)
x=new A.ab(x,B.es_(),A.N(x).i("ab<b7.E,kq>")).bK(0,new B.dNO())
x=A.I(x,x.$ti.i("L.E"))
return x},
eUk(d){var x=J.bI(d,new B.dNm(),y.a)
x=A.I(x,x.$ti.i("at.E"))
return C.R.bn(x,null)},
f0c(d){var x,w=$.eok
if(w!=null){x=w.length
d.$2(x,x)
return A.dC(w,y.y)}x=$.e8i
return x==null?$.e8i=B.au6(d):x},
au6(d){return B.eU7(d)},
eU7(d){var x=0,w=A.m(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$au6=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
s=A.a([],y.P)
r=5000
q=0,n=y.N,m=y.t,l=y.H
case 7:if(!(q<20)){x=9
break}x=10
return A.b($.oJ().uw(D.crJ[q]),$async$au6)
case 10:p=f
i=J
h=s
x=11
return A.b(A.auN(B.es0(),p,null,n,m),$async$au6)
case 11:i.em(h,f)
d.$2(J.aq(s),r)
x=q+1<20?12:13
break
case 12:x=14
return A.b(A.fO(C.Z,null,l),$async$au6)
case 14:case 13:case 8:++q
x=7
break
case 9:o=A.fX(s,y.b)
$.eok=o
v=o
x=1
break
u=2
x=6
break
case 4:u=3
j=t.pop()
$.e8i=null
throw j
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$au6,w)},
eRJ(){var x,w=A.a([],y.P),v=y.N,u=y.S,t=A.K(v,u)
for(x=0;x<18;++x)t.n(0,D.rv[x].a,0)
return new B.apB(w,A.K(v,u),t)},
kq:function kq(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
e0L:function e0L(d){this.a=d},
e0M:function e0M(d){this.a=d},
dNP:function dNP(){},
dNO:function dNO(){},
dNm:function dNm(){},
zm:function zm(d,e){this.c=d
this.a=e},
apB:function apB(d,e,f){var _=this
_.d=d
_.e=!0
_.f=!1
_.r=$
_.w="em-alta"
_.x=24
_.y=e
_.Q=_.z=$
_.as=!1
_.at=f
_.ay=_.ax=null
_.cx=_.CW=_.ch=0
_.db=_.cy=!1
_.c=_.a=_.dy=_.dx=null},
d92:function d92(d){this.a=d},
d8Y:function d8Y(d,e){this.a=d
this.b=e},
d91:function d91(d){this.a=d},
d8Z:function d8Z(d,e){this.a=d
this.b=e},
d90:function d90(d){this.a=d},
d9_:function d9_(d){this.a=d},
d93:function d93(d){this.a=d},
d94:function d94(d){this.a=d},
d9p:function d9p(d){this.a=d},
d8T:function d8T(d){this.a=d},
d8S:function d8S(d,e){this.a=d
this.b=e},
d8U:function d8U(d,e){this.a=d
this.b=e},
d8V:function d8V(d){this.a=d},
d8W:function d8W(d){this.a=d},
d8X:function d8X(d,e){this.a=d
this.b=e},
d95:function d95(d){this.a=d},
d96:function d96(d,e){this.a=d
this.b=e},
d97:function d97(d){this.a=d},
d9e:function d9e(){},
d9c:function d9c(d,e){this.a=d
this.b=e},
d9d:function d9d(d){this.a=d},
d8O:function d8O(d){this.a=d},
d8P:function d8P(){},
d8Q:function d8Q(){},
d8R:function d8R(d,e){this.a=d
this.b=e},
d8N:function d8N(d){this.a=d},
d9k:function d9k(d){this.a=d},
d9l:function d9l(d,e){this.a=d
this.b=e},
d9j:function d9j(d,e){this.a=d
this.b=e},
d9m:function d9m(d){this.a=d},
d9i:function d9i(d,e){this.a=d
this.b=e},
d9n:function d9n(){},
d9o:function d9o(d,e){this.a=d
this.b=e},
d9g:function d9g(d){this.a=d},
d9f:function d9f(d){this.a=d},
d9h:function d9h(d,e){this.a=d
this.b=e},
d9a:function d9a(d){this.a=d},
d99:function d99(d,e){this.a=d
this.b=e},
d9b:function d9b(d){this.a=d},
d98:function d98(d){this.a=d},
N2:function N2(d,e){this.c=d
this.a=e},
b1B:function b1B(d){this.a=d},
a2u:function a2u(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cnp:function cnp(d){this.a=d},
cnq:function cnq(d,e){this.a=d
this.b=e},
cnr:function cnr(d){this.a=d},
cns:function cns(d,e){this.a=d
this.b=e},
aZv:function aZv(d,e){this.c=d
this.a=e},
aUP:function aUP(d,e){this.c=d
this.a=e},
cww:function cww(d,e,f){this.a=d
this.b=e
this.c=f},
cwv:function cwv(){},
cwu:function cwu(d,e){this.a=d
this.b=e},
aDr:function aDr(d,e,f){this.a=d
this.b=e
this.c=f},
aKc:function aKc(d,e,f,g){var _=this
_.c=d
_.d=e
_.r=f
_.a=g},
Gu:function Gu(d,e,f){this.a=d
this.b=e
this.c=f},
aa7:function aa7(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
akV:function akV(d,e,f,g,h,i){var _=this
_.d=$
_.e=d
_.f=$
_.x=_.w=_.r=null
_.y=e
_.b4$=f
_.b2$=g
_.bS$=h
_.b6$=i
_.c=_.a=null},
cq6:function cq6(d){this.a=d},
cq7:function cq7(d){this.a=d},
cpW:function cpW(){},
cq_:function cq_(d,e){this.a=d
this.b=e},
cpY:function cpY(d){this.a=d},
cpZ:function cpZ(d,e){this.a=d
this.b=e},
cpX:function cpX(d,e){this.a=d
this.b=e},
cq0:function cq0(d){this.a=d},
cq5:function cq5(d,e){this.a=d
this.b=e},
cq1:function cq1(d){this.a=d},
cq2:function cq2(d){this.a=d},
cq4:function cq4(d){this.a=d},
cq3:function cq3(d){this.a=d},
aTM:function aTM(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},
asA:function asA(){}},D,U,H,V,W,X,Y,Z,A_,A0,A1,A2,A3,E,A4,I,A5,A6,A7
J=c[1]
A=c[0]
C=c[2]
F=c[1058]
K=c[271]
L=c[449]
M=c[540]
N=c[1016]
O=c[780]
P=c[698]
Q=c[455]
R=c[1054]
S=c[481]
T=c[445]
G=c[588]
B=a.updateHolder(c[96],B)
D=c[1057]
U=c[221]
H=c[138]
V=c[700]
W=c[310]
X=c[859]
Y=c[1059]
Z=c[489]
A_=c[436]
A0=c[160]
A1=c[309]
A2=c[308]
A3=c[307]
E=c[280]
A4=c[430]
I=c[207]
A5=c[251]
A6=c[661]
A7=c[433]
B.kq.prototype={
aJ(){var x=this
return A.a6(["letra",x.a,"palavra",x.b,"significado",x.c,"exemplo_pratico",x.d,"categoria",x.e,"latim",x.f,"traducao_latim",x.r,"popularidade",x.w,"audio_url",x.x],y.N,y.z)}}
B.zm.prototype={
J(){return B.eRJ()}}
B.apB.prototype={
gazB(){var x=this.r
return x===$?this.r=this.a.c:x},
gPR(){var x,w=this.z
if(w===$){x=this.a.c
w=this.z=new A.cq(new A.eu(x,C.dE,C.cu),$.aA())}return w},
gagS(){var x,w,v=this.Q
if(v===$){this.a.toString
x=$.b7x()
w=new I.Xp(x)
v=this.Q=w}return v},
m(){var x=this,w=x.dx
if(w!=null)w.V(0)
w=x.dy
if(w!=null)w.eB(x.gaf5())
x.gagS().i1()
w=x.gPR()
w.a4$=$.aA()
w.Y$=0
x.Z()},
a_5(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$a_5=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gagS().wd(new B.d90(s),new B.d91(s),new B.d92(s)),$async$a_5)
case 7:if(s.c!=null)s.l(new B.d93(s))
u=2
x=6
break
case 4:u=3
o=t.pop()
p=A.a3(o)
if(p instanceof I.T0){r=p
if(s.c==null){x=1
break}s.l(new B.d94(s))
p=s.c.a0(y.q).f
r.toString
p.aQ(A.cZ(null,null,null,null,null,C.t,null,A.d("Permiss\xe3o de microfone negada ou indispon\xedvel",null,null,null,null,null,null,null,null,null),null,C.ab,null,null,null,null,null,null,null,null,null,null))}else throw o
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$a_5,w)},
ah(){var x,w,v=this
v.b5()
if(v.cy)return
v.cy=!0
x=v.c
x.toString
x=A.pc(x,null,y.X)
w=x==null?null:x.p3
v.dy=w
if(w==null||w.gbs(0)===C.bT)$.aM.p1$.push(new B.d9p(v))
else{w.ck()
x=w.dU$
x.b=!0
x.a.push(v.gaf5())
v.dx=A.cD(P.me,v.gbCv())}},
bgS(d){if(d===C.bT)this.aiR()},
aiR(){var x,w=this
if(w.c==null||w.db)return
w.db=!0
x=w.dx
if(x!=null)x.V(0)
x=w.dy
if(x!=null)x.eB(w.gaf5())
w.Ce()},
aC1(d){var x,w,v,u,t,s,r=this
r.d=d;++r.ch
r.ay=r.ax=null
x=A.K(y.N,y.S)
for(w=0;w<18;++w)x.n(0,D.rv[w].a,0)
v=J.S(d)
x.n(0,"todas",v.gD(d))
x.n(0,"em-alta",v.gD(d)<200?v.gD(d):200)
for(v=v.gU(d);v.t();){u=v.gC(v)
t=u.e
s=x.h(0,t)
x.n(0,t,(s==null?0:s)+1)
if(u.f){u=x.h(0,"latim")
x.n(0,"latim",(u==null?0:u)+1)}}r.at=x},
Ce(){return this.bcF()},
bcF(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$Ce=A.i(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:f={}
f.a=D.cBb
u=4
x=7
return A.b(A.bj(),$async$Ce)
case 7:r=a2
q=A.bh(J.w(r.a,"dicionario_juridico_cliques_v1"))
if(q!=null&&q.length!==0){p=y.a.a(C.R.bx(0,q,null))
o=A.K(y.N,y.S)
for(j=J.dw(p),j=j.gU(j);j.t();){n=j.gC(j)
i=n.a
h=A.bb(J.a0(n.b),null)
if(h==null)h=0
J.bv(o,i,h)}s.y=o}J.li(r,"dicionario_juridico_v2_5000")
d=f
x=8
return A.b(B.f0c(new B.d8T(s)),$async$Ce)
case 8:d.a=a2
m=A.bh(J.w(r.a,"dicionario_juridico_delta_v3"))
x=m!=null&&m.length!==0?9:10
break
case 9:d=f
a0=f.a
x=11
return A.b(A.ea4(B.es0(),m,null,y.N,y.y),$async$Ce)
case 11:d.a=s.aHV(a0,a2)
case 10:if(s.c!=null&&J.ch(f.a))s.l(new B.d8U(f,s))
u=2
x=6
break
case 4:u=3
e=t.pop()
l=A.a3(e)
k=A.al(e)
if(s.c!=null)s.l(new B.d8V(s))
x=1
break
x=6
break
case 3:x=2
break
case 6:o=J.bG(f.a)
if(o){if(s.c!=null)s.l(new B.d8W(s))
x=1
break}A.fO(C.p5,new B.d8X(f,s),y.H)
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Ce,w)},
t4(d){return this.bi5(d)},
bi5(b0){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$t4=A.i(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:if(s.c==null){x=1
break}u=4
r=A.a([],y.P)
q=0,d=y.H,a0=y.j,a1=y.y
case 7:if(!(q<1e4)){x=9
break}p=null
u=11
a2=$.b5().b
a2===$&&A.e()
x=14
return A.b(a2.a3("dicionario_juridico").aB(0,"letra,palavra,significado,exemplo_pratico,categoria,latim,traducao_latim,popularidade,audio_url").cl(0,"palavra",!0).iV(q,q+999).aH(0,C.bf),$async$t4)
case 14:p=b2
u=4
x=13
break
case 11:u=10
a6=t.pop()
o=A.a3(a6)
n=A.al(a6)
a2=$.b5().b
a2===$&&A.e()
x=15
return A.b(a2.a3("dicionario_juridico").aB(0,"letra,palavra,significado,exemplo_pratico").cl(0,"palavra",!0).iV(q,q+999).aH(0,C.bf),$async$t4)
case 15:a4=b2
p=a4
x=13
break
case 10:x=4
break
case 13:x=16
return A.b(A.auN(B.f1y(),p,null,a0,a1),$async$t4)
case 16:m=b2
J.em(r,m)
if(J.aq(m)<1000){x=9
break}x=17
return A.b(A.fO(C.Z,null,d),$async$t4)
case 17:case 8:q+=1000
x=7
break
case 9:if(J.aq(r)===0||s.c==null){x=1
break}d=J.bG(s.d)?b0:s.d
l=s.aHV(d,r)
d=y.N
k=A.K(d,y.b)
for(a0=J.ag(b0);a0.t();){j=a0.gC(a0)
J.bv(k,j.y,j)}i=k
k=r
a0=A.a2(k).i("V<1>")
a5=A.I(new A.V(k,new B.d95(i),a0),a0.i("L.E"))
h=a5
x=18
return A.b(A.bj(),$async$t4)
case 18:g=b2
a8=g
a9="dicionario_juridico_delta_v3"
x=20
return A.b(A.ea4(B.f1x(),h,null,a1,d),$async$t4)
case 20:x=19
return A.b(a8.aW("String",a9,b2),$async$t4)
case 19:if(s.c!=null)s.l(new B.d96(s,l))
u=2
x=6
break
case 4:u=3
a7=t.pop()
f=A.a3(a7)
e=A.al(a7)
if(s.c!=null&&J.bG(s.d))s.l(new B.d97(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$t4,w)},
aHV(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=A.K(y.N,y.b)
for(x=J.ag(d);x.t();){w=x.gC(x)
m.n(0,w.y,w)}for(x=J.ag(e);x.t();){w=x.gC(x)
v=w.y
u=m.h(0,v)
if(!(u==null||w.x.length!==0)){t=w.a
s=w.b
r=w.c
w=w.d
q=u.e
p=u.f
o=u.r
n=u.w
o=B.elc(t,s,r,w,u.x,q,p,n,o)
w=o}m.n(0,v,w)}x=m.$ti.i("bs<2>")
m=A.I(new A.bs(m,x),x.i("L.E"))
C.c.bh(m,new B.d9e())
return m},
gbri(){var x,w,v,u=this,t=B.b5l(C.b.q(u.gazB())),s=""+u.ch+"|"+u.w+"|"+t+"|"+u.CW,r=u.ax
if(r!=null&&u.ay===s)return r
x=J.bM(u.d,new B.d9c(u,t))
w=A.I(x,x.$ti.i("L.E"))
if(u.w==="em-alta"&&t.length===0){C.c.bh(w,new B.d9d(u))
v=A.bV(w,0,A.cu(200,"count",y.S),A.a2(w).c).bv(0)
u.ax=v
u.ay=s
return v}u.ax=w
u.ay=s
return w},
ax4(d){var x=this,w=null,v=x.y,u=d.z,t=v.h(0,u)
v.n(0,u,(t==null?0:t)+1);++x.CW
A.bj().b9(new B.d8O(x),y.E)
v=$.b5().b
v===$&&A.e()
u=y.z
v.h7("increment_dicionario_click",A.a6(["p_palavra",d.b],y.N,u),u).d3(new B.d8P(),new B.d8Q(),y.c)
u=x.c
u.toString
A.dI(C.y,w,new B.d8R(x,d),w,u,!0,!0,!0,C.pV,w,w,!1,!1,y.H)},
A(a0){var x,w,v,u,t,s,r=this,q=null,p="PlayfairDisplay",o=A.ad(a0,C.X,y.w).w.a.a>=1024,n=o?32:20,m=r.gbri(),l=r.at,k=A.Dc(a0),j=A.b8(q,A.v(q,q,C.h,q,q,new A.t(q,q,A.ai(C.f.j(0.1),34),q,q,q,C.af),q,256,q,q,q,q,q,256),q,q,q,-64,-64,q),i=A.b8(q,A.am(C.dh,C.f.j(0.07),q,q,q,80),q,q,q,32,28,q),h=A.b4(q,!0,q,new A.dV(new B.d9k(a0),"Voltar",q),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,"Voltar",q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,C.S,q),g=A.d("Dicion\xe1rio Jur\xeddico",q,1,q,q,q,A.ae(q,q,C.f,q,q,q,q,q,p,q,q,o?34:26,C.bG,q,C.q,q,1.05,!0,q,q,q,q,q,q,q,q),q,q,q),f=A.v(q,q,C.h,q,q,new A.t(C.f.j(0.7),q,q,A.r(999),q,q,C.l),q,36,q,q,q,q,q,2),e=J.ch(r.d)?""+J.aq(r.d)+" termos do Direito explicados em linguagem simples, com exemplo pr\xe1tico.":"Termos do Direito explicados em linguagem simples, com exemplo pr\xe1tico.",d=y.p
k=A.v(q,new A.aK(C.Q,q,C.Y,C.t,A.a([j,i,D.dA8,S.w4,new A.B(new A.P(n,20,n,36),A.x(A.a([h,C.bJ,D.bxb,C.M,new A.cM(C.aV,C.a2,C.h,g,q),C.z,A.F(A.a([f,C.ah,A.a1(A.d(e,q,2,C.x,q,q,A.ae(q,q,C.f.j(0.85),q,q,q,q,q,p,q,q,14,C.bG,q,q,q,1.4,!0,q,q,q,q,q,q,q,q),q,q,q),1)],d),C.i,q,C.d,C.e,0,q)],d),C.n,q,C.d,C.e,0,C.j),q)],d),q),C.a0,q,q,D.aKI,q,k,q,q,q,q,q,q)
j=o?A.F(A.a([D.baV,new A.a9(560,q,r.azP(),q)],d),C.i,q,C.d,C.e,0,q):A.x(A.a([D.aBn,C.J,r.azP()],d),C.n,q,C.d,C.e,0,C.j)
j=A.v(q,j,C.h,C.C,q,q,q,q,q,C.W,new A.P(n,20,n,20),q,q,q)
i=A.a([],d)
for(x=0;x<18;++x){w=D.rv[x]
h=w.a
g=r.w===h?C.bl:C.C
f=new A.ao(999,999)
v=new A.av(C.f.j(0.1),1,C.D,-1)
e=l.h(0,h)
if(e==null)e=0
h=r.w===h?C.f:C.a4
i.push(new A.B(A4.iO,A.ca(q,A.v(q,A.d(w.b+" "+e,q,q,q,q,q,new A.u(!0,h,q,q,q,q,12.5,C.q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),C.h,q,q,new A.t(g,q,new A.br(v,v,v,v),new A.aD(f,f,f,f),q,q,C.l),q,q,q,q,G.yo,q,q,q),C.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new B.d9l(r,w),q,q,q,q,q,q,q,q,q,q,q,!1,C.at),q))}i=A.dp(A.F(i,C.i,q,C.d,C.e,0,q),q,C.E,D.fnm,q,C.ep,q,!1,C.a9)
h=A.a([],y.h)
for(g=y.S,f=A.bV(D.rv,0,A.cu(10,"count",g),y.W),e=f.$ti,f=new A.b9(f,f.gD(0),e.i("b9<at.E>")),e=e.i("at.E");f.t();){w=f.d
if(w==null)w=e.a(w)
u=w.b
t=l.h(0,w.a)
h.push(new H.a0E(u,C.bl,1+C.k.K((t==null?0:t)/500,0,1)))}g=A.as(g)
s=0
for(;;){if(!(s<10))break
if(D.rv[s].a===r.w)g.E(0,s);++s}h=H.ee9(240,new B.d9m(r),34,g,h)
if(r.e&&J.bG(r.d))g="Carregando termos em lotes... "+r.cx+" de 5000"
else{g=m.length
f=g===1?"termo":"termos"
f=""+g+" "+f
g=f}g=A.a([new E.dm(k,q),new E.dm(j,q),new E.dm(new A.B(new A.P(n,24,0,0),A.x(A.a([i,C.J,h,C.J,A.d(g,q,q,q,q,q,A.ae(q,q,C.f.j(0.45),q,q,q,q,q,q,q,q,11,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),C.z],d),C.n,q,C.d,C.e,0,C.j),q),q)],d)
if(r.e&&J.bG(r.d))g.push(new A.iJ(new A.P(n,0,n,110),new A.ry(new A.po(new B.d9n(),4,!0,!0,!0,0,A.xI(),q),q),q))
else if(r.f&&J.bG(r.d))g.push(new E.dm(A0.eg_(r.gbrh()),q))
else{k=m.length
if(k===0){k=A.r(28)
j=A.ai(C.f.j(0.1),1)
i=J.bG(r.d)?"Os termos est\xe3o sendo preparados. Volte daqui a pouco.":"Nenhum termo encontrado para essa busca."
g.push(new A.iJ(new A.P(n,0,n,110),new E.dm(A.v(q,A.x(A.a([D.bt2,C.z,A.d(i,q,q,q,q,q,A.ae(q,q,C.f.j(0.6),q,q,q,q,q,q,q,q,14,q,q,q,q,q,!0,q,q,q,q,q,q,q,q),C.I,q,q)],d),C.i,q,C.d,C.e,0,C.j),C.h,q,q,new A.t(C.y,q,j,k,q,q,C.l),q,q,q,q,Q.yv,q,q,1/0),q),q))}else{j=r.x
i=k>j
if(i)k=j
j=i?1:0
g.push(new A.iJ(new A.P(n,0,n,110),new A.ry(new A.po(new B.d9o(r,m),k+j,!1,!0,!0,0,A.xI(),q),q),q))}}return A.v(q,E.oc(q,q,q,C.qi,g),C.h,C.L,q,q,q,q,q,q,q,q,q,q)},
azP(){var x=this,w=null,v=A.r(999),u=A.ai(C.f.j(0.15),1),t=A.v(w,O.ve,C.h,w,w,D.aKP,w,40,w,D.b5S,w,w,w,40),s=x.gPR(),r=x.as?"Ouvindo...":"Ex.: usucapi\xe3o, habeas corpus, dolo",q=y.p
r=A.a([t,A.a1(A.d5(w,C.u,!1,w,!0,C.t,w,A.d7(),s,w,w,w,w,w,2,A.en(w,C.jV,w,C.e5,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.ae(w,w,C.f.j(0.65),w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),r,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),C.E,!0,w,w,!0,w,!1,w,C.aT,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new B.d9a(x),w,w,w,!1,w,w,!1,w,!0,w,C.ao,w,w,w,w,w,w,w,w,w,w,w,C.l5,!0,C.ag,w,C.b0,w,w,w,w),1)],q)
if(x.gazB().length!==0)r.push(A.bd(w,w,w,w,D.bB1,w,w,new B.d9b(x),w,w,w,"Limpar busca",w))
v=A.a([A.a1(A.v(w,A.F(r,C.i,w,C.d,C.e,0,w),C.h,w,w,new A.t(C.C,w,u,v,w,w,C.l),w,54,w,w,w,w,w,w),1)],q)
if(x.as)C.c.v(v,A.a([C.N,D.dcZ],q))
v.push(C.N)
u=x.as
t=u?C.cZ:C.bl
v.push(A.ca(w,A.v(w,A.am(u?R.a3l:A6.pi,C.f,w,w,w,22),C.h,w,w,new A.t(t,w,w,w,w,w,C.af),w,54,w,w,w,w,w,54),C.E,!1,D.fjM,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.gbgk(),w,w,w,w,w,w,w,w,w,w,w,!1,C.at))
return A.F(v,C.i,w,C.d,C.e,0,w)}}
B.N2.prototype={
A(d){var x=null,w=C.bl.j(0.14),v=A.r(999),u=A.ai(C.bl.j(0.28),1)
return A.v(x,A.d(this.c,x,x,x,x,x,D.awh,x,x,x),C.h,x,x,new A.t(w,x,u,v,x,x,C.l),x,x,x,x,C.nL,x,x,x)}}
B.b1B.prototype={
A(d){var x=null
return A.x(A.a([A.d("Buscar termo",x,x,x,x,x,A.ae(x,x,C.f.j(0.95),x,x,x,x,x,x,x,x,16,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),C.aO,A.d("Digite a palavra ou fale, a gente explica sem juridiqu\xeas",x,x,x,x,x,A.ae(x,x,C.f.j(0.5),x,x,x,x,x,x,x,x,12.5,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),C.n,x,C.d,C.e,0,C.j)}}
B.a2u.prototype={
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=J.bM(k.d,new B.cnp(k))
i=A.k8(i,6,i.$ti.i("L.E"))
x=A.I(i,A.N(i).i("L.E"))
i=A.ad(d,C.X,y.w).w
w=k.c
v=w.b
u=y.p
t=A.v(j,A.F(A.a([A.a1(A.x(A.a([D.ema,C.ai,A.d(v,j,j,j,j,j,N.awm,j,j,j)],u),C.n,j,C.d,C.e,0,C.j),1),A.bd(j,j,j,j,D.bzp,j,j,new B.cnq(k,d),j,j,j,"Copiar termo",j),A.bd(j,j,j,j,A_.eK,j,j,new B.cnr(d),j,j,j,"Fechar",j)],u),C.i,j,C.d,C.e,0,j),C.h,j,j,D.aJZ,j,j,j,j,D.b8K,j,j,1/0)
s=A.a([new B.N2(B.e0K(w.e),j)],u)
if(w.f)s.push(D.aBk)
r=w.x.length!==0
if(r)s.push(D.fwo)
s=A.a([A.cH(C.aH,s,C.b1,j,6,6)],u)
q=w.r
if(q.length!==0)C.c.v(s,A.a([C.a8,A.d("Tradu\xe7\xe3o: "+q,j,j,j,j,j,A.ae(j,j,C.f.j(0.82),j,j,j,j,j,j,j,j,15,C.bG,j,j,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],u))
s.push(C.J)
if(r)s.push(new B.aUP(w,j))
else s.push(D.elw)
s.push(C.bp)
s.push(D.eop)
s.push(C.a_)
s.push(A.d(w.c,j,j,j,j,j,A.ae(j,j,C.f.j(0.9),j,j,j,j,j,j,j,j,16,j,j,j,j,1.65,!0,j,j,j,j,j,j,j,j),j,j,j))
w=w.d
if(w.length!==0){r=C.bl.j(0.1)
q=A.r(18)
p=A.ai(C.bl.j(0.25),1)
o=A.a([],y.B)
if(C.b.cc(w.toLowerCase(),v.toLowerCase())>=0)o.push(new B.aDr(C.b.cc(w.toLowerCase(),v.toLowerCase()),C.b.cc(w.toLowerCase(),v.toLowerCase())+v.length,C.cN))
C.c.v(s,A.a([C.iA,D.eoU,C.a_,A.v(j,new B.aKc(w,o,A.ae(j,j,C.f.j(0.88),j,j,j,j,j,j,j,j,15,j,j,j,j,1.6,!0,j,j,j,j,j,j,j,j),j),C.h,j,j,new A.t(r,j,p,q,j,j,C.l),j,j,j,j,C.ee,j,j,j)],u))}if(x.length!==0){w=A.a([],u)
for(v=x.length,n=0;n<x.length;x.length===v||(0,A.J)(x),++n){m=x[n]
r=new A.ao(999,999)
l=new A.av(C.f.j(0.1),1,C.D,-1)
w.push(A.ca(j,A.v(j,A.d(m.b,j,j,j,j,j,C.iC,j,j,j),C.h,j,j,new A.t(C.C,j,new A.br(l,l,l,l),new A.aD(r,r,r,r),j,j,C.l),j,j,j,j,G.yo,j,j,j),C.E,!1,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,j,new B.cns(k,m),j,j,j,j,j,j,j,j,j,j,j,!1,C.at))}C.c.v(s,A.a([C.iA,D.es4,C.z,A.cH(C.aH,w,C.b1,j,8,8)],u))}return new B.aZv(new A.a9(j,i.a.b*0.88,A.x(A.a([t,A.a1(A.bu(!0,j,s,j,j,D.b8L,j,j,C.B,!1),1)],u),C.i,j,C.d,C.e,0,C.j),j),j)}}
B.aZv.prototype={
A(d){return U.bzF(this.c,null)}}
B.aUP.prototype={
A(d){var x=$.cR()
return new A.q5(new B.cww(this,x,A.ad(d,C.ak,y.w).w.ax),null,x,null)}}
B.aDr.prototype={}
B.aKc.prototype={
A(d){var x,w,v,u,t=A.a([],y.x)
for(x=this.d,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
t.push(new B.Gu(u.a,u.b,u.c))}return new B.aa7(this.c,t,null,null,this.r,D.aWP,0.55,900,null)}}
B.Gu.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.Gu&&e.a===this.a&&e.b===this.b&&e.c.u(0,this.c)},
gG(d){return A.aU(this.a,this.b,this.c,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
B.aa7.prototype={
J(){return new B.akV(new A.dR(0,$.aA()),C.Z,A.as(y.C),null,1,!1)}}
B.akV.prototype={
gCI(){var x,w,v,u,t=this,s=t.f
if(s===$){x=A.K(y.D,y.i)
for(w=t.a.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u)x.n(0,w[u],1/0)
t.f!==$&&A.aW()
t.f=x
s=x}return s},
a1(){var x,w=this
w.a7()
x=w.mL(w.gbC0())
w.d!==$&&A.bQ()
w.d=x},
aI(d){var x,w,v,u,t,s=this
s.aS(d)
if(d.c!==s.a.c)s.gCI().a9(0)
x=s.c
x.toString
x=A.bO(x,C.ak)
x=x==null?null:x.ax
w=x===!0
for(x=s.a.d,v=x.length,u=0;u<x.length;x.length===v||(0,A.J)(x),++u){t=x[u]
s.gCI().bu(0,t,new B.cq6(w))}if(w){x=s.gCI()
x.cP(x,new B.cq7(s))}if(!w){x=s.d
x===$&&A.e()
x=x.a==null}else x=!1
if(x){s.y=C.Z
x=s.d
x===$&&A.e()
x.ha(0)}},
bC1(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=C.k.K((d.a-m.y.a)/1e6,0,0.05)
m.y=d
x=m.gCI()
w=A.I(new A.bz(x,A.N(x).i("bz<1>")),y.D)
v=w.length
u=!1
t=0
for(;t<w.length;w.length===v||(0,A.J)(w),++t){s=w[t]
r=m.bEG(0,s)
q=x.h(0,s)
q.toString
p=Math.min(q,r)
o=!0
if(C.c.k(m.a.d,s)){q=x.h(0,s)
q.toString
if(q>=r)continue
x.n(0,s,p+l*m.a.y)
u=o}else{n=p-l*m.a.y*1.8
if(n<=0)x.I(0,s)
else{x.n(0,s,n)
u=o}}}x=m.e
x.sB(0,x.a+1)
if(!u){x=m.d
x===$&&A.e()
x.aR(0)}},
aji(d){var x,w,v,u,t,s,r,q,p,o,n=this.r
if(n==null)return C.G2
x=A.a([],y.T)
for(w=n.xx(A.hF(C.au,C.m.K(d.a,0,this.a.c.length),C.m.K(d.b,0,this.a.c.length),!1)),v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=t.a
r=t.b
q=t.c
p=t.d
o=new A.ac(s,r,q,p)
if(q-s<0.5)continue
if(x.length!==0){s=C.c.gam(x)
q=s.b
r=Math.abs(q+(s.d-q)/2-(r+(p-r)/2))<2
s=r}else s=!1
if(s)C.c.sam(x,C.c.gam(x).jG(o))
else x.push(o)}return x},
bEG(d,e){return C.c.c1(this.aji(e),0,new B.cpW())},
aG1(d){var x=this.r,w=x.fJ(d)
return x.b.a.c.kj(w)},
aND(d){var x,w,v,u,t,s,r=this,q=r.w
if(q==null)return
x=r.aG1(d)
w=r.r.b.a.c.kj(new A.cA(q,C.au))
v=Math.min(w.a,x.a)
u=Math.max(w.b,x.b)
t=r.a
for(;;){if(!(u>v&&C.b.q(t.c[u-1]).length===0))break;--u}for(;;){if(!(v<u&&C.b.q(t.c[v]).length===0))break;++v}s=new B.Gu(v,u,t.w)
if(!s.u(0,r.x))r.l(new B.cq_(r,s))},
aG0(){var x,w=this,v=w.x
w.w=null
if(v==null)return
w.l(new B.cpY(w))
if(v.b<=v.a)return
w.gCI().n(0,v,1/0)
x=w.a.e
if(x!=null)x.$1(v)
if(!C.c.k(w.a.d,v))$.aM.p1$.push(new B.cpZ(w,v))},
bUB(d){var x,w,v
for(x=this.a.d,w=A.a2(x).i("e0<1>"),x=new A.e0(x,w),x=new A.b9(x,x.gD(0),w.i("b9<at.E>")),w=w.i("at.E");x.t();){v=x.d
if(v==null)v=w.a(v)
if(C.c.aN(this.aji(v),new B.cq0(d))){x=this.a.f
if(x!=null)x.$1(v)
return}}},
m(){var x=this,w=x.d
w===$&&A.e()
w.m()
w=x.e
w.a4$=$.aA()
w.Y$=0
w=x.r
if(w!=null)w.m()
x.b9k()},
A(d){var x,w,v,u,t,s,r=this,q=null,p=d.a0(y.U)
if(p==null)p=C.hS
x=p.w.c3(r.a.r)
p=A.a([],y.s)
for(w=r.a.d,v=w.length,u=0;u<w.length;w.length===v||(0,A.J)(w),++u){t=w[u]
s=r.a.c
p.push(C.b.a_(s,C.m.K(t.a,0,s.length),C.m.K(t.b,0,r.a.c.length)))}w=r.a.c
p=p.length===0?q:"Highlighted: "+C.c.a5(p,"; ")
return A.b4(q,q,q,A.d9(new B.cq5(r,x)),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,w,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,C.S,p)}}
B.aTM.prototype={
ag(d,e){var x,w,v=this
for(x=v.b.gCI(),x=new A.by(x,A.N(x).i("by<1,2>")).gU(0);x.t();){w=x.d
v.aNF(d,w.a,w.b)}x=v.d
if(x!=null)v.aNF(d,x,1/0)
v.c.ag(d,C.G)},
aNF(d,a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=$.ar(),e=A.aC()
e.r=a0.c.j(this.e).gB(0)
for(x=A.h1(this.b.aji(a0),0,y.A),w=J.ag(x.a),x=x.b,v=new A.fP(w,x),u=y.v,f=f.r,t=a1;v.t();t=o){s=v.c
s=s>=0?new A.W(x+s,w.gC(w)):A.az(A.de())
r=s.b
if(t<=0)return
q=r.a
p=r.c-q
o=t-p
n=r.d
m=r.b
l=(n-m)*0.12
k=q-2.5
m+=l
p=q+Math.min(p,t)+2.5
n-=l*0.55
j=(n-m)*0.13
i=(s.a&1)===0?0.8:-0.8
s=A.a([],u)
q=new A.bi(f,C.a7,null,null,s)
s.push(new A.c3(k+j,m+i))
q.bC()
h=k+(p-k)/2
m=new A.ec(h,m-i,p+j,m)
s.push(m)
g=q.f
if(g!=null)m.bw(g)
q.bC()
p=new A.aY(p-j,n+i*0.5)
s.push(p)
m=q.f
if(m!=null)p.bw(m)
q.bC()
p=new A.ec(h,n+i,k-j,n)
s.push(p)
n=q.f
if(n!=null)p.bw(n)
q.bC()
p=new A.di()
s.push(p)
s=q.f
if(s!=null)p.bw(s)
q.bC()
d.b0(q,e)}},
bj(d){return!0}}
B.asA.prototype={
aT(){var x=this
x.ba()
x.dQ()
x.b4$.ar(0,x.gdR())},
ah(){var x,w,v,u,t=this
t.b5()
x=t.c
x.toString
t.bS$=A1.fo(x)
x=t.c
x.toString
w=A2.ft(x)
if(t.b6$&&!w)for(x=t.b4$,x=A.cd(x,x.r,A.N(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b6$=w},
m(){var x=this,w=x.b2$
if(w!=null)w.T(0,x.gdI())
x.b2$=null
x.Z()}}
var z=a.updateTypes(["C(kq)","aa<~>()","~()","p(kq,kq)","X<c,@>(kq)","~(mI)","a2u(A)","~(kq)","~(aS)","C(Gu,M)","kq(X<c,@>)","O<kq>(c)","O<kq>(O<@>)","c(O<kq>)"])
B.e0L.prototype={
$1(d){return d.a===this.a},
$S:235}
B.e0M.prototype={
$0(){return new A.W(this.a,"Direito")},
$S:1467}
B.dNP.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
B.dNO.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
B.dNm.prototype={
$1(d){return d.aJ()},
$S:z+4}
B.d92.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.d8Y(x,d))},
$S:2}
B.d8Y.prototype={
$0(){var x,w=this.a
w.as=!0
x=this.b
w.r=x
w.gPR().sd8(0,x)},
$S:0}
B.d91.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new B.d8Z(x,d))},
$S:2}
B.d8Z.prototype={
$0(){var x,w=this.a
w.as=!1
x=this.b
w.r=x
w.gPR().sd8(0,x)},
$S:0}
B.d90.prototype={
$1(d){var x=null,w=this.a
if(w.c==null)return
w.l(new B.d9_(w))
w.c.a0(y.q).f.aQ(A.cZ(x,x,x,x,x,C.t,x,A.d(d,x,x,x,x,x,x,x,x,x),x,C.ab,x,x,x,x,x,x,x,x,x,x))},
$S:2}
B.d9_.prototype={
$0(){return this.a.as=!1},
$S:0}
B.d93.prototype={
$0(){var x=this.a
return x.as=x.gagS().b},
$S:0}
B.d94.prototype={
$0(){return this.a.as=!1},
$S:0}
B.d9p.prototype={
$1(d){return this.a.aiR()},
$S:4}
B.d8T.prototype={
$2(d,e){var x=this.a
if(x.c==null)return
if(d===e||C.m.a2(d,1000)===0)x.l(new B.d8S(x,d))},
$S:156}
B.d8S.prototype={
$0(){return this.a.cx=this.b},
$S:0}
B.d8U.prototype={
$0(){var x=this.b,w=this.a
x.aC1(w.a)
x.cx=J.aq(w.a)
x.f=x.e=!1},
$S:0}
B.d8V.prototype={
$0(){var x=this.a
x.e=!1
x.f=J.bG(x.d)},
$S:0}
B.d8W.prototype={
$0(){return this.a.e=!1},
$S:0}
B.d8X.prototype={
$0(){return this.b.t4(this.a.a)},
$S:3}
B.d95.prototype={
$1(d){var x=this.a.h(0,d.y)
return x==null||x.c!==d.c||x.d!==d.d||x.x!==d.x},
$S:z+0}
B.d96.prototype={
$0(){var x=this.a
x.aC1(this.b)
x.e=!1},
$S:0}
B.d97.prototype={
$0(){var x=this.a
x.e=!1
x.f=!0},
$S:0}
B.d9e.prototype={
$2(d,e){return C.b.ad(d.y,e.y)},
$S:z+3}
B.d9c.prototype={
$1(d){var x
if(!B.eXj(d,this.a.w))return!1
x=this.b
if(x.length===0)return!0
return C.b.k(d.Q,x)},
$S:z+0}
B.d9d.prototype={
$2(d,e){var x,w=this.a,v=w.y.h(0,d.z)
if(v==null)v=0
w=w.y.h(0,e.z)
x=C.m.ad((w==null?0:w)*1000+e.w,v*1000+d.w)
return x!==0?x:C.b.ad(d.y,e.y)},
$S:z+3}
B.d8O.prototype={
$1(d){return d.aW("String","dicionario_juridico_cliques_v1",C.R.bn(this.a.y,null))},
$S:541}
B.d8P.prototype={
$1(d){},
$S:15}
B.d8Q.prototype={
$1(d){},
$S:15}
B.d8R.prototype={
$1(d){var x=this.a
return new B.a2u(this.b,x.d,new B.d8N(x),null)},
$S:z+6}
B.d8N.prototype={
$1(d){var x=this.a,w=x.c
w.toString
A.af(w,!1).aK(null)
x.ax4(d)},
$S:z+7}
B.d9k.prototype={
$0(){return A.dy(this.a)},
$S:0}
B.d9l.prototype={
$0(){var x=this.a
return x.l(new B.d9j(x,this.b))},
$S:0}
B.d9j.prototype={
$0(){var x=this.a
x.w=this.b.a
x.x=24},
$S:0}
B.d9m.prototype={
$1(d){var x=this.a
return x.l(new B.d9i(x,d))},
$S:26}
B.d9i.prototype={
$0(){var x=this.a
x.w=D.rv[this.b].a
x.x=24},
$S:0}
B.d9n.prototype={
$2(d,e){var x=null
return A.v(x,x,C.h,x,x,new A.t(C.f.j(0.06),x,x,A.r(20),x,x,C.l),x,86,x,C.bm,x,x,x,x)},
$S:138}
B.d9o.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.x
if(e>=o)return new A.B(X.MU,A.fu(A.d("Mostrar mais termos ("+(this.b.length-o)+" restantes)",q,q,q,q,q,q,q,q,q),q,new B.d9g(p),q),q)
x=this.b[e]
o=A.r(20)
w=A.ai(C.f.j(0.08),1)
v=y.p
u=A.a([A.a1(A.d(x.b,q,q,q,q,q,Z.dN,q,q,q),1)],v)
t=x.a
if(t.length!==0){s=C.bl.j(0.18)
r=A.r(999)
u.push(A.v(q,A.d(t.toUpperCase(),q,q,q,q,q,D.awh,q,q,q),C.h,q,q,new A.t(s,q,q,r,q,q,C.l),q,q,q,q,C.he,q,q,q))}u=A.F(u,C.i,q,C.d,C.e,0,q)
t=A.d(x.c,q,2,C.x,q,q,A.ae(q,q,C.f.j(0.65),q,q,q,q,q,q,q,q,13.5,q,q,q,q,1.45,!0,q,q,q,q,q,q,q,q),q,q,q)
s=A.a([new B.N2(B.e0K(x.e),q)],v)
if(x.f)s.push(D.aBk)
if(x.x.length!==0)s.push(D.fwn)
return new A.da(A.ca(q,A.v(q,A.x(A.a([u,C.ai,t,C.a_,A.cH(C.aH,s,C.b1,q,6,6)],v),C.n,q,C.d,C.e,0,C.j),C.h,q,q,new A.t(C.y,q,w,o,q,q,C.l),q,q,q,C.bm,C.ee,q,q,1/0),C.E,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new B.d9h(p,x),q,q,q,q,q,q,q,q,q,q,q,!1,C.at),q)},
$S:315}
B.d9g.prototype={
$0(){var x=this.a
return x.l(new B.d9f(x))},
$S:0}
B.d9f.prototype={
$0(){return this.a.x+=24},
$S:0}
B.d9h.prototype={
$0(){return this.a.ax4(this.b)},
$S:0}
B.d9a.prototype={
$1(d){var x=this.a
return x.l(new B.d99(x,d))},
$S:2}
B.d99.prototype={
$0(){var x=this.a
x.r=this.b
x.x=24},
$S:0}
B.d9b.prototype={
$0(){var x=this.a
return x.l(new B.d98(x))},
$S:0}
B.d98.prototype={
$0(){var x=this.a
x.r=""
x.gPR().cm(0,C.bO)},
$S:0}
B.cnp.prototype={
$1(d){var x=this.a.c
if(d.b!==x.b)if(d.e!==x.e)x=x.f&&d.f
else x=!0
else x=!1
return x},
$S:z+0}
B.cnq.prototype={
$0(){var x=0,w=A.m(y.H),v=this,u
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:u=v.a.c
x=2
return A.b(A.oa(new A.mP(u.b+"\n\n"+u.c)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.a0(y.q).f.aQ(D.dYE)
return A.k(null,w)}})
return A.l($async$$0,w)},
$S:3}
B.cnr.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.cns.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
B.cww.prototype={
$2(d,e){var x,w,v=null,u=this.b,t=u.gfe()
t=t==null?v:t.a
x=this.a
w=this.c?C.Z:C.eG
u=t==="dicionario:"+x.c.z?D.ddl:new A.a9(1/0,56,W.dd(A7.k9,D.fjD,D.esg,new B.cwu(x,u),A.c_(v,v,v,v,v,v,v,C.Ii,v,v,v,v,v,v)),D.fnX)
return new A.fb(u,w,v,C.aw,C.hw,new B.cwv(),A.hW(),v)},
$S:616}
B.cwv.prototype={
$2(d,e){var x=y.Y
return new A.dK(e,!1,A.lw(C.v,d,null,new A.b_(e,new A.aL(0.96,1,x),x.i("b_<bp.T>"))),null)},
$S:67}
B.cwu.prototype={
$0(){var x=null,w=this.a.c
return this.b.kF(A.a([K.oY(x,x,x,C.bl,L.f8,x,x,!1,x,x,M.lv,"dicionario:"+w.z,!1,!0,x,w.c,x,"Dicion\xe1rio Jur\xeddico, "+B.e0K(w.e),C.et,w.b,C.eO,x,w.x)],y.u))},
$S:0}
B.cq6.prototype={
$0(){return this.a?1/0:0},
$S:160}
B.cq7.prototype={
$2(d,e){return!C.c.k(this.a.a.d,d)},
$S:z+9}
B.cpW.prototype={
$2(d,e){return d+(e.c-e.a)},
$S:1469}
B.cq_.prototype={
$0(){return this.a.x=this.b},
$S:0}
B.cpY.prototype={
$0(){return this.a.x=null},
$S:0}
B.cpZ.prototype={
$1(d){var x=this.a
if(x.c!=null&&!C.c.k(x.a.d,this.b))x.l(new B.cpX(x,this.b))},
$S:4}
B.cpX.prototype={
$0(){return this.a.gCI().I(0,this.b)},
$S:0}
B.cq0.prototype={
$1(d){return d.d7(3).k(0,this.a)},
$S:236}
B.cq5.prototype={
$2(d,e){var x,w,v,u,t=null,s=this.a,r=s.r
if(r!=null)r.m()
r=A.bB(t,t,t,t,t,t,t,t,t,this.b,s.a.c)
x=d.a0(y.I).w
w=A.bO(d,C.bq)
w=w==null?t:w.gbU()
v=A.l5(t,C.c3,t,t,t,r,C.ag,x,t,w==null?C.aM:w,C.bE)
v.Fk(e.b)
s.r=v
r=s.a
x=r.f==null?t:new B.cq1(s)
r=r.e==null?t:new B.cq2(s)
w=v.b
u=w.c
w=w.a.c
w=w.gbf(w)
return A.ca(C.bs,A.cB(t,t,t,new B.aTM(s,v,s.x,s.a.x,s.e),new A.ak(u,w)),C.E,!0,t,t,t,t,t,t,t,t,t,s.gbC_(),new B.cq3(s),new B.cq4(s),r,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,x,t,t,t,t,t,t,t,t,!1,C.at)},
$S:256}
B.cq1.prototype={
$1(d){return this.a.bUB(d.b)},
$S:60}
B.cq2.prototype={
$1(d){var x=this.a,w=d.b
x.w=x.aG1(w).a
x.aND(w)
return null},
$S:239}
B.cq4.prototype={
$1(d){return this.a.aND(d.b)},
$S:295}
B.cq3.prototype={
$1(d){return this.a.aG0()},
$S:294};(function aliases(){var x=B.asA.prototype
x.b9k=x.m})();(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(B,"es_","eNV",10)
x(B,"es0","eUM",11)
x(B,"f1y","eUL",12)
x(B,"f1x","eUk",13)
var u
w(u=B.apB.prototype,"gbgk","a_5",1)
v(u,"gaf5","bgS",5)
w(u,"gbCv","aiR",2)
w(u,"gbrh","Ce",1)
v(u=B.akV.prototype,"gbC0","bC1",8)
w(u,"gbC_","aG0",2)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.T,[B.kq,B.aDr,B.Gu])
w(A.bA,[B.e0L,B.dNP,B.dNO,B.dNm,B.d92,B.d91,B.d90,B.d9p,B.d95,B.d9c,B.d8O,B.d8P,B.d8Q,B.d8R,B.d8N,B.d9m,B.d9a,B.cnp,B.cpZ,B.cq0,B.cq1,B.cq2,B.cq4,B.cq3])
w(A.c7,[B.e0M,B.d8Y,B.d8Z,B.d9_,B.d93,B.d94,B.d8S,B.d8U,B.d8V,B.d8W,B.d8X,B.d96,B.d97,B.d9k,B.d9l,B.d9j,B.d9i,B.d9g,B.d9f,B.d9h,B.d99,B.d9b,B.d98,B.cnq,B.cnr,B.cns,B.cwu,B.cq6,B.cq_,B.cpY,B.cpX])
w(A.Q,[B.zm,B.aa7])
w(A.Z,[B.apB,B.asA])
w(A.co,[B.d8T,B.d9e,B.d9d,B.d9n,B.d9o,B.cww,B.cwv,B.cq7,B.cpW,B.cq5])
w(A.R,[B.N2,B.b1B,B.a2u,B.aZv,B.aUP,B.aKc])
v(B.akV,B.asA)
v(B.aTM,A.bw)
x(B.asA,A3.f6)})()
A.bm(b.typeUniverse,JSON.parse('{"a2u":{"R":[],"h":[]},"zm":{"Q":[],"h":[]},"apB":{"Z":["zm"]},"N2":{"R":[],"h":[]},"b1B":{"R":[],"h":[]},"aZv":{"R":[],"h":[]},"aUP":{"R":[],"h":[]},"aKc":{"R":[],"h":[]},"aa7":{"Q":[],"h":[]},"akV":{"Z":["aa7"]},"aTM":{"bw":[],"aO":[]}}'))
var y=(function rtii(){var x=A.G
return{U:x("mh"),I:x("k2"),t:x("L<kq>"),u:x("o<jl>"),B:x("o<aDr>"),v:x("o<dG>"),T:x("o<ac>"),s:x("o<c>"),h:x("o<a0E>"),P:x("o<kq>"),x:x("o<Gu>"),p:x("o<h>"),y:x("O<kq>"),j:x("O<@>"),a:x("X<c,@>"),w:x("dc"),c:x("bN"),W:x("+(c,c)"),A:x("ac"),N:x("c"),b:x("kq"),D:x("Gu"),Y:x("aL<M>"),O:x("z<c>"),q:x("fC"),C:x("hw"),E:x("C"),i:x("M"),z:x("@"),S:x("p"),X:x("T?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aVX=new A.E(1,0.043137254901960784,0.10588235294117647,0.22745098039215686,C.p)
D.a9O=x([C.oR,C.bl,D.aVX],A.G("o<E>"))
D.c3A=new A.aZ(C.a2,C.aE,C.O,D.a9O,null,null)
D.aJZ=new A.t(null,null,null,C.jW,null,D.c3A,C.l)
D.c4B=new A.aZ(C.aI,C.b2,C.O,D.a9O,C.dJ,null)
D.aKI=new A.t(null,null,null,C.fd,null,D.c4B,C.l)
D.aKP=new A.t(C.bl,null,null,null,null,null,C.af)
D.aWP=new A.E(1,1,0.8470588235294118,0.30196078431372547,C.p)
D.b5S=new A.P(10,0,0,0)
D.b8K=new A.P(24,22,24,22)
D.b8L=new A.P(24,22,24,40)
D.aBn=new B.b1B(null)
D.baV=new A.aQ(1,C.P,D.aBn,null)
D.bt2=new A.a7(C.aU,44,C.cN,null,null,null)
D.bxb=new A.a7(C.aU,30,F.Cu,null,null,null)
D.bzp=new A.a7(Y.a3c,null,C.f,null,null,null)
D.bB1=new A.a7(C.cP,18,C.b9,null,null,null)
D.dG6=new A.W("em-alta","Em alta")
D.dGA=new A.W("latim","Latim")
D.dFy=new A.W("constitucional","Constitucional")
D.dFw=new A.W("civil","Civil")
D.dH8=new A.W("penal","Penal")
D.dF4=new A.W("processual-civil","Processual Civil")
D.dCV=new A.W("processual-penal","Processual Penal")
D.dHJ=new A.W("trabalhista","Trabalhista")
D.dGJ=new A.W("tributario","Tribut\xe1rio")
D.dF7=new A.W("administrativo","Administrativo")
D.dFS=new A.W("empresarial","Empresarial")
D.dFz=new A.W("consumidor","Consumidor")
D.dF8=new A.W("ambiental","Ambiental")
D.dDY=new A.W("previdenciario","Previdenci\xe1rio")
D.dFR=new A.W("eleitoral","Eleitoral")
D.dGi=new A.W("internacional","Internacional")
D.dFH=new A.W("digital","Digital")
D.rv=x([D.dG6,T.SN,D.dGA,D.dFy,D.dFw,D.dH8,D.dF4,D.dCV,D.dHJ,D.dGJ,D.dF7,D.dFS,D.dFz,D.dF8,D.dDY,D.dFR,D.dGi,D.dFH],A.G("o<+(c,c)>"))
D.crJ=x(["assets/dicionario/termos-01.json","assets/dicionario/termos-02.json","assets/dicionario/termos-03.json","assets/dicionario/termos-04.json","assets/dicionario/termos-05.json","assets/dicionario/termos-06.json","assets/dicionario/termos-07.json","assets/dicionario/termos-08.json","assets/dicionario/termos-09.json","assets/dicionario/termos-10.json","assets/dicionario/termos-11.json","assets/dicionario/termos-12.json","assets/dicionario/termos-13.json","assets/dicionario/termos-14.json","assets/dicionario/termos-15.json","assets/dicionario/termos-16.json","assets/dicionario/termos-17.json","assets/dicionario/termos-18.json","assets/dicionario/termos-19.json","assets/dicionario/termos-20.json"],y.s)
D.cBb=x([],y.P)
D.dcZ=new A5.EF(C.cq,"Ouvindo no Dicion\xe1rio",null)
D.fh6=new A.z("dicionario-player-termo",y.O)
D.ddl=new A.abB(null,null,null,null,!0,0,D.fh6)
D.aN4=new A.pO(!1,!1,C.bl,!0,90,!0,!0,null)
D.dA8=new A.dz(0,0,0,0,null,null,D.aN4,null)
D.deu={constitucional:0,civil:1,penal:2,"processual-civil":3,"processual-penal":4,trabalhista:5,tributario:6,administrativo:7,empresarial:8,consumidor:9,ambiental:10,previdenciario:11,eleitoral:12,internacional:13,digital:14}
D.dTg=new A.c5(D.deu,15,A.G("c5<c>"))
D.ekp=new A.H("Copiado",null,null,null,null,null,null,null,null,null,null)
D.dYE=new A.et(D.ekp,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.t,null)
D.awh=new A.u(!0,C.cN,null,null,null,null,11,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.elw=new A.H("Narra\xe7\xe3o deste termo em produ\xe7\xe3o.",null,V.mX,null,null,null,null,null,null,null,null)
D.e2I=new A.u(!0,F.Cu,null,null,null,null,10,C.V,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ema=new A.H("DICION\xc1RIO JUR\xcdDICO",null,D.e2I,null,null,null,null,null,null,null,null)
D.UV=new A.u(!0,C.cN,null,null,null,null,13,C.V,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eop=new A.H("Defini\xe7\xe3o",null,D.UV,null,null,null,null,null,null,null,null)
D.eoU=new A.H("Exemplo pr\xe1tico",null,D.UV,null,null,null,null,null,null,null,null)
D.es4=new A.H("Termos relacionados",null,D.UV,null,null,null,null,null,null,null,null)
D.esg=new A.H("Ouvir termo",null,null,null,null,null,null,null,null,null,null)
D.fjD=new A.z("dicionario-ouvir-termo",y.O)
D.fjM=new A.z("dicionario-busca-voz",y.O)
D.fnm=new A.z("dicionario-alternancia-infinita",y.O)
D.fnX=new A.z("dicionario-botao-ouvir",y.O)
D.aBk=new B.N2("Latim",null)
D.fwn=new B.N2("Com narra\xe7\xe3o",null)
D.fwo=new B.N2("Narra\xe7\xe3o Placid Sandbar",null)})();(function staticFields(){$.eok=null
$.e8i=null})()};
(a=>{a["o8A7C6ZuImKY+xxC/k3GXwQ3pk8="]=a.current})($__dart_deferred_initializers__);