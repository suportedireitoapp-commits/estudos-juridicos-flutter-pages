((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,G,Q,R,H,S,T,U,V,W,X,Y,F,Z,I,A_,A0,A1,A2,A3,A4,K,A5,B={
V9(d){var x=d==null?null:C.b.q(J.a0(d))
return x==null?"":x},
eBE(d,e,f,g,h){return new B.mL(f,d,h,g,e)},
eBG(d){return B.eBF(d)},
eBF(d){var x,w,v=new B.b9n(),u=J.S(d),t=u.h(d,"numero")
if(t==null)t=u.h(d,"artigo")
t=B.V9(t==null?u.h(d,"numero_artigo"):t)
x=B.V9(u.h(d,"caput"))
w=u.h(d,"texto")
return new B.mL(t,x,B.V9(w==null?u.h(d,"conteudo"):w),v.$1(u.h(d,"paragrafos")),v.$1(u.h(d,"incisos")))},
eHa(d,e,f,g,h,i){return new B.rc(e,f,g,i,h,d)},
etj(d){var x=C.b.cD(d,A.U("^art\\.?\\s*",!1,!1,!1,!1),""),w=A.U("[\xba\xb0]",!0,!1,!1,!1)
return C.b.q(A.a5(x,w,""))},
f1W(d){var x,w,v,u,t,s,r=A.a([],y.s)
for(x=$.ezE().hd(0,d),x=new A.nT(x.a,x.b,x.c),w=y.F;x.t();){v=x.d
u=(v==null?w.a(v):v).b[1]
u.toString
t=A.U("[\xba\xb0]",!0,!1,!1,!1)
u=A.a5(u,t,"")
t=A.U("\\.+$$",!0,!1,!1,!1)
s=A.a5(u,t,"")
if(!C.c.k(r,s))r.push(s)}return r},
euU(d,e){var x,w,v,u,t,s=A.U("art(?:igo)?\\.?\\s*"+A.Aa(e)+"[\xba\xb0]?",!1,!1,!1,!1).br(d)
if(s==null)return""
x=Math.max(0,s.b.index-60)
w=d.length
v=Math.min(w,s.gcX(0)+60)
u=C.b.a_(d,x,v)
t=x>0?"\u2026":""
w=v<w?"\u2026":""
return t+u+w},
f4Q(b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5="^art\\.?\\s*",b6=y.N,b7=A.K(b6,y.J),b8=A.K(b6,b6)
if(c1)for(x=D.GV.gc0(D.GV),x=x.gU(x);x.t();){w=x.gC(x)
v=w.a
u=A.eV(v,b4,b4)<=9?"\xba":""
w=w.b
b7.n(0,v,new B.mL("Art. "+v+u,w,w,C.u,C.u))
b8.n(0,v,b7.h(0,v).a)}for(x=J.ag(b9);x.t();){w=x.gC(x)
v=w.a
u=A.U(b5,!1,!1,!1,!1)
u=A.h6(v,u,"",0)
t=A.U("[\xba\xb0]",!0,!1,!1,!1)
s=C.b.q(A.a5(u,t,""))
if(s.length!==0){u=A.U("^\\d",!0,!1,!1,!1)
u=!u.b.test(s)}else u=!0
if(u)continue
r=b7.h(0,s)
if(r==null||w.c.length>r.c.length)b7.n(0,s,w)
b8.n(0,s,C.b.S(v,"Art")?v:"Art. "+s)}q=c0==null?b4:B.etj(c0)
p=A.a([],y.S)
o=A.as(b6)
for(x=new A.fi(b7,b7.r,b7.e),w=y.s,v=y.U;x.t();){u=x.d
t=u.a
n=A.U(b5,!1,!1,!1,!1)
t=A.h6(t,n,"",0)
n=A.U("[\xba\xb0]",!0,!1,!1,!1)
m=C.b.q(A.a5(t,n,""))
for(u=B.f1W(new A.V(A.a([u.c,u.b],w),new B.dZJ(),v).a5(0,"\n")),t=u.length,l=0;l<u.length;u.length===t||(0,A.J)(u),++l){k=u[l]
if(k!==m&&b7.W(0,k)){p.push(new B.I4(m,k,""))
o.v(0,A.a([m,k],w))}}}if(c1)for(l=0;l<36;++l){j=D.cpO[l]
if(!C.c.aN(p,new B.dZK(j)))p.push(new B.I4(j.a,j.b,j.c))
o.v(0,A.a([j.a,j.b],w))}i=A.as(b6)
x=q==null
v=!x
if(v){i.E(0,q)
for(u=p.length,l=0;l<p.length;p.length===u||(0,A.J)(p),++l){h=p[l]
t=h.a
if(t===q)i.E(0,h.b)
if(h.b===q)i.E(0,t)}}else if(c1)i.v(0,D.GV.gc2(D.GV))
else i.v(0,o)
g=new B.dZP()
u=i.$ti.i("V<1>")
f=A.I(new A.V(i,b7.gjD(b7),u),u.i("L.E"))
C.c.bh(f,g)
u=y.O
t=u.i("L.E")
if(x)e=A.I(new A.V(p,new B.dZL(i),u),t)
else e=A.I(new A.V(p,new B.dZM(q),u),t)
d=new B.dZQ(b8,q)
a0=A.a([],y.n)
if(v&&b7.W(0,q)){x=A.as(b6)
for(v=e.length,l=0;u=e.length,l<u;e.length===v||(0,A.J)(e),++l){h=e[l]
if(h.b===q)x.E(0,h.a)}v=A.as(b6)
for(l=0;l<e.length;e.length===u||(0,A.J)(e),++l){h=e[l]
if(h.a===q)v.E(0,h.b)}u=x.nM(0,v)
a1=A.I(u,A.N(u).c)
C.c.bh(a1,g)
u=x.cR(v)
a2=A.I(u,A.N(u).c)
C.c.bh(a2,g)
x=v.cR(x)
a3=A.I(x,A.N(x).c)
C.c.bh(a3,g)
x=A.a([q],w)
C.c.v(x,a1)
w=new B.dZI(new B.dZT(Math.max(a2.length,Math.max(x.length,a3.length))),a0,d)
w.$2(a2,12)
w.$2(x,142)
w.$2(a3,272)}else{a4=Math.max(1,Math.min(3,C.k.es(Math.sqrt(f.length))))
for(a5=0;a5<f.length;++a5)a0.push(d.$2(f[a5],new A.q(C.m.a2(a5,a4)*160+20,C.m.hG(a5,a4)*80+20)))}a6=new B.dZR()
a7=A.K(b6,y.A)
for(b6=f.length,x=y.T,l=0;l<f.length;f.length===b6||(0,A.J)(f),++l){a8=f[l]
w=b7.h(0,a8)
w.toString
v=b8.h(0,a8)
if(v==null)v="Art. "+a8
u=A.a([],x)
for(t=C.c.gU(e),n=new A.jw(t,new B.dZN(a8));n.t();){a9=t.gC(0)
b0=a9.a
b1=b8.h(0,b0)
if(b1==null)b1="Art. "+b0
b2=b7.h(0,b0)
if((b2==null?b4:b2.b.length!==0)===!0)b2=b7.h(0,b0).b
else{b2=b7.h(0,b0)
b2=b2==null?b4:b2.c
b2=B.eq8(b2==null?"":b2)}a9=a9.c
if(!(a9.length!==0)){a9=b7.h(0,b0)
a9.toString
a9=B.euU(a6.$1(a9),a8)}u.push(new B.a7X(b0,b1,b2,a9))}t=A.a([],x)
for(n=C.c.gU(e),a9=new A.jw(n,new B.dZO(a8));a9.t();){b0=n.gC(0)
b1=b0.b
b2=b8.h(0,b1)
if(b2==null)b2="Art. "+b1
b3=b7.h(0,b1)
if((b3==null?b4:b3.b.length!==0)===!0)b3=b7.h(0,b1).b
else{b3=b7.h(0,b1)
b3=b3==null?b4:b3.c
b3=B.eq8(b3==null?"":b3)}b0=b0.c
t.push(new B.a7X(b1,b2,b3,b0.length!==0?b0:B.euU(a6.$1(w),b1)))}a7.n(0,a8,new B.aza(a8,v,u,t))}return new B.bpW(a0,e,a7)},
eq8(d){return new A.ab(A.a(d.split("\n"),y.s),new B.dQO(),y.e).eT(0,new B.dQP(),new B.dQQ())},
b6d(d){return B.f_Y(d)},
f_Y(d){var x=0,w=A.m(y.C),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$b6d=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=D.QK
x=1
break}m=$.b5().b
m===$&&A.e()
s=m
u=4
r=A.a([],y.d)
q=0,m=y.P
case 7:if(!(q<2000)){x=9
break}x=10
return A.b(s.a3(d).aB(0,"numero,caput,texto,paragrafos,incisos").iV(q,q+999).aH(0,C.f1),$async$b6d)
case 10:p=f
o=J.dB(p,m)
l=o
J.em(r,new A.ab(l,B.eau(),A.fk(l).i("ab<b7.E,mL>")))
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
return A.b(s.a3(d).aB(0,"*").bH(500).aH(0,C.f1),$async$b6d)
case 11:p=f
n=p
m=J.dB(n,y.P)
l=A.N(m).i("ab<b7.E,mL>")
m=A.I(new A.ab(m,B.eau(),l),l.i("at.E"))
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$b6d,w)},
eN0(d,e,f,g,h){return new B.Ls(f,h,g,d,e,null)},
etq(d){var x,w,v=A.a([],y.a)
for(x=A.a2(d).i("V<1>"),w=0;w<5;++w)C.c.v(v,new A.V(d,new B.e_z(D.afM[w]),x))
return v},
eFm(d){var x,w
if(d instanceof A.wl){x=d.b
if(y.f.b(x)&&J.w(x,"error")!=null)return A.n(J.w(x,"error"))
w=d.c
return w==null?"Erro "+d.a:w}if(d instanceof A.F2)return d.a
return C.b.cD(A.n(d),"Bad state: ","")},
bkY(d){return B.eFi(d)},
eFi(d){var x=0,w=A.m(y.C),v,u,t,s,r,q,p,o
var $async$bkY=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:p=$.b5().b
p===$&&A.e()
u=A.a([],y.d)
t=d.e,s=y.P,r=0
case 3:if(!(r<2000)){x=5
break}o=J
x=6
return A.b(p.a3(t).aB(0,"numero,caput,texto,incisos,paragrafos").iV(r,r+999).aH(0,C.f1),$async$bkY)
case 6:q=o.dB(f,s)
C.c.v(u,new A.ab(q,B.eau(),A.N(q).i("ab<b7.E,mL>")).bK(0,new B.bkZ()))
if(q.gD(q)<1000){x=5
break}case 4:r+=1000
x=3
break
case 5:v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$bkY,w)},
bl_(d){return B.eFj(d)},
eFj(d){var x=0,w=A.m(y.g),v,u,t,s,r,q,p,o,n,m,l,k
var $async$bl_=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:n=$.b5().b
n===$&&A.e()
u=y.N
t=y.B
s=A.K(u,y.Q)
m=r=y.j
l=J
k=r
x=3
return A.b(n.h7("contar_cache_por_lei",A.a6(["p_tabela",d.e],u,t),t).aH(0,C.f1),$async$bl_)
case 3:m,t=l.dB(k.a(f),y.P),n=A.N(t),t=new A.b9(t,t.gD(t),n.i("b9<b7.E>")),n=n.i("b7.E")
case 4:if(!t.t()){x=5
break}q=t.d
if(q==null)q=n.a(q)
p=J.S(q)
o=p.h(q,"modos_cached")
q=p.h(q,"artigo_numero")
q=q==null?null:C.b.q(J.a0(q))
if(q==null)q=""
s.n(0,q,r.b(o)?J.bI(o,new B.bl0(),u).di(0):A.as(u))
x=4
break
case 5:v=s
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$bl_,w)},
bl1(d,e,f,g){return B.eFk(d,e,f,g)},
eFk(d,e,f,g){var x=0,w=A.m(y.N),v,u,t,s,r,q
var $async$bl1=A.i(function(h,i){if(h===1)return A.j(i,w)
for(;;)switch(x){case 0:q=$.b5().b
q===$&&A.e()
u=q.gaO().e.a
if(u==null)throw A.y(A.aX("Entre na sua conta para gerar explica\xe7\xf5es."))
q=q.ax
q===$&&A.e()
t=y.N
s=A.a6(["Authorization","Bearer "+u.c],t,t)
x=3
return A.b(q.kw("assistente-juridica",A.a6(["mode",d,"artigoTexto",e,"artigoNumero",f,"leiNome",g],t,t),s).aH(0,P.Do),$async$bl1)
case 3:r=i.a
if(y.f.b(r)){q=J.S(r)
if(q.h(r,"error")!=null)throw A.y(A.aX(A.n(q.h(r,"error"))))
v=B.V9(q.h(r,"reply"))
x=1
break}v=""
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$bl1,w)},
bl2(d,e,f,g){return B.eFl(d,e,f,g)},
eFl(d,e,f,g){var x=0,w=A.m(y.H),v,u
var $async$bl2=A.i(function(h,i){if(h===1)return A.j(i,w)
for(;;)switch(x){case 0:u=$.b5().b
u===$&&A.e()
v=y.N
x=2
return A.b(u.a3("artigo_ai_cache").eM(0,A.a6(["tabela_codigo",d.e,"numero_artigo",e,"tipo",f,"conteudo",g],v,v)).aH(0,C.f1),$async$bl2)
case 2:return A.k(null,w)}})
return A.l($async$bl2,w)},
eMU(d){return new B.Lo(d,null)},
mL:function mL(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b9n:function b9n(){},
b9o:function b9o(){},
b9p:function b9p(){},
rc:function rc(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
BK:function BK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
I4:function I4(d,e,f){this.a=d
this.b=e
this.c=f},
hM:function hM(d,e,f){this.a=d
this.b=e
this.c=f},
a7X:function a7X(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aza:function aza(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bpW:function bpW(d,e,f){this.a=d
this.b=e
this.c=f},
dZJ:function dZJ(){},
dZK:function dZK(d){this.a=d},
dZP:function dZP(){},
dZL:function dZL(d){this.a=d},
dZM:function dZM(d){this.a=d},
dZQ:function dZQ(d,e){this.a=d
this.b=e},
dZT:function dZT(d){this.a=d},
dZI:function dZI(d,e,f){this.a=d
this.b=e
this.c=f},
dZR:function dZR(){},
dZS:function dZS(){},
dZN:function dZN(d){this.a=d},
dZO:function dZO(d){this.a=d},
dQO:function dQO(){},
dQP:function dQP(){},
dQQ:function dQQ(){},
ail:function ail(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
c5D:function c5D(d){this.a=d},
Ls:function Ls(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
apG:function apG(d,e){var _=this
_.d=!0
_.e=null
_.f=!1
_.r=null
_.w=$
_.x=!1
_.y=!0
_.z=!1
_.cr$=d
_.az$=e
_.c=_.a=null},
dda:function dda(d,e){this.a=d
this.b=e},
ddb:function ddb(d,e,f){this.a=d
this.b=e
this.c=f},
ddc:function ddc(d){this.a=d},
dd7:function dd7(d,e){this.a=d
this.b=e},
dd8:function dd8(d){this.a=d},
dd9:function dd9(d){this.a=d},
dd6:function dd6(d){this.a=d},
ddg:function ddg(){},
ddh:function ddh(){},
ddf:function ddf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ddi:function ddi(d,e){this.a=d
this.b=e},
ddd:function ddd(d,e,f){this.a=d
this.b=e
this.c=f},
dde:function dde(d,e){this.a=d
this.b=e},
aVp:function aVp(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
TK:function TK(d,e){this.c=d
this.a=e},
aRr:function aRr(){this.d="citado-por"
this.c=this.a=null},
ck1:function ck1(d){this.a=d},
ck0:function ck0(d,e){this.a=d
this.b=e},
ck_:function ck_(d,e){this.a=d
this.b=e},
arg:function arg(d,e){this.c=d
this.a=e},
e_z:function e_z(d){this.a=d},
abh:function abh(d,e,f){this.a=d
this.b=e
this.c=f},
IJ:function IJ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aA9:function aA9(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=!1},
bl3:function bl3(){},
bl4:function bl4(d){this.a=d},
bl5:function bl5(d){this.a=d},
bl6:function bl6(){},
bkZ:function bkZ(){},
bl0:function bl0(){},
Lo:function Lo(d,e){this.c=d
this.a=e},
b0A:function b0A(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
dbo:function dbo(d,e){this.a=d
this.b=e},
dbi:function dbi(d){this.a=d},
dbk:function dbk(d,e){this.a=d
this.b=e},
dbh:function dbh(d,e){this.a=d
this.b=e},
dbg:function dbg(){},
dbj:function dbj(d){this.a=d},
dbl:function dbl(d){this.a=d},
dbm:function dbm(d,e){this.a=d
this.b=e},
dbn:function dbn(d){this.a=d},
dbd:function dbd(){},
dbe:function dbe(d,e,f){this.a=d
this.b=e
this.c=f},
dbc:function dbc(d,e,f){this.a=d
this.b=e
this.c=f},
dbf:function dbf(d,e,f){this.a=d
this.b=e
this.c=f},
dbb:function dbb(d,e,f){this.a=d
this.b=e
this.c=f},
atE:function atE(){},
bs3(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.an(0,e)
w=f.an(0,e)
return e.ak(0,w.p0(A.aF(x.uc(w)/t,0,1)))},
eGO(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.an(0,q),o=e.b,n=o.an(0,q),m=e.d,l=m.an(0,q),k=p.uc(n),j=n.uc(n),i=p.uc(l),h=l.uc(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bs3(d,q,o),B.bs3(d,o,x),B.bs3(d,x,m),B.bs3(d,m,q)]
v=A.el()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bp()},
epe(d,e,f){return Math.log(f/d)/Math.log(e/100)},
eqR(d,e){var x,w,v,u,t,s,r=new A.d8(new Float64Array(16))
r.bY(d)
r.kW(r)
x=e.a
w=e.b
v=new A.dT(new Float64Array(3))
v.ex(x,w,0)
v=r.la(v)
u=e.c
t=new A.dT(new Float64Array(3))
t.ex(u,w,0)
t=r.la(t)
w=e.d
s=new A.dT(new Float64Array(3))
s.ex(u,w,0)
s=r.la(s)
u=new A.dT(new Float64Array(3))
u.ex(x,w,0)
u=r.la(u)
x=new A.dT(new Float64Array(3))
x.bY(v)
w=new A.dT(new Float64Array(3))
w.bY(t)
v=new A.dT(new Float64Array(3))
v.bY(s)
t=new A.dT(new Float64Array(3))
t.bY(u)
return new F.QY(x,w,v,t)},
ep2(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.G,w=0;w<4;++w){v=r[w]
u=B.eGO(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.q(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.q(x.a,t)}return B.e9m(x)},
e9m(d){return new A.q(A.dWp(C.k.aZ(d.a,9)),A.dWp(C.k.aZ(d.b,9)))},
eVP(d,e){if(d.u(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.a9:C.B},
PP:function PP(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
alc:function alc(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.eD$=f
_.bX$=g
_.c=_.a=null},
cri:function cri(){},
aSO:function aSO(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
akK:function akK(d,e){this.a=d
this.b=e},
asG:function asG(){}},D,A6,A7,E,A8,A9,Aa,Ab,Ac,Ad,Ae
J=c[1]
A=c[0]
C=c[2]
L=c[807]
M=c[673]
N=c[801]
O=c[563]
P=c[670]
G=c[631]
Q=c[628]
R=c[812]
H=c[310]
S=c[811]
T=c[378]
U=c[389]
V=c[626]
W=c[388]
X=c[353]
Y=c[808]
F=c[108]
Z=c[806]
I=c[107]
A_=c[803]
A0=c[580]
A1=c[636]
A2=c[374]
A3=c[810]
A4=c[385]
K=c[638]
A5=c[458]
B=a.updateHolder(c[6],B)
D=c[800]
A6=c[805]
A7=c[804]
E=c[324]
A8=c[754]
A9=c[327]
Aa=c[330]
Ab=c[775]
Ac=c[491]
Ad=c[809]
Ae=c[802]
B.mL.prototype={}
B.rc.prototype={}
B.BK.prototype={}
B.I4.prototype={}
B.hM.prototype={}
B.a7X.prototype={}
B.aza.prototype={}
B.bpW.prototype={}
B.ail.prototype={
A(d){var x=null,w=A.a1(new A.bK(C.a2,x,x,new A.dV(new B.c5D(d),"Voltar",x),x),1),v=y.p,u=A.a([A.d(this.c,x,1,C.x,x,x,Aa.AL,C.I,x,x)],v),t=this.d
if(t!=null&&t.length!==0)u.push(A.d(t,x,1,C.x,x,x,C.bz,C.I,x,x))
u=A.x(u,C.i,x,C.aq,C.e,0,C.j)
t=this.e
return A.v(x,A.cp(!1,new A.b6(C.i7,new A.B(C.cg,A.F(A.a([w,new A.bR(1,C.ap,u,x),A.a1(new A.bK(C.aE,x,x,t==null?W.od:t,x),1)],v),C.i,x,C.d,C.e,0,x),x),x),C.W,!0),C.h,x,x,A9.lb,x,x,x,x,x,x,x,x)},
gaq(){return this.c}}
B.Ls.prototype={
J(){return new B.apG(null,null)}}
B.apG.prototype={
gQL(){var x,w=this,v=w.w
if(v===$){x=A.bH(null,A5.dg,null,1,null,w)
w.w!==$&&A.aW()
w.w=x
v=x}return v},
aN4(d){var x,w,v=this
if(d!=null)v.x=d
if(!v.x||v.z||!v.y){x=v.gQL()
x.aR(0)
w=x.x
w===$&&A.e()
if(w===0)x.sB(0,0.25)}else{x=v.gQL()
w=x.r
if(!(w!=null&&w.a!=null))x.hB(0)}},
aN3(){return this.aN4(null)},
ah(){var x,w=this
w.b5()
x=w.c
x.toString
w.y=A.n5(x).a
x=w.c
x.toString
w.z=A.ad(x,C.ak,y.w).w.ax
w.aN3()},
a1(){this.a7()
this.QK()},
m(){this.gQL().m()
this.baI()},
QK(){return this.blP()},
blP(){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$QK=A.i(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k={}
x=3
return A.b(A.bj(),$async$QK)
case 3:j=e
if(s.c!=null)s.l(new B.dda(s,j))
r=s.a
q=r.r
if(q==null)q=D.QK
k.a=q
p=r.c
r=r.f
o=C.b.q(p==null?"":p).toUpperCase()
n=A.bb(B.etj(r==null?"":r),null)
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
return A.b(B.b6d(r),$async$QK)
case 10:h.a=e
u=2
x=9
break
case 7:u=6
i=t.pop()
k.a=D.QK
x=9
break
case 6:x=2
break
case 9:case 5:if(s.c==null){x=1
break}s.l(new B.ddb(k,s,m))
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$QK,w)},
Qm(){var x=0,w=A.m(y.H),v=this
var $async$Qm=A.i(function(d,e){if(d===1)return A.j(e,w)
for(;;)switch(x){case 0:v.l(new B.ddc(v))
x=3
return A.b(A.bj(),$async$Qm)
case 3:x=2
return A.b(e.aW("String","grafo-banner-dismissed","1"),$async$Qm)
case 2:return A.k(null,w)}})
return A.l($async$Qm,w)},
bdk(d){var x=this,w=null,v=x.e,u=v==null?w:v.c.h(0,d.a)
if(u==null)return
x.l(new B.dd7(x,d))
v=x.c
v.toString
A.dI(C.K,C.C.j(0.3),new B.dd8(u),w,v,!0,!0,!0,w,w,w,!1,!1,y.H).fz(new B.dd9(x))},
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
if(i&&k.a.length!==0){w=C.b4.j(0.6)
r=A.r(999)
q=k.b.length
w=A.v(l,A.d(x?""+k.a.length+" arts \xb7 "+q+" conex\xf5es":""+q+" conex\xf5es",l,l,l,l,l,C.bz,l,l,l),C.h,l,l,new A.t(w,l,l,r,l,l,C.l),l,l,l,l,C.fS,l,l,l)}else w=l
r=y.p
w=A.a([new B.ail("Grafo de Conex\xf5es",j,w,l)],r)
if(!m.f&&!m.d&&i&&k.a.length!==0){j=C.o.j(0.1)
q=A.ai(C.o.j(0.2),1)
p=A.r(12)
o=A.a1(A.eO(A.bB(x?D.ctt:A.a([A.bB(l,l,l,l,l,l,l,l,l,l,"Este mapa mostra s\xf3 o "+t+": "),D.e19,D.e12,D.e1f,D.e0C],y.R),l,l,l,l,l,l,l,l,l,l),l,l,l,D.e6J,l),1)
n=C.b4.j(0.6)
w.push(A.v(l,A.F(A.a([D.bvh,C.U,o,A.b3(!1,C.H,!0,l,A.aG(!1,l,!0,D.dX8,C.b8,!0,l,l,l,l,l,l,l,l,l,l,l,m.gbtW(),l,l,l,l,l,l,l),C.h,n,0,l,l,C.b8,l,l,C.T)],r),C.n,l,C.d,C.e,0,l),C.h,l,l,new A.t(j,l,q,p,l,l,C.l),l,l,l,N.DL,C.bc,l,l,l))}if(m.d)j=C.hr
else if(!i||k.a.length===0||s)j=new A.B(Ae.a1R,A.x(A.a([D.bwH,C.z,D.eh_,C.M,A.d(x?"Este artigo n\xe3o cita outros dispositivos, ou a lei n\xe3o possui refer\xeancias cruzadas detectadas.":"O "+t+" n\xe3o cita outro artigo e nenhum artigo cita ele nas refer\xeancias detectadas.",l,l,l,l,l,A_.ay_,C.I,l,l)],r),C.i,l,C.aq,C.e,0,C.j),l)
else{j=A.a([A.cN(0,m.bEX(k),l,0,0,0)],r)
if(m.r==null){i=C.y.j(0.9)
r=A.ai(C.a1.j(0.5),1)
q=A.r(999)
j.push(A.b8(l,A.aP(A.v(l,A.d(x?"Toque em um artigo para ver suas conex\xf5es":"Toque em um artigo ligado ao "+t,l,l,l,l,l,C.bz,l,l,l),C.h,l,l,new A.t(i,l,r,q,l,l,C.l),l,l,l,l,Ac.Nn,l,l,l),l,l,l),l,l,0,0,12,l))}j=new A.aK(C.Q,l,C.Y,C.t,j,l)}w.push(A.a1(j,1))
return A.bD(l,C.L,A.x(w,C.i,l,C.d,C.e,0,C.j),l,l,l)},
bEX(d){var x=d.a,w=A.a2(x).i("ab<1,M>")
return A.d9(new B.ddf(this,new A.ab(x,new B.ddg(),w).i2(0,C.m_)+180,new A.ab(x,new B.ddh(),w).i2(0,C.m_)+100,d))}}
B.aVp.prototype={
ag(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
$.ar()
x=A.aC()
x.r=C.a1.j(0.55).gB(0)
for(w=a6.a,v=a6.b,u=0;u<w;u+=20)for(t=0;t<v;t+=20)a5.aX(new A.q(u,t),1,x)
$.ar()
s=A.aC()
s.r=C.o.gB(0)
s.c=2
s.b=C.aB
r=A.aC()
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
if(a3>a2)a5.bQ(new A.q(i+h*a2,f+e*a2),new A.q(i+h*a3,f+e*a3),s)
a1+=13}i=$.ar()
f=A.a([],q)
a4=new A.bi(i.r,C.a7,null,null,f)
f.push(new A.c3(j,g))
a4.bC()
j-=h*10
i=-e*5
e=g-e*10
h*=5
g=new A.aY(j+i,e+h)
f.push(g)
a0=a4.f
if(a0!=null)g.bw(a0)
a4.bC()
j=new A.aY(j-i,e-h)
f.push(j)
i=a4.f
if(i!=null)j.bw(i)
a4.bC()
j=new A.di()
f.push(j)
i=a4.f
if(i!=null)j.bw(i)
a4.bC()
a5.b0(a4,r)}},
bj(d){return d.d!==this.d||d.b!==this.b||d.c!==this.c}}
B.TK.prototype={
J(){return new B.aRr()}}
B.aRr.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.a.c,q=A.ad(d,C.X,y.w).w,p=A.v(s,s,C.h,s,s,new A.t(C.a4.j(0.2),s,s,A.r(999),s,s,C.l),s,4,s,V.yh,s,s,s,40),o=A.a1(A.d(r.b,s,1,C.x,s,s,D.e32,s,s,s),1),n=C.b4.j(0.6),m=y.p
n=A.F(A.a([o,A.b3(!1,C.H,!0,s,A.aG(!1,s,!0,D.dXg,C.b8,!0,s,s,s,s,s,s,s,s,s,s,s,new B.ck1(d),s,s,s,s,s,s,s),C.h,n,0,s,s,C.b8,s,s,C.T)],m),C.i,s,C.d,C.e,0,s)
o=r.c
x=r.d
w=A.F(A.a([t.awC("citado-por","\xc9 citado por",o.length),C.bC,t.awC("cita","Cita",x.length)],m),C.i,s,C.d,C.e,0,s)
if(t.d==="citado-por")if(o.length===0)o=D.cE_
else{x=A.a([],m)
for(v=o.length,u=0;u<o.length;o.length===v||(0,A.J)(o),++u)C.c.v(x,A.a([t.aA3(o[u],!0),C.z],m))
o=x}else if(x.length===0)o=D.cxY
else{o=A.a([],m)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.J)(x),++u)C.c.v(o,A.a([t.aA3(x[u],!1),C.z],m))}return A.v(s,A.x(A.a([p,new A.B(D.b7Y,n,s),new A.B(A7.a1z,w,s),A.a1(A.bu(!0,s,o,s,s,D.b7O,s,s,C.B,!1),1)],m),C.i,s,C.d,C.e,0,C.j),C.h,s,s,A6.XQ,s,q.a.b*0.8,s,s,s,s,s,s)},
awC(d,e,f){var x=null,w=this.d===d,v=w?C.o:C.b4.j(0.5),u=A.r(12),t=A.r(12),s=f>0?" ("+f+")":""
return A.a1(A.b3(!1,C.H,!0,u,A.aG(!1,t,!0,new A.B(A4.k5,A.d(e+s,x,x,x,x,x,A.ae(x,x,w?C.f:C.a4,x,x,x,x,x,x,x,x,12,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),C.I,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.ck0(this,d),x,x,x,x,x,x,x),C.h,v,0,x,x,x,x,x,C.T),1)},
aA3(d,e){var x,w,v,u,t,s=null,r=this.a.c,q=e?C.b4.j(0.4):C.o.j(0.1),p=A.ai(e?C.a1.j(0.5):C.o.j(0.2),1),o=A.r(12),n=e?C.mj:C.kM,m=d.b,l=y.p
n=A.a([A.F(A.a([A.am(n,e?C.a4:C.o,s,s,s,14),C.N,A.d(m,s,s,s,s,s,E.ho,s,s,s)],l),C.i,s,C.d,C.e,0,s)],l)
x=d.d
if(x.length!==0){w=C.L.j(0.6)
v=A.ai(C.a1.j(0.3),1)
u=A.r(8)
C.c.v(n,A.a([C.z,A.v(s,A.x(A.a([D.ej9,C.aa,this.bWh(x,e?r.a:d.a)],l),C.n,s,C.d,C.e,0,C.j),C.h,s,s,new A.t(w,s,v,u,s,s,C.l),s,s,s,C.DS,Z.a2_,s,s,s)],l))}n.push(C.z)
x=C.o.j(0.05)
w=A.ai(C.o.j(0.1),1)
v=A.r(8)
u=y.R
t=r.b
n.push(A.v(s,A.x(A.a([D.epd,C.aa,A.eO(e?A.bB(A.a([D.awg,A.bB(s,s,s,s,s,s,s,s,s,C.bj,m),D.e0M,A.bB(s,s,s,s,s,s,s,s,s,C.bj,t),A.bB(s,s,s,s,s,s,s,s,s,s,". Isso significa que o conte\xfado do "+m+" depende ou complementa o que est\xe1 disposto no "+t+". Para compreens\xe3o completa, ambos devem ser lidos em conjunto.")],u),s,s,s,s,s,s,s,s,s,s):A.bB(A.a([D.awg,A.bB(s,s,s,s,s,s,s,s,s,C.bj,t),D.e1o,A.bB(s,s,s,s,s,s,s,s,s,C.bj,m),A.bB(s,s,s,s,s,s,s,s,s,s," em seu texto. Isso indica que o conte\xfado do "+t+" se baseia, remete ou condiciona algo ao que est\xe1 previsto no "+m+".")],u),s,s,s,s,s,s,s,s,s,s),s,s,s,D.e3I,s)],l),C.n,s,C.d,C.e,0,C.j),C.h,s,s,new A.t(x,s,w,v,s,s,C.l),s,s,s,C.DS,C.pb,s,s,s))
n.push(C.z)
m=d.c
n.push(new A.B(C.DS,A.d(m.length===0?"Sem texto dispon\xedvel":m,s,s,s,s,s,D.e4w,s,s,s),s))
return A.v(s,A.x(n,C.n,s,C.d,C.e,0,C.j),C.h,s,s,new A.t(q,s,p,o,s,s,C.l),s,s,s,s,C.bc,s,s,s)},
bWh(d,e){var x,w,v,u,t,s,r,q=null,p=A.U("(art(?:igo)?\\.?\\s*"+A.Aa(e)+"[\xba\xb0]?)",!1,!1,!1,!1),o=A.a([],y.o)
for(x=p.hd(0,d),x=new A.nT(x.a,x.b,x.c),w=y.F,v=0;x.t();){u=x.d
t=(u==null?w.a(u):u).b
s=t.index
if(s>v){r=C.b.a_(d,v,s)
o.push(new A.bo(r,q,q,C.a3,q,q,q,q,q,q,q))}v=s+t[0].length
t=C.b.a_(d,s,v)
o.push(new A.bo(t,q,q,C.a3,q,q,q,q,q,q,D.e5I))}if(v<d.length)o.push(A.bB(q,q,q,q,q,q,q,q,q,q,C.b.aC(d,v)))
return A.eO(A.bB(o,q,q,q,q,q,q,q,q,q,q),q,q,q,D.ea1,q)}}
B.arg.prototype={
A(d){var x=null
return new A.B(T.kH,A.d(this.c,x,x,x,x,x,C.fb,C.I,x,x),x)}}
B.abh.prototype={}
B.IJ.prototype={
u4(d,e,f,g,h,i,j,k,l,a0,a1){var x=this,w=a0==null?x.a:a0,v=i==null?x.b:i,u=d==null?x.c:d,t=k==null?x.d:k,s=l==null?x.e:l,r=a1==null?x.f:a1,q=g==null?x.r:g,p=h==null?x.x:h,o=f==null?x.y:f,n=e==null?x.z:e,m=j==null?x.Q:j
return new B.IJ(w,v,u,t,s,r,q,x.w,p,o,n,m)},
c22(d,e){var x=null
return this.u4(x,x,x,d,x,e,x,x,x,x,x)},
aSn(d){var x=null
return this.u4(x,d,x,x,x,x,x,x,x,x,x)},
c24(d,e){var x=null
return this.u4(x,x,x,x,x,x,x,x,d,x,e)},
c21(d,e){var x=null
return this.u4(d,x,x,x,x,x,x,x,e,x,x)},
c1Q(d){var x=null
return this.u4(x,x,d,x,x,x,x,x,x,x,x)},
c1X(d){var x=null
return this.u4(x,x,x,x,x,x,x,d,x,x,x)},
c1S(d){var x=null
return this.u4(x,x,x,x,d,x,x,x,x,x,x)},
c23(d,e){var x=null
return this.u4(x,x,x,d,x,x,x,x,x,e,x)},
c1V(d){var x=null
return this.u4(x,x,x,x,x,x,d,x,x,x,x)},
c1Z(d){var x=null
return this.u4(x,x,x,x,x,x,x,x,x,d,x)}}
B.aA9.prototype={
IO(d,e){var x,w,v,u=new A.aN(Date.now(),0,!1),t=new B.bl3(),s=A.n(t.$1(A.jp(u))),r=A.n(t.$1(A.kP(u)))
t=A.n(t.$1(A.C_(u)))
x=this.f
w=x.a
v=A.I(w.Q,y.K)
v.push(new B.abh(s+":"+r+":"+t,d,e))
x.sB(0,w.c1V(v))},
Ry(d){return this.IO(d,"info")},
i1(){this.r=!0
var x=this.f
x.sB(0,x.a.c1Z(!1))
this.Ry("\u23f9\ufe0f Processamento interrompido pelo usu\xe1rio.")},
Ai(d,e){return this.c8T(d,e)},
c8T(b8,b9){var x=0,w=A.m(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7
var $async$Ai=A.i(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b4=s.f
if(b4.a.a){x=1
break}h=B.etq(b8)
g=A.a2(h).i("V<1>")
f=A.I(new A.V(h,new B.bl4(b9),g),g.i("L.E"))
h=f.length
if(h===0){x=1
break}s.r=!1
b4.sB(0,new B.IJ(!0,"","","",0,0,0,h,0,0,0,D.adg))
s.Ry("\ud83d\ude80 Iniciando processamento de "+f.length+" lei(s)...")
h=y.H,g=s.d,e=s.c,d=y.s,a0=y.U,a1=a0.i("L.E"),a2=s.b,a3=y.N,a4=y.Q,a5=s.a,a6=0
case 3:if(!(a7=f.length,a6<a7)){x=5
break}if(s.r){x=5
break}r=f[a6]
b4.sB(0,b4.a.c22(a6,r.b+" ("+r.c+")"))
s.Ry("\ud83d\udcd6 Processando: "+r.b+" ("+r.c+")")
q=null
u=7
x=10
return A.b(a5.$1(r),$async$Ai)
case 10:q=c1
u=2
x=9
break
case 7:u=6
b5=t.pop()
s.IO("\u274c Erro ao carregar artigos de "+r.c,"error")
a7=b4.a
b4.sB(0,a7.aSn(a7.z+1))
x=4
break
x=9
break
case 6:x=2
break
case 9:p=A.K(a3,a4)
u=12
x=15
return A.b(a2.$1(r),$async$Ai)
case 15:p=c1
u=2
x=14
break
case 12:u=11
b6=t.pop()
s.Ry("\u26a0\ufe0f Fallback: verifica\xe7\xe3o individual para "+r.c)
x=14
break
case 11:x=2
break
case 14:b4.sB(0,b4.a.c24(0,J.aq(q)))
a9=0
case 16:if(!(a9<J.aq(q))){x=17
break}if(s.r){x=17
break}o=J.w(q,a9)
n=o.a;++a9
b4.sB(0,b4.a.c21(n,a9))
b0=J.w(p,n)
b1=A.I(new A.V(D.ccq,new B.bl5(b0==null?C.r:b0),a0),a1)
a7=b1.length
if(a7===0){a7=b4.a
b4.sB(0,a7.c1Q(a7.y+1))
s.IO("\u23ed\ufe0f "+r.c+", "+A.n(n)+" [j\xe1 completo]","skip")
x=16
break}b2=0
case 18:if(!(b2<b1.length)){x=20
break}m=b1[b2]
if(s.r){x=20
break}b4.sB(0,b4.a.c1X(m))
u=22
l=o.b.length!==0?o.b:o.c
if(J.D(m,"sugerir_perguntas")){k=A.a([o.b.length!==0?o.b:o.c],d)
J.em(k,o.e)
J.em(k,o.d)
b3=k
l=new A.V(b3,new B.bl6(),A.a2(b3).i("V<1>")).a5(0,"\n\n")}x=25
return A.b(e.$4(m,l,n,r.b),$async$Ai)
case 25:j=c1
if(J.xM(j).length===0){b3=A.aX("Resposta vazia")
throw A.y(b3)}x=26
return A.b(g.$4(r,n,m,j),$async$Ai)
case 26:b3=b4.a
b4.sB(0,b3.c1S(b3.x+1))
s.IO("\u2705 "+r.c+", "+A.n(n)+" ["+A.n(m)+"]","success")
u=2
x=24
break
case 22:u=21
b7=t.pop()
i=A.a3(b7)
b3=b4.a
b4.sB(0,b3.aSn(b3.z+1))
s.IO("\u274c "+r.c+", "+A.n(n)+" ["+A.n(m)+"]: "+B.eFm(i),"error")
x=24
break
case 21:x=2
break
case 24:x=27
return A.b(A.fO(C.ll,null,h),$async$Ai)
case 27:case 19:b1.length===a7||(0,A.J)(b1),++b2
x=18
break
case 20:x=16
break
case 17:s.IO("\u2705 "+r.c+" finalizado!","success")
case 4:++a6
x=3
break
case 5:b4.sB(0,b4.a.c23(a7,!1))
s.Ry("\ud83c\udf89 Processamento conclu\xeddo!")
case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$Ai,w)}}
B.Lo.prototype={
J(){return new B.b0A(A.as(y.N),A.ix(0,!0,null,null))}}
B.b0A.prototype={
gaxs(){var x,w
this.a.toString
x=null
w=$.b5().b
w===$&&A.e()
w=w.gaO().e.a
w=w==null?null:w.r
w=w==null?null:w.z
x=w
return A.ua(x)},
m(){this.e.m()
this.Z()},
A(d){var x,w=null,v=B.etq(this.a.c)
this.a.toString
x=$.e2t()
return A.bD(w,C.L,A.x(A.a([D.fqC,A.a1(new A.fe(x.f,new B.dbo(this,v),w,w,y.m),1)],y.p),C.i,w,C.d,C.e,0,C.j),w,w,w)},
bwL(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(e.length===0)return C.ba
x=A.a2(e).i("ab<1,c>")
w=A.I(new A.ab(e,new B.dbd(),x),x.i("at.E"))
x=k.d
v=new A.V(w,x.gdZ(x),A.a2(w).i("V<1>")).gD(0)
u=v===w.length
t=v>0&&!u
s=A.ai(C.a1,1)
r=A.r(8)
q=C.b4.j(0.3)
if(u)p=!0
else p=t&&j
o=y.p
q=A.a([A.aG(!1,j,!0,A.v(j,A.F(A.a([k.bkT(p),C.U,A.d(d,j,j,j,j,j,E.ho,j,j,j),C.bJ,A.d(""+v+"/"+w.length,j,j,j,j,j,C.bz,j,j,j)],o),C.i,j,C.d,C.e,0,j),C.h,q,j,j,j,j,j,j,A2.ed,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.dbe(k,u,w),j,j,j,j,j,j,j)],o)
for(n=0;n<e.length;++n){p=A.a([],o)
if(n>0)p.push(D.b43)
m=I.e3T(C.o,C.f,C.o1,j,C.qo,!0,x.k(0,e[n].a),C.dO)
l=e[n]
p.push(A.aG(!1,j,!0,new A.B(A1.jw,A.F(A.a([new A.a9(16,16,m,j),C.U,A.v(j,j,C.h,j,j,new A.t(l.f,j,j,j,j,j,C.af),j,8,j,j,j,j,j,8),C.U,new A.aQ(1,C.P,A.d(l.b,j,1,C.x,j,j,M.mW,j,j,j),j),C.U,A.d(l.c,j,j,j,j,j,D.e5m,j,j,j)],o),C.i,j,C.d,C.e,0,j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.dbf(k,e,n),j,j,j,j,j,j,j))
C.c.v(q,p)}return A.v(j,A.x(q,C.i,j,C.d,C.e,0,C.j),C.a0,j,j,new A.t(C.y,j,s,r,j,j,C.l),j,j,j,j,j,j,j,j)},
bkT(d){return new A.a9(16,16,I.e3T(C.o,C.f,C.o1,null,C.qo,!0,d,C.dO),null)},
afY(d,e,f,g){var x=null,w=A.ai(C.a1,1),v=A.r(8)
return A.a1(A.v(x,A.x(A.a([A.am(d,e,x,x,x,20),C.aa,A.d(""+f,x,x,x,x,x,L.J_,x,x,x),A.d(g,x,x,x,x,x,C.bz,x,x,x)],y.p),C.i,x,C.d,C.e,0,C.j),C.h,x,x,new A.t(C.y,x,w,v,x,x,C.l),x,x,x,x,C.bc,x,x,x),1)},
ayN(d,e,f){var x=null,w=y.p
return A.x(A.a([A.F(A.a([A.d(d,x,x,x,x,x,C.bz,x,x,x),A.d(e,x,x,x,x,x,C.bz,x,x,x)],w),C.i,x,C.es,C.e,0,x),C.aa,A.dO(A.r(999),A.fW(C.b4,x,C.o,x,8,C.k.K(f,0,1),x),C.a0,x)],w),C.i,x,C.d,C.e,0,C.j)}}
B.atE.prototype={
m(){var x=this,w=x.az$
if(w!=null)w.T(0,x.gcT())
x.az$=null
x.Z()},
aT(){this.ba()
this.c_()
this.cU()}}
B.PP.prototype={
J(){var x=null,w=y.z
return new B.alc(new A.cg(x,w),new A.cg(x,w),x,x)}}
B.alc.prototype={
geq(){var x=this.d
if(x===$){this.a.toString
x=F.eOx()
this.d=x}return x},
ga_J(){var x,w=$.aM.b_$.x.h(0,this.e).gaA()
w.toString
x=y.x.a(w).gO(0)
return this.a.f.Ag(new A.ac(0,0,0+x.a,0+x.b))},
ga6c(){var x=$.aM.b_$.x.h(0,this.f).gaA()
x.toString
x=y.x.a(x).gO(0)
return new A.ac(0,0,0+x.a,0+x.b)},
IT(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.u(0,C.G)){x=new A.d8(new Float64Array(16))
x.bY(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.d8(new Float64Array(16))
w.bY(a0)
w.dG(a1.a,a1.b,0,1)
v=B.eqR(w,d.ga6c())
if(d.ga_J().ga9U(0))return w
x=d.ga_J()
u=d.ay
t=A.hD()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.dG(q/2,o/2,0,1)
t.qb(u)
t.dG(-q/2,-o/2,0,1)
u=new A.dT(new Float64Array(3))
u.ex(r,x,0)
u=t.la(u)
q=new A.dT(new Float64Array(3))
q.ex(s,x,0)
q=t.la(q)
x=new A.dT(new Float64Array(3))
x.ex(s,p,0)
x=t.la(x)
s=new A.dT(new Float64Array(3))
s.ex(r,p,0)
s=t.la(s)
r=new Float64Array(3)
new A.dT(r).bY(u)
u=new Float64Array(3)
new A.dT(u).bY(q)
q=new Float64Array(3)
new A.dT(q).bY(x)
x=new Float64Array(3)
new A.dT(x).bY(s)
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
x=new A.dT(new Float64Array(3))
x.ex(m,l,0)
u=new A.dT(new Float64Array(3))
u.ex(k,l,0)
s=new A.dT(new Float64Array(3))
s.ex(k,j,0)
r=new A.dT(new Float64Array(3))
r.ex(m,j,0)
q=new A.dT(new Float64Array(3))
q.bY(x)
x=new A.dT(new Float64Array(3))
x.bY(u)
u=new A.dT(new Float64Array(3))
u.bY(s)
s=new A.dT(new Float64Array(3))
s.bY(r)
i=new F.QY(q,x,u,s)
h=B.ep2(i,v)
if(h.u(0,C.G))return w
x=w.B9().a
u=x[0]
x=x[1]
g=a0.o_()
u-=h.a*g
x-=h.b*g
f=new A.d8(new Float64Array(16))
f.bY(a0)
s=new A.dT(new Float64Array(3))
s.ex(u,x,0)
f.Nl(s)
e=B.ep2(i,B.eqR(f,d.ga6c()))
if(e.u(0,C.G))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.d8(new Float64Array(16))
x.bY(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.d8(new Float64Array(16))
s.bY(a0)
r=new A.dT(new Float64Array(3))
r.ex(u,x,0)
s.Nl(r)
return s},
ajG(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.d8(new Float64Array(16))
x.bY(d)
return x}w=q.geq().a.o_()
x=q.ga6c()
v=q.ga_J()
u=q.ga6c()
t=q.ga_J()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.aF(s,t.ax,t.at)/w
x=new A.d8(new Float64Array(16))
x.bY(d)
x.kk(r,r,r,1)
return x},
bGu(d,e,f){var x,w,v,u
if(e===0){x=new A.d8(new Float64Array(16))
x.bY(d)
return x}w=this.geq().n4(f)
x=new A.d8(new Float64Array(16))
x.bY(d)
v=w.a
u=w.b
x.dG(v,u,0,1)
x.qb(-e)
x.dG(-v,-u,0,1)
return x},
a1M(d){var x
A:{x=!0
if(D.ftt===d){x=!1
break A}if(D.JM===d){this.a.toString
break A}if(D.Bn===d||d==null){this.a.toString
break A}x=null}return x},
aEq(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.JM
else return D.Bn},
bJj(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.e()
w=x.r
if(w!=null&&w.a!=null){x.aR(0)
x=v.y
x.sB(0,x.a)
x=v.r
if(x!=null)x.a.T(0,v.ga2a())
v.r=null}x=v.z
x===$&&A.e()
w=x.r
if(w!=null&&w.a!=null){x.aR(0)
x=v.z
x.sB(0,x.a)
x=v.w
if(x!=null)x.a.T(0,v.ga2g())
v.w=null}v.Q=v.ch=null
v.at=v.geq().a.o_()
v.as=v.geq().n4(d.b)
v.ax=v.ay},
bJl(d){var x,w,v,u,t,s,r=this,q=r.geq().a.o_(),p=r.x=d.c,o=r.geq().n4(p),n=r.ch
if(n===D.Bn)n=r.ch=r.aEq(d)
else if(n==null){n=r.aEq(d)
r.ch=n}if(!r.a1M(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.geq().sB(0,r.ajG(r.geq().a,n*d.d/q))
x=r.geq().n4(p)
n=r.geq()
w=r.geq().a
v=r.as
v.toString
n.sB(0,r.IT(w,x.an(0,v)))
u=r.geq().n4(p)
p=r.as
p.toString
if(!B.e9m(p).u(0,B.e9m(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.geq().sB(0,r.bGu(r.geq().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.eVP(n,o)}n=r.as
n.toString
s=o.an(0,n)
r.geq().sB(0,r.IT(r.geq().a,s))
r.as=r.geq().n4(p)
break}r.a.toString},
bJh(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.T(0,l.ga2a())
x=l.w
if(x!=null)x.a.T(0,l.ga2g())
x=l.y
x===$&&A.e()
x.sB(0,x.a)
x=l.z
x===$&&A.e()
x.sB(0,x.a)
x=l.ch
if(!l.a1M(x)){l.Q=null
return}A:{if(D.Bn===x){x=d.a.a
if(x.gdw()<50){l.Q=null
return}w=l.geq().a.B9().a
v=w[0]
w=w[1]
l.a.toString
u=A.XV(0.0000135,v,x.a,0)
l.a.toString
t=A.XV(0.0000135,w,x.b,0)
x=x.gdw()
l.a.toString
s=B.epe(x,0.0000135,10)
x=u.gA9()
r=t.gA9()
q=y.L
p=q.i("hl<bp.T>")
o=l.y
l.r=new A.b_(o,new A.hl(new A.hf(C.nb),new A.aL(new A.q(v,w),new A.q(x,r),q),p),p.i("b_<bp.T>"))
o.e=A.cI(0,0,C.k.a6(s*1000),0,0)
o.aj(0,l.ga2a())
l.y.c9(0)
break A}if(D.JM===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.geq().a.o_()
l.a.toString
m=A.XV(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.epe(w,0.0000135,0.1)
x=m.jc(0,s)
w=y.t
v=w.i("hl<bp.T>")
r=l.z
l.w=new A.b_(r,new A.hl(new A.hf(C.nb),new A.aL(n,x,w),v),v.i("b_<bp.T>"))
r.e=A.cI(0,0,C.k.a6(s*1000),0,0)
r.aj(0,l.ga2g())
l.z.c9(0)
break A}break A}},
bD3(d){var x,w,v,u,t,s,r,q=this,p=d.gem(),o=d.gbD(d)
if(y.V.b(d)){x=d.gdL(d)===C.h1
if(x)q.a.toString
if(x){q.a.toString
x=o.ak(0,d.gjd())
w=d.gjd()
v=A.K1(d.gec(d),null,w,x)
if(!q.a1M(D.Bn)){q.a.toString
return}u=q.geq().n4(p)
t=q.geq().n4(p.an(0,v))
q.geq().sB(0,q.IT(q.geq().a,t.an(0,u)))
q.a.toString
return}if(d.gjd().b===0)return
x=d.gjd()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.X.b(d))s=d.gil(d)
else return
q.a.toString
if(!q.a1M(D.JM))return
u=q.geq().n4(p)
q.geq().sB(0,q.ajG(q.geq().a,s))
r=q.geq().n4(p)
q.geq().sB(0,q.IT(q.geq().a,r.an(0,u)))
q.a.toString},
byN(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.e()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.T(0,r.ga2a())
r.r=null
q=r.y
q.sB(0,q.a)
return}q=r.geq().a.B9().a
x=q[0]
q=q[1]
w=r.geq()
v=r.geq().a
u=r.geq()
t=r.r
s=t.b
t=t.a
w.sB(0,r.IT(v,u.n4(s.a8(0,t.gB(t))).an(0,r.geq().n4(new A.q(x,q)))))},
bAo(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.e()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.T(0,s.ga2g())
s.w=null
r=s.z
r.sB(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.a8(0,r.gB(r))
r=s.geq().a.o_()
x=s.geq()
v=s.x
v===$&&A.e()
u=x.n4(v)
s.geq().sB(0,s.ajG(s.geq().a,w/r))
t=s.geq().n4(s.x)
s.geq().sB(0,s.IT(s.geq().a,t.an(0,u)))},
bBD(){this.l(new B.cri())},
a1(){var x=this,w=null
x.a7()
x.y=A.bH(w,w,w,1,w,x)
x.z=A.bH(w,w,w,1,w,x)
x.geq().aj(0,x.gaFM())},
aI(d){this.aS(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.e()
w.m()
w=x.z
w===$&&A.e()
w.m()
x.geq().T(0,x.gaFM())
x.a.toString
w=x.geq()
w.a4$=$.aA()
w.Y$=0
x.b9s()},
A(d){var x,w,v,u=this,t=null
u.a.toString
x=u.geq().a
w=u.a.w
v=new B.aSO(w,u.e,C.t,!0,x,t,t)
return A.q6(C.ii,A.ca(C.bs,v,C.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,u.gbJg(),u.gbJi(),u.gbJk(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.q(0,-0.005)),u.f,t,t,t,t,t,u.gbD2(),t)}}
B.aSO.prototype={
A(d){var x=this,w=A.qt(x.w,new A.hh(x.c,x.d),null,null,x.r,!0)
return A.ky(w,x.e,null)}}
B.akK.prototype={
P(){return"_GestureType."+this.b}}
B.asG.prototype={
aT(){this.ba()
this.c_()
this.h1()},
m(){var x=this,w=x.bX$
if(w!=null)w.T(0,x.gfU())
x.bX$=null
x.Z()}}
var z=a.updateTypes(["C(I4)","~()","M(BK)","BK(c,q)","~([C?])","aa<~>()","TK(A)","PP(A,aE)","q(BK)","ol(A,IJ,h?)","~(z0)","~(Fg)","~(tD)","~(mX)","mL(X<c,@>)","aa<O<mL>>(rc)","aa<X<c,cs<c>>>(rc)","aa<c>(c,c,c,c)","aa<~>(rc,c,c,c)"])
B.b9n.prototype={
$1(d){var x
if(y.j.b(d)){x=J.bI(d,new B.b9o(),y.N).bK(0,new B.b9p())
x=A.I(x,x.$ti.i("L.E"))}else x=B.V9(d).length===0?C.u:A.a([B.V9(d)],y.s)
return x},
$S:365}
B.b9o.prototype={
$1(d){var x,w
if(y.f.b(d)){x=J.S(d)
w=x.h(d,"texto")
x=B.V9(w==null?x.h(d,"caput"):w)}else x=B.V9(d)
return x},
$S:25}
B.b9p.prototype={
$1(d){return d.length!==0},
$S:1}
B.dZJ.prototype={
$1(d){return d.length!==0},
$S:1}
B.dZK.prototype={
$1(d){var x=d.a,w=this.a,v=w.a
if(!(x===v&&d.b===w.b))x=x===w.b&&d.b===v
else x=!0
return x},
$S:z+0}
B.dZP.prototype={
$2(d,e){var x=A.bb(d,null),w=A.bb(e,null)
if(x!=null&&w!=null)return C.m.ad(x,w)
return C.b.ad(d,e)},
$S:61}
B.dZL.prototype={
$1(d){var x=this.a
return x.k(0,d.a)&&x.k(0,d.b)},
$S:z+0}
B.dZM.prototype={
$1(d){var x=this.a
return d.a===x||d.b===x},
$S:z+0}
B.dZQ.prototype={
$2(d,e){var x=this.a.h(0,d)
if(x==null)x="Art. "+d
return new B.BK(d,x,e,d===this.b)},
$S:z+3}
B.dZT.prototype={
$1(d){var x=this.a
return 20+C.m.K(x-d,0,x)*80/2},
$S:141}
B.dZI.prototype={
$2(d,e){var x,w,v,u=this.a.$1(d.length)
for(x=this.b,w=this.c,v=0;v<d.length;++v)x.push(w.$2(d[v],new A.q(e,u+v*80)))},
$S:1513}
B.dZR.prototype={
$1(d){return new A.V(A.a([d.c,d.b],y.s),new B.dZS(),y.U).a5(0,"\n")},
$S:1514}
B.dZS.prototype={
$1(d){return d.length!==0},
$S:1}
B.dZN.prototype={
$1(d){return d.b===this.a},
$S:z+0}
B.dZO.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.dQO.prototype={
$1(d){return C.b.q(d)},
$S:7}
B.dQP.prototype={
$1(d){return d.length!==0},
$S:1}
B.dQQ.prototype={
$0(){return""},
$S:41}
B.c5D.prototype={
$0(){return A.dy(this.a)},
$S:0}
B.dda.prototype={
$0(){return this.a.f=A.bh(J.w(this.b.a,"grafo-banner-dismissed"))==="1"},
$S:0}
B.ddb.prototype={
$0(){var x=this.b
x.e=B.f4Q(this.a.a,x.a.f,this.c)
x.d=!1},
$S:0}
B.ddc.prototype={
$0(){return this.a.f=!0},
$S:0}
B.dd7.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.dd8.prototype={
$1(d){return new B.TK(this.a,null)},
$S:z+6}
B.dd9.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.dd6(x))},
$S:12}
B.dd6.prototype={
$0(){return this.a.r=null},
$S:0}
B.ddg.prototype={
$1(d){return d.c.a},
$S:z+2}
B.ddh.prototype={
$1(d){return d.c.b},
$S:z+2}
B.ddf.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=Math.max(j,a1.b),h=l.c,g=Math.max(h,a1.d),f=(i-j)/2,e=(g-h)/2,d=new B.ddi(f,e)
h=A.K(y.N,y.q)
for(j=l.d,x=j.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
h.n(0,u.a,d.$1(u))}w=l.a
h=A.a([A.cN(0,A.Cd(w.gbT2(),new A.da(A.cS(w.gQL(),new B.ddd(w,j,h),k,k),k)),k,0,0,0)],y.p)
for(j=x.length,v=0;v<x.length;x.length===j||(0,A.J)(x),++v){t=x[v]
s=t.c
r=t.d
q=r?C.o:C.y
p=new A.ao(12,12)
o=r?C.o:C.a1
n=r?2:1
m=new A.ao(12,12)
r=r?C.f:C.a5
h.push(new A.dz(s.a+f,s.b+e,k,k,k,k,new A.fK(A.aG(!1,new A.aD(m,m,m,m),!0,new A.B(Y.yn,A.d(t.b,k,k,k,k,k,new A.u(!0,r,k,k,k,k,11,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.dde(w,t),k,k,k,k,k,k,k),C.T,!1,0,q,k,k,k,new A.bl(new A.aD(p,p,p,p),new A.av(o,n,C.D,-1)),!0,C.h,C.H,k,k),k))}return new B.PP(D.b8v,new A.a9(i,g,new A.aK(C.Q,k,C.Y,C.t,h,k),k),3,0.3,k)},
$S:z+7}
B.ddi.prototype={
$1(d){var x=d.c
return new A.q(x.a+this.a+34,x.b+this.b+15)},
$S:z+8}
B.ddd.prototype={
$2(d,e){var x=null,w=this.a.gQL().x
w===$&&A.e()
return A.cB(x,x,x,new B.aVp(this.b.b,this.c,w,x),C.ay)},
$S:103}
B.dde.prototype={
$0(){return this.a.bdk(this.b)},
$S:0}
B.ck1.prototype={
$0(){A.af(this.a,!1).aK(null)
return null},
$S:0}
B.ck0.prototype={
$0(){var x=this.a
return x.l(new B.ck_(x,this.b))},
$S:0}
B.ck_.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.e_z.prototype={
$1(d){return d.d===this.a.b},
$S:270}
B.bl3.prototype={
$1(d){return C.b.aP(C.m.p(d),2,"0")},
$S:31}
B.bl4.prototype={
$1(d){return this.a.k(0,d.a)},
$S:270}
B.bl5.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
B.bl6.prototype={
$1(d){return d.length!==0},
$S:1}
B.bkZ.prototype={
$1(d){return d.a.length!==0},
$S:1516}
B.bl0.prototype={
$1(d){return A.n(d)},
$S:25}
B.dbo.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.a
$.aM.p1$.push(new B.dbi(h))
x=e.w
w=x>0?C.k.a6(e.r/x*100):0
v=e.f
u=v>0?C.k.a6(e.e/v*100):0
t=y.p
s=A.a([],t)
r=e.a
q=!r
if(q){p=this.b
o=A.hU(i,i,i,i,i,i,i,i,i,i,i,C.a5,i,i,i,i,i,i,i,i,i,i,i,i,U.tu,i)
o=A.a([A.F(A.a([D.baJ,A.ds(A.d(C.c.cK(p,new B.dbj(h))?"Desmarcar todas":"Selecionar todas",i,i,i,i,i,i,i,i,i),i,i,i,new B.dbk(h,p),i,o)],t),C.i,i,C.es,C.e,0,i),C.z],t)
for(n=A.a2(p).i("V<1>"),m=n.i("L.E"),l=0;l<5;++l){k=D.afM[l]
j=A.I(new A.V(p,new B.dbl(k),n),m)
C.c.v(o,A.a([h.bwL(k.a,j),C.z],t))}o.push(C.M)
C.c.v(s,o)}if(q){p=h.d
o=p.a===0||!h.gaxs()?i:new B.dbm(h,this.b)
p=p.a
n=p!==1?"s":""
s.push(H.dd(D.bA6,i,A.d("Iniciar ("+p+" selecionada"+n+")",i,i,i,i,i,i,i,i,i),o,A.c_(C.o,i,i,i,i,C.f,i,G.kh,i,i,new A.bl(A.r(8),C.A),i,i,i)))}else{h.a.toString
p=$.e2t()
s.push(H.dd(D.btd,i,K.ayA,p.gcds(),A.c_(C.cZ,i,i,i,i,C.f,i,G.kh,i,i,new A.bl(A.r(8),C.A),i,i,i)))}if(!h.gaxs()&&q)C.c.v(s,A.a([C.M,D.eur],t))
if(!q||e.x>0||e.z>0||e.y>0)C.c.v(s,A.a([C.aR,A.F(A.a([h.afY(C.d0,C.bx,e.x,"Gerados"),C.U,h.afY(C.dI,C.o,e.y,"J\xe1 existentes"),C.U,h.afY(C.Eo,C.cw,e.z,"Erros")],t),C.i,i,C.d,C.e,0,i)],t))
if(r){r=A.ai(C.a1,1)
q=A.r(8)
p=A.a([A.F(A.a([O.Il,C.N,A.a1(A.d(e.b,i,1,C.x,i,i,E.ho,i,i,i),1)],t),C.i,i,C.d,C.e,0,i)],t)
o=e.c
if(o.length!==0){n=y.R
o=A.a([D.e1y,A.bB(i,i,i,i,i,i,i,i,i,C.q6,o)],n)
m=e.d
if(m.length!==0)C.c.v(o,A.a([D.e0O,A.bB(i,i,i,i,i,i,i,i,i,C.UN,m)],n))
C.c.v(p,A.a([C.z,A.eO(A.bB(o,i,i,i,i,i,i,i,i,i,i),i,i,i,C.bz,i)],t))}p.push(C.z)
p.push(h.ayN("Lei atual",""+e.e+"/"+v+" ("+u+"%)",u/100))
p.push(C.z)
p.push(h.ayN("Progresso geral",""+e.r+"/"+x+" ("+w+"%)",w/100))
C.c.v(s,A.a([C.aR,A.v(i,A.x(p,C.n,i,C.d,C.e,0,C.j),C.h,i,i,new A.t(C.y,i,r,q,i,i,C.l),i,i,i,i,C.ad,i,i,i)],t))}x=e.Q.length
if(x!==0){v=A.ai(C.a1,1)
r=A.r(8)
C.c.v(s,A.a([C.aR,A.v(i,A.x(A.a([A.v(i,D.esZ,C.h,i,i,D.aLs,i,i,i,i,C.lo,i,i,1/0),new A.a9(i,256,A.jO(!0,i,h.e,new B.dbn(e),x,i,i,i,C.bc,i,i,C.B),i)],t),C.n,i,C.d,C.e,0,C.j),C.a0,i,i,new A.t(C.y,i,v,r,i,i,C.l),i,i,i,i,i,i,i,i)],t))}s.push(C.bp)
return A.bu(!0,i,s,i,i,C.ad,i,i,C.B,!1)},
$S:z+9}
B.dbi.prototype={
$1(d){var x=this.a.e,w=x.f
if(w.length!==0){w=C.c.gd9(w).Q
w.toString
x.fv(w)}},
$S:4}
B.dbk.prototype={
$0(){var x=this.a
return x.l(new B.dbh(x,this.b))},
$S:0}
B.dbh.prototype={
$0(){var x=this.b,w=new A.ab(x,new B.dbg(),A.a2(x).i("ab<1,c>")).di(0)
x=this.a.d
if(w.cK(0,x.gdZ(x)))x.a9(0)
else{x.a9(0)
x.v(0,w)}},
$S:0}
B.dbg.prototype={
$1(d){return d.a},
$S:626}
B.dbj.prototype={
$1(d){return this.a.d.k(0,d.a)},
$S:270}
B.dbl.prototype={
$1(d){return d.d===this.a.b},
$S:270}
B.dbm.prototype={
$0(){var x,w=this.a
w.a.toString
x=$.e2t()
return x.Ai(this.b,A.cw(w.d,y.N))},
$S:0}
B.dbn.prototype={
$2(d,e){var x,w=null,v=this.a.Q[e]
switch(v.c){case"success":x=C.bx
break
case"error":x=C.cw
break
case"skip":x=C.a4
break
default:x=C.a5
break}return new A.B(Ad.MX,A.eO(A.bB(A.a([A.bB(w,w,w,w,w,w,w,w,w,C.bQ,"["+v.a+"] "),A.bB(w,w,w,w,w,w,w,w,w,w,v.b)],y.R),w,w,w,w,w,w,w,w,w,w),w,w,w,A.ae(w,w,x,w,w,w,w,w,"monospace",w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w),w)},
$S:85}
B.dbd.prototype={
$1(d){return d.a},
$S:626}
B.dbe.prototype={
$0(){var x=this.a
return x.l(new B.dbc(x,this.b,this.c))},
$S:0}
B.dbc.prototype={
$0(){var x=this.c,w=this.a.d
if(this.b)w.kd(x)
else w.v(0,x)},
$S:0}
B.dbf.prototype={
$0(){var x=this.a
return x.l(new B.dbb(x,this.b,this.c))},
$S:0}
B.dbb.prototype={
$0(){var x=this.a.d,w=this.b,v=this.c
if(x.k(0,w[v].a))x.I(0,w[v].a)
else x.E(0,w[v].a)},
$S:0}
B.cri.prototype={
$0(){},
$S:0};(function aliases(){var x=B.atE.prototype
x.baI=x.m
x=B.asG.prototype
x.b9s=x.m})();(function installTearOffs(){var x=a._static_1,w=a.installStaticTearOff,v=a.installInstanceTearOff,u=a._instance_0u,t=a._instance_1u
x(B,"eau","eBG",14)
x(B,"f36","bkY",15)
x(B,"f37","bl_",16)
w(B,"f38",4,null,["$4"],["bl1"],17,0)
w(B,"f39",4,null,["$4"],["bl2"],18,0)
var s
v(s=B.apG.prototype,"gbT2",0,0,null,["$1","$0"],["aN4","aN3"],4,0,0)
u(s,"gbtW","Qm",5)
u(B.aA9.prototype,"gcds","i1",1)
t(s=B.alc.prototype,"gbJi","bJj",10)
t(s,"gbJk","bJl",11)
t(s,"gbJg","bJh",12)
t(s,"gbD2","bD3",13)
u(s,"ga2a","byN",1)
u(s,"ga2g","bAo",1)
u(s,"gaFM","bBD",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.T,[B.mL,B.rc,B.BK,B.I4,B.hM,B.a7X,B.aza,B.bpW,B.abh,B.IJ,B.aA9])
w(A.bA,[B.b9n,B.b9o,B.b9p,B.dZJ,B.dZK,B.dZL,B.dZM,B.dZT,B.dZR,B.dZS,B.dZN,B.dZO,B.dQO,B.dQP,B.dd8,B.ddg,B.ddh,B.ddi,B.e_z,B.bl3,B.bl4,B.bl5,B.bl6,B.bkZ,B.bl0,B.dbo,B.dbi,B.dbg,B.dbj,B.dbl,B.dbd])
w(A.co,[B.dZP,B.dZQ,B.dZI,B.ddf,B.ddd,B.dbn])
w(A.c7,[B.dQQ,B.c5D,B.dda,B.ddb,B.ddc,B.dd7,B.dd9,B.dd6,B.dde,B.ck1,B.ck0,B.ck_,B.dbk,B.dbh,B.dbm,B.dbe,B.dbc,B.dbf,B.dbb,B.cri])
w(A.R,[B.ail,B.arg,B.aSO])
w(A.Q,[B.Ls,B.TK,B.Lo,B.PP])
w(A.Z,[B.atE,B.aRr,B.b0A,B.asG])
v(B.apG,B.atE)
v(B.aVp,A.bw)
v(B.alc,B.asG)
v(B.akK,A.eQ)
x(B.atE,A.es)
x(B.asG,A.iK)})()
A.bm(b.typeUniverse,JSON.parse('{"TK":{"Q":[],"h":[]},"ail":{"R":[],"h":[]},"Ls":{"Q":[],"h":[]},"apG":{"Z":["Ls"]},"aVp":{"bw":[],"aO":[]},"aRr":{"Z":["TK"]},"arg":{"R":[],"h":[]},"Lo":{"Q":[],"h":[]},"b0A":{"Z":["Lo"]},"PP":{"Q":[],"h":[]},"alc":{"Z":["PP"]},"aSO":{"R":[],"h":[]}}'))
var y=(function rtii(){var x=A.G
return{J:x("mL"),A:x("aza"),S:x("o<I4>"),d:x("o<mL>"),T:x("o<a7X>"),R:x("o<fQ>"),a:x("o<rc>"),n:x("o<BK>"),v:x("o<dG>"),s:x("o<c>"),o:x("o<bo>"),p:x("o<h>"),z:x("cg<Z<Q>>"),C:x("O<mL>"),j:x("O<@>"),K:x("abh"),P:x("X<c,@>"),f:x("X<@,@>"),g:x("X<c,cs<c>>"),e:x("ab<c,c>"),w:x("dc"),q:x("q"),X:x("BX"),V:x("v7"),F:x("oo"),x:x("ax"),Q:x("cs<c>"),N:x("c"),L:x("aL<q>"),t:x("aL<M>"),m:x("fe<IJ>"),O:x("V<I4>"),U:x("V<c>"),B:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aW6=new A.E(0.30196078431372547,0.1411764705882353,0.1411764705882353,0.1411764705882353,C.p)
D.aLs=new A.t(D.aW6,null,A3.KE,null,null,null,C.l)
D.aVJ=new A.E(0.5019607843137255,0.2,0.2,0.2,C.p)
D.b43=new A.ip(1,null,null,null,D.aVJ,null)
D.b7O=new A.P(20,0,20,24)
D.b7Y=new A.P(20,12,20,0)
D.b8v=new A.P(240,240,240,240)
D.adg=x([],A.G("o<abh>"))
D.ba0=new B.IJ(!1,"","","",0,0,0,0,0,0,0,D.adg)
D.ejZ=new A.H("Selecione as leis",null,E.ho,null,null,null,C.x,null,1,null,null)
D.baJ=new A.aQ(1,C.P,D.ejZ,null)
D.btd=new A.a7(S.a3t,16,null,null,null,null)
D.bvh=new A.a7(X.ik,20,C.o,null,null,null)
D.bqs=new A.ah(58240,"MaterialIcons",!1)
D.bwH=new A.a7(D.bqs,40,Ab.a_4,null,null,null)
D.bA6=new A.a7(C.ds,16,null,null,null,null)
D.ccq=x(["explicacao","exemplo","termos","sugerir_perguntas"],y.s)
D.b1b=new B.hM("1","2","A lei anterior do art. 1\xba encontra no art. 2\xba a regra da lei penal no tempo e da lei posterior mais ben\xe9fica.")
D.b11=new B.hM("1","3","A lei excepcional ou tempor\xe1ria \xe9 a exce\xe7\xe3o que continua valendo para o fato praticado durante a vig\xeancia dela.")
D.b0O=new B.hM("1","12","A legalidade do art. 1\xba tamb\xe9m vale para a lei especial, que recebe as regras gerais do C\xf3digo.")
D.b12=new B.hM("1","14","S\xf3 h\xe1 crime consumado ou tentado quando os elementos da defini\xe7\xe3o legal anterior se re\xfanem.")
D.b0V=new B.hM("2","3","Os dois tratam da lei no tempo: o art. 2\xba beneficia com a lei nova melhor e o art. 3\xba preserva a lei tempor\xe1ria.")
D.b0X=new B.hM("2","4","Para saber qual lei vale no tempo, o art. 4\xba fixa o momento do crime na a\xe7\xe3o ou omiss\xe3o.")
D.b0Y=new B.hM("3","4","O fato precisa ter sido praticado durante a vig\xeancia da lei tempor\xe1ria, e o art. 4\xba diz quando o crime se considera praticado.")
D.b1i=new B.hM("4","6","Tempo e lugar do crime andam juntos: o art. 4\xba fixa o quando e o art. 6\xba fixa o onde.")
D.b16=new B.hM("4","13","O resultado pode vir depois da a\xe7\xe3o, e o art. 13 decide se esse resultado \xe9 imput\xe1vel a quem agiu.")
D.b0T=new B.hM("4","14","O momento da a\xe7\xe3o importa para separar execu\xe7\xe3o, tentativa e consuma\xe7\xe3o.")
D.b13=new B.hM("5","6","A territorialidade do art. 5\xba depende do lugar do crime definido no art. 6\xba.")
D.b1a=new B.hM("5","7","O art. 5\xba \xe9 a regra do territ\xf3rio e o art. 7\xba lista quando a lei brasileira alcan\xe7a crime no estrangeiro.")
D.b1d=new B.hM("5","8","Quando a lei brasileira alcan\xe7a fato com pena j\xe1 cumprida fora, o art. 8\xba manda atenuar ou computar.")
D.b17=new B.hM("5","9","A senten\xe7a estrangeira pode produzir efeitos no Brasil quando a lei brasileira tamb\xe9m alcan\xe7a o caso.")
D.b0S=new B.hM("6","7","Se o lugar do crime \xe9 o estrangeiro, quem decide o alcance da lei brasileira \xe9 o art. 7\xba.")
D.b0W=new B.hM("7","8","Crime no estrangeiro alcan\xe7ado pelo art. 7\xba pode j\xe1 ter pena cumprida l\xe1 fora, tratada no art. 8\xba.")
D.b1_=new B.hM("7","9","Extraterritorialidade e senten\xe7a estrangeira tratam do mesmo fato julgado ou pun\xedvel fora do Brasil.")
D.b15=new B.hM("8","9","Pena cumprida e senten\xe7a estrangeira s\xe3o os dois efeitos do julgamento fora do Brasil dentro do pa\xeds.")
D.b14=new B.hM("10","11","Prazo e fra\xe7\xe3o de pena s\xe3o contas do tempo: o art. 10 conta o prazo e o art. 11 despreza a fra\xe7\xe3o.")
D.b1j=new B.hM("10","16","O arrependimento posterior tem prazo at\xe9 o recebimento da den\xfancia ou da queixa, contado pela regra do art. 10.")
D.b1k=new B.hM("11","14","A redu\xe7\xe3o da tentativa gera fra\xe7\xe3o de pena, e o art. 11 diz quais fra\xe7\xf5es n\xe3o entram na conta.")
D.b10=new B.hM("11","16","A redu\xe7\xe3o do arrependimento posterior tamb\xe9m passa pela regra das fra\xe7\xf5es n\xe3o comput\xe1veis.")
D.b0Z=new B.hM("12","18","As regras gerais do C\xf3digo, como dolo e culpa do art. 18, valem para a lei especial sem disposi\xe7\xe3o diversa.")
D.b1l=new B.hM("13","14","Sem rela\xe7\xe3o de causalidade com o resultado, n\xe3o se fecha o crime consumado do art. 14.")
D.b1h=new B.hM("13","15","Impedir o resultado no arrependimento eficaz corta a imputa\xe7\xe3o que o art. 13 ligaria ao agente.")
D.b1c=new B.hM("13","18","Causa do resultado e dolo ou culpa decidem juntos se o resultado \xe9 imput\xe1vel.")
D.b1e=new B.hM("13","19","Resultado que agrava a pena s\xf3 \xe9 imputado a quem o causou ao menos culposamente.")
D.b0R=new B.hM("14","15","Desistir na execu\xe7\xe3o ou impedir o resultado separa a tentativa pun\xedvel dos atos j\xe1 praticados.")
D.b1m=new B.hM("14","17","A tentativa do art. 14 n\xe3o se pune quando o crime imposs\xedvel do art. 17 aparece.")
D.b1g=new B.hM("14","18","Consuma\xe7\xe3o e tentativa dependem do dolo ou da culpa com que o agente atuou.")
D.b0Q=new B.hM("15","16","Desist\xeancia e arrependimento eficaz v\xeam antes do resultado, arrependimento posterior vem depois dele.")
D.b0P=new B.hM("16","20","Reparar o dano reduz a pena, mas erro sobre elemento do tipo pode excluir o dolo antes disso.")
D.b19=new B.hM("17","20","Meio ineficaz, objeto impr\xf3prio e erro sobre elemento do tipo s\xe3o caminhos diferentes para n\xe3o punir como crime consumado.")
D.b18=new B.hM("18","19","O resultado agravante exige ao menos culpa, ligando dolo e culpa do art. 18 \xe0 agrava\xe7\xe3o do art. 19.")
D.b0U=new B.hM("18","20","Erro sobre elemento do tipo exclui o dolo e pode deixar s\xf3 a culpa, se prevista em lei.")
D.b1f=new B.hM("19","20","Agrava\xe7\xe3o pelo resultado e erro sobre o tipo decidem at\xe9 onde a culpa do agente alcan\xe7a.")
D.cpO=x([D.b1b,D.b11,D.b0O,D.b12,D.b0V,D.b0X,D.b0Y,D.b1i,D.b16,D.b0T,D.b13,D.b1a,D.b1d,D.b17,D.b0S,D.b0W,D.b1_,D.b15,D.b14,D.b1j,D.b1k,D.b10,D.b0Z,D.b1l,D.b1h,D.b1c,D.b1e,D.b0R,D.b1m,D.b1g,D.b0Q,D.b0P,D.b19,D.b18,D.b0U,D.b1f],A.G("o<hM>"))
D.e0I=new A.bo("Este mapa mostra como os artigos desta lei ",null,null,C.a3,null,null,null,null,null,null,null)
D.e0A=new A.bo("se citam entre si",null,null,C.a3,null,null,null,null,null,null,C.bj)
D.e1F=new A.bo(". Cada ponto \xe9 um artigo e as setas mostram refer\xeancias cruzadas. Toque em qualquer artigo para ver os detalhes da conex\xe3o.",null,null,C.a3,null,null,null,null,null,null,null)
D.ctt=x([D.e0I,D.e0A,D.e1F],y.R)
D.fxb=new B.arg("Este artigo n\xe3o cita outros dispositivos.",null)
D.cxY=x([D.fxb],y.p)
D.QK=x([],y.d)
D.fxc=new B.arg("Nenhum artigo cita este dispositivo.",null)
D.cE_=x([D.fxc],y.p)
D.dHe=new A.W("Constitui\xe7\xe3o","constituicao")
D.dD6=new A.W("C\xf3digos","codigo")
D.dCY=new A.W("Estatutos","estatuto")
D.dI6=new A.W("Leis Especiais","lei-especial")
D.dDh=new A.W("Previdenci\xe1rio","previdenciario")
D.afM=x([D.dHe,D.dD6,D.dCY,D.dI6,D.dDh],A.G("o<+(c,c)>"))
D.dhc={"1":0,"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"8":7,"9":8,"10":9,"11":10,"12":11,"13":12,"14":13,"15":14,"16":15,"17":16,"18":17,"19":18,"20":19}
D.GV=new A.a4(D.dhc,["Anterioridade da Lei","Lei penal no tempo","Lei excepcional ou tempor\xe1ria","Tempo do crime","Territorialidade","Lugar do crime","Extraterritorialidade","Pena cumprida no estrangeiro","Efic\xe1cia de senten\xe7a estrangeira","Contagem de prazo","Fra\xe7\xf5es n\xe3o comput\xe1veis da pena","Legisla\xe7\xe3o especial","Rela\xe7\xe3o de causalidade","Crime consumado e tentado","Desist\xeancia volunt\xe1ria e arrependimento eficaz","Arrependimento posterior","Crime imposs\xedvel","Crime doloso e culposo","Agrava\xe7\xe3o pelo resultado","Erro sobre elementos do tipo"],A.G("a4<c,c>"))
D.dX8=new A.a9(24,24,K.a4J,null)
D.dXg=new A.a9(32,32,Q.Pv,null)
D.e0C=new A.bo(" \xe0 direita. Toque em um artigo ligado para ver o motivo da conex\xe3o.",null,null,C.a3,null,null,null,null,null,null,null)
D.e0M=new A.bo(" faz refer\xeancia direta ao ",null,null,C.a3,null,null,null,null,null,null,null)
D.e0O=new A.bo(", ",null,null,C.a3,null,null,null,null,null,null,null)
D.e12=new A.bo(" \xe0 esquerda e ",null,null,C.a3,null,null,null,null,null,null,null)
D.e19=new A.bo("quem cita ele",null,null,C.a3,null,null,null,null,null,null,C.bj)
D.awg=new A.bo("O ",null,null,C.a3,null,null,null,null,null,null,null)
D.e1f=new A.bo("quem ele cita",null,null,C.a3,null,null,null,null,null,null,C.bj)
D.e1o=new A.bo(" menciona o ",null,null,C.a3,null,null,null,null,null,null,null)
D.e1y=new A.bo("Artigo: ",null,null,C.a3,null,null,null,null,null,null,null)
D.e32=new A.u(!0,C.o,null,null,null,null,16,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aZK=new A.E(0.7019607843137254,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.e3I=new A.u(!0,D.aZK,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_M=new A.E(0.6,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.e4w=new A.u(!0,D.a_M,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5m=new A.u(!0,C.a4,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aUQ=new A.E(0.6,0.9921568627450981,0.8784313725490196,0.2784313725490196,C.p)
D.e5I=new A.u(!0,C.a5,D.aUQ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.a_r=new A.E(0.8,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.e6J=new A.u(!0,D.a_r,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ea1=new A.u(!0,D.a_M,null,null,null,null,12,null,C.bG,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3Y=new A.u(!0,D.a_r,null,null,null,null,14,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eh_=new A.H("Nenhuma conex\xe3o encontrada",null,D.e3Y,null,null,null,null,null,null,null,null)
D.ej9=new A.H("Trecho da men\xe7\xe3o:",null,A0.q8,null,null,null,null,null,null,null,null)
D.epd=new A.H("\ud83d\udca1 O que isso significa?",null,A8.IX,null,null,null,null,null,null,null,null)
D.esZ=new A.H("Log de atividade",null,R.ayk,null,null,null,null,null,null,null,null)
D.eur=new A.H("Gera\xe7\xe3o restrita a conta administrativa, igual ao acesso pelas Fun\xe7\xf5es do admin em Estudos Jur\xeddicos.",null,C.bz,null,null,null,null,null,null,null,null)
D.fqC=new B.ail("Gerar Explica\xe7\xf5es (IA)","IA gera explica\xe7\xf5es artigo por artigo",null,null)
D.Bn=new B.akK(0,"pan")
D.JM=new B.akK(1,"scale")
D.ftt=new B.akK(2,"rotate")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"fi7","ezE",()=>A.U("art(?:igo)?\\.?\\s*(\\d+[\\.\\d]*(?:-[A-Z])?(?:\xba|\xb0)?)",!1,!1,!1,!1))
x($,"fbm","e2t",()=>{var w=A.GG(D.ba0)
return new B.aA9(B.f36(),B.f37(),B.f38(),B.f39(),w)})})()};
(a=>{a["jyteC13LDeHMmn9Q04CNyRv8dig="]=a.current})($__dart_deferred_initializers__);