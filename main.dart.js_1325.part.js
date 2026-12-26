((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,U,M,V,W,X,E,F,Y,C={
eJ0(d){var x=d==null?null:B.b.q(J.a1(d))
return x==null?"":x},
eJv(d){var x,w,v,u,t,s=A.H(y.N,y.S)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.I)(d),++w){v=d[w].hF()
u=""+v.gdV()+"-"+B.b.aN(B.m.n(v.ge4()),2,"0")+"-"+B.b.aN(B.m.n(v.gel()),2,"0")
v=s.h(0,u)
s.m(0,u,(v==null?0:v)+1)}x=s.$ti.i("bt<1,2>")
x=A.eQ(new A.bt(s,x),new C.dDQ(),x.i("J.E"),y.b)
t=A.G(x,A.N(x).i("J.E"))
B.c.b9(t,new C.dDR())
return t},
dHs(d,e,f){if(e!=null)return e
return E.x6(f)},
dFX(){var x=0,w=A.l(y.Y),v,u,t,s,r,q,p
var $async$dFX=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:p=$.b_().b
p===$&&A.f()
x=3
return A.b(p.a0("noticias_juridicas").az(0,"data_publicacao").r2("data_publicacao","is",null).ce(0,"data_publicacao",!1).bA(800).aF(0,B.bf),$async$dFX)
case 3:u=e
t=A.a([],y.g)
for(p=J.dv(u,y.P),s=A.N(p),p=new A.bk(p,p.gD(p),s.i("bk<b0.E>")),s=s.i("b0.E");p.t();){r=p.d
r=J.w(r==null?s.a(r):r,"data_publicacao")
r=r==null?null:B.b.q(J.a1(r))
q=A.e6(r==null?"":r)
if(q!=null)t.push(q)}v=C.eJv(t)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$dFX,w)},
e8I(d,e,f){var x,w,v,u,t="data_publicacao",s=$.b_().b
s===$&&A.f()
x=s.a0("noticias_juridicas").az(0,d).ce(0,t,!1)
s=f==null
if(!s)x=x.a9("fonte",f)
if(e.length!==0){w=A.Dg(e+"T00:00:00")
v=w.er(864e8)
u=x.arT(t,w.cK().c4()).ccq(t,v.cK().c4())
x=u.bA(s?24:12)}else x=x.bA(s?12:8)
return x.aF(0,B.bf)},
aZS(d){return C.eL3(d)},
eL3(d){var x=0,w=A.l(y.a),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aZS=A.h(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:g=null
u=4
s=A.a([],y.T)
for(m=0;m<3;++m){r=F.adw[m]
J.bh(s,C.e8I("id, titulo, imagem_url, categoria, data_publicacao, resumo, fonte, link, conteudo_md",d,r))}x=7
return A.b(A.ey(s,!1,y.z),$async$aZS)
case 7:q=a0
p=A.a([],y.t)
for(s=J.aj(q),l=y.j,k=y.P;s.t();){o=s.gC(s)
J.ej(p,J.dv(l.a(o),k))}g=p
u=2
x=6
break
case 4:u=3
f=t.pop()
x=8
return A.b(C.e8I("id, titulo, imagem_url, categoria, data_publicacao, resumo, link, conteudo_md",d,null),$async$aZS)
case 8:n=a0
i=J.dv(y.j.a(n),y.P)
g=i
x=6
break
case 3:x=2
break
case 6:s=J.bB(g,E.ecC(),y.U).bE(0,new C.dGb())
p=s.$ti.i("R<J.E>")
h=A.G(new A.R(s,new C.dGc(A.au(y.N)),p),p.i("J.E"))
B.c.b9(h,new C.dGd())
v=h
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$aZS,w)},
dFV(d){return C.eKY(d)},
eKY(d){var x=0,w=A.l(y.u),v,u,t,s,r
var $async$dFV=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:s=$.b_().b
s===$&&A.f()
r=J
x=3
return A.b(s.a0("noticias_juridicas").az(0,"conteudo_md").a9("id",d.gUI()).bA(1).aF(0,B.bf),$async$dFV)
case 3:u=r.dv(f,y.P)
if(u.gD(u)===0){v=null
x=1
break}t=C.eJ0(J.w(u.gN(u),"conteudo_md"))
v=t.length===0?null:t
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$dFV,w)},
exa(d){return new C.Kp(d,null)},
ez6(d,e){return new C.yY(e,d,null)},
vE:function vE(d,e){this.a=d
this.b=e},
dDQ:function dDQ(){},
dDR:function dDR(){},
dGb:function dGb(){},
dGc:function dGc(d){this.a=d},
dGd:function dGd(){},
Kp:function Kp(d,e){this.c=d
this.a=e},
amq:function amq(d,e,f,g,h,i,j){var _=this
_.d=d
_.e=e
_.f=f
_.r=null
_.w=g
_.x=!0
_.z=_.y=!1
_.Q=h
_.as=i
_.at=j
_.c=_.a=null},
cZA:function cZA(d){this.a=d},
cZB:function cZB(d,e){this.a=d
this.b=e},
cZC:function cZC(d){this.a=d},
cZD:function cZD(d,e){this.a=d
this.b=e},
cZx:function cZx(d){this.a=d},
cZy:function cZy(d,e){this.a=d
this.b=e},
cZz:function cZz(d){this.a=d},
cZv:function cZv(d,e,f){this.a=d
this.b=e
this.c=f},
cZt:function cZt(){},
cZu:function cZu(){},
cZw:function cZw(d,e){this.a=d
this.b=e},
cZK:function cZK(d,e){this.a=d
this.b=e},
cZl:function cZl(d,e,f){this.a=d
this.b=e
this.c=f},
cZi:function cZi(d,e){this.a=d
this.b=e},
cZk:function cZk(d){this.a=d},
cZj:function cZj(d){this.a=d},
cZP:function cZP(d,e){this.a=d
this.b=e},
cZr:function cZr(d){this.a=d},
cZq:function cZq(d){this.a=d},
cZp:function cZp(d,e){this.a=d
this.b=e},
cZo:function cZo(d,e){this.a=d
this.b=e},
cZn:function cZn(d,e){this.a=d
this.b=e},
cZm:function cZm(d,e){this.a=d
this.b=e},
cZG:function cZG(){},
cZH:function cZH(d,e){this.a=d
this.b=e},
cZE:function cZE(d,e){this.a=d
this.b=e},
cZM:function cZM(d){this.a=d},
cZL:function cZL(d){this.a=d},
cZO:function cZO(){},
cZN:function cZN(d){this.a=d},
cZs:function cZs(d){this.a=d},
cZF:function cZF(d,e){this.a=d
this.b=e},
cZJ:function cZJ(d,e){this.a=d
this.b=e},
cZI:function cZI(d,e){this.a=d
this.b=e},
Sz:function Sz(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aLq:function aLq(){var _=this
_.d=null
_.e=!0
_.c=_.a=null},
ccF:function ccF(d,e){this.a=d
this.b=e},
ccG:function ccG(d){this.a=d},
ccH:function ccH(d){this.a=d},
ccI:function ccI(d){this.a=d},
yY:function yY(d,e,f){this.c=d
this.d=e
this.a=f},
aFE:function aFE(){this.d=0
this.c=this.a=null},
bTE:function bTE(){},
bTI:function bTI(d){this.a=d},
bTF:function bTF(d,e){this.a=d
this.b=e},
bTH:function bTH(d){this.a=d},
bTG:function bTG(){}},D,Z,K,A_,A0,A1,N,A2,A3,O,L,H,P,A4,Q,A5,A6,A7,R,I,A8,A9,Aa,S,Ab,G,Ac,Ad,T,Ae
J=c[1]
A=c[0]
B=c[2]
U=c[661]
M=c[659]
V=c[655]
W=c[660]
X=c[441]
E=c[127]
F=c[654]
Y=c[326]
C=a.updateHolder(c[41],C)
D=c[653]
Z=c[94]
K=c[608]
A_=c[658]
A0=c[657]
A1=c[571]
N=c[459]
A2=c[245]
A3=c[386]
O=c[666]
L=c[474]
H=c[279]
P=c[389]
A4=c[664]
Q=c[477]
A5=c[457]
A6=c[635]
A7=c[423]
R=c[415]
I=c[341]
A8=c[656]
A9=c[663]
Aa=c[545]
S=c[478]
Ab=c[220]
G=c[448]
Ac=c[662]
Ad=c[612]
T=c[667]
Ae=c[665]
C.vE.prototype={}
C.Kp.prototype={
K(){var x=y.N
return new C.amq(D.csT,F.FR,K.PY,F.mX,A.au(x),A.H(x,y.y),A.i9(0,!0,null,null))}}
C.amq.prototype={
a2(){this.a7()
this.oX()
this.BY()},
p(){this.at.p()
this.a5()},
oX(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$oX=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.cZA(s))
u=4
s.a.toString
x=7
return A.b(C.dFX(),$async$oX)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cZB(s,r))
x=8
return A.b(s.GO(),$async$oX)
case 8:u=2
x=6
break
case 4:u=3
m=t.pop()
if(s.c==null){x=1
break}s.l(new C.cZC(s))
x=6
break
case 3:x=2
break
case 6:u=10
s.a.toString
x=13
return A.b(Z.aZT(),$async$oX)
case 13:q=e
if(s.c!=null)s.l(new C.cZD(s,q))
u=2
x=12
break
case 10:u=9
l=t.pop()
p=A.a0(l)
o=A.ak(l)
x=12
break
case 9:x=2
break
case 12:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$oX,w)},
GO(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p
var $async$GO=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.cZx(s))
u=4
s.a.toString
x=7
return A.b(C.aZS(C.dHs(s.d,s.r,new A.aK(Date.now(),0,!1))),$async$GO)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cZy(s,r))
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.l(new C.cZz(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$GO,w)},
BY(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$BY=A.h(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bj(),$async$BY)
case 7:r=a4
q=A.bg(J.w(r.a,"noticias_read_v1"))
p=A.bg(J.w(r.a,"vacatio:posts_resumidos_vistos"))
if(s.c==null){x=1
break}s.l(new C.cZv(s,q,p))
u=2
x=6
break
case 4:u=3
a1=t.pop()
o=A.a0(a1)
n=A.ak(a1)
x=6
break
case 3:x=2
break
case 6:u=9
d=$.b_().b
d===$&&A.f()
a0=d.gaL().e.a
m=a0==null?null:a0.r
if(m==null){x=1
break}x=12
return A.b(d.a0("posts_resumidos_vistos").az(0,"post_id, visto").a9("user_id",m.a).aF(0,B.bf),$async$BY)
case 12:l=a4
k=A.c9(s.as,y.N,y.y)
j=k
for(k=J.dv(l,y.P),d=A.N(k),k=new A.bk(k,k.gD(k),d.i("bk<b0.E>")),d=d.i("b0.E");k.t();){a0=k.d
i=a0==null?d.a(a0):a0
a0=J.w(i,"post_id")
a0=a0==null?null:B.b.q(J.a1(a0))
if(a0==null)a0=""
J.bn(j,a0,J.B(J.w(i,"visto"),!0))}x=13
return A.b(A.bj(),$async$BY)
case 13:h=a4
x=14
return A.b(h.aP("String","vacatio:posts_resumidos_vistos",B.R.bh(j,null)),$async$BY)
case 14:if(s.c!=null)s.l(new C.cZw(s,j))
u=2
x=11
break
case 9:u=8
a2=t.pop()
g=A.a0(a2)
f=A.ak(a2)
x=11
break
case 8:x=2
break
case 11:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$BY,w)},
aEv(d){return this.Q.k(0,d.a)||this.Q.k(0,d.gUI())},
Pp(d){return this.bB5(d)},
bB5(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Pp=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.aEv(d)){x=1
break}s.l(new C.cZK(s,d))
u=4
x=7
return A.b(A.bj(),$async$Pp)
case 7:r=f
o=s.Q
o=A.G(o,A.N(o).c)
x=8
return A.b(r.aP("String","noticias_read_v1",B.R.bh(o,null)),$async$Pp)
case 8:u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.a0(m)
p=A.ak(m)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Pp,w)},
BX(d){return this.bbD(d)},
bbD(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$BX=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=d.a
k=s.as.h(0,l)
j=k!==!0
s.l(new C.cZl(s,d,j))
u=4
x=7
return A.b(A.bj(),$async$BX)
case 7:r=f
x=8
return A.b(r.aP("String","vacatio:posts_resumidos_vistos",B.R.bh(s.as,null)),$async$BX)
case 8:k=$.b_().b
k===$&&A.f()
n=k.gaL().e.a
q=n==null?null:n.r
if(q==null){x=1
break}x=9
return A.b(k.a0("posts_resumidos_vistos").hc(A.a5(["user_id",q.a,"post_id",l,"visto",j,"updated_at",new A.aK(Date.now(),0,!1).cK().c4()],y.N,y.K),"user_id,post_id"),$async$BX)
case 9:u=2
x=6
break
case 4:u=3
i=t.pop()
p=A.a0(i)
o=A.ak(i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$BX,w)},
b9s(d){var x,w=null
this.Pp(d)
x=this.c
x.toString
A.dp(B.K,w,new C.cZi(this,d),w,x,!0,!0,!0,w,w,w,!1,!1,y.H)},
aAZ(d){var x=this.as.h(0,d.a)
if(x!==!0)this.BX(d)
x=this.c
x.toString
Ab.GN(B.L,!1,"Fechar post",x,new C.cZk(d),null,B.H,y.H)},
A(d){var x,w,v=this,u=null,t=A.ac(d,B.T,y.w).w.a.a,s=t>=1024?32:24,r=A.be(u,A.al(B.ea,B.f.j(0.06),u,u,u,120),u,u,u,40,24,u),q=B.d7.j(0.2),p=A.p(999),o=y.p
p=A.r(u,new A.aN(B.U,u,B.Z,B.v,A.a([D.drn,V.aqr,r,new A.C(B.uz,new A.bW(B.a8,u,u,new A.b4(A8.tD,A.x(A.a([D.bvC,B.M,A.r(u,D.eeV,B.h,u,u,new A.u(q,u,A.ah(G.cT.j(0.35),1),p,u,u,B.k),u,u,u,u,L.ur,u,u,u),B.M,D.ebp,B.X,new A.qA(A.M(A.a([A.r(u,u,B.h,u,u,new A.u(G.cT.j(0.6),u,u,A.p(999),u,u,B.k),u,u,u,u,u,u,u,2),B.ad,D.b6P],o),B.av,u,B.d,B.e,0,u,u),u)],o),B.n,u,B.am,B.e,0,B.i),u),u),u)],o),u),B.a1,u,D.aHW,D.aIm,u,u,u,u,u,u,u,u)
q=A.a([],o)
if(J.cf(v.d))B.c.v(q,A.a([v.bhs(),B.aE],o))
x=C.dHs(v.d,v.r,new A.aK(Date.now(),0,!1))
r=A.M(A.a([A.r(u,u,B.h,u,u,new A.u(B.d7,u,u,A.p(999),u,u,B.k),u,20,u,u,u,u,u,3),B.ad,D.ehj],o),B.j,u,B.d,B.e,0,u,u)
if(x.length===0)w="Not\xedcias do mundo jur\xeddico em tempo real"
else{w=A.Dg(x+"T00:00:00")
w="Not\xedcias de "+(A0.rr[B.m.a4(A.nf(w),7)]+", "+A.d8(w)+" de "+B.jm[A.cB(w)-1])}w=A.a([A.Z(A.x(A.a([r,B.aa,new A.C(D.a_O,A.d(w,u,u,u,u,u,D.AS,u,u,u),u)],o),B.n,u,B.d,B.e,0,B.i),1)],o)
v.a.toString
q.push(A.M(w,B.n,u,B.d,B.e,0,u,u))
q.push(B.a7)
q.push(v.bpj())
q.push(B.J)
q.push(v.brQ(t))
if(J.cf(v.f))B.c.v(q,A.a([D.dOq,v.bMc()],o))
return A.r(u,A.bo(!0,u,A.a([p,new A.C(new A.O(s,20,s,48),A.aR(new A.b4(A_.Kk,A.x(q,B.av,u,B.d,B.e,0,B.i),u),u,u,u),u)],o),u,u,B.W,u,u,B.B,!1),B.h,B.L,u,u,u,u,u,u,u,u,u,u)},
bhs(){var x,w,v,u=this,t=null,s=E.x6(new A.aK(Date.now(),0,!1)),r=C.dHs(u.d,u.r,new A.aK(Date.now(),0,!1)),q=u.aJT(B.uP,-320),p=y.p,o=A.a([u.beC(r.length===0)],p)
for(x=J.aj(u.d);x.t();){w=x.gC(x)
v=w.a
B.c.v(o,A.a([B.aS,u.bpl(w,r===v,v===s)],p))}return A.M(A.a([D.bsC,B.O,q,B.O,A.Z(A.dF(A.M(o,B.j,t,B.d,B.e,0,t,t),u.at,B.G,t,t,t,t,!1,B.F),1),B.O,u.aJT(B.bX,320)],p),B.j,t,B.d,B.e,0,t,t)},
aJT(d,e){var x=null,w=B.f.j(0.05),v=B.f.j(0.1)
return A.aX(!1,B.H,!0,x,A.az(!1,x,!0,new A.aa(28,28,A.al(d,D.ot,x,x,x,16),x),B.b1,!0,x,x,x,x,x,x,x,x,x,x,x,new C.cZP(this,e),x,x,x,x,x,x,x),B.h,w,0,x,x,new A.hf(0,new A.as(v,1,B.D,-1)),x,x,B.S)},
beC(d){var x=null,w=d?B.bj:B.y,v=A.p(12),u=A.p(12),t=A.p(12),s=A.ah(d?B.d7:B.f.j(0.08),1)
return A.aX(!1,B.H,!0,v,A.az(!1,u,!0,A.r(x,A.d("TODAS",x,x,x,x,x,A.ae(x,x,d?B.f:D.ot,x,x,x,x,x,x,x,x,11,x,x,B.Y,x,x,!0,x,0.6,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.u(x,x,s,t,x,x,B.k),x,x,x,x,B.hp,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.cZr(this),x,x,x,x,x,x,x),B.h,w,0,x,x,x,x,x,B.S)},
bpl(d,e,f){var x,w,v,u,t=null,s=A.Dg(d.a+"T00:00:00"),r=e?B.bj:B.y,q=A.p(12),p=A.p(12),o=A.p(12),n=A.ah(e?B.d7:B.f.j(0.08),1),m=f?"HOJE":M.Pi[B.m.a4(A.nf(s),7)]
m=A.d(m,t,t,t,t,t,A.ae(t,t,e?B.f.j(0.85):B.f.j(0.45),t,t,t,t,t,t,t,t,9,t,t,B.Y,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t)
x=A.bA(t,t,t,t,t,t,t,t,t,A.ae(t,t,e?B.f:G.cT,t,t,t,t,t,t,t,t,15,t,t,B.p,t,t,!0,t,t,t,t,t,t,t,t),""+A.d8(s))
w=W.a8S[A.cB(s)-1]
x=A.Bm(B.cn,t,t,t,B.e1,t,t,!0,t,A.bA(A.a([x,A.bA(t,t,t,t,t,t,t,t,t,A.ae(t,t,e?B.f.j(0.85):B.f.j(0.45),t,t,t,t,t,t,t,t,9,t,t,B.p,t,t,!0,t,t,t,t,t,t,t,t)," "+w)],y.R),t,t,t,t,t,t,t,t,t,t),B.ag,t,t,B.aT,B.bP)
w=d.b
v=w===1?"not\xedcia":"not\xedcias"
u=y.p
u=A.a([A.x(A.a([m,x,A.d(""+w+" "+v,t,t,t,t,t,A.ae(t,t,e?B.f.j(0.8):B.f.j(0.4),t,t,t,t,t,t,t,t,9,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.j,t,B.d,B.E,0,B.i)],u)
if(f&&!e)u.push(D.drN)
return A.aX(!1,B.H,!0,q,A.az(!1,p,!0,A.r(t,new A.aN(B.U,t,B.Z,B.h,u,t),B.h,t,D.aHU,new A.u(t,t,n,o,t,t,B.k),t,t,t,t,U.h3,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cZp(this,d),t,t,t,t,t,t,t),B.h,r,0,t,t,t,t,t,B.S)},
bpj(){var x,w,v=null,u=y.p,t=A.a([],u)
for(x=0;x<4;++x){w=F.a79[x]
B.c.v(t,A.a([this.bpk(w,J.bG(this.e,E.b1I(w)).gD(0)),B.O],u))}return A.dF(A.M(t,B.j,v,B.d,B.e,0,v,v),v,B.G,D.f8o,v,v,v,!1,B.F)},
bpk(d,e){var x,w,v=null,u=this.w===d,t=u?B.bj:B.y,s=A.p(999),r=A.p(999),q=A.p(999),p=A.ah(u?B.d7:B.f.j(0.1),1),o=E.as3(d)
o=A.d(o,v,v,v,v,v,A.ae(v,v,u?B.f:D.ot,v,v,v,v,v,v,v,v,12.5,v,v,B.p,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=u?B.f.j(0.22):B.f.j(0.08)
w=A.p(999)
return A.aX(!1,B.H,!0,s,A.az(!1,r,!0,A.r(v,A.M(A.a([o,B.aS,A.r(v,A.d(""+e,v,v,v,v,v,A.ae(v,v,u?B.f:B.hK,v,v,v,v,v,v,v,v,11,v,v,B.p,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),B.h,v,v,new A.u(x,v,v,w,v,v,B.k),v,v,v,v,M.yk,v,v,v)],y.p),B.j,v,B.d,B.E,0,v,v),B.h,v,D.aHI,new A.u(v,v,p,q,v,v,B.k),v,v,v,v,B.uu,v,v,v),v,!0,v,v,v,v,new A.z("feed-desktop-area-"+d.b,y.W),v,v,v,v,v,v,new C.cZn(this,d),v,v,v,v,v,v,v),B.h,t,0,v,v,v,v,v,B.S)},
brQ(d){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.x&&J.bD(p.e))return A.nP(o,B.G,new A.kA(d>=1280?4:3,16,16,1,262),new C.cZG(),8,o,o,B.cZ,!0)
x=p.w
w=p.e
if(x===F.mX)v=E.edP(w)
else{x=J.bG(w,E.b1I(x))
v=A.G(x,x.$ti.i("J.E"))}x=p.y
if(x||v.length===0){w=A.p(16)
u=A.ah(D.Lj,1)
if(x)x="N\xe3o foi poss\xedvel carregar as not\xedcias agora."
else{x=p.w
if(x!==F.mX)x="Nenhuma not\xedcia de "+E.as3(x)+" neste dia. Toque em Todas para ver o conjunto inteiro."
else x=C.dHs(p.d,p.r,new A.aK(Date.now(),0,!1)).length!==0?"Nenhuma not\xedcia neste dia.":"Nenhuma not\xedcia publicada no momento."}x=A.d(x,o,o,o,o,o,Ac.av4,B.I,o,o)
t=B.bj.j(0.2)
s=A.p(999)
r=A.p(999)
q=A.p(999)
return A.r(o,A.x(A.a([D.a3Q,B.z,x,B.z,A.aX(!1,B.H,!0,s,A.az(!1,r,!0,A.r(o,D.efI,B.h,o,o,new A.u(o,o,A.ah(B.d7.j(0.35),1),q,o,o,B.k),o,o,o,o,B.lk,o,o,o),o,!0,o,o,o,o,o,o,o,o,o,o,o,p.gbpm(),o,o,o,o,o,o,o),B.h,t,0,o,o,o,o,o,B.S)],y.p),B.j,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(B.y,o,u,w,o,o,B.k),o,o,o,o,F.a0v,o,o,o)}x=v.length
return A.nP(o,B.G,new A.kA(d>=1280?4:3,16,16,1,262),new C.cZH(p,v),x,o,o,B.cZ,!0)},
bhI(d){var x,w,v,u,t=null,s=this.aEv(d),r=A.p(16),q=A.p(16),p=A.p(16),o=A.ah(D.Lj,1),n=E.dJ1(E.GK(d.d,d.r,d.f),720,A.r(t,D.aPc,B.h,t,t,D.aIG,t,t,t,t,t,t,t,t)),m=B.C.j(0.75),l=A.p(999),k=A.ah(B.f.j(0.15),1)
l=A.be(t,A.r(t,A.d(d.e.toUpperCase(),t,t,t,t,t,D.dYV,t,t,t),B.h,t,t,new A.u(m,t,k,l,t,t,B.k),t,t,t,t,L.ur,t,t,t),t,t,10,t,10,t)
m=s?B.aj.j(0.2):B.C.j(0.6)
k=A.p(999)
x=A.ah(s?H.bB.j(0.5):B.f.j(0.3),1)
w=y.p
v=A.a([],w)
if(s)v.push(D.bsm)
else v.push(A.r(t,t,B.h,t,t,F.Wy,t,6,t,t,t,t,t,6))
v.push(B.bx)
u=s?"LIDO":"N\xc3O LIDO"
v.push(A.d(u,t,t,t,t,t,A.ae(t,t,s?I.fG:B.f.j(0.85),t,t,t,t,t,t,t,t,9.5,t,t,B.Y,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t))
u=d.w
return A.aX(!1,B.H,!0,r,A.az(!1,q,!0,A.r(t,A.x(A.a([new A.aa(t,160,new A.aN(B.U,t,B.bZ,B.v,A.a([n,l,A.be(t,A.r(t,A.M(v,B.j,t,B.d,B.E,0,t,t),B.h,t,t,new A.u(m,t,x,k,t,t,B.k),t,t,t,t,N.fd,t,t,t),t,t,t,10,10,t)],w),t),t),A.Z(new A.C(B.ac,A.x(A.a([A.Z(A.d(d.b,t,3,B.w,t,t,A9.aw9,t,t,t),1),A.M(A.a([D.bx9,B.bx,A.d(B.b.aN(B.m.n(A.d8(u)),2,"0")+" de "+A4.yX[A.cB(u)-1],t,t,t,t,t,D.e4M,t,t,t),B.bE,D.bpI],w),B.j,t,B.d,B.e,0,t,t)],w),B.n,t,B.d,B.e,0,B.i),t),1)],w),B.av,t,B.d,B.e,0,B.i),B.a1,t,t,new A.u(t,t,o,p,t,t,B.k),t,t,t,t,t,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cZE(this,d),t,t,t,t,t,t,t),B.h,B.y,0,t,t,t,t,t,B.S)},
bMc(){var x=this,w=null,v=y.p,u=A.Z(A.x(A.a([A.M(A.a([A.r(w,w,B.h,w,w,new A.u(B.o,w,w,A.p(999),w,w,B.k),w,20,w,w,w,w,w,3),B.ad,D.ebE],v),B.j,w,B.d,B.e,0,w,w),B.aa,D.dfD],v),B.n,w,B.d,B.e,0,B.i),1),t=B.f.j(0.1),s=A.p(999),r=A.p(999),q=A.p(999),p=A.ah(B.f.j(0.1),1),o=x.z,n=A.d(o?"Ver menos":"Ver todos",w,w,w,w,w,P.fA,w,w,w)
u=A.a([A.M(A.a([u,A.aX(!1,B.H,!0,s,A.az(!1,r,!0,A.r(w,A.M(A.a([n,B.bx,A.al(o?A6.qW:B.bX,B.f,w,w,w,14)],v),B.j,w,B.d,B.E,0,w,w),B.h,w,w,new A.u(w,w,p,q,w,w,B.k),w,w,w,w,B.fb,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.cZM(x),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.S)],v),B.n,w,B.d,B.e,0,w,w),B.J],v)
if(x.z)for(t=J.aj(x.f);t.t();)B.c.v(u,A.a([x.bAf(t.gC(t)),B.X],v))
else u.push(new A.aa(w,372,A2.fO(!0,180,w,new C.cZN(x),J.aq(x.f),w,w,w,w,B.F,new C.cZO(),!1),w))
return A.x(u,B.av,w,B.d,B.e,0,B.i)},
axu(d,e){var x,w=null,v=d.d
if(!B.b.O(v,"http")){x=d.e
v=x.length!==0&&B.b.O(B.c.gN(x),"http")?B.c.gN(x):""}if(v.length===0)return A.r(w,D.aPJ,B.h,B.y,w,w,w,e,w,w,w,w,w,w)
return A.hG(v,B.x,720,new C.cZs(e),B.aV,!1,e,w,w,w,w,B.ci,1/0)},
bgF(d){return this.axu(d,null)},
bhM(d){var x,w,v,u=null,t=A.p(16),s=A.ah(B.f.j(0.12),1),r=y.p,q=A.a([this.bgF(d)],r)
if(d.gaW7()>1){x=B.C.j(0.75)
w=A.p(999)
v=A.ah(B.f.j(0.15),1)
q.push(A.be(u,A.r(u,A.M(A.a([D.bsV,B.bx,A.d(""+d.gaW7(),u,u,u,u,u,A3.lM,u,u,u)],r),B.j,u,B.d,B.E,0,u,u),B.h,u,u,new A.u(x,u,v,w,u,u,B.k),u,u,u,u,B.fJ,u,u,u),u,u,u,10,10,u))}t=A.a([A.r(u,new A.aN(B.U,u,B.bZ,B.v,q,u),B.a1,u,u,new A.u(B.y,u,s,t,u,u,B.k),u,325,u,u,u,u,u,u),B.M,A.d(d.b,u,1,B.w,u,u,B.hd,u,u,u)],r)
s=d.c
if(s.length!==0)t.push(A.d(s,u,1,B.w,u,u,D.dZ2,u,u,u))
return new A.aa(260,u,A.az(!1,u,!0,A.x(t,B.n,u,B.d,B.e,0,B.i),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.cZF(this,d),u,u,u,u,u,u,u),u)},
bAf(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.as.h(0,d.a),h=i===!0
i=A.p(16)
x=A.p(16)
w=A.p(16)
v=A.ah(B.f.j(0.1),1)
u=A.p(12)
t=A.ah(B.f.j(0.1),1)
u=A.r(j,k.axu(d,80),B.a1,j,j,new A.u(B.y,j,t,u,j,j,B.k),j,80,j,j,j,j,j,64)
t=y.p
s=A.a([A.d(d.b,j,1,B.w,j,j,R.er,j,j,j)],t)
r=d.c
if(r.length!==0)B.c.v(s,A.a([B.aF,A.d(r,j,1,B.w,j,j,D.AS,j,j,j)],t))
s=A.Z(A.x(s,B.n,j,B.d,B.e,0,B.i),1)
r=h?B.aj.j(0.2):B.f.j(0.05)
q=A.p(999)
p=A.p(999)
o=A.p(999)
n=A.ah(h?H.bB.j(0.5):B.f.j(0.15),1)
m=h?B.cX:Ad.yB
m=A.al(m,h?H.bB:B.f.j(0.45),j,j,j,14)
l=h?"Visto":"N\xe3o visto"
return A.aX(!1,B.H,!0,i,A.az(!1,x,!0,A.r(j,A.M(A.a([u,B.cf,s,B.V,A.aX(!1,B.H,!0,q,A.az(!1,p,!0,A.r(j,A.M(A.a([m,B.aS,A.d(l,j,j,j,j,j,A.ae(j,j,h?I.fG:A.d9(2365587455),j,j,j,j,j,j,j,j,11,j,j,B.p,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],t),B.j,j,B.d,B.E,0,j,j),B.h,j,j,new A.u(j,j,n,o,j,j,B.k),j,j,j,j,B.fb,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.cZI(k,d),j,j,j,j,j,j,j),B.h,r,0,j,j,j,j,j,B.S)],t),B.j,j,B.d,B.e,0,j,j),B.h,j,j,new A.u(j,j,v,w,j,j,B.k),j,j,j,j,B.ho,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.cZJ(k,d),j,j,j,j,j,j,j),B.h,B.y,0,j,j,j,j,j,B.S)}}
C.Sz.prototype={
K(){return new C.aLq()},
bVE(d){return this.e.$1(d)}}
C.aLq.prototype={
a2(){this.a7()
this.oX()},
oX(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$oX=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
q=s.a
x=7
return A.b(q.bVE(q.c),$async$oX)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.ccF(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.ccG(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$oX,w)},
A(d){var x,w,v,u=this,t=null,s=u.a.c,r=A.ac(d,B.T,y.w).w,q=s.f,p=y.p,o=A.a([E.dJ1(E.GK(s.d,s.r,q),1080,A.r(t,D.aPV,B.h,t,t,D.aJx,t,t,t,t,t,t,t,t)),D.b_l],p),n=B.d7.j(0.2),m=A.p(999),l=A.ah(G.cT.j(0.35),1)
m=A.r(t,A.d(s.e.toUpperCase(),t,t,t,t,t,D.dUH,t,t,t),B.h,t,t,new A.u(n,t,l,m,t,t,B.k),t,t,t,t,L.ur,t,t,t)
l=B.aj.j(0.2)
n=A.p(999)
x=A.ah(H.bB.j(0.5),1)
u.a.toString
w=A.al(Q.dp,I.fG,t,t,t,12)
v=s.w
v=A.a([A.cv(B.az,A.a([m,A.r(t,A.M(A.a([w,B.bx,A.d("LIDO",t,t,t,t,t,A.ae(t,t,A.d9(4285458359),t,t,t,t,t,t,t,t,9.5,t,t,B.Y,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t)],p),B.j,t,B.d,B.E,0,t,t),B.h,t,t,new A.u(l,t,x,n,t,t,B.k),t,t,t,t,N.fd,t,t,t),A.M(A.a([D.bpB,B.bx,A.d(B.b.aN(B.m.n(A.d8(v)),2,"0")+" de "+B.jm[A.cB(v)-1]+" de "+A.cH(v),t,t,t,t,t,D.AS,t,t,t)],p),B.j,t,B.d,B.E,0,t,t)],p),B.fm,t,8,8),B.J,A.d(s.b,t,t,t,t,t,D.dXz,t,t,t),B.J],p)
n=u.d
if(n!=null&&n.length!==0)v.push(new E.adL(n,16,t))
else if(u.e)v.push(D.eeI)
else{n=s.c
v.push(A.d(n.length===0?"Confira a \xedntegra desta not\xedcia jur\xeddica clicando no link abaixo.":n,t,t,t,t,t,D.dYQ,t,t,t))}if(B.b.O(q,"http"))B.c.v(v,A.a([B.aE,A.aX(!1,B.H,!0,A.p(12),A.az(!1,A.p(12),!0,D.df2,t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.ccH(s),t,t,t,t,t,t,t),B.h,B.bj,0,t,t,t,t,t,B.S)],p))
v.push(B.bq)
q=A.bo(!0,t,A.a([new A.aa(t,224,new A.aN(B.U,t,B.bZ,B.v,o,t),t),new A.C(B.c9,A.x(v,B.n,t,B.d,B.e,0,B.i),t)],p),t,t,B.W,t,t,B.B,!0)
o=B.C.j(0.6)
n=B.f.j(0.2)
return new A.bW(B.b4,t,t,A.r(t,new A.aN(B.U,t,B.Z,B.v,A.a([q,A.be(t,A.aX(!1,B.H,!0,t,A.az(!1,t,!0,D.atB,B.b1,!0,t,t,t,t,t,t,t,t,t,t,t,new C.ccI(d),t,t,t,t,t,t,t),B.h,o,0,t,t,new A.hf(0,new A.as(n,1,B.D,-1)),t,t,B.S),t,t,t,16,16,t)],p),t),B.a1,t,new A.aC(0,672,0,r.a.b*0.92),D.aIB,t,t,t,t,t,t,t,t),t)}}
C.yY.prototype={
K(){return new C.aFE()}}
C.aFE.prototype={
gbFh(){var x=this.a.c.e,w=A.a2(x).i("R<1>"),v=A.G(new A.R(x,new C.bTE(),w),w.i("J.E"))
if(v.length!==0)return v
x=this.a.c.d
if(B.b.O(x,"http"))return A.a([x],y.s)
return B.t},
A(d){var x=this,w=null,v=x.a.c,u=x.gbFh(),t=y.p,s=A.a([A.d(v.b,w,1,B.w,w,w,R.er,w,w,w)],t),r=v.c
if(r.length!==0)s.push(A.d(r,w,1,B.w,w,w,D.dYS,w,w,w))
s=A.Z(A.x(s,B.n,w,B.d,B.e,0,B.i),1)
r=B.f.j(0.1)
t=A.a([A.r(w,A.M(A.a([s,B.V,A.aX(!1,B.H,!0,w,A.az(!1,w,!0,D.atB,B.b1,!0,w,w,w,w,w,w,w,w,w,w,w,x.a.d,w,w,w,w,w,w,w),B.h,r,0,w,w,B.b1,w,w,B.S)],t),B.j,w,B.d,B.e,0,w,w),B.h,w,w,D.aII,w,w,w,w,D.b3c,w,w,w)],t)
s=u.length
if(s>1){r=x.d
t.push(A.fn(B.f.j(0.12),w,w,w,3,w,w,(r+1)/s,Ae.VF))}s=u.length
t.push(A.Z(s===0?D.aP9:A.Po(!1,B.v,w,new C.bTH(u),s,w,new C.bTI(x),!0,B.F),1))
s=u.length
if(s>1)t.push(new A.C(D.b2i,A.d(""+(x.d+1)+" de "+s,w,w,w,w,w,D.AS,w,w,w),w))
return A.aX(!1,B.H,!0,w,A.x(t,B.j,w,B.d,B.e,0,B.i),B.h,K.Cw,0,w,w,w,w,w,B.S)}}
var z=a.updateTypes(["A(hN)","vE(aU<c,o>)","o(vE,vE)","o(hN,hN)","a9<~>()","Sz(D)","yY(D,cd<U>,cd<U>)","a9<c?>(hN)"])
C.dDQ.prototype={
$1(d){return new C.vE(d.a,d.b)},
$S:z+1}
C.dDR.prototype={
$2(d,e){return B.b.ac(e.a,d.a)},
$S:z+2}
C.dGb.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.dGc.prototype={
$1(d){var x=d.f
return x.length===0||this.a.E(0,x)},
$S:z+0}
C.dGd.prototype={
$2(d,e){return e.w.ac(0,d.w)},
$S:z+3}
C.cZA.prototype={
$0(){var x=this.a
x.x=!0
x.y=!1},
$S:0}
C.cZB.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cZC.prototype={
$0(){var x=this.a
x.x=!1
x.y=J.bD(x.e)},
$S:0}
C.cZD.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.cZx.prototype={
$0(){var x=this.a
x.x=!0
x.y=!1},
$S:0}
C.cZy.prototype={
$0(){var x=this.a
x.e=this.b
x.x=!1},
$S:0}
C.cZz.prototype={
$0(){var x=this.a
x.x=!1
x.y=!0},
$S:0}
C.cZv.prototype={
$0(){var x=this,w=x.b
if(w!=null)x.a.Q=J.bB(y.j.a(B.R.bu(0,w,null)),new C.cZt(),y.N).dd(0)
w=x.c
if(w!=null)x.a.as=J.mj(y.f.a(B.R.bu(0,w,null)),new C.cZu(),y.N,y.y)},
$S:0}
C.cZt.prototype={
$1(d){return A.n(d)},
$S:24}
C.cZu.prototype={
$2(d,e){return new A.aU(A.n(d),J.B(e,!0),y.k)},
$S:428}
C.cZw.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cZK.prototype={
$0(){var x=this.a,w=A.cl(x.Q,y.N)
w.E(0,this.b.gUI())
return x.Q=w},
$S:0}
C.cZl.prototype={
$0(){var x=this.a,w=A.c9(x.as,y.N,y.y)
w.m(0,this.b.a,this.c)
return x.as=w},
$S:0}
C.cZi.prototype={
$1(d){this.a.a.toString
return new C.Sz(this.b,!0,C.eMV(),null)},
$S:z+5}
C.cZk.prototype={
$3(d,e,f){return new C.yY(this.a,new C.cZj(d),null)},
$C:"$3",
$R:3,
$S:z+6}
C.cZj.prototype={
$0(){return A.ad(this.a,!1).bZ()},
$S:0}
C.cZP.prototype={
$0(){var x,w=this.a.at,v=w.f
if(v.length===0)return
x=w.gbk(0).at
x.toString
v=B.c.gd3(v).Q
v.toString
w.eI(B.l.U(x+this.b,0,v),B.d9,B.cM)},
$S:0}
C.cZr.prototype={
$0(){var x=this.a
x.l(new C.cZq(x))
x.GO()},
$S:0}
C.cZq.prototype={
$0(){return this.a.r=""},
$S:0}
C.cZp.prototype={
$0(){var x=this.a
x.l(new C.cZo(x,this.b))
x.GO()},
$S:0}
C.cZo.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.cZn.prototype={
$0(){var x=this.a
return x.l(new C.cZm(x,this.b))},
$S:0}
C.cZm.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cZG.prototype={
$2(d,e){var x=null,w=A.p(16),v=A.ah(D.Lj,1),u=y.p
return A.r(x,A.x(A.a([A.r(x,x,B.h,B.f.j(0.06),x,x,x,160,x,x,x,x,x,x),new A.C(B.ac,A.x(A.a([A.r(x,x,B.h,x,x,new A.u(B.f.j(0.08),x,x,A.p(4),x,x,B.k),x,14,x,x,x,x,x,x),B.M,A.rL(B.x,A.r(x,x,B.h,x,x,new A.u(B.f.j(0.08),x,x,A.p(4),x,x,B.k),x,14,x,x,x,x,x,x),x,0.66)],u),B.n,x,B.d,B.e,0,B.i),x)],u),B.av,x,B.d,B.e,0,B.i),B.h,x,x,new A.u(B.y,x,v,w,x,x,B.k),x,x,x,x,x,x,x,x)},
$S:128}
C.cZH.prototype={
$2(d,e){return this.a.bhI(this.b[e])},
$S:23}
C.cZE.prototype={
$0(){return this.a.b9s(this.b)},
$S:0}
C.cZM.prototype={
$0(){var x=this.a
return x.l(new C.cZL(x))},
$S:0}
C.cZL.prototype={
$0(){var x=this.a
return x.z=!x.z},
$S:0}
C.cZO.prototype={
$2(d,e){return B.cf},
$S:11}
C.cZN.prototype={
$2(d,e){var x=this.a
return x.bhM(J.w(x.f,e))},
$S:23}
C.cZs.prototype={
$3(d,e,f){var x=null
return A.r(x,D.aPl,B.h,B.y,x,x,x,this.a,x,x,x,x,x,x)},
$S:41}
C.cZF.prototype={
$0(){return this.a.aAZ(this.b)},
$S:0}
C.cZJ.prototype={
$0(){return this.a.aAZ(this.b)},
$S:0}
C.cZI.prototype={
$0(){return this.a.BX(this.b)},
$S:0}
C.ccF.prototype={
$0(){var x=this.a
x.d=this.b
x.e=!1},
$S:0}
C.ccG.prototype={
$0(){return this.a.e=!1},
$S:0}
C.ccH.prototype={
$0(){return A.iW(A.d6(this.a.f,0,null),B.ec,null)},
$S:0}
C.ccI.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.bTE.prototype={
$1(d){return B.b.O(d,"http")},
$S:1}
C.bTI.prototype={
$1(d){var x=this.a
return x.l(new C.bTF(x,d))},
$S:29}
C.bTF.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bTH.prototype={
$2(d,e){var x=null
return A.aR(new A.b4(A7.tB,A.hG(this.a[e],B.x,1120,new C.bTG(),B.cQ,!1,x,x,x,x,x,B.ci,x),x),x,x,x)},
$S:427}
C.bTG.prototype={
$3(d,e,f){return D.boT},
$S:121};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eMV","dFV",7)
w(C.amq.prototype,"gbpm","oX",4)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.vE,A.Q)
w(A.bY,[C.dDQ,C.dGb,C.dGc,C.cZt,C.cZi,C.cZk,C.cZs,C.bTE,C.bTI,C.bTG])
w(A.cK,[C.dDR,C.dGd,C.cZu,C.cZG,C.cZH,C.cZO,C.cZN,C.bTH])
w(A.X,[C.Kp,C.Sz,C.yY])
w(A.a7,[C.amq,C.aLq,C.aFE])
w(A.ck,[C.cZA,C.cZB,C.cZC,C.cZD,C.cZx,C.cZy,C.cZz,C.cZv,C.cZw,C.cZK,C.cZl,C.cZj,C.cZP,C.cZr,C.cZq,C.cZp,C.cZo,C.cZn,C.cZm,C.cZE,C.cZM,C.cZL,C.cZF,C.cZJ,C.cZI,C.ccF,C.ccG,C.ccH,C.ccI,C.bTF])})()
A.bF(b.typeUniverse,JSON.parse('{"Sz":{"X":[],"m":[]},"Kp":{"X":[],"m":[]},"amq":{"a7":["Kp"]},"aLq":{"a7":["Sz"]},"yY":{"X":[],"m":[]},"aFE":{"a7":["yY"]}}'))
var y=(function rtii(){var x=A.K
return{b:x("vE"),O:x("q<F>"),g:x("q<aK>"),T:x("q<a9<@>>"),R:x("q<fM>"),t:x("q<V<c,@>>"),s:x("q<c>"),p:x("q<m>"),Y:x("L<vE>"),a:x("L<hN>"),j:x("L<@>"),k:x("aU<c,A>"),P:x("V<c,@>"),f:x("V<@,@>"),w:x("d5"),U:x("hN"),K:x("Q"),N:x("c"),W:x("z<c>"),y:x("A"),z:x("@"),S:x("o"),u:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aHI=new A.aC(0,1/0,38,1/0)
D.aHU=new A.aC(52,1/0,0,1/0)
D.aHW=new A.aC(0,1/0,215,235)
D.aST=new A.F(1,0.043137254901960784,0.09803921568627451,0.17254901960784313,B.q)
D.aIm=new A.u(D.aST,null,null,B.f3,X.ve,null,B.k)
D.aUZ=new A.F(0.14901960784313725,1,1,1,B.q)
D.Kb=new A.as(D.aUZ,1,B.D,-1)
D.aH1=new A.bq(D.Kb,D.Kb,B.A,D.Kb)
D.aIB=new A.u(B.y,null,D.aH1,Y.i0,null,null,B.k)
D.Yc=new A.F(0.2,0.1450980392156863,0.38823529411764707,0.9215686274509803,B.q)
D.cmU=x([D.Yc,B.y],y.O)
D.bYw=new A.aY(B.aN,B.b2,B.Q,D.cmU,null,null)
D.aIG=new A.u(null,null,null,null,null,D.bYw,B.k)
D.aGW=new A.bq(B.A,B.A,B.x5,B.A)
D.aII=new A.u(K.Cw,null,D.aGW,null,null,null,B.k)
D.cGK=x([D.Yc,O.CD],y.O)
D.bXO=new A.aY(B.aN,B.b2,B.Q,D.cGK,null,null)
D.aJx=new A.u(null,null,null,null,null,D.bXO,B.k)
D.ot=new A.F(0.5490196078431373,1,1,1,B.q)
D.dXH=new A.t(!0,D.ot,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.egT=new A.E("Este post ainda n\xe3o tem slides publicados na base.",null,D.dXH,B.I,null,null,null,null,null,null,null)
D.dfg=new A.C(A5.iI,D.egT,null)
D.aP9=new A.cV(B.x,null,null,D.dfg,null)
D.Yb=new A.F(0.6,0.3764705882352941,0.6470588235294118,0.9803921568627451,B.q)
D.a3Q=new A.a4(B.ea,32,D.Yb,null,null,null)
D.aPc=new A.cV(B.x,null,null,D.a3Q,null)
D.br3=new A.a4(B.Ei,28,B.oE,null,null,null)
D.aPl=new A.cV(B.x,null,null,D.br3,null)
D.boX=new A.a4(S.ji,32,B.oE,null,null,null)
D.aPJ=new A.cV(B.x,null,null,D.boX,null)
D.bwf=new A.a4(B.ea,40,D.Yb,null,null,null)
D.aPV=new A.cV(B.x,null,null,D.bwf,null)
D.Lj=new A.F(0.0784313725490196,1,1,1,B.q)
D.cN_=x([B.k9,B.K,O.CD],y.O)
D.bXl=new A.aY(B.aR,B.b4,B.Q,D.cN_,B.yY,null)
D.aIK=new A.u(null,null,null,null,null,D.bXl,B.k)
D.b_l=new A.co(D.aIK,B.aH,null,null)
D.b2i=new A.O(0,8,0,20)
D.a_O=new A.O(13,0,0,0)
D.b3c=new A.O(16,12,16,10)
D.e0u=new A.t(!0,B.n4,null,"PlayfairDisplay",null,null,14,null,B.bA,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ej4=new A.E("Principais decis\xf5es, julgamentos e atualiza\xe7\xf5es do Direito brasileiro.",null,D.e0u,null,null,null,null,null,null,null,null)
D.b6P=new A.aO(1,B.P,D.ej4,null)
D.boT=new A.a4(B.Ei,40,B.oE,null,null,null)
D.bpB=new A.a4(T.NV,14,D.ot,null,null,null)
D.boN=new A.af(985170,"MaterialIcons",!1)
D.bpI=new A.a4(D.boN,16,G.cT,null,null,null)
D.bsm=new A.a4(Q.dp,12,I.fG,null,null,null)
D.bsC=new A.a4(B.iL,16,G.cT,null,null,null)
D.bsV=new A.a4(S.ji,14,B.o,null,null,null)
D.bvC=new A.a4(B.ea,36,B.bs,null,null,null)
D.Yl=new A.F(0.45098039215686275,1,1,1,B.q)
D.bx9=new A.a4(T.NV,14,D.Yl,null,null,null)
D.csT=x([],A.K("q<vE>"))
D.eeS=new A.E("Ler mat\xe9ria original",null,P.fA,null,null,null,null,null,null,null,null)
D.bpp=new A.a4(A1.hr,14,B.f,null,null,null)
D.cDu=x([D.eeS,B.O,D.bpp],y.p)
D.dHb=new A.aV(B.F,B.d,B.E,B.j,null,B.i,null,0,D.cDu,null)
D.df2=new A.C(Aa.jP,D.dHb,null)
D.AS=new A.t(!0,D.ot,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7E=new A.E("Toque para passar os slides estilo carrossel",null,D.AS,null,null,null,null,null,null,null,null)
D.dfD=new A.C(D.a_O,D.e7E,null)
D.aUo=new A.F(0.9411764705882353,0.043137254901960784,0.09803921568627451,0.17254901960784313,B.q)
D.aSe=new A.F(0.5490196078431373,0.11372549019607843,0.3058823529411765,0.8470588235294118,B.q)
D.aVr=new A.F(0.8784313725490196,0.03137254901960784,0.07058823529411765,0.1411764705882353,B.q)
D.cAf=x([D.aUo,D.aSe,D.aVr],y.O)
D.bXw=new A.aY(B.aN,B.b2,B.Q,D.cAf,B.dF,null)
D.aIZ=new A.u(null,null,null,null,null,D.bXw,B.k)
D.b_h=new A.co(D.aIZ,B.aH,null,null)
D.drn=new A.e0(0,0,0,0,null,null,D.b_h,null)
D.aJZ=new A.u(B.d7,null,null,null,null,null,B.af)
D.b_C=new A.co(D.aJZ,B.aH,null,null)
D.dOw=new A.aa(6,6,D.b_C,null)
D.drN=new A.e0(null,-2,-4,null,null,null,D.dOw,null)
D.atB=new A.aa(40,40,B.OX,null)
D.dOq=new A.aa(null,36,null,null)
D.dUH=new A.t(!0,B.hK,null,null,null,null,11,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXz=new A.t(!0,B.f,null,null,null,null,24,B.an,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYQ=new A.t(!0,B.qc,null,null,null,null,15,null,null,null,null,null,1.65,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYS=new A.t(!0,D.ot,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYV=new A.t(!0,B.hK,null,null,null,null,10,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZ2=new A.t(!0,D.ot,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4M=new A.t(!0,D.Yl,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dTX=new A.t(!0,B.f,null,"PlayfairDisplay",null,null,32,B.Y,B.bA,null,null,null,1,null,null,null,null,null,null,null,null,null,B.aaW,null,null,null)
D.ebp=new A.E("Feed Jur\xeddico",null,D.dTX,null,null,null,null,null,null,null,null)
D.avj=new A.t(!0,B.f,null,null,null,null,20,B.an,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebE=new A.E("POSTS RESUMIDOS",null,D.avj,null,null,null,null,null,null,null,null)
D.e0P=new A.t(!0,B.xu,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeI=new A.E("Carregando a not\xedcia completa...",null,D.e0P,null,null,null,null,null,null,null,null)
D.e1R=new A.t(!0,B.hK,null,null,null,null,10,B.Y,null,2.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eeV=new A.E("EM TEMPO REAL",null,D.e1R,null,null,null,null,null,null,null,null)
D.e00=new A.t(!0,B.hK,null,null,null,null,12,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efI=new A.E("Tentar de novo",null,D.e00,null,null,null,null,null,null,null,null)
D.ehj=new A.E("NOT\xcdCIAS JUR\xcdDICAS",null,D.avj,null,null,null,null,null,null,null,null)
D.f8o=new A.z("feed-desktop-alternancia-areas",y.W)})()};
(a=>{a["zvCrfgWcFe0WvMR5NT8xRT6cE9s="]=a.current})($__dart_deferred_initializers__);