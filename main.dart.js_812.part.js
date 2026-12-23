((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,M,N,O,I,P,F,Q,R,S,T,D,G,H,U,V,W,C={
efB(){return new C.It(null)},
It:function It(d){this.a=d},
ajT:function ajT(d,e,f){var _=this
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
cwZ:function cwZ(d,e){this.a=d
this.b=e},
cx_:function cx_(d){this.a=d},
cx0:function cx0(d){this.a=d},
cx4:function cx4(d,e){this.a=d
this.b=e},
cx5:function cx5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cx6:function cx6(d,e,f){this.a=d
this.b=e
this.c=f},
cx2:function cx2(){},
cx3:function cx3(d,e){this.a=d
this.b=e},
cx1:function cx1(d,e){this.a=d
this.b=e},
cwY:function cwY(d,e){this.a=d
this.b=e},
cxe:function cxe(d){this.a=d},
cxd:function cxd(d,e){this.a=d
this.b=e},
cx8:function cx8(d){this.a=d},
cx7:function cx7(d){this.a=d},
cx9:function cx9(d,e){this.a=d
this.b=e},
cxa:function cxa(d){this.a=d},
cxb:function cxb(d,e,f){this.a=d
this.b=e
this.c=f},
cxc:function cxc(d){this.a=d},
aes:function aes(d,e){this.c=d
this.a=e},
aGY:function aGY(){this.d="categoria"
this.c=this.a=null},
bYm:function bYm(){},
bYn:function bYn(d,e){this.a=d
this.b=e},
bYl:function bYl(d,e){this.a=d
this.b=e},
aF5:function aF5(d,e,f){this.c=d
this.d=e
this.a=f},
bTu:function bTu(){},
bTv:function bTv(){},
bTw:function bTw(){}},E,K,X,L,Y,Z
J=c[1]
A=c[0]
B=c[2]
M=c[254]
N=c[250]
O=c[185]
I=c[237]
P=c[243]
F=c[252]
Q=c[256]
R=c[176]
S=c[255]
T=c[259]
D=c[108]
G=c[248]
H=c[253]
U=c[249]
V=c[246]
W=c[257]
C=a.updateHolder(c[11],C)
E=c[245]
K=c[80]
X=c[244]
L=c[247]
Y=c[251]
Z=c[258]
C.It.prototype={
M(){return new C.ajT(new A.cR(B.bj,$.aF()),P.bx,B.c_)}}
C.ajT.prototype={
gbCJ(){var x=this.f,w=A.a0(x).i("Y<1>")
x=A.G(new A.Y(x,this.gaxj(),w),w.i("M.E"))
x.$flags=1
return x},
bhs(d){var x,w,v=J.R(d),u=D.eR(v.h(d,"provider"),"").toLowerCase()
switch(this.y){case"online":x=v.h(d,"online_agora")
w=J.ft(x)
v=w.t(x,!0)||w.t(x,1)||A.n(x).toLowerCase()==="true"||D.dw9(v.h(d,"ultimo_sinal_em"),new A.aQ(Date.now(),0,!1))
break
case"premium":v=v.h(d,"premium")
x=J.ft(v)
v=x.t(v,!0)||x.t(v,1)||A.n(v).toLowerCase()==="true"
break
case"google":v=u==="google"
break
case"apple":v=u==="apple"
break
case"email":v=u.length===0||u==="email"
break
case"telefone":v=D.eR(v.h(d,"celular"),"").length!==0||D.eR(v.h(d,"whatsapp"),"").length!==0
break
case"banidos":v=D.Ff(v.h(d,"banido_ate"))
v=v==null?null:v.jp(new A.aQ(Date.now(),0,!1))
v=v===!0
break
default:v=!0
break}return v},
XC(d){return this.b9D(d)},
b9D(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$XC=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:if(u.y===d){x=1
break}u.l(new C.cwZ(u,d))
if(d==="todos"){x=1
break}u.l(new C.cx_(u))
t=u.gaxj()
s=0
case 3:if(u.c!=null){r=u.f
q=A.a0(r).i("Y<1>")
r=A.G(new A.Y(r,t,q),q.i("M.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.w&&s<10}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return A.b(u.Fy(!0),$async$XC)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new C.cx0(u))
case 1:return A.j(v,w)}})
return A.k($async$XC,w)},
gath(){var x,w,v,u
this.a.toString
try{v=$.bb().b
v===$&&A.f()
v=v.gaL().e.a
v=v==null?null:v.r
v=A.wm(v==null?null:v.z)
return!v}catch(u){x=A.a1(u)
w=A.an(u)
return!0}},
a0(){this.a6()
if(!this.gath())this.hb()},
p(){var x=this.e
if(x!=null)x.T(0)
x=this.d
x.a5$=$.aF()
x.a_$=0
this.a7()},
b7U(d,e,f){this.a.toString
return D.Sg("admin_cadastros_estudos",A.a4(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,y.z))},
Fy(d){return this.bdI(d)},
hb(){return this.Fy(!1)},
bdI(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Fy=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.as||s.f.length>=s.w
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new C.cx4(s,d))
u=4
n=s.x
x=7
return A.b(s.b7U(n,50,d?s.f.length:0),$async$Fy)
case 7:r=f
q=D.a1w(J.x(r,"itens"))
if(s.c==null){x=1
break}s.l(new C.cx5(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a1(l)
o=A.an(l)
if(s.c==null){x=1
break}s.l(new C.cx6(s,d,p))
if(d)s.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d(D.dn1(p),null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Fy,w)},
b7T(d){var x,w=this
if(w.c!=null)w.l(new C.cx2())
x=w.e
if(x!=null)x.T(0)
w.e=A.cw(B.dS,new C.cx3(w,d))},
Fq(d){return this.b6J(d)},
b6J(d){var x=0,w=A.l(y.H),v=this,u
var $async$Fq=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ai(u,!1).aq(A.bs(new C.cwY(v,d),X.apZ,y.y)),$async$Fq)
case 2:if(v.c!=null)v.hb()
return A.j(null,w)}})
return A.k($async$Fq,w)},
A(d){var x=null,w=D.dTn(d,B.Ex,"Todas as pessoas cadastradas","Cadastros")
return A.bP(x,B.R,A.cj(!1,A.w(A.a([w,A.Z(this.gath()?E.ffE:O.X4(this.b7X(),x,new C.cxe(this)),1)],y.p),B.j,x,B.d,B.e,0,B.i),B.W,!0),x,x,x)},
b7X(){var x=this,w=null,v=x.gbCJ(),u=x.f.length,t=x.w,s=v.length
u=u<t?1:0
return A.lG(!0,w,w,new C.cxd(x,v),2+s+u,w,w,w,V.Lg,B.fV,w,B.C,!1)}}
C.aes.prototype={
M(){return new C.aGY()}}
C.aGY.prototype={
A(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.N,k=A.a4(["categoria","Momento","faixa_etaria","Idade","dor","Dor principal"],l,l),j=D.a1w(J.x(n.a.c,n.d)),i=B.c.cq(j,1,new C.bYm())
l=A.p(16)
x=A.ab(B.a2,1)
w=y.p
v=A.a([],w)
for(u=new A.bz(k,A.N(k).i("bz<1,2>")).gR(0);u.q();){t=u.d
v.push(I.jw(m,m,m,A.d(t.b,m,m,m,m,m,m,m,m,m),m,m,new C.bYn(n,t),n.d===t.a,m,m,m,m))}v=A.a([E.eeU,B.y,A.cs(B.aA,v,B.aM,m,8,8),B.ag],w)
if(j.length===0)v.push(E.ee7)
else for(u=A.ce(j,0,A.cS(8,"count",y.S),A.a0(j).c),s=u.$ti,u=new A.b_(u,u.gD(0),s.i("b_<as.E>")),s=s.i("as.E");u.q();){r=u.d
if(r==null)r=s.a(r)
q=J.R(r)
p=q.h(r,"rotulo")
o=B.b.u(A.n(p==null?"":p))
p=new A.ao(999,999)
B.c.v(v,A.a([new A.aV(B.G,B.d,B.e,B.j,m,B.i,m,0,A.a([new A.aN(1,B.P,A.d(o.length===0||o==="null"?"N\xe3o informado":o,m,2,m,m,m,E.dTc,m,m,m),m),B.S,A.d(""+D.jc(q.h(r,"total")),m,m,m,m,m,L.atI,m,m,m)],w),m),B.al,new A.mR(8,new A.az(p,p,p,p),D.jc(q.h(r,"total"))/i,B.aH,B.bU,m,m,m,m),B.y],w))}return A.q(m,A.w(v,B.n,m,B.d,B.e,0,B.i),B.h,m,m,new A.u(B.w,m,x,l,m,m,B.k),m,m,m,m,B.ae,m,m,1/0)}}
C.aF5.prototype={
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="ultimo_sinal_em",j="areas_interesse",i="banido_ate",h=new A.aQ(Date.now(),0,!1),g=this.c,f=J.R(g),e=f.h(g,"online_agora"),d=J.ft(e),a0=d.t(e,!0)||d.t(e,1)||A.n(e).toLowerCase()==="true"||D.dw9(f.h(g,k),h),a1=D.eR(f.h(g,"celular"),D.eR(f.h(g,"whatsapp"),""))
e=y.j
if(e.b(f.h(g,j))){e=J.bC(e.a(f.h(g,j)),new C.bTu(),y.N).bC(0,new C.bTv())
x=A.G(e,e.$ti.i("M.E"))}else x=B.u
e=y.s
d=A.a([D.eR(f.h(g,"persona_label"),D.eR(f.h(g,"categoria"),"")),D.eR(f.h(g,"faixa_etaria"),""),D.eR(f.h(g,"dor_label"),"")],e)
w=a1.length!==0
if(w)d.push("Celular "+a1)
v=f.h(g,"premium")
u=J.ft(v)
if(u.t(v,!0)||u.t(v,1)||A.n(v).toLowerCase()==="true")d.push(D.eR(f.h(g,"plano"),"Premium"))
v=y.U
t=A.G(new A.Y(d,new C.bTw(),v),v.i("M.E"))
e=A.a([D.aVO(f.h(g,"provider"))],e)
if(w)e.push("Celular "+a1)
else e.push("Sem telefone")
e.push("Cadastro "+D.Bj(f.h(g,"criado_em")))
if(a0)e.push("online em "+D.eR(f.h(g,"funcao_atual"),D.dxk(D.eR(f.h(g,"rota_atual"),""))))
else if(D.Ff(f.h(g,k))!=null)e.push("\xfaltimo sinal "+D.dFv(f.h(g,k),h))
s=B.c.a3(e," \xb7 ")
e=A.G(t,y.N)
if(x.length!==0)e.push(B.c.a3(x,", "))
r=B.c.a3(e," \xb7 ")
e=A.n(f.h(g,"id"))
d=A.p(16)
w=A.p(16)
v=A.p(16)
u=A.ab(B.a2,1)
q=y.p
p=A.a([new D.ZK(g,24,l)],q)
if(a0)p.push(G.Qe)
o=A.a([A.Z(A.d(D.aVL(g),l,1,B.v,l,l,E.dVm,l,l,l),1)],q)
n=f.h(g,"premium")
m=J.ft(n)
if(m.t(n,!0)||m.t(n,1)||A.n(n).toLowerCase()==="true")B.c.v(o,A.a([B.aQ,G.TR],q))
if(a0)B.c.v(o,A.a([B.aQ,E.feP],q))
if(D.Ff(f.h(g,i))!=null&&D.Ff(f.h(g,i)).jp(h))B.c.v(o,A.a([B.aQ,G.ay9],q))
o=A.K(o,B.j,l,B.d,B.e,0,l,l)
g=A.d(D.eR(f.h(g,"email"),"Sem e-mail"),l,1,B.v,l,l,B.hW,l,l,l)
f=A.d(s,l,1,B.v,l,l,L.H_,l,l,l)
return A.aR(!1,B.D,!0,d,A.au(!1,w,!0,A.q(l,A.K(A.a([new A.aO(B.U,l,B.a1,B.r,p,l),B.S,A.Z(A.w(A.a([o,B.aK,g,B.aK,f,B.aK,A.d(r.length===0?"Sem escolhas da triagem":r,l,1,B.v,l,l,U.jI,l,l,l)],q),B.n,l,B.ak,B.e,0,B.i),1),B.bG,B.m9],q),B.j,l,B.d,B.e,0,l,l),B.h,l,l,new A.u(l,l,u,v,l,l,B.k),l,112,l,l,B.hF,l,l,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.d,l,l,l,l,l,l,l),B.h,B.w,0,new A.F("admin-cadastro-card-"+e,y.O),l,l,l,l,B.O)}}
var z=a.updateTypes(["A(U<c,@>)","~(c)","ue(E)"])
C.cwZ.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cx_.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cx0.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cx4.prototype={
$0(){var x=this.a
if(this.b)x.as=!0
else{x.Q=!0
x.z=null}},
$S:0}
C.cx5.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b
if(t){w=A.G(u.f,y.P)
x=w
J.ev(x,v.c)
x=x}else x=v.c
u.f=x
x=v.d
w=J.R(x)
u.w=D.jc(w.h(x,"total"))
if(!t)u.r=D.a1x(w.h(x,"distribuicao"))
u.as=u.Q=!1
u.z=null},
$S:0}
C.cx6.prototype={
$0(){var x=this.a
x.as=x.Q=!1
if(!this.b)x.z=this.c},
$S:0}
C.cx2.prototype={
$0(){},
$S:0}
C.cx3.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.cx1(x,this.b))
x.hb()},
$S:0}
C.cx1.prototype={
$0(){return this.a.x=B.b.u(this.b)},
$S:0}
C.cwY.prototype={
$1(d){this.a.a.toString
return new D.ue(this.b,null,null,null)},
$S:z+2}
C.cxe.prototype={
$0(){return this.a.hb()},
$S:4}
C.cxd.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null
if(e===0){x=o.a
w=x.d
w=A.cU(n,B.u,!1,n,!0,B.r,n,A.cX(),w,n,n,n,n,n,2,A.ef(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Procurar por nome ou e-mail",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,N.l1,n,n,n,n,n,n,w.a.a.length===0?n:A.aW(n,n,n,n,B.hm,n,n,new C.cx8(x),n,n,n,"Limpar procura",n),n,n,n,n,n,n),B.E,!0,n,n,!0,n,!1,n,B.aL,n,n,n,E.f13,n,n,n,n,n,1,n,n,!1,"\u2022",n,x.gb7S(),n,n,n,!1,n,n,!1,n,!0,n,B.aq,n,n,n,n,n,n,n,n,n,n,n,n,!0,B.ah,n,B.aU,n,B.w1,n,n)
v=y.p
u=A.a([],v)
for(t=y.O,s=0;s<8;++s){r=E.cE0[s]
q=r.a
B.c.v(u,A.a([I.jw(n,n,new A.F("admin-cadastro-filtro-"+q,t),A.d(r.b,n,n,n,n,n,n,n,n,n),n,E.dRA,new C.cx9(x,r),x.y===q,n,n,n,n),B.Q],v))}w=A.a([w,B.Y,A.dE(A.K(u,B.j,n,B.d,B.e,0,n,n),n,B.E,n,n,n,n,!1,B.G),B.Y],v)
if(!x.Q&&x.z==null){if(x.at)u="Filtrando pessoas..."
else{u=o.b.length
t=x.w
q=t===1?"pessoa":"pessoas"
q=""+u+" de "+t+" "+q
u=q}w.push(A.d(u,n,n,n,n,n,Y.auD,n,n,n))}w.push(R.atb(A.a([new C.aes(x.r,n)],v),B.bY,n,n,n,n,n,n,B.W,E.e6S))
w.push(B.Y)
return A.aZ(new A.bd(F.lB,A.w(w,B.n,n,B.d,B.e,0,B.i),n),n,n,n)}if(e===1){x=o.a
if(x.Q)return H.akS
w=x.z
if(w!=null)return new A.ac(n,320,new D.QW(w,new C.cxa(x),n),n)
if(x.f.length===0)return new A.ac(n,280,new K.a1k("Nenhuma pessoa encontrada",x.y==="todos"?"Confira o nome ou o e-mail procurado e tente de novo.":"Nenhuma pessoa neste filtro nas p\xe1ginas carregadas. Toque em Todos para ver a lista inteira.",n),n)
return B.bg}p=e-2
x=o.b
if(p<x.length)return A.aZ(new A.bd(F.lB,new A.B(M.bp,new C.aF5(x[p],new C.cxb(o.a,x,p),n),n),n),n,n,n)
x=o.a
w=x.as
v=w?n:new C.cxc(x)
w=w?H.arK:S.No
return A.aZ(new A.bd(F.lB,new A.B(Q.jr,A.f7(w,n,A.d("Mostrar mais pessoas ("+x.f.length+" de "+x.w+")",n,n,n,n,n,n,n,n,n),v,n),n),n),n,n,n)},
$S:287}
C.cx8.prototype={
$0(){var x=this.a
x.d.cA(0,B.ch)
x.l(new C.cx7(x))
x.hb()},
$S:0}
C.cx7.prototype={
$0(){return this.a.x=""},
$S:0}
C.cx9.prototype={
$1(d){this.a.XC(this.b.a)
return null},
$S:6}
C.cxa.prototype={
$0(){this.a.hb()
return null},
$S:0}
C.cxb.prototype={
$0(){this.a.Fq(this.b[this.c])
return null},
$S:0}
C.cxc.prototype={
$0(){this.a.Fy(!0)
return null},
$S:0}
C.bYm.prototype={
$2(d,e){return Math.max(d,D.jc(J.x(e,"total")))},
$S:138}
C.bYn.prototype={
$1(d){var x=this.a
return x.l(new C.bYl(x,this.b))},
$S:6}
C.bYl.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.bTu.prototype={
$1(d){return B.b.u(A.n(d))},
$S:23}
C.bTv.prototype={
$1(d){return d.length!==0},
$S:1}
C.bTw.prototype={
$1(d){return d.length!==0},
$S:1};(function installTearOffs(){var x=a._instance_1u
var w
x(w=C.ajT.prototype,"gaxj","bhs",0)
x(w,"gb7S","b7T",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.X,[C.It,C.aes])
x(A.a6,[C.ajT,C.aGY])
x(A.cg,[C.cwZ,C.cx_,C.cx0,C.cx4,C.cx5,C.cx6,C.cx2,C.cx3,C.cx1,C.cxe,C.cx8,C.cx7,C.cxa,C.cxb,C.cxc,C.bYl])
x(A.bV,[C.cwY,C.cx9,C.bYn,C.bTu,C.bTv,C.bTw])
x(A.cG,[C.cxd,C.bYm])
w(C.aF5,A.a2)})()
A.bH(b.typeUniverse,JSON.parse('{"aes":{"X":[],"m":[]},"It":{"X":[],"m":[]},"ajT":{"a6":["It"]},"aGY":{"a6":["aes"]},"aF5":{"a2":[],"m":[]}}'))
var y=(function rtii(){var x=A.H
return{s:x("r<c>"),p:x("r<m>"),j:x("L<@>"),P:x("U<c,@>"),N:x("c"),O:x("F<c>"),U:x("Y<c>"),q:x("f5"),y:x("A"),z:x("@"),S:x("t"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.duW=new A.V("premium","Premium")
E.dtT=new A.V("google","Google")
E.dr0=new A.V("apple","Apple iOS")
E.dqs=new A.V("email","E-mail")
E.duj=new A.V("telefone","Com telefone")
E.dt4=new A.V("banidos","Banidos")
E.cE0=x([W.vJ,H.apy,E.duW,E.dtT,E.dr0,E.dqs,E.duj,E.dt4],A.H("r<+(c,c)>"))
E.dRA=new A.o(!0,null,null,null,null,null,null,B.aI,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.dTc=new A.o(!0,B.a7,null,null,null,null,13,B.aI,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.dVm=new A.o(!0,B.a7,null,null,null,null,15,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.e6S=new A.D("Escolhas da triagem",null,Z.S0,null,null,null,null,null,null,null,null)
E.ee7=new A.D("Sem respostas para mostrar ainda.",null,B.c3,null,null,null,null,null,null,null,null)
E.eeU=new A.D("Distribui\xe7\xe3o das respostas mais recentes de cada pessoa.",null,T.bu,null,null,null,null,null,null,null,null)
E.f13=new A.F("admin-cadastro-busca",y.O)
E.feP=new D.Bd("ONLINE",B.bA,null)
E.ffE=new K.a1k("Acesso restrito","Entre com uma conta de administrador para ver os cadastros.",null)})()};
(a=>{a["VRy5Si2abtv1ACN8Fbyvo5hD2LQ="]=a.current})($__dart_deferred_initializers__);