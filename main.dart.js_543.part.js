((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
iM(d){var x=d==null?null:C.b.q(J.a0(d))
return x==null?"":x},
b59(d){if(typeof d=="number")return C.k.aa(d)
return B.bb(A.iM(d),null)},
eNU(d){var x=J.S(d),w=A.iM(x.h(d,"tema")),v=A.b59(x.h(d,"ordem_tema"))
x=A.b59(x.h(d,"total"))
return new A.l4(w,v,x==null?0:x)},
eKD(d){return A.ejd(d)},
ejd(d){var x,w=new A.bJ2(),v=J.S(d),u=A.iM(v.h(d,"id")),t=A.iM(v.h(d,"area")),s=A.iM(v.h(d,"tema")),r=w.$1(v.h(d,"subtema")),q=A.b59(v.h(d,"ordem_subtema")),p=w.$1(v.h(d,"markdown")),o=w.$1(v.h(d,"exemplos")),n=w.$1(v.h(d,"termos")),m=v.h(d,"audio_url")
m=w.$1(m==null?v.h(d,"audioUrl"):m)
x=v.h(d,"imageUrl")
return new A.hT(u,t,s,r,q,p,o,n,m,w.$1(x==null?v.h(d,"image_url"):x))},
eZC(d){var x,w,v,u,t,s,r,q,p=B.K(y.N,y.E)
for(x=J.ag(d);x.t();){w=x.gC(x)
v=J.S(w)
u=v.h(w,"tema")
t=u==null?null:C.b.q(J.a0(u))
if(t==null)t=""
if(t.length===0)continue
s=p.h(0,t)
u=s==null
r=u?null:s.b
w=r==null?A.b59(v.h(w,"ordem_tema")):r
v=u?null:s.c
p.n(0,t,new A.l4(t,w,(v==null?0:v)+1))}x=p.$ti.i("bs<2>")
q=B.I(new B.bs(p,x),x.i("L.E"))
C.c.bh(q,new A.dSO())
return q},
f5d(d){var x=B.I(d,y.A)
C.c.bh(x,new A.e_F())
return x},
b5C(d,e){var x=0,w=B.m(y.p),v,u,t,s,r,q,p,o,n,m,l
var $async$b5C=B.i(function(f,g){if(f===1)return B.j(g,w)
for(;;)switch(x){case 0:n=B.a([],y.t)
u=y.j,t=y.P,s=0
case 3:r={}
q=$.b5().b
q===$&&B.e()
r.a=q.a3("resumos_juridicos").aB(0,d)
e.ar(0,new A.dRS(r))
p=s+1000
r=r.a.iV(s,p-1).aH(0,C.dq)
m=J
l=u
x=6
return B.b(r,$async$b5C)
case 6:o=m.dB(l.a(g),t)
C.c.v(n,o)
if(o.gD(o)<1000){x=5
break}case 4:s=p
x=3
break
case 5:v=n
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$b5C,w)},
auJ(d){return A.f0b(d)},
f0b(d){var x=0,w=B.m(y.b),v,u=2,t=[],s,r,q,p,o,n,m,l
var $async$auJ=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
q=$.b5().b
q===$&&B.e()
p=y.z
x=7
return B.b(q.h7("get_resumos_temas_counts",B.a6(["p_area",d],y.N,p),p).aH(0,C.bf),$async$auJ)
case 7:s=f
p=J.dB(y.j.a(s),y.P)
p=new B.ab(p,A.eu1(),B.N(p).i("ab<b7.E,l4>")).bK(0,new A.dVk())
o=B.I(p,p.$ti.i("L.E"))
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
return B.b(A.b5C("tema, ordem_tema",B.a6(["area",d],y.N,y.K)),$async$auJ)
case 8:v=l.eZC(f)
x=1
break
case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$auJ,w)},
b6o(d,e){return A.f0a(d,e)},
f0a(d,e){var x=0,w=B.m(y.Z),v,u,t
var $async$b6o=B.i(function(f,g){if(f===1)return B.j(g,w)
for(;;)switch(x){case 0:u=$.b5().b
u===$&&B.e()
t=J
x=3
return B.b(u.a3("resumos_juridicos").aB(0,"id, area, tema, subtema, ordem_subtema, markdown, exemplos, termos").ab("area",d).ab("tema",e).q5(0,"ordem_subtema",!0,!1).cl(0,"subtema",!0).bH(5000).aH(0,C.dq),$async$b6o)
case 3:u=t.dB(g,y.P)
u=new B.ab(u,A.eb6(),B.N(u).i("ab<b7.E,hT>")).bK(0,new A.dVj())
u=B.I(u,u.$ti.i("L.E"))
v=A.f5d(u)
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$b6o,w)},
l4:function l4(d,e,f){this.a=d
this.b=e
this.c=f},
hT:function hT(d,e,f,g,h,i,j,k,l,m){var _=this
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
bJ2:function bJ2(){},
dSO:function dSO(){},
e_F:function e_F(){},
dRS:function dRS(d){this.a=d},
dVk:function dVk(){},
dVj:function dVj(){},
dD(d){var x,w,v,u=d.toLowerCase()
for(x=0;x<27;++x){w="\xe0\xe1\xe2\xe3\xe4\xe5\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf2\xf3\xf4\xf5\xf6\xf9\xfa\xfb\xfc\xe7\xf1\xfd\xff"[x]
v="aaaaaaeeeeiiiiooooouuuucnyy"[x]
u=B.a5(u,w,v)}w=B.U("[^a-z0-9]+",!0,!1,!1,!1)
return C.b.q(B.a5(u,w," "))},
vP(d){var x,w,v,u=C.m.p(Math.abs(d)),t=B.a([],y.s)
for(x=u.length;x>0;x=w){w=x-3
C.c.eu(t,0,C.b.a_(u,w<0?0:w,x))}v=d<0?"-":""
return v+C.c.a5(t,".")},
b5P(d,e){var x,w,v=A.dD(e)
for(x=J.ag(d);x.t();){w=x.gC(x)
if(A.dD(w.a)===v)return w}return null}},D,E
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[150],A)
D=c[907]
E=c[910]
A.l4.prototype={
aJ(){return B.a6(["tema",this.a,"ordem_tema",this.b,"total",this.c],y.N,y.z)}}
A.hT.prototype={
gaq(){var x=this.d
return x==null||x.length===0?this.c:x},
aJ(){var x=this
return B.a6(["id",x.a,"area",x.b,"tema",x.c,"subtema",x.d,"ordem_subtema",x.e,"markdown",x.f,"exemplos",x.r,"termos",x.w,"audio_url",x.x,"imageUrl",x.y],y.N,y.z)}}
var z=a.updateTypes(["p(l4,l4)","p(hT,hT)","C(l4)","C(hT)","c(T?)","l4(X<c,@>)","hT(X<c,@>)"])
A.bJ2.prototype={
$1(d){return A.iM(d).length===0?null:A.iM(d)},
$S:222}
A.dSO.prototype={
$2(d,e){var x=d.b,w=x!=null
if(w&&e.b!=null){w=e.b
w.toString
return C.m.ad(x,w)}if(w)return-1
if(e.b!=null)return 1
return C.b.ad(d.a,e.a)},
$S:z+0}
A.e_F.prototype={
$2(d,e){var x=d.e,w=e.e,v=x==null,u=!v
if(u&&w!=null&&x!==w)return C.m.ad(x,w)
if(u&&w==null)return-1
if(v&&w!=null)return 1
return C.b.ad(d.gaq(),e.gaq())},
$S:z+1}
A.dRS.prototype={
$2(d,e){var x=this.a
return x.a=x.a.ab(d,e)},
$S:155}
A.dVk.prototype={
$1(d){return d.a.length!==0&&d.c>0},
$S:z+2}
A.dVj.prototype={
$1(d){return d.a.length!==0},
$S:z+3};(function installTearOffs(){var x=a._static_1
x(A,"f6E","iM",4)
x(A,"eu1","eNU",5)
x(A,"eb6","eKD",6)})();(function inheritance(){var x=a.inheritMany
x(B.T,[A.l4,A.hT])
x(B.bA,[A.bJ2,A.dVk,A.dVj])
x(B.co,[A.dSO,A.e_F,A.dRS])})()
var y=(function rtii(){var x=B.G
return{t:x("o<X<c,@>>"),s:x("o<c>"),p:x("O<X<c,@>>"),Z:x("O<hT>"),b:x("O<l4>"),j:x("O<@>"),P:x("X<c,@>"),K:x("T"),A:x("hT"),N:x("c"),E:x("l4"),z:x("@")}})();(function constants(){var x=a.makeConstList
D.a_X=new B.E(0.4,0.06274509803921569,0.7254901960784313,0.5058823529411764,C.p)
D.Xl=new B.br(C.A,C.A,E.oz,C.A)
D.KN=new B.t(C.y,null,D.Xl,null,null,null,C.l)
D.MZ=new B.P(0,0,0,9)
D.Ny=new B.P(24,64,24,64)
D.aMd=new B.bt(0,C.am,C.kt,C.fC,16)
D.a9x=x([D.aMd],B.G("o<bt>"))
D.evt=new B.H("N\xe3o foi poss\xedvel exportar o PDF agora.",null,null,null,null,null,null,null,null,null,null)
D.Aj=new B.et(D.evt,null,null,null,null,null,null,null,null,null,null,null,null,C.ab,!1,null,null,null,C.t,null)})()};
(a=>{a["+8mSpfo8Nrs6chiuxnXAkhtbVgM="]=a.current})($__dart_deferred_initializers__);