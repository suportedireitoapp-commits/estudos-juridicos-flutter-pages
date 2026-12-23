((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,C={
e3I(){return new C.GY(null)},
GY:function GY(d){this.a=d},
agZ:function agZ(d,e,f){var _=this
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
cpS:function cpS(d,e){this.a=d
this.b=e},
cpT:function cpT(d){this.a=d},
cpU:function cpU(d){this.a=d},
cpY:function cpY(d,e){this.a=d
this.b=e},
cpZ:function cpZ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cq_:function cq_(d,e,f){this.a=d
this.b=e
this.c=f},
cpW:function cpW(){},
cpX:function cpX(d,e){this.a=d
this.b=e},
cpV:function cpV(d,e){this.a=d
this.b=e},
cpR:function cpR(d,e){this.a=d
this.b=e},
cq7:function cq7(d){this.a=d},
cq6:function cq6(d,e){this.a=d
this.b=e},
cq1:function cq1(d){this.a=d},
cq0:function cq0(d){this.a=d},
cq2:function cq2(d,e){this.a=d
this.b=e},
cq3:function cq3(d){this.a=d},
cq4:function cq4(d,e,f){this.a=d
this.b=e
this.c=f},
cq5:function cq5(d){this.a=d},
abF:function abF(d,e){this.c=d
this.a=e},
aDM:function aDM(){this.d="categoria"
this.c=this.a=null},
bSu:function bSu(){},
bSv:function bSv(d,e){this.a=d
this.b=e},
bSt:function bSt(d,e){this.a=d
this.b=e},
aBV:function aBV(d,e,f){this.c=d
this.d=e
this.a=f},
bNA:function bNA(){},
bNB:function bNB(){},
bNC:function bNC(){}},E,H,I,D,F,G
J=c[1]
A=c[0]
B=c[2]
C=a.updateHolder(c[13],C)
E=c[25]
H=c[19]
I=c[24]
D=c[22]
F=c[26]
G=c[27]
C.GY.prototype={
N(){return new C.agZ(new A.cJ(B.bl,$.aD()),B.bH,B.c_)}}
C.agZ.prototype={
gbzv(){var x=this.f,w=A.T(x).i("S<1>")
x=A.B(new A.S(x,this.gauQ(),w),w.i("G.E"))
x.$flags=1
return x},
bee(d){var x,w,v=J.O(d),u=D.eB(v.h(d,"provider"),"").toLowerCase()
switch(this.y){case"online":x=v.h(d,"online_agora")
w=J.f8(x)
v=w.q(x,!0)||w.q(x,1)||A.m(x).toLowerCase()==="true"||D.dlr(v.h(d,"ultimo_sinal_em"),new A.aT(Date.now(),0,!1))
break
case"premium":v=v.h(d,"premium")
x=J.f8(v)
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
case"banidos":v=D.DY(v.h(d,"banido_ate"))
v=v==null?null:v.jk(new A.aT(Date.now(),0,!1))
v=v===!0
break
default:v=!0
break}return v},
Wl(d){return this.b6E(d)},
b6E(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$Wl=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:if(u.y===d){x=1
break}u.l(new C.cpS(u,d))
if(d==="todos"){x=1
break}u.l(new C.cpT(u))
t=u.gauQ()
s=0
case 3:if(u.c!=null){r=u.f
q=A.T(r).i("S<1>")
r=A.B(new A.S(r,t,q),q.i("G.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.w&&s<10}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return A.b(u.F0(!0),$async$Wl)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new C.cpU(u))
case 1:return A.i(v,w)}})
return A.j($async$Wl,w)},
gara(){var x,w,v,u
this.a.toString
try{v=$.bb().b
v===$&&A.d()
v=v.gaN().e.a
v=v==null?null:v.r
v=A.vA(v==null?null:v.z)
return!v}catch(u){x=A.V(u)
w=A.ak(u)
return!0}},
a0(){this.a4()
if(!this.gara())this.h8()},
p(){var x=this.e
if(x!=null)x.T(0)
x=this.d
x.a3$=$.aD()
x.Z$=0
this.a7()},
b50(d,e,f){this.a.toString
return D.PU("admin_cadastros_estudos",A.Z(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,y.z))},
F0(d){return this.baI(d)},
h8(){return this.F0(!1)},
baI(d){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$F0=A.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.as||s.f.length>=s.w
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new C.cpY(s,d))
u=4
n=s.x
x=7
return A.b(s.b50(n,50,d?s.f.length:0),$async$F0)
case 7:r=f
q=D.ZD(J.w(r,"itens"))
if(s.c==null){x=1
break}s.l(new C.cpZ(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.V(l)
o=A.ak(l)
if(s.c==null){x=1
break}s.l(new C.cq_(s,d,p))
if(d)s.c.X(y.q).f.aA(A.bV(null,null,null,null,null,B.r,null,A.c(D.dd5(p),null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$F0,w)},
b5_(d){var x,w=this
if(w.c!=null)w.l(new C.cpW())
x=w.e
if(x!=null)x.T(0)
w.e=A.cx(B.dX,new C.cpX(w,d))},
ET(d){return this.b3V(d)},
b3V(d){var x=0,w=A.k(y.H),v=this,u
var $async$ET=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ag(u,!1).aF(A.bC(new C.cpR(v,d),I.anD,y.y)),$async$ET)
case 2:if(v.c!=null)v.h8()
return A.i(null,w)}})
return A.j($async$ET,w)},
B(d){var x=null,w=D.dI8(d,B.DI,"Todas as pessoas cadastradas","Cadastros")
return A.bT(x,B.Q,A.cf(!1,A.u(A.a([w,A.R(this.gara()?E.ea0:A.UG(this.b53(),x,new C.cq7(this)),1)],y.p),B.j,x,B.d,B.e,0,B.i),B.U,!0),x,x,x,x)},
b53(){var x=this,w=null,v=x.gbzv(),u=x.f.length,t=x.w,s=v.length
u=u<t?1:0
return A.l_(!0,w,w,new C.cq6(x,v),2+s+u,w,w,w,B.Kb,B.fx,w,B.C,!1)}}
C.abF.prototype={
N(){return new C.aDM()}}
C.aDM.prototype={
B(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.N,k=A.Z(["categoria","Momento","faixa_etaria","Idade","dor","Dor principal"],l,l),j=D.ZD(J.w(n.a.c,n.d)),i=B.c.cX(j,1,new C.bSu())
l=A.o(16)
x=A.a3(B.a1,1)
w=y.p
v=A.a([],w)
for(u=new A.bs(k,A.H(k).i("bs<1,2>")).gR(0);u.t();){t=u.d
v.push(A.k7(m,m,m,A.c(t.b,m,m,m,m,m,m,m,m,m),m,m,new C.bSv(n,t),n.d===t.a,m,m,m,m))}v=A.a([E.dMR,B.y,A.ck(B.aB,v,B.aL,m,8,8),B.an],w)
if(j.length===0)v.push(E.dM8)
else for(u=A.c3(j,0,A.cF(8,"count",y.S),A.T(j).c),s=u.$ti,u=new A.aY(u,u.gD(0),s.i("aY<ap.E>")),s=s.i("ap.E");u.t();){r=u.d
if(r==null)r=s.a(r)
q=J.O(r)
p=q.h(r,"rotulo")
o=B.b.u(A.m(p==null?"":p))
p=new A.am(999,999)
B.c.v(v,A.a([new A.aW(B.H,B.d,B.e,B.j,m,B.i,m,0,A.a([new A.aP(1,B.P,A.c(o.length===0||o==="null"?"N\xe3o informado":o,m,2,m,m,m,E.dqK,m,m,m),m),B.V,A.c(""+D.iD(q.h(r,"total")),m,m,m,m,m,B.ark,m,m,m)],w),m),B.as,new A.mi(8,new A.az(p,p,p,p),D.iD(q.h(r,"total"))/i,B.aG,B.bT,m,m,m,m),B.y],w))}return A.p(m,A.u(v,B.n,m,B.d,B.e,0,B.i),B.h,m,m,new A.q(B.v,m,x,l,m,m,B.k),m,m,m,m,B.ae,m,m,1/0)}}
C.aBV.prototype={
B(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="ultimo_sinal_em",j="areas_interesse",i="banido_ate",h=new A.aT(Date.now(),0,!1),g=this.c,f=J.O(g),e=f.h(g,"online_agora"),d=J.f8(e),a0=d.q(e,!0)||d.q(e,1)||A.m(e).toLowerCase()==="true"||D.dlr(f.h(g,k),h),a1=D.eB(f.h(g,"celular"),D.eB(f.h(g,"whatsapp"),""))
e=y.j
if(e.b(f.h(g,j))){e=J.bv(e.a(f.h(g,j)),new C.bNA(),y.N).bF(0,new C.bNB())
x=A.B(e,e.$ti.i("G.E"))}else x=B.t
e=y.s
d=A.a([D.eB(f.h(g,"persona_label"),D.eB(f.h(g,"categoria"),"")),D.eB(f.h(g,"faixa_etaria"),""),D.eB(f.h(g,"dor_label"),"")],e)
w=a1.length!==0
if(w)d.push("Celular "+a1)
v=f.h(g,"premium")
u=J.f8(v)
if(u.q(v,!0)||u.q(v,1)||A.m(v).toLowerCase()==="true")d.push(D.eB(f.h(g,"plano"),"Premium"))
v=y.U
t=A.B(new A.S(d,new C.bNC(),v),v.i("G.E"))
e=A.a([D.aSp(f.h(g,"provider"))],e)
if(w)e.push("Celular "+a1)
else e.push("Sem telefone")
e.push("Cadastro "+D.As(f.h(g,"criado_em")))
if(a0)e.push("online em "+D.eB(f.h(g,"funcao_atual"),D.dmy(D.eB(f.h(g,"rota_atual"),""))))
else if(D.DY(f.h(g,k))!=null)e.push("\xfaltimo sinal "+D.duD(f.h(g,k),h))
s=B.c.a5(e," \xb7 ")
e=A.B(t,y.N)
if(x.length!==0)e.push(B.c.a5(x,", "))
r=B.c.a5(e," \xb7 ")
e=A.m(f.h(g,"id"))
d=A.o(16)
w=A.o(16)
v=A.o(16)
u=A.a3(B.a1,1)
q=y.p
p=A.a([new D.X0(g,24,l)],q)
if(a0)p.push(F.OW)
o=A.a([A.R(A.c(D.aSn(g),l,1,B.u,l,l,E.dsT,l,l,l),1)],q)
n=f.h(g,"premium")
m=J.f8(n)
if(m.q(n,!0)||m.q(n,1)||A.m(n).toLowerCase()==="true")B.c.v(o,A.a([B.aO,F.Sq],q))
if(a0)B.c.v(o,A.a([B.aO,E.e9j],q))
if(D.DY(f.h(g,i))!=null&&D.DY(f.h(g,i)).jk(h))B.c.v(o,A.a([B.aO,F.avD],q))
o=A.F(o,B.j,l,B.d,B.e,0,l,l)
g=A.c(D.eB(f.h(g,"email"),"Sem e-mail"),l,1,B.u,l,l,B.hJ,l,l,l)
f=A.c(s,l,1,B.u,l,l,B.G6,l,l,l)
return A.aK(!1,B.B,!0,d,A.ar(!1,w,!0,A.p(l,A.F(A.a([new A.aI(B.R,l,B.Z,B.r,p,l),B.V,A.R(A.u(A.a([o,B.aN,g,B.aN,f,B.aN,A.c(r.length===0?"Sem escolhas da triagem":r,l,1,B.u,l,l,B.jo,l,l,l)],q),B.n,l,B.ah,B.e,0,B.i),1),B.bM,B.lR],q),B.j,l,B.d,B.e,0,l,l),B.h,l,l,new A.q(l,l,u,v,l,l,B.k),l,112,l,l,B.ht,l,l,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.d,l,l,l,l,l,l,l),B.h,B.v,0,new A.L("admin-cadastro-card-"+e,y.O),l,l,l,l,B.N)}}
var z=a.updateTypes(["D(a4<e,@>)","~(e)","tj(E)"])
C.cpS.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cpT.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cpU.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cpY.prototype={
$0(){var x=this.a
if(this.b)x.as=!0
else{x.Q=!0
x.z=null}},
$S:0}
C.cpZ.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b
if(t){w=A.B(u.f,y.P)
x=w
J.em(x,v.c)
x=x}else x=v.c
u.f=x
x=v.d
w=J.O(x)
u.w=D.iD(w.h(x,"total"))
if(!t)u.r=D.ZE(w.h(x,"distribuicao"))
u.as=u.Q=!1
u.z=null},
$S:0}
C.cq_.prototype={
$0(){var x=this.a
x.as=x.Q=!1
if(!this.b)x.z=this.c},
$S:0}
C.cpW.prototype={
$0(){},
$S:0}
C.cpX.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.cpV(x,this.b))
x.h8()},
$S:0}
C.cpV.prototype={
$0(){return this.a.x=B.b.u(this.b)},
$S:0}
C.cpR.prototype={
$1(d){this.a.a.toString
return new D.tj(this.b,null,null,null)},
$S:z+2}
C.cq7.prototype={
$0(){return this.a.h8()},
$S:1}
C.cq6.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null
if(e===0){x=o.a
w=x.d
w=A.cK(n,B.t,!1,n,!0,B.r,n,A.cO(),w,n,n,n,n,n,2,A.e5(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Procurar por nome ou e-mail",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,B.kB,n,n,n,n,n,n,w.a.a.length===0?n:A.aS(n,n,n,n,B.h9,n,n,new C.cq1(x),n,n,n,"Limpar procura",n),n,n,n,n,n,n),B.E,!0,n,n,!0,n,!1,n,B.aJ,n,n,n,E.dXv,n,n,n,n,n,1,n,n,!1,"\u2022",n,x.gb4Z(),n,n,n,!1,n,n,!1,n,!0,n,B.ar,n,n,n,n,n,n,n,n,n,n,n,n,!0,B.af,n,B.aU,n,B.vt,n,n)
v=y.p
u=A.a([],v)
for(t=y.O,s=0;s<8;++s){r=E.ceV[s]
q=r.a
B.c.v(u,A.a([A.k7(n,n,new A.L("admin-cadastro-filtro-"+q,t),A.c(r.b,n,n,n,n,n,n,n,n,n),n,E.dpd,new C.cq2(x,r),x.y===q,n,n,n,n),B.O],v))}w=A.a([w,B.a0,A.dG(A.F(u,B.j,n,B.d,B.e,0,n,n),n,B.E,n,n,n,n,!1,B.H),B.a0],v)
if(!x.Q&&x.z==null){if(x.at)u="Filtrando pessoas..."
else{u=o.b.length
t=x.w
q=t===1?"pessoa":"pessoas"
q=""+u+" de "+t+" "+q
u=q}w.push(A.c(u,n,n,n,n,n,B.asc,n,n,n))}w.push(A.aq7(A.a([new C.abF(x.r,n)],v),B.bW,n,n,n,n,n,n,B.U,E.dF8))
w.push(B.a0)
return A.aU(new A.b8(B.le,A.u(w,B.n,n,B.d,B.e,0,B.i),n),n,n,n)}if(e===1){x=o.a
if(x.Q)return G.aix
w=x.z
if(w!=null)return new A.a0(n,320,new D.OC(w,new C.cq3(x),n),n)
if(x.f.length===0)return new A.a0(n,280,new H.Zs("Nenhuma pessoa encontrada",x.y==="todos"?"Confira o nome ou o e-mail procurado e tente de novo.":"Nenhuma pessoa neste filtro nas p\xe1ginas carregadas. Toque em Todos para ver a lista inteira.",n),n)
return B.bf}p=e-2
x=o.b
if(p<x.length)return A.aU(new A.b8(B.le,new A.y(B.bx,new C.aBV(x[p],new C.cq4(o.a,x,p),n),n),n),n,n,n)
x=o.a
w=x.as
v=w?n:new C.cq5(x)
w=w?G.apn:B.Me
return A.aU(new A.b8(B.le,new A.y(B.j7,A.eQ(w,n,A.c("Mostrar mais pessoas ("+x.f.length+" de "+x.w+")",n,n,n,n,n,n,n,n,n),v,n),n),n),n,n,n)},
$S:311}
C.cq1.prototype={
$0(){var x=this.a
x.d.cC(0,B.ci)
x.l(new C.cq0(x))
x.h8()},
$S:0}
C.cq0.prototype={
$0(){return this.a.x=""},
$S:0}
C.cq2.prototype={
$1(d){this.a.Wl(this.b.a)
return null},
$S:7}
C.cq3.prototype={
$0(){this.a.h8()
return null},
$S:0}
C.cq4.prototype={
$0(){this.a.ET(this.b[this.c])
return null},
$S:0}
C.cq5.prototype={
$0(){this.a.F0(!0)
return null},
$S:0}
C.bSu.prototype={
$2(d,e){return Math.max(d,D.iD(J.w(e,"total")))},
$S:169}
C.bSv.prototype={
$1(d){var x=this.a
return x.l(new C.bSt(x,this.b))},
$S:7}
C.bSt.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.bNA.prototype={
$1(d){return B.b.u(A.m(d))},
$S:22}
C.bNB.prototype={
$1(d){return d.length!==0},
$S:2}
C.bNC.prototype={
$1(d){return d.length!==0},
$S:2};(function installTearOffs(){var x=a._instance_1u
var w
x(w=C.agZ.prototype,"gauQ","bee",0)
x(w,"gb4Z","b5_",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.a9,[C.GY,C.abF])
x(A.ab,[C.agZ,C.aDM])
x(A.kS,[C.cpS,C.cpT,C.cpU,C.cpY,C.cpZ,C.cq_,C.cpW,C.cpX,C.cpV,C.cq7,C.cq1,C.cq0,C.cq3,C.cq4,C.cq5,C.bSt])
x(A.js,[C.cpR,C.cq2,C.bSv,C.bNA,C.bNB,C.bNC])
x(A.m6,[C.cq6,C.bSu])
w(C.aBV,A.ai)})()
A.lR(b.typeUniverse,JSON.parse('{"abF":{"a9":[],"l":[]},"GY":{"a9":[],"l":[]},"agZ":{"ab":["GY"]},"aDM":{"ab":["abF"]},"aBV":{"ai":[],"l":[]}}'))
var y=(function rtii(){var x=A.aq
return{s:x("I<e>"),p:x("I<l>"),j:x("K<@>"),P:x("a4<e,@>"),N:x("e"),O:x("L<e>"),U:x("S<e>"),q:x("rd"),y:x("D"),z:x("@"),S:x("v"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.d44=new A.P("premium","Premium")
E.d32=new A.P("google","Google")
E.d0c=new A.P("apple","Apple iOS")
E.d_E=new A.P("email","E-mail")
E.d3t=new A.P("telefone","Com telefone")
E.d2g=new A.P("banidos","Banidos")
E.ceV=x([B.yy,G.anc,E.d44,E.d32,E.d0c,E.d_E,E.d3t,E.d2g],A.aq("I<+(e,e)>"))
E.dpd=new A.n(!0,null,null,null,null,null,null,B.aC,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.dqK=new A.n(!0,B.a4,null,null,null,null,13,B.aC,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.dsT=new A.n(!0,B.a4,null,null,null,null,15,B.W,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.dF8=new A.z("Escolhas da triagem",null,B.QE,null,null,null,null,null,null,null,null)
E.dM8=new A.z("Sem respostas para mostrar ainda.",null,B.c1,null,null,null,null,null,null,null,null)
E.dMR=new A.z("Distribui\xe7\xe3o das respostas mais recentes de cada pessoa.",null,B.bn,null,null,null,null,null,null,null,null)
E.dXv=new A.L("admin-cadastro-busca",y.O)
E.e9j=new D.An("ONLINE",B.bQ,null)
E.ea0=new H.Zs("Acesso restrito","Entre com uma conta de administrador para ver os cadastros.",null)})()};
(a=>{a["5iTUJ68IhRYtHKG4dXAGeidN9bs="]=a.current})($__dart_deferred_initializers__);