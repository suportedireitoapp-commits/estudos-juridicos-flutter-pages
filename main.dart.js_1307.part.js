((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,O,P,Q,R,S,T,U,K,V,W,L,X,Y,F,C={
wW(d){var x=d==null?null:A.b.q(J.a3(d))
return x==null?"":x},
es6(d){var x,w,v,u,t,s,r="tipo_ato",q="texto_completo",p="explicacao",o=J.P(d),n=C.wW(o.h(d,"data_dou")),m=C.wW(o.h(d,"data_publicacao")),l=C.wW(o.h(d,"numero_ato"))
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
eOO(d){var x,w,v,u,t,s,r,q=B.G(D.a8G,y.o),p=B.au(y.N)
for(x=0;x<9;++x){w=D.a8G[x]
v=B.S("\\s+",!0,!1,!1,!1)
p.E(0,B.a6(w.c.toLowerCase(),v,""))}for(v=J.aj(d);v.t();){u=v.gC(v)
t=u.c
s=B.S("\\s+",!0,!1,!1,!1)
r=B.a6(t.toLowerCase(),s,"")
if(r.length!==0&&p.E(0,r))q.push(u)}A.c.b9(q,new C.dK3())
return q},
eMb(d,e,f){var x=B.a0(d).i("R<1>")
x=B.G(new B.R(d,new C.dHn(e,f),x),x.i("J.E"))
return x},
dGM(d){var x,w=d.length
if(w===0)return"Recente"
x=w>=10?B.a(A.b.Z(d,0,10).split("-"),y.s):[]
if(x.length===3)return B.n(x[2])+"/"+B.n(x[1])+"/"+B.n(x[0])
return d},
ebp(d){var x=d.toLowerCase()
if(A.b.k(x,"emenda constitucional"))return A.aj
if(A.b.k(x,"lei complementar"))return A.dm
if(A.b.k(x,"medida provis\xf3ria")||A.b.k(x,"medida provisoria"))return A.bU
if(A.b.k(x,"decreto"))return A.cq
return A.ai},
dFU(){var x=0,w=B.l(y.e),v,u,t
var $async$dFU=B.h(function(d,e){if(d===1)return B.i(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(Ae.Mo("resenha_diaria",!0,A.Gx,150,"data_dou","id,tipo_ato,numero_ato,ementa,url,data_publicacao,data_dou,texto_completo,explicacao"),$async$dFU)
case 3:u=t.bB(e,C.eP4(),y.o)
u=B.G(u,u.$ti.i("at.E"))
v=u
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$dFU,w)},
ewS(d){return new C.KI(d,null)},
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
dK3:function dK3(){},
FH:function FH(d,e){this.a=d
this.b=e},
dHn:function dHn(d,e){this.a=d
this.b=e},
KI:function KI(d,e){this.d=d
this.a=e},
aUo:function aUo(d,e,f,g){var _=this
_.d=d
_.e=!1
_.f=""
_.r=e
_.w=f
_.x=g
_.c=_.a=null},
dcq:function dcq(d){this.a=d},
dcr:function dcr(d,e){this.a=d
this.b=e},
dcs:function dcs(d){this.a=d},
dch:function dch(d){this.a=d},
dcw:function dcw(){},
dcv:function dcv(d,e,f){this.a=d
this.b=e
this.c=f},
dcx:function dcx(d,e){this.a=d
this.b=e},
dcn:function dcn(d,e){this.a=d
this.b=e},
dco:function dco(d){this.a=d},
dcm:function dcm(d){this.a=d},
dcj:function dcj(d,e){this.a=d
this.b=e},
dcl:function dcl(d){this.a=d},
dck:function dck(d){this.a=d},
dcu:function dcu(d,e){this.a=d
this.b=e},
dct:function dct(d,e){this.a=d
this.b=e},
dci:function dci(d,e){this.a=d
this.b=e},
dcp:function dcp(d,e){this.a=d
this.b=e},
a0V:function a0V(d,e){this.c=d
this.a=e},
cau:function cau(d,e){this.a=d
this.b=e},
cat:function cat(d){this.a=d},
cav:function cav(d){this.a=d},
caw:function caw(d){this.a=d},
ZT:function ZT(d,e){this.c=d
this.a=e},
bMG:function bMG(){},
bMH:function bMH(){},
bMI:function bMI(d){this.a=d},
bMJ:function bMJ(d){this.a=d},
aAl:function aAl(d,e,f){this.c=d
this.d=e
this.a=f}},D,Z,A_,A0,A1,A2,M,A3,N,A4,A5,E,H,A6,A7,A8,A9,Aa,Ab,Ac,Ad,Ae,I,G,Af
J=c[1]
B=c[0]
A=c[2]
O=c[287]
P=c[320]
Q=c[577]
R=c[835]
S=c[834]
T=c[102]
U=c[714]
K=c[171]
V=c[311]
W=c[567]
L=c[713]
X=c[158]
Y=c[838]
F=c[456]
C=a.updateHolder(c[52],C)
D=c[833]
Z=c[784]
A_=c[301]
A0=c[604]
A1=c[349]
A2=c[702]
M=c[246]
A3=c[739]
N=c[740]
A4=c[742]
A5=c[441]
E=c[279]
H=c[228]
A6=c[340]
A7=c[454]
A8=c[544]
A9=c[519]
Aa=c[265]
Ab=c[837]
Ac=c[244]
Ad=c[836]
Ae=c[211]
I=c[201]
G=c[260]
Af=c[253]
C.lf.prototype={}
C.FH.prototype={
R(){return"TipoFiltroNovidades."+this.b}}
C.KI.prototype={
K(){return new C.aUo(D.cu2,D.Uy,new B.ci(A.aS,$.aD()),B.i9(0,!0,null,null))}}
C.aUo.prototype={
a2(){this.a7()
this.bCL()
this.QB()},
p(){var x=this.w
x.a1$=$.aD()
x.Y$=0
this.x.p()
this.a5()},
QB(){var x=0,w=B.l(y.H),v=1,u=[],t,s,r,q,p
var $async$QB=B.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.b(B.bm(),$async$QB)
case 6:t=e
x=7
return B.b(t.aQ("String","radar_novidades_last_seen",new B.aL(Date.now(),0,!1).c4()),$async$QB)
case 7:v=1
x=5
break
case 3:v=2
p=u.pop()
s=B.a1(p)
r=B.ak(p)
x=5
break
case 2:x=1
break
case 5:return B.j(null,w)
case 1:return B.i(u.at(-1),w)}})
return B.k($async$QB,w)},
QQ(d){return this.bhi(d)},
bCL(){return this.QQ(!1)},
bhi(d){var x=0,w=B.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$QQ=B.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)r.l(new C.dcq(r))
u=4
r.a.toString
x=7
return B.b(C.dFU(),$async$QQ)
case 7:q=f
if(r.c==null){s=[1]
x=5
break}r.l(new C.dcr(r,q))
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
if(r.c!=null&&d){r.l(new C.dcs(r))
r.c.a_(y.q).f.aJ(D.dQ6)}x=s.pop()
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$QQ,w)},
bCI(d){var x=null,w=this.c
w.toString
B.dl(A.x,x,new C.dch(d),x,w,!0,!0,!0,A1.dG,x,x,!1,!1,y.H)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=C.eOO(m.d),j=C.eMb(k,m.r,m.f),i=B.ab(d,A.T,y.w).w.a.a,h=i>=1024?56:16
if(i>=1280)x=3
else x=i>=768?2:1
w=m.bCJ(d)
v=y.p
u=B.x(B.a([m.bfH(),A.z,m.bja(k.length)],v),A.n,l,A.d,A.e,0,A.i)
t=B.r(l,l,A.h,l,l,D.aJs,l,8,l,l,l,l,l,8)
s=i>=640
r=B.d("Novidades Legislativas do Planalto",l,l,l,l,l,B.af(l,l,A.a4,l,l,l,l,l,l,l,l,s?18:16,l,l,A.q,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
q=B.p(999)
p=B.ah(A.aj.j(0.3),1)
o=j.length
n=o===1?"ato":"atos"
q=B.a([B.Z(B.x(B.a([B.M(B.a([t,A.O,new B.bU(1,A.am,r,l),A.O,B.r(l,B.d(""+o+" "+n,l,l,l,l,l,D.e3m,l,l,l),A.h,l,l,new B.u(l,l,p,q,l,l,A.k),l,l,l,l,F.fd,l,l,l)],v),A.j,l,A.d,A.e,0,l,l),A.aD,D.ecR],v),A.n,l,A.d,A.e,0,A.i),1)],v)
if(s)A.c.v(q,B.a([m.awT(A.uO,-340),A.aL,m.awT(A.bY,340)],v))
t=B.M(q,A.n,l,A.d,A.e,0,l,l)
s=Ac.fU(!0,l,m.x,new C.dcv(m,i,j),B.c3(j,0,B.cx(10,"count",y.S),B.a0(j).c).gD(0),l,new B.O(h,0,h,0),l,A.pW,A.F,new C.dcw(),!1)
r=B.a([B.M(B.a([D.buK,A.O,B.Z(B.d("TODAS AS PUBLICA\xc7\xd5ES RECENTES ("+j.length+")",l,l,l,l,l,D.e1K,l,l,l),1),D.e9M],v),A.j,l,A.d,A.e,0,l,l),A.z],v)
if(j.length===0){q=A.x.j(0.4)
p=B.p(16)
r.push(B.r(l,D.enP,A.h,l,l,new B.u(q,l,B.ah(A.f.j(0.05),1),p,l,l,A.k),l,l,l,l,A7.iH,l,l,1/0))}v=B.a([new H.da(B.x(B.a([new B.B(new B.O(h,16,h,8),u,l),A.K,new B.B(new B.O(h,0,h,0),t,l),A.X,new B.ac(l,196,s,l),A.K,new B.B(new B.O(h,0,h,0),B.x(r,A.n,l,A.d,A.e,0,A.i),l)],v),A.j,l,A.d,A.e,0,A.i),l)],v)
u=j.length
if(u!==0)v.push(new B.ip(new B.O(h,0,h,0),X.aDa(!0,!0,new B.kC(x,14,14,1,178),new C.dcx(m,j),u),l))
v.push(D.dPh)
return B.by(w,A.L,H.nO(l,l,l,A.pW,v),l,l,l)},
bCJ(d){var x=null,w=B.aR(new B.dL(new C.dcn(this,d),"Voltar",x),x,x,x),v=A.f.j(0.06),u=A.f.j(0.1),t=this.e,s=t?x:new C.dco(this)
return B.eY(B.a([new B.B(S.a_c,B.aX(!1,A.G,!0,x,B.aA(!1,x,!0,new B.ac(40,40,t?D.deg:D.btn,x),A.b1,!0,x,x,x,x,x,x,x,x,x,x,x,s,x,x,x,x,x,x,x),A.h,v,0,x,x,new B.hf(0,new B.as(u,1,A.D,-1)),x,x,A.R),x)],y.p),A.L,new C.aAl(B.r(x,x,A.h,A.a0,x,x,x,1,x,x,x,x,x,x),D.dNZ,x),!0,0,x,x,new B.B(A.Dl,w,x),72,A.J,D.aXU,64)},
bfH(){var x=this,w=null,v=B.af(w,w,A.a5.j(0.7),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=x.f.length===0?w:B.b5(w,w,w,w,D.bsF,w,w,new C.dcl(x),w,w,w,"Limpar busca",w),t=A.x.j(0.7)
return B.cT(w,A.t,!1,w,!0,A.v,w,B.cW(),x.w,w,w,w,w,w,2,B.eb(w,w,w,A.oN,w,w,w,w,!0,new B.cb(4,B.p(12),new B.as(A.f.j(0.1),1,A.D,-1)),w,w,w,w,w,t,!0,w,w,w,w,new B.cb(4,B.p(12),new B.as(A.o.j(0.5),1,A.D,-1)),w,w,w,w,w,w,w,w,v,"Pesquisar por n\xfamero da lei, ano, data ou ementa...",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,R.OO,w,w,w,w,w,w,u,w,w,w,w,w,w),A.H,!0,w,w,!0,w,!1,w,A.aH,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.dcm(x),w,w,w,!1,w,w,!1,w,!0,w,A.ak,w,w,w,w,w,w,w,w,w,w,w,Q.pN,!0,A.ag,w,A.aQ,w,w,w,w)},
bja(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.p,n=B.a([],o)
for(x="Todas ("+d+")",w=0;w<6;++w){v=D.clc[w]
u=v.a
t=q.r===u?v.c:A.x.j(0.7)
s=q.r===u?A.A:new B.as(A.f.j(0.1),1,A.D,-1)
r=u===D.Uy?x:v.b
u=q.r===u?A.f:A.a5
A.c.v(n,B.a([new B.h_(B.aA(!1,p,!0,new B.B(A2.y4,B.d(r,p,p,p,p,p,new B.t(!0,u,p,p,p,p,12,A.q,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p),A.b0,!0,p,p,p,p,p,p,p,p,p,p,p,new C.dcu(q,v),p,p,p,p,p,p,p),A.R,!1,0,t,p,p,p,new B.kT(s),!0,A.h,A.G,p,p),A.O],o))}return B.dJ(B.M(n,A.j,p,A.d,A.e,0,p,p),p,A.H,p,p,p,p,!1,A.F)},
awT(d,e){var x=null,w=A.f.j(0.1)
return B.aX(!1,A.G,!0,x,B.aA(!1,x,!0,new B.ac(32,32,B.al(d,A.a4,x,x,x,16),x),A.b1,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dci(this,e),x,x,x,x,x,x,x),A.h,A.x,0,x,x,new B.hf(0,new B.as(w,1,A.D,-1)),x,x,A.R)},
aFH(d,e){var x,w,v=null,u=d.b,t=C.ebp(u),s=A.x.j(e?0.85:0.8),r=B.p(16),q=B.p(16),p=B.p(16),o=B.ah(t.j(0.3),1),n=e?new B.aY(A.aT,A.b4,A.Q,B.a([t.j(0.1),A.x.j(0.9)],y.O),v,v):v,m=t.j(0.2),l=B.p(999),k=B.ah(t.j(0.4),1)
l=B.r(v,B.d(u,v,1,A.y,v,v,B.af(v,v,t,v,v,v,v,v,v,v,v,11,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.h,v,v,new B.u(m,v,k,l,v,v,A.k),v,v,v,v,F.fd,v,v,v)
u=e?A.aj.j(0.1):A.f.j(0.05)
m=B.p(6)
k=B.ah(e?A.aj.j(0.2):A.f.j(0.1),1)
x=C.dGM(d.r)
w=y.p
m=B.M(B.a([new B.bU(1,A.am,l,v),A.O,B.r(v,B.M(B.a([D.bsq,A.bA,B.d(x,v,v,v,v,v,B.af(v,v,e?E.bC:A.a4.j(0.9),v,v,v,v,v,v,v,v,11,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),A.j,v,A.d,A.E,0,v,v),A.h,v,v,new B.u(u,v,k,m,v,v,A.k),v,v,v,v,F.fd,v,v,v)],w),A.j,v,A.d,A.e,0,v,v)
u=B.a([m,A.X,B.d(d.c,v,1,A.y,v,v,B.af(v,v,A.a4,v,v,v,v,v,v,v,v,e?16:14,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w)
if(e&&d.as!=null){m=A.aj.j(0.2)
l=B.p(4)
k=B.ah(A.aj.j(0.3),1)
x=d.as
x.toString
A.c.v(u,B.a([A.ah,B.r(v,B.d(x,v,v,v,v,v,D.e4V,v,v,v),A.h,v,v,new B.u(m,v,k,l,v,v,A.k),v,v,v,v,F.fd,v,v,v)],w))}u.push(A.aa)
u.push(B.Z(B.d(d.f,v,3,A.y,v,v,B.af(v,v,A.a5.j(0.9),v,v,v,v,v,v,v,v,12,v,v,v,v,1.55,!0,v,v,v,v,v,v,v,v),v,v,v),1))
m=A.f.j(0.05)
u.push(B.r(v,B.M(B.a([B.Z(B.d(e?"Ver resumo e detalhes":"Ver detalhes",v,v,v,v,v,D.e1M,v,v,v),1),B.r(v,O.jl,A.h,v,v,new B.u(A.f.j(0.05),v,v,v,v,v,A.ad),v,28,v,v,v,v,v,28)],w),A.j,v,A.d,A.e,0,v,v),A.h,v,v,new B.u(v,v,new B.bq(new B.as(m,1,A.D,-1),A.A,A.A,A.A),v,v,v,A.k),v,v,v,v,A9.qG,v,v,v))
return B.aX(!1,A.G,!0,r,B.aA(!1,q,!0,B.r(v,B.x(u,A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.u(v,v,o,p,v,n,A.k),v,v,v,v,A.ac,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dcp(this,d),v,v,v,v,v,v,v),A.h,s,0,v,v,v,v,v,A.R)},
bCK(d){return this.aFH(d,!1)}}
C.a0V.prototype={
A(d){var x,w,v,u=null,t=this.c,s=t.b,r=C.ebp(s),q=B.ab(d,A.T,y.w).w,p=r.j(0.2),o=B.p(999),n=B.ah(r.j(0.4),1)
o=B.r(u,B.d(s,u,1,A.y,u,u,B.af(u,u,r,u,u,u,u,u,u,u,u,11,u,u,A.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(p,u,n,o,u,u,A.k),u,u,u,u,F.fd,u,u,u)
n=A.aj.j(0.1)
p=B.p(6)
s=B.ah(A.aj.j(0.2),1)
x=t.r
w=y.p
p=B.a([B.M(B.a([new B.bU(1,A.am,o,u),A.O,new B.bU(1,A.am,B.r(u,B.M(B.a([D.bpG,A.bA,new B.bU(1,A.am,B.d("Data de Publica\xe7\xe3o: "+C.dGM(x),u,1,A.y,u,u,D.e2y,u,u,u),u)],w),A.j,u,A.d,A.E,0,u,u),A.h,u,u,new B.u(n,u,s,p,u,u,A.k),u,u,u,u,A.fL,u,u,u),u)],w),A.j,u,A.d,A.e,0,u,u),A.ah,B.d(t.c,u,u,u,u,u,D.e_L,u,u,u)],w)
s=t.e
if(s.length!==0)p.push(B.d(s,u,u,u,u,u,Af.t7,u,u,u))
s=B.x(p,A.n,u,A.d,A.e,0,A.i)
p=A.f.j(0.03)
o=B.p(12)
n=B.ah(A.f.j(0.05),1)
o=B.r(u,B.M(B.a([D.btG,A.O,D.b7R,B.d(C.dGM(x),u,u,u,u,u,D.e3O,u,u,u)],w),A.j,u,A.d,A.e,0,u,u),A.h,u,u,new B.u(p,u,n,o,u,u,A.k),u,u,u,u,A.bc,u,u,u)
n=A.f.j(0.03)
p=B.p(12)
x=B.ah(A.f.j(0.05),1)
p=B.a([o,A.K,D.elt,A.ah,B.r(u,B.d(t.f,u,u,u,u,u,B.af(u,u,A.a4.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(n,u,x,p,u,u,A.k),u,u,u,u,A.bd,u,u,u)],w)
o=t.z
if(o!=null){n=A.aj.j(0.06)
x=B.p(12)
v=B.ah(A.aj.j(0.2),1)
A.c.v(p,B.a([A.K,D.dIH,A.ah,B.r(u,B.d(I.GK(o),u,u,u,u,u,B.af(u,u,A.a4.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(n,u,v,x,u,u,A.k),u,u,u,u,A.bd,u,u,u)],w))}p=B.bn(!0,u,p,u,u,A.ak,u,u,A.B,!1)
o=B.a([],w)
if(t.y!=null)o.push(B.Z(M.d_(D.buU,u,D.eiZ,new C.cau(this,d),B.bP(A.jb,u,u,u,u,A.f,u,A.hT,u,u,u,u,u,u)),1))
else if(t.x.length!==0)o.push(B.Z(M.d_(Ad.Ey,u,D.emm,new C.cav(this),B.bP(A.jb,u,u,u,u,A.f,u,A.hT,u,u,u,u,u,u)),1))
o.push(A.U)
o.push(B.fr(A0.AL,u,new C.caw(d),B.hu(u,u,u,u,u,u,u,u,u,A.a4,u,A.hT,u,u,u,new B.as(A.f.j(0.1),1,A.D,-1),u,u,u,u)))
return new B.b4(new B.az(0,1/0,0,q.a.b*0.88),B.x(B.a([new B.B(A4.ML,s,u),A8.lg,new B.bU(1,A.am,p,u),B.r(u,B.M(o,A.j,u,A.d,A.e,0,u,u),A.h,u,u,Z.ok,u,u,u,u,A.ac,u,u,u)],w),A.j,u,A.d,A.E,0,A.i),u)}}
C.ZT.prototype={
A(d){var x,w,v,u,t,s,r,q=null,p=this.c,o=p.y
if(o==null)o=""
o=A.b.dt(o,B.S("\\n\\s*\\n",!0,!1,!1,!1))
o=new B.aa(o,new C.bMG(),B.a0(o).i("aa<1,c>")).bE(0,new C.bMH())
x=B.G(o,o.$ti.i("J.E"))
o=B.fc(q,new C.bMI(d))
w=y.p
v=B.x(B.a([B.d(p.c,q,1,A.y,q,q,Aa.Ao,q,q,q),B.d(p.b+" \xb7 "+C.dGM(p.r),q,1,A.y,q,q,G.bh,q,q,q)],w),A.n,q,A.d,A.E,0,A.i)
u=B.a([],w)
if(p.x.length!==0)u.push(B.b5(q,q,q,q,D.bsR,q,q,new C.bMJ(this),q,q,q,"Acessar no Portal do Planalto",q))
o=B.eY(u,A.L,D.dR0,q,0,q,q,o,64,A.J,v,q)
v=B.a([B.d(p.f,q,q,q,q,q,D.dZv,q,q,q),A.K],w)
for(u=x.length,t=0;t<x.length;x.length===u||(0,B.I)(x),++t){s=x[t]
r=A.a4.j(0.92)
A.c.v(v,B.a([B.d(s,q,q,q,q,q,new B.t(!0,r,q,q,q,q,15,q,q,q,q,q,1.65,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),A.z],w))}v=B.bn(!0,q,v,q,q,L.qK,q,q,A.B,!1)
p=p.z
p=p==null?"Sem an\xe1lise de impacto para este ato ainda.":I.GK(p)
return T.e_s(B.by(o,A.L,K.dRS(B.a([v,B.bn(!0,q,B.a([B.d(p,q,q,q,q,q,B.af(q,q,A.a4.j(0.92),q,q,q,q,q,q,q,q,15,q,q,q,q,1.65,!0,q,q,q,q,q,q,q,q),q,q,q)],w),q,q,L.qK,q,q,A.B,!1)],w),q),q,q,q),2)}}
C.aAl.prototype={
A(d){return this.c},
gA8(){return this.d}}
var z=a.updateTypes(["o(lf,lf)","C(lf)","a0V(D)","ZT(D)","lf(V<c,@>)"])
C.dK3.prototype={
$2(d,e){var x,w=d.r
w=w.length!==0?w:d.w
x=e.r
return A.b.ab(x.length!==0?x:e.w,w)},
$S:z+0}
C.dHn.prototype={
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
C.dcq.prototype={
$0(){return this.a.e=!0},
$S:0}
C.dcr.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dcs.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dch.prototype={
$1(d){return new C.a0V(this.a,null)},
$S:z+2}
C.dcw.prototype={
$2(d,e){return A.cf},
$S:12}
C.dcv.prototype={
$2(d,e){var x=this.b
x=x>=640?350:x*0.84
return new B.ac(x,null,this.a.aFH(this.c[e],!0),null)},
$S:12}
C.dcx.prototype={
$2(d,e){return this.a.bCK(this.b[e])},
$S:23}
C.dcn.prototype={
$0(){return B.ny(this.b,this.a.a.d)},
$S:0}
C.dco.prototype={
$0(){return this.a.QQ(!0)},
$S:0}
C.dcm.prototype={
$1(d){var x=this.a
return x.l(new C.dcj(x,d))},
$S:3}
C.dcj.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.dcl.prototype={
$0(){var x=this.a
x.w.cd(0,A.bL)
x.l(new C.dck(x))},
$S:0}
C.dck.prototype={
$0(){return this.a.f=""},
$S:0}
C.dcu.prototype={
$0(){var x=this.a
return x.l(new C.dct(x,this.b))},
$S:0}
C.dct.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.dci.prototype={
$0(){var x,w=this.a.x,v=w.gbj(0).at
v.toString
x=A.c.gd3(w.f).Q
x.toString
return w.eK(A.l.U(v+this.b,0,x),A.d9,A.i8)},
$S:0}
C.dcp.prototype={
$0(){return this.a.bCI(this.b)},
$S:0}
C.cau.prototype={
$0(){var x,w=this.b
B.ad(w,!1).aH(null)
x=B.bk(new C.cat(this.a),null,y.z)
B.ad(w,!1).ai(x)},
$S:0}
C.cat.prototype={
$1(d){return new C.ZT(this.a.c,null)},
$S:z+3}
C.cav.prototype={
$0(){return B.iX(B.d6(this.a.c.x,0,null),A.eb,null)},
$S:0}
C.caw.prototype={
$0(){B.ad(this.a,!1).aH(null)
return null},
$S:0}
C.bMG.prototype={
$1(d){return I.GK(A.b.q(d))},
$S:7}
C.bMH.prototype={
$1(d){return d.length!==0},
$S:1}
C.bMI.prototype={
$0(){return B.dp(this.a)},
$S:0}
C.bMJ.prototype={
$0(){return B.iX(B.d6(this.a.c.x,0,null),A.eb,null)},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"eP4","es6",4)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.lf,B.Q)
w(B.cK,[C.dK3,C.dcw,C.dcv,C.dcx])
x(C.FH,B.fk)
w(B.c0,[C.dHn,C.dch,C.dcm,C.cat,C.bMG,C.bMH])
x(C.KI,B.X)
x(C.aUo,B.a7)
w(B.ck,[C.dcq,C.dcr,C.dcs,C.dcn,C.dco,C.dcj,C.dcl,C.dck,C.dcu,C.dct,C.dci,C.dcp,C.cau,C.cav,C.caw,C.bMI,C.bMJ])
w(B.a_,[C.a0V,C.ZT,C.aAl])})()
B.bE(b.typeUniverse,JSON.parse('{"a0V":{"a_":[],"m":[]},"ZT":{"a_":[],"m":[]},"KI":{"X":[],"m":[]},"aUo":{"a7":["KI"]},"aAl":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=B.K
return{O:x("q<F>"),f:x("q<lf>"),s:x("q<c>"),p:x("q<m>"),e:x("L<lf>"),w:x("d5"),o:x("lf"),N:x("c"),q:x("ff"),z:x("@"),S:x("o"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aJs=new B.u(E.bC,null,null,null,null,null,A.ad)
D.ecz=new B.E("Novidades",null,A_.Tr,null,null,null,A.y,null,1,null,null)
D.ehj=new B.E("Leis e atos normativos publicados no Portal do Planalto com datas oficiais",null,G.bh,null,null,null,A.y,null,1,null,null)
D.cop=x([D.ecz,D.ehj],y.p)
D.aXU=new B.ea(A.B,A.d,A.E,A.j,null,A.i,null,0,D.cop,null)
D.ekZ=new B.E("Fonte: Di\xe1rio Oficial da Uni\xe3o / Portal do Planalto",null,G.bh,null,null,null,null,null,null,null,null)
D.b7R=new B.aO(1,A.P,D.ekZ,null)
D.bpG=new B.a4(N.r0,14,E.bC,null,null,null)
D.bsq=new B.a4(N.r0,12,E.bC,null,null,null)
D.bsF=new B.a4(A.cN,16,A.a5,null,null,null)
D.bsR=new B.a4(W.hq,20,A.a5,null,null,null)
D.btn=new B.a4(A3.hr,16,A.a5,null,null,null)
D.btG=new B.a4(A5.nu,16,E.bC,null,null,null)
D.buK=new B.a4(A.kA,16,E.bC,null,null,null)
D.buU=new B.a4(A.aK,16,null,null,null,null)
D.d5J=new C.lf("Emenda Constitucional","EC n\xba 140/2026","Aposentadoria Especial de Agentes de Sa\xfade e Endemias","Altera o art. 198 da CF para dispor sobre a aposentadoria especial, o adicional de insalubridade e a regulariza\xe7\xe3o de v\xednculos dos Agentes Comunit\xe1rios de Sa\xfade e de Combate \xe0s Endemias.","2026-10-18","","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc140.htm",null,null,"Rec\xe9m Promulgada")
D.d5H=new C.lf("Lei Complementar","LC n\xba 238/2026","Normas Complementares de Assist\xeancia Financeira Previdenci\xe1ria","Estabelece normas or\xe7ament\xe1rias e financeiras suplementares para a complementa\xe7\xe3o de proventos e assist\xeancia da Uni\xe3o aos regimes previdenci\xe1rios dos entes federados.","2026-10-21","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm",null,null,"Outubro / 2026")
D.d5L=new C.lf("Lei Complementar","LC n\xba 214/2025","Institui\xe7\xe3o do IBS e da CBS (Regulamenta\xe7\xe3o da Reforma Tribut\xe1ria)","Institui o Imposto sobre Bens e Servi\xe7os (IBS) e a Contribui\xe7\xe3o sobre Bens e Servi\xe7os (CBS), dispondo sobre o Comit\xea Gestor do IBS e a transi\xe7\xe3o tribut\xe1ria do consumo.","2025-12-15","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm",null,null,"Reforma Tribut\xe1ria")
D.d5O=new C.lf("Lei","Lei n\xba 14.994/2024","Pacote Antifeminic\xeddio: Crime Aut\xf4nomo e Pena de 20 a 40 Anos","Altera o C\xf3digo Penal, a Lei de Execu\xe7\xe3o Penal e a Lei dos Crimes Hediondos para tornar o feminic\xeddio crime aut\xf4nomo, aumentar a pena para 20 a 40 anos e agravar san\xe7\xf5es.","2024-10-10","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14994.htm",null,null,"Penal Rigoroso")
D.d5K=new C.lf("Lei","Lei n\xba 14.811/2024","Combate ao Bullying, Cyberbullying e Prote\xe7\xe3o da Crian\xe7a e Jovem","Institui medidas de prote\xe7\xe3o \xe0 crian\xe7a e ao adolescente contra a viol\xeancia nos estabelecimentos educacionais ou similares, prev\xea a Pol\xedtica Nacional e tipifica o bullying no CP.","2024-01-15","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14811.htm",null,null,"Ambiente Escolar")
D.d5P=new C.lf("Lei","Lei n\xba 14.790/2023","Regulamenta\xe7\xe3o das Apostas Esportivas e Jogos Online (Bets)","Disp\xf5e sobre a modalidade lot\xe9rica denominada apostas de quota fixa, outorga de autoriza\xe7\xe3o a operadores, tributa\xe7\xe3o e regras de jogo respons\xe1vel.","2023-12-30","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14790.htm",null,null,"Marco das Bets")
D.d5I=new C.lf("Lei","Lei n\xba 14.711/2023","Marco Legal das Garantias e Execu\xe7\xf5es Extrajudiciais","Aprimora as regras relativas ao tratamento do cr\xe9dito e garantias, permitindo execu\xe7\xe3o extrajudicial de hipoteca e atua\xe7\xe3o de agentes de garantia.","2023-10-31","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14711.htm",null,null,"Garantias & Cr\xe9dito")
D.d5N=new C.lf("Lei","Lei n\xba 14.611/2023","Igualdade Salarial e de Remunera\xe7\xe3o entre Mulheres e Homens","Disp\xf5e sobre a igualdade salarial e de crit\xe9rios remunerat\xf3rios entre mulheres e homens para a realiza\xe7\xe3o de trabalho de igual valor ou no exerc\xedcio da mesma fun\xe7\xe3o.","2023-07-04","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14611.htm",null,null,"Trabalho & Equidade")
D.d5M=new C.lf("Lei","Lei n\xba 14.532/2023","Tipifica\xe7\xe3o da Inj\xfaria Racial na Lei de Crimes de Racismo","Altera a Lei n\xba 7.716/1989 e o C\xf3digo Penal para tipificar a inj\xfaria racial como crime de racismo, tornando-a inafian\xe7\xe1vel e imprescrit\xedvel.","2023-01-12","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14532.htm",null,null,"Direitos Humanos")
D.a8G=x([D.d5J,D.d5H,D.d5L,D.d5O,D.d5K,D.d5P,D.d5I,D.d5N,D.d5M],y.f)
D.Uy=new C.FH(0,"todos")
D.dBC=new B.aG(D.Uy,"Todas",A.o)
D.eow=new C.FH(1,"emenda")
D.dCO=new B.aG(D.eow,"Emendas Constitucionais",A.aj)
D.eoy=new C.FH(3,"complementar")
D.dDk=new B.aG(D.eoy,"Leis Complementares",A.dm)
D.eox=new C.FH(2,"lei")
D.dBL=new B.aG(D.eox,"Leis Ordin\xe1rias",A.ai)
D.eoz=new C.FH(4,"mp")
D.dAW=new B.aG(D.eoz,"Medidas Provis\xf3rias",A.bU)
D.eoA=new C.FH(5,"decreto")
D.dBq=new B.aG(D.eoA,"Decretos",A.cq)
D.clc=x([D.dBC,D.dCO,D.dDk,D.dBL,D.dAW,D.dBq],B.K("q<+(FH,c,F)>"))
D.cu2=x([],y.f)
D.deg=new B.B(A.hn,Ab.BW,null)
D.bsL=new B.a4(A.dP,14,E.bC,null,null,null)
D.e1r=new B.t(!0,E.bC,null,null,null,null,12,A.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eea=new B.E("AN\xc1LISE DE IMPACTO JUR\xcdDICO",null,D.e1r,null,null,null,A.y,null,1,null,null)
D.b7A=new B.aO(1,A.P,D.eea,null)
D.cpq=x([D.bsL,A.aL,D.b7A],y.p)
D.dIH=new B.aU(A.F,A.d,A.e,A.j,null,A.i,null,0,D.cpq,null)
D.dNZ=new B.ao(1/0,1)
D.dPh=new H.da(Y.atH,null)
D.ed2=new B.E("Leis do Planalto atualizadas!",null,null,null,null,null,null,null,null,null,null)
D.dQ6=new B.ef(D.ed2,null,null,null,null,null,null,null,null,null,null,null,null,A.a9,!1,null,null,null,A.v,null)
D.dR0=new K.QA(U.acy,null,A.o,null,null,A.a4,A.a5,null,null)
D.dZv=new B.t(!0,A.a5,null,null,null,null,14,null,A.bx,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_L=new B.t(!0,A.a4,null,null,null,null,20,A.ao,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1K=new B.t(!0,A.a5,null,null,null,null,14,A.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1M=new B.t(!0,E.bC,null,null,null,null,11,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2y=new B.t(!0,E.bC,null,null,null,null,12,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3m=new B.t(!0,E.bC,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3O=new B.t(!0,A.a4,null,null,null,null,12,A.Y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4V=new B.t(!0,A6.fH,null,null,null,null,10,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9M=new B.E("Mais recentes primeiro",null,G.bh,null,null,null,null,null,null,null,null)
D.ecR=new B.E("Leis rec\xe9m-publicadas no Di\xe1rio Oficial da Uni\xe3o (DOU) e Portal do Planalto",null,G.bh,null,null,null,null,null,null,null,null)
D.eiZ=new B.E("Ler Inteiro Teor no App",null,A.k_,null,null,null,null,null,null,null,null)
D.elt=new B.E("EMENTA OFICIAL",null,P.IL,null,null,null,null,null,null,null,null)
D.emm=new B.E("Acessar no Portal do Planalto",null,A.bi,null,null,null,null,null,null,null,null)
D.enP=new B.E("Nenhuma lei encontrada para o filtro ou termo pesquisado.",null,V.hB,A.I,null,null,null,null,null,null,null)})()};
(a=>{a["44MIVL8A35IRETyoueravmXW+Mc="]=a.current})($__dart_deferred_initializers__);