((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
PX(d){var x=d==null?null:C.b.u(J.a1(d))
return x==null?"":x},
dUp(d,e,f,g,h){return new B.lp(f,d,h,g,e)},
dUr(d){return B.dUq(d)},
dUq(d){var x,w,v=new B.aVH(),u=J.O(d),t=u.h(d,"numero")
if(t==null)t=u.h(d,"artigo")
t=B.PX(t==null?u.h(d,"numero_artigo"):t)
x=B.PX(u.h(d,"caput"))
w=u.h(d,"texto")
return new B.lp(t,x,B.PX(w==null?u.h(d,"conteudo"):w),v.$1(u.h(d,"paragrafos")),v.$1(u.h(d,"incisos")))},
dZL(d,e,f,g,h,i){return new B.pk(e,f,g,i,h,d)},
dMK(d){var x=C.b.cN(d,A.Q("^art\\.?\\s*",!1,!1,!1,!1),""),w=A.Q("[\xba\xb0]",!0,!1,!1,!1)
return C.b.u(A.a8(x,w,""))},
eh3(d){var x,w,v,u,t,s,r=A.a([],y.s)
for(x=$.dSn().iT(0,d),x=new A.nL(x.a,x.b,x.c),w=y.F;x.t();){v=x.d
u=(v==null?w.a(v):v).b[1]
u.toString
t=A.Q("[\xba\xb0]",!0,!1,!1,!1)
u=A.a8(u,t,"")
t=A.Q("\\.+$$",!0,!1,!1,!1)
s=A.a8(u,t,"")
if(!C.c.k(r,s))r.push(s)}return r},
dNK(d,e){var x,w,v,u,t,s=A.Q("art(?:igo)?\\.?\\s*"+A.Qc(e)+"[\xba\xb0]?",!1,!1,!1,!1).bH(d)
if(s==null)return""
x=Math.max(0,s.b.index-60)
w=d.length
v=Math.min(w,s.gcS(0)+60)
u=C.b.Y(d,x,v)
t=x>0?"\u2026":""
w=v<w?"\u2026":""
return t+u+w},
ejU(b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5="^art\\.?\\s*",b6=y.N,b7=A.C(b6,y.J),b8=A.C(b6,b6)
if(c1)for(x=D.Eu.gbU(D.Eu),x=x.gR(x);x.t();){w=x.gC(x)
v=w.a
u=A.eZ(v,b4,b4)<=9?"\xba":""
w=w.b
b7.m(0,v,new B.lp("Art. "+v+u,w,w,C.t,C.t))
b8.m(0,v,b7.h(0,v).a)}for(x=J.ah(b9);x.t();){w=x.gC(x)
v=w.a
u=A.Q(b5,!1,!1,!1,!1)
u=A.fL(v,u,"",0)
t=A.Q("[\xba\xb0]",!0,!1,!1,!1)
s=C.b.u(A.a8(u,t,""))
if(s.length!==0){u=A.Q("^\\d",!0,!1,!1,!1)
u=!u.b.test(s)}else u=!0
if(u)continue
r=b7.h(0,s)
if(r==null||w.c.length>r.c.length)b7.m(0,s,w)
b8.m(0,s,C.b.S(v,"Art")?v:"Art. "+s)}q=c0==null?b4:B.dMK(c0)
p=A.a([],y.S)
o=A.aw(b6)
for(x=new A.eJ(b7,b7.r,b7.e),w=y.s,v=y.U;x.t();){u=x.d
t=u.a
n=A.Q(b5,!1,!1,!1,!1)
t=A.fL(t,n,"",0)
n=A.Q("[\xba\xb0]",!0,!1,!1,!1)
m=C.b.u(A.a8(t,n,""))
for(u=B.eh3(new A.S(A.a([u.c,u.b],w),new B.dkJ(),v).a5(0,"\n")),t=u.length,l=0;l<u.length;u.length===t||(0,A.J)(u),++l){k=u[l]
if(k!==m&&b7.U(0,k)){p.push(new B.Ew(m,k,""))
o.v(0,A.a([m,k],w))}}}if(c1)for(l=0;l<36;++l){j=D.bT1[l]
if(!C.c.aR(p,new B.dkK(j)))p.push(new B.Ew(j.a,j.b,j.c))
o.v(0,A.a([j.a,j.b],w))}i=A.aw(b6)
x=q==null
v=!x
if(v){i.E(0,q)
for(u=p.length,l=0;l<p.length;p.length===u||(0,A.J)(p),++l){h=p[l]
t=h.a
if(t===q)i.E(0,h.b)
if(h.b===q)i.E(0,t)}}else if(c1)i.v(0,D.Eu.gbV(D.Eu))
else i.v(0,o)
g=new B.dkP()
u=i.$ti.i("S<1>")
f=A.B(new A.S(i,b7.gjf(b7),u),u.i("G.E"))
C.c.bE(f,g)
u=y.O
t=u.i("G.E")
if(x)e=A.B(new A.S(p,new B.dkL(i),u),t)
else e=A.B(new A.S(p,new B.dkM(q),u),t)
d=new B.dkQ(b8,q)
a0=A.a([],y.n)
if(v&&b7.U(0,q)){x=A.aw(b6)
for(v=e.length,l=0;u=e.length,l<u;e.length===v||(0,A.J)(e),++l){h=e[l]
if(h.b===q)x.E(0,h.a)}v=A.aw(b6)
for(l=0;l<e.length;e.length===u||(0,A.J)(e),++l){h=e[l]
if(h.a===q)v.E(0,h.b)}u=x.nf(0,v)
a1=A.B(u,A.H(u).c)
C.c.bE(a1,g)
u=x.dn(v)
a2=A.B(u,A.H(u).c)
C.c.bE(a2,g)
x=v.dn(x)
a3=A.B(x,A.H(x).c)
C.c.bE(a3,g)
x=A.a([q],w)
C.c.v(x,a1)
w=new B.dkI(new B.dkT(Math.max(a2.length,Math.max(x.length,a3.length))),a0,d)
w.$2(a2,12)
w.$2(x,142)
w.$2(a3,272)}else{a4=Math.max(1,Math.min(3,C.l.fY(Math.sqrt(f.length))))
for(a5=0;a5<f.length;++a5)a0.push(d.$2(f[a5],new A.r(C.m.a1(a5,a4)*160+20,C.m.k9(a5,a4)*80+20)))}a6=new B.dkR()
a7=A.C(b6,y.A)
for(b6=f.length,x=y.T,l=0;l<f.length;f.length===b6||(0,A.J)(f),++l){a8=f[l]
w=b7.h(0,a8)
w.toString
v=b8.h(0,a8)
if(v==null)v="Art. "+a8
u=A.a([],x)
for(t=C.c.gR(e),n=new A.j4(t,new B.dkN(a8));n.t();){a9=t.gC(0)
b0=a9.a
b1=b8.h(0,b0)
if(b1==null)b1="Art. "+b0
b2=b7.h(0,b0)
if((b2==null?b4:b2.b.length!==0)===!0)b2=b7.h(0,b0).b
else{b2=b7.h(0,b0)
b2=b2==null?b4:b2.c
b2=B.dJM(b2==null?"":b2)}a9=a9.c
if(!(a9.length!==0)){a9=b7.h(0,b0)
a9.toString
a9=B.dNK(a6.$1(a9),a8)}u.push(new B.a1w(b0,b1,b2,a9))}t=A.a([],x)
for(n=C.c.gR(e),a9=new A.j4(n,new B.dkO(a8));a9.t();){b0=n.gC(0)
b1=b0.b
b2=b8.h(0,b1)
if(b2==null)b2="Art. "+b1
b3=b7.h(0,b1)
if((b3==null?b4:b3.b.length!==0)===!0)b3=b7.h(0,b1).b
else{b3=b7.h(0,b1)
b3=b3==null?b4:b3.c
b3=B.dJM(b3==null?"":b3)}b0=b0.c
t.push(new B.a1w(b1,b2,b3,b0.length!==0?b0:B.dNK(a6.$1(w),b1)))}a7.m(0,a8,new B.apk(a8,v,u,t))}return new B.ba8(a0,e,a7)},
dJM(d){return new A.a2(A.a(d.split("\n"),y.s),new B.ddo(),y.e).f7(0,new B.ddp(),new B.ddq())},
aSZ(d){return B.efl(d)},
efl(d){var x=0,w=A.k(y.C),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aSZ=A.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=D.Nm
x=1
break}m=$.bb().b
m===$&&A.d()
s=m
u=4
r=A.a([],y.d)
q=0,m=y.P
case 7:if(!(q<2000)){x=9
break}x=10
return A.b(s.a6(d).aO(0,"numero,caput,texto,paragrafos,incisos").nn(q,q+999).aQ(0,C.hT),$async$aSZ)
case 10:p=f
o=J.dg(p,m)
l=o
J.em(r,new A.a2(l,B.dvs(),A.eG(l).i("a2<aO.E,lp>")))
if(J.ao(o)<1000){x=9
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
return A.b(s.a6(d).aO(0,"*").c9(500).aQ(0,C.hT),$async$aSZ)
case 11:p=f
n=p
m=J.dg(n,y.P)
l=A.H(m).i("a2<aO.E,lp>")
m=A.B(new A.a2(m,B.dvs(),l),l.i("ap.E"))
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$aSZ,w)},
e3Q(d,e,f,g,h){return new B.H9(f,h,g,d,e,null)},
dMP(d){var x,w,v=A.a([],y.a)
for(x=A.T(d).i("S<1>"),w=0;w<5;++w)C.c.v(v,new A.S(d,new B.dlt(D.aaC[w]),x))
return v},
dY3(d){var x,w
if(d instanceof A.rL){x=d.b
if(y.f.b(x)&&J.w(x,"error")!=null)return A.m(J.w(x,"error"))
w=d.c
return w==null?"Erro "+d.a:w}if(d instanceof A.Ck)return d.a
return C.b.cN(A.m(d),"Bad state: ","")},
b5y(d){return B.dY_(d)},
dY_(d){var x=0,w=A.k(y.C),v,u,t,s,r,q,p,o
var $async$b5y=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:p=$.bb().b
p===$&&A.d()
u=A.a([],y.d)
t=d.e,s=y.P,r=0
case 3:if(!(r<2000)){x=5
break}o=J
x=6
return A.b(p.a6(t).aO(0,"numero,caput,texto,incisos,paragrafos").nn(r,r+999).aQ(0,C.hT),$async$b5y)
case 6:q=o.dg(f,s)
C.c.v(u,new A.a2(q,B.dvs(),A.H(q).i("a2<aO.E,lp>")).bF(0,new B.b5z()))
if(q.gD(q)<1000){x=5
break}case 4:r+=1000
x=3
break
case 5:v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b5y,w)},
b5A(d){return B.dY0(d)},
dY0(d){var x=0,w=A.k(y.h),v,u,t,s,r,q,p,o,n,m,l,k
var $async$b5A=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:n=$.bb().b
n===$&&A.d()
u=y.N
t=y.B
s=A.C(u,y.Q)
m=r=y.j
l=J
k=r
x=3
return A.b(n.np("contar_cache_por_lei",A.Z(["p_tabela",d.e],u,t),t).aQ(0,C.hT),$async$b5A)
case 3:m,t=l.dg(k.a(f),y.P),n=A.H(t),t=new A.aY(t,t.gD(t),n.i("aY<aO.E>")),n=n.i("aO.E")
case 4:if(!t.t()){x=5
break}q=t.d
if(q==null)q=n.a(q)
p=J.O(q)
o=p.h(q,"modos_cached")
q=p.h(q,"artigo_numero")
q=q==null?null:C.b.u(J.a1(q))
if(q==null)q=""
s.m(0,q,r.b(o)?J.bv(o,new B.b5B(),u).dw(0):A.aw(u))
x=4
break
case 5:v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b5A,w)},
b5C(d,e,f,g){return B.dY1(d,e,f,g)},
dY1(d,e,f,g){var x=0,w=A.k(y.N),v,u,t,s,r,q
var $async$b5C=A.f(function(h,i){if(h===1)return A.h(i,w)
for(;;)switch(x){case 0:q=$.bb().b
q===$&&A.d()
u=q.gaN().e.a
if(u==null)throw A.t(A.aN("Entre na sua conta para gerar explica\xe7\xf5es."))
q=q.ax
q===$&&A.d()
t=y.N
s=A.Z(["Authorization","Bearer "+u.c],t,t)
x=3
return A.b(q.ky("assistente-juridica",A.Z(["mode",d,"artigoTexto",e,"artigoNumero",f,"leiNome",g],t,t),s).aQ(0,C.Bk),$async$b5C)
case 3:r=i.a
if(y.f.b(r)){q=J.O(r)
if(q.h(r,"error")!=null)throw A.t(A.aN(A.m(q.h(r,"error"))))
v=B.PX(q.h(r,"reply"))
x=1
break}v=""
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b5C,w)},
b5D(d,e,f,g){return B.dY2(d,e,f,g)},
dY2(d,e,f,g){var x=0,w=A.k(y.H),v,u
var $async$b5D=A.f(function(h,i){if(h===1)return A.h(i,w)
for(;;)switch(x){case 0:u=$.bb().b
u===$&&A.d()
v=y.N
x=2
return A.b(u.a6("artigo_ai_cache").ev(0,A.Z(["tabela_codigo",d.e,"numero_artigo",e,"tipo",f,"conteudo",g],v,v)).aQ(0,C.hT),$async$b5D)
case 2:return A.i(null,w)}})
return A.j($async$b5D,w)},
e3P(d){return new B.H8(d,null)},
lp:function lp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aVH:function aVH(){},
aVI:function aVI(){},
aVJ:function aVJ(){},
pk:function pk(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
yP:function yP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ew:function Ew(d,e,f){this.a=d
this.b=e
this.c=f},
fO:function fO(d,e,f){this.a=d
this.b=e
this.c=f},
a1w:function a1w(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
apk:function apk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ba8:function ba8(d,e,f){this.a=d
this.b=e
this.c=f},
dkJ:function dkJ(){},
dkK:function dkK(d){this.a=d},
dkP:function dkP(){},
dkL:function dkL(d){this.a=d},
dkM:function dkM(d){this.a=d},
dkQ:function dkQ(d,e){this.a=d
this.b=e},
dkT:function dkT(d){this.a=d},
dkI:function dkI(d,e,f){this.a=d
this.b=e
this.c=f},
dkR:function dkR(){},
dkS:function dkS(){},
dkN:function dkN(d){this.a=d},
dkO:function dkO(d){this.a=d},
ddo:function ddo(){},
ddp:function ddp(){},
ddq:function ddq(){},
aaB:function aaB(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bMz:function bMz(d){this.a=d},
H9:function H9(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ahv:function ahv(d,e){var _=this
_.d=!0
_.e=null
_.f=!1
_.r=null
_.w=$
_.y=_.x=!0
_.z=!1
_.cb$=d
_.ap$=e
_.c=_.a=null},
cI0:function cI0(d,e){this.a=d
this.b=e},
cI1:function cI1(d,e,f){this.a=d
this.b=e
this.c=f},
cI2:function cI2(d){this.a=d},
cHY:function cHY(d,e){this.a=d
this.b=e},
cHZ:function cHZ(d){this.a=d},
cI_:function cI_(d){this.a=d},
cHX:function cHX(d){this.a=d},
cI6:function cI6(){},
cI7:function cI7(){},
cI5:function cI5(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cI8:function cI8(d,e){this.a=d
this.b=e},
cI3:function cI3(d,e,f){this.a=d
this.b=e
this.c=f},
cI4:function cI4(d,e){this.a=d
this.b=e},
aIN:function aIN(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
OK:function OK(d,e){this.c=d
this.a=e},
aFm:function aFm(){this.d="citado-por"
this.c=this.a=null},
bZF:function bZF(d){this.a=d},
bZE:function bZE(d,e){this.a=d
this.b=e},
bZD:function bZD(d,e){this.a=d
this.b=e},
aiT:function aiT(d,e){this.c=d
this.a=e},
dlt:function dlt(d){this.a=d},
a4m:function a4m(d,e,f){this.a=d
this.b=e
this.c=f},
F4:function F4(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aq8:function aq8(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=!1},
b5E:function b5E(){},
b5F:function b5F(d){this.a=d},
b5G:function b5G(d){this.a=d},
b5H:function b5H(){},
b5z:function b5z(){},
b5B:function b5B(){},
H8:function H8(d,e){this.c=d
this.a=e},
aO1:function aO1(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
cGs:function cGs(d,e){this.a=d
this.b=e},
cGm:function cGm(d){this.a=d},
cGo:function cGo(d,e){this.a=d
this.b=e},
cGl:function cGl(d,e){this.a=d
this.b=e},
cGk:function cGk(){},
cGn:function cGn(d){this.a=d},
cGp:function cGp(d){this.a=d},
cGq:function cGq(d,e){this.a=d
this.b=e},
cGr:function cGr(d){this.a=d},
cGh:function cGh(){},
cGi:function cGi(d,e,f){this.a=d
this.b=e
this.c=f},
cGg:function cGg(d,e,f){this.a=d
this.b=e
this.c=f},
cGj:function cGj(d,e,f){this.a=d
this.b=e
this.c=f},
cGf:function cGf(d,e,f){this.a=d
this.b=e
this.c=f},
akx:function akx(){},
bcd(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.ai(0,e)
w=f.ai(0,e)
return e.ae(0,w.ox(A.av(x.t8(w)/t,0,1)))},
dZq(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.ai(0,q),o=e.b,n=o.ai(0,q),m=e.d,l=m.ai(0,q),k=p.t8(n),j=n.t8(n),i=p.t8(l),h=l.t8(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bcd(d,q,o),B.bcd(d,o,x),B.bcd(d,x,m),B.bcd(d,m,q)]
v=A.dW()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bm()},
dJ_(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dKo(d,e){var x,w,v,u,t,s,r=new A.cC(new Float64Array(16))
r.bJ(d)
r.kp(r)
x=e.a
w=e.b
v=new A.dh(new Float64Array(3))
v.e8(x,w,0)
v=r.kL(v)
u=e.c
t=new A.dh(new Float64Array(3))
t.e8(u,w,0)
t=r.kL(t)
w=e.d
s=new A.dh(new Float64Array(3))
s.e8(u,w,0)
s=r.kL(s)
u=new A.dh(new Float64Array(3))
u.e8(x,w,0)
u=r.kL(u)
x=new A.dh(new Float64Array(3))
x.bJ(v)
w=new A.dh(new Float64Array(3))
w.bJ(t)
v=new A.dh(new Float64Array(3))
v.bJ(s)
t=new A.dh(new Float64Array(3))
t.bJ(u)
return new A.M8(x,w,v,t)},
dIP(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.L,w=0;w<4;++w){v=r[w]
u=B.dZq(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.r(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.r(x.a,t)}return B.duy(x)},
duy(d){return new A.r(A.di6(C.l.aT(d.a,9)),A.di6(C.l.aT(d.b,9)))},
eaL(d,e){if(d.q(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.H:C.C},
L5:function L5(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
adf:function adf(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.el$=f
_.bM$=g
_.c=_.a=null},
c3L:function c3L(){},
aGw:function aGw(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
acP:function acP(d,e){this.a=d
this.b=e},
ajW:function ajW(){}},D,E,F,G
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[7],B)
D=c[39]
E=c[20]
F=c[40]
G=c[37]
B.lp.prototype={}
B.pk.prototype={}
B.yP.prototype={}
B.Ew.prototype={}
B.fO.prototype={}
B.a1w.prototype={}
B.apk.prototype={}
B.ba8.prototype={}
B.aaB.prototype={
B(d){var x=null,w=A.R(new A.bX(C.ab,x,x,A.aK(!1,C.B,!0,x,A.ar(!1,x,!0,C.yY,C.aq,!0,x,x,x,x,x,x,x,x,x,x,x,new B.bMz(d),x,x,x,x,x,x,x),C.h,C.aG,0,x,x,C.aq,x,x,C.N),x),1),v=y.p,u=A.a([A.c(this.c,x,1,C.u,x,x,C.Gp,C.I,x,x)],v),t=this.d
if(t!=null&&t.length!==0)u.push(A.c(t,x,1,C.u,x,x,C.bt,C.I,x,x))
u=A.u(u,C.j,x,C.ah,C.e,0,C.i)
t=this.e
return A.p(x,A.cf(!1,new A.b8(C.h2,new A.y(C.ce,A.F(A.a([w,new A.bK(1,C.ak,u,x),A.R(new A.bX(C.aH,x,x,t==null?C.me:t,x),1)],v),C.j,x,C.d,C.e,0,x,x),x),x),C.U,!0),C.h,x,x,C.lf,x,x,x,x,x,x,x,x)}}
B.H9.prototype={
N(){return new B.ahv(null,null)}}
B.ahv.prototype={
gNX(){var x,w=this,v=w.w
if(v===$){x=A.cc(null,C.iu,null,1,null,w)
w.w!==$&&A.b5()
w.w=x
v=x}return v},
aFc(d){var x,w,v=this
if(d!=null)v.x=d
if(!v.x||v.z||!v.y){x=v.gNX()
x.b_(0)
w=x.x
w===$&&A.d()
if(w===0)x.sA(0,0.25)}else{x=v.gNX()
w=x.r
if(!(w!=null&&w.a!=null))x.h0(0)}},
aFb(){return this.aFc(null)},
b9(){var x,w=this
w.bK()
x=w.c
x.toString
w.y=A.lG(x).a
x=w.c
x.toString
w.z=A.a5(x,C.aV,y.w).w.ax
w.aFb()},
a0(){this.a4()
this.NW()},
p(){this.gNX().p()
this.b1d()},
NW(){return this.baL()},
baL(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$NW=A.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k={}
x=3
return A.b(A.bf(),$async$NW)
case 3:j=e
if(s.c!=null)s.l(new B.cI0(s,j))
r=s.a
q=r.r
if(q==null)q=D.Nm
k.a=q
p=r.c
r=r.f
o=C.b.u(p==null?"":p).toUpperCase()
n=A.bm(B.dMK(r==null?"":r),null)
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
return A.b(B.aSZ(r),$async$NW)
case 10:h.a=e
u=2
x=9
break
case 7:u=6
i=t.pop()
k.a=D.Nm
x=9
break
case 6:x=2
break
case 9:case 5:if(s.c==null){x=1
break}s.l(new B.cI1(k,s,m))
case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$NW,w)},
NB(){var x=0,w=A.k(y.H),v=this
var $async$NB=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:v.l(new B.cI2(v))
x=3
return A.b(A.bf(),$async$NB)
case 3:x=2
return A.b(e.aP("String","grafo-banner-dismissed","1"),$async$NB)
case 2:return A.i(null,w)}})
return A.j($async$NB,w)},
b3l(d){var x=this,w=null,v=x.e,u=v==null?w:v.c.h(0,d.a)
if(u==null)return
x.l(new B.cHY(x,d))
v=x.c
v.toString
A.d_(C.G,C.A.j(0.3),new B.cHZ(u),w,v,!0,!0,!0,w,w,!1,!1,y.H).f9(new B.cI_(x))},
B(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.e,j=k==null,i=!j,h=l
if(i)for(x=k.a,w=x.length,v=0;v<w;++v){u=x[v]
if(u.d){h=u
break}}t=h==null?l:h.b
x=t==null
if(!x){j=j?l:k.b.length===0
s=j===!0}else s=!1
j=m.a.e
if((j==null?l:j.length!==0)===!0)j=x?j:A.m(j)+" \xb7 "+t
else j=x?"Artigos conectados":t
if(i&&k.a.length!==0){w=C.aG.j(0.6)
r=A.o(999)
q=k.b.length
w=A.p(l,A.c(x?""+k.a.length+" arts \xb7 "+q+" conex\xf5es":""+q+" conex\xf5es",l,l,l,l,l,C.bt,l,l,l),C.h,l,l,new A.q(w,l,l,r,l,l,C.k),l,l,l,l,C.eH,l,l,l)}else w=l
r=y.p
w=A.a([new B.aaB("Grafo de Conex\xf5es",j,w,l)],r)
if(!m.f&&!m.d&&i&&k.a.length!==0){j=C.o.j(0.1)
q=A.a3(C.o.j(0.2),1)
p=A.o(12)
o=A.R(A.eA(A.bu(x?D.bUI:A.a([A.bu(l,l,l,l,l,l,l,l,l,l,"Este mapa mostra s\xf3 o "+t+": "),D.dlV,D.dlL,D.dmg,D.dln],y.R),l,l,l,l,l,l,l,l,l,l),l,l,l,D.ds1,l),1)
n=C.aG.j(0.6)
w.push(A.p(l,A.F(A.a([D.bbq,C.V,o,A.aK(!1,C.B,!0,l,A.ar(!1,l,!0,D.di9,C.aq,!0,l,l,l,l,l,l,l,l,l,l,l,m.gbil(),l,l,l,l,l,l,l),C.h,n,0,l,l,C.aq,l,l,C.N)],r),C.n,l,C.d,C.e,0,l,l),C.h,l,l,new A.q(j,l,q,p,l,l,C.k),l,l,l,C.Ka,C.b3,l,l,l))}if(m.d)j=C.eD
else if(!i||k.a.length===0||s)j=new A.y(C.YI,A.u(A.a([D.bcT,C.y,D.dJw,C.M,A.c(x?"Este artigo n\xe3o cita outros dispositivos, ou a lei n\xe3o possui refer\xeancias cruzadas detectadas.":"O "+t+" n\xe3o cita outro artigo e nenhum artigo cita ele nas refer\xeancias detectadas.",l,l,l,l,l,F.asu,C.I,l,l)],r),C.j,l,C.ah,C.e,0,C.i),l)
else{j=A.a([A.cI(0,m.bsI(k),l)],r)
if(m.r==null){i=C.v.j(0.9)
r=A.a3(C.a1.j(0.5),1)
q=A.o(999)
j.push(A.b7(l,A.aU(A.p(l,A.c(x?"Toque em um artigo para ver suas conex\xf5es":"Toque em um artigo ligado ao "+t,l,l,l,l,l,C.bt,l,l,l),C.h,l,l,new A.q(i,l,r,q,l,l,C.k),l,l,l,l,G.Yg,l,l,l),l,l,l),l,l,0,0,12,l))}j=new A.aI(C.R,l,C.Z,C.r,j,l)}w.push(A.R(j,1))
return A.bT(l,C.Q,A.u(w,C.j,l,C.d,C.e,0,C.i),l,l,l,l)},
bsI(d){var x=d.a,w=A.T(x).i("a2<1,X>")
return A.dz(new B.cI5(this,new A.a2(x,new B.cI6(),w).i9(0,C.pu)+180,new A.a2(x,new B.cI7(),w).i9(0,C.pu)+100,d))}}
B.aIN.prototype={
aH(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
$.aC()
x=A.aZ()
x.r=C.a1.j(0.55).gA(0)
for(w=a6.a,v=a6.b,u=0;u<w;u+=20)for(t=0;t<v;t+=20)a5.b6(new A.r(u,t),1,x)
$.aC()
s=A.aZ()
s.r=C.o.gA(0)
s.c=2
s.b=C.b9
r=A.aZ()
r.r=C.o.gA(0)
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
if(a3>a2)a5.bQ(new A.r(i+h*a2,f+e*a2),new A.r(i+h*a3,f+e*a3),s)
a1+=13}i=$.aC()
f=A.a([],q)
a4=new A.bN(i.r,C.ap,null,null,f)
f.push(new A.cE(j,g))
a4.da()
j-=h*10
i=-e*5
e=g-e*10
h*=5
g=new A.ba(j+i,e+h)
f.push(g)
a0=a4.f
if(a0!=null)g.cE(a0)
a4.da()
j=new A.ba(j-i,e-h)
f.push(j)
i=a4.f
if(i!=null)j.cE(i)
a4.da()
j=new A.dJ()
f.push(j)
i=a4.f
if(i!=null)j.cE(i)
a4.da()
a5.by(a4,r)}},
cV(d){return d.d!==this.d||d.b!==this.b||d.c!==this.c}}
B.OK.prototype={
N(){return new B.aFm()}}
B.aFm.prototype={
B(d){var x,w,v,u,t=this,s=null,r=t.a.c,q=A.a5(d,C.Y,y.w).w,p=A.p(s,s,C.h,s,s,new A.q(C.a_.j(0.2),s,s,A.o(999),s,s,C.k),s,4,s,C.BB,s,s,s,40),o=A.R(A.c(r.b,s,1,C.u,s,s,D.dsl,s,s,s),1),n=C.aG.j(0.6),m=y.p
n=A.F(A.a([o,A.aK(!1,C.B,!0,s,A.ar(!1,s,!0,D.did,C.aq,!0,s,s,s,s,s,s,s,s,s,s,s,new B.bZF(d),s,s,s,s,s,s,s),C.h,n,0,s,s,C.aq,s,s,C.N)],m),C.j,s,C.d,C.e,0,s,s)
o=r.c
x=r.d
w=A.F(A.a([t.aqj("citado-por","\xc9 citado por",o.length),C.bM,t.aqj("cita","Cita",x.length)],m),C.j,s,C.d,C.e,0,s,s)
if(t.d==="citado-por")if(o.length===0)o=D.c4X
else{x=A.a([],m)
for(v=o.length,u=0;u<o.length;o.length===v||(0,A.J)(o),++u)C.c.v(x,A.a([t.ats(o[u],!0),C.y],m))
o=x}else if(x.length===0)o=D.c_t
else{o=A.a([],m)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.J)(x),++u)C.c.v(o,A.a([t.ats(x[u],!1),C.y],m))}return A.p(s,A.u(A.a([p,new A.y(D.b_m,n,s),new A.y(C.Yo,w,s),A.R(A.bw(!0,s,o,s,s,D.b_e,s,s,C.C,!1),1)],m),C.j,s,C.d,C.e,0,C.i),C.h,s,s,C.TN,s,q.a.b*0.8,s,s,s,s,s,s)},
aqj(d,e,f){var x=null,w=this.d===d,v=w?C.o:C.aG.j(0.5),u=A.o(12),t=A.o(12),s=f>0?" ("+f+")":""
return A.R(A.aK(!1,C.B,!0,u,A.ar(!1,t,!0,new A.y(C.ix,A.c(e+s,x,x,x,x,x,A.a6(x,x,w?C.f:C.a_,x,x,x,x,x,x,x,x,12,x,x,C.W,x,x,!0,x,x,x,x,x,x,x,x),C.I,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.bZE(this,d),x,x,x,x,x,x,x),C.h,v,0,x,x,x,x,x,C.N),1)},
ats(d,e){var x,w,v,u,t,s=null,r=this.a.c,q=e?C.aG.j(0.4):C.o.j(0.1),p=A.a3(e?C.a1.j(0.5):C.o.j(0.2),1),o=A.o(12),n=e?C.ey:C.ku,m=d.b,l=y.p
n=A.a([A.F(A.a([A.af(n,e?C.a_:C.o,s,s,s,14),C.O,A.c(m,s,s,s,s,s,C.zz,s,s,s)],l),C.j,s,C.d,C.e,0,s,s)],l)
x=d.d
if(x.length!==0){w=C.Q.j(0.6)
v=A.a3(C.a1.j(0.3),1)
u=A.o(8)
C.c.v(n,A.a([C.y,A.p(s,A.u(A.a([D.dEG,C.ad,this.bIl(x,e?r.a:d.a)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.q(w,s,v,u,s,s,C.k),s,s,s,C.xf,C.YU,s,s,s)],l))}n.push(C.y)
x=C.o.j(0.05)
w=A.a3(C.o.j(0.1),1)
v=A.o(8)
u=y.R
t=r.b
n.push(A.p(s,A.u(A.a([D.dFr,C.ad,A.eA(e?A.bu(A.a([D.aqC,A.bu(s,s,s,s,s,s,s,s,s,C.ek,m),D.dlz,A.bu(s,s,s,s,s,s,s,s,s,C.ek,t),A.bu(s,s,s,s,s,s,s,s,s,s,". Isso significa que o conte\xfado do "+m+" depende ou complementa o que est\xe1 disposto no "+t+". Para compreens\xe3o completa, ambos devem ser lidos em conjunto.")],u),s,s,s,s,s,s,s,s,s,s):A.bu(A.a([D.aqC,A.bu(s,s,s,s,s,s,s,s,s,C.ek,t),D.dm6,A.bu(s,s,s,s,s,s,s,s,s,C.ek,m),A.bu(s,s,s,s,s,s,s,s,s,s," em seu texto. Isso indica que o conte\xfado do "+t+" se baseia, remete ou condiciona algo ao que est\xe1 previsto no "+m+".")],u),s,s,s,s,s,s,s,s,s,s),s,s,s,D.doN,s)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.q(x,s,w,v,s,s,C.k),s,s,s,C.xf,C.kr,s,s,s))
n.push(C.y)
m=d.c
n.push(new A.y(C.xf,A.c(m.length===0?"Sem texto dispon\xedvel":m,s,s,s,s,s,D.dpH,s,s,s),s))
return A.p(s,A.u(n,C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.q(q,s,p,o,s,s,C.k),s,s,s,s,C.b3,s,s,s)},
bIl(d,e){var x,w,v,u,t,s,r,q=null,p=A.Q("(art(?:igo)?\\.?\\s*"+A.Qc(e)+"[\xba\xb0]?)",!1,!1,!1,!1),o=A.a([],y.o)
for(x=p.iT(0,d),x=new A.nL(x.a,x.b,x.c),w=y.F,v=0;x.t();){u=x.d
t=(u==null?w.a(u):u).b
s=t.index
if(s>v){r=C.b.Y(d,v,s)
o.push(new A.bg(r,q,q,C.a2,q,q,q,q,q,q,q))}v=s+t[0].length
t=C.b.Y(d,s,v)
o.push(new A.bg(t,q,q,C.a2,q,q,q,q,q,q,D.dqX))}if(v<d.length)o.push(A.bu(q,q,q,q,q,q,q,q,q,q,C.b.aM(d,v)))
return A.eA(A.bu(o,q,q,q,q,q,q,q,q,q,q),q,q,q,D.dvE,q)}}
B.aiT.prototype={
B(d){var x=null
return new A.y(C.mQ,A.c(this.c,x,x,x,x,x,C.el,C.I,x,x),x)}}
B.a4m.prototype={}
B.F4.prototype={
t2(d,e,f,g,h,i,j,k,l,a0,a1){var x=this,w=a0==null?x.a:a0,v=i==null?x.b:i,u=d==null?x.c:d,t=k==null?x.d:k,s=l==null?x.e:l,r=a1==null?x.f:a1,q=g==null?x.r:g,p=h==null?x.x:h,o=f==null?x.y:f,n=e==null?x.z:e,m=j==null?x.Q:j
return new B.F4(w,v,u,t,s,r,q,x.w,p,o,n,m)},
bOE(d,e){var x=null
return this.t2(x,x,x,d,x,e,x,x,x,x,x)},
aK8(d){var x=null
return this.t2(x,d,x,x,x,x,x,x,x,x,x)},
bOG(d,e){var x=null
return this.t2(x,x,x,x,x,x,x,x,d,x,e)},
bOD(d,e){var x=null
return this.t2(d,x,x,x,x,x,x,x,e,x,x)},
bOr(d){var x=null
return this.t2(x,x,d,x,x,x,x,x,x,x,x)},
bOy(d){var x=null
return this.t2(x,x,x,x,x,x,x,d,x,x,x)},
bOt(d){var x=null
return this.t2(x,x,x,x,d,x,x,x,x,x,x)},
bOF(d,e){var x=null
return this.t2(x,x,x,d,x,x,x,x,x,e,x)},
bOw(d){var x=null
return this.t2(x,x,x,x,x,x,d,x,x,x,x)},
bOA(d){var x=null
return this.t2(x,x,x,x,x,x,x,x,x,d,x)}}
B.aq8.prototype={
Gv(d,e){var x,w,v,u=new A.aT(Date.now(),0,!1),t=new B.b5E(),s=A.m(t.$1(A.jg(u))),r=A.m(t.$1(A.l3(u)))
t=A.m(t.$1(A.z3(u)))
x=this.f
w=x.a
v=A.B(w.Q,y.K)
v.push(new B.a4m(s+":"+r+":"+t,d,e))
x.sA(0,w.bOw(v))},
Ox(d){return this.Gv(d,"info")},
hB(){this.r=!0
var x=this.f
x.sA(0,x.a.bOA(!1))
this.Ox("\u23f9\ufe0f Processamento interrompido pelo usu\xe1rio.")},
yT(d,e){return this.bVb(d,e)},
bVb(b8,b9){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7
var $async$yT=A.f(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b4=s.f
if(b4.a.a){x=1
break}h=B.dMP(b8)
g=A.T(h).i("S<1>")
f=A.B(new A.S(h,new B.b5F(b9),g),g.i("G.E"))
h=f.length
if(h===0){x=1
break}s.r=!1
b4.sA(0,new B.F4(!0,"","","",0,0,0,h,0,0,0,D.a8d))
s.Ox("\ud83d\ude80 Iniciando processamento de "+f.length+" lei(s)...")
h=y.H,g=s.d,e=s.c,d=y.s,a0=y.U,a1=a0.i("G.E"),a2=s.b,a3=y.N,a4=y.Q,a5=s.a,a6=0
case 3:if(!(a7=f.length,a6<a7)){x=5
break}if(s.r){x=5
break}r=f[a6]
b4.sA(0,b4.a.bOE(a6,r.b+" ("+r.c+")"))
s.Ox("\ud83d\udcd6 Processando: "+r.b+" ("+r.c+")")
q=null
u=7
x=10
return A.b(a5.$1(r),$async$yT)
case 10:q=c1
u=2
x=9
break
case 7:u=6
b5=t.pop()
s.Gv("\u274c Erro ao carregar artigos de "+r.c,"error")
a7=b4.a
b4.sA(0,a7.aK8(a7.z+1))
x=4
break
x=9
break
case 6:x=2
break
case 9:p=A.C(a3,a4)
u=12
x=15
return A.b(a2.$1(r),$async$yT)
case 15:p=c1
u=2
x=14
break
case 12:u=11
b6=t.pop()
s.Ox("\u26a0\ufe0f Fallback: verifica\xe7\xe3o individual para "+r.c)
x=14
break
case 11:x=2
break
case 14:b4.sA(0,b4.a.bOG(0,J.ao(q)))
a9=0
case 16:if(!(a9<J.ao(q))){x=17
break}if(s.r){x=17
break}o=J.w(q,a9)
n=o.a;++a9
b4.sA(0,b4.a.bOD(n,a9))
b0=J.w(p,n)
b1=A.B(new A.S(D.bHg,new B.b5G(b0==null?C.q:b0),a0),a1)
a7=b1.length
if(a7===0){a7=b4.a
b4.sA(0,a7.bOr(a7.y+1))
s.Gv("\u23ed\ufe0f "+r.c+", "+A.m(n)+" [j\xe1 completo]","skip")
x=16
break}b2=0
case 18:if(!(b2<b1.length)){x=20
break}m=b1[b2]
if(s.r){x=20
break}b4.sA(0,b4.a.bOy(m))
u=22
l=o.b.length!==0?o.b:o.c
if(J.x(m,"sugerir_perguntas")){k=A.a([o.b.length!==0?o.b:o.c],d)
J.em(k,o.e)
J.em(k,o.d)
b3=k
l=new A.S(b3,new B.b5H(),A.T(b3).i("S<1>")).a5(0,"\n\n")}x=25
return A.b(e.$4(m,l,n,r.b),$async$yT)
case 25:j=c1
if(J.amh(j).length===0){b3=A.aN("Resposta vazia")
throw A.t(b3)}x=26
return A.b(g.$4(r,n,m,j),$async$yT)
case 26:b3=b4.a
b4.sA(0,b3.bOt(b3.x+1))
s.Gv("\u2705 "+r.c+", "+A.m(n)+" ["+A.m(m)+"]","success")
u=2
x=24
break
case 22:u=21
b7=t.pop()
i=A.V(b7)
b3=b4.a
b4.sA(0,b3.aK8(b3.z+1))
s.Gv("\u274c "+r.c+", "+A.m(n)+" ["+A.m(m)+"]: "+B.dY3(i),"error")
x=24
break
case 21:x=2
break
case 24:x=27
return A.b(A.fw(C.tD,null,h),$async$yT)
case 27:case 19:b1.length===a7||(0,A.J)(b1),++b2
x=18
break
case 20:x=16
break
case 17:s.Gv("\u2705 "+r.c+" finalizado!","success")
case 4:++a6
x=3
break
case 5:b4.sA(0,b4.a.bOF(a7,!1))
s.Ox("\ud83c\udf89 Processamento conclu\xeddo!")
case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$yT,w)}}
B.H8.prototype={
N(){return new B.aO1(A.aw(y.N),new A.eS(0,!0,null,null,null,A.a([],y.g),$.aD()))}}
B.aO1.prototype={
gar7(){var x,w
this.a.toString
x=null
w=$.bb().b
w===$&&A.d()
w=w.gaN().e.a
w=w==null?null:w.r
w=w==null?null:w.z
x=w
return A.vA(x)},
p(){this.e.p()
this.a7()},
B(d){var x,w=null,v=B.dMP(this.a.c)
this.a.toString
x=$.dnY()
return A.bT(w,C.Q,A.u(A.a([D.e4k,A.R(new A.fJ(x.f,new B.cGs(this,v),w,w,y.m),1)],y.p),C.j,w,C.d,C.e,0,C.i),w,w,w,w)},
bl_(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(e.length===0)return C.bf
x=A.T(e).i("a2<1,e>")
w=A.B(new A.a2(e,new B.cGh(),x),x.i("ap.E"))
x=k.d
v=new A.S(w,x.ge3(x),A.T(w).i("S<1>")).gD(0)
u=v===w.length
t=v>0&&!u
s=A.a3(C.a1,1)
r=A.o(8)
q=C.aG.j(0.3)
if(u)p=!0
else p=t&&j
o=y.p
q=A.a([A.ar(!1,j,!0,A.p(j,A.F(A.a([k.ba_(p),C.V,A.c(d,j,j,j,j,j,C.l2,j,j,j),C.bs,A.c(""+v+"/"+w.length,j,j,j,j,j,C.bt,j,j,j)],o),C.j,j,C.d,C.e,0,j,j),C.h,q,j,j,j,j,j,j,C.e7,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.cGi(k,u,w),j,j,j,j,j,j,j)],o)
for(n=0;n<e.length;++n){p=A.a([],o)
if(n>0)p.push(D.aX1)
m=E.dpb(C.o,C.f,C.iL,j,C.nF,!0,x.k(0,e[n].a),C.eC)
l=e[n]
p.push(A.ar(!1,j,!0,new A.y(C.hV,new A.aW(C.H,C.d,C.e,C.j,j,C.i,j,0,A.a([new A.a0(16,16,m,j),C.V,A.p(j,j,C.h,j,j,new A.q(l.f,j,j,j,j,j,C.ac),j,8,j,j,j,j,j,8),C.V,new A.aP(1,C.P,A.c(l.b,j,1,C.u,j,j,C.pa,j,j,j),j),C.V,A.c(l.c,j,j,j,j,j,D.dqt,j,j,j)],o),j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.cGj(k,e,n),j,j,j,j,j,j,j))
C.c.v(q,p)}return A.p(j,A.u(q,C.j,j,C.d,C.e,0,C.i),C.X,j,j,new A.q(C.v,j,s,r,j,j,C.k),j,j,j,j,j,j,j,j)},
ba_(d){return new A.a0(16,16,E.dpb(C.o,C.f,C.iL,null,C.nF,!0,d,C.eC),null)},
aax(d,e,f,g){var x=null,w=A.a3(C.a1,1),v=A.o(8)
return A.R(A.p(x,A.u(A.a([A.af(d,e,x,x,x,20),C.ad,A.c(""+f,x,x,x,x,x,D.dqn,x,x,x),A.c(g,x,x,x,x,x,C.bt,x,x,x)],y.p),C.j,x,C.d,C.e,0,C.i),C.h,x,x,new A.q(C.v,x,w,v,x,x,C.k),x,x,x,x,C.b3,x,x,x),1)},
asb(d,e,f){var x=null,w=y.p
return A.u(A.a([A.F(A.a([A.c(d,x,x,x,x,x,C.bt,x,x,x),A.c(e,x,x,x,x,x,C.bt,x,x,x)],w),C.j,x,C.dS,C.e,0,x,x),C.ad,A.cM(A.o(999),A.fl(C.aG,x,C.o,x,8,x,x,C.l.a_(f,0,1),x),C.X,x)],w),C.j,x,C.d,C.e,0,C.i)}}
B.akx.prototype={
p(){var x=this,w=x.ap$
if(w!=null)w.W(0,x.gcQ())
x.ap$=null
x.a7()},
be(){this.bO()
this.bN()
this.cR()}}
B.L5.prototype={
N(){var x=null,w=y.z
return new B.adf(new A.c5(x,w),new A.c5(x,w),x,x)}}
B.adf.prototype={
ge1(){var x=this.d
if(x===$){this.a.toString
x=A.e4D()
this.d=x}return x},
gWV(){var x,w=$.aJ.aI$.x.h(0,this.e).gaq()
w.toString
x=y.x.a(w).gK(0)
return this.a.f.yR(new A.a7(0,0,0+x.a,0+x.b))},
ga1w(){var x=$.aJ.aI$.x.h(0,this.f).gaq()
x.toString
x=y.x.a(x).gK(0)
return new A.a7(0,0,0+x.a,0+x.b)},
Gz(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.q(0,C.L)){x=new A.cC(new Float64Array(16))
x.bJ(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.cC(new Float64Array(16))
w.bJ(a0)
w.dW(a1.a,a1.b,0,1)
v=B.dKo(w,d.ga1w())
if(d.gWV().ga4X(0))return w
x=d.gWV()
u=d.ay
t=A.ix()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.dW(q/2,o/2,0,1)
t.DX(u)
t.dW(-q/2,-o/2,0,1)
u=new A.dh(new Float64Array(3))
u.e8(r,x,0)
u=t.kL(u)
q=new A.dh(new Float64Array(3))
q.e8(s,x,0)
q=t.kL(q)
x=new A.dh(new Float64Array(3))
x.e8(s,p,0)
x=t.kL(x)
s=new A.dh(new Float64Array(3))
s.e8(r,p,0)
s=t.kL(s)
r=new Float64Array(3)
new A.dh(r).bJ(u)
u=new Float64Array(3)
new A.dh(u).bJ(q)
q=new Float64Array(3)
new A.dh(q).bJ(x)
x=new Float64Array(3)
new A.dh(x).bJ(s)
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
x=new A.dh(new Float64Array(3))
x.e8(m,l,0)
u=new A.dh(new Float64Array(3))
u.e8(k,l,0)
s=new A.dh(new Float64Array(3))
s.e8(k,j,0)
r=new A.dh(new Float64Array(3))
r.e8(m,j,0)
q=new A.dh(new Float64Array(3))
q.bJ(x)
x=new A.dh(new Float64Array(3))
x.bJ(u)
u=new A.dh(new Float64Array(3))
u.bJ(s)
s=new A.dh(new Float64Array(3))
s.bJ(r)
i=new A.M8(q,x,u,s)
h=B.dIP(i,v)
if(h.q(0,C.L))return w
x=w.zQ().a
u=x[0]
x=x[1]
g=a0.ns()
u-=h.a*g
x-=h.b*g
f=new A.cC(new Float64Array(16))
f.bJ(a0)
s=new A.dh(new Float64Array(3))
s.e8(u,x,0)
f.KY(s)
e=B.dIP(i,B.dKo(f,d.ga1w()))
if(e.q(0,C.L))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.cC(new Float64Array(16))
x.bJ(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.cC(new Float64Array(16))
s.bJ(a0)
r=new A.dh(new Float64Array(3))
r.e8(u,x,0)
s.KY(r)
return s},
adX(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.cC(new Float64Array(16))
x.bJ(d)
return x}w=q.ge1().a.ns()
x=q.ga1w()
v=q.gWV()
u=q.ga1w()
t=q.gWV()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.av(s,t.ax,t.at)/w
x=new A.cC(new Float64Array(16))
x.bJ(d)
x.nt(r,r,r,1)
return x},
bue(d,e,f){var x,w,v,u
if(e===0){x=new A.cC(new Float64Array(16))
x.bJ(d)
return x}w=this.ge1().mB(f)
x=new A.cC(new Float64Array(16))
x.bJ(d)
v=w.a
u=w.b
x.dW(v,u,0,1)
x.DX(-e)
x.dW(-v,-u,0,1)
return x},
Yz(d){var x
A:{x=!0
if(D.e6r===d){x=!1
break A}if(D.GY===d){this.a.toString
break A}if(D.zP===d||d==null){this.a.toString
break A}x=null}return x},
axo(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.GY
else return D.zP},
bwX(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.d()
w=x.r
if(w!=null&&w.a!=null){x.b_(0)
x=v.y
x.sA(0,x.a)
x=v.r
if(x!=null)x.a.W(0,v.gYW())
v.r=null}x=v.z
x===$&&A.d()
w=x.r
if(w!=null&&w.a!=null){x.b_(0)
x=v.z
x.sA(0,x.a)
x=v.w
if(x!=null)x.a.W(0,v.gZ0())
v.w=null}v.Q=v.ch=null
v.at=v.ge1().a.ns()
v.as=v.ge1().mB(d.b)
v.ax=v.ay},
bwZ(d){var x,w,v,u,t,s,r=this,q=r.ge1().a.ns(),p=r.x=d.c,o=r.ge1().mB(p),n=r.ch
if(n===D.zP)n=r.ch=r.axo(d)
else if(n==null){n=r.axo(d)
r.ch=n}if(!r.Yz(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.ge1().sA(0,r.adX(r.ge1().a,n*d.d/q))
x=r.ge1().mB(p)
n=r.ge1()
w=r.ge1().a
v=r.as
v.toString
n.sA(0,r.Gz(w,x.ai(0,v)))
u=r.ge1().mB(p)
p=r.as
p.toString
if(!B.duy(p).q(0,B.duy(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ge1().sA(0,r.bue(r.ge1().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.eaL(n,o)}n=r.as
n.toString
s=o.ai(0,n)
r.ge1().sA(0,r.Gz(r.ge1().a,s))
r.as=r.ge1().mB(p)
break}r.a.toString},
bwV(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.W(0,l.gYW())
x=l.w
if(x!=null)x.a.W(0,l.gZ0())
x=l.y
x===$&&A.d()
x.sA(0,x.a)
x=l.z
x===$&&A.d()
x.sA(0,x.a)
x=l.ch
if(!l.Yz(x)){l.Q=null
return}A:{if(D.zP===x){x=d.a.a
if(x.gee()<50){l.Q=null
return}w=l.ge1().a.zQ().a
v=w[0]
w=w[1]
l.a.toString
u=A.SF(0.0000135,v,x.a,0)
l.a.toString
t=A.SF(0.0000135,w,x.b,0)
x=x.gee()
l.a.toString
s=B.dJ_(x,0.0000135,10)
x=u.gyJ()
r=t.gyJ()
q=y.L
p=q.i("fK<bp.T>")
o=l.y
l.r=new A.b1(o,new A.fK(new A.is(C.mx),new A.bh(new A.r(v,w),new A.r(x,r),q),p),p.i("b1<bp.T>"))
o.e=A.cA(0,0,C.l.ac(s*1000),0,0)
o.af(0,l.gYW())
l.y.c8(0)
break A}if(D.GY===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ge1().a.ns()
l.a.toString
m=A.SF(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.dJ_(w,0.0000135,0.1)
x=m.j4(0,s)
w=y.t
v=w.i("fK<bp.T>")
r=l.z
l.w=new A.b1(r,new A.fK(new A.is(C.mx),new A.bh(n,x,w),v),v.i("b1<bp.T>"))
r.e=A.cA(0,0,C.l.ac(s*1000),0,0)
r.af(0,l.gZ0())
l.z.c8(0)
break A}break A}},
br6(d){var x,w,v,u,t,s,r,q=this,p=d.geA(),o=d.gbD(d)
if(y.V.b(d)){x=d.gdB(d)===C.fj
if(x)q.a.toString
if(x){q.a.toString
x=o.ae(0,d.giP())
w=d.giP()
v=A.G9(d.gdM(d),null,w,x)
if(!q.Yz(D.zP)){q.a.toString
return}u=q.ge1().mB(p)
t=q.ge1().mB(p.ai(0,v))
q.ge1().sA(0,q.Gz(q.ge1().a,t.ai(0,u)))
q.a.toString
return}if(d.giP().b===0)return
x=d.giP()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.X.b(d))s=d.ghT(d)
else return
q.a.toString
if(!q.Yz(D.GY))return
u=q.ge1().mB(p)
q.ge1().sA(0,q.adX(q.ge1().a,s))
r=q.ge1().mB(p)
q.ge1().sA(0,q.Gz(q.ge1().a,r.ai(0,u)))
q.a.toString},
bn7(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.d()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.W(0,r.gYW())
r.r=null
q=r.y
q.sA(0,q.a)
return}q=r.ge1().a.zQ().a
x=q[0]
q=q[1]
w=r.ge1()
v=r.ge1().a
u=r.ge1()
t=r.r
s=t.b
t=t.a
w.sA(0,r.Gz(v,u.mB(s.aw(0,t.gA(t))).ai(0,r.ge1().mB(new A.r(x,q)))))},
boG(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.d()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.W(0,s.gZ0())
s.w=null
r=s.z
r.sA(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aw(0,r.gA(r))
r=s.ge1().a.ns()
x=s.ge1()
v=s.x
v===$&&A.d()
u=x.mB(v)
s.ge1().sA(0,s.adX(s.ge1().a,w/r))
t=s.ge1().mB(s.x)
s.ge1().sA(0,s.Gz(s.ge1().a,t.ai(0,u)))},
bpT(){this.l(new B.c3L())},
a0(){var x=this,w=null
x.a4()
x.y=A.cc(w,w,w,1,w,x)
x.z=A.cc(w,w,w,1,w,x)
x.ge1().af(0,x.gayJ())},
b0(d){this.bc(d)
this.a.toString
return},
p(){var x=this,w=x.y
w===$&&A.d()
w.p()
w=x.z
w===$&&A.d()
w.p()
x.ge1().W(0,x.gayJ())
x.a.toString
w=x.ge1()
w.a3$=$.aD()
w.Z$=0
x.b0v()},
B(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ge1().a
w=u.a.w
v=new B.aGw(w,u.e,C.r,!0,x,t,t)
return A.qI(C.fI,A.cn(C.bO,v,C.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,u.gbwU(),u.gbwW(),u.gbwY(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.r(0,-0.005)),u.f,t,t,t,t,t,u.gbr5(),t)}}
B.aGw.prototype={
B(d){var x=this,w=A.Hx(x.w,new A.hP(x.c,x.d),null,x.r,!0)
return A.o3(w,x.e,null)}}
B.acP.prototype={
L(){return"_GestureType."+this.b}}
B.ajW.prototype={
be(){this.bO()
this.bN()
this.fV()},
p(){var x=this,w=x.bM$
if(w!=null)w.W(0,x.gfK())
x.bM$=null
x.a7()}}
var z=a.updateTypes(["D(Ew)","~()","X(yP)","yP(e,r)","~([D?])","ac<~>()","OK(E)","L5(E,aA)","r(yP)","qH(E,F4,l?)","~(CE)","~(Mt)","~(uS)","~(mZ)","lp(a4<e,@>)","ac<K<lp>>(pk)","ac<a4<e,ch<e>>>(pk)","ac<e>(e,e,e,e)","ac<~>(pk,e,e,e)"])
B.aVH.prototype={
$1(d){var x
if(y.j.b(d)){x=J.bv(d,new B.aVI(),y.N).bF(0,new B.aVJ())
x=A.B(x,x.$ti.i("G.E"))}else x=B.PX(d).length===0?C.t:A.a([B.PX(d)],y.s)
return x},
$S:401}
B.aVI.prototype={
$1(d){var x,w
if(y.f.b(d)){x=J.O(d)
w=x.h(d,"texto")
x=B.PX(w==null?x.h(d,"caput"):w)}else x=B.PX(d)
return x},
$S:22}
B.aVJ.prototype={
$1(d){return d.length!==0},
$S:2}
B.dkJ.prototype={
$1(d){return d.length!==0},
$S:2}
B.dkK.prototype={
$1(d){var x=d.a,w=this.a,v=w.a
if(!(x===v&&d.b===w.b))x=x===w.b&&d.b===v
else x=!0
return x},
$S:z+0}
B.dkP.prototype={
$2(d,e){var x=A.bm(d,null),w=A.bm(e,null)
if(x!=null&&w!=null)return C.m.ad(x,w)
return C.b.ad(d,e)},
$S:80}
B.dkL.prototype={
$1(d){var x=this.a
return x.k(0,d.a)&&x.k(0,d.b)},
$S:z+0}
B.dkM.prototype={
$1(d){var x=this.a
return d.a===x||d.b===x},
$S:z+0}
B.dkQ.prototype={
$2(d,e){var x=this.a.h(0,d)
if(x==null)x="Art. "+d
return new B.yP(d,x,e,d===this.b)},
$S:z+3}
B.dkT.prototype={
$1(d){var x=this.a
return 20+C.m.a_(x-d,0,x)*80/2},
$S:238}
B.dkI.prototype={
$2(d,e){var x,w,v,u=this.a.$1(d.length)
for(x=this.b,w=this.c,v=0;v<d.length;++v)x.push(w.$2(d[v],new A.r(e,u+v*80)))},
$S:1958}
B.dkR.prototype={
$1(d){return new A.S(A.a([d.c,d.b],y.s),new B.dkS(),y.U).a5(0,"\n")},
$S:1959}
B.dkS.prototype={
$1(d){return d.length!==0},
$S:2}
B.dkN.prototype={
$1(d){return d.b===this.a},
$S:z+0}
B.dkO.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.ddo.prototype={
$1(d){return C.b.u(d)},
$S:6}
B.ddp.prototype={
$1(d){return d.length!==0},
$S:2}
B.ddq.prototype={
$0(){return""},
$S:40}
B.bMz.prototype={
$0(){return A.fR(this.a)},
$S:0}
B.cI0.prototype={
$0(){return this.a.f=A.bd(J.w(this.b.a,"grafo-banner-dismissed"))==="1"},
$S:0}
B.cI1.prototype={
$0(){var x=this.b
x.e=B.ejU(this.a.a,x.a.f,this.c)
x.d=!1},
$S:0}
B.cI2.prototype={
$0(){return this.a.f=!0},
$S:0}
B.cHY.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.cHZ.prototype={
$1(d){return new B.OK(this.a,null)},
$S:z+6}
B.cI_.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.cHX(x))},
$S:10}
B.cHX.prototype={
$0(){return this.a.r=null},
$S:0}
B.cI6.prototype={
$1(d){return d.c.a},
$S:z+2}
B.cI7.prototype={
$1(d){return d.c.b},
$S:z+2}
B.cI5.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=Math.max(j,a1.b),h=l.c,g=Math.max(h,a1.d),f=(i-j)/2,e=(g-h)/2,d=new B.cI8(f,e)
h=A.C(y.N,y.q)
for(j=l.d,x=j.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
h.m(0,u.a,d.$1(u))}w=l.a
h=A.a([A.cI(0,A.uY(w.gbFN(),A.db(w.gNX(),new B.cI3(w,j,h),k,k)),k)],y.p)
for(j=x.length,v=0;v<x.length;x.length===j||(0,A.J)(x),++v){t=x[v]
s=t.c
r=t.d
q=r?C.o:C.v
p=new A.am(12,12)
o=r?C.o:C.a1
n=r?2:1
m=new A.am(12,12)
r=r?C.f:C.a4
h.push(new A.d6(s.a+f,s.b+e,k,k,k,k,new A.hk(A.ar(!1,new A.az(m,m,m,m),!0,new A.y(C.tJ,A.c(t.b,k,k,k,k,k,new A.n(!0,r,k,k,k,k,11,C.D,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.cI4(w,t),k,k,k,k,k,k,k),C.N,!1,0,q,k,k,k,new A.bc(new A.az(p,p,p,p),new A.an(o,n,C.z,-1)),!0,C.h,C.B,k,k),k))}return new B.L5(D.b_S,new A.a0(i,g,new A.aI(C.R,k,C.Z,C.r,h,k),k),3,0.3,k)},
$S:z+7}
B.cI8.prototype={
$1(d){var x=d.c
return new A.r(x.a+this.a+34,x.b+this.b+15)},
$S:z+8}
B.cI3.prototype={
$2(d,e){var x=null,w=this.a.gNX().x
w===$&&A.d()
return A.ey(x,x,x,new B.aIN(this.b.b,this.c,w,x),C.aT)},
$S:104}
B.cI4.prototype={
$0(){return this.a.b3l(this.b)},
$S:0}
B.bZF.prototype={
$0(){A.ag(this.a,!1).aG(null)
return null},
$S:0}
B.bZE.prototype={
$0(){var x=this.a
return x.l(new B.bZD(x,this.b))},
$S:0}
B.bZD.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dlt.prototype={
$1(d){return d.d===this.a.b},
$S:219}
B.b5E.prototype={
$1(d){return C.b.aV(C.m.n(d),2,"0")},
$S:37}
B.b5F.prototype={
$1(d){return this.a.k(0,d.a)},
$S:219}
B.b5G.prototype={
$1(d){return!this.a.k(0,d)},
$S:2}
B.b5H.prototype={
$1(d){return d.length!==0},
$S:2}
B.b5z.prototype={
$1(d){return d.a.length!==0},
$S:1961}
B.b5B.prototype={
$1(d){return A.m(d)},
$S:22}
B.cGs.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.a
$.aJ.p1$.push(new B.cGm(h))
x=e.w
w=x>0?C.l.ac(e.r/x*100):0
v=e.f
u=v>0?C.l.ac(e.e/v*100):0
t=y.p
s=A.a([],t)
r=e.a
q=!r
if(q){p=this.b
o=A.ik(i,i,i,i,i,i,i,i,i,i,i,C.a4,i,i,i,i,i,i,i,i,i,i,i,i,C.vF,i)
o=A.a([A.F(A.a([D.b2j,A.dk(A.c(C.c.cF(p,new B.cGn(h))?"Desmarcar todas":"Selecionar todas",i,i,i,i,i,i,i,i,i),i,i,i,new B.cGo(h,p),i,o)],t),C.j,i,C.dS,C.e,0,i,i),C.y],t)
for(n=A.T(p).i("S<1>"),m=n.i("G.E"),l=0;l<5;++l){k=D.aaC[l]
j=A.B(new A.S(p,new B.cGp(k),n),m)
C.c.v(o,A.a([h.bl_(k.a,j),C.y],t))}o.push(C.M)
C.c.v(s,o)}if(q){p=h.d
o=p.a===0||!h.gar7()?i:new B.cGq(h,this.b)
p=p.a
n=p!==1?"s":""
s.push(A.d4(D.bg6,i,A.c("Iniciar ("+p+" selecionada"+n+")",i,i,i,i,i,i,i,i,i),o,A.c0(C.o,i,i,i,i,C.f,i,C.jk,i,i,new A.bc(A.o(8),C.x),i,i,i)))}else{h.a.toString
p=$.dnY()
s.push(A.d4(D.b9u,i,D.dKC,p.gbZr(),A.c0(C.cY,i,i,i,i,C.f,i,C.jk,i,i,new A.bc(A.o(8),C.x),i,i,i)))}if(!h.gar7()&&q)C.c.v(s,A.a([C.M,D.dP2],t))
if(!q||e.x>0||e.z>0||e.y>0)C.c.v(s,A.a([C.aF,A.F(A.a([h.aax(C.dN,C.bQ,e.x,"Gerados"),C.V,h.aax(C.dq,C.o,e.y,"J\xe1 existentes"),C.V,h.aax(C.Ch,C.cx,e.z,"Erros")],t),C.j,i,C.d,C.e,0,i,i)],t))
if(r){r=A.a3(C.a1,1)
q=A.o(8)
p=A.a([A.F(A.a([C.FM,C.O,A.R(A.c(e.b,i,1,C.u,i,i,C.QE,i,i,i),1)],t),C.j,i,C.d,C.e,0,i,i)],t)
o=e.c
if(o.length!==0){n=y.R
o=A.a([D.dmk,A.bu(i,i,i,i,i,i,i,i,i,D.dyH,o)],n)
m=e.d
if(m.length!==0)C.c.v(o,A.a([D.dlA,A.bu(i,i,i,i,i,i,i,i,i,C.QX,m)],n))
C.c.v(p,A.a([C.y,A.eA(A.bu(o,i,i,i,i,i,i,i,i,i,i),i,i,i,C.bt,i)],t))}p.push(C.y)
p.push(h.asb("Lei atual",""+e.e+"/"+v+" ("+u+"%)",u/100))
p.push(C.y)
p.push(h.asb("Progresso geral",""+e.r+"/"+x+" ("+w+"%)",w/100))
C.c.v(s,A.a([C.aF,A.p(i,A.u(p,C.n,i,C.d,C.e,0,C.i),C.h,i,i,new A.q(C.v,i,r,q,i,i,C.k),i,i,i,i,C.ae,i,i,i)],t))}x=e.Q.length
if(x!==0){v=A.a3(C.a1,1)
r=A.o(8)
C.c.v(s,A.a([C.aF,A.p(i,A.u(A.a([A.p(i,D.dI9,C.h,i,i,D.aEH,i,i,i,i,C.mU,i,i,1/0),new A.a0(i,256,A.l_(!0,i,h.e,new B.cGr(e),x,i,i,i,C.b3,i,i,C.C,!1),i)],t),C.n,i,C.d,C.e,0,C.i),C.X,i,i,new A.q(C.v,i,v,r,i,i,C.k),i,i,i,i,i,i,i,i)],t))}s.push(C.bv)
return A.bw(!0,i,s,i,i,C.ae,i,i,C.C,!1)},
$S:z+9}
B.cGm.prototype={
$1(d){var x=this.a.e,w=x.f
if(w.length!==0){w=C.c.gd0(w).Q
w.toString
x.f1(w)}},
$S:5}
B.cGo.prototype={
$0(){var x=this.a
return x.l(new B.cGl(x,this.b))},
$S:0}
B.cGl.prototype={
$0(){var x=this.b,w=new A.a2(x,new B.cGk(),A.T(x).i("a2<1,e>")).dw(0)
x=this.a.d
if(w.cF(0,x.ge3(x)))x.a2(0)
else{x.a2(0)
x.v(0,w)}},
$S:0}
B.cGk.prototype={
$1(d){return d.a},
$S:716}
B.cGn.prototype={
$1(d){return this.a.d.k(0,d.a)},
$S:219}
B.cGp.prototype={
$1(d){return d.d===this.a.b},
$S:219}
B.cGq.prototype={
$0(){var x,w=this.a
w.a.toString
x=$.dnY()
return x.yT(this.b,A.cv(w.d,y.N))},
$S:0}
B.cGr.prototype={
$2(d,e){var x,w=null,v=this.a.Q[e]
switch(v.c){case"success":x=C.bQ
break
case"error":x=C.cx
break
case"skip":x=C.a_
break
default:x=C.a4
break}return new A.y(C.tG,A.eA(A.bu(A.a([A.bu(w,w,w,w,w,w,w,w,w,C.bN,"["+v.a+"] "),A.bu(w,w,w,w,w,w,w,w,w,w,v.b)],y.R),w,w,w,w,w,w,w,w,w,w),w,w,w,A.a6(w,w,x,w,w,w,w,w,"monospace",w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w),w)},
$S:128}
B.cGh.prototype={
$1(d){return d.a},
$S:716}
B.cGi.prototype={
$0(){var x=this.a
return x.l(new B.cGg(x,this.b,this.c))},
$S:0}
B.cGg.prototype={
$0(){var x=this.c,w=this.a.d
if(this.b)w.kH(x)
else w.v(0,x)},
$S:0}
B.cGj.prototype={
$0(){var x=this.a
return x.l(new B.cGf(x,this.b,this.c))},
$S:0}
B.cGf.prototype={
$0(){var x=this.a.d,w=this.b,v=this.c
if(x.k(0,w[v].a))x.H(0,w[v].a)
else x.E(0,w[v].a)},
$S:0}
B.c3L.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akx.prototype
x.b1d=x.p
x=B.ajW.prototype
x.b0v=x.p})();(function installTearOffs(){var x=a._static_1,w=a.installStaticTearOff,v=a.installInstanceTearOff,u=a._instance_0u,t=a._instance_1u
x(B,"dvs","dUr",14)
x(B,"ei8","b5y",15)
x(B,"ei9","b5A",16)
w(B,"eia",4,null,["$4"],["b5C"],17,0)
w(B,"eib",4,null,["$4"],["b5D"],18,0)
var s
v(s=B.ahv.prototype,"gbFN",0,0,null,["$1","$0"],["aFc","aFb"],4,0,0)
u(s,"gbil","NB",5)
u(B.aq8.prototype,"gbZr","hB",1)
t(s=B.adf.prototype,"gbwW","bwX",10)
t(s,"gbwY","bwZ",11)
t(s,"gbwU","bwV",12)
t(s,"gbr5","br6",13)
u(s,"gYW","bn7",1)
u(s,"gZ0","boG",1)
u(s,"gayJ","bpT",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a_,[B.lp,B.pk,B.yP,B.Ew,B.fO,B.a1w,B.apk,B.ba8,B.a4m,B.F4,B.aq8])
w(A.js,[B.aVH,B.aVI,B.aVJ,B.dkJ,B.dkK,B.dkL,B.dkM,B.dkT,B.dkR,B.dkS,B.dkN,B.dkO,B.ddo,B.ddp,B.cHZ,B.cI6,B.cI7,B.cI8,B.dlt,B.b5E,B.b5F,B.b5G,B.b5H,B.b5z,B.b5B,B.cGs,B.cGm,B.cGk,B.cGn,B.cGp,B.cGh])
w(A.m6,[B.dkP,B.dkQ,B.dkI,B.cI5,B.cI3,B.cGr])
w(A.kS,[B.ddq,B.bMz,B.cI0,B.cI1,B.cI2,B.cHY,B.cI_,B.cHX,B.cI4,B.bZF,B.bZE,B.bZD,B.cGo,B.cGl,B.cGq,B.cGi,B.cGg,B.cGj,B.cGf,B.c3L])
w(A.ai,[B.aaB,B.aiT,B.aGw])
w(A.a9,[B.H9,B.OK,B.H8,B.L5])
w(A.ab,[B.akx,B.aFm,B.aO1,B.ajW])
v(B.ahv,B.akx)
v(B.aIN,A.K7)
v(B.adf,B.ajW)
v(B.acP,A.HZ)
x(B.akx,A.e0)
x(B.ajW,A.hU)})()
A.lR(b.typeUniverse,JSON.parse('{"OK":{"a9":[],"l":[]},"aaB":{"ai":[],"l":[]},"H9":{"a9":[],"l":[]},"ahv":{"ab":["H9"]},"aIN":{"b3":[]},"aFm":{"ab":["OK"]},"aiT":{"ai":[],"l":[]},"H8":{"a9":[],"l":[]},"aO1":{"ab":["H8"]},"L5":{"a9":[],"l":[]},"adf":{"ab":["L5"]},"aGw":{"ai":[],"l":[]}}'))
var y=(function rtii(){var x=A.aq
return{J:x("lp"),A:x("apk"),S:x("I<Ew>"),d:x("I<lp>"),T:x("I<a1w>"),R:x("I<jG>"),a:x("I<pk>"),n:x("I<yP>"),v:x("I<hG>"),g:x("I<l6>"),s:x("I<e>"),o:x("I<bg>"),p:x("I<l>"),z:x("c5<ab<a9>>"),C:x("K<lp>"),j:x("K<@>"),K:x("a4m"),P:x("a4<e,@>"),f:x("a4<@,@>"),h:x("a4<e,ch<e>>"),e:x("a2<e,e>"),w:x("jd"),q:x("r"),X:x("z1"),V:x("uK"),F:x("Cu"),x:x("au"),Q:x("ch<e>"),N:x("e"),L:x("bh<r>"),t:x("bh<X>"),m:x("fJ<F4>"),O:x("S<Ew>"),U:x("S<e>"),B:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aOI=new A.A(0.30196078431372547,0.1411764705882353,0.1411764705882353,0.1411764705882353,C.p)
D.aEH=new A.q(D.aOI,null,C.HT,null,null,null,C.k)
D.aOm=new A.A(0.5019607843137255,0.2,0.2,0.2,C.p)
D.aX1=new A.hg(1,null,null,null,D.aOm,null)
D.b_e=new A.M(20,0,20,24)
D.b_m=new A.M(20,12,20,0)
D.b_S=new A.M(240,240,240,240)
D.a8d=x([],A.aq("I<a4m>"))
D.b13=new B.F4(!1,"","","",0,0,0,0,0,0,0,D.a8d)
D.dP4=new A.z("Selecione as leis",null,C.l2,null,null,null,C.u,null,1,null,null)
D.b2j=new A.aP(1,C.P,D.dP4,null)
D.b9u=new A.U(C.a_5,16,null,null,null,null)
D.bbq=new A.U(C.hv,20,C.o,null,null,null)
D.b6M=new A.aa(58240,"MaterialIcons",!1)
D.bcT=new A.U(D.b6M,40,C.VY,null,null,null)
D.bg6=new A.U(C.dr,16,null,null,null,null)
D.bHg=x(["explicacao","exemplo","termos","sugerir_perguntas"],y.s)
D.aUi=new B.fO("1","2","A lei anterior do art. 1\xba encontra no art. 2\xba a regra da lei penal no tempo e da lei posterior mais ben\xe9fica.")
D.aU8=new B.fO("1","3","A lei excepcional ou tempor\xe1ria \xe9 a exce\xe7\xe3o que continua valendo para o fato praticado durante a vig\xeancia dela.")
D.aTV=new B.fO("1","12","A legalidade do art. 1\xba tamb\xe9m vale para a lei especial, que recebe as regras gerais do C\xf3digo.")
D.aU9=new B.fO("1","14","S\xf3 h\xe1 crime consumado ou tentado quando os elementos da defini\xe7\xe3o legal anterior se re\xfanem.")
D.aU1=new B.fO("2","3","Os dois tratam da lei no tempo: o art. 2\xba beneficia com a lei nova melhor e o art. 3\xba preserva a lei tempor\xe1ria.")
D.aU3=new B.fO("2","4","Para saber qual lei vale no tempo, o art. 4\xba fixa o momento do crime na a\xe7\xe3o ou omiss\xe3o.")
D.aU4=new B.fO("3","4","O fato precisa ter sido praticado durante a vig\xeancia da lei tempor\xe1ria, e o art. 4\xba diz quando o crime se considera praticado.")
D.aUp=new B.fO("4","6","Tempo e lugar do crime andam juntos: o art. 4\xba fixa o quando e o art. 6\xba fixa o onde.")
D.aUd=new B.fO("4","13","O resultado pode vir depois da a\xe7\xe3o, e o art. 13 decide se esse resultado \xe9 imput\xe1vel a quem agiu.")
D.aU_=new B.fO("4","14","O momento da a\xe7\xe3o importa para separar execu\xe7\xe3o, tentativa e consuma\xe7\xe3o.")
D.aUa=new B.fO("5","6","A territorialidade do art. 5\xba depende do lugar do crime definido no art. 6\xba.")
D.aUh=new B.fO("5","7","O art. 5\xba \xe9 a regra do territ\xf3rio e o art. 7\xba lista quando a lei brasileira alcan\xe7a crime no estrangeiro.")
D.aUk=new B.fO("5","8","Quando a lei brasileira alcan\xe7a fato com pena j\xe1 cumprida fora, o art. 8\xba manda atenuar ou computar.")
D.aUe=new B.fO("5","9","A senten\xe7a estrangeira pode produzir efeitos no Brasil quando a lei brasileira tamb\xe9m alcan\xe7a o caso.")
D.aTZ=new B.fO("6","7","Se o lugar do crime \xe9 o estrangeiro, quem decide o alcance da lei brasileira \xe9 o art. 7\xba.")
D.aU2=new B.fO("7","8","Crime no estrangeiro alcan\xe7ado pelo art. 7\xba pode j\xe1 ter pena cumprida l\xe1 fora, tratada no art. 8\xba.")
D.aU6=new B.fO("7","9","Extraterritorialidade e senten\xe7a estrangeira tratam do mesmo fato julgado ou pun\xedvel fora do Brasil.")
D.aUc=new B.fO("8","9","Pena cumprida e senten\xe7a estrangeira s\xe3o os dois efeitos do julgamento fora do Brasil dentro do pa\xeds.")
D.aUb=new B.fO("10","11","Prazo e fra\xe7\xe3o de pena s\xe3o contas do tempo: o art. 10 conta o prazo e o art. 11 despreza a fra\xe7\xe3o.")
D.aUq=new B.fO("10","16","O arrependimento posterior tem prazo at\xe9 o recebimento da den\xfancia ou da queixa, contado pela regra do art. 10.")
D.aUr=new B.fO("11","14","A redu\xe7\xe3o da tentativa gera fra\xe7\xe3o de pena, e o art. 11 diz quais fra\xe7\xf5es n\xe3o entram na conta.")
D.aU7=new B.fO("11","16","A redu\xe7\xe3o do arrependimento posterior tamb\xe9m passa pela regra das fra\xe7\xf5es n\xe3o comput\xe1veis.")
D.aU5=new B.fO("12","18","As regras gerais do C\xf3digo, como dolo e culpa do art. 18, valem para a lei especial sem disposi\xe7\xe3o diversa.")
D.aUs=new B.fO("13","14","Sem rela\xe7\xe3o de causalidade com o resultado, n\xe3o se fecha o crime consumado do art. 14.")
D.aUo=new B.fO("13","15","Impedir o resultado no arrependimento eficaz corta a imputa\xe7\xe3o que o art. 13 ligaria ao agente.")
D.aUj=new B.fO("13","18","Causa do resultado e dolo ou culpa decidem juntos se o resultado \xe9 imput\xe1vel.")
D.aUl=new B.fO("13","19","Resultado que agrava a pena s\xf3 \xe9 imputado a quem o causou ao menos culposamente.")
D.aTY=new B.fO("14","15","Desistir na execu\xe7\xe3o ou impedir o resultado separa a tentativa pun\xedvel dos atos j\xe1 praticados.")
D.aUt=new B.fO("14","17","A tentativa do art. 14 n\xe3o se pune quando o crime imposs\xedvel do art. 17 aparece.")
D.aUn=new B.fO("14","18","Consuma\xe7\xe3o e tentativa dependem do dolo ou da culpa com que o agente atuou.")
D.aTX=new B.fO("15","16","Desist\xeancia e arrependimento eficaz v\xeam antes do resultado, arrependimento posterior vem depois dele.")
D.aTW=new B.fO("16","20","Reparar o dano reduz a pena, mas erro sobre elemento do tipo pode excluir o dolo antes disso.")
D.aUg=new B.fO("17","20","Meio ineficaz, objeto impr\xf3prio e erro sobre elemento do tipo s\xe3o caminhos diferentes para n\xe3o punir como crime consumado.")
D.aUf=new B.fO("18","19","O resultado agravante exige ao menos culpa, ligando dolo e culpa do art. 18 \xe0 agrava\xe7\xe3o do art. 19.")
D.aU0=new B.fO("18","20","Erro sobre elemento do tipo exclui o dolo e pode deixar s\xf3 a culpa, se prevista em lei.")
D.aUm=new B.fO("19","20","Agrava\xe7\xe3o pelo resultado e erro sobre o tipo decidem at\xe9 onde a culpa do agente alcan\xe7a.")
D.bT1=x([D.aUi,D.aU8,D.aTV,D.aU9,D.aU1,D.aU3,D.aU4,D.aUp,D.aUd,D.aU_,D.aUa,D.aUh,D.aUk,D.aUe,D.aTZ,D.aU2,D.aU6,D.aUc,D.aUb,D.aUq,D.aUr,D.aU7,D.aU5,D.aUs,D.aUo,D.aUj,D.aUl,D.aTY,D.aUt,D.aUn,D.aTX,D.aTW,D.aUg,D.aUf,D.aU0,D.aUm],A.aq("I<fO>"))
D.dlu=new A.bg("Este mapa mostra como os artigos desta lei ",null,null,C.a2,null,null,null,null,null,null,null)
D.dlW=new A.bg("se citam entre si",null,null,C.a2,null,null,null,null,null,null,C.ek)
D.dmr=new A.bg(". Cada ponto \xe9 um artigo e as setas mostram refer\xeancias cruzadas. Toque em qualquer artigo para ver os detalhes da conex\xe3o.",null,null,C.a2,null,null,null,null,null,null,null)
D.bUI=x([D.dlu,D.dlW,D.dmr],y.R)
D.ea2=new B.aiT("Este artigo n\xe3o cita outros dispositivos.",null)
D.c_t=x([D.ea2],y.p)
D.Nm=x([],y.d)
D.ea3=new B.aiT("Nenhum artigo cita este dispositivo.",null)
D.c4X=x([D.ea3],y.p)
D.d45=new A.P("Constitui\xe7\xe3o","constituicao")
D.d0f=new A.P("C\xf3digos","codigo")
D.d07=new A.P("Estatutos","estatuto")
D.d4U=new A.P("Leis Especiais","lei-especial")
D.d0o=new A.P("Previdenci\xe1rio","previdenciario")
D.aaC=x([D.d45,D.d0f,D.d07,D.d4U,D.d0o],A.aq("I<+(e,e)>"))
D.cG5={"1":0,"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"8":7,"9":8,"10":9,"11":10,"12":11,"13":12,"14":13,"15":14,"16":15,"17":16,"18":17,"19":18,"20":19}
D.Eu=new A.W(D.cG5,["Anterioridade da Lei","Lei penal no tempo","Lei excepcional ou tempor\xe1ria","Tempo do crime","Territorialidade","Lugar do crime","Extraterritorialidade","Pena cumprida no estrangeiro","Efic\xe1cia de senten\xe7a estrangeira","Contagem de prazo","Fra\xe7\xf5es n\xe3o comput\xe1veis da pena","Legisla\xe7\xe3o especial","Rela\xe7\xe3o de causalidade","Crime consumado e tentado","Desist\xeancia volunt\xe1ria e arrependimento eficaz","Arrependimento posterior","Crime imposs\xedvel","Crime doloso e culposo","Agrava\xe7\xe3o pelo resultado","Erro sobre elementos do tipo"],A.aq("W<e,e>"))
D.di9=new A.a0(24,24,C.a0g,null)
D.did=new A.a0(32,32,C.Mf,null)
D.dln=new A.bg(" \xe0 direita. Toque em um artigo ligado para ver o motivo da conex\xe3o.",null,null,C.a2,null,null,null,null,null,null,null)
D.dlz=new A.bg(" faz refer\xeancia direta ao ",null,null,C.a2,null,null,null,null,null,null,null)
D.dlA=new A.bg(", ",null,null,C.a2,null,null,null,null,null,null,null)
D.dlL=new A.bg(" \xe0 esquerda e ",null,null,C.a2,null,null,null,null,null,null,null)
D.aqC=new A.bg("O ",null,null,C.a2,null,null,null,null,null,null,null)
D.dlV=new A.bg("quem cita ele",null,null,C.a2,null,null,null,null,null,null,C.ek)
D.dm6=new A.bg(" menciona o ",null,null,C.a2,null,null,null,null,null,null,null)
D.dmg=new A.bg("quem ele cita",null,null,C.a2,null,null,null,null,null,null,C.ek)
D.dmk=new A.bg("Artigo: ",null,null,C.a2,null,null,null,null,null,null,null)
D.aRU=new A.A(0.7019607843137254,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.doN=new A.n(!0,D.aRU,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Wx=new A.A(0.6,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dpH=new A.n(!0,D.Wx,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dqn=new A.n(!0,C.a4,null,null,null,null,20,C.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dqt=new A.n(!0,C.a_,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aNB=new A.A(0.6,0.9921568627450981,0.8784313725490196,0.2784313725490196,C.p)
D.dqX=new A.n(!0,C.a4,D.aNB,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Wg=new A.A(0.8,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.ds1=new A.n(!0,D.Wg,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dsl=new A.n(!0,C.o,null,null,null,null,16,C.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dvE=new A.n(!0,D.Wx,null,null,null,null,12,null,C.bh,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dyH=new A.n(!0,C.a4,null,null,null,null,null,C.aC,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dEG=new A.z("Trecho da men\xe7\xe3o:",null,C.p8,null,null,null,null,null,null,null,null)
D.dFr=new A.z("\ud83d\udca1 O que isso significa?",null,C.ar5,null,null,null,null,null,null,null,null)
D.dI9=new A.z("Log de atividade",null,C.asO,null,null,null,null,null,null,null,null)
D.drh=new A.n(!0,D.Wg,null,null,null,null,14,C.aC,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dJw=new A.z("Nenhuma conex\xe3o encontrada",null,D.drh,null,null,null,null,null,null,null,null)
D.dKC=new A.z("Parar",null,null,null,null,null,null,null,null,null,null)
D.dP2=new A.z("Gera\xe7\xe3o restrita a conta administrativa, igual ao acesso pelas Fun\xe7\xf5es do admin em Estudos Jur\xeddicos.",null,C.bt,null,null,null,null,null,null,null,null)
D.e4k=new B.aaB("Gerar Explica\xe7\xf5es (IA)","IA gera explica\xe7\xf5es artigo por artigo",null,null)
D.zP=new B.acP(0,"pan")
D.GY=new B.acP(1,"scale")
D.e6r=new B.acP(2,"rotate")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"evI","dSn",()=>A.Q("art(?:igo)?\\.?\\s*(\\d+[\\.\\d]*(?:-[A-Z])?(?:\xba|\xb0)?)",!1,!1,!1,!1))
x($,"epc","dnY",()=>{var w=A.HF(D.b13)
return new B.aq8(B.ei8(),B.ei9(),B.eia(),B.eib(),w)})})()};
(a=>{a["jBk+9eWCulE3XJKRoPYl1xxdjzE="]=a.current})($__dart_deferred_initializers__);