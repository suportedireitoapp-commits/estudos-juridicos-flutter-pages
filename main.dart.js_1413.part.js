((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,K,L,E,M,N,O,P,C={
ewj(){return new C.K_(null)},
CT:function CT(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bfn:function bfn(){},
K_:function K_(d){this.a=d},
alO:function alO(d){var _=this
_.d=$
_.e=d
_.f=!0
_.r=""
_.c=_.a=null},
cFi:function cFi(d,e){this.a=d
this.b=e},
cFj:function cFj(d){this.a=d},
cFo:function cFo(d,e){this.a=d
this.b=e},
cFh:function cFh(d){this.a=d},
cFl:function cFl(d,e){this.a=d
this.b=e},
cFm:function cFm(d,e,f){this.a=d
this.b=e
this.c=f},
cFn:function cFn(d,e,f){this.a=d
this.b=e
this.c=f},
cFk:function cFk(d,e,f){this.a=d
this.b=e
this.c=f},
cFp:function cFp(){},
cFr:function cFr(d){this.a=d},
cFs:function cFs(d){this.a=d},
cFq:function cFq(d,e){this.a=d
this.b=e},
cFv:function cFv(d,e){this.a=d
this.b=e},
cFu:function cFu(d,e){this.a=d
this.b=e},
cFt:function cFt(d,e){this.a=d
this.b=e},
Sy:function Sy(d){this.a=d},
aLg:function aLg(d,e){var _=this
_.d="categoria"
_.e=""
_.f=null
_.r=d
_.w=e
_.c=_.a=null},
ccu:function ccu(d){this.a=d},
ccv:function ccv(d){this.a=d},
cct:function cct(d){this.a=d},
ccw:function ccw(d){this.a=d},
ccx:function ccx(d,e){this.a=d
this.b=e},
ccs:function ccs(d,e){this.a=d
this.b=e},
ccy:function ccy(d,e){this.a=d
this.b=e},
ccr:function ccr(d,e){this.a=d
this.b=e},
ccz:function ccz(d,e){this.a=d
this.b=e}},D,F,Q,R,S,G,T,U,V,W,H,X,Y,Z,I
J=c[1]
A=c[0]
B=c[2]
K=c[200]
L=c[83]
E=c[315]
M=c[287]
N=c[320]
O=c[134]
P=c[317]
C=a.updateHolder(c[64],C)
D=c[314]
F=c[327]
Q=c[325]
R=c[246]
S=c[322]
G=c[257]
T=c[321]
U=c[319]
V=c[323]
W=c[328]
H=c[260]
X=c[326]
Y=c[316]
Z=c[324]
I=c[318]
C.CT.prototype={}
C.bfn.prototype={
gavz(){var x=$.b_().b
x===$&&A.f()
x=x.gaM().e.a
x=x==null?null:x.r
x=x==null?null:x.a
return x},
a8k(){var x=0,w=A.l(y.c),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$a8k=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:h=u.gavz()
if(h==null){v=D.ac6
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
if(i==null)i=new A.aK(Date.now(),0,!1)
n=n.h(0,"artigo_id")
t.push(new C.CT(m,l,k,j,i,A.n(n==null?"":n)))}v=t
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a8k,w)},
TH(d){return this.bZC(d)},
bZC(d){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p
var $async$TH=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:p=v.gavz()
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
return A.b(u.ev(0,t),$async$TH)
case 2:return A.j(null,w)}})
return A.k($async$TH,w)},
qU(d){return this.c0g(d)},
c0g(d){var x=0,w=A.l(y.H),v
var $async$qU=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:v=$.b_().b
v===$&&A.f()
x=2
return A.b(v.a0("artigos_anotacoes").hj(0).a9("id",d.a),$async$qU)
case 2:return A.j(null,w)}})
return A.k($async$qU,w)}}
C.K_.prototype={
K(){return new C.alO(D.ac6)}}
C.alO.prototype={
gYU(){var x=this.d
if(x===$){this.a.toString
x=this.d=new C.bfn()}return x},
a2(){this.a7()
this.a.toString
this.Nz()},
Nz(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$Nz=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(t.gYU().a8k(),$async$Nz)
case 6:s=e
if(t.c!=null)t.l(new C.cFi(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
if(t.c!=null)t.l(new C.cFj(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Nz,w)},
ah8(d){var x,w,v,u
for(x=$.lu(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.r===d)return u}return null},
gbc_(){var x,w=this,v=A.f3(w.r)
if(v.length===0)return w.e
x=J.bG(w.e,new C.cFo(w,v))
x=A.G(x,x.$ti.i("J.E"))
return x},
YT(d){return this.b8a(d)},
b8a(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o
var $async$YT=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:o=u.ah8(d.b)
if(o==null){x=1
break}x=3
return A.b(A.a8Q(o),$async$YT)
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
p=A.bl(new C.cFh(o),null,y.z)
A.ad(s,!1).ai(p)
x=1
break}s=u.c
s.toString
K.TW(s,o,q,t)
case 1:return A.j(v,w)}})
return A.k($async$YT,w)},
NA(d){return this.boE(d)},
boE(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$NA=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=J.b09(s.e,d)
s.l(new C.cFl(s,d))
u=4
x=7
return A.b(s.gYU().qU(d),$async$NA)
case 7:u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c!=null){s.l(new C.cFm(s,p,d))
s.c.a_(y.q).f.aJ(E.atO)}x=1
break
x=6
break
case 3:x=2
break
case 6:q=s.c
if(q==null){x=1
break}q.a_(y.q).f.aJ(A.cI(L.e45("Desfazer",new C.cFn(s,d,p)),null,null,null,null,B.v,null,D.ekw,null,B.a9,null,null,null,null,null,null,null,null,null,null))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$NA,w)},
Il(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Il=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.b(A.dl(B.J,null,new C.cFp(),null,p,!0,!0,!0,null,null,null,!1,!1,y.I),$async$Il)
case 3:r=e
if(r==null){x=1
break}u=5
x=8
return A.b(s.gYU().TH(r),$async$Il)
case 8:x=9
return A.b(s.Nz(),$async$Il)
case 9:p=s.c
if(p!=null)p.a_(y.q).f.aJ(D.dQ5)
u=2
x=7
break
case 5:u=4
o=t.pop()
p=s.c
if(p!=null)p.a_(y.q).f.aJ(D.dPA)
x=7
break
case 4:x=2
break
case 7:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Il,w)},
A(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=A.ab(a6,B.T,y.w).w.a.a>=1024,a4=a1.gbc_(),a5=A.H(y.N,y.c)
for(x=J.cU(a4),w=x.gS(a4),v=y.Z;w.t();){u=w.gC(w)
t=u.b
s=a5.h(0,t)
if(s==null){s=A.a([],v)
a5.m(0,t,s)
t=s}else t=s
J.be(t,u)}w=a3?a2:64
v=a3?a2:A.fc(a2,new C.cFr(a6))
u=A.r(a2,D.a3R,B.h,a2,a2,new A.u(B.ai.j(0.15),a2,a2,a2,a2,a2,B.ae),a2,40,a2,a2,a2,a2,a2,40)
t=J.aq(a1.e)
s=J.aq(a1.e)===1?"item":"itens"
r=y.p
s=A.f_(a2,a2,a2,a2,a2,a2,a2,v,w,a2,A.M(A.a([u,B.U,A.x(A.a([D.emt,A.d(""+t+" "+s,a2,a2,a2,a2,a2,H.bh,a2,a2,a2)],r),B.n,a2,B.d,B.e,0,B.i)],r),B.j,a2,B.d,B.e,0,a2,a2),a2)
t=O.dQt(B.ai,Y.Ew,B.f,a1.gbCI(),"Nova anota\xe7\xe3o")
w=a3?1024:672
if(a1.f)x=D.aPw
else{v=a3?24:16
u=a3?24:16
q=A.a([A.cT(a2,B.t,!1,a2,!0,B.v,a2,A.cW(),a2,a2,a2,a2,a2,a2,2,D.byF,B.H,!0,a2,a2,!0,a2,!1,a2,B.aH,a2,a2,a2,a2,a2,a2,a2,a2,a2,1,a2,a2,!1,"\u2022",a2,new C.cFs(a1),a2,a2,a2,!1,a2,a2,!1,a2,!0,a2,B.ak,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,!0,B.ag,a2,B.aQ,a2,a2,a2,a2),B.K],r)
if(x.gad(a4))q.push(new A.B(P.a_t,A.x(A.a([A.al(I.p1,B.a5.j(0.4),a2,a2,a2,48),B.z,D.egX,B.aa,D.ef9],r),B.j,a2,B.d,B.e,0,B.i),a2))
for(x=new A.bt(a5,a5.$ti.i("bt<1,2>")).gS(0),p=y.O;x.t();){o=x.d
n=o.a
m=a1.ah8(n)
m=m==null?a2:m.a
n=m==null?n:m
m=o.b
l=J.P(m)
n=A.a([new A.B(U.jL,A.d(n.toUpperCase()+" \xb7 "+l.gD(m),a2,a2,a2,a2,a2,N.IP,a2,a2,a2),a2)],r)
for(m=l.gS(m);m.t();){l=m.gC(m)
k=l.a
if(k.length===0)k=l.b+"-"+l.c+"-"+l.d
j=new A.ap(16,16)
j=A.r(B.aB,E.a3_,B.h,a2,a2,new A.u(B.o,a2,a2,new A.ay(j,j,j,j),a2,a2,B.k),a2,a2,a2,a2,E.a_f,a2,a2,a2)
i=new A.ap(16,16)
h=new A.ap(12,12)
h=A.r(a2,D.a3R,B.h,a2,a2,new A.u(B.ai.j(0.15),a2,a2,new A.ay(h,h,h,h),a2,a2,B.k),a2,44,a2,a2,a2,a2,a2,44)
g=l.c
g=A.a([A.d(g==="geral"?"Anota\xe7\xe3o geral":"Art. "+g,a2,a2,a2,a2,a2,B.c5,a2,a2,a2)],r)
f=l.d
if(f.length!==0)g.push(new A.B(T.m7,A.d(f,a2,3,B.y,a2,a2,D.e4G,a2,a2,a2),a2))
f=l.e
e=B.b.aN(B.m.n(A.d9(f)),2,"0")
d=B.b.aN(B.m.n(A.cB(f)),2,"0")
a0=B.a5.j(0.7)
g.push(new A.B(G.jK,A.d(e+"/"+d+"/"+A.cH(f),a2,a2,a2,a2,a2,new A.t(!0,a0,a2,a2,a2,a2,10,a2,a2,0.8,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2),a2))
n.push(new A.B(B.bP,A.dQ1(j,B.ck,new A.xp(a2,a2,B.W,A.aA(!1,new A.ay(i,i,i,i),!0,new A.B(B.bd,new A.aU(B.F,B.d,B.e,B.n,a2,B.i,a2,0,A.a([h,B.U,new A.aO(1,B.P,A.x(g,B.n,a2,B.d,B.e,0,B.i),a2),A.b5(a2,a2,a2,a2,E.a3A,a2,a2,new C.cFt(a1,l),a2,a2,a2,"Apagar anota\xe7\xe3o",a2),D.dfW],r),a2),a2),a2,!0,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,new C.cFu(a1,l),a2,a2,a2,a2,a2,a2,a2),a2),B.CV,new A.z(k,p),new C.cFv(a1,l),B.cM),a2))}n.push(B.K)
B.c.v(q,n)}x=A.bn(!0,a2,q,a2,a2,new A.O(v,16,u,112),a2,a2,B.B,!1)}return A.by(s,a2,A.aR(new A.b4(new A.az(0,w,0,1/0),x,a2),a2,a2,a2),a2,t,a2)}}
C.Sy.prototype={
K(){var x=$.aD()
return new C.aLg(new A.ci(B.aS,x),new A.ci(B.aS,x))}}
C.aLg.prototype={
p(){var x=this.r,w=$.aD()
x.a1$=w
x.Y$=0
x=this.w
x.a1$=w
x.Y$=0
this.a5()},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=$.lu(),m=A.a3(n).i("S<1>"),l=A.G(new A.S(n,new C.ccu(p),m),m.i("J.E"))
n=y.w
m=A.ab(d,B.T,n).w
x=y.p
w=A.a([],x)
if(p.d!=="categoria")w.push(new A.dL(new C.ccv(p),"Voltar",o))
else w.push(S.nS)
w.push(D.b7n)
w.push(A.b5(o,o,o,o,B.hP,o,o,new C.ccw(d),o,o,o,"Fechar",o))
w=A.M(w,B.j,o,B.d,B.e,0,o,o)
n=A.ab(d,B.fo,n).w
v=A.a([],x)
u=p.d
if(u==="categoria"){u=A.a([D.eke,B.z],x)
for(t=0;t<4;++t){s={}
r=D.cQE[t]
s.a=null
s.a=r.a
u.push(new A.B(B.ce,new A.xp(o,o,B.W,A.hZ(!1,o,o,o,!0,o,o,o,!0,o,o,o,o,o,o,o,new C.ccx(s,p),!1,o,o,o,o,o,o,o,A.d(r.b,o,o,o,o,o,o,o,o,o),o,o),o),o))}B.c.v(v,u)}else if(u==="lei"){u=A.a([D.ebp,B.z],x)
for(s=l.length,t=0;t<l.length;l.length===s||(0,A.I)(l),++t){q=l[t]
r=A.d(q.e,o,o,o,o,o,B.c5,o,o,o)
u.push(new A.B(B.ce,new A.xp(o,o,B.W,A.hZ(!1,o,o,o,!0,o,o,o,!0,o,o,o,o,o,o,o,new C.ccy(p,q),!1,o,o,o,o,o,A.d(q.a,o,o,o,o,o,V.t8,o,o,o),o,r,o,o),o),o))}B.c.v(v,u)}else B.c.v(v,A.a([D.ehP,B.ah,A.cT(o,B.t,!1,o,!0,B.v,o,A.cW(),p.r,o,o,o,o,o,2,D.byx,B.H,!0,o,o,!0,o,!1,o,B.aH,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ak,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.ag,o,B.aQ,o,o,o,o),B.K,D.ekV,B.ah,A.cT(o,B.t,!1,o,!0,B.v,o,A.cW(),p.w,o,o,o,o,o,2,D.bz3,B.H,!0,o,o,!0,o,!1,o,B.aH,o,o,o,o,o,o,o,o,o,8,5,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.ak,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.ag,o,B.aQ,o,o,o,o),B.K,R.d_(D.bqD,o,Z.axg,new C.ccz(p,d),o)],x))
return A.r(o,A.ch(!0,A.x(A.a([new A.B(D.b6m,w,o),new A.bU(1,B.am,A.bn(!0,o,v,o,o,new A.O(16,8,16,n.f.d+24),o,o,B.B,!1),o)],x),B.j,o,B.d,B.E,0,B.i),B.W,!1),B.h,o,new A.az(0,1/0,0,m.a.b*0.92),D.aIS,o,o,o,o,o,o,o,o)}}
var z=a.updateTypes(["a9<~>()","C(CT)","Sy(D)"])
C.cFi.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.cFj.prototype={
$0(){return this.a.f=!1},
$S:0}
C.cFo.prototype={
$1(d){var x=d.b,w=this.a.ah8(x),v=w==null,u=v?null:w.a
x=u==null?x:u
v=v?null:w.e
if(v==null)v=""
return B.b.k(A.f3(x+" "+v+" "+d.c+" "+d.d),this.b)},
$S:z+1}
C.cFh.prototype={
$1(d){return new A.pQ(this.a,null,null)},
$S:112}
C.cFl.prototype={
$0(){var x=this.a,w=A.G(x.e,y.I)
B.c.H(w,this.b)
return x.e=w},
$S:0}
C.cFm.prototype={
$0(){var x=this.a,w=A.G(x.e,y.I),v=w
v=v
J.Un(v,this.b,this.c)
return x.e=v},
$S:0}
C.cFn.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.a
t=v.b
x=2
return A.b(u.gYU().TH(t),$async$$0)
case 2:if(u.c!=null)u.l(new C.cFk(u,v.c,t))
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cFk.prototype={
$0(){var x=this.a,w=A.G(x.e,y.I)
B.c.ec(w,B.m.U(this.b,0,J.aq(x.e)),this.c)
return x.e=w},
$S:0}
C.cFp.prototype={
$1(d){return D.fj8},
$S:z+2}
C.cFr.prototype={
$0(){return A.dq(this.a)},
$S:0}
C.cFs.prototype={
$1(d){var x=this.a
return x.l(new C.cFq(x,d))},
$S:3}
C.cFq.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cFv.prototype={
$1(d){return this.a.NA(this.b)},
$S:306}
C.cFu.prototype={
$0(){return this.a.YT(this.b)},
$S:0}
C.cFt.prototype={
$0(){return this.a.NA(this.b)},
$S:0}
C.ccu.prototype={
$1(d){return d.f===this.a.e},
$S:51}
C.ccv.prototype={
$0(){var x=this.a
return x.l(new C.cct(x))},
$S:0}
C.cct.prototype={
$0(){var x=this.a
return x.d=x.d==="artigo"?"lei":"categoria"},
$S:0}
C.ccw.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.ccx.prototype={
$0(){var x=this.b
return x.l(new C.ccs(this.a,x))},
$S:0}
C.ccs.prototype={
$0(){var x=this.b
x.e=this.a.a
x.d="lei"},
$S:0}
C.ccy.prototype={
$0(){var x=this.a
return x.l(new C.ccr(x,this.b))},
$S:0}
C.ccr.prototype={
$0(){var x=this.a
x.f=this.b
x.d="artigo"},
$S:0}
C.ccz.prototype={
$0(){var x,w,v=this.a,u=B.b.q(v.w.a.a)
if(u.length===0){this.b.a_(y.q).f.aJ(D.dQ7)
return}x=B.b.q(v.r.a.a)
if(x.length===0)x="geral"
v=v.f.r
w=Date.now()
A.ad(this.b,!1).aH(new C.CT("",v,x,u,new A.aK(w,0,!1),""))},
$S:0};(function installTearOffs(){var x=a._instance_0u
x(C.alO.prototype,"gbCI","Il",0)})();(function inheritance(){var x=a.inheritMany
x(A.Q,[C.CT,C.bfn])
x(A.X,[C.K_,C.Sy])
x(A.a7,[C.alO,C.aLg])
x(A.ck,[C.cFi,C.cFj,C.cFl,C.cFm,C.cFn,C.cFk,C.cFr,C.cFq,C.cFu,C.cFt,C.ccv,C.cct,C.ccw,C.ccx,C.ccs,C.ccy,C.ccr,C.ccz])
x(A.c0,[C.cFo,C.cFh,C.cFp,C.cFs,C.cFv,C.ccu])})()
A.bF(b.typeUniverse,JSON.parse('{"Sy":{"X":[],"m":[]},"K_":{"X":[],"m":[]},"alO":{"a7":["K_"]},"aLg":{"a7":["Sy"]}}'))
var y=(function rtii(){var x=A.K
return{I:x("CT"),Z:x("q<CT>"),p:x("q<m>"),c:x("L<CT>"),f:x("U<@,@>"),w:x("d5"),N:x("c"),O:x("z<c>"),q:x("ff"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aIS=new A.u(B.L,null,null,Q.i1,null,null,B.k)
D.aQL=new A.hJ(null,null,null,null,null,B.ai,null,null,null,null)
D.aPw=new A.cV(B.w,null,null,D.aQL,null)
D.b6m=new A.O(8,8,8,0)
D.e9o=new A.E("Nova anota\xe7\xe3o",null,B.hf,B.I,null,null,null,null,null,null,null)
D.b7n=new A.aO(1,B.P,D.e9o,null)
D.bou=new A.ag(62260,"MaterialIcons",!1)
D.bqD=new A.a4(D.bou,null,null,null,null,null)
D.a3R=new A.a4(I.p1,20,B.ai,null,null,null)
D.byx=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Ex: 121 (Deixe vazio para anotar sobre a lei toda)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.byF=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Filtrar anota\xe7\xf5es",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,X.v6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.bz3=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Escreva sua anota\xe7\xe3o ou resumo...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.ac6=x([],y.Z)
D.dxV=new A.Y("lei-especial","Outras Leis")
D.cQE=x([F.arj,F.arf,F.ark,D.dxV],A.K("q<+(c,c)>"))
D.dfW=new A.B(G.jK,M.jl,null)
D.eh_=new A.E("Entre na sua conta para salvar a anota\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.dPA=new A.ef(D.eh_,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.ems=new A.E("Anota\xe7\xe3o salva!",null,null,null,null,null,null,null,null,null,null)
D.dQ5=new A.ef(D.ems,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.ejA=new A.E("Digite sua anota\xe7\xe3o",null,null,null,null,null,null,null,null,null,null)
D.dQ7=new A.ef(D.ejA,null,null,null,null,null,null,null,null,null,null,null,null,B.a9,!1,null,null,null,B.v,null)
D.e4G=new A.t(!0,B.a5,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Im=new A.t(!0,B.a5,null,null,null,null,14,B.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebp=new A.E("Selecione a lei",null,D.Im,null,null,null,null,null,null,null,null)
D.ef9=new A.E("Toque no \xedcone de anota\xe7\xe3o em qualquer artigo para come\xe7ar.",null,H.bh,B.I,null,null,null,null,null,null,null)
D.egX=new A.E("Nenhuma anota\xe7\xe3o ainda.",null,B.cd,null,null,null,null,null,null,null,null)
D.ehP=new A.E("Artigo (Opcional)",null,D.Im,null,null,null,null,null,null,null,null)
D.eke=new A.E("Escolha a categoria",null,D.Im,null,null,null,null,null,null,null,null)
D.ekw=new A.E("Anota\xe7\xe3o exclu\xedda.",null,null,null,null,null,null,null,null,null,null)
D.ekV=new A.E("Sua anota\xe7\xe3o",null,D.Im,null,null,null,null,null,null,null,null)
D.emt=new A.E("Minhas anota\xe7\xf5es",null,W.k0,null,null,null,null,null,null,null,null)
D.fj8=new C.Sy(null)})()};
(a=>{a["OL5R0pf0hdytxeTg6oz50bDQorw="]=a.current})($__dart_deferred_initializers__);