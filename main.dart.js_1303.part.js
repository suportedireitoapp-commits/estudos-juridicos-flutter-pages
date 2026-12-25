((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,M,U,V,W,E,F,N,C={
eIC(d){var x=d==null?null:B.b.q(J.a2(d))
return x==null?"":x},
eJ6(d){var x,w,v,u,t,s=A.H(y.N,y.S)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.I)(d),++w){v=d[w].hS()
u=""+v.gdV()+"-"+B.b.aN(B.m.n(v.ge4()),2,"0")+"-"+B.b.aN(B.m.n(v.gek()),2,"0")
v=s.h(0,u)
s.m(0,u,(v==null?0:v)+1)}x=s.$ti.i("bt<1,2>")
x=A.eU(new A.bt(s,x),new C.dDG(),x.i("J.E"),y.b)
t=A.G(x,A.N(x).i("J.E"))
B.c.b9(t,new C.dDH())
return t},
dHd(d,e,f){if(e!=null)return e
return E.x7(f)},
dFN(){var x=0,w=A.l(y.Y),v,u,t,s,r,q,p
var $async$dFN=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:p=$.b_().b
p===$&&A.f()
x=3
return A.b(p.a0("noticias_juridicas").aD(0,"data_publicacao").r1("data_publicacao","is",null).cc(0,"data_publicacao",!1).bB(800).aF(0,B.bf),$async$dFN)
case 3:u=e
t=A.a([],y.g)
for(p=J.dx(u,y.P),s=A.N(p),p=new A.bi(p,p.gD(p),s.i("bi<b0.E>")),s=s.i("b0.E");p.t();){r=p.d
r=J.w(r==null?s.a(r):r,"data_publicacao")
r=r==null?null:B.b.q(J.a2(r))
q=A.en(r==null?"":r)
if(q!=null)t.push(q)}v=C.eJ6(t)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$dFN,w)},
e8q(d,e,f){var x,w,v,u,t="data_publicacao",s=$.b_().b
s===$&&A.f()
x=s.a0("noticias_juridicas").aD(0,d).cc(0,t,!1)
s=f==null
if(!s)x=x.a9("fonte",f)
if(e.length!==0){w=A.Di(e+"T00:00:00")
v=w.ep(864e8)
u=x.as1(t,w.cS().c4()).ccD(t,v.cS().c4())
x=u.bB(s?24:12)}else x=x.bB(s?12:8)
return x.aF(0,B.bf)},
aZF(d){return C.eKF(d)},
eKF(d){var x=0,w=A.l(y.a),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aZF=A.h(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:g=null
u=4
s=A.a([],y.T)
for(m=0;m<3;++m){r=F.adv[m]
J.be(s,C.e8q("id, titulo, imagem_url, categoria, data_publicacao, resumo, fonte, link, conteudo_md",d,r))}x=7
return A.b(A.eA(s,!1,y.z),$async$aZF)
case 7:q=a0
p=A.a([],y.t)
for(s=J.aj(q),l=y.j,k=y.P;s.t();){o=s.gC(s)
J.ei(p,J.dx(l.a(o),k))}g=p
u=2
x=6
break
case 4:u=3
f=t.pop()
x=8
return A.b(C.e8q("id, titulo, imagem_url, categoria, data_publicacao, resumo, link, conteudo_md",d,null),$async$aZF)
case 8:n=a0
i=J.dx(y.j.a(n),y.P)
g=i
x=6
break
case 3:x=2
break
case 6:s=J.bB(g,E.eci(),y.U).bE(0,new C.dG1())
p=s.$ti.i("S<J.E>")
h=A.G(new A.S(s,new C.dG2(A.au(y.N)),p),p.i("J.E"))
B.c.b9(h,new C.dG3())
v=h
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$aZF,w)},
dFL(d){return C.eKz(d)},
eKz(d){var x=0,w=A.l(y.u),v,u,t,s,r
var $async$dFL=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:s=$.b_().b
s===$&&A.f()
r=J
x=3
return A.b(s.a0("noticias_juridicas").aD(0,"conteudo_md").a9("id",d.gUQ()).bB(1).aF(0,B.bf),$async$dFL)
case 3:u=r.dx(f,y.P)
if(u.gD(u)===0){v=null
x=1
break}t=C.eIC(J.w(u.gN(u),"conteudo_md"))
v=t.length===0?null:t
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$dFL,w)},
ewR(d){return new C.Ko(d,null)},
eyM(d,e){return new C.yZ(e,d,null)},
vD:function vD(d,e){this.a=d
this.b=e},
dDG:function dDG(){},
dDH:function dDH(){},
dG1:function dG1(){},
dG2:function dG2(d){this.a=d},
dG3:function dG3(){},
Ko:function Ko(d,e){this.c=d
this.a=e},
amh:function amh(d,e,f,g,h,i,j){var _=this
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
cZ4:function cZ4(d){this.a=d},
cZ5:function cZ5(d,e){this.a=d
this.b=e},
cZ6:function cZ6(d){this.a=d},
cZ7:function cZ7(d,e){this.a=d
this.b=e},
cZ1:function cZ1(d){this.a=d},
cZ2:function cZ2(d,e){this.a=d
this.b=e},
cZ3:function cZ3(d){this.a=d},
cZ_:function cZ_(d,e,f){this.a=d
this.b=e
this.c=f},
cYY:function cYY(){},
cYZ:function cYZ(){},
cZ0:function cZ0(d,e){this.a=d
this.b=e},
cZe:function cZe(d,e){this.a=d
this.b=e},
cYQ:function cYQ(d,e,f){this.a=d
this.b=e
this.c=f},
cYN:function cYN(d,e){this.a=d
this.b=e},
cYP:function cYP(d){this.a=d},
cYO:function cYO(d){this.a=d},
cZj:function cZj(d,e){this.a=d
this.b=e},
cYW:function cYW(d){this.a=d},
cYV:function cYV(d){this.a=d},
cYU:function cYU(d,e){this.a=d
this.b=e},
cYT:function cYT(d,e){this.a=d
this.b=e},
cYS:function cYS(d,e){this.a=d
this.b=e},
cYR:function cYR(d,e){this.a=d
this.b=e},
cZa:function cZa(){},
cZb:function cZb(d,e){this.a=d
this.b=e},
cZ8:function cZ8(d,e){this.a=d
this.b=e},
cZg:function cZg(d){this.a=d},
cZf:function cZf(d){this.a=d},
cZi:function cZi(){},
cZh:function cZh(d){this.a=d},
cYX:function cYX(d){this.a=d},
cZ9:function cZ9(d,e){this.a=d
this.b=e},
cZd:function cZd(d,e){this.a=d
this.b=e},
cZc:function cZc(d,e){this.a=d
this.b=e},
Sx:function Sx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aLf:function aLf(){var _=this
_.d=null
_.e=!0
_.c=_.a=null},
cc3:function cc3(d,e){this.a=d
this.b=e},
cc4:function cc4(d){this.a=d},
cc5:function cc5(d){this.a=d},
cc6:function cc6(d){this.a=d},
yZ:function yZ(d,e,f){this.c=d
this.d=e
this.a=f},
aFs:function aFs(){this.d=0
this.c=this.a=null},
bTH:function bTH(){},
bTL:function bTL(d){this.a=d},
bTI:function bTI(d,e){this.a=d
this.b=e},
bTK:function bTK(d){this.a=d},
bTJ:function bTJ(){}},D,X,K,Y,Z,O,A_,A0,A1,A2,P,Q,L,H,I,R,A3,A4,S,A5,A6,A7,G,A8,A9,Aa,T,Ab,Ac
J=c[1]
A=c[0]
B=c[2]
M=c[656]
U=c[652]
V=c[568]
W=c[657]
E=c[128]
F=c[651]
N=c[456]
C=a.updateHolder(c[42],C)
D=c[650]
X=c[95]
K=c[606]
Y=c[655]
Z=c[654]
O=c[387]
A_=c[661]
A0=c[325]
A1=c[384]
A2=c[632]
P=c[663]
Q=c[413]
L=c[470]
H=c[279]
I=c[340]
R=c[475]
A3=c[454]
A4=c[660]
S=c[476]
A5=c[653]
A6=c[543]
A7=c[221]
G=c[445]
A8=c[244]
A9=c[659]
Aa=c[610]
T=c[664]
Ab=c[662]
Ac=c[658]
C.vD.prototype={}
C.Ko.prototype={
K(){var x=y.N
return new C.amh(D.ctx,F.FL,K.PS,F.mW,A.au(x),A.H(x,y.y),A.i9(0,!0,null,null))}}
C.amh.prototype={
a2(){this.a7()
this.oX()
this.C_()},
p(){this.at.p()
this.a5()},
oX(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$oX=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.cZ4(s))
u=4
s.a.toString
x=7
return A.b(C.dFN(),$async$oX)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cZ5(s,r))
x=8
return A.b(s.GQ(),$async$oX)
case 8:u=2
x=6
break
case 4:u=3
m=t.pop()
if(s.c==null){x=1
break}s.l(new C.cZ6(s))
x=6
break
case 3:x=2
break
case 6:u=10
s.a.toString
x=13
return A.b(X.aZG(),$async$oX)
case 13:q=e
if(s.c!=null)s.l(new C.cZ7(s,q))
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
GQ(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p
var $async$GQ=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.cZ1(s))
u=4
s.a.toString
x=7
return A.b(C.aZF(C.dHd(s.d,s.r,new A.aK(Date.now(),0,!1))),$async$GQ)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cZ2(s,r))
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.l(new C.cZ3(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$GQ,w)},
C_(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$C_=A.h(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bj(),$async$C_)
case 7:r=a4
q=A.bg(J.w(r.a,"noticias_read_v1"))
p=A.bg(J.w(r.a,"vacatio:posts_resumidos_vistos"))
if(s.c==null){x=1
break}s.l(new C.cZ_(s,q,p))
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
a0=d.gaM().e.a
m=a0==null?null:a0.r
if(m==null){x=1
break}x=12
return A.b(d.a0("posts_resumidos_vistos").aD(0,"post_id, visto").a9("user_id",m.a).aF(0,B.bf),$async$C_)
case 12:l=a4
k=A.c9(s.as,y.N,y.y)
j=k
for(k=J.dx(l,y.P),d=A.N(k),k=new A.bi(k,k.gD(k),d.i("bi<b0.E>")),d=d.i("b0.E");k.t();){a0=k.d
i=a0==null?d.a(a0):a0
a0=J.w(i,"post_id")
a0=a0==null?null:B.b.q(J.a2(a0))
if(a0==null)a0=""
J.bo(j,a0,J.A(J.w(i,"visto"),!0))}x=13
return A.b(A.bj(),$async$C_)
case 13:h=a4
x=14
return A.b(h.aP("String","vacatio:posts_resumidos_vistos",B.R.bh(j,null)),$async$C_)
case 14:if(s.c!=null)s.l(new C.cZ0(s,j))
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
return A.k($async$C_,w)},
aEB(d){return this.Q.k(0,d.a)||this.Q.k(0,d.gUQ())},
Pw(d){return this.bBj(d)},
bBj(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Pw=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.aEB(d)){x=1
break}s.l(new C.cZe(s,d))
u=4
x=7
return A.b(A.bj(),$async$Pw)
case 7:r=f
o=s.Q
o=A.G(o,A.N(o).c)
x=8
return A.b(r.aP("String","noticias_read_v1",B.R.bh(o,null)),$async$Pw)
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
return A.k($async$Pw,w)},
BZ(d){return this.bbQ(d)},
bbQ(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$BZ=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=d.a
k=s.as.h(0,l)
j=k!==!0
s.l(new C.cYQ(s,d,j))
u=4
x=7
return A.b(A.bj(),$async$BZ)
case 7:r=f
x=8
return A.b(r.aP("String","vacatio:posts_resumidos_vistos",B.R.bh(s.as,null)),$async$BZ)
case 8:k=$.b_().b
k===$&&A.f()
n=k.gaM().e.a
q=n==null?null:n.r
if(q==null){x=1
break}x=9
return A.b(k.a0("posts_resumidos_vistos").hc(A.a5(["user_id",q.a,"post_id",l,"visto",j,"updated_at",new A.aK(Date.now(),0,!1).cS().c4()],y.N,y.K),"user_id,post_id"),$async$BZ)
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
return A.k($async$BZ,w)},
b9D(d){var x,w=null
this.Pw(d)
x=this.c
x.toString
A.dl(B.J,w,new C.cYN(this,d),w,x,!0,!0,!0,w,w,w,!1,!1,y.H)},
aB4(d){var x=this.as.h(0,d.a)
if(x!==!0)this.BZ(d)
x=this.c
x.toString
A7.GP(B.L,!1,"Fechar post",x,new C.cYP(d),null,B.G,y.H)},
A(d){var x,w,v=this,u=null,t=A.ab(d,B.T,y.w).w.a.a,s=t>=1024?32:24,r=A.bd(u,A.al(B.e9,B.f.j(0.06),u,u,u,120),u,u,u,40,24,u),q=B.d8.j(0.2),p=A.p(999),o=y.p
p=A.r(u,new A.aN(B.V,u,B.a_,B.v,A.a([D.drY,U.aqt,r,new A.B(B.uy,new A.bW(B.a8,u,u,new A.b4(A5.tA,A.x(A.a([D.bw8,B.M,A.r(u,D.efh,B.h,u,u,new A.u(q,u,A.ah(G.cU.j(0.35),1),p,u,u,B.k),u,u,u,u,L.up,u,u,u),B.M,D.ebN,B.X,new A.qA(A.M(A.a([A.r(u,u,B.h,u,u,new A.u(G.cU.j(0.6),u,u,A.p(999),u,u,B.k),u,u,u,u,u,u,u,2),B.ad,D.b7m],o),B.av,u,B.d,B.e,0,u,u),u)],o),B.n,u,B.al,B.e,0,B.i),u),u),u)],o),u),B.a1,u,D.aI6,D.aIy,u,u,u,u,u,u,u,u)
q=A.a([],o)
if(J.cf(v.d))B.c.v(q,A.a([v.bhD(),B.aI],o))
x=C.dHd(v.d,v.r,new A.aK(Date.now(),0,!1))
r=A.M(A.a([A.r(u,u,B.h,u,u,new A.u(B.d8,u,u,A.p(999),u,u,B.k),u,20,u,u,u,u,u,3),B.ad,D.ehG],o),B.j,u,B.d,B.e,0,u,u)
if(x.length===0)w="Not\xedcias do mundo jur\xeddico em tempo real"
else{w=A.Di(x+"T00:00:00")
w="Not\xedcias de "+(Z.rp[B.m.a4(A.ng(w),7)]+", "+A.d9(w)+" de "+B.jm[A.cB(w)-1])}w=A.a([A.Z(A.x(A.a([r,B.aa,new A.B(D.a_I,A.d(w,u,u,u,u,u,D.AN,u,u,u),u)],o),B.n,u,B.d,B.e,0,B.i),1)],o)
v.a.toString
q.push(A.M(w,B.n,u,B.d,B.e,0,u,u))
q.push(B.a6)
q.push(v.bpw())
q.push(B.K)
q.push(v.bs2(t))
if(J.cf(v.f))B.c.v(q,A.a([D.dP2,v.bMq()],o))
return A.r(u,A.bn(!0,u,A.a([p,new A.B(new A.O(s,20,s,48),A.aR(new A.b4(Y.Wt,A.x(q,B.av,u,B.d,B.e,0,B.i),u),u,u,u),u)],o),u,u,B.W,u,u,B.B,!1),B.h,B.L,u,u,u,u,u,u,u,u,u,u)},
bhD(){var x,w,v,u=this,t=null,s=E.x7(new A.aK(Date.now(),0,!1)),r=C.dHd(u.d,u.r,new A.aK(Date.now(),0,!1)),q=u.aJZ(B.uO,-320),p=y.p,o=A.a([u.beO(r.length===0)],p)
for(x=J.aj(u.d);x.t();){w=x.gC(x)
v=w.a
B.c.v(o,A.a([B.aL,u.bpy(w,r===v,v===s)],p))}return A.M(A.a([D.bt7,B.O,q,B.O,A.Z(A.dJ(A.M(o,B.j,t,B.d,B.e,0,t,t),u.at,B.H,t,t,t,t,!1,B.F),1),B.O,u.aJZ(B.bY,320)],p),B.j,t,B.d,B.e,0,t,t)},
aJZ(d,e){var x=null,w=B.f.j(0.05),v=B.f.j(0.1)
return A.aX(!1,B.G,!0,x,A.aA(!1,x,!0,new A.ac(28,28,A.al(d,D.oq,x,x,x,16),x),B.b1,!0,x,x,x,x,x,x,x,x,x,x,x,new C.cZj(this,e),x,x,x,x,x,x,x),B.h,w,0,x,x,new A.hf(0,new A.as(v,1,B.D,-1)),x,x,B.S)},
beO(d){var x=null,w=d?B.bj:B.x,v=A.p(12),u=A.p(12),t=A.p(12),s=A.ah(d?B.d8:B.f.j(0.08),1)
return A.aX(!1,B.G,!0,v,A.aA(!1,u,!0,A.r(x,A.d("TODAS",x,x,x,x,x,A.ae(x,x,d?B.f:D.oq,x,x,x,x,x,x,x,x,11,x,x,B.Y,x,x,!0,x,0.6,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.u(x,x,s,t,x,x,B.k),x,x,x,x,B.ho,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.cYW(this),x,x,x,x,x,x,x),B.h,w,0,x,x,x,x,x,B.S)},
bpy(d,e,f){var x,w,v,u,t=null,s=A.Di(d.a+"T00:00:00"),r=e?B.bj:B.x,q=A.p(12),p=A.p(12),o=A.p(12),n=A.ah(e?B.d8:B.f.j(0.08),1),m=f?"HOJE":M.P9[B.m.a4(A.ng(s),7)]
m=A.d(m,t,t,t,t,t,A.ae(t,t,e?B.f.j(0.85):B.f.j(0.45),t,t,t,t,t,t,t,t,9,t,t,B.Y,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t)
x=A.bz(t,t,t,t,t,t,t,t,t,A.ae(t,t,e?B.f:G.cU,t,t,t,t,t,t,t,t,15,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t),""+A.d9(s))
w=W.a8P[A.cB(s)-1]
x=A.Bm(B.cl,t,t,t,B.e1,t,t,!0,t,A.bz(A.a([x,A.bz(t,t,t,t,t,t,t,t,t,A.ae(t,t,e?B.f.j(0.85):B.f.j(0.45),t,t,t,t,t,t,t,t,9,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t)," "+w)],y.R),t,t,t,t,t,t,t,t,t,t),B.ag,t,t,B.aR,B.bN)
w=d.b
v=w===1?"not\xedcia":"not\xedcias"
u=y.p
u=A.a([A.x(A.a([m,x,A.d(""+w+" "+v,t,t,t,t,t,A.ae(t,t,e?B.f.j(0.8):B.f.j(0.4),t,t,t,t,t,t,t,t,9,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.j,t,B.d,B.E,0,B.i)],u)
if(f&&!e)u.push(D.dsn)
return A.aX(!1,B.G,!0,q,A.aA(!1,p,!0,A.r(t,new A.aN(B.V,t,B.a_,B.h,u,t),B.h,t,D.aI4,new A.u(t,t,n,o,t,t,B.k),t,t,t,t,Ac.h4,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cYU(this,d),t,t,t,t,t,t,t),B.h,r,0,t,t,t,t,t,B.S)},
bpw(){var x,w,v=null,u=y.p,t=A.a([],u)
for(x=0;x<4;++x){w=F.a78[x]
B.c.v(t,A.a([this.bpx(w,J.bG(this.e,E.b1s(w)).gD(0)),B.O],u))}return A.dJ(A.M(t,B.j,v,B.d,B.e,0,v,v),v,B.H,D.f8J,v,v,v,!1,B.F)},
bpx(d,e){var x,w,v=null,u=this.w===d,t=u?B.bj:B.x,s=A.p(999),r=A.p(999),q=A.p(999),p=A.ah(u?B.d8:B.f.j(0.1),1),o=E.arV(d)
o=A.d(o,v,v,v,v,v,A.ae(v,v,u?B.f:D.oq,v,v,v,v,v,v,v,v,12.5,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=u?B.f.j(0.22):B.f.j(0.08)
w=A.p(999)
return A.aX(!1,B.G,!0,s,A.aA(!1,r,!0,A.r(v,A.M(A.a([o,B.aL,A.r(v,A.d(""+e,v,v,v,v,v,A.ae(v,v,u?B.f:B.hI,v,v,v,v,v,v,v,v,11,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),B.h,v,v,new A.u(x,v,v,w,v,v,B.k),v,v,v,v,M.ye,v,v,v)],y.p),B.j,v,B.d,B.E,0,v,v),B.h,v,D.aHU,new A.u(v,v,p,q,v,v,B.k),v,v,v,v,B.us,v,v,v),v,!0,v,v,v,v,new A.z("feed-desktop-area-"+d.b,y.W),v,v,v,v,v,v,new C.cYS(this,d),v,v,v,v,v,v,v),B.h,t,0,v,v,v,v,v,B.S)},
bs2(d){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.x&&J.bE(p.e))return A.nQ(o,B.H,new A.kC(d>=1280?4:3,16,16,1,262),new C.cZa(),8,o,o,B.cY,!0)
x=p.w
w=p.e
if(x===F.mW)v=E.edv(w)
else{x=J.bG(w,E.b1s(x))
v=A.G(x,x.$ti.i("J.E"))}x=p.y
if(x||v.length===0){w=A.p(16)
u=A.ah(D.Le,1)
if(x)x="N\xe3o foi poss\xedvel carregar as not\xedcias agora."
else{x=p.w
if(x!==F.mW)x="Nenhuma not\xedcia de "+E.arV(x)+" neste dia. Toque em Todas para ver o conjunto inteiro."
else x=C.dHd(p.d,p.r,new A.aK(Date.now(),0,!1)).length!==0?"Nenhuma not\xedcia neste dia.":"Nenhuma not\xedcia publicada no momento."}x=A.d(x,o,o,o,o,o,A9.av8,B.I,o,o)
t=B.bj.j(0.2)
s=A.p(999)
r=A.p(999)
q=A.p(999)
return A.r(o,A.x(A.a([D.a3P,B.z,x,B.z,A.aX(!1,B.G,!0,s,A.aA(!1,r,!0,A.r(o,D.eg5,B.h,o,o,new A.u(o,o,A.ah(B.d8.j(0.35),1),q,o,o,B.k),o,o,o,o,B.ll,o,o,o),o,!0,o,o,o,o,o,o,o,o,o,o,o,p.gbpz(),o,o,o,o,o,o,o),B.h,t,0,o,o,o,o,o,B.S)],y.p),B.j,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(B.x,o,u,w,o,o,B.k),o,o,o,o,F.a0s,o,o,o)}x=v.length
return A.nQ(o,B.H,new A.kC(d>=1280?4:3,16,16,1,262),new C.cZb(p,v),x,o,o,B.cY,!0)},
bhU(d){var x,w,v,u,t=null,s=this.aEB(d),r=A.p(16),q=A.p(16),p=A.p(16),o=A.ah(D.Le,1),n=E.dIN(E.GM(d.d,d.r,d.f),720,A.r(t,D.aPp,B.h,t,t,D.aIT,t,t,t,t,t,t,t,t)),m=B.C.j(0.75),l=A.p(999),k=A.ah(B.f.j(0.15),1)
l=A.bd(t,A.r(t,A.d(d.e.toUpperCase(),t,t,t,t,t,D.dZt,t,t,t),B.h,t,t,new A.u(m,t,k,l,t,t,B.k),t,t,t,t,L.up,t,t,t),t,t,10,t,10,t)
m=s?B.aj.j(0.2):B.C.j(0.6)
k=A.p(999)
x=A.ah(s?H.bC.j(0.5):B.f.j(0.3),1)
w=y.p
v=A.a([],w)
if(s)v.push(D.bsS)
else v.push(A.r(t,t,B.h,t,t,F.Wv,t,6,t,t,t,t,t,6))
v.push(B.bB)
u=s?"LIDO":"N\xc3O LIDO"
v.push(A.d(u,t,t,t,t,t,A.ae(t,t,s?I.fH:B.f.j(0.85),t,t,t,t,t,t,t,t,9.5,t,t,B.Y,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t))
u=d.w
return A.aX(!1,B.G,!0,r,A.aA(!1,q,!0,A.r(t,A.x(A.a([new A.ac(t,160,new A.aN(B.V,t,B.c0,B.v,A.a([n,l,A.bd(t,A.r(t,A.M(v,B.j,t,B.d,B.E,0,t,t),B.h,t,t,new A.u(m,t,x,k,t,t,B.k),t,t,t,t,N.fd,t,t,t),t,t,t,10,10,t)],w),t),t),A.Z(new A.B(B.ac,A.x(A.a([A.Z(A.d(d.b,t,3,B.y,t,t,A4.awd,t,t,t),1),A.M(A.a([D.bxH,B.bB,A.d(B.b.aN(B.m.n(A.d9(u)),2,"0")+" de "+A_.yT[A.cB(u)-1],t,t,t,t,t,D.e5g,t,t,t),B.bF,D.bqd],w),B.j,t,B.d,B.e,0,t,t)],w),B.n,t,B.d,B.e,0,B.i),t),1)],w),B.av,t,B.d,B.e,0,B.i),B.a1,t,t,new A.u(t,t,o,p,t,t,B.k),t,t,t,t,t,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cZ8(this,d),t,t,t,t,t,t,t),B.h,B.x,0,t,t,t,t,t,B.S)},
bMq(){var x=this,w=null,v=y.p,u=A.Z(A.x(A.a([A.M(A.a([A.r(w,w,B.h,w,w,new A.u(B.o,w,w,A.p(999),w,w,B.k),w,20,w,w,w,w,w,3),B.ad,D.ec1],v),B.j,w,B.d,B.e,0,w,w),B.aa,D.dgc],v),B.n,w,B.d,B.e,0,B.i),1),t=B.f.j(0.1),s=A.p(999),r=A.p(999),q=A.p(999),p=A.ah(B.f.j(0.1),1),o=x.z,n=A.d(o?"Ver menos":"Ver todos",w,w,w,w,w,O.fB,w,w,w)
u=A.a([A.M(A.a([u,A.aX(!1,B.G,!0,s,A.aA(!1,r,!0,A.r(w,A.M(A.a([n,B.bB,A.al(o?A2.qV:B.bY,B.f,w,w,w,14)],v),B.j,w,B.d,B.E,0,w,w),B.h,w,w,new A.u(w,w,p,q,w,w,B.k),w,w,w,w,B.fb,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.cZg(x),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.S)],v),B.n,w,B.d,B.e,0,w,w),B.K],v)
if(x.z)for(t=J.aj(x.f);t.t();)B.c.v(u,A.a([x.bAt(t.gC(t)),B.X],v))
else u.push(new A.ac(w,372,A8.fU(!0,180,w,new C.cZh(x),J.aq(x.f),w,w,w,w,B.F,new C.cZi(),!1),w))
return A.x(u,B.av,w,B.d,B.e,0,B.i)},
axz(d,e){var x,w=null,v=d.d
if(!B.b.O(v,"http")){x=d.e
v=x.length!==0&&B.b.O(B.c.gN(x),"http")?B.c.gN(x):""}if(v.length===0)return A.r(w,D.aPW,B.h,B.x,w,w,w,e,w,w,w,w,w,w)
return A.hE(v,B.w,720,new C.cYX(e),B.aV,!1,e,w,w,w,w,B.cj,1/0)},
bgR(d){return this.axz(d,null)},
bhY(d){var x,w,v,u=null,t=A.p(16),s=A.ah(B.f.j(0.12),1),r=y.p,q=A.a([this.bgR(d)],r)
if(d.gaWe()>1){x=B.C.j(0.75)
w=A.p(999)
v=A.ah(B.f.j(0.15),1)
q.push(A.bd(u,A.r(u,A.M(A.a([D.btq,B.bB,A.d(""+d.gaWe(),u,u,u,u,u,A1.lL,u,u,u)],r),B.j,u,B.d,B.E,0,u,u),B.h,u,u,new A.u(x,u,v,w,u,u,B.k),u,u,u,u,B.fL,u,u,u),u,u,u,10,10,u))}t=A.a([A.r(u,new A.aN(B.V,u,B.c0,B.v,q,u),B.a1,u,u,new A.u(B.x,u,s,t,u,u,B.k),u,325,u,u,u,u,u,u),B.M,A.d(d.b,u,1,B.y,u,u,B.he,u,u,u)],r)
s=d.c
if(s.length!==0)t.push(A.d(s,u,1,B.y,u,u,D.dZB,u,u,u))
return new A.ac(260,u,A.aA(!1,u,!0,A.x(t,B.n,u,B.d,B.e,0,B.i),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.cZ9(this,d),u,u,u,u,u,u,u),u)},
bAt(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.as.h(0,d.a),h=i===!0
i=A.p(16)
x=A.p(16)
w=A.p(16)
v=A.ah(B.f.j(0.1),1)
u=A.p(12)
t=A.ah(B.f.j(0.1),1)
u=A.r(j,k.axz(d,80),B.a1,j,j,new A.u(B.x,j,t,u,j,j,B.k),j,80,j,j,j,j,j,64)
t=y.p
s=A.a([A.d(d.b,j,1,B.y,j,j,Q.ef,j,j,j)],t)
r=d.c
if(r.length!==0)B.c.v(s,A.a([B.aD,A.d(r,j,1,B.y,j,j,D.AN,j,j,j)],t))
s=A.Z(A.x(s,B.n,j,B.d,B.e,0,B.i),1)
r=h?B.aj.j(0.2):B.f.j(0.05)
q=A.p(999)
p=A.p(999)
o=A.p(999)
n=A.ah(h?H.bC.j(0.5):B.f.j(0.15),1)
m=h?B.d5:Aa.yv
m=A.al(m,h?H.bC:B.f.j(0.45),j,j,j,14)
l=h?"Visto":"N\xe3o visto"
return A.aX(!1,B.G,!0,i,A.aA(!1,x,!0,A.r(j,A.M(A.a([u,B.cf,s,B.U,A.aX(!1,B.G,!0,q,A.aA(!1,p,!0,A.r(j,A.M(A.a([m,B.aL,A.d(l,j,j,j,j,j,A.ae(j,j,h?I.fH:A.d8(2365587455),j,j,j,j,j,j,j,j,11,j,j,B.q,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],t),B.j,j,B.d,B.E,0,j,j),B.h,j,j,new A.u(j,j,n,o,j,j,B.k),j,j,j,j,B.fb,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.cZc(k,d),j,j,j,j,j,j,j),B.h,r,0,j,j,j,j,j,B.S)],t),B.j,j,B.d,B.e,0,j,j),B.h,j,j,new A.u(j,j,v,w,j,j,B.k),j,j,j,j,B.hn,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.cZd(k,d),j,j,j,j,j,j,j),B.h,B.x,0,j,j,j,j,j,B.S)}}
C.Sx.prototype={
K(){return new C.aLf()},
bVR(d){return this.e.$1(d)}}
C.aLf.prototype={
a2(){this.a7()
this.oX()},
oX(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$oX=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
q=s.a
x=7
return A.b(q.bVR(q.c),$async$oX)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cc3(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.cc4(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$oX,w)},
A(d){var x,w,v,u=this,t=null,s=u.a.c,r=A.ab(d,B.T,y.w).w,q=s.f,p=y.p,o=A.a([E.dIN(E.GM(s.d,s.r,q),1080,A.r(t,D.aQ7,B.h,t,t,D.aJL,t,t,t,t,t,t,t,t)),D.b_R],p),n=B.d8.j(0.2),m=A.p(999),l=A.ah(G.cU.j(0.35),1)
m=A.r(t,A.d(s.e.toUpperCase(),t,t,t,t,t,D.dVg,t,t,t),B.h,t,t,new A.u(n,t,l,m,t,t,B.k),t,t,t,t,L.up,t,t,t)
l=B.aj.j(0.2)
n=A.p(999)
x=A.ah(H.bC.j(0.5),1)
u.a.toString
w=A.al(R.dp,I.fH,t,t,t,12)
v=s.w
v=A.a([A.cs(B.az,A.a([m,A.r(t,A.M(A.a([w,B.bB,A.d("LIDO",t,t,t,t,t,A.ae(t,t,A.d8(4285458359),t,t,t,t,t,t,t,t,9.5,t,t,B.Y,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t)],p),B.j,t,B.d,B.E,0,t,t),B.h,t,t,new A.u(l,t,x,n,t,t,B.k),t,t,t,t,N.fd,t,t,t),A.M(A.a([D.bq6,B.bB,A.d(B.b.aN(B.m.n(A.d9(v)),2,"0")+" de "+B.jm[A.cB(v)-1]+" de "+A.cH(v),t,t,t,t,t,D.AN,t,t,t)],p),B.j,t,B.d,B.E,0,t,t)],p),B.fm,t,8,8),B.K,A.d(s.b,t,t,t,t,t,D.dY7,t,t,t),B.K],p)
n=u.d
if(n!=null&&n.length!==0)v.push(new E.adF(n,16,t))
else if(u.e)v.push(D.ef4)
else{n=s.c
v.push(A.d(n.length===0?"Confira a \xedntegra desta not\xedcia jur\xeddica clicando no link abaixo.":n,t,t,t,t,t,D.dZo,t,t,t))}if(B.b.O(q,"http"))B.c.v(v,A.a([B.aI,A.aX(!1,B.G,!0,A.p(12),A.aA(!1,A.p(12),!0,D.dfE,t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cc5(s),t,t,t,t,t,t,t),B.h,B.bj,0,t,t,t,t,t,B.S)],p))
v.push(B.bq)
q=A.bn(!0,t,A.a([new A.ac(t,224,new A.aN(B.V,t,B.c0,B.v,o,t),t),new A.B(B.cb,A.x(v,B.n,t,B.d,B.e,0,B.i),t)],p),t,t,B.W,t,t,B.B,!0)
o=B.C.j(0.6)
n=B.f.j(0.2)
return new A.bW(B.b4,t,t,A.r(t,new A.aN(B.V,t,B.a_,B.v,A.a([q,A.bd(t,A.aX(!1,B.G,!0,t,A.aA(!1,t,!0,D.atD,B.b1,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cc6(d),t,t,t,t,t,t,t),B.h,o,0,t,t,new A.hf(0,new A.as(n,1,B.D,-1)),t,t,B.S),t,t,t,16,16,t)],p),t),B.a1,t,new A.az(0,672,0,r.a.b*0.92),D.aIO,t,t,t,t,t,t,t,t),t)}}
C.yZ.prototype={
K(){return new C.aFs()}}
C.aFs.prototype={
gbFu(){var x=this.a.c.e,w=A.a3(x).i("S<1>"),v=A.G(new A.S(x,new C.bTH(),w),w.i("J.E"))
if(v.length!==0)return v
x=this.a.c.d
if(B.b.O(x,"http"))return A.a([x],y.s)
return B.t},
A(d){var x=this,w=null,v=x.a.c,u=x.gbFu(),t=y.p,s=A.a([A.d(v.b,w,1,B.y,w,w,Q.ef,w,w,w)],t),r=v.c
if(r.length!==0)s.push(A.d(r,w,1,B.y,w,w,D.dZq,w,w,w))
s=A.Z(A.x(s,B.n,w,B.d,B.e,0,B.i),1)
r=B.f.j(0.1)
t=A.a([A.r(w,A.M(A.a([s,B.U,A.aX(!1,B.G,!0,w,A.aA(!1,w,!0,D.atD,B.b1,!0,w,w,w,w,w,w,w,w,w,w,w,x.a.d,w,w,w,w,w,w,w),B.h,r,0,w,w,B.b1,w,w,B.S)],t),B.j,w,B.d,B.e,0,w,w),B.h,w,w,D.aIV,w,w,w,w,D.b3K,w,w,w)],t)
s=u.length
if(s>1){r=x.d
t.push(A.fm(B.f.j(0.12),w,w,w,3,w,w,(r+1)/s,Ab.VB))}s=u.length
t.push(A.Z(s===0?D.aPm:A.Pn(!1,B.v,w,new C.bTK(u),s,w,new C.bTL(x),!0,B.F),1))
s=u.length
if(s>1)t.push(new A.B(D.b2P,A.d(""+(x.d+1)+" de "+s,w,w,w,w,w,D.AN,w,w,w),w))
return A.aX(!1,B.G,!0,w,A.x(t,B.j,w,B.d,B.e,0,B.i),B.h,K.Cr,0,w,w,w,w,w,B.S)}}
var z=a.updateTypes(["C(hN)","vD(aV<c,o>)","o(vD,vD)","o(hN,hN)","a9<~>()","Sx(D)","yZ(D,cd<V>,cd<V>)","a9<c?>(hN)"])
C.dDG.prototype={
$1(d){return new C.vD(d.a,d.b)},
$S:z+1}
C.dDH.prototype={
$2(d,e){return B.b.ab(e.a,d.a)},
$S:z+2}
C.dG1.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.dG2.prototype={
$1(d){var x=d.f
return x.length===0||this.a.E(0,x)},
$S:z+0}
C.dG3.prototype={
$2(d,e){return e.w.ab(0,d.w)},
$S:z+3}
C.cZ4.prototype={
$0(){var x=this.a
x.x=!0
x.y=!1},
$S:0}
C.cZ5.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cZ6.prototype={
$0(){var x=this.a
x.x=!1
x.y=J.bE(x.e)},
$S:0}
C.cZ7.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.cZ1.prototype={
$0(){var x=this.a
x.x=!0
x.y=!1},
$S:0}
C.cZ2.prototype={
$0(){var x=this.a
x.e=this.b
x.x=!1},
$S:0}
C.cZ3.prototype={
$0(){var x=this.a
x.x=!1
x.y=!0},
$S:0}
C.cZ_.prototype={
$0(){var x=this,w=x.b
if(w!=null)x.a.Q=J.bB(y.j.a(B.R.bu(0,w,null)),new C.cYY(),y.N).dd(0)
w=x.c
if(w!=null)x.a.as=J.mk(y.f.a(B.R.bu(0,w,null)),new C.cYZ(),y.N,y.y)},
$S:0}
C.cYY.prototype={
$1(d){return A.n(d)},
$S:24}
C.cYZ.prototype={
$2(d,e){return new A.aV(A.n(d),J.A(e,!0),y.k)},
$S:575}
C.cZ0.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cZe.prototype={
$0(){var x=this.a,w=A.cl(x.Q,y.N)
w.E(0,this.b.gUQ())
return x.Q=w},
$S:0}
C.cYQ.prototype={
$0(){var x=this.a,w=A.c9(x.as,y.N,y.y)
w.m(0,this.b.a,this.c)
return x.as=w},
$S:0}
C.cYN.prototype={
$1(d){this.a.a.toString
return new C.Sx(this.b,!0,C.eMv(),null)},
$S:z+5}
C.cYP.prototype={
$3(d,e,f){return new C.yZ(this.a,new C.cYO(d),null)},
$C:"$3",
$R:3,
$S:z+6}
C.cYO.prototype={
$0(){return A.ad(this.a,!1).bY()},
$S:0}
C.cZj.prototype={
$0(){var x,w=this.a.at,v=w.f
if(v.length===0)return
x=w.gbk(0).at
x.toString
v=B.c.gd3(v).Q
v.toString
w.eI(B.l.U(x+this.b,0,v),B.d9,B.cM)},
$S:0}
C.cYW.prototype={
$0(){var x=this.a
x.l(new C.cYV(x))
x.GQ()},
$S:0}
C.cYV.prototype={
$0(){return this.a.r=""},
$S:0}
C.cYU.prototype={
$0(){var x=this.a
x.l(new C.cYT(x,this.b))
x.GQ()},
$S:0}
C.cYT.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.cYS.prototype={
$0(){var x=this.a
return x.l(new C.cYR(x,this.b))},
$S:0}
C.cYR.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cZa.prototype={
$2(d,e){var x=null,w=A.p(16),v=A.ah(D.Le,1),u=y.p
return A.r(x,A.x(A.a([A.r(x,x,B.h,B.f.j(0.06),x,x,x,160,x,x,x,x,x,x),new A.B(B.ac,A.x(A.a([A.r(x,x,B.h,x,x,new A.u(B.f.j(0.08),x,x,A.p(4),x,x,B.k),x,14,x,x,x,x,x,x),B.M,A.ua(B.w,A.r(x,x,B.h,x,x,new A.u(B.f.j(0.08),x,x,A.p(4),x,x,B.k),x,14,x,x,x,x,x,x),x,0.66)],u),B.n,x,B.d,B.e,0,B.i),x)],u),B.av,x,B.d,B.e,0,B.i),B.h,x,x,new A.u(B.x,x,v,w,x,x,B.k),x,x,x,x,x,x,x,x)},
$S:124}
C.cZb.prototype={
$2(d,e){return this.a.bhU(this.b[e])},
$S:23}
C.cZ8.prototype={
$0(){return this.a.b9D(this.b)},
$S:0}
C.cZg.prototype={
$0(){var x=this.a
return x.l(new C.cZf(x))},
$S:0}
C.cZf.prototype={
$0(){var x=this.a
return x.z=!x.z},
$S:0}
C.cZi.prototype={
$2(d,e){return B.cf},
$S:12}
C.cZh.prototype={
$2(d,e){var x=this.a
return x.bhY(J.w(x.f,e))},
$S:23}
C.cYX.prototype={
$3(d,e,f){var x=null
return A.r(x,D.aPy,B.h,B.x,x,x,x,this.a,x,x,x,x,x,x)},
$S:42}
C.cZ9.prototype={
$0(){return this.a.aB4(this.b)},
$S:0}
C.cZd.prototype={
$0(){return this.a.aB4(this.b)},
$S:0}
C.cZc.prototype={
$0(){return this.a.BZ(this.b)},
$S:0}
C.cc3.prototype={
$0(){var x=this.a
x.d=this.b
x.e=!1},
$S:0}
C.cc4.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cc5.prototype={
$0(){return A.iW(A.d6(this.a.f,0,null),B.eb,null)},
$S:0}
C.cc6.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.bTH.prototype={
$1(d){return B.b.O(d,"http")},
$S:1}
C.bTL.prototype={
$1(d){var x=this.a
return x.l(new C.bTI(x,d))},
$S:29}
C.bTI.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bTK.prototype={
$2(d,e){var x=null
return A.aR(new A.b4(B.q2,A.hE(this.a[e],B.w,1120,new C.bTJ(),B.cQ,!1,x,x,x,x,x,B.cj,x),x),x,x,x)},
$S:576}
C.bTJ.prototype={
$3(d,e,f){return D.bpn},
$S:122};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eMv","dFL",7)
w(C.amh.prototype,"gbpz","oX",4)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.vD,A.Q)
w(A.c0,[C.dDG,C.dG1,C.dG2,C.cYY,C.cYN,C.cYP,C.cYX,C.bTH,C.bTL,C.bTJ])
w(A.cK,[C.dDH,C.dG3,C.cYZ,C.cZa,C.cZb,C.cZi,C.cZh,C.bTK])
w(A.X,[C.Ko,C.Sx,C.yZ])
w(A.a7,[C.amh,C.aLf,C.aFs])
w(A.ck,[C.cZ4,C.cZ5,C.cZ6,C.cZ7,C.cZ1,C.cZ2,C.cZ3,C.cZ_,C.cZ0,C.cZe,C.cYQ,C.cYO,C.cZj,C.cYW,C.cYV,C.cYU,C.cYT,C.cYS,C.cYR,C.cZ8,C.cZg,C.cZf,C.cZ9,C.cZd,C.cZc,C.cc3,C.cc4,C.cc5,C.cc6,C.bTI])})()
A.bF(b.typeUniverse,JSON.parse('{"Sx":{"X":[],"m":[]},"Ko":{"X":[],"m":[]},"amh":{"a7":["Ko"]},"aLf":{"a7":["Sx"]},"yZ":{"X":[],"m":[]},"aFs":{"a7":["yZ"]}}'))
var y=(function rtii(){var x=A.K
return{b:x("vD"),O:x("q<F>"),g:x("q<aK>"),T:x("q<a9<@>>"),R:x("q<fM>"),t:x("q<U<c,@>>"),s:x("q<c>"),p:x("q<m>"),Y:x("L<vD>"),a:x("L<hN>"),j:x("L<@>"),k:x("aV<c,C>"),P:x("U<c,@>"),f:x("U<@,@>"),w:x("d5"),U:x("hN"),K:x("Q"),N:x("c"),W:x("z<c>"),y:x("C"),z:x("@"),S:x("o"),u:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aHU=new A.az(0,1/0,38,1/0)
D.aI4=new A.az(52,1/0,0,1/0)
D.aI6=new A.az(0,1/0,215,235)
D.aT6=new A.F(1,0.043137254901960784,0.09803921568627451,0.17254901960784313,B.p)
D.aIy=new A.u(D.aT6,null,null,B.eS,B.rb,null,B.k)
D.aVl=new A.F(0.14901960784313725,1,1,1,B.p)
D.K7=new A.as(D.aVl,1,B.D,-1)
D.aH9=new A.bq(D.K7,D.K7,B.A,D.K7)
D.aIO=new A.u(B.x,null,D.aH9,A0.i1,null,null,B.k)
D.Y9=new A.F(0.2,0.1450980392156863,0.38823529411764707,0.9215686274509803,B.p)
D.cnz=x([D.Y9,B.x],y.O)
D.bZ6=new A.aY(B.aO,B.b2,B.Q,D.cnz,null,null)
D.aIT=new A.u(null,null,null,null,null,D.bZ6,B.k)
D.aH3=new A.bq(B.A,B.A,B.x1,B.A)
D.aIV=new A.u(K.Cr,null,D.aH3,null,null,null,B.k)
D.cHp=x([D.Y9,P.Cz],y.O)
D.bYn=new A.aY(B.aO,B.b2,B.Q,D.cHp,null,null)
D.aJL=new A.u(null,null,null,null,null,D.bYn,B.k)
D.oq=new A.F(0.5490196078431373,1,1,1,B.p)
D.dYf=new A.t(!0,D.oq,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehf=new A.E("Este post ainda n\xe3o tem slides publicados na base.",null,D.dYf,B.I,null,null,null,null,null,null,null)
D.dfR=new A.B(A3.iH,D.ehf,null)
D.aPm=new A.cV(B.w,null,null,D.dfR,null)
D.Y8=new A.F(0.6,0.3764705882352941,0.6470588235294118,0.9803921568627451,B.p)
D.a3P=new A.a4(B.e9,32,D.Y8,null,null,null)
D.aPp=new A.cV(B.w,null,null,D.a3P,null)
D.brA=new A.a4(B.Ee,28,B.oB,null,null,null)
D.aPy=new A.cV(B.w,null,null,D.brA,null)
D.bpr=new A.a4(S.ji,32,B.oB,null,null,null)
D.aPW=new A.cV(B.w,null,null,D.bpr,null)
D.bwN=new A.a4(B.e9,40,D.Y8,null,null,null)
D.aQ7=new A.cV(B.w,null,null,D.bwN,null)
D.Le=new A.F(0.0784313725490196,1,1,1,B.p)
D.cNF=x([B.l7,B.J,P.Cz],y.O)
D.bXV=new A.aY(B.aT,B.b4,B.Q,D.cNF,B.yU,null)
D.aIX=new A.u(null,null,null,null,null,D.bXV,B.k)
D.b_R=new A.co(D.aIX,B.aG,null,null)
D.b2P=new A.O(0,8,0,20)
D.a_I=new A.O(13,0,0,0)
D.b3K=new A.O(16,12,16,10)
D.e13=new A.t(!0,B.n3,null,"PlayfairDisplay",null,null,14,null,B.bx,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejq=new A.E("Principais decis\xf5es, julgamentos e atualiza\xe7\xf5es do Direito brasileiro.",null,D.e13,null,null,null,null,null,null,null,null)
D.b7m=new A.aO(1,B.P,D.ejq,null)
D.bpn=new A.a4(B.Ee,40,B.oB,null,null,null)
D.bq6=new A.a4(T.NR,14,D.oq,null,null,null)
D.bph=new A.ag(985170,"MaterialIcons",!1)
D.bqd=new A.a4(D.bph,16,G.cU,null,null,null)
D.bsS=new A.a4(R.dp,12,I.fH,null,null,null)
D.bt7=new A.a4(B.jP,16,G.cU,null,null,null)
D.btq=new A.a4(S.ji,14,B.o,null,null,null)
D.bw8=new A.a4(B.e9,36,B.bs,null,null,null)
D.Yi=new A.F(0.45098039215686275,1,1,1,B.p)
D.bxH=new A.a4(T.NR,14,D.Yi,null,null,null)
D.ctx=x([],A.K("q<vD>"))
D.efe=new A.E("Ler mat\xe9ria original",null,O.fB,null,null,null,null,null,null,null,null)
D.bpV=new A.a4(V.hq,14,B.f,null,null,null)
D.cE9=x([D.efe,B.O,D.bpV],y.p)
D.dHM=new A.aU(B.F,B.d,B.E,B.j,null,B.i,null,0,D.cE9,null)
D.dfE=new A.B(A6.jM,D.dHM,null)
D.AN=new A.t(!0,D.oq,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e87=new A.E("Toque para passar os slides estilo carrossel",null,D.AN,null,null,null,null,null,null,null,null)
D.dgc=new A.B(D.a_I,D.e87,null)
D.aUK=new A.F(0.9411764705882353,0.043137254901960784,0.09803921568627451,0.17254901960784313,B.p)
D.aSs=new A.F(0.5490196078431373,0.11372549019607843,0.3058823529411765,0.8470588235294118,B.p)
D.aVO=new A.F(0.8784313725490196,0.03137254901960784,0.07058823529411765,0.1411764705882353,B.p)
D.cAU=x([D.aUK,D.aSs,D.aVO],y.O)
D.bY5=new A.aY(B.aO,B.b2,B.Q,D.cAU,B.dy,null)
D.aJb=new A.u(null,null,null,null,null,D.bY5,B.k)
D.b_N=new A.co(D.aJb,B.aG,null,null)
D.drY=new A.dV(0,0,0,0,null,null,D.b_N,null)
D.aKc=new A.u(B.d8,null,null,null,null,null,B.ae)
D.b07=new A.co(D.aKc,B.aG,null,null)
D.dP8=new A.ac(6,6,D.b07,null)
D.dsn=new A.dV(null,-2,-4,null,null,null,D.dP8,null)
D.atD=new A.ac(40,40,B.OP,null)
D.dP2=new A.ac(null,36,null,null)
D.dVg=new A.t(!0,B.hI,null,null,null,null,11,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dY7=new A.t(!0,B.f,null,null,null,null,24,B.ao,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZo=new A.t(!0,B.op,null,null,null,null,15,null,null,null,null,null,1.65,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZq=new A.t(!0,D.oq,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZt=new A.t(!0,B.hI,null,null,null,null,10,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZB=new A.t(!0,D.oq,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5g=new A.t(!0,D.Yi,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dUy=new A.t(!0,B.f,null,"PlayfairDisplay",null,null,32,B.Y,B.bx,null,null,null,1,null,null,null,null,null,null,null,null,null,B.aaV,null,null,null)
D.ebN=new A.E("Feed Jur\xeddico",null,D.dUy,null,null,null,null,null,null,null,null)
D.avn=new A.t(!0,B.f,null,null,null,null,20,B.ao,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ec1=new A.E("POSTS RESUMIDOS",null,D.avn,null,null,null,null,null,null,null,null)
D.e1o=new A.t(!0,B.xq,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ef4=new A.E("Carregando a not\xedcia completa...",null,D.e1o,null,null,null,null,null,null,null,null)
D.e2p=new A.t(!0,B.hI,null,null,null,null,10,B.Y,null,2.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efh=new A.E("EM TEMPO REAL",null,D.e2p,null,null,null,null,null,null,null,null)
D.e0A=new A.t(!0,B.hI,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eg5=new A.E("Tentar de novo",null,D.e0A,null,null,null,null,null,null,null,null)
D.ehG=new A.E("NOT\xcdCIAS JUR\xcdDICAS",null,D.avn,null,null,null,null,null,null,null,null)
D.f8J=new A.z("feed-desktop-alternancia-areas",y.W)})()};
(a=>{a["L7vMNqtzBk0JMPZK5AI/6SC/xd4="]=a.current})($__dart_deferred_initializers__);