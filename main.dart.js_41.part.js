((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,K,H,C={
xs(d){var w=d==null?null:A.b.u(J.a1(d))
return w==null?"":w},
ear(d){var w,v,u,t,s,r,q,p,o=null,n=x.f,m=n.b(d)?J.w(d,"frases"):o
if(!x.j.b(m))return A.ha
w=B.a([],x.I)
for(v=J.ah(m);v.t();){u=v.gC(v)
if(n.b(u)){t=J.O(u)
s=t.h(u,"paragrafo")
if(typeof s=="number")s=A.l.aa(s)
else{s=s==null?o:A.b.u(J.a1(s))
s=B.bm(s==null?"":s,o)}if(s==null)s=0
r=B.cy(t.h(u,"inicio"))
if(r==null)r=o
if(r==null)r=0
q=B.cy(t.h(u,"fim"))
if(q==null)q=o
if(q==null)q=0
p=t.h(u,"texto")
p=p==null?o:A.b.u(J.a1(p))
if(p==null)p=""
t=t.h(u,"formato")
t=t==null?o:A.b.u(J.a1(t))
switch(t==null?"":t){case"titulo":t=A.fH
break
case"topico":t=A.oi
break
case"citacao":t=A.ZA
break
case"destaque":t=A.mV
break
default:t=A.by
break}w.push(new E.cu(s,r,q,p,t,o))}}return w},
edv(d){var w,v,u,t,s,r,q=x.f,p=q.b(d)?J.w(d,"tabela"):null
if(!q.b(p))return A.fO
q=J.O(p)
w=q.h(p,"paragrafo")
v=typeof w=="number"?A.l.aa(w):B.bm(C.xs(w),null)
if(v==null)v=5
u=new C.de4()
w=C.xs(q.h(p,"titulo"))
t=u.$1(q.h(p,"cabecalho"))
s=B.a([],x.E)
r=x.j
if(r.b(q.h(p,"linhas")))for(q=J.ah(r.a(q.h(p,"linhas")));q.t();)s.push(u.$1(q.gC(q)))
return B.Z([v,new C.CU(w,t,s)],x.S,x.D)},
e7G(d){return C.e7F(d)},
e7F(d){var w,v,u,t,s,r,q="audio_transcricao",p=J.O(d),o=C.xs(p.h(d,"tipo")),n=C.xs(p.h(d,"tribunal")),m=p.h(d,"numero"),l=typeof m=="number"?A.l.aa(m):B.bm(C.xs(m),null)
m=p.h(d,"numero_proposta")
w=typeof m=="number"?A.l.aa(m):B.bm(C.xs(m),null)
switch(o){case"vinculante":m=A.b.u("S\xfamula Vinculante "+B.m(l==null?"":l))
break
case"proposta_vinculante":m=A.b.u("PSV "+B.m(w==null?"":w)+", proposta aprovada")
break
default:m=A.b.u("S\xfamula "+B.m(l==null?"":l)+" do "+n)
break}v=C.xs(p.h(d,"enunciado"))
u=C.xs(p.h(d,"situacao"))
t=C.xs(p.h(d,"ramo"))
s=C.xs(p.h(d,"audio_url"))
B.cy(p.h(d,"audio_duracao_segundos"))
r=p.h(d,"peso_cobranca")
r=typeof r=="number"?A.l.aa(r):B.bm(C.xs(r),null)
r=A.m.a_(r==null?1:r,1,3)
return new C.DS(m,v,u,t,o,l,s,C.ear(p.h(d,q)),C.edv(p.h(d,q)),C.xs(p.h(d,"audio_roteiro")),r)},
e3X(){return new C.Ho(null)},
u4:function u4(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
de4:function de4(){},
DS:function DS(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
Ho:function Ho(d){this.a=d},
aOA:function aOA(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w="alta"
_.c=_.a=null},
d3o:function d3o(d){this.a=d},
d3t:function d3t(d){this.a=d},
d3k:function d3k(d,e){this.a=d
this.b=e},
d3p:function d3p(d,e){this.a=d
this.b=e},
d3q:function d3q(d){this.a=d},
d3n:function d3n(d){this.a=d},
d3r:function d3r(d){this.a=d},
d3m:function d3m(d){this.a=d},
d3s:function d3s(d){this.a=d},
d3l:function d3l(d){this.a=d},
d3u:function d3u(d){this.a=d},
d3j:function d3j(){},
aGU:function aGU(d,e){this.c=d
this.a=e},
c55:function c55(d,e){this.a=d
this.b=e},
c53:function c53(d){this.a=d},
PE:function PE(d,e){this.c=d
this.a=e},
ahE:function ahE(d,e,f,g,h,i){var _=this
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
cN9:function cN9(d){this.a=d},
cN8:function cN8(d,e){this.a=d
this.b=e},
cMU:function cMU(d,e){this.a=d
this.b=e},
cN5:function cN5(d,e){this.a=d
this.b=e},
cMW:function cMW(d){this.a=d},
cMX:function cMX(d){this.a=d},
cMY:function cMY(d,e){this.a=d
this.b=e},
cMZ:function cMZ(d){this.a=d},
cMV:function cMV(d,e){this.a=d
this.b=e},
cMT:function cMT(d,e){this.a=d
this.b=e},
cMS:function cMS(d,e,f){this.a=d
this.b=e
this.c=f},
cN6:function cN6(d){this.a=d},
cN7:function cN7(d){this.a=d},
cN1:function cN1(d){this.a=d},
cN2:function cN2(d){this.a=d},
cN4:function cN4(){},
cN3:function cN3(d,e){this.a=d
this.b=e},
cN0:function cN0(d,e){this.a=d
this.b=e},
cN_:function cN_(d,e){this.a=d
this.b=e},
CU:function CU(d,e,f){this.a=d
this.b=e
this.c=f}},D,G,F,E,L,I
J=c[1]
B=c[0]
A=c[2]
K=c[46]
H=c[43]
C=a.updateHolder(c[16],C)
D=c[54]
G=c[23]
F=c[48]
E=c[21]
L=c[53]
I=c[49]
C.u4.prototype={}
C.DS.prototype={
gakb(){var w=this.f
return this.e+"-"+B.m(w==null?this.a:w)}}
C.Ho.prototype={
N(){var w=null,v=$.aD()
return new C.aOA(new B.cJ(A.bl,v),B.kd(!0,w,!0,!0,w,w,!1),new B.eS(0,!0,w,w,w,B.a([],x.F),v))}}
C.aOA.prototype={
p(){var w=this,v=w.d
v.a3$=$.aD()
v.Z$=0
w.e.p()
w.f.p()
w.a7()},
B(d){var w,v,u,t,s,r,q=this,p=null,o="sumulas-audio",n="Buscar tribunal ou categoria",m=x.T,l=B.B(new B.S(D.bMp,new C.d3o(A.b.u(q.r).toLowerCase()),m),m.i("G.E"))
m=q.f
w=q.w
w=G.dra(B.a([new B.dq([A.jb,"Desempenho",new C.d3p(q,d),!1]),new B.dq([A.dd,"Favoritos",new C.d3q(q),w==="favoritos"]),new B.dq([A.ez,"Recentes",new C.d3r(q),w==="recentes"]),new B.dq([A.hz,"Em Alta",new C.d3s(q),w==="alta"])],x.R),q.d,q.e,n,"Vinculantes primeiro, depois STF, STJ, TST, TSE e STM",o,A.o,A.wQ,y.c,"assets/images/sumulas-painel.webp",new C.d3t(q),"S\xfamulas","em \xe1udio")
v=x.p
u=B.a([],v)
t=q.w
s=t==="favoritos"
if(s||t==="recentes")u.push(new B.y(A.j6,B.c(s?"Nenhum favorito ainda. Ou\xe7a uma audioaula e favorite para ela aparecer aqui.":"Nada ouvido ainda. Comece por Em Alta e o recente aparece aqui.",p,p,p,p,p,F.QB,A.I,p,p),p))
else{t=l.length
if(t===0)u.push(D.cM2)
else for(r=0;r<l.length;l.length===t||(0,B.J)(l),++r)A.c.v(u,B.a([new C.aGU(l[r],p),A.a0],v))}return B.bT(p,A.Q,new B.aI(A.R,p,A.Z,A.r,B.a([B.bw(!0,p,B.a([w,new B.y(F.Kg,B.u(u,A.j,p,A.d,A.e,0,A.i),p)],v),m,p,F.JV,p,p,A.C,!1),B.AQ(o,A.o,320,new C.d3u(q),p,n,m)],v),p),p,p,p,p)},
bGO(d){return B.d_(A.v,null,new C.d3j(),null,d,!0,!0,!1,A.d3,null,!1,!1,x.H)}}
C.aGU.prototype={
B(d){var w=null,v=this.c,u=v.w,t=x.p
return B.aK(!1,A.B,!0,B.o(16),B.ar(!1,B.o(16),!0,new B.y(A.bC,B.F(B.a([new B.a0(48,48,B.af(v.x,u,w,w,w,26),w),A.V,B.R(B.u(B.a([B.c(v.b,w,w,w,w,w,F.QA,w,w,w),A.aN,B.c(v.c,w,w,w,w,w,A.vD,w,w,w),A.ad,B.F(B.a([B.c(""+v.f+" s\xfamulas",w,w,w,w,w,B.a6(w,w,u,w,w,w,w,w,w,w,w,12,w,w,A.K,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.O,new G.CV(v.r,w)],t),A.j,w,A.d,A.e,0,w,w)],t),A.n,w,A.d,A.e,0,A.i),1),A.kA],t),A.j,w,A.d,A.e,0,w,w),w),w,!0,w,w,w,w,new B.L("sumulas-audio-categoria-"+v.a,x.O),w,w,w,w,w,w,new C.c55(this,d),w,w,w,w,w,w,w),A.h,A.v,0,w,w,w,w,w,A.N)}}
C.PE.prototype={
N(){var w=null,v=B.a([],x.F),u=$.aD()
return new C.ahE(new B.eS(0,!0,w,w,w,v,u),new B.cJ(A.bl,u),B.kd(!0,w,!0,!0,w,w,!1),B.a([],x.A),F.ET,B.aw(x.N))}}
C.ahE.prototype={
a0(){var w=this
w.a4()
w.d.af(0,w.gbGK())
G.a2I("sumulas").b3(new C.cN9(w),x.a)
w.y4(!0)},
p(){var w=this,v=w.ax
if(v!=null)v.T(0)
v=w.e
v.a3$=$.aD()
v.Z$=0
w.f.p()
w.d.p()
w.a7()},
bGL(){var w,v=this,u=v.d.f
if(u.length===0||v.y||v.Q)return
w=A.c.gd0(u).at
w.toString
u=A.c.gd0(u).Q
u.toString
if(w>u-600)v.bGM()},
a1_(d){return this.b5M(d)},
b5M(d){var w=0,v=B.k(x.H),u=this,t
var $async$a1_=B.f(function(e,f){if(e===1)return B.h(f,v)
for(;;)switch(w){case 0:w=2
return B.b(G.Ss("sumulas",d.gakb(),u.at),$async$a1_)
case 2:t=f
if(u.c!=null)u.l(new C.cMU(u,t))
return B.i(null,v)}})
return B.j($async$a1_,v)},
bv1(d){var w=this
if(d===w.as)return
w.l(new C.cN5(w,d))
if(d!==F.oQ)w.y4(!0)},
y4(d){return this.baO(d)},
bGM(){return this.y4(!1)},
baO(a0){var w=0,v=B.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$y4=B.f(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:if(a0)r.l(new C.cMW(r))
else r.l(new C.cMX(r))
t=4
q=r.a.c
h=$.bb().b
h===$&&B.d()
p=h.a6("sumulas").aO(0,"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url,audio_duracao_segundos,peso_cobranca,audio_transcricao,audio_roteiro").ah("tribunal",q.d)
p=q.e.length===1?p.ah("tipo",A.c.gP(q.e)):p.jU("tipo",q.e)
o=A.b.u(r.w)
if(J.ao(o)!==0){n=B.bm(o,null)
if(n!=null)p=p.nl("numero.eq."+B.m(n)+",numero_proposta.eq."+B.m(n))
else{h=B.Q("[%(),*]",!0,!1,!1,!1)
m=A.b.u(B.a8(o,h," "))
if(J.ao(m)!==0)p=p.nl("enunciado.ilike.%"+B.m(m)+"%,ramo.ilike.%"+B.m(m)+"%")}}l=r.r.length
k=r.as===F.OD?J.dy5(p,"peso_cobranca",!1):p
w=7
return B.b(J.dTM(k,"numero",!0,!1).z6(0,"numero_proposta",!0,!1).nn(l,l+50-1).aQ(0,A.eV),$async$y4)
case 7:j=a2
h=J.dg(j,x.P)
g=B.H(h).i("a2<aO.E,DS>")
f=B.B(new B.a2(h,C.emN(),g),g.i("ap.E"))
i=f
if(r.c==null){w=1
break}r.l(new C.cMY(r,i))
t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c==null){w=1
break}r.l(new C.cMZ(r))
w=6
break
case 3:w=2
break
case 6:case 1:return B.i(u,v)
case 2:return B.h(s.at(-1),v)}})
return B.j($async$y4,v)},
bGJ(d){var w=this.ax
if(w!=null)w.T(0)
this.ax=B.cx(A.dX,new C.cMV(this,d))},
bGH(d){var w=this.c
w.toString
B.d_(A.o5,null,new C.cMT(this,d),null,w,!0,!0,!1,A.d3,null,!1,!1,x.H)},
B(d){var w=this,v=null,u="Buscar n\xfamero ou tema",t=w.a.c,s=w.d,r=x.p,q=t.w
return B.bT(v,A.Q,new B.aI(A.R,v,A.Z,A.r,B.a([B.o7(v,A.r,s,A.E,A.bO,v,v,!1,v,v,A.C,B.a([new B.d8(new B.y(new B.M(8,B.a5(d,A.bj,x.w).w.r.b+8,16,0),B.F(B.a([B.aS(v,A.ld,v,v,A.ou,v,v,new C.cN6(d),v,v,v,"Voltar",v),B.R(B.c(t.b+" em \xe1udio",v,1,A.u,v,v,A.zm,v,v,v),1)],r),A.j,v,A.d,A.e,0,v,v),v),v),new B.d8(new B.y(A.BK,B.cK(v,A.t,!1,v,!0,A.r,v,B.cO(),w.e,v,v,v,v,v,2,B.e5(v,new B.c1(4,B.o(14),A.x),v,v,v,v,v,v,!0,v,v,v,v,v,v,A.v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,A.bN,u,v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,A.ug,v,v,v,v,v,v,v,v,v,v,v,v,v),A.E,!0,v,v,!0,v,!1,w.f,A.aJ,v,v,v,D.e22,v,v,v,v,v,1,v,v,!1,"\u2022",v,w.gbGI(),v,v,v,!1,v,v,!1,v,!0,v,A.ar,v,v,v,v,v,v,v,v,v,v,v,A.bD,!0,A.af,v,A.aU,v,v,v,v),v),v),new B.d8(new B.y(A.BG,new G.QS(w.as,w.gbv0(),q,"sumulas-audio",v),v),v),w.bGN()],r)),B.AQ("sumulas-audio-lista",q,180,new C.cN7(w),v,u,s),B.R_(D.dXJ,q,24,s)],r),v),v,v,v,v)},
bGN(){var w,v,u,t=this,s=null
if(t.x)return I.apx
if(t.z)return B.GR(B.aU(B.u(B.a([A.CG,A.y,D.dOS,A.an,B.cm(A.cV,s,new C.cN1(t),s)],x.p),A.j,s,A.d,A.F,0,A.i),s,s,s),!1)
w=t.r
if(t.as===F.oQ){v=B.T(w).i("S<1>")
w=B.B(new B.S(w,new C.cN2(t),v),v.i("G.E"))}v=w.length
if(v===0)return B.GR(B.aU(B.c(t.as===F.oQ?"Nenhum favorito ainda. Toque no marcador de uma s\xfamula para ela aparecer aqui.":"Nenhuma s\xfamula encontrada.",s,s,s,s,s,A.bN,A.I,s,s),s,s,s),!1)
u=t.y?1:0
return new B.iN(F.K8,B.MM(new C.cN3(t,w),v+u,s,new C.cN4()),s)}}
C.CU.prototype={}
var z=a.updateTypes(["D(u4)","PE(E)","~()","~(wq)","~(e)","D(DS)","DS(a4<e,@>)"])
C.de4.prototype={
$1(d){var w,v,u,t
if(x.j.b(d)){w=B.a([],x.s)
for(v=J.ah(d);v.t();){u=v.gC(v)
t=u==null?null:A.b.u(J.a1(u))
w.push(t==null?"":t)}}else w=A.t
return w},
$S:401}
C.d3o.prototype={
$1(d){var w=this.a
return w.length===0||A.b.k(d.b.toLowerCase(),w)||A.b.k(d.c.toLowerCase(),w)},
$S:z+0}
C.d3t.prototype={
$1(d){var w=this.a
return w.l(new C.d3k(w,d))},
$S:4}
C.d3k.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.d3p.prototype={
$0(){return this.a.bGO(this.b)},
$S:0}
C.d3q.prototype={
$0(){var w=this.a
return w.l(new C.d3n(w))},
$S:0}
C.d3n.prototype={
$0(){return this.a.w="favoritos"},
$S:0}
C.d3r.prototype={
$0(){var w=this.a
return w.l(new C.d3m(w))},
$S:0}
C.d3m.prototype={
$0(){return this.a.w="recentes"},
$S:0}
C.d3s.prototype={
$0(){var w=this.a
return w.l(new C.d3l(w))},
$S:0}
C.d3l.prototype={
$0(){return this.a.w="alta"},
$S:0}
C.d3u.prototype={
$0(){var w=this.a
return B.xz(w.f,w.e)},
$S:0}
C.d3j.prototype={
$1(d){var w=null
return new B.y(K.BL,B.u(B.a([F.RB,A.M,B.c(y.c,w,w,w,w,w,A.Gs,w,w,w)],x.p),A.n,w,A.d,A.F,0,A.i),w)},
$S:111}
C.c55.prototype={
$0(){return B.ag(this.b,!1).aF(B.bC(new C.c53(this.a),null,x.z))},
$S:0}
C.c53.prototype={
$1(d){return new C.PE(this.a.c,null)},
$S:z+1}
C.cN9.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.cN8(w,d))},
$S:260}
C.cN8.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cMU.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cN5.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cMW.prototype={
$0(){var w=this.a
w.x=!0
w.Q=w.z=!1
A.c.a2(w.r)},
$S:0}
C.cMX.prototype={
$0(){return this.a.y=!0},
$S:0}
C.cMY.prototype={
$0(){var w=this.a,v=this.b
A.c.v(w.r,v)
w.Q=v.length<50
w.y=w.x=!1},
$S:0}
C.cMZ.prototype={
$0(){var w=this.a
w.z=w.r.length===0
w.y=w.x=!1},
$S:0}
C.cMV.prototype={
$0(){var w=this.a
w.w=this.b
w.y4(!0)},
$S:0}
C.cMT.prototype={
$1(d){var w,v=this,u=null,t=v.b,s=x.p,r=B.a([B.aU(B.p(u,u,A.h,u,u,new B.q(A.eF,u,u,B.o(999),u,u,A.k),u,5,u,u,u,u,u,44),u,u,u),A.J,B.c(t.a,u,u,u,u,u,A.nm,u,u,u)],s),q=t.d
if(q.length!==0)A.c.v(r,B.a([A.ad,B.c(q,u,u,u,u,u,B.a6(u,u,v.a.a.c.w,u,u,u,u,u,u,u,u,12.5,u,u,A.K,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],s))
r.push(A.y)
r.push(new B.bK(1,A.ak,B.dG(B.c(t.b,u,u,u,u,u,F.Rb,u,u,u),u,A.E,u,u,u,u,!1,A.C),u))
q=t.r.length===0
if(q)w=t.e==="vinculante"&&t.f===14
else w=!0
if(w){w=v.a
A.c.v(r,B.a([A.bR,B.d4(L.a0f,D.dWQ,D.dOw,new C.cMS(w,t,d),B.c0(w.a.c.w,u,u,u,u,u,u,A.yX,u,u,new B.bc(B.o(14),A.x),u,u,u))],s))}if(q)t=!(t.e==="vinculante"&&t.f===14)
else t=!1
if(t){t=v.a
q=t.a.c.w.j(0.14)
w=B.o(14)
A.c.v(r,B.a([A.bR,B.p(u,B.F(B.a([B.af(A.dY,t.a.c.w,u,u,u,20),A.ai,D.b2n],s),A.j,u,A.d,A.e,0,u,u),A.h,u,u,new B.q(q,u,u,w,u,u,A.k),u,u,u,u,A.iz,u,u,u)],s))}return B.cf(!0,new B.y(F.Km,B.u(r,A.n,u,A.d,A.F,0,A.i),u),A.U,!0)},
$S:38}
C.cMS.prototype={
$0(){var w=0,v=B.k(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$$0=B.f(function(d,e){if(d===1)return B.h(e,v)
for(;;)switch(w){case 0:m=u.b
l=m.e
k=l==="vinculante"&&m.f===14
j=u.c
i=B.ag(j,!0).c
i.toString
B.ag(j,!1).cr()
j=$.d1()
t=u.a.a.c
s=m.r
s=s.length!==0?s:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/sumulas/sv-14-droll-barge.mp3"
r=m.x
if(!(r.length!==0))r=k?D.bJ1:A.ha
q=m.y
if(!q.gbv(q))q=k?D.cqT:A.fO
p=m.z
p=p.length!==0?p:m.b
o=B.a([],x.s)
n=A.b.u(m.d)
if(n.length!==0)o.push(n)
n=A.b.u(m.c)
if(n.length!==0)o.push(n)
w=2
return B.b(j.oq(B.a([B.uf(null,null,null,t.w,A.iG,A.c.a5(o," \xb7 "),m.b,"S\xfamula",A.CB,"sumula-audio-"+l+"-"+B.m(m.f),null,null,null,"Audioaula \xb7 "+t.b,q,m.a,r,p,s)],x.t)),$async$$0)
case 2:w=i.e!=null?3:4
break
case 3:w=5
return B.b(B.alg(i,null,null,null),$async$$0)
case 5:case 4:return B.i(null,v)}})
return B.j($async$$0,v)},
$S:1}
C.cN6.prototype={
$0(){return B.ag(this.a,!1).eB()},
$S:0}
C.cN7.prototype={
$0(){var w=this.a
return B.xz(w.d,w.f)},
$S:0}
C.cN1.prototype={
$0(){return this.a.y4(!0)},
$S:0}
C.cN2.prototype={
$1(d){return this.a.at.k(0,d.gakb())},
$S:z+5}
C.cN4.prototype={
$2(d,e){return A.a0},
$S:11}
C.cN3.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.b
if(e>=o.length)return A.aiu
w=o[e]
o=B.o(16)
v=B.o(16)
u=this.a
t=u.a.c.w.j(0.16)
t=B.p(p,B.af(A.kz,u.a.c.w,p,p,p,24),A.h,p,p,new B.q(t,p,p,p,p,p,A.ac),p,44,p,p,p,p,p,44)
s=x.p
r=B.a([B.c(w.a,p,p,p,p,p,F.R0,p,p,p)],s)
q=w.d
if(q.length!==0)A.c.v(r,B.a([A.aN,B.c(q,p,p,p,p,p,B.a6(p,p,u.a.c.w,p,p,p,p,p,p,p,p,11.5,p,p,A.K,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],s))
r.push(A.ch)
r.push(B.c(w.b,p,2,A.u,p,p,A.zs,p,p,p))
r.push(A.as)
r.push(B.ck(A.aB,B.a([new G.CV(w.Q,p)],s),A.hf,p,4,8))
return B.aK(!1,A.B,!0,o,B.ar(!1,v,!0,new B.y(A.bC,B.F(B.a([t,A.V,B.R(B.u(r,A.n,p,A.d,A.e,0,A.i),1),new G.QY(u.at.k(0,w.gakb()),new C.cN_(u,w),u.a.c.w,p)],s),A.n,p,A.d,A.e,0,p,p),p),p,!0,p,p,p,p,p,p,p,p,p,p,p,new C.cN0(u,w),p,p,p,p,p,p,p),A.h,A.v,0,p,p,p,p,p,A.N)},
$S:23}
C.cN0.prototype={
$0(){return this.a.bGH(this.b)},
$S:0}
C.cN_.prototype={
$0(){return this.a.a1_(this.b)},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(C,"emN","e7G",6)
var t
v(t=C.ahE.prototype,"gbGK","bGL",2)
u(t,"gbv0","bv1",3)
u(t,"gbGI","bGJ",4)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.a_,[C.u4,C.DS,C.CU])
w(B.js,[C.de4,C.d3o,C.d3t,C.d3j,C.c53,C.cN9,C.cMT,C.cN2])
w(B.a9,[C.Ho,C.PE])
w(B.ab,[C.aOA,C.ahE])
w(B.kS,[C.d3k,C.d3p,C.d3q,C.d3n,C.d3r,C.d3m,C.d3s,C.d3l,C.d3u,C.c55,C.cN8,C.cMU,C.cN5,C.cMW,C.cMX,C.cMY,C.cMZ,C.cMV,C.cMS,C.cN6,C.cN7,C.cN1,C.cN0,C.cN_])
v(C.aGU,B.ai)
w(B.m6,[C.cN4,C.cN3])})()
B.lR(b.typeUniverse,JSON.parse('{"PE":{"a9":[],"l":[]},"Ho":{"a9":[],"l":[]},"aOA":{"ab":["Ho"]},"aGU":{"ai":[],"l":[]},"ahE":{"ab":["PE"]}}'))
var y={c:"Ou\xe7a cada s\xfamula explicada, da mais importante para a menos cobrada."}
var x=(function rtii(){var w=B.aq
return{t:w("I<qx>"),I:w("I<cu>"),E:w("I<K<e>>"),R:w("I<+(aa,e,~()?,D)>"),F:w("I<l6>"),s:w("I<e>"),p:w("I<l>"),A:w("I<DS>"),j:w("K<@>"),P:w("a4<e,@>"),f:w("a4<@,@>"),w:w("jd"),a:w("bZ"),N:w("e"),D:w("CU"),O:w("L<e>"),T:w("S<u4>"),z:w("@"),S:w("v"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.dEs=new B.z("Audioaula desta s\xfamula em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,I.asP,null,null,null,null,null,null,null,null)
D.b2n=new B.aP(1,A.P,D.dEs,null)
D.b4I=new E.cu(0,0,1.08,"A \xc1gora apresenta.",A.mV,null)
D.b4o=new E.cu(0,1.08,5.8,"O inqu\xe9rito sigiloso que n\xe3o pode esconder a prova da defesa.",A.fH,null)
D.b4O=new E.cu(0,6.1,9.1,"S\xfamula Vinculante quatorze do Supremo Tribunal Federal.",A.mV,null)
D.b4w=new E.cu(1,9.88,10.66,"Imagine a cena.",A.fH,null)
D.b5q=new E.cu(1,11.06,14.7,"O advogado chega \xe0 delegacia para defender o cliente investigado.",A.by,null)
D.b5z=new E.cu(1,15.14,16.5,"Ele pede para ver o inqu\xe9rito.",A.by,null)
D.b4v=new E.cu(1,16.96,18.18,"A resposta vem seca.",A.by,null)
D.b5H=new E.cu(1,18.66,19.82,"Est\xe1 em sigilo, doutor.",A.by,null)
D.b4k=new E.cu(1,20.2,21.16,"N\xe3o pode ver nada.",A.by,null)
D.b5D=new E.cu(1,21.9,25.46,"Essa frase, dita assim, de forma gen\xe9rica, est\xe1 errada.",A.by,null)
D.b4J=new E.cu(1,25.72,30.58,"E \xe9 exatamente esse erro que a S\xfamula Vinculante quatorze corrige.",A.by,null)
D.b5g=new E.cu(2,31.22,32.72,"Primeiro, o texto oficial.",A.fH,null)
D.b4q=new E.cu(2,33.54,50.54,"\xc9 direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, j\xe1 documentados em procedimento investigat\xf3rio realizado por \xf3rg\xe3o com compet\xeancia de pol\xedcia judici\xe1ria, digam respeito ao exerc\xedcio do direito de defesa.",A.ZA,null)
D.b5v=new E.cu(2,51.24,54.56,"Guarde tr\xeas palavras, porque a prova mora nelas.",A.by,null)
D.b4X=new E.cu(2,55,55.64,"Defensor.",A.oi,null)
D.b55=new E.cu(2,56.2,57.48,"J\xe1 documentados.",A.oi,null)
D.b4p=new E.cu(2,57.86,58.56,"Defesa.",A.oi,null)
D.b5M=new E.cu(3,59.22,61.26,"Segundo, o que a s\xfamula protege.",A.fH,null)
D.b51=new E.cu(3,61.86,65.44,"Ela protege o direito de defesa de verdade, n\xe3o no papel.",A.by,null)
D.b4s=new E.cu(3,66.04,67.84,"Ningu\xe9m se defende no escuro.",A.by,null)
D.b4V=new E.cu(3,68.34,83.92,"Se a pol\xedcia j\xe1 ouviu testemunha, j\xe1 juntou laudo, j\xe1 documentou uma prova contra o investigado, o defensor precisa conhecer esse material para orientar o cliente, pedir dilig\xeancia, impugnar ilegalidade e preparar a estrat\xe9gia.",A.by,null)
D.b5y=new E.cu(3,84.38,89.32,"Sem acesso, a ampla defesa vira frase bonita na Constitui\xe7\xe3o.",A.by,null)
D.b4Z=new E.cu(4,90,92.46,"Terceiro, o ponto que mais cai em prova.",A.fH,null)
D.b4u=new E.cu(4,93.16,94.28,"J\xe1 documentados.",A.by,null)
D.b58=new E.cu(4,94.78,97.82,"A s\xfamula n\xe3o entrega o futuro da investiga\xe7\xe3o.",A.by,null)
D.b4U=new E.cu(4,98.38,107.22,"Dilig\xeancia em andamento, ainda n\xe3o documentada, pode continuar sigilosa quando revelar comprometeria a efici\xeancia da apura\xe7\xe3o.",A.by,null)
D.b5o=new E.cu(4,107.72,107.98,"Exemplo simples.",A.by,null)
D.b59=new E.cu(4,108.28,111,"A intercepta\xe7\xe3o autorizada ainda est\xe1 acontecendo.",A.by,null)
D.b5m=new E.cu(4,111.48,114.1,"A defesa n\xe3o tem direito de acompanhar ao vivo.",A.by,null)
D.b4B=new E.cu(4,114.62,120.82,"Mas, depois que o resultado entra nos autos e vira elemento documentado, o acesso passa a ser a regra.",A.by,null)
D.b4l=new E.cu(5,121.54,124.7,"Quarto, sigilo n\xe3o \xe9 senha para negar tudo.",A.fH,null)
D.b5p=new E.cu(5,125.28,132.16,"O inqu\xe9rito pode ser sigiloso para o p\xfablico e, mesmo assim, aberto ao defensor na parte j\xe1 documentada.",A.by,null)
D.b5t=new E.cu(5,132.16,137,"Sigilo protege a investiga\xe7\xe3o de terceiros e das dilig\xeancias futuras.",A.by,null)
D.b5n=new E.cu(5,137.38,142.18,"N\xe3o transforma prova j\xe1 juntada em segredo contra o pr\xf3prio investigado.",A.by,null)
D.b5B=new E.cu(5,142.68,148.42,"Na quest\xe3o de prova, desconfie de alternativa que diz sigilo, logo acesso negado.",A.by,null)
D.b4G=new E.cu(5,148.9,150.4,"Quase sempre \xe9 pegadinha.",A.by,null)
D.b4T=new E.cu(6,151.1,153.76,"Quinto, o Estatuto da OAB anda junto.",A.fH,null)
D.b57=new E.cu(6,154.36,167.5,"O artigo s\xe9timo, inciso quatorze, garante ao advogado examinar autos de flagrante e de investiga\xe7\xf5es de qualquer natureza, findos ou em andamento, podendo copiar pe\xe7as e tomar apontamentos.",A.by,null)
D.b56=new E.cu(6,168.1,172.96,"Se os autos est\xe3o sujeitos a sigilo, o par\xe1grafo dez exige procura\xe7\xe3o.",A.by,null)
D.b5C=new E.cu(6,173.36,183.64,"E o par\xe1grafo onze permite delimitar s\xf3 os elementos ligados a dilig\xeancias em andamento e ainda n\xe3o documentados, quando houver risco para a apura\xe7\xe3o.",A.by,null)
D.b4t=new E.cu(6,184.14,185.22,"Perceba a harmonia.",A.by,null)
D.b5s=new E.cu(6,185.22,190.12,"A lei e a s\xfamula dizem a mesma coisa, com a mesma fronteira.",A.by,null)
D.b5k=new E.cu(7,191.4,192.22,"Sexto, exemplo de prova.",A.fH,null)
D.b4A=new E.cu(7,192.9,202.18,"Delegado nega ao advogado, com procura\xe7\xe3o, c\xf3pia de depoimentos e laudos j\xe1 juntados ao inqu\xe9rito sigiloso, alegando apenas o sigilo.",A.by,null)
D.b5F=new E.cu(7,202.8,205.14,"Isso viola a S\xfamula Vinculante quatorze.",A.by,null)
D.b5J=new E.cu(7,205.9,206.96,"Agora troque o fato.",A.by,null)
D.b5l=new E.cu(7,207.54,213.26,"O advogado quer saber qual ser\xe1 a pr\xf3xima busca e apreens\xe3o, ainda n\xe3o realizada.",A.by,null)
D.b4x=new E.cu(7,213.26,220,"A\xed a negativa \xe9 leg\xedtima, porque n\xe3o existe elemento j\xe1 documentado, existe dilig\xeancia futura.",A.by,null)
D.b5x=new E.cu(8,220.72,223.06,"S\xe9timo, e se negarem mesmo assim.",A.fH,null)
D.b5a=new E.cu(8,223.64,232.02,"A defesa pode buscar o juiz competente e, contra ato que contrarie s\xfamula vinculante, cabe reclama\xe7\xe3o ao Supremo Tribunal Federal.",A.by,null)
D.b4N=new E.cu(8,232.52,244.4,"Negar acesso com inten\xe7\xe3o de prejudicar a defesa ainda pode gerar responsabiliza\xe7\xe3o por abuso de autoridade, nos termos do Estatuto da OAB e da Lei de Abuso de Autoridade.",A.by,null)
D.b5d=new E.cu(8,245.08,249.78,"Em prova, a via cl\xe1ssica cobrada \xe9 a reclama\xe7\xe3o constitucional.",A.by,null)
D.b5G=new E.cu(9,250.42,253.02,"Para fechar, a frase que resolve a quest\xe3o.",A.fH,null)
D.b4S=new E.cu(9,253.8,256.56,"Prova j\xe1 documentada, defesa enxerga.",A.by,null)
D.b4R=new E.cu(9,257.08,261.54,"Dilig\xeancia em andamento e n\xe3o documentada, sigilo pode proteger.",A.mV,null)
D.b4D=new E.cu(9,262.04,262.66,"Repita comigo.",A.mV,null)
D.b4H=new E.cu(9,263.28,265.46,"Documentou, abriu para a defesa.",A.mV,null)
D.b52=new E.cu(9,266.02,269.2,"N\xe3o documentou e est\xe1 em andamento, pode delimitar.",A.by,null)
D.b5I=new E.cu(9,269.2,281.72,"Essa \xe9 a S\xfamula Vinculante quatorze, uma das mais cobradas em OAB e concursos, porque junta Constitui\xe7\xe3o, processo penal e prerrogativa da advocacia numa regra s\xf3.",A.by,null)
D.bJ1=w([D.b4I,D.b4o,D.b4O,D.b4w,D.b5q,D.b5z,D.b4v,D.b5H,D.b4k,D.b5D,D.b4J,D.b5g,D.b4q,D.b5v,D.b4X,D.b55,D.b4p,D.b5M,D.b51,D.b4s,D.b4V,D.b5y,D.b4Z,D.b4u,D.b58,D.b4U,D.b5o,D.b59,D.b5m,D.b4B,D.b4l,D.b5p,D.b5t,D.b5n,D.b5B,D.b4G,D.b4T,D.b57,D.b56,D.b5C,D.b4t,D.b5s,D.b5k,D.b4A,D.b5F,D.b5J,D.b5l,D.b4x,D.b5x,D.b5a,D.b4N,D.b5d,D.b5G,D.b4S,D.b4R,D.b4D,D.b4H,D.b52,D.b5I],x.I)
D.aJZ=new C.u4("vinculantes","Vinculantes","As que obrigam todo o Judici\xe1rio e a Administra\xe7\xe3o","STF",H.abh,64,3,A.o,A.dZ)
D.aJY=new C.u4("stf","STF","Supremo Tribunal Federal, mat\xe9ria constitucional","STF",H.m1,736,2,A.aj,A.e9)
D.aK_=new C.u4("stj","STJ","Superior Tribunal de Justi\xe7a, lei federal","STJ",H.m1,676,2,A.aZ,A.ca)
D.aJX=new C.u4("tst","TST","Tribunal Superior do Trabalho","TST",H.m1,463,1,A.et,A.hZ)
D.aK1=new C.u4("tse","TSE","Tribunal Superior Eleitoral","TSE",H.m1,73,1,A.jz,A.lL)
D.aK0=new C.u4("stm","STM","Superior Tribunal Militar","STM",H.m1,18,1,A.pO,A.LQ)
D.bMp=w([D.aJZ,D.aJY,D.aK_,D.aJX,D.aK1,D.aK0],B.aq("I<u4>"))
D.bPE=w(["Situa\xe7\xe3o","Defesa acessa?"],x.s)
D.c89=w(["Prova j\xe1 documentada nos autos","Sim, acesso amplo"],x.s)
D.bVe=w(["Dilig\xeancia em andamento, n\xe3o documentada","Pode ficar sigilosa"],x.s)
D.bGR=w(["Resultado da dilig\xeancia juntado aos autos","Sim, virou documentado"],x.s)
D.bWy=w([D.c89,D.bVe,D.bGR],x.E)
D.dkn=new C.CU("A fronteira da SV 14",D.bPE,D.bWy)
D.bJ7=w(["Dispositivo","Regra"],x.s)
D.bJy=w(["Inciso XIV","Examinar autos, copiar pe\xe7as e tomar apontamentos"],x.s)
D.bMY=w(["\xa7 10","Autos sigilosos exigem procura\xe7\xe3o"],x.s)
D.bWc=w(["\xa7 11","Delimitar s\xf3 dilig\xeancia em andamento n\xe3o documentada"],x.s)
D.bH6=w([D.bJy,D.bMY,D.bWc],x.E)
D.dko=new C.CU("Estatuto da OAB, art. 7\xba",D.bJ7,D.bH6)
D.clO=w(["Documentou?","Resultado"],x.s)
D.bJa=w(["Documentou","Abriu para a defesa"],x.s)
D.c7R=w(["N\xe3o documentou, em andamento","Pode delimitar"],x.s)
D.c7W=w([D.bJa,D.c7R],x.E)
D.dkm=new C.CU("Para fechar",D.clO,D.c7W)
D.cqT=new B.dZ([4,D.dkn,6,D.dko,9,D.dkm],B.aq("dZ<v,CU>"))
D.dN9=new B.z("Nenhuma categoria com esse nome.",null,A.rs,A.I,null,null,null,null,null,null,null)
D.cM2=new B.y(A.j6,D.dN9,null)
D.dOw=new B.z("Ouvir audioaula",null,A.zn,null,null,null,null,null,null,null,null)
D.dOS=new B.z("N\xe3o foi poss\xedvel carregar as s\xfamulas.",null,A.bD,null,null,null,null,null,null,null,null)
D.dWQ=new B.L("sumulas-audio-ouvir",x.O)
D.dXJ=new B.L("voltar-topo-sumulas-audio",x.O)
D.e22=new B.L("sumulas-audio-busca",x.O)})()};
(a=>{a["7i+8fPwTjkRY1bX0mQWi5Pv8xLM="]=a.current})($__dart_deferred_initializers__);