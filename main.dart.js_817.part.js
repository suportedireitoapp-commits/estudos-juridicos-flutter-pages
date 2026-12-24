((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,D,B={
aYi(){var x,w
try{x=$.b1().b
x===$&&A.f()
return x}catch(w){return null}},
eNs(d,e){var x,w,v,u,t=e.h(0,"dedupe"),s=t==null?null:J.a3(t)
if(s==null)s=""
t=A.a([],y.k)
for(x=J.aj(d),w=s.length!==0;x.t();){v=x.gC(x)
if(w){u=J.w(v,"dedupe")
u=(u==null?null:J.a3(u))!==s}else u=!0
if(u)t.push(v)}t.push(e)
x=t.length
if(x>200)C.c.wT(t,0,x-200)
return t},
e90(d,e){var x=$.egN().b2(new B.dAM(d,e),e)
$.eC6=x.cT(new B.dAN(e),new B.dAO(),y.v)
return x},
dzc(){var x=0,w=A.l(y.E),v,u=2,t=[],s,r,q,p,o
var $async$dzc=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bl(),$async$dzc)
case 7:s=e
r=A.bg(J.w(s.a,"metricas_fila_v1"))
if(r==null||r.length===0){v=D.bk
x=1
break}q=J.fv(y.i.a(C.U.bA(0,r,null)),y.B)
q=A.f3(q,new B.dzd(),q.$ti.i("K.E"),y.y)
q=A.G(q,A.N(q).i("K.E"))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
v=D.bk
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$dzc,w)},
a2V(d){return B.eDX(d)},
eDX(d){var x=0,w=A.l(y.v),v=1,u=[],t,s,r,q,p
var $async$a2V=A.h(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(A.bl(),$async$a2V)
case 6:t=f
x=d.length===0?7:9
break
case 7:x=10
return A.b(J.l2(t,"metricas_fila_v1"),$async$a2V)
case 10:x=8
break
case 9:x=11
return A.b(t.aQ("String","metricas_fila_v1",C.U.bi(d,null)),$async$a2V)
case 11:case 8:v=1
x=5
break
case 3:v=2
p=u.pop()
s=A.a2(p)
r=A.am(p)
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$a2V,w)},
TC(d,e){return B.eDc(d,e)},
eDc(d,e){var x=0,w=A.l(y.e),v,u=2,t=[],s,r,q,p,o
var $async$TC=A.h(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:q=J.P(e)
p=q.h(e,"dados")
if(!y.B.b(p)){v=!0
x=1
break}s=A.bT(p,y.w,y.b)
u=4
case 7:switch(q.h(e,"acao")){case"favorito_ligar":x=9
break
case"favorito_desligar":x=10
break
default:x=11
break}break
case 9:x=12
return A.b(d.a0("feature_usage").hm(0).aa("user_id",J.w(s,"user_id")).aa("feature_key",J.w(s,"feature_key")).aa("scope_value",J.w(s,"scope_value")).aL(0,C.l4),$async$TC)
case 12:x=13
return A.b(d.a0("feature_usage").eC(0,s).aL(0,C.l4),$async$TC)
case 13:x=8
break
case 10:x=14
return A.b(d.a0("feature_usage").hm(0).aa("user_id",J.w(s,"user_id")).aa("feature_key",J.w(s,"feature_key")).aa("scope_value",J.w(s,"scope_value")).aL(0,C.l4),$async$TC)
case 14:x=8
break
case 11:q=q.h(e,"tabela")
q=q==null?null:J.a3(q)
x=15
return A.b(d.a0(q==null?"":q).eC(0,s).aL(0,C.l4),$async$TC)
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
return A.k($async$TC,w)},
a2T(d,e){var x=0,w=A.l(y.E),v,u,t,s,r,q,p
var $async$a2T=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.dzc(),$async$a2T)
case 3:q=g
p=J.P(q)
if(p.gae(q)){v=q
x=1
break}u=A.a([],y.k)
p=p.gS(q),t=!1
case 4:if(!p.t()){x=5
break}s=p.gC(p)
if(!t){r=J.w(s,"user_id")
r=(r==null?null:J.a3(r))!==e}else r=!0
if(r){u.push(s)
x=4
break}x=6
return A.b(B.TC(d,s),$async$a2T)
case 6:if(!g){u.push(s)
t=!0}x=4
break
case 5:x=7
return A.b(B.a2V(u),$async$a2T)
case 7:v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a2T,w)},
aYT(d){return B.eH4(d)},
eH4(d){var x=0,w=A.l(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$aYT=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bl(),$async$aYT)
case 7:s=f
r=A.bg(J.w(s.a,"metricas_uso_recente_v1"))
q=A.H(y.w,y.C)
if(r!=null&&r.length!==0){p=C.U.bA(0,r,null)
if(y.B.b(p))for(k=J.dl(p),k=k.gS(k);k.t();){o=k.gC(k)
j=A.c8(o.b)
n=j==null?null:C.l.a8(j)
if(n!=null)J.bm(q,A.n(o.a),n)}}m=Date.now()
J.a3X(q,new B.dBp(m))
l=J.eH(q,d)
J.bm(q,d,m)
x=8
return A.b(s.aQ("String","metricas_uso_recente_v1",C.U.bi(q,null)),$async$aYT)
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
return A.k($async$aYT,w)},
dTb(d){return B.e90(new B.dAB(d),y.v)},
dAM:function dAM(d,e){this.a=d
this.b=e},
dAN:function dAN(d){this.a=d},
dAO:function dAO(){},
dzd:function dzd(){},
dBp:function dBp(d){this.a=d},
dAB:function dAB(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
D=c[252]
B=a.updateHolder(c[230],B)
var z=a.updateTypes([])
B.dAM.prototype={
$1(d){return this.a.$0()},
$S(){return this.b.i("a9<0>(~)")}}
B.dAN.prototype={
$1(d){},
$S(){return this.a.i("bF(0)")}}
B.dAO.prototype={
$1(d){},
$S:16}
B.dzd.prototype={
$1(d){return A.bT(d,y.w,y.b)},
$S:46}
B.dBp.prototype={
$2(d,e){return this.a-e>12e4},
$S:1531}
B.dAB.prototype={
$0(){var x=0,w=A.l(y.v),v,u=this,t,s,r,q,p,o,n,m
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:o=B.aYi()
n=o==null
if(n)t=null
else{s=o.gaN().e.a
t=s==null?null:s.r}if(n||t==null){x=1
break}n=u.a
s=n.h(0,"user_id")
s=s==null?null:J.a3(s)
r=t.a
if(s!==r){x=1
break}s=n.h(0,"dedupe")
q=s==null?null:J.a3(s)
if(q==null)q=""
m=C.b.O(q,"uso:")
if(m){x=3
break}else e=m
x=4
break
case 3:x=5
return A.b(B.aYT(q),$async$$0)
case 5:case 4:if(e){x=1
break}x=6
return A.b(B.a2T(o,r),$async$$0)
case 6:p=e
x=7
return A.b(B.TC(o,n),$async$$0)
case 7:if(e){x=1
break}x=8
return A.b(B.a2V(B.eNs(p,n)),$async$$0)
case 8:case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:3};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.bV,[B.dAM,B.dAN,B.dAO,B.dzd])
w(B.dBp,A.cI)
w(B.dAB,A.ci)})()
var y=(function rtii(){var x=A.J
return{k:x("q<U<c,@>>"),E:x("L<U<c,@>>"),i:x("L<@>"),y:x("U<c,@>"),B:x("U<@,@>"),w:x("c"),e:x("C"),b:x("@"),C:x("p"),v:x("~")}})();(function lazyInitializers(){var x=a.lazy
x($,"eC6","egN",()=>A.dC(null,y.v))})()};
(a=>{a["7CvarlQgeMCJurc4cBBFaE21QIE="]=a.current})($__dart_deferred_initializers__);