((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,K,L,M,N,C={
e57(d,e,f,g,h,i,j,k,l){var x=C.aYB(e),w=C.aYB(e),v=A.T("[^a-z0-9]+",!0,!1,!1,!1)
w=A.a6(w,v,"-")
v=A.T("^-+|-+$",!0,!1,!1,!1)
return new C.k4(d,e,f,g,i,j,l,k,h,x,A.a6(w,v,""),C.aYB(e+" "+f+" "+g+" "+l+" "+C.dMc(i)))},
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
s=D.dKW.k(0,w)?w:C.eDv(x)
r=o.h(d,"traducao_latim")
r=r==null?p:J.a3(r)
if(r==null)r=""
q=o.h(d,"popularidade")
q=q==null?p:J.a3(q)
q=A.b7(q==null?"":q,p)
if(q==null)q=0
o=o.h(d,"audio_url")
return C.e57(n,m,x,t,A.lt(o==null?p:J.a3(o)),s,u,q,r)},
aYB(d){var x,w=A.T("[\xe1\xe0\xe2\xe3\xe4]",!0,!1,!1,!1)
w=A.a6(d.toLowerCase(),w,"a")
x=A.T("[\xe9\xe8\xea\xeb]",!0,!1,!1,!1)
w=A.a6(w,x,"e")
x=A.T("[\xed\xec\xee\xef]",!0,!1,!1,!1)
w=A.a6(w,x,"i")
x=A.T("[\xf3\xf2\xf4\xf5\xf6]",!0,!1,!1,!1)
w=A.a6(w,x,"o")
x=A.T("[\xfa\xf9\xfb\xfc]",!0,!1,!1,!1)
w=A.a6(w,x,"u")
return A.a6(w,"\xe7","c")},
dMc(d){return B.c.eB(D.EL,new C.dMd(d),new C.dMe(d)).b},
eDv(d){var x=C.aYB(d)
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
x=new A.aa(x,C.ebJ(),A.N(x).i("aa<b0.E,k4>")).bE(0,new C.dyB())
x=A.G(x,x.$ti.i("J.E"))
return x},
eE5(d){var x=J.dw(d,y.a)
x=new A.aa(x,C.ebJ(),A.N(x).i("aa<b0.E,k4>")).bE(0,new C.dyA())
x=A.G(x,x.$ti.i("J.E"))
return x},
eDF(d){var x=J.bB(d,new C.dy8(),y.a)
x=A.G(x,x.$ti.i("at.E"))
return B.S.bi(x,null)},
eKk(d){var x,w=$.e86
if(w!=null){x=w.length
d.$2(x,x)
return A.dt(w,y.y)}x=$.dTu
return x==null?$.dTu=C.apK(d):x},
apK(d){return C.eDs(d)},
eDs(d){var x=0,w=A.l(y.y),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$apK=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
s=A.a([],y.P)
r=5000
q=0,n=y.N,m=y.t,l=y.H
case 7:if(!(q<20)){x=9
break}x=10
return A.b($.p9().ww(D.ckK[q]),$async$apK)
case 10:p=f
i=J
h=s
x=11
return A.b(A.aqr(C.ebK(),p,null,n,m),$async$apK)
case 11:i.e9(h,f)
d.$2(J.aq(s),r)
x=q+1<20?12:13
break
case 12:x=14
return A.b(A.fK(B.Z,null,l),$async$apK)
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
$.dTu=null
throw j
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$apK,w)},
eB4(){var x,w=A.a([],y.P),v=y.N,u=y.S,t=A.H(v,u)
for(x=0;x<18;++x)t.m(0,D.EL[x].a,0)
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
dyB:function dyB(){},
dyA:function dyA(){},
dy8:function dy8(){},
yH:function yH(d,e){this.c=d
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
cWk:function cWk(d){this.a=d},
cWf:function cWf(d,e){this.a=d
this.b=e},
cWj:function cWj(d){this.a=d},
cWg:function cWg(d,e){this.a=d
this.b=e},
cWi:function cWi(d){this.a=d},
cWh:function cWh(d){this.a=d},
cWl:function cWl(d){this.a=d},
cWm:function cWm(d){this.a=d},
cWF:function cWF(d){this.a=d},
cWa:function cWa(d){this.a=d},
cW9:function cW9(d,e){this.a=d
this.b=e},
cWb:function cWb(d,e){this.a=d
this.b=e},
cWc:function cWc(d){this.a=d},
cWd:function cWd(d){this.a=d},
cWe:function cWe(d,e){this.a=d
this.b=e},
cWn:function cWn(d){this.a=d},
cWo:function cWo(d,e){this.a=d
this.b=e},
cWp:function cWp(d){this.a=d},
cWw:function cWw(){},
cWu:function cWu(d,e){this.a=d
this.b=e},
cWv:function cWv(d){this.a=d},
cW5:function cW5(d){this.a=d},
cW6:function cW6(){},
cW7:function cW7(){},
cW8:function cW8(d,e){this.a=d
this.b=e},
cW4:function cW4(d){this.a=d},
cWB:function cWB(d){this.a=d},
cWC:function cWC(d,e){this.a=d
this.b=e},
cWA:function cWA(d,e){this.a=d
this.b=e},
cWD:function cWD(){},
cWE:function cWE(d,e){this.a=d
this.b=e},
cWy:function cWy(d){this.a=d},
cWx:function cWx(d){this.a=d},
cWz:function cWz(d,e){this.a=d
this.b=e},
cWs:function cWs(d){this.a=d},
cWr:function cWr(d,e){this.a=d
this.b=e},
cWt:function cWt(d){this.a=d},
cWq:function cWq(d){this.a=d},
M1:function M1(d,e){this.c=d
this.a=e},
aV7:function aV7(d){this.a=d},
a0W:function a0W(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cdB:function cdB(d){this.a=d},
cdC:function cdC(d,e){this.a=d
this.b=e},
cdD:function cdD(d){this.a=d},
cdE:function cdE(d,e){this.a=d
this.b=e},
aSl:function aSl(d,e){this.c=d
this.a=e},
aO0:function aO0(d,e){this.c=d
this.a=e},
ckW:function ckW(d,e,f){this.a=d
this.b=e
this.c=f},
ckV:function ckV(){},
ckU:function ckU(d,e){this.a=d
this.b=e}},D,O,P,Q,R,S,T,U,V,E,W,X,Y,G,Z,F,A_,H,A0,I,A1,A2,A3,A4,A5
J=c[1]
A=c[0]
B=c[2]
K=c[380]
L=c[943]
M=c[406]
N=c[372]
C=a.updateHolder(c[91],C)
D=c[947]
O=c[180]
P=c[949]
Q=c[414]
R=c[364]
S=c[139]
T=c[245]
U=c[755]
V=c[599]
E=c[227]
W=c[358]
X=c[276]
Y=c[815]
G=c[169]
Z=c[202]
F=c[445]
A_=c[564]
H=c[501]
A0=c[361]
I=c[948]
A1=c[221]
A2=c[376]
A3=c[450]
A4=c[905]
A5=c[675]
C.k4.prototype={
aE(){var x=this
return A.a5(["letra",x.a,"palavra",x.b,"significado",x.c,"exemplo_pratico",x.d,"categoria",x.e,"latim",x.f,"traducao_latim",x.r,"popularidade",x.w,"audio_url",x.x],y.N,y.z)}}
C.yH.prototype={
K(){return C.eB4()}}
C.amc.prototype={
gaxd(){var x=this.r
return x===$?this.r=this.a.c:x},
gOX(){var x,w=this.z
if(w===$){x=this.a.c
w=this.z=new A.ci(new A.el(x,B.dC,B.cs),$.aD())}return w},
gaeT(){var x,w,v=this.Q
if(v===$){this.a.toString
x=$.b_M()
w=new G.W0(x)
v=this.Q=w}return v},
p(){var x=this,w=x.dx
if(w!=null)w.T(0)
w=x.dy
if(w!=null)w.ej(x.gad8())
x.gaeT().hP()
w=x.gOX()
w.a1$=$.aD()
w.Y$=0
x.a5()},
YR(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$YR=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(s.gaeT().vM(new C.cWi(s),new C.cWj(s),new C.cWk(s)),$async$YR)
case 7:if(s.c!=null)s.l(new C.cWl(s))
u=2
x=6
break
case 4:u=3
o=t.pop()
p=A.a1(o)
if(p instanceof G.RK){r=p
if(s.c==null){x=1
break}s.l(new C.cWm(s))
p=s.c.a_(y.q).f
r.toString
p.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Permiss\xe3o de microfone negada ou indispon\xedvel",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))}else throw o
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$YR,w)},
b6(){var x,w,v=this
v.bL()
if(v.cy)return
v.cy=!0
x=v.c
x.toString
x=A.oF(x,null,y.X)
w=x==null?null:x.p3
v.dy=w
if(w==null||w.gbt(0)===B.co)$.aJ.p1$.push(new C.cWF(v))
else{w.cF()
x=w.eM$
x.b=!0
x.a.push(v.gad8())
v.dx=A.cB(Y.CX,v.gbxM())}},
bcn(d){if(d===B.co)this.agN()},
agN(){var x,w=this
if(w.c==null||w.db)return
w.db=!0
x=w.dx
if(x!=null)x.T(0)
x=w.dy
if(x!=null)x.ej(w.gad8())
w.BN()},
azA(d){var x,w,v,u,t,s,r=this
r.d=d;++r.ch
r.ay=r.ax=null
x=A.H(y.N,y.S)
for(w=0;w<18;++w)x.m(0,D.EL[w].a,0)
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
f.a=D.cu0
u=4
x=7
return A.b(A.bl(),$async$BN)
case 7:r=a2
q=A.bh(J.w(r.a,"dicionario_juridico_cliques_v1"))
if(q!=null&&q.length!==0){p=y.a.a(B.S.bx(0,q,null))
o=A.H(y.N,y.S)
for(j=J.dl(p),j=j.gS(j);j.t();){n=j.gC(j)
i=n.a
h=A.b7(J.a3(n.b),null)
if(h==null)h=0
J.bo(o,i,h)}s.y=o}J.l5(r,"dicionario_juridico_v2_5000")
d=f
x=8
return A.b(C.eKk(new C.cWa(s)),$async$BN)
case 8:d.a=a2
m=A.bh(J.w(r.a,"dicionario_juridico_delta_v3"))
x=m!=null&&m.length!==0?9:10
break
case 9:d=f
a0=f.a
x=11
return A.b(A.dVe(C.ebK(),m,null,y.N,y.y),$async$BN)
case 11:d.a=s.aFm(a0,a2)
case 10:if(s.c!=null&&J.cf(f.a))s.l(new C.cWb(f,s))
u=2
x=6
break
case 4:u=3
e=t.pop()
l=A.a1(e)
k=A.ak(e)
if(s.c!=null)s.l(new C.cWc(s))
x=1
break
x=6
break
case 3:x=2
break
case 6:o=J.bF(f.a)
if(o){if(s.c!=null)s.l(new C.cWd(s))
x=1
break}A.fK(B.uf,new C.cWe(f,s),y.H)
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$BN,w)},
rD(d){return this.bdy(d)},
bdy(b0){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9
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
return A.b(a2.a0("dicionario_juridico").aD(0,"letra,palavra,significado,exemplo_pratico,categoria,latim,traducao_latim,popularidade,audio_url").cb(0,"palavra",!0).jw(q,q+999).aF(0,B.bf),$async$rD)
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
return A.b(a2.a0("dicionario_juridico").aD(0,"letra,palavra,significado,exemplo_pratico").cb(0,"palavra",!0).jw(q,q+999).aF(0,B.bf),$async$rD)
case 15:a4=b2
p=a4
x=13
break
case 10:x=4
break
case 13:x=16
return A.b(A.aqr(C.eLD(),p,null,a0,a1),$async$rD)
case 16:m=b2
J.e9(r,m)
if(J.aq(m)<1000){x=9
break}x=17
return A.b(A.fK(B.Z,null,d),$async$rD)
case 17:case 8:q+=1000
x=7
break
case 9:if(J.aq(r)===0||s.c==null){x=1
break}d=J.bF(s.d)?b0:s.d
l=s.aFm(d,r)
d=y.N
k=A.H(d,y.b)
for(a0=J.aj(b0);a0.t();){j=a0.gC(a0)
J.bo(k,j.y,j)}i=k
k=r
a0=A.a0(k).i("R<1>")
a5=A.G(new A.R(k,new C.cWn(i),a0),a0.i("J.E"))
h=a5
x=18
return A.b(A.bl(),$async$rD)
case 18:g=b2
a8=g
a9="dicionario_juridico_delta_v3"
x=20
return A.b(A.dVe(C.eLC(),h,null,a1,d),$async$rD)
case 20:x=19
return A.b(a8.aQ("String",a9,b2),$async$rD)
case 19:if(s.c!=null)s.l(new C.cWo(s,l))
u=2
x=6
break
case 4:u=3
a7=t.pop()
f=A.a1(a7)
e=A.ak(a7)
if(s.c!=null&&J.bF(s.d))s.l(new C.cWp(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$rD,w)},
aFm(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=A.H(y.N,y.b)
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
B.c.b9(m,new C.cWw())
return m},
gbmJ(){var x,w,v,u=this,t=C.aYB(B.b.q(u.gaxd())),s=""+u.ch+"|"+u.w+"|"+t+"|"+u.CW,r=u.ax
if(r!=null&&u.ay===s)return r
x=J.bO(u.d,new C.cWu(u,t))
w=A.G(x,x.$ti.i("J.E"))
if(u.w==="em-alta"&&t.length===0){B.c.b9(w,new C.cWv(u))
v=A.c3(w,0,A.cx(200,"count",y.S),A.a0(w).c).bo(0)
u.ax=v
u.ay=s
return v}u.ax=w
u.ay=s
return w},
auK(d){var x=this,w=null,v=x.y,u=d.z,t=v.h(0,u)
v.m(0,u,(t==null?0:t)+1);++x.CW
A.bl().b3(new C.cW5(x),y.v)
v=$.b_().b
v===$&&A.f()
u=y.z
v.h1("increment_dicionario_click",A.a5(["p_palavra",d.b],y.N,u),u).cZ(new C.cW6(),new C.cW7(),y.c)
u=x.c
u.toString
A.dk(B.y,w,new C.cW8(x,d),w,u,!0,!0,!0,B.pw,w,w,!1,!1,y.H)},
A(d){var x,w,v,u=this,t=null,s="PlayfairDisplay",r=A.ab(d,B.T,y.w).w.a.a>=1024,q=r?32:20,p=u.gbmJ(),o=u.at,n=A.zj(d),m=A.bf(t,A.r(t,t,B.h,t,t,new A.u(t,t,A.ah(B.f.j(0.1),34),t,t,t,B.ad),t,256,t,t,t,t,t,256),t,t,t,-64,-64,t),l=A.bf(t,A.al(B.dg,B.f.j(0.07),t,t,t,80),t,t,t,32,28,t),k=A.bA(t,!0,t,new A.dL(new C.cWB(d),"Voltar",t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,"Voltar",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a7,t),j=A.de(B.a8,A.d("Dicion\xe1rio Jur\xeddico",t,1,t,t,t,A.af(t,t,B.f,t,t,t,t,t,s,t,t,r?34:26,B.bx,t,B.q,t,1.05,!0,t,t,t,t,t,t,t,t),t,t,t),B.h,B.aN),i=A.r(t,t,B.h,t,t,new A.u(B.f.j(0.7),t,t,A.p(999),t,t,B.k),t,36,t,t,t,t,t,2),h=J.cf(u.d)?""+J.aq(u.d)+" termos do Direito explicados em linguagem simples, com exemplo pr\xe1tico.":"Termos do Direito explicados em linguagem simples, com exemplo pr\xe1tico.",g=y.p
n=A.r(t,new A.aN(B.V,t,B.a_,B.v,A.a([m,l,D.dse,M.vX,new A.B(new A.O(q,20,q,36),A.x(A.a([k,B.bF,D.btK,B.M,j,B.z,A.M(A.a([i,B.ae,A.Z(A.d(h,t,2,B.x,t,t,A.af(t,t,B.f.j(0.85),t,t,t,t,t,s,t,t,14,B.bx,t,t,t,1.4,!0,t,t,t,t,t,t,t,t),t,t,t),1)],g),B.j,t,B.d,B.e,0,t,t)],g),B.n,t,B.d,B.e,0,B.i),t)],g),t),B.a1,t,t,D.aJc,t,n,t,t,t,t,t,t)
m=r?A.M(A.a([D.b7E,new A.ac(560,t,u.axq(),t)],g),B.j,t,B.d,B.e,0,t,t):A.x(A.a([D.aA_,B.K,u.axq()],g),B.n,t,B.d,B.e,0,B.i)
m=A.r(t,m,B.h,B.C,t,t,t,t,t,B.W,new A.O(q,20,q,20),t,t,t)
l=A.a([],g)
for(x=0;x<18;++x){w=D.EL[x]
k=w.a
j=u.w===k?B.bj:B.C
i=new A.ap(999,999)
v=new A.as(B.f.j(0.1),1,B.D,-1)
h=o.h(0,k)
if(h==null)h=0
k=u.w===k?B.f:B.a2
l.push(new A.B(W.iF,A.cK(t,A.r(t,A.d(w.b+" "+h,t,t,t,t,t,new A.t(!0,k,t,t,t,t,12.5,B.q,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t),t,t,t),B.h,t,t,new A.u(j,t,new A.br(v,v,v,v),new A.aB(i,i,i,i),t,t,B.k),t,t,t,t,B.us,t,t,t),B.G,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,new C.cWC(u,w),t,t,t,t,t,t,t,t,t,t,!1,B.aJ),t))}l=A.dz(A.M(l,B.j,t,B.d,B.e,0,t,t),t,B.G,D.fdL,t,B.eg,t,!1,B.E)
if(u.e&&J.bF(u.d))k="Carregando termos em lotes... "+u.cx+" de 5000"
else{k=p.length
j=k===1?"termo":"termos"
j=""+k+" "+j
k=j}k=A.a([new E.da(n,t),new E.da(m,t),new E.da(new A.B(new A.O(q,24,0,0),A.x(A.a([l,B.K,A.d(k,t,t,t,t,t,A.af(t,t,B.f.j(0.45),t,t,t,t,t,t,t,t,11,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t),B.z],g),B.n,t,B.d,B.e,0,B.i),t),t)],g)
if(u.e&&J.bF(u.d))k.push(new A.ip(new A.O(q,0,q,110),new A.r0(new A.oR(new C.cWD(),4,!0,!0,!0,0,A.x5(),t),t),t))
else if(u.f&&J.bF(u.d))k.push(new E.da(S.e03(u.gbmI()),t))
else{n=p.length
if(n===0){n=A.p(28)
m=A.ah(B.f.j(0.1),1)
l=J.bF(u.d)?"Os termos est\xe3o sendo preparados. Volte daqui a pouco.":"Nenhum termo encontrado para essa busca."
k.push(new A.ip(new A.O(q,0,q,110),new E.da(A.r(t,A.x(A.a([D.bpu,B.z,A.d(l,t,t,t,t,t,A.af(t,t,B.f.j(0.6),t,t,t,t,t,t,t,t,14,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),B.I,t,t)],g),B.j,t,B.d,B.e,0,B.i),B.h,t,t,new A.u(B.y,t,m,n,t,t,B.k),t,t,t,t,K.yc,t,t,1/0),t),t))}else{m=u.x
l=n>m
if(l)n=m
m=l?1:0
k.push(new A.ip(new A.O(q,0,q,110),new A.r0(new A.oR(new C.cWE(u,p),n+m,!1,!0,!0,0,A.x5(),t),t),t))}}return A.r(t,E.nO(t,t,t,B.pW,k),B.h,B.L,t,t,t,t,t,t,t,t,t,t)},
axq(){var x=this,w=null,v=A.p(999),u=A.ah(B.f.j(0.15),1),t=A.r(w,A5.v6,B.h,w,w,D.aJj,w,40,w,D.b2W,w,w,w,40),s=x.gOX(),r=x.as?"Ouvindo...":"Ex.: usucapi\xe3o, habeas corpus, dolo",q=y.p
r=A.a([t,A.Z(A.cT(w,B.t,!1,w,!0,B.v,w,A.cW(),s,w,w,w,w,w,2,A.eb(w,B.lS,w,B.dF,w,w,w,w,!0,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,A.af(w,w,B.f.j(0.65),w,w,w,w,w,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),r,w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),B.G,!0,w,w,!0,w,!1,w,B.aH,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.cWs(x),w,w,w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,B.kY,!0,B.ag,w,B.aQ,w,w,w,w),1)],q)
if(x.gaxd().length!==0)r.push(A.b5(w,w,w,w,D.bxz,w,w,new C.cWt(x),w,w,w,"Limpar busca",w))
v=A.a([A.Z(A.r(w,A.M(r,B.j,w,B.d,B.e,0,w,w),B.h,w,w,new A.u(B.C,w,u,v,w,w,B.k),w,54,w,w,w,w,w,w),1)],q)
if(x.as)B.c.v(v,A.a([B.O,D.d53],q))
v.push(B.O)
u=x.as
t=u?B.cV:B.bj
v.push(A.cK(w,A.r(w,A.al(u?L.a1Q:A_.oW,B.f,w,w,w,22),B.h,w,w,new A.u(t,w,w,w,w,w,B.ad),w,54,w,w,w,w,w,54),B.G,!1,D.fag,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.gbbT(),w,w,w,w,w,w,w,w,w,w,!1,B.aJ))
return A.M(v,B.j,w,B.d,B.e,0,w,w)}}
C.M1.prototype={
A(d){var x=null,w=B.bj.j(0.14),v=A.p(999),u=A.ah(B.bj.j(0.28),1)
return A.r(x,A.d(this.c,x,x,x,x,x,D.auZ,x,x,x),B.h,x,x,new A.u(w,x,u,v,x,x,B.k),x,x,x,x,B.nq,x,x,x)}}
C.aV7.prototype={
A(d){var x=null
return A.x(A.a([A.d("Buscar termo",x,x,x,x,x,A.af(x,x,B.f.j(0.95),x,x,x,x,x,x,x,x,16,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.aD,A.d("Digite a palavra ou fale, a gente explica sem juridiqu\xeas",x,x,x,x,x,A.af(x,x,B.f.j(0.5),x,x,x,x,x,x,x,x,12.5,x,x,x,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),B.n,x,B.d,B.e,0,B.i)}}
C.a0W.prototype={
A(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=J.bO(m.d,new C.cdB(m))
k=A.kC(k,6,k.$ti.i("J.E"))
x=A.G(k,A.N(k).i("J.E"))
k=A.ab(d,B.T,y.w).w
w=m.c
v=y.p
u=A.r(l,A.M(A.a([A.Z(A.x(A.a([D.ed9,B.ah,A.d(w.b,l,l,l,l,l,A4.av2,l,l,l)],v),B.n,l,B.d,B.e,0,B.i),1),A.b5(l,l,l,l,D.bvY,l,l,new C.cdC(m,d),l,l,l,"Copiar termo",l),A.b5(l,l,l,l,R.ea,l,l,new C.cdD(d),l,l,l,"Fechar",l)],v),B.j,l,B.d,B.e,0,l,l),B.h,l,l,D.aIs,l,l,l,l,D.b5G,l,l,1/0)
t=A.a([new C.M1(C.dMc(w.e),l)],v)
if(w.f)t.push(D.azX)
s=w.x.length!==0
if(s)t.push(D.fmK)
t=A.a([A.cs(B.az,t,B.aM,l,6,6)],v)
r=w.r
if(r.length!==0)B.c.v(t,A.a([B.a6,A.d("Tradu\xe7\xe3o: "+r,l,l,l,l,l,A.af(l,l,B.f.j(0.82),l,l,l,l,l,l,l,l,15,B.bx,l,l,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)],v))
t.push(B.K)
if(s)t.push(new C.aO0(w,l))
else t.push(D.ecu)
t.push(B.bp)
t.push(D.efn)
t.push(B.X)
t.push(A.d(w.c,l,l,l,l,l,A.af(l,l,B.f.j(0.9),l,l,l,l,l,l,l,l,16,l,l,l,l,1.65,!0,l,l,l,l,l,l,l,l),l,l,l))
w=w.d
if(w.length!==0){s=B.bj.j(0.1)
r=A.p(18)
q=A.ah(B.bj.j(0.25),1)
B.c.v(t,A.a([H.iT,D.efW,B.X,A.r(l,A.d(w,l,l,l,l,l,A.af(l,l,B.f.j(0.88),l,l,l,l,l,l,l,l,15,l,l,l,l,1.6,!0,l,l,l,l,l,l,l,l),l,l,l),B.h,l,l,new A.u(s,l,q,r,l,l,B.k),l,l,l,l,B.el,l,l,l)],v))}if(x.length!==0){w=A.a([],v)
for(s=x.length,p=0;p<x.length;x.length===s||(0,A.I)(x),++p){o=x[p]
r=new A.ap(999,999)
n=new A.as(B.f.j(0.1),1,B.D,-1)
w.push(A.cK(l,A.r(l,A.d(o.b,l,l,l,l,l,B.hU,l,l,l),B.h,l,l,new A.u(B.C,l,new A.br(n,n,n,n),new A.aB(r,r,r,r),l,l,B.k),l,l,l,l,B.us,l,l,l),B.G,!1,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new C.cdE(m,o),l,l,l,l,l,l,l,l,l,l,!1,B.aJ))}B.c.v(t,A.a([H.iT,D.ej0,B.z,A.cs(B.az,w,B.aM,l,8,8)],v))}return new C.aSl(new A.ac(l,k.a.b*0.88,A.x(A.a([u,A.Z(A.bn(!0,l,t,l,l,D.b5H,l,l,B.B,!1),1)],v),B.j,l,B.d,B.e,0,B.i),l),l)}}
C.aSl.prototype={
A(d){return O.brn(this.c,null)}}
C.aO0.prototype={
A(d){var x=$.cE()
return new A.pB(new C.ckW(this,x,A.ab(d,B.aw,y.w).w.ax),null,x,null)}}
var z=a.updateTypes(["C(k4)","a9<~>()","o(k4,k4)","V<c,@>(k4)","~(nE)","~()","a0W(D)","~(k4)","k4(V<c,@>)","L<k4>(c)","L<k4>(L<@>)","c(L<k4>)"])
C.dMd.prototype={
$1(d){return d.a===this.a},
$S:306}
C.dMe.prototype={
$0(){return new A.X(this.a,"Direito")},
$S:1441}
C.dyB.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.dyA.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.dy8.prototype={
$1(d){return d.aE()},
$S:z+3}
C.cWk.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cWf(x,d))},
$S:3}
C.cWf.prototype={
$0(){var x,w=this.a
w.as=!0
x=this.b
w.r=x
w.gOX().sd0(0,x)},
$S:0}
C.cWj.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.l(new C.cWg(x,d))},
$S:3}
C.cWg.prototype={
$0(){var x,w=this.a
w.as=!1
x=this.b
w.r=x
w.gOX().sd0(0,x)},
$S:0}
C.cWi.prototype={
$1(d){var x=null,w=this.a
if(w.c==null)return
w.l(new C.cWh(w))
w.c.a_(y.q).f.aJ(A.cI(x,x,x,x,x,B.v,x,A.d(d,x,x,x,x,x,x,x,x,x),x,B.a9,x,x,x,x,x,x,x,x,x,x))},
$S:3}
C.cWh.prototype={
$0(){return this.a.as=!1},
$S:0}
C.cWl.prototype={
$0(){var x=this.a
return x.as=x.gaeT().b},
$S:0}
C.cWm.prototype={
$0(){return this.a.as=!1},
$S:0}
C.cWF.prototype={
$1(d){return this.a.agN()},
$S:5}
C.cWa.prototype={
$2(d,e){var x=this.a
if(x.c==null)return
if(d===e||B.m.a4(d,1000)===0)x.l(new C.cW9(x,d))},
$S:137}
C.cW9.prototype={
$0(){return this.a.cx=this.b},
$S:0}
C.cWb.prototype={
$0(){var x=this.b,w=this.a
x.azA(w.a)
x.cx=J.aq(w.a)
x.f=x.e=!1},
$S:0}
C.cWc.prototype={
$0(){var x=this.a
x.e=!1
x.f=J.bF(x.d)},
$S:0}
C.cWd.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cWe.prototype={
$0(){return this.b.rD(this.a.a)},
$S:2}
C.cWn.prototype={
$1(d){var x=this.a.h(0,d.y)
return x==null||x.c!==d.c||x.d!==d.d||x.x!==d.x},
$S:z+0}
C.cWo.prototype={
$0(){var x=this.a
x.azA(this.b)
x.e=!1},
$S:0}
C.cWp.prototype={
$0(){var x=this.a
x.e=!1
x.f=!0},
$S:0}
C.cWw.prototype={
$2(d,e){return B.b.ab(d.y,e.y)},
$S:z+2}
C.cWu.prototype={
$1(d){var x
if(!C.eGw(d,this.a.w))return!1
x=this.b
if(x.length===0)return!0
return B.b.k(d.Q,x)},
$S:z+0}
C.cWv.prototype={
$2(d,e){var x,w=this.a,v=w.y.h(0,d.z)
if(v==null)v=0
w=w.y.h(0,e.z)
x=B.m.ab((w==null?0:w)*1000+e.w,v*1000+d.w)
return x!==0?x:B.b.ab(d.y,e.y)},
$S:z+2}
C.cW5.prototype={
$1(d){return d.aQ("String","dicionario_juridico_cliques_v1",B.S.bi(this.a.y,null))},
$S:482}
C.cW6.prototype={
$1(d){},
$S:16}
C.cW7.prototype={
$1(d){},
$S:16}
C.cW8.prototype={
$1(d){var x=this.a
return new C.a0W(this.b,x.d,new C.cW4(x),null)},
$S:z+6}
C.cW4.prototype={
$1(d){var x=this.a,w=x.c
w.toString
A.ad(w,!1).aH(null)
x.auK(d)},
$S:z+7}
C.cWB.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.cWC.prototype={
$0(){var x=this.a
return x.l(new C.cWA(x,this.b))},
$S:0}
C.cWA.prototype={
$0(){var x=this.a
x.w=this.b.a
x.x=24},
$S:0}
C.cWD.prototype={
$2(d,e){var x=null
return A.r(x,x,B.h,x,x,new A.u(B.f.j(0.06),x,x,A.p(20),x,x,B.k),x,86,x,B.bo,x,x,x,x)},
$S:163}
C.cWE.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=null,p=this.a,o=p.x
if(e>=o)return new A.B(U.Ma,A.fr(A.d("Mostrar mais termos ("+(this.b.length-o)+" restantes)",q,q,q,q,q,q,q,q,q),q,new C.cWy(p),q),q)
x=this.b[e]
o=A.p(20)
w=A.ah(B.f.j(0.08),1)
v=y.p
u=A.a([A.Z(A.d(x.b,q,q,q,q,q,Q.e2,q,q,q),1)],v)
t=x.a
if(t.length!==0){s=B.bj.j(0.18)
r=A.p(999)
u.push(A.r(q,A.d(t.toUpperCase(),q,q,q,q,q,D.auZ,q,q,q),B.h,q,q,new A.u(s,q,q,r,q,q,B.k),q,q,q,q,B.h5,q,q,q))}u=A.M(u,B.j,q,B.d,B.e,0,q,q)
t=A.d(x.c,q,2,B.x,q,q,A.af(q,q,B.f.j(0.65),q,q,q,q,q,q,q,q,13.5,q,q,q,q,1.45,!0,q,q,q,q,q,q,q,q),q,q,q)
s=A.a([new C.M1(C.dMc(x.e),q)],v)
if(x.f)s.push(D.azX)
if(x.x.length!==0)s.push(D.fmJ)
return new A.dJ(A.cK(q,A.r(q,A.x(A.a([u,B.ah,t,B.X,A.cs(B.az,s,B.aM,q,6,6)],v),B.n,q,B.d,B.e,0,B.i),B.h,q,q,new A.u(B.y,q,w,o,q,q,B.k),q,q,q,B.bo,B.el,q,q,1/0),B.G,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new C.cWz(p,x),q,q,q,q,q,q,q,q,q,q,!1,B.aJ),q)},
$S:260}
C.cWy.prototype={
$0(){var x=this.a
return x.l(new C.cWx(x))},
$S:0}
C.cWx.prototype={
$0(){return this.a.x+=24},
$S:0}
C.cWz.prototype={
$0(){return this.a.auK(this.b)},
$S:0}
C.cWs.prototype={
$1(d){var x=this.a
return x.l(new C.cWr(x,d))},
$S:3}
C.cWr.prototype={
$0(){var x=this.a
x.r=this.b
x.x=24},
$S:0}
C.cWt.prototype={
$0(){var x=this.a
return x.l(new C.cWq(x))},
$S:0}
C.cWq.prototype={
$0(){var x=this.a
x.r=""
x.gOX().cc(0,B.bL)},
$S:0}
C.cdB.prototype={
$1(d){var x=this.a.c
if(d.b!==x.b)if(d.e!==x.e)x=x.f&&d.f
else x=!0
else x=!1
return x},
$S:z+0}
C.cdC.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.a.c
x=2
return A.b(A.nL(new A.mw(u.b+"\n\n"+u.c)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.a_(y.q).f.aJ(D.dQ8)
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cdD.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.cdE.prototype={
$0(){return this.a.e.$1(this.b)},
$S:0}
C.ckW.prototype={
$2(d,e){var x,w,v=null,u=this.b,t=u.gf0()
t=t==null?v:t.a
x=this.a
w=this.c?B.Z:B.h3
u=t==="dicionario:"+x.c.z?D.d5q:new A.ac(1/0,56,T.d_(A0.jk,D.fa7,D.ejc,new C.ckU(x,u),A.bP(v,v,v,v,v,v,v,B.zT,v,v,v,v,v,v)),D.fek)
return new A.hn(u,w,v,B.aC,B.hI,new C.ckV(),A.jD(),v)},
$S:580}
C.ckV.prototype={
$2(d,e){var x=y.Y
return new A.e6(e,!1,A.oO(B.w,d,null,new A.b1(e,new A.aZ(0.96,1,x),x.i("b1<bu.T>"))),null)},
$S:88}
C.ckU.prototype={
$0(){var x=null,w=this.a.c
return this.b.kk(A.a([A1.op(x,x,x,B.bj,A2.f1,x,x,!1,x,x,A3.ls,"dicionario:"+w.z,!0,x,w.c,x,"Dicion\xe1rio Jur\xeddico, "+C.dMc(w.e),B.ep,w.b,B.eF,x,w.x)],y.I))},
$S:0};(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"ebJ","exo",8)
x(C,"ebK","eE6",9)
x(C,"eLD","eE5",10)
x(C,"eLC","eDF",11)
var u
w(u=C.amc.prototype,"gbbT","YR",1)
v(u,"gad8","bcn",4)
w(u,"gbxM","agN",5)
w(u,"gbmI","BN",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.k4,A.Q)
w(A.c0,[C.dMd,C.dyB,C.dyA,C.dy8,C.cWk,C.cWj,C.cWi,C.cWF,C.cWn,C.cWu,C.cW5,C.cW6,C.cW7,C.cW8,C.cW4,C.cWs,C.cdB])
w(A.cm,[C.dMe,C.cWf,C.cWg,C.cWh,C.cWl,C.cWm,C.cW9,C.cWb,C.cWc,C.cWd,C.cWe,C.cWo,C.cWp,C.cWB,C.cWC,C.cWA,C.cWy,C.cWx,C.cWz,C.cWr,C.cWt,C.cWq,C.cdC,C.cdD,C.cdE,C.ckU])
x(C.yH,A.Y)
x(C.amc,A.a7)
w(A.cM,[C.cWa,C.cWw,C.cWv,C.cWD,C.cWE,C.ckW,C.ckV])
w(A.a_,[C.M1,C.aV7,C.a0W,C.aSl,C.aO0])})()
A.bE(b.typeUniverse,JSON.parse('{"a0W":{"a_":[],"m":[]},"yH":{"Y":[],"m":[]},"amc":{"a7":["yH"]},"M1":{"a_":[],"m":[]},"aV7":{"a_":[],"m":[]},"aSl":{"a_":[],"m":[]},"aO0":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{t:x("J<k4>"),I:x("q<j0>"),P:x("q<k4>"),p:x("q<m>"),y:x("L<k4>"),j:x("L<@>"),a:x("V<c,@>"),w:x("d7"),c:x("bK"),N:x("c"),b:x("k4"),Y:x("aZ<U>"),O:x("z<c>"),q:x("ff"),v:x("C"),z:x("@"),S:x("o"),X:x("Q?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aTO=new A.F(1,0.043137254901960784,0.10588235294117647,0.22745098039215686,B.p)
D.a8k=x([B.tX,B.bj,D.aTO],A.K("q<F>"))
D.bYe=new A.aY(B.a8,B.aB,B.Q,D.a8k,null,null)
D.aIs=new A.u(null,null,null,B.jC,null,D.bYe,B.k)
D.bZa=new A.aY(B.aO,B.b2,B.Q,D.a8k,B.dx,null)
D.aJc=new A.u(null,null,null,B.eS,null,D.bZa,B.k)
D.aJj=new A.u(B.bj,null,null,null,null,null,B.ad)
D.b2W=new A.O(10,0,0,0)
D.b5G=new A.O(24,22,24,22)
D.b5H=new A.O(24,22,24,40)
D.aA_=new C.aV7(null)
D.b7E=new A.aO(1,B.P,D.aA_,null)
D.bpu=new A.a4(B.aK,44,F.cT,null,null,null)
D.btK=new A.a4(B.aK,30,I.C2,null,null,null)
D.bvY=new A.a4(P.a1H,null,B.f,null,null,null)
D.bxz=new A.a4(B.cN,18,B.b6,null,null,null)
D.dy2=new A.X("em-alta","Em alta")
D.dyv=new A.X("latim","Latim")
D.dxu=new A.X("constitucional","Constitucional")
D.dxs=new A.X("civil","Civil")
D.dz3=new A.X("penal","Penal")
D.dx0=new A.X("processual-civil","Processual Civil")
D.duV=new A.X("processual-penal","Processual Penal")
D.dzD=new A.X("trabalhista","Trabalhista")
D.dyE=new A.X("tributario","Tribut\xe1rio")
D.dx3=new A.X("administrativo","Administrativo")
D.dxO=new A.X("empresarial","Empresarial")
D.dxv=new A.X("consumidor","Consumidor")
D.dx4=new A.X("ambiental","Ambiental")
D.dvW=new A.X("previdenciario","Previdenci\xe1rio")
D.dxN=new A.X("eleitoral","Eleitoral")
D.dyd=new A.X("internacional","Internacional")
D.dxD=new A.X("digital","Digital")
D.EL=x([D.dy2,N.RQ,D.dyv,D.dxu,D.dxs,D.dz3,D.dx0,D.duV,D.dzD,D.dyE,D.dx3,D.dxO,D.dxv,D.dx4,D.dvW,D.dxN,D.dyd,D.dxD],A.K("q<+(c,c)>"))
D.ckK=x(["assets/dicionario/termos-01.json","assets/dicionario/termos-02.json","assets/dicionario/termos-03.json","assets/dicionario/termos-04.json","assets/dicionario/termos-05.json","assets/dicionario/termos-06.json","assets/dicionario/termos-07.json","assets/dicionario/termos-08.json","assets/dicionario/termos-09.json","assets/dicionario/termos-10.json","assets/dicionario/termos-11.json","assets/dicionario/termos-12.json","assets/dicionario/termos-13.json","assets/dicionario/termos-14.json","assets/dicionario/termos-15.json","assets/dicionario/termos-16.json","assets/dicionario/termos-17.json","assets/dicionario/termos-18.json","assets/dicionario/termos-19.json","assets/dicionario/termos-20.json"],A.K("q<c>"))
D.cu0=x([],y.P)
D.d53=new Z.DN(X.cp,"Ouvindo no Dicion\xe1rio",null)
D.f7C=new A.z("dicionario-player-termo",y.O)
D.d5q=new A.a9j(null,null,null,null,!0,0,D.f7C)
D.aLw=new A.pg(!1,!1,B.bj,!0,90,!0,!0,null)
D.dse=new A.dU(0,0,0,0,null,null,D.aLw,null)
D.d6p={constitucional:0,civil:1,penal:2,"processual-civil":3,"processual-penal":4,trabalhista:5,tributario:6,administrativo:7,empresarial:8,consumidor:9,ambiental:10,previdenciario:11,eleitoral:12,internacional:13,digital:14}
D.dKW=new A.c5(D.d6p,15,A.K("c5<c>"))
D.ebq=new A.E("Copiado",null,null,null,null,null,null,null,null,null,null)
D.dQ8=new A.ef(D.ebq,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.auZ=new A.t(!0,F.cT,null,null,null,null,11,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecu=new A.E("Narra\xe7\xe3o deste termo em produ\xe7\xe3o.",null,V.mL,null,null,null,null,null,null,null,null)
D.dV3=new A.t(!0,I.C2,null,null,null,null,10,B.Y,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ed9=new A.E("DICION\xc1RIO JUR\xcdDICO",null,D.dV3,null,null,null,null,null,null,null,null)
D.TL=new A.t(!0,F.cT,null,null,null,null,13,B.Y,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efn=new A.E("Defini\xe7\xe3o",null,D.TL,null,null,null,null,null,null,null,null)
D.efW=new A.E("Exemplo pr\xe1tico",null,D.TL,null,null,null,null,null,null,null,null)
D.ej0=new A.E("Termos relacionados",null,D.TL,null,null,null,null,null,null,null,null)
D.ejc=new A.E("Ouvir termo",null,null,null,null,null,null,null,null,null,null)
D.fa7=new A.z("dicionario-ouvir-termo",y.O)
D.fag=new A.z("dicionario-busca-voz",y.O)
D.fdL=new A.z("dicionario-alternancia-infinita",y.O)
D.fek=new A.z("dicionario-botao-ouvir",y.O)
D.azX=new C.M1("Latim",null)
D.fmJ=new C.M1("Com narra\xe7\xe3o",null)
D.fmK=new C.M1("Narra\xe7\xe3o Placid Sandbar",null)})();(function staticFields(){$.e86=null
$.dTu=null})()};
(a=>{a["Nu7UU18nYvxdY1iAFbLXWp26MRA="]=a.current})($__dart_deferred_initializers__);