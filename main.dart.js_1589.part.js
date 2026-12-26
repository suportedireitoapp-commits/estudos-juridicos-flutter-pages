((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,E,C={
eJN(d){var x,w,v,u,t,s
if(!y.f.b(d))return D.asr
x=y.N
w=J.cL(d,x,y.z)
v=J.D(w.h(0,"noticias"),!0)
u=J.D(w.h(0,"leis_do_dia"),!0)
t=J.D(w.h(0,"radar_legislativo"),!0)
s=y.g.a(w.h(0,"leis_monitoradas"))
if(s==null)s=B.d5
x=J.bI(s,new C.bEd(),x)
x=A.I(x,x.$ti.i("at.E"))
return new C.QS(v,u,t,x)},
dN7(){var x=0,w=A.m(y.k),v,u,t,s,r,q,p
var $async$dN7=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:p=$.b5().b
p===$&&A.e()
u=p.gaO().e.a
t=u==null?null:u.r
if(t==null){v=null
x=1
break}x=3
return A.b(p.a3("newsletter_subscriptions").aB(0,"*").ab("user_id",t.a).ev(),$async$dN7)
case 3:s=e
if(s==null){v=null
x=1
break}p=J.S(s)
u=p.h(s,"id")
u=u==null?null:J.a0(u)
if(u==null)u=""
r=J.D(p.h(s,"ativo"),!0)
q=p.h(s,"email")
q=q==null?null:J.a0(q)
if(q==null)q=""
v=new C.awn(u,r,q,C.eJN(p.h(s,"preferencias")))
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$dN7,w)},
b5s(d,e,f,g){return C.eYk(d,e,f,g)},
eYk(d,e,f,g){var x=0,w=A.m(y.H),v,u,t,s,r
var $async$b5s=A.i(function(h,i){if(h===1)return A.j(i,w)
for(;;)switch(x){case 0:s=$.b5()
r=s.b
r===$&&A.e()
r=r.gaO().e.a
v=r==null?null:r.r
if(v==null)throw A.y(A.aX("sem usuario logado"))
u=A.a6(["user_id",v.a,"email",e,"ativo",d,"preferencias",g.aJ()],y.N,y.K)
t=s.b.a3("newsletter_subscriptions")
x=f!=null?2:4
break
case 2:x=5
return A.b(t.dt(0,u).ab("id",f),$async$b5s)
case 5:x=3
break
case 4:x=6
return A.b(t.eM(0,u),$async$b5s)
case 6:case 3:return A.k(null,w)}})
return A.l($async$b5s,w)},
f4a(){var x=y.X
x=A.I(new A.V(B.rx,new C.dYy(),x),x.i("L.E"))
return x},
f49(){var x=y.X
x=A.I(new A.V(B.rx,new C.dYx(),x),x.i("L.E"))
return x},
eNm(d,e){return new C.LJ(e,d,null)},
QS:function QS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bEd:function bEd(){},
bEe:function bEe(d){this.a=d},
awn:function awn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dYy:function dYy(){},
dYx:function dYx(){},
LJ:function LJ(d,e,f){this.c=d
this.f=e
this.a=f},
apY:function apY(d){var _=this
_.d=!0
_.r=_.f=_.e=!1
_.w=null
_.x=d
_.y=$
_.c=_.a=null},
dpU:function dpU(d,e){this.a=d
this.b=e},
dpV:function dpV(d){this.a=d},
dq3:function dq3(d){this.a=d},
dq4:function dq4(d){this.a=d},
dqb:function dqb(d){this.a=d},
dpX:function dpX(d){this.a=d},
dpW:function dpW(d){this.a=d},
dpT:function dpT(d){this.a=d},
dpS:function dpS(){},
dq8:function dq8(d){this.a=d},
dq7:function dq7(d){this.a=d},
dq9:function dq9(d){this.a=d},
dq6:function dq6(d){this.a=d},
dqa:function dqa(d){this.a=d},
dq5:function dq5(d){this.a=d},
dpY:function dpY(){},
dq2:function dq2(d){this.a=d},
dq1:function dq1(d){this.a=d},
dq0:function dq0(d,e){this.a=d
this.b=e},
dq_:function dq_(d,e){this.a=d
this.b=e},
dpZ:function dpZ(d,e){this.a=d
this.b=e}},D,K,L,M,N,O,P,Q,R,S,T,U,F,V
J=c[1]
A=c[0]
B=c[2]
G=c[912]
H=c[673]
I=c[377]
E=c[934]
C=a.updateHolder(c[54],C)
D=c[931]
K=c[384]
L=c[359]
M=c[932]
N=c[704]
O=c[195]
P=c[933]
Q=c[111]
R=c[860]
S=c[161]
T=c[636]
U=c[325]
F=c[348]
V=c[258]
C.QS.prototype={
aJ(){var x=this
return A.a6(["noticias",x.a,"leis_do_dia",x.b,"radar_legislativo",x.c,"leis_monitoradas",x.d],y.N,y.z)},
a7Q(d,e,f,g){var x=this,w=f==null?x.a:f,v=d==null?x.b:d,u=g==null?x.c:g
return new C.QS(w,v,u,e==null?x.d:e)},
c2V(d){return this.a7Q(null,d,null,null)},
c36(d){return this.a7Q(null,null,null,d)},
c2U(d){return this.a7Q(d,null,null,null)},
c3_(d){return this.a7Q(null,null,d,null)},
c_5(d){var x,w=this.d
if(B.c.k(w,d)){x=A.a2(w).i("V<1>")
w=A.I(new A.V(w,new C.bEe(d),x),x.i("L.E"))}else{w=A.I(w,y.N)
w.push(d)}return this.c2V(w)}}
C.awn.prototype={}
C.LJ.prototype={
J(){return new C.apY(D.asr)}}
C.apY.prototype={
a1(){var x,w,v=this
v.a7()
x=v.a.f
x=$.b5().b
x===$&&A.e()
x=x.gaO().e.a
x=x==null?null:x.r
x=x==null?null:x.z
if(x==null)x=""
w=$.aA()
v.y!==$&&A.bQ()
v.y=new A.cq(new A.eu(x,B.dE,B.cu),w)
v.RR()},
m(){var x=this.y
x===$&&A.e()
x.a4$=$.aA()
x.Y$=0
this.Z()},
RR(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p
var $async$RR=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
s.a.toString
x=7
return A.b(C.dN7(),$async$RR)
case 7:r=e
if(s.c==null){x=1
break}if(r!=null)s.l(new C.dpU(s,r))
u=2
x=6
break
case 4:u=3
p=t.pop()
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.dpV(s))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$RR,w)},
RS(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$RS=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.dq3(s))
u=4
s.a.toString
r=s.w
q=s.y
q===$&&A.e()
q=q.a.a
x=7
return A.b(C.f4X().$4$ativo$email$id$preferencias(s.f,q,r,s.x),$async$RS)
case 7:r=s.c
if(r==null){x=1
break}r=r.a0(y.q).f
r.aQ(A.cZ(null,null,null,null,null,B.t,null,A.d(s.f?"Newsletter ativado!":"Newsletter desativado",null,null,null,null,null,null,null,null,null),null,B.ab,null,null,null,null,null,null,null,null,null,null))
x=s.w==null?8:9
break
case 8:x=10
return A.b(s.RR(),$async$RS)
case 10:case 9:u=2
x=6
break
case 4:u=3
o=t.pop()
r=s.c
if(r!=null)r.a0(y.q).f.aQ(D.dYG)
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.dq4(s))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$RS,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=y.w,e=A.ad(d,B.X,f).w.a.a
h.a.toString
x=A.v(g,D.buB,B.h,g,g,new A.t(B.o.j(0.15),g,g,g,g,g,B.af),g,40,g,g,g,g,g,40)
if(h.d)f=D.dmi
else{w=e>=1024
if(w)v=32
else v=e>=640?24:16
if(w)u=32
else u=e>=640?24:16
w=w?768:576
t=h.bmi()
s=h.blb()
r=h.bVZ()
q=h.bEx()
if(!h.e){p=h.y
p===$&&A.e()
o=p.a.a.length!==0}else o=!1
p=o?1:0.5
n=A.r(12)
m=A.r(12)
l=o?h.gbHq():g
k=h.c
k.toString
f=A.ad(k,B.ak,f).w.ax?B.Z:B.k4
k=h.e
j=k?D.dXc:D.bB4
i=y.p
u=A.bu(!0,g,A.a([A.aP(new A.b6(new A.aE(0,w,0,1/0),A.x(A.a([t,B.bp,s,B.bp,r,B.bp,q,B.bp,A.qR(A.b3(!1,B.H,!0,n,A.aG(!1,m,!0,new A.B(B.p9,A.F(A.a([new A.fb(j,f,g,B.ac,B.ac,A.oH(),A.hW(),g),B.N,A.d(k?"Salvando...":"Salvar Prefer\xeancias",g,g,g,g,g,M.B0,g,g,g)],i),B.i,g,B.aq,B.e,0,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,l,g,g,g,g,g,g,g),B.h,B.o,0,g,g,g,g,g,B.T),B.ce,B.k4,p)],i),B.n,g,B.d,B.e,0,B.j),g),g,g,g)],i),g,g,new A.P(v,24,u,112),g,g,B.B,!1)
f=u}return A.bD(g,B.L,A.x(A.a([new O.Oh("Newsletter Di\xe1rio","Receba um resumo jur\xeddico no seu e-mail todo dia",new C.dqb(d),x,g,g),A.a1(f,1)],y.p),B.i,g,B.d,B.e,0,B.j),g,g,g)},
bmi(){var x,w,v,u,t,s,r,q=null,p=this.f,o=A.r(12),n=A.ai(B.a1,1),m=A.a([B.o,B.o.j(0.8)],y.O)
m=A.v(q,D.bzw,B.h,q,q,new A.t(q,q,q,A.r(12),q,new A.aZ(B.aI,B.b2,B.O,m,q,q),B.l),q,40,q,q,q,q,q,40)
x=this.f
w=A.r(999)
v=x?B.o:B.b4
u=A.r(999)
t=x?B.aE:B.a2
s=x?0:4
r=x?4:0
return new S.E0(Q.eg3(p,A.v(q,A.F(A.a([m,B.U,D.bak,A.b4(q,!0,q,A.aG(!1,w,!0,A.i2(q,V.b8J(t,new A.B(new A.P(s,0,r,0),A.v(q,q,B.h,q,q,P.BS,q,20,q,q,q,q,q,20),q),B.ac,B.H),B.h,q,B.ac,new A.t(v,q,q,u,q,q,B.l),B.H,q,28,q,q,q,q,48),q,!0,q,q,q,q,q,q,q,q,q,q,q,new C.dpX(this),q,q,q,q,q,q,q),!1,q,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,q,"Newsletter Ativo",q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,x,q,q,B.S,q)],y.p),B.i,q,B.d,B.e,0,q),B.h,q,q,new A.t(B.y,q,n,o,q,q,B.l),q,q,q,q,B.ad,q,q,q),12),q)},
blb(){var x=null,w=this.y
w===$&&A.e()
return A.x(A.a([D.em1,B.M,A.d5(x,B.u,!1,x,!0,B.t,x,A.d7(),w,x,x,x,x,x,2,A.en(x,new A.cb(4,A.r(12),B.bk),x,T.jw,x,x,x,x,!0,new A.cb(4,A.r(12),B.bk),x,x,x,x,x,B.y,!0,x,x,x,x,new A.cb(4,A.r(12),B.qo),x,x,x,x,x,x,x,x,I.hM,"seu@email.com",x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),B.E,!0,x,x,!0,x,!1,x,B.aT,x,x,x,x,x,B.AD,x,x,x,1,x,x,!1,"\u2022",x,new C.dpT(this),x,x,x,!1,x,x,!1,x,!0,x,B.ao,x,x,x,x,x,x,x,x,x,x,x,H.mW,!0,B.ag,x,B.b0,x,x,x,x)],y.p),B.n,x,B.d,B.e,0,B.j)},
bVZ(){var x,w,v=this,u=v.x,t=[new A.py(["Not\xedcias Jur\xeddicas","Principais not\xedcias da C\xe2mara e portais jur\xeddicos",B.eh,D.cpD,u.a,new C.dq8(v)]),new A.py(["Leis do Dia","Resenha di\xe1ria do DOU \u2014 atos e normas publicados",B.aU,D.ck8,u.b,new C.dq9(v)]),new A.py(["Radar Legislativo","PLs em tramita\xe7\xe3o, vota\xe7\xe3o e san\xe7\xe3o",B.jE,D.cW_,u.c,new C.dqa(v)])]
u=y.p
x=A.a([D.ei7],u)
for(w=0;w<3;++w)B.c.v(x,A.a([B.z,v.bmD(t[w],w)],u))
return A.x(x,B.n,null,B.d,B.e,0,B.j)},
bmD(d,e){var x,w,v,u,t,s,r=null,q=d.a,p=q[0],o=q[1],n=q[2],m=q[3],l=q[4],k=q[5]
q=A.cI(0,0,300+e*50,0,0)
x=l?B.o.j(0.1):B.y
w=A.r(12)
v=l?B.o.j(0.4):B.a1
u=A.r(12)
t=A.r(8)
s=y.p
s=A.a([A.v(r,A.am(n,B.f,r,r,r,16),B.h,r,r,new A.t(r,r,r,t,r,new A.aZ(B.aI,B.b2,B.O,m,r,r),B.l),r,36,r,r,r,r,r,36),B.U,A.a1(A.x(A.a([A.d(p,r,r,r,r,r,E.AH,r,r,r),B.aO,A.d(o,r,r,r,r,r,F.hm,r,r,r)],s),B.n,r,B.d,B.e,0,B.j),1)],s)
if(l)s.push(R.Ps)
return A.fp(new C.dpY(),A.b3(!1,B.H,!0,r,A.aG(!1,u,!0,new A.B(B.bb,A.F(s,B.i,r,B.d,B.e,0,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,k,r,r,r,r,r,r,r),B.h,x,0,r,r,new A.bl(w,new A.av(v,1,B.D,-1)),r,r,B.T),B.ce,q,r,r,new A.aL(0,1,y.t),y.i)},
bEx(){var x=this,w=null,v=y.p,u=A.a([D.epp,B.z,D.egJ,B.z,x.aEY(C.f4a()),B.z,A.aG(!1,w,!0,D.dnT,w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.dq2(x),w,w,w,w,w,w,w)],v)
if(x.r)B.c.v(u,A.a([B.M,x.aEY(C.f49())],v))
return A.x(u,B.n,w,B.d,B.e,0,B.j)},
aEY(d){return A.og(null,B.E,D.dXH,new C.dq0(this,d),d.length,null,null,B.d6,!0)}}
var z=a.updateTypes(["aa<~>()","aa<~>({ativo!C,email!c,id:c?,preferencias!QS})"])
C.bEd.prototype={
$1(d){return J.a0(d)},
$S:25}
C.bEe.prototype={
$1(d){return d!==this.a},
$S:1}
C.dYy.prototype={
$1(d){var x=d.f
return x==="constituicao"||x==="codigo"},
$S:58}
C.dYx.prototype={
$1(d){var x=d.f
return x!=="constituicao"&&x!=="codigo"},
$S:58}
C.dpU.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v.a
w.f=v.b
x=w.y
x===$&&A.e()
x.sd8(0,v.c)
w.x=v.d},
$S:0}
C.dpV.prototype={
$0(){return this.a.d=!1},
$S:0}
C.dq3.prototype={
$0(){return this.a.e=!0},
$S:0}
C.dq4.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dqb.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.dpX.prototype={
$0(){var x=this.a
return x.l(new C.dpW(x))},
$S:0}
C.dpW.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
C.dpT.prototype={
$1(d){return this.a.l(new C.dpS())},
$S:2}
C.dpS.prototype={
$0(){},
$S:0}
C.dq8.prototype={
$0(){var x=this.a
return x.l(new C.dq7(x))},
$S:0}
C.dq7.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.c3_(!w.a)},
$S:0}
C.dq9.prototype={
$0(){var x=this.a
return x.l(new C.dq6(x))},
$S:0}
C.dq6.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.c2U(!w.b)},
$S:0}
C.dqa.prototype={
$0(){var x=this.a
return x.l(new C.dq5(x))},
$S:0}
C.dq5.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.c36(!w.c)},
$S:0}
C.dpY.prototype={
$3(d,e,f){return new A.dK(new A.fl(e,y.P),!1,A.f_(f,new A.q(0,10*(1-e))),null)},
$S:347}
C.dq2.prototype={
$0(){var x=this.a
return x.l(new C.dq1(x))},
$S:0}
C.dq1.prototype={
$0(){var x=this.a
return x.r=!x.r},
$S:0}
C.dq0.prototype={
$2(d,e){var x=null,w=this.b[e],v=this.a,u=B.c.k(v.x.d,w.r),t=u?B.o.j(0.1):B.y,s=A.r(8),r=u?B.o.j(0.4):B.a1,q=A.r(8),p=y.p,o=A.a([],p)
if(u)B.c.v(o,A.a([D.bB8,B.b_],p))
o.push(new A.bR(1,B.ap,A.d(w.e,x,1,B.x,x,x,A.ae(x,x,u?B.a5:B.a6,x,x,x,x,x,"PlusJakartaSans",x,x,12,x,x,B.q,x,1.3333333333333333,!0,x,x,x,x,x,x,x,x),x,x,x),x))
o=A.F(o,B.i,x,B.d,B.e,0,x)
return A.b3(!1,B.H,!0,x,A.aG(!1,q,!0,new A.B(B.hd,A.x(A.a([o,B.aO,A.d(w.a,x,1,B.x,x,x,A.ae(x,x,(u?B.a5:B.a6).j(0.7),x,x,x,x,x,x,x,x,10,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),x,x,x)],p),B.n,x,B.aq,B.e,0,B.j),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dq_(v,w),x,x,x,x,x,x,x),B.h,t,0,x,x,new A.bl(s,new A.av(r,1,B.D,-1)),x,x,B.T)},
$S:76}
C.dq_.prototype={
$0(){var x=this.a
return x.l(new C.dpZ(x,this.b))},
$S:0}
C.dpZ.prototype={
$0(){var x=this.a
return x.x=x.x.c_5(this.b.r)},
$S:0};(function installTearOffs(){var x=a.installStaticTearOff,w=a._instance_0u
x(C,"f4X",0,null,["$4$ativo$email$id$preferencias"],["b5s"],1,0)
w(C.apY.prototype,"gbHq","RS",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.T,[C.QS,C.awn])
x(A.bA,[C.bEd,C.bEe,C.dYy,C.dYx,C.dpT,C.dpY])
w(C.LJ,A.Q)
w(C.apY,A.Z)
x(A.c7,[C.dpU,C.dpV,C.dq3,C.dq4,C.dqb,C.dpX,C.dpW,C.dpS,C.dq8,C.dq7,C.dq9,C.dq6,C.dqa,C.dq5,C.dq2,C.dq1,C.dq_,C.dpZ])
w(C.dq0,A.co)})()
A.bm(b.typeUniverse,JSON.parse('{"LJ":{"Q":[],"h":[]},"apY":{"Z":["LJ"]}}'))
var y=(function rtii(){var x=A.G
return{P:x("fl<M>"),O:x("o<E>"),p:x("o<h>"),f:x("X<@,@>"),w:x("dc"),K:x("T"),N:x("c"),t:x("aL<M>"),W:x("z<c>"),X:x("V<bx>"),q:x("fC"),i:x("M"),z:x("@"),k:x("awn?"),g:x("O<@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ehF=new A.H("Newsletter Ativo",null,E.AH,null,null,null,null,null,null,null,null)
D.eh5=new A.H("Receber e-mail di\xe1rio \xe0s 7h",null,F.hm,null,null,null,null,null,null,null,null)
D.cb1=x([D.ehF,D.eh5],y.p)
D.b_p=new A.ee(B.B,B.d,B.e,B.n,null,B.j,null,0,D.cb1,null)
D.bak=new A.aQ(1,B.P,D.b_p,null)
D.buB=new A.a7(B.v_,20,B.o,null,null,null)
D.bzw=new A.a7(B.re,20,B.f,null,null,null)
D.fkd=new A.z("enviar",y.W)
D.bB4=new A.a7(L.EI,16,B.f,null,null,D.fkd)
D.bB8=new A.a7(B.dI,12,B.o,null,null,null)
D.ck8=x([B.an,B.fu],y.O)
D.cpD=x([B.df,B.ft],y.O)
D.cW_=x([B.cF,G.jl],y.O)
D.aC9=new A.bK(B.aQ,null,null,N.TR,null)
D.dmi=new A.B(K.a0T,D.aC9,null)
D.euX=new A.H("Ver Estatutos e Leis Especiais \u25b8",null,U.bg,null,null,null,null,null,null,null,null)
D.dnT=new A.B(B.yj,D.euX,null)
D.asr=new C.QS(!0,!0,!0,B.u)
D.fmM=new A.z("salvando",y.W)
D.dXc=new A.a9(16,16,B.oJ,D.fmM)
D.dXH=new A.kT(2,8,8,1,52)
D.ekE=new A.H("Erro ao salvar prefer\xeancias",null,null,null,null,null,null,null,null,null,null)
D.dYG=new A.et(D.ekE,null,null,null,null,null,null,null,null,null,null,null,null,B.ab,!1,null,null,null,B.t,null)
D.egJ=new A.H("Selecione quais leis deseja receber alertas de altera\xe7\xe3o",null,F.hm,null,null,null,null,null,null,null,null)
D.ei7=new A.H("T\xf3picos do Newsletter",null,E.AH,null,null,null,null,null,null,null,null)
D.efE=new A.u(!0,B.a5,null,"PlusJakartaSans",null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.em1=new A.H("E-mail de envio",null,D.efE,null,null,null,null,null,null,null,null)
D.epp=new A.H("Leis Monitoradas",null,E.AH,null,null,null,null,null,null,null,null)})()};
(a=>{a["vOGi9urXSTZJcQtyvql0zisfZd8="]=a.current})($__dart_deferred_initializers__);