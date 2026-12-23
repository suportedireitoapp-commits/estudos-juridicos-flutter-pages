((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aVr(){var x,w
try{x=$.bb().b
x===$&&A.f()
return x}catch(w){return null}},
exQ(d,e){var x,w,v,u,t=e.h(0,"dedupe"),s=t==null?null:J.a7(t)
if(s==null)s=""
t=A.a([],y.k)
for(x=J.aj(d),w=s.length!==0;x.q();){v=x.gC(x)
if(w){u=J.x(v,"dedupe")
u=(u==null?null:J.a7(u))!==s}else u=!0
if(u)t.push(v)}t.push(e)
x=t.length
if(x>200)C.c.wt(t,0,x-200)
return t},
dVs(d,e){var x=$.e1W().b5(new B.dnI(d,e),e)
$.en1=x.d_(new B.dnJ(e),new B.dnK(),y.v)
return x},
dmd(){var x=0,w=A.l(y.E),v,u=2,t=[],s,r,q,p,o
var $async$dmd=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bk(),$async$dmd)
case 7:s=e
r=A.bm(J.x(s.a,"metricas_fila_v1"))
if(r==null||r.length===0){v=D.bx
x=1
break}q=J.fO(y.i.a(C.X.bz(0,r,null)),y.B)
q=A.f4(q,new B.dme(),q.$ti.i("M.E"),y.y)
q=A.G(q,A.N(q).i("M.E"))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
v=D.bx
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$dmd,w)},
a1v(d){return B.eoS(d)},
eoS(d){var x=0,w=A.l(y.v),v=1,u=[],t,s,r,q,p
var $async$a1v=A.h(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(A.bk(),$async$a1v)
case 6:t=f
x=d.length===0?7:9
break
case 7:x=10
return A.b(J.kI(t,"metricas_fila_v1"),$async$a1v)
case 10:x=8
break
case 9:x=11
return A.b(t.aQ("String","metricas_fila_v1",C.X.bp(d,null)),$async$a1v)
case 11:case 8:v=1
x=5
break
case 3:v=2
p=u.pop()
s=A.a1(p)
r=A.an(p)
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$a1v,w)},
Sc(d,e){return B.eo7(d,e)},
eo7(d,e){var x=0,w=A.l(y.e),v,u=2,t=[],s,r,q,p,o
var $async$Sc=A.h(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:q=J.R(e)
p=q.h(e,"dados")
if(!y.B.b(p)){v=!0
x=1
break}s=A.c5(p,y.w,y.b)
u=4
case 7:switch(q.h(e,"acao")){case"favorito_ligar":x=9
break
case"favorito_desligar":x=10
break
default:x=11
break}break
case 9:x=12
return A.b(d.a1("feature_usage").he(0).ac("user_id",J.x(s,"user_id")).ac("feature_key",J.x(s,"feature_key")).ac("scope_value",J.x(s,"scope_value")).aJ(0,C.kL),$async$Sc)
case 12:x=13
return A.b(d.a1("feature_usage").ez(0,s).aJ(0,C.kL),$async$Sc)
case 13:x=8
break
case 10:x=14
return A.b(d.a1("feature_usage").he(0).ac("user_id",J.x(s,"user_id")).ac("feature_key",J.x(s,"feature_key")).ac("scope_value",J.x(s,"scope_value")).aJ(0,C.kL),$async$Sc)
case 14:x=8
break
case 11:q=q.h(e,"tabela")
q=q==null?null:J.a7(q)
x=15
return A.b(d.a1(q==null?"":q).ez(0,s).aJ(0,C.kL),$async$Sc)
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
return A.k($async$Sc,w)},
a1t(d,e){var x=0,w=A.l(y.E),v,u,t,s,r,q,p
var $async$a1t=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.dmd(),$async$a1t)
case 3:q=g
p=J.R(q)
if(p.gae(q)){v=q
x=1
break}u=A.a([],y.k)
p=p.gR(q),t=!1
case 4:if(!p.q()){x=5
break}s=p.gC(p)
if(!t){r=J.x(s,"user_id")
r=(r==null?null:J.a7(r))!==e}else r=!0
if(r){u.push(s)
x=4
break}x=6
return A.b(B.Sc(d,s),$async$a1t)
case 6:if(!g){u.push(s)
t=!0}x=4
break
case 5:x=7
return A.b(B.a1v(u),$async$a1t)
case 7:v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1t,w)},
aVV(d){return B.erY(d)},
erY(d){var x=0,w=A.l(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$aVV=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bk(),$async$aVV)
case 7:s=f
r=A.bm(J.x(s.a,"metricas_uso_recente_v1"))
q=A.I(y.w,y.C)
if(r!=null&&r.length!==0){p=C.X.bz(0,r,null)
if(y.B.b(p))for(k=J.dj(p),k=k.gR(k);k.q();){o=k.gC(k)
j=A.cc(o.b)
n=j==null?null:C.l.a9(j)
if(n!=null)J.bq(q,A.n(o.a),n)}}m=Date.now()
J.a2q(q,new B.dom(m))
l=J.eB(q,d)
J.bq(q,d,m)
x=8
return A.b(s.aQ("String","metricas_uso_recente_v1",C.X.bp(q,null)),$async$aVV)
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
return A.k($async$aVV,w)},
dFn(d){return B.dVs(new B.dny(d),y.v)},
dnI:function dnI(d,e){this.a=d
this.b=e},
dnJ:function dnJ(d){this.a=d},
dnK:function dnK(){},
dme:function dme(){},
dom:function dom(d){this.a=d},
dny:function dny(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[223],B)
D=c[243]
var z=a.updateTypes([])
B.dnI.prototype={
$1(d){return this.a.$0()},
$S(){return this.b.i("a9<0>(~)")}}
B.dnJ.prototype={
$1(d){},
$S(){return this.a.i("bL(0)")}}
B.dnK.prototype={
$1(d){},
$S:19}
B.dme.prototype={
$1(d){return A.c5(d,y.w,y.b)},
$S:49}
B.dom.prototype={
$2(d,e){return this.a-e>12e4},
$S:1480}
B.dny.prototype={
$0(){var x=0,w=A.l(y.v),v,u=this,t,s,r,q,p,o,n,m
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:o=B.aVr()
n=o==null
if(n)t=null
else{s=o.gaL().e.a
t=s==null?null:s.r}if(n||t==null){x=1
break}n=u.a
s=n.h(0,"user_id")
s=s==null?null:J.a7(s)
r=t.a
if(s!==r){x=1
break}s=n.h(0,"dedupe")
q=s==null?null:J.a7(s)
if(q==null)q=""
m=C.b.S(q,"uso:")
if(m){x=3
break}else e=m
x=4
break
case 3:x=5
return A.b(B.aVV(q),$async$$0)
case 5:case 4:if(e){x=1
break}x=6
return A.b(B.a1t(o,r),$async$$0)
case 6:p=e
x=7
return A.b(B.Sc(o,n),$async$$0)
case 7:if(e){x=1
break}x=8
return A.b(B.a1v(B.exQ(p,n)),$async$$0)
case 8:case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:4};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bV,[B.dnI,B.dnJ,B.dnK,B.dme])
w(B.dom,A.cG)
w(B.dny,A.cg)})()
var y=(function rtii(){var x=A.H
return{k:x("r<U<c,@>>"),E:x("L<U<c,@>>"),i:x("L<@>"),y:x("U<c,@>"),B:x("U<@,@>"),w:x("c"),e:x("A"),b:x("@"),C:x("t"),v:x("~")}})();(function lazyInitializers(){var x=a.lazy
x($,"en1","e1W",()=>A.dG(null,y.v))})()};
(a=>{a["f4lVpToRw13thcKtHOFxyr7qlBU="]=a.current})($__dart_deferred_initializers__);