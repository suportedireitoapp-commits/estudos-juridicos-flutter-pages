((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,B={
ee9(d,e,f,g,h){return new B.ax1(h,g,e,d,f,null)},
a0E:function a0E(d,e,f){this.a=d
this.b=e
this.c=f},
ax1:function ax1(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
agI:function agI(d,e,f){this.a=d
this.b=e
this.c=f},
agJ:function agJ(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.a=m},
aqU:function aqU(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.d=$
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.z=j
_.as=_.Q=0
_.b4$=k
_.b2$=l
_.bS$=m
_.b6$=n
_.c=_.a=null},
dIT:function dIT(d,e,f){this.a=d
this.b=e
this.c=f},
dIR:function dIR(d,e){this.a=d
this.b=e},
dIS:function dIS(d,e){this.a=d
this.b=e},
a1Q:function a1Q(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
c4U:function c4U(d,e){this.a=d
this.b=e},
aQO:function aQO(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
atN:function atN(){}},D,F,G,H,I
J=c[1]
A=c[0]
C=c[2]
E=c[303]
B=a.updateHolder(c[138],B)
D=c[1110]
F=c[681]
G=c[309]
H=c[308]
I=c[307]
B.a0E.prototype={}
B.ax1.prototype={
A(d){var x,w,v,u,t=this,s=A.a([],y.q)
for(x=t.c,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
s.push(new B.agI(u.a,u.b,u.c))}return new B.agJ(s,t.d,t.e,t.f,t.r,1.28,5,null,null,null)}}
B.agI.prototype={}
B.agJ.prototype={
J(){var x=y.g,w=y.n
return new B.aqU(new A.dR(0,$.aA()),A.a([],x),A.a([],x),A.a([],w),A.a([],w),C.ay,C.Z,A.as(y.y),null,1,!1)},
ccW(d){return this.e.$1(d)}}
B.aqU.prototype={
a1(){var x,w=this
w.a7()
x=w.mL(w.gbVX())
w.d!==$&&A.bQ()
w.d=x},
a22(d){var x=this.a,w=x.r,v=x.c[d]
x=x.d.k(0,d)?this.a.w:1
return w*v.c*x},
bMj(d){var x,w,v,u,t,s,r=this
if(d.u(0,r.y)&&r.f.length===r.a.c.length)return
x=r.f.length
w=r.a.c.length
r.y=d
if(x!==w){x=A.a([],y.g)
for(w=0+d.a/2,v=0+d.b/2,u=0;t=r.a,u<t.c.length;++u){s=u*2.399963
t=t.r*1.5*Math.sqrt(u)
x.push(new A.q(t*Math.cos(s)+w,t*Math.sin(s)+v))}r.f=x
r.r=A.db(x.length,C.G,!0,y.H)
x=A.a([],y.n)
for(u=0;w=r.f.length,u<w;++u)x.push(r.a22(u))
r.w=x
r.x=A.db(w,0,!0,y.i)}r.aOE()},
aOE(){var x,w,v=this
for(x=0;x<v.f.length;++x){v.w[x]=v.a22(x)
v.x[x]=0}for(x=0;x<700;++x)v.aNz(0.008333333333333333)
w=v.r
C.c.uk(w,0,w.length,C.G)},
aI(d){var x,w,v,u=this
u.aS(d)
if(u.f.length!==u.a.c.length||u.y.gae(0))return
for(x=!1,w=0;w<u.f.length;++w)x=C.hB.Na(x,Math.abs(u.a22(w)-u.w[w])>0.1)
if(!C.hB.Na(x,d.x!==u.a.x))return
v=u.c
v.toString
v=A.bO(v,C.ak)
v=v==null?null:v.ax
if(v===!0){v=u.d
v===$&&A.e()
v.aR(0)
u.aOE()
return}u.as=0
v=u.d
v===$&&A.e()
if(v.a==null){u.z=C.Z
v.ha(0)}},
bVY(d){var x,w,v,u,t,s,r=this,q=C.k.K((d.a-r.z.a)/1e6,0,0.05)
r.z=d
r.Q+=q
r.as+=q
x=A.I(r.f,y.H)
while(r.Q>=0.008333333333333333){r.aNz(0.008333333333333333)
r.Q-=0.008333333333333333}for(w=0,v=0;u=r.f,v<u.length;++v){u=u[v]
t=x[v]
s=u.a-t.a
t=u.b-t.b
w=Math.max(Math.max(w,Math.sqrt(s*s+t*t)),Math.abs(r.x[v])*0.016)}x=r.as
if(x>0.4)x=w<0.06||x>2.6
else x=!1
if(x){x=r.d
x===$&&A.e()
x.aR(0)}x=r.e
x.sB(0,x.a+1)},
aNz(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=g.y,e=f.eX(C.G),d=f.a/Math.max(1,f.b)
for(f=e.a,x=e.b,w=9*a0,v=1-6*a0,u=0;u<g.f.length;++u){t=g.x
s=t[u]
r=g.a22(u)
q=g.w
p=q[u]
o=g.x
t[u]=s+((r-p)*260-o[u]*19)*a0
q[u]=q[u]+o[u]*a0
o=g.f
q=o[u]
p=g.r
r=p[u]
s=Math.max(1,d)
t=r.a+(f-q.a)/s*w
s=r.b+(x-q.b)*s*w
p[u]=new A.q(t,s)
q=Math.max(0,v)
t*=q
q=s*q
p[u]=new A.q(t,q)
p=o[u]
o[u]=new A.q(p.a+t*a0,p.b+q*a0)}for(f=1.6*a0*60,n=0;n<3;++n)for(u=0;u<g.f.length;u=m){for(m=u+1,l=m;x=g.f,l<x.length;++l){w=x[l]
x=x[u]
v=w.a-x.a
x=w.b-x.b
w=g.w
k=w[u]+w[l]+g.a.x
j=Math.sqrt(v*v+x*x)
if(j>=k)continue
i=j<0.01?C.kY:new A.q(v/j,x/j)
x=(k-j)*0.5
w=i.a*x
x=i.b*x
v=g.f
t=v[u]
v[u]=new A.q(t.a-w,t.b-x)
t=v[l]
v[l]=new A.q(t.a+w,t.b+x)
t=g.r
v=t[u]
w*=f
x*=f
t[u]=new A.q(v.a-w,v.b-x)
v=t[l]
t[l]=new A.q(v.a+w,v.b+x)}w=g.w[u]
v=g.y
t=v.a
h=Math.min(w,Math.min(Math.abs(t),Math.abs(v.b))/2)
x[u]=new A.q(C.k.K(x[u].a,h,Math.max(h,t-h)),C.k.K(g.f[u].b,h,Math.max(h,g.y.b-h)))}},
m(){var x=this.d
x===$&&A.e()
x.m()
x=this.e
x.a4$=$.aA()
x.Y$=0
this.baW()},
A(d){var x=A.aw(d).ax,w=this.a
return new A.a9(null,w.f,A.d9(new B.dIT(this,x.k2,x)),null)}}
B.a1Q.prototype={
A(d){var x=this,w=null,v=A.SH(x.c.b)===C.dn?C.f:F.Zn,u=x.d,t=u?1:0
return A.b4(w,!0,w,A.ca(C.bs,A.fp(new B.c4U(x,v),w,C.aw,E.ih(d,C.eG),w,w,new A.aL(w,t,y.t),y.i),C.E,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,x.w,w,w,w,w,w,w,w,w,w,w,w,!1,C.at),!1,w,w,w,w,!1,w,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w,u,w,w,w,w,w,w,w,C.S,w)}}
B.aQO.prototype={
ag(d,e){var x,w=e.eX(C.G),v=e.gdu()/2,u=this.b
if(u<1){$.ar()
x=A.aC()
x.r=this.c.gB(0)
d.aX(w,v,x)}if(u>0){$.ar()
x=A.aC()
x.r=this.d.gB(0)
d.aX(w,v*u,x)}},
bj(d){return d.b!==this.b||!d.c.u(0,this.c)||!d.d.u(0,this.d)}}
B.atN.prototype={
aT(){var x=this
x.ba()
x.dQ()
x.b4$.ar(0,x.gdR())},
ah(){var x,w,v,u,t=this
t.b5()
x=t.c
x.toString
t.bS$=G.fo(x)
x=t.c
x.toString
w=H.ft(x)
if(t.b6$&&!w)for(x=t.b4$,x=A.cd(x,x.r,A.N(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b6$=w},
m(){var x=this,w=x.b2$
if(w!=null)w.T(0,x.gdI())
x.b2$=null
x.Z()}}
var z=a.updateTypes(["~(aS)"])
B.dIT.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this.a
o.bMj(new A.ak(e.b,o.a.f))
x=A.a([],y.a)
for(w=A.h1(o.a.c,0,y.u),v=J.ag(w.a),w=w.b,u=new A.fP(v,w),t=this.b,s=this.c.k3;u.t();){r={}
q=u.c
q=q>=0?new A.W(w+q,v.gC(v)):A.az(A.de())
r.a=null
p=q.a
r.a=p
x.push(new B.a1Q(q.b,o.a.d.k(0,p),t,s,o.a.z,new B.dIR(r,o),null))}return A.cS(o.e,new B.dIS(o,x),null,null)},
$S:149}
B.dIR.prototype={
$0(){return this.b.a.ccW(this.a.a)},
$S:0}
B.dIS.prototype={
$2(d,e){var x,w,v,u,t,s,r=A.a([],y.p)
for(x=A.h1(this.b,0,y.X),w=J.ag(x.a),x=x.b,v=new A.fP(w,x),u=this.a;v.t();){t=v.c
t=t>=0?new A.W(x+t,w.gC(w)):A.az(A.de())
s=t.a
r.push(A.bDQ(t.b,null,A.fv(u.f[s],Math.max(4,u.w[s]))))}return new A.aK(C.Q,null,C.Y,C.h,r,null)},
$S:54}
B.c4U.prototype={
$3(d,e,f){var x=null,w=this.a,v=w.c
return A.cB(new A.B(D.b9z,A.aP(new A.cM(C.aV,C.v,C.h,A.d(v.a,x,x,x,x,x,A.ae(x,x,A.aH(w.f,this.b,e),x,x,x,x,x,x,x,x,15,x,x,C.V,x,1.1,!0,x,x,x,x,x,x,x,x).c3(w.r),C.I,x,x),x),x,x,x),x),x,x,new B.aQO(e,w.e,v.b,x),C.ay)},
$S:79};(function aliases(){var x=B.atN.prototype
x.baW=x.m})();(function installTearOffs(){var x=a._instance_1u
x(B.aqU.prototype,"gbVX","bVY",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.T,[B.a0E,B.agI])
w(A.R,[B.ax1,B.a1Q])
v(B.agJ,A.Q)
v(B.atN,A.Z)
v(B.aqU,B.atN)
w(A.co,[B.dIT,B.dIS])
v(B.dIR,A.c7)
v(B.c4U,A.bA)
v(B.aQO,A.bw)
x(B.atN,I.f6)})()
A.bm(b.typeUniverse,JSON.parse('{"ax1":{"R":[],"h":[]},"agJ":{"Q":[],"h":[]},"a1Q":{"R":[],"h":[]},"aqU":{"Z":["agJ"]},"aQO":{"bw":[],"aO":[]}}'))
var y=(function rtii(){var x=A.G
return{g:x("o<q>"),q:x("o<agI>"),p:x("o<h>"),a:x("o<a1Q>"),n:x("o<M>"),H:x("q"),u:x("agI"),t:x("aL<M>"),X:x("a1Q"),y:x("hw"),i:x("M")}})();(function constants(){D.b9z=new A.P(9,9,9,9)})()};
(a=>{a["UQA+9oLlFveifRpDwjCf8aTysEM="]=a.current})($__dart_deferred_initializers__);