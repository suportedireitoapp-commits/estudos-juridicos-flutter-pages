((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,D={
enQ(d){var x
switch(d){case 3:x=C.d2o
break
case 2:x=C.d0I
break
default:x=C.d1j
break}return x},
a35(d){var x=0,w=A.k(y.a),v,u
var $async$a35=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bf(),$async$a35)
case 3:u=f.fI("favoritos_audio_"+d)
if(u==null)u=B.t
v=A.fI(u,A.T(u).c)
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$a35,w)},
SJ(d,e,f){var x=0,w=A.k(y.a),v,u,t,s
var $async$SJ=A.f(function(g,h){if(g===1)return A.h(h,w)
for(;;)switch(x){case 0:s=A.cw(f,y.g)
if(!s.H(0,e))s.E(0,e)
x=3
return A.b(A.bf(),$async$SJ)
case 3:u=h
t=A.B(s,A.H(s).c)
x=4
return A.b(u.aR("StringList","favoritos_audio_"+d,t),$async$SJ)
case 4:v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$SJ,w)},
wt:function wt(d,e){this.a=d
this.b=e},
CW:function CW(d,e){this.c=d
this.a=e},
R7:function R7(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aYp:function aYp(d,e){this.a=d
this.b=e},
Rd:function Rd(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g}},C
A=c[0]
B=c[2]
D=a.updateHolder(c[28],D)
C=c[58]
D.wt.prototype={
N(){return"OrdenacaoListaAudio."+this.b}}
D.CW.prototype={
B(d){var x,w=null,v=this.c,u=D.enQ(v),t=u.b,s=t.j(0.16),r=A.o(999),q=A.a3(t.j(0.45),1),p=A.a([],y.e)
for(x=1;x<=3;++x)p.push(A.ae(B.n1,x<=v?t:t.j(0.25),w,w,w,11))
p.push(B.bM)
p.push(A.c(u.a,w,w,w,w,w,A.a7(w,w,t,w,w,w,w,w,w,w,w,10.5,w,w,B.a7,w,w,!0,w,w,w,w,w,w,w,w),w,w,w))
return A.p(w,A.F(p,B.j,w,B.d,B.G,0,w,w),B.h,w,w,new A.q(s,w,q,r,w,w,B.k),w,w,new A.K("tag-peso-"+v,y.h),w,B.h8,w,w,w)}}
D.R7.prototype={
B(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=[C.d9c,C.d8M,C.d8y],g=j.f,f=y.h,e=y.e,d=A.a([],e)
for(x=j.c,w=g+"-ordenar-",v=j.e,u=0;u<3;++u){t={}
s=h[u]
t.a=null
r=t.a=s.a
q=x===r
p=q?v.j(0.2):B.v
o=new A.am(999,999)
n=new A.am(999,999)
m=new A.am(999,999)
l=new A.an(q?v:B.f.j(0.1),1,B.A,-1)
q=x===t.a
k=q?v:B.be
k=A.ae(s.b,k,i,i,i,16)
q=q?B.f:B.be
s=A.a([new A.aP(1,B.Q,new A.hk(A.ar(!1,new A.az(n,n,n,n),!0,A.p(B.w,new A.aW(B.I,B.ah,B.e,B.j,i,B.i,i,0,A.a([k,B.mj,A.c(s.c,i,i,i,i,i,new A.n(!0,q,i,i,i,i,12.5,B.K,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i)],e),i),B.h,i,B.TL,new A.q(i,i,new A.be(l,l,l,l),new A.az(m,m,m,m),i,i,B.k),i,i,i,i,i,i,i,i),i,!0,i,i,i,i,new A.K(w+r.b,f),i,i,i,i,i,i,new D.aYp(t,j),i,i,i,i,i,i,i),B.N,!1,0,p,i,i,i,i,!0,B.h,B.B,new A.az(o,o,o,o),i),i)],e)
if(t.a!==C.p0)s.push(B.O)
B.c.v(d,s)}return A.F(d,B.j,new A.K(g+"-ordenacao-peso",f),B.d,B.e,0,i,i)}}
D.Rd.prototype={
B(d){var x=null,w=this.c,v=w?"Tirar dos favoritos":"Favoritar",u=w?B.jW:B.d6
return A.aS(x,C.aDm,x,x,A.ae(u,w?this.e:B.a_,x,x,x,22),x,x,this.d,x,x,x,v,x)}}
var z=a.updateTypes([])
D.aYp.prototype={
$0(){return this.b.d.$1(this.a.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(D.wt,A.Ib)
w(A.ah,[D.CW,D.R7,D.Rd])
x(D.aYp,A.jF)})()
A.k4(b.typeUniverse,JSON.parse('{"CW":{"ah":[],"l":[]},"R7":{"ah":[],"l":[]},"Rd":{"ah":[],"l":[]}}'))
var y={e:A.ao("I<l>"),a:A.ao("ch<e>"),g:A.ao("e"),h:A.ao("K<e>")};(function constants(){C.aDm=new A.aA(44,1/0,44,1/0)
C.K8=new A.M(0,0,0,28)
C.Km=new A.M(16,0,16,28)
C.Ku=new A.M(16,4,16,0)
C.KA=new A.M(20,14,20,24)
C.F6=new D.wt(0,"todos")
C.OZ=new D.wt(1,"peso")
C.p0=new D.wt(2,"favoritos")
C.d0I=new A.P("Peso m\xe9dio",B.aq)
C.d1j=new A.P("Peso baixo",B.tE)
C.aRV=new A.A(1,1,0.30196078431372547,0.1803921568627451,B.p)
C.d2o=new A.P("Peso alto",C.aRV)
C.d8y=new A.aK(C.p0,B.d6,"Favoritos")
C.d8M=new A.aK(C.OZ,B.hb,"Por peso")
C.b8F=new A.aa(61804,"MaterialIcons",!0)
C.d9c=new A.aK(C.F6,C.b8F,"Todos")
C.QV=new A.n(!0,B.f,null,null,null,null,16.5,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.QW=new A.n(!0,B.a_,null,null,null,null,13.5,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.Rm=new A.n(!0,B.f,null,null,null,null,14.5,B.a7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.Rx=new A.n(!0,B.ea,null,null,null,null,14.5,B.a9,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.RX=new A.z("Desempenho",null,B.dw,null,null,null,null,null,null,null,null)})()};
(a=>{a["UzNyrQejMbHaiAt/BO47w5AzAP8="]=a.current})($__dart_deferred_initializers__);