((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,K,L,M,N,O,C={
e57(d,e,f,g,h,i,j,k,l){var x=C.aYD(e),w=C.aYD(e),v=A.S("[^a-z0-9]+",!0,!1,!1,!1)
w=A.a6(w,v,"-")
v=A.S("^-+|-+$",!0,!1,!1,!1)
return new C.k4(d,e,f,g,i,j,l,k,h,x,A.a6(w,v,""),C.aYD(e+" "+f+" "+g+" "+l+" "+C.dMc(i)))},
exo(d){var x,w,v,u,t,s,r,q,p=null,o=J.P(d),n=o.h(d,"palavra"),m=n==null?p:J.a3(n)
if(m==null)m=""
n=o.h(d,"significado")
x=n==null?p:J.a3(n)
if(x==null)x=""
n=o.h(d,"categoria")
w=n==null?p:J.a3(n)
if(w==null)w=""
v=o.h(d,"latim")
n=J.fF(v)
if(!n.u(v,!0))u=(v==null?p:n.n(v).toLowerCase())==="true"||B.b.O(x,"Express\xe3o latina")
else u=!0
n=o.h(d,"letra")
n=n==null?p:J.a3(n)
if(n==null)n=""
t=o.h(d,"exemplo_pratico")
t=t==null?p:J.a3(t)
if(t==null)t=""
s=D.dKX.k(0,w)?w:C.eDv(x)
r=o.h(d,"traducao_latim")
r=r==null?p:J.a3(r)
if(r==null)r=""
q=o.h(d,"popularidade")
q=q==null?p:J.a3(q)
q=A.b7(q==null?"":q,p)
if(q==null)q=0
o=o.h(d,"audio_url")
return C.e57(n,m,x,t,A.lt(o==null?p:J.a3(o)),s,u,q,r)},
aYD(d){var x,w=A.S("[\xe1\xe0\xe2\xe3\xe4]",!0,!1,!1,!1)
w=A.a6(d.toLowerCase(),w,"a")
x=A.S("[\xe9\xe8\xea\xeb]",!0,!1,!1,!1)
w=A.a6(w,x,"e")
x=A.S("[\xed\xec\xee\xef]",!0,!1,!1,!1)
w=A.a6(w,x,"i")
x=A.S("[\xf3\xf2\xf4\xf5\xf6]",!0,!1,!1,!1)
w=A.a6(w,x,"o")
x=A.S("[\xfa\xf9\xfb\xfc]",!0,!1,!1,!1)
w=A.a6(w,x,"u")
return A.a6(w,"\xe7","c")},
dMc(d){return B.c.eB(D.EM,new C.dMd(d),new C.dMe(d)).b},
eDv(d){var x=C.aYD(d)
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
eGw(d,e){if(e==="todas"||e==="em-alta")return!0
if(e==="latim")return d.f
return d.e===e},
eE6(d){var x=J.dw(y.j.a(B.S.bx(0,d,null)),y.a)
x=new A.aa(x,C.ebJ(),A.N(x).i("aa<b0.E,k4>")).bE(0,new C.dyC())
x=A.G(x,x.$ti.i("J.E"))
return x},
eE5(d){var x=J.dw(d,y.a)
x=new A.aa(x,C.ebJ(),A.N(x).i("aa<b0.E,k4>")).bE(0,new C.dyB())
x=A.G(x,x.$ti.i("J.E"))
return x},
eDF(d){var x=J.bB(d,new C.dy9(),y.a)
x=A.G(x,x.$ti.i("at.E"))
return B.S.bi(x,null)},
eKk(d){var x,w=$.e86
if(w!=null){x=w.length
d.$2(x,x)
return A.dt(w,y.y)}x=$.dTt
return x==null?$.dTt=C.apK(d):x},
apK(d){return C.eDs(d)},
eDs(d){var x=0,w=A.l(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$apK=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
s=A.a([],y.P)
r=5000
q=0,n=y.N,m=y.t,l=y.H
case 7:if(!(q<20)){x=9
break}x=10
return A.b($.p9().ww(D.ckJ[q]),$async$apK)
case 10:p=f
i=J
h=s
x=11
return A.b(A.aqs(C.ebK(),p,null,n,m),$async$apK)
case 11:i.e9(h,f)
d.$2(J.aq(s),r)
x=q+1<20?12:13
break
case 12:x=14
return A.b(A.fK(B.a_,null,l),$async$apK)
case 14:case 13:case 8:++q
x=7
break
case 9:o=A.fH(s,y.b)
$.e86=o
v=o
x=1
break
u=2
x=6
break
case 4:u=3
j=t.pop()
$.dTt=null
throw j
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$apK,w)},
eB4(){var x,w=A.a([],y.P),v=y.N,u=y.S,t=A.H(v,u)
for(x=0;x<18;++x)t.m(0,D.EM[x].a,0)
return new C.amc(w,A.H(v,u),t)},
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
dMd:function dMd(d){this.a=d},
dMe:function dMe(d){this.a=d},
dyC:function dyC(){},
dyB:function dyB(){},
dy9:function dy9(){},
yI:function yI(d,e){this.c=d
this.a=e},
amc:function amc(d,e,f){var _=this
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
cWn:function cWn(d){this.a=d},
cWi:function cWi(d,e){this.a=d
this.b=e},
cWm:function cWm(d){this.a=d},
cWj:function cWj(d,e){this.a=d
this.b=e},
cWl:function cWl(d){this.a=d},
cWk:function cWk(d){this.a=d},
cWo:function cWo(d){this.a=d},
cWp:function cWp(d){this.a=d},
cWI:function cWI(d){this.a=d},
cWd:function cWd(d){this.a=d},
cWc:function cWc(d,e){this.a=d
this.b=e},
cWe:function cWe(d,e){this.a=d
this.b=e},
cWf:function cWf(d){this.a=d},
cWg:function cWg(d){this.a=d},
cWh:function cWh(d,e){this.a=d
this.b=e},
cWq:function cWq(d){this.a=d},
cWr:function cWr(d,e){this.a=d
this.b=e},
cWs:function cWs(d){this.a=d},
cWz:function cWz(){},
cWx:function cWx(d,e){this.a=d
this.b=e},
cWy:function cWy(d){this.a=d},
cW8:function cW8(d){this.a=d},
cW9:function cW9(){},
cWa:function cWa(){},
cWb:function cWb(d,e){this.a=d
this.b=e},
cW7:function cW7(d){this.a=d},
cWE:function cWE(d){this.a=d},
cWF:function cWF(d,e){this.a=d
this.b=e},
cWD:function cWD(d,e){this.a=d
this.b=e},
cWG:function cWG(){},
cWH:function cWH(d,e){this.a=d
this.b=e},
cWB:function cWB(d){this.a=d},
cWA:function cWA(d){this.a=d},
cWC:function cWC(d,e){this.a=d
this.b=e},
cWv:function cWv(d){this.a=d},
cWu:function cWu(d,e){this.a=d
this.b=e},
cWw:function cWw(d){this.a=d},
cWt:function cWt(d){this.a=d},
M1:function M1(d,e){this.c=d
this.a=e},
aV9:function aV9(d){this.a=d},
a0X:function a0X(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cdE:function cdE(d){this.a=d},
cdF:function cdF(d,e){this.a=d
this.b=e},
cdG:function cdG(d){this.a=d},
cdH:function cdH(d,e){this.a=d
this.b=e},
aSn:function aSn(d,e){this.c=d
this.a=e},
aO2:function aO2(d,e){this.c=d
this.a=e},
ckZ:function ckZ(d,e,f){this.a=d
this.b=e
this.c=f},
ckY:function ckY(){},
ckX:function ckX(d,e){this.a=d
this.b=e}},D,P,Q,R,S,T,U,V,W,E,X,Y,Z,G,A_,F,A0,H,A1,I,A2,A3,A4,A5
J=c[1]
A=c[0]
B=c[2]
K=c[674]
L=c[380]
M=c[943]
N=c[406]
O=c[372]
C=a.updateHolder(c[91],C)
D=c[947]
P=c[181]
Q=c[949]
R=c[414]
S=c[364]
T=c[140]
U=c[246]
V=c[754]
W=c[599]
E=c[228]
X=c[358]
Y=c[277]
Z=c[814]
G=c[170]
A_=c[203]
F=c[445]
A0=c[564]
H=c[501]
A1=c[361]
I=c[948]
A2=c[222]
A3=c[376]
A4=c[450]
A5=c[905]
C.k4.prototype={
aE(){var x=this
return A.a5(["letra",x.a,"palavra",x.b,"significado",x.c,"exemplo_pratico",x.d,"categoria",x.e,"latim",x.f,"traducao_latim",x.r,"popularidade",x.w,"audio_url",x.x],y.N,y.z)}}
C.yI.prototype={
K(){return C.eB4()}}
C.amc.prototype={
gaxe(){var x=this.r
return x===$?this.r=this.a.c:x},
gOY(){var x,w=this.z
if(w===$){x=this.a.c
w=this.z=new A.ci(new A.el(x,B.dB,B.cs),$.aD())}return w},
gaeT(){var x,w,v=this.Q
if(v===$){this.a.toString
x=$.b_Q()
w=new G.W1(x)
v=this.Q=w}return v},
p(){var x=this,w=x.dx
if(w!=null)w.T(0)
w=x.dy
if(w!=null)w.ej(x.gad8())
x.gaeT().hP()
w=x.gOY()
w.a1$=$.aD()
w.Y$=0
x.a5()},
YS(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$YS=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gaeT().vM(new C.cWl(s),new C.cWm(s),new C.cWn(s)),$async$YS)
case 7:if(s.c!=null)s.l(new C.cWo(s))
u=2
x=6
break
case 4:u=3
o=t.pop()
p=A.a1(o)
if(p instanceof G.RK){r=p
if(s.c==null){x=1
break}s.l(new C.cWp(s))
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
if(w==null||w.gbt(0)===B.co)$.aJ.p1$.push(new C.cWI(v))
else{w.cF()
x=w.eM$
x.b=!0
x.a.push(v.gad8())
v.dx=A.cB(Z.CZ,v.gbxL())}},
bcm(d){if(d===B.co)this.agN()},
agN(){var x,w=this
if(w.c==null||w.db)return
w.db=!0
x=w.dx
if(x!=null)x.T(0)
x=w.dy
if(x!=null)x.ej(w.gad8())
w.BN()},
azB(d){var x,w,v,u,t,s,r=this
r.d=d;++r.ch
r.ay=r.ax=null
x=A.H(y.N,y.S)
for(w=0;w<18;++w)x.m(0,D.EM[w].a,0)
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
return A.b(A.bm(),$async$BN)
case 7:r=a2
q=A.bh(J.w(r.a,"dicionario_juridico_cliques_v1"))
if(q!=null&&q.length!==0){p=y.a.a(B.S.bx(0,q,null))
o=A.H(y.N,y.S)
for(j=J.dj(p),j=j.gS(j);j.t();){n=j.gC(j)
i=n.a
h=A.b7(J.a3(n.b),null)
if(h==null)h=0
J.bo(o,i,h)}s.y=o}J.l5(r,"dicionario_juridico_v2_5000")
d=f
x=8
return A.b(C.eKk(new C.cWd(s)),$async$BN)
case 8:d.a=a2
m=A.bh(J.w(r.a,"dicionario_juridico_delta_v3"))
x=m!=null&&m.length!==0?9:10
break
case 9:d=f
a0=f.a
x=11
return A.b(A.dVe(C.ebK(),m,null,y.N,y.y),$async$BN)
case 11:d.a=s.aFn(a0,a2)
case 10:if(s.c!=null&&J.cf(f.a))s.l(new C.cWe(f,s))
u=2
x=6
break
case 4:u=3
e=t.pop()
l=A.a1(e)
k=A.ak(e)
if(s.c!=null)s.l(new C.cWf(s))
x=1
break
x=6
break
case 3:x=2
break
case 6:o=J.bF(f.a)
if(o){if(s.c!=null)s.l(new C.cWg(s))
x=1
break}A.fK(B.ug,new C.cWh(f,s),y.H)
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
o=A.a1(a6)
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
return A.b(A.aqs(C.eLE(),p,null,a0,a1),$async$rD)
case 16:m=b2
J.e9(r,m)
if(J.aq(m)<1000){x=9
break}x=17
return A.b(A.fK(B.a_,null,d),$async$rD)
case 17:case 8:q+=1000
x=7
break
case 9:if(J.aq(r)===0||s.c==null){x=1
break}d=J.bF(s.d)?b0:s.d
l=s.aFn(d,r)
d=y.N
k=A.H(d,y.b)
for(a0=J.aj(b0);a0.t();){j=a0.gC(a0)
J.bo(k,j.y,j)}i=k
k=r
a0=A.a0(k).i("R<1>")
a5=A.G(new A.R(k,new C.cWq(i),a0),a0.i("J.E"))
h=a5
x=18
return A.b(A.bm(),$async$rD)
case 18:g=b2
a8=g
a9="dicionario_juridico_delta_v3"
x=20
return A.b(A.dVe(C.eLD(),h,null,a1,d),$async$rD)
case 20:x=19
return A.b(a8.aQ("String",a9,b2),$async$rD)
case 19:if(s.c!=null)s.l(new C.cWr(s,l))
u=2
x=6
break
case 4:u=3
a7=t.pop()
f=A.a1(a7)
e=A.ak(a7)
if(s.c!=null&&J.bF(s.d))s.l(new C.cWs(s))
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
o=C.e57(t,s,r,w,u.x,q,p,n,o)
w=o}m.m(0,v,w)}x=m.$ti.i("bp<2>")
m=A.G(new A.bp(m,x),x.i("J.E"))
B.c.b9(m,new C.cWz())
return m},
gbmI(){var x,w,v,u=this,t=C.aYD(B.b.q(u.gaxe())),s=""+u.ch+"|"+u.w+"|"+t+"|"+u.CW,r=u.ax
if(r!=null&&u.ay===s)return r
x=J.bO(u.d,new C.cWx(u,t))
w=A.G(x,x.$ti.i("J.E"))
if(u.w==="em-alta"&&t.length===0){B.c.b9(w,new C.cWy(u))
v=A.c3(w,0,A.cx(200,"count",y.S),A.a0(w).c).bo(0)
u.ax=v
u.ay=s
return v}u.ax=w
u.ay=s
return w},
auL(d){var x=this,w=null,v=x.y,u=d.z,t=v.h(0,u)
v.m(0,u,(t==null?0:t)+1);++x.CW
A.bm().b3(new C.cW8(x),y.v)
v=$.b_().b
v===$&&A.f()
u=y.z
v.h1("increment_dicionario_click",A.a5(["p_palavra",d.b],y.N,u),u).cZ(new C.cW9(),new C.cWa(),y.c)
u=x.c
u.toString
A.dl(B.x,w,new C.cWb(x,d),w,u,!0,!0,!0,B.pw,w,w,!1,!1,y.H)},
A(d){var x,w,v,u=this,t=null,s="PlayfairDisplay",r=A.ab(d,B.T,y.w).w.a.a>=1024,q=r?32:20,p=u.gbmI(),o=u.at,n=A.zk(d),m=A.bd(t,A.r(t,t,B.h,t,t,new A.u(t,t,A.ah(B.f.j(0.1),34),t,t,t,B.ad),t,256,t,t,t,t,t,256),t,t,t,-64,-64,t),l=A.bd(t,A.al(B.dq,B.f.j(0.07),t,t,t,80),t,t,t,32,28,t),k=A.bA(t,!0,t,new A.dL(new C.cWE(d),"Voltar",t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,"Voltar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a7,t),j=A.de(B.a8,A.d("Dicion\xe1rio Jur\xeddico",t,1,t,t,t,A.af(t,t,B.f,t,t,t,t,t,s,t,t,r?34:26,B.bx,t,B.q,t,1.05,!0,t,t,t,t,t,t,t,t),t,t,t),B.h,B.aN),i=A.r(t,t,B.h,t,t,new A.u(B.f.j(0.7),t,t,A.p(999),t,t,B.k),t,36,t,t,t,t,t,2),h=J.cf(u.d)?""+J.aq(u.d)+" termos do Direito explicados em linguagem simples, com exemplo pr\xe1tico.":"Termos do Direito explicados em linguagem simples, com exemplo pr\xe1tico.",g=y.p
n=A.r(t,new A.aN(B.V,t,B.Z,B.v,A.a([m,l,D.dsf,N.vY,new A.B(new A.O(q,20,q,36),A.x(A.a([k,B.bF,D.btI,B.M,j,B.z,A.M(A.a([i,B.ae,A.Z(A.d(h,t,2,B.y,t,t,A.af(t,t,B.f.j(0.85),t,t,t,t,t,s,t,t,14,B.bx,t,t,t,1.4,!0,t,t,t,t,t,t,t,t),t,t,t),1)],g),B.j,t,B.d,B.e,0,t,t)],g),B.n,t,B.d,B.e,0,B.i),t)],g),t),B.a1,t,t,D.aJa,t,n,t,t,t,t,t,t)
m=r?A.M(A.a([D.b7C,new A.ac(560,t,u.axr(),t)],g),B.j,t,B.d,B.e,0,t,t):A.x(A.a([D.azY,B.K,u.axr()],g),B.n,t,B.d,B.e,0,B.i)
m=A.r(t,m,B.h,B.C,t,t,t,t,t,B.W,new A.O(q,20,q,20),t,t,t)
l=A.a([],g)
for(x=0;x<18;++x){w=D.EM[x]
k=w.a
j=u.w===k?B.bj:B.C
i=new A.ap(999,999)
v=new A.as(B.f.j(0.1),1,B.D,-1)
h=o.h(0,k)
if(h==null)h=0
k=u.w===k?B.f:B.a2
l.push(new A.B(X.iF,A.cL(t,A.r(t,A.d(w.b+" "+h,t,t,t,t,t,new A.t(!0,k,t,t,t,t,12.5,B.q,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),t,t,t),B.h,t,t,new A.u(j,t,new A.bq(v,v,v,v),new A.ay(i,i,i,i),t,t,B.k),t,t,t,t,B.ut,t,t,t),B.H,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.cWF(u,w),t,t,t,t,t,t,t,t,t,t,!1,B.aJ),t))}l=A.dJ(A.M(l,B.j,t,B.d,B.e,0,t,t),t,B.H,D.fdO,t,B.eg,t,!1,B.F)
if(u.e&&J.bF(u.d))k="Carregando termos em lotes... "+u.cx+" de 5000"
else{k=p.length
j=k===1?"termo":"termos"
j=""+k+" "+j
k=j}k=A.a([new E.da(n,t),new E.da(m,t),new E.da(new A.B(new A.O(q,24,0,0),A.x(A.a([l,B.K,A.d(k,t,t,t,t,t,A.af(t,t,B.f.j(0.45),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.z],g),B.n,t,B.d,B.e,0,B.i),t),t)],g)
if(u.e&&J.bF(u.d))k.push(new A.ip(new A.O(q,0,q,110),new A.r0(new A.oR(new C.cWG(),4,!0,!0,!0,0,A.x5(),t),t),t))
else if(u.f&&J.bF(u.d))k.push(new E.da(T.e03(u.gbmH()),t))
else{n=p.length
if(n===0){n=A.p(28)
m=A.ah(B.f.j(0.1),1)
l=J.bF(u.d)?"Os termos est\xe3o sendo preparados. Volte daqui a pouco.":"Nenhum termo encontrado para essa busca."
k.push(new A.ip(new A.O(q,0,q,110),new E.da(A.r(t,A.x(A.a([D.bps,B.z,A.d(l,t,t,t,t,t,A.af(t,t,B.f.j(0.6),t,t,t,t,t,t,t,t,14,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),B.I,t,t)],g),B.j,t,B.d,B.e,0,B.i),B.h,t,t,new A.u(B.x,t,m,n,t,t,B.k),t,t,t,t,L.yb,t,t,1/0),t),t))}else{m=u.x
l=n>m
if(l)n=m
m=l?1:0
k.push(new A.ip(new A.O(q,0,q,110),new A.r0(new A.oR(new C.cWH(u,p),n+m,!1,!0,!0,0,A.x5(),t),t),t))}}return A.r(t,E.nO(t,t,t,B.pW,k),B.h,B.L,t,t,t,t,t,t,t,t,t,t)},
axr(){var x=this,w=null,v=A.p(999),u=A.ah(B.f.j(0.15),1),t=A.r(w,K.v7,B.h,w,w,D.aJh,w,40,w,D.b2T,w,w,w,40),s=x.gOY(),r=x.as?"Ouvindo...":"Ex.: usucapi\xe3o, habeas corpus, dolo",q=y.p
r=A.a([t,A.Z(A.cT(w,B.t,!1,w,!0,B.v,w,A.cW(),s,w,w,w,w,w,2,A.eb(w,B.lS,w,B.dE,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.af(w,w,B.f.j(0.65),w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),r,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),B.H,!0,w,w,!0,w,!1,w,B.aH,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.cWv(x),w,w,w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,B.kY,!0,B.ag,w,B.aQ,w,w,w,w),1)],q)
if(x.gaxe().length!==0)r.push(A.b5(w,w,w,w,D.bxx,w,w,new C.cWw(x),w,w,w,"Limpar busca",w))
v=A.a([A.Z(A.r(w,A.M(r,B.j,w,B.d,B.e,0,w,w),B.h,w,w,new A.u(B.C,w,u,v,w,w,B.k),w,54,w,w,w,w,w,w),1)],q)
if(x.as)B.c.v(v,A.a([B.O,D.d53],q))
v.push(B.O)
u=x.as
t=u?B.cV:B.bj
v.push(A.cL(w,A.r(w,A.al(u?M.a1Q:A0.oW,B.f,w,w,w,22),B.h,w,w,new A.u(t,w,w,w,w,w,B.ad),w,54,w,w,w,w,w,54),B.H,!1,D.faj,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.gbbS(),w,w,w,w,w,w,w,w,w,w,!1,B.aJ))
return A.M(v,B.j,w,B.d,B.e,0,w,w)}}
C.M1.prototype={
A(d){var x=null,w=B.bj.j(0.14),v=A.p(999),u=A.ah(B.bj.j(0.28),1)
return A.r(x,A.d(this.c,x,x,x,x,x,D.auX,x,x,x),B.h,x,x,new A.u(w,x,u,v,x,x,B.k),x,x,x,x,B.nq,x,x,x)}}
C.aV9.prototype={
A(d){var x=null
return A.x(A.a([A.d("Buscar termo",x,x,x,x,x,A.af(x,x,B.f.j(0.95),x,x,x,x,x,x,x,x,16,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.aD,A.d("Digite a palavra ou fale, a gente explica sem juridiqu\xeas",x,x,x,x,x,A.af(x,x,B.f.j(0.5),x,x,x,x,x,x,x,x,12.5,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),B.n,x,B.d,B.e,0,B.i)}}
C.a0X.prototype={
A(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=J.bO(m.d,new C.cdE(m))
k=A.kD(k,6,k.$ti.i("J.E"))
x=A.G(k,A.N(k).i("J.E"))
k=A.ab(d,B.T,y.w).w
w=m.c
v=y.p
u=A.r(l,A.M(A.a([A.Z(A.x(A.a([D.edc,B.ah,A.d(w.b,l,l,l,l,l,A5.av0,l,l,l)],v),B.n,l,B.d,B.e,0,B.i),1),A.b5(l,l,l,l,D.bvW,l,l,new C.cdF(m,d),l,l,l,"Copiar termo",l),A.b5(l,l,l,l,S.ea,l,l,new C.cdG(d),l,l,l,"Fechar",l)],v),B.j,l,B.d,B.e,0,l,l),B.h,l,l,D.aIq,l,l,l,l,D.b5D,l,l,1/0)
t=A.a([new C.M1(C.dMc(w.e),l)],v)
if(w.f)t.push(D.azV)
s=w.x.length!==0
if(s)t.push(D.fmN)
t=A.a([A.cs(B.az,t,B.aM,l,6,6)],v)
r=w.r
if(r.length!==0)B.c.v(t,A.a([B.a6,A.d("Tradu\xe7\xe3o: "+r,l,l,l,l,l,A.af(l,l,B.f.j(0.82),l,l,l,l,l,l,l,l,15,B.bx,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],v))
t.push(B.K)
if(s)t.push(new C.aO2(w,l))
else t.push(D.ecx)
t.push(B.bp)
t.push(D.efq)
t.push(B.X)
t.push(A.d(w.c,l,l,l,l,l,A.af(l,l,B.f.j(0.9),l,l,l,l,l,l,l,l,16,l,l,l,l,1.65,!0,l,l,l,l,l,l,l,l),l,l,l))
w=w.d
if(w.length!==0){s=B.bj.j(0.1)
r=A.p(18)
q=A.ah(B.bj.j(0.25),1)
B.c.v(t,A.a([H.iT,D.efZ,B.X,A.r(l,A.d(w,l,l,l,l,l,A.af(l,l,B.f.j(0.88),l,l,l,l,l,l,l,l,15,l,l,l,l,1.6,!0,l,l,l,l,l,l,l,l),l,l,l),B.h,l,l,new A.u(s,l,q,r,l,l,B.k),l,l,l,l,B.el,l,l,l)],v))}if(x.length!==0){w=A.a([],v)
for(s=x.length,p=0;p<x.length;x.length===s||(0,A.I)(x),++p){o=x[p]
r=new A.ap(999,999)
n=new A.as(B.f.j(0.1),1,B.D,-1)
w.push(A.cL(l,A.r(l,A.d(o.b,l,l,l,l,l,B.hU,l,l,l),B.h,l,l,new A.u(B.C,l,new A.bq(n,n,n,n),new A.ay(r,r,r,r),l,l,B.k),l,l,l,l,B.ut,l,l,l),B.H,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.cdH(m,o),l,l,l,l,l,l,l,l,l,l,!1,B.aJ))}B.c.v(t,A.a([H.iT,D.ej3,B.z,A.cs(B.az,w,B.aM,l,8,8)],v))}return new C.aSn(new A.ac(l,k.a.b*0.88,A.x(A.a([u,A.Z(A.bn(!0,l,t,l,l,D.b5E,l,l,B.B,!1),1)],v),B.j,l,B.d,B.e,0,B.i),l),l)}}
C.aSn.prototype={
A(d){return P.brr(this.c,null)}}
C.aO2.prototype={
A(d){var x=$.cE()
return new A.pA(new C.ckZ(this,x,A.ab(d,B.aw,y.w).w.ax),null,x,null)}}
var z=a.updateTypes(["C(k4)","a9<~>()","o(k4,k4)","V<c,@>(k4)","~(nE)","~()","a0X(D)","~(k4)","k4(V<c,@>)","L<k4>(c)","L<k4>(L<@>)","c(L<k4>)"])
C.dMd.prototype={
$1(d){return d.a===this.a},
$S:340}
C.dMe.prototype={
$0(){return new A.Y(this.a,"Direito")},
$S:1433}
C.dyC.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.dyB.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.dy9.prototype={
$1(d){return d.aE()},
$S:z+3}
C.cWn.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cWi(x,d))},
$S:3}
C.cWi.prototype={
$0(){var x,w=this.a
w.as=!0
x=this.b
w.r=x
w.gOY().sd0(0,x)},
$S:0}
C.cWm.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cWj(x,d))},
$S:3}
C.cWj.prototype={
$0(){var x,w=this.a
w.as=!1
x=this.b
w.r=x
w.gOY().sd0(0,x)},
$S:0}
C.cWl.prototype={
$1(d){var x=null,w=this.a
if(w.c==null)return
w.l(new C.cWk(w))
w.c.a_(y.q).f.aJ(A.cI(x,x,x,x,x,B.v,x,A.d(d,x,x,x,x,x,x,x,x,x),x,B.a9,x,x,x,x,x,x,x,x,x,x))},
$S:3}
C.cWk.prototype={
$0(){return this.a.as=!1},
$S:0}
C.cWo.prototype={
$0(){var x=this.a
return x.as=x.gaeT().b},
$S:0}
C.cWp.prototype={
$0(){return this.a.as=!1},
$S:0}
C.cWI.prototype={
$1(d){return this.a.agN()},
$S:5}
C.cWd.prototype={
$2(d,e){var x=this.a
if(x.c==null)return
if(d===e||B.m.a4(d,1000)===0)x.l(new C.cWc(x,d))},
$S:141}
C.cWc.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.cWe.prototype={
$0(){var x=this.b,w=this.a
x.azB(w.a)
x.cx=J.aq(w.a)
x.f=x.e=!1},
$S:0}
C.cWf.prototype={
$0(){var x=this.a
x.e=!1
x.f=J.bF(x.d)},
$S:0}
C.cWg.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cWh.prototype={
$0(){return this.b.rD(this.a.a)},
$S:2}
C.cWq.prototype={
$1(d){var x=this.a.h(0,d.y)
return x==null||x.c!==d.c||x.d!==d.d||x.x!==d.x},
$S:z+0}
C.cWr.prototype={
$0(){var x=this.a
x.azB(this.b)
x.e=!1},
$S:0}
C.cWs.prototype={
$0(){var x=this.a
x.e=!1
x.f=!0},
$S:0}
C.cWz.prototype={
$2(d,e){return B.b.ab(d.y,e.y)},
$S:z+2}
C.cWx.prototype={
$1(d){var x
if(!C.eGw(d,this.a.w))return!1
x=this.b
if(x.length===0)return!0
return B.b.k(d.Q,x)},
$S:z+0}
C.cWy.prototype={
$2(d,e){var x,w=this.a,v=w.y.h(0,d.z)
if(v==null)v=0
w=w.y.h(0,e.z)
x=B.m.ab((w==null?0:w)*1000+e.w,v*1000+d.w)
return x!==0?x:B.b.ab(d.y,e.y)},
$S:z+2}
C.cW8.prototype={
$1(d){return d.aQ("String","dicionario_juridico_cliques_v1",B.S.bi(this.a.y,null))},
$S:532}
C.cW9.prototype={
$1(d){},
$S:17}
C.cWa.prototype={
$1(d){},
$S:17}
C.cWb.prototype={
$1(d){var x=this.a
return new C.a0X(this.b,x.d,new C.cW7(x),null)},
$S:z+6}
C.cW7.prototype={
$1(d){var x=this.a,w=x.c
w.toString
A.ad(w,!1).aH(null)
x.auL(d)},
$S:z+7}
C.cWE.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.cWF.prototype={
$0(){var x=this.a
return x.l(new C.cWD(x,this.b))},
$S:0}
C.cWD.prototype={
$0(){var x=this.a
x.w=this.b.a
x.x=24},
$S:0}
C.cWG.prototype={
$2(d,e){var x=null
return A.r(x,x,B.h,x,x,new A.u(B.f.j(0.06),x,x,A.p(20),x,x,B.k),x,86,x,B.bo,x,x,x,x)},
$S:156}
C.cWH.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.x
if(e>=o)return new A.B(V.Mf,A.fr(A.d("Mostrar mais termos ("+(this.b.length-o)+" restantes)",q,q,q,q,q,q,q,q,q),q,new C.cWB(p),q),q)
x=this.b[e]
o=A.p(20)
w=A.ah(B.f.j(0.08),1)
v=y.p
u=A.a([A.Z(A.d(x.b,q,q,q,q,q,R.e2,q,q,q),1)],v)
t=x.a
if(t.length!==0){s=B.bj.j(0.18)
r=A.p(999)
u.push(A.r(q,A.d(t.toUpperCase(),q,q,q,q,q,D.auX,q,q,q),B.h,q,q,new A.u(s,q,q,r,q,q,B.k),q,q,q,q,B.h5,q,q,q))}u=A.M(u,B.j,q,B.d,B.e,0,q,q)
t=A.d(x.c,q,2,B.y,q,q,A.af(q,q,B.f.j(0.65),q,q,q,q,q,q,q,q,13.5,q,q,q,q,1.45,!0,q,q,q,q,q,q,q,q),q,q,q)
s=A.a([new C.M1(C.dMc(x.e),q)],v)
if(x.f)s.push(D.azV)
if(x.x.length!==0)s.push(D.fmM)
return new A.dI(A.cL(q,A.r(q,A.x(A.a([u,B.ah,t,B.X,A.cs(B.az,s,B.aM,q,6,6)],v),B.n,q,B.d,B.e,0,B.i),B.h,q,q,new A.u(B.x,q,w,o,q,q,B.k),q,q,q,B.bo,B.el,q,q,1/0),B.H,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new C.cWC(p,x),q,q,q,q,q,q,q,q,q,q,!1,B.aJ),q)},
$S:309}
C.cWB.prototype={
$0(){var x=this.a
return x.l(new C.cWA(x))},
$S:0}
C.cWA.prototype={
$0(){return this.a.x+=24},
$S:0}
C.cWC.prototype={
$0(){return this.a.auL(this.b)},
$S:0}
C.cWv.prototype={
$1(d){var x=this.a
return x.l(new C.cWu(x,d))},
$S:3}
C.cWu.prototype={
$0(){var x=this.a
x.r=this.b
x.x=24},
$S:0}
C.cWw.prototype={
$0(){var x=this.a
return x.l(new C.cWt(x))},
$S:0}
C.cWt.prototype={
$0(){var x=this.a
x.r=""
x.gOY().cd(0,B.bL)},
$S:0}
C.cdE.prototype={
$1(d){var x=this.a.c
if(d.b!==x.b)if(d.e!==x.e)x=x.f&&d.f
else x=!0
else x=!1
return x},
$S:z+0}
C.cdF.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.a.c
x=2
return A.b(A.nL(new A.mv(u.b+"\n\n"+u.c)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.a_(y.q).f.aJ(D.dQ9)
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cdG.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.cdH.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
C.ckZ.prototype={
$2(d,e){var x,w,v=null,u=this.b,t=u.gf0()
t=t==null?v:t.a
x=this.a
w=this.c?B.a_:B.h3
u=t==="dicionario:"+x.c.z?D.d5q:new A.ac(1/0,56,U.d_(A1.jk,D.faa,D.ejf,new C.ckX(x,u),A.bP(v,v,v,v,v,v,v,B.zT,v,v,v,v,v,v)),D.fen)
return new A.hn(u,w,v,B.aC,B.hJ,new C.ckY(),A.jD(),v)},
$S:592}
C.ckY.prototype={
$2(d,e){var x=y.Y
return new A.e6(e,!1,A.oO(B.w,d,null,new A.b1(e,new A.aZ(0.96,1,x),x.i("b1<bu.T>"))),null)},
$S:81}
C.ckX.prototype={
$0(){var x=null,w=this.a.c
return this.b.kk(A.a([A2.op(x,x,x,B.bj,A3.f1,x,x,!1,x,x,A4.ls,"dicionario:"+w.z,!0,x,w.c,x,"Dicion\xe1rio Jur\xeddico, "+C.dMc(w.e),B.ep,w.b,B.eF,x,w.x)],y.I))},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"ebJ","exo",8)
x(C,"ebK","eE6",9)
x(C,"eLE","eE5",10)
x(C,"eLD","eDF",11)
var u
w(u=C.amc.prototype,"gbbS","YS",1)
v(u,"gad8","bcm",4)
w(u,"gbxL","agN",5)
w(u,"gbmH","BN",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.k4,A.Q)
w(A.c0,[C.dMd,C.dyC,C.dyB,C.dy9,C.cWn,C.cWm,C.cWl,C.cWI,C.cWq,C.cWx,C.cW8,C.cW9,C.cWa,C.cWb,C.cW7,C.cWv,C.cdE])
w(A.ck,[C.dMe,C.cWi,C.cWj,C.cWk,C.cWo,C.cWp,C.cWc,C.cWe,C.cWf,C.cWg,C.cWh,C.cWr,C.cWs,C.cWE,C.cWF,C.cWD,C.cWB,C.cWA,C.cWC,C.cWu,C.cWw,C.cWt,C.cdF,C.cdG,C.cdH,C.ckX])
x(C.yI,A.X)
x(C.amc,A.a7)
w(A.cK,[C.cWd,C.cWz,C.cWy,C.cWG,C.cWH,C.ckZ,C.ckY])
w(A.a_,[C.M1,C.aV9,C.a0X,C.aSn,C.aO2])})()
A.bE(b.typeUniverse,JSON.parse('{"a0X":{"a_":[],"m":[]},"yI":{"X":[],"m":[]},"amc":{"a7":["yI"]},"M1":{"a_":[],"m":[]},"aV9":{"a_":[],"m":[]},"aSn":{"a_":[],"m":[]},"aO2":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{t:x("J<k4>"),I:x("q<j0>"),P:x("q<k4>"),p:x("q<m>"),y:x("L<k4>"),j:x("L<@>"),a:x("V<c,@>"),w:x("d5"),c:x("bK"),N:x("c"),b:x("k4"),Y:x("aZ<U>"),O:x("z<c>"),q:x("ff"),v:x("C"),z:x("@"),S:x("o"),X:x("Q?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aTL=new A.F(1,0.043137254901960784,0.10588235294117647,0.22745098039215686,B.p)
D.a8i=x([B.tX,B.bj,D.aTL],A.K("q<F>"))
D.bYc=new A.aY(B.a8,B.aB,B.Q,D.a8i,null,null)
D.aIq=new A.u(null,null,null,B.jC,null,D.bYc,B.k)
D.bZ9=new A.aY(B.aO,B.b2,B.Q,D.a8i,B.dx,null)
D.aJa=new A.u(null,null,null,B.eS,null,D.bZ9,B.k)
D.aJh=new A.u(B.bj,null,null,null,null,null,B.ad)
D.b2T=new A.O(10,0,0,0)
D.b5D=new A.O(24,22,24,22)
D.b5E=new A.O(24,22,24,40)
D.azY=new C.aV9(null)
D.b7C=new A.aO(1,B.P,D.azY,null)
D.bps=new A.a4(B.aK,44,F.cT,null,null,null)
D.btI=new A.a4(B.aK,30,I.C4,null,null,null)
D.bvW=new A.a4(Q.a1H,null,B.f,null,null,null)
D.bxx=new A.a4(B.cN,18,B.b5,null,null,null)
D.dy3=new A.Y("em-alta","Em alta")
D.dyw=new A.Y("latim","Latim")
D.dxv=new A.Y("constitucional","Constitucional")
D.dxt=new A.Y("civil","Civil")
D.dz4=new A.Y("penal","Penal")
D.dx1=new A.Y("processual-civil","Processual Civil")
D.duW=new A.Y("processual-penal","Processual Penal")
D.dzE=new A.Y("trabalhista","Trabalhista")
D.dyF=new A.Y("tributario","Tribut\xe1rio")
D.dx4=new A.Y("administrativo","Administrativo")
D.dxP=new A.Y("empresarial","Empresarial")
D.dxw=new A.Y("consumidor","Consumidor")
D.dx5=new A.Y("ambiental","Ambiental")
D.dvX=new A.Y("previdenciario","Previdenci\xe1rio")
D.dxO=new A.Y("eleitoral","Eleitoral")
D.dye=new A.Y("internacional","Internacional")
D.dxE=new A.Y("digital","Digital")
D.EM=x([D.dy3,O.RW,D.dyw,D.dxv,D.dxt,D.dz4,D.dx1,D.duW,D.dzE,D.dyF,D.dx4,D.dxP,D.dxw,D.dx5,D.dvX,D.dxO,D.dye,D.dxE],A.K("q<+(c,c)>"))
D.ckJ=x(["assets/dicionario/termos-01.json","assets/dicionario/termos-02.json","assets/dicionario/termos-03.json","assets/dicionario/termos-04.json","assets/dicionario/termos-05.json","assets/dicionario/termos-06.json","assets/dicionario/termos-07.json","assets/dicionario/termos-08.json","assets/dicionario/termos-09.json","assets/dicionario/termos-10.json","assets/dicionario/termos-11.json","assets/dicionario/termos-12.json","assets/dicionario/termos-13.json","assets/dicionario/termos-14.json","assets/dicionario/termos-15.json","assets/dicionario/termos-16.json","assets/dicionario/termos-17.json","assets/dicionario/termos-18.json","assets/dicionario/termos-19.json","assets/dicionario/termos-20.json"],A.K("q<c>"))
D.ctZ=x([],y.P)
D.d53=new A_.DP(Y.cp,"Ouvindo no Dicion\xe1rio",null)
D.f7F=new A.z("dicionario-player-termo",y.O)
D.d5q=new A.a9j(null,null,null,null,!0,0,D.f7F)
D.aLt=new A.pg(!1,!1,B.bj,!0,90,!0,!0,null)
D.dsf=new A.dU(0,0,0,0,null,null,D.aLt,null)
D.d6q={constitucional:0,civil:1,penal:2,"processual-civil":3,"processual-penal":4,trabalhista:5,tributario:6,administrativo:7,empresarial:8,consumidor:9,ambiental:10,previdenciario:11,eleitoral:12,internacional:13,digital:14}
D.dKX=new A.c5(D.d6q,15,A.K("c5<c>"))
D.ebs=new A.E("Copiado",null,null,null,null,null,null,null,null,null,null)
D.dQ9=new A.ef(D.ebs,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.auX=new A.t(!0,F.cT,null,null,null,null,11,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecx=new A.E("Narra\xe7\xe3o deste termo em produ\xe7\xe3o.",null,W.mL,null,null,null,null,null,null,null,null)
D.dV4=new A.t(!0,I.C4,null,null,null,null,10,B.Y,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edc=new A.E("DICION\xc1RIO JUR\xcdDICO",null,D.dV4,null,null,null,null,null,null,null,null)
D.TQ=new A.t(!0,F.cT,null,null,null,null,13,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efq=new A.E("Defini\xe7\xe3o",null,D.TQ,null,null,null,null,null,null,null,null)
D.efZ=new A.E("Exemplo pr\xe1tico",null,D.TQ,null,null,null,null,null,null,null,null)
D.ej3=new A.E("Termos relacionados",null,D.TQ,null,null,null,null,null,null,null,null)
D.ejf=new A.E("Ouvir termo",null,null,null,null,null,null,null,null,null,null)
D.faa=new A.z("dicionario-ouvir-termo",y.O)
D.faj=new A.z("dicionario-busca-voz",y.O)
D.fdO=new A.z("dicionario-alternancia-infinita",y.O)
D.fen=new A.z("dicionario-botao-ouvir",y.O)
D.azV=new C.M1("Latim",null)
D.fmM=new C.M1("Com narra\xe7\xe3o",null)
D.fmN=new C.M1("Narra\xe7\xe3o Placid Sandbar",null)})();(function staticFields(){$.e86=null
$.dTt=null})()};
(a=>{a["7KFSLhyn22ga/KoynOayfJGANi8="]=a.current})($__dart_deferred_initializers__);