((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,D,F,G,C={
e6j(){return new C.Hb(null)},
Hb:function Hb(d){this.a=d},
ahz:function ahz(d,e,f){var _=this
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
crx:function crx(d,e){this.a=d
this.b=e},
cry:function cry(d){this.a=d},
crz:function crz(d){this.a=d},
crD:function crD(d,e){this.a=d
this.b=e},
crE:function crE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
crF:function crF(d,e,f){this.a=d
this.b=e
this.c=f},
crB:function crB(){},
crC:function crC(d,e){this.a=d
this.b=e},
crA:function crA(d,e){this.a=d
this.b=e},
crw:function crw(d,e){this.a=d
this.b=e},
crN:function crN(d){this.a=d},
crM:function crM(d,e){this.a=d
this.b=e},
crH:function crH(d){this.a=d},
crG:function crG(d){this.a=d},
crI:function crI(d,e){this.a=d
this.b=e},
crJ:function crJ(d){this.a=d},
crK:function crK(d,e,f){this.a=d
this.b=e
this.c=f},
crL:function crL(d){this.a=d},
ace:function ace(d,e){this.c=d
this.a=e},
aEy:function aEy(){this.d="categoria"
this.c=this.a=null},
bTR:function bTR(){},
bTS:function bTS(d,e){this.a=d
this.b=e},
bTQ:function bTQ(d,e){this.a=d
this.b=e},
aCH:function aCH(d,e,f){this.c=d
this.d=e
this.a=f},
bOW:function bOW(){},
bOX:function bOX(){},
bOY:function bOY(){}},E,H,I
J=c[1]
A=c[0]
B=c[2]
D=c[27]
F=c[33]
G=c[34]
C=a.updateHolder(c[13],C)
E=c[32]
H=c[22]
I=c[31]
C.Hb.prototype={
M(){return new C.ahz(new A.cJ(B.bl,$.aD()),B.bI,B.bX)}}
C.ahz.prototype={
gbA_(){var x=this.f,w=A.T(x).i("S<1>")
x=A.B(new A.S(x,this.gav2(),w),w.i("G.E"))
x.$flags=1
return x},
beG(d){var x,w,v=J.O(d),u=D.eB(v.h(d,"provider"),"").toLowerCase()
switch(this.y){case"online":x=v.h(d,"online_agora")
w=J.f9(x)
v=w.q(x,!0)||w.q(x,1)||A.m(x).toLowerCase()==="true"||D.dnX(v.h(d,"ultimo_sinal_em"),new A.aU(Date.now(),0,!1))
break
case"premium":v=v.h(d,"premium")
x=J.f9(v)
v=x.q(v,!0)||x.q(v,1)||A.m(v).toLowerCase()==="true"
break
case"google":v=u==="google"
break
case"apple":v=u==="apple"
break
case"email":v=u.length===0||u==="email"
break
case"telefone":v=D.eB(v.h(d,"celular"),"").length!==0||D.eB(v.h(d,"whatsapp"),"").length!==0
break
case"banidos":v=D.E7(v.h(d,"banido_ate"))
v=v==null?null:v.jl(new A.aU(Date.now(),0,!1))
v=v===!0
break
default:v=!0
break}return v},
Wp(d){return this.b6Z(d)},
b6Z(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$Wp=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:if(u.y===d){x=1
break}u.l(new C.crx(u,d))
if(d==="todos"){x=1
break}u.l(new C.cry(u))
t=u.gav2()
s=0
case 3:if(u.c!=null){r=u.f
q=A.T(r).i("S<1>")
r=A.B(new A.S(r,t,q),q.i("G.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.w&&s<10}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return A.b(u.F5(!0),$async$Wp)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new C.crz(u))
case 1:return A.i(v,w)}})
return A.j($async$Wp,w)},
garl(){var x,w,v,u
this.a.toString
try{v=$.be().b
v===$&&A.d()
v=v.gaO().e.a
v=v==null?null:v.r
v=A.vI(v==null?null:v.z)
return!v}catch(u){x=A.W(u)
w=A.al(u)
return!0}},
a0(){this.a5()
if(!this.garl())this.h9()},
p(){var x=this.e
if(x!=null)x.T(0)
x=this.d
x.a3$=$.aD()
x.Z$=0
this.a6()},
b5l(d,e,f){this.a.toString
return D.Qk("admin_cadastros_estudos",A.Z(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,y.z))},
F5(d){return this.bb5(d)},
h9(){return this.F5(!1)},
bb5(d){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$F5=A.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.as||s.f.length>=s.w
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new C.crD(s,d))
u=4
n=s.x
x=7
return A.b(s.b5l(n,50,d?s.f.length:0),$async$F5)
case 7:r=f
q=D.a_d(J.w(r,"itens"))
if(s.c==null){x=1
break}s.l(new C.crE(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.W(l)
o=A.al(l)
if(s.c==null){x=1
break}s.l(new C.crF(s,d,p))
if(d)s.c.X(y.q).f.ar(A.bW(null,null,null,null,null,B.r,null,A.c(D.dfl(p),null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$F5,w)},
b5k(d){var x,w=this
if(w.c!=null)w.l(new C.crB())
x=w.e
if(x!=null)x.T(0)
w.e=A.cy(B.e0,new C.crC(w,d))},
EY(d){return this.b4f(d)},
b4f(d){var x=0,w=A.k(y.H),v=this,u
var $async$EY=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ag(u,!1).aB(A.bx(new C.crw(v,d),I.aoF,y.y)),$async$EY)
case 2:if(v.c!=null)v.h9()
return A.i(null,w)}})
return A.j($async$EY,w)},
B(d){var x=null,w=D.dKI(d,B.E5,"Todas as pessoas cadastradas","Cadastros")
return A.bM(x,B.Q,A.cc(!1,A.u(A.a([w,A.R(this.garl()?E.egG:A.V9(this.b5o(),x,new C.crN(this)),1)],y.p),B.j,x,B.d,B.e,0,B.i),B.U,!0),x,x,x,x)},
b5o(){var x=this,w=null,v=x.gbA_(),u=x.f.length,t=x.w,s=v.length
u=u<t?1:0
return A.l4(!0,w,w,new C.crM(x,v),2+s+u,w,w,w,B.KP,B.fI,w,B.C,!1)}}
C.ace.prototype={
M(){return new C.aEy()}}
C.aEy.prototype={
B(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.N,k=A.Z(["categoria","Momento","faixa_etaria","Idade","dor","Dor principal"],l,l),j=D.a_d(J.w(n.a.c,n.d)),i=B.c.cO(j,1,new C.bTR())
l=A.o(16)
x=A.a3(B.a2,1)
w=y.p
v=A.a([],w)
for(u=new A.bu(k,A.I(k).i("bu<1,2>")).gR(0);u.t();){t=u.d
v.push(A.ke(m,m,m,A.c(t.b,m,m,m,m,m,m,m,m,m),m,m,new C.bTS(n,t),n.d===t.a,m,m,m,m))}v=A.a([E.dSZ,B.y,A.cm(B.aB,v,B.aK,m,8,8),B.ak],w)
if(j.length===0)v.push(E.dSg)
else for(u=A.c5(j,0,A.cG(8,"count",y.S),A.T(j).c),s=u.$ti,u=new A.b_(u,u.gD(0),s.i("b_<aq.E>")),s=s.i("aq.E");u.t();){r=u.d
if(r==null)r=s.a(r)
q=J.O(r)
p=q.h(r,"rotulo")
o=B.b.u(A.m(p==null?"":p))
p=new A.ak(999,999)
B.c.v(v,A.a([new A.aW(B.F,B.d,B.e,B.j,m,B.i,m,0,A.a([new A.aM(1,B.P,A.c(o.length===0||o==="null"?"N\xe3o informado":o,m,2,m,m,m,E.dwD,m,m,m),m),B.T,A.c(""+D.iF(q.h(r,"total")),m,m,m,m,m,B.ass,m,m,m)],w),m),B.ap,new A.mo(8,new A.ax(p,p,p,p),D.iF(q.h(r,"total"))/i,B.aH,B.bV,m,m,m,m),B.y],w))}return A.p(m,A.u(v,B.n,m,B.d,B.e,0,B.i),B.h,m,m,new A.q(B.v,m,x,l,m,m,B.k),m,m,m,m,B.ae,m,m,1/0)}}
C.aCH.prototype={
B(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="ultimo_sinal_em",j="areas_interesse",i="banido_ate",h=new A.aU(Date.now(),0,!1),g=this.c,f=J.O(g),e=f.h(g,"online_agora"),d=J.f9(e),a0=d.q(e,!0)||d.q(e,1)||A.m(e).toLowerCase()==="true"||D.dnX(f.h(g,k),h),a1=D.eB(f.h(g,"celular"),D.eB(f.h(g,"whatsapp"),""))
e=y.j
if(e.b(f.h(g,j))){e=J.by(e.a(f.h(g,j)),new C.bOW(),y.N).bH(0,new C.bOX())
x=A.B(e,e.$ti.i("G.E"))}else x=B.t
e=y.s
d=A.a([D.eB(f.h(g,"persona_label"),D.eB(f.h(g,"categoria"),"")),D.eB(f.h(g,"faixa_etaria"),""),D.eB(f.h(g,"dor_label"),"")],e)
w=a1.length!==0
if(w)d.push("Celular "+a1)
v=f.h(g,"premium")
u=J.f9(v)
if(u.q(v,!0)||u.q(v,1)||A.m(v).toLowerCase()==="true")d.push(D.eB(f.h(g,"plano"),"Premium"))
v=y.U
t=A.B(new A.S(d,new C.bOY(),v),v.i("G.E"))
e=A.a([D.aTj(f.h(g,"provider"))],e)
if(w)e.push("Celular "+a1)
else e.push("Sem telefone")
e.push("Cadastro "+D.AA(f.h(g,"criado_em")))
if(a0)e.push("online em "+D.eB(f.h(g,"funcao_atual"),D.dp3(D.eB(f.h(g,"rota_atual"),""))))
else if(D.E7(f.h(g,k))!=null)e.push("\xfaltimo sinal "+D.dx8(f.h(g,k),h))
s=B.c.a4(e," \xb7 ")
e=A.B(t,y.N)
if(x.length!==0)e.push(B.c.a4(x,", "))
r=B.c.a4(e," \xb7 ")
e=A.m(f.h(g,"id"))
d=A.o(16)
w=A.o(16)
v=A.o(16)
u=A.a3(B.a2,1)
q=y.p
p=A.a([new D.Xu(g,24,l)],q)
if(a0)p.push(F.PE)
o=A.a([A.R(A.c(D.aTh(g),l,1,B.u,l,l,E.dyO,l,l,l),1)],q)
n=f.h(g,"premium")
m=J.f9(n)
if(m.q(n,!0)||m.q(n,1)||A.m(n).toLowerCase()==="true")B.c.v(o,A.a([B.aS,F.Te],q))
if(a0)B.c.v(o,A.a([B.aS,E.efX],q))
if(D.E7(f.h(g,i))!=null&&D.E7(f.h(g,i)).jl(h))B.c.v(o,A.a([B.aS,F.awN],q))
o=A.F(o,B.j,l,B.d,B.e,0,l,l)
g=A.c(D.eB(f.h(g,"email"),"Sem e-mail"),l,1,B.u,l,l,B.hU,l,l,l)
f=A.c(s,l,1,B.u,l,l,B.Gz,l,l,l)
return A.aL(!1,B.B,!0,d,A.ar(!1,w,!0,A.p(l,A.F(A.a([new A.aH(B.R,l,B.Z,B.r,p,l),B.T,A.R(A.u(A.a([o,B.aI,g,B.aI,f,B.aI,A.c(r.length===0?"Sem escolhas da triagem":r,l,1,B.u,l,l,B.jx,l,l,l)],q),B.n,l,B.aj,B.e,0,B.i),1),B.bM,B.m0],q),B.j,l,B.d,B.e,0,l,l),B.h,l,l,new A.q(l,l,u,v,l,l,B.k),l,112,l,l,B.hD,l,l,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.d,l,l,l,l,l,l,l),B.h,B.v,0,new A.K("admin-cadastro-card-"+e,y.O),l,l,l,l,B.N)}}
var z=a.updateTypes(["C(a8<e,@>)","~(e)","tt(E)"])
C.crx.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cry.prototype={
$0(){return this.a.at=!0},
$S:0}
C.crz.prototype={
$0(){return this.a.at=!1},
$S:0}
C.crD.prototype={
$0(){var x=this.a
if(this.b)x.as=!0
else{x.Q=!0
x.z=null}},
$S:0}
C.crE.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b
if(t){w=A.B(u.f,y.P)
x=w
J.em(x,v.c)
x=x}else x=v.c
u.f=x
x=v.d
w=J.O(x)
u.w=D.iF(w.h(x,"total"))
if(!t)u.r=D.a_e(w.h(x,"distribuicao"))
u.as=u.Q=!1
u.z=null},
$S:0}
C.crF.prototype={
$0(){var x=this.a
x.as=x.Q=!1
if(!this.b)x.z=this.c},
$S:0}
C.crB.prototype={
$0(){},
$S:0}
C.crC.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.crA(x,this.b))
x.h9()},
$S:0}
C.crA.prototype={
$0(){return this.a.x=B.b.u(this.b)},
$S:0}
C.crw.prototype={
$1(d){this.a.a.toString
return new D.tt(this.b,null,null,null)},
$S:z+2}
C.crN.prototype={
$0(){return this.a.h9()},
$S:1}
C.crM.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null
if(e===0){x=o.a
w=x.d
w=A.cL(n,B.t,!1,n,!0,B.r,n,A.cP(),w,n,n,n,n,n,2,A.e7(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Procurar por nome ou e-mail",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,B.kP,n,n,n,n,n,n,w.a.a.length===0?n:A.aQ(n,n,n,n,B.hg,n,n,new C.crH(x),n,n,n,"Limpar procura",n),n,n,n,n,n,n),B.D,!0,n,n,!0,n,!1,n,B.aN,n,n,n,E.e2M,n,n,n,n,n,1,n,n,!1,"\u2022",n,x.gb5j(),n,n,n,!1,n,n,!1,n,!0,n,B.as,n,n,n,n,n,n,n,n,n,n,n,n,!0,B.ah,n,B.aY,n,B.vN,n,n)
v=y.p
u=A.a([],v)
for(t=y.O,s=0;s<8;++s){r=E.cjF[s]
q=r.a
B.c.v(u,A.a([A.ke(n,n,new A.K("admin-cadastro-filtro-"+q,t),A.c(r.b,n,n,n,n,n,n,n,n,n),n,E.dv2,new C.crI(x,r),x.y===q,n,n,n,n),B.O],v))}w=A.a([w,B.a0,A.dy(A.F(u,B.j,n,B.d,B.e,0,n,n),n,B.D,n,n,n,n,!1,B.F),B.a0],v)
if(!x.Q&&x.z==null){if(x.at)u="Filtrando pessoas..."
else{u=o.b.length
t=x.w
q=t===1?"pessoa":"pessoas"
q=""+u+" de "+t+" "+q
u=q}w.push(A.c(u,n,n,n,n,n,B.atm,n,n,n))}w.push(A.aqK(A.a([new C.ace(x.r,n)],v),B.bW,n,n,n,n,n,n,B.U,E.dLc))
w.push(B.a0)
return A.aT(new A.b8(B.lt,A.u(w,B.n,n,B.d,B.e,0,B.i),n),n,n,n)}if(e===1){x=o.a
if(x.Q)return G.ajx
w=x.z
if(w!=null)return new A.a0(n,320,new D.P1(w,new C.crJ(x),n),n)
if(x.f.length===0)return new A.a0(n,280,new H.a_2("Nenhuma pessoa encontrada",x.y==="todos"?"Confira o nome ou o e-mail procurado e tente de novo.":"Nenhuma pessoa neste filtro nas p\xe1ginas carregadas. Toque em Todos para ver a lista inteira.",n),n)
return B.bh}p=e-2
x=o.b
if(p<x.length)return A.aT(new A.b8(B.lt,new A.y(B.bs,new C.aCH(x[p],new C.crK(o.a,x,p),n),n),n),n,n,n)
x=o.a
w=x.as
v=w?n:new C.crL(x)
w=w?G.aqr:B.MV
return A.aT(new A.b8(B.lt,new A.y(B.jk,A.eN(w,n,A.c("Mostrar mais pessoas ("+x.f.length+" de "+x.w+")",n,n,n,n,n,n,n,n,n),v,n),n),n),n,n,n)},
$S:286}
C.crH.prototype={
$0(){var x=this.a
x.d.cC(0,B.ch)
x.l(new C.crG(x))
x.h9()},
$S:0}
C.crG.prototype={
$0(){return this.a.x=""},
$S:0}
C.crI.prototype={
$1(d){this.a.Wp(this.b.a)
return null},
$S:7}
C.crJ.prototype={
$0(){this.a.h9()
return null},
$S:0}
C.crK.prototype={
$0(){this.a.EY(this.b[this.c])
return null},
$S:0}
C.crL.prototype={
$0(){this.a.F5(!0)
return null},
$S:0}
C.bTR.prototype={
$2(d,e){return Math.max(d,D.iF(J.w(e,"total")))},
$S:159}
C.bTS.prototype={
$1(d){var x=this.a
return x.l(new C.bTQ(x,this.b))},
$S:7}
C.bTQ.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.bOW.prototype={
$1(d){return B.b.u(A.m(d))},
$S:23}
C.bOX.prototype={
$1(d){return d.length!==0},
$S:2}
C.bOY.prototype={
$1(d){return d.length!==0},
$S:2};(function installTearOffs(){var x=a._instance_1u
var w
x(w=C.ahz.prototype,"gav2","beG",0)
x(w,"gb5j","b5k",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.a9,[C.Hb,C.ace])
x(A.ab,[C.ahz,C.aEy])
x(A.jF,[C.crx,C.cry,C.crz,C.crD,C.crE,C.crF,C.crB,C.crC,C.crA,C.crN,C.crH,C.crG,C.crJ,C.crK,C.crL,C.bTQ])
x(A.iY,[C.crw,C.crI,C.bTS,C.bOW,C.bOX,C.bOY])
x(A.lA,[C.crM,C.bTR])
w(C.aCH,A.ah)})()
A.k4(b.typeUniverse,JSON.parse('{"ace":{"a9":[],"l":[]},"Hb":{"a9":[],"l":[]},"ahz":{"ab":["Hb"]},"aEy":{"ab":["ace"]},"aCH":{"ah":[],"l":[]}}'))
var y=(function rtii(){var x=A.ao
return{s:x("H<e>"),p:x("H<l>"),j:x("L<@>"),P:x("a8<e,@>"),N:x("e"),O:x("K<e>"),U:x("S<e>"),q:x("q9"),y:x("C"),z:x("@"),S:x("v"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.d9s=new A.P("premium","Premium")
E.d8q=new A.P("google","Google")
E.d5A=new A.P("apple","Apple iOS")
E.d51=new A.P("email","E-mail")
E.d8R=new A.P("telefone","Com telefone")
E.d7E=new A.P("banidos","Banidos")
E.cjF=x([B.yY,G.aob,E.d9s,E.d8q,E.d5A,E.d51,E.d8R,E.d7E],A.ao("H<+(e,e)>"))
E.dv2=new A.n(!0,null,null,null,null,null,null,B.aD,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.dwD=new A.n(!0,B.a5,null,null,null,null,13,B.aD,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.dyO=new A.n(!0,B.a5,null,null,null,null,15,B.Y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.dLc=new A.z("Escolhas da triagem",null,B.Ro,null,null,null,null,null,null,null,null)
E.dSg=new A.z("Sem respostas para mostrar ainda.",null,B.c3,null,null,null,null,null,null,null,null)
E.dSZ=new A.z("Distribui\xe7\xe3o das respostas mais recentes de cada pessoa.",null,B.bq,null,null,null,null,null,null,null,null)
E.e2M=new A.K("admin-cadastro-busca",y.O)
E.efX=new D.Av("ONLINE",B.bS,null)
E.egG=new H.a_2("Acesso restrito","Entre com uma conta de administrador para ver os cadastros.",null)})()};
(a=>{a["V9VI1mVrfAZBxRiHglwAv15b7do="]=a.current})($__dart_deferred_initializers__);