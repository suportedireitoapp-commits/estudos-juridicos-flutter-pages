((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,D,F,G,M,C={
euB(){return new C.JQ(null)},
JQ:function JQ(d){this.a=d},
alN:function alN(d,e,f){var _=this
_.d=d
_.e=null
_.f=e
_.r=f
_.w=0
_.x=""
_.y="todos"
_.z=null
_.Q=!0
_.at=_.as=!1
_.c=_.a=null},
cDS:function cDS(d,e){this.a=d
this.b=e},
cDT:function cDT(d){this.a=d},
cDU:function cDU(d){this.a=d},
cDY:function cDY(d,e){this.a=d
this.b=e},
cDZ:function cDZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cE_:function cE_(d,e,f){this.a=d
this.b=e
this.c=f},
cDW:function cDW(){},
cDX:function cDX(d,e){this.a=d
this.b=e},
cDV:function cDV(d,e){this.a=d
this.b=e},
cDR:function cDR(d,e){this.a=d
this.b=e},
cE7:function cE7(d){this.a=d},
cE6:function cE6(d,e){this.a=d
this.b=e},
cE1:function cE1(d){this.a=d},
cE0:function cE0(d){this.a=d},
cE2:function cE2(d,e){this.a=d
this.b=e},
cE3:function cE3(d){this.a=d},
cE4:function cE4(d,e,f){this.a=d
this.b=e
this.c=f},
cE5:function cE5(d){this.a=d},
agl:function agl(d,e){this.c=d
this.a=e},
aJt:function aJt(){this.d="categoria"
this.c=this.a=null},
c2l:function c2l(){},
c2m:function c2m(d,e){this.a=d
this.b=e},
c2k:function c2k(d,e){this.a=d
this.b=e},
aHv:function aHv(d,e,f){this.c=d
this.d=e
this.a=f},
bYk:function bYk(){},
bYl:function bYl(){},
bYm:function bYm(){}},E,I,N,K,O,P,Q,R,L,S,H,T,U,V,W,X
J=c[1]
A=c[0]
B=c[2]
D=c[112]
F=c[256]
G=c[260]
M=c[257]
C=a.updateHolder(c[13],C)
E=c[254]
I=c[84]
N=c[253]
K=c[255]
O=c[258]
P=c[265]
Q=c[261]
R=c[207]
L=c[248]
S=c[252]
H=c[259]
T=c[263]
U=c[166]
V=c[262]
W=c[264]
X=c[266]
C.JQ.prototype={
K(){return new C.alN(new A.cj(B.aW,$.ay()),S.bk,B.bK)}}
C.alN.prototype={
gbGJ(){var x=this.f,w=A.a_(x).i("R<1>")
x=A.G(new A.R(x,this.gazo(),w),w.i("K.E"))
x.$flags=1
return x},
bkX(d){var x,w,v=J.P(d),u=D.f_(v.h(d,"provider"),"").toLowerCase()
switch(this.y){case"online":x=v.h(d,"online_agora")
w=J.fG(x)
v=w.u(x,!0)||w.u(x,1)||A.n(x).toLowerCase()==="true"||D.dJQ(v.h(d,"ultimo_sinal_em"),new A.aL(Date.now(),0,!1))
break
case"premium":v=v.h(d,"premium")
x=J.fG(v)
v=x.u(v,!0)||x.u(v,1)||A.n(v).toLowerCase()==="true"
break
case"google":v=u==="google"
break
case"apple":v=u==="apple"
break
case"email":v=u.length===0||u==="email"
break
case"telefone":v=D.f_(v.h(d,"celular"),"").length!==0||D.f_(v.h(d,"whatsapp"),"").length!==0
break
case"banidos":v=D.Gq(v.h(d,"banido_ate"))
v=v==null?null:v.j6(new A.aL(Date.now(),0,!1))
v=v===!0
break
default:v=!0
break}return v},
YX(d){return this.bcC(d)},
bcC(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$YX=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:if(u.y===d){x=1
break}u.l(new C.cDS(u,d))
if(d==="todos"){x=1
break}u.l(new C.cDT(u))
t=u.gazo()
s=0
case 3:if(u.c!=null){r=u.f
q=A.a_(r).i("R<1>")
r=A.G(new A.R(r,t,q),q.i("K.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.w&&s<10}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return A.b(u.Gm(!0),$async$YX)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new C.cDU(u))
case 1:return A.j(v,w)}})
return A.k($async$YX,w)},
gavj(){var x,w,v,u
this.a.toString
try{v=$.b1().b
v===$&&A.f()
v=v.gaN().e.a
v=v==null?null:v.r
v=A.vf(v==null?null:v.z)
return!v}catch(u){x=A.a2(u)
w=A.am(u)
return!0}},
a2(){this.a7()
if(!this.gavj())this.hj()},
p(){var x=this.e
if(x!=null)x.T(0)
x=this.d
x.a1$=$.ay()
x.Y$=0
this.a5()},
baT(d,e,f){this.a.toString
return D.TG("admin_cadastros_estudos",A.a5(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,y.z))},
Gm(d){return this.bh0(d)},
hj(){return this.Gm(!1)},
bh0(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Gm=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.as||s.f.length>=s.w
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new C.cDY(s,d))
u=4
n=s.x
x=7
return A.b(s.baT(n,50,d?s.f.length:0),$async$Gm)
case 7:r=f
q=D.a2W(J.w(r,"itens"))
if(s.c==null){x=1
break}s.l(new C.cDZ(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a2(l)
o=A.am(l)
if(s.c==null){x=1
break}s.l(new C.cE_(s,d,p))
if(d)s.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d(D.dA1(p),null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Gm,w)},
baS(d){var x,w=this
if(w.c!=null)w.l(new C.cDW())
x=w.e
if(x!=null)x.T(0)
w.e=A.cz(B.dt,new C.cDX(w,d))},
Gf(d){return this.b9H(d)},
b9H(d){var x=0,w=A.l(y.H),v=this,u
var $async$Gf=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ad(u,!1).ai(A.bk(new C.cDR(v,d),N.as6,y.y)),$async$Gf)
case 2:if(v.c!=null)v.hj()
return A.j(null,w)}})
return A.k($async$Gf,w)},
A(d){var x=null,w=D.e6O(d,B.Fb,"Todas as pessoas cadastradas","Cadastros")
return A.by(x,B.M,A.cg(!1,A.x(A.a([w,A.a0(this.gavj()?E.fp_:R.PP(this.baU(),x,new C.cE7(this)),1)],y.p),B.j,x,B.d,B.e,0,B.i),B.X,!0),x,x,x)},
baU(){var x=this,w=null,v=x.gbGJ(),u=x.f.length,t=x.w,s=v.length
u=u<t?1:0
return A.jm(!0,w,w,new C.cE6(x,v),2+s+u,w,w,w,B.D4,B.h7,w,B.A)}}
C.agl.prototype={
K(){return new C.aJt()}}
C.aJt.prototype={
A(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.N,k=A.a5(["categoria","Momento","faixa_etaria","Idade","dor","Dor principal"],l,l),j=D.a2W(J.w(n.a.c,n.d)),i=B.c.cf(j,1,new C.c2l())
l=A.r(16)
x=A.ah(B.a6,1)
w=y.p
v=A.a([],w)
for(u=new A.bw(k,A.N(k).i("bw<1,2>")).gS(0);u.t();){t=u.d
v.push(L.iG(m,m,A.d(t.b,m,m,m,m,m,m,m,m,m),m,m,new C.c2m(n,t),n.d===t.a,m,m,m,m))}v=A.a([E.ekQ,B.y,A.cv(B.aA,v,B.aM,m,8,8),B.aa],w)
if(j.length===0)v.push(E.ek1)
else for(u=A.c3(j,0,A.cw(8,"count",y.S),A.a_(j).c),s=u.$ti,u=new A.b0(u,u.gD(0),s.i("b0<at.E>")),s=s.i("at.E");u.t();){r=u.d
if(r==null)r=s.a(r)
q=J.P(r)
p=q.h(r,"rotulo")
o=B.b.q(A.n(p==null?"":p))
p=new A.ap(999,999)
B.c.v(v,A.a([new A.aV(B.F,B.d,B.e,B.j,m,B.i,m,0,A.a([new A.aO(1,B.Q,A.d(o.length===0||o==="null"?"N\xe3o informado":o,m,2,m,m,m,E.dYz,m,m,m),m),B.W,A.d(""+D.ig(q.h(r,"total")),m,m,m,m,m,K.avS,m,m,m)],w),m),B.ak,new A.ox(8,new A.aC(p,p,p,p),D.ig(q.h(r,"total"))/i,B.aY,B.bP,m,m,m,m),B.y],w))}return A.t(m,A.x(v,B.n,m,B.d,B.e,0,B.i),B.h,m,m,new A.u(B.x,m,x,l,m,m,B.k),m,m,m,m,B.af,m,m,1/0)}}
C.aHv.prototype={
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="ultimo_sinal_em",j="areas_interesse",i="banido_ate",h=new A.aL(Date.now(),0,!1),g=this.c,f=J.P(g),e=f.h(g,"online_agora"),d=J.fG(e),a0=d.u(e,!0)||d.u(e,1)||A.n(e).toLowerCase()==="true"||D.dJQ(f.h(g,k),h),a1=D.f_(f.h(g,"celular"),D.f_(f.h(g,"whatsapp"),""))
e=y.j
if(e.b(f.h(g,j))){e=J.bC(e.a(f.h(g,j)),new C.bYk(),y.N).bE(0,new C.bYl())
x=A.G(e,e.$ti.i("K.E"))}else x=B.r
e=y.s
d=A.a([D.f_(f.h(g,"persona_label"),D.f_(f.h(g,"categoria"),"")),D.f_(f.h(g,"faixa_etaria"),""),D.f_(f.h(g,"dor_label"),"")],e)
w=a1.length!==0
if(w)d.push("Celular "+a1)
v=f.h(g,"premium")
u=J.fG(v)
if(u.u(v,!0)||u.u(v,1)||A.n(v).toLowerCase()==="true")d.push(D.f_(f.h(g,"plano"),"Premium"))
v=y.U
t=A.G(new A.R(d,new C.bYm(),v),v.i("K.E"))
e=A.a([D.aYI(f.h(g,"provider"))],e)
if(w)e.push("Celular "+a1)
else e.push("Sem telefone")
e.push("Cadastro "+D.Cm(f.h(g,"criado_em")))
if(a0)e.push("online em "+D.f_(f.h(g,"funcao_atual"),D.dL6(D.f_(f.h(g,"rota_atual"),""))))
else if(D.Gq(f.h(g,k))!=null)e.push("\xfaltimo sinal "+D.dTj(f.h(g,k),h))
s=B.c.a3(e," \xb7 ")
e=A.G(t,y.N)
if(x.length!==0)e.push(B.c.a3(x,", "))
r=B.c.a3(e," \xb7 ")
e=A.n(f.h(g,"id"))
d=A.r(16)
w=A.r(16)
v=A.r(16)
u=A.ah(B.a6,1)
q=y.p
p=A.a([new D.a08(g,24,l)],q)
if(a0)p.push(F.Rt)
o=A.a([A.a0(A.d(D.aYD(g),l,1,B.w,l,l,E.e_V,l,l,l),1)],q)
n=f.h(g,"premium")
m=J.fG(n)
if(m.u(n,!0)||m.u(n,1)||A.n(n).toLowerCase()==="true")B.c.v(o,A.a([B.aS,F.Vh],q))
if(a0)B.c.v(o,A.a([B.aS,E.fo9],q))
if(D.Gq(f.h(g,i))!=null&&D.Gq(f.h(g,i)).j6(h))B.c.v(o,A.a([B.aS,F.aAC],q))
o=A.M(o,B.j,l,B.d,B.e,0,l,l)
g=A.d(D.f_(f.h(g,"email"),"Sem e-mail"),l,1,B.w,l,l,B.hI,l,l,l)
f=A.d(s,l,1,B.w,l,l,K.HY,l,l,l)
return A.aY(!1,B.G,!0,d,A.aB(!1,w,!0,A.t(l,A.M(A.a([new A.aN(B.V,l,B.a0,B.t,p,l),B.W,A.a0(A.x(A.a([o,B.aD,g,B.aD,f,B.aD,A.d(r.length===0?"Sem escolhas da triagem":r,l,1,B.w,l,l,M.jR,l,l,l)],q),B.n,l,B.ap,B.e,0,B.i),1),B.bD,B.kt],q),B.j,l,B.d,B.e,0,l,l),B.h,l,l,new A.u(l,l,u,v,l,l,B.k),l,112,l,l,B.hy,l,l,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.d,l,l,l,l,l,l,l),B.h,B.x,0,new A.z("admin-cadastro-card-"+e,y.O),l,l,l,l,B.T)}}
var z=a.updateTypes(["C(U<c,@>)","~(c)","uN(D)"])
C.cDS.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cDT.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cDU.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cDY.prototype={
$0(){var x=this.a
if(this.b)x.as=!0
else{x.Q=!0
x.z=null}},
$S:0}
C.cDZ.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b
if(t){w=A.G(u.f,y.P)
x=w
J.e4(x,v.c)
x=x}else x=v.c
u.f=x
x=v.d
w=J.P(x)
u.w=D.ig(w.h(x,"total"))
if(!t)u.r=D.a2X(w.h(x,"distribuicao"))
u.as=u.Q=!1
u.z=null},
$S:0}
C.cE_.prototype={
$0(){var x=this.a
x.as=x.Q=!1
if(!this.b)x.z=this.c},
$S:0}
C.cDW.prototype={
$0(){},
$S:0}
C.cDX.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.cDV(x,this.b))
x.hj()},
$S:0}
C.cDV.prototype={
$0(){return this.a.x=B.b.q(this.b)},
$S:0}
C.cDR.prototype={
$1(d){this.a.a.toString
return new D.uN(this.b,null,null,null)},
$S:z+2}
C.cE7.prototype={
$0(){return this.a.hj()},
$S:3}
C.cE6.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null
if(e===0){x=o.a
w=x.d
w=A.cT(n,B.r,!1,n,!0,B.t,n,A.cV(),w,n,n,n,n,n,2,A.ed(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Procurar por nome ou e-mail",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,B.kq,n,n,n,n,n,n,w.a.a.length===0?n:A.b6(n,n,n,n,B.hC,n,n,new C.cE1(x),n,n,n,"Limpar procura",n),n,n,n,n,n,n),B.D,!0,n,n,!0,n,!1,n,B.aJ,n,n,n,E.f7F,n,n,n,n,n,1,n,n,!1,"\u2022",n,x.gbaR(),n,n,n,!1,n,n,!1,n,!0,n,B.an,n,n,n,n,n,n,n,n,n,n,n,n,!0,B.ai,n,B.aR,n,B.jP,n,n)
v=y.p
u=A.a([],v)
for(t=y.O,s=0;s<8;++s){r=E.cHW[s]
q=r.a
B.c.v(u,A.a([L.iG(n,new A.z("admin-cadastro-filtro-"+q,t),A.d(r.b,n,n,n,n,n,n,n,n,n),n,E.dX1,new C.cE2(x,r),x.y===q,n,n,n,n),B.P],v))}w=A.a([w,B.Z,A.dE(A.M(u,B.j,n,B.d,B.e,0,n,n),n,B.D,n,n,n,n,!1,B.F),B.Z],v)
if(!x.Q&&x.z==null){if(x.at)u="Filtrando pessoas..."
else{u=o.b.length
t=x.w
q=t===1?"pessoa":"pessoas"
q=""+u+" de "+t+" "+q
u=q}w.push(A.d(u,n,n,n,n,n,O.awP,n,n,n))}w.push(U.avf(A.a([new C.agl(x.r,n)],v),B.bU,n,n,n,n,n,n,B.X,E.ecE))
w.push(B.Z)
return A.aS(new A.b7(H.jU,A.x(w,B.n,n,B.d,B.e,0,B.i),n),n,n,n)}if(e===1){x=o.a
if(x.Q)return G.amW
w=x.z
if(w!=null)return new A.ab(n,320,new D.Sb(w,new C.cE3(x),n),n)
if(x.f.length===0)return new A.ab(n,280,new I.a2K("Nenhuma pessoa encontrada",x.y==="todos"?"Confira o nome ou o e-mail procurado e tente de novo.":"Nenhuma pessoa neste filtro nas p\xe1ginas carregadas. Toque em Todos para ver a lista inteira.",n),n)
return B.b9}p=e-2
x=o.b
if(p<x.length)return A.aS(new A.b7(H.jU,new A.B(Q.bt,new C.aHv(x[p],new C.cE4(o.a,x,p),n),n),n),n,n,n)
x=o.a
w=x.as
v=w?n:new C.cE5(x)
w=w?G.atR:V.Or
return A.aS(new A.b7(H.jU,new A.B(T.jB,A.fk(w,n,A.d("Mostrar mais pessoas ("+x.f.length+" de "+x.w+")",n,n,n,n,n,n,n,n,n),v,n),n),n),n,n,n)},
$S:344}
C.cE1.prototype={
$0(){var x=this.a
x.d.co(0,B.c3)
x.l(new C.cE0(x))
x.hj()},
$S:0}
C.cE0.prototype={
$0(){return this.a.x=""},
$S:0}
C.cE2.prototype={
$1(d){this.a.YX(this.b.a)
return null},
$S:6}
C.cE3.prototype={
$0(){this.a.hj()
return null},
$S:0}
C.cE4.prototype={
$0(){this.a.Gf(this.b[this.c])
return null},
$S:0}
C.cE5.prototype={
$0(){this.a.Gm(!0)
return null},
$S:0}
C.c2l.prototype={
$2(d,e){return Math.max(d,D.ig(J.w(e,"total")))},
$S:87}
C.c2m.prototype={
$1(d){var x=this.a
return x.l(new C.c2k(x,this.b))},
$S:6}
C.c2k.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.bYk.prototype={
$1(d){return B.b.q(A.n(d))},
$S:24}
C.bYl.prototype={
$1(d){return d.length!==0},
$S:1}
C.bYm.prototype={
$1(d){return d.length!==0},
$S:1};(function installTearOffs(){var x=a._instance_1u
var w
x(w=C.alN.prototype,"gazo","bkX",0)
x(w,"gbaR","baS",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Y,[C.JQ,C.agl])
x(A.a6,[C.alN,C.aJt])
x(A.ci,[C.cDS,C.cDT,C.cDU,C.cDY,C.cDZ,C.cE_,C.cDW,C.cDX,C.cDV,C.cE7,C.cE1,C.cE0,C.cE3,C.cE4,C.cE5,C.c2k])
x(A.bV,[C.cDR,C.cE2,C.c2m,C.bYk,C.bYl,C.bYm])
x(A.cI,[C.cE6,C.c2l])
w(C.aHv,A.Z)})()
A.bE(b.typeUniverse,JSON.parse('{"agl":{"Y":[],"m":[]},"JQ":{"Y":[],"m":[]},"alN":{"a6":["JQ"]},"aJt":{"a6":["agl"]},"aHv":{"Z":[],"m":[]}}'))
var y=(function rtii(){var x=A.J
return{s:x("q<c>"),p:x("q<m>"),j:x("L<@>"),P:x("U<c,@>"),N:x("c"),O:x("z<c>"),U:x("R<c>"),q:x("fl"),y:x("C"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.dzD=new A.X("premium","Premium")
E.dyx=new A.X("google","Google")
E.dvz=new A.X("apple","Apple iOS")
E.duZ=new A.X("email","E-mail")
E.dz_=new A.X("telefone","Com telefone")
E.dxL=new A.X("banidos","Banidos")
E.cHW=x([W.rG,G.arF,E.dzD,E.dyx,E.dvz,E.duZ,E.dz_,E.dxL],A.J("q<+(c,c)>"))
E.dX1=new A.o(!0,null,null,null,null,null,null,B.aN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.dYz=new A.o(!0,B.a5,null,null,null,null,13,B.aN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.e_V=new A.o(!0,B.a5,null,null,null,null,15,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.ecE=new A.F("Escolhas da triagem",null,P.Tg,null,null,null,null,null,null,null,null)
E.ek1=new A.F("Sem respostas para mostrar ainda.",null,B.ca,null,null,null,null,null,null,null,null)
E.ekQ=new A.F("Distribui\xe7\xe3o das respostas mais recentes de cada pessoa.",null,X.br,null,null,null,null,null,null,null,null)
E.f7F=new A.z("admin-cadastro-busca",y.O)
E.fo9=new D.Gd("ONLINE",B.bv,null)
E.fp_=new I.a2K("Acesso restrito","Entre com uma conta de administrador para ver os cadastros.",null)})()};
(a=>{a["rjhqsKEImJo90T6YU22zXC2twUQ="]=a.current})($__dart_deferred_initializers__);