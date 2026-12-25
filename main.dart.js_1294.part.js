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
eON(d){var x,w,v,u,t,s,r,q=B.G(D.a8I,y.o),p=B.au(y.N)
for(x=0;x<9;++x){w=D.a8I[x]
v=B.T("\\s+",!0,!1,!1,!1)
p.E(0,B.a6(w.c.toLowerCase(),v,""))}for(v=J.aj(d);v.t();){u=v.gC(v)
t=u.c
s=B.T("\\s+",!0,!1,!1,!1)
r=B.a6(t.toLowerCase(),s,"")
if(r.length!==0&&p.E(0,r))q.push(u)}A.c.b9(q,new C.dK4())
return q},
eMa(d,e,f){var x=B.a0(d).i("R<1>")
x=B.G(new B.R(d,new C.dHn(e,f),x),x.i("J.E"))
return x},
dGM(d){var x,w=d.length
if(w===0)return"Recente"
x=w>=10?B.a(A.b.Z(d,0,10).split("-"),y.s):[]
if(x.length===3)return B.n(x[2])+"/"+B.n(x[1])+"/"+B.n(x[0])
return d},
ebp(d){var x=d.toLowerCase()
if(A.b.k(x,"emenda constitucional"))return A.aj
if(A.b.k(x,"lei complementar"))return A.dn
if(A.b.k(x,"medida provis\xf3ria")||A.b.k(x,"medida provisoria"))return A.bV
if(A.b.k(x,"decreto"))return A.cq
return A.ai},
dFU(){var x=0,w=B.l(y.e),v,u,t
var $async$dFU=B.h(function(d,e){if(d===1)return B.i(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(Ae.Mo("resenha_diaria",!0,A.Gw,150,"data_dou","id,tipo_ato,numero_ato,ementa,url,data_publicacao,data_dou,texto_completo,explicacao"),$async$dFU)
case 3:u=t.bB(e,C.eP3(),y.o)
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
dK4:function dK4(){},
FG:function FG(d,e){this.a=d
this.b=e},
dHn:function dHn(d,e){this.a=d
this.b=e},
KI:function KI(d,e){this.d=d
this.a=e},
aUm:function aUm(d,e,f,g){var _=this
_.d=d
_.e=!1
_.f=""
_.r=e
_.w=f
_.x=g
_.c=_.a=null},
dcn:function dcn(d){this.a=d},
dco:function dco(d,e){this.a=d
this.b=e},
dcp:function dcp(d){this.a=d},
dce:function dce(d){this.a=d},
dct:function dct(){},
dcs:function dcs(d,e,f){this.a=d
this.b=e
this.c=f},
dcu:function dcu(d,e){this.a=d
this.b=e},
dck:function dck(d,e){this.a=d
this.b=e},
dcl:function dcl(d){this.a=d},
dcj:function dcj(d){this.a=d},
dcg:function dcg(d,e){this.a=d
this.b=e},
dci:function dci(d){this.a=d},
dch:function dch(d){this.a=d},
dcr:function dcr(d,e){this.a=d
this.b=e},
dcq:function dcq(d,e){this.a=d
this.b=e},
dcf:function dcf(d,e){this.a=d
this.b=e},
dcm:function dcm(d,e){this.a=d
this.b=e},
a0U:function a0U(d,e){this.c=d
this.a=e},
car:function car(d,e){this.a=d
this.b=e},
caq:function caq(d){this.a=d},
cas:function cas(d){this.a=d},
cat:function cat(d){this.a=d},
ZS:function ZS(d,e){this.c=d
this.a=e},
bMC:function bMC(){},
bMD:function bMD(){},
bME:function bME(d){this.a=d},
bMF:function bMF(d){this.a=d},
aAj:function aAj(d,e,f){this.c=d
this.d=e
this.a=f}},D,Z,A_,A0,A1,A2,M,A3,N,A4,A5,E,H,A6,A7,A8,A9,Aa,Ab,Ac,Ad,Ae,I,G,Af
J=c[1]
B=c[0]
A=c[2]
O=c[287]
P=c[320]
Q=c[577]
R=c[836]
S=c[835]
T=c[102]
U=c[715]
K=c[170]
V=c[311]
W=c[567]
L=c[714]
X=c[158]
Y=c[839]
F=c[456]
C=a.updateHolder(c[52],C)
D=c[834]
Z=c[785]
A_=c[301]
A0=c[604]
A1=c[349]
A2=c[703]
M=c[245]
A3=c[740]
N=c[741]
A4=c[743]
A5=c[441]
E=c[278]
H=c[227]
A6=c[340]
A7=c[454]
A8=c[544]
A9=c[519]
Aa=c[264]
Ab=c[838]
Ac=c[837]
Ad=c[243]
Ae=c[210]
I=c[200]
G=c[259]
Af=c[252]
C.lf.prototype={}
C.FG.prototype={
R(){return"TipoFiltroNovidades."+this.b}}
C.KI.prototype={
K(){return new C.aUm(D.cu4,D.Ut,new B.ci(A.aS,$.aD()),B.i9(0,!0,null,null))}}
C.aUm.prototype={
a2(){this.a7()
this.bCM()
this.QA()},
p(){var x=this.w
x.a1$=$.aD()
x.Y$=0
this.x.p()
this.a5()},
QA(){var x=0,w=B.l(y.H),v=1,u=[],t,s,r,q,p
var $async$QA=B.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.b(B.bl(),$async$QA)
case 6:t=e
x=7
return B.b(t.aQ("String","radar_novidades_last_seen",new B.aL(Date.now(),0,!1).c4()),$async$QA)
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
return B.k($async$QA,w)},
QP(d){return this.bhj(d)},
bCM(){return this.QP(!1)},
bhj(d){var x=0,w=B.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$QP=B.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)r.l(new C.dcn(r))
u=4
r.a.toString
x=7
return B.b(C.dFU(),$async$QP)
case 7:q=f
if(r.c==null){s=[1]
x=5
break}r.l(new C.dco(r,q))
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
if(r.c!=null&&d){r.l(new C.dcp(r))
r.c.a_(y.q).f.aJ(D.dQ5)}x=s.pop()
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$QP,w)},
bCJ(d){var x=null,w=this.c
w.toString
B.dk(A.y,x,new C.dce(d),x,w,!0,!0,!0,A1.dA,x,x,!1,!1,y.H)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=C.eON(m.d),j=C.eMa(k,m.r,m.f),i=B.ab(d,A.T,y.w).w.a.a,h=i>=1024?56:16
if(i>=1280)x=3
else x=i>=768?2:1
w=m.bCK(d)
v=y.p
u=B.x(B.a([m.bfI(),A.z,m.bjb(k.length)],v),A.n,l,A.d,A.e,0,A.i)
t=B.r(l,l,A.h,l,l,D.aJu,l,8,l,l,l,l,l,8)
s=i>=640
r=B.d("Novidades Legislativas do Planalto",l,l,l,l,l,B.af(l,l,A.a4,l,l,l,l,l,l,l,l,s?18:16,l,l,A.q,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
q=B.p(999)
p=B.ah(A.aj.j(0.3),1)
o=j.length
n=o===1?"ato":"atos"
q=B.a([B.Z(B.x(B.a([B.M(B.a([t,A.O,new B.bU(1,A.al,r,l),A.O,B.r(l,B.d(""+o+" "+n,l,l,l,l,l,D.e3k,l,l,l),A.h,l,l,new B.u(l,l,p,q,l,l,A.k),l,l,l,l,F.fd,l,l,l)],v),A.j,l,A.d,A.e,0,l,l),A.aD,D.ecO],v),A.n,l,A.d,A.e,0,A.i),1)],v)
if(s)A.c.v(q,B.a([m.awS(A.uN,-340),A.aL,m.awS(A.bY,340)],v))
t=B.M(q,A.n,l,A.d,A.e,0,l,l)
s=Ad.fU(!0,l,m.x,new C.dcs(m,i,j),B.c3(j,0,B.cx(10,"count",y.S),B.a0(j).c).gD(0),l,new B.O(h,0,h,0),l,A.pW,A.E,new C.dct(),!1)
r=B.a([B.M(B.a([D.buM,A.O,B.Z(B.d("TODAS AS PUBLICA\xc7\xd5ES RECENTES ("+j.length+")",l,l,l,l,l,D.e1I,l,l,l),1),D.e9K],v),A.j,l,A.d,A.e,0,l,l),A.z],v)
if(j.length===0){q=A.y.j(0.4)
p=B.p(16)
r.push(B.r(l,D.enM,A.h,l,l,new B.u(q,l,B.ah(A.f.j(0.05),1),p,l,l,A.k),l,l,l,l,A7.iH,l,l,1/0))}v=B.a([new H.da(B.x(B.a([new B.B(new B.O(h,16,h,8),u,l),A.K,new B.B(new B.O(h,0,h,0),t,l),A.X,new B.ac(l,196,s,l),A.K,new B.B(new B.O(h,0,h,0),B.x(r,A.n,l,A.d,A.e,0,A.i),l)],v),A.j,l,A.d,A.e,0,A.i),l)],v)
u=j.length
if(u!==0)v.push(new B.ip(new B.O(h,0,h,0),X.aD8(!0,!0,new B.kB(x,14,14,1,178),new C.dcu(m,j),u),l))
v.push(D.dPg)
return B.by(w,A.L,H.nO(l,l,l,A.pW,v),l,l,l)},
bCK(d){var x=null,w=B.aR(new B.dL(new C.dck(this,d),"Voltar",x),x,x,x),v=A.f.j(0.06),u=A.f.j(0.1),t=this.e,s=t?x:new C.dcl(this)
return B.eX(B.a([new B.B(S.a_b,B.aX(!1,A.H,!0,x,B.aA(!1,x,!0,new B.ac(40,40,t?D.def:D.btp,x),A.b1,!0,x,x,x,x,x,x,x,x,x,x,x,s,x,x,x,x,x,x,x),A.h,v,0,x,x,new B.hf(0,new B.as(u,1,A.D,-1)),x,x,A.R),x)],y.p),A.L,new C.aAj(B.r(x,x,A.h,A.a0,x,x,x,1,x,x,x,x,x,x),D.dNY,x),!0,0,x,x,new B.B(A.Dj,w,x),72,A.J,D.aXX,64)},
bfI(){var x=this,w=null,v=B.af(w,w,A.a5.j(0.7),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=x.f.length===0?w:B.b5(w,w,w,w,D.bsI,w,w,new C.dci(x),w,w,w,"Limpar busca",w),t=A.y.j(0.7)
return B.cT(w,A.t,!1,w,!0,A.v,w,B.cW(),x.w,w,w,w,w,w,2,B.eb(w,w,w,A.oN,w,w,w,w,!0,new B.cb(4,B.p(12),new B.as(A.f.j(0.1),1,A.D,-1)),w,w,w,w,w,t,!0,w,w,w,w,new B.cb(4,B.p(12),new B.as(A.o.j(0.5),1,A.D,-1)),w,w,w,w,w,w,w,w,v,"Pesquisar por n\xfamero da lei, ano, data ou ementa...",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,R.OJ,w,w,w,w,w,w,u,w,w,w,w,w,w),A.G,!0,w,w,!0,w,!1,w,A.aH,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.dcj(x),w,w,w,!1,w,w,!1,w,!0,w,A.ak,w,w,w,w,w,w,w,w,w,w,w,Q.pN,!0,A.ag,w,A.aQ,w,w,w,w)},
bjb(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.p,n=B.a([],o)
for(x="Todas ("+d+")",w=0;w<6;++w){v=D.cld[w]
u=v.a
t=q.r===u?v.c:A.y.j(0.7)
s=q.r===u?A.A:new B.as(A.f.j(0.1),1,A.D,-1)
r=u===D.Ut?x:v.b
u=q.r===u?A.f:A.a5
A.c.v(n,B.a([new B.fZ(B.aA(!1,p,!0,new B.B(A2.y5,B.d(r,p,p,p,p,p,new B.t(!0,u,p,p,p,p,12,A.q,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p),A.b0,!0,p,p,p,p,p,p,p,p,p,p,p,new C.dcr(q,v),p,p,p,p,p,p,p),A.R,!1,0,t,p,p,p,new B.kS(s),!0,A.h,A.H,p,p),A.O],o))}return B.dz(B.M(n,A.j,p,A.d,A.e,0,p,p),p,A.G,p,p,p,p,!1,A.E)},
awS(d,e){var x=null,w=A.f.j(0.1)
return B.aX(!1,A.H,!0,x,B.aA(!1,x,!0,new B.ac(32,32,B.al(d,A.a4,x,x,x,16),x),A.b1,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dcf(this,e),x,x,x,x,x,x,x),A.h,A.y,0,x,x,new B.hf(0,new B.as(w,1,A.D,-1)),x,x,A.R)},
aFG(d,e){var x,w,v=null,u=d.b,t=C.ebp(u),s=A.y.j(e?0.85:0.8),r=B.p(16),q=B.p(16),p=B.p(16),o=B.ah(t.j(0.3),1),n=e?new B.aY(A.aT,A.b4,A.Q,B.a([t.j(0.1),A.y.j(0.9)],y.O),v,v):v,m=t.j(0.2),l=B.p(999),k=B.ah(t.j(0.4),1)
l=B.r(v,B.d(u,v,1,A.x,v,v,B.af(v,v,t,v,v,v,v,v,v,v,v,11,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.h,v,v,new B.u(m,v,k,l,v,v,A.k),v,v,v,v,F.fd,v,v,v)
u=e?A.aj.j(0.1):A.f.j(0.05)
m=B.p(6)
k=B.ah(e?A.aj.j(0.2):A.f.j(0.1),1)
x=C.dGM(d.r)
w=y.p
m=B.M(B.a([new B.bU(1,A.al,l,v),A.O,B.r(v,B.M(B.a([D.bst,A.bA,B.d(x,v,v,v,v,v,B.af(v,v,e?E.bC:A.a4.j(0.9),v,v,v,v,v,v,v,v,11,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),A.j,v,A.d,A.F,0,v,v),A.h,v,v,new B.u(u,v,k,m,v,v,A.k),v,v,v,v,F.fd,v,v,v)],w),A.j,v,A.d,A.e,0,v,v)
u=B.a([m,A.X,B.d(d.c,v,1,A.x,v,v,B.af(v,v,A.a4,v,v,v,v,v,v,v,v,e?16:14,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w)
if(e&&d.as!=null){m=A.aj.j(0.2)
l=B.p(4)
k=B.ah(A.aj.j(0.3),1)
x=d.as
x.toString
A.c.v(u,B.a([A.ah,B.r(v,B.d(x,v,v,v,v,v,D.e4U,v,v,v),A.h,v,v,new B.u(m,v,k,l,v,v,A.k),v,v,v,v,F.fd,v,v,v)],w))}u.push(A.aa)
u.push(B.Z(B.d(d.f,v,3,A.x,v,v,B.af(v,v,A.a5.j(0.9),v,v,v,v,v,v,v,v,12,v,v,v,v,1.55,!0,v,v,v,v,v,v,v,v),v,v,v),1))
m=A.f.j(0.05)
u.push(B.r(v,B.M(B.a([B.Z(B.d(e?"Ver resumo e detalhes":"Ver detalhes",v,v,v,v,v,D.e1K,v,v,v),1),B.r(v,O.jl,A.h,v,v,new B.u(A.f.j(0.05),v,v,v,v,v,A.ad),v,28,v,v,v,v,v,28)],w),A.j,v,A.d,A.e,0,v,v),A.h,v,v,new B.u(v,v,new B.br(new B.as(m,1,A.D,-1),A.A,A.A,A.A),v,v,v,A.k),v,v,v,v,A9.qG,v,v,v))
return B.aX(!1,A.H,!0,r,B.aA(!1,q,!0,B.r(v,B.x(u,A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.u(v,v,o,p,v,n,A.k),v,v,v,v,A.ac,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dcm(this,d),v,v,v,v,v,v,v),A.h,s,0,v,v,v,v,v,A.R)},
bCL(d){return this.aFG(d,!1)}}
C.a0U.prototype={
A(d){var x,w,v,u=null,t=this.c,s=t.b,r=C.ebp(s),q=B.ab(d,A.T,y.w).w,p=r.j(0.2),o=B.p(999),n=B.ah(r.j(0.4),1)
o=B.r(u,B.d(s,u,1,A.x,u,u,B.af(u,u,r,u,u,u,u,u,u,u,u,11,u,u,A.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(p,u,n,o,u,u,A.k),u,u,u,u,F.fd,u,u,u)
n=A.aj.j(0.1)
p=B.p(6)
s=B.ah(A.aj.j(0.2),1)
x=t.r
w=y.p
p=B.a([B.M(B.a([new B.bU(1,A.al,o,u),A.O,new B.bU(1,A.al,B.r(u,B.M(B.a([D.bpI,A.bA,new B.bU(1,A.al,B.d("Data de Publica\xe7\xe3o: "+C.dGM(x),u,1,A.x,u,u,D.e2w,u,u,u),u)],w),A.j,u,A.d,A.F,0,u,u),A.h,u,u,new B.u(n,u,s,p,u,u,A.k),u,u,u,u,A.fL,u,u,u),u)],w),A.j,u,A.d,A.e,0,u,u),A.ah,B.d(t.c,u,u,u,u,u,D.e_J,u,u,u)],w)
s=t.e
if(s.length!==0)p.push(B.d(s,u,u,u,u,u,Af.t7,u,u,u))
s=B.x(p,A.n,u,A.d,A.e,0,A.i)
p=A.f.j(0.03)
o=B.p(12)
n=B.ah(A.f.j(0.05),1)
o=B.r(u,B.M(B.a([D.btI,A.O,D.b7T,B.d(C.dGM(x),u,u,u,u,u,D.e3M,u,u,u)],w),A.j,u,A.d,A.e,0,u,u),A.h,u,u,new B.u(p,u,n,o,u,u,A.k),u,u,u,u,A.bc,u,u,u)
n=A.f.j(0.03)
p=B.p(12)
x=B.ah(A.f.j(0.05),1)
p=B.a([o,A.K,D.elq,A.ah,B.r(u,B.d(t.f,u,u,u,u,u,B.af(u,u,A.a4.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(n,u,x,p,u,u,A.k),u,u,u,u,A.bd,u,u,u)],w)
o=t.z
if(o!=null){n=A.aj.j(0.06)
x=B.p(12)
v=B.ah(A.aj.j(0.2),1)
A.c.v(p,B.a([A.K,D.dIG,A.ah,B.r(u,B.d(I.GJ(o),u,u,u,u,u,B.af(u,u,A.a4.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(n,u,v,x,u,u,A.k),u,u,u,u,A.bd,u,u,u)],w))}p=B.bn(!0,u,p,u,u,A.ak,u,u,A.B,!1)
o=B.a([],w)
if(t.y!=null)o.push(B.Z(M.d_(D.buW,u,D.eiW,new C.car(this,d),B.bP(A.jb,u,u,u,u,A.f,u,A.hT,u,u,u,u,u,u)),1))
else if(t.x.length!==0)o.push(B.Z(M.d_(Ac.Ex,u,D.emj,new C.cas(this),B.bP(A.jb,u,u,u,u,A.f,u,A.hT,u,u,u,u,u,u)),1))
o.push(A.U)
o.push(B.fr(A0.AJ,u,new C.cat(d),B.hu(u,u,u,u,u,u,u,u,u,A.a4,u,A.hT,u,u,u,new B.as(A.f.j(0.1),1,A.D,-1),u,u,u,u)))
return new B.b2(new B.ay(0,1/0,0,q.a.b*0.88),B.x(B.a([new B.B(A4.MG,s,u),A8.lg,new B.bU(1,A.al,p,u),B.r(u,B.M(o,A.j,u,A.d,A.e,0,u,u),A.h,u,u,Z.ok,u,u,u,u,A.ac,u,u,u)],w),A.j,u,A.d,A.F,0,A.i),u)}}
C.ZS.prototype={
A(d){var x,w,v,u,t,s,r,q=null,p=this.c,o=p.y
if(o==null)o=""
o=A.b.dl(o,B.T("\\n\\s*\\n",!0,!1,!1,!1))
o=new B.aa(o,new C.bMC(),B.a0(o).i("aa<1,c>")).bE(0,new C.bMD())
x=B.G(o,o.$ti.i("J.E"))
o=B.fc(q,new C.bME(d))
w=y.p
v=B.x(B.a([B.d(p.c,q,1,A.x,q,q,Aa.wn,q,q,q),B.d(p.b+" \xb7 "+C.dGM(p.r),q,1,A.x,q,q,G.bh,q,q,q)],w),A.n,q,A.d,A.F,0,A.i)
u=B.a([],w)
if(p.x.length!==0)u.push(B.b5(q,q,q,q,D.bsU,q,q,new C.bMF(this),q,q,q,"Acessar no Portal do Planalto",q))
o=B.eX(u,A.L,D.dR_,q,0,q,q,o,64,A.J,v,q)
v=B.a([B.d(p.f,q,q,q,q,q,D.dZt,q,q,q),A.K],w)
for(u=x.length,t=0;t<x.length;x.length===u||(0,B.I)(x),++t){s=x[t]
r=A.a4.j(0.92)
A.c.v(v,B.a([B.d(s,q,q,q,q,q,new B.t(!0,r,q,q,q,q,15,q,q,q,q,q,1.65,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),A.z],w))}v=B.bn(!0,q,v,q,q,L.qK,q,q,A.B,!1)
p=p.z
p=p==null?"Sem an\xe1lise de impacto para este ato ainda.":I.GJ(p)
return T.e_s(B.by(o,A.L,K.dRT(B.a([v,B.bn(!0,q,B.a([B.d(p,q,q,q,q,q,B.af(q,q,A.a4.j(0.92),q,q,q,q,q,q,q,q,15,q,q,q,q,1.65,!0,q,q,q,q,q,q,q,q),q,q,q)],w),q,q,L.qK,q,q,A.B,!1)],w),q),q,q,q),2)}}
C.aAj.prototype={
A(d){return this.c},
gA8(){return this.d}}
var z=a.updateTypes(["o(lf,lf)","C(lf)","a0U(D)","ZS(D)","lf(V<c,@>)"])
C.dK4.prototype={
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
C.dcn.prototype={
$0(){return this.a.e=!0},
$S:0}
C.dco.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dcp.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dce.prototype={
$1(d){return new C.a0U(this.a,null)},
$S:z+2}
C.dct.prototype={
$2(d,e){return A.cf},
$S:11}
C.dcs.prototype={
$2(d,e){var x=this.b
x=x>=640?350:x*0.84
return new B.ac(x,null,this.a.aFG(this.c[e],!0),null)},
$S:11}
C.dcu.prototype={
$2(d,e){return this.a.bCL(this.b[e])},
$S:23}
C.dck.prototype={
$0(){return B.ny(this.b,this.a.a.d)},
$S:0}
C.dcl.prototype={
$0(){return this.a.QP(!0)},
$S:0}
C.dcj.prototype={
$1(d){var x=this.a
return x.l(new C.dcg(x,d))},
$S:3}
C.dcg.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.dci.prototype={
$0(){var x=this.a
x.w.cc(0,A.bL)
x.l(new C.dch(x))},
$S:0}
C.dch.prototype={
$0(){return this.a.f=""},
$S:0}
C.dcr.prototype={
$0(){var x=this.a
return x.l(new C.dcq(x,this.b))},
$S:0}
C.dcq.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.dcf.prototype={
$0(){var x,w=this.a.x,v=w.gbj(0).at
v.toString
x=A.c.gd3(w.f).Q
x.toString
return w.eK(A.l.U(v+this.b,0,x),A.d9,A.i8)},
$S:0}
C.dcm.prototype={
$0(){return this.a.bCJ(this.b)},
$S:0}
C.car.prototype={
$0(){var x,w=this.b
B.ad(w,!1).aH(null)
x=B.bk(new C.caq(this.a),null,y.z)
B.ad(w,!1).ai(x)},
$S:0}
C.caq.prototype={
$1(d){return new C.ZS(this.a.c,null)},
$S:z+3}
C.cas.prototype={
$0(){return B.iX(B.d5(this.a.c.x,0,null),A.eb,null)},
$S:0}
C.cat.prototype={
$0(){B.ad(this.a,!1).aH(null)
return null},
$S:0}
C.bMC.prototype={
$1(d){return I.GJ(A.b.q(d))},
$S:7}
C.bMD.prototype={
$1(d){return d.length!==0},
$S:1}
C.bME.prototype={
$0(){return B.dp(this.a)},
$S:0}
C.bMF.prototype={
$0(){return B.iX(B.d5(this.a.c.x,0,null),A.eb,null)},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"eP3","es6",4)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.lf,B.Q)
w(B.cM,[C.dK4,C.dct,C.dcs,C.dcu])
x(C.FG,B.fk)
w(B.c0,[C.dHn,C.dce,C.dcj,C.caq,C.bMC,C.bMD])
x(C.KI,B.Y)
x(C.aUm,B.a7)
w(B.cm,[C.dcn,C.dco,C.dcp,C.dck,C.dcl,C.dcg,C.dci,C.dch,C.dcr,C.dcq,C.dcf,C.dcm,C.car,C.cas,C.cat,C.bME,C.bMF])
w(B.a_,[C.a0U,C.ZS,C.aAj])})()
B.bE(b.typeUniverse,JSON.parse('{"a0U":{"a_":[],"m":[]},"ZS":{"a_":[],"m":[]},"KI":{"Y":[],"m":[]},"aUm":{"a7":["KI"]},"aAj":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=B.K
return{O:x("q<F>"),f:x("q<lf>"),s:x("q<c>"),p:x("q<m>"),e:x("L<lf>"),w:x("d7"),o:x("lf"),N:x("c"),q:x("ff"),z:x("@"),S:x("o"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aJu=new B.u(E.bC,null,null,null,null,null,A.ad)
D.ecw=new B.E("Novidades",null,A_.Tm,null,null,null,A.x,null,1,null,null)
D.ehg=new B.E("Leis e atos normativos publicados no Portal do Planalto com datas oficiais",null,G.bh,null,null,null,A.x,null,1,null,null)
D.coq=x([D.ecw,D.ehg],y.p)
D.aXX=new B.ea(A.B,A.d,A.F,A.j,null,A.i,null,0,D.coq,null)
D.ekV=new B.E("Fonte: Di\xe1rio Oficial da Uni\xe3o / Portal do Planalto",null,G.bh,null,null,null,null,null,null,null,null)
D.b7T=new B.aO(1,A.P,D.ekV,null)
D.bpI=new B.a4(N.r0,14,E.bC,null,null,null)
D.bst=new B.a4(N.r0,12,E.bC,null,null,null)
D.bsI=new B.a4(A.cN,16,A.a5,null,null,null)
D.bsU=new B.a4(W.hp,20,A.a5,null,null,null)
D.btp=new B.a4(A3.hq,16,A.a5,null,null,null)
D.btI=new B.a4(A5.nu,16,E.bC,null,null,null)
D.buM=new B.a4(A.kA,16,E.bC,null,null,null)
D.buW=new B.a4(A.aK,16,null,null,null,null)
D.d5J=new C.lf("Emenda Constitucional","EC n\xba 140/2026","Aposentadoria Especial de Agentes de Sa\xfade e Endemias","Altera o art. 198 da CF para dispor sobre a aposentadoria especial, o adicional de insalubridade e a regulariza\xe7\xe3o de v\xednculos dos Agentes Comunit\xe1rios de Sa\xfade e de Combate \xe0s Endemias.","2026-10-18","","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc140.htm",null,null,"Rec\xe9m Promulgada")
D.d5H=new C.lf("Lei Complementar","LC n\xba 238/2026","Normas Complementares de Assist\xeancia Financeira Previdenci\xe1ria","Estabelece normas or\xe7ament\xe1rias e financeiras suplementares para a complementa\xe7\xe3o de proventos e assist\xeancia da Uni\xe3o aos regimes previdenci\xe1rios dos entes federados.","2026-10-21","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm",null,null,"Outubro / 2026")
D.d5L=new C.lf("Lei Complementar","LC n\xba 214/2025","Institui\xe7\xe3o do IBS e da CBS (Regulamenta\xe7\xe3o da Reforma Tribut\xe1ria)","Institui o Imposto sobre Bens e Servi\xe7os (IBS) e a Contribui\xe7\xe3o sobre Bens e Servi\xe7os (CBS), dispondo sobre o Comit\xea Gestor do IBS e a transi\xe7\xe3o tribut\xe1ria do consumo.","2025-12-15","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm",null,null,"Reforma Tribut\xe1ria")
D.d5O=new C.lf("Lei","Lei n\xba 14.994/2024","Pacote Antifeminic\xeddio: Crime Aut\xf4nomo e Pena de 20 a 40 Anos","Altera o C\xf3digo Penal, a Lei de Execu\xe7\xe3o Penal e a Lei dos Crimes Hediondos para tornar o feminic\xeddio crime aut\xf4nomo, aumentar a pena para 20 a 40 anos e agravar san\xe7\xf5es.","2024-10-10","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14994.htm",null,null,"Penal Rigoroso")
D.d5K=new C.lf("Lei","Lei n\xba 14.811/2024","Combate ao Bullying, Cyberbullying e Prote\xe7\xe3o da Crian\xe7a e Jovem","Institui medidas de prote\xe7\xe3o \xe0 crian\xe7a e ao adolescente contra a viol\xeancia nos estabelecimentos educacionais ou similares, prev\xea a Pol\xedtica Nacional e tipifica o bullying no CP.","2024-01-15","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14811.htm",null,null,"Ambiente Escolar")
D.d5P=new C.lf("Lei","Lei n\xba 14.790/2023","Regulamenta\xe7\xe3o das Apostas Esportivas e Jogos Online (Bets)","Disp\xf5e sobre a modalidade lot\xe9rica denominada apostas de quota fixa, outorga de autoriza\xe7\xe3o a operadores, tributa\xe7\xe3o e regras de jogo respons\xe1vel.","2023-12-30","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14790.htm",null,null,"Marco das Bets")
D.d5I=new C.lf("Lei","Lei n\xba 14.711/2023","Marco Legal das Garantias e Execu\xe7\xf5es Extrajudiciais","Aprimora as regras relativas ao tratamento do cr\xe9dito e garantias, permitindo execu\xe7\xe3o extrajudicial de hipoteca e atua\xe7\xe3o de agentes de garantia.","2023-10-31","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14711.htm",null,null,"Garantias & Cr\xe9dito")
D.d5N=new C.lf("Lei","Lei n\xba 14.611/2023","Igualdade Salarial e de Remunera\xe7\xe3o entre Mulheres e Homens","Disp\xf5e sobre a igualdade salarial e de crit\xe9rios remunerat\xf3rios entre mulheres e homens para a realiza\xe7\xe3o de trabalho de igual valor ou no exerc\xedcio da mesma fun\xe7\xe3o.","2023-07-04","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14611.htm",null,null,"Trabalho & Equidade")
D.d5M=new C.lf("Lei","Lei n\xba 14.532/2023","Tipifica\xe7\xe3o da Inj\xfaria Racial na Lei de Crimes de Racismo","Altera a Lei n\xba 7.716/1989 e o C\xf3digo Penal para tipificar a inj\xfaria racial como crime de racismo, tornando-a inafian\xe7\xe1vel e imprescrit\xedvel.","2023-01-12","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14532.htm",null,null,"Direitos Humanos")
D.a8I=x([D.d5J,D.d5H,D.d5L,D.d5O,D.d5K,D.d5P,D.d5I,D.d5N,D.d5M],y.f)
D.Ut=new C.FG(0,"todos")
D.dBB=new B.aG(D.Ut,"Todas",A.o)
D.eot=new C.FG(1,"emenda")
D.dCN=new B.aG(D.eot,"Emendas Constitucionais",A.aj)
D.eov=new C.FG(3,"complementar")
D.dDj=new B.aG(D.eov,"Leis Complementares",A.dn)
D.eou=new C.FG(2,"lei")
D.dBK=new B.aG(D.eou,"Leis Ordin\xe1rias",A.ai)
D.eow=new C.FG(4,"mp")
D.dAV=new B.aG(D.eow,"Medidas Provis\xf3rias",A.bV)
D.eox=new C.FG(5,"decreto")
D.dBp=new B.aG(D.eox,"Decretos",A.cq)
D.cld=x([D.dBB,D.dCN,D.dDj,D.dBK,D.dAV,D.dBp],B.K("q<+(FG,c,F)>"))
D.cu4=x([],y.f)
D.def=new B.B(A.hn,Ab.BU,null)
D.bsO=new B.a4(A.dP,14,E.bC,null,null,null)
D.e1o=new B.t(!0,E.bC,null,null,null,null,12,A.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ee7=new B.E("AN\xc1LISE DE IMPACTO JUR\xcdDICO",null,D.e1o,null,null,null,A.x,null,1,null,null)
D.b7C=new B.aO(1,A.P,D.ee7,null)
D.cpr=x([D.bsO,A.aL,D.b7C],y.p)
D.dIG=new B.aU(A.E,A.d,A.e,A.j,null,A.i,null,0,D.cpr,null)
D.dNY=new B.ao(1/0,1)
D.dPg=new H.da(Y.atJ,null)
D.ed_=new B.E("Leis do Planalto atualizadas!",null,null,null,null,null,null,null,null,null,null)
D.dQ5=new B.ef(D.ed_,null,null,null,null,null,null,null,null,null,null,null,null,A.a9,!1,null,null,null,A.v,null)
D.dR_=new K.QA(U.acA,null,A.o,null,null,A.a4,A.a5,null,null)
D.dZt=new B.t(!0,A.a5,null,null,null,null,14,null,A.bx,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_J=new B.t(!0,A.a4,null,null,null,null,20,A.ao,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1I=new B.t(!0,A.a5,null,null,null,null,14,A.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1K=new B.t(!0,E.bC,null,null,null,null,11,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2w=new B.t(!0,E.bC,null,null,null,null,12,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3k=new B.t(!0,E.bC,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3M=new B.t(!0,A.a4,null,null,null,null,12,A.Y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4U=new B.t(!0,A6.fH,null,null,null,null,10,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9K=new B.E("Mais recentes primeiro",null,G.bh,null,null,null,null,null,null,null,null)
D.ecO=new B.E("Leis rec\xe9m-publicadas no Di\xe1rio Oficial da Uni\xe3o (DOU) e Portal do Planalto",null,G.bh,null,null,null,null,null,null,null,null)
D.eiW=new B.E("Ler Inteiro Teor no App",null,A.k_,null,null,null,null,null,null,null,null)
D.elq=new B.E("EMENTA OFICIAL",null,P.IK,null,null,null,null,null,null,null,null)
D.emj=new B.E("Acessar no Portal do Planalto",null,A.bi,null,null,null,null,null,null,null,null)
D.enM=new B.E("Nenhuma lei encontrada para o filtro ou termo pesquisado.",null,V.hA,A.I,null,null,null,null,null,null,null)})()};
(a=>{a["HeEI+4DY8QAD89n00Os/uy2BoKQ="]=a.current})($__dart_deferred_initializers__);