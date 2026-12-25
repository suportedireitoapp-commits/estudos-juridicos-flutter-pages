((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,M,U,V,W,E,F,N,C={
eIb(d){var x=d==null?null:B.b.q(J.a3(d))
return x==null?"":x},
eIG(d){var x,w,v,u,t,s=A.H(y.N,y.S)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.I)(d),++w){v=d[w].hR()
u=""+v.gdU()+"-"+B.b.aN(B.m.n(v.ge3()),2,"0")+"-"+B.b.aN(B.m.n(v.gek()),2,"0")
v=s.h(0,u)
s.m(0,u,(v==null?0:v)+1)}x=s.$ti.i("bt<1,2>")
x=A.eZ(new A.bt(s,x),new C.dDo(),x.i("J.E"),y.b)
t=A.G(x,A.N(x).i("J.E"))
B.c.b9(t,new C.dDp())
return t},
dGV(d,e,f){if(e!=null)return e
return E.x7(f)},
dFu(){var x=0,w=A.l(y.Y),v,u,t,s,r,q,p
var $async$dFu=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:p=$.b_().b
p===$&&A.f()
x=3
return A.b(p.a0("noticias_juridicas").aD(0,"data_publicacao").r1("data_publicacao","is",null).cb(0,"data_publicacao",!1).bB(800).aF(0,B.bf),$async$dFu)
case 3:u=e
t=A.a([],y.g)
for(p=J.dw(u,y.P),s=A.N(p),p=new A.bi(p,p.gD(p),s.i("bi<b0.E>")),s=s.i("b0.E");p.t();){r=p.d
r=J.w(r==null?s.a(r):r,"data_publicacao")
r=r==null?null:B.b.q(J.a3(r))
q=A.en(r==null?"":r)
if(q!=null)t.push(q)}v=C.eIG(t)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$dFu,w)},
e80(d,e,f){var x,w,v,u,t="data_publicacao",s=$.b_().b
s===$&&A.f()
x=s.a0("noticias_juridicas").aD(0,d).cb(0,t,!1)
s=f==null
if(!s)x=x.a9("fonte",f)
if(e.length!==0){w=A.Dg(e+"T00:00:00")
v=w.eE(864e8)
u=x.as_(t,w.cS().c4()).ccB(t,v.cS().c4())
x=u.bB(s?24:12)}else x=x.bB(s?12:8)
return x.aF(0,B.bf)},
aZz(d){return C.eKe(d)},
eKe(d){var x=0,w=A.l(y.a),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$aZz=A.h(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:g=null
u=4
s=A.a([],y.T)
for(m=0;m<3;++m){r=F.adv[m]
J.be(s,C.e80("id, titulo, imagem_url, categoria, data_publicacao, resumo, fonte, link, conteudo_md",d,r))}x=7
return A.b(A.eD(s,!1,y.z),$async$aZz)
case 7:q=a0
p=A.a([],y.t)
for(s=J.aj(q),l=y.j,k=y.P;s.t();){o=s.gC(s)
J.e9(p,J.dw(l.a(o),k))}g=p
u=2
x=6
break
case 4:u=3
f=t.pop()
x=8
return A.b(C.e80("id, titulo, imagem_url, categoria, data_publicacao, resumo, link, conteudo_md",d,null),$async$aZz)
case 8:n=a0
i=J.dw(y.j.a(n),y.P)
g=i
x=6
break
case 3:x=2
break
case 6:s=J.bB(g,E.ebT(),y.U).bE(0,new C.dFJ())
p=s.$ti.i("R<J.E>")
h=A.G(new A.R(s,new C.dFK(A.au(y.N)),p),p.i("J.E"))
B.c.b9(h,new C.dFL())
v=h
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$aZz,w)},
dFs(d){return C.eK8(d)},
eK8(d){var x=0,w=A.l(y.u),v,u,t,s,r
var $async$dFs=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:s=$.b_().b
s===$&&A.f()
r=J
x=3
return A.b(s.a0("noticias_juridicas").aD(0,"conteudo_md").a9("id",d.gUO()).bB(1).aF(0,B.bf),$async$dFs)
case 3:u=r.dw(f,y.P)
if(u.gD(u)===0){v=null
x=1
break}t=C.eIb(J.w(u.gN(u),"conteudo_md"))
v=t.length===0?null:t
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$dFs,w)},
ewq(d){return new C.Ko(d,null)},
eyl(d,e){return new C.yY(e,d,null)},
vD:function vD(d,e){this.a=d
this.b=e},
dDo:function dDo(){},
dDp:function dDp(){},
dFJ:function dFJ(){},
dFK:function dFK(d){this.a=d},
dFL:function dFL(){},
Ko:function Ko(d,e){this.c=d
this.a=e},
ame:function ame(d,e,f,g,h,i,j){var _=this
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
cYO:function cYO(d){this.a=d},
cYP:function cYP(d,e){this.a=d
this.b=e},
cYQ:function cYQ(d){this.a=d},
cYR:function cYR(d,e){this.a=d
this.b=e},
cYL:function cYL(d){this.a=d},
cYM:function cYM(d,e){this.a=d
this.b=e},
cYN:function cYN(d){this.a=d},
cYJ:function cYJ(d,e,f){this.a=d
this.b=e
this.c=f},
cYH:function cYH(){},
cYI:function cYI(){},
cYK:function cYK(d,e){this.a=d
this.b=e},
cYY:function cYY(d,e){this.a=d
this.b=e},
cYz:function cYz(d,e,f){this.a=d
this.b=e
this.c=f},
cYw:function cYw(d,e){this.a=d
this.b=e},
cYy:function cYy(d){this.a=d},
cYx:function cYx(d){this.a=d},
cZ2:function cZ2(d,e){this.a=d
this.b=e},
cYF:function cYF(d){this.a=d},
cYE:function cYE(d){this.a=d},
cYD:function cYD(d,e){this.a=d
this.b=e},
cYC:function cYC(d,e){this.a=d
this.b=e},
cYB:function cYB(d,e){this.a=d
this.b=e},
cYA:function cYA(d,e){this.a=d
this.b=e},
cYU:function cYU(){},
cYV:function cYV(d,e){this.a=d
this.b=e},
cYS:function cYS(d,e){this.a=d
this.b=e},
cZ_:function cZ_(d){this.a=d},
cYZ:function cYZ(d){this.a=d},
cZ1:function cZ1(){},
cZ0:function cZ0(d){this.a=d},
cYG:function cYG(d){this.a=d},
cYT:function cYT(d,e){this.a=d
this.b=e},
cYX:function cYX(d,e){this.a=d
this.b=e},
cYW:function cYW(d,e){this.a=d
this.b=e},
Sw:function Sw(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aLa:function aLa(){var _=this
_.d=null
_.e=!0
_.c=_.a=null},
cbR:function cbR(d,e){this.a=d
this.b=e},
cbS:function cbS(d){this.a=d},
cbT:function cbT(d){this.a=d},
cbU:function cbU(d){this.a=d},
yY:function yY(d,e,f){this.c=d
this.d=e
this.a=f},
aFn:function aFn(){this.d=0
this.c=this.a=null},
bTt:function bTt(){},
bTx:function bTx(d){this.a=d},
bTu:function bTu(d,e){this.a=d
this.b=e},
bTw:function bTw(d){this.a=d},
bTv:function bTv(){}},D,X,K,Y,Z,O,A_,A0,A1,A2,P,Q,L,H,I,R,A3,A4,S,A5,A6,A7,G,A8,A9,Aa,T,Ab,Ac
J=c[1]
A=c[0]
B=c[2]
M=c[656]
U=c[652]
V=c[657]
W=c[567]
E=c[128]
F=c[651]
N=c[456]
C=a.updateHolder(c[42],C)
D=c[650]
X=c[95]
K=c[605]
Y=c[655]
Z=c[654]
O=c[387]
A_=c[661]
A0=c[325]
A1=c[384]
A2=c[631]
P=c[663]
Q=c[413]
L=c[470]
H=c[278]
I=c[340]
R=c[475]
A3=c[454]
A4=c[660]
S=c[476]
A5=c[653]
A6=c[220]
A7=c[542]
G=c[445]
A8=c[243]
A9=c[659]
Aa=c[609]
T=c[664]
Ab=c[662]
Ac=c[658]
C.vD.prototype={}
C.Ko.prototype={
K(){var x=y.N
return new C.ame(D.cty,F.FG,K.PK,F.mV,A.au(x),A.H(x,y.y),A.i9(0,!0,null,null))}}
C.ame.prototype={
a2(){this.a7()
this.oX()
this.C_()},
p(){this.at.p()
this.a5()},
oX(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$oX=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.cYO(s))
u=4
s.a.toString
x=7
return A.b(C.dFu(),$async$oX)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cYP(s,r))
x=8
return A.b(s.GQ(),$async$oX)
case 8:u=2
x=6
break
case 4:u=3
m=t.pop()
if(s.c==null){x=1
break}s.l(new C.cYQ(s))
x=6
break
case 3:x=2
break
case 6:u=10
s.a.toString
x=13
return A.b(X.aZA(),$async$oX)
case 13:q=e
if(s.c!=null)s.l(new C.cYR(s,q))
u=2
x=12
break
case 10:u=9
l=t.pop()
p=A.a1(l)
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
x=u}for(;;)switch(x){case 0:s.l(new C.cYL(s))
u=4
s.a.toString
x=7
return A.b(C.aZz(C.dGV(s.d,s.r,new A.aL(Date.now(),0,!1))),$async$GQ)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cYM(s,r))
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.l(new C.cYN(s))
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
return A.b(A.bl(),$async$C_)
case 7:r=a4
q=A.bh(J.w(r.a,"noticias_read_v1"))
p=A.bh(J.w(r.a,"vacatio:posts_resumidos_vistos"))
if(s.c==null){x=1
break}s.l(new C.cYJ(s,q,p))
u=2
x=6
break
case 4:u=3
a1=t.pop()
o=A.a1(a1)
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
for(k=J.dw(l,y.P),d=A.N(k),k=new A.bi(k,k.gD(k),d.i("bi<b0.E>")),d=d.i("b0.E");k.t();){a0=k.d
i=a0==null?d.a(a0):a0
a0=J.w(i,"post_id")
a0=a0==null?null:B.b.q(J.a3(a0))
if(a0==null)a0=""
J.bo(j,a0,J.A(J.w(i,"visto"),!0))}x=13
return A.b(A.bl(),$async$C_)
case 13:h=a4
x=14
return A.b(h.aQ("String","vacatio:posts_resumidos_vistos",B.S.bi(j,null)),$async$C_)
case 14:if(s.c!=null)s.l(new C.cYK(s,j))
u=2
x=11
break
case 9:u=8
a2=t.pop()
g=A.a1(a2)
f=A.ak(a2)
x=11
break
case 8:x=2
break
case 11:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$C_,w)},
aEA(d){return this.Q.k(0,d.a)||this.Q.k(0,d.gUO())},
Pu(d){return this.bBj(d)},
bBj(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Pu=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.aEA(d)){x=1
break}s.l(new C.cYY(s,d))
u=4
x=7
return A.b(A.bl(),$async$Pu)
case 7:r=f
o=s.Q
o=A.G(o,A.N(o).c)
x=8
return A.b(r.aQ("String","noticias_read_v1",B.S.bi(o,null)),$async$Pu)
case 8:u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.a1(m)
p=A.ak(m)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Pu,w)},
BZ(d){return this.bbR(d)},
bbR(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$BZ=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=d.a
k=s.as.h(0,l)
j=k!==!0
s.l(new C.cYz(s,d,j))
u=4
x=7
return A.b(A.bl(),$async$BZ)
case 7:r=f
x=8
return A.b(r.aQ("String","vacatio:posts_resumidos_vistos",B.S.bi(s.as,null)),$async$BZ)
case 8:k=$.b_().b
k===$&&A.f()
n=k.gaM().e.a
q=n==null?null:n.r
if(q==null){x=1
break}x=9
return A.b(k.a0("posts_resumidos_vistos").hc(A.a5(["user_id",q.a,"post_id",l,"visto",j,"updated_at",new A.aL(Date.now(),0,!1).cS().c4()],y.N,y.K),"user_id,post_id"),$async$BZ)
case 9:u=2
x=6
break
case 4:u=3
i=t.pop()
p=A.a1(i)
o=A.ak(i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$BZ,w)},
b9E(d){var x,w=null
this.Pu(d)
x=this.c
x.toString
A.dk(B.J,w,new C.cYw(this,d),w,x,!0,!0,!0,w,w,w,!1,!1,y.H)},
aB3(d){var x=this.as.h(0,d.a)
if(x!==!0)this.BZ(d)
x=this.c
x.toString
A6.GO(B.L,!1,"Fechar post",x,new C.cYy(d),null,B.H,y.H)},
A(d){var x,w,v=this,u=null,t=A.ab(d,B.T,y.w).w.a.a,s=t>=1024?32:24,r=A.bf(u,A.al(B.e9,B.f.j(0.06),u,u,u,120),u,u,u,40,24,u),q=B.d8.j(0.2),p=A.p(999),o=y.p
p=A.r(u,new A.aN(B.V,u,B.a_,B.v,A.a([D.drV,U.aqv,r,new A.B(B.ux,new A.bV(B.a8,u,u,new A.b2(A5.tB,A.x(A.a([D.bwc,B.M,A.r(u,D.efd,B.h,u,u,new A.u(q,u,A.ah(G.cT.j(0.35),1),p,u,u,B.k),u,u,u,u,L.uo,u,u,u),B.M,D.ebK,B.X,new A.pv(A.M(A.a([A.r(u,u,B.h,u,u,new A.u(G.cT.j(0.6),u,u,A.p(999),u,u,B.k),u,u,u,u,u,u,u,2),B.ae,D.b7p],o),B.av,u,B.d,B.e,0,u,u),u)],o),B.n,u,B.am,B.e,0,B.i),u),u),u)],o),u),B.a1,u,D.aI8,D.aIB,u,u,u,u,u,u,u,u)
q=A.a([],o)
if(J.cf(v.d))B.c.v(q,A.a([v.bhE(),B.aI],o))
x=C.dGV(v.d,v.r,new A.aL(Date.now(),0,!1))
r=A.M(A.a([A.r(u,u,B.h,u,u,new A.u(B.d8,u,u,A.p(999),u,u,B.k),u,20,u,u,u,u,u,3),B.ae,D.ehC],o),B.j,u,B.d,B.e,0,u,u)
if(x.length===0)w="Not\xedcias do mundo jur\xeddico em tempo real"
else{w=A.Dg(x+"T00:00:00")
w="Not\xedcias de "+(Z.rq[B.m.a4(A.ng(w),7)]+", "+A.d9(w)+" de "+B.jm[A.cA(w)-1])}w=A.a([A.Z(A.x(A.a([r,B.aa,new A.B(D.a_F,A.d(w,u,u,u,u,u,D.AI,u,u,u),u)],o),B.n,u,B.d,B.e,0,B.i),1)],o)
v.a.toString
q.push(A.M(w,B.n,u,B.d,B.e,0,u,u))
q.push(B.a6)
q.push(v.bpw())
q.push(B.K)
q.push(v.bs2(t))
if(J.cf(v.f))B.c.v(q,A.a([D.dP_,v.bMo()],o))
return A.r(u,A.bn(!0,u,A.a([p,new A.B(new A.O(s,20,s,48),A.aR(new A.b2(Y.Wn,A.x(q,B.av,u,B.d,B.e,0,B.i),u),u,u,u),u)],o),u,u,B.W,u,u,B.B,!1),B.h,B.L,u,u,u,u,u,u,u,u,u,u)},
bhE(){var x,w,v,u=this,t=null,s=E.x7(new A.aL(Date.now(),0,!1)),r=C.dGV(u.d,u.r,new A.aL(Date.now(),0,!1)),q=u.aJY(B.uN,-320),p=y.p,o=A.a([u.beP(r.length===0)],p)
for(x=J.aj(u.d);x.t();){w=x.gC(x)
v=w.a
B.c.v(o,A.a([B.aL,u.bpy(w,r===v,v===s)],p))}return A.M(A.a([D.btb,B.O,q,B.O,A.Z(A.dz(A.M(o,B.j,t,B.d,B.e,0,t,t),u.at,B.G,t,t,t,t,!1,B.E),1),B.O,u.aJY(B.bY,320)],p),B.j,t,B.d,B.e,0,t,t)},
aJY(d,e){var x=null,w=B.f.j(0.05),v=B.f.j(0.1)
return A.aX(!1,B.H,!0,x,A.aA(!1,x,!0,new A.ac(28,28,A.al(d,D.oq,x,x,x,16),x),B.b1,!0,x,x,x,x,x,x,x,x,x,x,x,new C.cZ2(this,e),x,x,x,x,x,x,x),B.h,w,0,x,x,new A.hf(0,new A.as(v,1,B.D,-1)),x,x,B.R)},
beP(d){var x=null,w=d?B.bj:B.y,v=A.p(12),u=A.p(12),t=A.p(12),s=A.ah(d?B.d8:B.f.j(0.08),1)
return A.aX(!1,B.H,!0,v,A.aA(!1,u,!0,A.r(x,A.d("TODAS",x,x,x,x,x,A.af(x,x,d?B.f:D.oq,x,x,x,x,x,x,x,x,11,x,x,B.Y,x,x,!0,x,0.6,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.u(x,x,s,t,x,x,B.k),x,x,x,x,B.hL,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.cYF(this),x,x,x,x,x,x,x),B.h,w,0,x,x,x,x,x,B.R)},
bpy(d,e,f){var x,w,v,u,t=null,s=A.Dg(d.a+"T00:00:00"),r=e?B.bj:B.y,q=A.p(12),p=A.p(12),o=A.p(12),n=A.ah(e?B.d8:B.f.j(0.08),1),m=f?"HOJE":M.P0[B.m.a4(A.ng(s),7)]
m=A.d(m,t,t,t,t,t,A.af(t,t,e?B.f.j(0.85):B.f.j(0.45),t,t,t,t,t,t,t,t,9,t,t,B.Y,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t)
x=A.bz(t,t,t,t,t,t,t,t,t,A.af(t,t,e?B.f:G.cT,t,t,t,t,t,t,t,t,15,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t),""+A.d9(s))
w=V.a8O[A.cA(s)-1]
x=A.Bl(B.cl,t,t,t,B.e1,t,t,!0,t,A.bz(A.a([x,A.bz(t,t,t,t,t,t,t,t,t,A.af(t,t,e?B.f.j(0.85):B.f.j(0.45),t,t,t,t,t,t,t,t,9,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t)," "+w)],y.R),t,t,t,t,t,t,t,t,t,t),B.ag,t,t,B.aR,B.bN)
w=d.b
v=w===1?"not\xedcia":"not\xedcias"
u=y.p
u=A.a([A.x(A.a([m,x,A.d(""+w+" "+v,t,t,t,t,t,A.af(t,t,e?B.f.j(0.8):B.f.j(0.4),t,t,t,t,t,t,t,t,9,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.j,t,B.d,B.F,0,B.i)],u)
if(f&&!e)u.push(D.dsk)
return A.aX(!1,B.H,!0,q,A.aA(!1,p,!0,A.r(t,new A.aN(B.V,t,B.a_,B.h,u,t),B.h,t,D.aI6,new A.u(t,t,n,o,t,t,B.k),t,t,t,t,Ac.h4,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cYD(this,d),t,t,t,t,t,t,t),B.h,r,0,t,t,t,t,t,B.R)},
bpw(){var x,w,v=null,u=y.p,t=A.a([],u)
for(x=0;x<4;++x){w=F.a77[x]
B.c.v(t,A.a([this.bpx(w,J.bO(this.e,E.b1j(w)).gD(0)),B.O],u))}return A.dz(A.M(t,B.j,v,B.d,B.e,0,v,v),v,B.G,D.f8F,v,v,v,!1,B.E)},
bpx(d,e){var x,w,v=null,u=this.w===d,t=u?B.bj:B.y,s=A.p(999),r=A.p(999),q=A.p(999),p=A.ah(u?B.d8:B.f.j(0.1),1),o=E.arQ(d)
o=A.d(o,v,v,v,v,v,A.af(v,v,u?B.f:D.oq,v,v,v,v,v,v,v,v,12.5,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=u?B.f.j(0.22):B.f.j(0.08)
w=A.p(999)
return A.aX(!1,B.H,!0,s,A.aA(!1,r,!0,A.r(v,A.M(A.a([o,B.aL,A.r(v,A.d(""+e,v,v,v,v,v,A.af(v,v,u?B.f:B.hH,v,v,v,v,v,v,v,v,11,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),B.h,v,v,new A.u(x,v,v,w,v,v,B.k),v,v,v,v,M.ye,v,v,v)],y.p),B.j,v,B.d,B.F,0,v,v),B.h,v,D.aHW,new A.u(v,v,p,q,v,v,B.k),v,v,v,v,B.ur,v,v,v),v,!0,v,v,v,v,new A.z("feed-desktop-area-"+d.b,y.W),v,v,v,v,v,v,new C.cYB(this,d),v,v,v,v,v,v,v),B.h,t,0,v,v,v,v,v,B.R)},
bs2(d){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.x&&J.bF(p.e))return A.nQ(o,B.G,new A.kB(d>=1280?4:3,16,16,1,262),new C.cYU(),8,o,o,B.d5,!0)
x=p.w
w=p.e
if(x===F.mV)v=E.ed5(w)
else{x=J.bO(w,E.b1j(x))
v=A.G(x,x.$ti.i("J.E"))}x=p.y
if(x||v.length===0){w=A.p(16)
u=A.ah(D.L7,1)
if(x)x="N\xe3o foi poss\xedvel carregar as not\xedcias agora."
else{x=p.w
if(x!==F.mV)x="Nenhuma not\xedcia de "+E.arQ(x)+" neste dia. Toque em Todas para ver o conjunto inteiro."
else x=C.dGV(p.d,p.r,new A.aL(Date.now(),0,!1)).length!==0?"Nenhuma not\xedcia neste dia.":"Nenhuma not\xedcia publicada no momento."}x=A.d(x,o,o,o,o,o,A9.ava,B.I,o,o)
t=B.bj.j(0.2)
s=A.p(999)
r=A.p(999)
q=A.p(999)
return A.r(o,A.x(A.a([D.a3O,B.z,x,B.z,A.aX(!1,B.H,!0,s,A.aA(!1,r,!0,A.r(o,D.eg1,B.h,o,o,new A.u(o,o,A.ah(B.d8.j(0.35),1),q,o,o,B.k),o,o,o,o,B.lm,o,o,o),o,!0,o,o,o,o,o,o,o,o,o,o,o,p.gbpz(),o,o,o,o,o,o,o),B.h,t,0,o,o,o,o,o,B.R)],y.p),B.j,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(B.y,o,u,w,o,o,B.k),o,o,o,o,F.a0q,o,o,o)}x=v.length
return A.nQ(o,B.G,new A.kB(d>=1280?4:3,16,16,1,262),new C.cYV(p,v),x,o,o,B.d5,!0)},
bhV(d){var x,w,v,u,t=null,s=this.aEA(d),r=A.p(16),q=A.p(16),p=A.p(16),o=A.ah(D.L7,1),n=E.dIt(E.GL(d.d,d.r,d.f),720,A.r(t,D.aPu,B.h,t,t,D.aIX,t,t,t,t,t,t,t,t)),m=B.C.j(0.75),l=A.p(999),k=A.ah(B.f.j(0.15),1)
l=A.bf(t,A.r(t,A.d(d.e.toUpperCase(),t,t,t,t,t,D.dZp,t,t,t),B.h,t,t,new A.u(m,t,k,l,t,t,B.k),t,t,t,t,L.uo,t,t,t),t,t,10,t,10,t)
m=s?B.aj.j(0.2):B.C.j(0.6)
k=A.p(999)
x=A.ah(s?H.bC.j(0.5):B.f.j(0.3),1)
w=y.p
v=A.a([],w)
if(s)v.push(D.bsX)
else v.push(A.r(t,t,B.h,t,t,F.Wo,t,6,t,t,t,t,t,6))
v.push(B.bA)
u=s?"LIDO":"N\xc3O LIDO"
v.push(A.d(u,t,t,t,t,t,A.af(t,t,s?I.fH:B.f.j(0.85),t,t,t,t,t,t,t,t,9.5,t,t,B.Y,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t))
u=d.w
return A.aX(!1,B.H,!0,r,A.aA(!1,q,!0,A.r(t,A.x(A.a([new A.ac(t,160,new A.aN(B.V,t,B.c0,B.v,A.a([n,l,A.bf(t,A.r(t,A.M(v,B.j,t,B.d,B.F,0,t,t),B.h,t,t,new A.u(m,t,x,k,t,t,B.k),t,t,t,t,N.fd,t,t,t),t,t,t,10,10,t)],w),t),t),A.Z(new A.B(B.ac,A.x(A.a([A.Z(A.d(d.b,t,3,B.x,t,t,A4.awf,t,t,t),1),A.M(A.a([D.bxL,B.bA,A.d(B.b.aN(B.m.n(A.d9(u)),2,"0")+" de "+A_.yS[A.cA(u)-1],t,t,t,t,t,D.e5d,t,t,t),B.bF,D.bqh],w),B.j,t,B.d,B.e,0,t,t)],w),B.n,t,B.d,B.e,0,B.i),t),1)],w),B.av,t,B.d,B.e,0,B.i),B.a1,t,t,new A.u(t,t,o,p,t,t,B.k),t,t,t,t,t,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cYS(this,d),t,t,t,t,t,t,t),B.h,B.y,0,t,t,t,t,t,B.R)},
bMo(){var x=this,w=null,v=y.p,u=A.Z(A.x(A.a([A.M(A.a([A.r(w,w,B.h,w,w,new A.u(B.o,w,w,A.p(999),w,w,B.k),w,20,w,w,w,w,w,3),B.ae,D.ebZ],v),B.j,w,B.d,B.e,0,w,w),B.aa,D.dg9],v),B.n,w,B.d,B.e,0,B.i),1),t=B.f.j(0.1),s=A.p(999),r=A.p(999),q=A.p(999),p=A.ah(B.f.j(0.1),1),o=x.z,n=A.d(o?"Ver menos":"Ver todos",w,w,w,w,w,O.fB,w,w,w)
u=A.a([A.M(A.a([u,A.aX(!1,B.H,!0,s,A.aA(!1,r,!0,A.r(w,A.M(A.a([n,B.bA,A.al(o?A2.qW:B.bY,B.f,w,w,w,14)],v),B.j,w,B.d,B.F,0,w,w),B.h,w,w,new A.u(w,w,p,q,w,w,B.k),w,w,w,w,B.fb,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.cZ_(x),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.R)],v),B.n,w,B.d,B.e,0,w,w),B.K],v)
if(x.z)for(t=J.aj(x.f);t.t();)B.c.v(u,A.a([x.bAt(t.gC(t)),B.X],v))
else u.push(new A.ac(w,372,A8.fU(!0,180,w,new C.cZ0(x),J.aq(x.f),w,w,w,w,B.E,new C.cZ1(),!1),w))
return A.x(u,B.av,w,B.d,B.e,0,B.i)},
axx(d,e){var x,w=null,v=d.d
if(!B.b.O(v,"http")){x=d.e
v=x.length!==0&&B.b.O(B.c.gN(x),"http")?B.c.gN(x):""}if(v.length===0)return A.r(w,D.aQ0,B.h,B.y,w,w,w,e,w,w,w,w,w,w)
return A.hF(v,B.w,720,new C.cYG(e),B.aV,!1,e,w,w,w,w,B.cj,1/0)},
bgS(d){return this.axx(d,null)},
bhZ(d){var x,w,v,u=null,t=A.p(16),s=A.ah(B.f.j(0.12),1),r=y.p,q=A.a([this.bgS(d)],r)
if(d.gaWe()>1){x=B.C.j(0.75)
w=A.p(999)
v=A.ah(B.f.j(0.15),1)
q.push(A.bf(u,A.r(u,A.M(A.a([D.btu,B.bA,A.d(""+d.gaWe(),u,u,u,u,u,A1.lL,u,u,u)],r),B.j,u,B.d,B.F,0,u,u),B.h,u,u,new A.u(x,u,v,w,u,u,B.k),u,u,u,u,B.fL,u,u,u),u,u,u,10,10,u))}t=A.a([A.r(u,new A.aN(B.V,u,B.c0,B.v,q,u),B.a1,u,u,new A.u(B.y,u,s,t,u,u,B.k),u,325,u,u,u,u,u,u),B.M,A.d(d.b,u,1,B.x,u,u,B.he,u,u,u)],r)
s=d.c
if(s.length!==0)t.push(A.d(s,u,1,B.x,u,u,D.dZx,u,u,u))
return new A.ac(260,u,A.aA(!1,u,!0,A.x(t,B.n,u,B.d,B.e,0,B.i),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.cYT(this,d),u,u,u,u,u,u,u),u)},
bAt(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.as.h(0,d.a),h=i===!0
i=A.p(16)
x=A.p(16)
w=A.p(16)
v=A.ah(B.f.j(0.1),1)
u=A.p(12)
t=A.ah(B.f.j(0.1),1)
u=A.r(j,k.axx(d,80),B.a1,j,j,new A.u(B.y,j,t,u,j,j,B.k),j,80,j,j,j,j,j,64)
t=y.p
s=A.a([A.d(d.b,j,1,B.x,j,j,Q.ef,j,j,j)],t)
r=d.c
if(r.length!==0)B.c.v(s,A.a([B.aD,A.d(r,j,1,B.x,j,j,D.AI,j,j,j)],t))
s=A.Z(A.x(s,B.n,j,B.d,B.e,0,B.i),1)
r=h?B.aj.j(0.2):B.f.j(0.05)
q=A.p(999)
p=A.p(999)
o=A.p(999)
n=A.ah(h?H.bC.j(0.5):B.f.j(0.15),1)
m=h?B.d4:Aa.yv
m=A.al(m,h?H.bC:B.f.j(0.45),j,j,j,14)
l=h?"Visto":"N\xe3o visto"
return A.aX(!1,B.H,!0,i,A.aA(!1,x,!0,A.r(j,A.M(A.a([u,B.cf,s,B.U,A.aX(!1,B.H,!0,q,A.aA(!1,p,!0,A.r(j,A.M(A.a([m,B.aL,A.d(l,j,j,j,j,j,A.af(j,j,h?I.fH:A.d8(2365587455),j,j,j,j,j,j,j,j,11,j,j,B.q,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],t),B.j,j,B.d,B.F,0,j,j),B.h,j,j,new A.u(j,j,n,o,j,j,B.k),j,j,j,j,B.fb,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.cYW(k,d),j,j,j,j,j,j,j),B.h,r,0,j,j,j,j,j,B.R)],t),B.j,j,B.d,B.e,0,j,j),B.h,j,j,new A.u(j,j,v,w,j,j,B.k),j,j,j,j,B.hn,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.cYX(k,d),j,j,j,j,j,j,j),B.h,B.y,0,j,j,j,j,j,B.R)}}
C.Sw.prototype={
K(){return new C.aLa()},
bVP(d){return this.e.$1(d)}}
C.aLa.prototype={
a2(){this.a7()
this.oX()},
oX(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$oX=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
q=s.a
x=7
return A.b(q.bVP(q.c),$async$oX)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.cbR(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.cbS(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$oX,w)},
A(d){var x,w,v,u=this,t=null,s=u.a.c,r=A.ab(d,B.T,y.w).w,q=s.f,p=y.p,o=A.a([E.dIt(E.GL(s.d,s.r,q),1080,A.r(t,D.aQc,B.h,t,t,D.aJQ,t,t,t,t,t,t,t,t)),D.b_W],p),n=B.d8.j(0.2),m=A.p(999),l=A.ah(G.cT.j(0.35),1)
m=A.r(t,A.d(s.e.toUpperCase(),t,t,t,t,t,D.dVd,t,t,t),B.h,t,t,new A.u(n,t,l,m,t,t,B.k),t,t,t,t,L.uo,t,t,t)
l=B.aj.j(0.2)
n=A.p(999)
x=A.ah(H.bC.j(0.5),1)
u.a.toString
w=A.al(R.dq,I.fH,t,t,t,12)
v=s.w
v=A.a([A.cs(B.az,A.a([m,A.r(t,A.M(A.a([w,B.bA,A.d("LIDO",t,t,t,t,t,A.af(t,t,A.d8(4285458359),t,t,t,t,t,t,t,t,9.5,t,t,B.Y,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t)],p),B.j,t,B.d,B.F,0,t,t),B.h,t,t,new A.u(l,t,x,n,t,t,B.k),t,t,t,t,N.fd,t,t,t),A.M(A.a([D.bqa,B.bA,A.d(B.b.aN(B.m.n(A.d9(v)),2,"0")+" de "+B.jm[A.cA(v)-1]+" de "+A.cH(v),t,t,t,t,t,D.AI,t,t,t)],p),B.j,t,B.d,B.F,0,t,t)],p),B.fm,t,8,8),B.K,A.d(s.b,t,t,t,t,t,D.dY4,t,t,t),B.K],p)
n=u.d
if(n!=null&&n.length!==0)v.push(new E.adB(n,16,t))
else if(u.e)v.push(D.ef0)
else{n=s.c
v.push(A.d(n.length===0?"Confira a \xedntegra desta not\xedcia jur\xeddica clicando no link abaixo.":n,t,t,t,t,t,D.dZk,t,t,t))}if(B.b.O(q,"http"))B.c.v(v,A.a([B.aI,A.aX(!1,B.H,!0,A.p(12),A.aA(!1,A.p(12),!0,D.dfB,t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cbT(s),t,t,t,t,t,t,t),B.h,B.bj,0,t,t,t,t,t,B.R)],p))
v.push(B.bp)
q=A.bn(!0,t,A.a([new A.ac(t,224,new A.aN(B.V,t,B.c0,B.v,o,t),t),new A.B(B.cb,A.x(v,B.n,t,B.d,B.e,0,B.i),t)],p),t,t,B.W,t,t,B.B,!0)
o=B.C.j(0.6)
n=B.f.j(0.2)
return new A.bV(B.b4,t,t,A.r(t,new A.aN(B.V,t,B.a_,B.v,A.a([q,A.bf(t,A.aX(!1,B.H,!0,t,A.aA(!1,t,!0,D.atF,B.b1,!0,t,t,t,t,t,t,t,t,t,t,t,new C.cbU(d),t,t,t,t,t,t,t),B.h,o,0,t,t,new A.hf(0,new A.as(n,1,B.D,-1)),t,t,B.R),t,t,t,16,16,t)],p),t),B.a1,t,new A.ay(0,672,0,r.a.b*0.92),D.aIS,t,t,t,t,t,t,t,t),t)}}
C.yY.prototype={
K(){return new C.aFn()}}
C.aFn.prototype={
gbFs(){var x=this.a.c.e,w=A.a0(x).i("R<1>"),v=A.G(new A.R(x,new C.bTt(),w),w.i("J.E"))
if(v.length!==0)return v
x=this.a.c.d
if(B.b.O(x,"http"))return A.a([x],y.s)
return B.t},
A(d){var x=this,w=null,v=x.a.c,u=x.gbFs(),t=y.p,s=A.a([A.d(v.b,w,1,B.x,w,w,Q.ef,w,w,w)],t),r=v.c
if(r.length!==0)s.push(A.d(r,w,1,B.x,w,w,D.dZm,w,w,w))
s=A.Z(A.x(s,B.n,w,B.d,B.e,0,B.i),1)
r=B.f.j(0.1)
t=A.a([A.r(w,A.M(A.a([s,B.U,A.aX(!1,B.H,!0,w,A.aA(!1,w,!0,D.atF,B.b1,!0,w,w,w,w,w,w,w,w,w,w,w,x.a.d,w,w,w,w,w,w,w),B.h,r,0,w,w,B.b1,w,w,B.R)],t),B.j,w,B.d,B.e,0,w,w),B.h,w,w,D.aIZ,w,w,w,w,D.b3P,w,w,w)],t)
s=u.length
if(s>1){r=x.d
t.push(A.fl(B.f.j(0.12),w,w,w,3,w,w,(r+1)/s,Ab.Vv))}s=u.length
t.push(A.Z(s===0?D.aPr:A.Pn(!1,B.v,w,new C.bTw(u),s,w,new C.bTx(x),!0,B.E),1))
s=u.length
if(s>1)t.push(new A.B(D.b2U,A.d(""+(x.d+1)+" de "+s,w,w,w,w,w,D.AI,w,w,w),w))
return A.aX(!1,B.H,!0,w,A.x(t,B.j,w,B.d,B.e,0,B.i),B.h,K.Cm,0,w,w,w,w,w,B.R)}}
var z=a.updateTypes(["C(hN)","vD(aV<c,o>)","o(vD,vD)","o(hN,hN)","a9<~>()","Sw(D)","yY(D,cd<U>,cd<U>)","a9<c?>(hN)"])
C.dDo.prototype={
$1(d){return new C.vD(d.a,d.b)},
$S:z+1}
C.dDp.prototype={
$2(d,e){return B.b.ab(e.a,d.a)},
$S:z+2}
C.dFJ.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.dFK.prototype={
$1(d){var x=d.f
return x.length===0||this.a.E(0,x)},
$S:z+0}
C.dFL.prototype={
$2(d,e){return e.w.ab(0,d.w)},
$S:z+3}
C.cYO.prototype={
$0(){var x=this.a
x.x=!0
x.y=!1},
$S:0}
C.cYP.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.cYQ.prototype={
$0(){var x=this.a
x.x=!1
x.y=J.bF(x.e)},
$S:0}
C.cYR.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.cYL.prototype={
$0(){var x=this.a
x.x=!0
x.y=!1},
$S:0}
C.cYM.prototype={
$0(){var x=this.a
x.e=this.b
x.x=!1},
$S:0}
C.cYN.prototype={
$0(){var x=this.a
x.x=!1
x.y=!0},
$S:0}
C.cYJ.prototype={
$0(){var x=this,w=x.b
if(w!=null)x.a.Q=J.bB(y.j.a(B.S.bx(0,w,null)),new C.cYH(),y.N).dc(0)
w=x.c
if(w!=null)x.a.as=J.ml(y.f.a(B.S.bx(0,w,null)),new C.cYI(),y.N,y.y)},
$S:0}
C.cYH.prototype={
$1(d){return A.n(d)},
$S:24}
C.cYI.prototype={
$2(d,e){return new A.aV(A.n(d),J.A(e,!0),y.k)},
$S:577}
C.cYK.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.cYY.prototype={
$0(){var x=this.a,w=A.ck(x.Q,y.N)
w.E(0,this.b.gUO())
return x.Q=w},
$S:0}
C.cYz.prototype={
$0(){var x=this.a,w=A.c9(x.as,y.N,y.y)
w.m(0,this.b.a,this.c)
return x.as=w},
$S:0}
C.cYw.prototype={
$1(d){this.a.a.toString
return new C.Sw(this.b,!0,C.eM3(),null)},
$S:z+5}
C.cYy.prototype={
$3(d,e,f){return new C.yY(this.a,new C.cYx(d),null)},
$C:"$3",
$R:3,
$S:z+6}
C.cYx.prototype={
$0(){return A.ad(this.a,!1).bX()},
$S:0}
C.cZ2.prototype={
$0(){var x,w=this.a.at,v=w.f
if(v.length===0)return
x=w.gbj(0).at
x.toString
v=B.c.gd3(v).Q
v.toString
w.eK(B.l.U(x+this.b,0,v),B.d9,B.cM)},
$S:0}
C.cYF.prototype={
$0(){var x=this.a
x.l(new C.cYE(x))
x.GQ()},
$S:0}
C.cYE.prototype={
$0(){return this.a.r=""},
$S:0}
C.cYD.prototype={
$0(){var x=this.a
x.l(new C.cYC(x,this.b))
x.GQ()},
$S:0}
C.cYC.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.cYB.prototype={
$0(){var x=this.a
return x.l(new C.cYA(x,this.b))},
$S:0}
C.cYA.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.cYU.prototype={
$2(d,e){var x=null,w=A.p(16),v=A.ah(D.L7,1),u=y.p
return A.r(x,A.x(A.a([A.r(x,x,B.h,B.f.j(0.06),x,x,x,160,x,x,x,x,x,x),new A.B(B.ac,A.x(A.a([A.r(x,x,B.h,x,x,new A.u(B.f.j(0.08),x,x,A.p(4),x,x,B.k),x,14,x,x,x,x,x,x),B.M,A.ua(B.w,A.r(x,x,B.h,x,x,new A.u(B.f.j(0.08),x,x,A.p(4),x,x,B.k),x,14,x,x,x,x,x,x),x,0.66)],u),B.n,x,B.d,B.e,0,B.i),x)],u),B.av,x,B.d,B.e,0,B.i),B.h,x,x,new A.u(B.y,x,v,w,x,x,B.k),x,x,x,x,x,x,x,x)},
$S:163}
C.cYV.prototype={
$2(d,e){return this.a.bhV(this.b[e])},
$S:23}
C.cYS.prototype={
$0(){return this.a.b9E(this.b)},
$S:0}
C.cZ_.prototype={
$0(){var x=this.a
return x.l(new C.cYZ(x))},
$S:0}
C.cYZ.prototype={
$0(){var x=this.a
return x.z=!x.z},
$S:0}
C.cZ1.prototype={
$2(d,e){return B.cf},
$S:11}
C.cZ0.prototype={
$2(d,e){var x=this.a
return x.bhZ(J.w(x.f,e))},
$S:23}
C.cYG.prototype={
$3(d,e,f){var x=null
return A.r(x,D.aPD,B.h,B.y,x,x,x,this.a,x,x,x,x,x,x)},
$S:42}
C.cYT.prototype={
$0(){return this.a.aB3(this.b)},
$S:0}
C.cYX.prototype={
$0(){return this.a.aB3(this.b)},
$S:0}
C.cYW.prototype={
$0(){return this.a.BZ(this.b)},
$S:0}
C.cbR.prototype={
$0(){var x=this.a
x.d=this.b
x.e=!1},
$S:0}
C.cbS.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cbT.prototype={
$0(){return A.iX(A.d5(this.a.f,0,null),B.eb,null)},
$S:0}
C.cbU.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.bTt.prototype={
$1(d){return B.b.O(d,"http")},
$S:1}
C.bTx.prototype={
$1(d){var x=this.a
return x.l(new C.bTu(x,d))},
$S:28}
C.bTu.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.bTw.prototype={
$2(d,e){var x=null
return A.aR(new A.b2(B.q2,A.hF(this.a[e],B.w,1120,new C.bTv(),B.cQ,!1,x,x,x,x,x,B.cj,x),x),x,x,x)},
$S:578}
C.bTv.prototype={
$3(d,e,f){return D.bpr},
$S:123};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"eM3","dFs",7)
w(C.ame.prototype,"gbpz","oX",4)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.vD,A.Q)
w(A.c0,[C.dDo,C.dFJ,C.dFK,C.cYH,C.cYw,C.cYy,C.cYG,C.bTt,C.bTx,C.bTv])
w(A.cM,[C.dDp,C.dFL,C.cYI,C.cYU,C.cYV,C.cZ1,C.cZ0,C.bTw])
w(A.Y,[C.Ko,C.Sw,C.yY])
w(A.a7,[C.ame,C.aLa,C.aFn])
w(A.cm,[C.cYO,C.cYP,C.cYQ,C.cYR,C.cYL,C.cYM,C.cYN,C.cYJ,C.cYK,C.cYY,C.cYz,C.cYx,C.cZ2,C.cYF,C.cYE,C.cYD,C.cYC,C.cYB,C.cYA,C.cYS,C.cZ_,C.cYZ,C.cYT,C.cYX,C.cYW,C.cbR,C.cbS,C.cbT,C.cbU,C.bTu])})()
A.bE(b.typeUniverse,JSON.parse('{"Sw":{"Y":[],"m":[]},"Ko":{"Y":[],"m":[]},"ame":{"a7":["Ko"]},"aLa":{"a7":["Sw"]},"yY":{"Y":[],"m":[]},"aFn":{"a7":["yY"]}}'))
var y=(function rtii(){var x=A.K
return{b:x("vD"),O:x("q<F>"),g:x("q<aL>"),T:x("q<a9<@>>"),R:x("q<fT>"),t:x("q<V<c,@>>"),s:x("q<c>"),p:x("q<m>"),Y:x("L<vD>"),a:x("L<hN>"),j:x("L<@>"),k:x("aV<c,C>"),P:x("V<c,@>"),f:x("V<@,@>"),w:x("d7"),U:x("hN"),K:x("Q"),N:x("c"),W:x("z<c>"),y:x("C"),z:x("@"),S:x("o"),u:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aHW=new A.ay(0,1/0,38,1/0)
D.aI6=new A.ay(52,1/0,0,1/0)
D.aI8=new A.ay(0,1/0,215,235)
D.aTb=new A.F(1,0.043137254901960784,0.09803921568627451,0.17254901960784313,B.p)
D.aIB=new A.u(D.aTb,null,null,B.eS,B.rc,null,B.k)
D.aVq=new A.F(0.14901960784313725,1,1,1,B.p)
D.K2=new A.as(D.aVq,1,B.D,-1)
D.aHb=new A.br(D.K2,D.K2,B.A,D.K2)
D.aIS=new A.u(B.y,null,D.aHb,A0.i1,null,null,B.k)
D.Y2=new A.F(0.2,0.1450980392156863,0.38823529411764707,0.9215686274509803,B.p)
D.cnA=x([D.Y2,B.y],y.O)
D.bZ9=new A.aY(B.aO,B.b2,B.Q,D.cnA,null,null)
D.aIX=new A.u(null,null,null,null,null,D.bZ9,B.k)
D.aH5=new A.br(B.A,B.A,B.x0,B.A)
D.aIZ=new A.u(K.Cm,null,D.aH5,null,null,null,B.k)
D.cHp=x([D.Y2,P.Cu],y.O)
D.bYr=new A.aY(B.aO,B.b2,B.Q,D.cHp,null,null)
D.aJQ=new A.u(null,null,null,null,null,D.bYr,B.k)
D.oq=new A.F(0.5490196078431373,1,1,1,B.p)
D.dYc=new A.t(!0,D.oq,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehb=new A.E("Este post ainda n\xe3o tem slides publicados na base.",null,D.dYc,B.I,null,null,null,null,null,null,null)
D.dfO=new A.B(A3.iH,D.ehb,null)
D.aPr=new A.cU(B.w,null,null,D.dfO,null)
D.Y1=new A.F(0.6,0.3764705882352941,0.6470588235294118,0.9803921568627451,B.p)
D.a3O=new A.a4(B.e9,32,D.Y1,null,null,null)
D.aPu=new A.cU(B.w,null,null,D.a3O,null)
D.brF=new A.a4(B.E9,28,B.oB,null,null,null)
D.aPD=new A.cU(B.w,null,null,D.brF,null)
D.bpv=new A.a4(S.ji,32,B.oB,null,null,null)
D.aQ0=new A.cU(B.w,null,null,D.bpv,null)
D.bwR=new A.a4(B.e9,40,D.Y1,null,null,null)
D.aQc=new A.cU(B.w,null,null,D.bwR,null)
D.L7=new A.F(0.0784313725490196,1,1,1,B.p)
D.cNI=x([B.l8,B.J,P.Cu],y.O)
D.bXZ=new A.aY(B.aT,B.b4,B.Q,D.cNI,B.yT,null)
D.aJ0=new A.u(null,null,null,null,null,D.bXZ,B.k)
D.b_W=new A.co(D.aJ0,B.aG,null,null)
D.b2U=new A.O(0,8,0,20)
D.a_F=new A.O(13,0,0,0)
D.b3P=new A.O(16,12,16,10)
D.e0Z=new A.t(!0,B.n2,null,"PlayfairDisplay",null,null,14,null,B.bx,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ejm=new A.E("Principais decis\xf5es, julgamentos e atualiza\xe7\xf5es do Direito brasileiro.",null,D.e0Z,null,null,null,null,null,null,null,null)
D.b7p=new A.aO(1,B.P,D.ejm,null)
D.bpr=new A.a4(B.E9,40,B.oB,null,null,null)
D.bqa=new A.a4(T.NJ,14,D.oq,null,null,null)
D.bpl=new A.ag(985170,"MaterialIcons",!1)
D.bqh=new A.a4(D.bpl,16,G.cT,null,null,null)
D.bsX=new A.a4(R.dq,12,I.fH,null,null,null)
D.btb=new A.a4(B.jP,16,G.cT,null,null,null)
D.btu=new A.a4(S.ji,14,B.o,null,null,null)
D.bwc=new A.a4(B.e9,36,B.bs,null,null,null)
D.Yb=new A.F(0.45098039215686275,1,1,1,B.p)
D.bxL=new A.a4(T.NJ,14,D.Yb,null,null,null)
D.cty=x([],A.K("q<vD>"))
D.efa=new A.E("Ler mat\xe9ria original",null,O.fB,null,null,null,null,null,null,null,null)
D.bpZ=new A.a4(W.hp,14,B.f,null,null,null)
D.cE9=x([D.efa,B.O,D.bpZ],y.p)
D.dHJ=new A.aU(B.E,B.d,B.F,B.j,null,B.i,null,0,D.cE9,null)
D.dfB=new A.B(A7.jM,D.dHJ,null)
D.AI=new A.t(!0,D.oq,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e83=new A.E("Toque para passar os slides estilo carrossel",null,D.AI,null,null,null,null,null,null,null,null)
D.dg9=new A.B(D.a_F,D.e83,null)
D.aUP=new A.F(0.9411764705882353,0.043137254901960784,0.09803921568627451,0.17254901960784313,B.p)
D.aSx=new A.F(0.5490196078431373,0.11372549019607843,0.3058823529411765,0.8470588235294118,B.p)
D.aVT=new A.F(0.8784313725490196,0.03137254901960784,0.07058823529411765,0.1411764705882353,B.p)
D.cAV=x([D.aUP,D.aSx,D.aVT],y.O)
D.bY9=new A.aY(B.aO,B.b2,B.Q,D.cAV,B.dx,null)
D.aJf=new A.u(null,null,null,null,null,D.bY9,B.k)
D.b_S=new A.co(D.aJf,B.aG,null,null)
D.drV=new A.dU(0,0,0,0,null,null,D.b_S,null)
D.aKh=new A.u(B.d8,null,null,null,null,null,B.ad)
D.b0c=new A.co(D.aKh,B.aG,null,null)
D.dP5=new A.ac(6,6,D.b0c,null)
D.dsk=new A.dU(null,-2,-4,null,null,null,D.dP5,null)
D.atF=new A.ac(40,40,B.OH,null)
D.dP_=new A.ac(null,36,null,null)
D.dVd=new A.t(!0,B.hH,null,null,null,null,11,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dY4=new A.t(!0,B.f,null,null,null,null,24,B.ao,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZk=new A.t(!0,B.op,null,null,null,null,15,null,null,null,null,null,1.65,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZm=new A.t(!0,D.oq,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZp=new A.t(!0,B.hH,null,null,null,null,10,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZx=new A.t(!0,D.oq,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5d=new A.t(!0,D.Yb,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dUv=new A.t(!0,B.f,null,"PlayfairDisplay",null,null,32,B.Y,B.bx,null,null,null,1,null,null,null,null,null,null,null,null,null,B.aaU,null,null,null)
D.ebK=new A.E("Feed Jur\xeddico",null,D.dUv,null,null,null,null,null,null,null,null)
D.avp=new A.t(!0,B.f,null,null,null,null,20,B.ao,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebZ=new A.E("POSTS RESUMIDOS",null,D.avp,null,null,null,null,null,null,null,null)
D.e1j=new A.t(!0,B.xq,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ef0=new A.E("Carregando a not\xedcia completa...",null,D.e1j,null,null,null,null,null,null,null,null)
D.e2l=new A.t(!0,B.hH,null,null,null,null,10,B.Y,null,2.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efd=new A.E("EM TEMPO REAL",null,D.e2l,null,null,null,null,null,null,null,null)
D.e0v=new A.t(!0,B.hH,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eg1=new A.E("Tentar de novo",null,D.e0v,null,null,null,null,null,null,null,null)
D.ehC=new A.E("NOT\xcdCIAS JUR\xcdDICAS",null,D.avp,null,null,null,null,null,null,null,null)
D.f8F=new A.z("feed-desktop-alternancia-areas",y.W)})()};
(a=>{a["+Bba5w1uafvvIVC4c8ODXh2zIY8="]=a.current})($__dart_deferred_initializers__);