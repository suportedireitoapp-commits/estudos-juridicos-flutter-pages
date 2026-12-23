((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,K,C={
qh(d){var w=d==null?null:A.b.u(J.a1(d))
return w==null?"":w},
ed9(d){var w,v,u,t,s,r,q,p,o=null,n=x.f,m=n.b(d)?J.w(d,"frases"):o
if(!x.j.b(m))return A.hh
w=B.a([],x.I)
for(v=J.ai(m);v.t();){u=v.gC(v)
if(n.b(u)){t=J.O(u)
s=t.h(u,"paragrafo")
if(typeof s=="number")s=A.l.ab(s)
else{s=s==null?o:A.b.u(J.a1(s))
s=B.bn(s==null?"":s,o)}if(s==null)s=0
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
switch(t==null?"":t){case"titulo":t=A.cU
break
case"topico":t=A.kG
break
case"citacao":t=A.Cz
break
case"destaque":t=A.fS
break
default:t=A.ab
break}w.push(new E.aV(s,r,q,p,t,o))}}return w},
egg(d){var w,v,u,t,s,r,q=x.f,p=q.b(d)?J.w(d,"tabela"):null
if(!q.b(p))return A.fY
q=J.O(p)
w=q.h(p,"paragrafo")
v=typeof w=="number"?A.l.ab(w):B.bn(C.qh(w),null)
if(v==null)v=5
u=new C.dgk()
w=C.qh(q.h(p,"titulo"))
t=u.$1(q.h(p,"cabecalho"))
s=B.a([],x.E)
r=x.j
if(r.b(q.h(p,"linhas")))for(q=J.ai(r.a(q.h(p,"linhas")));q.t();)s.push(u.$1(q.gC(q)))
return B.Z([v,new G.x7(w,t,s)],x.S,x.D)},
dx9(d){var w,v,u,t
if(x.j.b(d)){w=B.a([],x.s)
for(v=J.ai(d);v.t();){u=v.gC(v)
t=u==null?null:A.b.u(J.a1(u))
w.push(t==null?"":t)}}else w=A.t
return w},
ecU(d){var w,v,u,t="audio_resumo_cornell",s="audio_formula",r="audio_termos",q="explicacao",p=J.O(d),o=C.qh(p.h(d,"audio_ideia_central")),n=x.f,m=n.b(p.h(d,t))?B.c4(n.a(p.h(d,t)),x.N,x.z):A.bX,l=n.b(p.h(d,s))?B.c4(n.a(p.h(d,s)),x.N,x.z):A.bX,k=B.a([],x.k),j=x.j
if(j.b(p.h(d,r)))for(p=J.ai(j.a(p.h(d,r)));p.t();){w=p.gC(p)
if(n.b(w)){j=J.O(w)
v=j.h(w,"termo")
v=v==null?null:A.b.u(J.a1(v))
if(v==null)v=""
j=j.h(w,q)
j=j==null?null:A.b.u(J.a1(j))
k.push(new G.xf(v,j==null?"":j))}}u=new G.aqG(o,C.dx9(m.h(0,"perguntas")),C.dx9(m.h(0,"anotacoes")),C.qh(m.h(0,"sintese")),C.qh(l.h(0,"frase")),C.qh(l.h(0,q)),C.dx9(l.h(0,"passos")),k)
return u.gEh()?null:u},
eak(d){return C.eaj(d)},
eaj(d){var w,v,u,t,s,r,q="audio_transcricao",p=J.O(d),o=C.qh(p.h(d,"tipo")),n=C.qh(p.h(d,"tribunal")),m=p.h(d,"numero"),l=typeof m=="number"?A.l.ab(m):B.bn(C.qh(m),null)
m=p.h(d,"numero_proposta")
w=typeof m=="number"?A.l.ab(m):B.bn(C.qh(m),null)
switch(o){case"vinculante":m=A.b.u("S\xfamula Vinculante "+B.m(l==null?"":l))
break
case"proposta_vinculante":m=A.b.u("PSV "+B.m(w==null?"":w)+", proposta aprovada")
break
default:m=A.b.u("S\xfamula "+B.m(l==null?"":l)+" do "+n)
break}v=C.qh(p.h(d,"enunciado"))
u=C.qh(p.h(d,"situacao"))
t=C.qh(p.h(d,"ramo"))
s=C.qh(p.h(d,"audio_url"))
B.cz(p.h(d,"audio_duracao_segundos"))
r=p.h(d,"peso_cobranca")
r=typeof r=="number"?A.l.ab(r):B.bn(C.qh(r),null)
r=A.m.a_(r==null?1:r,1,3)
return new C.E1(m,v,u,t,o,l,s,C.ed9(p.h(d,q)),C.egg(p.h(d,q)),C.qh(p.h(d,"audio_roteiro")),C.ecU(d),r)},
e6C(){return new C.HK(null)},
ua:function ua(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dgk:function dgk(){},
E1:function E1(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
_.Q=n
_.as=o},
HK:function HK(d){this.a=d},
aPu:function aPu(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.r=""
_.w="alta"
_.c=_.a=null},
d5E:function d5E(d){this.a=d},
d5J:function d5J(d){this.a=d},
d5A:function d5A(d,e){this.a=d
this.b=e},
d5F:function d5F(d,e){this.a=d
this.b=e},
d5G:function d5G(d){this.a=d},
d5D:function d5D(d){this.a=d},
d5H:function d5H(d){this.a=d},
d5C:function d5C(d){this.a=d},
d5I:function d5I(d){this.a=d},
d5B:function d5B(d){this.a=d},
d5K:function d5K(d){this.a=d},
d5z:function d5z(){},
aHI:function aHI(d,e){this.c=d
this.a=e},
c6L:function c6L(d,e){this.a=d
this.b=e},
c6J:function c6J(d){this.a=d},
Q4:function Q4(d,e){this.c=d
this.a=e},
aie:function aie(d,e,f,g,h,i){var _=this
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
cPf:function cPf(d){this.a=d},
cPe:function cPe(d,e){this.a=d
this.b=e},
cP_:function cP_(d,e){this.a=d
this.b=e},
cPb:function cPb(d,e){this.a=d
this.b=e},
cP1:function cP1(d){this.a=d},
cP2:function cP2(d){this.a=d},
cP3:function cP3(d,e){this.a=d
this.b=e},
cP4:function cP4(d){this.a=d},
cP0:function cP0(d,e){this.a=d
this.b=e},
cOZ:function cOZ(d,e){this.a=d
this.b=e},
cOY:function cOY(d,e,f){this.a=d
this.b=e
this.c=f},
cPc:function cPc(d){this.a=d},
cPd:function cPd(d){this.a=d},
cP7:function cP7(d){this.a=d},
cP8:function cP8(d){this.a=d},
cPa:function cPa(){},
cP9:function cP9(d,e){this.a=d
this.b=e},
cP6:function cP6(d,e){this.a=d
this.b=e},
cP5:function cP5(d,e){this.a=d
this.b=e}},D,E,F,G,I,L,M,H
J=c[1]
B=c[0]
A=c[2]
K=c[30]
C=a.updateHolder(c[16],C)
D=c[64]
E=c[28]
F=c[58]
G=c[26]
I=c[59]
L=c[63]
M=c[56]
H=c[53]
C.ua.prototype={}
C.E1.prototype={
gakl(){var w=this.f
return this.e+"-"+B.m(w==null?this.a:w)}}
C.HK.prototype={
M(){var w=null,v=$.aD()
return new C.aPu(new B.cJ(A.bl,v),B.kk(!0,w,!0,!0,w,w,!1),new B.eT(0,!0,w,w,w,B.a([],x.F),v))}}
C.aPu.prototype={
p(){var w=this,v=w.d
v.a3$=$.aD()
v.Z$=0
w.e.p()
w.f.p()
w.a6()},
B(d){var w,v,u,t,s,r,q=this,p=null,o="sumulas-audio",n="Buscar tribunal ou categoria",m=x.T,l=B.B(new B.S(D.bQC,new C.d5E(A.b.u(q.r).toLowerCase()),m),m.i("G.E"))
m=q.f
w=q.w
w=K.bl4(B.a([new B.dg([A.iJ,"Desempenho",new C.d5F(q,d),!1]),new B.dg([A.d7,"Favoritos",new C.d5G(q),w==="favoritos"]),new B.dg([A.ef,"Recentes",new C.d5H(q),w==="recentes"]),new B.dg([A.hf,"Em Alta",new C.d5I(q),w==="alta"])],x.R),q.d,q.e,n,"Vinculantes primeiro, depois STF, STJ, TST, TSE e STM",o,A.o,A.xg,y.c,"assets/images/sumulas-painel.webp",new C.d5J(q),"S\xfamulas","em \xe1udio")
v=x.p
u=B.a([],v)
t=q.w
s=t==="favoritos"
if(s||t==="recentes")u.push(new B.y(A.jj,B.c(s?"Nenhum favorito ainda. Ou\xe7a uma audioaula e favorite para ela aparecer aqui.":"Nada ouvido ainda. Comece por Em Alta e o recente aparece aqui.",p,p,p,p,p,F.Rk,A.I,p,p),p))
else{t=l.length
if(t===0)u.push(D.cRh)
else for(r=0;r<l.length;l.length===t||(0,B.J)(l),++r)A.c.v(u,B.a([new C.aHI(l[r],p),A.a0],v))}return B.bM(p,A.Q,new B.aH(A.R,p,A.Z,A.r,B.a([B.bw(!0,p,B.a([w,new B.y(F.KU,B.u(u,A.j,p,A.d,A.e,0,A.i),p)],v),m,p,F.Kz,p,p,A.C,!1),B.AX(o,A.o,320,new C.d5K(q),p,n,m)],v),p),p,p,p,p)},
bHk(d){return B.d1(A.v,null,new C.d5z(),null,d,!0,!0,!1,A.d4,null,!1,!1,x.H)}}
C.aHI.prototype={
B(d){var w=null,v=this.c,u=v.w,t=x.p
return B.aL(!1,A.B,!0,B.o(16),B.ar(!1,B.o(16),!0,new B.y(A.bu,B.F(B.a([new B.a0(48,48,B.ae(v.x,u,w,w,w,26),w),A.T,B.R(B.u(B.a([B.c(v.b,w,w,w,w,w,F.Rj,w,w,w),A.aI,B.c(v.c,w,w,w,w,w,A.vX,w,w,w),A.af,B.F(B.a([B.c(""+v.f+" s\xfamulas",w,w,w,w,w,B.a5(w,w,u,w,w,w,w,w,w,w,w,12,w,w,A.J,w,w,!0,w,w,w,w,w,w,w,w),w,w,w),A.O,new E.D_(v.r,w)],t),A.j,w,A.d,A.e,0,w,w)],t),A.n,w,A.d,A.e,0,A.i),1),A.kO],t),A.j,w,A.d,A.e,0,w,w),w),w,!0,w,w,w,w,new B.K("sumulas-audio-categoria-"+v.a,x.O),w,w,w,w,w,w,new C.c6L(this,d),w,w,w,w,w,w,w),A.h,A.v,0,w,w,w,w,w,A.N)}}
C.Q4.prototype={
M(){var w=null,v=B.a([],x.F),u=$.aD()
return new C.aie(new B.eT(0,!0,w,w,w,v,u),new B.cJ(A.bl,u),B.kk(!0,w,!0,!0,w,w,!1),B.a([],x.A),F.Fi,B.aw(x.N))}}
C.aie.prototype={
a0(){var w=this
w.a5()
w.d.ag(0,w.gbHg())
E.a3h("sumulas").b5(new C.cPf(w),x.a)
w.y9(!0)},
p(){var w=this,v=w.ax
if(v!=null)v.T(0)
v=w.e
v.a3$=$.aD()
v.Z$=0
w.f.p()
w.d.p()
w.a6()},
bHh(){var w,v=this,u=v.d.f
if(u.length===0||v.y||v.Q)return
w=A.c.gd0(u).at
w.toString
u=A.c.gd0(u).Q
u.toString
if(w>u-600)v.bHi()},
a15(d){return this.b66(d)},
b66(d){var w=0,v=B.k(x.H),u=this,t
var $async$a15=B.f(function(e,f){if(e===1)return B.h(f,v)
for(;;)switch(w){case 0:w=2
return B.b(E.SV("sumulas",d.gakl(),u.at),$async$a15)
case 2:t=f
if(u.c!=null)u.l(new C.cP_(u,t))
return B.i(null,v)}})
return B.j($async$a15,v)},
bvv(d){var w=this
if(d===w.as)return
w.l(new C.cPb(w,d))
if(d!==F.p3)w.y9(!0)},
y9(d){return this.bbb(d)},
bHi(){return this.y9(!1)},
bbb(a0){var w=0,v=B.k(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$y9=B.f(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:if(a0)r.l(new C.cP1(r))
else r.l(new C.cP2(r))
t=4
q=r.a.c
h=$.be().b
h===$&&B.d()
p=h.a7("sumulas").aQ(0,"tribunal,tipo,numero,numero_proposta,enunciado,situacao,ramo,audio_url,audio_duracao_segundos,peso_cobranca,audio_transcricao,audio_roteiro,audio_ideia_central,audio_resumo_cornell,audio_formula,audio_termos").ah("tribunal",q.d)
p=q.e.length===1?p.ah("tipo",A.c.gP(q.e)):p.jW("tipo",q.e)
o=A.b.u(r.w)
if(J.ap(o)!==0){n=B.bn(o,null)
if(n!=null)p=p.nn("numero.eq."+B.m(n)+",numero_proposta.eq."+B.m(n))
else{h=B.Q("[%(),*]",!0,!1,!1,!1)
m=A.b.u(B.a4(o,h," "))
if(J.ap(m)!==0)p=p.nn("enunciado.ilike.%"+B.m(m)+"%,ramo.ilike.%"+B.m(m)+"%")}}l=r.r.length
k=r.as===F.ajl?J.dAF(p,"peso_cobranca",!1):p
w=7
return B.b(J.dWn(k,"numero",!0,!1).zb(0,"numero_proposta",!0,!1).np(l,l+50-1).aT(0,A.eY),$async$y9)
case 7:j=a2
h=J.dh(j,x.P)
g=B.I(h).i("a2<aP.E,E1>")
f=B.B(new B.a2(h,C.epG(),g),g.i("aq.E"))
i=f
if(r.c==null){w=1
break}r.l(new C.cP3(r,i))
t=2
w=6
break
case 4:t=3
d=s.pop()
if(r.c==null){w=1
break}r.l(new C.cP4(r))
w=6
break
case 3:w=2
break
case 6:case 1:return B.i(u,v)
case 2:return B.h(s.at(-1),v)}})
return B.j($async$y9,v)},
bHf(d){var w=this.ax
if(w!=null)w.T(0)
this.ax=B.cy(A.e0,new C.cP0(this,d))},
bHd(d){var w=this.c
w.toString
B.d1(A.ok,null,new C.cOZ(this,d),null,w,!0,!0,!1,A.d4,null,!1,!1,x.H)},
B(d){var w=this,v=null,u="Buscar n\xfamero ou tema",t=w.a.c,s=w.d,r=x.p,q=t.w
return B.bM(v,A.Q,new B.aH(A.R,v,A.Z,A.r,B.a([B.nr(v,A.r,s,A.D,A.bP,v,v,!1,v,v,A.C,B.a([new B.d4(new B.y(new B.M(8,B.a6(d,A.bm,x.w).w.r.b+8,16,0),B.F(B.a([B.aQ(v,A.ls,v,v,A.oI,v,v,new C.cPc(d),v,v,v,"Voltar",v),B.R(B.c(t.b+" em \xe1udio",v,1,A.u,v,v,A.zL,v,v,v),1)],r),A.j,v,A.d,A.e,0,v,v),v),v),new B.d4(new B.y(A.C9,B.cL(v,A.t,!1,v,!0,A.r,v,B.cP(),w.e,v,v,v,v,v,2,B.e7(v,new B.c2(4,B.o(14),A.x),v,v,v,v,v,v,!0,v,v,v,v,v,v,A.v,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,A.bO,u,v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,A.uy,v,v,v,v,v,v,v,v,v,v,v,v,v),A.D,!0,v,v,!0,v,!1,w.f,A.aN,v,v,v,D.e8D,v,v,v,v,v,1,v,v,!1,"\u2022",v,w.gbHe(),v,v,v,!1,v,v,!1,v,!0,v,A.as,v,v,v,v,v,v,v,v,v,v,v,A.bE,!0,A.ah,v,A.aY,v,v,v,v),v),v),new B.d4(new B.y(A.C5,new E.Rj(w.as,w.gbvu(),q,"sumulas-audio",v),v),v),w.bHj()],r)),B.AX("sumulas-audio-lista",q,180,new C.cPd(w),v,u,s),B.Rr(D.e3_,q,24,s)],r),v),v,v,v,v)},
bHj(){var w,v,u,t=this,s=null
if(t.x)return I.aqB
if(t.z)return B.H4(B.aT(B.u(B.a([A.D4,A.y,D.dV0,A.ak,B.cj(A.cX,s,new C.cP7(t),s)],x.p),A.j,s,A.d,A.H,0,A.i),s,s,s),!1)
w=t.r
if(t.as===F.p3){v=B.T(w).i("S<1>")
w=B.B(new B.S(w,new C.cP8(t),v),v.i("G.E"))}v=w.length
if(v===0)return B.H4(B.aT(B.c(t.as===F.p3?"Nenhum favorito ainda. Toque no marcador de uma s\xfamula para ela aparecer aqui.":"Nenhuma s\xfamula encontrada.",s,s,s,s,s,A.bO,A.I,s,s),s,s,s),!1)
u=t.y?1:0
return new B.iC(F.KM,B.Nb(new C.cP9(t,w),v+u,s,new C.cPa()),s)}}
var z=a.updateTypes(["C(ua)","Q4(E)","~()","~(wz)","~(e)","C(E1)","E1(a8<e,@>)"])
C.dgk.prototype={
$1(d){var w,v,u,t
if(x.j.b(d)){w=B.a([],x.s)
for(v=J.ai(d);v.t();){u=v.gC(v)
t=u==null?null:A.b.u(J.a1(u))
w.push(t==null?"":t)}}else w=A.t
return w},
$S:330}
C.d5E.prototype={
$1(d){var w=this.a
return w.length===0||A.b.k(d.b.toLowerCase(),w)||A.b.k(d.c.toLowerCase(),w)},
$S:z+0}
C.d5J.prototype={
$1(d){var w=this.a
return w.l(new C.d5A(w,d))},
$S:4}
C.d5A.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.d5F.prototype={
$0(){return this.a.bHk(this.b)},
$S:0}
C.d5G.prototype={
$0(){var w=this.a
return w.l(new C.d5D(w))},
$S:0}
C.d5D.prototype={
$0(){return this.a.w="favoritos"},
$S:0}
C.d5H.prototype={
$0(){var w=this.a
return w.l(new C.d5C(w))},
$S:0}
C.d5C.prototype={
$0(){return this.a.w="recentes"},
$S:0}
C.d5I.prototype={
$0(){var w=this.a
return w.l(new C.d5B(w))},
$S:0}
C.d5B.prototype={
$0(){return this.a.w="alta"},
$S:0}
C.d5K.prototype={
$0(){var w=this.a
return B.xI(w.f,w.e)},
$S:0}
C.d5z.prototype={
$1(d){var w=null
return new B.y(M.Ca,B.u(B.a([F.So,A.M,B.c(y.c,w,w,w,w,w,A.GX,w,w,w)],x.p),A.n,w,A.d,A.H,0,A.i),w)},
$S:106}
C.c6L.prototype={
$0(){return B.ag(this.b,!1).aB(B.bx(new C.c6J(this.a),null,x.z))},
$S:0}
C.c6J.prototype={
$1(d){return new C.Q4(this.a.c,null)},
$S:z+1}
C.cPf.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.cPe(w,d))},
$S:208}
C.cPe.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cP_.prototype={
$0(){return this.a.at=this.b},
$S:0}
C.cPb.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cP1.prototype={
$0(){var w=this.a
w.x=!0
w.Q=w.z=!1
A.c.a2(w.r)},
$S:0}
C.cP2.prototype={
$0(){return this.a.y=!0},
$S:0}
C.cP3.prototype={
$0(){var w=this.a,v=this.b
A.c.v(w.r,v)
w.Q=v.length<50
w.y=w.x=!1},
$S:0}
C.cP4.prototype={
$0(){var w=this.a
w.z=w.r.length===0
w.y=w.x=!1},
$S:0}
C.cP0.prototype={
$0(){var w=this.a
w.w=this.b
w.y9(!0)},
$S:0}
C.cOZ.prototype={
$1(d){var w,v=this,u=null,t=v.b,s=x.p,r=B.a([B.aT(B.p(u,u,A.h,u,u,new B.q(A.eK,u,u,B.o(999),u,u,A.k),u,5,u,u,u,u,u,44),u,u,u),A.K,B.c(t.a,u,u,u,u,u,A.nA,u,u,u)],s),q=t.d
if(q.length!==0)A.c.v(r,B.a([A.af,B.c(q,u,u,u,u,u,B.a5(u,u,v.a.a.c.w,u,u,u,u,u,u,u,u,12.5,u,u,A.J,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],s))
r.push(A.y)
r.push(new B.bL(1,A.am,B.dy(B.c(t.b,u,u,u,u,u,F.RZ,u,u,u),u,A.D,u,u,u,u,!1,A.C),u))
q=t.r.length===0
if(q)w=t.e==="vinculante"&&t.f===14
else w=!0
if(w){w=v.a
A.c.v(r,B.a([A.bN,B.cW(L.a16,D.e24,D.dUF,new C.cOY(w,t,d),B.bR(w.a.c.w,u,u,u,u,u,u,A.rv,u,u,new B.bc(B.o(14),A.x),u,u,u))],s))}if(q)t=!(t.e==="vinculante"&&t.f===14)
else t=!1
if(t){t=v.a
q=t.a.c.w.j(0.14)
w=B.o(14)
A.c.v(r,B.a([A.bN,B.p(u,B.F(B.a([B.ae(A.e3,t.a.c.w,u,u,u,20),A.ag,D.b4b],s),A.j,u,A.d,A.e,0,u,u),A.h,u,u,new B.q(q,u,u,w,u,u,A.k),u,u,u,u,A.iG,u,u,u)],s))}return B.cc(!0,new B.y(F.L_,B.u(r,A.n,u,A.d,A.H,0,A.i),u),A.U,!0)},
$S:39}
C.cOY.prototype={
$0(){var w=0,v=B.k(x.H),u=this,t,s,r,q,p,o,n,m,l,k,j,i
var $async$$0=B.f(function(d,e){if(d===1)return B.h(e,v)
for(;;)switch(w){case 0:m=u.b
l=m.e
k=l==="vinculante"&&m.f===14
j=u.c
i=B.ag(j,!0).c
i.toString
B.ag(j,!1).cn()
j=$.d2()
t=u.a.a.c
s=m.r
s=s.length!==0?s:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audioaulas/sumulas/sv-14-droll-barge.mp3"
r=m.x
if(!(r.length!==0))r=k?D.bNc:A.hh
q=m.y
if(!q.gbx(q))q=k?D.cvG:A.fY
p=m.z
p=p.length!==0?p:m.b
o=B.a([],x.s)
n=A.b.u(m.d)
if(n.length!==0)o.push(n)
n=A.b.u(m.c)
if(n.length!==0)o.push(n)
w=2
return B.b(j.ns(B.a([B.rN(null,null,null,t.w,A.ic,m.Q,A.c.a4(o," \xb7 "),!1,m.b,"S\xfamula",A.y9,"sumula-audio-"+l+"-"+B.m(m.f),null,null,null,"Audioaula \xb7 "+t.b,q,m.a,r,p,s)],x.t)),$async$$0)
case 2:w=i.e!=null?3:4
break
case 3:w=5
return B.b(B.a_t(i,null,null,null),$async$$0)
case 5:case 4:return B.i(null,v)}})
return B.j($async$$0,v)},
$S:1}
C.cPc.prototype={
$0(){return B.ag(this.a,!1).ej()},
$S:0}
C.cPd.prototype={
$0(){var w=this.a
return B.xI(w.d,w.f)},
$S:0}
C.cP7.prototype={
$0(){return this.a.y9(!0)},
$S:0}
C.cP8.prototype={
$1(d){return this.a.at.k(0,d.gakl())},
$S:z+5}
C.cPa.prototype={
$2(d,e){return A.a0},
$S:11}
C.cP9.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.b
if(e>=o.length)return A.ajt
w=o[e]
o=B.o(16)
v=B.o(16)
u=this.a
t=u.a.c.w.j(0.16)
t=B.p(p,B.ae(A.k2,u.a.c.w,p,p,p,24),A.h,p,p,new B.q(t,p,p,p,p,p,A.ac),p,44,p,p,p,p,p,44)
s=x.p
r=B.a([B.c(w.a,p,p,p,p,p,F.RN,p,p,p)],s)
q=w.d
if(q.length!==0)A.c.v(r,B.a([A.aI,B.c(q,p,p,p,p,p,B.a5(p,p,u.a.c.w,p,p,p,p,p,p,p,p,11.5,p,p,A.J,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],s))
r.push(A.cm)
r.push(B.c(w.b,p,2,A.u,p,p,A.zS,p,p,p))
r.push(A.ap)
r.push(B.cm(A.aB,B.a([new E.D_(w.as,p)],s),A.hW,p,4,8))
return B.aL(!1,A.B,!0,o,B.ar(!1,v,!0,new B.y(A.bu,B.F(B.a([t,A.T,B.R(B.u(r,A.n,p,A.d,A.e,0,A.i),1),new E.Rp(u.at.k(0,w.gakl()),new C.cP5(u,w),u.a.c.w,p)],s),A.n,p,A.d,A.e,0,p,p),p),p,!0,p,p,p,p,p,p,p,p,p,p,p,new C.cP6(u,w),p,p,p,p,p,p,p),A.h,A.v,0,p,p,p,p,p,A.N)},
$S:22}
C.cP6.prototype={
$0(){return this.a.bHd(this.b)},
$S:0}
C.cP5.prototype={
$0(){return this.a.a15(this.b)},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(C,"epG","eak",6)
var t
v(t=C.aie.prototype,"gbHg","bHh",2)
u(t,"gbvu","bvv",3)
u(t,"gbHe","bHf",4)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.a_,[C.ua,C.E1])
w(B.iY,[C.dgk,C.d5E,C.d5J,C.d5z,C.c6J,C.cPf,C.cOZ,C.cP8])
w(B.a9,[C.HK,C.Q4])
w(B.ab,[C.aPu,C.aie])
w(B.jF,[C.d5A,C.d5F,C.d5G,C.d5D,C.d5H,C.d5C,C.d5I,C.d5B,C.d5K,C.c6L,C.cPe,C.cP_,C.cPb,C.cP1,C.cP2,C.cP3,C.cP4,C.cP0,C.cOY,C.cPc,C.cPd,C.cP7,C.cP6,C.cP5])
v(C.aHI,B.ah)
w(B.lA,[C.cPa,C.cP9])})()
B.k4(b.typeUniverse,JSON.parse('{"Q4":{"a9":[],"l":[]},"HK":{"a9":[],"l":[]},"aPu":{"ab":["HK"]},"aHI":{"ah":[],"l":[]},"aie":{"ab":["Q4"]}}'))
var y={c:"Ou\xe7a cada s\xfamula explicada, da mais importante para a menos cobrada."}
var x=(function rtii(){var w=B.ao
return{t:w("H<pe>"),I:w("H<aV>"),E:w("H<L<e>>"),R:w("H<+(aa,e,~()?,C)>"),F:w("H<la>"),s:w("H<e>"),k:w("H<xf>"),p:w("H<l>"),A:w("H<E1>"),j:w("L<@>"),P:w("a8<e,@>"),f:w("a8<@,@>"),w:w("j2"),a:w("c0"),N:w("e"),D:w("x7"),O:w("K<e>"),T:w("S<ua>"),z:w("@"),S:w("v"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.dKv=new B.z("Audioaula desta s\xfamula em produ\xe7\xe3o. Ela aparece aqui assim que o \xe1udio ficar pronto.",null,I.au_,null,null,null,null,null,null,null,null)
D.b4b=new B.aM(1,A.P,D.dKv,null)
D.b6Y=new E.aV(0,0,1.08,"A \xc1gora apresenta.",A.fS,null)
D.b6k=new E.aV(0,1.08,5.8,"O inqu\xe9rito sigiloso que n\xe3o pode esconder a prova da defesa.",A.cU,null)
D.b78=new E.aV(0,6.1,9.1,"S\xfamula Vinculante quatorze do Supremo Tribunal Federal.",A.fS,null)
D.b6E=new E.aV(1,9.88,10.66,"Imagine a cena.",A.cU,null)
D.b8y=new E.aV(1,11.06,14.7,"O advogado chega \xe0 delegacia para defender o cliente investigado.",A.ab,null)
D.b8T=new E.aV(1,15.14,16.5,"Ele pede para ver o inqu\xe9rito.",A.ab,null)
D.b6D=new E.aV(1,16.96,18.18,"A resposta vem seca.",A.ab,null)
D.b9m=new E.aV(1,18.66,19.82,"Est\xe1 em sigilo, doutor.",A.ab,null)
D.b69=new E.aV(1,20.2,21.16,"N\xe3o pode ver nada.",A.ab,null)
D.b99=new E.aV(1,21.9,25.46,"Essa frase, dita assim, de forma gen\xe9rica, est\xe1 errada.",A.ab,null)
D.b6Z=new E.aV(1,25.72,30.58,"E \xe9 exatamente esse erro que a S\xfamula Vinculante quatorze corrige.",A.ab,null)
D.b8b=new E.aV(2,31.22,32.72,"Primeiro, o texto oficial.",A.cU,null)
D.b6s=new E.aV(2,33.54,50.54,"\xc9 direito do defensor, no interesse do representado, ter acesso amplo aos elementos de prova que, j\xe1 documentados em procedimento investigat\xf3rio realizado por \xf3rg\xe3o com compet\xeancia de pol\xedcia judici\xe1ria, digam respeito ao exerc\xedcio do direito de defesa.",A.Cz,null)
D.b8L=new E.aV(2,51.24,54.56,"Guarde tr\xeas palavras, porque a prova mora nelas.",A.ab,null)
D.b7p=new E.aV(2,55,55.64,"Defensor.",A.kG,null)
D.b7K=new E.aV(2,56.2,57.48,"J\xe1 documentados.",A.kG,null)
D.b6p=new E.aV(2,57.86,58.56,"Defesa.",A.kG,null)
D.b9D=new E.aV(3,59.22,61.26,"Segundo, o que a s\xfamula protege.",A.cU,null)
D.b7C=new E.aV(3,61.86,65.44,"Ela protege o direito de defesa de verdade, n\xe3o no papel.",A.ab,null)
D.b6u=new E.aV(3,66.04,67.84,"Ningu\xe9m se defende no escuro.",A.ab,null)
D.b7k=new E.aV(3,68.34,83.92,"Se a pol\xedcia j\xe1 ouviu testemunha, j\xe1 juntou laudo, j\xe1 documentou uma prova contra o investigado, o defensor precisa conhecer esse material para orientar o cliente, pedir dilig\xeancia, impugnar ilegalidade e preparar a estrat\xe9gia.",A.ab,null)
D.b8S=new E.aV(3,84.38,89.32,"Sem acesso, a ampla defesa vira frase bonita na Constitui\xe7\xe3o.",A.ab,null)
D.b7y=new E.aV(4,90,92.46,"Terceiro, o ponto que mais cai em prova.",A.cU,null)
D.b6A=new E.aV(4,93.16,94.28,"J\xe1 documentados.",A.ab,null)
D.b7Q=new E.aV(4,94.78,97.82,"A s\xfamula n\xe3o entrega o futuro da investiga\xe7\xe3o.",A.ab,null)
D.b7j=new E.aV(4,98.38,107.22,"Dilig\xeancia em andamento, ainda n\xe3o documentada, pode continuar sigilosa quando revelar comprometeria a efici\xeancia da apura\xe7\xe3o.",A.ab,null)
D.b8s=new E.aV(4,107.72,107.98,"Exemplo simples.",A.ab,null)
D.b7T=new E.aV(4,108.28,111,"A intercepta\xe7\xe3o autorizada ainda est\xe1 acontecendo.",A.ab,null)
D.b8q=new E.aV(4,111.48,114.1,"A defesa n\xe3o tem direito de acompanhar ao vivo.",A.ab,null)
D.b6J=new E.aV(4,114.62,120.82,"Mas, depois que o resultado entra nos autos e vira elemento documentado, o acesso passa a ser a regra.",A.ab,null)
D.b6b=new E.aV(5,121.54,124.7,"Quarto, sigilo n\xe3o \xe9 senha para negar tudo.",A.cU,null)
D.b8x=new E.aV(5,125.28,132.16,"O inqu\xe9rito pode ser sigiloso para o p\xfablico e, mesmo assim, aberto ao defensor na parte j\xe1 documentada.",A.ab,null)
D.b8J=new E.aV(5,132.16,137,"Sigilo protege a investiga\xe7\xe3o de terceiros e das dilig\xeancias futuras.",A.ab,null)
D.b8r=new E.aV(5,137.38,142.18,"N\xe3o transforma prova j\xe1 juntada em segredo contra o pr\xf3prio investigado.",A.ab,null)
D.b94=new E.aV(5,142.68,148.42,"Na quest\xe3o de prova, desconfie de alternativa que diz sigilo, logo acesso negado.",A.ab,null)
D.b6U=new E.aV(5,148.9,150.4,"Quase sempre \xe9 pegadinha.",A.ab,null)
D.b7i=new E.aV(6,151.1,153.76,"Quinto, o Estatuto da OAB anda junto.",A.cU,null)
D.b7N=new E.aV(6,154.36,167.5,"O artigo s\xe9timo, inciso quatorze, garante ao advogado examinar autos de flagrante e de investiga\xe7\xf5es de qualquer natureza, findos ou em andamento, podendo copiar pe\xe7as e tomar apontamentos.",A.ab,null)
D.b7M=new E.aV(6,168.1,172.96,"Se os autos est\xe3o sujeitos a sigilo, o par\xe1grafo dez exige procura\xe7\xe3o.",A.ab,null)
D.b96=new E.aV(6,173.36,183.64,"E o par\xe1grafo onze permite delimitar s\xf3 os elementos ligados a dilig\xeancias em andamento e ainda n\xe3o documentados, quando houver risco para a apura\xe7\xe3o.",A.ab,null)
D.b6x=new E.aV(6,184.14,185.22,"Perceba a harmonia.",A.ab,null)
D.b8G=new E.aV(6,185.22,190.12,"A lei e a s\xfamula dizem a mesma coisa, com a mesma fronteira.",A.ab,null)
D.b8n=new E.aV(7,191.4,192.22,"Sexto, exemplo de prova.",A.cU,null)
D.b6I=new E.aV(7,192.9,202.18,"Delegado nega ao advogado, com procura\xe7\xe3o, c\xf3pia de depoimentos e laudos j\xe1 juntados ao inqu\xe9rito sigiloso, alegando apenas o sigilo.",A.ab,null)
D.b9e=new E.aV(7,202.8,205.14,"Isso viola a S\xfamula Vinculante quatorze.",A.ab,null)
D.b9r=new E.aV(7,205.9,206.96,"Agora troque o fato.",A.ab,null)
D.b8p=new E.aV(7,207.54,213.26,"O advogado quer saber qual ser\xe1 a pr\xf3xima busca e apreens\xe3o, ainda n\xe3o realizada.",A.ab,null)
D.b6F=new E.aV(7,213.26,220,"A\xed a negativa \xe9 leg\xedtima, porque n\xe3o existe elemento j\xe1 documentado, existe dilig\xeancia futura.",A.ab,null)
D.b8P=new E.aV(8,220.72,223.06,"S\xe9timo, e se negarem mesmo assim.",A.cU,null)
D.b7Y=new E.aV(8,223.64,232.02,"A defesa pode buscar o juiz competente e, contra ato que contrarie s\xfamula vinculante, cabe reclama\xe7\xe3o ao Supremo Tribunal Federal.",A.ab,null)
D.b77=new E.aV(8,232.52,244.4,"Negar acesso com inten\xe7\xe3o de prejudicar a defesa ainda pode gerar responsabiliza\xe7\xe3o por abuso de autoridade, nos termos do Estatuto da OAB e da Lei de Abuso de Autoridade.",A.ab,null)
D.b84=new E.aV(8,245.08,249.78,"Em prova, a via cl\xe1ssica cobrada \xe9 a reclama\xe7\xe3o constitucional.",A.ab,null)
D.b9i=new E.aV(9,250.42,253.02,"Para fechar, a frase que resolve a quest\xe3o.",A.cU,null)
D.b7g=new E.aV(9,253.8,256.56,"Prova j\xe1 documentada, defesa enxerga.",A.ab,null)
D.b7f=new E.aV(9,257.08,261.54,"Dilig\xeancia em andamento e n\xe3o documentada, sigilo pode proteger.",A.fS,null)
D.b6M=new E.aV(9,262.04,262.66,"Repita comigo.",A.fS,null)
D.b6V=new E.aV(9,263.28,265.46,"Documentou, abriu para a defesa.",A.fS,null)
D.b7D=new E.aV(9,266.02,269.2,"N\xe3o documentou e est\xe1 em andamento, pode delimitar.",A.ab,null)
D.b9n=new E.aV(9,269.2,281.72,"Essa \xe9 a S\xfamula Vinculante quatorze, uma das mais cobradas em OAB e concursos, porque junta Constitui\xe7\xe3o, processo penal e prerrogativa da advocacia numa regra s\xf3.",A.ab,null)
D.bNc=w([D.b6Y,D.b6k,D.b78,D.b6E,D.b8y,D.b8T,D.b6D,D.b9m,D.b69,D.b99,D.b6Z,D.b8b,D.b6s,D.b8L,D.b7p,D.b7K,D.b6p,D.b9D,D.b7C,D.b6u,D.b7k,D.b8S,D.b7y,D.b6A,D.b7Q,D.b7j,D.b8s,D.b7T,D.b8q,D.b6J,D.b6b,D.b8x,D.b8J,D.b8r,D.b94,D.b6U,D.b7i,D.b7N,D.b7M,D.b96,D.b6x,D.b8G,D.b8n,D.b6I,D.b9e,D.b9r,D.b8p,D.b6F,D.b8P,D.b7Y,D.b77,D.b84,D.b9i,D.b7g,D.b7f,D.b6M,D.b6V,D.b7D,D.b9n],x.I)
D.aLW=new C.ua("vinculantes","Vinculantes","As que obrigam todo o Judici\xe1rio e a Administra\xe7\xe3o","STF",H.acc,64,3,A.o,A.dS)
D.aLV=new C.ua("stf","STF","Supremo Tribunal Federal, mat\xe9ria constitucional","STF",H.mb,736,2,A.an,A.e2)
D.aLX=new C.ua("stj","STJ","Superior Tribunal de Justi\xe7a, lei federal","STJ",H.mb,676,2,A.aJ,A.c7)
D.aLU=new C.ua("tst","TST","Tribunal Superior do Trabalho","TST",H.mb,463,1,A.ey,A.hI)
D.aLZ=new C.ua("tse","TSE","Tribunal Superior Eleitoral","TSE",H.mb,73,1,A.jI,A.lW)
D.aLY=new C.ua("stm","STM","Superior Tribunal Militar","STM",H.mb,18,1,A.q3,A.Mv)
D.bQC=w([D.aLW,D.aLV,D.aLX,D.aLU,D.aLZ,D.aLY],B.ao("H<ua>"))
D.bTW=w(["Situa\xe7\xe3o","Defesa acessa?"],x.s)
D.ccS=w(["Prova j\xe1 documentada nos autos","Sim, acesso amplo"],x.s)
D.bZI=w(["Dilig\xeancia em andamento, n\xe3o documentada","Pode ficar sigilosa"],x.s)
D.bKW=w(["Resultado da dilig\xeancia juntado aos autos","Sim, virou documentado"],x.s)
D.c04=w([D.ccS,D.bZI,D.bKW],x.E)
D.dq1=new G.x7("A fronteira da SV 14",D.bTW,D.c04)
D.bNi=w(["Dispositivo","Regra"],x.s)
D.bNK=w(["Inciso XIV","Examinar autos, copiar pe\xe7as e tomar apontamentos"],x.s)
D.bRb=w(["\xa7 10","Autos sigilosos exigem procura\xe7\xe3o"],x.s)
D.c_I=w(["\xa7 11","Delimitar s\xf3 dilig\xeancia em andamento n\xe3o documentada"],x.s)
D.bLb=w([D.bNK,D.bRb,D.c_I],x.E)
D.dq2=new G.x7("Estatuto da OAB, art. 7\xba",D.bNi,D.bLb)
D.cqz=w(["Documentou?","Resultado"],x.s)
D.bNl=w(["Documentou","Abriu para a defesa"],x.s)
D.ccz=w(["N\xe3o documentou, em andamento","Pode delimitar"],x.s)
D.ccE=w([D.bNl,D.ccz],x.E)
D.dq0=new G.x7("Para fechar",D.cqz,D.ccE)
D.cvG=new B.dP([4,D.dq1,6,D.dq2,9,D.dq0],B.ao("dP<v,x7>"))
D.dTi=new B.z("Nenhuma categoria com esse nome.",null,A.rK,A.I,null,null,null,null,null,null,null)
D.cRh=new B.y(A.jj,D.dTi,null)
D.dUF=new B.z("Ouvir audioaula",null,A.zM,null,null,null,null,null,null,null,null)
D.dV0=new B.z("N\xe3o foi poss\xedvel carregar as s\xfamulas.",null,A.bE,null,null,null,null,null,null,null,null)
D.e24=new B.K("sumulas-audio-ouvir",x.O)
D.e3_=new B.K("voltar-topo-sumulas-audio",x.O)
D.e8D=new B.K("sumulas-audio-busca",x.O)})()};
(a=>{a["uTYXxFCTX0MMxAXeeIkeih0MEAM="]=a.current})($__dart_deferred_initializers__);