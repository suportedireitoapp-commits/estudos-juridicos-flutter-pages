((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,P,K,Q,R,S,A_,L,M,T,F,U,N,C={
jK(d){var x=d==null?null:B.b.u(J.a7(d))
return x==null?"":x},
dxm(d){var x
switch(d){case"vigente":x="Vigente"
break
case"cancelada":x="Cancelada"
break
case"alterada":x="Alterada e vigente"
break
case"superada":x="Superada"
break
case"parcialmente_cancelada":x="Parte cancelada"
break
case"pendente_publicacao":x="Pendente de publica\xe7\xe3o"
break
default:x=d.length===0?"Sem situa\xe7\xe3o":d
break}return x},
dTM(d){var x
switch(d){case"vigente":x=Ab.bE
break
case"cancelada":x=B.eG
break
case"alterada":x=B.bs
break
case"superada":x=Ad.i8
break
case"parcialmente_cancelada":x=B.br
break
case"pendente_publicacao":x=Ae.ds
break
default:x=B.a0
break}return x},
efl(d){return C.efk(d)},
efk(d){var x,w,v,u,t,s,r,q,p,o,n="situacao",m=J.R(d),l=m.h(d,"artigos_relacionados"),k=C.jK(m.h(d,"tribunal")),j=C.jK(m.h(d,"tipo")).length===0?"sumula":C.jK(m.h(d,"tipo")),i=m.h(d,"numero")
i=typeof i=="number"?B.l.a9(i):A.bg(C.jK(i),null)
x=m.h(d,"numero_proposta")
x=typeof x=="number"?B.l.a9(x):A.bg(C.jK(x),null)
w=C.jK(m.h(d,"titulo"))
v=C.jK(m.h(d,"enunciado"))
u=C.jK(m.h(d,n)).length===0?"vigente":C.jK(m.h(d,n))
t=C.jK(m.h(d,"observacao"))
s=C.jK(m.h(d,"data_publicacao"))
r=C.jK(m.h(d,"referencia"))
q=C.jK(m.h(d,"fonte_url"))
p=C.jK(m.h(d,"orgao"))
m=C.jK(m.h(d,"ramo"))
if(y.j.b(l)){o=J.bC(l,C.ex8(),y.N).bC(0,new C.bDV())
o=A.G(o,o.$ti.i("M.E"))}else o=B.u
return new C.DA(k,j,i,x,w,v,u,t,s,r,q,p,m,o)},
dEL(d,e,f,g,h,i,j){var x,w,v,u,t,s,r=f.f
if(r==null)r=j
x=r.length!==0?d.ac("tribunal",r):d
w=i.length!==0?A.a([i],y.s):f.r
v=w.length
if(v===1)x=x.ac("tipo",B.c.gP(w))
else if(v>1)x=x.jJ("tipo",w)
if(h.length!==0)x=x.ac("situacao",h)
if(g.length!==0)x=x.ac("ramo",g)
u=B.b.u(e)
if(u.length!==0){t=A.bg(u,null)
if(t!=null){v=A.n(t)
x=x.jt("numero.eq."+v+",numero_proposta.eq."+v)}else{v=A.aa(u,"%"," ")
v=A.aa(v,","," ")
v=A.aa(v,"("," ")
v=A.aa(v,")"," ")
s=B.b.u(A.aa(v,"*"," "))
if(s.length!==0)x=x.jt("enunciado.ilike.%"+s+"%,titulo.ilike.%"+s+"%,ramo.ilike.%"+s+"%,referencia.ilike.%"+s+"%,observacao.ilike.%"+s+"%,orgao.ilike.%"+s+"%")}}return x},
anN(d,e,f,g,h,i,j){var x=0,w=A.l(y.h),v,u,t,s,r,q,p
var $async$anN=A.h(function(k,l){if(k===1)return A.i(l,w)
for(;;)switch(x){case 0:r=$.bb().b
r===$&&A.f()
u=C.dEL(r.a1("sumulas").aI(0,"id"),d,e,g,h,i,j).kA(0,B.kJ).aJ(0,B.eo)
x=3
return A.b(u,$async$anN)
case 3:t=l
r=C.dEL(r.a1("sumulas").aI(0,"tribunal,tipo,numero,numero_proposta,titulo,enunciado,situacao,observacao,data_publicacao,referencia,fonte_url,orgao,ramo,artigos_relacionados"),d,e,g,h,i,j).cf(0,"tribunal",!0).cf(0,"tipo",!0).pH(0,"numero",!0,!1).pH(0,"numero_proposta",!0,!1).mC(f,f+50-1).aJ(0,B.eo)
q=J
p=y.j
x=4
return A.b(r,$async$anN)
case 4:r=q.dp(p.a(l),y.P)
u=A.N(r).i("a8<aU.E,DA>")
s=A.G(new A.a8(r,C.ex7(),u),u.i("as.E"))
v=new A.aNw(s,A.e5(J.e4h(t)))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$anN,w)},
dnv(d){var x=0,w=A.l(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$dnv=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:k=$.bb().b
k===$&&A.f()
u=A.ay(y.N)
t=y.j,s=y.P,r=0
case 3:q=r+1000
p=C.dEL(k.a1("sumulas").aI(0,"ramo"),"",d,"","","","").mC(r,q-1).aJ(0,B.eo)
j=J
i=t
x=6
return A.b(p,$async$dnv)
case 6:o=j.dp(i.a(f),s)
for(p=A.N(o),n=new A.b_(o,o.gD(o),p.i("b_<aU.E>")),p=p.i("aU.E");n.q();){m=n.d
m=J.x(m==null?p.a(m):m,"ramo")
l=m==null?null:B.b.u(J.a7(m))
if(l==null)l=""
if(l.length!==0)u.E(0,l)}if(o.gD(o)<1000){x=5
break}case 4:r=q
x=3
break
case 5:k=A.G(u,u.$ti.c)
B.c.eL(k)
v=k
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$dnv,w)},
a1r(d){var x=0,w=A.l(y.l),v,u,t
var $async$a1r=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=$.bb().b
u===$&&A.f()
u=new C.djU(u)
case 3:switch(d){case"PRONTAS_STF":x=5
break
case"PRONTAS_STJ":x=6
break
case"INFORMATIVOS_STF":x=7
break
case"INFORMATIVOS_STJ":x=8
break
case"TESES_STF":x=9
break
case"TESES_STJ":x=10
break
default:x=4
break}break
case 5:case 6:t=J
x=11
return A.b(u.$5$campoEq$ordem$valorEq("jurisprudencia_prontas","titulo, ramo, assunto, query_url","tribunal","ramo",B.b.cR(d,"STF")?"STF":"STJ"),$async$a1r)
case 11:u=t.bC(f,new C.djR(),y.R)
u=A.G(u,u.$ti.i("as.E"))
v=u
x=1
break
case 7:case 8:t=J
x=12
return A.b(u.$4$ascendente$ordem(B.b.cR(d,"STF")?"informativos_stf":"informativos_stj","edicao, processo, tema, ramo_direito, destaque, inteiro_teor",!1,"edicao"),$async$a1r)
case 12:u=t.bC(f,new C.djS(),y.R)
u=A.G(u,u.$ti.i("as.E"))
v=u
x=1
break
case 9:case 10:t=J
x=13
return A.b(u.$6$ascendente$campoEq$ordem$valorEq("jurisprudencia_teses_edicoes","edicao, titulo, ramo, total_teses",!1,"tribunal","edicao",B.b.cR(d,"STF")?"STF":"STJ"),$async$a1r)
case 13:u=t.bC(f,new C.djT(),y.R)
u=A.G(u,u.$ti.i("as.E"))
v=u
x=1
break
case 4:v=A.a([],y.b)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a1r,w)},
dEe(d,e){var x,w=e.a
A:{if("PRONTAS_STF"===w){x=D.dMA
break A}if("PRONTAS_STJ"===w){x=D.dMB
break A}if("TESES_STF"===w){x=Z.asS
break A}if("TESES_STJ"===w){x=Z.asT
break A}x=B.b.S(w,"SUMULAS")
if(x){x=new C.aRU(e,"",null)
break A}x=new C.ake(e,"",null)
break A}x=A.bs(new C.djc(x),null,y.z)
A.ai(d,!1).aq(x)},
dTd(d){var x=y.d,w=A.G(new A.Y(D.a5L,new C.djg(),x),x.i("M.E"))
A.d6(B.w,null,new C.djh(w,d),null,d,!0,!0,!0,B.zd,null,!1,!1,y.H)},
dUI(d,e){var x=null,w=B.w.j(0.7),v=A.p(16),u=A.ab(B.f.j(0.12),1),t=A.p(16),s=A.al(d.e,d.Q,x,x,x,26),r=A.d(d.b,x,1,B.v,x,x,A0.mE,x,x,x),q=d.z,p=d.c,o=y.p
return A.q(x,A.au(!1,t,!0,new A.B(B.hF,A.K(A.a([new A.ac(48,48,s,x),B.S,A.Z(A.w(A.a([r,B.cd,A.d(q>0?""+q+" s\xfamulas \xb7 "+p:p,x,2,B.v,x,x,T.f3,x,x,x)],o),B.n,x,B.ak,B.e,0,B.i),1),B.Q,W.iQ],o),B.j,x,B.d,B.e,0,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,e,x,x,x,x,x,x,x),B.h,x,V.wH,new A.u(w,x,u,v,x,x,B.k),x,x,x,B.bY,x,x,x,x)},
esb(d){return A.d6(B.w,null,new C.dp8(d),null,d,!0,!0,!0,B.zd,null,!1,!1,y.H)},
egk(){return new C.PB(null)},
DA:function DA(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q},
bDV:function bDV(){},
rV:function rV(d,e,f){this.a=d
this.b=e
this.c=f},
mr:function mr(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.Q=n},
djU:function djU(d){this.a=d},
djR:function djR(){},
djS:function djS(){},
djT:function djT(){},
djc:function djc(d){this.a=d},
djg:function djg(){},
djh:function djh(d,e){this.a=d
this.b=e},
djf:function djf(d,e){this.a=d
this.b=e},
djd:function djd(d){this.a=d},
dje:function dje(d,e,f){this.a=d
this.b=e
this.c=f},
adG:function adG(d,e,f){this.c=d
this.d=e
this.a=f},
bTZ:function bTZ(){},
bU_:function bU_(d,e,f){this.a=d
this.b=e
this.c=f},
dp8:function dp8(d){this.a=d},
dp7:function dp7(d){this.a=d},
dp4:function dp4(d){this.a=d},
dp5:function dp5(d){this.a=d},
dp6:function dp6(d,e){this.a=d
this.b=e},
PB:function PB(d){this.a=d},
bI4:function bI4(d){this.a=d},
aLw:function aLw(d,e){this.c=d
this.a=e},
ciu:function ciu(d){this.a=d},
aRU:function aRU(d,e,f){this.c=d
this.d=e
this.a=f},
agq:function agq(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
agr:function agr(d,e,f,g){var _=this
_.d=d
_.e=$
_.f=e
_.r=null
_.w=f
_.x=g
_.y=0
_.z=!0
_.Q=!1
_.as=null
_.at=0
_.ay=_.ax=""
_.c=_.a=null},
ccM:function ccM(d){this.a=d},
cct:function cct(d,e){this.a=d
this.b=e},
ccE:function ccE(d){this.a=d},
ccF:function ccF(d,e){this.a=d
this.b=e},
ccG:function ccG(d,e){this.a=d
this.b=e},
ccB:function ccB(d){this.a=d},
ccC:function ccC(d,e){this.a=d
this.b=e},
ccD:function ccD(d,e){this.a=d
this.b=e},
ccA:function ccA(d){this.a=d},
ccs:function ccs(d){this.a=d},
ccr:function ccr(d){this.a=d},
ccl:function ccl(d,e){this.a=d
this.b=e},
cck:function cck(){},
ccm:function ccm(d){this.a=d},
ccn:function ccn(d,e){this.a=d
this.b=e},
cci:function cci(d){this.a=d},
ccj:function ccj(){},
cco:function cco(d,e,f){this.a=d
this.b=e
this.c=f},
ccg:function ccg(d,e){this.a=d
this.b=e},
cch:function cch(){},
ccp:function ccp(d,e){this.a=d
this.b=e},
cce:function cce(d){this.a=d},
ccf:function ccf(){},
ccq:function ccq(d,e,f){this.a=d
this.b=e
this.c=f},
ccc:function ccc(d,e){this.a=d
this.b=e},
ccd:function ccd(){},
ccI:function ccI(d){this.a=d},
ccJ:function ccJ(d){this.a=d},
ccH:function ccH(){},
ccK:function ccK(d){this.a=d},
ccL:function ccL(d){this.a=d},
ccv:function ccv(d){this.a=d},
ccw:function ccw(d){this.a=d},
ccu:function ccu(d,e){this.a=d
this.b=e},
ccz:function ccz(d,e){this.a=d
this.b=e},
ccx:function ccx(d,e){this.a=d
this.b=e},
ccy:function ccy(d){this.a=d},
ake:function ake(d,e,f){this.c=d
this.d=e
this.a=f},
aRf:function aRf(){var _=this
_.e=_.d=$
_.c=_.a=null},
cLg:function cLg(d){this.a=d},
cLf:function cLf(d,e){this.a=d
this.b=e},
cLh:function cLh(d){this.a=d},
cLc:function cLc(d){this.a=d},
cLb:function cLb(d){this.a=d},
cLd:function cLd(d){this.a=d},
cLe:function cLe(d){this.a=d},
cLa:function cLa(d,e){this.a=d
this.b=e},
cL9:function cL9(d){this.a=d},
abq:function abq(d,e){this.c=d
this.a=e},
bJg:function bJg(d){this.a=d}},D,V,A0,W,E,A1,A2,G,A3,A4,X,A5,A6,H,A7,A8,A9,Aa,Y,Ab,Ac,Ad,Ae,Af,Ag,O,Ah,Ai,Aj,Ak,Al,Am,An,Ao,Z,I,Ap,Aq
J=c[1]
A=c[0]
B=c[2]
P=c[240]
K=c[227]
Q=c[254]
R=c[280]
S=c[272]
A_=c[78]
L=c[699]
M=c[649]
T=c[479]
F=c[705]
U=c[488]
N=c[366]
C=a.updateHolder(c[8],C)
D=c[694]
V=c[277]
A0=c[370]
W=c[568]
E=c[707]
A1=c[191]
A2=c[185]
G=c[233]
A3=c[183]
A4=c[172]
X=c[473]
A5=c[696]
A6=c[697]
H=c[342]
A7=c[698]
A8=c[706]
A9=c[237]
Aa=c[364]
Y=c[197]
Ab=c[446]
Ac=c[702]
Ad=c[540]
Ae=c[282]
Af=c[700]
Ag=c[125]
O=c[695]
Ah=c[361]
Ai=c[242]
Aj=c[703]
Ak=c[704]
Al=c[670]
Am=c[463]
An=c[701]
Ao=c[124]
Z=c[708]
I=c[458]
Ap=c[590]
Aq=c[313]
C.DA.prototype={
gnC(){var x,w=this
switch(w.b){case"vinculante":x=w.c
x=B.b.u("S\xfamula Vinculante "+A.n(x==null?"":x))
break
case"proposta_vinculante":x=w.d
x=B.b.u("PSV "+A.n(x==null?"":x)+", proposta aprovada")
break
default:x=w.c
x=B.b.u("S\xfamula "+A.n(x==null?"":x)+" do "+w.a)
break}return x}}
C.rV.prototype={}
C.mr.prototype={}
C.adG.prototype={
A(d){var x,w,v,u=null,t=A.af(d,B.Z,y.w).w.a.a>=1024?56:16,s=A.a([],y.p)
for(x=B.c.gR(D.a5L),w=new A.jn(x,new C.bTZ());w.q();){v=x.gC(0)
s.push(C.dUI(v,new C.bU_(this,v,d)))}return A.bv(!0,u,s,this.c,u,new A.O(t,12,t,32),u,u,B.C,!1)}}
C.PB.prototype={
A(d){var x=null
return A.bP(P.fJ(A.a([A.aW(x,x,x,x,D.a1L,x,x,new C.bI4(d),x,x,x,"Mais cole\xe7\xf5es",x)],y.p),B.R,x,x,x,x,D.a1C,x,x,x,D.ecC,64),B.R,D.faj,x,x,x)}}
C.aLw.prototype={
A(d){var x=null,w=A.af(d,B.Z,y.w).w,v=A.Fl(d),u=this.c,t=u.Q,s=y.O,r=y.p
return A.q(x,new A.aO(B.U,x,B.a1,B.r,A.a([A.cW(0,new Ag.a3U(u.y,w.a.a>=1024,x),x),A.cW(0,new A.cM(new A.u(x,x,x,x,x,new A.b1(B.ac,B.aP,B.T,A.a([A.aJ(t,B.B,0.62).j(0.94),A.aJ(t,B.B,0.42).j(0.74),t.j(0.3)],s),x,x),B.k),B.aS,x,x),x),A.bj(0,new A.cM(new A.u(x,x,x,x,x,new A.b1(B.aW,B.b8,B.T,A.a([t.j(0),t.j(0.88)],s),x,x),B.k),B.aS,x,x),120,x,0,0,x,x),A.cj(!1,new A.B(O.ZZ,A.w(A.a([A.K(A.a([A.aW(x,x,x,x,Aq.im,x,x,new C.ciu(d),x,x,x,"Voltar",x)],r),B.j,x,B.d,B.e,0,x,x),B.bB,new A.ac(260,x,A.w(A.a([A.d(u.x.toUpperCase(),x,x,x,x,x,O.aui,x,x,x),B.al,A.d(u.w.toUpperCase(),x,x,x,x,x,A.ad(x,x,B.f.j(0.9),x,x,x,x,x,x,x,x,14,x,x,B.a_,x,1.25,!0,x,0.6,x,x,x,x,x,x),x,x,x),B.al,A.d(""+u.z+" s\xfamulas \xb7 "+u.c,x,2,B.v,x,x,A.ad(x,x,B.f.j(0.8),x,x,x,x,x,x,x,x,11,x,x,x,x,1.3,!0,x,x,x,x,x,x,x,x),x,x,x)],r),B.n,x,B.d,B.e,0,B.i),x)],r),B.n,x,B.d,B.e,0,B.i),x),B.W,!0)],r),x),B.V,x,x,Am.wK,x,v,x,x,x,x,x,x)}}
C.aRU.prototype={
A(d){var x=null,w=this.c
return A.bP(x,B.R,new C.agq(w,this.d,new C.aLw(w,x),x),x,x,x)}}
C.agq.prototype={
M(){var x=null
return new C.agr(new A.eF(0,!0,x,x,x,A.a([],y.F),$.aF()),A.kf(!0,x,!0,!0,x,x,!1),A.a([],y.X),A.a([],y.s))}}
C.agr.prototype={
gAX(){var x,w=this.e
if(w===$){x=this.a.d
w=this.e=new A.cR(new A.en(x,B.dJ,B.cs),$.aF())}return w},
gaz2(){return B.b.u(this.gAX().a.a).length!==0||this.ax.length!==0||this.ay.length!==0},
a0(){var x=this
x.a6()
x.d.af(0,new C.ccM(x))
x.oZ()
x.Yy()},
p(){var x=this,w=x.r
if(w!=null)w.T(0)
x.d.p()
w=x.gAX()
w.a5$=$.aF()
w.a_$=0
x.f.p()
x.a7()},
Yy(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$Yy=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(C.dnv(t.a.c),$async$Yy)
case 6:s=e
if(t.c!=null)t.l(new C.cct(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Yy,w)},
oZ(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$oZ=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=++s.at
s.l(new C.ccE(s))
u=4
p=s.a.c
o=s.gAX().a.a
n=s.ax
x=7
return A.b(C.anN(o,p,0,s.ay,n,"",""),$async$oZ)
case 7:r=e
if(s.c==null||!J.z(l,s.at)){x=1
break}s.l(new C.ccF(s,r))
u=2
x=6
break
case 4:u=3
k=t.pop()
q=A.a1(k)
if(s.c==null||!J.z(l,s.at)){x=1
break}s.l(new C.ccG(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$oZ,w)},
PE(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$PE=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.z||s.Q||J.at(s.w)>=s.y||s.as!=null){x=1
break}r=s.at
s.l(new C.ccB(s))
u=4
o=s.a.c
n=J.at(s.w)
m=s.gAX().a.a
l=s.ax
x=7
return A.b(C.anN(m,o,n,s.ay,l,"",""),$async$PE)
case 7:q=e
if(s.c==null||!J.z(r,s.at)){x=1
break}s.l(new C.ccC(s,q))
u=2
x=6
break
case 4:u=3
j=t.pop()
p=A.a1(j)
if(s.c==null||!J.z(r,s.at)){x=1
break}s.l(new C.ccD(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$PE,w)},
aCa(){var x=this
x.gAX().cA(0,B.ch)
x.l(new C.ccA(x))
x.oZ()},
b6d(){var x=this.c
x.toString
A.d6(B.w,null,new C.ccs(this),null,x,!0,!0,!0,B.zd,null,!1,!1,y.H)},
A(d){var x,w,v,u=this,t=null,s="Buscar n\xfamero, tema, ramo ou artigo",r=A.af(d,B.Z,y.w).w.a.a>=1024?56:16,q=u.ax.length!==0||u.ay.length!==0,p=u.d,o=y.p,n=A.a([],o)
n.push(new G.di(u.a.e,t))
x=u.gAX()
w=A.ad(t,t,B.f.j(0.5),t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t)
v=x.a.a.length===0?t:A.aW(t,t,t,t,A5.Dw,t,t,new C.ccI(u),t,t,t,"Limpar busca",t)
v=A.Z(A.cU(t,B.u,!1,t,!0,B.r,t,A.cX(),x,t,t,t,t,t,2,A.ef(t,new A.cd(4,A.p(999),B.z),t,t,t,t,t,t,!0,t,t,t,t,t,t,B.w,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,w,s,t,t,t,t,t,t,t,t,t,t,!0,!0,!1,t,X.uM,t,t,t,t,t,t,v,t,t,t,t,t,t),B.E,!0,t,t,!0,t,!1,u.f,B.aL,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new C.ccJ(u),t,new C.ccK(u),t,!1,t,t,!1,t,!0,t,B.aq,t,t,t,t,t,t,t,t,t,t,t,B.bD,!0,B.ah,t,B.aU,t,B.w1,t,t),1)
x=q?B.ap.j(0.28):B.w
w=A.ab(q?B.ap:B.a2,1)
n.push(new G.di(new A.B(new A.O(r,14,r,10),A.K(A.a([v,B.Q,A.bB(t,!0,t,A.au(!1,t,!0,A.q(t,A.al(A6.MN,q?H.ft:B.f,t,t,t,22),B.h,t,t,new A.u(x,t,w,t,t,t,B.ad),t,48,t,t,t,t,t,48),B.au,!0,t,t,t,t,t,t,t,t,t,t,t,u.gb6c(),t,t,t,t,t,t,t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,"Filtros de situa\xe7\xe3o e ramo",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.aa,t)],o),B.j,t,B.d,B.e,0,t,t),t),t))
if(u.z)x="Carregando s\xfamulas..."
else{x=u.y
w=x===1?"s\xfamula":"s\xfamulas"
w=""+x+" "+w
x=w}x=A.a([A.Z(A.d(x,t,t,t,t,t,A7.aul,t,t,t),1)],o)
if(u.gaz2())x.push(A.dx(D.eg3,t,t,t,u.gbve(),t,t))
n.push(new G.di(new A.B(new A.O(r,4,r,8),A.K(x,B.j,t,B.d,B.e,0,t,t),t),t))
n.push(u.bhr(r))
n=A2.X4(G.nW(t,B.r,p,B.E,B.bM,B.fV,t,!1,t,t,B.C,n),t,u.gaff())
x=u.a.c.Q
return new A.aO(B.U,t,B.a1,B.r,A.a([n,A3.FL("sumulas-vade",x,320,new C.ccL(u),t,s,p),A4.a3y(D.f6V,x,24,p)],o),t)},
a_R(d,e,f){var x=null,w=A.d(d,x,x,x,x,x,x,x,x,x)
return new A.B(Aa.ic,A9.jw(x,B.w,x,w,x,A.ad(x,x,e?L.Xe:B.f,x,x,x,x,x,x,x,x,13,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),new C.ccv(f),e,H.ft,new A.bh(A.p(999),B.z),!1,B.bh),x)},
bhr(d){var x,w,v,u=this,t=null
if(u.z){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.ao(18,18)
x.push(A.q(t,t,B.h,t,t,new A.u(B.w,t,t,new A.az(v,v,v,v),t,t,B.k),t,84,t,B.bY,t,t,t,t))}return new A.iT(new A.O(d,0,d,0),new A.qq(A.aAW(x,!0,!0,!0),t),t)}if(u.as!=null&&J.bD(u.w))return Y.Ij(A.aZ(new A.B(I.hG,A.w(A.a([D.bsm,B.y,D.ejx,B.N,D.egn,B.L,A.cr(B.cV,t,u.gaff(),t)],y.p),B.j,t,B.d,B.J,0,B.i),t),t,t,t),!1)
if(J.bD(u.w))return D.dK1
x=J.at(u.w)
v=J.at(u.w)<u.y||u.as!=null?1:0
return new A.iT(new A.O(d,0,d,70),new A.qq(new A.oj(new C.ccw(u),x+v,!0,!0,!0,0,A.wo(),t),t),t)},
bet(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=d.r,k=C.dTM(l),j=d.c
if(j==null)j=d.d
x=j==null?"PSV":A.n(j)
switch(d.b){case"vinculante":w="VINC"
break
case"proposta_vinculante":w="PSV"
break
default:w=d.a
break}v=d.gnC()
u=C.dxm(l)
t=B.w.j(0.7)
s=A.p(16)
r=A.ab(B.f.j(0.12),1)
q=A.p(16)
p=A.p(12)
o=y.p
p=A.q(m,A.w(A.a([A.dF(B.x,new A.B(Af.uh,A.d(x,m,1,m,m,m,D.e35,m,m,m),m),B.h,B.b4),B.aK,A.d(w,m,1,m,m,m,A.ad(m,m,B.f.j(0.85),m,m,m,m,m,m,m,m,8,m,m,B.F,m,1,!0,m,1.2,m,m,m,m,m,m),m,m,m)],o),B.j,m,B.ak,B.e,0,B.i),B.h,m,m,new A.u(m,m,m,p,m,D.bVs,B.k),m,48,m,m,m,m,m,48)
w=A.Ak(B.cf,m,m,2,B.v,m,m,!0,m,A.bu(A.a([A.bu(m,m,m,m,m,m,m,m,m,Ah.fU,d.gnC()),O.RV,A.bu(m,m,m,m,m,m,m,m,m,m,d.f)],y.k),m,m,m,m,m,m,m,m,D.dV9,m),B.ah,m,m,B.b2,B.bO)
l=A.a([C.dxm(l)],y.s)
n=d.as
if(n.length!==0)l.push(n)
n=d.at
if(n.length!==0)l.push(B.c.gP(n))
return A.bB(m,!0,m,A.q(m,A.au(!1,q,!0,new A.B(B.hF,A.K(A.a([p,B.S,A.Z(A.w(A.a([w,B.af,A.d(B.c.a3(l," \xb7 "),m,1,B.v,m,m,A.ad(m,m,k,m,m,m,m,m,m,m,m,11.5,m,m,B.F,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),B.n,m,B.ak,B.e,0,B.i),1),B.Q,W.iQ],o),B.j,m,B.d,B.e,0,m,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.ccu(this,d),m,m,m,m,m,m,m),B.h,m,V.wH,new A.u(t,m,r,s,m,m,B.k),m,m,m,B.bY,m,m,m,m),!1,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,v+", "+u,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.aa,m)},
afg(d,e){var x=null,w=e.j(0.14),v=A.p(999)
return A.q(x,A.d(d,x,x,x,x,x,A.ad(x,x,e,x,x,x,x,x,x,x,x,11,x,x,B.F,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.u(w,x,x,v,x,x,B.k),x,x,x,x,U.hi,x,x,x)},
biK(d){var x=this.c
x.toString
A.d6(B.w,null,new C.ccz(this,d),null,x,!0,!0,!0,B.pj,null,!1,!1,y.H)},
a00(d,e){var x=null
return new A.B(B.eT,A.w(A.a([A.d(d.toUpperCase(),x,x,x,x,x,D.auN,x,x,x),B.af,K.jU(e,x,x,A.ad(x,x,B.f.j(0.82),x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),x)],y.p),B.n,x,B.d,B.e,0,B.i),x)}}
C.ake.prototype={
M(){return new C.aRf()}}
C.aRf.prototype={
A(d){var x,w=this,v=null,u=P.fJ(v,B.R,v,v,v,v,D.a1C,v,v,v,A.d(w.a.c.b,v,1,B.v,v,v,An.av9,v,v,v),64),t=A.ad(v,v,B.f.j(0.5),v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v)
t=A.cU(v,B.u,!1,v,!0,B.r,v,A.cX(),v,v,v,v,v,v,2,A.ef(v,new A.cd(4,A.p(999),B.z),v,v,v,v,v,v,!0,v,v,v,v,v,v,B.w,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,t,"Buscar nesta cole\xe7\xe3o",v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,X.uM,v,v,v,v,v,v,v,v,v,v,v,v,v),B.E,!0,v,v,!0,v,!1,v,B.aL,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,new C.cLg(w),v,v,v,!1,v,v,!1,v,!0,v,B.aq,v,v,v,v,v,v,v,v,v,v,v,B.bD,!0,B.ah,v,B.aU,v,v,v,v)
x=w.d
if(x===$)x=w.d=C.a1r(w.a.c.a)
return A.bP(u,B.R,A.w(A.a([new A.B(D.b3D,t,v),A.Z(A.v5(new C.cLh(w),x,y.l),1)],y.p),B.j,v,B.d,B.e,0,B.i),v,v,v)}}
C.abq.prototype={
A(d){return new A.cE("Pesquisas prontas "+this.c,Ao.dH6(),new C.bJg(this),null)}}
var z=a.updateTypes(["rV(U<c,@>)","A(mr)","a9<~>()","~()","~(mr)","m(E,fP<L<rV>>)","A(rV)","Jm()","c(P?)","DA(U<c,@>)"])
C.bDV.prototype={
$1(d){return d.length!==0},
$S:1}
C.djU.prototype={
aV7(d,e,f,g,h,i){var x=0,w=A.l(y.D),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$6$ascendente$campoEq$ordem$valorEq=A.h(function(j,a0){if(j===1)return A.i(a0,w)
for(;;)switch(x){case 0:l=A.a([],y.t)
t=y.P,s=g!=null,r=u.a,q=i!=null,p=0
case 3:o=r.a1(d).aI(0,e)
n=p+100
k=J
x=6
return A.b((s&&q?o.ac(g,i):o).cf(0,h,f).mC(p,n-1).aJ(0,B.eo),$async$$6$ascendente$campoEq$ordem$valorEq)
case 6:m=k.dp(a0,t)
B.c.v(l,m)
if(m.gD(m)<100){x=5
break}case 4:p=n
x=3
break
case 5:v=l
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$$6$ascendente$campoEq$ordem$valorEq,w)},
$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i){return this.aV7(d,e,f,g,h,i)},
$5$campoEq$ordem$valorEq(d,e,f,g,h){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,!0,f,g,h)},
$4$ascendente$ordem(d,e,f,g){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,f,null,g,null)},
$S:1444}
C.djR.prototype={
$1(d){var x=J.R(d),w=C.jK(x.h(d,"titulo")),v=C.jK(x.h(d,"assunto")).length===0?C.jK(x.h(d,"ramo")):C.jK(x.h(d,"assunto"))
return new C.rV(w,v,C.jK(x.h(d,"ramo")))},
$S:z+0}
C.djS.prototype={
$1(d){var x="destaque",w=J.R(d),v=C.jK(w.h(d,"tema")).length===0?"Informativo "+A.n(w.h(d,"edicao")):C.jK(w.h(d,"tema")),u=C.jK(w.h(d,x)).length===0?C.jK(w.h(d,"inteiro_teor")):C.jK(w.h(d,x))
return new C.rV(v,u,"Edi\xe7\xe3o "+A.n(w.h(d,"edicao"))+" \xb7 "+C.jK(w.h(d,"ramo_direito")))},
$S:z+0}
C.djT.prototype={
$1(d){var x=J.R(d),w=A.n(x.h(d,"edicao")),v=C.jK(x.h(d,"titulo")),u=x.h(d,"total_teses")
return new C.rV("Edi\xe7\xe3o "+w+", "+v,A.n(u==null?0:u)+" teses consolidadas nesta edi\xe7\xe3o.",C.jK(x.h(d,"ramo")))},
$S:z+0}
C.djc.prototype={
$1(d){return this.a},
$S:20}
C.djg.prototype={
$1(d){return!B.b.S(d.a,"SUMULAS")},
$S:z+1}
C.djh.prototype={
$1(d){return A.Ce(new C.djf(this.a,this.b),!1,0.82,null,0.96,0.25)},
$S:101}
C.djf.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=y.p
r=A.a([A.aZ(A.q(s,s,B.h,s,s,new A.u(B.f.j(0.35),s,s,A.p(999),s,s,B.k),s,5,s,s,s,s,s,44),s,s,s),B.L,A.K(A.a([D.a1G,B.ai,D.b5J,A.aW(s,s,s,s,N.eM,s,s,new C.djd(d),s,s,s,"Fechar",s)],r),B.j,s,B.d,B.e,0,s,s),B.y],r)
for(x=this.a,w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u]
r.push(C.dUI(t,new C.dje(d,v,t)))}return A.bv(!0,s,r,e,s,B.nf,s,s,B.C,!1)},
$S:355}
C.djd.prototype={
$0(){return A.ai(this.a,!1).c5()},
$S:0}
C.dje.prototype={
$0(){A.ai(this.a,!1).c5()
C.dEe(this.b,this.c)},
$S:0}
C.bTZ.prototype={
$1(d){return B.b.S(d.a,"SUMULAS")},
$S:z+1}
C.bU_.prototype={
$0(){var x=this.a.d,w=this.b
return x!=null?x.$1(w):C.dEe(this.c,w)},
$S:0}
C.dp8.prototype={
$1(d){return A.Ce(new C.dp7(this.a),!1,0.72,null,0.96,0.5)},
$S:101}
C.dp7.prototype={
$2(d,e){var x=null,w=y.p
return A.cj(!0,A.w(A.a([B.y,A.aZ(A.q(x,x,B.h,x,x,new A.u(B.f.j(0.35),x,x,A.p(999),x,x,B.k),x,5,x,x,x,x,x,44),x,x,x),new A.B(D.b1E,A.K(A.a([D.a1G,B.ai,D.b5d,A.aW(x,x,x,x,D.a1L,x,x,new C.dp4(d),x,x,x,"Mais cole\xe7\xf5es",x),A.aW(x,x,x,x,N.eM,x,x,new C.dp5(d),x,x,x,"Fechar",x)],w),B.j,x,B.d,B.e,0,x,x),x),A.Z(new C.adG(e,new C.dp6(d,this.a),x),1)],w),B.j,x,B.d,B.e,0,B.i),B.W,!1)},
$S:1445}
C.dp4.prototype={
$0(){return C.dTd(this.a)},
$S:0}
C.dp5.prototype={
$0(){return A.ai(this.a,!1).c5()},
$S:0}
C.dp6.prototype={
$1(d){A.ai(this.a,!1).c5()
C.dEe(this.b,d)},
$S:z+4}
C.bI4.prototype={
$0(){return C.dTd(this.a)},
$S:0}
C.ciu.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
C.ccM.prototype={
$0(){var x=this.a,w=B.c.gd2(x.d.f)
if(Math.max(w.gjL()-w.geA(),0)<700)x.PE()},
$S:0}
C.cct.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.ccE.prototype={
$0(){var x=this.a
x.z=!0
x.as=null},
$S:0}
C.ccF.prototype={
$0(){var x=this.a,w=this.b
x.w=w.a
x.y=w.b
x.z=!1},
$S:0}
C.ccG.prototype={
$0(){var x=this.a
x.as=this.b
x.z=!1},
$S:0}
C.ccB.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.ccC.prototype={
$0(){var x=this.a,w=A.G(x.w,y._),v=w
w=this.b
J.ev(v,w.a)
x.w=v
x.y=w.b
x.Q=!1},
$S:0}
C.ccD.prototype={
$0(){var x=this.a
x.as=this.b
x.Q=!1},
$S:0}
C.ccA.prototype={
$0(){var x=this.a
x.ay=x.ax=""},
$S:0}
C.ccs.prototype={
$1(d){return new A.jV(new C.ccr(this.a),null)},
$S:84}
C.ccr.prototype={
$2(d,e){var x,w,v,u,t=null,s=A.aZ(A.q(t,t,B.h,t,t,new A.u(B.f.j(0.35),t,t,A.p(999),t,t,B.k),t,5,t,t,t,t,t,44),t,t,t),r=y.p,q=A.a([D.b5G],r),p=this.a
if(p.gaz2())q.push(A.dx(D.e8f,t,t,t,new C.ccl(p,e),t,t))
q.push(A.aW(t,t,t,t,N.eM,t,t,new C.ccm(d),t,t,t,"Fechar",t))
q=A.K(q,B.j,t,B.d,B.e,0,t,t)
x=A.a([p.a_R("Todas",p.ax.length===0,new C.ccn(p,e))],r)
for(w=0;w<6;++w){v=D.c5O[w]
x.push(p.a_R(C.dxm(v),p.ax===v,new C.cco(p,v,e)))}s=A.a([s,B.L,q,B.N,D.eiT,B.Y,A.cs(B.aA,x,B.aM,t,8,8)],r)
if(J.ct(p.x)){q=A.a([p.a_R("Todos",p.ay.length===0,new C.ccp(p,e))],r)
for(x=J.aj(p.x);x.q();){u=x.gC(x)
q.push(p.a_R(u,p.ay===u,new C.ccq(p,u,e)))}B.c.v(s,A.a([B.aG,D.ehG,B.Y,A.cs(B.aA,q,B.aM,t,8,8)],r))}return A.cj(!0,A.dE(A.w(s,B.n,t,B.d,B.e,0,B.i),t,B.E,t,B.nf,t,t,!1,B.C),B.W,!0)},
$S:174}
C.ccl.prototype={
$0(){this.a.aCa()
this.b.$1(new C.cck())},
$S:0}
C.cck.prototype={
$0(){},
$S:0}
C.ccm.prototype={
$0(){return A.ai(this.a,!1).c5()},
$S:0}
C.ccn.prototype={
$0(){var x=this.a
x.l(new C.cci(x))
this.b.$1(new C.ccj())
x.oZ()},
$S:0}
C.cci.prototype={
$0(){return this.a.ax=""},
$S:0}
C.ccj.prototype={
$0(){},
$S:0}
C.cco.prototype={
$0(){var x=this.a
x.l(new C.ccg(x,this.b))
this.c.$1(new C.cch())
x.oZ()},
$S:0}
C.ccg.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.cch.prototype={
$0(){},
$S:0}
C.ccp.prototype={
$0(){var x=this.a
x.l(new C.cce(x))
this.b.$1(new C.ccf())
x.oZ()},
$S:0}
C.cce.prototype={
$0(){return this.a.ay=""},
$S:0}
C.ccf.prototype={
$0(){},
$S:0}
C.ccq.prototype={
$0(){var x=this.a
x.l(new C.ccc(x,this.b))
this.c.$1(new C.ccd())
x.oZ()},
$S:0}
C.ccc.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.ccd.prototype={
$0(){},
$S:0}
C.ccI.prototype={
$0(){var x=this.a
x.gAX().cA(0,B.ch)
x.oZ()},
$S:0}
C.ccJ.prototype={
$1(d){var x,w=this.a
w.l(new C.ccH())
x=w.r
if(x!=null)x.T(0)
w.r=A.cw(B.jq,w.gaff())},
$S:2}
C.ccH.prototype={
$0(){},
$S:0}
C.ccK.prototype={
$1(d){return this.a.oZ()},
$S:2}
C.ccL.prototype={
$0(){var x=this.a
return A1.yH(x.d,x.f)},
$S:0}
C.ccv.prototype={
$1(d){return this.a.$0()},
$S:6}
C.ccw.prototype={
$2(d,e){var x=null,w=this.a
if(e===J.at(w.w))return new A.B(B.oz,A.aZ(w.as!=null?A.cr(D.ehh,x,w.gbwT(),x):Ac.B8,x,x,x),x)
return w.bet(J.x(w.w,e))},
$S:24}
C.ccu.prototype={
$0(){return this.a.biK(this.b)},
$S:0}
C.ccz.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.af(d,B.Z,y.w).w,p=A.aZ(A.q(r,r,B.h,r,r,new A.u(B.f.j(0.35),r,r,A.p(999),r,r,B.k),r,5,r,r,r,r,r,44),r,r,r),o=this.a,n=this.b,m=n.r,l=y.p
m=A.a([o.afg(n.a,H.ft),o.afg(C.dxm(m),C.dTM(m))],l)
x=n.as
if(x.length!==0)m.push(o.afg(x,B.be))
p=A.a([p,S.bH,A.cs(B.aA,m,B.aM,r,6,6),B.y,A.d(n.gnC(),r,r,r,r,r,D.dVc,r,r,r)],l)
m=n.e
if(m.length!==0)B.c.v(p,A.a([B.al,A.d(m,r,r,r,r,r,D.dVA,r,r,r)],l))
p.push(S.bH)
p.push(K.jU(n.f,r,r,A.ad(r,r,B.f.j(0.92),r,r,r,r,r,r,r,r,16,r,r,B.a9,r,1.65,!0,r,r,r,r,r,r,r,r),r))
m=n.at
if(m.length!==0){x=A.a([],l)
for(w=m.length,v=0;v<m.length;m.length===w||(0,A.J)(m),++v){u=m[v]
t=B.br.j(0.14)
s=new A.ao(999,999)
x.push(A.q(r,A.d(u,r,r,r,r,r,new A.o(!0,B.br,r,r,r,r,11,B.F,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r),B.h,r,r,new A.u(t,r,r,new A.az(s,s,s,s),r,r,B.k),r,r,r,r,U.hi,r,r,r))}B.c.v(p,A.a([R.cT,D.eiF,B.N,A.cs(B.aA,x,B.aM,r,6,6)],l))}p.push(R.cT)
m=n.w
if(m.length!==0)p.push(o.a00("Situa\xe7\xe3o e observa\xe7\xe3o",m))
m=n.Q
if(m.length!==0)p.push(o.a00("\xd3rg\xe3o",m))
m=n.x
if(m.length!==0)p.push(o.a00("Publica\xe7\xe3o",m))
m=n.y
if(m.length!==0)p.push(o.a00("Refer\xeancia",m))
p.push(B.y)
o=A.a([Ai.d3(Aj.Ng,r,Ak.avq,new C.ccx(n,d),r)],l)
if(n.z.length!==0)o.push(A.f7(Al.Dx,r,D.e5R,new C.ccy(n),r))
p.push(A.cs(B.aA,o,B.aM,r,10,10))
return A.cj(!0,new A.ac(r,q.a.b*0.86,A.bv(!0,r,p,r,r,D.b3x,r,r,B.C,!1),r),B.W,!0)},
$S:39}
C.ccx.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.no(new A.m7(u.gnC()+"\n\n"+u.f)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.X(y.q).f.ap(D.dL9)
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:4}
C.ccy.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=A.jY(v.a.z)
x=u!=null?2:3
break
case 2:x=4
return A.b(A.i0(u,B.dU,null),$async$$0)
case 4:case 3:return A.j(null,w)}})
return A.k($async$$0,w)},
$S:4}
C.cLg.prototype={
$1(d){var x=this.a
return x.l(new C.cLf(x,d))},
$S:2}
C.cLf.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cLh.prototype={
$2(d,e){var x,w,v,u,t,s=null
if(e.a===B.u1){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.ao(18,18)
x.push(A.q(s,s,B.h,s,s,new A.u(B.w,s,s,new A.az(v,v,v,v),s,s,B.k),s,96,s,Q.bp,s,s,s,s))}return A.bv(!0,s,x,s,s,B.kP,s,s,B.C,!1)}if(e.c!=null)return A.aZ(new A.B(I.hG,A.w(A.a([D.ebY,B.ag,A.cr(B.cV,s,new C.cLc(this.a),s)],y.p),B.j,s,B.d,B.J,0,B.i),s),s,s,s)
x=this.a
u=x.e
x=B.b.u(u===$?x.e=x.a.d:u)
v=e.b
if(v==null)v=A.a([],y.b)
x=J.cm(v,new C.cLd(x.toLowerCase()))
t=A.G(x,x.$ti.i("M.E"))
x=t.length
if(x===0)return D.aNR
return A.lG(!0,s,s,new C.cLe(t),x,s,s,s,D.b3m,s,s,B.C,!1)},
$S:z+5}
C.cLc.prototype={
$0(){var x=this.a
return x.l(new C.cLb(x))},
$S:0}
C.cLb.prototype={
$0(){var x=this.a
return x.d=C.a1r(x.a.c.a)},
$S:0}
C.cLd.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.a.toLowerCase(),x)||B.b.k(d.b.toLowerCase(),x)||B.b.k(d.c.toLowerCase(),x)},
$S:z+6}
C.cLe.prototype={
$2(d,e){var x=null,w=this.a[e],v=A.p(18),u=A.p(18),t=A.ab(B.a2,1),s=y.p,r=A.a([A.d(w.a,x,x,x,x,x,F.nM,x,x,x)],s),q=w.c
if(q.length!==0)B.c.v(r,A.a([B.af,A.d(q,x,x,x,x,x,D.dXM,x,x,x)],s))
r.push(B.N)
r.push(A.d(w.b,x,3,B.v,x,x,A.ad(x,x,B.f.j(0.65),x,x,x,x,x,x,x,x,13.5,x,x,B.a9,x,1.5,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.au(!1,v,!0,A.q(x,A.w(r,B.n,x,B.d,B.e,0,B.i),B.h,x,x,new A.u(B.w,x,t,u,x,x,B.k),x,x,x,Q.bp,B.ea,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.cLa(d,w),x,x,x,x,x,x,x)},
$S:280}
C.cLa.prototype={
$0(){return A.d6(B.w,null,new C.cL9(this.b),null,this.a,!0,!0,!0,B.pj,null,!1,!1,y.H)},
$S:0}
C.cL9.prototype={
$1(d){var x=null,w=this.a
return new A.ac(x,A.af(d,B.Z,y.w).w.a.b*0.82,A.bv(!0,x,A.a([A.d(w.c,x,x,x,x,x,D.auN,x,x,x),B.N,A.d(w.a,x,x,x,x,x,B.A_,x,x,x),B.L,K.jU(w.b,x,x,A.ad(x,x,B.f.j(0.88),x,x,x,x,x,x,x,x,15.5,x,x,B.a9,x,1.65,!0,x,x,x,x,x,x,x,x),x)],y.p),x,x,A8.a_e,x,x,B.C,!1),x)},
$S:132}
C.bJg.prototype={
$0(){A.co("jurisprudencia_profunda")
return A_.egL(this.a.c)},
$S:z+7};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"ex8","jK",8)
x(C,"ex7","efl",9)
var v
w(v=C.agr.prototype,"gaff","oZ",2)
w(v,"gbwT","PE",2)
w(v,"gbve","aCa",3)
w(v,"gb6c","b6d",3)})();(function inheritance(){var x=a.inheritMany
x(A.P,[C.DA,C.rV,C.mr])
x(A.bV,[C.bDV,C.djU,C.djR,C.djS,C.djT,C.djc,C.djg,C.djh,C.bTZ,C.dp8,C.dp6,C.ccs,C.ccJ,C.ccK,C.ccv,C.ccz,C.cLg,C.cLd,C.cL9])
x(A.cG,[C.djf,C.dp7,C.ccr,C.ccw,C.cLh,C.cLe])
x(A.cg,[C.djd,C.dje,C.bU_,C.dp4,C.dp5,C.bI4,C.ciu,C.ccM,C.cct,C.ccE,C.ccF,C.ccG,C.ccB,C.ccC,C.ccD,C.ccA,C.ccl,C.cck,C.ccm,C.ccn,C.cci,C.ccj,C.cco,C.ccg,C.cch,C.ccp,C.cce,C.ccf,C.ccq,C.ccc,C.ccd,C.ccI,C.ccH,C.ccL,C.ccu,C.ccx,C.ccy,C.cLf,C.cLc,C.cLb,C.cLa,C.bJg])
x(A.a2,[C.adG,C.PB,C.aLw,C.aRU,C.abq])
x(A.X,[C.agq,C.ake])
x(A.a6,[C.agr,C.aRf])})()
A.bH(b.typeUniverse,JSON.parse('{"agq":{"X":[],"m":[]},"ake":{"X":[],"m":[]},"adG":{"a2":[],"m":[]},"PB":{"a2":[],"m":[]},"aLw":{"a2":[],"m":[]},"aRU":{"a2":[],"m":[]},"agr":{"a6":["agq"]},"aRf":{"a6":["ake"]},"abq":{"a2":[],"m":[]}}'))
var y=(function rtii(){var x=A.H
return{O:x("r<C>"),k:x("r<fH>"),t:x("r<U<c,@>>"),F:x("r<fY>"),s:x("r<c>"),X:x("r<DA>"),p:x("r<m>"),b:x("r<rV>"),D:x("L<U<c,@>>"),a:x("L<c>"),l:x("L<rV>"),j:x("L<@>"),P:x("U<c,@>"),w:x("d7"),h:x("+itens,total(L<DA>,t)"),N:x("c"),_:x("DA"),d:x("Y<mr>"),R:x("rV"),q:x("f5"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.e8O=new A.D("Nenhum item retornou da base agora nesta cole\xe7\xe3o.",null,B.bK,B.K,null,null,null,null,null,null,null)
D.daL=new A.B(I.hG,D.e8O,null)
D.aNR=new A.cP(B.x,null,null,D.daL,null)
D.b1E=new A.O(16,10,8,0)
D.b3m=new A.O(24,0,24,60)
D.b3x=new A.O(24,18,24,40)
D.b3D=new A.O(24,8,24,14)
D.e9Z=new A.D("S\xfamulas",null,M.rQ,null,null,null,null,null,null,null,null)
D.eda=new A.D("Vinculantes, STF, STJ, TST, TSE e STM",null,T.f3,null,null,null,B.v,null,1,null,null)
D.cd3=x([D.e9Z,D.eda],y.p)
D.aVW=new A.e8(B.C,B.d,B.e,B.n,null,B.i,null,0,D.cd3,null)
D.b5d=new A.aN(1,B.P,D.aVW,null)
D.e8T=new A.D("Filtros",null,M.rQ,null,null,null,null,null,null,null,null)
D.b5G=new A.aN(1,B.P,D.e8T,null)
D.e7n=new A.D("Mais cole\xe7\xf5es",null,M.rQ,null,null,null,null,null,null,null,null)
D.b5J=new A.aN(1,B.P,D.e7n,null)
D.a1C=new A.hH(24,null,null,null,null,B.f,null,null,null)
D.a1G=new A.a3(B.ct,24,B.ap,null,null,null)
D.a1L=new A.a3(B.ME,null,B.f,null,null,null)
D.bsm=new A.a3(B.kY,40,B.a0,null,null,null)
D.c28=x([B.oi,B.ap],y.O)
D.bVs=new A.b1(B.ac,B.aP,B.T,D.c28,null,null)
D.faQ=new C.mr("SUMULAS_VINCULANTES","Vinculantes","Vinculantes para todo o Judici\xe1rio e Administra\xe7\xe3o P\xfablica",B.eb,"STF",E.ads,"S\xfamulas Vinculantes","SV","cf88",64,B.o)
D.faL=new C.mr("SUMULAS_STF","STF","Supremo Tribunal Federal, jurisprud\xeancia constitucional",B.er,"STF",E.mm,"S\xfamulas do STF","STF","cf88",736,B.ap)
D.faH=new C.mr("SUMULAS_STJ","STJ","Superior Tribunal de Justi\xe7a, uniformiza\xe7\xe3o infraconstitucional",B.c7,"STJ",E.mm,"S\xfamulas do STJ","STJ","cpc",676,B.aE)
D.faK=new C.mr("SUMULAS_TST","TST","Tribunal Superior do Trabalho, Direito e Processo do Trabalho",B.ij,"TST",E.mm,"S\xfamulas do TST","TST","clt",463,B.eQ)
D.faO=new C.mr("SUMULAS_TSE","TSE","Tribunal Superior Eleitoral, Direito Eleitoral",B.nl,"TSE",E.mm,"S\xfamulas do TSE","TSE","ce",73,B.jU)
D.faP=new C.mr("SUMULAS_STM","STM","Superior Tribunal Militar, Direito Penal e Processual Militar",B.MZ,"STM",E.mm,"S\xfamulas do STM","STM","cpm",18,B.xf)
D.faM=new C.mr("PRONTAS_STF","Jurisprud\xeancias prontas, STF","Colet\xe2neas tem\xe1ticas do Supremo Tribunal Federal",B.ct,null,B.u,"","","default",0,B.ap)
D.faI=new C.mr("PRONTAS_STJ","Jurisprud\xeancias prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a",B.ct,null,B.u,"","","default",0,B.ap)
D.faN=new C.mr("INFORMATIVOS_STJ","Informativos do STJ","Boletins peri\xf3dicos com os principais julgados do STJ",B.bX,null,B.u,"","","default",0,B.ap)
D.faF=new C.mr("INFORMATIVOS_STF","Informativos do STF","Boletins peri\xf3dicos com os principais julgados do STF",B.bX,null,B.u,"","","default",0,B.ap)
D.faJ=new C.mr("TESES_STJ","Jurisprud\xeancia em Teses, STJ","Teses consolidadas do STJ organizadas por edi\xe7\xe3o e ramo do direito",L.MR,null,B.u,"","","default",0,B.ap)
D.faG=new C.mr("TESES_STF","Jurisprud\xeancia em Teses, STF","Teses consolidadas do STF organizadas por edi\xe7\xe3o e ramo do direito",L.MR,null,B.u,"","","default",0,B.ap)
D.a5L=x([D.faQ,D.faL,D.faH,D.faK,D.faO,D.faP,D.faM,D.faI,D.faN,D.faF,D.faJ,D.faG],A.H("r<mr>"))
D.c5O=x(["vigente","cancelada","alterada","superada","parcialmente_cancelada","pendente_publicacao"],y.s)
D.eji=new A.D("Nenhuma s\xfamula encontrada com esses filtros.",null,B.bK,B.K,null,null,null,null,null,null,null)
D.dbo=new A.B(I.hG,D.eji,null)
D.aNM=new A.cP(B.x,null,null,D.dbo,null)
D.dK1=new Y.P1(D.aNM,!1,null)
D.e55=new A.D("S\xfamula copiada",null,null,null,null,null,null,null,null,null,null)
D.dL9=new A.eh(D.e55,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.dMA=new C.abq("STF",null)
D.dMB=new C.abq("STJ",null)
D.dV9=new A.o(!0,B.a0,null,null,null,null,12.5,B.a_,null,null,null,null,1.375,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVc=new A.o(!0,B.f,null,null,null,null,24,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVA=new A.o(!0,B.ap,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXM=new A.o(!0,B.ap,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.auN=new A.o(!0,H.ft,null,null,null,null,11,B.I,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e35=new A.o(!0,B.f,null,null,null,null,16,B.I,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5R=new A.D("Fonte oficial",null,null,null,null,null,null,null,null,null,null)
D.e8f=new A.D("Limpar tudo",null,null,null,null,null,null,null,null,null,null)
D.ebY=new A.D("Esta cole\xe7\xe3o ainda n\xe3o retornou da base.",null,B.bD,B.K,null,null,null,null,null,null,null)
D.ecC=new A.D("S\xfamulas",null,Ap.A3,null,null,null,B.v,null,1,null,null)
D.eg3=new A.D("Limpar filtros",null,null,null,null,null,null,null,null,null,null)
D.egn=new A.D("Confira a conex\xe3o e tente de novo.",null,B.bK,B.K,null,null,null,null,null,null,null)
D.ehh=new A.D("Tentar carregar mais",null,null,null,null,null,null,null,null,null,null)
D.ehG=new A.D("Ramo do Direito",null,F.nM,null,null,null,null,null,null,null,null)
D.eiF=new A.D("Artigos relacionados",null,F.nM,null,null,null,null,null,null,null,null)
D.eiT=new A.D("Situa\xe7\xe3o",null,F.nM,null,null,null,null,null,null,null,null)
D.ejx=new A.D("N\xe3o consegui carregar as s\xfamulas agora.",null,B.SP,B.K,null,null,null,null,null,null,null)
D.f6V=new A.F("voltar-topo-sumulas",A.H("F<c>"))
D.faj=new C.adG(null,null,null)})()};
(a=>{a["AXXAfj3x6pDOzGeQb2k2mA+hFY4="]=a.current})($__dart_deferred_initializers__);