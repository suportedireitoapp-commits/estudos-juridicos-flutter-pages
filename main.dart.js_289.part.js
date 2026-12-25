((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,L,M,N,V,W,X,Y,O,P,F,C={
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
case"parcialmente_cancelada":x=B.bT
break
case"pendente_publicacao":x=A9.cp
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
if(y.j.b(l)){o=J.bB(l,C.eO3(),y.N).bE(0,new C.bI8())
o=A.G(o,o.$ti.i("J.E"))}else o=B.t
return new C.EF(k,j,i,x,w,v,u,t,s,r,q,p,m,o)},
dTQ(d,e,f,g,h,i,j){var x,w,v,u,t,s,r=f.f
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
u=C.dTQ(r.a0("sumulas").aD(0,"id"),d,e,g,h,i,j).lO(0,B.ng).aF(0,B.dX)
x=3
return A.b(u,$async$apJ)
case 3:t=l
r=C.dTQ(r.a0("sumulas").aD(0,"tribunal,tipo,numero,numero_proposta,titulo,enunciado,situacao,observacao,data_publicacao,referencia,fonte_url,orgao,ramo,artigos_relacionados"),d,e,g,h,i,j).cc(0,"tribunal",!0).cc(0,"tipo",!0).pL(0,"numero",!0,!1).pL(0,"numero_proposta",!0,!1).jw(f,f+50-1).aF(0,B.dX)
q=J
p=y.j
x=4
return A.b(r,$async$apJ)
case 4:r=q.dw(p.a(l),y.P)
u=A.N(r).i("aa<b0.E,EF>")
s=A.G(new A.aa(r,C.eO2(),u),u.i("at.E"))
v=new A.aQ8(s,A.e8(J.eks(t)))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$apJ,w)},
dBF(d){var x=0,w=A.l(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$dBF=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:k=$.b_().b
k===$&&A.f()
u=A.au(y.N)
t=y.j,s=y.P,r=0
case 3:q=r+1000
p=C.dTQ(k.a0("sumulas").aD(0,"ramo"),"",d,"","","","").jw(r,q-1).aF(0,B.dX)
j=J
i=t
x=6
return A.b(p,$async$dBF)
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
return A.k($async$dBF,w)},
a2Q(d){var x=0,w=A.l(y.l),v,u,t
var $async$a2Q=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=$.b_().b
u===$&&A.f()
u=new C.dxU(u)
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
return A.b(u.$5$campoEq$ordem$valorEq("jurisprudencia_prontas","titulo, ramo, assunto, query_url","tribunal","ramo",B.b.cK(d,"STF")?"STF":"STJ"),$async$a2Q)
case 11:u=t.bB(f,new C.dxR(),y.R)
u=A.G(u,u.$ti.i("at.E"))
v=u
x=1
break
case 7:case 8:t=J
x=12
return A.b(u.$4$ascendente$ordem(B.b.cK(d,"STF")?"informativos_stf":"informativos_stj","edicao, processo, tema, ramo_direito, destaque, inteiro_teor",!1,"edicao"),$async$a2Q)
case 12:u=t.bB(f,new C.dxS(),y.R)
u=A.G(u,u.$ti.i("at.E"))
v=u
x=1
break
case 9:case 10:t=J
x=13
return A.b(u.$6$ascendente$campoEq$ordem$valorEq("jurisprudencia_teses_edicoes","edicao, titulo, ramo, total_teses",!1,"tribunal","edicao",B.b.cK(d,"STF")?"STF":"STJ"),$async$a2Q)
case 13:u=t.bB(f,new C.dxT(),y.R)
u=A.G(u,u.$ti.i("at.E"))
v=u
x=1
break
case 4:v=A.a([],y.b)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a2Q,w)},
dTh(d,e){var x,w=e.a
A:{if("PRONTAS_STF"===w){x=D.dRS
break A}if("PRONTAS_STJ"===w){x=D.dRT
break A}if("TESES_STF"===w){x=B.Tg
break A}if("TESES_STJ"===w){x=B.Th
break A}x=B.b.O(w,"SUMULAS")
if(x){x=new C.aUG(e,"",null)
break A}x=new C.am6(e,"",null)
break A}x=A.bk(new C.dx0(x),null,y.z)
A.ad(d,!1).ai(x)},
e7T(d){var x=null,w=y.d,v=A.G(new A.R(D.a72,new C.dx6(),w),w.i("J.E"))
A.dl(B.x,x,new C.dx7(v,d),x,d,!0,!0,!0,B.Hj,x,x,!1,!1,y.H)},
e9r(d,e){var x=null,w=B.x.j(0.7),v=A.p(16),u=A.ah(B.f.j(0.12),1),t=A.p(16),s=A.al(d.e,d.Q,x,x,x,26),r=A.d(d.b,x,1,B.y,x,x,F.ef,x,x,x),q=d.z,p=d.c,o=y.p
return A.r(x,A.aA(!1,t,!0,new A.B(B.ho,A.M(A.a([new A.ac(48,48,s,x),B.U,A.Z(A.x(A.a([r,B.cB,A.d(q>0?""+q+" s\xfamulas \xb7 "+p:p,x,2,B.y,x,x,P.f3,x,x,x)],o),B.n,x,B.al,B.e,0,B.i),1),B.O,R.ie],o),B.j,x,B.d,B.e,0,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,e,x,x,x,x,x,x,x),B.h,x,Q.tA,new A.u(w,x,u,v,x,x,B.k),x,x,x,B.bP,x,x,x,x)},
eIA(d){var x=null
return A.dl(B.x,x,new C.dDh(d),x,d,!0,!0,!0,B.Hj,x,x,!1,!1,y.H)},
ewy(){return new C.R0(null)},
EF:function EF(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
bI8:function bI8(){},
tm:function tm(d,e,f){this.a=d
this.b=e
this.c=f},
mL:function mL(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dxU:function dxU(d){this.a=d},
dxR:function dxR(){},
dxS:function dxS(){},
dxT:function dxT(){},
dx0:function dx0(d){this.a=d},
dx6:function dx6(){},
dx7:function dx7(d,e){this.a=d
this.b=e},
dx5:function dx5(d,e){this.a=d
this.b=e},
dx3:function dx3(d){this.a=d},
dx4:function dx4(d,e,f){this.a=d
this.b=e
this.c=f},
afz:function afz(d,e,f){this.c=d
this.d=e
this.a=f},
bZ6:function bZ6(){},
bZ7:function bZ7(d,e,f){this.a=d
this.b=e
this.c=f},
dDh:function dDh(d){this.a=d},
dDg:function dDg(d){this.a=d},
dDd:function dDd(d){this.a=d},
dDe:function dDe(d){this.a=d},
dDf:function dDf(d,e){this.a=d
this.b=e},
R0:function R0(d){this.a=d},
bMN:function bMN(d){this.a=d},
bMO:function bMO(d){this.a=d},
aO8:function aO8(d,e){this.c=d
this.a=e},
cpr:function cpr(d){this.a=d},
aUG:function aUG(d,e,f){this.c=d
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
ciG:function ciG(d){this.a=d},
cin:function cin(d,e){this.a=d
this.b=e},
ciy:function ciy(d){this.a=d},
ciz:function ciz(d,e){this.a=d
this.b=e},
ciA:function ciA(d,e){this.a=d
this.b=e},
civ:function civ(d){this.a=d},
ciw:function ciw(d,e){this.a=d
this.b=e},
cix:function cix(d,e){this.a=d
this.b=e},
ciu:function ciu(d){this.a=d},
cim:function cim(d){this.a=d},
cil:function cil(d){this.a=d},
cif:function cif(d,e){this.a=d
this.b=e},
cie:function cie(){},
cig:function cig(d){this.a=d},
cih:function cih(d,e){this.a=d
this.b=e},
cic:function cic(d){this.a=d},
cid:function cid(){},
cii:function cii(d,e,f){this.a=d
this.b=e
this.c=f},
cia:function cia(d,e){this.a=d
this.b=e},
cib:function cib(){},
cij:function cij(d,e){this.a=d
this.b=e},
ci8:function ci8(d){this.a=d},
ci9:function ci9(){},
cik:function cik(d,e,f){this.a=d
this.b=e
this.c=f},
ci6:function ci6(d,e){this.a=d
this.b=e},
ci7:function ci7(){},
ciC:function ciC(d){this.a=d},
ciD:function ciD(d){this.a=d},
ciB:function ciB(){},
ciE:function ciE(d){this.a=d},
ciF:function ciF(d){this.a=d},
cip:function cip(d){this.a=d},
ciq:function ciq(d){this.a=d},
cio:function cio(d,e){this.a=d
this.b=e},
cit:function cit(d,e){this.a=d
this.b=e},
cir:function cir(d,e){this.a=d
this.b=e},
cis:function cis(d){this.a=d},
am6:function am6(d,e,f){this.c=d
this.d=e
this.a=f},
aTZ:function aTZ(){var _=this
_.e=_.d=$
_.c=_.a=null},
cUY:function cUY(d){this.a=d},
cUZ:function cUZ(d){this.a=d},
cUX:function cUX(d,e){this.a=d
this.b=e},
cV_:function cV_(d){this.a=d},
cUU:function cUU(d){this.a=d},
cUT:function cUT(d){this.a=d},
cUV:function cUV(d){this.a=d},
cUW:function cUW(d){this.a=d},
cUS:function cUS(d,e){this.a=d
this.b=e},
cUR:function cUR(d){this.a=d},
adj:function adj(d,e){this.c=d
this.a=e},
bNY:function bNY(d){this.a=d}},D,Z,Q,R,E,A_,A0,H,A1,A2,S,A3,A4,I,A5,A6,A7,T,A8,A9,Aa,Ab,Ac,Ad,Ae,Af,U,Ag,Ah,K
J=c[1]
A=c[0]
B=c[2]
G=c[242]
L=c[232]
M=c[366]
N=c[364]
V=c[359]
W=c[280]
X=c[246]
Y=c[9]
O=c[720]
P=c[487]
F=c[413]
C=a.updateHolder(c[8],C)
D=c[715]
Z=c[279]
Q=c[274]
R=c[596]
E=c[727]
A_=c[196]
A0=c[207]
H=c[228]
A1=c[188]
A2=c[177]
S=c[718]
A3=c[717]
A4=c[719]
I=c[340]
A5=c[558]
A6=c[243]
A7=c[358]
T=c[148]
A8=c[724]
A9=c[277]
Aa=c[721]
Ab=c[722]
Ac=c[725]
Ad=c[726]
Ae=c[693]
Af=c[130]
U=c[716]
Ag=c[459]
Ah=c[723]
K=c[454]
C.EF.prototype={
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
C.mL.prototype={}
C.afz.prototype={
A(d){var x,w,v,u=null,t=A.ab(d,B.T,y.w).w.a.a>=1024?56:16,s=A.a([],y.p)
for(x=B.c.gS(D.a72),w=new A.j8(x,new C.bZ6());w.t();){v=x.gC(0)
s.push(C.e9r(v,new C.bZ7(this,v,d)))}return A.bn(!0,u,s,this.c,u,new A.O(t,12,t,32),u,u,B.B,!1)}}
C.R0.prototype={
A(d){var x=null,w=G.dZ(d)?64:x,v=G.dZ(d)?A.fc(x,new C.bMN(d)):x
return A.by(A.eY(A.a([A.b5(x,x,x,x,D.a2Y,x,x,new C.bMO(d),x,x,x,"Mais cole\xe7\xf5es",x)],y.p),B.L,x,x,x,x,D.a2P,v,w,x,D.egX,64),B.L,D.fhx,x,x,x)}}
C.aO8.prototype={
A(d){var x=null,w=A.ab(d,B.T,y.w).w,v=A.zk(d),u=this.c,t=u.Q,s=y.O,r=y.p
return A.r(x,new A.aN(B.V,x,B.Z,B.v,A.a([A.cZ(0,new Af.a5y(u.y,w.a.a>=1024,x),x,0,0,0),A.cZ(0,new A.co(new A.u(x,x,x,x,x,new A.aY(B.a8,B.aB,B.Q,A.a([A.aI(t,B.C,0.62).j(0.94),A.aI(t,B.C,0.42).j(0.74),t.j(0.3)],s),x,x),B.k),B.aG,x,x),x,0,0,0),A.bd(0,new A.co(new A.u(x,x,x,x,x,new A.aY(B.aT,B.b4,B.Q,A.a([t.j(0),t.j(0.88)],s),x,x),B.k),B.aG,x,x),120,x,0,0,x,x),A.ch(!1,new A.B(U.a0a,A.x(A.a([A.M(A.a([new A.dL(new C.cpr(d),"Voltar",x)],r),B.j,x,B.d,B.e,0,x,x),B.bF,new A.ac(260,x,A.x(A.a([A.d(u.x.toUpperCase(),x,x,x,x,x,U.aw4,x,x,x),B.ah,A.d(u.w.toUpperCase(),x,x,x,x,x,A.af(x,x,B.f.j(0.9),x,x,x,x,x,x,x,x,14,x,x,B.Y,x,1.25,!0,x,0.6,x,x,x,x,x,x),x,x,x),B.ah,A.d(""+u.z+" s\xfamulas \xb7 "+u.c,x,2,B.y,x,x,A.af(x,x,B.f.j(0.8),x,x,x,x,x,x,x,x,11,x,x,x,x,1.3,!0,x,x,x,x,x,x,x,x),x,x,x)],r),B.n,x,B.d,B.e,0,B.i),x)],r),B.n,x,B.d,B.e,0,B.i),x),B.W,!0)],r),x),B.a1,x,x,Ag.x4,x,v,x,x,x,x,x,x)}}
C.aUG.prototype={
A(d){var x=null,w=this.c
return A.by(x,B.L,new C.aii(w,this.d,new C.aO8(w,x),x),x,x,x)}}
C.aii.prototype={
K(){var x=null
return new C.aij(A.i9(0,!0,x,x),A.kf(!0,x,!0,!0,x,x,!1),A.a([],y.X),A.a([],y.s))}}
C.aij.prototype={
gBu(){var x,w=this.e
if(w===$){x=this.a.d
w=this.e=new A.ci(new A.el(x,B.dB,B.cs),$.aD())}return w},
gaBd(){return B.b.q(this.gBu().a.a).length!==0||this.ax.length!==0||this.ay.length!==0},
a2(){var x=this
x.a7()
x.d.af(0,new C.ciG(x))
x.p_()
x.ZR()},
p(){var x=this,w=x.r
if(w!=null)w.T(0)
x.d.p()
w=x.gBu()
w.a1$=$.aD()
w.Y$=0
x.f.p()
x.a5()},
ZR(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$ZR=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(C.dBF(t.a.c),$async$ZR)
case 6:s=e
if(t.c!=null)t.l(new C.cin(t,s))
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
return A.k($async$ZR,w)},
p_(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$p_=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=++s.at
s.l(new C.ciy(s))
u=4
p=s.a.c
o=s.gBu().a.a
n=s.ax
x=7
return A.b(C.apJ(o,p,0,s.ay,n,"",""),$async$p_)
case 7:r=e
if(s.c==null||!J.A(l,s.at)){x=1
break}s.l(new C.ciz(s,r))
u=2
x=6
break
case 4:u=3
k=t.pop()
q=A.a1(k)
if(s.c==null||!J.A(l,s.at)){x=1
break}s.l(new C.ciA(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$p_,w)},
Qw(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Qw=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.z||s.Q||J.aq(s.w)>=s.y||s.as!=null){x=1
break}r=s.at
s.l(new C.civ(s))
u=4
o=s.a.c
n=J.aq(s.w)
m=s.gBu().a.a
l=s.ax
x=7
return A.b(C.apJ(m,o,n,s.ay,l,"",""),$async$Qw)
case 7:q=e
if(s.c==null||!J.A(r,s.at)){x=1
break}s.l(new C.ciw(s,q))
u=2
x=6
break
case 4:u=3
j=t.pop()
p=A.a1(j)
if(s.c==null||!J.A(r,s.at)){x=1
break}s.l(new C.cix(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Qw,w)},
aEi(){var x=this
x.gBu().cd(0,B.bL)
x.l(new C.ciu(x))
x.p_()},
b94(){var x=null,w=this.c
w.toString
A.dl(B.x,x,new C.cim(this),x,w,!0,!0,!0,B.Hj,x,x,!1,!1,y.H)},
A(d){var x,w,v,u=this,t=null,s="Buscar n\xfamero, tema, ramo ou artigo",r=A.ab(d,B.T,y.w).w.a.a>=1024?56:16,q=u.ax.length!==0||u.ay.length!==0,p=u.d,o=y.p,n=A.a([],o)
n.push(new H.da(u.a.e,t))
x=u.gBu()
w=A.af(t,t,B.f.j(0.5),t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t)
v=x.a.a.length===0?t:A.b5(t,t,t,t,A3.Ew,t,t,new C.ciC(u),t,t,t,"Limpar busca",t)
v=A.Z(A.cT(t,B.t,!1,t,!0,B.v,t,A.cW(),x,t,t,t,t,t,2,A.eb(t,new A.cb(4,A.p(999),B.A),t,t,t,t,t,t,!0,t,t,t,t,t,t,B.x,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,w,s,t,t,t,t,t,t,t,t,t,t,!0,!0,!1,t,S.OD,t,t,t,t,t,t,v,t,t,t,t,t,t),B.H,!0,t,t,!0,t,!1,u.f,B.aH,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new C.ciD(u),t,new C.ciE(u),t,!1,t,t,!1,t,!0,t,B.ak,t,t,t,t,t,t,t,t,t,t,t,B.bz,!0,B.ag,t,B.aQ,t,B.jY,t,t),1)
x=q?B.aj.j(0.28):B.x
w=A.ah(q?B.aj:B.a0,1)
n.push(new H.da(new A.B(new A.O(r,14,r,10),A.M(A.a([v,B.O,A.bA(t,!0,t,A.aA(!1,t,!0,A.r(t,A.al(A4.O3,q?I.fH:B.f,t,t,t,22),B.h,t,t,new A.u(x,t,w,t,t,t,B.ad),t,48,t,t,t,t,t,48),B.b1,!0,t,t,t,t,t,t,t,t,t,t,t,u.gb93(),t,t,t,t,t,t,t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,"Filtros de situa\xe7\xe3o e ramo",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a7,t)],o),B.j,t,B.d,B.e,0,t,t),t),t))
if(u.z)x="Carregando s\xfamulas..."
else{x=u.y
w=x===1?"s\xfamula":"s\xfamulas"
w=""+x+" "+w
x=w}x=A.a([A.Z(A.d(x,t,t,t,t,t,A5.Ix,t,t,t),1)],o)
if(u.gaBd())x.push(A.dq(D.ekp,t,t,t,u.gbzj(),t,t))
n.push(new H.da(new A.B(new A.O(r,4,r,8),A.M(x,B.j,t,B.d,B.e,0,t,t),t),t))
n.push(u.bl7(r))
n=A0.PU(H.nO(t,p,B.fY,t,n),t,u.gah2())
x=u.a.c.Q
return new A.aN(B.V,t,B.Z,B.v,A.a([n,A1.H3("sumulas-vade",x,320,new C.ciF(u),t,s,p),A2.a5d(D.fdy,x,24,p)],o),t)},
a1p(d,e,f){var x=null,w=A.d(d,x,x,x,x,x,x,x,x,x)
return new A.B(A7.iF,A6.iG(B.x,x,w,x,A.af(x,x,e?O.Ys:B.f,x,x,x,x,x,x,x,x,13,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),new C.cip(f),e,I.fH,new A.bg(A.p(999),B.A),!1,B.bq),x)},
bl7(d){var x,w,v,u=this,t=null
if(u.z){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.ap(18,18)
x.push(A.r(t,t,B.h,t,t,new A.u(B.x,t,t,new A.ay(v,v,v,v),t,t,B.k),t,84,t,B.bP,t,t,t,t))}return new A.ip(new A.O(d,0,d,0),new A.r0(A.aD6(x,!0,!0,!0),t),t)}if(u.as!=null&&J.bF(u.w))return T.Zh(A.aR(new A.B(K.iH,A.x(A.a([D.buJ,B.z,D.enK,B.M,D.ekG,B.K,A.cp(B.cP,t,u.gah2(),t)],y.p),B.j,t,B.d,B.E,0,B.i),t),t,t,t),!1)
if(J.bF(u.w))return D.dPb
x=J.aq(u.w)
v=J.aq(u.w)<u.y||u.as!=null?1:0
return new A.ip(new A.O(d,0,d,70),new A.r0(new A.oR(new C.ciq(u),x+v,!0,!0,!0,0,A.x5(),t),t),t)},
bi0(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=d.r,k=C.e8s(l),j=d.c
if(j==null)j=d.d
x=j==null?"PSV":A.n(j)
switch(d.b){case"vinculante":w="VINC"
break
case"proposta_vinculante":w="PSV"
break
default:w=d.a
break}v=d.gnE()
u=C.dMj(l)
t=B.x.j(0.7)
s=A.p(16)
r=A.ah(B.f.j(0.12),1)
q=A.p(16)
p=A.p(12)
o=y.p
p=A.r(m,A.x(A.a([A.de(B.w,new A.B(Aa.yc,A.d(x,m,1,m,m,m,D.e2g,m,m,m),m),B.h,B.aN),B.aD,A.d(w,m,1,m,m,m,A.af(m,m,B.f.j(0.85),m,m,m,m,m,m,m,m,8,m,m,B.Y,m,1,!0,m,1.2,m,m,m,m,m,m),m,m,m)],o),B.j,m,B.al,B.e,0,B.i),B.h,m,m,new A.u(m,m,m,p,m,D.bYe,B.k),m,48,m,m,m,m,m,48)
w=A.Bm(B.cl,m,m,2,B.y,m,m,!0,m,A.bz(A.a([A.bz(m,m,m,m,m,m,m,m,m,V.bS,d.gnE()),Ab.Ib,A.bz(m,m,m,m,m,m,m,m,m,m,d.f)],y.k),m,m,m,m,m,m,m,m,D.dWd,m),B.ag,m,m,B.aR,B.bN)
l=A.a([C.dMj(l)],y.s)
n=d.as
if(n.length!==0)l.push(n)
n=d.at
if(n.length!==0)l.push(B.c.gN(n))
return A.bA(m,!0,m,A.r(m,A.aA(!1,q,!0,new A.B(B.ho,A.M(A.a([p,B.U,A.Z(A.x(A.a([w,B.aa,A.d(B.c.a3(l," \xb7 "),m,1,B.y,m,m,A.af(m,m,k,m,m,m,m,m,m,m,m,11.5,m,m,B.q,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),B.n,m,B.al,B.e,0,B.i),1),B.O,R.ie],o),B.j,m,B.d,B.e,0,m,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.cio(this,d),m,m,m,m,m,m,m),B.h,m,Q.tA,new A.u(t,m,r,s,m,m,B.k),m,m,m,B.bP,m,m,m,m),!1,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,v+", "+u,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.a7,m)},
ah3(d,e){var x=null,w=e.j(0.14),v=A.p(999)
return A.r(x,A.d(d,x,x,x,x,x,A.af(x,x,e,x,x,x,x,x,x,x,x,11,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.u(w,x,x,v,x,x,B.k),x,x,x,x,B.h5,x,x,x)},
bmt(d){var x=null,w=this.c
w.toString
A.dl(B.x,x,new C.cit(this,d),x,w,!0,!0,!0,B.pw,x,x,!1,!1,y.H)},
a1B(d,e){var x=null
return new A.B(B.fK,A.x(A.a([A.d(d.toUpperCase(),x,x,x,x,x,D.avY,x,x,x),B.aa,L.jn(e,x,x,A.af(x,x,B.f.j(0.82),x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),x)],y.p),B.n,x,B.d,B.e,0,B.i),x)}}
C.am6.prototype={
K(){return new C.aTZ()}}
C.aTZ.prototype={
A(d){var x,w=this,v=null,u=G.dZ(d)?64:v,t=G.dZ(d)?A.fc(v,new C.cUY(d)):v
u=A.eY(v,B.L,v,v,v,v,D.a2P,t,u,v,A.d(w.a.c.b,v,1,B.y,v,v,Ah.awO,v,v,v),64)
t=A.af(v,v,B.f.j(0.5),v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v)
t=A.cT(v,B.t,!1,v,!0,B.v,v,A.cW(),v,v,v,v,v,v,2,A.eb(v,new A.cb(4,A.p(999),B.A),v,v,v,v,v,v,!0,v,v,v,v,v,v,B.x,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,t,"Buscar nesta cole\xe7\xe3o",v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,S.OD,v,v,v,v,v,v,v,v,v,v,v,v,v),B.H,!0,v,v,!0,v,!1,v,B.aH,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,new C.cUZ(w),v,v,v,!1,v,v,!1,v,!0,v,B.ak,v,v,v,v,v,v,v,v,v,v,v,B.bz,!0,B.ag,v,B.aQ,v,v,v,v)
x=w.d
if(x===$)x=w.d=C.a2Q(w.a.c.a)
return A.by(u,B.L,A.x(A.a([new A.B(D.b5K,t,v),A.Z(A.rN(new C.cV_(w),x,y.l),1)],y.p),B.j,v,B.d,B.e,0,B.i),v,v,v)}}
C.adj.prototype={
A(d){return new A.cF("Pesquisas prontas "+this.c,A.dWn(),new C.bNY(this),null)}}
var z=a.updateTypes(["tm(V<c,@>)","C(mL)","a9<~>()","~()","~(mL)","m(D,fG<L<tm>>)","C(tm)","KO()","c(Q?)","EF(V<c,@>)"])
C.bI8.prototype={
$1(d){return d.length!==0},
$S:1}
C.dxU.prototype={
aXx(d,e,f,g,h,i){var x=0,w=A.l(y.D),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$6$ascendente$campoEq$ordem$valorEq=A.h(function(j,a0){if(j===1)return A.i(a0,w)
for(;;)switch(x){case 0:l=A.a([],y.t)
t=y.P,s=g!=null,r=u.a,q=i!=null,p=0
case 3:o=r.a0(d).aD(0,e)
n=p+100
k=J
x=6
return A.b((s&&q?o.a9(g,i):o).cc(0,h,f).jw(p,n-1).aF(0,B.dX),$async$$6$ascendente$campoEq$ordem$valorEq)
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
C.dxR.prototype={
$1(d){var x=J.P(d),w=C.jW(x.h(d,"titulo")),v=C.jW(x.h(d,"assunto")).length===0?C.jW(x.h(d,"ramo")):C.jW(x.h(d,"assunto"))
return new C.tm(w,v,C.jW(x.h(d,"ramo")))},
$S:z+0}
C.dxS.prototype={
$1(d){var x="destaque",w=J.P(d),v=C.jW(w.h(d,"tema")).length===0?"Informativo "+A.n(w.h(d,"edicao")):C.jW(w.h(d,"tema")),u=C.jW(w.h(d,x)).length===0?C.jW(w.h(d,"inteiro_teor")):C.jW(w.h(d,x))
return new C.tm(v,u,"Edi\xe7\xe3o "+A.n(w.h(d,"edicao"))+" \xb7 "+C.jW(w.h(d,"ramo_direito")))},
$S:z+0}
C.dxT.prototype={
$1(d){var x=J.P(d),w=A.n(x.h(d,"edicao")),v=C.jW(x.h(d,"titulo")),u=x.h(d,"total_teses")
return new C.tm("Edi\xe7\xe3o "+w+", "+v,A.n(u==null?0:u)+" teses consolidadas nesta edi\xe7\xe3o.",C.jW(x.h(d,"ramo")))},
$S:z+0}
C.dx0.prototype={
$1(d){return this.a},
$S:22}
C.dx6.prototype={
$1(d){return!B.b.O(d.a,"SUMULAS")},
$S:z+1}
C.dx7.prototype={
$1(d){return A.Dp(new C.dx5(this.a,this.b),null,!1,0.82,null,0.96,0.25)},
$S:128}
C.dx5.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=y.p
r=A.a([A.aR(A.r(s,s,B.h,s,s,new A.u(B.f.j(0.35),s,s,A.p(999),s,s,B.k),s,5,s,s,s,s,s,44),s,s,s),B.K,A.M(A.a([D.a2T,B.ae,D.b8c,A.b5(s,s,s,s,N.ea,s,s,new C.dx3(d),s,s,s,"Fechar",s)],r),B.j,s,B.d,B.e,0,s,s),B.z],r)
for(x=this.a,w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u]
r.push(C.e9r(t,new C.dx4(d,v,t)))}return A.bn(!0,s,r,e,s,B.oS,s,s,B.B,!1)},
$S:372}
C.dx3.prototype={
$0(){return A.ad(this.a,!1).bX()},
$S:0}
C.dx4.prototype={
$0(){A.ad(this.a,!1).bX()
C.dTh(this.b,this.c)},
$S:0}
C.bZ6.prototype={
$1(d){return B.b.O(d.a,"SUMULAS")},
$S:z+1}
C.bZ7.prototype={
$0(){var x=this.a.d,w=this.b
return x!=null?x.$1(w):C.dTh(this.c,w)},
$S:0}
C.dDh.prototype={
$1(d){return A.Dp(new C.dDg(this.a),null,!1,0.72,null,0.96,0.5)},
$S:128}
C.dDg.prototype={
$2(d,e){var x=null,w=y.p
return A.ch(!0,A.x(A.a([B.z,A.aR(A.r(x,x,B.h,x,x,new A.u(B.f.j(0.35),x,x,A.p(999),x,x,B.k),x,5,x,x,x,x,x,44),x,x,x),new A.B(D.b3K,A.M(A.a([D.a2T,B.ae,D.b7c,A.b5(x,x,x,x,D.a2Y,x,x,new C.dDd(d),x,x,x,"Mais cole\xe7\xf5es",x),A.b5(x,x,x,x,N.ea,x,x,new C.dDe(d),x,x,x,"Fechar",x)],w),B.j,x,B.d,B.e,0,x,x),x),A.Z(new C.afz(e,new C.dDf(d,this.a),x),1)],w),B.j,x,B.d,B.e,0,B.i),B.W,!1)},
$S:1502}
C.dDd.prototype={
$0(){return C.e7T(this.a)},
$S:0}
C.dDe.prototype={
$0(){return A.ad(this.a,!1).bX()},
$S:0}
C.dDf.prototype={
$1(d){A.ad(this.a,!1).bX()
C.dTh(this.b,d)},
$S:z+4}
C.bMN.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.bMO.prototype={
$0(){return C.e7T(this.a)},
$S:0}
C.cpr.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.ciG.prototype={
$0(){var x=this.a,w=B.c.gd3(x.d.f)
if(Math.max(w.gnC()-w.gik(),0)<700)x.Qw()},
$S:0}
C.cin.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.ciy.prototype={
$0(){var x=this.a
x.z=!0
x.as=null},
$S:0}
C.ciz.prototype={
$0(){var x=this.a,w=this.b
x.w=w.a
x.y=w.b
x.z=!1},
$S:0}
C.ciA.prototype={
$0(){var x=this.a
x.as=this.b
x.z=!1},
$S:0}
C.civ.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.ciw.prototype={
$0(){var x=this.a,w=A.G(x.w,y._),v=w
w=this.b
J.e9(v,w.a)
x.w=v
x.y=w.b
x.Q=!1},
$S:0}
C.cix.prototype={
$0(){var x=this.a
x.as=this.b
x.Q=!1},
$S:0}
C.ciu.prototype={
$0(){var x=this.a
x.ay=x.ax=""},
$S:0}
C.cim.prototype={
$1(d){return new A.jQ(new C.cil(this.a),null)},
$S:72}
C.cil.prototype={
$2(d,e){var x,w,v,u,t=null,s=A.aR(A.r(t,t,B.h,t,t,new A.u(B.f.j(0.35),t,t,A.p(999),t,t,B.k),t,5,t,t,t,t,t,44),t,t,t),r=y.p,q=A.a([D.b7d],r),p=this.a
if(p.gaBd())q.push(A.dq(D.ec4,t,t,t,new C.cif(p,e),t,t))
q.push(A.b5(t,t,t,t,N.ea,t,t,new C.cig(d),t,t,t,"Fechar",t))
q=A.M(q,B.j,t,B.d,B.e,0,t,t)
x=A.a([p.a1p("Todas",p.ax.length===0,new C.cih(p,e))],r)
for(w=0;w<6;++w){v=D.c8C[w]
x.push(p.a1p(C.dMj(v),p.ax===v,new C.cii(p,v,e)))}s=A.a([s,B.K,q,B.M,D.eef,B.X,A.cs(B.az,x,B.aM,t,8,8)],r)
if(J.cf(p.x)){q=A.a([p.a1p("Todos",p.ay.length===0,new C.cij(p,e))],r)
for(x=J.aj(p.x);x.t();){u=x.gC(x)
q.push(p.a1p(u,p.ay===u,new C.cik(p,u,e)))}B.c.v(s,A.a([B.aI,D.ehd,B.X,A.cs(B.az,q,B.aM,t,8,8)],r))}return A.ch(!0,A.dJ(A.x(s,B.n,t,B.d,B.e,0,B.i),t,B.H,t,B.oS,t,t,!1,B.B),B.W,!0)},
$S:191}
C.cif.prototype={
$0(){this.a.aEi()
this.b.$1(new C.cie())},
$S:0}
C.cie.prototype={
$0(){},
$S:0}
C.cig.prototype={
$0(){return A.ad(this.a,!1).bX()},
$S:0}
C.cih.prototype={
$0(){var x=this.a
x.l(new C.cic(x))
this.b.$1(new C.cid())
x.p_()},
$S:0}
C.cic.prototype={
$0(){return this.a.ax=""},
$S:0}
C.cid.prototype={
$0(){},
$S:0}
C.cii.prototype={
$0(){var x=this.a
x.l(new C.cia(x,this.b))
this.c.$1(new C.cib())
x.p_()},
$S:0}
C.cia.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.cib.prototype={
$0(){},
$S:0}
C.cij.prototype={
$0(){var x=this.a
x.l(new C.ci8(x))
this.b.$1(new C.ci9())
x.p_()},
$S:0}
C.ci8.prototype={
$0(){return this.a.ay=""},
$S:0}
C.ci9.prototype={
$0(){},
$S:0}
C.cik.prototype={
$0(){var x=this.a
x.l(new C.ci6(x,this.b))
this.c.$1(new C.ci7())
x.p_()},
$S:0}
C.ci6.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.ci7.prototype={
$0(){},
$S:0}
C.ciC.prototype={
$0(){var x=this.a
x.gBu().cd(0,B.bL)
x.p_()},
$S:0}
C.ciD.prototype={
$1(d){var x,w=this.a
w.l(new C.ciB())
x=w.r
if(x!=null)x.T(0)
w.r=A.cB(B.i8,w.gah2())},
$S:3}
C.ciB.prototype={
$0(){},
$S:0}
C.ciE.prototype={
$1(d){return this.a.p_()},
$S:3}
C.ciF.prototype={
$0(){var x=this.a
return A_.zw(x.d,x.f)},
$S:0}
C.cip.prototype={
$1(d){return this.a.$0()},
$S:6}
C.ciq.prototype={
$2(d,e){var x=null,w=this.a
if(e===J.aq(w.w))return new A.B(B.y0,A.aR(w.as!=null?A.cp(D.elu,x,w.gbB3(),x):A8.Kw,x,x,x),x)
return w.bi0(J.w(w.w,e))},
$S:23}
C.cio.prototype={
$0(){return this.a.bmt(this.b)},
$S:0}
C.cit.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.ab(d,B.T,y.w).w,p=A.aR(A.r(r,r,B.h,r,r,new A.u(B.f.j(0.35),r,r,A.p(999),r,r,B.k),r,5,r,r,r,r,r,44),r,r,r),o=this.a,n=this.b,m=n.r,l=y.p
m=A.a([o.ah3(n.a,I.fH),o.ah3(C.dMj(m),C.e8s(m))],l)
x=n.as
if(x.length!==0)m.push(o.ah3(x,B.b5))
p=A.a([p,B.bJ,A.cs(B.az,m,B.aM,r,6,6),B.z,A.d(n.gnE(),r,r,r,r,r,D.dZC,r,r,r)],l)
m=n.e
if(m.length!==0)B.c.v(p,A.a([B.ah,A.d(m,r,r,r,r,r,D.dZZ,r,r,r)],l))
p.push(B.bJ)
p.push(L.jn(n.f,r,r,A.af(r,r,B.f.j(0.92),r,r,r,r,r,r,r,r,16,r,r,B.q,r,1.65,!0,r,r,r,r,r,r,r,r),r))
m=n.at
if(m.length!==0){x=A.a([],l)
for(w=m.length,v=0;v<m.length;m.length===w||(0,A.I)(m),++v){u=m[v]
t=B.bT.j(0.14)
s=new A.ap(999,999)
x.push(A.r(r,A.d(u,r,r,r,r,r,new A.t(!0,B.bT,r,r,r,r,11,B.q,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r),B.h,r,r,new A.u(t,r,r,new A.ay(s,s,s,s),r,r,B.k),r,r,r,r,B.h5,r,r,r))}B.c.v(p,A.a([B.d_,D.ehK,B.M,A.cs(B.az,x,B.aM,r,6,6)],l))}p.push(B.d_)
m=n.w
if(m.length!==0)p.push(o.a1B("Situa\xe7\xe3o e observa\xe7\xe3o",m))
m=n.Q
if(m.length!==0)p.push(o.a1B("\xd3rg\xe3o",m))
m=n.x
if(m.length!==0)p.push(o.a1B("Publica\xe7\xe3o",m))
m=n.y
if(m.length!==0)p.push(o.a1B("Refer\xeancia",m))
p.push(B.z)
o=A.a([X.d_(Ac.OC,r,Ad.ax0,new C.cir(n,d),r)],l)
if(n.z.length!==0)o.push(A.fi(Ae.Ex,r,D.e9w,new C.cis(n),r))
p.push(A.cs(B.az,o,B.aM,r,10,10))
return A.ch(!0,new A.ac(r,q.a.b*0.86,A.bn(!0,r,p,r,r,D.b5A,r,r,B.B,!1),r),B.W,!0)},
$S:47}
C.cir.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.nL(new A.mv(u.gnE()+"\n\n"+u.f)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.a_(y.q).f.aJ(D.dQq)
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cis.prototype={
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
C.cUY.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.cUZ.prototype={
$1(d){var x=this.a
return x.l(new C.cUX(x,d))},
$S:3}
C.cUX.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cV_.prototype={
$2(d,e){var x,w,v,u,t,s=null
if(e.a===B.ud){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.ap(18,18)
x.push(A.r(s,s,B.h,s,s,new A.u(B.x,s,s,new A.ay(v,v,v,v),s,s,B.k),s,96,s,B.bo,s,s,s,s))}return A.bn(!0,s,x,s,s,B.kt,s,s,B.B,!1)}if(e.c!=null)return A.aR(new A.B(K.iH,A.x(A.a([D.egi,B.a6,A.cp(B.cP,s,new C.cUU(this.a),s)],y.p),B.j,s,B.d,B.E,0,B.i),s),s,s,s)
x=this.a
u=x.e
x=B.b.q(u===$?x.e=x.a.d:u)
v=e.b
if(v==null)v=A.a([],y.b)
x=J.bO(v,new C.cUV(x.toLowerCase()))
t=A.G(x,x.$ti.i("J.E"))
x=t.length
if(x===0)return D.aPB
return A.ju(!0,s,s,new C.cUW(t),x,s,s,s,D.b5s,s,s,B.B)},
$S:z+5}
C.cUU.prototype={
$0(){var x=this.a
return x.l(new C.cUT(x))},
$S:0}
C.cUT.prototype={
$0(){var x=this.a
return x.d=C.a2Q(x.a.c.a)},
$S:0}
C.cUV.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.a.toLowerCase(),x)||B.b.k(d.b.toLowerCase(),x)||B.b.k(d.c.toLowerCase(),x)},
$S:z+6}
C.cUW.prototype={
$2(d,e){var x=null,w=this.a[e],v=A.p(18),u=A.p(18),t=A.ah(B.a0,1),s=y.p,r=A.a([A.d(w.a,x,x,x,x,x,F.ef,x,x,x)],s),q=w.c
if(q.length!==0)B.c.v(r,A.a([B.aa,A.d(q,x,x,x,x,x,D.e10,x,x,x)],s))
r.push(B.M)
r.push(A.d(w.b,x,3,B.y,x,x,A.af(x,x,B.f.j(0.65),x,x,x,x,x,x,x,x,13.5,x,x,B.q,x,1.5,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.aA(!1,v,!0,A.r(x,A.x(r,B.n,x,B.d,B.e,0,B.i),B.h,x,x,new A.u(B.x,x,t,u,x,x,B.k),x,x,x,B.bo,B.el,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.cUS(d,w),x,x,x,x,x,x,x)},
$S:257}
C.cUS.prototype={
$0(){var x=null
return A.dl(B.x,x,new C.cUR(this.b),x,this.a,!0,!0,!0,B.pw,x,x,!1,!1,y.H)},
$S:0}
C.cUR.prototype={
$1(d){var x=null,w=this.a
return new A.ac(x,A.ab(d,B.T,y.w).w.a.b*0.82,A.bn(!0,x,A.a([A.d(w.c,x,x,x,x,x,D.avY,x,x,x),B.M,A.d(w.a,x,x,x,x,x,B.k1,x,x,x),B.K,L.jn(w.b,x,x,A.af(x,x,B.f.j(0.88),x,x,x,x,x,x,x,x,15.5,x,x,B.q,x,1.65,!0,x,x,x,x,x,x,x,x),x)],y.p),x,x,D.b5F,x,x,B.B,!1),x)},
$S:139}
C.bNY.prototype={
$0(){A.cm("jurisprudencia_profunda")
return Y.ewZ(this.a.c)},
$S:z+7};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eO3","jW",8)
x(C,"eO2","evy",9)
var v
w(v=C.aij.prototype,"gah2","p_",2)
w(v,"gbB3","Qw",2)
w(v,"gbzj","aEi",3)
w(v,"gb93","b94",3)})();(function inheritance(){var x=a.inheritMany
x(A.Q,[C.EF,C.tm,C.mL])
x(A.c0,[C.bI8,C.dxU,C.dxR,C.dxS,C.dxT,C.dx0,C.dx6,C.dx7,C.bZ6,C.dDh,C.dDf,C.cim,C.ciD,C.ciE,C.cip,C.cit,C.cUZ,C.cUV,C.cUR])
x(A.cK,[C.dx5,C.dDg,C.cil,C.ciq,C.cV_,C.cUW])
x(A.ck,[C.dx3,C.dx4,C.bZ7,C.dDd,C.dDe,C.bMN,C.bMO,C.cpr,C.ciG,C.cin,C.ciy,C.ciz,C.ciA,C.civ,C.ciw,C.cix,C.ciu,C.cif,C.cie,C.cig,C.cih,C.cic,C.cid,C.cii,C.cia,C.cib,C.cij,C.ci8,C.ci9,C.cik,C.ci6,C.ci7,C.ciC,C.ciB,C.ciF,C.cio,C.cir,C.cis,C.cUY,C.cUX,C.cUU,C.cUT,C.cUS,C.bNY])
x(A.a_,[C.afz,C.R0,C.aO8,C.aUG,C.adj])
x(A.X,[C.aii,C.am6])
x(A.a7,[C.aij,C.aTZ])})()
A.bE(b.typeUniverse,JSON.parse('{"aii":{"X":[],"m":[]},"am6":{"X":[],"m":[]},"afz":{"a_":[],"m":[]},"R0":{"a_":[],"m":[]},"aO8":{"a_":[],"m":[]},"aUG":{"a_":[],"m":[]},"aij":{"a7":["aii"]},"aTZ":{"a7":["am6"]},"adj":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{O:x("q<F>"),k:x("q<fM>"),t:x("q<V<c,@>>"),s:x("q<c>"),X:x("q<EF>"),p:x("q<m>"),b:x("q<tm>"),D:x("L<V<c,@>>"),a:x("L<c>"),l:x("L<tm>"),j:x("L<@>"),P:x("V<c,@>"),w:x("d5"),h:x("+itens,total(L<EF>,o)"),N:x("c"),_:x("EF"),d:x("R<mL>"),R:x("tm"),q:x("ff"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ecH=new A.E("Nenhum item retornou da base agora nesta cole\xe7\xe3o.",null,B.bM,B.I,null,null,null,null,null,null,null)
D.deR=new A.B(K.iH,D.ecH,null)
D.aPB=new A.cU(B.w,null,null,D.deR,null)
D.b3K=new A.O(16,10,8,0)
D.b5s=new A.O(24,0,24,60)
D.b5A=new A.O(24,18,24,40)
D.b5F=new A.O(24,24,24,40)
D.b5K=new A.O(24,8,24,14)
D.ebi=new A.E("S\xfamulas",null,M.fk,null,null,null,null,null,null,null,null)
D.ehu=new A.E("Vinculantes, STF, STJ, TST, TSE e STM",null,P.f3,null,null,null,B.y,null,1,null,null)
D.csx=x([D.ebi,D.ehu],y.p)
D.aY3=new A.ea(B.B,B.d,B.e,B.n,null,B.i,null,0,D.csx,null)
D.b7c=new A.aO(1,B.P,D.aY3,null)
D.edU=new A.E("Filtros",null,M.fk,null,null,null,null,null,null,null,null)
D.b7d=new A.aO(1,B.P,D.edU,null)
D.emU=new A.E("Mais cole\xe7\xf5es",null,M.fk,null,null,null,null,null,null,null,null)
D.b8c=new A.aO(1,B.P,D.emU,null)
D.a2P=new A.hY(24,null,null,null,null,B.f,null,null,null)
D.a2T=new A.a4(B.c9,24,B.aj,null,null,null)
D.a2Y=new A.a4(B.E_,null,B.f,null,null,null)
D.buJ=new A.a4(B.lp,40,B.a2,null,null,null)
D.c4W=x([B.n8,B.aj],y.O)
D.bYe=new A.aY(B.a8,B.aB,B.Q,D.c4W,null,null)
D.fi3=new C.mL("SUMULAS_VINCULANTES","Vinculantes","Vinculantes para todo o Judici\xe1rio e Administra\xe7\xe3o P\xfablica",B.en,"STF",E.aeW,"S\xfamulas Vinculantes","SV","cf88",64,B.o)
D.fhZ=new C.mL("SUMULAS_STF","STF","Supremo Tribunal Federal, jurisprud\xeancia constitucional",B.e8,"STF",E.mu,"S\xfamulas do STF","STF","cf88",736,B.aj)
D.fhV=new C.mL("SUMULAS_STJ","STJ","Superior Tribunal de Justi\xe7a, uniformiza\xe7\xe3o infraconstitucional",B.c_,"STJ",E.mu,"S\xfamulas do STJ","STJ","cpc",676,B.bj)
D.fhY=new C.mL("SUMULAS_TST","TST","Tribunal Superior do Trabalho, Direito e Processo do Trabalho",B.ib,"TST",E.mu,"S\xfamulas do TST","TST","clt",463,B.f6)
D.fi1=new C.mL("SUMULAS_TSE","TSE","Tribunal Superior Eleitoral, Direito Eleitoral",B.nw,"TSE",E.mu,"S\xfamulas do TSE","TSE","ce",73,B.jE)
D.fi2=new C.mL("SUMULAS_STM","STM","Superior Tribunal Militar, Direito Penal e Processual Militar",B.Og,"STM",E.mu,"S\xfamulas do STM","STM","cpm",18,B.xw)
D.fi_=new C.mL("PRONTAS_STF","Jurisprud\xeancias prontas, STF","Colet\xe2neas tem\xe1ticas do Supremo Tribunal Federal",B.c9,null,B.t,"","","default",0,B.aj)
D.fhW=new C.mL("PRONTAS_STJ","Jurisprud\xeancias prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a",B.c9,null,B.t,"","","default",0,B.aj)
D.fi0=new C.mL("INFORMATIVOS_STJ","Informativos do STJ","Boletins peri\xf3dicos com os principais julgados do STJ",B.bW,null,B.t,"","","default",0,B.aj)
D.fhT=new C.mL("INFORMATIVOS_STF","Informativos do STF","Boletins peri\xf3dicos com os principais julgados do STF",B.bW,null,B.t,"","","default",0,B.aj)
D.fhX=new C.mL("TESES_STJ","Jurisprud\xeancia em Teses, STJ","Teses consolidadas do STJ organizadas por edi\xe7\xe3o e ramo do direito",O.O9,null,B.t,"","","default",0,B.aj)
D.fhU=new C.mL("TESES_STF","Jurisprud\xeancia em Teses, STF","Teses consolidadas do STF organizadas por edi\xe7\xe3o e ramo do direito",O.O9,null,B.t,"","","default",0,B.aj)
D.a72=x([D.fi3,D.fhZ,D.fhV,D.fhY,D.fi1,D.fi2,D.fi_,D.fhW,D.fi0,D.fhT,D.fhX,D.fhU],A.K("q<mL>"))
D.c8C=x(["vigente","cancelada","alterada","superada","parcialmente_cancelada","pendente_publicacao"],y.s)
D.enr=new A.E("Nenhuma s\xfamula encontrada com esses filtros.",null,B.bM,B.I,null,null,null,null,null,null,null)
D.dfB=new A.B(K.iH,D.enr,null)
D.aPx=new A.cU(B.w,null,null,D.dfB,null)
D.dPb=new T.acG(D.aPx,!1,null)
D.e8U=new A.E("S\xfamula copiada",null,null,null,null,null,null,null,null,null,null)
D.dQq=new A.ef(D.e8U,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.dRS=new C.adj("STF",null)
D.dRT=new C.adj("STJ",null)
D.dWd=new A.t(!0,B.a2,null,null,null,null,12.5,B.q,null,null,null,null,1.375,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZC=new A.t(!0,B.f,null,null,null,null,24,B.fe,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZZ=new A.t(!0,B.aj,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e10=new A.t(!0,B.aj,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avY=new A.t(!0,I.fH,null,null,null,null,11,B.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2g=new A.t(!0,B.f,null,null,null,null,16,B.q,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9w=new A.E("Fonte oficial",null,null,null,null,null,null,null,null,null,null)
D.ec4=new A.E("Limpar tudo",null,null,null,null,null,null,null,null,null,null)
D.eef=new A.E("Situa\xe7\xe3o",null,F.ef,null,null,null,null,null,null,null,null)
D.egi=new A.E("Esta cole\xe7\xe3o ainda n\xe3o retornou da base.",null,B.bz,B.I,null,null,null,null,null,null,null)
D.egX=new A.E("S\xfamulas",null,B.is,null,null,null,B.y,null,1,null,null)
D.ehd=new A.E("Ramo do Direito",null,F.ef,null,null,null,null,null,null,null,null)
D.ehK=new A.E("Artigos relacionados",null,F.ef,null,null,null,null,null,null,null,null)
D.ekp=new A.E("Limpar filtros",null,null,null,null,null,null,null,null,null,null)
D.ekG=new A.E("Confira a conex\xe3o e tente de novo.",null,B.bM,B.I,null,null,null,null,null,null,null)
D.elu=new A.E("Tentar carregar mais",null,null,null,null,null,null,null,null,null,null)
D.enK=new A.E("N\xe3o consegui carregar as s\xfamulas agora.",null,B.Ua,B.I,null,null,null,null,null,null,null)
D.fdy=new A.z("voltar-topo-sumulas",A.K("z<c>"))
D.fhx=new C.afz(null,null,null)})()};
(a=>{a["xTO2yWoAnnlsYl/9MVGaHkoroJA="]=a.current})($__dart_deferred_initializers__);