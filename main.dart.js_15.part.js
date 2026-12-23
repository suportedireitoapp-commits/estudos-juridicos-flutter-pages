((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
P3(d){var x=d==null?null:C.b.u(J.a0(d))
return x==null?"":x},
dL9(d,e,f,g,h){return new B.l6(f,d,h,g,e)},
dLb(d){return B.dLa(d)},
dLa(d){var x,w,v=new B.aT7(),u=J.O(d),t=u.h(d,"numero")
if(t==null)t=u.h(d,"artigo")
t=B.P3(t==null?u.h(d,"numero_artigo"):t)
x=B.P3(u.h(d,"caput"))
w=u.h(d,"texto")
return new B.l6(t,x,B.P3(w==null?u.h(d,"conteudo"):w),v.$1(u.h(d,"paragrafos")),v.$1(u.h(d,"incisos")))},
dQw(d,e,f,g,h,i){return new B.oZ(e,f,g,i,h,d)},
dDv(d){var x=C.b.cF(d,A.P("^art\\.?\\s*",!1,!1,!1,!1),""),w=A.P("[\xba\xb0]",!0,!1,!1,!1)
return C.b.u(A.a6(x,w,""))},
e6R(d){var x,w,v,u,t,s,r=A.a([],y.s)
for(x=$.dJb().iS(0,d),x=new A.nr(x.a,x.b,x.c),w=y.F;x.t();){v=x.d
u=(v==null?w.a(v):v).b[1]
u.toString
t=A.P("[\xba\xb0]",!0,!1,!1,!1)
u=A.a6(u,t,"")
t=A.P("\\.+$$",!0,!1,!1,!1)
s=A.a6(u,t,"")
if(!C.c.k(r,s))r.push(s)}return r},
dEw(d,e){var x,w,v,u,t,s=A.P("art(?:igo)?\\.?\\s*"+A.Pk(e)+"[\xba\xb0]?",!1,!1,!1,!1).bJ(d)
if(s==null)return""
x=Math.max(0,s.b.index-60)
w=d.length
v=Math.min(w,s.gcJ(0)+60)
u=C.b.Y(d,x,v)
t=x>0?"\u2026":""
w=v<w?"\u2026":""
return t+u+w},
e9F(b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5="^art\\.?\\s*",b6=y.N,b7=A.C(b6,y.J),b8=A.C(b6,b6)
if(c1)for(x=D.Dz.gbO(D.Dz),x=x.gP(x);x.t();){w=x.gC(x)
v=w.a
u=A.eK(v,b4,b4)<=9?"\xba":""
w=w.b
b7.m(0,v,new B.l6("Art. "+v+u,w,w,C.t,C.t))
b8.m(0,v,b7.h(0,v).a)}for(x=J.ag(b9);x.t();){w=x.gC(x)
v=w.a
u=A.P(b5,!1,!1,!1,!1)
u=A.fI(v,u,"",0)
t=A.P("[\xba\xb0]",!0,!1,!1,!1)
s=C.b.u(A.a6(u,t,""))
if(s.length!==0){u=A.P("^\\d",!0,!1,!1,!1)
u=!u.b.test(s)}else u=!0
if(u)continue
r=b7.h(0,s)
if(r==null||w.c.length>r.c.length)b7.m(0,s,w)
b8.m(0,s,C.b.R(v,"Art")?v:"Art. "+s)}q=c0==null?b4:B.dDv(c0)
p=A.a([],y.S)
o=A.ax(b6)
for(x=new A.eI(b7,b7.r,b7.e),w=y.s,v=y.U;x.t();){u=x.d
t=u.a
n=A.P(b5,!1,!1,!1,!1)
t=A.fI(t,n,"",0)
n=A.P("[\xba\xb0]",!0,!1,!1,!1)
m=C.b.u(A.a6(t,n,""))
for(u=B.e6R(new A.T(A.a([u.c,u.b],w),new B.dcm(),v).a4(0,"\n")),t=u.length,l=0;l<u.length;u.length===t||(0,A.I)(u),++l){k=u[l]
if(k!==m&&b7.U(0,k)){p.push(new B.DO(m,k,""))
o.v(0,A.a([m,k],w))}}}if(c1)for(l=0;l<36;++l){j=D.bP0[l]
if(!C.c.aX(p,new B.dcn(j)))p.push(new B.DO(j.a,j.b,j.c))
o.v(0,A.a([j.a,j.b],w))}i=A.ax(b6)
x=q==null
v=!x
if(v){i.E(0,q)
for(u=p.length,l=0;l<p.length;p.length===u||(0,A.I)(p),++l){h=p[l]
t=h.a
if(t===q)i.E(0,h.b)
if(h.b===q)i.E(0,t)}}else if(c1)i.v(0,D.Dz.gbS(D.Dz))
else i.v(0,o)
g=new B.dcs()
u=i.$ti.i("T<1>")
f=A.B(new A.T(i,b7.gjg(b7),u),u.i("D.E"))
C.c.bG(f,g)
u=y.O
t=u.i("D.E")
if(x)e=A.B(new A.T(p,new B.dco(i),u),t)
else e=A.B(new A.T(p,new B.dcp(q),u),t)
d=new B.dct(b8,q)
a0=A.a([],y.n)
if(v&&b7.U(0,q)){x=A.ax(b6)
for(v=e.length,l=0;u=e.length,l<u;e.length===v||(0,A.I)(e),++l){h=e[l]
if(h.b===q)x.E(0,h.a)}v=A.ax(b6)
for(l=0;l<e.length;e.length===u||(0,A.I)(e),++l){h=e[l]
if(h.a===q)v.E(0,h.b)}u=x.n5(0,v)
a1=A.B(u,A.G(u).c)
C.c.bG(a1,g)
u=x.dg(v)
a2=A.B(u,A.G(u).c)
C.c.bG(a2,g)
x=v.dg(x)
a3=A.B(x,A.G(x).c)
C.c.bG(a3,g)
x=A.a([q],w)
C.c.v(x,a1)
w=new B.dcl(new B.dcw(Math.max(a2.length,Math.max(x.length,a3.length))),a0,d)
w.$2(a2,12)
w.$2(x,142)
w.$2(a3,272)}else{a4=Math.max(1,Math.min(3,C.l.h5(Math.sqrt(f.length))))
for(a5=0;a5<f.length;++a5)a0.push(d.$2(f[a5],new A.t(C.m.a_(a5,a4)*160+20,C.m.kO(a5,a4)*80+20)))}a6=new B.dcu()
a7=A.C(b6,y.A)
for(b6=f.length,x=y.T,l=0;l<f.length;f.length===b6||(0,A.I)(f),++l){a8=f[l]
w=b7.h(0,a8)
w.toString
v=b8.h(0,a8)
if(v==null)v="Art. "+a8
u=A.a([],x)
for(t=C.c.gP(e),n=new A.jn(t,new B.dcq(a8));n.t();){a9=t.gC(0)
b0=a9.a
b1=b8.h(0,b0)
if(b1==null)b1="Art. "+b0
b2=b7.h(0,b0)
if((b2==null?b4:b2.b.length!==0)===!0)b2=b7.h(0,b0).b
else{b2=b7.h(0,b0)
b2=b2==null?b4:b2.c
b2=B.dAB(b2==null?"":b2)}a9=a9.c
if(!(a9.length!==0)){a9=b7.h(0,b0)
a9.toString
a9=B.dEw(a6.$1(a9),a8)}u.push(new B.a0l(b0,b1,b2,a9))}t=A.a([],x)
for(n=C.c.gP(e),a9=new A.jn(n,new B.dcr(a8));a9.t();){b0=n.gC(0)
b1=b0.b
b2=b8.h(0,b1)
if(b2==null)b2="Art. "+b1
b3=b7.h(0,b1)
if((b3==null?b4:b3.b.length!==0)===!0)b3=b7.h(0,b1).b
else{b3=b7.h(0,b1)
b3=b3==null?b4:b3.c
b3=B.dAB(b3==null?"":b3)}b0=b0.c
t.push(new B.a0l(b1,b2,b3,b0.length!==0?b0:B.dEw(a6.$1(w),b1)))}a7.m(0,a8,new B.anB(a8,v,u,t))}return new B.b7h(a0,e,a7)},
dAB(d){return new A.a1(A.a(d.split("\n"),y.s),new B.d5d(),y.e).f3(0,new B.d5e(),new B.d5f())},
aQq(d){return B.e58(d)},
e58(d){var x=0,w=A.k(y.C),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aQq=A.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=D.MB
x=1
break}m=$.ba().b
m===$&&A.c()
s=m
u=4
r=A.a([],y.d)
q=0,m=y.P
case 7:if(!(q<2000)){x=9
break}x=10
return A.b(s.a2(d).aQ(0,"numero,caput,texto,paragrafos,incisos").vP(q,q+999).aV(0,C.hB),$async$aQq)
case 10:p=f
o=J.dl(p,m)
l=o
J.ej(r,new A.a1(l,B.dmF(),A.ez(l).i("a1<aL.E,l6>")))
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
return A.b(s.a2(d).aQ(0,"*").bX(500).aV(0,C.hB),$async$aQq)
case 11:p=f
n=p
m=J.dl(n,y.P)
l=A.G(m).i("a1<aL.E,l6>")
m=A.B(new A.a1(m,B.dmF(),l),l.i("ao.E"))
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$aQq,w)},
dVF(d,e,f,g,h){return new B.Gx(f,h,g,d,e,null)},
dDB(d){var x,w,v=A.a([],y.a)
for(x=A.R(d).i("T<1>"),w=0;w<5;++w)C.c.v(v,new A.T(d,new B.dd6(D.a9m[w]),x))
return v},
dOQ(d){var x,w
if(d instanceof A.rn){x=d.b
if(y.f.b(x)&&J.w(x,"error")!=null)return A.l(J.w(x,"error"))
w=d.c
return w==null?"Erro "+d.a:w}if(d instanceof A.BL)return d.a
return C.b.cF(A.l(d),"Bad state: ","")},
b2P(d){return B.dOM(d)},
dOM(d){var x=0,w=A.k(y.C),v,u,t,s,r,q,p,o
var $async$b2P=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:p=$.ba().b
p===$&&A.c()
u=A.a([],y.d)
t=d.e,s=y.P,r=0
case 3:if(!(r<2000)){x=5
break}o=J
x=6
return A.b(p.a2(t).aQ(0,"numero,caput,texto,incisos,paragrafos").vP(r,r+999).aV(0,C.hB),$async$b2P)
case 6:q=o.dl(f,s)
C.c.v(u,new A.a1(q,B.dmF(),A.G(q).i("a1<aL.E,l6>")).bC(0,new B.b2Q()))
if(q.gD(q)<1000){x=5
break}case 4:r+=1000
x=3
break
case 5:v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b2P,w)},
b2R(d){return B.dON(d)},
dON(d){var x=0,w=A.k(y.h),v,u,t,s,r,q,p,o,n,m,l,k
var $async$b2R=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:n=$.ba().b
n===$&&A.c()
u=y.N
t=y.B
s=A.C(u,y.Q)
m=r=y.j
l=J
k=r
x=3
return A.b(n.nb("contar_cache_por_lei",A.W(["p_tabela",d.e],u,t),t).aV(0,C.hB),$async$b2R)
case 3:m,t=l.dl(k.a(f),y.P),n=A.G(t),t=new A.aX(t,t.gD(t),n.i("aX<aL.E>")),n=n.i("aL.E")
case 4:if(!t.t()){x=5
break}q=t.d
if(q==null)q=n.a(q)
p=J.O(q)
o=p.h(q,"modos_cached")
q=p.h(q,"artigo_numero")
q=q==null?null:C.b.u(J.a0(q))
if(q==null)q=""
s.m(0,q,r.b(o)?J.br(o,new B.b2S(),u).ds(0):A.ax(u))
x=4
break
case 5:v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b2R,w)},
b2T(d,e,f,g){return B.dOO(d,e,f,g)},
dOO(d,e,f,g){var x=0,w=A.k(y.N),v,u,t,s,r,q
var $async$b2T=A.f(function(h,i){if(h===1)return A.h(i,w)
for(;;)switch(x){case 0:q=$.ba().b
q===$&&A.c()
u=q.gaN().e.a
if(u==null)throw A.r(A.aK("Entre na sua conta para gerar explica\xe7\xf5es."))
q=q.ax
q===$&&A.c()
t=y.N
s=A.W(["Authorization","Bearer "+u.c],t,t)
x=3
return A.b(q.kw("assistente-juridica",A.W(["mode",d,"artigoTexto",e,"artigoNumero",f,"leiNome",g],t,t),s).aV(0,C.Jd),$async$b2T)
case 3:r=i.a
if(y.f.b(r)){q=J.O(r)
if(q.h(r,"error")!=null)throw A.r(A.aK(A.l(q.h(r,"error"))))
v=B.P3(q.h(r,"reply"))
x=1
break}v=""
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b2T,w)},
b2U(d,e,f,g){return B.dOP(d,e,f,g)},
dOP(d,e,f,g){var x=0,w=A.k(y.H),v,u
var $async$b2U=A.f(function(h,i){if(h===1)return A.h(i,w)
for(;;)switch(x){case 0:u=$.ba().b
u===$&&A.c()
v=y.N
x=2
return A.b(u.a2("artigo_ai_cache").er(0,A.W(["tabela_codigo",d.e,"numero_artigo",e,"tipo",f,"conteudo",g],v,v)).aV(0,C.hB),$async$b2U)
case 2:return A.i(null,w)}})
return A.j($async$b2U,w)},
dVE(d){return new B.Gw(d,null)},
l6:function l6(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aT7:function aT7(){},
aT8:function aT8(){},
aT9:function aT9(){},
oZ:function oZ(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
yf:function yf(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
DO:function DO(d,e,f){this.a=d
this.b=e
this.c=f},
fK:function fK(d,e,f){this.a=d
this.b=e
this.c=f},
a0l:function a0l(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
anB:function anB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b7h:function b7h(d,e,f){this.a=d
this.b=e
this.c=f},
dcm:function dcm(){},
dcn:function dcn(d){this.a=d},
dcs:function dcs(){},
dco:function dco(d){this.a=d},
dcp:function dcp(d){this.a=d},
dct:function dct(d,e){this.a=d
this.b=e},
dcw:function dcw(d){this.a=d},
dcl:function dcl(d,e,f){this.a=d
this.b=e
this.c=f},
dcu:function dcu(){},
dcv:function dcv(){},
dcq:function dcq(d){this.a=d},
dcr:function dcr(d){this.a=d},
d5d:function d5d(){},
d5e:function d5e(){},
d5f:function d5f(){},
a9p:function a9p(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bIL:function bIL(d){this.a=d},
Gx:function Gx(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ag0:function ag0(d,e){var _=this
_.d=!0
_.e=null
_.f=!1
_.r=null
_.w=$
_.x=!0
_.ci$=d
_.aA$=e
_.c=_.a=null},
cBE:function cBE(d,e){this.a=d
this.b=e},
cBF:function cBF(d,e,f){this.a=d
this.b=e
this.c=f},
cBG:function cBG(d){this.a=d},
cBB:function cBB(d,e){this.a=d
this.b=e},
cBC:function cBC(d){this.a=d},
cBD:function cBD(d){this.a=d},
cBA:function cBA(d){this.a=d},
cBK:function cBK(){},
cBL:function cBL(){},
cBJ:function cBJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cBM:function cBM(d,e){this.a=d
this.b=e},
cBH:function cBH(d,e,f){this.a=d
this.b=e
this.c=f},
cBI:function cBI(d,e){this.a=d
this.b=e},
aGi:function aGi(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
NT:function NT(d,e){this.c=d
this.a=e},
aDa:function aDa(){this.d="citado-por"
this.c=this.a=null},
bVy:function bVy(d){this.a=d},
bVx:function bVx(d,e){this.a=d
this.b=e},
bVw:function bVw(d,e){this.a=d
this.b=e},
ahm:function ahm(d,e){this.c=d
this.a=e},
dd6:function dd6(d){this.a=d},
a35:function a35(d,e,f){this.a=d
this.b=e
this.c=f},
Em:function Em(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aon:function aon(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=!1},
b2V:function b2V(){},
b2W:function b2W(d){this.a=d},
b2X:function b2X(d){this.a=d},
b2Y:function b2Y(){},
b2Q:function b2Q(){},
b2S:function b2S(){},
Gw:function Gw(d,e){this.c=d
this.a=e},
aLx:function aLx(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
cA5:function cA5(d,e){this.a=d
this.b=e},
cA_:function cA_(d){this.a=d},
cA1:function cA1(d,e){this.a=d
this.b=e},
czZ:function czZ(d,e){this.a=d
this.b=e},
czY:function czY(){},
cA0:function cA0(d){this.a=d},
cA2:function cA2(d){this.a=d},
cA3:function cA3(d,e){this.a=d
this.b=e},
cA4:function cA4(d){this.a=d},
czV:function czV(){},
czW:function czW(d,e,f){this.a=d
this.b=e
this.c=f},
czU:function czU(d,e,f){this.a=d
this.b=e
this.c=f},
czX:function czX(d,e,f){this.a=d
this.b=e
this.c=f},
czT:function czT(d,e,f){this.a=d
this.b=e
this.c=f},
aiU:function aiU(){},
b9k(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.ah(0,e)
w=f.ah(0,e)
return e.ae(0,w.on(A.at(x.t0(w)/t,0,1)))},
dQa(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.ah(0,q),o=e.b,n=o.ah(0,q),m=e.d,l=m.ah(0,q),k=p.t0(n),j=n.t0(n),i=p.t0(l),h=l.t0(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.b9k(d,q,o),B.b9k(d,o,x),B.b9k(d,x,m),B.b9k(d,m,q)]
v=A.dJ()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.b7()},
dzQ(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dBc(d,e){var x,w,v,u,t,s,r=new A.cC(new Float64Array(16))
r.bI(d)
r.km(r)
x=e.a
w=e.b
v=new A.db(new Float64Array(3))
v.e3(x,w,0)
v=r.kH(v)
u=e.c
t=new A.db(new Float64Array(3))
t.e3(u,w,0)
t=r.kH(t)
w=e.d
s=new A.db(new Float64Array(3))
s.e3(u,w,0)
s=r.kH(s)
u=new A.db(new Float64Array(3))
u.e3(x,w,0)
u=r.kH(u)
x=new A.db(new Float64Array(3))
x.bI(v)
w=new A.db(new Float64Array(3))
w.bI(t)
v=new A.db(new Float64Array(3))
v.bI(s)
t=new A.db(new Float64Array(3))
t.bI(u)
return new A.Lh(x,w,v,t)},
dzE(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.I,w=0;w<4;++w){v=r[w]
u=B.dQa(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.t(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.t(x.a,t)}return B.dlL(x)},
dlL(d){return new A.t(A.d9O(C.l.aS(d.a,9)),A.d9O(C.l.aS(d.b,9)))},
e0D(d,e){if(d.q(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.G:C.C},
Ke:function Ke(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
abU:function abU(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.ep$=f
_.bL$=g
_.c=_.a=null},
c_C:function c_C(){},
aEi:function aEi(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
abt:function abt(d,e){this.a=d
this.b=e},
aik:function aik(){}},D,E,F,G
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[32]
E=c[15]
F=c[33]
G=c[30]
B.l6.prototype={}
B.oZ.prototype={}
B.yf.prototype={}
B.DO.prototype={}
B.fK.prototype={}
B.a0l.prototype={}
B.anB.prototype={}
B.b7h.prototype={}
B.a9p.prototype={
B(d){var x=null,w=A.Q(new A.bV(C.a9,x,x,A.aM(!1,C.B,!0,x,A.au(!1,x,!0,C.yi,C.an,!0,x,x,x,x,x,x,x,x,x,x,x,new B.bIL(d),x,x,x,x,x,x,x),C.h,C.aE,0,x,x,C.an,x,x,C.N),x),1),v=y.p,u=A.a([A.d(this.c,x,1,C.u,x,x,C.Fs,C.L,x,x)],v),t=this.d
if(t!=null&&t.length!==0)u.push(A.d(t,x,1,C.u,x,x,C.bo,C.L,x,x))
u=A.u(u,C.j,x,C.al,C.e,0,C.i)
t=this.e
return A.o(x,A.cm(!1,new A.b8(C.fO,new A.z(C.c9,A.H(A.a([w,new A.bX(1,C.ar,u,x),A.Q(new A.bV(C.aQ,x,x,t==null?C.mV:t,x),1)],v),C.j,x,C.d,C.e,0,x,x),x),x),C.T,!0),C.h,x,x,C.kQ,x,x,x,x,x,x,x,x)}}
B.Gx.prototype={
O(){return new B.ag0(null,null)}}
B.ag0.prototype={
gNL(){var x,w=this,v=w.w
if(v===$){x=A.cg(null,C.iJ,null,1,null,w)
w.w!==$&&A.b_()
w.w=x
v=x}return v},
aF1(d){var x,w,v=this
if(d!=null)v.x=d
x=!0
if(v.x){w=v.c
w.toString
if(!A.a7(w,C.aP,y.w).w.ax){x=v.c
x.toString
x=!A.m7(x).a}}if(x){x=v.gNL()
x.b2(0)
w=x.x
w===$&&A.c()
if(w===0)x.sA(0,0.25)}else{x=v.gNL()
w=x.r
if(!(w!=null&&w.a!=null))x.i7(0)}},
aF0(){return this.aF1(null)},
bf(){this.bW()
this.aF0()},
a1(){this.a6()
this.NK()},
p(){this.gNL().p()
this.b0W()},
NK(){return this.bas()},
bas(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$NK=A.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k={}
x=3
return A.b(A.be(),$async$NK)
case 3:j=e
if(s.c!=null)s.l(new B.cBE(s,j))
r=s.a
q=r.r
if(q==null)q=D.MB
k.a=q
p=r.c
r=r.f
o=C.b.u(p==null?"":p).toUpperCase()
n=A.bp(B.dDv(r==null?"":r),null)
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
return A.b(B.aQq(r),$async$NK)
case 10:h.a=e
u=2
x=9
break
case 7:u=6
i=t.pop()
k.a=D.MB
x=9
break
case 6:x=2
break
case 9:case 5:if(s.c==null){x=1
break}s.l(new B.cBF(k,s,m))
case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$NK,w)},
Nm(){var x=0,w=A.k(y.H),v=this
var $async$Nm=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:v.l(new B.cBG(v))
x=3
return A.b(A.be(),$async$Nm)
case 3:x=2
return A.b(e.aR("String","grafo-banner-dismissed","1"),$async$Nm)
case 2:return A.i(null,w)}})
return A.j($async$Nm,w)},
b35(d){var x=this,w=null,v=x.e,u=v==null?w:v.c.h(0,d.a)
if(u==null)return
x.l(new B.cBB(x,d))
v=x.c
v.toString
A.dj(C.F,C.A.j(0.3),new B.cBC(u),w,v,!0,!0,!0,w,w,!1,!1,y.H).fn(new B.cBD(x))},
B(d){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.e,j=k==null,i=!j,h=l
if(i)for(x=k.a,w=x.length,v=0;v<w;++v){u=x[v]
if(u.d){h=u
break}}t=h==null?l:h.b
x=t==null
if(!x){j=j?l:k.b.length===0
s=j===!0}else s=!1
j=m.a.e
if((j==null?l:j.length!==0)===!0)j=x?j:A.l(j)+" \xb7 "+t
else j=x?"Artigos conectados":t
if(i&&k.a.length!==0){w=C.aE.j(0.6)
r=A.p(999)
q=k.b.length
w=A.o(l,A.d(x?""+k.a.length+" arts \xb7 "+q+" conex\xf5es":""+q+" conex\xf5es",l,l,l,l,l,C.bo,l,l,l),C.h,l,l,new A.q(w,l,l,r,l,l,C.k),l,l,l,l,C.fx,l,l,l)}else w=l
r=y.p
w=A.a([new B.a9p("Grafo de Conex\xf5es",j,w,l)],r)
if(!m.f&&!m.d&&i&&k.a.length!==0){j=C.o.j(0.1)
q=A.a3(C.o.j(0.2),1)
p=A.p(12)
o=A.Q(A.f8(A.bZ(x?D.bQF:A.a([A.bZ(l,l,l,l,l,l,l,l,l,l,"Este mapa mostra s\xf3 o "+t+": "),D.dez,D.dep,D.deV,D.de2],y.R),l,l,l,l,l,l,l,l,l,l),l,l,l,D.dkH,l),1)
n=C.aE.j(0.6)
w.push(A.o(l,A.H(A.a([D.b8l,C.W,o,A.aM(!1,C.B,!0,l,A.au(!1,l,!0,D.daX,C.an,!0,l,l,l,l,l,l,l,l,l,l,l,m.gbhR(),l,l,l,l,l,l,l),C.h,n,0,l,l,C.an,l,l,C.N)],r),C.n,l,C.d,C.e,0,l,l),C.h,l,l,new A.q(j,l,q,p,l,l,C.k),l,l,l,C.Jx,C.b4,l,l,l))}if(m.d)j=C.eF
else if(!i||k.a.length===0||s)j=new A.z(D.aZm,A.u(A.a([D.b9M,C.y,D.dCk,C.M,A.d(x?"Este artigo n\xe3o cita outros dispositivos, ou a lei n\xe3o possui refer\xeancias cruzadas detectadas.":"O "+t+" n\xe3o cita outro artigo e nenhum artigo cita ele nas refer\xeancias detectadas.",l,l,l,l,l,F.ar2,C.L,l,l)],r),C.j,l,C.al,C.e,0,C.i),l)
else{j=A.a([A.cU(0,m.bsf(k),l)],r)
if(m.r==null){i=C.w.j(0.9)
r=A.a3(C.a_.j(0.5),1)
q=A.p(999)
j.push(A.b9(l,A.aW(A.o(l,A.d(x?"Toque em um artigo para ver suas conex\xf5es":"Toque em um artigo ligado ao "+t,l,l,l,l,l,C.bo,l,l,l),C.h,l,l,new A.q(i,l,r,q,l,l,C.k),l,l,l,l,G.X6,l,l,l),l,l,l),l,l,0,0,12,l))}j=new A.aP(C.U,l,C.a1,C.r,j,l)}w.push(A.Q(j,1))
return A.bW(l,C.S,A.u(w,C.j,l,C.d,C.e,0,C.i),l,l,l,l)},
bsf(d){var x=d.a,w=A.R(x).i("a1<1,Z>")
return A.dt(new B.cBJ(this,new A.a1(x,new B.cBK(),w).i6(0,C.p0)+180,new A.a1(x,new B.cBL(),w).i6(0,C.p0)+100,d))}}
B.aGi.prototype={
aI(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
$.aC()
x=A.aZ()
x.r=C.a_.j(0.55).gA(0)
for(w=a6.a,v=a6.b,u=0;u<w;u+=20)for(t=0;t<v;t+=20)a5.bk(new A.t(u,t),1,x)
$.aC()
s=A.aZ()
s.r=C.o.gA(0)
s.c=2
s.b=C.b6
r=A.aZ()
r.r=C.o.gA(0)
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
if(a3>a2)a5.c5(new A.t(i+h*a2,f+e*a2),new A.t(i+h*a3,f+e*a3),s)
a1+=13}i=$.aC()
f=A.a([],q)
a4=new A.bY(i.r,C.at,null,null,f)
f.push(new A.cT(j,g))
a4.dF()
j-=h*10
i=-e*5
e=g-e*10
h*=5
g=new A.bn(j+i,e+h)
f.push(g)
a0=a4.f
if(a0!=null)g.cX(a0)
a4.dF()
j=new A.bn(j-i,e-h)
f.push(j)
i=a4.f
if(i!=null)j.cX(i)
a4.dF()
j=new A.ef()
f.push(j)
i=a4.f
if(i!=null)j.cX(i)
a4.dF()
a5.bK(a4,r)}},
cS(d){return d.d!==this.d||d.b!==this.b||d.c!==this.c}}
B.NT.prototype={
O(){return new B.aDa()}}
B.aDa.prototype={
B(d){var x,w,v,u,t=this,s=null,r=t.a.c,q=A.a7(d,C.Y,y.w).w,p=A.o(s,s,C.h,s,s,new A.q(C.a0.j(0.2),s,s,A.p(999),s,s,C.k),s,4,s,C.AR,s,s,s,40),o=A.Q(A.d(r.b,s,1,C.u,s,s,D.dl0,s,s,s),1),n=C.aE.j(0.6),m=y.p
n=A.H(A.a([o,A.aM(!1,C.B,!0,s,A.au(!1,s,!0,D.db1,C.an,!0,s,s,s,s,s,s,s,s,s,s,s,new B.bVy(d),s,s,s,s,s,s,s),C.h,n,0,s,s,C.an,s,s,C.N)],m),C.j,s,C.d,C.e,0,s,s)
o=r.c
x=r.d
w=A.H(A.a([t.aqi("citado-por","\xc9 citado por",o.length),C.bI,t.aqi("cita","Cita",x.length)],m),C.j,s,C.d,C.e,0,s,s)
if(t.d==="citado-por")if(o.length===0)o=D.c0R
else{x=A.a([],m)
for(v=o.length,u=0;u<o.length;o.length===v||(0,A.I)(o),++u)C.c.v(x,A.a([t.ato(o[u],!0),C.y],m))
o=x}else if(x.length===0)o=D.bWo
else{o=A.a([],m)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.I)(x),++u)C.c.v(o,A.a([t.ato(x[u],!1),C.y],m))}return A.o(s,A.u(A.a([p,new A.z(D.aYe,n,s),new A.z(C.Xc,w,s),A.Q(A.bv(!0,s,o,s,s,D.aY6,s,s,C.C,!1),1)],m),C.j,s,C.d,C.e,0,C.i),C.h,s,s,C.SO,s,q.a.b*0.8,s,s,s,s,s,s)},
aqi(d,e,f){var x=null,w=this.d===d,v=w?C.o:C.aE.j(0.5),u=A.p(12),t=A.p(12),s=f>0?" ("+f+")":""
return A.Q(A.aM(!1,C.B,!0,u,A.au(!1,t,!0,new A.z(C.i6,A.d(e+s,x,x,x,x,x,A.ae(x,x,w?C.f:C.a0,x,x,x,x,x,x,x,x,12,x,x,C.V,x,x,!0,x,x,x,x,x,x,x,x),C.L,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.bVx(this,d),x,x,x,x,x,x,x),C.h,v,0,x,x,x,x,x,C.N),1)},
ato(d,e){var x,w,v,u,t,s=null,r=this.a.c,q=e?C.aE.j(0.4):C.o.j(0.1),p=A.a3(e?C.a_.j(0.5):C.o.j(0.2),1),o=A.p(12),n=e?C.em:C.mx,m=d.b,l=y.p
n=A.a([A.H(A.a([A.af(n,e?C.a0:C.o,s,s,s,14),C.O,A.d(m,s,s,s,s,s,C.yV,s,s,s)],l),C.j,s,C.d,C.e,0,s,s)],l)
x=d.d
if(x.length!==0){w=C.S.j(0.6)
v=A.a3(C.a_.j(0.3),1)
u=A.p(8)
C.c.v(n,A.a([C.y,A.o(s,A.u(A.a([D.dxs,C.ad,this.bHX(x,e?r.a:d.a)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.q(w,s,v,u,s,s,C.k),s,s,s,C.wu,C.XF,s,s,s)],l))}n.push(C.y)
x=C.o.j(0.05)
w=A.a3(C.o.j(0.1),1)
v=A.p(8)
u=y.R
t=r.b
n.push(A.o(s,A.u(A.a([D.dye,C.ad,A.f8(e?A.bZ(A.a([D.ap7,A.bZ(s,s,s,s,s,s,s,s,s,C.eb,m),D.dee,A.bZ(s,s,s,s,s,s,s,s,s,C.eb,t),A.bZ(s,s,s,s,s,s,s,s,s,s,". Isso significa que o conte\xfado do "+m+" depende ou complementa o que est\xe1 disposto no "+t+". Para compreens\xe3o completa, ambos devem ser lidos em conjunto.")],u),s,s,s,s,s,s,s,s,s,s):A.bZ(A.a([D.ap7,A.bZ(s,s,s,s,s,s,s,s,s,C.eb,t),D.deL,A.bZ(s,s,s,s,s,s,s,s,s,C.eb,m),A.bZ(s,s,s,s,s,s,s,s,s,s," em seu texto. Isso indica que o conte\xfado do "+t+" se baseia, remete ou condiciona algo ao que est\xe1 previsto no "+m+".")],u),s,s,s,s,s,s,s,s,s,s),s,s,s,D.dhq,s)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.q(x,s,w,v,s,s,C.k),s,s,s,C.wu,C.le,s,s,s))
n.push(C.y)
m=d.c
n.push(new A.z(C.wu,A.d(m.length===0?"Sem texto dispon\xedvel":m,s,s,s,s,s,D.dik,s,s,s),s))
return A.o(s,A.u(n,C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.q(q,s,p,o,s,s,C.k),s,s,s,s,C.b4,s,s,s)},
bHX(d,e){var x,w,v,u,t,s,r,q=null,p=A.P("(art(?:igo)?\\.?\\s*"+A.Pk(e)+"[\xba\xb0]?)",!1,!1,!1,!1),o=A.a([],y.o)
for(x=p.iS(0,d),x=new A.nr(x.a,x.b,x.c),w=y.F,v=0;x.t();){u=x.d
t=(u==null?w.a(u):u).b
s=t.index
if(s>v){r=C.b.Y(d,v,s)
o.push(new A.bj(r,q,q,C.a5,q,q,q,q,q,q,q))}v=s+t[0].length
t=C.b.Y(d,s,v)
o.push(new A.bj(t,q,q,C.a5,q,q,q,q,q,q,D.djB))}if(v<d.length)o.push(A.bZ(q,q,q,q,q,q,q,q,q,q,C.b.aM(d,v)))
return A.f8(A.bZ(o,q,q,q,q,q,q,q,q,q,q),q,q,q,D.dof,q)}}
B.ahm.prototype={
B(d){var x=null
return new A.z(C.mr,A.d(this.c,x,x,x,x,x,C.ec,C.L,x,x),x)}}
B.a35.prototype={}
B.Em.prototype={
rV(d,e,f,g,h,i,j,k,l,a0,a1){var x=this,w=a0==null?x.a:a0,v=i==null?x.b:i,u=d==null?x.c:d,t=k==null?x.d:k,s=l==null?x.e:l,r=a1==null?x.f:a1,q=g==null?x.r:g,p=h==null?x.x:h,o=f==null?x.y:f,n=e==null?x.z:e,m=j==null?x.Q:j
return new B.Em(w,v,u,t,s,r,q,x.w,p,o,n,m)},
bOa(d,e){var x=null
return this.rV(x,x,x,d,x,e,x,x,x,x,x)},
aK5(d){var x=null
return this.rV(x,d,x,x,x,x,x,x,x,x,x)},
bOc(d,e){var x=null
return this.rV(x,x,x,x,x,x,x,x,d,x,e)},
bO9(d,e){var x=null
return this.rV(d,x,x,x,x,x,x,x,e,x,x)},
bNY(d){var x=null
return this.rV(x,x,d,x,x,x,x,x,x,x,x)},
bO4(d){var x=null
return this.rV(x,x,x,x,x,x,x,d,x,x,x)},
bO_(d){var x=null
return this.rV(x,x,x,x,d,x,x,x,x,x,x)},
bOb(d,e){var x=null
return this.rV(x,x,x,d,x,x,x,x,x,e,x)},
bO2(d){var x=null
return this.rV(x,x,x,x,x,x,d,x,x,x,x)},
bO6(d){var x=null
return this.rV(x,x,x,x,x,x,x,x,x,d,x)}}
B.aon.prototype={
Gh(d,e){var x,w,v,u=new A.aS(Date.now(),0,!1),t=new B.b2V(),s=A.l(t.$1(A.j4(u))),r=A.l(t.$1(A.kN(u)))
t=A.l(t.$1(A.yu(u)))
x=this.f
w=x.a
v=A.B(w.Q,y.K)
v.push(new B.a35(s+":"+r+":"+t,d,e))
x.sA(0,w.bO2(v))},
Ok(d){return this.Gh(d,"info")},
hB(){this.r=!0
var x=this.f
x.sA(0,x.a.bO6(!1))
this.Ok("\u23f9\ufe0f Processamento interrompido pelo usu\xe1rio.")},
yy(d,e){return this.bUt(d,e)},
bUt(b8,b9){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7
var $async$yy=A.f(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b4=s.f
if(b4.a.a){x=1
break}h=B.dDB(b8)
g=A.R(h).i("T<1>")
f=A.B(new A.T(h,new B.b2W(b9),g),g.i("D.E"))
h=f.length
if(h===0){x=1
break}s.r=!1
b4.sA(0,new B.Em(!0,"","","",0,0,0,h,0,0,0,D.a6Z))
s.Ok("\ud83d\ude80 Iniciando processamento de "+f.length+" lei(s)...")
h=y.H,g=s.d,e=s.c,d=y.s,a0=y.U,a1=a0.i("D.E"),a2=s.b,a3=y.N,a4=y.Q,a5=s.a,a6=0
case 3:if(!(a7=f.length,a6<a7)){x=5
break}if(s.r){x=5
break}r=f[a6]
b4.sA(0,b4.a.bOa(a6,r.b+" ("+r.c+")"))
s.Ok("\ud83d\udcd6 Processando: "+r.b+" ("+r.c+")")
q=null
u=7
x=10
return A.b(a5.$1(r),$async$yy)
case 10:q=c1
u=2
x=9
break
case 7:u=6
b5=t.pop()
s.Gh("\u274c Erro ao carregar artigos de "+r.c,"error")
a7=b4.a
b4.sA(0,a7.aK5(a7.z+1))
x=4
break
x=9
break
case 6:x=2
break
case 9:p=A.C(a3,a4)
u=12
x=15
return A.b(a2.$1(r),$async$yy)
case 15:p=c1
u=2
x=14
break
case 12:u=11
b6=t.pop()
s.Ok("\u26a0\ufe0f Fallback: verifica\xe7\xe3o individual para "+r.c)
x=14
break
case 11:x=2
break
case 14:b4.sA(0,b4.a.bOc(0,J.ap(q)))
a9=0
case 16:if(!(a9<J.ap(q))){x=17
break}if(s.r){x=17
break}o=J.w(q,a9)
n=o.a;++a9
b4.sA(0,b4.a.bO9(n,a9))
b0=J.w(p,n)
b1=A.B(new A.T(D.bDA,new B.b2X(b0==null?C.q:b0),a0),a1)
a7=b1.length
if(a7===0){a7=b4.a
b4.sA(0,a7.bNY(a7.y+1))
s.Gh("\u23ed\ufe0f "+r.c+", "+A.l(n)+" [j\xe1 completo]","skip")
x=16
break}b2=0
case 18:if(!(b2<b1.length)){x=20
break}m=b1[b2]
if(s.r){x=20
break}b4.sA(0,b4.a.bO4(m))
u=22
l=o.b.length!==0?o.b:o.c
if(J.x(m,"sugerir_perguntas")){k=A.a([o.b.length!==0?o.b:o.c],d)
J.ej(k,o.e)
J.ej(k,o.d)
b3=k
l=new A.T(b3,new B.b2Y(),A.R(b3).i("T<1>")).a4(0,"\n\n")}x=25
return A.b(e.$4(m,l,n,r.b),$async$yy)
case 25:j=c1
if(J.akA(j).length===0){b3=A.aK("Resposta vazia")
throw A.r(b3)}x=26
return A.b(g.$4(r,n,m,j),$async$yy)
case 26:b3=b4.a
b4.sA(0,b3.bO_(b3.x+1))
s.Gh("\u2705 "+r.c+", "+A.l(n)+" ["+A.l(m)+"]","success")
u=2
x=24
break
case 22:u=21
b7=t.pop()
i=A.U(b7)
b3=b4.a
b4.sA(0,b3.aK5(b3.z+1))
s.Gh("\u274c "+r.c+", "+A.l(n)+" ["+A.l(m)+"]: "+B.dOQ(i),"error")
x=24
break
case 21:x=2
break
case 24:x=27
return A.b(A.fM(C.t0,null,h),$async$yy)
case 27:case 19:b1.length===a7||(0,A.I)(b1),++b2
x=18
break
case 20:x=16
break
case 17:s.Gh("\u2705 "+r.c+" finalizado!","success")
case 4:++a6
x=3
break
case 5:b4.sA(0,b4.a.bOb(a7,!1))
s.Ok("\ud83c\udf89 Processamento conclu\xeddo!")
case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$yy,w)}}
B.Gw.prototype={
O(){return new B.aLx(A.ax(y.N),new A.he(0,!0,null,null,null,A.a([],y.g),$.aE()))}}
B.aLx.prototype={
gar5(){var x,w
this.a.toString
x=null
w=$.ba().b
w===$&&A.c()
w=w.gaN().e.a
w=w==null?null:w.r
w=w==null?null:w.z
x=w
return A.v7(x)},
p(){this.e.p()
this.a7()},
B(d){var x,w=null,v=B.dDB(this.a.c)
this.a.toString
x=$.dfz()
return A.bW(w,C.S,A.u(A.a([D.dXQ,A.Q(new A.hh(x.f,new B.cA5(this,v),w,w,y.m),1)],y.p),C.j,w,C.d,C.e,0,C.i),w,w,w,w)},
bkB(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(e.length===0)return C.bd
x=A.R(e).i("a1<1,e>")
w=A.B(new A.a1(e,new B.czV(),x),x.i("ao.E"))
x=k.d
v=new A.T(w,x.ge0(x),A.R(w).i("T<1>")).gD(0)
u=v===w.length
t=v>0&&!u
s=A.a3(C.a_,1)
r=A.p(8)
q=C.aE.j(0.3)
if(u)p=!0
else p=t&&j
o=y.p
q=A.a([A.au(!1,j,!0,A.o(j,A.H(A.a([k.b9B(p),C.W,A.d(d,j,j,j,j,j,C.kE,j,j,j),C.bx,A.d(""+v+"/"+w.length,j,j,j,j,j,C.bo,j,j,j)],o),C.j,j,C.d,C.e,0,j,j),C.h,q,j,j,j,j,j,j,C.ej,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.czW(k,u,w),j,j,j,j,j,j,j)],o)
for(n=0;n<e.length;++n){p=A.a([],o)
if(n>0)p.push(D.aUN)
m=E.dgN(C.o,C.f,C.ik,j,C.ng,!0,x.k(0,e[n].a),C.dM)
l=e[n]
p.push(A.au(!1,j,!0,new A.z(C.i7,new A.aV(C.G,C.d,C.e,C.j,j,C.i,j,0,A.a([new A.a2(16,16,m,j),C.W,A.o(j,j,C.h,j,j,new A.q(l.f,j,j,j,j,j,C.ab),j,8,j,j,j,j,j,8),C.W,new A.aN(1,C.P,A.d(l.b,j,1,C.u,j,j,C.oG,j,j,j),j),C.W,A.d(l.c,j,j,j,j,j,D.dj7,j,j,j)],o),j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.czX(k,e,n),j,j,j,j,j,j,j))
C.c.v(q,p)}return A.o(j,A.u(q,C.j,j,C.d,C.e,0,C.i),C.X,j,j,new A.q(C.w,j,s,r,j,j,C.k),j,j,j,j,j,j,j,j)},
b9B(d){return new A.a2(16,16,E.dgN(C.o,C.f,C.ik,null,C.ng,!0,d,C.dM),null)},
aar(d,e,f,g){var x=null,w=A.a3(C.a_,1),v=A.p(8)
return A.Q(A.o(x,A.u(A.a([A.af(d,e,x,x,x,20),C.ad,A.d(""+f,x,x,x,x,x,D.dj1,x,x,x),A.d(g,x,x,x,x,x,C.bo,x,x,x)],y.p),C.j,x,C.d,C.e,0,C.i),C.h,x,x,new A.q(C.w,x,w,v,x,x,C.k),x,x,x,x,C.b4,x,x,x),1)},
as6(d,e,f){var x=null,w=y.p
return A.u(A.a([A.H(A.a([A.d(d,x,x,x,x,x,C.bo,x,x,x),A.d(e,x,x,x,x,x,C.bo,x,x,x)],w),C.j,x,C.dR,C.e,0,x,x),C.ad,A.cI(A.p(999),A.fg(C.aE,x,C.o,x,8,x,x,C.l.a0(f,0,1),x),C.X,x)],w),C.j,x,C.d,C.e,0,C.i)}}
B.aiU.prototype={
p(){var x=this,w=x.aA$
if(w!=null)w.X(0,x.gd_())
x.aA$=null
x.a7()},
bi(){this.bU()
this.bQ()
this.d0()}}
B.Ke.prototype={
O(){var x=null,w=y.z
return new B.abU(new A.ca(x,w),new A.ca(x,w),x,x)}}
B.abU.prototype={
ge_(){var x=this.d
if(x===$){this.a.toString
x=A.dWo()
this.d=x}return x},
gWR(){var x,w=$.aJ.aH$.x.h(0,this.e).gaq()
w.toString
x=y.x.a(w).gK(0)
return this.a.f.yw(new A.a8(0,0,0+x.a,0+x.b))},
ga1j(){var x=$.aJ.aH$.x.h(0,this.f).gaq()
x.toString
x=y.x.a(x).gK(0)
return new A.a8(0,0,0+x.a,0+x.b)},
Gl(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.q(0,C.I)){x=new A.cC(new Float64Array(16))
x.bI(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.cC(new Float64Array(16))
w.bI(a0)
w.dT(a1.a,a1.b,0,1)
v=B.dBc(w,d.ga1j())
if(d.gWR().ga4C(0))return w
x=d.gWR()
u=d.ay
t=A.ir()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.dT(q/2,o/2,0,1)
t.DK(u)
t.dT(-q/2,-o/2,0,1)
u=new A.db(new Float64Array(3))
u.e3(r,x,0)
u=t.kH(u)
q=new A.db(new Float64Array(3))
q.e3(s,x,0)
q=t.kH(q)
x=new A.db(new Float64Array(3))
x.e3(s,p,0)
x=t.kH(x)
s=new A.db(new Float64Array(3))
s.e3(r,p,0)
s=t.kH(s)
r=new Float64Array(3)
new A.db(r).bI(u)
u=new Float64Array(3)
new A.db(u).bI(q)
q=new Float64Array(3)
new A.db(q).bI(x)
x=new Float64Array(3)
new A.db(x).bI(s)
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
x=new A.db(new Float64Array(3))
x.e3(m,l,0)
u=new A.db(new Float64Array(3))
u.e3(k,l,0)
s=new A.db(new Float64Array(3))
s.e3(k,j,0)
r=new A.db(new Float64Array(3))
r.e3(m,j,0)
q=new A.db(new Float64Array(3))
q.bI(x)
x=new A.db(new Float64Array(3))
x.bI(u)
u=new A.db(new Float64Array(3))
u.bI(s)
s=new A.db(new Float64Array(3))
s.bI(r)
i=new A.Lh(q,x,u,s)
h=B.dzE(i,v)
if(h.q(0,C.I))return w
x=w.zw().a
u=x[0]
x=x[1]
g=a0.nf()
u-=h.a*g
x-=h.b*g
f=new A.cC(new Float64Array(16))
f.bI(a0)
s=new A.db(new Float64Array(3))
s.e3(u,x,0)
f.KH(s)
e=B.dzE(i,B.dBc(f,d.ga1j()))
if(e.q(0,C.I))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.cC(new Float64Array(16))
x.bI(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.cC(new Float64Array(16))
s.bI(a0)
r=new A.db(new Float64Array(3))
r.e3(u,x,0)
s.KH(r)
return s},
ae3(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.cC(new Float64Array(16))
x.bI(d)
return x}w=q.ge_().a.nf()
x=q.ga1j()
v=q.gWR()
u=q.ga1j()
t=q.gWR()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.at(s,t.ax,t.at)/w
x=new A.cC(new Float64Array(16))
x.bI(d)
x.ng(r,r,r,1)
return x},
btM(d,e,f){var x,w,v,u
if(e===0){x=new A.cC(new Float64Array(16))
x.bI(d)
return x}w=this.ge_().mq(f)
x=new A.cC(new Float64Array(16))
x.bI(d)
v=w.a
u=w.b
x.dT(v,u,0,1)
x.DK(-e)
x.dT(-v,-u,0,1)
return x},
Ys(d){var x
A:{x=!0
if(D.e_0===d){x=!1
break A}if(D.G5===d){this.a.toString
break A}if(D.z9===d||d==null){this.a.toString
break A}x=null}return x},
axm(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.G5
else return D.z9},
bww(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.c()
w=x.r
if(w!=null&&w.a!=null){x.b2(0)
x=v.y
x.sA(0,x.a)
x=v.r
if(x!=null)x.a.X(0,v.gYQ())
v.r=null}x=v.z
x===$&&A.c()
w=x.r
if(w!=null&&w.a!=null){x.b2(0)
x=v.z
x.sA(0,x.a)
x=v.w
if(x!=null)x.a.X(0,v.gYV())
v.w=null}v.Q=v.ch=null
v.at=v.ge_().a.nf()
v.as=v.ge_().mq(d.b)
v.ax=v.ay},
bwy(d){var x,w,v,u,t,s,r=this,q=r.ge_().a.nf(),p=r.x=d.c,o=r.ge_().mq(p),n=r.ch
if(n===D.z9)n=r.ch=r.axm(d)
else if(n==null){n=r.axm(d)
r.ch=n}if(!r.Ys(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.ge_().sA(0,r.ae3(r.ge_().a,n*d.d/q))
x=r.ge_().mq(p)
n=r.ge_()
w=r.ge_().a
v=r.as
v.toString
n.sA(0,r.Gl(w,x.ah(0,v)))
u=r.ge_().mq(p)
p=r.as
p.toString
if(!B.dlL(p).q(0,B.dlL(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ge_().sA(0,r.btM(r.ge_().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.e0D(n,o)}n=r.as
n.toString
s=o.ah(0,n)
r.ge_().sA(0,r.Gl(r.ge_().a,s))
r.as=r.ge_().mq(p)
break}r.a.toString},
bwu(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.X(0,l.gYQ())
x=l.w
if(x!=null)x.a.X(0,l.gYV())
x=l.y
x===$&&A.c()
x.sA(0,x.a)
x=l.z
x===$&&A.c()
x.sA(0,x.a)
x=l.ch
if(!l.Ys(x)){l.Q=null
return}A:{if(D.z9===x){x=d.a.a
if(x.gea()<50){l.Q=null
return}w=l.ge_().a.zw().a
v=w[0]
w=w[1]
l.a.toString
u=A.RL(0.0000135,v,x.a,0)
l.a.toString
t=A.RL(0.0000135,w,x.b,0)
x=x.gea()
l.a.toString
s=B.dzQ(x,0.0000135,10)
x=u.gyp()
r=t.gyp()
q=y.L
p=q.i("fG<bq.T>")
o=l.y
l.r=new A.b4(o,new A.fG(new A.iB(C.m4),new A.bf(new A.t(v,w),new A.t(x,r),q),p),p.i("b4<bq.T>"))
o.e=A.cz(0,0,C.l.ac(s*1000),0,0)
o.ai(0,l.gYQ())
l.y.ca(0)
break A}if(D.G5===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ge_().a.nf()
l.a.toString
m=A.RL(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.dzQ(w,0.0000135,0.1)
x=m.j6(0,s)
w=y.t
v=w.i("fG<bq.T>")
r=l.z
l.w=new A.b4(r,new A.fG(new A.iB(C.m4),new A.bf(n,x,w),v),v.i("b4<bq.T>"))
r.e=A.cz(0,0,C.l.ac(s*1000),0,0)
r.ai(0,l.gYV())
l.z.ca(0)
break A}break A}},
bqJ(d){var x,w,v,u,t,s,r,q=this,p=d.gex(),o=d.gbB(d)
if(y.V.b(d)){x=d.gdw(d)===C.fc
if(x)q.a.toString
if(x){q.a.toString
x=o.ae(0,d.giO())
w=d.giO()
v=A.Fv(d.gdK(d),null,w,x)
if(!q.Ys(D.z9)){q.a.toString
return}u=q.ge_().mq(p)
t=q.ge_().mq(p.ah(0,v))
q.ge_().sA(0,q.Gl(q.ge_().a,t.ah(0,u)))
q.a.toString
return}if(d.giO().b===0)return
x=d.giO()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.X.b(d))s=d.ghR(d)
else return
q.a.toString
if(!q.Ys(D.G5))return
u=q.ge_().mq(p)
q.ge_().sA(0,q.ae3(q.ge_().a,s))
r=q.ge_().mq(p)
q.ge_().sA(0,q.Gl(q.ge_().a,r.ah(0,u)))
q.a.toString},
bmG(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.c()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.X(0,r.gYQ())
r.r=null
q=r.y
q.sA(0,q.a)
return}q=r.ge_().a.zw().a
x=q[0]
q=q[1]
w=r.ge_()
v=r.ge_().a
u=r.ge_()
t=r.r
s=t.b
t=t.a
w.sA(0,r.Gl(v,u.mq(s.au(0,t.gA(t))).ah(0,r.ge_().mq(new A.t(x,q)))))},
boe(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.c()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.X(0,s.gYV())
s.w=null
r=s.z
r.sA(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.au(0,r.gA(r))
r=s.ge_().a.nf()
x=s.ge_()
v=s.x
v===$&&A.c()
u=x.mq(v)
s.ge_().sA(0,s.ae3(s.ge_().a,w/r))
t=s.ge_().mq(s.x)
s.ge_().sA(0,s.Gl(s.ge_().a,t.ah(0,u)))},
bps(){this.l(new B.c_C())},
a1(){var x=this,w=null
x.a6()
x.y=A.cg(w,w,w,1,w,x)
x.z=A.cg(w,w,w,1,w,x)
x.ge_().ai(0,x.gayE())},
aZ(d){this.bb(d)
this.a.toString
return},
p(){var x=this,w=x.y
w===$&&A.c()
w.p()
w=x.z
w===$&&A.c()
w.p()
x.ge_().X(0,x.gayE())
x.a.toString
w=x.ge_()
w.a5$=$.aE()
w.Z$=0
x.b0f()},
B(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ge_().a
w=u.a.w
v=new B.aEi(w,u.e,C.r,!0,x,t,t)
return A.qg(C.fz,A.cq(C.bR,v,C.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,u.gbwt(),u.gbwv(),u.gbwx(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.t(0,-0.005)),u.f,t,t,t,t,t,u.gbqI(),t)}}
B.aEi.prototype={
B(d){var x=this,w=A.GO(x.w,new A.iq(x.c,x.d),null,x.r,!0)
return A.r7(w,x.e,null)}}
B.abt.prototype={
L(){return"_GestureType."+this.b}}
B.aik.prototype={
bi(){this.bU()
this.bQ()
this.h3()},
p(){var x=this,w=x.bL$
if(w!=null)w.X(0,x.gfS())
x.bL$=null
x.a7()}}
var z=a.updateTypes(["E(DO)","~()","Z(yf)","yf(e,t)","~([E?])","ac<~>()","NT(F)","Ke(F,az)","t(yf)","qf(F,Em,n?)","~(C1)","~(LD)","~(uq)","~(mx)","l6(a4<e,@>)","ac<K<l6>>(oZ)","ac<a4<e,ch<e>>>(oZ)","ac<e>(e,e,e,e)","ac<~>(oZ,e,e,e)"])
B.aT7.prototype={
$1(d){var x
if(y.j.b(d)){x=J.br(d,new B.aT8(),y.N).bC(0,new B.aT9())
x=A.B(x,x.$ti.i("D.E"))}else x=B.P3(d).length===0?C.t:A.a([B.P3(d)],y.s)
return x},
$S:707}
B.aT8.prototype={
$1(d){var x,w
if(y.f.b(d)){x=J.O(d)
w=x.h(d,"texto")
x=B.P3(w==null?x.h(d,"caput"):w)}else x=B.P3(d)
return x},
$S:22}
B.aT9.prototype={
$1(d){return d.length!==0},
$S:2}
B.dcm.prototype={
$1(d){return d.length!==0},
$S:2}
B.dcn.prototype={
$1(d){var x=d.a,w=this.a,v=w.a
if(!(x===v&&d.b===w.b))x=x===w.b&&d.b===v
else x=!0
return x},
$S:z+0}
B.dcs.prototype={
$2(d,e){var x=A.bp(d,null),w=A.bp(e,null)
if(x!=null&&w!=null)return C.m.af(x,w)
return C.b.af(d,e)},
$S:97}
B.dco.prototype={
$1(d){var x=this.a
return x.k(0,d.a)&&x.k(0,d.b)},
$S:z+0}
B.dcp.prototype={
$1(d){var x=this.a
return d.a===x||d.b===x},
$S:z+0}
B.dct.prototype={
$2(d,e){var x=this.a.h(0,d)
if(x==null)x="Art. "+d
return new B.yf(d,x,e,d===this.b)},
$S:z+3}
B.dcw.prototype={
$1(d){var x=this.a
return 20+C.m.a0(x-d,0,x)*80/2},
$S:255}
B.dcl.prototype={
$2(d,e){var x,w,v,u=this.a.$1(d.length)
for(x=this.b,w=this.c,v=0;v<d.length;++v)x.push(w.$2(d[v],new A.t(e,u+v*80)))},
$S:1914}
B.dcu.prototype={
$1(d){return new A.T(A.a([d.c,d.b],y.s),new B.dcv(),y.U).a4(0,"\n")},
$S:1915}
B.dcv.prototype={
$1(d){return d.length!==0},
$S:2}
B.dcq.prototype={
$1(d){return d.b===this.a},
$S:z+0}
B.dcr.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.d5d.prototype={
$1(d){return C.b.u(d)},
$S:6}
B.d5e.prototype={
$1(d){return d.length!==0},
$S:2}
B.d5f.prototype={
$0(){return""},
$S:38}
B.bIL.prototype={
$0(){return A.fF(this.a)},
$S:0}
B.cBE.prototype={
$0(){return this.a.f=A.bb(J.w(this.b.a,"grafo-banner-dismissed"))==="1"},
$S:0}
B.cBF.prototype={
$0(){var x=this.b
x.e=B.e9F(this.a.a,x.a.f,this.c)
x.d=!1},
$S:0}
B.cBG.prototype={
$0(){return this.a.f=!0},
$S:0}
B.cBB.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.cBC.prototype={
$1(d){return new B.NT(this.a,null)},
$S:z+6}
B.cBD.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.cBA(x))},
$S:10}
B.cBA.prototype={
$0(){return this.a.r=null},
$S:0}
B.cBK.prototype={
$1(d){return d.c.a},
$S:z+2}
B.cBL.prototype={
$1(d){return d.c.b},
$S:z+2}
B.cBJ.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=Math.max(j,a1.b),h=l.c,g=Math.max(h,a1.d),f=(i-j)/2,e=(g-h)/2,d=new B.cBM(f,e)
h=A.C(y.N,y.q)
for(j=l.d,x=j.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
h.m(0,u.a,d.$1(u))}w=l.a
h=A.a([A.cU(0,A.uv(w.gbFv(),A.dy(w.gNL(),new B.cBH(w,j,h),k,k)),k)],y.p)
for(j=x.length,v=0;v<x.length;x.length===j||(0,A.I)(x),++v){t=x[v]
s=t.c
r=t.d
q=r?C.o:C.w
p=new A.am(12,12)
o=r?C.o:C.a_
n=r?2:1
m=new A.am(12,12)
r=r?C.f:C.aa
h.push(new A.d7(s.a+f,s.b+e,k,k,k,k,new A.hr(A.au(!1,new A.aB(m,m,m,m),!0,new A.z(C.ta,A.d(t.b,k,k,k,k,k,new A.m(!0,r,k,k,k,k,11,C.D,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.cBI(w,t),k,k,k,k,k,k,k),C.N,!1,0,q,k,k,k,new A.bc(new A.aB(p,p,p,p),new A.an(o,n,C.z,-1)),!0,C.h,C.B,k,k),k))}return new B.Ke(D.aYM,new A.a2(i,g,new A.aP(C.U,k,C.a1,C.r,h,k),k),3,0.3,k)},
$S:z+7}
B.cBM.prototype={
$1(d){var x=d.c
return new A.t(x.a+this.a+34,x.b+this.b+15)},
$S:z+8}
B.cBH.prototype={
$2(d,e){var x=null,w=this.a.gNL().x
w===$&&A.c()
return A.eB(x,x,x,new B.aGi(this.b.b,this.c,w,x),C.aT)},
$S:93}
B.cBI.prototype={
$0(){return this.a.b35(this.b)},
$S:0}
B.bVy.prototype={
$0(){A.ah(this.a,!1).aF(null)
return null},
$S:0}
B.bVx.prototype={
$0(){var x=this.a
return x.l(new B.bVw(x,this.b))},
$S:0}
B.bVw.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dd6.prototype={
$1(d){return d.d===this.a.b},
$S:224}
B.b2V.prototype={
$1(d){return C.b.aT(C.m.n(d),2,"0")},
$S:39}
B.b2W.prototype={
$1(d){return this.a.k(0,d.a)},
$S:224}
B.b2X.prototype={
$1(d){return!this.a.k(0,d)},
$S:2}
B.b2Y.prototype={
$1(d){return d.length!==0},
$S:2}
B.b2Q.prototype={
$1(d){return d.a.length!==0},
$S:1917}
B.b2S.prototype={
$1(d){return A.l(d)},
$S:22}
B.cA5.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.a
$.aJ.x1$.push(new B.cA_(h))
x=e.w
w=x>0?C.l.ac(e.r/x*100):0
v=e.f
u=v>0?C.l.ac(e.e/v*100):0
t=y.p
s=A.a([],t)
r=e.a
q=!r
if(q){p=this.b
o=A.hF(i,i,i,i,i,i,i,i,i,i,i,C.aa,i,i,i,i,i,i,i,i,i,i,i,i,C.v_,i)
o=A.a([A.H(A.a([D.b0g,A.da(A.d(C.c.cB(p,new B.cA0(h))?"Desmarcar todas":"Selecionar todas",i,i,i,i,i,i,i,i,i),i,i,i,new B.cA1(h,p),i,o)],t),C.j,i,C.dR,C.e,0,i,i),C.y],t)
for(n=A.R(p).i("T<1>"),m=n.i("D.E"),l=0;l<5;++l){k=D.a9m[l]
j=A.B(new A.T(p,new B.cA2(k),n),m)
C.c.v(o,A.a([h.bkB(k.a,j),C.y],t))}o.push(C.M)
C.c.v(s,o)}if(q){p=h.d
o=p.a===0||!h.gar5()?i:new B.cA3(h,this.b)
p=p.a
n=p!==1?"s":""
s.push(A.cZ(D.bcV,i,A.d("Iniciar ("+p+" selecionada"+n+")",i,i,i,i,i,i,i,i,i),o,A.bT(C.o,i,i,i,i,C.f,i,C.iZ,i,i,new A.bc(A.p(8),C.x),i,i,i)))}else{h.a.toString
p=$.dfz()
s.push(A.cZ(D.b6l,i,D.dDr,p.gbYZ(),A.bT(C.cW,i,i,i,i,C.f,i,C.iZ,i,i,new A.bc(A.p(8),C.x),i,i,i)))}if(!h.gar5()&&q)C.c.v(s,A.a([C.M,D.dHQ],t))
if(!q||e.x>0||e.z>0||e.y>0)C.c.v(s,A.a([C.aD,A.H(A.a([h.aar(C.dH,C.bQ,e.x,"Gerados"),C.W,h.aar(C.dj,C.o,e.y,"J\xe1 existentes"),C.W,h.aar(C.Bt,C.cr,e.z,"Erros")],t),C.j,i,C.d,C.e,0,i,i)],t))
if(r){r=A.a3(C.a_,1)
q=A.p(8)
p=A.a([A.H(A.a([C.EN,C.O,A.Q(A.d(e.b,i,1,C.u,i,i,C.PM,i,i,i),1)],t),C.j,i,C.d,C.e,0,i,i)],t)
o=e.c
if(o.length!==0){n=y.R
o=A.a([D.df_,A.bZ(i,i,i,i,i,i,i,i,i,D.drn,o)],n)
m=e.d
if(m.length!==0)C.c.v(o,A.a([D.def,A.bZ(i,i,i,i,i,i,i,i,i,C.Q5,m)],n))
C.c.v(p,A.a([C.y,A.f8(A.bZ(o,i,i,i,i,i,i,i,i,i,i),i,i,i,C.bo,i)],t))}p.push(C.y)
p.push(h.as6("Lei atual",""+e.e+"/"+v+" ("+u+"%)",u/100))
p.push(C.y)
p.push(h.as6("Progresso geral",""+e.r+"/"+x+" ("+w+"%)",w/100))
C.c.v(s,A.a([C.aD,A.o(i,A.u(p,C.n,i,C.d,C.e,0,C.i),C.h,i,i,new A.q(C.w,i,r,q,i,i,C.k),i,i,i,i,C.ae,i,i,i)],t))}x=e.Q.length
if(x!==0){v=A.a3(C.a_,1)
r=A.p(8)
C.c.v(s,A.a([C.aD,A.o(i,A.u(A.a([A.o(i,D.dAV,C.h,i,i,D.aD7,i,i,i,i,C.mu,i,i,1/0),new A.a2(i,256,A.kK(!0,i,h.e,new B.cA4(e),x,i,i,C.b4,i,i,C.C,!1),i)],t),C.n,i,C.d,C.e,0,C.i),C.X,i,i,new A.q(C.w,i,v,r,i,i,C.k),i,i,i,i,i,i,i,i)],t))}s.push(C.bw)
return A.bv(!0,i,s,i,i,C.ae,i,i,C.C,!1)},
$S:z+9}
B.cA_.prototype={
$1(d){var x=this.a.e,w=x.f
if(w.length!==0){w=C.c.gef(w).Q
w.toString
x.f4(w)}},
$S:5}
B.cA1.prototype={
$0(){var x=this.a
return x.l(new B.czZ(x,this.b))},
$S:0}
B.czZ.prototype={
$0(){var x=this.b,w=new A.a1(x,new B.czY(),A.R(x).i("a1<1,e>")).ds(0)
x=this.a.d
if(w.cB(0,x.ge0(x)))x.a3(0)
else{x.a3(0)
x.v(0,w)}},
$S:0}
B.czY.prototype={
$1(d){return d.a},
$S:708}
B.cA0.prototype={
$1(d){return this.a.d.k(0,d.a)},
$S:224}
B.cA2.prototype={
$1(d){return d.d===this.a.b},
$S:224}
B.cA3.prototype={
$0(){var x,w=this.a
w.a.toString
x=$.dfz()
return x.yy(this.b,A.cu(w.d,y.N))},
$S:0}
B.cA4.prototype={
$2(d,e){var x,w=null,v=this.a.Q[e]
switch(v.c){case"success":x=C.bQ
break
case"error":x=C.cr
break
case"skip":x=C.a0
break
default:x=C.aa
break}return new A.z(C.t8,A.f8(A.bZ(A.a([A.bZ(w,w,w,w,w,w,w,w,w,C.c1,"["+v.a+"] "),A.bZ(w,w,w,w,w,w,w,w,w,w,v.b)],y.R),w,w,w,w,w,w,w,w,w,w),w,w,w,A.ae(w,w,x,w,w,w,w,w,"monospace",w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w),w)},
$S:136}
B.czV.prototype={
$1(d){return d.a},
$S:708}
B.czW.prototype={
$0(){var x=this.a
return x.l(new B.czU(x,this.b,this.c))},
$S:0}
B.czU.prototype={
$0(){var x=this.c,w=this.a.d
if(this.b)w.ob(x)
else w.v(0,x)},
$S:0}
B.czX.prototype={
$0(){var x=this.a
return x.l(new B.czT(x,this.b,this.c))},
$S:0}
B.czT.prototype={
$0(){var x=this.a.d,w=this.b,v=this.c
if(x.k(0,w[v].a))x.H(0,w[v].a)
else x.E(0,w[v].a)},
$S:0}
B.c_C.prototype={
$0(){},
$S:0};(function aliases(){var x=B.aiU.prototype
x.b0W=x.p
x=B.aik.prototype
x.b0f=x.p})();(function installTearOffs(){var x=a._static_1,w=a.installStaticTearOff,v=a.installInstanceTearOff,u=a._instance_0u,t=a._instance_1u
x(B,"dmF","dLb",14)
x(B,"e7V","b2P",15)
x(B,"e7W","b2R",16)
w(B,"e7X",4,null,["$4"],["b2T"],17,0)
w(B,"e7Y",4,null,["$4"],["b2U"],18,0)
var s
v(s=B.ag0.prototype,"gbFv",0,0,null,["$1","$0"],["aF1","aF0"],4,0,0)
u(s,"gbhR","Nm",5)
u(B.aon.prototype,"gbYZ","hB",1)
t(s=B.abU.prototype,"gbwv","bww",10)
t(s,"gbwx","bwy",11)
t(s,"gbwt","bwu",12)
t(s,"gbqI","bqJ",13)
u(s,"gYQ","bmG",1)
u(s,"gYV","boe",1)
u(s,"gayE","bps",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a_,[B.l6,B.oZ,B.yf,B.DO,B.fK,B.a0l,B.anB,B.b7h,B.a35,B.Em,B.aon])
w(A.kD,[B.aT7,B.aT8,B.aT9,B.dcm,B.dcn,B.dco,B.dcp,B.dcw,B.dcu,B.dcv,B.dcq,B.dcr,B.d5d,B.d5e,B.cBC,B.cBK,B.cBL,B.cBM,B.dd6,B.b2V,B.b2W,B.b2X,B.b2Y,B.b2Q,B.b2S,B.cA5,B.cA_,B.czY,B.cA0,B.cA2,B.czV])
w(A.oI,[B.dcs,B.dct,B.dcl,B.cBJ,B.cBH,B.cA4])
w(A.nJ,[B.d5f,B.bIL,B.cBE,B.cBF,B.cBG,B.cBB,B.cBD,B.cBA,B.cBI,B.bVy,B.bVx,B.bVw,B.cA1,B.czZ,B.cA3,B.czW,B.czU,B.czX,B.czT,B.c_C])
w(A.ak,[B.a9p,B.ahm,B.aEi])
w(A.a9,[B.Gx,B.NT,B.Gw,B.Ke])
w(A.ad,[B.aiU,B.aDa,B.aLx,B.aik])
v(B.ag0,B.aiU)
v(B.aGi,A.Jj)
v(B.abU,B.aik)
v(B.abt,A.NK)
x(B.aiU,A.eb)
x(B.aik,A.hW)})()
A.qQ(b.typeUniverse,JSON.parse('{"NT":{"a9":[],"n":[]},"a9p":{"ak":[],"n":[]},"Gx":{"a9":[],"n":[]},"ag0":{"ad":["Gx"]},"aGi":{"b6":[]},"aDa":{"ad":["NT"]},"ahm":{"ak":[],"n":[]},"Gw":{"a9":[],"n":[]},"aLx":{"ad":["Gw"]},"Ke":{"a9":[],"n":[]},"abU":{"ad":["Ke"]},"aEi":{"ak":[],"n":[]}}'))
var y=(function rtii(){var x=A.av
return{J:x("l6"),A:x("anB"),S:x("J<DO>"),d:x("J<l6>"),T:x("J<a0l>"),R:x("J<jE>"),a:x("J<oZ>"),n:x("J<yf>"),v:x("J<hD>"),g:x("J<ni>"),s:x("J<e>"),o:x("J<bj>"),p:x("J<n>"),z:x("ca<ad<a9>>"),C:x("K<l6>"),j:x("K<@>"),K:x("a35"),P:x("a4<e,@>"),f:x("a4<@,@>"),h:x("a4<e,ch<e>>"),e:x("a1<e,e>"),w:x("kl"),q:x("t"),X:x("yr"),V:x("uh"),F:x("BS"),x:x("as"),Q:x("ch<e>"),N:x("e"),L:x("bf<t>"),t:x("bf<Z>"),m:x("hh<Em>"),O:x("T<DO>"),U:x("T<e>"),B:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aMM=new A.A(0.30196078431372547,0.1411764705882353,0.1411764705882353,0.1411764705882353,C.p)
D.aD7=new A.q(D.aMM,null,C.H0,null,null,null,C.k)
D.aMo=new A.A(0.5019607843137255,0.2,0.2,0.2,C.p)
D.aUN=new A.h3(1,null,null,null,D.aMo,null)
D.aY6=new A.L(20,0,20,24)
D.aYe=new A.L(20,12,20,0)
D.aYM=new A.L(240,240,240,240)
D.aZm=new A.L(32,0,32,0)
D.a6Z=x([],A.av("J<a35>"))
D.b_1=new B.Em(!1,"","","",0,0,0,0,0,0,0,D.a6Z)
D.dHS=new A.y("Selecione as leis",null,C.kE,null,null,null,C.u,null,1,null,null)
D.b0g=new A.aN(1,C.P,D.dHS,null)
D.b6l=new A.S(C.YR,16,null,null,null,null)
D.b8l=new A.S(C.hc,20,C.o,null,null,null)
D.b3e=new A.a5(58240,"MaterialIcons",!1)
D.b9M=new A.S(D.b3e,40,C.UV,null,null,null)
D.bcV=new A.S(C.dk,16,null,null,null,null)
D.bDA=x(["explicacao","exemplo","termos","sugerir_perguntas"],y.s)
D.aS5=new B.fK("1","2","A lei anterior do art. 1\xba encontra no art. 2\xba a regra da lei penal no tempo e da lei posterior mais ben\xe9fica.")
D.aRW=new B.fK("1","3","A lei excepcional ou tempor\xe1ria \xe9 a exce\xe7\xe3o que continua valendo para o fato praticado durante a vig\xeancia dela.")
D.aRI=new B.fK("1","12","A legalidade do art. 1\xba tamb\xe9m vale para a lei especial, que recebe as regras gerais do C\xf3digo.")
D.aRX=new B.fK("1","14","S\xf3 h\xe1 crime consumado ou tentado quando os elementos da defini\xe7\xe3o legal anterior se re\xfanem.")
D.aRP=new B.fK("2","3","Os dois tratam da lei no tempo: o art. 2\xba beneficia com a lei nova melhor e o art. 3\xba preserva a lei tempor\xe1ria.")
D.aRR=new B.fK("2","4","Para saber qual lei vale no tempo, o art. 4\xba fixa o momento do crime na a\xe7\xe3o ou omiss\xe3o.")
D.aRS=new B.fK("3","4","O fato precisa ter sido praticado durante a vig\xeancia da lei tempor\xe1ria, e o art. 4\xba diz quando o crime se considera praticado.")
D.aSc=new B.fK("4","6","Tempo e lugar do crime andam juntos: o art. 4\xba fixa o quando e o art. 6\xba fixa o onde.")
D.aS0=new B.fK("4","13","O resultado pode vir depois da a\xe7\xe3o, e o art. 13 decide se esse resultado \xe9 imput\xe1vel a quem agiu.")
D.aRN=new B.fK("4","14","O momento da a\xe7\xe3o importa para separar execu\xe7\xe3o, tentativa e consuma\xe7\xe3o.")
D.aRY=new B.fK("5","6","A territorialidade do art. 5\xba depende do lugar do crime definido no art. 6\xba.")
D.aS4=new B.fK("5","7","O art. 5\xba \xe9 a regra do territ\xf3rio e o art. 7\xba lista quando a lei brasileira alcan\xe7a crime no estrangeiro.")
D.aS7=new B.fK("5","8","Quando a lei brasileira alcan\xe7a fato com pena j\xe1 cumprida fora, o art. 8\xba manda atenuar ou computar.")
D.aS1=new B.fK("5","9","A senten\xe7a estrangeira pode produzir efeitos no Brasil quando a lei brasileira tamb\xe9m alcan\xe7a o caso.")
D.aRM=new B.fK("6","7","Se o lugar do crime \xe9 o estrangeiro, quem decide o alcance da lei brasileira \xe9 o art. 7\xba.")
D.aRQ=new B.fK("7","8","Crime no estrangeiro alcan\xe7ado pelo art. 7\xba pode j\xe1 ter pena cumprida l\xe1 fora, tratada no art. 8\xba.")
D.aRU=new B.fK("7","9","Extraterritorialidade e senten\xe7a estrangeira tratam do mesmo fato julgado ou pun\xedvel fora do Brasil.")
D.aS_=new B.fK("8","9","Pena cumprida e senten\xe7a estrangeira s\xe3o os dois efeitos do julgamento fora do Brasil dentro do pa\xeds.")
D.aRZ=new B.fK("10","11","Prazo e fra\xe7\xe3o de pena s\xe3o contas do tempo: o art. 10 conta o prazo e o art. 11 despreza a fra\xe7\xe3o.")
D.aSd=new B.fK("10","16","O arrependimento posterior tem prazo at\xe9 o recebimento da den\xfancia ou da queixa, contado pela regra do art. 10.")
D.aSe=new B.fK("11","14","A redu\xe7\xe3o da tentativa gera fra\xe7\xe3o de pena, e o art. 11 diz quais fra\xe7\xf5es n\xe3o entram na conta.")
D.aRV=new B.fK("11","16","A redu\xe7\xe3o do arrependimento posterior tamb\xe9m passa pela regra das fra\xe7\xf5es n\xe3o comput\xe1veis.")
D.aRT=new B.fK("12","18","As regras gerais do C\xf3digo, como dolo e culpa do art. 18, valem para a lei especial sem disposi\xe7\xe3o diversa.")
D.aSf=new B.fK("13","14","Sem rela\xe7\xe3o de causalidade com o resultado, n\xe3o se fecha o crime consumado do art. 14.")
D.aSb=new B.fK("13","15","Impedir o resultado no arrependimento eficaz corta a imputa\xe7\xe3o que o art. 13 ligaria ao agente.")
D.aS6=new B.fK("13","18","Causa do resultado e dolo ou culpa decidem juntos se o resultado \xe9 imput\xe1vel.")
D.aS8=new B.fK("13","19","Resultado que agrava a pena s\xf3 \xe9 imputado a quem o causou ao menos culposamente.")
D.aRL=new B.fK("14","15","Desistir na execu\xe7\xe3o ou impedir o resultado separa a tentativa pun\xedvel dos atos j\xe1 praticados.")
D.aSg=new B.fK("14","17","A tentativa do art. 14 n\xe3o se pune quando o crime imposs\xedvel do art. 17 aparece.")
D.aSa=new B.fK("14","18","Consuma\xe7\xe3o e tentativa dependem do dolo ou da culpa com que o agente atuou.")
D.aRK=new B.fK("15","16","Desist\xeancia e arrependimento eficaz v\xeam antes do resultado, arrependimento posterior vem depois dele.")
D.aRJ=new B.fK("16","20","Reparar o dano reduz a pena, mas erro sobre elemento do tipo pode excluir o dolo antes disso.")
D.aS3=new B.fK("17","20","Meio ineficaz, objeto impr\xf3prio e erro sobre elemento do tipo s\xe3o caminhos diferentes para n\xe3o punir como crime consumado.")
D.aS2=new B.fK("18","19","O resultado agravante exige ao menos culpa, ligando dolo e culpa do art. 18 \xe0 agrava\xe7\xe3o do art. 19.")
D.aRO=new B.fK("18","20","Erro sobre elemento do tipo exclui o dolo e pode deixar s\xf3 a culpa, se prevista em lei.")
D.aS9=new B.fK("19","20","Agrava\xe7\xe3o pelo resultado e erro sobre o tipo decidem at\xe9 onde a culpa do agente alcan\xe7a.")
D.bP0=x([D.aS5,D.aRW,D.aRI,D.aRX,D.aRP,D.aRR,D.aRS,D.aSc,D.aS0,D.aRN,D.aRY,D.aS4,D.aS7,D.aS1,D.aRM,D.aRQ,D.aRU,D.aS_,D.aRZ,D.aSd,D.aSe,D.aRV,D.aRT,D.aSf,D.aSb,D.aS6,D.aS8,D.aRL,D.aSg,D.aSa,D.aRK,D.aRJ,D.aS3,D.aS2,D.aRO,D.aS9],A.av("J<fK>"))
D.de9=new A.bj("Este mapa mostra como os artigos desta lei ",null,null,C.a5,null,null,null,null,null,null,null)
D.deA=new A.bj("se citam entre si",null,null,C.a5,null,null,null,null,null,null,C.eb)
D.df5=new A.bj(". Cada ponto \xe9 um artigo e as setas mostram refer\xeancias cruzadas. Toque em qualquer artigo para ver os detalhes da conex\xe3o.",null,null,C.a5,null,null,null,null,null,null,null)
D.bQF=x([D.de9,D.deA,D.df5],y.R)
D.e2q=new B.ahm("Este artigo n\xe3o cita outros dispositivos.",null)
D.bWo=x([D.e2q],y.p)
D.MB=x([],y.d)
D.e2r=new B.ahm("Nenhum artigo cita este dispositivo.",null)
D.c0R=x([D.e2r],y.p)
D.cYu=new A.Y("Constitui\xe7\xe3o","constituicao")
D.cVI=new A.Y("C\xf3digos","codigo")
D.cVC=new A.Y("Estatutos","estatuto")
D.cZ6=new A.Y("Leis Especiais","lei-especial")
D.cVO=new A.Y("Previdenci\xe1rio","previdenciario")
D.a9m=x([D.cYu,D.cVI,D.cVC,D.cZ6,D.cVO],A.av("J<+(e,e)>"))
D.cBE={"1":0,"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"8":7,"9":8,"10":9,"11":10,"12":11,"13":12,"14":13,"15":14,"16":15,"17":16,"18":17,"19":18,"20":19}
D.Dz=new A.V(D.cBE,["Anterioridade da Lei","Lei penal no tempo","Lei excepcional ou tempor\xe1ria","Tempo do crime","Territorialidade","Lugar do crime","Extraterritorialidade","Pena cumprida no estrangeiro","Efic\xe1cia de senten\xe7a estrangeira","Contagem de prazo","Fra\xe7\xf5es n\xe3o comput\xe1veis da pena","Legisla\xe7\xe3o especial","Rela\xe7\xe3o de causalidade","Crime consumado e tentado","Desist\xeancia volunt\xe1ria e arrependimento eficaz","Arrependimento posterior","Crime imposs\xedvel","Crime doloso e culposo","Agrava\xe7\xe3o pelo resultado","Erro sobre elementos do tipo"],A.av("V<e,e>"))
D.daX=new A.a2(24,24,C.a_6,null)
D.db1=new A.a2(32,32,C.Lv,null)
D.de2=new A.bj(" \xe0 direita. Toque em um artigo ligado para ver o motivo da conex\xe3o.",null,null,C.a5,null,null,null,null,null,null,null)
D.dee=new A.bj(" faz refer\xeancia direta ao ",null,null,C.a5,null,null,null,null,null,null,null)
D.def=new A.bj(", ",null,null,C.a5,null,null,null,null,null,null,null)
D.dep=new A.bj(" \xe0 esquerda e ",null,null,C.a5,null,null,null,null,null,null,null)
D.ap7=new A.bj("O ",null,null,C.a5,null,null,null,null,null,null,null)
D.dez=new A.bj("quem cita ele",null,null,C.a5,null,null,null,null,null,null,C.eb)
D.deL=new A.bj(" menciona o ",null,null,C.a5,null,null,null,null,null,null,null)
D.deV=new A.bj("quem ele cita",null,null,C.a5,null,null,null,null,null,null,C.eb)
D.df_=new A.bj("Artigo: ",null,null,C.a5,null,null,null,null,null,null,null)
D.aPM=new A.A(0.7019607843137254,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dhq=new A.m(!0,D.aPM,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Vt=new A.A(0.6,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dik=new A.m(!0,D.Vt,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dj1=new A.m(!0,C.aa,null,null,null,null,20,C.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dj7=new A.m(!0,C.a0,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aLK=new A.A(0.6,0.9921568627450981,0.8784313725490196,0.2784313725490196,C.p)
D.djB=new A.m(!0,C.aa,D.aLK,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Ve=new A.A(0.8,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dkH=new A.m(!0,D.Ve,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dl0=new A.m(!0,C.o,null,null,null,null,16,C.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dof=new A.m(!0,D.Vt,null,null,null,null,12,null,C.bk,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.drn=new A.m(!0,C.aa,null,null,null,null,null,C.aC,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dxs=new A.y("Trecho da men\xe7\xe3o:",null,C.qS,null,null,null,null,null,null,null,null)
D.dye=new A.y("\ud83d\udca1 O que isso significa?",null,C.apA,null,null,null,null,null,null,null,null)
D.dAV=new A.y("Log de atividade",null,C.arn,null,null,null,null,null,null,null,null)
D.djW=new A.m(!0,D.Ve,null,null,null,null,14,C.aC,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dCk=new A.y("Nenhuma conex\xe3o encontrada",null,D.djW,null,null,null,null,null,null,null,null)
D.dDr=new A.y("Parar",null,null,null,null,null,null,null,null,null,null)
D.dHQ=new A.y("Gera\xe7\xe3o restrita a conta administrativa, igual ao acesso pelas Fun\xe7\xf5es do admin em Estudos Jur\xeddicos.",null,C.bo,null,null,null,null,null,null,null,null)
D.dXQ=new B.a9p("Gerar Explica\xe7\xf5es (IA)","IA gera explica\xe7\xf5es artigo por artigo",null,null)
D.z9=new B.abt(0,"pan")
D.G5=new B.abt(1,"scale")
D.e_0=new B.abt(2,"rotate")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"elm","dJb",()=>A.P("art(?:igo)?\\.?\\s*(\\d+[\\.\\d]*(?:-[A-Z])?(?:\xba|\xb0)?)",!1,!1,!1,!1))
x($,"eeP","dfz",()=>{var w=A.GV(D.b_1)
return new B.aon(B.e7V(),B.e7W(),B.e7X(),B.e7Y(),w)})})()};
(a=>{a["5a+kaVd4XKlRy8p9YEsR3532Z7g="]=a.current})($__dart_deferred_initializers__);