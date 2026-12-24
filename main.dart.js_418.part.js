((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
aqW(d){var x=d==null?null:C.b.q(J.a3(d))
return x==null?"":x},
a3p(d){var x
if(typeof d=="number")return C.l.a8(d)
x=B.b9(A.aqW(d),null)
return x==null?0:x},
euk(d){var x,w=new A.bHY(),v=A.aqW(d.h(0,"id")),u=A.aqW(d.h(0,"subtema")),t=A.aqW(d.h(0,"ordem")),s=w.$1(d.h(0,"markdown")),r=w.$1(d.h(0,"exemplos")),q=w.$1(d.h(0,"termos")),p=d.h(0,"audio_url")
p=w.$1(p==null?d.h(0,"audioUrl"):p)
x=d.h(0,"imageUrl")
return new A.Bs(v,u,t,s,r,q,p,w.$1(x==null?d.h(0,"image_url"):x))},
ewa(d){var x,w,v,u,t,s,r=B.a([],y.f),q=d.h(0,"subtemas")
if(y.i.b(q))for(x=J.aj(q),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t)){s=A.euk(J.cZ(t,v,u))
if(s.b.length!==0)r.push(s)}}x=A.aqW(d.h(0,"tema"))
return new A.oU(x,A.a3p(d.h(0,"total"))===0?r.length:A.a3p(d.h(0,"total")),r)},
dXz(d){var x,w,v,u,t,s,r,q=B.a([],y.j),p=d.h(0,"temas")
if(y.i.b(p))for(x=J.aj(p),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t)){s=A.ewa(J.cZ(t,v,u))
if(s.a.length!==0)q.push(s)}}r=C.c.cf(q,0,new A.b1h())
x=A.aqW(d.h(0,"area"))
return new A.ls(x,A.a3p(d.h(0,"total"))===0?r:A.a3p(d.h(0,"total")),q)},
eMo(d){var x,w,v,u,t,s=B.a([],y.v)
for(x=J.aj(d),w=y.B,v=y.w,u=y.b;x.t();){t=x.gC(x)
if(w.b(t))s.push(A.dXz(J.cZ(t,v,u)))}x=y.l
s=B.G(new B.R(s,new A.dHF(),x),x.i("K.E"))
return s},
dTK(){var x=$.dSf
return x==null?$.dSf=new A.dEf().$0():x},
Bs:function Bs(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bHY:function bHY(){},
oU:function oU(d,e,f){this.a=d
this.b=e
this.c=f},
ls:function ls(d,e,f){this.a=d
this.b=e
this.c=f},
b1h:function b1h(){},
dHF:function dHF(){},
dEf:function dEf(){}},D,E
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[151],A)
D=c[812]
E=c[170]
A.Bs.prototype={
gaW4(){var x=this.d
return x!=null&&C.b.q(x).length!==0}}
A.oU.prototype={}
A.ls.prototype={}
var z=a.updateTypes(["p(p,oU)","C(ls)","a9<L<ls>>()"])
A.bHY.prototype={
$1(d){var x=d==null?null:J.a3(d)
return x==null||C.b.q(x).length===0?null:x},
$S:333}
A.b1h.prototype={
$2(d,e){return d+e.b},
$S:z+0}
A.dHF.prototype={
$1(d){return d.a.length!==0},
$S:z+1}
A.dEf.prototype={
$0(){var x=0,w=B.l(y.c),v,u=2,t=[],s,r,q,p,o,n
var $async$$0=B.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return B.b($.rp().EL("assets/resumos/catalogo_reserva.ndjson"),$async$$0)
case 7:s=e
x=8
return B.b(E.aqy(s,4),$async$$0)
case 8:r=e
q=A.eMo(r)
if(J.aq(q)===0){p=B.aR("Catalogo reserva de resumos vazio.")
throw B.y(p)}v=q
x=1
break
u=2
x=6
break
case 4:u=3
n=t.pop()
$.dSf=null
throw n
x=6
break
case 3:x=2
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$$0,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.Q,[A.Bs,A.oU,A.ls])
x(B.bV,[A.bHY,A.dHF])
w(A.b1h,B.cI)
w(A.dEf,B.ci)})()
var y={v:B.J("q<ls>"),f:B.J("q<Bs>"),j:B.J("q<oU>"),c:B.J("L<ls>"),i:B.J("L<@>"),B:B.J("U<@,@>"),w:B.J("c"),l:B.J("R<ls>"),b:B.J("@")};(function constants(){var x=a.makeConstList
D.Fa=x([],y.v)})();(function staticFields(){$.dSf=null})()};
(a=>{a["45/ziuyPwwqbeUUr9HD98pMMJ5I="]=a.current})($__dart_deferred_initializers__);