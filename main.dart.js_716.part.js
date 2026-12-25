((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aYg(){var x,w
try{x=$.b_().b
x===$&&A.f()
return x}catch(w){return null}},
eON(d,e){var x,w,v,u,t=e.h(0,"dedupe"),s=t==null?null:J.a3(t)
if(s==null)s=""
t=A.a([],y.k)
for(x=J.aj(d),w=s.length!==0;x.t();){v=x.gC(x)
if(w){u=J.w(v,"dedupe")
u=(u==null?null:J.a3(u))!==s}else u=!0
if(u)t.push(v)}t.push(e)
x=t.length
if(x>200)C.c.wR(t,0,x-200)
return t},
eag(d,e){var x=$.ei_().b3(new B.dBT(d,e),e)
$.eDj=x.cZ(new B.dBU(e),new B.dBV(),y.v)
return x},
dAj(){var x=0,w=A.l(y.E),v,u=2,t=[],s,r,q,p,o
var $async$dAj=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bm(),$async$dAj)
case 7:s=e
r=A.bh(J.w(s.a,"metricas_fila_v1"))
if(r==null||r.length===0){v=C.bk
x=1
break}q=J.fn(y.i.a(C.S.bx(0,r,null)),y.B)
q=A.f_(q,new B.dAk(),q.$ti.i("J.E"),y.y)
q=A.G(q,A.N(q).i("J.E"))
v=q
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
v=C.bk
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$dAj,w)},
a2U(d){return B.eF9(d)},
eF9(d){var x=0,w=A.l(y.v),v=1,u=[],t,s,r,q,p
var $async$a2U=A.h(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(A.bm(),$async$a2U)
case 6:t=f
x=d.length===0?7:9
break
case 7:x=10
return A.b(J.l5(t,"metricas_fila_v1"),$async$a2U)
case 10:x=8
break
case 9:x=11
return A.b(t.aQ("String","metricas_fila_v1",C.S.bi(d,null)),$async$a2U)
case 11:case 8:v=1
x=5
break
case 3:v=2
p=u.pop()
s=A.a1(p)
r=A.ak(p)
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$a2U,w)},
TM(d,e){return B.eEp(d,e)},
eEp(d,e){var x=0,w=A.l(y.e),v,u=2,t=[],s,r,q,p,o
var $async$TM=A.h(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:q=J.P(e)
p=q.h(e,"dados")
if(!y.B.b(p)){v=!0
x=1
break}s=A.bQ(p,y.w,y.b)
u=4
case 7:switch(q.h(e,"acao")){case"favorito_ligar":x=9
break
case"favorito_desligar":x=10
break
default:x=11
break}break
case 9:x=12
return A.b(d.a0("feature_usage").hj(0).a9("user_id",J.w(s,"user_id")).a9("feature_key",J.w(s,"feature_key")).a9("scope_value",J.w(s,"scope_value")).aF(0,C.lj),$async$TM)
case 12:x=13
return A.b(d.a0("feature_usage").eu(0,s).aF(0,C.lj),$async$TM)
case 13:x=8
break
case 10:x=14
return A.b(d.a0("feature_usage").hj(0).a9("user_id",J.w(s,"user_id")).a9("feature_key",J.w(s,"feature_key")).a9("scope_value",J.w(s,"scope_value")).aF(0,C.lj),$async$TM)
case 14:x=8
break
case 11:q=q.h(e,"tabela")
q=q==null?null:J.a3(q)
x=15
return A.b(d.a0(q==null?"":q).eu(0,s).aF(0,C.lj),$async$TM)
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
return A.k($async$TM,w)},
a2S(d,e){var x=0,w=A.l(y.E),v,u,t,s,r,q,p
var $async$a2S=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:x=3
return A.b(B.dAj(),$async$a2S)
case 3:q=g
p=J.P(q)
if(p.gad(q)){v=q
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
return A.b(B.TM(d,s),$async$a2S)
case 6:if(!g){u.push(s)
t=!0}x=4
break
case 5:x=7
return A.b(B.a2U(u),$async$a2S)
case 7:v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a2S,w)},
aYS(d){return B.eIi(d)},
eIi(d){var x=0,w=A.l(y.e),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h
var $async$aYS=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bm(),$async$aYS)
case 7:s=f
r=A.bh(J.w(s.a,"metricas_uso_recente_v1"))
q=A.H(y.w,y.C)
if(r!=null&&r.length!==0){p=C.S.bx(0,r,null)
if(y.B.b(p))for(k=J.dj(p),k=k.gS(k);k.t();){o=k.gC(k)
j=A.c7(o.b)
n=j==null?null:C.l.a8(j)
if(n!=null)J.bo(q,A.n(o.a),n)}}m=Date.now()
J.a3W(q,new B.dCw(m))
l=J.eH(q,d)
J.bo(q,d,m)
x=8
return A.b(s.aQ("String","metricas_uso_recente_v1",C.S.bi(q,null)),$async$aYS)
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
return A.k($async$aYS,w)},
dUt(d){return B.eag(new B.dBI(d),y.v)},
dBT:function dBT(d,e){this.a=d
this.b=e},
dBU:function dBU(d){this.a=d},
dBV:function dBV(){},
dAk:function dAk(){},
dCw:function dCw(d){this.a=d},
dBI:function dBI(d){this.a=d}}
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[225],B)
var z=a.updateTypes([])
B.dBT.prototype={
$1(d){return this.a.$0()},
$S(){return this.b.i("a9<0>(~)")}}
B.dBU.prototype={
$1(d){},
$S(){return this.a.i("bK(0)")}}
B.dBV.prototype={
$1(d){},
$S:17}
B.dAk.prototype={
$1(d){return A.bQ(d,y.w,y.b)},
$S:43}
B.dCw.prototype={
$2(d,e){return this.a-e>12e4},
$S:1535}
B.dBI.prototype={
$0(){var x=0,w=A.l(y.v),v,u=this,t,s,r,q,p,o,n,m
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:o=B.aYg()
n=o==null
if(n)t=null
else{s=o.gaM().e.a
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
return A.b(B.aYS(q),$async$$0)
case 5:case 4:if(e){x=1
break}x=6
return A.b(B.a2S(o,r),$async$$0)
case 6:p=e
x=7
return A.b(B.TM(o,n),$async$$0)
case 7:if(e){x=1
break}x=8
return A.b(B.a2U(B.eON(p,n)),$async$$0)
case 8:case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.c0,[B.dBT,B.dBU,B.dBV,B.dAk])
w(B.dCw,A.cK)
w(B.dBI,A.ck)})()
var y=(function rtii(){var x=A.K
return{k:x("q<V<c,@>>"),E:x("L<V<c,@>>"),i:x("L<@>"),y:x("V<c,@>"),B:x("V<@,@>"),w:x("c"),e:x("C"),b:x("@"),C:x("o"),v:x("~")}})();(function lazyInitializers(){var x=a.lazy
x($,"eDj","ei_",()=>A.dt(null,y.v))})()};
(a=>{a["eTb7F79pywVYDgsprUfQJQPjUu8="]=a.current})($__dart_deferred_initializers__);