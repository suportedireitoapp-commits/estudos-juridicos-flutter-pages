((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,D,A={
avf(d){var x=d==null?null:C.b.q(J.a0(d))
return x==null?"":x},
a51(d){var x
if(typeof d=="number")return C.k.aa(d)
x=B.bb(A.avf(d),null)
return x==null?0:x},
eM1(d){var x,w=new A.bR2(),v=A.avf(d.h(0,"id")),u=A.avf(d.h(0,"subtema")),t=A.avf(d.h(0,"ordem")),s=w.$1(d.h(0,"markdown")),r=w.$1(d.h(0,"exemplos")),q=w.$1(d.h(0,"termos")),p=d.h(0,"audio_url")
p=w.$1(p==null?d.h(0,"audioUrl"):p)
x=d.h(0,"imageUrl")
return new A.Cg(v,u,t,s,r,q,p,w.$1(x==null?d.h(0,"image_url"):x))},
eNT(d){var x,w,v,u,t,s,r=B.a([],y.f),q=d.h(0,"subtemas")
if(y.i.b(q))for(x=J.ag(q),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t)){s=A.eM1(J.cL(t,v,u))
if(s.b.length!==0)r.push(s)}}x=A.avf(d.h(0,"tema"))
return new A.pv(x,A.a51(d.h(0,"total"))===0?r.length:A.a51(d.h(0,"total")),r)},
edO(d){var x,w,v,u,t,s,r,q=B.a([],y.j),p=d.h(0,"temas")
if(y.i.b(p))for(x=J.ag(p),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t)){s=A.eNT(J.cL(t,v,u))
if(s.a.length!==0)q.push(s)}}r=C.c.c1(q,0,new A.b95())
x=A.avf(d.h(0,"area"))
return new A.lL(x,A.a51(d.h(0,"total"))===0?r:A.a51(d.h(0,"total")),q)},
f3F(d){var x,w,v,u,t,s=B.a([],y.v)
for(x=J.ag(d),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t))s.push(A.edO(J.cL(t,v,u)))}x=y.l
s=B.I(new B.V(s,new A.dYi(),x),x.i("L.E"))
return s},
dUO(){var x=$.e8l
return x==null?$.e8l=new A.dUP().$0():x},
Cg:function Cg(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bR2:function bR2(){},
pv:function pv(d,e,f){this.a=d
this.b=e
this.c=f},
lL:function lL(d,e,f){this.a=d
this.b=e
this.c=f},
b95:function b95(){},
dYi:function dYi(){},
dUP:function dUP(){}},E
J=c[1]
B=c[0]
C=c[2]
D=c[205]
A=a.updateHolder(c[173],A)
E=c[904]
A.Cg.prototype={
gaZ5(){var x=this.d
return x!=null&&C.b.q(x).length!==0}}
A.pv.prototype={}
A.lL.prototype={}
var z=a.updateTypes(["p(p,pv)","C(lL)","aa<O<lL>>()"])
A.bR2.prototype={
$1(d){var x=d==null?null:J.a0(d)
return x==null||C.b.q(x).length===0?null:x},
$S:222}
A.b95.prototype={
$2(d,e){return d+e.b},
$S:z+0}
A.dYi.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
A.dUP.prototype={
$0(){var x=0,w=B.m(y.c),v,u=2,t=[],s,r,q,p,o,n
var $async$$0=B.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return B.b($.oJ().uw("assets/resumos/catalogo_reserva.ndjson"),$async$$0)
case 7:s=e
x=8
return B.b(D.auQ(s,4),$async$$0)
case 8:r=e
q=A.f3F(r)
if(J.aq(q)===0){p=B.aX("Catalogo reserva de resumos vazio.")
throw B.y(p)}v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
$.e8l=null
throw n
x=6
break
case 3:x=2
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$$0,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.T,[A.Cg,A.pv,A.lL])
x(B.bA,[A.bR2,A.dYi])
w(A.b95,B.co)
w(A.dUP,B.c7)})()
var y={v:B.G("o<lL>"),f:B.G("o<Cg>"),j:B.G("o<pv>"),c:B.G("O<lL>"),i:B.G("O<@>"),B:B.G("X<@,@>"),w:B.G("c"),l:B.G("V<lL>"),b:B.G("@")};(function constants(){var x=a.makeConstList
E.FV=x([],y.v)})();(function staticFields(){$.e8l=null})()};
(a=>{a["sxSnQtoRqNeT2Ee09Z2enQ/+FJA="]=a.current})($__dart_deferred_initializers__);