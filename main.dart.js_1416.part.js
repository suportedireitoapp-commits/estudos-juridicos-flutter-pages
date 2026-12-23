((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,C={
ed6(d){var x,w,v,u,t,s
if(!y.f.b(d))return D.apa
x=y.N
w=J.cY(d,x,y.z)
v=J.z(w.h(0,"noticias"),!0)
u=J.z(w.h(0,"leis_do_dia"),!0)
t=J.z(w.h(0,"radar_legislativo"),!0)
s=y.g.a(w.h(0,"leis_monitoradas"))
if(s==null)s=B.dy
x=J.bC(s,new C.brV(),x)
x=A.G(x,x.$ti.i("as.E"))
return new C.Ol(v,u,t,x)},
djW(){var x=0,w=A.l(y.k),v,u,t,s,r,q,p
var $async$djW=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:p=$.bb().b
p===$&&A.f()
u=p.gaL().e.a
t=u==null?null:u.r
if(t==null){v=null
x=1
break}x=3
return A.b(p.a1("newsletter_subscriptions").aI(0,"*").ac("user_id",t.a).f9(),$async$djW)
case 3:s=e
if(s==null){v=null
x=1
break}p=J.R(s)
u=p.h(s,"id")
u=u==null?null:J.a7(u)
if(u==null)u=""
r=J.z(p.h(s,"ativo"),!0)
q=p.h(s,"email")
q=q==null?null:J.a7(q)
if(q==null)q=""
v=new C.aq8(u,r,q,C.ed6(p.h(s,"preferencias")))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$djW,w)},
aVQ(d,e,f,g){return C.era(d,e,f,g)},
era(d,e,f,g){var x=0,w=A.l(y.H),v,u,t,s,r
var $async$aVQ=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:s=$.bb()
r=s.b
r===$&&A.f()
r=r.gaL().e.a
v=r==null?null:r.r
if(v==null)throw A.y(A.aT("sem usuario logado"))
u=A.a4(["user_id",v.a,"email",e,"ativo",d,"preferencias",g.aC()],y.N,y.K)
t=s.b.a1("newsletter_subscriptions")
x=f!=null?2:4
break
case 2:x=5
return A.b(t.di(0,u).ac("id",f),$async$aVQ)
case 5:x=3
break
case 4:x=6
return A.b(t.ez(0,u),$async$aVQ)
case 6:case 3:return A.j(null,w)}})
return A.k($async$aVQ,w)},
exi(){var x=y.X
x=A.G(new A.Y(B.oX,new C.duj(),x),x.i("M.E"))
return x},
exh(){var x=y.X
x=A.G(new A.Y(B.oX,new C.dui(),x),x.i("M.E"))
return x},
egD(d,e){return new C.Jf(e,d,null)},
Ol:function Ol(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
brV:function brV(){},
brW:function brW(d){this.a=d},
aq8:function aq8(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
duj:function duj(){},
dui:function dui(){},
Jf:function Jf(d,e,f){this.c=d
this.f=e
this.a=f},
akF:function akF(d){var _=this
_.d=!0
_.r=_.f=_.e=!1
_.w=null
_.x=d
_.y=$
_.c=_.a=null},
d_Y:function d_Y(d,e){this.a=d
this.b=e},
d_Z:function d_Z(d){this.a=d},
d07:function d07(d){this.a=d},
d08:function d08(d){this.a=d},
d0f:function d0f(d){this.a=d},
d00:function d00(d){this.a=d},
d0_:function d0_(d){this.a=d},
d_X:function d_X(d){this.a=d},
d_W:function d_W(){},
d0c:function d0c(d){this.a=d},
d0b:function d0b(d){this.a=d},
d0d:function d0d(d){this.a=d},
d0a:function d0a(d){this.a=d},
d0e:function d0e(d){this.a=d},
d09:function d09(d){this.a=d},
d01:function d01(){},
d06:function d06(d){this.a=d},
d05:function d05(d){this.a=d},
d04:function d04(d,e){this.a=d
this.b=e},
d03:function d03(d,e){this.a=d
this.b=e},
d02:function d02(d,e){this.a=d
this.b=e}},D,I,K,L,M,N,O,P,Q,E,F,R,S,T,U
J=c[1]
A=c[0]
B=c[2]
G=c[791]
H=c[575]
C=a.updateHolder(c[50],C)
D=c[813]
I=c[319]
K=c[128]
L=c[161]
M=c[737]
N=c[549]
O=c[521]
P=c[524]
Q=c[259]
E=c[815]
F=c[285]
R=c[308]
S=c[295]
T=c[814]
U=c[547]
C.Ol.prototype={
aC(){var x=this
return A.a4(["noticias",x.a,"leis_do_dia",x.b,"radar_legislativo",x.c,"leis_monitoradas",x.d],y.N,y.z)},
a4p(d,e,f,g){var x=this,w=f==null?x.a:f,v=d==null?x.b:d,u=g==null?x.c:g
return new C.Ol(w,v,u,e==null?x.d:e)},
bSX(d){return this.a4p(null,d,null,null)},
bT8(d){return this.a4p(null,null,null,d)},
bSW(d){return this.a4p(d,null,null,null)},
bT1(d){return this.a4p(null,null,d,null)},
bPl(d){var x,w=this.d
if(B.c.k(w,d)){x=A.a0(w).i("Y<1>")
w=A.G(new A.Y(w,new C.brW(d),x),x.i("M.E"))}else{w=A.G(w,y.N)
w.push(d)}return this.bSX(w)}}
C.aq8.prototype={}
C.Jf.prototype={
M(){return new C.akF(D.apa)}}
C.akF.prototype={
a0(){var x,w,v=this
v.a6()
x=v.a.f
x=$.bb().b
x===$&&A.f()
x=x.gaL().e.a
x=x==null?null:x.r
x=x==null?null:x.z
if(x==null)x=""
w=$.aF()
v.y!==$&&A.bX()
v.y=new A.cR(new A.en(x,B.dJ,B.cs),w)
v.PU()},
p(){var x=this.y
x===$&&A.f()
x.a5$=$.aF()
x.a_$=0
this.a7()},
PU(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p
var $async$PU=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
s.a.toString
x=7
return A.b(C.djW(),$async$PU)
case 7:r=e
if(s.c==null){x=1
break}if(r!=null)s.l(new C.d_Y(s,r))
u=2
x=6
break
case 4:u=3
p=t.pop()
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.d_Z(s))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$PU,w)},
PV(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$PV=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.d07(s))
u=4
s.a.toString
r=s.w
q=s.y
q===$&&A.f()
q=q.a.a
x=7
return A.b(C.ey1().$4$ativo$email$id$preferencias(s.f,q,r,s.x),$async$PV)
case 7:r=s.c
if(r==null){x=1
break}r=r.X(y.q).f
r.ap(A.c6(null,null,null,null,null,B.r,null,A.d(s.f?"Newsletter ativado!":"Newsletter desativado",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=s.w==null?8:9
break
case 8:x=10
return A.b(s.PU(),$async$PV)
case 10:case 9:u=2
x=6
break
case 4:u=3
o=t.pop()
r=s.c
if(r!=null)r.X(y.q).f.ap(D.dKW)
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.d08(s))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$PV,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=y.w,e=A.af(d,B.Z,f).w.a.a
h.a.toString
x=A.q(g,D.boL,B.h,g,g,new A.u(B.o.j(0.15),g,g,g,g,g,B.ad),g,40,g,g,g,g,g,40)
if(h.d)f=D.dar
else{w=e>=1024
if(w)v=32
else v=e>=640?24:16
if(w)u=32
else u=e>=640?24:16
w=w?768:576
t=h.bec()
s=h.bde()
r=h.bLB()
q=h.bvD()
if(!h.e){p=h.y
p===$&&A.f()
o=p.a.a.length!==0}else o=!1
p=o?1:0.5
n=A.p(12)
m=A.p(12)
l=o?h.gbyg():g
k=h.c
k.toString
f=A.af(k,B.aV,f).w.ax?B.a5:B.kK
k=h.e
j=k?D.dJA:D.bv1
i=y.p
u=A.bv(!0,g,A.a([A.aZ(new A.bd(new A.aB(0,w,0,1/0),A.w(A.a([t,B.bm,s,B.bm,r,B.bm,q,B.bm,A.wx(A.aR(!1,B.D,!0,n,A.au(!1,m,!0,new A.B(B.oy,A.K(A.a([new A.hQ(j,f,g,B.aJ,B.aJ,A.Bo(),A.k_(),g),B.Q,A.d(k?"Salvando...":"Salvar Prefer\xeancias",g,g,g,g,g,T.atW,g,g,g)],i),B.j,g,B.ak,B.e,0,g,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,l,g,g,g,g,g,g,g),B.h,B.o,0,g,g,g,g,g,B.O),B.dF,B.kK,p)],i),B.n,g,B.d,B.e,0,B.i),g),g,g,g)],i),g,g,new A.O(v,24,u,112),g,g,B.C,!1)
f=u}return A.bP(g,B.R,A.w(A.a([new L.LO("Newsletter Di\xe1rio","Receba um resumo jur\xeddico no seu e-mail todo dia",new C.d0f(d),x,g,g),A.Z(f,1)],y.p),B.j,g,B.d,B.e,0,B.i),g,g,g)},
bec(){var x,w,v,u,t,s,r,q=null,p=A.p(12),o=A.ab(B.a2,1),n=A.a([B.o,B.o.j(0.8)],y.O)
n=A.q(q,D.bty,B.h,q,q,new A.u(q,q,q,A.p(12),q,new A.b1(B.aX,B.ba,B.T,n,q,q),B.k),q,40,q,q,q,q,q,40)
x=this.f
w=A.p(999)
v=x?B.o:B.aH
u=A.p(999)
t=x?B.aP:B.ac
s=x?0:4
r=x?4:0
return A.q(q,A.K(A.a([n,B.S,D.b5K,A.bB(q,!0,q,A.au(!1,w,!0,A.j_(q,K.dzC(t,new A.B(new A.O(s,0,r,0),A.q(q,q,B.h,q,q,O.wJ,q,20,q,q,q,q,q,20),q),B.aJ,B.D),q,B.aJ,new A.u(v,q,q,u,q,q,B.k),B.D,q,28,q,q,q,q,48),q,!0,q,q,q,q,q,q,q,q,q,q,q,new C.d00(this),q,q,q,q,q,q,q),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,"Newsletter Ativo",q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,x,q,q,B.aa,q)],y.p),B.j,q,B.d,B.e,0,q,q),B.h,q,q,new A.u(B.w,q,o,p,q,q,B.k),q,q,q,q,B.ae,q,q,q)},
bde(){var x=null,w=this.y
w===$&&A.f()
return A.w(A.a([D.e96,B.N,A.cU(x,B.u,!1,x,!0,B.r,x,A.cX(),w,x,x,x,x,x,2,A.ef(x,new A.cd(4,A.p(12),B.bh),x,P.iM,x,x,x,x,!0,new A.cd(4,A.p(12),B.bh),x,x,x,x,x,B.w,!0,x,x,x,x,new A.cd(4,A.p(12),B.mP),x,x,x,x,x,x,x,x,R.ha,"seu@email.com",x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),B.E,!0,x,x,!0,x,!1,x,B.aL,x,x,x,x,x,B.zV,x,x,x,1,x,x,!1,"\u2022",x,new C.d_X(this),x,x,x,!1,x,x,!1,x,!0,x,B.aq,x,x,x,x,x,x,x,x,x,x,x,U.pw,!0,B.ah,x,B.aU,x,x,x,x)],y.p),B.n,x,B.d,B.e,0,B.i)},
bLB(){var x,w,v=this,u=v.x,t=[new A.kC(["Not\xedcias Jur\xeddicas","Principais not\xedcias da C\xe2mara e portais jur\xeddicos",B.f_,D.cfQ,u.a,new C.d0c(v)]),new A.kC(["Leis do Dia","Resenha di\xe1ria do DOU \u2014 atos e normas publicados",B.b6,D.cat,u.b,new C.d0d(v)]),new A.kC(["Radar Legislativo","PLs em tramita\xe7\xe3o, vota\xe7\xe3o e san\xe7\xe3o",B.m6,D.cKQ,u.c,new C.d0e(v)])]
u=y.p
x=A.a([D.ed9],u)
for(w=0;w<3;++w)B.c.v(x,A.a([B.y,v.bew(t[w],w)],u))
return A.w(x,B.n,null,B.d,B.e,0,B.i)},
bew(d,e){var x,w,v,u,t,s,r=null,q=d.a,p=q[0],o=q[1],n=q[2],m=q[3],l=q[4],k=q[5]
q=A.cJ(0,0,300+e*50,0,0)
x=l?B.o.j(0.1):B.w
w=A.p(12)
v=l?B.o.j(0.4):B.a2
u=A.p(12)
t=A.p(8)
s=y.p
s=A.a([A.q(r,A.al(n,B.f,r,r,r,16),B.h,r,r,new A.u(r,r,r,t,r,new A.b1(B.aX,B.ba,B.T,m,r,r),B.k),r,36,r,r,r,r,r,36),B.S,A.Z(A.w(A.a([A.d(p,r,r,r,r,r,E.A5,r,r,r),B.aK,A.d(o,r,r,r,r,r,F.fm,r,r,r)],s),B.n,r,B.d,B.e,0,B.i),1)],s)
if(l)s.push(M.Nm)
return A.n3(new C.d01(),A.aR(!1,B.D,!0,r,A.au(!1,u,!0,new A.B(B.bc,A.K(s,B.j,r,B.d,B.e,0,r,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,k,r,r,r,r,r,r,r),B.h,x,0,r,r,new A.bh(w,new A.ar(v,1,B.A,-1)),r,r,B.O),B.dF,q,r,new A.b2(0,1,y.t),y.i)},
bvD(){var x=this,w=null,v=y.p,u=A.a([D.ejg,B.y,D.e3W,B.y,x.aAr(C.exi()),B.y,A.au(!1,w,!0,D.dbX,w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.d06(x),w,w,w,w,w,w,w)],v)
if(x.r)B.c.v(u,A.a([B.N,x.aAr(C.exh())],v))
return A.w(u,B.n,w,B.d,B.e,0,B.i)},
aAr(d){return A.oW(null,B.E,D.dK2,new C.d04(this,d),d.length,null,null,B.cX,!0)}}
var z=a.updateTypes(["a9<~>()","a9<~>({ativo!A,email!c,id:c?,preferencias!Ol})"])
C.brV.prototype={
$1(d){return J.a7(d)},
$S:23}
C.brW.prototype={
$1(d){return d!==this.a},
$S:1}
C.duj.prototype={
$1(d){var x=d.f
return x==="constituicao"||x==="codigo"},
$S:68}
C.dui.prototype={
$1(d){var x=d.f
return x!=="constituicao"&&x!=="codigo"},
$S:68}
C.d_Y.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v.a
w.f=v.b
x=w.y
x===$&&A.f()
x.scZ(0,v.c)
w.x=v.d},
$S:0}
C.d_Z.prototype={
$0(){return this.a.d=!1},
$S:0}
C.d07.prototype={
$0(){return this.a.e=!0},
$S:0}
C.d08.prototype={
$0(){return this.a.e=!1},
$S:0}
C.d0f.prototype={
$0(){return A.hi(this.a)},
$S:0}
C.d00.prototype={
$0(){var x=this.a
return x.l(new C.d0_(x))},
$S:0}
C.d0_.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
C.d_X.prototype={
$1(d){return this.a.l(new C.d_W())},
$S:2}
C.d_W.prototype={
$0(){},
$S:0}
C.d0c.prototype={
$0(){var x=this.a
return x.l(new C.d0b(x))},
$S:0}
C.d0b.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.bT1(!w.a)},
$S:0}
C.d0d.prototype={
$0(){var x=this.a
return x.l(new C.d0a(x))},
$S:0}
C.d0a.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.bSW(!w.b)},
$S:0}
C.d0e.prototype={
$0(){var x=this.a
return x.l(new C.d09(x))},
$S:0}
C.d09.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.bT8(!w.c)},
$S:0}
C.d01.prototype={
$3(d,e,f){return new A.ei(new A.fx(e,y.P),!1,A.hN(f,new A.v(0,10*(1-e))),null)},
$S:301}
C.d06.prototype={
$0(){var x=this.a
return x.l(new C.d05(x))},
$S:0}
C.d05.prototype={
$0(){var x=this.a
return x.r=!x.r},
$S:0}
C.d04.prototype={
$2(d,e){var x=null,w=this.b[e],v=this.a,u=B.c.k(v.x.d,w.r),t=u?B.o.j(0.1):B.w,s=A.p(8),r=u?B.o.j(0.4):B.a2,q=A.p(8),p=y.p,o=A.a([],p)
if(u)B.c.v(o,A.a([D.bv5,B.aQ],p))
o.push(new A.bQ(1,B.am,A.d(w.e,x,1,B.v,x,x,A.ad(x,x,u?B.a7:B.a8,x,x,x,x,x,"PlusJakartaSans",x,x,12,x,x,B.F,x,1.3333333333333333,!0,x,x,x,x,x,x,x,x),x,x,x),x))
o=A.K(o,B.j,x,B.d,B.e,0,x,x)
return A.aR(!1,B.D,!0,x,A.au(!1,q,!0,new A.B(B.eU,A.w(A.a([o,B.aK,A.d(w.a,x,1,B.v,x,x,A.ad(x,x,(u?B.a7:B.a8).j(0.7),x,x,x,x,x,x,x,x,10,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),x,x,x)],p),B.n,x,B.ak,B.e,0,B.i),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.d03(v,w),x,x,x,x,x,x,x),B.h,t,0,x,x,new A.bh(s,new A.ar(r,1,B.A,-1)),x,x,B.O)},
$S:63}
C.d03.prototype={
$0(){var x=this.a
return x.l(new C.d02(x,this.b))},
$S:0}
C.d02.prototype={
$0(){var x=this.a
return x.x=x.x.bPl(this.b.r)},
$S:0};(function installTearOffs(){var x=a.installStaticTearOff,w=a._instance_0u
x(C,"ey1",0,null,["$4$ativo$email$id$preferencias"],["aVQ"],1,0)
w(C.akF.prototype,"gbyg","PV",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.P,[C.Ol,C.aq8])
x(A.bV,[C.brV,C.brW,C.duj,C.dui,C.d_X,C.d01])
w(C.Jf,A.X)
w(C.akF,A.a6)
x(A.cg,[C.d_Y,C.d_Z,C.d07,C.d08,C.d0f,C.d00,C.d0_,C.d_W,C.d0c,C.d0b,C.d0d,C.d0a,C.d0e,C.d09,C.d06,C.d05,C.d03,C.d02])
w(C.d04,A.cG)})()
A.bH(b.typeUniverse,JSON.parse('{"Jf":{"X":[],"m":[]},"akF":{"a6":["Jf"]}}'))
var y=(function rtii(){var x=A.H
return{P:x("fx<S>"),O:x("r<C>"),p:x("r<m>"),f:x("U<@,@>"),w:x("d7"),K:x("P"),N:x("c"),t:x("b2<S>"),W:x("F<c>"),X:x("Y<bn>"),q:x("f5"),i:x("S"),z:x("@"),k:x("aq8?"),g:x("L<@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.ehd=new A.D("Newsletter Ativo",null,E.A5,null,null,null,null,null,null,null,null)
D.e4i=new A.D("Receber e-mail di\xe1rio \xe0s 7h",null,F.fm,null,null,null,null,null,null,null,null)
D.ciE=x([D.ehd,D.e4i],y.p)
D.aWo=new A.e8(B.C,B.d,B.e,B.n,null,B.i,null,0,D.ciE,null)
D.b5K=new A.aN(1,B.P,D.aWo,null)
D.boL=new A.a3(B.ux,20,B.o,null,null,null)
D.bty=new A.a3(B.qH,20,B.f,null,null,null)
D.f4M=new A.F("enviar",y.W)
D.bv1=new A.a3(S.yh,16,B.f,null,null,D.f4M)
D.bv5=new A.a3(N.du,12,B.o,null,null,null)
D.cat=x([B.ap,B.e6],y.O)
D.cfQ=x([B.dt,B.f7],y.O)
D.cKQ=x([B.cM,G.iF],y.O)
D.az_=new A.c_(B.aW,null,null,H.Rn,null)
D.dar=new A.B(I.Zf,D.az_,null)
D.ehB=new A.D("Ver Estatutos e Leis Especiais \u25b8",null,Q.bu,null,null,null,null,null,null,null,null)
D.dbX=new A.B(B.Co,D.ehB,null)
D.apa=new C.Ol(!0,!0,!0,B.u)
D.f6J=new A.F("salvando",y.W)
D.dJA=new A.ac(16,16,B.o8,D.f6J)
D.dK2=new A.kW(2,8,8,1,52)
D.e7K=new A.D("Erro ao salvar prefer\xeancias",null,null,null,null,null,null,null,null,null,null)
D.dKW=new A.eh(D.e7K,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.e3W=new A.D("Selecione quais leis deseja receber alertas de altera\xe7\xe3o",null,F.fm,null,null,null,null,null,null,null,null)
D.e2K=new A.o(!0,B.a7,null,"PlusJakartaSans",null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e96=new A.D("E-mail de envio",null,D.e2K,null,null,null,null,null,null,null,null)
D.ed9=new A.D("T\xf3picos do Newsletter",null,E.A5,null,null,null,null,null,null,null,null)
D.ejg=new A.D("Leis Monitoradas",null,E.A5,null,null,null,null,null,null,null,null)})()};
(a=>{a["EBcQom8j5hCVyRTVs3iH7ET68Lo="]=a.current})($__dart_deferred_initializers__);