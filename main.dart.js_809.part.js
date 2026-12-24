((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,R,S,I,K,L,T,U,V,W,M,X,Y,N,O,P,B={
enZ(d,e,f,g,h,i,j,k,l,m,n,o,p){return new B.qq(k,m,d,n,o,f,l,g,p,i,e,h)},
b_k(d){var x,w,v,u,t,s,r,q,p,o,n=E.cr(d.w),m=E.cr(d.z),l=E.cr(d.as)
if(l.length===0){x=A.V("(C\xf3digo Penal|C\xf3digo Civil|C\xf3digo de Processo Civil|C\xf3digo de Processo Penal|Constitui\xe7\xe3o Federal|CLT|C\xf3digo Tribut\xe1rio Nacional|C\xf3digo de Defesa do Consumidor|C\xf3digo de Tr\xe2nsito Brasileiro|Estatuto[^,;]*)",!1,!1,!1,!1).bp(n)
if(x!=null){w=x.b[1]
w.toString
l=w}}if(l.length===0&&m.length!==0&&E.cr(d.ay).toLowerCase()==="conceitual"&&C.b.k(E.cr(d.d).toLowerCase(),"penal"))l="C\xf3digo Penal"
if(l.length===0){w=d.d
if(E.cr(w).length!==0)w.toString
else w=E.cr(d.e)
v=d.f
if(E.cr(v).length!==0)v.toString
else v=E.cr(d.e)
return new A.dS(["TEMA",w,"T\xd3PICO",v,null])}if(m.length===0){x=A.V("art(?:igo)?\\.?\\s*([0-9]+[A-Za-z\\-]*)",!1,!1,!1,!1).bp(n)
if(x!=null){w=x.b[1]
w.toString
u=w}else u=m}else u=m
w=d.e
t=E.cr(d.at)+" "+n+" "+E.cr(d.f)+" "+E.cr(w)
s=A.V("(\xa7\\s*[0-9]+[\xbao]?|par\xe1grafo \xfanico)",!1,!1,!1,!1).bp(t)
r=A.V("inciso\\s+([IVXLCDM]+)",!1,!1,!1,!1).bp(t)
q=A.V('al\xednea\\s+["\u201c]?([a-z])',!1,!1,!1,!1).bp(t)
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
w=v?E.cr(w):"Art. "+u
return new A.dS(["LEI",l,o,w,p==null?null:new A.X("PARTE",p)])},
eKI(d){var x,w,v,u,t,s=new B.dG_(),r=s.$1(d.c),q=y.s,p=A.a([],q),o=A.a([],q)
q=A.a([],q)
x=d.r
if(E.cr(x).length!==0)q.push("Exemplo: "+A.n(x))
x=d.w
if(E.cr(x).length!==0)q.push("Base legal: "+A.n(x))
x=d.x
if(E.cr(x).length!==0)q.push("Dica: "+A.n(x))
x=d.y
if(E.cr(x).length!==0){x.toString
q.push(x)}x=q.length
w=0
for(;w<q.length;q.length===x||(0,A.I)(q),++w){v=q[w]
u=s.$1(v)
if(u.length===0)continue
if(!A.dp(r,u,0))t=A.dp(u,r,0)
else t=!0
if(t)continue
if(C.c.aP(p,new B.dFZ(u)))continue
p.push(u)
o.push(v)}return o},
dQE(d,e,f,g){return new B.adf(f,g,e,d,null)},
qq:function qq(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
dG_:function dG_(){},
dG0:function dG0(d){this.a=d},
dFZ:function dFZ(d){this.a=d},
adf:function adf(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
agY:function agY(d,e,f,g,h){var _=this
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
_.bO$=h
_.c=_.a=null},
c7R:function c7R(d){this.a=d},
c7S:function c7S(d){this.a=d},
c7A:function c7A(d){this.a=d},
c7O:function c7O(d){this.a=d},
c7m:function c7m(d,e){this.a=d
this.b=e},
c7n:function c7n(d){this.a=d},
c7o:function c7o(d){this.a=d},
c7p:function c7p(d,e){this.a=d
this.b=e},
c7q:function c7q(d){this.a=d},
c7r:function c7r(d){this.a=d},
c7s:function c7s(d,e,f){this.a=d
this.b=e
this.c=f},
c7t:function c7t(d){this.a=d},
c7w:function c7w(d,e){this.a=d
this.b=e},
c7B:function c7B(d){this.a=d},
c7C:function c7C(d,e,f){this.a=d
this.b=e
this.c=f},
c7D:function c7D(d){this.a=d},
c7z:function c7z(){},
c7x:function c7x(d){this.a=d},
c7y:function c7y(d){this.a=d},
c7E:function c7E(d){this.a=d},
c7v:function c7v(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
c7u:function c7u(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
c7K:function c7K(d,e){this.a=d
this.b=e},
c7L:function c7L(d,e,f){this.a=d
this.b=e
this.c=f},
c7J:function c7J(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c7I:function c7I(d,e){this.a=d
this.b=e},
c7H:function c7H(d,e){this.a=d
this.b=e},
c7G:function c7G(d){this.a=d},
c7F:function c7F(d){this.a=d},
c7M:function c7M(d){this.a=d},
c7N:function c7N(d){this.a=d},
c7Q:function c7Q(d){this.a=d},
c7P:function c7P(d){this.a=d},
aoK:function aoK(){},
aEf:function aEf(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bLb:function bLb(d){this.a=d},
eyk(d){return new A.nN(d)},
e5p(d,e,f){return new B.aiO(d,f,!0,null,null,e,A.a([],y.d),$.ay())},
esQ(d,e,f,g,h,i){var x=null,w=A.bJ(),v=x
switch(0){case 0:v=new A.G9(250)
break}w=new B.abk(h,d,x,e,g,i,v,C.kG,f,w,0,x,x,new A.cL(),A.bJ())
w.bj()
w.aug(d,e,x,C.Xi,x,x,f,g,i,C.kG,x)
return w},
a9H:function a9H(d,e,f){this.r=d
this.w=e
this.a=f},
a9I:function a9I(d){var _=this
_.d=d
_.c=_.a=_.f=_.e=null},
bqv:function bqv(){},
bqw:function bqw(d,e){this.a=d
this.b=e},
a1v:function a1v(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x){var _=this
_.to=d
_.dx=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.CW=u
_.cx=v
_.cy=w
_.a=x},
aM9:function aM9(d,e,f){this.f=d
this.b=e
this.a=f},
ck5:function ck5(d,e,f,g,h,i,j,k,l){var _=this
_.r=d
_.w=e
_.x=f
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k
_.f=l},
ck0:function ck0(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=_.e=$
_.r=h
_.w=null},
ck3:function ck3(d,e){this.a=d
this.b=e},
ck1:function ck1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ck4:function ck4(){},
ck2:function ck2(d){this.a=d},
aiO:function aiO(d,e,f,g,h,i,j,k){var _=this
_.as=d
_.a=e
_.b=f
_.c=g
_.d=h
_.e=i
_.f=j
_.Y$=0
_.a1$=k
_.aY$=_.b7$=0},
ck_:function ck_(d){this.a=d},
iY:function iY(d,e,f,g,h,i,j){var _=this
_.k3=d
_.k4=null
_.r=e
_.w=f
_.x=g
_.y=h
_.Q=_.z=null
_.as=0
_.ax=_.at=null
_.ay=!1
_.ch=!0
_.CW=!1
_.cx=null
_.cy=!1
_.dx=_.db=null
_.dy=i
_.fr=null
_.Y$=0
_.a1$=j
_.aY$=_.b7$=0},
aiN:function aiN(d,e){this.a=d
this.b=e},
cjY:function cjY(d,e,f){var _=this
_.r=d
_.c=$
_.d=e
_.a=f
_.b=!1},
cjZ:function cjZ(d,e,f,g){var _=this
_.r=d
_.w=e
_.c=$
_.d=f
_.a=g
_.b=!1},
aDg:function aDg(d){var _=this
_.Y$=0
_.a1$=d
_.aY$=_.b7$=0},
ayD:function ayD(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.ch=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.Q=j
_.as=k
_.at=l
_.c=m
_.a=n},
abk:function abk(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
_.anD=d
_.dm=e
_.fp=f
_.j4=_.hD=$
_.lk=!1
_.I=g
_.a9=h
_.ad=i
_.ap=j
_.ao=null
_.aA=k
_.aI=l
_.aT=m
_.dr$=n
_.aF$=o
_.dF$=p
_.dy=q
_.b=_.fy=null
_.c=0
_.y=_.d=null
_.z=!0
_.Q=null
_.as=!1
_.at=null
_.ay=$
_.ch=r
_.CW=!1
_.cx=$
_.cy=!0
_.db=!1
_.dx=$}},D,E,G,Q,Z,A_,A0,A1,A2,F,H,A3,A4,A5,A6,A7
J=c[1]
A=c[0]
C=c[2]
R=c[261]
S=c[502]
I=c[443]
K=c[251]
L=c[279]
T=c[272]
U=c[244]
V=c[832]
W=c[453]
M=c[241]
X=c[210]
Y=c[886]
N=c[233]
O=c[649]
P=c[277]
B=a.updateHolder(c[78],B)
D=c[1022]
E=c[194]
G=c[985]
Q=c[232]
Z=c[212]
A_=c[218]
A0=c[225]
A1=c[224]
A2=c[363]
F=c[184]
H=c[203]
A3=c[352]
A4=c[818]
A5=c[395]
A6=c[498]
A7=c[503]
B.qq.prototype={
galC(){return this.y!=null&&this.z!=null},
guu(){var x=this.e
if(!(x.length!==0)){x=this.d
x=x==null?C.r:A.a([x],y.s)}return x}}
B.adf.prototype={
K(){return new B.agY(D.b9z,G.PI,A.au(y.N),null,null)}}
B.agY.prototype={
gCD(){this.a.toString
return new E.JM()},
gv8(){var x,w=this,v=w.db
if(v===$){x=A.cs(null,C.jA,null,1,null,w)
w.db!==$&&A.bb()
w.db=x
v=x}return v},
gHa(){var x,w=this,v=w.dx
if(v===$){x=A.cs(null,C.hY,null,1,null,w)
w.dx!==$&&A.bb()
w.dx=x
v=x}return v},
gOU(){var x,w=this,v=w.dy
if(v===$){x=A.cs(null,A6.l3,null,1,1,w)
w.dy!==$&&A.bb()
w.dy=x
v=x}return v},
a2(){var x,w=this
w.a7()
w.GU()
x=w.a
w.d=x.e
x=x.d
if(x!=null){w.e=x
w.ay=x.length
w.Q=!0}else $.aJ.p1$.push(new B.c7R(w))
w.a.toString
$.aJ.p1$.push(new B.c7S(w))},
p(){var x,w=this
w.gv8().p()
w.gHa().p()
w.gOU().p()
x=w.CW
if((x==null?null:x.p())==null)A.dC(null,y.H)
w.b5G()},
aHb(){var x,w=this
w.a.toString
x=w.cy
if(x)return A.dC(null,y.H)
x=w.cx
return x==null?w.cx=new B.c7A(w).$0():x},
Jp(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$Jp=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.a.toString
u=4
x=7
return A.b(s.aHb(),$async$Jp)
case 7:r=s.CW
if(!s.cy||r==null){x=1
break}x=8
return A.b(r.fV(0,C.a1),$async$Jp)
case 8:r.e5(0)
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.a2(n)
p=A.am(n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Jp,w)},
bSo(){var x,w,v=this
if(v.at)return
A.uf()
v.Jp()
x=v.y?0:1
v.l(new B.c7O(v))
w=v.c
if(w!=null&&A.ac(w,C.aB,y.w).w.ax)v.gv8().sB(0,x)
else{w=v.gv8()
w.z=C.dR
w.jE(x,C.k7,C.jA)}},
bd1(d,e){var x,w,v=this
if(v.at||e<=0)return
if(v.y){v.fy=!0
v.l(new B.c7m(v,d))}else{x=v.gv8()
x.b_(0)
w=x.x
w===$&&A.f()
x.sB(0,C.l.U(w+Math.abs(d.d.a)/e,0,1))}},
bd2(d,e){var x,w,v,u,t,s,r,q=this
if(q.at)return
x=d.d
if(x==null)x=0
if(q.fy){q.fy=!1
w=q.fr
v=Math.abs(w)>e*0.28
u=Math.abs(x)>650
if(v||u)q.vx((v?w<0:x<0)?"compreendido":"revisar")
else q.l(new B.c7n(q))
return}w=q.gv8()
t=w.x
t===$&&A.f()
s=t>0.42||Math.abs(x)>650
if(s&&!q.y){A.uf()
q.Jp()
q.l(new B.c7o(q))}r=s?1:0
t=q.c
if(t!=null&&A.ac(t,C.aB,y.w).w.ax)w.sB(0,r)
else{w.z=C.dR
w.jE(r,C.k7,C.jA)}},
GU(){var x=0,w=A.l(y.H),v=this,u,t,s,r,q
var $async$GU=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=E
x=2
return A.b(Z.GC("flashcard"),$async$GU)
case 2:s=e
r=J
x=3
return A.b(Q.mP("flashcards_favoritos_v1",null,null),$async$GU)
case 3:r=r.tM(e)
q=J
x=4
return A.b(Q.mP("flashcards_favoritos_excluidos_v1",null,null),$async$GU)
case 4:u=t.dUD(s,r,q.tM(e))
if(v.c!=null)v.l(new B.c7p(v,u))
return A.j(null,w)}})
return A.k($async$GU,w)},
rN(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$rN=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.a.d!=null){s.l(new B.c7q(s))
n=s.a.f
if(n!=null)n.$4(0,0,0,!1)
x=1
break}s.l(new B.c7r(s))
u=4
x=7
return A.b(s.gCD().Ei(s.d),$async$rN)
case 7:r=e
x=8
return A.b(A.bl(),$async$rN)
case 8:q=e
n=s.d
m=n.c
if(m==null)m="geral"
p="flashcards_pos_"+m+"_"+C.c.a3(n.guu(),"|")
l=A.ew(J.w(q.a,p))
o=l==null?0:l
if(s.c==null){x=1
break}s.l(new B.c7s(s,r,o))
u=2
x=6
break
case 4:u=3
j=t.pop()
if(s.c!=null)s.l(new B.c7t(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$rN,w)},
gn7(){var x=this
return J.bG(x.e)||x.r>=J.aq(x.e)?null:J.w(x.e,x.r)},
IQ(d){return this.boX(d)},
boX(d){var x=0,w=A.l(y.H),v=this,u
var $async$IQ=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:v.l(new B.c7w(v,d))
u=v.f
u=A.G(u,A.N(u).c)
x=2
return A.b(A0.zs("flashcards_favoritos_v1",u,null,null),$async$IQ)
case 2:u=d.a
x=3
return A.b(A1.Mt("flashcards_favoritos_excluidos_v1",u,!v.f.k(0,u)),$async$IQ)
case 3:x=4
return A.b(A_.Mr("flashcard",u,v.f.k(0,u)),$async$IQ)
case 4:return A.j(null,w)}})
return A.k($async$IQ,w)},
vx(d){return this.bK7(d)},
bK7(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k
var $async$vx=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:k=r.gn7()
if(k==null||r.at){x=1
break}A.uf()
r.fx=d==="compreendido"?-1:1
r.l(new B.c7B(r))
u=3
q=r.gCD().rh(k,d)
n=r.c
x=n!=null&&A.ac(n,C.aB,y.w).w.ax?6:8
break
case 6:r.gHa().sB(0,1)
x=7
break
case 8:x=9
return A.b(r.gHa().ll(0,0),$async$vx)
case 9:case 7:x=10
return A.b(q,$async$vx)
case 10:x=11
return A.b(A.bl(),$async$vx)
case 11:p=f
n=r.d
m=n.c
if(m==null)m="geral"
o="flashcards_pos_"+m+"_"+C.c.a3(n.guu(),"|")
if(r.c==null){s=[1]
x=4
break}r.l(new B.c7C(r,d,k))
r.gv8().sB(0,0)
r.gHa().sB(0,0)
n=r.a.f
if(n!=null){m=r.w
l=r.x
n.$4(m+l,m,l,r.as)}n=r.as?0:r.r
x=12
return A.b(p.aQ("Int",o,n),$async$vx)
case 12:if(!r.as&&r.c!=null){n=r.c
if(n!=null&&A.ac(n,C.aB,y.w).w.ax)r.gOU().sB(0,1)
else r.gOU().ll(0,0)}s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.c7D(r))
x=s.pop()
break
case 5:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$vx,w)},
R4(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p
var $async$R4=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.ax||r.c==null){x=1
break}r.ax=!0
u=3
p=r.c
p.toString
x=6
return A.b(A.lU(null,null,!0,null,new B.c7z(),p,null,!0,y.y),$async$R4)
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
return A.k($async$R4,w)},
aj8(){var x=this,w=null,v=A.d(""+x.w+" compreendidos e "+x.x+" para revisar",w,w,w,w,w,C.ca,C.I,w,w)
return A.bo(!0,w,A.a([D.bvZ,C.L,D.elU,C.N,v,C.bn,A.ct(A.d(x.a.d==null?"Nova sess\xe3o":"Refazer flashcards",w,w,w,w,w,w,w,w,w),w,x.gael(),w),C.y,A.fy(C.nT,w,new B.c7E(x),w)],y.p),w,w,w,w,w,C.A,!1)},
aAZ(d,e,f){var x=F.vd(d.d)
return A.dq(new B.c7v(E.dUe(H.GD(e?d.c:d.b)),d,e,x,x,f))},
a3u(){var x,w,v,u,t,s,r,q=this,p=null,o=q.gn7()
o.toString
x=B.eKI(o)
w=A.a0(A.d(""+(q.r+1)+" de "+J.aq(q.e)+" \xb7 "+q.w+" compreendidos \xb7 "+q.x+" revisar",p,p,p,p,p,C.ca,p,p,p),1)
v=q.f.k(0,o.a)?S.hA:A7.ja
u=o.d
t=y.p
v=A.M(A.a([w,A.b6(p,p,p,p,A.ak(v,F.vd(u),p,p,p,p),p,p,new B.c7K(q,o),p,p,p,"Favoritar cart\xe3o",p)],t),C.j,p,C.d,C.e,0,p,p)
w=q.ay
w=w<=0?0:C.l.U((q.w+q.x)/w,0,1)
u=F.vd(u)
w=A.fq(C.a6,A.r(99),u,D.fbz,6,p,p,w,p)
o=A.a0(A.dq(new B.c7L(q,o,x)),1)
u=q.y&&!q.at?new B.c7M(q):p
s=C.cO.j(0.55)
s=A.a0(K.d1(T.iA,D.f9K,D.eiR,u,A.bU(D.aW2,D.aY2,C.b8,p,p,C.cO,p,D.atG,p,p,new A.bf(A.r(16),C.z),new A.as(s,1,C.C,-1),p,p)),1)
u=q.y&&!q.at?new B.c7N(q):p
r=I.j3.j(0.55)
return A.x(A.a([v,w,C.L,o,C.L,A.M(A.a([s,C.W,A.a0(K.d1(V.oX,D.fcI,D.eeE,u,A.bU(D.aXN,D.aSZ,C.b8,p,p,I.j3,p,D.atG,p,p,new A.bf(A.r(16),C.z),new A.as(r,1,C.C,-1),p,p)),1)],t),C.j,p,C.d,C.e,0,p,p)],t),C.j,p,C.d,C.e,0,C.i)},
A(d){var x,w,v,u,t=this,s=null
if(!t.z&&t.ch==null&&t.Q&&J.ch(t.e)&&!t.as&&t.gn7()!=null)return A.dQ_(!1,A.by(s,C.M,A.cg(!1,A.aS(new A.b7(D.aIG,A.dq(new B.c7P(t)),s),s,s,s),C.X,!0),s,s,s),new B.c7Q(t),y.K)
x=A.aA(d).bXW(C.M)
if(t.z)w=P.fh
else{w=t.ch
if(w!=null)w=E.dxJ(w,t.gael())
else if(!t.Q)w=P.fh
else if(J.bG(t.e)){w=t.d
v=w.y
if(v!=null&&w.z!=null){u=w.Q
v=u==null?v:u
v="0 flashcards encontrados para o artigo "+A.n(w.z)+" de "+v+". Nada de outro artigo entrou nesta sess\xe3o."
w=v}else w="Nenhum flashcard encontrado."
w=E.dxJ(w,t.gael())}else w=t.as||t.gn7()==null?t.aj8():t.a3u()}return new A.BQ(x,new B.aEf("Flashcards",O.iy,w,s),s)}}
B.aoK.prototype={
bf(){this.bU()
this.bT()
this.fX()},
p(){var x=this,w=x.bO$
if(w!=null)w.W(0,x.gfN())
x.bO$=null
x.a5()}}
B.aEf.prototype={
A(d){var x=null
return A.by(x,x,A.cg(!1,new B.a9H(new B.bLb(this),new A.B(C.af,this.e,x),x),C.X,!0),x,x,x)},
gaq(){return this.c}}
B.a9H.prototype={
K(){return new B.a9I(new B.aDg($.ay()))},
c27(d,e){return this.r.$2(d,e)}}
B.a9I.prototype={
a2(){var x,w=this
w.a7()
w.a.toString
x=new B.ck0(w,null,w.gbtA(),!1,C.ls)
x.e=B.e5p(x,"outer",0)
x.f=B.e5p(x,"inner",0)
w.e=x},
bb(){this.bR()
var x=this.e
x.toString
this.a.toString
x.b=null
x.aWD()},
b4(d){this.bh(d)
this.a.toString},
p(){var x=this,w=x.e,v=w.w
if(v!=null)v.p()
w.w=null
v=w.e
v===$&&A.f()
v.p()
w=w.f
w===$&&A.f()
w.p()
x.e=null
w=x.d
w.a1$=$.ay()
w.Y$=0
x.a5()},
btB(){var x,w=this
if(w.c==null)return
x=w.e.gaSi()
if(w.f!==x)w.l(new B.bqv())},
A(d){this.a.toString
return new B.aM9(this,new A.e5(new B.bqw(this,C.kW),null),null)}}
B.a1v.prototype={
aOF(d,e,f,g){var x=null
return new B.ayD(this.to,f,x,0,e,x,x,C.kG,this.cx,g,x)}}
B.aM9.prototype={
dw(d){return this.f!==d.f}}
B.ck5.prototype={}
B.ck0.prototype={
gcG(){var x=this.e
x===$&&A.f()
x=x.f
if(x.length===0)return null
x=new A.d_(x,A.a_(x).i("d_<1,iY>"))
return x.gd_(x)},
gbVl(){var x=this.gcG()
if(x==null)return!0
return x.ay&&Math.max(x.gjS()-x.geD(),0)===0},
gaSi(){var x,w,v,u=this.f
u===$&&A.f()
u=u.f
x=A.a_(u).i("d_<1,iY>")
u=new A.d_(u,x)
u=new A.b0(u,u.gD(0),x.i("b0<aU.E>"))
x=x.i("aU.E")
while(u.t()){w=u.d
if(w==null)w=x.a(w)
v=w.z
if(!(v!=null&&w.Q!=null)||w.at==null)continue
else{w=w.at
w.toString
if(w>v)return!0}}return!1},
Ap(d){var x,w,v,u,t,s=this
if(s.r===d)return
s.r=d
s.gcG().aQu(d)
x=s.f
x===$&&A.f()
x=x.f
w=A.a_(x).i("d_<1,iY>")
x=new A.d_(x,w)
x=new A.b0(x,x.gD(0),w.i("b0<aU.E>"))
w=w.i("aU.E")
while(x.t()){v=x.d
if(v==null)v=w.a(v)
u=v.nq()
v=v.w.Q
t=$.aJ.aR$.x.h(0,v)
t.toString
v=$.aJ.aR$.x.h(0,v)
if(v!=null){v=v.b
if(v!=null)v.i2(new A.ae4(d,u,t,0))}}},
JR(d,e){var x,w,v,u,t,s=this
s.gcG().iw(d)
x=d.gov()
w=s.f
w===$&&A.f()
w=w.f
v=A.a_(w).i("d_<1,iY>")
w=new A.d_(w,v)
w=new A.b0(w,w.gD(0),v.i("b0<aU.E>"))
v=v.i("aU.E")
while(w.t()){u=w.d
if(u==null)u=v.a(u)
t=e.$1(u)
u.iw(t)
x=x&&t.gov()}w=s.w
if(w!=null)w.p()
s.w=null
if(!x)s.Ap(C.ls)},
gha(){return this.gcG().w.a.c},
jB(d){this.JR(this.amM(d),new B.ck3(this,d))},
amM(d){var x,w,v,u,t,s,r,q=this,p=null
if(d!==0){x=q.f
x===$&&A.f()
x=x.f
w=A.a_(x).i("d_<1,iY>")
x=new A.d_(x,w)
x=new A.b0(x,x.gD(0),w.i("b0<aU.E>"))
w=w.i("aU.E")
v=d>0
while(x.t()){u=x.d
t=u==null?w.a(u):u
if(p!=null)if(v){u=p.at
u.toString
s=t.at
s.toString
if(u<s)continue}else{u=p.at
u.toString
s=t.at
s.toString
if(u>s)continue}p=t}}if(p==null){x=q.gcG()
x.toString
w=q.gcG().r
v=q.gcG()
v.toString
return x.amJ(w.qT(v,d),D.aAn)}r=q.aCa(p,d)
x=q.gcG()
x.toString
return x.aPX(q.gcG().r.qT(r,d),r,D.fmZ)},
amL(d,e){return d.amJ(d.r.qT(this.aCa(d,e),e),D.fn_)},
aCa(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=d.at
l.toString
x=d.z
x.toString
w=0
v=0
if(l===x){l=m.gcG().at
l.toString
x=m.gcG().z
x.toString
u=m.gcG().Q
u.toString
t=A.az(l,x,u)
u=m.gcG().z
u.toString
x=m.gcG().Q
x.toString
s=x
r=u}else{l=m.gcG()
x=l.at
x.toString
u=l.z
u.toString
if(!(x<u)){q=l.Q
q.toString
q=x>q}else q=!0
if(q){q=l.Q
q.toString
l.at=A.az(x,u,q)}l=d.at
l.toString
x=d.z
x.toString
u=l-x
if(l<x){l=m.gcG().z
l.toString
t=u+l}else{l=m.gcG().Q
l.toString
t=u+l}l=e>0
if(l){x=d.at
x.toString
u=d.z
u.toString
u=x>u
x=u}else x=!1
if(x){l=m.gcG().Q
l.toString
x=m.gcG().at
x.toString
v=l-x
s=t+v
x=m.gcG().at
x.toString
w=x-t
r=t}else{x=e<0
if(x){u=d.at
u.toString
q=d.z
q.toString
q=u<q
u=q}else u=!1
if(u){l=m.gcG().at
l.toString
x=m.gcG().z
x.toString
v=l-x
r=t-v
x=m.gcG().at
x.toString
w=x-t
s=t}else{if(l){l=m.gcG().z
l.toString
x=m.gcG().at
x.toString
v=l-x}else if(x){l=m.gcG().at
l.toString
x=m.gcG().Q
x.toString
u=m.gcG().z
u.toString
v=l-(x-u)}l=m.gcG().z
l.toString
x=m.gcG().Q
x.toString
s=x+v
r=l}}}l=m.gcG().z
l.toString
x=m.gcG().Q
x.toString
u=d.Q
u.toString
q=d.z
q.toString
p=m.gcG().ax
p.toString
o=m.gcG().w.a.c
n=m.gcG().w.f
n===$&&A.f()
return new B.ck5(r,s,w,l,x+u-q+v,t,p,o,n)},
aWp(d,e){var x,w,v=this
if(e===v.gcG()){x=v.gcG().z
x.toString
w=v.gcG().Q
w.toString
return A.az(d,x,w)}x=e.z
x.toString
if(d<x){w=v.gcG().z
w.toString
return d-x+w}w=v.gcG().Q
w.toString
return d-x+w},
Vr(d,e){var x,w,v=this
if(e===v.gcG()){x=v.gcG().z
x.toString
w=v.gcG().Q
w.toString
return A.az(d,x,w)}x=v.gcG().z
x.toString
if(d<x){x=v.gcG().z
x.toString
w=e.z
w.toString
return d-x+w}x=v.gcG().Q
x.toString
if(d>x){x=v.gcG().Q
x.toString
w=e.z
w.toString
return d-x+w}x=e.z
x.toString
return x},
aWu(){var x,w,v,u
if(!this.gcG().ay)return
x=this.f
x===$&&A.f()
x=x.f
w=A.a_(x).i("d_<1,iY>")
x=new A.d_(x,w)
x=new A.b0(x,x.gD(0),w.i("b0<aU.E>"))
w=w.i("aU.E")
v=!1
while(x.t()){u=x.d
if(u==null)u=w.a(u)
if(!u.ay)return
v=v||u.r.q3(u)}x=this.gcG()
w=x.w
w.asm(x.r.q3(x)||v)},
ec(d,e,f){return this.bUc(d,e,f)},
bUc(d,e,f){var x=0,w=A.l(y.H),v=this,u,t,s,r
var $async$ec=A.h(function(g,h){if(g===1)return A.i(h,w)
for(;;)switch(x){case 0:r=v.gcG()
r.toString
u=v.gcG()
u.toString
t=r.aPZ(v.Vr(d,u),f,e)
u=t.c
u===$&&A.f()
s=A.a([u.a],y.M)
v.JR(t,new B.ck1(v,d,f,e,s))
x=2
return A.b(A.ez(s,!1,y.H),$async$ec)
case 2:return A.j(null,w)}})
return A.k($async$ec,w)},
eP(d){var x,w,v=this,u=v.gcG()
u.toString
v.JR(new A.nN(u),B.ebF())
u=v.gcG()
u.toString
x=v.gcG()
x.toString
u.aTH(v.Vr(d,x))
u=v.f
u===$&&A.f()
u=u.f
x=A.a_(u).i("d_<1,iY>")
u=new A.d_(u,x)
u=new A.b0(u,u.gD(0),x.i("b0<aU.E>"))
x=x.i("aU.E")
while(u.t()){w=u.d
if(w==null)w=x.a(w)
w.aTH(v.Vr(d,w))}v.jB(0)},
A5(d){var x,w,v,u,t,s,r,q,p=this
if(d===0){p.jB(0)
return}x=p.gcG()
x.toString
p.JR(new A.nN(x),B.ebF())
p.Ap(d<0?C.zq:C.zr)
p.gcG().dy.sB(0,!0)
p.gcG().U3()
x=p.f
x===$&&A.f()
x=x.f
w=A.a_(x).i("d_<1,iY>")
x=new A.d_(x,w)
x=new A.b0(x,x.gD(0),w.i("b0<aU.E>"))
w=w.i("aU.E")
while(x.t()){v=x.d
if(v==null)v=w.a(v)
v.dy.sB(0,!0)
u=v.fr
u.toString
t=v.nq()
v=v.w
u.ane(t,$.aJ.aR$.x.h(0,v.Q))}x=p.f.f
if(new A.d_(x,A.a_(x).i("d_<1,iY>")).gD(0)===0)p.gcG().JK(d)
else if(d>0){for(x=p.f.f,w=A.a_(x).i("d_<1,iY>"),x=new A.d_(x,w),x=new A.b0(x,x.gD(0),w.i("b0<aU.E>")),w=w.i("aU.E"),s=d;x.t();){v=x.d
if(v==null)v=w.a(v)
u=v.at
u.toString
if(u<0)s=Math.max(s,v.JK(d))}if(s!==0){r=p.gcG().JK(s)
if(r!==0)for(x=p.f.f,w=A.a_(x).i("d_<1,iY>"),x=new A.d_(x,w),x=new A.b0(x,x.gD(0),w.i("b0<aU.E>")),w=w.i("aU.E");x.t();){v=x.d;(v==null?w.a(v):v).JK(r)}}}else{for(x=p.f.f,w=A.a_(x).i("d_<1,iY>"),x=new A.d_(x,w),x=new A.b0(x,x.gD(0),w.i("b0<aU.E>")),w=w.i("aU.E"),s=0;x.t();){v=x.d
s=Math.min(s,(v==null?w.a(v):v).JK(d))}if(s!==0)p.gcG().JK(s)}p.gcG().U1()
for(x=p.f.f,w=A.a_(x).i("d_<1,iY>"),x=new A.d_(x,w),x=new A.b0(x,x.gD(0),w.i("b0<aU.E>")),w=w.i("aU.E");x.t();){v=x.d
if(v==null)v=w.a(v)
u=v.fr
u.toString
t=v.nq()
q=v.w
q=$.aJ.aR$.x.h(0,q.Q)
q.toString
u.and(t,q)
v.abp()
if(v.x)v.Xd()}p.jB(0)},
Er(d){var x=this.gcG()
x.toString
this.JR(new A.Ow(d,x),new B.ck4())
return this},
T(d){this.jB(0)},
E0(d,e){var x=this,w=A.e1V(null,x,d,null,e),v=x.gcG()
v.toString
x.JR(new A.NP(w,v),new B.ck2(w))
return x.w=w},
SZ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.Ap(d>0?C.zq:C.zr)
x=l.f
x===$&&A.f()
x=x.f
if(new A.d_(x,A.a_(x).i("d_<1,iY>")).gD(0)===0)l.gcG().alB(d)
else if(d<0){for(x=l.f.f,w=A.a_(x).i("d_<1,iY>"),x=new A.d_(x,w),x=new A.b0(x,x.gD(0),w.i("b0<aU.E>")),w=w.i("aU.E"),v=d;x.t();){u=x.d
if(u==null)u=w.a(u)
t=u.at
t.toString
if(t<0)v=Math.max(v,u.a54(d))}if(Math.abs(v)>1e-10){s=l.gcG().a54(v)
if(s!==0)for(x=l.f.f,w=A.a_(x).i("d_<1,iY>"),x=new A.d_(x,w),x=new A.b0(x,x.gD(0),w.i("b0<aU.E>")),w=w.i("aU.E");x.t();){u=x.d;(u==null?w.a(u):u).alB(s)}}}else if(d!==0){r=A.a([],y.n)
x=l.f.f
x=new A.d_(x,A.a_(x).i("d_<1,iY>"))
q=x.bm(x)
for(x=q.length,v=0,p=0;p<q.length;q.length===x||(0,A.I)(q),++p){o=q[p].a54(d)
v=Math.max(v,o)
r.push(o)}if(v!==0)v-=l.gcG().a54(v)
for(n=0;n<q.length;++n){m=r[n]-v
if(m>0)q[n].alB(m)}}},
aWD(){var x,w=this.gcG()
if(w!=null){x=this.a.c
x.toString
x=A.Ym(x)
w.asB(x)}},
n(d){var x,w=this.e
w===$&&A.f()
w=w.n(0)
x=this.f
x===$&&A.f()
return"_NestedScrollCoordinator(outer="+w+"; inner="+x.n(0)+")"}}
B.aiO.prototype={
Kc(d,e,f){var x=this.e,w=$.ay()
w=new B.iY(this.as,d,e,!0,x,new A.eg(!1,w),w)
w.G9(e,x,!0,f,d)
if(w.at==null)w.at=this.a
if(w.fr==null)w.X7()
w.Xd()
return w},
ba(d){var x,w=this
w.atV(d)
x=w.as
x.aWD()
x.aWu()
d.af(0,w.gaJb())
w.ajp()},
qV(d,e){y.F.a(e)
e.asB(null)
e.W(0,this.gaJb())
this.atW(0,e)
this.ajp()},
ajp(){$.eA.p1$.push(new B.ck_(this))}}
B.iY.prototype={
asB(d){var x=this,w=x.k4
if(w!=null)w.qV(0,x)
x.k4=d
if(d!=null)d.ba(x)},
gha(){return this.w.a.c},
tu(d){this.atZ(d)
this.fr.a=this},
aan(){if(this.k3.gbVl())this.b3i()},
a54(d){var x,w,v,u,t,s,r,q,p=this
if(d<0)x=-1/0
else{w=p.z
w.toString
v=p.at
v.toString
x=Math.min(w,v)}if(d>0)u=1/0
else{w=p.at
w.toString
if(w<0)u=0
else{v=p.Q
v.toString
w=Math.max(v,w)
u=w}}w=p.at
w.toString
t=A.az(w-d,x,u)
if(t-w===0)return d
s=t-p.r.Do(p,t)
r=s-w
if(r!==0){p.Ej(s)
p.DT(r)}q=d+r
if(Math.abs(q)<1e-10)return 0
return q},
alB(d){var x,w,v,u,t=this,s=t.at
s.toString
x=t.r
w=s-x.a57(t,d)
if(Math.abs(s-w)<1e-10)return 0
v=x.Do(t,w)
u=w-v
if(u!==s){t.Ej(u)
t.DT(u-s)}if(v!==0){t.aQq(v)
return v}return 0},
JK(d){var x,w,v,u,t,s,r=this
if(d>0)x=-1/0
else{w=r.z
w.toString
v=r.at
v.toString
x=Math.min(w,v)}if(d<0)u=1/0
else{w=r.Q
w.toString
v=r.at
v.toString
u=Math.max(w,v)}w=r.at
w.toString
t=A.az(w+d,x,u)
s=t-w
if(s===0)return d
r.Ej(t)
r.DT(s)
return d-s},
gar_(){return this.k3.r},
aPZ(d,e,f){var x=this.at
x.toString
return A.dZt(this,f,e,x,d,this.w)},
X7(){this.iw(new A.nN(this))
this.k3.Ap(C.ls)},
jB(d){var x=this
x.iw(x.amJ(d!==0||x.gEV()?x.r.qT(x,d):null,D.aAn))},
aPX(d,e,f){var x,w,v=this
if(d==null)return new A.nN(v)
switch(f.a){case 0:if(e.r===e.w)return new A.nN(v)
x=v.gmY()
w=new B.cjZ(v.k3,e,x,v)
w.aco(v,d,v.w,x)
return w
case 1:x=v.gmY()
w=new B.cjY(v.k3,x,v)
w.aco(v,d,v.w,x)
return w
case 2:return A.dXS(v,d,v.w,v.gmY())}},
amJ(d,e){return this.aPX(d,null,e)},
ec(d,e,f){var x=this.k3
return x.ec(x.aWp(d,this),e,f)},
eP(d){var x=this.k3
return x.eP(x.aWp(d,this))},
A5(d){return this.k3.A5(d)},
aTH(d){var x,w=this,v=w.at
v.toString
if(v!==d){w.Ej(d)
w.U3()
x=w.at
x.toString
w.DT(x-v)
w.U1()}},
tx(){this.au0()
this.k3.aWu()},
Er(d){return this.k3.Er(d)},
E0(d,e){return this.k3.E0(d,e)}}
B.aiN.prototype={
R(){return"_NestedBallisticScrollActivityMode."+this.b}}
B.cjY.prototype={
gjN(){return y.F.a(A.qU.prototype.gjN.call(this))},
aak(){var x,w=this,v=y.F,u=v.a(A.qU.prototype.gjN.call(w))
v=v.a(A.qU.prototype.gjN.call(w))
x=w.c
x===$&&A.f()
u.iw(w.r.amL(v,x.giW()))},
tx(){var x,w=this,v=y.F,u=v.a(A.qU.prototype.gjN.call(w))
v=v.a(A.qU.prototype.gjN.call(w))
x=w.c
x===$&&A.f()
u.iw(w.r.amL(v,x.giW()))},
a55(d){return this.at5(this.r.Vr(d,y.F.a(A.qU.prototype.gjN.call(this))))}}
B.cjZ.prototype={
gjN(){return y.F.a(A.qU.prototype.gjN.call(this))},
aak(){var x=y.F.a(A.qU.prototype.gjN.call(this)),w=this.c
w===$&&A.f()
x.iw(this.r.amM(w.giW()))},
tx(){var x=y.F.a(A.qU.prototype.gjN.call(this)),w=this.c
w===$&&A.f()
x.iw(this.r.amM(w.giW()))},
a55(d){var x,w,v=this,u=v.c
u===$&&A.f()
if(u.giW()>0){u=v.w
if(d<u.r)return!0
x=u.w
w=d>x
if(w)d=x}else if(v.c.giW()<0){u=v.w
if(d>u.w)return!0
x=u.r
w=d<x
if(w)d=x}else{u=v.w
d=A.az(d,u.r,u.w)
w=!0}v.at5(d+u.x)
return!w},
n(d){var x=this.w
return"_NestedOuterBallisticScrollActivity("+A.n(x.r)+" .. "+A.n(x.w)+"; correcting by "+A.n(x.x)+")"}}
B.aDg.prototype={
n(d){switch(0){case 0:break}return"SliverOverlapAbsorberHandle(null, orphan)"}}
B.ayD.prototype={
bl(d){var x=this,w=x.e,v=A.aeg(d,w)
return B.esQ(x.r,w,x.at,v,x.ch,x.w)},
bB(d,e){var x=this,w=x.e
e.sha(w)
w=A.aeg(d,w)
e.samQ(w)
e.saNZ(x.r)
e.sf0(0,x.w)
e.sc0L(x.ch)
e.soe(x.at)}}
B.abk.prototype={
sc0L(d){if(this.anD===d)return
this.anD=d
d.am()},
av(){this.anD.am()
this.uO()}}
var z=a.updateTypes(["~()","a9<~>()","hV(D)","a1v(D)","qU(iY)","VY(iY)","Ow(iY)","NP(iY)","nN(iY)"])
B.dG_.prototype={
$1(d){var x,w,v={}
v.a=H.GD(d).toLowerCase()
A5.mr.aU(0,new B.dG0(v))
x=C.b.cI(v.a,A.V("^(exemplo|base legal|dica|efeito)\\s*:\\s*",!0,!1,!1,!1),"")
v.a=x
v=A.V("[^a-z0-9 ]",!0,!1,!1,!1)
v=A.a7(x,v," ")
w=A.V("\\s+",!0,!1,!1,!1)
return C.b.q(A.a7(v,w," "))},
$S:7}
B.dG0.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=A.a7(w,d,e)},
$S:30}
B.dFZ.prototype={
$1(d){var x=this.a
return d===x||C.b.k(d,x)||C.b.k(x,d)},
$S:1}
B.c7R.prototype={
$1(d){return this.a.rN()},
$S:5}
B.c7S.prototype={
$1(d){this.a.aHb()},
$S:5}
B.c7A.prototype={
$0(){var x=0,w=A.l(y.P),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$$0=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
o=s.a
n=o.CW
r=n==null?o.CW=A.pa():n
x=6
return A.b(r.hi(0.55),$async$$0)
case 6:x=7
return A.b(r.MH("assets/audio/swoosh.mp3"),$async$$0)
case 7:o.cy=!0
t.push(5)
x=4
break
case 3:v=2
l=u.pop()
q=A.a2(l)
p=A.am(l)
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
B.c7O.prototype={
$0(){var x=this.a
return x.y=!x.y},
$S:0}
B.c7m.prototype={
$0(){var x=this.a
return x.fr=x.fr+this.b.d.a},
$S:0}
B.c7n.prototype={
$0(){return this.a.fr=0},
$S:0}
B.c7o.prototype={
$0(){return this.a.y=!0},
$S:0}
B.c7p.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.c7q.prototype={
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
B.c7r.prototype={
$0(){var x=this.a
x.z=!0
x.ch=null
x.as=!1},
$S:0}
B.c7s.prototype={
$0(){var x,w=this.a,v=w.e=this.b,u=J.P(v)
w.ay=u.gD(v)
x=this.c
w.r=x>0&&x<u.gD(v)?x:0
w.y=!1
w.x=w.w=0
w.Q=!0
w.z=!1},
$S:0}
B.c7t.prototype={
$0(){var x=this.a
x.ch="N\xe3o consegui carregar os flashcards agora. Pode ser a conex\xe3o, toque em tentar de novo."
x.z=!1
x.Q=!0},
$S:0}
B.c7w.prototype={
$0(){var x,w=this.a,v=A.cm(w.f,y.N)
w.f=v
x=this.b.a
if(!v.H(0,x))w.f.E(0,x)},
$S:0}
B.c7B.prototype={
$0(){return this.a.at=!0},
$S:0}
B.c7C.prototype={
$0(){var x,w,v=this.a
if(this.b==="compreendido")++v.w
else{++v.x
w=A.G(v.e,y.f)
x=w
J.bi(x,this.c)
v.e=x}x=++v.r
v.y=!1
v.fr=0
v.as=x>=J.aq(v.e)},
$S:0}
B.c7D.prototype={
$0(){return this.a.at=!1},
$S:0}
B.c7z.prototype={
$1(d){var x=null
return U.ny(A.a([A.dw(D.ay_,D.faC,x,x,new B.c7x(d),x,x),A.ct(W.AC,D.fbs,new B.c7y(d),x)],y.p),x,D.epE,D.f7j,x,D.ec1)},
$S:z+2}
B.c7x.prototype={
$0(){return A.ad(this.a,!1).aG(!0)},
$S:0}
B.c7y.prototype={
$0(){return A.ad(this.a,!1).aG(!1)},
$S:0}
B.c7E.prototype={
$0(){var x=this.a.c
x.toString
return A.ad(x,!1).dc()},
$S:0}
B.c7v.prototype={
$2(a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null,a5={},a6=a8.b
a6=isFinite(a6)?a6:360
x=a8.d
x=isFinite(x)?x:420
w=a6<380
v=a6>=720
if(w)u=18
else u=v?34:26
if(w)t=18
else t=v?23:20
a5.a=t
s=a3.a
r=s.length
if(r>180){t-=2
a5.a=t
q=t}else q=t
if((r>340?a5.a=q-2:q)<16)a5.a=16
r=a3.b
q=a3.c
p=q?"verso":"frente"
o=a3.d
n=y.W
if(q){m=A.aI(o,C.a6,0.72)
m.toString
l=A.aI(o,C.x,0.82)
l.toString
k=A.aI(o,D.aV2,0.88)
k.toString
k=A.a([m,l,k],n)
m=k}else{m=A.aI(o,C.B,0.38)
m.toString
l=A.aI(o,C.B,0.62)
l.toString
k=A.aI(o,C.B,0.8)
k.toString
k=A.a([m,l,k],n)
m=k}l=A.r(w?24:30)
k=A.ah(C.f.j(0.16),1)
j=a3.e
i=A.a([new A.bt(0,C.ar,j.j(0.3),C.Gw,30),new A.bt(0,C.ar,C.B.j(0.42),C.rw,24)],y.V)
h=A.cW(0,new A.dW(A.N4(x<430?66:96,!0,j,a4,!1,!1),a4),a4,0,0,0)
n=A.bh(a4,A.t(a4,a4,C.h,a4,a4,new A.u(a4,a4,a4,A.r(999),a4,new A.aZ(C.ab,C.aG,C.R,A.a([C.J,j.j(0.85),C.J],n),a4,a4),C.k),a4,2,a4,a4,a4,a4,a4,a4),a4,a4,u,u,0,a4)
g=w?14:18
f=y.p
e=A.a([],f)
if(!q){d=B.b_k(r).a[0]
a0=B.b_k(r).a[1]
a1=B.b_k(r).a[2]
a2=B.b_k(r).a[3]
C.c.v(e,A.a([E.e4Q("flashcard-tema-topico-frente",o,B.b_k(r).a[4],d,a1,a0,a2),L.bQ],f))}e.push(A.a0(A.dq(new B.c7u(a5,s,q,a3.f,j)),1))
return A.t(a4,new A.aN(C.V,a4,C.a0,C.t,A.a([h,n,new A.B(new A.O(u,u,u,g),A.x(e,C.j,a4,C.d,C.e,0,C.i),a4)],f),a4),C.a3,a4,a4,new A.u(a4,a4,k,l,i,new A.aZ(C.aP,C.b5,C.R,m,a4,a4),C.k),a4,1/0,new A.z(r.a+"-"+p,y.O),a4,a4,a4,a4,1/0)},
$S:210}
B.c7u.prototype={
$2(d,e){var x,w,v,u,t,s,r,q=this,p=null,o=q.c,n=o?"flashcard-resposta-peso-normal":"flashcard-pergunta-peso-normal",m=y.p
n=A.a([new N.kP(A.d(q.b,new A.z(n,y.O),p,p,p,p,A.af(p,p,C.f.j(0.96),p,p,p,p,p,p,p,p,q.a.a,p,p,C.S,p,1.45,!0,p,p,p,p,p,p,p,p),C.I,p,p),p)],m)
if(o&&q.d.length!==0){o=A.a([L.bQ],m)
for(m=q.d,x=m.length,w=q.e,v=0;v<m.length;m.length===x||(0,A.I)(m),++v){u=m[v]
t=C.f.j(0.045)
s=new A.ap(16,16)
r=new A.as(w.j(0.2),1,C.C,-1)
o.push(A.t(p,new N.kP(A.d(E.dUe(H.GD(u)),p,p,p,p,p,D.e2I,C.I,p,p),p),C.h,p,p,new A.u(t,p,new A.br(r,r,r,r),new A.aC(s,s,s,s),p,p,C.k),p,p,p,R.bt,A4.Mc,p,p,1/0))}C.c.v(n,o)}return A.dE(new A.b7(new A.aD(e.b,1/0,e.d,1/0),A.x(n,C.j,p,C.ap,C.e,0,C.i),p),p,C.D,p,p,Y.Wd,p,!1,C.A)},
$S:259}
B.c7K.prototype={
$0(){return this.a.IQ(this.b)},
$S:0}
B.c7L.prototype={
$2(d,e){var x=this.a
return A.dn(new A.tq(A.a([x.gv8(),x.gHa(),x.gOU()],y.U)),new B.c7J(x,e.b,this.b,this.c),null,D.fcG)},
$S:209}
B.c7J.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.a,i=j.gv8().x
i===$&&A.f()
x=i*3.141592653589793
i=j.gOU().x
i===$&&A.f()
w=C.qt.ar(0,i)
i=j.gHa().x
i===$&&A.f()
v=C.hV.ar(0,i)
i=j.fr
u=j.fx
t=l.b
s=1-w
r=i+u*t*1.08*v+-u*64*s
u=Math.sin(x)
i=C.l.U(1-v,0,1)
q=l.c
p=j.r
o=A.iQ()
n=o.a
n.$flags&2&&A.bM(n)
n[11]=0.0012
o.aVT(x)
n=l.d
if(x>1.5707963267948966){m=A.iQ()
m.aVT(3.141592653589793)
m=A.L5(C.v,j.aAZ(q,!0,n),k,k,m,!0)
n=m}else n=j.aAZ(q,!1,n)
return A.h1(A.hn(A.lj(r/t*0.05,A.hR(C.v,A.cN(k,A.L5(C.v,n,k,new A.z("flip-"+q.a+"-"+p,y.O),o,!0),C.D,!1,D.fc2,k,k,new B.c7G(j),k,new B.c7H(j,t),k,new B.c7I(j,t),k,k,k,k,k,k,k,k,k,k,k,k,k,k,j.gbSn(),k,k,k,k,k,k,k,k,k,k,!1,C.aL),k,(0.96+0.04*w)*(1-0.035*Math.abs(u)),k,k)),new A.v(r,10*s)),k,i)},
$S:113}
B.c7I.prototype={
$1(d){return this.a.bd1(d,this.b)},
$S:38}
B.c7H.prototype={
$1(d){return this.a.bd2(d,this.b)},
$S:47}
B.c7G.prototype={
$0(){var x,w=this.a
w.fy=!1
if(w.c!=null)w.l(new B.c7F(w))
if(!w.y){x=w.c
x=!(x!=null&&A.ac(x,C.aB,y.w).w.ax)}else x=!1
if(x){w=w.gv8()
w.z=C.dR
w.jE(0,C.k7,C.jA)}},
$S:0}
B.c7F.prototype={
$0(){return this.a.fr=0},
$S:0}
B.c7M.prototype={
$0(){return this.a.vx("revisar")},
$S:0}
B.c7N.prototype={
$0(){return this.a.vx("compreendido")},
$S:0}
B.c7Q.prototype={
$2(d,e){if(!d)this.a.R4()},
$S:316}
B.c7P.prototype={
$2(d,e){var x=null,w=e.b<380,v=w?14:16,u=w?14:16,t=this.a,s=t.gn7(),r=y.p
return new A.B(new A.O(v,8,u,16),A.x(A.a([A.M(A.a([new A.dK(t.gbG1(),"Fechar e voltar",D.f6o),C.W,D.b8E,A.ak(O.iy,F.vd(s==null?x:s.d),x,x,x,x)],r),C.j,x,C.d,C.e,0,x,x),C.y,A.a0(t.a3u(),1)],r),C.j,x,C.d,C.e,0,C.i),x)},
$S:523}
B.bLb.prototype={
$2(d,e){var x=this.a
return A.a([new M.da(A.e0W(x.d,!0,!0,x.c),null)],y.p)},
$S:1586}
B.bqv.prototype={
$0(){},
$S:0}
B.bqw.prototype={
$1(d){var x,w,v,u,t,s=null,r=this.a
r.f=r.e.gaSi()
r.a.toString
x=A.t3(d).K8(!1)
w=r.e
v=w.e
v===$&&A.f()
u=r.a
u.toString
w=w.f
w===$&&A.f()
t=r.f
t.toString
t=A.G(u.c27(d,t),y.l)
t.push(X.Qn(A.bw1(A.h_(C.aaS,y.Q),u.w,w),!0))
r.a.toString
return new B.a1v(r.d,t,C.A,!1,v,s,this.b,x,!1,s,0,s,s,s,C.kG,C.D,s,s,C.t,C.bC,s)},
$S:z+3}
B.ck3.prototype={
$1(d){return this.a.amL(d,this.b)},
$S:z+4}
B.ck1.prototype={
$1(d){var x=this,w=d.aPZ(x.a.Vr(x.b,d),x.c,x.d),v=w.c
v===$&&A.f()
x.e.push(v.a)
return w},
$S:z+5}
B.ck4.prototype={
$1(d){return new A.Ow(null,d)},
$S:z+6}
B.ck2.prototype={
$1(d){return new A.NP(this.a,d)},
$S:z+7}
B.ck_.prototype={
$1(d){this.a.as.c.$0()},
$S:5};(function aliases(){var x=B.aoK.prototype
x.b5G=x.p})();(function installTearOffs(){var x=a._instance_0u,w=a._static_1
var v
x(v=B.agY.prototype,"gbSn","bSo",0)
x(v,"gael","rN",1)
x(v,"gbG1","R4",1)
w(B,"ebF","eyk",8)
x(B.a9I.prototype,"gbtA","btB",0)
x(B.aiO.prototype,"gaJb","ajp",0)
x(B.abk.prototype,"gr6","av",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.Q,[B.qq,B.ck0])
w(A.bV,[B.dG_,B.dFZ,B.c7R,B.c7S,B.c7z,B.c7I,B.c7H,B.bqw,B.ck3,B.ck1,B.ck4,B.ck2,B.ck_])
w(A.cI,[B.dG0,B.c7v,B.c7u,B.c7L,B.c7J,B.c7Q,B.c7P,B.bLb])
w(A.Y,[B.adf,B.a9H])
w(A.a6,[B.aoK,B.a9I])
v(B.agY,B.aoK)
w(A.ci,[B.c7A,B.c7O,B.c7m,B.c7n,B.c7o,B.c7p,B.c7q,B.c7r,B.c7s,B.c7t,B.c7w,B.c7B,B.c7C,B.c7D,B.c7x,B.c7y,B.c7E,B.c7K,B.c7G,B.c7F,B.c7M,B.c7N,B.bqv])
v(B.aEf,A.Z)
v(B.a1v,M.D6)
v(B.aM9,A.cJ)
v(B.ck5,A.a7y)
v(B.aiO,A.e8)
v(B.iY,A.fO)
v(B.aiN,A.f6)
w(A.UN,[B.cjY,B.cjZ])
v(B.aDg,A.m0)
v(B.ayD,A.FL)
v(B.abk,A.PY)
x(B.aoK,A.ir)})()
A.bE(b.typeUniverse,JSON.parse('{"adf":{"Y":[],"m":[]},"agY":{"a6":["adf"]},"aEf":{"Z":[],"m":[]},"a9H":{"Y":[],"m":[]},"a1v":{"Z":[],"m":[]},"iY":{"fO":[],"lL":[],"b5":[]},"a9I":{"a6":["a9H"]},"aM9":{"cJ":[],"cO":[],"m":[]},"aiO":{"e8":[],"b5":[]},"aDg":{"b5":[]},"ayD":{"FL":[],"jw":[],"bX":[],"m":[]},"abk":{"PY":[],"tu":["nX"],"av":[],"bB":["fA","nX"],"YD":[],"aw":[],"c4":[],"bB.1":"nX","tu.0":"nX","bB.0":"fA"}}'))
var y=(function rtii(){var x=A.J
return{f:x("om"),V:x("q<bt>"),W:x("q<E>"),M:x("q<a9<~>>"),d:x("q<fO>"),s:x("q<c>"),p:x("q<m>"),n:x("q<T>"),U:x("q<b5?>"),w:x("d4"),P:x("bF"),K:x("Q"),N:x("c"),Q:x("oT"),O:x("z<c>"),l:x("m"),F:x("iY"),y:x("C"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aIG=new A.aD(0,920,0,1/0)
D.aSZ=new A.E(1,0.10588235294117647,0.14901960784313725,0.12549019607843137,C.p)
D.aV2=new A.E(1,0.13725490196078433,0.1450980392156863,0.1607843137254902,C.p)
D.aW2=new A.E(1,0.22745098039215686,0.12549019607843137,0.15294117647058825,C.p)
D.aXN=new A.E(1,0.11764705882352941,0.2,0.1568627450980392,C.p)
D.aY2=new A.E(1,0.16470588235294117,0.11372549019607843,0.12941176470588237,C.p)
D.eaw=new A.F("Flashcards",null,A3.Tt,null,null,null,C.w,null,1,null,null)
D.emj=new A.F("Sess\xe3o de revis\xe3o",null,C.hI,null,null,null,C.w,null,1,null,null)
D.cLo=x([D.eaw,D.emj],y.p)
D.aYz=new A.eb(C.A,C.d,C.e,C.n,null,C.i,null,0,D.cLo,null)
D.b8E=new A.aO(1,C.Q,D.aYz,null)
D.b9z=new B.qq("todos",null,null,null,C.r,C.r,50,!0,C.r,null,null,null)
D.bvZ=new A.a4(A2.hB,64,G.BO,null,null,null)
D.atG=new A.ao(1/0,54)
D.e2I=new A.o(!0,C.a4,null,null,null,null,null,C.S,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ec1=new A.F("Quer sair da sess\xe3o?",null,null,null,null,null,null,null,null,null,null)
D.eeE=new A.F("Compreendi",null,null,null,null,null,null,null,null,null,null)
D.eiR=new A.F("Revisar",null,null,null,null,null,null,null,null,null,null)
D.ay_=new A.F("Sair",null,null,null,null,null,null,null,null,null,null)
D.elU=new A.F("Sess\xe3o conclu\xedda",null,G.avt,C.I,null,null,null,null,null,null,null)
D.epE=new A.F("Os cards j\xe1 respondidos ficam salvos na sua conta. Voc\xea pode continuar de onde parou.",null,null,null,null,null,null,null,null,null,null)
D.f6o=new A.z("flashcards-fechar-voltar",y.O)
D.f7j=new A.z("flashcards-confirmar-saida",y.O)
D.f9K=new A.z("flashcard-revisar",y.O)
D.faC=new A.z("flashcards-sair-sessao",y.O)
D.fbs=new A.z("flashcards-continuar-sessao",y.O)
D.fbz=new A.z("flashcards-barra-progresso-sessao",y.O)
D.fc2=new A.z("flashcard-cartao",y.O)
D.fcG=new A.z("flashcard-troca-animada",y.O)
D.fcI=new A.z("flashcard-compreendido",y.O)
D.fmZ=new B.aiN(0,"outer")
D.fn_=new B.aiN(1,"inner")
D.aAn=new B.aiN(2,"independent")})()};
(a=>{a["KsimdQvbmXwJmk1LhgDPVej+Hws="]=a.current})($__dart_deferred_initializers__);