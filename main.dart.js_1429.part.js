((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,L,M,N,O,P,Q,G,H,R,S,E,T,U,C={
efH(){return new C.Iy(null)},
BL:function BL(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bbz:function bbz(){},
Iy:function Iy(d){this.a=d},
ajW:function ajW(d){var _=this
_.d=$
_.e=d
_.f=!0
_.r=""
_.c=_.a=null},
cy4:function cy4(d,e){this.a=d
this.b=e},
cy5:function cy5(d){this.a=d},
cya:function cya(d,e){this.a=d
this.b=e},
cy3:function cy3(d){this.a=d},
cy7:function cy7(d,e){this.a=d
this.b=e},
cy8:function cy8(d,e,f){this.a=d
this.b=e
this.c=f},
cy9:function cy9(d,e,f){this.a=d
this.b=e
this.c=f},
cy6:function cy6(d,e,f){this.a=d
this.b=e
this.c=f},
cyb:function cyb(){},
cyd:function cyd(d){this.a=d},
cye:function cye(d){this.a=d},
cyc:function cyc(d,e){this.a=d
this.b=e},
cyh:function cyh(d,e){this.a=d
this.b=e},
cyg:function cyg(d,e){this.a=d
this.b=e},
cyf:function cyf(d,e){this.a=d
this.b=e},
R8:function R8(d){this.a=d},
aIF:function aIF(d,e){var _=this
_.d="categoria"
_.e=""
_.f=null
_.r=d
_.w=e
_.c=_.a=null},
c6W:function c6W(d){this.a=d},
c6X:function c6X(d){this.a=d},
c6V:function c6V(d){this.a=d},
c6Y:function c6Y(d){this.a=d},
c6Z:function c6Z(d,e){this.a=d
this.b=e},
c6U:function c6U(d,e){this.a=d
this.b=e},
c7_:function c7_(d,e){this.a=d
this.b=e},
c6T:function c6T(d,e){this.a=d
this.b=e},
c70:function c70(d,e){this.a=d
this.b=e}},D,F,V,W,X,Y,Z,I,A_,A0,K
J=c[1]
A=c[0]
B=c[2]
L=c[240]
M=c[327]
N=c[317]
O=c[318]
P=c[328]
Q=c[330]
G=c[184]
H=c[320]
R=c[288]
S=c[82]
E=c[316]
T=c[130]
U=c[319]
C=a.updateHolder(c[58],C)
D=c[315]
F=c[329]
V=c[325]
W=c[322]
X=c[326]
Y=c[323]
Z=c[242]
I=c[256]
A_=c[321]
A0=c[324]
K=c[259]
C.BL.prototype={}
C.bbz.prototype={
gatD(){var x=$.bb().b
x===$&&A.f()
x=x.gaL().e.a
x=x==null?null:x.r
x=x==null?null:x.a
return x},
a6E(){var x=0,w=A.l(y.c),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h
var $async$a6E=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:h=u.gatD()
if(h==null){v=D.aaG
x=1
break}t=$.bb().b
t===$&&A.f()
x=3
return A.b(t.a1("artigos_anotacoes").aI(0,"id, tabela_codigo, numero_artigo, artigo_id, anotacao, updated_at").ac("user_id",h).cf(0,"updated_at",!1),$async$a6E)
case 3:s=e
t=A.a([],y.Z)
for(r=J.aj(s),q=y.f,p=y.N,o=y.z;r.q();){n=A.c5(q.a(r.gC(r)),p,o)
m=n.h(0,"id")
m=A.n(m==null?"":m)
l=n.h(0,"tabela_codigo")
l=A.n(l==null?"":l)
k=n.h(0,"numero_artigo")
k=A.n(k==null?"":k)
j=n.h(0,"anotacao")
j=A.n(j==null?"":j)
i=n.h(0,"updated_at")
i=A.eX(A.n(i==null?"":i))
if(i==null)i=new A.aQ(Date.now(),0,!1)
n=n.h(0,"artigo_id")
t.push(new C.BL(m,l,k,j,i,A.n(n==null?"":n)))}v=t
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a6E,w)},
Su(d){return this.bUz(d)},
bUz(d){var x=0,w=A.l(y.H),v=this,u,t,s,r,q,p
var $async$Su=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:p=v.gatD()
if(p==null)throw A.y(A.aT("sem-login"))
u=$.bb().b
u===$&&A.f()
u=u.a1("artigos_anotacoes")
t=A.I(y.N,y.z)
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
return A.b(u.ez(0,t),$async$Su)
case 2:return A.j(null,w)}})
return A.k($async$Su,w)},
qV(d){return this.bWc(d)},
bWc(d){var x=0,w=A.l(y.H),v
var $async$qV=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:v=$.bb().b
v===$&&A.f()
x=2
return A.b(v.a1("artigos_anotacoes").he(0).ac("id",d.a),$async$qV)
case 2:return A.j(null,w)}})
return A.k($async$qV,w)}}
C.Iy.prototype={
M(){return new C.ajW(D.aaG)}}
C.ajW.prototype={
gXB(){var x=this.d
if(x===$){this.a.toString
x=this.d=new C.bbz()}return x},
a0(){this.a6()
this.a.toString
this.MG()},
MG(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$MG=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(t.gXB().a6E(),$async$MG)
case 6:s=e
if(t.c!=null)t.l(new C.cy4(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
if(t.c!=null)t.l(new C.cy5(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$MG,w)},
afk(d){var x,w,v,u
for(x=$.l7(),w=x.length,v=0;v<w;++v){u=x[v]
if(u.r===d)return u}return null},
gb92(){var x,w=this,v=A.eT(w.r)
if(v.length===0)return w.e
x=J.cm(w.e,new C.cya(w,v))
x=A.G(x,x.$ti.i("M.E"))
return x},
XA(d){return this.b5A(d)},
b5A(d){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o
var $async$XA=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:o=u.afk(d.b)
if(o==null){x=1
break}x=3
return A.b(G.bh0(o),$async$XA)
case 3:t=f
if(u.c==null){x=1
break}s=A.eT(d.c)
s=A.aa(s,"\xba","")
r=A.aa(s,".","")
s=J.aj(t)
for(;;){if(!s.q()){q=null
break}q=s.gC(s)
p=q.a
p=A.eT(A.aa(p,"Art.",""))
p=A.aa(p,"\xba","")
if(B.b.u(A.aa(p,".",""))===B.b.u(r))break}if(q==null){s=u.c
s.toString
p=A.bs(new C.cy3(o),null,y.z)
A.ai(s,!1).aq(p)
x=1
break}s=u.c
s.toString
G.Sl(s,o,q,t)
case 1:return A.j(v,w)}})
return A.k($async$XA,w)},
MH(d){return this.bkQ(d)},
bkQ(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$MH=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:p=J.dzo(s.e,d)
s.l(new C.cy7(s,d))
u=4
x=7
return A.b(s.gXB().qV(d),$async$MH)
case 7:u=2
x=6
break
case 4:u=3
o=t.pop()
if(s.c!=null){s.l(new C.cy8(s,p,d))
s.c.X(y.q).f.ap(E.arX)}x=1
break
x=6
break
case 3:x=2
break
case 6:q=s.c
if(q==null){x=1
break}q.X(y.q).f.ap(A.c6(S.dPc("Desfazer",new C.cy9(s,d,p)),null,null,null,null,B.r,null,D.ega,null,B.a3,null,null,null,null,null,null,null,null,null,null))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$MH,w)},
Hr(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o
var $async$Hr=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:p=s.c
p.toString
x=3
return A.b(A.d6(B.H,null,new C.cyb(),null,p,!0,!0,!0,null,null,!1,!1,y.I),$async$Hr)
case 3:r=e
if(r==null){x=1
break}u=5
x=8
return A.b(s.gXB().Su(r),$async$Hr)
case 8:x=9
return A.b(s.MG(),$async$Hr)
case 9:p=s.c
if(p!=null)p.X(y.q).f.ap(D.dKO)
u=2
x=7
break
case 5:u=4
o=t.pop()
p=s.c
if(p!=null)p.X(y.q).f.ap(D.dKj)
x=7
break
case 4:x=2
break
case 7:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Hr,w)},
A(a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3=A.af(a6,B.Z,y.w).w.a.a>=1024,a4=a1.gb92(),a5=A.I(y.N,y.c)
for(x=J.cT(a4),w=x.gR(a4),v=y.Z;w.q();){u=w.gC(w)
t=u.b
s=a5.h(0,t)
if(s==null){s=A.a([],v)
a5.m(0,t,s)
t=s}else t=s
J.bc(t,u)}w=a3?a2:A.aW(a2,a2,a2,a2,N.oS,a2,a2,new C.cyd(a6),a2,a2,a2,a2,a2)
v=A.q(a2,D.a2z,B.h,a2,a2,new A.u(B.an.j(0.15),a2,a2,a2,a2,a2,B.ad),a2,40,a2,a2,a2,a2,a2,40)
u=J.at(a1.e)
t=J.at(a1.e)===1?"item":"itens"
s=y.p
t=L.fJ(a2,a2,a2,a2,a2,a2,a2,w,a2,a2,A.K(A.a([v,B.S,A.w(A.a([D.e59,A.d(""+u+" "+t,a2,a2,a2,a2,a2,K.bu,a2,a2,a2)],s),B.n,a2,B.d,B.e,0,B.i)],s),B.j,a2,B.d,B.e,0,a2,a2),a2)
u=T.dB6(B.an,O.Du,B.f,a1.gbyy(),"Nova anota\xe7\xe3o")
w=a3?1024:672
if(a1.f)x=D.aNN
else{v=a3?24:16
r=a3?24:16
q=A.a([A.cU(a2,B.u,!1,a2,!0,B.r,a2,A.cX(),a2,a2,a2,a2,a2,a2,2,D.bw7,B.E,!0,a2,a2,!0,a2,!1,a2,B.aL,a2,a2,a2,a2,a2,a2,a2,a2,a2,1,a2,a2,!1,"\u2022",a2,new C.cye(a1),a2,a2,a2,!1,a2,a2,!1,a2,!0,a2,B.aq,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,!0,B.ah,a2,B.aU,a2,a2,a2,a2),B.L],s)
if(x.gae(a4))q.push(new A.B(U.Zf,A.w(A.a([A.al(H.oN,B.a8.j(0.4),a2,a2,a2,48),B.y,D.ecz,B.af,D.eaY],s),B.j,a2,B.d,B.e,0,B.i),a2))
for(x=new A.bz(a5,a5.$ti.i("bz<1,2>")).gR(0),p=y.O;x.q();){o=x.d
n=o.a
m=a1.afk(n)
m=m==null?a2:m.a
n=m==null?n:m
m=o.b
l=J.R(m)
n=A.a([new A.B(B.iL,A.d(n.toUpperCase()+" \xb7 "+l.gD(m),a2,a2,a2,a2,a2,E.aub,a2,a2,a2),a2)],s)
for(m=l.gR(m);m.q();){l=m.gC(m)
k=l.a
if(k.length===0)k=l.b+"-"+l.c+"-"+l.d
j=new A.ao(16,16)
j=A.q(B.aP,E.a1K,B.h,a2,a2,new A.u(B.o,a2,a2,new A.az(j,j,j,j),a2,a2,B.k),a2,a2,a2,a2,E.Z3,a2,a2,a2)
i=new A.ao(16,16)
h=new A.ao(12,12)
h=A.q(a2,D.a2z,B.h,a2,a2,new A.u(B.an.j(0.15),a2,a2,new A.az(h,h,h,h),a2,a2,B.k),a2,44,a2,a2,a2,a2,a2,44)
g=l.c
g=A.a([A.d(g==="geral"?"Anota\xe7\xe3o geral":"Art. "+g,a2,a2,a2,a2,a2,B.dr,a2,a2,a2)],s)
f=l.d
if(f.length!==0)g.push(new A.B(A_.kN,A.d(f,a2,3,B.v,a2,a2,D.e0o,a2,a2,a2),a2))
f=l.e
e=B.b.aR(B.m.n(A.ea(f)),2,"0")
d=B.b.aR(B.m.n(A.da(f)),2,"0")
a0=B.a8.j(0.7)
g.push(new A.B(I.jr,A.d(e+"/"+d+"/"+A.dd(f),a2,a2,a2,a2,a2,new A.o(!0,a0,a2,a2,a2,a2,10,a2,a2,0.8,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2),a2,a2,a2),a2))
n.push(new A.B(B.bY,A.dAC(j,B.bM,new A.wK(a2,a2,B.W,A.au(!1,new A.az(i,i,i,i),!0,new A.B(B.bc,new A.aV(B.G,B.d,B.e,B.n,a2,B.i,a2,0,A.a([h,B.S,new A.aN(1,B.P,A.w(g,B.n,a2,B.d,B.e,0,B.i),a2),A.aW(a2,a2,a2,a2,E.a2l,a2,a2,new C.cyf(a1,l),a2,a2,a2,"Apagar anota\xe7\xe3o",a2),D.dbN],s),a2),a2),a2,!0,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,a2,new C.cyg(a1,l),a2,a2,a2,a2,a2,a2,a2),a2),B.C0,new A.F(k,p),new C.cyh(a1,l),B.d9),a2))}n.push(B.L)
B.c.v(q,n)}x=A.bv(!0,a2,q,a2,a2,new A.O(v,16,r,112),a2,a2,B.C,!1)}return A.bP(t,a2,A.aZ(new A.bd(new A.aB(0,w,0,1/0),x,a2),a2,a2,a2),a2,u,a2)}}
C.R8.prototype={
M(){var x=$.aF()
return new C.aIF(new A.cR(B.bj,x),new A.cR(B.bj,x))}}
C.aIF.prototype={
p(){var x=this.r,w=$.aF()
x.a5$=w
x.a_$=0
x=this.w
x.a5$=w
x.a_$=0
this.a7()},
A(d){var x,w,v,u,t,s,r,q,p=this,o=null,n=$.l7(),m=A.a0(n).i("Y<1>"),l=A.G(new A.Y(n,new C.c6W(p),m),m.i("M.E"))
n=y.w
m=A.af(d,B.Z,n).w
x=y.p
w=A.a([],x)
if(p.d!=="categoria")w.push(A.aW(o,o,o,o,W.yo,o,o,new C.c6X(p),o,o,o,o,o))
else w.push(Y.mB)
w.push(D.b5R)
w.push(A.aW(o,o,o,o,B.hm,o,o,new C.c6Y(d),o,o,o,o,o))
w=A.K(w,B.j,o,B.d,B.e,0,o,o)
n=A.af(d,o,n).w
v=A.a([],x)
u=p.d
if(u==="categoria"){u=A.a([D.e6q,B.y],x)
for(t=0;t<4;++t){s={}
r=D.cNi[t]
s.a=null
s.a=r.a
u.push(new A.B(B.cI,new A.wK(o,o,B.W,A.hw(!1,o,o,o,!0,o,o,o,!0,o,o,o,o,o,o,o,o,new C.c6Z(s,p),!1,o,o,o,o,o,o,o,A.d(r.b,o,o,o,o,o,o,o,o,o),o,o),o),o))}B.c.v(v,u)}else if(u==="lei"){u=A.a([D.eax,B.y],x)
for(s=l.length,t=0;t<l.length;l.length===s||(0,A.J)(l),++t){q=l[t]
r=A.d(q.e,o,o,o,o,o,B.iy,o,o,o)
u.push(new A.B(B.cI,new A.wK(o,o,B.W,A.hw(!1,o,o,o,!0,o,o,o,!0,o,o,o,o,o,o,o,o,new C.c7_(p,q),!1,o,o,o,o,o,A.d(q.a,o,o,o,o,o,A0.wg,o,o,o),o,r,o,o),o),o))}B.c.v(v,u)}else B.c.v(v,A.a([D.e4M,B.al,A.cU(o,B.u,!1,o,!0,B.r,o,A.cX(),p.r,o,o,o,o,o,2,D.bw_,B.E,!0,o,o,!0,o,!1,o,B.aL,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.aq,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.ah,o,B.aU,o,o,o,o),B.L,D.e68,B.al,A.cU(o,B.u,!1,o,!0,B.r,o,A.cX(),p.w,o,o,o,o,o,2,D.bwu,B.E,!0,o,o,!0,o,!1,o,B.aL,o,o,o,o,o,o,o,o,o,8,5,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.aq,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.ah,o,B.aU,o,o,o,o),B.L,Z.d3(D.bor,o,V.avE,new C.c70(p,d),o)],x))
return A.q(o,A.cj(!0,A.w(A.a([new A.B(D.b4i,w,o),new A.bQ(1,B.am,A.bv(!0,o,v,o,o,new A.O(16,8,16,n.f.d+24),o,o,B.C,!0),o)],x),B.j,o,B.d,B.J,0,B.i),B.W,!1),B.h,o,new A.aB(0,1/0,0,m.a.b*0.92),D.aH8,o,o,o,o,o,o,o,o)}}
var z=a.updateTypes(["a9<~>()","A(BL)","R8(E)"])
C.cy4.prototype={
$0(){var x=this.a
x.e=this.b
x.f=!1},
$S:0}
C.cy5.prototype={
$0(){return this.a.f=!1},
$S:0}
C.cya.prototype={
$1(d){var x=d.b,w=this.a.afk(x),v=w==null,u=v?null:w.a
x=u==null?x:u
v=v?null:w.e
if(v==null)v=""
return B.b.k(A.eT(x+" "+v+" "+d.c+" "+d.d),this.b)},
$S:z+1}
C.cy3.prototype={
$1(d){return A.J_(null,this.a)},
$S:111}
C.cy7.prototype={
$0(){var x=this.a,w=A.G(x.e,y.I)
B.c.H(w,this.b)
return x.e=w},
$S:0}
C.cy8.prototype={
$0(){var x=this.a,w=A.G(x.e,y.I),v=w
v=v
J.SN(v,this.b,this.c)
return x.e=v},
$S:0}
C.cy9.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.a
t=v.b
x=2
return A.b(u.gXB().Su(t),$async$$0)
case 2:if(u.c!=null)u.l(new C.cy6(u,v.c,t))
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:4}
C.cy6.prototype={
$0(){var x=this.a,w=A.G(x.e,y.I)
B.c.ea(w,B.m.Z(this.b,0,J.at(x.e)),this.c)
return x.e=w},
$S:0}
C.cyb.prototype={
$1(d){return D.fbF},
$S:z+2}
C.cyd.prototype={
$0(){return A.hi(this.a)},
$S:0}
C.cye.prototype={
$1(d){var x=this.a
return x.l(new C.cyc(x,d))},
$S:2}
C.cyc.prototype={
$0(){return this.a.r=this.b},
$S:0}
C.cyh.prototype={
$1(d){return this.a.MH(this.b)},
$S:251}
C.cyg.prototype={
$0(){return this.a.XA(this.b)},
$S:0}
C.cyf.prototype={
$0(){return this.a.MH(this.b)},
$S:0}
C.c6W.prototype={
$1(d){return d.f===this.a.e},
$S:68}
C.c6X.prototype={
$0(){var x=this.a
return x.l(new C.c6V(x))},
$S:0}
C.c6V.prototype={
$0(){var x=this.a
return x.d=x.d==="artigo"?"lei":"categoria"},
$S:0}
C.c6Y.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
C.c6Z.prototype={
$0(){var x=this.b
return x.l(new C.c6U(this.a,x))},
$S:0}
C.c6U.prototype={
$0(){var x=this.b
x.e=this.a.a
x.d="lei"},
$S:0}
C.c7_.prototype={
$0(){var x=this.a
return x.l(new C.c6T(x,this.b))},
$S:0}
C.c6T.prototype={
$0(){var x=this.a
x.f=this.b
x.d="artigo"},
$S:0}
C.c70.prototype={
$0(){var x,w,v=this.a,u=B.b.u(v.w.a.a)
if(u.length===0){this.b.X(y.q).f.ap(D.dKQ)
return}x=B.b.u(v.r.a.a)
if(x.length===0)x="geral"
v=v.f.r
w=Date.now()
A.ai(this.b,!1).aG(new C.BL("",v,x,u,new A.aQ(w,0,!1),""))},
$S:0};(function installTearOffs(){var x=a._instance_0u
x(C.ajW.prototype,"gbyy","Hr",0)})();(function inheritance(){var x=a.inheritMany
x(A.P,[C.BL,C.bbz])
x(A.X,[C.Iy,C.R8])
x(A.a6,[C.ajW,C.aIF])
x(A.cg,[C.cy4,C.cy5,C.cy7,C.cy8,C.cy9,C.cy6,C.cyd,C.cyc,C.cyg,C.cyf,C.c6X,C.c6V,C.c6Y,C.c6Z,C.c6U,C.c7_,C.c6T,C.c70])
x(A.bV,[C.cya,C.cy3,C.cyb,C.cye,C.cyh,C.c6W])})()
A.bH(b.typeUniverse,JSON.parse('{"R8":{"X":[],"m":[]},"Iy":{"X":[],"m":[]},"ajW":{"a6":["Iy"]},"aIF":{"a6":["R8"]}}'))
var y=(function rtii(){var x=A.H
return{I:x("BL"),Z:x("r<BL>"),p:x("r<m>"),c:x("L<BL>"),f:x("U<@,@>"),w:x("d7"),N:x("c"),O:x("F<c>"),q:x("f5"),z:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aH8=new A.u(B.R,null,null,X.i3,null,null,B.k)
D.aOY=new A.ht(null,null,null,null,null,B.an,null,null,null,null)
D.aNN=new A.cP(B.x,null,null,D.aOY,null)
D.b4i=new A.O(8,8,8,0)
D.e4u=new A.D("Nova anota\xe7\xe3o",null,M.lo,B.K,null,null,null,null,null,null,null)
D.b5R=new A.aN(1,B.P,D.e4u,null)
D.bm9=new A.ag(62260,"MaterialIcons",!1)
D.bor=new A.a3(D.bm9,null,null,null,null,null)
D.a2z=new A.a3(H.oN,20,B.an,null,null,null)
D.bw_=new A.fT(null,null,null,null,null,null,null,null,null,null,null,"Ex: 121 (Deixe vazio para anotar sobre a lei toda)",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.bw7=new A.fT(null,null,null,null,null,null,null,null,null,null,null,"Filtrar anota\xe7\xf5es",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,P.qT,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.bwu=new A.fT(null,null,null,null,null,null,null,null,null,null,null,"Escreva sua anota\xe7\xe3o ou resumo...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.aaG=x([],y.Z)
D.dtH=new A.V("lei-especial","Outras Leis")
D.cNi=x([F.apv,F.apr,F.apw,D.dtH],A.H("r<+(c,c)>"))
D.dbN=new A.B(I.jr,R.iS,null)
D.ecE=new A.D("Entre na sua conta para salvar a anota\xe7\xe3o.",null,null,null,null,null,null,null,null,null,null)
D.dKj=new A.eh(D.ecE,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.eie=new A.D("Anota\xe7\xe3o salva!",null,null,null,null,null,null,null,null,null,null)
D.dKO=new A.eh(D.eie,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.efc=new A.D("Digite sua anota\xe7\xe3o",null,null,null,null,null,null,null,null,null,null)
D.dKQ=new A.eh(D.efc,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.e0o=new A.o(!0,B.a8,null,null,null,null,13,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Hs=new A.o(!0,B.a8,null,null,null,null,14,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4M=new A.D("Artigo (Opcional)",null,D.Hs,null,null,null,null,null,null,null,null)
D.e59=new A.D("Minhas anota\xe7\xf5es",null,Q.Hd,null,null,null,null,null,null,null,null)
D.e68=new A.D("Sua anota\xe7\xe3o",null,D.Hs,null,null,null,null,null,null,null,null)
D.e6q=new A.D("Escolha a categoria",null,D.Hs,null,null,null,null,null,null,null,null)
D.eax=new A.D("Selecione a lei",null,D.Hs,null,null,null,null,null,null,null,null)
D.eaY=new A.D("Toque no \xedcone de anota\xe7\xe3o em qualquer artigo para come\xe7ar.",null,K.bu,B.K,null,null,null,null,null,null,null)
D.ecz=new A.D("Nenhuma anota\xe7\xe3o ainda.",null,B.c3,null,null,null,null,null,null,null,null)
D.ega=new A.D("Anota\xe7\xe3o exclu\xedda.",null,null,null,null,null,null,null,null,null,null)
D.fbF=new C.R8(null)})()};
(a=>{a["ZX18l14f+enDhpBLhfRCG3ucirQ="]=a.current})($__dart_deferred_initializers__);