((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,Q,R,S,G,F,T,U,H,V,W,X,Y,Z,A_,I,A0,A1,K,A2,B={
TT(d){var x=d==null?null:C.b.q(J.a3(d))
return x==null?"":x},
elh(d,e,f,g,h){return new B.mr(f,d,h,g,e)},
elj(d){return B.eli(d)},
eli(d){var x,w,v=new B.b1D(),u=J.P(d),t=u.h(d,"numero")
if(t==null)t=u.h(d,"artigo")
t=B.TT(t==null?u.h(d,"numero_artigo"):t)
x=B.TT(u.h(d,"caput"))
w=u.h(d,"texto")
return new B.mr(t,x,B.TT(w==null?u.h(d,"conteudo"):w),v.$1(u.h(d,"paragrafos")),v.$1(u.h(d,"incisos")))},
eqN(d,e,f,g,h,i){return new B.qD(e,f,g,i,h,d)},
ecZ(d){var x=C.b.cI(d,A.S("^art\\.?\\s*",!1,!1,!1,!1),""),w=A.S("[\xba\xb0]",!0,!1,!1,!1)
return C.b.q(A.a6(x,w,""))},
eM1(d){var x,w,v,u,t,s,r=A.a([],y.s)
for(x=$.eji().i_(0,d),x=new A.o4(x.a,x.b,x.c),w=y.F;x.t();){v=x.d
u=(v==null?w.a(v):v).b[1]
u.toString
t=A.S("[\xba\xb0]",!0,!1,!1,!1)
u=A.a6(u,t,"")
t=A.S("\\.+$$",!0,!1,!1,!1)
s=A.a6(u,t,"")
if(!C.c.k(r,s))r.push(s)}return r},
eey(d,e){var x,w,v,u,t,s=A.S("art(?:igo)?\\.?\\s*"+A.GO(e)+"[\xba\xb0]?",!1,!1,!1,!1).br(d)
if(s==null)return""
x=Math.max(0,s.b.index-60)
w=d.length
v=Math.min(w,s.gcN(0)+60)
u=C.b.Z(d,x,v)
t=x>0?"\u2026":""
w=v<w?"\u2026":""
return t+u+w},
eOU(b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5="^art\\.?\\s*",b6=y.N,b7=A.H(b6,y.J),b8=A.H(b6,b6)
if(c1)for(x=D.Gt.gbV(D.Gt),x=x.gS(x);x.t();){w=x.gC(x)
v=w.a
u=A.eX(v,b4,b4)<=9?"\xba":""
w=w.b
b7.m(0,v,new B.mr("Art. "+v+u,w,w,C.t,C.t))
b8.m(0,v,b7.h(0,v).a)}for(x=J.aj(b9);x.t();){w=x.gC(x)
v=w.a
u=A.S(b5,!1,!1,!1,!1)
u=A.h3(v,u,"",0)
t=A.S("[\xba\xb0]",!0,!1,!1,!1)
s=C.b.q(A.a6(u,t,""))
if(s.length!==0){u=A.S("^\\d",!0,!1,!1,!1)
u=!u.b.test(s)}else u=!0
if(u)continue
r=b7.h(0,s)
if(r==null||w.c.length>r.c.length)b7.m(0,s,w)
b8.m(0,s,C.b.O(v,"Art")?v:"Art. "+s)}q=c0==null?b4:B.ecZ(c0)
p=A.a([],y.S)
o=A.au(b6)
for(x=new A.fa(b7,b7.r,b7.e),w=y.s,v=y.U;x.t();){u=x.d
t=u.a
n=A.S(b5,!1,!1,!1,!1)
t=A.h3(t,n,"",0)
n=A.S("[\xba\xb0]",!0,!1,!1,!1)
m=C.b.q(A.a6(t,n,""))
for(u=B.eM1(new A.R(A.a([u.c,u.b],w),new B.dKd(),v).a3(0,"\n")),t=u.length,l=0;l<u.length;u.length===t||(0,A.I)(u),++l){k=u[l]
if(k!==m&&b7.V(0,k)){p.push(new B.Hb(m,k,""))
o.v(0,A.a([m,k],w))}}}if(c1)for(l=0;l<36;++l){j=D.ciT[l]
if(!C.c.aO(p,new B.dKe(j)))p.push(new B.Hb(j.a,j.b,j.c))
o.v(0,A.a([j.a,j.b],w))}i=A.au(b6)
x=q==null
v=!x
if(v){i.E(0,q)
for(u=p.length,l=0;l<p.length;p.length===u||(0,A.I)(p),++l){h=p[l]
t=h.a
if(t===q)i.E(0,h.b)
if(h.b===q)i.E(0,t)}}else if(c1)i.v(0,D.Gt.gbW(D.Gt))
else i.v(0,o)
g=new B.dKj()
u=i.$ti.i("R<1>")
f=A.G(new A.R(i,b7.gjm(b7),u),u.i("J.E"))
C.c.b9(f,g)
u=y.O
t=u.i("J.E")
if(x)e=A.G(new A.R(p,new B.dKf(i),u),t)
else e=A.G(new A.R(p,new B.dKg(q),u),t)
d=new B.dKk(b8,q)
a0=A.a([],y.n)
if(v&&b7.V(0,q)){x=A.au(b6)
for(v=e.length,l=0;u=e.length,l<u;e.length===v||(0,A.I)(e),++l){h=e[l]
if(h.b===q)x.E(0,h.a)}v=A.au(b6)
for(l=0;l<e.length;e.length===u||(0,A.I)(e),++l){h=e[l]
if(h.a===q)v.E(0,h.b)}u=x.nv(0,v)
a1=A.G(u,A.N(u).c)
C.c.b9(a1,g)
u=x.d1(v)
a2=A.G(u,A.N(u).c)
C.c.b9(a2,g)
x=v.d1(x)
a3=A.G(x,A.N(x).c)
C.c.b9(a3,g)
x=A.a([q],w)
C.c.v(x,a1)
w=new B.dKc(new B.dKn(Math.max(a2.length,Math.max(x.length,a3.length))),a0,d)
w.$2(a2,12)
w.$2(x,142)
w.$2(a3,272)}else{a4=Math.max(1,Math.min(3,C.l.fA(Math.sqrt(f.length))))
for(a5=0;a5<f.length;++a5)a0.push(d.$2(f[a5],new A.v(C.m.a4(a5,a4)*160+20,C.m.jX(a5,a4)*80+20)))}a6=new B.dKl()
a7=A.H(b6,y.A)
for(b6=f.length,x=y.T,l=0;l<f.length;f.length===b6||(0,A.I)(f),++l){a8=f[l]
w=b7.h(0,a8)
w.toString
v=b8.h(0,a8)
if(v==null)v="Art. "+a8
u=A.a([],x)
for(t=C.c.gS(e),n=new A.j8(t,new B.dKh(a8));n.t();){a9=t.gC(0)
b0=a9.a
b1=b8.h(0,b0)
if(b1==null)b1="Art. "+b0
b2=b7.h(0,b0)
if((b2==null?b4:b2.b.length!==0)===!0)b2=b7.h(0,b0).b
else{b2=b7.h(0,b0)
b2=b2==null?b4:b2.c
b2=B.e9U(b2==null?"":b2)}a9=a9.c
if(!(a9.length!==0)){a9=b7.h(0,b0)
a9.toString
a9=B.eey(a6.$1(a9),a8)}u.push(new B.a66(b0,b1,b2,a9))}t=A.a([],x)
for(n=C.c.gS(e),a9=new A.j8(n,new B.dKi(a8));a9.t();){b0=n.gC(0)
b1=b0.b
b2=b8.h(0,b1)
if(b2==null)b2="Art. "+b1
b3=b7.h(0,b1)
if((b3==null?b4:b3.b.length!==0)===!0)b3=b7.h(0,b1).b
else{b3=b7.h(0,b1)
b3=b3==null?b4:b3.c
b3=B.e9U(b3==null?"":b3)}b0=b0.c
t.push(new B.a66(b1,b2,b3,b0.length!==0?b0:B.eey(a6.$1(w),b1)))}a7.m(0,a8,new B.auo(a8,v,u,t))}return new B.bi0(a0,e,a7)},
e9U(d){return new A.aa(A.a(d.split("\n"),y.s),new B.dBx(),y.e).eB(0,new B.dBy(),new B.dBz())},
aZu(d){return B.eK5(d)},
eK5(d){var x=0,w=A.l(y.C),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aZu=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=D.PY
x=1
break}m=$.b_().b
m===$&&A.f()
s=m
u=4
r=A.a([],y.d)
q=0,m=y.P
case 7:if(!(q<2000)){x=9
break}x=10
return A.b(s.a0(d).aD(0,"numero,caput,texto,paragrafos,incisos").jw(q,q+999).aF(0,C.f_),$async$aZu)
case 10:p=f
o=J.dw(p,m)
l=o
J.e9(r,new A.aa(l,B.dVE(),A.f7(l).i("aa<b0.E,mr>")))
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
return A.b(s.a0(d).aD(0,"*").bB(500).aF(0,C.f_),$async$aZu)
case 11:p=f
n=p
m=J.dw(n,y.P)
l=A.N(m).i("aa<b0.E,mr>")
m=A.G(new A.aa(m,B.dVE(),l),l.i("at.E"))
v=m
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$aZu,w)},
ewv(d,e,f,g,h){return new B.Kq(f,h,g,d,e,null)},
ed4(d){var x,w,v=A.a([],y.a)
for(x=A.a0(d).i("R<1>"),w=0;w<5;++w)C.c.v(v,new A.R(d,new B.dL3(D.aec[w]),x))
return v},
ep_(d){var x,w
if(d instanceof A.vM){x=d.b
if(y.f.b(x)&&J.w(x,"error")!=null)return A.n(J.w(x,"error"))
w=d.c
return w==null?"Erro "+d.a:w}if(d instanceof A.Ed)return d.a
return C.b.cI(A.n(d),"Bad state: ","")},
bcU(d){return B.eoW(d)},
eoW(d){var x=0,w=A.l(y.C),v,u,t,s,r,q,p,o
var $async$bcU=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:p=$.b_().b
p===$&&A.f()
u=A.a([],y.d)
t=d.e,s=y.P,r=0
case 3:if(!(r<2000)){x=5
break}o=J
x=6
return A.b(p.a0(t).aD(0,"numero,caput,texto,incisos,paragrafos").jw(r,r+999).aF(0,C.f_),$async$bcU)
case 6:q=o.dw(f,s)
C.c.v(u,new A.aa(q,B.dVE(),A.N(q).i("aa<b0.E,mr>")).bE(0,new B.bcV()))
if(q.gD(q)<1000){x=5
break}case 4:r+=1000
x=3
break
case 5:v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcU,w)},
bcW(d){return B.eoX(d)},
eoX(d){var x=0,w=A.l(y.g),v,u,t,s,r,q,p,o,n,m,l,k
var $async$bcW=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:n=$.b_().b
n===$&&A.f()
u=y.N
t=y.B
s=A.H(u,y.Q)
m=r=y.j
l=J
k=r
x=3
return A.b(n.h1("contar_cache_por_lei",A.a5(["p_tabela",d.e],u,t),t).aF(0,C.f_),$async$bcW)
case 3:m,t=l.dw(k.a(f),y.P),n=A.N(t),t=new A.bi(t,t.gD(t),n.i("bi<b0.E>")),n=n.i("b0.E")
case 4:if(!t.t()){x=5
break}q=t.d
if(q==null)q=n.a(q)
p=J.P(q)
o=p.h(q,"modos_cached")
q=p.h(q,"artigo_numero")
q=q==null?null:C.b.q(J.a3(q))
if(q==null)q=""
s.m(0,q,r.b(o)?J.bB(o,new B.bcX(),u).dc(0):A.au(u))
x=4
break
case 5:v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcW,w)},
bcY(d,e,f,g){return B.eoY(d,e,f,g)},
eoY(d,e,f,g){var x=0,w=A.l(y.N),v,u,t,s,r,q
var $async$bcY=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:q=$.b_().b
q===$&&A.f()
u=q.gaM().e.a
if(u==null)throw A.y(A.aS("Entre na sua conta para gerar explica\xe7\xf5es."))
q=q.ax
q===$&&A.f()
t=y.N
s=A.a5(["Authorization","Bearer "+u.c],t,t)
x=3
return A.b(q.kc("assistente-juridica",A.a5(["mode",d,"artigoTexto",e,"artigoNumero",f,"leiNome",g],t,t),s).aF(0,P.D_),$async$bcY)
case 3:r=i.a
if(y.f.b(r)){q=J.P(r)
if(q.h(r,"error")!=null)throw A.y(A.aS(A.n(q.h(r,"error"))))
v=B.TT(q.h(r,"reply"))
x=1
break}v=""
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcY,w)},
bcZ(d,e,f,g){return B.eoZ(d,e,f,g)},
eoZ(d,e,f,g){var x=0,w=A.l(y.H),v,u
var $async$bcZ=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:u=$.b_().b
u===$&&A.f()
v=y.N
x=2
return A.b(u.a0("artigo_ai_cache").eu(0,A.a5(["tabela_codigo",d.e,"numero_artigo",e,"tipo",f,"conteudo",g],v,v)).aF(0,C.f_),$async$bcZ)
case 2:return A.j(null,w)}})
return A.k($async$bcZ,w)},
ewo(d){return new B.Km(d,null)},
mr:function mr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b1D:function b1D(){},
b1E:function b1E(){},
b1F:function b1F(){},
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
Hb:function Hb(d,e,f){this.a=d
this.b=e
this.c=f},
hq:function hq(d,e,f){this.a=d
this.b=e
this.c=f},
a66:function a66(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
auo:function auo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bi0:function bi0(d,e,f){this.a=d
this.b=e
this.c=f},
dKd:function dKd(){},
dKe:function dKe(d){this.a=d},
dKj:function dKj(){},
dKf:function dKf(d){this.a=d},
dKg:function dKg(d){this.a=d},
dKk:function dKk(d,e){this.a=d
this.b=e},
dKn:function dKn(d){this.a=d},
dKc:function dKc(d,e,f){this.a=d
this.b=e
this.c=f},
dKl:function dKl(){},
dKm:function dKm(){},
dKh:function dKh(d){this.a=d},
dKi:function dKi(d){this.a=d},
dBx:function dBx(){},
dBy:function dBy(){},
dBz:function dBz(){},
afh:function afh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bXD:function bXD(d){this.a=d},
Kq:function Kq(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
amg:function amg(d,e){var _=this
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
d_e:function d_e(d,e){this.a=d
this.b=e},
d_f:function d_f(d,e,f){this.a=d
this.b=e
this.c=f},
d_g:function d_g(d){this.a=d},
d_b:function d_b(d,e){this.a=d
this.b=e},
d_c:function d_c(d){this.a=d},
d_d:function d_d(d){this.a=d},
d_a:function d_a(d){this.a=d},
d_k:function d_k(){},
d_l:function d_l(){},
d_j:function d_j(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_m:function d_m(d,e){this.a=d
this.b=e},
d_h:function d_h(d,e,f){this.a=d
this.b=e
this.c=f},
d_i:function d_i(d,e){this.a=d
this.b=e},
aOA:function aOA(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
Ss:function Ss(d,e){this.c=d
this.a=e},
aL6:function aL6(){this.d="citado-por"
this.c=this.a=null},
cai:function cai(d){this.a=d},
cah:function cah(d,e){this.a=d
this.b=e},
cag:function cag(d,e){this.a=d
this.b=e},
anL:function anL(d,e){this.c=d
this.a=e},
dL3:function dL3(d){this.a=d},
a91:function a91(d,e,f){this.a=d
this.b=e
this.c=f},
HP:function HP(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
ave:function ave(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=!1},
bd_:function bd_(){},
bd0:function bd0(d){this.a=d},
bd1:function bd1(d){this.a=d},
bd2:function bd2(){},
bcV:function bcV(){},
bcX:function bcX(){},
Km:function Km(d,e){this.c=d
this.a=e},
aU8:function aU8(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
cYy:function cYy(d,e){this.a=d
this.b=e},
cYs:function cYs(d){this.a=d},
cYu:function cYu(d,e){this.a=d
this.b=e},
cYr:function cYr(d,e){this.a=d
this.b=e},
cYq:function cYq(){},
cYt:function cYt(d){this.a=d},
cYv:function cYv(d){this.a=d},
cYw:function cYw(d,e){this.a=d
this.b=e},
cYx:function cYx(d){this.a=d},
cYn:function cYn(){},
cYo:function cYo(d,e,f){this.a=d
this.b=e
this.c=f},
cYm:function cYm(d,e,f){this.a=d
this.b=e
this.c=f},
cYp:function cYp(d,e,f){this.a=d
this.b=e
this.c=f},
cYl:function cYl(d,e,f){this.a=d
this.b=e
this.c=f},
apr:function apr(){},
bk4(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.am(0,e)
w=f.am(0,e)
return e.ag(0,w.oH(A.aC(x.tN(w)/t,0,1)))},
eqr(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.am(0,q),o=e.b,n=o.am(0,q),m=e.d,l=m.am(0,q),k=p.tN(n),j=n.tN(n),i=p.tN(l),h=l.tN(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bk4(d,q,o),B.bk4(d,o,x),B.bk4(d,x,m),B.bk4(d,m,q)]
v=A.eh()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bk()},
e9_(d,e,f){return Math.log(f/d)/Math.log(e/100)},
eaC(d,e){var x,w,v,u,t,s,r=new A.cX(new Float64Array(16))
r.bR(d)
r.kA(r)
x=e.a
w=e.b
v=new A.dE(new Float64Array(3))
v.ef(x,w,0)
v=r.kQ(v)
u=e.c
t=new A.dE(new Float64Array(3))
t.ef(u,w,0)
t=r.kQ(t)
w=e.d
s=new A.dE(new Float64Array(3))
s.ef(u,w,0)
s=r.kQ(s)
u=new A.dE(new Float64Array(3))
u.ef(x,w,0)
u=r.kQ(u)
x=new A.dE(new Float64Array(3))
x.bR(v)
w=new A.dE(new Float64Array(3))
w.bR(t)
v=new A.dE(new Float64Array(3))
v.bR(s)
t=new A.dE(new Float64Array(3))
t.bR(u)
return new F.PP(x,w,v,t)},
e8O(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.N,w=0;w<4;++w){v=r[w]
u=B.eqr(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.v(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.v(x.a,t)}return B.dUw(x)},
dUw(d){return new A.v(A.dH_(C.l.aS(d.a,9)),A.dH_(C.l.aS(d.b,9)))},
eF4(d,e){if(d.u(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.F:C.B},
OK:function OK(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
ai_:function ai_(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.el$=f
_.bP$=g
_.c=_.a=null},
cgA:function cgA(){},
aMj:function aMj(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
ahz:function ahz(d,e){this.a=d
this.b=e},
aoQ:function aoQ(){}},D,A3,A4,A5,E,A6,A7,A8,A9,Aa,Ab,Ac,Ad,Ae
J=c[1]
A=c[0]
C=c[2]
L=c[701]
M=c[577]
N=c[289]
O=c[473]
P=c[573]
Q=c[706]
R=c[705]
S=c[702]
G=c[246]
F=c[101]
T=c[700]
U=c[322]
H=c[100]
V=c[697]
W=c[489]
X=c[475]
Y=c[542]
Z=c[704]
A_=c[534]
I=c[537]
A0=c[319]
A1=c[532]
K=c[545]
A2=c[383]
B=a.updateHolder(c[6],B)
D=c[694]
A3=c[312]
A4=c[699]
A5=c[698]
E=c[259]
A6=c[648]
A7=c[262]
A8=c[265]
A9=c[695]
Aa=c[669]
Ab=c[416]
Ac=c[323]
Ad=c[703]
Ae=c[696]
B.mr.prototype={}
B.qD.prototype={}
B.AY.prototype={}
B.Hb.prototype={}
B.hq.prototype={}
B.a66.prototype={}
B.auo.prototype={}
B.bi0.prototype={}
B.afh.prototype={
A(d){var x=null,w=A.Z(new A.bW(C.a8,x,x,new A.dL(new B.bXD(d),"Voltar",x),x),1),v=y.p,u=A.a([A.d(this.c,x,1,C.y,x,x,A8.Ao,C.I,x,x)],v),t=this.d
if(t!=null&&t.length!==0)u.push(A.d(t,x,1,C.y,x,x,C.by,C.I,x,x))
u=A.x(u,C.j,x,C.al,C.e,0,C.i)
t=this.e
return A.r(x,A.ch(!1,new A.b4(C.i2,new A.B(C.cg,A.M(A.a([w,new A.bU(1,C.am,u,x),A.Z(new A.bW(C.aB,x,x,t==null?U.nS:t,x),1)],v),C.j,x,C.d,C.e,0,x,x),x),x),C.W,!0),C.h,x,x,A7.l3,x,x,x,x,x,x,x,x)},
gaq(){return this.c}}
B.Kq.prototype={
K(){return new B.amg(null,null)}}
B.amg.prototype={
gPP(){var x,w=this,v=w.w
if(v===$){x=A.cu(null,A2.iE,null,1,null,w)
w.w!==$&&A.ba()
w.w=x
v=x}return v},
aKi(d){var x,w,v=this
if(d!=null)v.x=d
if(!v.x||v.z||!v.y){x=v.gPP()
x.aX(0)
w=x.x
w===$&&A.f()
if(w===0)x.sB(0,0.25)}else{x=v.gPP()
w=x.r
if(!(w!=null&&w.a!=null))x.ho(0)}},
aKh(){return this.aKi(null)},
b6(){var x,w=this
w.bL()
x=w.c
x.toString
w.y=A.m9(x).a
x=w.c
x.toString
w.z=A.ab(x,C.aw,y.w).w.ax
w.aKh()},
a2(){this.a7()
this.PO()},
p(){this.gPP().p()
this.b6w()},
PO(){return this.bhe()},
bhe(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$PO=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k={}
x=3
return A.b(A.bm(),$async$PO)
case 3:j=e
if(s.c!=null)s.l(new B.d_e(s,j))
r=s.a
q=r.r
if(q==null)q=D.PY
k.a=q
p=r.c
r=r.f
o=C.b.q(p==null?"":p).toUpperCase()
n=A.b7(B.ecZ(r==null?"":r),null)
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
return A.b(B.aZu(r),$async$PO)
case 10:h.a=e
u=2
x=9
break
case 7:u=6
i=t.pop()
k.a=D.PY
x=9
break
case 6:x=2
break
case 9:case 5:if(s.c==null){x=1
break}s.l(new B.d_f(k,s,m))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$PO,w)},
Ps(){var x=0,w=A.l(y.H),v=this
var $async$Ps=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:v.l(new B.d_g(v))
x=3
return A.b(A.bm(),$async$Ps)
case 3:x=2
return A.b(e.aQ("String","grafo-banner-dismissed","1"),$async$Ps)
case 2:return A.j(null,w)}})
return A.k($async$Ps,w)},
b8R(d){var x=this,w=null,v=x.e,u=v==null?w:v.c.h(0,d.a)
if(u==null)return
x.l(new B.d_b(x,d))
v=x.c
v.toString
A.dl(C.J,C.C.j(0.3),new B.d_c(u),w,v,!0,!0,!0,w,w,w,!1,!1,y.H).fi(new B.d_d(x))},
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
w=A.r(l,A.d(x?""+k.a.length+" arts \xb7 "+q+" conex\xf5es":""+q+" conex\xf5es",l,l,l,l,l,C.by,l,l,l),C.h,l,l,new A.u(w,l,l,r,l,l,C.k),l,l,l,l,C.fL,l,l,l)}else w=l
r=y.p
w=A.a([new B.afh("Grafo de Conex\xf5es",j,w,l)],r)
if(!m.f&&!m.d&&i&&k.a.length!==0){j=C.o.j(0.1)
q=A.ah(C.o.j(0.2),1)
p=A.p(12)
o=A.Z(A.eF(A.bz(x?D.cmu:A.a([A.bz(l,l,l,l,l,l,l,l,l,l,"Este mapa mostra s\xf3 o "+t+": "),D.dTy,D.dTr,D.dTE,D.dT0],y.R),l,l,l,l,l,l,l,l,l,l),l,l,l,D.dZ0,l),1)
n=C.aW.j(0.6)
w.push(A.r(l,A.M(A.a([D.brK,C.U,o,A.aX(!1,C.G,!0,l,A.aA(!1,l,!0,D.dOH,C.b1,!0,l,l,l,l,l,l,l,l,l,l,l,m.gbpi(),l,l,l,l,l,l,l),C.h,n,0,l,l,C.b1,l,l,C.R)],r),C.n,l,C.d,C.e,0,l,l),C.h,l,l,new A.u(j,l,q,p,l,l,C.k),l,l,l,A9.Mz,C.bc,l,l,l))}if(m.d)j=C.eW
else if(!i||k.a.length===0||s)j=new A.B(Ae.a0t,A.x(A.a([D.btb,C.z,D.e82,C.M,A.d(x?"Este artigo n\xe3o cita outros dispositivos, ou a lei n\xe3o possui refer\xeancias cruzadas detectadas.":"O "+t+" n\xe3o cita outro artigo e nenhum artigo cita ele nas refer\xeancias detectadas.",l,l,l,l,l,V.awB,C.I,l,l)],r),C.j,l,C.al,C.e,0,C.i),l)
else{j=A.a([A.cZ(0,m.bA5(k),l,0,0,0)],r)
if(m.r==null){i=C.x.j(0.9)
r=A.ah(C.a0.j(0.5),1)
q=A.p(999)
j.push(A.bd(l,A.aR(A.r(l,A.d(x?"Toque em um artigo para ver suas conex\xf5es":"Toque em um artigo ligado ao "+t,l,l,l,l,l,C.by,l,l,l),C.h,l,l,new A.u(i,l,r,q,l,l,C.k),l,l,l,l,Ab.a03,l,l,l),l,l,l),l,l,0,0,12,l))}j=new A.aN(C.V,l,C.Z,C.v,j,l)}w.push(A.Z(j,1))
return A.by(l,C.L,A.x(w,C.j,l,C.d,C.e,0,C.i),l,l,l)},
bA5(d){var x=d.a,w=A.a0(x).i("aa<1,U>")
return A.dk(new B.d_j(this,new A.aa(x,new B.d_k(),w).j9(0,C.q5)+180,new A.aa(x,new B.d_l(),w).j9(0,C.q5)+100,d))}}
B.aOA.prototype={
aL(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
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
a4=new A.bV(i.r,C.an,null,null,f)
f.push(new A.cQ(j,g))
a4.dl()
j-=h*10
i=-e*5
e=g-e*10
h*=5
g=new A.bj(j+i,e+h)
f.push(g)
a0=a4.f
if(a0!=null)g.cW(a0)
a4.dl()
j=new A.bj(j-i,e-h)
f.push(j)
i=a4.f
if(i!=null)j.cW(i)
a4.dl()
j=new A.dP()
f.push(j)
i=a4.f
if(i!=null)j.cW(i)
a4.dl()
a5.bu(a4,r)}},
cJ(d){return d.d!==this.d||d.b!==this.b||d.c!==this.c}}
B.Ss.prototype={
K(){return new B.aL6()}}
B.aL6.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.a.c,q=A.ab(d,C.T,y.w).w,p=A.r(s,s,C.h,s,s,new A.u(C.a2.j(0.2),s,s,A.p(999),s,s,C.k),s,4,s,A1.y_,s,s,s,40),o=A.Z(A.d(r.b,s,1,C.y,s,s,D.dVo,s,s,s),1),n=C.aW.j(0.6),m=y.p
n=A.M(A.a([o,A.aX(!1,C.G,!0,s,A.aA(!1,s,!0,D.dOO,C.b1,!0,s,s,s,s,s,s,s,s,s,s,s,new B.cai(d),s,s,s,s,s,s,s),C.h,n,0,s,s,C.b1,s,s,C.R)],m),C.j,s,C.d,C.e,0,s,s)
o=r.c
x=r.d
w=A.M(A.a([t.auj("citado-por","\xc9 citado por",o.length),C.bA,t.auj("cita","Cita",x.length)],m),C.j,s,C.d,C.e,0,s,s)
if(t.d==="citado-por")if(o.length===0)o=D.cwI
else{x=A.a([],m)
for(v=o.length,u=0;u<o.length;o.length===v||(0,A.I)(o),++u)C.c.v(x,A.a([t.axG(o[u],!0),C.z],m))
o=x}else if(x.length===0)o=D.cqR
else{o=A.a([],m)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.I)(x),++u)C.c.v(o,A.a([t.axG(x[u],!1),C.z],m))}return A.r(s,A.x(A.a([p,new A.B(D.b4S,n,s),new A.B(A5.a0b,w,s),A.Z(A.bn(!0,s,o,s,s,D.b4J,s,s,C.B,!1),1)],m),C.j,s,C.d,C.e,0,C.i),C.h,s,s,A4.WA,s,q.a.b*0.8,s,s,s,s,s,s)},
auj(d,e,f){var x=null,w=this.d===d,v=w?C.o:C.aW.j(0.5),u=A.p(12),t=A.p(12),s=f>0?" ("+f+")":""
return A.Z(A.aX(!1,C.G,!0,u,A.aA(!1,t,!0,new A.B(A0.jL,A.d(e+s,x,x,x,x,x,A.af(x,x,w?C.f:C.a2,x,x,x,x,x,x,x,x,12,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),C.I,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.cah(this,d),x,x,x,x,x,x,x),C.h,v,0,x,x,x,x,x,C.R),1)},
axG(d,e){var x,w,v,u,t,s=null,r=this.a.c,q=e?C.aW.j(0.4):C.o.j(0.1),p=A.ah(e?C.a0.j(0.5):C.o.j(0.2),1),o=A.p(12),n=e?C.ns:C.kw,m=d.b,l=y.p
n=A.a([A.M(A.a([A.al(n,e?C.a2:C.o,s,s,s,14),C.O,A.d(m,s,s,s,s,s,E.hg,s,s,s)],l),C.j,s,C.d,C.e,0,s,s)],l)
x=d.d
if(x.length!==0){w=C.L.j(0.6)
v=A.ah(C.a0.j(0.3),1)
u=A.p(8)
C.c.v(n,A.a([C.z,A.r(s,A.x(A.a([D.eac,C.aa,this.bQB(x,e?r.a:d.a)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.u(w,s,v,u,s,s,C.k),s,s,s,C.Dt,T.a0A,s,s,s)],l))}n.push(C.z)
x=C.o.j(0.05)
w=A.ah(C.o.j(0.1),1)
v=A.p(8)
u=y.R
t=r.b
n.push(A.r(s,A.x(A.a([D.egg,C.aa,A.eF(e?A.bz(A.a([D.auW,A.bz(s,s,s,s,s,s,s,s,s,C.bi,m),D.dTa,A.bz(s,s,s,s,s,s,s,s,s,C.bi,t),A.bz(s,s,s,s,s,s,s,s,s,s,". Isso significa que o conte\xfado do "+m+" depende ou complementa o que est\xe1 disposto no "+t+". Para compreens\xe3o completa, ambos devem ser lidos em conjunto.")],u),s,s,s,s,s,s,s,s,s,s):A.bz(A.a([D.auW,A.bz(s,s,s,s,s,s,s,s,s,C.bi,t),D.dTN,A.bz(s,s,s,s,s,s,s,s,s,C.bi,m),A.bz(s,s,s,s,s,s,s,s,s,s," em seu texto. Isso indica que o conte\xfado do "+t+" se baseia, remete ou condiciona algo ao que est\xe1 previsto no "+m+".")],u),s,s,s,s,s,s,s,s,s,s),s,s,s,D.dW_,s)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.u(x,s,w,v,s,s,C.k),s,s,s,C.Dt,C.oR,s,s,s))
n.push(C.z)
m=d.c
n.push(new A.B(C.Dt,A.d(m.length===0?"Sem texto dispon\xedvel":m,s,s,s,s,s,D.dWP,s,s,s),s))
return A.r(s,A.x(n,C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.u(q,s,p,o,s,s,C.k),s,s,s,s,C.bc,s,s,s)},
bQB(d,e){var x,w,v,u,t,s,r,q=null,p=A.S("(art(?:igo)?\\.?\\s*"+A.GO(e)+"[\xba\xb0]?)",!1,!1,!1,!1),o=A.a([],y.o)
for(x=p.i_(0,d),x=new A.o4(x.a,x.b,x.c),w=y.F,v=0;x.t();){u=x.d
t=(u==null?w.a(u):u).b
s=t.index
if(s>v){r=C.b.Z(d,v,s)
o.push(new A.bl(r,q,q,C.a3,q,q,q,q,q,q,q))}v=s+t[0].length
t=C.b.Z(d,s,v)
o.push(new A.bl(t,q,q,C.a3,q,q,q,q,q,q,D.dY_))}if(v<d.length)o.push(A.bz(q,q,q,q,q,q,q,q,q,q,C.b.az(d,v)))
return A.eF(A.bz(o,q,q,q,q,q,q,q,q,q,q),q,q,q,D.e1l,q)}}
B.anL.prototype={
A(d){var x=null
return new A.B(A3.ll,A.d(this.c,x,x,x,x,x,C.eP,C.I,x,x),x)}}
B.a91.prototype={}
B.HP.prototype={
tH(d,e,f,g,h,i,j,k,l,a0,a1){var x=this,w=a0==null?x.a:a0,v=i==null?x.b:i,u=d==null?x.c:d,t=k==null?x.d:k,s=l==null?x.e:l,r=a1==null?x.f:a1,q=g==null?x.r:g,p=h==null?x.x:h,o=f==null?x.y:f,n=e==null?x.z:e,m=j==null?x.Q:j
return new B.HP(w,v,u,t,s,r,q,x.w,p,o,n,m)},
bX8(d,e){var x=null
return this.tH(x,x,x,d,x,e,x,x,x,x,x)},
aPh(d){var x=null
return this.tH(x,d,x,x,x,x,x,x,x,x,x)},
bXa(d,e){var x=null
return this.tH(x,x,x,x,x,x,x,x,d,x,e)},
bX7(d,e){var x=null
return this.tH(d,x,x,x,x,x,x,x,e,x,x)},
bWW(d){var x=null
return this.tH(x,x,d,x,x,x,x,x,x,x,x)},
bX2(d){var x=null
return this.tH(x,x,x,x,x,x,x,d,x,x,x)},
bWY(d){var x=null
return this.tH(x,x,x,x,d,x,x,x,x,x,x)},
bX9(d,e){var x=null
return this.tH(x,x,x,d,x,x,x,x,x,e,x)},
bX0(d){var x=null
return this.tH(x,x,x,x,x,x,d,x,x,x,x)},
bX4(d){var x=null
return this.tH(x,x,x,x,x,x,x,x,x,d,x)}}
B.ave.prototype={
I9(d,e){var x,w,v,u=new A.aL(Date.now(),0,!1),t=new B.bd_(),s=A.n(t.$1(A.j4(u))),r=A.n(t.$1(A.kx(u)))
t=A.n(t.$1(A.Bd(u)))
x=this.f
w=x.a
v=A.G(w.Q,y.K)
v.push(new B.a91(s+":"+r+":"+t,d,e))
x.sB(0,w.bX0(v))},
Qv(d){return this.I9(d,"info")},
hP(){this.r=!0
var x=this.f
x.sB(0,x.a.bX4(!1))
this.Qv("\u23f9\ufe0f Processamento interrompido pelo usu\xe1rio.")},
zO(d,e){return this.c2N(d,e)},
c2N(b8,b9){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7
var $async$zO=A.h(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b4=s.f
if(b4.a.a){x=1
break}h=B.ed4(b8)
g=A.a0(h).i("R<1>")
f=A.G(new A.R(h,new B.bd0(b9),g),g.i("J.E"))
h=f.length
if(h===0){x=1
break}s.r=!1
b4.sB(0,new B.HP(!0,"","","",0,0,0,h,0,0,0,D.abJ))
s.Qv("\ud83d\ude80 Iniciando processamento de "+f.length+" lei(s)...")
h=y.H,g=s.d,e=s.c,d=y.s,a0=y.U,a1=a0.i("J.E"),a2=s.b,a3=y.N,a4=y.Q,a5=s.a,a6=0
case 3:if(!(a7=f.length,a6<a7)){x=5
break}if(s.r){x=5
break}r=f[a6]
b4.sB(0,b4.a.bX8(a6,r.b+" ("+r.c+")"))
s.Qv("\ud83d\udcd6 Processando: "+r.b+" ("+r.c+")")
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
b4.sB(0,a7.aPh(a7.z+1))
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
s.Qv("\u26a0\ufe0f Fallback: verifica\xe7\xe3o individual para "+r.c)
x=14
break
case 11:x=2
break
case 14:b4.sB(0,b4.a.bXa(0,J.aq(q)))
a9=0
case 16:if(!(a9<J.aq(q))){x=17
break}if(s.r){x=17
break}o=J.w(q,a9)
n=o.a;++a9
b4.sB(0,b4.a.bX7(n,a9))
b0=J.w(p,n)
b1=A.G(new A.R(D.c5R,new B.bd1(b0==null?C.r:b0),a0),a1)
a7=b1.length
if(a7===0){a7=b4.a
b4.sB(0,a7.bWW(a7.y+1))
s.I9("\u23ed\ufe0f "+r.c+", "+A.n(n)+" [j\xe1 completo]","skip")
x=16
break}b2=0
case 18:if(!(b2<b1.length)){x=20
break}m=b1[b2]
if(s.r){x=20
break}b4.sB(0,b4.a.bX2(m))
u=22
l=o.b.length!==0?o.b:o.c
if(J.A(m,"sugerir_perguntas")){k=A.a([o.b.length!==0?o.b:o.c],d)
J.e9(k,o.e)
J.e9(k,o.d)
b3=k
l=new A.R(b3,new B.bd2(),A.a0(b3).i("R<1>")).a3(0,"\n\n")}x=25
return A.b(e.$4(m,l,n,r.b),$async$zO)
case 25:j=c1
if(J.xa(j).length===0){b3=A.aS("Resposta vazia")
throw A.y(b3)}x=26
return A.b(g.$4(r,n,m,j),$async$zO)
case 26:b3=b4.a
b4.sB(0,b3.bWY(b3.x+1))
s.I9("\u2705 "+r.c+", "+A.n(n)+" ["+A.n(m)+"]","success")
u=2
x=24
break
case 22:u=21
b7=t.pop()
i=A.a1(b7)
b3=b4.a
b4.sB(0,b3.aPh(b3.z+1))
s.I9("\u274c "+r.c+", "+A.n(n)+" ["+A.n(m)+"]: "+B.ep_(i),"error")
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
case 5:b4.sB(0,b4.a.bX9(a7,!1))
s.Qv("\ud83c\udf89 Processamento conclu\xeddo!")
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$zO,w)}}
B.Km.prototype={
K(){return new B.aU8(A.au(y.N),A.i9(0,!0,null,null))}}
B.aU8.prototype={
gav8(){var x,w
this.a.toString
x=null
w=$.b_().b
w===$&&A.f()
w=w.gaM().e.a
w=w==null?null:w.r
w=w==null?null:w.z
x=w
return A.ve(x)},
p(){this.e.p()
this.a5()},
A(d){var x,w=null,v=B.ed4(this.a.c)
this.a.toString
x=$.dNT()
return A.by(w,C.L,A.x(A.a([D.fh0,A.Z(new A.f5(x.f,new B.cYy(this,v),w,w,y.m),1)],y.p),C.j,w,C.d,C.e,0,C.i),w,w,w)},
bs7(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(e.length===0)return C.b7
x=A.a0(e).i("aa<1,c>")
w=A.G(new A.aa(e,new B.cYn(),x),x.i("at.E"))
x=k.d
v=new A.R(w,x.gdM(x),A.a0(w).i("R<1>")).gD(0)
u=v===w.length
t=v>0&&!u
s=A.ah(C.a0,1)
r=A.p(8)
q=C.aW.j(0.3)
if(u)p=!0
else p=t&&j
o=y.p
q=A.a([A.aA(!1,j,!0,A.r(j,A.M(A.a([k.bgj(p),C.U,A.d(d,j,j,j,j,j,E.hg,j,j,j),C.bF,A.d(""+v+"/"+w.length,j,j,j,j,j,C.by,j,j,j)],o),C.j,j,C.d,C.e,0,j,j),C.h,q,j,j,j,j,j,j,C.ek,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.cYo(k,u,w),j,j,j,j,j,j,j)],o)
for(n=0;n<e.length;++n){p=A.a([],o)
if(n>0)p.push(D.b14)
m=H.dPd(C.o,C.f,C.kO,j,C.q1,!0,x.k(0,e[n].a),C.dH)
l=e[n]
p.push(A.aA(!1,j,!0,new A.B(Y.jM,new A.aU(C.F,C.d,C.e,C.j,j,C.i,j,0,A.a([new A.ac(16,16,m,j),C.U,A.r(j,j,C.h,j,j,new A.u(l.f,j,j,j,j,j,C.ad),j,8,j,j,j,j,j,8),C.U,new A.aO(1,C.P,A.d(l.b,j,1,C.y,j,j,M.pN,j,j,j),j),C.U,A.d(l.c,j,j,j,j,j,D.dXD,j,j,j)],o),j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.cYp(k,e,n),j,j,j,j,j,j,j))
C.c.v(q,p)}return A.r(j,A.x(q,C.j,j,C.d,C.e,0,C.i),C.a1,j,j,new A.u(C.x,j,s,r,j,j,C.k),j,j,j,j,j,j,j,j)},
bgj(d){return new A.ac(16,16,H.dPd(C.o,C.f,C.kO,null,C.q1,!0,d,C.dH),null)},
ae1(d,e,f,g){var x=null,w=A.ah(C.a0,1),v=A.p(8)
return A.Z(A.r(x,A.x(A.a([A.al(d,e,x,x,x,20),C.aa,A.d(""+f,x,x,x,x,x,L.Io,x,x,x),A.d(g,x,x,x,x,x,C.by,x,x,x)],y.p),C.j,x,C.d,C.e,0,C.i),C.h,x,x,new A.u(C.x,x,w,v,x,x,C.k),x,x,x,x,C.bc,x,x,x),1)},
awr(d,e,f){var x=null,w=y.p
return A.x(A.a([A.M(A.a([A.d(d,x,x,x,x,x,C.by,x,x,x),A.d(e,x,x,x,x,x,C.by,x,x,x)],w),C.j,x,C.eo,C.e,0,x,x),C.aa,A.dD(A.p(999),A.fl(C.aW,x,C.o,x,8,x,x,C.l.U(f,0,1),x),C.a1,x)],w),C.j,x,C.d,C.e,0,C.i)}}
B.apr.prototype={
p(){var x=this,w=x.au$
if(w!=null)w.W(0,x.gcU())
x.au$=null
x.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
B.OK.prototype={
K(){var x=null,w=y.z
return new B.ai_(new A.c8(x,w),new A.c8(x,w),x,x)}}
B.ai_.prototype={
gea(){var x=this.d
if(x===$){this.a.toString
x=F.ey0()
this.d=x}return x},
gZt(){var x,w=$.aJ.aR$.x.h(0,this.e).gav()
w.toString
x=y.x.a(w).gM(0)
return this.a.f.zM(new A.ae(0,0,0+x.a,0+x.b))},
ga4u(){var x=$.aJ.aR$.x.h(0,this.f).gav()
x.toString
x=y.x.a(x).gM(0)
return new A.ae(0,0,0+x.a,0+x.b)},
Ie(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.u(0,C.N)){x=new A.cX(new Float64Array(16))
x.bR(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.cX(new Float64Array(16))
w.bR(a0)
w.dQ(a1.a,a1.b,0,1)
v=B.eaC(w,d.ga4u())
if(d.gZt().ga85(0))return w
x=d.gZt()
u=d.ay
t=A.iO()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.dQ(q/2,o/2,0,1)
t.Ah(u)
t.dQ(-q/2,-o/2,0,1)
u=new A.dE(new Float64Array(3))
u.ef(r,x,0)
u=t.kQ(u)
q=new A.dE(new Float64Array(3))
q.ef(s,x,0)
q=t.kQ(q)
x=new A.dE(new Float64Array(3))
x.ef(s,p,0)
x=t.kQ(x)
s=new A.dE(new Float64Array(3))
s.ef(r,p,0)
s=t.kQ(s)
r=new Float64Array(3)
new A.dE(r).bR(u)
u=new Float64Array(3)
new A.dE(u).bR(q)
q=new Float64Array(3)
new A.dE(q).bR(x)
x=new Float64Array(3)
new A.dE(x).bR(s)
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
x=new A.dE(new Float64Array(3))
x.ef(m,l,0)
u=new A.dE(new Float64Array(3))
u.ef(k,l,0)
s=new A.dE(new Float64Array(3))
s.ef(k,j,0)
r=new A.dE(new Float64Array(3))
r.ef(m,j,0)
q=new A.dE(new Float64Array(3))
q.bR(x)
x=new A.dE(new Float64Array(3))
x.bR(u)
u=new A.dE(new Float64Array(3))
u.bR(s)
s=new A.dE(new Float64Array(3))
s.bR(r)
i=new F.PP(q,x,u,s)
h=B.e8O(i,v)
if(h.u(0,C.N))return w
x=w.AH().a
u=x[0]
x=x[1]
g=a0.nJ()
u-=h.a*g
x-=h.b*g
f=new A.cX(new Float64Array(16))
f.bR(a0)
s=new A.dE(new Float64Array(3))
s.ef(u,x,0)
f.MC(s)
e=B.e8O(i,B.eaC(f,d.ga4u()))
if(e.u(0,C.N))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.cX(new Float64Array(16))
x.bR(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.cX(new Float64Array(16))
s.bR(a0)
r=new A.dE(new Float64Array(3))
r.ef(u,x,0)
s.MC(r)
return s},
ahx(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.cX(new Float64Array(16))
x.bR(d)
return x}w=q.gea().a.nJ()
x=q.ga4u()
v=q.gZt()
u=q.ga4u()
t=q.gZt()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.aC(s,t.ax,t.at)/w
x=new A.cX(new Float64Array(16))
x.bR(d)
x.mU(r,r,r,1)
return x},
bBu(d,e,f){var x,w,v,u
if(e===0){x=new A.cX(new Float64Array(16))
x.bR(d)
return x}w=this.gea().mN(f)
x=new A.cX(new Float64Array(16))
x.bR(d)
v=w.a
u=w.b
x.dQ(v,u,0,1)
x.Ah(-e)
x.dQ(-v,-u,0,1)
return x},
a0r(d){var x
A:{x=!0
if(D.fjV===d){x=!1
break A}if(D.Jc===d){this.a.toString
break A}if(D.B0===d||d==null){this.a.toString
break A}x=null}return x},
aBZ(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Jc
else return D.B0},
bEc(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.f()
w=x.r
if(w!=null&&w.a!=null){x.aX(0)
x=v.y
x.sB(0,x.a)
x=v.r
if(x!=null)x.a.W(0,v.ga0O())
v.r=null}x=v.z
x===$&&A.f()
w=x.r
if(w!=null&&w.a!=null){x.aX(0)
x=v.z
x.sB(0,x.a)
x=v.w
if(x!=null)x.a.W(0,v.ga0U())
v.w=null}v.Q=v.ch=null
v.at=v.gea().a.nJ()
v.as=v.gea().mN(d.b)
v.ax=v.ay},
bEe(d){var x,w,v,u,t,s,r=this,q=r.gea().a.nJ(),p=r.x=d.c,o=r.gea().mN(p),n=r.ch
if(n===D.B0)n=r.ch=r.aBZ(d)
else if(n==null){n=r.aBZ(d)
r.ch=n}if(!r.a0r(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gea().sB(0,r.ahx(r.gea().a,n*d.d/q))
x=r.gea().mN(p)
n=r.gea()
w=r.gea().a
v=r.as
v.toString
n.sB(0,r.Ie(w,x.am(0,v)))
u=r.gea().mN(p)
p=r.as
p.toString
if(!B.dUw(p).u(0,B.dUw(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gea().sB(0,r.bBu(r.gea().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.eF4(n,o)}n=r.as
n.toString
s=o.am(0,n)
r.gea().sB(0,r.Ie(r.gea().a,s))
r.as=r.gea().mN(p)
break}r.a.toString},
bEa(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.W(0,l.ga0O())
x=l.w
if(x!=null)x.a.W(0,l.ga0U())
x=l.y
x===$&&A.f()
x.sB(0,x.a)
x=l.z
x===$&&A.f()
x.sB(0,x.a)
x=l.ch
if(!l.a0r(x)){l.Q=null
return}A:{if(D.B0===x){x=d.a.a
if(x.ge7()<50){l.Q=null
return}w=l.gea().a.AH().a
v=w[0]
w=w[1]
l.a.toString
u=A.WA(0.0000135,v,x.a,0)
l.a.toString
t=A.WA(0.0000135,w,x.b,0)
x=x.ge7()
l.a.toString
s=B.e9_(x,0.0000135,10)
x=u.gzF()
r=t.gzF()
q=y.L
p=q.i("hl<bu.T>")
o=l.y
l.r=new A.b1(o,new A.hl(new A.iJ(C.n_),new A.aZ(new A.v(v,w),new A.v(x,r),q),p),p.i("b1<bu.T>"))
o.e=A.cy(0,0,C.l.ac(s*1000),0,0)
o.af(0,l.ga0O())
l.y.ci(0)
break A}if(D.Jc===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gea().a.nJ()
l.a.toString
m=A.WA(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.e9_(w,0.0000135,0.1)
x=m.jb(0,s)
w=y.t
v=w.i("hl<bu.T>")
r=l.z
l.w=new A.b1(r,new A.hl(new A.iJ(C.n_),new A.aZ(n,x,w),v),v.i("b1<bu.T>"))
r.e=A.cy(0,0,C.l.ac(s*1000),0,0)
r.af(0,l.ga0U())
l.z.ci(0)
break A}break A}},
byi(d){var x,w,v,u,t,s,r,q=this,p=d.geI(),o=d.gbj(d)
if(y.V.b(d)){x=d.gdz(d)===C.fT
if(x)q.a.toString
if(x){q.a.toString
x=o.ag(0,d.giV())
w=d.giV()
v=A.J_(d.gdZ(d),null,w,x)
if(!q.a0r(D.B0)){q.a.toString
return}u=q.gea().mN(p)
t=q.gea().mN(p.am(0,v))
q.gea().sB(0,q.Ie(q.gea().a,t.am(0,u)))
q.a.toString
return}if(d.giV().b===0)return
x=d.giV()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.X.b(d))s=d.gi4(d)
else return
q.a.toString
if(!q.a0r(D.Jc))return
u=q.gea().mN(p)
q.gea().sB(0,q.ahx(q.gea().a,s))
r=q.gea().mN(p)
q.gea().sB(0,q.Ie(q.gea().a,r.am(0,u)))
q.a.toString},
bu7(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.f()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.W(0,r.ga0O())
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
w.sB(0,r.Ie(v,u.mN(s.ar(0,t.gB(t))).am(0,r.gea().mN(new A.v(x,q)))))},
bvJ(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.f()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.W(0,s.ga0U())
s.w=null
r=s.z
r.sB(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.ar(0,r.gB(r))
r=s.gea().a.nJ()
x=s.gea()
v=s.x
v===$&&A.f()
u=x.mN(v)
s.gea().sB(0,s.ahx(s.gea().a,w/r))
t=s.gea().mN(s.x)
s.gea().sB(0,s.Ie(s.gea().a,t.am(0,u)))},
bwY(){this.l(new B.cgA())},
a2(){var x=this,w=null
x.a7()
x.y=A.cu(w,w,w,1,w,x)
x.z=A.cu(w,w,w,1,w,x)
x.gea().af(0,x.gaDl())},
b2(d){this.be(d)
this.a.toString
return},
p(){var x=this,w=x.y
w===$&&A.f()
w.p()
w=x.z
w===$&&A.f()
w.p()
x.gea().W(0,x.gaDl())
x.a.toString
w=x.gea()
w.a1$=$.aD()
w.Y$=0
x.b5O()},
A(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gea().a
w=u.a.w
v=new B.aMj(w,u.e,C.v,!0,x,t,t)
return A.w0(C.iI,A.cL(C.ck,v,C.H,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,u.gbE9(),u.gbEb(),u.gbEd(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.v(0,-0.005)),u.f,t,t,t,t,t,u.gbyh(),t)}}
B.aMj.prototype={
A(d){var x=this,w=A.Lb(x.w,new A.h6(x.c,x.d),null,null,x.r,!0)
return A.pl(w,x.e,null)}}
B.ahz.prototype={
R(){return"_GestureType."+this.b}}
B.aoQ.prototype={
bg(){this.bU()
this.bT()
this.fU()},
p(){var x=this,w=x.bP$
if(w!=null)w.W(0,x.gfL())
x.bP$=null
x.a5()}}
var z=a.updateTypes(["C(Hb)","~()","U(AY)","AY(c,v)","~([C?])","a9<~>()","Ss(D)","OK(D,az)","v(AY)","nT(D,HP,m?)","~(yl)","~(Er)","~(t2)","~(mD)","mr(V<c,@>)","a9<L<mr>>(qD)","a9<V<c,cj<c>>>(qD)","a9<c>(c,c,c,c)","a9<~>(qD,c,c,c)"])
B.b1D.prototype={
$1(d){var x
if(y.j.b(d)){x=J.bB(d,new B.b1E(),y.N).bE(0,new B.b1F())
x=A.G(x,x.$ti.i("J.E"))}else x=B.TT(d).length===0?C.t:A.a([B.TT(d)],y.s)
return x},
$S:345}
B.b1E.prototype={
$1(d){var x,w
if(y.f.b(d)){x=J.P(d)
w=x.h(d,"texto")
x=B.TT(w==null?x.h(d,"caput"):w)}else x=B.TT(d)
return x},
$S:24}
B.b1F.prototype={
$1(d){return d.length!==0},
$S:1}
B.dKd.prototype={
$1(d){return d.length!==0},
$S:1}
B.dKe.prototype={
$1(d){var x=d.a,w=this.a,v=w.a
if(!(x===v&&d.b===w.b))x=x===w.b&&d.b===v
else x=!0
return x},
$S:z+0}
B.dKj.prototype={
$2(d,e){var x=A.b7(d,null),w=A.b7(e,null)
if(x!=null&&w!=null)return C.m.ab(x,w)
return C.b.ab(d,e)},
$S:64}
B.dKf.prototype={
$1(d){var x=this.a
return x.k(0,d.a)&&x.k(0,d.b)},
$S:z+0}
B.dKg.prototype={
$1(d){var x=this.a
return d.a===x||d.b===x},
$S:z+0}
B.dKk.prototype={
$2(d,e){var x=this.a.h(0,d)
if(x==null)x="Art. "+d
return new B.AY(d,x,e,d===this.b)},
$S:z+3}
B.dKn.prototype={
$1(d){var x=this.a
return 20+C.m.U(x-d,0,x)*80/2},
$S:210}
B.dKc.prototype={
$2(d,e){var x,w,v,u=this.a.$1(d.length)
for(x=this.b,w=this.c,v=0;v<d.length;++v)x.push(w.$2(d[v],new A.v(e,u+v*80)))},
$S:1479}
B.dKl.prototype={
$1(d){return new A.R(A.a([d.c,d.b],y.s),new B.dKm(),y.U).a3(0,"\n")},
$S:1480}
B.dKm.prototype={
$1(d){return d.length!==0},
$S:1}
B.dKh.prototype={
$1(d){return d.b===this.a},
$S:z+0}
B.dKi.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.dBx.prototype={
$1(d){return C.b.q(d)},
$S:7}
B.dBy.prototype={
$1(d){return d.length!==0},
$S:1}
B.dBz.prototype={
$0(){return""},
$S:41}
B.bXD.prototype={
$0(){return A.dp(this.a)},
$S:0}
B.d_e.prototype={
$0(){return this.a.f=A.bh(J.w(this.b.a,"grafo-banner-dismissed"))==="1"},
$S:0}
B.d_f.prototype={
$0(){var x=this.b
x.e=B.eOU(this.a.a,x.a.f,this.c)
x.d=!1},
$S:0}
B.d_g.prototype={
$0(){return this.a.f=!0},
$S:0}
B.d_b.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.d_c.prototype={
$1(d){return new B.Ss(this.a,null)},
$S:z+6}
B.d_d.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.d_a(x))},
$S:11}
B.d_a.prototype={
$0(){return this.a.r=null},
$S:0}
B.d_k.prototype={
$1(d){return d.c.a},
$S:z+2}
B.d_l.prototype={
$1(d){return d.c.b},
$S:z+2}
B.d_j.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=Math.max(j,a1.b),h=l.c,g=Math.max(h,a1.d),f=(i-j)/2,e=(g-h)/2,d=new B.d_m(f,e)
h=A.H(y.N,y.q)
for(j=l.d,x=j.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
h.m(0,u.a,d.$1(u))}w=l.a
h=A.a([A.cZ(0,A.Bt(w.gbNC(),new A.dI(A.dm(w.gPP(),new B.d_h(w,j,h),k,k),k)),k,0,0,0)],y.p)
for(j=x.length,v=0;v<x.length;x.length===j||(0,A.I)(x),++v){t=x[v]
s=t.c
r=t.d
q=r?C.o:C.x
p=new A.ap(12,12)
o=r?C.o:C.a0
n=r?2:1
m=new A.ap(12,12)
r=r?C.f:C.a4
h.push(new A.dU(s.a+f,s.b+e,k,k,k,k,new A.h_(A.aA(!1,new A.ay(m,m,m,m),!0,new A.B(S.y4,A.d(t.b,k,k,k,k,k,new A.t(!0,r,k,k,k,k,11,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.d_i(w,t),k,k,k,k,k,k,k),C.R,!1,0,q,k,k,k,new A.bg(new A.ay(p,p,p,p),new A.as(o,n,C.D,-1)),!0,C.h,C.G,k,k),k))}return new B.OK(D.b5p,new A.ac(i,g,new A.aN(C.V,k,C.Z,C.v,h,k),k),3,0.3,k)},
$S:z+7}
B.d_m.prototype={
$1(d){var x=d.c
return new A.v(x.a+this.a+34,x.b+this.b+15)},
$S:z+8}
B.d_h.prototype={
$2(d,e){var x=null,w=this.a.gPP().x
w===$&&A.f()
return A.eO(x,x,x,new B.aOA(this.b.b,this.c,w,x),C.b_)},
$S:122}
B.d_i.prototype={
$0(){return this.a.b8R(this.b)},
$S:0}
B.cai.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cah.prototype={
$0(){var x=this.a
return x.l(new B.cag(x,this.b))},
$S:0}
B.cag.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dL3.prototype={
$1(d){return d.d===this.a.b},
$S:198}
B.bd_.prototype={
$1(d){return C.b.aN(C.m.n(d),2,"0")},
$S:32}
B.bd0.prototype={
$1(d){return this.a.k(0,d.a)},
$S:198}
B.bd1.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
B.bd2.prototype={
$1(d){return d.length!==0},
$S:1}
B.bcV.prototype={
$1(d){return d.a.length!==0},
$S:1482}
B.bcX.prototype={
$1(d){return A.n(d)},
$S:24}
B.cYy.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.a
$.aJ.p1$.push(new B.cYs(h))
x=e.w
w=x>0?C.l.ac(e.r/x*100):0
v=e.f
u=v>0?C.l.ac(e.e/v*100):0
t=y.p
s=A.a([],t)
r=e.a
q=!r
if(q){p=this.b
o=A.hG(i,i,i,i,i,i,i,i,i,i,i,C.a4,i,i,i,i,i,i,i,i,i,i,i,i,Ac.t9,i)
o=A.a([A.M(A.a([D.b7q,A.dq(A.d(C.c.cG(p,new B.cYt(h))?"Desmarcar todas":"Selecionar todas",i,i,i,i,i,i,i,i,i),i,i,i,new B.cYu(h,p),i,o)],t),C.j,i,C.eo,C.e,0,i,i),C.z],t)
for(n=A.a0(p).i("R<1>"),m=n.i("J.E"),l=0;l<5;++l){k=D.aec[l]
j=A.G(new A.R(p,new B.cYv(k),n),m)
C.c.v(o,A.a([h.bs7(k.a,j),C.z],t))}o.push(C.M)
C.c.v(s,o)}if(q){p=h.d
o=p.a===0||!h.gav8()?i:new B.cYw(h,this.b)
p=p.a
n=p!==1?"s":""
s.push(G.d_(D.bwF,i,A.d("Iniciar ("+p+" selecionada"+n+")",i,i,i,i,i,i,i,i,i),o,A.bP(C.o,i,i,i,i,C.f,i,I.jV,i,i,new A.bg(A.p(8),C.A),i,i,i)))}else{h.a.toString
p=$.dNT()
s.push(G.d_(D.bpE,i,K.axa,p.gc7c(),A.bP(C.cV,i,i,i,i,C.f,i,I.jV,i,i,new A.bg(A.p(8),C.A),i,i,i)))}if(!h.gav8()&&q)C.c.v(s,A.a([C.M,D.elm],t))
if(!q||e.x>0||e.z>0||e.y>0)C.c.v(s,A.a([C.aI,A.M(A.a([h.ae1(C.d4,C.bu,e.x,"Gerados"),C.U,h.ae1(X.dp,C.o,e.y,"J\xe1 existentes"),C.U,h.ae1(C.DY,C.cu,e.z,"Erros")],t),C.j,i,C.d,C.e,0,i,i)],t))
if(r){r=A.ah(C.a0,1)
q=A.p(8)
p=A.a([A.M(A.a([O.HR,C.O,A.Z(A.d(e.b,i,1,C.y,i,i,E.hg,i,i,i),1)],t),C.j,i,C.d,C.e,0,i,i)],t)
o=e.c
if(o.length!==0){n=y.R
o=A.a([D.dTX,A.bz(i,i,i,i,i,i,i,i,i,C.pK,o)],n)
m=e.d
if(m.length!==0)C.c.v(o,A.a([D.dTc,A.bz(i,i,i,i,i,i,i,i,i,C.TI,m)],n))
C.c.v(p,A.a([C.z,A.eF(A.bz(o,i,i,i,i,i,i,i,i,i,i),i,i,i,C.by,i)],t))}p.push(C.z)
p.push(h.awr("Lei atual",""+e.e+"/"+v+" ("+u+"%)",u/100))
p.push(C.z)
p.push(h.awr("Progresso geral",""+e.r+"/"+x+" ("+w+"%)",w/100))
C.c.v(s,A.a([C.aI,A.r(i,A.x(p,C.n,i,C.d,C.e,0,C.i),C.h,i,i,new A.u(C.x,i,r,q,i,i,C.k),i,i,i,i,C.ac,i,i,i)],t))}x=e.Q.length
if(x!==0){v=A.ah(C.a0,1)
r=A.p(8)
C.c.v(s,A.a([C.aI,A.r(i,A.x(A.a([A.r(i,D.ejW,C.h,i,i,D.aJW,i,i,i,i,C.lm,i,i,1/0),new A.ac(i,256,A.ju(!0,i,h.e,new B.cYx(e),x,i,i,i,C.bc,i,i,C.B),i)],t),C.n,i,C.d,C.e,0,C.i),C.a1,i,i,new A.u(C.x,i,v,r,i,i,C.k),i,i,i,i,i,i,i,i)],t))}s.push(C.bp)
return A.bn(!0,i,s,i,i,C.ac,i,i,C.B,!1)},
$S:z+9}
B.cYs.prototype={
$1(d){var x=this.a.e,w=x.f
if(w.length!==0){w=C.c.gd3(w).Q
w.toString
x.f1(w)}},
$S:5}
B.cYu.prototype={
$0(){var x=this.a
return x.l(new B.cYr(x,this.b))},
$S:0}
B.cYr.prototype={
$0(){var x=this.b,w=new A.aa(x,new B.cYq(),A.a0(x).i("aa<1,c>")).dc(0)
x=this.a.d
if(w.cG(0,x.gdM(x)))x.a6(0)
else{x.a6(0)
x.v(0,w)}},
$S:0}
B.cYq.prototype={
$1(d){return d.a},
$S:357}
B.cYt.prototype={
$1(d){return this.a.d.k(0,d.a)},
$S:198}
B.cYv.prototype={
$1(d){return d.d===this.a.b},
$S:198}
B.cYw.prototype={
$0(){var x,w=this.a
w.a.toString
x=$.dNT()
return x.zO(this.b,A.cl(w.d,y.N))},
$S:0}
B.cYx.prototype={
$2(d,e){var x,w=null,v=this.a.Q[e]
switch(v.c){case"success":x=C.bu
break
case"error":x=C.cu
break
case"skip":x=C.a2
break
default:x=C.a4
break}return new A.B(Ad.Dg,A.eF(A.bz(A.a([A.bz(w,w,w,w,w,w,w,w,w,C.bM,"["+v.a+"] "),A.bz(w,w,w,w,w,w,w,w,w,w,v.b)],y.R),w,w,w,w,w,w,w,w,w,w),w,w,w,A.af(w,w,x,w,w,w,w,w,"monospace",w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w),w)},
$S:94}
B.cYn.prototype={
$1(d){return d.a},
$S:357}
B.cYo.prototype={
$0(){var x=this.a
return x.l(new B.cYm(x,this.b,this.c))},
$S:0}
B.cYm.prototype={
$0(){var x=this.c,w=this.a.d
if(this.b)w.kN(x)
else w.v(0,x)},
$S:0}
B.cYp.prototype={
$0(){var x=this.a
return x.l(new B.cYl(x,this.b,this.c))},
$S:0}
B.cYl.prototype={
$0(){var x=this.a.d,w=this.b,v=this.c
if(x.k(0,w[v].a))x.H(0,w[v].a)
else x.E(0,w[v].a)},
$S:0}
B.cgA.prototype={
$0(){},
$S:0};(function aliases(){var x=B.apr.prototype
x.b6w=x.p
x=B.aoQ.prototype
x.b5O=x.p})();(function installTearOffs(){var x=a._static_1,w=a.installStaticTearOff,v=a.installInstanceTearOff,u=a._instance_0u,t=a._instance_1u
x(B,"dVE","elj",14)
x(B,"eNb","bcU",15)
x(B,"eNc","bcW",16)
w(B,"eNd",4,null,["$4"],["bcY"],17,0)
w(B,"eNe",4,null,["$4"],["bcZ"],18,0)
var s
v(s=B.amg.prototype,"gbNC",0,0,null,["$1","$0"],["aKi","aKh"],4,0,0)
u(s,"gbpi","Ps",5)
u(B.ave.prototype,"gc7c","hP",1)
t(s=B.ai_.prototype,"gbEb","bEc",10)
t(s,"gbEd","bEe",11)
t(s,"gbE9","bEa",12)
t(s,"gbyh","byi",13)
u(s,"ga0O","bu7",1)
u(s,"ga0U","bvJ",1)
u(s,"gaDl","bwY",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.Q,[B.mr,B.qD,B.AY,B.Hb,B.hq,B.a66,B.auo,B.bi0,B.a91,B.HP,B.ave])
w(A.c0,[B.b1D,B.b1E,B.b1F,B.dKd,B.dKe,B.dKf,B.dKg,B.dKn,B.dKl,B.dKm,B.dKh,B.dKi,B.dBx,B.dBy,B.d_c,B.d_k,B.d_l,B.d_m,B.dL3,B.bd_,B.bd0,B.bd1,B.bd2,B.bcV,B.bcX,B.cYy,B.cYs,B.cYq,B.cYt,B.cYv,B.cYn])
w(A.cK,[B.dKj,B.dKk,B.dKc,B.d_j,B.d_h,B.cYx])
w(A.ck,[B.dBz,B.bXD,B.d_e,B.d_f,B.d_g,B.d_b,B.d_d,B.d_a,B.d_i,B.cai,B.cah,B.cag,B.cYu,B.cYr,B.cYw,B.cYo,B.cYm,B.cYp,B.cYl,B.cgA])
w(A.a_,[B.afh,B.anL,B.aMj])
w(A.X,[B.Kq,B.Ss,B.Km,B.OK])
w(A.a7,[B.apr,B.aL6,B.aU8,B.aoQ])
v(B.amg,B.apr)
v(B.aOA,A.kq)
v(B.ai_,B.aoQ)
v(B.ahz,A.fk)
x(B.apr,A.er)
x(B.aoQ,A.iq)})()
A.bE(b.typeUniverse,JSON.parse('{"Ss":{"X":[],"m":[]},"afh":{"a_":[],"m":[]},"Kq":{"X":[],"m":[]},"amg":{"a7":["Kq"]},"aOA":{"b6":[]},"aL6":{"a7":["Ss"]},"anL":{"a_":[],"m":[]},"Km":{"X":[],"m":[]},"aU8":{"a7":["Km"]},"OK":{"X":[],"m":[]},"ai_":{"a7":["OK"]},"aMj":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{J:x("mr"),A:x("auo"),S:x("q<Hb>"),d:x("q<mr>"),T:x("q<a66>"),R:x("q<fM>"),a:x("q<qD>"),n:x("q<AY>"),v:x("q<fj>"),s:x("q<c>"),o:x("q<bl>"),p:x("q<m>"),z:x("c8<a7<X>>"),C:x("L<mr>"),j:x("L<@>"),K:x("a91"),P:x("V<c,@>"),f:x("V<@,@>"),g:x("V<c,cj<c>>"),e:x("aa<c,c>"),w:x("d5"),q:x("v"),X:x("Ba"),V:x("uz"),F:x("qV"),x:x("av"),Q:x("cj<c>"),N:x("c"),L:x("aZ<v>"),t:x("aZ<U>"),m:x("f5<HP>"),O:x("R<Hb>"),U:x("R<c>"),B:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aTW=new A.F(0.30196078431372547,0.1411764705882353,0.1411764705882353,0.1411764705882353,C.p)
D.aJW=new A.u(D.aTW,null,Z.K4,null,null,null,C.k)
D.aTy=new A.F(0.5019607843137255,0.2,0.2,0.2,C.p)
D.b14=new A.hV(1,null,null,null,D.aTy,null)
D.b4J=new A.O(20,0,20,24)
D.b4S=new A.O(20,12,20,0)
D.b5p=new A.O(240,240,240,240)
D.abJ=x([],A.K("q<a91>"))
D.b6M=new B.HP(!1,"","","",0,0,0,0,0,0,0,D.abJ)
D.eb1=new A.E("Selecione as leis",null,E.hg,null,null,null,C.y,null,1,null,null)
D.b7q=new A.aO(1,C.P,D.eb1,null)
D.bpE=new A.a4(R.a1X,16,null,null,null,null)
D.brK=new A.a4(N.ia,20,C.o,null,null,null)
D.bmT=new A.ag(58240,"MaterialIcons",!1)
D.btb=new A.a4(D.bmT,40,Aa.YK,null,null,null)
D.bwF=new A.a4(C.dO,16,null,null,null,null)
D.c5R=x(["explicacao","exemplo","termos","sugerir_perguntas"],y.s)
D.aZl=new B.hq("1","2","A lei anterior do art. 1\xba encontra no art. 2\xba a regra da lei penal no tempo e da lei posterior mais ben\xe9fica.")
D.aZb=new B.hq("1","3","A lei excepcional ou tempor\xe1ria \xe9 a exce\xe7\xe3o que continua valendo para o fato praticado durante a vig\xeancia dela.")
D.aYY=new B.hq("1","12","A legalidade do art. 1\xba tamb\xe9m vale para a lei especial, que recebe as regras gerais do C\xf3digo.")
D.aZc=new B.hq("1","14","S\xf3 h\xe1 crime consumado ou tentado quando os elementos da defini\xe7\xe3o legal anterior se re\xfanem.")
D.aZ4=new B.hq("2","3","Os dois tratam da lei no tempo: o art. 2\xba beneficia com a lei nova melhor e o art. 3\xba preserva a lei tempor\xe1ria.")
D.aZ6=new B.hq("2","4","Para saber qual lei vale no tempo, o art. 4\xba fixa o momento do crime na a\xe7\xe3o ou omiss\xe3o.")
D.aZ7=new B.hq("3","4","O fato precisa ter sido praticado durante a vig\xeancia da lei tempor\xe1ria, e o art. 4\xba diz quando o crime se considera praticado.")
D.aZs=new B.hq("4","6","Tempo e lugar do crime andam juntos: o art. 4\xba fixa o quando e o art. 6\xba fixa o onde.")
D.aZg=new B.hq("4","13","O resultado pode vir depois da a\xe7\xe3o, e o art. 13 decide se esse resultado \xe9 imput\xe1vel a quem agiu.")
D.aZ2=new B.hq("4","14","O momento da a\xe7\xe3o importa para separar execu\xe7\xe3o, tentativa e consuma\xe7\xe3o.")
D.aZd=new B.hq("5","6","A territorialidade do art. 5\xba depende do lugar do crime definido no art. 6\xba.")
D.aZk=new B.hq("5","7","O art. 5\xba \xe9 a regra do territ\xf3rio e o art. 7\xba lista quando a lei brasileira alcan\xe7a crime no estrangeiro.")
D.aZn=new B.hq("5","8","Quando a lei brasileira alcan\xe7a fato com pena j\xe1 cumprida fora, o art. 8\xba manda atenuar ou computar.")
D.aZh=new B.hq("5","9","A senten\xe7a estrangeira pode produzir efeitos no Brasil quando a lei brasileira tamb\xe9m alcan\xe7a o caso.")
D.aZ1=new B.hq("6","7","Se o lugar do crime \xe9 o estrangeiro, quem decide o alcance da lei brasileira \xe9 o art. 7\xba.")
D.aZ5=new B.hq("7","8","Crime no estrangeiro alcan\xe7ado pelo art. 7\xba pode j\xe1 ter pena cumprida l\xe1 fora, tratada no art. 8\xba.")
D.aZ9=new B.hq("7","9","Extraterritorialidade e senten\xe7a estrangeira tratam do mesmo fato julgado ou pun\xedvel fora do Brasil.")
D.aZf=new B.hq("8","9","Pena cumprida e senten\xe7a estrangeira s\xe3o os dois efeitos do julgamento fora do Brasil dentro do pa\xeds.")
D.aZe=new B.hq("10","11","Prazo e fra\xe7\xe3o de pena s\xe3o contas do tempo: o art. 10 conta o prazo e o art. 11 despreza a fra\xe7\xe3o.")
D.aZt=new B.hq("10","16","O arrependimento posterior tem prazo at\xe9 o recebimento da den\xfancia ou da queixa, contado pela regra do art. 10.")
D.aZu=new B.hq("11","14","A redu\xe7\xe3o da tentativa gera fra\xe7\xe3o de pena, e o art. 11 diz quais fra\xe7\xf5es n\xe3o entram na conta.")
D.aZa=new B.hq("11","16","A redu\xe7\xe3o do arrependimento posterior tamb\xe9m passa pela regra das fra\xe7\xf5es n\xe3o comput\xe1veis.")
D.aZ8=new B.hq("12","18","As regras gerais do C\xf3digo, como dolo e culpa do art. 18, valem para a lei especial sem disposi\xe7\xe3o diversa.")
D.aZv=new B.hq("13","14","Sem rela\xe7\xe3o de causalidade com o resultado, n\xe3o se fecha o crime consumado do art. 14.")
D.aZr=new B.hq("13","15","Impedir o resultado no arrependimento eficaz corta a imputa\xe7\xe3o que o art. 13 ligaria ao agente.")
D.aZm=new B.hq("13","18","Causa do resultado e dolo ou culpa decidem juntos se o resultado \xe9 imput\xe1vel.")
D.aZo=new B.hq("13","19","Resultado que agrava a pena s\xf3 \xe9 imputado a quem o causou ao menos culposamente.")
D.aZ0=new B.hq("14","15","Desistir na execu\xe7\xe3o ou impedir o resultado separa a tentativa pun\xedvel dos atos j\xe1 praticados.")
D.aZw=new B.hq("14","17","A tentativa do art. 14 n\xe3o se pune quando o crime imposs\xedvel do art. 17 aparece.")
D.aZq=new B.hq("14","18","Consuma\xe7\xe3o e tentativa dependem do dolo ou da culpa com que o agente atuou.")
D.aZ_=new B.hq("15","16","Desist\xeancia e arrependimento eficaz v\xeam antes do resultado, arrependimento posterior vem depois dele.")
D.aYZ=new B.hq("16","20","Reparar o dano reduz a pena, mas erro sobre elemento do tipo pode excluir o dolo antes disso.")
D.aZj=new B.hq("17","20","Meio ineficaz, objeto impr\xf3prio e erro sobre elemento do tipo s\xe3o caminhos diferentes para n\xe3o punir como crime consumado.")
D.aZi=new B.hq("18","19","O resultado agravante exige ao menos culpa, ligando dolo e culpa do art. 18 \xe0 agrava\xe7\xe3o do art. 19.")
D.aZ3=new B.hq("18","20","Erro sobre elemento do tipo exclui o dolo e pode deixar s\xf3 a culpa, se prevista em lei.")
D.aZp=new B.hq("19","20","Agrava\xe7\xe3o pelo resultado e erro sobre o tipo decidem at\xe9 onde a culpa do agente alcan\xe7a.")
D.ciT=x([D.aZl,D.aZb,D.aYY,D.aZc,D.aZ4,D.aZ6,D.aZ7,D.aZs,D.aZg,D.aZ2,D.aZd,D.aZk,D.aZn,D.aZh,D.aZ1,D.aZ5,D.aZ9,D.aZf,D.aZe,D.aZt,D.aZu,D.aZa,D.aZ8,D.aZv,D.aZr,D.aZm,D.aZo,D.aZ0,D.aZw,D.aZq,D.aZ_,D.aYZ,D.aZj,D.aZi,D.aZ3,D.aZp],A.K("q<hq>"))
D.dT6=new A.bl("Este mapa mostra como os artigos desta lei ",null,null,C.a3,null,null,null,null,null,null,null)
D.dSZ=new A.bl("se citam entre si",null,null,C.a3,null,null,null,null,null,null,C.bi)
D.dU3=new A.bl(". Cada ponto \xe9 um artigo e as setas mostram refer\xeancias cruzadas. Toque em qualquer artigo para ver os detalhes da conex\xe3o.",null,null,C.a3,null,null,null,null,null,null,null)
D.cmu=x([D.dT6,D.dSZ,D.dU3],y.R)
D.fnC=new B.anL("Este artigo n\xe3o cita outros dispositivos.",null)
D.cqR=x([D.fnC],y.p)
D.PY=x([],y.d)
D.fnD=new B.anL("Nenhum artigo cita este dispositivo.",null)
D.cwI=x([D.fnD],y.p)
D.dza=new A.Y("Constitui\xe7\xe3o","constituicao")
D.dv7=new A.Y("C\xf3digos","codigo")
D.duZ=new A.Y("Estatutos","estatuto")
D.dA0=new A.Y("Leis Especiais","lei-especial")
D.dvg=new A.Y("Previdenci\xe1rio","previdenciario")
D.aec=x([D.dza,D.dv7,D.duZ,D.dA0,D.dvg],A.K("q<+(c,c)>"))
D.d98={"1":0,"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"8":7,"9":8,"10":9,"11":10,"12":11,"13":12,"14":13,"15":14,"16":15,"17":16,"18":17,"19":18,"20":19}
D.Gt=new A.a2(D.d98,["Anterioridade da Lei","Lei penal no tempo","Lei excepcional ou tempor\xe1ria","Tempo do crime","Territorialidade","Lugar do crime","Extraterritorialidade","Pena cumprida no estrangeiro","Efic\xe1cia de senten\xe7a estrangeira","Contagem de prazo","Fra\xe7\xf5es n\xe3o comput\xe1veis da pena","Legisla\xe7\xe3o especial","Rela\xe7\xe3o de causalidade","Crime consumado e tentado","Desist\xeancia volunt\xe1ria e arrependimento eficaz","Arrependimento posterior","Crime imposs\xedvel","Crime doloso e culposo","Agrava\xe7\xe3o pelo resultado","Erro sobre elementos do tipo"],A.K("a2<c,c>"))
D.dOH=new A.ac(24,24,K.a3e,null)
D.dOO=new A.ac(32,32,A_.OK,null)
D.dT0=new A.bl(" \xe0 direita. Toque em um artigo ligado para ver o motivo da conex\xe3o.",null,null,C.a3,null,null,null,null,null,null,null)
D.dTa=new A.bl(" faz refer\xeancia direta ao ",null,null,C.a3,null,null,null,null,null,null,null)
D.dTc=new A.bl(", ",null,null,C.a3,null,null,null,null,null,null,null)
D.dTr=new A.bl(" \xe0 esquerda e ",null,null,C.a3,null,null,null,null,null,null,null)
D.dTy=new A.bl("quem cita ele",null,null,C.a3,null,null,null,null,null,null,C.bi)
D.auW=new A.bl("O ",null,null,C.a3,null,null,null,null,null,null,null)
D.dTE=new A.bl("quem ele cita",null,null,C.a3,null,null,null,null,null,null,C.bi)
D.dTN=new A.bl(" menciona o ",null,null,C.a3,null,null,null,null,null,null,null)
D.dTX=new A.bl("Artigo: ",null,null,C.a3,null,null,null,null,null,null,null)
D.dVo=new A.t(!0,C.o,null,null,null,null,16,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aWZ=new A.F(0.7019607843137254,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dW_=new A.t(!0,D.aWZ,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Zi=new A.F(0.6,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dWP=new A.t(!0,D.Zi,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXD=new A.t(!0,C.a2,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aSP=new A.F(0.6,0.9921568627450981,0.8784313725490196,0.2784313725490196,C.p)
D.dY_=new A.t(!0,C.a4,D.aSP,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Z1=new A.F(0.8,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dZ0=new A.t(!0,D.Z1,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1l=new A.t(!0,D.Zi,null,null,null,null,12,null,C.bx,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWf=new A.t(!0,D.Z1,null,null,null,null,14,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e82=new A.E("Nenhuma conex\xe3o encontrada",null,D.dWf,null,null,null,null,null,null,null,null)
D.eac=new A.E("Trecho da men\xe7\xe3o:",null,W.pM,null,null,null,null,null,null,null,null)
D.egg=new A.E("\ud83d\udca1 O que isso significa?",null,A6.Il,null,null,null,null,null,null,null,null)
D.ejW=new A.E("Log de atividade",null,Q.awV,null,null,null,null,null,null,null,null)
D.elm=new A.E("Gera\xe7\xe3o restrita a conta administrativa, igual ao acesso pelas Fun\xe7\xf5es do admin em Estudos Jur\xeddicos.",null,C.by,null,null,null,null,null,null,null,null)
D.fh0=new B.afh("Gerar Explica\xe7\xf5es (IA)","IA gera explica\xe7\xf5es artigo por artigo",null,null)
D.B0=new B.ahz(0,"pan")
D.Jc=new B.ahz(1,"scale")
D.fjV=new B.ahz(2,"rotate")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"f0Z","eji",()=>A.S("art(?:igo)?\\.?\\s*(\\d+[\\.\\d]*(?:-[A-Z])?(?:\xba|\xb0)?)",!1,!1,!1,!1))
x($,"eVj","dNT",()=>{var w=A.FQ(D.b6M)
return new B.ave(B.eNb(),B.eNc(),B.eNd(),B.eNe(),w)})})()};
(a=>{a["0Kg5NwDMXxWWjlSY8dATIZlSz00="]=a.current})($__dart_deferred_initializers__);