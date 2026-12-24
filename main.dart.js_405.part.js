((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
it(d){var x=d==null?null:C.b.q(J.a3(d))
return x==null?"":x},
aYt(d){if(typeof d=="number")return C.l.a8(d)
return B.b9(A.it(d),null)},
ewb(d){var x=J.P(d),w=A.it(x.h(d,"tema")),v=A.aYt(x.h(d,"ordem_tema"))
x=A.aYt(x.h(d,"total"))
return new A.kR(w,v,x==null?0:x)},
esZ(d){return A.e1Q(d)},
e1Q(d){var x,w=new A.bAD(),v=J.P(d),u=A.it(v.h(d,"id")),t=A.it(v.h(d,"area")),s=A.it(v.h(d,"tema")),r=w.$1(v.h(d,"subtema")),q=A.aYt(v.h(d,"ordem_subtema")),p=w.$1(v.h(d,"markdown")),o=w.$1(v.h(d,"exemplos")),n=w.$1(v.h(d,"termos")),m=v.h(d,"audio_url")
m=w.$1(m==null?v.h(d,"audioUrl"):m)
x=v.h(d,"imageUrl")
return new A.hz(u,t,s,r,q,p,o,n,m,w.$1(x==null?v.h(d,"image_url"):x))},
eHu(d){var x,w,v,u,t,s,r,q,p=B.H(y.N,y.E)
for(x=J.aj(d);x.t();){w=x.gC(x)
v=J.P(w)
u=v.h(w,"tema")
t=u==null?null:C.b.q(J.a3(u))
if(t==null)t=""
if(t.length===0)continue
s=p.h(0,t)
u=s==null
r=u?null:s.b
w=r==null?A.aYt(v.h(w,"ordem_tema")):r
v=u?null:s.c
p.m(0,t,new A.kR(t,w,(v==null?0:v)+1))}x=p.$ti.i("bn<2>")
q=B.G(new B.bn(p,x),x.i("K.E"))
C.c.b9(q,new A.dCi())
return q},
eNW(d){var x=B.G(d,y.A)
C.c.b9(x,new A.dK_())
return x},
aYU(d,e){var x=0,w=B.l(y.p),v,u,t,s,r,q,p,o,n,m,l
var $async$aYU=B.h(function(f,g){if(f===1)return B.i(g,w)
for(;;)switch(x){case 0:n=B.a([],y.t)
u=y.j,t=y.P,s=0
case 3:r={}
q=$.b1().b
q===$&&B.f()
r.a=q.a0("resumos_juridicos").aD(0,d)
e.aU(0,new A.dBs(r))
p=s+1000
r=r.a.jy(s,p-1).aL(0,C.dW)
m=J
l=u
x=6
return B.b(r,$async$aYU)
case 6:o=m.dt(l.a(g),t)
C.c.v(n,o)
if(o.gD(o)<1000){x=5
break}case 4:s=p
x=3
break
case 5:v=n
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$aYU,w)},
aqr(d){return A.eJ1(d)},
eJ1(d){var x=0,w=B.l(y.b),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$aqr=B.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
q=$.b1().b
q===$&&B.f()
p=y.z
x=7
return B.b(q.h4("get_resumos_temas_counts",B.a5(["p_area",d],y.N,p),p).aL(0,C.bj),$async$aqr)
case 7:s=f
p=J.dt(y.j.a(s),y.P)
p=new B.aa(p,A.ecr(),B.N(p).i("aa<aU.E,kR>")).bE(0,new A.dEL())
o=B.G(p,p.$ti.i("K.E"))
r=o
if(J.aq(r)!==0){v=r
x=1
break}u=2
x=6
break
case 4:u=3
m=t.pop()
x=6
break
case 3:x=2
break
case 6:l=A
x=8
return B.b(A.aYU("tema, ordem_tema",B.a5(["area",d],y.N,y.K)),$async$aqr)
case 8:v=l.eHu(f)
x=1
break
case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$aqr,w)},
aZF(d,e){return A.eJ0(d,e)},
eJ0(d,e){var x=0,w=B.l(y.Z),v,u,t
var $async$aZF=B.h(function(f,g){if(f===1)return B.i(g,w)
for(;;)switch(x){case 0:u=$.b1().b
u===$&&B.f()
t=J
x=3
return B.b(u.a0("resumos_juridicos").aD(0,"id, area, tema, subtema, ordem_subtema, markdown, exemplos, termos").aa("area",d).aa("tema",e).pP(0,"ordem_subtema",!0,!1).cb(0,"subtema",!0).bD(5000).aL(0,C.dW),$async$aZF)
case 3:u=t.dt(g,y.P)
u=new B.aa(u,A.dUW(),B.N(u).i("aa<aU.E,hz>")).bE(0,new A.dEK())
u=B.G(u,u.$ti.i("K.E"))
v=A.eNW(u)
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$aZF,w)},
kR:function kR(d,e,f){this.a=d
this.b=e
this.c=f},
hz:function hz(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
bAD:function bAD(){},
dCi:function dCi(){},
dK_:function dK_(){},
dBs:function dBs(d){this.a=d},
dEL:function dEL(){},
dEK:function dEK(){},
ds(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<27;++x){w="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[x]
v="aaaaaaeeeeiiiiooooouuuucnyy"[x]
u=B.a7(u,w,v)}w=B.V("[^a-z0-9]+",!0,!1,!1,!1)
return C.b.q(B.a7(u,w," "))},
vg(d){var x,w,v,u=C.m.n(Math.abs(d)),t=B.a([],y.s)
for(x=u.length;x>0;x=w){w=x-3
C.c.ed(t,0,C.b.Z(u,w<0?0:w,x))}v=d<0?"-":""
return v+C.c.a3(t,".")},
dCH(d,e){var x,w,v=A.ds(e)
for(x=J.aj(d);x.t();){w=x.gC(x)
if(A.ds(w.a)===v)return w}return null}},D,E
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[132],A)
D=c[817]
E=c[820]
A.kR.prototype={
aE(){return B.a5(["tema",this.a,"ordem_tema",this.b,"total",this.c],y.N,y.z)}}
A.hz.prototype={
gaq(){var x=this.d
return x==null||x.length===0?this.c:x},
aE(){var x=this
return B.a5(["id",x.a,"area",x.b,"tema",x.c,"subtema",x.d,"ordem_subtema",x.e,"markdown",x.f,"exemplos",x.r,"termos",x.w,"audio_url",x.x,"imageUrl",x.y],y.N,y.z)}}
var z=a.updateTypes(["p(kR,kR)","p(hz,hz)","C(kR)","C(hz)","c(Q?)","kR(U<c,@>)","hz(U<c,@>)"])
A.bAD.prototype={
$1(d){return A.it(d).length===0?null:A.it(d)},
$S:333}
A.dCi.prototype={
$2(d,e){var x=d.b,w=x!=null
if(w&&e.b!=null){w=e.b
w.toString
return C.m.ab(x,w)}if(w)return-1
if(e.b!=null)return 1
return C.b.ab(d.a,e.a)},
$S:z+0}
A.dK_.prototype={
$2(d,e){var x=d.e,w=e.e,v=x==null,u=!v
if(u&&w!=null&&x!==w)return C.m.ab(x,w)
if(u&&w==null)return-1
if(v&&w!=null)return 1
return C.b.ab(d.gaq(),e.gaq())},
$S:z+1}
A.dBs.prototype={
$2(d,e){var x=this.a
return x.a=x.a.aa(d,e)},
$S:156}
A.dEL.prototype={
$1(d){return d.a.length!==0&&d.c>0},
$S:z+2}
A.dEK.prototype={
$1(d){return d.a.length!==0},
$S:z+3};(function installTearOffs(){var x=a._static_1
x(A,"ePl","it",4)
x(A,"ecr","ewb",5)
x(A,"dUW","esZ",6)})();(function inheritance(){var x=a.inheritMany
x(B.Q,[A.kR,A.hz])
x(B.bV,[A.bAD,A.dEL,A.dEK])
x(B.cI,[A.dCi,A.dK_,A.dBs])})()
var y=(function rtii(){var x=B.J
return{t:x("q<U<c,@>>"),s:x("q<c>"),p:x("L<U<c,@>>"),Z:x("L<hz>"),b:x("L<kR>"),j:x("L<@>"),P:x("U<c,@>"),K:x("Q"),A:x("hz"),N:x("c"),E:x("kR"),z:x("@")}})();(function constants(){var x=a.makeConstList
D.ZI=new B.E(0.4,0.06274509803921569,0.7254901960784313,0.5058823529411764,C.p)
D.Wb=new B.br(C.z,C.z,E.o7,C.z)
D.JS=new B.u(C.x,null,D.Wb,null,null,null,C.k)
D.Mx=new B.O(24,64,24,64)
D.aLt=new B.bt(0,C.ar,C.kX,C.h0,16)
D.a8j=x([D.aLt],B.J("q<bt>"))
D.eo4=new B.F("N\xe3o foi poss\xedvel exportar o PDF agora.",null,null,null,null,null,null,null,null,null,null)
D.zP=new B.ef(D.eo4,null,null,null,null,null,null,null,null,null,null,null,null,C.ac,!1,null,null,null,C.t,null)})()};
(a=>{a["SSW3BcA7ftM4wa69sAVe2YqEltM="]=a.current})($__dart_deferred_initializers__);