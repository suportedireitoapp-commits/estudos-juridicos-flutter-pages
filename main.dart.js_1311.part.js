((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,O,P,Q,R,S,T,U,K,V,W,L,X,Y,F,C={
wW(d){var x=d==null?null:A.b.q(J.a2(d))
return x==null?"":x},
esw(d){var x,w,v,u,t,s,r="tipo_ato",q="texto_completo",p="explicacao",o=J.P(d),n=C.wW(o.h(d,"data_dou")),m=C.wW(o.h(d,"data_publicacao")),l=C.wW(o.h(d,"numero_ato"))
C.wW(o.h(d,"id"))
x=C.wW(o.h(d,r)).length===0?"Lei":C.wW(o.h(d,r))
w=l.length===0?"Ato Normativo":l
v=n.length!==0
if((v?n:m).length>=4)A.b.Z(v?n:m,0,4)
v=C.wW(o.h(d,"ementa")).length===0?"Sem ementa dispon\xedvel no momento.":C.wW(o.h(d,"ementa"))
u=m.length!==0?m:n
t=C.wW(o.h(d,"url"))
s=C.wW(o.h(d,q)).length===0?null:C.wW(o.h(d,q))
return new C.lf(x,w,l,v,u,n,t,s,C.wW(o.h(d,p)).length===0?null:C.wW(o.h(d,p)),null)},
ePf(d){var x,w,v,u,t,s,r,q=B.G(D.a8J,y.o),p=B.au(y.N)
for(x=0;x<9;++x){w=D.a8J[x]
v=B.R("\\s+",!0,!1,!1,!1)
p.E(0,B.a6(w.c.toLowerCase(),v,""))}for(v=J.aj(d);v.t();){u=v.gC(v)
t=u.c
s=B.R("\\s+",!0,!1,!1,!1)
r=B.a6(t.toLowerCase(),s,"")
if(r.length!==0&&p.E(0,r))q.push(u)}A.c.b9(q,new C.dKn())
return q},
eMC(d,e,f){var x=B.a3(d).i("S<1>")
x=B.G(new B.S(d,new C.dHG(e,f),x),x.i("J.E"))
return x},
dH4(d){var x,w=d.length
if(w===0)return"Recente"
x=w>=10?B.a(A.b.Z(d,0,10).split("-"),y.s):[]
if(x.length===3)return B.n(x[2])+"/"+B.n(x[1])+"/"+B.n(x[0])
return d},
ebP(d){var x=d.toLowerCase()
if(A.b.k(x,"emenda constitucional"))return A.aj
if(A.b.k(x,"lei complementar"))return A.dm
if(A.b.k(x,"medida provis\xf3ria")||A.b.k(x,"medida provisoria"))return A.bU
if(A.b.k(x,"decreto"))return A.cq
return A.ai},
dGc(){var x=0,w=B.l(y.e),v,u,t
var $async$dGc=B.h(function(d,e){if(d===1)return B.i(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(Ae.Mo("resenha_diaria",!0,A.GB,150,"data_dou","id,tipo_ato,numero_ato,ementa,url,data_publicacao,data_dou,texto_completo,explicacao"),$async$dGc)
case 3:u=t.bB(e,C.ePx(),y.o)
u=B.G(u,u.$ti.i("at.E"))
v=u
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$dGc,w)},
exi(d){return new C.KI(d,null)},
lf:function lf(d,e,f,g,h,i,j,k,l,m){var _=this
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
dKn:function dKn(){},
FH:function FH(d,e){this.a=d
this.b=e},
dHG:function dHG(d,e){this.a=d
this.b=e},
KI:function KI(d,e){this.d=d
this.a=e},
aUs:function aUs(d,e,f,g){var _=this
_.d=d
_.e=!1
_.f=""
_.r=e
_.w=f
_.x=g
_.c=_.a=null},
dcE:function dcE(d){this.a=d},
dcF:function dcF(d,e){this.a=d
this.b=e},
dcG:function dcG(d){this.a=d},
dcv:function dcv(d){this.a=d},
dcK:function dcK(){},
dcJ:function dcJ(d,e,f){this.a=d
this.b=e
this.c=f},
dcL:function dcL(d,e){this.a=d
this.b=e},
dcB:function dcB(d,e){this.a=d
this.b=e},
dcC:function dcC(d){this.a=d},
dcA:function dcA(d){this.a=d},
dcx:function dcx(d,e){this.a=d
this.b=e},
dcz:function dcz(d){this.a=d},
dcy:function dcy(d){this.a=d},
dcI:function dcI(d,e){this.a=d
this.b=e},
dcH:function dcH(d,e){this.a=d
this.b=e},
dcw:function dcw(d,e){this.a=d
this.b=e},
dcD:function dcD(d,e){this.a=d
this.b=e},
a0Y:function a0Y(d,e){this.c=d
this.a=e},
caE:function caE(d,e){this.a=d
this.b=e},
caD:function caD(d){this.a=d},
caF:function caF(d){this.a=d},
caG:function caG(d){this.a=d},
ZV:function ZV(d,e){this.c=d
this.a=e},
bMQ:function bMQ(){},
bMR:function bMR(){},
bMS:function bMS(d){this.a=d},
bMT:function bMT(d){this.a=d},
aAo:function aAo(d,e,f){this.c=d
this.d=e
this.a=f}},D,Z,A_,A0,A1,A2,M,A3,N,A4,A5,E,H,A6,A7,A8,A9,Aa,Ab,Ac,Ad,Ae,I,G,Af
J=c[1]
B=c[0]
A=c[2]
O=c[287]
P=c[320]
Q=c[578]
R=c[836]
S=c[102]
T=c[835]
U=c[715]
K=c[171]
V=c[568]
W=c[311]
L=c[714]
X=c[158]
Y=c[839]
F=c[456]
C=a.updateHolder(c[52],C)
D=c[834]
Z=c[785]
A_=c[301]
A0=c[605]
A1=c[349]
A2=c[703]
M=c[246]
A3=c[740]
N=c[741]
A4=c[743]
A5=c[441]
E=c[279]
H=c[228]
A6=c[340]
A7=c[454]
A8=c[545]
A9=c[519]
Aa=c[265]
Ab=c[838]
Ac=c[244]
Ad=c[837]
Ae=c[211]
I=c[201]
G=c[260]
Af=c[253]
C.lf.prototype={}
C.FH.prototype={
R(){return"TipoFiltroNovidades."+this.b}}
C.KI.prototype={
K(){return new C.aUs(D.cu2,D.Uz,new B.ci(A.aS,$.aD()),B.i9(0,!0,null,null))}}
C.aUs.prototype={
a2(){this.a7()
this.bCO()
this.QC()},
p(){var x=this.w
x.a1$=$.aD()
x.Y$=0
this.x.p()
this.a5()},
QC(){var x=0,w=B.l(y.H),v=1,u=[],t,s,r,q,p
var $async$QC=B.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.b(B.bj(),$async$QC)
case 6:t=e
x=7
return B.b(t.aP("String","radar_novidades_last_seen",new B.aK(Date.now(),0,!1).c4()),$async$QC)
case 7:v=1
x=5
break
case 3:v=2
p=u.pop()
s=B.a0(p)
r=B.ak(p)
x=5
break
case 2:x=1
break
case 5:return B.j(null,w)
case 1:return B.i(u.at(-1),w)}})
return B.k($async$QC,w)},
QR(d){return this.bhi(d)},
bCO(){return this.QR(!1)},
bhi(d){var x=0,w=B.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$QR=B.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)r.l(new C.dcE(r))
u=4
r.a.toString
x=7
return B.b(C.dGc(),$async$QR)
case 7:q=f
if(r.c==null){s=[1]
x=5
break}r.l(new C.dcF(r,q))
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
if(r.c!=null&&d){r.l(new C.dcG(r))
r.c.a_(y.q).f.aJ(D.dQ8)}x=s.pop()
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$QR,w)},
bCL(d){var x=null,w=this.c
w.toString
B.dl(A.x,x,new C.dcv(d),x,w,!0,!0,!0,A1.dI,x,x,!1,!1,y.H)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=C.ePf(m.d),j=C.eMC(k,m.r,m.f),i=B.ab(d,A.T,y.w).w.a.a,h=i>=1024?56:16
if(i>=1280)x=3
else x=i>=768?2:1
w=m.bCM(d)
v=y.p
u=B.x(B.a([m.bfH(),A.z,m.bja(k.length)],v),A.n,l,A.d,A.e,0,A.i)
t=B.r(l,l,A.h,l,l,D.aJq,l,8,l,l,l,l,l,8)
s=i>=640
r=B.d("Novidades Legislativas do Planalto",l,l,l,l,l,B.ae(l,l,A.a4,l,l,l,l,l,l,l,l,s?18:16,l,l,A.q,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
q=B.p(999)
p=B.ah(A.aj.j(0.3),1)
o=j.length
n=o===1?"ato":"atos"
q=B.a([B.Z(B.x(B.a([B.M(B.a([t,A.O,new B.bU(1,A.am,r,l),A.O,B.r(l,B.d(""+o+" "+n,l,l,l,l,l,D.e3o,l,l,l),A.h,l,l,new B.u(l,l,p,q,l,l,A.k),l,l,l,l,F.fd,l,l,l)],v),A.j,l,A.d,A.e,0,l,l),A.aD,D.ecS],v),A.n,l,A.d,A.e,0,A.i),1)],v)
if(s)A.c.v(q,B.a([m.awU(A.uO,-340),A.aL,m.awU(A.bY,340)],v))
t=B.M(q,A.n,l,A.d,A.e,0,l,l)
s=Ac.fU(!0,l,m.x,new C.dcJ(m,i,j),B.c3(j,0,B.cx(10,"count",y.S),B.a3(j).c).gD(0),l,new B.O(h,0,h,0),l,A.pW,A.F,new C.dcK(),!1)
r=B.a([B.M(B.a([D.buI,A.O,B.Z(B.d("TODAS AS PUBLICA\xc7\xd5ES RECENTES ("+j.length+")",l,l,l,l,l,D.e1M,l,l,l),1),D.e9O],v),A.j,l,A.d,A.e,0,l,l),A.z],v)
if(j.length===0){q=A.x.j(0.4)
p=B.p(16)
r.push(B.r(l,D.enQ,A.h,l,l,new B.u(q,l,B.ah(A.f.j(0.05),1),p,l,l,A.k),l,l,l,l,A7.iH,l,l,1/0))}v=B.a([new H.da(B.x(B.a([new B.B(new B.O(h,16,h,8),u,l),A.K,new B.B(new B.O(h,0,h,0),t,l),A.X,new B.ac(l,196,s,l),A.K,new B.B(new B.O(h,0,h,0),B.x(r,A.n,l,A.d,A.e,0,A.i),l)],v),A.j,l,A.d,A.e,0,A.i),l)],v)
u=j.length
if(u!==0)v.push(new B.ip(new B.O(h,0,h,0),X.aDd(!0,!0,new B.kC(x,14,14,1,178),new C.dcL(m,j),u),l))
v.push(D.dPj)
return B.by(w,A.L,H.nO(l,l,l,A.pW,v),l,l,l)},
bCM(d){var x=null,w=B.aR(new B.dL(new C.dcB(this,d),"Voltar",x),x,x,x),v=A.f.j(0.06),u=A.f.j(0.1),t=this.e,s=t?x:new C.dcC(this)
return B.f_(B.a([new B.B(T.a_e,B.aX(!1,A.G,!0,x,B.aA(!1,x,!0,new B.ac(40,40,t?D.dei:D.btl,x),A.b1,!0,x,x,x,x,x,x,x,x,x,x,x,s,x,x,x,x,x,x,x),A.h,v,0,x,x,new B.hf(0,new B.as(u,1,A.D,-1)),x,x,A.S),x)],y.p),A.L,new C.aAo(B.r(x,x,A.h,A.a0,x,x,x,1,x,x,x,x,x,x),D.dO0,x),!0,0,x,x,new B.B(A.Do,w,x),72,A.J,D.aXS,64)},
bfH(){var x=this,w=null,v=B.ae(w,w,A.a5.j(0.7),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=x.f.length===0?w:B.b5(w,w,w,w,D.bsD,w,w,new C.dcz(x),w,w,w,"Limpar busca",w),t=A.x.j(0.7)
return B.cT(w,A.t,!1,w,!0,A.v,w,B.cW(),x.w,w,w,w,w,w,2,B.ea(w,w,w,A.oN,w,w,w,w,!0,new B.cb(4,B.p(12),new B.as(A.f.j(0.1),1,A.D,-1)),w,w,w,w,w,t,!0,w,w,w,w,new B.cb(4,B.p(12),new B.as(A.o.j(0.5),1,A.D,-1)),w,w,w,w,w,w,w,w,v,"Pesquisar por n\xfamero da lei, ano, data ou ementa...",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,R.OR,w,w,w,w,w,w,u,w,w,w,w,w,w),A.H,!0,w,w,!0,w,!1,w,A.aH,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.dcA(x),w,w,w,!1,w,w,!1,w,!0,w,A.ak,w,w,w,w,w,w,w,w,w,w,w,Q.pN,!0,A.ag,w,A.aQ,w,w,w,w)},
bja(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.p,n=B.a([],o)
for(x="Todas ("+d+")",w=0;w<6;++w){v=D.clf[w]
u=v.a
t=q.r===u?v.c:A.x.j(0.7)
s=q.r===u?A.A:new B.as(A.f.j(0.1),1,A.D,-1)
r=u===D.Uz?x:v.b
u=q.r===u?A.f:A.a5
A.c.v(n,B.a([new B.fZ(B.aA(!1,p,!0,new B.B(A2.y4,B.d(r,p,p,p,p,p,new B.t(!0,u,p,p,p,p,12,A.q,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p),A.b0,!0,p,p,p,p,p,p,p,p,p,p,p,new C.dcI(q,v),p,p,p,p,p,p,p),A.S,!1,0,t,p,p,p,new B.kT(s),!0,A.h,A.G,p,p),A.O],o))}return B.dJ(B.M(n,A.j,p,A.d,A.e,0,p,p),p,A.H,p,p,p,p,!1,A.F)},
awU(d,e){var x=null,w=A.f.j(0.1)
return B.aX(!1,A.G,!0,x,B.aA(!1,x,!0,new B.ac(32,32,B.al(d,A.a4,x,x,x,16),x),A.b1,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dcw(this,e),x,x,x,x,x,x,x),A.h,A.x,0,x,x,new B.hf(0,new B.as(w,1,A.D,-1)),x,x,A.S)},
aFH(d,e){var x,w,v=null,u=d.b,t=C.ebP(u),s=A.x.j(e?0.85:0.8),r=B.p(16),q=B.p(16),p=B.p(16),o=B.ah(t.j(0.3),1),n=e?new B.aY(A.aT,A.b4,A.Q,B.a([t.j(0.1),A.x.j(0.9)],y.O),v,v):v,m=t.j(0.2),l=B.p(999),k=B.ah(t.j(0.4),1)
l=B.r(v,B.d(u,v,1,A.y,v,v,B.ae(v,v,t,v,v,v,v,v,v,v,v,11,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.h,v,v,new B.u(m,v,k,l,v,v,A.k),v,v,v,v,F.fd,v,v,v)
u=e?A.aj.j(0.1):A.f.j(0.05)
m=B.p(6)
k=B.ah(e?A.aj.j(0.2):A.f.j(0.1),1)
x=C.dH4(d.r)
w=y.p
m=B.M(B.a([new B.bU(1,A.am,l,v),A.O,B.r(v,B.M(B.a([D.bso,A.bB,B.d(x,v,v,v,v,v,B.ae(v,v,e?E.bC:A.a4.j(0.9),v,v,v,v,v,v,v,v,11,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),A.j,v,A.d,A.E,0,v,v),A.h,v,v,new B.u(u,v,k,m,v,v,A.k),v,v,v,v,F.fd,v,v,v)],w),A.j,v,A.d,A.e,0,v,v)
u=B.a([m,A.X,B.d(d.c,v,1,A.y,v,v,B.ae(v,v,A.a4,v,v,v,v,v,v,v,v,e?16:14,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w)
if(e&&d.as!=null){m=A.aj.j(0.2)
l=B.p(4)
k=B.ah(A.aj.j(0.3),1)
x=d.as
x.toString
A.c.v(u,B.a([A.ah,B.r(v,B.d(x,v,v,v,v,v,D.e4X,v,v,v),A.h,v,v,new B.u(m,v,k,l,v,v,A.k),v,v,v,v,F.fd,v,v,v)],w))}u.push(A.aa)
u.push(B.Z(B.d(d.f,v,3,A.y,v,v,B.ae(v,v,A.a5.j(0.9),v,v,v,v,v,v,v,v,12,v,v,v,v,1.55,!0,v,v,v,v,v,v,v,v),v,v,v),1))
m=A.f.j(0.05)
u.push(B.r(v,B.M(B.a([B.Z(B.d(e?"Ver resumo e detalhes":"Ver detalhes",v,v,v,v,v,D.e1O,v,v,v),1),B.r(v,O.jl,A.h,v,v,new B.u(A.f.j(0.05),v,v,v,v,v,A.ae),v,28,v,v,v,v,v,28)],w),A.j,v,A.d,A.e,0,v,v),A.h,v,v,new B.u(v,v,new B.bq(new B.as(m,1,A.D,-1),A.A,A.A,A.A),v,v,v,A.k),v,v,v,v,A9.qF,v,v,v))
return B.aX(!1,A.G,!0,r,B.aA(!1,q,!0,B.r(v,B.x(u,A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.u(v,v,o,p,v,n,A.k),v,v,v,v,A.ac,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dcD(this,d),v,v,v,v,v,v,v),A.h,s,0,v,v,v,v,v,A.S)},
bCN(d){return this.aFH(d,!1)}}
C.a0Y.prototype={
A(d){var x,w,v,u=null,t=this.c,s=t.b,r=C.ebP(s),q=B.ab(d,A.T,y.w).w,p=r.j(0.2),o=B.p(999),n=B.ah(r.j(0.4),1)
o=B.r(u,B.d(s,u,1,A.y,u,u,B.ae(u,u,r,u,u,u,u,u,u,u,u,11,u,u,A.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(p,u,n,o,u,u,A.k),u,u,u,u,F.fd,u,u,u)
n=A.aj.j(0.1)
p=B.p(6)
s=B.ah(A.aj.j(0.2),1)
x=t.r
w=y.p
p=B.a([B.M(B.a([new B.bU(1,A.am,o,u),A.O,new B.bU(1,A.am,B.r(u,B.M(B.a([D.bpE,A.bB,new B.bU(1,A.am,B.d("Data de Publica\xe7\xe3o: "+C.dH4(x),u,1,A.y,u,u,D.e2A,u,u,u),u)],w),A.j,u,A.d,A.E,0,u,u),A.h,u,u,new B.u(n,u,s,p,u,u,A.k),u,u,u,u,A.fL,u,u,u),u)],w),A.j,u,A.d,A.e,0,u,u),A.ah,B.d(t.c,u,u,u,u,u,D.e_N,u,u,u)],w)
s=t.e
if(s.length!==0)p.push(B.d(s,u,u,u,u,u,Af.t6,u,u,u))
s=B.x(p,A.n,u,A.d,A.e,0,A.i)
p=A.f.j(0.03)
o=B.p(12)
n=B.ah(A.f.j(0.05),1)
o=B.r(u,B.M(B.a([D.btE,A.O,D.b7Q,B.d(C.dH4(x),u,u,u,u,u,D.e3Q,u,u,u)],w),A.j,u,A.d,A.e,0,u,u),A.h,u,u,new B.u(p,u,n,o,u,u,A.k),u,u,u,u,A.bc,u,u,u)
n=A.f.j(0.03)
p=B.p(12)
x=B.ah(A.f.j(0.05),1)
p=B.a([o,A.K,D.elt,A.ah,B.r(u,B.d(t.f,u,u,u,u,u,B.ae(u,u,A.a4.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(n,u,x,p,u,u,A.k),u,u,u,u,A.bd,u,u,u)],w)
o=t.z
if(o!=null){n=A.aj.j(0.06)
x=B.p(12)
v=B.ah(A.aj.j(0.2),1)
A.c.v(p,B.a([A.K,D.dIJ,A.ah,B.r(u,B.d(I.GK(o),u,u,u,u,u,B.ae(u,u,A.a4.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(n,u,v,x,u,u,A.k),u,u,u,u,A.bd,u,u,u)],w))}p=B.bn(!0,u,p,u,u,A.ak,u,u,A.B,!1)
o=B.a([],w)
if(t.y!=null)o.push(B.Z(M.d_(D.buS,u,D.ej_,new C.caE(this,d),B.bP(A.jb,u,u,u,u,A.f,u,A.hT,u,u,u,u,u,u)),1))
else if(t.x.length!==0)o.push(B.Z(M.d_(Ad.EC,u,D.emm,new C.caF(this),B.bP(A.jb,u,u,u,u,A.f,u,A.hT,u,u,u,u,u,u)),1))
o.push(A.U)
o.push(B.fr(A0.AO,u,new C.caG(d),B.hu(u,u,u,u,u,u,u,u,u,A.a4,u,A.hT,u,u,u,new B.as(A.f.j(0.1),1,A.D,-1),u,u,u,u)))
return new B.b4(new B.az(0,1/0,0,q.a.b*0.88),B.x(B.a([new B.B(A4.MO,s,u),A8.lf,new B.bU(1,A.am,p,u),B.r(u,B.M(o,A.j,u,A.d,A.e,0,u,u),A.h,u,u,Z.ok,u,u,u,u,A.ac,u,u,u)],w),A.j,u,A.d,A.E,0,A.i),u)}}
C.ZV.prototype={
A(d){var x,w,v,u,t,s,r,q=null,p=this.c,o=p.y
if(o==null)o=""
o=A.b.dt(o,B.R("\\n\\s*\\n",!0,!1,!1,!1))
o=new B.aa(o,new C.bMQ(),B.a3(o).i("aa<1,c>")).bE(0,new C.bMR())
x=B.G(o,o.$ti.i("J.E"))
o=B.fc(q,new C.bMS(d))
w=y.p
v=B.x(B.a([B.d(p.c,q,1,A.y,q,q,Aa.Ar,q,q,q),B.d(p.b+" \xb7 "+C.dH4(p.r),q,1,A.y,q,q,G.bh,q,q,q)],w),A.n,q,A.d,A.E,0,A.i)
u=B.a([],w)
if(p.x.length!==0)u.push(B.b5(q,q,q,q,D.bsP,q,q,new C.bMT(this),q,q,q,"Acessar no Portal do Planalto",q))
o=B.f_(u,A.L,D.dR2,q,0,q,q,o,64,A.J,v,q)
v=B.a([B.d(p.f,q,q,q,q,q,D.dZx,q,q,q),A.K],w)
for(u=x.length,t=0;t<x.length;x.length===u||(0,B.I)(x),++t){s=x[t]
r=A.a4.j(0.92)
A.c.v(v,B.a([B.d(s,q,q,q,q,q,new B.t(!0,r,q,q,q,q,15,q,q,q,q,q,1.65,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),A.z],w))}v=B.bn(!0,q,v,q,q,L.qJ,q,q,A.B,!1)
p=p.z
p=p==null?"Sem an\xe1lise de impacto para este ato ainda.":I.GK(p)
return S.e_Q(B.by(o,A.L,K.dSe(B.a([v,B.bn(!0,q,B.a([B.d(p,q,q,q,q,q,B.ae(q,q,A.a4.j(0.92),q,q,q,q,q,q,q,q,15,q,q,q,q,1.65,!0,q,q,q,q,q,q,q,q),q,q,q)],w),q,q,L.qJ,q,q,A.B,!1)],w),q),q,q,q),2)}}
C.aAo.prototype={
A(d){return this.c},
gA8(){return this.d}}
var z=a.updateTypes(["o(lf,lf)","C(lf)","a0Y(D)","ZV(D)","lf(U<c,@>)"])
C.dKn.prototype={
$2(d,e){var x,w=d.r
w=w.length!==0?w:d.w
x=e.r
return A.b.ab(x.length!==0?x:e.w,w)},
$S:z+0}
C.dHG.prototype={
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
C.dcE.prototype={
$0(){return this.a.e=!0},
$S:0}
C.dcF.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dcG.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dcv.prototype={
$1(d){return new C.a0Y(this.a,null)},
$S:z+2}
C.dcK.prototype={
$2(d,e){return A.cf},
$S:12}
C.dcJ.prototype={
$2(d,e){var x=this.b
x=x>=640?350:x*0.84
return new B.ac(x,null,this.a.aFH(this.c[e],!0),null)},
$S:12}
C.dcL.prototype={
$2(d,e){return this.a.bCN(this.b[e])},
$S:23}
C.dcB.prototype={
$0(){return B.ny(this.b,this.a.a.d)},
$S:0}
C.dcC.prototype={
$0(){return this.a.QR(!0)},
$S:0}
C.dcA.prototype={
$1(d){var x=this.a
return x.l(new C.dcx(x,d))},
$S:3}
C.dcx.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.dcz.prototype={
$0(){var x=this.a
x.w.cd(0,A.bL)
x.l(new C.dcy(x))},
$S:0}
C.dcy.prototype={
$0(){return this.a.f=""},
$S:0}
C.dcI.prototype={
$0(){var x=this.a
return x.l(new C.dcH(x,this.b))},
$S:0}
C.dcH.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.dcw.prototype={
$0(){var x,w=this.a.x,v=w.gbk(0).at
v.toString
x=A.c.gd3(w.f).Q
x.toString
return w.eI(A.l.U(v+this.b,0,x),A.d9,A.i8)},
$S:0}
C.dcD.prototype={
$0(){return this.a.bCL(this.b)},
$S:0}
C.caE.prototype={
$0(){var x,w=this.b
B.ad(w,!1).aH(null)
x=B.bl(new C.caD(this.a),null,y.z)
B.ad(w,!1).ai(x)},
$S:0}
C.caD.prototype={
$1(d){return new C.ZV(this.a.c,null)},
$S:z+3}
C.caF.prototype={
$0(){return B.iW(B.d6(this.a.c.x,0,null),A.eb,null)},
$S:0}
C.caG.prototype={
$0(){B.ad(this.a,!1).aH(null)
return null},
$S:0}
C.bMQ.prototype={
$1(d){return I.GK(A.b.q(d))},
$S:7}
C.bMR.prototype={
$1(d){return d.length!==0},
$S:1}
C.bMS.prototype={
$0(){return B.dq(this.a)},
$S:0}
C.bMT.prototype={
$0(){return B.iW(B.d6(this.a.c.x,0,null),A.eb,null)},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"ePx","esw",4)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.lf,B.Q)
w(B.cK,[C.dKn,C.dcK,C.dcJ,C.dcL])
x(C.FH,B.fk)
w(B.c0,[C.dHG,C.dcv,C.dcA,C.caD,C.bMQ,C.bMR])
x(C.KI,B.X)
x(C.aUs,B.a7)
w(B.ck,[C.dcE,C.dcF,C.dcG,C.dcB,C.dcC,C.dcx,C.dcz,C.dcy,C.dcI,C.dcH,C.dcw,C.dcD,C.caE,C.caF,C.caG,C.bMS,C.bMT])
w(B.a_,[C.a0Y,C.ZV,C.aAo])})()
B.bF(b.typeUniverse,JSON.parse('{"a0Y":{"a_":[],"m":[]},"ZV":{"a_":[],"m":[]},"KI":{"X":[],"m":[]},"aUs":{"a7":["KI"]},"aAo":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=B.K
return{O:x("q<F>"),f:x("q<lf>"),s:x("q<c>"),p:x("q<m>"),e:x("L<lf>"),w:x("d5"),o:x("lf"),N:x("c"),q:x("ff"),z:x("@"),S:x("o"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aJq=new B.u(E.bC,null,null,null,null,null,A.ae)
D.ecA=new B.E("Novidades",null,A_.Ts,null,null,null,A.y,null,1,null,null)
D.ehk=new B.E("Leis e atos normativos publicados no Portal do Planalto com datas oficiais",null,G.bh,null,null,null,A.y,null,1,null,null)
D.cop=x([D.ecA,D.ehk],y.p)
D.aXS=new B.e9(A.B,A.d,A.E,A.j,null,A.i,null,0,D.cop,null)
D.ekZ=new B.E("Fonte: Di\xe1rio Oficial da Uni\xe3o / Portal do Planalto",null,G.bh,null,null,null,null,null,null,null,null)
D.b7Q=new B.aO(1,A.P,D.ekZ,null)
D.bpE=new B.a4(N.r_,14,E.bC,null,null,null)
D.bso=new B.a4(N.r_,12,E.bC,null,null,null)
D.bsD=new B.a4(A.cN,16,A.a5,null,null,null)
D.bsP=new B.a4(V.hq,20,A.a5,null,null,null)
D.btl=new B.a4(A3.hr,16,A.a5,null,null,null)
D.btE=new B.a4(A5.nu,16,E.bC,null,null,null)
D.buI=new B.a4(A.kA,16,E.bC,null,null,null)
D.buS=new B.a4(A.aK,16,null,null,null,null)
D.d5H=new C.lf("Emenda Constitucional","EC n\xba 140/2026","Aposentadoria Especial de Agentes de Sa\xfade e Endemias","Altera o art. 198 da CF para dispor sobre a aposentadoria especial, o adicional de insalubridade e a regulariza\xe7\xe3o de v\xednculos dos Agentes Comunit\xe1rios de Sa\xfade e de Combate \xe0s Endemias.","2026-10-18","","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc140.htm",null,null,"Rec\xe9m Promulgada")
D.d5F=new C.lf("Lei Complementar","LC n\xba 238/2026","Normas Complementares de Assist\xeancia Financeira Previdenci\xe1ria","Estabelece normas or\xe7ament\xe1rias e financeiras suplementares para a complementa\xe7\xe3o de proventos e assist\xeancia da Uni\xe3o aos regimes previdenci\xe1rios dos entes federados.","2026-10-21","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm",null,null,"Outubro / 2026")
D.d5J=new C.lf("Lei Complementar","LC n\xba 214/2025","Institui\xe7\xe3o do IBS e da CBS (Regulamenta\xe7\xe3o da Reforma Tribut\xe1ria)","Institui o Imposto sobre Bens e Servi\xe7os (IBS) e a Contribui\xe7\xe3o sobre Bens e Servi\xe7os (CBS), dispondo sobre o Comit\xea Gestor do IBS e a transi\xe7\xe3o tribut\xe1ria do consumo.","2025-12-15","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm",null,null,"Reforma Tribut\xe1ria")
D.d5M=new C.lf("Lei","Lei n\xba 14.994/2024","Pacote Antifeminic\xeddio: Crime Aut\xf4nomo e Pena de 20 a 40 Anos","Altera o C\xf3digo Penal, a Lei de Execu\xe7\xe3o Penal e a Lei dos Crimes Hediondos para tornar o feminic\xeddio crime aut\xf4nomo, aumentar a pena para 20 a 40 anos e agravar san\xe7\xf5es.","2024-10-10","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14994.htm",null,null,"Penal Rigoroso")
D.d5I=new C.lf("Lei","Lei n\xba 14.811/2024","Combate ao Bullying, Cyberbullying e Prote\xe7\xe3o da Crian\xe7a e Jovem","Institui medidas de prote\xe7\xe3o \xe0 crian\xe7a e ao adolescente contra a viol\xeancia nos estabelecimentos educacionais ou similares, prev\xea a Pol\xedtica Nacional e tipifica o bullying no CP.","2024-01-15","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14811.htm",null,null,"Ambiente Escolar")
D.d5N=new C.lf("Lei","Lei n\xba 14.790/2023","Regulamenta\xe7\xe3o das Apostas Esportivas e Jogos Online (Bets)","Disp\xf5e sobre a modalidade lot\xe9rica denominada apostas de quota fixa, outorga de autoriza\xe7\xe3o a operadores, tributa\xe7\xe3o e regras de jogo respons\xe1vel.","2023-12-30","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14790.htm",null,null,"Marco das Bets")
D.d5G=new C.lf("Lei","Lei n\xba 14.711/2023","Marco Legal das Garantias e Execu\xe7\xf5es Extrajudiciais","Aprimora as regras relativas ao tratamento do cr\xe9dito e garantias, permitindo execu\xe7\xe3o extrajudicial de hipoteca e atua\xe7\xe3o de agentes de garantia.","2023-10-31","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14711.htm",null,null,"Garantias & Cr\xe9dito")
D.d5L=new C.lf("Lei","Lei n\xba 14.611/2023","Igualdade Salarial e de Remunera\xe7\xe3o entre Mulheres e Homens","Disp\xf5e sobre a igualdade salarial e de crit\xe9rios remunerat\xf3rios entre mulheres e homens para a realiza\xe7\xe3o de trabalho de igual valor ou no exerc\xedcio da mesma fun\xe7\xe3o.","2023-07-04","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14611.htm",null,null,"Trabalho & Equidade")
D.d5K=new C.lf("Lei","Lei n\xba 14.532/2023","Tipifica\xe7\xe3o da Inj\xfaria Racial na Lei de Crimes de Racismo","Altera a Lei n\xba 7.716/1989 e o C\xf3digo Penal para tipificar a inj\xfaria racial como crime de racismo, tornando-a inafian\xe7\xe1vel e imprescrit\xedvel.","2023-01-12","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14532.htm",null,null,"Direitos Humanos")
D.a8J=x([D.d5H,D.d5F,D.d5J,D.d5M,D.d5I,D.d5N,D.d5G,D.d5L,D.d5K],y.f)
D.Uz=new C.FH(0,"todos")
D.dBE=new B.aG(D.Uz,"Todas",A.o)
D.eox=new C.FH(1,"emenda")
D.dCQ=new B.aG(D.eox,"Emendas Constitucionais",A.aj)
D.eoz=new C.FH(3,"complementar")
D.dDm=new B.aG(D.eoz,"Leis Complementares",A.dm)
D.eoy=new C.FH(2,"lei")
D.dBN=new B.aG(D.eoy,"Leis Ordin\xe1rias",A.ai)
D.eoA=new C.FH(4,"mp")
D.dAY=new B.aG(D.eoA,"Medidas Provis\xf3rias",A.bU)
D.eoB=new C.FH(5,"decreto")
D.dBs=new B.aG(D.eoB,"Decretos",A.cq)
D.clf=x([D.dBE,D.dCQ,D.dDm,D.dBN,D.dAY,D.dBs],B.K("q<+(FH,c,F)>"))
D.cu2=x([],y.f)
D.dei=new B.B(A.hn,Ab.BZ,null)
D.bsJ=new B.a4(A.dQ,14,E.bC,null,null,null)
D.e1t=new B.t(!0,E.bC,null,null,null,null,12,A.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeb=new B.E("AN\xc1LISE DE IMPACTO JUR\xcdDICO",null,D.e1t,null,null,null,A.y,null,1,null,null)
D.b7z=new B.aO(1,A.P,D.eeb,null)
D.cpp=x([D.bsJ,A.aL,D.b7z],y.p)
D.dIJ=new B.aU(A.F,A.d,A.e,A.j,null,A.i,null,0,D.cpp,null)
D.dO0=new B.ao(1/0,1)
D.dPj=new H.da(Y.atH,null)
D.ed3=new B.E("Leis do Planalto atualizadas!",null,null,null,null,null,null,null,null,null,null)
D.dQ8=new B.ef(D.ed3,null,null,null,null,null,null,null,null,null,null,null,null,A.a9,!1,null,null,null,A.v,null)
D.dR2=new K.QB(U.acA,null,A.o,null,null,A.a4,A.a5,null,null)
D.dZx=new B.t(!0,A.a5,null,null,null,null,14,null,A.bx,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_N=new B.t(!0,A.a4,null,null,null,null,20,A.ao,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1M=new B.t(!0,A.a5,null,null,null,null,14,A.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1O=new B.t(!0,E.bC,null,null,null,null,11,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2A=new B.t(!0,E.bC,null,null,null,null,12,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3o=new B.t(!0,E.bC,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3Q=new B.t(!0,A.a4,null,null,null,null,12,A.Y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4X=new B.t(!0,A6.fH,null,null,null,null,10,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9O=new B.E("Mais recentes primeiro",null,G.bh,null,null,null,null,null,null,null,null)
D.ecS=new B.E("Leis rec\xe9m-publicadas no Di\xe1rio Oficial da Uni\xe3o (DOU) e Portal do Planalto",null,G.bh,null,null,null,null,null,null,null,null)
D.ej_=new B.E("Ler Inteiro Teor no App",null,A.k_,null,null,null,null,null,null,null,null)
D.elt=new B.E("EMENTA OFICIAL",null,P.IP,null,null,null,null,null,null,null,null)
D.emm=new B.E("Acessar no Portal do Planalto",null,A.bi,null,null,null,null,null,null,null,null)
D.enQ=new B.E("Nenhuma lei encontrada para o filtro ou termo pesquisado.",null,W.hB,A.I,null,null,null,null,null,null,null)})()};
(a=>{a["vitezeIdNB799Gxt9waZKU59hWk="]=a.current})($__dart_deferred_initializers__);