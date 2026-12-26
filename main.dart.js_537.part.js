((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,D,A={
ar4(d){var x=d==null?null:C.b.q(J.a1(d))
return x==null?"":x},
a3w(d){var x
if(typeof d=="number")return C.l.a8(d)
x=B.b8(A.ar4(d),null)
return x==null?0:x},
ewg(d){var x,w=new A.bIP(),v=A.ar4(d.h(0,"id")),u=A.ar4(d.h(0,"subtema")),t=A.ar4(d.h(0,"ordem")),s=w.$1(d.h(0,"markdown")),r=w.$1(d.h(0,"exemplos")),q=w.$1(d.h(0,"termos")),p=d.h(0,"audio_url")
p=w.$1(p==null?d.h(0,"audioUrl"):p)
x=d.h(0,"imageUrl")
return new A.Bv(v,u,t,s,r,q,p,w.$1(x==null?d.h(0,"image_url"):x))},
ey7(d){var x,w,v,u,t,s,r=B.a([],y.f),q=d.h(0,"subtemas")
if(y.i.b(q))for(x=J.aj(q),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t)){s=A.ewg(J.cZ(t,v,u))
if(s.b.length!==0)r.push(s)}}x=A.ar4(d.h(0,"tema"))
return new A.oZ(x,A.a3w(d.h(0,"total"))===0?r.length:A.a3w(d.h(0,"total")),r)},
dZx(d){var x,w,v,u,t,s,r,q=B.a([],y.j),p=d.h(0,"temas")
if(y.i.b(p))for(x=J.aj(p),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t)){s=A.ey7(J.cZ(t,v,u))
if(s.a.length!==0)q.push(s)}}r=C.c.ca(q,0,new A.b1G())
x=A.ar4(d.h(0,"area"))
return new A.lt(x,A.a3w(d.h(0,"total"))===0?r:A.a3w(d.h(0,"total")),q)},
eOA(d){var x,w,v,u,t,s=B.a([],y.v)
for(x=J.aj(d),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t))s.push(A.dZx(J.cZ(t,v,u)))}x=y.l
s=B.G(new B.R(s,new A.dJp(),x),x.i("J.E"))
return s},
dFT(){var x=$.dU8
return x==null?$.dU8=new A.dFU().$0():x},
Bv:function Bv(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bIP:function bIP(){},
oZ:function oZ(d,e,f){this.a=d
this.b=e
this.c=f},
lt:function lt(d,e,f){this.a=d
this.b=e
this.c=f},
b1G:function b1G(){},
dJp:function dJp(){},
dFU:function dFU(){}},E
J=c[1]
B=c[0]
C=c[2]
D=c[169]
A=a.updateHolder(c[149],A)
E=c[806]
A.Bv.prototype={
gaVS(){var x=this.d
return x!=null&&C.b.q(x).length!==0}}
A.oZ.prototype={}
A.lt.prototype={}
var z=a.updateTypes(["o(o,oZ)","A(lt)","a9<L<lt>>()"])
A.bIP.prototype={
$1(d){var x=d==null?null:J.a1(d)
return x==null||C.b.q(x).length===0?null:x},
$S:292}
A.b1G.prototype={
$2(d,e){return d+e.b},
$S:z+0}
A.dJp.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
A.dFU.prototype={
$0(){var x=0,w=B.l(y.c),v,u=2,t=[],s,r,q,p,o,n
var $async$$0=B.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return B.b($.p9().wv("assets/resumos/catalogo_reserva.ndjson"),$async$$0)
case 7:s=e
x=8
return B.b(D.aqG(s,4),$async$$0)
case 8:r=e
q=A.eOA(r)
if(J.aq(q)===0){p=B.aS("Catalogo reserva de resumos vazio.")
throw B.y(p)}v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
$.dU8=null
throw n
x=6
break
case 3:x=2
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$$0,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.Q,[A.Bv,A.oZ,A.lt])
x(B.bY,[A.bIP,A.dJp])
w(A.b1G,B.cK)
w(A.dFU,B.ck)})()
var y={v:B.K("q<lt>"),f:B.K("q<Bv>"),j:B.K("q<oZ>"),c:B.K("L<lt>"),i:B.K("L<@>"),B:B.K("V<@,@>"),w:B.K("c"),l:B.K("R<lt>"),b:B.K("@")};(function constants(){var x=a.makeConstList
E.FD=x([],y.v)})();(function staticFields(){$.dU8=null})()};
(a=>{a["sQ9uUaKgE7A0+utpGbTE8/ejtjI="]=a.current})($__dart_deferred_initializers__);