((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,L,M,N,O,P,Q,R,S,D,F,G,C={
eMi(){return new C.KX(null)},
KX:function KX(d){this.a=d},
ap6:function ap6(d,e,f){var _=this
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
cRb:function cRb(d,e){this.a=d
this.b=e},
cRc:function cRc(d){this.a=d},
cRd:function cRd(d){this.a=d},
cRh:function cRh(d,e){this.a=d
this.b=e},
cRi:function cRi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cRj:function cRj(d,e,f){this.a=d
this.b=e
this.c=f},
cRf:function cRf(){},
cRg:function cRg(d,e){this.a=d
this.b=e},
cRe:function cRe(d,e){this.a=d
this.b=e},
cRa:function cRa(d,e){this.a=d
this.b=e},
cRr:function cRr(d){this.a=d},
cRq:function cRq(d,e){this.a=d
this.b=e},
cRl:function cRl(d){this.a=d},
cRk:function cRk(d){this.a=d},
cRm:function cRm(d,e){this.a=d
this.b=e},
cRn:function cRn(d){this.a=d},
cRo:function cRo(d,e,f){this.a=d
this.b=e
this.c=f},
cRp:function cRp(d){this.a=d},
ajs:function ajs(d,e){this.c=d
this.a=e},
aPx:function aPx(){this.d="categoria"
this.c=this.a=null},
cc7:function cc7(){},
cc8:function cc8(d,e){this.a=d
this.b=e},
cc6:function cc6(d,e){this.a=d
this.b=e},
aNt:function aNt(d,e,f){this.c=d
this.d=e
this.a=f},
c6y:function c6y(){},
c6z:function c6z(){},
c6A:function c6A(){}},E,I,T,K,H,U,V,W,X
J=c[1]
A=c[0]
B=c[2]
L=c[238]
M=c[318]
N=c[316]
O=c[159]
P=c[321]
Q=c[323]
R=c[314]
S=c[317]
D=c[122]
F=c[315]
G=c[320]
C=a.updateHolder(c[13],C)
E=c[313]
I=c[81]
T=c[312]
K=c[302]
H=c[319]
U=c[322]
V=c[324]
W=c[311]
X=c[325]
C.KX.prototype={
J(){return new C.ap6(new A.cq(B.aX,$.aA()),W.bi,B.bN)}}
C.ap6.prototype={
gbMc(){var x=this.f,w=A.a2(x).i("V<1>")
x=A.I(new A.V(x,this.gaBK(),w),w.i("L.E"))
x.$flags=1
return x},
bpJ(d){var x,w,v=J.S(d),u=D.ff(v.h(d,"provider"),"").toLowerCase()
switch(this.y){case"online":x=v.h(d,"online_agora")
w=J.fT(x)
v=w.u(x,!0)||w.u(x,1)||A.n(x).toLowerCase()==="true"||D.e_v(v.h(d,"ultimo_sinal_em"),new A.aN(Date.now(),0,!1))
break
case"premium":v=v.h(d,"premium")
x=J.fT(v)
v=x.u(v,!0)||x.u(v,1)||A.n(v).toLowerCase()==="true"
break
case"google":v=u==="google"
break
case"apple":v=u==="apple"
break
case"email":v=u.length===0||u==="email"
break
case"telefone":v=D.ff(v.h(d,"celular"),"").length!==0||D.ff(v.h(d,"whatsapp"),"").length!==0
break
case"banidos":v=D.Hn(v.h(d,"banido_ate"))
v=v==null?null:v.hQ(new A.aN(Date.now(),0,!1))
v=v===!0
break
default:v=!0
break}return v},
a_8(d){return this.bhd(d)},
bhd(d){var x=0,w=A.m(y.H),v,u=this,t,s,r,q,p
var $async$a_8=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:if(u.y===d){x=1
break}u.l(new C.cRb(u,d))
if(d==="todos"){x=1
break}u.l(new C.cRc(u))
t=u.gaBK()
s=0
case 3:if(u.c!=null){r=u.f
q=A.a2(r).i("V<1>")
r=A.I(new A.V(r,t,q),q.i("L.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.w&&s<10}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return A.b(u.GV(!0),$async$a_8)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new C.cRd(u))
case 1:return A.k(v,w)}})
return A.l($async$a_8,w)},
gaxu(){var x,w,v,u
this.a.toString
try{v=$.b5().b
v===$&&A.e()
v=v.gaO().e.a
v=v==null?null:v.r
v=A.ua(v==null?null:v.z)
return!v}catch(u){x=A.a3(u)
w=A.al(u)
return!0}},
a1(){this.a7()
if(!this.gaxu())this.hr()},
m(){var x=this.e
if(x!=null)x.V(0)
x=this.d
x.a4$=$.aA()
x.Y$=0
this.Z()},
bfi(d,e,f){this.a.toString
return D.V6("admin_cadastros_estudos",A.a6(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,y.z))},
GV(d){return this.blJ(d)},
hr(){return this.GV(!1)},
blJ(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$GV=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.as||s.f.length>=s.w
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new C.cRh(s,d))
u=4
n=s.x
x=7
return A.b(s.bfi(n,50,d?s.f.length:0),$async$GV)
case 7:r=f
q=D.a4v(J.w(r,"itens"))
if(s.c==null){x=1
break}s.l(new C.cRi(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a3(l)
o=A.al(l)
if(s.c==null){x=1
break}s.l(new C.cRj(s,d,p))
if(d)s.c.a0(y.q).f.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d(D.dQo(p),null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$GV,w)},
bfh(d){var x,w=this
if(w.c!=null)w.l(new C.cRf())
x=w.e
if(x!=null)x.V(0)
w.e=A.cD(B.dH,new C.cRg(w,d))},
GO(d){return this.be7(d)},
be7(d){var x=0,w=A.m(y.H),v=this,u
var $async$GO=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.af(u,!1).al(A.bn(new C.cRa(v,d),T.atj,y.y)),$async$GO)
case 2:if(v.c!=null)v.hr()
return A.k(null,w)}})
return A.l($async$GO,w)},
A(d){var x=null,w=D.eoh(d,B.FX,"Todas as pessoas cadastradas","Cadastros")
return A.bD(x,B.L,A.cp(!1,A.x(A.a([w,A.a1(this.gaxu()?E.fx9:L.aGg(this.bfj(),x,new C.cRr(this)),1)],y.p),B.i,x,B.d,B.e,0,B.j),B.W,!0),x,x,x)},
bfj(){var x=this,w=null,v=x.gbMc(),u=x.f.length,t=x.w,s=v.length
u=u<t?1:0
return A.jO(!0,w,w,new C.cRq(x,v),2+s+u,w,w,w,B.DM,B.fH,w,B.B)}}
C.ajs.prototype={
J(){return new C.aPx()}}
C.aPx.prototype={
A(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.N,k=A.a6(["categoria","Momento","faixa_etaria","Idade","dor","Dor principal"],l,l),j=D.a4v(J.w(n.a.c,n.d)),i=B.c.c1(j,1,new C.cc7())
l=A.r(16)
x=A.ai(B.a1,1)
w=y.p
v=A.a([],w)
for(u=new A.by(k,A.N(k).i("by<1,2>")).gU(0);u.t();){t=u.d
v.push(K.kk(m,m,A.d(t.b,m,m,m,m,m,m,m,m,m),m,m,new C.cc8(n,t),m,n.d===t.a,m,m,m,m))}v=A.a([E.esf,B.z,A.cH(B.aH,v,B.b1,m,8,8),B.a8],w)
if(j.length===0)v.push(E.ers)
else for(u=A.bV(j,0,A.cu(8,"count",y.S),A.a2(j).c),s=u.$ti,u=new A.b9(u,u.gD(0),s.i("b9<at.E>")),s=s.i("at.E");u.t();){r=u.d
if(r==null)r=s.a(r)
q=J.S(r)
p=q.h(r,"rotulo")
o=B.b.q(A.n(p==null?"":p))
p=new A.ao(999,999)
B.c.v(v,A.a([A.F(A.a([new A.aQ(1,B.P,A.d(o.length===0||o==="null"?"N\xe3o informado":o,m,2,m,m,m,R.wx,m,m,m),m),B.U,A.d(""+D.iC(q.h(r,"total")),m,m,m,m,m,B.q6,m,m,m)],w),B.i,m,B.d,B.e,0,m),B.ai,A.fW(B.b4,new A.aD(p,p,p,p),B.bV,m,8,D.iC(q.h(r,"total"))/i,m),B.z],w))}return A.v(m,A.x(v,B.n,m,B.d,B.e,0,B.j),B.h,m,m,new A.t(B.y,m,x,l,m,m,B.l),m,m,m,m,B.ad,m,m,1/0)}}
C.aNt.prototype={
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="ultimo_sinal_em",j="areas_interesse",i="banido_ate",h=new A.aN(Date.now(),0,!1),g=this.c,f=J.S(g),e=f.h(g,"online_agora"),d=J.fT(e),a0=d.u(e,!0)||d.u(e,1)||A.n(e).toLowerCase()==="true"||D.e_v(f.h(g,k),h),a1=D.ff(f.h(g,"celular"),D.ff(f.h(g,"whatsapp"),""))
e=y.j
if(e.b(f.h(g,j))){e=J.bI(e.a(f.h(g,j)),new C.c6y(),y.N).bK(0,new C.c6z())
x=A.I(e,e.$ti.i("L.E"))}else x=B.u
e=y.s
d=A.a([D.ff(f.h(g,"persona_label"),D.ff(f.h(g,"categoria"),"")),D.ff(f.h(g,"faixa_etaria"),""),D.ff(f.h(g,"dor_label"),"")],e)
w=a1.length!==0
if(w)d.push("Celular "+a1)
v=f.h(g,"premium")
u=J.fT(v)
if(u.u(v,!0)||u.u(v,1)||A.n(v).toLowerCase()==="true")d.push(D.ff(f.h(g,"plano"),"Premium"))
v=y.U
t=A.I(new A.V(d,new C.c6A(),v),v.i("L.E"))
e=A.a([D.b5p(f.h(g,"provider"))],e)
if(w)e.push("Celular "+a1)
else e.push("Sem telefone")
e.push("Cadastro "+D.D8(f.h(g,"criado_em")))
if(a0)e.push("online em "+D.ff(f.h(g,"funcao_atual"),D.e0P(D.ff(f.h(g,"rota_atual"),""))))
else if(D.Hn(f.h(g,k))!=null)e.push("\xfaltimo sinal "+D.e9r(f.h(g,k),h))
s=B.c.a5(e," \xb7 ")
e=A.I(t,y.N)
if(x.length!==0)e.push(B.c.a5(x,", "))
r=B.c.a5(e," \xb7 ")
e=A.n(f.h(g,"id"))
d=A.r(16)
w=A.r(16)
v=A.r(16)
u=A.ai(B.a1,1)
q=y.p
p=A.a([new D.a1H(g,24,l)],q)
if(a0)p.push(F.Sy)
o=A.a([A.a1(A.d(D.b5k(g),l,1,B.x,l,l,B.mV,l,l,l),1)],q)
n=f.h(g,"premium")
m=J.fT(n)
if(m.u(n,!0)||m.u(n,1)||A.n(n).toLowerCase()==="true")B.c.v(o,A.a([B.b_,F.Wo],q))
if(a0)B.c.v(o,A.a([B.b_,E.fwm],q))
if(D.Hn(f.h(g,i))!=null&&D.Hn(f.h(g,i)).hQ(h))B.c.v(o,A.a([B.b_,F.aBj],q))
o=A.F(o,B.i,l,B.d,B.e,0,l)
g=A.d(D.ff(f.h(g,"email"),"Sem e-mail"),l,1,B.x,l,l,B.hL,l,l,l)
f=A.d(s,l,1,B.x,l,l,N.wI,l,l,l)
return A.b3(!1,B.H,!0,d,A.aG(!1,w,!0,A.v(l,A.F(A.a([new A.aK(B.Q,l,B.Y,B.t,p,l),B.U,A.a1(A.x(A.a([o,B.aO,g,B.aO,f,B.aO,A.d(r.length===0?"Sem escolhas da triagem":r,l,1,B.x,l,l,S.kn,l,l,l)],q),B.n,l,B.aq,B.e,0,B.j),1),B.bC,B.lx],q),B.i,l,B.d,B.e,0,l),B.h,l,l,new A.t(l,l,u,v,l,l,B.l),l,112,l,l,B.hx,l,l,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.d,l,l,l,l,l,l,l),B.h,B.y,0,new A.z("admin-cadastro-card-"+e,y.O),l,l,l,l,B.T)}}
var z=a.updateTypes(["C(X<c,@>)","~(c)","vl(A)"])
C.cRb.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cRc.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cRd.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cRh.prototype={
$0(){var x=this.a
if(this.b)x.as=!0
else{x.Q=!0
x.z=null}},
$S:0}
C.cRi.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b
if(t){w=A.I(u.f,y.P)
x=w
J.em(x,v.c)
x=x}else x=v.c
u.f=x
x=v.d
w=J.S(x)
u.w=D.iC(w.h(x,"total"))
if(!t)u.r=D.a4w(w.h(x,"distribuicao"))
u.as=u.Q=!1
u.z=null},
$S:0}
C.cRj.prototype={
$0(){var x=this.a
x.as=x.Q=!1
if(!this.b)x.z=this.c},
$S:0}
C.cRf.prototype={
$0(){},
$S:0}
C.cRg.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.cRe(x,this.b))
x.hr()},
$S:0}
C.cRe.prototype={
$0(){return this.a.x=B.b.q(this.b)},
$S:0}
C.cRa.prototype={
$1(d){this.a.a.toString
return new D.vl(this.b,null,null,null)},
$S:z+2}
C.cRr.prototype={
$0(){return this.a.hr()},
$S:3}
C.cRq.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null
if(e===0){x=o.a
w=x.d
w=A.d5(n,B.u,!1,n,!0,B.t,n,A.d7(),w,n,n,n,n,n,2,A.en(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Procurar por nome ou e-mail",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,B.kO,n,n,n,n,n,n,w.a.a.length===0?n:A.bd(n,n,n,n,B.hW,n,n,new C.cRl(x),n,n,n,"Limpar procura",n),n,n,n,n,n,n),B.E,!0,n,n,!0,n,!1,n,B.aT,n,n,n,E.fft,n,n,n,n,n,1,n,n,!1,"\u2022",n,x.gbfg(),n,n,n,!1,n,n,!1,n,!0,n,B.ao,n,n,n,n,n,n,n,n,n,n,n,n,!0,B.ag,n,B.b0,n,B.kj,n,n)
v=y.p
u=A.a([],v)
for(t=y.O,s=0;s<8;++s){r=E.cOZ[s]
q=r.a
B.c.v(u,A.a([K.kk(n,new A.z("admin-cadastro-filtro-"+q,t),A.d(r.b,n,n,n,n,n,n,n,n,n),n,B.bj,new C.cRm(x,r),n,x.y===q,n,n,n,n),B.N],v))}w=A.a([w,B.a_,A.dp(A.F(u,B.i,n,B.d,B.e,0,n),n,B.E,n,n,n,n,!1,B.a9),B.a_],v)
if(!x.Q&&x.z==null){if(x.at)u="Filtrando pessoas..."
else{u=o.b.length
t=x.w
q=t===1?"pessoa":"pessoas"
q=""+u+" de "+t+" "+q
u=q}w.push(A.d(u,n,n,n,n,n,M.q9,n,n,n))}w.push(O.e4C(A.a([new C.ajs(x.r,n)],v),B.bM,n,n,n,n,n,n,B.W,E.eoG))
w.push(B.a_)
return A.aP(new A.b6(H.kq,A.x(w,B.n,n,B.d,B.e,0,B.j),n),n,n,n)}if(e===1){x=o.a
if(x.Q)return G.ao6
w=x.z
if(w!=null)return new A.a9(n,320,new D.TB(w,new C.cRn(x),n),n)
if(x.f.length===0)return new A.a9(n,280,new I.a4i("Nenhuma pessoa encontrada",x.y==="todos"?"Confira o nome ou o e-mail procurado e tente de novo.":"Nenhuma pessoa neste filtro nas p\xe1ginas carregadas. Toque em Todos para ver a lista inteira.",n),n)
return B.ba}p=e-2
x=o.b
if(p<x.length)return A.aP(new A.b6(H.kq,new A.B(B.bm,new C.aNt(x[p],new C.cRo(o.a,x,p),n),n),n),n,n,n)
x=o.a
w=x.as
v=w?n:new C.cRp(x)
w=w?G.av_:P.Pu
return A.aP(new A.b6(H.kq,new A.B(U.jv,A.fA(w,n,A.d("Mostrar mais pessoas ("+x.f.length+" de "+x.w+")",n,n,n,n,n,n,n,n,n),v,n),n),n),n,n,n)},
$S:315}
C.cRl.prototype={
$0(){var x=this.a
x.d.cm(0,B.bO)
x.l(new C.cRk(x))
x.hr()},
$S:0}
C.cRk.prototype={
$0(){return this.a.x=""},
$S:0}
C.cRm.prototype={
$1(d){this.a.a_8(this.b.a)
return null},
$S:6}
C.cRn.prototype={
$0(){this.a.hr()
return null},
$S:0}
C.cRo.prototype={
$0(){this.a.GO(this.b[this.c])
return null},
$S:0}
C.cRp.prototype={
$0(){this.a.GV(!0)
return null},
$S:0}
C.cc7.prototype={
$2(d,e){return Math.max(d,D.iC(J.w(e,"total")))},
$S:92}
C.cc8.prototype={
$1(d){var x=this.a
return x.l(new C.cc6(x,this.b))},
$S:6}
C.cc6.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.c6y.prototype={
$1(d){return B.b.q(A.n(d))},
$S:25}
C.c6z.prototype={
$1(d){return d.length!==0},
$S:1}
C.c6A.prototype={
$1(d){return d.length!==0},
$S:1};(function installTearOffs(){var x=a._instance_1u
var w
x(w=C.ap6.prototype,"gaBK","bpJ",0)
x(w,"gbfg","bfh",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Q,[C.KX,C.ajs])
x(A.Z,[C.ap6,C.aPx])
x(A.c7,[C.cRb,C.cRc,C.cRd,C.cRh,C.cRi,C.cRj,C.cRf,C.cRg,C.cRe,C.cRr,C.cRl,C.cRk,C.cRn,C.cRo,C.cRp,C.cc6])
x(A.bA,[C.cRa,C.cRm,C.cc8,C.c6y,C.c6z,C.c6A])
x(A.co,[C.cRq,C.cc7])
w(C.aNt,A.R)})()
A.bm(b.typeUniverse,JSON.parse('{"ajs":{"Q":[],"h":[]},"KX":{"Q":[],"h":[]},"ap6":{"Z":["KX"]},"aPx":{"Z":["ajs"]},"aNt":{"R":[],"h":[]}}'))
var y=(function rtii(){var x=A.G
return{s:x("o<c>"),p:x("o<h>"),j:x("O<@>"),P:x("X<c,@>"),N:x("c"),O:x("z<c>"),U:x("V<c>"),q:x("fC"),y:x("C"),z:x("@"),S:x("p"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.dHb=new A.W("premium","Premium")
E.dG5=new A.W("google","Google")
E.dD3=new A.W("apple","Apple iOS")
E.dCu=new A.W("email","E-mail")
E.dGz=new A.W("telefone","Com telefone")
E.dFj=new A.W("banidos","Banidos")
E.cOZ=x([Q.t8,G.asT,E.dHb,E.dG5,E.dD3,E.dCu,E.dGz,E.dFj],A.G("o<+(c,c)>"))
E.eoG=new A.H("Escolhas da triagem",null,V.ho,null,null,null,null,null,null,null,null)
E.ers=new A.H("Sem respostas para mostrar ainda.",null,B.cj,null,null,null,null,null,null,null,null)
E.esf=new A.H("Distribui\xe7\xe3o das respostas mais recentes de cada pessoa.",null,X.bg,null,null,null,null,null,null,null,null)
E.fft=new A.z("admin-cadastro-busca",y.O)
E.fwm=new D.Hc("ONLINE",B.bx,null)
E.fx9=new I.a4i("Acesso restrito","Entre com uma conta de administrador para ver os cadastros.",null)})()};
(a=>{a["ZMZ1KI3gunfhzuWN62eQ1PQ9fCg="]=a.current})($__dart_deferred_initializers__);