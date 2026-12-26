((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,A={
eVq(d){var x
switch(d.a){case 0:x=D.ddm
break
case 1:x=D.ddn
break
case 2:x=D.ddo
break
case 3:x=D.ddp
break
case 4:x=D.ddq
break
case 5:x=D.ddr
break
case 6:x=D.dds
break
case 7:x=D.ddt
break
default:x=null}return x},
aB6:function aB6(d,e){this.a=d
this.b=e},
a9O:function a9O(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
emS(d,e){var x
if(d.length!==e.length)return!1
for(x=0;x<d.length;++x)if(!J.D(d[x],e[x]))return!1
return!0},
BE:function BE(d,e){this.a=d
this.b=e},
by_:function by_(d){this.a=d},
aIo:function aIo(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
bP_:function bP_(d){this.a=d},
xj:function xj(d,e,f){this.a=d
this.b=e
this.c=f},
aUI:function aUI(d,e){this.a=d
this.b=e},
aZL:function aZL(d,e){this.b=d
this.a=e},
aZK:function aZK(d,e){this.b=d
this.a=e}},D,G,E
J=c[1]
B=c[0]
C=c[2]
F=c[303]
A=a.updateHolder(c[102],A)
D=c[623]
G=c[649]
E=c[458]
A.aB6.prototype={
P(){return"FormaGeometricaMotion."+this.b}}
A.a9O.prototype={
A(d){return new A.aIo(A.eVq(this.c),this.d,this.e,0,E.dg,G.wo,null,null)},
gdz(){return E.dg}}
A.BE.prototype={
P(){return"MorphShape."+this.b},
cf2(d){var x,w=new A.by_(d),v=d+1.5707963267948966
switch(this.a){case 0:x=0.86
break
case 1:x=0.8/Math.pow(Math.pow(Math.abs(Math.cos(d)),4.5)+Math.pow(Math.abs(Math.sin(d)),4.5),0.2222222222222222)
break
case 2:x=0.84+0.12*Math.cos(v*8)
break
case 3:x=0.72+0.22*Math.cos(v*5)+0.03*Math.cos(v*10)
break
case 4:x=w.$2(3,0.34)*1.06
break
case 5:x=0.8+0.17*Math.cos(v*4+3.141592653589793)
break
case 6:x=w.$2(6,0.2)
break
case 7:x=0.86+0.07*Math.cos(v*12)
break
default:x=null}return x}}
A.aIo.prototype={
A(d){var x,w,v=this,u=B.a([],y.h)
for(x=v.c,w=0;w<180;++w)u.push(x.cf2(w/180*3.141592653589793*2-1.5707963267948966))
return B.fp(new A.bP_(v),v.x,v.w,F.ih(d,v.r),null,null,new A.aUI(null,new A.xj(u,v.e,v.f)),y.j)}}
A.xj.prototype={
aXD(d,e){var x,w,v,u,t,s,r=e.eX(C.G),q=e.gdu()/2,p=this.a,o=p.length,n=new B.bi($.ar().r,C.a7,null,null,B.a([],y.a)),m=B.a([],y.o)
for(x=this.c*3.141592653589793*2,w=r.a,v=r.b,u=0;u<o;++u){t=u/o*3.141592653589793*2-1.5707963267948966+x
s=q*p[u]
m.push(new B.q(w+s*Math.cos(t),v+s*Math.sin(t)))}p=B.I(m,y.b)
n.H(new B.VS(p,!0))
return n},
u(d,e){if(e==null)return!1
return e instanceof A.xj&&e.c===this.c&&A.emS(e.a,this.a)&&A.emS(e.b,this.b)},
gG(d){return B.aU(this.c,B.e4(this.a),B.e4(this.b),C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a,C.a)}}
A.aUI.prototype={
iw(d){var x,w,v,u,t=this,s=B.a([],y.h)
for(x=0;w=t.a.a,x<w.length;++x){w=w[x]
s.push(w+(t.b.a[x]-w)*d)}w=B.a([],y.c)
for(x=0;v=t.b,u=v.b,x<u.length;++x){v=t.a.b
u=B.aH(v[C.m.a2(x,v.length)],u[x],C.k.K(d,0,1))
u.toString
w.push(u)}u=t.a.c
return new A.xj(s,w,u+(v.c-u)*d)}}
A.aZL.prototype={
ag(d,e){var x,w=this.b,v=w.aXD(0,e)
$.ar()
x=B.aC()
x.sdO(new B.aZ(C.aI,C.b2,C.O,w.b,null,null).dT(0,new B.ac(0,0,0+e.a,0+e.b)))
return d.b0(v,x)},
bj(d){return!d.b.u(0,this.b)}}
A.aZK.prototype={
oX(d){return this.b.aXD(0,d)},
qm(d){return!d.b.u(0,this.b)}}
var z=a.updateTypes(["lP(A,xj,h?)"])
A.by_.prototype={
$2(d,e){var x=6.283185307179586/d,w=C.k.a2(this.a+1.5707963267948966,x)
return Math.cos(3.141592653589793/d)/Math.cos(w-x/2)*(1-e)+e*0.82},
$S:1617}
A.bP_.prototype={
$3(d,e,f){var x=null,w=f==null?x:B.AS(B.aP(f,x,x,x),C.a0,new A.aZK(e,x))
return B.cB(B.tK(w,this.a.d),x,x,new A.aZL(e,x),C.ay)},
$S:z+0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.eQ,[A.aB6,A.BE])
x(B.R,[A.a9O,A.aIo])
w(A.by_,B.co)
w(A.bP_,B.bA)
w(A.xj,B.T)
w(A.aUI,B.aL)
w(A.aZL,B.bw)
w(A.aZK,B.y5)})()
B.bm(b.typeUniverse,JSON.parse('{"a9O":{"R":[],"h":[]},"aIo":{"R":[],"h":[]},"aUI":{"aL":["xj"],"bp":["xj"],"bp.T":"xj","aL.T":"xj"},"aZL":{"bw":[],"aO":[]},"aZK":{"aO":[]}}'))
var y={c:B.G("o<E>"),o:B.G("o<q>"),a:B.G("o<dG>"),h:B.G("o<M>"),b:B.G("q"),j:B.G("xj")};(function constants(){D.bds=new A.aB6(1,"quadradoArredondado")
D.ddm=new A.BE(0,"circle")
D.ddn=new A.BE(1,"squircle")
D.ddo=new A.BE(2,"flower")
D.ddp=new A.BE(3,"star")
D.ddq=new A.BE(4,"triangle")
D.ddr=new A.BE(5,"clover")
D.dds=new A.BE(6,"hexagon")
D.ddt=new A.BE(7,"burst")
D.bdt=new A.aB6(2,"flor")})()};
(a=>{a["zQ0c8e+wuMbikOX+J3lqeAY7ax8="]=a.current})($__dart_deferred_initializers__);