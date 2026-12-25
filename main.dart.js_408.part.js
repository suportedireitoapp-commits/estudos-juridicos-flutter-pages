((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,D,A={
aqT(d){var x=d==null?null:C.b.q(J.a3(d))
return x==null?"":x},
a3o(d){var x
if(typeof d=="number")return C.l.a8(d)
x=B.b7(A.aqT(d),null)
return x==null?0:x},
evw(d){var x,w=new A.bI7(),v=A.aqT(d.h(0,"id")),u=A.aqT(d.h(0,"subtema")),t=A.aqT(d.h(0,"ordem")),s=w.$1(d.h(0,"markdown")),r=w.$1(d.h(0,"exemplos")),q=w.$1(d.h(0,"termos")),p=d.h(0,"audio_url")
p=w.$1(p==null?d.h(0,"audioUrl"):p)
x=d.h(0,"imageUrl")
return new A.Bv(v,u,t,s,r,q,p,w.$1(x==null?d.h(0,"image_url"):x))},
exm(d){var x,w,v,u,t,s,r=B.a([],y.f),q=d.h(0,"subtemas")
if(y.i.b(q))for(x=J.aj(q),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t)){s=A.evw(J.cY(t,v,u))
if(s.b.length!==0)r.push(s)}}x=A.aqT(d.h(0,"tema"))
return new A.oY(x,A.a3o(d.h(0,"total"))===0?r.length:A.a3o(d.h(0,"total")),r)},
dYV(d){var x,w,v,u,t,s,r,q=B.a([],y.j),p=d.h(0,"temas")
if(y.i.b(p))for(x=J.aj(p),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t)){s=A.exm(J.cY(t,v,u))
if(s.a.length!==0)q.push(s)}}r=C.c.cg(q,0,new A.b1l())
x=A.aqT(d.h(0,"area"))
return new A.lw(x,A.a3o(d.h(0,"total"))===0?r:A.a3o(d.h(0,"total")),q)},
eNJ(d){var x,w,v,u,t,s=B.a([],y.v)
for(x=J.aj(d),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t))s.push(A.dYV(J.cY(t,v,u)))}x=y.l
s=B.G(new B.R(s,new A.dIR(),x),x.i("J.E"))
return s},
dFq(){var x=$.dTw
return x==null?$.dTw=new A.dFr().$0():x},
Bv:function Bv(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bI7:function bI7(){},
oY:function oY(d,e,f){this.a=d
this.b=e
this.c=f},
lw:function lw(d,e,f){this.a=d
this.b=e
this.c=f},
b1l:function b1l(){},
dIR:function dIR(){},
dFr:function dFr(){}},E
J=c[1]
B=c[0]
C=c[2]
D=c[169]
A=a.updateHolder(c[150],A)
E=c[802]
A.Bv.prototype={
gaVZ(){var x=this.d
return x!=null&&C.b.q(x).length!==0}}
A.oY.prototype={}
A.lw.prototype={}
var z=a.updateTypes(["o(o,oY)","C(lw)","a9<L<lw>>()"])
A.bI7.prototype={
$1(d){var x=d==null?null:J.a3(d)
return x==null||C.b.q(x).length===0?null:x},
$S:337}
A.b1l.prototype={
$2(d,e){return d+e.b},
$S:z+0}
A.dIR.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
A.dFr.prototype={
$0(){var x=0,w=B.l(y.c),v,u=2,t=[],s,r,q,p,o,n
var $async$$0=B.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return B.b($.p9().ww("assets/resumos/catalogo_reserva.ndjson"),$async$$0)
case 7:s=e
x=8
return B.b(D.aqv(s,4),$async$$0)
case 8:r=e
q=A.eNJ(r)
if(J.aq(q)===0){p=B.aS("Catalogo reserva de resumos vazio.")
throw B.y(p)}v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
$.dTw=null
throw n
x=6
break
case 3:x=2
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$$0,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.Q,[A.Bv,A.oY,A.lw])
x(B.c0,[A.bI7,A.dIR])
w(A.b1l,B.cK)
w(A.dFr,B.ck)})()
var y={v:B.K("q<lw>"),f:B.K("q<Bv>"),j:B.K("q<oY>"),c:B.K("L<lw>"),i:B.K("L<@>"),B:B.K("V<@,@>"),w:B.K("c"),l:B.K("R<lw>"),b:B.K("@")};(function constants(){var x=a.makeConstList
E.Ft=x([],y.v)})();(function staticFields(){$.dTw=null})()};
(a=>{a["DdNDHQ62byh0ZlMVOLaQiZiegx8="]=a.current})($__dart_deferred_initializers__);