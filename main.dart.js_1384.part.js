((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,L,H,I,P,Q,M,F,R,S,T,U,C={
wg(d){var x=d==null?null:A.b.u(J.a7(d))
return x==null?"":x},
ebR(d){var x,w,v,u,t,s,r="tipo_ato",q="texto_completo",p="explicacao",o=J.R(d),n=C.wg(o.h(d,"data_dou")),m=C.wg(o.h(d,"data_publicacao")),l=C.wg(o.h(d,"numero_ato"))
C.wg(o.h(d,"id"))
x=C.wg(o.h(d,r)).length===0?"Lei":C.wg(o.h(d,r))
w=l.length===0?"Ato Normativo":l
v=n.length!==0
if((v?n:m).length>=4)A.b.Y(v?n:m,0,4)
v=C.wg(o.h(d,"ementa")).length===0?"Sem ementa dispon\xedvel no momento.":C.wg(o.h(d,"ementa"))
u=m.length!==0?m:n
t=C.wg(o.h(d,"url"))
s=C.wg(o.h(d,q)).length===0?null:C.wg(o.h(d,q))
return new C.kS(x,w,l,v,u,n,t,s,C.wg(o.h(d,p)).length===0?null:C.wg(o.h(d,p)),null)},
exR(d){var x,w,v,u,t,s,r,q=B.G(D.a7l,y.o),p=B.ay(y.N)
for(x=0;x<9;++x){w=D.a7l[x]
v=B.W("\\s+",!0,!1,!1,!1)
p.E(0,B.aa(w.c.toLowerCase(),v,""))}for(v=J.aj(d);v.q();){u=v.gC(v)
t=u.c
s=B.W("\\s+",!0,!1,!1,!1)
r=B.aa(t.toLowerCase(),s,"")
if(r.length!==0&&p.E(0,r))q.push(u)}A.c.by(q,new C.dvg())
return q},
evm(d,e,f){var x=B.a0(d).i("Y<1>")
x=B.G(new B.Y(d,new C.dsM(e,f),x),x.i("M.E"))
return x},
dsi(d){var x,w=d.length
if(w===0)return"Recente"
x=w>=10?B.a(A.b.Y(d,0,10).split("-"),y.s):[]
if(x.length===3)return B.n(x[2])+"/"+B.n(x[1])+"/"+B.n(x[0])
return d},
dWz(d){var x=d.toLowerCase()
if(A.b.k(x,"emenda constitucional"))return A.ap
if(A.b.k(x,"lei complementar"))return A.d7
if(A.b.k(x,"medida provis\xf3ria")||A.b.k(x,"medida provisoria"))return A.bS
if(A.b.k(x,"decreto"))return A.k0
return A.an},
drt(){var x=0,w=B.l(y.e),v,u,t
var $async$drt=B.h(function(d,e){if(d===1)return B.i(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(A9.Fo("resenha_diaria",!0,A.yX,150,"data_dou","id,tipo_ato,numero_ato,ementa,url,data_publicacao,data_dou,texto_completo,explicacao"),$async$drt)
case 3:u=t.bC(e,C.ey6(),y.o)
u=B.G(u,u.$ti.i("as.E"))
v=u
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$drt,w)},
egE(d){return new C.Jg(d,null)},
kS:function kS(d,e,f,g,h,i,j,k,l,m){var _=this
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
dvg:function dvg(){},
Et:function Et(d,e){this.a=d
this.b=e},
dsM:function dsM(d,e){this.a=d
this.b=e},
Jg:function Jg(d,e){this.d=d
this.a=e},
aRD:function aRD(d,e,f,g){var _=this
_.d=d
_.e=!1
_.f=""
_.r=e
_.w=f
_.x=g
_.c=_.a=null},
d0v:function d0v(d){this.a=d},
d0w:function d0w(d,e){this.a=d
this.b=e},
d0x:function d0x(d){this.a=d},
d0m:function d0m(d){this.a=d},
d0B:function d0B(){},
d0A:function d0A(d,e,f){this.a=d
this.b=e
this.c=f},
d0C:function d0C(d,e){this.a=d
this.b=e},
d0s:function d0s(d,e){this.a=d
this.b=e},
d0t:function d0t(d){this.a=d},
d0r:function d0r(d){this.a=d},
d0o:function d0o(d,e){this.a=d
this.b=e},
d0q:function d0q(d){this.a=d},
d0p:function d0p(d){this.a=d},
d0z:function d0z(d,e){this.a=d
this.b=e},
d0y:function d0y(d,e){this.a=d
this.b=e},
d0n:function d0n(d,e){this.a=d
this.b=e},
d0u:function d0u(d,e){this.a=d
this.b=e},
a_w:function a_w(d,e){this.c=d
this.a=e},
c55:function c55(d,e){this.a=d
this.b=e},
c54:function c54(d){this.a=d},
c56:function c56(d){this.a=d},
c57:function c57(d){this.a=d},
Ys:function Ys(d,e){this.c=d
this.a=e},
bHY:function bHY(){},
bHZ:function bHZ(){},
bI_:function bI_(d){this.a=d},
bI0:function bI0(d){this.a=d},
ayf:function ayf(d,e,f){this.c=d
this.d=e
this.a=f}},D,V,W,X,Y,Z,N,A_,A0,A1,K,A2,E,O,A3,A4,A5,A6,A7,A8,A9,G,Aa,Ab,Ac,Ad,Ae,Af,Ag
J=c[1]
B=c[0]
A=c[2]
L=c[240]
H=c[181]
I=c[188]
P=c[639]
Q=c[693]
M=c[692]
F=c[460]
R=c[772]
S=c[820]
T=c[821]
U=c[288]
C=a.updateHolder(c[48],C)
D=c[819]
V=c[826]
W=c[300]
X=c[577]
Y=c[671]
Z=c[310]
N=c[720]
A_=c[348]
A0=c[722]
A1=c[442]
K=c[233]
A2=c[342]
E=c[446]
O=c[242]
A3=c[458]
A4=c[523]
A5=c[526]
A6=c[309]
A7=c[824]
A8=c[823]
A9=c[214]
G=c[259]
Aa=c[825]
Ab=c[239]
Ac=c[822]
Ad=c[308]
Ae=c[159]
Af=c[251]
Ag=c[547]
C.kS.prototype={}
C.Et.prototype={
N(){return"TipoFiltroNovidades."+this.b}}
C.Jg.prototype={
M(){var x=$.aF()
return new C.aRD(D.cqZ,D.Tb,new B.cR(A.bj,x),new B.eF(0,!0,null,null,null,B.a([],y.F),x))}}
C.aRD.prototype={
a0(){this.a6()
this.byE()
this.PJ()},
p(){var x=this.w
x.a5$=$.aF()
x.a_$=0
this.x.p()
this.a7()},
PJ(){var x=0,w=B.l(y.H),v=1,u=[],t,s,r,q,p
var $async$PJ=B.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.b(B.bk(),$async$PJ)
case 6:t=e
x=7
return B.b(t.aQ("String","radar_novidades_last_seen",new B.aQ(Date.now(),0,!1).cc()),$async$PJ)
case 7:v=1
x=5
break
case 3:v=2
p=u.pop()
s=B.a1(p)
r=B.an(p)
x=5
break
case 2:x=1
break
case 5:return B.j(null,w)
case 1:return B.i(u.at(-1),w)}})
return B.k($async$PJ,w)},
PW(d){return this.bdP(d)},
byE(){return this.PW(!1)},
bdP(d){var x=0,w=B.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$PW=B.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)r.l(new C.d0v(r))
u=4
r.a.toString
x=7
return B.b(C.drt(),$async$PW)
case 7:q=f
if(r.c==null){s=[1]
x=5
break}r.l(new C.d0w(r,q))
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
if(r.c!=null&&d){r.l(new C.d0x(r))
r.c.X(y.q).f.ap(D.dKR)}x=s.pop()
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$PW,w)},
byB(d){var x=this.c
x.toString
B.d6(A.w,null,new C.d0m(d),null,x,!0,!0,!0,A_.dp,null,!1,!1,y.H)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=C.exR(m.d),j=C.evm(k,m.r,m.f),i=B.af(d,A.Z,y.w).w.a.a,h=i>=1024?56:16
if(i>=1280)x=3
else x=i>=768?2:1
w=m.byC(d)
v=y.p
u=B.w(B.a([m.bcs(),A.y,m.bfz(k.length)],v),A.n,l,A.d,A.e,0,A.i)
t=B.q(l,l,A.h,l,l,D.aHJ,l,8,l,l,l,l,l,8)
s=i>=640
r=B.d("Novidades Legislativas do Planalto",l,l,l,l,l,B.ad(l,l,A.a7,l,l,l,l,l,l,l,l,s?18:16,l,l,A.F,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
q=B.p(999)
p=B.ab(A.ap.j(0.3),1)
o=j.length
n=o===1?"ato":"atos"
q=B.a([B.Z(B.w(B.a([B.K(B.a([t,A.Q,new B.bQ(1,A.am,r,l),A.Q,B.q(l,B.d(""+o+" "+n,l,l,l,l,l,D.e_d,l,l,l),A.h,l,l,new B.u(l,l,p,q,l,l,A.k),l,l,l,l,F.fa,l,l,l)],v),A.j,l,A.d,A.e,0,l,l),A.aK,D.e8R],v),A.n,l,A.d,A.e,0,A.i),1)],v)
if(s)A.c.v(q,B.a([m.av0(A.oG,-340),A.aQ,m.av0(A.c0,340)],v))
t=B.K(q,A.n,l,A.d,A.e,0,l,l)
s=Ab.hh(!0,l,m.x,new C.d0A(m,i,j),B.ce(j,0,B.cS(10,"count",y.S),B.a0(j).c).gD(0),l,new B.O(h,0,h,0),l,A.t6,A.G,new C.d0B(),!1)
r=B.a([B.K(B.a([D.bsn,A.Q,B.Z(B.d("TODAS AS PUBLICA\xc7\xd5ES RECENTES ("+j.length+")",l,l,l,l,l,D.dT0,l,l,l),1),D.e69],v),A.j,l,A.d,A.e,0,l,l),A.y],v)
if(j.length===0){q=A.w.j(0.4)
p=B.p(16)
r.push(B.q(l,D.ejB,A.h,l,l,new B.u(q,l,B.ab(A.f.j(0.05),1),p,l,l,A.k),l,l,l,l,A3.hG,l,l,1/0))}v=B.a([new K.di(B.w(B.a([new B.B(new B.O(h,16,h,8),u,l),A.L,new B.B(new B.O(h,0,h,0),t,l),A.Y,new B.ac(l,196,s,l),A.L,new B.B(new B.O(h,0,h,0),B.w(r,A.n,l,A.d,A.e,0,A.i),l)],v),A.j,l,A.d,A.e,0,A.i),l)],v)
u=j.length
if(u!==0)v.push(new B.iT(new B.O(h,0,h,0),Ae.aB_(!0,!0,new B.kW(x,14,14,1,178),new C.d0C(m,j),u),l))
v.push(D.dK3)
return B.bP(w,A.R,K.nW(l,A.r,l,A.E,A.bM,l,l,!1,l,A.t6,A.C,v),l,l,l)},
byC(d){var x=null,w=B.aZ(B.aR(!1,A.D,!0,x,B.au(!1,x,!0,Y.zB,A.au,!0,x,x,x,x,x,x,x,x,x,x,x,new C.d0s(this,d),x,x,x,x,x,x,x),A.h,A.aH,0,x,x,A.au,x,x,A.O),x,x,x),v=A.f.j(0.06),u=A.f.j(0.1),t=this.e,s=t?x:new C.d0t(this)
return L.fJ(B.a([new B.B(S.Z2,B.aR(!1,A.D,!0,x,B.au(!1,x,!0,new B.ac(40,40,t?D.daa:D.br1,x),A.au,!0,x,x,x,x,x,x,x,x,x,x,x,s,x,x,x,x,x,x,x),A.h,v,0,x,x,new B.fE(0,new B.ar(u,1,A.A,-1)),x,x,A.O),x)],y.p),A.R,new C.ayf(B.q(x,x,A.h,A.a2,x,x,x,1,x,x,x,x,x,x),D.dIP,x),!0,0,x,x,new B.B(A.Lc,w,x),72,A.H,D.aWi,64)},
bcs(){var x=this,w=null,v=B.ad(w,w,A.a8.j(0.7),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=x.f.length===0?w:B.aW(w,w,w,w,D.bqh,w,w,new C.d0q(x),w,w,w,w,w),t=A.w.j(0.7)
return B.cU(w,A.u,!1,w,!0,A.r,w,B.cX(),x.w,w,w,w,w,w,2,B.ef(w,w,w,A.oy,w,w,w,w,!0,new B.cd(4,B.p(12),new B.ar(A.f.j(0.1),1,A.A,-1)),w,w,w,w,w,t,!0,w,w,w,w,new B.cd(4,B.p(12),new B.ar(A.o.j(0.5),1,A.A,-1)),w,w,w,w,w,w,w,w,v,"Pesquisar por n\xfamero da lei, ano, data ou ementa...",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,T.Nr,w,w,w,w,w,w,u,w,w,w,w,w,w),A.E,!0,w,w,!0,w,!1,w,A.aL,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.d0r(x),w,w,w,!1,w,w,!1,w,!0,w,A.aq,w,w,w,w,w,w,w,w,w,w,w,Ag.pw,!0,A.ah,w,A.aU,w,w,w,w)},
bfz(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.p,n=B.a([],o)
for(x="Todas ("+d+")",w=0;w<6;++w){v=D.cii[w]
u=v.a
t=q.r===u?v.c:A.w.j(0.7)
s=q.r===u?A.z:new B.ar(A.f.j(0.1),1,A.A,-1)
r=u===D.Tb?x:v.b
u=q.r===u?A.f:A.a8
A.c.v(n,B.a([new B.fn(B.au(!1,p,!0,new B.B(A4.ud,B.d(r,p,p,p,p,p,new B.o(!0,u,p,p,p,p,12,A.aI,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p),A.bb,!0,p,p,p,p,p,p,p,p,p,p,p,new C.d0z(q,v),p,p,p,p,p,p,p),A.O,!1,0,t,p,p,p,new B.ll(s),!0,A.h,A.D,p,p),A.Q],o))}return B.dE(B.K(n,A.j,p,A.d,A.e,0,p,p),p,A.E,p,p,p,p,!1,A.G)},
av0(d,e){var x=null,w=A.f.j(0.1)
return B.aR(!1,A.D,!0,x,B.au(!1,x,!0,new B.ac(32,32,B.al(d,A.a7,x,x,x,16),x),A.au,!0,x,x,x,x,x,x,x,x,x,x,x,new C.d0n(this,e),x,x,x,x,x,x,x),A.h,A.w,0,x,x,new B.fE(0,new B.ar(w,1,A.A,-1)),x,x,A.O)},
aDs(d,e){var x,w,v=null,u=d.b,t=C.dWz(u),s=A.w.j(e?0.85:0.8),r=B.p(16),q=B.p(16),p=B.p(16),o=B.ab(t.j(0.3),1),n=e?new B.b1(A.aW,A.b8,A.T,B.a([t.j(0.1),A.w.j(0.9)],y.O),v,v):v,m=t.j(0.2),l=B.p(999),k=B.ab(t.j(0.4),1)
l=B.q(v,B.d(u,v,1,A.v,v,v,B.ad(v,v,t,v,v,v,v,v,v,v,v,11,v,v,A.aI,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.h,v,v,new B.u(m,v,k,l,v,v,A.k),v,v,v,v,F.fa,v,v,v)
u=e?A.ap.j(0.1):A.f.j(0.05)
m=B.p(6)
k=B.ab(e?A.ap.j(0.2):A.f.j(0.1),1)
x=C.dsi(d.r)
w=y.p
m=B.K(B.a([new B.bQ(1,A.am,l,v),A.Q,B.q(v,B.K(B.a([D.bq2,A.bG,B.d(x,v,v,v,v,v,B.ad(v,v,e?E.bE:A.a7.j(0.9),v,v,v,v,v,v,v,v,11,v,v,A.a_,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),A.j,v,A.d,A.J,0,v,v),A.h,v,v,new B.u(u,v,k,m,v,v,A.k),v,v,v,v,F.fa,v,v,v)],w),A.j,v,A.d,A.e,0,v,v)
u=B.a([m,A.Y,B.d(d.c,v,1,A.v,v,v,B.ad(v,v,A.a7,v,v,v,v,v,v,v,v,e?16:14,v,v,A.F,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w)
if(e&&d.as!=null){m=A.ap.j(0.2)
l=B.p(4)
k=B.ab(A.ap.j(0.3),1)
x=d.as
x.toString
A.c.v(u,B.a([A.al,B.q(v,B.d(x,v,v,v,v,v,D.dQT,v,v,v),A.h,v,v,new B.u(m,v,k,l,v,v,A.k),v,v,v,v,F.fa,v,v,v)],w))}u.push(A.af)
u.push(B.Z(B.d(d.f,v,3,A.v,v,v,B.ad(v,v,A.a8.j(0.9),v,v,v,v,v,v,v,v,12,v,v,v,v,1.55,!0,v,v,v,v,v,v,v,v),v,v,v),1))
m=A.f.j(0.05)
u.push(B.q(v,B.K(B.a([B.Z(B.d(e?"Ver resumo e detalhes":"Ver detalhes",v,v,v,v,v,D.e1j,v,v,v),1),B.q(v,U.iS,A.h,v,v,new B.u(A.f.j(0.05),v,v,v,v,v,A.ad),v,28,v,v,v,v,v,28)],w),A.j,v,A.d,A.e,0,v,v),A.h,v,v,new B.u(v,v,new B.bi(new B.ar(m,1,A.A,-1),A.z,A.z,A.z),v,v,v,A.k),v,v,v,v,Ac.xR,v,v,v))
return B.aR(!1,A.D,!0,r,B.au(!1,q,!0,B.q(v,B.w(u,A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.u(v,v,o,p,v,n,A.k),v,v,v,v,A.ae,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.d0u(this,d),v,v,v,v,v,v,v),A.h,s,0,v,v,v,v,v,A.O)},
byD(d){return this.aDs(d,!1)}}
C.a_w.prototype={
A(d){var x,w,v,u=null,t=this.c,s=t.b,r=C.dWz(s),q=B.af(d,A.Z,y.w).w,p=r.j(0.2),o=B.p(999),n=B.ab(r.j(0.4),1)
o=B.q(u,B.d(s,u,1,A.v,u,u,B.ad(u,u,r,u,u,u,u,u,u,u,u,11,u,u,A.aI,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(p,u,n,o,u,u,A.k),u,u,u,u,F.fa,u,u,u)
n=A.ap.j(0.1)
p=B.p(6)
s=B.ab(A.ap.j(0.2),1)
x=t.r
w=y.p
p=B.a([B.K(B.a([new B.bQ(1,A.am,o,u),A.Q,new B.bQ(1,A.am,B.q(u,B.K(B.a([D.bnp,A.bG,new B.bQ(1,A.am,B.d("Data de Publica\xe7\xe3o: "+C.dsi(x),u,1,A.v,u,u,D.dVP,u,u,u),u)],w),A.j,u,A.d,A.J,0,u,u),A.h,u,u,new B.u(n,u,s,p,u,u,A.k),u,u,u,u,A.eV,u,u,u),u)],w),A.j,u,A.d,A.e,0,u,u),A.al,B.d(t.c,u,u,u,u,u,D.dWx,u,u,u)],w)
s=t.e
if(s.length!==0)p.push(B.d(s,u,u,u,u,u,Af.auD,u,u,u))
s=B.w(p,A.n,u,A.d,A.e,0,A.i)
p=A.f.j(0.03)
o=B.p(12)
n=B.ab(A.f.j(0.05),1)
o=B.q(u,B.K(B.a([D.brj,A.Q,D.b5A,B.d(C.dsi(x),u,u,u,u,u,D.e_A,u,u,u)],w),A.j,u,A.d,A.e,0,u,u),A.h,u,u,new B.u(p,u,n,o,u,u,A.k),u,u,u,u,A.b5,u,u,u)
n=A.f.j(0.03)
p=B.p(12)
x=B.ab(A.f.j(0.05),1)
p=B.a([o,A.L,D.ehf,A.al,B.q(u,B.d(t.f,u,u,u,u,u,B.ad(u,u,A.a7.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(n,u,x,p,u,u,A.k),u,u,u,u,A.bc,u,u,u)],w)
o=t.z
if(o!=null){n=A.ap.j(0.06)
x=B.p(12)
v=B.ab(A.ap.j(0.2),1)
A.c.v(p,B.a([A.L,D.dDT,A.al,B.q(u,B.d(I.L4(o),u,u,u,u,u,B.ad(u,u,A.a7.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(n,u,v,x,u,u,A.k),u,u,u,u,A.bc,u,u,u)],w))}p=B.bv(!0,u,p,u,u,A.aq,u,u,A.C,!1)
o=B.a([],w)
if(t.y!=null)o.push(B.Z(O.d3(D.bsw,u,D.ehi,new C.c55(this,d),B.bW(A.jn,u,u,u,u,A.f,u,A.lk,u,u,u,u,u,u)),1))
else if(t.x.length!==0)o.push(B.Z(O.d3(A8.Dy,u,D.e7E,new C.c56(this),B.bW(A.jn,u,u,u,u,A.f,u,A.lk,u,u,u,u,u,u)),1))
o.push(A.S)
o.push(B.hz(X.Ah,u,new C.c57(d),B.hJ(u,u,u,u,u,u,u,u,u,A.a7,u,A.lk,u,u,u,new B.ar(A.f.j(0.1),1,A.A,-1),u,u,u,u)))
return new B.bd(new B.aB(0,1/0,0,q.a.b*0.88),B.w(B.a([new B.B(A0.Lv,s,u),A5.n9,new B.bQ(1,A.am,p,u),B.q(u,B.K(o,A.j,u,A.d,A.e,0,u,u),A.h,u,u,R.o4,u,u,u,u,A.ae,u,u,u)],w),A.j,u,A.d,A.J,0,A.i),u)}}
C.Ys.prototype={
A(d){var x,w,v,u,t,s,r,q=null,p=this.c,o=p.y
if(o==null)o=""
o=A.b.e_(o,B.W("\\n\\s*\\n",!0,!1,!1,!1))
o=new B.a8(o,new C.bHY(),B.a0(o).i("a8<1,c>")).bC(0,new C.bHZ())
x=B.G(o,o.$ti.i("M.E"))
o=B.aW(q,q,q,q,D.bpf,q,q,new C.bI_(d),q,q,q,q,q)
w=y.p
v=B.w(B.a([B.d(p.c,q,1,A.v,q,q,A6.Hj,q,q,q),B.d(p.b+" \xb7 "+C.dsi(p.r),q,1,A.v,q,q,G.bu,q,q,q)],w),A.n,q,A.d,A.J,0,A.i)
u=B.a([],w)
if(p.x.length!==0)u.push(B.aW(q,q,q,q,D.bqu,q,q,new C.bI0(this),q,q,q,"Acessar no Portal do Planalto",q))
o=L.fJ(u,A.R,D.dLK,q,0,q,q,o,q,A.H,v,q)
v=B.a([B.d(p.f,q,q,q,q,q,D.dV6,q,q,q),A.L],w)
for(u=x.length,t=0;t<x.length;x.length===u||(0,B.J)(x),++t){s=x[t]
r=A.a7.j(0.92)
A.c.v(v,B.a([B.d(s,q,q,q,q,q,new B.o(!0,r,q,q,q,q,15,q,q,q,q,q,1.65,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),A.y],w))}v=B.bv(!0,q,v,q,q,M.qt,q,q,A.C,!1)
p=p.z
p=p==null?"Sem an\xe1lise de impacto para este ato ainda.":I.L4(p)
return H.dAv(B.bP(o,A.R,H.dCT(B.a([v,B.bv(!0,q,B.a([B.d(p,q,q,q,q,q,B.ad(q,q,A.a7.j(0.92),q,q,q,q,q,q,q,q,15,q,q,q,q,1.65,!0,q,q,q,q,q,q,q,q),q,q,q)],w),q,q,M.qt,q,q,A.C,!1)],w)),q,q,q),2)}}
C.ayf.prototype={
A(d){return this.c},
gzJ(){return this.d}}
var z=a.updateTypes(["t(kS,kS)","A(kS)","a_w(E)","Ys(E)","kS(U<c,@>)"])
C.dvg.prototype={
$2(d,e){var x,w=d.r
w=w.length!==0?w:d.w
x=e.r
return A.b.ag(x.length!==0?x:e.w,w)},
$S:z+0}
C.dsM.prototype={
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
case 0:break}x=A.b.u(this.b).toLowerCase()
if(x.length===0)return!0
return A.b.k(d.c.toLowerCase(),x)||A.b.k(d.e.toLowerCase(),x)||A.b.k(d.f.toLowerCase(),x)||A.b.k(v.toLowerCase(),x)||A.b.k(d.r,x)},
$S:z+1}
C.d0v.prototype={
$0(){return this.a.e=!0},
$S:0}
C.d0w.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.d0x.prototype={
$0(){return this.a.e=!1},
$S:0}
C.d0m.prototype={
$1(d){return new C.a_w(this.a,null)},
$S:z+2}
C.d0B.prototype={
$2(d,e){return A.ck},
$S:12}
C.d0A.prototype={
$2(d,e){var x=this.b
x=x>=640?350:x*0.84
return new B.ac(x,null,this.a.aDs(this.c[e],!0),null)},
$S:12}
C.d0C.prototype={
$2(d,e){return this.a.byD(this.b[e])},
$S:24}
C.d0s.prototype={
$0(){return B.n9(this.b,this.a.a.d)},
$S:0}
C.d0t.prototype={
$0(){return this.a.PW(!0)},
$S:0}
C.d0r.prototype={
$1(d){var x=this.a
return x.l(new C.d0o(x,d))},
$S:2}
C.d0o.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.d0q.prototype={
$0(){var x=this.a
x.w.cA(0,A.ch)
x.l(new C.d0p(x))},
$S:0}
C.d0p.prototype={
$0(){return this.a.f=""},
$S:0}
C.d0z.prototype={
$0(){var x=this.a
return x.l(new C.d0y(x,this.b))},
$S:0}
C.d0y.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.d0n.prototype={
$0(){var x,w=this.a.x,v=w.gbF(0).at
v.toString
x=A.c.gd2(w.f).Q
x.toString
return w.f8(A.l.Z(v+this.b,0,x),A.dF,A.jq)},
$S:0}
C.d0u.prototype={
$0(){return this.a.byB(this.b)},
$S:0}
C.c55.prototype={
$0(){var x,w=this.b
B.ai(w,!1).aG(null)
x=B.bs(new C.c54(this.a),null,y.z)
B.ai(w,!1).aq(x)},
$S:0}
C.c54.prototype={
$1(d){return new C.Ys(this.a.c,null)},
$S:z+3}
C.c56.prototype={
$0(){return B.i0(B.d4(this.a.c.x,0,null),A.dU,null)},
$S:0}
C.c57.prototype={
$0(){B.ai(this.a,!1).aG(null)
return null},
$S:0}
C.bHY.prototype={
$1(d){return I.L4(A.b.u(d))},
$S:7}
C.bHZ.prototype={
$1(d){return d.length!==0},
$S:1}
C.bI_.prototype={
$0(){return B.hi(this.a)},
$S:0}
C.bI0.prototype={
$0(){return B.i0(B.d4(this.a.c.x,0,null),A.dU,null)},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"ey6","ebR",4)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.kS,B.P)
w(B.cG,[C.dvg,C.d0B,C.d0A,C.d0C])
x(C.Et,B.eQ)
w(B.bV,[C.dsM,C.d0m,C.d0r,C.c54,C.bHY,C.bHZ])
x(C.Jg,B.X)
x(C.aRD,B.a6)
w(B.cg,[C.d0v,C.d0w,C.d0x,C.d0s,C.d0t,C.d0o,C.d0q,C.d0p,C.d0z,C.d0y,C.d0n,C.d0u,C.c55,C.c56,C.c57,C.bI_,C.bI0])
w(B.a2,[C.a_w,C.Ys,C.ayf])})()
B.bH(b.typeUniverse,JSON.parse('{"a_w":{"a2":[],"m":[]},"Ys":{"a2":[],"m":[]},"Jg":{"X":[],"m":[]},"aRD":{"a6":["Jg"]},"ayf":{"a2":[],"m":[]}}'))
var y=(function rtii(){var x=B.H
return{O:x("r<C>"),f:x("r<kS>"),F:x("r<fY>"),s:x("r<c>"),p:x("r<m>"),e:x("L<kS>"),w:x("d7"),o:x("kS"),N:x("c"),q:x("f5"),z:x("@"),S:x("t"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aHJ=new B.u(E.bE,null,null,null,null,null,A.ad)
D.eh6=new B.D("Novidades",null,W.Sv,null,null,null,A.v,null,1,null,null)
D.ecZ=new B.D("Leis e atos normativos publicados no Portal do Planalto com datas oficiais",null,G.bu,null,null,null,A.v,null,1,null,null)
D.cJu=x([D.eh6,D.ecZ],y.p)
D.aWi=new B.e8(A.C,A.d,A.J,A.j,null,A.i,null,0,D.cJu,null)
D.egL=new B.D("Fonte: Di\xe1rio Oficial da Uni\xe3o / Portal do Planalto",null,G.bu,null,null,null,null,null,null,null,null)
D.b5A=new B.aN(1,A.P,D.egL,null)
D.bnp=new B.a3(N.yd,14,E.bE,null,null,null)
D.bpf=new B.a3(A.eL,null,A.a7,null,null,null)
D.bq2=new B.a3(N.yd,12,E.bE,null,null,null)
D.bqh=new B.a3(A.cN,16,A.a8,null,null,null)
D.bqu=new B.a3(P.hj,20,A.a8,null,null,null)
D.br1=new B.a3(Z.hk,16,A.a8,null,null,null)
D.brj=new B.a3(A1.nk,16,E.bE,null,null,null)
D.bsn=new B.a3(A.l_,16,E.bE,null,null,null)
D.bsw=new B.a3(A.b6,16,null,null,null,null)
D.d20=new C.kS("Emenda Constitucional","EC n\xba 140/2026","Aposentadoria Especial de Agentes de Sa\xfade e Endemias","Altera o art. 198 da CF para dispor sobre a aposentadoria especial, o adicional de insalubridade e a regulariza\xe7\xe3o de v\xednculos dos Agentes Comunit\xe1rios de Sa\xfade e de Combate \xe0s Endemias.","2026-10-18","","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc140.htm",null,null,"Rec\xe9m Promulgada")
D.d1Z=new C.kS("Lei Complementar","LC n\xba 238/2026","Normas Complementares de Assist\xeancia Financeira Previdenci\xe1ria","Estabelece normas or\xe7ament\xe1rias e financeiras suplementares para a complementa\xe7\xe3o de proventos e assist\xeancia da Uni\xe3o aos regimes previdenci\xe1rios dos entes federados.","2026-10-21","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm",null,null,"Outubro / 2026")
D.d22=new C.kS("Lei Complementar","LC n\xba 214/2025","Institui\xe7\xe3o do IBS e da CBS (Regulamenta\xe7\xe3o da Reforma Tribut\xe1ria)","Institui o Imposto sobre Bens e Servi\xe7os (IBS) e a Contribui\xe7\xe3o sobre Bens e Servi\xe7os (CBS), dispondo sobre o Comit\xea Gestor do IBS e a transi\xe7\xe3o tribut\xe1ria do consumo.","2025-12-15","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm",null,null,"Reforma Tribut\xe1ria")
D.d25=new C.kS("Lei","Lei n\xba 14.994/2024","Pacote Antifeminic\xeddio: Crime Aut\xf4nomo e Pena de 20 a 40 Anos","Altera o C\xf3digo Penal, a Lei de Execu\xe7\xe3o Penal e a Lei dos Crimes Hediondos para tornar o feminic\xeddio crime aut\xf4nomo, aumentar a pena para 20 a 40 anos e agravar san\xe7\xf5es.","2024-10-10","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14994.htm",null,null,"Penal Rigoroso")
D.d21=new C.kS("Lei","Lei n\xba 14.811/2024","Combate ao Bullying, Cyberbullying e Prote\xe7\xe3o da Crian\xe7a e Jovem","Institui medidas de prote\xe7\xe3o \xe0 crian\xe7a e ao adolescente contra a viol\xeancia nos estabelecimentos educacionais ou similares, prev\xea a Pol\xedtica Nacional e tipifica o bullying no CP.","2024-01-15","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14811.htm",null,null,"Ambiente Escolar")
D.d26=new C.kS("Lei","Lei n\xba 14.790/2023","Regulamenta\xe7\xe3o das Apostas Esportivas e Jogos Online (Bets)","Disp\xf5e sobre a modalidade lot\xe9rica denominada apostas de quota fixa, outorga de autoriza\xe7\xe3o a operadores, tributa\xe7\xe3o e regras de jogo respons\xe1vel.","2023-12-30","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14790.htm",null,null,"Marco das Bets")
D.d2_=new C.kS("Lei","Lei n\xba 14.711/2023","Marco Legal das Garantias e Execu\xe7\xf5es Extrajudiciais","Aprimora as regras relativas ao tratamento do cr\xe9dito e garantias, permitindo execu\xe7\xe3o extrajudicial de hipoteca e atua\xe7\xe3o de agentes de garantia.","2023-10-31","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14711.htm",null,null,"Garantias & Cr\xe9dito")
D.d24=new C.kS("Lei","Lei n\xba 14.611/2023","Igualdade Salarial e de Remunera\xe7\xe3o entre Mulheres e Homens","Disp\xf5e sobre a igualdade salarial e de crit\xe9rios remunerat\xf3rios entre mulheres e homens para a realiza\xe7\xe3o de trabalho de igual valor ou no exerc\xedcio da mesma fun\xe7\xe3o.","2023-07-04","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14611.htm",null,null,"Trabalho & Equidade")
D.d23=new C.kS("Lei","Lei n\xba 14.532/2023","Tipifica\xe7\xe3o da Inj\xfaria Racial na Lei de Crimes de Racismo","Altera a Lei n\xba 7.716/1989 e o C\xf3digo Penal para tipificar a inj\xfaria racial como crime de racismo, tornando-a inafian\xe7\xe1vel e imprescrit\xedvel.","2023-01-12","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14532.htm",null,null,"Direitos Humanos")
D.a7l=x([D.d20,D.d1Z,D.d22,D.d25,D.d21,D.d26,D.d2_,D.d24,D.d23],y.f)
D.Tb=new C.Et(0,"todos")
D.dxd=new B.aH(D.Tb,"Todas",A.o)
D.ekd=new C.Et(1,"emenda")
D.dyj=new B.aH(D.ekd,"Emendas Constitucionais",A.ap)
D.ekf=new C.Et(3,"complementar")
D.dyN=new B.aH(D.ekf,"Leis Complementares",A.d7)
D.eke=new C.Et(2,"lei")
D.dxl=new B.aH(D.eke,"Leis Ordin\xe1rias",A.an)
D.ekg=new C.Et(4,"mp")
D.dwC=new B.aH(D.ekg,"Medidas Provis\xf3rias",A.bS)
D.ekh=new C.Et(5,"decreto")
D.dx3=new B.aH(D.ekh,"Decretos",A.k0)
D.cii=x([D.dxd,D.dyj,D.dyN,D.dxl,D.dwC,D.dx3],B.H("r<+(Et,c,C)>"))
D.cqZ=x([],y.f)
D.daa=new B.B(A.eU,A7.B7,null)
D.bqp=new B.a3(A.dw,14,E.bE,null,null,null)
D.dYo=new B.o(!0,E.bE,null,null,null,null,12,A.a_,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ea_=new B.D("AN\xc1LISE DE IMPACTO JUR\xcdDICO",null,D.dYo,null,null,null,A.v,null,1,null,null)
D.b5f=new B.aN(1,A.P,D.ea_,null)
D.cmq=x([D.bqp,A.aQ,D.b5f],y.p)
D.dDT=new B.aV(A.G,A.d,A.e,A.j,null,A.i,null,0,D.cmq,null)
D.dIP=new B.ap(1/0,1)
D.dK3=new K.di(Aa.arQ,null)
D.e95=new B.D("Leis do Planalto atualizadas!",null,null,null,null,null,null,null,null,null,null)
D.dKR=new B.eh(D.e95,null,null,null,null,null,null,null,null,null,null,null,null,A.a3,!1,null,null,null,A.r,null)
D.dLK=new H.Pa(Q.ab8,A.o,null,null,A.a7,A.a8,null)
D.dQT=new B.o(!0,A2.ft,null,null,null,null,10,A.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dT0=new B.o(!0,A.a8,null,null,null,null,14,A.F,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dV6=new B.o(!0,A.a8,null,null,null,null,14,null,A.bw,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVP=new B.o(!0,E.bE,null,null,null,null,12,A.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWx=new B.o(!0,A.a7,null,null,null,null,20,A.F,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_d=new B.o(!0,E.bE,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_A=new B.o(!0,A.a7,null,null,null,null,12,A.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1j=new B.o(!0,E.bE,null,null,null,null,11,A.aI,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e69=new B.D("Mais recentes primeiro",null,G.bu,null,null,null,null,null,null,null,null)
D.e7E=new B.D("Acessar no Portal do Planalto",null,A.lp,null,null,null,null,null,null,null,null)
D.e8R=new B.D("Leis rec\xe9m-publicadas no Di\xe1rio Oficial da Uni\xe3o (DOU) e Portal do Planalto",null,G.bu,null,null,null,null,null,null,null,null)
D.ehf=new B.D("EMENTA OFICIAL",null,V.avh,null,null,null,null,null,null,null,null)
D.ehi=new B.D("Ler Inteiro Teor no App",null,A.lp,null,null,null,null,null,null,null,null)
D.ejB=new B.D("Nenhuma lei encontrada para o filtro ou termo pesquisado.",null,Ad.ha,A.K,null,null,null,null,null,null,null)})()};
(a=>{a["Ju5gstHqxOl95onaV2YO9U1vuVE="]=a.current})($__dart_deferred_initializers__);