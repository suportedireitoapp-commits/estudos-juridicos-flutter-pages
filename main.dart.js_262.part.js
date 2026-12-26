((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,B={
eVa(d){var x
switch(d.a){case 0:x=C.bdl
break
case 1:x=C.bdm
break
case 2:x=C.a2Q
break
default:x=null}return x},
a98:function a98(d,e){this.a=d
this.b=e},
P9:function P9(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
a9B:function a9B(d,e){this.a=d
this.b=e},
aAQ:function aAQ(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bmI:function bmI(d){this.a=d},
bmH:function bmH(d){this.a=d},
aR8:function aR8(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h}},C,F
J=c[1]
A=c[0]
D=c[2]
E=c[303]
B=a.updateHolder(c[189],B)
C=c[726]
F=c[305]
B.a98.prototype={
P(){return"EstiloFloreioEstudos."+this.b}}
B.P9.prototype={
A(d){return new B.aAQ(!0,B.eVa(this.d),this.e,this.f,4.5,D.qS,null,null)},
gdz(){return D.qS}}
B.a9B.prototype={
P(){return"FlourishStyle."+this.b}}
B.aAQ.prototype={
A(d){var x=null
return new A.ew(!0,A.fp(new B.bmH(this),x,D.ac,E.ih(d,this.w),x,new B.bmI(this),new A.aL(x,1,y.f),y.m),x)}}
B.aR8.prototype={
bTX(d,e){var x,w,v,u,t,s,r,q=$.ar(),p=A.a([],y.a),o=new A.bi(q.r,D.a7,null,null,p)
o.H(new A.c3(d*0.09,0))
switch(this.c.a){case 0:q=-e
o.H(new A.ha(d*0.26,q*1.05,d*0.42,q*0.55,d*0.52,e*0.1))
o.H(new A.ha(d*0.62,e*0.78,d*0.9,e*0.95,d*0.97,e*0.2))
o.H(new A.ha(d,q*0.5,d*0.8,q*0.72,d*0.755,q*0.12))
o.H(new A.ha(d*0.74,e*0.3,d*0.86,e*0.36,d*0.88,e*0.06))
break
case 1:for(x=0.09,w=!0,v=0;v<5;++v,x=t){q=C.cs5[v]
u=q.a
t=x+u
s=(w?-1:1)*e*q.b*1.2
q=u*0.35
q=new A.ha(d*(x+q),s,d*(t-q),s,d*t,0)
p.push(q)
r=o.f
if(r!=null)q.bw(r)
o.bC()
w=!w}break
case 2:q=-e
o.H(new A.ha(d*0.3,e*0.5,d*0.42,q*0.6,d*0.64,q*0.1))
o.H(new A.ha(d*0.78,e*0.22,d*0.88,e*0.1,d*0.98,q*0.4))
break}return o},
ag(b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=null,b0=a8.b
if(b0<=0)return
x=b2.a/2
w=b2.b
v=w/2
u=a8.e/2
t=v-u
s=b1.c
s.translate(x,v)
v=$.ar()
r=A.aC()
r.r=a8.d.gB(0)
q=w*0.13*D.kC.a8(0,D.k.K(b0/0.22,0,1))
v=v.r
w=y.a
p=new A.bi(v,D.a7,a9,a9,A.a([],w))
o=-q
n=y.o
m=y.b
o=A.I(A.a([new A.q(0,o*1.25),new A.q(q*0.85,0),new A.q(0,q*1.25),new A.q(o*0.85,0)],n),m)
p.H(new A.VS(o,!0))
b1.b0(p,r)
l=C.b1Y.a8(0,D.k.K((b0-0.1)/0.9,0,1))
if(l<=0)return
b0=A.a([],w)
k=new A.bi(v,D.a7,a9,a9,b0)
for(w=A.oe(a8.bTX(x,t)),v=A.a([],y.C),w=new A.of(w,!1,v),p=a8.c===C.a2Q,o=y.g;w.t();){j=w.c
if(j===0||w.f)A.az(A.jr('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--j
w.hf()
i=v[j].b
i===$&&A.e()
h=Math.max(2,D.k.a6(i.a.length()/2.5))
g=D.k.es(h*l)
f=A.a([],n)
e=A.a([],n)
for(d=0;d<=g;++d){a0=Math.min(d/h,l)
w.hf()
i=v[j].b
i===$&&A.e()
i=i.a.length()
w.hf()
a1=v[j].N3(i*a0)
i=a1.b
a2=i.b
a3=0.35+u*Math.pow(Math.sin(3.141592653589793*(0.06+0.9*a0)),0.8)*(0.55+0.45*Math.abs(a2))
a2=-a2*a3
i=i.a*a3
a4=a1.a
a5=a4.a
a4=a4.b
f.push(new A.q(a5+a2,a4+i))
e.push(new A.q(a5-a2,a4-i))}if(f.length<2)continue
i=A.I(f,m)
D.c.v(i,new A.e0(e,o))
i=A.I(i,m)
i=new A.VS(i,!0)
b0.push(i)
a2=k.f
if(a2!=null)i.bw(a2)
k.bC()
if(p){w.hf()
i=v[j].b
i===$&&A.e()
a8.bEi(k,i.a.length(),new A.yb(w,j).gb0T(),l,t)}}for(b0=[1,-1],w=b0.length,a6=0;a6<w;++a6){a7=b0[a6]
J.bC(s.save())
s.scale(a7,1)
b1.b0(k,r)
s.restore()}},
bEi(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
for(x=d.r,w=0;w<6;++w){v=0.16+w*0.145
u=D.kC.a8(0,D.k.K((a1-v)/0.14,0,1))
if(u<=0)continue
t=a0.$1(e*v)
if(t==null)continue
s=(w&1)===0?-1:1
r=t.b
q=Math.atan2(r.b,r.a)+s*0.85
p=a2*(0.72-w*0.05)*u
o=t.a
r=Math.cos(q)
n=Math.sin(q)
m=p*0.3
l=-n*m
m=r*m
k=o.a
j=o.b
i=p*0.45
h=k+r*i
i=j+n*i
g=new A.c3(k,j)
x.push(g)
f=d.f
if(f!=null)g.bw(f)
d.bC()
r=new A.ec(h+l,i+m,k+r*p,j+n*p)
x.push(r)
n=d.f
if(n!=null)r.bw(n)
d.bC()
r=new A.ec(h-l,i-m,k,j)
x.push(r)
n=d.f
if(n!=null)r.bw(n)
d.bC()
r=new A.di()
x.push(r)
n=d.f
if(n!=null)r.bw(n)
d.bC()}},
bj(d){var x=this
return d.b!==x.b||d.c!==x.c||!d.d.u(0,x.d)||d.e!==x.e}}
var z=a.updateTypes([])
B.bmI.prototype={
$0(){F.rg(this.a.x)},
$S:0}
B.bmH.prototype={
$3(d,e,f){var x=null,w=this.a
return A.cB(x,x,x,new B.aR8(e,w.d,w.e,w.r,x),w.f)},
$S:79};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.eQ,[B.a98,B.a9B])
x(A.R,[B.P9,B.aAQ])
w(B.bmI,A.c7)
w(B.bmH,A.bA)
w(B.aR8,A.bw)})()
A.bm(b.typeUniverse,JSON.parse('{"P9":{"R":[],"h":[]},"aAQ":{"R":[],"h":[]},"aR8":{"bw":[],"aO":[]}}'))
var y={C:A.G("o<vY>"),o:A.G("o<q>"),a:A.G("o<dG>"),b:A.G("q"),g:A.G("e0<q>"),f:A.G("aL<M>"),m:A.G("M")};(function constants(){var x=a.makeConstList
C.ba5=new B.a98(2,"vinha")
C.b1Y=new A.hA(0.445,0.05,0.55,0.95)
C.a2i=new B.a98(0,"voluta")
C.ba4=new B.a98(1,"onda")
C.bdl=new B.a9B(0,"scroll")
C.bdm=new B.a9B(1,"wave")
C.a2Q=new B.a9B(2,"vine")
C.dEC=new A.W(0.28,0.95)
C.dDe=new A.W(0.22,0.72)
C.dEi=new A.W(0.17,0.5)
C.dBQ=new A.W(0.12,0.3)
C.dI2=new A.W(0.09,0.14)
C.cs5=x([C.dEC,C.dDe,C.dEi,C.dBQ,C.dI2],A.G("o<+(M,M)>"))})()};
(a=>{a["Qyc1jZxXau0v0Q9Ri8RE8SC6zHA="]=a.current})($__dart_deferred_initializers__);