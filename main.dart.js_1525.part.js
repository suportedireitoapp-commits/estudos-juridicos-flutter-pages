((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,H,I,K,C={
es8(d){var x,w,v,u,t,s
if(!y.f.b(d))return D.arg
x=y.N
w=J.cZ(d,x,y.z)
v=J.A(w.h(0,"noticias"),!0)
u=J.A(w.h(0,"leis_do_dia"),!0)
t=J.A(w.h(0,"radar_legislativo"),!0)
s=y.g.a(w.h(0,"leis_monitoradas"))
if(s==null)s=B.d6
x=J.bC(s,new C.bvU(),x)
x=A.G(x,x.$ti.i("at.E"))
return new C.PF(v,u,t,x)},
dwR(){var x=0,w=A.l(y.k),v,u,t,s,r,q,p
var $async$dwR=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:p=$.b1().b
p===$&&A.f()
u=p.gaN().e.a
t=u==null?null:u.r
if(t==null){v=null
x=1
break}x=3
return A.b(p.a0("newsletter_subscriptions").aD(0,"*").aa("user_id",t.a).f_(),$async$dwR)
case 3:s=e
if(s==null){v=null
x=1
break}p=J.P(s)
u=p.h(s,"id")
u=u==null?null:J.a3(u)
if(u==null)u=""
r=J.A(p.h(s,"ativo"),!0)
q=p.h(s,"email")
q=q==null?null:J.a3(q)
if(q==null)q=""
v=new C.as5(u,r,q,C.es8(p.h(s,"preferencias")))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$dwR,w)},
aYL(d,e,f,g){return C.eGh(d,e,f,g)},
eGh(d,e,f,g){var x=0,w=A.l(y.H),v,u,t,s,r
var $async$aYL=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:s=$.b1()
r=s.b
r===$&&A.f()
r=r.gaN().e.a
v=r==null?null:r.r
if(v==null)throw A.y(A.aR("sem usuario logado"))
u=A.a5(["user_id",v.a,"email",e,"ativo",d,"preferencias",g.aE()],y.N,y.K)
t=s.b.a0("newsletter_subscriptions")
x=f!=null?2:4
break
case 2:x=5
return A.b(t.dl(0,u).aa("id",f),$async$aYL)
case 5:x=3
break
case 4:x=6
return A.b(t.eC(0,u),$async$aYL)
case 6:case 3:return A.j(null,w)}})
return A.k($async$aYL,w)},
eMU(){var x=y.X
x=A.G(new A.R(B.p0,new C.dHW(),x),x.i("K.E"))
return x},
eMT(){var x=y.X
x=A.G(new A.R(B.p0,new C.dHV(),x),x.i("K.E"))
return x},
evF(d,e){return new C.KC(e,d,null)},
PF:function PF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bvU:function bvU(){},
bvV:function bvV(d){this.a=d},
as5:function as5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dHW:function dHW(){},
dHV:function dHV(){},
KC:function KC(d,e,f){this.c=d
this.f=e
this.a=f},
amC:function amC(d){var _=this
_.d=!0
_.r=_.f=_.e=!1
_.w=null
_.x=d
_.y=$
_.c=_.a=null},
dbh:function dbh(d,e){this.a=d
this.b=e},
dbi:function dbi(d){this.a=d},
dbr:function dbr(d){this.a=d},
dbs:function dbs(d){this.a=d},
dbz:function dbz(d){this.a=d},
dbk:function dbk(d){this.a=d},
dbj:function dbj(d){this.a=d},
dbg:function dbg(d){this.a=d},
dbf:function dbf(){},
dbw:function dbw(d){this.a=d},
dbv:function dbv(d){this.a=d},
dbx:function dbx(d){this.a=d},
dbu:function dbu(d){this.a=d},
dby:function dby(d){this.a=d},
dbt:function dbt(d){this.a=d},
dbl:function dbl(){},
dbq:function dbq(d){this.a=d},
dbp:function dbp(d){this.a=d},
dbo:function dbo(d,e){this.a=d
this.b=e},
dbn:function dbn(d,e){this.a=d
this.b=e},
dbm:function dbm(d,e){this.a=d
this.b=e}},D,L,M,N,O,P,Q,R,S,E,F,T,U
J=c[1]
A=c[0]
B=c[2]
G=c[822]
H=c[578]
I=c[605]
K=c[162]
C=a.updateHolder(c[55],C)
D=c[845]
L=c[329]
M=c[133]
N=c[847]
O=c[766]
P=c[580]
Q=c[542]
R=c[306]
S=c[266]
E=c[848]
F=c[294]
T=c[321]
U=c[846]
C.PF.prototype={
aE(){var x=this
return A.a5(["noticias",x.a,"leis_do_dia",x.b,"radar_legislativo",x.c,"leis_monitoradas",x.d],y.N,y.z)},
a62(d,e,f,g){var x=this,w=f==null?x.a:f,v=d==null?x.b:d,u=g==null?x.c:g
return new C.PF(w,v,u,e==null?x.d:e)},
bXJ(d){return this.a62(null,d,null,null)},
bXV(d){return this.a62(null,null,null,d)},
bXI(d){return this.a62(d,null,null,null)},
bXO(d){return this.a62(null,null,d,null)},
bTY(d){var x,w=this.d
if(B.c.k(w,d)){x=A.a_(w).i("R<1>")
w=A.G(new A.R(w,new C.bvV(d),x),x.i("K.E"))}else{w=A.G(w,y.N)
w.push(d)}return this.bXJ(w)}}
C.as5.prototype={}
C.KC.prototype={
K(){return new C.amC(D.arg)}}
C.amC.prototype={
a2(){var x,w,v=this
v.a7()
x=v.a.f
x=$.b1().b
x===$&&A.f()
x=x.gaN().e.a
x=x==null?null:x.r
x=x==null?null:x.z
if(x==null)x=""
w=$.ay()
v.y!==$&&A.c0()
v.y=new A.cj(new A.em(x,B.dA,B.cr),w)
v.QS()},
p(){var x=this.y
x===$&&A.f()
x.a1$=$.ay()
x.Y$=0
this.a5()},
QS(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p
var $async$QS=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
s.a.toString
x=7
return A.b(C.dwR(),$async$QS)
case 7:r=e
if(s.c==null){x=1
break}if(r!=null)s.l(new C.dbh(s,r))
u=2
x=6
break
case 4:u=3
p=t.pop()
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.dbi(s))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$QS,w)},
QT(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$QT=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.dbr(s))
u=4
s.a.toString
r=s.w
q=s.y
q===$&&A.f()
q=q.a.a
x=7
return A.b(C.eNF().$4$ativo$email$id$preferencias(s.f,q,r,s.x),$async$QT)
case 7:r=s.c
if(r==null){x=1
break}r=r.a_(y.q).f
r.aJ(A.cK(null,null,null,null,null,B.t,null,A.d(s.f?"Newsletter ativado!":"Newsletter desativado",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=s.w==null?8:9
break
case 8:x=10
return A.b(s.QS(),$async$QT)
case 10:case 9:u=2
x=6
break
case 4:u=3
o=t.pop()
r=s.c
if(r!=null)r.a_(y.q).f.aJ(D.dQq)
x=6
break
case 3:x=2
break
case 6:if(s.c!=null)s.l(new C.dbs(s))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$QT,w)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=y.w,e=A.ac(d,B.Y,f).w.a.a
h.a.toString
x=A.t(g,D.brE,B.h,g,g,new A.u(B.o.j(0.15),g,g,g,g,g,B.ag),g,40,g,g,g,g,g,40)
if(h.d)f=D.df2
else{w=e>=1024
if(w)v=32
else v=e>=640?24:16
if(w)u=32
else u=e>=640?24:16
w=w?768:576
t=h.bhx()
s=h.bgt()
r=h.bQ5()
q=h.bzy()
if(!h.e){p=h.y
p===$&&A.f()
o=p.a.a.length!==0}else o=!1
p=o?1:0.5
n=A.r(12)
m=A.r(12)
l=o?h.gbCb():g
k=h.c
k.toString
f=A.ac(k,B.aB,f).w.ax?B.a1:B.ka
k=h.e
j=k?D.dOZ:D.byb
i=y.p
u=A.bo(!0,g,A.a([A.aS(new A.b7(new A.aD(0,w,0,1/0),A.x(A.a([t,B.bn,s,B.bn,r,B.bn,q,B.bn,A.tN(A.aY(!1,B.G,!0,n,A.aB(!1,m,!0,new A.B(B.oD,A.M(A.a([new A.hD(j,f,g,B.aH,B.aH,A.zm(),A.jX(),g),B.P,A.d(k?"Salvando...":"Salvar Prefer\xeancias",g,g,g,g,g,U.aw3,g,g,g)],i),B.j,g,B.ap,B.e,0,g,g),g),g,!0,g,g,g,g,g,g,g,g,g,g,g,l,g,g,g,g,g,g,g),B.h,B.o,0,g,g,g,g,g,B.T),B.dd,B.ka,p)],i),B.n,g,B.d,B.e,0,B.i),g),g,g,g)],i),g,g,new A.O(v,24,u,112),g,g,B.A,!1)
f=u}return A.by(g,B.M,A.x(A.a([new K.N8("Newsletter Di\xe1rio","Receba um resumo jur\xeddico no seu e-mail todo dia",new C.dbz(d),x,g,g),A.a0(f,1)],y.p),B.j,g,B.d,B.e,0,B.i),g,g,g)},
bhx(){var x,w,v,u,t,s,r,q=null,p=A.r(12),o=A.ah(B.a6,1),n=A.a([B.o,B.o.j(0.8)],y.O)
n=A.t(q,D.bwE,B.h,q,q,new A.u(q,q,q,A.r(12),q,new A.aZ(B.aP,B.b5,B.R,n,q,q),B.k),q,40,q,q,q,q,q,40)
x=this.f
w=A.r(999)
v=x?B.o:B.aY
u=A.r(999)
t=x?B.aG:B.ab
s=x?0:4
r=x?4:0
return A.t(q,A.M(A.a([n,B.W,D.b8H,A.bz(q,!0,q,A.aB(!1,w,!0,A.iF(q,M.dNs(t,new A.B(new A.O(s,0,r,0),A.t(q,q,B.h,q,q,N.Bm,q,20,q,q,q,q,q,20),q),B.aH,B.G),q,B.aH,new A.u(v,q,q,u,q,q,B.k),B.G,q,28,q,q,q,q,48),q,!0,q,q,q,q,q,q,q,q,q,q,q,new C.dbk(this),q,q,q,q,q,q,q),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,"Newsletter Ativo",q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,x,q,q,B.a8,q)],y.p),B.j,q,B.d,B.e,0,q,q),B.h,q,q,new A.u(B.x,q,o,p,q,q,B.k),q,q,q,q,B.af,q,q,q)},
bgt(){var x=null,w=this.y
w===$&&A.f()
return A.x(A.a([D.ef_,B.N,A.cT(x,B.r,!1,x,!0,B.t,x,A.cV(),w,x,x,x,x,x,2,A.ed(x,new A.cb(4,A.r(12),B.bp),x,Q.jC,x,x,x,x,!0,new A.cb(4,A.r(12),B.bp),x,x,x,x,x,B.x,!0,x,x,x,x,new A.cb(4,A.r(12),B.pT),x,x,x,x,x,x,x,x,T.hq,"seu@email.com",x,x,x,x,x,x,x,x,x,x,!0,!0,!1,x,x,x,x,x,x,x,x,x,x,x,x,x,x,x),B.D,!0,x,x,!0,x,!1,x,B.aJ,x,x,x,x,x,B.A6,x,x,x,1,x,x,!1,"\u2022",x,new C.dbg(this),x,x,x,!1,x,x,!1,x,!0,x,B.an,x,x,x,x,x,x,x,x,x,x,x,H.pE,!0,B.ai,x,B.aR,x,x,x,x)],y.p),B.n,x,B.d,B.e,0,B.i)},
bQ5(){var x,w,v=this,u=v.x,t=[new A.oY(["Not\xedcias Jur\xeddicas","Principais not\xedcias da C\xe2mara e portais jur\xeddicos",B.e7,D.cjt,u.a,new C.dbw(v)]),new A.oY(["Leis do Dia","Resenha di\xe1ria do DOU \u2014 atos e normas publicados",B.aO,D.ce3,u.b,new C.dbx(v)]),new A.oY(["Radar Legislativo","PLs em tramita\xe7\xe3o, vota\xe7\xe3o e san\xe7\xe3o",B.jE,D.cOQ,u.c,new C.dby(v)])]
u=y.p
x=A.a([D.ej3],u)
for(w=0;w<3;++w)B.c.v(x,A.a([B.y,v.bhT(t[w],w)],u))
return A.x(x,B.n,null,B.d,B.e,0,B.i)},
bhT(d,e){var x,w,v,u,t,s,r=null,q=d.a,p=q[0],o=q[1],n=q[2],m=q[3],l=q[4],k=q[5]
q=A.cA(0,0,300+e*50,0,0)
x=l?B.o.j(0.1):B.x
w=A.r(12)
v=l?B.o.j(0.4):B.a6
u=A.r(12)
t=A.r(8)
s=y.p
s=A.a([A.t(r,A.ak(n,B.f,r,r,r,16),B.h,r,r,new A.u(r,r,r,t,r,new A.aZ(B.aP,B.b5,B.R,m,r,r),B.k),r,36,r,r,r,r,r,36),B.W,A.a0(A.x(A.a([A.d(p,r,r,r,r,r,E.Ao,r,r,r),B.aD,A.d(o,r,r,r,r,r,F.hp,r,r,r)],s),B.n,r,B.d,B.e,0,B.i),1)],s)
if(l)s.push(O.Op)
return A.kB(new C.dbl(),A.aY(!1,B.G,!0,r,A.aB(!1,u,!0,new A.B(B.bf,A.M(s,B.j,r,B.d,B.e,0,r,r),r),r,!0,r,r,r,r,r,r,r,r,r,r,r,k,r,r,r,r,r,r,r),B.h,x,0,r,r,new A.bf(w,new A.as(v,1,B.C,-1)),r,r,B.T),B.dd,q,r,new A.b_(0,1,y.t),y.i)},
bzy(){var x=this,w=null,v=y.p,u=A.a([D.epd,B.y,D.e9J,B.y,x.aCC(C.eMU()),B.y,A.aB(!1,w,!0,D.dgy,w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.dbq(x),w,w,w,w,w,w,w)],v)
if(x.r)B.c.v(u,A.a([B.N,x.aCC(C.eMT())],v))
return A.x(u,B.n,w,B.d,B.e,0,B.i)},
aCC(d){return A.nM(null,B.D,D.dPq,new C.dbo(this,d),d.length,null,null,B.d2,!0)}}
var z=a.updateTypes(["a9<~>()","a9<~>({ativo!C,email!c,id:c?,preferencias!PF})"])
C.bvU.prototype={
$1(d){return J.a3(d)},
$S:24}
C.bvV.prototype={
$1(d){return d!==this.a},
$S:1}
C.dHW.prototype={
$1(d){var x=d.f
return x==="constituicao"||x==="codigo"},
$S:52}
C.dHV.prototype={
$1(d){var x=d.f
return x!=="constituicao"&&x!=="codigo"},
$S:52}
C.dbh.prototype={
$0(){var x,w=this.a,v=this.b
w.w=v.a
w.f=v.b
x=w.y
x===$&&A.f()
x.sd2(0,v.c)
w.x=v.d},
$S:0}
C.dbi.prototype={
$0(){return this.a.d=!1},
$S:0}
C.dbr.prototype={
$0(){return this.a.e=!0},
$S:0}
C.dbs.prototype={
$0(){return this.a.e=!1},
$S:0}
C.dbz.prototype={
$0(){return A.dv(this.a)},
$S:0}
C.dbk.prototype={
$0(){var x=this.a
return x.l(new C.dbj(x))},
$S:0}
C.dbj.prototype={
$0(){var x=this.a
return x.f=!x.f},
$S:0}
C.dbg.prototype={
$1(d){return this.a.l(new C.dbf())},
$S:2}
C.dbf.prototype={
$0(){},
$S:0}
C.dbw.prototype={
$0(){var x=this.a
return x.l(new C.dbv(x))},
$S:0}
C.dbv.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.bXO(!w.a)},
$S:0}
C.dbx.prototype={
$0(){var x=this.a
return x.l(new C.dbu(x))},
$S:0}
C.dbu.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.bXI(!w.b)},
$S:0}
C.dby.prototype={
$0(){var x=this.a
return x.l(new C.dbt(x))},
$S:0}
C.dbt.prototype={
$0(){var x=this.a,w=x.x
return x.x=w.bXV(!w.c)},
$S:0}
C.dbl.prototype={
$3(d,e,f){return new A.ec(new A.fh(e,y.P),!1,A.hn(f,new A.v(0,10*(1-e))),null)},
$S:334}
C.dbq.prototype={
$0(){var x=this.a
return x.l(new C.dbp(x))},
$S:0}
C.dbp.prototype={
$0(){var x=this.a
return x.r=!x.r},
$S:0}
C.dbo.prototype={
$2(d,e){var x=null,w=this.b[e],v=this.a,u=B.c.k(v.x.d,w.r),t=u?B.o.j(0.1):B.x,s=A.r(8),r=u?B.o.j(0.4):B.a6,q=A.r(8),p=y.p,o=A.a([],p)
if(u)B.c.v(o,A.a([D.byf,B.aS],p))
o.push(new A.bP(1,B.ao,A.d(w.e,x,1,B.w,x,x,A.af(x,x,u?B.a5:B.a4,x,x,x,x,x,"PlusJakartaSans",x,x,12,x,x,B.E,x,1.3333333333333333,!0,x,x,x,x,x,x,x,x),x,x,x),x))
o=A.M(o,B.j,x,B.d,B.e,0,x,x)
return A.aY(!1,B.G,!0,x,A.aB(!1,q,!0,new A.B(B.hc,A.x(A.a([o,B.aD,A.d(w.a,x,1,B.w,x,x,A.af(x,x,(u?B.a5:B.a4).j(0.7),x,x,x,x,x,x,x,x,10,x,x,x,x,1.4,!0,x,x,x,x,x,x,x,x),x,x,x)],p),B.n,x,B.ap,B.e,0,B.i),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dbn(v,w),x,x,x,x,x,x,x),B.h,t,0,x,x,new A.bf(s,new A.as(r,1,B.C,-1)),x,x,B.T)},
$S:67}
C.dbn.prototype={
$0(){var x=this.a
return x.l(new C.dbm(x,this.b))},
$S:0}
C.dbm.prototype={
$0(){var x=this.a
return x.x=x.x.bTY(this.b.r)},
$S:0};(function installTearOffs(){var x=a.installStaticTearOff,w=a._instance_0u
x(C,"eNF",0,null,["$4$ativo$email$id$preferencias"],["aYL"],1,0)
w(C.amC.prototype,"gbCb","QT",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Q,[C.PF,C.as5])
x(A.bV,[C.bvU,C.bvV,C.dHW,C.dHV,C.dbg,C.dbl])
w(C.KC,A.Y)
w(C.amC,A.a6)
x(A.ci,[C.dbh,C.dbi,C.dbr,C.dbs,C.dbz,C.dbk,C.dbj,C.dbf,C.dbw,C.dbv,C.dbx,C.dbu,C.dby,C.dbt,C.dbq,C.dbp,C.dbn,C.dbm])
w(C.dbo,A.cI)})()
A.bE(b.typeUniverse,JSON.parse('{"KC":{"Y":[],"m":[]},"amC":{"a6":["KC"]}}'))
var y=(function rtii(){var x=A.J
return{P:x("fh<T>"),O:x("q<E>"),p:x("q<m>"),f:x("U<@,@>"),w:x("d4"),K:x("Q"),N:x("c"),t:x("b_<T>"),W:x("z<c>"),X:x("R<bp>"),q:x("fl"),i:x("T"),z:x("@"),k:x("as5?"),g:x("L<@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.en5=new A.F("Newsletter Ativo",null,E.Ao,null,null,null,null,null,null,null,null)
D.ea4=new A.F("Receber e-mail di\xe1rio \xe0s 7h",null,F.hp,null,null,null,null,null,null,null,null)
D.cmh=x([D.en5,D.ea4],y.p)
D.aYP=new A.eb(B.A,B.d,B.e,B.n,null,B.i,null,0,D.cmh,null)
D.b8H=new A.aO(1,B.Q,D.aYP,null)
D.brE=new A.a4(B.uG,20,B.o,null,null,null)
D.bwE=new A.a4(B.qR,20,B.f,null,null,null)
D.fce=new A.z("enviar",y.W)
D.byb=new A.a4(R.yt,16,B.f,null,null,D.fce)
D.byf=new A.a4(P.dn,12,B.o,null,null,null)
D.ce3=x([B.am,B.er],y.O)
D.cjt=x([B.cZ,B.fi],y.O)
D.cOQ=x([B.cF,G.iY],y.O)
D.aBq=new A.bZ(B.aT,null,null,I.Sy,null)
D.df2=new A.B(L.a_I,D.aBq,null)
D.ens=new A.F("Ver Estatutos e Leis Especiais \u25b8",null,S.br,null,null,null,null,null,null,null,null)
D.dgy=new A.B(B.CY,D.ens,null)
D.arg=new C.PF(!0,!0,!0,B.r)
D.feC=new A.z("salvando",y.W)
D.dOZ=new A.ab(16,16,B.og,D.feC)
D.dPq=new A.kA(2,8,8,1,52)
D.edC=new A.F("Erro ao salvar prefer\xeancias",null,null,null,null,null,null,null,null,null,null)
D.dQq=new A.ef(D.edC,null,null,null,null,null,null,null,null,null,null,null,null,B.ac,!1,null,null,null,B.t,null)
D.e9J=new A.F("Selecione quais leis deseja receber alertas de altera\xe7\xe3o",null,F.hp,null,null,null,null,null,null,null,null)
D.e8z=new A.o(!0,B.a5,null,"PlusJakartaSans",null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ef_=new A.F("E-mail de envio",null,D.e8z,null,null,null,null,null,null,null,null)
D.ej3=new A.F("T\xf3picos do Newsletter",null,E.Ao,null,null,null,null,null,null,null,null)
D.epd=new A.F("Leis Monitoradas",null,E.Ao,null,null,null,null,null,null,null,null)})()};
(a=>{a["Pf6fQSP54lUssJINvSIxcPlmDpc="]=a.current})($__dart_deferred_initializers__);