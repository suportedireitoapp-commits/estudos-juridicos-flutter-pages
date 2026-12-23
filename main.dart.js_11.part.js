((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
dVx(){return new C.Gl(null)},
Gl:function Gl(d){this.a=d},
afv:function afv(d,e,f){var _=this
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
cjY:function cjY(d,e){this.a=d
this.b=e},
cjZ:function cjZ(d){this.a=d},
ck_:function ck_(d){this.a=d},
ck3:function ck3(d,e){this.a=d
this.b=e},
ck4:function ck4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ck5:function ck5(d,e,f){this.a=d
this.b=e
this.c=f},
ck1:function ck1(){},
ck2:function ck2(d,e){this.a=d
this.b=e},
ck0:function ck0(d,e){this.a=d
this.b=e},
cjX:function cjX(d,e){this.a=d
this.b=e},
ckd:function ckd(d){this.a=d},
ckc:function ckc(d,e){this.a=d
this.b=e},
ck7:function ck7(d){this.a=d},
ck6:function ck6(d){this.a=d},
ck8:function ck8(d,e){this.a=d
this.b=e},
ck9:function ck9(d){this.a=d},
cka:function cka(d,e,f){this.a=d
this.b=e
this.c=f},
ckb:function ckb(d){this.a=d},
aao:function aao(d,e){this.c=d
this.a=e},
aBK:function aBK(){this.d="categoria"
this.c=this.a=null},
bOt:function bOt(){},
bOu:function bOu(d,e){this.a=d
this.b=e},
bOs:function bOs(d,e){this.a=d
this.b=e},
azU:function azU(d,e,f){this.c=d
this.d=e
this.a=f},
bJJ:function bJJ(){},
bJK:function bJK(){},
bJL:function bJL(){}},E,H,I,D,F,G
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[11],C)
E=c[18]
H=c[14]
I=c[17]
D=c[16]
F=c[19]
G=c[20]
C.Gl.prototype={
O(){return new C.afv(new A.cO(B.bs,$.aE()),B.bD,B.bU)}}
C.afv.prototype={
gbzg(){var x=this.f,w=A.R(x).i("T<1>")
x=A.B(new A.T(x,this.gauN(),w),w.i("D.E"))
x.$flags=1
return x},
bdO(d){var x,w,v=J.O(d),u=D.ev(v.h(d,"provider"),"").toLowerCase()
switch(this.y){case"online":x=v.h(d,"online_agora")
w=J.fi(x)
v=w.q(x,!0)||w.q(x,1)||A.l(x).toLowerCase()==="true"||D.dd4(v.h(d,"ultimo_sinal_em"),new A.aS(Date.now(),0,!1))
break
case"premium":v=v.h(d,"premium")
x=J.fi(v)
v=x.q(v,!0)||x.q(v,1)||A.l(v).toLowerCase()==="true"
break
case"google":v=u==="google"
break
case"apple":v=u==="apple"
break
case"email":v=u.length===0||u==="email"
break
case"telefone":v=D.ev(v.h(d,"celular"),"").length!==0||D.ev(v.h(d,"whatsapp"),"").length!==0
break
case"banidos":v=D.Df(v.h(d,"banido_ate"))
v=v==null?null:v.jk(new A.aS(Date.now(),0,!1))
v=v===!0
break
default:v=!0
break}return v},
Wj(d){return this.b6e(d)},
b6e(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$Wj=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:if(u.y===d){x=1
break}u.l(new C.cjY(u,d))
if(d==="todos"){x=1
break}u.l(new C.cjZ(u))
t=u.gauN()
s=0
case 3:if(u.c!=null){r=u.f
q=A.R(r).i("T<1>")
r=A.B(new A.T(r,t,q),q.i("D.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.w&&s<10}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return A.b(u.ET(!0),$async$Wj)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new C.ck_(u))
case 1:return A.i(v,w)}})
return A.j($async$Wj,w)},
gar8(){var x,w,v,u
this.a.toString
try{v=$.ba().b
v===$&&A.c()
v=v.gaN().e.a
v=v==null?null:v.r
v=A.v7(v==null?null:v.z)
return!v}catch(u){x=A.U(u)
w=A.aj(u)
return!0}},
a1(){this.a6()
if(!this.gar8())this.h1()},
p(){var x=this.e
if(x!=null)x.V(0)
x=this.d
x.a5$=$.aE()
x.Z$=0
this.a7()},
b4J(d,e,f){this.a.toString
return D.P0("admin_cadastros_estudos",A.W(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,y.z))},
ET(d){return this.bap(d)},
h1(){return this.ET(!1)},
bap(d){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$ET=A.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.as||s.f.length>=s.w
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new C.ck3(s,d))
u=4
n=s.x
x=7
return A.b(s.b4J(n,50,d?s.f.length:0),$async$ET)
case 7:r=f
q=D.Yx(J.w(r,"itens"))
if(s.c==null){x=1
break}s.l(new C.ck4(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.U(l)
o=A.aj(l)
if(s.c==null){x=1
break}s.l(new C.ck5(s,d,p))
if(d)s.c.W(y.q).f.aw(A.bQ(null,null,null,null,null,B.r,null,A.d(D.d4V(p),null,null,null,null,null,null,null,null,null),null,B.Z,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$ET,w)},
b4I(d){var x,w=this
if(w.c!=null)w.l(new C.ck1())
x=w.e
if(x!=null)x.V(0)
w.e=A.cy(B.f2,new C.ck2(w,d))},
EL(d){return this.b3D(d)},
b3D(d){var x=0,w=A.k(y.H),v=this,u
var $async$EL=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ah(u,!1).aG(A.bJ(new C.cjX(v,d),I.amg,y.y)),$async$EL)
case 2:if(v.c!=null)v.h1()
return A.i(null,w)}})
return A.j($async$EL,w)},
B(d){var x=null,w=D.dz_(d,B.CO,"Todas as pessoas cadastradas","Cadastros")
return A.bW(x,B.S,A.cm(!1,A.u(A.a([w,A.Q(this.gar8()?E.e2o:A.a50(this.b4M(),x,new C.ckd(this)),1)],y.p),B.j,x,B.d,B.e,0,B.i),B.T,!0),x,x,x,x)},
b4M(){var x=this,w=null,v=x.gbzg(),u=x.f.length,t=x.w,s=v.length
u=u<t?1:0
return A.kK(!0,w,w,new C.ckc(x,v),2+s+u,w,w,B.Jy,B.fM,w,B.C,!1)}}
C.aao.prototype={
O(){return new C.aBK()}}
C.aBK.prototype={
B(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.N,k=A.W(["categoria","Momento","faixa_etaria","Idade","dor","Dor principal"],l,l),j=D.Yx(J.w(n.a.c,n.d)),i=B.c.cO(j,1,new C.bOt())
l=A.p(16)
x=A.a3(B.a_,1)
w=y.p
v=A.a([],w)
for(u=new A.bt(k,A.G(k).i("bt<1,2>")).gP(0);u.t();){t=u.d
v.push(A.kd(m,m,m,A.d(t.b,m,m,m,m,m,m,m,m,m),m,m,new C.bOu(n,t),n.d===t.a,m,m,m,m))}v=A.a([E.dFI,B.y,A.cA(B.aF,v,B.aK,m,8,8),B.am],w)
if(j.length===0)v.push(E.dEZ)
else for(u=A.c3(j,0,A.cF(8,"count",y.S),A.R(j).c),s=u.$ti,u=new A.aX(u,u.gD(0),s.i("aX<ao.E>")),s=s.i("ao.E");u.t();){r=u.d
if(r==null)r=s.a(r)
q=J.O(r)
p=q.h(r,"rotulo")
o=B.b.u(A.l(p==null?"":p))
p=new A.am(999,999)
B.c.v(v,A.a([new A.aV(B.G,B.d,B.e,B.j,m,B.i,m,0,A.a([new A.aN(1,B.P,A.d(o.length===0||o==="null"?"N\xe3o informado":o,m,2,m,m,m,E.djo,m,m,m),m),B.W,A.d(""+D.iw(q.h(r,"total")),m,m,m,m,m,B.apP,m,m,m)],w),m),B.au,new A.lY(8,new A.aB(p,p,p,p),D.iw(q.h(r,"total"))/i,B.aE,B.bP,m,m,m,m),B.y],w))}return A.o(m,A.u(v,B.n,m,B.d,B.e,0,B.i),B.h,m,m,new A.q(B.w,m,x,l,m,m,B.k),m,m,m,m,B.ae,m,m,1/0)}}
C.azU.prototype={
B(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="ultimo_sinal_em",j="areas_interesse",i="banido_ate",h=new A.aS(Date.now(),0,!1),g=this.c,f=J.O(g),e=f.h(g,"online_agora"),d=J.fi(e),a0=d.q(e,!0)||d.q(e,1)||A.l(e).toLowerCase()==="true"||D.dd4(f.h(g,k),h),a1=D.ev(f.h(g,"celular"),D.ev(f.h(g,"whatsapp"),""))
e=y.j
if(e.b(f.h(g,j))){e=J.br(e.a(f.h(g,j)),new C.bJJ(),y.N).bC(0,new C.bJK())
x=A.B(e,e.$ti.i("D.E"))}else x=B.t
e=y.s
d=A.a([D.ev(f.h(g,"persona_label"),D.ev(f.h(g,"categoria"),"")),D.ev(f.h(g,"faixa_etaria"),""),D.ev(f.h(g,"dor_label"),"")],e)
w=a1.length!==0
if(w)d.push("Celular "+a1)
v=f.h(g,"premium")
u=J.fi(v)
if(u.q(v,!0)||u.q(v,1)||A.l(v).toLowerCase()==="true")d.push(D.ev(f.h(g,"plano"),"Premium"))
v=y.U
t=A.B(new A.T(d,new C.bJL(),v),v.i("D.E"))
e=A.a([D.aPS(f.h(g,"provider"))],e)
if(w)e.push("Celular "+a1)
else e.push("Sem telefone")
e.push("Cadastro "+D.zW(f.h(g,"criado_em")))
if(a0)e.push("online em "+D.ev(f.h(g,"funcao_atual"),D.dea(D.ev(f.h(g,"rota_atual"),""))))
else if(D.Df(f.h(g,k))!=null)e.push("\xfaltimo sinal "+D.dlQ(f.h(g,k),h))
s=B.c.a4(e," \xb7 ")
e=A.B(t,y.N)
if(x.length!==0)e.push(B.c.a4(x,", "))
r=B.c.a4(e," \xb7 ")
e=A.l(f.h(g,"id"))
d=A.p(16)
w=A.p(16)
v=A.p(16)
u=A.a3(B.a_,1)
q=y.p
p=A.a([new D.W2(g,24,l)],q)
if(a0)p.push(F.O4)
o=A.a([A.Q(A.d(D.aPQ(g),l,1,B.u,l,l,E.dlv,l,l,l),1)],q)
n=f.h(g,"premium")
m=J.fi(n)
if(m.q(n,!0)||m.q(n,1)||A.l(n).toLowerCase()==="true")B.c.v(o,A.a([B.aO,F.Rs],q))
if(a0)B.c.v(o,A.a([B.aO,E.e1D],q))
if(D.Df(f.h(g,i))!=null&&D.Df(f.h(g,i)).jk(h))B.c.v(o,A.a([B.aO,F.au5],q))
o=A.H(o,B.j,l,B.d,B.e,0,l,l)
g=A.d(D.ev(f.h(g,"email"),"Sem e-mail"),l,1,B.u,l,l,B.ho,l,l,l)
f=A.d(s,l,1,B.u,l,l,B.F7,l,l,l)
return A.aM(!1,B.B,!0,d,A.au(!1,w,!0,A.o(l,A.H(A.a([new A.aP(B.U,l,B.a1,B.r,p,l),B.W,A.Q(A.u(A.a([o,B.aR,g,B.aR,f,B.aR,A.d(r.length===0?"Sem escolhas da triagem":r,l,1,B.u,l,l,B.j0,l,l,l)],q),B.n,l,B.al,B.e,0,B.i),1),B.bI,B.lq],q),B.j,l,B.d,B.e,0,l,l),B.h,l,l,new A.q(l,l,u,v,l,l,B.k),l,112,l,l,B.k1,l,l,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.d,l,l,l,l,l,l,l),B.h,B.w,0,new A.N("admin-cadastro-card-"+e,y.O),l,l,l,l,B.N)}}
var z=a.updateTypes(["E(a4<e,@>)","~(e)","rW(F)"])
C.cjY.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cjZ.prototype={
$0(){return this.a.at=!0},
$S:0}
C.ck_.prototype={
$0(){return this.a.at=!1},
$S:0}
C.ck3.prototype={
$0(){var x=this.a
if(this.b)x.as=!0
else{x.Q=!0
x.z=null}},
$S:0}
C.ck4.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b
if(t){w=A.B(u.f,y.P)
x=w
J.ej(x,v.c)
x=x}else x=v.c
u.f=x
x=v.d
w=J.O(x)
u.w=D.iw(w.h(x,"total"))
if(!t)u.r=D.Yy(w.h(x,"distribuicao"))
u.as=u.Q=!1
u.z=null},
$S:0}
C.ck5.prototype={
$0(){var x=this.a
x.as=x.Q=!1
if(!this.b)x.z=this.c},
$S:0}
C.ck1.prototype={
$0(){},
$S:0}
C.ck2.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.ck0(x,this.b))
x.h1()},
$S:0}
C.ck0.prototype={
$0(){return this.a.x=B.b.u(this.b)},
$S:0}
C.cjX.prototype={
$1(d){this.a.a.toString
return new D.rW(this.b,null,null,null)},
$S:z+2}
C.ckd.prototype={
$0(){return this.a.h1()},
$S:1}
C.ckc.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null
if(e===0){x=o.a
w=x.d
w=A.cL(n,B.t,!1,n,!0,B.r,n,A.cN(),w,n,n,n,n,n,2,A.e9(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Procurar por nome ou e-mail",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,B.ka,n,n,n,n,n,n,w.a.a.length===0?n:A.aT(n,n,n,n,B.fV,n,n,new C.ck7(x),n,n,n,"Limpar procura",n),n,n,n,n,n,n),B.E,!0,n,n,!0,n,!1,n,B.aI,n,n,n,E.dQ7,n,n,n,n,n,1,n,n,!1,"\u2022",n,x.gb4H(),n,n,n,!1,n,n,!1,n,!0,n,B.ao,n,n,n,n,n,n,n,n,n,n,n,n,!0,B.ai,n,B.aV,n,B.yB,n,n)
v=y.p
u=A.a([],v)
for(t=y.O,s=0;s<8;++s){r=E.caH[s]
q=r.a
B.c.v(u,A.a([A.kd(n,n,new A.N("admin-cadastro-filtro-"+q,t),A.d(r.b,n,n,n,n,n,n,n,n,n),n,E.dhR,new C.ck8(x,r),x.y===q,n,n,n,n),B.O],v))}w=A.a([w,B.a2,A.e_(A.H(u,B.j,n,B.d,B.e,0,n,n),n,B.E,n,n,n,n,!1,B.G),B.a2],v)
if(!x.Q&&x.z==null){if(x.at)u="Filtrando pessoas..."
else{u=o.b.length
t=x.w
q=t===1?"pessoa":"pessoas"
q=""+u+" de "+t+" "+q
u=q}w.push(A.d(u,n,n,n,n,n,B.aqL,n,n,n))}w.push(A.a1s(A.a([new C.aao(x.r,n)],v),B.c3,n,n,n,n,n,n,B.T,E.dxW))
w.push(B.a2)
return A.aW(new A.b8(B.kP,A.u(w,B.n,n,B.d,B.e,0,B.i),n),n,n,n)}if(e===1){x=o.a
if(x.Q)return G.ahi
w=x.z
if(w!=null)return new A.a2(n,320,new D.NL(w,new C.ck9(x),n),n)
if(x.f.length===0)return new A.a2(n,280,new H.Yo("Nenhuma pessoa encontrada",x.y==="todos"?"Confira o nome ou o e-mail procurado e tente de novo.":"Nenhuma pessoa neste filtro nas p\xe1ginas carregadas. Toque em Todos para ver a lista inteira.",n),n)
return B.bd}p=e-2
x=o.b
if(p<x.length)return A.aW(new A.b8(B.kP,new A.z(B.bt,new C.azU(x[p],new C.cka(o.a,x,p),n),n),n),n,n,n)
x=o.a
w=x.as
v=w?n:new C.ckb(x)
w=w?G.anX:B.Lu
return A.aW(new A.b8(B.kP,new A.z(B.iL,A.eJ(w,n,A.d("Mostrar mais pessoas ("+x.f.length+" de "+x.w+")",n,n,n,n,n,n,n,n,n),v,n),n),n),n,n,n)},
$S:305}
C.ck7.prototype={
$0(){var x=this.a
x.d.cL(0,B.co)
x.l(new C.ck6(x))
x.h1()},
$S:0}
C.ck6.prototype={
$0(){return this.a.x=""},
$S:0}
C.ck8.prototype={
$1(d){this.a.Wj(this.b.a)
return null},
$S:7}
C.ck9.prototype={
$0(){this.a.h1()
return null},
$S:0}
C.cka.prototype={
$0(){this.a.EL(this.b[this.c])
return null},
$S:0}
C.ckb.prototype={
$0(){this.a.ET(!0)
return null},
$S:0}
C.bOt.prototype={
$2(d,e){return Math.max(d,D.iw(J.w(e,"total")))},
$S:160}
C.bOu.prototype={
$1(d){var x=this.a
return x.l(new C.bOs(x,this.b))},
$S:7}
C.bOs.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.bJJ.prototype={
$1(d){return B.b.u(A.l(d))},
$S:22}
C.bJK.prototype={
$1(d){return d.length!==0},
$S:2}
C.bJL.prototype={
$1(d){return d.length!==0},
$S:2};(function installTearOffs(){var x=a._instance_1u
var w
x(w=C.afv.prototype,"gauN","bdO",0)
x(w,"gb4H","b4I",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.a9,[C.Gl,C.aao])
x(A.ad,[C.afv,C.aBK])
x(A.nJ,[C.cjY,C.cjZ,C.ck_,C.ck3,C.ck4,C.ck5,C.ck1,C.ck2,C.ck0,C.ckd,C.ck7,C.ck6,C.ck9,C.cka,C.ckb,C.bOs])
x(A.kD,[C.cjX,C.ck8,C.bOu,C.bJJ,C.bJK,C.bJL])
x(A.oI,[C.ckc,C.bOt])
w(C.azU,A.ak)})()
A.qQ(b.typeUniverse,JSON.parse('{"aao":{"a9":[],"n":[]},"Gl":{"a9":[],"n":[]},"afv":{"ad":["Gl"]},"aBK":{"ad":["aao"]},"azU":{"ak":[],"n":[]}}'))
var y=(function rtii(){var x=A.av
return{s:x("J<e>"),p:x("J<n>"),j:x("K<@>"),P:x("a4<e,@>"),N:x("e"),O:x("N<e>"),U:x("T<e>"),q:x("tf"),y:x("E"),z:x("@"),S:x("v"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.cYt=new A.Y("premium","Premium")
E.cXP=new A.Y("google","Google")
E.cVF=new A.Y("apple","Apple iOS")
E.cVl=new A.Y("email","E-mail")
E.cY3=new A.Y("telefone","Com telefone")
E.cX9=new A.Y("banidos","Banidos")
E.caH=x([B.xV,G.alW,E.cYt,E.cXP,E.cVF,E.cVl,E.cY3,E.cX9],A.av("J<+(e,e)>"))
E.dhR=new A.m(!0,null,null,null,null,null,null,B.aC,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.djo=new A.m(!0,B.aa,null,null,null,null,13,B.aC,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.dlv=new A.m(!0,B.aa,null,null,null,null,15,B.V,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.dxW=new A.y("Escolhas da triagem",null,B.PM,null,null,null,null,null,null,null,null)
E.dEZ=new A.y("Sem respostas para mostrar ainda.",null,B.bY,null,null,null,null,null,null,null,null)
E.dFI=new A.y("Distribui\xe7\xe3o das respostas mais recentes de cada pessoa.",null,B.bi,null,null,null,null,null,null,null,null)
E.dQ7=new A.N("admin-cadastro-busca",y.O)
E.e1D=new D.zP("ONLINE",B.bQ,null)
E.e2o=new H.Yo("Acesso restrito","Entre com uma conta de administrador para ver os cadastros.",null)})()};
(a=>{a["JABDTnrSNZDwPqcR3uvuG4Gbc7I="]=a.current})($__dart_deferred_initializers__);