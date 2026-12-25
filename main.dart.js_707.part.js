((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,M,K,N,O,P,Q,R,G,S,T,E,H,F,B={
b_r(d){var x,w,v,u,t,s,r,q,p,o,n=E.ct(d.w),m=E.ct(d.z),l=E.ct(d.as)
if(l.length===0){x=A.R("(C\xf3digo Penal|C\xf3digo Civil|C\xf3digo de Processo Civil|C\xf3digo de Processo Penal|Constitui\xe7\xe3o Federal|CLT|C\xf3digo Tribut\xe1rio Nacional|C\xf3digo de Defesa do Consumidor|C\xf3digo de Tr\xe2nsito Brasileiro|Estatuto[^,;]*)",!1,!1,!1,!1).br(n)
if(x!=null){w=x.b[1]
w.toString
l=w}}if(l.length===0&&m.length!==0&&E.ct(d.ay).toLowerCase()==="conceitual"&&C.b.k(E.ct(d.d).toLowerCase(),"penal"))l="C\xf3digo Penal"
if(l.length===0){w=d.d
if(E.ct(w).length!==0)w.toString
else w=E.ct(d.e)
v=d.f
if(E.ct(v).length!==0)v.toString
else v=E.ct(d.e)
return new A.dT(["TEMA",w,"T\xd3PICO",v,null])}if(m.length===0){x=A.R("art(?:igo)?\\.?\\s*([0-9]+[A-Za-z\\-]*)",!1,!1,!1,!1).br(n)
if(x!=null){w=x.b[1]
w.toString
u=w}else u=m}else u=m
w=d.e
t=E.ct(d.at)+" "+n+" "+E.ct(d.f)+" "+E.ct(w)
s=A.R("(\xa7\\s*[0-9]+[\xbao]?|par\xe1grafo \xfanico)",!1,!1,!1,!1).br(t)
r=A.R("inciso\\s+([IVXLCDM]+)",!1,!1,!1,!1).br(t)
q=A.R('al\xednea\\s+["\u201c]?([a-z])',!1,!1,!1,!1).br(t)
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
w=v?E.ct(w):"Art. "+u
return new A.dT(["LEI",l,o,w,p==null?null:new A.Y("PARTE",p)])},
eMt(d){var x,w,v,u,t,s=new B.dHu(),r=s.$1(d.c),q=y.s,p=A.a([],q),o=A.a([],q)
q=A.a([],q)
x=d.r
if(E.ct(x).length!==0)q.push("Exemplo: "+A.n(x))
x=d.w
if(E.ct(x).length!==0)q.push("Base legal: "+A.n(x))
x=d.x
if(E.ct(x).length!==0)q.push("Dica: "+A.n(x))
x=d.y
if(E.ct(x).length!==0){x.toString
q.push(x)}x=q.length
w=0
for(;w<q.length;q.length===x||(0,A.I)(q),++w){v=q[w]
u=s.$1(v)
if(u.length===0)continue
if(!A.dp(r,u,0))t=A.dp(u,r,0)
else t=!0
if(t)continue
if(C.c.aO(p,new B.dHt(u)))continue
p.push(u)
o.push(v)}return o},
epA(d,e,f,g,h,i,j,k,l,m,n,o,p){return new B.qs(k,m,d,n,o,f,l,g,p,i,e,h)},
dSg(d,e,f,g){return new B.adj(f,g,e,d,null)},
dHu:function dHu(){},
dHv:function dHv(d){this.a=d},
dHt:function dHt(d){this.a=d},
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
adj:function adj(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ah_:function ah_(d,e,f,g,h){var _=this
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
_.el$=g
_.bQ$=h
_.c=_.a=null},
c8e:function c8e(d){this.a=d},
c8f:function c8f(d){this.a=d},
c8g:function c8g(d){this.a=d},
c7W:function c7W(d){this.a=d},
c8b:function c8b(d){this.a=d},
c7H:function c7H(d,e){this.a=d
this.b=e},
c7I:function c7I(d){this.a=d},
c7J:function c7J(d){this.a=d},
c7L:function c7L(d,e){this.a=d
this.b=e},
c7M:function c7M(d){this.a=d},
c7N:function c7N(d){this.a=d},
c7O:function c7O(d,e,f){this.a=d
this.b=e
this.c=f},
c7P:function c7P(d){this.a=d},
c7S:function c7S(d,e){this.a=d
this.b=e},
c7X:function c7X(d){this.a=d},
c7Y:function c7Y(d,e,f){this.a=d
this.b=e
this.c=f},
c7Z:function c7Z(d){this.a=d},
c7V:function c7V(){},
c7T:function c7T(d){this.a=d},
c7U:function c7U(d){this.a=d},
c8_:function c8_(d){this.a=d},
c7R:function c7R(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
c7Q:function c7Q(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
c88:function c88(d,e){this.a=d
this.b=e},
c89:function c89(d,e,f){this.a=d
this.b=e
this.c=f},
c87:function c87(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c83:function c83(d,e){this.a=d
this.b=e},
c82:function c82(d,e){this.a=d
this.b=e},
c81:function c81(d){this.a=d},
c80:function c80(d){this.a=d},
c8a:function c8a(d){this.a=d},
c86:function c86(){},
c84:function c84(d){this.a=d},
c85:function c85(d){this.a=d},
c7K:function c7K(d){this.a=d},
c8d:function c8d(d,e){this.a=d
this.b=e},
c8c:function c8c(d,e,f){this.a=d
this.b=e
this.c=f},
aoK:function aoK(){}},D,L,U,V,W,X,Y,I,Z,A_,A0,A1
J=c[1]
A=c[0]
C=c[2]
M=c[502]
K=c[246]
N=c[264]
O=c[238]
P=c[799]
Q=c[436]
R=c[865]
G=c[229]
S=c[476]
T=c[268]
E=c[192]
H=c[1005]
F=c[184]
B=a.updateHolder(c[78],B)
D=c[993]
L=c[227]
U=c[208]
V=c[213]
W=c[220]
X=c[219]
Y=c[350]
I=c[201]
Z=c[808]
A_=c[381]
A0=c[498]
A1=c[503]
B.qs.prototype={
galE(){return this.y!=null&&this.z!=null},
guq(){var x=this.e
if(!(x.length!==0)){x=this.d
x=x==null?C.t:A.a([x],y.s)}return x}}
B.adj.prototype={
K(){return new B.ah_(D.b8U,H.Q_,A.au(y.N),null,null)}}
B.ah_.prototype={
gCF(){this.a.toString
return new E.JR()},
gqe(){var x,w=this,v=w.db
if(v===$){x=A.cu(null,C.jI,null,1,null,w)
w.db!==$&&A.ba()
w.db=x
v=x}return v},
gH4(){var x,w=this,v=w.dx
if(v===$){x=A.cu(null,C.hL,null,1,null,w)
w.dx!==$&&A.ba()
w.dx=x
v=x}return v},
gOM(){var x,w=this,v=w.dy
if(v===$){x=A.cu(null,A0.lh,null,1,1,w)
w.dy!==$&&A.ba()
w.dy=x
v=x}return v},
a2(){var x,w=this
w.a7()
w.GO()
x=w.a
w.d=x.e
x=x.d
if(x!=null){w.e=x
w.ay=x.length
w.Q=!0}else $.aJ.p1$.push(new B.c8e(w))
w.a.toString
$.aJ.p1$.push(new B.c8f(w))
if(w.a.d!=null)$.aJ.p1$.push(new B.c8g(w))},
p(){var x,w=this
w.gqe().p()
w.gH4().p()
w.gOM().p()
x=w.CW
if((x==null?null:x.p())==null)A.du(null,y.H)
w.b5D()},
aH7(){var x,w=this
w.a.toString
x=w.cy
if(x)return A.du(null,y.H)
x=w.cx
return x==null?w.cx=new B.c7W(w).$0():x},
Ji(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Ji=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.a.toString
u=4
x=7
return A.b(s.aH7(),$async$Ji)
case 7:r=s.CW
if(!s.cy||r==null){x=1
break}x=8
return A.b(r.fS(0,C.Z),$async$Ji)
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
return A.k($async$Ji,w)},
bSH(){var x,w,v=this
if(v.at)return
A.ue()
v.Ji()
x=v.y?0:1
v.l(new B.c8b(v))
w=v.c
if(w!=null&&A.ab(w,C.aw,y.w).w.ax)v.gqe().sB(0,x)
else{w=v.gqe()
w.z=C.dT
w.jB(x,C.kj,C.jI)}},
a14(){var x=this.c
if(x!=null&&A.ab(x,C.aw,y.w).w.ax)this.gOM().sB(0,1)
else this.gOM().lg(0,0)},
bd7(d,e){var x,w,v=this
if(v.at||e<=0)return
if(v.y){v.fy=!0
v.l(new B.c7H(v,d))}else{x=v.gqe()
x.aX(0)
w=x.x
w===$&&A.f()
x.sB(0,C.l.U(w+Math.abs(d.d.a)/e,0,1))}},
bd8(d,e){var x,w,v,u,t,s,r,q=this
if(q.at)return
x=d.d
if(x==null)x=0
if(q.fy){q.fy=!1
w=q.fr
v=Math.abs(w)>e*0.28
u=Math.abs(x)>650
if(v||u)q.vs((v?w<0:x<0)?"compreendido":"revisar")
else q.l(new B.c7I(q))
return}w=q.gqe()
t=w.x
t===$&&A.f()
s=t>0.42||Math.abs(x)>650
if(s&&!q.y){A.ue()
q.Ji()
q.l(new B.c7J(q))}r=s?1:0
t=q.c
if(t!=null&&A.ab(t,C.aw,y.w).w.ax)w.sB(0,r)
else{w.z=C.dT
w.jB(r,C.kj,C.jI)}},
GO(){var x=0,w=A.l(y.H),v=this,u,t,s,r,q
var $async$GO=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=E
x=2
return A.b(U.GJ("flashcard"),$async$GO)
case 2:s=e
r=J
x=3
return A.b(L.mQ("flashcards_favoritos_v1",null,null),$async$GO)
case 3:r=r.tK(e)
q=J
x=4
return A.b(L.mQ("flashcards_favoritos_excluidos_v1",null,null),$async$GO)
case 4:u=t.dWj(s,r,q.tK(e))
if(v.c!=null)v.l(new B.c7L(v,u))
return A.j(null,w)}})
return A.k($async$GO,w)},
rJ(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$rJ=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.a.d!=null){s.l(new B.c7M(s))
n=s.a.f
if(n!=null)n.$4(0,0,0,!1)
s.a14()
x=1
break}s.l(new B.c7N(s))
u=4
x=7
return A.b(s.gCF().Ej(s.d),$async$rJ)
case 7:r=e
x=8
return A.b(A.bj(),$async$rJ)
case 8:q=e
n=s.d
m=n.c
if(m==null)m="geral"
p="flashcards_pos_"+m+"_"+C.c.a3(n.guq(),"|")
l=A.ew(J.w(q.a,p))
o=l==null?0:l
if(s.c==null){x=1
break}s.l(new B.c7O(s,r,o))
s.a14()
u=2
x=6
break
case 4:u=3
j=t.pop()
if(s.c!=null)s.l(new B.c7P(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$rJ,w)},
gn3(){var x=this
return J.bE(x.e)||x.r>=J.aq(x.e)?null:J.w(x.e,x.r)},
IJ(d){return this.bp9(d)},
bp9(d){var x=0,w=A.l(y.H),v=this,u
var $async$IJ=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:v.l(new B.c7S(v,d))
u=v.f
u=A.G(u,A.N(u).c)
x=2
return A.b(W.zr("flashcards_favoritos_v1",u,null,null),$async$IJ)
case 2:u=d.a
x=3
return A.b(X.MA("flashcards_favoritos_excluidos_v1",u,!v.f.k(0,u)),$async$IJ)
case 3:x=4
return A.b(V.My("flashcard",u,v.f.k(0,u)),$async$IJ)
case 4:return A.j(null,w)}})
return A.k($async$IJ,w)},
vs(d){return this.bKo(d)},
bKo(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k
var $async$vs=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:k=r.gn3()
if(k==null||r.at){x=1
break}A.ue()
r.fx=d==="compreendido"?-1:1
r.l(new B.c7X(r))
u=3
q=r.gCF().rb(k,d)
n=r.c
x=n!=null&&A.ab(n,C.aw,y.w).w.ax?6:8
break
case 6:r.gH4().sB(0,1)
x=7
break
case 8:x=9
return A.b(r.gH4().lg(0,0),$async$vs)
case 9:case 7:x=10
return A.b(q,$async$vs)
case 10:x=11
return A.b(A.bj(),$async$vs)
case 11:p=f
n=r.d
m=n.c
if(m==null)m="geral"
o="flashcards_pos_"+m+"_"+C.c.a3(n.guq(),"|")
if(r.c==null){s=[1]
x=4
break}r.l(new B.c7Y(r,d,k))
r.gqe().sB(0,0)
r.gH4().sB(0,0)
n=r.a.f
if(n!=null){m=r.w
l=r.x
n.$4(m+l,m,l,r.as)}n=r.as?0:r.r
x=12
return A.b(p.aP("Int",o,n),$async$vs)
case 12:if(!r.as&&r.c!=null)r.a14()
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.c7Z(r))
x=s.pop()
break
case 5:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$vs,w)},
R1(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p
var $async$R1=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.ax||r.c==null){x=1
break}r.ax=!0
u=3
p=r.c
p.toString
x=6
return A.b(A.lU(null,null,!0,null,new B.c7V(),p,null,!0,y.y),$async$R1)
case 6:q=e
if(J.A(q,!0)&&r.c!=null){p=r.c
p.toString
A.ad(p,!1).bY()}s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
r.ax=!1
x=s.pop()
break
case 5:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$R1,w)},
aj9(){var x=this,w=null,v=A.d(""+x.w+" compreendidos e "+x.x+" para revisar",w,w,w,w,w,C.cd,C.I,w,w)
return A.bn(!0,w,A.a([D.bvl,C.K,D.ekf,C.M,v,C.bq,A.cp(A.d(x.a.d==null?"Nova sess\xe3o":"Refazer flashcards",w,w,w,w,w,w,w,w,w),w,x.gael(),w),C.z,A.fr(C.o0,w,new B.c8_(x),w)],y.p),w,w,w,w,w,C.B,!1)},
aAU(d,e,f){var x=F.vc(d.d)
return A.dk(new B.c7R(this,e,E.dVU(I.GK(e?d.c:d.b)),d,x,x,f))},
ajB(){var x,w,v,u,t,s=this,r=null,q=s.gn3()
q.toString
x=B.eMt(q)
w=A.Z(A.d(""+(s.r+1)+" de "+J.aq(s.e)+" \xb7 "+s.w+" compreendidos \xb7 "+s.x+" revisar",r,r,r,r,r,C.cd,r,r,r),1)
v=s.f.k(0,q.a)?M.hN:A1.jh
u=q.d
t=y.p
v=A.M(A.a([w,A.b5(r,r,r,r,A.al(v,F.vc(u),r,r,r,r),r,r,new B.c88(s,q),r,r,r,"Favoritar cart\xe3o",r)],t),C.j,r,C.d,C.e,0,r,r)
w=s.ay
w=w<=0?0:C.l.U((s.w+s.x)/w,0,1)
u=F.vc(u)
return A.x(A.a([v,A.fm(C.a0,A.p(99),u,D.fa5,6,r,r,w,r),C.K,A.Z(A.dk(new B.c89(s,q,x)),1),C.K,A.dm(s.gqe(),new B.c8a(s),r,r)],t),C.j,r,C.d,C.e,0,C.i)},
bgd(d){var x=null,w=d?this.gbGi():new B.c7K(this),v=this.gn3()
return A.M(A.a([new A.dL(w,"Fechar e voltar",D.f4L),C.U,D.b7e,A.al(S.ji,F.vc(v==null?x:v.d),x,x,x,x)],y.p),C.j,x,C.d,C.e,0,x,x)},
A(d){var x,w=this,v=null,u=!w.z&&w.ch==null&&w.Q&&J.cf(w.e)&&!w.as&&w.gn3()!=null
if(w.Q)x=(w.as||w.gn3()==null)&&J.cf(w.e)
else x=!1
return A.bvE(!u,A.by(v,C.L,A.ch(!1,A.aR(new A.b4(D.aHT,A.dk(new B.c8c(w,x,u)),v),v,v,v),C.W,!0),v,v,D.f67),new B.c8d(w,u),y.K)}}
B.aoK.prototype={
bg(){this.bU()
this.bT()
this.fU()},
p(){var x=this,w=x.bQ$
if(w!=null)w.W(0,x.gfL())
x.bQ$=null
x.a5()}}
var z=a.updateTypes(["a9<~>()","~()","hU(D)"])
B.dHu.prototype={
$1(d){var x,w,v={}
v.a=I.GK(d).toLowerCase()
A_.mA.aU(0,new B.dHv(v))
x=C.b.cI(v.a,A.R("^(exemplo|base legal|dica|efeito)\\s*:\\s*",!0,!1,!1,!1),"")
v.a=x
v=A.R("[^a-z0-9 ]",!0,!1,!1,!1)
v=A.a6(x,v," ")
w=A.R("\\s+",!0,!1,!1,!1)
return C.b.q(A.a6(v,w," "))},
$S:7}
B.dHv.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=A.a6(w,d,e)},
$S:31}
B.dHt.prototype={
$1(d){var x=this.a
return d===x||C.b.k(d,x)||C.b.k(x,d)},
$S:1}
B.c8e.prototype={
$1(d){return this.a.rJ()},
$S:5}
B.c8f.prototype={
$1(d){this.a.aH7()},
$S:5}
B.c8g.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a14()},
$S:5}
B.c7W.prototype={
$0(){var x=0,w=A.l(y.P),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$$0=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
o=s.a
n=o.CW
r=n==null?o.CW=A.pe():n
x=6
return A.b(r.hf(0.55),$async$$0)
case 6:x=7
return A.b(r.My("assets/audio/swoosh.mp3"),$async$$0)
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
$S:28}
B.c8b.prototype={
$0(){var x=this.a
return x.y=!x.y},
$S:0}
B.c7H.prototype={
$0(){var x=this.a
return x.fr=x.fr+this.b.d.a},
$S:0}
B.c7I.prototype={
$0(){return this.a.fr=0},
$S:0}
B.c7J.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c7L.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.c7M.prototype={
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
B.c7N.prototype={
$0(){var x=this.a
x.z=!0
x.ch=null
x.as=!1},
$S:0}
B.c7O.prototype={
$0(){var x,w=this.a,v=w.e=this.b,u=J.P(v)
w.ay=u.gD(v)
x=this.c
w.r=x>0&&x<u.gD(v)?x:0
w.y=!1
w.x=w.w=0
w.Q=!0
w.z=!1},
$S:0}
B.c7P.prototype={
$0(){var x=this.a
x.ch="N\xe3o consegui carregar os flashcards agora. Pode ser a conex\xe3o, toque em tentar de novo."
x.z=!1
x.Q=!0},
$S:0}
B.c7S.prototype={
$0(){var x,w=this.a,v=A.cl(w.f,y.N)
w.f=v
x=this.b.a
if(!v.H(0,x))w.f.E(0,x)},
$S:0}
B.c7X.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c7Y.prototype={
$0(){var x,w,v=this.a
if(this.b==="compreendido")++v.w
else{++v.x
w=A.G(v.e,y.f)
x=w
J.be(x,this.c)
v.e=x}x=++v.r
v.y=!1
v.fr=0
v.as=x>=J.aq(v.e)},
$S:0}
B.c7Z.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c7V.prototype={
$1(d){var x=null
return O.nC(A.a([A.dr(D.axi,D.f97,x,x,new B.c7T(d),x,x),A.cp(Q.AQ,D.f9Z,new B.c7U(d),x)],y.p),x,D.enU,D.f5J,x,D.ea2)},
$S:z+2}
B.c7T.prototype={
$0(){return A.ad(this.a,!1).aH(!0)},
$S:0}
B.c7U.prototype={
$0(){return A.ad(this.a,!1).aH(!1)},
$S:0}
B.c8_.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x,!1).d8()},
$S:0}
B.c7R.prototype={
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
k=A.aI(n,C.x,0.82)
k.toString
j=A.aI(n,D.aUc,0.88)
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
h=A.a([new A.bw(0,C.ap,i.j(0.3),C.GU,30),new A.bw(0,C.ap,C.C.j(0.42),C.rD,24)],y.V)
g=A.cZ(0,new A.dI(A.Nb(x<430?66:96,!0,i,a4,!1,!1),a4),a4,0,0,0)
m=A.bd(a4,A.r(a4,a4,C.h,a4,a4,new A.u(a4,a4,a4,A.p(999),a4,new A.aY(C.a8,C.aB,C.Q,A.a([C.J,i.j(0.85),C.J],m),a4,a4),C.k),a4,2,a4,a4,a4,a4,a4,a4),a4,a4,u,u,0,a4)
i=w?14:18
f=y.p
e=A.a([],f)
if(!t){d=B.b_r(q).a[0]
a0=B.b_r(q).a[1]
a1=B.b_r(q).a[2]
a2=B.b_r(q).a[3]
C.c.v(e,A.a([E.e6w("flashcard-tema-topico-frente",n,B.b_r(q).a[4],d,a1,a0,a2),C.bJ],f))}e.push(A.Z(A.dk(new B.c7Q(a5,a3.a,t,n,r,a3.r)),1))
return A.r(a4,new A.aN(C.V,a4,C.a_,C.v,A.a([g,m,new A.B(new A.O(u,u,u,i),A.x(e,C.j,a4,C.d,C.e,0,C.i),a4)],f),a4),C.a1,a4,a4,new A.u(a4,a4,j,k,h,new A.aY(C.aO,C.b2,C.Q,l,a4,a4),C.k),a4,1/0,new A.z(q.a+"-"+p,y.O),a4,a4,a4,a4,1/0)},
$S:229}
B.c7Q.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=y.p,j=A.a([],k),i=m.c,h=m.e,g=m.a
if(i){x=A.aI(m.d,D.aRF,0.85)
w=A.p(18)
v=A.ah(C.f.j(0.18),1)
j.push(A.r(l,new G.jv(A.d(h,D.f6Z,l,l,l,l,A.ae(l,l,C.f.j(0.97),l,l,l,l,l,l,l,l,g.a,l,l,C.q,l,1.45,!0,l,l,l,l,l,l,l,l),C.lJ,l,l),l),C.h,l,l,new A.u(x,l,v,w,l,l,C.k),l,l,D.f4E,l,C.fr,l,l,1/0))}else j.push(new G.jv(A.d(h,D.f56,l,l,l,l,A.ae(l,l,C.f.j(0.96),l,l,l,l,l,l,l,l,g.a,l,l,C.q,l,1.45,!0,l,l,l,l,l,l,l,l),C.I,l,l),l))
if(i&&m.f.length!==0){k=A.a([C.a6],k)
for(i=m.f,h=y.R,g=y.O,x=m.d,u=0;u<i.length;++u){t=E.dVU(I.GK(i[u]))
s=C.b.cb(t,":")
r=s>0&&s<=14
w=A.aI(x,C.C,0.82)
v=new A.ap(16,16)
q=new A.as(x.j(0.55),1,C.D,-1)
p=C.f.j(0.92)
o=A.a([],h)
if(r){n=C.b.Z(t,0,s+1)
o.push(new A.bm(n,l,l,C.a3,l,l,l,l,l,l,new A.t(!0,x,l,l,l,l,l,C.q,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)))}n=r?C.b.az(t,s+1):t
o.push(new A.bm(n,l,l,C.a3,l,l,l,l,l,l,l))
p=new A.bm(l,o,l,C.a3,l,l,l,l,l,l,new A.t(!0,p,l,l,l,l,l,C.q,l,l,l,l,1.45,l,l,l,l,l,l,l,l,l,l,l,l,l))
k.push(A.r(l,new G.jv(new A.wn(p,C.lJ,l,!0,C.e1,A.oN(C.aR,1),l,l,l,C.bN,l,C.cl,l,l,A.FU(p,A.oN(C.aR,1)),l),l),C.h,l,l,new A.u(w,l,new A.bq(q,q,q,q),new A.ay(v,v,v,v),l,l,C.k),l,l,new A.z("flashcard-extra-fundo-cinza-"+u,g),C.bm,Z.Mx,l,l,1/0))}C.c.v(j,k)}return A.dJ(new A.b4(new A.az(e.b,1/0,e.d,1/0),A.x(j,C.j,l,C.al,C.e,0,C.i),l),l,C.H,l,l,R.Wb,l,!1,C.B)},
$S:220}
B.c88.prototype={
$0(){return this.a.IJ(this.b)},
$S:0}
B.c89.prototype={
$2(d,e){var x=this.a
return A.dm(new A.tp(A.a([x.gqe(),x.gH4(),x.gOM()],y.U)),new B.c87(x,e.b,this.b,this.c),null,D.fbd)},
$S:228}
B.c87.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.a,f=g.gqe().x
f===$&&A.f()
x=f*3.141592653589793
f=g.gOM().x
f===$&&A.f()
w=C.l.U(f,0,1)
v=C.qy.ar(0,w)
f=g.gH4().x
f===$&&A.f()
u=C.hJ.ar(0,f)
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
l=A.iN()
k=l.a
k.$flags&2&&A.bM(k)
k[11]=0.0012
l.aVN(x)
k=i.d
if(x>1.5707963267948966){j=A.iN()
j.aVN(3.141592653589793)
j=A.Lb(C.w,g.aAU(n,!0,k),h,h,j,!0)
k=j}else k=g.aAU(n,!1,k)
return A.fC(A.hG(A.mH(q/s*0.05-o*0.02*r,A.hQ(C.w,A.cL(h,A.Lb(C.w,k,h,new A.z("flip-"+n.a+"-"+m,y.O),l,!0),C.H,!1,D.faz,h,h,new B.c81(g),h,new B.c82(g,s),h,new B.c83(g,s),h,h,h,h,h,h,h,h,h,h,h,h,h,h,g.gbSG(),h,h,h,h,h,h,h,h,h,h,!1,C.aJ),h,(0.96+0.04*v)*(1-0.035*Math.abs(f)),h,h)),new A.v(q,16*r-8*t)),h,p)},
$S:120}
B.c83.prototype={
$1(d){return this.a.bd7(d,this.b)},
$S:38}
B.c82.prototype={
$1(d){return this.a.bd8(d,this.b)},
$S:47}
B.c81.prototype={
$0(){var x,w=this.a
w.fy=!1
if(w.c!=null)w.l(new B.c80(w))
if(!w.y){x=w.c
x=!(x!=null&&A.ab(x,C.aw,y.w).w.ax)}else x=!1
if(x){w=w.gqe()
w.z=C.dT
w.jB(0,C.kj,C.jI)}},
$S:0}
B.c80.prototype={
$0(){return this.a.fr=0},
$S:0}
B.c8a.prototype={
$2(d,e){var x,w,v,u=null,t=this.a
if(t.y){x=t.gqe().x
x===$&&A.f()
w=x>0.55}else w=!1
if(w){x=t.y&&!t.at?new B.c84(t):u
v=C.cR.j(0.55)
v=A.Z(K.d_(N.iK,D.f8e,D.b9r,x,A.bP(D.aVg,D.aXk,C.b5,u,u,C.cR,u,D.atr,u,u,new A.bh(A.p(16),C.A),new A.as(v,1,C.D,-1),u,u)),1)
t=t.y&&!t.at?new B.c85(t):u
t=new A.h5(A.M(A.a([v,C.U,A.Z(K.d_(P.p5,D.fbf,D.b9o,t,A.bP(C.ei,C.m0,C.b5,u,u,C.f,u,D.atr,u,u,new A.bh(A.p(16),C.A),u,u,u)),1)],y.p),C.j,u,C.d,C.e,0,u,u),D.f48)}else t=D.dOb
return new A.hn(t,C.hL,u,C.aC,C.hJ,new B.c86(),A.jD(),u)},
$S:578}
B.c86.prototype={
$2(d,e){var x=y.L
return new A.e6(e,!1,A.hP(d,new A.b1(e,new A.aZ(D.dde,C.N,x),x.i("b1<bu.T>")),null,!0),null)},
$S:86}
B.c84.prototype={
$0(){return this.a.vs("revisar")},
$S:0}
B.c85.prototype={
$0(){return this.a.vs("compreendido")},
$S:0}
B.c7K.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x,!1).d8()},
$S:0}
B.c8d.prototype={
$2(d,e){if(!d&&this.b)this.a.R1()},
$S:250}
B.c8c.prototype={
$2(d,e){var x,w,v=this,u=e.b<380,t=u?14:16,s=v.b,r=s?48:8,q=u?14:16,p=y.p,o=A.a([],p)
if(!s)C.c.v(o,A.a([v.a.bgd(v.c),C.z],p))
if(v.c)s=v.a.ajB()
else{s=v.a
if(s.z||!s.Q)s=T.fE
else{p=s.ch
if(p!=null)s=E.dz4(p,s.gael())
else if(J.bE(s.e)){p=s.d
x=p.y
if(x!=null&&p.z!=null){w=p.Q
x=w==null?x:w
x="0 flashcards encontrados para o artigo "+A.n(p.z)+" de "+x+". Nada de outro artigo entrou nesta sess\xe3o."
p=x}else p="Nenhum flashcard encontrado."
s=E.dz4(p,s.gael())}else s=s.aj9()}}o.push(A.Z(s,1))
return new A.B(new A.O(t,r,q,16),A.x(o,C.j,null,C.d,C.e,0,C.i),null)},
$S:520};(function aliases(){var x=B.aoK.prototype
x.b5D=x.p})();(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.ah_.prototype,"gbSG","bSH",1)
x(w,"gael","rJ",0)
x(w,"gbGi","R1",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.c0,[B.dHu,B.dHt,B.c8e,B.c8f,B.c8g,B.c7V,B.c83,B.c82])
w(A.cK,[B.dHv,B.c7R,B.c7Q,B.c89,B.c87,B.c8a,B.c86,B.c8d,B.c8c])
v(B.qs,A.Q)
v(B.adj,A.X)
v(B.aoK,A.a7)
v(B.ah_,B.aoK)
w(A.ck,[B.c7W,B.c8b,B.c7H,B.c7I,B.c7J,B.c7L,B.c7M,B.c7N,B.c7O,B.c7P,B.c7S,B.c7X,B.c7Y,B.c7Z,B.c7T,B.c7U,B.c8_,B.c88,B.c81,B.c80,B.c84,B.c85,B.c7K])
x(B.aoK,A.iq)})()
A.bF(b.typeUniverse,JSON.parse('{"adj":{"X":[],"m":[]},"ah_":{"a7":["adj"]}}'))
var y=(function rtii(){var x=A.K
return{f:x("or"),V:x("q<bw>"),W:x("q<F>"),R:x("q<fM>"),s:x("q<c>"),p:x("q<m>"),U:x("q<b6?>"),w:x("d5"),P:x("bH"),K:x("Q"),N:x("c"),L:x("aZ<v>"),O:x("z<c>"),y:x("C"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aHT=new A.az(0,920,0,1/0)
D.aRF=new A.F(1,0.3333333333333333,0.34509803921568627,0.37254901960784315,C.p)
D.aUc=new A.F(1,0.13725490196078433,0.1450980392156863,0.1607843137254902,C.p)
D.aVg=new A.F(1,0.22745098039215686,0.12549019607843137,0.15294117647058825,C.p)
D.aXk=new A.F(1,0.16470588235294117,0.11372549019607843,0.12941176470588237,C.p)
D.eab=new A.E("Flashcards",null,C.iY,null,null,null,C.y,null,1,null,null)
D.ekG=new A.E("Sess\xe3o de revis\xe3o",null,C.hV,null,null,null,C.y,null,1,null,null)
D.c13=x([D.eab,D.ekG],y.p)
D.aXU=new A.e9(C.B,C.d,C.e,C.n,null,C.i,null,0,D.c13,null)
D.b7e=new A.aO(1,C.P,D.aXU,null)
D.b8U=new B.qs("todos",null,null,null,C.t,C.t,50,!0,C.t,null,null,null)
D.ecE=new A.E("Compreendi",null,null,null,null,null,null,null,null,null,null)
D.b9o=new A.kt(C.aN,C.w,C.h,D.ecE,null)
D.ehg=new A.E("Revisar",null,null,null,null,null,null,null,null,null,null)
D.b9r=new A.kt(C.aN,C.w,C.h,D.ehg,null)
D.bvl=new A.a4(Y.hO,64,H.C8,null,null,null)
D.dde=new A.v(0,0.35)
D.atr=new A.ao(1/0,54)
D.fc6=new A.z("flashcard-botoes-ocultos",y.O)
D.dOb=new A.ac(null,54,null,D.fc6)
D.ea2=new A.E("Quer sair da sess\xe3o?",null,null,null,null,null,null,null,null,null,null)
D.axi=new A.E("Sair",null,null,null,null,null,null,null,null,null,null)
D.ekf=new A.E("Sess\xe3o conclu\xedda",null,H.av9,C.I,null,null,null,null,null,null,null)
D.enU=new A.E("Os cards j\xe1 respondidos ficam salvos na sua conta. Voc\xea pode continuar de onde parou.",null,null,null,null,null,null,null,null,null,null)
D.f48=new A.z("flashcard-botoes-verso",y.O)
D.f4E=new A.z("flashcard-resposta-fundo-cinza",y.O)
D.f4L=new A.z("flashcards-fechar-voltar",y.O)
D.f56=new A.z("flashcard-pergunta-peso-normal",y.O)
D.f5J=new A.z("flashcards-confirmar-saida",y.O)
D.f67=new A.z("flashcards-sessao-sem-painel",y.O)
D.f6Z=new A.z("flashcard-resposta-peso-normal",y.O)
D.f8e=new A.z("flashcard-revisar",y.O)
D.f97=new A.z("flashcards-sair-sessao",y.O)
D.f9Z=new A.z("flashcards-continuar-sessao",y.O)
D.fa5=new A.z("flashcards-barra-progresso-sessao",y.O)
D.faz=new A.z("flashcard-cartao",y.O)
D.fbd=new A.z("flashcard-troca-animada",y.O)
D.fbf=new A.z("flashcard-compreendido",y.O)})()};
(a=>{a["kHFGuAvGgk327Ib9tdyvGTBSZqs="]=a.current})($__dart_deferred_initializers__);