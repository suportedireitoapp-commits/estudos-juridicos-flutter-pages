((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
awQ(d,e){return new C.awP(d,e,null)},
awP:function awP(d,e,f){this.c=d
this.d=e
this.a=f},
ab0:function ab0(d,e,f,g,h,i,j,k,l,m){var _=this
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
alq:function alq(d,e,f,g){var _=this
_.f=_.e=_.d=$
_.b4$=d
_.b2$=e
_.bS$=f
_.b6$=g
_.c=_.a=null},
csy:function csy(d,e){this.a=d
this.b=e},
csA:function csA(d,e){this.a=d
this.b=e},
csz:function csz(d,e){this.a=d
this.b=e},
aMs:function aMs(d,e,f){this.b=d
this.c=e
this.a=f},
aMw:function aMw(d,e,f,g,h,i,j){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.a=j},
asL:function asL(){}},D,E,F,G,H
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[232],C)
D=c[1145]
E=c[309]
F=c[308]
G=c[307]
H=c[458]
C.awP.prototype={
A(d){return new C.ab0(this.c,this.d,26,60,D.cA1,null,H.dg,null,"N\xedvel",null)}}
C.ab0.prototype={
J(){return new C.alq(A.as(y.f),null,1,!1)}}
C.alq.prototype={
gCO(){var x,w,v=this,u=v.d
if(u===$){x=v.a
w=A.NV(null,x.c/x.d,v)
w.ck()
w.e9$.E(0,v.gbYU())
v.d!==$&&A.aW()
v.d=w
u=w}return u},
gOT(){var x,w=this,v=w.e
if(v===$){x=A.bH(null,D.b53,null,1,1,w)
w.e!==$&&A.aW()
w.e=x
v=x}return v},
gIM(){var x,w=this.f
if(w===$){x=this.gCO().x
x===$&&A.e()
w=this.f=B.k.dr(x+0.000001)+1}return w},
bYV(){var x,w,v,u=this,t=u.gCO().x
t===$&&A.e()
x=B.k.dr(t+0.000001)+1
if(x===u.gIM())return
t=u.gIM()
w=u.gIM()
u.l(new C.csy(u,x))
if(x<=t)return
u.gOT().k8(0,0)
for(v=w+1,t=u.a;v<=x;++v)t.toString},
aI(d){var x,w,v,u=this
u.aS(d)
x=u.a
w=x.c
x=x.d
v=w/x
if(d.c===w&&d.d===x)return
x=u.c
x.toString
x=A.bO(x,B.ak)
x=x==null?null:x.ax
if(x===!0){$.aM.p1$.push(new C.csA(u,v))
return}x=u.gCO()
w=x.x
w===$&&A.e()
w=B.k.a6(u.a.x.a*Math.max(0.45,Math.sqrt(Math.abs(v-w))))
x.z=B.dy
x.iJ(v,B.ff,new A.aS(w))},
m(){this.gCO().m()
this.gOT().m()
this.b9x()},
A(d){var x,w=this,v=null,u=A.aw(d),t=w.a,s=t.c,r=t.d,q=B.m.a2(s,r)
t=t.z
r=B.k.dr(s/r+0.000001)
s=w.a
x=s.d
return A.b4(v,v,v,new A.a9(v,s.f,A.cS(new A.lb(A.a([w.gCO(),w.gOT()],y.m)),new C.csz(w,u.ax),v,v),v),!1,v,v,v,v,!0,v,!1,v,v,v,v,v,v,v,v,v,v,v,v,t+" "+(r+1),v,v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,v,B.S,""+q+" of "+x+" points")}}
C.aMs.prototype={
ag(d,e){var x,w,v,u,t,s,r,q=null,p=e.eX(B.G),o=e.gdu()/2,n=this.b,m=Math.sin(n*3.141592653589793),l=1-n,k=B.kC.a8(0,n)*3.141592653589793/3,j=$.ar(),i=A.a([],y.a),h=new A.bi(j.r,B.a7,q,q,i)
for(m=o*0.9*(1+0.2*m*l),j=p.a,x=p.b,w=0;w<6;++w){v=w*3.141592653589793/3+k-1.5707963267948966
u=j+m*Math.cos(v)
v=x+m*Math.sin(v)
if(w===0){v=new A.c3(u,v)
i.push(v)
u=h.f
if(u!=null)v.bw(u)
h.bC()}else{v=new A.aY(u,v)
i.push(v)
u=h.f
if(u!=null)v.bw(u)
h.bC()}}h.H(new A.di())
if(n<1)for(m=3.6*l,l=this.c,w=0;w<12;++w){t=w*3.141592653589793/6+0.2
s=o*(0.95+0.85*B.aw.a8(0,n))
i=Math.cos(t)
v=Math.sin(t)
$.ar()
u=new A.cG(B.aG,B.az,B.aP,B.aS,B.aK)
u.r=l[(w&1)===0?0:1].gB(0)
d.aX(new A.q(j+s*i,x+s*v),m,u)}$.ar()
r=A.aC()
n=this.c
m=n[0]
n=A.aH(m,n[1],0.55)
n.toString
r.sdO(new A.aZ(B.aI,B.b2,B.O,A.a([m,n],y.c),q,q).dT(0,A.fv(p,o)))
d.b0(h,r)
r.b=B.aB
r.c=o*0.16
r.e=B.c4
d.b0(h,r)},
bj(d){return d.b!==this.b||d.c!==this.c}}
C.aMw.prototype={
ag(d,e){var x,w,v,u,t,s,r,q=this,p=q.d,o=(e.b-p)/2,n=e.a,m=o+p,l=new A.ac(0,o,0+n,m),k=p/2,j=new A.ao(k,k),i=A.d4(l,j)
$.ar()
x=A.aC()
x.r=q.f.gB(0)
d.b7(i,x)
w=new A.aZ(B.a2,B.aE,B.O,q.e,null,null).dT(0,l)
x=q.c
if(x<0.5){v=x*2
x=i.d7(5*v)
u=A.aC()
u.sdO(w)
t=1-v
u.Q=new A.wd(B.f.j(0.5*t),B.xa,null,B.Lg)
u.r=B.f.j(t).gB(0)
d.b7(x,u)}x=q.b
if(x<=0)return
u=d.c
J.bC(u.save())
u.clipRRect(A.nY(i),$.o_(),!0)
x=n*x
s=Math.max(p,x)
x=0-Math.max(0,p-x)
r=A.d4(new A.ac(x,o,x+s,m),j)
m=A.aC()
m.sdO(w)
d.b7(r,m)
m=r.a
x=r.b
o=r.c
x=A.ad9(m+8,x+p*0.2,Math.max(m+9,o-10),x+p*0.36,B.eS)
m=A.aC()
m.r=B.f.j(0.35).gB(0)
d.b7(x,m)
if(q.r){n=l.gbq()
m=A.aC()
m.r=B.f.j(0.85).gB(0)
d.aX(new A.q(o-k,n.b),p*0.3,m)}u.restore()},
bj(d){return!0}}
C.asL.prototype={
aT(){var x=this
x.ba()
x.dQ()
x.b4$.ar(0,x.gdR())},
ah(){var x,w,v,u,t=this
t.b5()
x=t.c
x.toString
t.bS$=E.fo(x)
x=t.c
x.toString
w=F.ft(x)
if(t.b6$&&!w)for(x=t.b4$,x=A.cd(x,x.r,A.N(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b6$=w},
m(){var x=this,w=x.b2$
if(w!=null)w.T(0,x.gdI())
x.b2$=null
x.Z()}}
var z=a.updateTypes(["~()"])
C.csy.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.csA.prototype={
$1(d){var x=this.a
if(x.c==null)return
x.gCO().sB(0,this.b)
x.gOT().sB(0,1)},
$S:4}
C.csz.prototype={
$2(d,e){var x,w,v,u,t,s,r=null,q=this.a,p=q.gOT(),o=p.x
o===$&&A.e()
x=q.a
w=x.r
x=x.f
v=Math.sin(o*3.141592653589793)
u=p.x
t=q.gIM()
s=q.a.f
o=A.cB(A.tK(A.aP(A.eP(B.v,A.d(""+t,r,r,r,r,r,A.ae(r,r,B.f,r,r,r,r,r,r,r,r,s*(q.gIM()>99?0.3:0.4),r,r,B.d3,r,1,!0,r,r,r,r,r,r,r,r),r,r,B.aM),r,1+0.45*v*(1-u),r,r),r,r,r),x),r,r,new C.aMs(o,w,r),B.ay)
x=q.a.e
w=q.gCO()
v=w.x
v===$&&A.e()
v=B.k.K(v-(q.gIM()-1),0,1)
p=p.x
q=q.a
u=q.e
q=q.r
t=this.b.k3.j(0.14)
w=w.r
return A.F(A.a([o,B.U,A.a1(new A.da(A.cB(r,r,r,new C.aMw(v,p,u,q,t,w!=null&&w.a!=null,r),new A.ak(1/0,x+24)),r),1)],y.e),B.i,r,B.d,B.e,0,r)},
$S:178};(function aliases(){var x=C.asL.prototype
x.b9x=x.m})();(function installTearOffs(){var x=a._instance_0u
x(C.alq.prototype,"gbYU","bYV",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(C.awP,A.R)
w(C.ab0,A.Q)
w(C.asL,A.Z)
w(C.alq,C.asL)
w(C.csy,A.c7)
w(C.csA,A.bA)
w(C.csz,A.co)
v(A.bw,[C.aMs,C.aMw])
x(C.asL,G.f6)})()
A.bm(b.typeUniverse,JSON.parse('{"awP":{"R":[],"h":[]},"ab0":{"Q":[],"h":[]},"alq":{"Z":["ab0"]},"aMs":{"bw":[],"aO":[]},"aMw":{"bw":[],"aO":[]}}'))
var y={c:A.G("o<E>"),a:A.G("o<dG>"),e:A.G("o<h>"),m:A.G("o<aO?>"),f:A.G("hw")};(function constants(){var x=a.makeConstList
D.b53=new A.aS(75e4)
D.aYz=new A.E(1,0.5450980392156862,0.3607843137254902,1,B.p)
D.aTR=new A.E(1,0.27058823529411763,0.8392156862745098,1,B.p)
D.cA1=x([D.aYz,D.aTR],y.c)})()};
(a=>{a["TWga4maXaKTemlmJw0Dvki2pq+c="]=a.current})($__dart_deferred_initializers__);