((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
OP(d){var x=d==null?null:C.b.u(J.a_(d))
return x==null?"":x},
dKy(d,e,f,g,h){return new B.l2(f,d,h,g,e)},
dKA(d){return B.dKz(d)},
dKz(d){var x,w,v=new B.aSZ(),u=J.N(d),t=u.h(d,"numero")
if(t==null)t=u.h(d,"artigo")
t=B.OP(t==null?u.h(d,"numero_artigo"):t)
x=B.OP(u.h(d,"caput"))
w=u.h(d,"texto")
return new B.l2(t,x,B.OP(w==null?u.h(d,"conteudo"):w),v.$1(u.h(d,"paragrafos")),v.$1(u.h(d,"incisos")))},
dPV(d,e,f,g,h,i){return new B.oU(e,f,g,i,h,d)},
dCU(d){var x=C.b.cE(d,A.P("^art\\.?\\s*",!1,!1,!1,!1),""),w=A.P("[\xba\xb0]",!0,!1,!1,!1)
return C.b.u(A.a6(x,w,""))},
e63(d){var x,w,v,u,t,s,r=A.a([],y.s)
for(x=$.dIA().iR(0,d),x=new A.no(x.a,x.b,x.c),w=y.F;x.t();){v=x.d
u=(v==null?w.a(v):v).b[1]
u.toString
t=A.P("[\xba\xb0]",!0,!1,!1,!1)
u=A.a6(u,t,"")
t=A.P("\\.+$$",!0,!1,!1,!1)
s=A.a6(u,t,"")
if(!C.c.k(r,s))r.push(s)}return r},
dDV(d,e){var x,w,v,u,t,s=A.P("art(?:igo)?\\.?\\s*"+A.P5(e)+"[\xba\xb0]?",!1,!1,!1,!1).bJ(d)
if(s==null)return""
x=Math.max(0,s.b.index-60)
w=d.length
v=Math.min(w,s.gcI(0)+60)
u=C.b.Y(d,x,v)
t=x>0?"\u2026":""
w=v<w?"\u2026":""
return t+u+w},
e8T(b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5="^art\\.?\\s*",b6=y.N,b7=A.C(b6,y.J),b8=A.C(b6,b6)
if(c1)for(x=D.DB.gbO(D.DB),x=x.gP(x);x.t();){w=x.gC(x)
v=w.a
u=A.eK(v,b4,b4)<=9?"\xba":""
w=w.b
b7.l(0,v,new B.l2("Art. "+v+u,w,w,C.t,C.t))
b8.l(0,v,b7.h(0,v).a)}for(x=J.ag(b9);x.t();){w=x.gC(x)
v=w.a
u=A.P(b5,!1,!1,!1,!1)
u=A.fI(v,u,"",0)
t=A.P("[\xba\xb0]",!0,!1,!1,!1)
s=C.b.u(A.a6(u,t,""))
if(s.length!==0){u=A.P("^\\d",!0,!1,!1,!1)
u=!u.b.test(s)}else u=!0
if(u)continue
r=b7.h(0,s)
if(r==null||w.c.length>r.c.length)b7.l(0,s,w)
b8.l(0,s,C.b.R(v,"Art")?v:"Art. "+s)}q=c0==null?b4:B.dCU(c0)
p=A.a([],y.S)
o=A.aw(b6)
for(x=new A.eJ(b7,b7.r,b7.e),w=y.s,v=y.U;x.t();){u=x.d
t=u.a
n=A.P(b5,!1,!1,!1,!1)
t=A.fI(t,n,"",0)
n=A.P("[\xba\xb0]",!0,!1,!1,!1)
m=C.b.u(A.a6(t,n,""))
for(u=B.e63(new A.U(A.a([u.c,u.b],w),new B.dbP(),v).a4(0,"\n")),t=u.length,l=0;l<u.length;u.length===t||(0,A.I)(u),++l){k=u[l]
if(k!==m&&b7.U(0,k)){p.push(new B.DH(m,k,""))
o.v(0,A.a([m,k],w))}}}if(c1)for(l=0;l<36;++l){j=D.bOB[l]
if(!C.c.aX(p,new B.dbQ(j)))p.push(new B.DH(j.a,j.b,j.c))
o.v(0,A.a([j.a,j.b],w))}i=A.aw(b6)
x=q==null
v=!x
if(v){i.E(0,q)
for(u=p.length,l=0;l<p.length;p.length===u||(0,A.I)(p),++l){h=p[l]
t=h.a
if(t===q)i.E(0,h.b)
if(h.b===q)i.E(0,t)}}else if(c1)i.v(0,D.DB.gbS(D.DB))
else i.v(0,o)
g=new B.dbV()
u=i.$ti.i("U<1>")
f=A.B(new A.U(i,b7.gjg(b7),u),u.i("D.E"))
C.c.bG(f,g)
u=y.O
t=u.i("D.E")
if(x)e=A.B(new A.U(p,new B.dbR(i),u),t)
else e=A.B(new A.U(p,new B.dbS(q),u),t)
d=new B.dbW(b8,q)
a0=A.a([],y.n)
if(v&&b7.U(0,q)){x=A.aw(b6)
for(v=e.length,l=0;u=e.length,l<u;e.length===v||(0,A.I)(e),++l){h=e[l]
if(h.b===q)x.E(0,h.a)}v=A.aw(b6)
for(l=0;l<e.length;e.length===u||(0,A.I)(e),++l){h=e[l]
if(h.a===q)v.E(0,h.b)}u=x.n6(0,v)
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
w=new B.dbO(new B.dbZ(Math.max(a2.length,Math.max(x.length,a3.length))),a0,d)
w.$2(a2,12)
w.$2(x,142)
w.$2(a3,272)}else{a4=Math.max(1,Math.min(3,C.l.fU(Math.sqrt(f.length))))
for(a5=0;a5<f.length;++a5)a0.push(d.$2(f[a5],new A.t(C.m.a1(a5,a4)*160+20,C.m.kO(a5,a4)*80+20)))}a6=new B.dbX()
a7=A.C(b6,y.A)
for(b6=f.length,x=y.T,l=0;l<f.length;f.length===b6||(0,A.I)(f),++l){a8=f[l]
w=b7.h(0,a8)
w.toString
v=b8.h(0,a8)
if(v==null)v="Art. "+a8
u=A.a([],x)
for(t=C.c.gP(e),n=new A.jn(t,new B.dbT(a8));n.t();){a9=t.gC(0)
b0=a9.a
b1=b8.h(0,b0)
if(b1==null)b1="Art. "+b0
b2=b7.h(0,b0)
if((b2==null?b4:b2.b.length!==0)===!0)b2=b7.h(0,b0).b
else{b2=b7.h(0,b0)
b2=b2==null?b4:b2.c
b2=B.dA0(b2==null?"":b2)}a9=a9.c
if(!(a9.length!==0)){a9=b7.h(0,b0)
a9.toString
a9=B.dDV(a6.$1(a9),a8)}u.push(new B.a0b(b0,b1,b2,a9))}t=A.a([],x)
for(n=C.c.gP(e),a9=new A.jn(n,new B.dbU(a8));a9.t();){b0=n.gC(0)
b1=b0.b
b2=b8.h(0,b1)
if(b2==null)b2="Art. "+b1
b3=b7.h(0,b1)
if((b3==null?b4:b3.b.length!==0)===!0)b3=b7.h(0,b1).b
else{b3=b7.h(0,b1)
b3=b3==null?b4:b3.c
b3=B.dA0(b3==null?"":b3)}b0=b0.c
t.push(new B.a0b(b1,b2,b3,b0.length!==0?b0:B.dDV(a6.$1(w),b1)))}a7.l(0,a8,new B.ano(a8,v,u,t))}return new B.b78(a0,e,a7)},
dA0(d){return new A.a1(A.a(d.split("\n"),y.s),new B.d4J(),y.e).f3(0,new B.d4K(),new B.d4L())},
aQg(d){return B.e4l(d)},
e4l(d){var x=0,w=A.k(y.C),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aQg=A.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=D.MC
x=1
break}m=$.b9().b
m===$&&A.c()
s=m
u=4
r=A.a([],y.d)
q=0,m=y.P
case 7:if(!(q<2000)){x=9
break}x=10
return A.b(s.a2(d).aQ(0,"numero,caput,texto,paragrafos,incisos").vQ(q,q+999).aV(0,C.hB),$async$aQg)
case 10:p=f
o=J.dk(p,m)
l=o
J.ej(r,new A.a1(l,B.dm4(),A.ez(l).i("a1<aL.E,l2>")))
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
return A.b(s.a2(d).aQ(0,"*").bX(500).aV(0,C.hB),$async$aQg)
case 11:p=f
n=p
m=J.dk(n,y.P)
l=A.G(m).i("a1<aL.E,l2>")
m=A.B(new A.a1(m,B.dm4(),l),l.i("ao.E"))
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$aQg,w)},
dUZ(d,e,f,g,h){return new B.Gq(f,h,g,d,e,null)},
dD_(d){var x,w,v=A.a([],y.a)
for(x=A.R(d).i("U<1>"),w=0;w<5;++w)C.c.v(v,new A.U(d,new B.dcy(D.a9q[w]),x))
return v},
dOe(d){var x,w
if(d instanceof A.re){x=d.b
if(y.f.b(x)&&J.w(x,"error")!=null)return A.l(J.w(x,"error"))
w=d.c
return w==null?"Erro "+d.a:w}if(d instanceof A.BG)return d.a
return C.b.cE(A.l(d),"Bad state: ","")},
b2G(d){return B.dOa(d)},
dOa(d){var x=0,w=A.k(y.C),v,u,t,s,r,q,p,o
var $async$b2G=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:p=$.b9().b
p===$&&A.c()
u=A.a([],y.d)
t=d.e,s=y.P,r=0
case 3:if(!(r<2000)){x=5
break}o=J
x=6
return A.b(p.a2(t).aQ(0,"numero,caput,texto,incisos,paragrafos").vQ(r,r+999).aV(0,C.hB),$async$b2G)
case 6:q=o.dk(f,s)
C.c.v(u,new A.a1(q,B.dm4(),A.G(q).i("a1<aL.E,l2>")).bC(0,new B.b2H()))
if(q.gD(q)<1000){x=5
break}case 4:r+=1000
x=3
break
case 5:v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b2G,w)},
b2I(d){return B.dOb(d)},
dOb(d){var x=0,w=A.k(y.h),v,u,t,s,r,q,p,o,n,m,l,k
var $async$b2I=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:n=$.b9().b
n===$&&A.c()
u=y.N
t=y.B
s=A.C(u,y.Q)
m=r=y.j
l=J
k=r
x=3
return A.b(n.nc("contar_cache_por_lei",A.W(["p_tabela",d.e],u,t),t).aV(0,C.hB),$async$b2I)
case 3:m,t=l.dk(k.a(f),y.P),n=A.G(t),t=new A.aX(t,t.gD(t),n.i("aX<aL.E>")),n=n.i("aL.E")
case 4:if(!t.t()){x=5
break}q=t.d
if(q==null)q=n.a(q)
p=J.N(q)
o=p.h(q,"modos_cached")
q=p.h(q,"artigo_numero")
q=q==null?null:C.b.u(J.a_(q))
if(q==null)q=""
s.l(0,q,r.b(o)?J.br(o,new B.b2J(),u).ds(0):A.aw(u))
x=4
break
case 5:v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b2I,w)},
b2K(d,e,f,g){return B.dOc(d,e,f,g)},
dOc(d,e,f,g){var x=0,w=A.k(y.N),v,u,t,s,r,q
var $async$b2K=A.f(function(h,i){if(h===1)return A.h(i,w)
for(;;)switch(x){case 0:q=$.b9().b
q===$&&A.c()
u=q.gaN().e.a
if(u==null)throw A.r(A.aK("Entre na sua conta para gerar explica\xe7\xf5es."))
q=q.ax
q===$&&A.c()
t=y.N
s=A.W(["Authorization","Bearer "+u.c],t,t)
x=3
return A.b(q.kw("assistente-juridica",A.W(["mode",d,"artigoTexto",e,"artigoNumero",f,"leiNome",g],t,t),s).aV(0,C.Ji),$async$b2K)
case 3:r=i.a
if(y.f.b(r)){q=J.N(r)
if(q.h(r,"error")!=null)throw A.r(A.aK(A.l(q.h(r,"error"))))
v=B.OP(q.h(r,"reply"))
x=1
break}v=""
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b2K,w)},
b2L(d,e,f,g){return B.dOd(d,e,f,g)},
dOd(d,e,f,g){var x=0,w=A.k(y.H),v,u
var $async$b2L=A.f(function(h,i){if(h===1)return A.h(i,w)
for(;;)switch(x){case 0:u=$.b9().b
u===$&&A.c()
v=y.N
x=2
return A.b(u.a2("artigo_ai_cache").er(0,A.W(["tabela_codigo",d.e,"numero_artigo",e,"tipo",f,"conteudo",g],v,v)).aV(0,C.hB),$async$b2L)
case 2:return A.i(null,w)}})
return A.j($async$b2L,w)},
dUY(d){return new B.Gp(d,null)},
l2:function l2(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aSZ:function aSZ(){},
aT_:function aT_(){},
aT0:function aT0(){},
oU:function oU(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
y6:function y6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
DH:function DH(d,e,f){this.a=d
this.b=e
this.c=f},
fK:function fK(d,e,f){this.a=d
this.b=e
this.c=f},
a0b:function a0b(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ano:function ano(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
b78:function b78(d,e,f){this.a=d
this.b=e
this.c=f},
dbP:function dbP(){},
dbQ:function dbQ(d){this.a=d},
dbV:function dbV(){},
dbR:function dbR(d){this.a=d},
dbS:function dbS(d){this.a=d},
dbW:function dbW(d,e){this.a=d
this.b=e},
dbZ:function dbZ(d){this.a=d},
dbO:function dbO(d,e,f){this.a=d
this.b=e
this.c=f},
dbX:function dbX(){},
dbY:function dbY(){},
dbT:function dbT(d){this.a=d},
dbU:function dbU(d){this.a=d},
d4J:function d4J(){},
d4K:function d4K(){},
d4L:function d4L(){},
a9c:function a9c(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bIB:function bIB(d){this.a=d},
Gq:function Gq(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
afN:function afN(d,e){var _=this
_.d=!0
_.e=null
_.f=!1
_.r=null
_.w=$
_.x=!0
_.ci$=d
_.aA$=e
_.c=_.a=null},
cBb:function cBb(d,e){this.a=d
this.b=e},
cBc:function cBc(d,e,f){this.a=d
this.b=e
this.c=f},
cBd:function cBd(d){this.a=d},
cB8:function cB8(d,e){this.a=d
this.b=e},
cB9:function cB9(d){this.a=d},
cBa:function cBa(d){this.a=d},
cB7:function cB7(d){this.a=d},
cBh:function cBh(){},
cBi:function cBi(){},
cBg:function cBg(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cBj:function cBj(d,e){this.a=d
this.b=e},
cBe:function cBe(d,e,f){this.a=d
this.b=e
this.c=f},
cBf:function cBf(d,e){this.a=d
this.b=e},
aG6:function aG6(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
NE:function NE(d,e){this.c=d
this.a=e},
aCZ:function aCZ(){this.d="citado-por"
this.c=this.a=null},
bVo:function bVo(d){this.a=d},
bVn:function bVn(d,e){this.a=d
this.b=e},
bVm:function bVm(d,e){this.a=d
this.b=e},
ah8:function ah8(d,e){this.c=d
this.a=e},
dcy:function dcy(d){this.a=d},
a2W:function a2W(d,e,f){this.a=d
this.b=e
this.c=f},
Ei:function Ei(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aoa:function aoa(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=!1},
b2M:function b2M(){},
b2N:function b2N(d){this.a=d},
b2O:function b2O(d){this.a=d},
b2P:function b2P(){},
b2H:function b2H(){},
b2J:function b2J(){},
Gp:function Gp(d,e){this.c=d
this.a=e},
aLm:function aLm(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
czD:function czD(d,e){this.a=d
this.b=e},
czx:function czx(d){this.a=d},
czz:function czz(d,e){this.a=d
this.b=e},
czw:function czw(d,e){this.a=d
this.b=e},
czv:function czv(){},
czy:function czy(d){this.a=d},
czA:function czA(d){this.a=d},
czB:function czB(d,e){this.a=d
this.b=e},
czC:function czC(d){this.a=d},
czs:function czs(){},
czt:function czt(d,e,f){this.a=d
this.b=e
this.c=f},
czr:function czr(d,e,f){this.a=d
this.b=e
this.c=f},
czu:function czu(d,e,f){this.a=d
this.b=e
this.c=f},
czq:function czq(d,e,f){this.a=d
this.b=e
this.c=f},
aiG:function aiG(){},
b9b(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.ah(0,e)
w=f.ah(0,e)
return e.ae(0,w.oo(A.at(x.t1(w)/t,0,1)))},
dPz(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.ah(0,q),o=e.b,n=o.ah(0,q),m=e.d,l=m.ah(0,q),k=p.t1(n),j=n.t1(n),i=p.t1(l),h=l.t1(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.b9b(d,q,o),B.b9b(d,o,x),B.b9b(d,x,m),B.b9b(d,m,q)]
v=A.dI()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.b7()},
dzf(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dAC(d,e){var x,w,v,u,t,s,r=new A.cC(new Float64Array(16))
r.bI(d)
r.km(r)
x=e.a
w=e.b
v=new A.d8(new Float64Array(3))
v.e3(x,w,0)
v=r.kH(v)
u=e.c
t=new A.d8(new Float64Array(3))
t.e3(u,w,0)
t=r.kH(t)
w=e.d
s=new A.d8(new Float64Array(3))
s.e3(u,w,0)
s=r.kH(s)
u=new A.d8(new Float64Array(3))
u.e3(x,w,0)
u=r.kH(u)
x=new A.d8(new Float64Array(3))
x.bI(v)
w=new A.d8(new Float64Array(3))
w.bI(t)
v=new A.d8(new Float64Array(3))
v.bI(s)
t=new A.d8(new Float64Array(3))
t.bI(u)
return new A.L4(x,w,v,t)},
dz3(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.I,w=0;w<4;++w){v=r[w]
u=B.dPz(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.t(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.t(x.a,t)}return B.dla(x)},
dla(d){return new A.t(A.d9i(C.l.aR(d.a,9)),A.d9i(C.l.aR(d.b,9)))},
e_M(d,e){if(d.q(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.G:C.E},
K1:function K1(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
abH:function abH(d,e,f,g){var _=this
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
c_s:function c_s(){},
aE6:function aE6(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
abg:function abg(d,e){this.a=d
this.b=e},
ai6:function ai6(){}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[6],B)
D=c[11]
E=c[9]
B.l2.prototype={}
B.oU.prototype={}
B.y6.prototype={}
B.DH.prototype={}
B.fK.prototype={}
B.a0b.prototype={}
B.ano.prototype={}
B.b78.prototype={}
B.a9c.prototype={
B(d){var x=null,w=A.Q(new A.bU(C.a9,x,x,A.aN(!1,C.B,!0,x,A.au(!1,x,!0,C.yg,C.ao,!0,x,x,x,x,x,x,x,x,x,x,x,new B.bIB(d),x,x,x,x,x,x,x),C.h,C.aD,0,x,x,C.ao,x,x,C.O),x),1),v=y.p,u=A.a([A.d(this.c,x,1,C.u,x,x,C.Ft,C.L,x,x)],v),t=this.d
if(t!=null&&t.length!==0)u.push(A.d(t,x,1,C.u,x,x,C.bn,C.L,x,x))
u=A.u(u,C.j,x,C.ak,C.e,0,C.i)
t=this.e
return A.o(x,A.cl(!1,new A.b8(C.fP,new A.z(C.ca,A.H(A.a([w,new A.bW(1,C.ar,u,x),A.Q(new A.bU(C.aR,x,x,t==null?C.mU:t,x),1)],v),C.j,x,C.d,C.e,0,x,x),x),x),C.T,!0),C.h,x,x,C.kQ,x,x,x,x,x,x,x,x)}}
B.Gq.prototype={
O(){return new B.afN(null,null)}}
B.afN.prototype={
gNI(){var x,w=this,v=w.w
if(v===$){x=A.cg(null,C.iJ,null,1,null,w)
w.w!==$&&A.b_()
w.w=x
v=x}return v},
aEX(d){var x,w,v=this
if(d!=null)v.x=d
x=!0
if(v.x){w=v.c
w.toString
if(!A.a7(w,C.aQ,y.w).w.ax){x=v.c
x.toString
x=!A.m2(x).a}}if(x){x=v.gNI()
x.b2(0)
w=x.x
w===$&&A.c()
if(w===0)x.sA(0,0.25)}else{x=v.gNI()
w=x.r
if(!(w!=null&&w.a!=null))x.i6(0)}},
aEW(){return this.aEX(null)},
bf(){this.bW()
this.aEW()},
a_(){this.a6()
this.NH()},
p(){this.gNI().p()
this.b0Q()},
NH(){return this.baf()},
baf(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$NH=A.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k={}
x=3
return A.b(A.be(),$async$NH)
case 3:j=e
if(s.c!=null)s.m(new B.cBb(s,j))
r=s.a
q=r.r
if(q==null)q=D.MC
k.a=q
p=r.c
r=r.f
o=C.b.u(p==null?"":p).toUpperCase()
n=A.bp(B.dCU(r==null?"":r),null)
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
return A.b(B.aQg(r),$async$NH)
case 10:h.a=e
u=2
x=9
break
case 7:u=6
i=t.pop()
k.a=D.MC
x=9
break
case 6:x=2
break
case 9:case 5:if(s.c==null){x=1
break}s.m(new B.cBc(k,s,m))
case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$NH,w)},
Nj(){var x=0,w=A.k(y.H),v=this
var $async$Nj=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:v.m(new B.cBd(v))
x=3
return A.b(A.be(),$async$Nj)
case 3:x=2
return A.b(e.aS("String","grafo-banner-dismissed","1"),$async$Nj)
case 2:return A.i(null,w)}})
return A.j($async$Nj,w)},
b3_(d){var x=this,w=null,v=x.e,u=v==null?w:v.c.h(0,d.a)
if(u==null)return
x.m(new B.cB8(x,d))
v=x.c
v.toString
A.dj(C.F,C.A.j(0.3),new B.cB9(u),w,v,!0,!0,!0,w,w,!1,!1,y.H).fn(new B.cBa(x))},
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
if(i&&k.a.length!==0){w=C.aD.j(0.6)
r=A.p(999)
q=k.b.length
w=A.o(l,A.d(x?""+k.a.length+" arts \xb7 "+q+" conex\xf5es":""+q+" conex\xf5es",l,l,l,l,l,C.bn,l,l,l),C.h,l,l,new A.q(w,l,l,r,l,l,C.k),l,l,l,l,C.fx,l,l,l)}else w=l
r=y.p
w=A.a([new B.a9c("Grafo de Conex\xf5es",j,w,l)],r)
if(!m.f&&!m.d&&i&&k.a.length!==0){j=C.o.j(0.1)
q=A.a3(C.o.j(0.2),1)
p=A.p(12)
o=A.Q(A.f7(A.bZ(x?D.bQe:A.a([A.bZ(l,l,l,l,l,l,l,l,l,l,"Este mapa mostra s\xf3 o "+t+": "),D.de4,D.ddV,D.deq,D.ddy],y.R),l,l,l,l,l,l,l,l,l,l),l,l,l,D.dkb,l),1)
n=C.aD.j(0.6)
w.push(A.o(l,A.H(A.a([D.b80,C.W,o,A.aN(!1,C.B,!0,l,A.au(!1,l,!0,D.das,C.ao,!0,l,l,l,l,l,l,l,l,l,l,l,m.gbhD(),l,l,l,l,l,l,l),C.h,n,0,l,l,C.ao,l,l,C.O)],r),C.n,l,C.d,C.e,0,l,l),C.h,l,l,new A.q(j,l,q,p,l,l,C.k),l,l,l,C.JA,C.b4,l,l,l))}if(m.d)j=C.eE
else if(!i||k.a.length===0||s)j=new A.z(D.aZ7,A.u(A.a([D.b9r,C.x,D.dBR,C.M,A.d(x?"Este artigo n\xe3o cita outros dispositivos, ou a lei n\xe3o possui refer\xeancias cruzadas detectadas.":"O "+t+" n\xe3o cita outro artigo e nenhum artigo cita ele nas refer\xeancias detectadas.",l,l,l,l,l,C.ar4,C.L,l,l)],r),C.j,l,C.ak,C.e,0,C.i),l)
else{j=A.a([A.cX(0,m.bs1(k),l)],r)
if(m.r==null){i=C.w.j(0.9)
r=A.a3(C.a_.j(0.5),1)
q=A.p(999)
j.push(A.bb(l,A.aW(A.o(l,A.d(x?"Toque em um artigo para ver suas conex\xf5es":"Toque em um artigo ligado ao "+t,l,l,l,l,l,C.bn,l,l,l),C.h,l,l,new A.q(i,l,r,q,l,l,C.k),l,l,l,l,E.X9,l,l,l),l,l,l),l,l,0,0,12,l))}j=new A.aP(C.U,l,C.a4,C.r,j,l)}w.push(A.Q(j,1))
return A.bV(l,C.S,A.u(w,C.j,l,C.d,C.e,0,C.i),l,l,l,l)},
bs1(d){var x=d.a,w=A.R(x).i("a1<1,Z>")
return A.dv(new B.cBg(this,new A.a1(x,new B.cBh(),w).j2(0,C.oY)+180,new A.a1(x,new B.cBi(),w).j2(0,C.oY)+100,d))}}
B.aG6.prototype={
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
B.NE.prototype={
O(){return new B.aCZ()}}
B.aCZ.prototype={
B(d){var x,w,v,u,t=this,s=null,r=t.a.c,q=A.a7(d,C.Z,y.w).w,p=A.o(s,s,C.h,s,s,new A.q(C.a0.j(0.2),s,s,A.p(999),s,s,C.k),s,4,s,C.AQ,s,s,s,40),o=A.Q(A.d(r.b,s,1,C.u,s,s,D.dkv,s,s,s),1),n=C.aD.j(0.6),m=y.p
n=A.H(A.a([o,A.aN(!1,C.B,!0,s,A.au(!1,s,!0,D.dax,C.ao,!0,s,s,s,s,s,s,s,s,s,s,s,new B.bVo(d),s,s,s,s,s,s,s),C.h,n,0,s,s,C.ao,s,s,C.O)],m),C.j,s,C.d,C.e,0,s,s)
o=r.c
x=r.d
w=A.H(A.a([t.aqc("citado-por","\xc9 citado por",o.length),C.bI,t.aqc("cita","Cita",x.length)],m),C.j,s,C.d,C.e,0,s,s)
if(t.d==="citado-por")if(o.length===0)o=D.c0n
else{x=A.a([],m)
for(v=o.length,u=0;u<o.length;o.length===v||(0,A.I)(o),++u)C.c.v(x,A.a([t.ath(o[u],!0),C.x],m))
o=x}else if(x.length===0)o=D.bVW
else{o=A.a([],m)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.I)(x),++u)C.c.v(o,A.a([t.ath(x[u],!1),C.x],m))}return A.o(s,A.u(A.a([p,new A.z(D.aY_,n,s),new A.z(C.Xf,w,s),A.Q(A.bv(!0,s,o,s,s,D.aXS,s,s,C.E,!1),1)],m),C.j,s,C.d,C.e,0,C.i),C.h,s,s,C.SQ,s,q.a.b*0.8,s,s,s,s,s,s)},
aqc(d,e,f){var x=null,w=this.d===d,v=w?C.o:C.aD.j(0.5),u=A.p(12),t=A.p(12),s=f>0?" ("+f+")":""
return A.Q(A.aN(!1,C.B,!0,u,A.au(!1,t,!0,new A.z(C.i6,A.d(e+s,x,x,x,x,x,A.ae(x,x,w?C.f:C.a0,x,x,x,x,x,x,x,x,12,x,x,C.V,x,x,!0,x,x,x,x,x,x,x,x),C.L,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.bVn(this,d),x,x,x,x,x,x,x),C.h,v,0,x,x,x,x,x,C.O),1)},
ath(d,e){var x,w,v,u,t,s=null,r=this.a.c,q=e?C.aD.j(0.4):C.o.j(0.1),p=A.a3(e?C.a_.j(0.5):C.o.j(0.2),1),o=A.p(12),n=e?C.ek:C.my,m=d.b,l=y.p
n=A.a([A.H(A.a([A.af(n,e?C.a0:C.o,s,s,s,14),C.N,A.d(m,s,s,s,s,s,C.yR,s,s,s)],l),C.j,s,C.d,C.e,0,s,s)],l)
x=d.d
if(x.length!==0){w=C.S.j(0.6)
v=A.a3(C.a_.j(0.3),1)
u=A.p(8)
C.c.v(n,A.a([C.x,A.o(s,A.u(A.a([D.dwZ,C.ae,this.bHG(x,e?r.a:d.a)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.q(w,s,v,u,s,s,C.k),s,s,s,C.ws,C.XK,s,s,s)],l))}n.push(C.x)
x=C.o.j(0.05)
w=A.a3(C.o.j(0.1),1)
v=A.p(8)
u=y.R
t=r.b
n.push(A.o(s,A.u(A.a([D.dxK,C.ae,A.f7(e?A.bZ(A.a([D.ap9,A.bZ(s,s,s,s,s,s,s,s,s,C.e9,m),D.ddK,A.bZ(s,s,s,s,s,s,s,s,s,C.e9,t),A.bZ(s,s,s,s,s,s,s,s,s,s,". Isso significa que o conte\xfado do "+m+" depende ou complementa o que est\xe1 disposto no "+t+". Para compreens\xe3o completa, ambos devem ser lidos em conjunto.")],u),s,s,s,s,s,s,s,s,s,s):A.bZ(A.a([D.ap9,A.bZ(s,s,s,s,s,s,s,s,s,C.e9,t),D.deg,A.bZ(s,s,s,s,s,s,s,s,s,C.e9,m),A.bZ(s,s,s,s,s,s,s,s,s,s," em seu texto. Isso indica que o conte\xfado do "+t+" se baseia, remete ou condiciona algo ao que est\xe1 previsto no "+m+".")],u),s,s,s,s,s,s,s,s,s,s),s,s,s,D.dgX,s)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.q(x,s,w,v,s,s,C.k),s,s,s,C.ws,C.lb,s,s,s))
n.push(C.x)
m=d.c
n.push(new A.z(C.ws,A.d(m.length===0?"Sem texto dispon\xedvel":m,s,s,s,s,s,D.dhR,s,s,s),s))
return A.o(s,A.u(n,C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.q(q,s,p,o,s,s,C.k),s,s,s,s,C.b4,s,s,s)},
bHG(d,e){var x,w,v,u,t,s,r,q=null,p=A.P("(art(?:igo)?\\.?\\s*"+A.P5(e)+"[\xba\xb0]?)",!1,!1,!1,!1),o=A.a([],y.o)
for(x=p.iR(0,d),x=new A.no(x.a,x.b,x.c),w=y.F,v=0;x.t();){u=x.d
t=(u==null?w.a(u):u).b
s=t.index
if(s>v){r=C.b.Y(d,v,s)
o.push(new A.bk(r,q,q,C.a2,q,q,q,q,q,q,q))}v=s+t[0].length
t=C.b.Y(d,s,v)
o.push(new A.bk(t,q,q,C.a2,q,q,q,q,q,q,D.dj6))}if(v<d.length)o.push(A.bZ(q,q,q,q,q,q,q,q,q,q,C.b.aM(d,v)))
return A.f7(A.bZ(o,q,q,q,q,q,q,q,q,q,q),q,q,q,D.dnK,q)}}
B.ah8.prototype={
B(d){var x=null
return new A.z(C.ms,A.d(this.c,x,x,x,x,x,C.ea,C.L,x,x),x)}}
B.a2W.prototype={}
B.Ei.prototype={
rW(d,e,f,g,h,i,j,k,l,a0,a1){var x=this,w=a0==null?x.a:a0,v=i==null?x.b:i,u=d==null?x.c:d,t=k==null?x.d:k,s=l==null?x.e:l,r=a1==null?x.f:a1,q=g==null?x.r:g,p=h==null?x.x:h,o=f==null?x.y:f,n=e==null?x.z:e,m=j==null?x.Q:j
return new B.Ei(w,v,u,t,s,r,q,x.w,p,o,n,m)},
bNU(d,e){var x=null
return this.rW(x,x,x,d,x,e,x,x,x,x,x)},
aK_(d){var x=null
return this.rW(x,d,x,x,x,x,x,x,x,x,x)},
bNW(d,e){var x=null
return this.rW(x,x,x,x,x,x,x,x,d,x,e)},
bNT(d,e){var x=null
return this.rW(d,x,x,x,x,x,x,x,e,x,x)},
bNH(d){var x=null
return this.rW(x,x,d,x,x,x,x,x,x,x,x)},
bNO(d){var x=null
return this.rW(x,x,x,x,x,x,x,d,x,x,x)},
bNJ(d){var x=null
return this.rW(x,x,x,x,d,x,x,x,x,x,x)},
bNV(d,e){var x=null
return this.rW(x,x,x,d,x,x,x,x,x,e,x)},
bNM(d){var x=null
return this.rW(x,x,x,x,x,x,d,x,x,x,x)},
bNQ(d){var x=null
return this.rW(x,x,x,x,x,x,x,x,x,d,x)}}
B.aoa.prototype={
Gf(d,e){var x,w,v,u=new A.aS(Date.now(),0,!1),t=new B.b2M(),s=A.l(t.$1(A.j3(u))),r=A.l(t.$1(A.kK(u)))
t=A.l(t.$1(A.ym(u)))
x=this.f
w=x.a
v=A.B(w.Q,y.K)
v.push(new B.a2W(s+":"+r+":"+t,d,e))
x.sA(0,w.bNM(v))},
Oh(d){return this.Gf(d,"info")},
hB(){this.r=!0
var x=this.f
x.sA(0,x.a.bNQ(!1))
this.Oh("\u23f9\ufe0f Processamento interrompido pelo usu\xe1rio.")},
yA(d,e){return this.bUc(d,e)},
bUc(b8,b9){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7
var $async$yA=A.f(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b4=s.f
if(b4.a.a){x=1
break}h=B.dD_(b8)
g=A.R(h).i("U<1>")
f=A.B(new A.U(h,new B.b2N(b9),g),g.i("D.E"))
h=f.length
if(h===0){x=1
break}s.r=!1
b4.sA(0,new B.Ei(!0,"","","",0,0,0,h,0,0,0,D.a7_))
s.Oh("\ud83d\ude80 Iniciando processamento de "+f.length+" lei(s)...")
h=y.H,g=s.d,e=s.c,d=y.s,a0=y.U,a1=a0.i("D.E"),a2=s.b,a3=y.N,a4=y.Q,a5=s.a,a6=0
case 3:if(!(a7=f.length,a6<a7)){x=5
break}if(s.r){x=5
break}r=f[a6]
b4.sA(0,b4.a.bNU(a6,r.b+" ("+r.c+")"))
s.Oh("\ud83d\udcd6 Processando: "+r.b+" ("+r.c+")")
q=null
u=7
x=10
return A.b(a5.$1(r),$async$yA)
case 10:q=c1
u=2
x=9
break
case 7:u=6
b5=t.pop()
s.Gf("\u274c Erro ao carregar artigos de "+r.c,"error")
a7=b4.a
b4.sA(0,a7.aK_(a7.z+1))
x=4
break
x=9
break
case 6:x=2
break
case 9:p=A.C(a3,a4)
u=12
x=15
return A.b(a2.$1(r),$async$yA)
case 15:p=c1
u=2
x=14
break
case 12:u=11
b6=t.pop()
s.Oh("\u26a0\ufe0f Fallback: verifica\xe7\xe3o individual para "+r.c)
x=14
break
case 11:x=2
break
case 14:b4.sA(0,b4.a.bNW(0,J.ap(q)))
a9=0
case 16:if(!(a9<J.ap(q))){x=17
break}if(s.r){x=17
break}o=J.w(q,a9)
n=o.a;++a9
b4.sA(0,b4.a.bNT(n,a9))
b0=J.w(p,n)
b1=A.B(new A.U(D.bDb,new B.b2O(b0==null?C.q:b0),a0),a1)
a7=b1.length
if(a7===0){a7=b4.a
b4.sA(0,a7.bNH(a7.y+1))
s.Gf("\u23ed\ufe0f "+r.c+", "+A.l(n)+" [j\xe1 completo]","skip")
x=16
break}b2=0
case 18:if(!(b2<b1.length)){x=20
break}m=b1[b2]
if(s.r){x=20
break}b4.sA(0,b4.a.bNO(m))
u=22
l=o.b.length!==0?o.b:o.c
if(J.x(m,"sugerir_perguntas")){k=A.a([o.b.length!==0?o.b:o.c],d)
J.ej(k,o.e)
J.ej(k,o.d)
b3=k
l=new A.U(b3,new B.b2P(),A.R(b3).i("U<1>")).a4(0,"\n\n")}x=25
return A.b(e.$4(m,l,n,r.b),$async$yA)
case 25:j=c1
if(J.akn(j).length===0){b3=A.aK("Resposta vazia")
throw A.r(b3)}x=26
return A.b(g.$4(r,n,m,j),$async$yA)
case 26:b3=b4.a
b4.sA(0,b3.bNJ(b3.x+1))
s.Gf("\u2705 "+r.c+", "+A.l(n)+" ["+A.l(m)+"]","success")
u=2
x=24
break
case 22:u=21
b7=t.pop()
i=A.V(b7)
b3=b4.a
b4.sA(0,b3.aK_(b3.z+1))
s.Gf("\u274c "+r.c+", "+A.l(n)+" ["+A.l(m)+"]: "+B.dOe(i),"error")
x=24
break
case 21:x=2
break
case 24:x=27
return A.b(A.fM(C.t3,null,h),$async$yA)
case 27:case 19:b1.length===a7||(0,A.I)(b1),++b2
x=18
break
case 20:x=16
break
case 17:s.Gf("\u2705 "+r.c+" finalizado!","success")
case 4:++a6
x=3
break
case 5:b4.sA(0,b4.a.bNV(a7,!1))
s.Oh("\ud83c\udf89 Processamento conclu\xeddo!")
case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$yA,w)}}
B.Gp.prototype={
O(){return new B.aLm(A.aw(y.N),new A.hs(0,!0,null,null,null,A.a([],y.g),$.aF()))}}
B.aLm.prototype={
gar_(){var x,w
this.a.toString
x=null
w=$.b9().b
w===$&&A.c()
w=w.gaN().e.a
w=w==null?null:w.r
w=w==null?null:w.z
x=w
return A.uY(x)},
p(){this.e.p()
this.a7()},
B(d){var x,w=null,v=B.dD_(this.a.c)
this.a.toString
x=$.df_()
return A.bV(w,C.S,A.u(A.a([D.dXm,A.Q(new A.hd(x.f,new B.czD(this,v),w,w,y.m),1)],y.p),C.j,w,C.d,C.e,0,C.i),w,w,w,w)},
bkn(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(e.length===0)return C.bd
x=A.R(e).i("a1<1,e>")
w=A.B(new A.a1(e,new B.czs(),x),x.i("ao.E"))
x=k.d
v=new A.U(w,x.ge0(x),A.R(w).i("U<1>")).gD(0)
u=v===w.length
t=v>0&&!u
s=A.a3(C.a_,1)
r=A.p(8)
q=C.aD.j(0.3)
if(u)p=!0
else p=t&&j
o=y.p
q=A.a([A.au(!1,j,!0,A.o(j,A.H(A.a([k.b9o(p),C.W,A.d(d,j,j,j,j,j,C.kE,j,j,j),C.bx,A.d(""+v+"/"+w.length,j,j,j,j,j,C.bn,j,j,j)],o),C.j,j,C.d,C.e,0,j,j),C.h,q,j,j,j,j,j,j,C.eh,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.czt(k,u,w),j,j,j,j,j,j,j)],o)
for(n=0;n<e.length;++n){p=A.a([],o)
if(n>0)p.push(D.aUz)
m=A.dgc(C.o,C.f,C.il,j,C.lZ,!0,x.k(0,e[n].a),C.dM)
l=e[n]
p.push(A.au(!1,j,!0,new A.z(C.i7,new A.aV(C.G,C.d,C.e,C.j,j,C.i,j,0,A.a([new A.a2(16,16,m,j),C.W,A.o(j,j,C.h,j,j,new A.q(l.f,j,j,j,j,j,C.ab),j,8,j,j,j,j,j,8),C.W,new A.aM(1,C.P,A.d(l.b,j,1,C.u,j,j,C.oF,j,j,j),j),C.W,A.d(l.c,j,j,j,j,j,D.diE,j,j,j)],o),j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.czu(k,e,n),j,j,j,j,j,j,j))
C.c.v(q,p)}return A.o(j,A.u(q,C.j,j,C.d,C.e,0,C.i),C.X,j,j,new A.q(C.w,j,s,r,j,j,C.k),j,j,j,j,j,j,j,j)},
b9o(d){return new A.a2(16,16,A.dgc(C.o,C.f,C.il,null,C.lZ,!0,d,C.dM),null)},
aal(d,e,f,g){var x=null,w=A.a3(C.a_,1),v=A.p(8)
return A.Q(A.o(x,A.u(A.a([A.af(d,e,x,x,x,20),C.ae,A.d(""+f,x,x,x,x,x,D.diy,x,x,x),A.d(g,x,x,x,x,x,C.bn,x,x,x)],y.p),C.j,x,C.d,C.e,0,C.i),C.h,x,x,new A.q(C.w,x,w,v,x,x,C.k),x,x,x,x,C.b4,x,x,x),1)},
as0(d,e,f){var x=null,w=y.p
return A.u(A.a([A.H(A.a([A.d(d,x,x,x,x,x,C.bn,x,x,x),A.d(e,x,x,x,x,x,C.bn,x,x,x)],w),C.j,x,C.dQ,C.e,0,x,x),C.ae,A.cK(A.p(999),A.ff(C.aD,x,C.o,x,8,x,x,C.l.a0(f,0,1),x),C.X,x)],w),C.j,x,C.d,C.e,0,C.i)}}
B.aiG.prototype={
p(){var x=this,w=x.aA$
if(w!=null)w.X(0,x.gd_())
x.aA$=null
x.a7()},
bi(){this.bU()
this.bQ()
this.d0()}}
B.K1.prototype={
O(){var x=null,w=y.z
return new B.abH(new A.cd(x,w),new A.cd(x,w),x,x)}}
B.abH.prototype={
ge_(){var x=this.d
if(x===$){this.a.toString
x=A.dVE()
this.d=x}return x},
gWK(){var x,w=$.aJ.aH$.x.h(0,this.e).gaq()
w.toString
x=y.x.a(w).gK(0)
return this.a.f.yy(new A.a8(0,0,0+x.a,0+x.b))},
ga1c(){var x=$.aJ.aH$.x.h(0,this.f).gaq()
x.toString
x=y.x.a(x).gK(0)
return new A.a8(0,0,0+x.a,0+x.b)},
Gj(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.q(0,C.I)){x=new A.cC(new Float64Array(16))
x.bI(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.cC(new Float64Array(16))
w.bI(a0)
w.dT(a1.a,a1.b,0,1)
v=B.dAC(w,d.ga1c())
if(d.gWK().ga4v(0))return w
x=d.gWK()
u=d.ay
t=A.ir()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.dT(q/2,o/2,0,1)
t.DJ(u)
t.dT(-q/2,-o/2,0,1)
u=new A.d8(new Float64Array(3))
u.e3(r,x,0)
u=t.kH(u)
q=new A.d8(new Float64Array(3))
q.e3(s,x,0)
q=t.kH(q)
x=new A.d8(new Float64Array(3))
x.e3(s,p,0)
x=t.kH(x)
s=new A.d8(new Float64Array(3))
s.e3(r,p,0)
s=t.kH(s)
r=new Float64Array(3)
new A.d8(r).bI(u)
u=new Float64Array(3)
new A.d8(u).bI(q)
q=new Float64Array(3)
new A.d8(q).bI(x)
x=new Float64Array(3)
new A.d8(x).bI(s)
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
x=new A.d8(new Float64Array(3))
x.e3(m,l,0)
u=new A.d8(new Float64Array(3))
u.e3(k,l,0)
s=new A.d8(new Float64Array(3))
s.e3(k,j,0)
r=new A.d8(new Float64Array(3))
r.e3(m,j,0)
q=new A.d8(new Float64Array(3))
q.bI(x)
x=new A.d8(new Float64Array(3))
x.bI(u)
u=new A.d8(new Float64Array(3))
u.bI(s)
s=new A.d8(new Float64Array(3))
s.bI(r)
i=new A.L4(q,x,u,s)
h=B.dz3(i,v)
if(h.q(0,C.I))return w
x=w.zy().a
u=x[0]
x=x[1]
g=a0.ng()
u-=h.a*g
x-=h.b*g
f=new A.cC(new Float64Array(16))
f.bI(a0)
s=new A.d8(new Float64Array(3))
s.e3(u,x,0)
f.KG(s)
e=B.dz3(i,B.dAC(f,d.ga1c()))
if(e.q(0,C.I))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.cC(new Float64Array(16))
x.bI(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.cC(new Float64Array(16))
s.bI(a0)
r=new A.d8(new Float64Array(3))
r.e3(u,x,0)
s.KG(r)
return s},
adY(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.cC(new Float64Array(16))
x.bI(d)
return x}w=q.ge_().a.ng()
x=q.ga1c()
v=q.gWK()
u=q.ga1c()
t=q.gWK()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.at(s,t.ax,t.at)/w
x=new A.cC(new Float64Array(16))
x.bI(d)
x.nh(r,r,r,1)
return x},
bty(d,e,f){var x,w,v,u
if(e===0){x=new A.cC(new Float64Array(16))
x.bI(d)
return x}w=this.ge_().mq(f)
x=new A.cC(new Float64Array(16))
x.bI(d)
v=w.a
u=w.b
x.dT(v,u,0,1)
x.DJ(-e)
x.dT(-v,-u,0,1)
return x},
Yl(d){var x
A:{x=!0
if(D.dZx===d){x=!1
break A}if(D.G8===d){this.a.toString
break A}if(D.z5===d||d==null){this.a.toString
break A}x=null}return x},
axf(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.G8
else return D.z5},
bwi(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.c()
w=x.r
if(w!=null&&w.a!=null){x.b2(0)
x=v.y
x.sA(0,x.a)
x=v.r
if(x!=null)x.a.X(0,v.gYJ())
v.r=null}x=v.z
x===$&&A.c()
w=x.r
if(w!=null&&w.a!=null){x.b2(0)
x=v.z
x.sA(0,x.a)
x=v.w
if(x!=null)x.a.X(0,v.gYO())
v.w=null}v.Q=v.ch=null
v.at=v.ge_().a.ng()
v.as=v.ge_().mq(d.b)
v.ax=v.ay},
bwk(d){var x,w,v,u,t,s,r=this,q=r.ge_().a.ng(),p=r.x=d.c,o=r.ge_().mq(p),n=r.ch
if(n===D.z5)n=r.ch=r.axf(d)
else if(n==null){n=r.axf(d)
r.ch=n}if(!r.Yl(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.ge_().sA(0,r.adY(r.ge_().a,n*d.d/q))
x=r.ge_().mq(p)
n=r.ge_()
w=r.ge_().a
v=r.as
v.toString
n.sA(0,r.Gj(w,x.ah(0,v)))
u=r.ge_().mq(p)
p=r.as
p.toString
if(!B.dla(p).q(0,B.dla(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ge_().sA(0,r.bty(r.ge_().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.e_M(n,o)}n=r.as
n.toString
s=o.ah(0,n)
r.ge_().sA(0,r.Gj(r.ge_().a,s))
r.as=r.ge_().mq(p)
break}r.a.toString},
bwg(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.X(0,l.gYJ())
x=l.w
if(x!=null)x.a.X(0,l.gYO())
x=l.y
x===$&&A.c()
x.sA(0,x.a)
x=l.z
x===$&&A.c()
x.sA(0,x.a)
x=l.ch
if(!l.Yl(x)){l.Q=null
return}A:{if(D.z5===x){x=d.a.a
if(x.geb()<50){l.Q=null
return}w=l.ge_().a.zy().a
v=w[0]
w=w[1]
l.a.toString
u=A.Ry(0.0000135,v,x.a,0)
l.a.toString
t=A.Ry(0.0000135,w,x.b,0)
x=x.geb()
l.a.toString
s=B.dzf(x,0.0000135,10)
x=u.gyr()
r=t.gyr()
q=y.L
p=q.i("fG<bq.T>")
o=l.y
l.r=new A.b4(o,new A.fG(new A.iz(C.m4),new A.bg(new A.t(v,w),new A.t(x,r),q),p),p.i("b4<bq.T>"))
o.e=A.cs(0,0,C.l.ad(s*1000),0,0)
o.ai(0,l.gYJ())
l.y.ca(0)
break A}if(D.G8===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ge_().a.ng()
l.a.toString
m=A.Ry(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.dzf(w,0.0000135,0.1)
x=m.j6(0,s)
w=y.t
v=w.i("fG<bq.T>")
r=l.z
l.w=new A.b4(r,new A.fG(new A.iz(C.m4),new A.bg(n,x,w),v),v.i("b4<bq.T>"))
r.e=A.cs(0,0,C.l.ad(s*1000),0,0)
r.ai(0,l.gYO())
l.z.ca(0)
break A}break A}},
bqv(d){var x,w,v,u,t,s,r,q=this,p=d.gex(),o=d.gbA(d)
if(y.V.b(d)){x=d.gdw(d)===C.f7
if(x)q.a.toString
if(x){q.a.toString
x=o.ae(0,d.giN())
w=d.giN()
v=A.Fr(d.gdK(d),null,w,x)
if(!q.Yl(D.z5)){q.a.toString
return}u=q.ge_().mq(p)
t=q.ge_().mq(p.ah(0,v))
q.ge_().sA(0,q.Gj(q.ge_().a,t.ah(0,u)))
q.a.toString
return}if(d.giN().b===0)return
x=d.giN()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.X.b(d))s=d.ghR(d)
else return
q.a.toString
if(!q.Yl(D.G8))return
u=q.ge_().mq(p)
q.ge_().sA(0,q.adY(q.ge_().a,s))
r=q.ge_().mq(p)
q.ge_().sA(0,q.Gj(q.ge_().a,r.ah(0,u)))
q.a.toString},
bms(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.c()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.X(0,r.gYJ())
r.r=null
q=r.y
q.sA(0,q.a)
return}q=r.ge_().a.zy().a
x=q[0]
q=q[1]
w=r.ge_()
v=r.ge_().a
u=r.ge_()
t=r.r
s=t.b
t=t.a
w.sA(0,r.Gj(v,u.mq(s.au(0,t.gA(t))).ah(0,r.ge_().mq(new A.t(x,q)))))},
bo0(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.c()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.X(0,s.gYO())
s.w=null
r=s.z
r.sA(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.au(0,r.gA(r))
r=s.ge_().a.ng()
x=s.ge_()
v=s.x
v===$&&A.c()
u=x.mq(v)
s.ge_().sA(0,s.adY(s.ge_().a,w/r))
t=s.ge_().mq(s.x)
s.ge_().sA(0,s.Gj(s.ge_().a,t.ah(0,u)))},
bpe(){this.m(new B.c_s())},
a_(){var x=this,w=null
x.a6()
x.y=A.cg(w,w,w,1,w,x)
x.z=A.cg(w,w,w,1,w,x)
x.ge_().ai(0,x.gayx())},
aZ(d){this.bb(d)
this.a.toString
return},
p(){var x=this,w=x.y
w===$&&A.c()
w.p()
w=x.z
w===$&&A.c()
w.p()
x.ge_().X(0,x.gayx())
x.a.toString
w=x.ge_()
w.a5$=$.aF()
w.Z$=0
x.b09()},
B(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ge_().a
w=u.a.w
v=new B.aE6(w,u.e,C.r,!0,x,t,t)
return A.qa(C.fz,A.co(C.bU,v,C.D,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,u.gbwf(),u.gbwh(),u.gbwj(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.t(0,-0.005)),u.f,t,t,t,t,t,u.gbqu(),t)}}
B.aE6.prototype={
B(d){var x=this,w=A.GE(x.w,new A.iq(x.c,x.d),null,x.r,!0)
return A.r_(w,x.e,null)}}
B.abg.prototype={
L(){return"_GestureType."+this.b}}
B.ai6.prototype={
bi(){this.bU()
this.bQ()
this.h3()},
p(){var x=this,w=x.bL$
if(w!=null)w.X(0,x.gfR())
x.bL$=null
x.a7()}}
var z=a.updateTypes(["F(DH)","~()","Z(y6)","y6(e,t)","~([F?])","a9<~>()","NE(E)","K1(E,ay)","t(y6)","q9(E,Ei,n?)","~(BW)","~(Lq)","~(ug)","~(mv)","l2(a5<e,@>)","a9<J<l2>>(oU)","a9<a5<e,ch<e>>>(oU)","a9<e>(e,e,e,e)","a9<~>(oU,e,e,e)"])
B.aSZ.prototype={
$1(d){var x
if(y.j.b(d)){x=J.br(d,new B.aT_(),y.N).bC(0,new B.aT0())
x=A.B(x,x.$ti.i("D.E"))}else x=B.OP(d).length===0?C.t:A.a([B.OP(d)],y.s)
return x},
$S:532}
B.aT_.prototype={
$1(d){var x,w
if(y.f.b(d)){x=J.N(d)
w=x.h(d,"texto")
x=B.OP(w==null?x.h(d,"caput"):w)}else x=B.OP(d)
return x},
$S:22}
B.aT0.prototype={
$1(d){return d.length!==0},
$S:2}
B.dbP.prototype={
$1(d){return d.length!==0},
$S:2}
B.dbQ.prototype={
$1(d){var x=d.a,w=this.a,v=w.a
if(!(x===v&&d.b===w.b))x=x===w.b&&d.b===v
else x=!0
return x},
$S:z+0}
B.dbV.prototype={
$2(d,e){var x=A.bp(d,null),w=A.bp(e,null)
if(x!=null&&w!=null)return C.m.ag(x,w)
return C.b.ag(d,e)},
$S:94}
B.dbR.prototype={
$1(d){var x=this.a
return x.k(0,d.a)&&x.k(0,d.b)},
$S:z+0}
B.dbS.prototype={
$1(d){var x=this.a
return d.a===x||d.b===x},
$S:z+0}
B.dbW.prototype={
$2(d,e){var x=this.a.h(0,d)
if(x==null)x="Art. "+d
return new B.y6(d,x,e,d===this.b)},
$S:z+3}
B.dbZ.prototype={
$1(d){var x=this.a
return 20+C.m.a0(x-d,0,x)*80/2},
$S:237}
B.dbO.prototype={
$2(d,e){var x,w,v,u=this.a.$1(d.length)
for(x=this.b,w=this.c,v=0;v<d.length;++v)x.push(w.$2(d[v],new A.t(e,u+v*80)))},
$S:1971}
B.dbX.prototype={
$1(d){return new A.U(A.a([d.c,d.b],y.s),new B.dbY(),y.U).a4(0,"\n")},
$S:1972}
B.dbY.prototype={
$1(d){return d.length!==0},
$S:2}
B.dbT.prototype={
$1(d){return d.b===this.a},
$S:z+0}
B.dbU.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.d4J.prototype={
$1(d){return C.b.u(d)},
$S:6}
B.d4K.prototype={
$1(d){return d.length!==0},
$S:2}
B.d4L.prototype={
$0(){return""},
$S:38}
B.bIB.prototype={
$0(){return A.fF(this.a)},
$S:0}
B.cBb.prototype={
$0(){return this.a.f=A.ba(J.w(this.b.a,"grafo-banner-dismissed"))==="1"},
$S:0}
B.cBc.prototype={
$0(){var x=this.b
x.e=B.e8T(this.a.a,x.a.f,this.c)
x.d=!1},
$S:0}
B.cBd.prototype={
$0(){return this.a.f=!0},
$S:0}
B.cB8.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.cB9.prototype={
$1(d){return new B.NE(this.a,null)},
$S:z+6}
B.cBa.prototype={
$0(){var x=this.a
if(x.c!=null)x.m(new B.cB7(x))},
$S:10}
B.cB7.prototype={
$0(){return this.a.r=null},
$S:0}
B.cBh.prototype={
$1(d){return d.c.a},
$S:z+2}
B.cBi.prototype={
$1(d){return d.c.b},
$S:z+2}
B.cBg.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=Math.max(j,a1.b),h=l.c,g=Math.max(h,a1.d),f=(i-j)/2,e=(g-h)/2,d=new B.cBj(f,e)
h=A.C(y.N,y.q)
for(j=l.d,x=j.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
h.l(0,u.a,d.$1(u))}w=l.a
h=A.a([A.cX(0,A.ul(w.gbFe(),A.dx(w.gNI(),new B.cBe(w,j,h),k,k)),k)],y.p)
for(j=x.length,v=0;v<x.length;x.length===j||(0,A.I)(x),++v){t=x[v]
s=t.c
r=t.d
q=r?C.o:C.w
p=new A.an(12,12)
o=r?C.o:C.a_
n=r?2:1
m=new A.an(12,12)
r=r?C.f:C.aa
h.push(new A.db(s.a+f,s.b+e,k,k,k,k,new A.ho(A.au(!1,new A.aB(m,m,m,m),!0,new A.z(C.tc,A.d(t.b,k,k,k,k,k,new A.m(!0,r,k,k,k,k,11,C.C,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.cBf(w,t),k,k,k,k,k,k,k),C.O,!1,0,q,k,k,k,new A.bd(new A.aB(p,p,p,p),new A.am(o,n,C.z,-1)),!0,C.h,C.B,k,k),k))}return new B.K1(D.aYw,new A.a2(i,g,new A.aP(C.U,k,C.a4,C.r,h,k),k),3,0.3,k)},
$S:z+7}
B.cBj.prototype={
$1(d){var x=d.c
return new A.t(x.a+this.a+34,x.b+this.b+15)},
$S:z+8}
B.cBe.prototype={
$2(d,e){var x=null,w=this.a.gNI().x
w===$&&A.c()
return A.eB(x,x,x,new B.aG6(this.b.b,this.c,w,x),C.aT)},
$S:93}
B.cBf.prototype={
$0(){return this.a.b3_(this.b)},
$S:0}
B.bVo.prototype={
$0(){A.ah(this.a,!1).aF(null)
return null},
$S:0}
B.bVn.prototype={
$0(){var x=this.a
return x.m(new B.bVm(x,this.b))},
$S:0}
B.bVm.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dcy.prototype={
$1(d){return d.d===this.a.b},
$S:276}
B.b2M.prototype={
$1(d){return C.b.aT(C.m.n(d),2,"0")},
$S:37}
B.b2N.prototype={
$1(d){return this.a.k(0,d.a)},
$S:276}
B.b2O.prototype={
$1(d){return!this.a.k(0,d)},
$S:2}
B.b2P.prototype={
$1(d){return d.length!==0},
$S:2}
B.b2H.prototype={
$1(d){return d.a.length!==0},
$S:1974}
B.b2J.prototype={
$1(d){return A.l(d)},
$S:22}
B.czD.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.a
$.aJ.x1$.push(new B.czx(h))
x=e.w
w=x>0?C.l.ad(e.r/x*100):0
v=e.f
u=v>0?C.l.ad(e.e/v*100):0
t=y.p
s=A.a([],t)
r=e.a
q=!r
if(q){p=this.b
o=A.hE(i,i,i,i,i,i,i,i,i,i,i,C.aa,i,i,i,i,i,i,i,i,i,i,i,i,C.uZ,i)
o=A.a([A.H(A.a([D.b00,A.dc(A.d(C.c.cB(p,new B.czy(h))?"Desmarcar todas":"Selecionar todas",i,i,i,i,i,i,i,i,i),i,i,i,new B.czz(h,p),i,o)],t),C.j,i,C.dQ,C.e,0,i,i),C.x],t)
for(n=A.R(p).i("U<1>"),m=n.i("D.E"),l=0;l<5;++l){k=D.a9q[l]
j=A.B(new A.U(p,new B.czA(k),n),m)
C.c.v(o,A.a([h.bkn(k.a,j),C.x],t))}o.push(C.M)
C.c.v(s,o)}if(q){p=h.d
o=p.a===0||!h.gar_()?i:new B.czB(h,this.b)
p=p.a
n=p!==1?"s":""
s.push(A.d0(D.bcA,i,A.d("Iniciar ("+p+" selecionada"+n+")",i,i,i,i,i,i,i,i,i),o,A.bT(C.o,i,i,i,i,C.f,i,C.iX,i,i,new A.bd(A.p(8),C.y),i,i,i)))}else{h.a.toString
p=$.df_()
s.push(A.d0(D.b61,i,D.dCY,p.gbYI(),A.bT(C.cX,i,i,i,i,C.f,i,C.iX,i,i,new A.bd(A.p(8),C.y),i,i,i)))}if(!h.gar_()&&q)C.c.v(s,A.a([C.M,D.dHm],t))
if(!q||e.x>0||e.z>0||e.y>0)C.c.v(s,A.a([C.aC,A.H(A.a([h.aal(C.dO,C.bX,e.x,"Gerados"),C.W,h.aal(C.dh,C.o,e.y,"J\xe1 existentes"),C.W,h.aal(C.Bt,C.cy,e.z,"Erros")],t),C.j,i,C.d,C.e,0,i,i)],t))
if(r){r=A.a3(C.a_,1)
q=A.p(8)
p=A.a([A.H(A.a([C.EQ,C.N,A.Q(A.d(e.b,i,1,C.u,i,i,C.PN,i,i,i),1)],t),C.j,i,C.d,C.e,0,i,i)],t)
o=e.c
if(o.length!==0){n=y.R
o=A.a([D.dev,A.bZ(i,i,i,i,i,i,i,i,i,D.dqU,o)],n)
m=e.d
if(m.length!==0)C.c.v(o,A.a([D.ddL,A.bZ(i,i,i,i,i,i,i,i,i,C.Q6,m)],n))
C.c.v(p,A.a([C.x,A.f7(A.bZ(o,i,i,i,i,i,i,i,i,i,i),i,i,i,C.bn,i)],t))}p.push(C.x)
p.push(h.as0("Lei atual",""+e.e+"/"+v+" ("+u+"%)",u/100))
p.push(C.x)
p.push(h.as0("Progresso geral",""+e.r+"/"+x+" ("+w+"%)",w/100))
C.c.v(s,A.a([C.aC,A.o(i,A.u(p,C.n,i,C.d,C.e,0,C.i),C.h,i,i,new A.q(C.w,i,r,q,i,i,C.k),i,i,i,i,C.ad,i,i,i)],t))}x=e.Q.length
if(x!==0){v=A.a3(C.a_,1)
r=A.p(8)
C.c.v(s,A.a([C.aC,A.o(i,A.u(A.a([A.o(i,D.dAr,C.h,i,i,D.aD5,i,i,i,i,C.mw,i,i,1/0),new A.a2(i,256,A.lT(!0,i,h.e,new B.czC(e),x,i,i,C.b4,i,!1),i)],t),C.n,i,C.d,C.e,0,C.i),C.X,i,i,new A.q(C.w,i,v,r,i,i,C.k),i,i,i,i,i,i,i,i)],t))}s.push(C.bw)
return A.bv(!0,i,s,i,i,C.ad,i,i,C.E,!1)},
$S:z+9}
B.czx.prototype={
$1(d){var x=this.a.e,w=x.f
if(w.length!==0){w=C.c.gea(w).Q
w.toString
x.f4(w)}},
$S:5}
B.czz.prototype={
$0(){var x=this.a
return x.m(new B.czw(x,this.b))},
$S:0}
B.czw.prototype={
$0(){var x=this.b,w=new A.a1(x,new B.czv(),A.R(x).i("a1<1,e>")).ds(0)
x=this.a.d
if(w.cB(0,x.ge0(x)))x.a3(0)
else{x.a3(0)
x.v(0,w)}},
$S:0}
B.czv.prototype={
$1(d){return d.a},
$S:726}
B.czy.prototype={
$1(d){return this.a.d.k(0,d.a)},
$S:276}
B.czA.prototype={
$1(d){return d.d===this.a.b},
$S:276}
B.czB.prototype={
$0(){var x,w=this.a
w.a.toString
x=$.df_()
return x.yA(this.b,A.cv(w.d,y.N))},
$S:0}
B.czC.prototype={
$2(d,e){var x,w=null,v=this.a.Q[e]
switch(v.c){case"success":x=C.bX
break
case"error":x=C.cy
break
case"skip":x=C.a0
break
default:x=C.aa
break}return new A.z(C.ta,A.f7(A.bZ(A.a([A.bZ(w,w,w,w,w,w,w,w,w,C.c0,"["+v.a+"] "),A.bZ(w,w,w,w,w,w,w,w,w,w,v.b)],y.R),w,w,w,w,w,w,w,w,w,w),w,w,w,A.ae(w,w,x,w,w,w,w,w,"monospace",w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w),w)},
$S:129}
B.czs.prototype={
$1(d){return d.a},
$S:726}
B.czt.prototype={
$0(){var x=this.a
return x.m(new B.czr(x,this.b,this.c))},
$S:0}
B.czr.prototype={
$0(){var x=this.c,w=this.a.d
if(this.b)w.oc(x)
else w.v(0,x)},
$S:0}
B.czu.prototype={
$0(){var x=this.a
return x.m(new B.czq(x,this.b,this.c))},
$S:0}
B.czq.prototype={
$0(){var x=this.a.d,w=this.b,v=this.c
if(x.k(0,w[v].a))x.H(0,w[v].a)
else x.E(0,w[v].a)},
$S:0}
B.c_s.prototype={
$0(){},
$S:0};(function aliases(){var x=B.aiG.prototype
x.b0Q=x.p
x=B.ai6.prototype
x.b09=x.p})();(function installTearOffs(){var x=a._static_1,w=a.installStaticTearOff,v=a.installInstanceTearOff,u=a._instance_0u,t=a._instance_1u
x(B,"dm4","dKA",14)
x(B,"e77","b2G",15)
x(B,"e78","b2I",16)
w(B,"e79",4,null,["$4"],["b2K"],17,0)
w(B,"e7a",4,null,["$4"],["b2L"],18,0)
var s
v(s=B.afN.prototype,"gbFe",0,0,null,["$1","$0"],["aEX","aEW"],4,0,0)
u(s,"gbhD","Nj",5)
u(B.aoa.prototype,"gbYI","hB",1)
t(s=B.abH.prototype,"gbwh","bwi",10)
t(s,"gbwj","bwk",11)
t(s,"gbwf","bwg",12)
t(s,"gbqu","bqv",13)
u(s,"gYJ","bms",1)
u(s,"gYO","bo0",1)
u(s,"gayx","bpe",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a0,[B.l2,B.oU,B.y6,B.DH,B.fK,B.a0b,B.ano,B.b78,B.a2W,B.Ei,B.aoa])
w(A.ts,[B.aSZ,B.aT_,B.aT0,B.dbP,B.dbQ,B.dbR,B.dbS,B.dbZ,B.dbX,B.dbY,B.dbT,B.dbU,B.d4J,B.d4K,B.cB9,B.cBh,B.cBi,B.cBj,B.dcy,B.b2M,B.b2N,B.b2O,B.b2P,B.b2H,B.b2J,B.czD,B.czx,B.czv,B.czy,B.czA,B.czs])
w(A.E1,[B.dbV,B.dbW,B.dbO,B.cBg,B.cBe,B.czC])
w(A.E0,[B.d4L,B.bIB,B.cBb,B.cBc,B.cBd,B.cB8,B.cBa,B.cB7,B.cBf,B.bVo,B.bVn,B.bVm,B.czz,B.czw,B.czB,B.czt,B.czr,B.czu,B.czq,B.c_s])
w(A.al,[B.a9c,B.ah8,B.aE6])
w(A.ac,[B.Gq,B.NE,B.Gp,B.K1])
w(A.ad,[B.aiG,B.aCZ,B.aLm,B.ai6])
v(B.afN,B.aiG)
v(B.aG6,A.QN)
v(B.abH,B.ai6)
v(B.abg,A.Ww)
x(B.aiG,A.eb)
x(B.ai6,A.hY)})()
A.aN6(b.typeUniverse,JSON.parse('{"NE":{"ac":[],"n":[]},"a9c":{"al":[],"n":[]},"Gq":{"ac":[],"n":[]},"afN":{"ad":["Gq"]},"aG6":{"b5":[]},"aCZ":{"ad":["NE"]},"ah8":{"al":[],"n":[]},"Gp":{"ac":[],"n":[]},"aLm":{"ad":["Gp"]},"K1":{"ac":[],"n":[]},"abH":{"ad":["K1"]},"aE6":{"al":[],"n":[]}}'))
var y=(function rtii(){var x=A.aA
return{J:x("l2"),A:x("ano"),S:x("M<DH>"),d:x("M<l2>"),T:x("M<a0b>"),R:x("M<kk>"),a:x("M<oU>"),n:x("M<y6>"),v:x("M<hW>"),g:x("M<o3>"),s:x("M<e>"),o:x("M<bk>"),p:x("M<n>"),z:x("cd<ad<ac>>"),C:x("J<l2>"),j:x("J<@>"),K:x("a2W"),P:x("a5<e,@>"),f:x("a5<@,@>"),h:x("a5<e,ch<e>>"),e:x("a1<e,e>"),w:x("n9"),q:x("t"),X:x("yj"),V:x("u7"),F:x("FL"),x:x("as"),Q:x("ch<e>"),N:x("e"),L:x("bg<t>"),t:x("bg<Z>"),m:x("hd<Ei>"),O:x("U<DH>"),U:x("U<e>"),B:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aME=new A.A(0.30196078431372547,0.1411764705882353,0.1411764705882353,0.1411764705882353,C.p)
D.aD5=new A.q(D.aME,null,C.H4,null,null,null,C.k)
D.aMh=new A.A(0.5019607843137255,0.2,0.2,0.2,C.p)
D.aUz=new A.h2(1,null,null,null,D.aMh,null)
D.aXS=new A.K(20,0,20,24)
D.aY_=new A.K(20,12,20,0)
D.aYw=new A.K(240,240,240,240)
D.aZ7=new A.K(32,0,32,0)
D.a7_=x([],A.aA("M<a2W>"))
D.aZM=new B.Ei(!1,"","","",0,0,0,0,0,0,0,D.a7_)
D.dHo=new A.y("Selecione as leis",null,C.kE,null,null,null,C.u,null,1,null,null)
D.b00=new A.aM(1,C.P,D.dHo,null)
D.b61=new A.S(C.YW,16,null,null,null,null)
D.b80=new A.S(C.hc,20,C.o,null,null,null)
D.b2Y=new A.a4(58240,"MaterialIcons",!1)
D.b9r=new A.S(D.b2Y,40,C.UX,null,null,null)
D.bcA=new A.S(C.di,16,null,null,null,null)
D.bDb=x(["explicacao","exemplo","termos","sugerir_perguntas"],y.s)
D.aRU=new B.fK("1","2","A lei anterior do art. 1\xba encontra no art. 2\xba a regra da lei penal no tempo e da lei posterior mais ben\xe9fica.")
D.aRK=new B.fK("1","3","A lei excepcional ou tempor\xe1ria \xe9 a exce\xe7\xe3o que continua valendo para o fato praticado durante a vig\xeancia dela.")
D.aRw=new B.fK("1","12","A legalidade do art. 1\xba tamb\xe9m vale para a lei especial, que recebe as regras gerais do C\xf3digo.")
D.aRL=new B.fK("1","14","S\xf3 h\xe1 crime consumado ou tentado quando os elementos da defini\xe7\xe3o legal anterior se re\xfanem.")
D.aRD=new B.fK("2","3","Os dois tratam da lei no tempo: o art. 2\xba beneficia com a lei nova melhor e o art. 3\xba preserva a lei tempor\xe1ria.")
D.aRF=new B.fK("2","4","Para saber qual lei vale no tempo, o art. 4\xba fixa o momento do crime na a\xe7\xe3o ou omiss\xe3o.")
D.aRG=new B.fK("3","4","O fato precisa ter sido praticado durante a vig\xeancia da lei tempor\xe1ria, e o art. 4\xba diz quando o crime se considera praticado.")
D.aS0=new B.fK("4","6","Tempo e lugar do crime andam juntos: o art. 4\xba fixa o quando e o art. 6\xba fixa o onde.")
D.aRP=new B.fK("4","13","O resultado pode vir depois da a\xe7\xe3o, e o art. 13 decide se esse resultado \xe9 imput\xe1vel a quem agiu.")
D.aRB=new B.fK("4","14","O momento da a\xe7\xe3o importa para separar execu\xe7\xe3o, tentativa e consuma\xe7\xe3o.")
D.aRM=new B.fK("5","6","A territorialidade do art. 5\xba depende do lugar do crime definido no art. 6\xba.")
D.aRT=new B.fK("5","7","O art. 5\xba \xe9 a regra do territ\xf3rio e o art. 7\xba lista quando a lei brasileira alcan\xe7a crime no estrangeiro.")
D.aRW=new B.fK("5","8","Quando a lei brasileira alcan\xe7a fato com pena j\xe1 cumprida fora, o art. 8\xba manda atenuar ou computar.")
D.aRQ=new B.fK("5","9","A senten\xe7a estrangeira pode produzir efeitos no Brasil quando a lei brasileira tamb\xe9m alcan\xe7a o caso.")
D.aRA=new B.fK("6","7","Se o lugar do crime \xe9 o estrangeiro, quem decide o alcance da lei brasileira \xe9 o art. 7\xba.")
D.aRE=new B.fK("7","8","Crime no estrangeiro alcan\xe7ado pelo art. 7\xba pode j\xe1 ter pena cumprida l\xe1 fora, tratada no art. 8\xba.")
D.aRI=new B.fK("7","9","Extraterritorialidade e senten\xe7a estrangeira tratam do mesmo fato julgado ou pun\xedvel fora do Brasil.")
D.aRO=new B.fK("8","9","Pena cumprida e senten\xe7a estrangeira s\xe3o os dois efeitos do julgamento fora do Brasil dentro do pa\xeds.")
D.aRN=new B.fK("10","11","Prazo e fra\xe7\xe3o de pena s\xe3o contas do tempo: o art. 10 conta o prazo e o art. 11 despreza a fra\xe7\xe3o.")
D.aS1=new B.fK("10","16","O arrependimento posterior tem prazo at\xe9 o recebimento da den\xfancia ou da queixa, contado pela regra do art. 10.")
D.aS2=new B.fK("11","14","A redu\xe7\xe3o da tentativa gera fra\xe7\xe3o de pena, e o art. 11 diz quais fra\xe7\xf5es n\xe3o entram na conta.")
D.aRJ=new B.fK("11","16","A redu\xe7\xe3o do arrependimento posterior tamb\xe9m passa pela regra das fra\xe7\xf5es n\xe3o comput\xe1veis.")
D.aRH=new B.fK("12","18","As regras gerais do C\xf3digo, como dolo e culpa do art. 18, valem para a lei especial sem disposi\xe7\xe3o diversa.")
D.aS3=new B.fK("13","14","Sem rela\xe7\xe3o de causalidade com o resultado, n\xe3o se fecha o crime consumado do art. 14.")
D.aS_=new B.fK("13","15","Impedir o resultado no arrependimento eficaz corta a imputa\xe7\xe3o que o art. 13 ligaria ao agente.")
D.aRV=new B.fK("13","18","Causa do resultado e dolo ou culpa decidem juntos se o resultado \xe9 imput\xe1vel.")
D.aRX=new B.fK("13","19","Resultado que agrava a pena s\xf3 \xe9 imputado a quem o causou ao menos culposamente.")
D.aRz=new B.fK("14","15","Desistir na execu\xe7\xe3o ou impedir o resultado separa a tentativa pun\xedvel dos atos j\xe1 praticados.")
D.aS4=new B.fK("14","17","A tentativa do art. 14 n\xe3o se pune quando o crime imposs\xedvel do art. 17 aparece.")
D.aRZ=new B.fK("14","18","Consuma\xe7\xe3o e tentativa dependem do dolo ou da culpa com que o agente atuou.")
D.aRy=new B.fK("15","16","Desist\xeancia e arrependimento eficaz v\xeam antes do resultado, arrependimento posterior vem depois dele.")
D.aRx=new B.fK("16","20","Reparar o dano reduz a pena, mas erro sobre elemento do tipo pode excluir o dolo antes disso.")
D.aRS=new B.fK("17","20","Meio ineficaz, objeto impr\xf3prio e erro sobre elemento do tipo s\xe3o caminhos diferentes para n\xe3o punir como crime consumado.")
D.aRR=new B.fK("18","19","O resultado agravante exige ao menos culpa, ligando dolo e culpa do art. 18 \xe0 agrava\xe7\xe3o do art. 19.")
D.aRC=new B.fK("18","20","Erro sobre elemento do tipo exclui o dolo e pode deixar s\xf3 a culpa, se prevista em lei.")
D.aRY=new B.fK("19","20","Agrava\xe7\xe3o pelo resultado e erro sobre o tipo decidem at\xe9 onde a culpa do agente alcan\xe7a.")
D.bOB=x([D.aRU,D.aRK,D.aRw,D.aRL,D.aRD,D.aRF,D.aRG,D.aS0,D.aRP,D.aRB,D.aRM,D.aRT,D.aRW,D.aRQ,D.aRA,D.aRE,D.aRI,D.aRO,D.aRN,D.aS1,D.aS2,D.aRJ,D.aRH,D.aS3,D.aS_,D.aRV,D.aRX,D.aRz,D.aS4,D.aRZ,D.aRy,D.aRx,D.aRS,D.aRR,D.aRC,D.aRY],A.aA("M<fK>"))
D.ddF=new A.bk("Este mapa mostra como os artigos desta lei ",null,null,C.a2,null,null,null,null,null,null,null)
D.de5=new A.bk("se citam entre si",null,null,C.a2,null,null,null,null,null,null,C.e9)
D.deB=new A.bk(". Cada ponto \xe9 um artigo e as setas mostram refer\xeancias cruzadas. Toque em qualquer artigo para ver os detalhes da conex\xe3o.",null,null,C.a2,null,null,null,null,null,null,null)
D.bQe=x([D.ddF,D.de5,D.deB],y.R)
D.e1X=new B.ah8("Este artigo n\xe3o cita outros dispositivos.",null)
D.bVW=x([D.e1X],y.p)
D.MC=x([],y.d)
D.e1Y=new B.ah8("Nenhum artigo cita este dispositivo.",null)
D.c0n=x([D.e1Y],y.p)
D.cY1=new A.Y("Constitui\xe7\xe3o","constituicao")
D.cVf=new A.Y("C\xf3digos","codigo")
D.cV9=new A.Y("Estatutos","estatuto")
D.cYE=new A.Y("Leis Especiais","lei-especial")
D.cVl=new A.Y("Previdenci\xe1rio","previdenciario")
D.a9q=x([D.cY1,D.cVf,D.cV9,D.cYE,D.cVl],A.aA("M<+(e,e)>"))
D.cBa={"1":0,"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"8":7,"9":8,"10":9,"11":10,"12":11,"13":12,"14":13,"15":14,"16":15,"17":16,"18":17,"19":18,"20":19}
D.DB=new A.T(D.cBa,["Anterioridade da Lei","Lei penal no tempo","Lei excepcional ou tempor\xe1ria","Tempo do crime","Territorialidade","Lugar do crime","Extraterritorialidade","Pena cumprida no estrangeiro","Efic\xe1cia de senten\xe7a estrangeira","Contagem de prazo","Fra\xe7\xf5es n\xe3o comput\xe1veis da pena","Legisla\xe7\xe3o especial","Rela\xe7\xe3o de causalidade","Crime consumado e tentado","Desist\xeancia volunt\xe1ria e arrependimento eficaz","Arrependimento posterior","Crime imposs\xedvel","Crime doloso e culposo","Agrava\xe7\xe3o pelo resultado","Erro sobre elementos do tipo"],A.aA("T<e,e>"))
D.das=new A.a2(24,24,C.a_c,null)
D.dax=new A.a2(32,32,C.Lw,null)
D.ddy=new A.bk(" \xe0 direita. Toque em um artigo ligado para ver o motivo da conex\xe3o.",null,null,C.a2,null,null,null,null,null,null,null)
D.ddK=new A.bk(" faz refer\xeancia direta ao ",null,null,C.a2,null,null,null,null,null,null,null)
D.ddL=new A.bk(", ",null,null,C.a2,null,null,null,null,null,null,null)
D.ddV=new A.bk(" \xe0 esquerda e ",null,null,C.a2,null,null,null,null,null,null,null)
D.ap9=new A.bk("O ",null,null,C.a2,null,null,null,null,null,null,null)
D.de4=new A.bk("quem cita ele",null,null,C.a2,null,null,null,null,null,null,C.e9)
D.deg=new A.bk(" menciona o ",null,null,C.a2,null,null,null,null,null,null,null)
D.deq=new A.bk("quem ele cita",null,null,C.a2,null,null,null,null,null,null,C.e9)
D.dev=new A.bk("Artigo: ",null,null,C.a2,null,null,null,null,null,null,null)
D.aPz=new A.A(0.7019607843137254,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dgX=new A.m(!0,D.aPz,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Vw=new A.A(0.6,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dhR=new A.m(!0,D.Vw,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.diy=new A.m(!0,C.aa,null,null,null,null,20,C.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.diE=new A.m(!0,C.a0,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aLA=new A.A(0.6,0.9921568627450981,0.8784313725490196,0.2784313725490196,C.p)
D.dj6=new A.m(!0,C.aa,D.aLA,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Vh=new A.A(0.8,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dkb=new A.m(!0,D.Vh,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dkv=new A.m(!0,C.o,null,null,null,null,16,C.C,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dnK=new A.m(!0,D.Vw,null,null,null,null,12,null,C.bk,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dqU=new A.m(!0,C.aa,null,null,null,null,null,C.aE,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dwZ=new A.y("Trecho da men\xe7\xe3o:",null,C.oE,null,null,null,null,null,null,null,null)
D.dxK=new A.y("\ud83d\udca1 O que isso significa?",null,C.apC,null,null,null,null,null,null,null,null)
D.dAr=new A.y("Log de atividade",null,C.arp,null,null,null,null,null,null,null,null)
D.djr=new A.m(!0,D.Vh,null,null,null,null,14,C.aE,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dBR=new A.y("Nenhuma conex\xe3o encontrada",null,D.djr,null,null,null,null,null,null,null,null)
D.dCY=new A.y("Parar",null,null,null,null,null,null,null,null,null,null)
D.dHm=new A.y("Gera\xe7\xe3o restrita a conta administrativa, igual ao acesso pelas Fun\xe7\xf5es do admin em Estudos Jur\xeddicos.",null,C.bn,null,null,null,null,null,null,null,null)
D.dXm=new B.a9c("Gerar Explica\xe7\xf5es (IA)","IA gera explica\xe7\xf5es artigo por artigo",null,null)
D.z5=new B.abg(0,"pan")
D.G8=new B.abg(1,"scale")
D.dZx=new B.abg(2,"rotate")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ekp","dIA",()=>A.P("art(?:igo)?\\.?\\s*(\\d+[\\.\\d]*(?:-[A-Z])?(?:\xba|\xb0)?)",!1,!1,!1,!1))
x($,"edS","df_",()=>{var w=A.GL(D.aZM)
return new B.aoa(B.e77(),B.e78(),B.e79(),B.e7a(),w)})})()};
(a=>{a["yBfMKy12JZDm1APTh5zu+3wWF1o="]=a.current})($__dart_deferred_initializers__);