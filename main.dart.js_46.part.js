((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,K,C={
xu(d){var w=d==null?null:A.b.u(J.a1(d))
return w==null?"":w},
ecb(d){var w,v,u,t,s,r,q,p,o=null,n=x.f,m=n.b(d)?J.w(d,"frases"):o
if(!x.j.b(m))return A.hd
w=B.a([],x.I)
for(v=J.ai(m);v.t();){u=v.gC(v)
if(n.b(u)){t=J.O(u)
s=t.h(u,"paragrafo")
if(typeof s=="number")s=A.l.ab(s)
else{s=s==null?o:A.b.u(J.a1(s))
s=B.bm(s==null?"":s,o)}if(s==null)s=0
r=B.cz(t.h(u,"inicio"))
if(r==null)r=o
if(r==null)r=0
q=B.cz(t.h(u,"fim"))
if(q==null)q=o
if(q==null)q=0
p=t.h(u,"texto")
p=p==null?o:A.b.u(J.a1(p))
if(p==null)p=""
t=t.h(u,"formato")
t=t==null?o:A.b.u(J.a1(t))
switch(t==null?"":t){case"titulo":t=A.fM
break
case"topico":t=A.ot
break
case"citacao":t=A.ZX
break
case"destaque":t=A.mZ
break
default:t=A.bx
break}w.push(new E.cv(s,r,q,p,t,o))}}return w},
eff(d){var w,v,u,t,s,r,q=x.f,p=q.b(d)?J.w(d,"tabela"):null
if(!q.b(p))return A.fS
q=J.O(p)
w=q.h(p,"paragrafo")
v=typeof w=="number"?A.l.ab(w):B.bm(C.xu(w),null)
if(v==null)v=5
u=new C.dfD()
w=C.xu(q.h(p,"titulo"))
t=u.$1(q.h(p,"cabecalho"))
s=B.a([],x.E)
r=x.j
if(r.b(q.h(p,"linhas")))for(q=J.ai(r.a(q.h(p,"linhas")));q.t();)s.push(u.$1(q.gC(q)))
return B.Z([v,new C.CV(w,t,s)],x.S,x.D)},
e9n(d){return C.e9m(d)},
e9m(d){var w,v,u,t,s,r,q="audio_transcricao",p=J.O(d),o=C.xu(p.h(d,"tipo")),n=C.xu(p.h(d,"tribunal")),m=p.h(d,"numero"),l=typeof m=="number"?A.l.ab(m):B.bm(C.xu(m),null)
m=p.h(d,"numero_proposta")
w=typeof m=="number"?A.l.ab(m):B.bm(C.xu(m),null)
switch(o){case"vinculante":m=A.b.u("S\xfamula Vinculante "+B.m(l==null?"":l))
break
case"proposta_vinculante":m=A.b.u("PSV "+B.m(w==null?"":w)+", proposta aprovada")
break
default:m=A.b.u("S\xfamula "+B.m(l==null?"":l)+" do "+n)
break}v=C.xu(p.h(d,"enunciado"))
u=C.xu(p.h(d,"situacao"))
t=C.xu(p.h(d,"ramo"))
s=C.xu(p.h(d,"audio_url"))
B.cz(p.h(d,"audio_duracao_segundos"))
r=p.h(d,"peso_cobranca")
r=typeof r=="number"?A.l.ab(r):B.bm(C.xu(r),null)
r=A.m.a_(r==null?1:r,1,3)
return new C.DY(m,v,u,t,o,l,s,C.ecb(p.h(d,q)),C.eff(p.h(d,q)),C.xu(p.h(d,"audio_roteiro")),r)},
e5E(){return new C.HD(null)},
u5:function u5(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dfD:function dfD(){},
DY:function DY(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.x=k
_.y=l
_.z=m
_.Q=n},
HD:function HD(d){this.a=d},
aPc:function aPc(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w="alta"
_.c=_.a=null},
d4X:function d4X(d){this.a=d},
d51:function d51(d){this.a=d},
d4T:function d4T(d,e){this.a=d
this.b=e},
d4Y:function d4Y(d,e){this.a=d
this.b=e},
d4Z:function d4Z(d){this.a=d},
d4W:function d4W(d){this.a=d},
d5_:function d5_(d){this.a=d},
d4V:function d4V(d){this.a=d},
d50:function d50(d){this.a=d},
d4U:function d4U(d){this.a=d},
d52:function d52(d){this.a=d},
d4S:function d4S(){},
aHs:function aHs(d,e){this.c=d
this.a=e},
c63:function c63(d,e){this.a=d
this.b=e},
c61:function c61(d){this.a=d},
PT:function PT(d,e){this.c=d
this.a=e},
ai1:function ai1(d,e,f,g,h,i){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=""
_.x=!0
_.Q=_.z=_.y=!1
_.as=h
_.at=i
_.c=_.a=_.ax=null},
cOy:function cOy(d){this.a=d},
cOx:function cOx(d,e){this.a=d
this.b=e},
cOi:function cOi(d,e){this.a=d
this.b=e},
cOu:function cOu(d,e){this.a=d
this.b=e},
cOk:function cOk(d){this.a=d},
cOl:function cOl(d){this.a=d},
cOm:function cOm(d,e){this.a=d
this.b=e},
cOn:function cOn(d){this.a=d},
cOj:function cOj(d,e){this.a=d
this.b=e},
cOh:function cOh(d,e){this.a=d
this.b=e},
cOg:function cOg(d,e,f){this.a=d
this.b=e
this.c=f},
cOv:function cOv(d){this.a=d},
cOw:function cOw(d){this.a=d},
cOq:function cOq(d){this.a=d},
cOr:function cOr(d){this.a=d},
cOt:function cOt(){},
cOs:function cOs(d,e){this.a=d
this.b=e},
cOp:function cOp(d,e){this.a=d
this.b=e},
cOo:function cOo(d,e){this.a=d
this.b=e},
CV:function CV(d,e,f){this.a=d
this.b=e
this.c=f}},D,G,F,E,L,I,M,H
J=c[1]
B=c[0]
A=c[2]
K=c[30]
C=a.updateHolder(c[16],C)
D=c[64]
G=c[28]
F=c[58]
E=c[26]
L=c[63]
I=c[59]
M=c[56]
H=c[53]
C.u5.prototype={}
C.DY.prototype={
gakd(){var w=this.f
return this.e+"-"+B.m(w==null?this.a:w)}}
C.HD.prototype={
M(){var w=null,v=$.aD()
return new C.aPc(new B.cI(A.bm,v),B.kk(!0,w,!0,!0,w,w,!1),new B.eS(0,!0,w,w,w,B.a([],x.F),v))}}
C.aPc.prototype={
p(){var w=this,v=w.d
v.a3$=$.aD()
v.Z$=0
w.e.p()
w.f.p()
w.a7()},
B(d){var w,v,u,t,s,r,q=this,p=null,o="sumulas-audio",n="Buscar tribunal ou categoria",m=x.T,l=B.B(new B.S(D.bNd,new C.d4X(A.b.u(q.r).toLowerCase()),m),m.i("G.E"))
m=q.f
w=q.w
w=K.bkK(B.a([new B.dg([A.iE,"Desempenho",new C.d4Y(q,d),!1]),new B.dg([A.d6,"Favoritos",new C.d4Z(q),w==="favoritos"]),new B.dg([A.ee,"Recentes",new C.d5_(q),w==="recentes"]),new B.dg([A.hb,"Em Alta",new C.d50(q),w==="alta"])],x.R),q.d,q.e,n,"Vinculantes primeiro, depois STF, STJ, TST, TSE e STM",o,A.o,A.x7,y.c,"assets/images/sumulas-painel.webp",new C.d51(q),"S\xfamulas","em \xe1udio")
v=x.p
u=B.a([],v)
t=q.w
s=t==="favoritos"
if(s||t==="recentes")u.push(new B.y(A.je,B.c(s?"Nenhum favorito ainda. Ou\xe7a uma audioaula e favorite para ela aparecer aqui.":"Nada ouvido ainda. Comece por Em Alta e o recente aparece aqui.",p,p,p,p,p,F.QW,A.H,p,p),p))
else{t=l.length
if(t===0)u.push(D.cNy)
else for(r=0;r<l.length;l.length===t||(0,B.J)(l),++r)A.c.v(u,B.a([new C.aHs(l[r],p),A.a1],v))}return B.bO(p,A.P,new B.aH(A.R,p,A.Z,A.r,B.a([B.bw(!0,p,B.a([w,new B.y(F.Ku,B.u(u,A.j,p,A.d,A.e,0,A.i),p)],v),m,p,F.K8,p,p,A.C,!1),B.AS(o,A.o,320,new C.d52(q),p,n,m)],v),p),p,p,p,p)},
bGX(d){return B.d0(A.v,null,new C.d4S(),null,d,!0,!0,!1,A.d3,null,!1,!1,x.H)}}
C.aHs.prototype={
B(d){var w=null,v=this.c,u=v.w,t=x.p
return B.aL(!1,A.B,!0,B.o(16),B.ar(!1,B.o(16),!0,new B.y(A.bA,B.F(B.a([new B.a0(48,48,B.ae(v.x,u,w,w,w,26),w),A.V,B.R(B.u(B.a([B.c(v.b,w,w,w,w,w,F.QV,w,w,w),A.aM,B.c(v.c,w,w,w,w,w,A.vQ,w,w,w),A.ad,B.F(B.a([B.c(""+v.f+" s\xfamulas",w,w,w,w,w,B.a7(w,w,u,w,w,w,w,w,w,w,w,12,w,w,A.K,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.O,new G.CW(v.r,w)],t),A.j,w,A.d,A.e,0,w,w)],t),A.n,w,A.d,A.e,0,A.i),1),A.kK],t),A.j,w,A.d,A.e,0,w,w),w),w,!0,w,w,w,w,new B.K("sumulas-audio-categoria-"+v.a,x.O),w,w,w,w,w,w,new C.c63(this,d),w,w,w,w,w,w,w),A.h,A.v,0,w,w,w,w,w,A.N)}}
C.PT.prototype={
M(){var w=null,v=B.a([],x.F),u=$.aD()
return new C.ai1(new B.eS(0,!0,w,w,w,v,u),new B.cI(A.bm,u),B.kk(!0,w,!0,!0,w,w,!1),B.a([],x.A),F.F6,B.aw(x.N))}}
C.ai1.prototype={
a0(){var w=this
w.a4()
w.d.ag(0,w.gbGT())
G.a35("sumulas").b5(new C.cOy(w),x.a)
w.ya(!0)},
p(){var w=this,v=w.ax
if(v!=null)v.T(0)
v=w.e
v.a3$=$.aD()
v.Z$=0
w.f.p()
w.d.p()
w.a7()},
bGU(){var w,v=this,u=v.d.f
if(u.length===0||v.y||v.Q)return
w=A.c.gd1(u).at
w.toString
u=A.c.gd1(u).Q
u.toString
if(w>u-600)v.bGV()},
a11(d){return this.b5R(d)},
b5R(d){var w=0,v=B.k(x.H),u=this,t
var $async$a11=B.f(function(e,f){if(e===1)return B.h(f,v)
for(;;)switch(w){case 0:w=2
return B.b(G.SJ("sumulas",d.gakd(),u.at),$async$a11)
case 2:t=f
if(u.c!=null)u.l(new C.cOi(u,t))
return B.i(null,v)}})
return B.j($async$a11,v)},
bva(d){var w=this
if(d===w.as)return
w.l(new C.cOu(w,d))
if(d!==F.p0)w.ya(!0)},
ya(d){return this.baV(d)},
bGV(){return this.ya(!1)},
baV(a0){var w=0,v=B.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$ya=B.f(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:if(a0)r.l(new C.cOk(r))
else r.l(new C.cOl(r))
t=4
q=r.a.c
h=$.bb().b
h===$&&B.d()
p=h.a6("sumulas").aQ(0,"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url,audio_duracao_segundos,peso_cobranca,audio_transcricao,audio_roteiro").ah("tribunal",q.d)
p=q.e.length===1?p.ah("tipo",A.c.gP(q.e)):p.jW("tipo",q.e)
o=A.b.u(r.w)
if(J.ap(o)!==0){n=B.bm(o,null)
if(n!=null)p=p.nn("numero.eq."+B.m(n)+",numero_proposta.eq."+B.m(n))
else{h=B.Q("[%(),*]",!0,!1,!1,!1)
m=A.b.u(B.a8(o,h," "))
if(J.ap(m)!==0)p=p.nn("enunciado.ilike.%"+B.m(m)+"%,ramo.ilike.%"+B.m(m)+"%")}}l=r.r.length
k=r.as===F.OZ?J.dzJ(p,"peso_cobranca",!1):p
w=7
return B.b(J.dVp(k,"numero",!0,!1).zb(0,"numero_proposta",!0,!1).np(l,l+50-1).aS(0,A.eV),$async$ya)
case 7:j=a2
h=J.dh(j,x.P)
g=B.H(h).i("a2<aO.E,DY>")
f=B.B(new B.a2(h,C.eoA(),g),g.i("aq.E"))
i=f
if(r.c==null){w=1
break}r.l(new C.cOm(r,i))
t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c==null){w=1
break}r.l(new C.cOn(r))
w=6
break
case 3:w=2
break
case 6:case 1:return B.i(u,v)
case 2:return B.h(s.at(-1),v)}})
return B.j($async$ya,v)},
bGS(d){var w=this.ax
if(w!=null)w.T(0)
this.ax=B.cy(A.e0,new C.cOj(this,d))},
bGQ(d){var w=this.c
w.toString
B.d0(A.og,null,new C.cOh(this,d),null,w,!0,!0,!1,A.d3,null,!1,!1,x.H)},
B(d){var w=this,v=null,u="Buscar n\xfamero ou tema",t=w.a.c,s=w.d,r=x.p,q=t.w
return B.bO(v,A.P,new B.aH(A.R,v,A.Z,A.r,B.a([B.nq(v,A.r,s,A.E,A.bO,v,v,!1,v,v,A.C,B.a([new B.d3(new B.y(new B.M(8,B.a5(d,A.bi,x.w).w.r.b+8,16,0),B.F(B.a([B.aS(v,A.j1,v,v,A.oF,v,v,new C.cOv(d),v,v,v,"Voltar",v),B.R(B.c(t.b+" em \xe1udio",v,1,A.u,v,v,A.zz,v,v,v),1)],r),A.j,v,A.d,A.e,0,v,v),v),v),new B.d3(new B.y(A.BZ,B.cL(v,A.t,!1,v,!0,A.r,v,B.cP(),w.e,v,v,v,v,v,2,B.e7(v,new B.c1(4,B.o(14),A.x),v,v,v,v,v,v,!0,v,v,v,v,v,v,A.v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,A.bN,u,v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,A.ur,v,v,v,v,v,v,v,v,v,v,v,v,v),A.E,!0,v,v,!0,v,!1,w.f,A.aJ,v,v,v,D.e3V,v,v,v,v,v,1,v,v,!1,"\u2022",v,w.gbGR(),v,v,v,!1,v,v,!1,v,!0,v,A.au,v,v,v,v,v,v,v,v,v,v,v,A.bD,!0,A.af,v,A.aW,v,v,v,v),v),v),new B.d3(new B.y(A.BV,new G.R7(w.as,w.gbv9(),q,"sumulas-audio",v),v),v),w.bGW()],r)),B.AS("sumulas-audio-lista",q,180,new C.cOw(w),v,u,s),B.Rf(D.dZy,q,24,s)],r),v),v,v,v,v)},
bGW(){var w,v,u,t=this,s=null
if(t.x)return I.aq3
if(t.z)return B.GY(B.aT(B.u(B.a([A.CT,A.y,D.dQF,A.ar,B.cm(A.cW,s,new C.cOq(t),s)],x.p),A.j,s,A.d,A.G,0,A.i),s,s,s),!1)
w=t.r
if(t.as===F.p0){v=B.T(w).i("S<1>")
w=B.B(new B.S(w,new C.cOr(t),v),v.i("G.E"))}v=w.length
if(v===0)return B.GY(B.aT(B.c(t.as===F.p0?"Nenhum favorito ainda. Toque no marcador de uma s\xfamula para ela aparecer aqui.":"Nenhuma s\xfamula encontrada.",s,s,s,s,s,A.bN,A.H,s,s),s,s,s),!1)
u=t.y?1:0
return new B.iD(F.Km,B.N0(new C.cOs(t,w),v+u,s,new C.cOt()),s)}}
C.CV.prototype={}
var z=a.updateTypes(["D(u5)","PT(E)","~()","~(wt)","~(e)","D(DY)","DY(a6<e,@>)"])
C.dfD.prototype={
$1(d){var w,v,u,t
if(x.j.b(d)){w=B.a([],x.s)
for(v=J.ai(d);v.t();){u=v.gC(v)
t=u==null?null:A.b.u(J.a1(u))
w.push(t==null?"":t)}}else w=A.t
return w},
$S:405}
C.d4X.prototype={
$1(d){var w=this.a
return w.length===0||A.b.k(d.b.toLowerCase(),w)||A.b.k(d.c.toLowerCase(),w)},
$S:z+0}
C.d51.prototype={
$1(d){var w=this.a
return w.l(new C.d4T(w,d))},
$S:4}
C.d4T.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.d4Y.prototype={
$0(){return this.a.bGX(this.b)},
$S:0}
C.d4Z.prototype={
$0(){var w=this.a
return w.l(new C.d4W(w))},
$S:0}
C.d4W.prototype={
$0(){return this.a.w="favoritos"},
$S:0}
C.d5_.prototype={
$0(){var w=this.a
return w.l(new C.d4V(w))},
$S:0}
C.d4V.prototype={
$0(){return this.a.w="recentes"},
$S:0}
C.d50.prototype={
$0(){var w=this.a
return w.l(new C.d4U(w))},
$S:0}
C.d4U.prototype={
$0(){return this.a.w="alta"},
$S:0}
C.d52.prototype={
$0(){var w=this.a
return B.xB(w.f,w.e)},
$S:0}
C.d4S.prototype={
$1(d){var w=null
return new B.y(M.C_,B.u(B.a([F.RX,A.M,B.c(y.c,w,w,w,w,w,A.GH,w,w,w)],x.p),A.n,w,A.d,A.G,0,A.i),w)},
$S:112}
C.c63.prototype={
$0(){return B.ag(this.b,!1).aD(B.bx(new C.c61(this.a),null,x.z))},
$S:0}
C.c61.prototype={
$1(d){return new C.PT(this.a.c,null)},
$S:z+1}
C.cOy.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.cOx(w,d))},
$S:239}
C.cOx.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cOi.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cOu.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cOk.prototype={
$0(){var w=this.a
w.x=!0
w.Q=w.z=!1
A.c.a2(w.r)},
$S:0}
C.cOl.prototype={
$0(){return this.a.y=!0},
$S:0}
C.cOm.prototype={
$0(){var w=this.a,v=this.b
A.c.v(w.r,v)
w.Q=v.length<50
w.y=w.x=!1},
$S:0}
C.cOn.prototype={
$0(){var w=this.a
w.z=w.r.length===0
w.y=w.x=!1},
$S:0}
C.cOj.prototype={
$0(){var w=this.a
w.w=this.b
w.ya(!0)},
$S:0}
C.cOh.prototype={
$1(d){var w,v=this,u=null,t=v.b,s=x.p,r=B.a([B.aT(B.p(u,u,A.h,u,u,new B.q(A.eI,u,u,B.o(999),u,u,A.k),u,5,u,u,u,u,u,44),u,u,u),A.J,B.c(t.a,u,u,u,u,u,A.nv,u,u,u)],s),q=t.d
if(q.length!==0)A.c.v(r,B.a([A.ad,B.c(q,u,u,u,u,u,B.a7(u,u,v.a.a.c.w,u,u,u,u,u,u,u,u,12.5,u,u,A.K,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],s))
r.push(A.y)
r.push(new B.bK(1,A.ak,B.dI(B.c(t.b,u,u,u,u,u,F.Rx,u,u,u),u,A.E,u,u,u,u,!1,A.C),u))
q=t.r.length===0
if(q)w=t.e==="vinculante"&&t.f===14
else w=!0
if(w){w=v.a
A.c.v(r,B.a([A.bU,B.d4(L.a0C,D.dYE,D.dQj,new C.cOg(w,t,d),B.bY(w.a.c.w,u,u,u,u,u,u,A.vv,u,u,new B.bc(B.o(14),A.x),u,u,u))],s))}if(q)t=!(t.e==="vinculante"&&t.f===14)
else t=!1
if(t){t=v.a
q=t.a.c.w.j(0.14)
w=B.o(14)
A.c.v(r,B.a([A.bU,B.p(u,B.F(B.a([B.ae(A.e3,t.a.c.w,u,u,u,20),A.ai,D.b3c],s),A.j,u,A.d,A.e,0,u,u),A.h,u,u,new B.q(q,u,u,w,u,u,A.k),u,u,u,u,A.iB,u,u,u)],s))}return B.cg(!0,new B.y(F.KA,B.u(r,A.n,u,A.d,A.G,0,A.i),u),A.U,!0)},
$S:38}
C.cOg.prototype={
$0(){var w=0,v=B.k(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$$0=B.f(function(d,e){if(d===1)return B.h(e,v)
for(;;)switch(w){case 0:m=u.b
l=m.e
k=l==="vinculante"&&m.f===14
j=u.c
i=B.ag(j,!0).c
i.toString
B.ag(j,!1).cp()
j=$.d2()
t=u.a.a.c
s=m.r
s=s.length!==0?s:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/sumulas/sv-14-droll-barge.mp3"
r=m.x
if(!(r.length!==0))r=k?D.bJQ:A.hd
q=m.y
if(!q.gbx(q))q=k?D.crS:A.fS
p=m.z
p=p.length!==0?p:m.b
o=B.a([],x.s)
n=A.b.u(m.d)
if(n.length!==0)o.push(n)
n=A.b.u(m.c)
if(n.length!==0)o.push(n)
w=2
return B.b(j.os(B.a([B.ug(null,null,null,t.w,A.iK,A.c.a5(o," \xb7 "),m.b,"S\xfamula",A.CO,"sumula-audio-"+l+"-"+B.m(m.f),null,null,null,"Audioaula \xb7 "+t.b,q,m.a,r,p,s)],x.t)),$async$$0)
case 2:w=i.e!=null?3:4
break
case 3:w=5
return B.b(B.alE(i,null,null,null),$async$$0)
case 5:case 4:return B.i(null,v)}})
return B.j($async$$0,v)},
$S:1}
C.cOv.prototype={
$0(){return B.ag(this.a,!1).ej()},
$S:0}
C.cOw.prototype={
$0(){var w=this.a
return B.xB(w.d,w.f)},
$S:0}
C.cOq.prototype={
$0(){return this.a.ya(!0)},
$S:0}
C.cOr.prototype={
$1(d){return this.a.at.k(0,d.gakd())},
$S:z+5}
C.cOt.prototype={
$2(d,e){return A.a1},
$S:11}
C.cOs.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.b
if(e>=o.length)return A.aiV
w=o[e]
o=B.o(16)
v=B.o(16)
u=this.a
t=u.a.c.w.j(0.16)
t=B.p(p,B.ae(A.kJ,u.a.c.w,p,p,p,24),A.h,p,p,new B.q(t,p,p,p,p,p,A.ac),p,44,p,p,p,p,p,44)
s=x.p
r=B.a([B.c(w.a,p,p,p,p,p,F.Rm,p,p,p)],s)
q=w.d
if(q.length!==0)A.c.v(r,B.a([A.aM,B.c(q,p,p,p,p,p,B.a7(p,p,u.a.c.w,p,p,p,p,p,p,p,p,11.5,p,p,A.K,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],s))
r.push(A.co)
r.push(B.c(w.b,p,2,A.u,p,p,A.zG,p,p,p))
r.push(A.at)
r.push(B.ck(A.aB,B.a([new G.CW(w.Q,p)],s),A.hk,p,4,8))
return B.aL(!1,A.B,!0,o,B.ar(!1,v,!0,new B.y(A.bA,B.F(B.a([t,A.V,B.R(B.u(r,A.n,p,A.d,A.e,0,A.i),1),new G.Rd(u.at.k(0,w.gakd()),new C.cOo(u,w),u.a.c.w,p)],s),A.n,p,A.d,A.e,0,p,p),p),p,!0,p,p,p,p,p,p,p,p,p,p,p,new C.cOp(u,w),p,p,p,p,p,p,p),A.h,A.v,0,p,p,p,p,p,A.N)},
$S:22}
C.cOp.prototype={
$0(){return this.a.bGQ(this.b)},
$S:0}
C.cOo.prototype={
$0(){return this.a.a11(this.b)},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(C,"eoA","e9n",6)
var t
v(t=C.ai1.prototype,"gbGT","bGU",2)
u(t,"gbv9","bva",3)
u(t,"gbGR","bGS",4)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.a_,[C.u5,C.DY,C.CV])
w(B.iZ,[C.dfD,C.d4X,C.d51,C.d4S,C.c61,C.cOy,C.cOh,C.cOr])
w(B.a9,[C.HD,C.PT])
w(B.ab,[C.aPc,C.ai1])
w(B.jF,[C.d4T,C.d4Y,C.d4Z,C.d4W,C.d5_,C.d4V,C.d50,C.d4U,C.d52,C.c63,C.cOx,C.cOi,C.cOu,C.cOk,C.cOl,C.cOm,C.cOn,C.cOj,C.cOg,C.cOv,C.cOw,C.cOq,C.cOp,C.cOo])
v(C.aHs,B.ah)
w(B.ly,[C.cOt,C.cOs])})()
B.k4(b.typeUniverse,JSON.parse('{"PT":{"a9":[],"l":[]},"HD":{"a9":[],"l":[]},"aPc":{"ab":["HD"]},"aHs":{"ah":[],"l":[]},"ai1":{"ab":["PT"]}}'))
var y={c:"Ou\xe7a cada s\xfamula explicada, da mais importante para a menos cobrada."}
var x=(function rtii(){var w=B.ao
return{t:w("I<qC>"),I:w("I<cv>"),E:w("I<L<e>>"),R:w("I<+(aa,e,~()?,D)>"),F:w("I<l9>"),s:w("I<e>"),p:w("I<l>"),A:w("I<DY>"),j:w("L<@>"),P:w("a6<e,@>"),f:w("a6<@,@>"),w:w("iA"),a:w("c_"),N:w("e"),D:w("CV"),O:w("K<e>"),T:w("S<u5>"),z:w("@"),S:w("v"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.dGe=new B.z("Audioaula desta s\xfamula em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,I.ato,null,null,null,null,null,null,null,null)
D.b3c=new B.aP(1,A.Q,D.dGe,null)
D.b5w=new E.cv(0,0,1.08,"A \xc1gora apresenta.",A.mZ,null)
D.b5c=new E.cv(0,1.08,5.8,"O inqu\xe9rito sigiloso que n\xe3o pode esconder a prova da defesa.",A.fM,null)
D.b5C=new E.cv(0,6.1,9.1,"S\xfamula Vinculante quatorze do Supremo Tribunal Federal.",A.mZ,null)
D.b5k=new E.cv(1,9.88,10.66,"Imagine a cena.",A.fM,null)
D.b6e=new E.cv(1,11.06,14.7,"O advogado chega \xe0 delegacia para defender o cliente investigado.",A.bx,null)
D.b6n=new E.cv(1,15.14,16.5,"Ele pede para ver o inqu\xe9rito.",A.bx,null)
D.b5j=new E.cv(1,16.96,18.18,"A resposta vem seca.",A.bx,null)
D.b6v=new E.cv(1,18.66,19.82,"Est\xe1 em sigilo, doutor.",A.bx,null)
D.b58=new E.cv(1,20.2,21.16,"N\xe3o pode ver nada.",A.bx,null)
D.b6r=new E.cv(1,21.9,25.46,"Essa frase, dita assim, de forma gen\xe9rica, est\xe1 errada.",A.bx,null)
D.b5x=new E.cv(1,25.72,30.58,"E \xe9 exatamente esse erro que a S\xfamula Vinculante quatorze corrige.",A.bx,null)
D.b64=new E.cv(2,31.22,32.72,"Primeiro, o texto oficial.",A.fM,null)
D.b5e=new E.cv(2,33.54,50.54,"\xc9 direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, j\xe1 documentados em procedimento investigat\xf3rio realizado por \xf3rg\xe3o com compet\xeancia de pol\xedcia judici\xe1ria, digam respeito ao exerc\xedcio do direito de defesa.",A.ZX,null)
D.b6j=new E.cv(2,51.24,54.56,"Guarde tr\xeas palavras, porque a prova mora nelas.",A.bx,null)
D.b5L=new E.cv(2,55,55.64,"Defensor.",A.ot,null)
D.b5U=new E.cv(2,56.2,57.48,"J\xe1 documentados.",A.ot,null)
D.b5d=new E.cv(2,57.86,58.56,"Defesa.",A.ot,null)
D.b6A=new E.cv(3,59.22,61.26,"Segundo, o que a s\xfamula protege.",A.fM,null)
D.b5Q=new E.cv(3,61.86,65.44,"Ela protege o direito de defesa de verdade, n\xe3o no papel.",A.bx,null)
D.b5g=new E.cv(3,66.04,67.84,"Ningu\xe9m se defende no escuro.",A.bx,null)
D.b5J=new E.cv(3,68.34,83.92,"Se a pol\xedcia j\xe1 ouviu testemunha, j\xe1 juntou laudo, j\xe1 documentou uma prova contra o investigado, o defensor precisa conhecer esse material para orientar o cliente, pedir dilig\xeancia, impugnar ilegalidade e preparar a estrat\xe9gia.",A.bx,null)
D.b6m=new E.cv(3,84.38,89.32,"Sem acesso, a ampla defesa vira frase bonita na Constitui\xe7\xe3o.",A.bx,null)
D.b5N=new E.cv(4,90,92.46,"Terceiro, o ponto que mais cai em prova.",A.fM,null)
D.b5i=new E.cv(4,93.16,94.28,"J\xe1 documentados.",A.bx,null)
D.b5X=new E.cv(4,94.78,97.82,"A s\xfamula n\xe3o entrega o futuro da investiga\xe7\xe3o.",A.bx,null)
D.b5I=new E.cv(4,98.38,107.22,"Dilig\xeancia em andamento, ainda n\xe3o documentada, pode continuar sigilosa quando revelar comprometeria a efici\xeancia da apura\xe7\xe3o.",A.bx,null)
D.b6c=new E.cv(4,107.72,107.98,"Exemplo simples.",A.bx,null)
D.b5Y=new E.cv(4,108.28,111,"A intercepta\xe7\xe3o autorizada ainda est\xe1 acontecendo.",A.bx,null)
D.b6a=new E.cv(4,111.48,114.1,"A defesa n\xe3o tem direito de acompanhar ao vivo.",A.bx,null)
D.b5p=new E.cv(4,114.62,120.82,"Mas, depois que o resultado entra nos autos e vira elemento documentado, o acesso passa a ser a regra.",A.bx,null)
D.b59=new E.cv(5,121.54,124.7,"Quarto, sigilo n\xe3o \xe9 senha para negar tudo.",A.fM,null)
D.b6d=new E.cv(5,125.28,132.16,"O inqu\xe9rito pode ser sigiloso para o p\xfablico e, mesmo assim, aberto ao defensor na parte j\xe1 documentada.",A.bx,null)
D.b6h=new E.cv(5,132.16,137,"Sigilo protege a investiga\xe7\xe3o de terceiros e das dilig\xeancias futuras.",A.bx,null)
D.b6b=new E.cv(5,137.38,142.18,"N\xe3o transforma prova j\xe1 juntada em segredo contra o pr\xf3prio investigado.",A.bx,null)
D.b6p=new E.cv(5,142.68,148.42,"Na quest\xe3o de prova, desconfie de alternativa que diz sigilo, logo acesso negado.",A.bx,null)
D.b5u=new E.cv(5,148.9,150.4,"Quase sempre \xe9 pegadinha.",A.bx,null)
D.b5H=new E.cv(6,151.1,153.76,"Quinto, o Estatuto da OAB anda junto.",A.fM,null)
D.b5W=new E.cv(6,154.36,167.5,"O artigo s\xe9timo, inciso quatorze, garante ao advogado examinar autos de flagrante e de investiga\xe7\xf5es de qualquer natureza, findos ou em andamento, podendo copiar pe\xe7as e tomar apontamentos.",A.bx,null)
D.b5V=new E.cv(6,168.1,172.96,"Se os autos est\xe3o sujeitos a sigilo, o par\xe1grafo dez exige procura\xe7\xe3o.",A.bx,null)
D.b6q=new E.cv(6,173.36,183.64,"E o par\xe1grafo onze permite delimitar s\xf3 os elementos ligados a dilig\xeancias em andamento e ainda n\xe3o documentados, quando houver risco para a apura\xe7\xe3o.",A.bx,null)
D.b5h=new E.cv(6,184.14,185.22,"Perceba a harmonia.",A.bx,null)
D.b6g=new E.cv(6,185.22,190.12,"A lei e a s\xfamula dizem a mesma coisa, com a mesma fronteira.",A.bx,null)
D.b68=new E.cv(7,191.4,192.22,"Sexto, exemplo de prova.",A.fM,null)
D.b5o=new E.cv(7,192.9,202.18,"Delegado nega ao advogado, com procura\xe7\xe3o, c\xf3pia de depoimentos e laudos j\xe1 juntados ao inqu\xe9rito sigiloso, alegando apenas o sigilo.",A.bx,null)
D.b6t=new E.cv(7,202.8,205.14,"Isso viola a S\xfamula Vinculante quatorze.",A.bx,null)
D.b6x=new E.cv(7,205.9,206.96,"Agora troque o fato.",A.bx,null)
D.b69=new E.cv(7,207.54,213.26,"O advogado quer saber qual ser\xe1 a pr\xf3xima busca e apreens\xe3o, ainda n\xe3o realizada.",A.bx,null)
D.b5l=new E.cv(7,213.26,220,"A\xed a negativa \xe9 leg\xedtima, porque n\xe3o existe elemento j\xe1 documentado, existe dilig\xeancia futura.",A.bx,null)
D.b6l=new E.cv(8,220.72,223.06,"S\xe9timo, e se negarem mesmo assim.",A.fM,null)
D.b5Z=new E.cv(8,223.64,232.02,"A defesa pode buscar o juiz competente e, contra ato que contrarie s\xfamula vinculante, cabe reclama\xe7\xe3o ao Supremo Tribunal Federal.",A.bx,null)
D.b5B=new E.cv(8,232.52,244.4,"Negar acesso com inten\xe7\xe3o de prejudicar a defesa ainda pode gerar responsabiliza\xe7\xe3o por abuso de autoridade, nos termos do Estatuto da OAB e da Lei de Abuso de Autoridade.",A.bx,null)
D.b61=new E.cv(8,245.08,249.78,"Em prova, a via cl\xe1ssica cobrada \xe9 a reclama\xe7\xe3o constitucional.",A.bx,null)
D.b6u=new E.cv(9,250.42,253.02,"Para fechar, a frase que resolve a quest\xe3o.",A.fM,null)
D.b5G=new E.cv(9,253.8,256.56,"Prova j\xe1 documentada, defesa enxerga.",A.bx,null)
D.b5F=new E.cv(9,257.08,261.54,"Dilig\xeancia em andamento e n\xe3o documentada, sigilo pode proteger.",A.mZ,null)
D.b5r=new E.cv(9,262.04,262.66,"Repita comigo.",A.mZ,null)
D.b5v=new E.cv(9,263.28,265.46,"Documentou, abriu para a defesa.",A.mZ,null)
D.b5R=new E.cv(9,266.02,269.2,"N\xe3o documentou e est\xe1 em andamento, pode delimitar.",A.bx,null)
D.b6w=new E.cv(9,269.2,281.72,"Essa \xe9 a S\xfamula Vinculante quatorze, uma das mais cobradas em OAB e concursos, porque junta Constitui\xe7\xe3o, processo penal e prerrogativa da advocacia numa regra s\xf3.",A.bx,null)
D.bJQ=w([D.b5w,D.b5c,D.b5C,D.b5k,D.b6e,D.b6n,D.b5j,D.b6v,D.b58,D.b6r,D.b5x,D.b64,D.b5e,D.b6j,D.b5L,D.b5U,D.b5d,D.b6A,D.b5Q,D.b5g,D.b5J,D.b6m,D.b5N,D.b5i,D.b5X,D.b5I,D.b6c,D.b5Y,D.b6a,D.b5p,D.b59,D.b6d,D.b6h,D.b6b,D.b6p,D.b5u,D.b5H,D.b5W,D.b5V,D.b6q,D.b5h,D.b6g,D.b68,D.b5o,D.b6t,D.b6x,D.b69,D.b5l,D.b6l,D.b5Z,D.b5B,D.b61,D.b6u,D.b5G,D.b5F,D.b5r,D.b5v,D.b5R,D.b6w],x.I)
D.aKY=new C.u5("vinculantes","Vinculantes","As que obrigam todo o Judici\xe1rio e a Administra\xe7\xe3o","STF",H.abG,64,3,A.o,A.dS)
D.aKX=new C.u5("stf","STF","Supremo Tribunal Federal, mat\xe9ria constitucional","STF",H.m5,736,2,A.am,A.e2)
D.aKZ=new C.u5("stj","STJ","Superior Tribunal de Justi\xe7a, lei federal","STJ",H.m5,676,2,A.aP,A.c5)
D.aKW=new C.u5("tst","TST","Tribunal Superior do Trabalho","TST",H.m5,463,1,A.ey,A.hD)
D.aL0=new C.u5("tse","TSE","Tribunal Superior Eleitoral","TSE",H.m5,73,1,A.jG,A.lQ)
D.aL_=new C.u5("stm","STM","Superior Tribunal Militar","STM",H.m5,18,1,A.q_,A.M4)
D.bNd=w([D.aKY,D.aKX,D.aKZ,D.aKW,D.aL0,D.aL_],B.ao("I<u5>"))
D.bQt=w(["Situa\xe7\xe3o","Defesa acessa?"],x.s)
D.c98=w(["Prova j\xe1 documentada nos autos","Sim, acesso amplo"],x.s)
D.bW6=w(["Dilig\xeancia em andamento, n\xe3o documentada","Pode ficar sigilosa"],x.s)
D.bHE=w(["Resultado da dilig\xeancia juntado aos autos","Sim, virou documentado"],x.s)
D.bXs=w([D.c98,D.bW6,D.bHE],x.E)
D.dm6=new C.CV("A fronteira da SV 14",D.bQt,D.bXs)
D.bJW=w(["Dispositivo","Regra"],x.s)
D.bKm=w(["Inciso XIV","Examinar autos, copiar pe\xe7as e tomar apontamentos"],x.s)
D.bNM=w(["\xa7 10","Autos sigilosos exigem procura\xe7\xe3o"],x.s)
D.bX5=w(["\xa7 11","Delimitar s\xf3 dilig\xeancia em andamento n\xe3o documentada"],x.s)
D.bHU=w([D.bKm,D.bNM,D.bX5],x.E)
D.dm7=new C.CV("Estatuto da OAB, art. 7\xba",D.bJW,D.bHU)
D.cmN=w(["Documentou?","Resultado"],x.s)
D.bJZ=w(["Documentou","Abriu para a defesa"],x.s)
D.c8Q=w(["N\xe3o documentou, em andamento","Pode delimitar"],x.s)
D.c8V=w([D.bJZ,D.c8Q],x.E)
D.dm5=new C.CV("Para fechar",D.cmN,D.c8V)
D.crS=new B.e0([4,D.dm6,6,D.dm7,9,D.dm5],B.ao("e0<v,CV>"))
D.dOX=new B.z("Nenhuma categoria com esse nome.",null,A.rC,A.H,null,null,null,null,null,null,null)
D.cNy=new B.y(A.je,D.dOX,null)
D.dQj=new B.z("Ouvir audioaula",null,A.zA,null,null,null,null,null,null,null,null)
D.dQF=new B.z("N\xe3o foi poss\xedvel carregar as s\xfamulas.",null,A.bD,null,null,null,null,null,null,null,null)
D.dYE=new B.K("sumulas-audio-ouvir",x.O)
D.dZy=new B.K("voltar-topo-sumulas-audio",x.O)
D.e3V=new B.K("sumulas-audio-busca",x.O)})()};
(a=>{a["BQiPpDhvPwx5X6tCW5xvVpgM3MI="]=a.current})($__dart_deferred_initializers__);