((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,M,G,N,O,P,Q,R,S,H,E,T,U,I,V,W,X,Y,Z,K,A_,A0,L,B={
TJ(d){var x=d==null?null:C.b.q(J.a3(d))
return x==null?"":x},
ek4(d,e,f,g,h){return new B.mr(f,d,h,g,e)},
ek6(d){return B.ek5(d)},
ek5(d){var x,w,v=new B.b1z(),u=J.P(d),t=u.h(d,"numero")
if(t==null)t=u.h(d,"artigo")
t=B.TJ(t==null?u.h(d,"numero_artigo"):t)
x=B.TJ(u.h(d,"caput"))
w=u.h(d,"texto")
return new B.mr(t,x,B.TJ(w==null?u.h(d,"conteudo"):w),v.$1(u.h(d,"paragrafos")),v.$1(u.h(d,"incisos")))},
epA(d,e,f,g,h,i){return new B.qB(e,f,g,i,h,d)},
ebL(d){var x=C.b.cI(d,A.V("^art\\.?\\s*",!1,!1,!1,!1),""),w=A.V("[\xba\xb0]",!0,!1,!1,!1)
return C.b.q(A.a7(x,w,""))},
eKH(d){var x,w,v,u,t,s,r=A.a([],y.s)
for(x=$.ei5().iu(0,d),x=new A.o0(x.a,x.b,x.c),w=y.F;x.t();){v=x.d
u=(v==null?w.a(v):v).b[1]
u.toString
t=A.V("[\xba\xb0]",!0,!1,!1,!1)
u=A.a7(u,t,"")
t=A.V("\\.+$$",!0,!1,!1,!1)
s=A.a7(u,t,"")
if(!C.c.k(r,s))r.push(s)}return r},
edj(d,e){var x,w,v,u,t,s=A.V("art(?:igo)?\\.?\\s*"+A.GH(e)+"[\xba\xb0]?",!1,!1,!1,!1).bp(d)
if(s==null)return""
x=Math.max(0,s.b.index-60)
w=d.length
v=Math.min(w,s.gcO(0)+60)
u=C.b.Z(d,x,v)
t=x>0?"\u2026":""
w=v<w?"\u2026":""
return t+u+w},
eNz(b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5="^art\\.?\\s*",b6=y.N,b7=A.H(b6,y.J),b8=A.H(b6,b6)
if(c1)for(x=D.G9.gbV(D.G9),x=x.gS(x);x.t();){w=x.gC(x)
v=w.a
u=A.eW(v,b4,b4)<=9?"\xba":""
w=w.b
b7.m(0,v,new B.mr("Art. "+v+u,w,w,C.r,C.r))
b8.m(0,v,b7.h(0,v).a)}for(x=J.aj(b9);x.t();){w=x.gC(x)
v=w.a
u=A.V(b5,!1,!1,!1,!1)
u=A.h6(v,u,"",0)
t=A.V("[\xba\xb0]",!0,!1,!1,!1)
s=C.b.q(A.a7(u,t,""))
if(s.length!==0){u=A.V("^\\d",!0,!1,!1,!1)
u=!u.b.test(s)}else u=!0
if(u)continue
r=b7.h(0,s)
if(r==null||w.c.length>r.c.length)b7.m(0,s,w)
b8.m(0,s,C.b.O(v,"Art")?v:"Art. "+s)}q=c0==null?b4:B.ebL(c0)
p=A.a([],y.S)
o=A.au(b6)
for(x=new A.fb(b7,b7.r,b7.e),w=y.s,v=y.U;x.t();){u=x.d
t=u.a
n=A.V(b5,!1,!1,!1,!1)
t=A.h6(t,n,"",0)
n=A.V("[\xba\xb0]",!0,!1,!1,!1)
m=C.b.q(A.a7(t,n,""))
for(u=B.eKH(new A.R(A.a([u.c,u.b],w),new B.dJ3(),v).a3(0,"\n")),t=u.length,l=0;l<u.length;u.length===t||(0,A.I)(u),++l){k=u[l]
if(k!==m&&b7.V(0,k)){p.push(new B.H5(m,k,""))
o.v(0,A.a([m,k],w))}}}if(c1)for(l=0;l<36;++l){j=D.cjC[l]
if(!C.c.aP(p,new B.dJ4(j)))p.push(new B.H5(j.a,j.b,j.c))
o.v(0,A.a([j.a,j.b],w))}i=A.au(b6)
x=q==null
v=!x
if(v){i.E(0,q)
for(u=p.length,l=0;l<p.length;p.length===u||(0,A.I)(p),++l){h=p[l]
t=h.a
if(t===q)i.E(0,h.b)
if(h.b===q)i.E(0,t)}}else if(c1)i.v(0,D.G9.gbW(D.G9))
else i.v(0,o)
g=new B.dJ9()
u=i.$ti.i("R<1>")
f=A.G(new A.R(i,b7.gjo(b7),u),u.i("K.E"))
C.c.b9(f,g)
u=y.O
t=u.i("K.E")
if(x)e=A.G(new A.R(p,new B.dJ5(i),u),t)
else e=A.G(new A.R(p,new B.dJ6(q),u),t)
d=new B.dJa(b8,q)
a0=A.a([],y.n)
if(v&&b7.V(0,q)){x=A.au(b6)
for(v=e.length,l=0;u=e.length,l<u;e.length===v||(0,A.I)(e),++l){h=e[l]
if(h.b===q)x.E(0,h.a)}v=A.au(b6)
for(l=0;l<e.length;e.length===u||(0,A.I)(e),++l){h=e[l]
if(h.a===q)v.E(0,h.b)}u=x.nz(0,v)
a1=A.G(u,A.N(u).c)
C.c.b9(a1,g)
u=x.d3(v)
a2=A.G(u,A.N(u).c)
C.c.b9(a2,g)
x=v.d3(x)
a3=A.G(x,A.N(x).c)
C.c.b9(a3,g)
x=A.a([q],w)
C.c.v(x,a1)
w=new B.dJ2(new B.dJd(Math.max(a2.length,Math.max(x.length,a3.length))),a0,d)
w.$2(a2,12)
w.$2(x,142)
w.$2(a3,272)}else{a4=Math.max(1,Math.min(3,C.l.fD(Math.sqrt(f.length))))
for(a5=0;a5<f.length;++a5)a0.push(d.$2(f[a5],new A.v(C.m.a4(a5,a4)*160+20,C.m.k5(a5,a4)*80+20)))}a6=new B.dJb()
a7=A.H(b6,y.A)
for(b6=f.length,x=y.T,l=0;l<f.length;f.length===b6||(0,A.I)(f),++l){a8=f[l]
w=b7.h(0,a8)
w.toString
v=b8.h(0,a8)
if(v==null)v="Art. "+a8
u=A.a([],x)
for(t=C.c.gS(e),n=new A.j9(t,new B.dJ7(a8));n.t();){a9=t.gC(0)
b0=a9.a
b1=b8.h(0,b0)
if(b1==null)b1="Art. "+b0
b2=b7.h(0,b0)
if((b2==null?b4:b2.b.length!==0)===!0)b2=b7.h(0,b0).b
else{b2=b7.h(0,b0)
b2=b2==null?b4:b2.c
b2=B.e8E(b2==null?"":b2)}a9=a9.c
if(!(a9.length!==0)){a9=b7.h(0,b0)
a9.toString
a9=B.edj(a6.$1(a9),a8)}u.push(new B.a66(b0,b1,b2,a9))}t=A.a([],x)
for(n=C.c.gS(e),a9=new A.j9(n,new B.dJ8(a8));a9.t();){b0=n.gC(0)
b1=b0.b
b2=b8.h(0,b1)
if(b2==null)b2="Art. "+b1
b3=b7.h(0,b1)
if((b3==null?b4:b3.b.length!==0)===!0)b3=b7.h(0,b1).b
else{b3=b7.h(0,b1)
b3=b3==null?b4:b3.c
b3=B.e8E(b3==null?"":b3)}b0=b0.c
t.push(new B.a66(b1,b2,b3,b0.length!==0?b0:B.edj(a6.$1(w),b1)))}a7.m(0,a8,new B.aur(a8,v,u,t))}return new B.bhT(a0,e,a7)},
e8E(d){return new A.aa(A.a(d.split("\n"),y.s),new B.dAq(),y.e).eM(0,new B.dAr(),new B.dAs())},
aZv(d){return B.eIO(d)},
eIO(d){var x=0,w=A.l(y.C),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aZv=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=D.PJ
x=1
break}m=$.b1().b
m===$&&A.f()
s=m
u=4
r=A.a([],y.d)
q=0,m=y.P
case 7:if(!(q<2000)){x=9
break}x=10
return A.b(s.a0(d).aD(0,"numero,caput,texto,paragrafos,incisos").jy(q,q+999).aL(0,C.fA),$async$aZv)
case 10:p=f
o=J.dt(p,m)
l=o
J.e4(r,new A.aa(l,B.dUl(),A.f7(l).i("aa<aU.E,mr>")))
if(J.aq(o)<1000){x=9
break}case 8:q+=1000
x=7
break
case 9:v=r
x=1
break
u=2
x=6
break
case 4:u=3
j=t.pop()
x=11
return A.b(s.a0(d).aD(0,"*").bD(500).aL(0,C.fA),$async$aZv)
case 11:p=f
n=p
m=J.dt(n,y.P)
l=A.N(m).i("aa<aU.E,mr>")
m=A.G(new A.aa(m,B.dUl(),l),l.i("at.E"))
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$aZv,w)},
evj(d,e,f,g,h){return new B.Kl(f,h,g,d,e,null)},
ebR(d){var x,w,v=A.a([],y.a)
for(x=A.a_(d).i("R<1>"),w=0;w<5;++w)C.c.v(v,new A.R(d,new B.dJU(D.aew[w]),x))
return v},
enN(d){var x,w
if(d instanceof A.vO){x=d.b
if(y.f.b(x)&&J.w(x,"error")!=null)return A.n(J.w(x,"error"))
w=d.c
return w==null?"Erro "+d.a:w}if(d instanceof A.E2)return d.a
return C.b.cI(A.n(d),"Bad state: ","")},
bcM(d){return B.enJ(d)},
enJ(d){var x=0,w=A.l(y.C),v,u,t,s,r,q,p,o
var $async$bcM=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:p=$.b1().b
p===$&&A.f()
u=A.a([],y.d)
t=d.e,s=y.P,r=0
case 3:if(!(r<2000)){x=5
break}o=J
x=6
return A.b(p.a0(t).aD(0,"numero,caput,texto,incisos,paragrafos").jy(r,r+999).aL(0,C.fA),$async$bcM)
case 6:q=o.dt(f,s)
C.c.v(u,new A.aa(q,B.dUl(),A.N(q).i("aa<aU.E,mr>")).bE(0,new B.bcN()))
if(q.gD(q)<1000){x=5
break}case 4:r+=1000
x=3
break
case 5:v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcM,w)},
bcO(d){return B.enK(d)},
enK(d){var x=0,w=A.l(y.h),v,u,t,s,r,q,p,o,n,m,l,k
var $async$bcO=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:n=$.b1().b
n===$&&A.f()
u=y.N
t=y.B
s=A.H(u,y.Q)
m=r=y.j
l=J
k=r
x=3
return A.b(n.h4("contar_cache_por_lei",A.a5(["p_tabela",d.e],u,t),t).aL(0,C.fA),$async$bcO)
case 3:m,t=l.dt(k.a(f),y.P),n=A.N(t),t=new A.b0(t,t.gD(t),n.i("b0<aU.E>")),n=n.i("aU.E")
case 4:if(!t.t()){x=5
break}q=t.d
if(q==null)q=n.a(q)
p=J.P(q)
o=p.h(q,"modos_cached")
q=p.h(q,"artigo_numero")
q=q==null?null:C.b.q(J.a3(q))
if(q==null)q=""
s.m(0,q,r.b(o)?J.bC(o,new B.bcP(),u).dd(0):A.au(u))
x=4
break
case 5:v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcO,w)},
bcQ(d,e,f,g){return B.enL(d,e,f,g)},
enL(d,e,f,g){var x=0,w=A.l(y.N),v,u,t,s,r,q
var $async$bcQ=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:q=$.b1().b
q===$&&A.f()
u=q.gaN().e.a
if(u==null)throw A.y(A.aR("Entre na sua conta para gerar explica\xe7\xf5es."))
q=q.ax
q===$&&A.f()
t=y.N
s=A.a5(["Authorization","Bearer "+u.c],t,t)
x=3
return A.b(q.kf("assistente-juridica",A.a5(["mode",d,"artigoTexto",e,"artigoNumero",f,"leiNome",g],t,t),s).aL(0,R.CF),$async$bcQ)
case 3:r=i.a
if(y.f.b(r)){q=J.P(r)
if(q.h(r,"error")!=null)throw A.y(A.aR(A.n(q.h(r,"error"))))
v=B.TJ(q.h(r,"reply"))
x=1
break}v=""
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcQ,w)},
bcR(d,e,f,g){return B.enM(d,e,f,g)},
enM(d,e,f,g){var x=0,w=A.l(y.H),v,u
var $async$bcR=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:u=$.b1().b
u===$&&A.f()
v=y.N
x=2
return A.b(u.a0("artigo_ai_cache").eC(0,A.a5(["tabela_codigo",d.e,"numero_artigo",e,"tipo",f,"conteudo",g],v,v)).aL(0,C.fA),$async$bcR)
case 2:return A.j(null,w)}})
return A.k($async$bcR,w)},
evc(d){return new B.Kh(d,null)},
mr:function mr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b1z:function b1z(){},
b1A:function b1A(){},
b1B:function b1B(){},
qB:function qB(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
AV:function AV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
H5:function H5(d,e,f){this.a=d
this.b=e
this.c=f},
hs:function hs(d,e,f){this.a=d
this.b=e
this.c=f},
a66:function a66(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aur:function aur(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhT:function bhT(d,e,f){this.a=d
this.b=e
this.c=f},
dJ3:function dJ3(){},
dJ4:function dJ4(d){this.a=d},
dJ9:function dJ9(){},
dJ5:function dJ5(d){this.a=d},
dJ6:function dJ6(d){this.a=d},
dJa:function dJa(d,e){this.a=d
this.b=e},
dJd:function dJd(d){this.a=d},
dJ2:function dJ2(d,e,f){this.a=d
this.b=e
this.c=f},
dJb:function dJb(){},
dJc:function dJc(){},
dJ7:function dJ7(d){this.a=d},
dJ8:function dJ8(d){this.a=d},
dAq:function dAq(){},
dAr:function dAr(){},
dAs:function dAs(){},
afj:function afj(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bXr:function bXr(d){this.a=d},
Kl:function Kl(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
amk:function amk(d,e){var _=this
_.d=!0
_.e=null
_.f=!1
_.r=null
_.w=$
_.x=!1
_.y=!0
_.z=!1
_.cj$=d
_.au$=e
_.c=_.a=null},
cZV:function cZV(d,e){this.a=d
this.b=e},
cZW:function cZW(d,e,f){this.a=d
this.b=e
this.c=f},
cZX:function cZX(d){this.a=d},
cZS:function cZS(d,e){this.a=d
this.b=e},
cZT:function cZT(d){this.a=d},
cZU:function cZU(d){this.a=d},
cZR:function cZR(d){this.a=d},
d_0:function d_0(){},
d_1:function d_1(){},
d__:function d__(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_2:function d_2(d,e){this.a=d
this.b=e},
cZY:function cZY(d,e,f){this.a=d
this.b=e
this.c=f},
cZZ:function cZZ(d,e){this.a=d
this.b=e},
aOC:function aOC(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
Sk:function Sk(d,e){this.c=d
this.a=e},
aL8:function aL8(){this.d="citado-por"
this.c=this.a=null},
ca2:function ca2(d){this.a=d},
ca1:function ca1(d,e){this.a=d
this.b=e},
ca0:function ca0(d,e){this.a=d
this.b=e},
anO:function anO(d,e){this.c=d
this.a=e},
dJU:function dJU(d){this.a=d},
a91:function a91(d,e,f){this.a=d
this.b=e
this.c=f},
HJ:function HJ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o},
avg:function avg(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=!1},
bcS:function bcS(){},
bcT:function bcT(d){this.a=d},
bcU:function bcU(d){this.a=d},
bcV:function bcV(){},
bcN:function bcN(){},
bcP:function bcP(){},
Kh:function Kh(d,e){this.c=d
this.a=e},
aUb:function aUb(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
cYe:function cYe(d,e){this.a=d
this.b=e},
cY8:function cY8(d){this.a=d},
cYa:function cYa(d,e){this.a=d
this.b=e},
cY7:function cY7(d,e){this.a=d
this.b=e},
cY6:function cY6(){},
cY9:function cY9(d){this.a=d},
cYb:function cYb(d){this.a=d},
cYc:function cYc(d,e){this.a=d
this.b=e},
cYd:function cYd(d){this.a=d},
cY3:function cY3(){},
cY4:function cY4(d,e,f){this.a=d
this.b=e
this.c=f},
cY2:function cY2(d,e,f){this.a=d
this.b=e
this.c=f},
cY5:function cY5(d,e,f){this.a=d
this.b=e
this.c=f},
cY1:function cY1(d,e,f){this.a=d
this.b=e
this.c=f},
apu:function apu(){},
bjY(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.an(0,e)
w=f.an(0,e)
return e.ag(0,w.oL(A.az(x.tR(w)/t,0,1)))},
epe(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.an(0,q),o=e.b,n=o.an(0,q),m=e.d,l=m.an(0,q),k=p.tR(n),j=n.tR(n),i=p.tR(l),h=l.tR(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bjY(d,q,o),B.bjY(d,o,x),B.bjY(d,x,m),B.bjY(d,m,q)]
v=A.en()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.br()},
e7K(d,e,f){return Math.log(f/d)/Math.log(e/100)},
e9m(d,e){var x,w,v,u,t,s,r=new A.cY(new Float64Array(16))
r.bQ(d)
r.kD(r)
x=e.a
w=e.b
v=new A.dF(new Float64Array(3))
v.ef(x,w,0)
v=r.kU(v)
u=e.c
t=new A.dF(new Float64Array(3))
t.ef(u,w,0)
t=r.kU(t)
w=e.d
s=new A.dF(new Float64Array(3))
s.ef(u,w,0)
s=r.kU(s)
u=new A.dF(new Float64Array(3))
u.ef(x,w,0)
u=r.kU(u)
x=new A.dF(new Float64Array(3))
x.bQ(v)
w=new A.dF(new Float64Array(3))
w.bQ(t)
v=new A.dF(new Float64Array(3))
v.bQ(s)
t=new A.dF(new Float64Array(3))
t.bQ(u)
return new E.PK(x,w,v,t)},
e7y(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.O,w=0;w<4;++w){v=r[w]
u=B.epe(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.v(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.v(x.a,t)}return B.dTe(x)},
dTe(d){return new A.v(A.dFO(C.l.aS(d.a,9)),A.dFO(C.l.aS(d.b,9)))},
eDS(d,e){if(d.u(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.F:C.A},
OH:function OH(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
ai1:function ai1(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.em$=f
_.bO$=g
_.c=_.a=null},
cgj:function cgj(){},
aMl:function aMl(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
ahB:function ahB(d,e){this.a=d
this.b=e},
aoT:function aoT(){}},D,A1,A2,F,A3,A4,A5,A6,A7,A8,A9,Aa,Ab,Ac
J=c[1]
A=c[0]
C=c[2]
M=c[265]
G=c[297]
N=c[716]
O=c[717]
P=c[578]
Q=c[300]
R=c[574]
S=c[712]
H=c[251]
E=c[129]
T=c[711]
U=c[332]
I=c[101]
V=c[708]
W=c[490]
X=c[580]
Y=c[715]
Z=c[534]
K=c[537]
A_=c[532]
A0=c[542]
L=c[545]
B=a.updateHolder(c[6],B)
D=c[705]
A1=c[324]
A2=c[710]
F=c[709]
A3=c[268]
A4=c[322]
A5=c[706]
A6=c[678]
A7=c[432]
A8=c[397]
A9=c[333]
Aa=c[714]
Ab=c[713]
Ac=c[707]
B.mr.prototype={}
B.qB.prototype={}
B.AV.prototype={}
B.H5.prototype={}
B.hs.prototype={}
B.a66.prototype={}
B.aur.prototype={}
B.bhT.prototype={}
B.afj.prototype={
A(d){var x=null,w=A.a0(new A.bZ(C.ab,x,x,new A.dK(new B.bXr(d),"Voltar",x),x),1),v=y.p,u=A.a([A.d(this.c,x,1,C.w,x,x,A4.Ie,C.I,x,x)],v),t=this.d
if(t!=null&&t.length!==0)u.push(A.d(t,x,1,C.w,x,x,C.bA,C.I,x,x))
u=A.x(u,C.j,x,C.ap,C.e,0,C.i)
t=this.e
return A.t(x,A.cg(!1,new A.b7(C.hR,new A.B(C.ch,A.M(A.a([w,new A.bP(1,C.ao,u,x),A.a0(new A.bZ(C.aG,x,x,t==null?U.nL:t,x),1)],v),C.j,x,C.d,C.e,0,x,x),x),x),C.X,!0),C.h,x,x,A3.kS,x,x,x,x,x,x,x,x)},
gaq(){return this.c}}
B.Kl.prototype={
K(){return new B.amk(null,null)}}
B.amk.prototype={
gPX(){var x,w=this,v=w.w
if(v===$){x=A.cs(null,A8.it,null,1,null,w)
w.w!==$&&A.bb()
w.w=x
v=x}return v},
aKl(d){var x,w,v=this
if(d!=null)v.x=d
if(!v.x||v.z||!v.y){x=v.gPX()
x.b_(0)
w=x.x
w===$&&A.f()
if(w===0)x.sB(0,0.25)}else{x=v.gPX()
w=x.r
if(!(w!=null&&w.a!=null))x.hr(0)}},
aKk(){return this.aKl(null)},
bb(){var x,w=this
w.bR()
x=w.c
x.toString
w.y=A.ma(x).a
x=w.c
x.toString
w.z=A.ac(x,C.aB,y.w).w.ax
w.aKk()},
a2(){this.a7()
this.PW()},
p(){this.gPX().p()
this.b6z()},
PW(){return this.bh4()},
bh4(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$PW=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k={}
x=3
return A.b(A.bl(),$async$PW)
case 3:j=e
if(s.c!=null)s.l(new B.cZV(s,j))
r=s.a
q=r.r
if(q==null)q=D.PJ
k.a=q
p=r.c
r=r.f
o=C.b.q(p==null?"":p).toUpperCase()
n=A.b9(B.ebL(r==null?"":r),null)
m=(o==="CP"||o==="CODIGO_PENAL")&&n!=null&&n>=1&&n<=20
r=!1
if(!m)if(q.length<=1){r=s.a.d
r=r==null?null:r.length!==0
r=r===!0}x=r?4:5
break
case 4:u=7
r=s.a
r=r.d
r.toString
h=k
x=10
return A.b(B.aZv(r),$async$PW)
case 10:h.a=e
u=2
x=9
break
case 7:u=6
i=t.pop()
k.a=D.PJ
x=9
break
case 6:x=2
break
case 9:case 5:if(s.c==null){x=1
break}s.l(new B.cZW(k,s,m))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$PW,w)},
PA(){var x=0,w=A.l(y.H),v=this
var $async$PA=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:v.l(new B.cZX(v))
x=3
return A.b(A.bl(),$async$PA)
case 3:x=2
return A.b(e.aQ("String","grafo-banner-dismissed","1"),$async$PA)
case 2:return A.j(null,w)}})
return A.k($async$PA,w)},
b8V(d){var x=this,w=null,v=x.e,u=v==null?w:v.c.h(0,d.a)
if(u==null)return
x.l(new B.cZS(x,d))
v=x.c
v.toString
A.dk(C.J,C.B.j(0.3),new B.cZT(u),w,v,!0,!0,!0,w,w,w,!1,!1,y.H).ft(new B.cZU(x))},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.e,j=k==null,i=!j,h=l
if(i)for(x=k.a,w=x.length,v=0;v<w;++v){u=x[v]
if(u.d){h=u
break}}t=h==null?l:h.b
x=t==null
if(!x){j=j?l:k.b.length===0
s=j===!0}else s=!1
j=m.a.e
if((j==null?l:j.length!==0)===!0)j=x?j:A.n(j)+" \xb7 "+t
else j=x?"Artigos conectados":t
if(i&&k.a.length!==0){w=C.aY.j(0.6)
r=A.r(999)
q=k.b.length
w=A.t(l,A.d(x?""+k.a.length+" arts \xb7 "+q+" conex\xf5es":""+q+" conex\xf5es",l,l,l,l,l,C.bA,l,l,l),C.h,l,l,new A.u(w,l,l,r,l,l,C.k),l,l,l,l,C.fD,l,l,l)}else w=l
r=y.p
w=A.a([new B.afj("Grafo de Conex\xf5es",j,w,l)],r)
if(!m.f&&!m.d&&i&&k.a.length!==0){j=C.o.j(0.1)
q=A.ah(C.o.j(0.2),1)
p=A.r(12)
o=A.a0(A.eQ(A.bA(x?D.clu:A.a([A.bA(l,l,l,l,l,l,l,l,l,l,"Este mapa mostra s\xf3 o "+t+": "),D.dTI,D.dTx,D.dU3,D.dT9],y.R),l,l,l,l,l,l,l,l,l,l),l,l,l,D.dZX,l),1)
n=C.aY.j(0.6)
w.push(A.t(l,A.M(A.a([D.bsn,C.W,o,A.aY(!1,C.G,!0,l,A.aB(!1,l,!0,D.dOW,C.b4,!0,l,l,l,l,l,l,l,l,l,l,l,m.gbp6(),l,l,l,l,l,l,l),C.h,n,0,l,l,C.b4,l,l,C.T)],r),C.n,l,C.d,C.e,0,l,l),C.h,l,l,new A.u(j,l,q,p,l,l,C.k),l,l,l,A5.Mh,C.bg,l,l,l))}if(m.d)j=C.eQ
else if(!i||k.a.length===0||s)j=new A.B(Ac.a0M,A.x(A.a([D.btO,C.y,D.ehi,C.N,A.d(x?"Este artigo n\xe3o cita outros dispositivos, ou a lei n\xe3o possui refer\xeancias cruzadas detectadas.":"O "+t+" n\xe3o cita outro artigo e nenhum artigo cita ele nas refer\xeancias detectadas.",l,l,l,l,l,V.axb,C.I,l,l)],r),C.j,l,C.ap,C.e,0,C.i),l)
else{j=A.a([A.cW(0,m.bzU(k),l,0,0,0)],r)
if(m.r==null){i=C.x.j(0.9)
r=A.ah(C.a6.j(0.5),1)
q=A.r(999)
j.push(A.bh(l,A.aS(A.t(l,A.d(x?"Toque em um artigo para ver suas conex\xf5es":"Toque em um artigo ligado ao "+t,l,l,l,l,l,C.bA,l,l,l),C.h,l,l,new A.u(i,l,r,q,l,l,C.k),l,l,l,l,A7.a0k,l,l,l),l,l,l),l,l,0,0,12,l))}j=new A.aN(C.V,l,C.a0,C.t,j,l)}w.push(A.a0(j,1))
return A.by(l,C.M,A.x(w,C.j,l,C.d,C.e,0,C.i),l,l,l)},
bzU(d){var x=d.a,w=A.a_(x).i("aa<1,T>")
return A.dq(new B.d__(this,new A.aa(x,new B.d_0(),w).ja(0,C.pW)+180,new A.aa(x,new B.d_1(),w).ja(0,C.pW)+100,d))}}
B.aOC.prototype={
aK(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
$.aG()
x=A.b3()
x.r=C.a6.j(0.55).gB(0)
for(w=a6.a,v=a6.b,u=0;u<w;u+=20)for(t=0;t<v;t+=20)a5.b0(new A.v(u,t),1,x)
$.aG()
s=A.b3()
s.r=C.o.gB(0)
s.c=2
s.b=C.bc
r=A.b3()
r.r=C.o.gB(0)
for(w=this.b,v=w.length,q=y.v,p=-this.d*13,o=this.c,n=0;n<w.length;w.length===v||(0,A.I)(w),++n){m=w[n]
l=o.h(0,m.a)
k=o.h(0,m.b)
if(l==null||k==null)continue
j=k.a
i=l.a
h=j-i
g=k.b
f=l.b
e=g-f
d=Math.sqrt(h*h+e*e)
if(d===0)continue
h/=d
e/=d
j-=h*42
g-=e*42
for(a0=d-42,a1=p;a1<a0;){a2=Math.max(a1,0)
a3=Math.min(a1+7,a0)
if(a3>a2)a5.bL(new A.v(i+h*a2,f+e*a2),new A.v(i+h*a3,f+e*a3),s)
a1+=13}i=$.aG()
f=A.a([],q)
a4=new A.bW(i.r,C.aq,null,null,f)
f.push(new A.cR(j,g))
a4.dn()
j-=h*10
i=-e*5
e=g-e*10
h*=5
g=new A.bj(j+i,e+h)
f.push(g)
a0=a4.f
if(a0!=null)g.cY(a0)
a4.dn()
j=new A.bj(j-i,e-h)
f.push(j)
i=a4.f
if(i!=null)j.cY(i)
a4.dn()
j=new A.dP()
f.push(j)
i=a4.f
if(i!=null)j.cY(i)
a4.dn()
a5.bt(a4,r)}},
cK(d){return d.d!==this.d||d.b!==this.b||d.c!==this.c}}
B.Sk.prototype={
K(){return new B.aL8()}}
B.aL8.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.a.c,q=A.ac(d,C.Y,y.w).w,p=A.t(s,s,C.h,s,s,new A.u(C.a2.j(0.2),s,s,A.r(999),s,s,C.k),s,4,s,A_.xU,s,s,s,40),o=A.a0(A.d(r.b,s,1,C.w,s,s,D.e_g,s,s,s),1),n=C.aY.j(0.6),m=y.p
n=A.M(A.a([o,A.aY(!1,C.G,!0,s,A.aB(!1,s,!0,D.dP3,C.b4,!0,s,s,s,s,s,s,s,s,s,s,s,new B.ca2(d),s,s,s,s,s,s,s),C.h,n,0,s,s,C.b4,s,s,C.T)],m),C.j,s,C.d,C.e,0,s,s)
o=r.c
x=r.d
w=A.M(A.a([t.auq("citado-por","\xc9 citado por",o.length),C.bD,t.auq("cita","Cita",x.length)],m),C.j,s,C.d,C.e,0,s,s)
if(t.d==="citado-por")if(o.length===0)o=D.cxx
else{x=A.a([],m)
for(v=o.length,u=0;u<o.length;o.length===v||(0,A.I)(o),++u)C.c.v(x,A.a([t.axL(o[u],!0),C.y],m))
o=x}else if(x.length===0)o=D.crD
else{o=A.a([],m)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.I)(x),++u)C.c.v(o,A.a([t.axL(x[u],!1),C.y],m))}return A.t(s,A.x(A.a([p,new A.B(D.b5x,n,s),new A.B(F.a0s,w,s),A.a0(A.bo(!0,s,o,s,s,D.b5o,s,s,C.A,!1),1)],m),C.j,s,C.d,C.e,0,C.i),C.h,s,s,A2.WD,s,q.a.b*0.8,s,s,s,s,s,s)},
auq(d,e,f){var x=null,w=this.d===d,v=w?C.o:C.aY.j(0.5),u=A.r(12),t=A.r(12),s=f>0?" ("+f+")":""
return A.a0(A.aY(!1,C.G,!0,u,A.aB(!1,t,!0,new A.B(C.j5,A.d(e+s,x,x,x,x,x,A.af(x,x,w?C.f:C.a2,x,x,x,x,x,x,x,x,12,x,x,C.a_,x,x,!0,x,x,x,x,x,x,x,x),C.I,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.ca1(this,d),x,x,x,x,x,x,x),C.h,v,0,x,x,x,x,x,C.T),1)},
axL(d,e){var x,w,v,u,t,s=null,r=this.a.c,q=e?C.aY.j(0.4):C.o.j(0.1),p=A.ah(e?C.a6.j(0.5):C.o.j(0.2),1),o=A.r(12),n=e?C.nk:C.kk,m=d.b,l=y.p
n=A.a([A.M(A.a([A.ak(n,e?C.a2:C.o,s,s,s,14),C.P,A.d(m,s,s,s,s,s,F.Az,s,s,s)],l),C.j,s,C.d,C.e,0,s,s)],l)
x=d.d
if(x.length!==0){w=C.M.j(0.6)
v=A.ah(C.a6.j(0.3),1)
u=A.r(8)
C.c.v(n,A.a([C.y,A.t(s,A.x(A.a([D.eca,C.ad,this.bQn(x,e?r.a:d.a)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.u(w,s,v,u,s,s,C.k),s,s,s,C.D9,T.a0V,s,s,s)],l))}n.push(C.y)
x=C.o.j(0.05)
w=A.ah(C.o.j(0.1),1)
v=A.r(8)
u=y.R
t=r.b
n.push(A.t(s,A.x(A.a([D.ed_,C.ad,A.eQ(e?A.bA(A.a([D.ava,A.bA(s,s,s,s,s,s,s,s,s,C.en,m),D.dTl,A.bA(s,s,s,s,s,s,s,s,s,C.en,t),A.bA(s,s,s,s,s,s,s,s,s,s,". Isso significa que o conte\xfado do "+m+" depende ou complementa o que est\xe1 disposto no "+t+". Para compreens\xe3o completa, ambos devem ser lidos em conjunto.")],u),s,s,s,s,s,s,s,s,s,s):A.bA(A.a([D.ava,A.bA(s,s,s,s,s,s,s,s,s,C.en,t),D.dTU,A.bA(s,s,s,s,s,s,s,s,s,C.en,m),A.bA(s,s,s,s,s,s,s,s,s,s," em seu texto. Isso indica que o conte\xfado do "+t+" se baseia, remete ou condiciona algo ao que est\xe1 previsto no "+m+".")],u),s,s,s,s,s,s,s,s,s,s),s,s,s,D.dWB,s)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.u(x,s,w,v,s,s,C.k),s,s,s,C.D9,C.oH,s,s,s))
n.push(C.y)
m=d.c
n.push(new A.B(C.D9,A.d(m.length===0?"Sem texto dispon\xedvel":m,s,s,s,s,s,D.dXt,s,s,s),s))
return A.t(s,A.x(n,C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.u(q,s,p,o,s,s,C.k),s,s,s,s,C.bg,s,s,s)},
bQn(d,e){var x,w,v,u,t,s,r,q=null,p=A.V("(art(?:igo)?\\.?\\s*"+A.GH(e)+"[\xba\xb0]?)",!1,!1,!1,!1),o=A.a([],y.o)
for(x=p.iu(0,d),x=new A.o0(x.a,x.b,x.c),w=y.F,v=0;x.t();){u=x.d
t=(u==null?w.a(u):u).b
s=t.index
if(s>v){r=C.b.Z(d,v,s)
o.push(new A.bq(r,q,q,C.a7,q,q,q,q,q,q,q))}v=s+t[0].length
t=C.b.Z(d,s,v)
o.push(new A.bq(t,q,q,C.a7,q,q,q,q,q,q,D.dYL))}if(v<d.length)o.push(A.bA(q,q,q,q,q,q,q,q,q,q,C.b.aC(d,v)))
return A.eQ(A.bA(o,q,q,q,q,q,q,q,q,q,q),q,q,q,D.e2K,q)}}
B.anO.prototype={
A(d){var x=null
return new A.B(A1.l6,A.d(this.c,x,x,x,x,x,C.eJ,C.I,x,x),x)}}
B.a91.prototype={}
B.HJ.prototype={
tL(d,e,f,g,h,i,j,k,l,a0,a1){var x=this,w=a0==null?x.a:a0,v=i==null?x.b:i,u=d==null?x.c:d,t=k==null?x.d:k,s=l==null?x.e:l,r=a1==null?x.f:a1,q=g==null?x.r:g,p=h==null?x.x:h,o=f==null?x.y:f,n=e==null?x.z:e,m=j==null?x.Q:j
return new B.HJ(w,v,u,t,s,r,q,x.w,p,o,n,m)},
bWT(d,e){var x=null
return this.tL(x,x,x,d,x,e,x,x,x,x,x)},
aPo(d){var x=null
return this.tL(x,d,x,x,x,x,x,x,x,x,x)},
bWV(d,e){var x=null
return this.tL(x,x,x,x,x,x,x,x,d,x,e)},
bWS(d,e){var x=null
return this.tL(d,x,x,x,x,x,x,x,e,x,x)},
bWG(d){var x=null
return this.tL(x,x,d,x,x,x,x,x,x,x,x)},
bWN(d){var x=null
return this.tL(x,x,x,x,x,x,x,d,x,x,x)},
bWI(d){var x=null
return this.tL(x,x,x,x,d,x,x,x,x,x,x)},
bWU(d,e){var x=null
return this.tL(x,x,x,d,x,x,x,x,x,e,x)},
bWL(d){var x=null
return this.tL(x,x,x,x,x,x,d,x,x,x,x)},
bWP(d){var x=null
return this.tL(x,x,x,x,x,x,x,x,x,d,x)}}
B.avg.prototype={
If(d,e){var x,w,v,u=new A.aL(Date.now(),0,!1),t=new B.bcS(),s=A.n(t.$1(A.j5(u))),r=A.n(t.$1(A.kv(u)))
t=A.n(t.$1(A.Ba(u)))
x=this.f
w=x.a
v=A.G(w.Q,y.K)
v.push(new B.a91(s+":"+r+":"+t,d,e))
x.sB(0,w.bWL(v))},
QB(d){return this.If(d,"info")},
hS(){this.r=!0
var x=this.f
x.sB(0,x.a.bWP(!1))
this.QB("\u23f9\ufe0f Processamento interrompido pelo usu\xe1rio.")},
zM(d,e){return this.c2A(d,e)},
c2A(b8,b9){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7
var $async$zM=A.h(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b4=s.f
if(b4.a.a){x=1
break}h=B.ebR(b8)
g=A.a_(h).i("R<1>")
f=A.G(new A.R(h,new B.bcT(b9),g),g.i("K.E"))
h=f.length
if(h===0){x=1
break}s.r=!1
b4.sB(0,new B.HJ(!0,"","","",0,0,0,h,0,0,0,D.ac2))
s.QB("\ud83d\ude80 Iniciando processamento de "+f.length+" lei(s)...")
h=y.H,g=s.d,e=s.c,d=y.s,a0=y.U,a1=a0.i("K.E"),a2=s.b,a3=y.N,a4=y.Q,a5=s.a,a6=0
case 3:if(!(a7=f.length,a6<a7)){x=5
break}if(s.r){x=5
break}r=f[a6]
b4.sB(0,b4.a.bWT(a6,r.b+" ("+r.c+")"))
s.QB("\ud83d\udcd6 Processando: "+r.b+" ("+r.c+")")
q=null
u=7
x=10
return A.b(a5.$1(r),$async$zM)
case 10:q=c1
u=2
x=9
break
case 7:u=6
b5=t.pop()
s.If("\u274c Erro ao carregar artigos de "+r.c,"error")
a7=b4.a
b4.sB(0,a7.aPo(a7.z+1))
x=4
break
x=9
break
case 6:x=2
break
case 9:p=A.H(a3,a4)
u=12
x=15
return A.b(a2.$1(r),$async$zM)
case 15:p=c1
u=2
x=14
break
case 12:u=11
b6=t.pop()
s.QB("\u26a0\ufe0f Fallback: verifica\xe7\xe3o individual para "+r.c)
x=14
break
case 11:x=2
break
case 14:b4.sB(0,b4.a.bWV(0,J.aq(q)))
a9=0
case 16:if(!(a9<J.aq(q))){x=17
break}if(s.r){x=17
break}o=J.w(q,a9)
n=o.a;++a9
b4.sB(0,b4.a.bWS(n,a9))
b0=J.w(p,n)
b1=A.G(new A.R(D.c6o,new B.bcU(b0==null?C.q:b0),a0),a1)
a7=b1.length
if(a7===0){a7=b4.a
b4.sB(0,a7.bWG(a7.y+1))
s.If("\u23ed\ufe0f "+r.c+", "+A.n(n)+" [j\xe1 completo]","skip")
x=16
break}b2=0
case 18:if(!(b2<b1.length)){x=20
break}m=b1[b2]
if(s.r){x=20
break}b4.sB(0,b4.a.bWN(m))
u=22
l=o.b.length!==0?o.b:o.c
if(J.A(m,"sugerir_perguntas")){k=A.a([o.b.length!==0?o.b:o.c],d)
J.e4(k,o.e)
J.e4(k,o.d)
b3=k
l=new A.R(b3,new B.bcV(),A.a_(b3).i("R<1>")).a3(0,"\n\n")}x=25
return A.b(e.$4(m,l,n,r.b),$async$zM)
case 25:j=c1
if(J.x9(j).length===0){b3=A.aR("Resposta vazia")
throw A.y(b3)}x=26
return A.b(g.$4(r,n,m,j),$async$zM)
case 26:b3=b4.a
b4.sB(0,b3.bWI(b3.x+1))
s.If("\u2705 "+r.c+", "+A.n(n)+" ["+A.n(m)+"]","success")
u=2
x=24
break
case 22:u=21
b7=t.pop()
i=A.a2(b7)
b3=b4.a
b4.sB(0,b3.aPo(b3.z+1))
s.If("\u274c "+r.c+", "+A.n(n)+" ["+A.n(m)+"]: "+B.enN(i),"error")
x=24
break
case 21:x=2
break
case 24:x=27
return A.b(A.fT(C.qy,null,h),$async$zM)
case 27:case 19:b1.length===a7||(0,A.I)(b1),++b2
x=18
break
case 20:x=16
break
case 17:s.If("\u2705 "+r.c+" finalizado!","success")
case 4:++a6
x=3
break
case 5:b4.sB(0,b4.a.bWU(a7,!1))
s.QB("\ud83c\udf89 Processamento conclu\xeddo!")
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$zM,w)}}
B.Kh.prototype={
K(){return new B.aUb(A.au(y.N),new A.e8(0,!0,null,null,null,A.a([],y.g),$.ay()))}}
B.aUb.prototype={
gavh(){var x,w
this.a.toString
x=null
w=$.b1().b
w===$&&A.f()
w=w.gaN().e.a
w=w==null?null:w.r
w=w==null?null:w.z
x=w
return A.vf(x)},
p(){this.e.p()
this.a5()},
A(d){var x,w=null,v=B.ebR(this.a.c)
this.a.toString
x=$.dMF()
return A.by(w,C.M,A.x(A.a([D.fin,A.a0(new A.f5(x.f,new B.cYe(this,v),w,w,y.m),1)],y.p),C.j,w,C.d,C.e,0,C.i),w,w,w)},
brW(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(e.length===0)return C.b9
x=A.a_(e).i("aa<1,c>")
w=A.G(new A.aa(e,new B.cY3(),x),x.i("at.E"))
x=k.d
v=new A.R(w,x.gdH(x),A.a_(w).i("R<1>")).gD(0)
u=v===w.length
t=v>0&&!u
s=A.ah(C.a6,1)
r=A.r(8)
q=C.aY.j(0.3)
if(u)p=!0
else p=t&&j
o=y.p
q=A.a([A.aB(!1,j,!0,A.t(j,A.M(A.a([k.bgd(p),C.W,A.d(d,j,j,j,j,j,G.lB,j,j,j),C.bH,A.d(""+v+"/"+w.length,j,j,j,j,j,C.bA,j,j,j)],o),C.j,j,C.d,C.e,0,j,j),C.h,q,j,j,j,j,j,j,C.eh,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.cY4(k,u,w),j,j,j,j,j,j,j)],o)
for(n=0;n<e.length;++n){p=A.a([],o)
if(n>0)p.push(D.b1L)
m=I.dNZ(C.o,C.f,C.hD,j,C.pT,!0,x.k(0,e[n].a),C.dG)
l=e[n]
p.push(A.aB(!1,j,!0,new A.B(A0.jC,new A.aV(C.F,C.d,C.e,C.j,j,C.i,j,0,A.a([new A.ab(16,16,m,j),C.W,A.t(j,j,C.h,j,j,new A.u(l.f,j,j,j,j,j,C.ag),j,8,j,j,j,j,j,8),C.W,new A.aO(1,C.Q,A.d(l.b,j,1,C.w,j,j,P.pE,j,j,j),j),C.W,A.d(l.c,j,j,j,j,j,D.dYh,j,j,j)],o),j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.cY5(k,e,n),j,j,j,j,j,j,j))
C.c.v(q,p)}return A.t(j,A.x(q,C.j,j,C.d,C.e,0,C.i),C.a3,j,j,new A.u(C.x,j,s,r,j,j,C.k),j,j,j,j,j,j,j,j)},
bgd(d){return new A.ab(16,16,I.dNZ(C.o,C.f,C.hD,null,C.pT,!0,d,C.dG),null)},
ae1(d,e,f,g){var x=null,w=A.ah(C.a6,1),v=A.r(8)
return A.a0(A.t(x,A.x(A.a([A.ak(d,e,x,x,x,20),C.ad,A.d(""+f,x,x,x,x,x,D.dYb,x,x,x),A.d(g,x,x,x,x,x,C.bA,x,x,x)],y.p),C.j,x,C.d,C.e,0,C.i),C.h,x,x,new A.u(C.x,x,w,v,x,x,C.k),x,x,x,x,C.bg,x,x,x),1)},
awy(d,e,f){var x=null,w=y.p
return A.x(A.a([A.M(A.a([A.d(d,x,x,x,x,x,C.bA,x,x,x),A.d(e,x,x,x,x,x,C.bA,x,x,x)],w),C.j,x,C.ek,C.e,0,x,x),C.ad,A.dL(A.r(999),A.fq(C.aY,x,C.o,x,8,x,x,C.l.U(f,0,1),x),C.a3,x)],w),C.j,x,C.d,C.e,0,C.i)}}
B.apu.prototype={
p(){var x=this,w=x.au$
if(w!=null)w.W(0,x.gcW())
x.au$=null
x.a5()},
bf(){this.bU()
this.bT()
this.cX()}}
B.OH.prototype={
K(){var x=null,w=y.z
return new B.ai1(new A.c7(x,w),new A.c7(x,w),x,x)}}
B.ai1.prototype={
gea(){var x=this.d
if(x===$){this.a.toString
x=E.ewO()
this.d=x}return x},
gZs(){var x,w=$.aJ.aR$.x.h(0,this.e).gaw()
w.toString
x=y.x.a(w).gM(0)
return this.a.f.zK(new A.ae(0,0,0+x.a,0+x.b))},
ga4p(){var x=$.aJ.aR$.x.h(0,this.f).gaw()
x.toString
x=y.x.a(x).gM(0)
return new A.ae(0,0,0+x.a,0+x.b)},
Ik(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.u(0,C.O)){x=new A.cY(new Float64Array(16))
x.bQ(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.cY(new Float64Array(16))
w.bQ(a0)
w.dR(a1.a,a1.b,0,1)
v=B.e9m(w,d.ga4p())
if(d.gZs().ga82(0))return w
x=d.gZs()
u=d.ay
t=A.iQ()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.dR(q/2,o/2,0,1)
t.Ag(u)
t.dR(-q/2,-o/2,0,1)
u=new A.dF(new Float64Array(3))
u.ef(r,x,0)
u=t.kU(u)
q=new A.dF(new Float64Array(3))
q.ef(s,x,0)
q=t.kU(q)
x=new A.dF(new Float64Array(3))
x.ef(s,p,0)
x=t.kU(x)
s=new A.dF(new Float64Array(3))
s.ef(r,p,0)
s=t.kU(s)
r=new Float64Array(3)
new A.dF(r).bQ(u)
u=new Float64Array(3)
new A.dF(u).bQ(q)
q=new Float64Array(3)
new A.dF(q).bQ(x)
x=new Float64Array(3)
new A.dF(x).bQ(s)
s=r[0]
p=u[0]
o=q[0]
n=x[0]
m=Math.min(s,Math.min(p,Math.min(o,n)))
r=r[1]
u=u[1]
q=q[1]
x=x[1]
l=Math.min(r,Math.min(u,Math.min(q,x)))
k=Math.max(s,Math.max(p,Math.max(o,n)))
j=Math.max(r,Math.max(u,Math.max(q,x)))
x=new A.dF(new Float64Array(3))
x.ef(m,l,0)
u=new A.dF(new Float64Array(3))
u.ef(k,l,0)
s=new A.dF(new Float64Array(3))
s.ef(k,j,0)
r=new A.dF(new Float64Array(3))
r.ef(m,j,0)
q=new A.dF(new Float64Array(3))
q.bQ(x)
x=new A.dF(new Float64Array(3))
x.bQ(u)
u=new A.dF(new Float64Array(3))
u.bQ(s)
s=new A.dF(new Float64Array(3))
s.bQ(r)
i=new E.PK(q,x,u,s)
h=B.e7y(i,v)
if(h.u(0,C.O))return w
x=w.AG().a
u=x[0]
x=x[1]
g=a0.nL()
u-=h.a*g
x-=h.b*g
f=new A.cY(new Float64Array(16))
f.bQ(a0)
s=new A.dF(new Float64Array(3))
s.ef(u,x,0)
f.ML(s)
e=B.e7y(i,B.e9m(f,d.ga4p()))
if(e.u(0,C.O))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.cY(new Float64Array(16))
x.bQ(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.cY(new Float64Array(16))
s.bQ(a0)
r=new A.dF(new Float64Array(3))
r.ef(u,x,0)
s.ML(r)
return s},
ahx(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.cY(new Float64Array(16))
x.bQ(d)
return x}w=q.gea().a.nL()
x=q.ga4p()
v=q.gZs()
u=q.ga4p()
t=q.gZs()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.az(s,t.ax,t.at)/w
x=new A.cY(new Float64Array(16))
x.bQ(d)
x.mX(r,r,r,1)
return x},
bBi(d,e,f){var x,w,v,u
if(e===0){x=new A.cY(new Float64Array(16))
x.bQ(d)
return x}w=this.gea().mQ(f)
x=new A.cY(new Float64Array(16))
x.bQ(d)
v=w.a
u=w.b
x.dR(v,u,0,1)
x.Ag(-e)
x.dR(-v,-u,0,1)
return x},
a0m(d){var x
A:{x=!0
if(D.flh===d){x=!1
break A}if(D.IR===d){this.a.toString
break A}if(D.AR===d||d==null){this.a.toString
break A}x=null}return x},
aC2(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.IR
else return D.AR},
bE_(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.f()
w=x.r
if(w!=null&&w.a!=null){x.b_(0)
x=v.y
x.sB(0,x.a)
x=v.r
if(x!=null)x.a.W(0,v.ga0J())
v.r=null}x=v.z
x===$&&A.f()
w=x.r
if(w!=null&&w.a!=null){x.b_(0)
x=v.z
x.sB(0,x.a)
x=v.w
if(x!=null)x.a.W(0,v.ga0P())
v.w=null}v.Q=v.ch=null
v.at=v.gea().a.nL()
v.as=v.gea().mQ(d.b)
v.ax=v.ay},
bE1(d){var x,w,v,u,t,s,r=this,q=r.gea().a.nL(),p=r.x=d.c,o=r.gea().mQ(p),n=r.ch
if(n===D.AR)n=r.ch=r.aC2(d)
else if(n==null){n=r.aC2(d)
r.ch=n}if(!r.a0m(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gea().sB(0,r.ahx(r.gea().a,n*d.d/q))
x=r.gea().mQ(p)
n=r.gea()
w=r.gea().a
v=r.as
v.toString
n.sB(0,r.Ik(w,x.an(0,v)))
u=r.gea().mQ(p)
p=r.as
p.toString
if(!B.dTe(p).u(0,B.dTe(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gea().sB(0,r.bBi(r.gea().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.eDS(n,o)}n=r.as
n.toString
s=o.an(0,n)
r.gea().sB(0,r.Ik(r.gea().a,s))
r.as=r.gea().mQ(p)
break}r.a.toString},
bDY(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.W(0,l.ga0J())
x=l.w
if(x!=null)x.a.W(0,l.ga0P())
x=l.y
x===$&&A.f()
x.sB(0,x.a)
x=l.z
x===$&&A.f()
x.sB(0,x.a)
x=l.ch
if(!l.a0m(x)){l.Q=null
return}A:{if(D.AR===x){x=d.a.a
if(x.gel()<50){l.Q=null
return}w=l.gea().a.AG().a
v=w[0]
w=w[1]
l.a.toString
u=A.Wu(0.0000135,v,x.a,0)
l.a.toString
t=A.Wu(0.0000135,w,x.b,0)
x=x.gel()
l.a.toString
s=B.e7K(x,0.0000135,10)
x=u.gzD()
r=t.gzD()
q=y.L
p=q.i("ho<bv.T>")
o=l.y
l.r=new A.b2(o,new A.ho(new A.iJ(C.mT),new A.b_(new A.v(v,w),new A.v(x,r),q),p),p.i("b2<bv.T>"))
o.e=A.cA(0,0,C.l.ac(s*1000),0,0)
o.af(0,l.ga0J())
l.y.ce(0)
break A}if(D.IR===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gea().a.nL()
l.a.toString
m=A.Wu(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.e7K(w,0.0000135,0.1)
x=m.jc(0,s)
w=y.t
v=w.i("ho<bv.T>")
r=l.z
l.w=new A.b2(r,new A.ho(new A.iJ(C.mT),new A.b_(n,x,w),v),v.i("b2<bv.T>"))
r.e=A.cA(0,0,C.l.ac(s*1000),0,0)
r.af(0,l.ga0P())
l.z.ce(0)
break A}break A}},
by4(d){var x,w,v,u,t,s,r,q=this,p=d.geH(),o=d.gbx(d)
if(y.V.b(d)){x=d.gdK(d)===C.fL
if(x)q.a.toString
if(x){q.a.toString
x=o.ag(0,d.giX())
w=d.giX()
v=A.IW(d.gdZ(d),null,w,x)
if(!q.a0m(D.AR)){q.a.toString
return}u=q.gea().mQ(p)
t=q.gea().mQ(p.an(0,v))
q.gea().sB(0,q.Ik(q.gea().a,t.an(0,u)))
q.a.toString
return}if(d.giX().b===0)return
x=d.giX()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.X.b(d))s=d.gi5(d)
else return
q.a.toString
if(!q.a0m(D.IR))return
u=q.gea().mQ(p)
q.gea().sB(0,q.ahx(q.gea().a,s))
r=q.gea().mQ(p)
q.gea().sB(0,q.Ik(q.gea().a,r.an(0,u)))
q.a.toString},
btW(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.f()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.W(0,r.ga0J())
r.r=null
q=r.y
q.sB(0,q.a)
return}q=r.gea().a.AG().a
x=q[0]
q=q[1]
w=r.gea()
v=r.gea().a
u=r.gea()
t=r.r
s=t.b
t=t.a
w.sB(0,r.Ik(v,u.mQ(s.ar(0,t.gB(t))).an(0,r.gea().mQ(new A.v(x,q)))))},
bvx(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.f()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.W(0,s.ga0P())
s.w=null
r=s.z
r.sB(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.ar(0,r.gB(r))
r=s.gea().a.nL()
x=s.gea()
v=s.x
v===$&&A.f()
u=x.mQ(v)
s.gea().sB(0,s.ahx(s.gea().a,w/r))
t=s.gea().mQ(s.x)
s.gea().sB(0,s.Ik(s.gea().a,t.an(0,u)))},
bwM(){this.l(new B.cgj())},
a2(){var x=this,w=null
x.a7()
x.y=A.cs(w,w,w,1,w,x)
x.z=A.cs(w,w,w,1,w,x)
x.gea().af(0,x.gaDs())},
b4(d){this.bh(d)
this.a.toString
return},
p(){var x=this,w=x.y
w===$&&A.f()
w.p()
w=x.z
w===$&&A.f()
w.p()
x.gea().W(0,x.gaDs())
x.a.toString
w=x.gea()
w.a1$=$.ay()
w.Y$=0
x.b5R()},
A(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gea().a
w=u.a.w
v=new B.aMl(w,u.e,C.t,!0,x,t,t)
return A.w2(C.ix,A.cN(C.bC,v,C.D,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,u.gbDX(),u.gbDZ(),u.gbE0(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.v(0,-0.005)),u.f,t,t,t,t,t,u.gby3(),t)}}
B.aMl.prototype={
A(d){var x=this,w=A.L5(x.w,new A.hl(x.c,x.d),null,null,x.r,!0)
return A.pi(w,x.e,null)}}
B.ahB.prototype={
R(){return"_GestureType."+this.b}}
B.aoT.prototype={
bf(){this.bU()
this.bT()
this.fX()},
p(){var x=this,w=x.bO$
if(w!=null)w.W(0,x.gfN())
x.bO$=null
x.a5()}}
var z=a.updateTypes(["C(H5)","~()","T(AV)","AV(c,v)","~([C?])","a9<~>()","Sk(D)","OH(D,aD)","v(AV)","nP(D,HJ,m?)","~(yk)","~(Eh)","~(t2)","~(mC)","mr(U<c,@>)","a9<L<mr>>(qB)","a9<U<c,ck<c>>>(qB)","a9<c>(c,c,c,c)","a9<~>(qB,c,c,c)"])
B.b1z.prototype={
$1(d){var x
if(y.j.b(d)){x=J.bC(d,new B.b1A(),y.N).bE(0,new B.b1B())
x=A.G(x,x.$ti.i("K.E"))}else x=B.TJ(d).length===0?C.r:A.a([B.TJ(d)],y.s)
return x},
$S:350}
B.b1A.prototype={
$1(d){var x,w
if(y.f.b(d)){x=J.P(d)
w=x.h(d,"texto")
x=B.TJ(w==null?x.h(d,"caput"):w)}else x=B.TJ(d)
return x},
$S:24}
B.b1B.prototype={
$1(d){return d.length!==0},
$S:1}
B.dJ3.prototype={
$1(d){return d.length!==0},
$S:1}
B.dJ4.prototype={
$1(d){var x=d.a,w=this.a,v=w.a
if(!(x===v&&d.b===w.b))x=x===w.b&&d.b===v
else x=!0
return x},
$S:z+0}
B.dJ9.prototype={
$2(d,e){var x=A.b9(d,null),w=A.b9(e,null)
if(x!=null&&w!=null)return C.m.ab(x,w)
return C.b.ab(d,e)},
$S:66}
B.dJ5.prototype={
$1(d){var x=this.a
return x.k(0,d.a)&&x.k(0,d.b)},
$S:z+0}
B.dJ6.prototype={
$1(d){var x=this.a
return d.a===x||d.b===x},
$S:z+0}
B.dJa.prototype={
$2(d,e){var x=this.a.h(0,d)
if(x==null)x="Art. "+d
return new B.AV(d,x,e,d===this.b)},
$S:z+3}
B.dJd.prototype={
$1(d){var x=this.a
return 20+C.m.U(x-d,0,x)*80/2},
$S:216}
B.dJ2.prototype={
$2(d,e){var x,w,v,u=this.a.$1(d.length)
for(x=this.b,w=this.c,v=0;v<d.length;++v)x.push(w.$2(d[v],new A.v(e,u+v*80)))},
$S:1483}
B.dJb.prototype={
$1(d){return new A.R(A.a([d.c,d.b],y.s),new B.dJc(),y.U).a3(0,"\n")},
$S:1484}
B.dJc.prototype={
$1(d){return d.length!==0},
$S:1}
B.dJ7.prototype={
$1(d){return d.b===this.a},
$S:z+0}
B.dJ8.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.dAq.prototype={
$1(d){return C.b.q(d)},
$S:7}
B.dAr.prototype={
$1(d){return d.length!==0},
$S:1}
B.dAs.prototype={
$0(){return""},
$S:40}
B.bXr.prototype={
$0(){return A.dv(this.a)},
$S:0}
B.cZV.prototype={
$0(){return this.a.f=A.bg(J.w(this.b.a,"grafo-banner-dismissed"))==="1"},
$S:0}
B.cZW.prototype={
$0(){var x=this.b
x.e=B.eNz(this.a.a,x.a.f,this.c)
x.d=!1},
$S:0}
B.cZX.prototype={
$0(){return this.a.f=!0},
$S:0}
B.cZS.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.cZT.prototype={
$1(d){return new B.Sk(this.a,null)},
$S:z+6}
B.cZU.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.cZR(x))},
$S:12}
B.cZR.prototype={
$0(){return this.a.r=null},
$S:0}
B.d_0.prototype={
$1(d){return d.c.a},
$S:z+2}
B.d_1.prototype={
$1(d){return d.c.b},
$S:z+2}
B.d__.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=Math.max(j,a1.b),h=l.c,g=Math.max(h,a1.d),f=(i-j)/2,e=(g-h)/2,d=new B.d_2(f,e)
h=A.H(y.N,y.q)
for(j=l.d,x=j.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
h.m(0,u.a,d.$1(u))}w=l.a
h=A.a([A.cW(0,A.Bq(w.gbNn(),A.dn(w.gPX(),new B.cZY(w,j,h),k,k)),k,0,0,0)],y.p)
for(j=x.length,v=0;v<x.length;x.length===j||(0,A.I)(x),++v){t=x[v]
s=t.c
r=t.d
q=r?C.o:C.x
p=new A.ap(12,12)
o=r?C.o:C.a6
n=r?2:1
m=new A.ap(12,12)
r=r?C.f:C.a5
h.push(new A.dV(s.a+f,s.b+e,k,k,k,k,new A.h0(A.aB(!1,new A.aC(m,m,m,m),!0,new A.B(S.xY,A.d(t.b,k,k,k,k,k,new A.o(!0,r,k,k,k,k,11,C.E,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.cZZ(w,t),k,k,k,k,k,k,k),C.T,!1,0,q,k,k,k,new A.bf(new A.aC(p,p,p,p),new A.as(o,n,C.C,-1)),!0,C.h,C.G,k,k),k))}return new B.OH(D.b64,new A.ab(i,g,new A.aN(C.V,k,C.a0,C.t,h,k),k),3,0.3,k)},
$S:z+7}
B.d_2.prototype={
$1(d){var x=d.c
return new A.v(x.a+this.a+34,x.b+this.b+15)},
$S:z+8}
B.cZY.prototype={
$2(d,e){var x=null,w=this.a.gPX().x
w===$&&A.f()
return A.eO(x,x,x,new B.aOC(this.b.b,this.c,w,x),C.aZ)},
$S:122}
B.cZZ.prototype={
$0(){return this.a.b8V(this.b)},
$S:0}
B.ca2.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
B.ca1.prototype={
$0(){var x=this.a
return x.l(new B.ca0(x,this.b))},
$S:0}
B.ca0.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dJU.prototype={
$1(d){return d.d===this.a.b},
$S:192}
B.bcS.prototype={
$1(d){return C.b.aM(C.m.n(d),2,"0")},
$S:32}
B.bcT.prototype={
$1(d){return this.a.k(0,d.a)},
$S:192}
B.bcU.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
B.bcV.prototype={
$1(d){return d.length!==0},
$S:1}
B.bcN.prototype={
$1(d){return d.a.length!==0},
$S:1486}
B.bcP.prototype={
$1(d){return A.n(d)},
$S:24}
B.cYe.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.a
$.aJ.p1$.push(new B.cY8(h))
x=e.w
w=x>0?C.l.ac(e.r/x*100):0
v=e.f
u=v>0?C.l.ac(e.e/v*100):0
t=y.p
s=A.a([],t)
r=e.a
q=!r
if(q){p=this.b
o=A.i2(i,i,i,i,i,i,i,i,i,i,i,C.a5,i,i,i,i,i,i,i,i,i,i,i,i,A9.t3,i)
o=A.a([A.M(A.a([D.b8P,A.dw(A.d(C.c.cH(p,new B.cY9(h))?"Desmarcar todas":"Selecionar todas",i,i,i,i,i,i,i,i,i),i,i,i,new B.cYa(h,p),i,o)],t),C.j,i,C.ek,C.e,0,i,i),C.y],t)
for(n=A.a_(p).i("R<1>"),m=n.i("K.E"),l=0;l<5;++l){k=D.aew[l]
j=A.G(new A.R(p,new B.cYb(k),n),m)
C.c.v(o,A.a([h.brW(k.a,j),C.y],t))}o.push(C.N)
C.c.v(s,o)}if(q){p=h.d
o=p.a===0||!h.gavh()?i:new B.cYc(h,this.b)
p=p.a
n=p!==1?"s":""
s.push(H.d1(D.bxg,i,A.d("Iniciar ("+p+" selecionada"+n+")",i,i,i,i,i,i,i,i,i),o,A.bU(C.o,i,i,i,i,C.f,i,K.jL,i,i,new A.bf(A.r(8),C.z),i,i,i)))}else{h.a.toString
p=$.dMF()
s.push(H.d1(D.bqg,i,L.axS,p.gc7_(),A.bU(C.cK,i,i,i,i,C.f,i,K.jL,i,i,new A.bf(A.r(8),C.z),i,i,i)))}if(!h.gavh()&&q)C.c.v(s,A.a([C.N,D.en0],t))
if(!q||e.x>0||e.z>0||e.y>0)C.c.v(s,A.a([C.aK,A.M(A.a([h.ae1(C.d1,C.bv,e.x,"Gerados"),C.W,h.ae1(X.dn,C.o,e.y,"J\xe1 existentes"),C.W,h.ae1(C.DG,C.ct,e.z,"Erros")],t),C.j,i,C.d,C.e,0,i,i)],t))
if(r){r=A.ah(C.a6,1)
q=A.r(8)
p=A.a([A.M(A.a([Ab.Hy,C.P,A.a0(A.d(e.b,i,1,C.w,i,i,M.Tg,i,i,i),1)],t),C.j,i,C.d,C.e,0,i,i)],t)
o=e.c
if(o.length!==0){n=y.R
o=A.a([D.dU7,A.bA(i,i,i,i,i,i,i,i,i,D.e69,o)],n)
m=e.d
if(m.length!==0)C.c.v(o,A.a([D.dTm,A.bA(i,i,i,i,i,i,i,i,i,C.TA,m)],n))
C.c.v(p,A.a([C.y,A.eQ(A.bA(o,i,i,i,i,i,i,i,i,i,i),i,i,i,C.bA,i)],t))}p.push(C.y)
p.push(h.awy("Lei atual",""+e.e+"/"+v+" ("+u+"%)",u/100))
p.push(C.y)
p.push(h.awy("Progresso geral",""+e.r+"/"+x+" ("+w+"%)",w/100))
C.c.v(s,A.a([C.aK,A.t(i,A.x(p,C.n,i,C.d,C.e,0,C.i),C.h,i,i,new A.u(C.x,i,r,q,i,i,C.k),i,i,i,i,C.af,i,i,i)],t))}x=e.Q.length
if(x!==0){v=A.ah(C.a6,1)
r=A.r(8)
C.c.v(s,A.a([C.aK,A.t(i,A.x(A.a([A.t(i,D.efX,C.h,i,i,D.aKL,i,i,i,i,C.l7,i,i,1/0),new A.ab(i,256,A.jm(!0,i,h.e,new B.cYd(e),x,i,i,i,C.bg,i,i,C.A),i)],t),C.n,i,C.d,C.e,0,C.i),C.a3,i,i,new A.u(C.x,i,v,r,i,i,C.k),i,i,i,i,i,i,i,i)],t))}s.push(C.bn)
return A.bo(!0,i,s,i,i,C.af,i,i,C.A,!1)},
$S:z+9}
B.cY8.prototype={
$1(d){var x=this.a.e,w=x.f
if(w.length!==0){w=C.c.gd_(w).Q
w.toString
x.eP(w)}},
$S:5}
B.cYa.prototype={
$0(){var x=this.a
return x.l(new B.cY7(x,this.b))},
$S:0}
B.cY7.prototype={
$0(){var x=this.b,w=new A.aa(x,new B.cY6(),A.a_(x).i("aa<1,c>")).dd(0)
x=this.a.d
if(w.cH(0,x.gdH(x)))x.a6(0)
else{x.a6(0)
x.v(0,w)}},
$S:0}
B.cY6.prototype={
$1(d){return d.a},
$S:589}
B.cY9.prototype={
$1(d){return this.a.d.k(0,d.a)},
$S:192}
B.cYb.prototype={
$1(d){return d.d===this.a.b},
$S:192}
B.cYc.prototype={
$0(){var x,w=this.a
w.a.toString
x=$.dMF()
return x.zM(this.b,A.cm(w.d,y.N))},
$S:0}
B.cYd.prototype={
$2(d,e){var x,w=null,v=this.a.Q[e]
switch(v.c){case"success":x=C.bv
break
case"error":x=C.ct
break
case"skip":x=C.a2
break
default:x=C.a5
break}return new A.B(Aa.CW,A.eQ(A.bA(A.a([A.bA(w,w,w,w,w,w,w,w,w,C.bN,"["+v.a+"] "),A.bA(w,w,w,w,w,w,w,w,w,w,v.b)],y.R),w,w,w,w,w,w,w,w,w,w),w,w,w,A.af(w,w,x,w,w,w,w,w,"monospace",w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w),w)},
$S:80}
B.cY3.prototype={
$1(d){return d.a},
$S:589}
B.cY4.prototype={
$0(){var x=this.a
return x.l(new B.cY2(x,this.b,this.c))},
$S:0}
B.cY2.prototype={
$0(){var x=this.c,w=this.a.d
if(this.b)w.kQ(x)
else w.v(0,x)},
$S:0}
B.cY5.prototype={
$0(){var x=this.a
return x.l(new B.cY1(x,this.b,this.c))},
$S:0}
B.cY1.prototype={
$0(){var x=this.a.d,w=this.b,v=this.c
if(x.k(0,w[v].a))x.H(0,w[v].a)
else x.E(0,w[v].a)},
$S:0}
B.cgj.prototype={
$0(){},
$S:0};(function aliases(){var x=B.apu.prototype
x.b6z=x.p
x=B.aoT.prototype
x.b5R=x.p})();(function installTearOffs(){var x=a._static_1,w=a.installStaticTearOff,v=a.installInstanceTearOff,u=a._instance_0u,t=a._instance_1u
x(B,"dUl","ek6",14)
x(B,"eLR","bcM",15)
x(B,"eLS","bcO",16)
w(B,"eLT",4,null,["$4"],["bcQ"],17,0)
w(B,"eLU",4,null,["$4"],["bcR"],18,0)
var s
v(s=B.amk.prototype,"gbNn",0,0,null,["$1","$0"],["aKl","aKk"],4,0,0)
u(s,"gbp6","PA",5)
u(B.avg.prototype,"gc7_","hS",1)
t(s=B.ai1.prototype,"gbDZ","bE_",10)
t(s,"gbE0","bE1",11)
t(s,"gbDX","bDY",12)
t(s,"gby3","by4",13)
u(s,"ga0J","btW",1)
u(s,"ga0P","bvx",1)
u(s,"gaDs","bwM",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.Q,[B.mr,B.qB,B.AV,B.H5,B.hs,B.a66,B.aur,B.bhT,B.a91,B.HJ,B.avg])
w(A.bV,[B.b1z,B.b1A,B.b1B,B.dJ3,B.dJ4,B.dJ5,B.dJ6,B.dJd,B.dJb,B.dJc,B.dJ7,B.dJ8,B.dAq,B.dAr,B.cZT,B.d_0,B.d_1,B.d_2,B.dJU,B.bcS,B.bcT,B.bcU,B.bcV,B.bcN,B.bcP,B.cYe,B.cY8,B.cY6,B.cY9,B.cYb,B.cY3])
w(A.cI,[B.dJ9,B.dJa,B.dJ2,B.d__,B.cZY,B.cYd])
w(A.ci,[B.dAs,B.bXr,B.cZV,B.cZW,B.cZX,B.cZS,B.cZU,B.cZR,B.cZZ,B.ca2,B.ca1,B.ca0,B.cYa,B.cY7,B.cYc,B.cY4,B.cY2,B.cY5,B.cY1,B.cgj])
w(A.Z,[B.afj,B.anO,B.aMl])
w(A.Y,[B.Kl,B.Sk,B.Kh,B.OH])
w(A.a6,[B.apu,B.aL8,B.aUb,B.aoT])
v(B.amk,B.apu)
v(B.aOC,A.ke)
v(B.ai1,B.aoT)
v(B.ahB,A.f6)
x(B.apu,A.es)
x(B.aoT,A.ir)})()
A.bE(b.typeUniverse,JSON.parse('{"Sk":{"Y":[],"m":[]},"afj":{"Z":[],"m":[]},"Kl":{"Y":[],"m":[]},"amk":{"a6":["Kl"]},"aOC":{"b5":[]},"aL8":{"a6":["Sk"]},"anO":{"Z":[],"m":[]},"Kh":{"Y":[],"m":[]},"aUb":{"a6":["Kh"]},"OH":{"Y":[],"m":[]},"ai1":{"a6":["OH"]},"aMl":{"Z":[],"m":[]}}'))
var y=(function rtii(){var x=A.J
return{J:x("mr"),A:x("aur"),S:x("q<H5>"),d:x("q<mr>"),T:x("q<a66>"),R:x("q<fU>"),a:x("q<qB>"),n:x("q<AV>"),v:x("q<fe>"),g:x("q<fO>"),s:x("q<c>"),o:x("q<bq>"),p:x("q<m>"),z:x("c7<a6<Y>>"),C:x("L<mr>"),j:x("L<@>"),K:x("a91"),P:x("U<c,@>"),f:x("U<@,@>"),h:x("U<c,ck<c>>"),e:x("aa<c,c>"),w:x("d4"),q:x("v"),X:x("B7"),V:x("uB"),F:x("pG"),x:x("av"),Q:x("ck<c>"),N:x("c"),L:x("b_<v>"),t:x("b_<T>"),m:x("f5<HJ>"),O:x("R<H5>"),U:x("R<c>"),B:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aUN=new A.E(0.30196078431372547,0.1411764705882353,0.1411764705882353,0.1411764705882353,C.p)
D.aKL=new A.u(D.aUN,null,Y.JI,null,null,null,C.k)
D.aUq=new A.E(0.5019607843137255,0.2,0.2,0.2,C.p)
D.b1L=new A.hL(1,null,null,null,D.aUq,null)
D.b5o=new A.O(20,0,20,24)
D.b5x=new A.O(20,12,20,0)
D.b64=new A.O(240,240,240,240)
D.ac2=x([],A.J("q<a91>"))
D.b7r=new B.HJ(!1,"","","",0,0,0,0,0,0,0,D.ac2)
D.en2=new A.F("Selecione as leis",null,G.lB,null,null,null,C.w,null,1,null,null)
D.b8P=new A.aO(1,C.Q,D.en2,null)
D.bqg=new A.a4(N.a2h,16,null,null,null,null)
D.bsn=new A.a4(Q.i_,20,C.o,null,null,null)
D.bnv=new A.ag(58240,"MaterialIcons",!1)
D.btO=new A.a4(D.bnv,40,A6.YW,null,null,null)
D.bxg=new A.a4(C.dM,16,null,null,null,null)
D.c6o=x(["explicacao","exemplo","termos","sugerir_perguntas"],y.s)
D.b_1=new B.hs("1","2","A lei anterior do art. 1\xba encontra no art. 2\xba a regra da lei penal no tempo e da lei posterior mais ben\xe9fica.")
D.aZS=new B.hs("1","3","A lei excepcional ou tempor\xe1ria \xe9 a exce\xe7\xe3o que continua valendo para o fato praticado durante a vig\xeancia dela.")
D.aZE=new B.hs("1","12","A legalidade do art. 1\xba tamb\xe9m vale para a lei especial, que recebe as regras gerais do C\xf3digo.")
D.aZT=new B.hs("1","14","S\xf3 h\xe1 crime consumado ou tentado quando os elementos da defini\xe7\xe3o legal anterior se re\xfanem.")
D.aZL=new B.hs("2","3","Os dois tratam da lei no tempo: o art. 2\xba beneficia com a lei nova melhor e o art. 3\xba preserva a lei tempor\xe1ria.")
D.aZN=new B.hs("2","4","Para saber qual lei vale no tempo, o art. 4\xba fixa o momento do crime na a\xe7\xe3o ou omiss\xe3o.")
D.aZO=new B.hs("3","4","O fato precisa ter sido praticado durante a vig\xeancia da lei tempor\xe1ria, e o art. 4\xba diz quando o crime se considera praticado.")
D.b_8=new B.hs("4","6","Tempo e lugar do crime andam juntos: o art. 4\xba fixa o quando e o art. 6\xba fixa o onde.")
D.aZX=new B.hs("4","13","O resultado pode vir depois da a\xe7\xe3o, e o art. 13 decide se esse resultado \xe9 imput\xe1vel a quem agiu.")
D.aZJ=new B.hs("4","14","O momento da a\xe7\xe3o importa para separar execu\xe7\xe3o, tentativa e consuma\xe7\xe3o.")
D.aZU=new B.hs("5","6","A territorialidade do art. 5\xba depende do lugar do crime definido no art. 6\xba.")
D.b_0=new B.hs("5","7","O art. 5\xba \xe9 a regra do territ\xf3rio e o art. 7\xba lista quando a lei brasileira alcan\xe7a crime no estrangeiro.")
D.b_3=new B.hs("5","8","Quando a lei brasileira alcan\xe7a fato com pena j\xe1 cumprida fora, o art. 8\xba manda atenuar ou computar.")
D.aZY=new B.hs("5","9","A senten\xe7a estrangeira pode produzir efeitos no Brasil quando a lei brasileira tamb\xe9m alcan\xe7a o caso.")
D.aZI=new B.hs("6","7","Se o lugar do crime \xe9 o estrangeiro, quem decide o alcance da lei brasileira \xe9 o art. 7\xba.")
D.aZM=new B.hs("7","8","Crime no estrangeiro alcan\xe7ado pelo art. 7\xba pode j\xe1 ter pena cumprida l\xe1 fora, tratada no art. 8\xba.")
D.aZQ=new B.hs("7","9","Extraterritorialidade e senten\xe7a estrangeira tratam do mesmo fato julgado ou pun\xedvel fora do Brasil.")
D.aZW=new B.hs("8","9","Pena cumprida e senten\xe7a estrangeira s\xe3o os dois efeitos do julgamento fora do Brasil dentro do pa\xeds.")
D.aZV=new B.hs("10","11","Prazo e fra\xe7\xe3o de pena s\xe3o contas do tempo: o art. 10 conta o prazo e o art. 11 despreza a fra\xe7\xe3o.")
D.b_9=new B.hs("10","16","O arrependimento posterior tem prazo at\xe9 o recebimento da den\xfancia ou da queixa, contado pela regra do art. 10.")
D.b_a=new B.hs("11","14","A redu\xe7\xe3o da tentativa gera fra\xe7\xe3o de pena, e o art. 11 diz quais fra\xe7\xf5es n\xe3o entram na conta.")
D.aZR=new B.hs("11","16","A redu\xe7\xe3o do arrependimento posterior tamb\xe9m passa pela regra das fra\xe7\xf5es n\xe3o comput\xe1veis.")
D.aZP=new B.hs("12","18","As regras gerais do C\xf3digo, como dolo e culpa do art. 18, valem para a lei especial sem disposi\xe7\xe3o diversa.")
D.b_b=new B.hs("13","14","Sem rela\xe7\xe3o de causalidade com o resultado, n\xe3o se fecha o crime consumado do art. 14.")
D.b_7=new B.hs("13","15","Impedir o resultado no arrependimento eficaz corta a imputa\xe7\xe3o que o art. 13 ligaria ao agente.")
D.b_2=new B.hs("13","18","Causa do resultado e dolo ou culpa decidem juntos se o resultado \xe9 imput\xe1vel.")
D.b_4=new B.hs("13","19","Resultado que agrava a pena s\xf3 \xe9 imputado a quem o causou ao menos culposamente.")
D.aZH=new B.hs("14","15","Desistir na execu\xe7\xe3o ou impedir o resultado separa a tentativa pun\xedvel dos atos j\xe1 praticados.")
D.b_c=new B.hs("14","17","A tentativa do art. 14 n\xe3o se pune quando o crime imposs\xedvel do art. 17 aparece.")
D.b_6=new B.hs("14","18","Consuma\xe7\xe3o e tentativa dependem do dolo ou da culpa com que o agente atuou.")
D.aZG=new B.hs("15","16","Desist\xeancia e arrependimento eficaz v\xeam antes do resultado, arrependimento posterior vem depois dele.")
D.aZF=new B.hs("16","20","Reparar o dano reduz a pena, mas erro sobre elemento do tipo pode excluir o dolo antes disso.")
D.b__=new B.hs("17","20","Meio ineficaz, objeto impr\xf3prio e erro sobre elemento do tipo s\xe3o caminhos diferentes para n\xe3o punir como crime consumado.")
D.aZZ=new B.hs("18","19","O resultado agravante exige ao menos culpa, ligando dolo e culpa do art. 18 \xe0 agrava\xe7\xe3o do art. 19.")
D.aZK=new B.hs("18","20","Erro sobre elemento do tipo exclui o dolo e pode deixar s\xf3 a culpa, se prevista em lei.")
D.b_5=new B.hs("19","20","Agrava\xe7\xe3o pelo resultado e erro sobre o tipo decidem at\xe9 onde a culpa do agente alcan\xe7a.")
D.cjC=x([D.b_1,D.aZS,D.aZE,D.aZT,D.aZL,D.aZN,D.aZO,D.b_8,D.aZX,D.aZJ,D.aZU,D.b_0,D.b_3,D.aZY,D.aZI,D.aZM,D.aZQ,D.aZW,D.aZV,D.b_9,D.b_a,D.aZR,D.aZP,D.b_b,D.b_7,D.b_2,D.b_4,D.aZH,D.b_c,D.b_6,D.aZG,D.aZF,D.b__,D.aZZ,D.aZK,D.b_5],A.J("q<hs>"))
D.dTg=new A.bq("Este mapa mostra como os artigos desta lei ",null,null,C.a7,null,null,null,null,null,null,null)
D.dTJ=new A.bq("se citam entre si",null,null,C.a7,null,null,null,null,null,null,C.en)
D.dUd=new A.bq(". Cada ponto \xe9 um artigo e as setas mostram refer\xeancias cruzadas. Toque em qualquer artigo para ver os detalhes da conex\xe3o.",null,null,C.a7,null,null,null,null,null,null,null)
D.clu=x([D.dTg,D.dTJ,D.dUd],y.R)
D.fp1=new B.anO("Este artigo n\xe3o cita outros dispositivos.",null)
D.crD=x([D.fp1],y.p)
D.PJ=x([],y.d)
D.fp2=new B.anO("Nenhum artigo cita este dispositivo.",null)
D.cxx=x([D.fp2],y.p)
D.dzG=new A.X("Constitui\xe7\xe3o","constituicao")
D.dvC=new A.X("C\xf3digos","codigo")
D.dvt=new A.X("Estatutos","estatuto")
D.dAw=new A.X("Leis Especiais","lei-especial")
D.dvL=new A.X("Previdenci\xe1rio","previdenciario")
D.aew=x([D.dzG,D.dvC,D.dvt,D.dAw,D.dvL],A.J("q<+(c,c)>"))
D.d9F={"1":0,"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"8":7,"9":8,"10":9,"11":10,"12":11,"13":12,"14":13,"15":14,"16":15,"17":16,"18":17,"19":18,"20":19}
D.G9=new A.a1(D.d9F,["Anterioridade da Lei","Lei penal no tempo","Lei excepcional ou tempor\xe1ria","Tempo do crime","Territorialidade","Lugar do crime","Extraterritorialidade","Pena cumprida no estrangeiro","Efic\xe1cia de senten\xe7a estrangeira","Contagem de prazo","Fra\xe7\xf5es n\xe3o comput\xe1veis da pena","Legisla\xe7\xe3o especial","Rela\xe7\xe3o de causalidade","Crime consumado e tentado","Desist\xeancia volunt\xe1ria e arrependimento eficaz","Arrependimento posterior","Crime imposs\xedvel","Crime doloso e culposo","Agrava\xe7\xe3o pelo resultado","Erro sobre elementos do tipo"],A.J("a1<c,c>"))
D.dOW=new A.ab(24,24,L.a3w,null)
D.dP3=new A.ab(32,32,Z.Os,null)
D.dT9=new A.bq(" \xe0 direita. Toque em um artigo ligado para ver o motivo da conex\xe3o.",null,null,C.a7,null,null,null,null,null,null,null)
D.dTl=new A.bq(" faz refer\xeancia direta ao ",null,null,C.a7,null,null,null,null,null,null,null)
D.dTm=new A.bq(", ",null,null,C.a7,null,null,null,null,null,null,null)
D.dTx=new A.bq(" \xe0 esquerda e ",null,null,C.a7,null,null,null,null,null,null,null)
D.ava=new A.bq("O ",null,null,C.a7,null,null,null,null,null,null,null)
D.dTI=new A.bq("quem cita ele",null,null,C.a7,null,null,null,null,null,null,C.en)
D.dTU=new A.bq(" menciona o ",null,null,C.a7,null,null,null,null,null,null,null)
D.dU3=new A.bq("quem ele cita",null,null,C.a7,null,null,null,null,null,null,C.en)
D.dU7=new A.bq("Artigo: ",null,null,C.a7,null,null,null,null,null,null,null)
D.aXE=new A.E(0.7019607843137254,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dWB=new A.o(!0,D.aXE,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Zy=new A.E(0.6,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dXt=new A.o(!0,D.Zy,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYb=new A.o(!0,C.a5,null,null,null,null,20,C.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYh=new A.o(!0,C.a2,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aTH=new A.E(0.6,0.9921568627450981,0.8784313725490196,0.2784313725490196,C.p)
D.dYL=new A.o(!0,C.a5,D.aTH,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Zh=new A.E(0.8,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dZX=new A.o(!0,D.Zh,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e_g=new A.o(!0,C.o,null,null,null,null,16,C.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2K=new A.o(!0,D.Zy,null,null,null,null,12,null,C.bw,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e69=new A.o(!0,C.a5,null,null,null,null,null,C.aN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eca=new A.F("Trecho da men\xe7\xe3o:",null,W.py,null,null,null,null,null,null,null,null)
D.ed_=new A.F("\ud83d\udca1 O que isso significa?",null,F.avC,null,null,null,null,null,null,null,null)
D.efX=new A.F("Log de atividade",null,O.axz,null,null,null,null,null,null,null,null)
D.dZ7=new A.o(!0,D.Zh,null,null,null,null,14,C.aN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehi=new A.F("Nenhuma conex\xe3o encontrada",null,D.dZ7,null,null,null,null,null,null,null,null)
D.en0=new A.F("Gera\xe7\xe3o restrita a conta administrativa, igual ao acesso pelas Fun\xe7\xf5es do admin em Estudos Jur\xeddicos.",null,C.bA,null,null,null,null,null,null,null,null)
D.fin=new B.afj("Gerar Explica\xe7\xf5es (IA)","IA gera explica\xe7\xf5es artigo por artigo",null,null)
D.AR=new B.ahB(0,"pan")
D.IR=new B.ahB(1,"scale")
D.flh=new B.ahB(2,"rotate")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"f_E","ei5",()=>A.V("art(?:igo)?\\.?\\s*(\\d+[\\.\\d]*(?:-[A-Z])?(?:\xba|\xb0)?)",!1,!1,!1,!1))
x($,"eTZ","dMF",()=>{var w=A.FJ(D.b7r)
return new B.avg(B.eLR(),B.eLS(),B.eLT(),B.eLU(),w)})})()};
(a=>{a["A/HbxmFNSaEWxm+ovvA/cgSljgo="]=a.current})($__dart_deferred_initializers__);