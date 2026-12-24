((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,F,Z,L,Q,R,M,A_,A0,A1,S,A2,N,O,T,G,U,A3,C={
jW(d){var x=d==null?null:B.b.q(J.a3(d))
return x==null?"":x},
dL8(d){var x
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
e7c(d){var x
switch(d){case"vigente":x=A3.bE
break
case"cancelada":x=B.f_
break
case"alterada":x=B.bs
break
case"superada":x=A0.j_
break
case"parcialmente_cancelada":x=B.bV
break
case"pendente_publicacao":x=B.co
break
default:x=B.a2
break}return x},
eum(d){return C.eul(d)},
eul(d){var x,w,v,u,t,s,r,q,p,o,n="situacao",m=J.P(d),l=m.h(d,"artigos_relacionados"),k=C.jW(m.h(d,"tribunal")),j=C.jW(m.h(d,"tipo")).length===0?"sumula":C.jW(m.h(d,"tipo")),i=m.h(d,"numero")
i=typeof i=="number"?B.l.a8(i):A.b9(C.jW(i),null)
x=m.h(d,"numero_proposta")
x=typeof x=="number"?B.l.a8(x):A.b9(C.jW(x),null)
w=C.jW(m.h(d,"titulo"))
v=C.jW(m.h(d,"enunciado"))
u=C.jW(m.h(d,n)).length===0?"vigente":C.jW(m.h(d,n))
t=C.jW(m.h(d,"observacao"))
s=C.jW(m.h(d,"data_publicacao"))
r=C.jW(m.h(d,"referencia"))
q=C.jW(m.h(d,"fonte_url"))
p=C.jW(m.h(d,"orgao"))
m=C.jW(m.h(d,"ramo"))
if(y.j.b(l)){o=J.bC(l,C.eMJ(),y.N).bE(0,new C.bHZ())
o=A.G(o,o.$ti.i("K.E"))}else o=B.r
return new C.Ew(k,j,i,x,w,v,u,t,s,r,q,p,m,o)},
dSz(d,e,f,g,h,i,j){var x,w,v,u,t,s,r=f.f
if(r==null)r=j
x=r.length!==0?d.aa("tribunal",r):d
w=i.length!==0?A.a([i],y.s):f.r
v=w.length
if(v===1)x=x.aa("tipo",B.c.gN(w))
else if(v>1)x=x.jR("tipo",w)
if(h.length!==0)x=x.aa("situacao",h)
if(g.length!==0)x=x.aa("ramo",g)
u=B.b.q(e)
if(u.length!==0){t=A.b9(u,null)
if(t!=null){v=A.n(t)
x=x.jT("numero.eq."+v+",numero_proposta.eq."+v)}else{v=A.a7(u,"%"," ")
v=A.a7(v,","," ")
v=A.a7(v,"("," ")
v=A.a7(v,")"," ")
s=B.b.q(A.a7(v,"*"," "))
if(s.length!==0)x=x.jT("enunciado.ilike.%"+s+"%,titulo.ilike.%"+s+"%,ramo.ilike.%"+s+"%,referencia.ilike.%"+s+"%,observacao.ilike.%"+s+"%,orgao.ilike.%"+s+"%")}}return x},
apM(d,e,f,g,h,i,j){var x=0,w=A.l(y.h),v,u,t,s,r,q,p
var $async$apM=A.h(function(k,l){if(k===1)return A.i(l,w)
for(;;)switch(x){case 0:r=$.b1().b
r===$&&A.f()
u=C.dSz(r.a0("sumulas").aD(0,"id"),d,e,g,h,i,j).lT(0,B.n7).aL(0,B.dW)
x=3
return A.b(u,$async$apM)
case 3:t=l
r=C.dSz(r.a0("sumulas").aD(0,"tribunal,tipo,numero,numero_proposta,titulo,enunciado,situacao,observacao,data_publicacao,referencia,fonte_url,orgao,ramo,artigos_relacionados"),d,e,g,h,i,j).cb(0,"tribunal",!0).cb(0,"tipo",!0).pP(0,"numero",!0,!1).pP(0,"numero_proposta",!0,!1).jy(f,f+50-1).aL(0,B.dW)
q=J
p=y.j
x=4
return A.b(r,$async$apM)
case 4:r=q.dt(p.a(l),y.P)
u=A.N(r).i("aa<aU.E,Ew>")
s=A.G(new A.aa(r,C.eMI(),u),u.i("at.E"))
v=new A.aQa(s,A.ea(J.ejf(t)))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$apM,w)},
dAy(d){var x=0,w=A.l(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$dAy=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:k=$.b1().b
k===$&&A.f()
u=A.au(y.N)
t=y.j,s=y.P,r=0
case 3:q=r+1000
p=C.dSz(k.a0("sumulas").aD(0,"ramo"),"",d,"","","","").jy(r,q-1).aL(0,B.dW)
j=J
i=t
x=6
return A.b(p,$async$dAy)
case 6:o=j.dt(i.a(f),s)
for(p=A.N(o),n=new A.b0(o,o.gD(o),p.i("b0<aU.E>")),p=p.i("aU.E");n.t();){m=n.d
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
return A.k($async$dAy,w)},
a2R(d){var x=0,w=A.l(y.l),v,u,t
var $async$a2R=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=$.b1().b
u===$&&A.f()
u=new C.dwP(u)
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
return A.b(u.$5$campoEq$ordem$valorEq("jurisprudencia_prontas","titulo, ramo, assunto, query_url","tribunal","ramo",B.b.cL(d,"STF")?"STF":"STJ"),$async$a2R)
case 11:u=t.bC(f,new C.dwM(),y.R)
u=A.G(u,u.$ti.i("at.E"))
v=u
x=1
break
case 7:case 8:t=J
x=12
return A.b(u.$4$ascendente$ordem(B.b.cL(d,"STF")?"informativos_stf":"informativos_stj","edicao, processo, tema, ramo_direito, destaque, inteiro_teor",!1,"edicao"),$async$a2R)
case 12:u=t.bC(f,new C.dwN(),y.R)
u=A.G(u,u.$ti.i("at.E"))
v=u
x=1
break
case 9:case 10:t=J
x=13
return A.b(u.$6$ascendente$campoEq$ordem$valorEq("jurisprudencia_teses_edicoes","edicao, titulo, ramo, total_teses",!1,"tribunal","edicao",B.b.cL(d,"STF")?"STF":"STJ"),$async$a2R)
case 13:u=t.bC(f,new C.dwO(),y.R)
u=A.G(u,u.$ti.i("at.E"))
v=u
x=1
break
case 4:v=A.a([],y.b)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a2R,w)},
dS0(d,e){var x,w=e.a
A:{if("PRONTAS_STF"===w){x=D.dS4
break A}if("PRONTAS_STJ"===w){x=D.dS5
break A}if("TESES_STF"===w){x=B.SY
break A}if("TESES_STJ"===w){x=B.SZ
break A}x=B.b.O(w,"SUMULAS")
if(x){x=new C.aUJ(e,"",null)
break A}x=new C.ama(e,"",null)
break A}x=A.bk(new C.dvX(x),null,y.z)
A.ad(d,!1).ai(x)},
e6E(d){var x=null,w=y.d,v=A.G(new A.R(D.a7k,new C.dw2(),w),w.i("K.E"))
A.dk(B.x,x,new C.dw3(v,d),x,d,!0,!0,!0,B.H0,x,x,!1,!1,y.H)},
e8b(d,e){var x=null,w=B.x.j(0.7),v=A.r(16),u=A.ah(B.f.j(0.12),1),t=A.r(16),s=A.ak(d.e,d.Q,x,x,x,26),r=A.d(d.b,x,1,B.w,x,x,A4.px,x,x,x),q=d.z,p=d.c,o=y.p
return A.t(x,A.aB(!1,t,!0,new A.B(B.hy,A.M(A.a([new A.ab(48,48,s,x),B.W,A.a0(A.x(A.a([r,B.cD,A.d(q>0?""+q+" s\xfamulas \xb7 "+p:p,x,2,B.w,x,x,T.eY,x,x,x)],o),B.n,x,B.ap,B.e,0,B.i),1),B.P,W.i3],o),B.j,x,B.d,B.e,0,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,e,x,x,x,x,x,x,x),B.h,x,V.wS,new A.u(w,x,u,v,x,x,B.k),x,x,x,B.bU,x,x,x,x)},
eHk(d){var x=null
return A.dk(B.x,x,new C.dC7(d),x,d,!0,!0,!0,B.H0,x,x,!1,!1,y.H)},
evm(){return new C.QW(null)},
Ew:function Ew(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
bHZ:function bHZ(){},
tn:function tn(d,e,f){this.a=d
this.b=e
this.c=f},
mK:function mK(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dwP:function dwP(d){this.a=d},
dwM:function dwM(){},
dwN:function dwN(){},
dwO:function dwO(){},
dvX:function dvX(d){this.a=d},
dw2:function dw2(){},
dw3:function dw3(d,e){this.a=d
this.b=e},
dw1:function dw1(d,e){this.a=d
this.b=e},
dw_:function dw_(d){this.a=d},
dw0:function dw0(d,e,f){this.a=d
this.b=e
this.c=f},
afB:function afB(d,e,f){this.c=d
this.d=e
this.a=f},
bYV:function bYV(){},
bYW:function bYW(d,e,f){this.a=d
this.b=e
this.c=f},
dC7:function dC7(d){this.a=d},
dC6:function dC6(d){this.a=d},
dC3:function dC3(d){this.a=d},
dC4:function dC4(d){this.a=d},
dC5:function dC5(d,e){this.a=d
this.b=e},
QW:function QW(d){this.a=d},
bMB:function bMB(d){this.a=d},
bMC:function bMC(d){this.a=d},
aOa:function aOa(d,e){this.c=d
this.a=e},
cpi:function cpi(d){this.a=d},
aUJ:function aUJ(d,e,f){this.c=d
this.d=e
this.a=f},
aik:function aik(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ail:function ail(d,e,f,g){var _=this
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
cip:function cip(d){this.a=d},
ci6:function ci6(d,e){this.a=d
this.b=e},
cih:function cih(d){this.a=d},
cii:function cii(d,e){this.a=d
this.b=e},
cij:function cij(d,e){this.a=d
this.b=e},
cie:function cie(d){this.a=d},
cif:function cif(d,e){this.a=d
this.b=e},
cig:function cig(d,e){this.a=d
this.b=e},
cid:function cid(d){this.a=d},
ci5:function ci5(d){this.a=d},
ci4:function ci4(d){this.a=d},
chZ:function chZ(d,e){this.a=d
this.b=e},
chY:function chY(){},
ci_:function ci_(d){this.a=d},
ci0:function ci0(d,e){this.a=d
this.b=e},
chW:function chW(d){this.a=d},
chX:function chX(){},
ci1:function ci1(d,e,f){this.a=d
this.b=e
this.c=f},
chU:function chU(d,e){this.a=d
this.b=e},
chV:function chV(){},
ci2:function ci2(d,e){this.a=d
this.b=e},
chS:function chS(d){this.a=d},
chT:function chT(){},
ci3:function ci3(d,e,f){this.a=d
this.b=e
this.c=f},
chQ:function chQ(d,e){this.a=d
this.b=e},
chR:function chR(){},
cil:function cil(d){this.a=d},
cim:function cim(d){this.a=d},
cik:function cik(){},
cin:function cin(d){this.a=d},
cio:function cio(d){this.a=d},
ci8:function ci8(d){this.a=d},
ci9:function ci9(d){this.a=d},
ci7:function ci7(d,e){this.a=d
this.b=e},
cic:function cic(d,e){this.a=d
this.b=e},
cia:function cia(d,e){this.a=d
this.b=e},
cib:function cib(d){this.a=d},
ama:function ama(d,e,f){this.c=d
this.d=e
this.a=f},
aU1:function aU1(){var _=this
_.e=_.d=$
_.c=_.a=null},
cUE:function cUE(d){this.a=d},
cUF:function cUF(d){this.a=d},
cUD:function cUD(d,e){this.a=d
this.b=e},
cUG:function cUG(d){this.a=d},
cUA:function cUA(d){this.a=d},
cUz:function cUz(d){this.a=d},
cUB:function cUB(d){this.a=d},
cUC:function cUC(d){this.a=d},
cUy:function cUy(d,e){this.a=d
this.b=e},
cUx:function cUx(d){this.a=d},
adj:function adj(d,e){this.c=d
this.a=e},
bNM:function bNM(d){this.a=d}},D,V,A4,W,E,A5,A6,H,A7,A8,X,A9,Aa,I,Ab,Ac,Ad,Ae,Y,Af,Ag,Ah,P,Ai,Aj,Ak,Al,Am,K
J=c[1]
A=c[0]
B=c[2]
F=c[247]
Z=c[620]
L=c[237]
Q=c[261]
R=c[286]
M=c[377]
A_=c[431]
A0=c[291]
A1=c[251]
S=c[279]
A2=c[9]
N=c[731]
O=c[682]
T=c[489]
G=c[737]
U=c[497]
A3=c[290]
C=a.updateHolder(c[8],C)
D=c[726]
V=c[284]
A4=c[429]
W=c[598]
E=c[739]
A5=c[198]
A6=c[207]
H=c[241]
A7=c[189]
A8=c[178]
X=c[729]
A9=c[728]
Aa=c[730]
I=c[351]
Ab=c[560]
Ac=c[738]
Ad=c[248]
Ae=c[371]
Y=c[210]
Af=c[734]
Ag=c[732]
Ah=c[130]
P=c[727]
Ai=c[735]
Aj=c[736]
Ak=c[704]
Al=c[475]
Am=c[733]
K=c[471]
C.Ew.prototype={
gnH(){var x,w=this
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
C.tn.prototype={
gaq(){return this.a}}
C.mK.prototype={}
C.afB.prototype={
A(d){var x,w,v,u=null,t=A.ac(d,B.Y,y.w).w.a.a>=1024?56:16,s=A.a([],y.p)
for(x=B.c.gS(D.a7k),w=new A.j9(x,new C.bYV());w.t();){v=x.gC(0)
s.push(C.e8b(v,new C.bYW(this,v,d)))}return A.bo(!0,u,s,this.c,u,new A.O(t,12,t,32),u,u,B.A,!1)}}
C.QW.prototype={
A(d){var x=null,w=F.e7(d)?64:x,v=F.e7(d)?A.fg(x,new C.bMB(d)):x
return A.by(A.f1(A.a([A.b6(x,x,x,x,D.a3f,x,x,new C.bMC(d),x,x,x,"Mais cole\xe7\xf5es",x)],y.p),B.M,x,x,x,x,D.a36,v,w,x,D.eiv,64),B.M,D.fiU,x,x,x)}}
C.aOa.prototype={
A(d){var x=null,w=A.ac(d,B.Y,y.w).w,v=A.zl(d),u=this.c,t=u.Q,s=y.O,r=y.p
return A.t(x,new A.aN(B.V,x,B.a0,B.t,A.a([A.cW(0,new Ah.a5y(u.y,w.a.a>=1024,x),x,0,0,0),A.cW(0,new A.co(new A.u(x,x,x,x,x,new A.aZ(B.ab,B.aG,B.R,A.a([A.aI(t,B.B,0.62).j(0.94),A.aI(t,B.B,0.42).j(0.74),t.j(0.3)],s),x,x),B.k),B.aI,x,x),x,0,0,0),A.bh(0,new A.co(new A.u(x,x,x,x,x,new A.aZ(B.aT,B.b7,B.R,A.a([t.j(0),t.j(0.88)],s),x,x),B.k),B.aI,x,x),120,x,0,0,x,x),A.cg(!1,new A.B(P.a0r,A.x(A.a([A.M(A.a([new A.dK(new C.cpi(d),"Voltar",x)],r),B.j,x,B.d,B.e,0,x,x),B.bH,new A.ab(260,x,A.x(A.a([A.d(u.x.toUpperCase(),x,x,x,x,x,P.awv,x,x,x),B.ak,A.d(u.w.toUpperCase(),x,x,x,x,x,A.af(x,x,B.f.j(0.9),x,x,x,x,x,x,x,x,14,x,x,B.a_,x,1.25,!0,x,0.6,x,x,x,x,x,x),x,x,x),B.ak,A.d(""+u.z+" s\xfamulas \xb7 "+u.c,x,2,B.w,x,x,A.af(x,x,B.f.j(0.8),x,x,x,x,x,x,x,x,11,x,x,x,x,1.3,!0,x,x,x,x,x,x,x,x),x,x,x)],r),B.n,x,B.d,B.e,0,B.i),x)],r),B.n,x,B.d,B.e,0,B.i),x),B.X,!0)],r),x),B.a3,x,x,Al.wV,x,v,x,x,x,x,x,x)}}
C.aUJ.prototype={
A(d){var x=null,w=this.c
return A.by(x,B.M,new C.aik(w,this.d,new C.aOa(w,x),x),x,x,x)}}
C.aik.prototype={
K(){var x=null
return new C.ail(new A.e8(0,!0,x,x,x,A.a([],y.F),$.ay()),A.kg(!0,x,!0,!0,x,x,!1),A.a([],y.X),A.a([],y.s))}}
C.ail.prototype={
gBt(){var x,w=this.e
if(w===$){x=this.a.d
w=this.e=new A.cj(new A.em(x,B.dA,B.cr),$.ay())}return w},
gaBi(){return B.b.q(this.gBt().a.a).length!==0||this.ax.length!==0||this.ay.length!==0},
a2(){var x=this
x.a7()
x.d.af(0,new C.cip(x))
x.p8()
x.ZS()},
p(){var x=this,w=x.r
if(w!=null)w.T(0)
x.d.p()
w=x.gBt()
w.a1$=$.ay()
w.Y$=0
x.f.p()
x.a5()},
ZS(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$ZS=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(C.dAy(t.a.c),$async$ZS)
case 6:s=e
if(t.c!=null)t.l(new C.ci6(t,s))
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
return A.k($async$ZS,w)},
p8(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$p8=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=++s.at
s.l(new C.cih(s))
u=4
p=s.a.c
o=s.gBt().a.a
n=s.ax
x=7
return A.b(C.apM(o,p,0,s.ay,n,"",""),$async$p8)
case 7:r=e
if(s.c==null||!J.A(l,s.at)){x=1
break}s.l(new C.cii(s,r))
u=2
x=6
break
case 4:u=3
k=t.pop()
q=A.a2(k)
if(s.c==null||!J.A(l,s.at)){x=1
break}s.l(new C.cij(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$p8,w)},
QC(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$QC=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.z||s.Q||J.aq(s.w)>=s.y||s.as!=null){x=1
break}r=s.at
s.l(new C.cie(s))
u=4
o=s.a.c
n=J.aq(s.w)
m=s.gBt().a.a
l=s.ax
x=7
return A.b(C.apM(m,o,n,s.ay,l,"",""),$async$QC)
case 7:q=e
if(s.c==null||!J.A(r,s.at)){x=1
break}s.l(new C.cif(s,q))
u=2
x=6
break
case 4:u=3
j=t.pop()
p=A.a2(j)
if(s.c==null||!J.A(r,s.at)){x=1
break}s.l(new C.cig(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$QC,w)},
aEo(){var x=this
x.gBt().co(0,B.c3)
x.l(new C.cid(x))
x.p8()},
b98(){var x=null,w=this.c
w.toString
A.dk(B.x,x,new C.ci5(this),x,w,!0,!0,!0,B.H0,x,x,!1,!1,y.H)},
A(d){var x,w,v,u=this,t=null,s="Buscar n\xfamero, tema, ramo ou artigo",r=A.ac(d,B.Y,y.w).w.a.a>=1024?56:16,q=u.ax.length!==0||u.ay.length!==0,p=u.d,o=y.p,n=A.a([],o)
n.push(new H.da(u.a.e,t))
x=u.gBt()
w=A.af(t,t,B.f.j(0.5),t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t)
v=x.a.a.length===0?t:A.b6(t,t,t,t,A9.Ef,t,t,new C.cil(u),t,t,t,"Limpar busca",t)
v=A.a0(A.cT(t,B.r,!1,t,!0,B.t,t,A.cV(),x,t,t,t,t,t,2,A.ed(t,new A.cb(4,A.r(999),B.z),t,t,t,t,t,t,!0,t,t,t,t,t,t,B.x,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,w,s,t,t,t,t,t,t,t,t,t,t,!0,!0,!1,t,X.Ok,t,t,t,t,t,t,v,t,t,t,t,t,t),B.D,!0,t,t,!0,t,!1,u.f,B.aJ,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new C.cim(u),t,new C.cin(u),t,!1,t,t,!1,t,!0,t,B.an,t,t,t,t,t,t,t,t,t,t,t,B.bB,!0,B.ai,t,B.aR,t,B.jP,t,t),1)
x=q?B.am.j(0.28):B.x
w=A.ah(q?B.am:B.a6,1)
n.push(new H.da(new A.B(new A.O(r,14,r,10),A.M(A.a([v,B.P,A.bz(t,!0,t,A.aB(!1,t,!0,A.t(t,A.ak(Aa.NK,q?I.fx:B.f,t,t,t,22),B.h,t,t,new A.u(x,t,w,t,t,t,B.ag),t,48,t,t,t,t,t,48),B.b4,!0,t,t,t,t,t,t,t,t,t,t,t,u.gb97(),t,t,t,t,t,t,t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,"Filtros de situa\xe7\xe3o e ramo",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a8,t)],o),B.j,t,B.d,B.e,0,t,t),t),t))
if(u.z)x="Carregando s\xfamulas..."
else{x=u.y
w=x===1?"s\xfamula":"s\xfamulas"
w=""+x+" "+w
x=w}x=A.a([A.a0(A.d(x,t,t,t,t,t,Ab.TW,t,t,t),1)],o)
if(u.gaBi())x.push(A.dw(D.em2,t,t,t,u.gbz5(),t,t))
n.push(new H.da(new A.B(new A.O(r,4,r,8),A.M(x,B.j,t,B.d,B.e,0,t,t),t),t))
n.push(u.bkW(r))
n=A6.PP(H.nK(t,B.t,p,B.D,B.bC,B.h7,t,!1,t,t,B.A,n),t,u.gah4())
x=u.a.c.Q
return new A.aN(B.V,t,B.a0,B.t,A.a([n,A7.GY("sumulas-vade",x,320,new C.cio(u),t,s,p),A8.a5d(D.feW,x,24,p)],o),t)},
a1j(d,e,f){var x=null,w=A.d(d,x,x,x,x,x,x,x,x,x)
return new A.B(Ae.iu,Ad.iG(B.x,x,w,x,A.af(x,x,e?N.YC:B.f,x,x,x,x,x,x,x,x,13,x,x,B.E,x,x,!0,x,x,x,x,x,x,x,x),new C.ci8(f),e,I.fx,new A.bf(A.r(999),B.z),!1,B.bp),x)},
bkW(d){var x,w,v,u=this,t=null
if(u.z){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.ap(18,18)
x.push(A.t(t,t,B.h,t,t,new A.u(B.x,t,t,new A.aC(v,v,v,v),t,t,B.k),t,84,t,B.bU,t,t,t,t))}return new A.iq(new A.O(d,0,d,0),new A.qZ(A.aD8(x,!0,!0,!0),t),t)}if(u.as!=null&&J.bG(u.w))return Y.Qn(A.aS(new A.B(K.iw,A.x(A.a([D.bvk,B.y,D.epv,B.N,D.emk,B.L,A.ct(B.cQ,t,u.gah4(),t)],y.p),B.j,t,B.d,B.H,0,B.i),t),t,t,t),!1)
if(J.bG(u.w))return D.dPp
x=J.aq(u.w)
v=J.aq(u.w)<u.y||u.as!=null?1:0
return new A.iq(new A.O(d,0,d,70),new A.qZ(new A.oL(new C.ci9(u),x+v,!0,!0,!0,0,A.x4(),t),t),t)},
bhQ(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=d.r,k=C.e7c(l),j=d.c
if(j==null)j=d.d
x=j==null?"PSV":A.n(j)
switch(d.b){case"vinculante":w="VINC"
break
case"proposta_vinculante":w="PSV"
break
default:w=d.a
break}v=d.gnH()
u=C.dL8(l)
t=B.x.j(0.7)
s=A.r(16)
r=A.ah(B.f.j(0.12),1)
q=A.r(16)
p=A.r(12)
o=y.p
p=A.t(m,A.x(A.a([A.df(B.v,new A.B(Ag.y6,A.d(x,m,1,m,m,m,D.e8U,m,m,m),m),B.h,B.aU),B.aD,A.d(w,m,1,m,m,m,A.af(m,m,B.f.j(0.85),m,m,m,m,m,m,m,m,8,m,m,B.E,m,1,!0,m,1.2,m,m,m,m,m,m),m,m,m)],o),B.j,m,B.ap,B.e,0,B.i),B.h,m,m,new A.u(m,m,m,p,m,D.bYO,B.k),m,48,m,m,m,m,m,48)
w=A.Bj(B.cm,m,m,2,B.w,m,m,!0,m,A.bA(A.a([A.bA(m,m,m,m,m,m,m,m,m,A_.hJ,d.gnH()),P.T8,A.bA(m,m,m,m,m,m,m,m,m,m,d.f)],y.k),m,m,m,m,m,m,m,m,D.e_H,m),B.ai,m,m,B.aX,B.bR)
l=A.a([C.dL8(l)],y.s)
n=d.as
if(n.length!==0)l.push(n)
n=d.at
if(n.length!==0)l.push(B.c.gN(n))
return A.bz(m,!0,m,A.t(m,A.aB(!1,q,!0,new A.B(B.hy,A.M(A.a([p,B.W,A.a0(A.x(A.a([w,B.ad,A.d(B.c.a3(l," \xb7 "),m,1,B.w,m,m,A.af(m,m,k,m,m,m,m,m,m,m,m,11.5,m,m,B.E,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),B.n,m,B.ap,B.e,0,B.i),1),B.P,W.i3],o),B.j,m,B.d,B.e,0,m,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.ci7(this,d),m,m,m,m,m,m,m),B.h,m,V.wS,new A.u(t,m,r,s,m,m,B.k),m,m,m,B.bU,m,m,m,m),!1,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,v+", "+u,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.a8,m)},
ah5(d,e){var x=null,w=e.j(0.14),v=A.r(999)
return A.t(x,A.d(d,x,x,x,x,x,A.af(x,x,e,x,x,x,x,x,x,x,x,11,x,x,B.E,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.u(w,x,x,v,x,x,B.k),x,x,x,x,U.he,x,x,x)},
bmh(d){var x=null,w=this.c
w.toString
A.dk(B.x,x,new C.cic(this,d),x,w,!0,!0,!0,B.pn,x,x,!1,!1,y.H)},
a1v(d,e){var x=null
return new A.B(B.fC,A.x(A.a([A.d(d.toUpperCase(),x,x,x,x,x,D.awZ,x,x,x),B.ad,L.jO(e,x,x,A.af(x,x,B.f.j(0.82),x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),x)],y.p),B.n,x,B.d,B.e,0,B.i),x)}}
C.ama.prototype={
K(){return new C.aU1()}}
C.aU1.prototype={
A(d){var x,w=this,v=null,u=F.e7(d)?64:v,t=F.e7(d)?A.fg(v,new C.cUE(d)):v
u=A.f1(v,B.M,v,v,v,v,D.a36,t,u,v,A.d(w.a.c.b,v,1,B.w,v,v,Am.axn,v,v,v),64)
t=A.af(v,v,B.f.j(0.5),v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v)
t=A.cT(v,B.r,!1,v,!0,B.t,v,A.cV(),v,v,v,v,v,v,2,A.ed(v,new A.cb(4,A.r(999),B.z),v,v,v,v,v,v,!0,v,v,v,v,v,v,B.x,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,t,"Buscar nesta cole\xe7\xe3o",v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,X.Ok,v,v,v,v,v,v,v,v,v,v,v,v,v),B.D,!0,v,v,!0,v,!1,v,B.aJ,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,new C.cUF(w),v,v,v,!1,v,v,!1,v,!0,v,B.an,v,v,v,v,v,v,v,v,v,v,v,B.bB,!0,B.ai,v,B.aR,v,v,v,v)
x=w.d
if(x===$)x=w.d=C.a2R(w.a.c.a)
return A.by(u,B.M,A.x(A.a([new A.B(D.b6o,t,v),A.a0(A.rN(new C.cUG(w),x,y.l),1)],y.p),B.j,v,B.d,B.e,0,B.i),v,v,v)}}
C.adj.prototype={
A(d){return new A.cE("Pesquisas prontas "+this.c,A.dV3(),new C.bNM(this),null)}}
var z=a.updateTypes(["tn(U<c,@>)","C(mK)","a9<~>()","~()","~(mK)","m(D,fH<L<tn>>)","C(tn)","KI()","c(Q?)","Ew(U<c,@>)"])
C.bHZ.prototype={
$1(d){return d.length!==0},
$S:1}
C.dwP.prototype={
aXG(d,e,f,g,h,i){var x=0,w=A.l(y.D),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$6$ascendente$campoEq$ordem$valorEq=A.h(function(j,a0){if(j===1)return A.i(a0,w)
for(;;)switch(x){case 0:l=A.a([],y.t)
t=y.P,s=g!=null,r=u.a,q=i!=null,p=0
case 3:o=r.a0(d).aD(0,e)
n=p+100
k=J
x=6
return A.b((s&&q?o.aa(g,i):o).cb(0,h,f).jy(p,n-1).aL(0,B.dW),$async$$6$ascendente$campoEq$ordem$valorEq)
case 6:m=k.dt(a0,t)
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
$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i){return this.aXG(d,e,f,g,h,i)},
$5$campoEq$ordem$valorEq(d,e,f,g,h){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,!0,f,g,h)},
$4$ascendente$ordem(d,e,f,g){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,f,null,g,null)},
$S:1497}
C.dwM.prototype={
$1(d){var x=J.P(d),w=C.jW(x.h(d,"titulo")),v=C.jW(x.h(d,"assunto")).length===0?C.jW(x.h(d,"ramo")):C.jW(x.h(d,"assunto"))
return new C.tn(w,v,C.jW(x.h(d,"ramo")))},
$S:z+0}
C.dwN.prototype={
$1(d){var x="destaque",w=J.P(d),v=C.jW(w.h(d,"tema")).length===0?"Informativo "+A.n(w.h(d,"edicao")):C.jW(w.h(d,"tema")),u=C.jW(w.h(d,x)).length===0?C.jW(w.h(d,"inteiro_teor")):C.jW(w.h(d,x))
return new C.tn(v,u,"Edi\xe7\xe3o "+A.n(w.h(d,"edicao"))+" \xb7 "+C.jW(w.h(d,"ramo_direito")))},
$S:z+0}
C.dwO.prototype={
$1(d){var x=J.P(d),w=A.n(x.h(d,"edicao")),v=C.jW(x.h(d,"titulo")),u=x.h(d,"total_teses")
return new C.tn("Edi\xe7\xe3o "+w+", "+v,A.n(u==null?0:u)+" teses consolidadas nesta edi\xe7\xe3o.",C.jW(x.h(d,"ramo")))},
$S:z+0}
C.dvX.prototype={
$1(d){return this.a},
$S:22}
C.dw2.prototype={
$1(d){return!B.b.O(d.a,"SUMULAS")},
$S:z+1}
C.dw3.prototype={
$1(d){return A.Df(new C.dw1(this.a,this.b),null,!1,0.82,null,0.96,0.25)},
$S:131}
C.dw1.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=y.p
r=A.a([A.aS(A.t(s,s,B.h,s,s,new A.u(B.f.j(0.35),s,s,A.r(999),s,s,B.k),s,5,s,s,s,s,s,44),s,s,s),B.L,A.M(A.a([D.a3a,B.ah,D.b8F,A.b6(s,s,s,s,M.e8,s,s,new C.dw_(d),s,s,s,"Fechar",s)],r),B.j,s,B.d,B.e,0,s,s),B.y],r)
for(x=this.a,w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u]
r.push(C.e8b(t,new C.dw0(d,v,t)))}return A.bo(!0,s,r,e,s,B.oI,s,s,B.A,!1)},
$S:530}
C.dw_.prototype={
$0(){return A.ad(this.a,!1).bY()},
$S:0}
C.dw0.prototype={
$0(){A.ad(this.a,!1).bY()
C.dS0(this.b,this.c)},
$S:0}
C.bYV.prototype={
$1(d){return B.b.O(d.a,"SUMULAS")},
$S:z+1}
C.bYW.prototype={
$0(){var x=this.a.d,w=this.b
return x!=null?x.$1(w):C.dS0(this.c,w)},
$S:0}
C.dC7.prototype={
$1(d){return A.Df(new C.dC6(this.a),null,!1,0.72,null,0.96,0.5)},
$S:131}
C.dC6.prototype={
$2(d,e){var x=null,w=y.p
return A.cg(!0,A.x(A.a([B.y,A.aS(A.t(x,x,B.h,x,x,new A.u(B.f.j(0.35),x,x,A.r(999),x,x,B.k),x,5,x,x,x,x,x,44),x,x,x),new A.B(D.b4p,A.M(A.a([D.a3a,B.ah,D.b85,A.b6(x,x,x,x,D.a3f,x,x,new C.dC3(d),x,x,x,"Mais cole\xe7\xf5es",x),A.b6(x,x,x,x,M.e8,x,x,new C.dC4(d),x,x,x,"Fechar",x)],w),B.j,x,B.d,B.e,0,x,x),x),A.a0(new C.afB(e,new C.dC5(d,this.a),x),1)],w),B.j,x,B.d,B.e,0,B.i),B.X,!1)},
$S:1498}
C.dC3.prototype={
$0(){return C.e6E(this.a)},
$S:0}
C.dC4.prototype={
$0(){return A.ad(this.a,!1).bY()},
$S:0}
C.dC5.prototype={
$1(d){A.ad(this.a,!1).bY()
C.dS0(this.b,d)},
$S:z+4}
C.bMB.prototype={
$0(){return A.dv(this.a)},
$S:0}
C.bMC.prototype={
$0(){return C.e6E(this.a)},
$S:0}
C.cpi.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
C.cip.prototype={
$0(){var x=this.a,w=B.c.gd_(x.d.f)
if(Math.max(w.gjS()-w.geD(),0)<700)x.QC()},
$S:0}
C.ci6.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cih.prototype={
$0(){var x=this.a
x.z=!0
x.as=null},
$S:0}
C.cii.prototype={
$0(){var x=this.a,w=this.b
x.w=w.a
x.y=w.b
x.z=!1},
$S:0}
C.cij.prototype={
$0(){var x=this.a
x.as=this.b
x.z=!1},
$S:0}
C.cie.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.cif.prototype={
$0(){var x=this.a,w=A.G(x.w,y._),v=w
w=this.b
J.e4(v,w.a)
x.w=v
x.y=w.b
x.Q=!1},
$S:0}
C.cig.prototype={
$0(){var x=this.a
x.as=this.b
x.Q=!1},
$S:0}
C.cid.prototype={
$0(){var x=this.a
x.ay=x.ax=""},
$S:0}
C.ci5.prototype={
$1(d){return new A.jP(new C.ci4(this.a),null)},
$S:69}
C.ci4.prototype={
$2(d,e){var x,w,v,u,t=null,s=A.aS(A.t(t,t,B.h,t,t,new A.u(B.f.j(0.35),t,t,A.r(999),t,t,B.k),t,5,t,t,t,t,t,44),t,t,t),r=y.p,q=A.a([D.b8C],r),p=this.a
if(p.gaBi())q.push(A.dw(D.ee3,t,t,t,new C.chZ(p,e),t,t))
q.push(A.b6(t,t,t,t,M.e8,t,t,new C.ci_(d),t,t,t,"Fechar",t))
q=A.M(q,B.j,t,B.d,B.e,0,t,t)
x=A.a([p.a1j("Todas",p.ax.length===0,new C.ci0(p,e))],r)
for(w=0;w<6;++w){v=D.c9c[w]
x.push(p.a1j(C.dL8(v),p.ax===v,new C.ci1(p,v,e)))}s=A.a([s,B.L,q,B.N,D.eoP,B.Z,A.cv(B.aA,x,B.aM,t,8,8)],r)
if(J.ch(p.x)){q=A.a([p.a1j("Todos",p.ay.length===0,new C.ci2(p,e))],r)
for(x=J.aj(p.x);x.t();){u=x.gC(x)
q.push(p.a1j(u,p.ay===u,new C.ci3(p,u,e)))}B.c.v(s,A.a([B.aK,D.enx,B.Z,A.cv(B.aA,q,B.aM,t,8,8)],r))}return A.cg(!0,A.dE(A.x(s,B.n,t,B.d,B.e,0,B.i),t,B.D,t,B.oI,t,t,!1,B.A),B.X,!0)},
$S:166}
C.chZ.prototype={
$0(){this.a.aEo()
this.b.$1(new C.chY())},
$S:0}
C.chY.prototype={
$0(){},
$S:0}
C.ci_.prototype={
$0(){return A.ad(this.a,!1).bY()},
$S:0}
C.ci0.prototype={
$0(){var x=this.a
x.l(new C.chW(x))
this.b.$1(new C.chX())
x.p8()},
$S:0}
C.chW.prototype={
$0(){return this.a.ax=""},
$S:0}
C.chX.prototype={
$0(){},
$S:0}
C.ci1.prototype={
$0(){var x=this.a
x.l(new C.chU(x,this.b))
this.c.$1(new C.chV())
x.p8()},
$S:0}
C.chU.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.chV.prototype={
$0(){},
$S:0}
C.ci2.prototype={
$0(){var x=this.a
x.l(new C.chS(x))
this.b.$1(new C.chT())
x.p8()},
$S:0}
C.chS.prototype={
$0(){return this.a.ay=""},
$S:0}
C.chT.prototype={
$0(){},
$S:0}
C.ci3.prototype={
$0(){var x=this.a
x.l(new C.chQ(x,this.b))
this.c.$1(new C.chR())
x.p8()},
$S:0}
C.chQ.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.chR.prototype={
$0(){},
$S:0}
C.cil.prototype={
$0(){var x=this.a
x.gBt().co(0,B.c3)
x.p8()},
$S:0}
C.cim.prototype={
$1(d){var x,w=this.a
w.l(new C.cik())
x=w.r
if(x!=null)x.T(0)
w.r=A.cz(B.is,w.gah4())},
$S:2}
C.cik.prototype={
$0(){},
$S:0}
C.cin.prototype={
$1(d){return this.a.p8()},
$S:2}
C.cio.prototype={
$0(){var x=this.a
return A5.zx(x.d,x.f)},
$S:0}
C.ci8.prototype={
$1(d){return this.a.$0()},
$S:6}
C.ci9.prototype={
$2(d,e){var x=null,w=this.a
if(e===J.aq(w.w))return new A.B(B.xV,A.aS(w.as!=null?A.ct(D.en9,x,w.gbAR(),x):Af.Ka,x,x,x),x)
return w.bhQ(J.w(w.w,e))},
$S:23}
C.ci7.prototype={
$0(){return this.a.bmh(this.b)},
$S:0}
C.cic.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.ac(d,B.Y,y.w).w,p=A.aS(A.t(r,r,B.h,r,r,new A.u(B.f.j(0.35),r,r,A.r(999),r,r,B.k),r,5,r,r,r,r,r,44),r,r,r),o=this.a,n=this.b,m=n.r,l=y.p
m=A.a([o.ah5(n.a,I.fx),o.ah5(C.dL8(m),C.e7c(m))],l)
x=n.as
if(x.length!==0)m.push(o.ah5(x,B.b8))
p=A.a([p,S.bQ,A.cv(B.aA,m,B.aM,r,6,6),B.y,A.d(n.gnH(),r,r,r,r,r,D.e_K,r,r,r)],l)
m=n.e
if(m.length!==0)B.c.v(p,A.a([B.ak,A.d(m,r,r,r,r,r,D.e09,r,r,r)],l))
p.push(S.bQ)
p.push(L.jO(n.f,r,r,A.af(r,r,B.f.j(0.92),r,r,r,r,r,r,r,r,16,r,r,B.S,r,1.65,!0,r,r,r,r,r,r,r,r),r))
m=n.at
if(m.length!==0){x=A.a([],l)
for(w=m.length,v=0;v<m.length;m.length===w||(0,A.I)(m),++v){u=m[v]
t=B.bV.j(0.14)
s=new A.ap(999,999)
x.push(A.t(r,A.d(u,r,r,r,r,r,new A.o(!0,B.bV,r,r,r,r,11,B.E,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r),B.h,r,r,new A.u(t,r,r,new A.aC(s,s,s,s),r,r,B.k),r,r,r,r,U.he,r,r,r))}B.c.v(p,A.a([R.d7,D.eoA,B.N,A.cv(B.aA,x,B.aM,r,6,6)],l))}p.push(R.d7)
m=n.w
if(m.length!==0)p.push(o.a1v("Situa\xe7\xe3o e observa\xe7\xe3o",m))
m=n.Q
if(m.length!==0)p.push(o.a1v("\xd3rg\xe3o",m))
m=n.x
if(m.length!==0)p.push(o.a1v("Publica\xe7\xe3o",m))
m=n.y
if(m.length!==0)p.push(o.a1v("Refer\xeancia",m))
p.push(B.y)
o=A.a([A1.d1(Ai.Oj,r,Aj.axH,new C.cia(n,d),r)],l)
if(n.z.length!==0)o.push(A.fk(Ak.Eg,r,D.ebD,new C.cib(n),r))
p.push(A.cv(B.aA,o,B.aM,r,10,10))
return A.cg(!0,new A.ab(r,q.a.b*0.86,A.bo(!0,r,p,r,r,D.b6f,r,r,B.A,!1),r),B.X,!0)},
$S:45}
C.cia.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.nH(new A.mv(u.gnH()+"\n\n"+u.f)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.a_(y.q).f.aJ(D.dQF)
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:3}
C.cib.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=A.jQ(v.a.z)
x=u!=null?2:3
break
case 2:x=4
return A.b(A.iD(u,B.dZ,null),$async$$0)
case 4:case 3:return A.j(null,w)}})
return A.k($async$$0,w)},
$S:3}
C.cUE.prototype={
$0(){return A.dv(this.a)},
$S:0}
C.cUF.prototype={
$1(d){var x=this.a
return x.l(new C.cUD(x,d))},
$S:2}
C.cUD.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cUG.prototype={
$2(d,e){var x,w,v,u,t,s=null
if(e.a===B.u3){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.ap(18,18)
x.push(A.t(s,s,B.h,s,s,new A.u(B.x,s,s,new A.aC(v,v,v,v),s,s,B.k),s,96,s,Q.bt,s,s,s,s))}return A.bo(!0,s,x,s,s,B.kh,s,s,B.A,!1)}if(e.c!=null)return A.aS(new A.B(K.iw,A.x(A.a([D.ehQ,B.aa,A.ct(B.cQ,s,new C.cUA(this.a),s)],y.p),B.j,s,B.d,B.H,0,B.i),s),s,s,s)
x=this.a
u=x.e
x=B.b.q(u===$?x.e=x.a.d:u)
v=e.b
if(v==null)v=A.a([],y.b)
x=J.bO(v,new C.cUB(x.toLowerCase()))
t=A.G(x,x.$ti.i("K.E"))
x=t.length
if(x===0)return D.aQr
return A.jm(!0,s,s,new C.cUC(t),x,s,s,s,D.b67,s,s,B.A)},
$S:z+5}
C.cUA.prototype={
$0(){var x=this.a
return x.l(new C.cUz(x))},
$S:0}
C.cUz.prototype={
$0(){var x=this.a
return x.d=C.a2R(x.a.c.a)},
$S:0}
C.cUB.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.a.toLowerCase(),x)||B.b.k(d.b.toLowerCase(),x)||B.b.k(d.c.toLowerCase(),x)},
$S:z+6}
C.cUC.prototype={
$2(d,e){var x=null,w=this.a[e],v=A.r(18),u=A.r(18),t=A.ah(B.a6,1),s=y.p,r=A.a([A.d(w.a,x,x,x,x,x,G.pD,x,x,x)],s),q=w.c
if(q.length!==0)B.c.v(r,A.a([B.ad,A.d(q,x,x,x,x,x,D.e2l,x,x,x)],s))
r.push(B.N)
r.push(A.d(w.b,x,3,B.w,x,x,A.af(x,x,B.f.j(0.65),x,x,x,x,x,x,x,x,13.5,x,x,B.S,x,1.5,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.aB(!1,v,!0,A.t(x,A.x(r,B.n,x,B.d,B.e,0,B.i),B.h,x,x,new A.u(B.x,x,t,u,x,x,B.k),x,x,x,Q.bt,B.ei,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.cUy(d,w),x,x,x,x,x,x,x)},
$S:191}
C.cUy.prototype={
$0(){var x=null
return A.dk(B.x,x,new C.cUx(this.b),x,this.a,!0,!0,!0,B.pn,x,x,!1,!1,y.H)},
$S:0}
C.cUx.prototype={
$1(d){var x=null,w=this.a
return new A.ab(x,A.ac(d,B.Y,y.w).w.a.b*0.82,A.bo(!0,x,A.a([A.d(w.c,x,x,x,x,x,D.awZ,x,x,x),B.N,A.d(w.a,x,x,x,x,x,B.HT,x,x,x),B.L,L.jO(w.b,x,x,A.af(x,x,B.f.j(0.88),x,x,x,x,x,x,x,x,15.5,x,x,B.S,x,1.65,!0,x,x,x,x,x,x,x,x),x)],y.p),x,x,Ac.a0H,x,x,B.A,!1),x)},
$S:132}
C.bNM.prototype={
$0(){A.cl("jurisprudencia_profunda")
return A2.evN(this.a.c)},
$S:z+7};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eMJ","jW",8)
x(C,"eMI","eum",9)
var v
w(v=C.ail.prototype,"gah4","p8",2)
w(v,"gbAR","QC",2)
w(v,"gbz5","aEo",3)
w(v,"gb97","b98",3)})();(function inheritance(){var x=a.inheritMany
x(A.Q,[C.Ew,C.tn,C.mK])
x(A.bV,[C.bHZ,C.dwP,C.dwM,C.dwN,C.dwO,C.dvX,C.dw2,C.dw3,C.bYV,C.dC7,C.dC5,C.ci5,C.cim,C.cin,C.ci8,C.cic,C.cUF,C.cUB,C.cUx])
x(A.cI,[C.dw1,C.dC6,C.ci4,C.ci9,C.cUG,C.cUC])
x(A.ci,[C.dw_,C.dw0,C.bYW,C.dC3,C.dC4,C.bMB,C.bMC,C.cpi,C.cip,C.ci6,C.cih,C.cii,C.cij,C.cie,C.cif,C.cig,C.cid,C.chZ,C.chY,C.ci_,C.ci0,C.chW,C.chX,C.ci1,C.chU,C.chV,C.ci2,C.chS,C.chT,C.ci3,C.chQ,C.chR,C.cil,C.cik,C.cio,C.ci7,C.cia,C.cib,C.cUE,C.cUD,C.cUA,C.cUz,C.cUy,C.bNM])
x(A.Z,[C.afB,C.QW,C.aOa,C.aUJ,C.adj])
x(A.Y,[C.aik,C.ama])
x(A.a6,[C.ail,C.aU1])})()
A.bE(b.typeUniverse,JSON.parse('{"aik":{"Y":[],"m":[]},"ama":{"Y":[],"m":[]},"afB":{"Z":[],"m":[]},"QW":{"Z":[],"m":[]},"aOa":{"Z":[],"m":[]},"aUJ":{"Z":[],"m":[]},"ail":{"a6":["aik"]},"aU1":{"a6":["ama"]},"adj":{"Z":[],"m":[]}}'))
var y=(function rtii(){var x=A.J
return{O:x("q<E>"),k:x("q<fU>"),t:x("q<U<c,@>>"),F:x("q<fO>"),s:x("q<c>"),X:x("q<Ew>"),p:x("q<m>"),b:x("q<tn>"),D:x("L<U<c,@>>"),a:x("L<c>"),l:x("L<tn>"),j:x("L<@>"),P:x("U<c,@>"),w:x("d4"),h:x("+itens,total(L<Ew>,p)"),N:x("c"),_:x("Ew"),d:x("R<mK>"),R:x("tn"),q:x("fl"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.eeJ=new A.F("Nenhum item retornou da base agora nesta cole\xe7\xe3o.",null,B.bN,B.I,null,null,null,null,null,null,null)
D.dfh=new A.B(K.iw,D.eeJ,null)
D.aQr=new A.cU(B.v,null,null,D.dfh,null)
D.b4p=new A.O(16,10,8,0)
D.b67=new A.O(24,0,24,60)
D.b6f=new A.O(24,18,24,40)
D.b6o=new A.O(24,8,24,14)
D.efV=new A.F("S\xfamulas",null,O.pz,null,null,null,null,null,null,null,null)
D.ej4=new A.F("Vinculantes, STF, STJ, TST, TSE e STM",null,T.eY,null,null,null,B.w,null,1,null,null)
D.cgG=x([D.efV,D.ej4],y.p)
D.aYn=new A.eb(B.A,B.d,B.e,B.n,null,B.i,null,0,D.cgG,null)
D.b85=new A.aO(1,B.Q,D.aYn,null)
D.eeN=new A.F("Filtros",null,O.pz,null,null,null,null,null,null,null,null)
D.b8C=new A.aO(1,B.Q,D.eeN,null)
D.edd=new A.F("Mais cole\xe7\xf5es",null,O.pz,null,null,null,null,null,null,null,null)
D.b8F=new A.aO(1,B.Q,D.edd,null)
D.a36=new A.hY(24,null,null,null,null,B.f,null,null,null)
D.a3a=new A.a4(B.cb,24,B.am,null,null,null)
D.a3f=new A.a4(B.DI,null,B.f,null,null,null)
D.bvk=new A.a4(B.la,40,B.a2,null,null,null)
D.c5t=x([B.n0,B.am],y.O)
D.bYO=new A.aZ(B.ab,B.aG,B.R,D.c5t,null,null)
D.fjq=new C.mK("SUMULAS_VINCULANTES","Vinculantes","Vinculantes para todo o Judici\xe1rio e Administra\xe7\xe3o P\xfablica",B.ej,"STF",E.afe,"S\xfamulas Vinculantes","SV","cf88",64,B.o)
D.fjl=new C.mK("SUMULAS_STF","STF","Supremo Tribunal Federal, jurisprud\xeancia constitucional",B.e6,"STF",E.mm,"S\xfamulas do STF","STF","cf88",736,B.am)
D.fjh=new C.mK("SUMULAS_STJ","STJ","Superior Tribunal de Justi\xe7a, uniformiza\xe7\xe3o infraconstitucional",B.c0,"STJ",E.mm,"S\xfamulas do STJ","STJ","cpc",676,B.bb)
D.fjk=new C.mK("SUMULAS_TST","TST","Tribunal Superior do Trabalho, Direito e Processo do Trabalho",B.i0,"TST",E.mm,"S\xfamulas do TST","TST","clt",463,B.eR)
D.fjo=new C.mK("SUMULAS_TSE","TSE","Tribunal Superior Eleitoral, Direito Eleitoral",B.no,"TSE",E.mm,"S\xfamulas do TSE","TSE","ce",73,B.jv)
D.fjp=new C.mK("SUMULAS_STM","STM","Superior Tribunal Militar, Direito Penal e Processual Militar",B.NX,"STM",E.mm,"S\xfamulas do STM","STM","cpm",18,B.xl)
D.fjm=new C.mK("PRONTAS_STF","Jurisprud\xeancias prontas, STF","Colet\xe2neas tem\xe1ticas do Supremo Tribunal Federal",B.cb,null,B.r,"","","default",0,B.am)
D.fji=new C.mK("PRONTAS_STJ","Jurisprud\xeancias prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a",B.cb,null,B.r,"","","default",0,B.am)
D.fjn=new C.mK("INFORMATIVOS_STJ","Informativos do STJ","Boletins peri\xf3dicos com os principais julgados do STJ",B.bY,null,B.r,"","","default",0,B.am)
D.fjf=new C.mK("INFORMATIVOS_STF","Informativos do STF","Boletins peri\xf3dicos com os principais julgados do STF",B.bY,null,B.r,"","","default",0,B.am)
D.fjj=new C.mK("TESES_STJ","Jurisprud\xeancia em Teses, STJ","Teses consolidadas do STJ organizadas por edi\xe7\xe3o e ramo do direito",N.NQ,null,B.r,"","","default",0,B.am)
D.fjg=new C.mK("TESES_STF","Jurisprud\xeancia em Teses, STF","Teses consolidadas do STF organizadas por edi\xe7\xe3o e ramo do direito",N.NQ,null,B.r,"","","default",0,B.am)
D.a7k=x([D.fjq,D.fjl,D.fjh,D.fjk,D.fjo,D.fjp,D.fjm,D.fji,D.fjn,D.fjf,D.fjj,D.fjg],A.J("q<mK>"))
D.c9c=x(["vigente","cancelada","alterada","superada","parcialmente_cancelada","pendente_publicacao"],y.s)
D.epf=new A.F("Nenhuma s\xfamula encontrada com esses filtros.",null,B.bN,B.I,null,null,null,null,null,null,null)
D.dfY=new A.B(K.iw,D.epf,null)
D.aQl=new A.cU(B.v,null,null,D.dfY,null)
D.dPp=new Y.acG(D.aQl,!1,null)
D.eaR=new A.F("S\xfamula copiada",null,null,null,null,null,null,null,null,null,null)
D.dQF=new A.ef(D.eaR,null,null,null,null,null,null,null,null,null,null,null,null,B.ac,!1,null,null,null,B.t,null)
D.dS4=new C.adj("STF",null)
D.dS5=new C.adj("STJ",null)
D.e_H=new A.o(!0,B.a2,null,null,null,null,12.5,B.a_,null,null,null,null,1.375,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_K=new A.o(!0,B.f,null,null,null,null,24,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e09=new A.o(!0,B.am,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2l=new A.o(!0,B.am,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.awZ=new A.o(!0,I.fx,null,null,null,null,11,B.K,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8U=new A.o(!0,B.f,null,null,null,null,16,B.K,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebD=new A.F("Fonte oficial",null,null,null,null,null,null,null,null,null,null)
D.ee3=new A.F("Limpar tudo",null,null,null,null,null,null,null,null,null,null)
D.ehQ=new A.F("Esta cole\xe7\xe3o ainda n\xe3o retornou da base.",null,B.bB,B.I,null,null,null,null,null,null,null)
D.eiv=new A.F("S\xfamulas",null,Z.Ah,null,null,null,B.w,null,1,null,null)
D.em2=new A.F("Limpar filtros",null,null,null,null,null,null,null,null,null,null)
D.emk=new A.F("Confira a conex\xe3o e tente de novo.",null,B.bN,B.I,null,null,null,null,null,null,null)
D.en9=new A.F("Tentar carregar mais",null,null,null,null,null,null,null,null,null,null)
D.enx=new A.F("Ramo do Direito",null,G.pD,null,null,null,null,null,null,null,null)
D.eoA=new A.F("Artigos relacionados",null,G.pD,null,null,null,null,null,null,null,null)
D.eoP=new A.F("Situa\xe7\xe3o",null,G.pD,null,null,null,null,null,null,null,null)
D.epv=new A.F("N\xe3o consegui carregar as s\xfamulas agora.",null,B.Ub,B.I,null,null,null,null,null,null,null)
D.feW=new A.z("voltar-topo-sumulas",A.J("z<c>"))
D.fiU=new C.afB(null,null,null)})()};
(a=>{a["P36SPNUGraHTTJHh8ruBFvVrZss="]=a.current})($__dart_deferred_initializers__);