((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
e5P(d){var x=new Float32Array(d),w=new Float32Array(d),v=new Float32Array(d),u=new Float32Array(d),t=new Float32Array(d),s=new Float32Array(d),r=new Int32Array(d),q=d*4,p=new Float32Array(q)
q=new Float32Array(q)
return new C.bB_(d,x,w,v,u,t,s,r,p,q,new Int32Array(d))},
eIO(){var x=$.eil
return x==null?$.eil=new C.bB0().$0():x},
aEQ:function aEQ(d,e){this.a=d
this.b=e},
bB_:function bB_(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.z=n},
bB0:function bB0(){}},D,E
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[87],C)
D=c[601]
E=c[128]
C.aEQ.prototype={
P(){return"ParticleShape."+this.b}}
C.bB_.prototype={
apz(b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=b2.a*64
for(x=a7.a,w=a7.f,v=a7.x,u=v.$flags|0,t=a7.b,s=a7.c,r=a7.y,q=r.$flags|0,p=a9+64,o=a7.z,n=a7.w,m=o.$flags|0,l=a7.r,k=0,j=0;j<x;++j){i=l[j]
if(i<=0.004||w[j]<=0)continue
h=w[j]/60
g=k*4
u&2&&A.bq(v)
v[g]=h
f=g+1
v[f]=0
e=g+2
d=h*64/2
v[e]=t[j]-d
a0=g+3
v[a0]=s[j]-d
q&2&&A.bq(r)
r[g]=a9
r[f]=0
r[e]=p
r[a0]=64
a0=B.k.a6(B.k.K(i,0,1)*255)
e=n[j]
m&2&&A.bq(o)
o[k]=(a0<<24|e&16777215)>>>0;++k}if(k===0)return
x=C.eIO()
w=k*4
v=E.e4P(v,0,w)
w=E.e4P(r,0,w)
a1=o.BYTES_PER_ELEMENT
a2=A.i9(0,k,B.m.hG(o.byteLength,a1),a8,a8)*a1
if(B.m.a2(a2,4)!==0)A.az(A.d6("The number of bytes to view must be a multiple of 4",a8))
u=J.e31(B.iu.gcQ(o),o.byteOffset+0*a1,B.m.ai(a2,4))
$.ar()
t=A.aC()
t.a=b1
t.z=B.b5
a3=w.length
if(v.length!==a3)A.az(A.d6('"rstTransforms" and "rects" lengths must match.',a8))
if(B.m.a2(a3,4)!==0)A.az(A.d6('"rstTransforms" and "rects" lengths must be a multiple of four.',a8))
s=u.length
if(s*4!==a3)A.az(A.d6('If non-null, "colors" length must be one fourth the length of "rstTransforms" and "rects".',a8))
r=b0.b
if(r!=null)r.abX(x)
r=b0.b
if(r!=null)r.l6(t)
a4=b0.ai2(x)
a5=J.e33(B.iu.gcQ(u),u.byteOffset,s)
a6=t.acv(B.O)
x=$.b7F()[13]
t=t.z
t=$.ecG().h(0,t)
t.toString
u=a5
A.kW(b0.c,"drawAtlas",[a4,w,v,a6,x,u,t])
a6.delete()},
c5O(d,e){return this.apz(d,e,D.dvu)},
gjE(d){return this.a}}
var z=a.updateTypes([])
C.bB0.prototype={
$0(){var x,w,v,u,t
$.ar()
x=new A.AQ(new A.yJ())
w=A.a7x(x,null)
v=A.aC()
v.r=B.f.gB(0)
w.aX(D.dj8,30,v)
v=A.aC()
v.sdO(A.egD(D.anL,31,A.a([B.f,B.f.j(0.62),B.f.j(0.2),B.f.j(0.05),B.f.j(0)],y.c),D.cdI,B.O,null,null,0))
w.aX(D.anL,31,v)
v=A.aC()
v.r=B.f.gB(0)
w.cJ(D.dO2,v)
u=x.A1()
t=u.acs(192,64)
u.m()
return t},
$S:1716};(function inheritance(){var x=a.inherit
x(C.aEQ,A.eQ)
x(C.bB_,A.T)
x(C.bB0,A.c7)})()
var y={c:A.G("o<E>")};(function constants(){var x=a.makeConstList
D.cdI=x([0,0.14,0.34,0.64,1],A.G("o<M>"))
D.dj8=new A.q(32,32)
D.anL=new A.q(96,32)
D.dvu=new C.aEQ(0,"dot")
D.ao8=new C.aEQ(1,"glow")
D.dO2=new A.ac(130,2,190,62)})();(function staticFields(){$.eil=null})()};
(a=>{a["gsO+gUUs12AjE4g/7RfA3oIJN9w="]=a.current})($__dart_deferred_initializers__);