((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,G,K,L,E,M,N,O,P,Q,R,C={
ewD(){return new C.K0(null)},
CR:function CR(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bfC:function bfC(){},
K0:function K0(d){this.a=d},
alX:function alX(d){var _=this
_.d=$
_.e=d
_.f=!0
_.r=""
_.c=_.a=null},
cFK:function cFK(d,e){this.a=d
this.b=e},
cFL:function cFL(d){this.a=d},
cFQ:function cFQ(d,e){this.a=d
this.b=e},
cFJ:function cFJ(d){this.a=d},
cFN:function cFN(d,e){this.a=d
this.b=e},
cFO:function cFO(d,e,f){this.a=d
this.b=e
this.c=f},
cFP:function cFP(d,e,f){this.a=d
this.b=e
this.c=f},
cFM:function cFM(d,e,f){this.a=d
this.b=e
this.c=f},
cFR:function cFR(){},
cFT:function cFT(d){this.a=d},
cFU:function cFU(d){this.a=d},
cFS:function cFS(d,e){this.a=d
this.b=e},
cFX:function cFX(d,e){this.a=d
this.b=e},
cFW:function cFW(d,e){this.a=d
this.b=e},
cFV:function cFV(d,e){this.a=d
this.b=e},
SA:function SA(d){this.a=d},
aLr:function aLr(d,e){var _=this
_.d="categoria"
_.e=""
_.f=null
_.r=d
_.w=e
_.c=_.a=null},
cd5:function cd5(d){this.a=d},
cd6:function cd6(d){this.a=d},
cd4:function cd4(d){this.a=d},
cd7:function cd7(d){this.a=d},
cd8:function cd8(d,e){this.a=d
this.b=e},
cd3:function cd3(d,e){this.a=d
this.b=e},
cd9:function cd9(d,e){this.a=d
this.b=e},
cd2:function cd2(d,e){this.a=d
this.b=e},
cda:function cda(d,e){this.a=d
this.b=e}},D,F,S,T,H,U,V,I,W,X,Y,Z
J=c[1]
A=c[0]
B=c[2]
G=c[319]
K=c[199]
L=c[82]
E=c[316]
M=c[287]
N=c[321]
O=c[132]
P=c[326]
Q=c[246]
R=c[318]
C=a.updateHolder(c[63],C)
D=c[315]
F=c[328]
S=c[324]
T=c[323]
H=c[257]
U=c[322]
V=c[329]
I=c[260]
W=c[327]
X=c[317]
Y=c[320]
Z=c[325]
C.CR.prototype={}
C.bfC.prototype={
gavt(){var x=$.b_().b
x===$&&A.f()
x=x.gaL().e.a
x=x==null?null:x.r
x=x==null?null:x.a
return x},
a8g(){var x=0,w=A.l(y.c),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$a8g=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:h=u.gavt()
if(h==null){v=D.ac6
x=1
break}t=$.b_().b
t===$&&A.f()
x=3
return A.b(t.a0("artigos_anotacoes").az(0,"id, tabela_codigo, numero_artigo, artigo_id, anotacao, updated_at").a9("user_id",h).ce(0,"updated_at",!1),$async$a8g)
case 3:s=e
t=A.a([],y.Z)
for(r=J.aj(s),q=y.f,p=y.N,o=y.z;r.t();){n=A.bR(q.a(r.gC(r)),p,o)
m=n.h(0,"id")
m=A.n(m==null?"":m)
l=n.h(0,"tabela_codigo")
l=A.n(l==null?"":l)
k=n.h(0,"numero_artigo")
k=A.n(k==null?"":k)
j=n.h(0,"anotacao")
j=A.n(j==null?"":j)
i=n.h(0,"updated_at")
i=A.e6(A.n(i==null?"":i))
if(i==null)i=new A.aK(Date.now(),0,!1)
n=n.h(0,"artigo_id")
t.push(new C.CR(m,l,k,j,i,A.n(n==null?"":n)))}v=t
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a8g,w)},
TA(d){return this.bZp(d)},
bZp(d){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p
var $async$TA=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:p=v.gavt()
if(p==null)throw A.y(A.aS("sem-login"))
u=$.b_().b
u===$&&A.f()
u=u.a0("artigos_anotacoes")
t=A.H(y.N,y.z)
s=d.a
if(s.length!==0)t.m(0,"id",s)
s=d.b
t.m(0,"tabela_codigo",s)
r=d.c
t.m(0,"numero_artigo",r)
q=d.f
t.m(0,"artigo_id",q.length===0?s+"::"+r:q)
t.m(0,"anotacao",d.d)
t.m(0,"user_id",p)
x=2
return A.b(u.ex(0,t),$async$TA)
case 2:return A.j(null,w)}})
return A.k($async$TA,w)},
qV(d){return this.c03(d)},
c03(d){var x=0,w=A.l(y.H),v
var $async$qV=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:v=$.b_().b
v===$&&A.f()
x=2
return A.b(v.a0("artigos_anotacoes").hj(0).a9("id",d.a),$async$qV)
case 2:return A.j(null,w)}})
return A.k($async$qV,w)}}
C.K0.prototype={
K(){return new C.alX(D.ac6)}}
C.alX.prototype={
gYL(){var x=this.d
if(x===$){this.a.toString
x=this.d=new C.bfC()}return x},
a2(){this.a7()
this.a.toString
this.Nv()},
Nv(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$Nv=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(t.gYL().a8g(),$async$Nv)
case 6:s=e
if(t.c!=null)t.l(new C.cFK(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
if(t.c!=null)t.l(new C.cFL(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Nv,w)},
ah4(d){var x,w,v,u
for(x=$.ls(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.r===d)return u}return null},
gbbN(){var x,w=this,v=A.f3(w.r)
if(v.length===0)return w.e
x=J.bG(w.e,new C.cFQ(w,v))
x=A.G(x,x.$ti.i("J.E"))
return x},
YK(d){return this.b82(d)},
b82(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o
var $async$YK=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:o=u.ah4(d.b)
if(o==null){x=1
break}x=3
return A.b(A.axX(o),$async$YK)
case 3:t=f
if(u.c==null){x=1
break}s=A.f3(d.c)
s=A.a6(s,"\xba","")
r=A.a6(s,".","")
s=J.aj(t)
for(;;){if(!s.t()){q=null
break}q=s.gC(s)
p=q.a
p=A.f3(A.a6(p,"Art.",""))
p=A.a6(p,"\xba","")
if(B.b.q(A.a6(p,".",""))===B.b.q(r))break}if(q==null){s=u.c
s.toString
p=A.bi(new C.cFJ(o),null,y.z)
A.ad(s,!1).ai(p)
x=1
break}s=u.c
s.toString
K.TX(s,o,q,t)
case 1:return A.j(v,w)}})
return A.k($async$YK,w)},
Nw(d){return this.bos(d)},
bos(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Nw=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=J.b0m(s.e,d)
s.l(new C.cFN(s,d))
u=4
x=7
return A.b(s.gYL().qV(d),$async$Nw)
case 7:u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c!=null){s.l(new C.cFO(s,p,d))
s.c.a_(y.q).f.aK(E.atK)}x=1
break
x=6
break
case 3:x=2
break
case 6:q=s.c
if(q==null){x=1
break}q.a_(y.q).f.aK(A.cI(L.e4l("Desfazer",new C.cFP(s,d,p)),null,null,null,null,B.v,null,D.ekd,null,B.a9,null,null,null,null,null,null,null,null,null,null))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Nw,w)},
Il(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Il=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.b(A.dp(B.K,null,new C.cFR(),null,p,!0,!0,!0,null,null,null,!1,!1,y.I),$async$Il)
case 3:r=e
if(r==null){x=1
break}u=5
x=8
return A.b(s.gYL().TA(r),$async$Il)
case 8:x=9
return A.b(s.Nv(),$async$Il)
case 9:p=s.c
if(p!=null)p.a_(y.q).f.aK(D.dPu)
u=2
x=7
break
case 5:u=4
o=t.pop()
p=s.c
if(p!=null)p.a_(y.q).f.aK(D.dOY)
x=7
break
case 4:x=2
break
case 7:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Il,w)},
A(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=A.ac(a6,B.T,y.w).w.a.a>=1024,a4=a1.gbbN(),a5=A.H(y.N,y.c)
for(x=J.cU(a4),w=x.gS(a4),v=y.Z;w.t();){u=w.gC(w)
t=u.b
s=a5.h(0,t)
if(s==null){s=A.a([],v)
a5.m(0,t,s)
t=s}else t=s
J.bh(t,u)}w=a3?a2:64
v=a3?a2:A.fd(a2,new C.cFT(a6))
u=A.r(a2,D.a3S,B.h,a2,a2,new A.u(B.ai.j(0.15),a2,a2,a2,a2,a2,B.af),a2,40,a2,a2,a2,a2,a2,40)
t=J.aq(a1.e)
s=J.aq(a1.e)===1?"item":"itens"
r=y.p
s=A.eU(a2,a2,a2,a2,a2,a2,a2,v,w,a2,A.M(A.a([u,B.V,A.x(A.a([D.em7,A.d(""+t+" "+s,a2,a2,a2,a2,a2,I.bi,a2,a2,a2)],r),B.n,a2,B.d,B.e,0,B.i)],r),B.j,a2,B.d,B.e,0,a2,a2),a2)
t=O.dQI(B.ai,X.EA,B.f,a1.gbCw(),"Nova anota\xe7\xe3o")
w=a3?1024:672
if(a1.f)x=D.aPj
else{v=a3?24:16
u=a3?24:16
q=A.a([A.cT(a2,B.t,!1,a2,!0,B.v,a2,A.cX(),a2,a2,a2,a2,a2,a2,2,D.by7,B.G,!0,a2,a2,!0,a2,!1,a2,B.aI,a2,a2,a2,a2,a2,a2,a2,a2,a2,1,a2,a2,!1,"\u2022",a2,new C.cFU(a1),a2,a2,a2,!1,a2,a2,!1,a2,!0,a2,B.ak,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,!0,B.ag,a2,B.aP,a2,a2,a2,a2),B.J],r)
if(x.gad(a4))q.push(new A.C(R.a_x,A.x(A.a([A.al(G.p3,B.a4.j(0.4),a2,a2,a2,48),B.z,D.egA,B.aa,D.eeN],r),B.j,a2,B.d,B.e,0,B.i),a2))
for(x=new A.bt(a5,a5.$ti.i("bt<1,2>")).gS(0),p=y.O;x.t();){o=x.d
n=o.a
m=a1.ah4(n)
m=m==null?a2:m.a
n=m==null?n:m
m=o.b
l=J.P(m)
n=A.a([new A.C(Y.jO,A.d(n.toUpperCase()+" \xb7 "+l.gD(m),a2,a2,a2,a2,a2,N.IV,a2,a2,a2),a2)],r)
for(m=l.gS(m);m.t();){l=m.gC(m)
k=l.a
if(k.length===0)k=l.b+"-"+l.c+"-"+l.d
j=new A.ap(16,16)
j=A.r(B.aD,E.a31,B.h,a2,a2,new A.u(B.o,a2,a2,new A.ay(j,j,j,j),a2,a2,B.k),a2,a2,a2,a2,E.a_j,a2,a2,a2)
i=new A.ap(16,16)
h=new A.ap(12,12)
h=A.r(a2,D.a3S,B.h,a2,a2,new A.u(B.ai.j(0.15),a2,a2,new A.ay(h,h,h,h),a2,a2,B.k),a2,44,a2,a2,a2,a2,a2,44)
g=l.c
g=A.a([A.d(g==="geral"?"Anota\xe7\xe3o geral":"Art. "+g,a2,a2,a2,a2,a2,B.c2,a2,a2,a2)],r)
f=l.d
if(f.length!==0)g.push(new A.C(U.m7,A.d(f,a2,3,B.w,a2,a2,D.e4b,a2,a2,a2),a2))
f=l.e
e=B.b.aN(B.m.n(A.d8(f)),2,"0")
d=B.b.aN(B.m.n(A.cB(f)),2,"0")
a0=B.a4.j(0.7)
g.push(new A.C(H.jN,A.d(e+"/"+d+"/"+A.cH(f),a2,a2,a2,a2,a2,new A.t(!0,a0,a2,a2,a2,a2,10,a2,a2,0.8,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2),a2))
n.push(new A.C(B.bO,A.dQg(j,B.cj,new A.xo(a2,a2,B.W,A.az(!1,new A.ay(i,i,i,i),!0,new A.C(B.bd,new A.aV(B.F,B.d,B.e,B.n,a2,B.i,a2,0,A.a([h,B.V,new A.aO(1,B.P,A.x(g,B.n,a2,B.d,B.e,0,B.i),a2),A.b5(a2,a2,a2,a2,E.a3B,a2,a2,new C.cFV(a1,l),a2,a2,a2,"Apagar anota\xe7\xe3o",a2),D.dfl],r),a2),a2),a2,!0,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,new C.cFW(a1,l),a2,a2,a2,a2,a2,a2,a2),a2),B.D_,new A.z(k,p),new C.cFX(a1,l),B.cM),a2))}n.push(B.J)
B.c.v(q,n)}x=A.bo(!0,a2,q,a2,a2,new A.O(v,16,u,112),a2,a2,B.B,!1)}return A.bx(s,a2,A.aR(new A.b4(new A.aC(0,w,0,1/0),x,a2),a2,a2,a2),a2,t,a2)}}
C.SA.prototype={
K(){var x=$.aD()
return new C.aLr(new A.ci(B.aQ,x),new A.ci(B.aQ,x))}}
C.aLr.prototype={
p(){var x=this.r,w=$.aD()
x.a1$=w
x.Y$=0
x=this.w
x.a1$=w
x.Y$=0
this.a5()},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=$.ls(),m=A.a2(n).i("R<1>"),l=A.G(new A.R(n,new C.cd5(p),m),m.i("J.E"))
n=y.w
m=A.ac(d,B.T,n).w
x=y.p
w=A.a([],x)
if(p.d!=="categoria")w.push(new A.dL(new C.cd6(p),"Voltar",o))
else w.push(T.nY)
w.push(D.b6Q)
w.push(A.b5(o,o,o,o,B.hR,o,o,new C.cd7(d),o,o,o,"Fechar",o))
w=A.M(w,B.j,o,B.d,B.e,0,o,o)
n=A.ac(d,B.fo,n).w
v=A.a([],x)
u=p.d
if(u==="categoria"){u=A.a([D.ejW,B.z],x)
for(t=0;t<4;++t){s={}
r=D.cQ_[t]
s.a=null
s.a=r.a
u.push(new A.C(B.cg,new A.xo(o,o,B.W,A.hZ(!1,o,o,o,!0,o,o,o,!0,o,o,o,o,o,o,o,new C.cd8(s,p),!1,o,o,o,o,o,o,o,A.d(r.b,o,o,o,o,o,o,o,o,o),o,o),o),o))}B.c.v(v,u)}else if(u==="lei"){u=A.a([D.eb_,B.z],x)
for(s=l.length,t=0;t<l.length;l.length===s||(0,A.I)(l),++t){q=l[t]
r=A.d(q.e,o,o,o,o,o,B.c2,o,o,o)
u.push(new A.C(B.cg,new A.xo(o,o,B.W,A.hZ(!1,o,o,o,!0,o,o,o,!0,o,o,o,o,o,o,o,new C.cd9(p,q),!1,o,o,o,o,o,A.d(q.a,o,o,o,o,o,S.ta,o,o,o),o,r,o,o),o),o))}B.c.v(v,u)}else B.c.v(v,A.a([D.eht,B.ah,A.cT(o,B.t,!1,o,!0,B.v,o,A.cX(),p.r,o,o,o,o,o,2,D.by_,B.G,!0,o,o,!0,o,!1,o,B.aI,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ak,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.ag,o,B.aP,o,o,o,o),B.J,D.ekB,B.ah,A.cT(o,B.t,!1,o,!0,B.v,o,A.cX(),p.w,o,o,o,o,o,2,D.byw,B.G,!0,o,o,!0,o,!1,o,B.aI,o,o,o,o,o,o,o,o,o,8,5,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ak,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.ag,o,B.aP,o,o,o,o),B.J,Q.d_(D.bq6,o,Z.axa,new C.cda(p,d),o)],x))
return A.r(o,A.cg(!0,A.x(A.a([new A.C(D.b5Q,w,o),new A.bO(1,B.al,A.bo(!0,o,v,o,o,new A.O(16,8,16,n.f.d+24),o,o,B.B,!1),o)],x),B.j,o,B.d,B.E,0,B.i),B.W,!1),B.h,o,new A.aC(0,1/0,0,m.a.b*0.92),D.aIF,o,o,o,o,o,o,o,o)}}
var z=a.updateTypes(["a9<~>()","A(CR)","SA(D)"])
C.cFK.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.cFL.prototype={
$0(){return this.a.f=!1},
$S:0}
C.cFQ.prototype={
$1(d){var x=d.b,w=this.a.ah4(x),v=w==null,u=v?null:w.a
x=u==null?x:u
v=v?null:w.e
if(v==null)v=""
return B.b.k(A.f3(x+" "+v+" "+d.c+" "+d.d),this.b)},
$S:z+1}
C.cFJ.prototype={
$1(d){return new A.pQ(this.a,null,null)},
$S:115}
C.cFN.prototype={
$0(){var x=this.a,w=A.G(x.e,y.I)
B.c.H(w,this.b)
return x.e=w},
$S:0}
C.cFO.prototype={
$0(){var x=this.a,w=A.G(x.e,y.I),v=w
v=v
J.Up(v,this.b,this.c)
return x.e=v},
$S:0}
C.cFP.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.a
t=v.b
x=2
return A.b(u.gYL().TA(t),$async$$0)
case 2:if(u.c!=null)u.l(new C.cFM(u,v.c,t))
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cFM.prototype={
$0(){var x=this.a,w=A.G(x.e,y.I)
B.c.ec(w,B.m.U(this.b,0,J.aq(x.e)),this.c)
return x.e=w},
$S:0}
C.cFR.prototype={
$1(d){return D.fiM},
$S:z+2}
C.cFT.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.cFU.prototype={
$1(d){var x=this.a
return x.l(new C.cFS(x,d))},
$S:3}
C.cFS.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cFX.prototype={
$1(d){return this.a.Nw(this.b)},
$S:310}
C.cFW.prototype={
$0(){return this.a.YK(this.b)},
$S:0}
C.cFV.prototype={
$0(){return this.a.Nw(this.b)},
$S:0}
C.cd5.prototype={
$1(d){return d.f===this.a.e},
$S:53}
C.cd6.prototype={
$0(){var x=this.a
return x.l(new C.cd4(x))},
$S:0}
C.cd4.prototype={
$0(){var x=this.a
return x.d=x.d==="artigo"?"lei":"categoria"},
$S:0}
C.cd7.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.cd8.prototype={
$0(){var x=this.b
return x.l(new C.cd3(this.a,x))},
$S:0}
C.cd3.prototype={
$0(){var x=this.b
x.e=this.a.a
x.d="lei"},
$S:0}
C.cd9.prototype={
$0(){var x=this.a
return x.l(new C.cd2(x,this.b))},
$S:0}
C.cd2.prototype={
$0(){var x=this.a
x.f=this.b
x.d="artigo"},
$S:0}
C.cda.prototype={
$0(){var x,w,v=this.a,u=B.b.q(v.w.a.a)
if(u.length===0){this.b.a_(y.q).f.aK(D.dPw)
return}x=B.b.q(v.r.a.a)
if(x.length===0)x="geral"
v=v.f.r
w=Date.now()
A.ad(this.b,!1).aH(new C.CR("",v,x,u,new A.aK(w,0,!1),""))},
$S:0};(function installTearOffs(){var x=a._instance_0u
x(C.alX.prototype,"gbCw","Il",0)})();(function inheritance(){var x=a.inheritMany
x(A.Q,[C.CR,C.bfC])
x(A.X,[C.K0,C.SA])
x(A.a7,[C.alX,C.aLr])
x(A.ck,[C.cFK,C.cFL,C.cFN,C.cFO,C.cFP,C.cFM,C.cFT,C.cFS,C.cFW,C.cFV,C.cd6,C.cd4,C.cd7,C.cd8,C.cd3,C.cd9,C.cd2,C.cda])
x(A.bY,[C.cFQ,C.cFJ,C.cFR,C.cFU,C.cFX,C.cd5])})()
A.bF(b.typeUniverse,JSON.parse('{"SA":{"X":[],"m":[]},"K0":{"X":[],"m":[]},"alX":{"a7":["K0"]},"aLr":{"a7":["SA"]}}'))
var y=(function rtii(){var x=A.K
return{I:x("CR"),Z:x("q<CR>"),p:x("q<m>"),c:x("L<CR>"),f:x("V<@,@>"),w:x("d5"),N:x("c"),O:x("z<c>"),q:x("fl"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aIF=new A.u(B.L,null,null,P.i0,null,null,B.k)
D.aQy=new A.hJ(null,null,null,null,null,B.ai,null,null,null,null)
D.aPj=new A.cV(B.x,null,null,D.aQy,null)
D.b5Q=new A.O(8,8,8,0)
D.e8W=new A.E("Nova anota\xe7\xe3o",null,B.he,B.I,null,null,null,null,null,null,null)
D.b6Q=new A.aO(1,B.P,D.e8W,null)
D.bnZ=new A.af(62260,"MaterialIcons",!1)
D.bq6=new A.a4(D.bnZ,null,null,null,null,null)
D.a3S=new A.a4(G.p3,20,B.ai,null,null,null)
D.by_=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Ex: 121 (Deixe vazio para anotar sobre a lei toda)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.by7=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Filtrar anota\xe7\xf5es",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,W.v7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.byw=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Escreva sua anota\xe7\xe3o ou resumo...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.ac6=x([],y.Z)
D.dxj=new A.Y("lei-especial","Outras Leis")
D.cQ_=x([F.arh,F.ard,F.ari,D.dxj],A.K("q<+(c,c)>"))
D.dfl=new A.C(H.jN,M.jl,null)
D.egD=new A.E("Entre na sua conta para salvar a anota\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.dOY=new A.eg(D.egD,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.em6=new A.E("Anota\xe7\xe3o salva!",null,null,null,null,null,null,null,null,null,null)
D.dPu=new A.eg(D.em6,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.eje=new A.E("Digite sua anota\xe7\xe3o",null,null,null,null,null,null,null,null,null,null)
D.dPw=new A.eg(D.eje,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.e4b=new A.t(!0,B.a4,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Ir=new A.t(!0,B.a4,null,null,null,null,14,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eb_=new A.E("Selecione a lei",null,D.Ir,null,null,null,null,null,null,null,null)
D.eeN=new A.E("Toque no \xedcone de anota\xe7\xe3o em qualquer artigo para come\xe7ar.",null,I.bi,B.I,null,null,null,null,null,null,null)
D.egA=new A.E("Nenhuma anota\xe7\xe3o ainda.",null,B.cb,null,null,null,null,null,null,null,null)
D.eht=new A.E("Artigo (Opcional)",null,D.Ir,null,null,null,null,null,null,null,null)
D.ejW=new A.E("Escolha a categoria",null,D.Ir,null,null,null,null,null,null,null,null)
D.ekd=new A.E("Anota\xe7\xe3o exclu\xedda.",null,null,null,null,null,null,null,null,null,null)
D.ekB=new A.E("Sua anota\xe7\xe3o",null,D.Ir,null,null,null,null,null,null,null,null)
D.em7=new A.E("Minhas anota\xe7\xf5es",null,V.jA,null,null,null,null,null,null,null,null)
D.fiM=new C.SA(null)})()};
(a=>{a["UNM/hRBwpX6mQCo9rRgznMneFgg="]=a.current})($__dart_deferred_initializers__);