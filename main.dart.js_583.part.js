((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,L,M,N,O,P,Q,R,S,G,F,T,U,H,V,W,X,Y,Z,I,A_,A0,A1,K,B={
TT(d){var x=d==null?null:C.b.q(J.a3(d))
return x==null?"":x},
elh(d,e,f,g,h){return new B.mr(f,d,h,g,e)},
elj(d){return B.eli(d)},
eli(d){var x,w,v=new B.b1z(),u=J.P(d),t=u.h(d,"numero")
if(t==null)t=u.h(d,"artigo")
t=B.TT(t==null?u.h(d,"numero_artigo"):t)
x=B.TT(u.h(d,"caput"))
w=u.h(d,"texto")
return new B.mr(t,x,B.TT(w==null?u.h(d,"conteudo"):w),v.$1(u.h(d,"paragrafos")),v.$1(u.h(d,"incisos")))},
eqN(d,e,f,g,h,i){return new B.qD(e,f,g,i,h,d)},
ecZ(d){var x=C.b.cI(d,A.T("^art\\.?\\s*",!1,!1,!1,!1),""),w=A.T("[\xba\xb0]",!0,!1,!1,!1)
return C.b.q(A.a6(x,w,""))},
eM0(d){var x,w,v,u,t,s,r=A.a([],y.s)
for(x=$.eji().iu(0,d),x=new A.o4(x.a,x.b,x.c),w=y.F;x.t();){v=x.d
u=(v==null?w.a(v):v).b[1]
u.toString
t=A.T("[\xba\xb0]",!0,!1,!1,!1)
u=A.a6(u,t,"")
t=A.T("\\.+$$",!0,!1,!1,!1)
s=A.a6(u,t,"")
if(!C.c.k(r,s))r.push(s)}return r},
eey(d,e){var x,w,v,u,t,s=A.T("art(?:igo)?\\.?\\s*"+A.GN(e)+"[\xba\xb0]?",!1,!1,!1,!1).br(d)
if(s==null)return""
x=Math.max(0,s.b.index-60)
w=d.length
v=Math.min(w,s.gcN(0)+60)
u=C.b.Z(d,x,v)
t=x>0?"\u2026":""
w=v<w?"\u2026":""
return t+u+w},
eOT(b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=null,b5="^art\\.?\\s*",b6=y.N,b7=A.H(b6,y.J),b8=A.H(b6,b6)
if(c1)for(x=D.Gs.gbV(D.Gs),x=x.gS(x);x.t();){w=x.gC(x)
v=w.a
u=A.eW(v,b4,b4)<=9?"\xba":""
w=w.b
b7.m(0,v,new B.mr("Art. "+v+u,w,w,C.t,C.t))
b8.m(0,v,b7.h(0,v).a)}for(x=J.aj(b9);x.t();){w=x.gC(x)
v=w.a
u=A.T(b5,!1,!1,!1,!1)
u=A.h3(v,u,"",0)
t=A.T("[\xba\xb0]",!0,!1,!1,!1)
s=C.b.q(A.a6(u,t,""))
if(s.length!==0){u=A.T("^\\d",!0,!1,!1,!1)
u=!u.b.test(s)}else u=!0
if(u)continue
r=b7.h(0,s)
if(r==null||w.c.length>r.c.length)b7.m(0,s,w)
b8.m(0,s,C.b.O(v,"Art")?v:"Art. "+s)}q=c0==null?b4:B.ecZ(c0)
p=A.a([],y.S)
o=A.au(b6)
for(x=new A.fa(b7,b7.r,b7.e),w=y.s,v=y.U;x.t();){u=x.d
t=u.a
n=A.T(b5,!1,!1,!1,!1)
t=A.h3(t,n,"",0)
n=A.T("[\xba\xb0]",!0,!1,!1,!1)
m=C.b.q(A.a6(t,n,""))
for(u=B.eM0(new A.R(A.a([u.c,u.b],w),new B.dKe(),v).a3(0,"\n")),t=u.length,l=0;l<u.length;u.length===t||(0,A.I)(u),++l){k=u[l]
if(k!==m&&b7.V(0,k)){p.push(new B.Ha(m,k,""))
o.v(0,A.a([m,k],w))}}}if(c1)for(l=0;l<36;++l){j=D.ciU[l]
if(!C.c.aO(p,new B.dKf(j)))p.push(new B.Ha(j.a,j.b,j.c))
o.v(0,A.a([j.a,j.b],w))}i=A.au(b6)
x=q==null
v=!x
if(v){i.E(0,q)
for(u=p.length,l=0;l<p.length;p.length===u||(0,A.I)(p),++l){h=p[l]
t=h.a
if(t===q)i.E(0,h.b)
if(h.b===q)i.E(0,t)}}else if(c1)i.v(0,D.Gs.gbW(D.Gs))
else i.v(0,o)
g=new B.dKk()
u=i.$ti.i("R<1>")
f=A.G(new A.R(i,b7.gjm(b7),u),u.i("J.E"))
C.c.b9(f,g)
u=y.O
t=u.i("J.E")
if(x)e=A.G(new A.R(p,new B.dKg(i),u),t)
else e=A.G(new A.R(p,new B.dKh(q),u),t)
d=new B.dKl(b8,q)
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
w=new B.dKd(new B.dKo(Math.max(a2.length,Math.max(x.length,a3.length))),a0,d)
w.$2(a2,12)
w.$2(x,142)
w.$2(a3,272)}else{a4=Math.max(1,Math.min(3,C.l.fA(Math.sqrt(f.length))))
for(a5=0;a5<f.length;++a5)a0.push(d.$2(f[a5],new A.v(C.m.a4(a5,a4)*160+20,C.m.jX(a5,a4)*80+20)))}a6=new B.dKm()
a7=A.H(b6,y.A)
for(b6=f.length,x=y.T,l=0;l<f.length;f.length===b6||(0,A.I)(f),++l){a8=f[l]
w=b7.h(0,a8)
w.toString
v=b8.h(0,a8)
if(v==null)v="Art. "+a8
u=A.a([],x)
for(t=C.c.gS(e),n=new A.j8(t,new B.dKi(a8));n.t();){a9=t.gC(0)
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
for(n=C.c.gS(e),a9=new A.j8(n,new B.dKj(a8));a9.t();){b0=n.gC(0)
b1=b0.b
b2=b8.h(0,b1)
if(b2==null)b2="Art. "+b1
b3=b7.h(0,b1)
if((b3==null?b4:b3.b.length!==0)===!0)b3=b7.h(0,b1).b
else{b3=b7.h(0,b1)
b3=b3==null?b4:b3.c
b3=B.e9U(b3==null?"":b3)}b0=b0.c
t.push(new B.a66(b1,b2,b3,b0.length!==0?b0:B.eey(a6.$1(w),b1)))}a7.m(0,a8,new B.aum(a8,v,u,t))}return new B.bhX(a0,e,a7)},
e9U(d){return new A.aa(A.a(d.split("\n"),y.s),new B.dBw(),y.e).eB(0,new B.dBx(),new B.dBy())},
aZs(d){return B.eK5(d)},
eK5(d){var x=0,w=A.l(y.C),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aZs=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(d.length===0){v=D.PT
x=1
break}m=$.b_().b
m===$&&A.f()
s=m
u=4
r=A.a([],y.d)
q=0,m=y.P
case 7:if(!(q<2000)){x=9
break}x=10
return A.b(s.a0(d).aD(0,"numero,caput,texto,paragrafos,incisos").jw(q,q+999).aF(0,C.f_),$async$aZs)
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
return A.b(s.a0(d).aD(0,"*").bB(500).aF(0,C.f_),$async$aZs)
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
return A.k($async$aZs,w)},
ewv(d,e,f,g,h){return new B.Kq(f,h,g,d,e,null)},
ed4(d){var x,w,v=A.a([],y.a)
for(x=A.a0(d).i("R<1>"),w=0;w<5;++w)C.c.v(v,new A.R(d,new B.dL4(D.aee[w]),x))
return v},
ep_(d){var x,w
if(d instanceof A.vM){x=d.b
if(y.f.b(x)&&J.w(x,"error")!=null)return A.n(J.w(x,"error"))
w=d.c
return w==null?"Erro "+d.a:w}if(d instanceof A.Eb)return d.a
return C.b.cI(A.n(d),"Bad state: ","")},
bcQ(d){return B.eoW(d)},
eoW(d){var x=0,w=A.l(y.C),v,u,t,s,r,q,p,o
var $async$bcQ=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:p=$.b_().b
p===$&&A.f()
u=A.a([],y.d)
t=d.e,s=y.P,r=0
case 3:if(!(r<2000)){x=5
break}o=J
x=6
return A.b(p.a0(t).aD(0,"numero,caput,texto,incisos,paragrafos").jw(r,r+999).aF(0,C.f_),$async$bcQ)
case 6:q=o.dw(f,s)
C.c.v(u,new A.aa(q,B.dVE(),A.N(q).i("aa<b0.E,mr>")).bE(0,new B.bcR()))
if(q.gD(q)<1000){x=5
break}case 4:r+=1000
x=3
break
case 5:v=u
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcQ,w)},
bcS(d){return B.eoX(d)},
eoX(d){var x=0,w=A.l(y.g),v,u,t,s,r,q,p,o,n,m,l,k
var $async$bcS=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:n=$.b_().b
n===$&&A.f()
u=y.N
t=y.B
s=A.H(u,y.Q)
m=r=y.j
l=J
k=r
x=3
return A.b(n.h1("contar_cache_por_lei",A.a5(["p_tabela",d.e],u,t),t).aF(0,C.f_),$async$bcS)
case 3:m,t=l.dw(k.a(f),y.P),n=A.N(t),t=new A.bi(t,t.gD(t),n.i("bi<b0.E>")),n=n.i("b0.E")
case 4:if(!t.t()){x=5
break}q=t.d
if(q==null)q=n.a(q)
p=J.P(q)
o=p.h(q,"modos_cached")
q=p.h(q,"artigo_numero")
q=q==null?null:C.b.q(J.a3(q))
if(q==null)q=""
s.m(0,q,r.b(o)?J.bB(o,new B.bcT(),u).dc(0):A.au(u))
x=4
break
case 5:v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcS,w)},
bcU(d,e,f,g){return B.eoY(d,e,f,g)},
eoY(d,e,f,g){var x=0,w=A.l(y.N),v,u,t,s,r,q
var $async$bcU=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:q=$.b_().b
q===$&&A.f()
u=q.gaM().e.a
if(u==null)throw A.y(A.aS("Entre na sua conta para gerar explica\xe7\xf5es."))
q=q.ax
q===$&&A.f()
t=y.N
s=A.a5(["Authorization","Bearer "+u.c],t,t)
x=3
return A.b(q.kc("assistente-juridica",A.a5(["mode",d,"artigoTexto",e,"artigoNumero",f,"leiNome",g],t,t),s).aF(0,P.CY),$async$bcU)
case 3:r=i.a
if(y.f.b(r)){q=J.P(r)
if(q.h(r,"error")!=null)throw A.y(A.aS(A.n(q.h(r,"error"))))
v=B.TT(q.h(r,"reply"))
x=1
break}v=""
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bcU,w)},
bcV(d,e,f,g){return B.eoZ(d,e,f,g)},
eoZ(d,e,f,g){var x=0,w=A.l(y.H),v,u
var $async$bcV=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:u=$.b_().b
u===$&&A.f()
v=y.N
x=2
return A.b(u.a0("artigo_ai_cache").eu(0,A.a5(["tabela_codigo",d.e,"numero_artigo",e,"tipo",f,"conteudo",g],v,v)).aF(0,C.f_),$async$bcV)
case 2:return A.j(null,w)}})
return A.k($async$bcV,w)},
ewo(d){return new B.Km(d,null)},
mr:function mr(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b1z:function b1z(){},
b1A:function b1A(){},
b1B:function b1B(){},
qD:function qD(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
AX:function AX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ha:function Ha(d,e,f){this.a=d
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
aum:function aum(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bhX:function bhX(d,e,f){this.a=d
this.b=e
this.c=f},
dKe:function dKe(){},
dKf:function dKf(d){this.a=d},
dKk:function dKk(){},
dKg:function dKg(d){this.a=d},
dKh:function dKh(d){this.a=d},
dKl:function dKl(d,e){this.a=d
this.b=e},
dKo:function dKo(d){this.a=d},
dKd:function dKd(d,e,f){this.a=d
this.b=e
this.c=f},
dKm:function dKm(){},
dKn:function dKn(){},
dKi:function dKi(d){this.a=d},
dKj:function dKj(d){this.a=d},
dBw:function dBw(){},
dBx:function dBx(){},
dBy:function dBy(){},
afh:function afh(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bXz:function bXz(d){this.a=d},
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
_.ck$=d
_.au$=e
_.c=_.a=null},
d_b:function d_b(d,e){this.a=d
this.b=e},
d_c:function d_c(d,e,f){this.a=d
this.b=e
this.c=f},
d_d:function d_d(d){this.a=d},
d_8:function d_8(d,e){this.a=d
this.b=e},
d_9:function d_9(d){this.a=d},
d_a:function d_a(d){this.a=d},
d_7:function d_7(d){this.a=d},
d_h:function d_h(){},
d_i:function d_i(){},
d_g:function d_g(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_j:function d_j(d,e){this.a=d
this.b=e},
d_e:function d_e(d,e,f){this.a=d
this.b=e
this.c=f},
d_f:function d_f(d,e){this.a=d
this.b=e},
aOy:function aOy(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.a=g},
Ss:function Ss(d,e){this.c=d
this.a=e},
aL4:function aL4(){this.d="citado-por"
this.c=this.a=null},
caf:function caf(d){this.a=d},
cae:function cae(d,e){this.a=d
this.b=e},
cad:function cad(d,e){this.a=d
this.b=e},
anL:function anL(d,e){this.c=d
this.a=e},
dL4:function dL4(d){this.a=d},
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
avc:function avc(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=!1},
bcW:function bcW(){},
bcX:function bcX(d){this.a=d},
bcY:function bcY(d){this.a=d},
bcZ:function bcZ(){},
bcR:function bcR(){},
bcT:function bcT(){},
Km:function Km(d,e){this.c=d
this.a=e},
aU6:function aU6(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=null},
cYv:function cYv(d,e){this.a=d
this.b=e},
cYp:function cYp(d){this.a=d},
cYr:function cYr(d,e){this.a=d
this.b=e},
cYo:function cYo(d,e){this.a=d
this.b=e},
cYn:function cYn(){},
cYq:function cYq(d){this.a=d},
cYs:function cYs(d){this.a=d},
cYt:function cYt(d,e){this.a=d
this.b=e},
cYu:function cYu(d){this.a=d},
cYk:function cYk(){},
cYl:function cYl(d,e,f){this.a=d
this.b=e
this.c=f},
cYj:function cYj(d,e,f){this.a=d
this.b=e
this.c=f},
cYm:function cYm(d,e,f){this.a=d
this.b=e
this.c=f},
cYi:function cYi(d,e,f){this.a=d
this.b=e
this.c=f},
apr:function apr(){},
bk0(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.am(0,e)
w=f.am(0,e)
return e.ag(0,w.oH(A.aC(x.tN(w)/t,0,1)))},
eqr(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.am(0,q),o=e.b,n=o.am(0,q),m=e.d,l=m.am(0,q),k=p.tN(n),j=n.tN(n),i=p.tN(l),h=l.tN(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bk0(d,q,o),B.bk0(d,o,x),B.bk0(d,x,m),B.bk0(d,m,q)]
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
v=new A.dF(new Float64Array(3))
v.ef(x,w,0)
v=r.kQ(v)
u=e.c
t=new A.dF(new Float64Array(3))
t.ef(u,w,0)
t=r.kQ(t)
w=e.d
s=new A.dF(new Float64Array(3))
s.ef(u,w,0)
s=r.kQ(s)
u=new A.dF(new Float64Array(3))
u.ef(x,w,0)
u=r.kQ(u)
x=new A.dF(new Float64Array(3))
x.bR(v)
w=new A.dF(new Float64Array(3))
w.bR(t)
v=new A.dF(new Float64Array(3))
v.bR(s)
t=new A.dF(new Float64Array(3))
t.bR(u)
return new F.PP(x,w,v,t)},
e8O(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.N,w=0;w<4;++w){v=r[w]
u=B.eqr(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.v(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.v(x.a,t)}return B.dUx(x)},
dUx(d){return new A.v(A.dH_(C.l.aS(d.a,9)),A.dH_(C.l.aS(d.b,9)))},
eF4(d,e){if(d.u(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.E:C.B},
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
cgx:function cgx(){},
aMh:function aMh(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
ahz:function ahz(d,e){this.a=d
this.b=e},
aoQ:function aoQ(){}},D,A2,A3,A4,E,A5,A6,A7,A8,A9,Aa,Ab,Ac,Ad,Ae
J=c[1]
A=c[0]
C=c[2]
L=c[702]
M=c[577]
N=c[289]
O=c[473]
P=c[573]
Q=c[707]
R=c[706]
S=c[703]
G=c[245]
F=c[101]
T=c[701]
U=c[322]
H=c[100]
V=c[698]
W=c[489]
X=c[475]
Y=c[705]
Z=c[534]
I=c[537]
A_=c[542]
A0=c[319]
A1=c[532]
K=c[545]
B=a.updateHolder(c[6],B)
D=c[695]
A2=c[312]
A3=c[700]
A4=c[699]
E=c[258]
A5=c[649]
A6=c[261]
A7=c[264]
A8=c[696]
A9=c[670]
Aa=c[416]
Ab=c[383]
Ac=c[323]
Ad=c[704]
Ae=c[697]
B.mr.prototype={}
B.qD.prototype={}
B.AX.prototype={}
B.Ha.prototype={}
B.hq.prototype={}
B.a66.prototype={}
B.aum.prototype={}
B.bhX.prototype={}
B.afh.prototype={
A(d){var x=null,w=A.Z(new A.bV(C.a8,x,x,new A.dL(new B.bXz(d),"Voltar",x),x),1),v=y.p,u=A.a([A.d(this.c,x,1,C.x,x,x,A7.wn,C.I,x,x)],v),t=this.d
if(t!=null&&t.length!==0)u.push(A.d(t,x,1,C.x,x,x,C.by,C.I,x,x))
u=A.x(u,C.j,x,C.am,C.e,0,C.i)
t=this.e
return A.r(x,A.ch(!1,new A.b2(C.i2,new A.B(C.cg,A.M(A.a([w,new A.bU(1,C.al,u,x),A.Z(new A.bV(C.aB,x,x,t==null?U.nS:t,x),1)],v),C.j,x,C.d,C.e,0,x,x),x),x),C.W,!0),C.h,x,x,A6.l3,x,x,x,x,x,x,x,x)},
gaq(){return this.c}}
B.Kq.prototype={
K(){return new B.amg(null,null)}}
B.amg.prototype={
gPO(){var x,w=this,v=w.w
if(v===$){x=A.cu(null,Ab.iE,null,1,null,w)
w.w!==$&&A.ba()
w.w=x
v=x}return v},
aKh(d){var x,w,v=this
if(d!=null)v.x=d
if(!v.x||v.z||!v.y){x=v.gPO()
x.aX(0)
w=x.x
w===$&&A.f()
if(w===0)x.sB(0,0.25)}else{x=v.gPO()
w=x.r
if(!(w!=null&&w.a!=null))x.ho(0)}},
aKg(){return this.aKh(null)},
b6(){var x,w=this
w.bL()
x=w.c
x.toString
w.y=A.m9(x).a
x=w.c
x.toString
w.z=A.ab(x,C.aw,y.w).w.ax
w.aKg()},
a2(){this.a7()
this.PN()},
p(){this.gPO().p()
this.b6w()},
PN(){return this.bhf()},
bhf(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h
var $async$PN=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:k={}
x=3
return A.b(A.bl(),$async$PN)
case 3:j=e
if(s.c!=null)s.l(new B.d_b(s,j))
r=s.a
q=r.r
if(q==null)q=D.PT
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
return A.b(B.aZs(r),$async$PN)
case 10:h.a=e
u=2
x=9
break
case 7:u=6
i=t.pop()
k.a=D.PT
x=9
break
case 6:x=2
break
case 9:case 5:if(s.c==null){x=1
break}s.l(new B.d_c(k,s,m))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$PN,w)},
Pr(){var x=0,w=A.l(y.H),v=this
var $async$Pr=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:v.l(new B.d_d(v))
x=3
return A.b(A.bl(),$async$Pr)
case 3:x=2
return A.b(e.aQ("String","grafo-banner-dismissed","1"),$async$Pr)
case 2:return A.j(null,w)}})
return A.k($async$Pr,w)},
b8S(d){var x=this,w=null,v=x.e,u=v==null?w:v.c.h(0,d.a)
if(u==null)return
x.l(new B.d_8(x,d))
v=x.c
v.toString
A.dk(C.J,C.C.j(0.3),new B.d_9(u),w,v,!0,!0,!0,w,w,w,!1,!1,y.H).fi(new B.d_a(x))},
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
o=A.Z(A.eG(A.bz(x?D.cmv:A.a([A.bz(l,l,l,l,l,l,l,l,l,l,"Este mapa mostra s\xf3 o "+t+": "),D.dTx,D.dTq,D.dTD,D.dT_],y.R),l,l,l,l,l,l,l,l,l,l),l,l,l,D.dYZ,l),1)
n=C.aW.j(0.6)
w.push(A.r(l,A.M(A.a([D.brN,C.U,o,A.aX(!1,C.H,!0,l,A.aA(!1,l,!0,D.dOG,C.b1,!0,l,l,l,l,l,l,l,l,l,l,l,m.gbpj(),l,l,l,l,l,l,l),C.h,n,0,l,l,C.b1,l,l,C.R)],r),C.n,l,C.d,C.e,0,l,l),C.h,l,l,new A.u(j,l,q,p,l,l,C.k),l,l,l,A8.Mu,C.bc,l,l,l))}if(m.d)j=C.eW
else if(!i||k.a.length===0||s)j=new A.B(Ae.a0t,A.x(A.a([D.btd,C.z,D.e80,C.M,A.d(x?"Este artigo n\xe3o cita outros dispositivos, ou a lei n\xe3o possui refer\xeancias cruzadas detectadas.":"O "+t+" n\xe3o cita outro artigo e nenhum artigo cita ele nas refer\xeancias detectadas.",l,l,l,l,l,V.awD,C.I,l,l)],r),C.j,l,C.am,C.e,0,C.i),l)
else{j=A.a([A.cZ(0,m.bA6(k),l,0,0,0)],r)
if(m.r==null){i=C.y.j(0.9)
r=A.ah(C.a0.j(0.5),1)
q=A.p(999)
j.push(A.bf(l,A.aR(A.r(l,A.d(x?"Toque em um artigo para ver suas conex\xf5es":"Toque em um artigo ligado ao "+t,l,l,l,l,l,C.by,l,l,l),C.h,l,l,new A.u(i,l,r,q,l,l,C.k),l,l,l,l,Aa.a02,l,l,l),l,l,l),l,l,0,0,12,l))}j=new A.aN(C.V,l,C.a_,C.v,j,l)}w.push(A.Z(j,1))
return A.by(l,C.L,A.x(w,C.j,l,C.d,C.e,0,C.i),l,l,l)},
bA6(d){var x=d.a,w=A.a0(x).i("aa<1,U>")
return A.dh(new B.d_g(this,new A.aa(x,new B.d_h(),w).j9(0,C.q5)+180,new A.aa(x,new B.d_i(),w).j9(0,C.q5)+100,d))}}
B.aOy.prototype={
aL(a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
$.aH()
x=A.b4()
x.r=C.a0.j(0.55).gB(0)
for(w=a6.a,v=a6.b,u=0;u<w;u+=20)for(t=0;t<v;t+=20)a5.b0(new A.v(u,t),1,x)
$.aH()
s=A.b4()
s.r=C.o.gB(0)
s.c=2
s.b=C.b8
r=A.b4()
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
a4=new A.bW(i.r,C.an,null,null,f)
f.push(new A.cQ(j,g))
a4.dm()
j-=h*10
i=-e*5
e=g-e*10
h*=5
g=new A.bj(j+i,e+h)
f.push(g)
a0=a4.f
if(a0!=null)g.cW(a0)
a4.dm()
j=new A.bj(j-i,e-h)
f.push(j)
i=a4.f
if(i!=null)j.cW(i)
a4.dm()
j=new A.dP()
f.push(j)
i=a4.f
if(i!=null)j.cW(i)
a4.dm()
a5.bu(a4,r)}},
cJ(d){return d.d!==this.d||d.b!==this.b||d.c!==this.c}}
B.Ss.prototype={
K(){return new B.aL4()}}
B.aL4.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.a.c,q=A.ab(d,C.T,y.w).w,p=A.r(s,s,C.h,s,s,new A.u(C.a2.j(0.2),s,s,A.p(999),s,s,C.k),s,4,s,A1.y0,s,s,s,40),o=A.Z(A.d(r.b,s,1,C.x,s,s,D.dVn,s,s,s),1),n=C.aW.j(0.6),m=y.p
n=A.M(A.a([o,A.aX(!1,C.H,!0,s,A.aA(!1,s,!0,D.dON,C.b1,!0,s,s,s,s,s,s,s,s,s,s,s,new B.caf(d),s,s,s,s,s,s,s),C.h,n,0,s,s,C.b1,s,s,C.R)],m),C.j,s,C.d,C.e,0,s,s)
o=r.c
x=r.d
w=A.M(A.a([t.aui("citado-por","\xc9 citado por",o.length),C.bA,t.aui("cita","Cita",x.length)],m),C.j,s,C.d,C.e,0,s,s)
if(t.d==="citado-por")if(o.length===0)o=D.cwK
else{x=A.a([],m)
for(v=o.length,u=0;u<o.length;o.length===v||(0,A.I)(o),++u)C.c.v(x,A.a([t.axF(o[u],!0),C.z],m))
o=x}else if(x.length===0)o=D.cqS
else{o=A.a([],m)
for(v=x.length,u=0;u<x.length;x.length===v||(0,A.I)(x),++u)C.c.v(o,A.a([t.axF(x[u],!1),C.z],m))}return A.r(s,A.x(A.a([p,new A.B(D.b4V,n,s),new A.B(A4.a0a,w,s),A.Z(A.bn(!0,s,o,s,s,D.b4M,s,s,C.B,!1),1)],m),C.j,s,C.d,C.e,0,C.i),C.h,s,s,A3.Wv,s,q.a.b*0.8,s,s,s,s,s,s)},
aui(d,e,f){var x=null,w=this.d===d,v=w?C.o:C.aW.j(0.5),u=A.p(12),t=A.p(12),s=f>0?" ("+f+")":""
return A.Z(A.aX(!1,C.H,!0,u,A.aA(!1,t,!0,new A.B(A0.jL,A.d(e+s,x,x,x,x,x,A.af(x,x,w?C.f:C.a2,x,x,x,x,x,x,x,x,12,x,x,C.q,x,x,!0,x,x,x,x,x,x,x,x),C.I,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new B.cae(this,d),x,x,x,x,x,x,x),C.h,v,0,x,x,x,x,x,C.R),1)},
axF(d,e){var x,w,v,u,t,s=null,r=this.a.c,q=e?C.aW.j(0.4):C.o.j(0.1),p=A.ah(e?C.a0.j(0.5):C.o.j(0.2),1),o=A.p(12),n=e?C.ns:C.kw,m=d.b,l=y.p
n=A.a([A.M(A.a([A.al(n,e?C.a2:C.o,s,s,s,14),C.O,A.d(m,s,s,s,s,s,E.hg,s,s,s)],l),C.j,s,C.d,C.e,0,s,s)],l)
x=d.d
if(x.length!==0){w=C.L.j(0.6)
v=A.ah(C.a0.j(0.3),1)
u=A.p(8)
C.c.v(n,A.a([C.z,A.r(s,A.x(A.a([D.eaa,C.aa,this.bQD(x,e?r.a:d.a)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.u(w,s,v,u,s,s,C.k),s,s,s,C.Dr,T.a0A,s,s,s)],l))}n.push(C.z)
x=C.o.j(0.05)
w=A.ah(C.o.j(0.1),1)
v=A.p(8)
u=y.R
t=r.b
n.push(A.r(s,A.x(A.a([D.egd,C.aa,A.eG(e?A.bz(A.a([D.auY,A.bz(s,s,s,s,s,s,s,s,s,C.bi,m),D.dT9,A.bz(s,s,s,s,s,s,s,s,s,C.bi,t),A.bz(s,s,s,s,s,s,s,s,s,s,". Isso significa que o conte\xfado do "+m+" depende ou complementa o que est\xe1 disposto no "+t+". Para compreens\xe3o completa, ambos devem ser lidos em conjunto.")],u),s,s,s,s,s,s,s,s,s,s):A.bz(A.a([D.auY,A.bz(s,s,s,s,s,s,s,s,s,C.bi,t),D.dTM,A.bz(s,s,s,s,s,s,s,s,s,C.bi,m),A.bz(s,s,s,s,s,s,s,s,s,s," em seu texto. Isso indica que o conte\xfado do "+t+" se baseia, remete ou condiciona algo ao que est\xe1 previsto no "+m+".")],u),s,s,s,s,s,s,s,s,s,s),s,s,s,D.dVZ,s)],l),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.u(x,s,w,v,s,s,C.k),s,s,s,C.Dr,C.oR,s,s,s))
n.push(C.z)
m=d.c
n.push(new A.B(C.Dr,A.d(m.length===0?"Sem texto dispon\xedvel":m,s,s,s,s,s,D.dWO,s,s,s),s))
return A.r(s,A.x(n,C.n,s,C.d,C.e,0,C.i),C.h,s,s,new A.u(q,s,p,o,s,s,C.k),s,s,s,s,C.bc,s,s,s)},
bQD(d,e){var x,w,v,u,t,s,r,q=null,p=A.T("(art(?:igo)?\\.?\\s*"+A.GN(e)+"[\xba\xb0]?)",!1,!1,!1,!1),o=A.a([],y.o)
for(x=p.iu(0,d),x=new A.o4(x.a,x.b,x.c),w=y.F,v=0;x.t();){u=x.d
t=(u==null?w.a(u):u).b
s=t.index
if(s>v){r=C.b.Z(d,v,s)
o.push(new A.bm(r,q,q,C.a3,q,q,q,q,q,q,q))}v=s+t[0].length
t=C.b.Z(d,s,v)
o.push(new A.bm(t,q,q,C.a3,q,q,q,q,q,q,D.dXZ))}if(v<d.length)o.push(A.bz(q,q,q,q,q,q,q,q,q,q,C.b.aA(d,v)))
return A.eG(A.bz(o,q,q,q,q,q,q,q,q,q,q),q,q,q,D.e1i,q)}}
B.anL.prototype={
A(d){var x=null
return new A.B(A2.ll,A.d(this.c,x,x,x,x,x,C.eP,C.I,x,x),x)}}
B.a91.prototype={}
B.HP.prototype={
tH(d,e,f,g,h,i,j,k,l,a0,a1){var x=this,w=a0==null?x.a:a0,v=i==null?x.b:i,u=d==null?x.c:d,t=k==null?x.d:k,s=l==null?x.e:l,r=a1==null?x.f:a1,q=g==null?x.r:g,p=h==null?x.x:h,o=f==null?x.y:f,n=e==null?x.z:e,m=j==null?x.Q:j
return new B.HP(w,v,u,t,s,r,q,x.w,p,o,n,m)},
bX9(d,e){var x=null
return this.tH(x,x,x,d,x,e,x,x,x,x,x)},
aPh(d){var x=null
return this.tH(x,d,x,x,x,x,x,x,x,x,x)},
bXb(d,e){var x=null
return this.tH(x,x,x,x,x,x,x,x,d,x,e)},
bX8(d,e){var x=null
return this.tH(d,x,x,x,x,x,x,x,e,x,x)},
bWX(d){var x=null
return this.tH(x,x,d,x,x,x,x,x,x,x,x)},
bX3(d){var x=null
return this.tH(x,x,x,x,x,x,x,d,x,x,x)},
bWZ(d){var x=null
return this.tH(x,x,x,x,d,x,x,x,x,x,x)},
bXa(d,e){var x=null
return this.tH(x,x,x,d,x,x,x,x,x,e,x)},
bX1(d){var x=null
return this.tH(x,x,x,x,x,x,d,x,x,x,x)},
bX5(d){var x=null
return this.tH(x,x,x,x,x,x,x,x,x,d,x)}}
B.avc.prototype={
I9(d,e){var x,w,v,u=new A.aL(Date.now(),0,!1),t=new B.bcW(),s=A.n(t.$1(A.j4(u))),r=A.n(t.$1(A.kw(u)))
t=A.n(t.$1(A.Bc(u)))
x=this.f
w=x.a
v=A.G(w.Q,y.K)
v.push(new B.a91(s+":"+r+":"+t,d,e))
x.sB(0,w.bX1(v))},
Qu(d){return this.I9(d,"info")},
hP(){this.r=!0
var x=this.f
x.sB(0,x.a.bX5(!1))
this.Qu("\u23f9\ufe0f Processamento interrompido pelo usu\xe1rio.")},
zO(d,e){return this.c2O(d,e)},
c2O(b8,b9){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7
var $async$zO=A.h(function(c0,c1){if(c0===1){t.push(c1)
x=u}for(;;)switch(x){case 0:b4=s.f
if(b4.a.a){x=1
break}h=B.ed4(b8)
g=A.a0(h).i("R<1>")
f=A.G(new A.R(h,new B.bcX(b9),g),g.i("J.E"))
h=f.length
if(h===0){x=1
break}s.r=!1
b4.sB(0,new B.HP(!0,"","","",0,0,0,h,0,0,0,D.abL))
s.Qu("\ud83d\ude80 Iniciando processamento de "+f.length+" lei(s)...")
h=y.H,g=s.d,e=s.c,d=y.s,a0=y.U,a1=a0.i("J.E"),a2=s.b,a3=y.N,a4=y.Q,a5=s.a,a6=0
case 3:if(!(a7=f.length,a6<a7)){x=5
break}if(s.r){x=5
break}r=f[a6]
b4.sB(0,b4.a.bX9(a6,r.b+" ("+r.c+")"))
s.Qu("\ud83d\udcd6 Processando: "+r.b+" ("+r.c+")")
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
s.Qu("\u26a0\ufe0f Fallback: verifica\xe7\xe3o individual para "+r.c)
x=14
break
case 11:x=2
break
case 14:b4.sB(0,b4.a.bXb(0,J.aq(q)))
a9=0
case 16:if(!(a9<J.aq(q))){x=17
break}if(s.r){x=17
break}o=J.w(q,a9)
n=o.a;++a9
b4.sB(0,b4.a.bX8(n,a9))
b0=J.w(p,n)
b1=A.G(new A.R(D.c5S,new B.bcY(b0==null?C.r:b0),a0),a1)
a7=b1.length
if(a7===0){a7=b4.a
b4.sB(0,a7.bWX(a7.y+1))
s.I9("\u23ed\ufe0f "+r.c+", "+A.n(n)+" [j\xe1 completo]","skip")
x=16
break}b2=0
case 18:if(!(b2<b1.length)){x=20
break}m=b1[b2]
if(s.r){x=20
break}b4.sB(0,b4.a.bX3(m))
u=22
l=o.b.length!==0?o.b:o.c
if(J.A(m,"sugerir_perguntas")){k=A.a([o.b.length!==0?o.b:o.c],d)
J.e9(k,o.e)
J.e9(k,o.d)
b3=k
l=new A.R(b3,new B.bcZ(),A.a0(b3).i("R<1>")).a3(0,"\n\n")}x=25
return A.b(e.$4(m,l,n,r.b),$async$zO)
case 25:j=c1
if(J.xa(j).length===0){b3=A.aS("Resposta vazia")
throw A.y(b3)}x=26
return A.b(g.$4(r,n,m,j),$async$zO)
case 26:b3=b4.a
b4.sB(0,b3.bWZ(b3.x+1))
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
case 5:b4.sB(0,b4.a.bXa(a7,!1))
s.Qu("\ud83c\udf89 Processamento conclu\xeddo!")
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$zO,w)}}
B.Km.prototype={
K(){return new B.aU6(A.au(y.N),A.i9(0,!0,null,null))}}
B.aU6.prototype={
gav7(){var x,w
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
x=$.dNU()
return A.by(w,C.L,A.x(A.a([D.fgY,A.Z(new A.f5(x.f,new B.cYv(this,v),w,w,y.m),1)],y.p),C.j,w,C.d,C.e,0,C.i),w,w,w)},
bs8(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null
if(e.length===0)return C.b5
x=A.a0(e).i("aa<1,c>")
w=A.G(new A.aa(e,new B.cYk(),x),x.i("at.E"))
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
q=A.a([A.aA(!1,j,!0,A.r(j,A.M(A.a([k.bgk(p),C.U,A.d(d,j,j,j,j,j,E.hg,j,j,j),C.bF,A.d(""+v+"/"+w.length,j,j,j,j,j,C.by,j,j,j)],o),C.j,j,C.d,C.e,0,j,j),C.h,q,j,j,j,j,j,j,C.ek,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.cYl(k,u,w),j,j,j,j,j,j,j)],o)
for(n=0;n<e.length;++n){p=A.a([],o)
if(n>0)p.push(D.b17)
m=H.dPe(C.o,C.f,C.kO,j,C.q1,!0,x.k(0,e[n].a),C.dH)
l=e[n]
p.push(A.aA(!1,j,!0,new A.B(A_.jM,new A.aU(C.E,C.d,C.e,C.j,j,C.i,j,0,A.a([new A.ac(16,16,m,j),C.U,A.r(j,j,C.h,j,j,new A.u(l.f,j,j,j,j,j,C.ad),j,8,j,j,j,j,j,8),C.U,new A.aO(1,C.P,A.d(l.b,j,1,C.x,j,j,M.pN,j,j,j),j),C.U,A.d(l.c,j,j,j,j,j,D.dXC,j,j,j)],o),j),j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new B.cYm(k,e,n),j,j,j,j,j,j,j))
C.c.v(q,p)}return A.r(j,A.x(q,C.j,j,C.d,C.e,0,C.i),C.a1,j,j,new A.u(C.y,j,s,r,j,j,C.k),j,j,j,j,j,j,j,j)},
bgk(d){return new A.ac(16,16,H.dPe(C.o,C.f,C.kO,null,C.q1,!0,d,C.dH),null)},
ae1(d,e,f,g){var x=null,w=A.ah(C.a0,1),v=A.p(8)
return A.Z(A.r(x,A.x(A.a([A.al(d,e,x,x,x,20),C.aa,A.d(""+f,x,x,x,x,x,L.Im,x,x,x),A.d(g,x,x,x,x,x,C.by,x,x,x)],y.p),C.j,x,C.d,C.e,0,C.i),C.h,x,x,new A.u(C.y,x,w,v,x,x,C.k),x,x,x,x,C.bc,x,x,x),1)},
awq(d,e,f){var x=null,w=y.p
return A.x(A.a([A.M(A.a([A.d(d,x,x,x,x,x,C.by,x,x,x),A.d(e,x,x,x,x,x,C.by,x,x,x)],w),C.j,x,C.eo,C.e,0,x,x),C.aa,A.dE(A.p(999),A.fl(C.aW,x,C.o,x,8,x,x,C.l.U(f,0,1),x),C.a1,x)],w),C.j,x,C.d,C.e,0,C.i)}}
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
gZs(){var x,w=$.aJ.aR$.x.h(0,this.e).gav()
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
if(d.gZs().ga85(0))return w
x=d.gZs()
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
u=new A.dF(new Float64Array(3))
u.ef(r,x,0)
u=t.kQ(u)
q=new A.dF(new Float64Array(3))
q.ef(s,x,0)
q=t.kQ(q)
x=new A.dF(new Float64Array(3))
x.ef(s,p,0)
x=t.kQ(x)
s=new A.dF(new Float64Array(3))
s.ef(r,p,0)
s=t.kQ(s)
r=new Float64Array(3)
new A.dF(r).bR(u)
u=new Float64Array(3)
new A.dF(u).bR(q)
q=new Float64Array(3)
new A.dF(q).bR(x)
x=new Float64Array(3)
new A.dF(x).bR(s)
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
q.bR(x)
x=new A.dF(new Float64Array(3))
x.bR(u)
u=new A.dF(new Float64Array(3))
u.bR(s)
s=new A.dF(new Float64Array(3))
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
s=new A.dF(new Float64Array(3))
s.ef(u,x,0)
f.MB(s)
e=B.e8O(i,B.eaC(f,d.ga4u()))
if(e.u(0,C.N))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.cX(new Float64Array(16))
x.bR(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.cX(new Float64Array(16))
s.bR(a0)
r=new A.dF(new Float64Array(3))
r.ef(u,x,0)
s.MB(r)
return s},
ahx(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.cX(new Float64Array(16))
x.bR(d)
return x}w=q.gea().a.nJ()
x=q.ga4u()
v=q.gZs()
u=q.ga4u()
t=q.gZs()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.aC(s,t.ax,t.at)/w
x=new A.cX(new Float64Array(16))
x.bR(d)
x.mU(r,r,r,1)
return x},
bBv(d,e,f){var x,w,v,u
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
a0q(d){var x
A:{x=!0
if(D.fjS===d){x=!1
break A}if(D.Jb===d){this.a.toString
break A}if(D.AZ===d||d==null){this.a.toString
break A}x=null}return x},
aBY(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Jb
else return D.AZ},
bEd(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.f()
w=x.r
if(w!=null&&w.a!=null){x.aX(0)
x=v.y
x.sB(0,x.a)
x=v.r
if(x!=null)x.a.W(0,v.ga0N())
v.r=null}x=v.z
x===$&&A.f()
w=x.r
if(w!=null&&w.a!=null){x.aX(0)
x=v.z
x.sB(0,x.a)
x=v.w
if(x!=null)x.a.W(0,v.ga0T())
v.w=null}v.Q=v.ch=null
v.at=v.gea().a.nJ()
v.as=v.gea().mN(d.b)
v.ax=v.ay},
bEf(d){var x,w,v,u,t,s,r=this,q=r.gea().a.nJ(),p=r.x=d.c,o=r.gea().mN(p),n=r.ch
if(n===D.AZ)n=r.ch=r.aBY(d)
else if(n==null){n=r.aBY(d)
r.ch=n}if(!r.a0q(n)){r.a.toString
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
if(!B.dUx(p).u(0,B.dUx(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gea().sB(0,r.bBv(r.gea().a,r.ay-t,p))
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
bEb(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.W(0,l.ga0N())
x=l.w
if(x!=null)x.a.W(0,l.ga0T())
x=l.y
x===$&&A.f()
x.sB(0,x.a)
x=l.z
x===$&&A.f()
x.sB(0,x.a)
x=l.ch
if(!l.a0q(x)){l.Q=null
return}A:{if(D.AZ===x){x=d.a.a
if(x.ge7()<50){l.Q=null
return}w=l.gea().a.AH().a
v=w[0]
w=w[1]
l.a.toString
u=A.Wz(0.0000135,v,x.a,0)
l.a.toString
t=A.Wz(0.0000135,w,x.b,0)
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
o.af(0,l.ga0N())
l.y.cg(0)
break A}if(D.Jb===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gea().a.nJ()
l.a.toString
m=A.Wz(0.0026999999999999997,n,x/10,0)
l.a.toString
s=B.e9_(w,0.0000135,0.1)
x=m.jb(0,s)
w=y.t
v=w.i("hl<bu.T>")
r=l.z
l.w=new A.b1(r,new A.hl(new A.iJ(C.n_),new A.aZ(n,x,w),v),v.i("b1<bu.T>"))
r.e=A.cy(0,0,C.l.ac(s*1000),0,0)
r.af(0,l.ga0T())
l.z.cg(0)
break A}break A}},
byj(d){var x,w,v,u,t,s,r,q=this,p=d.geI(),o=d.gbj(d)
if(y.V.b(d)){x=d.gdw(d)===C.fT
if(x)q.a.toString
if(x){q.a.toString
x=o.ag(0,d.giV())
w=d.giV()
v=A.J_(d.gdZ(d),null,w,x)
if(!q.a0q(D.AZ)){q.a.toString
return}u=q.gea().mN(p)
t=q.gea().mN(p.am(0,v))
q.gea().sB(0,q.Ie(q.gea().a,t.am(0,u)))
q.a.toString
return}if(d.giV().b===0)return
x=d.giV()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.X.b(d))s=d.gi3(d)
else return
q.a.toString
if(!q.a0q(D.Jb))return
u=q.gea().mN(p)
q.gea().sB(0,q.ahx(q.gea().a,s))
r=q.gea().mN(p)
q.gea().sB(0,q.Ie(q.gea().a,r.am(0,u)))
q.a.toString},
bu8(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.f()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.W(0,r.ga0N())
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
bvK(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.f()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.W(0,s.ga0T())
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
bwZ(){this.l(new B.cgx())},
a2(){var x=this,w=null
x.a7()
x.y=A.cu(w,w,w,1,w,x)
x.z=A.cu(w,w,w,1,w,x)
x.gea().af(0,x.gaDk())},
b2(d){this.be(d)
this.a.toString
return},
p(){var x=this,w=x.y
w===$&&A.f()
w.p()
w=x.z
w===$&&A.f()
w.p()
x.gea().W(0,x.gaDk())
x.a.toString
w=x.gea()
w.a1$=$.aD()
w.Y$=0
x.b5O()},
A(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gea().a
w=u.a.w
v=new B.aMh(w,u.e,C.v,!0,x,t,t)
return A.w0(C.iI,A.cK(C.ck,v,C.G,!1,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,u.gbEa(),u.gbEc(),u.gbEe(),t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,!1,new A.v(0,-0.005)),u.f,t,t,t,t,t,u.gbyi(),t)}}
B.aMh.prototype={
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
var z=a.updateTypes(["C(Ha)","~()","U(AX)","AX(c,v)","~([C?])","a9<~>()","Ss(D)","OK(D,ay)","v(AX)","nT(D,HP,m?)","~(yk)","~(Eq)","~(t2)","~(mE)","mr(V<c,@>)","a9<L<mr>>(qD)","a9<V<c,cj<c>>>(qD)","a9<c>(c,c,c,c)","a9<~>(qD,c,c,c)"])
B.b1z.prototype={
$1(d){var x
if(y.j.b(d)){x=J.bB(d,new B.b1A(),y.N).bE(0,new B.b1B())
x=A.G(x,x.$ti.i("J.E"))}else x=B.TT(d).length===0?C.t:A.a([B.TT(d)],y.s)
return x},
$S:298}
B.b1A.prototype={
$1(d){var x,w
if(y.f.b(d)){x=J.P(d)
w=x.h(d,"texto")
x=B.TT(w==null?x.h(d,"caput"):w)}else x=B.TT(d)
return x},
$S:24}
B.b1B.prototype={
$1(d){return d.length!==0},
$S:1}
B.dKe.prototype={
$1(d){return d.length!==0},
$S:1}
B.dKf.prototype={
$1(d){var x=d.a,w=this.a,v=w.a
if(!(x===v&&d.b===w.b))x=x===w.b&&d.b===v
else x=!0
return x},
$S:z+0}
B.dKk.prototype={
$2(d,e){var x=A.b7(d,null),w=A.b7(e,null)
if(x!=null&&w!=null)return C.m.ab(x,w)
return C.b.ab(d,e)},
$S:61}
B.dKg.prototype={
$1(d){var x=this.a
return x.k(0,d.a)&&x.k(0,d.b)},
$S:z+0}
B.dKh.prototype={
$1(d){var x=this.a
return d.a===x||d.b===x},
$S:z+0}
B.dKl.prototype={
$2(d,e){var x=this.a.h(0,d)
if(x==null)x="Art. "+d
return new B.AX(d,x,e,d===this.b)},
$S:z+3}
B.dKo.prototype={
$1(d){var x=this.a
return 20+C.m.U(x-d,0,x)*80/2},
$S:232}
B.dKd.prototype={
$2(d,e){var x,w,v,u=this.a.$1(d.length)
for(x=this.b,w=this.c,v=0;v<d.length;++v)x.push(w.$2(d[v],new A.v(e,u+v*80)))},
$S:1487}
B.dKm.prototype={
$1(d){return new A.R(A.a([d.c,d.b],y.s),new B.dKn(),y.U).a3(0,"\n")},
$S:1488}
B.dKn.prototype={
$1(d){return d.length!==0},
$S:1}
B.dKi.prototype={
$1(d){return d.b===this.a},
$S:z+0}
B.dKj.prototype={
$1(d){return d.a===this.a},
$S:z+0}
B.dBw.prototype={
$1(d){return C.b.q(d)},
$S:7}
B.dBx.prototype={
$1(d){return d.length!==0},
$S:1}
B.dBy.prototype={
$0(){return""},
$S:41}
B.bXz.prototype={
$0(){return A.dp(this.a)},
$S:0}
B.d_b.prototype={
$0(){return this.a.f=A.bh(J.w(this.b.a,"grafo-banner-dismissed"))==="1"},
$S:0}
B.d_c.prototype={
$0(){var x=this.b
x.e=B.eOT(this.a.a,x.a.f,this.c)
x.d=!1},
$S:0}
B.d_d.prototype={
$0(){return this.a.f=!0},
$S:0}
B.d_8.prototype={
$0(){return this.a.r=this.b.a},
$S:0}
B.d_9.prototype={
$1(d){return new B.Ss(this.a,null)},
$S:z+6}
B.d_a.prototype={
$0(){var x=this.a
if(x.c!=null)x.l(new B.d_7(x))},
$S:12}
B.d_7.prototype={
$0(){return this.a.r=null},
$S:0}
B.d_h.prototype={
$1(d){return d.c.a},
$S:z+2}
B.d_i.prototype={
$1(d){return d.c.b},
$S:z+2}
B.d_g.prototype={
$2(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=null,j=l.b,i=Math.max(j,a1.b),h=l.c,g=Math.max(h,a1.d),f=(i-j)/2,e=(g-h)/2,d=new B.d_j(f,e)
h=A.H(y.N,y.q)
for(j=l.d,x=j.a,w=x.length,v=0;v<x.length;x.length===w||(0,A.I)(x),++v){u=x[v]
h.m(0,u.a,d.$1(u))}w=l.a
h=A.a([A.cZ(0,A.Bs(w.gbND(),new A.dJ(A.dm(w.gPO(),new B.d_e(w,j,h),k,k),k)),k,0,0,0)],y.p)
for(j=x.length,v=0;v<x.length;x.length===j||(0,A.I)(x),++v){t=x[v]
s=t.c
r=t.d
q=r?C.o:C.y
p=new A.ap(12,12)
o=r?C.o:C.a0
n=r?2:1
m=new A.ap(12,12)
r=r?C.f:C.a4
h.push(new A.dU(s.a+f,s.b+e,k,k,k,k,new A.fZ(A.aA(!1,new A.aB(m,m,m,m),!0,new A.B(S.y5,A.d(t.b,k,k,k,k,k,new A.t(!0,r,k,k,k,k,11,C.q,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k),k,k,k),k),k,!0,k,k,k,k,k,k,k,k,k,k,k,new B.d_f(w,t),k,k,k,k,k,k,k),C.R,!1,0,q,k,k,k,new A.bg(new A.aB(p,p,p,p),new A.as(o,n,C.D,-1)),!0,C.h,C.H,k,k),k))}return new B.OK(D.b5s,new A.ac(i,g,new A.aN(C.V,k,C.a_,C.v,h,k),k),3,0.3,k)},
$S:z+7}
B.d_j.prototype={
$1(d){var x=d.c
return new A.v(x.a+this.a+34,x.b+this.b+15)},
$S:z+8}
B.d_e.prototype={
$2(d,e){var x=null,w=this.a.gPO().x
w===$&&A.f()
return A.eO(x,x,x,new B.aOy(this.b.b,this.c,w,x),C.b_)},
$S:130}
B.d_f.prototype={
$0(){return this.a.b8S(this.b)},
$S:0}
B.caf.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
B.cae.prototype={
$0(){var x=this.a
return x.l(new B.cad(x,this.b))},
$S:0}
B.cad.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.dL4.prototype={
$1(d){return d.d===this.a.b},
$S:253}
B.bcW.prototype={
$1(d){return C.b.aN(C.m.n(d),2,"0")},
$S:32}
B.bcX.prototype={
$1(d){return this.a.k(0,d.a)},
$S:253}
B.bcY.prototype={
$1(d){return!this.a.k(0,d)},
$S:1}
B.bcZ.prototype={
$1(d){return d.length!==0},
$S:1}
B.bcR.prototype={
$1(d){return d.a.length!==0},
$S:1490}
B.bcT.prototype={
$1(d){return A.n(d)},
$S:24}
B.cYv.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=this.a
$.aJ.p1$.push(new B.cYp(h))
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
o=A.a([A.M(A.a([D.b7s,A.dq(A.d(C.c.cG(p,new B.cYq(h))?"Desmarcar todas":"Selecionar todas",i,i,i,i,i,i,i,i,i),i,i,i,new B.cYr(h,p),i,o)],t),C.j,i,C.eo,C.e,0,i,i),C.z],t)
for(n=A.a0(p).i("R<1>"),m=n.i("J.E"),l=0;l<5;++l){k=D.aee[l]
j=A.G(new A.R(p,new B.cYs(k),n),m)
C.c.v(o,A.a([h.bs8(k.a,j),C.z],t))}o.push(C.M)
C.c.v(s,o)}if(q){p=h.d
o=p.a===0||!h.gav7()?i:new B.cYt(h,this.b)
p=p.a
n=p!==1?"s":""
s.push(G.d_(D.bwH,i,A.d("Iniciar ("+p+" selecionada"+n+")",i,i,i,i,i,i,i,i,i),o,A.bP(C.o,i,i,i,i,C.f,i,I.jV,i,i,new A.bg(A.p(8),C.A),i,i,i)))}else{h.a.toString
p=$.dNU()
s.push(G.d_(D.bpG,i,K.axc,p.gc7d(),A.bP(C.cV,i,i,i,i,C.f,i,I.jV,i,i,new A.bg(A.p(8),C.A),i,i,i)))}if(!h.gav7()&&q)C.c.v(s,A.a([C.M,D.elj],t))
if(!q||e.x>0||e.z>0||e.y>0)C.c.v(s,A.a([C.aI,A.M(A.a([h.ae1(C.d4,C.bu,e.x,"Gerados"),C.U,h.ae1(X.dq,C.o,e.y,"J\xe1 existentes"),C.U,h.ae1(C.DX,C.cu,e.z,"Erros")],t),C.j,i,C.d,C.e,0,i,i)],t))
if(r){r=A.ah(C.a0,1)
q=A.p(8)
p=A.a([A.M(A.a([O.HQ,C.O,A.Z(A.d(e.b,i,1,C.x,i,i,E.hg,i,i,i),1)],t),C.j,i,C.d,C.e,0,i,i)],t)
o=e.c
if(o.length!==0){n=y.R
o=A.a([D.dTW,A.bz(i,i,i,i,i,i,i,i,i,C.pK,o)],n)
m=e.d
if(m.length!==0)C.c.v(o,A.a([D.dTb,A.bz(i,i,i,i,i,i,i,i,i,C.TD,m)],n))
C.c.v(p,A.a([C.z,A.eG(A.bz(o,i,i,i,i,i,i,i,i,i,i),i,i,i,C.by,i)],t))}p.push(C.z)
p.push(h.awq("Lei atual",""+e.e+"/"+v+" ("+u+"%)",u/100))
p.push(C.z)
p.push(h.awq("Progresso geral",""+e.r+"/"+x+" ("+w+"%)",w/100))
C.c.v(s,A.a([C.aI,A.r(i,A.x(p,C.n,i,C.d,C.e,0,C.i),C.h,i,i,new A.u(C.y,i,r,q,i,i,C.k),i,i,i,i,C.ac,i,i,i)],t))}x=e.Q.length
if(x!==0){v=A.ah(C.a0,1)
r=A.p(8)
C.c.v(s,A.a([C.aI,A.r(i,A.x(A.a([A.r(i,D.ejT,C.h,i,i,D.aJZ,i,i,i,i,C.lm,i,i,1/0),new A.ac(i,256,A.jl(!0,i,h.e,new B.cYu(e),x,i,i,i,C.bc,i,i,C.B),i)],t),C.n,i,C.d,C.e,0,C.i),C.a1,i,i,new A.u(C.y,i,v,r,i,i,C.k),i,i,i,i,i,i,i,i)],t))}s.push(C.bp)
return A.bn(!0,i,s,i,i,C.ac,i,i,C.B,!1)},
$S:z+9}
B.cYp.prototype={
$1(d){var x=this.a.e,w=x.f
if(w.length!==0){w=C.c.gd3(w).Q
w.toString
x.f1(w)}},
$S:5}
B.cYr.prototype={
$0(){var x=this.a
return x.l(new B.cYo(x,this.b))},
$S:0}
B.cYo.prototype={
$0(){var x=this.b,w=new A.aa(x,new B.cYn(),A.a0(x).i("aa<1,c>")).dc(0)
x=this.a.d
if(w.cG(0,x.gdM(x)))x.a6(0)
else{x.a6(0)
x.v(0,w)}},
$S:0}
B.cYn.prototype={
$1(d){return d.a},
$S:591}
B.cYq.prototype={
$1(d){return this.a.d.k(0,d.a)},
$S:253}
B.cYs.prototype={
$1(d){return d.d===this.a.b},
$S:253}
B.cYt.prototype={
$0(){var x,w=this.a
w.a.toString
x=$.dNU()
return x.zO(this.b,A.ck(w.d,y.N))},
$S:0}
B.cYu.prototype={
$2(d,e){var x,w=null,v=this.a.Q[e]
switch(v.c){case"success":x=C.bu
break
case"error":x=C.cu
break
case"skip":x=C.a2
break
default:x=C.a4
break}return new A.B(Ad.De,A.eG(A.bz(A.a([A.bz(w,w,w,w,w,w,w,w,w,C.bM,"["+v.a+"] "),A.bz(w,w,w,w,w,w,w,w,w,w,v.b)],y.R),w,w,w,w,w,w,w,w,w,w),w,w,w,A.af(w,w,x,w,w,w,w,w,"monospace",w,w,12,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w),w)},
$S:86}
B.cYk.prototype={
$1(d){return d.a},
$S:591}
B.cYl.prototype={
$0(){var x=this.a
return x.l(new B.cYj(x,this.b,this.c))},
$S:0}
B.cYj.prototype={
$0(){var x=this.c,w=this.a.d
if(this.b)w.kN(x)
else w.v(0,x)},
$S:0}
B.cYm.prototype={
$0(){var x=this.a
return x.l(new B.cYi(x,this.b,this.c))},
$S:0}
B.cYi.prototype={
$0(){var x=this.a.d,w=this.b,v=this.c
if(x.k(0,w[v].a))x.H(0,w[v].a)
else x.E(0,w[v].a)},
$S:0}
B.cgx.prototype={
$0(){},
$S:0};(function aliases(){var x=B.apr.prototype
x.b6w=x.p
x=B.aoQ.prototype
x.b5O=x.p})();(function installTearOffs(){var x=a._static_1,w=a.installStaticTearOff,v=a.installInstanceTearOff,u=a._instance_0u,t=a._instance_1u
x(B,"dVE","elj",14)
x(B,"eNa","bcQ",15)
x(B,"eNb","bcS",16)
w(B,"eNc",4,null,["$4"],["bcU"],17,0)
w(B,"eNd",4,null,["$4"],["bcV"],18,0)
var s
v(s=B.amg.prototype,"gbND",0,0,null,["$1","$0"],["aKh","aKg"],4,0,0)
u(s,"gbpj","Pr",5)
u(B.avc.prototype,"gc7d","hP",1)
t(s=B.ai_.prototype,"gbEc","bEd",10)
t(s,"gbEe","bEf",11)
t(s,"gbEa","bEb",12)
t(s,"gbyi","byj",13)
u(s,"ga0N","bu8",1)
u(s,"ga0T","bvK",1)
u(s,"gaDk","bwZ",1)})();(function inheritance(){var x=a.mixinHard,w=a.inheritMany,v=a.inherit
w(A.Q,[B.mr,B.qD,B.AX,B.Ha,B.hq,B.a66,B.aum,B.bhX,B.a91,B.HP,B.avc])
w(A.c0,[B.b1z,B.b1A,B.b1B,B.dKe,B.dKf,B.dKg,B.dKh,B.dKo,B.dKm,B.dKn,B.dKi,B.dKj,B.dBw,B.dBx,B.d_9,B.d_h,B.d_i,B.d_j,B.dL4,B.bcW,B.bcX,B.bcY,B.bcZ,B.bcR,B.bcT,B.cYv,B.cYp,B.cYn,B.cYq,B.cYs,B.cYk])
w(A.cM,[B.dKk,B.dKl,B.dKd,B.d_g,B.d_e,B.cYu])
w(A.cm,[B.dBy,B.bXz,B.d_b,B.d_c,B.d_d,B.d_8,B.d_a,B.d_7,B.d_f,B.caf,B.cae,B.cad,B.cYr,B.cYo,B.cYt,B.cYl,B.cYj,B.cYm,B.cYi,B.cgx])
w(A.a_,[B.afh,B.anL,B.aMh])
w(A.Y,[B.Kq,B.Ss,B.Km,B.OK])
w(A.a7,[B.apr,B.aL4,B.aU6,B.aoQ])
v(B.amg,B.apr)
v(B.aOy,A.kp)
v(B.ai_,B.aoQ)
v(B.ahz,A.fk)
x(B.apr,A.er)
x(B.aoQ,A.iq)})()
A.bE(b.typeUniverse,JSON.parse('{"Ss":{"Y":[],"m":[]},"afh":{"a_":[],"m":[]},"Kq":{"Y":[],"m":[]},"amg":{"a7":["Kq"]},"aOy":{"b6":[]},"aL4":{"a7":["Ss"]},"anL":{"a_":[],"m":[]},"Km":{"Y":[],"m":[]},"aU6":{"a7":["Km"]},"OK":{"Y":[],"m":[]},"ai_":{"a7":["OK"]},"aMh":{"a_":[],"m":[]}}'))
var y=(function rtii(){var x=A.K
return{J:x("mr"),A:x("aum"),S:x("q<Ha>"),d:x("q<mr>"),T:x("q<a66>"),R:x("q<fT>"),a:x("q<qD>"),n:x("q<AX>"),v:x("q<fj>"),s:x("q<c>"),o:x("q<bm>"),p:x("q<m>"),z:x("c8<a7<Y>>"),C:x("L<mr>"),j:x("L<@>"),K:x("a91"),P:x("V<c,@>"),f:x("V<@,@>"),g:x("V<c,cj<c>>"),e:x("aa<c,c>"),w:x("d7"),q:x("v"),X:x("B9"),V:x("uz"),F:x("qV"),x:x("av"),Q:x("cj<c>"),N:x("c"),L:x("aZ<v>"),t:x("aZ<U>"),m:x("f5<HP>"),O:x("R<Ha>"),U:x("R<c>"),B:x("@"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aTZ=new A.F(0.30196078431372547,0.1411764705882353,0.1411764705882353,0.1411764705882353,C.p)
D.aJZ=new A.u(D.aTZ,null,Y.K3,null,null,null,C.k)
D.aTB=new A.F(0.5019607843137255,0.2,0.2,0.2,C.p)
D.b17=new A.hV(1,null,null,null,D.aTB,null)
D.b4M=new A.O(20,0,20,24)
D.b4V=new A.O(20,12,20,0)
D.b5s=new A.O(240,240,240,240)
D.abL=x([],A.K("q<a91>"))
D.b6O=new B.HP(!1,"","","",0,0,0,0,0,0,0,D.abL)
D.eb_=new A.E("Selecione as leis",null,E.hg,null,null,null,C.x,null,1,null,null)
D.b7s=new A.aO(1,C.P,D.eb_,null)
D.bpG=new A.a4(R.a1X,16,null,null,null,null)
D.brN=new A.a4(N.ia,20,C.o,null,null,null)
D.bmV=new A.ag(58240,"MaterialIcons",!1)
D.btd=new A.a4(D.bmV,40,A9.YH,null,null,null)
D.bwH=new A.a4(C.dO,16,null,null,null,null)
D.c5S=x(["explicacao","exemplo","termos","sugerir_perguntas"],y.s)
D.aZo=new B.hq("1","2","A lei anterior do art. 1\xba encontra no art. 2\xba a regra da lei penal no tempo e da lei posterior mais ben\xe9fica.")
D.aZe=new B.hq("1","3","A lei excepcional ou tempor\xe1ria \xe9 a exce\xe7\xe3o que continua valendo para o fato praticado durante a vig\xeancia dela.")
D.aZ0=new B.hq("1","12","A legalidade do art. 1\xba tamb\xe9m vale para a lei especial, que recebe as regras gerais do C\xf3digo.")
D.aZf=new B.hq("1","14","S\xf3 h\xe1 crime consumado ou tentado quando os elementos da defini\xe7\xe3o legal anterior se re\xfanem.")
D.aZ7=new B.hq("2","3","Os dois tratam da lei no tempo: o art. 2\xba beneficia com a lei nova melhor e o art. 3\xba preserva a lei tempor\xe1ria.")
D.aZ9=new B.hq("2","4","Para saber qual lei vale no tempo, o art. 4\xba fixa o momento do crime na a\xe7\xe3o ou omiss\xe3o.")
D.aZa=new B.hq("3","4","O fato precisa ter sido praticado durante a vig\xeancia da lei tempor\xe1ria, e o art. 4\xba diz quando o crime se considera praticado.")
D.aZv=new B.hq("4","6","Tempo e lugar do crime andam juntos: o art. 4\xba fixa o quando e o art. 6\xba fixa o onde.")
D.aZj=new B.hq("4","13","O resultado pode vir depois da a\xe7\xe3o, e o art. 13 decide se esse resultado \xe9 imput\xe1vel a quem agiu.")
D.aZ5=new B.hq("4","14","O momento da a\xe7\xe3o importa para separar execu\xe7\xe3o, tentativa e consuma\xe7\xe3o.")
D.aZg=new B.hq("5","6","A territorialidade do art. 5\xba depende do lugar do crime definido no art. 6\xba.")
D.aZn=new B.hq("5","7","O art. 5\xba \xe9 a regra do territ\xf3rio e o art. 7\xba lista quando a lei brasileira alcan\xe7a crime no estrangeiro.")
D.aZq=new B.hq("5","8","Quando a lei brasileira alcan\xe7a fato com pena j\xe1 cumprida fora, o art. 8\xba manda atenuar ou computar.")
D.aZk=new B.hq("5","9","A senten\xe7a estrangeira pode produzir efeitos no Brasil quando a lei brasileira tamb\xe9m alcan\xe7a o caso.")
D.aZ4=new B.hq("6","7","Se o lugar do crime \xe9 o estrangeiro, quem decide o alcance da lei brasileira \xe9 o art. 7\xba.")
D.aZ8=new B.hq("7","8","Crime no estrangeiro alcan\xe7ado pelo art. 7\xba pode j\xe1 ter pena cumprida l\xe1 fora, tratada no art. 8\xba.")
D.aZc=new B.hq("7","9","Extraterritorialidade e senten\xe7a estrangeira tratam do mesmo fato julgado ou pun\xedvel fora do Brasil.")
D.aZi=new B.hq("8","9","Pena cumprida e senten\xe7a estrangeira s\xe3o os dois efeitos do julgamento fora do Brasil dentro do pa\xeds.")
D.aZh=new B.hq("10","11","Prazo e fra\xe7\xe3o de pena s\xe3o contas do tempo: o art. 10 conta o prazo e o art. 11 despreza a fra\xe7\xe3o.")
D.aZw=new B.hq("10","16","O arrependimento posterior tem prazo at\xe9 o recebimento da den\xfancia ou da queixa, contado pela regra do art. 10.")
D.aZx=new B.hq("11","14","A redu\xe7\xe3o da tentativa gera fra\xe7\xe3o de pena, e o art. 11 diz quais fra\xe7\xf5es n\xe3o entram na conta.")
D.aZd=new B.hq("11","16","A redu\xe7\xe3o do arrependimento posterior tamb\xe9m passa pela regra das fra\xe7\xf5es n\xe3o comput\xe1veis.")
D.aZb=new B.hq("12","18","As regras gerais do C\xf3digo, como dolo e culpa do art. 18, valem para a lei especial sem disposi\xe7\xe3o diversa.")
D.aZy=new B.hq("13","14","Sem rela\xe7\xe3o de causalidade com o resultado, n\xe3o se fecha o crime consumado do art. 14.")
D.aZu=new B.hq("13","15","Impedir o resultado no arrependimento eficaz corta a imputa\xe7\xe3o que o art. 13 ligaria ao agente.")
D.aZp=new B.hq("13","18","Causa do resultado e dolo ou culpa decidem juntos se o resultado \xe9 imput\xe1vel.")
D.aZr=new B.hq("13","19","Resultado que agrava a pena s\xf3 \xe9 imputado a quem o causou ao menos culposamente.")
D.aZ3=new B.hq("14","15","Desistir na execu\xe7\xe3o ou impedir o resultado separa a tentativa pun\xedvel dos atos j\xe1 praticados.")
D.aZz=new B.hq("14","17","A tentativa do art. 14 n\xe3o se pune quando o crime imposs\xedvel do art. 17 aparece.")
D.aZt=new B.hq("14","18","Consuma\xe7\xe3o e tentativa dependem do dolo ou da culpa com que o agente atuou.")
D.aZ2=new B.hq("15","16","Desist\xeancia e arrependimento eficaz v\xeam antes do resultado, arrependimento posterior vem depois dele.")
D.aZ1=new B.hq("16","20","Reparar o dano reduz a pena, mas erro sobre elemento do tipo pode excluir o dolo antes disso.")
D.aZm=new B.hq("17","20","Meio ineficaz, objeto impr\xf3prio e erro sobre elemento do tipo s\xe3o caminhos diferentes para n\xe3o punir como crime consumado.")
D.aZl=new B.hq("18","19","O resultado agravante exige ao menos culpa, ligando dolo e culpa do art. 18 \xe0 agrava\xe7\xe3o do art. 19.")
D.aZ6=new B.hq("18","20","Erro sobre elemento do tipo exclui o dolo e pode deixar s\xf3 a culpa, se prevista em lei.")
D.aZs=new B.hq("19","20","Agrava\xe7\xe3o pelo resultado e erro sobre o tipo decidem at\xe9 onde a culpa do agente alcan\xe7a.")
D.ciU=x([D.aZo,D.aZe,D.aZ0,D.aZf,D.aZ7,D.aZ9,D.aZa,D.aZv,D.aZj,D.aZ5,D.aZg,D.aZn,D.aZq,D.aZk,D.aZ4,D.aZ8,D.aZc,D.aZi,D.aZh,D.aZw,D.aZx,D.aZd,D.aZb,D.aZy,D.aZu,D.aZp,D.aZr,D.aZ3,D.aZz,D.aZt,D.aZ2,D.aZ1,D.aZm,D.aZl,D.aZ6,D.aZs],A.K("q<hq>"))
D.dT5=new A.bm("Este mapa mostra como os artigos desta lei ",null,null,C.a3,null,null,null,null,null,null,null)
D.dSY=new A.bm("se citam entre si",null,null,C.a3,null,null,null,null,null,null,C.bi)
D.dU2=new A.bm(". Cada ponto \xe9 um artigo e as setas mostram refer\xeancias cruzadas. Toque em qualquer artigo para ver os detalhes da conex\xe3o.",null,null,C.a3,null,null,null,null,null,null,null)
D.cmv=x([D.dT5,D.dSY,D.dU2],y.R)
D.fnz=new B.anL("Este artigo n\xe3o cita outros dispositivos.",null)
D.cqS=x([D.fnz],y.p)
D.PT=x([],y.d)
D.fnA=new B.anL("Nenhum artigo cita este dispositivo.",null)
D.cwK=x([D.fnA],y.p)
D.dz9=new A.X("Constitui\xe7\xe3o","constituicao")
D.dv6=new A.X("C\xf3digos","codigo")
D.duY=new A.X("Estatutos","estatuto")
D.dA_=new A.X("Leis Especiais","lei-especial")
D.dvf=new A.X("Previdenci\xe1rio","previdenciario")
D.aee=x([D.dz9,D.dv6,D.duY,D.dA_,D.dvf],A.K("q<+(c,c)>"))
D.d97={"1":0,"2":1,"3":2,"4":3,"5":4,"6":5,"7":6,"8":7,"9":8,"10":9,"11":10,"12":11,"13":12,"14":13,"15":14,"16":15,"17":16,"18":17,"19":18,"20":19}
D.Gs=new A.a2(D.d97,["Anterioridade da Lei","Lei penal no tempo","Lei excepcional ou tempor\xe1ria","Tempo do crime","Territorialidade","Lugar do crime","Extraterritorialidade","Pena cumprida no estrangeiro","Efic\xe1cia de senten\xe7a estrangeira","Contagem de prazo","Fra\xe7\xf5es n\xe3o comput\xe1veis da pena","Legisla\xe7\xe3o especial","Rela\xe7\xe3o de causalidade","Crime consumado e tentado","Desist\xeancia volunt\xe1ria e arrependimento eficaz","Arrependimento posterior","Crime imposs\xedvel","Crime doloso e culposo","Agrava\xe7\xe3o pelo resultado","Erro sobre elementos do tipo"],A.K("a2<c,c>"))
D.dOG=new A.ac(24,24,K.a3e,null)
D.dON=new A.ac(32,32,Z.OF,null)
D.dT_=new A.bm(" \xe0 direita. Toque em um artigo ligado para ver o motivo da conex\xe3o.",null,null,C.a3,null,null,null,null,null,null,null)
D.dT9=new A.bm(" faz refer\xeancia direta ao ",null,null,C.a3,null,null,null,null,null,null,null)
D.dTb=new A.bm(", ",null,null,C.a3,null,null,null,null,null,null,null)
D.dTq=new A.bm(" \xe0 esquerda e ",null,null,C.a3,null,null,null,null,null,null,null)
D.dTx=new A.bm("quem cita ele",null,null,C.a3,null,null,null,null,null,null,C.bi)
D.auY=new A.bm("O ",null,null,C.a3,null,null,null,null,null,null,null)
D.dTD=new A.bm("quem ele cita",null,null,C.a3,null,null,null,null,null,null,C.bi)
D.dTM=new A.bm(" menciona o ",null,null,C.a3,null,null,null,null,null,null,null)
D.dTW=new A.bm("Artigo: ",null,null,C.a3,null,null,null,null,null,null,null)
D.dVn=new A.t(!0,C.o,null,null,null,null,16,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aX1=new A.F(0.7019607843137254,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dVZ=new A.t(!0,D.aX1,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Zh=new A.F(0.6,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dWO=new A.t(!0,D.Zh,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXC=new A.t(!0,C.a2,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.aSS=new A.F(0.6,0.9921568627450981,0.8784313725490196,0.2784313725490196,C.p)
D.dXZ=new A.t(!0,C.a4,D.aSS,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.Z0=new A.F(0.8,0.9803921568627451,0.9803921568627451,0.9803921568627451,C.p)
D.dYZ=new A.t(!0,D.Z0,null,null,null,null,12,null,null,null,null,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1i=new A.t(!0,D.Zh,null,null,null,null,12,null,C.bx,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWe=new A.t(!0,D.Z0,null,null,null,null,14,C.q,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e80=new A.E("Nenhuma conex\xe3o encontrada",null,D.dWe,null,null,null,null,null,null,null,null)
D.eaa=new A.E("Trecho da men\xe7\xe3o:",null,W.pM,null,null,null,null,null,null,null,null)
D.egd=new A.E("\ud83d\udca1 O que isso significa?",null,A5.Ij,null,null,null,null,null,null,null,null)
D.ejT=new A.E("Log de atividade",null,Q.awX,null,null,null,null,null,null,null,null)
D.elj=new A.E("Gera\xe7\xe3o restrita a conta administrativa, igual ao acesso pelas Fun\xe7\xf5es do admin em Estudos Jur\xeddicos.",null,C.by,null,null,null,null,null,null,null,null)
D.fgY=new B.afh("Gerar Explica\xe7\xf5es (IA)","IA gera explica\xe7\xf5es artigo por artigo",null,null)
D.AZ=new B.ahz(0,"pan")
D.Jb=new B.ahz(1,"scale")
D.fjS=new B.ahz(2,"rotate")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"f0Y","eji",()=>A.T("art(?:igo)?\\.?\\s*(\\d+[\\.\\d]*(?:-[A-Z])?(?:\xba|\xb0)?)",!1,!1,!1,!1))
x($,"eVi","dNU",()=>{var w=A.FP(D.b6O)
return new B.avc(B.eNa(),B.eNb(),B.eNc(),B.eNd(),w)})})()};
(a=>{a["Sie+sdK/IeISwO41/P6W09+mqx8="]=a.current})($__dart_deferred_initializers__);