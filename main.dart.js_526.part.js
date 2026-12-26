((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
is(d){var x=d==null?null:C.b.q(J.a1(d))
return x==null?"":x},
aYH(d){if(typeof d=="number")return C.l.a8(d)
return B.b8(A.is(d),null)},
ey8(d){var x=J.P(d),w=A.is(x.h(d,"tema")),v=A.aYH(x.h(d,"ordem_tema"))
x=A.aYH(x.h(d,"total"))
return new A.kT(w,v,x==null?0:x)},
euU(d){return A.e3N(d)},
e3N(d){var x,w=new A.bB7(),v=J.P(d),u=A.is(v.h(d,"id")),t=A.is(v.h(d,"area")),s=A.is(v.h(d,"tema")),r=w.$1(v.h(d,"subtema")),q=A.aYH(v.h(d,"ordem_subtema")),p=w.$1(v.h(d,"markdown")),o=w.$1(v.h(d,"exemplos")),n=w.$1(v.h(d,"termos")),m=v.h(d,"audio_url")
m=w.$1(m==null?v.h(d,"audioUrl"):m)
x=v.h(d,"imageUrl")
return new A.hy(u,t,s,r,q,p,o,n,m,w.$1(x==null?v.h(d,"image_url"):x))},
eJz(d){var x,w,v,u,t,s,r,q,p=B.H(y.N,y.E)
for(x=J.aj(d);x.t();){w=x.gC(x)
v=J.P(w)
u=v.h(w,"tema")
t=u==null?null:C.b.q(J.a1(u))
if(t==null)t=""
if(t.length===0)continue
s=p.h(0,t)
u=s==null
r=u?null:s.b
w=r==null?A.aYH(v.h(w,"ordem_tema")):r
v=u?null:s.c
p.m(0,t,new A.kT(t,w,(v==null?0:v)+1))}x=p.$ti.i("bp<2>")
q=B.G(new B.bp(p,x),x.i("J.E"))
C.c.b9(q,new A.dDV())
return q},
eQ9(d){var x=B.G(d,y.A)
C.c.b9(x,new A.dLI())
return x},
aZ8(d,e){var x=0,w=B.l(y.p),v,u,t,s,r,q,p,o,n,m,l
var $async$aZ8=B.h(function(f,g){if(f===1)return B.i(g,w)
for(;;)switch(x){case 0:n=B.a([],y.t)
u=y.j,t=y.P,s=0
case 3:r={}
q=$.b_().b
q===$&&B.f()
r.a=q.a0("resumos_juridicos").az(0,d)
e.aU(0,new A.dD_(r))
p=s+1000
r=r.a.jx(s,p-1).aF(0,C.dY)
m=J
l=u
x=6
return B.b(r,$async$aZ8)
case 6:o=m.dv(l.a(g),t)
C.c.v(n,o)
if(o.gD(o)<1000){x=5
break}case 4:s=p
x=3
break
case 5:v=n
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$aZ8,w)},
aqz(d){return A.eL8(d)},
eL8(d){var x=0,w=B.l(y.b),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$aqz=B.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
q=$.b_().b
q===$&&B.f()
p=y.z
x=7
return B.b(q.h_("get_resumos_temas_counts",B.a5(["p_area",d],y.N,p),p).aF(0,C.bf),$async$aqz)
case 7:s=f
p=J.dv(y.j.a(s),y.P)
p=new B.ab(p,A.een(),B.N(p).i("ab<b0.E,kT>")).bE(0,new A.dGp())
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
return B.b(A.aZ8("tema, ordem_tema",B.a5(["area",d],y.N,y.K)),$async$aqz)
case 8:v=l.eJz(f)
x=1
break
case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$aqz,w)},
aZW(d,e){return A.eL7(d,e)},
eL7(d,e){var x=0,w=B.l(y.Z),v,u,t
var $async$aZW=B.h(function(f,g){if(f===1)return B.i(g,w)
for(;;)switch(x){case 0:u=$.b_().b
u===$&&B.f()
t=J
x=3
return B.b(u.a0("resumos_juridicos").az(0,"id, area, tema, subtema, ordem_subtema, markdown, exemplos, termos").a9("area",d).a9("tema",e).pK(0,"ordem_subtema",!0,!1).ce(0,"subtema",!0).bA(5000).aF(0,C.dY),$async$aZW)
case 3:u=t.dv(g,y.P)
u=new B.ab(u,A.dWS(),B.N(u).i("ab<b0.E,hy>")).bE(0,new A.dGo())
u=B.G(u,u.$ti.i("J.E"))
v=A.eQ9(u)
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$aZW,w)},
kT:function kT(d,e,f){this.a=d
this.b=e
this.c=f},
hy:function hy(d,e,f,g,h,i,j,k,l,m){var _=this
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
bB7:function bB7(){},
dDV:function dDV(){},
dLI:function dLI(){},
dD_:function dD_(d){this.a=d},
dGp:function dGp(){},
dGo:function dGo(){},
dq(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<27;++x){w="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[x]
v="aaaaaaeeeeiiiiooooouuuucnyy"[x]
u=B.a6(u,w,v)}w=B.S("[^a-z0-9]+",!0,!1,!1,!1)
return C.b.q(B.a6(u,w," "))},
vh(d){var x,w,v,u=C.m.n(Math.abs(d)),t=B.a([],y.s)
for(x=u.length;x>0;x=w){w=x-3
C.c.ec(t,0,C.b.Z(u,w<0?0:w,x))}v=d<0?"-":""
return v+C.c.a3(t,".")},
aZm(d,e){var x,w,v=A.dq(e)
for(x=J.aj(d);x.t();){w=x.gC(x)
if(A.dq(w.a)===v)return w}return null}},D,E
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[131],A)
D=c[810]
E=c[812]
A.kT.prototype={
aE(){return B.a5(["tema",this.a,"ordem_tema",this.b,"total",this.c],y.N,y.z)}}
A.hy.prototype={
gaq(){var x=this.d
return x==null||x.length===0?this.c:x},
aE(){var x=this
return B.a5(["id",x.a,"area",x.b,"tema",x.c,"subtema",x.d,"ordem_subtema",x.e,"markdown",x.f,"exemplos",x.r,"termos",x.w,"audio_url",x.x,"imageUrl",x.y],y.N,y.z)}}
var z=a.updateTypes(["o(kT,kT)","o(hy,hy)","A(kT)","A(hy)","c(Q?)","kT(V<c,@>)","hy(V<c,@>)"])
A.bB7.prototype={
$1(d){return A.is(d).length===0?null:A.is(d)},
$S:292}
A.dDV.prototype={
$2(d,e){var x=d.b,w=x!=null
if(w&&e.b!=null){w=e.b
w.toString
return C.m.ac(x,w)}if(w)return-1
if(e.b!=null)return 1
return C.b.ac(d.a,e.a)},
$S:z+0}
A.dLI.prototype={
$2(d,e){var x=d.e,w=e.e,v=x==null,u=!v
if(u&&w!=null&&x!==w)return C.m.ac(x,w)
if(u&&w==null)return-1
if(v&&w!=null)return 1
return C.b.ac(d.gaq(),e.gaq())},
$S:z+1}
A.dD_.prototype={
$2(d,e){var x=this.a
return x.a=x.a.a9(d,e)},
$S:145}
A.dGp.prototype={
$1(d){return d.a.length!==0&&d.c>0},
$S:z+2}
A.dGo.prototype={
$1(d){return d.a.length!==0},
$S:z+3};(function installTearOffs(){var x=a._static_1
x(A,"eRz","is",4)
x(A,"een","ey8",5)
x(A,"dWS","euU",6)})();(function inheritance(){var x=a.inheritMany
x(B.Q,[A.kT,A.hy])
x(B.bY,[A.bB7,A.dGp,A.dGo])
x(B.cK,[A.dDV,A.dLI,A.dD_])})()
var y=(function rtii(){var x=B.K
return{t:x("q<V<c,@>>"),s:x("q<c>"),p:x("L<V<c,@>>"),Z:x("L<hy>"),b:x("L<kT>"),j:x("L<@>"),P:x("V<c,@>"),K:x("Q"),A:x("hy"),N:x("c"),E:x("kT"),z:x("@")}})();(function constants(){var x=a.makeConstList
D.Zy=new B.F(0.4,0.06274509803921569,0.7254901960784313,0.5058823529411764,C.q)
D.Wd=new B.bq(C.A,C.A,E.oj,C.A)
D.Kl=new B.u(C.y,null,D.Wd,null,null,null,C.k)
D.MX=new B.O(24,64,24,64)
D.aKq=new B.bv(0,C.ap,C.k9,C.fP,16)
D.a87=x([D.aKq],B.K("q<bv>"))
D.em5=new B.E("N\xe3o foi poss\xedvel exportar o PDF agora.",null,null,null,null,null,null,null,null,null,null)
D.A4=new B.eg(D.em5,null,null,null,null,null,null,null,null,null,null,null,null,C.a9,!1,null,null,null,C.v,null)})()};
(a=>{a["+jRPLYpW+vYcRLrs8b5MWIJevs4="]=a.current})($__dart_deferred_initializers__);