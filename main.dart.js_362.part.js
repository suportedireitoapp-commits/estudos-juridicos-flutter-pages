((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,E,A={
ik(d){var x=d==null?null:C.b.u(J.a7(d))
return x==null?"":x},
aVC(d){if(typeof d=="number")return C.l.a9(d)
return B.bg(A.ik(d),null)},
eh9(d){var x=J.R(d),w=A.ik(x.h(d,"tema")),v=A.aVC(x.h(d,"ordem_tema"))
x=A.aVC(x.h(d,"total"))
return new A.lm(w,v,x==null?0:x)},
edY(d){return A.dOE(d)},
dOE(d){var x,w=new A.bwD(),v=J.R(d),u=A.ik(v.h(d,"id")),t=A.ik(v.h(d,"area")),s=A.ik(v.h(d,"tema")),r=w.$1(v.h(d,"subtema")),q=A.aVC(v.h(d,"ordem_subtema")),p=w.$1(v.h(d,"markdown")),o=w.$1(v.h(d,"exemplos")),n=w.$1(v.h(d,"termos")),m=v.h(d,"audio_url")
m=w.$1(m==null?v.h(d,"audioUrl"):m)
x=v.h(d,"imageUrl")
return new A.hl(u,t,s,r,q,p,o,n,m,w.$1(x==null?v.h(d,"image_url"):x))},
esj(d){var x,w,v,u,t,s,r,q,p=B.I(y.N,y.E)
for(x=J.aj(d);x.q();){w=x.gC(x)
v=J.R(w)
u=v.h(w,"tema")
t=u==null?null:C.b.u(J.a7(u))
if(t==null)t=""
if(t.length===0)continue
s=p.h(0,t)
u=s==null
r=u?null:s.b
w=r==null?A.aVC(v.h(w,"ordem_tema")):r
v=u?null:s.c
p.m(0,t,new A.lm(t,w,(v==null?0:v)+1))}x=p.$ti.i("bo<2>")
q=B.G(new B.bo(p,x),x.i("M.E"))
C.c.by(q,new A.dph())
return q},
eyg(d){var x=B.G(d,y.A)
C.c.by(x,new A.dwg())
return x},
aVW(d,e){var x=0,w=B.l(y.p),v,u,t,s,r,q,p,o,n,m,l
var $async$aVW=B.h(function(f,g){if(f===1)return B.i(g,w)
for(;;)switch(x){case 0:n=B.a([],y.t)
u=y.j,t=y.P,s=0
case 3:r={}
q=$.bb().b
q===$&&B.f()
r.a=q.a1("resumos_juridicos").aI(0,d)
e.aW(0,new A.dop(r))
p=s+1000
r=r.a.mC(s,p-1).aJ(0,C.eo)
m=J
l=u
x=6
return B.b(r,$async$aVW)
case 6:o=m.dp(l.a(g),t)
C.c.v(n,o)
if(o.gD(o)<1000){x=5
break}case 4:s=p
x=3
break
case 5:v=n
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$aVW,w)},
aop(d){return A.etK(d)},
etK(d){var x=0,w=B.l(y.b),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$aop=B.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
q=$.bb().b
q===$&&B.f()
p=y.z
x=7
return B.b(q.it("get_resumos_temas_counts",B.a4(["p_area",d],y.N,p),p).aJ(0,C.bk),$async$aop)
case 7:s=f
p=J.dp(y.j.a(s),y.P)
p=new B.a8(p,A.dYP(),B.N(p).i("a8<aU.E,lm>")).bC(0,new A.drw())
o=B.G(p,p.$ti.i("M.E"))
r=o
if(J.at(r)!==0){v=r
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
return B.b(A.aVW("tema, ordem_tema",B.a4(["area",d],y.N,y.K)),$async$aop)
case 8:v=l.esj(f)
x=1
break
case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$aop,w)},
aWA(d,e){return A.etJ(d,e)},
etJ(d,e){var x=0,w=B.l(y.Z),v,u,t
var $async$aWA=B.h(function(f,g){if(f===1)return B.i(g,w)
for(;;)switch(x){case 0:u=$.bb().b
u===$&&B.f()
t=J
x=3
return B.b(u.a1("resumos_juridicos").aI(0,"id, area, tema, subtema, ordem_subtema, markdown, exemplos, termos").ac("area",d).ac("tema",e).pH(0,"ordem_subtema",!0,!1).cf(0,"subtema",!0).bR(5000).aJ(0,C.eo),$async$aWA)
case 3:u=t.dp(g,y.P)
u=new B.a8(u,A.dGZ(),B.N(u).i("a8<aU.E,hl>")).bC(0,new A.drv())
u=B.G(u,u.$ti.i("M.E"))
v=A.eyg(u)
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$aWA,w)},
lm:function lm(d,e,f){this.a=d
this.b=e
this.c=f},
hl:function hl(d,e,f,g,h,i,j,k,l,m){var _=this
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
bwD:function bwD(){},
dph:function dph(){},
dwg:function dwg(){},
dop:function dop(d){this.a=d},
drw:function drw(){},
drv:function drv(){},
e0(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<27;++x){w="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[x]
v="aaaaaaeeeeiiiiooooouuuucnyy"[x]
u=B.aa(u,w,v)}w=B.W("[^a-z0-9]+",!0,!1,!1,!1)
return C.b.u(B.aa(u,w," "))},
yC(d){var x,w,v,u=C.m.n(Math.abs(d)),t=B.a([],y.s)
for(x=u.length;x>0;x=w){w=x-3
C.c.ea(t,0,C.b.Y(u,w<0?0:w,x))}v=d<0?"-":""
return v+C.c.a3(t,".")},
dpG(d,e){var x,w,v=A.e0(e)
for(x=J.aj(d);x.q();){w=x.gC(x)
if(A.e0(w.a)===v)return w}return null}},D,F
J=c[1]
B=c[0]
C=c[2]
E=c[446]
A=a.updateHolder(c[127],A)
D=c[788]
F=c[752]
A.lm.prototype={
aC(){return B.a4(["tema",this.a,"ordem_tema",this.b,"total",this.c],y.N,y.z)}}
A.hl.prototype={
gj5(){var x=this.d
return x==null||x.length===0?this.c:x},
aC(){var x=this
return B.a4(["id",x.a,"area",x.b,"tema",x.c,"subtema",x.d,"ordem_subtema",x.e,"markdown",x.f,"exemplos",x.r,"termos",x.w,"audio_url",x.x,"imageUrl",x.y],y.N,y.z)}}
var z=a.updateTypes(["t(lm,lm)","t(hl,hl)","A(lm)","A(hl)","c(P?)","lm(U<c,@>)","hl(U<c,@>)"])
A.bwD.prototype={
$1(d){return A.ik(d).length===0?null:A.ik(d)},
$S:321}
A.dph.prototype={
$2(d,e){var x=d.b,w=x!=null
if(w&&e.b!=null){w=e.b
w.toString
return C.m.ag(x,w)}if(w)return-1
if(e.b!=null)return 1
return C.b.ag(d.a,e.a)},
$S:z+0}
A.dwg.prototype={
$2(d,e){var x=d.e,w=e.e,v=x==null,u=!v
if(u&&w!=null&&x!==w)return C.m.ag(x,w)
if(u&&w==null)return-1
if(v&&w!=null)return 1
return C.b.ag(d.gj5(),e.gj5())},
$S:z+1}
A.dop.prototype={
$2(d,e){var x=this.a
return x.a=x.a.ac(d,e)},
$S:155}
A.drw.prototype={
$1(d){return d.a.length!==0&&d.c>0},
$S:z+2}
A.drv.prototype={
$1(d){return d.a.length!==0},
$S:z+3};(function installTearOffs(){var x=a._static_1
x(A,"ezF","ik",4)
x(A,"dYP","eh9",5)
x(A,"dGZ","edY",6)})();(function inheritance(){var x=a.inheritMany
x(B.P,[A.lm,A.hl])
x(B.bV,[A.bwD,A.drw,A.drv])
x(B.cG,[A.dph,A.dwg,A.dop])})()
var y=(function rtii(){var x=B.H
return{t:x("r<U<c,@>>"),s:x("r<c>"),p:x("L<U<c,@>>"),Z:x("L<hl>"),b:x("L<lm>"),j:x("L<@>"),P:x("U<c,@>"),K:x("P"),A:x("hl"),N:x("c"),E:x("lm"),z:x("@")}})();(function constants(){var x=a.makeConstList
D.Yd=new B.C(0.4,0.06274509803921569,0.7254901960784313,0.5058823529411764,C.p)
D.IO=new B.bi(C.z,C.z,F.mR,C.z)
D.J_=new B.u(C.w,null,D.IO,null,null,null,C.k)
D.Lx=new B.O(24,64,24,64)
D.aIY=new B.bx(0,C.at,C.jQ,C.ho,16)
D.a6I=x([D.aIY],B.H("r<bx>"))
D.atQ=new B.o(!0,E.bE,null,null,null,null,8.5,C.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eid=new B.D("N\xe3o foi poss\xedvel exportar o PDF agora.",null,null,null,null,null,null,null,null,null,null)
D.zE=new B.eh(D.eid,null,null,null,null,null,null,null,null,null,null,null,null,C.a3,!1,null,null,null,C.r,null)})()};
(a=>{a["o8ZxhfLSrX+hExGCbnuAb51yt3Y="]=a.current})($__dart_deferred_initializers__);