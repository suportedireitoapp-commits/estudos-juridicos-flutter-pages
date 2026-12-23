((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
Qb(d){var x=d==null?null:C.b.u(J.a1(d))
return x==null?"":x},
dW2(d,e,f,g,h){return new B.ls(f,d,h,g,e)},
dW4(d){return B.dW3(d)},
dW3(d){var x,w,v=new B.aWi(),u=J.O(d),t=u.h(d,"numero")
if(t==null)t=u.h(d,"artigo")
t=B.Qb(t==null?u.h(d,"numero_artigo"):t)
x=B.Qb(u.h(d,"caput"))
w=u.h(d,"texto")
return new B.ls(t,x,B.Qb(w==null?u.h(d,"conteudo"):w),v.$1(u.h(d,"paragrafos")),v.$1(u.h(d,"incisos")))},
e0o(d,e,f,g,h,i){return new B.po(e,f,g,i,h,d)},
dOn(d){var x=C.b.cO(d,A.Q("^art\\.?\\s*",!1,!1,!1,!1),""),w=A.Q("[\xba\xb0]",!0,!1,!1,!1)
return C.b.u(A.a8(x,w,""))},
eiO(d){var x,w,v,u,t,s,r=A.a([],y.s)
for(x=$.dU1().iU(0,d),x=new A.nQ(x.a,x.b,x.c),w=y.F;x.t();){v=x.d
u=(v==null?w.a(v):v).b[1]
u.toString
t=A.Q("[\xba\xb0]",!0,!1,!1,!1)
u=A.a8(u,t,"")
t=A.Q("\\.+$$",!0,!1,!1,!1)
s=A.a8(u,t,"")
if(!C.c.k(r,s))r.push(s)}return r},
dPo(d,e){var x,w,v,u,t,s=A.Q("art(?:igo)?\\.?\\s*"+A.Qt(e)+"[\xba\xb0]?",!1,!1,!1,!1).bJ(d)
if(s==null)return""
x=Math.max(0,s.b.index-60)
w=d.length
v=Math.min(w,s.gcT(0)+60)
u=C.b.Y(d,x,v)
t=x>0?"\u2026":""
w=v<w?"\u2026":""
return t+u+w},
elE(b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5="^art\\.?\\s*",b6=y.N,b7=A.C(b6,y.J),b8=A.C(b6,b6)
if(c1)for(x=D.EG.gbV(D.EG),x=x.gR(x);x.t();){w=x.gC(x)
v=w.a
u=A.eZ(v,b4,b4)<=9?"\xba":""
w=w.b
b7.m(0,v,new B.ls("Art. "+v+u,w,w,C.t,C.t))
b8.m(0,v,b7.h(0,v).a)}for(x=J.ai(b9);x.t();){w=x.gC(x)
v=w.a
u=A.Q(b5,!1,!1,!1,!1)
u=A.fZ(v,u,"",0)
t=A.Q("[\xba\xb0]",!0,!1,!1,!1)
s=C.b.u(A.a8(u,t,""))
if(s.length!==0){u=A.Q("^\\d",!0,!1,!1,!1)
u=!u.b.test(s)}else u=!0
if(u)continue
r=b7.h(0,s)
if(r==null||w.c.length>r.c.length)b7.m(0,s,w)
b8.m(0,s,C.b.S(v,"Art")?v:"Art. "+s)}q=c0==null?b4:B.dOn(c0)
p=A.a([],y.S)
o=A.aw(b6)
for(x=new A.eJ(b7,b7.r,b7.e),w=y.s,v=y.U;x.t();){u=x.d
t=u.a
n=A.Q(b5,!1,!1,!1,!1)
t=A.fZ(t,n,"",0)
n=A.Q("[\xba\xb0]",!0,!1,!1,!1)
m=C.b.u(A.a8(t,n,""))
for(u=B.eiO(new A.S(A.a([u.c,u.b],w),new B.dml(),v).a5(0,"\n")),t=u.length,l=0;l<u.length;u.length===t||(0,A.J)(u),++l){k=u[l]
if(k!==m&&b7.U(0,k)){p.push(new B.ED(m,k,""))
o.v(0,A.a([m,k],w))}}}if(c1)for(l=0;l<36;++l){j=D.bTT[l]
if(!C.c.aT(p,new B.dmm(j)))p.push(new B.ED(j.a,j.b,j.c))
o.v(0,A.a([j.a,j.b],w))}i=A.aw(b6)
x=q==null
v=!x
if(v){i.E(0,q)
for(u=p.length,l=0;l<p.length;p.length===u||(0,A.J)(p),++l){h=p[l]
t=h.a
if(t===q)i.E(0,h.b)
if(h.b===q)i.E(0,t)}}else if(c1)i.v(0,D.EG.gbW(D.EG))
else i.v(0,o)
g=new B.dmr()
u=i.$ti.i("S<1>")
f=A.B(new A.S(i,b7.gjg(b7),u),u.i("G.E"))
C.c.bF(f,g)
u=y.O
t=u.i("G.E")
if(x)e=A.B(new A.S(p,new B.dmn(i),u),t)
else e=A.B(new A.S(p,new B.dmo(q),u),t)
d=new B.dms(b8,q)
a0=A.a([],y.n)
if(v&&b7.U(0,q)){x=A.aw(b6)
for(v=e.length,l=0;u=e.length,l<u;e.length===v||(0,A.J)(e),++l){h=e[l]
if(h.b===q)x.E(0,h.a)}v=A.aw(b6)
for(l=0;l<e.length;e.length===u||(0,A.J)(e),++l){h=e[l]
if(h.a===q)v.E(0,h.b)}u=x.nh(0,v)
a1=A.B(u,A.H(u).c)
C.c.bF(a1,g)
u=x.ds(v)
a2=A.B(u,A.H(u).c)
C.c.bF(a2,g)
x=v.ds(x)
a3=A.B(x,A.H(x).c)
C.c.bF(a3,g)
x=A.a([q],w)
C.c.v(x,a1)
w=new B.dmk(new B.dmv(Math.max(a2.length,Math.max(x.length,a3.length))),a0,d)
w.$2(a2,12)
w.$2(x,142)
w.$2(a3,272)}else{a4=Math.max(1,Math.min(3,C.l.h_(Math.sqrt(f.length))))
for(a5=0;a5<f.length;++a5)a0.push(d.$2(f[a5],new A.r(C.m.a1(a5,a4)*160+20,C.m.ka(a5,a4)*80+20)))}a6=new B.dmt()
a7=A.C(b6,y.A)
for(b6=f.length,x=y.T,l=0;l<f.length;f.length===b6||(0,A.J)(f),++l){a8=f[l]
w=b7.h(0,a8)
w.toString
v=b8.h(0,a8)
if(v==null)v="Art. "+a8
u=A.a([],x)
for(t=C.c.gR(e),n=new A.j7(t,new B.dmp(a8));n.t();){a9=t.gC(0)
b0=a9.a
b1=b8.h(0,b0)
if(b1==null)b1="Art. "+b0
b2=b7.h(0,b0)
if((b2==null?b4:b2.b.length!==0)===!0)b2=b7.h(0,b0).b
else{b2=b7.h(0,b0)
b2=b2==null?b4:b2.c
b2=B.dLp(b2==null?"":b2)}a9=a9.c
if(!(a9.length!==0)){a9=b7.h(0,b0)
a9.toString
a9=B.dPo(a6.$1(a9),a8)}u.push(new B.a1V(b0,b1,b2,a9))}t=A.a([],x)
for(n=C.c.gR(e),a9=new A.j7(n,new B.dmq(a8));a9.t();){b0=n.gC(0)
b1=b0.b
b2=b8.h(0,b1)
if(b2==null)b2="Art. "+b1
b3=b7.h(0,b1)
if((b3==null?b4:b3.b.length!==0)===!0)b3=b7.h(0,b1).b
else{b3=b7.h(0,b1)
b3=b3==null?b4:b3.c
b3=B.dLp(b3==null?"":b3)}b0=b0.c
t.push(new B.a1V(b1,b2,b3,b0.length!==0?b0:B.dPo(a6.$1(w),b1)))}a7.m(0,a8,new B.apL(a8,v,u,t))}return new B.baK(a0,e,a7)},
dLp(d){return new A.a2(A.a(d.split("\n"),y.s),new B.deX(),y.e).f7(0,new B.deY(),new B.deZ())},
aTz(d){return B.eh5(d)},
eh5(d){var x=0,w=A.k(y.C),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aTz=A.f(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=D.NE
x=1
break}m=$.bb().b
m===$&&A.d()
s=m
u=4
r=A.a([],y.d)
q=0,m=y.P
case 7:if(!(q<2000)){x=9
break}x=10
return A.b(s.a6(d).aQ(0,"numero,caput,texto,paragrafos,incisos").np(q,q+999).aS(0,C.i_),$async$aTz)
case 10:p=f
o=J.dh(p,m)
l=o
J.em(r,new A.a2(l,B.dx5(),A.eG(l).i("a2<aO.E,ls>")))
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
return A.b(s.a6(d).aQ(0,"*").ca(500).aS(0,C.i_),$async$aTz)
case 11:p=f
n=p
m=J.dh(n,y.P)
l=A.H(m).i("a2<aO.E,ls>")
m=A.B(new A.a2(m,B.dx5(),l),l.i("aq.E"))
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$aTz,w)},
e5x(d,e,f,g,h){return new B.Hn(f,h,g,d,e,null)},
dOs(d){var x,w,v=A.a([],y.a)
for(x=A.T(d).i("S<1>"),w=0;w<5;++w)C.c.v(v,new A.S(d,new B.dn5(D.ab0[w]),x))
return v},
dZH(d){var x,w
if(d instanceof A.rQ){x=d.b
if(y.f.b(x)&&J.w(x,"error")!=null)return A.m(J.w(x,"error"))
w=d.c
return w==null?"Erro "+d.a:w}if(d instanceof A.Cm)return d.a
return C.b.cO(A.m(d),"Bad state: ","")},
b69(d){return B.dZD(d)},
dZD(d){var x=0,w=A.k(y.C),v,u,t,s,r,q,p,o
var $async$b69=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:p=$.bb().b
p===$&&A.d()
u=A.a([],y.d)
t=d.e,s=y.P,r=0
case 3:if(!(r<2000)){x=5
break}o=J
x=6
return A.b(p.a6(t).aQ(0,"numero,caput,texto,incisos,paragrafos").np(r,r+999).aS(0,C.i_),$async$b69)
case 6:q=o.dh(f,s)
C.c.v(u,new A.a2(q,B.dx5(),A.H(q).i("a2<aO.E,ls>")).bG(0,new B.b6a()))
if(q.gD(q)<1000){x=5
break}case 4:r+=1000
x=3
break
case 5:v=u
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b69,w)},
b6b(d){return B.dZE(d)},
dZE(d){var x=0,w=A.k(y.h),v,u,t,s,r,q,p,o,n,m,l,k
var $async$b6b=A.f(function(e,f){if(e===1)return A.h(f,w)
for(;;)switch(x){case 0:n=$.bb().b
n===$&&A.d()
u=y.N
t=y.B
s=A.C(u,y.Q)
m=r=y.j
l=J
k=r
x=3
return A.b(n.nr("contar_cache_por_lei",A.Z(["p_tabela",d.e],u,t),t).aS(0,C.i_),$async$b6b)
case 3:m,t=l.dh(k.a(f),y.P),n=A.H(t),t=new A.aZ(t,t.gD(t),n.i("aZ<aO.E>")),n=n.i("aO.E")
case 4:if(!t.t()){x=5
break}q=t.d
if(q==null)q=n.a(q)
p=J.O(q)
o=p.h(q,"modos_cached")
q=p.h(q,"artigo_numero")
q=q==null?null:C.b.u(J.a1(q))
if(q==null)q=""
s.m(0,q,r.b(o)?J.bv(o,new B.b6c(),u).dA(0):A.aw(u))
x=4
break
case 5:v=s
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b6b,w)},
b6d(d,e,f,g){return B.dZF(d,e,f,g)},
dZF(d,e,f,g){var x=0,w=A.k(y.N),v,u,t,s,r,q
var $async$b6d=A.f(function(h,i){if(h===1)return A.h(i,w)
for(;;)switch(x){case 0:q=$.bb().b
q===$&&A.d()
u=q.gaN().e.a
if(u==null)throw A.t(A.aN("Entre na sua conta para gerar explica\xe7\xf5es."))
q=q.ax
q===$&&A.d()
t=y.N
s=A.Z(["Authorization","Bearer "+u.c],t,t)
x=3
return A.b(q.kz("assistente-juridica",A.Z(["mode",d,"artigoTexto",e,"artigoNumero",f,"leiNome",g],t,t),s).aS(0,C.Bz),$async$b6d)
case 3:r=i.a
if(y.f.b(r)){q=J.O(r)
if(q.h(r,"error")!=null)throw A.t(A.aN(A.m(q.h(r,"error"))))
v=B.Qb(q.h(r,"reply"))
x=1
break}v=""
x=1
break
case 1:return A.i(v,w)}})
return A.j($async$b6d,w)},
b6e(d,e,f,g){return B.dZG(d,e,f,g)},
dZG(d,e,f,g){var x=0,w=A.k(y.H),v,u
var $async$b6e=A.f(function(h,i){if(h===1)return A.h(i,w)
for(;;)switch(x){case 0:u=$.bb().b
u===$&&A.d()
v=y.N
x=2
return A.b(u.a6("artigo_ai_cache").ew(0,A.Z(["tabela_codigo",d.e,"numero_artigo",e,"tipo",f,"conteudo",g],v,v)).aS(0,C.i_),$async$b6e)
case 2:return A.i(null,w)}})
return A.j($async$b6e,w)},
e5w(d){return new B.Hm(d,null)},
ls:function ls(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aWi:function aWi(){},
aWj:function aWj(){},
aWk:function aWk(){},
po:function po(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
yR:function yR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ED:function ED(d,e,f){this.a=d
this.b=e
this.c=f},
fN:function fN(d,e,f){this.a=d
this.b=e
this.c=f},
a1V:function a1V(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
apL:function apL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
baK:function baK(d,e,f){this.a=d
this.b=e
this.c=f},
dml:function dml(){},
dmm:function dmm(d){this.a=d},
dmr:function dmr(){},
dmn:function dmn(d){this.a=d},
dmo:function dmo(d){this.a=d},
dms:function dms(d,e){this.a=d
this.b=e},
dmv:function dmv(d){this.a=d},
dmk:function dmk(d,e,f){this.a=d
this.b=e
this.c=f},
dmt:function dmt(){},
dmu:function dmu(){},
dmp:function dmp(d){this.a=d},
dmq:function dmq(d){this.a=d},
deX:function deX(){},
deY:function deY(){},
deZ:function deZ(){},
aaZ:function aaZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bNu:function bNu(d){this.a=d},
Hn:function Hn(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
ahT:function ahT(d,e){var _=this
_.d=!0
_.e=null
_.f=!1
_.r=null
_.w=$
_.y=_.x=!0
_.z=!1
_.cc$=d
_.ap$=e
_.c=_.a=null},
cJp:function cJp(d,e){this.a=d
this.b=e},
cJq:function cJq(d,e,f){this.a=d
this.b=e
this.c=f},
cJr:function cJr(d){this.a=d},
cJm:function cJm(d,e){this.a=d
this.b=e},
cJn:function cJn(d){this.a=d},
cJo:function cJo(d){this.a=d},
cJl:function cJl(d){this.a=d},
cJv:function cJv(){},
cJw:function cJw(){},
cJu:function cJu(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cJx:function cJx(d,e){this.a=d
this.b=e},
cJs:function cJs(d,e,f){this.a=d
this.b=e
this.c=f},
cJt:function cJt(d,e){this.a=d
this.b=e},
aJl:function aJl(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
OY:function OY(d,e){this.c=d
this.a=e},
aFV:function aFV(){this.d="citado-por"
this.c=this.a=null},
c_D:function c_D(d){this.a=d},
c_C:function c_C(d,e){this.a=d
this.b=e},
c_B:function c_B(d,e){this.a=d
this.b=e},
ajg:function ajg(d,e){this.c=d
this.a=e},
dn5:function dn5(d){this.a=d},
a4K:function a4K(d,e,f){this.a=d
this.b=e
this.c=f},
Fb:function Fb(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
aqz:function aqz(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=!1},
b6f:function b6f(){},
b6g:function b6g(d){this.a=d},
b6h:function b6h(d){this.a=d},
b6i:function b6i(){},
b6a:function b6a(){},
b6c:function b6c(){},
Hm:function Hm(d,e){this.c=d
this.a=e},
aOD:function aOD(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
cHR:function cHR(d,e){this.a=d
this.b=e},
cHL:function cHL(d){this.a=d},
cHN:function cHN(d,e){this.a=d
this.b=e},
cHK:function cHK(d,e){this.a=d
this.b=e},
cHJ:function cHJ(){},
cHM:function cHM(d){this.a=d},
cHO:function cHO(d){this.a=d},
cHP:function cHP(d,e){this.a=d
this.b=e},
cHQ:function cHQ(d){this.a=d},
cHG:function cHG(){},
cHH:function cHH(d,e,f){this.a=d
this.b=e
this.c=f},
cHF:function cHF(d,e,f){this.a=d
this.b=e
this.c=f},
cHI:function cHI(d,e,f){this.a=d
this.b=e
this.c=f},
cHE:function cHE(d,e,f){this.a=d
this.b=e
this.c=f},
akV:function akV(){},
bcO(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.ai(0,e)
w=f.ai(0,e)
return e.aa(0,w.oz(A.av(x.tb(w)/t,0,1)))},
e03(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.ai(0,q),o=e.b,n=o.ai(0,q),m=e.d,l=m.ai(0,q),k=p.tb(n),j=n.tb(n),i=p.tb(l),h=l.tb(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bcO(d,q,o),B.bcO(d,o,x),B.bcO(d,x,m),B.bcO(d,m,q)]
v=A.dY()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bn()},
dKD(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dM1(d,e){var x,w,v,u,t,s,r=new A.cD(new Float64Array(16))
r.bL(d)
r.kq(r)
x=e.a
w=e.b
v=new A.dj(new Float64Array(3))
v.e9(x,w,0)
v=r.kM(v)
u=e.c
t=new A.dj(new Float64Array(3))
t.e9(u,w,0)
t=r.kM(t)
w=e.d
s=new A.dj(new Float64Array(3))
s.e9(u,w,0)
s=r.kM(s)
u=new A.dj(new Float64Array(3))
u.e9(x,w,0)
u=r.kM(u)
x=new A.dj(new Float64Array(3))
x.bL(v)
w=new A.dj(new Float64Array(3))
w.bL(t)
v=new A.dj(new Float64Array(3))
v.bL(s)
t=new A.dj(new Float64Array(3))
t.bL(u)
return new A.Mn(x,w,v,t)},
dKs(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.L,w=0;w<4;++w){v=r[w]
u=B.e03(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.r(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.r(x.a,t)}return B.dwa(x)},
dwa(d){return new A.r(A.djJ(C.l.aV(d.a,9)),A.djJ(C.l.aV(d.b,9)))},
ecv(d,e){if(d.q(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.I:C.C},
Lk:function Lk(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
adD:function adD(d,e,f,g){var _=this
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
c4J:function c4J(){},
aH4:function aH4(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
adc:function adc(d,e){this.a=d
this.b=e},
akj:function akj(){}},D,F,E,G
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[7],B)
D=c[49]
F=c[44]
E=c[25]
G=c[50]
B.ls.prototype={}
B.po.prototype={}
B.yR.prototype={}
B.ED.prototype={}
B.fN.prototype={}
B.a1V.prototype={}
B.apL.prototype={}
B.baK.prototype={}
B.aaZ.prototype={
B(d){var x=null,w=A.R(new A.bX(C.ab,x,x,A.aL(!1,C.B,!0,x,A.ar(!1,x,!0,C.za,C.ap,!0,x,x,x,x,x,x,x,x,x,x,x,new B.bNu(d),x,x,x,x,x,x,x),C.h,C.aG,0,x,x,C.ap,x,x,C.N),x),1),v=y.p,u=A.a([A.c(this.c,x,1,C.u,x,x,C.GE,C.H,x,x)],v),t=this.d
if(t!=null&&t.length!==0)u.push(A.c(t,x,1,C.u,x,x,C.bs,C.H,x,x))
u=A.u(u,C.j,x,C.ah,C.e,0,C.i)
t=this.e
return A.p(x,A.cg(!1,new A.b9(C.h4,new A.y(C.cf,A.F(A.a([w,new A.bK(1,C.ak,u,x),A.R(new A.bX(C.aH,x,x,t==null?C.mi:t,x),1)],v),C.j,x,C.d,C.e,0,x,x),x),x),C.U,!0),C.h,x,x,C.lo,x,x,x,x,x,x,x,x)}}
B.Hn.prototype={
M(){return new B.ahT(null,null)}}
B.ahT.prototype={
gO_(){var x,w=this,v=w.w
if(v===$){x=A.cc(null,C.iw,null,1,null,w)
w.w!==$&&A.b5()
w.w=x
v=x}return v},
aFf(d){var x,w,v=this
if(d!=null)v.x=d
if(!v.x||v.z||!v.y){x=v.gO_()
x.b1(0)
w=x.x
w===$&&A.d()
if(w===0)x.sA(0,0.25)}else{x=v.gO_()
w=x.r
if(!(w!=null&&w.a!=null))x.h2(0)}},
aFe(){return this.aFf(null)},
ba(){var x,w=this
w.bM()
x=w.c
x.toString
w.y=A.lM(x).a
x=w.c
x.toString
w.z=A.a5(x,C.aX,y.w).w.ax
w.aFe()},
a0(){this.a4()
this.NZ()},
p(){this.gO_().p()
this.b1i()},
NZ(){return this.baS()},
baS(){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$NZ=A.f(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k={}
x=3
return A.b(A.bf(),$async$NZ)
case 3:j=e
if(s.c!=null)s.l(new B.cJp(s,j))
r=s.a
q=r.r
if(q==null)q=D.NE
k.a=q
p=r.c
r=r.f
o=C.b.u(p==null?"":p).toUpperCase()
n=A.bm(B.dOn(r==null?"":r),null)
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
return A.b(B.aTz(r),$async$NZ)
case 10:h.a=e
u=2
x=9
break
case 7:u=6
i=t.pop()
k.a=D.NE
x=9
break
case 6:x=2
break
case 9:case 5:if(s.c==null){x=1
break}s.l(new B.cJq(k,s,m))
case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$NZ,w)},
NE(){var x=0,w=A.k(y.H),v=this
var $async$NE=A.f(function(d,e){if(d===1)return A.h(e,w)
for(;;)switch(x){case 0:v.l(new B.cJr(v))
x=3
return A.b(A.bf(),$async$NE)
case 3:x=2
return A.b(e.aR("String","grafo-banner-dismissed","1"),$async$NE)
case 2:return A.i(null,w)}})
return A.j($async$NE,w)},
b3q(d){var x=this,w=null,v=x.e,u=v==null?w:v.c.h(0,d.a)
if(u==null)return
x.l(new B.cJm(x,d))
v=x.c
v.toString
A.d0(C.F,C.z.j(0.3),new B.cJn(u),w,v,!0,!0,!0,w,w,!1,!1,y.H).fa(new B.cJo(x))},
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
w=A.p(l,A.c(x?""+k.a.length+" arts \xb7 "+q+" conex\xf5es":""+q+" conex\xf5es",l,l,l,l,l,C.bs,l,l,l),C.h,l,l,new A.q(w,l,l,r,l,l,C.k),l,l,l,l,C.eK,l,l,l)}else w=l
r=y.p
w=A.a([new B.aaZ("Grafo de Conex\xf5es",j,w,l)],r)
if(!m.f&&!m.d&&i&&k.a.length!==0){j=C.o.j(0.1)
q=A.a3(C.o.j(0.2),1)
p=A.o(12)
o=A.R(A.eA(A.bs(x?D.bVA:A.a([A.bs(l,l,l,l,l,l,l,l,l,l,"Este mapa mostra s\xf3 o "+t+": "),D.dnG,D.dnw,D.do1,D.dn8],y.R),l,l,l,l,l,l,l,l,l,l),l,l,l,D.dtO,l),1)
n=C.aG.j(0.6)
w.push(A.p(l,A.F(A.a([D.bcc,C.V,o,A.aL(!1,C.B,!0,l,A.ar(!1,l,!0,D.djT,C.ap,!0,l,l,l,l,l,l,l,l,l,l,l,m.gbis(),l,l,l,l,l,l,l),C.h,n,0,l,l,C.ap,l,l,C.N)],r),C.n,l,C.d,C.e,0,l,l),C.h,l,l,new A.q(j,l,q,p,l,l,C.k),l,l,l,C.Ko,C.b4,l,l,l))}if(m.d)j=C.eG
else if(!i||k.a.length===0||s)j=new A.y(C.Z4,A.u(A.a([D.bdG,C.y,D.dLj,C.M,A.c(x?"Este artigo n\xe3o cita outros dispositivos, ou a lei n\xe3o possui refer\xeancias cruzadas detectadas.":"O "+t+" n\xe3o cita outro artigo e nenhum artigo cita ele nas refer\xeancias detectadas.",l,l,l,l,l,G.at3,C.H,l,l)],r),C.j,l,C.ah,C.e,0,C.i),l)
else{j=A.a([A.cE(0,m.bsP(k),l)],r)
if(m.r==null){i=C.v.j(0.9)
r=A.a3(C.a0.j(0.5),1)
q=A.o(999)
j.push(A.b7(l,A.aT(A.p(l,A.c(x?"Toque em um artigo para ver suas conex\xf5es":"Toque em um artigo ligado ao "+t,l,l,l,l,l,C.bs,l,l,l),C.h,l,l,new A.q(i,l,r,q,l,l,C.k),l,l,l,l,F.YD,l,l,l),l,l,l),l,l,0,0,12,l))}j=new A.aH(C.R,l,C.Z,C.r,j,l)}w.push(A.R(j,1))
return A.bO(l,C.P,A.u(w,C.j,l,C.d,C.e,0,C.i),l,l,l,l)},
bsP(d){var x=d.a,w=A.T(x).i("a2<1,V>")
return A.dA(new B.cJu(this,new A.a2(x,new B.cJv(),w).ia(0,C.pF)+180,new A.a2(x,new B.cJw(),w).ia(0,C.pF)+100,d))}}
B.aJl.prototype={
aF(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
$.aC()
x=A.aY()
x.r=C.a0.j(0.55).gA(0)
for(w=a6.a,v=a6.b,u=0;u<w;u+=20)for(t=0;t<v;t+=20)a5.aO(new A.r(u,t),1,x)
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
if(a3>a2)a5.bH(new A.r(i+h*a2,f+e*a2),new A.r(i+h*a3,f+e*a3),s)
a1+=13}i=$.aC()
f=A.a([],q)
a4=new A.bD(i.r,C.aj,null,null,f)
f.push(new A.cn(j,g))
a4.cY()
j-=h*10
i=-e*5
e=g-e*10
h*=5
g=new A.b6(j+i,e+h)
f.push(g)
a0=a4.f
if(a0!=null)g.cu(a0)
a4.cY()
j=new A.b6(j-i,e-h)
f.push(j)
i=a4.f
if(i!=null)j.cu(i)
a4.cY()
j=new A.di()
f.push(j)
i=a4.f
if(i!=null)j.cu(i)
a4.cY()
a5.bo(a4,r)}},
cW(d){return d.d!==this.d||d.b!==this.b||d.c!==this.c}}
B.OY.prototype={
M(){return new B.aFV()}}
B.aFV.prototype={
B(d){var x,w,v,u,t=this,s=null,r=t.a.c,q=A.a5(d,C.X,y.w).w,p=A.p(s,s,C.h,s,s,new A.q(C.a_.j(0.2),s,s,A.o(999),s,s,C.k),s,4,s,C.BQ,s,s,s,40),o=A.R(A.c(r.b,s,1,C.u,s,s,D.du7,s,s,s),1),n=C.aG.j(0.6),m=y.p
n=A.F(A.a([o,A.aL(!1,C.B,!0,s,A.ar(!1,s,!0,D.djX,C.ap,!0,s,s,s,s,s,s,s,s,s,s,s,new B.c_D(d),s,s,s,s,s,s,s),C.h,n,0,s,s,C.ap,s,s,C.N)],m),C.j,s,C.d,C.e,0,s,s)
o=r.c
x=r.d
w=A.F(A.a([t.aqm("citado-por","\xc9 citado por",o.length),C.bM,t.aqm("cita","Cita",x.length)],m),C.j,s,C.d,C.e,0,s,s)
if(t.d==="citado-por")if(o.length===0)o=D.c5T
else{x=A.a([],m)
for(v=o.length,u=0;u<o.length;o.length===v||(0,A.J)(o),++u)C.c.v(x,A.a([t.atv(o[u],!0),C.y],m))
o=x}else if(x.length===0)o=D.c0n
else{o=A.a([],m)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.J)(x),++u)C.c.v(o,A.a([t.atv(x[u],!1),C.y],m))}return A.p(s,A.u(A.a([p,new A.y(D.b0b,n,s),new A.y(C.YL,w,s),A.R(A.bw(!0,s,o,s,s,D.b03,s,s,C.C,!1),1)],m),C.j,s,C.d,C.e,0,C.i),C.h,s,s,C.U6,s,q.a.b*0.8,s,s,s,s,s,s)},
aqm(d,e,f){var x=null,w=this.d===d,v=w?C.o:C.aG.j(0.5),u=A.o(12),t=A.o(12),s=f>0?" ("+f+")":""
return A.R(A.aL(!1,C.B,!0,u,A.ar(!1,t,!0,new A.y(C.iz,A.c(e+s,x,x,x,x,x,A.a7(x,x,w?C.f:C.a_,x,x,x,x,x,x,x,x,12,x,x,C.W,x,x,!0,x,x,x,x,x,x,x,x),C.H,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.c_C(this,d),x,x,x,x,x,x,x),C.h,v,0,x,x,x,x,x,C.N),1)},
atv(d,e){var x,w,v,u,t,s=null,r=this.a.c,q=e?C.aG.j(0.4):C.o.j(0.1),p=A.a3(e?C.a0.j(0.5):C.o.j(0.2),1),o=A.o(12),n=e?C.eD:C.kC,m=d.b,l=y.p
n=A.a([A.F(A.a([A.ae(n,e?C.a_:C.o,s,s,s,14),C.O,A.c(m,s,s,s,s,s,C.zN,s,s,s)],l),C.j,s,C.d,C.e,0,s,s)],l)
x=d.d
if(x.length!==0){w=C.P.j(0.6)
v=A.a3(C.a0.j(0.3),1)
u=A.o(8)
C.c.v(n,A.a([C.y,A.p(s,A.u(A.a([D.dGs,C.ad,this.bIt(x,e?r.a:d.a)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.q(w,s,v,u,s,s,C.k),s,s,s,C.xx,C.Zg,s,s,s)],l))}n.push(C.y)
x=C.o.j(0.05)
w=A.a3(C.o.j(0.1),1)
v=A.o(8)
u=y.R
t=r.b
n.push(A.p(s,A.u(A.a([D.dHe,C.ad,A.eA(e?A.bs(A.a([D.ard,A.bs(s,s,s,s,s,s,s,s,s,C.eq,m),D.dnk,A.bs(s,s,s,s,s,s,s,s,s,C.eq,t),A.bs(s,s,s,s,s,s,s,s,s,s,". Isso significa que o conte\xfado do "+m+" depende ou complementa o que est\xe1 disposto no "+t+". Para compreens\xe3o completa, ambos devem ser lidos em conjunto.")],u),s,s,s,s,s,s,s,s,s,s):A.bs(A.a([D.ard,A.bs(s,s,s,s,s,s,s,s,s,C.eq,t),D.dnS,A.bs(s,s,s,s,s,s,s,s,s,C.eq,m),A.bs(s,s,s,s,s,s,s,s,s,s," em seu texto. Isso indica que o conte\xfado do "+t+" se baseia, remete ou condiciona algo ao que est\xe1 previsto no "+m+".")],u),s,s,s,s,s,s,s,s,s,s),s,s,s,D.dqx,s)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.q(x,s,w,v,s,s,C.k),s,s,s,C.xx,C.kz,s,s,s))
n.push(C.y)
m=d.c
n.push(new A.y(C.xx,A.c(m.length===0?"Sem texto dispon\xedvel":m,s,s,s,s,s,D.drr,s,s,s),s))
return A.p(s,A.u(n,C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.q(q,s,p,o,s,s,C.k),s,s,s,s,C.b4,s,s,s)},
bIt(d,e){var x,w,v,u,t,s,r,q=null,p=A.Q("(art(?:igo)?\\.?\\s*"+A.Qt(e)+"[\xba\xb0]?)",!1,!1,!1,!1),o=A.a([],y.o)
for(x=p.iU(0,d),x=new A.nQ(x.a,x.b,x.c),w=y.F,v=0;x.t();){u=x.d
t=(u==null?w.a(u):u).b
s=t.index
if(s>v){r=C.b.Y(d,v,s)
o.push(new A.bg(r,q,q,C.a3,q,q,q,q,q,q,q))}v=s+t[0].length
t=C.b.Y(d,s,v)
o.push(new A.bg(t,q,q,C.a3,q,q,q,q,q,q,D.dsI))}if(v<d.length)o.push(A.bs(q,q,q,q,q,q,q,q,q,q,C.b.aM(d,v)))
return A.eA(A.bs(o,q,q,q,q,q,q,q,q,q,q),q,q,q,D.dxp,q)}}
B.ajg.prototype={
B(d){var x=null
return new A.y(C.mU,A.c(this.c,x,x,x,x,x,C.er,C.H,x,x),x)}}
B.a4K.prototype={}
B.Fb.prototype={
t5(d,e,f,g,h,i,j,k,l,a0,a1){var x=this,w=a0==null?x.a:a0,v=i==null?x.b:i,u=d==null?x.c:d,t=k==null?x.d:k,s=l==null?x.e:l,r=a1==null?x.f:a1,q=g==null?x.r:g,p=h==null?x.x:h,o=f==null?x.y:f,n=e==null?x.z:e,m=j==null?x.Q:j
return new B.Fb(w,v,u,t,s,r,q,x.w,p,o,n,m)},
bOM(d,e){var x=null
return this.t5(x,x,x,d,x,e,x,x,x,x,x)},
aKc(d){var x=null
return this.t5(x,d,x,x,x,x,x,x,x,x,x)},
bOO(d,e){var x=null
return this.t5(x,x,x,x,x,x,x,x,d,x,e)},
bOL(d,e){var x=null
return this.t5(d,x,x,x,x,x,x,x,e,x,x)},
bOz(d){var x=null
return this.t5(x,x,d,x,x,x,x,x,x,x,x)},
bOG(d){var x=null
return this.t5(x,x,x,x,x,x,x,d,x,x,x)},
bOB(d){var x=null
return this.t5(x,x,x,x,d,x,x,x,x,x,x)},
bON(d,e){var x=null
return this.t5(x,x,x,d,x,x,x,x,x,e,x)},
bOE(d){var x=null
return this.t5(x,x,x,x,x,x,d,x,x,x,x)},
bOI(d){var x=null
return this.t5(x,x,x,x,x,x,x,x,x,d,x)}}
B.aqz.prototype={
Gz(d,e){var x,w,v,u=new A.aU(Date.now(),0,!1),t=new B.b6f(),s=A.m(t.$1(A.ji(u))),r=A.m(t.$1(A.l6(u)))
t=A.m(t.$1(A.z5(u)))
x=this.f
w=x.a
v=A.B(w.Q,y.K)
v.push(new B.a4K(s+":"+r+":"+t,d,e))
x.sA(0,w.bOE(v))},
OA(d){return this.Gz(d,"info")},
hD(){this.r=!0
var x=this.f
x.sA(0,x.a.bOI(!1))
this.OA("\u23f9\ufe0f Processamento interrompido pelo usu\xe1rio.")},
yY(d,e){return this.bVj(d,e)},
bVj(b8,b9){var x=0,w=A.k(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7
var $async$yY=A.f(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b4=s.f
if(b4.a.a){x=1
break}h=B.dOs(b8)
g=A.T(h).i("S<1>")
f=A.B(new A.S(h,new B.b6g(b9),g),g.i("G.E"))
h=f.length
if(h===0){x=1
break}s.r=!1
b4.sA(0,new B.Fb(!0,"","","",0,0,0,h,0,0,0,D.a8D))
s.OA("\ud83d\ude80 Iniciando processamento de "+f.length+" lei(s)...")
h=y.H,g=s.d,e=s.c,d=y.s,a0=y.U,a1=a0.i("G.E"),a2=s.b,a3=y.N,a4=y.Q,a5=s.a,a6=0
case 3:if(!(a7=f.length,a6<a7)){x=5
break}if(s.r){x=5
break}r=f[a6]
b4.sA(0,b4.a.bOM(a6,r.b+" ("+r.c+")"))
s.OA("\ud83d\udcd6 Processando: "+r.b+" ("+r.c+")")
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
s.Gz("\u274c Erro ao carregar artigos de "+r.c,"error")
a7=b4.a
b4.sA(0,a7.aKc(a7.z+1))
x=4
break
x=9
break
case 6:x=2
break
case 9:p=A.C(a3,a4)
u=12
x=15
return A.b(a2.$1(r),$async$yY)
case 15:p=c1
u=2
x=14
break
case 12:u=11
b6=t.pop()
s.OA("\u26a0\ufe0f Fallback: verifica\xe7\xe3o individual para "+r.c)
x=14
break
case 11:x=2
break
case 14:b4.sA(0,b4.a.bOO(0,J.ap(q)))
a9=0
case 16:if(!(a9<J.ap(q))){x=17
break}if(s.r){x=17
break}o=J.w(q,a9)
n=o.a;++a9
b4.sA(0,b4.a.bOL(n,a9))
b0=J.w(p,n)
b1=A.B(new A.S(D.bI3,new B.b6h(b0==null?C.q:b0),a0),a1)
a7=b1.length
if(a7===0){a7=b4.a
b4.sA(0,a7.bOz(a7.y+1))
s.Gz("\u23ed\ufe0f "+r.c+", "+A.m(n)+" [j\xe1 completo]","skip")
x=16
break}b2=0
case 18:if(!(b2<b1.length)){x=20
break}m=b1[b2]
if(s.r){x=20
break}b4.sA(0,b4.a.bOG(m))
u=22
l=o.b.length!==0?o.b:o.c
if(J.x(m,"sugerir_perguntas")){k=A.a([o.b.length!==0?o.b:o.c],d)
J.em(k,o.e)
J.em(k,o.d)
b3=k
l=new A.S(b3,new B.b6i(),A.T(b3).i("S<1>")).a5(0,"\n\n")}x=25
return A.b(e.$4(m,l,n,r.b),$async$yY)
case 25:j=c1
if(J.amH(j).length===0){b3=A.aN("Resposta vazia")
throw A.t(b3)}x=26
return A.b(g.$4(r,n,m,j),$async$yY)
case 26:b3=b4.a
b4.sA(0,b3.bOB(b3.x+1))
s.Gz("\u2705 "+r.c+", "+A.m(n)+" ["+A.m(m)+"]","success")
u=2
x=24
break
case 22:u=21
b7=t.pop()
i=A.W(b7)
b3=b4.a
b4.sA(0,b3.aKc(b3.z+1))
s.Gz("\u274c "+r.c+", "+A.m(n)+" ["+A.m(m)+"]: "+B.dZH(i),"error")
x=24
break
case 21:x=2
break
case 24:x=27
return A.b(A.fw(C.tO,null,h),$async$yY)
case 27:case 19:b1.length===a7||(0,A.J)(b1),++b2
x=18
break
case 20:x=16
break
case 17:s.Gz("\u2705 "+r.c+" finalizado!","success")
case 4:++a6
x=3
break
case 5:b4.sA(0,b4.a.bON(a7,!1))
s.OA("\ud83c\udf89 Processamento conclu\xeddo!")
case 1:return A.i(v,w)
case 2:return A.h(t.at(-1),w)}})
return A.j($async$yY,w)}}
B.Hm.prototype={
M(){return new B.aOD(A.aw(y.N),new A.eS(0,!0,null,null,null,A.a([],y.g),$.aD()))}}
B.aOD.prototype={
gara(){var x,w
this.a.toString
x=null
w=$.bb().b
w===$&&A.d()
w=w.gaN().e.a
w=w==null?null:w.r
w=w==null?null:w.z
x=w
return A.vD(x)},
p(){this.e.p()
this.a7()},
B(d){var x,w=null,v=B.dOs(this.a.c)
this.a.toString
x=$.dpA()
return A.bO(w,C.P,A.u(A.a([D.e6d,A.R(new A.fJ(x.f,new B.cHR(this,v),w,w,y.m),1)],y.p),C.j,w,C.d,C.e,0,C.i),w,w,w,w)},
bl6(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(e.length===0)return C.bg
x=A.T(e).i("a2<1,e>")
w=A.B(new A.a2(e,new B.cHG(),x),x.i("aq.E"))
x=k.d
v=new A.S(w,x.ge5(x),A.T(w).i("S<1>")).gD(0)
u=v===w.length
t=v>0&&!u
s=A.a3(C.a0,1)
r=A.o(8)
q=C.aG.j(0.3)
if(u)p=!0
else p=t&&j
o=y.p
q=A.a([A.ar(!1,j,!0,A.p(j,A.F(A.a([k.ba4(p),C.V,A.c(d,j,j,j,j,j,C.lc,j,j,j),C.br,A.c(""+v+"/"+w.length,j,j,j,j,j,C.bs,j,j,j)],o),C.j,j,C.d,C.e,0,j,j),C.h,q,j,j,j,j,j,j,C.ec,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.cHH(k,u,w),j,j,j,j,j,j,j)],o)
for(n=0;n<e.length;++n){p=A.a([],o)
if(n>0)p.push(D.aXR)
m=E.dqO(C.o,C.f,C.iQ,j,C.nO,!0,x.k(0,e[n].a),C.eF)
l=e[n]
p.push(A.ar(!1,j,!0,new A.y(C.i1,new A.aW(C.I,C.d,C.e,C.j,j,C.i,j,0,A.a([new A.a0(16,16,m,j),C.V,A.p(j,j,C.h,j,j,new A.q(l.f,j,j,j,j,j,C.ac),j,8,j,j,j,j,j,8),C.V,new A.aP(1,C.Q,A.c(l.b,j,1,C.u,j,j,C.pl,j,j,j),j),C.V,A.c(l.c,j,j,j,j,j,D.dse,j,j,j)],o),j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.cHI(k,e,n),j,j,j,j,j,j,j))
C.c.v(q,p)}return A.p(j,A.u(q,C.j,j,C.d,C.e,0,C.i),C.Y,j,j,new A.q(C.v,j,s,r,j,j,C.k),j,j,j,j,j,j,j,j)},
ba4(d){return new A.a0(16,16,E.dqO(C.o,C.f,C.iQ,null,C.nO,!0,d,C.eF),null)},
aaz(d,e,f,g){var x=null,w=A.a3(C.a0,1),v=A.o(8)
return A.R(A.p(x,A.u(A.a([A.ae(d,e,x,x,x,20),C.ad,A.c(""+f,x,x,x,x,x,D.ds8,x,x,x),A.c(g,x,x,x,x,x,C.bs,x,x,x)],y.p),C.j,x,C.d,C.e,0,C.i),C.h,x,x,new A.q(C.v,x,w,v,x,x,C.k),x,x,x,x,C.b4,x,x,x),1)},
asf(d,e,f){var x=null,w=y.p
return A.u(A.a([A.F(A.a([A.c(d,x,x,x,x,x,C.bs,x,x,x),A.c(e,x,x,x,x,x,C.bs,x,x,x)],w),C.j,x,C.dV,C.e,0,x,x),C.ad,A.cM(A.o(999),A.fl(C.aG,x,C.o,x,8,x,x,C.l.a_(f,0,1),x),C.Y,x)],w),C.j,x,C.d,C.e,0,C.i)}}
B.akV.prototype={
p(){var x=this,w=x.ap$
if(w!=null)w.W(0,x.gcR())
x.ap$=null
x.a7()},
bf(){this.bQ()
this.bP()
this.cS()}}
B.Lk.prototype={
M(){var x=null,w=y.z
return new B.adD(new A.c5(x,w),new A.c5(x,w),x,x)}}
B.adD.prototype={
ge3(){var x=this.d
if(x===$){this.a.toString
x=A.e6k()
this.d=x}return x},
gWX(){var x,w=$.aJ.aI$.x.h(0,this.e).gaq()
w.toString
x=y.x.a(w).gL(0)
return this.a.f.yW(new A.a4(0,0,0+x.a,0+x.b))},
ga1y(){var x=$.aJ.aI$.x.h(0,this.f).gaq()
x.toString
x=y.x.a(x).gL(0)
return new A.a4(0,0,0+x.a,0+x.b)},
GD(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.q(0,C.L)){x=new A.cD(new Float64Array(16))
x.bL(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.cD(new Float64Array(16))
w.bL(a0)
w.dX(a1.a,a1.b,0,1)
v=B.dM1(w,d.ga1y())
if(d.gWX().ga4Z(0))return w
x=d.gWX()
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
u=new A.dj(new Float64Array(3))
u.e9(r,x,0)
u=t.kM(u)
q=new A.dj(new Float64Array(3))
q.e9(s,x,0)
q=t.kM(q)
x=new A.dj(new Float64Array(3))
x.e9(s,p,0)
x=t.kM(x)
s=new A.dj(new Float64Array(3))
s.e9(r,p,0)
s=t.kM(s)
r=new Float64Array(3)
new A.dj(r).bL(u)
u=new Float64Array(3)
new A.dj(u).bL(q)
q=new Float64Array(3)
new A.dj(q).bL(x)
x=new Float64Array(3)
new A.dj(x).bL(s)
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
x=new A.dj(new Float64Array(3))
x.e9(m,l,0)
u=new A.dj(new Float64Array(3))
u.e9(k,l,0)
s=new A.dj(new Float64Array(3))
s.e9(k,j,0)
r=new A.dj(new Float64Array(3))
r.e9(m,j,0)
q=new A.dj(new Float64Array(3))
q.bL(x)
x=new A.dj(new Float64Array(3))
x.bL(u)
u=new A.dj(new Float64Array(3))
u.bL(s)
s=new A.dj(new Float64Array(3))
s.bL(r)
i=new A.Mn(q,x,u,s)
h=B.dKs(i,v)
if(h.q(0,C.L))return w
x=w.zV().a
u=x[0]
x=x[1]
g=a0.nu()
u-=h.a*g
x-=h.b*g
f=new A.cD(new Float64Array(16))
f.bL(a0)
s=new A.dj(new Float64Array(3))
s.e9(u,x,0)
f.L0(s)
e=B.dKs(i,B.dM1(f,d.ga1y()))
if(e.q(0,C.L))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.cD(new Float64Array(16))
x.bL(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.cD(new Float64Array(16))
s.bL(a0)
r=new A.dj(new Float64Array(3))
r.e9(u,x,0)
s.L0(r)
return s},
adZ(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.cD(new Float64Array(16))
x.bL(d)
return x}w=q.ge3().a.nu()
x=q.ga1y()
v=q.gWX()
u=q.ga1y()
t=q.gWX()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.av(s,t.ax,t.at)/w
x=new A.cD(new Float64Array(16))
x.bL(d)
x.nv(r,r,r,1)
return x},
bul(d,e,f){var x,w,v,u
if(e===0){x=new A.cD(new Float64Array(16))
x.bL(d)
return x}w=this.ge3().mD(f)
x=new A.cD(new Float64Array(16))
x.bL(d)
v=w.a
u=w.b
x.dX(v,u,0,1)
x.E0(-e)
x.dX(-v,-u,0,1)
return x},
YB(d){var x
A:{x=!0
if(D.e8k===d){x=!1
break A}if(D.Hd===d){this.a.toString
break A}if(D.A2===d||d==null){this.a.toString
break A}x=null}return x},
axr(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Hd
else return D.A2},
bx5(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.d()
w=x.r
if(w!=null&&w.a!=null){x.b1(0)
x=v.y
x.sA(0,x.a)
x=v.r
if(x!=null)x.a.W(0,v.gYY())
v.r=null}x=v.z
x===$&&A.d()
w=x.r
if(w!=null&&w.a!=null){x.b1(0)
x=v.z
x.sA(0,x.a)
x=v.w
if(x!=null)x.a.W(0,v.gZ2())
v.w=null}v.Q=v.ch=null
v.at=v.ge3().a.nu()
v.as=v.ge3().mD(d.b)
v.ax=v.ay},
bx7(d){var x,w,v,u,t,s,r=this,q=r.ge3().a.nu(),p=r.x=d.c,o=r.ge3().mD(p),n=r.ch
if(n===D.A2)n=r.ch=r.axr(d)
else if(n==null){n=r.axr(d)
r.ch=n}if(!r.YB(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.ge3().sA(0,r.adZ(r.ge3().a,n*d.d/q))
x=r.ge3().mD(p)
n=r.ge3()
w=r.ge3().a
v=r.as
v.toString
n.sA(0,r.GD(w,x.ai(0,v)))
u=r.ge3().mD(p)
p=r.as
p.toString
if(!B.dwa(p).q(0,B.dwa(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ge3().sA(0,r.bul(r.ge3().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.ecv(n,o)}n=r.as
n.toString
s=o.ai(0,n)
r.ge3().sA(0,r.GD(r.ge3().a,s))
r.as=r.ge3().mD(p)
break}r.a.toString},
bx3(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.W(0,l.gYY())
x=l.w
if(x!=null)x.a.W(0,l.gZ2())
x=l.y
x===$&&A.d()
x.sA(0,x.a)
x=l.z
x===$&&A.d()
x.sA(0,x.a)
x=l.ch
if(!l.YB(x)){l.Q=null
return}A:{if(D.A2===x){x=d.a.a
if(x.gef()<50){l.Q=null
return}w=l.ge3().a.zV().a
v=w[0]
w=w[1]
l.a.toString
u=A.SW(0.0000135,v,x.a,0)
l.a.toString
t=A.SW(0.0000135,w,x.b,0)
x=x.gef()
l.a.toString
s=B.dKD(x,0.0000135,10)
x=u.gyP()
r=t.gyP()
q=y.L
p=q.i("fK<bp.T>")
o=l.y
l.r=new A.b2(o,new A.fK(new A.iu(C.mB),new A.bh(new A.r(v,w),new A.r(x,r),q),p),p.i("b2<bp.T>"))
o.e=A.cB(0,0,C.l.ad(s*1000),0,0)
o.ag(0,l.gYY())
l.y.c9(0)
break A}if(D.Hd===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ge3().a.nu()
l.a.toString
m=A.SW(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.dKD(w,0.0000135,0.1)
x=m.j5(0,s)
w=y.t
v=w.i("fK<bp.T>")
r=l.z
l.w=new A.b2(r,new A.fK(new A.iu(C.mB),new A.bh(n,x,w),v),v.i("b2<bp.T>"))
r.e=A.cB(0,0,C.l.ad(s*1000),0,0)
r.ag(0,l.gZ2())
l.z.c9(0)
break A}break A}},
brd(d){var x,w,v,u,t,s,r,q=this,p=d.geB(),o=d.gbE(d)
if(y.V.b(d)){x=d.gdD(d)===C.fm
if(x)q.a.toString
if(x){q.a.toString
x=o.aa(0,d.giQ())
w=d.giQ()
v=A.Gg(d.gdN(d),null,w,x)
if(!q.YB(D.A2)){q.a.toString
return}u=q.ge3().mD(p)
t=q.ge3().mD(p.ai(0,v))
q.ge3().sA(0,q.GD(q.ge3().a,t.ai(0,u)))
q.a.toString
return}if(d.giQ().b===0)return
x=d.giQ()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.X.b(d))s=d.ghV(d)
else return
q.a.toString
if(!q.YB(D.Hd))return
u=q.ge3().mD(p)
q.ge3().sA(0,q.adZ(q.ge3().a,s))
r=q.ge3().mD(p)
q.ge3().sA(0,q.GD(q.ge3().a,r.ai(0,u)))
q.a.toString},
bne(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.d()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.W(0,r.gYY())
r.r=null
q=r.y
q.sA(0,q.a)
return}q=r.ge3().a.zV().a
x=q[0]
q=q[1]
w=r.ge3()
v=r.ge3().a
u=r.ge3()
t=r.r
s=t.b
t=t.a
w.sA(0,r.GD(v,u.mD(s.aw(0,t.gA(t))).ai(0,r.ge3().mD(new A.r(x,q)))))},
boN(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.d()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.W(0,s.gZ2())
s.w=null
r=s.z
r.sA(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aw(0,r.gA(r))
r=s.ge3().a.nu()
x=s.ge3()
v=s.x
v===$&&A.d()
u=x.mD(v)
s.ge3().sA(0,s.adZ(s.ge3().a,w/r))
t=s.ge3().mD(s.x)
s.ge3().sA(0,s.GD(s.ge3().a,t.ai(0,u)))},
bq_(){this.l(new B.c4J())},
a0(){var x=this,w=null
x.a4()
x.y=A.cc(w,w,w,1,w,x)
x.z=A.cc(w,w,w,1,w,x)
x.ge3().ag(0,x.gayM())},
b2(d){this.bd(d)
this.a.toString
return},
p(){var x=this,w=x.y
w===$&&A.d()
w.p()
w=x.z
w===$&&A.d()
w.p()
x.ge3().W(0,x.gayM())
x.a.toString
w=x.ge3()
w.a3$=$.aD()
w.Z$=0
x.b0A()},
B(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ge3().a
w=u.a.w
v=new B.aH4(w,u.e,C.r,!0,x,t,t)
return A.qN(C.fN,A.co(C.bO,v,C.E,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,u.gbx2(),u.gbx4(),u.gbx6(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.r(0,-0.005)),u.f,t,t,t,t,t,u.gbrc(),t)}}
B.aH4.prototype={
B(d){var x=this,w=A.HM(x.w,new A.hP(x.c,x.d),null,x.r,!0)
return A.o8(w,x.e,null)}}
B.adc.prototype={
N(){return"_GestureType."+this.b}}
B.akj.prototype={
bf(){this.bQ()
this.bP()
this.fX()},
p(){var x=this,w=x.bO$
if(w!=null)w.W(0,x.gfM())
x.bO$=null
x.a7()}}
var z=a.updateTypes(["D(ED)","~()","V(yR)","yR(e,r)","~([D?])","ac<~>()","OY(E)","Lk(E,aA)","r(yR)","qM(E,Fb,l?)","~(CF)","~(MI)","~(uU)","~(n0)","ls(a6<e,@>)","ac<L<ls>>(po)","ac<a6<e,ch<e>>>(po)","ac<e>(e,e,e,e)","ac<~>(po,e,e,e)"])
B.aWi.prototype={
$1(d){var x
if(y.j.b(d)){x=J.bv(d,new B.aWj(),y.N).bG(0,new B.aWk())
x=A.B(x,x.$ti.i("G.E"))}else x=B.Qb(d).length===0?C.t:A.a([B.Qb(d)],y.s)
return x},
$S:405}
B.aWj.prototype={
$1(d){var x,w
if(y.f.b(d)){x=J.O(d)
w=x.h(d,"texto")
x=B.Qb(w==null?x.h(d,"caput"):w)}else x=B.Qb(d)
return x},
$S:23}
B.aWk.prototype={
$1(d){return d.length!==0},
$S:2}
B.dml.prototype={
$1(d){return d.length!==0},
$S:2}
B.dmm.prototype={
$1(d){var x=d.a,w=this.a,v=w.a
if(!(x===v&&d.b===w.b))x=x===w.b&&d.b===v
else x=!0
return x},
$S:z+0}
B.dmr.prototype={
$2(d,e){var x=A.bm(d,null),w=A.bm(e,null)
if(x!=null&&w!=null)return C.m.ae(x,w)
return C.b.ae(d,e)},
$S:83}
B.dmn.prototype={
$1(d){var x=this.a
return x.k(0,d.a)&&x.k(0,d.b)},
$S:z+0}
B.dmo.prototype={
$1(d){var x=this.a
return d.a===x||d.b===x},
$S:z+0}
B.dms.prototype={
$2(d,e){var x=this.a.h(0,d)
if(x==null)x="Art. "+d
return new B.yR(d,x,e,d===this.b)},
$S:z+3}
B.dmv.prototype={
$1(d){var x=this.a
return 20+C.m.a_(x-d,0,x)*80/2},
$S:267}
B.dmk.prototype={
$2(d,e){var x,w,v,u=this.a.$1(d.length)
for(x=this.b,w=this.c,v=0;v<d.length;++v)x.push(w.$2(d[v],new A.r(e,u+v*80)))},
$S:1978}
B.dmt.prototype={
$1(d){return new A.S(A.a([d.c,d.b],y.s),new B.dmu(),y.U).a5(0,"\n")},
$S:1979}
B.dmu.prototype={
$1(d){return d.length!==0},
$S:2}
B.dmp.prototype={
$1(d){return d.b===this.a},
$S:z+0}
B.dmq.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.deX.prototype={
$1(d){return C.b.u(d)},
$S:6}
B.deY.prototype={
$1(d){return d.length!==0},
$S:2}
B.deZ.prototype={
$0(){return""},
$S:37}
B.bNu.prototype={
$0(){return A.fR(this.a)},
$S:0}
B.cJp.prototype={
$0(){return this.a.f=A.bd(J.w(this.b.a,"grafo-banner-dismissed"))==="1"},
$S:0}
B.cJq.prototype={
$0(){var x=this.b
x.e=B.elE(this.a.a,x.a.f,this.c)
x.d=!1},
$S:0}
B.cJr.prototype={
$0(){return this.a.f=!0},
$S:0}
B.cJm.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.cJn.prototype={
$1(d){return new B.OY(this.a,null)},
$S:z+6}
B.cJo.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.cJl(x))},
$S:10}
B.cJl.prototype={
$0(){return this.a.r=null},
$S:0}
B.cJv.prototype={
$1(d){return d.c.a},
$S:z+2}
B.cJw.prototype={
$1(d){return d.c.b},
$S:z+2}
B.cJu.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=Math.max(j,a1.b),h=l.c,g=Math.max(h,a1.d),f=(i-j)/2,e=(g-h)/2,d=new B.cJx(f,e)
h=A.C(y.N,y.q)
for(j=l.d,x=j.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
h.m(0,u.a,d.$1(u))}w=l.a
h=A.a([A.cE(0,A.v_(w.gbFW(),A.db(w.gO_(),new B.cJs(w,j,h),k,k)),k)],y.p)
for(j=x.length,v=0;v<x.length;x.length===j||(0,A.J)(x),++v){t=x[v]
s=t.c
r=t.d
q=r?C.o:C.v
p=new A.am(12,12)
o=r?C.o:C.a0
n=r?2:1
m=new A.am(12,12)
r=r?C.f:C.a4
h.push(new A.d8(s.a+f,s.b+e,k,k,k,k,new A.hk(A.ar(!1,new A.az(m,m,m,m),!0,new A.y(C.tU,A.c(t.b,k,k,k,k,k,new A.n(!0,r,k,k,k,k,11,C.D,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.cJt(w,t),k,k,k,k,k,k,k),C.N,!1,0,q,k,k,k,new A.bc(new A.az(p,p,p,p),new A.an(o,n,C.A,-1)),!0,C.h,C.B,k,k),k))}return new B.Lk(D.b0H,new A.a0(i,g,new A.aH(C.R,k,C.Z,C.r,h,k),k),3,0.3,k)},
$S:z+7}
B.cJx.prototype={
$1(d){var x=d.c
return new A.r(x.a+this.a+34,x.b+this.b+15)},
$S:z+8}
B.cJs.prototype={
$2(d,e){var x=null,w=this.a.gO_().x
w===$&&A.d()
return A.ey(x,x,x,new B.aJl(this.b.b,this.c,w,x),C.aV)},
$S:105}
B.cJt.prototype={
$0(){return this.a.b3q(this.b)},
$S:0}
B.c_D.prototype={
$0(){A.ag(this.a,!1).aH(null)
return null},
$S:0}
B.c_C.prototype={
$0(){var x=this.a
return x.l(new B.c_B(x,this.b))},
$S:0}
B.c_B.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dn5.prototype={
$1(d){return d.d===this.a.b},
$S:273}
B.b6f.prototype={
$1(d){return C.b.aX(C.m.n(d),2,"0")},
$S:40}
B.b6g.prototype={
$1(d){return this.a.k(0,d.a)},
$S:273}
B.b6h.prototype={
$1(d){return!this.a.k(0,d)},
$S:2}
B.b6i.prototype={
$1(d){return d.length!==0},
$S:2}
B.b6a.prototype={
$1(d){return d.a.length!==0},
$S:1981}
B.b6c.prototype={
$1(d){return A.m(d)},
$S:23}
B.cHR.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.a
$.aJ.p1$.push(new B.cHL(h))
x=e.w
w=x>0?C.l.ad(e.r/x*100):0
v=e.f
u=v>0?C.l.ad(e.e/v*100):0
t=y.p
s=A.a([],t)
r=e.a
q=!r
if(q){p=this.b
o=A.il(i,i,i,i,i,i,i,i,i,i,i,C.a4,i,i,i,i,i,i,i,i,i,i,i,i,C.vS,i)
o=A.a([A.F(A.a([D.b37,A.dm(A.c(C.c.cF(p,new B.cHM(h))?"Desmarcar todas":"Selecionar todas",i,i,i,i,i,i,i,i,i),i,i,i,new B.cHN(h,p),i,o)],t),C.j,i,C.dV,C.e,0,i,i),C.y],t)
for(n=A.T(p).i("S<1>"),m=n.i("G.E"),l=0;l<5;++l){k=D.ab0[l]
j=A.B(new A.S(p,new B.cHO(k),n),m)
C.c.v(o,A.a([h.bl6(k.a,j),C.y],t))}o.push(C.M)
C.c.v(s,o)}if(q){p=h.d
o=p.a===0||!h.gara()?i:new B.cHP(h,this.b)
p=p.a
n=p!==1?"s":""
s.push(A.d4(D.bgT,i,A.c("Iniciar ("+p+" selecionada"+n+")",i,i,i,i,i,i,i,i,i),o,A.bY(C.o,i,i,i,i,C.f,i,C.jq,i,i,new A.bc(A.o(8),C.x),i,i,i)))}else{h.a.toString
p=$.dpA()
s.push(A.d4(D.bah,i,D.dMp,p.gbZz(),A.bY(C.cT,i,i,i,i,C.f,i,C.jq,i,i,new A.bc(A.o(8),C.x),i,i,i)))}if(!h.gara()&&q)C.c.v(s,A.a([C.M,D.dQQ],t))
if(!q||e.x>0||e.z>0||e.y>0)C.c.v(s,A.a([C.aF,A.F(A.a([h.aaz(C.dQ,C.bR,e.x,"Gerados"),C.V,h.aaz(C.dq,C.o,e.y,"J\xe1 existentes"),C.V,h.aaz(C.Cv,C.cw,e.z,"Erros")],t),C.j,i,C.d,C.e,0,i,i)],t))
if(r){r=A.a3(C.a0,1)
q=A.o(8)
p=A.a([A.F(A.a([C.G0,C.O,A.R(A.c(e.b,i,1,C.u,i,i,C.QZ,i,i,i),1)],t),C.j,i,C.d,C.e,0,i,i)],t)
o=e.c
if(o.length!==0){n=y.R
o=A.a([D.do5,A.bs(i,i,i,i,i,i,i,i,i,D.dAv,o)],n)
m=e.d
if(m.length!==0)C.c.v(o,A.a([D.dnl,A.bs(i,i,i,i,i,i,i,i,i,C.Ri,m)],n))
C.c.v(p,A.a([C.y,A.eA(A.bs(o,i,i,i,i,i,i,i,i,i,i),i,i,i,C.bs,i)],t))}p.push(C.y)
p.push(h.asf("Lei atual",""+e.e+"/"+v+" ("+u+"%)",u/100))
p.push(C.y)
p.push(h.asf("Progresso geral",""+e.r+"/"+x+" ("+w+"%)",w/100))
C.c.v(s,A.a([C.aF,A.p(i,A.u(p,C.n,i,C.d,C.e,0,C.i),C.h,i,i,new A.q(C.v,i,r,q,i,i,C.k),i,i,i,i,C.ae,i,i,i)],t))}x=e.Q.length
if(x!==0){v=A.a3(C.a0,1)
r=A.o(8)
C.c.v(s,A.a([C.aF,A.p(i,A.u(A.a([A.p(i,D.dJY,C.h,i,i,D.aFF,i,i,i,i,C.mY,i,i,1/0),new A.a0(i,256,A.l3(!0,i,h.e,new B.cHQ(e),x,i,i,i,C.b4,i,i,C.C,!1),i)],t),C.n,i,C.d,C.e,0,C.i),C.Y,i,i,new A.q(C.v,i,v,r,i,i,C.k),i,i,i,i,i,i,i,i)],t))}s.push(C.bu)
return A.bw(!0,i,s,i,i,C.ae,i,i,C.C,!1)},
$S:z+9}
B.cHL.prototype={
$1(d){var x=this.a.e,w=x.f
if(w.length!==0){w=C.c.gd1(w).Q
w.toString
x.f1(w)}},
$S:5}
B.cHN.prototype={
$0(){var x=this.a
return x.l(new B.cHK(x,this.b))},
$S:0}
B.cHK.prototype={
$0(){var x=this.b,w=new A.a2(x,new B.cHJ(),A.T(x).i("a2<1,e>")).dA(0)
x=this.a.d
if(w.cF(0,x.ge5(x)))x.a2(0)
else{x.a2(0)
x.v(0,w)}},
$S:0}
B.cHJ.prototype={
$1(d){return d.a},
$S:716}
B.cHM.prototype={
$1(d){return this.a.d.k(0,d.a)},
$S:273}
B.cHO.prototype={
$1(d){return d.d===this.a.b},
$S:273}
B.cHP.prototype={
$0(){var x,w=this.a
w.a.toString
x=$.dpA()
return x.yY(this.b,A.cw(w.d,y.N))},
$S:0}
B.cHQ.prototype={
$2(d,e){var x,w=null,v=this.a.Q[e]
switch(v.c){case"success":x=C.bR
break
case"error":x=C.cw
break
case"skip":x=C.a_
break
default:x=C.a4
break}return new A.y(C.tR,A.eA(A.bs(A.a([A.bs(w,w,w,w,w,w,w,w,w,C.bN,"["+v.a+"] "),A.bs(w,w,w,w,w,w,w,w,w,w,v.b)],y.R),w,w,w,w,w,w,w,w,w,w),w,w,w,A.a7(w,w,x,w,w,w,w,w,"monospace",w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w),w)},
$S:134}
B.cHG.prototype={
$1(d){return d.a},
$S:716}
B.cHH.prototype={
$0(){var x=this.a
return x.l(new B.cHF(x,this.b,this.c))},
$S:0}
B.cHF.prototype={
$0(){var x=this.c,w=this.a.d
if(this.b)w.kI(x)
else w.v(0,x)},
$S:0}
B.cHI.prototype={
$0(){var x=this.a
return x.l(new B.cHE(x,this.b,this.c))},
$S:0}
B.cHE.prototype={
$0(){var x=this.a.d,w=this.b,v=this.c
if(x.k(0,w[v].a))x.H(0,w[v].a)
else x.E(0,w[v].a)},
$S:0}
B.c4J.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akV.prototype
x.b1i=x.p
x=B.akj.prototype
x.b0A=x.p})();(function installTearOffs(){var x=a._static_1,w=a.installStaticTearOff,v=a.installInstanceTearOff,u=a._instance_0u,t=a._instance_1u
x(B,"dx5","dW4",14)
x(B,"ejT","b69",15)
x(B,"ejU","b6b",16)
w(B,"ejV",4,null,["$4"],["b6d"],17,0)
w(B,"ejW",4,null,["$4"],["b6e"],18,0)
var s
v(s=B.ahT.prototype,"gbFW",0,0,null,["$1","$0"],["aFf","aFe"],4,0,0)
u(s,"gbis","NE",5)
u(B.aqz.prototype,"gbZz","hD",1)
t(s=B.adD.prototype,"gbx4","bx5",10)
t(s,"gbx6","bx7",11)
t(s,"gbx2","bx3",12)
t(s,"gbrc","brd",13)
u(s,"gYY","bne",1)
u(s,"gZ2","boN",1)
u(s,"gayM","bq_",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.a_,[B.ls,B.po,B.yR,B.ED,B.fN,B.a1V,B.apL,B.baK,B.a4K,B.Fb,B.aqz])
w(A.iZ,[B.aWi,B.aWj,B.aWk,B.dml,B.dmm,B.dmn,B.dmo,B.dmv,B.dmt,B.dmu,B.dmp,B.dmq,B.deX,B.deY,B.cJn,B.cJv,B.cJw,B.cJx,B.dn5,B.b6f,B.b6g,B.b6h,B.b6i,B.b6a,B.b6c,B.cHR,B.cHL,B.cHJ,B.cHM,B.cHO,B.cHG])
w(A.ly,[B.dmr,B.dms,B.dmk,B.cJu,B.cJs,B.cHQ])
w(A.jF,[B.deZ,B.bNu,B.cJp,B.cJq,B.cJr,B.cJm,B.cJo,B.cJl,B.cJt,B.c_D,B.c_C,B.c_B,B.cHN,B.cHK,B.cHP,B.cHH,B.cHF,B.cHI,B.cHE,B.c4J])
w(A.ah,[B.aaZ,B.ajg,B.aH4])
w(A.a9,[B.Hn,B.OY,B.Hm,B.Lk])
w(A.ab,[B.akV,B.aFV,B.aOD,B.akj])
v(B.ahT,B.akV)
v(B.aJl,A.Km)
v(B.adD,B.akj)
v(B.adc,A.Ib)
x(B.akV,A.e2)
x(B.akj,A.hU)})()
A.k4(b.typeUniverse,JSON.parse('{"OY":{"a9":[],"l":[]},"aaZ":{"ah":[],"l":[]},"Hn":{"a9":[],"l":[]},"ahT":{"ab":["Hn"]},"aJl":{"b0":[]},"aFV":{"ab":["OY"]},"ajg":{"ah":[],"l":[]},"Hm":{"a9":[],"l":[]},"aOD":{"ab":["Hm"]},"Lk":{"a9":[],"l":[]},"adD":{"ab":["Lk"]},"aH4":{"ah":[],"l":[]}}'))
var y=(function rtii(){var x=A.ao
return{J:x("ls"),A:x("apL"),S:x("I<ED>"),d:x("I<ls>"),T:x("I<a1V>"),R:x("I<jL>"),a:x("I<po>"),n:x("I<yR>"),v:x("I<hH>"),g:x("I<l9>"),s:x("I<e>"),o:x("I<bg>"),p:x("I<l>"),z:x("c5<ab<a9>>"),C:x("L<ls>"),j:x("L<@>"),K:x("a4K"),P:x("a6<e,@>"),f:x("a6<@,@>"),h:x("a6<e,ch<e>>"),e:x("a2<e,e>"),w:x("iA"),q:x("r"),X:x("z3"),V:x("uM"),F:x("Cv"),x:x("au"),Q:x("ch<e>"),N:x("e"),L:x("bh<r>"),t:x("bh<V>"),m:x("fJ<Fb>"),O:x("S<ED>"),U:x("S<e>"),B:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aPE=new A.A(0.30196078431372547,0.1411764705882353,0.1411764705882353,0.1411764705882353,C.p)
D.aFF=new A.q(D.aPE,null,C.I8,null,null,null,C.k)
D.aPj=new A.A(0.5019607843137255,0.2,0.2,0.2,C.p)
D.aXR=new A.hg(1,null,null,null,D.aPj,null)
D.b03=new A.M(20,0,20,24)
D.b0b=new A.M(20,12,20,0)
D.b0H=new A.M(240,240,240,240)
D.a8D=x([],A.ao("I<a4K>"))
D.b1T=new B.Fb(!1,"","","",0,0,0,0,0,0,0,D.a8D)
D.dQS=new A.z("Selecione as leis",null,C.lc,null,null,null,C.u,null,1,null,null)
D.b37=new A.aP(1,C.Q,D.dQS,null)
D.bah=new A.U(C.a_s,16,null,null,null,null)
D.bcc=new A.U(C.hB,20,C.o,null,null,null)
D.b7B=new A.aa(58240,"MaterialIcons",!1)
D.bdG=new A.U(D.b7B,40,C.Wj,null,null,null)
D.bgT=new A.U(C.dr,16,null,null,null,null)
D.bI3=x(["explicacao","exemplo","termos","sugerir_perguntas"],y.s)
D.aV6=new B.fN("1","2","A lei anterior do art. 1\xba encontra no art. 2\xba a regra da lei penal no tempo e da lei posterior mais ben\xe9fica.")
D.aUX=new B.fN("1","3","A lei excepcional ou tempor\xe1ria \xe9 a exce\xe7\xe3o que continua valendo para o fato praticado durante a vig\xeancia dela.")
D.aUJ=new B.fN("1","12","A legalidade do art. 1\xba tamb\xe9m vale para a lei especial, que recebe as regras gerais do C\xf3digo.")
D.aUY=new B.fN("1","14","S\xf3 h\xe1 crime consumado ou tentado quando os elementos da defini\xe7\xe3o legal anterior se re\xfanem.")
D.aUQ=new B.fN("2","3","Os dois tratam da lei no tempo: o art. 2\xba beneficia com a lei nova melhor e o art. 3\xba preserva a lei tempor\xe1ria.")
D.aUS=new B.fN("2","4","Para saber qual lei vale no tempo, o art. 4\xba fixa o momento do crime na a\xe7\xe3o ou omiss\xe3o.")
D.aUT=new B.fN("3","4","O fato precisa ter sido praticado durante a vig\xeancia da lei tempor\xe1ria, e o art. 4\xba diz quando o crime se considera praticado.")
D.aVd=new B.fN("4","6","Tempo e lugar do crime andam juntos: o art. 4\xba fixa o quando e o art. 6\xba fixa o onde.")
D.aV1=new B.fN("4","13","O resultado pode vir depois da a\xe7\xe3o, e o art. 13 decide se esse resultado \xe9 imput\xe1vel a quem agiu.")
D.aUO=new B.fN("4","14","O momento da a\xe7\xe3o importa para separar execu\xe7\xe3o, tentativa e consuma\xe7\xe3o.")
D.aUZ=new B.fN("5","6","A territorialidade do art. 5\xba depende do lugar do crime definido no art. 6\xba.")
D.aV5=new B.fN("5","7","O art. 5\xba \xe9 a regra do territ\xf3rio e o art. 7\xba lista quando a lei brasileira alcan\xe7a crime no estrangeiro.")
D.aV8=new B.fN("5","8","Quando a lei brasileira alcan\xe7a fato com pena j\xe1 cumprida fora, o art. 8\xba manda atenuar ou computar.")
D.aV2=new B.fN("5","9","A senten\xe7a estrangeira pode produzir efeitos no Brasil quando a lei brasileira tamb\xe9m alcan\xe7a o caso.")
D.aUN=new B.fN("6","7","Se o lugar do crime \xe9 o estrangeiro, quem decide o alcance da lei brasileira \xe9 o art. 7\xba.")
D.aUR=new B.fN("7","8","Crime no estrangeiro alcan\xe7ado pelo art. 7\xba pode j\xe1 ter pena cumprida l\xe1 fora, tratada no art. 8\xba.")
D.aUV=new B.fN("7","9","Extraterritorialidade e senten\xe7a estrangeira tratam do mesmo fato julgado ou pun\xedvel fora do Brasil.")
D.aV0=new B.fN("8","9","Pena cumprida e senten\xe7a estrangeira s\xe3o os dois efeitos do julgamento fora do Brasil dentro do pa\xeds.")
D.aV_=new B.fN("10","11","Prazo e fra\xe7\xe3o de pena s\xe3o contas do tempo: o art. 10 conta o prazo e o art. 11 despreza a fra\xe7\xe3o.")
D.aVe=new B.fN("10","16","O arrependimento posterior tem prazo at\xe9 o recebimento da den\xfancia ou da queixa, contado pela regra do art. 10.")
D.aVf=new B.fN("11","14","A redu\xe7\xe3o da tentativa gera fra\xe7\xe3o de pena, e o art. 11 diz quais fra\xe7\xf5es n\xe3o entram na conta.")
D.aUW=new B.fN("11","16","A redu\xe7\xe3o do arrependimento posterior tamb\xe9m passa pela regra das fra\xe7\xf5es n\xe3o comput\xe1veis.")
D.aUU=new B.fN("12","18","As regras gerais do C\xf3digo, como dolo e culpa do art. 18, valem para a lei especial sem disposi\xe7\xe3o diversa.")
D.aVg=new B.fN("13","14","Sem rela\xe7\xe3o de causalidade com o resultado, n\xe3o se fecha o crime consumado do art. 14.")
D.aVc=new B.fN("13","15","Impedir o resultado no arrependimento eficaz corta a imputa\xe7\xe3o que o art. 13 ligaria ao agente.")
D.aV7=new B.fN("13","18","Causa do resultado e dolo ou culpa decidem juntos se o resultado \xe9 imput\xe1vel.")
D.aV9=new B.fN("13","19","Resultado que agrava a pena s\xf3 \xe9 imputado a quem o causou ao menos culposamente.")
D.aUM=new B.fN("14","15","Desistir na execu\xe7\xe3o ou impedir o resultado separa a tentativa pun\xedvel dos atos j\xe1 praticados.")
D.aVh=new B.fN("14","17","A tentativa do art. 14 n\xe3o se pune quando o crime imposs\xedvel do art. 17 aparece.")
D.aVb=new B.fN("14","18","Consuma\xe7\xe3o e tentativa dependem do dolo ou da culpa com que o agente atuou.")
D.aUL=new B.fN("15","16","Desist\xeancia e arrependimento eficaz v\xeam antes do resultado, arrependimento posterior vem depois dele.")
D.aUK=new B.fN("16","20","Reparar o dano reduz a pena, mas erro sobre elemento do tipo pode excluir o dolo antes disso.")
D.aV4=new B.fN("17","20","Meio ineficaz, objeto impr\xf3prio e erro sobre elemento do tipo s\xe3o caminhos diferentes para n\xe3o punir como crime consumado.")
D.aV3=new B.fN("18","19","O resultado agravante exige ao menos culpa, ligando dolo e culpa do art. 18 \xe0 agrava\xe7\xe3o do art. 19.")
D.aUP=new B.fN("18","20","Erro sobre elemento do tipo exclui o dolo e pode deixar s\xf3 a culpa, se prevista em lei.")
D.aVa=new B.fN("19","20","Agrava\xe7\xe3o pelo resultado e erro sobre o tipo decidem at\xe9 onde a culpa do agente alcan\xe7a.")
D.bTT=x([D.aV6,D.aUX,D.aUJ,D.aUY,D.aUQ,D.aUS,D.aUT,D.aVd,D.aV1,D.aUO,D.aUZ,D.aV5,D.aV8,D.aV2,D.aUN,D.aUR,D.aUV,D.aV0,D.aV_,D.aVe,D.aVf,D.aUW,D.aUU,D.aVg,D.aVc,D.aV7,D.aV9,D.aUM,D.aVh,D.aVb,D.aUL,D.aUK,D.aV4,D.aV3,D.aUP,D.aVa],A.ao("I<fN>"))
D.dnf=new A.bg("Este mapa mostra como os artigos desta lei ",null,null,C.a3,null,null,null,null,null,null,null)
D.dnH=new A.bg("se citam entre si",null,null,C.a3,null,null,null,null,null,null,C.eq)
D.doc=new A.bg(". Cada ponto \xe9 um artigo e as setas mostram refer\xeancias cruzadas. Toque em qualquer artigo para ver os detalhes da conex\xe3o.",null,null,C.a3,null,null,null,null,null,null,null)
D.bVA=x([D.dnf,D.dnH,D.doc],y.R)
D.ebY=new B.ajg("Este artigo n\xe3o cita outros dispositivos.",null)
D.c0n=x([D.ebY],y.p)
D.NE=x([],y.d)
D.ebZ=new B.ajg("Nenhum artigo cita este dispositivo.",null)
D.c5T=x([D.ebZ],y.p)
D.d5D=new A.P("Constitui\xe7\xe3o","constituicao")
D.d1L=new A.P("C\xf3digos","codigo")
D.d1D=new A.P("Estatutos","estatuto")
D.d6r=new A.P("Leis Especiais","lei-especial")
D.d1U=new A.P("Previdenci\xe1rio","previdenciario")
D.ab0=x([D.d5D,D.d1L,D.d1D,D.d6r,D.d1U],A.ao("I<+(e,e)>"))
D.cH5={"1":0,"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"8":7,"9":8,"10":9,"11":10,"12":11,"13":12,"14":13,"15":14,"16":15,"17":16,"18":17,"19":18,"20":19}
D.EG=new A.X(D.cH5,["Anterioridade da Lei","Lei penal no tempo","Lei excepcional ou tempor\xe1ria","Tempo do crime","Territorialidade","Lugar do crime","Extraterritorialidade","Pena cumprida no estrangeiro","Efic\xe1cia de senten\xe7a estrangeira","Contagem de prazo","Fra\xe7\xf5es n\xe3o comput\xe1veis da pena","Legisla\xe7\xe3o especial","Rela\xe7\xe3o de causalidade","Crime consumado e tentado","Desist\xeancia volunt\xe1ria e arrependimento eficaz","Arrependimento posterior","Crime imposs\xedvel","Crime doloso e culposo","Agrava\xe7\xe3o pelo resultado","Erro sobre elementos do tipo"],A.ao("X<e,e>"))
D.djT=new A.a0(24,24,C.a0D,null)
D.djX=new A.a0(32,32,C.Mw,null)
D.dn8=new A.bg(" \xe0 direita. Toque em um artigo ligado para ver o motivo da conex\xe3o.",null,null,C.a3,null,null,null,null,null,null,null)
D.dnk=new A.bg(" faz refer\xeancia direta ao ",null,null,C.a3,null,null,null,null,null,null,null)
D.dnl=new A.bg(", ",null,null,C.a3,null,null,null,null,null,null,null)
D.dnw=new A.bg(" \xe0 esquerda e ",null,null,C.a3,null,null,null,null,null,null,null)
D.ard=new A.bg("O ",null,null,C.a3,null,null,null,null,null,null,null)
D.dnG=new A.bg("quem cita ele",null,null,C.a3,null,null,null,null,null,null,C.eq)
D.dnS=new A.bg(" menciona o ",null,null,C.a3,null,null,null,null,null,null,null)
D.do1=new A.bg("quem ele cita",null,null,C.a3,null,null,null,null,null,null,C.eq)
D.do5=new A.bg("Artigo: ",null,null,C.a3,null,null,null,null,null,null,null)
D.aSK=new A.A(0.7019607843137254,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dqx=new A.n(!0,D.aSK,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.WU=new A.A(0.6,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.drr=new A.n(!0,D.WU,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ds8=new A.n(!0,C.a4,null,null,null,null,20,C.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dse=new A.n(!0,C.a_,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aOA=new A.A(0.6,0.9921568627450981,0.8784313725490196,0.2784313725490196,C.p)
D.dsI=new A.n(!0,C.a4,D.aOA,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.WD=new A.A(0.8,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dtO=new A.n(!0,D.WD,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.du7=new A.n(!0,C.o,null,null,null,null,16,C.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dxp=new A.n(!0,D.WU,null,null,null,null,12,null,C.bk,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dAv=new A.n(!0,C.a4,null,null,null,null,null,C.aC,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dGs=new A.z("Trecho da men\xe7\xe3o:",null,C.pj,null,null,null,null,null,null,null,null)
D.dHe=new A.z("\ud83d\udca1 O que isso significa?",null,C.arH,null,null,null,null,null,null,null,null)
D.dJY=new A.z("Log de atividade",null,C.atn,null,null,null,null,null,null,null,null)
D.dt2=new A.n(!0,D.WD,null,null,null,null,14,C.aC,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dLj=new A.z("Nenhuma conex\xe3o encontrada",null,D.dt2,null,null,null,null,null,null,null,null)
D.dMp=new A.z("Parar",null,null,null,null,null,null,null,null,null,null)
D.dQQ=new A.z("Gera\xe7\xe3o restrita a conta administrativa, igual ao acesso pelas Fun\xe7\xf5es do admin em Estudos Jur\xeddicos.",null,C.bs,null,null,null,null,null,null,null,null)
D.e6d=new B.aaZ("Gerar Explica\xe7\xf5es (IA)","IA gera explica\xe7\xf5es artigo por artigo",null,null)
D.A2=new B.adc(0,"pan")
D.Hd=new B.adc(1,"scale")
D.e8k=new B.adc(2,"rotate")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"exv","dU1",()=>A.Q("art(?:igo)?\\.?\\s*(\\d+[\\.\\d]*(?:-[A-Z])?(?:\xba|\xb0)?)",!1,!1,!1,!1))
x($,"er_","dpA",()=>{var w=A.HT(D.b1T)
return new B.aqz(B.ejT(),B.ejU(),B.ejV(),B.ejW(),w)})})()};
(a=>{a["cMqHWvn6Lr4hJkY4aBeEiH+V7o4="]=a.current})($__dart_deferred_initializers__);