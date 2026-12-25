((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,K,L,M,N,O,C={
e5v(d,e,f,g,h,i,j,k,l){var x=C.aYH(e),w=C.aYH(e),v=A.R("[^a-z0-9]+",!0,!1,!1,!1)
w=A.a6(w,v,"-")
v=A.R("^-+|-+$",!0,!1,!1,!1)
return new C.k4(d,e,f,g,i,j,l,k,h,x,A.a6(w,v,""),C.aYH(e+" "+f+" "+g+" "+l+" "+C.dMx(i)))},
exP(d){var x,w,v,u,t,s,r,q,p=null,o=J.P(d),n=o.h(d,"palavra"),m=n==null?p:J.a2(n)
if(m==null)m=""
n=o.h(d,"significado")
x=n==null?p:J.a2(n)
if(x==null)x=""
n=o.h(d,"categoria")
w=n==null?p:J.a2(n)
if(w==null)w=""
v=o.h(d,"latim")
n=J.fF(v)
if(!n.u(v,!0))u=(v==null?p:n.n(v).toLowerCase())==="true"||B.b.O(x,"Express\xe3o latina")
else u=!0
n=o.h(d,"letra")
n=n==null?p:J.a2(n)
if(n==null)n=""
t=o.h(d,"exemplo_pratico")
t=t==null?p:J.a2(t)
if(t==null)t=""
s=D.dKZ.k(0,w)?w:C.eDW(x)
r=o.h(d,"traducao_latim")
r=r==null?p:J.a2(r)
if(r==null)r=""
q=o.h(d,"popularidade")
q=q==null?p:J.a2(q)
q=A.b7(q==null?"":q,p)
if(q==null)q=0
o=o.h(d,"audio_url")
return C.e5v(n,m,x,t,A.ls(o==null?p:J.a2(o)),s,u,q,r)},
aYH(d){var x,w=A.R("[\xe1\xe0\xe2\xe3\xe4]",!0,!1,!1,!1)
w=A.a6(d.toLowerCase(),w,"a")
x=A.R("[\xe9\xe8\xea\xeb]",!0,!1,!1,!1)
w=A.a6(w,x,"e")
x=A.R("[\xed\xec\xee\xef]",!0,!1,!1,!1)
w=A.a6(w,x,"i")
x=A.R("[\xf3\xf2\xf4\xf5\xf6]",!0,!1,!1,!1)
w=A.a6(w,x,"o")
x=A.R("[\xfa\xf9\xfb\xfc]",!0,!1,!1,!1)
w=A.a6(w,x,"u")
return A.a6(w,"\xe7","c")},
dMx(d){return B.c.eC(D.EQ,new C.dMy(d),new C.dMz(d)).b},
eDW(d){var x=C.aYH(d)
if(B.b.k(x,"direito constitucional"))return"constitucional"
if(B.b.k(x,"direito penal"))return"penal"
if(B.b.k(x,"direito processual"))return"processual-civil"
if(B.b.k(x,"direito do trabalho"))return"trabalhista"
if(B.b.k(x,"direito tributario"))return"tributario"
if(B.b.k(x,"direito administrativo"))return"administrativo"
if(B.b.k(x,"direito empresarial"))return"empresarial"
if(B.b.k(x,"direito do consumidor"))return"consumidor"
if(B.b.k(x,"direito ambiental"))return"ambiental"
return"civil"},
eGX(d,e){if(e==="todas"||e==="em-alta")return!0
if(e==="latim")return d.f
return d.e===e},
eEx(d){var x=J.dx(y.j.a(B.R.bu(0,d,null)),y.a)
x=new A.aa(x,C.ec8(),A.N(x).i("aa<b0.E,k4>")).bE(0,new C.dyT())
x=A.G(x,x.$ti.i("J.E"))
return x},
eEw(d){var x=J.dx(d,y.a)
x=new A.aa(x,C.ec8(),A.N(x).i("aa<b0.E,k4>")).bE(0,new C.dyS())
x=A.G(x,x.$ti.i("J.E"))
return x},
eE5(d){var x=J.bB(d,new C.dyq(),y.a)
x=A.G(x,x.$ti.i("at.E"))
return B.R.bh(x,null)},
eKL(d){var x,w=$.e8w
if(w!=null){x=w.length
d.$2(x,x)
return A.du(w,y.y)}x=$.dTQ
return x==null?$.dTQ=C.apN(d):x},
apN(d){return C.eDT(d)},
eDT(d){var x=0,w=A.l(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$apN=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
s=A.a([],y.P)
r=5000
q=0,n=y.N,m=y.t,l=y.H
case 7:if(!(q<20)){x=9
break}x=10
return A.b($.p9().wv(D.ckL[q]),$async$apN)
case 10:p=f
i=J
h=s
x=11
return A.b(A.aqv(C.ec9(),p,null,n,m),$async$apN)
case 11:i.ei(h,f)
d.$2(J.aq(s),r)
x=q+1<20?12:13
break
case 12:x=14
return A.b(A.fK(B.Z,null,l),$async$apN)
case 14:case 13:case 8:++q
x=7
break
case 9:o=A.fH(s,y.b)
$.e8w=o
v=o
x=1
break
u=2
x=6
break
case 4:u=3
j=t.pop()
$.dTQ=null
throw j
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$apN,w)},
eBv(){var x,w=A.a([],y.P),v=y.N,u=y.S,t=A.H(v,u)
for(x=0;x<18;++x)t.m(0,D.EQ[x].a,0)
return new C.amf(w,A.H(v,u),t)},
k4:function k4(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
dMy:function dMy(d){this.a=d},
dMz:function dMz(d){this.a=d},
dyT:function dyT(){},
dyS:function dyS(){},
dyq:function dyq(){},
yI:function yI(d,e){this.c=d
this.a=e},
amf:function amf(d,e,f){var _=this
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
cWB:function cWB(d){this.a=d},
cWw:function cWw(d,e){this.a=d
this.b=e},
cWA:function cWA(d){this.a=d},
cWx:function cWx(d,e){this.a=d
this.b=e},
cWz:function cWz(d){this.a=d},
cWy:function cWy(d){this.a=d},
cWC:function cWC(d){this.a=d},
cWD:function cWD(d){this.a=d},
cWW:function cWW(d){this.a=d},
cWr:function cWr(d){this.a=d},
cWq:function cWq(d,e){this.a=d
this.b=e},
cWs:function cWs(d,e){this.a=d
this.b=e},
cWt:function cWt(d){this.a=d},
cWu:function cWu(d){this.a=d},
cWv:function cWv(d,e){this.a=d
this.b=e},
cWE:function cWE(d){this.a=d},
cWF:function cWF(d,e){this.a=d
this.b=e},
cWG:function cWG(d){this.a=d},
cWN:function cWN(){},
cWL:function cWL(d,e){this.a=d
this.b=e},
cWM:function cWM(d){this.a=d},
cWm:function cWm(d){this.a=d},
cWn:function cWn(){},
cWo:function cWo(){},
cWp:function cWp(d,e){this.a=d
this.b=e},
cWl:function cWl(d){this.a=d},
cWS:function cWS(d){this.a=d},
cWT:function cWT(d,e){this.a=d
this.b=e},
cWR:function cWR(d,e){this.a=d
this.b=e},
cWU:function cWU(){},
cWV:function cWV(d,e){this.a=d
this.b=e},
cWP:function cWP(d){this.a=d},
cWO:function cWO(d){this.a=d},
cWQ:function cWQ(d,e){this.a=d
this.b=e},
cWJ:function cWJ(d){this.a=d},
cWI:function cWI(d,e){this.a=d
this.b=e},
cWK:function cWK(d){this.a=d},
cWH:function cWH(d){this.a=d},
M1:function M1(d,e){this.c=d
this.a=e},
aVd:function aVd(d){this.a=d},
a1_:function a1_(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cdO:function cdO(d){this.a=d},
cdP:function cdP(d,e){this.a=d
this.b=e},
cdQ:function cdQ(d){this.a=d},
cdR:function cdR(d,e){this.a=d
this.b=e},
aSr:function aSr(d,e){this.c=d
this.a=e},
aO6:function aO6(d,e){this.c=d
this.a=e},
cl8:function cl8(d,e,f){this.a=d
this.b=e
this.c=f},
cl7:function cl7(){},
cl6:function cl6(d,e){this.a=d
this.b=e}},D,P,Q,R,S,T,U,V,W,E,X,Y,Z,G,A_,F,A0,H,A1,I,A2,A3,A4,A5
J=c[1]
A=c[0]
B=c[2]
K=c[675]
L=c[380]
M=c[944]
N=c[406]
O=c[372]
C=a.updateHolder(c[91],C)
D=c[948]
P=c[181]
Q=c[950]
R=c[414]
S=c[364]
T=c[140]
U=c[246]
V=c[755]
W=c[600]
E=c[228]
X=c[358]
Y=c[277]
Z=c[815]
G=c[170]
A_=c[203]
F=c[445]
A0=c[565]
H=c[501]
A1=c[361]
I=c[949]
A2=c[222]
A3=c[376]
A4=c[450]
A5=c[906]
C.k4.prototype={
aE(){var x=this
return A.a5(["letra",x.a,"palavra",x.b,"significado",x.c,"exemplo_pratico",x.d,"categoria",x.e,"latim",x.f,"traducao_latim",x.r,"popularidade",x.w,"audio_url",x.x],y.N,y.z)}}
C.yI.prototype={
K(){return C.eBv()}}
C.amf.prototype={
gaxf(){var x=this.r
return x===$?this.r=this.a.c:x},
gOZ(){var x,w=this.z
if(w===$){x=this.a.c
w=this.z=new A.ci(new A.el(x,B.dC,B.cs),$.aD())}return w},
gaeU(){var x,w,v=this.Q
if(v===$){this.a.toString
x=$.b_V()
w=new G.W3(x)
v=this.Q=w}return v},
p(){var x=this,w=x.dx
if(w!=null)w.T(0)
w=x.dy
if(w!=null)w.ej(x.gad9())
x.gaeU().hQ()
w=x.gOZ()
w.a1$=$.aD()
w.Y$=0
x.a5()},
YS(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$YS=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gaeU().vL(new C.cWz(s),new C.cWA(s),new C.cWB(s)),$async$YS)
case 7:if(s.c!=null)s.l(new C.cWC(s))
u=2
x=6
break
case 4:u=3
o=t.pop()
p=A.a0(o)
if(p instanceof G.RL){r=p
if(s.c==null){x=1
break}s.l(new C.cWD(s))
p=s.c.a_(y.q).f
r.toString
p.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Permiss\xe3o de microfone negada ou indispon\xedvel",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))}else throw o
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$YS,w)},
b6(){var x,w,v=this
v.bL()
if(v.cy)return
v.cy=!0
x=v.c
x.toString
x=A.oF(x,null,y.X)
w=x==null?null:x.p3
v.dy=w
if(w==null||w.gbt(0)===B.co)$.aJ.p1$.push(new C.cWW(v))
else{w.cF()
x=w.eK$
x.b=!0
x.a.push(v.gad9())
v.dx=A.cA(Z.D1,v.gbxM())}},
bcm(d){if(d===B.co)this.agO()},
agO(){var x,w=this
if(w.c==null||w.db)return
w.db=!0
x=w.dx
if(x!=null)x.T(0)
x=w.dy
if(x!=null)x.ej(w.gad9())
w.BN()},
azC(d){var x,w,v,u,t,s,r=this
r.d=d;++r.ch
r.ay=r.ax=null
x=A.H(y.N,y.S)
for(w=0;w<18;++w)x.m(0,D.EQ[w].a,0)
v=J.P(d)
x.m(0,"todas",v.gD(d))
x.m(0,"em-alta",v.gD(d)<200?v.gD(d):200)
for(v=v.gS(d);v.t();){u=v.gC(v)
t=u.e
s=x.h(0,t)
x.m(0,t,(s==null?0:s)+1)
if(u.f){u=x.h(0,"latim")
x.m(0,"latim",(u==null?0:u)+1)}}r.at=x},
BN(){return this.b8b()},
b8b(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$BN=A.h(function(a1,a2){if(a1===1){t.push(a2)
x=u}for(;;)switch(x){case 0:f={}
f.a=D.ctZ
u=4
x=7
return A.b(A.bj(),$async$BN)
case 7:r=a2
q=A.bg(J.w(r.a,"dicionario_juridico_cliques_v1"))
if(q!=null&&q.length!==0){p=y.a.a(B.R.bu(0,q,null))
o=A.H(y.N,y.S)
for(j=J.dj(p),j=j.gS(j);j.t();){n=j.gC(j)
i=n.a
h=A.b7(J.a2(n.b),null)
if(h==null)h=0
J.bo(o,i,h)}s.y=o}J.l5(r,"dicionario_juridico_v2_5000")
d=f
x=8
return A.b(C.eKL(new C.cWr(s)),$async$BN)
case 8:d.a=a2
m=A.bg(J.w(r.a,"dicionario_juridico_delta_v3"))
x=m!=null&&m.length!==0?9:10
break
case 9:d=f
a0=f.a
x=11
return A.b(A.dVB(C.ec9(),m,null,y.N,y.y),$async$BN)
case 11:d.a=s.aFn(a0,a2)
case 10:if(s.c!=null&&J.cf(f.a))s.l(new C.cWs(f,s))
u=2
x=6
break
case 4:u=3
e=t.pop()
l=A.a0(e)
k=A.ak(e)
if(s.c!=null)s.l(new C.cWt(s))
x=1
break
x=6
break
case 3:x=2
break
case 6:o=J.bE(f.a)
if(o){if(s.c!=null)s.l(new C.cWu(s))
x=1
break}A.fK(B.ug,new C.cWv(f,s),y.H)
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$BN,w)},
rD(d){return this.bdx(d)},
bdx(b0){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
var $async$rD=A.h(function(b1,b2){if(b1===1){t.push(b2)
x=u}for(;;)switch(x){case 0:if(s.c==null){x=1
break}u=4
r=A.a([],y.P)
q=0,d=y.H,a0=y.j,a1=y.y
case 7:if(!(q<1e4)){x=9
break}p=null
u=11
a2=$.b_().b
a2===$&&A.f()
x=14
return A.b(a2.a0("dicionario_juridico").aD(0,"letra,palavra,significado,exemplo_pratico,categoria,latim,traducao_latim,popularidade,audio_url").cc(0,"palavra",!0).jw(q,q+999).aF(0,B.bf),$async$rD)
case 14:p=b2
u=4
x=13
break
case 11:u=10
a6=t.pop()
o=A.a0(a6)
n=A.ak(a6)
a2=$.b_().b
a2===$&&A.f()
x=15
return A.b(a2.a0("dicionario_juridico").aD(0,"letra,palavra,significado,exemplo_pratico").cc(0,"palavra",!0).jw(q,q+999).aF(0,B.bf),$async$rD)
case 15:a4=b2
p=a4
x=13
break
case 10:x=4
break
case 13:x=16
return A.b(A.aqv(C.eM4(),p,null,a0,a1),$async$rD)
case 16:m=b2
J.ei(r,m)
if(J.aq(m)<1000){x=9
break}x=17
return A.b(A.fK(B.Z,null,d),$async$rD)
case 17:case 8:q+=1000
x=7
break
case 9:if(J.aq(r)===0||s.c==null){x=1
break}d=J.bE(s.d)?b0:s.d
l=s.aFn(d,r)
d=y.N
k=A.H(d,y.b)
for(a0=J.aj(b0);a0.t();){j=a0.gC(a0)
J.bo(k,j.y,j)}i=k
k=r
a0=A.a3(k).i("S<1>")
a5=A.G(new A.S(k,new C.cWE(i),a0),a0.i("J.E"))
h=a5
x=18
return A.b(A.bj(),$async$rD)
case 18:g=b2
a8=g
a9="dicionario_juridico_delta_v3"
x=20
return A.b(A.dVB(C.eM3(),h,null,a1,d),$async$rD)
case 20:x=19
return A.b(a8.aP("String",a9,b2),$async$rD)
case 19:if(s.c!=null)s.l(new C.cWF(s,l))
u=2
x=6
break
case 4:u=3
a7=t.pop()
f=A.a0(a7)
e=A.ak(a7)
if(s.c!=null&&J.bE(s.d))s.l(new C.cWG(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$rD,w)},
aFn(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=A.H(y.N,y.b)
for(x=J.aj(d);x.t();){w=x.gC(x)
m.m(0,w.y,w)}for(x=J.aj(e);x.t();){w=x.gC(x)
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
o=C.e5v(t,s,r,w,u.x,q,p,n,o)
w=o}m.m(0,v,w)}x=m.$ti.i("bp<2>")
m=A.G(new A.bp(m,x),x.i("J.E"))
B.c.b9(m,new C.cWN())
return m},
gbmI(){var x,w,v,u=this,t=C.aYH(B.b.q(u.gaxf())),s=""+u.ch+"|"+u.w+"|"+t+"|"+u.CW,r=u.ax
if(r!=null&&u.ay===s)return r
x=J.bG(u.d,new C.cWL(u,t))
w=A.G(x,x.$ti.i("J.E"))
if(u.w==="em-alta"&&t.length===0){B.c.b9(w,new C.cWM(u))
v=A.c3(w,0,A.cx(200,"count",y.S),A.a3(w).c).bo(0)
u.ax=v
u.ay=s
return v}u.ax=w
u.ay=s
return w},
auM(d){var x=this,w=null,v=x.y,u=d.z,t=v.h(0,u)
v.m(0,u,(t==null?0:t)+1);++x.CW
A.bj().b3(new C.cWm(x),y.v)
v=$.b_().b
v===$&&A.f()
u=y.z
v.h1("increment_dicionario_click",A.a5(["p_palavra",d.b],y.N,u),u).cZ(new C.cWn(),new C.cWo(),y.c)
u=x.c
u.toString
A.dl(B.x,w,new C.cWp(x,d),w,u,!0,!0,!0,B.pw,w,w,!1,!1,y.H)},
A(d){var x,w,v,u=this,t=null,s="PlayfairDisplay",r=A.ab(d,B.T,y.w).w.a.a>=1024,q=r?32:20,p=u.gbmI(),o=u.at,n=A.zk(d),m=A.bd(t,A.r(t,t,B.h,t,t,new A.u(t,t,A.ah(B.f.j(0.1),34),t,t,t,B.ae),t,256,t,t,t,t,t,256),t,t,t,-64,-64,t),l=A.bd(t,A.al(B.dq,B.f.j(0.07),t,t,t,80),t,t,t,32,28,t),k=A.bA(t,!0,t,new A.dL(new C.cWS(d),"Voltar",t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,"Voltar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a7,t),j=A.de(B.a8,A.d("Dicion\xe1rio Jur\xeddico",t,1,t,t,t,A.ae(t,t,B.f,t,t,t,t,t,s,t,t,r?34:26,B.bx,t,B.q,t,1.05,!0,t,t,t,t,t,t,t,t),t,t,t),B.h,B.aN),i=A.r(t,t,B.h,t,t,new A.u(B.f.j(0.7),t,t,A.p(999),t,t,B.k),t,36,t,t,t,t,t,2),h=J.cf(u.d)?""+J.aq(u.d)+" termos do Direito explicados em linguagem simples, com exemplo pr\xe1tico.":"Termos do Direito explicados em linguagem simples, com exemplo pr\xe1tico.",g=y.p
n=A.r(t,new A.aN(B.V,t,B.a_,B.v,A.a([m,l,D.dsh,N.vY,new A.B(new A.O(q,20,q,36),A.x(A.a([k,B.bF,D.btG,B.M,j,B.z,A.M(A.a([i,B.ad,A.Z(A.d(h,t,2,B.y,t,t,A.ae(t,t,B.f.j(0.85),t,t,t,t,t,s,t,t,14,B.bx,t,t,t,1.4,!0,t,t,t,t,t,t,t,t),t,t,t),1)],g),B.j,t,B.d,B.e,0,t,t)],g),B.n,t,B.d,B.e,0,B.i),t)],g),t),B.a1,t,t,D.aJ8,t,n,t,t,t,t,t,t)
m=r?A.M(A.a([D.b7B,new A.ac(560,t,u.axs(),t)],g),B.j,t,B.d,B.e,0,t,t):A.x(A.a([D.azX,B.K,u.axs()],g),B.n,t,B.d,B.e,0,B.i)
m=A.r(t,m,B.h,B.C,t,t,t,t,t,B.W,new A.O(q,20,q,20),t,t,t)
l=A.a([],g)
for(x=0;x<18;++x){w=D.EQ[x]
k=w.a
j=u.w===k?B.bj:B.C
i=new A.ap(999,999)
v=new A.as(B.f.j(0.1),1,B.D,-1)
h=o.h(0,k)
if(h==null)h=0
k=u.w===k?B.f:B.a2
l.push(new A.B(X.iF,A.cL(t,A.r(t,A.d(w.b+" "+h,t,t,t,t,t,new A.t(!0,k,t,t,t,t,12.5,B.q,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),t,t,t),B.h,t,t,new A.u(j,t,new A.bq(v,v,v,v),new A.ay(i,i,i,i),t,t,B.k),t,t,t,t,B.ut,t,t,t),B.H,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.cWT(u,w),t,t,t,t,t,t,t,t,t,t,!1,B.aJ),t))}l=A.dJ(A.M(l,B.j,t,B.d,B.e,0,t,t),t,B.H,D.fdQ,t,B.eg,t,!1,B.F)
if(u.e&&J.bE(u.d))k="Carregando termos em lotes... "+u.cx+" de 5000"
else{k=p.length
j=k===1?"termo":"termos"
j=""+k+" "+j
k=j}k=A.a([new E.da(n,t),new E.da(m,t),new E.da(new A.B(new A.O(q,24,0,0),A.x(A.a([l,B.K,A.d(k,t,t,t,t,t,A.ae(t,t,B.f.j(0.45),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.z],g),B.n,t,B.d,B.e,0,B.i),t),t)],g)
if(u.e&&J.bE(u.d))k.push(new A.ip(new A.O(q,0,q,110),new A.r0(new A.oR(new C.cWU(),4,!0,!0,!0,0,A.x5(),t),t),t))
else if(u.f&&J.bE(u.d))k.push(new E.da(T.e0r(u.gbmH()),t))
else{n=p.length
if(n===0){n=A.p(28)
m=A.ah(B.f.j(0.1),1)
l=J.bE(u.d)?"Os termos est\xe3o sendo preparados. Volte daqui a pouco.":"Nenhum termo encontrado para essa busca."
k.push(new A.ip(new A.O(q,0,q,110),new E.da(A.r(t,A.x(A.a([D.bpq,B.z,A.d(l,t,t,t,t,t,A.ae(t,t,B.f.j(0.6),t,t,t,t,t,t,t,t,14,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),B.I,t,t)],g),B.j,t,B.d,B.e,0,B.i),B.h,t,t,new A.u(B.x,t,m,n,t,t,B.k),t,t,t,t,L.yb,t,t,1/0),t),t))}else{m=u.x
l=n>m
if(l)n=m
m=l?1:0
k.push(new A.ip(new A.O(q,0,q,110),new A.r0(new A.oR(new C.cWV(u,p),n+m,!1,!0,!0,0,A.x5(),t),t),t))}}return A.r(t,E.nO(t,t,t,B.pW,k),B.h,B.L,t,t,t,t,t,t,t,t,t,t)},
axs(){var x=this,w=null,v=A.p(999),u=A.ah(B.f.j(0.15),1),t=A.r(w,K.v7,B.h,w,w,D.aJf,w,40,w,D.b2R,w,w,w,40),s=x.gOZ(),r=x.as?"Ouvindo...":"Ex.: usucapi\xe3o, habeas corpus, dolo",q=y.p
r=A.a([t,A.Z(A.cT(w,B.t,!1,w,!0,B.v,w,A.cW(),s,w,w,w,w,w,2,A.ea(w,B.lS,w,B.dG,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.ae(w,w,B.f.j(0.65),w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),r,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),B.H,!0,w,w,!0,w,!1,w,B.aH,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.cWJ(x),w,w,w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,B.kX,!0,B.ag,w,B.aQ,w,w,w,w),1)],q)
if(x.gaxf().length!==0)r.push(A.b5(w,w,w,w,D.bxv,w,w,new C.cWK(x),w,w,w,"Limpar busca",w))
v=A.a([A.Z(A.r(w,A.M(r,B.j,w,B.d,B.e,0,w,w),B.h,w,w,new A.u(B.C,w,u,v,w,w,B.k),w,54,w,w,w,w,w,w),1)],q)
if(x.as)B.c.v(v,A.a([B.O,D.d51],q))
v.push(B.O)
u=x.as
t=u?B.cW:B.bj
v.push(A.cL(w,A.r(w,A.al(u?M.a1S:A0.oW,B.f,w,w,w,22),B.h,w,w,new A.u(t,w,w,w,w,w,B.ae),w,54,w,w,w,w,w,54),B.H,!1,D.fak,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.gbbS(),w,w,w,w,w,w,w,w,w,w,!1,B.aJ))
return A.M(v,B.j,w,B.d,B.e,0,w,w)}}
C.M1.prototype={
A(d){var x=null,w=B.bj.j(0.14),v=A.p(999),u=A.ah(B.bj.j(0.28),1)
return A.r(x,A.d(this.c,x,x,x,x,x,D.auX,x,x,x),B.h,x,x,new A.u(w,x,u,v,x,x,B.k),x,x,x,x,B.nr,x,x,x)}}
C.aVd.prototype={
A(d){var x=null
return A.x(A.a([A.d("Buscar termo",x,x,x,x,x,A.ae(x,x,B.f.j(0.95),x,x,x,x,x,x,x,x,16,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.aD,A.d("Digite a palavra ou fale, a gente explica sem juridiqu\xeas",x,x,x,x,x,A.ae(x,x,B.f.j(0.5),x,x,x,x,x,x,x,x,12.5,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),B.n,x,B.d,B.e,0,B.i)}}
C.a1_.prototype={
A(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=J.bG(m.d,new C.cdO(m))
k=A.kD(k,6,k.$ti.i("J.E"))
x=A.G(k,A.N(k).i("J.E"))
k=A.ab(d,B.T,y.w).w
w=m.c
v=y.p
u=A.r(l,A.M(A.a([A.Z(A.x(A.a([D.edd,B.ah,A.d(w.b,l,l,l,l,l,A5.av0,l,l,l)],v),B.n,l,B.d,B.e,0,B.i),1),A.b5(l,l,l,l,D.bvU,l,l,new C.cdP(m,d),l,l,l,"Copiar termo",l),A.b5(l,l,l,l,S.ea,l,l,new C.cdQ(d),l,l,l,"Fechar",l)],v),B.j,l,B.d,B.e,0,l,l),B.h,l,l,D.aIq,l,l,l,l,D.b5B,l,l,1/0)
t=A.a([new C.M1(C.dMx(w.e),l)],v)
if(w.f)t.push(D.azU)
s=w.x.length!==0
if(s)t.push(D.fmR)
t=A.a([A.cs(B.az,t,B.aM,l,6,6)],v)
r=w.r
if(r.length!==0)B.c.v(t,A.a([B.a6,A.d("Tradu\xe7\xe3o: "+r,l,l,l,l,l,A.ae(l,l,B.f.j(0.82),l,l,l,l,l,l,l,l,15,B.bx,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],v))
t.push(B.K)
if(s)t.push(new C.aO6(w,l))
else t.push(D.ecy)
t.push(B.bq)
t.push(D.efr)
t.push(B.X)
t.push(A.d(w.c,l,l,l,l,l,A.ae(l,l,B.f.j(0.9),l,l,l,l,l,l,l,l,16,l,l,l,l,1.65,!0,l,l,l,l,l,l,l,l),l,l,l))
w=w.d
if(w.length!==0){s=B.bj.j(0.1)
r=A.p(18)
q=A.ah(B.bj.j(0.25),1)
B.c.v(t,A.a([H.iT,D.eg_,B.X,A.r(l,A.d(w,l,l,l,l,l,A.ae(l,l,B.f.j(0.88),l,l,l,l,l,l,l,l,15,l,l,l,l,1.6,!0,l,l,l,l,l,l,l,l),l,l,l),B.h,l,l,new A.u(s,l,q,r,l,l,B.k),l,l,l,l,B.el,l,l,l)],v))}if(x.length!==0){w=A.a([],v)
for(s=x.length,p=0;p<x.length;x.length===s||(0,A.I)(x),++p){o=x[p]
r=new A.ap(999,999)
n=new A.as(B.f.j(0.1),1,B.D,-1)
w.push(A.cL(l,A.r(l,A.d(o.b,l,l,l,l,l,B.hU,l,l,l),B.h,l,l,new A.u(B.C,l,new A.bq(n,n,n,n),new A.ay(r,r,r,r),l,l,B.k),l,l,l,l,B.ut,l,l,l),B.H,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.cdR(m,o),l,l,l,l,l,l,l,l,l,l,!1,B.aJ))}B.c.v(t,A.a([H.iT,D.ej4,B.z,A.cs(B.az,w,B.aM,l,8,8)],v))}return new C.aSr(new A.ac(l,k.a.b*0.88,A.x(A.a([u,A.Z(A.bn(!0,l,t,l,l,D.b5C,l,l,B.B,!1),1)],v),B.j,l,B.d,B.e,0,B.i),l),l)}}
C.aSr.prototype={
A(d){return P.brx(this.c,null)}}
C.aO6.prototype={
A(d){var x=$.cE()
return new A.pA(new C.cl8(this,x,A.ab(d,B.aw,y.w).w.ax),null,x,null)}}
var z=a.updateTypes(["C(k4)","a9<~>()","o(k4,k4)","U<c,@>(k4)","~(nE)","~()","a1_(D)","~(k4)","k4(U<c,@>)","L<k4>(c)","L<k4>(L<@>)","c(L<k4>)"])
C.dMy.prototype={
$1(d){return d.a===this.a},
$S:345}
C.dMz.prototype={
$0(){return new A.Y(this.a,"Direito")},
$S:1436}
C.dyT.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.dyS.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.dyq.prototype={
$1(d){return d.aE()},
$S:z+3}
C.cWB.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cWw(x,d))},
$S:3}
C.cWw.prototype={
$0(){var x,w=this.a
w.as=!0
x=this.b
w.r=x
w.gOZ().sd1(0,x)},
$S:0}
C.cWA.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cWx(x,d))},
$S:3}
C.cWx.prototype={
$0(){var x,w=this.a
w.as=!1
x=this.b
w.r=x
w.gOZ().sd1(0,x)},
$S:0}
C.cWz.prototype={
$1(d){var x=null,w=this.a
if(w.c==null)return
w.l(new C.cWy(w))
w.c.a_(y.q).f.aJ(A.cI(x,x,x,x,x,B.v,x,A.d(d,x,x,x,x,x,x,x,x,x),x,B.a9,x,x,x,x,x,x,x,x,x,x))},
$S:3}
C.cWy.prototype={
$0(){return this.a.as=!1},
$S:0}
C.cWC.prototype={
$0(){var x=this.a
return x.as=x.gaeU().b},
$S:0}
C.cWD.prototype={
$0(){return this.a.as=!1},
$S:0}
C.cWW.prototype={
$1(d){return this.a.agO()},
$S:5}
C.cWr.prototype={
$2(d,e){var x=this.a
if(x.c==null)return
if(d===e||B.m.a4(d,1000)===0)x.l(new C.cWq(x,d))},
$S:136}
C.cWq.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.cWs.prototype={
$0(){var x=this.b,w=this.a
x.azC(w.a)
x.cx=J.aq(w.a)
x.f=x.e=!1},
$S:0}
C.cWt.prototype={
$0(){var x=this.a
x.e=!1
x.f=J.bE(x.d)},
$S:0}
C.cWu.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cWv.prototype={
$0(){return this.b.rD(this.a.a)},
$S:2}
C.cWE.prototype={
$1(d){var x=this.a.h(0,d.y)
return x==null||x.c!==d.c||x.d!==d.d||x.x!==d.x},
$S:z+0}
C.cWF.prototype={
$0(){var x=this.a
x.azC(this.b)
x.e=!1},
$S:0}
C.cWG.prototype={
$0(){var x=this.a
x.e=!1
x.f=!0},
$S:0}
C.cWN.prototype={
$2(d,e){return B.b.ab(d.y,e.y)},
$S:z+2}
C.cWL.prototype={
$1(d){var x
if(!C.eGX(d,this.a.w))return!1
x=this.b
if(x.length===0)return!0
return B.b.k(d.Q,x)},
$S:z+0}
C.cWM.prototype={
$2(d,e){var x,w=this.a,v=w.y.h(0,d.z)
if(v==null)v=0
w=w.y.h(0,e.z)
x=B.m.ab((w==null?0:w)*1000+e.w,v*1000+d.w)
return x!==0?x:B.b.ab(d.y,e.y)},
$S:z+2}
C.cWm.prototype={
$1(d){return d.aP("String","dicionario_juridico_cliques_v1",B.R.bh(this.a.y,null))},
$S:484}
C.cWn.prototype={
$1(d){},
$S:16}
C.cWo.prototype={
$1(d){},
$S:16}
C.cWp.prototype={
$1(d){var x=this.a
return new C.a1_(this.b,x.d,new C.cWl(x),null)},
$S:z+6}
C.cWl.prototype={
$1(d){var x=this.a,w=x.c
w.toString
A.ad(w,!1).aH(null)
x.auM(d)},
$S:z+7}
C.cWS.prototype={
$0(){return A.dq(this.a)},
$S:0}
C.cWT.prototype={
$0(){var x=this.a
return x.l(new C.cWR(x,this.b))},
$S:0}
C.cWR.prototype={
$0(){var x=this.a
x.w=this.b.a
x.x=24},
$S:0}
C.cWU.prototype={
$2(d,e){var x=null
return A.r(x,x,B.h,x,x,new A.u(B.f.j(0.06),x,x,A.p(20),x,x,B.k),x,86,x,B.bm,x,x,x,x)},
$S:124}
C.cWV.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.x
if(e>=o)return new A.B(V.Mj,A.fr(A.d("Mostrar mais termos ("+(this.b.length-o)+" restantes)",q,q,q,q,q,q,q,q,q),q,new C.cWP(p),q),q)
x=this.b[e]
o=A.p(20)
w=A.ah(B.f.j(0.08),1)
v=y.p
u=A.a([A.Z(A.d(x.b,q,q,q,q,q,R.e2,q,q,q),1)],v)
t=x.a
if(t.length!==0){s=B.bj.j(0.18)
r=A.p(999)
u.push(A.r(q,A.d(t.toUpperCase(),q,q,q,q,q,D.auX,q,q,q),B.h,q,q,new A.u(s,q,q,r,q,q,B.k),q,q,q,q,B.h5,q,q,q))}u=A.M(u,B.j,q,B.d,B.e,0,q,q)
t=A.d(x.c,q,2,B.y,q,q,A.ae(q,q,B.f.j(0.65),q,q,q,q,q,q,q,q,13.5,q,q,q,q,1.45,!0,q,q,q,q,q,q,q,q),q,q,q)
s=A.a([new C.M1(C.dMx(x.e),q)],v)
if(x.f)s.push(D.azU)
if(x.x.length!==0)s.push(D.fmQ)
return new A.dI(A.cL(q,A.r(q,A.x(A.a([u,B.ah,t,B.X,A.cs(B.az,s,B.aM,q,6,6)],v),B.n,q,B.d,B.e,0,B.i),B.h,q,q,new A.u(B.x,q,w,o,q,q,B.k),q,q,q,B.bm,B.el,q,q,1/0),B.H,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new C.cWQ(p,x),q,q,q,q,q,q,q,q,q,q,!1,B.aJ),q)},
$S:315}
C.cWP.prototype={
$0(){var x=this.a
return x.l(new C.cWO(x))},
$S:0}
C.cWO.prototype={
$0(){return this.a.x+=24},
$S:0}
C.cWQ.prototype={
$0(){return this.a.auM(this.b)},
$S:0}
C.cWJ.prototype={
$1(d){var x=this.a
return x.l(new C.cWI(x,d))},
$S:3}
C.cWI.prototype={
$0(){var x=this.a
x.r=this.b
x.x=24},
$S:0}
C.cWK.prototype={
$0(){var x=this.a
return x.l(new C.cWH(x))},
$S:0}
C.cWH.prototype={
$0(){var x=this.a
x.r=""
x.gOZ().cd(0,B.bL)},
$S:0}
C.cdO.prototype={
$1(d){var x=this.a.c
if(d.b!==x.b)if(d.e!==x.e)x=x.f&&d.f
else x=!0
else x=!1
return x},
$S:z+0}
C.cdP.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.a.c
x=2
return A.b(A.nL(new A.mu(u.b+"\n\n"+u.c)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.a_(y.q).f.aJ(D.dQb)
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cdQ.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.cdR.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
C.cl8.prototype={
$2(d,e){var x,w,v=null,u=this.b,t=u.gf0()
t=t==null?v:t.a
x=this.a
w=this.c?B.Z:B.h3
u=t==="dicionario:"+x.c.z?D.d5o:new A.ac(1/0,56,U.d_(A1.jk,D.fab,D.ejg,new C.cl6(x,u),A.bP(v,v,v,v,v,v,v,B.zW,v,v,v,v,v,v)),D.fep)
return new A.hn(u,w,v,B.aC,B.hJ,new C.cl7(),A.jD(),v)},
$S:578}
C.cl7.prototype={
$2(d,e){var x=y.Y
return new A.e6(e,!1,A.oO(B.w,d,null,new A.b1(e,new A.aZ(0.96,1,x),x.i("b1<bu.T>"))),null)},
$S:86}
C.cl6.prototype={
$0(){var x=null,w=this.a.c
return this.b.kk(A.a([A2.op(x,x,x,B.bj,A3.f0,x,x,!1,x,x,A4.lr,"dicionario:"+w.z,!0,x,w.c,x,"Dicion\xe1rio Jur\xeddico, "+C.dMx(w.e),B.ep,w.b,B.eF,x,w.x)],y.I))},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"ec8","exP",8)
x(C,"ec9","eEx",9)
x(C,"eM4","eEw",10)
x(C,"eM3","eE5",11)
var u
w(u=C.amf.prototype,"gbbS","YS",1)
v(u,"gad9","bcm",4)
w(u,"gbxM","agO",5)
w(u,"gbmH","BN",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.k4,A.Q)
w(A.c0,[C.dMy,C.dyT,C.dyS,C.dyq,C.cWB,C.cWA,C.cWz,C.cWW,C.cWE,C.cWL,C.cWm,C.cWn,C.cWo,C.cWp,C.cWl,C.cWJ,C.cdO])
w(A.ck,[C.dMz,C.cWw,C.cWx,C.cWy,C.cWC,C.cWD,C.cWq,C.cWs,C.cWt,C.cWu,C.cWv,C.cWF,C.cWG,C.cWS,C.cWT,C.cWR,C.cWP,C.cWO,C.cWQ,C.cWI,C.cWK,C.cWH,C.cdP,C.cdQ,C.cdR,C.cl6])
x(C.yI,A.X)
x(C.amf,A.a7)
w(A.cK,[C.cWr,C.cWN,C.cWM,C.cWU,C.cWV,C.cl8,C.cl7])
w(A.a_,[C.M1,C.aVd,C.a1_,C.aSr,C.aO6])})()
A.bF(b.typeUniverse,JSON.parse('{"a1_":{"a_":[],"m":[]},"yI":{"X":[],"m":[]},"amf":{"a7":["yI"]},"M1":{"a_":[],"m":[]},"aVd":{"a_":[],"m":[]},"aSr":{"a_":[],"m":[]},"aO6":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{t:x("J<k4>"),I:x("q<j_>"),P:x("q<k4>"),p:x("q<m>"),y:x("L<k4>"),j:x("L<@>"),a:x("U<c,@>"),w:x("d5"),c:x("bH"),N:x("c"),b:x("k4"),Y:x("aZ<V>"),O:x("z<c>"),q:x("ff"),v:x("C"),z:x("@"),S:x("o"),X:x("Q?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aTJ=new A.F(1,0.043137254901960784,0.10588235294117647,0.22745098039215686,B.p)
D.a8l=x([B.tW,B.bj,D.aTJ],A.K("q<F>"))
D.bYa=new A.aY(B.a8,B.aB,B.Q,D.a8l,null,null)
D.aIq=new A.u(null,null,null,B.jC,null,D.bYa,B.k)
D.bZ7=new A.aY(B.aO,B.b2,B.Q,D.a8l,B.dy,null)
D.aJ8=new A.u(null,null,null,B.eS,null,D.bZ7,B.k)
D.aJf=new A.u(B.bj,null,null,null,null,null,B.ae)
D.b2R=new A.O(10,0,0,0)
D.b5B=new A.O(24,22,24,22)
D.b5C=new A.O(24,22,24,40)
D.azX=new C.aVd(null)
D.b7B=new A.aO(1,B.P,D.azX,null)
D.bpq=new A.a4(B.aK,44,F.cU,null,null,null)
D.btG=new A.a4(B.aK,30,I.C7,null,null,null)
D.bvU=new A.a4(Q.a1J,null,B.f,null,null,null)
D.bxv=new A.a4(B.cN,18,B.b5,null,null,null)
D.dy5=new A.Y("em-alta","Em alta")
D.dyy=new A.Y("latim","Latim")
D.dxx=new A.Y("constitucional","Constitucional")
D.dxv=new A.Y("civil","Civil")
D.dz6=new A.Y("penal","Penal")
D.dx3=new A.Y("processual-civil","Processual Civil")
D.duY=new A.Y("processual-penal","Processual Penal")
D.dzG=new A.Y("trabalhista","Trabalhista")
D.dyH=new A.Y("tributario","Tribut\xe1rio")
D.dx6=new A.Y("administrativo","Administrativo")
D.dxR=new A.Y("empresarial","Empresarial")
D.dxy=new A.Y("consumidor","Consumidor")
D.dx7=new A.Y("ambiental","Ambiental")
D.dvZ=new A.Y("previdenciario","Previdenci\xe1rio")
D.dxQ=new A.Y("eleitoral","Eleitoral")
D.dyg=new A.Y("internacional","Internacional")
D.dxG=new A.Y("digital","Digital")
D.EQ=x([D.dy5,O.RX,D.dyy,D.dxx,D.dxv,D.dz6,D.dx3,D.duY,D.dzG,D.dyH,D.dx6,D.dxR,D.dxy,D.dx7,D.dvZ,D.dxQ,D.dyg,D.dxG],A.K("q<+(c,c)>"))
D.ckL=x(["assets/dicionario/termos-01.json","assets/dicionario/termos-02.json","assets/dicionario/termos-03.json","assets/dicionario/termos-04.json","assets/dicionario/termos-05.json","assets/dicionario/termos-06.json","assets/dicionario/termos-07.json","assets/dicionario/termos-08.json","assets/dicionario/termos-09.json","assets/dicionario/termos-10.json","assets/dicionario/termos-11.json","assets/dicionario/termos-12.json","assets/dicionario/termos-13.json","assets/dicionario/termos-14.json","assets/dicionario/termos-15.json","assets/dicionario/termos-16.json","assets/dicionario/termos-17.json","assets/dicionario/termos-18.json","assets/dicionario/termos-19.json","assets/dicionario/termos-20.json"],A.K("q<c>"))
D.ctZ=x([],y.P)
D.d51=new A_.DP(Y.cp,"Ouvindo no Dicion\xe1rio",null)
D.f7G=new A.z("dicionario-player-termo",y.O)
D.d5o=new A.a9n(null,null,null,null,!0,0,D.f7G)
D.aLr=new A.pg(!1,!1,B.bj,!0,90,!0,!0,null)
D.dsh=new A.dV(0,0,0,0,null,null,D.aLr,null)
D.d6o={constitucional:0,civil:1,penal:2,"processual-civil":3,"processual-penal":4,trabalhista:5,tributario:6,administrativo:7,empresarial:8,consumidor:9,ambiental:10,previdenciario:11,eleitoral:12,internacional:13,digital:14}
D.dKZ=new A.c5(D.d6o,15,A.K("c5<c>"))
D.ebt=new A.E("Copiado",null,null,null,null,null,null,null,null,null,null)
D.dQb=new A.ef(D.ebt,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.auX=new A.t(!0,F.cU,null,null,null,null,11,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecy=new A.E("Narra\xe7\xe3o deste termo em produ\xe7\xe3o.",null,W.mM,null,null,null,null,null,null,null,null)
D.dV6=new A.t(!0,I.C7,null,null,null,null,10,B.Y,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edd=new A.E("DICION\xc1RIO JUR\xcdDICO",null,D.dV6,null,null,null,null,null,null,null,null)
D.TR=new A.t(!0,F.cU,null,null,null,null,13,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efr=new A.E("Defini\xe7\xe3o",null,D.TR,null,null,null,null,null,null,null,null)
D.eg_=new A.E("Exemplo pr\xe1tico",null,D.TR,null,null,null,null,null,null,null,null)
D.ej4=new A.E("Termos relacionados",null,D.TR,null,null,null,null,null,null,null,null)
D.ejg=new A.E("Ouvir termo",null,null,null,null,null,null,null,null,null,null)
D.fab=new A.z("dicionario-ouvir-termo",y.O)
D.fak=new A.z("dicionario-busca-voz",y.O)
D.fdQ=new A.z("dicionario-alternancia-infinita",y.O)
D.fep=new A.z("dicionario-botao-ouvir",y.O)
D.azU=new C.M1("Latim",null)
D.fmQ=new C.M1("Com narra\xe7\xe3o",null)
D.fmR=new C.M1("Narra\xe7\xe3o Placid Sandbar",null)})();(function staticFields(){$.e8w=null
$.dTQ=null})()};
(a=>{a["ePBPehcMzgytbXvXte+FIRY9hkU="]=a.current})($__dart_deferred_initializers__);