((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,O,P,Q,R,S,T,U,V,W,X,Y,Z,C={VN:function VN(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.r=f
_.w=g
_.x=h
_.z=i
_.a=j},
xy(d){var x=d==null?null:A.b.q(J.a0(d))
return x==null?"":x},
eIw(d){var x,w,v,u,t,s,r="tipo_ato",q="texto_completo",p="explicacao",o=J.S(d),n=C.xy(o.h(d,"data_dou")),m=C.xy(o.h(d,"data_publicacao")),l=C.xy(o.h(d,"numero_ato"))
C.xy(o.h(d,"id"))
x=C.xy(o.h(d,r)).length===0?"Lei":C.xy(o.h(d,r))
w=l.length===0?"Ato Normativo":l
v=n.length!==0
if((v?n:m).length>=4)A.b.a_(v?n:m,0,4)
v=C.xy(o.h(d,"ementa")).length===0?"Sem ementa dispon\xedvel no momento.":C.xy(o.h(d,"ementa"))
u=m.length!==0?m:n
t=C.xy(o.h(d,"url"))
s=C.xy(o.h(d,q)).length===0?null:C.xy(o.h(d,q))
return new C.ls(x,w,l,v,u,n,t,s,C.xy(o.h(d,p)).length===0?null:C.xy(o.h(d,p)),null)},
f4K(d){var x,w,v,u,t,s,r,q=B.I(D.aaa,y.o),p=B.as(y.N)
for(x=0;x<9;++x){w=D.aaa[x]
v=B.U("\\s+",!0,!1,!1,!1)
p.E(0,B.a5(w.c.toLowerCase(),v,""))}for(v=J.ag(d);v.t();){u=v.gC(v)
t=u.c
s=B.U("\\s+",!0,!1,!1,!1)
r=B.a5(t.toLowerCase(),s,"")
if(r.length!==0&&p.E(0,r))q.push(u)}A.c.bh(q,new C.dZz())
return q},
f25(d,e,f){var x=B.a2(d).i("V<1>")
x=B.I(new B.V(d,new C.dWN(e,f),x),x.i("L.E"))
return x},
dWb(d){var x,w=d.length
if(w===0)return"Recente"
x=w>=10?B.a(A.b.a_(d,0,10).split("-"),y.s):[]
if(x.length===3)return B.n(x[2])+"/"+B.n(x[1])+"/"+B.n(x[0])
return d},
erG(d){var x=d.toLowerCase()
if(A.b.k(x,"emenda constitucional"))return A.an
if(A.b.k(x,"lei complementar"))return A.dd
if(A.b.k(x,"medida provis\xf3ria")||A.b.k(x,"medida provisoria"))return A.bU
if(A.b.k(x,"decreto"))return A.cs
return A.ar},
dVh(){var x=0,w=B.m(y.e),v,u,t
var $async$dVh=B.i(function(d,e){if(d===1)return B.j(e,w)
for(;;)switch(x){case 0:t=J
x=3
return B.b(Ai.No("resenha_diaria",!0,A.GZ,150,"data_dou","id,tipo_ato,numero_ato,ementa,url,data_publicacao,data_dou,texto_completo,explicacao"),$async$dVh)
case 3:u=t.bI(e,C.f52(),y.o)
u=B.I(u,u.$ti.i("at.E"))
v=u
x=1
break
case 1:return B.k(v,w)}})
return B.l($async$dVh,w)},
eNn(d){return new C.LK(d,null)},
ls:function ls(d,e,f,g,h,i,j,k,l,m){var _=this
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
dZz:function dZz(){},
Gx:function Gx(d,e){this.a=d
this.b=e},
dWN:function dWN(d,e){this.a=d
this.b=e},
LK:function LK(d,e){this.d=d
this.a=e},
b0Q:function b0Q(d,e,f,g){var _=this
_.d=d
_.e=!1
_.f=""
_.r=e
_.w=f
_.x=g
_.c=_.a=null},
dqr:function dqr(d){this.a=d},
dqs:function dqs(d,e){this.a=d
this.b=e},
dqt:function dqt(d){this.a=d},
dqi:function dqi(d){this.a=d},
dqw:function dqw(d){this.a=d},
dqy:function dqy(){},
dqx:function dqx(d,e,f){this.a=d
this.b=e
this.c=f},
dqz:function dqz(d,e){this.a=d
this.b=e},
dqo:function dqo(d,e){this.a=d
this.b=e},
dqp:function dqp(d){this.a=d},
dqn:function dqn(d){this.a=d},
dqk:function dqk(d,e){this.a=d
this.b=e},
dqm:function dqm(d){this.a=d},
dql:function dql(d){this.a=d},
dqv:function dqv(d,e){this.a=d
this.b=e},
dqu:function dqu(d,e){this.a=d
this.b=e},
dqj:function dqj(d,e){this.a=d
this.b=e},
dqq:function dqq(d,e){this.a=d
this.b=e},
a2s:function a2s(d,e){this.c=d
this.a=e},
ckd:function ckd(d,e){this.a=d
this.b=e},
ckc:function ckc(d){this.a=d},
cke:function cke(d){this.a=d},
ckf:function ckf(d){this.a=d},
a0o:function a0o(d,e){this.c=d
this.a=e},
bV2:function bV2(){},
bV3:function bV3(){},
bV4:function bV4(d){this.a=d},
bV5:function bV5(d){this.a=d},
bV6:function bV6(){},
ad1:function ad1(d,e,f){this.c=d
this.d=e
this.a=f},
azD:function azD(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.a=m},
bjO:function bjO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bjP:function bjP(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bjQ:function bjQ(d,e){this.a=d
this.b=e},
bjN:function bjN(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bjM:function bjM(d,e,f){this.a=d
this.b=e
this.c=f}},D,A_,A0,A1,K,A2,A3,F,A4,A5,A6,L,A7,A8,E,A9,Aa,M,Ab,Ac,H,Ad,Ae,Af,Ag,Ah,Ai,I,G,N
J=c[1]
B=c[0]
A=c[2]
O=c[303]
P=c[318]
Q=c[351]
R=c[386]
S=c[673]
T=c[939]
U=c[938]
V=c[377]
W=c[177]
X=c[191]
Y=c[942]
Z=c[941]
C=a.updateHolder(c[51],C)
D=c[937]
A_=c[886]
A0=c[365]
A1=c[420]
K=c[310]
A2=c[940]
A3=c[664]
F=c[546]
A4=c[306]
A5=c[590]
A6=c[109]
L=c[819]
A7=c[706]
A8=c[301]
E=c[343]
A9=c[808]
Aa=c[844]
M=c[845]
Ab=c[847]
Ac=c[528]
H=c[280]
Ad=c[544]
Ae=c[411]
Af=c[612]
Ag=c[499]
Ah=c[330]
Ai=c[261]
I=c[249]
G=c[325]
N=c[208]
C.VN.prototype={
A(d){var x=this
return new C.azD(x.c,x.d,48,4,x.r,x.w,x.x,0.55,x.z,null)}}
C.ls.prototype={}
C.Gx.prototype={
P(){return"TipoFiltroNovidades."+this.b}}
C.LK.prototype={
J(){return new C.b0Q(D.cBf,D.VF,new B.cq(A.aX,$.aA()),B.ix(0,!0,null,null))}}
C.b0Q.prototype={
a1(){this.a7()
this.bHQ()
this.RE()},
m(){var x=this.w
x.a4$=$.aA()
x.Y$=0
this.x.m()
this.Z()},
RE(){var x=0,w=B.m(y.H),v=1,u=[],t,s,r,q,p
var $async$RE=B.i(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.b(B.bj(),$async$RE)
case 6:t=e
x=7
return B.b(t.aW("String","radar_novidades_last_seen",new B.aN(Date.now(),0,!1).cd()),$async$RE)
case 7:v=1
x=5
break
case 3:v=2
p=u.pop()
s=B.a3(p)
r=B.al(p)
x=5
break
case 2:x=1
break
case 5:return B.k(null,w)
case 1:return B.j(u.at(-1),w)}})
return B.l($async$RE,w)},
RV(d){return this.blT(d)},
bHQ(){return this.RV(!1)},
blT(d){var x=0,w=B.m(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$RV=B.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)r.l(new C.dqr(r))
u=4
r.a.toString
x=7
return B.b(C.dVh(),$async$RV)
case 7:q=f
if(r.c==null){s=[1]
x=5
break}r.l(new C.dqs(r,q))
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
if(r.c!=null&&d){r.l(new C.dqt(r))
r.c.a0(y.q).f.aQ(D.dYB)}x=s.pop()
break
case 6:case 1:return B.k(v,w)
case 2:return B.j(t.at(-1),w)}})
return B.l($async$RV,w)},
bHN(d){var x=null,w=this.c
w.toString
B.dI(A.y,x,new C.dqi(d),x,w,!0,!0,!0,A1.dL,x,x,!1,!1,y.H)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=C.f4K(l.d),i=C.f25(j,l.r,l.f),h=B.ad(d,A.X,y.w).w.a.a,g=h>=1024?56:16
if(h>=1280)x=3
else x=h>=768?2:1
w=l.bHO(d)
v=y.p
u=B.x(B.a([l.bki(),A.z,l.bnK(j.length)],v),A.n,k,A.d,A.e,0,A.j)
t=B.v(k,k,A.h,k,k,D.aL_,k,8,k,k,k,k,k,8)
s=h>=640
r=B.d("Novidades Legislativas do Planalto",k,k,k,k,k,B.ae(k,k,A.a5,k,k,k,k,k,k,k,k,s?18:16,k,k,A.q,k,k,!0,k,k,k,k,k,k,k,k),k,k,k)
q=i.length
p=B.r(999)
o=B.ai(A.an.j(0.3),1)
n=i.length
m=n===1?"ato":"atos"
q=B.a([B.a1(B.x(B.a([B.F(B.a([t,A.N,new B.bR(1,A.ap,r,k),A.N,W.aDP(new C.dqw(i),k,B.v(k,B.d(""+n+" "+m,k,k,k,k,k,D.ec6,k,k,k),A.h,k,k,new B.t(k,k,o,p,k,k,A.l),k,k,k,k,F.f5,k,k,k),q)],v),A.i,k,A.d,A.e,0,k),A.aO,D.elQ],v),A.n,k,A.d,A.e,0,A.j),1)],v)
if(s)A.c.v(q,B.a([l.aze(A.uY,-340),A.b_,l.aze(A.c1,340)],v))
t=B.F(q,A.n,k,A.d,A.e,0,k)
s=A4.h2(!0,k,l.x,new C.dqx(l,h,i),B.bV(i,0,B.cu(10,"count",y.S),B.a2(i).c).gD(0),k,new B.P(g,0,g,0),k,A.qi,A.a9,new C.dqy(),!1)
r=B.a([B.F(B.a([D.byd,A.N,B.a1(B.d("TODAS AS PUBLICA\xc7\xd5ES RECENTES ("+i.length+")",k,k,k,k,k,D.ear,k,k,k),1),D.eiK],v),A.i,k,A.d,A.e,0,k),A.z],v)
if(i.length===0){q=A.y.j(0.4)
p=B.r(16)
r.push(B.v(k,D.ewV,A.h,k,k,new B.t(q,k,B.ai(A.f.j(0.05),1),p,k,k,A.l),k,k,k,k,Ad.jx,k,k,1/0))}v=B.a([new H.dm(B.x(B.a([new B.B(new B.P(g,16,g,8),u,k),A.J,new B.B(new B.P(g,0,g,0),t,k),A.a_,new B.a9(k,196,s,k),A.J,new B.B(new B.P(g,0,g,0),B.x(r,A.n,k,A.d,A.e,0,A.j),k)],v),A.i,k,A.d,A.e,0,A.j),k)],v)
u=i.length
if(u!==0)v.push(new B.iJ(new B.P(g,0,g,0),X.aIK(!0,!0,new B.kT(x,14,14,1,178),new C.dqz(l,i),u),k))
v.push(D.dXM)
return B.bD(w,A.L,H.oc(k,k,k,A.qi,v),k,k,k)},
bHO(d){var x=null,w=B.aP(new B.dV(new C.dqo(this,d),"Voltar",x),x,x,x),v=A.f.j(0.06),u=A.f.j(0.1),t=this.e,s=t?x:new C.dqp(this)
return B.eS(B.a([new B.B(U.a0G,B.b3(!1,A.H,!0,x,B.aG(!1,x,!0,new B.a9(40,40,t?D.dlY:D.bwR,x),A.b8,!0,x,x,x,x,x,x,x,x,x,x,x,s,x,x,x,x,x,x,x),A.h,v,0,x,x,new B.hz(0,new B.av(u,1,A.D,-1)),x,x,A.T),x)],y.p),A.L,new C.ad1(B.v(x,x,A.h,A.a1,x,x,x,1,x,x,x,x,x,x),D.dWs,x),!0,0,x,x,new B.B(A.Nc,w,x),72,A.K,D.b_L,64)},
bki(){var x=this,w=null,v=B.ae(w,w,A.a6.j(0.7),w,w,w,w,w,w,w,w,14,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),u=x.f.length===0?w:B.bd(w,w,w,w,D.bw9,w,w,new C.dqm(x),w,w,w,"Limpar busca",w),t=A.y.j(0.7)
return B.d5(w,A.u,!1,w,!0,A.t,w,B.d7(),x.w,w,w,w,w,w,2,B.en(w,w,w,A.p9,w,w,w,w,!0,new B.cb(4,B.r(12),new B.av(A.f.j(0.1),1,A.D,-1)),w,w,w,w,w,t,!0,w,w,w,w,new B.cb(4,B.r(12),new B.av(A.o.j(0.5),1,A.D,-1)),w,w,w,w,w,w,w,w,v,"Pesquisar por n\xfamero da lei, ano, data ou ementa...",w,w,w,w,w,w,w,w,w,w,!0,!0,!1,w,T.PB,w,w,w,w,w,w,u,w,w,w,w,w,w),A.E,!0,w,w,!0,w,!1,w,A.aT,w,w,w,w,w,w,w,w,w,1,w,w,!1,"\u2022",w,new C.dqn(x),w,w,w,!1,w,w,!1,w,!0,w,A.ao,w,w,w,w,w,w,w,w,w,w,w,S.mW,!0,A.ag,w,A.b0,w,w,w,w)},
bnK(d){var x,w,v,u,t,s,r,q=this,p=null,o=y.p,n=B.a([],o)
for(x="Todas ("+d+")",w=0;w<6;++w){v=D.csd[w]
u=v.a
t=q.r===u?v.c:A.y.j(0.7)
s=q.r===u?A.A:new B.av(A.f.j(0.1),1,A.D,-1)
r=u===D.VF?x:v.b
u=q.r===u?A.f:A.a6
A.c.v(n,B.a([new B.fK(B.aG(!1,p,!0,new B.B(A9.yn,B.d(r,p,p,p,p,p,new B.u(!0,u,p,p,p,p,12,A.q,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),p),A.bd,!0,p,p,p,p,p,p,p,p,p,p,p,new C.dqv(q,v),p,p,p,p,p,p,p),A.T,!1,0,t,p,p,p,new B.lA(s),!0,A.h,A.H,p,p),A.N],o))}return B.dp(B.F(n,A.i,p,A.d,A.e,0,p),p,A.E,p,p,p,p,!1,A.a9)},
aze(d,e){var x=null,w=A.f.j(0.1)
return B.b3(!1,A.H,!0,x,B.aG(!1,x,!0,new B.a9(32,32,B.am(d,A.a5,x,x,x,16),x),A.b8,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dqj(this,e),x,x,x,x,x,x,x),A.h,A.y,0,x,x,new B.hz(0,new B.av(w,1,A.D,-1)),x,x,A.T)},
aIg(d,e){var x,w,v=null,u=d.b,t=C.erG(u),s=A.y.j(e?0.85:0.8),r=B.r(16),q=B.r(16),p=B.r(16),o=B.ai(t.j(0.3),1),n=e?new B.aZ(A.aQ,A.aW,A.O,B.a([t.j(0.1),A.y.j(0.9)],y.O),v,v):v,m=t.j(0.2),l=B.r(999),k=B.ai(t.j(0.4),1)
l=B.v(v,B.d(u,v,1,A.x,v,v,B.ae(v,v,t,v,v,v,v,v,v,v,v,11,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),A.h,v,v,new B.t(m,v,k,l,v,v,A.l),v,v,v,v,F.f5,v,v,v)
u=e?A.an.j(0.1):A.f.j(0.05)
m=B.r(6)
k=B.ai(e?A.an.j(0.2):A.f.j(0.1),1)
x=C.dWb(d.r)
w=y.p
m=B.F(B.a([new B.bR(1,A.ap,l,v),A.N,B.v(v,B.F(B.a([D.bvV,A.bC,B.d(x,v,v,v,v,v,B.ae(v,v,e?E.bF:A.a5.j(0.9),v,v,v,v,v,v,v,v,11,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w),A.i,v,A.d,A.F,0,v),A.h,v,v,new B.t(u,v,k,m,v,v,A.l),v,v,v,v,F.f5,v,v,v)],w),A.i,v,A.d,A.e,0,v)
u=B.a([m,A.a_,B.d(d.c,v,1,A.x,v,v,B.ae(v,v,A.a5,v,v,v,v,v,v,v,v,e?16:14,v,v,A.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],w)
if(e&&d.as!=null){m=A.an.j(0.2)
l=B.r(4)
k=B.ai(A.an.j(0.3),1)
x=d.as
x.toString
A.c.v(u,B.a([A.ai,B.v(v,B.d(x,v,v,v,v,v,D.edM,v,v,v),A.h,v,v,new B.t(m,v,k,l,v,v,A.l),v,v,v,v,F.f5,v,v,v)],w))}u.push(A.aa)
u.push(B.a1(B.d(d.f,v,3,A.x,v,v,B.ae(v,v,A.a6.j(0.9),v,v,v,v,v,v,v,v,12,v,v,v,v,1.55,!0,v,v,v,v,v,v,v,v),v,v,v),1))
m=A.f.j(0.05)
u.push(B.v(v,B.F(B.a([B.a1(B.d(e?"Ver resumo e detalhes":"Ver detalhes",v,v,v,v,v,D.eat,v,v,v),1),B.v(v,Q.jF,A.h,v,v,new B.t(A.f.j(0.05),v,v,v,v,v,A.af),v,28,v,v,v,v,v,28)],w),A.i,v,A.d,A.e,0,v),A.h,v,v,new B.t(v,v,new B.br(new B.av(m,1,A.D,-1),A.A,A.A,A.A),v,v,v,A.l),v,v,v,v,Af.p8,v,v,v))
return B.b3(!1,A.H,!0,r,B.aG(!1,q,!0,B.v(v,B.x(u,A.n,v,A.d,A.e,0,A.j),A.h,v,v,new B.t(v,v,o,p,v,n,A.l),v,v,v,v,A.ad,v,v,v),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dqq(this,d),v,v,v,v,v,v,v),A.h,s,0,v,v,v,v,v,A.T)},
bHP(d){return this.aIg(d,!1)}}
C.a2s.prototype={
A(d){var x,w,v,u=null,t=this.c,s=t.b,r=C.erG(s),q=B.ad(d,A.X,y.w).w,p=r.j(0.2),o=B.r(999),n=B.ai(r.j(0.4),1)
o=B.v(u,B.d(s,u,1,A.x,u,u,B.ae(u,u,r,u,u,u,u,u,u,u,u,11,u,u,A.q,u,u,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.t(p,u,n,o,u,u,A.l),u,u,u,u,F.f5,u,u,u)
n=A.an.j(0.1)
p=B.r(6)
s=B.ai(A.an.j(0.2),1)
x=t.r
w=y.p
p=B.a([B.F(B.a([new B.bR(1,A.ap,o,u),A.N,new B.bR(1,A.ap,B.v(u,B.F(B.a([D.btf,A.bC,new B.bR(1,A.ap,B.d("Data de Publica\xe7\xe3o: "+C.dWb(x),u,1,A.x,u,u,D.ebh,u,u,u),u)],w),A.i,u,A.d,A.F,0,u),A.h,u,u,new B.t(n,u,s,p,u,u,A.l),u,u,u,u,A.fS,u,u,u),u)],w),A.i,u,A.d,A.e,0,u),A.ai,B.d(t.c,u,u,u,u,u,D.e8u,u,u,u)],w)
s=t.e
if(s.length!==0)p.push(B.d(s,u,u,u,u,u,P.q9,u,u,u))
s=B.x(p,A.n,u,A.d,A.e,0,A.j)
p=A.f.j(0.03)
o=B.r(12)
n=B.ai(A.f.j(0.05),1)
o=B.v(u,B.F(B.a([D.bx9,A.N,D.bba,B.d(C.dWb(x),u,u,u,u,u,D.ecy,u,u,u)],w),A.i,u,A.d,A.e,0,u),A.h,u,u,new B.t(p,u,n,o,u,u,A.l),u,u,u,u,A.bc,u,u,u)
n=A.f.j(0.03)
p=B.r(12)
x=B.ai(A.f.j(0.05),1)
p=B.a([o,A.J,D.euy,A.ai,B.v(u,B.d(t.f,u,u,u,u,u,B.ae(u,u,A.a5.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.t(n,u,x,p,u,u,A.l),u,u,u,u,A.bb,u,u,u)],w)
o=t.z
if(o!=null){n=A.an.j(0.06)
x=B.r(12)
v=B.ai(A.an.j(0.2),1)
A.c.v(p,B.a([A.J,D.dQZ,A.ai,B.v(u,B.d(I.HC(o),u,u,u,u,u,B.ae(u,u,A.a5.j(0.9),u,u,u,u,u,u,u,u,14,u,u,u,u,1.6,!0,u,u,u,u,u,u,u,u),u,u,u),A.h,u,u,new B.t(n,u,v,x,u,u,A.l),u,u,u,u,A.bb,u,u,u)],w))}p=B.bu(!0,u,p,u,u,A.ao,u,u,A.B,!1)
o=B.a([],w)
if(t.y!=null)o.push(B.a1(K.dd(D.byn,u,D.es_,new C.ckd(this,d),B.c_(A.jq,u,u,u,u,A.f,u,A.hY,u,u,u,u,u,u)),1))
else if(t.x.length!==0)o.push(B.a1(K.dd(A2.EY,u,D.evp,new C.cke(this),B.c_(A.jq,u,u,u,u,A.f,u,A.hY,u,u,u,u,u,u)),1))
o.push(A.U)
o.push(B.fu(A7.B8,u,new C.ckf(d),B.hi(u,u,u,u,u,u,u,u,u,A.a5,u,A.hY,u,u,u,new B.av(A.f.j(0.1),1,A.D,-1),u,u,u,u)))
return new B.b6(new B.aE(0,1/0,0,q.a.b*0.88),B.x(B.a([new B.B(Ab.Nu,s,u),Ag.k3,new B.bR(1,A.ap,p,u),B.v(u,B.F(o,A.i,u,A.d,A.e,0,u),A.h,u,u,A_.oF,u,u,u,u,A.ad,u,u,u)],w),A.i,u,A.d,A.F,0,A.j),u)}}
C.a0o.prototype={
A(d){var x,w,v,u,t,s,r,q=null,p=this.c,o=p.y
if(o==null)o=""
o=A.b.dv(o,B.U("\\n\\s*\\n",!0,!1,!1,!1))
o=new B.ab(o,new C.bV2(),B.a2(o).i("ab<1,c>")).bK(0,new C.bV3())
x=B.I(o,o.$ti.i("L.E"))
o=B.f5(q,new C.bV4(d))
w=y.p
v=B.x(B.a([B.d(p.c,q,1,A.x,q,q,Ah.AL,q,q,q),B.d(p.b+" \xb7 "+C.dWb(p.r),q,1,A.x,q,q,G.bg,q,q,q)],w),A.n,q,A.d,A.F,0,A.j)
u=B.a([],w)
if(p.x.length!==0)u.push(B.bd(q,q,q,q,D.bwl,q,q,new C.bV5(this),q,q,q,"Acessar no Portal do Planalto",q))
o=B.eS(u,A.L,new C.ad1(new B.eh(new C.bV6(),q),A.j1,q),q,0,q,q,o,64,A.K,v,q)
v=B.a([B.d(p.f,q,q,q,q,q,D.e7d,q,q,q),A.J],w)
for(u=x.length,t=0;t<x.length;x.length===u||(0,B.J)(x),++t){s=x[t]
r=A.a5.j(0.92)
A.c.v(v,B.a([B.d(s,q,q,q,q,q,new B.u(!0,r,q,q,q,q,15,q,q,q,q,q,1.65,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),A.z],w))}v=B.bu(!0,q,v,q,q,L.r0,q,q,A.B,!1)
p=p.z
p=p==null?"Sem an\xe1lise de impacto para este ato ainda.":I.HC(p)
return A6.efn(B.bD(o,A.L,N.e6E(B.a([v,B.bu(!0,q,B.a([B.d(p,q,q,q,q,q,B.ae(q,q,A.a5.j(0.92),q,q,q,q,q,q,q,q,15,q,q,q,q,1.65,!0,q,q,q,q,q,q,q,q),q,q,q)],w),q,q,L.r0,q,q,A.B,!1)],w),q),q,q,q),2)}}
C.ad1.prototype={
A(d){return this.c},
gAE(){return this.d}}
C.azD.prototype={
A(d){var x,w,v,u,t,s=this,r=B.aw(d),q=s.c.gfO(0)
q.toString
x=d.a0(y.D)
w=(x==null?A.hS:x).w.UM(s.z,A.V)
x=B.bO(d,A.bq)
v=x==null?null:x.gbU()
if(v==null)v=A.aM
x=B.a([],y.n)
for(u=s.d,t=0;t<2;++t)x.push(new C.bjO(u[t],w,d,v).$0())
return new B.a9(null,s.e,B.d9(new C.bjP(s,x,q,w,s.x,s.w,r.ax)),null)}}
var z=a.updateTypes(["p(ls,ls)","C(ls)","a2s(A)","a0o(A)","VN(A)","ls(X<c,@>)"])
C.dZz.prototype={
$2(d,e){var x,w=d.r
w=w.length!==0?w:d.w
x=e.r
return A.b.ad(x.length!==0?x:e.w,w)},
$S:z+0}
C.dWN.prototype={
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
C.dqr.prototype={
$0(){return this.a.e=!0},
$S:0}
C.dqs.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dqt.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dqi.prototype={
$1(d){return new C.a2s(this.a,null)},
$S:z+2}
C.dqw.prototype={
$3(d,e,f){return B.eP(A.v,f,null,1+A.k.K(Math.abs(e-this.a.length),0,1)*0.08,null,null)},
$C:"$3",
$R:3,
$S:52}
C.dqy.prototype={
$2(d,e){return A.cd},
$S:11}
C.dqx.prototype={
$2(d,e){var x=this.b
x=x>=640?350:x*0.84
return new B.a9(x,null,this.a.aIg(this.c[e],!0),null)},
$S:11}
C.dqz.prototype={
$2(d,e){return this.a.bHP(this.b[e])},
$S:27}
C.dqo.prototype={
$0(){return A8.oI(this.b,this.a.a.d)},
$S:0}
C.dqp.prototype={
$0(){return this.a.RV(!0)},
$S:0}
C.dqn.prototype={
$1(d){var x=this.a
return x.l(new C.dqk(x,d))},
$S:2}
C.dqk.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.dqm.prototype={
$0(){var x=this.a
x.w.cm(0,A.bO)
x.l(new C.dql(x))},
$S:0}
C.dql.prototype={
$0(){return this.a.f=""},
$S:0}
C.dqv.prototype={
$0(){var x=this.a
return x.l(new C.dqu(x,this.b))},
$S:0}
C.dqu.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.dqj.prototype={
$0(){var x,w=this.a.x,v=w.gbD(0).at
v.toString
x=A.c.gd9(w.f).Q
x.toString
return w.fl(A.k.K(v+this.b,0,x),A.ce,A.hT)},
$S:0}
C.dqq.prototype={
$0(){return this.a.bHN(this.b)},
$S:0}
C.ckd.prototype={
$0(){var x,w=this.b
B.af(w,!1).aK(null)
x=B.bn(new C.ckc(this.a),null,y.z)
B.af(w,!1).al(x)},
$S:0}
C.ckc.prototype={
$1(d){return new C.a0o(this.a.c,null)},
$S:z+3}
C.cke.prototype={
$0(){return B.je(B.dh(this.a.c.x,0,null),A.ei,null)},
$S:0}
C.ckf.prototype={
$0(){B.af(this.a,!1).aK(null)
return null},
$S:0}
C.bV2.prototype={
$1(d){return I.HC(A.b.q(d))},
$S:7}
C.bV3.prototype={
$1(d){return d.length!==0},
$S:1}
C.bV4.prototype={
$0(){return B.dy(this.a)},
$S:0}
C.bV5.prototype={
$0(){return B.je(B.dh(this.a.c.x,0,null),A.ei,null)},
$S:0}
C.bV6.prototype={
$1(d){var x=N.e4e(d)
x.toString
return new C.VN(x,D.cnI,A.o,A.a5,A.a6,14,null)},
$S:z+4}
C.bjO.prototype={
$0(){var x,w=this,v=null,u=B.l5(v,A.c3,v,v,v,B.bB(v,v,v,v,v,v,v,v,v,w.b,w.a),A.ag,w.c.a0(y.I).w,v,w.d,A.bE)
u.jN()
x=u.b.c
u.m()
return x},
$S:160}
C.bjP.prototype={
$2(d,e){var x=this,w=x.c
return B.cS(w,new C.bjN(x.a,w,new C.bjQ(x.b,e.b/2),x.d,x.e,x.f,x.r),null,null)},
$S:149}
C.bjQ.prototype={
$1(d){var x=this.b,w=A.k.K(this.a[d],0,x),v=x*d+(x-w)/2
return new B.W(v,v+w)},
$S:1624}
C.bjN.prototype={
$2(b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=null,a9=a7.b.x
a9===$&&B.e()
x=A.k.K(a9,0,1)
w=A.k.dr(x)
v=A.m.K(w+1,0,1)
u=x-w
a9=B.bO(b0,A.ak)
a9=a9==null?a8:a9.ax
t=a9===!0?0:a7.a.y*0.8
a9=a7.c
s=a9.$1(w)
r=s.a
q=s.b
p=a9.$1(v)
o=p.a
n=p.b
m=r+(o-r)*new B.cy(t,1,A.ec).a8(0,u)
a9=q+(n-q)*new B.cy(0,1-t,A.ce).a8(0,u)-m
l=a7.a
k=l.f
j=k/(0.6+0.4*(a9/((q-r)*(1-u)+(n-o)*u)))
i=y.p
h=B.a([],i)
for(g=B.h1(l.d,0,y.N),f=J.ag(g.a),g=g.b,e=new B.fP(f,g),d=l.c,a0=a7.d,a1=a7.e,a2=a7.f;e.t();){a3={}
a4=e.c
a4=a4>=0?new B.W(g+a4,f.gC(f)):B.az(B.de())
a3.a=null
a5=a3.a=a4.a
a6=d.d
a3=B.ca(A.bs,new B.cV(A.v,a8,a8,B.d(a4.b,a8,1,A.Us,a8,!1,a0.ca(B.aH(a1,a2,A.k.K(1-Math.abs(x-a5),0,1))),a8,a8,a8),a8),A.E,!1,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,new C.bjM(a3,l,b0),a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,!1,A.at)
h.push(new B.aQ(1,A.P,new B.ko(new B.ou(a8,a8,a8,a8,a8,a6===a5,!0,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,a8,A.S,a8,a8,a8,a8),!1,!1,a8,!1,!1,a3,a8),a8))}h=B.F(h,A.i,a8,A.d,A.e,0,a8)
return new B.aK(A.Q,a8,A.Y,A.t,B.a([h,B.b8(2+(k-j)/2,new B.c8(new B.t(l.r,a8,a8,B.r(k),a8,a8,A.l),A.ax,a8,a8),j,a8,m,a8,a8,a9)],i),a8)},
$S:54}
C.bjM.prototype={
$0(){return this.b.c.fl(this.a.a,A.ff,O.ih(this.c,A5.fQ))},
$S:0};(function installTearOffs(){var x=a._static_1
x(C,"f52","eIw",5)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.R,[C.VN,C.a2s,C.a0o,C.ad1,C.azD])
w(C.ls,B.T)
x(B.co,[C.dZz,C.dqy,C.dqx,C.dqz,C.bjP,C.bjN])
w(C.Gx,B.eQ)
x(B.bA,[C.dWN,C.dqi,C.dqw,C.dqn,C.ckc,C.bV2,C.bV3,C.bV6,C.bjQ])
w(C.LK,B.Q)
w(C.b0Q,B.Z)
x(B.c7,[C.dqr,C.dqs,C.dqt,C.dqo,C.dqp,C.dqk,C.dqm,C.dql,C.dqv,C.dqu,C.dqj,C.dqq,C.ckd,C.cke,C.ckf,C.bV4,C.bV5,C.bjO,C.bjM])})()
B.bm(b.typeUniverse,JSON.parse('{"VN":{"R":[],"h":[]},"a2s":{"R":[],"h":[]},"a0o":{"R":[],"h":[]},"LK":{"Q":[],"h":[]},"b0Q":{"Z":["LK"]},"ad1":{"R":[],"h":[]},"azD":{"R":[],"h":[]}}'))
var y=(function rtii(){var x=B.G
return{D:x("mh"),I:x("k2"),O:x("o<E>"),f:x("o<ls>"),s:x("o<c>"),p:x("o<h>"),n:x("o<M>"),e:x("O<ls>"),w:x("dc"),o:x("ls"),N:x("c"),q:x("fC"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aL_=new B.t(E.bF,null,null,null,null,null,A.af)
D.ely=new B.H("Novidades",null,A0.Uu,null,null,null,A.x,null,1,null,null)
D.eqi=new B.H("Leis e atos normativos publicados no Portal do Planalto com datas oficiais",null,G.bg,null,null,null,A.x,null,1,null,null)
D.cvr=x([D.ely,D.eqi],y.p)
D.b_L=new B.ee(A.B,A.d,A.F,A.i,null,A.j,null,0,D.cvr,null)
D.eu3=new B.H("Fonte: Di\xe1rio Oficial da Uni\xe3o / Portal do Planalto",null,G.bg,null,null,null,null,null,null,null,null)
D.bba=new B.aQ(1,A.P,D.eu3,null)
D.btf=new B.a7(M.rh,14,E.bF,null,null,null)
D.bvV=new B.a7(M.rh,12,E.bF,null,null,null)
D.bw9=new B.a7(A.cP,16,A.a6,null,null,null)
D.bwl=new B.a7(A3.hA,20,A.a6,null,null,null)
D.bwR=new B.a7(Aa.hf,16,A.a6,null,null,null)
D.bx9=new B.a7(Ac.nP,16,E.bF,null,null,null)
D.byd=new B.a7(A.k8,16,E.bF,null,null,null)
D.byn=new B.a7(A.aU,16,null,null,null,null)
D.ddL=new C.ls("Emenda Constitucional","EC n\xba 140/2026","Aposentadoria Especial de Agentes de Sa\xfade e Endemias","Altera o art. 198 da CF para dispor sobre a aposentadoria especial, o adicional de insalubridade e a regulariza\xe7\xe3o de v\xednculos dos Agentes Comunit\xe1rios de Sa\xfade e de Combate \xe0s Endemias.","2026-10-18","","https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc140.htm",null,null,"Rec\xe9m Promulgada")
D.ddJ=new C.ls("Lei Complementar","LC n\xba 238/2026","Normas Complementares de Assist\xeancia Financeira Previdenci\xe1ria","Estabelece normas or\xe7ament\xe1rias e financeiras suplementares para a complementa\xe7\xe3o de proventos e assist\xeancia da Uni\xe3o aos regimes previdenci\xe1rios dos entes federados.","2026-10-21","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp238.htm",null,null,"Outubro / 2026")
D.ddN=new C.ls("Lei Complementar","LC n\xba 214/2025","Institui\xe7\xe3o do IBS e da CBS (Regulamenta\xe7\xe3o da Reforma Tribut\xe1ria)","Institui o Imposto sobre Bens e Servi\xe7os (IBS) e a Contribui\xe7\xe3o sobre Bens e Servi\xe7os (CBS), dispondo sobre o Comit\xea Gestor do IBS e a transi\xe7\xe3o tribut\xe1ria do consumo.","2025-12-15","","https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm",null,null,"Reforma Tribut\xe1ria")
D.ddQ=new C.ls("Lei","Lei n\xba 14.994/2024","Pacote Antifeminic\xeddio: Crime Aut\xf4nomo e Pena de 20 a 40 Anos","Altera o C\xf3digo Penal, a Lei de Execu\xe7\xe3o Penal e a Lei dos Crimes Hediondos para tornar o feminic\xeddio crime aut\xf4nomo, aumentar a pena para 20 a 40 anos e agravar san\xe7\xf5es.","2024-10-10","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14994.htm",null,null,"Penal Rigoroso")
D.ddM=new C.ls("Lei","Lei n\xba 14.811/2024","Combate ao Bullying, Cyberbullying e Prote\xe7\xe3o da Crian\xe7a e Jovem","Institui medidas de prote\xe7\xe3o \xe0 crian\xe7a e ao adolescente contra a viol\xeancia nos estabelecimentos educacionais ou similares, prev\xea a Pol\xedtica Nacional e tipifica o bullying no CP.","2024-01-15","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/l14811.htm",null,null,"Ambiente Escolar")
D.ddR=new C.ls("Lei","Lei n\xba 14.790/2023","Regulamenta\xe7\xe3o das Apostas Esportivas e Jogos Online (Bets)","Disp\xf5e sobre a modalidade lot\xe9rica denominada apostas de quota fixa, outorga de autoriza\xe7\xe3o a operadores, tributa\xe7\xe3o e regras de jogo respons\xe1vel.","2023-12-30","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14790.htm",null,null,"Marco das Bets")
D.ddK=new C.ls("Lei","Lei n\xba 14.711/2023","Marco Legal das Garantias e Execu\xe7\xf5es Extrajudiciais","Aprimora as regras relativas ao tratamento do cr\xe9dito e garantias, permitindo execu\xe7\xe3o extrajudicial de hipoteca e atua\xe7\xe3o de agentes de garantia.","2023-10-31","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14711.htm",null,null,"Garantias & Cr\xe9dito")
D.ddP=new C.ls("Lei","Lei n\xba 14.611/2023","Igualdade Salarial e de Remunera\xe7\xe3o entre Mulheres e Homens","Disp\xf5e sobre a igualdade salarial e de crit\xe9rios remunerat\xf3rios entre mulheres e homens para a realiza\xe7\xe3o de trabalho de igual valor ou no exerc\xedcio da mesma fun\xe7\xe3o.","2023-07-04","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14611.htm",null,null,"Trabalho & Equidade")
D.ddO=new C.ls("Lei","Lei n\xba 14.532/2023","Tipifica\xe7\xe3o da Inj\xfaria Racial na Lei de Crimes de Racismo","Altera a Lei n\xba 7.716/1989 e o C\xf3digo Penal para tipificar a inj\xfaria racial como crime de racismo, tornando-a inafian\xe7\xe1vel e imprescrit\xedvel.","2023-01-12","","https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/l14532.htm",null,null,"Direitos Humanos")
D.aaa=x([D.ddL,D.ddJ,D.ddN,D.ddQ,D.ddM,D.ddR,D.ddK,D.ddP,D.ddO],y.f)
D.cnI=x(["Inteiro Teor","Explica\xe7\xe3o"],y.s)
D.VF=new C.Gx(0,"todos")
D.dJM=new B.aJ(D.VF,"Todas",A.o)
D.exB=new C.Gx(1,"emenda")
D.dKX=new B.aJ(D.exB,"Emendas Constitucionais",A.an)
D.exD=new C.Gx(3,"complementar")
D.dLu=new B.aJ(D.exD,"Leis Complementares",A.dd)
D.exC=new C.Gx(2,"lei")
D.dJV=new B.aJ(D.exC,"Leis Ordin\xe1rias",A.ar)
D.exE=new C.Gx(4,"mp")
D.dJ4=new B.aJ(D.exE,"Medidas Provis\xf3rias",A.bU)
D.exF=new C.Gx(5,"decreto")
D.dJA=new B.aJ(D.exF,"Decretos",A.cs)
D.csd=x([D.dJM,D.dKX,D.dLu,D.dJV,D.dJ4,D.dJA],B.G("o<+(Gx,c,E)>"))
D.cBf=x([],y.f)
D.dlY=new B.B(A.hd,Z.L9,null)
D.bwf=new B.a7(A.dX,14,E.bF,null,null,null)
D.ea7=new B.u(!0,E.bF,null,null,null,null,12,A.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.en8=new B.H("AN\xc1LISE DE IMPACTO JUR\xcdDICO",null,D.ea7,null,null,null,A.x,null,1,null,null)
D.baT=new B.aQ(1,A.P,D.en8,null)
D.cwt=x([D.bwf,A.b_,D.baT],y.p)
D.dQZ=new B.dl(A.a9,A.d,A.e,A.i,null,A.j,null,0,D.cwt,null)
D.dWs=new B.ak(1/0,1)
D.dXM=new H.dm(Y.av3,null)
D.em0=new B.H("Leis do Planalto atualizadas!",null,null,null,null,null,null,null,null,null,null)
D.dYB=new B.et(D.em0,null,null,null,null,null,null,null,null,null,null,null,null,A.ab,!1,null,null,null,A.t,null)
D.e7d=new B.u(!0,A.a6,null,null,null,null,14,null,A.bG,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8u=new B.u(!0,A.a5,null,null,null,null,20,A.al,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ear=new B.u(!0,A.a6,null,null,null,null,14,A.V,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eat=new B.u(!0,E.bF,null,null,null,null,11,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebh=new B.u(!0,E.bF,null,null,null,null,12,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ec6=new B.u(!0,E.bF,null,null,null,null,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecy=new B.u(!0,A.a5,null,null,null,null,12,A.V,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edM=new B.u(!0,Ae.fO,null,null,null,null,10,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eiK=new B.H("Mais recentes primeiro",null,G.bg,null,null,null,null,null,null,null,null)
D.elQ=new B.H("Leis rec\xe9m-publicadas no Di\xe1rio Oficial da Uni\xe3o (DOU) e Portal do Planalto",null,G.bg,null,null,null,null,null,null,null,null)
D.es_=new B.H("Ler Inteiro Teor no App",null,A.kl,null,null,null,null,null,null,null,null)
D.euy=new B.H("EMENTA OFICIAL",null,R.Jn,null,null,null,null,null,null,null,null)
D.evp=new B.H("Acessar no Portal do Planalto",null,A.bj,null,null,null,null,null,null,null,null)
D.ewV=new B.H("Nenhuma lei encontrada para o filtro ou termo pesquisado.",null,V.hM,A.I,null,null,null,null,null,null,null)})()};
(a=>{a["pr2u33nrTUIb0fxNbFnmnZN3BMA="]=a.current})($__dart_deferred_initializers__);