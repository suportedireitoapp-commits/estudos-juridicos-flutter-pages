((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,O,P,Q,K,R,S,L,T,F,U,V,W,X,C={
wW(d){var x=d==null?null:A.b.q(J.a3(d))
return x==null?"":x},
eqT(d){var x,w,v,u,t,s,r="tipo_ato",q="texto_completo",p="explicacao",o=J.P(d),n=C.wW(o.h(d,"data_dou")),m=C.wW(o.h(d,"data_publicacao")),l=C.wW(o.h(d,"numero_ato"))
C.wW(o.h(d,"id"))
x=C.wW(o.h(d,r)).length===0?"Lei":C.wW(o.h(d,r))
w=l.length===0?"Ato Normativo":l
v=n.length!==0
if((v?n:m).length>=4)A.b.Z(v?n:m,0,4)
v=C.wW(o.h(d,"ementa")).length===0?"Sem ementa dispon\xedvel no momento.":C.wW(o.h(d,"ementa"))
u=m.length!==0?m:n
t=C.wW(o.h(d,"url"))
s=C.wW(o.h(d,q)).length===0?null:C.wW(o.h(d,q))
return new C.lc(x,w,l,v,u,n,t,s,C.wW(o.h(d,p)).length===0?null:C.wW(o.h(d,p)),null)},
eNt(d){var x,w,v,u,t,s,r,q=B.G(D.a8Y,y.o),p=B.au(y.N)
for(x=0;x<9;++x){w=D.a8Y[x]
v=B.V("\\s+",!0,!1,!1,!1)
p.E(0,B.a7(w.c.toLowerCase(),v,""))}for(v=J.aj(d);v.t();){u=v.gC(v)
t=u.c
s=B.V("\\s+",!0,!1,!1,!1)
r=B.a7(t.toLowerCase(),s,"")
if(r.length!==0&&p.E(0,r))q.push(u)}A.c.b9(q,new C.dIU())
return q},
eKR(d,e,f){var x=B.a_(d).i("R<1>")
x=B.G(new B.R(d,new C.dGb(e,f),x),x.i("K.E"))
return x},
dFA(d){var x,w=d.length
if(w===0)return"Recente"
x=w>=10?B.a(A.b.Z(d,0,10).split("-"),y.s):[]
if(x.length===3)return B.n(x[2])+"/"+B.n(x[1])+"/"+B.n(x[0])
return d},
eaa(d){var x=d.toLowerCase()
if(A.b.k(x,"emenda constitucional"))return A.am
if(A.b.k(x,"lei complementar"))return A.db
if(A.b.k(x,"medida provis\xf3ria")||A.b.k(x,"medida provisoria"))return A.bW
if(A.b.k(x,"decreto"))return A.cp
return A.al},
dEI(){var x=0,w=B.l(y.e),v,u,t
var $async$dEI=B.h(function(d,e){if(d===1)return B.i(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(Ac.Mh("resenha_diaria",!0,A.Gd,150,"data_dou","id,tipo_ato,numero_ato,ementa,url,data_publicacao,data_dou,texto_completo,explicacao"),$async$dEI)
case 3:u=t.bC(e,C.eNK(),y.o)
u=B.G(u,u.$ti.i("at.E"))
v=u
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$dEI,w)},
evG(d){return new C.KD(d,null)},
lc:function lc(d,e,f,g,h,i,j,k,l,m){var _=this
_.b=d
_.c=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.as=m},
dIU:function dIU(){},
FB:function FB(d,e){this.a=d
this.b=e},
dGb:function dGb(d,e){this.a=d
this.b=e},
KD:function KD(d,e){this.d=d
this.a=e},
aUr:function aUr(d,e,f,g){var _=this
_.d=d
_.e=!1
_.f=""
_.r=e
_.w=f
_.x=g
_.c=_.a=null},
dbP:function dbP(d){this.a=d},
dbQ:function dbQ(d,e){this.a=d
this.b=e},
dbR:function dbR(d){this.a=d},
dbG:function dbG(d){this.a=d},
dbV:function dbV(){},
dbU:function dbU(d,e,f){this.a=d
this.b=e
this.c=f},
dbW:function dbW(d,e){this.a=d
this.b=e},
dbM:function dbM(d,e){this.a=d
this.b=e},
dbN:function dbN(d){this.a=d},
dbL:function dbL(d){this.a=d},
dbI:function dbI(d,e){this.a=d
this.b=e},
dbK:function dbK(d){this.a=d},
dbJ:function dbJ(d){this.a=d},
dbT:function dbT(d,e){this.a=d
this.b=e},
dbS:function dbS(d,e){this.a=d
this.b=e},
dbH:function dbH(d,e){this.a=d
this.b=e},
dbO:function dbO(d,e){this.a=d
this.b=e},
a0V:function a0V(d,e){this.c=d
this.a=e},
cae:function cae(d,e){this.a=d
this.b=e},
cad:function cad(d){this.a=d},
caf:function caf(d){this.a=d},
cag:function cag(d){this.a=d},
ZQ:function ZQ(d,e){this.c=d
this.a=e},
bMu:function bMu(){},
bMv:function bMv(){},
bMw:function bMw(d){this.a=d},
bMx:function bMx(d){this.a=d},
aAn:function aAn(d,e,f){this.c=d
this.d=e
this.a=f}},D,Y,Z,A_,A0,M,A1,N,A2,A3,E,H,A4,A5,A6,A7,A8,A9,Aa,Ab,Ac,G,Ad,Ae,Af,I
J=c[1]
B=c[0]
A=c[2]
O=c[102]
P=c[160]
Q=c[725]
K=c[172]
R=c[258]
S=c[568]
L=c[724]
T=c[578]
F=c[473]
U=c[852]
V=c[853]
W=c[607]
X=c[298]
C=a.updateHolder(c[52],C)
D=c[851]
Y=c[857]
Z=c[312]
A_=c[362]
A0=c[712]
M=c[251]
A1=c[750]
N=c[751]
A2=c[753]
A3=c[458]
E=c[290]
H=c[241]
A4=c[351]
A5=c[471]
A6=c[544]
A7=c[519]
A8=c[322]
A9=c[855]
Aa=c[854]
Ab=c[249]
Ac=c[215]
G=c[266]
Ad=c[856]
Ae=c[321]
Af=c[799]
I=c[203]
C.lc.prototype={}
C.FB.prototype={
R(){return"TipoFiltroNovidades."+this.b}}
C.KD.prototype={
K(){var x=$.ay()
return new C.aUr(D.cuO,D.UE,new B.cj(A.aW,x),new B.e8(0,!0,null,null,null,B.a([],y.F),x))}}
C.aUr.prototype={
a2(){this.a7()
this.bCz()
this.QH()},
p(){var x=this.w
x.a1$=$.ay()
x.Y$=0
this.x.p()
this.a5()},
QH(){var x=0,w=B.l(y.H),v=1,u=[],t,s,r,q,p
var $async$QH=B.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.b(B.bl(),$async$QH)
case 6:t=e
x=7
return B.b(t.aQ("String","radar_novidades_last_seen",new B.aL(Date.now(),0,!1).c4()),$async$QH)
case 7:v=1
x=5
break
case 3:v=2
p=u.pop()
s=B.a2(p)
r=B.am(p)
x=5
break
case 2:x=1
break
case 5:return B.j(null,w)
case 1:return B.i(u.at(-1),w)}})
return B.k($async$QH,w)},
QV(d){return this.bh8(d)},
bCz(){return this.QV(!1)},
bh8(d){var x=0,w=B.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$QV=B.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)r.l(new C.dbP(r))
u=4
r.a.toString
x=7
return B.b(C.dEI(),$async$QV)
case 7:q=f
if(r.c==null){s=[1]
x=5
break}r.l(new C.dbQ(r,q))
s.push(6)
x=5
break
case 4:u=3
o=t.pop()
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null&&d){r.l(new C.dbR(r))
r.c.a_(y.q).f.aJ(D.dQl)}x=s.pop()
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$QV,w)},
bCw(d){var x=null,w=this.c
w.toString
B.dk(A.x,x,new C.dbG(d),x,w,!0,!0,!0,A_.dy,x,x,!1,!1,y.H)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=C.eNt(m.d),j=C.eKR(k,m.r,m.f),i=B.ac(d,A.Y,y.w).w.a.a,h=i>=1024?56:16
if(i>=1280)x=3
else x=i>=768?2:1
w=m.bCx(d)
v=y.p
u=B.x(B.a([m.bfD(),A.y,m.biZ(k.length)],v),A.n,l,A.d,A.e,0,A.i)
t=B.t(l,l,A.h,l,l,D.aKe,l,8,l,l,l,l,l,8)
s=i>=640
r=B.d("Novidades Legislativas do Planalto",l,l,l,l,l,B.af(l,l,A.a5,l,l,l,l,l,l,l,l,s?18:16,l,l,A.E,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
q=B.r(999)
p=B.ah(A.am.j(0.3),1)
o=j.length
n=o===1?"ato":"atos"
q=B.a([B.a0(B.x(B.a([B.M(B.a([t,A.P,new B.bP(1,A.ao,r,l),A.P,B.t(l,B.d(""+o+" "+n,l,l,l,l,l,D.e4X,l,l,l),A.h,l,l,new B.u(l,l,p,q,l,l,A.k),l,l,l,l,F.f6,l,l,l)],v),A.j,l,A.d,A.e,0,l,l),A.aD,D.eeM],v),A.n,l,A.d,A.e,0,A.i),1)],v)
if(s)A.c.v(q,B.a([m.ax_(A.uE,-340),A.aS,m.ax_(A.bX,340)],v))
t=B.M(q,A.n,l,A.d,A.e,0,l,l)
s=Ab.fV(!0,l,m.x,new C.dbU(m,i,j),B.c3(j,0,B.cw(10,"count",y.S),B.a_(j).c).gD(0),l,new B.O(h,0,h,0),l,A.pO,A.F,new C.dbV(),!1)
r=B.a([B.M(B.a([D.bvl,A.P,B.a0(B.d("TODAS AS PUBLICA\xc7\xd5ES RECENTES ("+j.length+")",l,l,l,l,l,D.dYo,l,l,l),1),D.ebW],v),A.j,l,A.d,A.e,0,l,l),A.y],v)
if(j.length===0){q=A.x.j(0.4)
p=B.r(16)
r.push(B.t(l,D.epz,A.h,l,l,new B.u(q,l,B.ah(A.f.j(0.05),1),p,l,l,A.k),l,l,l,l,A5.iw,l,l,1/0))}v=B.a([new H.da(B.x(B.a([new B.B(new B.O(h,16,h,8),u,l),A.L,new B.B(new B.O(h,0,h,0),t,l),A.Z,new B.ab(l,196,s,l),A.L,new B.B(new B.O(h,0,h,0),B.x(r,A.n,l,A.d,A.e,0,A.i),l)],v),A.j,l,A.d,A.e,0,A.i),l)],v)
u=j.length
if(u!==0)v.push(new B.iq(new B.O(h,0,h,0),P.aDc(!0,!0,new B.kA(x,14,14,1,178),new C.dbW(m,j),u),l))
v.push(D.dPv)
return B.by(w,A.M,H.nK(l,A.t,l,A.D,A.bC,l,l,!1,l,A.pO,A.A,v),l,l,l)},
bCx(d){var x=null,w=B.aS(new B.dK(new C.dbM(this,d),"Voltar",x),x,x,x),v=A.f.j(0.06),u=A.f.j(0.1),t=this.e,s=t?x:new C.dbN(this)
return B.f1(B.a([new B.B(U.a_u,B.aY(!1,A.G,!0,x,B.aB(!1,x,!0,new B.ab(40,40,t?D.deN:D.bu_,x),A.b4,!0,x,x,x,x,x,x,x,x,x,x,x,s,x,x,x,x,x,x,x),A.h,v,0,x,x,new B.hg(0,new B.as(u,1,A.C,-1)),x,x,A.T),x)],y.p),A.M,new C.aAn(B.t(x,x,A.h,A.a6,x,x,x,1,x,x,x,x,x,x),D.dOc,x),!0,0,x,x,new B.B(A.D1,w,x),72,A.J,D.aYI,64)},
bfD(){var x=this,w=null,v=B.af(w,w,A.a4.j(0.7),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=x.f.length===0?w:B.b6(w,w,w,w,D.bti,w,w,new C.dbK(x),w,w,w,w,w),t=A.x.j(0.7)
return B.cT(w,A.r,!1,w,!0,A.t,w,B.cV(),x.w,w,w,w,w,w,2,B.ed(w,w,w,A.oD,w,w,w,w,!0,new B.cb(4,B.r(12),new B.as(A.f.j(0.1),1,A.C,-1)),w,w,w,w,w,t,!0,w,w,w,w,new B.cb(4,B.r(12),new B.as(A.o.j(0.5),1,A.C,-1)),w,w,w,w,w,w,w,w,v,"Pesquisar por n\xfamero da lei, ano, data ou ementa...",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,V.Ow,w,w,w,w,w,w,u,w,w,w,w,w,w),A.D,!0,w,w,!0,w,!1,w,A.aJ,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.dbL(x),w,w,w,!1,w,w,!1,w,!0,w,A.an,w,w,w,w,w,w,w,w,w,w,w,T.pE,!0,A.ai,w,A.aR,w,w,w,w)},
biZ(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.p,n=B.a([],o)
for(x="Todas ("+d+")",w=0;w<6;++w){v=D.clX[w]
u=v.a
t=q.r===u?v.c:A.x.j(0.7)
s=q.r===u?A.z:new B.as(A.f.j(0.1),1,A.C,-1)
r=u===D.UE?x:v.b
u=q.r===u?A.f:A.a4
A.c.v(n,B.a([new B.h0(B.aB(!1,p,!0,new B.B(A0.xY,B.d(r,p,p,p,p,p,new B.o(!0,u,p,p,p,p,12,A.aN,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p),A.b3,!0,p,p,p,p,p,p,p,p,p,p,p,new C.dbT(q,v),p,p,p,p,p,p,p),A.T,!1,0,t,p,p,p,new B.kQ(s),!0,A.h,A.G,p,p),A.P],o))}return B.dE(B.M(n,A.j,p,A.d,A.e,0,p,p),p,A.D,p,p,p,p,!1,A.F)},
ax_(d,e){var x=null,w=A.f.j(0.1)
return B.aY(!1,A.G,!0,x,B.aB(!1,x,!0,new B.ab(32,32,B.ak(d,A.a5,x,x,x,16),x),A.b4,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dbH(this,e),x,x,x,x,x,x,x),A.h,A.x,0,x,x,new B.hg(0,new B.as(w,1,A.C,-1)),x,x,A.T)},
aFO(d,e){var x,w,v=null,u=d.b,t=C.eaa(u),s=A.x.j(e?0.85:0.8),r=B.r(16),q=B.r(16),p=B.r(16),o=B.ah(t.j(0.3),1),n=e?new B.aZ(A.aT,A.b7,A.R,B.a([t.j(0.1),A.x.j(0.9)],y.O),v,v):v,m=t.j(0.2),l=B.r(999),k=B.ah(t.j(0.4),1)
l=B.t(v,B.d(u,v,1,A.w,v,v,B.af(v,v,t,v,v,v,v,v,v,v,v,11,v,v,A.aN,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.h,v,v,new B.u(m,v,k,l,v,v,A.k),v,v,v,v,F.f6,v,v,v)
u=e?A.am.j(0.1):A.f.j(0.05)
m=B.r(6)
k=B.ah(e?A.am.j(0.2):A.f.j(0.1),1)
x=C.dFA(d.r)
w=y.p
m=B.M(B.a([new B.bP(1,A.ao,l,v),A.P,B.t(v,B.M(B.a([D.bt3,A.bD,B.d(x,v,v,v,v,v,B.af(v,v,e?E.bE:A.a5.j(0.9),v,v,v,v,v,v,v,v,11,v,v,A.a_,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),A.j,v,A.d,A.H,0,v,v),A.h,v,v,new B.u(u,v,k,m,v,v,A.k),v,v,v,v,F.f6,v,v,v)],w),A.j,v,A.d,A.e,0,v,v)
u=B.a([m,A.Z,B.d(d.c,v,1,A.w,v,v,B.af(v,v,A.a5,v,v,v,v,v,v,v,v,e?16:14,v,v,A.E,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w)
if(e&&d.as!=null){m=A.am.j(0.2)
l=B.r(4)
k=B.ah(A.am.j(0.3),1)
x=d.as
x.toString
A.c.v(u,B.a([A.ak,B.t(v,B.d(x,v,v,v,v,v,D.dWm,v,v,v),A.h,v,v,new B.u(m,v,k,l,v,v,A.k),v,v,v,v,F.f6,v,v,v)],w))}u.push(A.ad)
u.push(B.a0(B.d(d.f,v,3,A.w,v,v,B.af(v,v,A.a4.j(0.9),v,v,v,v,v,v,v,v,12,v,v,v,v,1.55,!0,v,v,v,v,v,v,v,v),v,v,v),1))
m=A.f.j(0.05)
u.push(B.t(v,B.M(B.a([B.a0(B.d(e?"Ver resumo e detalhes":"Ver detalhes",v,v,v,v,v,D.e76,v,v,v),1),B.t(v,X.jb,A.h,v,v,new B.u(A.f.j(0.05),v,v,v,v,v,A.ag),v,28,v,v,v,v,v,28)],w),A.j,v,A.d,A.e,0,v,v),A.h,v,v,new B.u(v,v,new B.br(new B.as(m,1,A.C,-1),A.z,A.z,A.z),v,v,v,A.k),v,v,v,v,A7.qA,v,v,v))
return B.aY(!1,A.G,!0,r,B.aB(!1,q,!0,B.t(v,B.x(u,A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.u(v,v,o,p,v,n,A.k),v,v,v,v,A.af,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dbO(this,d),v,v,v,v,v,v,v),A.h,s,0,v,v,v,v,v,A.T)},
bCy(d){return this.aFO(d,!1)}}
C.a0V.prototype={
A(d){var x,w,v,u=null,t=this.c,s=t.b,r=C.eaa(s),q=B.ac(d,A.Y,y.w).w,p=r.j(0.2),o=B.r(999),n=B.ah(r.j(0.4),1)
o=B.t(u,B.d(s,u,1,A.w,u,u,B.af(u,u,r,u,u,u,u,u,u,u,u,11,u,u,A.aN,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(p,u,n,o,u,u,A.k),u,u,u,u,F.f6,u,u,u)
n=A.am.j(0.1)
p=B.r(6)
s=B.ah(A.am.j(0.2),1)
x=t.r
w=y.p
p=B.a([B.M(B.a([new B.bP(1,A.ao,o,u),A.P,new B.bP(1,A.ao,B.t(u,B.M(B.a([D.bqi,A.bD,new B.bP(1,A.ao,B.d("Data de Publica\xe7\xe3o: "+C.dFA(x),u,1,A.w,u,u,D.e0o,u,u,u),u)],w),A.j,u,A.d,A.H,0,u,u),A.h,u,u,new B.u(n,u,s,p,u,u,A.k),u,u,u,u,A.fD,u,u,u),u)],w),A.j,u,A.d,A.e,0,u,u),A.ak,B.d(t.c,u,u,u,u,u,D.e19,u,u,u)],w)
s=t.e
if(s.length!==0)p.push(B.d(s,u,u,u,u,u,R.awP,u,u,u))
s=B.x(p,A.n,u,A.d,A.e,0,A.i)
p=A.f.j(0.03)
o=B.r(12)
n=B.ah(A.f.j(0.05),1)
o=B.t(u,B.M(B.a([D.buh,A.P,D.b8u,B.d(C.dFA(x),u,u,u,u,u,D.e5m,u,u,u)],w),A.j,u,A.d,A.e,0,u,u),A.h,u,u,new B.u(p,u,n,o,u,u,A.k),u,u,u,u,A.bg,u,u,u)
n=A.f.j(0.03)
p=B.r(12)
x=B.ah(A.f.j(0.05),1)
p=B.a([o,A.L,D.en8,A.ak,B.t(u,B.d(t.f,u,u,u,u,u,B.af(u,u,A.a5.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(n,u,x,p,u,u,A.k),u,u,u,u,A.bf,u,u,u)],w)
o=t.z
if(o!=null){n=A.am.j(0.06)
x=B.r(12)
v=B.ah(A.am.j(0.2),1)
A.c.v(p,B.a([A.L,D.dIZ,A.ak,B.t(u,B.d(I.GD(o),u,u,u,u,u,B.af(u,u,A.a5.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(n,u,v,x,u,u,A.k),u,u,u,u,A.bf,u,u,u)],w))}p=B.bo(!0,u,p,u,u,A.an,u,u,A.A,!1)
o=B.a([],w)
if(t.y!=null)o.push(B.a0(M.d1(D.bvv,u,D.ena,new C.cae(this,d),B.bU(A.j1,u,u,u,u,A.f,u,A.lu,u,u,u,u,u,u)),1))
else if(t.x.length!==0)o.push(B.a0(M.d1(Aa.Eh,u,D.edw,new C.caf(this),B.bU(A.j1,u,u,u,u,A.f,u,A.lu,u,u,u,u,u,u)),1))
o.push(A.W)
o.push(B.fy(W.AB,u,new C.cag(d),B.hw(u,u,u,u,u,u,u,u,u,A.a5,u,A.lu,u,u,u,new B.as(A.f.j(0.1),1,A.C,-1),u,u,u,u)))
return new B.b7(new B.aD(0,1/0,0,q.a.b*0.88),B.x(B.a([new B.B(A2.Mu,s,u),A6.na,new B.bP(1,A.ao,p,u),B.t(u,B.M(o,A.j,u,A.d,A.e,0,u,u),A.h,u,u,Af.oc,u,u,u,u,A.af,u,u,u)],w),A.j,u,A.d,A.H,0,A.i),u)}}
C.ZQ.prototype={
A(d){var x,w,v,u,t,s,r,q=null,p=this.c,o=p.y
if(o==null)o=""
o=A.b.dB(o,B.V("\\n\\s*\\n",!0,!1,!1,!1))
o=new B.aa(o,new C.bMu(),B.a_(o).i("aa<1,c>")).bE(0,new C.bMv())
x=B.G(o,o.$ti.i("K.E"))
o=B.fg(q,new C.bMw(d))
w=y.p
v=B.x(B.a([B.d(p.c,q,1,A.w,q,q,A8.Ie,q,q,q),B.d(p.b+" \xb7 "+C.dFA(p.r),q,1,A.w,q,q,G.br,q,q,q)],w),A.n,q,A.d,A.H,0,A.i)
u=B.a([],w)
if(p.x.length!==0)u.push(B.b6(q,q,q,q,D.btu,q,q,new C.bMx(this),q,q,q,"Acessar no Portal do Planalto",q))
o=B.f1(u,A.M,D.dRf,q,0,q,q,o,64,A.J,v,q)
v=B.a([B.d(p.f,q,q,q,q,q,D.e_E,q,q,q),A.L],w)
for(u=x.length,t=0;t<x.length;x.length===u||(0,B.I)(x),++t){s=x[t]
r=A.a5.j(0.92)
A.c.v(v,B.a([B.d(s,q,q,q,q,q,new B.o(!0,r,q,q,q,q,15,q,q,q,q,q,1.65,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),A.y],w))}v=B.bo(!0,q,v,q,q,L.qE,q,q,A.A,!1)
p=p.z
p=p==null?"Sem an\xe1lise de impacto para este ato ainda.":I.GD(p)
return O.dZ8(B.by(o,A.M,K.dQC(B.a([v,B.bo(!0,q,B.a([B.d(p,q,q,q,q,q,B.af(q,q,A.a5.j(0.92),q,q,q,q,q,q,q,q,15,q,q,q,q,1.65,!0,q,q,q,q,q,q,q,q),q,q,q)],w),q,q,L.qE,q,q,A.A,!1)],w),q),q,q,q),2)}}
C.aAn.prototype={
A(d){return this.c},
gA7(){return this.d}}
var z=a.updateTypes(["p(lc,lc)","C(lc)","a0V(D)","ZQ(D)","lc(U<c,@>)"])
C.dIU.prototype={
$2(d,e){var x,w=d.r
w=w.length!==0?w:d.w
x=e.r
return A.b.ab(x.length!==0?x:e.w,w)},
$S:z+0}
C.dGb.prototype={
$1(d){var x,w="complementar",v=d.b,u=v.toLowerCase()
switch(this.a.a){case 1:if(!A.b.k(u,"emenda"))return!1
break
case 3:if(!A.b.k(u,w))return!1
break
case 4:if(!A.b.k(u,"provis\xf3ria")&&!A.b.k(u,"provisoria"))return!1
break
case 5:if(!A.b.k(u,"decreto"))return!1
break
case 2:if(A.b.k(u,w)||A.b.k(u,"emenda")||A.b.k(u,"decreto"))return!1
break
case 0:break}x=A.b.q(this.b).toLowerCase()
if(x.length===0)return!0
return A.b.k(d.c.toLowerCase(),x)||A.b.k(d.e.toLowerCase(),x)||A.b.k(d.f.toLowerCase(),x)||A.b.k(v.toLowerCase(),x)||A.b.k(d.r,x)},
$S:z+1}
C.dbP.prototype={
$0(){return this.a.e=!0},
$S:0}
C.dbQ.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dbR.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dbG.prototype={
$1(d){return new C.a0V(this.a,null)},
$S:z+2}
C.dbV.prototype={
$2(d,e){return A.ci},
$S:11}
C.dbU.prototype={
$2(d,e){var x=this.b
x=x>=640?350:x*0.84
return new B.ab(x,null,this.a.aFO(this.c[e],!0),null)},
$S:11}
C.dbW.prototype={
$2(d,e){return this.a.bCy(this.b[e])},
$S:23}
C.dbM.prototype={
$0(){return B.nu(this.b,this.a.a.d)},
$S:0}
C.dbN.prototype={
$0(){return this.a.QV(!0)},
$S:0}
C.dbL.prototype={
$1(d){var x=this.a
return x.l(new C.dbI(x,d))},
$S:2}
C.dbI.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.dbK.prototype={
$0(){var x=this.a
x.w.co(0,A.c3)
x.l(new C.dbJ(x))},
$S:0}
C.dbJ.prototype={
$0(){return this.a.f=""},
$S:0}
C.dbT.prototype={
$0(){var x=this.a
return x.l(new C.dbS(x,this.b))},
$S:0}
C.dbS.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.dbH.prototype={
$0(){var x,w=this.a.x,v=w.gbx(0).at
v.toString
x=A.c.gd_(w.f).Q
x.toString
return w.ec(A.l.U(v+this.b,0,x),A.dd,A.is)},
$S:0}
C.dbO.prototype={
$0(){return this.a.bCw(this.b)},
$S:0}
C.cae.prototype={
$0(){var x,w=this.b
B.ad(w,!1).aG(null)
x=B.bk(new C.cad(this.a),null,y.z)
B.ad(w,!1).ai(x)},
$S:0}
C.cad.prototype={
$1(d){return new C.ZQ(this.a.c,null)},
$S:z+3}
C.caf.prototype={
$0(){return B.iD(B.d3(this.a.c.x,0,null),A.dZ,null)},
$S:0}
C.cag.prototype={
$0(){B.ad(this.a,!1).aG(null)
return null},
$S:0}
C.bMu.prototype={
$1(d){return I.GD(A.b.q(d))},
$S:7}
C.bMv.prototype={
$1(d){return d.length!==0},
$S:1}
C.bMw.prototype={
$0(){return B.dv(this.a)},
$S:0}
C.bMx.prototype={
$0(){return B.iD(B.d3(this.a.c.x,0,null),A.dZ,null)},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"eNK","eqT",4)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.lc,B.Q)
w(B.cI,[C.dIU,C.dbV,C.dbU,C.dbW])
x(C.FB,B.f6)
w(B.bV,[C.dGb,C.dbG,C.dbL,C.cad,C.bMu,C.bMv])
x(C.KD,B.Y)
x(C.aUr,B.a6)
w(B.ci,[C.dbP,C.dbQ,C.dbR,C.dbM,C.dbN,C.dbI,C.dbK,C.dbJ,C.dbT,C.dbS,C.dbH,C.dbO,C.cae,C.caf,C.cag,C.bMw,C.bMx])
w(B.Z,[C.a0V,C.ZQ,C.aAn])})()
B.bE(b.typeUniverse,JSON.parse('{"a0V":{"Z":[],"m":[]},"ZQ":{"Z":[],"m":[]},"KD":{"Y":[],"m":[]},"aUr":{"a6":["KD"]},"aAn":{"Z":[],"m":[]}}'))
var y=(function rtii(){var x=B.J
return{O:x("q<E>"),f:x("q<lc>"),F:x("q<fO>"),s:x("q<c>"),p:x("q<m>"),e:x("L<lc>"),w:x("d4"),o:x("lc"),N:x("c"),q:x("fl"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aKe=new B.u(E.bE,null,null,null,null,null,A.ag)
D.emZ=new B.F("Novidades",null,Z.TK,null,null,null,A.w,null,1,null,null)
D.eiT=new B.F("Leis e atos normativos publicados no Portal do Planalto com datas oficiais",null,G.br,null,null,null,A.w,null,1,null,null)
D.cNv=x([D.emZ,D.eiT],y.p)
D.aYI=new B.eb(A.A,A.d,A.H,A.j,null,A.i,null,0,D.cNv,null)
D.emD=new B.F("Fonte: Di\xe1rio Oficial da Uni\xe3o / Portal do Planalto",null,G.br,null,null,null,null,null,null,null,null)
D.b8u=new B.aO(1,A.Q,D.emD,null)
D.bqi=new B.a4(N.qU,14,E.bE,null,null,null)
D.bt3=new B.a4(N.qU,12,E.bE,null,null,null)
D.bti=new B.a4(A.cL,16,A.a4,null,null,null)
D.btu=new B.a4(S.hf,20,A.a4,null,null,null)
D.bu_=new B.a4(A1.hg,16,A.a4,null,null,null)
D.buh=new B.a4(A3.nm,16,E.bE,null,null,null)
D.bvl=new B.a4(A.kp,16,E.bE,null,null,null)
D.bvv=new B.a4(A.aO,16,null,null,null,null)
D.d6h=new C.lc("Emenda Constitucional","EC n\xba 140/2026","Aposentadoria Especial de Agentes de Sa\xfade e Endemias","Altera o art. 198 da CF para dispor sobre a aposentadoria especial, o adicional de insalubridade e a regulariza\xe7\xe3o de v\xednculos dos Agentes Comunit\xe1rios de Sa\xfade e de Combate \xe0s Endemias.","2026-10-18","","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc140.htm",null,null,"Rec\xe9m Promulgada")
D.d6f=new C.lc("Lei Complementar","LC n\xba 238/2026","Normas Complementares de Assist\xeancia Financeira Previdenci\xe1ria","Estabelece normas or\xe7ament\xe1rias e financeiras suplementares para a complementa\xe7\xe3o de proventos e assist\xeancia da Uni\xe3o aos regimes previdenci\xe1rios dos entes federados.","2026-10-21","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm",null,null,"Outubro / 2026")
D.d6j=new C.lc("Lei Complementar","LC n\xba 214/2025","Institui\xe7\xe3o do IBS e da CBS (Regulamenta\xe7\xe3o da Reforma Tribut\xe1ria)","Institui o Imposto sobre Bens e Servi\xe7os (IBS) e a Contribui\xe7\xe3o sobre Bens e Servi\xe7os (CBS), dispondo sobre o Comit\xea Gestor do IBS e a transi\xe7\xe3o tribut\xe1ria do consumo.","2025-12-15","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm",null,null,"Reforma Tribut\xe1ria")
D.d6m=new C.lc("Lei","Lei n\xba 14.994/2024","Pacote Antifeminic\xeddio: Crime Aut\xf4nomo e Pena de 20 a 40 Anos","Altera o C\xf3digo Penal, a Lei de Execu\xe7\xe3o Penal e a Lei dos Crimes Hediondos para tornar o feminic\xeddio crime aut\xf4nomo, aumentar a pena para 20 a 40 anos e agravar san\xe7\xf5es.","2024-10-10","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14994.htm",null,null,"Penal Rigoroso")
D.d6i=new C.lc("Lei","Lei n\xba 14.811/2024","Combate ao Bullying, Cyberbullying e Prote\xe7\xe3o da Crian\xe7a e Jovem","Institui medidas de prote\xe7\xe3o \xe0 crian\xe7a e ao adolescente contra a viol\xeancia nos estabelecimentos educacionais ou similares, prev\xea a Pol\xedtica Nacional e tipifica o bullying no CP.","2024-01-15","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14811.htm",null,null,"Ambiente Escolar")
D.d6n=new C.lc("Lei","Lei n\xba 14.790/2023","Regulamenta\xe7\xe3o das Apostas Esportivas e Jogos Online (Bets)","Disp\xf5e sobre a modalidade lot\xe9rica denominada apostas de quota fixa, outorga de autoriza\xe7\xe3o a operadores, tributa\xe7\xe3o e regras de jogo respons\xe1vel.","2023-12-30","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14790.htm",null,null,"Marco das Bets")
D.d6g=new C.lc("Lei","Lei n\xba 14.711/2023","Marco Legal das Garantias e Execu\xe7\xf5es Extrajudiciais","Aprimora as regras relativas ao tratamento do cr\xe9dito e garantias, permitindo execu\xe7\xe3o extrajudicial de hipoteca e atua\xe7\xe3o de agentes de garantia.","2023-10-31","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14711.htm",null,null,"Garantias & Cr\xe9dito")
D.d6l=new C.lc("Lei","Lei n\xba 14.611/2023","Igualdade Salarial e de Remunera\xe7\xe3o entre Mulheres e Homens","Disp\xf5e sobre a igualdade salarial e de crit\xe9rios remunerat\xf3rios entre mulheres e homens para a realiza\xe7\xe3o de trabalho de igual valor ou no exerc\xedcio da mesma fun\xe7\xe3o.","2023-07-04","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14611.htm",null,null,"Trabalho & Equidade")
D.d6k=new C.lc("Lei","Lei n\xba 14.532/2023","Tipifica\xe7\xe3o da Inj\xfaria Racial na Lei de Crimes de Racismo","Altera a Lei n\xba 7.716/1989 e o C\xf3digo Penal para tipificar a inj\xfaria racial como crime de racismo, tornando-a inafian\xe7\xe1vel e imprescrit\xedvel.","2023-01-12","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14532.htm",null,null,"Direitos Humanos")
D.a8Y=x([D.d6h,D.d6f,D.d6j,D.d6m,D.d6i,D.d6n,D.d6g,D.d6l,D.d6k],y.f)
D.UE=new C.FB(0,"todos")
D.dC2=new B.aH(D.UE,"Todas",A.o)
D.eqe=new C.FB(1,"emenda")
D.dD7=new B.aH(D.eqe,"Emendas Constitucionais",A.am)
D.eqg=new C.FB(3,"complementar")
D.dDB=new B.aH(D.eqg,"Leis Complementares",A.db)
D.eqf=new C.FB(2,"lei")
D.dCa=new B.aH(D.eqf,"Leis Ordin\xe1rias",A.al)
D.eqh=new C.FB(4,"mp")
D.dBp=new B.aH(D.eqh,"Medidas Provis\xf3rias",A.bW)
D.eqi=new C.FB(5,"decreto")
D.dBS=new B.aH(D.eqi,"Decretos",A.cp)
D.clX=x([D.dC2,D.dD7,D.dDB,D.dCa,D.dBp,D.dBS],B.J("q<+(FB,c,E)>"))
D.cuO=x([],y.f)
D.deN=new B.B(A.hc,A9.BF,null)
D.bto=new B.a4(A.dN,14,E.bE,null,null,null)
D.e2U=new B.o(!0,E.bE,null,null,null,null,12,A.a_,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efW=new B.F("AN\xc1LISE DE IMPACTO JUR\xcdDICO",null,D.e2U,null,null,null,A.w,null,1,null,null)
D.b87=new B.aO(1,A.Q,D.efW,null)
D.cqc=x([D.bto,A.aS,D.b87],y.p)
D.dIZ=new B.aV(A.F,A.d,A.e,A.j,null,A.i,null,0,D.cqc,null)
D.dOc=new B.ao(1/0,1)
D.dPv=new H.da(Ad.atW,null)
D.eeZ=new B.F("Leis do Planalto atualizadas!",null,null,null,null,null,null,null,null,null,null)
D.dQl=new B.ef(D.eeZ,null,null,null,null,null,null,null,null,null,null,null,null,A.ac,!1,null,null,null,A.t,null)
D.dRf=new K.Qw(Q.acS,null,A.o,null,null,A.a5,A.a4,null,null)
D.dWm=new B.o(!0,A4.fx,null,null,null,null,10,A.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYo=new B.o(!0,A.a4,null,null,null,null,14,A.E,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_E=new B.o(!0,A.a4,null,null,null,null,14,null,A.bw,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0o=new B.o(!0,E.bE,null,null,null,null,12,A.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e19=new B.o(!0,A.a5,null,null,null,null,20,A.E,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4X=new B.o(!0,E.bE,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5m=new B.o(!0,A.a5,null,null,null,null,12,A.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e76=new B.o(!0,E.bE,null,null,null,null,11,A.aN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebW=new B.F("Mais recentes primeiro",null,G.br,null,null,null,null,null,null,null,null)
D.edw=new B.F("Acessar no Portal do Planalto",null,A.lz,null,null,null,null,null,null,null,null)
D.eeM=new B.F("Leis rec\xe9m-publicadas no Di\xe1rio Oficial da Uni\xe3o (DOU) e Portal do Planalto",null,G.br,null,null,null,null,null,null,null,null)
D.en8=new B.F("EMENTA OFICIAL",null,Y.axv,null,null,null,null,null,null,null,null)
D.ena=new B.F("Ler Inteiro Teor no App",null,A.lz,null,null,null,null,null,null,null,null)
D.epz=new B.F("Nenhuma lei encontrada para o filtro ou termo pesquisado.",null,Ae.hq,A.I,null,null,null,null,null,null,null)})()};
(a=>{a["b8mVIBkVLzSeTqBL/SVL9UdYV60="]=a.current})($__dart_deferred_initializers__);