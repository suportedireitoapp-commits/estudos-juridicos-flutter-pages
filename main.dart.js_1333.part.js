((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,O,P,Q,R,S,T,U,V,W,X,Y,K,C={
wV(d){var x=d==null?null:A.b.q(J.a1(d))
return x==null?"":x},
esP(d){var x,w,v,u,t,s,r="tipo_ato",q="texto_completo",p="explicacao",o=J.P(d),n=C.wV(o.h(d,"data_dou")),m=C.wV(o.h(d,"data_publicacao")),l=C.wV(o.h(d,"numero_ato"))
C.wV(o.h(d,"id"))
x=C.wV(o.h(d,r)).length===0?"Lei":C.wV(o.h(d,r))
w=l.length===0?"Ato Normativo":l
v=n.length!==0
if((v?n:m).length>=4)A.b.Z(v?n:m,0,4)
v=C.wV(o.h(d,"ementa")).length===0?"Sem ementa dispon\xedvel no momento.":C.wV(o.h(d,"ementa"))
u=m.length!==0?m:n
t=C.wV(o.h(d,"url"))
s=C.wV(o.h(d,q)).length===0?null:C.wV(o.h(d,q))
return new C.lb(x,w,l,v,u,n,t,s,C.wV(o.h(d,p)).length===0?null:C.wV(o.h(d,p)),null)},
ePG(d){var x,w,v,u,t,s,r,q=B.G(D.a8M,y.o),p=B.au(y.N)
for(x=0;x<9;++x){w=D.a8M[x]
v=B.S("\\s+",!0,!1,!1,!1)
p.E(0,B.a6(w.c.toLowerCase(),v,""))}for(v=J.aj(d);v.t();){u=v.gC(v)
t=u.c
s=B.S("\\s+",!0,!1,!1,!1)
r=B.a6(t.toLowerCase(),s,"")
if(r.length!==0&&p.E(0,r))q.push(u)}A.c.b9(q,new C.dKC())
return q},
eN1(d,e,f){var x=B.a2(d).i("R<1>")
x=B.G(new B.R(d,new C.dHV(e,f),x),x.i("J.E"))
return x},
dHj(d){var x,w=d.length
if(w===0)return"Recente"
x=w>=10?B.a(A.b.Z(d,0,10).split("-"),y.s):[]
if(x.length===3)return B.n(x[2])+"/"+B.n(x[1])+"/"+B.n(x[0])
return d},
ec7(d){var x=d.toLowerCase()
if(A.b.k(x,"emenda constitucional"))return A.aj
if(A.b.k(x,"lei complementar"))return A.dm
if(A.b.k(x,"medida provis\xf3ria")||A.b.k(x,"medida provisoria"))return A.bS
if(A.b.k(x,"decreto"))return A.cq
return A.ai},
dGm(){var x=0,w=B.l(y.e),v,u,t
var $async$dGm=B.h(function(d,e){if(d===1)return B.i(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(Ag.Mq("resenha_diaria",!0,A.GG,150,"data_dou","id,tipo_ato,numero_ato,ementa,url,data_publicacao,data_dou,texto_completo,explicacao"),$async$dGm)
case 3:u=t.bB(e,C.ePY(),y.o)
u=B.G(u,u.$ti.i("at.E"))
v=u
x=1
break
case 1:return B.j(v,w)}})
return B.k($async$dGm,w)},
exC(d){return new C.KJ(d,null)},
lb:function lb(d,e,f,g,h,i,j,k,l,m){var _=this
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
dKC:function dKC(){},
FF:function FF(d,e){this.a=d
this.b=e},
dHV:function dHV(d,e){this.a=d
this.b=e},
KJ:function KJ(d,e){this.d=d
this.a=e},
aUD:function aUD(d,e,f,g){var _=this
_.d=d
_.e=!1
_.f=""
_.r=e
_.w=f
_.x=g
_.c=_.a=null},
dda:function dda(d){this.a=d},
ddb:function ddb(d,e){this.a=d
this.b=e},
ddc:function ddc(d){this.a=d},
dd1:function dd1(d){this.a=d},
ddg:function ddg(){},
ddf:function ddf(d,e,f){this.a=d
this.b=e
this.c=f},
ddh:function ddh(d,e){this.a=d
this.b=e},
dd7:function dd7(d,e){this.a=d
this.b=e},
dd8:function dd8(d){this.a=d},
dd6:function dd6(d){this.a=d},
dd3:function dd3(d,e){this.a=d
this.b=e},
dd5:function dd5(d){this.a=d},
dd4:function dd4(d){this.a=d},
dde:function dde(d,e){this.a=d
this.b=e},
ddd:function ddd(d,e){this.a=d
this.b=e},
dd2:function dd2(d,e){this.a=d
this.b=e},
dd9:function dd9(d,e){this.a=d
this.b=e},
a10:function a10(d,e){this.c=d
this.a=e},
cbf:function cbf(d,e){this.a=d
this.b=e},
cbe:function cbe(d){this.a=d},
cbg:function cbg(d){this.a=d},
cbh:function cbh(d){this.a=d},
ZW:function ZW(d,e){this.c=d
this.a=e},
bMP:function bMP(){},
bMQ:function bMQ(){},
bMR:function bMR(d){this.a=d},
bMS:function bMS(d){this.a=d},
aAz:function aAz(d,e,f){this.c=d
this.d=e
this.a=f}},D,Z,A_,A0,A1,F,A2,A3,A4,A5,A6,L,A7,E,A8,A9,M,Aa,Ab,H,Ac,Ad,Ae,Af,Ag,I,G,N
J=c[1]
B=c[0]
A=c[2]
O=c[253]
P=c[843]
Q=c[287]
R=c[321]
S=c[580]
T=c[841]
U=c[840]
V=c[312]
W=c[158]
X=c[844]
Y=c[350]
K=c[246]
C=a.updateHolder(c[51],C)
D=c[839]
Z=c[787]
A_=c[301]
A0=c[842]
A1=c[571]
F=c[459]
A2=c[245]
A3=c[242]
A4=c[742]
A5=c[101]
A6=c[718]
L=c[717]
A7=c[607]
E=c[279]
A8=c[706]
A9=c[457]
M=c[743]
Aa=c[745]
Ab=c[444]
H=c[227]
Ac=c[341]
Ad=c[547]
Ae=c[521]
Af=c[265]
Ag=c[210]
I=c[200]
G=c[260]
N=c[171]
C.lb.prototype={}
C.FF.prototype={
R(){return"TipoFiltroNovidades."+this.b}}
C.KJ.prototype={
K(){return new C.aUD(D.ctp,D.UD,new B.ci(A.aQ,$.aD()),B.i9(0,!0,null,null))}}
C.aUD.prototype={
a2(){this.a7()
this.bCC()
this.Qv()},
p(){var x=this.w
x.a1$=$.aD()
x.Y$=0
this.x.p()
this.a5()},
Qv(){var x=0,w=B.l(y.H),v=1,u=[],t,s,r,q,p
var $async$Qv=B.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.b(B.bj(),$async$Qv)
case 6:t=e
x=7
return B.b(t.aP("String","radar_novidades_last_seen",new B.aK(Date.now(),0,!1).c4()),$async$Qv)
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
return B.k($async$Qv,w)},
QK(d){return this.bh7(d)},
bCC(){return this.QK(!1)},
bh7(d){var x=0,w=B.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$QK=B.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)r.l(new C.dda(r))
u=4
r.a.toString
x=7
return B.b(C.dGm(),$async$QK)
case 7:q=f
if(r.c==null){s=[1]
x=5
break}r.l(new C.ddb(r,q))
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
if(r.c!=null&&d){r.l(new C.ddc(r))
r.c.a_(y.q).f.aK(D.dPx)}x=s.pop()
break
case 6:case 1:return B.j(v,w)
case 2:return B.i(t.at(-1),w)}})
return B.k($async$QK,w)},
bCz(d){var x=null,w=this.c
w.toString
B.dp(A.y,x,new C.dd1(d),x,w,!0,!0,!0,Y.dH,x,x,!1,!1,y.H)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=C.ePG(m.d),j=C.eN1(k,m.r,m.f),i=B.ac(d,A.T,y.w).w.a.a,h=i>=1024?56:16
if(i>=1280)x=3
else x=i>=768?2:1
w=m.bCA(d)
v=y.p
u=B.x(B.a([m.bfv(),A.z,m.biZ(k.length)],v),A.n,l,A.d,A.e,0,A.i)
t=B.r(l,l,A.h,l,l,D.aJc,l,8,l,l,l,l,l,8)
s=i>=640
r=B.d("Novidades Legislativas do Planalto",l,l,l,l,l,B.ae(l,l,A.a5,l,l,l,l,l,l,l,l,s?18:16,l,l,A.p,l,l,!0,l,l,l,l,l,l,l,l),l,l,l)
q=B.p(999)
p=B.ah(A.aj.j(0.3),1)
o=j.length
n=o===1?"ato":"atos"
q=B.a([B.Z(B.x(B.a([B.M(B.a([t,A.O,new B.bO(1,A.al,r,l),A.O,B.r(l,B.d(""+o+" "+n,l,l,l,l,l,D.e2S,l,l,l),A.h,l,l,new B.u(l,l,p,q,l,l,A.k),l,l,l,l,F.fd,l,l,l)],v),A.j,l,A.d,A.e,0,l,l),A.aF,D.ecu],v),A.n,l,A.d,A.e,0,A.i),1)],v)
if(s)A.c.v(q,B.a([m.awP(A.uP,-340),A.aS,m.awP(A.bX,340)],v))
t=B.M(q,A.n,l,A.d,A.e,0,l,l)
s=A2.fO(!0,l,m.x,new C.ddf(m,i,j),B.c3(j,0,B.cw(10,"count",y.S),B.a2(j).c).gD(0),l,new B.O(h,0,h,0),l,A.pX,A.F,new C.ddg(),!1)
r=B.a([B.M(B.a([D.bub,A.O,B.Z(B.d("TODAS AS PUBLICA\xc7\xd5ES RECENTES ("+j.length+")",l,l,l,l,l,D.e1c,l,l,l),1),D.e9m],v),A.j,l,A.d,A.e,0,l,l),A.z],v)
if(j.length===0){q=A.y.j(0.4)
p=B.p(16)
r.push(B.r(l,D.env,A.h,l,l,new B.u(q,l,B.ah(A.f.j(0.05),1),p,l,l,A.k),l,l,l,l,A9.iI,l,l,1/0))}v=B.a([new H.da(B.x(B.a([new B.C(new B.O(h,16,h,8),u,l),A.J,new B.C(new B.O(h,0,h,0),t,l),A.X,new B.aa(l,196,s,l),A.J,new B.C(new B.O(h,0,h,0),B.x(r,A.n,l,A.d,A.e,0,A.i),l)],v),A.j,l,A.d,A.e,0,A.i),l)],v)
u=j.length
if(u!==0)v.push(new B.ip(new B.O(h,0,h,0),W.aDp(!0,!0,new B.kA(x,14,14,1,178),new C.ddh(m,j),u),l))
v.push(D.dOH)
return B.bx(w,A.L,H.nN(l,l,l,A.pX,v),l,l,l)},
bCA(d){var x=null,w=B.aR(new B.dL(new C.dd7(this,d),"Voltar",x),x,x,x),v=A.f.j(0.06),u=A.f.j(0.1),t=this.e,s=t?x:new C.dd8(this)
return B.eU(B.a([new B.C(U.a_i,B.aX(!1,A.H,!0,x,B.az(!1,x,!0,new B.aa(40,40,t?D.ddG:D.bsQ,x),A.b1,!0,x,x,x,x,x,x,x,x,x,x,x,s,x,x,x,x,x,x,x),A.h,v,0,x,x,new B.hf(0,new B.as(u,1,A.D,-1)),x,x,A.S),x)],y.p),A.L,new C.aAz(B.r(x,x,A.h,A.a0,x,x,x,1,x,x,x,x,x,x),D.dNo,x),!0,0,x,x,new B.C(A.MD,w,x),72,A.K,D.aXm,64)},
bfv(){var x=this,w=null,v=B.ae(w,w,A.a4.j(0.7),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=x.f.length===0?w:B.b5(w,w,w,w,D.bs7,w,w,new C.dd5(x),w,w,w,"Limpar busca",w),t=A.y.j(0.7)
return B.cT(w,A.t,!1,w,!0,A.v,w,B.cX(),x.w,w,w,w,w,w,2,B.eb(w,w,w,A.oQ,w,w,w,w,!0,new B.cb(4,B.p(12),new B.as(A.f.j(0.1),1,A.D,-1)),w,w,w,w,w,t,!0,w,w,w,w,new B.cb(4,B.p(12),new B.as(A.o.j(0.5),1,A.D,-1)),w,w,w,w,w,w,w,w,v,"Pesquisar por n\xfamero da lei, ano, data ou ementa...",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,T.OZ,w,w,w,w,w,w,u,w,w,w,w,w,w),A.G,!0,w,w,!0,w,!1,w,A.aI,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.dd6(x),w,w,w,!1,w,w,!1,w,!0,w,A.ak,w,w,w,w,w,w,w,w,w,w,w,S.pO,!0,A.ag,w,A.aP,w,w,w,w)},
biZ(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.p,n=B.a([],o)
for(x="Todas ("+d+")",w=0;w<6;++w){v=D.ckA[w]
u=v.a
t=q.r===u?v.c:A.y.j(0.7)
s=q.r===u?A.A:new B.as(A.f.j(0.1),1,A.D,-1)
r=u===D.UD?x:v.b
u=q.r===u?A.f:A.a4
A.c.v(n,B.a([new B.fZ(B.az(!1,p,!0,new B.C(A8.y9,B.d(r,p,p,p,p,p,new B.t(!0,u,p,p,p,p,12,A.p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p),A.b0,!0,p,p,p,p,p,p,p,p,p,p,p,new C.dde(q,v),p,p,p,p,p,p,p),A.S,!1,0,t,p,p,p,new B.lh(s),!0,A.h,A.H,p,p),A.O],o))}return B.dF(B.M(n,A.j,p,A.d,A.e,0,p,p),p,A.G,p,p,p,p,!1,A.F)},
awP(d,e){var x=null,w=A.f.j(0.1)
return B.aX(!1,A.H,!0,x,B.az(!1,x,!0,new B.aa(32,32,B.al(d,A.a5,x,x,x,16),x),A.b1,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dd2(this,e),x,x,x,x,x,x,x),A.h,A.y,0,x,x,new B.hf(0,new B.as(w,1,A.D,-1)),x,x,A.S)},
aFB(d,e){var x,w,v=null,u=d.b,t=C.ec7(u),s=A.y.j(e?0.85:0.8),r=B.p(16),q=B.p(16),p=B.p(16),o=B.ah(t.j(0.3),1),n=e?new B.aY(A.aR,A.b4,A.Q,B.a([t.j(0.1),A.y.j(0.9)],y.O),v,v):v,m=t.j(0.2),l=B.p(999),k=B.ah(t.j(0.4),1)
l=B.r(v,B.d(u,v,1,A.w,v,v,B.ae(v,v,t,v,v,v,v,v,v,v,v,11,v,v,A.p,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.h,v,v,new B.u(m,v,k,l,v,v,A.k),v,v,v,v,F.fd,v,v,v)
u=e?A.aj.j(0.1):A.f.j(0.05)
m=B.p(6)
k=B.ah(e?A.aj.j(0.2):A.f.j(0.1),1)
x=C.dHj(d.r)
w=y.p
m=B.M(B.a([new B.bO(1,A.al,l,v),A.O,B.r(v,B.M(B.a([D.brT,A.bx,B.d(x,v,v,v,v,v,B.ae(v,v,e?E.bB:A.a5.j(0.9),v,v,v,v,v,v,v,v,11,v,v,A.p,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),A.j,v,A.d,A.E,0,v,v),A.h,v,v,new B.u(u,v,k,m,v,v,A.k),v,v,v,v,F.fd,v,v,v)],w),A.j,v,A.d,A.e,0,v,v)
u=B.a([m,A.X,B.d(d.c,v,1,A.w,v,v,B.ae(v,v,A.a5,v,v,v,v,v,v,v,v,e?16:14,v,v,A.p,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w)
if(e&&d.as!=null){m=A.aj.j(0.2)
l=B.p(4)
k=B.ah(A.aj.j(0.3),1)
x=d.as
x.toString
A.c.v(u,B.a([A.ah,B.r(v,B.d(x,v,v,v,v,v,D.e4s,v,v,v),A.h,v,v,new B.u(m,v,k,l,v,v,A.k),v,v,v,v,F.fd,v,v,v)],w))}u.push(A.aa)
u.push(B.Z(B.d(d.f,v,3,A.w,v,v,B.ae(v,v,A.a4.j(0.9),v,v,v,v,v,v,v,v,12,v,v,v,v,1.55,!0,v,v,v,v,v,v,v,v),v,v,v),1))
m=A.f.j(0.05)
u.push(B.r(v,B.M(B.a([B.Z(B.d(e?"Ver resumo e detalhes":"Ver detalhes",v,v,v,v,v,D.e1e,v,v,v),1),B.r(v,Q.jl,A.h,v,v,new B.u(A.f.j(0.05),v,v,v,v,v,A.af),v,28,v,v,v,v,v,28)],w),A.j,v,A.d,A.e,0,v,v),A.h,v,v,new B.u(v,v,new B.bq(new B.as(m,1,A.D,-1),A.A,A.A,A.A),v,v,v,A.k),v,v,v,v,Ae.qG,v,v,v))
return B.aX(!1,A.H,!0,r,B.az(!1,q,!0,B.r(v,B.x(u,A.n,v,A.d,A.e,0,A.i),A.h,v,v,new B.u(v,v,o,p,v,n,A.k),v,v,v,v,A.ac,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dd9(this,d),v,v,v,v,v,v,v),A.h,s,0,v,v,v,v,v,A.S)},
bCB(d){return this.aFB(d,!1)}}
C.a10.prototype={
A(d){var x,w,v,u=null,t=this.c,s=t.b,r=C.ec7(s),q=B.ac(d,A.T,y.w).w,p=r.j(0.2),o=B.p(999),n=B.ah(r.j(0.4),1)
o=B.r(u,B.d(s,u,1,A.w,u,u,B.ae(u,u,r,u,u,u,u,u,u,u,u,11,u,u,A.p,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(p,u,n,o,u,u,A.k),u,u,u,u,F.fd,u,u,u)
n=A.aj.j(0.1)
p=B.p(6)
s=B.ah(A.aj.j(0.2),1)
x=t.r
w=y.p
p=B.a([B.M(B.a([new B.bO(1,A.al,o,u),A.O,new B.bO(1,A.al,B.r(u,B.M(B.a([D.bp8,A.bx,new B.bO(1,A.al,B.d("Data de Publica\xe7\xe3o: "+C.dHj(x),u,1,A.w,u,u,D.e21,u,u,u),u)],w),A.j,u,A.d,A.E,0,u,u),A.h,u,u,new B.u(n,u,s,p,u,u,A.k),u,u,u,u,A.fJ,u,u,u),u)],w),A.j,u,A.d,A.e,0,u,u),A.ah,B.d(t.c,u,u,u,u,u,D.e_d,u,u,u)],w)
s=t.e
if(s.length!==0)p.push(B.d(s,u,u,u,u,u,O.t8,u,u,u))
s=B.x(p,A.n,u,A.d,A.e,0,A.i)
p=A.f.j(0.03)
o=B.p(12)
n=B.ah(A.f.j(0.05),1)
o=B.r(u,B.M(B.a([D.bt8,A.O,D.b7h,B.d(C.dHj(x),u,u,u,u,u,D.e3i,u,u,u)],w),A.j,u,A.d,A.e,0,u,u),A.h,u,u,new B.u(p,u,n,o,u,u,A.k),u,u,u,u,A.bb,u,u,u)
n=A.f.j(0.03)
p=B.p(12)
x=B.ah(A.f.j(0.05),1)
p=B.a([o,A.J,D.el9,A.ah,B.r(u,B.d(t.f,u,u,u,u,u,B.ae(u,u,A.a5.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(n,u,x,p,u,u,A.k),u,u,u,u,A.bd,u,u,u)],w)
o=t.z
if(o!=null){n=A.aj.j(0.06)
x=B.p(12)
v=B.ah(A.aj.j(0.2),1)
A.c.v(p,B.a([A.J,D.dI7,A.ah,B.r(u,B.d(I.GI(o),u,u,u,u,u,B.ae(u,u,A.a5.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.u(n,u,v,x,u,u,A.k),u,u,u,u,A.bd,u,u,u)],w))}p=B.bo(!0,u,p,u,u,A.ak,u,u,A.B,!1)
o=B.a([],w)
if(t.y!=null)o.push(B.Z(K.d_(D.bul,u,D.eiE,new C.cbf(this,d),B.bN(A.jc,u,u,u,u,A.f,u,A.hU,u,u,u,u,u,u)),1))
else if(t.x.length!==0)o.push(B.Z(K.d_(A0.EG,u,D.em1,new C.cbg(this),B.bN(A.jc,u,u,u,u,A.f,u,A.hU,u,u,u,u,u,u)),1))
o.push(A.V)
o.push(B.fo(A7.AT,u,new C.cbh(d),B.hj(u,u,u,u,u,u,u,u,u,A.a5,u,A.hU,u,u,u,new B.as(A.f.j(0.1),1,A.D,-1),u,u,u,u)))
return new B.b4(new B.aC(0,1/0,0,q.a.b*0.88),B.x(B.a([new B.C(Aa.MT,s,u),Ad.lf,new B.bO(1,A.al,p,u),B.r(u,B.M(o,A.j,u,A.d,A.e,0,u,u),A.h,u,u,Z.oo,u,u,u,u,A.ac,u,u,u)],w),A.j,u,A.d,A.E,0,A.i),u)}}
C.ZW.prototype={
A(d){var x,w,v,u,t,s,r,q=null,p=this.c,o=p.y
if(o==null)o=""
o=A.b.dt(o,B.S("\\n\\s*\\n",!0,!1,!1,!1))
o=new B.ab(o,new C.bMP(),B.a2(o).i("ab<1,c>")).bE(0,new C.bMQ())
x=B.G(o,o.$ti.i("J.E"))
o=B.fd(q,new C.bMR(d))
w=y.p
v=B.x(B.a([B.d(p.c,q,1,A.w,q,q,Af.Aw,q,q,q),B.d(p.b+" \xb7 "+C.dHj(p.r),q,1,A.w,q,q,G.bi,q,q,q)],w),A.n,q,A.d,A.E,0,A.i)
u=B.a([],w)
if(p.x.length!==0)u.push(B.b5(q,q,q,q,D.bsj,q,q,new C.bMS(this),q,q,q,"Acessar no Portal do Planalto",q))
o=B.eU(u,A.L,D.dQr,q,0,q,q,o,64,A.K,v,q)
v=B.a([B.d(p.f,q,q,q,q,q,D.dYZ,q,q,q),A.J],w)
for(u=x.length,t=0;t<x.length;x.length===u||(0,B.I)(x),++t){s=x[t]
r=A.a5.j(0.92)
A.c.v(v,B.a([B.d(s,q,q,q,q,q,new B.t(!0,r,q,q,q,q,15,q,q,q,q,q,1.65,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),A.z],w))}v=B.bo(!0,q,v,q,q,L.qK,q,q,A.B,!1)
p=p.z
p=p==null?"Sem an\xe1lise de impacto para este ato ainda.":I.GI(p)
return A5.e04(B.bx(o,A.L,N.dSs(B.a([v,B.bo(!0,q,B.a([B.d(p,q,q,q,q,q,B.ae(q,q,A.a5.j(0.92),q,q,q,q,q,q,q,q,15,q,q,q,q,1.65,!0,q,q,q,q,q,q,q,q),q,q,q)],w),q,q,L.qK,q,q,A.B,!1)],w),q),q,q,q),2)}}
C.aAz.prototype={
A(d){return this.c},
gA8(){return this.d}}
var z=a.updateTypes(["o(lb,lb)","A(lb)","a10(D)","ZW(D)","lb(V<c,@>)"])
C.dKC.prototype={
$2(d,e){var x,w=d.r
w=w.length!==0?w:d.w
x=e.r
return A.b.ac(x.length!==0?x:e.w,w)},
$S:z+0}
C.dHV.prototype={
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
C.dda.prototype={
$0(){return this.a.e=!0},
$S:0}
C.ddb.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.ddc.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dd1.prototype={
$1(d){return new C.a10(this.a,null)},
$S:z+2}
C.ddg.prototype={
$2(d,e){return A.cf},
$S:11}
C.ddf.prototype={
$2(d,e){var x=this.b
x=x>=640?350:x*0.84
return new B.aa(x,null,this.a.aFB(this.c[e],!0),null)},
$S:11}
C.ddh.prototype={
$2(d,e){return this.a.bCB(this.b[e])},
$S:23}
C.dd7.prototype={
$0(){return A3.ob(this.b,this.a.a.d)},
$S:0}
C.dd8.prototype={
$0(){return this.a.QK(!0)},
$S:0}
C.dd6.prototype={
$1(d){var x=this.a
return x.l(new C.dd3(x,d))},
$S:3}
C.dd3.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.dd5.prototype={
$0(){var x=this.a
x.w.cb(0,A.bG)
x.l(new C.dd4(x))},
$S:0}
C.dd4.prototype={
$0(){return this.a.f=""},
$S:0}
C.dde.prototype={
$0(){var x=this.a
return x.l(new C.ddd(x,this.b))},
$S:0}
C.ddd.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.dd2.prototype={
$0(){var x,w=this.a.x,v=w.gbk(0).at
v.toString
x=A.c.gd3(w.f).Q
x.toString
return w.eI(A.l.U(v+this.b,0,x),A.d9,A.i7)},
$S:0}
C.dd9.prototype={
$0(){return this.a.bCz(this.b)},
$S:0}
C.cbf.prototype={
$0(){var x,w=this.b
B.ad(w,!1).aH(null)
x=B.bi(new C.cbe(this.a),null,y.z)
B.ad(w,!1).ai(x)},
$S:0}
C.cbe.prototype={
$1(d){return new C.ZW(this.a.c,null)},
$S:z+3}
C.cbg.prototype={
$0(){return B.iW(B.d6(this.a.c.x,0,null),A.ec,null)},
$S:0}
C.cbh.prototype={
$0(){B.ad(this.a,!1).aH(null)
return null},
$S:0}
C.bMP.prototype={
$1(d){return I.GI(A.b.q(d))},
$S:7}
C.bMQ.prototype={
$1(d){return d.length!==0},
$S:1}
C.bMR.prototype={
$0(){return B.dy(this.a)},
$S:0}
C.bMS.prototype={
$0(){return B.iW(B.d6(this.a.c.x,0,null),A.ec,null)},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"ePY","esP",4)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.lb,B.Q)
w(B.cK,[C.dKC,C.ddg,C.ddf,C.ddh])
x(C.FF,B.fg)
w(B.bY,[C.dHV,C.dd1,C.dd6,C.cbe,C.bMP,C.bMQ])
x(C.KJ,B.X)
x(C.aUD,B.a7)
w(B.ck,[C.dda,C.ddb,C.ddc,C.dd7,C.dd8,C.dd3,C.dd5,C.dd4,C.dde,C.ddd,C.dd2,C.dd9,C.cbf,C.cbg,C.cbh,C.bMR,C.bMS])
w(B.a_,[C.a10,C.ZW,C.aAz])})()
B.bF(b.typeUniverse,JSON.parse('{"a10":{"a_":[],"m":[]},"ZW":{"a_":[],"m":[]},"KJ":{"X":[],"m":[]},"aUD":{"a7":["KJ"]},"aAz":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=B.K
return{O:x("q<F>"),f:x("q<lb>"),s:x("q<c>"),p:x("q<m>"),e:x("L<lb>"),w:x("d5"),o:x("lb"),N:x("c"),q:x("fl"),z:x("@"),S:x("o"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aJc=new B.u(E.bB,null,null,null,null,null,A.af)
D.ecc=new B.E("Novidades",null,A_.Tx,null,null,null,A.w,null,1,null,null)
D.egY=new B.E("Leis e atos normativos publicados no Portal do Planalto com datas oficiais",null,G.bi,null,null,null,A.w,null,1,null,null)
D.cnK=x([D.ecc,D.egY],y.p)
D.aXm=new B.ea(A.B,A.d,A.E,A.j,null,A.i,null,0,D.cnK,null)
D.ekF=new B.E("Fonte: Di\xe1rio Oficial da Uni\xe3o / Portal do Planalto",null,G.bi,null,null,null,null,null,null,null,null)
D.b7h=new B.aO(1,A.P,D.ekF,null)
D.bp8=new B.a4(M.r0,14,E.bB,null,null,null)
D.brT=new B.a4(M.r0,12,E.bB,null,null,null)
D.bs7=new B.a4(A.cN,16,A.a4,null,null,null)
D.bsj=new B.a4(A1.hr,20,A.a4,null,null,null)
D.bsQ=new B.a4(A4.hs,16,A.a4,null,null,null)
D.bt8=new B.a4(Ab.ny,16,E.bB,null,null,null)
D.bub=new B.a4(A.kC,16,E.bB,null,null,null)
D.bul=new B.a4(A.aK,16,null,null,null,null)
D.d53=new C.lb("Emenda Constitucional","EC n\xba 140/2026","Aposentadoria Especial de Agentes de Sa\xfade e Endemias","Altera o art. 198 da CF para dispor sobre a aposentadoria especial, o adicional de insalubridade e a regulariza\xe7\xe3o de v\xednculos dos Agentes Comunit\xe1rios de Sa\xfade e de Combate \xe0s Endemias.","2026-10-18","","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc140.htm",null,null,"Rec\xe9m Promulgada")
D.d51=new C.lb("Lei Complementar","LC n\xba 238/2026","Normas Complementares de Assist\xeancia Financeira Previdenci\xe1ria","Estabelece normas or\xe7ament\xe1rias e financeiras suplementares para a complementa\xe7\xe3o de proventos e assist\xeancia da Uni\xe3o aos regimes previdenci\xe1rios dos entes federados.","2026-10-21","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm",null,null,"Outubro / 2026")
D.d55=new C.lb("Lei Complementar","LC n\xba 214/2025","Institui\xe7\xe3o do IBS e da CBS (Regulamenta\xe7\xe3o da Reforma Tribut\xe1ria)","Institui o Imposto sobre Bens e Servi\xe7os (IBS) e a Contribui\xe7\xe3o sobre Bens e Servi\xe7os (CBS), dispondo sobre o Comit\xea Gestor do IBS e a transi\xe7\xe3o tribut\xe1ria do consumo.","2025-12-15","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm",null,null,"Reforma Tribut\xe1ria")
D.d58=new C.lb("Lei","Lei n\xba 14.994/2024","Pacote Antifeminic\xeddio: Crime Aut\xf4nomo e Pena de 20 a 40 Anos","Altera o C\xf3digo Penal, a Lei de Execu\xe7\xe3o Penal e a Lei dos Crimes Hediondos para tornar o feminic\xeddio crime aut\xf4nomo, aumentar a pena para 20 a 40 anos e agravar san\xe7\xf5es.","2024-10-10","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14994.htm",null,null,"Penal Rigoroso")
D.d54=new C.lb("Lei","Lei n\xba 14.811/2024","Combate ao Bullying, Cyberbullying e Prote\xe7\xe3o da Crian\xe7a e Jovem","Institui medidas de prote\xe7\xe3o \xe0 crian\xe7a e ao adolescente contra a viol\xeancia nos estabelecimentos educacionais ou similares, prev\xea a Pol\xedtica Nacional e tipifica o bullying no CP.","2024-01-15","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14811.htm",null,null,"Ambiente Escolar")
D.d59=new C.lb("Lei","Lei n\xba 14.790/2023","Regulamenta\xe7\xe3o das Apostas Esportivas e Jogos Online (Bets)","Disp\xf5e sobre a modalidade lot\xe9rica denominada apostas de quota fixa, outorga de autoriza\xe7\xe3o a operadores, tributa\xe7\xe3o e regras de jogo respons\xe1vel.","2023-12-30","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14790.htm",null,null,"Marco das Bets")
D.d52=new C.lb("Lei","Lei n\xba 14.711/2023","Marco Legal das Garantias e Execu\xe7\xf5es Extrajudiciais","Aprimora as regras relativas ao tratamento do cr\xe9dito e garantias, permitindo execu\xe7\xe3o extrajudicial de hipoteca e atua\xe7\xe3o de agentes de garantia.","2023-10-31","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14711.htm",null,null,"Garantias & Cr\xe9dito")
D.d57=new C.lb("Lei","Lei n\xba 14.611/2023","Igualdade Salarial e de Remunera\xe7\xe3o entre Mulheres e Homens","Disp\xf5e sobre a igualdade salarial e de crit\xe9rios remunerat\xf3rios entre mulheres e homens para a realiza\xe7\xe3o de trabalho de igual valor ou no exerc\xedcio da mesma fun\xe7\xe3o.","2023-07-04","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14611.htm",null,null,"Trabalho & Equidade")
D.d56=new C.lb("Lei","Lei n\xba 14.532/2023","Tipifica\xe7\xe3o da Inj\xfaria Racial na Lei de Crimes de Racismo","Altera a Lei n\xba 7.716/1989 e o C\xf3digo Penal para tipificar a inj\xfaria racial como crime de racismo, tornando-a inafian\xe7\xe1vel e imprescrit\xedvel.","2023-01-12","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14532.htm",null,null,"Direitos Humanos")
D.a8M=x([D.d53,D.d51,D.d55,D.d58,D.d54,D.d59,D.d52,D.d57,D.d56],y.f)
D.UD=new C.FF(0,"todos")
D.dB3=new B.aG(D.UD,"Todas",A.o)
D.eob=new C.FF(1,"emenda")
D.dCf=new B.aG(D.eob,"Emendas Constitucionais",A.aj)
D.eod=new C.FF(3,"complementar")
D.dCM=new B.aG(D.eod,"Leis Complementares",A.dm)
D.eoc=new C.FF(2,"lei")
D.dBc=new B.aG(D.eoc,"Leis Ordin\xe1rias",A.ai)
D.eoe=new C.FF(4,"mp")
D.dAn=new B.aG(D.eoe,"Medidas Provis\xf3rias",A.bS)
D.eof=new C.FF(5,"decreto")
D.dAS=new B.aG(D.eof,"Decretos",A.cq)
D.ckA=x([D.dB3,D.dCf,D.dCM,D.dBc,D.dAn,D.dAS],B.K("q<+(FF,c,F)>"))
D.ctp=x([],y.f)
D.ddG=new B.C(A.ho,P.C3,null)
D.bsd=new B.a4(A.dR,14,E.bB,null,null,null)
D.e0U=new B.t(!0,E.bB,null,null,null,null,12,A.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edO=new B.E("AN\xc1LISE DE IMPACTO JUR\xcdDICO",null,D.e0U,null,null,null,A.w,null,1,null,null)
D.b70=new B.aO(1,A.P,D.edO,null)
D.coL=x([D.bsd,A.aS,D.b70],y.p)
D.dI7=new B.aV(A.F,A.d,A.e,A.j,null,A.i,null,0,D.coL,null)
D.dNo=new B.ao(1/0,1)
D.dOH=new H.da(X.atE,null)
D.ecF=new B.E("Leis do Planalto atualizadas!",null,null,null,null,null,null,null,null,null,null)
D.dPx=new B.eg(D.ecF,null,null,null,null,null,null,null,null,null,null,null,null,A.a9,!1,null,null,null,A.v,null)
D.dQr=new N.QD(A6.acA,null,A.o,null,null,A.a5,A.a4,null,null)
D.dYZ=new B.t(!0,A.a4,null,null,null,null,14,null,A.bA,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_d=new B.t(!0,A.a5,null,null,null,null,20,A.an,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1c=new B.t(!0,A.a4,null,null,null,null,14,A.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1e=new B.t(!0,E.bB,null,null,null,null,11,A.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e21=new B.t(!0,E.bB,null,null,null,null,12,A.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2S=new B.t(!0,E.bB,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3i=new B.t(!0,A.a5,null,null,null,null,12,A.Y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4s=new B.t(!0,Ac.fG,null,null,null,null,10,A.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9m=new B.E("Mais recentes primeiro",null,G.bi,null,null,null,null,null,null,null,null)
D.ecu=new B.E("Leis rec\xe9m-publicadas no Di\xe1rio Oficial da Uni\xe3o (DOU) e Portal do Planalto",null,G.bi,null,null,null,null,null,null,null,null)
D.eiE=new B.E("Ler Inteiro Teor no App",null,A.k1,null,null,null,null,null,null,null,null)
D.el9=new B.E("EMENTA OFICIAL",null,R.IV,null,null,null,null,null,null,null,null)
D.em1=new B.E("Acessar no Portal do Planalto",null,A.bh,null,null,null,null,null,null,null,null)
D.env=new B.E("Nenhuma lei encontrada para o filtro ou termo pesquisado.",null,V.hC,A.I,null,null,null,null,null,null,null)})()};
(a=>{a["7oyMj8oF4sFbvJo/7WEV9m5e7og="]=a.current})($__dart_deferred_initializers__);