((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,E,D,F,G,H,B={WE:function WE(d,e,f){this.c=d
this.d=e
this.a=f},a9W:function a9W(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},aRP:function aRP(d,e,f,g){var _=this
_.d=$
_.b4$=d
_.b2$=e
_.bS$=f
_.b6$=g
_.c=_.a=null},aRO:function aRO(d,e,f,g,h){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.a=h},cpe:function cpe(d){this.a=d},cpd:function cpd(d){this.a=d},GT:function GT(d,e){this.a=d
this.b=e},asw:function asw(){}}
J=c[1]
A=c[0]
C=c[2]
E=c[289]
D=c[297]
F=c[309]
G=c[308]
H=c[307]
B=a.updateHolder(c[196],B)
B.WE.prototype={
A(d){return new B.a9W(this.c,this.d,3,C.qV,1,"Carregando",null)}}
B.a9W.prototype={
J(){return new B.aRP(A.as(y.b),null,1,!1)}}
B.aRP.prototype={
ga23(){var x,w=this,v=w.d
if(v===$){x=A.bH(null,w.a.f,null,1,null,w)
w.d!==$&&A.aW()
w.d=x
v=x}return v},
ah(){this.b9e()
var x=this.c
x.toString
E.q7(x,this.ga23(),0.1)},
aI(d){var x,w,v=this
v.aS(d)
x=v.a.f
if(d.f.a!==x.a){x=v.ga23()
x.aR(0)
x.e=v.a.f
w=v.c
w.toString
E.q7(w,x,0.1)}},
m(){this.ga23().m()
this.b9f()},
A(d){var x,w,v,u=null,t=this.a,s=t.w
t=t.c
x=this.ga23()
w=this.a
v=w.d
return A.b4(u,u,u,new A.da(A.cB(u,u,u,new B.aRO(x,v,w.e,w.r,x),new A.ak(t,t)),u),!1,u,u,u,u,!1,u,!1,u,u,u,u,u,u,u,u,u,u,u,u,s,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,u,C.S,u)}}
B.aRO.prototype={
ag(d,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.gdu(),f=a0.eX(C.G),e=i.b.x
e===$&&A.e()
x=e*3.141592653589793*2
w=new A.bi($.ar().r,C.a7,h,h,A.a([],y.a))
w.sLi(C.a7)
v=new B.cpe(w)
e=x*2
u=new B.GT(f,g*(0.15+0.02*Math.sin(e)))
t=A.a([],y.f)
for(s=i.d,r=f.a,q=f.b,p=0;p<s;++p){o=p*3.141592653589793
n=x+o*2/s
m=n+0.5*Math.sin(n)
o=g*(0.23+0.12*Math.sin(e+o*4/s))
t.push(new B.GT(new A.q(r+o*Math.cos(m),q+o*Math.sin(m)),g*(0.085+0.02*Math.cos(n))))}v.$1(u)
for(e=y.l,s=A.h1(t,0,e),r=J.ag(s.a),s=s.b,q=new A.fP(r,s),o=y.j,n=o.i("b9<at.E>"),m=o.i("at.E");q.t();){l=q.c
l=l>=0?new A.W(s+l,r.gC(r)):A.az(A.de())
k=l.b
v.$1(k)
i.azm(w,u,k,g)
for(l=l.a+1,j=new A.iX(t,l,h,o),j.nf(t,l,h,e),j=new A.b9(j,j.gD(0),n);j.t();){l=j.d
i.azm(w,k,l==null?m.a(l):l,g)}}$.ar()
e=A.aC()
t=i.c
e.r=t.gB(t)
d.b0(w,e)},
azm(b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=b2.a,a3=b1.a,a4=a2.an(0,a3),a5=a4.gdw(),a6=b1.b,a7=b2.b,a8=a6+a7,a9=a6-a7
if(a5<=Math.abs(a9)||a5===0)return
x=C.k.K((a5-a8)/(b3*0.13*this.e),0,1)
if(x>=1)return
if(a5<a8){w=a6*a6
v=a7*a7
u=a5*a5
t=Math.acos(C.k.K((w+u-v)/(2*a6*a5),-1,1))
s=Math.acos(C.k.K((v+u-w)/(2*a7*a5),-1,1))}else{t=0
s=0}r=0.5*(1-x*x)
q=Math.acos(C.k.K(a9/a5,-1,1))
p=t+(q-t)*r
o=s+(3.141592653589793-s-q)*r
n=Math.atan2(a4.b,a4.a)
m=n+p
w=n-p
l=n+3.141592653589793-o
v=n-3.141592653589793+o
k=a3.ak(0,D.BM(m,a6))
j=a3.ak(0,D.BM(w,a6))
i=a2.ak(0,D.BM(l,a7))
h=a2.ak(0,D.BM(v,a7))
a2=Math.sin(p)
a3=Math.sin(o)
g=a6*Math.cos(p)+a7*Math.cos(o)
f=g<=0?1/0:1.1*(a6*a2+a7*a3)/g
a2=new B.cpd(Math.min(f,Math.min(r*2.4,k.an(0,i).gdw()/a8)*Math.min(1,a5*2/a8)))
e=a2.$3(k,m-1.5707963267948966,a6)
d=a2.$3(i,l+1.5707963267948966,a7)
a0=a2.$3(h,v-1.5707963267948966,a7)
a1=a2.$3(j,w+1.5707963267948966,a6)
b0.H(new A.c3(j.a,j.b))
b0.H(new A.ha(a1.a,a1.b,a0.a,a0.b,h.a,h.b))
b0.H(new A.aY(i.a,i.b))
b0.H(new A.ha(d.a,d.b,e.a,e.b,k.a,k.b))
b0.H(new A.di())},
bj(d){return!d.c.u(0,this.c)||d.d!==this.d||d.e!==this.e}}
B.GT.prototype={}
B.asw.prototype={
aT(){var x=this
x.ba()
x.dQ()
x.b4$.ar(0,x.gdR())},
ah(){var x,w,v,u,t=this
t.b5()
x=t.c
x.toString
t.bS$=F.fo(x)
x=t.c
x.toString
w=G.ft(x)
if(t.b6$&&!w)for(x=t.b4$,x=A.cd(x,x.r,A.N(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b6$=w},
m(){var x=this,w=x.b2$
if(w!=null)w.T(0,x.gdI())
x.b2$=null
x.Z()}}
var z=a.updateTypes(["~(GT)"])
B.cpe.prototype={
$1(d){this.a.H(new A.pK(A.fv(d.a,d.b)))
return null},
$S:z+0}
B.cpd.prototype={
$3(d,e,f){return d.ak(0,D.BM(e,f*this.a))},
$S:1618};(function aliases(){var x=B.asw.prototype
x.b9e=x.ah
x.b9f=x.m})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.WE,A.R)
w(B.a9W,A.Q)
w(B.asw,A.Z)
w(B.aRP,B.asw)
w(B.aRO,A.bw)
v(A.bA,[B.cpe,B.cpd])
w(B.GT,A.T)
x(B.asw,H.f6)})()
A.bm(b.typeUniverse,JSON.parse('{"WE":{"R":[],"h":[]},"a9W":{"Q":[],"h":[]},"aRP":{"Z":["a9W"]},"aRO":{"bw":[],"aO":[]}}'))
var y={a:A.G("o<dG>"),f:A.G("o<GT>"),j:A.G("iX<GT>"),l:A.G("GT"),b:A.G("hw")}};
(a=>{a["CeFJ9FOOlqsjH/OHFhzqeuEsLaw="]=a.current})($__dart_deferred_initializers__);