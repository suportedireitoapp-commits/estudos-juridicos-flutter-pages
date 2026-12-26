((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,M,N,K,O,P,Q,R,S,T,U,G,V,W,E,H,F,B={
b74(d){var x,w,v,u,t,s,r,q,p,o,n=E.cF(d.w),m=E.cF(d.z),l=E.cF(d.as)
if(l.length===0){x=A.U("(C\xf3digo Penal|C\xf3digo Civil|C\xf3digo de Processo Civil|C\xf3digo de Processo Penal|Constitui\xe7\xe3o Federal|CLT|C\xf3digo Tribut\xe1rio Nacional|C\xf3digo de Defesa do Consumidor|C\xf3digo de Tr\xe2nsito Brasileiro|Estatuto[^,;]*)",!1,!1,!1,!1).br(n)
if(x!=null){w=x.b[1]
w.toString
l=w}}if(l.length===0&&m.length!==0&&E.cF(d.ay).toLowerCase()==="conceitual"&&C.b.k(E.cF(d.d).toLowerCase(),"penal"))l="C\xf3digo Penal"
if(l.length===0){w=d.d
if(E.cF(w).length!==0)w.toString
else w=E.cF(d.e)
v=d.f
if(E.cF(v).length!==0)v.toString
else v=E.cF(d.e)
return new A.ea(["TEMA",w,"T\xd3PICO",v,null])}if(m.length===0){x=A.U("art(?:igo)?\\.?\\s*([0-9]+[A-Za-z\\-]*)",!1,!1,!1,!1).br(n)
if(x!=null){w=x.b[1]
w.toString
u=w}else u=m}else u=m
w=d.e
t=E.cF(d.at)+" "+n+" "+E.cF(d.f)+" "+E.cF(w)
s=A.U("(\xa7\\s*[0-9]+[\xbao]?|par\xe1grafo \xfanico)",!1,!1,!1,!1).br(t)
r=A.U("inciso\\s+([IVXLCDM]+)",!1,!1,!1,!1).br(t)
q=A.U('al\xednea\\s+["\u201c]?([a-z])',!1,!1,!1,!1).br(t)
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
w=v?E.cF(w):"Art. "+u
return new A.ea(["LEI",l,o,w,p==null?null:new A.W("PARTE",p)])},
f1X(d){var x,w,v,u,t,s=new B.dWB(),r=s.$1(d.c),q=y.s,p=A.a([],q),o=A.a([],q)
q=A.a([],q)
x=d.r
if(E.cF(x).length!==0)q.push("Exemplo: "+A.n(x))
x=d.w
if(E.cF(x).length!==0)q.push("Base legal: "+A.n(x))
x=d.x
if(E.cF(x).length!==0)q.push("Dica: "+A.n(x))
x=d.y
if(E.cF(x).length!==0){x.toString
q.push(x)}x=q.length
w=0
for(;w<q.length;q.length===x||(0,A.J)(q),++w){v=q[w]
u=s.$1(v)
if(u.length===0)continue
if(!A.dn(r,u,0))t=A.dn(u,r,0)
else t=!0
if(t)continue
if(C.c.aN(p,new B.dWA(u)))continue
p.push(u)
o.push(v)}return o},
eFy(d,e,f,g,h,i,j,k,l,m,n,o,p){return new B.r2(k,m,d,n,o,f,l,g,p,i,e,h)},
e6G(d,e,f,g){return new B.ag3(f,g,e,d,null)},
dWB:function dWB(){},
dWC:function dWC(d){this.a=d},
dWA:function dWA(d){this.a=d},
r2:function r2(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
ag3:function ag3(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ak5:function ak5(d,e,f,g,h){var _=this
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
_.eD$=g
_.bX$=h
_.c=_.a=null},
chB:function chB(d){this.a=d},
chC:function chC(d){this.a=d},
chD:function chD(d){this.a=d},
chi:function chi(d){this.a=d},
chy:function chy(d){this.a=d},
ch3:function ch3(d,e){this.a=d
this.b=e},
ch4:function ch4(d){this.a=d},
ch5:function ch5(d){this.a=d},
ch7:function ch7(d,e){this.a=d
this.b=e},
ch8:function ch8(d){this.a=d},
ch9:function ch9(d){this.a=d},
cha:function cha(d,e,f){this.a=d
this.b=e
this.c=f},
chb:function chb(d){this.a=d},
che:function che(d,e){this.a=d
this.b=e},
chj:function chj(d){this.a=d},
chk:function chk(d,e,f){this.a=d
this.b=e
this.c=f},
chl:function chl(d){this.a=d},
chh:function chh(){},
chf:function chf(d){this.a=d},
chg:function chg(d){this.a=d},
chm:function chm(d){this.a=d},
chd:function chd(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
chc:function chc(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
chv:function chv(d,e){this.a=d
this.b=e},
chw:function chw(d,e,f){this.a=d
this.b=e
this.c=f},
chu:function chu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
chq:function chq(d,e){this.a=d
this.b=e},
chp:function chp(d,e){this.a=d
this.b=e},
cho:function cho(d){this.a=d},
chn:function chn(d){this.a=d},
chx:function chx(d){this.a=d},
cht:function cht(){},
chr:function chr(d){this.a=d},
chs:function chs(d){this.a=d},
ch6:function ch6(d){this.a=d},
chA:function chA(d,e){this.a=d
this.b=e},
chz:function chz(d,e,f){this.a=d
this.b=e
this.c=f},
asq:function asq(){}},D,L,X,Y,Z,A_,A0,I,A1,A2
J=c[1]
A=c[0]
C=c[2]
M=c[290]
N=c[592]
K=c[310]
O=c[590]
P=c[593]
Q=c[504]
R=c[329]
S=c[901]
T=c[520]
U=c[972]
G=c[282]
V=c[565]
W=c[333]
E=c[239]
H=c[1076]
F=c[225]
B=a.updateHolder(c[77],B)
D=c[1105]
L=c[278]
X=c[259]
Y=c[264]
Z=c[269]
A_=c[268]
A0=c[421]
I=c[249]
A1=c[908]
A2=c[456]
B.r2.prototype={
ganX(){return this.y!=null&&this.z!=null},
guS(){var x=this.e
if(!(x.length!==0)){x=this.d
x=x==null?C.u:A.a([x],y.s)}return x}}
B.ag3.prototype={
J(){return new B.ak5(D.bci,H.G3,A.as(y.N),null,null)}}
B.ak5.prototype={
gDd(){this.a.toString
return new E.KT()},
gqz(){var x,w=this,v=w.db
if(v===$){x=A.bH(null,C.js,null,1,null,w)
w.db!==$&&A.aW()
w.db=x
v=x}return v},
gHJ(){var x,w=this,v=w.dx
if(v===$){x=A.bH(null,C.f2,null,1,null,w)
w.dx!==$&&A.aW()
w.dx=x
v=x}return v},
gPF(){var x,w=this,v=w.dy
if(v===$){x=A.bH(null,O.fQ,null,1,1,w)
w.dy!==$&&A.aW()
w.dy=x
v=x}return v},
a1(){var x,w=this
w.a7()
w.Hs()
x=w.a
w.d=x.e
x=x.d
if(x!=null){w.e=x
w.ay=x.length
w.Q=!0}else $.aM.p1$.push(new B.chB(w))
w.a.toString
$.aM.p1$.push(new B.chC(w))
if(w.a.d!=null)$.aM.p1$.push(new B.chD(w))},
m(){var x,w=this
w.gqz().m()
w.gHJ().m()
w.gPF().m()
x=w.CW
if((x==null?null:x.m())==null)A.dC(null,y.H)
w.b97()},
aJK(){var x,w=this
w.a.toString
x=w.cy
if(x)return A.dC(null,y.H)
x=w.cx
return x==null?w.cx=new B.chi(w).$0():x},
JZ(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n
var $async$JZ=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.a.toString
u=4
x=7
return A.b(s.aJK(),$async$JZ)
case 7:r=s.CW
if(!s.cy||r==null){x=1
break}x=8
return A.b(r.h_(0,C.Z),$async$JZ)
case 8:r.ej(0)
u=2
x=6
break
case 4:u=3
n=t.pop()
q=A.a3(n)
p=A.al(n)
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$JZ,w)},
bYn(){var x,w,v=this
if(v.at)return
A.uN()
v.JZ()
x=v.y?0:1
v.l(new B.chy(v))
w=v.c
if(w!=null&&A.ad(w,C.ak,y.w).w.ax)v.gqz().sB(0,x)
else{w=v.gqz()
w.z=C.dy
w.iJ(x,C.ff,C.js)}},
a2s(){var x=this.c
if(x!=null&&A.ad(x,C.ak,y.w).w.ax)this.gPF().sB(0,1)
else this.gPF().k8(0,0)},
bhD(d,e){var x,w,v=this
if(v.at||e<=0)return
if(v.y){v.fy=!0
v.l(new B.ch3(v,d))}else{x=v.gqz()
x.aR(0)
w=x.x
w===$&&A.e()
x.sB(0,C.k.K(w+Math.abs(d.d.a)/e,0,1))}},
bhE(d,e){var x,w,v,u,t,s,r,q=this
if(q.at)return
x=d.d
if(x==null)x=0
if(q.fy){q.fy=!1
w=q.fr
v=Math.abs(w)>e*0.28
u=Math.abs(x)>650
if(v||u)q.vW((v?w<0:x<0)?"compreendido":"revisar")
else q.l(new B.ch4(q))
return}w=q.gqz()
t=w.x
t===$&&A.e()
s=t>0.42||Math.abs(x)>650
if(s&&!q.y){A.uN()
q.JZ()
q.l(new B.ch5(q))}r=s?1:0
t=q.c
if(t!=null&&A.ad(t,C.ak,y.w).w.ax)w.sB(0,r)
else{w.z=C.dy
w.iJ(r,C.ff,C.js)}},
Hs(){var x=0,w=A.m(y.H),v=this,u,t,s,r,q
var $async$Hs=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:t=E
x=2
return A.b(X.HB("flashcard"),$async$Hs)
case 2:s=e
r=J
x=3
return A.b(L.nf("flashcards_favoritos_v1",null,null),$async$Hs)
case 3:r=r.uh(e)
q=J
x=4
return A.b(L.nf("flashcards_favoritos_excluidos_v1",null,null),$async$Hs)
case 4:u=t.eaO(s,r,q.uh(e))
if(v.c!=null)v.l(new B.ch7(v,u))
return A.k(null,w)}})
return A.l($async$Hs,w)},
ta(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$ta=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.a.d!=null){s.l(new B.ch8(s))
n=s.a.f
if(n!=null)n.$4(0,0,0,!1)
s.a2s()
x=1
break}s.l(new B.ch9(s))
u=4
x=7
return A.b(s.gDd().EY(s.d),$async$ta)
case 7:r=e
x=8
return A.b(A.bj(),$async$ta)
case 8:q=e
n=s.d
m=n.c
if(m==null)m="geral"
p="flashcards_pos_"+m+"_"+C.c.a5(n.guS(),"|")
l=A.eE(J.w(q.a,p))
o=l==null?0:l
if(s.c==null){x=1
break}s.l(new B.cha(s,r,o))
s.a2s()
u=2
x=6
break
case 4:u=3
j=t.pop()
if(s.c!=null)s.l(new B.chb(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$ta,w)},
gnl(){var x=this
return J.bG(x.e)||x.r>=J.aq(x.e)?null:J.w(x.e,x.r)},
Jn(d){return this.btM(d)},
btM(d){var x=0,w=A.m(y.H),v=this,u
var $async$Jn=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:v.l(new B.che(v,d))
u=v.f
u=A.I(u,A.N(u).c)
x=2
return A.b(Z.A7("flashcards_favoritos_v1",u,null,null),$async$Jn)
case 2:u=d.a
x=3
return A.b(A_.NA("flashcards_favoritos_excluidos_v1",u,!v.f.k(0,u)),$async$Jn)
case 3:x=4
return A.b(Y.Ny("flashcard",u,v.f.k(0,u)),$async$Jn)
case 4:return A.k(null,w)}})
return A.l($async$Jn,w)},
vW(d){return this.bPE(d)},
bPE(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k
var $async$vW=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:k=r.gnl()
if(k==null||r.at){x=1
break}A.uN()
r.fx=d==="compreendido"?-1:1
r.l(new B.chj(r))
u=3
q=r.gDd().rF(k,d)
n=r.c
x=n!=null&&A.ad(n,C.ak,y.w).w.ax?6:8
break
case 6:r.gHJ().sB(0,1)
x=7
break
case 8:x=9
return A.b(r.gHJ().k8(0,0),$async$vW)
case 9:case 7:x=10
return A.b(q,$async$vW)
case 10:x=11
return A.b(A.bj(),$async$vW)
case 11:p=f
n=r.d
m=n.c
if(m==null)m="geral"
o="flashcards_pos_"+m+"_"+C.c.a5(n.guS(),"|")
if(r.c==null){s=[1]
x=4
break}r.l(new B.chk(r,d,k))
r.gqz().sB(0,0)
r.gHJ().sB(0,0)
n=r.a.f
if(n!=null){m=r.w
l=r.x
n.$4(m+l,m,l,r.as)}n=r.as?0:r.r
x=12
return A.b(p.aW("Int",o,n),$async$vW)
case 12:if(!r.as&&r.c!=null)r.a2s()
s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
if(r.c!=null)r.l(new B.chl(r))
x=s.pop()
break
case 5:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$vW,w)},
S6(){var x=0,w=A.m(y.H),v,u=2,t=[],s=[],r=this,q,p
var $async$S6=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.ax||r.c==null){x=1
break}r.ax=!0
u=3
p=r.c
p.toString
x=6
return A.b(A.lg(null,null,!0,null,new B.chh(),p,null,!0,y.y),$async$S6)
case 6:q=e
if(J.D(q,!0)&&r.c!=null){p=r.c
p.toString
A.af(p,!1).cb()}s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
r.ax=!1
x=s.pop()
break
case 5:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$S6,w)},
alk(){var x=this,w=null,v=A.d(""+x.w+" compreendidos e "+x.x+" para revisar",w,w,w,w,w,C.cj,C.I,w,w)
return A.bu(!0,w,A.a([D.byS,C.J,D.eti,C.M,v,C.bp,A.cK(A.d(x.a.d==null?"Nova sess\xe3o":"Refazer flashcards",w,w,w,w,w,w,w,w,w),w,x.gagi(),w),C.z,A.fu(C.lR,w,new B.chm(x),w)],y.p),w,w,w,w,w,C.B,!1)},
aDi(d,e,f){var x=F.vN(d.d)
return A.d9(new B.chd(this,e,E.ean(I.HC(e?d.c:d.b)),d,x,x,f))},
alS(){var x,w,v,u,t,s=this,r=null,q=s.gnl()
q.toString
x=B.f1X(q)
w=A.a1(A.d(""+(s.r+1)+" de "+J.aq(s.e)+" \xb7 "+s.w+" compreendidos \xb7 "+s.x+" revisar",r,r,r,r,r,C.cj,r,r,r),1)
v=s.f.k(0,q.a)?N.hU:P.jC
u=q.d
t=y.p
v=A.F(A.a([w,A.bd(r,r,r,r,A.am(v,F.vN(u),r,r,r,r),r,r,new B.chv(s,q),r,r,r,"Favoritar cart\xe3o",r)],t),C.i,r,C.d,C.e,0,r)
w=s.ay
w=w<=0?0:C.k.K((s.w+s.x)/w,0,1)
u=F.vN(u)
return A.x(A.a([v,A.fW(C.a1,A.r(99),u,D.fjw,6,w,r),C.J,A.a1(A.d9(new B.chw(s,q,x)),1),C.J,A.cS(s.gqz(),new B.chx(s),r,r)],t),C.i,r,C.d,C.e,0,C.j)},
bkP(d){var x=null,w=d?this.gbLv():new B.ch6(this),v=this.gnl()
return A.F(A.a([new A.dV(w,"Fechar e voltar",D.fe7),C.U,D.bax,A.am(V.jD,F.vN(v==null?x:v.d),x,x,x,x)],y.p),C.i,x,C.d,C.e,0,x)},
A(d){var x,w=this,v=null,u=!w.z&&w.ch==null&&w.Q&&J.ch(w.e)&&!w.as&&w.gnl()!=null
if(w.Q)x=(w.as||w.gnl()==null)&&J.ch(w.e)
else x=!1
return A.bDI(!u,A.bD(v,C.L,A.cp(!1,A.aP(new A.b6(D.aJs,A.d9(new B.chz(w,x,u)),v),v,v,v),C.W,!0),v,v,D.ffw),new B.chA(w,u),y.K)}}
B.asq.prototype={
aT(){this.ba()
this.c_()
this.h1()},
m(){var x=this,w=x.bX$
if(w!=null)w.T(0,x.gfU())
x.bX$=null
x.Z()}}
var z=a.updateTypes(["aa<~>()","~()","id(A)"])
B.dWB.prototype={
$1(d){var x,w,v={}
v.a=I.HC(d).toLowerCase()
A2.mL.ar(0,new B.dWC(v))
x=C.b.cD(v.a,A.U("^(exemplo|base legal|dica|efeito)\\s*:\\s*",!0,!1,!1,!1),"")
v.a=x
v=A.U("[^a-z0-9 ]",!0,!1,!1,!1)
v=A.a5(x,v," ")
w=A.U("\\s+",!0,!1,!1,!1)
return C.b.q(A.a5(v,w," "))},
$S:7}
B.dWC.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=A.a5(w,d,e)},
$S:33}
B.dWA.prototype={
$1(d){var x=this.a
return d===x||C.b.k(d,x)||C.b.k(x,d)},
$S:1}
B.chB.prototype={
$1(d){return this.a.ta()},
$S:4}
B.chC.prototype={
$1(d){this.a.aJK()},
$S:4}
B.chD.prototype={
$1(d){var x=this.a
if(x.c!=null)x.a2s()},
$S:4}
B.chi.prototype={
$0(){var x=0,w=A.m(y.P),v=1,u=[],t=[],s=this,r,q,p,o,n,m,l
var $async$$0=A.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
o=s.a
n=o.CW
r=n==null?o.CW=A.pM():n
x=6
return A.b(r.hq(0.55),$async$$0)
case 6:x=7
return A.b(r.Nh("assets/audio/swoosh.mp3"),$async$$0)
case 7:o.cy=!0
t.push(5)
x=4
break
case 3:v=2
l=u.pop()
q=A.a3(l)
p=A.al(l)
t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
s.a.cx=null
x=t.pop()
break
case 5:return A.k(null,w)
case 1:return A.j(u.at(-1),w)}})
return A.l($async$$0,w)},
$S:28}
B.chy.prototype={
$0(){var x=this.a
return x.y=!x.y},
$S:0}
B.ch3.prototype={
$0(){var x=this.a
return x.fr=x.fr+this.b.d.a},
$S:0}
B.ch4.prototype={
$0(){return this.a.fr=0},
$S:0}
B.ch5.prototype={
$0(){return this.a.y=!0},
$S:0}
B.ch7.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.ch8.prototype={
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
B.ch9.prototype={
$0(){var x=this.a
x.z=!0
x.ch=null
x.as=!1},
$S:0}
B.cha.prototype={
$0(){var x,w=this.a,v=w.e=this.b,u=J.S(v)
w.ay=u.gD(v)
x=this.c
w.r=x>0&&x<u.gD(v)?x:0
w.y=!1
w.x=w.w=0
w.Q=!0
w.z=!1},
$S:0}
B.chb.prototype={
$0(){var x=this.a
x.ch="N\xe3o consegui carregar os flashcards agora. Pode ser a conex\xe3o, toque em tentar de novo."
x.z=!1
x.Q=!0},
$S:0}
B.che.prototype={
$0(){var x,w=this.a,v=A.cw(w.f,y.N)
w.f=v
x=this.b.a
if(!v.I(0,x))w.f.E(0,x)},
$S:0}
B.chj.prototype={
$0(){return this.a.at=!0},
$S:0}
B.chk.prototype={
$0(){var x,w,v=this.a
if(this.b==="compreendido")++v.w
else{++v.x
w=A.I(v.e,y.f)
x=w
J.bf(x,this.c)
v.e=x}x=++v.r
v.y=!1
v.fr=0
v.as=x>=J.aq(v.e)},
$S:0}
B.chl.prototype={
$0(){return this.a.at=!1},
$S:0}
B.chh.prototype={
$1(d){var x=null
return M.mG(A.a([A.ds(D.ayJ,D.fiC,x,x,new B.chf(d),x,x),A.cK(T.Ba,D.fjr,new B.chg(d),x)],y.p),x,D.ewZ,D.ff6,x,D.ej_)},
$S:z+2}
B.chf.prototype={
$0(){return A.af(this.a,!1).aK(!0)},
$S:0}
B.chg.prototype={
$0(){return A.af(this.a,!1).aK(!1)},
$S:0}
B.chm.prototype={
$0(){var x=this.a.c
x.toString
return A.af(x,!1).dd()},
$S:0}
B.chd.prototype={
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
if(t){l=A.aH(n,C.a1,0.72)
l.toString
k=A.aH(n,C.y,0.82)
k.toString
j=A.aH(n,D.aWr,0.88)
j.toString
j=A.a([l,k,j],m)
l=j}else{l=A.aH(n,C.C,0.38)
l.toString
k=A.aH(n,C.C,0.62)
k.toString
j=A.aH(n,C.C,0.8)
j.toString
j=A.a([l,k,j],m)
l=j}k=A.r(w?24:30)
j=A.ai(C.f.j(0.16),1)
i=a3.f
h=A.a([new A.bt(0,C.am,i.j(0.3),C.Hj,30),new A.bt(0,C.am,C.C.j(0.42),C.rZ,24)],y.V)
g=A.cN(0,new A.da(A.Ih(x<430?66:96,!0,!1,i,a4,!1,!1),a4),a4,0,0,0)
m=A.b8(a4,A.v(a4,a4,C.h,a4,a4,new A.t(a4,a4,a4,A.r(999),a4,new A.aZ(C.a2,C.aE,C.O,A.a([C.K,i.j(0.85),C.K],m),a4,a4),C.l),a4,2,a4,a4,a4,a4,a4,a4),a4,a4,u,u,0,a4)
i=w?14:18
f=y.p
e=A.a([],f)
if(!t){d=B.b74(q).a[0]
a0=B.b74(q).a[1]
a1=B.b74(q).a[2]
a2=B.b74(q).a[3]
C.c.v(e,A.a([E.emh("flashcard-tema-topico-frente",n,B.b74(q).a[4],d,a1,a0,a2),C.by],f))}e.push(A.a1(A.d9(new B.chc(a5,a3.a,t,n,r,a3.r)),1))
return A.v(a4,new A.aK(C.Q,a4,C.Y,C.t,A.a([g,m,new A.B(new A.P(u,u,u,i),A.x(e,C.i,a4,C.d,C.e,0,C.j),a4)],f),a4),C.a0,a4,a4,new A.t(a4,a4,j,k,h,new A.aZ(C.aI,C.b2,C.O,l,a4,a4),C.l),a4,1/0,new A.z(q.a+"-"+p,y.O),a4,a4,a4,a4,1/0)},
$S:214}
B.chc.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=y.p,j=A.a([],k),i=m.c,h=m.e,g=m.a
if(i){x=A.aH(m.d,D.aTw,0.85)
w=A.r(18)
v=A.ai(C.f.j(0.18),1)
j.push(A.v(l,new G.jH(A.d(h,D.fgn,l,l,l,l,A.ae(l,l,C.f.j(0.97),l,l,l,l,l,l,l,l,g.a,l,l,C.q,l,1.45,!0,l,l,l,l,l,l,l,l),C.lL,l,l),l),C.h,l,l,new A.t(x,l,v,w,l,l,C.l),l,l,D.fe0,l,C.fT,l,l,1/0))}else j.push(new G.jH(A.d(h,D.fes,l,l,l,l,A.ae(l,l,C.f.j(0.96),l,l,l,l,l,l,l,l,g.a,l,l,C.q,l,1.45,!0,l,l,l,l,l,l,l,l),C.I,l,l),l))
if(i&&m.f.length!==0){k=A.a([C.a8],k)
for(i=m.f,h=y.R,g=y.O,x=m.d,u=0;u<i.length;++u){t=E.ean(I.HC(i[u]))
s=C.b.cc(t,":")
r=s>0&&s<=14
w=A.aH(x,C.C,0.82)
v=new A.ao(16,16)
q=new A.av(x.j(0.55),1,C.D,-1)
p=C.f.j(0.92)
o=A.a([],h)
if(r){n=C.b.a_(t,0,s+1)
o.push(new A.bo(n,l,l,C.a3,l,l,l,l,l,l,new A.u(!0,x,l,l,l,l,l,C.q,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)))}n=r?C.b.aC(t,s+1):t
o.push(new A.bo(n,l,l,C.a3,l,l,l,l,l,l,l))
p=new A.bo(l,o,l,C.a3,l,l,l,l,l,l,new A.u(!0,p,l,l,l,l,l,C.q,l,l,l,l,1.45,l,l,l,l,l,l,l,l,l,l,l,l,l))
k.push(A.v(l,new G.jH(new A.wV(p,C.lL,l,!0,C.en,A.pk(C.aM,1),l,l,l,C.bE,l,C.c3,l,l,A.GK(p,A.pk(C.aM,1)),l),l),C.h,l,l,new A.t(w,l,new A.br(q,q,q,q),new A.aD(v,v,v,v),l,l,C.l),l,l,new A.z("flashcard-extra-fundo-cinza-"+u,g),C.bm,A1.N8,l,l,1/0))}C.c.v(j,k)}return A.dp(new A.b6(new A.aE(e.b,1/0,e.d,1/0),A.x(j,C.i,l,C.aq,C.e,0,C.j),l),l,C.E,l,l,U.Xn,l,!1,C.B)},
$S:176}
B.chv.prototype={
$0(){return this.a.Jn(this.b)},
$S:0}
B.chw.prototype={
$2(d,e){var x=this.a
return A.cS(new A.lb(A.a([x.gqz(),x.gHJ(),x.gPF()],y.U)),new B.chu(x,e.b,this.b,this.c),null,D.fkH)},
$S:149}
B.chu.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.a,f=g.gqz().x
f===$&&A.e()
x=f*3.141592653589793
f=g.gPF().x
f===$&&A.e()
w=C.k.K(f,0,1)
v=C.kC.a8(0,w)
f=g.gHJ().x
f===$&&A.e()
u=C.hw.a8(0,f)
f=g.fr
t=g.fx
s=i.b
r=1-v
q=f+t*s*1.08*u+-t*96*r
t=Math.sin(3.141592653589793*w)
f=Math.sin(x)
p=C.k.K(1-u,0,1)
o=g.fx
n=i.c
m=g.r
l=A.hD()
k=l.a
k.$flags&2&&A.bq(k)
k[11]=0.0012
l.Xq(x)
k=i.d
if(x>1.5707963267948966){j=A.hD()
j.Xq(3.141592653589793)
j=A.qt(C.v,g.aDi(n,!0,k),h,h,j,!0)
k=j}else k=g.aDi(n,!1,k)
return A.fj(A.f_(A.lC(C.v,q/s*0.05-o*0.02*r,A.eP(C.v,A.ca(h,A.qt(C.v,k,h,new A.z("flip-"+n.a+"-"+m,y.O),l,!0),C.E,!1,D.fk0,h,h,new B.cho(g),h,new B.chp(g,s),h,new B.chq(g,s),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,g.gbYm(),h,h,h,h,h,h,h,h,h,h,h,!1,C.at),h,(0.96+0.04*v)*(1-0.035*Math.abs(f)),h,h),h),new A.q(q,16*r-8*t)),h,p)},
$S:97}
B.chq.prototype={
$1(d){return this.a.bhD(d,this.b)},
$S:30}
B.chp.prototype={
$1(d){return this.a.bhE(d,this.b)},
$S:37}
B.cho.prototype={
$0(){var x,w=this.a
w.fy=!1
if(w.c!=null)w.l(new B.chn(w))
if(!w.y){x=w.c
x=!(x!=null&&A.ad(x,C.ak,y.w).w.ax)}else x=!1
if(x){w=w.gqz()
w.z=C.dy
w.iJ(0,C.ff,C.js)}},
$S:0}
B.chn.prototype={
$0(){return this.a.fr=0},
$S:0}
B.chx.prototype={
$2(d,e){var x,w,v,u=null,t=this.a
if(t.y){x=t.gqz().x
x===$&&A.e()
w=x>0.55}else w=!1
if(w){x=t.y&&!t.at?new B.chr(t):u
v=C.cV.j(0.55)
v=A.a1(K.dd(R.iU,D.fhH,D.bcQ,x,A.c_(D.aXG,D.b_9,C.b9,u,u,C.cV,u,C.TH,u,u,new A.bl(A.r(16),C.A),new A.av(v,1,C.D,-1),u,u)),1)
t=t.y&&!t.at?new B.chs(t):u
t=new A.hh(A.F(A.a([v,C.U,A.a1(K.dd(S.pr,D.fkJ,D.bcM,t,A.c_(C.fu,Q.oT,C.b9,u,u,C.f,u,C.TH,u,u,new A.bl(A.r(16),C.A),u,u,u)),1)],y.p),C.i,u,C.d,C.e,0,u),D.fdu)}else t=D.dWD
return new A.fb(t,C.f2,u,C.aw,C.hw,new B.cht(),A.hW(),u)},
$S:616}
B.cht.prototype={
$2(d,e){var x=y.L
return new A.dK(e,!1,A.hd(d,new A.b_(e,new A.aL(D.dkX,C.G,x),x.i("b_<bp.T>")),null,!0),null)},
$S:67}
B.chr.prototype={
$0(){return this.a.vW("revisar")},
$S:0}
B.chs.prototype={
$0(){return this.a.vW("compreendido")},
$S:0}
B.ch6.prototype={
$0(){var x=this.a.c
x.toString
return A.af(x,!1).dd()},
$S:0}
B.chA.prototype={
$2(d,e){if(!d&&this.b)this.a.S6()},
$S:261}
B.chz.prototype={
$2(d,e){var x,w,v=this,u=e.b<380,t=u?14:16,s=v.b,r=s?48:8,q=u?14:16,p=y.p,o=A.a([],p)
if(!s)C.c.v(o,A.a([v.a.bkP(v.c),C.z],p))
if(v.c)s=v.a.alS()
else{s=v.a
if(s.z||!s.Q)s=W.fM
else{p=s.ch
if(p!=null)s=E.dO0(p,s.gagi())
else if(J.bG(s.e)){p=s.d
x=p.y
if(x!=null&&p.z!=null){w=p.Q
x=w==null?x:w
x="0 flashcards encontrados para o artigo "+A.n(p.z)+" de "+x+". Nada de outro artigo entrou nesta sess\xe3o."
p=x}else p="Nenhum flashcard encontrado."
s=E.dO0(p,s.gagi())}else s=s.alk()}}o.push(A.a1(s,1))
return new A.B(new A.P(t,r,q,16),A.x(o,C.i,null,C.d,C.e,0,C.j),null)},
$S:572};(function aliases(){var x=B.asq.prototype
x.b97=x.m})();(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.ak5.prototype,"gbYm","bYn",1)
x(w,"gagi","ta",0)
x(w,"gbLv","S6",0)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.bA,[B.dWB,B.dWA,B.chB,B.chC,B.chD,B.chh,B.chq,B.chp])
w(A.co,[B.dWC,B.chd,B.chc,B.chw,B.chu,B.chx,B.cht,B.chA,B.chz])
v(B.r2,A.T)
v(B.ag3,A.Q)
v(B.asq,A.Z)
v(B.ak5,B.asq)
w(A.c7,[B.chi,B.chy,B.ch3,B.ch4,B.ch5,B.ch7,B.ch8,B.ch9,B.cha,B.chb,B.che,B.chj,B.chk,B.chl,B.chf,B.chg,B.chm,B.chv,B.cho,B.chn,B.chr,B.chs,B.ch6])
x(B.asq,A.iK)})()
A.bm(b.typeUniverse,JSON.parse('{"ag3":{"Q":[],"h":[]},"ak5":{"Z":["ag3"]}}'))
var y=(function rtii(){var x=A.G
return{f:x("p_"),V:x("o<bt>"),W:x("o<E>"),R:x("o<fQ>"),s:x("o<c>"),p:x("o<h>"),U:x("o<aO?>"),w:x("dc"),P:x("bN"),K:x("T"),N:x("c"),L:x("aL<q>"),O:x("z<c>"),y:x("C"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aJs=new A.aE(0,920,0,1/0)
D.aTw=new A.E(1,0.3333333333333333,0.34509803921568627,0.37254901960784315,C.p)
D.aWr=new A.E(1,0.13725490196078433,0.1450980392156863,0.1607843137254902,C.p)
D.aXG=new A.E(1,0.22745098039215686,0.12549019607843137,0.15294117647058825,C.p)
D.b_9=new A.E(1,0.16470588235294117,0.11372549019607843,0.12941176470588237,C.p)
D.ej7=new A.H("Flashcards",null,C.jS,null,null,null,C.x,null,1,null,null)
D.etK=new A.H("Sess\xe3o de revis\xe3o",null,C.hL,null,null,null,C.x,null,1,null,null)
D.c7z=x([D.ej7,D.etK],y.p)
D.b_N=new A.ee(C.B,C.d,C.e,C.n,null,C.j,null,0,D.c7z,null)
D.bax=new A.aQ(1,C.P,D.b_N,null)
D.bci=new B.r2("todos",null,null,null,C.u,C.u,50,!0,C.u,null,null,null)
D.elC=new A.H("Compreendi",null,null,null,null,null,null,null,null,null,null)
D.bcM=new A.cM(C.aV,C.v,C.h,D.elC,null)
D.eqe=new A.H("Revisar",null,null,null,null,null,null,null,null,null,null)
D.bcQ=new A.cM(C.aV,C.v,C.h,D.eqe,null)
D.byS=new A.a7(A0.hV,64,H.Cw,null,null,null)
D.dkX=new A.q(0,0.35)
D.flD=new A.z("flashcard-botoes-ocultos",y.O)
D.dWD=new A.a9(null,54,null,D.flD)
D.ej_=new A.H("Quer sair da sess\xe3o?",null,null,null,null,null,null,null,null,null,null)
D.ayJ=new A.H("Sair",null,null,null,null,null,null,null,null,null,null)
D.eti=new A.H("Sess\xe3o conclu\xedda",null,H.awv,C.I,null,null,null,null,null,null,null)
D.ewZ=new A.H("Os cards j\xe1 respondidos ficam salvos na sua conta. Voc\xea pode continuar de onde parou.",null,null,null,null,null,null,null,null,null,null)
D.fdu=new A.z("flashcard-botoes-verso",y.O)
D.fe0=new A.z("flashcard-resposta-fundo-cinza",y.O)
D.fe7=new A.z("flashcards-fechar-voltar",y.O)
D.fes=new A.z("flashcard-pergunta-peso-normal",y.O)
D.ff6=new A.z("flashcards-confirmar-saida",y.O)
D.ffw=new A.z("flashcards-sessao-sem-painel",y.O)
D.fgn=new A.z("flashcard-resposta-peso-normal",y.O)
D.fhH=new A.z("flashcard-revisar",y.O)
D.fiC=new A.z("flashcards-sair-sessao",y.O)
D.fjr=new A.z("flashcards-continuar-sessao",y.O)
D.fjw=new A.z("flashcards-barra-progresso-sessao",y.O)
D.fk0=new A.z("flashcard-cartao",y.O)
D.fkH=new A.z("flashcard-troca-animada",y.O)
D.fkJ=new A.z("flashcard-compreendido",y.O)})()};
(a=>{a["LGtXm55QUnC5fYaPmObJ/4+H74s="]=a.current})($__dart_deferred_initializers__);