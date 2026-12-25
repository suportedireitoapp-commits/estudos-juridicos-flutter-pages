((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,L,M,N,V,W,X,Y,O,Q,F,C={
jW(d){var x=d==null?null:B.b.q(J.a3(d))
return x==null?"":x},
dMj(d){var x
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
e8s(d){var x
switch(d){case"vigente":x=Z.bC
break
case"cancelada":x=B.dL
break
case"alterada":x=B.bb
break
case"superada":x=W.j9
break
case"parcialmente_cancelada":x=B.bU
break
case"pendente_publicacao":x=Aa.cp
break
default:x=B.a2
break}return x},
evy(d){return C.evx(d)},
evx(d){var x,w,v,u,t,s,r,q,p,o,n="situacao",m=J.P(d),l=m.h(d,"artigos_relacionados"),k=C.jW(m.h(d,"tribunal")),j=C.jW(m.h(d,"tipo")).length===0?"sumula":C.jW(m.h(d,"tipo")),i=m.h(d,"numero")
i=typeof i=="number"?B.l.a8(i):A.b7(C.jW(i),null)
x=m.h(d,"numero_proposta")
x=typeof x=="number"?B.l.a8(x):A.b7(C.jW(x),null)
w=C.jW(m.h(d,"titulo"))
v=C.jW(m.h(d,"enunciado"))
u=C.jW(m.h(d,n)).length===0?"vigente":C.jW(m.h(d,n))
t=C.jW(m.h(d,"observacao"))
s=C.jW(m.h(d,"data_publicacao"))
r=C.jW(m.h(d,"referencia"))
q=C.jW(m.h(d,"fonte_url"))
p=C.jW(m.h(d,"orgao"))
m=C.jW(m.h(d,"ramo"))
if(y.j.b(l)){o=J.bB(l,C.eO2(),y.N).bE(0,new C.bI4())
o=A.G(o,o.$ti.i("J.E"))}else o=B.t
return new C.EE(k,j,i,x,w,v,u,t,s,r,q,p,m,o)},
dTR(d,e,f,g,h,i,j){var x,w,v,u,t,s,r=f.f
if(r==null)r=j
x=r.length!==0?d.a9("tribunal",r):d
w=i.length!==0?A.a([i],y.s):f.r
v=w.length
if(v===1)x=x.a9("tipo",B.c.gN(w))
else if(v>1)x=x.j3("tipo",w)
if(h.length!==0)x=x.a9("situacao",h)
if(g.length!==0)x=x.a9("ramo",g)
u=B.b.q(e)
if(u.length!==0){t=A.b7(u,null)
if(t!=null){v=A.n(t)
x=x.jO("numero.eq."+v+",numero_proposta.eq."+v)}else{v=A.a6(u,"%"," ")
v=A.a6(v,","," ")
v=A.a6(v,"("," ")
v=A.a6(v,")"," ")
s=B.b.q(A.a6(v,"*"," "))
if(s.length!==0)x=x.jO("enunciado.ilike.%"+s+"%,titulo.ilike.%"+s+"%,ramo.ilike.%"+s+"%,referencia.ilike.%"+s+"%,observacao.ilike.%"+s+"%,orgao.ilike.%"+s+"%")}}return x},
apJ(d,e,f,g,h,i,j){var x=0,w=A.l(y.h),v,u,t,s,r,q,p
var $async$apJ=A.h(function(k,l){if(k===1)return A.i(l,w)
for(;;)switch(x){case 0:r=$.b_().b
r===$&&A.f()
u=C.dTR(r.a0("sumulas").aD(0,"id"),d,e,g,h,i,j).lO(0,B.ng).aF(0,B.dX)
x=3
return A.b(u,$async$apJ)
case 3:t=l
r=C.dTR(r.a0("sumulas").aD(0,"tribunal,tipo,numero,numero_proposta,titulo,enunciado,situacao,observacao,data_publicacao,referencia,fonte_url,orgao,ramo,artigos_relacionados"),d,e,g,h,i,j).cb(0,"tribunal",!0).cb(0,"tipo",!0).pL(0,"numero",!0,!1).pL(0,"numero_proposta",!0,!1).jw(f,f+50-1).aF(0,B.dX)
q=J
p=y.j
x=4
return A.b(r,$async$apJ)
case 4:r=q.dw(p.a(l),y.P)
u=A.N(r).i("aa<b0.E,EE>")
s=A.G(new A.aa(r,C.eO1(),u),u.i("at.E"))
v=new A.aQ6(s,A.e8(J.eks(t)))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$apJ,w)},
dBE(d){var x=0,w=A.l(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$dBE=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:k=$.b_().b
k===$&&A.f()
u=A.au(y.N)
t=y.j,s=y.P,r=0
case 3:q=r+1000
p=C.dTR(k.a0("sumulas").aD(0,"ramo"),"",d,"","","","").jw(r,q-1).aF(0,B.dX)
j=J
i=t
x=6
return A.b(p,$async$dBE)
case 6:o=j.dw(i.a(f),s)
for(p=A.N(o),n=new A.bi(o,o.gD(o),p.i("bi<b0.E>")),p=p.i("b0.E");n.t();){m=n.d
m=J.w(m==null?p.a(m):m,"ramo")
l=m==null?null:B.b.q(J.a3(m))
if(l==null)l=""
if(l.length!==0)u.E(0,l)}if(o.gD(o)<1000){x=5
break}case 4:r=q
x=3
break
case 5:k=A.G(u,u.$ti.c)
B.c.ew(k)
v=k
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$dBE,w)},
a2P(d){var x=0,w=A.l(y.l),v,u,t
var $async$a2P=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=$.b_().b
u===$&&A.f()
u=new C.dxT(u)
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
return A.b(u.$5$campoEq$ordem$valorEq("jurisprudencia_prontas","titulo, ramo, assunto, query_url","tribunal","ramo",B.b.cK(d,"STF")?"STF":"STJ"),$async$a2P)
case 11:u=t.bB(f,new C.dxQ(),y.R)
u=A.G(u,u.$ti.i("at.E"))
v=u
x=1
break
case 7:case 8:t=J
x=12
return A.b(u.$4$ascendente$ordem(B.b.cK(d,"STF")?"informativos_stf":"informativos_stj","edicao, processo, tema, ramo_direito, destaque, inteiro_teor",!1,"edicao"),$async$a2P)
case 12:u=t.bB(f,new C.dxR(),y.R)
u=A.G(u,u.$ti.i("at.E"))
v=u
x=1
break
case 9:case 10:t=J
x=13
return A.b(u.$6$ascendente$campoEq$ordem$valorEq("jurisprudencia_teses_edicoes","edicao, titulo, ramo, total_teses",!1,"tribunal","edicao",B.b.cK(d,"STF")?"STF":"STJ"),$async$a2P)
case 13:u=t.bB(f,new C.dxS(),y.R)
u=A.G(u,u.$ti.i("at.E"))
v=u
x=1
break
case 4:v=A.a([],y.b)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a2P,w)},
dTi(d,e){var x,w=e.a
A:{if("PRONTAS_STF"===w){x=D.dRR
break A}if("PRONTAS_STJ"===w){x=D.dRS
break A}if("TESES_STF"===w){x=B.Ta
break A}if("TESES_STJ"===w){x=B.Tb
break A}x=B.b.O(w,"SUMULAS")
if(x){x=new C.aUE(e,"",null)
break A}x=new C.am6(e,"",null)
break A}x=A.bk(new C.dx_(x),null,y.z)
A.ad(d,!1).ai(x)},
e7T(d){var x=null,w=y.d,v=A.G(new A.R(D.a74,new C.dx5(),w),w.i("J.E"))
A.dk(B.y,x,new C.dx6(v,d),x,d,!0,!0,!0,B.Hi,x,x,!1,!1,y.H)},
e9r(d,e){var x=null,w=B.y.j(0.7),v=A.p(16),u=A.ah(B.f.j(0.12),1),t=A.p(16),s=A.al(d.e,d.Q,x,x,x,26),r=A.d(d.b,x,1,B.x,x,x,F.ef,x,x,x),q=d.z,p=d.c,o=y.p
return A.r(x,A.aA(!1,t,!0,new A.B(B.hL,A.M(A.a([new A.ac(48,48,s,x),B.U,A.Z(A.x(A.a([r,B.cB,A.d(q>0?""+q+" s\xfamulas \xb7 "+p:p,x,2,B.x,x,x,Q.f3,x,x,x)],o),B.n,x,B.am,B.e,0,B.i),1),B.O,S.ie],o),B.j,x,B.d,B.e,0,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,e,x,x,x,x,x,x,x),B.h,x,R.x1,new A.u(w,x,u,v,x,x,B.k),x,x,x,B.bS,x,x,x,x)},
eIA(d){var x=null
return A.dk(B.y,x,new C.dDg(d),x,d,!0,!0,!0,B.Hi,x,x,!1,!1,y.H)},
ewy(){return new C.R0(null)},
EE:function EE(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
bI4:function bI4(){},
tm:function tm(d,e,f){this.a=d
this.b=e
this.c=f},
mM:function mM(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dxT:function dxT(d){this.a=d},
dxQ:function dxQ(){},
dxR:function dxR(){},
dxS:function dxS(){},
dx_:function dx_(d){this.a=d},
dx5:function dx5(){},
dx6:function dx6(d,e){this.a=d
this.b=e},
dx4:function dx4(d,e){this.a=d
this.b=e},
dx2:function dx2(d){this.a=d},
dx3:function dx3(d,e,f){this.a=d
this.b=e
this.c=f},
afz:function afz(d,e,f){this.c=d
this.d=e
this.a=f},
bZ2:function bZ2(){},
bZ3:function bZ3(d,e,f){this.a=d
this.b=e
this.c=f},
dDg:function dDg(d){this.a=d},
dDf:function dDf(d){this.a=d},
dDc:function dDc(d){this.a=d},
dDd:function dDd(d){this.a=d},
dDe:function dDe(d,e){this.a=d
this.b=e},
R0:function R0(d){this.a=d},
bMJ:function bMJ(d){this.a=d},
bMK:function bMK(d){this.a=d},
aO6:function aO6(d,e){this.c=d
this.a=e},
cpo:function cpo(d){this.a=d},
aUE:function aUE(d,e,f){this.c=d
this.d=e
this.a=f},
aii:function aii(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aij:function aij(d,e,f,g){var _=this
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
ciD:function ciD(d){this.a=d},
cik:function cik(d,e){this.a=d
this.b=e},
civ:function civ(d){this.a=d},
ciw:function ciw(d,e){this.a=d
this.b=e},
cix:function cix(d,e){this.a=d
this.b=e},
cis:function cis(d){this.a=d},
cit:function cit(d,e){this.a=d
this.b=e},
ciu:function ciu(d,e){this.a=d
this.b=e},
cir:function cir(d){this.a=d},
cij:function cij(d){this.a=d},
cii:function cii(d){this.a=d},
cic:function cic(d,e){this.a=d
this.b=e},
cib:function cib(){},
cid:function cid(d){this.a=d},
cie:function cie(d,e){this.a=d
this.b=e},
ci9:function ci9(d){this.a=d},
cia:function cia(){},
cif:function cif(d,e,f){this.a=d
this.b=e
this.c=f},
ci7:function ci7(d,e){this.a=d
this.b=e},
ci8:function ci8(){},
cig:function cig(d,e){this.a=d
this.b=e},
ci5:function ci5(d){this.a=d},
ci6:function ci6(){},
cih:function cih(d,e,f){this.a=d
this.b=e
this.c=f},
ci3:function ci3(d,e){this.a=d
this.b=e},
ci4:function ci4(){},
ciz:function ciz(d){this.a=d},
ciA:function ciA(d){this.a=d},
ciy:function ciy(){},
ciB:function ciB(d){this.a=d},
ciC:function ciC(d){this.a=d},
cim:function cim(d){this.a=d},
cin:function cin(d){this.a=d},
cil:function cil(d,e){this.a=d
this.b=e},
ciq:function ciq(d,e){this.a=d
this.b=e},
cio:function cio(d,e){this.a=d
this.b=e},
cip:function cip(d){this.a=d},
am6:function am6(d,e,f){this.c=d
this.d=e
this.a=f},
aTX:function aTX(){var _=this
_.e=_.d=$
_.c=_.a=null},
cUV:function cUV(d){this.a=d},
cUW:function cUW(d){this.a=d},
cUU:function cUU(d,e){this.a=d
this.b=e},
cUX:function cUX(d){this.a=d},
cUR:function cUR(d){this.a=d},
cUQ:function cUQ(d){this.a=d},
cUS:function cUS(d){this.a=d},
cUT:function cUT(d){this.a=d},
cUP:function cUP(d,e){this.a=d
this.b=e},
cUO:function cUO(d){this.a=d},
adj:function adj(d,e){this.c=d
this.a=e},
bNU:function bNU(d){this.a=d}},D,R,Z,S,E,A_,A0,H,A1,A2,T,A3,A4,I,A5,A6,A7,A8,U,A9,Aa,Ab,Ac,P,Ad,Ae,Af,Ag,Ah,K
J=c[1]
A=c[0]
B=c[2]
G=c[241]
L=c[231]
M=c[366]
N=c[364]
V=c[359]
W=c[279]
X=c[245]
Y=c[9]
O=c[721]
Q=c[487]
F=c[413]
C=a.updateHolder(c[8],C)
D=c[716]
R=c[273]
Z=c[278]
S=c[596]
E=c[728]
A_=c[196]
A0=c[206]
H=c[227]
A1=c[187]
A2=c[176]
T=c[719]
A3=c[718]
A4=c[720]
I=c[340]
A5=c[558]
A6=c[727]
A7=c[242]
A8=c[358]
U=c[147]
A9=c[724]
Aa=c[276]
Ab=c[722]
Ac=c[130]
P=c[717]
Ad=c[725]
Ae=c[726]
Af=c[694]
Ag=c[459]
Ah=c[723]
K=c[454]
C.EE.prototype={
gnE(){var x,w=this
switch(w.b){case"vinculante":x=w.c
x=B.b.q("S\xfamula Vinculante "+A.n(x==null?"":x))
break
case"proposta_vinculante":x=w.d
x=B.b.q("PSV "+A.n(x==null?"":x)+", proposta aprovada")
break
default:x=w.c
x=B.b.q("S\xfamula "+A.n(x==null?"":x)+" do "+w.a)
break}return x},
gaq(){return this.e}}
C.tm.prototype={
gaq(){return this.a}}
C.mM.prototype={}
C.afz.prototype={
A(d){var x,w,v,u=null,t=A.ab(d,B.T,y.w).w.a.a>=1024?56:16,s=A.a([],y.p)
for(x=B.c.gS(D.a74),w=new A.j8(x,new C.bZ2());w.t();){v=x.gC(0)
s.push(C.e9r(v,new C.bZ3(this,v,d)))}return A.bn(!0,u,s,this.c,u,new A.O(t,12,t,32),u,u,B.B,!1)}}
C.R0.prototype={
A(d){var x=null,w=G.dZ(d)?64:x,v=G.dZ(d)?A.fc(x,new C.bMJ(d)):x
return A.by(A.eX(A.a([A.b5(x,x,x,x,D.a2Y,x,x,new C.bMK(d),x,x,x,"Mais cole\xe7\xf5es",x)],y.p),B.L,x,x,x,x,D.a2P,v,w,x,D.egU,64),B.L,D.fhu,x,x,x)}}
C.aO6.prototype={
A(d){var x=null,w=A.ab(d,B.T,y.w).w,v=A.zj(d),u=this.c,t=u.Q,s=y.O,r=y.p
return A.r(x,new A.aN(B.V,x,B.a_,B.v,A.a([A.cZ(0,new Ac.a5y(u.y,w.a.a>=1024,x),x,0,0,0),A.cZ(0,new A.co(new A.u(x,x,x,x,x,new A.aY(B.a8,B.aB,B.Q,A.a([A.aI(t,B.C,0.62).j(0.94),A.aI(t,B.C,0.42).j(0.74),t.j(0.3)],s),x,x),B.k),B.aG,x,x),x,0,0,0),A.bf(0,new A.co(new A.u(x,x,x,x,x,new A.aY(B.aT,B.b4,B.Q,A.a([t.j(0),t.j(0.88)],s),x,x),B.k),B.aG,x,x),120,x,0,0,x,x),A.ch(!1,new A.B(P.a09,A.x(A.a([A.M(A.a([new A.dL(new C.cpo(d),"Voltar",x)],r),B.j,x,B.d,B.e,0,x,x),B.bF,new A.ac(260,x,A.x(A.a([A.d(u.x.toUpperCase(),x,x,x,x,x,P.aw6,x,x,x),B.ah,A.d(u.w.toUpperCase(),x,x,x,x,x,A.af(x,x,B.f.j(0.9),x,x,x,x,x,x,x,x,14,x,x,B.Y,x,1.25,!0,x,0.6,x,x,x,x,x,x),x,x,x),B.ah,A.d(""+u.z+" s\xfamulas \xb7 "+u.c,x,2,B.x,x,x,A.af(x,x,B.f.j(0.8),x,x,x,x,x,x,x,x,11,x,x,x,x,1.3,!0,x,x,x,x,x,x,x,x),x,x,x)],r),B.n,x,B.d,B.e,0,B.i),x)],r),B.n,x,B.d,B.e,0,B.i),x),B.W,!0)],r),x),B.a1,x,x,Ag.x4,x,v,x,x,x,x,x,x)}}
C.aUE.prototype={
A(d){var x=null,w=this.c
return A.by(x,B.L,new C.aii(w,this.d,new C.aO6(w,x),x),x,x,x)}}
C.aii.prototype={
K(){var x=null
return new C.aij(A.i9(0,!0,x,x),A.kf(!0,x,!0,!0,x,x,!1),A.a([],y.X),A.a([],y.s))}}
C.aij.prototype={
gBu(){var x,w=this.e
if(w===$){x=this.a.d
w=this.e=new A.ci(new A.el(x,B.dC,B.cs),$.aD())}return w},
gaBc(){return B.b.q(this.gBu().a.a).length!==0||this.ax.length!==0||this.ay.length!==0},
a2(){var x=this
x.a7()
x.d.af(0,new C.ciD(x))
x.p_()
x.ZQ()},
p(){var x=this,w=x.r
if(w!=null)w.T(0)
x.d.p()
w=x.gBu()
w.a1$=$.aD()
w.Y$=0
x.f.p()
x.a5()},
ZQ(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$ZQ=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(C.dBE(t.a.c),$async$ZQ)
case 6:s=e
if(t.c!=null)t.l(new C.cik(t,s))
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
return A.k($async$ZQ,w)},
p_(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$p_=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=++s.at
s.l(new C.civ(s))
u=4
p=s.a.c
o=s.gBu().a.a
n=s.ax
x=7
return A.b(C.apJ(o,p,0,s.ay,n,"",""),$async$p_)
case 7:r=e
if(s.c==null||!J.A(l,s.at)){x=1
break}s.l(new C.ciw(s,r))
u=2
x=6
break
case 4:u=3
k=t.pop()
q=A.a1(k)
if(s.c==null||!J.A(l,s.at)){x=1
break}s.l(new C.cix(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$p_,w)},
Qv(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Qv=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.z||s.Q||J.aq(s.w)>=s.y||s.as!=null){x=1
break}r=s.at
s.l(new C.cis(s))
u=4
o=s.a.c
n=J.aq(s.w)
m=s.gBu().a.a
l=s.ax
x=7
return A.b(C.apJ(m,o,n,s.ay,l,"",""),$async$Qv)
case 7:q=e
if(s.c==null||!J.A(r,s.at)){x=1
break}s.l(new C.cit(s,q))
u=2
x=6
break
case 4:u=3
j=t.pop()
p=A.a1(j)
if(s.c==null||!J.A(r,s.at)){x=1
break}s.l(new C.ciu(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Qv,w)},
aEh(){var x=this
x.gBu().cc(0,B.bL)
x.l(new C.cir(x))
x.p_()},
b95(){var x=null,w=this.c
w.toString
A.dk(B.y,x,new C.cij(this),x,w,!0,!0,!0,B.Hi,x,x,!1,!1,y.H)},
A(d){var x,w,v,u=this,t=null,s="Buscar n\xfamero, tema, ramo ou artigo",r=A.ab(d,B.T,y.w).w.a.a>=1024?56:16,q=u.ax.length!==0||u.ay.length!==0,p=u.d,o=y.p,n=A.a([],o)
n.push(new H.da(u.a.e,t))
x=u.gBu()
w=A.af(t,t,B.f.j(0.5),t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t)
v=x.a.a.length===0?t:A.b5(t,t,t,t,A3.Ev,t,t,new C.ciz(u),t,t,t,"Limpar busca",t)
v=A.Z(A.cT(t,B.t,!1,t,!0,B.v,t,A.cW(),x,t,t,t,t,t,2,A.eb(t,new A.cb(4,A.p(999),B.A),t,t,t,t,t,t,!0,t,t,t,t,t,t,B.y,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,w,s,t,t,t,t,t,t,t,t,t,t,!0,!0,!1,t,T.Oy,t,t,t,t,t,t,v,t,t,t,t,t,t),B.G,!0,t,t,!0,t,!1,u.f,B.aH,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new C.ciA(u),t,new C.ciB(u),t,!1,t,t,!1,t,!0,t,B.ak,t,t,t,t,t,t,t,t,t,t,t,B.bz,!0,B.ag,t,B.aQ,t,B.jY,t,t),1)
x=q?B.aj.j(0.28):B.y
w=A.ah(q?B.aj:B.a0,1)
n.push(new H.da(new A.B(new A.O(r,14,r,10),A.M(A.a([v,B.O,A.bA(t,!0,t,A.aA(!1,t,!0,A.r(t,A.al(A4.NZ,q?I.fH:B.f,t,t,t,22),B.h,t,t,new A.u(x,t,w,t,t,t,B.ad),t,48,t,t,t,t,t,48),B.b1,!0,t,t,t,t,t,t,t,t,t,t,t,u.gb94(),t,t,t,t,t,t,t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,"Filtros de situa\xe7\xe3o e ramo",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a7,t)],o),B.j,t,B.d,B.e,0,t,t),t),t))
if(u.z)x="Carregando s\xfamulas..."
else{x=u.y
w=x===1?"s\xfamula":"s\xfamulas"
w=""+x+" "+w
x=w}x=A.a([A.Z(A.d(x,t,t,t,t,t,A5.Iw,t,t,t),1)],o)
if(u.gaBc())x.push(A.dq(D.ekm,t,t,t,u.gbzk(),t,t))
n.push(new H.da(new A.B(new A.O(r,4,r,8),A.M(x,B.j,t,B.d,B.e,0,t,t),t),t))
n.push(u.bl8(r))
n=A0.PU(H.nO(t,p,B.fY,t,n),t,u.gah2())
x=u.a.c.Q
return new A.aN(B.V,t,B.a_,B.v,A.a([n,A1.H2("sumulas-vade",x,320,new C.ciC(u),t,s,p),A2.a5d(D.fdv,x,24,p)],o),t)},
a1o(d,e,f){var x=null,w=A.d(d,x,x,x,x,x,x,x,x,x)
return new A.B(A8.iF,A7.iG(B.y,x,w,x,A.af(x,x,e?O.Yo:B.f,x,x,x,x,x,x,x,x,13,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),new C.cim(f),e,I.fH,new A.bg(A.p(999),B.A),!1,B.bq),x)},
bl8(d){var x,w,v,u=this,t=null
if(u.z){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.ap(18,18)
x.push(A.r(t,t,B.h,t,t,new A.u(B.y,t,t,new A.aB(v,v,v,v),t,t,B.k),t,84,t,B.bS,t,t,t,t))}return new A.ip(new A.O(d,0,d,0),new A.r0(A.aD4(x,!0,!0,!0),t),t)}if(u.as!=null&&J.bF(u.w))return U.Zg(A.aR(new A.B(K.iH,A.x(A.a([D.buL,B.z,D.enH,B.M,D.ekD,B.K,A.cp(B.cP,t,u.gah2(),t)],y.p),B.j,t,B.d,B.F,0,B.i),t),t,t,t),!1)
if(J.bF(u.w))return D.dPa
x=J.aq(u.w)
v=J.aq(u.w)<u.y||u.as!=null?1:0
return new A.ip(new A.O(d,0,d,70),new A.r0(new A.oR(new C.cin(u),x+v,!0,!0,!0,0,A.x5(),t),t),t)},
bi1(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=d.r,k=C.e8s(l),j=d.c
if(j==null)j=d.d
x=j==null?"PSV":A.n(j)
switch(d.b){case"vinculante":w="VINC"
break
case"proposta_vinculante":w="PSV"
break
default:w=d.a
break}v=d.gnE()
u=C.dMj(l)
t=B.y.j(0.7)
s=A.p(16)
r=A.ah(B.f.j(0.12),1)
q=A.p(16)
p=A.p(12)
o=y.p
p=A.r(m,A.x(A.a([A.de(B.w,new A.B(Ab.yd,A.d(x,m,1,m,m,m,D.e2e,m,m,m),m),B.h,B.aN),B.aD,A.d(w,m,1,m,m,m,A.af(m,m,B.f.j(0.85),m,m,m,m,m,m,m,m,8,m,m,B.Y,m,1,!0,m,1.2,m,m,m,m,m,m),m,m,m)],o),B.j,m,B.am,B.e,0,B.i),B.h,m,m,new A.u(m,m,m,p,m,D.bYg,B.k),m,48,m,m,m,m,m,48)
w=A.Bl(B.cl,m,m,2,B.x,m,m,!0,m,A.bz(A.a([A.bz(m,m,m,m,m,m,m,m,m,V.bT,d.gnE()),P.Tl,A.bz(m,m,m,m,m,m,m,m,m,m,d.f)],y.k),m,m,m,m,m,m,m,m,D.dWc,m),B.ag,m,m,B.aR,B.bN)
l=A.a([C.dMj(l)],y.s)
n=d.as
if(n.length!==0)l.push(n)
n=d.at
if(n.length!==0)l.push(B.c.gN(n))
return A.bA(m,!0,m,A.r(m,A.aA(!1,q,!0,new A.B(B.hL,A.M(A.a([p,B.U,A.Z(A.x(A.a([w,B.aa,A.d(B.c.a3(l," \xb7 "),m,1,B.x,m,m,A.af(m,m,k,m,m,m,m,m,m,m,m,11.5,m,m,B.q,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),B.n,m,B.am,B.e,0,B.i),1),B.O,S.ie],o),B.j,m,B.d,B.e,0,m,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.cil(this,d),m,m,m,m,m,m,m),B.h,m,R.x1,new A.u(t,m,r,s,m,m,B.k),m,m,m,B.bS,m,m,m,m),!1,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,v+", "+u,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.a7,m)},
ah3(d,e){var x=null,w=e.j(0.14),v=A.p(999)
return A.r(x,A.d(d,x,x,x,x,x,A.af(x,x,e,x,x,x,x,x,x,x,x,11,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.u(w,x,x,v,x,x,B.k),x,x,x,x,B.h5,x,x,x)},
bmu(d){var x=null,w=this.c
w.toString
A.dk(B.y,x,new C.ciq(this,d),x,w,!0,!0,!0,B.pw,x,x,!1,!1,y.H)},
a1A(d,e){var x=null
return new A.B(B.fK,A.x(A.a([A.d(d.toUpperCase(),x,x,x,x,x,D.aw_,x,x,x),B.aa,L.jo(e,x,x,A.af(x,x,B.f.j(0.82),x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),x)],y.p),B.n,x,B.d,B.e,0,B.i),x)}}
C.am6.prototype={
K(){return new C.aTX()}}
C.aTX.prototype={
A(d){var x,w=this,v=null,u=G.dZ(d)?64:v,t=G.dZ(d)?A.fc(v,new C.cUV(d)):v
u=A.eX(v,B.L,v,v,v,v,D.a2P,t,u,v,A.d(w.a.c.b,v,1,B.x,v,v,Ah.awP,v,v,v),64)
t=A.af(v,v,B.f.j(0.5),v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v)
t=A.cT(v,B.t,!1,v,!0,B.v,v,A.cW(),v,v,v,v,v,v,2,A.eb(v,new A.cb(4,A.p(999),B.A),v,v,v,v,v,v,!0,v,v,v,v,v,v,B.y,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,t,"Buscar nesta cole\xe7\xe3o",v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,T.Oy,v,v,v,v,v,v,v,v,v,v,v,v,v),B.G,!0,v,v,!0,v,!1,v,B.aH,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,new C.cUW(w),v,v,v,!1,v,v,!1,v,!0,v,B.ak,v,v,v,v,v,v,v,v,v,v,v,B.bz,!0,B.ag,v,B.aQ,v,v,v,v)
x=w.d
if(x===$)x=w.d=C.a2P(w.a.c.a)
return A.by(u,B.L,A.x(A.a([new A.B(D.b5M,t,v),A.Z(A.rN(new C.cUX(w),x,y.l),1)],y.p),B.j,v,B.d,B.e,0,B.i),v,v,v)}}
C.adj.prototype={
A(d){return new A.cF("Pesquisas prontas "+this.c,A.dWn(),new C.bNU(this),null)}}
var z=a.updateTypes(["tm(V<c,@>)","C(mM)","a9<~>()","~()","~(mM)","m(D,fG<L<tm>>)","C(tm)","KO()","c(Q?)","EE(V<c,@>)"])
C.bI4.prototype={
$1(d){return d.length!==0},
$S:1}
C.dxT.prototype={
aXx(d,e,f,g,h,i){var x=0,w=A.l(y.D),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$6$ascendente$campoEq$ordem$valorEq=A.h(function(j,a0){if(j===1)return A.i(a0,w)
for(;;)switch(x){case 0:l=A.a([],y.t)
t=y.P,s=g!=null,r=u.a,q=i!=null,p=0
case 3:o=r.a0(d).aD(0,e)
n=p+100
k=J
x=6
return A.b((s&&q?o.a9(g,i):o).cb(0,h,f).jw(p,n-1).aF(0,B.dX),$async$$6$ascendente$campoEq$ordem$valorEq)
case 6:m=k.dw(a0,t)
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
$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i){return this.aXx(d,e,f,g,h,i)},
$5$campoEq$ordem$valorEq(d,e,f,g,h){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,!0,f,g,h)},
$4$ascendente$ordem(d,e,f,g){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,f,null,g,null)},
$S:1501}
C.dxQ.prototype={
$1(d){var x=J.P(d),w=C.jW(x.h(d,"titulo")),v=C.jW(x.h(d,"assunto")).length===0?C.jW(x.h(d,"ramo")):C.jW(x.h(d,"assunto"))
return new C.tm(w,v,C.jW(x.h(d,"ramo")))},
$S:z+0}
C.dxR.prototype={
$1(d){var x="destaque",w=J.P(d),v=C.jW(w.h(d,"tema")).length===0?"Informativo "+A.n(w.h(d,"edicao")):C.jW(w.h(d,"tema")),u=C.jW(w.h(d,x)).length===0?C.jW(w.h(d,"inteiro_teor")):C.jW(w.h(d,x))
return new C.tm(v,u,"Edi\xe7\xe3o "+A.n(w.h(d,"edicao"))+" \xb7 "+C.jW(w.h(d,"ramo_direito")))},
$S:z+0}
C.dxS.prototype={
$1(d){var x=J.P(d),w=A.n(x.h(d,"edicao")),v=C.jW(x.h(d,"titulo")),u=x.h(d,"total_teses")
return new C.tm("Edi\xe7\xe3o "+w+", "+v,A.n(u==null?0:u)+" teses consolidadas nesta edi\xe7\xe3o.",C.jW(x.h(d,"ramo")))},
$S:z+0}
C.dx_.prototype={
$1(d){return this.a},
$S:22}
C.dx5.prototype={
$1(d){return!B.b.O(d.a,"SUMULAS")},
$S:z+1}
C.dx6.prototype={
$1(d){return A.Dn(new C.dx4(this.a,this.b),null,!1,0.82,null,0.96,0.25)},
$S:133}
C.dx4.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=y.p
r=A.a([A.aR(A.r(s,s,B.h,s,s,new A.u(B.f.j(0.35),s,s,A.p(999),s,s,B.k),s,5,s,s,s,s,s,44),s,s,s),B.K,A.M(A.a([D.a2T,B.ae,D.b8e,A.b5(s,s,s,s,N.ea,s,s,new C.dx2(d),s,s,s,"Fechar",s)],r),B.j,s,B.d,B.e,0,s,s),B.z],r)
for(x=this.a,w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u]
r.push(C.e9r(t,new C.dx3(d,v,t)))}return A.bn(!0,s,r,e,s,B.oS,s,s,B.B,!1)},
$S:458}
C.dx2.prototype={
$0(){return A.ad(this.a,!1).bX()},
$S:0}
C.dx3.prototype={
$0(){A.ad(this.a,!1).bX()
C.dTi(this.b,this.c)},
$S:0}
C.bZ2.prototype={
$1(d){return B.b.O(d.a,"SUMULAS")},
$S:z+1}
C.bZ3.prototype={
$0(){var x=this.a.d,w=this.b
return x!=null?x.$1(w):C.dTi(this.c,w)},
$S:0}
C.dDg.prototype={
$1(d){return A.Dn(new C.dDf(this.a),null,!1,0.72,null,0.96,0.5)},
$S:133}
C.dDf.prototype={
$2(d,e){var x=null,w=y.p
return A.ch(!0,A.x(A.a([B.z,A.aR(A.r(x,x,B.h,x,x,new A.u(B.f.j(0.35),x,x,A.p(999),x,x,B.k),x,5,x,x,x,x,x,44),x,x,x),new A.B(D.b3N,A.M(A.a([D.a2T,B.ae,D.b7e,A.b5(x,x,x,x,D.a2Y,x,x,new C.dDc(d),x,x,x,"Mais cole\xe7\xf5es",x),A.b5(x,x,x,x,N.ea,x,x,new C.dDd(d),x,x,x,"Fechar",x)],w),B.j,x,B.d,B.e,0,x,x),x),A.Z(new C.afz(e,new C.dDe(d,this.a),x),1)],w),B.j,x,B.d,B.e,0,B.i),B.W,!1)},
$S:1502}
C.dDc.prototype={
$0(){return C.e7T(this.a)},
$S:0}
C.dDd.prototype={
$0(){return A.ad(this.a,!1).bX()},
$S:0}
C.dDe.prototype={
$1(d){A.ad(this.a,!1).bX()
C.dTi(this.b,d)},
$S:z+4}
C.bMJ.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.bMK.prototype={
$0(){return C.e7T(this.a)},
$S:0}
C.cpo.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.ciD.prototype={
$0(){var x=this.a,w=B.c.gd3(x.d.f)
if(Math.max(w.gnC()-w.gij(),0)<700)x.Qv()},
$S:0}
C.cik.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.civ.prototype={
$0(){var x=this.a
x.z=!0
x.as=null},
$S:0}
C.ciw.prototype={
$0(){var x=this.a,w=this.b
x.w=w.a
x.y=w.b
x.z=!1},
$S:0}
C.cix.prototype={
$0(){var x=this.a
x.as=this.b
x.z=!1},
$S:0}
C.cis.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.cit.prototype={
$0(){var x=this.a,w=A.G(x.w,y._),v=w
w=this.b
J.e9(v,w.a)
x.w=v
x.y=w.b
x.Q=!1},
$S:0}
C.ciu.prototype={
$0(){var x=this.a
x.as=this.b
x.Q=!1},
$S:0}
C.cir.prototype={
$0(){var x=this.a
x.ay=x.ax=""},
$S:0}
C.cij.prototype={
$1(d){return new A.jQ(new C.cii(this.a),null)},
$S:72}
C.cii.prototype={
$2(d,e){var x,w,v,u,t=null,s=A.aR(A.r(t,t,B.h,t,t,new A.u(B.f.j(0.35),t,t,A.p(999),t,t,B.k),t,5,t,t,t,t,t,44),t,t,t),r=y.p,q=A.a([D.b7f],r),p=this.a
if(p.gaBc())q.push(A.dq(D.ec2,t,t,t,new C.cic(p,e),t,t))
q.push(A.b5(t,t,t,t,N.ea,t,t,new C.cid(d),t,t,t,"Fechar",t))
q=A.M(q,B.j,t,B.d,B.e,0,t,t)
x=A.a([p.a1o("Todas",p.ax.length===0,new C.cie(p,e))],r)
for(w=0;w<6;++w){v=D.c8D[w]
x.push(p.a1o(C.dMj(v),p.ax===v,new C.cif(p,v,e)))}s=A.a([s,B.K,q,B.M,D.eec,B.X,A.cs(B.az,x,B.aM,t,8,8)],r)
if(J.cf(p.x)){q=A.a([p.a1o("Todos",p.ay.length===0,new C.cig(p,e))],r)
for(x=J.aj(p.x);x.t();){u=x.gC(x)
q.push(p.a1o(u,p.ay===u,new C.cih(p,u,e)))}B.c.v(s,A.a([B.aI,D.eha,B.X,A.cs(B.az,q,B.aM,t,8,8)],r))}return A.ch(!0,A.dz(A.x(s,B.n,t,B.d,B.e,0,B.i),t,B.G,t,B.oS,t,t,!1,B.B),B.W,!0)},
$S:188}
C.cic.prototype={
$0(){this.a.aEh()
this.b.$1(new C.cib())},
$S:0}
C.cib.prototype={
$0(){},
$S:0}
C.cid.prototype={
$0(){return A.ad(this.a,!1).bX()},
$S:0}
C.cie.prototype={
$0(){var x=this.a
x.l(new C.ci9(x))
this.b.$1(new C.cia())
x.p_()},
$S:0}
C.ci9.prototype={
$0(){return this.a.ax=""},
$S:0}
C.cia.prototype={
$0(){},
$S:0}
C.cif.prototype={
$0(){var x=this.a
x.l(new C.ci7(x,this.b))
this.c.$1(new C.ci8())
x.p_()},
$S:0}
C.ci7.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.ci8.prototype={
$0(){},
$S:0}
C.cig.prototype={
$0(){var x=this.a
x.l(new C.ci5(x))
this.b.$1(new C.ci6())
x.p_()},
$S:0}
C.ci5.prototype={
$0(){return this.a.ay=""},
$S:0}
C.ci6.prototype={
$0(){},
$S:0}
C.cih.prototype={
$0(){var x=this.a
x.l(new C.ci3(x,this.b))
this.c.$1(new C.ci4())
x.p_()},
$S:0}
C.ci3.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.ci4.prototype={
$0(){},
$S:0}
C.ciz.prototype={
$0(){var x=this.a
x.gBu().cc(0,B.bL)
x.p_()},
$S:0}
C.ciA.prototype={
$1(d){var x,w=this.a
w.l(new C.ciy())
x=w.r
if(x!=null)x.T(0)
w.r=A.cB(B.i8,w.gah2())},
$S:3}
C.ciy.prototype={
$0(){},
$S:0}
C.ciB.prototype={
$1(d){return this.a.p_()},
$S:3}
C.ciC.prototype={
$0(){var x=this.a
return A_.zv(x.d,x.f)},
$S:0}
C.cim.prototype={
$1(d){return this.a.$0()},
$S:6}
C.cin.prototype={
$2(d,e){var x=null,w=this.a
if(e===J.aq(w.w))return new A.B(B.y1,A.aR(w.as!=null?A.cp(D.elr,x,w.gbB4(),x):A9.Kv,x,x,x),x)
return w.bi1(J.w(w.w,e))},
$S:23}
C.cil.prototype={
$0(){return this.a.bmu(this.b)},
$S:0}
C.ciq.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.ab(d,B.T,y.w).w,p=A.aR(A.r(r,r,B.h,r,r,new A.u(B.f.j(0.35),r,r,A.p(999),r,r,B.k),r,5,r,r,r,r,r,44),r,r,r),o=this.a,n=this.b,m=n.r,l=y.p
m=A.a([o.ah3(n.a,I.fH),o.ah3(C.dMj(m),C.e8s(m))],l)
x=n.as
if(x.length!==0)m.push(o.ah3(x,B.b6))
p=A.a([p,B.bJ,A.cs(B.az,m,B.aM,r,6,6),B.z,A.d(n.gnE(),r,r,r,r,r,D.dZA,r,r,r)],l)
m=n.e
if(m.length!==0)B.c.v(p,A.a([B.ah,A.d(m,r,r,r,r,r,D.dZX,r,r,r)],l))
p.push(B.bJ)
p.push(L.jo(n.f,r,r,A.af(r,r,B.f.j(0.92),r,r,r,r,r,r,r,r,16,r,r,B.q,r,1.65,!0,r,r,r,r,r,r,r,r),r))
m=n.at
if(m.length!==0){x=A.a([],l)
for(w=m.length,v=0;v<m.length;m.length===w||(0,A.I)(m),++v){u=m[v]
t=B.bU.j(0.14)
s=new A.ap(999,999)
x.push(A.r(r,A.d(u,r,r,r,r,r,new A.t(!0,B.bU,r,r,r,r,11,B.q,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r),B.h,r,r,new A.u(t,r,r,new A.aB(s,s,s,s),r,r,B.k),r,r,r,r,B.h5,r,r,r))}B.c.v(p,A.a([B.d_,D.ehH,B.M,A.cs(B.az,x,B.aM,r,6,6)],l))}p.push(B.d_)
m=n.w
if(m.length!==0)p.push(o.a1A("Situa\xe7\xe3o e observa\xe7\xe3o",m))
m=n.Q
if(m.length!==0)p.push(o.a1A("\xd3rg\xe3o",m))
m=n.x
if(m.length!==0)p.push(o.a1A("Publica\xe7\xe3o",m))
m=n.y
if(m.length!==0)p.push(o.a1A("Refer\xeancia",m))
p.push(B.z)
o=A.a([X.d_(Ad.Ox,r,Ae.ax2,new C.cio(n,d),r)],l)
if(n.z.length!==0)o.push(A.fi(Af.Ew,r,D.e9u,new C.cip(n),r))
p.push(A.cs(B.az,o,B.aM,r,10,10))
return A.ch(!0,new A.ac(r,q.a.b*0.86,A.bn(!0,r,p,r,r,D.b5D,r,r,B.B,!1),r),B.W,!0)},
$S:46}
C.cio.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.nL(new A.mw(u.gnE()+"\n\n"+u.f)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.a_(y.q).f.aJ(D.dQp)
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cip.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=A.jA(v.a.z)
x=u!=null?2:3
break
case 2:x=4
return A.b(A.iX(u,B.eb,null),$async$$0)
case 4:case 3:return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cUV.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.cUW.prototype={
$1(d){var x=this.a
return x.l(new C.cUU(x,d))},
$S:3}
C.cUU.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cUX.prototype={
$2(d,e){var x,w,v,u,t,s=null
if(e.a===B.uc){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.ap(18,18)
x.push(A.r(s,s,B.h,s,s,new A.u(B.y,s,s,new A.aB(v,v,v,v),s,s,B.k),s,96,s,B.bo,s,s,s,s))}return A.bn(!0,s,x,s,s,B.kt,s,s,B.B,!1)}if(e.c!=null)return A.aR(new A.B(K.iH,A.x(A.a([D.egf,B.a6,A.cp(B.cP,s,new C.cUR(this.a),s)],y.p),B.j,s,B.d,B.F,0,B.i),s),s,s,s)
x=this.a
u=x.e
x=B.b.q(u===$?x.e=x.a.d:u)
v=e.b
if(v==null)v=A.a([],y.b)
x=J.bO(v,new C.cUS(x.toLowerCase()))
t=A.G(x,x.$ti.i("J.E"))
x=t.length
if(x===0)return D.aPE
return A.jl(!0,s,s,new C.cUT(t),x,s,s,s,D.b5v,s,s,B.B)},
$S:z+5}
C.cUR.prototype={
$0(){var x=this.a
return x.l(new C.cUQ(x))},
$S:0}
C.cUQ.prototype={
$0(){var x=this.a
return x.d=C.a2P(x.a.c.a)},
$S:0}
C.cUS.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.a.toLowerCase(),x)||B.b.k(d.b.toLowerCase(),x)||B.b.k(d.c.toLowerCase(),x)},
$S:z+6}
C.cUT.prototype={
$2(d,e){var x=null,w=this.a[e],v=A.p(18),u=A.p(18),t=A.ah(B.a0,1),s=y.p,r=A.a([A.d(w.a,x,x,x,x,x,F.ef,x,x,x)],s),q=w.c
if(q.length!==0)B.c.v(r,A.a([B.aa,A.d(q,x,x,x,x,x,D.e0Y,x,x,x)],s))
r.push(B.M)
r.push(A.d(w.b,x,3,B.x,x,x,A.af(x,x,B.f.j(0.65),x,x,x,x,x,x,x,x,13.5,x,x,B.q,x,1.5,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.aA(!1,v,!0,A.r(x,A.x(r,B.n,x,B.d,B.e,0,B.i),B.h,x,x,new A.u(B.y,x,t,u,x,x,B.k),x,x,x,B.bo,B.el,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.cUP(d,w),x,x,x,x,x,x,x)},
$S:208}
C.cUP.prototype={
$0(){var x=null
return A.dk(B.y,x,new C.cUO(this.b),x,this.a,!0,!0,!0,B.pw,x,x,!1,!1,y.H)},
$S:0}
C.cUO.prototype={
$1(d){var x=null,w=this.a
return new A.ac(x,A.ab(d,B.T,y.w).w.a.b*0.82,A.bn(!0,x,A.a([A.d(w.c,x,x,x,x,x,D.aw_,x,x,x),B.M,A.d(w.a,x,x,x,x,x,B.k1,x,x,x),B.K,L.jo(w.b,x,x,A.af(x,x,B.f.j(0.88),x,x,x,x,x,x,x,x,15.5,x,x,B.q,x,1.65,!0,x,x,x,x,x,x,x,x),x)],y.p),x,x,A6.a0p,x,x,B.B,!1),x)},
$S:129}
C.bNU.prototype={
$0(){A.cl("jurisprudencia_profunda")
return Y.ewZ(this.a.c)},
$S:z+7};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eO2","jW",8)
x(C,"eO1","evy",9)
var v
w(v=C.aij.prototype,"gah2","p_",2)
w(v,"gbB4","Qv",2)
w(v,"gbzk","aEh",3)
w(v,"gb94","b95",3)})();(function inheritance(){var x=a.inheritMany
x(A.Q,[C.EE,C.tm,C.mM])
x(A.c0,[C.bI4,C.dxT,C.dxQ,C.dxR,C.dxS,C.dx_,C.dx5,C.dx6,C.bZ2,C.dDg,C.dDe,C.cij,C.ciA,C.ciB,C.cim,C.ciq,C.cUW,C.cUS,C.cUO])
x(A.cM,[C.dx4,C.dDf,C.cii,C.cin,C.cUX,C.cUT])
x(A.cm,[C.dx2,C.dx3,C.bZ3,C.dDc,C.dDd,C.bMJ,C.bMK,C.cpo,C.ciD,C.cik,C.civ,C.ciw,C.cix,C.cis,C.cit,C.ciu,C.cir,C.cic,C.cib,C.cid,C.cie,C.ci9,C.cia,C.cif,C.ci7,C.ci8,C.cig,C.ci5,C.ci6,C.cih,C.ci3,C.ci4,C.ciz,C.ciy,C.ciC,C.cil,C.cio,C.cip,C.cUV,C.cUU,C.cUR,C.cUQ,C.cUP,C.bNU])
x(A.a_,[C.afz,C.R0,C.aO6,C.aUE,C.adj])
x(A.Y,[C.aii,C.am6])
x(A.a7,[C.aij,C.aTX])})()
A.bE(b.typeUniverse,JSON.parse('{"aii":{"Y":[],"m":[]},"am6":{"Y":[],"m":[]},"afz":{"a_":[],"m":[]},"R0":{"a_":[],"m":[]},"aO6":{"a_":[],"m":[]},"aUE":{"a_":[],"m":[]},"aij":{"a7":["aii"]},"aTX":{"a7":["am6"]},"adj":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{O:x("q<F>"),k:x("q<fT>"),t:x("q<V<c,@>>"),s:x("q<c>"),X:x("q<EE>"),p:x("q<m>"),b:x("q<tm>"),D:x("L<V<c,@>>"),a:x("L<c>"),l:x("L<tm>"),j:x("L<@>"),P:x("V<c,@>"),w:x("d7"),h:x("+itens,total(L<EE>,o)"),N:x("c"),_:x("EE"),d:x("R<mM>"),R:x("tm"),q:x("ff"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ecE=new A.E("Nenhum item retornou da base agora nesta cole\xe7\xe3o.",null,B.bM,B.I,null,null,null,null,null,null,null)
D.deQ=new A.B(K.iH,D.ecE,null)
D.aPE=new A.cU(B.w,null,null,D.deQ,null)
D.b3N=new A.O(16,10,8,0)
D.b5v=new A.O(24,0,24,60)
D.b5D=new A.O(24,18,24,40)
D.b5M=new A.O(24,8,24,14)
D.ebg=new A.E("S\xfamulas",null,M.fk,null,null,null,null,null,null,null,null)
D.ehr=new A.E("Vinculantes, STF, STJ, TST, TSE e STM",null,Q.f3,null,null,null,B.x,null,1,null,null)
D.csy=x([D.ebg,D.ehr],y.p)
D.aY6=new A.ea(B.B,B.d,B.e,B.n,null,B.i,null,0,D.csy,null)
D.b7e=new A.aO(1,B.P,D.aY6,null)
D.edR=new A.E("Filtros",null,M.fk,null,null,null,null,null,null,null,null)
D.b7f=new A.aO(1,B.P,D.edR,null)
D.emR=new A.E("Mais cole\xe7\xf5es",null,M.fk,null,null,null,null,null,null,null,null)
D.b8e=new A.aO(1,B.P,D.emR,null)
D.a2P=new A.hY(24,null,null,null,null,B.f,null,null,null)
D.a2T=new A.a4(B.c9,24,B.aj,null,null,null)
D.a2Y=new A.a4(B.DZ,null,B.f,null,null,null)
D.buL=new A.a4(B.lp,40,B.a2,null,null,null)
D.c4X=x([B.n8,B.aj],y.O)
D.bYg=new A.aY(B.a8,B.aB,B.Q,D.c4X,null,null)
D.fi0=new C.mM("SUMULAS_VINCULANTES","Vinculantes","Vinculantes para todo o Judici\xe1rio e Administra\xe7\xe3o P\xfablica",B.en,"STF",E.aeY,"S\xfamulas Vinculantes","SV","cf88",64,B.o)
D.fhW=new C.mM("SUMULAS_STF","STF","Supremo Tribunal Federal, jurisprud\xeancia constitucional",B.e8,"STF",E.mu,"S\xfamulas do STF","STF","cf88",736,B.aj)
D.fhS=new C.mM("SUMULAS_STJ","STJ","Superior Tribunal de Justi\xe7a, uniformiza\xe7\xe3o infraconstitucional",B.c_,"STJ",E.mu,"S\xfamulas do STJ","STJ","cpc",676,B.bj)
D.fhV=new C.mM("SUMULAS_TST","TST","Tribunal Superior do Trabalho, Direito e Processo do Trabalho",B.ib,"TST",E.mu,"S\xfamulas do TST","TST","clt",463,B.f6)
D.fhZ=new C.mM("SUMULAS_TSE","TSE","Tribunal Superior Eleitoral, Direito Eleitoral",B.nw,"TSE",E.mu,"S\xfamulas do TSE","TSE","ce",73,B.jE)
D.fi_=new C.mM("SUMULAS_STM","STM","Superior Tribunal Militar, Direito Penal e Processual Militar",B.Ob,"STM",E.mu,"S\xfamulas do STM","STM","cpm",18,B.xw)
D.fhX=new C.mM("PRONTAS_STF","Jurisprud\xeancias prontas, STF","Colet\xe2neas tem\xe1ticas do Supremo Tribunal Federal",B.c9,null,B.t,"","","default",0,B.aj)
D.fhT=new C.mM("PRONTAS_STJ","Jurisprud\xeancias prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a",B.c9,null,B.t,"","","default",0,B.aj)
D.fhY=new C.mM("INFORMATIVOS_STJ","Informativos do STJ","Boletins peri\xf3dicos com os principais julgados do STJ",B.bW,null,B.t,"","","default",0,B.aj)
D.fhQ=new C.mM("INFORMATIVOS_STF","Informativos do STF","Boletins peri\xf3dicos com os principais julgados do STF",B.bW,null,B.t,"","","default",0,B.aj)
D.fhU=new C.mM("TESES_STJ","Jurisprud\xeancia em Teses, STJ","Teses consolidadas do STJ organizadas por edi\xe7\xe3o e ramo do direito",O.O4,null,B.t,"","","default",0,B.aj)
D.fhR=new C.mM("TESES_STF","Jurisprud\xeancia em Teses, STF","Teses consolidadas do STF organizadas por edi\xe7\xe3o e ramo do direito",O.O4,null,B.t,"","","default",0,B.aj)
D.a74=x([D.fi0,D.fhW,D.fhS,D.fhV,D.fhZ,D.fi_,D.fhX,D.fhT,D.fhY,D.fhQ,D.fhU,D.fhR],A.K("q<mM>"))
D.c8D=x(["vigente","cancelada","alterada","superada","parcialmente_cancelada","pendente_publicacao"],y.s)
D.eno=new A.E("Nenhuma s\xfamula encontrada com esses filtros.",null,B.bM,B.I,null,null,null,null,null,null,null)
D.dfA=new A.B(K.iH,D.eno,null)
D.aPA=new A.cU(B.w,null,null,D.dfA,null)
D.dPa=new U.acG(D.aPA,!1,null)
D.e8S=new A.E("S\xfamula copiada",null,null,null,null,null,null,null,null,null,null)
D.dQp=new A.ef(D.e8S,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.dRR=new C.adj("STF",null)
D.dRS=new C.adj("STJ",null)
D.dWc=new A.t(!0,B.a2,null,null,null,null,12.5,B.q,null,null,null,null,1.375,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZA=new A.t(!0,B.f,null,null,null,null,24,B.fe,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZX=new A.t(!0,B.aj,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0Y=new A.t(!0,B.aj,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aw_=new A.t(!0,I.fH,null,null,null,null,11,B.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2e=new A.t(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9u=new A.E("Fonte oficial",null,null,null,null,null,null,null,null,null,null)
D.ec2=new A.E("Limpar tudo",null,null,null,null,null,null,null,null,null,null)
D.eec=new A.E("Situa\xe7\xe3o",null,F.ef,null,null,null,null,null,null,null,null)
D.egf=new A.E("Esta cole\xe7\xe3o ainda n\xe3o retornou da base.",null,B.bz,B.I,null,null,null,null,null,null,null)
D.egU=new A.E("S\xfamulas",null,B.is,null,null,null,B.x,null,1,null,null)
D.eha=new A.E("Ramo do Direito",null,F.ef,null,null,null,null,null,null,null,null)
D.ehH=new A.E("Artigos relacionados",null,F.ef,null,null,null,null,null,null,null,null)
D.ekm=new A.E("Limpar filtros",null,null,null,null,null,null,null,null,null,null)
D.ekD=new A.E("Confira a conex\xe3o e tente de novo.",null,B.bM,B.I,null,null,null,null,null,null,null)
D.elr=new A.E("Tentar carregar mais",null,null,null,null,null,null,null,null,null,null)
D.enH=new A.E("N\xe3o consegui carregar as s\xfamulas agora.",null,B.U5,B.I,null,null,null,null,null,null,null)
D.fdv=new A.z("voltar-topo-sumulas",A.K("z<c>"))
D.fhu=new C.afz(null,null,null)})()};
(a=>{a["S2aQyO7hHq+URHej6kmyUEUAuPc="]=a.current})($__dart_deferred_initializers__);