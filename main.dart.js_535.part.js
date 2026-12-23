((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,E,P,G,Q,R,S,H,T,U,V,W,I,X,Y,B={
Sj(d){var x=d==null?null:C.b.u(J.a7(d))
return x==null?"":x},
e5a(d,e,f,g,h){return new B.m2(f,d,h,g,e)},
e5c(d){return B.e5b(d)},
e5b(d){var x,w,v=new B.aZk(),u=J.R(d),t=u.h(d,"numero")
if(t==null)t=u.h(d,"artigo")
t=B.Sj(t==null?u.h(d,"numero_artigo"):t)
x=B.Sj(u.h(d,"caput"))
w=u.h(d,"texto")
return new B.m2(t,x,B.Sj(w==null?u.h(d,"conteudo"):w),v.$1(u.h(d,"paragrafos")),v.$1(u.h(d,"incisos")))},
eaz(d,e,f,g,h,i){return new B.q0(e,f,g,i,h,d)},
dYa(d){var x=C.b.cE(d,A.W("^art\\.?\\s*",!1,!1,!1,!1),""),w=A.W("[\xba\xb0]",!0,!1,!1,!1)
return C.b.u(A.aa(x,w,""))},
evd(d){var x,w,v,u,t,s,r=A.a([],y.s)
for(x=$.e39().iT(0,d),x=new A.ot(x.a,x.b,x.c),w=y.F;x.q();){v=x.d
u=(v==null?w.a(v):v).b[1]
u.toString
t=A.W("[\xba\xb0]",!0,!1,!1,!1)
u=A.aa(u,t,"")
t=A.W("\\.+$$",!0,!1,!1,!1)
s=A.aa(u,t,"")
if(!C.c.k(r,s))r.push(s)}return r},
dZx(d,e){var x,w,v,u,t,s=A.W("art(?:igo)?\\.?\\s*"+A.SE(e)+"[\xba\xb0]?",!1,!1,!1,!1).bD(d)
if(s==null)return""
x=Math.max(0,s.b.index-60)
w=d.length
v=Math.min(w,s.gcK(0)+60)
u=C.b.Y(d,x,v)
t=x>0?"\u2026":""
w=v<w?"\u2026":""
return t+u+w},
exX(b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5="^art\\.?\\s*",b6=y.N,b7=A.I(b6,y.J),b8=A.I(b6,b6)
if(c1)for(x=D.Fk.gbP(D.Fk),x=x.gR(x);x.q();){w=x.gC(x)
v=w.a
u=A.ff(v,b4,b4)<=9?"\xba":""
w=w.b
b7.m(0,v,new B.m2("Art. "+v+u,w,w,C.u,C.u))
b8.m(0,v,b7.h(0,v).a)}for(x=J.aj(b9);x.q();){w=x.gC(x)
v=w.a
u=A.W(b5,!1,!1,!1,!1)
u=A.h9(v,u,"",0)
t=A.W("[\xba\xb0]",!0,!1,!1,!1)
s=C.b.u(A.aa(u,t,""))
if(s.length!==0){u=A.W("^\\d",!0,!1,!1,!1)
u=!u.b.test(s)}else u=!0
if(u)continue
r=b7.h(0,s)
if(r==null||w.c.length>r.c.length)b7.m(0,s,w)
b8.m(0,s,C.b.S(v,"Art")?v:"Art. "+s)}q=c0==null?b4:B.dYa(c0)
p=A.a([],y.S)
o=A.ay(b6)
for(x=new A.eZ(b7,b7.r,b7.e),w=y.s,v=y.U;x.q();){u=x.d
t=u.a
n=A.W(b5,!1,!1,!1,!1)
t=A.h9(t,n,"",0)
n=A.W("[\xba\xb0]",!0,!1,!1,!1)
m=C.b.u(A.aa(t,n,""))
for(u=B.evd(new A.Y(A.a([u.c,u.b],w),new B.dvq(),v).a3(0,"\n")),t=u.length,l=0;l<u.length;u.length===t||(0,A.J)(u),++l){k=u[l]
if(k!==m&&b7.U(0,k)){p.push(new B.FS(m,k,""))
o.v(0,A.a([m,k],w))}}}if(c1)for(l=0;l<36;++l){j=D.cfZ[l]
if(!C.c.aT(p,new B.dvr(j)))p.push(new B.FS(j.a,j.b,j.c))
o.v(0,A.a([j.a,j.b],w))}i=A.ay(b6)
x=q==null
v=!x
if(v){i.E(0,q)
for(u=p.length,l=0;l<p.length;p.length===u||(0,A.J)(p),++l){h=p[l]
t=h.a
if(t===q)i.E(0,h.b)
if(h.b===q)i.E(0,t)}}else if(c1)i.v(0,D.Fk.gbT(D.Fk))
else i.v(0,o)
g=new B.dvw()
u=i.$ti.i("Y<1>")
f=A.G(new A.Y(i,b7.gjj(b7),u),u.i("M.E"))
C.c.by(f,g)
u=y.O
t=u.i("M.E")
if(x)e=A.G(new A.Y(p,new B.dvs(i),u),t)
else e=A.G(new A.Y(p,new B.dvt(q),u),t)
d=new B.dvx(b8,q)
a0=A.a([],y.n)
if(v&&b7.U(0,q)){x=A.ay(b6)
for(v=e.length,l=0;u=e.length,l<u;e.length===v||(0,A.J)(e),++l){h=e[l]
if(h.b===q)x.E(0,h.a)}v=A.ay(b6)
for(l=0;l<e.length;e.length===u||(0,A.J)(e),++l){h=e[l]
if(h.a===q)v.E(0,h.b)}u=x.nt(0,v)
a1=A.G(u,A.N(u).c)
C.c.by(a1,g)
u=x.dd(v)
a2=A.G(u,A.N(u).c)
C.c.by(a2,g)
x=v.dd(x)
a3=A.G(x,A.N(x).c)
C.c.by(a3,g)
x=A.a([q],w)
C.c.v(x,a1)
w=new B.dvp(new B.dvA(Math.max(a2.length,Math.max(x.length,a3.length))),a0,d)
w.$2(a2,12)
w.$2(x,142)
w.$2(a3,272)}else{a4=Math.max(1,Math.min(3,C.l.fP(Math.sqrt(f.length))))
for(a5=0;a5<f.length;++a5)a0.push(d.$2(f[a5],new A.v(C.m.a2(a5,a4)*160+20,C.m.kh(a5,a4)*80+20)))}a6=new B.dvy()
a7=A.I(b6,y.A)
for(b6=f.length,x=y.T,l=0;l<f.length;f.length===b6||(0,A.J)(f),++l){a8=f[l]
w=b7.h(0,a8)
w.toString
v=b8.h(0,a8)
if(v==null)v="Art. "+a8
u=A.a([],x)
for(t=C.c.gR(e),n=new A.jn(t,new B.dvu(a8));n.q();){a9=t.gC(0)
b0=a9.a
b1=b8.h(0,b0)
if(b1==null)b1="Art. "+b0
b2=b7.h(0,b0)
if((b2==null?b4:b2.b.length!==0)===!0)b2=b7.h(0,b0).b
else{b2=b7.h(0,b0)
b2=b2==null?b4:b2.c
b2=B.dV6(b2==null?"":b2)}a9=a9.c
if(!(a9.length!==0)){a9=b7.h(0,b0)
a9.toString
a9=B.dZx(a6.$1(a9),a8)}u.push(new B.a4q(b0,b1,b2,a9))}t=A.a([],x)
for(n=C.c.gR(e),a9=new A.jn(n,new B.dvv(a8));a9.q();){b0=n.gC(0)
b1=b0.b
b2=b8.h(0,b1)
if(b2==null)b2="Art. "+b1
b3=b7.h(0,b1)
if((b3==null?b4:b3.b.length!==0)===!0)b3=b7.h(0,b1).b
else{b3=b7.h(0,b1)
b3=b3==null?b4:b3.c
b3=B.dV6(b3==null?"":b3)}b0=b0.c
t.push(new B.a4q(b1,b2,b3,b0.length!==0?b0:B.dZx(a6.$1(w),b1)))}a7.m(0,a8,new B.asr(a8,v,u,t))}return new B.be5(a0,e,a7)},
dV6(d){return new A.a8(A.a(d.split("\n"),y.s),new B.dnn(),y.e).f1(0,new B.dno(),new B.dnp())},
aWq(d){return B.etw(d)},
etw(d){var x=0,w=A.l(y.C),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aWq=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=D.OA
x=1
break}m=$.bb().b
m===$&&A.f()
s=m
u=4
r=A.a([],y.d)
q=0,m=y.P
case 7:if(!(q<2000)){x=9
break}x=10
return A.b(s.a1(d).aI(0,"numero,caput,texto,paragrafos,incisos").mC(q,q+999).aJ(0,C.hg),$async$aWq)
case 10:p=f
o=J.dp(p,m)
l=o
J.ev(r,new A.a8(l,B.dGp(),A.eS(l).i("a8<aU.E,m2>")))
if(J.at(o)<1000){x=9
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
return A.b(s.a1(d).aI(0,"*").bR(500).aJ(0,C.hg),$async$aWq)
case 11:p=f
n=p
m=J.dp(n,y.P)
l=A.N(m).i("a8<aU.E,m2>")
m=A.G(new A.a8(m,B.dGp(),l),l.i("as.E"))
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$aWq,w)},
egh(d,e,f,g,h){return new B.IX(f,h,g,d,e,null)},
dYg(d){var x,w,v=A.a([],y.a)
for(x=A.a0(d).i("Y<1>"),w=0;w<5;++w)C.c.v(v,new A.Y(d,new B.dwb(D.acK[w]),x))
return v},
e8R(d){var x,w
if(d instanceof A.tF){x=d.b
if(y.f.b(x)&&J.x(x,"error")!=null)return A.n(J.x(x,"error"))
w=d.c
return w==null?"Erro "+d.a:w}if(d instanceof A.D2)return d.a
return C.b.cE(A.n(d),"Bad state: ","")},
b9k(d){return B.e8N(d)},
e8N(d){var x=0,w=A.l(y.C),v,u,t,s,r,q,p,o
var $async$b9k=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:p=$.bb().b
p===$&&A.f()
u=A.a([],y.d)
t=d.e,s=y.P,r=0
case 3:if(!(r<2000)){x=5
break}o=J
x=6
return A.b(p.a1(t).aI(0,"numero,caput,texto,incisos,paragrafos").mC(r,r+999).aJ(0,C.hg),$async$b9k)
case 6:q=o.dp(f,s)
C.c.v(u,new A.a8(q,B.dGp(),A.N(q).i("a8<aU.E,m2>")).bC(0,new B.b9l()))
if(q.gD(q)<1000){x=5
break}case 4:r+=1000
x=3
break
case 5:v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$b9k,w)},
b9m(d){return B.e8O(d)},
e8O(d){var x=0,w=A.l(y.h),v,u,t,s,r,q,p,o,n,m,l,k
var $async$b9m=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:n=$.bb().b
n===$&&A.f()
u=y.N
t=y.B
s=A.I(u,y.Q)
m=r=y.j
l=J
k=r
x=3
return A.b(n.it("contar_cache_por_lei",A.a4(["p_tabela",d.e],u,t),t).aJ(0,C.hg),$async$b9m)
case 3:m,t=l.dp(k.a(f),y.P),n=A.N(t),t=new A.b_(t,t.gD(t),n.i("b_<aU.E>")),n=n.i("aU.E")
case 4:if(!t.q()){x=5
break}q=t.d
if(q==null)q=n.a(q)
p=J.R(q)
o=p.h(q,"modos_cached")
q=p.h(q,"artigo_numero")
q=q==null?null:C.b.u(J.a7(q))
if(q==null)q=""
s.m(0,q,r.b(o)?J.bC(o,new B.b9n(),u).dc(0):A.ay(u))
x=4
break
case 5:v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$b9m,w)},
b9o(d,e,f,g){return B.e8P(d,e,f,g)},
e8P(d,e,f,g){var x=0,w=A.l(y.N),v,u,t,s,r,q
var $async$b9o=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:q=$.bb().b
q===$&&A.f()
u=q.gaL().e.a
if(u==null)throw A.y(A.aT("Entre na sua conta para gerar explica\xe7\xf5es."))
q=q.ax
q===$&&A.f()
t=y.N
s=A.a4(["Authorization","Bearer "+u.c],t,t)
x=3
return A.b(q.jK("assistente-juridica",A.a4(["mode",d,"artigoTexto",e,"artigoNumero",f,"leiNome",g],t,t),s).aJ(0,O.C5),$async$b9o)
case 3:r=i.a
if(y.f.b(r)){q=J.R(r)
if(q.h(r,"error")!=null)throw A.y(A.aT(A.n(q.h(r,"error"))))
v=B.Sj(q.h(r,"reply"))
x=1
break}v=""
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$b9o,w)},
b9p(d,e,f,g){return B.e8Q(d,e,f,g)},
e8Q(d,e,f,g){var x=0,w=A.l(y.H),v,u
var $async$b9p=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:u=$.bb().b
u===$&&A.f()
v=y.N
x=2
return A.b(u.a1("artigo_ai_cache").ez(0,A.a4(["tabela_codigo",d.e,"numero_artigo",e,"tipo",f,"conteudo",g],v,v)).aJ(0,C.hg),$async$b9p)
case 2:return A.j(null,w)}})
return A.k($async$b9p,w)},
ega(d){return new B.IT(d,null)},
m2:function m2(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aZk:function aZk(){},
aZl:function aZl(){},
aZm:function aZm(){},
q0:function q0(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
A0:function A0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
FS:function FS(d,e,f){this.a=d
this.b=e
this.c=f},
hd:function hd(d,e,f){this.a=d
this.b=e
this.c=f},
a4q:function a4q(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
asr:function asr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
be5:function be5(d,e,f){this.a=d
this.b=e
this.c=f},
dvq:function dvq(){},
dvr:function dvr(d){this.a=d},
dvw:function dvw(){},
dvs:function dvs(d){this.a=d},
dvt:function dvt(d){this.a=d},
dvx:function dvx(d,e){this.a=d
this.b=e},
dvA:function dvA(d){this.a=d},
dvp:function dvp(d,e,f){this.a=d
this.b=e
this.c=f},
dvy:function dvy(){},
dvz:function dvz(){},
dvu:function dvu(d){this.a=d},
dvv:function dvv(d){this.a=d},
dnn:function dnn(){},
dno:function dno(){},
dnp:function dnp(){},
adp:function adp(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bSw:function bSw(d){this.a=d},
IX:function IX(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
akn:function akn(d,e){var _=this
_.d=!0
_.e=null
_.f=!1
_.r=null
_.w=$
_.y=_.x=!0
_.z=!1
_.ce$=d
_.au$=e
_.c=_.a=null},
cPK:function cPK(d,e){this.a=d
this.b=e},
cPL:function cPL(d,e,f){this.a=d
this.b=e
this.c=f},
cPM:function cPM(d){this.a=d},
cPH:function cPH(d,e){this.a=d
this.b=e},
cPI:function cPI(d){this.a=d},
cPJ:function cPJ(d){this.a=d},
cPG:function cPG(d){this.a=d},
cPQ:function cPQ(){},
cPR:function cPR(){},
cPP:function cPP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cPS:function cPS(d,e){this.a=d
this.b=e},
cPN:function cPN(d,e,f){this.a=d
this.b=e
this.c=f},
cPO:function cPO(d,e){this.a=d
this.b=e},
aLY:function aLY(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
R3:function R3(d,e){this.c=d
this.a=e},
aIy:function aIy(){this.d="citado-por"
this.c=this.a=null},
c4V:function c4V(d){this.a=d},
c4U:function c4U(d,e){this.a=d
this.b=e},
c4T:function c4T(d,e){this.a=d
this.b=e},
alR:function alR(d,e){this.c=d
this.a=e},
dwb:function dwb(d){this.a=d},
a7f:function a7f(d,e,f){this.a=d
this.b=e
this.c=f},
Gr:function Gr(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
atc:function atc(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=!1},
b9q:function b9q(){},
b9r:function b9r(d){this.a=d},
b9s:function b9s(d){this.a=d},
b9t:function b9t(){},
b9l:function b9l(){},
b9n:function b9n(){},
IT:function IT(d,e){this.c=d
this.a=e},
aRn:function aRn(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
cOb:function cOb(d,e){this.a=d
this.b=e},
cO5:function cO5(d){this.a=d},
cO7:function cO7(d,e){this.a=d
this.b=e},
cO4:function cO4(d,e){this.a=d
this.b=e},
cO3:function cO3(){},
cO6:function cO6(d){this.a=d},
cO8:function cO8(d){this.a=d},
cO9:function cO9(d,e){this.a=d
this.b=e},
cOa:function cOa(d){this.a=d},
cO0:function cO0(){},
cO1:function cO1(d,e,f){this.a=d
this.b=e
this.c=f},
cO_:function cO_(d,e,f){this.a=d
this.b=e
this.c=f},
cO2:function cO2(d,e,f){this.a=d
this.b=e
this.c=f},
cNZ:function cNZ(d,e,f){this.a=d
this.b=e
this.c=f},
anv:function anv(){},
bg9(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.am(0,e)
w=f.am(0,e)
return e.ad(0,w.oH(A.aA(x.tz(w)/t,0,1)))},
eae(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.am(0,q),o=e.b,n=o.am(0,q),m=e.d,l=m.am(0,q),k=p.tz(n),j=n.tz(n),i=p.tz(l),h=l.tz(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bg9(d,q,o),B.bg9(d,o,x),B.bg9(d,x,m),B.bg9(d,m,q)]
v=A.ec()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bl()},
dUg(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dVL(d,e){var x,w,v,u,t,s,r=new A.cQ(new Float64Array(16))
r.bN(d)
r.ky(r)
x=e.a
w=e.b
v=new A.dy(new Float64Array(3))
v.eb(x,w,0)
v=r.kS(v)
u=e.c
t=new A.dy(new Float64Array(3))
t.eb(u,w,0)
t=r.kS(t)
w=e.d
s=new A.dy(new Float64Array(3))
s.eb(u,w,0)
s=r.kS(s)
u=new A.dy(new Float64Array(3))
u.eb(x,w,0)
u=r.kS(u)
x=new A.dy(new Float64Array(3))
x.bN(v)
w=new A.dy(new Float64Array(3))
w.bN(t)
v=new A.dy(new Float64Array(3))
v.bN(s)
t=new A.dy(new Float64Array(3))
t.bN(u)
return new E.Op(x,w,v,t)},
dU5(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.M,w=0;w<4;++w){v=r[w]
u=B.eae(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.v(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.v(x.a,t)}return B.dFq(x)},
dFq(d){return new A.v(A.dst(C.l.aO(d.a,9)),A.dst(C.l.aO(d.b,9)))},
eoN(d,e){if(d.t(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.G:C.C},
Nk:function Nk(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
ag4:function ag4(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.ep$=f
_.bQ$=g
_.c=_.a=null},
caG:function caG(){},
aJL:function aJL(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
afE:function afE(d,e){this.a=d
this.b=e},
amU:function amU(){}},D,Z,A_,A0,A1,F,A2,A3,A4,A5,A6,A7,A8,A9,K,Aa,Ab,Ac,Ad,Ae
J=c[1]
A=c[0]
C=c[2]
L=c[290]
M=c[671]
N=c[470]
O=c[544]
E=c[123]
P=c[679]
G=c[97]
Q=c[675]
R=c[480]
S=c[323]
H=c[242]
T=c[549]
U=c[523]
V=c[682]
W=c[513]
I=c[516]
X=c[324]
Y=c[528]
B=a.updateHolder(c[6],B)
D=c[672]
Z=c[524]
A_=c[312]
A0=c[678]
A1=c[676]
F=c[677]
A2=c[262]
A3=c[309]
A4=c[673]
A5=c[645]
A6=c[416]
A7=c[385]
A8=c[681]
A9=c[258]
K=c[287]
Aa=c[680]
Ab=c[683]
Ac=c[684]
Ad=c[547]
Ae=c[674]
B.m2.prototype={}
B.q0.prototype={}
B.A0.prototype={}
B.FS.prototype={}
B.hd.prototype={}
B.a4q.prototype={}
B.asr.prototype={}
B.be5.prototype={}
B.adp.prototype={
A(d){var x=null,w=A.Z(new A.c_(C.ac,x,x,A.aR(!1,C.D,!0,x,A.au(!1,x,!0,M.zB,C.au,!0,x,x,x,x,x,x,x,x,x,x,x,new B.bSw(d),x,x,x,x,x,x,x),C.h,C.aH,0,x,x,C.au,x,x,C.O),x),1),v=y.p,u=A.a([A.d(this.c,x,1,C.v,x,x,A3.Hj,C.K,x,x)],v),t=this.d
if(t!=null&&t.length!==0)u.push(A.d(t,x,1,C.v,x,x,C.bt,C.K,x,x))
u=A.w(u,C.j,x,C.ak,C.e,0,C.i)
t=this.e
return A.q(x,A.cj(!1,new A.bd(C.hy,new A.B(C.cn,A.K(A.a([w,new A.bQ(1,C.am,u,x),A.Z(new A.c_(C.aP,x,x,t==null?S.mB:t,x),1)],v),C.j,x,C.d,C.e,0,x,x),x),x),C.W,!0),C.h,x,x,A2.lC,x,x,x,x,x,x,x,x)}}
B.IX.prototype={
M(){return new B.akn(null,null)}}
B.akn.prototype={
gP_(){var x,w=this,v=w.w
if(v===$){x=A.cp(null,A7.iJ,null,1,null,w)
w.w!==$&&A.ba()
w.w=x
v=x}return v},
aHT(d){var x,w,v=this
if(d!=null)v.x=d
if(!v.x||v.z||!v.y){x=v.gP_()
x.b0(0)
w=x.x
w===$&&A.f()
if(w===0)x.sB(0,0.25)}else{x=v.gP_()
w=x.r
if(!(w!=null&&w.a!=null))x.h4(0)}},
aHS(){return this.aHT(null)},
b7(){var x,w=this
w.bK()
x=w.c
x.toString
w.y=A.ky(x).a
x=w.c
x.toString
w.z=A.af(x,C.aV,y.w).w.ax
w.aHS()},
a0(){this.a6()
this.OZ()},
p(){this.gP_().p()
this.b3W()},
OZ(){return this.bdL()},
bdL(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$OZ=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k={}
x=3
return A.b(A.bk(),$async$OZ)
case 3:j=e
if(s.c!=null)s.l(new B.cPK(s,j))
r=s.a
q=r.r
if(q==null)q=D.OA
k.a=q
p=r.c
r=r.f
o=C.b.u(p==null?"":p).toUpperCase()
n=A.bg(B.dYa(r==null?"":r),null)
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
return A.b(B.aWq(r),$async$OZ)
case 10:h.a=e
u=2
x=9
break
case 7:u=6
i=t.pop()
k.a=D.OA
x=9
break
case 6:x=2
break
case 9:case 5:if(s.c==null){x=1
break}s.l(new B.cPL(k,s,m))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$OZ,w)},
OE(){var x=0,w=A.l(y.H),v=this
var $async$OE=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:v.l(new B.cPM(v))
x=3
return A.b(A.bk(),$async$OE)
case 3:x=2
return A.b(e.aQ("String","grafo-banner-dismissed","1"),$async$OE)
case 2:return A.j(null,w)}})
return A.k($async$OE,w)},
b64(d){var x=this,w=null,v=x.e,u=v==null?w:v.c.h(0,d.a)
if(u==null)return
x.l(new B.cPH(x,d))
v=x.c
v.toString
A.d6(C.H,C.B.j(0.3),new B.cPI(u),w,v,!0,!0,!0,w,w,!1,!1,y.H).fk(new B.cPJ(x))},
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
if(i&&k.a.length!==0){w=C.aH.j(0.6)
r=A.p(999)
q=k.b.length
w=A.q(l,A.d(x?""+k.a.length+" arts \xb7 "+q+" conex\xf5es":""+q+" conex\xf5es",l,l,l,l,l,C.bt,l,l,l),C.h,l,l,new A.u(w,l,l,r,l,l,C.k),l,l,l,l,C.eV,l,l,l)}else w=l
r=y.p
w=A.a([new B.adp("Grafo de Conex\xf5es",j,w,l)],r)
if(!m.f&&!m.d&&i&&k.a.length!==0){j=C.o.j(0.1)
q=A.ab(C.o.j(0.2),1)
p=A.p(12)
o=A.Z(A.eK(A.bu(x?D.chP:A.a([A.bu(l,l,l,l,l,l,l,l,l,l,"Este mapa mostra s\xf3 o "+t+": "),D.dOd,D.dO3,D.dOz,D.dNG],y.R),l,l,l,l,l,l,l,l,l,l),l,l,l,D.dUt,l),1)
n=C.aH.j(0.6)
w.push(A.q(l,A.K(A.a([D.bpm,C.S,o,A.aR(!1,C.D,!0,l,A.au(!1,l,!0,D.dJy,C.au,!0,l,l,l,l,l,l,l,l,l,l,l,m.gblr(),l,l,l,l,l,l,l),C.h,n,0,l,l,C.au,l,l,C.O)],r),C.n,l,C.d,C.e,0,l,l),C.h,l,l,new A.u(j,l,q,p,l,l,C.k),l,l,l,A4.Lf,C.b5,l,l,l))}if(m.d)j=C.eF
else if(!i||k.a.length===0||s)j=new A.B(Ae.a_j,A.w(A.a([D.bqQ,C.y,D.ebp,C.N,A.d(x?"Este artigo n\xe3o cita outros dispositivos, ou a lei n\xe3o possui refer\xeancias cruzadas detectadas.":"O "+t+" n\xe3o cita outro artigo e nenhum artigo cita ele nas refer\xeancias detectadas.",l,l,l,l,l,Q.auY,C.K,l,l)],r),C.j,l,C.ak,C.e,0,C.i),l)
else{j=A.a([A.cW(0,m.bvZ(k),l)],r)
if(m.r==null){i=C.w.j(0.9)
r=A.ab(C.a2.j(0.5),1)
q=A.p(999)
j.push(A.bj(l,A.aZ(A.q(l,A.d(x?"Toque em um artigo para ver suas conex\xf5es":"Toque em um artigo ligado ao "+t,l,l,l,l,l,C.bt,l,l,l),C.h,l,l,new A.u(i,l,r,q,l,l,C.k),l,l,l,l,A6.ZQ,l,l,l),l,l,l),l,l,0,0,12,l))}j=new A.aO(C.U,l,C.a1,C.r,j,l)}w.push(A.Z(j,1))
return A.bP(l,C.R,A.w(w,C.j,l,C.d,C.e,0,C.i),l,l,l)},
bvZ(d){var x=d.a,w=A.a0(x).i("a8<1,S>")
return A.dO(new B.cPP(this,new A.a8(x,new B.cPQ(),w).j3(0,C.pR)+180,new A.a8(x,new B.cPR(),w).j3(0,C.pR)+100,d))}}
B.aLY.prototype={
aH(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
$.aG()
x=A.b0()
x.r=C.a2.j(0.55).gB(0)
for(w=a6.a,v=a6.b,u=0;u<w;u+=20)for(t=0;t<v;t+=20)a5.aZ(new A.v(u,t),1,x)
$.aG()
s=A.b0()
s.r=C.o.gB(0)
s.c=2
s.b=C.bd
r=A.b0()
r.r=C.o.gB(0)
for(w=this.b,v=w.length,q=y.v,p=-this.d*13,o=this.c,n=0;n<w.length;w.length===v||(0,A.J)(w),++n){m=w[n]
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
if(a3>a2)a5.bI(new A.v(i+h*a2,f+e*a2),new A.v(i+h*a3,f+e*a3),s)
a1+=13}i=$.aG()
f=A.a([],q)
a4=new A.bR(i.r,C.ao,null,null,f)
f.push(new A.cN(j,g))
a4.dk()
j-=h*10
i=-e*5
e=g-e*10
h*=5
g=new A.bf(j+i,e+h)
f.push(g)
a0=a4.f
if(a0!=null)g.cQ(a0)
a4.dk()
j=new A.bf(j-i,e-h)
f.push(j)
i=a4.f
if(i!=null)j.cQ(i)
a4.dk()
j=new A.dJ()
f.push(j)
i=a4.f
if(i!=null)j.cQ(i)
a4.dk()
a5.br(a4,r)}},
cT(d){return d.d!==this.d||d.b!==this.b||d.c!==this.c}}
B.R3.prototype={
M(){return new B.aIy()}}
B.aIy.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.a.c,q=A.af(d,C.Z,y.w).w,p=A.q(s,s,C.h,s,s,new A.u(C.a0.j(0.2),s,s,A.p(999),s,s,C.k),s,4,s,A1.Cn,s,s,s,40),o=A.Z(A.d(r.b,s,1,C.v,s,s,D.dUO,s,s,s),1),n=C.aH.j(0.6),m=y.p
n=A.K(A.a([o,A.aR(!1,C.D,!0,s,A.au(!1,s,!0,D.dJC,C.au,!0,s,s,s,s,s,s,s,s,s,s,s,new B.c4V(d),s,s,s,s,s,s,s),C.h,n,0,s,s,C.au,s,s,C.O)],m),C.j,s,C.d,C.e,0,s,s)
o=r.c
x=r.d
w=A.K(A.a([t.asq("citado-por","\xc9 citado por",o.length),C.bG,t.asq("cita","Cita",x.length)],m),C.j,s,C.d,C.e,0,s,s)
if(t.d==="citado-por")if(o.length===0)o=D.ctH
else{x=A.a([],m)
for(v=o.length,u=0;u<o.length;o.length===v||(0,A.J)(o),++u)C.c.v(x,A.a([t.avO(o[u],!0),C.y],m))
o=x}else if(x.length===0)o=D.cnP
else{o=A.a([],m)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.J)(x),++u)C.c.v(o,A.a([t.avO(x[u],!1),C.y],m))}return A.q(s,A.w(A.a([p,new A.B(D.b2L,n,s),new A.B(F.a__,w,s),A.Z(A.bv(!0,s,o,s,s,D.b2F,s,s,C.C,!1),1)],m),C.j,s,C.d,C.e,0,C.i),C.h,s,s,A0.Va,s,q.a.b*0.8,s,s,s,s,s,s)},
asq(d,e,f){var x=null,w=this.d===d,v=w?C.o:C.aH.j(0.5),u=A.p(12),t=A.p(12),s=f>0?" ("+f+")":""
return A.Z(A.aR(!1,C.D,!0,u,A.au(!1,t,!0,new A.B(C.iL,A.d(e+s,x,x,x,x,x,A.ad(x,x,w?C.f:C.a0,x,x,x,x,x,x,x,x,12,x,x,C.a_,x,x,!0,x,x,x,x,x,x,x,x),C.K,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.c4U(this,d),x,x,x,x,x,x,x),C.h,v,0,x,x,x,x,x,C.O),1)},
avO(d,e){var x,w,v,u,t,s=null,r=this.a.c,q=e?C.aH.j(0.4):C.o.j(0.1),p=A.ab(e?C.a2.j(0.5):C.o.j(0.2),1),o=A.p(12),n=e?C.eL:C.kR,m=d.b,l=y.p
n=A.a([A.K(A.a([A.al(n,e?C.a0:C.o,s,s,s,14),C.Q,A.d(m,s,s,s,s,s,F.Ae,s,s,s)],l),C.j,s,C.d,C.e,0,s,s)],l)
x=d.d
if(x.length!==0){w=C.R.j(0.6)
v=A.ab(C.a2.j(0.3),1)
u=A.p(8)
C.c.v(n,A.a([C.y,A.q(s,A.w(A.a([D.e6o,C.af,this.bLR(x,e?r.a:d.a)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.u(w,s,v,u,s,s,C.k),s,s,s,C.xU,P.a_v,s,s,s)],l))}n.push(C.y)
x=C.o.j(0.05)
w=A.ab(C.o.j(0.1),1)
v=A.p(8)
u=y.R
t=r.b
n.push(A.q(s,A.w(A.a([D.e7a,C.af,A.eK(e?A.bu(A.a([D.at3,A.bu(s,s,s,s,s,s,s,s,s,C.eA,m),D.dNS,A.bu(s,s,s,s,s,s,s,s,s,C.eA,t),A.bu(s,s,s,s,s,s,s,s,s,s,". Isso significa que o conte\xfado do "+m+" depende ou complementa o que est\xe1 disposto no "+t+". Para compreens\xe3o completa, ambos devem ser lidos em conjunto.")],u),s,s,s,s,s,s,s,s,s,s):A.bu(A.a([D.at3,A.bu(s,s,s,s,s,s,s,s,s,C.eA,t),D.dOp,A.bu(s,s,s,s,s,s,s,s,s,C.eA,m),A.bu(s,s,s,s,s,s,s,s,s,s," em seu texto. Isso indica que o conte\xfado do "+t+" se baseia, remete ou condiciona algo ao que est\xe1 previsto no "+m+".")],u),s,s,s,s,s,s,s,s,s,s),s,s,s,D.dR7,s)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.u(x,s,w,v,s,s,C.k),s,s,s,C.xU,C.kO,s,s,s))
n.push(C.y)
m=d.c
n.push(new A.B(C.xU,A.d(m.length===0?"Sem texto dispon\xedvel":m,s,s,s,s,s,D.dS5,s,s,s),s))
return A.q(s,A.w(n,C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.u(q,s,p,o,s,s,C.k),s,s,s,s,C.b5,s,s,s)},
bLR(d,e){var x,w,v,u,t,s,r,q=null,p=A.W("(art(?:igo)?\\.?\\s*"+A.SE(e)+"[\xba\xb0]?)",!1,!1,!1,!1),o=A.a([],y.o)
for(x=p.iT(0,d),x=new A.ot(x.a,x.b,x.c),w=y.F,v=0;x.q();){u=x.d
t=(u==null?w.a(u):u).b
s=t.index
if(s>v){r=C.b.Y(d,v,s)
o.push(new A.bl(r,q,q,C.a6,q,q,q,q,q,q,q))}v=s+t[0].length
t=C.b.Y(d,s,v)
o.push(new A.bl(t,q,q,C.a6,q,q,q,q,q,q,D.dTp))}if(v<d.length)o.push(A.bu(q,q,q,q,q,q,q,q,q,q,C.b.aK(d,v)))
return A.eK(A.bu(o,q,q,q,q,q,q,q,q,q,q),q,q,q,D.dYd,q)}}
B.alR.prototype={
A(d){var x=null
return new A.B(A_.m0,A.d(this.c,x,x,x,x,x,C.eP,C.K,x,x),x)}}
B.a7f.prototype={}
B.Gr.prototype={
tu(d,e,f,g,h,i,j,k,l,a0,a1){var x=this,w=a0==null?x.a:a0,v=i==null?x.b:i,u=d==null?x.c:d,t=k==null?x.d:k,s=l==null?x.e:l,r=a1==null?x.f:a1,q=g==null?x.r:g,p=h==null?x.x:h,o=f==null?x.y:f,n=e==null?x.z:e,m=j==null?x.Q:j
return new B.Gr(w,v,u,t,s,r,q,x.w,p,o,n,m)},
bS7(d,e){var x=null
return this.tu(x,x,x,d,x,e,x,x,x,x,x)},
aMT(d){var x=null
return this.tu(x,d,x,x,x,x,x,x,x,x,x)},
bS9(d,e){var x=null
return this.tu(x,x,x,x,x,x,x,x,d,x,e)},
bS6(d,e){var x=null
return this.tu(d,x,x,x,x,x,x,x,e,x,x)},
bRV(d){var x=null
return this.tu(x,x,d,x,x,x,x,x,x,x,x)},
bS1(d){var x=null
return this.tu(x,x,x,x,x,x,x,d,x,x,x)},
bRX(d){var x=null
return this.tu(x,x,x,x,d,x,x,x,x,x,x)},
bS8(d,e){var x=null
return this.tu(x,x,x,d,x,x,x,x,x,e,x)},
bS_(d){var x=null
return this.tu(x,x,x,x,x,x,d,x,x,x,x)},
bS3(d){var x=null
return this.tu(x,x,x,x,x,x,x,x,x,d,x)}}
B.atc.prototype={
Hd(d,e){var x,w,v,u=new A.aQ(Date.now(),0,!1),t=new B.b9q(),s=A.n(t.$1(A.jS(u))),r=A.n(t.$1(A.lK(u)))
t=A.n(t.$1(A.Ae(u)))
x=this.f
w=x.a
v=A.G(w.Q,y.K)
v.push(new B.a7f(s+":"+r+":"+t,d,e))
x.sB(0,w.bS_(v))},
PD(d){return this.Hd(d,"info")},
hE(){this.r=!0
var x=this.f
x.sB(0,x.a.bS3(!1))
this.PD("\u23f9\ufe0f Processamento interrompido pelo usu\xe1rio.")},
zp(d,e){return this.bYN(d,e)},
bYN(b8,b9){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7
var $async$zp=A.h(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b4=s.f
if(b4.a.a){x=1
break}h=B.dYg(b8)
g=A.a0(h).i("Y<1>")
f=A.G(new A.Y(h,new B.b9r(b9),g),g.i("M.E"))
h=f.length
if(h===0){x=1
break}s.r=!1
b4.sB(0,new B.Gr(!0,"","","",0,0,0,h,0,0,0,D.aah))
s.PD("\ud83d\ude80 Iniciando processamento de "+f.length+" lei(s)...")
h=y.H,g=s.d,e=s.c,d=y.s,a0=y.U,a1=a0.i("M.E"),a2=s.b,a3=y.N,a4=y.Q,a5=s.a,a6=0
case 3:if(!(a7=f.length,a6<a7)){x=5
break}if(s.r){x=5
break}r=f[a6]
b4.sB(0,b4.a.bS7(a6,r.b+" ("+r.c+")"))
s.PD("\ud83d\udcd6 Processando: "+r.b+" ("+r.c+")")
q=null
u=7
x=10
return A.b(a5.$1(r),$async$zp)
case 10:q=c1
u=2
x=9
break
case 7:u=6
b5=t.pop()
s.Hd("\u274c Erro ao carregar artigos de "+r.c,"error")
a7=b4.a
b4.sB(0,a7.aMT(a7.z+1))
x=4
break
x=9
break
case 6:x=2
break
case 9:p=A.I(a3,a4)
u=12
x=15
return A.b(a2.$1(r),$async$zp)
case 15:p=c1
u=2
x=14
break
case 12:u=11
b6=t.pop()
s.PD("\u26a0\ufe0f Fallback: verifica\xe7\xe3o individual para "+r.c)
x=14
break
case 11:x=2
break
case 14:b4.sB(0,b4.a.bS9(0,J.at(q)))
a9=0
case 16:if(!(a9<J.at(q))){x=17
break}if(s.r){x=17
break}o=J.x(q,a9)
n=o.a;++a9
b4.sB(0,b4.a.bS6(n,a9))
b0=J.x(p,n)
b1=A.G(new A.Y(D.c34,new B.b9s(b0==null?C.q:b0),a0),a1)
a7=b1.length
if(a7===0){a7=b4.a
b4.sB(0,a7.bRV(a7.y+1))
s.Hd("\u23ed\ufe0f "+r.c+", "+A.n(n)+" [j\xe1 completo]","skip")
x=16
break}b2=0
case 18:if(!(b2<b1.length)){x=20
break}m=b1[b2]
if(s.r){x=20
break}b4.sB(0,b4.a.bS1(m))
u=22
l=o.b.length!==0?o.b:o.c
if(J.z(m,"sugerir_perguntas")){k=A.a([o.b.length!==0?o.b:o.c],d)
J.ev(k,o.e)
J.ev(k,o.d)
b3=k
l=new A.Y(b3,new B.b9t(),A.a0(b3).i("Y<1>")).a3(0,"\n\n")}x=25
return A.b(e.$4(m,l,n,r.b),$async$zp)
case 25:j=c1
if(J.apo(j).length===0){b3=A.aT("Resposta vazia")
throw A.y(b3)}x=26
return A.b(g.$4(r,n,m,j),$async$zp)
case 26:b3=b4.a
b4.sB(0,b3.bRX(b3.x+1))
s.Hd("\u2705 "+r.c+", "+A.n(n)+" ["+A.n(m)+"]","success")
u=2
x=24
break
case 22:u=21
b7=t.pop()
i=A.a1(b7)
b3=b4.a
b4.sB(0,b3.aMT(b3.z+1))
s.Hd("\u274c "+r.c+", "+A.n(n)+" ["+A.n(m)+"]: "+B.e8R(i),"error")
x=24
break
case 21:x=2
break
case 24:x=27
return A.b(A.fS(C.u5,null,h),$async$zp)
case 27:case 19:b1.length===a7||(0,A.J)(b1),++b2
x=18
break
case 20:x=16
break
case 17:s.Hd("\u2705 "+r.c+" finalizado!","success")
case 4:++a6
x=3
break
case 5:b4.sB(0,b4.a.bS8(a7,!1))
s.PD("\ud83c\udf89 Processamento conclu\xeddo!")
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$zp,w)}}
B.IT.prototype={
M(){return new B.aRn(A.ay(y.N),new A.eF(0,!0,null,null,null,A.a([],y.g),$.aF()))}}
B.aRn.prototype={
gate(){var x,w
this.a.toString
x=null
w=$.bb().b
w===$&&A.f()
w=w.gaL().e.a
w=w==null?null:w.r
w=w==null?null:w.z
x=w
return A.wm(x)},
p(){this.e.p()
this.a7()},
A(d){var x,w=null,v=B.dYg(this.a.c)
this.a.toString
x=$.dyP()
return A.bP(w,C.R,A.w(A.a([D.f9O,A.Z(new A.f9(x.f,new B.cOb(this,v),w,w,y.m),1)],y.p),C.j,w,C.d,C.e,0,C.i),w,w,w)},
boe(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(e.length===0)return C.bg
x=A.a0(e).i("a8<1,c>")
w=A.G(new A.a8(e,new B.cO0(),x),x.i("as.E"))
x=k.d
v=new A.Y(w,x.ge7(x),A.a0(w).i("Y<1>")).gD(0)
u=v===w.length
t=v>0&&!u
s=A.ab(C.a2,1)
r=A.p(8)
q=C.aH.j(0.3)
if(u)p=!0
else p=t&&j
o=y.p
q=A.a([A.au(!1,j,!0,A.q(j,A.K(A.a([k.bcZ(p),C.S,A.d(d,j,j,j,j,j,K.lq,j,j,j),C.bB,A.d(""+v+"/"+w.length,j,j,j,j,j,C.bt,j,j,j)],o),C.j,j,C.d,C.e,0,j,j),C.h,q,j,j,j,j,j,j,C.eJ,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.cO1(k,u,w),j,j,j,j,j,j,j)],o)
for(n=0;n<e.length;++n){p=A.a([],o)
if(n>0)p.push(D.b_j)
m=G.dA7(C.o,C.f,C.j_,j,C.mP,!0,x.k(0,e[n].a),C.ej)
l=e[n]
p.push(A.au(!1,j,!0,new A.B(Z.iM,new A.aV(C.G,C.d,C.e,C.j,j,C.i,j,0,A.a([new A.ac(16,16,m,j),C.S,A.q(j,j,C.h,j,j,new A.u(l.f,j,j,j,j,j,C.ad),j,8,j,j,j,j,j,8),C.S,new A.aN(1,C.P,A.d(l.b,j,1,C.v,j,j,Ad.pw,j,j,j),j),C.S,A.d(l.c,j,j,j,j,j,D.dST,j,j,j)],o),j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.cO2(k,e,n),j,j,j,j,j,j,j))
C.c.v(q,p)}return A.q(j,A.w(q,C.j,j,C.d,C.e,0,C.i),C.V,j,j,new A.u(C.w,j,s,r,j,j,C.k),j,j,j,j,j,j,j,j)},
bcZ(d){return new A.ac(16,16,G.dA7(C.o,C.f,C.j_,null,C.mP,!0,d,C.ej),null)},
aca(d,e,f,g){var x=null,w=A.ab(C.a2,1),v=A.p(8)
return A.Z(A.q(x,A.w(A.a([A.al(d,e,x,x,x,20),C.af,A.d(""+f,x,x,x,x,x,D.dSN,x,x,x),A.d(g,x,x,x,x,x,C.bt,x,x,x)],y.p),C.j,x,C.d,C.e,0,C.i),C.h,x,x,new A.u(C.w,x,w,v,x,x,C.k),x,x,x,x,C.b5,x,x,x),1)},
auB(d,e,f){var x=null,w=y.p
return A.w(A.a([A.K(A.a([A.d(d,x,x,x,x,x,C.bt,x,x,x),A.d(e,x,x,x,x,x,C.bt,x,x,x)],w),C.j,x,C.ec,C.e,0,x,x),C.af,A.cF(A.p(999),A.eI(C.aH,x,C.o,x,8,x,x,C.l.Z(f,0,1),x),C.V,x)],w),C.j,x,C.d,C.e,0,C.i)}}
B.anv.prototype={
p(){var x=this,w=x.au$
if(w!=null)w.V(0,x.gcV())
x.au$=null
x.a7()},
bf(){this.bV()
this.bS()
this.cW()}}
B.Nk.prototype={
M(){var x=null,w=y.z
return new B.ag4(new A.c1(x,w),new A.c1(x,w),x,x)}}
B.ag4.prototype={
ge5(){var x=this.d
if(x===$){this.a.toString
x=E.ehM()
this.d=x}return x},
gY9(){var x,w=$.aM.aM$.x.h(0,this.e).gar()
w.toString
x=y.x.a(w).gL(0)
return this.a.f.zn(new A.ae(0,0,0+x.a,0+x.b))},
ga2S(){var x=$.aM.aM$.x.h(0,this.f).gar()
x.toString
x=y.x.a(x).gL(0)
return new A.ae(0,0,0+x.a,0+x.b)},
Hh(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.t(0,C.M)){x=new A.cQ(new Float64Array(16))
x.bN(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.cQ(new Float64Array(16))
w.bN(a0)
w.dZ(a1.a,a1.b,0,1)
v=B.dVL(w,d.ga2S())
if(d.gY9().ga6o(0))return w
x=d.gY9()
u=d.ay
t=A.j8()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.dZ(q/2,o/2,0,1)
t.Eq(u)
t.dZ(-q/2,-o/2,0,1)
u=new A.dy(new Float64Array(3))
u.eb(r,x,0)
u=t.kS(u)
q=new A.dy(new Float64Array(3))
q.eb(s,x,0)
q=t.kS(q)
x=new A.dy(new Float64Array(3))
x.eb(s,p,0)
x=t.kS(x)
s=new A.dy(new Float64Array(3))
s.eb(r,p,0)
s=t.kS(s)
r=new Float64Array(3)
new A.dy(r).bN(u)
u=new Float64Array(3)
new A.dy(u).bN(q)
q=new Float64Array(3)
new A.dy(q).bN(x)
x=new Float64Array(3)
new A.dy(x).bN(s)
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
x=new A.dy(new Float64Array(3))
x.eb(m,l,0)
u=new A.dy(new Float64Array(3))
u.eb(k,l,0)
s=new A.dy(new Float64Array(3))
s.eb(k,j,0)
r=new A.dy(new Float64Array(3))
r.eb(m,j,0)
q=new A.dy(new Float64Array(3))
q.bN(x)
x=new A.dy(new Float64Array(3))
x.bN(u)
u=new A.dy(new Float64Array(3))
u.bN(s)
s=new A.dy(new Float64Array(3))
s.bN(r)
i=new E.Op(q,x,u,s)
h=B.dU5(i,v)
if(h.t(0,C.M))return w
x=w.Ag().a
u=x[0]
x=x[1]
g=a0.nG()
u-=h.a*g
x-=h.b*g
f=new A.cQ(new Float64Array(16))
f.bN(a0)
s=new A.dy(new Float64Array(3))
s.eb(u,x,0)
f.LM(s)
e=B.dU5(i,B.dVL(f,d.ga2S()))
if(e.t(0,C.M))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.cQ(new Float64Array(16))
x.bN(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.cQ(new Float64Array(16))
s.bN(a0)
r=new A.dy(new Float64Array(3))
r.eb(u,x,0)
s.LM(r)
return s},
afF(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.cQ(new Float64Array(16))
x.bN(d)
return x}w=q.ge5().a.nG()
x=q.ga2S()
v=q.gY9()
u=q.ga2S()
t=q.gY9()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.aA(s,t.ax,t.at)/w
x=new A.cQ(new Float64Array(16))
x.bN(d)
x.nH(r,r,r,1)
return x},
bxj(d,e,f){var x,w,v,u
if(e===0){x=new A.cQ(new Float64Array(16))
x.bN(d)
return x}w=this.ge5().mK(f)
x=new A.cQ(new Float64Array(16))
x.bN(d)
v=w.a
u=w.b
x.dZ(v,u,0,1)
x.Eq(-e)
x.dZ(-v,-u,0,1)
return x},
ZW(d){var x
A:{x=!0
if(D.fbX===d){x=!1
break A}if(D.HT===d){this.a.toString
break A}if(D.Au===d||d==null){this.a.toString
break A}x=null}return x},
azR(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.HT
else return D.Au},
bA1(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.f()
w=x.r
if(w!=null&&w.a!=null){x.b0(0)
x=v.y
x.sB(0,x.a)
x=v.r
if(x!=null)x.a.V(0,v.ga_i())
v.r=null}x=v.z
x===$&&A.f()
w=x.r
if(w!=null&&w.a!=null){x.b0(0)
x=v.z
x.sB(0,x.a)
x=v.w
if(x!=null)x.a.V(0,v.ga_n())
v.w=null}v.Q=v.ch=null
v.at=v.ge5().a.nG()
v.as=v.ge5().mK(d.b)
v.ax=v.ay},
bA3(d){var x,w,v,u,t,s,r=this,q=r.ge5().a.nG(),p=r.x=d.c,o=r.ge5().mK(p),n=r.ch
if(n===D.Au)n=r.ch=r.azR(d)
else if(n==null){n=r.azR(d)
r.ch=n}if(!r.ZW(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.ge5().sB(0,r.afF(r.ge5().a,n*d.d/q))
x=r.ge5().mK(p)
n=r.ge5()
w=r.ge5().a
v=r.as
v.toString
n.sB(0,r.Hh(w,x.am(0,v)))
u=r.ge5().mK(p)
p=r.as
p.toString
if(!B.dFq(p).t(0,B.dFq(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ge5().sB(0,r.bxj(r.ge5().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.eoN(n,o)}n=r.as
n.toString
s=o.am(0,n)
r.ge5().sB(0,r.Hh(r.ge5().a,s))
r.as=r.ge5().mK(p)
break}r.a.toString},
bA_(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.V(0,l.ga_i())
x=l.w
if(x!=null)x.a.V(0,l.ga_n())
x=l.y
x===$&&A.f()
x.sB(0,x.a)
x=l.z
x===$&&A.f()
x.sB(0,x.a)
x=l.ch
if(!l.ZW(x)){l.Q=null
return}A:{if(D.Au===x){x=d.a.a
if(x.geh()<50){l.Q=null
return}w=l.ge5().a.Ag().a
v=w[0]
w=w[1]
l.a.toString
u=A.V3(0.0000135,v,x.a,0)
l.a.toString
t=A.V3(0.0000135,w,x.b,0)
x=x.geh()
l.a.toString
s=B.dUg(x,0.0000135,10)
x=u.gzg()
r=t.gzg()
q=y.L
p=q.i("h8<bw.T>")
o=l.y
l.r=new A.b7(o,new A.h8(new A.iq(C.mU),new A.b2(new A.v(v,w),new A.v(x,r),q),p),p.i("b7<bw.T>"))
o.e=A.cJ(0,0,C.l.ab(s*1000),0,0)
o.af(0,l.ga_i())
l.y.c9(0)
break A}if(D.HT===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ge5().a.nG()
l.a.toString
m=A.V3(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.dUg(w,0.0000135,0.1)
x=m.j7(0,s)
w=y.t
v=w.i("h8<bw.T>")
r=l.z
l.w=new A.b7(r,new A.h8(new A.iq(C.mU),new A.b2(n,x,w),v),v.i("b7<bw.T>"))
r.e=A.cJ(0,0,C.l.ab(s*1000),0,0)
r.af(0,l.ga_n())
l.z.c9(0)
break A}break A}},
buf(d){var x,w,v,u,t,s,r,q=this,p=d.geD(),o=d.gbF(d)
if(y.V.b(d)){x=d.gdD(d)===C.fz
if(x)q.a.toString
if(x){q.a.toString
x=o.ad(0,d.giO())
w=d.giO()
v=A.HA(d.gdP(d),null,w,x)
if(!q.ZW(D.Au)){q.a.toString
return}u=q.ge5().mK(p)
t=q.ge5().mK(p.am(0,v))
q.ge5().sB(0,q.Hh(q.ge5().a,t.am(0,u)))
q.a.toString
return}if(d.giO().b===0)return
x=d.giO()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.X.b(d))s=d.ghY(d)
else return
q.a.toString
if(!q.ZW(D.HT))return
u=q.ge5().mK(p)
q.ge5().sB(0,q.afF(q.ge5().a,s))
r=q.ge5().mK(p)
q.ge5().sB(0,q.Hh(q.ge5().a,r.am(0,u)))
q.a.toString},
bqe(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.f()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.V(0,r.ga_i())
r.r=null
q=r.y
q.sB(0,q.a)
return}q=r.ge5().a.Ag().a
x=q[0]
q=q[1]
w=r.ge5()
v=r.ge5().a
u=r.ge5()
t=r.r
s=t.b
t=t.a
w.sB(0,r.Hh(v,u.mK(s.az(0,t.gB(t))).am(0,r.ge5().mK(new A.v(x,q)))))},
brL(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.f()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.V(0,s.ga_n())
s.w=null
r=s.z
r.sB(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.az(0,r.gB(r))
r=s.ge5().a.nG()
x=s.ge5()
v=s.x
v===$&&A.f()
u=x.mK(v)
s.ge5().sB(0,s.afF(s.ge5().a,w/r))
t=s.ge5().mK(s.x)
s.ge5().sB(0,s.Hh(s.ge5().a,t.am(0,u)))},
bt0(){this.l(new B.caG())},
a0(){var x=this,w=null
x.a6()
x.y=A.cp(w,w,w,1,w,x)
x.z=A.cp(w,w,w,1,w,x)
x.ge5().af(0,x.gaBh())},
b1(d){this.bd(d)
this.a.toString
return},
p(){var x=this,w=x.y
w===$&&A.f()
w.p()
w=x.z
w===$&&A.f()
w.p()
x.ge5().V(0,x.gaBh())
x.a.toString
w=x.ge5()
w.a5$=$.aF()
w.a_$=0
x.b3d()},
A(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ge5().a
w=u.a.w
v=new B.aJL(w,u.e,C.r,!0,x,t,t)
return A.rm(C.h1,A.cx(C.bM,v,C.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,u.gbzZ(),u.gbA0(),u.gbA2(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.v(0,-0.005)),u.f,t,t,t,t,t,u.gbue(),t)}}
B.aJL.prototype={
A(d){var x=this,w=A.JI(x.w,new A.hI(x.c,x.d),null,x.r,!0)
return A.oO(w,x.e,null)}}
B.afE.prototype={
N(){return"_GestureType."+this.b}}
B.amU.prototype={
bf(){this.bV()
this.bS()
this.fZ()},
p(){var x=this,w=x.bQ$
if(w!=null)w.V(0,x.gfN())
x.bQ$=null
x.a7()}}
var z=a.updateTypes(["A(FS)","~()","S(A0)","A0(c,v)","~([A?])","a9<~>()","R3(E)","Nk(E,aB)","v(A0)","rl(E,Gr,m?)","~(xJ)","~(Dj)","~(rA)","~(mh)","m2(U<c,@>)","a9<L<m2>>(q0)","a9<U<c,cf<c>>>(q0)","a9<c>(c,c,c,c)","a9<~>(q0,c,c,c)"])
B.aZk.prototype={
$1(d){var x
if(y.j.b(d)){x=J.bC(d,new B.aZl(),y.N).bC(0,new B.aZm())
x=A.G(x,x.$ti.i("M.E"))}else x=B.Sj(d).length===0?C.u:A.a([B.Sj(d)],y.s)
return x},
$S:329}
B.aZl.prototype={
$1(d){var x,w
if(y.f.b(d)){x=J.R(d)
w=x.h(d,"texto")
x=B.Sj(w==null?x.h(d,"caput"):w)}else x=B.Sj(d)
return x},
$S:23}
B.aZm.prototype={
$1(d){return d.length!==0},
$S:1}
B.dvq.prototype={
$1(d){return d.length!==0},
$S:1}
B.dvr.prototype={
$1(d){var x=d.a,w=this.a,v=w.a
if(!(x===v&&d.b===w.b))x=x===w.b&&d.b===v
else x=!0
return x},
$S:z+0}
B.dvw.prototype={
$2(d,e){var x=A.bg(d,null),w=A.bg(e,null)
if(x!=null&&w!=null)return C.m.ag(x,w)
return C.b.ag(d,e)},
$S:81}
B.dvs.prototype={
$1(d){var x=this.a
return x.k(0,d.a)&&x.k(0,d.b)},
$S:z+0}
B.dvt.prototype={
$1(d){var x=this.a
return d.a===x||d.b===x},
$S:z+0}
B.dvx.prototype={
$2(d,e){var x=this.a.h(0,d)
if(x==null)x="Art. "+d
return new B.A0(d,x,e,d===this.b)},
$S:z+3}
B.dvA.prototype={
$1(d){var x=this.a
return 20+C.m.Z(x-d,0,x)*80/2},
$S:211}
B.dvp.prototype={
$2(d,e){var x,w,v,u=this.a.$1(d.length)
for(x=this.b,w=this.c,v=0;v<d.length;++v)x.push(w.$2(d[v],new A.v(e,u+v*80)))},
$S:1430}
B.dvy.prototype={
$1(d){return new A.Y(A.a([d.c,d.b],y.s),new B.dvz(),y.U).a3(0,"\n")},
$S:1431}
B.dvz.prototype={
$1(d){return d.length!==0},
$S:1}
B.dvu.prototype={
$1(d){return d.b===this.a},
$S:z+0}
B.dvv.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.dnn.prototype={
$1(d){return C.b.u(d)},
$S:7}
B.dno.prototype={
$1(d){return d.length!==0},
$S:1}
B.dnp.prototype={
$0(){return""},
$S:37}
B.bSw.prototype={
$0(){return A.hi(this.a)},
$S:0}
B.cPK.prototype={
$0(){return this.a.f=A.bm(J.x(this.b.a,"grafo-banner-dismissed"))==="1"},
$S:0}
B.cPL.prototype={
$0(){var x=this.b
x.e=B.exX(this.a.a,x.a.f,this.c)
x.d=!1},
$S:0}
B.cPM.prototype={
$0(){return this.a.f=!0},
$S:0}
B.cPH.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.cPI.prototype={
$1(d){return new B.R3(this.a,null)},
$S:z+6}
B.cPJ.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.cPG(x))},
$S:11}
B.cPG.prototype={
$0(){return this.a.r=null},
$S:0}
B.cPQ.prototype={
$1(d){return d.c.a},
$S:z+2}
B.cPR.prototype={
$1(d){return d.c.b},
$S:z+2}
B.cPP.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=Math.max(j,a1.b),h=l.c,g=Math.max(h,a1.d),f=(i-j)/2,e=(g-h)/2,d=new B.cPS(f,e)
h=A.I(y.N,y.q)
for(j=l.d,x=j.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
h.m(0,u.a,d.$1(u))}w=l.a
h=A.a([A.cW(0,A.rH(w.gbIX(),A.dq(w.gP_(),new B.cPN(w,j,h),k,k)),k)],y.p)
for(j=x.length,v=0;v<x.length;x.length===j||(0,A.J)(x),++v){t=x[v]
s=t.c
r=t.d
q=r?C.o:C.w
p=new A.ao(12,12)
o=r?C.o:C.a2
n=r?2:1
m=new A.ao(12,12)
r=r?C.f:C.a7
h.push(new A.dw(s.a+f,s.b+e,k,k,k,k,new A.fn(A.au(!1,new A.az(m,m,m,m),!0,new A.B(U.ud,A.d(t.b,k,k,k,k,k,new A.o(!0,r,k,k,k,k,11,C.F,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.cPO(w,t),k,k,k,k,k,k,k),C.O,!1,0,q,k,k,k,new A.bh(new A.az(p,p,p,p),new A.ar(o,n,C.A,-1)),!0,C.h,C.D,k,k),k))}return new B.Nk(D.b3j,new A.ac(i,g,new A.aO(C.U,k,C.a1,C.r,h,k),k),3,0.3,k)},
$S:z+7}
B.cPS.prototype={
$1(d){var x=d.c
return new A.v(x.a+this.a+34,x.b+this.b+15)},
$S:z+8}
B.cPN.prototype={
$2(d,e){var x=null,w=this.a.gP_().x
w===$&&A.f()
return A.eO(x,x,x,new B.aLY(this.b.b,this.c,w,x),C.aZ)},
$S:90}
B.cPO.prototype={
$0(){return this.a.b64(this.b)},
$S:0}
B.c4V.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
B.c4U.prototype={
$0(){var x=this.a
return x.l(new B.c4T(x,this.b))},
$S:0}
B.c4T.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dwb.prototype={
$1(d){return d.d===this.a.b},
$S:186}
B.b9q.prototype={
$1(d){return C.b.aR(C.m.n(d),2,"0")},
$S:31}
B.b9r.prototype={
$1(d){return this.a.k(0,d.a)},
$S:186}
B.b9s.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
B.b9t.prototype={
$1(d){return d.length!==0},
$S:1}
B.b9l.prototype={
$1(d){return d.a.length!==0},
$S:1433}
B.b9n.prototype={
$1(d){return A.n(d)},
$S:23}
B.cOb.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.a
$.aM.p1$.push(new B.cO5(h))
x=e.w
w=x>0?C.l.ab(e.r/x*100):0
v=e.f
u=v>0?C.l.ab(e.e/v*100):0
t=y.p
s=A.a([],t)
r=e.a
q=!r
if(q){p=this.b
o=A.iB(i,i,i,i,i,i,i,i,i,i,i,C.a7,i,i,i,i,i,i,i,i,i,i,i,i,X.wg,i)
o=A.a([A.K(A.a([D.b5Q,A.dx(A.d(C.c.cF(p,new B.cO6(h))?"Desmarcar todas":"Selecionar todas",i,i,i,i,i,i,i,i,i),i,i,i,new B.cO7(h,p),i,o)],t),C.j,i,C.ec,C.e,0,i,i),C.y],t)
for(n=A.a0(p).i("Y<1>"),m=n.i("M.E"),l=0;l<5;++l){k=D.acK[l]
j=A.G(new A.Y(p,new B.cO8(k),n),m)
C.c.v(o,A.a([h.boe(k.a,j),C.y],t))}o.push(C.N)
C.c.v(s,o)}if(q){p=h.d
o=p.a===0||!h.gate()?i:new B.cO9(h,this.b)
p=p.a
n=p!==1?"s":""
s.push(H.d3(D.bu8,i,A.d("Iniciar ("+p+" selecionada"+n+")",i,i,i,i,i,i,i,i,i),o,A.bW(C.o,i,i,i,i,C.f,i,I.jE,i,i,new A.bh(A.p(8),C.z),i,i,i)))}else{h.a.toString
p=$.dyP()
s.push(H.d3(D.bnm,i,D.ecA,p.gc26(),A.bW(C.cH,i,i,i,i,C.f,i,I.jE,i,i,new A.bh(A.p(8),C.z),i,i,i)))}if(!h.gate()&&q)C.c.v(s,A.a([C.N,D.eh8],t))
if(!q||e.x>0||e.z>0||e.y>0)C.c.v(s,A.a([C.aG,A.K(A.a([h.aca(C.da,C.bA,e.x,"Gerados"),C.S,h.aca(T.du,C.o,e.y,"J\xe1 existentes"),C.S,h.aca(C.D0,C.cx,e.z,"Erros")],t),C.j,i,C.d,C.e,0,i,i)],t))
if(r){r=A.ab(C.a2,1)
q=A.p(8)
p=A.a([A.K(A.a([Aa.GE,C.Q,A.Z(A.d(e.b,i,1,C.v,i,i,A9.S0,i,i,i),1)],t),C.j,i,C.d,C.e,0,i,i)],t)
o=e.c
if(o.length!==0){n=y.R
o=A.a([D.dOD,A.bu(i,i,i,i,i,i,i,i,i,D.e0l,o)],n)
m=e.d
if(m.length!==0)C.c.v(o,A.a([D.dNT,A.bu(i,i,i,i,i,i,i,i,i,C.Sl,m)],n))
C.c.v(p,A.a([C.y,A.eK(A.bu(o,i,i,i,i,i,i,i,i,i,i),i,i,i,C.bt,i)],t))}p.push(C.y)
p.push(h.auB("Lei atual",""+e.e+"/"+v+" ("+u+"%)",u/100))
p.push(C.y)
p.push(h.auB("Progresso geral",""+e.r+"/"+x+" ("+w+"%)",w/100))
C.c.v(s,A.a([C.aG,A.q(i,A.w(p,C.n,i,C.d,C.e,0,C.i),C.h,i,i,new A.u(C.w,i,r,q,i,i,C.k),i,i,i,i,C.ae,i,i,i)],t))}x=e.Q.length
if(x!==0){v=A.ab(C.a2,1)
r=A.p(8)
C.c.v(s,A.a([C.aG,A.q(i,A.w(A.a([A.q(i,D.ea0,C.h,i,i,D.aIf,i,i,i,i,N.ng,i,i,1/0),new A.ac(i,256,A.lG(!0,i,h.e,new B.cOa(e),x,i,i,i,C.b5,i,i,C.C,!1),i)],t),C.n,i,C.d,C.e,0,C.i),C.V,i,i,new A.u(C.w,i,v,r,i,i,C.k),i,i,i,i,i,i,i,i)],t))}s.push(C.bm)
return A.bv(!0,i,s,i,i,C.ae,i,i,C.C,!1)},
$S:z+9}
B.cO5.prototype={
$1(d){var x=this.a.e,w=x.f
if(w.length!==0){w=C.c.gd2(w).Q
w.toString
x.eV(w)}},
$S:5}
B.cO7.prototype={
$0(){var x=this.a
return x.l(new B.cO4(x,this.b))},
$S:0}
B.cO4.prototype={
$0(){var x=this.b,w=new A.a8(x,new B.cO3(),A.a0(x).i("a8<1,c>")).dc(0)
x=this.a.d
if(w.cF(0,x.ge7(x)))x.a4(0)
else{x.a4(0)
x.v(0,w)}},
$S:0}
B.cO3.prototype={
$1(d){return d.a},
$S:574}
B.cO6.prototype={
$1(d){return this.a.d.k(0,d.a)},
$S:186}
B.cO8.prototype={
$1(d){return d.d===this.a.b},
$S:186}
B.cO9.prototype={
$0(){var x,w=this.a
w.a.toString
x=$.dyP()
return x.zp(this.b,A.cz(w.d,y.N))},
$S:0}
B.cOa.prototype={
$2(d,e){var x,w=null,v=this.a.Q[e]
switch(v.c){case"success":x=C.bA
break
case"error":x=C.cx
break
case"skip":x=C.a0
break
default:x=C.a7
break}return new A.B(A8.xP,A.eK(A.bu(A.a([A.bu(w,w,w,w,w,w,w,w,w,C.bK,"["+v.a+"] "),A.bu(w,w,w,w,w,w,w,w,w,w,v.b)],y.R),w,w,w,w,w,w,w,w,w,w),w,w,w,A.ad(w,w,x,w,w,w,w,w,"monospace",w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w),w)},
$S:121}
B.cO0.prototype={
$1(d){return d.a},
$S:574}
B.cO1.prototype={
$0(){var x=this.a
return x.l(new B.cO_(x,this.b,this.c))},
$S:0}
B.cO_.prototype={
$0(){var x=this.c,w=this.a.d
if(this.b)w.kO(x)
else w.v(0,x)},
$S:0}
B.cO2.prototype={
$0(){var x=this.a
return x.l(new B.cNZ(x,this.b,this.c))},
$S:0}
B.cNZ.prototype={
$0(){var x=this.a.d,w=this.b,v=this.c
if(x.k(0,w[v].a))x.H(0,w[v].a)
else x.E(0,w[v].a)},
$S:0}
B.caG.prototype={
$0(){},
$S:0};(function aliases(){var x=B.anv.prototype
x.b3W=x.p
x=B.amU.prototype
x.b3d=x.p})();(function installTearOffs(){var x=a._static_1,w=a.installStaticTearOff,v=a.installInstanceTearOff,u=a._instance_0u,t=a._instance_1u
x(B,"dGp","e5c",14)
x(B,"ewj","b9k",15)
x(B,"ewk","b9m",16)
w(B,"ewl",4,null,["$4"],["b9o"],17,0)
w(B,"ewm",4,null,["$4"],["b9p"],18,0)
var s
v(s=B.akn.prototype,"gbIX",0,0,null,["$1","$0"],["aHT","aHS"],4,0,0)
u(s,"gblr","OE",5)
u(B.atc.prototype,"gc26","hE",1)
t(s=B.ag4.prototype,"gbA0","bA1",10)
t(s,"gbA2","bA3",11)
t(s,"gbzZ","bA_",12)
t(s,"gbue","buf",13)
u(s,"ga_i","bqe",1)
u(s,"ga_n","brL",1)
u(s,"gaBh","bt0",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.P,[B.m2,B.q0,B.A0,B.FS,B.hd,B.a4q,B.asr,B.be5,B.a7f,B.Gr,B.atc])
w(A.bV,[B.aZk,B.aZl,B.aZm,B.dvq,B.dvr,B.dvs,B.dvt,B.dvA,B.dvy,B.dvz,B.dvu,B.dvv,B.dnn,B.dno,B.cPI,B.cPQ,B.cPR,B.cPS,B.dwb,B.b9q,B.b9r,B.b9s,B.b9t,B.b9l,B.b9n,B.cOb,B.cO5,B.cO3,B.cO6,B.cO8,B.cO0])
w(A.cG,[B.dvw,B.dvx,B.dvp,B.cPP,B.cPN,B.cOa])
w(A.cg,[B.dnp,B.bSw,B.cPK,B.cPL,B.cPM,B.cPH,B.cPJ,B.cPG,B.cPO,B.c4V,B.c4U,B.c4T,B.cO7,B.cO4,B.cO9,B.cO1,B.cO_,B.cO2,B.cNZ,B.caG])
w(A.a2,[B.adp,B.alR,B.aJL])
w(A.X,[B.IX,B.R3,B.IT,B.Nk])
w(A.a6,[B.anv,B.aIy,B.aRn,B.amU])
v(B.akn,B.anv)
v(B.aLY,A.kr)
v(B.ag4,B.amU)
v(B.afE,A.eQ)
x(B.anv,A.em)
x(B.amU,A.ii)})()
A.bH(b.typeUniverse,JSON.parse('{"R3":{"X":[],"m":[]},"adp":{"a2":[],"m":[]},"IX":{"X":[],"m":[]},"akn":{"a6":["IX"]},"aLY":{"b3":[]},"aIy":{"a6":["R3"]},"alR":{"a2":[],"m":[]},"IT":{"X":[],"m":[]},"aRn":{"a6":["IT"]},"Nk":{"X":[],"m":[]},"ag4":{"a6":["Nk"]},"aJL":{"a2":[],"m":[]}}'))
var y=(function rtii(){var x=A.H
return{J:x("m2"),A:x("asr"),S:x("r<FS>"),d:x("r<m2>"),T:x("r<a4q>"),R:x("r<fH>"),a:x("r<q0>"),n:x("r<A0>"),v:x("r<f0>"),g:x("r<fY>"),s:x("r<c>"),o:x("r<bl>"),p:x("r<m>"),z:x("c1<a6<X>>"),C:x("L<m2>"),j:x("L<@>"),K:x("a7f"),P:x("U<c,@>"),f:x("U<@,@>"),h:x("U<c,cf<c>>"),e:x("a8<c,c>"),w:x("d7"),q:x("v"),X:x("Ac"),V:x("u1"),F:x("qi"),x:x("av"),Q:x("cf<c>"),N:x("c"),L:x("b2<v>"),t:x("b2<S>"),m:x("f9<Gr>"),O:x("Y<FS>"),U:x("Y<c>"),B:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aSg=new A.C(0.30196078431372547,0.1411764705882353,0.1411764705882353,0.1411764705882353,C.p)
D.aIf=new A.u(D.aSg,null,V.IP,null,null,null,C.k)
D.aRU=new A.C(0.5019607843137255,0.2,0.2,0.2,C.p)
D.b_j=new A.hu(1,null,null,null,D.aRU,null)
D.b2F=new A.O(20,0,20,24)
D.b2L=new A.O(20,12,20,0)
D.b3j=new A.O(240,240,240,240)
D.aah=x([],A.H("r<a7f>"))
D.b4x=new B.Gr(!1,"","","",0,0,0,0,0,0,0,D.aah)
D.eha=new A.D("Selecione as leis",null,K.lq,null,null,null,C.v,null,1,null,null)
D.b5Q=new A.aN(1,C.P,D.eha,null)
D.bnm=new A.a3(Ab.a0K,16,null,null,null,null)
D.bpm=new A.a3(L.hI,20,C.o,null,null,null)
D.bkF=new A.ag(58240,"MaterialIcons",!1)
D.bqQ=new A.a3(D.bkF,40,A5.Xv,null,null,null)
D.bu8=new A.a3(C.dT,16,null,null,null,null)
D.c34=x(["explicacao","exemplo","termos","sugerir_perguntas"],y.s)
D.aXz=new B.hd("1","2","A lei anterior do art. 1\xba encontra no art. 2\xba a regra da lei penal no tempo e da lei posterior mais ben\xe9fica.")
D.aXp=new B.hd("1","3","A lei excepcional ou tempor\xe1ria \xe9 a exce\xe7\xe3o que continua valendo para o fato praticado durante a vig\xeancia dela.")
D.aXb=new B.hd("1","12","A legalidade do art. 1\xba tamb\xe9m vale para a lei especial, que recebe as regras gerais do C\xf3digo.")
D.aXq=new B.hd("1","14","S\xf3 h\xe1 crime consumado ou tentado quando os elementos da defini\xe7\xe3o legal anterior se re\xfanem.")
D.aXi=new B.hd("2","3","Os dois tratam da lei no tempo: o art. 2\xba beneficia com a lei nova melhor e o art. 3\xba preserva a lei tempor\xe1ria.")
D.aXk=new B.hd("2","4","Para saber qual lei vale no tempo, o art. 4\xba fixa o momento do crime na a\xe7\xe3o ou omiss\xe3o.")
D.aXl=new B.hd("3","4","O fato precisa ter sido praticado durante a vig\xeancia da lei tempor\xe1ria, e o art. 4\xba diz quando o crime se considera praticado.")
D.aXG=new B.hd("4","6","Tempo e lugar do crime andam juntos: o art. 4\xba fixa o quando e o art. 6\xba fixa o onde.")
D.aXu=new B.hd("4","13","O resultado pode vir depois da a\xe7\xe3o, e o art. 13 decide se esse resultado \xe9 imput\xe1vel a quem agiu.")
D.aXg=new B.hd("4","14","O momento da a\xe7\xe3o importa para separar execu\xe7\xe3o, tentativa e consuma\xe7\xe3o.")
D.aXr=new B.hd("5","6","A territorialidade do art. 5\xba depende do lugar do crime definido no art. 6\xba.")
D.aXy=new B.hd("5","7","O art. 5\xba \xe9 a regra do territ\xf3rio e o art. 7\xba lista quando a lei brasileira alcan\xe7a crime no estrangeiro.")
D.aXB=new B.hd("5","8","Quando a lei brasileira alcan\xe7a fato com pena j\xe1 cumprida fora, o art. 8\xba manda atenuar ou computar.")
D.aXv=new B.hd("5","9","A senten\xe7a estrangeira pode produzir efeitos no Brasil quando a lei brasileira tamb\xe9m alcan\xe7a o caso.")
D.aXf=new B.hd("6","7","Se o lugar do crime \xe9 o estrangeiro, quem decide o alcance da lei brasileira \xe9 o art. 7\xba.")
D.aXj=new B.hd("7","8","Crime no estrangeiro alcan\xe7ado pelo art. 7\xba pode j\xe1 ter pena cumprida l\xe1 fora, tratada no art. 8\xba.")
D.aXn=new B.hd("7","9","Extraterritorialidade e senten\xe7a estrangeira tratam do mesmo fato julgado ou pun\xedvel fora do Brasil.")
D.aXt=new B.hd("8","9","Pena cumprida e senten\xe7a estrangeira s\xe3o os dois efeitos do julgamento fora do Brasil dentro do pa\xeds.")
D.aXs=new B.hd("10","11","Prazo e fra\xe7\xe3o de pena s\xe3o contas do tempo: o art. 10 conta o prazo e o art. 11 despreza a fra\xe7\xe3o.")
D.aXH=new B.hd("10","16","O arrependimento posterior tem prazo at\xe9 o recebimento da den\xfancia ou da queixa, contado pela regra do art. 10.")
D.aXI=new B.hd("11","14","A redu\xe7\xe3o da tentativa gera fra\xe7\xe3o de pena, e o art. 11 diz quais fra\xe7\xf5es n\xe3o entram na conta.")
D.aXo=new B.hd("11","16","A redu\xe7\xe3o do arrependimento posterior tamb\xe9m passa pela regra das fra\xe7\xf5es n\xe3o comput\xe1veis.")
D.aXm=new B.hd("12","18","As regras gerais do C\xf3digo, como dolo e culpa do art. 18, valem para a lei especial sem disposi\xe7\xe3o diversa.")
D.aXJ=new B.hd("13","14","Sem rela\xe7\xe3o de causalidade com o resultado, n\xe3o se fecha o crime consumado do art. 14.")
D.aXF=new B.hd("13","15","Impedir o resultado no arrependimento eficaz corta a imputa\xe7\xe3o que o art. 13 ligaria ao agente.")
D.aXA=new B.hd("13","18","Causa do resultado e dolo ou culpa decidem juntos se o resultado \xe9 imput\xe1vel.")
D.aXC=new B.hd("13","19","Resultado que agrava a pena s\xf3 \xe9 imputado a quem o causou ao menos culposamente.")
D.aXe=new B.hd("14","15","Desistir na execu\xe7\xe3o ou impedir o resultado separa a tentativa pun\xedvel dos atos j\xe1 praticados.")
D.aXK=new B.hd("14","17","A tentativa do art. 14 n\xe3o se pune quando o crime imposs\xedvel do art. 17 aparece.")
D.aXE=new B.hd("14","18","Consuma\xe7\xe3o e tentativa dependem do dolo ou da culpa com que o agente atuou.")
D.aXd=new B.hd("15","16","Desist\xeancia e arrependimento eficaz v\xeam antes do resultado, arrependimento posterior vem depois dele.")
D.aXc=new B.hd("16","20","Reparar o dano reduz a pena, mas erro sobre elemento do tipo pode excluir o dolo antes disso.")
D.aXx=new B.hd("17","20","Meio ineficaz, objeto impr\xf3prio e erro sobre elemento do tipo s\xe3o caminhos diferentes para n\xe3o punir como crime consumado.")
D.aXw=new B.hd("18","19","O resultado agravante exige ao menos culpa, ligando dolo e culpa do art. 18 \xe0 agrava\xe7\xe3o do art. 19.")
D.aXh=new B.hd("18","20","Erro sobre elemento do tipo exclui o dolo e pode deixar s\xf3 a culpa, se prevista em lei.")
D.aXD=new B.hd("19","20","Agrava\xe7\xe3o pelo resultado e erro sobre o tipo decidem at\xe9 onde a culpa do agente alcan\xe7a.")
D.cfZ=x([D.aXz,D.aXp,D.aXb,D.aXq,D.aXi,D.aXk,D.aXl,D.aXG,D.aXu,D.aXg,D.aXr,D.aXy,D.aXB,D.aXv,D.aXf,D.aXj,D.aXn,D.aXt,D.aXs,D.aXH,D.aXI,D.aXo,D.aXm,D.aXJ,D.aXF,D.aXA,D.aXC,D.aXe,D.aXK,D.aXE,D.aXd,D.aXc,D.aXx,D.aXw,D.aXh,D.aXD],A.H("r<hd>"))
D.dNN=new A.bl("Este mapa mostra como os artigos desta lei ",null,null,C.a6,null,null,null,null,null,null,null)
D.dOe=new A.bl("se citam entre si",null,null,C.a6,null,null,null,null,null,null,C.eA)
D.dOJ=new A.bl(". Cada ponto \xe9 um artigo e as setas mostram refer\xeancias cruzadas. Toque em qualquer artigo para ver os detalhes da conex\xe3o.",null,null,C.a6,null,null,null,null,null,null,null)
D.chP=x([D.dNN,D.dOe,D.dOJ],y.R)
D.ffG=new B.alR("Este artigo n\xe3o cita outros dispositivos.",null)
D.cnP=x([D.ffG],y.p)
D.OA=x([],y.d)
D.ffH=new B.alR("Nenhum artigo cita este dispositivo.",null)
D.ctH=x([D.ffH],y.p)
D.duX=new A.V("Constitui\xe7\xe3o","constituicao")
D.dr3=new A.V("C\xf3digos","codigo")
D.dqW=new A.V("Estatutos","estatuto")
D.dvL=new A.V("Leis Especiais","lei-especial")
D.drc=new A.V("Previdenci\xe1rio","previdenciario")
D.acK=x([D.duX,D.dr3,D.dqW,D.dvL,D.drc],A.H("r<+(c,c)>"))
D.d5a={"1":0,"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"8":7,"9":8,"10":9,"11":10,"12":11,"13":12,"14":13,"15":14,"16":15,"17":16,"18":17,"19":18,"20":19}
D.Fk=new A.a_(D.d5a,["Anterioridade da Lei","Lei penal no tempo","Lei excepcional ou tempor\xe1ria","Tempo do crime","Territorialidade","Lugar do crime","Extraterritorialidade","Pena cumprida no estrangeiro","Efic\xe1cia de senten\xe7a estrangeira","Contagem de prazo","Fra\xe7\xf5es n\xe3o comput\xe1veis da pena","Legisla\xe7\xe3o especial","Rela\xe7\xe3o de causalidade","Crime consumado e tentado","Desist\xeancia volunt\xe1ria e arrependimento eficaz","Arrependimento posterior","Crime imposs\xedvel","Crime doloso e culposo","Agrava\xe7\xe3o pelo resultado","Erro sobre elementos do tipo"],A.H("a_<c,c>"))
D.dJy=new A.ac(24,24,Y.a22,null)
D.dJC=new A.ac(32,32,W.Np,null)
D.dNG=new A.bl(" \xe0 direita. Toque em um artigo ligado para ver o motivo da conex\xe3o.",null,null,C.a6,null,null,null,null,null,null,null)
D.dNS=new A.bl(" faz refer\xeancia direta ao ",null,null,C.a6,null,null,null,null,null,null,null)
D.dNT=new A.bl(", ",null,null,C.a6,null,null,null,null,null,null,null)
D.dO3=new A.bl(" \xe0 esquerda e ",null,null,C.a6,null,null,null,null,null,null,null)
D.at3=new A.bl("O ",null,null,C.a6,null,null,null,null,null,null,null)
D.dOd=new A.bl("quem cita ele",null,null,C.a6,null,null,null,null,null,null,C.eA)
D.dOp=new A.bl(" menciona o ",null,null,C.a6,null,null,null,null,null,null,null)
D.dOz=new A.bl("quem ele cita",null,null,C.a6,null,null,null,null,null,null,C.eA)
D.dOD=new A.bl("Artigo: ",null,null,C.a6,null,null,null,null,null,null,null)
D.aVe=new A.C(0.7019607843137254,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dR7=new A.o(!0,D.aVe,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Y4=new A.C(0.6,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dS5=new A.o(!0,D.Y4,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dSN=new A.o(!0,C.a7,null,null,null,null,20,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dST=new A.o(!0,C.a0,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aR9=new A.C(0.6,0.9921568627450981,0.8784313725490196,0.2784313725490196,C.p)
D.dTp=new A.o(!0,C.a7,D.aR9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.XP=new A.C(0.8,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dUt=new A.o(!0,D.XP,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dUO=new A.o(!0,C.o,null,null,null,null,16,C.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYd=new A.o(!0,D.Y4,null,null,null,null,12,null,C.bw,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0l=new A.o(!0,C.a7,null,null,null,null,null,C.aI,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e6o=new A.D("Trecho da men\xe7\xe3o:",null,R.pv,null,null,null,null,null,null,null,null)
D.e7a=new A.D("\ud83d\udca1 O que isso significa?",null,F.atv,null,null,null,null,null,null,null,null)
D.ea0=new A.D("Log de atividade",null,Ac.avk,null,null,null,null,null,null,null,null)
D.dTK=new A.o(!0,D.XP,null,null,null,null,14,C.aI,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ebp=new A.D("Nenhuma conex\xe3o encontrada",null,D.dTK,null,null,null,null,null,null,null,null)
D.ecA=new A.D("Parar",null,null,null,null,null,null,null,null,null,null)
D.eh8=new A.D("Gera\xe7\xe3o restrita a conta administrativa, igual ao acesso pelas Fun\xe7\xf5es do admin em Estudos Jur\xeddicos.",null,C.bt,null,null,null,null,null,null,null,null)
D.f9O=new B.adp("Gerar Explica\xe7\xf5es (IA)","IA gera explica\xe7\xf5es artigo por artigo",null,null)
D.Au=new B.afE(0,"pan")
D.HT=new B.afE(1,"scale")
D.fbX=new B.afE(2,"rotate")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eKJ","e39",()=>A.W("art(?:igo)?\\.?\\s*(\\d+[\\.\\d]*(?:-[A-Z])?(?:\xba|\xb0)?)",!1,!1,!1,!1))
x($,"eEd","dyP",()=>{var w=A.EC(D.b4x)
return new B.atc(B.ewj(),B.ewk(),B.ewl(),B.ewm(),w)})})()};
(a=>{a["viGro55gaXgjS3KHhNp/GRd1L90="]=a.current})($__dart_deferred_initializers__);