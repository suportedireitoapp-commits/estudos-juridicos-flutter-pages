((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
is(d){var x=d==null?null:C.b.q(J.a3(d))
return x==null?"":x},
aYr(d){if(typeof d=="number")return C.l.a8(d)
return B.b7(A.is(d),null)},
exn(d){var x=J.P(d),w=A.is(x.h(d,"tema")),v=A.aYr(x.h(d,"ordem_tema"))
x=A.aYr(x.h(d,"total"))
return new A.kU(w,v,x==null?0:x)},
eua(d){return A.e39(d)},
e39(d){var x,w=new A.bAL(),v=J.P(d),u=A.is(v.h(d,"id")),t=A.is(v.h(d,"area")),s=A.is(v.h(d,"tema")),r=w.$1(v.h(d,"subtema")),q=A.aYr(v.h(d,"ordem_subtema")),p=w.$1(v.h(d,"markdown")),o=w.$1(v.h(d,"exemplos")),n=w.$1(v.h(d,"termos")),m=v.h(d,"audio_url")
m=w.$1(m==null?v.h(d,"audioUrl"):m)
x=v.h(d,"imageUrl")
return new A.hx(u,t,s,r,q,p,o,n,m,w.$1(x==null?v.h(d,"image_url"):x))},
eIK(d){var x,w,v,u,t,s,r,q,p=B.H(y.N,y.E)
for(x=J.aj(d);x.t();){w=x.gC(x)
v=J.P(w)
u=v.h(w,"tema")
t=u==null?null:C.b.q(J.a3(u))
if(t==null)t=""
if(t.length===0)continue
s=p.h(0,t)
u=s==null
r=u?null:s.b
w=r==null?A.aYr(v.h(w,"ordem_tema")):r
v=u?null:s.c
p.m(0,t,new A.kU(t,w,(v==null?0:v)+1))}x=p.$ti.i("bp<2>")
q=B.G(new B.bp(p,x),x.i("J.E"))
C.c.b9(q,new A.dDu())
return q},
ePg(d){var x=B.G(d,y.A)
C.c.b9(x,new A.dL9())
return x},
aYT(d,e){var x=0,w=B.l(y.p),v,u,t,s,r,q,p,o,n,m,l
var $async$aYT=B.h(function(f,g){if(f===1)return B.i(g,w)
for(;;)switch(x){case 0:n=B.a([],y.t)
u=y.j,t=y.P,s=0
case 3:r={}
q=$.b_().b
q===$&&B.f()
r.a=q.a0("resumos_juridicos").aD(0,d)
e.aV(0,new A.dCz(r))
p=s+1000
r=r.a.jw(s,p-1).aF(0,C.dX)
m=J
l=u
x=6
return B.b(r,$async$aYT)
case 6:o=m.dw(l.a(g),t)
C.c.v(n,o)
if(o.gD(o)<1000){x=5
break}case 4:s=p
x=3
break
case 5:v=n
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$aYT,w)},
aqo(d){return A.eKj(d)},
eKj(d){var x=0,w=B.l(y.b),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$aqo=B.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
q=$.b_().b
q===$&&B.f()
p=y.z
x=7
return B.b(q.h1("get_resumos_temas_counts",B.a5(["p_area",d],y.N,p),p).aF(0,C.bf),$async$aqo)
case 7:s=f
p=J.dw(y.j.a(s),y.P)
p=new B.aa(p,A.edF(),B.N(p).i("aa<b0.E,kU>")).bE(0,new A.dFX())
o=B.G(p,p.$ti.i("J.E"))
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
return B.b(A.aYT("tema, ordem_tema",B.a5(["area",d],y.N,y.K)),$async$aqo)
case 8:v=l.eIK(f)
x=1
break
case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$aqo,w)},
aZF(d,e){return A.eKi(d,e)},
eKi(d,e){var x=0,w=B.l(y.Z),v,u,t
var $async$aZF=B.h(function(f,g){if(f===1)return B.i(g,w)
for(;;)switch(x){case 0:u=$.b_().b
u===$&&B.f()
t=J
x=3
return B.b(u.a0("resumos_juridicos").aD(0,"id, area, tema, subtema, ordem_subtema, markdown, exemplos, termos").a9("area",d).a9("tema",e).pL(0,"ordem_subtema",!0,!1).cc(0,"subtema",!0).bB(5000).aF(0,C.dX),$async$aZF)
case 3:u=t.dw(g,y.P)
u=new B.aa(u,A.dWf(),B.N(u).i("aa<b0.E,hx>")).bE(0,new A.dFW())
u=B.G(u,u.$ti.i("J.E"))
v=A.ePg(u)
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$aZF,w)},
kU:function kU(d,e,f){this.a=d
this.b=e
this.c=f},
hx:function hx(d,e,f,g,h,i,j,k,l,m){var _=this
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
bAL:function bAL(){},
dDu:function dDu(){},
dL9:function dL9(){},
dCz:function dCz(d){this.a=d},
dFX:function dFX(){},
dFW:function dFW(){},
dr(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<27;++x){w="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[x]
v="aaaaaaeeeeiiiiooooouuuucnyy"[x]
u=B.a6(u,w,v)}w=B.S("[^a-z0-9]+",!0,!1,!1,!1)
return C.b.q(B.a6(u,w," "))},
vf(d){var x,w,v,u=C.m.n(Math.abs(d)),t=B.a([],y.s)
for(x=u.length;x>0;x=w){w=x-3
C.c.ec(t,0,C.b.Z(u,w<0?0:w,x))}v=d<0?"-":""
return v+C.c.a3(t,".")},
aZ5(d,e){var x,w,v=A.dr(e)
for(x=J.aj(d);x.t();){w=x.gC(x)
if(A.dr(w.a)===v)return w}return null}},D,E
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[132],A)
D=c[806]
E=c[808]
A.kU.prototype={
aE(){return B.a5(["tema",this.a,"ordem_tema",this.b,"total",this.c],y.N,y.z)}}
A.hx.prototype={
gaq(){var x=this.d
return x==null||x.length===0?this.c:x},
aE(){var x=this
return B.a5(["id",x.a,"area",x.b,"tema",x.c,"subtema",x.d,"ordem_subtema",x.e,"markdown",x.f,"exemplos",x.r,"termos",x.w,"audio_url",x.x,"imageUrl",x.y],y.N,y.z)}}
var z=a.updateTypes(["o(kU,kU)","o(hx,hx)","C(kU)","C(hx)","c(Q?)","kU(V<c,@>)","hx(V<c,@>)"])
A.bAL.prototype={
$1(d){return A.is(d).length===0?null:A.is(d)},
$S:337}
A.dDu.prototype={
$2(d,e){var x=d.b,w=x!=null
if(w&&e.b!=null){w=e.b
w.toString
return C.m.ab(x,w)}if(w)return-1
if(e.b!=null)return 1
return C.b.ab(d.a,e.a)},
$S:z+0}
A.dL9.prototype={
$2(d,e){var x=d.e,w=e.e,v=x==null,u=!v
if(u&&w!=null&&x!==w)return C.m.ab(x,w)
if(u&&w==null)return-1
if(v&&w!=null)return 1
return C.b.ab(d.gaq(),e.gaq())},
$S:z+1}
A.dCz.prototype={
$2(d,e){var x=this.a
return x.a=x.a.a9(d,e)},
$S:136}
A.dFX.prototype={
$1(d){return d.a.length!==0&&d.c>0},
$S:z+2}
A.dFW.prototype={
$1(d){return d.a.length!==0},
$S:z+3};(function installTearOffs(){var x=a._static_1
x(A,"eQG","is",4)
x(A,"edF","exn",5)
x(A,"dWf","eua",6)})();(function inheritance(){var x=a.inheritMany
x(B.Q,[A.kU,A.hx])
x(B.c0,[A.bAL,A.dFX,A.dFW])
x(B.cK,[A.dDu,A.dL9,A.dCz])})()
var y=(function rtii(){var x=B.K
return{t:x("q<V<c,@>>"),s:x("q<c>"),p:x("L<V<c,@>>"),Z:x("L<hx>"),b:x("L<kU>"),j:x("L<@>"),P:x("V<c,@>"),K:x("Q"),A:x("hx"),N:x("c"),E:x("kU"),z:x("@")}})();(function constants(){var x=a.makeConstList
D.Zs=new B.F(0.4,0.06274509803921569,0.7254901960784313,0.5058823529411764,C.p)
D.W8=new B.bq(C.A,C.A,E.of,C.A)
D.Kc=new B.u(C.x,null,D.W8,null,null,null,C.k)
D.MO=new B.O(24,64,24,64)
D.aKF=new B.bw(0,C.ap,C.l8,C.ha,16)
D.a81=x([D.aKF],B.K("q<bw>"))
D.emq=new B.E("N\xe3o foi poss\xedvel exportar o PDF agora.",null,null,null,null,null,null,null,null,null,null)
D.zX=new B.ef(D.emq,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)})()};
(a=>{a["geLhY0HdlQr7dOGEJh5ZIpE7Z2M="]=a.current})($__dart_deferred_initializers__);