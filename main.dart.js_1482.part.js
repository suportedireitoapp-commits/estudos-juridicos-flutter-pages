((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,L,M,N,O,D,F,G,C={
evN(){return new C.JV(null)},
JV:function JV(d){this.a=d},
alI:function alI(d,e,f){var _=this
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
cE1:function cE1(d,e){this.a=d
this.b=e},
cE2:function cE2(d){this.a=d},
cE3:function cE3(d){this.a=d},
cE7:function cE7(d,e){this.a=d
this.b=e},
cE8:function cE8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cE9:function cE9(d,e,f){this.a=d
this.b=e
this.c=f},
cE5:function cE5(){},
cE6:function cE6(d,e){this.a=d
this.b=e},
cE4:function cE4(d,e){this.a=d
this.b=e},
cE0:function cE0(d,e){this.a=d
this.b=e},
cEh:function cEh(d){this.a=d},
cEg:function cEg(d,e){this.a=d
this.b=e},
cEb:function cEb(d){this.a=d},
cEa:function cEa(d){this.a=d},
cEc:function cEc(d,e){this.a=d
this.b=e},
cEd:function cEd(d){this.a=d},
cEe:function cEe(d,e,f){this.a=d
this.b=e
this.c=f},
cEf:function cEf(d){this.a=d},
agj:function agj(d,e){this.c=d
this.a=e},
aJr:function aJr(){this.d="categoria"
this.c=this.a=null},
c2w:function c2w(){},
c2x:function c2x(d,e){this.a=d
this.b=e},
c2v:function c2v(d,e){this.a=d
this.b=e},
aHt:function aHt(d,e,f){this.c=d
this.d=e
this.a=f},
bYw:function bYw(){},
bYx:function bYx(){},
bYy:function bYy(){}},E,I,P,Q,K,H,R,S,T,U,V,W
J=c[1]
A=c[0]
B=c[2]
L=c[251]
M=c[258]
N=c[249]
O=c[252]
D=c[114]
F=c[250]
G=c[255]
C=a.updateHolder(c[13],C)
E=c[248]
I=c[82]
P=c[247]
Q=c[207]
K=c[243]
H=c[254]
R=c[257]
S=c[259]
T=c[166]
U=c[256]
V=c[260]
W=c[253]
C.JV.prototype={
K(){return new C.alI(new A.ci(B.aS,$.aD()),B.bk,B.bH)}}
C.alI.prototype={
gbGX(){var x=this.f,w=A.a0(x).i("R<1>")
x=A.G(new A.R(x,this.gazj(),w),w.i("J.E"))
x.$flags=1
return x},
bl8(d){var x,w,v=J.P(d),u=D.f0(v.h(d,"provider"),"").toLowerCase()
switch(this.y){case"online":x=v.h(d,"online_agora")
w=J.fF(x)
v=w.u(x,!0)||w.u(x,1)||A.n(x).toLowerCase()==="true"||D.dL_(v.h(d,"ultimo_sinal_em"),new A.aL(Date.now(),0,!1))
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
case"telefone":v=D.f0(v.h(d,"celular"),"").length!==0||D.f0(v.h(d,"whatsapp"),"").length!==0
break
case"banidos":v=D.Gw(v.h(d,"banido_ate"))
v=v==null?null:v.iB(new A.aL(Date.now(),0,!1))
v=v===!0
break
default:v=!0
break}return v},
YV(d){return this.bcI(d)},
bcI(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p
var $async$YV=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:if(u.y===d){x=1
break}u.l(new C.cE1(u,d))
if(d==="todos"){x=1
break}u.l(new C.cE2(u))
t=u.gazj()
s=0
case 3:if(u.c!=null){r=u.f
q=A.a0(r).i("R<1>")
r=A.G(new A.R(r,t,q),q.i("J.E"))
r.$flags=1
r=r.length<50&&u.f.length<u.w&&s<10}else r=!1
if(!r){x=4
break}p=u.f.length
x=5
return A.b(u.Ge(!0),$async$YV)
case 5:++s
if(u.f.length===p){x=4
break}x=3
break
case 4:if(u.c!=null)u.l(new C.cE3(u))
case 1:return A.j(v,w)}})
return A.k($async$YV,w)},
gava(){var x,w,v,u
this.a.toString
try{v=$.b_().b
v===$&&A.f()
v=v.gaM().e.a
v=v==null?null:v.r
v=A.ve(v==null?null:v.z)
return!v}catch(u){x=A.a1(u)
w=A.ak(u)
return!0}},
a2(){this.a7()
if(!this.gava())this.hg()},
p(){var x=this.e
if(x!=null)x.T(0)
x=this.d
x.a1$=$.aD()
x.Y$=0
this.a5()},
baR(d,e,f){this.a.toString
return D.TQ("admin_cadastros_estudos",A.a5(["p_busca",d,"p_limite",e,"p_deslocamento",f],y.N,y.z))},
Ge(d){return this.bh9(d)},
hg(){return this.Ge(!1)},
bh9(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$Ge=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d)n=s.as||s.f.length>=s.w
else n=!1
if(n){x=1
break}if(s.c!=null)s.l(new C.cE7(s,d))
u=4
n=s.x
x=7
return A.b(s.baR(n,50,d?s.f.length:0),$async$Ge)
case 7:r=f
q=D.a2V(J.w(r,"itens"))
if(s.c==null){x=1
break}s.l(new C.cE8(s,d,q,r))
u=2
x=6
break
case 4:u=3
l=t.pop()
p=A.a1(l)
o=A.ak(l)
if(s.c==null){x=1
break}s.l(new C.cE9(s,d,p))
if(d)s.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d(D.dB8(p),null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Ge,w)},
baQ(d){var x,w=this
if(w.c!=null)w.l(new C.cE5())
x=w.e
if(x!=null)x.T(0)
w.e=A.cB(B.dv,new C.cE6(w,d))},
G7(d){return this.b9F(d)},
b9F(d){var x=0,w=A.l(y.H),v=this,u
var $async$G7=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.ad(u,!1).ai(A.bk(new C.cE0(v,d),P.arR,y.y)),$async$G7)
case 2:if(v.c!=null)v.hg()
return A.j(null,w)}})
return A.k($async$G7,w)},
A(d){var x=null,w=D.e83(d,B.Fv,"Todas as pessoas cadastradas","Cadastros")
return A.by(x,B.L,A.ch(!1,A.x(A.a([w,A.Z(this.gava()?E.fnA:Q.PU(this.baS(),x,new C.cEh(this)),1)],y.p),B.j,x,B.d,B.e,0,B.i),B.W,!0),x,x,x)},
baS(){var x=this,w=null,v=x.gbGX(),u=x.f.length,t=x.w,s=v.length
u=u<t?1:0
return A.ju(!0,w,w,new C.cEg(x,v),2+s+u,w,w,w,B.Do,B.fY,w,B.B)}}
C.agj.prototype={
K(){return new C.aJr()}}
C.aJr.prototype={
A(d){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l=y.N,k=A.a5(["categoria","Momento","faixa_etaria","Idade","dor","Dor principal"],l,l),j=D.a2V(J.w(n.a.c,n.d)),i=B.c.cg(j,1,new C.c2w())
l=A.p(16)
x=A.ah(B.a0,1)
w=y.p
v=A.a([],w)
for(u=new A.bt(k,A.N(k).i("bt<1,2>")).gS(0);u.t();){t=u.d
v.push(K.iG(m,m,A.d(t.b,m,m,m,m,m,m,m,m,m),m,m,new C.c2x(n,t),n.d===t.a,m,m,m,m))}v=A.a([E.eje,B.z,A.cs(B.az,v,B.aM,m,8,8),B.a6],w)
if(j.length===0)v.push(E.eir)
else for(u=A.c3(j,0,A.cx(8,"count",y.S),A.a0(j).c),s=u.$ti,u=new A.bi(u,u.gD(0),s.i("bi<at.E>")),s=s.i("at.E");u.t();){r=u.d
if(r==null)r=s.a(r)
q=J.P(r)
p=q.h(r,"rotulo")
o=B.b.q(A.n(p==null?"":p))
p=new A.ap(999,999)
B.c.v(v,A.a([new A.aU(B.F,B.d,B.e,B.j,m,B.i,m,0,A.a([new A.aO(1,B.P,A.d(o.length===0||o==="null"?"N\xe3o informado":o,m,2,m,m,m,N.wp,m,m,m),m),B.U,A.d(""+D.ie(q.h(r,"total")),m,m,m,m,m,B.pK,m,m,m)],w),m),B.ah,new A.oC(8,new A.ay(p,p,p,p),D.ie(q.h(r,"total"))/i,B.aW,B.bV,m,m,m,m),B.z],w))}return A.r(m,A.x(v,B.n,m,B.d,B.e,0,B.i),B.h,m,m,new A.u(B.x,m,x,l,m,m,B.k),m,m,m,m,B.ac,m,m,1/0)}}
C.aHt.prototype={
A(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="ultimo_sinal_em",j="areas_interesse",i="banido_ate",h=new A.aL(Date.now(),0,!1),g=this.c,f=J.P(g),e=f.h(g,"online_agora"),d=J.fF(e),a0=d.u(e,!0)||d.u(e,1)||A.n(e).toLowerCase()==="true"||D.dL_(f.h(g,k),h),a1=D.f0(f.h(g,"celular"),D.f0(f.h(g,"whatsapp"),""))
e=y.j
if(e.b(f.h(g,j))){e=J.bB(e.a(f.h(g,j)),new C.bYw(),y.N).bE(0,new C.bYx())
x=A.G(e,e.$ti.i("J.E"))}else x=B.t
e=y.s
d=A.a([D.f0(f.h(g,"persona_label"),D.f0(f.h(g,"categoria"),"")),D.f0(f.h(g,"faixa_etaria"),""),D.f0(f.h(g,"dor_label"),"")],e)
w=a1.length!==0
if(w)d.push("Celular "+a1)
v=f.h(g,"premium")
u=J.fF(v)
if(u.u(v,!0)||u.u(v,1)||A.n(v).toLowerCase()==="true")d.push(D.f0(f.h(g,"plano"),"Premium"))
v=y.U
t=A.G(new A.R(d,new C.bYy(),v),v.i("J.E"))
e=A.a([D.aYH(f.h(g,"provider"))],e)
if(w)e.push("Celular "+a1)
else e.push("Sem telefone")
e.push("Cadastro "+D.Cs(f.h(g,"criado_em")))
if(a0)e.push("online em "+D.f0(f.h(g,"funcao_atual"),D.dMh(D.f0(f.h(g,"rota_atual"),""))))
else if(D.Gw(f.h(g,k))!=null)e.push("\xfaltimo sinal "+D.dUB(f.h(g,k),h))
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
p=A.a([new D.a08(g,24,l)],q)
if(a0)p.push(F.RM)
o=A.a([A.Z(A.d(D.aYC(g),l,1,B.y,l,l,B.nX,l,l,l),1)],q)
n=f.h(g,"premium")
m=J.fF(n)
if(m.u(n,!0)||m.u(n,1)||A.n(n).toLowerCase()==="true")B.c.v(o,A.a([B.aL,F.Vc],q))
if(a0)B.c.v(o,A.a([B.aL,E.fmL],q))
if(D.Gw(f.h(g,i))!=null&&D.Gw(f.h(g,i)).iB(h))B.c.v(o,A.a([B.aL,F.azU],q))
o=A.M(o,B.j,l,B.d,B.e,0,l,l)
g=A.d(D.f0(f.h(g,"email"),"Sem e-mail"),l,1,B.y,l,l,B.hV,l,l,l)
f=A.d(s,l,1,B.y,l,l,L.wA,l,l,l)
return A.aX(!1,B.G,!0,d,A.aA(!1,w,!0,A.r(l,A.M(A.a([new A.aN(B.V,l,B.Z,B.v,p,l),B.U,A.Z(A.x(A.a([o,B.aD,g,B.aD,f,B.aD,A.d(r.length===0?"Sem escolhas da triagem":r,l,1,B.y,l,l,O.k2,l,l,l)],q),B.n,l,B.al,B.e,0,B.i),1),B.bA,B.kE],q),B.j,l,B.d,B.e,0,l,l),B.h,l,l,new A.u(l,l,u,v,l,l,B.k),l,112,l,l,B.ho,l,l,l),l,!0,l,l,l,l,l,l,l,l,l,l,l,this.d,l,l,l,l,l,l,l),B.h,B.x,0,new A.z("admin-cadastro-card-"+e,y.O),l,l,l,l,B.R)}}
var z=a.updateTypes(["C(V<c,@>)","~(c)","uM(D)"])
C.cE1.prototype={
$0(){return this.a.y=this.b},
$S:0}
C.cE2.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cE3.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cE7.prototype={
$0(){var x=this.a
if(this.b)x.as=!0
else{x.Q=!0
x.z=null}},
$S:0}
C.cE8.prototype={
$0(){var x,w,v=this,u=v.a,t=v.b
if(t){w=A.G(u.f,y.P)
x=w
J.e9(x,v.c)
x=x}else x=v.c
u.f=x
x=v.d
w=J.P(x)
u.w=D.ie(w.h(x,"total"))
if(!t)u.r=D.a2W(w.h(x,"distribuicao"))
u.as=u.Q=!1
u.z=null},
$S:0}
C.cE9.prototype={
$0(){var x=this.a
x.as=x.Q=!1
if(!this.b)x.z=this.c},
$S:0}
C.cE5.prototype={
$0(){},
$S:0}
C.cE6.prototype={
$0(){var x=this.a
if(x.c==null)return
x.l(new C.cE4(x,this.b))
x.hg()},
$S:0}
C.cE4.prototype={
$0(){return this.a.x=B.b.q(this.b)},
$S:0}
C.cE0.prototype={
$1(d){this.a.a.toString
return new D.uM(this.b,null,null,null)},
$S:z+2}
C.cEh.prototype={
$0(){return this.a.hg()},
$S:2}
C.cEg.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=this,n=null
if(e===0){x=o.a
w=x.d
w=A.cT(n,B.t,!1,n,!0,B.v,n,A.cW(),w,n,n,n,n,n,2,A.eb(n,n,n,n,n,n,n,n,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,"Procurar por nome ou e-mail",n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,B.kC,n,n,n,n,n,n,w.a.a.length===0?n:A.b5(n,n,n,n,B.hP,n,n,new C.cEb(x),n,n,n,"Limpar procura",n),n,n,n,n,n,n),B.H,!0,n,n,!0,n,!1,n,B.aH,n,n,n,E.f63,n,n,n,n,n,1,n,n,!1,"\u2022",n,x.gbaP(),n,n,n,!1,n,n,!1,n,!0,n,B.ak,n,n,n,n,n,n,n,n,n,n,n,n,!0,B.ag,n,B.aQ,n,B.jY,n,n)
v=y.p
u=A.a([],v)
for(t=y.O,s=0;s<8;++s){r=E.cHk[s]
q=r.a
B.c.v(u,A.a([K.iG(n,new A.z("admin-cadastro-filtro-"+q,t),A.d(r.b,n,n,n,n,n,n,n,n,n),n,B.bi,new C.cEc(x,r),x.y===q,n,n,n,n),B.O],v))}w=A.a([w,B.X,A.dJ(A.M(u,B.j,n,B.d,B.e,0,n,n),n,B.H,n,n,n,n,!1,B.F),B.X],v)
if(!x.Q&&x.z==null){if(x.at)u="Filtrando pessoas..."
else{u=o.b.length
t=x.w
q=t===1?"pessoa":"pessoas"
q=""+u+" de "+t+" "+q
u=q}w.push(A.d(u,n,n,n,n,n,W.t7,n,n,n))}w.push(T.avd(A.a([new C.agj(x.r,n)],v),B.bP,n,n,n,n,n,n,B.W,E.efL))
w.push(B.X)
return A.aR(new A.b4(H.k5,A.x(w,B.n,n,B.d,B.e,0,B.i),n),n,n,n)}if(e===1){x=o.a
if(x.Q)return G.amF
w=x.z
if(w!=null)return new A.ac(n,320,new D.Sj(w,new C.cEd(x),n),n)
if(x.f.length===0)return new A.ac(n,280,new I.a2J("Nenhuma pessoa encontrada",x.y==="todos"?"Confira o nome ou o e-mail procurado e tente de novo.":"Nenhuma pessoa neste filtro nas p\xe1ginas carregadas. Toque em Todos para ver a lista inteira.",n),n)
return B.b7}p=e-2
x=o.b
if(p<x.length)return A.aR(new A.b4(H.k5,new A.B(B.bo,new C.aHt(x[p],new C.cEe(o.a,x,p),n),n),n),n,n,n)
x=o.a
w=x.as
v=w?n:new C.cEf(x)
w=w?G.atC:U.OJ
return A.aR(new A.b4(H.k5,new A.B(R.jK,A.fi(w,n,A.d("Mostrar mais pessoas ("+x.f.length+" de "+x.w+")",n,n,n,n,n,n,n,n,n),v,n),n),n),n,n,n)},
$S:309}
C.cEb.prototype={
$0(){var x=this.a
x.d.cd(0,B.bL)
x.l(new C.cEa(x))
x.hg()},
$S:0}
C.cEa.prototype={
$0(){return this.a.x=""},
$S:0}
C.cEc.prototype={
$1(d){this.a.YV(this.b.a)
return null},
$S:6}
C.cEd.prototype={
$0(){this.a.hg()
return null},
$S:0}
C.cEe.prototype={
$0(){this.a.G7(this.b[this.c])
return null},
$S:0}
C.cEf.prototype={
$0(){this.a.Ge(!0)
return null},
$S:0}
C.c2w.prototype={
$2(d,e){return Math.max(d,D.ie(J.w(e,"total")))},
$S:88}
C.c2x.prototype={
$1(d){var x=this.a
return x.l(new C.c2v(x,this.b))},
$S:6}
C.c2v.prototype={
$0(){return this.a.d=this.b.a},
$S:0}
C.bYw.prototype={
$1(d){return B.b.q(A.n(d))},
$S:24}
C.bYx.prototype={
$1(d){return d.length!==0},
$S:1}
C.bYy.prototype={
$1(d){return d.length!==0},
$S:1};(function installTearOffs(){var x=a._instance_1u
var w
x(w=C.alI.prototype,"gazj","bl8",0)
x(w,"gbaP","baQ",1)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.X,[C.JV,C.agj])
x(A.a7,[C.alI,C.aJr])
x(A.ck,[C.cE1,C.cE2,C.cE3,C.cE7,C.cE8,C.cE9,C.cE5,C.cE6,C.cE4,C.cEh,C.cEb,C.cEa,C.cEd,C.cEe,C.cEf,C.c2v])
x(A.c0,[C.cE0,C.cEc,C.c2x,C.bYw,C.bYx,C.bYy])
x(A.cK,[C.cEg,C.c2w])
w(C.aHt,A.a_)})()
A.bE(b.typeUniverse,JSON.parse('{"agj":{"X":[],"m":[]},"JV":{"X":[],"m":[]},"alI":{"a7":["JV"]},"aJr":{"a7":["agj"]},"aHt":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{s:x("q<c>"),p:x("q<m>"),j:x("L<@>"),P:x("V<c,@>"),N:x("c"),O:x("z<c>"),U:x("R<c>"),q:x("ff"),y:x("C"),z:x("@"),S:x("o"),H:x("~")}})();(function constants(){var x=a.makeConstList
E.dz7=new A.Y("premium","Premium")
E.dy2=new A.Y("google","Google")
E.dv4=new A.Y("apple","Apple iOS")
E.duu=new A.Y("email","E-mail")
E.dyv=new A.Y("telefone","Com telefone")
E.dxg=new A.Y("banidos","Banidos")
E.cHk=x([M.rO,G.arp,E.dz7,E.dy2,E.dv4,E.duu,E.dyv,E.dxg],A.K("q<+(c,c)>"))
E.efL=new A.E("Escolhas da triagem",null,S.hg,null,null,null,null,null,null,null,null)
E.eir=new A.E("Sem respostas para mostrar ainda.",null,B.cd,null,null,null,null,null,null,null,null)
E.eje=new A.E("Distribui\xe7\xe3o das respostas mais recentes de cada pessoa.",null,V.bh,null,null,null,null,null,null,null,null)
E.f63=new A.z("admin-cadastro-busca",y.O)
E.fmL=new D.Gj("ONLINE",B.bu,null)
E.fnA=new I.a2J("Acesso restrito","Entre com uma conta de administrador para ver os cadastros.",null)})()};
(a=>{a["eb4o94/FJujDm9tq3/Q8VKPtLo8="]=a.current})($__dart_deferred_initializers__);