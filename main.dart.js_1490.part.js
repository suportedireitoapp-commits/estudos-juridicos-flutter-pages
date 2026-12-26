((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,L,M,N,O,P,Q,D,F,G,C={
ewx(){return new C.JW(null)},
JW:function JW(d){this.a=d},
alU:function alU(d,e,f){var _=this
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
cED:function cED(d,e){this.a=d
this.b=e},
cEE:function cEE(d){this.a=d},
cEF:function cEF(d){this.a=d},
cEJ:function cEJ(d,e){this.a=d
this.b=e},
cEK:function cEK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cEL:function cEL(d,e,f){this.a=d
this.b=e
this.c=f},
cEH:function cEH(){},
cEI:function cEI(d,e){this.a=d
this.b=e},
cEG:function cEG(d,e){this.a=d
this.b=e},
cEC:function cEC(d,e){this.a=d
this.b=e},
cET:function cET(d){this.a=d},
cES:function cES(d,e){this.a=d
this.b=e},
cEN:function cEN(d){this.a=d},
cEM:function cEM(d){this.a=d},
cEO:function cEO(d,e){this.a=d
this.b=e},
cEP:function cEP(d){this.a=d},
cEQ:function cEQ(d,e,f){this.a=d
this.b=e
this.c=f},
cER:function cER(d){this.a=d},
agu:function agu(d,e){this.c=d
this.a=e},
aJF:function aJF(){this.d="categoria"
this.c=this.a=null},
c3e:function c3e(){},
c3f:function c3f(d,e){this.a=d
this.b=e},
c3d:function c3d(d,e){this.a=d
this.b=e},
aHH:function aHH(d,e,f){this.c=d
this.d=e
this.a=f},
bZb:function bZb(){},
bZc:function bZc(){},
bZd:function bZd(){}},E,I,R,K,S,T,H,U,V,W
J=c[1]
A=c[0]
B=c[2]
L=c[253]
M=c[251]
N=c[249]
O=c[166]
P=c[256]
Q=c[252]
D=c[113]
F=c[250]
G=c[255]
C=a.updateHolder(c[13],C)
E=c[248]
I=c[81]
R=c[247]
K=c[243]
S=c[205]
T=c[258]
H=c[254]
U=c[257]
V=c[259]
W=c[260]
C.JW.prototype={
K(){return new C.alU(new A.ci(B.aQ,$.aD()),B.bl,B.bI)}}
C.alU.prototype={
gbGN(){var x=this.f,w=A.a2(x).i("R<1>")
x=A.G(new A.R(x,this.gazg(),w),w.i("J.E"))
x.$flags=1
return x},
bkX(d){var x,w,v=J.P(d),u=D.f2(v.h(d,"provider"),"").toLowerCase()
switch(this.y){case"online":x=v.h(d,"online_agora")
w=J.fF(x)
v=w.u(x,!0)||w.u(x,1)||A.n(x).toLowerCase()==="true"||D.dLy(v.h(d,"ultimo_sinal_em"),new A.aK(Date.now(),0,!1))
break
case"premium":v=v.h(d,"premium")
x=J.fF(v)
v=x.u(v,!0)||x.u(v,1)||A.n(v).toLowerCase()==="true"
break
case"google":v=u==="google"
break
case"apple":v=u==="apple"
break
case"email":v=u.length===0||u==="email"
break
case"telefone":v=D.f2(v.h(d,"celular"),"").length!==0||D.f2(v.h(d,"whatsapp"),"").length!==0
break
case"banidos":v=D.Gu(v.h(d,"banido_ate"))
v=v==null?null:v.hm(new A.aK(Date.now(),0,!1))
v=v===!0
break
default:v=!0
break}return v},
YM(d){return this.bcv(d)},
bcv(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$YM=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:if(u.y===d){x=1
break}u.l(new C.cED(u,d))
if(d==="todos"){x=1
break}u.l(new C.cEE(u))
t=u.gazg()
s=0
case 3:if(u.c!=null){r=u.f
q=A.a2(r).i("R<1>")
r=A.G(new A.R(r,t,q),q.i("J.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.w&&s<10}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return A.b(u.Gd(!0),$async$YM)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new C.cEF(u))
case 1:return A.j(v,w)}})
return A.k($async$YM,w)},
gav5(){var x,w,v,u
this.a.toString
try{v=$.b_().b
v===$&&A.f()
v=v.gaL().e.a
v=v==null?null:v.r
v=A.tC(v==null?null:v.z)
return!v}catch(u){x=A.a0(u)
w=A.ak(u)
return!0}},
a2(){this.a7()
if(!this.gav5())this.hg()},
p(){var x=this.e
if(x!=null)x.T(0)
x=this.d
x.a1$=$.aD()
x.Y$=0
this.a5()},
baF(d,e,f){this.a.toString
return D.TR("admin_cadastros_estudos",A.a5(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,y.z))},
Gd(d){return this.bgZ(d)},
hg(){return this.Gd(!1)},
bgZ(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Gd=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.as||s.f.length>=s.w
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new C.cEJ(s,d))
u=4
n=s.x
x=7
return A.b(s.baF(n,50,d?s.f.length:0),$async$Gd)
case 7:r=f
q=D.a32(J.w(r,"itens"))
if(s.c==null){x=1
break}s.l(new C.cEK(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a0(l)
o=A.ak(l)
if(s.c==null){x=1
break}s.l(new C.cEL(s,d,p))
if(d)s.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d(D.dBy(p),null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Gd,w)},
baE(d){var x,w=this
if(w.c!=null)w.l(new C.cEH())
x=w.e
if(x!=null)x.T(0)
w.e=A.cx(B.dv,new C.cEI(w,d))},
G6(d){return this.b9u(d)},
b9u(d){var x=0,w=A.l(y.H),v=this,u
var $async$G6=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ad(u,!1).ai(A.bi(new C.cEC(v,d),R.arP,y.y)),$async$G6)
case 2:if(v.c!=null)v.hg()
return A.j(null,w)}})
return A.k($async$G6,w)},
A(d){var x=null,w=D.e8L(d,B.FF,"Todas as pessoas cadastradas","Cadastros")
return A.bx(x,B.L,A.cg(!1,A.x(A.a([w,A.Z(this.gav5()?E.fne:S.PW(this.baG(),x,new C.cET(this)),1)],y.p),B.j,x,B.d,B.e,0,B.i),B.W,!0),x,x,x)},
baG(){var x=this,w=null,v=x.gbGN(),u=x.f.length,t=x.w,s=v.length
u=u<t?1:0
return A.j2(!0,w,w,new C.cES(x,v),2+s+u,w,w,w,B.Dv,B.fX,w,B.B)}}
C.agu.prototype={
K(){return new C.aJF()}}
C.aJF.prototype={
A(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.N,k=A.a5(["categoria","Momento","faixa_etaria","Idade","dor","Dor principal"],l,l),j=D.a32(J.w(n.a.c,n.d)),i=B.c.ca(j,1,new C.c3e())
l=A.p(16)
x=A.ah(B.a0,1)
w=y.p
v=A.a([],w)
for(u=new A.bt(k,A.N(k).i("bt<1,2>")).gS(0);u.t();){t=u.d
v.push(K.jg(m,m,A.d(t.b,m,m,m,m,m,m,m,m,m),m,m,new C.c3f(n,t),m,n.d===t.a,m,m,m,m))}v=A.a([E.eiU,B.z,A.cv(B.az,v,B.aM,m,8,8),B.a7],w)
if(j.length===0)v.push(E.ei6)
else for(u=A.c3(j,0,A.cw(8,"count",y.S),A.a2(j).c),s=u.$ti,u=new A.bk(u,u.gD(0),s.i("bk<at.E>")),s=s.i("at.E");u.t();){r=u.d
if(r==null)r=s.a(r)
q=J.P(r)
p=q.h(r,"rotulo")
o=B.b.q(A.n(p==null?"":p))
p=new A.ap(999,999)
B.c.v(v,A.a([new A.aV(B.F,B.d,B.e,B.j,m,B.i,m,0,A.a([new A.aO(1,B.P,A.d(o.length===0||o==="null"?"N\xe3o informado":o,m,2,m,m,m,N.ws,m,m,m),m),B.V,A.d(""+D.ie(q.h(r,"total")),m,m,m,m,m,B.pL,m,m,m)],w),m),B.ah,new A.n7(8,new A.ay(p,p,p,p),D.ie(q.h(r,"total"))/i,B.aW,B.bT,m,m,m,m),B.z],w))}return A.r(m,A.x(v,B.n,m,B.d,B.e,0,B.i),B.h,m,m,new A.u(B.y,m,x,l,m,m,B.k),m,m,m,m,B.ac,m,m,1/0)}}
C.aHH.prototype={
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="ultimo_sinal_em",j="areas_interesse",i="banido_ate",h=new A.aK(Date.now(),0,!1),g=this.c,f=J.P(g),e=f.h(g,"online_agora"),d=J.fF(e),a0=d.u(e,!0)||d.u(e,1)||A.n(e).toLowerCase()==="true"||D.dLy(f.h(g,k),h),a1=D.f2(f.h(g,"celular"),D.f2(f.h(g,"whatsapp"),""))
e=y.j
if(e.b(f.h(g,j))){e=J.bB(e.a(f.h(g,j)),new C.bZb(),y.N).bE(0,new C.bZc())
x=A.G(e,e.$ti.i("J.E"))}else x=B.t
e=y.s
d=A.a([D.f2(f.h(g,"persona_label"),D.f2(f.h(g,"categoria"),"")),D.f2(f.h(g,"faixa_etaria"),""),D.f2(f.h(g,"dor_label"),"")],e)
w=a1.length!==0
if(w)d.push("Celular "+a1)
v=f.h(g,"premium")
u=J.fF(v)
if(u.u(v,!0)||u.u(v,1)||A.n(v).toLowerCase()==="true")d.push(D.f2(f.h(g,"plano"),"Premium"))
v=y.U
t=A.G(new A.R(d,new C.bZd(),v),v.i("J.E"))
e=A.a([D.aYX(f.h(g,"provider"))],e)
if(w)e.push("Celular "+a1)
else e.push("Sem telefone")
e.push("Cadastro "+D.Cq(f.h(g,"criado_em")))
if(a0)e.push("online em "+D.f2(f.h(g,"funcao_atual"),D.dMR(D.f2(f.h(g,"rota_atual"),""))))
else if(D.Gu(f.h(g,k))!=null)e.push("\xfaltimo sinal "+D.dVd(f.h(g,k),h))
s=B.c.a3(e," \xb7 ")
e=A.G(t,y.N)
if(x.length!==0)e.push(B.c.a3(x,", "))
r=B.c.a3(e," \xb7 ")
e=A.n(f.h(g,"id"))
d=A.p(16)
w=A.p(16)
v=A.p(16)
u=A.ah(B.a0,1)
q=y.p
p=A.a([new D.a0d(g,24,l)],q)
if(a0)p.push(F.RS)
o=A.a([A.Z(A.d(D.aYS(g),l,1,B.w,l,l,B.mM,l,l,l),1)],q)
n=f.h(g,"premium")
m=J.fF(n)
if(m.u(n,!0)||m.u(n,1)||A.n(n).toLowerCase()==="true")B.c.v(o,A.a([B.aS,F.Vh],q))
if(a0)B.c.v(o,A.a([B.aS,E.fms],q))
if(D.Gu(f.h(g,i))!=null&&D.Gu(f.h(g,i)).hm(h))B.c.v(o,A.a([B.aS,F.azL],q))
o=A.M(o,B.j,l,B.d,B.e,0,l,l)
g=A.d(D.f2(f.h(g,"email"),"Sem e-mail"),l,1,B.w,l,l,B.is,l,l,l)
f=A.d(s,l,1,B.w,l,l,M.wE,l,l,l)
return A.aX(!1,B.H,!0,d,A.az(!1,w,!0,A.r(l,A.M(A.a([new A.aN(B.U,l,B.Z,B.v,p,l),B.V,A.Z(A.x(A.a([o,B.aF,g,B.aF,f,B.aF,A.d(r.length===0?"Sem escolhas da triagem":r,l,1,B.w,l,l,Q.k3,l,l,l)],q),B.n,l,B.am,B.e,0,B.i),1),B.bx,B.lt],q),B.j,l,B.d,B.e,0,l,l),B.h,l,l,new A.u(l,l,u,v,l,l,B.k),l,112,l,l,B.hp,l,l,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.d,l,l,l,l,l,l,l),B.h,B.y,0,new A.z("admin-cadastro-card-"+e,y.O),l,l,l,l,B.S)}}
var z=a.updateTypes(["A(V<c,@>)","~(c)","uM(D)"])
C.cED.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cEE.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cEF.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cEJ.prototype={
$0(){var x=this.a
if(this.b)x.as=!0
else{x.Q=!0
x.z=null}},
$S:0}
C.cEK.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b
if(t){w=A.G(u.f,y.P)
x=w
J.ej(x,v.c)
x=x}else x=v.c
u.f=x
x=v.d
w=J.P(x)
u.w=D.ie(w.h(x,"total"))
if(!t)u.r=D.a33(w.h(x,"distribuicao"))
u.as=u.Q=!1
u.z=null},
$S:0}
C.cEL.prototype={
$0(){var x=this.a
x.as=x.Q=!1
if(!this.b)x.z=this.c},
$S:0}
C.cEH.prototype={
$0(){},
$S:0}
C.cEI.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.cEG(x,this.b))
x.hg()},
$S:0}
C.cEG.prototype={
$0(){return this.a.x=B.b.q(this.b)},
$S:0}
C.cEC.prototype={
$1(d){this.a.a.toString
return new D.uM(this.b,null,null,null)},
$S:z+2}
C.cET.prototype={
$0(){return this.a.hg()},
$S:2}
C.cES.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null
if(e===0){x=o.a
w=x.d
w=A.cT(n,B.t,!1,n,!0,B.v,n,A.cX(),w,n,n,n,n,n,2,A.eb(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Procurar por nome ou e-mail",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,B.kE,n,n,n,n,n,n,w.a.a.length===0?n:A.b5(n,n,n,n,B.hR,n,n,new C.cEN(x),n,n,n,"Limpar procura",n),n,n,n,n,n,n),B.G,!0,n,n,!0,n,!1,n,B.aI,n,n,n,E.f5K,n,n,n,n,n,1,n,n,!1,"\u2022",n,x.gbaD(),n,n,n,!1,n,n,!1,n,!0,n,B.ak,n,n,n,n,n,n,n,n,n,n,n,n,!0,B.ag,n,B.aP,n,B.k_,n,n)
v=y.p
u=A.a([],v)
for(t=y.O,s=0;s<8;++s){r=E.cGG[s]
q=r.a
B.c.v(u,A.a([K.jg(n,new A.z("admin-cadastro-filtro-"+q,t),A.d(r.b,n,n,n,n,n,n,n,n,n),n,B.bh,new C.cEO(x,r),n,x.y===q,n,n,n,n),B.O],v))}w=A.a([w,B.X,A.dF(A.M(u,B.j,n,B.d,B.e,0,n,n),n,B.G,n,n,n,n,!1,B.F),B.X],v)
if(!x.Q&&x.z==null){if(x.at)u="Filtrando pessoas..."
else{u=o.b.length
t=x.w
q=t===1?"pessoa":"pessoas"
q=""+u+" de "+t+" "+q
u=q}w.push(A.d(u,n,n,n,n,n,L.t8,n,n,n))}w.push(O.avq(A.a([new C.agu(x.r,n)],v),B.bO,n,n,n,n,n,n,B.W,E.efo))
w.push(B.X)
return A.aR(new A.b4(H.k6,A.x(w,B.n,n,B.d,B.e,0,B.i),n),n,n,n)}if(e===1){x=o.a
if(x.Q)return G.amD
w=x.z
if(w!=null)return new A.aa(n,320,new D.Sm(w,new C.cEP(x),n),n)
if(x.f.length===0)return new A.aa(n,280,new I.a2R("Nenhuma pessoa encontrada",x.y==="todos"?"Confira o nome ou o e-mail procurado e tente de novo.":"Nenhuma pessoa neste filtro nas p\xe1ginas carregadas. Toque em Todos para ver a lista inteira.",n),n)
return B.b5}p=e-2
x=o.b
if(p<x.length)return A.aR(new A.b4(H.k6,new A.C(B.bk,new C.aHH(x[p],new C.cEQ(o.a,x,p),n),n),n),n,n,n)
x=o.a
w=x.as
v=w?n:new C.cER(x)
w=w?G.atA:P.OT
return A.aR(new A.b4(H.k6,new A.C(U.jN,A.fj(w,n,A.d("Mostrar mais pessoas ("+x.f.length+" de "+x.w+")",n,n,n,n,n,n,n,n,n),v,n),n),n),n,n,n)},
$S:281}
C.cEN.prototype={
$0(){var x=this.a
x.d.cb(0,B.bG)
x.l(new C.cEM(x))
x.hg()},
$S:0}
C.cEM.prototype={
$0(){return this.a.x=""},
$S:0}
C.cEO.prototype={
$1(d){this.a.YM(this.b.a)
return null},
$S:6}
C.cEP.prototype={
$0(){this.a.hg()
return null},
$S:0}
C.cEQ.prototype={
$0(){this.a.G6(this.b[this.c])
return null},
$S:0}
C.cER.prototype={
$0(){this.a.Gd(!0)
return null},
$S:0}
C.c3e.prototype={
$2(d,e){return Math.max(d,D.ie(J.w(e,"total")))},
$S:87}
C.c3f.prototype={
$1(d){var x=this.a
return x.l(new C.c3d(x,this.b))},
$S:6}
C.c3d.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.bZb.prototype={
$1(d){return B.b.q(A.n(d))},
$S:24}
C.bZc.prototype={
$1(d){return d.length!==0},
$S:1}
C.bZd.prototype={
$1(d){return d.length!==0},
$S:1};(function installTearOffs(){var x=a._instance_1u
var w
x(w=C.alU.prototype,"gazg","bkX",0)
x(w,"gbaD","baE",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.X,[C.JW,C.agu])
x(A.a7,[C.alU,C.aJF])
x(A.ck,[C.cED,C.cEE,C.cEF,C.cEJ,C.cEK,C.cEL,C.cEH,C.cEI,C.cEG,C.cET,C.cEN,C.cEM,C.cEP,C.cEQ,C.cER,C.c3d])
x(A.bY,[C.cEC,C.cEO,C.c3f,C.bZb,C.bZc,C.bZd])
x(A.cK,[C.cES,C.c3e])
w(C.aHH,A.a_)})()
A.bF(b.typeUniverse,JSON.parse('{"agu":{"X":[],"m":[]},"JW":{"X":[],"m":[]},"alU":{"a7":["JW"]},"aJF":{"a7":["agu"]},"aHH":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{s:x("q<c>"),p:x("q<m>"),j:x("L<@>"),P:x("V<c,@>"),N:x("c"),O:x("z<c>"),U:x("R<c>"),q:x("fl"),y:x("A"),z:x("@"),S:x("o"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.dyy=new A.Y("premium","Premium")
E.dxt=new A.Y("google","Google")
E.duv=new A.Y("apple","Apple iOS")
E.dtW=new A.Y("email","E-mail")
E.dxW=new A.Y("telefone","Com telefone")
E.dwH=new A.Y("banidos","Banidos")
E.cGG=x([T.rP,G.arn,E.dyy,E.dxt,E.duv,E.dtW,E.dxW,E.dwH],A.K("q<+(c,c)>"))
E.efo=new A.E("Escolhas da triagem",null,V.hf,null,null,null,null,null,null,null,null)
E.ei6=new A.E("Sem respostas para mostrar ainda.",null,B.cb,null,null,null,null,null,null,null,null)
E.eiU=new A.E("Distribui\xe7\xe3o das respostas mais recentes de cada pessoa.",null,W.bi,null,null,null,null,null,null,null,null)
E.f5K=new A.z("admin-cadastro-busca",y.O)
E.fms=new D.Gh("ONLINE",B.bu,null)
E.fne=new I.a2R("Acesso restrito","Entre com uma conta de administrador para ver os cadastros.",null)})()};
(a=>{a["ep+ePSwlbWLYdz1HMw5qeBO7+t4="]=a.current})($__dart_deferred_initializers__);