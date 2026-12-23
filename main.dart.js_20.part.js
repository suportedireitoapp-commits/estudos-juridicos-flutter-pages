((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
Qn(d){var x=d==null?null:C.b.u(J.a1(d))
return x==null?"":x},
dX0(d,e,f,g,h){return new B.lu(f,d,h,g,e)},
dX2(d){return B.dX1(d)},
dX1(d){var x,w,v=new B.aWD(),u=J.O(d),t=u.h(d,"numero")
if(t==null)t=u.h(d,"artigo")
t=B.Qn(t==null?u.h(d,"numero_artigo"):t)
x=B.Qn(u.h(d,"caput"))
w=u.h(d,"texto")
return new B.lu(t,x,B.Qn(w==null?u.h(d,"conteudo"):w),v.$1(u.h(d,"paragrafos")),v.$1(u.h(d,"incisos")))},
e1m(d,e,f,g,h,i){return new B.pq(e,f,g,i,h,d)},
dPm(d){var x=C.b.cH(d,A.Q("^art\\.?\\s*",!1,!1,!1,!1),""),w=A.Q("[\xba\xb0]",!0,!1,!1,!1)
return C.b.u(A.a4(x,w,""))},
ejT(d){var x,w,v,u,t,s,r=A.a([],y.s)
for(x=$.dV_().iU(0,d),x=new A.nR(x.a,x.b,x.c),w=y.F;x.t();){v=x.d
u=(v==null?w.a(v):v).b[1]
u.toString
t=A.Q("[\xba\xb0]",!0,!1,!1,!1)
u=A.a4(u,t,"")
t=A.Q("\\.+$$",!0,!1,!1,!1)
s=A.a4(u,t,"")
if(!C.c.k(r,s))r.push(s)}return r},
dQm(d,e){var x,w,v,u,t,s=A.Q("art(?:igo)?\\.?\\s*"+A.QF(e)+"[\xba\xb0]?",!1,!1,!1,!1).bI(d)
if(s==null)return""
x=Math.max(0,s.b.index-60)
w=d.length
v=Math.min(w,s.gcU(0)+60)
u=C.b.Y(d,x,v)
t=x>0?"\u2026":""
w=v<w?"\u2026":""
return t+u+w},
emL(b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5="^art\\.?\\s*",b6=y.N,b7=A.D(b6,y.J),b8=A.D(b6,b6)
if(c1)for(x=D.ES.gbW(D.ES),x=x.gR(x);x.t();){w=x.gC(x)
v=w.a
u=A.eZ(v,b4,b4)<=9?"\xba":""
w=w.b
b7.m(0,v,new B.lu("Art. "+v+u,w,w,C.t,C.t))
b8.m(0,v,b7.h(0,v).a)}for(x=J.ai(b9);x.t();){w=x.gC(x)
v=w.a
u=A.Q(b5,!1,!1,!1,!1)
u=A.h0(v,u,"",0)
t=A.Q("[\xba\xb0]",!0,!1,!1,!1)
s=C.b.u(A.a4(u,t,""))
if(s.length!==0){u=A.Q("^\\d",!0,!1,!1,!1)
u=!u.b.test(s)}else u=!0
if(u)continue
r=b7.h(0,s)
if(r==null||w.c.length>r.c.length)b7.m(0,s,w)
b8.m(0,s,C.b.S(v,"Art")?v:"Art. "+s)}q=c0==null?b4:B.dPm(c0)
p=A.a([],y.S)
o=A.aw(b6)
for(x=new A.eJ(b7,b7.r,b7.e),w=y.s,v=y.U;x.t();){u=x.d
t=u.a
n=A.Q(b5,!1,!1,!1,!1)
t=A.h0(t,n,"",0)
n=A.Q("[\xba\xb0]",!0,!1,!1,!1)
m=C.b.u(A.a4(t,n,""))
for(u=B.ejT(new A.S(A.a([u.c,u.b],w),new B.dne(),v).a4(0,"\n")),t=u.length,l=0;l<u.length;u.length===t||(0,A.J)(u),++l){k=u[l]
if(k!==m&&b7.U(0,k)){p.push(new B.EH(m,k,""))
o.v(0,A.a([m,k],w))}}}if(c1)for(l=0;l<36;++l){j=D.bXq[l]
if(!C.c.aU(p,new B.dnf(j)))p.push(new B.EH(j.a,j.b,j.c))
o.v(0,A.a([j.a,j.b],w))}i=A.aw(b6)
x=q==null
v=!x
if(v){i.E(0,q)
for(u=p.length,l=0;l<p.length;p.length===u||(0,A.J)(p),++l){h=p[l]
t=h.a
if(t===q)i.E(0,h.b)
if(h.b===q)i.E(0,t)}}else if(c1)i.v(0,D.ES.gbX(D.ES))
else i.v(0,o)
g=new B.dnk()
u=i.$ti.i("S<1>")
f=A.B(new A.S(i,b7.gjg(b7),u),u.i("G.E"))
C.c.bG(f,g)
u=y.O
t=u.i("G.E")
if(x)e=A.B(new A.S(p,new B.dng(i),u),t)
else e=A.B(new A.S(p,new B.dnh(q),u),t)
d=new B.dnl(b8,q)
a0=A.a([],y.n)
if(v&&b7.U(0,q)){x=A.aw(b6)
for(v=e.length,l=0;u=e.length,l<u;e.length===v||(0,A.J)(e),++l){h=e[l]
if(h.b===q)x.E(0,h.a)}v=A.aw(b6)
for(l=0;l<e.length;e.length===u||(0,A.J)(e),++l){h=e[l]
if(h.a===q)v.E(0,h.b)}u=x.nh(0,v)
a1=A.B(u,A.I(u).c)
C.c.bG(a1,g)
u=x.ds(v)
a2=A.B(u,A.I(u).c)
C.c.bG(a2,g)
x=v.ds(x)
a3=A.B(x,A.I(x).c)
C.c.bG(a3,g)
x=A.a([q],w)
C.c.v(x,a1)
w=new B.dnd(new B.dno(Math.max(a2.length,Math.max(x.length,a3.length))),a0,d)
w.$2(a2,12)
w.$2(x,142)
w.$2(a3,272)}else{a4=Math.max(1,Math.min(3,C.l.h0(Math.sqrt(f.length))))
for(a5=0;a5<f.length;++a5)a0.push(d.$2(f[a5],new A.r(C.m.a1(a5,a4)*160+20,C.m.ka(a5,a4)*80+20)))}a6=new B.dnm()
a7=A.D(b6,y.A)
for(b6=f.length,x=y.T,l=0;l<f.length;f.length===b6||(0,A.J)(f),++l){a8=f[l]
w=b7.h(0,a8)
w.toString
v=b8.h(0,a8)
if(v==null)v="Art. "+a8
u=A.a([],x)
for(t=C.c.gR(e),n=new A.j7(t,new B.dni(a8));n.t();){a9=t.gC(0)
b0=a9.a
b1=b8.h(0,b0)
if(b1==null)b1="Art. "+b0
b2=b7.h(0,b0)
if((b2==null?b4:b2.b.length!==0)===!0)b2=b7.h(0,b0).b
else{b2=b7.h(0,b0)
b2=b2==null?b4:b2.c
b2=B.dMo(b2==null?"":b2)}a9=a9.c
if(!(a9.length!==0)){a9=b7.h(0,b0)
a9.toString
a9=B.dQm(a6.$1(a9),a8)}u.push(new B.a26(b0,b1,b2,a9))}t=A.a([],x)
for(n=C.c.gR(e),a9=new A.j7(n,new B.dnj(a8));a9.t();){b0=n.gC(0)
b1=b0.b
b2=b8.h(0,b1)
if(b2==null)b2="Art. "+b1
b3=b7.h(0,b1)
if((b3==null?b4:b3.b.length!==0)===!0)b3=b7.h(0,b1).b
else{b3=b7.h(0,b1)
b3=b3==null?b4:b3.c
b3=B.dMo(b3==null?"":b3)}b0=b0.c
t.push(new B.a26(b1,b2,b3,b0.length!==0?b0:B.dQm(a6.$1(w),b1)))}a7.m(0,a8,new B.apW(a8,v,u,t))}return new B.bb4(a0,e,a7)},
dMo(d){return new A.a2(A.a(d.split("\n"),y.s),new B.dfE(),y.e).f8(0,new B.dfF(),new B.dfG())},
aTR(d){return B.ei7(d)},
ei7(d){var x=0,w=A.k(y.C),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aTR=A.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=D.O3
x=1
break}m=$.be().b
m===$&&A.d()
s=m
u=4
r=A.a([],y.d)
q=0,m=y.P
case 7:if(!(q<2000)){x=9
break}x=10
return A.b(s.a7(d).aQ(0,"numero,caput,texto,paragrafos,incisos").np(q,q+999).aT(0,C.i3),$async$aTR)
case 10:p=f
o=J.dh(p,m)
l=o
J.em(r,new A.a2(l,B.dy_(),A.eG(l).i("a2<aP.E,lu>")))
if(J.ap(o)<1000){x=9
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
return A.b(s.a7(d).aQ(0,"*").cb(500).aT(0,C.i3),$async$aTR)
case 11:p=f
n=p
m=J.dh(n,y.P)
l=A.I(m).i("a2<aP.E,lu>")
m=A.B(new A.a2(m,B.dy_(),l),l.i("aq.E"))
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$aTR,w)},
e6v(d,e,f,g,h){return new B.Hu(f,h,g,d,e,null)},
dPs(d){var x,w,v=A.a([],y.a)
for(x=A.T(d).i("S<1>"),w=0;w<5;++w)C.c.v(v,new A.S(d,new B.dnZ(D.abw[w]),x))
return v},
e_F(d){var x,w
if(d instanceof A.rV){x=d.b
if(y.f.b(x)&&J.w(x,"error")!=null)return A.m(J.w(x,"error"))
w=d.c
return w==null?"Erro "+d.a:w}if(d instanceof A.Cr)return d.a
return C.b.cH(A.m(d),"Bad state: ","")},
b6u(d){return B.e_B(d)},
e_B(d){var x=0,w=A.k(y.C),v,u,t,s,r,q,p,o
var $async$b6u=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:p=$.be().b
p===$&&A.d()
u=A.a([],y.d)
t=d.e,s=y.P,r=0
case 3:if(!(r<2000)){x=5
break}o=J
x=6
return A.b(p.a7(t).aQ(0,"numero,caput,texto,incisos,paragrafos").np(r,r+999).aT(0,C.i3),$async$b6u)
case 6:q=o.dh(f,s)
C.c.v(u,new A.a2(q,B.dy_(),A.I(q).i("a2<aP.E,lu>")).bH(0,new B.b6v()))
if(q.gD(q)<1000){x=5
break}case 4:r+=1000
x=3
break
case 5:v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b6u,w)},
b6w(d){return B.e_C(d)},
e_C(d){var x=0,w=A.k(y.h),v,u,t,s,r,q,p,o,n,m,l,k
var $async$b6w=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:n=$.be().b
n===$&&A.d()
u=y.N
t=y.B
s=A.D(u,y.Q)
m=r=y.j
l=J
k=r
x=3
return A.b(n.nr("contar_cache_por_lei",A.Z(["p_tabela",d.e],u,t),t).aT(0,C.i3),$async$b6w)
case 3:m,t=l.dh(k.a(f),y.P),n=A.I(t),t=new A.b_(t,t.gD(t),n.i("b_<aP.E>")),n=n.i("aP.E")
case 4:if(!t.t()){x=5
break}q=t.d
if(q==null)q=n.a(q)
p=J.O(q)
o=p.h(q,"modos_cached")
q=p.h(q,"artigo_numero")
q=q==null?null:C.b.u(J.a1(q))
if(q==null)q=""
s.m(0,q,r.b(o)?J.by(o,new B.b6x(),u).dA(0):A.aw(u))
x=4
break
case 5:v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b6w,w)},
b6y(d,e,f,g){return B.e_D(d,e,f,g)},
e_D(d,e,f,g){var x=0,w=A.k(y.N),v,u,t,s,r,q
var $async$b6y=A.f(function(h,i){if(h===1)return A.h(i,w)
for(;;)switch(x){case 0:q=$.be().b
q===$&&A.d()
u=q.gaO().e.a
if(u==null)throw A.t(A.aO("Entre na sua conta para gerar explica\xe7\xf5es."))
q=q.ax
q===$&&A.d()
t=y.N
s=A.Z(["Authorization","Bearer "+u.c],t,t)
x=3
return A.b(q.kz("assistente-juridica",A.Z(["mode",d,"artigoTexto",e,"artigoNumero",f,"leiNome",g],t,t),s).aT(0,C.BJ),$async$b6y)
case 3:r=i.a
if(y.f.b(r)){q=J.O(r)
if(q.h(r,"error")!=null)throw A.t(A.aO(A.m(q.h(r,"error"))))
v=B.Qn(q.h(r,"reply"))
x=1
break}v=""
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b6y,w)},
b6z(d,e,f,g){return B.e_E(d,e,f,g)},
e_E(d,e,f,g){var x=0,w=A.k(y.H),v,u
var $async$b6z=A.f(function(h,i){if(h===1)return A.h(i,w)
for(;;)switch(x){case 0:u=$.be().b
u===$&&A.d()
v=y.N
x=2
return A.b(u.a7("artigo_ai_cache").ex(0,A.Z(["tabela_codigo",d.e,"numero_artigo",e,"tipo",f,"conteudo",g],v,v)).aT(0,C.i3),$async$b6z)
case 2:return A.i(null,w)}})
return A.j($async$b6z,w)},
e6u(d){return new B.Ht(d,null)},
lu:function lu(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aWD:function aWD(){},
aWE:function aWE(){},
aWF:function aWF(){},
pq:function pq(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
yY:function yY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
EH:function EH(d,e,f){this.a=d
this.b=e
this.c=f},
fP:function fP(d,e,f){this.a=d
this.b=e
this.c=f},
a26:function a26(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
apW:function apW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bb4:function bb4(d,e,f){this.a=d
this.b=e
this.c=f},
dne:function dne(){},
dnf:function dnf(d){this.a=d},
dnk:function dnk(){},
dng:function dng(d){this.a=d},
dnh:function dnh(d){this.a=d},
dnl:function dnl(d,e){this.a=d
this.b=e},
dno:function dno(d){this.a=d},
dnd:function dnd(d,e,f){this.a=d
this.b=e
this.c=f},
dnm:function dnm(){},
dnn:function dnn(){},
dni:function dni(d){this.a=d},
dnj:function dnj(d){this.a=d},
dfE:function dfE(){},
dfF:function dfF(){},
dfG:function dfG(){},
aba:function aba(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bNV:function bNV(d){this.a=d},
Hu:function Hu(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ai5:function ai5(d,e){var _=this
_.d=!0
_.e=null
_.f=!1
_.r=null
_.w=$
_.y=_.x=!0
_.z=!1
_.c9$=d
_.ao$=e
_.c=_.a=null},
cK6:function cK6(d,e){this.a=d
this.b=e},
cK7:function cK7(d,e,f){this.a=d
this.b=e
this.c=f},
cK8:function cK8(d){this.a=d},
cK3:function cK3(d,e){this.a=d
this.b=e},
cK4:function cK4(d){this.a=d},
cK5:function cK5(d){this.a=d},
cK2:function cK2(d){this.a=d},
cKc:function cKc(){},
cKd:function cKd(){},
cKb:function cKb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cKe:function cKe(d,e){this.a=d
this.b=e},
cK9:function cK9(d,e,f){this.a=d
this.b=e
this.c=f},
cKa:function cKa(d,e){this.a=d
this.b=e},
aJB:function aJB(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
P9:function P9(d,e){this.c=d
this.a=e},
aG8:function aG8(){this.d="citado-por"
this.c=this.a=null},
c03:function c03(d){this.a=d},
c02:function c02(d,e){this.a=d
this.b=e},
c01:function c01(d,e){this.a=d
this.b=e},
ajt:function ajt(d,e){this.c=d
this.a=e},
dnZ:function dnZ(d){this.a=d},
a4W:function a4W(d,e,f){this.a=d
this.b=e
this.c=f},
Fi:function Fi(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aqL:function aqL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=!1},
b6A:function b6A(){},
b6B:function b6B(d){this.a=d},
b6C:function b6C(d){this.a=d},
b6D:function b6D(){},
b6v:function b6v(){},
b6x:function b6x(){},
Ht:function Ht(d,e){this.c=d
this.a=e},
aOV:function aOV(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
cIy:function cIy(d,e){this.a=d
this.b=e},
cIs:function cIs(d){this.a=d},
cIu:function cIu(d,e){this.a=d
this.b=e},
cIr:function cIr(d,e){this.a=d
this.b=e},
cIq:function cIq(){},
cIt:function cIt(d){this.a=d},
cIv:function cIv(d){this.a=d},
cIw:function cIw(d,e){this.a=d
this.b=e},
cIx:function cIx(d){this.a=d},
cIn:function cIn(){},
cIo:function cIo(d,e,f){this.a=d
this.b=e
this.c=f},
cIm:function cIm(d,e,f){this.a=d
this.b=e
this.c=f},
cIp:function cIp(d,e,f){this.a=d
this.b=e
this.c=f},
cIl:function cIl(d,e,f){this.a=d
this.b=e
this.c=f},
al8:function al8(){},
bd8(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.ai(0,e)
w=f.ai(0,e)
return e.aa(0,w.oz(A.av(x.tc(w)/t,0,1)))},
e11(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.ai(0,q),o=e.b,n=o.ai(0,q),m=e.d,l=m.ai(0,q),k=p.tc(n),j=n.tc(n),i=p.tc(l),h=l.tc(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bd8(d,q,o),B.bd8(d,o,x),B.bd8(d,x,m),B.bd8(d,m,q)]
v=A.dZ()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bm()},
dLz(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dN0(d,e){var x,w,v,u,t,s,r=new A.cD(new Float64Array(16))
r.bL(d)
r.kq(r)
x=e.a
w=e.b
v=new A.di(new Float64Array(3))
v.e9(x,w,0)
v=r.kM(v)
u=e.c
t=new A.di(new Float64Array(3))
t.e9(u,w,0)
t=r.kM(t)
w=e.d
s=new A.di(new Float64Array(3))
s.e9(u,w,0)
s=r.kM(s)
u=new A.di(new Float64Array(3))
u.e9(x,w,0)
u=r.kM(u)
x=new A.di(new Float64Array(3))
x.bL(v)
w=new A.di(new Float64Array(3))
w.bL(t)
v=new A.di(new Float64Array(3))
v.bL(s)
t=new A.di(new Float64Array(3))
t.bL(u)
return new A.Mx(x,w,v,t)},
dLo(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.L,w=0;w<4;++w){v=r[w]
u=B.e11(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.r(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.r(x.a,t)}return B.dx3(x)},
dx3(d){return new A.r(A.dkt(C.l.aN(d.a,9)),A.dkt(C.l.aN(d.b,9)))},
edt(d,e){if(d.q(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.F:C.C},
Lu:function Lu(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
adQ:function adQ(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.en$=f
_.bP$=g
_.c=_.a=null},
c5q:function c5q(){},
aHk:function aHk(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
adp:function adp(d,e){this.a=d
this.b=e},
akw:function akw(){}},D,F,E,G
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[7],B)
D=c[49]
F=c[44]
E=c[25]
G=c[50]
B.lu.prototype={}
B.pq.prototype={}
B.yY.prototype={}
B.EH.prototype={}
B.fP.prototype={}
B.a26.prototype={}
B.apW.prototype={}
B.bb4.prototype={}
B.aba.prototype={
B(d){var x=null,w=A.R(new A.bZ(C.ad,x,x,A.aL(!1,C.B,!0,x,A.ar(!1,x,!0,C.zm,C.au,!0,x,x,x,x,x,x,x,x,x,x,x,new B.bNV(d),x,x,x,x,x,x,x),C.h,C.aH,0,x,x,C.au,x,x,C.N),x),1),v=y.p,u=A.a([A.c(this.c,x,1,C.u,x,x,C.GS,C.I,x,x)],v),t=this.d
if(t!=null&&t.length!==0)u.push(A.c(t,x,1,C.u,x,x,C.bw,C.I,x,x))
u=A.u(u,C.j,x,C.aj,C.e,0,C.i)
t=this.e
return A.p(x,A.cc(!1,new A.b8(C.h7,new A.y(C.ce,A.F(A.a([w,new A.bL(1,C.am,u,x),A.R(new A.bZ(C.aL,x,x,t==null?C.mp:t,x),1)],v),C.j,x,C.d,C.e,0,x,x),x),x),C.U,!0),C.h,x,x,C.lu,x,x,x,x,x,x,x,x)}}
B.Hu.prototype={
M(){return new B.ai5(null,null)}}
B.ai5.prototype={
gO1(){var x,w=this,v=w.w
if(v===$){x=A.ce(null,C.iB,null,1,null,w)
w.w!==$&&A.b5()
w.w=x
v=x}return v},
aFt(d){var x,w,v=this
if(d!=null)v.x=d
if(!v.x||v.z||!v.y){x=v.gO1()
x.b_(0)
w=x.x
w===$&&A.d()
if(w===0)x.sA(0,0.25)}else{x=v.gO1()
w=x.r
if(!(w!=null&&w.a!=null))x.fT(0)}},
aFs(){return this.aFt(null)},
b8(){var x,w=this
w.bM()
x=w.c
x.toString
w.y=A.le(x).a
x=w.c
x.toString
w.z=A.a6(x,C.aV,y.w).w.ax
w.aFs()},
a0(){this.a5()
this.O0()},
p(){this.gO1().p()
this.b1y()},
O0(){return this.bb8()},
bb8(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$O0=A.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k={}
x=3
return A.b(A.bh(),$async$O0)
case 3:j=e
if(s.c!=null)s.l(new B.cK6(s,j))
r=s.a
q=r.r
if(q==null)q=D.O3
k.a=q
p=r.c
r=r.f
o=C.b.u(p==null?"":p).toUpperCase()
n=A.bn(B.dPm(r==null?"":r),null)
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
return A.b(B.aTR(r),$async$O0)
case 10:h.a=e
u=2
x=9
break
case 7:u=6
i=t.pop()
k.a=D.O3
x=9
break
case 6:x=2
break
case 9:case 5:if(s.c==null){x=1
break}s.l(new B.cK7(k,s,m))
case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$O0,w)},
NG(){var x=0,w=A.k(y.H),v=this
var $async$NG=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:v.l(new B.cK8(v))
x=3
return A.b(A.bh(),$async$NG)
case 3:x=2
return A.b(e.aR("String","grafo-banner-dismissed","1"),$async$NG)
case 2:return A.i(null,w)}})
return A.j($async$NG,w)},
b3G(d){var x=this,w=null,v=x.e,u=v==null?w:v.c.h(0,d.a)
if(u==null)return
x.l(new B.cK3(x,d))
v=x.c
v.toString
A.d1(C.G,C.A.j(0.3),new B.cK4(u),w,v,!0,!0,!0,w,w,!1,!1,y.H).fb(new B.cK5(x))},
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
if(i&&k.a.length!==0){w=C.aH.j(0.6)
r=A.o(999)
q=k.b.length
w=A.p(l,A.c(x?""+k.a.length+" arts \xb7 "+q+" conex\xf5es":""+q+" conex\xf5es",l,l,l,l,l,C.bw,l,l,l),C.h,l,l,new A.q(w,l,l,r,l,l,C.k),l,l,l,l,C.eM,l,l,l)}else w=l
r=y.p
w=A.a([new B.aba("Grafo de Conex\xf5es",j,w,l)],r)
if(!m.f&&!m.d&&i&&k.a.length!==0){j=C.o.j(0.1)
q=A.a3(C.o.j(0.2),1)
p=A.o(12)
o=A.R(A.ey(A.bt(x?D.bZb:A.a([A.bt(l,l,l,l,l,l,l,l,l,l,"Este mapa mostra s\xf3 o "+t+": "),D.drI,D.dry,D.ds3,D.dra],y.R),l,l,l,l,l,l,l,l,l,l),l,l,l,D.dxW,l),1)
n=C.aH.j(0.6)
w.push(A.p(l,A.F(A.a([D.bfg,C.T,o,A.aL(!1,C.B,!0,l,A.ar(!1,l,!0,D.dnP,C.au,!0,l,l,l,l,l,l,l,l,l,l,l,m.gbiN(),l,l,l,l,l,l,l),C.h,n,0,l,l,C.au,l,l,C.N)],r),C.n,l,C.d,C.e,0,l,l),C.h,l,l,new A.q(j,l,q,p,l,l,C.k),l,l,l,C.KO,C.b5,l,l,l))}if(m.d)j=C.eI
else if(!i||k.a.length===0||s)j=new A.y(C.Zz,A.u(A.a([D.bgL,C.y,D.dPB,C.M,A.c(x?"Este artigo n\xe3o cita outros dispositivos, ou a lei n\xe3o possui refer\xeancias cruzadas detectadas.":"O "+t+" n\xe3o cita outro artigo e nenhum artigo cita ele nas refer\xeancias detectadas.",l,l,l,l,l,G.atF,C.I,l,l)],r),C.j,l,C.aj,C.e,0,C.i),l)
else{j=A.a([A.cF(0,m.bt9(k),l)],r)
if(m.r==null){i=C.v.j(0.9)
r=A.a3(C.a2.j(0.5),1)
q=A.o(999)
j.push(A.b9(l,A.aT(A.p(l,A.c(x?"Toque em um artigo para ver suas conex\xf5es":"Toque em um artigo ligado ao "+t,l,l,l,l,l,C.bw,l,l,l),C.h,l,l,new A.q(i,l,r,q,l,l,C.k),l,l,l,l,F.Z6,l,l,l),l,l,l),l,l,0,0,12,l))}j=new A.aH(C.R,l,C.Z,C.r,j,l)}w.push(A.R(j,1))
return A.bM(l,C.Q,A.u(w,C.j,l,C.d,C.e,0,C.i),l,l,l,l)},
bt9(d){var x=d.a,w=A.T(x).i("a2<1,V>")
return A.dB(new B.cKb(this,new A.a2(x,new B.cKc(),w).ib(0,C.pK)+180,new A.a2(x,new B.cKd(),w).ib(0,C.pK)+100,d))}}
B.aJB.prototype={
aF(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
$.aC()
x=A.aY()
x.r=C.a2.j(0.55).gA(0)
for(w=a6.a,v=a6.b,u=0;u<w;u+=20)for(t=0;t<v;t+=20)a5.aX(new A.r(u,t),1,x)
$.aC()
s=A.aY()
s.r=C.o.gA(0)
s.c=2
s.b=C.ba
r=A.aY()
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
if(a3>a2)a5.bD(new A.r(i+h*a2,f+e*a2),new A.r(i+h*a3,f+e*a3),s)
a1+=13}i=$.aC()
f=A.a([],q)
a4=new A.bF(i.r,C.al,null,null,f)
f.push(new A.cs(j,g))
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
j=new A.dr()
f.push(j)
i=a4.f
if(i!=null)j.cE(i)
a4.da()
a5.bo(a4,r)}},
cS(d){return d.d!==this.d||d.b!==this.b||d.c!==this.c}}
B.P9.prototype={
M(){return new B.aG8()}}
B.aG8.prototype={
B(d){var x,w,v,u,t=this,s=null,r=t.a.c,q=A.a6(d,C.X,y.w).w,p=A.p(s,s,C.h,s,s,new A.q(C.a_.j(0.2),s,s,A.o(999),s,s,C.k),s,4,s,C.C_,s,s,s,40),o=A.R(A.c(r.b,s,1,C.u,s,s,D.dyg,s,s,s),1),n=C.aH.j(0.6),m=y.p
n=A.F(A.a([o,A.aL(!1,C.B,!0,s,A.ar(!1,s,!0,D.dnT,C.au,!0,s,s,s,s,s,s,s,s,s,s,s,new B.c03(d),s,s,s,s,s,s,s),C.h,n,0,s,s,C.au,s,s,C.N)],m),C.j,s,C.d,C.e,0,s,s)
o=r.c
x=r.d
w=A.F(A.a([t.aqt("citado-por","\xc9 citado por",o.length),C.bM,t.aqt("cita","Cita",x.length)],m),C.j,s,C.d,C.e,0,s,s)
if(t.d==="citado-por")if(o.length===0)o=D.c9C
else{x=A.a([],m)
for(v=o.length,u=0;u<o.length;o.length===v||(0,A.J)(o),++u)C.c.v(x,A.a([t.atF(o[u],!0),C.y],m))
o=x}else if(x.length===0)o=D.c41
else{o=A.a([],m)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.J)(x),++u)C.c.v(o,A.a([t.atF(x[u],!1),C.y],m))}return A.p(s,A.u(A.a([p,new A.y(D.b18,n,s),new A.y(C.Zf,w,s),A.R(A.bw(!0,s,o,s,s,D.b10,s,s,C.C,!1),1)],m),C.j,s,C.d,C.e,0,C.i),C.h,s,s,C.Uz,s,q.a.b*0.8,s,s,s,s,s,s)},
aqt(d,e,f){var x=null,w=this.d===d,v=w?C.o:C.aH.j(0.5),u=A.o(12),t=A.o(12),s=f>0?" ("+f+")":""
return A.R(A.aL(!1,C.B,!0,u,A.ar(!1,t,!0,new A.y(C.iF,A.c(e+s,x,x,x,x,x,A.a5(x,x,w?C.f:C.a_,x,x,x,x,x,x,x,x,12,x,x,C.Y,x,x,!0,x,x,x,x,x,x,x,x),C.I,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.c02(this,d),x,x,x,x,x,x,x),C.h,v,0,x,x,x,x,x,C.N),1)},
atF(d,e){var x,w,v,u,t,s=null,r=this.a.c,q=e?C.aH.j(0.4):C.o.j(0.1),p=A.a3(e?C.a2.j(0.5):C.o.j(0.2),1),o=A.o(12),n=e?C.eE:C.kH,m=d.b,l=y.p
n=A.a([A.F(A.a([A.ae(n,e?C.a_:C.o,s,s,s,14),C.O,A.c(m,s,s,s,s,s,C.A_,s,s,s)],l),C.j,s,C.d,C.e,0,s,s)],l)
x=d.d
if(x.length!==0){w=C.Q.j(0.6)
v=A.a3(C.a2.j(0.3),1)
u=A.o(8)
C.c.v(n,A.a([C.y,A.p(s,A.u(A.a([D.dKJ,C.af,this.bIR(x,e?r.a:d.a)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.q(w,s,v,u,s,s,C.k),s,s,s,C.xH,C.ZL,s,s,s)],l))}n.push(C.y)
x=C.o.j(0.05)
w=A.a3(C.o.j(0.1),1)
v=A.o(8)
u=y.R
t=r.b
n.push(A.p(s,A.u(A.a([D.dLv,C.af,A.ey(e?A.bt(A.a([D.arL,A.bt(s,s,s,s,s,s,s,s,s,C.eq,m),D.drm,A.bt(s,s,s,s,s,s,s,s,s,C.eq,t),A.bt(s,s,s,s,s,s,s,s,s,s,". Isso significa que o conte\xfado do "+m+" depende ou complementa o que est\xe1 disposto no "+t+". Para compreens\xe3o completa, ambos devem ser lidos em conjunto.")],u),s,s,s,s,s,s,s,s,s,s):A.bt(A.a([D.arL,A.bt(s,s,s,s,s,s,s,s,s,C.eq,t),D.drU,A.bt(s,s,s,s,s,s,s,s,s,C.eq,m),A.bt(s,s,s,s,s,s,s,s,s,s," em seu texto. Isso indica que o conte\xfado do "+t+" se baseia, remete ou condiciona algo ao que est\xe1 previsto no "+m+".")],u),s,s,s,s,s,s,s,s,s,s),s,s,s,D.duB,s)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.q(x,s,w,v,s,s,C.k),s,s,s,C.xH,C.jX,s,s,s))
n.push(C.y)
m=d.c
n.push(new A.y(C.xH,A.c(m.length===0?"Sem texto dispon\xedvel":m,s,s,s,s,s,D.dvx,s,s,s),s))
return A.p(s,A.u(n,C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.q(q,s,p,o,s,s,C.k),s,s,s,s,C.b5,s,s,s)},
bIR(d,e){var x,w,v,u,t,s,r,q=null,p=A.Q("(art(?:igo)?\\.?\\s*"+A.QF(e)+"[\xba\xb0]?)",!1,!1,!1,!1),o=A.a([],y.o)
for(x=p.iU(0,d),x=new A.nR(x.a,x.b,x.c),w=y.F,v=0;x.t();){u=x.d
t=(u==null?w.a(u):u).b
s=t.index
if(s>v){r=C.b.Y(d,v,s)
o.push(new A.bi(r,q,q,C.a4,q,q,q,q,q,q,q))}v=s+t[0].length
t=C.b.Y(d,s,v)
o.push(new A.bi(t,q,q,C.a4,q,q,q,q,q,q,D.dwQ))}if(v<d.length)o.push(A.bt(q,q,q,q,q,q,q,q,q,q,C.b.aM(d,v)))
return A.ey(A.bt(o,q,q,q,q,q,q,q,q,q,q),q,q,q,D.dBA,q)}}
B.ajt.prototype={
B(d){var x=null
return new A.y(C.n0,A.c(this.c,x,x,x,x,x,C.er,C.I,x,x),x)}}
B.a4W.prototype={}
B.Fi.prototype={
t6(d,e,f,g,h,i,j,k,l,a0,a1){var x=this,w=a0==null?x.a:a0,v=i==null?x.b:i,u=d==null?x.c:d,t=k==null?x.d:k,s=l==null?x.e:l,r=a1==null?x.f:a1,q=g==null?x.r:g,p=h==null?x.x:h,o=f==null?x.y:f,n=e==null?x.z:e,m=j==null?x.Q:j
return new B.Fi(w,v,u,t,s,r,q,x.w,p,o,n,m)},
bP8(d,e){var x=null
return this.t6(x,x,x,d,x,e,x,x,x,x,x)},
aKr(d){var x=null
return this.t6(x,d,x,x,x,x,x,x,x,x,x)},
bPa(d,e){var x=null
return this.t6(x,x,x,x,x,x,x,x,d,x,e)},
bP7(d,e){var x=null
return this.t6(d,x,x,x,x,x,x,x,e,x,x)},
bOW(d){var x=null
return this.t6(x,x,d,x,x,x,x,x,x,x,x)},
bP2(d){var x=null
return this.t6(x,x,x,x,x,x,x,d,x,x,x)},
bOY(d){var x=null
return this.t6(x,x,x,x,d,x,x,x,x,x,x)},
bP9(d,e){var x=null
return this.t6(x,x,x,d,x,x,x,x,x,e,x)},
bP0(d){var x=null
return this.t6(x,x,x,x,x,x,d,x,x,x,x)},
bP4(d){var x=null
return this.t6(x,x,x,x,x,x,x,x,x,d,x)}}
B.aqL.prototype={
GA(d,e){var x,w,v,u=new A.aU(Date.now(),0,!1),t=new B.b6A(),s=A.m(t.$1(A.ji(u))),r=A.m(t.$1(A.l7(u)))
t=A.m(t.$1(A.zc(u)))
x=this.f
w=x.a
v=A.B(w.Q,y.K)
v.push(new B.a4W(s+":"+r+":"+t,d,e))
x.sA(0,w.bP0(v))},
OC(d){return this.GA(d,"info")},
hD(){this.r=!0
var x=this.f
x.sA(0,x.a.bP4(!1))
this.OC("\u23f9\ufe0f Processamento interrompido pelo usu\xe1rio.")},
yY(d,e){return this.bVG(d,e)},
bVG(b8,b9){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7
var $async$yY=A.f(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b4=s.f
if(b4.a.a){x=1
break}h=B.dPs(b8)
g=A.T(h).i("S<1>")
f=A.B(new A.S(h,new B.b6B(b9),g),g.i("G.E"))
h=f.length
if(h===0){x=1
break}s.r=!1
b4.sA(0,new B.Fi(!0,"","","",0,0,0,h,0,0,0,D.a98))
s.OC("\ud83d\ude80 Iniciando processamento de "+f.length+" lei(s)...")
h=y.H,g=s.d,e=s.c,d=y.s,a0=y.U,a1=a0.i("G.E"),a2=s.b,a3=y.N,a4=y.Q,a5=s.a,a6=0
case 3:if(!(a7=f.length,a6<a7)){x=5
break}if(s.r){x=5
break}r=f[a6]
b4.sA(0,b4.a.bP8(a6,r.b+" ("+r.c+")"))
s.OC("\ud83d\udcd6 Processando: "+r.b+" ("+r.c+")")
q=null
u=7
x=10
return A.b(a5.$1(r),$async$yY)
case 10:q=c1
u=2
x=9
break
case 7:u=6
b5=t.pop()
s.GA("\u274c Erro ao carregar artigos de "+r.c,"error")
a7=b4.a
b4.sA(0,a7.aKr(a7.z+1))
x=4
break
x=9
break
case 6:x=2
break
case 9:p=A.D(a3,a4)
u=12
x=15
return A.b(a2.$1(r),$async$yY)
case 15:p=c1
u=2
x=14
break
case 12:u=11
b6=t.pop()
s.OC("\u26a0\ufe0f Fallback: verifica\xe7\xe3o individual para "+r.c)
x=14
break
case 11:x=2
break
case 14:b4.sA(0,b4.a.bPa(0,J.ap(q)))
a9=0
case 16:if(!(a9<J.ap(q))){x=17
break}if(s.r){x=17
break}o=J.w(q,a9)
n=o.a;++a9
b4.sA(0,b4.a.bP7(n,a9))
b0=J.w(p,n)
b1=A.B(new A.S(D.bLl,new B.b6C(b0==null?C.q:b0),a0),a1)
a7=b1.length
if(a7===0){a7=b4.a
b4.sA(0,a7.bOW(a7.y+1))
s.GA("\u23ed\ufe0f "+r.c+", "+A.m(n)+" [j\xe1 completo]","skip")
x=16
break}b2=0
case 18:if(!(b2<b1.length)){x=20
break}m=b1[b2]
if(s.r){x=20
break}b4.sA(0,b4.a.bP2(m))
u=22
l=o.b.length!==0?o.b:o.c
if(J.x(m,"sugerir_perguntas")){k=A.a([o.b.length!==0?o.b:o.c],d)
J.em(k,o.e)
J.em(k,o.d)
b3=k
l=new A.S(b3,new B.b6D(),A.T(b3).i("S<1>")).a4(0,"\n\n")}x=25
return A.b(e.$4(m,l,n,r.b),$async$yY)
case 25:j=c1
if(J.amT(j).length===0){b3=A.aO("Resposta vazia")
throw A.t(b3)}x=26
return A.b(g.$4(r,n,m,j),$async$yY)
case 26:b3=b4.a
b4.sA(0,b3.bOY(b3.x+1))
s.GA("\u2705 "+r.c+", "+A.m(n)+" ["+A.m(m)+"]","success")
u=2
x=24
break
case 22:u=21
b7=t.pop()
i=A.W(b7)
b3=b4.a
b4.sA(0,b3.aKr(b3.z+1))
s.GA("\u274c "+r.c+", "+A.m(n)+" ["+A.m(m)+"]: "+B.e_F(i),"error")
x=24
break
case 21:x=2
break
case 24:x=27
return A.b(A.fx(C.tV,null,h),$async$yY)
case 27:case 19:b1.length===a7||(0,A.J)(b1),++b2
x=18
break
case 20:x=16
break
case 17:s.GA("\u2705 "+r.c+" finalizado!","success")
case 4:++a6
x=3
break
case 5:b4.sA(0,b4.a.bP9(a7,!1))
s.OC("\ud83c\udf89 Processamento conclu\xeddo!")
case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$yY,w)}}
B.Ht.prototype={
M(){return new B.aOV(A.aw(y.N),new A.eT(0,!0,null,null,null,A.a([],y.g),$.aD()))}}
B.aOV.prototype={
gari(){var x,w
this.a.toString
x=null
w=$.be().b
w===$&&A.d()
w=w.gaO().e.a
w=w==null?null:w.r
w=w==null?null:w.z
x=w
return A.vI(x)},
p(){this.e.p()
this.a6()},
B(d){var x,w=null,v=B.dPs(this.a.c)
this.a.toString
x=$.dqt()
return A.bM(w,C.Q,A.u(A.a([D.eaY,A.R(new A.fL(x.f,new B.cIy(this,v),w,w,y.m),1)],y.p),C.j,w,C.d,C.e,0,C.i),w,w,w,w)},
blr(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(e.length===0)return C.bh
x=A.T(e).i("a2<1,e>")
w=A.B(new A.a2(e,new B.cIn(),x),x.i("aq.E"))
x=k.d
v=new A.S(w,x.ge5(x),A.T(w).i("S<1>")).gD(0)
u=v===w.length
t=v>0&&!u
s=A.a3(C.a2,1)
r=A.o(8)
q=C.aH.j(0.3)
if(u)p=!0
else p=t&&j
o=y.p
q=A.a([A.ar(!1,j,!0,A.p(j,A.F(A.a([k.bal(p),C.T,A.c(d,j,j,j,j,j,C.lg,j,j,j),C.bv,A.c(""+v+"/"+w.length,j,j,j,j,j,C.bw,j,j,j)],o),C.j,j,C.d,C.e,0,j,j),C.h,q,j,j,j,j,j,j,C.ed,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.cIo(k,u,w),j,j,j,j,j,j,j)],o)
for(n=0;n<e.length;++n){p=A.a([],o)
if(n>0)p.push(D.aYQ)
m=E.drH(C.o,C.f,C.iU,j,C.nS,!0,x.k(0,e[n].a),C.eH)
l=e[n]
p.push(A.ar(!1,j,!0,new A.y(C.i5,new A.aW(C.F,C.d,C.e,C.j,j,C.i,j,0,A.a([new A.a0(16,16,m,j),C.T,A.p(j,j,C.h,j,j,new A.q(l.f,j,j,j,j,j,C.ac),j,8,j,j,j,j,j,8),C.T,new A.aM(1,C.P,A.c(l.b,j,1,C.u,j,j,C.pp,j,j,j),j),C.T,A.c(l.c,j,j,j,j,j,D.dwk,j,j,j)],o),j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.cIp(k,e,n),j,j,j,j,j,j,j))
C.c.v(q,p)}return A.p(j,A.u(q,C.j,j,C.d,C.e,0,C.i),C.W,j,j,new A.q(C.v,j,s,r,j,j,C.k),j,j,j,j,j,j,j,j)},
bal(d){return new A.a0(16,16,E.drH(C.o,C.f,C.iU,null,C.nS,!0,d,C.eH),null)},
aaE(d,e,f,g){var x=null,w=A.a3(C.a2,1),v=A.o(8)
return A.R(A.p(x,A.u(A.a([A.ae(d,e,x,x,x,20),C.af,A.c(""+f,x,x,x,x,x,D.dwe,x,x,x),A.c(g,x,x,x,x,x,C.bw,x,x,x)],y.p),C.j,x,C.d,C.e,0,C.i),C.h,x,x,new A.q(C.v,x,w,v,x,x,C.k),x,x,x,x,C.b5,x,x,x),1)},
asn(d,e,f){var x=null,w=y.p
return A.u(A.a([A.F(A.a([A.c(d,x,x,x,x,x,C.bw,x,x,x),A.c(e,x,x,x,x,x,C.bw,x,x,x)],w),C.j,x,C.dV,C.e,0,x,x),C.af,A.cM(A.o(999),A.fl(C.aH,x,C.o,x,8,x,x,C.l.a_(f,0,1),x),C.W,x)],w),C.j,x,C.d,C.e,0,C.i)}}
B.al8.prototype={
p(){var x=this,w=x.ao$
if(w!=null)w.W(0,x.gcI())
x.ao$=null
x.a6()},
be(){this.bQ()
this.bO()
this.cJ()}}
B.Lu.prototype={
M(){var x=null,w=y.z
return new B.adQ(new A.c6(x,w),new A.c6(x,w),x,x)}}
B.adQ.prototype={
ge3(){var x=this.d
if(x===$){this.a.toString
x=A.e7i()
this.d=x}return x},
gWY(){var x,w=$.aK.aI$.x.h(0,this.e).gaq()
w.toString
x=y.x.a(w).gL(0)
return this.a.f.yW(new A.a7(0,0,0+x.a,0+x.b))},
ga1B(){var x=$.aK.aI$.x.h(0,this.f).gaq()
x.toString
x=y.x.a(x).gL(0)
return new A.a7(0,0,0+x.a,0+x.b)},
GE(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.q(0,C.L)){x=new A.cD(new Float64Array(16))
x.bL(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.cD(new Float64Array(16))
w.bL(a0)
w.dX(a1.a,a1.b,0,1)
v=B.dN0(w,d.ga1B())
if(d.gWY().ga51(0))return w
x=d.gWY()
u=d.ay
t=A.iz()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.dX(q/2,o/2,0,1)
t.E0(u)
t.dX(-q/2,-o/2,0,1)
u=new A.di(new Float64Array(3))
u.e9(r,x,0)
u=t.kM(u)
q=new A.di(new Float64Array(3))
q.e9(s,x,0)
q=t.kM(q)
x=new A.di(new Float64Array(3))
x.e9(s,p,0)
x=t.kM(x)
s=new A.di(new Float64Array(3))
s.e9(r,p,0)
s=t.kM(s)
r=new Float64Array(3)
new A.di(r).bL(u)
u=new Float64Array(3)
new A.di(u).bL(q)
q=new Float64Array(3)
new A.di(q).bL(x)
x=new Float64Array(3)
new A.di(x).bL(s)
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
x=new A.di(new Float64Array(3))
x.e9(m,l,0)
u=new A.di(new Float64Array(3))
u.e9(k,l,0)
s=new A.di(new Float64Array(3))
s.e9(k,j,0)
r=new A.di(new Float64Array(3))
r.e9(m,j,0)
q=new A.di(new Float64Array(3))
q.bL(x)
x=new A.di(new Float64Array(3))
x.bL(u)
u=new A.di(new Float64Array(3))
u.bL(s)
s=new A.di(new Float64Array(3))
s.bL(r)
i=new A.Mx(q,x,u,s)
h=B.dLo(i,v)
if(h.q(0,C.L))return w
x=w.zU().a
u=x[0]
x=x[1]
g=a0.nv()
u-=h.a*g
x-=h.b*g
f=new A.cD(new Float64Array(16))
f.bL(a0)
s=new A.di(new Float64Array(3))
s.e9(u,x,0)
f.L1(s)
e=B.dLo(i,B.dN0(f,d.ga1B()))
if(e.q(0,C.L))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.cD(new Float64Array(16))
x.bL(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.cD(new Float64Array(16))
s.bL(a0)
r=new A.di(new Float64Array(3))
r.e9(u,x,0)
s.L1(r)
return s},
ae3(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.cD(new Float64Array(16))
x.bL(d)
return x}w=q.ge3().a.nv()
x=q.ga1B()
v=q.gWY()
u=q.ga1B()
t=q.gWY()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.av(s,t.ax,t.at)/w
x=new A.cD(new Float64Array(16))
x.bL(d)
x.nw(r,r,r,1)
return x},
buG(d,e,f){var x,w,v,u
if(e===0){x=new A.cD(new Float64Array(16))
x.bL(d)
return x}w=this.ge3().mB(f)
x=new A.cD(new Float64Array(16))
x.bL(d)
v=w.a
u=w.b
x.dX(v,u,0,1)
x.E0(-e)
x.dX(-v,-u,0,1)
return x},
YD(d){var x
A:{x=!0
if(D.ed4===d){x=!1
break A}if(D.Ht===d){this.a.toString
break A}if(D.Af===d||d==null){this.a.toString
break A}x=null}return x},
axC(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Ht
else return D.Af},
bxq(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.d()
w=x.r
if(w!=null&&w.a!=null){x.b_(0)
x=v.y
x.sA(0,x.a)
x=v.r
if(x!=null)x.a.W(0,v.gZ_())
v.r=null}x=v.z
x===$&&A.d()
w=x.r
if(w!=null&&w.a!=null){x.b_(0)
x=v.z
x.sA(0,x.a)
x=v.w
if(x!=null)x.a.W(0,v.gZ4())
v.w=null}v.Q=v.ch=null
v.at=v.ge3().a.nv()
v.as=v.ge3().mB(d.b)
v.ax=v.ay},
bxs(d){var x,w,v,u,t,s,r=this,q=r.ge3().a.nv(),p=r.x=d.c,o=r.ge3().mB(p),n=r.ch
if(n===D.Af)n=r.ch=r.axC(d)
else if(n==null){n=r.axC(d)
r.ch=n}if(!r.YD(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.ge3().sA(0,r.ae3(r.ge3().a,n*d.d/q))
x=r.ge3().mB(p)
n=r.ge3()
w=r.ge3().a
v=r.as
v.toString
n.sA(0,r.GE(w,x.ai(0,v)))
u=r.ge3().mB(p)
p=r.as
p.toString
if(!B.dx3(p).q(0,B.dx3(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ge3().sA(0,r.buG(r.ge3().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.edt(n,o)}n=r.as
n.toString
s=o.ai(0,n)
r.ge3().sA(0,r.GE(r.ge3().a,s))
r.as=r.ge3().mB(p)
break}r.a.toString},
bxo(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.W(0,l.gZ_())
x=l.w
if(x!=null)x.a.W(0,l.gZ4())
x=l.y
x===$&&A.d()
x.sA(0,x.a)
x=l.z
x===$&&A.d()
x.sA(0,x.a)
x=l.ch
if(!l.YD(x)){l.Q=null
return}A:{if(D.Af===x){x=d.a.a
if(x.gef()<50){l.Q=null
return}w=l.ge3().a.zU().a
v=w[0]
w=w[1]
l.a.toString
u=A.T7(0.0000135,v,x.a,0)
l.a.toString
t=A.T7(0.0000135,w,x.b,0)
x=x.gef()
l.a.toString
s=B.dLz(x,0.0000135,10)
x=u.gyP()
r=t.gyP()
q=y.L
p=q.i("fM<bq.T>")
o=l.y
l.r=new A.b3(o,new A.fM(new A.iu(C.mJ),new A.bj(new A.r(v,w),new A.r(x,r),q),p),p.i("b3<bq.T>"))
o.e=A.cB(0,0,C.l.ad(s*1000),0,0)
o.ag(0,l.gZ_())
l.y.ca(0)
break A}if(D.Ht===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ge3().a.nv()
l.a.toString
m=A.T7(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.dLz(w,0.0000135,0.1)
x=m.j5(0,s)
w=y.t
v=w.i("fM<bq.T>")
r=l.z
l.w=new A.b3(r,new A.fM(new A.iu(C.mJ),new A.bj(n,x,w),v),v.i("b3<bq.T>"))
r.e=A.cB(0,0,C.l.ad(s*1000),0,0)
r.ag(0,l.gZ4())
l.z.ca(0)
break A}break A}},
bry(d){var x,w,v,u,t,s,r,q=this,p=d.geD(),o=d.gbF(d)
if(y.V.b(d)){x=d.gdD(d)===C.fq
if(x)q.a.toString
if(x){q.a.toString
x=o.aa(0,d.giQ())
w=d.giQ()
v=A.Gn(d.gdN(d),null,w,x)
if(!q.YD(D.Af)){q.a.toString
return}u=q.ge3().mB(p)
t=q.ge3().mB(p.ai(0,v))
q.ge3().sA(0,q.GE(q.ge3().a,t.ai(0,u)))
q.a.toString
return}if(d.giQ().b===0)return
x=d.giQ()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.X.b(d))s=d.ghW(d)
else return
q.a.toString
if(!q.YD(D.Ht))return
u=q.ge3().mB(p)
q.ge3().sA(0,q.ae3(q.ge3().a,s))
r=q.ge3().mB(p)
q.ge3().sA(0,q.GE(q.ge3().a,r.ai(0,u)))
q.a.toString},
bnz(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.d()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.W(0,r.gZ_())
r.r=null
q=r.y
q.sA(0,q.a)
return}q=r.ge3().a.zU().a
x=q[0]
q=q[1]
w=r.ge3()
v=r.ge3().a
u=r.ge3()
t=r.r
s=t.b
t=t.a
w.sA(0,r.GE(v,u.mB(s.az(0,t.gA(t))).ai(0,r.ge3().mB(new A.r(x,q)))))},
bp7(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.d()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.W(0,s.gZ4())
s.w=null
r=s.z
r.sA(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.az(0,r.gA(r))
r=s.ge3().a.nv()
x=s.ge3()
v=s.x
v===$&&A.d()
u=x.mB(v)
s.ge3().sA(0,s.ae3(s.ge3().a,w/r))
t=s.ge3().mB(s.x)
s.ge3().sA(0,s.GE(s.ge3().a,t.ai(0,u)))},
bqk(){this.l(new B.c5q())},
a0(){var x=this,w=null
x.a5()
x.y=A.ce(w,w,w,1,w,x)
x.z=A.ce(w,w,w,1,w,x)
x.ge3().ag(0,x.gayX())},
b1(d){this.bc(d)
this.a.toString
return},
p(){var x=this,w=x.y
w===$&&A.d()
w.p()
w=x.z
w===$&&A.d()
w.p()
x.ge3().W(0,x.gayX())
x.a.toString
w=x.ge3()
w.a3$=$.aD()
w.Z$=0
x.b0P()},
B(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ge3().a
w=u.a.w
v=new B.aHk(w,u.e,C.r,!0,x,t,t)
return A.qP(C.fT,A.ck(C.bP,v,C.D,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,u.gbxn(),u.gbxp(),u.gbxr(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.r(0,-0.005)),u.f,t,t,t,t,t,u.gbrx(),t)}}
B.aHk.prototype={
B(d){var x=this,w=A.HT(x.w,new A.hP(x.c,x.d),null,x.r,!0)
return A.o9(w,x.e,null)}}
B.adp.prototype={
N(){return"_GestureType."+this.b}}
B.akw.prototype={
be(){this.bQ()
this.bO()
this.fY()},
p(){var x=this,w=x.bP$
if(w!=null)w.W(0,x.gfM())
x.bP$=null
x.a6()}}
var z=a.updateTypes(["C(EH)","~()","V(yY)","yY(e,r)","~([C?])","ac<~>()","P9(E)","Lu(E,aA)","r(yY)","qO(E,Fi,l?)","~(CK)","~(MT)","~(uZ)","~(n0)","lu(a8<e,@>)","ac<L<lu>>(pq)","ac<a8<e,ci<e>>>(pq)","ac<e>(e,e,e,e)","ac<~>(pq,e,e,e)"])
B.aWD.prototype={
$1(d){var x
if(y.j.b(d)){x=J.by(d,new B.aWE(),y.N).bH(0,new B.aWF())
x=A.B(x,x.$ti.i("G.E"))}else x=B.Qn(d).length===0?C.t:A.a([B.Qn(d)],y.s)
return x},
$S:330}
B.aWE.prototype={
$1(d){var x,w
if(y.f.b(d)){x=J.O(d)
w=x.h(d,"texto")
x=B.Qn(w==null?x.h(d,"caput"):w)}else x=B.Qn(d)
return x},
$S:23}
B.aWF.prototype={
$1(d){return d.length!==0},
$S:2}
B.dne.prototype={
$1(d){return d.length!==0},
$S:2}
B.dnf.prototype={
$1(d){var x=d.a,w=this.a,v=w.a
if(!(x===v&&d.b===w.b))x=x===w.b&&d.b===v
else x=!0
return x},
$S:z+0}
B.dnk.prototype={
$2(d,e){var x=A.bn(d,null),w=A.bn(e,null)
if(x!=null&&w!=null)return C.m.ae(x,w)
return C.b.ae(d,e)},
$S:84}
B.dng.prototype={
$1(d){var x=this.a
return x.k(0,d.a)&&x.k(0,d.b)},
$S:z+0}
B.dnh.prototype={
$1(d){var x=this.a
return d.a===x||d.b===x},
$S:z+0}
B.dnl.prototype={
$2(d,e){var x=this.a.h(0,d)
if(x==null)x="Art. "+d
return new B.yY(d,x,e,d===this.b)},
$S:z+3}
B.dno.prototype={
$1(d){var x=this.a
return 20+C.m.a_(x-d,0,x)*80/2},
$S:269}
B.dnd.prototype={
$2(d,e){var x,w,v,u=this.a.$1(d.length)
for(x=this.b,w=this.c,v=0;v<d.length;++v)x.push(w.$2(d[v],new A.r(e,u+v*80)))},
$S:1981}
B.dnm.prototype={
$1(d){return new A.S(A.a([d.c,d.b],y.s),new B.dnn(),y.U).a4(0,"\n")},
$S:1982}
B.dnn.prototype={
$1(d){return d.length!==0},
$S:2}
B.dni.prototype={
$1(d){return d.b===this.a},
$S:z+0}
B.dnj.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.dfE.prototype={
$1(d){return C.b.u(d)},
$S:6}
B.dfF.prototype={
$1(d){return d.length!==0},
$S:2}
B.dfG.prototype={
$0(){return""},
$S:40}
B.bNV.prototype={
$0(){return A.fT(this.a)},
$S:0}
B.cK6.prototype={
$0(){return this.a.f=A.bf(J.w(this.b.a,"grafo-banner-dismissed"))==="1"},
$S:0}
B.cK7.prototype={
$0(){var x=this.b
x.e=B.emL(this.a.a,x.a.f,this.c)
x.d=!1},
$S:0}
B.cK8.prototype={
$0(){return this.a.f=!0},
$S:0}
B.cK3.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.cK4.prototype={
$1(d){return new B.P9(this.a,null)},
$S:z+6}
B.cK5.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.cK2(x))},
$S:10}
B.cK2.prototype={
$0(){return this.a.r=null},
$S:0}
B.cKc.prototype={
$1(d){return d.c.a},
$S:z+2}
B.cKd.prototype={
$1(d){return d.c.b},
$S:z+2}
B.cKb.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=Math.max(j,a1.b),h=l.c,g=Math.max(h,a1.d),f=(i-j)/2,e=(g-h)/2,d=new B.cKe(f,e)
h=A.D(y.N,y.q)
for(j=l.d,x=j.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
h.m(0,u.a,d.$1(u))}w=l.a
h=A.a([A.cF(0,A.v4(w.gbGj(),A.d8(w.gO1(),new B.cK9(w,j,h),k,k)),k)],y.p)
for(j=x.length,v=0;v<x.length;x.length===j||(0,A.J)(x),++v){t=x[v]
s=t.c
r=t.d
q=r?C.o:C.v
p=new A.ak(12,12)
o=r?C.o:C.a2
n=r?2:1
m=new A.ak(12,12)
r=r?C.f:C.a5
h.push(new A.d9(s.a+f,s.b+e,k,k,k,k,new A.fK(A.ar(!1,new A.ax(m,m,m,m),!0,new A.y(C.u0,A.c(t.b,k,k,k,k,k,new A.n(!0,r,k,k,k,k,11,C.E,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.cKa(w,t),k,k,k,k,k,k,k),C.N,!1,0,q,k,k,k,new A.bc(new A.ax(p,p,p,p),new A.an(o,n,C.z,-1)),!0,C.h,C.B,k,k),k))}return new B.Lu(D.b1E,new A.a0(i,g,new A.aH(C.R,k,C.Z,C.r,h,k),k),3,0.3,k)},
$S:z+7}
B.cKe.prototype={
$1(d){var x=d.c
return new A.r(x.a+this.a+34,x.b+this.b+15)},
$S:z+8}
B.cK9.prototype={
$2(d,e){var x=null,w=this.a.gO1().x
w===$&&A.d()
return A.ex(x,x,x,new B.aJB(this.b.b,this.c,w,x),C.aX)},
$S:95}
B.cKa.prototype={
$0(){return this.a.b3G(this.b)},
$S:0}
B.c03.prototype={
$0(){A.ag(this.a,!1).aH(null)
return null},
$S:0}
B.c02.prototype={
$0(){var x=this.a
return x.l(new B.c01(x,this.b))},
$S:0}
B.c01.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dnZ.prototype={
$1(d){return d.d===this.a.b},
$S:274}
B.b6A.prototype={
$1(d){return C.b.aS(C.m.n(d),2,"0")},
$S:33}
B.b6B.prototype={
$1(d){return this.a.k(0,d.a)},
$S:274}
B.b6C.prototype={
$1(d){return!this.a.k(0,d)},
$S:2}
B.b6D.prototype={
$1(d){return d.length!==0},
$S:2}
B.b6v.prototype={
$1(d){return d.a.length!==0},
$S:1984}
B.b6x.prototype={
$1(d){return A.m(d)},
$S:23}
B.cIy.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.a
$.aK.p1$.push(new B.cIs(h))
x=e.w
w=x>0?C.l.ad(e.r/x*100):0
v=e.f
u=v>0?C.l.ad(e.e/v*100):0
t=y.p
s=A.a([],t)
r=e.a
q=!r
if(q){p=this.b
o=A.il(i,i,i,i,i,i,i,i,i,i,i,C.a5,i,i,i,i,i,i,i,i,i,i,i,i,C.vZ,i)
o=A.a([A.F(A.a([D.b46,A.dl(A.c(C.c.cF(p,new B.cIt(h))?"Desmarcar todas":"Selecionar todas",i,i,i,i,i,i,i,i,i),i,i,i,new B.cIu(h,p),i,o)],t),C.j,i,C.dV,C.e,0,i,i),C.y],t)
for(n=A.T(p).i("S<1>"),m=n.i("G.E"),l=0;l<5;++l){k=D.abw[l]
j=A.B(new A.S(p,new B.cIv(k),n),m)
C.c.v(o,A.a([h.blr(k.a,j),C.y],t))}o.push(C.M)
C.c.v(s,o)}if(q){p=h.d
o=p.a===0||!h.gari()?i:new B.cIw(h,this.b)
p=p.a
n=p!==1?"s":""
s.push(A.cW(D.bjY,i,A.c("Iniciar ("+p+" selecionada"+n+")",i,i,i,i,i,i,i,i,i),o,A.bR(C.o,i,i,i,i,C.f,i,C.ju,i,i,new A.bc(A.o(8),C.x),i,i,i)))}else{h.a.toString
p=$.dqt()
s.push(A.cW(D.bdk,i,D.dQI,p.gbZW(),A.bR(C.cD,i,i,i,i,C.f,i,C.ju,i,i,new A.bc(A.o(8),C.x),i,i,i)))}if(!h.gari()&&q)C.c.v(s,A.a([C.M,D.dVb],t))
if(!q||e.x>0||e.z>0||e.y>0)C.c.v(s,A.a([C.aG,A.F(A.a([h.aaE(C.dQ,C.bS,e.x,"Gerados"),C.T,h.aaE(C.dq,C.o,e.y,"J\xe1 existentes"),C.T,h.aaE(C.CH,C.cv,e.z,"Erros")],t),C.j,i,C.d,C.e,0,i,i)],t))
if(r){r=A.a3(C.a2,1)
q=A.o(8)
p=A.a([A.F(A.a([C.Gd,C.O,A.R(A.c(e.b,i,1,C.u,i,i,C.Ro,i,i,i),1)],t),C.j,i,C.d,C.e,0,i,i)],t)
o=e.c
if(o.length!==0){n=y.R
o=A.a([D.ds7,A.bt(i,i,i,i,i,i,i,i,i,D.dEG,o)],n)
m=e.d
if(m.length!==0)C.c.v(o,A.a([D.drn,A.bt(i,i,i,i,i,i,i,i,i,C.RJ,m)],n))
C.c.v(p,A.a([C.y,A.ey(A.bt(o,i,i,i,i,i,i,i,i,i,i),i,i,i,C.bw,i)],t))}p.push(C.y)
p.push(h.asn("Lei atual",""+e.e+"/"+v+" ("+u+"%)",u/100))
p.push(C.y)
p.push(h.asn("Progresso geral",""+e.r+"/"+x+" ("+w+"%)",w/100))
C.c.v(s,A.a([C.aG,A.p(i,A.u(p,C.n,i,C.d,C.e,0,C.i),C.h,i,i,new A.q(C.v,i,r,q,i,i,C.k),i,i,i,i,C.ae,i,i,i)],t))}x=e.Q.length
if(x!==0){v=A.a3(C.a2,1)
r=A.o(8)
C.c.v(s,A.a([C.aG,A.p(i,A.u(A.a([A.p(i,D.dOe,C.h,i,i,D.aGE,i,i,i,i,C.n4,i,i,1/0),new A.a0(i,256,A.l4(!0,i,h.e,new B.cIx(e),x,i,i,i,C.b5,i,i,C.C,!1),i)],t),C.n,i,C.d,C.e,0,C.i),C.W,i,i,new A.q(C.v,i,v,r,i,i,C.k),i,i,i,i,i,i,i,i)],t))}s.push(C.bp)
return A.bw(!0,i,s,i,i,C.ae,i,i,C.C,!1)},
$S:z+9}
B.cIs.prototype={
$1(d){var x=this.a.e,w=x.f
if(w.length!==0){w=C.c.gd0(w).Q
w.toString
x.f2(w)}},
$S:5}
B.cIu.prototype={
$0(){var x=this.a
return x.l(new B.cIr(x,this.b))},
$S:0}
B.cIr.prototype={
$0(){var x=this.b,w=new A.a2(x,new B.cIq(),A.T(x).i("a2<1,e>")).dA(0)
x=this.a.d
if(w.cF(0,x.ge5(x)))x.a2(0)
else{x.a2(0)
x.v(0,w)}},
$S:0}
B.cIq.prototype={
$1(d){return d.a},
$S:717}
B.cIt.prototype={
$1(d){return this.a.d.k(0,d.a)},
$S:274}
B.cIv.prototype={
$1(d){return d.d===this.a.b},
$S:274}
B.cIw.prototype={
$0(){var x,w=this.a
w.a.toString
x=$.dqt()
return x.yY(this.b,A.cw(w.d,y.N))},
$S:0}
B.cIx.prototype={
$2(d,e){var x,w=null,v=this.a.Q[e]
switch(v.c){case"success":x=C.bS
break
case"error":x=C.cv
break
case"skip":x=C.a_
break
default:x=C.a5
break}return new A.y(C.tY,A.ey(A.bt(A.a([A.bt(w,w,w,w,w,w,w,w,w,C.bO,"["+v.a+"] "),A.bt(w,w,w,w,w,w,w,w,w,w,v.b)],y.R),w,w,w,w,w,w,w,w,w,w),w,w,w,A.a5(w,w,x,w,w,w,w,w,"monospace",w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w),w)},
$S:131}
B.cIn.prototype={
$1(d){return d.a},
$S:717}
B.cIo.prototype={
$0(){var x=this.a
return x.l(new B.cIm(x,this.b,this.c))},
$S:0}
B.cIm.prototype={
$0(){var x=this.c,w=this.a.d
if(this.b)w.kI(x)
else w.v(0,x)},
$S:0}
B.cIp.prototype={
$0(){var x=this.a
return x.l(new B.cIl(x,this.b,this.c))},
$S:0}
B.cIl.prototype={
$0(){var x=this.a.d,w=this.b,v=this.c
if(x.k(0,w[v].a))x.H(0,w[v].a)
else x.E(0,w[v].a)},
$S:0}
B.c5q.prototype={
$0(){},
$S:0};(function aliases(){var x=B.al8.prototype
x.b1y=x.p
x=B.akw.prototype
x.b0P=x.p})();(function installTearOffs(){var x=a._static_1,w=a.installStaticTearOff,v=a.installInstanceTearOff,u=a._instance_0u,t=a._instance_1u
x(B,"dy_","dX2",14)
x(B,"el0","b6u",15)
x(B,"el1","b6w",16)
w(B,"el2",4,null,["$4"],["b6y"],17,0)
w(B,"el3",4,null,["$4"],["b6z"],18,0)
var s
v(s=B.ai5.prototype,"gbGj",0,0,null,["$1","$0"],["aFt","aFs"],4,0,0)
u(s,"gbiN","NG",5)
u(B.aqL.prototype,"gbZW","hD",1)
t(s=B.adQ.prototype,"gbxp","bxq",10)
t(s,"gbxr","bxs",11)
t(s,"gbxn","bxo",12)
t(s,"gbrx","bry",13)
u(s,"gZ_","bnz",1)
u(s,"gZ4","bp7",1)
u(s,"gayX","bqk",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a_,[B.lu,B.pq,B.yY,B.EH,B.fP,B.a26,B.apW,B.bb4,B.a4W,B.Fi,B.aqL])
w(A.iY,[B.aWD,B.aWE,B.aWF,B.dne,B.dnf,B.dng,B.dnh,B.dno,B.dnm,B.dnn,B.dni,B.dnj,B.dfE,B.dfF,B.cK4,B.cKc,B.cKd,B.cKe,B.dnZ,B.b6A,B.b6B,B.b6C,B.b6D,B.b6v,B.b6x,B.cIy,B.cIs,B.cIq,B.cIt,B.cIv,B.cIn])
w(A.lA,[B.dnk,B.dnl,B.dnd,B.cKb,B.cK9,B.cIx])
w(A.jF,[B.dfG,B.bNV,B.cK6,B.cK7,B.cK8,B.cK3,B.cK5,B.cK2,B.cKa,B.c03,B.c02,B.c01,B.cIu,B.cIr,B.cIw,B.cIo,B.cIm,B.cIp,B.cIl,B.c5q])
w(A.ah,[B.aba,B.ajt,B.aHk])
w(A.a9,[B.Hu,B.P9,B.Ht,B.Lu])
w(A.ab,[B.al8,B.aG8,B.aOV,B.akw])
v(B.ai5,B.al8)
v(B.aJB,A.Kt)
v(B.adQ,B.akw)
v(B.adp,A.Ii)
x(B.al8,A.dY)
x(B.akw,A.hU)})()
A.k4(b.typeUniverse,JSON.parse('{"P9":{"a9":[],"l":[]},"aba":{"ah":[],"l":[]},"Hu":{"a9":[],"l":[]},"ai5":{"ab":["Hu"]},"aJB":{"b1":[]},"aG8":{"ab":["P9"]},"ajt":{"ah":[],"l":[]},"Ht":{"a9":[],"l":[]},"aOV":{"ab":["Ht"]},"Lu":{"a9":[],"l":[]},"adQ":{"ab":["Lu"]},"aHk":{"ah":[],"l":[]}}'))
var y=(function rtii(){var x=A.ao
return{J:x("lu"),A:x("apW"),S:x("H<EH>"),d:x("H<lu>"),T:x("H<a26>"),R:x("H<jL>"),a:x("H<pq>"),n:x("H<yY>"),v:x("H<hH>"),g:x("H<la>"),s:x("H<e>"),o:x("H<bi>"),p:x("H<l>"),z:x("c6<ab<a9>>"),C:x("L<lu>"),j:x("L<@>"),K:x("a4W"),P:x("a8<e,@>"),f:x("a8<@,@>"),h:x("a8<e,ci<e>>"),e:x("a2<e,e>"),w:x("j2"),q:x("r"),X:x("za"),V:x("uQ"),F:x("CA"),x:x("au"),Q:x("ci<e>"),N:x("e"),L:x("bj<r>"),t:x("bj<V>"),m:x("fL<Fi>"),O:x("S<EH>"),U:x("S<e>"),B:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aQE=new A.A(0.30196078431372547,0.1411764705882353,0.1411764705882353,0.1411764705882353,C.p)
D.aGE=new A.q(D.aQE,null,C.Io,null,null,null,C.k)
D.aQi=new A.A(0.5019607843137255,0.2,0.2,0.2,C.p)
D.aYQ=new A.h7(1,null,null,null,D.aQi,null)
D.b10=new A.M(20,0,20,24)
D.b18=new A.M(20,12,20,0)
D.b1E=new A.M(240,240,240,240)
D.a98=x([],A.ao("H<a4W>"))
D.b2R=new B.Fi(!1,"","","",0,0,0,0,0,0,0,D.a98)
D.dVd=new A.z("Selecione as leis",null,C.lg,null,null,null,C.u,null,1,null,null)
D.b46=new A.aM(1,C.P,D.dVd,null)
D.bdk=new A.U(C.a_W,16,null,null,null,null)
D.bfg=new A.U(C.hG,20,C.o,null,null,null)
D.baE=new A.aa(58240,"MaterialIcons",!1)
D.bgL=new A.U(D.baE,40,C.WL,null,null,null)
D.bjY=new A.U(C.dr,16,null,null,null,null)
D.bLl=x(["explicacao","exemplo","termos","sugerir_perguntas"],y.s)
D.aW4=new B.fP("1","2","A lei anterior do art. 1\xba encontra no art. 2\xba a regra da lei penal no tempo e da lei posterior mais ben\xe9fica.")
D.aVV=new B.fP("1","3","A lei excepcional ou tempor\xe1ria \xe9 a exce\xe7\xe3o que continua valendo para o fato praticado durante a vig\xeancia dela.")
D.aVH=new B.fP("1","12","A legalidade do art. 1\xba tamb\xe9m vale para a lei especial, que recebe as regras gerais do C\xf3digo.")
D.aVW=new B.fP("1","14","S\xf3 h\xe1 crime consumado ou tentado quando os elementos da defini\xe7\xe3o legal anterior se re\xfanem.")
D.aVO=new B.fP("2","3","Os dois tratam da lei no tempo: o art. 2\xba beneficia com a lei nova melhor e o art. 3\xba preserva a lei tempor\xe1ria.")
D.aVQ=new B.fP("2","4","Para saber qual lei vale no tempo, o art. 4\xba fixa o momento do crime na a\xe7\xe3o ou omiss\xe3o.")
D.aVR=new B.fP("3","4","O fato precisa ter sido praticado durante a vig\xeancia da lei tempor\xe1ria, e o art. 4\xba diz quando o crime se considera praticado.")
D.aWb=new B.fP("4","6","Tempo e lugar do crime andam juntos: o art. 4\xba fixa o quando e o art. 6\xba fixa o onde.")
D.aW_=new B.fP("4","13","O resultado pode vir depois da a\xe7\xe3o, e o art. 13 decide se esse resultado \xe9 imput\xe1vel a quem agiu.")
D.aVM=new B.fP("4","14","O momento da a\xe7\xe3o importa para separar execu\xe7\xe3o, tentativa e consuma\xe7\xe3o.")
D.aVX=new B.fP("5","6","A territorialidade do art. 5\xba depende do lugar do crime definido no art. 6\xba.")
D.aW3=new B.fP("5","7","O art. 5\xba \xe9 a regra do territ\xf3rio e o art. 7\xba lista quando a lei brasileira alcan\xe7a crime no estrangeiro.")
D.aW6=new B.fP("5","8","Quando a lei brasileira alcan\xe7a fato com pena j\xe1 cumprida fora, o art. 8\xba manda atenuar ou computar.")
D.aW0=new B.fP("5","9","A senten\xe7a estrangeira pode produzir efeitos no Brasil quando a lei brasileira tamb\xe9m alcan\xe7a o caso.")
D.aVL=new B.fP("6","7","Se o lugar do crime \xe9 o estrangeiro, quem decide o alcance da lei brasileira \xe9 o art. 7\xba.")
D.aVP=new B.fP("7","8","Crime no estrangeiro alcan\xe7ado pelo art. 7\xba pode j\xe1 ter pena cumprida l\xe1 fora, tratada no art. 8\xba.")
D.aVT=new B.fP("7","9","Extraterritorialidade e senten\xe7a estrangeira tratam do mesmo fato julgado ou pun\xedvel fora do Brasil.")
D.aVZ=new B.fP("8","9","Pena cumprida e senten\xe7a estrangeira s\xe3o os dois efeitos do julgamento fora do Brasil dentro do pa\xeds.")
D.aVY=new B.fP("10","11","Prazo e fra\xe7\xe3o de pena s\xe3o contas do tempo: o art. 10 conta o prazo e o art. 11 despreza a fra\xe7\xe3o.")
D.aWc=new B.fP("10","16","O arrependimento posterior tem prazo at\xe9 o recebimento da den\xfancia ou da queixa, contado pela regra do art. 10.")
D.aWd=new B.fP("11","14","A redu\xe7\xe3o da tentativa gera fra\xe7\xe3o de pena, e o art. 11 diz quais fra\xe7\xf5es n\xe3o entram na conta.")
D.aVU=new B.fP("11","16","A redu\xe7\xe3o do arrependimento posterior tamb\xe9m passa pela regra das fra\xe7\xf5es n\xe3o comput\xe1veis.")
D.aVS=new B.fP("12","18","As regras gerais do C\xf3digo, como dolo e culpa do art. 18, valem para a lei especial sem disposi\xe7\xe3o diversa.")
D.aWe=new B.fP("13","14","Sem rela\xe7\xe3o de causalidade com o resultado, n\xe3o se fecha o crime consumado do art. 14.")
D.aWa=new B.fP("13","15","Impedir o resultado no arrependimento eficaz corta a imputa\xe7\xe3o que o art. 13 ligaria ao agente.")
D.aW5=new B.fP("13","18","Causa do resultado e dolo ou culpa decidem juntos se o resultado \xe9 imput\xe1vel.")
D.aW7=new B.fP("13","19","Resultado que agrava a pena s\xf3 \xe9 imputado a quem o causou ao menos culposamente.")
D.aVK=new B.fP("14","15","Desistir na execu\xe7\xe3o ou impedir o resultado separa a tentativa pun\xedvel dos atos j\xe1 praticados.")
D.aWf=new B.fP("14","17","A tentativa do art. 14 n\xe3o se pune quando o crime imposs\xedvel do art. 17 aparece.")
D.aW9=new B.fP("14","18","Consuma\xe7\xe3o e tentativa dependem do dolo ou da culpa com que o agente atuou.")
D.aVJ=new B.fP("15","16","Desist\xeancia e arrependimento eficaz v\xeam antes do resultado, arrependimento posterior vem depois dele.")
D.aVI=new B.fP("16","20","Reparar o dano reduz a pena, mas erro sobre elemento do tipo pode excluir o dolo antes disso.")
D.aW2=new B.fP("17","20","Meio ineficaz, objeto impr\xf3prio e erro sobre elemento do tipo s\xe3o caminhos diferentes para n\xe3o punir como crime consumado.")
D.aW1=new B.fP("18","19","O resultado agravante exige ao menos culpa, ligando dolo e culpa do art. 18 \xe0 agrava\xe7\xe3o do art. 19.")
D.aVN=new B.fP("18","20","Erro sobre elemento do tipo exclui o dolo e pode deixar s\xf3 a culpa, se prevista em lei.")
D.aW8=new B.fP("19","20","Agrava\xe7\xe3o pelo resultado e erro sobre o tipo decidem at\xe9 onde a culpa do agente alcan\xe7a.")
D.bXq=x([D.aW4,D.aVV,D.aVH,D.aVW,D.aVO,D.aVQ,D.aVR,D.aWb,D.aW_,D.aVM,D.aVX,D.aW3,D.aW6,D.aW0,D.aVL,D.aVP,D.aVT,D.aVZ,D.aVY,D.aWc,D.aWd,D.aVU,D.aVS,D.aWe,D.aWa,D.aW5,D.aW7,D.aVK,D.aWf,D.aW9,D.aVJ,D.aVI,D.aW2,D.aW1,D.aVN,D.aW8],A.ao("H<fP>"))
D.drh=new A.bi("Este mapa mostra como os artigos desta lei ",null,null,C.a4,null,null,null,null,null,null,null)
D.drJ=new A.bi("se citam entre si",null,null,C.a4,null,null,null,null,null,null,C.eq)
D.dse=new A.bi(". Cada ponto \xe9 um artigo e as setas mostram refer\xeancias cruzadas. Toque em qualquer artigo para ver os detalhes da conex\xe3o.",null,null,C.a4,null,null,null,null,null,null,null)
D.bZb=x([D.drh,D.drJ,D.dse],y.R)
D.egI=new B.ajt("Este artigo n\xe3o cita outros dispositivos.",null)
D.c41=x([D.egI],y.p)
D.O3=x([],y.d)
D.egJ=new B.ajt("Nenhum artigo cita este dispositivo.",null)
D.c9C=x([D.egJ],y.p)
D.d9t=new A.P("Constitui\xe7\xe3o","constituicao")
D.d5D=new A.P("C\xf3digos","codigo")
D.d5v=new A.P("Estatutos","estatuto")
D.dah=new A.P("Leis Especiais","lei-especial")
D.d5M=new A.P("Previdenci\xe1rio","previdenciario")
D.abw=x([D.d9t,D.d5D,D.d5v,D.dah,D.d5M],A.ao("H<+(e,e)>"))
D.cKV={"1":0,"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"8":7,"9":8,"10":9,"11":10,"12":11,"13":12,"14":13,"15":14,"16":15,"17":16,"18":17,"19":18,"20":19}
D.ES=new A.X(D.cKV,["Anterioridade da Lei","Lei penal no tempo","Lei excepcional ou tempor\xe1ria","Tempo do crime","Territorialidade","Lugar do crime","Extraterritorialidade","Pena cumprida no estrangeiro","Efic\xe1cia de senten\xe7a estrangeira","Contagem de prazo","Fra\xe7\xf5es n\xe3o comput\xe1veis da pena","Legisla\xe7\xe3o especial","Rela\xe7\xe3o de causalidade","Crime consumado e tentado","Desist\xeancia volunt\xe1ria e arrependimento eficaz","Arrependimento posterior","Crime imposs\xedvel","Crime doloso e culposo","Agrava\xe7\xe3o pelo resultado","Erro sobre elementos do tipo"],A.ao("X<e,e>"))
D.dnP=new A.a0(24,24,C.a17,null)
D.dnT=new A.a0(32,32,C.MW,null)
D.dra=new A.bi(" \xe0 direita. Toque em um artigo ligado para ver o motivo da conex\xe3o.",null,null,C.a4,null,null,null,null,null,null,null)
D.drm=new A.bi(" faz refer\xeancia direta ao ",null,null,C.a4,null,null,null,null,null,null,null)
D.drn=new A.bi(", ",null,null,C.a4,null,null,null,null,null,null,null)
D.dry=new A.bi(" \xe0 esquerda e ",null,null,C.a4,null,null,null,null,null,null,null)
D.arL=new A.bi("O ",null,null,C.a4,null,null,null,null,null,null,null)
D.drI=new A.bi("quem cita ele",null,null,C.a4,null,null,null,null,null,null,C.eq)
D.drU=new A.bi(" menciona o ",null,null,C.a4,null,null,null,null,null,null,null)
D.ds3=new A.bi("quem ele cita",null,null,C.a4,null,null,null,null,null,null,C.eq)
D.ds7=new A.bi("Artigo: ",null,null,C.a4,null,null,null,null,null,null,null)
D.aTI=new A.A(0.7019607843137254,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.duB=new A.n(!0,D.aTI,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Xl=new A.A(0.6,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dvx=new A.n(!0,D.Xl,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dwe=new A.n(!0,C.a5,null,null,null,null,20,C.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dwk=new A.n(!0,C.a_,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aPy=new A.A(0.6,0.9921568627450981,0.8784313725490196,0.2784313725490196,C.p)
D.dwQ=new A.n(!0,C.a5,D.aPy,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.X5=new A.A(0.8,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dxW=new A.n(!0,D.X5,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dyg=new A.n(!0,C.o,null,null,null,null,16,C.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dBA=new A.n(!0,D.Xl,null,null,null,null,12,null,C.bj,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dEG=new A.n(!0,C.a5,null,null,null,null,null,C.aD,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dKJ=new A.z("Trecho da men\xe7\xe3o:",null,C.pm,null,null,null,null,null,null,null,null)
D.dLv=new A.z("\ud83d\udca1 O que isso significa?",null,C.asf,null,null,null,null,null,null,null,null)
D.dOe=new A.z("Log de atividade",null,C.atZ,null,null,null,null,null,null,null,null)
D.dxa=new A.n(!0,D.X5,null,null,null,null,14,C.aD,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dPB=new A.z("Nenhuma conex\xe3o encontrada",null,D.dxa,null,null,null,null,null,null,null,null)
D.dQI=new A.z("Parar",null,null,null,null,null,null,null,null,null,null)
D.dVb=new A.z("Gera\xe7\xe3o restrita a conta administrativa, igual ao acesso pelas Fun\xe7\xf5es do admin em Estudos Jur\xeddicos.",null,C.bw,null,null,null,null,null,null,null,null)
D.eaY=new B.aba("Gerar Explica\xe7\xf5es (IA)","IA gera explica\xe7\xf5es artigo por artigo",null,null)
D.Af=new B.adp(0,"pan")
D.Ht=new B.adp(1,"scale")
D.ed4=new B.adp(2,"rotate")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eyB","dV_",()=>A.Q("art(?:igo)?\\.?\\s*(\\d+[\\.\\d]*(?:-[A-Z])?(?:\xba|\xb0)?)",!1,!1,!1,!1))
x($,"es5","dqt",()=>{var w=A.I_(D.b2R)
return new B.aqL(B.el0(),B.el1(),B.el2(),B.el3(),w)})})()};
(a=>{a["5W/9PfmPHk+NgLhvX0ENFJxxsgU="]=a.current})($__dart_deferred_initializers__);