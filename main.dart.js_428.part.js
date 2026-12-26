((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,V,W,X,Y,Z,L,A_,M,A0,H,A1,N,P,F,C={
jV(d){var x=d==null?null:B.b.q(J.a1(d))
return x==null?"":x},
dMT(d){var x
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
e99(d){var x
switch(d){case"vigente":x=A_.bB
break
case"cancelada":x=B.dN
break
case"alterada":x=B.bc
break
case"superada":x=A0.ja
break
case"parcialmente_cancelada":x=B.bW
break
case"pendente_publicacao":x=Ah.cp
break
default:x=B.a2
break}return x},
ewi(d){return C.ewh(d)},
ewh(d){var x,w,v,u,t,s,r,q,p,o,n="situacao",m=J.P(d),l=m.h(d,"artigos_relacionados"),k=C.jV(m.h(d,"tribunal")),j=C.jV(m.h(d,"tipo")).length===0?"sumula":C.jV(m.h(d,"tipo")),i=m.h(d,"numero")
i=typeof i=="number"?B.l.a8(i):A.b8(C.jV(i),null)
x=m.h(d,"numero_proposta")
x=typeof x=="number"?B.l.a8(x):A.b8(C.jV(x),null)
w=C.jV(m.h(d,"titulo"))
v=C.jV(m.h(d,"enunciado"))
u=C.jV(m.h(d,n)).length===0?"vigente":C.jV(m.h(d,n))
t=C.jV(m.h(d,"observacao"))
s=C.jV(m.h(d,"data_publicacao"))
r=C.jV(m.h(d,"referencia"))
q=C.jV(m.h(d,"fonte_url"))
p=C.jV(m.h(d,"orgao"))
m=C.jV(m.h(d,"ramo"))
if(y.j.b(l)){o=J.bB(l,C.eOV(),y.N).bE(0,new C.bIQ())
o=A.G(o,o.$ti.i("J.E"))}else o=B.t
return new C.ED(k,j,i,x,w,v,u,t,s,r,q,p,m,o)},
dUs(d,e,f,g,h,i,j){var x,w,v,u,t,s,r=f.f
if(r==null)r=j
x=r.length!==0?d.a9("tribunal",r):d
w=i.length!==0?A.a([i],y.s):f.r
v=w.length
if(v===1)x=x.a9("tipo",B.c.gN(w))
else if(v>1)x=x.ih("tipo",w)
if(h.length!==0)x=x.a9("situacao",h)
if(g.length!==0)x=x.a9("ramo",g)
u=B.b.q(e)
if(u.length!==0){t=A.b8(u,null)
if(t!=null){v=A.n(t)
x=x.jv("numero.eq."+v+",numero_proposta.eq."+v)}else{v=A.a6(u,"%"," ")
v=A.a6(v,","," ")
v=A.a6(v,"("," ")
v=A.a6(v,")"," ")
s=B.b.q(A.a6(v,"*"," "))
if(s.length!==0)x=x.jv("enunciado.ilike.%"+s+"%,titulo.ilike.%"+s+"%,ramo.ilike.%"+s+"%,referencia.ilike.%"+s+"%,observacao.ilike.%"+s+"%,orgao.ilike.%"+s+"%")}}return x},
apV(d,e,f,g,h,i,j){var x=0,w=A.l(y.h),v,u,t,s,r,q,p
var $async$apV=A.h(function(k,l){if(k===1)return A.i(l,w)
for(;;)switch(x){case 0:r=$.b_().b
r===$&&A.f()
u=C.dUs(r.a0("sumulas").az(0,"id"),d,e,g,h,i,j).lO(0,B.nl).aF(0,B.dY)
x=3
return A.b(u,$async$apV)
case 3:t=l
r=C.dUs(r.a0("sumulas").az(0,"tribunal,tipo,numero,numero_proposta,titulo,enunciado,situacao,observacao,data_publicacao,referencia,fonte_url,orgao,ramo,artigos_relacionados"),d,e,g,h,i,j).ce(0,"tribunal",!0).ce(0,"tipo",!0).pK(0,"numero",!0,!1).pK(0,"numero_proposta",!0,!1).jx(f,f+50-1).aF(0,B.dY)
q=J
p=y.j
x=4
return A.b(r,$async$apV)
case 4:r=q.dv(p.a(l),y.P)
u=A.N(r).i("ab<b0.E,ED>")
s=A.G(new A.ab(r,C.eOU(),u),u.i("at.E"))
v=new A.aQn(s,A.e9(J.el9(t)))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$apV,w)},
dC4(d){var x=0,w=A.l(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i
var $async$dC4=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:k=$.b_().b
k===$&&A.f()
u=A.au(y.N)
t=y.j,s=y.P,r=0
case 3:q=r+1000
p=C.dUs(k.a0("sumulas").az(0,"ramo"),"",d,"","","","").jx(r,q-1).aF(0,B.dY)
j=J
i=t
x=6
return A.b(p,$async$dC4)
case 6:o=j.dv(i.a(f),s)
for(p=A.N(o),n=new A.bk(o,o.gD(o),p.i("bk<b0.E>")),p=p.i("b0.E");n.t();){m=n.d
m=J.w(m==null?p.a(m):m,"ramo")
l=m==null?null:B.b.q(J.a1(m))
if(l==null)l=""
if(l.length!==0)u.E(0,l)}if(o.gD(o)<1000){x=5
break}case 4:r=q
x=3
break
case 5:k=A.G(u,u.$ti.c)
B.c.eg(k)
v=k
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$dC4,w)},
a2Y(d){var x=0,w=A.l(y.l),v,u,t
var $async$a2Y=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=$.b_().b
u===$&&A.f()
u=new C.dyj(u)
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
return A.b(u.$5$campoEq$ordem$valorEq("jurisprudencia_prontas","titulo, ramo, assunto, query_url","tribunal","ramo",B.b.cJ(d,"STF")?"STF":"STJ"),$async$a2Y)
case 11:u=t.bB(f,new C.dyg(),y.R)
u=A.G(u,u.$ti.i("at.E"))
v=u
x=1
break
case 7:case 8:t=J
x=12
return A.b(u.$4$ascendente$ordem(B.b.cJ(d,"STF")?"informativos_stf":"informativos_stj","edicao, processo, tema, ramo_direito, destaque, inteiro_teor",!1,"edicao"),$async$a2Y)
case 12:u=t.bB(f,new C.dyh(),y.R)
u=A.G(u,u.$ti.i("at.E"))
v=u
x=1
break
case 9:case 10:t=J
x=13
return A.b(u.$6$ascendente$campoEq$ordem$valorEq("jurisprudencia_teses_edicoes","edicao, titulo, ramo, total_teses",!1,"tribunal","edicao",B.b.cJ(d,"STF")?"STF":"STJ"),$async$a2Y)
case 13:u=t.bB(f,new C.dyi(),y.R)
u=A.G(u,u.$ti.i("at.E"))
v=u
x=1
break
case 4:v=A.a([],y.b)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a2Y,w)},
dTU(d,e){var x,w=e.a
A:{if("PRONTAS_STF"===w){x=D.dRi
break A}if("PRONTAS_STJ"===w){x=D.dRj
break A}if("TESES_STF"===w){x=B.Tn
break A}if("TESES_STJ"===w){x=B.To
break A}x=B.b.O(w,"SUMULAS")
if(x){x=new C.aUV(e,"",null)
break A}x=new C.ami(e,"",null)
break A}x=A.bi(new C.dxq(x),null,y.z)
A.ad(d,!1).ai(x)},
e8A(d){var x=null,w=y.d,v=A.G(new A.R(D.a76,new C.dxw(),w),w.i("J.E"))
A.dp(B.y,x,new C.dxx(v,d),x,d,!0,!0,!0,B.Hs,x,x,!1,!1,y.H)},
ea8(d,e){var x=null,w=B.y.j(0.7),v=A.p(16),u=A.ah(B.f.j(0.12),1),t=A.p(16),s=A.al(d.e,d.Q,x,x,x,26),r=A.d(d.b,x,1,B.w,x,x,F.er,x,x,x),q=d.z,p=d.c,o=y.p
return A.r(x,A.az(!1,t,!0,new A.C(B.hp,A.M(A.a([new A.aa(48,48,s,x),B.V,A.Z(A.x(A.a([r,B.cx,A.d(q>0?""+q+" s\xfamulas \xb7 "+p:p,x,2,B.w,x,x,P.f1,x,x,x)],o),B.n,x,B.am,B.e,0,B.i),1),B.O,R.id],o),B.j,x,B.d,B.e,0,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,e,x,x,x,x,x,x,x),B.h,x,Q.tC,new A.u(w,x,u,v,x,x,B.k),x,x,x,B.bO,x,x,x,x)},
eJp(d){var x=null
return A.dp(B.y,x,new C.dDI(d),x,d,!0,!0,!0,B.Hs,x,x,!1,!1,y.H)},
exi(){return new C.R3(null)},
ED:function ED(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
bIQ:function bIQ(){},
tm:function tm(d,e,f){this.a=d
this.b=e
this.c=f},
mJ:function mJ(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
dyj:function dyj(d){this.a=d},
dyg:function dyg(){},
dyh:function dyh(){},
dyi:function dyi(){},
dxq:function dxq(d){this.a=d},
dxw:function dxw(){},
dxx:function dxx(d,e){this.a=d
this.b=e},
dxv:function dxv(d,e){this.a=d
this.b=e},
dxt:function dxt(d){this.a=d},
dxu:function dxu(d,e,f){this.a=d
this.b=e
this.c=f},
afK:function afK(d,e,f){this.c=d
this.d=e
this.a=f},
bZM:function bZM(){},
bZN:function bZN(d,e,f){this.a=d
this.b=e
this.c=f},
dDI:function dDI(d){this.a=d},
dDH:function dDH(d){this.a=d},
dDE:function dDE(d){this.a=d},
dDF:function dDF(d){this.a=d},
dDG:function dDG(d,e){this.a=d
this.b=e},
R3:function R3(d){this.a=d},
bMW:function bMW(d){this.a=d},
bMX:function bMX(d){this.a=d},
aOo:function aOo(d,e){this.c=d
this.a=e},
cq_:function cq_(d){this.a=d},
aUV:function aUV(d,e,f){this.c=d
this.d=e
this.a=f},
ais:function ais(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ait:function ait(d,e,f,g){var _=this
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
cjq:function cjq(d){this.a=d},
cj7:function cj7(d,e){this.a=d
this.b=e},
cji:function cji(d){this.a=d},
cjj:function cjj(d,e){this.a=d
this.b=e},
cjk:function cjk(d,e){this.a=d
this.b=e},
cjf:function cjf(d){this.a=d},
cjg:function cjg(d,e){this.a=d
this.b=e},
cjh:function cjh(d,e){this.a=d
this.b=e},
cje:function cje(d){this.a=d},
cj6:function cj6(d){this.a=d},
cj5:function cj5(d){this.a=d},
cj_:function cj_(d,e){this.a=d
this.b=e},
ciZ:function ciZ(){},
cj0:function cj0(d){this.a=d},
cj1:function cj1(d,e){this.a=d
this.b=e},
ciX:function ciX(d){this.a=d},
ciY:function ciY(){},
cj2:function cj2(d,e,f){this.a=d
this.b=e
this.c=f},
ciV:function ciV(d,e){this.a=d
this.b=e},
ciW:function ciW(){},
cj3:function cj3(d,e){this.a=d
this.b=e},
ciT:function ciT(d){this.a=d},
ciU:function ciU(){},
cj4:function cj4(d,e,f){this.a=d
this.b=e
this.c=f},
ciR:function ciR(d,e){this.a=d
this.b=e},
ciS:function ciS(){},
cjm:function cjm(d){this.a=d},
cjn:function cjn(d){this.a=d},
cjl:function cjl(){},
cjo:function cjo(d){this.a=d},
cjp:function cjp(d){this.a=d},
cj9:function cj9(d){this.a=d},
cja:function cja(d){this.a=d},
cj8:function cj8(d,e){this.a=d
this.b=e},
cjd:function cjd(d,e){this.a=d
this.b=e},
cjb:function cjb(d,e){this.a=d
this.b=e},
cjc:function cjc(d){this.a=d},
ami:function ami(d,e,f){this.c=d
this.d=e
this.a=f},
aUd:function aUd(){var _=this
_.e=_.d=$
_.c=_.a=null},
cVD:function cVD(d){this.a=d},
cVE:function cVE(d){this.a=d},
cVC:function cVC(d,e){this.a=d
this.b=e},
cVF:function cVF(d){this.a=d},
cVz:function cVz(d){this.a=d},
cVy:function cVy(d){this.a=d},
cVA:function cVA(d){this.a=d},
cVB:function cVB(d){this.a=d},
cVx:function cVx(d,e){this.a=d
this.b=e},
cVw:function cVw(d){this.a=d},
adt:function adt(d,e){this.c=d
this.a=e},
bO2:function bO2(d){this.a=d}},D,Q,R,E,A2,I,A3,A4,S,A5,A6,K,A7,T,A8,A9,Aa,Ab,Ac,Ad,Ae,U,Af,Ag,O,Ah
J=c[1]
A=c[0]
B=c[2]
G=c[241]
V=c[561]
W=c[246]
X=c[361]
Y=c[243]
Z=c[205]
L=c[368]
A_=c[279]
M=c[366]
A0=c[280]
H=c[457]
A1=c[9]
N=c[724]
P=c[489]
F=c[415]
C=a.updateHolder(c[8],C)
D=c[719]
Q=c[274]
R=c[599]
E=c[731]
A2=c[197]
I=c[227]
A3=c[189]
A4=c[177]
S=c[722]
A5=c[721]
A6=c[723]
K=c[341]
A7=c[360]
T=c[146]
A8=c[728]
A9=c[725]
Aa=c[726]
Ab=c[729]
Ac=c[730]
Ad=c[697]
Ae=c[129]
U=c[720]
Af=c[463]
Ag=c[727]
O=c[231]
Ah=c[277]
C.ED.prototype={
gpQ(){var x,w=this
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
C.mJ.prototype={}
C.afK.prototype={
A(d){var x,w,v,u=null,t=A.ac(d,B.T,y.w).w.a.a>=1024?56:16,s=A.a([],y.p)
for(x=B.c.gS(D.a76),w=new A.j9(x,new C.bZM());w.t();){v=x.gC(0)
s.push(C.ea8(v,new C.bZN(this,v,d)))}return A.bo(!0,u,s,this.c,u,new A.O(t,12,t,32),u,u,B.B,!1)}}
C.R3.prototype={
A(d){var x=null,w=G.e_(d)?64:x,v=G.e_(d)?A.fd(x,new C.bMW(d)):x
return A.bx(A.eU(A.a([A.b5(x,x,x,x,D.a32,x,x,new C.bMX(d),x,x,x,"Mais cole\xe7\xf5es",x)],y.p),B.L,x,x,x,x,D.a2U,v,w,x,D.egB,64),B.L,D.fhg,x,x,x)}}
C.aOo.prototype={
A(d){var x=null,w=A.ac(d,B.T,y.w).w,v=A.Ct(d),u=this.c,t=u.Q,s=y.O,r=y.p
return A.r(x,new A.aN(B.U,x,B.Z,B.v,A.a([A.cW(0,new Ae.a5I(u.y,w.a.a>=1024,x),x,0,0,0),A.cW(0,new A.co(new A.u(x,x,x,x,x,new A.aY(B.a8,B.aD,B.Q,A.a([A.aI(t,B.C,0.62).j(0.94),A.aI(t,B.C,0.42).j(0.74),t.j(0.3)],s),x,x),B.k),B.aH,x,x),x,0,0,0),A.be(0,new A.co(new A.u(x,x,x,x,x,new A.aY(B.aR,B.b4,B.Q,A.a([t.j(0),t.j(0.88)],s),x,x),B.k),B.aH,x,x),120,x,0,0,x,x),A.cg(!1,new A.C(U.a0g,A.x(A.a([A.M(A.a([new A.dL(new C.cq_(d),"Voltar",x)],r),B.j,x,B.d,B.e,0,x,x),B.bE,new A.aa(260,x,A.x(A.a([A.d(u.x.toUpperCase(),x,x,x,x,x,U.aw0,x,x,x),B.ah,A.d(u.w.toUpperCase(),x,x,x,x,x,A.ae(x,x,B.f.j(0.9),x,x,x,x,x,x,x,x,14,x,x,B.Y,x,1.25,!0,x,0.6,x,x,x,x,x,x),x,x,x),B.ah,A.d(""+u.z+" s\xfamulas \xb7 "+u.c,x,2,B.w,x,x,A.ae(x,x,B.f.j(0.8),x,x,x,x,x,x,x,x,11,x,x,x,x,1.3,!0,x,x,x,x,x,x,x,x),x,x,x)],r),B.n,x,B.d,B.e,0,B.i),x)],r),B.n,x,B.d,B.e,0,B.i),x),B.W,!0)],r),x),B.a1,x,x,Af.x9,x,v,x,x,x,x,x,x)}}
C.aUV.prototype={
A(d){var x=null,w=this.c
return A.bx(x,B.L,new C.ais(w,this.d,new C.aOo(w,x),x),x,x,x)}}
C.ais.prototype={
K(){var x=null
return new C.ait(A.i9(0,!0,x,x),A.kf(!0,x,!0,!0,x,x,!1),A.a([],y.X),A.a([],y.s))}}
C.ait.prototype={
gBt(){var x,w=this.e
if(w===$){x=this.a.d
w=this.e=new A.ci(new A.em(x,B.dB,B.cs),$.aD())}return w},
gaB7(){return B.b.q(this.gBt().a.a).length!==0||this.ax.length!==0||this.ay.length!==0},
a2(){var x=this
x.a7()
x.d.af(0,new C.cjq(x))
x.p_()
x.ZH()},
p(){var x=this,w=x.r
if(w!=null)w.T(0)
x.d.p()
w=x.gBt()
w.a1$=$.aD()
w.Y$=0
x.f.p()
x.a5()},
ZH(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$ZH=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(C.dC4(t.a.c),$async$ZH)
case 6:s=e
if(t.c!=null)t.l(new C.cj7(t,s))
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
return A.k($async$ZH,w)},
p_(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$p_=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:l=++s.at
s.l(new C.cji(s))
u=4
p=s.a.c
o=s.gBt().a.a
n=s.ax
x=7
return A.b(C.apV(o,p,0,s.ay,n,"",""),$async$p_)
case 7:r=e
if(s.c==null||!J.B(l,s.at)){x=1
break}s.l(new C.cjj(s,r))
u=2
x=6
break
case 4:u=3
k=t.pop()
q=A.a0(k)
if(s.c==null||!J.B(l,s.at)){x=1
break}s.l(new C.cjk(s,q))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$p_,w)},
Qq(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$Qq=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(s.z||s.Q||J.aq(s.w)>=s.y||s.as!=null){x=1
break}r=s.at
s.l(new C.cjf(s))
u=4
o=s.a.c
n=J.aq(s.w)
m=s.gBt().a.a
l=s.ax
x=7
return A.b(C.apV(m,o,n,s.ay,l,"",""),$async$Qq)
case 7:q=e
if(s.c==null||!J.B(r,s.at)){x=1
break}s.l(new C.cjg(s,q))
u=2
x=6
break
case 4:u=3
j=t.pop()
p=A.a0(j)
if(s.c==null||!J.B(r,s.at)){x=1
break}s.l(new C.cjh(s,p))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Qq,w)},
aEc(){var x=this
x.gBt().cb(0,B.bG)
x.l(new C.cje(x))
x.p_()},
b8V(){var x=null,w=this.c
w.toString
A.dp(B.y,x,new C.cj6(this),x,w,!0,!0,!0,B.Hs,x,x,!1,!1,y.H)},
A(d){var x,w,v,u=this,t=null,s="Buscar n\xfamero, tema, ramo ou artigo",r=A.ac(d,B.T,y.w).w.a.a>=1024?56:16,q=u.ax.length!==0||u.ay.length!==0,p=u.d,o=y.p,n=A.a([],o)
n.push(new I.da(u.a.e,t))
x=u.gBt()
w=A.ae(t,t,B.f.j(0.5),t,t,t,t,t,t,t,t,t,t,t,t,t,t,!0,t,t,t,t,t,t,t,t)
v=x.a.a.length===0?t:A.b5(t,t,t,t,A5.EE,t,t,new C.cjm(u),t,t,t,"Limpar busca",t)
v=A.Z(A.cT(t,B.t,!1,t,!0,B.v,t,A.cX(),x,t,t,t,t,t,2,A.eb(t,new A.cb(4,A.p(999),B.A),t,t,t,t,t,t,!0,t,t,t,t,t,t,B.y,!0,t,t,t,t,t,t,t,t,t,t,t,t,t,w,s,t,t,t,t,t,t,t,t,t,t,!0,!0,!1,t,S.ON,t,t,t,t,t,t,v,t,t,t,t,t,t),B.G,!0,t,t,!0,t,!1,u.f,B.aI,t,t,t,t,t,t,t,t,t,1,t,t,!1,"\u2022",t,new C.cjn(u),t,new C.cjo(u),t,!1,t,t,!1,t,!0,t,B.ak,t,t,t,t,t,t,t,t,t,t,t,B.bz,!0,B.ag,t,B.aP,t,B.k_,t,t),1)
x=q?B.aj.j(0.28):B.y
w=A.ah(q?B.aj:B.a0,1)
n.push(new I.da(new A.C(new A.O(r,14,r,10),A.M(A.a([v,B.O,A.by(t,!0,t,A.az(!1,t,!0,A.r(t,A.al(A6.Oa,q?K.fG:B.f,t,t,t,22),B.h,t,t,new A.u(x,t,w,t,t,t,B.af),t,48,t,t,t,t,t,48),B.b1,!0,t,t,t,t,t,t,t,t,t,t,t,u.gb8U(),t,t,t,t,t,t,t),!1,t,t,t,!1,t,!1,t,t,t,t,t,t,t,t,t,t,t,"Filtros de situa\xe7\xe3o e ramo",t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,B.a6,t)],o),B.j,t,B.d,B.e,0,t,t),t),t))
if(u.z)x="Carregando s\xfamulas..."
else{x=u.y
w=x===1?"s\xfamula":"s\xfamulas"
w=""+x+" "+w
x=w}x=A.a([A.Z(A.d(x,t,t,t,t,t,V.IF,t,t,t),1)],o)
if(u.gaB7())x.push(A.dk(D.ek7,t,t,t,u.gbz7(),t,t))
n.push(new I.da(new A.C(new A.O(r,4,r,8),A.M(x,B.j,t,B.d,B.e,0,t,t),t),t))
n.push(u.bkW(r))
n=Z.PW(I.nN(t,p,B.fX,t,n),t,u.gah_())
x=u.a.c.Q
return new A.aN(B.U,t,B.Z,B.v,A.a([n,A3.H1("sumulas-vade",x,320,new C.cjp(u),t,s,p),A4.a5n(D.fdg,x,24,p)],o),t)},
a1e(d,e,f){var x=null,w=A.d(d,x,x,x,x,x,x,x,x,x)
return new A.C(A7.iG,Y.jg(B.y,x,w,x,A.ae(x,x,e?N.Yx:B.f,x,x,x,x,x,x,x,x,13,x,x,B.p,x,x,!0,x,x,x,x,x,x,x,x),new C.cj9(f),x,e,K.fG,new A.bd(A.p(999),B.A),!1,B.bn),x)},
bkW(d){var x,w,v,u=this,t=null
if(u.z){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.ap(18,18)
x.push(A.r(t,t,B.h,t,t,new A.u(B.y,t,t,new A.ay(v,v,v,v),t,t,B.k),t,84,t,B.bO,t,t,t,t))}return new A.ip(new A.O(d,0,d,0),new A.r_(A.aDl(x,!0,!0,!0),t),t)}if(u.as!=null&&J.bD(u.w))return T.Zl(A.aR(new A.C(H.iI,A.x(A.a([D.bua,B.z,D.enq,B.M,D.ekn,B.J,A.cp(B.cP,t,u.gah_(),t)],y.p),B.j,t,B.d,B.E,0,B.i),t),t,t,t),!1)
if(J.bD(u.w))return D.dOB
x=J.aq(u.w)
v=J.aq(u.w)<u.y||u.as!=null?1:0
return new A.ip(new A.O(d,0,d,70),new A.r_(new A.oS(new C.cja(u),x+v,!0,!0,!0,0,A.x4(),t),t),t)},
bhP(d){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=d.r,k=C.e99(l),j=d.c
if(j==null)j=d.d
x=j==null?"PSV":A.n(j)
switch(d.b){case"vinculante":w="VINC"
break
case"proposta_vinculante":w="PSV"
break
default:w=d.a
break}v=d.gpQ()
u=C.dMT(l)
t=B.y.j(0.7)
s=A.p(16)
r=A.ah(B.f.j(0.12),1)
q=A.p(16)
p=A.p(12)
o=y.p
p=A.r(m,A.x(A.a([A.db(B.x,new A.C(A9.yi,A.d(x,m,1,m,m,m,D.e1K,m,m,m),m),B.h,B.aL),B.aF,A.d(w,m,1,m,m,m,A.ae(m,m,B.f.j(0.85),m,m,m,m,m,m,m,m,8,m,m,B.Y,m,1,!0,m,1.2,m,m,m,m,m,m),m,m,m)],o),B.j,m,B.am,B.e,0,B.i),B.h,m,m,new A.u(m,m,m,p,m,D.bXD,B.k),m,48,m,m,m,m,m,48)
w=A.Bm(B.cn,m,m,2,B.w,m,m,!0,m,A.bA(A.a([A.bA(m,m,m,m,m,m,m,m,m,X.c_,d.gpQ()),Aa.Ik,A.bA(m,m,m,m,m,m,m,m,m,m,d.f)],y.k),m,m,m,m,m,m,m,m,D.dVH,m),B.ag,m,m,B.aT,B.bP)
l=A.a([C.dMT(l)],y.s)
n=d.as
if(n.length!==0)l.push(n)
n=d.at
if(n.length!==0)l.push(B.c.gN(n))
return A.by(m,!0,m,A.r(m,A.az(!1,q,!0,new A.C(B.hp,A.M(A.a([p,B.V,A.Z(A.x(A.a([w,B.aa,A.d(B.c.a3(l," \xb7 "),m,1,B.w,m,m,A.ae(m,m,k,m,m,m,m,m,m,m,m,11.5,m,m,B.p,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)],o),B.n,m,B.am,B.e,0,B.i),1),B.O,R.id],o),B.j,m,B.d,B.e,0,m,m),m),m,!0,m,m,m,m,m,m,m,m,m,m,m,new C.cj8(this,d),m,m,m,m,m,m,m),B.h,m,Q.tC,new A.u(t,m,r,s,m,m,B.k),m,m,m,B.bO,m,m,m,m),!1,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,v+", "+u,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.a6,m)},
ah0(d,e){var x=null,w=e.j(0.14),v=A.p(999)
return A.r(x,A.d(d,x,x,x,x,x,A.ae(x,x,e,x,x,x,x,x,x,x,x,11,x,x,B.p,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.u(w,x,x,v,x,x,B.k),x,x,x,x,B.h4,x,x,x)},
bmg(d){var x=null,w=this.c
w.toString
A.dp(B.y,x,new C.cjd(this,d),x,w,!0,!0,!0,B.py,x,x,!1,!1,y.H)},
a1p(d,e){var x=null
return new A.C(B.hN,A.x(A.a([A.d(d.toUpperCase(),x,x,x,x,x,D.avU,x,x,x),B.aa,O.jo(e,x,x,A.ae(x,x,B.f.j(0.82),x,x,x,x,x,x,x,x,14,x,x,x,x,1.5,!0,x,x,x,x,x,x,x,x),x)],y.p),B.n,x,B.d,B.e,0,B.i),x)}}
C.ami.prototype={
K(){return new C.aUd()}}
C.aUd.prototype={
A(d){var x,w=this,v=null,u=G.e_(d)?64:v,t=G.e_(d)?A.fd(v,new C.cVD(d)):v
u=A.eU(v,B.L,v,v,v,v,D.a2U,t,u,v,A.d(w.a.c.b,v,1,B.w,v,v,Ag.awI,v,v,v),64)
t=A.ae(v,v,B.f.j(0.5),v,v,v,v,v,v,v,v,v,v,v,v,v,v,!0,v,v,v,v,v,v,v,v)
t=A.cT(v,B.t,!1,v,!0,B.v,v,A.cX(),v,v,v,v,v,v,2,A.eb(v,new A.cb(4,A.p(999),B.A),v,v,v,v,v,v,!0,v,v,v,v,v,v,B.y,!0,v,v,v,v,v,v,v,v,v,v,v,v,v,t,"Buscar nesta cole\xe7\xe3o",v,v,v,v,v,v,v,v,v,v,!0,!0,!1,v,S.ON,v,v,v,v,v,v,v,v,v,v,v,v,v),B.G,!0,v,v,!0,v,!1,v,B.aI,v,v,v,v,v,v,v,v,v,1,v,v,!1,"\u2022",v,new C.cVE(w),v,v,v,!1,v,v,!1,v,!0,v,B.ak,v,v,v,v,v,v,v,v,v,v,v,B.bz,!0,B.ag,v,B.aP,v,v,v,v)
x=w.d
if(x===$)x=w.d=C.a2Y(w.a.c.a)
return A.bx(u,B.L,A.x(A.a([new A.C(D.b5b,t,v),A.Z(A.rN(new C.cVF(w),x,y.l),1)],y.p),B.j,v,B.d,B.e,0,B.i),v,v,v)}}
C.adt.prototype={
A(d){return new A.cF("Pesquisas prontas "+this.c,A.dX_(),new C.bO2(this),null)}}
var z=a.updateTypes(["tm(V<c,@>)","A(mJ)","a9<~>()","~()","~(mJ)","m(D,fG<L<tm>>)","A(tm)","KP()","c(Q?)","ED(V<c,@>)"])
C.bIQ.prototype={
$1(d){return d.length!==0},
$S:1}
C.dyj.prototype={
aXq(d,e,f,g,h,i){var x=0,w=A.l(y.D),v,u=this,t,s,r,q,p,o,n,m,l,k
var $async$$6$ascendente$campoEq$ordem$valorEq=A.h(function(j,a0){if(j===1)return A.i(a0,w)
for(;;)switch(x){case 0:l=A.a([],y.t)
t=y.P,s=g!=null,r=u.a,q=i!=null,p=0
case 3:o=r.a0(d).az(0,e)
n=p+100
k=J
x=6
return A.b((s&&q?o.a9(g,i):o).ce(0,h,f).jx(p,n-1).aF(0,B.dY),$async$$6$ascendente$campoEq$ordem$valorEq)
case 6:m=k.dv(a0,t)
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
$6$ascendente$campoEq$ordem$valorEq(d,e,f,g,h,i){return this.aXq(d,e,f,g,h,i)},
$5$campoEq$ordem$valorEq(d,e,f,g,h){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,!0,f,g,h)},
$4$ascendente$ordem(d,e,f,g){return this.$6$ascendente$campoEq$ordem$valorEq(d,e,f,null,g,null)},
$S:1511}
C.dyg.prototype={
$1(d){var x=J.P(d),w=C.jV(x.h(d,"titulo")),v=C.jV(x.h(d,"assunto")).length===0?C.jV(x.h(d,"ramo")):C.jV(x.h(d,"assunto"))
return new C.tm(w,v,C.jV(x.h(d,"ramo")))},
$S:z+0}
C.dyh.prototype={
$1(d){var x="destaque",w=J.P(d),v=C.jV(w.h(d,"tema")).length===0?"Informativo "+A.n(w.h(d,"edicao")):C.jV(w.h(d,"tema")),u=C.jV(w.h(d,x)).length===0?C.jV(w.h(d,"inteiro_teor")):C.jV(w.h(d,x))
return new C.tm(v,u,"Edi\xe7\xe3o "+A.n(w.h(d,"edicao"))+" \xb7 "+C.jV(w.h(d,"ramo_direito")))},
$S:z+0}
C.dyi.prototype={
$1(d){var x=J.P(d),w=A.n(x.h(d,"edicao")),v=C.jV(x.h(d,"titulo")),u=x.h(d,"total_teses")
return new C.tm("Edi\xe7\xe3o "+w+", "+v,A.n(u==null?0:u)+" teses consolidadas nesta edi\xe7\xe3o.",C.jV(x.h(d,"ramo")))},
$S:z+0}
C.dxq.prototype={
$1(d){return this.a},
$S:22}
C.dxw.prototype={
$1(d){return!B.b.O(d.a,"SUMULAS")},
$S:z+1}
C.dxx.prototype={
$1(d){return A.Dn(new C.dxv(this.a,this.b),null,!1,0.82,null,0.96,0.25)},
$S:126}
C.dxv.prototype={
$2(d,e){var x,w,v,u,t,s=null,r=y.p
r=A.a([A.aR(A.r(s,s,B.h,s,s,new A.u(B.f.j(0.35),s,s,A.p(999),s,s,B.k),s,5,s,s,s,s,s,44),s,s,s),B.J,A.M(A.a([D.a2Y,B.ad,D.b7D,A.b5(s,s,s,s,M.eb,s,s,new C.dxt(d),s,s,s,"Fechar",s)],r),B.j,s,B.d,B.e,0,s,s),B.z],r)
for(x=this.a,w=x.length,v=this.b,u=0;u<x.length;x.length===w||(0,A.I)(x),++u){t=x[u]
r.push(C.ea8(t,new C.dxu(d,v,t)))}return A.bo(!0,s,r,e,s,B.oV,s,s,B.B,!1)},
$S:398}
C.dxt.prototype={
$0(){return A.ad(this.a,!1).bZ()},
$S:0}
C.dxu.prototype={
$0(){A.ad(this.a,!1).bZ()
C.dTU(this.b,this.c)},
$S:0}
C.bZM.prototype={
$1(d){return B.b.O(d.a,"SUMULAS")},
$S:z+1}
C.bZN.prototype={
$0(){var x=this.a.d,w=this.b
return x!=null?x.$1(w):C.dTU(this.c,w)},
$S:0}
C.dDI.prototype={
$1(d){return A.Dn(new C.dDH(this.a),null,!1,0.72,null,0.96,0.5)},
$S:126}
C.dDH.prototype={
$2(d,e){var x=null,w=y.p
return A.cg(!0,A.x(A.a([B.z,A.aR(A.r(x,x,B.h,x,x,new A.u(B.f.j(0.35),x,x,A.p(999),x,x,B.k),x,5,x,x,x,x,x,44),x,x,x),new A.C(D.b3a,A.M(A.a([D.a2Y,B.ad,D.b6E,A.b5(x,x,x,x,D.a32,x,x,new C.dDE(d),x,x,x,"Mais cole\xe7\xf5es",x),A.b5(x,x,x,x,M.eb,x,x,new C.dDF(d),x,x,x,"Fechar",x)],w),B.j,x,B.d,B.e,0,x,x),x),A.Z(new C.afK(e,new C.dDG(d,this.a),x),1)],w),B.j,x,B.d,B.e,0,B.i),B.W,!1)},
$S:1512}
C.dDE.prototype={
$0(){return C.e8A(this.a)},
$S:0}
C.dDF.prototype={
$0(){return A.ad(this.a,!1).bZ()},
$S:0}
C.dDG.prototype={
$1(d){A.ad(this.a,!1).bZ()
C.dTU(this.b,d)},
$S:z+4}
C.bMW.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.bMX.prototype={
$0(){return C.e8A(this.a)},
$S:0}
C.cq_.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.cjq.prototype={
$0(){var x=this.a,w=B.c.gd3(x.d.f)
if(Math.max(w.gnB()-w.gim(),0)<700)x.Qq()},
$S:0}
C.cj7.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.cji.prototype={
$0(){var x=this.a
x.z=!0
x.as=null},
$S:0}
C.cjj.prototype={
$0(){var x=this.a,w=this.b
x.w=w.a
x.y=w.b
x.z=!1},
$S:0}
C.cjk.prototype={
$0(){var x=this.a
x.as=this.b
x.z=!1},
$S:0}
C.cjf.prototype={
$0(){return this.a.Q=!0},
$S:0}
C.cjg.prototype={
$0(){var x=this.a,w=A.G(x.w,y._),v=w
w=this.b
J.ej(v,w.a)
x.w=v
x.y=w.b
x.Q=!1},
$S:0}
C.cjh.prototype={
$0(){var x=this.a
x.as=this.b
x.Q=!1},
$S:0}
C.cje.prototype={
$0(){var x=this.a
x.ay=x.ax=""},
$S:0}
C.cj6.prototype={
$1(d){return new A.k2(new C.cj5(this.a),null)},
$S:77}
C.cj5.prototype={
$2(d,e){var x,w,v,u,t=null,s=A.aR(A.r(t,t,B.h,t,t,new A.u(B.f.j(0.35),t,t,A.p(999),t,t,B.k),t,5,t,t,t,t,t,44),t,t,t),r=y.p,q=A.a([D.b6F],r),p=this.a
if(p.gaB7())q.push(A.dk(D.ebI,t,t,t,new C.cj_(p,e),t,t))
q.push(A.b5(t,t,t,t,M.eb,t,t,new C.cj0(d),t,t,t,"Fechar",t))
q=A.M(q,B.j,t,B.d,B.e,0,t,t)
x=A.a([p.a1e("Todas",p.ax.length===0,new C.cj1(p,e))],r)
for(w=0;w<6;++w){v=D.c82[w]
x.push(p.a1e(C.dMT(v),p.ax===v,new C.cj2(p,v,e)))}s=A.a([s,B.J,q,B.M,D.edT,B.X,A.cv(B.az,x,B.aM,t,8,8)],r)
if(J.cf(p.x)){q=A.a([p.a1e("Todos",p.ay.length===0,new C.cj3(p,e))],r)
for(x=J.aj(p.x);x.t();){u=x.gC(x)
q.push(p.a1e(u,p.ay===u,new C.cj4(p,u,e)))}B.c.v(s,A.a([B.aE,D.egS,B.X,A.cv(B.az,q,B.aM,t,8,8)],r))}return A.cg(!0,A.dF(A.x(s,B.n,t,B.d,B.e,0,B.i),t,B.G,t,B.oV,t,t,!1,B.B),B.W,!0)},
$S:186}
C.cj_.prototype={
$0(){this.a.aEc()
this.b.$1(new C.ciZ())},
$S:0}
C.ciZ.prototype={
$0(){},
$S:0}
C.cj0.prototype={
$0(){return A.ad(this.a,!1).bZ()},
$S:0}
C.cj1.prototype={
$0(){var x=this.a
x.l(new C.ciX(x))
this.b.$1(new C.ciY())
x.p_()},
$S:0}
C.ciX.prototype={
$0(){return this.a.ax=""},
$S:0}
C.ciY.prototype={
$0(){},
$S:0}
C.cj2.prototype={
$0(){var x=this.a
x.l(new C.ciV(x,this.b))
this.c.$1(new C.ciW())
x.p_()},
$S:0}
C.ciV.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.ciW.prototype={
$0(){},
$S:0}
C.cj3.prototype={
$0(){var x=this.a
x.l(new C.ciT(x))
this.b.$1(new C.ciU())
x.p_()},
$S:0}
C.ciT.prototype={
$0(){return this.a.ay=""},
$S:0}
C.ciU.prototype={
$0(){},
$S:0}
C.cj4.prototype={
$0(){var x=this.a
x.l(new C.ciR(x,this.b))
this.c.$1(new C.ciS())
x.p_()},
$S:0}
C.ciR.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.ciS.prototype={
$0(){},
$S:0}
C.cjm.prototype={
$0(){var x=this.a
x.gBt().cb(0,B.bG)
x.p_()},
$S:0}
C.cjn.prototype={
$1(d){var x,w=this.a
w.l(new C.cjl())
x=w.r
if(x!=null)x.T(0)
w.r=A.cx(B.i7,w.gah_())},
$S:3}
C.cjl.prototype={
$0(){},
$S:0}
C.cjo.prototype={
$1(d){return this.a.p_()},
$S:3}
C.cjp.prototype={
$0(){var x=this.a
return A2.zv(x.d,x.f)},
$S:0}
C.cj9.prototype={
$1(d){return this.a.$0()},
$S:6}
C.cja.prototype={
$2(d,e){var x=null,w=this.a
if(e===J.aq(w.w))return new A.C(B.y5,A.aR(w.as!=null?A.cp(D.ela,x,w.gbAR(),x):A8.KF,x,x,x),x)
return w.bhP(J.w(w.w,e))},
$S:23}
C.cj8.prototype={
$0(){return this.a.bmg(this.b)},
$S:0}
C.cjd.prototype={
$1(d){var x,w,v,u,t,s,r=null,q=A.ac(d,B.T,y.w).w,p=A.aR(A.r(r,r,B.h,r,r,new A.u(B.f.j(0.35),r,r,A.p(999),r,r,B.k),r,5,r,r,r,r,r,44),r,r,r),o=this.a,n=this.b,m=n.r,l=y.p
m=A.a([o.ah0(n.a,K.fG),o.ah0(C.dMT(m),C.e99(m))],l)
x=n.as
if(x.length!==0)m.push(o.ah0(x,B.b6))
p=A.a([p,B.bK,A.cv(B.az,m,B.aM,r,6,6),B.z,A.d(n.gpQ(),r,r,r,r,r,D.dZ5,r,r,r)],l)
m=n.e
if(m.length!==0)B.c.v(p,A.a([B.ah,A.d(m,r,r,r,r,r,D.dZs,r,r,r)],l))
p.push(B.bK)
p.push(O.jo(n.f,r,r,A.ae(r,r,B.f.j(0.92),r,r,r,r,r,r,r,r,16,r,r,B.p,r,1.65,!0,r,r,r,r,r,r,r,r),r))
m=n.at
if(m.length!==0){x=A.a([],l)
for(w=m.length,v=0;v<m.length;m.length===w||(0,A.I)(m),++v){u=m[v]
t=B.bW.j(0.14)
s=new A.ap(999,999)
x.push(A.r(r,A.d(u,r,r,r,r,r,new A.t(!0,B.bW,r,r,r,r,11,B.p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r),r,r,r),B.h,r,r,new A.u(t,r,r,new A.ay(s,s,s,s),r,r,B.k),r,r,r,r,B.h4,r,r,r))}B.c.v(p,A.a([B.d1,D.eho,B.M,A.cv(B.az,x,B.aM,r,6,6)],l))}p.push(B.d1)
m=n.w
if(m.length!==0)p.push(o.a1p("Situa\xe7\xe3o e observa\xe7\xe3o",m))
m=n.Q
if(m.length!==0)p.push(o.a1p("\xd3rg\xe3o",m))
m=n.x
if(m.length!==0)p.push(o.a1p("Publica\xe7\xe3o",m))
m=n.y
if(m.length!==0)p.push(o.a1p("Refer\xeancia",m))
p.push(B.z)
o=A.a([W.d_(Ab.OM,r,Ac.awU,new C.cjb(n,d),r)],l)
if(n.z.length!==0)o.push(A.fj(Ad.EF,r,D.e95,new C.cjc(n),r))
p.push(A.cv(B.az,o,B.aM,r,10,10))
return A.cg(!0,new A.aa(r,q.a.b*0.86,A.bo(!0,r,p,r,r,D.b51,r,r,B.B,!1),r),B.W,!0)},
$S:46}
C.cjb.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.a
x=2
return A.b(A.nK(new A.mt(u.gpQ()+"\n\n"+u.f)),$async$$0)
case 2:u=v.b
if(u.e!=null)u.a_(y.q).f.aK(D.dPR)
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cjc.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=A.jA(v.a.z)
x=u!=null?2:3
break
case 2:x=4
return A.b(A.iW(u,B.ec,null),$async$$0)
case 4:case 3:return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cVD.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.cVE.prototype={
$1(d){var x=this.a
return x.l(new C.cVC(x,d))},
$S:3}
C.cVC.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.cVF.prototype={
$2(d,e){var x,w,v,u,t,s=null
if(e.a===B.ug){x=A.a([],y.p)
for(w=0;w<5;++w){v=new A.ap(18,18)
x.push(A.r(s,s,B.h,s,s,new A.u(B.y,s,s,new A.ay(v,v,v,v),s,s,B.k),s,96,s,B.bk,s,s,s,s))}return A.bo(!0,s,x,s,s,B.kw,s,s,B.B,!1)}if(e.c!=null)return A.aR(new A.C(H.iI,A.x(A.a([D.efV,B.a7,A.cp(B.cP,s,new C.cVz(this.a),s)],y.p),B.j,s,B.d,B.E,0,B.i),s),s,s,s)
x=this.a
u=x.e
x=B.b.q(u===$?x.e=x.a.d:u)
v=e.b
if(v==null)v=A.a([],y.b)
x=J.bG(v,new C.cVA(x.toLowerCase()))
t=A.G(x,x.$ti.i("J.E"))
x=t.length
if(x===0)return D.aPm
return A.j2(!0,s,s,new C.cVB(t),x,s,s,s,D.b4U,s,s,B.B)},
$S:z+5}
C.cVz.prototype={
$0(){var x=this.a
return x.l(new C.cVy(x))},
$S:0}
C.cVy.prototype={
$0(){var x=this.a
return x.d=C.a2Y(x.a.c.a)},
$S:0}
C.cVA.prototype={
$1(d){var x=this.a
return x.length===0||B.b.k(d.a.toLowerCase(),x)||B.b.k(d.b.toLowerCase(),x)||B.b.k(d.c.toLowerCase(),x)},
$S:z+6}
C.cVB.prototype={
$2(d,e){var x=null,w=this.a[e],v=A.p(18),u=A.p(18),t=A.ah(B.a0,1),s=y.p,r=A.a([A.d(w.a,x,x,x,x,x,F.er,x,x,x)],s),q=w.c
if(q.length!==0)B.c.v(r,A.a([B.aa,A.d(q,x,x,x,x,x,D.e0t,x,x,x)],s))
r.push(B.M)
r.push(A.d(w.b,x,3,B.w,x,x,A.ae(x,x,B.f.j(0.65),x,x,x,x,x,x,x,x,13.5,x,x,B.p,x,1.5,!0,x,x,x,x,x,x,x,x),x,x,x))
return A.az(!1,v,!0,A.r(x,A.x(r,B.n,x,B.d,B.e,0,B.i),B.h,x,x,new A.u(B.y,x,t,u,x,x,B.k),x,x,x,B.bk,B.ek,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.cVx(d,w),x,x,x,x,x,x,x)},
$S:207}
C.cVx.prototype={
$0(){var x=null
return A.dp(B.y,x,new C.cVw(this.b),x,this.a,!0,!0,!0,B.py,x,x,!1,!1,y.H)},
$S:0}
C.cVw.prototype={
$1(d){var x=null,w=this.a
return new A.aa(x,A.ac(d,B.T,y.w).w.a.b*0.82,A.bo(!0,x,A.a([A.d(w.c,x,x,x,x,x,D.avU,x,x,x),B.M,A.d(w.a,x,x,x,x,x,B.k2,x,x,x),B.J,O.jo(w.b,x,x,A.ae(x,x,B.f.j(0.88),x,x,x,x,x,x,x,x,15.5,x,x,B.p,x,1.65,!0,x,x,x,x,x,x,x,x),x)],y.p),x,x,D.b56,x,x,B.B,!1),x)},
$S:139}
C.bO2.prototype={
$0(){A.cm("jurisprudencia_profunda")
return A1.exJ(this.a.c)},
$S:z+7};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eOV","jV",8)
x(C,"eOU","ewi",9)
var v
w(v=C.ait.prototype,"gah_","p_",2)
w(v,"gbAR","Qq",2)
w(v,"gbz7","aEc",3)
w(v,"gb8U","b8V",3)})();(function inheritance(){var x=a.inheritMany
x(A.Q,[C.ED,C.tm,C.mJ])
x(A.bY,[C.bIQ,C.dyj,C.dyg,C.dyh,C.dyi,C.dxq,C.dxw,C.dxx,C.bZM,C.dDI,C.dDG,C.cj6,C.cjn,C.cjo,C.cj9,C.cjd,C.cVE,C.cVA,C.cVw])
x(A.cK,[C.dxv,C.dDH,C.cj5,C.cja,C.cVF,C.cVB])
x(A.ck,[C.dxt,C.dxu,C.bZN,C.dDE,C.dDF,C.bMW,C.bMX,C.cq_,C.cjq,C.cj7,C.cji,C.cjj,C.cjk,C.cjf,C.cjg,C.cjh,C.cje,C.cj_,C.ciZ,C.cj0,C.cj1,C.ciX,C.ciY,C.cj2,C.ciV,C.ciW,C.cj3,C.ciT,C.ciU,C.cj4,C.ciR,C.ciS,C.cjm,C.cjl,C.cjp,C.cj8,C.cjb,C.cjc,C.cVD,C.cVC,C.cVz,C.cVy,C.cVx,C.bO2])
x(A.a_,[C.afK,C.R3,C.aOo,C.aUV,C.adt])
x(A.X,[C.ais,C.ami])
x(A.a7,[C.ait,C.aUd])})()
A.bF(b.typeUniverse,JSON.parse('{"ais":{"X":[],"m":[]},"ami":{"X":[],"m":[]},"afK":{"a_":[],"m":[]},"R3":{"a_":[],"m":[]},"aOo":{"a_":[],"m":[]},"aUV":{"a_":[],"m":[]},"ait":{"a7":["ais"]},"aUd":{"a7":["ami"]},"adt":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{O:x("q<F>"),k:x("q<fM>"),t:x("q<V<c,@>>"),s:x("q<c>"),X:x("q<ED>"),p:x("q<m>"),b:x("q<tm>"),D:x("L<V<c,@>>"),a:x("L<c>"),l:x("L<tm>"),j:x("L<@>"),P:x("V<c,@>"),w:x("d5"),h:x("+itens,total(L<ED>,o)"),N:x("c"),_:x("ED"),d:x("R<mJ>"),R:x("tm"),q:x("fl"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.eck=new A.E("Nenhum item retornou da base agora nesta cole\xe7\xe3o.",null,B.bM,B.I,null,null,null,null,null,null,null)
D.deg=new A.C(H.iI,D.eck,null)
D.aPm=new A.cV(B.x,null,null,D.deg,null)
D.b3a=new A.O(16,10,8,0)
D.b4U=new A.O(24,0,24,60)
D.b51=new A.O(24,18,24,40)
D.b56=new A.O(24,24,24,40)
D.b5b=new A.O(24,8,24,14)
D.eaT=new A.E("S\xfamulas",null,L.fk,null,null,null,null,null,null,null,null)
D.eh8=new A.E("Vinculantes, STF, STJ, TST, TSE e STM",null,P.f1,null,null,null,B.w,null,1,null,null)
D.crT=x([D.eaT,D.eh8],y.p)
D.aXw=new A.ea(B.B,B.d,B.e,B.n,null,B.i,null,0,D.crT,null)
D.b6E=new A.aO(1,B.P,D.aXw,null)
D.edx=new A.E("Filtros",null,L.fk,null,null,null,null,null,null,null,null)
D.b6F=new A.aO(1,B.P,D.edx,null)
D.emz=new A.E("Mais cole\xe7\xf5es",null,L.fk,null,null,null,null,null,null,null,null)
D.b7D=new A.aO(1,B.P,D.emz,null)
D.a2U=new A.hY(24,null,null,null,null,B.f,null,null,null)
D.a2Y=new A.a4(B.cd,24,B.aj,null,null,null)
D.a32=new A.a4(B.E7,null,B.f,null,null,null)
D.bua=new A.a4(B.lo,40,B.a2,null,null,null)
D.c4i=x([B.ld,B.aj],y.O)
D.bXD=new A.aY(B.a8,B.aD,B.Q,D.c4i,null,null)
D.fhK=new C.mJ("SUMULAS_VINCULANTES","Vinculantes","Vinculantes para todo o Judici\xe1rio e Administra\xe7\xe3o P\xfablica",B.el,"STF",E.aeY,"S\xfamulas Vinculantes","SV","cf88",64,B.o)
D.fhF=new C.mJ("SUMULAS_STF","STF","Supremo Tribunal Federal, jurisprud\xeancia constitucional",B.e9,"STF",E.mv,"S\xfamulas do STF","STF","cf88",736,B.aj)
D.fhB=new C.mJ("SUMULAS_STJ","STJ","Superior Tribunal de Justi\xe7a, uniformiza\xe7\xe3o infraconstitucional",B.c1,"STJ",E.mv,"S\xfamulas do STJ","STJ","cpc",676,B.bj)
D.fhE=new C.mJ("SUMULAS_TST","TST","Tribunal Superior do Trabalho, Direito e Processo do Trabalho",B.ia,"TST",E.mv,"S\xfamulas do TST","TST","clt",463,B.f6)
D.fhI=new C.mJ("SUMULAS_TSE","TSE","Tribunal Superior Eleitoral, Direito Eleitoral",B.nA,"TSE",E.mv,"S\xfamulas do TSE","TSE","ce",73,B.jG)
D.fhJ=new C.mJ("SUMULAS_STM","STM","Superior Tribunal Militar, Direito Penal e Processual Militar",B.Oq,"STM",E.mv,"S\xfamulas do STM","STM","cpm",18,B.xz)
D.fhG=new C.mJ("PRONTAS_STF","Jurisprud\xeancias prontas, STF","Colet\xe2neas tem\xe1ticas do Supremo Tribunal Federal",B.cd,null,B.t,"","","default",0,B.aj)
D.fhC=new C.mJ("PRONTAS_STJ","Jurisprud\xeancias prontas, STJ","Colet\xe2neas tem\xe1ticas do Superior Tribunal de Justi\xe7a",B.cd,null,B.t,"","","default",0,B.aj)
D.fhH=new C.mJ("INFORMATIVOS_STJ","Informativos do STJ","Boletins peri\xf3dicos com os principais julgados do STJ",B.bU,null,B.t,"","","default",0,B.aj)
D.fhz=new C.mJ("INFORMATIVOS_STF","Informativos do STF","Boletins peri\xf3dicos com os principais julgados do STF",B.bU,null,B.t,"","","default",0,B.aj)
D.fhD=new C.mJ("TESES_STJ","Jurisprud\xeancia em Teses, STJ","Teses consolidadas do STJ organizadas por edi\xe7\xe3o e ramo do direito",N.Oh,null,B.t,"","","default",0,B.aj)
D.fhA=new C.mJ("TESES_STF","Jurisprud\xeancia em Teses, STF","Teses consolidadas do STF organizadas por edi\xe7\xe3o e ramo do direito",N.Oh,null,B.t,"","","default",0,B.aj)
D.a76=x([D.fhK,D.fhF,D.fhB,D.fhE,D.fhI,D.fhJ,D.fhG,D.fhC,D.fhH,D.fhz,D.fhD,D.fhA],A.K("q<mJ>"))
D.c82=x(["vigente","cancelada","alterada","superada","parcialmente_cancelada","pendente_publicacao"],y.s)
D.en7=new A.E("Nenhuma s\xfamula encontrada com esses filtros.",null,B.bM,B.I,null,null,null,null,null,null,null)
D.df1=new A.C(H.iI,D.en7,null)
D.aPi=new A.cV(B.x,null,null,D.df1,null)
D.dOB=new T.acQ(D.aPi,!1,null)
D.e8t=new A.E("S\xfamula copiada",null,null,null,null,null,null,null,null,null,null)
D.dPR=new A.eg(D.e8t,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.dRi=new C.adt("STF",null)
D.dRj=new C.adt("STJ",null)
D.dVH=new A.t(!0,B.a2,null,null,null,null,12.5,B.p,null,null,null,null,1.375,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZ5=new A.t(!0,B.f,null,null,null,null,24,B.fe,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZs=new A.t(!0,B.aj,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0t=new A.t(!0,B.aj,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avU=new A.t(!0,K.fG,null,null,null,null,11,B.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1K=new A.t(!0,B.f,null,null,null,null,16,B.p,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e95=new A.E("Fonte oficial",null,null,null,null,null,null,null,null,null,null)
D.ebI=new A.E("Limpar tudo",null,null,null,null,null,null,null,null,null,null)
D.edT=new A.E("Situa\xe7\xe3o",null,F.er,null,null,null,null,null,null,null,null)
D.efV=new A.E("Esta cole\xe7\xe3o ainda n\xe3o retornou da base.",null,B.bz,B.I,null,null,null,null,null,null,null)
D.egB=new A.E("S\xfamulas",null,B.it,null,null,null,B.w,null,1,null,null)
D.egS=new A.E("Ramo do Direito",null,F.er,null,null,null,null,null,null,null,null)
D.eho=new A.E("Artigos relacionados",null,F.er,null,null,null,null,null,null,null,null)
D.ek7=new A.E("Limpar filtros",null,null,null,null,null,null,null,null,null,null)
D.ekn=new A.E("Confira a conex\xe3o e tente de novo.",null,B.bM,B.I,null,null,null,null,null,null,null)
D.ela=new A.E("Tentar carregar mais",null,null,null,null,null,null,null,null,null,null)
D.enq=new A.E("N\xe3o consegui carregar as s\xfamulas agora.",null,B.Ue,B.I,null,null,null,null,null,null,null)
D.fdg=new A.z("voltar-topo-sumulas",A.K("z<c>"))
D.fhg=new C.afK(null,null,null)})()};
(a=>{a["hVj5UOxtHLceNvtlLIdh10bJBsU="]=a.current})($__dart_deferred_initializers__);