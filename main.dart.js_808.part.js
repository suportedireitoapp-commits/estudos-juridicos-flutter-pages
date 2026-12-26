((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
b4Z(){var x,w
try{x=$.b5().b
x===$&&A.e()
return x}catch(w){return null}},
f4J(d,e){var x,w,v,u,t=e.h(0,"dedupe"),s=t==null?null:J.a0(t)
if(s==null)s=""
t=A.a([],y.k)
for(x=J.ag(d),w=s.length!==0;x.t();){v=x.gC(x)
if(w){u=J.w(v,"dedupe")
u=(u==null?null:J.a0(u))!==s}else u=!0
if(u)t.push(v)}t.push(e)
x=t.length
if(x>200)C.c.xj(t,0,x-200)
return t},
eqv(d,e){var x=$.eym().b9(new B.dRb(d,e),e)
$.eTZ=x.d3(new B.dRc(e),new B.dRd(),y.v)
return x},
dPw(){var x=0,w=A.m(y.E),v,u=2,t=[],s,r,q,p,o
var $async$dPw=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bj(),$async$dPw)
case 7:s=e
r=A.bh(J.w(s.a,"metricas_fila_v1"))
if(r==null||r.length===0){v=D.bi
x=1
break}q=J.fx(y.i.a(C.R.bx(0,r,null)),y.B)
q=A.eU(q,new B.dPx(),q.$ti.i("L.E"),y.y)
q=A.I(q,A.N(q).i("L.E"))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
v=D.bi
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$dPw,w)},
a4u(d){return B.eVV(d)},
eVV(d){var x=0,w=A.m(y.v),v=1,u=[],t,s,r,q,p
var $async$a4u=A.i(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(A.bj(),$async$a4u)
case 6:t=f
x=d.length===0?7:9
break
case 7:x=10
return A.b(J.li(t,"metricas_fila_v1"),$async$a4u)
case 10:x=8
break
case 9:x=11
return A.b(t.aW("String","metricas_fila_v1",C.R.bn(d,null)),$async$a4u)
case 11:case 8:v=1
x=5
break
case 3:v=2
p=u.pop()
s=A.a3(p)
r=A.al(p)
x=5
break
case 2:x=1
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$a4u,w)},
V2(d,e){return B.eV5(d,e)},
eV5(d,e){var x=0,w=A.m(y.e),v,u=2,t=[],s,r,q,p,o
var $async$V2=A.i(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:q=J.S(e)
p=q.h(e,"dados")
if(!y.B.b(p)){v=!0
x=1
break}s=A.bX(p,y.w,y.b)
u=4
case 7:switch(q.h(e,"acao")){case"favorito_ligar":x=9
break
case"favorito_desligar":x=10
break
default:x=11
break}break
case 9:x=12
return A.b(d.a3("feature_usage").hv(0).ab("user_id",J.w(s,"user_id")).ab("feature_key",J.w(s,"feature_key")).ab("scope_value",J.w(s,"scope_value")).aH(0,C.ln),$async$V2)
case 12:x=13
return A.b(d.a3("feature_usage").eM(0,s).aH(0,C.ln),$async$V2)
case 13:x=8
break
case 10:x=14
return A.b(d.a3("feature_usage").hv(0).ab("user_id",J.w(s,"user_id")).ab("feature_key",J.w(s,"feature_key")).ab("scope_value",J.w(s,"scope_value")).aH(0,C.ln),$async$V2)
case 14:x=8
break
case 11:q=q.h(e,"tabela")
q=q==null?null:J.a0(q)
x=15
return A.b(d.a3(q==null?"":q).eM(0,s).aH(0,C.ln),$async$V2)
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
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$V2,w)},
a4s(d,e){var x=0,w=A.m(y.E),v,u,t,s,r,q,p
var $async$a4s=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.dPw(),$async$a4s)
case 3:q=g
p=J.S(q)
if(p.gae(q)){v=q
x=1
break}u=A.a([],y.k)
p=p.gU(q),t=!1
case 4:if(!p.t()){x=5
break}s=p.gC(p)
if(!t){r=J.w(s,"user_id")
r=(r==null?null:J.a0(r))!==e}else r=!0
if(r){u.push(s)
x=4
break}x=6
return A.b(B.V2(d,s),$async$a4s)
case 6:if(!g){u.push(s)
t=!0}x=4
break
case 5:x=7
return A.b(B.a4u(u),$async$a4s)
case 7:v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$a4s,w)},
b5B(d){return B.eZa(d)},
eZa(d){var x=0,w=A.m(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$b5B=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bj(),$async$b5B)
case 7:s=f
r=A.bh(J.w(s.a,"metricas_uso_recente_v1"))
q=A.K(y.w,y.C)
if(r!=null&&r.length!==0){p=C.R.bx(0,r,null)
if(y.B.b(p))for(k=J.dw(p),k=k.gU(k);k.t();){o=k.gC(k)
j=A.c9(o.b)
n=j==null?null:C.k.aa(j)
if(n!=null)J.bv(q,A.n(o.a),n)}}m=Date.now()
J.a5A(q,new B.dRP(m))
l=J.eR(q,d)
J.bv(q,d,m)
x=8
return A.b(s.aW("String","metricas_uso_recente_v1",C.R.bn(q,null)),$async$b5B)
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
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$b5B,w)},
e9j(d){return B.eqv(new B.dQZ(d),y.v)},
dRb:function dRb(d,e){this.a=d
this.b=e},
dRc:function dRc(d){this.a=d},
dRd:function dRd(){},
dPx:function dPx(){},
dRP:function dRP(d){this.a=d},
dQZ:function dQZ(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[276],B)
D=c[311]
var z=a.updateTypes([])
B.dRb.prototype={
$1(d){return this.a.$0()},
$S(){return this.b.i("aa<0>(~)")}}
B.dRc.prototype={
$1(d){},
$S(){return this.a.i("bN(0)")}}
B.dRd.prototype={
$1(d){},
$S:15}
B.dPx.prototype={
$1(d){return A.bX(d,y.w,y.b)},
$S:47}
B.dRP.prototype={
$2(d,e){return this.a-e>12e4},
$S:1570}
B.dQZ.prototype={
$0(){var x=0,w=A.m(y.v),v,u=this,t,s,r,q,p,o,n,m
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:o=B.b4Z()
n=o==null
if(n)t=null
else{s=o.gaO().e.a
t=s==null?null:s.r}if(n||t==null){x=1
break}n=u.a
s=n.h(0,"user_id")
s=s==null?null:J.a0(s)
r=t.a
if(s!==r){x=1
break}s=n.h(0,"dedupe")
q=s==null?null:J.a0(s)
if(q==null)q=""
m=C.b.S(q,"uso:")
if(m){x=3
break}else e=m
x=4
break
case 3:x=5
return A.b(B.b5B(q),$async$$0)
case 5:case 4:if(e){x=1
break}x=6
return A.b(B.a4s(o,r),$async$$0)
case 6:p=e
x=7
return A.b(B.V2(o,n),$async$$0)
case 7:if(e){x=1
break}x=8
return A.b(B.a4u(B.f4J(p,n)),$async$$0)
case 8:case 1:return A.k(v,w)}})
return A.l($async$$0,w)},
$S:3};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bA,[B.dRb,B.dRc,B.dRd,B.dPx])
w(B.dRP,A.co)
w(B.dQZ,A.c7)})()
var y=(function rtii(){var x=A.G
return{k:x("o<X<c,@>>"),E:x("O<X<c,@>>"),i:x("O<@>"),y:x("X<c,@>"),B:x("X<@,@>"),w:x("c"),e:x("C"),b:x("@"),C:x("p"),v:x("~")}})();(function lazyInitializers(){var x=a.lazy
x($,"eTZ","eym",()=>A.dC(null,y.v))})()};
(a=>{a["GLhq0bIUC89k2ODdQV7cNO3dcfs="]=a.current})($__dart_deferred_initializers__);