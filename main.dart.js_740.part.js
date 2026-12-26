((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,M,K,N,O,P,Q,R,S,T,G,U,V,E,H,F,B={
b_F(d){var x,w,v,u,t,s,r,q,p,o,n=E.cs(d.w),m=E.cs(d.z),l=E.cs(d.as)
if(l.length===0){x=A.S("(C\xf3digo Penal|C\xf3digo Civil|C\xf3digo de Processo Civil|C\xf3digo de Processo Penal|Constitui\xe7\xe3o Federal|CLT|C\xf3digo Tribut\xe1rio Nacional|C\xf3digo de Defesa do Consumidor|C\xf3digo de Tr\xe2nsito Brasileiro|Estatuto[^,;]*)",!1,!1,!1,!1).bo(n)
if(x!=null){w=x.b[1]
w.toString
l=w}}if(l.length===0&&m.length!==0&&E.cs(d.ay).toLowerCase()==="conceitual"&&C.b.k(E.cs(d.d).toLowerCase(),"penal"))l="C\xf3digo Penal"
if(l.length===0){w=d.d
if(E.cs(w).length!==0)w.toString
else w=E.cs(d.e)
v=d.f
if(E.cs(v).length!==0)v.toString
else v=E.cs(d.e)
return new A.dC(["TEMA",w,"T\xd3PICO",v,null])}if(m.length===0){x=A.S("art(?:igo)?\\.?\\s*([0-9]+[A-Za-z\\-]*)",!1,!1,!1,!1).bo(n)
if(x!=null){w=x.b[1]
w.toString
u=w}else u=m}else u=m
w=d.e
t=E.cs(d.at)+" "+n+" "+E.cs(d.f)+" "+E.cs(w)
s=A.S("(\xa7\\s*[0-9]+[\xbao]?|par\xe1grafo \xfanico)",!1,!1,!1,!1).bo(t)
r=A.S("inciso\\s+([IVXLCDM]+)",!1,!1,!1,!1).bo(t)
q=A.S('al\xednea\\s+["\u201c]?([a-z])',!1,!1,!1,!1).bo(t)
if(q!=null)p="Al\xednea "+A.n(q.b[1])
else if(r!=null)p="Inciso "+r.b[1].toUpperCase()
else if(s!=null){v=s.b[1]
if(C.b.k(v.toLowerCase(),"\xfanico"))p="Par\xe1grafo \xfanico"
else{v=v
v.toString
p=v}}else if(C.b.k(t.toLowerCase(),"caput"))p="Caput"
else p=u.length!==0?"Caput":null
v=u.length===0
o=v?"TEMA":"ARTIGO"
w=v?E.cs(w):"Art. "+u
return new A.dC(["LEI",l,o,w,p==null?null:new A.Y("PARTE",p)])},
eMT(d){var x,w,v,u,t,s=new B.dHJ(),r=s.$1(d.c),q=y.s,p=A.a([],q),o=A.a([],q)
q=A.a([],q)
x=d.r
if(E.cs(x).length!==0)q.push("Exemplo: "+A.n(x))
x=d.w
if(E.cs(x).length!==0)q.push("Base legal: "+A.n(x))
x=d.x
if(E.cs(x).length!==0)q.push("Dica: "+A.n(x))
x=d.y
if(E.cs(x).length!==0){x.toString
q.push(x)}x=q.length
w=0
for(;w<q.length;q.length===x||(0,A.I)(q),++w){v=q[w]
u=s.$1(v)
if(u.length===0)continue
if(!A.dD(r,u,0))t=A.dD(u,r,0)
else t=!0
if(t)continue
if(C.c.aO(p,new B.dHI(u)))continue
p.push(u)
o.push(v)}return o},
epT(d,e,f,g,h,i,j,k,l,m,n,o,p){return new B.qs(k,m,d,n,o,f,l,g,p,i,e,h)},
dSt(d,e,f,g){return new B.adp(f,g,e,d,null)},
dHJ:function dHJ(){},
dHK:function dHK(d){this.a=d},
dHI:function dHI(d){this.a=d},
qs:function qs(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o},
adp:function adp(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ah6:function ah6(d,e,f,g,h){var _=this
_.d=d
_.e=e
_.f=f
_.x=_.w=_.r=0
_.ax=_.at=_.as=_.Q=_.z=_.y=!1
_.ay=0
_.cx=_.CW=_.ch=null
_.cy=!1
_.dy=_.dx=_.db=$
_.fr=0
_.fx=-1
_.fy=!1
_.em$=g
_.bQ$=h
_.c=_.a=null},
c8N:function c8N(d){this.a=d},
c8O:function c8O(d){this.a=d},
c8P:function c8P(d){this.a=d},
c8u:function c8u(d){this.a=d},
c8K:function c8K(d){this.a=d},
c8f:function c8f(d,e){this.a=d
this.b=e},
c8g:function c8g(d){this.a=d},
c8h:function c8h(d){this.a=d},
c8j:function c8j(d,e){this.a=d
this.b=e},
c8k:function c8k(d){this.a=d},
c8l:function c8l(d){this.a=d},
c8m:function c8m(d,e,f){this.a=d
this.b=e
this.c=f},
c8n:function c8n(d){this.a=d},
c8q:function c8q(d,e){this.a=d
this.b=e},
c8v:function c8v(d){this.a=d},
c8w:function c8w(d,e,f){this.a=d
this.b=e
this.c=f},
c8x:function c8x(d){this.a=d},
c8t:function c8t(){},
c8r:function c8r(d){this.a=d},
c8s:function c8s(d){this.a=d},
c8y:function c8y(d){this.a=d},
c8p:function c8p(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
c8o:function c8o(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
c8H:function c8H(d,e){this.a=d
this.b=e},
c8I:function c8I(d,e,f){this.a=d
this.b=e
this.c=f},
c8G:function c8G(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c8C:function c8C(d,e){this.a=d
this.b=e},
c8B:function c8B(d,e){this.a=d
this.b=e},
c8A:function c8A(d){this.a=d},
c8z:function c8z(d){this.a=d},
c8J:function c8J(d){this.a=d},
c8F:function c8F(){},
c8D:function c8D(d){this.a=d},
c8E:function c8E(d){this.a=d},
c8i:function c8i(d){this.a=d},
c8M:function c8M(d,e){this.a=d
this.b=e},
c8L:function c8L(d,e,f){this.a=d
this.b=e
this.c=f},
aoT:function aoT(){}},D,L,W,X,Y,Z,A_,I,A0,A1
J=c[1]
A=c[0]
C=c[2]
M=c[237]
K=c[246]
N=c[505]
O=c[501]
P=c[506]
Q=c[264]
R=c[802]
S=c[438]
T=c[870]
G=c[228]
U=c[478]
V=c[268]
E=c[193]
H=c[1010]
F=c[184]
B=a.updateHolder(c[77],B)
D=c[997]
L=c[226]
W=c[207]
X=c[212]
Y=c[219]
Z=c[218]
A_=c[351]
I=c[200]
A0=c[811]
A1=c[383]
B.qs.prototype={
galx(){return this.y!=null&&this.z!=null},
gun(){var x=this.e
if(!(x.length!==0)){x=this.d
x=x==null?C.t:A.a([x],y.s)}return x}}
B.adp.prototype={
K(){return new B.ah6(D.b8m,H.Q4,A.au(y.N),null,null)}}
B.ah6.prototype={
gCE(){this.a.toString
return new E.JS()},
gqd(){var x,w=this,v=w.db
if(v===$){x=A.ct(null,C.jL,null,1,null,w)
w.db!==$&&A.ba()
w.db=x
v=x}return v},
gH3(){var x,w=this,v=w.dx
if(v===$){x=A.ct(null,C.hn,null,1,null,w)
w.dx!==$&&A.ba()
w.dx=x
v=x}return v},
gOF(){var x,w=this,v=w.dy
if(v===$){x=A.ct(null,O.lh,null,1,1,w)
w.dy!==$&&A.ba()
w.dy=x
v=x}return v},
a2(){var x,w=this
w.a7()
w.GM()
x=w.a
w.d=x.e
x=x.d
if(x!=null){w.e=x
w.ay=x.length
w.Q=!0}else $.aJ.p1$.push(new B.c8N(w))
w.a.toString
$.aJ.p1$.push(new B.c8O(w))
if(w.a.d!=null)$.aJ.p1$.push(new B.c8P(w))},
p(){var x,w=this
w.gqd().p()
w.gH3().p()
w.gOF().p()
x=w.CW
if((x==null?null:x.p())==null)A.ds(null,y.H)
w.b5v()},
aH2(){var x,w=this
w.a.toString
x=w.cy
if(x)return A.ds(null,y.H)
x=w.cx
return x==null?w.cx=new B.c8u(w).$0():x},
Jf(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Jf=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.a.toString
u=4
x=7
return A.b(s.aH2(),$async$Jf)
case 7:r=s.CW
if(!s.cy||r==null){x=1
break}x=8
return A.b(r.fS(0,C.a_),$async$Jf)
case 8:r.e5(0)
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.a0(n)
p=A.ak(n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Jf,w)},
bSs(){var x,w,v=this
if(v.at)return
A.ue()
v.Jf()
x=v.y?0:1
v.l(new B.c8K(v))
w=v.c
if(w!=null&&A.ac(w,C.aw,y.w).w.ax)v.gqd().sB(0,x)
else{w=v.gqd()
w.z=C.dU
w.jC(x,C.kk,C.jL)}},
a0U(){var x=this.c
if(x!=null&&A.ac(x,C.aw,y.w).w.ax)this.gOF().sB(0,1)
else this.gOF().lg(0,0)},
bcV(d,e){var x,w,v=this
if(v.at||e<=0)return
if(v.y){v.fy=!0
v.l(new B.c8f(v,d))}else{x=v.gqd()
x.aX(0)
w=x.x
w===$&&A.f()
x.sB(0,C.l.U(w+Math.abs(d.d.a)/e,0,1))}},
bcW(d,e){var x,w,v,u,t,s,r,q=this
if(q.at)return
x=d.d
if(x==null)x=0
if(q.fy){q.fy=!1
w=q.fr
v=Math.abs(w)>e*0.28
u=Math.abs(x)>650
if(v||u)q.vs((v?w<0:x<0)?"compreendido":"revisar")
else q.l(new B.c8g(q))
return}w=q.gqd()
t=w.x
t===$&&A.f()
s=t>0.42||Math.abs(x)>650
if(s&&!q.y){A.ue()
q.Jf()
q.l(new B.c8h(q))}r=s?1:0
t=q.c
if(t!=null&&A.ac(t,C.aw,y.w).w.ax)w.sB(0,r)
else{w.z=C.dU
w.jC(r,C.kk,C.jL)}},
GM(){var x=0,w=A.l(y.H),v=this,u,t,s,r,q
var $async$GM=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=E
x=2
return A.b(W.GH("flashcard"),$async$GM)
case 2:s=e
r=J
x=3
return A.b(L.mO("flashcards_favoritos_v1",null,null),$async$GM)
case 3:r=r.tK(e)
q=J
x=4
return A.b(L.mO("flashcards_favoritos_excluidos_v1",null,null),$async$GM)
case 4:u=t.dWy(s,r,q.tK(e))
if(v.c!=null)v.l(new B.c8j(v,u))
return A.j(null,w)}})
return A.k($async$GM,w)},
rL(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$rL=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.a.d!=null){s.l(new B.c8k(s))
n=s.a.f
if(n!=null)n.$4(0,0,0,!1)
s.a0U()
x=1
break}s.l(new B.c8l(s))
u=4
x=7
return A.b(s.gCE().Ei(s.d),$async$rL)
case 7:r=e
x=8
return A.b(A.bj(),$async$rL)
case 8:q=e
n=s.d
m=n.c
if(m==null)m="geral"
p="flashcards_pos_"+m+"_"+C.c.a3(n.gun(),"|")
l=A.ew(J.w(q.a,p))
o=l==null?0:l
if(s.c==null){x=1
break}s.l(new B.c8m(s,r,o))
s.a0U()
u=2
x=6
break
case 4:u=3
j=t.pop()
if(s.c!=null)s.l(new B.c8n(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$rL,w)},
gn3(){var x=this
return J.bD(x.e)||x.r>=J.aq(x.e)?null:J.w(x.e,x.r)},
II(d){return this.boX(d)},
boX(d){var x=0,w=A.l(y.H),v=this,u
var $async$II=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:v.l(new B.c8q(v,d))
u=v.f
u=A.G(u,A.N(u).c)
x=2
return A.b(Y.zq("flashcards_favoritos_v1",u,null,null),$async$II)
case 2:u=d.a
x=3
return A.b(Z.MB("flashcards_favoritos_excluidos_v1",u,!v.f.k(0,u)),$async$II)
case 3:x=4
return A.b(X.MA("flashcard",u,v.f.k(0,u)),$async$II)
case 4:return A.j(null,w)}})
return A.k($async$II,w)},
vs(d){return this.bKb(d)},
bKb(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k
var $async$vs=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:k=r.gn3()
if(k==null||r.at){x=1
break}A.ue()
r.fx=d==="compreendido"?-1:1
r.l(new B.c8v(r))
u=3
q=r.gCE().rd(k,d)
n=r.c
x=n!=null&&A.ac(n,C.aw,y.w).w.ax?6:8
break
case 6:r.gH3().sB(0,1)
x=7
break
case 8:x=9
return A.b(r.gH3().lg(0,0),$async$vs)
case 9:case 7:x=10
return A.b(q,$async$vs)
case 10:x=11
return A.b(A.bj(),$async$vs)
case 11:p=f
n=r.d
m=n.c
if(m==null)m="geral"
o="flashcards_pos_"+m+"_"+C.c.a3(n.gun(),"|")
if(r.c==null){s=[1]
x=4
break}r.l(new B.c8w(r,d,k))
r.gqd().sB(0,0)
r.gH3().sB(0,0)
n=r.a.f
if(n!=null){m=r.w
l=r.x
n.$4(m+l,m,l,r.as)}n=r.as?0:r.r
x=12
return A.b(p.aP("Int",o,n),$async$vs)
case 12:if(!r.as&&r.c!=null)r.a0U()
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.c8x(r))
x=s.pop()
break
case 5:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$vs,w)},
QV(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p
var $async$QV=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.ax||r.c==null){x=1
break}r.ax=!0
u=3
p=r.c
p.toString
x=6
return A.b(A.lT(null,null,!0,null,new B.c8t(),p,null,!0,y.y),$async$QV)
case 6:q=e
if(J.B(q,!0)&&r.c!=null){p=r.c
p.toString
A.ad(p,!1).bZ()}s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
r.ax=!1
x=s.pop()
break
case 5:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$QV,w)},
aj3(){var x=this,w=null,v=A.d(""+x.w+" compreendidos e "+x.x+" para revisar",w,w,w,w,w,C.cb,C.I,w,w)
return A.bo(!0,w,A.a([D.buP,C.J,D.ejX,C.M,v,C.bq,A.cp(A.d(x.a.d==null?"Nova sess\xe3o":"Refazer flashcards",w,w,w,w,w,w,w,w,w),w,x.gaei(),w),C.z,A.fo(C.o4,w,new B.c8y(x),w)],y.p),w,w,w,w,w,C.B,!1)},
aAP(d,e,f){var x=F.vf(d.d)
return A.dn(new B.c8p(this,e,E.dW8(I.GI(e?d.c:d.b)),d,x,x,f))},
ajw(){var x,w,v,u,t,s=this,r=null,q=s.gn3()
q.toString
x=B.eMT(q)
w=A.Z(A.d(""+(s.r+1)+" de "+J.aq(s.e)+" \xb7 "+s.w+" compreendidos \xb7 "+s.x+" revisar",r,r,r,r,r,C.cb,r,r,r),1)
v=s.f.k(0,q.a)?N.hP:P.jh
u=q.d
t=y.p
v=A.M(A.a([w,A.b5(r,r,r,r,A.al(v,F.vf(u),r,r,r,r),r,r,new B.c8H(s,q),r,r,r,"Favoritar cart\xe3o",r)],t),C.j,r,C.d,C.e,0,r,r)
w=s.ay
w=w<=0?0:C.l.U((s.w+s.x)/w,0,1)
u=F.vf(u)
return A.x(A.a([v,A.fn(C.a0,A.p(99),u,D.f9L,6,r,r,w,r),C.J,A.Z(A.dn(new B.c8I(s,q,x)),1),C.J,A.dl(s.gqd(),new B.c8J(s),r,r)],t),C.j,r,C.d,C.e,0,C.i)},
bg1(d){var x=null,w=d?this.gbG5():new B.c8i(this),v=this.gn3()
return A.M(A.a([new A.dL(w,"Fechar e voltar",D.f4q),C.V,D.b6H,A.al(U.ji,F.vf(v==null?x:v.d),x,x,x,x)],y.p),C.j,x,C.d,C.e,0,x,x)},
A(d){var x,w=this,v=null,u=!w.z&&w.ch==null&&w.Q&&J.cf(w.e)&&!w.as&&w.gn3()!=null
if(w.Q)x=(w.as||w.gn3()==null)&&J.cf(w.e)
else x=!1
return A.bvS(!u,A.bx(v,C.L,A.cg(!1,A.aR(new A.b4(D.aHH,A.dn(new B.c8L(w,x,u)),v),v,v,v),C.W,!0),v,v,D.f5N),new B.c8M(w,u),y.K)}}
B.aoT.prototype={
bg(){this.bV()
this.bT()
this.fT()},
p(){var x=this,w=x.bQ$
if(w!=null)w.W(0,x.gfL())
x.bQ$=null
x.a5()}}
var z=a.updateTypes(["a9<~>()","~()","hU(D)"])
B.dHJ.prototype={
$1(d){var x,w,v={}
v.a=I.GI(d).toLowerCase()
A1.mA.aU(0,new B.dHK(v))
x=C.b.cI(v.a,A.S("^(exemplo|base legal|dica|efeito)\\s*:\\s*",!0,!1,!1,!1),"")
v.a=x
v=A.S("[^a-z0-9 ]",!0,!1,!1,!1)
v=A.a6(x,v," ")
w=A.S("\\s+",!0,!1,!1,!1)
return C.b.q(A.a6(v,w," "))},
$S:7}
B.dHK.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=A.a6(w,d,e)},
$S:31}
B.dHI.prototype={
$1(d){var x=this.a
return d===x||C.b.k(d,x)||C.b.k(x,d)},
$S:1}
B.c8N.prototype={
$1(d){return this.a.rL()},
$S:5}
B.c8O.prototype={
$1(d){this.a.aH2()},
$S:5}
B.c8P.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a0U()},
$S:5}
B.c8u.prototype={
$0(){var x=0,w=A.l(y.P),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$$0=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
o=s.a
n=o.CW
r=n==null?o.CW=A.pe():n
x=6
return A.b(r.hf(0.55),$async$$0)
case 6:x=7
return A.b(r.Mv("assets/audio/swoosh.mp3"),$async$$0)
case 7:o.cy=!0
t.push(5)
x=4
break
case 3:v=2
l=u.pop()
q=A.a0(l)
p=A.ak(l)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
s.a.cx=null
x=t.pop()
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$$0,w)},
$S:27}
B.c8K.prototype={
$0(){var x=this.a
return x.y=!x.y},
$S:0}
B.c8f.prototype={
$0(){var x=this.a
return x.fr=x.fr+this.b.d.a},
$S:0}
B.c8g.prototype={
$0(){return this.a.fr=0},
$S:0}
B.c8h.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c8j.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.c8k.prototype={
$0(){var x=this.a,w=x.a.d
w.toString
x.e=w
x.ay=w.length
x.r=0
x.y=!1
x.x=x.w=0
x.Q=!0
x.z=x.as=!1
x.ch=null},
$S:0}
B.c8l.prototype={
$0(){var x=this.a
x.z=!0
x.ch=null
x.as=!1},
$S:0}
B.c8m.prototype={
$0(){var x,w=this.a,v=w.e=this.b,u=J.P(v)
w.ay=u.gD(v)
x=this.c
w.r=x>0&&x<u.gD(v)?x:0
w.y=!1
w.x=w.w=0
w.Q=!0
w.z=!1},
$S:0}
B.c8n.prototype={
$0(){var x=this.a
x.ch="N\xe3o consegui carregar os flashcards agora. Pode ser a conex\xe3o, toque em tentar de novo."
x.z=!1
x.Q=!0},
$S:0}
B.c8q.prototype={
$0(){var x,w=this.a,v=A.cl(w.f,y.N)
w.f=v
x=this.b.a
if(!v.H(0,x))w.f.E(0,x)},
$S:0}
B.c8v.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c8w.prototype={
$0(){var x,w,v=this.a
if(this.b==="compreendido")++v.w
else{++v.x
w=A.G(v.e,y.f)
x=w
J.bh(x,this.c)
v.e=x}x=++v.r
v.y=!1
v.fr=0
v.as=x>=J.aq(v.e)},
$S:0}
B.c8x.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c8t.prototype={
$1(d){var x=null
return M.nB(A.a([A.dk(D.axb,D.f8N,x,x,new B.c8r(d),x,x),A.cp(S.AW,D.f9E,new B.c8s(d),x)],y.p),x,D.enz,D.f5n,x,D.e9B)},
$S:z+2}
B.c8r.prototype={
$0(){return A.ad(this.a,!1).aH(!0)},
$S:0}
B.c8s.prototype={
$0(){return A.ad(this.a,!1).aH(!1)},
$S:0}
B.c8y.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x,!1).dc()},
$S:0}
B.c8p.prototype={
$2(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null,a5={},a6=a8.b
a6=isFinite(a6)?a6:360
x=a8.d
x=isFinite(x)?x:420
w=a6<380
v=a6>=720
if(w)u=18
else u=v?34:26
t=a3.b
if(t)if(w)s=18
else{r=v?23:20
s=r}else if(w)s=22
else{r=v?27:24
s=r}a5.a=s
r=a3.c
q=r.length
if(q>180){s-=2
a5.a=s
p=s}else p=s
q=q>340?a5.a=p-2:p
o=t?16:18
if(q<o)a5.a=o
q=a3.d
p=t?"verso":"frente"
n=a3.e
m=y.W
if(t){l=A.aI(n,C.a0,0.72)
l.toString
k=A.aI(n,C.y,0.82)
k.toString
j=A.aI(n,D.aTT,0.88)
j.toString
j=A.a([l,k,j],m)
l=j}else{l=A.aI(n,C.C,0.38)
l.toString
k=A.aI(n,C.C,0.62)
k.toString
j=A.aI(n,C.C,0.8)
j.toString
j=A.a([l,k,j],m)
l=j}k=A.p(w?24:30)
j=A.ah(C.f.j(0.16),1)
i=a3.f
h=A.a([new A.bv(0,C.ap,i.j(0.3),C.GZ,30),new A.bv(0,C.ap,C.C.j(0.42),C.rF,24)],y.V)
g=A.cW(0,new A.dM(A.Hp(x<430?66:96,!0,!1,i,a4,!1,!1),a4),a4,0,0,0)
m=A.be(a4,A.r(a4,a4,C.h,a4,a4,new A.u(a4,a4,a4,A.p(999),a4,new A.aY(C.a8,C.aD,C.Q,A.a([C.K,i.j(0.85),C.K],m),a4,a4),C.k),a4,2,a4,a4,a4,a4,a4,a4),a4,a4,u,u,0,a4)
i=w?14:18
f=y.p
e=A.a([],f)
if(!t){d=B.b_F(q).a[0]
a0=B.b_F(q).a[1]
a1=B.b_F(q).a[2]
a2=B.b_F(q).a[3]
C.c.v(e,A.a([E.e6O("flashcard-tema-topico-frente",n,B.b_F(q).a[4],d,a1,a0,a2),C.bK],f))}e.push(A.Z(A.dn(new B.c8o(a5,a3.a,t,n,r,a3.r)),1))
return A.r(a4,new A.aN(C.U,a4,C.Z,C.v,A.a([g,m,new A.C(new A.O(u,u,u,i),A.x(e,C.j,a4,C.d,C.e,0,C.i),a4)],f),a4),C.a1,a4,a4,new A.u(a4,a4,j,k,h,new A.aY(C.aN,C.b2,C.Q,l,a4,a4),C.k),a4,1/0,new A.z(q.a+"-"+p,y.O),a4,a4,a4,a4,1/0)},
$S:247}
B.c8o.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=y.p,j=A.a([],k),i=m.c,h=m.e,g=m.a
if(i){x=A.aI(m.d,D.aRr,0.85)
w=A.p(18)
v=A.ah(C.f.j(0.18),1)
j.push(A.r(l,new G.jv(A.d(h,D.f6D,l,l,l,l,A.ae(l,l,C.f.j(0.97),l,l,l,l,l,l,l,l,g.a,l,l,C.p,l,1.45,!0,l,l,l,l,l,l,l,l),C.lK,l,l),l),C.h,l,l,new A.u(x,l,v,w,l,l,C.k),l,l,D.f4j,l,C.fr,l,l,1/0))}else j.push(new G.jv(A.d(h,D.f4L,l,l,l,l,A.ae(l,l,C.f.j(0.96),l,l,l,l,l,l,l,l,g.a,l,l,C.p,l,1.45,!0,l,l,l,l,l,l,l,l),C.I,l,l),l))
if(i&&m.f.length!==0){k=A.a([C.a7],k)
for(i=m.f,h=y.R,g=y.O,x=m.d,u=0;u<i.length;++u){t=E.dW8(I.GI(i[u]))
s=C.b.cd(t,":")
r=s>0&&s<=14
w=A.aI(x,C.C,0.82)
v=new A.ap(16,16)
q=new A.as(x.j(0.55),1,C.D,-1)
p=C.f.j(0.92)
o=A.a([],h)
if(r){n=C.b.Z(t,0,s+1)
o.push(new A.bm(n,l,l,C.a3,l,l,l,l,l,l,new A.t(!0,x,l,l,l,l,l,C.p,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)))}n=r?C.b.aA(t,s+1):t
o.push(new A.bm(n,l,l,C.a3,l,l,l,l,l,l,l))
p=new A.bm(l,o,l,C.a3,l,l,l,l,l,l,new A.t(!0,p,l,l,l,l,l,C.p,l,l,l,l,1.45,l,l,l,l,l,l,l,l,l,l,l,l,l))
k.push(A.r(l,new G.jv(new A.wm(p,C.lK,l,!0,C.e1,A.oO(C.aT,1),l,l,l,C.bP,l,C.cn,l,l,A.FS(p,A.oO(C.aT,1)),l),l),C.h,l,l,new A.u(w,l,new A.bq(q,q,q,q),new A.ay(v,v,v,v),l,l,C.k),l,l,new A.z("flashcard-extra-fundo-cinza-"+u,g),C.bk,A0.MA,l,l,1/0))}C.c.v(j,k)}return A.dF(new A.b4(new A.aC(e.b,1/0,e.d,1/0),A.x(j,C.j,l,C.am,C.e,0,C.i),l),l,C.G,l,l,T.Wf,l,!1,C.B)},
$S:245}
B.c8H.prototype={
$0(){return this.a.II(this.b)},
$S:0}
B.c8I.prototype={
$2(d,e){var x=this.a
return A.dl(new A.tp(A.a([x.gqd(),x.gH3(),x.gOF()],y.U)),new B.c8G(x,e.b,this.b,this.c),null,D.faU)},
$S:194}
B.c8G.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.a,f=g.gqd().x
f===$&&A.f()
x=f*3.141592653589793
f=g.gOF().x
f===$&&A.f()
w=C.l.U(f,0,1)
v=C.qz.ar(0,w)
f=g.gH3().x
f===$&&A.f()
u=C.hL.ar(0,f)
f=g.fr
t=g.fx
s=i.b
r=1-v
q=f+t*s*1.08*u+-t*96*r
t=Math.sin(3.141592653589793*w)
f=Math.sin(x)
p=C.l.U(1-u,0,1)
o=g.fx
n=i.c
m=g.r
l=A.iM()
k=l.a
k.$flags&2&&A.bM(k)
k[11]=0.0012
l.aVG(x)
k=i.d
if(x>1.5707963267948966){j=A.iM()
j.aVG(3.141592653589793)
j=A.Lc(C.x,g.aAP(n,!0,k),h,h,j,!0)
k=j}else k=g.aAP(n,!1,k)
return A.fC(A.hl(A.mF(q/s*0.05-o*0.02*r,A.hQ(C.x,A.cL(h,A.Lc(C.x,k,h,new A.z("flip-"+n.a+"-"+m,y.O),l,!0),C.G,!1,D.fae,h,h,new B.c8A(g),h,new B.c8B(g,s),h,new B.c8C(g,s),h,h,h,h,h,h,h,h,h,h,h,h,h,h,g.gbSr(),h,h,h,h,h,h,h,h,h,h,!1,C.aJ),h,(0.96+0.04*v)*(1-0.035*Math.abs(f)),h,h)),new A.v(q,16*r-8*t)),h,p)},
$S:118}
B.c8C.prototype={
$1(d){return this.a.bcV(d,this.b)},
$S:38}
B.c8B.prototype={
$1(d){return this.a.bcW(d,this.b)},
$S:47}
B.c8A.prototype={
$0(){var x,w=this.a
w.fy=!1
if(w.c!=null)w.l(new B.c8z(w))
if(!w.y){x=w.c
x=!(x!=null&&A.ac(x,C.aw,y.w).w.ax)}else x=!1
if(x){w=w.gqd()
w.z=C.dU
w.jC(0,C.kk,C.jL)}},
$S:0}
B.c8z.prototype={
$0(){return this.a.fr=0},
$S:0}
B.c8J.prototype={
$2(d,e){var x,w,v,u=null,t=this.a
if(t.y){x=t.gqd().x
x===$&&A.f()
w=x>0.55}else w=!1
if(w){x=t.y&&!t.at?new B.c8D(t):u
v=C.cR.j(0.55)
v=A.Z(K.d_(Q.iM,D.f7T,D.b8T,x,A.bN(D.aUU,D.aWP,C.b6,u,u,C.cR,u,D.atp,u,u,new A.bd(A.p(16),C.A),new A.as(v,1,C.D,-1),u,u)),1)
t=t.y&&!t.at?new B.c8E(t):u
t=new A.h5(A.M(A.a([v,C.V,A.Z(K.d_(R.p7,D.faW,D.b8Q,t,A.bN(C.ei,C.n8,C.b6,u,u,C.f,u,D.atp,u,u,new A.bd(A.p(16),C.A),u,u,u)),1)],y.p),C.j,u,C.d,C.e,0,u,u),D.f3N)}else t=D.dNz
return new A.ho(t,C.hn,u,C.aA,C.hL,new B.c8F(),A.jD(),u)},
$S:423}
B.c8F.prototype={
$2(d,e){var x=y.L
return new A.e7(e,!1,A.hP(d,new A.b1(e,new A.aZ(D.dcB,C.N,x),x.i("b1<bu.T>")),null,!0),null)},
$S:83}
B.c8D.prototype={
$0(){return this.a.vs("revisar")},
$S:0}
B.c8E.prototype={
$0(){return this.a.vs("compreendido")},
$S:0}
B.c8i.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x,!1).dc()},
$S:0}
B.c8M.prototype={
$2(d,e){if(!d&&this.b)this.a.QV()},
$S:234}
B.c8L.prototype={
$2(d,e){var x,w,v=this,u=e.b<380,t=u?14:16,s=v.b,r=s?48:8,q=u?14:16,p=y.p,o=A.a([],p)
if(!s)C.c.v(o,A.a([v.a.bg1(v.c),C.z],p))
if(v.c)s=v.a.ajw()
else{s=v.a
if(s.z||!s.Q)s=V.fD
else{p=s.ch
if(p!=null)s=E.dzd(p,s.gaei())
else if(J.bD(s.e)){p=s.d
x=p.y
if(x!=null&&p.z!=null){w=p.Q
x=w==null?x:w
x="0 flashcards encontrados para o artigo "+A.n(p.z)+" de "+x+". Nada de outro artigo entrou nesta sess\xe3o."
p=x}else p="Nenhum flashcard encontrado."
s=E.dzd(p,s.gaei())}else s=s.aj3()}}o.push(A.Z(s,1))
return new A.C(new A.O(t,r,q,16),A.x(o,C.j,null,C.d,C.e,0,C.i),null)},
$S:368};(function aliases(){var x=B.aoT.prototype
x.b5v=x.p})();(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.ah6.prototype,"gbSr","bSs",1)
x(w,"gaei","rL",0)
x(w,"gbG5","QV",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.bY,[B.dHJ,B.dHI,B.c8N,B.c8O,B.c8P,B.c8t,B.c8C,B.c8B])
w(A.cK,[B.dHK,B.c8p,B.c8o,B.c8I,B.c8G,B.c8J,B.c8F,B.c8M,B.c8L])
v(B.qs,A.Q)
v(B.adp,A.X)
v(B.aoT,A.a7)
v(B.ah6,B.aoT)
w(A.ck,[B.c8u,B.c8K,B.c8f,B.c8g,B.c8h,B.c8j,B.c8k,B.c8l,B.c8m,B.c8n,B.c8q,B.c8v,B.c8w,B.c8x,B.c8r,B.c8s,B.c8y,B.c8H,B.c8A,B.c8z,B.c8D,B.c8E,B.c8i])
x(B.aoT,A.iq)})()
A.bF(b.typeUniverse,JSON.parse('{"adp":{"X":[],"m":[]},"ah6":{"a7":["adp"]}}'))
var y=(function rtii(){var x=A.K
return{f:x("os"),V:x("q<bv>"),W:x("q<F>"),R:x("q<fM>"),s:x("q<c>"),p:x("q<m>"),U:x("q<b7?>"),w:x("d5"),P:x("bH"),K:x("Q"),N:x("c"),L:x("aZ<v>"),O:x("z<c>"),y:x("A"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aHH=new A.aC(0,920,0,1/0)
D.aRr=new A.F(1,0.3333333333333333,0.34509803921568627,0.37254901960784315,C.q)
D.aTT=new A.F(1,0.13725490196078433,0.1450980392156863,0.1607843137254902,C.q)
D.aUU=new A.F(1,0.22745098039215686,0.12549019607843137,0.15294117647058825,C.q)
D.aWP=new A.F(1,0.16470588235294117,0.11372549019607843,0.12941176470588237,C.q)
D.e9K=new A.E("Flashcards",null,C.iZ,null,null,null,C.w,null,1,null,null)
D.ekm=new A.E("Sess\xe3o de revis\xe3o",null,C.is,null,null,null,C.w,null,1,null,null)
D.c0t=x([D.e9K,D.ekm],y.p)
D.aXo=new A.ea(C.B,C.d,C.e,C.n,null,C.i,null,0,D.c0t,null)
D.b6H=new A.aO(1,C.P,D.aXo,null)
D.b8m=new B.qs("todos",null,null,null,C.t,C.t,50,!0,C.t,null,null,null)
D.ecg=new A.E("Compreendi",null,null,null,null,null,null,null,null,null,null)
D.b8Q=new A.kP(C.aL,C.x,C.h,D.ecg,null)
D.egU=new A.E("Revisar",null,null,null,null,null,null,null,null,null,null)
D.b8T=new A.kP(C.aL,C.x,C.h,D.egU,null)
D.buP=new A.a4(A_.hQ,64,H.Ce,null,null,null)
D.dcB=new A.v(0,0.35)
D.atp=new A.ao(1/0,54)
D.fbO=new A.z("flashcard-botoes-ocultos",y.O)
D.dNz=new A.aa(null,54,null,D.fbO)
D.e9B=new A.E("Quer sair da sess\xe3o?",null,null,null,null,null,null,null,null,null,null)
D.axb=new A.E("Sair",null,null,null,null,null,null,null,null,null,null)
D.ejX=new A.E("Sess\xe3o conclu\xedda",null,H.av5,C.I,null,null,null,null,null,null,null)
D.enz=new A.E("Os cards j\xe1 respondidos ficam salvos na sua conta. Voc\xea pode continuar de onde parou.",null,null,null,null,null,null,null,null,null,null)
D.f3N=new A.z("flashcard-botoes-verso",y.O)
D.f4j=new A.z("flashcard-resposta-fundo-cinza",y.O)
D.f4q=new A.z("flashcards-fechar-voltar",y.O)
D.f4L=new A.z("flashcard-pergunta-peso-normal",y.O)
D.f5n=new A.z("flashcards-confirmar-saida",y.O)
D.f5N=new A.z("flashcards-sessao-sem-painel",y.O)
D.f6D=new A.z("flashcard-resposta-peso-normal",y.O)
D.f7T=new A.z("flashcard-revisar",y.O)
D.f8N=new A.z("flashcards-sair-sessao",y.O)
D.f9E=new A.z("flashcards-continuar-sessao",y.O)
D.f9L=new A.z("flashcards-barra-progresso-sessao",y.O)
D.fae=new A.z("flashcard-cartao",y.O)
D.faU=new A.z("flashcard-troca-animada",y.O)
D.faW=new A.z("flashcard-compreendido",y.O)})()};
(a=>{a["DE8bhwk5rEFoaiKVX7uL2C0GDH0="]=a.current})($__dart_deferred_initializers__);