((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,D,F,G,C={
e5l(){return new C.H4(null)},
H4:function H4(d){this.a=d},
ahm:function ahm(d,e,f){var _=this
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
cqQ:function cqQ(d,e){this.a=d
this.b=e},
cqR:function cqR(d){this.a=d},
cqS:function cqS(d){this.a=d},
cqW:function cqW(d,e){this.a=d
this.b=e},
cqX:function cqX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cqY:function cqY(d,e,f){this.a=d
this.b=e
this.c=f},
cqU:function cqU(){},
cqV:function cqV(d,e){this.a=d
this.b=e},
cqT:function cqT(d,e){this.a=d
this.b=e},
cqP:function cqP(d,e){this.a=d
this.b=e},
cr5:function cr5(d){this.a=d},
cr4:function cr4(d,e){this.a=d
this.b=e},
cr_:function cr_(d){this.a=d},
cqZ:function cqZ(d){this.a=d},
cr0:function cr0(d,e){this.a=d
this.b=e},
cr1:function cr1(d){this.a=d},
cr2:function cr2(d,e,f){this.a=d
this.b=e
this.c=f},
cr3:function cr3(d){this.a=d},
ac2:function ac2(d,e){this.c=d
this.a=e},
aEk:function aEk(){this.d="categoria"
this.c=this.a=null},
bTq:function bTq(){},
bTr:function bTr(d,e){this.a=d
this.b=e},
bTp:function bTp(d,e){this.a=d
this.b=e},
aCt:function aCt(d,e,f){this.c=d
this.d=e
this.a=f},
bOv:function bOv(){},
bOw:function bOw(){},
bOx:function bOx(){}},E,H,I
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
C.H4.prototype={
M(){return new C.ahm(new A.cI(B.bm,$.aD()),B.bH,B.c1)}}
C.ahm.prototype={
gbzE(){var x=this.f,w=A.T(x).i("S<1>")
x=A.B(new A.S(x,this.gauS(),w),w.i("G.E"))
x.$flags=1
return x},
bel(d){var x,w,v=J.O(d),u=D.eB(v.h(d,"provider"),"").toLowerCase()
switch(this.y){case"online":x=v.h(d,"online_agora")
w=J.f8(x)
v=w.q(x,!0)||w.q(x,1)||A.m(x).toLowerCase()==="true"||D.dn3(v.h(d,"ultimo_sinal_em"),new A.aU(Date.now(),0,!1))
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
case"banidos":v=D.E3(v.h(d,"banido_ate"))
v=v==null?null:v.jl(new A.aU(Date.now(),0,!1))
v=v===!0
break
default:v=!0
break}return v},
Wn(d){return this.b6J(d)},
b6J(d){var x=0,w=A.k(y.H),v,u=this,t,s,r,q,p
var $async$Wn=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:if(u.y===d){x=1
break}u.l(new C.cqQ(u,d))
if(d==="todos"){x=1
break}u.l(new C.cqR(u))
t=u.gauS()
s=0
case 3:if(u.c!=null){r=u.f
q=A.T(r).i("S<1>")
r=A.B(new A.S(r,t,q),q.i("G.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.w&&s<10}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return A.b(u.F4(!0),$async$Wn)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new C.cqS(u))
case 1:return A.i(v,w)}})
return A.j($async$Wn,w)},
gare(){var x,w,v,u
this.a.toString
try{v=$.bb().b
v===$&&A.d()
v=v.gaN().e.a
v=v==null?null:v.r
v=A.vD(v==null?null:v.z)
return!v}catch(u){x=A.W(u)
w=A.ak(u)
return!0}},
a0(){this.a4()
if(!this.gare())this.h9()},
p(){var x=this.e
if(x!=null)x.T(0)
x=this.d
x.a3$=$.aD()
x.Z$=0
this.a7()},
b55(d,e,f){this.a.toString
return D.Q8("admin_cadastros_estudos",A.Z(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,y.z))},
F4(d){return this.baP(d)},
h9(){return this.F4(!1)},
baP(d){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$F4=A.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.as||s.f.length>=s.w
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new C.cqW(s,d))
u=4
n=s.x
x=7
return A.b(s.b55(n,50,d?s.f.length:0),$async$F4)
case 7:r=f
q=D.a_3(J.w(r,"itens"))
if(s.c==null){x=1
break}s.l(new C.cqX(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.W(l)
o=A.ak(l)
if(s.c==null){x=1
break}s.l(new C.cqY(s,d,p))
if(d)s.c.X(y.q).f.aA(A.bU(null,null,null,null,null,B.r,null,A.c(D.deE(p),null,null,null,null,null,null,null,null,null),null,B.a2,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$F4,w)},
b54(d){var x,w=this
if(w.c!=null)w.l(new C.cqU())
x=w.e
if(x!=null)x.T(0)
w.e=A.cy(B.e0,new C.cqV(w,d))},
EX(d){return this.b4_(d)},
b4_(d){var x=0,w=A.k(y.H),v=this,u
var $async$EX=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ag(u,!1).aD(A.bx(new C.cqP(v,d),I.ao7,y.y)),$async$EX)
case 2:if(v.c!=null)v.h9()
return A.i(null,w)}})
return A.j($async$EX,w)},
B(d){var x=null,w=D.dJM(d,B.DU,"Todas as pessoas cadastradas","Cadastros")
return A.bO(x,B.P,A.cg(!1,A.u(A.a([w,A.R(this.gare()?E.ebW:A.UY(this.b58(),x,new C.cr5(this)),1)],y.p),B.j,x,B.d,B.e,0,B.i),B.U,!0),x,x,x,x)},
b58(){var x=this,w=null,v=x.gbzE(),u=x.f.length,t=x.w,s=v.length
u=u<t?1:0
return A.l3(!0,w,w,new C.cr4(x,v),2+s+u,w,w,w,B.Kp,B.fC,w,B.C,!1)}}
C.ac2.prototype={
M(){return new C.aEk()}}
C.aEk.prototype={
B(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.N,k=A.Z(["categoria","Momento","faixa_etaria","Idade","dor","Dor principal"],l,l),j=D.a_3(J.w(n.a.c,n.d)),i=B.c.cL(j,1,new C.bTq())
l=A.o(16)
x=A.a3(B.a0,1)
w=y.p
v=A.a([],w)
for(u=new A.bt(k,A.H(k).i("bt<1,2>")).gR(0);u.t();){t=u.d
v.push(A.ke(m,m,m,A.c(t.b,m,m,m,m,m,m,m,m,m),m,m,new C.bTr(n,t),n.d===t.a,m,m,m,m))}v=A.a([E.dOE,B.y,A.ck(B.aB,v,B.aL,m,8,8),B.ar],w)
if(j.length===0)v.push(E.dNW)
else for(u=A.c3(j,0,A.cG(8,"count",y.S),A.T(j).c),s=u.$ti,u=new A.aZ(u,u.gD(0),s.i("aZ<aq.E>")),s=s.i("aq.E");u.t();){r=u.d
if(r==null)r=s.a(r)
q=J.O(r)
p=q.h(r,"rotulo")
o=B.b.u(A.m(p==null?"":p))
p=new A.am(999,999)
B.c.v(v,A.a([new A.aW(B.I,B.d,B.e,B.j,m,B.i,m,0,A.a([new A.aP(1,B.Q,A.c(o.length===0||o==="null"?"N\xe3o informado":o,m,2,m,m,m,E.dsv,m,m,m),m),B.V,A.c(""+D.iG(q.h(r,"total")),m,m,m,m,m,B.arU,m,m,m)],w),m),B.at,new A.mm(8,new A.az(p,p,p,p),D.iG(q.h(r,"total"))/i,B.aG,B.bV,m,m,m,m),B.y],w))}return A.p(m,A.u(v,B.n,m,B.d,B.e,0,B.i),B.h,m,m,new A.q(B.v,m,x,l,m,m,B.k),m,m,m,m,B.ae,m,m,1/0)}}
C.aCt.prototype={
B(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="ultimo_sinal_em",j="areas_interesse",i="banido_ate",h=new A.aU(Date.now(),0,!1),g=this.c,f=J.O(g),e=f.h(g,"online_agora"),d=J.f8(e),a0=d.q(e,!0)||d.q(e,1)||A.m(e).toLowerCase()==="true"||D.dn3(f.h(g,k),h),a1=D.eB(f.h(g,"celular"),D.eB(f.h(g,"whatsapp"),""))
e=y.j
if(e.b(f.h(g,j))){e=J.bv(e.a(f.h(g,j)),new C.bOv(),y.N).bG(0,new C.bOw())
x=A.B(e,e.$ti.i("G.E"))}else x=B.t
e=y.s
d=A.a([D.eB(f.h(g,"persona_label"),D.eB(f.h(g,"categoria"),"")),D.eB(f.h(g,"faixa_etaria"),""),D.eB(f.h(g,"dor_label"),"")],e)
w=a1.length!==0
if(w)d.push("Celular "+a1)
v=f.h(g,"premium")
u=J.f8(v)
if(u.q(v,!0)||u.q(v,1)||A.m(v).toLowerCase()==="true")d.push(D.eB(f.h(g,"plano"),"Premium"))
v=y.U
t=A.B(new A.S(d,new C.bOx(),v),v.i("G.E"))
e=A.a([D.aT1(f.h(g,"provider"))],e)
if(w)e.push("Celular "+a1)
else e.push("Sem telefone")
e.push("Cadastro "+D.Au(f.h(g,"criado_em")))
if(a0)e.push("online em "+D.eB(f.h(g,"funcao_atual"),D.doa(D.eB(f.h(g,"rota_atual"),""))))
else if(D.E3(f.h(g,k))!=null)e.push("\xfaltimo sinal "+D.dwf(f.h(g,k),h))
s=B.c.a5(e," \xb7 ")
e=A.B(t,y.N)
if(x.length!==0)e.push(B.c.a5(x,", "))
r=B.c.a5(e," \xb7 ")
e=A.m(f.h(g,"id"))
d=A.o(16)
w=A.o(16)
v=A.o(16)
u=A.a3(B.a0,1)
q=y.p
p=A.a([new D.Xi(g,24,l)],q)
if(a0)p.push(F.Pg)
o=A.a([A.R(A.c(D.aT_(g),l,1,B.u,l,l,E.duF,l,l,l),1)],q)
n=f.h(g,"premium")
m=J.f8(n)
if(m.q(n,!0)||m.q(n,1)||A.m(n).toLowerCase()==="true")B.c.v(o,A.a([B.aR,F.SM],q))
if(a0)B.c.v(o,A.a([B.aR,E.ebc],q))
if(D.E3(f.h(g,i))!=null&&D.E3(f.h(g,i)).jl(h))B.c.v(o,A.a([B.aR,F.awc],q))
o=A.F(o,B.j,l,B.d,B.e,0,l,l)
g=A.c(D.eB(f.h(g,"email"),"Sem e-mail"),l,1,B.u,l,l,B.hQ,l,l,l)
f=A.c(s,l,1,B.u,l,l,B.Gl,l,l,l)
return A.aL(!1,B.B,!0,d,A.ar(!1,w,!0,A.p(l,A.F(A.a([new A.aH(B.R,l,B.Z,B.r,p,l),B.V,A.R(A.u(A.a([o,B.aM,g,B.aM,f,B.aM,A.c(r.length===0?"Sem escolhas da triagem":r,l,1,B.u,l,l,B.ju,l,l,l)],q),B.n,l,B.ah,B.e,0,B.i),1),B.bM,B.lV],q),B.j,l,B.d,B.e,0,l,l),B.h,l,l,new A.q(l,l,u,v,l,l,B.k),l,112,l,l,B.hy,l,l,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.d,l,l,l,l,l,l,l),B.h,B.v,0,new A.K("admin-cadastro-card-"+e,y.O),l,l,l,l,B.N)}}
var z=a.updateTypes(["D(a6<e,@>)","~(e)","tn(E)"])
C.cqQ.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cqR.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cqS.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cqW.prototype={
$0(){var x=this.a
if(this.b)x.as=!0
else{x.Q=!0
x.z=null}},
$S:0}
C.cqX.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b
if(t){w=A.B(u.f,y.P)
x=w
J.em(x,v.c)
x=x}else x=v.c
u.f=x
x=v.d
w=J.O(x)
u.w=D.iG(w.h(x,"total"))
if(!t)u.r=D.a_4(w.h(x,"distribuicao"))
u.as=u.Q=!1
u.z=null},
$S:0}
C.cqY.prototype={
$0(){var x=this.a
x.as=x.Q=!1
if(!this.b)x.z=this.c},
$S:0}
C.cqU.prototype={
$0(){},
$S:0}
C.cqV.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.cqT(x,this.b))
x.h9()},
$S:0}
C.cqT.prototype={
$0(){return this.a.x=B.b.u(this.b)},
$S:0}
C.cqP.prototype={
$1(d){this.a.a.toString
return new D.tn(this.b,null,null,null)},
$S:z+2}
C.cr5.prototype={
$0(){return this.a.h9()},
$S:1}
C.cr4.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null
if(e===0){x=o.a
w=x.d
w=A.cL(n,B.t,!1,n,!0,B.r,n,A.cP(),w,n,n,n,n,n,2,A.e7(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Procurar por nome ou e-mail",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,B.kL,n,n,n,n,n,n,w.a.a.length===0?n:A.aS(n,n,n,n,B.hc,n,n,new C.cr_(x),n,n,n,"Limpar procura",n),n,n,n,n,n,n),B.E,!0,n,n,!0,n,!1,n,B.aJ,n,n,n,E.dZk,n,n,n,n,n,1,n,n,!1,"\u2022",n,x.gb53(),n,n,n,!1,n,n,!1,n,!0,n,B.au,n,n,n,n,n,n,n,n,n,n,n,n,!0,B.af,n,B.aW,n,B.vG,n,n)
v=y.p
u=A.a([],v)
for(t=y.O,s=0;s<8;++s){r=E.cfU[s]
q=r.a
B.c.v(u,A.a([A.ke(n,n,new A.K("admin-cadastro-filtro-"+q,t),A.c(r.b,n,n,n,n,n,n,n,n,n),n,E.dqY,new C.cr0(x,r),x.y===q,n,n,n,n),B.O],v))}w=A.a([w,B.a1,A.dI(A.F(u,B.j,n,B.d,B.e,0,n,n),n,B.E,n,n,n,n,!1,B.I),B.a1],v)
if(!x.Q&&x.z==null){if(x.at)u="Filtrando pessoas..."
else{u=o.b.length
t=x.w
q=t===1?"pessoa":"pessoas"
q=""+u+" de "+t+" "+q
u=q}w.push(A.c(u,n,n,n,n,n,B.asM,n,n,n))}w.push(A.aqy(A.a([new C.ac2(x.r,n)],v),B.bW,n,n,n,n,n,n,B.U,E.dGW))
w.push(B.a1)
return A.aT(new A.b9(B.ln,A.u(w,B.n,n,B.d,B.e,0,B.i),n),n,n,n)}if(e===1){x=o.a
if(x.Q)return G.aiZ
w=x.z
if(w!=null)return new A.a0(n,320,new D.OQ(w,new C.cr1(x),n),n)
if(x.f.length===0)return new A.a0(n,280,new H.ZT("Nenhuma pessoa encontrada",x.y==="todos"?"Confira o nome ou o e-mail procurado e tente de novo.":"Nenhuma pessoa neste filtro nas p\xe1ginas carregadas. Toque em Todos para ver a lista inteira.",n),n)
return B.bg}p=e-2
x=o.b
if(p<x.length)return A.aT(new A.b9(B.ln,new A.y(B.bw,new C.aCt(x[p],new C.cr2(o.a,x,p),n),n),n),n,n,n)
x=o.a
w=x.as
v=w?n:new C.cr3(x)
w=w?G.apU:B.Mv
return A.aT(new A.b9(B.ln,new A.y(B.jf,A.eQ(w,n,A.c("Mostrar mais pessoas ("+x.f.length+" de "+x.w+")",n,n,n,n,n,n,n,n,n),v,n),n),n),n,n,n)},
$S:288}
C.cr_.prototype={
$0(){var x=this.a
x.d.cD(0,B.ci)
x.l(new C.cqZ(x))
x.h9()},
$S:0}
C.cqZ.prototype={
$0(){return this.a.x=""},
$S:0}
C.cr0.prototype={
$1(d){this.a.Wn(this.b.a)
return null},
$S:7}
C.cr1.prototype={
$0(){this.a.h9()
return null},
$S:0}
C.cr2.prototype={
$0(){this.a.EX(this.b[this.c])
return null},
$S:0}
C.cr3.prototype={
$0(){this.a.F4(!0)
return null},
$S:0}
C.bTq.prototype={
$2(d,e){return Math.max(d,D.iG(J.w(e,"total")))},
$S:149}
C.bTr.prototype={
$1(d){var x=this.a
return x.l(new C.bTp(x,this.b))},
$S:7}
C.bTp.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.bOv.prototype={
$1(d){return B.b.u(A.m(d))},
$S:23}
C.bOw.prototype={
$1(d){return d.length!==0},
$S:2}
C.bOx.prototype={
$1(d){return d.length!==0},
$S:2};(function installTearOffs(){var x=a._instance_1u
var w
x(w=C.ahm.prototype,"gauS","bel",0)
x(w,"gb53","b54",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.a9,[C.H4,C.ac2])
x(A.ab,[C.ahm,C.aEk])
x(A.jF,[C.cqQ,C.cqR,C.cqS,C.cqW,C.cqX,C.cqY,C.cqU,C.cqV,C.cqT,C.cr5,C.cr_,C.cqZ,C.cr1,C.cr2,C.cr3,C.bTp])
x(A.iZ,[C.cqP,C.cr0,C.bTr,C.bOv,C.bOw,C.bOx])
x(A.ly,[C.cr4,C.bTq])
w(C.aCt,A.ah)})()
A.k4(b.typeUniverse,JSON.parse('{"ac2":{"a9":[],"l":[]},"H4":{"a9":[],"l":[]},"ahm":{"ab":["H4"]},"aEk":{"ab":["ac2"]},"aCt":{"ah":[],"l":[]}}'))
var y=(function rtii(){var x=A.ao
return{s:x("I<e>"),p:x("I<l>"),j:x("L<@>"),P:x("a6<e,@>"),N:x("e"),O:x("K<e>"),U:x("S<e>"),q:x("q6"),y:x("D"),z:x("@"),S:x("v"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.d5C=new A.P("premium","Premium")
E.d4y=new A.P("google","Google")
E.d1I=new A.P("apple","Apple iOS")
E.d19=new A.P("email","E-mail")
E.d50=new A.P("telefone","Com telefone")
E.d3M=new A.P("banidos","Banidos")
E.cfU=x([B.yM,G.anD,E.d5C,E.d4y,E.d1I,E.d19,E.d50,E.d3M],A.ao("I<+(e,e)>"))
E.dqY=new A.n(!0,null,null,null,null,null,null,B.aC,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.dsv=new A.n(!0,B.a4,null,null,null,null,13,B.aC,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.duF=new A.n(!0,B.a4,null,null,null,null,15,B.W,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
E.dGW=new A.z("Escolhas da triagem",null,B.QZ,null,null,null,null,null,null,null,null)
E.dNW=new A.z("Sem respostas para mostrar ainda.",null,B.c3,null,null,null,null,null,null,null,null)
E.dOE=new A.z("Distribui\xe7\xe3o das respostas mais recentes de cada pessoa.",null,B.bo,null,null,null,null,null,null,null,null)
E.dZk=new A.K("admin-cadastro-busca",y.O)
E.ebc=new D.Ap("ONLINE",B.bR,null)
E.ebW=new H.ZT("Acesso restrito","Entre com uma conta de administrador para ver os cadastros.",null)})()};
(a=>{a["TN9JmEy/XWjCE4327cNe/MnJIIU="]=a.current})($__dart_deferred_initializers__);