((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,D,A={
aoU(d){var x=d==null?null:C.b.u(J.a7(d))
return x==null?"":x},
a1U(d){var x
if(typeof d=="number")return C.l.a9(d)
x=B.bg(A.aoU(d),null)
return x==null?0:x},
efj(d){var x,w=new A.bDU(),v=A.aoU(d.h(0,"id")),u=A.aoU(d.h(0,"subtema")),t=A.aoU(d.h(0,"ordem")),s=w.$1(d.h(0,"markdown")),r=w.$1(d.h(0,"exemplos")),q=w.$1(d.h(0,"termos")),p=d.h(0,"audio_url")
p=w.$1(p==null?d.h(0,"audioUrl"):p)
x=d.h(0,"imageUrl")
return new A.At(v,u,t,s,r,q,p,w.$1(x==null?d.h(0,"image_url"):x))},
eh8(d){var x,w,v,u,t,s,r=B.a([],y.f),q=d.h(0,"subtemas")
if(y.i.b(q))for(x=J.aj(q),w=y.B,v=y.w,u=y.b;x.q();){t=x.gC(x)
if(w.b(t)){s=A.efj(J.cY(t,v,u))
if(s.b.length!==0)r.push(s)}}x=A.aoU(d.h(0,"tema"))
return new A.oq(x,A.a1U(d.h(0,"total"))===0?r.length:A.a1U(d.h(0,"total")),r)},
dJx(d){var x,w,v,u,t,s,r,q=B.a([],y.j),p=d.h(0,"temas")
if(y.i.b(p))for(x=J.aj(p),w=y.B,v=y.w,u=y.b;x.q();){t=x.gC(x)
if(w.b(t)){s=A.eh8(J.cY(t,v,u))
if(s.a.length!==0)q.push(s)}}r=C.c.cq(q,0,new A.aZ2())
x=A.aoU(d.h(0,"area"))
return new A.l8(x,A.a1U(d.h(0,"total"))===0?r:A.a1U(d.h(0,"total")),q)},
ewO(d){var x,w,v,u,t,s=B.a([],y.v)
for(x=J.aj(d),w=y.B,v=y.w,u=y.b;x.q();){t=x.gC(x)
if(w.b(t))s.push(A.dJx(J.cY(t,v,u)))}x=y.l
s=B.G(new B.Y(s,new A.du2(),x),x.i("M.E"))
return s},
dFO(){var x=$.dEs
return x==null?$.dEs=new A.dr0().$0():x},
At:function At(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bDU:function bDU(){},
oq:function oq(d,e,f){this.a=d
this.b=e
this.c=f},
l8:function l8(d,e,f){this.a=d
this.b=e
this.c=f},
aZ2:function aZ2(){},
du2:function du2(){},
dr0:function dr0(){}},E
J=c[1]
B=c[0]
C=c[2]
D=c[168]
A=a.updateHolder(c[150],A)
E=c[784]
A.At.prototype={
gaTx(){var x=this.d
return x!=null&&C.b.u(x).length!==0}}
A.oq.prototype={}
A.l8.prototype={}
var z=a.updateTypes(["t(t,oq)","A(l8)","a9<L<l8>>()"])
A.bDU.prototype={
$1(d){var x=d==null?null:J.a7(d)
return x==null||C.b.u(x).length===0?null:x},
$S:321}
A.aZ2.prototype={
$2(d,e){return d+e.b},
$S:z+0}
A.du2.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
A.dr0.prototype={
$0(){var x=0,w=B.l(y.c),v,u=2,t=[],s,r,q,p,o,n
var $async$$0=B.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return B.b($.tf().Ka("assets/resumos/catalogo_reserva.ndjson"),$async$$0)
case 7:s=e
x=8
return B.b(D.aox(s,4),$async$$0)
case 8:r=e
q=A.ewO(r)
if(J.at(q)===0){p=B.aT("Catalogo reserva de resumos vazio.")
throw B.y(p)}v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
$.dEs=null
throw n
x=6
break
case 3:x=2
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$$0,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.P,[A.At,A.oq,A.l8])
x(B.bV,[A.bDU,A.du2])
w(A.aZ2,B.cG)
w(A.dr0,B.cg)})()
var y={v:B.H("r<l8>"),f:B.H("r<At>"),j:B.H("r<oq>"),c:B.H("L<l8>"),i:B.H("L<@>"),B:B.H("U<@,@>"),w:B.H("c"),l:B.H("Y<l8>"),b:B.H("@")};(function constants(){var x=a.makeConstList
E.Es=x([],y.v)})();(function staticFields(){$.dEs=null})()};
(a=>{a["TXT+KFfCMtGdi5xU/tPsDElA9J4="]=a.current})($__dart_deferred_initializers__);