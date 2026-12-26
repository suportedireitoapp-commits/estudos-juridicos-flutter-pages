((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,N,V,O,W,X,Y,Z,E,F,C={
eF2(d,e,f,g,h){var x,w,v,u,t=null,s=e.length
if(B.m.a2(s,2)!==0)throw A.y(A.d6('"positions" length must be even.',t))
x=f.length
if(x*2!==s)throw A.y(A.d6('"positions" and "colors" lengths must match.',t))
s=B.H4.aN(g,new C.bkA(e))
if(s)throw A.y(A.d6('"indices" values must be valid indices in the positions list.',t))
if(!B.RV.gae(e)){$.ar()
w=J.e33(B.iu.gcQ(f),f.byteOffset,x)
s=$.eA2()[d.a]
x=$.dU.bZ()
v=w
u=new A.ay0(A.kW(x,"MakeVertices",[s,e,null,v,g]))}else u=t
return C.eF1(u)},
eF1(d){var x=new C.bky(d)
x.bbC(d)
return x},
bky:function bky(d){this.a=d
this.b=$
this.c=!1},
bkA:function bkA(d){this.a=d},
bkz:function bkz(){},
c0x:function c0x(d,e){this.a=d
this.b=e},
eZ3(d){var x=d==null?null:B.b.q(J.a0(d))
return x==null?"":x},
eZy(d){var x,w,v,u,t,s=A.K(y.N,y.S)
for(x=d.length,w=0;w<d.length;d.length===x||(0,A.J)(d),++w){v=d[w].hS()
u=""+v.ge8()+"-"+B.b.aP(B.m.p(v.gei()),2,"0")+"-"+B.b.aP(B.m.p(v.geC()),2,"0")
v=s.h(0,u)
s.n(0,u,(v==null?0:v)+1)}x=s.$ti.i("by<1,2>")
x=A.eU(new A.by(s,x),new C.dSJ(),x.i("L.E"),y.b)
t=A.I(x,A.N(x).i("L.E"))
B.c.bh(t,new C.dSK())
return t},
dWk(d,e,f){if(e!=null)return e
return E.xJ(f)},
dUS(){var x=0,w=A.m(y.Y),v,u,t,s,r,q,p
var $async$dUS=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:p=$.b5().b
p===$&&A.e()
x=3
return A.b(p.a3("noticias_juridicas").aB(0,"data_publicacao").rt("data_publicacao","is",null).cl(0,"data_publicacao",!1).bH(800).aH(0,B.bf),$async$dUS)
case 3:u=e
t=A.a([],y.g)
for(p=J.dB(u,y.P),s=A.N(p),p=new A.b9(p,p.gD(p),s.i("b9<b7.E>")),s=s.i("b7.E");p.t();){r=p.d
r=J.w(r==null?s.a(r):r,"data_publicacao")
r=r==null?null:B.b.q(J.a0(r))
q=A.ej(r==null?"":r)
if(q!=null)t.push(q)}v=C.eZy(t)
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$dUS,w)},
eoe(d,e,f){var x,w,v,u,t="data_publicacao",s=$.b5().b
s===$&&A.e()
x=s.a3("noticias_juridicas").aB(0,d).cl(0,t,!1)
s=f==null
if(!s)x=x.ab("fonte",f)
if(e.length!==0){w=A.E6(e+"T00:00:00")
v=w.eI(864e8)
u=x.aue(t,w.d4().cd()).ciT(t,v.d4().cd())
x=u.bH(s?24:12)}else x=x.bH(s?12:8)
return x.aH(0,B.bf)},
b6k(d){return C.f06(d)},
f06(d){var x=0,w=A.m(y.a),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$b6k=A.i(function(e,a0){if(e===1){t.push(a0)
x=u}for(;;)switch(x){case 0:g=null
u=4
s=A.a([],y.T)
for(m=0;m<3;++m){r=F.af0[m]
J.bf(s,C.eoe("id, titulo, imagem_url, categoria, data_publicacao, resumo, fonte, link, conteudo_md",d,r))}x=7
return A.b(A.eG(s,!1,y.z),$async$b6k)
case 7:q=a0
p=A.a([],y.t)
for(s=J.ag(q),l=y.j,k=y.P;s.t();){o=s.gC(s)
J.em(p,J.dB(l.a(o),k))}g=p
u=2
x=6
break
case 4:u=3
f=t.pop()
x=8
return A.b(C.eoe("id, titulo, imagem_url, categoria, data_publicacao, resumo, link, conteudo_md",d,null),$async$b6k)
case 8:n=a0
i=J.dB(y.j.a(n),y.P)
g=i
x=6
break
case 3:x=2
break
case 6:s=J.bI(g,E.esa(),y.U).bK(0,new C.dV6())
p=s.$ti.i("V<L.E>")
h=A.I(new A.V(s,new C.dV7(A.as(y.N)),p),p.i("L.E"))
B.c.bh(h,new C.dV8())
v=h
x=1
break
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$b6k,w)},
dUQ(d){return C.f00(d)},
f00(d){var x=0,w=A.m(y.u),v,u,t,s,r
var $async$dUQ=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:s=$.b5().b
s===$&&A.e()
r=J
x=3
return A.b(s.a3("noticias_juridicas").aB(0,"conteudo_md").ab("id",d.gW4()).bH(1).aH(0,B.bf),$async$dUQ)
case 3:u=r.dB(f,y.P)
if(u.gD(u)===0){v=null
x=1
break}t=C.eZ3(J.w(u.gN(u),"conteudo_md"))
v=t.length===0?null:t
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$dUQ,w)},
eMW(d){return new C.Lq(d,null)},
eOS(d,e){return new C.zG(e,d,null)},
wa:function wa(d,e){this.a=d
this.b=e},
dSJ:function dSJ(){},
dSK:function dSK(){},
dV6:function dV6(){},
dV7:function dV7(d){this.a=d},
dV8:function dV8(){},
Lq:function Lq(d,e){this.c=d
this.a=e},
apD:function apD(d,e,f,g,h,i,j){var _=this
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
dbH:function dbH(d){this.a=d},
dbI:function dbI(d,e){this.a=d
this.b=e},
dbJ:function dbJ(d){this.a=d},
dbK:function dbK(d,e){this.a=d
this.b=e},
dbE:function dbE(d){this.a=d},
dbF:function dbF(d,e){this.a=d
this.b=e},
dbG:function dbG(d){this.a=d},
dbC:function dbC(d,e,f){this.a=d
this.b=e
this.c=f},
dbA:function dbA(){},
dbB:function dbB(){},
dbD:function dbD(d,e){this.a=d
this.b=e},
dbR:function dbR(d,e){this.a=d
this.b=e},
dbs:function dbs(d,e,f){this.a=d
this.b=e
this.c=f},
dbp:function dbp(d,e){this.a=d
this.b=e},
dbr:function dbr(d){this.a=d},
dbq:function dbq(d){this.a=d},
dbW:function dbW(d,e){this.a=d
this.b=e},
dby:function dby(d){this.a=d},
dbx:function dbx(d){this.a=d},
dbw:function dbw(d,e){this.a=d
this.b=e},
dbv:function dbv(d,e){this.a=d
this.b=e},
dbu:function dbu(d,e){this.a=d
this.b=e},
dbt:function dbt(d,e){this.a=d
this.b=e},
dbN:function dbN(){},
dbO:function dbO(d,e){this.a=d
this.b=e},
dbL:function dbL(d,e){this.a=d
this.b=e},
dbT:function dbT(d){this.a=d},
dbS:function dbS(d){this.a=d},
dbV:function dbV(){},
dbU:function dbU(d){this.a=d},
dbz:function dbz(d){this.a=d},
dbM:function dbM(d,e){this.a=d
this.b=e},
dbQ:function dbQ(d,e){this.a=d
this.b=e},
dbP:function dbP(d,e){this.a=d
this.b=e},
TO:function TO(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aRx:function aRx(){var _=this
_.d=null
_.e=!0
_.c=_.a=null},
clD:function clD(d,e){this.a=d
this.b=e},
clE:function clE(d){this.a=d},
clF:function clF(d){this.a=d},
clG:function clG(d){this.a=d},
zG:function zG(d,e,f){this.c=d
this.d=e
this.a=f},
aL7:function aL7(){this.d=0
this.c=this.a=null},
c0O:function c0O(){},
c0S:function c0S(d){this.a=d},
c0P:function c0P(d,e){this.a=d
this.b=e},
c0R:function c0R(d){this.a=d},
c0Q:function c0Q(){},
ayL:function ayL(d){this.a=d},
aba:function aba(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.a=n},
H_:function H_(d){var _=this
_.a=d
_.c=_.b=0
_.d=!0},
alC:function alC(d,e,f,g,h,i,j,k,l,m){var _=this
_.d=$
_.e=d
_.f=e
_.r=0
_.mb$=f
_.wI$=g
_.oC$=h
_.EW$=i
_.b4$=j
_.b2$=k
_.bS$=l
_.b6$=m
_.c=_.a=null},
ctL:function ctL(d,e){this.a=d
this.b=e},
ctK:function ctK(){},
ctM:function ctM(d){this.a=d},
ctN:function ctN(d){this.a=d},
aO8:function aO8(d,e,f){this.b=d
this.c=e
this.a=f},
c89:function c89(d,e,f){this.a=d
this.b=e
this.c=f},
asQ:function asQ(){},
b3v:function b3v(){}},D,A_,K,A0,A1,A2,A3,A4,P,A5,A6,Q,R,L,A7,H,A8,A9,Aa,Ab,Ac,Ad,S,Ae,Af,I,Ag,M,T,Ah,Ai,Aj,Ak,Al,G,U
J=c[1]
A=c[0]
B=c[2]
N=c[767]
V=c[763]
O=c[761]
W=c[757]
X=c[94]
Y=c[762]
Z=c[525]
E=c[143]
F=c[756]
C=a.updateHolder(c[41],C)
D=c[755]
A_=c[101]
K=c[707]
A0=c[753]
A1=c[760]
A2=c[759]
A3=c[394]
A4=c[664]
P=c[546]
A5=c[306]
A6=c[459]
Q=c[768]
R=c[462]
L=c[561]
A7=c[766]
H=c[343]
A8=c[161]
A9=c[735]
Aa=c[309]
Ab=c[496]
Ac=c[308]
Ad=c[307]
S=c[488]
Ae=c[206]
Af=c[544]
I=c[411]
Ag=c[765]
M=c[131]
T=c[565]
Ah=c[758]
Ai=c[636]
Aj=c[270]
Ak=c[764]
Al=c[711]
G=c[538]
U=c[769]
C.bky.prototype={
bbC(d){var x=this,w=x.a
if(w!=null){w=A.aKC(x,w,"Vertices",new C.bkz(),y.J)
x.b!==$&&A.bQ()
x.b=w}else{x.b!==$&&A.bQ()
x.b=null}},
gVc(){if(this.c)throw A.y(A.aX("Attempted to use a disposed Vertices."))
return this.a},
m(){if(this.c)return
var x=this.b
x===$&&A.e()
if(x!=null)x.m()
this.c=!0}}
C.c0x.prototype={
P(){return"VertexMode."+this.b}}
C.wa.prototype={}
C.Lq.prototype={
J(){var x=y.N
return new C.apD(D.cAJ,F.Ga,K.QD,F.n5,A.as(x),A.K(x,y.y),A.ix(0,!0,null,null))}}
C.apD.prototype={
a1(){this.a7()
this.pl()
this.Cs()},
m(){this.at.m()
this.Z()},
pl(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$pl=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.dbH(s))
u=4
s.a.toString
x=7
return A.b(C.dUS(),$async$pl)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.dbI(s,r))
x=8
return A.b(s.Hu(),$async$pl)
case 8:u=2
x=6
break
case 4:u=3
m=t.pop()
if(s.c==null){x=1
break}s.l(new C.dbJ(s))
x=6
break
case 3:x=2
break
case 6:u=10
s.a.toString
x=13
return A.b(A_.b6l(),$async$pl)
case 13:q=e
if(s.c!=null)s.l(new C.dbK(s,q))
u=2
x=12
break
case 10:u=9
l=t.pop()
p=A.a3(l)
o=A.al(l)
x=12
break
case 9:x=2
break
case 12:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$pl,w)},
Hu(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p
var $async$Hu=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:s.l(new C.dbE(s))
u=4
s.a.toString
x=7
return A.b(C.b6k(C.dWk(s.d,s.r,new A.aN(Date.now(),0,!1))),$async$Hu)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.dbF(s,r))
u=2
x=6
break
case 4:u=3
p=t.pop()
if(s.c==null){x=1
break}s.l(new C.dbG(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Hu,w)},
Cs(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$Cs=A.i(function(a3,a4){if(a3===1){t.push(a4)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(A.bj(),$async$Cs)
case 7:r=a4
q=A.bh(J.w(r.a,"noticias_read_v1"))
p=A.bh(J.w(r.a,"vacatio:posts_resumidos_vistos"))
if(s.c==null){x=1
break}s.l(new C.dbC(s,q,p))
u=2
x=6
break
case 4:u=3
a1=t.pop()
o=A.a3(a1)
n=A.al(a1)
x=6
break
case 3:x=2
break
case 6:u=9
d=$.b5().b
d===$&&A.e()
a0=d.gaO().e.a
m=a0==null?null:a0.r
if(m==null){x=1
break}x=12
return A.b(d.a3("posts_resumidos_vistos").aB(0,"post_id, visto").ab("user_id",m.a).aH(0,B.bf),$async$Cs)
case 12:l=a4
k=A.ci(s.as,y.N,y.y)
j=k
for(k=J.dB(l,y.P),d=A.N(k),k=new A.b9(k,k.gD(k),d.i("b9<b7.E>")),d=d.i("b7.E");k.t();){a0=k.d
i=a0==null?d.a(a0):a0
a0=J.w(i,"post_id")
a0=a0==null?null:B.b.q(J.a0(a0))
if(a0==null)a0=""
J.bv(j,a0,J.D(J.w(i,"visto"),!0))}x=13
return A.b(A.bj(),$async$Cs)
case 13:h=a4
x=14
return A.b(h.aW("String","vacatio:posts_resumidos_vistos",B.R.bn(j,null)),$async$Cs)
case 14:if(s.c!=null)s.l(new C.dbD(s,j))
u=2
x=11
break
case 9:u=8
a2=t.pop()
g=A.a3(a2)
f=A.al(a2)
x=11
break
case 8:x=2
break
case 11:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Cs,w)},
aH7(d){return this.Q.k(0,d.a)||this.Q.k(0,d.gW4())},
Qp(d){return this.bGi(d)},
bGi(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m
var $async$Qp=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(s.aH7(d)){x=1
break}s.l(new C.dbR(s,d))
u=4
x=7
return A.b(A.bj(),$async$Qp)
case 7:r=f
o=s.Q
o=A.I(o,A.N(o).c)
x=8
return A.b(r.aW("String","noticias_read_v1",B.R.bn(o,null)),$async$Qp)
case 8:u=2
x=6
break
case 4:u=3
m=t.pop()
q=A.a3(m)
p=A.al(m)
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Qp,w)},
Cr(d){return this.bgi(d)},
bgi(d){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i
var $async$Cr=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=d.a
k=s.as.h(0,l)
j=k!==!0
s.l(new C.dbs(s,d,j))
u=4
x=7
return A.b(A.bj(),$async$Cr)
case 7:r=f
x=8
return A.b(r.aW("String","vacatio:posts_resumidos_vistos",B.R.bn(s.as,null)),$async$Cr)
case 8:k=$.b5().b
k===$&&A.e()
n=k.gaO().e.a
q=n==null?null:n.r
if(q==null){x=1
break}x=9
return A.b(k.a3("posts_resumidos_vistos").hC(A.a6(["user_id",q.a,"post_id",l,"visto",j,"updated_at",new A.aN(Date.now(),0,!1).d4().cd()],y.N,y.K),"user_id,post_id"),$async$Cr)
case 9:u=2
x=6
break
case 4:u=3
i=t.pop()
p=A.a3(i)
o=A.al(i)
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Cr,w)},
be5(d){var x,w=null
this.Qp(d)
x=this.c
x.toString
A.dI(B.K,w,new C.dbp(this,d),w,x,!0,!0,!0,w,w,w,!1,!1,y.H)},
aDs(d){var x=this.as.h(0,d.a)
if(x!==!0)this.Cr(d)
x=this.c
x.toString
Aj.HG(B.L,!1,"Fechar post",x,new C.dbr(d),null,B.H,y.H)},
A(d){var x,w,v=this,u=null,t=A.ad(d,B.X,y.w).w.a.a,s=t>=1024?32:24,r=A.b8(u,A.am(B.eh,B.f.j(0.06),u,u,u,120),u,u,u,40,24,u),q=B.df.j(0.2),p=A.r(999),o=y.p
p=A.v(u,new A.aK(B.Q,u,B.Y,B.t,A.a([D.dzP,W.arV,r,new A.B(B.uI,new A.bK(B.a2,u,u,new A.b6(Ah.tW,A.x(A.a([D.bzE,B.M,A.v(u,D.eof,B.h,u,u,new A.t(q,u,A.ai(B.cN.j(0.35),1),p,u,u,B.l),u,u,u,u,L.uB,u,u,u),B.M,D.ekM,B.a_,new A.q0(A.F(A.a([A.v(u,u,B.h,u,u,new A.t(B.cN.j(0.6),u,u,A.r(999),u,u,B.l),u,u,u,u,u,u,u,2),B.ah,D.baG],o),B.as,u,B.d,B.e,0,u),u)],o),B.n,u,B.aq,B.e,0,B.j),u),u),u)],o),u),B.a0,u,D.aJH,D.aK6,u,u,u,u,u,u,u,u)
q=A.a([],o)
if(J.ch(v.d))B.c.v(q,A.a([v.bmd(),B.aR],o))
x=C.dWk(v.d,v.r,new A.aN(Date.now(),0,!1))
r=A.F(A.a([A.v(u,u,B.h,u,u,new A.t(B.df,u,u,A.r(999),u,u,B.l),u,20,u,u,u,u,u,3),B.ah,D.eqD],o),B.i,u,B.d,B.e,0,u)
if(x.length===0)w="Not\xedcias do mundo jur\xeddico em tempo real"
else{w=A.E6(x+"T00:00:00")
w="Not\xedcias de "+(A2.rJ[B.m.a2(A.mY(w),7)]+", "+A.dk(w)+" de "+B.jG[A.cO(w)-1])}w=A.a([A.a1(A.x(A.a([r,B.aa,new A.B(D.a18,A.d(w,u,u,u,u,u,D.B7,u,u,u),u)],o),B.n,u,B.d,B.e,0,B.j),1)],o)
v.a.toString
q.push(A.F(w,B.n,u,B.d,B.e,0,u))
q.push(B.a8)
q.push(v.bu8())
q.push(B.J)
q.push(v.bwF(t))
if(J.ch(v.f))B.c.v(q,A.a([D.dXv,v.bRL()],o))
return A.v(u,A.bu(!0,u,A.a([p,new A.B(new A.P(s,20,s,48),A.aP(new A.b6(A1.KM,A.x(q,B.as,u,B.d,B.e,0,B.j),u),u,u,u),u)],o),u,u,B.W,u,u,B.B,!1),B.h,B.L,u,u,u,u,u,u,u,u,u,u)},
bmd(){var x,w,v,u=this,t=null,s=E.xJ(new A.aN(Date.now(),0,!1)),r=C.dWk(u.d,u.r,new A.aN(Date.now(),0,!1)),q=u.aMI(B.uY,-320),p=y.p,o=A.a([u.bjk(r.length===0)],p)
for(x=J.ag(u.d);x.t();){w=x.gC(x)
v=w.a
B.c.v(o,A.a([B.b_,u.bua(w,r===v,v===s)],p))}return A.F(A.a([D.bwF,B.N,q,B.N,A.a1(A.dp(A.F(o,B.i,t,B.d,B.e,0,t),u.at,B.E,t,t,t,t,!1,B.a9),1),B.N,u.aMI(B.c1,320)],p),B.i,t,B.d,B.e,0,t)},
aMI(d,e){var x=null,w=B.f.j(0.05),v=B.f.j(0.1)
return A.b3(!1,B.H,!0,x,A.aG(!1,x,!0,new A.a9(28,28,A.am(d,D.oK,x,x,x,16),x),B.b8,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dbW(this,e),x,x,x,x,x,x,x),B.h,w,0,x,x,new A.hz(0,new A.av(v,1,B.D,-1)),x,x,B.T)},
bjk(d){var x=null,w=d?B.bl:B.y,v=A.r(12),u=A.r(12),t=A.r(12),s=A.ai(d?B.df:B.f.j(0.08),1)
return A.b3(!1,B.H,!0,v,A.aG(!1,u,!0,A.v(x,A.d("TODAS",x,x,x,x,x,A.ae(x,x,d?B.f:D.oK,x,x,x,x,x,x,x,x,11,x,x,B.V,x,x,!0,x,0.6,x,x,x,x,x,x),x,x,x),B.h,x,x,new A.t(x,x,s,t,x,x,B.l),x,x,x,x,B.hx,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dby(this),x,x,x,x,x,x,x),B.h,w,0,x,x,x,x,x,B.T)},
bua(d,e,f){var x,w,v,u,t=null,s=A.E6(d.a+"T00:00:00"),r=e?B.bl:B.y,q=A.r(12),p=A.r(12),o=A.r(12),n=A.ai(e?B.df:B.f.j(0.08),1),m=f?"HOJE":O.PZ[B.m.a2(A.mY(s),7)]
m=A.d(m,t,t,t,t,t,A.ae(t,t,e?B.f.j(0.85):B.f.j(0.45),t,t,t,t,t,t,t,t,9,t,t,B.V,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t)
x=A.bB(t,t,t,t,t,t,t,t,t,A.ae(t,t,e?B.f:B.cN,t,t,t,t,t,t,t,t,15,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t),""+A.dk(s))
w=Y.aag[A.cO(s)-1]
x=A.yY(B.c3,t,t,t,B.en,t,t,!0,t,A.bB(A.a([x,A.bB(t,t,t,t,t,t,t,t,t,A.ae(t,t,e?B.f.j(0.85):B.f.j(0.45),t,t,t,t,t,t,t,t,9,t,t,B.q,t,t,!0,t,t,t,t,t,t,t,t)," "+w)],y.R),t,t,t,t,t,t,t,t,t,t),B.ag,t,t,B.aM,B.bE)
w=d.b
v=w===1?"not\xedcia":"not\xedcias"
u=y.p
u=A.a([A.x(A.a([m,x,A.d(""+w+" "+v,t,t,t,t,t,A.ae(t,t,e?B.f.j(0.8):B.f.j(0.4),t,t,t,t,t,t,t,t,9,t,t,t,t,t,!0,t,t,t,t,t,t,t,t),t,t,t)],u),B.i,t,B.d,B.F,0,B.j)],u)
if(f&&!e)u.push(D.dAf)
return A.b3(!1,B.H,!0,q,A.aG(!1,p,!0,A.v(t,new A.aK(B.Q,t,B.Y,B.h,u,t),B.h,t,D.aJF,new A.t(t,t,n,o,t,t,B.l),t,t,t,t,V.fw,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.dbw(this,d),t,t,t,t,t,t,t),B.h,r,0,t,t,t,t,t,B.T)},
bu8(){var x,w,v=null,u=y.p,t=A.a([],u)
for(x=0;x<4;++x){w=F.a8A[x]
B.c.v(t,A.a([this.bu9(w,J.bM(this.e,E.b97(w)).gD(0)),B.N],u))}return A.dp(A.F(t,B.i,v,B.d,B.e,0,v),v,B.E,D.fic,v,v,v,!1,B.a9)},
bu9(d,e){var x,w,v=null,u=this.w===d,t=u?B.bl:B.y,s=A.r(999),r=A.r(999),q=A.r(999),p=A.ai(u?B.df:B.f.j(0.1),1),o=E.awd(d)
o=A.d(o,v,v,v,v,v,A.ae(v,v,u?B.f:D.oK,v,v,v,v,v,v,v,v,12.5,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)
x=u?B.f.j(0.22):B.f.j(0.08)
w=A.r(999)
return A.b3(!1,B.H,!0,s,A.aG(!1,r,!0,A.v(v,A.F(A.a([o,B.b_,A.v(v,A.d(""+e,v,v,v,v,v,A.ae(v,v,u?B.f:G.iL,v,v,v,v,v,v,v,v,11,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v),B.h,v,v,new A.t(x,v,v,w,v,v,B.l),v,v,v,v,O.yy,v,v,v)],y.p),B.i,v,B.d,B.F,0,v),B.h,v,D.aJt,new A.t(v,v,p,q,v,v,B.l),v,v,v,v,B.qZ,v,v,v),v,!0,v,v,v,v,new A.z("feed-desktop-area-"+d.b,y.W),v,v,v,v,v,v,new C.dbu(this,d),v,v,v,v,v,v,v),B.h,t,0,v,v,v,v,v,B.T)},
bwF(d){var x,w,v,u,t,s,r,q,p=this,o=null
if(p.x&&J.bG(p.e))return A.og(o,B.E,new A.kT(d>=1280?4:3,16,16,1,262),new C.dbN(),8,o,o,B.d6,!0)
x=p.w
w=p.e
if(x===F.n5)v=E.etr(w)
else{x=J.bM(w,E.b97(x))
v=A.I(x,x.$ti.i("L.E"))}x=p.y
if(x||v.length===0){w=A.r(16)
u=A.ai(D.LM,1)
if(x)x="N\xe3o foi poss\xedvel carregar as not\xedcias agora."
else{x=p.w
if(x!==F.n5)x="Nenhuma not\xedcia de "+E.awd(x)+" neste dia. Toque em Todas para ver o conjunto inteiro."
else x=C.dWk(p.d,p.r,new A.aN(Date.now(),0,!1)).length!==0?"Nenhuma not\xedcia neste dia.":"Nenhuma not\xedcia publicada no momento."}x=A.d(x,o,o,o,o,o,Ak.awu,B.I,o,o)
t=B.bl.j(0.2)
s=A.r(999)
r=A.r(999)
q=A.r(999)
return A.v(o,A.x(A.a([D.aR5,B.J,D.a5f,B.z,x,B.z,A.b3(!1,B.H,!0,s,A.aG(!1,r,!0,A.v(o,D.ep0,B.h,o,o,new A.t(o,o,A.ai(B.df.j(0.35),1),q,o,o,B.l),o,o,o,o,B.lo,o,o,o),o,!0,o,o,o,o,o,o,o,o,o,o,o,p.gbub(),o,o,o,o,o,o,o),B.h,t,0,o,o,o,o,o,B.T)],y.p),B.i,o,B.d,B.e,0,B.j),B.h,o,o,new A.t(B.y,o,u,w,o,o,B.l),o,o,o,o,F.a1N,o,o,o)}x=v.length
return A.og(o,B.E,new A.kT(d>=1280?4:3,16,16,1,262),new C.dbO(p,v),x,o,o,B.d6,!0)},
bmt(d){var x,w,v,u,t=null,s=this.aH7(d),r=A.r(16),q=A.r(16),p=A.r(16),o=A.ai(D.LM,1),n=E.dXV(E.HE(d.d,d.r,d.f),720,A.v(t,D.aRc,B.h,t,t,D.aKs,t,t,t,t,t,t,t,t)),m=B.C.j(0.75),l=A.r(999),k=A.ai(B.f.j(0.15),1)
l=A.b8(t,A.v(t,A.d(d.e.toUpperCase(),t,t,t,t,t,D.e79,t,t,t),B.h,t,t,new A.t(m,t,k,l,t,t,B.l),t,t,t,t,L.uB,t,t,t),t,t,10,t,10,t)
m=s?B.an.j(0.2):B.C.j(0.6)
k=A.r(999)
x=A.ai(s?H.bF.j(0.5):B.f.j(0.3),1)
w=y.p
v=A.a([],w)
if(s)v.push(D.bwo)
else v.push(A.v(t,t,B.h,t,t,F.XI,t,6,t,t,t,t,t,6))
v.push(B.bC)
u=s?"LIDO":"N\xc3O LIDO"
v.push(A.d(u,t,t,t,t,t,A.ae(t,t,s?I.fO:B.f.j(0.85),t,t,t,t,t,t,t,t,9.5,t,t,B.V,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t))
u=d.w
return A.b3(!1,B.H,!0,r,A.aG(!1,q,!0,A.v(t,A.x(A.a([new A.a9(t,160,new A.aK(B.Q,t,B.bK,B.t,A.a([n,l,A.b8(t,A.v(t,A.F(v,B.i,t,B.d,B.F,0,t),B.h,t,t,new A.t(m,t,x,k,t,t,B.l),t,t,t,t,P.f5,t,t,t),t,t,t,10,10,t)],w),t),t),A.a1(new A.B(B.ad,A.x(A.a([A.a1(A.d(d.b,t,3,B.x,t,t,Ag.axF,t,t,t),1),A.F(A.a([D.bBd,B.bC,A.d(B.b.aP(B.m.p(A.dk(u)),2,"0")+" de "+A7.zd[A.cO(u)-1],t,t,t,t,t,D.ee5,t,t,t),B.bJ,D.btP],w),B.i,t,B.d,B.e,0,t)],w),B.n,t,B.d,B.e,0,B.j),t),1)],w),B.as,t,B.d,B.e,0,B.j),B.a0,t,t,new A.t(t,t,o,p,t,t,B.l),t,t,t,t,t,t,t,t),t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.dbL(this,d),t,t,t,t,t,t,t),B.h,B.y,0,t,t,t,t,t,B.T)},
bRL(){var x=this,w=null,v=y.p,u=A.a1(A.x(A.a([A.F(A.a([A.v(w,w,B.h,w,w,new A.t(B.o,w,w,A.r(999),w,w,B.l),w,20,w,w,w,w,w,3),B.ah,D.el0],v),B.i,w,B.d,B.e,0,w),B.aa,D.do0],v),B.n,w,B.d,B.e,0,B.j),1),t=B.f.j(0.1),s=A.r(999),r=A.r(999),q=A.r(999),p=A.ai(B.f.j(0.1),1),o=x.z,n=A.d(o?"Ver menos":"Ver todos",w,w,w,w,w,R.fm,w,w,w)
u=A.a([A.F(A.a([u,A.b3(!1,B.H,!0,s,A.aG(!1,r,!0,A.v(w,A.F(A.a([n,B.bC,A.am(o?A9.rc:B.c1,B.f,w,w,w,14)],v),B.i,w,B.d,B.F,0,w),B.h,w,w,new A.t(w,w,p,q,w,w,B.l),w,w,w,w,B.fh,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,new C.dbT(x),w,w,w,w,w,w,w),B.h,t,0,w,w,w,w,w,B.T)],v),B.n,w,B.d,B.e,0,w),B.J],v)
if(x.z)for(t=J.ag(x.f);t.t();)B.c.v(u,A.a([x.bFn(t.gC(t)),B.a_],v))
else u.push(new A.a9(w,372,A5.h2(!0,180,w,new C.dbU(x),J.aq(x.f),w,w,w,w,B.a9,new C.dbV(),!1),w))
return A.x(u,B.as,w,B.d,B.e,0,B.j)},
azW(d,e){var x,w=null,v=d.d
if(!B.b.S(v,"http")){x=d.e
v=x.length!==0&&B.b.S(B.c.gN(x),"http")?B.c.gN(x):""}if(v.length===0)return A.v(w,D.aRK,B.h,B.y,w,w,w,e,w,w,w,w,w,w)
return A.i_(v,B.v,720,new C.dbz(e),B.b3,!1,e,w,w,w,w,B.cm,1/0)},
blq(d){return this.azW(d,null)},
bmx(d){var x,w,v,u=null,t=A.r(16),s=A.ai(B.f.j(0.12),1),r=y.p,q=A.a([this.blq(d)],r)
if(d.gaZm()>1){x=B.C.j(0.75)
w=A.r(999)
v=A.ai(B.f.j(0.15),1)
q.push(A.b8(u,A.v(u,A.F(A.a([D.bwW,B.bC,A.d(""+d.gaZm(),u,u,u,u,u,A6.lN,u,u,u)],r),B.i,u,B.d,B.F,0,u),B.h,u,u,new A.t(x,u,v,w,u,u,B.l),u,u,u,u,B.fS,u,u,u),u,u,u,10,10,u))}t=A.a([A.v(u,new A.aK(B.Q,u,B.bK,B.t,q,u),B.a0,u,u,new A.t(B.y,u,s,t,u,u,B.l),u,325,u,u,u,u,u,u),B.M,A.d(d.b,u,1,B.x,u,u,B.h5,u,u,u)],r)
s=d.c
if(s.length!==0)t.push(A.d(s,u,1,B.x,u,u,D.e7h,u,u,u))
return new A.a9(260,u,A.aG(!1,u,!0,A.x(t,B.n,u,B.d,B.e,0,B.j),u,!0,u,u,u,u,u,u,u,u,u,u,u,new C.dbM(this,d),u,u,u,u,u,u,u),u)},
bFn(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.as.h(0,d.a),h=i===!0
i=A.r(16)
x=A.r(16)
w=A.r(16)
v=A.ai(B.f.j(0.1),1)
u=A.r(12)
t=A.ai(B.f.j(0.1),1)
u=A.v(j,k.azW(d,80),B.a0,j,j,new A.t(B.y,j,t,u,j,j,B.l),j,80,j,j,j,j,j,64)
t=y.p
s=A.a([A.d(d.b,j,1,B.x,j,j,S.ex,j,j,j)],t)
r=d.c
if(r.length!==0)B.c.v(s,A.a([B.aO,A.d(r,j,1,B.x,j,j,D.B7,j,j,j)],t))
s=A.a1(A.x(s,B.n,j,B.d,B.e,0,B.j),1)
r=h?B.an.j(0.2):B.f.j(0.05)
q=A.r(999)
p=A.r(999)
o=A.r(999)
n=A.ai(h?H.bF.j(0.5):B.f.j(0.15),1)
m=h?B.d0:Al.yR
m=A.am(m,h?H.bF:B.f.j(0.45),j,j,j,14)
l=h?"Visto":"N\xe3o visto"
return A.b3(!1,B.H,!0,i,A.aG(!1,x,!0,A.v(j,A.F(A.a([u,B.cd,s,B.U,A.b3(!1,B.H,!0,q,A.aG(!1,p,!0,A.v(j,A.F(A.a([m,B.b_,A.d(l,j,j,j,j,j,A.ae(j,j,h?I.fO:A.dA(2365587455),j,j,j,j,j,j,j,j,11,j,j,B.q,j,j,!0,j,j,j,j,j,j,j,j),j,j,j)],t),B.i,j,B.d,B.F,0,j),B.h,j,j,new A.t(j,j,n,o,j,j,B.l),j,j,j,j,B.fh,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.dbP(k,d),j,j,j,j,j,j,j),B.h,r,0,j,j,j,j,j,B.T)],t),B.i,j,B.d,B.e,0,j),B.h,j,j,new A.t(j,j,v,w,j,j,B.l),j,j,j,j,B.hd,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.dbQ(k,d),j,j,j,j,j,j,j),B.h,B.y,0,j,j,j,j,j,B.T)}}
C.TO.prototype={
J(){return new C.aRx()},
c0H(d){return this.e.$1(d)}}
C.aRx.prototype={
a1(){this.a7()
this.pl()},
pl(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$pl=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
q=s.a
x=7
return A.b(q.c0H(q.c),$async$pl)
case 7:r=e
if(s.c==null){x=1
break}s.l(new C.clD(s,r))
u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c==null){x=1
break}s.l(new C.clE(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$pl,w)},
A(d){var x,w,v,u=this,t=null,s=u.a.c,r=A.ad(d,B.X,y.w).w,q=s.f,p=y.p,o=A.a([E.dXV(E.HE(s.d,s.r,q),1080,A.v(t,D.aRW,B.h,t,t,D.aLj,t,t,t,t,t,t,t,t)),D.b2O],p),n=B.df.j(0.2),m=A.r(999),l=A.ai(B.cN.j(0.35),1)
m=A.v(t,A.d(s.e.toUpperCase(),t,t,t,t,t,D.e2T,t,t,t),B.h,t,t,new A.t(n,t,l,m,t,t,B.l),t,t,t,t,L.uB,t,t,t)
l=B.an.j(0.2)
n=A.r(999)
x=A.ai(H.bF.j(0.5),1)
u.a.toString
w=A.am(B.dI,I.fO,t,t,t,12)
v=s.w
v=A.a([A.cH(B.aH,A.a([m,A.v(t,A.F(A.a([w,B.bC,A.d("LIDO",t,t,t,t,t,A.ae(t,t,A.dA(4285458359),t,t,t,t,t,t,t,t,9.5,t,t,B.V,t,t,!0,t,0.6,t,t,t,t,t,t),t,t,t)],p),B.i,t,B.d,B.F,0,t),B.h,t,t,new A.t(l,t,x,n,t,t,B.l),t,t,t,t,P.f5,t,t,t),A.F(A.a([D.btJ,B.bC,A.d(B.b.aP(B.m.p(A.dk(v)),2,"0")+" de "+B.jG[A.cO(v)-1]+" de "+A.cW(v),t,t,t,t,t,D.B7,t,t,t)],p),B.i,t,B.d,B.F,0,t)],p),B.fo,t,8,8),B.J,A.d(s.b,t,t,t,t,t,D.e5Q,t,t,t),B.J],p)
n=u.d
if(n!=null&&n.length!==0)v.push(new E.agq(n,16,t))
else if(u.e)v.push(D.eo1)
else{n=s.c
v.push(A.d(n.length===0?"Confira a \xedntegra desta not\xedcia jur\xeddica clicando no link abaixo.":n,t,t,t,t,t,D.e74,t,t,t))}if(B.b.S(q,"http"))B.c.v(v,A.a([B.aR,A.b3(!1,B.H,!0,A.r(12),A.aG(!1,A.r(12),!0,D.dnp,t,!0,t,t,t,t,t,t,t,t,t,t,t,new C.clF(s),t,t,t,t,t,t,t),B.h,B.bl,0,t,t,t,t,t,B.T)],p))
v.push(B.bp)
q=A.bu(!0,t,A.a([new A.a9(t,224,new A.aK(B.Q,t,B.bK,B.t,o,t),t),new A.B(B.c7,A.x(v,B.n,t,B.d,B.e,0,B.j),t)],p),t,t,B.W,t,t,B.B,!0)
o=B.C.j(0.6)
n=B.f.j(0.2)
return new A.bK(B.aW,t,t,A.v(t,new A.aK(B.Q,t,B.Y,B.t,A.a([q,A.b8(t,A.b3(!1,B.H,!0,t,A.aG(!1,t,!0,D.av0,B.b8,!0,t,t,t,t,t,t,t,t,t,t,t,new C.clG(d),t,t,t,t,t,t,t),B.h,o,0,t,t,new A.hz(0,new A.av(n,1,B.D,-1)),t,t,B.T),t,t,t,16,16,t)],p),t),B.a0,t,new A.aE(0,672,0,r.a.b*0.92),D.aKl,t,t,t,t,t,t,t,t),t)}}
C.zG.prototype={
J(){return new C.aL7()}}
C.aL7.prototype={
gbKC(){var x=this.a.c.e,w=A.a2(x).i("V<1>"),v=A.I(new A.V(x,new C.c0O(),w),w.i("L.E"))
if(v.length!==0)return v
x=this.a.c.d
if(B.b.S(x,"http"))return A.a([x],y.s)
return B.u},
A(d){var x=this,w=null,v=x.a.c,u=x.gbKC(),t=y.p,s=A.a([A.d(v.b,w,1,B.x,w,w,S.ex,w,w,w)],t),r=v.c
if(r.length!==0)s.push(A.d(r,w,1,B.x,w,w,D.e76,w,w,w))
s=A.a1(A.x(s,B.n,w,B.d,B.e,0,B.j),1)
r=B.f.j(0.1)
t=A.a([A.v(w,A.F(A.a([s,B.U,A.b3(!1,B.H,!0,w,A.aG(!1,w,!0,D.av0,B.b8,!0,w,w,w,w,w,w,w,w,w,w,w,x.a.d,w,w,w,w,w,w,w),B.h,r,0,w,w,B.b8,w,w,B.T)],t),B.i,w,B.d,B.e,0,w),B.h,w,w,D.aKu,w,w,w,w,D.b6O,w,w,w)],t)
s=u.length
if(s>1){r=x.d
t.push(A.fW(B.f.j(0.12),w,w,w,3,(r+1)/s,N.WM))}s=u.length
t.push(A.a1(s===0?D.aR9:A.Qv(!1,B.t,w,new C.c0R(u),s,w,new C.c0S(x),!0,B.a9),1))
s=u.length
if(s>1)t.push(new A.B(D.b5R,A.d(""+(x.d+1)+" de "+s,w,w,w,w,w,D.B7,w,w,w),w))
return A.b3(!1,B.H,!0,w,A.x(t,B.i,w,B.d,B.e,0,B.j),B.h,K.CP,0,w,w,w,w,w,B.T)}}
C.ayL.prototype={
A(d){return new C.aba(5,15,170,1,0.55,!1,B.cN,N.ZJ,B.oR,D.e7Q,null)}}
C.aba.prototype={
J(){return new C.alC(A.K(y.S,y.G),A.a([],y.f),new A.dR(0,$.aA()),0,null,B.Z,A.as(y.v),null,1,!1)}}
C.H_.prototype={}
C.alC.prototype={
gKs(){return this.a.f>0||this.e.a!==0||this.f.length!==0},
aI(d){var x,w=this
w.aS(d)
x=w.a.c
if(d.c!==x)w.d=M.e6s(x)
w.nY()},
oq(d,e){var x,w,v=this
v.r=v.r+e*v.a.f
x=new C.ctL(v,e)
w=v.e
new A.bs(w,A.N(w).i("bs<2>")).ar(0,x)
w=v.f
B.c.ar(w,x)
B.c.cP(w,new C.ctK())},
bFH(d){var x,w,v=this,u=v.e.I(0,d.gcp())
if(u==null)return
x=v.f
u.d=!1
x.push(u)
w=v.c
if(w!=null){w=A.bO(w,B.ak)
w=w==null?null:w.ax
w=w===!0}else w=!0
if(w)B.c.a9(x)
v.nY()},
A(d){var x=this,w=null,v=x.gbFG(),u=x.a
u.toString
return new A.ew(!0,A.q6(B.bs,new A.da(A.cB(w,w,w,new C.aO8(x,u,x.mb$),B.Ag),w),w,v,new C.ctM(x),w,new C.ctN(x),w,w,v),w)}}
C.aO8.prototype={
ag(a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this
if(a5.gae(0))return
x=a5.a
w=a5.b
a4.c.clipRect(A.hx(new A.ac(0,0,0+x,0+w)),$.lJ()[1],!0)
v=B.k.es(x/5)+1
u=B.k.es(w/5)+1
t=new Float32Array(v*u)
x=a3.b
w=x.e
w=A.I(new A.bs(w,A.N(w).i("bs<2>")),y.G)
B.c.v(w,x.f)
s=1/a3.c.e
r=x.r*0.11
for(q=r*1.5,p=y.S,o=0;o<u;++o)for(n=o*v,m=o*5,l=0;l<v;++l){k=l*5
j=x.d
if(j===$){i=x.a.c
j=new M.afm(A.db(512,0,!1,p))
j.aep(i)
x.d=j}i=k*s
h=m*s
g=j.a70(i,h,r)
j=x.d
if(j===$){f=x.a.c
j=new M.afm(A.db(512,0,!1,p))
j.aep(f)
x.d=j}e=0.5+0.62*g+0.17*j.a70(i*2.3+7,h*2.3,q)
for(i=w.length,d=0;d<w.length;w.length===i||(0,A.J)(w),++d){a0=w[d]
h=a0.a
a1=k-h.a
a2=m-h.b
e+=a0.b*Math.exp(-(a1*a1+a2*a2)/5200)}t[n+l]=e}a3.bVn(a4,t,v,u)
a3.bFF(a4,t,v,u)},
bVn(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=f*g,j=new Float32Array(k*2),i=new Int32Array(k)
for(x=this.c,w=x.y,x=x.z,v=0;v<k;++v){u=v*2
j[u]=B.m.a2(v,f)*5
j[u+1]=B.m.hG(v,f)*5
i[v]=A.aH(w,x,B.k.K((e[v]-0.12)/0.62,0,1)).M()}x=f-1
w=g-1
t=new Uint16Array(x*w*6)
for(s=0,r=0;r<w;++r)for(u=r*f,q=0;q<x;++q){p=u+q
o=s+1
t[s]=p
s=o+1
n=p+1
t[o]=n
o=s+1
m=p+f
t[s]=m
s=o+1
t[o]=n
o=s+1
t[s]=m+1
s=o+1
t[o]=m}l=C.eF2(D.fos,j,i,t,null)
$.ar()
d.c5R(l,D.aHk,A.aC())
l.m()},
bFF(a8,a9,b0,b1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=y.n,a6=A.a([],a5),a7=A.a([],a5)
a5=this.c
x=Math.max(2,a5.d)
w=new Float32Array(8)
for(v=b1-1,u=b0-1,t=0;t<v;++t)for(s=t*b0,r=t*5,q=0;q<u;++q){p=s+q
o=a9[p]
n=a9[p+1]
m=p+b0
l=a9[m+1]
k=a9[m]
j=Math.min(Math.min(o,n),Math.min(l,k))
i=Math.max(Math.max(o,n),Math.max(l,k))
h=q*5
for(g=B.k.es(j*x),m=i*x,f=h+5,e=r+5;g<=B.k.dr(m);++g){d={}
d.a=0
a0=new C.c89(d,g/x,w)
a0.$6(o,n,h,r,1,0)
a0.$6(n,l,f,r,0,1)
a0.$6(k,l,h,e,1,0)
a0.$6(o,k,h,r,0,1)
a1=B.m.a2(g,5)===0?a7:a6
for(a2=0;a3=a2+3,a3<d.a;a2+=4){a1.push(w[a2])
a1.push(w[a2+1])
a1.push(w[a2+2])
a1.push(w[a3])}}}for(v=[new A.aJ(a6,1,0.62),new A.aJ(a7,2,1)],u=v.length,s=a5.y,m=a5.z,a5=a5.x,a4=0;a4<u;++a4){f=v[a4]
e=new Float32Array(A.jb(f.a))
$.ar()
a3=new A.cG(B.aG,B.az,B.aP,B.aS,B.aK)
a3.r=A.aH(A.aH(s,m,0.5),a5,f.c).gB(0)
a3.c=f.b
a3.d=B.b7
a8.aTG(D.dzs,e,a3)}},
bj(d){return!d.c.ll(0,this.c)}}
C.asQ.prototype={
aT(){var x=this
x.ba()
x.dQ()
x.b4$.ar(0,x.gdR())},
ah(){var x,w,v,u,t=this
t.b5()
x=t.c
x.toString
t.bS$=Aa.fo(x)
x=t.c
x.toString
w=Ac.ft(x)
if(t.b6$&&!w)for(x=t.b4$,x=A.cd(x,x.r,A.N(x).c),v=x.$ti.c;x.t();){u=x.d;(u==null?v.a(u):u).as=!0}t.b6$=w},
m(){var x=this,w=x.b2$
if(w!=null)w.T(0,x.gdI())
x.b2$=null
x.Z()}}
C.b3v.prototype={
ah(){this.b9D()
this.nY()},
m(){var x=this.oC$
if(x!=null)x.m()
x=this.mb$
x.a4$=$.aA()
x.Y$=0
this.b9E()}}
var z=a.updateTypes(["C(i8)","wa(b2<c,p>)","p(wa,wa)","p(i8,i8)","aa<~>()","TO(A)","zG(A,c6<M>,c6<M>)","~(eK)","~(H_)","C(H_)","aa<c?>(i8)"])
C.bkA.prototype={
$1(d){return d<0||d>=(this.a.length/2|0)},
$S:34}
C.bkz.prototype={
$1(d){d.a.delete()
return null},
$S:1111}
C.dSJ.prototype={
$1(d){return new C.wa(d.a,d.b)},
$S:z+1}
C.dSK.prototype={
$2(d,e){return B.b.ad(e.a,d.a)},
$S:z+2}
C.dV6.prototype={
$1(d){return d.b.length!==0},
$S:z+0}
C.dV7.prototype={
$1(d){var x=d.f
return x.length===0||this.a.E(0,x)},
$S:z+0}
C.dV8.prototype={
$2(d,e){return e.w.ad(0,d.w)},
$S:z+3}
C.dbH.prototype={
$0(){var x=this.a
x.x=!0
x.y=!1},
$S:0}
C.dbI.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.dbJ.prototype={
$0(){var x=this.a
x.x=!1
x.y=J.bG(x.e)},
$S:0}
C.dbK.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.dbE.prototype={
$0(){var x=this.a
x.x=!0
x.y=!1},
$S:0}
C.dbF.prototype={
$0(){var x=this.a
x.e=this.b
x.x=!1},
$S:0}
C.dbG.prototype={
$0(){var x=this.a
x.x=!1
x.y=!0},
$S:0}
C.dbC.prototype={
$0(){var x=this,w=x.b
if(w!=null)x.a.Q=J.bI(y.j.a(B.R.bx(0,w,null)),new C.dbA(),y.N).di(0)
w=x.c
if(w!=null)x.a.as=J.mD(y.I.a(B.R.bx(0,w,null)),new C.dbB(),y.N,y.y)},
$S:0}
C.dbA.prototype={
$1(d){return A.n(d)},
$S:25}
C.dbB.prototype={
$2(d,e){return new A.b2(A.n(d),J.D(e,!0),y.k)},
$S:521}
C.dbD.prototype={
$0(){return this.a.as=this.b},
$S:0}
C.dbR.prototype={
$0(){var x=this.a,w=A.cw(x.Q,y.N)
w.E(0,this.b.gW4())
return x.Q=w},
$S:0}
C.dbs.prototype={
$0(){var x=this.a,w=A.ci(x.as,y.N,y.y)
w.n(0,this.b.a,this.c)
return x.as=w},
$S:0}
C.dbp.prototype={
$1(d){this.a.a.toString
return new C.TO(this.b,!0,C.f1Z(),null)},
$S:z+5}
C.dbr.prototype={
$3(d,e,f){return new C.zG(this.a,new C.dbq(d),null)},
$C:"$3",
$R:3,
$S:z+6}
C.dbq.prototype={
$0(){return A.af(this.a,!1).cb()},
$S:0}
C.dbW.prototype={
$0(){var x,w=this.a.at,v=w.f
if(v.length===0)return
x=w.gbD(0).at
x.toString
v=B.c.gd9(v).Q
v.toString
w.fl(B.k.K(x+this.b,0,v),B.ce,B.cR)},
$S:0}
C.dby.prototype={
$0(){var x=this.a
x.l(new C.dbx(x))
x.Hu()},
$S:0}
C.dbx.prototype={
$0(){return this.a.r=""},
$S:0}
C.dbw.prototype={
$0(){var x=this.a
x.l(new C.dbv(x,this.b))
x.Hu()},
$S:0}
C.dbv.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
C.dbu.prototype={
$0(){var x=this.a
return x.l(new C.dbt(x,this.b))},
$S:0}
C.dbt.prototype={
$0(){return this.a.w=this.b},
$S:0}
C.dbN.prototype={
$2(d,e){var x=null,w=A.r(16),v=A.ai(D.LM,1),u=y.p
return A.v(x,A.x(A.a([A.v(x,x,B.h,B.f.j(0.06),x,x,x,160,x,x,x,x,x,x),new A.B(B.ad,A.x(A.a([A.v(x,x,B.h,x,x,new A.t(B.f.j(0.08),x,x,A.r(4),x,x,B.l),x,14,x,x,x,x,x,x),B.M,A.r4(B.v,A.v(x,x,B.h,x,x,new A.t(B.f.j(0.08),x,x,A.r(4),x,x,B.l),x,14,x,x,x,x,x,x),x,0.66)],u),B.n,x,B.d,B.e,0,B.j),x)],u),B.as,x,B.d,B.e,0,B.j),B.h,x,x,new A.t(B.y,x,v,w,x,x,B.l),x,x,x,x,x,x,x,x)},
$S:138}
C.dbO.prototype={
$2(d,e){return this.a.bmt(this.b[e])},
$S:27}
C.dbL.prototype={
$0(){return this.a.be5(this.b)},
$S:0}
C.dbT.prototype={
$0(){var x=this.a
return x.l(new C.dbS(x))},
$S:0}
C.dbS.prototype={
$0(){var x=this.a
return x.z=!x.z},
$S:0}
C.dbV.prototype={
$2(d,e){return B.cd},
$S:11}
C.dbU.prototype={
$2(d,e){var x=this.a
return x.bmx(J.w(x.f,e))},
$S:27}
C.dbz.prototype={
$3(d,e,f){var x=null
return A.v(x,D.aRk,B.h,B.y,x,x,x,this.a,x,x,x,x,x,x)},
$S:42}
C.dbM.prototype={
$0(){return this.a.aDs(this.b)},
$S:0}
C.dbQ.prototype={
$0(){return this.a.aDs(this.b)},
$S:0}
C.dbP.prototype={
$0(){return this.a.Cr(this.b)},
$S:0}
C.clD.prototype={
$0(){var x=this.a
x.d=this.b
x.e=!1},
$S:0}
C.clE.prototype={
$0(){return this.a.e=!1},
$S:0}
C.clF.prototype={
$0(){return A.je(A.dh(this.a.f,0,null),B.ei,null)},
$S:0}
C.clG.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
C.c0O.prototype={
$1(d){return B.b.S(d,"http")},
$S:1}
C.c0S.prototype={
$1(d){var x=this.a
return x.l(new C.c0P(x,d))},
$S:26}
C.c0P.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.c0R.prototype={
$2(d,e){var x=null
return A.aP(new A.b6(Ab.tU,A.i_(this.a[e],B.v,1120,new C.c0Q(),B.cT,!1,x,x,x,x,x,B.cm,x),x),x,x,x)},
$S:522}
C.c0Q.prototype={
$3(d,e,f){return D.bt0},
$S:135}
C.ctL.prototype={
$1(d){var x=d.d?this.a.a.r:0,w=d.c,v=d.b,u=this.b
w+=(60*(x-v)-9*w)*u
d.c=w
d.b=v+w*u},
$S:z+8}
C.ctK.prototype={
$1(d){return Math.abs(d.b)<0.004&&Math.abs(d.c)<0.02},
$S:z+9}
C.ctM.prototype={
$1(d){var x=this.a,w=d.gcp(),v=new C.H_(d.gem())
x.e.n(0,w,v)
w=x.c
if(w!=null){w=A.bO(w,B.ak)
w=w==null?null:w.ax
w=w===!0}else w=!0
if(w)v.b=x.a.r
x.nY()},
$S:66}
C.ctN.prototype={
$1(d){var x=this.a,w=x.e.h(0,d.gcp())
if(w!=null)w.a=d.gem()
w=x.c
if(w!=null){w=A.bO(w,B.ak)
w=w==null?null:w.ax
w=w===!0}else w=!0
if(w)x.nY()},
$S:224}
C.c89.prototype={
$6(d,e,f,g,h,i){var x,w,v,u,t=this,s=t.b
if(d<s===e<s||t.a.a>6)return
x=(s-d)/(e-d)
s=t.c
w=t.a
v=w.a
u=w.a=v+1
s.$flags&2&&A.bq(s)
s[v]=f+h*x*5
w.a=u+1
s[u]=g+i*x*5},
$S:1116};(function aliases(){var x=C.asQ.prototype
x.b9D=x.ah
x.b9E=x.m})();(function installTearOffs(){var x=a._static_1,w=a._instance_0u,v=a._instance_1u
x(C,"f1Z","dUQ",10)
w(C.apD.prototype,"gbub","pl",4)
v(C.alC.prototype,"gbFG","bFH",7)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.T,[C.bky,C.wa,C.H_])
w(A.bA,[C.bkA,C.bkz,C.dSJ,C.dV6,C.dV7,C.dbA,C.dbp,C.dbr,C.dbz,C.c0O,C.c0S,C.c0Q,C.ctL,C.ctK,C.ctM,C.ctN,C.c89])
v(C.c0x,A.eQ)
w(A.co,[C.dSK,C.dV8,C.dbB,C.dbN,C.dbO,C.dbV,C.dbU,C.c0R])
w(A.Q,[C.Lq,C.TO,C.zG,C.aba])
w(A.Z,[C.apD,C.aRx,C.aL7,C.asQ])
w(A.c7,[C.dbH,C.dbI,C.dbJ,C.dbK,C.dbE,C.dbF,C.dbG,C.dbC,C.dbD,C.dbR,C.dbs,C.dbq,C.dbW,C.dby,C.dbx,C.dbw,C.dbv,C.dbu,C.dbt,C.dbL,C.dbT,C.dbS,C.dbM,C.dbQ,C.dbP,C.clD,C.clE,C.clF,C.clG,C.c0P])
v(C.ayL,A.R)
v(C.b3v,C.asQ)
v(C.alC,C.b3v)
v(C.aO8,A.bw)
x(C.asQ,Ad.f6)
x(C.b3v,Ae.Fh)})()
A.bm(b.typeUniverse,JSON.parse('{"TO":{"Q":[],"h":[]},"Lq":{"Q":[],"h":[]},"apD":{"Z":["Lq"]},"aRx":{"Z":["TO"]},"zG":{"Q":[],"h":[]},"aL7":{"Z":["zG"]},"ayL":{"R":[],"h":[]},"aba":{"Q":[],"h":[]},"alC":{"Z":["aba"]},"aO8":{"bw":[],"aO":[]}}'))
var y=(function rtii(){var x=A.G
return{J:x("bbq"),b:x("wa"),O:x("o<E>"),g:x("o<aN>"),T:x("o<aa<@>>"),R:x("o<fQ>"),t:x("o<X<c,@>>"),s:x("o<c>"),p:x("o<h>"),f:x("o<H_>"),n:x("o<M>"),Y:x("O<wa>"),a:x("O<i8>"),j:x("O<@>"),k:x("b2<c,C>"),P:x("X<c,@>"),I:x("X<@,@>"),w:x("dc"),U:x("i8"),K:x("T"),N:x("c"),W:x("z<c>"),G:x("H_"),v:x("hw"),y:x("C"),z:x("@"),S:x("p"),u:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aHk=new A.Az(2,"dst")
D.aJt=new A.aE(0,1/0,38,1/0)
D.aJF=new A.aE(52,1/0,0,1/0)
D.aJH=new A.aE(0,1/0,215,235)
D.aVe=new A.E(1,0.043137254901960784,0.09803921568627451,0.17254901960784313,B.p)
D.aK6=new A.t(D.aVe,null,null,B.fd,Z.vk,null,B.l)
D.aXM=new A.E(0.14901960784313725,1,1,1,B.p)
D.KD=new A.av(D.aXM,1,B.D,-1)
D.aIL=new A.br(D.KD,D.KD,B.A,D.KD)
D.aKl=new A.t(B.y,null,D.aIL,A3.i6,null,null,B.l)
D.Zu=new A.E(0.2,0.1450980392156863,0.38823529411764707,0.9215686274509803,B.p)
D.cuz=x([D.Zu,B.y],y.O)
D.c4A=new A.aZ(B.aI,B.b2,B.O,D.cuz,null,null)
D.aKs=new A.t(null,null,null,null,null,D.c4A,B.l)
D.aIF=new A.br(B.A,B.A,B.xd,B.A)
D.aKu=new A.t(K.CP,null,D.aIF,null,null,null,B.l)
D.cP3=x([D.Zu,Q.CV],y.O)
D.c3O=new A.aZ(B.aI,B.b2,B.O,D.cP3,null,null)
D.aLj=new A.t(null,null,null,null,null,D.c3O,B.l)
D.e7Q=new A.u(!0,null,null,null,null,null,10.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.b2j=new C.ayL(null)
D.dXp=new A.a9(1/0,132,D.b2j,null)
D.aSI=new A.ut(B.BK,B.a0,D.dXp,null)
D.aR5=new A8.E0(D.aSI,null)
D.oK=new A.E(0.5490196078431373,1,1,1,B.p)
D.e5Y=new A.u(!0,D.oK,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eqd=new A.H("Este post ainda n\xe3o tem slides publicados na base.",null,D.e5Y,B.I,null,null,null,null,null,null,null)
D.dnD=new A.B(Af.jx,D.eqd,null)
D.aR9=new A.cV(B.v,null,null,D.dnD,null)
D.Zt=new A.E(0.6,0.3764705882352941,0.6470588235294118,0.9803921568627451,B.p)
D.a5f=new A.a7(B.eh,32,D.Zt,null,null,null)
D.aRc=new A.cV(B.v,null,null,D.a5f,null)
D.bv9=new A.a7(B.EB,28,B.no,null,null,null)
D.aRk=new A.cV(B.v,null,null,D.bv9,null)
D.bt3=new A.a7(T.jD,32,B.no,null,null,null)
D.aRK=new A.cV(B.v,null,null,D.bt3,null)
D.bAh=new A.a7(B.eh,40,D.Zt,null,null,null)
D.aRW=new A.cV(B.v,null,null,D.bAh,null)
D.LM=new A.E(0.0784313725490196,1,1,1,B.p)
D.cVw=x([B.kt,B.K,Q.CV],y.O)
D.c3j=new A.aZ(B.aQ,B.aW,B.O,D.cVw,B.ze,null)
D.aKw=new A.t(null,null,null,null,null,D.c3j,B.l)
D.b2O=new A.c8(D.aKw,B.ax,null,null)
D.b5R=new A.P(0,8,0,20)
D.a18=new A.P(13,0,0,0)
D.b6O=new A.P(16,12,16,10)
D.e9I=new A.u(!0,B.nf,null,"PlayfairDisplay",null,null,14,null,B.bG,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.esq=new A.H("Principais decis\xf5es, julgamentos e atualiza\xe7\xf5es do Direito brasileiro.",null,D.e9I,null,null,null,null,null,null,null,null)
D.baG=new A.aQ(1,B.P,D.esq,null)
D.bt0=new A.a7(B.EB,40,B.no,null,null,null)
D.btJ=new A.a7(U.Ov,14,D.oK,null,null,null)
D.bsV=new A.ah(985170,"MaterialIcons",!1)
D.btP=new A.a7(D.bsV,16,B.cN,null,null,null)
D.bwo=new A.a7(B.dI,12,I.fO,null,null,null)
D.bwF=new A.a7(B.iS,16,B.cN,null,null,null)
D.bwW=new A.a7(T.jD,14,B.o,null,null,null)
D.bzE=new A.a7(B.eh,36,B.c_,null,null,null)
D.ZC=new A.E(0.45098039215686275,1,1,1,B.p)
D.bBd=new A.a7(U.Ov,14,D.ZC,null,null,null)
D.cAJ=x([],A.G("o<wa>"))
D.eob=new A.H("Ler mat\xe9ria original",null,R.fm,null,null,null,null,null,null,null,null)
D.btw=new A.a7(A4.hA,14,B.f,null,null,null)
D.cLD=x([D.eob,B.N,D.btw],y.p)
D.dQ_=new A.dl(B.a9,B.d,B.F,B.i,null,B.j,null,0,D.cLD,null)
D.dnp=new A.B(Ai.jw,D.dQ_,null)
D.B7=new A.u(!0,D.oK,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eh2=new A.H("Toque para passar os slides estilo carrossel",null,D.B7,null,null,null,null,null,null,null,null)
D.do0=new A.B(D.a18,D.eh2,null)
D.dzs=new X.aFF(1,"lines")
D.aX3=new A.E(0.9411764705882353,0.043137254901960784,0.09803921568627451,0.17254901960784313,B.p)
D.aUt=new A.E(0.5490196078431373,0.11372549019607843,0.3058823529411765,0.8470588235294118,B.p)
D.aYi=new A.E(0.8784313725490196,0.03137254901960784,0.07058823529411765,0.1411764705882353,B.p)
D.cIg=x([D.aX3,D.aUt,D.aYi],y.O)
D.c3v=new A.aZ(B.aI,B.b2,B.O,D.cIg,B.dJ,null)
D.aKL=new A.t(null,null,null,null,null,D.c3v,B.l)
D.b2K=new A.c8(D.aKL,B.ax,null,null)
D.dzP=new A.dz(0,0,0,0,null,null,D.b2K,null)
D.aLL=new A.t(B.df,null,null,null,null,null,B.af)
D.b34=new A.c8(D.aLL,B.ax,null,null)
D.dXB=new A.a9(6,6,D.b34,null)
D.dAf=new A.dz(null,-2,-4,null,null,null,D.dXB,null)
D.av0=new A.a9(40,40,B.Pz,null)
D.dXv=new A.a9(null,36,null,null)
D.e2T=new A.u(!0,G.iL,null,null,null,null,11,B.V,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5Q=new A.u(!0,B.f,null,null,null,null,24,B.al,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e74=new A.u(!0,A0.ua,null,null,null,null,15,null,null,null,null,null,1.65,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e76=new A.u(!0,D.oK,null,null,null,null,11,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e79=new A.u(!0,G.iL,null,null,null,null,10,B.V,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7h=new A.u(!0,D.oK,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ee5=new A.u(!0,D.ZC,null,null,null,null,11.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e27=new A.u(!0,B.f,null,"PlayfairDisplay",null,null,32,B.V,B.bG,null,null,null,1,null,null,null,null,null,null,null,null,null,B.acp,null,null,null)
D.ekM=new A.H("Feed Jur\xeddico",null,D.e27,null,null,null,null,null,null,null,null)
D.awM=new A.u(!0,B.f,null,null,null,null,20,B.al,null,0.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.el0=new A.H("POSTS RESUMIDOS",null,D.awM,null,null,null,null,null,null,null,null)
D.ea2=new A.u(!0,B.xD,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eo1=new A.H("Carregando a not\xedcia completa...",null,D.ea2,null,null,null,null,null,null,null,null)
D.eb3=new A.u(!0,G.iL,null,null,null,null,10,B.V,null,2.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eof=new A.H("EM TEMPO REAL",null,D.eb3,null,null,null,null,null,null,null,null)
D.e9e=new A.u(!0,G.iL,null,null,null,null,12,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ep0=new A.H("Tentar de novo",null,D.e9e,null,null,null,null,null,null,null,null)
D.eqD=new A.H("NOT\xcdCIAS JUR\xcdDICAS",null,D.awM,null,null,null,null,null,null,null,null)
D.fic=new A.z("feed-desktop-alternancia-areas",y.W)
D.fos=new C.c0x(0,"triangles")})()};
(a=>{a["DL3auqbzsz/26dsKAIeChNyHOGI="]=a.current})($__dart_deferred_initializers__);