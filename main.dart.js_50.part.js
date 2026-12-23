((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,I,F,E,G,C={
dfT(d){var w=d==null?null:A.b.u(J.a1(d))
return w==null?"":w},
e6R(d){var w=J.O(d),v=C.dfT(w.h(d,"numero")),u=v.length===0?"Artigo":"Art. "+v
return new C.tA(u,C.dfT(w.h(d,"epigrafe")),C.dfT(w.h(d,"texto")),C.dfT(w.h(d,"capitulo")))},
e5A(){return new C.Hr(null)},
om:function om(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
tA:function tA(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Hr:function Hr(d){this.a=d},
aOI:function aOI(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w="alta"
_.c=_.a=null},
cMl:function cMl(d){this.a=d},
cMq:function cMq(d){this.a=d},
cMh:function cMh(d,e){this.a=d
this.b=e},
cMm:function cMm(d,e){this.a=d
this.b=e},
cMn:function cMn(d){this.a=d},
cMk:function cMk(d){this.a=d},
cMo:function cMo(d){this.a=d},
cMj:function cMj(d){this.a=d},
cMp:function cMp(d){this.a=d},
cMi:function cMi(d){this.a=d},
cMr:function cMr(d){this.a=d},
cMg:function cMg(){},
aHu:function aHu(d,e){this.c=d
this.a=e},
c65:function c65(d,e){this.a=d
this.b=e},
c64:function c64(d){this.a=d},
PO:function PO(d,e){this.c=d
this.a=e},
ahs:function ahs(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=""
_.x=50
_.y=!0
_.z=!1
_.Q=h
_.as=i
_.c=_.a=null},
cuW:function cuW(d){this.a=d},
cuV:function cuV(d,e){this.a=d
this.b=e},
cuE:function cuE(d,e){this.a=d
this.b=e},
cuF:function cuF(d,e){this.a=d
this.b=e},
cuG:function cuG(d){this.a=d},
cuH:function cuH(d,e){this.a=d
this.b=e},
cuM:function cuM(d){this.a=d},
cuN:function cuN(d){this.a=d},
cuO:function cuO(){},
cuD:function cuD(d,e){this.a=d
this.b=e},
cuC:function cuC(d,e){this.a=d
this.b=e},
cuB:function cuB(d){this.a=d},
cuR:function cuR(d){this.a=d},
cuS:function cuS(d){this.a=d},
cuQ:function cuQ(d,e){this.a=d
this.b=e},
cuT:function cuT(d){this.a=d},
cuP:function cuP(d,e){this.a=d
this.b=e},
cuU:function cuU(d){this.a=d},
cuL:function cuL(){},
cuK:function cuK(d,e){this.a=d
this.b=e},
cuJ:function cuJ(d,e){this.a=d
this.b=e},
cuI:function cuI(d,e){this.a=d
this.b=e}},D,H,K,L
J=c[1]
B=c[0]
A=c[2]
I=c[30]
F=c[28]
E=c[58]
G=c[59]
C=a.updateHolder(c[17],C)
D=c[57]
H=c[24]
K=c[23]
L=c[56]
C.om.prototype={}
C.tA.prototype={}
C.Hr.prototype={
M(){var w=null,v=$.aD()
return new C.aOI(new B.cI(A.bm,v),B.kk(!0,w,!0,!0,w,w,!1),new B.eS(0,!0,w,w,w,B.a([],x.F),v))}}
C.aOI.prototype={
p(){var w=this,v=w.d
v.a3$=$.aD()
v.Z$=0
w.e.p()
w.f.p()
w.a7()},
B(d){var w,v,u,t,s,r,q=this,p=null,o="lei-seca-audio",n="Buscar lei ou sigla",m=x.L,l=B.B(new B.S(D.coX,new C.cMl(A.b.u(q.r).toLowerCase()),m),m.i("G.E"))
m=q.f
w=q.w
w=I.bkK(B.a([new B.dg([A.iE,"Desempenho",new C.cMm(q,d),!1]),new B.dg([A.d6,"Favoritos",new C.cMn(q),w==="favoritos"]),new B.dg([A.ee,"Recentes",new C.cMo(q),w==="recentes"]),new B.dg([A.hb,"Em Alta",new C.cMp(q),w==="alta"])],x.R),q.d,q.e,n,"Constitui\xe7\xe3o, C\xf3digo Penal, CPC e as mais cobradas primeiro",o,A.aP,A.cL,y.d,"assets/images/lei-seca-painel.webp",new C.cMq(q),"Lei Seca","em \xe1udio")
v=x.p
u=B.a([],v)
t=q.w
s=t==="favoritos"
if(s||t==="recentes")u.push(new B.y(A.je,B.c(s?"Nenhum favorito ainda. Ou\xe7a uma audioaula e favorite para ela aparecer aqui.":"Nada ouvido ainda. Comece por Em Alta e o recente aparece aqui.",p,p,p,p,p,E.QW,A.H,p,p),p))
else{t=l.length
if(t===0)u.push(D.cN0)
else for(r=0;r<l.length;l.length===t||(0,B.J)(l),++r)A.c.v(u,B.a([new C.aHu(l[r],p),A.a1],v))}return B.bO(p,A.P,new B.aH(A.R,p,A.Z,A.r,B.a([B.bw(!0,p,B.a([w,new B.y(E.Ku,B.u(u,A.j,p,A.d,A.e,0,A.i),p)],v),m,p,E.K8,p,p,A.C,!1),B.AS(o,D.aRZ,320,new C.cMr(q),p,n,m)],v),p),p,p,p,p)},
bsv(d){return B.d0(A.v,null,new C.cMg(),null,d,!0,!0,!1,A.d3,null,!1,!1,x.H)}}
C.aHu.prototype={
B(d){var w=null,v=this.c,u=v.f,t=x.p
return B.aL(!1,A.B,!0,B.o(16),B.ar(!1,B.o(16),!0,new B.y(A.bA,B.F(B.a([new B.a0(48,48,B.ae(v.r,u,w,w,w,26),w),A.V,B.R(B.u(B.a([B.c(v.b,w,w,w,w,w,E.QV,w,w,w),A.aM,B.c(v.d,w,w,w,w,w,A.vQ,w,w,w),A.ad,B.F(B.a([B.c(v.c,w,w,w,w,w,B.a7(w,w,u,w,w,w,w,w,w,w,w,12,w,w,A.K,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.O,new F.CW(v.e,w)],t),A.j,w,A.d,A.e,0,w,w)],t),A.n,w,A.d,A.e,0,A.i),1),A.kK],t),A.j,w,A.d,A.e,0,w,w),w),w,!0,w,w,w,w,new B.K("lei-seca-audio-lei-"+v.a,x.O),w,w,w,w,w,w,new C.c65(this,d),w,w,w,w,w,w,w),A.h,A.v,0,w,w,w,w,w,A.N)}}
C.PO.prototype={
M(){var w=null,v=B.a([],x.F),u=$.aD()
return new C.ahs(new B.eS(0,!0,w,w,w,v,u),new B.cI(A.bm,u),B.kk(!0,w,!0,!0,w,w,!1),B.a([],x.n),E.F6,B.aw(x.N))}}
C.ahs.prototype={
a0(){var w=this
w.a4()
w.d.ag(0,w.gbsr())
F.a35("lei-seca").b5(new C.cuW(w),x.P)
w.Ov()},
ZA(d){return this.b5L(d)},
b5L(d){var w=0,v=B.k(x.H),u=this,t
var $async$ZA=B.f(function(e,f){if(e===1)return B.h(f,v)
for(;;)switch(w){case 0:w=2
return B.b(F.SJ("lei-seca",u.a.c.a+"-"+d.a,u.as),$async$ZA)
case 2:t=f
if(u.c!=null)u.l(new C.cuE(u,t))
return B.i(null,v)}})
return B.j($async$ZA,v)},
p(){var w=this,v=w.e
v.a3$=$.aD()
v.Z$=0
w.f.p()
w.d.p()
w.a7()},
bss(){var w,v,u=this,t=u.d.f
if(t.length===0)return
w=A.c.gd1(t).at
w.toString
t=A.c.gd1(t).Q
t.toString
if(w>t-600){v=u.gazO().length
if(u.x<v)u.l(new C.cuF(u,v))}},
Ov(){var w=0,v=B.k(x.H),u,t=this,s,r
var $async$Ov=B.f(function(d,e){if(d===1)return B.h(e,v)
for(;;)switch(w){case 0:t.l(new C.cuG(t))
s=t.a.c
w=3
return B.b(B.a_o(s.b,s.a,""),$async$Ov)
case 3:r=e
if(t.c==null){w=1
break}t.l(new C.cuH(t,r))
case 1:return B.i(u,v)}})
return B.j($async$Ov,v)},
gazO(){var w,v,u=this,t=A.b.u(u.w).toLowerCase(),s=u.r
if(t.length===0){s=B.B(s,x.Q)
w=s}else{v=B.T(s).i("S<1>")
w=B.B(new B.S(s,new C.cuM(t),v),v.i("G.E"))}s=u.Q
if(s===E.p0){s=B.T(w).i("S<1>")
w=B.B(new B.S(w,new C.cuN(u),s),s.i("G.E"))}else if(s===E.OZ)A.c.bF(w,new C.cuO())
return w},
bsq(d){var w=this.c
w.toString
B.d0(A.og,null,new C.cuD(this,d),null,w,!0,!0,!1,A.d3,null,!1,!1,x.H)},
B(d){var w=this,v=null,u="Buscar artigo ou texto",t=w.a.c,s=w.d,r=x.p,q=t.f
return B.bO(v,A.P,new B.aH(A.R,v,A.Z,A.r,B.a([B.nq(v,A.r,s,A.E,A.bO,v,v,!1,v,v,A.C,B.a([new B.d3(new B.y(new B.M(8,B.a5(d,A.bi,x.w).w.r.b+8,16,0),B.F(B.a([B.aS(v,A.j1,v,v,A.oF,v,v,new C.cuR(d),v,v,v,"Voltar",v),B.R(B.c(t.c+" em \xe1udio",v,1,A.u,v,v,A.zz,v,v,v),1)],r),A.j,v,A.d,A.e,0,v,v),v),v),new B.d3(new B.y(A.BZ,B.cL(v,A.t,!1,v,!0,A.r,v,B.cP(),w.e,v,v,v,v,v,2,B.e7(v,new B.c1(4,B.o(14),A.x),v,v,v,v,v,v,!0,v,v,v,v,v,v,A.v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,A.bN,u,v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,A.ur,v,v,v,v,v,v,v,v,v,v,v,v,v),A.E,!0,v,v,!0,v,!1,w.f,A.aJ,v,v,v,D.e3U,v,v,v,v,v,1,v,v,!1,"\u2022",v,new C.cuS(w),v,v,v,!1,v,v,!1,v,!0,v,A.au,v,v,v,v,v,v,v,v,v,v,v,A.bD,!0,A.af,v,A.aW,v,v,v,v),v),v),new B.d3(new B.y(A.BV,new F.R7(w.Q,new C.cuT(w),q,"lei-seca-audio",v),v),v),w.bsu()],r)),B.AS("lei-seca-audio-lista",q,180,new C.cuU(w),v,u,s),B.Rf(D.e1o,q,24,s)],r),v),v,v,v,v)},
bsu(){var w,v,u=this,t=null
if(u.y)return G.aq3
if(u.z)return B.GY(B.aT(B.u(B.a([A.CT,A.y,D.dJf,A.ar,B.cm(A.cW,t,u.gbst(),t)],x.p),A.j,t,A.d,A.G,0,A.i),t,t,t),!1)
w=u.gazO()
if(w.length===0)return B.GY(B.aT(B.c(u.Q===E.p0?"Nenhum favorito ainda. Toque no marcador de um artigo para ele aparecer aqui.":"Nenhum artigo encontrado.",t,t,t,t,t,A.bN,A.H,t,t),t,t,t),!1)
v=B.c3(w,0,B.cG(u.x,"count",x.S),B.T(w).c).bA(0)
return new B.iD(E.Km,B.N0(new C.cuK(u,v),v.length,t,new C.cuL()),t)}}
var z=a.updateTypes(["D(tA)","D(om)","PO(E)","~()","ac<~>()","v(tA,tA)","~(wt)","tA(a6<e,@>)"])
C.cMl.prototype={
$1(d){var w=this.a
return w.length===0||A.b.k(d.b.toLowerCase(),w)||A.b.k(d.c.toLowerCase(),w)||A.b.k(d.d.toLowerCase(),w)},
$S:z+1}
C.cMq.prototype={
$1(d){var w=this.a
return w.l(new C.cMh(w,d))},
$S:4}
C.cMh.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cMm.prototype={
$0(){return this.a.bsv(this.b)},
$S:0}
C.cMn.prototype={
$0(){var w=this.a
return w.l(new C.cMk(w))},
$S:0}
C.cMk.prototype={
$0(){return this.a.w="favoritos"},
$S:0}
C.cMo.prototype={
$0(){var w=this.a
return w.l(new C.cMj(w))},
$S:0}
C.cMj.prototype={
$0(){return this.a.w="recentes"},
$S:0}
C.cMp.prototype={
$0(){var w=this.a
return w.l(new C.cMi(w))},
$S:0}
C.cMi.prototype={
$0(){return this.a.w="alta"},
$S:0}
C.cMr.prototype={
$0(){var w=this.a
return B.xB(w.f,w.e)},
$S:0}
C.cMg.prototype={
$1(d){var w=null
return new B.y(L.C_,B.u(B.a([E.RX,A.M,B.c(y.d,w,w,w,w,w,A.GH,w,w,w)],x.p),A.n,w,A.d,A.G,0,A.i),w)},
$S:112}
C.c65.prototype={
$0(){return B.ag(this.b,!1).aD(B.bx(new C.c64(this.a),null,x.z))},
$S:0}
C.c64.prototype={
$1(d){return new C.PO(this.a.c,null)},
$S:z+2}
C.cuW.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.cuV(w,d))},
$S:239}
C.cuV.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cuE.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cuF.prototype={
$0(){var w=this.a
return w.x=A.m.a_(w.x+50,0,this.b)},
$S:0}
C.cuG.prototype={
$0(){var w=this.a
w.y=!0
w.z=!1},
$S:0}
C.cuH.prototype={
$0(){var w=this.a,v=J.bv(this.b,C.ekL(),x.Q)
v=B.B(v,v.$ti.i("aq.E"))
w.r=v
w.y=!1
w.z=v.length===0
w.x=50},
$S:0}
C.cuM.prototype={
$1(d){var w=this.a
return A.b.k(d.a.toLowerCase(),w)||A.b.k(d.b.toLowerCase(),w)||A.b.k(d.c.toLowerCase(),w)},
$S:z+0}
C.cuN.prototype={
$1(d){var w=this.a
return w.as.k(0,w.a.c.a+"-"+d.a)},
$S:z+0}
C.cuO.prototype={
$2(d,e){var w=d.b.length===0?1:0
return A.m.ae(w,e.b.length===0?1:0)},
$S:z+5}
C.cuD.prototype={
$1(d){var w=null,v=this.b,u=v.a,t=this.a,s=x.p,r=B.a([B.aT(B.p(w,w,A.h,w,w,new B.q(A.eI,w,w,B.o(999),w,w,A.k),w,5,w,w,w,w,w,44),w,w,w),A.J,B.c(u+" \xb7 "+t.a.c.c,w,w,w,w,w,A.nv,w,w,w)],s),q=v.b
if(q.length!==0)A.c.v(r,B.a([A.ad,B.c(q,w,w,w,w,w,B.a7(w,w,t.a.c.f,w,w,w,w,w,w,w,w,12.5,w,w,A.K,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],s))
r.push(A.y)
r.push(new B.bK(1,A.ak,B.dI(B.c(v.c,w,w,w,w,w,E.Rx,w,w,w),w,A.E,w,w,w,w,!1,A.C),w))
r.push(A.bU)
if(t.a.c.a==="cp"&&D.ap5.k(0,u))A.c.v(r,B.a([B.d4(D.bda,new B.K("direito-desenhado-"+u+"-cp",x.O),D.dS6,new C.cuC(d,v),B.bY(A.aP,w,w,w,w,A.f,w,A.vv,w,w,new B.bc(B.o(14),A.x),w,w,w)),A.y],s))
if(!(t.a.c.a==="cp"&&D.ap5.k(0,u))){v=t.a.c.f.j(0.14)
u=B.o(14)
r.push(B.p(w,B.F(B.a([B.ae(A.e3,t.a.c.f,w,w,w,20),A.ai,D.b2B],s),A.j,w,A.d,A.e,0,w,w),A.h,w,w,new B.q(v,w,w,u,w,w,A.k),w,w,w,w,A.iB,w,w,w))}return B.cg(!0,new B.y(E.KA,B.u(r,A.n,w,A.d,A.G,0,A.i),w),A.U,!0)},
$S:38}
C.cuC.prototype={
$0(){var w=this.a
B.ag(w,!1).cp()
B.ag(w,!1).aD(B.bx(new C.cuB(this.b),null,x.z))},
$S:0}
C.cuB.prototype={
$1(d){var w
switch(this.a.a){case"Art. 1":w=D.dml
break
case"Art. 2":w=D.dmm
break
default:w=D.dmn
break}return w},
$S:18}
C.cuR.prototype={
$0(){return B.ag(this.a,!1).ej()},
$S:0}
C.cuS.prototype={
$1(d){var w=this.a
return w.l(new C.cuQ(w,d))},
$S:4}
C.cuQ.prototype={
$0(){var w=this.a
w.w=this.b
w.x=50},
$S:0}
C.cuT.prototype={
$1(d){var w=this.a
return w.l(new C.cuP(w,d))},
$S:z+6}
C.cuP.prototype={
$0(){var w=this.a
w.Q=this.b
w.x=50},
$S:0}
C.cuU.prototype={
$0(){var w=this.a
return B.xB(w.d,w.f)},
$S:0}
C.cuL.prototype={
$2(d,e){return A.a1},
$S:11}
C.cuK.prototype={
$2(d,e){var w,v,u,t,s,r=null,q=this.b[e],p=B.o(16),o=B.o(16),n=this.a,m=n.a.c.f.j(0.16),l=n.a.c
m=B.p(r,B.ae(A.kJ,l.f,r,r,r,24),A.h,r,r,new B.q(m,r,r,r,r,r,A.ac),r,44,r,r,r,r,r,44)
w=q.b
v=q.a
w=B.c(w.length===0?v:v+" \xb7 "+w,r,1,A.u,r,r,E.Rm,r,r,r)
u=B.c(q.c,r,2,A.u,r,r,A.zG,r,r,r)
t=B.a([],x.s)
s=q.d
if(s.length!==0)t.push(s)
s=x.p
return B.aL(!1,A.B,!0,p,B.ar(!1,o,!0,new B.y(A.bA,B.F(B.a([m,A.V,B.R(B.u(B.a([w,A.co,u,A.at,B.ck(A.aB,B.a([new F.CW(l.e,r),B.c(A.c.a5(t," \xb7 "),r,1,A.u,r,r,B.a7(r,r,n.a.c.f,r,r,r,r,r,r,r,r,11.5,r,r,A.K,r,r,!0,r,r,r,r,r,r,r,r),r,r,r)],s),A.hk,r,4,8)],s),A.n,r,A.d,A.e,0,A.i),1),new F.Rd(n.as.k(0,n.a.c.a+"-"+v),new C.cuI(n,q),n.a.c.f,r)],s),A.n,r,A.d,A.e,0,r,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,new C.cuJ(n,q),r,r,r,r,r,r,r),A.h,A.v,0,r,r,r,r,r,A.N)},
$S:74}
C.cuJ.prototype={
$0(){return this.a.bsq(this.b)},
$S:0}
C.cuI.prototype={
$0(){return this.a.ZA(this.b)},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u
w(C,"ekL","e6R",7)
var u
v(u=C.ahs.prototype,"gbsr","bss",3)
v(u,"gbst","Ov",4)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.a_,[C.om,C.tA])
w(B.a9,[C.Hr,C.PO])
w(B.ab,[C.aOI,C.ahs])
w(B.iZ,[C.cMl,C.cMq,C.cMg,C.c64,C.cuW,C.cuM,C.cuN,C.cuD,C.cuB,C.cuS,C.cuT])
w(B.jF,[C.cMh,C.cMm,C.cMn,C.cMk,C.cMo,C.cMj,C.cMp,C.cMi,C.cMr,C.c65,C.cuV,C.cuE,C.cuF,C.cuG,C.cuH,C.cuC,C.cuR,C.cuQ,C.cuP,C.cuU,C.cuJ,C.cuI])
v(C.aHu,B.ah)
w(B.ly,[C.cuO,C.cuL,C.cuK])})()
B.k4(b.typeUniverse,JSON.parse('{"PO":{"a9":[],"l":[]},"Hr":{"a9":[],"l":[]},"aOI":{"ab":["Hr"]},"aHu":{"ah":[],"l":[]},"ahs":{"ab":["PO"]}}'))
var y={d:"Ou\xe7a a lei seca artigo por artigo, das leis mais cobradas primeiro."}
var x=(function rtii(){var w=B.ao
return{R:w("I<+(aa,e,~()?,D)>"),F:w("I<l9>"),s:w("I<e>"),p:w("I<l>"),n:w("I<tA>"),w:w("iA"),P:w("c_"),N:w("e"),O:w("K<e>"),L:w("S<om>"),Q:w("tA"),z:w("@"),S:w("v"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.aRZ=new B.A(1,0.054901960784313725,0.6470588235294118,0.6431372549019608,A.p)
D.dGH=new B.z("Audioaula deste artigo em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,G.ato,null,null,null,null,null,null,null,null)
D.b2B=new B.aP(1,A.Q,D.dGH,null)
D.bda=new B.U(A.qH,null,null,null,null,null)
D.bsX=new C.om("cf88","Constitui\xe7\xe3o Federal","CF/88","A lei maior, direitos e garantias fundamentais",3,A.bP,A.e2)
D.bsY=new C.om("cp","C\xf3digo Penal","CP","Crimes e penas, Decreto-Lei n\xba 2.848/1940",3,A.cw,A.cn)
D.bt2=new C.om("cpc","C\xf3digo de Processo Civil","CPC","O processo civil do come\xe7o ao fim",3,A.dd,A.bT)
D.bt3=new C.om("cpp","C\xf3digo de Processo Penal","CPP","Inqu\xe9rito, a\xe7\xe3o penal e julgamento",3,A.ey,A.c5)
D.bt1=new C.om("cc","C\xf3digo Civil","CC","Contratos, fam\xedlia, bens e obriga\xe7\xf5es",2,A.aq,A.qI)
D.bsW=new C.om("clt","CLT","CLT","Consolida\xe7\xe3o das Leis do Trabalho",2,A.bz,A.hD)
D.bt_=new C.om("cdc","C\xf3digo de Defesa do Consumidor","CDC","Direitos de quem compra e deveres de quem vende",2,A.kr,A.M7)
D.bsZ=new C.om("ctn","C\xf3digo Tribut\xe1rio Nacional","CTN","Impostos, taxas e contribui\xe7\xf5es",2,A.hs,A.n5)
D.bt0=new C.om("eoab","Estatuto da OAB","EOAB","A lei da advocacia, Lei n\xba 8.906/1994",2,A.o,A.cO)
D.bt4=new C.om("eca","Estatuto da Crian\xe7a e do Adolescente","ECA","Prote\xe7\xe3o integral de crian\xe7as e adolescentes",1,A.o1,A.CA)
D.coX=w([D.bsX,D.bsY,D.bt2,D.bt3,D.bt1,D.bsW,D.bt_,D.bsZ,D.bt0,D.bt4],B.ao("I<om>"))
D.dFZ=new B.z("Nenhuma lei com esse nome.",null,A.rC,A.H,null,null,null,null,null,null,null)
D.cN0=new B.y(A.je,D.dFZ,null)
D.cEX={"Art. 1":0,"Art. 2":1,"Art. 5":2}
D.ap5=new B.cd(D.cEX,3,B.ao("cd<e>"))
D.dml=new H.Hg(null)
D.dmm=new H.Hi(null)
D.dmn=new K.D1(null)
D.dJf=new B.z("N\xe3o foi poss\xedvel carregar os artigos desta lei.",null,A.bD,null,null,null,null,null,null,null,null)
D.dS6=new B.z("Direito Desenhado, assistir na lousa",null,A.hR,null,null,null,null,null,null,null,null)
D.e1o=new B.K("voltar-topo-lei-seca-audio",x.O)
D.e3U=new B.K("lei-seca-audio-busca",x.O)})()};
(a=>{a["xEowHwkbxuvAfT0xHUS8JSS2uJQ="]=a.current})($__dart_deferred_initializers__);