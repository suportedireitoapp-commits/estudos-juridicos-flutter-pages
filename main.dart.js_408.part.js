((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,D,A={
aqW(d){var x=d==null?null:C.b.q(J.a2(d))
return x==null?"":x},
a3r(d){var x
if(typeof d=="number")return C.l.a8(d)
x=B.b7(A.aqW(d),null)
return x==null?0:x},
evX(d){var x,w=new A.bIh(),v=A.aqW(d.h(0,"id")),u=A.aqW(d.h(0,"subtema")),t=A.aqW(d.h(0,"ordem")),s=w.$1(d.h(0,"markdown")),r=w.$1(d.h(0,"exemplos")),q=w.$1(d.h(0,"termos")),p=d.h(0,"audio_url")
p=w.$1(p==null?d.h(0,"audioUrl"):p)
x=d.h(0,"imageUrl")
return new A.Bv(v,u,t,s,r,q,p,w.$1(x==null?d.h(0,"image_url"):x))},
exN(d){var x,w,v,u,t,s,r=B.a([],y.f),q=d.h(0,"subtemas")
if(y.i.b(q))for(x=J.aj(q),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t)){s=A.evX(J.cY(t,v,u))
if(s.b.length!==0)r.push(s)}}x=A.aqW(d.h(0,"tema"))
return new A.oY(x,A.a3r(d.h(0,"total"))===0?r.length:A.a3r(d.h(0,"total")),r)},
dZi(d){var x,w,v,u,t,s,r,q=B.a([],y.j),p=d.h(0,"temas")
if(y.i.b(p))for(x=J.aj(p),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t)){s=A.exN(J.cY(t,v,u))
if(s.a.length!==0)q.push(s)}}r=C.c.cg(q,0,new A.b1q())
x=A.aqW(d.h(0,"area"))
return new A.lv(x,A.a3r(d.h(0,"total"))===0?r:A.a3r(d.h(0,"total")),q)},
eOa(d){var x,w,v,u,t,s=B.a([],y.v)
for(x=J.aj(d),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t))s.push(A.dZi(J.cY(t,v,u)))}x=y.l
s=B.G(new B.S(s,new A.dJa(),x),x.i("J.E"))
return s},
dFJ(){var x=$.dTT
return x==null?$.dTT=new A.dFK().$0():x},
Bv:function Bv(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bIh:function bIh(){},
oY:function oY(d,e,f){this.a=d
this.b=e
this.c=f},
lv:function lv(d,e,f){this.a=d
this.b=e
this.c=f},
b1q:function b1q(){},
dJa:function dJa(){},
dFK:function dFK(){}},E
J=c[1]
B=c[0]
C=c[2]
D=c[169]
A=a.updateHolder(c[150],A)
E=c[803]
A.Bv.prototype={
gaVZ(){var x=this.d
return x!=null&&C.b.q(x).length!==0}}
A.oY.prototype={}
A.lv.prototype={}
var z=a.updateTypes(["o(o,oY)","C(lv)","a9<L<lv>>()"])
A.bIh.prototype={
$1(d){var x=d==null?null:J.a2(d)
return x==null||C.b.q(x).length===0?null:x},
$S:342}
A.b1q.prototype={
$2(d,e){return d+e.b},
$S:z+0}
A.dJa.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
A.dFK.prototype={
$0(){var x=0,w=B.l(y.c),v,u=2,t=[],s,r,q,p,o,n
var $async$$0=B.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return B.b($.p9().wv("assets/resumos/catalogo_reserva.ndjson"),$async$$0)
case 7:s=e
x=8
return B.b(D.aqy(s,4),$async$$0)
case 8:r=e
q=A.eOa(r)
if(J.aq(q)===0){p=B.aS("Catalogo reserva de resumos vazio.")
throw B.y(p)}v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
$.dTT=null
throw n
x=6
break
case 3:x=2
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$$0,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.Q,[A.Bv,A.oY,A.lv])
x(B.c0,[A.bIh,A.dJa])
w(A.b1q,B.cK)
w(A.dFK,B.ck)})()
var y={v:B.K("q<lv>"),f:B.K("q<Bv>"),j:B.K("q<oY>"),c:B.K("L<lv>"),i:B.K("L<@>"),B:B.K("U<@,@>"),w:B.K("c"),l:B.K("S<lv>"),b:B.K("@")};(function constants(){var x=a.makeConstList
E.Fx=x([],y.v)})();(function staticFields(){$.dTT=null})()};
(a=>{a["5E9Yo7KtfORpXohYnU1B7QZMpH0="]=a.current})($__dart_deferred_initializers__);