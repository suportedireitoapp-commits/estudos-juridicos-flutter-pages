((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,G,O,H,P,Q,R,S,T,U,V,W,X,Y,Z,A_,A0,F,A1,A2,I,A3,A4,A5,A6,A7,K,B={
TV(d){var x=d==null?null:C.b.q(J.a1(d))
return x==null?"":x},
elZ(d,e,f,g,h){return new B.mp(f,d,h,g,e)},
em0(d){return B.em_(d)},
em_(d){var x,w,v=new B.b1Y(),u=J.P(d),t=u.h(d,"numero")
if(t==null)t=u.h(d,"artigo")
t=B.TV(t==null?u.h(d,"numero_artigo"):t)
x=B.TV(u.h(d,"caput"))
w=u.h(d,"texto")
return new B.mp(t,x,B.TV(w==null?u.h(d,"conteudo"):w),v.$1(u.h(d,"paragrafos")),v.$1(u.h(d,"incisos")))},
erv(d,e,f,g,h,i){return new B.qD(e,f,g,i,h,d)},
edI(d){var x=C.b.cI(d,A.S("^art\\.?\\s*",!1,!1,!1,!1),""),w=A.S("[\xba\xb0]",!0,!1,!1,!1)
return C.b.q(A.a6(x,w,""))},
eMS(d){var x,w,v,u,t,s,r=A.a([],y.s)
for(x=$.ek_().hL(0,d),x=new A.o4(x.a,x.b,x.c),w=y.F;x.t();){v=x.d
u=(v==null?w.a(v):v).b[1]
u.toString
t=A.S("[\xba\xb0]",!0,!1,!1,!1)
u=A.a6(u,t,"")
t=A.S("\\.+$$",!0,!1,!1,!1)
s=A.a6(u,t,"")
if(!C.c.k(r,s))r.push(s)}return r},
eff(d,e){var x,w,v,u,t,s=A.S("art(?:igo)?\\.?\\s*"+A.GM(e)+"[\xba\xb0]?",!1,!1,!1,!1).bo(d)
if(s==null)return""
x=Math.max(0,s.b.index-60)
w=d.length
v=Math.min(w,s.gcO(0)+60)
u=C.b.Z(d,x,v)
t=x>0?"\u2026":""
w=v<w?"\u2026":""
return t+u+w},
ePM(b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5="^art\\.?\\s*",b6=y.N,b7=A.H(b6,y.J),b8=A.H(b6,b6)
if(c1)for(x=D.GC.gbW(D.GC),x=x.gS(x);x.t();){w=x.gC(x)
v=w.a
u=A.eT(v,b4,b4)<=9?"\xba":""
w=w.b
b7.m(0,v,new B.mp("Art. "+v+u,w,w,C.t,C.t))
b8.m(0,v,b7.h(0,v).a)}for(x=J.aj(b9);x.t();){w=x.gC(x)
v=w.a
u=A.S(b5,!1,!1,!1,!1)
u=A.h2(v,u,"",0)
t=A.S("[\xba\xb0]",!0,!1,!1,!1)
s=C.b.q(A.a6(u,t,""))
if(s.length!==0){u=A.S("^\\d",!0,!1,!1,!1)
u=!u.b.test(s)}else u=!0
if(u)continue
r=b7.h(0,s)
if(r==null||w.c.length>r.c.length)b7.m(0,s,w)
b8.m(0,s,C.b.O(v,"Art")?v:"Art. "+s)}q=c0==null?b4:B.edI(c0)
p=A.a([],y.S)
o=A.au(b6)
for(x=new A.fa(b7,b7.r,b7.e),w=y.s,v=y.U;x.t();){u=x.d
t=u.a
n=A.S(b5,!1,!1,!1,!1)
t=A.h2(t,n,"",0)
n=A.S("[\xba\xb0]",!0,!1,!1,!1)
m=C.b.q(A.a6(t,n,""))
for(u=B.eMS(new A.R(A.a([u.c,u.b],w),new B.dKM(),v).a3(0,"\n")),t=u.length,l=0;l<u.length;u.length===t||(0,A.I)(u),++l){k=u[l]
if(k!==m&&b7.V(0,k)){p.push(new B.H9(m,k,""))
o.v(0,A.a([m,k],w))}}}if(c1)for(l=0;l<36;++l){j=D.cie[l]
if(!C.c.aO(p,new B.dKN(j)))p.push(new B.H9(j.a,j.b,j.c))
o.v(0,A.a([j.a,j.b],w))}i=A.au(b6)
x=q==null
v=!x
if(v){i.E(0,q)
for(u=p.length,l=0;l<p.length;p.length===u||(0,A.I)(p),++l){h=p[l]
t=h.a
if(t===q)i.E(0,h.b)
if(h.b===q)i.E(0,t)}}else if(c1)i.v(0,D.GC.gbX(D.GC))
else i.v(0,o)
g=new B.dKS()
u=i.$ti.i("R<1>")
f=A.G(new A.R(i,b7.gjm(b7),u),u.i("J.E"))
C.c.b9(f,g)
u=y.O
t=u.i("J.E")
if(x)e=A.G(new A.R(p,new B.dKO(i),u),t)
else e=A.G(new A.R(p,new B.dKP(q),u),t)
d=new B.dKT(b8,q)
a0=A.a([],y.n)
if(v&&b7.V(0,q)){x=A.au(b6)
for(v=e.length,l=0;u=e.length,l<u;e.length===v||(0,A.I)(e),++l){h=e[l]
if(h.b===q)x.E(0,h.a)}v=A.au(b6)
for(l=0;l<e.length;e.length===u||(0,A.I)(e),++l){h=e[l]
if(h.a===q)v.E(0,h.b)}u=x.nu(0,v)
a1=A.G(u,A.N(u).c)
C.c.b9(a1,g)
u=x.cX(v)
a2=A.G(u,A.N(u).c)
C.c.b9(a2,g)
x=v.cX(x)
a3=A.G(x,A.N(x).c)
C.c.b9(a3,g)
x=A.a([q],w)
C.c.v(x,a1)
w=new B.dKL(new B.dKW(Math.max(a2.length,Math.max(x.length,a3.length))),a0,d)
w.$2(a2,12)
w.$2(x,142)
w.$2(a3,272)}else{a4=Math.max(1,Math.min(3,C.l.f9(Math.sqrt(f.length))))
for(a5=0;a5<f.length;++a5)a0.push(d.$2(f[a5],new A.v(C.m.a4(a5,a4)*160+20,C.m.jZ(a5,a4)*80+20)))}a6=new B.dKU()
a7=A.H(b6,y.A)
for(b6=f.length,x=y.T,l=0;l<f.length;f.length===b6||(0,A.I)(f),++l){a8=f[l]
w=b7.h(0,a8)
w.toString
v=b8.h(0,a8)
if(v==null)v="Art. "+a8
u=A.a([],x)
for(t=C.c.gS(e),n=new A.j9(t,new B.dKQ(a8));n.t();){a9=t.gC(0)
b0=a9.a
b1=b8.h(0,b0)
if(b1==null)b1="Art. "+b0
b2=b7.h(0,b0)
if((b2==null?b4:b2.b.length!==0)===!0)b2=b7.h(0,b0).b
else{b2=b7.h(0,b0)
b2=b2==null?b4:b2.c
b2=B.eaB(b2==null?"":b2)}a9=a9.c
if(!(a9.length!==0)){a9=b7.h(0,b0)
a9.toString
a9=B.eff(a6.$1(a9),a8)}u.push(new B.a6g(b0,b1,b2,a9))}t=A.a([],x)
for(n=C.c.gS(e),a9=new A.j9(n,new B.dKR(a8));a9.t();){b0=n.gC(0)
b1=b0.b
b2=b8.h(0,b1)
if(b2==null)b2="Art. "+b1
b3=b7.h(0,b1)
if((b3==null?b4:b3.b.length!==0)===!0)b3=b7.h(0,b1).b
else{b3=b7.h(0,b1)
b3=b3==null?b4:b3.c
b3=B.eaB(b3==null?"":b3)}b0=b0.c
t.push(new B.a6g(b1,b2,b3,b0.length!==0?b0:B.eff(a6.$1(w),b1)))}a7.m(0,a8,new B.auB(a8,v,u,t))}return new B.bil(a0,e,a7)},
eaB(d){return new A.ab(A.a(d.split("\n"),y.s),new B.dBX(),y.e).eD(0,new B.dBY(),new B.dBZ())},
aZL(d){return B.eKV(d)},
eKV(d){var x=0,w=A.l(y.C),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aZL=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=D.Q5
x=1
break}m=$.b_().b
m===$&&A.f()
s=m
u=4
r=A.a([],y.d)
q=0,m=y.P
case 7:if(!(q<2000)){x=9
break}x=10
return A.b(s.a0(d).az(0,"numero,caput,texto,paragrafos,incisos").jx(q,q+999).aF(0,C.eW),$async$aZL)
case 10:p=f
o=J.dv(p,m)
l=o
J.ej(r,new A.ab(l,B.dWf(),A.f7(l).i("ab<b0.E,mp>")))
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
return A.b(s.a0(d).az(0,"*").bA(500).aF(0,C.eW),$async$aZL)
case 11:p=f
n=p
m=J.dv(n,y.P)
l=A.N(m).i("ab<b0.E,mp>")
m=A.G(new A.ab(m,B.dWf(),l),l.i("at.E"))
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$aZL,w)},
exf(d,e,f,g,h){return new B.Kr(f,h,g,d,e,null)},
edO(d){var x,w,v=A.a([],y.a)
for(x=A.a2(d).i("R<1>"),w=0;w<5;++w)C.c.v(v,new A.R(d,new B.dLC(D.aef[w]),x))
return v},
epH(d){var x,w
if(d instanceof A.vM){x=d.b
if(y.f.b(x)&&J.w(x,"error")!=null)return A.n(J.w(x,"error"))
w=d.c
return w==null?"Erro "+d.a:w}if(d instanceof A.Eb)return d.a
return C.b.cI(A.n(d),"Bad state: ","")},
bde(d){return B.epD(d)},
epD(d){var x=0,w=A.l(y.C),v,u,t,s,r,q,p,o
var $async$bde=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:p=$.b_().b
p===$&&A.f()
u=A.a([],y.d)
t=d.e,s=y.P,r=0
case 3:if(!(r<2000)){x=5
break}o=J
x=6
return A.b(p.a0(t).az(0,"numero,caput,texto,incisos,paragrafos").jx(r,r+999).aF(0,C.eW),$async$bde)
case 6:q=o.dv(f,s)
C.c.v(u,new A.ab(q,B.dWf(),A.N(q).i("ab<b0.E,mp>")).bE(0,new B.bdf()))
if(q.gD(q)<1000){x=5
break}case 4:r+=1000
x=3
break
case 5:v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bde,w)},
bdg(d){return B.epE(d)},
epE(d){var x=0,w=A.l(y.g),v,u,t,s,r,q,p,o,n,m,l,k
var $async$bdg=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:n=$.b_().b
n===$&&A.f()
u=y.N
t=y.B
s=A.H(u,y.Q)
m=r=y.j
l=J
k=r
x=3
return A.b(n.h_("contar_cache_por_lei",A.a5(["p_tabela",d.e],u,t),t).aF(0,C.eW),$async$bdg)
case 3:m,t=l.dv(k.a(f),y.P),n=A.N(t),t=new A.bk(t,t.gD(t),n.i("bk<b0.E>")),n=n.i("b0.E")
case 4:if(!t.t()){x=5
break}q=t.d
if(q==null)q=n.a(q)
p=J.P(q)
o=p.h(q,"modos_cached")
q=p.h(q,"artigo_numero")
q=q==null?null:C.b.q(J.a1(q))
if(q==null)q=""
s.m(0,q,r.b(o)?J.bB(o,new B.bdh(),u).dd(0):A.au(u))
x=4
break
case 5:v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bdg,w)},
bdi(d,e,f,g){return B.epF(d,e,f,g)},
epF(d,e,f,g){var x=0,w=A.l(y.N),v,u,t,s,r,q
var $async$bdi=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:q=$.b_().b
q===$&&A.f()
u=q.gaL().e.a
if(u==null)throw A.y(A.aS("Entre na sua conta para gerar explica\xe7\xf5es."))
q=q.ax
q===$&&A.f()
t=y.N
s=A.a5(["Authorization","Bearer "+u.c],t,t)
x=3
return A.b(q.kd("assistente-juridica",A.a5(["mode",d,"artigoTexto",e,"artigoNumero",f,"leiNome",g],t,t),s).aF(0,S.D7),$async$bdi)
case 3:r=i.a
if(y.f.b(r)){q=J.P(r)
if(q.h(r,"error")!=null)throw A.y(A.aS(A.n(q.h(r,"error"))))
v=B.TV(q.h(r,"reply"))
x=1
break}v=""
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bdi,w)},
bdj(d,e,f,g){return B.epG(d,e,f,g)},
epG(d,e,f,g){var x=0,w=A.l(y.H),v,u
var $async$bdj=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:u=$.b_().b
u===$&&A.f()
v=y.N
x=2
return A.b(u.a0("artigo_ai_cache").ex(0,A.a5(["tabela_codigo",d.e,"numero_artigo",e,"tipo",f,"conteudo",g],v,v)).aF(0,C.eW),$async$bdj)
case 2:return A.j(null,w)}})
return A.k($async$bdj,w)},
ex8(d){return new B.Kn(d,null)},
mp:function mp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b1Y:function b1Y(){},
b1Z:function b1Z(){},
b2_:function b2_(){},
qD:function qD(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
AY:function AY(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
H9:function H9(d,e,f){this.a=d
this.b=e
this.c=f},
hr:function hr(d,e,f){this.a=d
this.b=e
this.c=f},
a6g:function a6g(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
auB:function auB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bil:function bil(d,e,f){this.a=d
this.b=e
this.c=f},
dKM:function dKM(){},
dKN:function dKN(d){this.a=d},
dKS:function dKS(){},
dKO:function dKO(d){this.a=d},
dKP:function dKP(d){this.a=d},
dKT:function dKT(d,e){this.a=d
this.b=e},
dKW:function dKW(d){this.a=d},
dKL:function dKL(d,e,f){this.a=d
this.b=e
this.c=f},
dKU:function dKU(){},
dKV:function dKV(){},
dKQ:function dKQ(d){this.a=d},
dKR:function dKR(d){this.a=d},
dBX:function dBX(){},
dBY:function dBY(){},
dBZ:function dBZ(){},
afs:function afs(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bYh:function bYh(d){this.a=d},
Kr:function Kr(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ams:function ams(d,e){var _=this
_.d=!0
_.e=null
_.f=!1
_.r=null
_.w=$
_.x=!1
_.y=!0
_.z=!1
_.cl$=d
_.au$=e
_.c=_.a=null},
d_Y:function d_Y(d,e){this.a=d
this.b=e},
d_Z:function d_Z(d,e,f){this.a=d
this.b=e
this.c=f},
d0_:function d0_(d){this.a=d},
d_V:function d_V(d,e){this.a=d
this.b=e},
d_W:function d_W(d){this.a=d},
d_X:function d_X(d){this.a=d},
d_U:function d_U(d){this.a=d},
d03:function d03(){},
d04:function d04(){},
d02:function d02(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d05:function d05(d,e){this.a=d
this.b=e},
d00:function d00(d,e,f){this.a=d
this.b=e
this.c=f},
d01:function d01(d,e){this.a=d
this.b=e},
aOP:function aOP(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
Sv:function Sv(d,e){this.c=d
this.a=e},
aLk:function aLk(){this.d="citado-por"
this.c=this.a=null},
cb3:function cb3(d){this.a=d},
cb2:function cb2(d,e){this.a=d
this.b=e},
cb1:function cb1(d,e){this.a=d
this.b=e},
anX:function anX(d,e){this.c=d
this.a=e},
dLC:function dLC(d){this.a=d},
a9a:function a9a(d,e,f){this.a=d
this.b=e
this.c=f},
HO:function HO(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
avr:function avr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=!1},
bdk:function bdk(){},
bdl:function bdl(d){this.a=d},
bdm:function bdm(d){this.a=d},
bdn:function bdn(){},
bdf:function bdf(){},
bdh:function bdh(){},
Kn:function Kn(d,e){this.c=d
this.a=e},
aUn:function aUn(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
cZh:function cZh(d,e){this.a=d
this.b=e},
cZb:function cZb(d){this.a=d},
cZd:function cZd(d,e){this.a=d
this.b=e},
cZa:function cZa(d,e){this.a=d
this.b=e},
cZ9:function cZ9(){},
cZc:function cZc(d){this.a=d},
cZe:function cZe(d){this.a=d},
cZf:function cZf(d,e){this.a=d
this.b=e},
cZg:function cZg(d){this.a=d},
cZ6:function cZ6(){},
cZ7:function cZ7(d,e,f){this.a=d
this.b=e
this.c=f},
cZ5:function cZ5(d,e,f){this.a=d
this.b=e
this.c=f},
cZ8:function cZ8(d,e,f){this.a=d
this.b=e
this.c=f},
cZ4:function cZ4(d,e,f){this.a=d
this.b=e
this.c=f},
apD:function apD(){},
bkp(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.al(0,e)
w=f.al(0,e)
return e.ag(0,w.oF(A.aB(x.tM(w)/t,0,1)))},
er8(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.al(0,q),o=e.b,n=o.al(0,q),m=e.d,l=m.al(0,q),k=p.tM(n),j=n.tM(n),i=p.tM(l),h=l.tM(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bkp(d,q,o),B.bkp(d,o,x),B.bkp(d,x,m),B.bkp(d,m,q)]
v=A.ee()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bj()},
e9H(d,e,f){return Math.log(f/d)/Math.log(e/100)},
ebj(d,e){var x,w,v,u,t,s,r=new A.cY(new Float64Array(16))
r.bR(d)
r.kB(r)
x=e.a
w=e.b
v=new A.dG(new Float64Array(3))
v.ef(x,w,0)
v=r.kQ(v)
u=e.c
t=new A.dG(new Float64Array(3))
t.ef(u,w,0)
t=r.kQ(t)
w=e.d
s=new A.dG(new Float64Array(3))
s.ef(u,w,0)
s=r.kQ(s)
u=new A.dG(new Float64Array(3))
u.ef(x,w,0)
u=r.kQ(u)
x=new A.dG(new Float64Array(3))
x.bR(v)
w=new A.dG(new Float64Array(3))
w.bR(t)
v=new A.dG(new Float64Array(3))
v.bR(s)
t=new A.dG(new Float64Array(3))
t.bR(u)
return new F.PR(x,w,v,t)},
e9v(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.N,w=0;w<4;++w){v=r[w]
u=B.er8(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.v(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.v(x.a,t)}return B.dV8(x)},
dV8(d){return new A.v(A.dHx(C.l.aS(d.a,9)),A.dHx(C.l.aS(d.b,9)))},
eFT(d,e){if(d.u(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.F:C.B},
OL:function OL(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
ai9:function ai9(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.em$=f
_.bQ$=g
_.c=_.a=null},
chk:function chk(){},
aMy:function aMy(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
ahK:function ahK(d,e){this.a=d
this.b=e},
ap1:function ap1(){}},D,A8,A9,E,Aa,Ab,Ac,Ad,Ae,Af
J=c[1]
A=c[0]
C=c[2]
L=c[705]
M=c[580]
N=c[699]
G=c[540]
O=c[537]
H=c[246]
P=c[475]
Q=c[710]
R=c[709]
S=c[577]
T=c[313]
U=c[324]
V=c[535]
W=c[707]
X=c[262]
Y=c[708]
Z=c[323]
A_=c[289]
A0=c[706]
F=c[100]
A1=c[704]
A2=c[477]
I=c[99]
A3=c[701]
A4=c[491]
A5=c[545]
A6=c[309]
A7=c[385]
K=c[548]
B=a.updateHolder(c[6],B)
D=c[698]
A8=c[703]
A9=c[702]
E=c[259]
Aa=c[652]
Ab=c[265]
Ac=c[673]
Ad=c[418]
Ae=c[320]
Af=c[700]
B.mp.prototype={}
B.qD.prototype={}
B.AY.prototype={}
B.H9.prototype={}
B.hr.prototype={}
B.a6g.prototype={}
B.auB.prototype={}
B.bil.prototype={}
B.afs.prototype={
A(d){var x=null,w=A.Z(new A.bW(C.a8,x,x,new A.dL(new B.bYh(d),"Voltar",x),x),1),v=y.p,u=A.a([A.d(this.c,x,1,C.w,x,x,Ab.Aw,C.I,x,x)],v),t=this.d
if(t!=null&&t.length!==0)u.push(A.d(t,x,1,C.w,x,x,C.bD,C.I,x,x))
u=A.x(u,C.j,x,C.am,C.e,0,C.i)
t=this.e
return A.r(x,A.cg(!1,new A.b4(C.i1,new A.C(C.cc,A.M(A.a([w,new A.bO(1,C.al,u,x),A.Z(new A.bW(C.aD,x,x,t==null?Z.nY:t,x),1)],v),C.j,x,C.d,C.e,0,x,x),x),x),C.W,!0),C.h,x,x,X.l2,x,x,x,x,x,x,x,x)},
gaq(){return this.c}}
B.Kr.prototype={
K(){return new B.ams(null,null)}}
B.ams.prototype={
gPJ(){var x,w=this,v=w.w
if(v===$){x=A.ct(null,A7.iF,null,1,null,w)
w.w!==$&&A.ba()
w.w=x
v=x}return v},
aKc(d){var x,w,v=this
if(d!=null)v.x=d
if(!v.x||v.z||!v.y){x=v.gPJ()
x.aX(0)
w=x.x
w===$&&A.f()
if(w===0)x.sB(0,0.25)}else{x=v.gPJ()
w=x.r
if(!(w!=null&&w.a!=null))x.hp(0)}},
aKb(){return this.aKc(null)},
b6(){var x,w=this
w.bL()
x=w.c
x.toString
w.y=A.m7(x).a
x=w.c
x.toString
w.z=A.ac(x,C.aw,y.w).w.ax
w.aKb()},
a2(){this.a7()
this.PI()},
p(){this.gPJ().p()
this.b6o()},
PI(){return this.bh3()},
bh3(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$PI=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k={}
x=3
return A.b(A.bj(),$async$PI)
case 3:j=e
if(s.c!=null)s.l(new B.d_Y(s,j))
r=s.a
q=r.r
if(q==null)q=D.Q5
k.a=q
p=r.c
r=r.f
o=C.b.q(p==null?"":p).toUpperCase()
n=A.b8(B.edI(r==null?"":r),null)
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
return A.b(B.aZL(r),$async$PI)
case 10:h.a=e
u=2
x=9
break
case 7:u=6
i=t.pop()
k.a=D.Q5
x=9
break
case 6:x=2
break
case 9:case 5:if(s.c==null){x=1
break}s.l(new B.d_Z(k,s,m))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$PI,w)},
Pm(){var x=0,w=A.l(y.H),v=this
var $async$Pm=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:v.l(new B.d0_(v))
x=3
return A.b(A.bj(),$async$Pm)
case 3:x=2
return A.b(e.aP("String","grafo-banner-dismissed","1"),$async$Pm)
case 2:return A.j(null,w)}})
return A.k($async$Pm,w)},
b8I(d){var x=this,w=null,v=x.e,u=v==null?w:v.c.h(0,d.a)
if(u==null)return
x.l(new B.d_V(x,d))
v=x.c
v.toString
A.dp(C.K,C.C.j(0.3),new B.d_W(u),w,v,!0,!0,!0,w,w,w,!1,!1,y.H).fj(new B.d_X(x))},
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
if(i&&k.a.length!==0){w=C.aW.j(0.6)
r=A.p(999)
q=k.b.length
w=A.r(l,A.d(x?""+k.a.length+" arts \xb7 "+q+" conex\xf5es":""+q+" conex\xf5es",l,l,l,l,l,C.bD,l,l,l),C.h,l,l,new A.u(w,l,l,r,l,l,C.k),l,l,l,l,C.fJ,l,l,l)}else w=l
r=y.p
w=A.a([new B.afs("Grafo de Conex\xf5es",j,w,l)],r)
if(!m.f&&!m.d&&i&&k.a.length!==0){j=C.o.j(0.1)
q=A.ah(C.o.j(0.2),1)
p=A.p(12)
o=A.Z(A.eF(A.bA(x?D.clQ:A.a([A.bA(l,l,l,l,l,l,l,l,l,l,"Este mapa mostra s\xf3 o "+t+": "),D.dSZ,D.dSS,D.dT4,D.dSr],y.R),l,l,l,l,l,l,l,l,l,l),l,l,l,D.dYu,l),1)
n=C.aW.j(0.6)
w.push(A.r(l,A.M(A.a([D.brb,C.V,o,A.aX(!1,C.H,!0,l,A.az(!1,l,!0,D.dO6,C.b1,!0,l,l,l,l,l,l,l,l,l,l,l,m.gbp6(),l,l,l,l,l,l,l),C.h,n,0,l,l,C.b1,l,l,C.S)],r),C.n,l,C.d,C.e,0,l,l),C.h,l,l,new A.u(j,l,q,p,l,l,C.k),l,l,l,N.MH,C.bb,l,l,l))}if(m.d)j=C.f4
else if(!i||k.a.length===0||s)j=new A.C(Af.a0y,A.x(A.a([D.bsE,C.z,D.e7B,C.M,A.d(x?"Este artigo n\xe3o cita outros dispositivos, ou a lei n\xe3o possui refer\xeancias cruzadas detectadas.":"O "+t+" n\xe3o cita outro artigo e nenhum artigo cita ele nas refer\xeancias detectadas.",l,l,l,l,l,A3.awv,C.I,l,l)],r),C.j,l,C.am,C.e,0,C.i),l)
else{j=A.a([A.cW(0,m.bzT(k),l,0,0,0)],r)
if(m.r==null){i=C.y.j(0.9)
r=A.ah(C.a0.j(0.5),1)
q=A.p(999)
j.push(A.be(l,A.aR(A.r(l,A.d(x?"Toque em um artigo para ver suas conex\xf5es":"Toque em um artigo ligado ao "+t,l,l,l,l,l,C.bD,l,l,l),C.h,l,l,new A.u(i,l,r,q,l,l,C.k),l,l,l,l,Ad.a09,l,l,l),l,l,l),l,l,0,0,12,l))}j=new A.aN(C.U,l,C.Z,C.v,j,l)}w.push(A.Z(j,1))
return A.bx(l,C.L,A.x(w,C.j,l,C.d,C.e,0,C.i),l,l,l)},
bzT(d){var x=d.a,w=A.a2(x).i("ab<1,U>")
return A.dn(new B.d02(this,new A.ab(x,new B.d03(),w).j9(0,C.q5)+180,new A.ab(x,new B.d04(),w).j9(0,C.q5)+100,d))}}
B.aOP.prototype={
aM(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
$.aH()
x=A.b3()
x.r=C.a0.j(0.55).gB(0)
for(w=a6.a,v=a6.b,u=0;u<w;u+=20)for(t=0;t<v;t+=20)a5.b0(new A.v(u,t),1,x)
$.aH()
s=A.b3()
s.r=C.o.gB(0)
s.c=2
s.b=C.b8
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
if(a3>a2)a5.bM(new A.v(i+h*a2,f+e*a2),new A.v(i+h*a3,f+e*a3),s)
a1+=13}i=$.aH()
f=A.a([],q)
a4=new A.bV(i.r,C.ao,null,null,f)
f.push(new A.cQ(j,g))
a4.dl()
j-=h*10
i=-e*5
e=g-e*10
h*=5
g=new A.bl(j+i,e+h)
f.push(g)
a0=a4.f
if(a0!=null)g.cW(a0)
a4.dl()
j=new A.bl(j-i,e-h)
f.push(j)
i=a4.f
if(i!=null)j.cW(i)
a4.dl()
j=new A.dQ()
f.push(j)
i=a4.f
if(i!=null)j.cW(i)
a4.dl()
a5.bv(a4,r)}},
cL(d){return d.d!==this.d||d.b!==this.b||d.c!==this.c}}
B.Sv.prototype={
K(){return new B.aLk()}}
B.aLk.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.a.c,q=A.ac(d,C.T,y.w).w,p=A.r(s,s,C.h,s,s,new A.u(C.a2.j(0.2),s,s,A.p(999),s,s,C.k),s,4,s,V.y4,s,s,s,40),o=A.Z(A.d(r.b,s,1,C.w,s,s,D.dUR,s,s,s),1),n=C.aW.j(0.6),m=y.p
n=A.M(A.a([o,A.aX(!1,C.H,!0,s,A.az(!1,s,!0,D.dOd,C.b1,!0,s,s,s,s,s,s,s,s,s,s,s,new B.cb3(d),s,s,s,s,s,s,s),C.h,n,0,s,s,C.b1,s,s,C.S)],m),C.j,s,C.d,C.e,0,s,s)
o=r.c
x=r.d
w=A.M(A.a([t.aue("citado-por","\xc9 citado por",o.length),C.bx,t.aue("cita","Cita",x.length)],m),C.j,s,C.d,C.e,0,s,s)
if(t.d==="citado-por")if(o.length===0)o=D.cw6
else{x=A.a([],m)
for(v=o.length,u=0;u<o.length;o.length===v||(0,A.I)(o),++u)C.c.v(x,A.a([t.axD(o[u],!0),C.z],m))
o=x}else if(x.length===0)o=D.cqb
else{o=A.a([],m)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.I)(x),++u)C.c.v(o,A.a([t.axD(x[u],!1),C.z],m))}return A.r(s,A.x(A.a([p,new A.C(D.b4j,n,s),new A.C(A9.a0h,w,s),A.Z(A.bo(!0,s,o,s,s,D.b4a,s,s,C.B,!1),1)],m),C.j,s,C.d,C.e,0,C.i),C.h,s,s,A8.WG,s,q.a.b*0.8,s,s,s,s,s,s)},
aue(d,e,f){var x=null,w=this.d===d,v=w?C.o:C.aW.j(0.5),u=A.p(12),t=A.p(12),s=f>0?" ("+f+")":""
return A.Z(A.aX(!1,C.H,!0,u,A.az(!1,t,!0,new A.C(Ae.jO,A.d(e+s,x,x,x,x,x,A.ae(x,x,w?C.f:C.a2,x,x,x,x,x,x,x,x,12,x,x,C.p,x,x,!0,x,x,x,x,x,x,x,x),C.I,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.cb2(this,d),x,x,x,x,x,x,x),C.h,v,0,x,x,x,x,x,C.S),1)},
axD(d,e){var x,w,v,u,t,s=null,r=this.a.c,q=e?C.aW.j(0.4):C.o.j(0.1),p=A.ah(e?C.a0.j(0.5):C.o.j(0.2),1),o=A.p(12),n=e?C.ma:C.ll,m=d.b,l=y.p
n=A.a([A.M(A.a([A.al(n,e?C.a2:C.o,s,s,s,14),C.O,A.d(m,s,s,s,s,s,E.hf,s,s,s)],l),C.j,s,C.d,C.e,0,s,s)],l)
x=d.d
if(x.length!==0){w=C.L.j(0.6)
v=A.ah(C.a0.j(0.3),1)
u=A.p(8)
C.c.v(n,A.a([C.z,A.r(s,A.x(A.a([D.e9M,C.aa,this.bQp(x,e?r.a:d.a)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.u(w,s,v,u,s,s,C.k),s,s,s,C.DB,A1.a0G,s,s,s)],l))}n.push(C.z)
x=C.o.j(0.05)
w=A.ah(C.o.j(0.1),1)
v=A.p(8)
u=y.R
t=r.b
n.push(A.r(s,A.x(A.a([D.efT,C.aa,A.eF(e?A.bA(A.a([D.auT,A.bA(s,s,s,s,s,s,s,s,s,C.bh,m),D.dSB,A.bA(s,s,s,s,s,s,s,s,s,C.bh,t),A.bA(s,s,s,s,s,s,s,s,s,s,". Isso significa que o conte\xfado do "+m+" depende ou complementa o que est\xe1 disposto no "+t+". Para compreens\xe3o completa, ambos devem ser lidos em conjunto.")],u),s,s,s,s,s,s,s,s,s,s):A.bA(A.a([D.auT,A.bA(s,s,s,s,s,s,s,s,s,C.bh,t),D.dTd,A.bA(s,s,s,s,s,s,s,s,s,C.bh,m),A.bA(s,s,s,s,s,s,s,s,s,s," em seu texto. Isso indica que o conte\xfado do "+t+" se baseia, remete ou condiciona algo ao que est\xe1 previsto no "+m+".")],u),s,s,s,s,s,s,s,s,s,s),s,s,s,D.dVt,s)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.u(x,s,w,v,s,s,C.k),s,s,s,C.DB,C.oU,s,s,s))
n.push(C.z)
m=d.c
n.push(new A.C(C.DB,A.d(m.length===0?"Sem texto dispon\xedvel":m,s,s,s,s,s,D.dWi,s,s,s),s))
return A.r(s,A.x(n,C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.u(q,s,p,o,s,s,C.k),s,s,s,s,C.bb,s,s,s)},
bQp(d,e){var x,w,v,u,t,s,r,q=null,p=A.S("(art(?:igo)?\\.?\\s*"+A.GM(e)+"[\xba\xb0]?)",!1,!1,!1,!1),o=A.a([],y.o)
for(x=p.hL(0,d),x=new A.o4(x.a,x.b,x.c),w=y.F,v=0;x.t();){u=x.d
t=(u==null?w.a(u):u).b
s=t.index
if(s>v){r=C.b.Z(d,v,s)
o.push(new A.bm(r,q,q,C.a3,q,q,q,q,q,q,q))}v=s+t[0].length
t=C.b.Z(d,s,v)
o.push(new A.bm(t,q,q,C.a3,q,q,q,q,q,q,D.dXt))}if(v<d.length)o.push(A.bA(q,q,q,q,q,q,q,q,q,q,C.b.aA(d,v)))
return A.eF(A.bA(o,q,q,q,q,q,q,q,q,q,q),q,q,q,D.e0O,q)}}
B.anX.prototype={
A(d){var x=null
return new A.C(T.ks,A.d(this.c,x,x,x,x,x,C.eN,C.I,x,x),x)}}
B.a9a.prototype={}
B.HO.prototype={
tG(d,e,f,g,h,i,j,k,l,a0,a1){var x=this,w=a0==null?x.a:a0,v=i==null?x.b:i,u=d==null?x.c:d,t=k==null?x.d:k,s=l==null?x.e:l,r=a1==null?x.f:a1,q=g==null?x.r:g,p=h==null?x.x:h,o=f==null?x.y:f,n=e==null?x.z:e,m=j==null?x.Q:j
return new B.HO(w,v,u,t,s,r,q,x.w,p,o,n,m)},
bWZ(d,e){var x=null
return this.tG(x,x,x,d,x,e,x,x,x,x,x)},
aPb(d){var x=null
return this.tG(x,d,x,x,x,x,x,x,x,x,x)},
bX0(d,e){var x=null
return this.tG(x,x,x,x,x,x,x,x,d,x,e)},
bWY(d,e){var x=null
return this.tG(d,x,x,x,x,x,x,x,e,x,x)},
bWM(d){var x=null
return this.tG(x,x,d,x,x,x,x,x,x,x,x)},
bWT(d){var x=null
return this.tG(x,x,x,x,x,x,x,d,x,x,x)},
bWO(d){var x=null
return this.tG(x,x,x,x,d,x,x,x,x,x,x)},
bX_(d,e){var x=null
return this.tG(x,x,x,d,x,x,x,x,x,e,x)},
bWR(d){var x=null
return this.tG(x,x,x,x,x,x,d,x,x,x,x)},
bWV(d){var x=null
return this.tG(x,x,x,x,x,x,x,x,x,d,x)}}
B.avr.prototype={
I9(d,e){var x,w,v,u=new A.aK(Date.now(),0,!1),t=new B.bdk(),s=A.n(t.$1(A.j5(u))),r=A.n(t.$1(A.kw(u)))
t=A.n(t.$1(A.Bd(u)))
x=this.f
w=x.a
v=A.G(w.Q,y.K)
v.push(new B.a9a(s+":"+r+":"+t,d,e))
x.sB(0,w.bWR(v))},
Qp(d){return this.I9(d,"info")},
hT(){this.r=!0
var x=this.f
x.sB(0,x.a.bWV(!1))
this.Qp("\u23f9\ufe0f Processamento interrompido pelo usu\xe1rio.")},
zO(d,e){return this.c2D(d,e)},
c2D(b8,b9){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7
var $async$zO=A.h(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b4=s.f
if(b4.a.a){x=1
break}h=B.edO(b8)
g=A.a2(h).i("R<1>")
f=A.G(new A.R(h,new B.bdl(b9),g),g.i("J.E"))
h=f.length
if(h===0){x=1
break}s.r=!1
b4.sB(0,new B.HO(!0,"","","",0,0,0,h,0,0,0,D.abN))
s.Qp("\ud83d\ude80 Iniciando processamento de "+f.length+" lei(s)...")
h=y.H,g=s.d,e=s.c,d=y.s,a0=y.U,a1=a0.i("J.E"),a2=s.b,a3=y.N,a4=y.Q,a5=s.a,a6=0
case 3:if(!(a7=f.length,a6<a7)){x=5
break}if(s.r){x=5
break}r=f[a6]
b4.sB(0,b4.a.bWZ(a6,r.b+" ("+r.c+")"))
s.Qp("\ud83d\udcd6 Processando: "+r.b+" ("+r.c+")")
q=null
u=7
x=10
return A.b(a5.$1(r),$async$zO)
case 10:q=c1
u=2
x=9
break
case 7:u=6
b5=t.pop()
s.I9("\u274c Erro ao carregar artigos de "+r.c,"error")
a7=b4.a
b4.sB(0,a7.aPb(a7.z+1))
x=4
break
x=9
break
case 6:x=2
break
case 9:p=A.H(a3,a4)
u=12
x=15
return A.b(a2.$1(r),$async$zO)
case 15:p=c1
u=2
x=14
break
case 12:u=11
b6=t.pop()
s.Qp("\u26a0\ufe0f Fallback: verifica\xe7\xe3o individual para "+r.c)
x=14
break
case 11:x=2
break
case 14:b4.sB(0,b4.a.bX0(0,J.aq(q)))
a9=0
case 16:if(!(a9<J.aq(q))){x=17
break}if(s.r){x=17
break}o=J.w(q,a9)
n=o.a;++a9
b4.sB(0,b4.a.bWY(n,a9))
b0=J.w(p,n)
b1=A.G(new A.R(D.c5e,new B.bdm(b0==null?C.r:b0),a0),a1)
a7=b1.length
if(a7===0){a7=b4.a
b4.sB(0,a7.bWM(a7.y+1))
s.I9("\u23ed\ufe0f "+r.c+", "+A.n(n)+" [j\xe1 completo]","skip")
x=16
break}b2=0
case 18:if(!(b2<b1.length)){x=20
break}m=b1[b2]
if(s.r){x=20
break}b4.sB(0,b4.a.bWT(m))
u=22
l=o.b.length!==0?o.b:o.c
if(J.B(m,"sugerir_perguntas")){k=A.a([o.b.length!==0?o.b:o.c],d)
J.ej(k,o.e)
J.ej(k,o.d)
b3=k
l=new A.R(b3,new B.bdn(),A.a2(b3).i("R<1>")).a3(0,"\n\n")}x=25
return A.b(e.$4(m,l,n,r.b),$async$zO)
case 25:j=c1
if(J.x9(j).length===0){b3=A.aS("Resposta vazia")
throw A.y(b3)}x=26
return A.b(g.$4(r,n,m,j),$async$zO)
case 26:b3=b4.a
b4.sB(0,b3.bWO(b3.x+1))
s.I9("\u2705 "+r.c+", "+A.n(n)+" ["+A.n(m)+"]","success")
u=2
x=24
break
case 22:u=21
b7=t.pop()
i=A.a0(b7)
b3=b4.a
b4.sB(0,b3.aPb(b3.z+1))
s.I9("\u274c "+r.c+", "+A.n(n)+" ["+A.n(m)+"]: "+B.epH(i),"error")
x=24
break
case 21:x=2
break
case 24:x=27
return A.b(A.fK(C.qE,null,h),$async$zO)
case 27:case 19:b1.length===a7||(0,A.I)(b1),++b2
x=18
break
case 20:x=16
break
case 17:s.I9("\u2705 "+r.c+" finalizado!","success")
case 4:++a6
x=3
break
case 5:b4.sB(0,b4.a.bX_(a7,!1))
s.Qp("\ud83c\udf89 Processamento conclu\xeddo!")
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$zO,w)}}
B.Kn.prototype={
K(){return new B.aUn(A.au(y.N),A.i9(0,!0,null,null))}}
B.aUn.prototype={
gav3(){var x,w
this.a.toString
x=null
w=$.b_().b
w===$&&A.f()
w=w.gaL().e.a
w=w==null?null:w.r
w=w==null?null:w.z
x=w
return A.tC(x)},
p(){this.e.p()
this.a5()},
A(d){var x,w=null,v=B.edO(this.a.c)
this.a.toString
x=$.dOt()
return A.bx(w,C.L,A.x(A.a([D.fgK,A.Z(new A.f6(x.f,new B.cZh(this,v),w,w,y.m),1)],y.p),C.j,w,C.d,C.e,0,C.i),w,w,w)},
brW(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(e.length===0)return C.b5
x=A.a2(e).i("ab<1,c>")
w=A.G(new A.ab(e,new B.cZ6(),x),x.i("at.E"))
x=k.d
v=new A.R(w,x.gdN(x),A.a2(w).i("R<1>")).gD(0)
u=v===w.length
t=v>0&&!u
s=A.ah(C.a0,1)
r=A.p(8)
q=C.aW.j(0.3)
if(u)p=!0
else p=t&&j
o=y.p
q=A.a([A.az(!1,j,!0,A.r(j,A.M(A.a([k.bg7(p),C.V,A.d(d,j,j,j,j,j,E.hf,j,j,j),C.bE,A.d(""+v+"/"+w.length,j,j,j,j,j,C.bD,j,j,j)],o),C.j,j,C.d,C.e,0,j,j),C.h,q,j,j,j,j,j,j,A6.e5,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.cZ7(k,u,w),j,j,j,j,j,j,j)],o)
for(n=0;n<e.length;++n){p=A.a([],o)
if(n>0)p.push(D.b0x)
m=I.dPN(C.o,C.f,C.nK,j,C.q2,!0,x.k(0,e[n].a),C.dJ)
l=e[n]
p.push(A.az(!1,j,!0,new A.C(A5.jP,new A.aV(C.F,C.d,C.e,C.j,j,C.i,j,0,A.a([new A.aa(16,16,m,j),C.V,A.r(j,j,C.h,j,j,new A.u(l.f,j,j,j,j,j,C.af),j,8,j,j,j,j,j,8),C.V,new A.aO(1,C.P,A.d(l.b,j,1,C.w,j,j,M.pO,j,j,j),j),C.V,A.d(l.c,j,j,j,j,j,D.dX6,j,j,j)],o),j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.cZ8(k,e,n),j,j,j,j,j,j,j))
C.c.v(q,p)}return A.r(j,A.x(q,C.j,j,C.d,C.e,0,C.i),C.a1,j,j,new A.u(C.y,j,s,r,j,j,C.k),j,j,j,j,j,j,j,j)},
bg7(d){return new A.aa(16,16,I.dPN(C.o,C.f,C.nK,null,C.q2,!0,d,C.dJ),null)},
ae_(d,e,f,g){var x=null,w=A.ah(C.a0,1),v=A.p(8)
return A.Z(A.r(x,A.x(A.a([A.al(d,e,x,x,x,20),C.aa,A.d(""+f,x,x,x,x,x,L.Ix,x,x,x),A.d(g,x,x,x,x,x,C.bD,x,x,x)],y.p),C.j,x,C.d,C.e,0,C.i),C.h,x,x,new A.u(C.y,x,w,v,x,x,C.k),x,x,x,x,C.bb,x,x,x),1)},
awn(d,e,f){var x=null,w=y.p
return A.x(A.a([A.M(A.a([A.d(d,x,x,x,x,x,C.bD,x,x,x),A.d(e,x,x,x,x,x,C.bD,x,x,x)],w),C.j,x,C.em,C.e,0,x,x),C.aa,A.dE(A.p(999),A.fn(C.aW,x,C.o,x,8,x,x,C.l.U(f,0,1),x),C.a1,x)],w),C.j,x,C.d,C.e,0,C.i)}}
B.apD.prototype={
p(){var x=this,w=x.au$
if(w!=null)w.W(0,x.gcU())
x.au$=null
x.a5()},
bg(){this.bV()
this.bT()
this.cV()}}
B.OL.prototype={
K(){var x=null,w=y.z
return new B.ai9(new A.c8(x,w),new A.c8(x,w),x,x)}}
B.ai9.prototype={
gea(){var x=this.d
if(x===$){this.a.toString
x=F.eyM()
this.d=x}return x},
gZk(){var x,w=$.aJ.aR$.x.h(0,this.e).gav()
w.toString
x=y.x.a(w).gM(0)
return this.a.f.zM(new A.ag(0,0,0+x.a,0+x.b))},
ga4l(){var x=$.aJ.aR$.x.h(0,this.f).gav()
x.toString
x=y.x.a(x).gM(0)
return new A.ag(0,0,0+x.a,0+x.b)},
Ie(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.u(0,C.N)){x=new A.cY(new Float64Array(16))
x.bR(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.cY(new Float64Array(16))
w.bR(a0)
w.dR(a1.a,a1.b,0,1)
v=B.ebj(w,d.ga4l())
if(d.gZk().ga81(0))return w
x=d.gZk()
u=d.ay
t=A.iM()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.dR(q/2,o/2,0,1)
t.Ah(u)
t.dR(-q/2,-o/2,0,1)
u=new A.dG(new Float64Array(3))
u.ef(r,x,0)
u=t.kQ(u)
q=new A.dG(new Float64Array(3))
q.ef(s,x,0)
q=t.kQ(q)
x=new A.dG(new Float64Array(3))
x.ef(s,p,0)
x=t.kQ(x)
s=new A.dG(new Float64Array(3))
s.ef(r,p,0)
s=t.kQ(s)
r=new Float64Array(3)
new A.dG(r).bR(u)
u=new Float64Array(3)
new A.dG(u).bR(q)
q=new Float64Array(3)
new A.dG(q).bR(x)
x=new Float64Array(3)
new A.dG(x).bR(s)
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
x=new A.dG(new Float64Array(3))
x.ef(m,l,0)
u=new A.dG(new Float64Array(3))
u.ef(k,l,0)
s=new A.dG(new Float64Array(3))
s.ef(k,j,0)
r=new A.dG(new Float64Array(3))
r.ef(m,j,0)
q=new A.dG(new Float64Array(3))
q.bR(x)
x=new A.dG(new Float64Array(3))
x.bR(u)
u=new A.dG(new Float64Array(3))
u.bR(s)
s=new A.dG(new Float64Array(3))
s.bR(r)
i=new F.PR(q,x,u,s)
h=B.e9v(i,v)
if(h.u(0,C.N))return w
x=w.AH().a
u=x[0]
x=x[1]
g=a0.nH()
u-=h.a*g
x-=h.b*g
f=new A.cY(new Float64Array(16))
f.bR(a0)
s=new A.dG(new Float64Array(3))
s.ef(u,x,0)
f.Mz(s)
e=B.e9v(i,B.ebj(f,d.ga4l()))
if(e.u(0,C.N))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.cY(new Float64Array(16))
x.bR(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.cY(new Float64Array(16))
s.bR(a0)
r=new A.dG(new Float64Array(3))
r.ef(u,x,0)
s.Mz(r)
return s},
ahu(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.cY(new Float64Array(16))
x.bR(d)
return x}w=q.gea().a.nH()
x=q.ga4l()
v=q.gZk()
u=q.ga4l()
t=q.gZk()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.aB(s,t.ax,t.at)/w
x=new A.cY(new Float64Array(16))
x.bR(d)
x.mV(r,r,r,1)
return x},
bBh(d,e,f){var x,w,v,u
if(e===0){x=new A.cY(new Float64Array(16))
x.bR(d)
return x}w=this.gea().mO(f)
x=new A.cY(new Float64Array(16))
x.bR(d)
v=w.a
u=w.b
x.dR(v,u,0,1)
x.Ah(-e)
x.dR(-v,-u,0,1)
return x},
a0g(d){var x
A:{x=!0
if(D.fjC===d){x=!1
break A}if(D.Jk===d){this.a.toString
break A}if(D.B9===d||d==null){this.a.toString
break A}x=null}return x},
aBT(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Jk
else return D.B9},
bE3(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.f()
w=x.r
if(w!=null&&w.a!=null){x.aX(0)
x=v.y
x.sB(0,x.a)
x=v.r
if(x!=null)x.a.W(0,v.ga0D())
v.r=null}x=v.z
x===$&&A.f()
w=x.r
if(w!=null&&w.a!=null){x.aX(0)
x=v.z
x.sB(0,x.a)
x=v.w
if(x!=null)x.a.W(0,v.ga0J())
v.w=null}v.Q=v.ch=null
v.at=v.gea().a.nH()
v.as=v.gea().mO(d.b)
v.ax=v.ay},
bE5(d){var x,w,v,u,t,s,r=this,q=r.gea().a.nH(),p=r.x=d.c,o=r.gea().mO(p),n=r.ch
if(n===D.B9)n=r.ch=r.aBT(d)
else if(n==null){n=r.aBT(d)
r.ch=n}if(!r.a0g(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gea().sB(0,r.ahu(r.gea().a,n*d.d/q))
x=r.gea().mO(p)
n=r.gea()
w=r.gea().a
v=r.as
v.toString
n.sB(0,r.Ie(w,x.al(0,v)))
u=r.gea().mO(p)
p=r.as
p.toString
if(!B.dV8(p).u(0,B.dV8(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gea().sB(0,r.bBh(r.gea().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.eFT(n,o)}n=r.as
n.toString
s=o.al(0,n)
r.gea().sB(0,r.Ie(r.gea().a,s))
r.as=r.gea().mO(p)
break}r.a.toString},
bE1(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.W(0,l.ga0D())
x=l.w
if(x!=null)x.a.W(0,l.ga0J())
x=l.y
x===$&&A.f()
x.sB(0,x.a)
x=l.z
x===$&&A.f()
x.sB(0,x.a)
x=l.ch
if(!l.a0g(x)){l.Q=null
return}A:{if(D.B9===x){x=d.a.a
if(x.gdX()<50){l.Q=null
return}w=l.gea().a.AH().a
v=w[0]
w=w[1]
l.a.toString
u=A.WE(0.0000135,v,x.a,0)
l.a.toString
t=A.WE(0.0000135,w,x.b,0)
x=x.gdX()
l.a.toString
s=B.e9H(x,0.0000135,10)
x=u.gzF()
r=t.gzF()
q=y.L
p=q.i("hm<bu.T>")
o=l.y
l.r=new A.b1(o,new A.hm(new A.iH(C.n1),new A.aZ(new A.v(v,w),new A.v(x,r),q),p),p.i("b1<bu.T>"))
o.e=A.cy(0,0,C.l.ab(s*1000),0,0)
o.af(0,l.ga0D())
l.y.ci(0)
break A}if(D.Jk===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gea().a.nH()
l.a.toString
m=A.WE(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.e9H(w,0.0000135,0.1)
x=m.jb(0,s)
w=y.t
v=w.i("hm<bu.T>")
r=l.z
l.w=new A.b1(r,new A.hm(new A.iH(C.n1),new A.aZ(n,x,w),v),v.i("b1<bu.T>"))
r.e=A.cy(0,0,C.l.ab(s*1000),0,0)
r.af(0,l.ga0J())
l.z.ci(0)
break A}break A}},
by6(d){var x,w,v,u,t,s,r,q=this,p=d.geG(),o=d.gbk(d)
if(y.V.b(d)){x=d.gdz(d)===C.fS
if(x)q.a.toString
if(x){q.a.toString
x=o.ag(0,d.giX())
w=d.giX()
v=A.J0(d.ge_(d),null,w,x)
if(!q.a0g(D.B9)){q.a.toString
return}u=q.gea().mO(p)
t=q.gea().mO(p.al(0,v))
q.gea().sB(0,q.Ie(q.gea().a,t.al(0,u)))
q.a.toString
return}if(d.giX().b===0)return
x=d.giX()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.X.b(d))s=d.gi5(d)
else return
q.a.toString
if(!q.a0g(D.Jk))return
u=q.gea().mO(p)
q.gea().sB(0,q.ahu(q.gea().a,s))
r=q.gea().mO(p)
q.gea().sB(0,q.Ie(q.gea().a,r.al(0,u)))
q.a.toString},
btW(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.f()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.W(0,r.ga0D())
r.r=null
q=r.y
q.sB(0,q.a)
return}q=r.gea().a.AH().a
x=q[0]
q=q[1]
w=r.gea()
v=r.gea().a
u=r.gea()
t=r.r
s=t.b
t=t.a
w.sB(0,r.Ie(v,u.mO(s.ar(0,t.gB(t))).al(0,r.gea().mO(new A.v(x,q)))))},
bvx(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.f()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.W(0,s.ga0J())
s.w=null
r=s.z
r.sB(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.ar(0,r.gB(r))
r=s.gea().a.nH()
x=s.gea()
v=s.x
v===$&&A.f()
u=x.mO(v)
s.gea().sB(0,s.ahu(s.gea().a,w/r))
t=s.gea().mO(s.x)
s.gea().sB(0,s.Ie(s.gea().a,t.al(0,u)))},
bwM(){this.l(new B.chk())},
a2(){var x=this,w=null
x.a7()
x.y=A.ct(w,w,w,1,w,x)
x.z=A.ct(w,w,w,1,w,x)
x.gea().af(0,x.gaDf())},
b2(d){this.be(d)
this.a.toString
return},
p(){var x=this,w=x.y
w===$&&A.f()
w.p()
w=x.z
w===$&&A.f()
w.p()
x.gea().W(0,x.gaDf())
x.a.toString
w=x.gea()
w.a1$=$.aD()
w.Y$=0
x.b5G()},
A(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gea().a
w=u.a.w
v=new B.aMy(w,u.e,C.v,!0,x,t,t)
return A.w_(C.iJ,A.cL(C.cj,v,C.G,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,u.gbE0(),u.gbE2(),u.gbE4(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.v(0,-0.005)),u.f,t,t,t,t,t,u.gby5(),t)}}
B.aMy.prototype={
A(d){var x=this,w=A.Lc(x.w,new A.h5(x.c,x.d),null,null,x.r,!0)
return A.pl(w,x.e,null)}}
B.ahK.prototype={
R(){return"_GestureType."+this.b}}
B.ap1.prototype={
bg(){this.bV()
this.bT()
this.fT()},
p(){var x=this,w=x.bQ$
if(w!=null)w.W(0,x.gfL())
x.bQ$=null
x.a5()}}
var z=a.updateTypes(["A(H9)","~()","U(AY)","AY(c,v)","~([A?])","a9<~>()","Sv(D)","OL(D,aC)","v(AY)","nT(D,HO,m?)","~(yk)","~(Ep)","~(t3)","~(mA)","mp(V<c,@>)","a9<L<mp>>(qD)","a9<V<c,cj<c>>>(qD)","a9<c>(c,c,c,c)","a9<~>(qD,c,c,c)"])
B.b1Y.prototype={
$1(d){var x
if(y.j.b(d)){x=J.bB(d,new B.b1Z(),y.N).bE(0,new B.b2_())
x=A.G(x,x.$ti.i("J.E"))}else x=B.TV(d).length===0?C.t:A.a([B.TV(d)],y.s)
return x},
$S:359}
B.b1Z.prototype={
$1(d){var x,w
if(y.f.b(d)){x=J.P(d)
w=x.h(d,"texto")
x=B.TV(w==null?x.h(d,"caput"):w)}else x=B.TV(d)
return x},
$S:24}
B.b2_.prototype={
$1(d){return d.length!==0},
$S:1}
B.dKM.prototype={
$1(d){return d.length!==0},
$S:1}
B.dKN.prototype={
$1(d){var x=d.a,w=this.a,v=w.a
if(!(x===v&&d.b===w.b))x=x===w.b&&d.b===v
else x=!0
return x},
$S:z+0}
B.dKS.prototype={
$2(d,e){var x=A.b8(d,null),w=A.b8(e,null)
if(x!=null&&w!=null)return C.m.ac(x,w)
return C.b.ac(d,e)},
$S:63}
B.dKO.prototype={
$1(d){var x=this.a
return x.k(0,d.a)&&x.k(0,d.b)},
$S:z+0}
B.dKP.prototype={
$1(d){var x=this.a
return d.a===x||d.b===x},
$S:z+0}
B.dKT.prototype={
$2(d,e){var x=this.a.h(0,d)
if(x==null)x="Art. "+d
return new B.AY(d,x,e,d===this.b)},
$S:z+3}
B.dKW.prototype={
$1(d){var x=this.a
return 20+C.m.U(x-d,0,x)*80/2},
$S:222}
B.dKL.prototype={
$2(d,e){var x,w,v,u=this.a.$1(d.length)
for(x=this.b,w=this.c,v=0;v<d.length;++v)x.push(w.$2(d[v],new A.v(e,u+v*80)))},
$S:1488}
B.dKU.prototype={
$1(d){return new A.R(A.a([d.c,d.b],y.s),new B.dKV(),y.U).a3(0,"\n")},
$S:1489}
B.dKV.prototype={
$1(d){return d.length!==0},
$S:1}
B.dKQ.prototype={
$1(d){return d.b===this.a},
$S:z+0}
B.dKR.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.dBX.prototype={
$1(d){return C.b.q(d)},
$S:7}
B.dBY.prototype={
$1(d){return d.length!==0},
$S:1}
B.dBZ.prototype={
$0(){return""},
$S:40}
B.bYh.prototype={
$0(){return A.dy(this.a)},
$S:0}
B.d_Y.prototype={
$0(){return this.a.f=A.bg(J.w(this.b.a,"grafo-banner-dismissed"))==="1"},
$S:0}
B.d_Z.prototype={
$0(){var x=this.b
x.e=B.ePM(this.a.a,x.a.f,this.c)
x.d=!1},
$S:0}
B.d0_.prototype={
$0(){return this.a.f=!0},
$S:0}
B.d_V.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.d_W.prototype={
$1(d){return new B.Sv(this.a,null)},
$S:z+6}
B.d_X.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.d_U(x))},
$S:12}
B.d_U.prototype={
$0(){return this.a.r=null},
$S:0}
B.d03.prototype={
$1(d){return d.c.a},
$S:z+2}
B.d04.prototype={
$1(d){return d.c.b},
$S:z+2}
B.d02.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=Math.max(j,a1.b),h=l.c,g=Math.max(h,a1.d),f=(i-j)/2,e=(g-h)/2,d=new B.d05(f,e)
h=A.H(y.N,y.q)
for(j=l.d,x=j.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
h.m(0,u.a,d.$1(u))}w=l.a
h=A.a([A.cW(0,A.Bt(w.gbNs(),new A.dM(A.dl(w.gPJ(),new B.d00(w,j,h),k,k),k)),k,0,0,0)],y.p)
for(j=x.length,v=0;v<x.length;x.length===j||(0,A.I)(x),++v){t=x[v]
s=t.c
r=t.d
q=r?C.o:C.y
p=new A.ap(12,12)
o=r?C.o:C.a0
n=r?2:1
m=new A.ap(12,12)
r=r?C.f:C.a5
h.push(new A.e0(s.a+f,s.b+e,k,k,k,k,new A.fZ(A.az(!1,new A.ay(m,m,m,m),!0,new A.C(A0.y9,A.d(t.b,k,k,k,k,k,new A.t(!0,r,k,k,k,k,11,C.p,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.d01(w,t),k,k,k,k,k,k,k),C.S,!1,0,q,k,k,k,new A.bd(new A.ay(p,p,p,p),new A.as(o,n,C.D,-1)),!0,C.h,C.H,k,k),k))}return new B.OL(D.b4R,new A.aa(i,g,new A.aN(C.U,k,C.Z,C.v,h,k),k),3,0.3,k)},
$S:z+7}
B.d05.prototype={
$1(d){var x=d.c
return new A.v(x.a+this.a+34,x.b+this.b+15)},
$S:z+8}
B.d00.prototype={
$2(d,e){var x=null,w=this.a.gPJ().x
w===$&&A.f()
return A.eW(x,x,x,new B.aOP(this.b.b,this.c,w,x),C.b_)},
$S:133}
B.d01.prototype={
$0(){return this.a.b8I(this.b)},
$S:0}
B.cb3.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cb2.prototype={
$0(){var x=this.a
return x.l(new B.cb1(x,this.b))},
$S:0}
B.cb1.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dLC.prototype={
$1(d){return d.d===this.a.b},
$S:221}
B.bdk.prototype={
$1(d){return C.b.aN(C.m.n(d),2,"0")},
$S:32}
B.bdl.prototype={
$1(d){return this.a.k(0,d.a)},
$S:221}
B.bdm.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
B.bdn.prototype={
$1(d){return d.length!==0},
$S:1}
B.bdf.prototype={
$1(d){return d.a.length!==0},
$S:1491}
B.bdh.prototype={
$1(d){return A.n(d)},
$S:24}
B.cZh.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.a
$.aJ.p1$.push(new B.cZb(h))
x=e.w
w=x>0?C.l.ab(e.r/x*100):0
v=e.f
u=v>0?C.l.ab(e.e/v*100):0
t=y.p
s=A.a([],t)
r=e.a
q=!r
if(q){p=this.b
o=A.hz(i,i,i,i,i,i,i,i,i,i,i,C.a5,i,i,i,i,i,i,i,i,i,i,i,i,U.ta,i)
o=A.a([A.M(A.a([D.b6S,A.dk(A.d(C.c.cG(p,new B.cZc(h))?"Desmarcar todas":"Selecionar todas",i,i,i,i,i,i,i,i,i),i,i,i,new B.cZd(h,p),i,o)],t),C.j,i,C.em,C.e,0,i,i),C.z],t)
for(n=A.a2(p).i("R<1>"),m=n.i("J.E"),l=0;l<5;++l){k=D.aef[l]
j=A.G(new A.R(p,new B.cZe(k),n),m)
C.c.v(o,A.a([h.brW(k.a,j),C.z],t))}o.push(C.M)
C.c.v(s,o)}if(q){p=h.d
o=p.a===0||!h.gav3()?i:new B.cZf(h,this.b)
p=p.a
n=p!==1?"s":""
s.push(H.d_(D.bw5,i,A.d("Iniciar ("+p+" selecionada"+n+")",i,i,i,i,i,i,i,i,i),o,A.bN(C.o,i,i,i,i,C.f,i,G.jW,i,i,new A.bd(A.p(8),C.A),i,i,i)))}else{h.a.toString
p=$.dOt()
s.push(H.d_(D.bp6,i,K.ax4,p.gc72(),A.bN(C.cV,i,i,i,i,C.f,i,G.jW,i,i,new A.bd(A.p(8),C.A),i,i,i)))}if(!h.gav3()&&q)C.c.v(s,A.a([C.M,D.el2],t))
if(!q||e.x>0||e.z>0||e.y>0)C.c.v(s,A.a([C.aE,A.M(A.a([h.ae_(C.cX,C.bu,e.x,"Gerados"),C.V,h.ae_(A2.dp,C.o,e.y,"J\xe1 existentes"),C.V,h.ae_(C.E5,C.cu,e.z,"Erros")],t),C.j,i,C.d,C.e,0,i,i)],t))
if(r){r=A.ah(C.a0,1)
q=A.p(8)
p=A.a([A.M(A.a([P.HY,C.O,A.Z(A.d(e.b,i,1,C.w,i,i,E.hf,i,i,i),1)],t),C.j,i,C.d,C.e,0,i,i)],t)
o=e.c
if(o.length!==0){n=y.R
o=A.a([D.dTn,A.bA(i,i,i,i,i,i,i,i,i,C.pL,o)],n)
m=e.d
if(m.length!==0)C.c.v(o,A.a([D.dSD,A.bA(i,i,i,i,i,i,i,i,i,C.TO,m)],n))
C.c.v(p,A.a([C.z,A.eF(A.bA(o,i,i,i,i,i,i,i,i,i,i),i,i,i,C.bD,i)],t))}p.push(C.z)
p.push(h.awn("Lei atual",""+e.e+"/"+v+" ("+u+"%)",u/100))
p.push(C.z)
p.push(h.awn("Progresso geral",""+e.r+"/"+x+" ("+w+"%)",w/100))
C.c.v(s,A.a([C.aE,A.r(i,A.x(p,C.n,i,C.d,C.e,0,C.i),C.h,i,i,new A.u(C.y,i,r,q,i,i,C.k),i,i,i,i,C.ac,i,i,i)],t))}x=e.Q.length
if(x!==0){v=A.ah(C.a0,1)
r=A.p(8)
C.c.v(s,A.a([C.aE,A.r(i,A.x(A.a([A.r(i,D.ejE,C.h,i,i,D.aJG,i,i,i,i,C.lk,i,i,1/0),new A.aa(i,256,A.j2(!0,i,h.e,new B.cZg(e),x,i,i,i,C.bb,i,i,C.B),i)],t),C.n,i,C.d,C.e,0,C.i),C.a1,i,i,new A.u(C.y,i,v,r,i,i,C.k),i,i,i,i,i,i,i,i)],t))}s.push(C.bq)
return A.bo(!0,i,s,i,i,C.ac,i,i,C.B,!1)},
$S:z+9}
B.cZb.prototype={
$1(d){var x=this.a.e,w=x.f
if(w.length!==0){w=C.c.gd3(w).Q
w.toString
x.f2(w)}},
$S:5}
B.cZd.prototype={
$0(){var x=this.a
return x.l(new B.cZa(x,this.b))},
$S:0}
B.cZa.prototype={
$0(){var x=this.b,w=new A.ab(x,new B.cZ9(),A.a2(x).i("ab<1,c>")).dd(0)
x=this.a.d
if(w.cG(0,x.gdN(x)))x.a6(0)
else{x.a6(0)
x.v(0,w)}},
$S:0}
B.cZ9.prototype={
$1(d){return d.a},
$S:373}
B.cZc.prototype={
$1(d){return this.a.d.k(0,d.a)},
$S:221}
B.cZe.prototype={
$1(d){return d.d===this.a.b},
$S:221}
B.cZf.prototype={
$0(){var x,w=this.a
w.a.toString
x=$.dOt()
return x.zO(this.b,A.cl(w.d,y.N))},
$S:0}
B.cZg.prototype={
$2(d,e){var x,w=null,v=this.a.Q[e]
switch(v.c){case"success":x=C.bu
break
case"error":x=C.cu
break
case"skip":x=C.a2
break
default:x=C.a5
break}return new A.C(W.Do,A.eF(A.bA(A.a([A.bA(w,w,w,w,w,w,w,w,w,C.bM,"["+v.a+"] "),A.bA(w,w,w,w,w,w,w,w,w,w,v.b)],y.R),w,w,w,w,w,w,w,w,w,w),w,w,w,A.ae(w,w,x,w,w,w,w,w,"monospace",w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w),w)},
$S:90}
B.cZ6.prototype={
$1(d){return d.a},
$S:373}
B.cZ7.prototype={
$0(){var x=this.a
return x.l(new B.cZ5(x,this.b,this.c))},
$S:0}
B.cZ5.prototype={
$0(){var x=this.c,w=this.a.d
if(this.b)w.jR(x)
else w.v(0,x)},
$S:0}
B.cZ8.prototype={
$0(){var x=this.a
return x.l(new B.cZ4(x,this.b,this.c))},
$S:0}
B.cZ4.prototype={
$0(){var x=this.a.d,w=this.b,v=this.c
if(x.k(0,w[v].a))x.H(0,w[v].a)
else x.E(0,w[v].a)},
$S:0}
B.chk.prototype={
$0(){},
$S:0};(function aliases(){var x=B.apD.prototype
x.b6o=x.p
x=B.ap1.prototype
x.b5G=x.p})();(function installTearOffs(){var x=a._static_1,w=a.installStaticTearOff,v=a.installInstanceTearOff,u=a._instance_0u,t=a._instance_1u
x(B,"dWf","em0",14)
x(B,"eO1","bde",15)
x(B,"eO2","bdg",16)
w(B,"eO3",4,null,["$4"],["bdi"],17,0)
w(B,"eO4",4,null,["$4"],["bdj"],18,0)
var s
v(s=B.ams.prototype,"gbNs",0,0,null,["$1","$0"],["aKc","aKb"],4,0,0)
u(s,"gbp6","Pm",5)
u(B.avr.prototype,"gc72","hT",1)
t(s=B.ai9.prototype,"gbE2","bE3",10)
t(s,"gbE4","bE5",11)
t(s,"gbE0","bE1",12)
t(s,"gby5","by6",13)
u(s,"ga0D","btW",1)
u(s,"ga0J","bvx",1)
u(s,"gaDf","bwM",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.Q,[B.mp,B.qD,B.AY,B.H9,B.hr,B.a6g,B.auB,B.bil,B.a9a,B.HO,B.avr])
w(A.bY,[B.b1Y,B.b1Z,B.b2_,B.dKM,B.dKN,B.dKO,B.dKP,B.dKW,B.dKU,B.dKV,B.dKQ,B.dKR,B.dBX,B.dBY,B.d_W,B.d03,B.d04,B.d05,B.dLC,B.bdk,B.bdl,B.bdm,B.bdn,B.bdf,B.bdh,B.cZh,B.cZb,B.cZ9,B.cZc,B.cZe,B.cZ6])
w(A.cK,[B.dKS,B.dKT,B.dKL,B.d02,B.d00,B.cZg])
w(A.ck,[B.dBZ,B.bYh,B.d_Y,B.d_Z,B.d0_,B.d_V,B.d_X,B.d_U,B.d01,B.cb3,B.cb2,B.cb1,B.cZd,B.cZa,B.cZf,B.cZ7,B.cZ5,B.cZ8,B.cZ4,B.chk])
w(A.a_,[B.afs,B.anX,B.aMy])
w(A.X,[B.Kr,B.Sv,B.Kn,B.OL])
w(A.a7,[B.apD,B.aLk,B.aUn,B.ap1])
v(B.ams,B.apD)
v(B.aOP,A.kr)
v(B.ai9,B.ap1)
v(B.ahK,A.fg)
x(B.apD,A.er)
x(B.ap1,A.iq)})()
A.bF(b.typeUniverse,JSON.parse('{"Sv":{"X":[],"m":[]},"afs":{"a_":[],"m":[]},"Kr":{"X":[],"m":[]},"ams":{"a7":["Kr"]},"aOP":{"b7":[]},"aLk":{"a7":["Sv"]},"anX":{"a_":[],"m":[]},"Kn":{"X":[],"m":[]},"aUn":{"a7":["Kn"]},"OL":{"X":[],"m":[]},"ai9":{"a7":["OL"]},"aMy":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{J:x("mp"),A:x("auB"),S:x("q<H9>"),d:x("q<mp>"),T:x("q<a6g>"),R:x("q<fM>"),a:x("q<qD>"),n:x("q<AY>"),v:x("q<fk>"),s:x("q<c>"),o:x("q<bm>"),p:x("q<m>"),z:x("c8<a7<X>>"),C:x("L<mp>"),j:x("L<@>"),K:x("a9a"),P:x("V<c,@>"),f:x("V<@,@>"),g:x("V<c,cj<c>>"),e:x("ab<c,c>"),w:x("d5"),q:x("v"),X:x("Ba"),V:x("uz"),F:x("oM"),x:x("av"),Q:x("cj<c>"),N:x("c"),L:x("aZ<v>"),t:x("aZ<U>"),m:x("f6<HO>"),O:x("R<H9>"),U:x("R<c>"),B:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aTC=new A.F(0.30196078431372547,0.1411764705882353,0.1411764705882353,0.1411764705882353,C.q)
D.aJG=new A.u(D.aTC,null,Y.Kc,null,null,null,C.k)
D.aTg=new A.F(0.5019607843137255,0.2,0.2,0.2,C.q)
D.b0x=new A.hV(1,null,null,null,D.aTg,null)
D.b4a=new A.O(20,0,20,24)
D.b4j=new A.O(20,12,20,0)
D.b4R=new A.O(240,240,240,240)
D.abN=x([],A.K("q<a9a>"))
D.b6e=new B.HO(!1,"","","",0,0,0,0,0,0,0,D.abN)
D.eaC=new A.E("Selecione as leis",null,E.hf,null,null,null,C.w,null,1,null,null)
D.b6S=new A.aO(1,C.P,D.eaC,null)
D.bp6=new A.a4(R.a23,16,null,null,null,null)
D.brb=new A.a4(A_.i9,20,C.o,null,null,null)
D.bmk=new A.af(58240,"MaterialIcons",!1)
D.bsE=new A.a4(D.bmk,40,Ac.YO,null,null,null)
D.bw5=new A.a4(C.dw,16,null,null,null,null)
D.c5e=x(["explicacao","exemplo","termos","sugerir_perguntas"],y.s)
D.aYO=new B.hr("1","2","A lei anterior do art. 1\xba encontra no art. 2\xba a regra da lei penal no tempo e da lei posterior mais ben\xe9fica.")
D.aYE=new B.hr("1","3","A lei excepcional ou tempor\xe1ria \xe9 a exce\xe7\xe3o que continua valendo para o fato praticado durante a vig\xeancia dela.")
D.aYq=new B.hr("1","12","A legalidade do art. 1\xba tamb\xe9m vale para a lei especial, que recebe as regras gerais do C\xf3digo.")
D.aYF=new B.hr("1","14","S\xf3 h\xe1 crime consumado ou tentado quando os elementos da defini\xe7\xe3o legal anterior se re\xfanem.")
D.aYx=new B.hr("2","3","Os dois tratam da lei no tempo: o art. 2\xba beneficia com a lei nova melhor e o art. 3\xba preserva a lei tempor\xe1ria.")
D.aYz=new B.hr("2","4","Para saber qual lei vale no tempo, o art. 4\xba fixa o momento do crime na a\xe7\xe3o ou omiss\xe3o.")
D.aYA=new B.hr("3","4","O fato precisa ter sido praticado durante a vig\xeancia da lei tempor\xe1ria, e o art. 4\xba diz quando o crime se considera praticado.")
D.aYV=new B.hr("4","6","Tempo e lugar do crime andam juntos: o art. 4\xba fixa o quando e o art. 6\xba fixa o onde.")
D.aYJ=new B.hr("4","13","O resultado pode vir depois da a\xe7\xe3o, e o art. 13 decide se esse resultado \xe9 imput\xe1vel a quem agiu.")
D.aYv=new B.hr("4","14","O momento da a\xe7\xe3o importa para separar execu\xe7\xe3o, tentativa e consuma\xe7\xe3o.")
D.aYG=new B.hr("5","6","A territorialidade do art. 5\xba depende do lugar do crime definido no art. 6\xba.")
D.aYN=new B.hr("5","7","O art. 5\xba \xe9 a regra do territ\xf3rio e o art. 7\xba lista quando a lei brasileira alcan\xe7a crime no estrangeiro.")
D.aYQ=new B.hr("5","8","Quando a lei brasileira alcan\xe7a fato com pena j\xe1 cumprida fora, o art. 8\xba manda atenuar ou computar.")
D.aYK=new B.hr("5","9","A senten\xe7a estrangeira pode produzir efeitos no Brasil quando a lei brasileira tamb\xe9m alcan\xe7a o caso.")
D.aYu=new B.hr("6","7","Se o lugar do crime \xe9 o estrangeiro, quem decide o alcance da lei brasileira \xe9 o art. 7\xba.")
D.aYy=new B.hr("7","8","Crime no estrangeiro alcan\xe7ado pelo art. 7\xba pode j\xe1 ter pena cumprida l\xe1 fora, tratada no art. 8\xba.")
D.aYC=new B.hr("7","9","Extraterritorialidade e senten\xe7a estrangeira tratam do mesmo fato julgado ou pun\xedvel fora do Brasil.")
D.aYI=new B.hr("8","9","Pena cumprida e senten\xe7a estrangeira s\xe3o os dois efeitos do julgamento fora do Brasil dentro do pa\xeds.")
D.aYH=new B.hr("10","11","Prazo e fra\xe7\xe3o de pena s\xe3o contas do tempo: o art. 10 conta o prazo e o art. 11 despreza a fra\xe7\xe3o.")
D.aYW=new B.hr("10","16","O arrependimento posterior tem prazo at\xe9 o recebimento da den\xfancia ou da queixa, contado pela regra do art. 10.")
D.aYX=new B.hr("11","14","A redu\xe7\xe3o da tentativa gera fra\xe7\xe3o de pena, e o art. 11 diz quais fra\xe7\xf5es n\xe3o entram na conta.")
D.aYD=new B.hr("11","16","A redu\xe7\xe3o do arrependimento posterior tamb\xe9m passa pela regra das fra\xe7\xf5es n\xe3o comput\xe1veis.")
D.aYB=new B.hr("12","18","As regras gerais do C\xf3digo, como dolo e culpa do art. 18, valem para a lei especial sem disposi\xe7\xe3o diversa.")
D.aYY=new B.hr("13","14","Sem rela\xe7\xe3o de causalidade com o resultado, n\xe3o se fecha o crime consumado do art. 14.")
D.aYU=new B.hr("13","15","Impedir o resultado no arrependimento eficaz corta a imputa\xe7\xe3o que o art. 13 ligaria ao agente.")
D.aYP=new B.hr("13","18","Causa do resultado e dolo ou culpa decidem juntos se o resultado \xe9 imput\xe1vel.")
D.aYR=new B.hr("13","19","Resultado que agrava a pena s\xf3 \xe9 imputado a quem o causou ao menos culposamente.")
D.aYt=new B.hr("14","15","Desistir na execu\xe7\xe3o ou impedir o resultado separa a tentativa pun\xedvel dos atos j\xe1 praticados.")
D.aYZ=new B.hr("14","17","A tentativa do art. 14 n\xe3o se pune quando o crime imposs\xedvel do art. 17 aparece.")
D.aYT=new B.hr("14","18","Consuma\xe7\xe3o e tentativa dependem do dolo ou da culpa com que o agente atuou.")
D.aYs=new B.hr("15","16","Desist\xeancia e arrependimento eficaz v\xeam antes do resultado, arrependimento posterior vem depois dele.")
D.aYr=new B.hr("16","20","Reparar o dano reduz a pena, mas erro sobre elemento do tipo pode excluir o dolo antes disso.")
D.aYM=new B.hr("17","20","Meio ineficaz, objeto impr\xf3prio e erro sobre elemento do tipo s\xe3o caminhos diferentes para n\xe3o punir como crime consumado.")
D.aYL=new B.hr("18","19","O resultado agravante exige ao menos culpa, ligando dolo e culpa do art. 18 \xe0 agrava\xe7\xe3o do art. 19.")
D.aYw=new B.hr("18","20","Erro sobre elemento do tipo exclui o dolo e pode deixar s\xf3 a culpa, se prevista em lei.")
D.aYS=new B.hr("19","20","Agrava\xe7\xe3o pelo resultado e erro sobre o tipo decidem at\xe9 onde a culpa do agente alcan\xe7a.")
D.cie=x([D.aYO,D.aYE,D.aYq,D.aYF,D.aYx,D.aYz,D.aYA,D.aYV,D.aYJ,D.aYv,D.aYG,D.aYN,D.aYQ,D.aYK,D.aYu,D.aYy,D.aYC,D.aYI,D.aYH,D.aYW,D.aYX,D.aYD,D.aYB,D.aYY,D.aYU,D.aYP,D.aYR,D.aYt,D.aYZ,D.aYT,D.aYs,D.aYr,D.aYM,D.aYL,D.aYw,D.aYS],A.K("q<hr>"))
D.dSx=new A.bm("Este mapa mostra como os artigos desta lei ",null,null,C.a3,null,null,null,null,null,null,null)
D.dSp=new A.bm("se citam entre si",null,null,C.a3,null,null,null,null,null,null,C.bh)
D.dTu=new A.bm(". Cada ponto \xe9 um artigo e as setas mostram refer\xeancias cruzadas. Toque em qualquer artigo para ver os detalhes da conex\xe3o.",null,null,C.a3,null,null,null,null,null,null,null)
D.clQ=x([D.dSx,D.dSp,D.dTu],y.R)
D.fng=new B.anX("Este artigo n\xe3o cita outros dispositivos.",null)
D.cqb=x([D.fng],y.p)
D.Q5=x([],y.d)
D.fnh=new B.anX("Nenhum artigo cita este dispositivo.",null)
D.cw6=x([D.fnh],y.p)
D.dyB=new A.Y("Constitui\xe7\xe3o","constituicao")
D.duy=new A.Y("C\xf3digos","codigo")
D.dup=new A.Y("Estatutos","estatuto")
D.dzs=new A.Y("Leis Especiais","lei-especial")
D.duH=new A.Y("Previdenci\xe1rio","previdenciario")
D.aef=x([D.dyB,D.duy,D.dup,D.dzs,D.duH],A.K("q<+(c,c)>"))
D.d8t={"1":0,"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"8":7,"9":8,"10":9,"11":10,"12":11,"13":12,"14":13,"15":14,"16":15,"17":16,"18":17,"19":18,"20":19}
D.GC=new A.a3(D.d8t,["Anterioridade da Lei","Lei penal no tempo","Lei excepcional ou tempor\xe1ria","Tempo do crime","Territorialidade","Lugar do crime","Extraterritorialidade","Pena cumprida no estrangeiro","Efic\xe1cia de senten\xe7a estrangeira","Contagem de prazo","Fra\xe7\xf5es n\xe3o comput\xe1veis da pena","Legisla\xe7\xe3o especial","Rela\xe7\xe3o de causalidade","Crime consumado e tentado","Desist\xeancia volunt\xe1ria e arrependimento eficaz","Arrependimento posterior","Crime imposs\xedvel","Crime doloso e culposo","Agrava\xe7\xe3o pelo resultado","Erro sobre elementos do tipo"],A.K("a3<c,c>"))
D.dO6=new A.aa(24,24,K.a3j,null)
D.dOd=new A.aa(32,32,O.OU,null)
D.dSr=new A.bm(" \xe0 direita. Toque em um artigo ligado para ver o motivo da conex\xe3o.",null,null,C.a3,null,null,null,null,null,null,null)
D.dSB=new A.bm(" faz refer\xeancia direta ao ",null,null,C.a3,null,null,null,null,null,null,null)
D.dSD=new A.bm(", ",null,null,C.a3,null,null,null,null,null,null,null)
D.dSS=new A.bm(" \xe0 esquerda e ",null,null,C.a3,null,null,null,null,null,null,null)
D.dSZ=new A.bm("quem cita ele",null,null,C.a3,null,null,null,null,null,null,C.bh)
D.auT=new A.bm("O ",null,null,C.a3,null,null,null,null,null,null,null)
D.dT4=new A.bm("quem ele cita",null,null,C.a3,null,null,null,null,null,null,C.bh)
D.dTd=new A.bm(" menciona o ",null,null,C.a3,null,null,null,null,null,null,null)
D.dTn=new A.bm("Artigo: ",null,null,C.a3,null,null,null,null,null,null,null)
D.dUR=new A.t(!0,C.o,null,null,null,null,16,C.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aWt=new A.F(0.7019607843137254,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.q)
D.dVt=new A.t(!0,D.aWt,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Zo=new A.F(0.6,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.q)
D.dWi=new A.t(!0,D.Zo,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dX6=new A.t(!0,C.a2,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aSz=new A.F(0.6,0.9921568627450981,0.8784313725490196,0.2784313725490196,C.q)
D.dXt=new A.t(!0,C.a5,D.aSz,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Z5=new A.F(0.8,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.q)
D.dYu=new A.t(!0,D.Z5,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0O=new A.t(!0,D.Zo,null,null,null,null,12,null,C.bA,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVJ=new A.t(!0,D.Z5,null,null,null,null,14,C.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7B=new A.E("Nenhuma conex\xe3o encontrada",null,D.dVJ,null,null,null,null,null,null,null,null)
D.e9M=new A.E("Trecho da men\xe7\xe3o:",null,A4.pN,null,null,null,null,null,null,null,null)
D.efT=new A.E("\ud83d\udca1 O que isso significa?",null,Aa.Iu,null,null,null,null,null,null,null,null)
D.ejE=new A.E("Log de atividade",null,Q.awP,null,null,null,null,null,null,null,null)
D.el2=new A.E("Gera\xe7\xe3o restrita a conta administrativa, igual ao acesso pelas Fun\xe7\xf5es do admin em Estudos Jur\xeddicos.",null,C.bD,null,null,null,null,null,null,null,null)
D.fgK=new B.afs("Gerar Explica\xe7\xf5es (IA)","IA gera explica\xe7\xf5es artigo por artigo",null,null)
D.B9=new B.ahK(0,"pan")
D.Jk=new B.ahK(1,"scale")
D.fjC=new B.ahK(2,"rotate")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"f1T","ek_",()=>A.S("art(?:igo)?\\.?\\s*(\\d+[\\.\\d]*(?:-[A-Z])?(?:\xba|\xb0)?)",!1,!1,!1,!1))
x($,"eWd","dOt",()=>{var w=A.FO(D.b6e)
return new B.avr(B.eO1(),B.eO2(),B.eO3(),B.eO4(),w)})})()};
(a=>{a["VwUKNxNyUjXDVyLdsH2oyScebeo="]=a.current})($__dart_deferred_initializers__);