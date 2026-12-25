((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,A,D={a7P:function a7P(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},bfU:function bfU(){},bfW:function bfW(){},bfX:function bfX(){},bfV:function bfV(){},bfY:function bfY(d){this.a=d},bg_:function bg_(){},bfZ:function bfZ(d){this.a=d},bfP:function bfP(){},bfQ:function bfQ(){},bfR:function bfR(){},bfS:function bfS(){},bfT:function bfT(d,e){this.a=d
this.b=e},bfN:function bfN(){},bfO:function bfO(){},bfM:function bfM(d,e){this.a=d
this.b=e},
dWX(d,e){var x,w,v,u=null,t=B.ae(u,u,e,u,u,u,u,u,u,u,u,u,u,u,A.ao,u,u,!0,u,u,u,u,u,u,u,u),s=B.ae(u,u,e,u,u,u,u,u,u,u,u,u,u,u,A.q,u,u,!0,u,u,u,u,u,u,u,u),r=B.R("^([IVXLCDM]+)\\s*[-\u2013\u2014.]\\s*(.*)$",!1,!1,!1,!1).br(d)
if(r!=null){x=r.b
w=B.a([B.bz(u,u,u,u,u,u,u,u,u,t,x[1].toUpperCase()),B.bz(u,u,u,u,u,u,u,u,u,s," - ")],y.i)
x=x[2]
if(x.length!==0)w.push(B.bz(u,u,u,u,u,u,u,u,u,A.bi,x))
return w}r=B.R("^(\xa7\\s*\\d+[\xba\xb0]?(?:-[A-Za-z0-9]+)?)\\s*[.\u2013\u2014-]?(.*)$",!1,!1,!1,!1).br(d)
if(r!=null){x=r.b
w=x[1]
w.toString
v=B.R("\\s+",!0,!1,!1,!1)
w=B.a([B.bz(u,u,u,u,u,u,u,u,u,t,B.a6(w,v," ")+" ")],y.i)
x=x[2]
if(x.length!==0)w.push(B.bz(u,u,u,u,u,u,u,u,u,A.bi,x))
return w}r=B.R("^(Par\xe1grafo\\s+\xfanico)\\.?\\s*[-\u2013\u2014]?(.*)$",!1,!1,!1,!1).br(d)
if(r!=null){x=B.a([B.bz(u,u,u,u,u,u,u,u,u,t,"Par\xe1grafo \xfanico. ")],y.i)
w=r.b[2]
if(w.length!==0)x.push(B.bz(u,u,u,u,u,u,u,u,u,A.bi,w))
return x}r=B.R("^([a-z])\\s*(?:\\)|\\s*[-\u2013\u2014.]\\s+)(.*)$",!1,!1,!1,!1).br(d)
if(r!=null){x=r.b
w=B.a([B.bz(u,u,u,u,u,u,u,u,u,t,x[1].toLowerCase()+") ")],y.i)
x=x[2]
if(x.length!==0)w.push(B.bz(u,u,u,u,u,u,u,u,u,A.bi,x))
return w}return B.a([B.bz(u,u,u,u,u,u,u,u,u,A.bi,d)],y.i)}},C,G,H,I,E,K,L,F,M,N,O,P
J=c[1]
B=c[0]
A=c[2]
D=a.updateHolder(c[110],D)
C=c[862]
G=c[423]
H=c[530]
I=c[806]
E=c[398]
K=c[527]
L=c[980]
F=c[431]
M=c[979]
N=c[981]
O=c[229]
P=c[633]
D.a7P.prototype={
gaGG(){var x=this.e
return x.length!==0&&A.c.cG(x,new D.bfU())},
aja(d){var x,w,v=A.b.q(d),u=B.R("\\s+",!0,!1,!1,!1),t=B.a6(v,u," ")
if(t.length<=90)return t
v=A.b.dt(t,B.R("(?<=[.!?])\\s+",!0,!1,!1,!1))
v=new B.aa(v,new D.bfW(),B.a3(v).i("aa<1,c>")).bE(0,new D.bfX())
x=B.G(v,v.$ti.i("J.E"))
v=B.a3(x).i("S<1>")
w=B.G(new B.S(x,new D.bfY(new D.bfV()),v),v.i("J.E"))
if(w.length===0)return"Resultado da f\xf3rmula"
A.c.b9(w,new D.bfZ(new D.bg_()))
return A.c.gN(w)},
gbo8(){var x,w,v=this,u=v.c,t=new B.aa(B.a(A.b.q(u).split("\n"),y.x),new D.bfP(),y.e).bE(0,new D.bfQ()),s=B.G(t,t.$ti.i("J.E"))
if(!A.c.aO(s,new D.bfR())&&v.gaGG()){t=v.e
x=B.a3(t).i("aa<1,c>")
t=B.G(new B.aa(t,new D.bfS(),x),x.i("at.E"))
return B.a([new B.a1U(t,v.aja(u),"=")],y.A)}u=B.a([],y.A)
for(t=s.length,w=0;w<s.length;s.length===t||(0,B.I)(s),++w)u.push(new D.bfT(v,s[w]).$0())
return u},
bxz(d){var x=d.toLowerCase()
if(A.b.k(x,"preso")||A.b.k(x,"pris\xe3o")||A.b.k(x,"prisao"))return E.a2D
if(A.b.k(x,"dia")||A.b.k(x,"tempo")||A.b.k(x,"prazo")||A.b.k(x,"anterior")||A.b.k(x,"depois")||A.b.k(x,"vig\xeancia")||A.b.k(x,"vigencia"))return E.a2I
if(A.b.k(x,"lei")||A.b.k(x,"regra"))return A.aK
if(A.b.k(x,"crime")||A.b.k(x,"conduta")||A.b.k(x,"fato"))return H.p2
if(A.b.k(x,"pena")||A.b.k(x,"puni\xe7\xe3o")||A.b.k(x,"punicao"))return K.a2O
if(A.b.k(x,"territ\xf3rio")||A.b.k(x,"territorio")||A.b.k(x,"navio")||A.b.k(x,"avi\xe3o")||A.b.k(x,"aviao"))return C.bp1
if(A.b.k(x,"liberdade")||A.b.k(x,"soltura"))return C.bp_
return C.a2y},
ajO(d){var x=null,w=C.Lc.j(0.16),v=B.p(8),u=B.ah(C.Lc.j(0.65),1)
return B.r(A.w,B.d(d,x,x,x,x,x,C.e1S,x,x,x),A.h,x,x,new B.u(w,x,u,v,x,x,A.k),x,30,new B.z("formula-sinal-"+d,y.q),x,x,x,x,30)},
bk9(d){if(J.bE(d))return A.b7
return B.dk(new D.bfM(this,d))},
bQF(d){var x,w,v=null,u=A.b.cb(d,"?")
if(u<0){x=A.b.q(d)
return B.bz(v,v,v,v,v,v,v,v,v,C.TN.a5X(A.q),x)}x=u+1
w=A.b.Z(d,0,x)
return B.bz(B.a([B.bz(v,v,v,v,v,v,v,v,v,C.TN.a5X(A.q),w),B.bz(v,v,v,v,v,v,v,v,v,C.TN,A.b.az(d,x))],y.F),v,v,v,v,v,v,v,v,v,v)},
A(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=i.gbo8(),f=A.b.q(i.c),e=B.R("\\s+",!0,!1,!1,!1),d=B.a6(f,e," ")
if(A.b.q(d).length>90)x=d
else x=g.length===0?"":A.b.q(A.c.gam(g).b)
w=A.b.q(i.d)
v=w.length!==0&&w!==x
u=i.gaGG()?A.t:i.e
f=B.p(20)
e=B.ah(C.tP,1)
t=y.u
s=B.a([],t)
r=A.b.q(i.f)
if(r.length!==0){q=B.p(999)
p=B.ah(C.tP,1)
A.c.v(s,B.a([new B.bW(A.a8,h,h,B.r(h,B.d(r,h,h,h,h,h,C.awo,h,h,h),A.h,h,h,new B.u(C.CB,h,p,q,h,h,A.k),h,h,C.fcw,h,A.fb,h,h,h),h),A.z],t))}s.push(B.d(i.r,h,h,h,h,h,C.e2l,h,h,h))
s.push(A.K)
r=B.a([],t)
for(o=0;o<g.length;++o){q=B.a([],t)
if(o>0)q.push(A.d0)
q.push(i.bk9(g[o].a))
if(J.cf(g[o].a))q.push(new B.B(A.jJ,new B.aU(A.F,A.d,A.e,A.j,h,A.i,h,0,B.a([C.a0Y,A.U,i.ajO(g[o].c),A.U,C.a0Y],t),h),h))
p=g[o]
n=o===g.length-1?C.f6l:h
m=C.KJ.j(0.13)
l=new B.ap(14,14)
k=new B.as(C.KJ,1.4,A.D,-1)
q.push(B.r(h,B.x(B.a([new B.aU(A.F,A.al,A.e,A.n,h,A.i,h,0,B.a([C.dfK,A.O,new B.bU(1,A.am,B.d(p.b,h,h,h,h,h,C.dYW,A.I,h,h),h)],t),h)],t),A.j,h,A.d,A.e,0,A.i),A.h,h,h,new B.u(m,h,new B.bq(k,k,k,k),new B.ay(l,l,l,l),h,h,A.k),h,h,n,h,M.a_T,h,h,1/0))
A.c.v(r,q)}s.push(B.r(h,B.x(r,A.av,h,A.d,A.e,0,A.i),A.h,h,h,h,h,h,C.fan,h,h,h,h,h))
if(v){r=B.p(14)
q=B.ah(C.tP,1)
A.c.v(s,B.a([A.a6,B.r(h,B.x(B.a([C.eew,A.ah,B.d(w,h,h,h,h,h,C.dXv,h,h,h)],t),A.n,h,A.d,A.e,0,A.i),A.h,h,h,new B.u(C.CB,h,q,r,h,h,A.k),h,h,C.f4q,h,C.a_N,h,h,1/0)],t))}if(x.length!==0){r=A.bu.j(0.12)
q=B.p(14)
p=B.ah(A.bu.j(0.5),1)
A.c.v(s,B.a([A.a6,B.r(h,B.M(B.a([C.dfS,I.jW,B.Z(B.x(B.a([C.ege,A.aa,B.d(x,h,h,h,h,h,C.e_2,h,h,h)],t),A.n,h,A.d,A.e,0,A.i),1)],t),A.n,h,A.d,A.e,0,h,h),A.h,h,h,new B.u(r,h,p,q,h,h,A.k),h,h,C.f5g,h,C.a_N,h,h,1/0)],t))}if(u.length!==0){r=B.a([A.K],t)
for(q=y.q,o=0;o<u.length;o=j){p=B.a([],t)
if(o>0)p.push(F.fj)
j=o+1
n=""+j
m=new B.ap(14,14)
k=new B.as(C.tP,1,A.D,-1)
p.push(B.r(h,new B.aU(A.F,A.d,A.e,A.n,h,A.i,h,0,B.a([B.r(A.w,B.d(n,h,h,h,h,h,A.AM,h,h,h),A.h,h,h,C.aIN,h,26,h,h,h,h,h,26),P.pC,new B.aO(1,A.P,B.eF(i.bQF(u[o]),h,h,h,h,h),h)],t),h),A.h,h,h,new B.u(C.CB,h,new B.bq(k,k,k,k),new B.ay(m,m,m,m),h,h,A.k),h,h,new B.z("formula-passo-"+n,q),h,A.hM,h,h,h))
A.c.v(r,p)}A.c.v(s,r)}return new O.jv(B.r(h,B.x(s,A.av,h,A.d,A.e,0,A.i),A.h,h,h,new B.u(A.L,h,e,f,h,h,A.k),h,h,C.fcL,h,C.Dw,h,h,1/0),h)},
gaq(){return this.r}}
var z=a.updateTypes([])
D.bfU.prototype={
$1(d){return!A.b.k(d,"?")&&d.length<=40},
$S:1}
D.bfW.prototype={
$1(d){return A.b.q(d)},
$S:7}
D.bfX.prototype={
$1(d){return d.length!==0},
$S:1}
D.bfV.prototype={
$1(d){var x=d.toLowerCase(),w=!0
if(!A.b.O(x,"para fechar"))if(!A.b.O(x,"para guardar"))if(!A.b.O(x,"a f\xf3rmula"))if(!A.b.O(x,"a formula"))if(!A.b.O(x,"essa \xe9 a"))if(!A.b.O(x,"esse \xe9 o"))w=A.b.k(x,"s\xfamula vinculante")&&d.length<=40
return w},
$S:1}
D.bfY.prototype={
$1(d){var x=d.length
return x>=18&&x<=90&&!this.a.$1(d)},
$S:1}
D.bg_.prototype={
$1(d){var x,w=d.toLowerCase(),v=A.b.k(w," s\xf3 ")||A.b.k(w," somente ")?4:0
if(A.b.k(w,"n\xe3o ")||A.b.k(w,"nao "))v+=2
if(A.b.k(w,"vale")||A.b.k(w,"cai")||A.b.k(w,"fica"))v+=2
x=d.length
return x>=35&&x<=75?v+2:v},
$S:90}
D.bfZ.prototype={
$2(d,e){var x=this.a,w=J.qd(x.$1(e),x.$1(d))
return w!==0?w:A.m.ab(d.length,e.length)},
$S:63}
D.bfP.prototype={
$1(d){return A.b.q(d)},
$S:7}
D.bfQ.prototype={
$1(d){return d.length!==0},
$S:1}
D.bfR.prototype={
$1(d){var x=B.R("\\s(=|\u2260|\u2192)\\s",!0,!1,!1,!1)
return x.b.test(d)},
$S:1}
D.bfS.prototype={
$1(d){return A.b.q(d)},
$S:7}
D.bfT.prototype={
$0(){var x,w,v=this.b,u=B.R("\\s(=|\u2260|\u2192)\\s",!0,!1,!1,!1).br(v)
if(u==null)return new B.a1U(A.t,this.a.aja(v),"=")
x=u.b
w=A.b.dt(A.b.Z(v,0,x.index),B.R("\\s\\+\\s",!0,!1,!1,!1))
w=new B.aa(w,new D.bfN(),B.a3(w).i("aa<1,c>")).bE(0,new D.bfO())
w=B.G(w,w.$ti.i("J.E"))
x=x[1]
x.toString
return new B.a1U(w,this.a.aja(A.b.az(v,u.gcN(0))),x)},
$S:1480}
D.bfN.prototype={
$1(d){return A.b.q(d)},
$S:7}
D.bfO.prototype={
$1(d){return d.length!==0},
$S:1}
D.bfM.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k=e.b>=300?2:1,j=y.u,i=B.a([],j)
for(x=this.b,w=J.P(x),v=this.a,u=y.q,t=0;t<w.gD(x);t+=k){s=w.mb(x,t).jx(0,k).bo(0)
if(i.length!==0){i.push(A.X)
i.push(new B.cV(A.w,l,l,v.ajO("+"),l))
i.push(A.X)}r=B.a([],j)
for(q=0;q<s.length;++q){p=B.a([],j)
if(q>0)A.c.v(p,B.a([A.ad,new B.cV(A.w,l,l,v.ajO("+"),l),A.ad],j))
o=s[q]
n=new B.ap(14,14)
m=new B.as(C.tP,1,A.D,-1)
p.push(new B.aO(1,A.P,B.r(l,B.x(B.a([B.al(v.bxz(o),C.Zi,l,l,l,24),F.fj,B.d(o,l,l,l,l,l,C.e07,A.I,l,l)],j),A.j,l,A.al,A.e,0,A.i),A.h,l,C.aIc,new B.u(C.CB,l,new B.bq(m,m,m,m),new B.ay(n,n,n,n),l,l,A.k),l,l,new B.z("formula-condicao-"+o,u),l,L.a_F,l,l,l),l))
A.c.v(r,p)}i.push(new B.qA(new B.aU(A.F,A.d,A.e,A.av,l,A.i,l,0,r,l),l))}return B.x(i,A.j,l,A.d,A.e,0,A.i)},
$S:103};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(D.a7P,B.a_)
w(B.c0,[D.bfU,D.bfW,D.bfX,D.bfV,D.bfY,D.bg_,D.bfP,D.bfQ,D.bfR,D.bfS,D.bfN,D.bfO])
w(B.cK,[D.bfZ,D.bfM])
x(D.bfT,B.ck)})()
B.bF(b.typeUniverse,JSON.parse('{"a7P":{"a_":[],"m":[]}}'))
var y={F:B.K("q<fM>"),A:B.K("q<+condicoes,resultado,sinal(L<c>,c,c)>"),x:B.K("q<c>"),i:B.K("q<bm>"),u:B.K("q<m>"),e:B.K("aa<c,c>"),q:B.K("z<c>")};(function constants(){C.aIc=new B.az(0,1/0,92,1/0)
C.KJ=new B.F(1,0.1843137254901961,0.4823529411764706,1,A.p)
C.aIN=new B.u(C.KJ,null,null,null,null,null,A.ae)
C.tP=new B.F(1,0.17254901960784313,0.18823529411764706,0.2196078431372549,A.p)
C.l8=new B.F(1,0.12549019607843137,0.12941176470588237,0.15294117647058825,A.p)
C.Lc=new B.F(1,0.9607843137254902,0.6509803921568628,0.13725490196078433,A.p)
C.Zi=new B.F(1,0.7254901960784313,0.7450980392156863,0.788235294117647,A.p)
C.CB=new B.F(1,0.10588235294117647,0.11764705882352941,0.1411764705882353,A.p)
C.a_N=new B.O(15,13,15,13)
C.Dw=new B.O(18,18,18,20)
C.b0Q=new B.hV(1,null,null,null,C.tP,null)
C.a0Y=new B.aO(1,A.P,C.b0Q,null)
C.a2y=new B.ag(63028,"MaterialIcons",!1)
C.bp_=new B.ag(63623,"MaterialIcons",!1)
C.bp1=new B.ag(983238,"MaterialIcons",!1)
C.YB=new B.F(1,0.3686274509803922,0.6274509803921569,1,A.p)
C.btB=new B.a4(N.Ot,21,C.YB,null,null,null)
C.dfK=new B.B(G.iG,C.btB,null)
C.b2z=new B.O(0,1,0,0)
C.brL=new B.a4(C.a2y,18,A.bu,null,null,null)
C.dfS=new B.B(C.b2z,C.brL,null)
C.Zv=new B.F(1,0.8745098039215686,0.8862745098039215,0.9098039215686274,A.p)
C.dXv=new B.t(!0,C.Zv,null,null,null,null,14.5,A.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.avy=new B.t(!0,A.bb,null,null,null,null,13,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dYW=new B.t(!0,C.YB,null,null,null,null,16,A.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.TN=new B.t(!0,C.Zv,null,null,null,null,14,A.q,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.aSJ=new B.F(1,0.8509803921568627,0.9686274509803922,0.8901960784313725,A.p)
C.e_2=new B.t(!0,C.aSJ,null,null,null,null,14.5,A.q,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.YA=new B.F(1,0.9568627450980393,0.9607843137254902,0.9686274509803922,A.p)
C.e07=new B.t(!0,C.YA,null,null,null,null,15,A.q,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e1S=new B.t(!0,C.Lc,null,null,null,null,18,A.ao,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e2l=new B.t(!0,C.YA,null,null,null,null,19,A.ao,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.awo=new B.t(!0,C.Zi,null,null,null,null,12.5,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eew=new B.E("Por que funciona",null,C.awo,null,null,null,null,null,null,null,null)
C.e1Q=new B.t(!0,A.bu,null,null,null,null,12.5,A.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ege=new B.E("Frase para guardar",null,C.e1Q,null,null,null,null,null,null,null,null)
C.f4q=new B.z("formula-explicacao",y.q)
C.f5g=new B.z("formula-frase-guardar",y.q)
C.f6l=new B.z("formula-resultado-azul",y.q)
C.fan=new B.z("formula-matematica",y.q)
C.fcw=new B.z("formula-selo-fonte",y.q)
C.fcL=new B.z("formula-equacao-sumula2",y.q)})()};
(a=>{a["Wd5LiRcosh7+5CDjYEEj6MzOCic="]=a.current})($__dart_deferred_initializers__);