((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aYw(){var x,w
try{x=$.b_().b
x===$&&A.f()
return x}catch(w){return null}},
ePF(d,e){var x,w,v,u,t=e.h(0,"dedupe"),s=t==null?null:J.a1(t)
if(s==null)s=""
t=A.a([],y.k)
for(x=J.aj(d),w=s.length!==0;x.t();){v=x.gC(x)
if(w){u=J.w(v,"dedupe")
u=(u==null?null:J.a1(u))!==s}else u=!0
if(u)t.push(v)}t.push(e)
x=t.length
if(x>200)C.c.wQ(t,0,x-200)
return t},
eaY(d,e){var x=$.eiH().b3(new B.dCj(d,e),e)
$.eE7=x.d_(new B.dCk(e),new B.dCl(),y.v)
return x},
dAJ(){var x=0,w=A.l(y.E),v,u=2,t=[],s,r,q,p,o
var $async$dAJ=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bj(),$async$dAJ)
case 7:s=e
r=A.bg(J.w(s.a,"metricas_fila_v1"))
if(r==null||r.length===0){v=C.bl
x=1
break}q=J.fm(y.i.a(C.R.bu(0,r,null)),y.B)
q=A.eQ(q,new B.dAK(),q.$ti.i("J.E"),y.y)
q=A.G(q,A.N(q).i("J.E"))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
v=C.bl
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$dAJ,w)},
a31(d){return B.eFY(d)},
eFY(d){var x=0,w=A.l(y.v),v=1,u=[],t,s,r,q,p
var $async$a31=A.h(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(A.bj(),$async$a31)
case 6:t=f
x=d.length===0?7:9
break
case 7:x=10
return A.b(J.l2(t,"metricas_fila_v1"),$async$a31)
case 10:x=8
break
case 9:x=11
return A.b(t.aP("String","metricas_fila_v1",C.R.bh(d,null)),$async$a31)
case 11:case 8:v=1
x=5
break
case 3:v=2
p=u.pop()
s=A.a0(p)
r=A.ak(p)
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$a31,w)},
TN(d,e){return B.eFd(d,e)},
eFd(d,e){var x=0,w=A.l(y.e),v,u=2,t=[],s,r,q,p,o
var $async$TN=A.h(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:q=J.P(e)
p=q.h(e,"dados")
if(!y.B.b(p)){v=!0
x=1
break}s=A.bR(p,y.w,y.b)
u=4
case 7:switch(q.h(e,"acao")){case"favorito_ligar":x=9
break
case"favorito_desligar":x=10
break
default:x=11
break}break
case 9:x=12
return A.b(d.a0("feature_usage").hj(0).a9("user_id",J.w(s,"user_id")).a9("feature_key",J.w(s,"feature_key")).a9("scope_value",J.w(s,"scope_value")).aF(0,C.li),$async$TN)
case 12:x=13
return A.b(d.a0("feature_usage").ex(0,s).aF(0,C.li),$async$TN)
case 13:x=8
break
case 10:x=14
return A.b(d.a0("feature_usage").hj(0).a9("user_id",J.w(s,"user_id")).a9("feature_key",J.w(s,"feature_key")).a9("scope_value",J.w(s,"scope_value")).aF(0,C.li),$async$TN)
case 14:x=8
break
case 11:q=q.h(e,"tabela")
q=q==null?null:J.a1(q)
x=15
return A.b(d.a0(q==null?"":q).ex(0,s).aF(0,C.li),$async$TN)
case 15:case 8:v=!0
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$TN,w)},
a3_(d,e){var x=0,w=A.l(y.E),v,u,t,s,r,q,p
var $async$a3_=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.dAJ(),$async$a3_)
case 3:q=g
p=J.P(q)
if(p.gad(q)){v=q
x=1
break}u=A.a([],y.k)
p=p.gS(q),t=!1
case 4:if(!p.t()){x=5
break}s=p.gC(p)
if(!t){r=J.w(s,"user_id")
r=(r==null?null:J.a1(r))!==e}else r=!0
if(r){u.push(s)
x=4
break}x=6
return A.b(B.TN(d,s),$async$a3_)
case 6:if(!g){u.push(s)
t=!0}x=4
break
case 5:x=7
return A.b(B.a31(u),$async$a3_)
case 7:v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a3_,w)},
aZ7(d){return B.eJ7(d)},
eJ7(d){var x=0,w=A.l(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$aZ7=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bj(),$async$aZ7)
case 7:s=f
r=A.bg(J.w(s.a,"metricas_uso_recente_v1"))
q=A.H(y.w,y.C)
if(r!=null&&r.length!==0){p=C.R.bu(0,r,null)
if(y.B.b(p))for(k=J.dj(p),k=k.gS(k);k.t();){o=k.gC(k)
j=A.c7(o.b)
n=j==null?null:C.l.a8(j)
if(n!=null)J.bn(q,A.n(o.a),n)}}m=Date.now()
J.a44(q,new B.dCX(m))
l=J.eH(q,d)
J.bn(q,d,m)
x=8
return A.b(s.aP("String","metricas_uso_recente_v1",C.R.bh(q,null)),$async$aZ7)
case 8:v=l
x=1
break
u=2
x=6
break
case 4:u=3
h=t.pop()
v=!1
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$aZ7,w)},
dV5(d){return B.eaY(new B.dC7(d),y.v)},
dCj:function dCj(d,e){this.a=d
this.b=e},
dCk:function dCk(d){this.a=d},
dCl:function dCl(){},
dAK:function dAK(){},
dCX:function dCX(d){this.a=d},
dC7:function dC7(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[224],B)
var z=a.updateTypes([])
B.dCj.prototype={
$1(d){return this.a.$0()},
$S(){return this.b.i("a9<0>(~)")}}
B.dCk.prototype={
$1(d){},
$S(){return this.a.i("bH(0)")}}
B.dCl.prototype={
$1(d){},
$S:16}
B.dAK.prototype={
$1(d){return A.bR(d,y.w,y.b)},
$S:45}
B.dCX.prototype={
$2(d,e){return this.a-e>12e4},
$S:1545}
B.dC7.prototype={
$0(){var x=0,w=A.l(y.v),v,u=this,t,s,r,q,p,o,n,m
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:o=B.aYw()
n=o==null
if(n)t=null
else{s=o.gaL().e.a
t=s==null?null:s.r}if(n||t==null){x=1
break}n=u.a
s=n.h(0,"user_id")
s=s==null?null:J.a1(s)
r=t.a
if(s!==r){x=1
break}s=n.h(0,"dedupe")
q=s==null?null:J.a1(s)
if(q==null)q=""
m=C.b.O(q,"uso:")
if(m){x=3
break}else e=m
x=4
break
case 3:x=5
return A.b(B.aZ7(q),$async$$0)
case 5:case 4:if(e){x=1
break}x=6
return A.b(B.a3_(o,r),$async$$0)
case 6:p=e
x=7
return A.b(B.TN(o,n),$async$$0)
case 7:if(e){x=1
break}x=8
return A.b(B.a31(B.ePF(p,n)),$async$$0)
case 8:case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bY,[B.dCj,B.dCk,B.dCl,B.dAK])
w(B.dCX,A.cK)
w(B.dC7,A.ck)})()
var y=(function rtii(){var x=A.K
return{k:x("q<V<c,@>>"),E:x("L<V<c,@>>"),i:x("L<@>"),y:x("V<c,@>"),B:x("V<@,@>"),w:x("c"),e:x("A"),b:x("@"),C:x("o"),v:x("~")}})();(function lazyInitializers(){var x=a.lazy
x($,"eE7","eiH",()=>A.ds(null,y.v))})()};
(a=>{a["qxOGeC3TEg/xFhVLOsfBgc/UkuQ="]=a.current})($__dart_deferred_initializers__);