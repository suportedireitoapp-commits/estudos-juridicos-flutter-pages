((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,E,K,C={
etL(d){var x,w,v,u,t,s
if(!y.f.b(d))return D.ar_
x=y.N
w=J.cY(d,x,y.z)
v=J.A(w.h(0,"noticias"),!0)
u=J.A(w.h(0,"leis_do_dia"),!0)
t=J.A(w.h(0,"radar_legislativo"),!0)
s=y.g.a(w.h(0,"leis_monitoradas"))
if(s==null)s=B.da
x=J.bB(s,new C.bw8(),x)
x=A.G(x,x.$ti.i("at.E"))
return new C.PK(v,u,t,x)},
dyc(){var x=0,w=A.l(y.k),v,u,t,s,r,q,p
var $async$dyc=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:p=$.b_().b
p===$&&A.f()
u=p.gaM().e.a
t=u==null?null:u.r
if(t==null){v=null
x=1
break}x=3
return A.b(p.a0("newsletter_subscriptions").aD(0,"*").a9("user_id",t.a).eE(),$async$dyc)
case 3:s=e
if(s==null){v=null
x=1
break}p=J.P(s)
u=p.h(s,"id")
u=u==null?null:J.a2(u)
if(u==null)u=""
r=J.A(p.h(s,"ativo"),!0)
q=p.h(s,"email")
q=q==null?null:J.a2(q)
if(q==null)q=""
v=new C.as4(u,r,q,C.etL(p.h(s,"preferencias")))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$dyc,w)},
aYO(d,e,f,g){return C.eHW(d,e,f,g)},
eHW(d,e,f,g){var x=0,w=A.l(y.H),v,u,t,s,r
var $async$aYO=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:s=$.b_()
r=s.b
r===$&&A.f()
r=r.gaM().e.a
v=r==null?null:r.r
if(v==null)throw A.y(A.aS("sem usuario logado"))
u=A.a5(["user_id",v.a,"email",e,"ativo",d,"preferencias",g.aE()],y.N,y.K)
t=s.b.a0("newsletter_subscriptions")
x=f!=null?2:4
break
case 2:x=5
return A.b(t.dk(0,u).a9("id",f),$async$aYO)
case 5:x=3
break
case 4:x=6
return A.b(t.ev(0,u),$async$aYO)
case 6:case 3:return A.j(null,w)}})
return A.k($async$aYO,w)},
eOG(){var x=y.X
x=A.G(new A.S(B.p9,new C.dJq(),x),x.i("J.E"))
return x},
eOF(){var x=y.X
x=A.G(new A.S(B.p9,new C.dJp(),x),x.i("J.E"))
return x},
exh(d,e){return new C.KH(e,d,null)},
PK:function PK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bw8:function bw8(){},
bw9:function bw9(d){this.a=d},
as4:function as4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dJq:function dJq(){},
dJp:function dJp(){},
KH:function KH(d,e,f){this.c=d
this.f=e
this.a=f},
amB:function amB(d){var _=this
_.d=!0
_.r=_.f=_.e=!1
_.w=null
_.x=d
_.y=$
_.c=_.a=null},
dc6:function dc6(d,e){this.a=d
this.b=e},
dc7:function dc7(d){this.a=d},
dcg:function dcg(d){this.a=d},
dch:function dch(d){this.a=d},
dco:function dco(d){this.a=d},
dc9:function dc9(d){this.a=d},
dc8:function dc8(d){this.a=d},
dc5:function dc5(d){this.a=d},
dc4:function dc4(){},
dcl:function dcl(d){this.a=d},
dck:function dck(d){this.a=d},
dcm:function dcm(d){this.a=d},
dcj:function dcj(d){this.a=d},
dcn:function dcn(d){this.a=d},
dci:function dci(d){this.a=d},
dca:function dca(){},
dcf:function dcf(d){this.a=d},
dce:function dce(d){this.a=d},
dcd:function dcd(d,e){this.a=d
this.b=e},
dcc:function dcc(d,e){this.a=d
this.b=e},
dcb:function dcb(d,e){this.a=d
this.b=e}},D,L,M,N,O,P,Q,R,S,T,F,U
J=c[1]
A=c[0]
B=c[2]
G=c[810]
H=c[578]
I=c[311]
E=c[831]
K=c[603]
C=a.updateHolder(c[55],C)
D=c[828]
L=c[317]
M=c[295]
N=c[161]
O=c[830]
P=c[756]
Q=c[475]
R=c[543]
S=c[829]
T=c[260]
F=c[284]
U=c[133]
C.PK.prototype={
aE(){var x=this
return A.a5(["noticias",x.a,"leis_do_dia",x.b,"radar_legislativo",x.c,"leis_monitoradas",x.d],y.N,y.z)},
a64(d,e,f,g){var x=this,w=f==null?x.a:f,v=d==null?x.b:d,u=g==null?x.c:g
return new C.PK(w,v,u,e==null?x.d:e)},
bY1(d){return this.a64(null,d,null,null)},
bYd(d){return this.a64(null,null,null,d)},
bY0(d){return this.a64(d,null,null,null)},
bY6(d){return this.a64(null,null,d,null)},
bUg(d){var x,w=this.d
if(B.c.k(w,d)){x=A.a3(w).i("S<1>")
w=A.G(new A.S(w,new C.bw9(d),x),x.i("J.E"))}else{w=A.G(w,y.N)
w.push(d)}return this.bY1(w)}}
C.as4.prototype={}
C.KH.prototype={
K(){return new C.amB(D.ar_)}}
C.amB.prototype={
a2(){var x,w,v=this
v.a7()
x=v.a.f
x=$.b_().b
x===$&&A.f()
x=x.gaM().e.a
x=x==null?null:x.r
x=x==null?null:x.z
if(x==null)x=""
w=$.aD()
v.y!==$&&A.c_()
v.y=new A.ci(new A.el(x,B.dC,B.cs),w)
v.QO()},
p(){var x=this.y
x===$&&A.f()
x.a1$=$.aD()
x.Y$=0
this.a5()},
QO(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p
var $async$QO=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
s.a.toString
x=7
return A.b(C.dyc(),$async$QO)
case 7:r=e
if(s.c==null){x=1
break}if(r!=null)s.l(new C.dc6(s,r))
u=2
x=6
break
case 4:u=3
p=t.pop()
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.dc7(s))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$QO,w)},
QP(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$QP=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.dcg(s))
u=4
s.a.toString
r=s.w
q=s.y
q===$&&A.f()
q=q.a.a
x=7
return A.b(C.ePr().$4$ativo$email$id$preferencias(s.f,q,r,s.x),$async$QP)
case 7:r=s.c
if(r==null){x=1
break}r=r.a_(y.q).f
r.aJ(A.cI(null,null,null,null,null,B.v,null,A.d(s.f?"Newsletter ativado!":"Newsletter desativado",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=s.w==null?8:9
break
case 8:x=10
return A.b(s.QO(),$async$QP)
case 10:case 9:u=2
x=6
break
case 4:u=3
o=t.pop()
r=s.c
if(r!=null)r.a_(y.q).f.aJ(D.dQd)
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.dch(s))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$QP,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=y.w,e=A.ab(d,B.T,f).w.a.a
h.a.toString
x=A.r(g,D.br_,B.h,g,g,new A.u(B.o.j(0.15),g,g,g,g,g,B.ae),g,40,g,g,g,g,g,40)
if(h.d)f=D.deB
else{w=e>=1024
if(w)v=32
else v=e>=640?24:16
if(w)u=32
else u=e>=640?24:16
w=w?768:576
t=h.bhI()
s=h.bgC()
r=h.bQm()
q=h.bzL()
if(!h.e){p=h.y
p===$&&A.f()
o=p.a.a.length!==0}else o=!1
p=o?1:0.5
n=A.p(12)
m=A.p(12)
l=o?h.gbCp():g
k=h.c
k.toString
f=A.ab(k,B.aw,f).w.ax?B.Z:B.km
k=h.e
j=k?D.dOM:D.bxy
i=y.p
u=A.bn(!0,g,A.a([A.aR(new A.b4(new A.az(0,w,0,1/0),A.x(A.a([t,B.bq,s,B.bq,r,B.bq,q,B.bq,A.tL(A.aX(!1,B.G,!0,n,A.aA(!1,m,!0,new A.B(B.oN,A.M(A.a([new A.hn(j,f,g,B.aF,B.aF,A.zl(),A.jD(),g),B.O,A.d(k?"Salvando...":"Salvar Prefer\xeancias",g,g,g,g,g,S.AG,g,g,g)],i),B.j,g,B.al,B.e,0,g,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,l,g,g,g,g,g,g,g),B.h,B.o,0,g,g,g,g,g,B.S),B.d9,B.km,p)],i),B.n,g,B.d,B.e,0,B.i),g),g,g,g)],i),g,g,new A.O(v,24,u,112),g,g,B.B,!1)
f=u}return A.by(g,B.L,A.x(A.a([new N.Nf("Newsletter Di\xe1rio","Receba um resumo jur\xeddico no seu e-mail todo dia",new C.dco(d),x,g,g),A.Z(f,1)],y.p),B.j,g,B.d,B.e,0,B.i),g,g,g)},
bhI(){var x,w,v,u,t,s,r,q=null,p=A.p(12),o=A.ah(B.a0,1),n=A.a([B.o,B.o.j(0.8)],y.O)
n=A.r(q,D.bw0,B.h,q,q,new A.u(q,q,q,A.p(12),q,new A.aY(B.aO,B.b2,B.Q,n,q,q),B.k),q,40,q,q,q,q,q,40)
x=this.f
w=A.p(999)
v=x?B.o:B.aW
u=A.p(999)
t=x?B.aB:B.a8
s=x?0:4
r=x?4:0
return A.r(q,A.M(A.a([n,B.U,D.b71,A.bA(q,!0,q,A.aA(!1,w,!0,A.iF(q,U.dP0(t,new A.B(new A.O(s,0,r,0),A.r(q,q,B.h,q,q,O.By,q,20,q,q,q,q,q,20),q),B.aF,B.G),q,B.aF,new A.u(v,q,q,u,q,q,B.k),B.G,q,28,q,q,q,q,48),q,!0,q,q,q,q,q,q,q,q,q,q,q,new C.dc9(this),q,q,q,q,q,q,q),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,"Newsletter Ativo",q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,x,q,q,B.a7,q)],y.p),B.j,q,B.d,B.e,0,q,q),B.h,q,q,new A.u(B.x,q,o,p,q,q,B.k),q,q,q,q,B.ac,q,q,q)},
bgC(){var x=null,w=this.y
w===$&&A.f()
return A.x(A.a([D.ed4,B.M,A.cT(x,B.t,!1,x,!0,B.v,x,A.cW(),w,x,x,x,x,x,2,A.ea(x,new A.cb(4,A.p(12),B.bp),x,R.jM,x,x,x,x,!0,new A.cb(4,A.p(12),B.bp),x,x,x,x,x,B.x,!0,x,x,x,x,new A.cb(4,A.p(12),B.q1),x,x,x,x,x,x,x,x,I.hB,"seu@email.com",x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),B.H,!0,x,x,!0,x,!1,x,B.aH,x,x,x,x,x,B.Ah,x,x,x,1,x,x,!1,"\u2022",x,new C.dc5(this),x,x,x,!1,x,x,!1,x,!0,x,B.ak,x,x,x,x,x,x,x,x,x,x,x,H.pN,!0,B.ag,x,B.aQ,x,x,x,x)],y.p),B.n,x,B.d,B.e,0,B.i)},
bQm(){var x,w,v=this,u=v.x,t=[new A.p1(["Not\xedcias Jur\xeddicas","Principais not\xedcias da C\xe2mara e portais jur\xeddicos",B.e9,D.ciL,u.a,new C.dcl(v)]),new A.p1(["Leis do Dia","Resenha di\xe1ria do DOU \u2014 atos e normas publicados",B.aK,D.cdn,u.b,new C.dcm(v)]),new A.p1(["Radar Legislativo","PLs em tramita\xe7\xe3o, vota\xe7\xe3o e san\xe7\xe3o",B.jj,D.cO7,u.c,new C.dcn(v)])]
u=y.p
x=A.a([D.e9c],u)
for(w=0;w<3;++w)B.c.v(x,A.a([B.z,v.bi3(t[w],w)],u))
return A.x(x,B.n,null,B.d,B.e,0,B.i)},
bi3(d,e){var x,w,v,u,t,s,r=null,q=d.a,p=q[0],o=q[1],n=q[2],m=q[3],l=q[4],k=q[5]
q=A.cy(0,0,300+e*50,0,0)
x=l?B.o.j(0.1):B.x
w=A.p(12)
v=l?B.o.j(0.4):B.a0
u=A.p(12)
t=A.p(8)
s=y.p
s=A.a([A.r(r,A.al(n,B.f,r,r,r,16),B.h,r,r,new A.u(r,r,r,t,r,new A.aY(B.aO,B.b2,B.Q,m,r,r),B.k),r,36,r,r,r,r,r,36),B.U,A.Z(A.x(A.a([A.d(p,r,r,r,r,r,E.Al,r,r,r),B.aD,A.d(o,r,r,r,r,r,F.hA,r,r,r)],s),B.n,r,B.d,B.e,0,B.i),1)],s)
if(l)s.push(P.OK)
return A.kE(new C.dca(),A.aX(!1,B.G,!0,r,A.aA(!1,u,!0,new A.B(B.bd,A.M(s,B.j,r,B.d,B.e,0,r,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,k,r,r,r,r,r,r,r),B.h,x,0,r,r,new A.bh(w,new A.as(v,1,B.D,-1)),r,r,B.S),B.d9,q,r,new A.aZ(0,1,y.t),y.i)},
bzL(){var x=this,w=null,v=y.p,u=A.a([D.egt,B.z,D.e7Q,B.z,x.aCx(C.eOG()),B.z,A.aA(!1,w,!0,D.dg4,w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.dcf(x),w,w,w,w,w,w,w)],v)
if(x.r)B.c.v(u,A.a([B.M,x.aCx(C.eOF())],v))
return A.x(u,B.n,w,B.d,B.e,0,B.i)},
aCx(d){return A.nQ(null,B.H,D.dPe,new C.dcd(this,d),d.length,null,null,B.cY,!0)}}
var z=a.updateTypes(["a9<~>()","a9<~>({ativo!C,email!c,id:c?,preferencias!PK})"])
C.bw8.prototype={
$1(d){return J.a2(d)},
$S:24}
C.bw9.prototype={
$1(d){return d!==this.a},
$S:1}
C.dJq.prototype={
$1(d){var x=d.f
return x==="constituicao"||x==="codigo"},
$S:51}
C.dJp.prototype={
$1(d){var x=d.f
return x!=="constituicao"&&x!=="codigo"},
$S:51}
C.dc6.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v.a
w.f=v.b
x=w.y
x===$&&A.f()
x.sd1(0,v.c)
w.x=v.d},
$S:0}
C.dc7.prototype={
$0(){return this.a.d=!1},
$S:0}
C.dcg.prototype={
$0(){return this.a.e=!0},
$S:0}
C.dch.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dco.prototype={
$0(){return A.dq(this.a)},
$S:0}
C.dc9.prototype={
$0(){var x=this.a
return x.l(new C.dc8(x))},
$S:0}
C.dc8.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
C.dc5.prototype={
$1(d){return this.a.l(new C.dc4())},
$S:3}
C.dc4.prototype={
$0(){},
$S:0}
C.dcl.prototype={
$0(){var x=this.a
return x.l(new C.dck(x))},
$S:0}
C.dck.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.bY6(!w.a)},
$S:0}
C.dcm.prototype={
$0(){var x=this.a
return x.l(new C.dcj(x))},
$S:0}
C.dcj.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.bY0(!w.b)},
$S:0}
C.dcn.prototype={
$0(){var x=this.a
return x.l(new C.dci(x))},
$S:0}
C.dci.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.bYd(!w.c)},
$S:0}
C.dca.prototype={
$3(d,e,f){return new A.e6(new A.fo(e,y.P),!1,A.hG(f,new A.v(0,10*(1-e))),null)},
$S:259}
C.dcf.prototype={
$0(){var x=this.a
return x.l(new C.dce(x))},
$S:0}
C.dce.prototype={
$0(){var x=this.a
return x.r=!x.r},
$S:0}
C.dcd.prototype={
$2(d,e){var x=null,w=this.b[e],v=this.a,u=B.c.k(v.x.d,w.r),t=u?B.o.j(0.1):B.x,s=A.p(8),r=u?B.o.j(0.4):B.a0,q=A.p(8),p=y.p,o=A.a([],p)
if(u)B.c.v(o,A.a([D.bxC,B.aL],p))
o.push(new A.bU(1,B.am,A.d(w.e,x,1,B.y,x,x,A.ae(x,x,u?B.a4:B.a5,x,x,x,x,x,"PlusJakartaSans",x,x,12,x,x,B.q,x,1.3333333333333333,!0,x,x,x,x,x,x,x,x),x,x,x),x))
o=A.M(o,B.j,x,B.d,B.e,0,x,x)
return A.aX(!1,B.G,!0,x,A.aA(!1,q,!0,new A.B(B.hn,A.x(A.a([o,B.aD,A.d(w.a,x,1,B.y,x,x,A.ae(x,x,(u?B.a4:B.a5).j(0.7),x,x,x,x,x,x,x,x,10,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),x,x,x)],p),B.n,x,B.al,B.e,0,B.i),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dcc(v,w),x,x,x,x,x,x,x),B.h,t,0,x,x,new A.bh(s,new A.as(r,1,B.D,-1)),x,x,B.S)},
$S:73}
C.dcc.prototype={
$0(){var x=this.a
return x.l(new C.dcb(x,this.b))},
$S:0}
C.dcb.prototype={
$0(){var x=this.a
return x.x=x.x.bUg(this.b.r)},
$S:0};(function installTearOffs(){var x=a.installStaticTearOff,w=a._instance_0u
x(C,"ePr",0,null,["$4$ativo$email$id$preferencias"],["aYO"],1,0)
w(C.amB.prototype,"gbCp","QP",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Q,[C.PK,C.as4])
x(A.c0,[C.bw8,C.bw9,C.dJq,C.dJp,C.dc5,C.dca])
w(C.KH,A.X)
w(C.amB,A.a7)
x(A.ck,[C.dc6,C.dc7,C.dcg,C.dch,C.dco,C.dc9,C.dc8,C.dc4,C.dcl,C.dck,C.dcm,C.dcj,C.dcn,C.dci,C.dcf,C.dce,C.dcc,C.dcb])
w(C.dcd,A.cK)})()
A.bF(b.typeUniverse,JSON.parse('{"KH":{"X":[],"m":[]},"amB":{"a7":["KH"]}}'))
var y=(function rtii(){var x=A.K
return{P:x("fo<V>"),O:x("q<F>"),p:x("q<m>"),f:x("U<@,@>"),w:x("d5"),K:x("Q"),N:x("c"),t:x("aZ<V>"),W:x("z<c>"),X:x("S<br>"),q:x("ff"),i:x("V"),z:x("@"),k:x("as4?"),g:x("L<@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.e8K=new A.E("Newsletter Ativo",null,E.Al,null,null,null,null,null,null,null,null)
D.e8a=new A.E("Receber e-mail di\xe1rio \xe0s 7h",null,F.hA,null,null,null,null,null,null,null,null)
D.c4t=x([D.e8K,D.e8a],y.p)
D.aXA=new A.e9(B.B,B.d,B.e,B.n,null,B.i,null,0,D.c4t,null)
D.b71=new A.aO(1,B.P,D.aXA,null)
D.br_=new A.a4(B.uQ,20,B.o,null,null,null)
D.bw0=new A.a4(B.qX,20,B.f,null,null,null)
D.faL=new A.z("enviar",y.W)
D.bxy=new A.a4(M.yB,16,B.f,null,null,D.faL)
D.bxC=new A.a4(Q.dp,12,B.o,null,null,null)
D.cdn=x([B.aj,B.ei],y.O)
D.ciL=x([B.d8,B.fG],y.O)
D.cO7=x([B.cG,G.j7],y.O)
D.aAG=new A.bW(B.aT,null,null,K.SS,null)
D.deB=new A.B(L.a_t,D.aAG,null)
D.elV=new A.E("Ver Estatutos e Leis Especiais \u25b8",null,T.bh,null,null,null,null,null,null,null,null)
D.dg4=new A.B(B.y1,D.elV,null)
D.ar_=new C.PK(!0,!0,!0,B.t)
D.fdf=new A.z("salvando",y.W)
D.dOM=new A.ac(16,16,B.oo,D.fdf)
D.dPe=new A.kC(2,8,8,1,52)
D.ebI=new A.E("Erro ao salvar prefer\xeancias",null,null,null,null,null,null,null,null,null,null)
D.dQd=new A.ef(D.ebI,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.e7Q=new A.E("Selecione quais leis deseja receber alertas de altera\xe7\xe3o",null,F.hA,null,null,null,null,null,null,null,null)
D.e9c=new A.E("T\xf3picos do Newsletter",null,E.Al,null,null,null,null,null,null,null,null)
D.e6P=new A.t(!0,B.a4,null,"PlusJakartaSans",null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ed4=new A.E("E-mail de envio",null,D.e6P,null,null,null,null,null,null,null,null)
D.egt=new A.E("Leis Monitoradas",null,E.Al,null,null,null,null,null,null,null,null)})()};
(a=>{a["Pwb9J0yZImS/63cl6ykTNUm1UpQ="]=a.current})($__dart_deferred_initializers__);