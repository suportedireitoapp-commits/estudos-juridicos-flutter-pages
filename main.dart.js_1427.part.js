((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,E,K,C={
eu3(d){var x,w,v,u,t,s
if(!y.f.b(d))return D.aqY
x=y.N
w=J.cZ(d,x,y.z)
v=J.B(w.h(0,"noticias"),!0)
u=J.B(w.h(0,"leis_do_dia"),!0)
t=J.B(w.h(0,"radar_legislativo"),!0)
s=y.g.a(w.h(0,"leis_monitoradas"))
if(s==null)s=B.da
x=J.bB(s,new C.bwm(),x)
x=A.G(x,x.$ti.i("at.E"))
return new C.PL(v,u,t,x)},
dyl(){var x=0,w=A.l(y.k),v,u,t,s,r,q,p
var $async$dyl=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:p=$.b_().b
p===$&&A.f()
u=p.gaL().e.a
t=u==null?null:u.r
if(t==null){v=null
x=1
break}x=3
return A.b(p.a0("newsletter_subscriptions").az(0,"*").a9("user_id",t.a).eq(),$async$dyl)
case 3:s=e
if(s==null){v=null
x=1
break}p=J.P(s)
u=p.h(s,"id")
u=u==null?null:J.a1(u)
if(u==null)u=""
r=J.B(p.h(s,"ativo"),!0)
q=p.h(s,"email")
q=q==null?null:J.a1(q)
if(q==null)q=""
v=new C.asd(u,r,q,C.eu3(p.h(s,"preferencias")))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$dyl,w)},
aZ_(d,e,f,g){return C.eIj(d,e,f,g)},
eIj(d,e,f,g){var x=0,w=A.l(y.H),v,u,t,s,r
var $async$aZ_=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:s=$.b_()
r=s.b
r===$&&A.f()
r=r.gaL().e.a
v=r==null?null:r.r
if(v==null)throw A.y(A.aS("sem usuario logado"))
u=A.a5(["user_id",v.a,"email",e,"ativo",d,"preferencias",g.aE()],y.N,y.K)
t=s.b.a0("newsletter_subscriptions")
x=f!=null?2:4
break
case 2:x=5
return A.b(t.dj(0,u).a9("id",f),$async$aZ_)
case 5:x=3
break
case 4:x=6
return A.b(t.ex(0,u),$async$aZ_)
case 6:case 3:return A.j(null,w)}})
return A.k($async$aZ_,w)},
eP5(){var x=y.X
x=A.G(new A.R(B.re,new C.dJF(),x),x.i("J.E"))
return x},
eP4(){var x=y.X
x=A.G(new A.R(B.re,new C.dJE(),x),x.i("J.E"))
return x},
exB(d,e){return new C.KI(e,d,null)},
PL:function PL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bwm:function bwm(){},
bwn:function bwn(d){this.a=d},
asd:function asd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dJF:function dJF(){},
dJE:function dJE(){},
KI:function KI(d,e,f){this.c=d
this.f=e
this.a=f},
amK:function amK(d){var _=this
_.d=!0
_.r=_.f=_.e=!1
_.w=null
_.x=d
_.y=$
_.c=_.a=null},
dcD:function dcD(d,e){this.a=d
this.b=e},
dcE:function dcE(d){this.a=d},
dcN:function dcN(d){this.a=d},
dcO:function dcO(d){this.a=d},
dcV:function dcV(d){this.a=d},
dcG:function dcG(d){this.a=d},
dcF:function dcF(d){this.a=d},
dcC:function dcC(d){this.a=d},
dcB:function dcB(){},
dcS:function dcS(d){this.a=d},
dcR:function dcR(d){this.a=d},
dcT:function dcT(d){this.a=d},
dcQ:function dcQ(d){this.a=d},
dcU:function dcU(d){this.a=d},
dcP:function dcP(d){this.a=d},
dcH:function dcH(){},
dcM:function dcM(d){this.a=d},
dcL:function dcL(d){this.a=d},
dcK:function dcK(d,e){this.a=d
this.b=e},
dcJ:function dcJ(d,e){this.a=d
this.b=e},
dcI:function dcI(d,e){this.a=d
this.b=e}},D,L,M,N,O,P,Q,R,S,T,F,U
J=c[1]
A=c[0]
B=c[2]
G=c[814]
H=c[580]
I=c[312]
E=c[836]
K=c[834]
C=a.updateHolder(c[54],C)
D=c[833]
L=c[318]
M=c[295]
N=c[605]
O=c[161]
P=c[835]
Q=c[757]
R=c[477]
S=c[545]
T=c[260]
F=c[284]
U=c[206]
C.PL.prototype={
aE(){var x=this
return A.a5(["noticias",x.a,"leis_do_dia",x.b,"radar_legislativo",x.c,"leis_monitoradas",x.d],y.N,y.z)},
a5W(d,e,f,g){var x=this,w=f==null?x.a:f,v=d==null?x.b:d,u=g==null?x.c:g
return new C.PL(w,v,u,e==null?x.d:e)},
bXP(d){return this.a5W(null,d,null,null)},
bY0(d){return this.a5W(null,null,null,d)},
bXO(d){return this.a5W(d,null,null,null)},
bXU(d){return this.a5W(null,null,d,null)},
bU2(d){var x,w=this.d
if(B.c.k(w,d)){x=A.a2(w).i("R<1>")
w=A.G(new A.R(w,new C.bwn(d),x),x.i("J.E"))}else{w=A.G(w,y.N)
w.push(d)}return this.bXP(w)}}
C.asd.prototype={}
C.KI.prototype={
K(){return new C.amK(D.aqY)}}
C.amK.prototype={
a2(){var x,w,v=this
v.a7()
x=v.a.f
x=$.b_().b
x===$&&A.f()
x=x.gaL().e.a
x=x==null?null:x.r
x=x==null?null:x.z
if(x==null)x=""
w=$.aD()
v.y!==$&&A.c0()
v.y=new A.ci(new A.em(x,B.dB,B.cs),w)
v.QH()},
p(){var x=this.y
x===$&&A.f()
x.a1$=$.aD()
x.Y$=0
this.a5()},
QH(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p
var $async$QH=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
s.a.toString
x=7
return A.b(C.dyl(),$async$QH)
case 7:r=e
if(s.c==null){x=1
break}if(r!=null)s.l(new C.dcD(s,r))
u=2
x=6
break
case 4:u=3
p=t.pop()
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.dcE(s))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$QH,w)},
QI(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$QI=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.dcN(s))
u=4
s.a.toString
r=s.w
q=s.y
q===$&&A.f()
q=q.a.a
x=7
return A.b(C.ePS().$4$ativo$email$id$preferencias(s.f,q,r,s.x),$async$QI)
case 7:r=s.c
if(r==null){x=1
break}r=r.a_(y.q).f
r.aK(A.cI(null,null,null,null,null,B.v,null,A.d(s.f?"Newsletter ativado!":"Newsletter desativado",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=s.w==null?8:9
break
case 8:x=10
return A.b(s.QH(),$async$QI)
case 10:case 9:u=2
x=6
break
case 4:u=3
o=t.pop()
r=s.c
if(r!=null)r.a_(y.q).f.aK(D.dPC)
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.dcO(s))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$QI,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=y.w,e=A.ac(d,B.T,f).w.a.a
h.a.toString
x=A.r(g,D.bqt,B.h,g,g,new A.u(B.o.j(0.15),g,g,g,g,g,B.af),g,40,g,g,g,g,g,40)
if(h.d)f=D.ddZ
else{w=e>=1024
if(w)v=32
else v=e>=640?24:16
if(w)u=32
else u=e>=640?24:16
w=w?768:576
t=h.bhx()
s=h.bgq()
r=h.bQ7()
q=h.bzx()
if(!h.e){p=h.y
p===$&&A.f()
o=p.a.a.length!==0}else o=!1
p=o?1:0.5
n=A.p(12)
m=A.p(12)
l=o?h.gbCd():g
k=h.c
k.toString
f=A.ac(k,B.aw,f).w.ax?B.a_:B.kn
k=h.e
j=k?D.dO9:D.bx0
i=y.p
u=A.bo(!0,g,A.a([A.aR(new A.b4(new A.aC(0,w,0,1/0),A.x(A.a([t,B.bq,s,B.bq,r,B.bq,q,B.bq,A.tL(A.aX(!1,B.H,!0,n,A.az(!1,m,!0,new A.C(B.oQ,A.M(A.a([new A.ho(j,f,g,B.aG,B.aG,A.zk(),A.jD(),g),B.O,A.d(k?"Salvando...":"Salvar Prefer\xeancias",g,g,g,g,g,K.AM,g,g,g)],i),B.j,g,B.am,B.e,0,g,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,l,g,g,g,g,g,g,g),B.h,B.o,0,g,g,g,g,g,B.S),B.d9,B.kn,p)],i),B.n,g,B.d,B.e,0,B.i),g),g,g,g)],i),g,g,new A.O(v,24,u,112),g,g,B.B,!1)
f=u}return A.bx(g,B.L,A.x(A.a([new O.Nf("Newsletter Di\xe1rio","Receba um resumo jur\xeddico no seu e-mail todo dia",new C.dcV(d),x,g,g),A.Z(f,1)],y.p),B.j,g,B.d,B.e,0,B.i),g,g,g)},
bhx(){var x,w,v,u,t,s,r,q=null,p=A.p(12),o=A.ah(B.a0,1),n=A.a([B.o,B.o.j(0.8)],y.O)
n=A.r(q,D.bvu,B.h,q,q,new A.u(q,q,q,A.p(12),q,new A.aY(B.aN,B.b2,B.Q,n,q,q),B.k),q,40,q,q,q,q,q,40)
x=this.f
w=A.p(999)
v=x?B.o:B.aW
u=A.p(999)
t=x?B.aD:B.a8
s=x?0:4
r=x?4:0
return A.r(q,A.M(A.a([n,B.V,D.b6v,A.by(q,!0,q,A.az(!1,w,!0,A.iE(q,U.b1j(t,new A.C(new A.O(s,0,r,0),A.r(q,q,B.h,q,q,P.BD,q,20,q,q,q,q,q,20),q),B.aG,B.H),q,B.aG,new A.u(v,q,q,u,q,q,B.k),B.H,q,28,q,q,q,q,48),q,!0,q,q,q,q,q,q,q,q,q,q,q,new C.dcG(this),q,q,q,q,q,q,q),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,"Newsletter Ativo",q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,x,q,q,B.a6,q)],y.p),B.j,q,B.d,B.e,0,q,q),B.h,q,q,new A.u(B.y,q,o,p,q,q,B.k),q,q,q,q,B.ac,q,q,q)},
bgq(){var x=null,w=this.y
w===$&&A.f()
return A.x(A.a([D.ecG,B.M,A.cT(x,B.t,!1,x,!0,B.v,x,A.cX(),w,x,x,x,x,x,2,A.eb(x,new A.cb(4,A.p(12),B.bn),x,S.jP,x,x,x,x,!0,new A.cb(4,A.p(12),B.bn),x,x,x,x,x,B.y,!0,x,x,x,x,new A.cb(4,A.p(12),B.q2),x,x,x,x,x,x,x,x,I.hC,"seu@email.com",x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),B.G,!0,x,x,!0,x,!1,x,B.aI,x,x,x,x,x,B.An,x,x,x,1,x,x,!1,"\u2022",x,new C.dcC(this),x,x,x,!1,x,x,!1,x,!0,x,B.ak,x,x,x,x,x,x,x,x,x,x,x,H.pO,!0,B.ag,x,B.aP,x,x,x,x)],y.p),B.n,x,B.d,B.e,0,B.i)},
bQ7(){var x,w,v=this,u=v.x,t=[new A.p1(["Not\xedcias Jur\xeddicas","Principais not\xedcias da C\xe2mara e portais jur\xeddicos",B.ea,D.ci5,u.a,new C.dcS(v)]),new A.p1(["Leis do Dia","Resenha di\xe1ria do DOU \u2014 atos e normas publicados",B.aK,D.ccJ,u.b,new C.dcT(v)]),new A.p1(["Radar Legislativo","PLs em tramita\xe7\xe3o, vota\xe7\xe3o e san\xe7\xe3o",B.jj,D.cNs,u.c,new C.dcU(v)])]
u=y.p
x=A.a([D.e8K],u)
for(w=0;w<3;++w)B.c.v(x,A.a([B.z,v.bhS(t[w],w)],u))
return A.x(x,B.n,null,B.d,B.e,0,B.i)},
bhS(d,e){var x,w,v,u,t,s,r=null,q=d.a,p=q[0],o=q[1],n=q[2],m=q[3],l=q[4],k=q[5]
q=A.cy(0,0,300+e*50,0,0)
x=l?B.o.j(0.1):B.y
w=A.p(12)
v=l?B.o.j(0.4):B.a0
u=A.p(12)
t=A.p(8)
s=y.p
s=A.a([A.r(r,A.al(n,B.f,r,r,r,16),B.h,r,r,new A.u(r,r,r,t,r,new A.aY(B.aN,B.b2,B.Q,m,r,r),B.k),r,36,r,r,r,r,r,36),B.V,A.Z(A.x(A.a([A.d(p,r,r,r,r,r,E.Ar,r,r,r),B.aF,A.d(o,r,r,r,r,r,F.hB,r,r,r)],s),B.n,r,B.d,B.e,0,B.i),1)],s)
if(l)s.push(Q.OR)
return A.kC(new C.dcH(),A.aX(!1,B.H,!0,r,A.az(!1,u,!0,new A.C(B.bd,A.M(s,B.j,r,B.d,B.e,0,r,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,k,r,r,r,r,r,r,r),B.h,x,0,r,r,new A.bd(w,new A.as(v,1,B.D,-1)),r,r,B.S),B.d9,q,r,new A.aZ(0,1,y.t),y.i)},
bzx(){var x=this,w=null,v=y.p,u=A.a([D.eg5,B.z,D.e7m,B.z,x.aCr(C.eP5()),B.z,A.az(!1,w,!0,D.dfv,w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.dcM(x),w,w,w,w,w,w,w)],v)
if(x.r)B.c.v(u,A.a([B.M,x.aCr(C.eP4())],v))
return A.x(u,B.n,w,B.d,B.e,0,B.i)},
aCr(d){return A.nP(null,B.G,D.dOC,new C.dcK(this,d),d.length,null,null,B.cZ,!0)}}
var z=a.updateTypes(["a9<~>()","a9<~>({ativo!A,email!c,id:c?,preferencias!PL})"])
C.bwm.prototype={
$1(d){return J.a1(d)},
$S:24}
C.bwn.prototype={
$1(d){return d!==this.a},
$S:1}
C.dJF.prototype={
$1(d){var x=d.f
return x==="constituicao"||x==="codigo"},
$S:53}
C.dJE.prototype={
$1(d){var x=d.f
return x!=="constituicao"&&x!=="codigo"},
$S:53}
C.dcD.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v.a
w.f=v.b
x=w.y
x===$&&A.f()
x.sd1(0,v.c)
w.x=v.d},
$S:0}
C.dcE.prototype={
$0(){return this.a.d=!1},
$S:0}
C.dcN.prototype={
$0(){return this.a.e=!0},
$S:0}
C.dcO.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dcV.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.dcG.prototype={
$0(){var x=this.a
return x.l(new C.dcF(x))},
$S:0}
C.dcF.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
C.dcC.prototype={
$1(d){return this.a.l(new C.dcB())},
$S:3}
C.dcB.prototype={
$0(){},
$S:0}
C.dcS.prototype={
$0(){var x=this.a
return x.l(new C.dcR(x))},
$S:0}
C.dcR.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.bXU(!w.a)},
$S:0}
C.dcT.prototype={
$0(){var x=this.a
return x.l(new C.dcQ(x))},
$S:0}
C.dcQ.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.bXO(!w.b)},
$S:0}
C.dcU.prototype={
$0(){var x=this.a
return x.l(new C.dcP(x))},
$S:0}
C.dcP.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.bY0(!w.c)},
$S:0}
C.dcH.prototype={
$3(d,e,f){return new A.e7(new A.f4(e,y.P),!1,A.hl(f,new A.v(0,10*(1-e))),null)},
$S:314}
C.dcM.prototype={
$0(){var x=this.a
return x.l(new C.dcL(x))},
$S:0}
C.dcL.prototype={
$0(){var x=this.a
return x.r=!x.r},
$S:0}
C.dcK.prototype={
$2(d,e){var x=null,w=this.b[e],v=this.a,u=B.c.k(v.x.d,w.r),t=u?B.o.j(0.1):B.y,s=A.p(8),r=u?B.o.j(0.4):B.a0,q=A.p(8),p=y.p,o=A.a([],p)
if(u)B.c.v(o,A.a([D.bx4,B.aS],p))
o.push(new A.bO(1,B.al,A.d(w.e,x,1,B.w,x,x,A.ae(x,x,u?B.a5:B.a4,x,x,x,x,x,"PlusJakartaSans",x,x,12,x,x,B.p,x,1.3333333333333333,!0,x,x,x,x,x,x,x,x),x,x,x),x))
o=A.M(o,B.j,x,B.d,B.e,0,x,x)
return A.aX(!1,B.H,!0,x,A.az(!1,q,!0,new A.C(B.ho,A.x(A.a([o,B.aF,A.d(w.a,x,1,B.w,x,x,A.ae(x,x,(u?B.a5:B.a4).j(0.7),x,x,x,x,x,x,x,x,10,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),x,x,x)],p),B.n,x,B.am,B.e,0,B.i),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dcJ(v,w),x,x,x,x,x,x,x),B.h,t,0,x,x,new A.bd(s,new A.as(r,1,B.D,-1)),x,x,B.S)},
$S:70}
C.dcJ.prototype={
$0(){var x=this.a
return x.l(new C.dcI(x,this.b))},
$S:0}
C.dcI.prototype={
$0(){var x=this.a
return x.x=x.x.bU2(this.b.r)},
$S:0};(function installTearOffs(){var x=a.installStaticTearOff,w=a._instance_0u
x(C,"ePS",0,null,["$4$ativo$email$id$preferencias"],["aZ_"],1,0)
w(C.amK.prototype,"gbCd","QI",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Q,[C.PL,C.asd])
x(A.bY,[C.bwm,C.bwn,C.dJF,C.dJE,C.dcC,C.dcH])
w(C.KI,A.X)
w(C.amK,A.a7)
x(A.ck,[C.dcD,C.dcE,C.dcN,C.dcO,C.dcV,C.dcG,C.dcF,C.dcB,C.dcS,C.dcR,C.dcT,C.dcQ,C.dcU,C.dcP,C.dcM,C.dcL,C.dcJ,C.dcI])
w(C.dcK,A.cK)})()
A.bF(b.typeUniverse,JSON.parse('{"KI":{"X":[],"m":[]},"amK":{"a7":["KI"]}}'))
var y=(function rtii(){var x=A.K
return{P:x("f4<U>"),O:x("q<F>"),p:x("q<m>"),f:x("V<@,@>"),w:x("d5"),K:x("Q"),N:x("c"),t:x("aZ<U>"),W:x("z<c>"),X:x("R<br>"),q:x("fl"),i:x("U"),z:x("@"),k:x("asd?"),g:x("L<@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.e8h=new A.E("Newsletter Ativo",null,E.Ar,null,null,null,null,null,null,null,null)
D.e7H=new A.E("Receber e-mail di\xe1rio \xe0s 7h",null,F.hB,null,null,null,null,null,null,null,null)
D.c3S=x([D.e8h,D.e7H],y.p)
D.aX4=new A.ea(B.B,B.d,B.e,B.n,null,B.i,null,0,D.c3S,null)
D.b6v=new A.aO(1,B.P,D.aX4,null)
D.bqt=new A.a4(B.uR,20,B.o,null,null,null)
D.bvu=new A.a4(B.qY,20,B.f,null,null,null)
D.faq=new A.z("enviar",y.W)
D.bx0=new A.a4(M.yG,16,B.f,null,null,D.faq)
D.bx4=new A.a4(R.dp,12,B.o,null,null,null)
D.ccJ=x([B.aj,B.ei],y.O)
D.ci5=x([B.d7,B.fF],y.O)
D.cNs=x([B.cG,G.j8],y.O)
D.aAy=new A.bW(B.aR,null,null,N.SY,null)
D.ddZ=new A.C(L.a_x,D.aAy,null)
D.elA=new A.E("Ver Estatutos e Leis Especiais \u25b8",null,T.bi,null,null,null,null,null,null,null,null)
D.dfv=new A.C(B.y6,D.elA,null)
D.aqY=new C.PL(!0,!0,!0,B.t)
D.fcX=new A.z("salvando",y.W)
D.dO9=new A.aa(16,16,B.os,D.fcX)
D.dOC=new A.kA(2,8,8,1,52)
D.ebj=new A.E("Erro ao salvar prefer\xeancias",null,null,null,null,null,null,null,null,null,null)
D.dPC=new A.eg(D.ebj,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.e7m=new A.E("Selecione quais leis deseja receber alertas de altera\xe7\xe3o",null,F.hB,null,null,null,null,null,null,null,null)
D.e8K=new A.E("T\xf3picos do Newsletter",null,E.Ar,null,null,null,null,null,null,null,null)
D.e6k=new A.t(!0,B.a5,null,"PlusJakartaSans",null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecG=new A.E("E-mail de envio",null,D.e6k,null,null,null,null,null,null,null,null)
D.eg5=new A.E("Leis Monitoradas",null,E.Ar,null,null,null,null,null,null,null,null)})()};
(a=>{a["nM6kLM+7hG+vgYIuGDJnI38m2OA="]=a.current})($__dart_deferred_initializers__);