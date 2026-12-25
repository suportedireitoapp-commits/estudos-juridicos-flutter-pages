((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,K,E,L,M,N,O,C={
evT(){return new C.K_(null)},
CT:function CT(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bfh:function bfh(){},
K_:function K_(d){this.a=d},
alL:function alL(d){var _=this
_.d=$
_.e=d
_.f=!0
_.r=""
_.c=_.a=null},
cF8:function cF8(d,e){this.a=d
this.b=e},
cF9:function cF9(d){this.a=d},
cFe:function cFe(d,e){this.a=d
this.b=e},
cF7:function cF7(d){this.a=d},
cFb:function cFb(d,e){this.a=d
this.b=e},
cFc:function cFc(d,e,f){this.a=d
this.b=e
this.c=f},
cFd:function cFd(d,e,f){this.a=d
this.b=e
this.c=f},
cFa:function cFa(d,e,f){this.a=d
this.b=e
this.c=f},
cFf:function cFf(){},
cFh:function cFh(d){this.a=d},
cFi:function cFi(d){this.a=d},
cFg:function cFg(d,e){this.a=d
this.b=e},
cFl:function cFl(d,e){this.a=d
this.b=e},
cFk:function cFk(d,e){this.a=d
this.b=e},
cFj:function cFj(d,e){this.a=d
this.b=e},
Sx:function Sx(d){this.a=d},
aLd:function aLd(d,e){var _=this
_.d="categoria"
_.e=""
_.f=null
_.r=d
_.w=e
_.c=_.a=null},
cck:function cck(d){this.a=d},
ccl:function ccl(d){this.a=d},
ccj:function ccj(d){this.a=d},
ccm:function ccm(d){this.a=d},
ccn:function ccn(d,e){this.a=d
this.b=e},
cci:function cci(d,e){this.a=d
this.b=e},
cco:function cco(d,e){this.a=d
this.b=e},
cch:function cch(d,e){this.a=d
this.b=e},
ccp:function ccp(d,e){this.a=d
this.b=e}},D,F,P,Q,R,G,S,T,U,V,H,W,X,Y,I,Z
J=c[1]
A=c[0]
B=c[2]
K=c[83]
E=c[315]
L=c[287]
M=c[320]
N=c[134]
O=c[317]
C=a.updateHolder(c[64],C)
D=c[314]
F=c[327]
P=c[325]
Q=c[246]
R=c[322]
G=c[257]
S=c[321]
T=c[319]
U=c[323]
V=c[328]
H=c[260]
W=c[326]
X=c[316]
Y=c[324]
I=c[318]
Z=c[200]
C.CT.prototype={}
C.bfh.prototype={
gavy(){var x=$.b_().b
x===$&&A.f()
x=x.gaM().e.a
x=x==null?null:x.r
x=x==null?null:x.a
return x},
a8k(){var x=0,w=A.l(y.c),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$a8k=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:h=u.gavy()
if(h==null){v=D.ac4
x=1
break}t=$.b_().b
t===$&&A.f()
x=3
return A.b(t.a0("artigos_anotacoes").aD(0,"id, tabela_codigo, numero_artigo, artigo_id, anotacao, updated_at").a9("user_id",h).cc(0,"updated_at",!1),$async$a8k)
case 3:s=e
t=A.a([],y.Z)
for(r=J.aj(s),q=y.f,p=y.N,o=y.z;r.t();){n=A.bQ(q.a(r.gC(r)),p,o)
m=n.h(0,"id")
m=A.n(m==null?"":m)
l=n.h(0,"tabela_codigo")
l=A.n(l==null?"":l)
k=n.h(0,"numero_artigo")
k=A.n(k==null?"":k)
j=n.h(0,"anotacao")
j=A.n(j==null?"":j)
i=n.h(0,"updated_at")
i=A.en(A.n(i==null?"":i))
if(i==null)i=new A.aL(Date.now(),0,!1)
n=n.h(0,"artigo_id")
t.push(new C.CT(m,l,k,j,i,A.n(n==null?"":n)))}v=t
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a8k,w)},
TG(d){return this.bZz(d)},
bZz(d){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p
var $async$TG=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:p=v.gavy()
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
return A.b(u.eu(0,t),$async$TG)
case 2:return A.j(null,w)}})
return A.k($async$TG,w)},
qU(d){return this.c0d(d)},
c0d(d){var x=0,w=A.l(y.H),v
var $async$qU=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:v=$.b_().b
v===$&&A.f()
x=2
return A.b(v.a0("artigos_anotacoes").hj(0).a9("id",d.a),$async$qU)
case 2:return A.j(null,w)}})
return A.k($async$qU,w)}}
C.K_.prototype={
K(){return new C.alL(D.ac4)}}
C.alL.prototype={
gYU(){var x=this.d
if(x===$){this.a.toString
x=this.d=new C.bfh()}return x},
a2(){this.a7()
this.a.toString
this.Ny()},
Ny(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$Ny=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(t.gYU().a8k(),$async$Ny)
case 6:s=e
if(t.c!=null)t.l(new C.cF8(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
if(t.c!=null)t.l(new C.cF9(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Ny,w)},
ah7(d){var x,w,v,u
for(x=$.lv(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.r===d)return u}return null},
gbc_(){var x,w=this,v=A.f1(w.r)
if(v.length===0)return w.e
x=J.bO(w.e,new C.cFe(w,v))
x=A.G(x,x.$ti.i("J.E"))
return x},
YT(d){return this.b8a(d)},
b8a(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o
var $async$YT=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:o=u.ah7(d.b)
if(o==null){x=1
break}x=3
return A.b(A.a8M(o),$async$YT)
case 3:t=f
if(u.c==null){x=1
break}s=A.f1(d.c)
s=A.a6(s,"\xba","")
r=A.a6(s,".","")
s=J.aj(t)
for(;;){if(!s.t()){q=null
break}q=s.gC(s)
p=q.a
p=A.f1(A.a6(p,"Art.",""))
p=A.a6(p,"\xba","")
if(B.b.q(A.a6(p,".",""))===B.b.q(r))break}if(q==null){s=u.c
s.toString
p=A.bk(new C.cF7(o),null,y.z)
A.ad(s,!1).ai(p)
x=1
break}s=u.c
s.toString
Z.TV(s,o,q,t)
case 1:return A.j(v,w)}})
return A.k($async$YT,w)},
Nz(d){return this.boE(d)},
boE(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Nz=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=J.b04(s.e,d)
s.l(new C.cFb(s,d))
u=4
x=7
return A.b(s.gYU().qU(d),$async$Nz)
case 7:u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c!=null){s.l(new C.cFc(s,p,d))
s.c.a_(y.q).f.aJ(E.atO)}x=1
break
x=6
break
case 3:x=2
break
case 6:q=s.c
if(q==null){x=1
break}q.a_(y.q).f.aJ(A.cI(K.e3I("Desfazer",new C.cFd(s,d,p)),null,null,null,null,B.v,null,D.ekv,null,B.a9,null,null,null,null,null,null,null,null,null,null))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Nz,w)},
Il(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Il=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.b(A.dl(B.J,null,new C.cFf(),null,p,!0,!0,!0,null,null,null,!1,!1,y.I),$async$Il)
case 3:r=e
if(r==null){x=1
break}u=5
x=8
return A.b(s.gYU().TG(r),$async$Il)
case 8:x=9
return A.b(s.Ny(),$async$Il)
case 9:p=s.c
if(p!=null)p.a_(y.q).f.aJ(D.dQ3)
u=2
x=7
break
case 5:u=4
o=t.pop()
p=s.c
if(p!=null)p.a_(y.q).f.aJ(D.dPy)
x=7
break
case 4:x=2
break
case 7:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Il,w)},
A(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=A.ab(a6,B.T,y.w).w.a.a>=1024,a4=a1.gbc_(),a5=A.H(y.N,y.c)
for(x=J.cV(a4),w=x.gS(a4),v=y.Z;w.t();){u=w.gC(w)
t=u.b
s=a5.h(0,t)
if(s==null){s=A.a([],v)
a5.m(0,t,s)
t=s}else t=s
J.bf(t,u)}w=a3?a2:64
v=a3?a2:A.fc(a2,new C.cFh(a6))
u=A.r(a2,D.a3O,B.h,a2,a2,new A.u(B.ai.j(0.15),a2,a2,a2,a2,a2,B.ad),a2,40,a2,a2,a2,a2,a2,40)
t=J.aq(a1.e)
s=J.aq(a1.e)===1?"item":"itens"
r=y.p
s=A.eY(a2,a2,a2,a2,a2,a2,a2,v,w,a2,A.M(A.a([u,B.U,A.x(A.a([D.ems,A.d(""+t+" "+s,a2,a2,a2,a2,a2,H.bh,a2,a2,a2)],r),B.n,a2,B.d,B.e,0,B.i)],r),B.j,a2,B.d,B.e,0,a2,a2),a2)
t=N.dQ8(B.ai,X.Es,B.f,a1.gbCF(),"Nova anota\xe7\xe3o")
w=a3?1024:672
if(a1.f)x=D.aPy
else{v=a3?24:16
u=a3?24:16
q=A.a([A.cT(a2,B.t,!1,a2,!0,B.v,a2,A.cW(),a2,a2,a2,a2,a2,a2,2,D.byH,B.H,!0,a2,a2,!0,a2,!1,a2,B.aH,a2,a2,a2,a2,a2,a2,a2,a2,a2,1,a2,a2,!1,"\u2022",a2,new C.cFi(a1),a2,a2,a2,!1,a2,a2,!1,a2,!0,a2,B.ak,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,!0,B.ag,a2,B.aQ,a2,a2,a2,a2),B.K],r)
if(x.gad(a4))q.push(new A.B(O.a_r,A.x(A.a([A.al(I.p1,B.a5.j(0.4),a2,a2,a2,48),B.z,D.egW,B.aa,D.ef8],r),B.j,a2,B.d,B.e,0,B.i),a2))
for(x=new A.bt(a5,a5.$ti.i("bt<1,2>")).gS(0),p=y.O;x.t();){o=x.d
n=o.a
m=a1.ah7(n)
m=m==null?a2:m.a
n=m==null?n:m
m=o.b
l=J.P(m)
n=A.a([new A.B(T.jL,A.d(n.toUpperCase()+" \xb7 "+l.gD(m),a2,a2,a2,a2,a2,M.IL,a2,a2,a2),a2)],r)
for(m=l.gS(m);m.t();){l=m.gC(m)
k=l.a
if(k.length===0)k=l.b+"-"+l.c+"-"+l.d
j=new A.ap(16,16)
j=A.r(B.aB,E.a2X,B.h,a2,a2,new A.u(B.o,a2,a2,new A.ay(j,j,j,j),a2,a2,B.k),a2,a2,a2,a2,E.a_d,a2,a2,a2)
i=new A.ap(16,16)
h=new A.ap(12,12)
h=A.r(a2,D.a3O,B.h,a2,a2,new A.u(B.ai.j(0.15),a2,a2,new A.ay(h,h,h,h),a2,a2,B.k),a2,44,a2,a2,a2,a2,a2,44)
g=l.c
g=A.a([A.d(g==="geral"?"Anota\xe7\xe3o geral":"Art. "+g,a2,a2,a2,a2,a2,B.c4,a2,a2,a2)],r)
f=l.d
if(f.length!==0)g.push(new A.B(S.m7,A.d(f,a2,3,B.y,a2,a2,D.e4E,a2,a2,a2),a2))
f=l.e
e=B.b.aN(B.m.n(A.d9(f)),2,"0")
d=B.b.aN(B.m.n(A.cA(f)),2,"0")
a0=B.a5.j(0.7)
g.push(new A.B(G.jK,A.d(e+"/"+d+"/"+A.cH(f),a2,a2,a2,a2,a2,new A.t(!0,a0,a2,a2,a2,a2,10,a2,a2,0.8,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2),a2))
n.push(new A.B(B.bP,A.dPH(j,B.ck,new A.xp(a2,a2,B.W,A.aA(!1,new A.ay(i,i,i,i),!0,new A.B(B.bd,new A.aU(B.F,B.d,B.e,B.n,a2,B.i,a2,0,A.a([h,B.U,new A.aO(1,B.P,A.x(g,B.n,a2,B.d,B.e,0,B.i),a2),A.b5(a2,a2,a2,a2,E.a3x,a2,a2,new C.cFj(a1,l),a2,a2,a2,"Apagar anota\xe7\xe3o",a2),D.dfU],r),a2),a2),a2,!0,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,new C.cFk(a1,l),a2,a2,a2,a2,a2,a2,a2),a2),B.CS,new A.z(k,p),new C.cFl(a1,l),B.cM),a2))}n.push(B.K)
B.c.v(q,n)}x=A.bn(!0,a2,q,a2,a2,new A.O(v,16,u,112),a2,a2,B.B,!1)}return A.by(s,a2,A.aR(new A.b4(new A.az(0,w,0,1/0),x,a2),a2,a2,a2),a2,t,a2)}}
C.Sx.prototype={
K(){var x=$.aD()
return new C.aLd(new A.ci(B.aS,x),new A.ci(B.aS,x))}}
C.aLd.prototype={
p(){var x=this.r,w=$.aD()
x.a1$=w
x.Y$=0
x=this.w
x.a1$=w
x.Y$=0
this.a5()},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=$.lv(),m=A.a0(n).i("R<1>"),l=A.G(new A.R(n,new C.cck(p),m),m.i("J.E"))
n=y.w
m=A.ab(d,B.T,n).w
x=y.p
w=A.a([],x)
if(p.d!=="categoria")w.push(new A.dL(new C.ccl(p),"Voltar",o))
else w.push(R.nS)
w.push(D.b7o)
w.push(A.b5(o,o,o,o,B.hP,o,o,new C.ccm(d),o,o,o,"Fechar",o))
w=A.M(w,B.j,o,B.d,B.e,0,o,o)
n=A.ab(d,B.fo,n).w
v=A.a([],x)
u=p.d
if(u==="categoria"){u=A.a([D.ekd,B.z],x)
for(t=0;t<4;++t){s={}
r=D.cQH[t]
s.a=null
s.a=r.a
u.push(new A.B(B.ce,new A.xp(o,o,B.W,A.hZ(!1,o,o,o,!0,o,o,o,!0,o,o,o,o,o,o,o,new C.ccn(s,p),!1,o,o,o,o,o,o,o,A.d(r.b,o,o,o,o,o,o,o,o,o),o,o),o),o))}B.c.v(v,u)}else if(u==="lei"){u=A.a([D.ebo,B.z],x)
for(s=l.length,t=0;t<l.length;l.length===s||(0,A.I)(l),++t){q=l[t]
r=A.d(q.e,o,o,o,o,o,B.c4,o,o,o)
u.push(new A.B(B.ce,new A.xp(o,o,B.W,A.hZ(!1,o,o,o,!0,o,o,o,!0,o,o,o,o,o,o,o,new C.cco(p,q),!1,o,o,o,o,o,A.d(q.a,o,o,o,o,o,U.t9,o,o,o),o,r,o,o),o),o))}B.c.v(v,u)}else B.c.v(v,A.a([D.ehO,B.ah,A.cT(o,B.t,!1,o,!0,B.v,o,A.cW(),p.r,o,o,o,o,o,2,D.byz,B.H,!0,o,o,!0,o,!1,o,B.aH,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ak,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.ag,o,B.aQ,o,o,o,o),B.K,D.ekU,B.ah,A.cT(o,B.t,!1,o,!0,B.v,o,A.cW(),p.w,o,o,o,o,o,2,D.bz5,B.H,!0,o,o,!0,o,!1,o,B.aH,o,o,o,o,o,o,o,o,o,8,5,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ak,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.ag,o,B.aQ,o,o,o,o),B.K,Q.d_(D.bqF,o,Y.axg,new C.ccp(p,d),o)],x))
return A.r(o,A.ch(!0,A.x(A.a([new A.B(D.b6n,w,o),new A.bU(1,B.am,A.bn(!0,o,v,o,o,new A.O(16,8,16,n.f.d+24),o,o,B.B,!1),o)],x),B.j,o,B.d,B.E,0,B.i),B.W,!1),B.h,o,new A.az(0,1/0,0,m.a.b*0.92),D.aIU,o,o,o,o,o,o,o,o)}}
var z=a.updateTypes(["a9<~>()","C(CT)","Sx(D)"])
C.cF8.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.cF9.prototype={
$0(){return this.a.f=!1},
$S:0}
C.cFe.prototype={
$1(d){var x=d.b,w=this.a.ah7(x),v=w==null,u=v?null:w.a
x=u==null?x:u
v=v?null:w.e
if(v==null)v=""
return B.b.k(A.f1(x+" "+v+" "+d.c+" "+d.d),this.b)},
$S:z+1}
C.cF7.prototype={
$1(d){return new A.pQ(this.a,null,null)},
$S:111}
C.cFb.prototype={
$0(){var x=this.a,w=A.G(x.e,y.I)
B.c.H(w,this.b)
return x.e=w},
$S:0}
C.cFc.prototype={
$0(){var x=this.a,w=A.G(x.e,y.I),v=w
v=v
J.Um(v,this.b,this.c)
return x.e=v},
$S:0}
C.cFd.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.a
t=v.b
x=2
return A.b(u.gYU().TG(t),$async$$0)
case 2:if(u.c!=null)u.l(new C.cFa(u,v.c,t))
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cFa.prototype={
$0(){var x=this.a,w=A.G(x.e,y.I)
B.c.ec(w,B.m.U(this.b,0,J.aq(x.e)),this.c)
return x.e=w},
$S:0}
C.cFf.prototype={
$1(d){return D.fj4},
$S:z+2}
C.cFh.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.cFi.prototype={
$1(d){var x=this.a
return x.l(new C.cFg(x,d))},
$S:3}
C.cFg.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cFl.prototype={
$1(d){return this.a.Nz(this.b)},
$S:266}
C.cFk.prototype={
$0(){return this.a.YT(this.b)},
$S:0}
C.cFj.prototype={
$0(){return this.a.Nz(this.b)},
$S:0}
C.cck.prototype={
$1(d){return d.f===this.a.e},
$S:50}
C.ccl.prototype={
$0(){var x=this.a
return x.l(new C.ccj(x))},
$S:0}
C.ccj.prototype={
$0(){var x=this.a
return x.d=x.d==="artigo"?"lei":"categoria"},
$S:0}
C.ccm.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.ccn.prototype={
$0(){var x=this.b
return x.l(new C.cci(this.a,x))},
$S:0}
C.cci.prototype={
$0(){var x=this.b
x.e=this.a.a
x.d="lei"},
$S:0}
C.cco.prototype={
$0(){var x=this.a
return x.l(new C.cch(x,this.b))},
$S:0}
C.cch.prototype={
$0(){var x=this.a
x.f=this.b
x.d="artigo"},
$S:0}
C.ccp.prototype={
$0(){var x,w,v=this.a,u=B.b.q(v.w.a.a)
if(u.length===0){this.b.a_(y.q).f.aJ(D.dQ5)
return}x=B.b.q(v.r.a.a)
if(x.length===0)x="geral"
v=v.f.r
w=Date.now()
A.ad(this.b,!1).aH(new C.CT("",v,x,u,new A.aL(w,0,!1),""))},
$S:0};(function installTearOffs(){var x=a._instance_0u
x(C.alL.prototype,"gbCF","Il",0)})();(function inheritance(){var x=a.inheritMany
x(A.Q,[C.CT,C.bfh])
x(A.X,[C.K_,C.Sx])
x(A.a7,[C.alL,C.aLd])
x(A.ck,[C.cF8,C.cF9,C.cFb,C.cFc,C.cFd,C.cFa,C.cFh,C.cFg,C.cFk,C.cFj,C.ccl,C.ccj,C.ccm,C.ccn,C.cci,C.cco,C.cch,C.ccp])
x(A.c0,[C.cFe,C.cF7,C.cFf,C.cFi,C.cFl,C.cck])})()
A.bE(b.typeUniverse,JSON.parse('{"Sx":{"X":[],"m":[]},"K_":{"X":[],"m":[]},"alL":{"a7":["K_"]},"aLd":{"a7":["Sx"]}}'))
var y=(function rtii(){var x=A.K
return{I:x("CT"),Z:x("q<CT>"),p:x("q<m>"),c:x("L<CT>"),f:x("V<@,@>"),w:x("d5"),N:x("c"),O:x("z<c>"),q:x("ff"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aIU=new A.u(B.L,null,null,P.i1,null,null,B.k)
D.aQN=new A.hJ(null,null,null,null,null,B.ai,null,null,null,null)
D.aPy=new A.cU(B.w,null,null,D.aQN,null)
D.b6n=new A.O(8,8,8,0)
D.e9m=new A.E("Nova anota\xe7\xe3o",null,B.hf,B.I,null,null,null,null,null,null,null)
D.b7o=new A.aO(1,B.P,D.e9m,null)
D.bov=new A.ag(62260,"MaterialIcons",!1)
D.bqF=new A.a4(D.bov,null,null,null,null,null)
D.a3O=new A.a4(I.p1,20,B.ai,null,null,null)
D.byz=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Ex: 121 (Deixe vazio para anotar sobre a lei toda)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.byH=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Filtrar anota\xe7\xf5es",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,W.v6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.bz5=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Escreva sua anota\xe7\xe3o ou resumo...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.ac4=x([],y.Z)
D.dxT=new A.Y("lei-especial","Outras Leis")
D.cQH=x([F.arj,F.arf,F.ark,D.dxT],A.K("q<+(c,c)>"))
D.dfU=new A.B(G.jK,L.jl,null)
D.egZ=new A.E("Entre na sua conta para salvar a anota\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.dPy=new A.ef(D.egZ,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.emr=new A.E("Anota\xe7\xe3o salva!",null,null,null,null,null,null,null,null,null,null)
D.dQ3=new A.ef(D.emr,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.ejz=new A.E("Digite sua anota\xe7\xe3o",null,null,null,null,null,null,null,null,null,null)
D.dQ5=new A.ef(D.ejz,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.e4E=new A.t(!0,B.a5,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Ii=new A.t(!0,B.a5,null,null,null,null,14,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebo=new A.E("Selecione a lei",null,D.Ii,null,null,null,null,null,null,null,null)
D.ef8=new A.E("Toque no \xedcone de anota\xe7\xe3o em qualquer artigo para come\xe7ar.",null,H.bh,B.I,null,null,null,null,null,null,null)
D.egW=new A.E("Nenhuma anota\xe7\xe3o ainda.",null,B.cd,null,null,null,null,null,null,null,null)
D.ehO=new A.E("Artigo (Opcional)",null,D.Ii,null,null,null,null,null,null,null,null)
D.ekd=new A.E("Escolha a categoria",null,D.Ii,null,null,null,null,null,null,null,null)
D.ekv=new A.E("Anota\xe7\xe3o exclu\xedda.",null,null,null,null,null,null,null,null,null,null)
D.ekU=new A.E("Sua anota\xe7\xe3o",null,D.Ii,null,null,null,null,null,null,null,null)
D.ems=new A.E("Minhas anota\xe7\xf5es",null,V.k0,null,null,null,null,null,null,null,null)
D.fj4=new C.Sx(null)})()};
(a=>{a["pR6fhCxQ96dAfu0ibEu4SVBtDyE="]=a.current})($__dart_deferred_initializers__);