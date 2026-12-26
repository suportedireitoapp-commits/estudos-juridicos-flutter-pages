((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,A2,A3,A4,A5,G,H,K,A6,A7,Q,A8,F,E,A9,Aa,N,B={
eax(d){var w=d.b,v="audiobook:"+d.a
return w===0?v:v+":trecho-"+D.b.aP(D.m.p(w+1),2,"0")},
f3X(d){var w=A.amg.h(0,d)
return w==null?A.adj:w},
aj:function aj(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.e=g
_.f=h
_.r=i
_.w=j},
esT(d){var w,v
for(w=0;w<47;++w){v=A.vn[w]
if(v.b===d)return v}return null},
fh:function fh(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.e=g
_.f=h},
dMQ(d){return B.eTV(d)},
eTV(d){var w=0,v=C.m(x.T),u,t
var $async$dMQ=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:w=3
return C.b(C.Vm(C.dh(d,0,null),null).aH(0,D.bf),$async$dMQ)
case 3:t=f
if(t.b!==200){u=null
w=1
break}u=D.aY.a88(0,t.w,!0)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$dMQ,v)},
eqs(d){var w,v,u,t=null,s=D.b.q(d),r=C.a5(s,",",".").split(":")
if(r.length!==3)return t
w=C.bb(r[0],t)
v=C.bb(r[1],t)
u=C.v8(r[2])
if(w==null||v==null||u==null)return t
return w*3600+v*60+u},
esX(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.a([],x.v),j=C.a5(d,"\r\n","\n"),i=D.b.dv(C.a5(j,"\r","\n"),C.U("\\n\\s*\\n",!0,!1,!1,!1)),h=C.U("(\\d{1,2}:\\d{2}:\\d{2}[,.]\\d{1,3})\\s*-->\\s*(\\d{1,2}:\\d{2}:\\d{2}[,.]\\d{1,3})",!0,!1,!1,!1)
for(j=i.length,w=x.s,v=x.e,u=0;u<i.length;i.length===j||(0,C.J)(i),++u){t=new C.ab(C.a(i[u].split("\n"),w),new B.dYK(),v).bK(0,new B.dYL())
s=C.I(t,t.$ti.i("L.E"))
if(s.length===0)continue
q=null
p=0
for(;;){if(!(p<s.length)){r=-1
break}q=h.br(s[p])
if(q!=null){r=p
break}++p}if(q==null||r<0)continue
t=q.b
o=t[1]
o.toString
n=B.eqs(o)
t=t[2]
t.toString
m=B.eqs(t)
if(n==null||m==null||m<n)continue
t=D.c.a5(D.c.ft(s,r+1)," ")
o=C.U("<[^>]+>",!0,!1,!1,!1)
t=C.a5(t,o,"")
o=C.U("\\s+",!0,!1,!1,!1)
l=D.b.q(C.a5(t,o," "))
if(l.length===0)continue
k.push(new B.f(n,l))}D.c.bh(k,new B.dYM())
return k},
eCk(d,e){var w,v
if(d.length===0)return C.dC(A.rD,x.A)
w=$.e3F.h(0,d)
if(w!=null)return C.dC(w,x.A)
v=$.e3E.h(0,d)
if(v==null){v=B.a7c(d,e).fz(new B.bcK(d))
$.e3E.n(0,d,v)}return v},
a7c(d,e){return B.eCj(d,e)},
eCj(d,e){var w=0,v=C.m(x.A),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$a7c=C.i(function(f,a0){if(f===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=null
t=4
w=7
return C.b(C.bj(),$async$a7c)
case 7:j=a0
m=j
l=D.cU.bL(d)
l=D.x7.gk7().bL(l)
r=C.bh(J.w(m.a,"legenda_srt_v1_"+l))
if(r!=null){q=D.b.cc(r,"\n")
p=q<0?null:C.bb(D.b.a_(r,0,q),null)
if(p!=null&&Date.now()-p<6048e5){o=B.esX(D.b.aC(r,q+1))
if(J.aq(o)!==0){$.e3F.n(0,d,o)
u=o
w=1
break}}}t=2
w=6
break
case 4:t=3
i=s.pop()
w=6
break
case 3:w=2
break
case 6:n=null
t=9
w=12
return C.b(B.dMQ(d),$async$a7c)
case 12:n=a0
t=2
w=11
break
case 9:t=8
h=s.pop()
n=null
w=11
break
case 8:w=2
break
case 11:if(n==null||D.b.q(n).length===0){u=A.rD
w=1
break}o=B.esX(n)
if(o.length===0){u=A.rD
w=1
break}$.e3F.n(0,d,o)
w=j!=null&&n.length<=4e5?13:14
break
case 13:t=16
m=j
l=D.cU.bL(d)
w=19
return C.b(m.aW("String","legenda_srt_v1_"+D.x7.gk7().bL(l),""+Date.now()+"\n"+n),$async$a7c)
case 19:t=2
w=18
break
case 16:t=15
g=s.pop()
w=18
break
case 15:w=2
break
case 18:case 14:u=o
w=1
break
case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$a7c,v)},
dYK:function dYK(){},
dYL:function dYL(){},
dYM:function dYM(){},
bcK:function bcK(d){this.a=d},
f:function f(d,e){this.a=d
this.c=e},
f8H(d){var w
if(!D.b.S(d,"audiobook:"))return null
w=D.b.aC(d,10)
if(w.length===0)return null
return D.c.gN(w.split(":"))},
b6f(){var w=0,v=C.m(x.J),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$b6f=C.i(function(b5,b6){if(b5===1){s.push(b6)
w=t}for(;;)switch(w){case 0:b1=F.b4W()
b2=F.dRM()
if(b1==null||b2==null){u=A.Oe
w=1
break}t=4
w=7
return C.b(b1.a3("audiobooks_progresso").aB(0,"slug,favorito,percentual,plays,segundos_ouvidos,ultimo_play_em").ab("user_id",b2).q5(0,"ultimo_play_em",!1,!1).bH(100),$async$b6f)
case 7:r=b6
a3=x.N
q=C.as(a3)
p=C.a([],x.s)
a4=x.i
o=C.K(a3,a4)
n=C.K(a3,x.S)
m=C.K(a3,a4)
for(a4=J.ag(r),a5=x.f,a6=x.z;a4.t();){l=a4.gC(a4)
k=C.bX(a5.a(l),a3,a6)
j=C.n(J.w(k,"slug"))
if(J.D(J.w(k,"favorito"),!0))J.bf(q,j)
if(J.w(k,"ultimo_play_em")!=null)J.bf(p,j)
a7=C.c9(J.w(k,"percentual"))
a8=a7==null?null:a7
i=a8==null?0:a8
if(i>0)J.bv(o,j,J.VD(i,0,1))
a7=C.c9(J.w(k,"plays"))
a7=a7==null?null:D.k.aa(a7)
if(a7==null)a7=0
J.bv(n,j,a7)
a7=C.c9(J.w(k,"segundos_ouvidos"))
if(a7==null)a7=null
if(a7==null)a7=0
J.bv(m,j,a7)}h=A.QG
t=9
w=12
return C.b(b1.h7("audiobooks_em_alta",C.a6(["p_limite",25],a3,a6),a6),$async$b6f)
case 12:g=b6
f=C.a([],x.Q)
for(a3=J.ag(x.j.a(g));a3.t();){e=a3.gC(a3)
a4=C.n(J.w(a5.a(e),"slug"))
a6=C.c9(J.w(e,"ouvintes"))
a6=a6==null?null:D.k.aa(a6)
if(a6==null)a6=0
a7=C.c9(J.w(e,"plays"))
a7=a7==null?null:D.k.aa(a7)
if(a7==null)a7=0
a9=C.c9(J.w(e,"segundos_ouvidos"))
if(a9==null)a9=null
if(a9==null)a9=0
J.bf(f,new C.aXL([a6,a7,a9,a4]))}h=f
t=4
w=11
break
case 9:t=8
b3=s.pop()
d=C.a3(b3)
a0=C.al(b3)
w=11
break
case 8:w=4
break
case 11:f=h
u=new B.XF(q,p,o,n,m,f,!0)
w=1
break
t=2
w=6
break
case 4:t=3
b4=s.pop()
a1=C.a3(b4)
a2=C.al(b4)
u=A.b9X
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$b6f,v)},
dXN(d,e){return B.f3c(d,e)},
f3c(d,e){var w=0,v=C.m(x.y),u,t=2,s=[],r,q,p,o,n,m
var $async$dXN=C.i(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=F.b4W()
n=F.dRM()
if(o==null||n==null){u=!1
w=1
break}t=4
w=7
return C.b(o.a3("audiobooks_progresso").hC(C.a6(["user_id",n,"slug",d,"favorito",e,"updated_at",new C.aN(Date.now(),0,!1).d4().cd()],x.N,x.K),"user_id,slug"),$async$dXN)
case 7:u=!0
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
r=C.a3(m)
q=C.al(m)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$dXN,v)},
b78(d,e){return B.f8Q(d,e)},
f8Q(a5,a6){var w=0,v=C.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$b78=C.i(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:a2=F.b4W()
a3=F.dRM()
if(a2==null||a3==null){w=1
break}t=4
r=new C.aN(Date.now(),0,!1).d4()
q=C.a([],x.t)
for(i=C.cd(a5,a5.r,C.N(a5).c),h=x.N,g=x.z,f=i.$ti.c;i.t();){e=i.d
p=e==null?f.a(e):e
J.bf(q,C.a6(["user_id",a3,"slug",p,"favorito",!0,"updated_at",r.cd()],h,g))}for(o=0;i=o,f=a6.length,i<f;++o)J.bf(q,C.a6(["user_id",a3,"slug",a6[o],"ultimo_play_em",r.eI(0-6e7*(f-o)).cd(),"updated_at",r.cd()],h,g))
n=q
if(J.aq(n)===0){w=1
break}q=n
i=C.a2(q).i("V<1>")
d=C.I(new C.V(q,new B.e1N(),i),i.i("L.E"))
m=d
q=n
i=C.a2(q).i("V<1>")
a0=C.I(new C.V(q,new B.e1O(),i),i.i("L.E"))
l=a0
w=J.aq(m)!==0?7:8
break
case 7:w=9
return C.b(a2.a3("audiobooks_progresso").hC(m,"user_id,slug"),$async$b78)
case 9:case 8:w=J.aq(l)!==0?10:11
break
case 10:w=12
return C.b(a2.a3("audiobooks_progresso").G2(l,!0,"user_id,slug"),$async$b78)
case 12:case 11:t=2
w=6
break
case 4:t=3
a4=s.pop()
k=C.a3(a4)
j=C.al(a4)
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$b78,v)},
XF:function XF(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
e1N:function e1N(){},
e1O:function e1O(){},
eMu(d,e,f,g){return new B.L5(f,g,e,null)},
eMt(d,e,f,g){return new B.RV(e,g,f,d,null)},
L5:function L5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
b0h:function b0h(d,e,f,g,h,i){var _=this
_.d=d
_.e=""
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.c=_.a=_.at=_.as=_.Q=_.z=null},
d_B:function d_B(d){this.a=d},
d_6:function d_6(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_3:function d_3(d,e){this.a=d
this.b=e},
d_m:function d_m(d){this.a=d},
d_d:function d_d(d){this.a=d},
d_4:function d_4(d){this.a=d},
d_5:function d_5(){},
d_k:function d_k(d){this.a=d},
d_f:function d_f(d,e){this.a=d
this.b=e},
d_e:function d_e(d,e){this.a=d
this.b=e},
d_l:function d_l(d){this.a=d},
d_h:function d_h(d){this.a=d},
d_i:function d_i(d){this.a=d},
d_j:function d_j(d){this.a=d},
d_g:function d_g(d){this.a=d},
d_c:function d_c(d,e){this.a=d
this.b=e},
d_b:function d_b(d,e){this.a=d
this.b=e},
d_2:function d_2(d,e,f){this.a=d
this.b=e
this.c=f},
d_1:function d_1(d,e){this.a=d
this.b=e},
d_7:function d_7(){},
d_8:function d_8(){},
d_9:function d_9(){},
d_a:function d_a(){},
d_s:function d_s(){},
d_t:function d_t(){},
d_u:function d_u(d){this.a=d},
d_v:function d_v(d){this.a=d},
d_x:function d_x(){},
d_w:function d_w(d,e){this.a=d
this.b=e},
d_q:function d_q(d,e){this.a=d
this.b=e},
d_r:function d_r(d,e){this.a=d
this.b=e},
d_z:function d_z(){},
d_y:function d_y(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_o:function d_o(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_n:function d_n(d,e){this.a=d
this.b=e},
d_p:function d_p(d,e){this.a=d
this.b=e},
d_A:function d_A(d){this.a=d},
zO:function zO(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=h
_.r=i},
UF:function UF(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
b0d:function b0d(d,e){var _=this
_.d=$
_.e=d
_.f=""
_.r=e
_.c=_.a=null},
cVW:function cVW(d){this.a=d},
cW3:function cW3(d){this.a=d},
cW4:function cW4(d,e){this.a=d
this.b=e},
cW_:function cW_(d,e){this.a=d
this.b=e},
cW0:function cW0(d){this.a=d},
cVZ:function cVZ(d,e){this.a=d
this.b=e},
cW2:function cW2(d,e,f){this.a=d
this.b=e
this.c=f},
cVX:function cVX(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cW1:function cW1(d,e,f){this.a=d
this.b=e
this.c=f},
cVY:function cVY(d){this.a=d},
RV:function RV(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bTS:function bTS(d,e){this.a=d
this.b=e},
apd:function apd(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.at=o
_.ax=p
_.ay=q
_.ch=r
_.cx=s
_.cy=t
_.db=u
_.dx=v
_.dy=w
_.fr=a0
_.fy=a1
_.go=a2
_.a=a3},
ape:function ape(d){var _=this
_.d=null
_.e=1
_.f=d
_.r=null
_.w=!1
_.x=-1
_.c=_.a=_.ay=_.ax=_.at=_.as=_.Q=_.z=_.y=null},
cWE:function cWE(){},
cWF:function cWF(d,e){this.a=d
this.b=e},
cXk:function cXk(d){this.a=d},
cWP:function cWP(){},
cWD:function cWD(){},
cWO:function cWO(d){this.a=d},
cWH:function cWH(d,e,f){this.a=d
this.b=e
this.c=f},
cWG:function cWG(d,e){this.a=d
this.b=e},
cX5:function cX5(d,e){this.a=d
this.b=e},
cX1:function cX1(){},
cX2:function cX2(){},
cX3:function cX3(){},
cX4:function cX4(){},
cWI:function cWI(){},
cWK:function cWK(){},
cWJ:function cWJ(){},
cWM:function cWM(){},
cWL:function cWL(){},
cWN:function cWN(){},
cWX:function cWX(d){this.a=d},
cWY:function cWY(d){this.a=d},
cWW:function cWW(d){this.a=d},
cWZ:function cWZ(d){this.a=d},
cX0:function cX0(){},
cX_:function cX_(d){this.a=d},
cWT:function cWT(){},
cWU:function cWU(d){this.a=d},
cWV:function cWV(d,e,f){this.a=d
this.b=e
this.c=f},
cWC:function cWC(d,e,f){this.a=d
this.b=e
this.c=f},
cWA:function cWA(d){this.a=d},
cWB:function cWB(d,e,f){this.a=d
this.b=e
this.c=f},
cWy:function cWy(d){this.a=d},
cWx:function cWx(d){this.a=d},
cWz:function cWz(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cWQ:function cWQ(){},
cWR:function cWR(){},
cWS:function cWS(){},
cXa:function cXa(d){this.a=d},
cX9:function cX9(d){this.a=d},
cXb:function cXb(d){this.a=d},
cXc:function cXc(d){this.a=d},
cX8:function cX8(d){this.a=d},
cXd:function cXd(d){this.a=d},
cXe:function cXe(d){this.a=d},
cX7:function cX7(d,e){this.a=d
this.b=e},
cXf:function cXf(d,e){this.a=d
this.b=e},
cX6:function cX6(d){this.a=d},
cXg:function cXg(d){this.a=d},
cXh:function cXh(d){this.a=d},
cXi:function cXi(d){this.a=d},
cXj:function cXj(d){this.a=d},
e2b(d,e){var w=D.m.K(d,1,42),v=D.m.K(e,1,3)
return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audiobooks/dos-delitos-e-das-penas/fundos/capitulo-"+D.b.aP(D.m.p(w),2,"0")+"-momento-"+v+".webp"},
ebF(d,e){if(!D.c.k(A.cUz,d))return""
return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audiobooks/dos-delitos-e-das-penas/fundos/cenas-piloto/"+d+"-momento-"+D.m.K(e,1,3)+".webp"}},A,R,L,Ab,S,O,Ac,T,Ad,Ae,Af,Ag,Ah,Ai,U,Aj,Ak,Al,Am,An,V,W,X,Ao,Ap,Aq,Ar,I,As,At,Y,Z,Au,Av,M,Aw,P,A_,A0,Ax,Ay,Az,A1
J=c[1]
C=c[0]
D=c[2]
A2=c[231]
A3=c[453]
A4=c[468]
A5=c[477]
G=c[271]
H=c[449]
K=c[180]
A6=c[455]
A7=c[437]
Q=c[228]
A8=c[221]
F=c[127]
E=c[450]
A9=c[475]
Aa=c[463]
N=c[474]
B=a.updateHolder(c[48],B)
A=c[448]
R=c[452]
L=c[464]
Ab=c[460]
S=c[97]
O=c[254]
Ac=c[457]
T=c[263]
Ad=c[446]
Ae=c[245]
Af=c[262]
Ag=c[451]
Ah=c[470]
Ai=c[219]
U=c[472]
Aj=c[232]
Ak=c[469]
Al=c[431]
Am=c[306]
An=c[459]
V=c[419]
W=c[462]
X=c[288]
Ao=c[467]
Ap=c[454]
Aq=c[406]
Ar=c[244]
I=c[280]
As=c[235]
At=c[216]
Y=c[473]
Z=c[347]
Au=c[476]
Av=c[465]
M=c[466]
Aw=c[322]
P=c[416]
A_=c[292]
A0=c[458]
Ax=c[478]
Ay=c[456]
Az=c[461]
A1=c[471]
B.aj.prototype={
acM(d){var w=D.m.K(d,1,3)
return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audiobooks/"+this.a+"/fundos/trecho-"+D.b.aP(D.m.p(this.b+1),2,"0")+"-momento-"+w+".webp"},
gnL(){return this.b},
gaq(){return this.c}}
B.fh.prototype={
ga8x(){var w=this.a
return w>=1&&w<=42},
gaq(){return this.c}}
B.f.prototype={}
B.XF.prototype={}
B.L5.prototype={
J(){var w=null,v=C.ix(0,!0,w,w),u=C.a([],x.s)
return new B.b0h(v,D.rT,C.as(x.N),u,new C.cq(D.aX,$.aA()),C.jE(!0,w,!0,!0,w,w,!1))}}
B.b0h.prototype={
gafh(){var w=this.Q
return w==null?this.Q=A.Oe:w},
gaDo(){var w=this.as
return w==null?this.as=C.as(x.N):w},
a1(){this.a7()
$.aM.p1$.push(new B.d_B(this))},
m(){var w=this,v=w.z
if(v!=null)v.V(0)
w.d.m()
v=w.x
v.a4$=$.aA()
v.Y$=0
w.y.m()
w.Z()},
t8(){return this.bm9()},
bm9(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$t8=C.i(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g={}
w=3
return C.b(C.b6m(),$async$t8)
case 3:f=a1
e=x.N
g.a=C.as(e)
p=x.s
g.b=C.a([],p)
t=5
w=8
return C.b(C.bj(),$async$t8)
case 8:q=a1
o=q.fh("audiobooks_favoritos_v1")
if(o==null)o=C.a([],p)
g.a=C.ho(o,C.a2(o).c)
n=q.fh("audiobooks_recentes_v1")
g.b=n==null?C.a([],p):n
t=2
w=7
break
case 5:t=4
d=s.pop()
w=7
break
case 4:w=2
break
case 7:o=g.b
if(o.length===0){p=C.a([],p)
for(o=J.S(f),l=0;l<25;++l){k=D.lA[l].a
j=o.h(f,k)
if((j==null?0:j)>0)p.push(k)}g.b=p}else p=o
w=9
return C.b(B.b78(g.a,p),$async$t8)
case 9:w=10
return C.b(B.b6f(),$async$t8)
case 10:i=a1
if(i.r){p=C.cw(g.a,e)
p.v(0,i.a)
g.a=p
p=i.b
e=C.I(p,e)
for(o=g.b,k=o.length,l=0;l<o.length;o.length===k||(0,C.J)(o),++l){h=o[l]
if(!D.c.k(p,h))e.push(h)}g.b=C.bV(e,0,C.cu(25,"count",x.S),C.a2(e).c).bv(0)
J.em(f,i.c)}if(r.c==null){w=1
break}e=r.at
if(e!==!0){for(e=r.gaDo(),e=C.cd(e,e.r,C.N(e).c),p=e.$ti.c;e.t();){o=e.d
if(o==null)o=p.a(o)
if(!g.a.I(0,o))g.a.E(0,o)}r.gaDo().a9(0)
r.at=!0}r.l(new B.d_6(g,r,f,i))
case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$t8,v)},
BQ(d){return this.bg0(d)},
bg0(d){var w=0,v=C.m(x.H),u=1,t=[],s=this,r,q,p,o
var $async$BQ=C.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new B.d_3(s,d))
B.dXN(d,s.r.k(0,d))
u=3
w=6
return C.b(C.bj(),$async$BQ)
case 6:r=f
q=s.r
q=C.I(q,C.N(q).c)
w=7
return C.b(r.aW("StringList","audiobooks_favoritos_v1",q),$async$BQ)
case 7:u=1
w=5
break
case 3:u=2
o=t.pop()
w=5
break
case 2:w=1
break
case 5:return C.k(null,v)
case 1:return C.j(t.at(-1),v)}})
return C.l($async$BQ,v)},
Df(d){return this.bOA(d)},
bOA(d){var w=0,v=C.m(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$Df=C.i(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:p=C.a([d],x.s)
o=s.w
D.c.v(p,new C.V(o,new B.d_m(d),C.a2(o).i("V<1>")))
s.w=C.bV(p,0,C.cu(25,"count",x.S),x.N).bv(0)
u=3
w=6
return C.b(C.bj(),$async$Df)
case 6:r=f
w=7
return C.b(r.aW("StringList","audiobooks_recentes_v1",s.w),$async$Df)
case 7:u=1
w=5
break
case 3:u=2
n=t.pop()
w=5
break
case 2:w=1
break
case 5:return C.k(null,v)
case 1:return C.j(t.at(-1),v)}})
return C.l($async$Df,v)},
Sw(d){var w,v,u,t=this.a.d.gfe()
t=t==null?null:t.a
w=d.a
if(t==="audiobook:"+w){t=this.a.d
v=t.at
u=v==null?null:D.m.ai(v.a,1000)
if(u==null)u=0
if(u>0)return D.k.K(D.m.ai(t.as.a,1000)/u,0,1)}t=J.w(this.f,w)
return t==null?0:t},
bii(){var w,v,u=C.a5k(D.b.q(this.e)),t=C.a([],x.g)
for(w=0;w<25;++w)t.push(new C.W(w,D.lA[w]))
if(u.length===0)return t
v=x.V
t=C.I(new C.V(t,new B.d_d(u),v),v.i("L.E"))
return t},
blt(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=C.a5k(D.b.q(this.e))
if(h.length<2)return A.cAL
w=new B.d_4(h)
v=C.a([],x.P)
for(u=x.I,t=0;t<25;++t){s=D.lA[t]
r=s.a
if(r==="dos-delitos-e-das-penas"){q=C.a([],u)
for(r="audiobook:"+r+":",p=s.b,o=0;o<47;++o){n=A.vn[o]
q.push(new G.jl(r+n.b,n.c,p,y.i+n.f,D.eC,P.eJ,i,H.f8,i,i,i,i,D.eO,D.et,i,i,i,i,!1,i,i,!0,!1))}for(m=0;m<47;++m){n=A.vn[m]
r=n.c
if(w.$1(r))v.push(new C.a3u([n.e,q,m,s,r]))}}else if(r==="o-caso-dos-exploradores-de-cavernas"){r=C.a([],u)
for(q=s.b,o=0;o<10;++o){n=E.mA[o]
r.push(new G.jl("audiobook-imersivo:exploradores-cavernas:"+n.a,n.b,q,n.f,D.eC,P.eJ,i,H.f8,i,i,i,i,D.eO,D.et,i,i,i,i,!1,i,i,!0,!1))}for(m=0;m<10;++m){n=E.mA[m]
q=n.b
if(w.$1(q+" "+n.c))v.push(new C.a3u(["",r,m,s,q]))}}else{r=A.amg.h(0,r)
if(r==null)r=A.adj
q=C.a2(r).i("V<1>")
l=C.I(new C.V(r,new B.d_5(),q),q.i("L.E"))
r=C.a([],u)
for(q=l.length,p=s.b,o=0;o<l.length;l.length===q||(0,C.J)(l),++o){n=l[o]
k=n.b
j="audiobook:"+n.a
k=k===0?j:j+":trecho-"+D.b.aP(D.m.p(k+1),2,"0")
r.push(new G.jl(k,n.c,p,y.k+n.f,D.eC,P.eJ,i,H.f8,i,i,i,i,D.eO,D.et,i,i,i,i,!1,i,i,!0,!1))}for(m=0;m<l.length;++m)if(w.$1(l[m].c)){q=l[m]
v.push(new C.a3u([q.e,r,m,s,q.c]))}}if(v.length>=30)break}return C.bV(v,0,C.cu(30,"count",x.S),x.L).bv(0)},
a5L(d){var w=0,v=C.m(x.H),u=this,t
var $async$a5L=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:t=d.a
u.Df(t[3].a)
u.a.d.aZi(t[1],t[2])
t=u.c
w=t!=null?2:3
break
case 2:w=4
return C.b(C.xA(t,null,null,u.a.d),$async$a5L)
case 4:case 3:return C.k(null,v)}})
return C.l($async$a5L,v)},
bKF(){var w=this,v=w.e.length===0?Ae.a4P(new B.d_g(w),new B.d_h(w),new B.d_i(w),new B.d_j(w)):Ag.ad6
return Af.JS(v,w.x,w.y,"Buscar obra, autor ou cap\xedtulo","Busca s\xf3 dos Audiobooks, cap\xedtulo tocado toca play direto","audiobooks",D.eC,D.Ls,"Grandes obras do Direito narradas cap\xedtulo por cap\xedtulo.","assets/images/audiobooks-painel.webp",new B.d_k(w),new B.d_l(w),!1,"Audiobooks","Cl\xe1ssicos para ouvir")},
tw(d){var w,v
for(w=0;w<25;++w){v=D.lA[w]
if(v.a===d)return v}return null},
a2H(d,e){var w=this
return new B.zO(d.b,e,new B.d_b(w,d),w.Sw(d),w.r.k(0,d.a),new B.d_c(w,d))},
a_l(d){var w,v={}
v.a=v.b=null
switch(d){case"favoritos":w=A.dEf
break
case"recentes":w=R.asU
break
case"alta":w=R.asP
break
default:w=A.dFG
break}v.b=w.a
v.a=w.b
w=this.c
w.toString
C.af(w,!1).al(C.mZ(new B.d_2(v,this,d),x.H))},
bih(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=J.bM(J.hI(l.f),new B.d_7()),j=k.gD(k)
k=J.bM(J.hI(l.f),new B.d_8())
w=k.gD(k)
k=l.gafh().d
v=J.kI(k.geN(k),0,new B.d_9())
k=l.gafh().e
u=D.k.a6(J.kI(k.geN(k),0,new B.d_a())/60)
k=x.l
switch(d){case"favoritos":k=C.a([],k)
for(t=l.r,t=C.cd(t,t.r,C.N(t).c),s=t.$ti.c;t.t();){r=t.d
if(r==null)r=s.a(r)
if(l.tw(r)!=null){q=l.tw(r)
q.toString
k.push(l.a2H(q,l.tw(r).r+" \xb7 "+l.tw(r).c))}}k=new C.aJ("Guardados na sua conta, em qualquer aparelho.",k,"Nenhum audiobook favoritado ainda. Toque no cora\xe7\xe3o de uma obra para guardar na sua conta.")
break
case"recentes":k=C.a([],k)
for(t=l.w,s=t.length,p=0;p<t.length;t.length===s||(0,C.J)(t),++p){o=t[p]
if(l.tw(o)!=null){r=l.tw(o)
r.toString
q=J.w(l.f,o)
if((q==null?0:q)>0){q=J.w(l.f,o)
q.toString
q=""+D.k.a6(q*100)+"% deste \xe1udio \xb7 continuar"}else q="Continuar ouvindo"
k.push(l.a2H(r,q))}}k=new C.aJ("O que voc\xea ouviu por \xfaltimo, salvo na sua conta.",k,"Nada ouvido ainda. Comece por Em Alta e o recente aparece aqui.")
break
case"alta":k=C.a([],k)
for(t=l.gafh().f,s=t.length,p=0;p<t.length;t.length===s||(0,C.J)(t),++p){r=t[p].a
if(l.tw(r[3])!=null){q=l.tw(r[3])
q.toString
k.push(l.a2H(q,""+r[1]+" plays \xb7 "+r[0]+" ouvintes \xb7 "+D.k.a6(r[2]/60)+" min ouvidos"))}}k=new C.aJ("Soma de todos os usu\xe1rios: plays e tempo ouvido de todo mundo, sem mostrar quem ouviu.",k,"Ainda sem plays registrados de todos os usu\xe1rios. Assim que as pessoas ouvirem, o Em Alta nasce da soma real.")
break
default:t=l.r.a
k=C.a([],k)
for(s=l.w,r=s.length,p=0;p<s.length;s.length===r||(0,C.J)(s),++p){o=s[p]
if(l.tw(o)!=null){q=J.w(l.f,o)
q=(q==null?0:q)>0}else q=!1
if(q){q=l.tw(o)
q.toString
n=J.w(l.f,o)
n.toString
n=D.k.a6(n*100)
m=l.Q
m=(m==null?l.Q=A.Oe:m).d.h(0,o)
if(m==null)m=0
k.push(l.a2H(q,""+n+"% deste \xe1udio \xb7 "+m+" plays"))}}k=new C.aJ("Salvo na sua conta: "+j+" iniciados, "+w+" conclu\xeddos, "+t+" favoritos, "+C.n(v)+" plays e "+u+" min ouvidos, de 25 audiobooks no cat\xe1logo.",k,"Nenhum audiobook iniciado ainda. Seu desempenho aparece aqui e fica salvo na sua conta.")
break}return k},
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.bii(),l=D.b.q(o.e).length>=2?o.blt():D.d5,k=C.ad(d,D.X,x.w).w.a.a>=1024?32:16,j=C.bO(d,D.bq)
j=j==null?n:j.gbU()
w=D.k.K((j==null?D.aM:j).b1(0,1),1,1.3)
j=J.bM(J.hI(o.f),new B.d_s())
v=j.gD(j)
j=J.bM(J.hI(o.f),new B.d_t())
u=j.gD(j)
j=o.d
t=o.bKF()
s=o.e.length===0?"25 audiobooks":""+m.length+" de 25 audiobooks"
r=x.p
s=C.a([new I.dm(t,n),new I.dm(new C.B(new C.P(k,10,k,12),new T.ox("Todos os audiobooks",s,D.d1,D.eC,n),n),n)],r)
if(o.e.length===0){t=o.at
t=t===!0}else t=!1
if(t){t=u/25
q=D.k.a6(t*100)
s.push(new I.dm(new C.B(new C.P(k,0,k,14),Ai.ZS(A.fmK,D.eC,t,n,q,""+u+" de 25 conclu\xeddos \xb7 "+v+" iniciados"),n),n))}if(o.e.length===0){t=o.at
t=t===!0}else t=!1
if(t){t=C.a([A2.bdX(u,6,A3.xS,Ap.dT,25,"Audiobooks conclu\xeddos",n,40),D.z,Aj.awQ(v,5)],r)
if(D.c.aN(m,new B.d_u(o))){q=C.a([],x.Y)
for(p=C.a2(m).i("V<1>"),p=C.k8(new C.V(m,new B.d_v(o),p),8,p.i("L.E")),p=new C.Ci(J.ag(p.a),p.b,C.N(p).i("Ci<1>"));p.t();)q.push(new S.Yw(p.gC(0).b.b,D.eC))
D.c.v(t,C.a([D.z,S.elz(240,q,"Audiobooks terminados")],r))}s.push(new I.dm(new C.B(new C.P(k,0,k,14),C.x(t,D.i,n,D.d,D.e,0,D.j),n),n))}t=l.length
if(t!==0)s.push(new C.iJ(new C.P(k,0,k,18),Q.KN(new B.d_w(o,l),t+1,n,new B.d_x()),n))
t=m.length
if(t===0&&l.length===0)s.push(new I.dm(new C.B(A6.yv,C.d("Nenhum audiobook ou cap\xedtulo com esse nome.",n,n,n,n,n,A7.j9,D.I,n,n),n),n))
else s.push(new C.iJ(new C.P(k,0,k,24),Q.KN(new B.d_y(o,m,172*w,k),t,A.fek,new B.d_z()),n))
return C.bD(n,D.L,new C.aK(D.Q,n,D.Y,D.t,C.a([I.oc(n,j,D.ep,n,s),As.HW("audiobooks",D.eC,320,new B.d_A(o),n,"Buscar obra, autor ou cap\xedtulo",j),At.a72(A.fey,D.jm,24,j)],r),n),n,n,A.feB)}}
B.zO.prototype={
gaq(){return this.a}}
B.UF.prototype={
J(){return new B.b0d(new C.cq(D.aX,$.aA()),C.K(x.N,x.y))},
hg(){return this.f.$0()},
gaq(){return this.d}}
B.b0d.prototype={
a1(){this.a7()
this.d=this.a.hg()},
m(){var w=this.e
w.a4$=$.aA()
w.Y$=0
this.Z()},
ayD(d){var w={}
w.a=d.toLowerCase()
Ay.mL.ar(0,new B.cVW(w))
return D.b.q(w.a)},
A(d){var w,v=null,u=C.ad(d,D.X,x.w).w.a.a>=1024?32:16,t=this.a,s=t.c,r=x.O
t=C.eS(v,D.L,v,v,v,v,D.nV,C.f5(new C.z("audiobooks-atalho-voltar-"+s,r),new B.cW3(d)),64,v,C.F(C.a([C.am(t.e,D.eC,v,v,v,24),D.ah,C.a1(C.d(t.d,v,1,D.x,v,v,Ac.J6,v,v,v),1)],x.p),D.i,v,D.d,D.e,0,v),v)
w=this.d
w===$&&C.e()
return C.bD(t,D.L,C.tm(new B.cW4(this,u),w,x._),v,v,new C.z("tela-atalho-audiobooks-"+s,r))}}
B.RV.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.c,k=l.a,j=B.f3X(k),i=l.b,h=n.e,g=h==null,f=g?m:h.d.length!==0
f=f===!0?h.d:l.r
w=g?m:D.b.q(h.z).length!==0
if(w===!0)w=D.b.q(h.z)
else{w=l.w
w=w.length!==0?w:"Audiobook completo para ouvir com calma, cap\xedtulo por cap\xedtulo, sem sair da obra."}v=l.e
u=j.length
t=u!==0
s=t?""+u+" trechos":""+l.d+" cap\xedtulos"
r=l.c
s=C.a([s,r],x.s)
q=l.x
u=t?u:l.d
t=k==="dos-delitos-e-das-penas"
D.Ry.h(0,k)
p=t?A.d1o:A.d6h
o=l.f
o=o.length===0?"":y.k+o
if(q.length!==0)g=q
else{g=g?m:h.f.length!==0
g=g===!0?h.f:m}return new B.apd(A.feJ,"AUDIOBOOK",i,f,w,"Come\xe7a em",v,s,D.eC,E.Pb,G.oY(new B.bTS(n,l),m,g,D.eC,H.f8,m,m,!1,m,m,D.d1,"audiobook:"+k,!1,!0,m,m,m,"Audiobook \xb7 "+v+" \xb7 "+r,D.et,i,D.eO,m,o),n.d,h,q,n.f,u,v,t,t,D.u,p,j,m,m)}}
B.apd.prototype={
J(){return new B.ape(D.Z)},
gaq(){return this.e}}
B.ape.prototype={
gSY(){var w=this.y
return w==null?this.y=C.ix(0,!0,null,null):w},
gaAn(){var w=this.z
return w==null?this.z=C.K(x.S,x.U):w},
gaja(){var w=this.at
return w==null?A.rD:w},
gI0(){var w=this.a.at.gfe()
w=w==null?null:w.a
return w===this.a.as.a},
gqI(){var w,v=null,u=this.a
if(!u.dx)return v
u=u.at.gfe()
w=u==null?v:u.a
if(w==null)return v
if(w===this.a.as.a)return B.esT("apresentacao-do-livro")
if(D.b.S(w,"audiobook:dos-delitos-e-das-penas:"))return B.esT(D.b.aC(w,34))
return v},
gaj3(){var w,v,u,t,s,r,q=null,p=this.a
if(p.fy.length===0)return q
p=p.at.gfe()
w=p==null?q:p.a
if(w==null)return q
for(p=this.a.fy,v=p.length,u=0;u<v;++u){t=p[u]
s=t.b
r="audiobook:"+t.a
if((s===0?r:r+":trecho-"+D.b.aP(D.m.p(s+1),2,"0"))===w)return t}return q},
gvN(){return this.gI0()||this.gqI()!=null||this.gaj3()!=null},
gIC(){var w=this.gaj3()
if(w==null){w=this.a.fy
w=w.length===0?null:D.c.gN(w)}return w},
gaGY(){var w,v=this,u=v.a
if(u.fy.length!==0)return v.gaja()
u=u.fr
if(u.gae(u))return A.rD
u=v.gqI()
w=u==null?null:u.b
if(w==null)w="apresentacao-do-livro"
u=v.a.fr.h(0,w)
return u==null?A.rD:u},
Ht(){var w=0,v=C.m(x.H),u,t=this,s,r,q,p
var $async$Ht=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:p=t.gIC()
if(p==null){w=1
break}s=y.k+p.r
r=t.ax
if(s===(r==null?"":r))if(!J.ch(t.gaja())){r=t.ay
r=r===!0}else r=!0
else r=!1
if(r){w=1
break}t.ax=s
t.at=A.rD
r=t.ay=!0
if(t.c!=null)t.l(new B.cWE())
w=3
return C.b(B.eCk(s,t.a.go),$async$Ht)
case 3:q=e
if(t.c!=null){r=t.ax
r=s!==(r==null?"":r)}if(r){w=1
break}t.l(new B.cWF(t,q))
case 1:return C.k(u,v)}})
return C.l($async$Ht,v)},
a1(){var w,v=this
v.a7()
w=v.gqI()
w=w==null?null:D.m.K(w.a,1,42)
v.e=w==null?1:w
v.a.at.aj(0,v.gaxY())
$.aM.p1$.push(new B.cXk(v))},
Iu(){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$Iu=C.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:h=D.Z
t=4
w=7
return C.b(C.bj(),$async$Iu)
case 7:q=e
n=r.a.as
m=C.U("[^a-zA-Z0-9]+",!0,!1,!1,!1)
n=C.a5(n.a,m,"_")
l=C.eE(J.w(q.a,"audio_inicio_"+n+"_posicao_ms"))
p=l==null?0:l
n=r.a.as
m=C.U("[^a-zA-Z0-9]+",!0,!1,!1,!1)
n=C.a5(n.a,m,"_")
k=C.eE(J.w(q.a,"audio_inicio_"+n+"_duracao_ms"))
o=k==null?0:k
if(p>0&&o>0){j=r.f=C.cI(0,0,p,0,0)
r.r=C.cI(0,0,o,0,0)
h=p>=o-5000?D.Z:j}t=2
w=6
break
case 4:t=3
g=s.pop()
w=6
break
case 3:w=2
break
case 6:r.w=!0
if(r.c==null){w=1
break}r.l(new B.cWP())
w=!r.gvN()?8:9
break
case 8:n=r.a
m=n.at
if(n.dx)n=r.aDy()
else n=n.fy.length!==0?r.aDx():C.a([n.as],x.I)
w=10
return C.b(m.chf(n,h),$async$Iu)
case 10:case 9:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$Iu,v)},
qQ(d){return this.bR_(d)},
bQY(){return this.qQ(!1)},
bR_(d){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$qQ=C.i(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:h=r.a.at.gfe()
if(!r.w||h==null||!r.gvN()){w=1
break}n=r.a.at
q=D.m.ai(n.as.a,1000)
n=n.at
m=n==null?null:D.m.ai(n.a,1000)
p=m==null?0:m
if(q<0||p<=0){w=1
break}if(!d&&Math.abs(q-r.x)<5000){w=1
break}n=r.x
l=n<0?0:D.k.K(q-n,0,3e4)
r.x=q
k=B.f8H(h.a)
if(k!=null){n=r.a.at
j=n.as
n=n.at
if(n==null)n=D.Z
F.b71(n,C.cI(0,0,l,0,0),j,k)}if(r.gI0()){n=r.a.at
r.f=n.as
r.r=n.at}t=4
w=7
return C.b(C.bj(),$async$qQ)
case 7:o=f
n=h.a
j=C.U("[^a-zA-Z0-9]+",!0,!1,!1,!1)
w=8
return C.b(o.aW("Int","audio_inicio_"+C.a5(n,j,"_")+"_posicao_ms",q),$async$qQ)
case 8:n=h.a
j=C.U("[^a-zA-Z0-9]+",!0,!1,!1,!1)
w=9
return C.b(o.aW("Int","audio_inicio_"+C.a5(n,j,"_")+"_duracao_ms",p),$async$qQ)
case 9:t=2
w=6
break
case 4:t=3
g=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$qQ,v)},
bgI(){var w,v,u,t=this
if(t.c==null)return
w=t.gqI()
if(w!=null&&D.m.K(w.a,1,42)!==t.e){t.e=D.m.K(w.a,1,42)
t.Sp()}if(t.a.fy.length!==0){v=t.gIC()
v=v==null?null:y.k+v.r
u=t.ax
v=v!==(u==null?"":u)}else v=!1
if(v){t.Sp()
t.Ht()}t.l(new B.cWD())
if(t.gR1()!==t.Q)t.bmO()
t.bQY()},
gR1(){var w,v,u=this.gaj3()
if(u!=null)return u.b
w=this.gqI()
if(w==null)return 0
v=D.c.kv(A.vn,new B.cWO(w))
return v<0?0:v},
a0c(d,e){this.Q=this.gR1()
$.aM.p1$.push(new B.cWH(this,e,d))},
bmO(){return this.a0c(!0,!1)},
bmP(d){return this.a0c(d,!1)},
aDy(){var w,v,u,t,s=null,r=C.a([],x.I)
for(w=0;w<47;++w){v=A.vn[w]
u=v.b
t=this.a
if(u==="apresentacao-do-livro")r.push(t.as)
else{t=t.as
r.push(new G.jl("audiobook:dos-delitos-e-das-penas:"+u,v.c,"Dos Delitos e das Penas",y.i+v.f,D.eC,D.d1,s,H.f8,s,t.y,t.z,t.Q,D.eO,D.et,s,s,s,s,!1,s,s,!0,!1))}}return r},
zv(d,e){return this.bVE(d,e)},
bVE(a0,a1){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$zv=C.i(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:r.l(new B.cX5(r,a0))
r.Sp()
j=r.a.at.gfe()
j=j==null?null:j.a
i=a0.b
h=i==="apresentacao-do-livro"
w=j===(h?"audiobook:dos-delitos-e-das-penas":"audiobook:dos-delitos-e-das-penas:"+i)?3:4
break
case 3:w=5
return C.b(r.a.at.kq(),$async$zv)
case 5:w=6
return C.b(r.qQ(!0),$async$zv)
case 6:w=1
break
case 4:q=D.Z
t=8
w=11
return C.b(C.bj(),$async$zv)
case 11:p=a3
o=h?"audiobook:dos-delitos-e-das-penas":"audiobook:dos-delitos-e-das-penas:"+i
j=C.U("[^a-zA-Z0-9]+",!0,!1,!1,!1)
j=C.a5(o,j,"_")
g=C.eE(J.w(p.a,"audio_inicio_"+j+"_posicao_ms"))
n=g==null?0:g
j=C.U("[^a-zA-Z0-9]+",!0,!1,!1,!1)
j=C.a5(o,j,"_")
f=C.eE(J.w(p.a,"audio_inicio_"+j+"_duracao_ms"))
m=f==null?0:f
if(n>0&&m>0&&n<m-5000)q=C.cI(0,0,n,0,0)
t=2
w=10
break
case 8:t=7
d=s.pop()
l=C.a3(d)
k=C.al(d)
w=10
break
case 7:w=2
break
case 10:w=12
return C.b(r.a.at.uV(r.aDy(),a1,q),$async$zv)
case 12:case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$zv,v)},
aDx(){var w,v,u,t,s,r,q,p=null,o=C.a([],x.I)
for(w=this.a.fy,v=w.length,u=0;u<v;++u){t=w[u]
s=t.b
if(s===0)o.push(this.a.as)
else{s=D.b.aP(D.m.p(s+1),2,"0")
r=this.a
q=r.e
r=r.as
o.push(new G.jl("audiobook:"+t.a+":trecho-"+s,t.c,q,y.k+t.f,D.eC,D.d1,p,H.f8,p,r.y,r.z,r.Q,D.eO,D.et,p,p,p,p,!1,p,p,!0,!1))}}return o},
y8(d){return this.bVC(d)},
bVC(d){var w=0,v=C.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$y8=C.i(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:g=r.a.at.gfe()
g=g==null?null:g.a
w=g===B.eax(d)?3:4
break
case 3:w=5
return C.b(r.a.at.kq(),$async$y8)
case 5:w=6
return C.b(r.qQ(!0),$async$y8)
case 6:w=1
break
case 4:q=D.Z
t=8
w=11
return C.b(C.bj(),$async$y8)
case 11:p=a0
o=B.eax(d)
g=C.U("[^a-zA-Z0-9]+",!0,!1,!1,!1)
g=C.a5(o,g,"_")
j=C.eE(J.w(p.a,"audio_inicio_"+g+"_posicao_ms"))
n=j==null?0:j
g=C.U("[^a-zA-Z0-9]+",!0,!1,!1,!1)
g=C.a5(o,g,"_")
i=C.eE(J.w(p.a,"audio_inicio_"+g+"_duracao_ms"))
m=i==null?0:i
if(n>0&&m>0&&n<m-5000)q=C.cI(0,0,n,0,0)
t=2
w=10
break
case 8:t=7
f=s.pop()
l=C.a3(f)
k=C.al(f)
w=10
break
case 7:w=2
break
case 10:w=12
return C.b(r.a.at.uV(r.aDx(),d.b,q),$async$y8)
case 12:r.Sp()
r.Ht()
case 1:return C.k(u,v)
case 2:return C.j(s.at(-1),v)}})
return C.l($async$y8,v)},
m(){var w,v=this
v.qQ(!0)
w=v.y
if(w!=null)w.m()
v.a.at.T(0,v.gaxY())
v.Z()},
gyX(){var w,v=this.a.at.at,u=v==null?null:D.m.ai(v.a,1000)
if(u==null)u=0
if(!this.gvN()||u<=0)return 1
w=D.k.K(D.m.ai(this.a.at.as.a,1000)/u,0,1)
if(w<0.3333333333333333)v=1
else v=w<0.6666666666666666?2:3
return v},
gbXS(){var w,v=this,u=v.gqI()
if(u!=null&&!u.ga8x()){w=B.ebF(u.b,v.gyX())
if(w.length!==0)return w}return B.e2b(v.e,v.gyX())},
Sp(){var w,v,u,t,s,r,q=this,p=q.a
if(p.fy.length!==0){if(q.c==null)return
w=q.gIC()
if(w==null)return
p=C.a([],x.s)
for(v=1;v<=3;++v)p.push(w.acM(v))
u=w.b+1
t=q.a.fy
if(u<t.length)p.push(t[u].acM(1))
for(u=p.length,s=0;s<p.length;p.length===u||(0,C.J)(p),++s){r=p[s]
t=q.c
t.toString
C.a5e(new C.pe(r,1,null,D.cm),t,new B.cX1()).c4(new B.cX2())}return}if(!p.db||q.c==null)return
w=q.gqI()
p=C.a([],x.s)
if(w!=null&&!w.ga8x())for(u=w.b,v=1;v<=3;++v)p.push(B.ebF(u,v))
for(v=1;v<=3;++v)p.push(B.e2b(q.e,v))
u=q.e
if(u<42)p.push(B.e2b(u+1,1))
for(u=p.length,s=0;s<p.length;p.length===u||(0,C.J)(p),++s){r=p[s]
t=q.c
t.toString
C.a5e(new C.pe(r,1,null,D.cm),t,new B.cX3()).c4(new B.cX4())}},
bvm(){var w,v=null,u=this.a,t=u.ax,s=u.ay,r=s.length===0
if(r&&t!=null)return C.fj(new C.AI(t,0,v),v,0.58)
if(!r){u=this.c
u.toString
r=x.w
u=C.ad(u,D.X,r).w
w=this.c
w.toString
return C.i_(s,D.v,D.m.K(D.k.a6(u.a.a*C.ad(w,D.fc,r).w.b),720,1600),new B.cWI(),D.b3,!1,v,v,v,A.WO,v,D.cm,v)}return new C.c8(new C.t(v,v,v,v,v,new C.aZ(D.aI,D.b2,D.O,C.a([u.z.j(0.55),D.xR],x.W),v,v),D.l),D.ax,v,v)},
bvl(){var w,v,u,t,s,r=this,q=null,p="Imagem do momento ",o=r.a
if(o.fy.length!==0){o=r.gIC()
o.toString
w=o.acM(r.gyX())
v=r.c
v.toString
v=C.bO(v,q)
v=v==null?q:v.ax
u=r.bvm()
v=v===!0?D.Z:A0.dg
return C.cN(0,new C.aK(D.Q,q,D.bK,D.t,C.a([u,new C.bK(D.aQ,q,q,new A_.jj(0.75,new C.fb(C.i_(w,D.v,900,new B.cWJ(),D.b3,!0,1/0,new C.z(w,x.O),new B.cWK(),q,p+r.gyX()+" de 3 de "+o.c,D.cm,1/0),v,q,D.ac,D.ac,C.oH(),C.hW(),q),q),q)],x.p),q),A.fk4,0,0,0)}if(o.db){w=r.gbXS()
o=r.c
o.toString
o=C.bO(o,q)
o=o==null?q:o.ax
o=o===!0?D.Z:A0.dg
v=r.gyX()
u=r.gqI()
u=u==null?q:u.c
if(u==null)u=A.PW[r.e-1]
return C.cN(0,new C.bK(D.aQ,q,q,new A_.jj(0.75,new C.fb(C.i_(w,D.v,900,new B.cWL(),D.b3,!0,1/0,new C.z(w,x.O),new B.cWM(),q,p+v+" de 3 de "+u,D.cm,1/0),o,q,D.ac,D.ac,C.oH(),C.hW(),q),q),q),A.fjN,0,0,0)}t=o.ax
v=o.ay
if(v.length!==0){o=r.c
o.toString
u=x.w
o=C.ad(o,D.X,u).w
s=r.c
s.toString
return C.cN(0,C.i_(v,D.v,D.m.K(D.k.a6(o.a.a*C.ad(s,D.fc,u).w.b),720,1600),new B.cWN(),D.b3,!1,q,q,q,A.WO,q,D.cm,q),A.aAd,0,0,0)}if(t==null)return C.cN(0,new C.c8(new C.t(q,q,q,q,q,new C.aZ(D.aI,D.b2,D.O,C.a([o.z.j(0.55),D.xR],x.W),q,q),D.l),D.ax,q,q),q,0,0,0)
return C.cN(0,C.fj(new C.AI(t,0,q),q,0.58),A.aAd,0,0,0)},
bGN(){var w,v,u=this,t=null,s=D.C.j(0.48),r=C.r(20),q=C.ai(D.f.j(0.14),1),p=K.Bk(E.EZ,A.fi_,new B.cWX(u),"Voltar e continuar ouvindo no miniplayer",D.dO),o=u.a,n=o.d,m=x.p
n=C.a([p,D.iz,C.a1(C.x(C.a([C.d(n,t,t,t,t,t,C.ae(t,t,o.z.u(0,D.eC)?D.dd:u.a.z,t,t,t,t,t,t,t,t,9,t,t,D.V,t,t,!0,t,1.3,t,t,t,t,t,t),t,t,t),C.d(u.a.e,t,2,t,t,t,A.e29,t,t,t)],m),D.n,t,D.d,D.e,0,D.j),1),K.Bk(E.a4t,A.fmB,new B.cWY(u),"Ocultar tudo e ver s\xf3 a imagem",D.dO)],m)
p=u.a
if(p.ax!=null&&p.ch!=null)n.push(new C.bR(1,D.ap,new C.cM(D.aV,D.aE,D.h,C.nM(A.bwK,A.fkD,A.epQ,new B.cWZ(u),C.hU(t,t,D.f.j(0.12),t,t,t,t,t,t,t,t,D.f,t,t,t,t,t,E.a22,t,new C.bl(C.r(999),D.A),t,t,t,t,t,D.dO)),t),t))
p=C.a([C.F(n,D.i,t,D.d,D.e,0,t)],m)
if(u.a.cx>0){o=C.a1(Am.h2(!0,t,u.gSY(),new B.cX_(u),u.aj4().length,t,t,t,t,D.a9,new B.cX0(),!1),1)
n=D.f.j(0.12)
w=C.r(999)
v=u.a.y[1]
D.c.v(p,C.a([D.dM,new C.a9(t,36,C.F(C.a([o,D.N,C.v(t,C.d(v,t,t,t,t,t,An.lN,t,t,t),D.h,t,t,new C.t(n,t,t,w,t,t,D.l),t,t,t,t,A.b9y,t,t,t)],m),D.i,t,D.d,D.e,0,t),A.fkt)],m))}return C.v(t,C.x(p,D.i,t,D.d,D.F,0,D.j),D.h,t,t,new C.t(s,t,q,r,t,t,D.l),t,t,A.fhq,E.a0Y,E.a20,t,t,t)},
aj4(){var w,v,u,t,s,r,q=this.a,p=q.cx,o=D.b.q(q.cy),n=D.b.S(o.toLowerCase(),"cap\xedtulo")||D.b.S(o.toLowerCase(),"capitulo")
q=x.d
w=C.a([],q)
v=this.a
if(v.dx)for(u=0;u<47;++u){t=A.vn[u]
w.push(new C.MW([D.m.K(t.a,1,42),null,!0,t.e,t,t.c]))}else{v=v.fy
s=v.length
if(s!==0)for(u=0;u<s;++u){t=v[u]
w.push(new C.MW([t.b+1,t,!0,t.e,null,t.c]))}else{q=C.a([],q)
if(!n&&o.length!==0)q.push(new C.MW([1,null,!0,null,null,o]))
for(r=1;r<=p;++r)if(r===1&&n)q.push(new C.MW([r,null,!0,null,null,o]))
else q.push(new C.MW([r,null,!1,null,null,"Cap\xedtulo "+r]))
D.c.v(w,q)}}return w},
NR(){var w=0,v=C.m(x.H),u,t=this,s,r,q
var $async$NR=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:q=t.a.cx
if(q<=0){w=1
break}s=t.aj4()
r=t.c
r.toString
w=3
return C.b(C.dI(D.K,D.C.j(0.62),new B.cWC(t,q,s),null,r,!0,!0,!0,null,null,null,!1,!1,x.H),$async$NR)
case 3:case 1:return C.k(u,v)}})
return C.l($async$NR,v)},
bCs(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a
if(f.db||f.fy.length!==0){w=h.gqI()
v=h.gIC()
f=v==null
if(!f)u="TRECHO "+(v.b+1)+" DE "+h.a.fy.length
else if(w==null){t="CAP\xcdTULO "+h.e+" DE 42"
u=t}else{t=w.ga8x()?"CAP\xcdTULO "+w.a+" DE 42":"DOS DELITOS E DAS PENAS"
u=t}f=f?g:v.c
if(f==null){f=w==null?g:w.c
s=f}else s=f
if(s==null){f=h.e
s="Cap\xedtulo "+f+" \xb7 "+A.PW[f-1]}f=C.d(u,g,g,g,g,g,A.ebd,g,g,g)
t=C.d(s,A.fkI,g,g,g,g,A.efM,g,g,g)
r=x.p
q=C.a([],r)
p=1
for(;;){if(!(p<=3))break
o=p===h.gyX()?18:6
n=p===h.gyX()?h.a.z:D.f.j(0.35)
m=new C.ao(999,999)
q.push(C.v(g,g,D.h,g,g,new C.t(n,g,g,new C.aD(m,m,m,m),g,g,D.l),g,6,g,Ab.a0I,g,g,g,o));++p}q.push(D.bC)
o=h.gyX()
q.push(new C.bR(1,D.ap,new C.cM(D.aV,D.a2,D.h,C.d("Imagem "+o+" de 3 deste trecho",g,1,g,g,g,C.ae(g,g,D.f.j(0.78),g,g,g,g,g,g,g,g,11,g,g,D.q,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),g),g))
return C.a1(new C.bK(D.h7,g,g,new C.B(Az.Ne,C.x(C.a([f,D.aO,t,Z.fk,C.F(q,D.i,A.fgw,D.d,D.e,0,g)],r),D.n,g,D.d,D.F,0,D.j),g),g),1)}t=f.w
r=f.x
q=x.p
f=C.a([C.d((t.toUpperCase()+" \xb7 "+r).toUpperCase(),g,2,D.x,g,g,A.e55,g,g,g),D.ai,C.d(f.e,g,g,g,g,g,A.eaE,g,g,g)],q)
t=D.b.q(h.a.f)
if(t.length!==0)D.c.v(f,C.a([Z.fk,C.d(t,g,g,g,g,g,C.ae(g,g,D.f.j(0.78),g,g,g,g,g,g,g,g,14,g,g,D.q,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q))
f.push(D.a8)
t=C.a([],q)
for(r=h.a.y,l=0;l<2;++l){k=r[l]
o=D.C.j(0.42)
n=new C.ao(999,999)
j=new C.av(h.a.z.j(0.55),1,D.D,-1)
t.push(C.v(g,C.d(k,g,g,g,g,g,W.fm,g,g,g),D.h,g,g,new C.t(o,g,new C.br(j,j,j,j),new C.aD(n,n,n,n),g,g,D.l),g,g,g,g,A.b6_,g,g,g))}f.push(C.cH(D.aH,t,D.b1,g,8,8))
f.push(D.a8)
t=D.C.j(0.44)
r=C.r(20)
o=C.ai(D.f.j(0.14),1)
n=h.a
m=n.Q
i=n.z
m=C.am(m,i,g,g,g,19)
n=n.w
n=C.F(C.a([m,D.N,C.d(n,g,g,g,g,g,C.ae(g,g,i.u(0,D.eC)?D.c6:h.a.z,g,g,g,g,g,g,g,g,12,g,g,D.V,g,g,!0,g,0.6,g,g,g,g,g,g),g,g,g)],q),D.i,g,D.d,D.e,0,g)
m=h.a
if(m.db){m=h.gqI()
m=m==null?g:m.c
if(m==null){m=h.e
m="Cap\xedtulo "+m+" \xb7 "+A.PW[m-1]}}else m=m.x
m=C.a([n,D.M,C.d(m,g,g,g,g,g,C.ae(g,g,D.f.j(0.92),g,g,g,g,g,g,g,g,14.5,g,g,g,g,1.45,!0,g,g,g,g,g,g,g,g),g,g,g)],q)
n=h.a
i=n.r
n=n.x
if(i!==n)D.c.v(m,C.a([D.z,C.d(i,g,g,g,g,g,C.ae(g,g,D.f.j(0.74),g,g,g,g,g,g,g,g,13.5,g,g,g,g,1.45,!0,g,g,g,g,g,g,g,g),g,g,g)],q))
f.push(C.v(g,C.x(m,D.n,g,D.d,D.e,0,D.j),D.h,g,g,new C.t(t,g,o,r,g,g,D.l),g,g,g,g,D.bc,g,g,1/0))
return C.a1(C.dp(C.x(f,D.n,g,D.d,D.e,0,D.j),g,D.E,g,A.b6L,D.ep,g,!0,D.B),1)},
bEl(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null
if(d.a.fy.length!==0&&J.bG(d.gaja())){w=D.C.j(0.44)
v=C.r(20)
u=C.ai(D.f.j(0.14),1)
t=C.am(E.Pf,d.a.z,a0,a0,a0,16)
s=d.ay
s=s===!0?"Carregando a legenda deste trecho\u2026":"Legenda ainda n\xe3o dispon\xedvel neste trecho."
return C.v(a0,C.F(C.a([t,D.iz,C.a1(C.d(s,a0,a0,a0,a0,a0,C.ae(a0,a0,D.f.j(0.78),a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,D.q,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0),1)],x.p),D.i,a0,D.d,D.e,0,a0),D.h,a0,a0,new C.t(w,a0,u,v,a0,a0,D.l),a0,a0,A.fne,V.yk,E.Nb,a0,a0,a0)}r=d.gaGY()
w=J.S(r)
if(w.gbE(r)){v=w.e1(r,new B.cWQ(),x.N)
q=C.I(v,v.$ti.i("at.E"))}else q=d.a.dy
p=a2==null?a0:D.m.ai(a2.a,1000)
if(p==null)p=0
o=0
if(w.gbE(r)){n=D.m.ai(a1.a,1000)/1000
for(m=0;m<w.gD(r);++m)if(n>=w.h(r,m).a)o=m}else if(p>0&&q.length!==0){l=D.k.K(D.m.ai(a1.a,1000)/p,0,0.999999)
w=C.a2(q).i("ab<1,p>")
k=C.I(new C.ab(q,new B.cWR(),w),w.i("at.E"))
j=D.c.c1(k,0,new B.cWS())
i=q.length-1
w=k.length
m=o
h=0
for(;;){if(!(m<w)){o=i
break}h+=k[m]
if(l<h/j){o=m
break}++m}}w=d.c
w.toString
w=C.ad(w,D.ak,x.w).w
v=D.C.j(0.44)
u=C.r(20)
t=C.ai(D.f.j(0.14),1)
s=x.p
g=C.F(C.a([C.am(E.Pf,d.a.z,a0,a0,a0,16),D.iz,new C.bR(1,D.ap,C.d("Legenda \xb7 trecho "+(o+1)+" de "+q.length,a0,1,D.x,a0,a0,C.ae(a0,a0,D.f.j(0.72),a0,a0,a0,a0,a0,a0,a0,a0,11.5,a0,a0,D.q,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0),a0)],s),D.i,a0,D.d,D.e,0,a0)
w=w.ax?D.Z:D.hT
f=q[o]
e=d.gIC()
e=e==null?a0:e.b
if(e==null){e=d.gqI()
e=e==null?a0:e.b}return C.v(a0,C.x(C.a([g,D.ai,new C.fb(C.d(f,new C.z(C.n(e==null?"obra":e)+"-"+o,x.O),5,D.x,a0,a0,A.e7_,a0,a0,a0),w,a0,D.ac,D.ac,C.oH(),C.hW(),a0)],s),D.n,a0,D.d,D.F,0,D.j),D.h,a0,a0,new C.t(v,a0,t,u,a0,a0,D.l),a0,a0,A.fhv,V.yk,E.Nb,a0,a0,a0)},
A(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null
if(a3.gvN()){w=a3.a.at.at
if(w==null){w=a3.gI0()?a3.r:a4
v=w}else v=w}else v=a3.r
u=a3.gvN()?a3.a.at.as:a3.f
w=v==null
t=w?a4:D.m.ai(v.a,1000)
if(t==null)t=0
s=t<=0
r=s?0:D.k.K(D.m.ai(u.a,1000)/t,0,1)
q=a3.d
p=D.k.K(q==null?r:q,0,1)
o=s?u:C.cI(0,0,D.k.a6(p*t),0,0)
if(w)n=a4
else{q=v.a-o.a
n=q<0?D.Z:new C.aS(q)}m=D.k.a6(p*100)
l=a3.gvN()&&a3.a.at.r
k=a3.gvN()&&a3.a.at.w
q=C.ad(a5,D.X,x.w).w
j=x.p
i=C.a([Aa.Ml,a3.bvl()],j)
h=a3.as
if(h!==!0)i.push(A.dzN)
h=a3.as
if(h===!0)D.c.v(i,C.a([C.cN(0,C.ca(D.bs,a4,D.E,!1,A.fja,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,new B.cXa(a3),a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,!1,D.at),a4,0,0,0),C.cp(!0,new C.bK(D.aI,a4,a4,new C.B(D.bb,C.F(C.a([K.Bk(E.EZ,A.fkA,new B.cXb(a5),"Voltar",a4),D.N,K.Bk(E.a5a,A.fhh,new B.cXc(a3),"Mostrar legenda e controles",a4)],j),D.i,a4,D.d,D.F,0,a4),a4),a4),D.W,!0)],j))
else{h=C.a([a3.bGN(),a3.bCs()],j)
if(!J.ch(a3.gaGY()))g=a3.a.fy.length!==0
else g=!0
if(g)h.push(a3.bEl(u,v))
g=D.C.j(0.52)
f=C.r(20)
e=C.ai(D.f.j(0.14),1)
d=C.a([],j)
if(a3.gvN()&&a3.a.at.ax!=null){a0=a3.a.at.ax
a0.toString
D.c.v(d,C.a([C.d(a0,a4,a4,a4,a4,a4,L.ax0,D.I,a4,a4),C.ds(D.cM,a4,a4,a4,new B.cXd(a3),a4,a4)],j))}a0=C.am(E.Pb,a3.a.z,a4,a4,a4,17)
a1=C.Vl(o)
a3.a.toString
a1=C.a1(C.d("Voc\xea escutou "+a1+" \xb7 "+m+"% deste \xe1udio",A.fkS,1,D.x,a4,a4,D.q5,a4,a4,a4),1)
a2=n==null?"faltam --:--":"faltam "+C.Vl(n)
d.push(C.F(C.a([a0,D.iz,a1,C.d(a2,a4,a4,a4,a4,a4,C.ae(a4,a4,D.f.j(0.72),a4,a4,a4,a4,a4,a4,a4,a4,11.5,a4,a4,D.q,a4,a4,!0,a4,a4,a4,a4,a4,a4,a4,a4),a4,a4,a4)],j),D.i,a4,D.d,D.e,0,a4))
a2=C.aIF(a5)
a1=a3.a.z
a0=a1.j(0.22)
a0=a2.c4j(a1,D.f.j(0.16),a0,A.dPw,D.f,A.dPy,6)
a1=s?a4:new B.cXe(a3)
d.push(C.bPC(C.afg(a4,a4,a4,A.fdv,a4,1,0,s?a4:new B.cXf(a3,t),a1,p),a0))
a0=C.d(C.Vl(o),a4,a4,a4,a4,a4,W.fm,a4,a4,a4)
w=w?"--:--":C.Vl(v)
d.push(C.F(C.a([a0,D.bJ,C.d(w,a4,a4,a4,a4,a4,C.ae(a4,a4,D.f.j(0.7),a4,a4,a4,a4,a4,a4,a4,a4,12,a4,a4,a4,a4,a4,!0,a4,a4,a4,a4,a4,a4,a4,a4),a4,a4,a4)],j),D.i,a4,D.d,D.e,0,a4))
d.push(D.aO)
w=C.bd(a4,a4,a4,a4,A.byU,a4,A.fgm,new B.cXg(a3),a4,a4,a4,"Voltar 15 segundos",a4)
a0=a3.a
s=a0.z
if(k)a1=A.dmL
else a1=C.am(l?Av.Pe:M.mt,D.f,a4,a4,a4,32)
s=C.b3(!1,D.H,!0,a4,C.aG(!1,a4,!0,new C.a9(58,58,a1,a4),D.b8,!0,a4,a4,a4,a4,A.fgO,a4,a4,a4,a4,a4,a4,new B.cXh(a3),a4,a4,a4,a4,a4,a4,a4),D.h,s,0,a4,a4,D.b8,a4,a4,D.T)
a1=C.bd(a4,a4,a4,a4,A.bAQ,a4,A.fnw,new B.cXi(a3),a4,a4,a4,"Avan\xe7ar 15 segundos",a4)
a0=D.k.p(a0.at.Q)
d.push(C.F(C.a([w,D.ah,s,Ao.tg,a1,D.bC,C.ds(C.d(C.a5(a0,".0","")+"x",a4,a4,a4,a4,a4,Al.bY,a4,a4,a4),A.fiQ,a4,a4,new B.cXj(a3),a4,a4)],j),D.i,a4,D.aq,D.e,0,a4))
h.push(C.v(a4,C.x(d,D.i,a4,D.d,D.e,0,D.j),D.h,a4,a4,new C.t(g,a4,e,f,a4,a4,D.l),a4,a4,A.fdw,E.a11,E.a16,a4,a4,a4))
i.push(C.cp(!0,C.x(h,D.i,a4,D.d,D.e,0,D.j),D.W,!0))}w=a3.a
s=w.at
w=w.c
return A8.bzF(C.bD(a4,D.L,C.aP(new C.b6(new C.aE(0,q.a.a>=720?560:1/0,0,1/0),new C.aK(D.Q,a4,D.bK,D.t,i,a4),a4),a4,a4,a4),a4,a4,w),s)}}
var z=a.updateTypes(["p(f,f)","C(aj)","UF(A)","aa<+(c,O<zO>,c)>()","ol(A,fV<+(c,O<zO>,c)>)","C(zO)","~()","C(fh)","c(f)"])
B.dYK.prototype={
$1(d){return D.b.q(d)},
$S:7}
B.dYL.prototype={
$1(d){return d.length!==0},
$S:1}
B.dYM.prototype={
$2(d,e){return D.k.ad(d.a,e.a)},
$S:z+0}
B.bcK.prototype={
$0(){$.e3E.I(0,this.a)},
$S:12}
B.e1N.prototype={
$1(d){return J.eR(d,"favorito")},
$S:16}
B.e1O.prototype={
$1(d){return!J.eR(d,"favorito")},
$S:16}
B.d_B.prototype={
$1(d){this.a.t8()},
$S:4}
B.d_6.prototype={
$0(){var w,v=this,u=v.b
u.f=v.c
w=v.a
u.r=w.a
u.w=w.b
u.Q=v.d},
$S:0}
B.d_3.prototype={
$0(){var w=this.a,v=this.b
if(!w.r.I(0,v))w.r.E(0,v)},
$S:0}
B.d_m.prototype={
$1(d){return d!==this.a},
$S:1}
B.d_d.prototype={
$1(d){var w=d.b,v=this.a
return D.b.k(C.a5k(w.b),v)||D.b.k(w.a,v)||D.b.k(C.a5k(w.r),v)},
$S:328}
B.d_4.prototype={
$1(d){return D.b.k(C.a5k(d),this.a)},
$S:1}
B.d_5.prototype={
$1(d){return d.w},
$S:z+1}
B.d_k.prototype={
$1(d){var w=this.a,v=w.z
if(v!=null)v.V(0)
w.z=C.cD(A4.dU,new B.d_f(w,d))},
$S:2}
B.d_f.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new B.d_e(w,this.b))},
$S:0}
B.d_e.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.d_l.prototype={
$0(){var w=this.a.c
w.toString
return C.af(w,!1).dd()},
$S:0}
B.d_h.prototype={
$0(){return this.a.a_l("alta")},
$S:0}
B.d_i.prototype={
$0(){return this.a.a_l("favoritos")},
$S:0}
B.d_j.prototype={
$0(){return this.a.a_l("recentes")},
$S:0}
B.d_g.prototype={
$0(){return this.a.a_l("desempenho")},
$S:0}
B.d_c.prototype={
$0(){return this.a.BQ(this.b.a)},
$S:3}
B.d_b.prototype={
$0(){var w=0,v=C.m(x.H),u,t=this,s,r,q,p,o,n
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:o=t.a
n=t.b
w=3
return C.b(o.Df(n.a),$async$$0)
case 3:s=o.c
if(s==null){w=1
break}r=C.eaI(o.a.c,n)
q=o.a
p=q.d
w=4
return C.b(C.auE(s,q.e,n,r,p),$async$$0)
case 4:w=5
return C.b(o.t8(),$async$$0)
case 5:case 1:return C.k(u,v)}})
return C.l($async$$0,v)},
$S:3}
B.d_2.prototype={
$1(d){var w=this.c,v=this.a
return new B.UF(w,v.b,v.a,new B.d_1(this.b,w),null)},
$S:z+2}
B.d_1.prototype={
$0(){var w=0,v=C.m(x._),u,t=this,s
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return C.b(s.t8(),$async$$0)
case 3:u=s.bih(t.b)
w=1
break
case 1:return C.k(u,v)}})
return C.l($async$$0,v)},
$S:z+3}
B.d_7.prototype={
$1(d){return d>0},
$S:134}
B.d_8.prototype={
$1(d){return d>=0.99},
$S:134}
B.d_9.prototype={
$2(d,e){return d+e},
$S:43}
B.d_a.prototype={
$2(d,e){return d+e},
$S:89}
B.d_s.prototype={
$1(d){return d>0},
$S:134}
B.d_t.prototype={
$1(d){return d>=0.99},
$S:134}
B.d_u.prototype={
$1(d){return this.a.Sw(d.b)>=0.99},
$S:328}
B.d_v.prototype={
$1(d){return this.a.Sw(d.b)>=0.99},
$S:328}
B.d_x.prototype={
$2(d,e){return D.M},
$S:11}
B.d_w.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null
if(e===0)return new T.ox("Cap\xedtulos, toque para ouvir",""+this.b.length+" cap\xedtulos encontrados",D.dt,D.eC,l)
w=this.b[e-1]
v=this.a
u=v.Sw(w.grv())
t=w.gaq()
s=w.grv().gaq()
r=J.bG(w.gdz())?"":" \xb7 "+C.n(w.gdz())
q=u>0?u:l
p=v.r.k(0,w.grv().gGw())
o=w.grv().gGw()
n=w.gnL()
m=x.O
return O.p5(56,new C.z("audiobooks-busca-capitulo-favorito-"+w.grv().gGw()+"-"+w.gnL(),m),new C.z("audiobooks-busca-capitulo-"+o+"-"+n,m),u>=0.99,D.eC,!0,p,l,new B.d_q(v,w),new B.d_r(v,w),q,l,s+r,t,l)},
$S:329}
B.d_q.prototype={
$0(){return this.a.BQ(this.b.grv().gGw())},
$S:0}
B.d_r.prototype={
$0(){return this.a.a5L(this.b)},
$S:0}
B.d_z.prototype={
$2(d,e){return D.z},
$S:11}
B.d_y.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
h.a=null
w=j.b[e]
v=w.a
u=h.a=w.b
t=j.a
s=C.eaI(t.a.c,u)
r=u.a
q=t.r.k(0,r)
p=j.c
o=""+v
n=x.O
m=C.ad(d,D.X,x.w).w
r=C.e9T(r)
l=t.Sw(u)
k=s==null||t.a.e==null?i:new B.d_n(t,s)
l=C.cN(0,C.ers(p,r,u.x,new C.z("audiobooks-todos-item-"+o,n),v,m.a.a-j.d*2,s,""+u.d+" cap\xedtulos \xb7 "+u.c,new B.d_o(h,t,d,s),k,l,u.b),i,0,0,0)
r=q?"Remover dos favoritos":"Favoritar audiobook"
m=q?A.bsB:Ak.a3Z
return new C.a9(i,p,new C.aK(D.Q,i,D.Y,D.t,C.a([l,C.b8(4,C.bd(i,D.la,i,i,C.am(m,q?D.f:D.b9,i,i,i,i),i,new C.z("audiobooks-favorito-"+o,n),new B.d_p(h,t),i,i,i,r,i),i,i,i,4,i,i)],x.p),i),i)},
$S:11}
B.d_o.prototype={
$0(){var w=0,v=C.m(x.H),u,t=this,s,r,q,p,o
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:p=t.b
o=t.a
w=3
return C.b(p.Df(o.a.a),$async$$0)
case 3:s=t.c
if(s.e==null){w=1
break}o=o.a
r=p.a
q=r.d
w=4
return C.b(C.auE(s,r.e,o,t.d,q),$async$$0)
case 4:w=5
return C.b(p.t8(),$async$$0)
case 5:case 1:return C.k(u,v)}})
return C.l($async$$0,v)},
$S:3}
B.d_n.prototype={
$0(){return this.a.a.e.$1(this.b)},
$S:0}
B.d_p.prototype={
$0(){return this.b.BQ(this.a.a.a)},
$S:0}
B.d_A.prototype={
$0(){var w=this.a
return Ar.Ae(w.d,w.y)},
$S:0}
B.cVW.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=C.a5(v,d,e)},
$S:33}
B.cW3.prototype={
$0(){return C.dy(this.a)},
$S:0}
B.cW4.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1=a3.b
if(a1==null){w=this.b
return C.bu(!0,a0,A.cfv,a0,a0,new C.P(w,16,w,110),a0,a0,D.B,!1)}v=a1.a
u=a1.b
t=a1.c
w=this.a
s=w.ayD(w.f)
if(s.length===0)r=u
else{q=J.bM(u,new B.cW_(w,s))
r=C.I(q,q.$ti.i("L.E"))}q=this.b
p=C.d(v,a0,a0,a0,a0,a0,Ah.Jd,a0,a0,a0)
o=w.a
n=o.d
m=x.O
l=x.p
n=C.a([p,D.J,O.ur(new C.z("audiobooks-atalho-busca-"+o.c,m),a0,w.e,D.eC,"Buscar em "+n,a0,new B.cW0(w),a0),D.J],l)
if(J.bG(u))n.push(new C.B(A1.pa,C.d(t,a0,a0,a0,a0,a0,U.B2,D.I,a0,a0),a0))
else{p=J.S(r)
if(p.gae(r))n.push(new C.B(A1.pa,C.d("Nenhum audiobook de "+w.a.d+" com esse nome.",a0,a0,a0,a0,a0,U.B2,D.I,a0,a0),a0))
else for(o=w.r,k=0;k<p.gD(r);++k){j=p.h(r,k)
i=p.h(r,k)
p.h(r,k)
h=p.h(r,k)
g=p.h(r,k)
g=g.e>0?p.h(r,k).e:a0
p.h(r,k)
f=o.h(0,p.h(r,k).a)
if(f==null)f=p.h(r,k).f
p.h(r,k)
e=w.a.c
d=""+k
p.h(r,k)
D.c.v(n,C.a([new O.ny(j.a,i.b,D.eC,!0,h.e>=0.99,g,new B.cW1(w,r,k),f,new B.cW2(w,r,k),a0,a0,a0,new C.z("audiobooks-atalho-item-"+e+"-"+d,m),new C.z("audiobooks-atalho-favorito-"+e+"-"+d,m),56,a0),D.M],l))}}return C.bu(!0,a0,n,a0,a0,new C.P(q,12,q,110),a0,a0,D.B,!1)},
$S:z+4}
B.cW_.prototype={
$1(d){return D.b.k(this.a.ayD(d.a+" "+d.b),this.b)},
$S:z+5}
B.cW0.prototype={
$1(d){var w=this.a
return w.l(new B.cVZ(w,d))},
$S:2}
B.cVZ.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.cW2.prototype={
$0(){var w=0,v=C.m(x.H),u=this,t,s,r,q,p
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:t=u.a
s=u.b
r=u.c
q=J.S(s)
p=t.r.h(0,q.h(s,r).a)
if(p==null)p=q.h(s,r).f
t.l(new B.cVX(t,s,r,p))
w=2
return C.b(q.h(s,r).r.$0(),$async$$0)
case 2:return C.k(null,v)}})
return C.l($async$$0,v)},
$S:3}
B.cVX.prototype={
$0(){var w=this,v=!w.d
w.a.r.n(0,J.w(w.b,w.c).a,v)
return v},
$S:0}
B.cW1.prototype={
$0(){var w=0,v=C.m(x.H),u=this,t
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:w=2
return C.b(J.w(u.b,u.c).d.$0(),$async$$0)
case 2:t=u.a
if(t.c!=null){t.r.a9(0)
t.l(new B.cVY(t))}return C.k(null,v)}})
return C.l($async$$0,v)},
$S:3}
B.cVY.prototype={
$0(){var w=this.a
return w.d=w.a.hg()},
$S:0}
B.bTS.prototype={
$1(d){var w=this.a
return C.auE(d,w.f,this.b,w.e,w.d)},
$S:1304}
B.cWE.prototype={
$0(){},
$S:0}
B.cWF.prototype={
$0(){var w=this.a
w.at=this.b
w.ay=!1},
$S:0}
B.cXk.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.Sp()
w.bmP(!1)
w.Ht()
w.Iu()},
$S:4}
B.cWP.prototype={
$0(){},
$S:0}
B.cWD.prototype={
$0(){},
$S:0}
B.cWO.prototype={
$1(d){return d.b===this.a.b},
$S:z+7}
B.cWH.prototype={
$1(d){var w,v,u,t,s=this,r=s.a
if(r.c==null)return
w=r.gaAn().h(0,r.gR1())
v=w==null?null:$.aM.b_$.x.h(0,w)
if(v==null){if(!s.b&&r.gSY().f.length!==0){w=r.gR1()
u=D.c.gd9(r.gSY().f).Q
u.toString
t=D.m.K(w*170,0,u)
if(s.c)r.gSY().fl(t,D.aw,D.hT).b9(new B.cWG(r,!0),x.H)
else{r.gSY().fv(t)
r.a0c(!1,!0)}}return}C.tF(v,0.5,D.iy,D.aw,s.c?D.hT:D.Z)},
$S:4}
B.cWG.prototype={
$1(d){var w=this.a
if(w.c!=null)w.a0c(this.b,!0)},
$S:24}
B.cX5.prototype={
$0(){return this.a.e=D.m.K(this.b.a,1,42)},
$S:0}
B.cX1.prototype={
$2(d,e){},
$S:81}
B.cX2.prototype={
$1(d){},
$S:15}
B.cX3.prototype={
$2(d,e){},
$S:81}
B.cX4.prototype={
$1(d){},
$S:15}
B.cWI.prototype={
$3(d,e,f){return L.D_},
$S:71}
B.cWK.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:123}
B.cWJ.prototype={
$3(d,e,f){return D.ba},
$S:70}
B.cWM.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:123}
B.cWL.prototype={
$3(d,e,f){return L.D_},
$S:71}
B.cWN.prototype={
$3(d,e,f){return L.D_},
$S:71}
B.cWX.prototype={
$0(){var w=this.a.c
w.toString
return C.af(w,!1).dd()},
$S:0}
B.cWY.prototype={
$0(){var w=this.a
return w.l(new B.cWW(w))},
$S:0}
B.cWW.prototype={
$0(){return this.a.as=!0},
$S:0}
B.cWZ.prototype={
$0(){var w,v=this.a,u=v.a.ax
u.toString
w=v.c
w.toString
C.af(w,!1).dd()
v.a.ch.$1(u)},
$S:0}
B.cX0.prototype={
$2(d,e){return D.N},
$S:11}
B.cX_.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.aj4()[e],m=e===o.gR1(),l=o.gaAn().bu(0,e,new B.cWT())
if(m)w=o.a.z
else w=D.f.j(n.a[2]?0.12:0.06)
v=C.r(999)
u=C.r(999)
t=n.a
s=t[2]
if(!s)r=Y.a43
else r=m&&o.a.at.r?N.rp:M.mt
r=C.am(r,D.f.j(s?1:0.55),p,p,p,14)
q=t[5]
return C.b3(!1,D.H,!0,v,C.aG(!1,u,!0,new C.B(A9.N7,C.F(C.a([r,Aq.j2,new C.b6(E.Xu,C.d(q,p,1,D.x,p,p,C.ae(p,p,D.f.j(t[2]?1:0.55),p,p,p,p,p,p,p,p,11.5,p,p,D.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p)],x.p),D.i,p,D.d,D.F,0,p),p),p,!0,p,p,p,p,new C.z("audio-imersivo-chip-capitulo-"+e,x.O),p,p,p,p,p,new B.cWU(o),new B.cWV(o,n,e),p,p,p,p,p,p,p),D.h,w,0,l,p,p,p,p,D.T)},
$S:76}
B.cWT.prototype={
$0(){return new C.cg(null,x.B)},
$S:330}
B.cWU.prototype={
$0(){this.a.NR()
return null},
$S:0}
B.cWV.prototype={
$0(){var w,v=this,u=v.b.a
if(!u[2])v.a.NR()
else{w=u[4]
if(w!=null)v.a.zv(w,v.c)
else{u=u[1]
if(u!=null)v.a.y8(u)
else{u=v.a
w=u.gI0()
u=u.a
if(!w)u.at.kF(C.a([u.as],x.I))
else u.at.kq()}}}},
$S:0}
B.cWC.prototype={
$1(d){var w,v,u=null,t=C.aP(C.v(u,u,D.h,u,u,new C.t(D.f.j(0.38),u,u,C.r(999),u,u,D.l),u,5,u,Aw.jv,u,u,u,46),u,u,u),s=this.a,r=s.a,q=r.fy
r=r.e
w=""+this.b
r=q.length!==0?w+" trechos \xb7 "+r:w+" cap\xedtulos \xb7 "+r
q=x.p
r=C.F(C.a([C.a1(C.x(C.a([A.en7,C.d(r,u,1,D.x,u,u,C.ae(u,u,D.f.j(0.66),u,u,u,u,u,u,u,u,12.5,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],q),D.n,u,D.d,D.e,0,D.j),1),C.bd(u,u,u,u,A.bwG,u,A.fjU,new B.cWA(d),u,u,u,"Fechar cap\xedtulos",u)],q),D.i,u,D.d,D.e,0,u)
w=s.a
if(w.dx)w="Os 42 cap\xedtulos est\xe3o catalogados e tocam aqui, com apresenta\xe7\xe3o, frentes e ap\xeandice na mesma lista, na ordem da obra."
else w=w.fy.length!==0?"Todos os trechos est\xe3o catalogados e tocam aqui, na ordem da obra, sem sum\xe1rio narrado.":"\xc1udio dispon\xedvel agora: "+w.cy+". Os demais cap\xedtulos est\xe3o na ordem da obra e entram conforme os \xe1udios forem catalogados."
v=this.c
return C.r4(D.v,C.dO(D.jW,C.b3(!1,D.H,!0,u,C.cp(!0,C.x(C.a([t,new C.B(A.b83,r,u),new C.B(A.b8n,C.d(w,u,u,u,u,u,C.ae(u,u,D.f.j(0.72),u,u,u,u,u,u,u,u,12.5,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u),u,u,u),u),C.a1(C.jO(!0,u,u,new B.cWB(s,v,d),v.length,u,A.fi5,u,A.b6d,D.ep,u,D.B),1)],q),D.n,u,D.d,D.e,0,D.j),D.W,!1),D.h,D.L,0,u,u,u,u,u,D.T),D.a0,u),0.86,u)},
$S:233}
B.cWA.prototype={
$0(){return C.af(this.a,!1).dd()},
$S:0}
B.cWB.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.b[e],l=m.a,k=l[4],j=l[1],i=k==null,h=!i
if(h){w=o.a.a.at.gfe()
w=w==null?n:w.a
v=k.b
w=w===(v==="apresentacao-do-livro"?"audiobook:dos-delitos-e-das-penas":"audiobook:dos-delitos-e-das-penas:"+v)}else w=!1
if(!w)if(j!=null){w=o.a.a.at.gfe()
w=w==null?n:w.a
w=w===B.eax(j)
u=w}else u=!1
else u=!0
w=""+e
v=x.O
t=l[2]
s=t||o.a.a.db
r=o.a
q=r.a
if(q.db||j!=null){t=C.r(12)
if(j!=null)h=j.acM(1)
else h=h&&!k.ga8x()?B.ebF(k.b,1):B.e2b(l[0],1)
h=C.dO(t,C.i_(h,D.v,162,new B.cWx(r),D.b3,!0,n,n,new B.cWy(r),n,"Imagem do cap\xedtulo "+l[0]+", "+l[5],D.cm,n),D.a0,n)
t=r.a.z
h=new C.a9(54,72,new C.aK(D.Q,n,D.bK,D.t,C.a([h,C.b8(4,X.Ir(t,C.am(u?N.rp:M.mt,D.f,n,n,n,14),n,n,n,11),n,n,n,4,n,n)],x.p),n),new C.z("audio-imersivo-capitulo-imagem-"+w,v))}else{h=t?q.z:D.f.j(0.08)
t=l[2]
q=t?M.mt:Y.a49
h=X.Ir(h,C.am(q,t?D.f:D.m5,n,n,n,19),n,n,n,n)}t=l[5]
q=l[2]?D.f:D.b9
t=C.d(t,n,n,n,n,n,C.ae(n,n,q,n,n,n,n,n,n,n,n,n,n,n,D.q,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
q=j==null
p=!q
if(p&&!j.w)p="\xc1udio em regera\xe7\xe3o neste mesmo caminho \xb7 toque para tentar"
else if(!i||p)p=u?"Tocando agora \xb7 "+C.n(l[3]):"\xc1udio dispon\xedvel \xb7 "+C.n(l[3])
else if(l[2])p=r.gI0()?"Tocando agora":"\xc1udio dispon\xedvel agora"
else p="\xc1udio ainda n\xe3o catalogado"
p=C.d(p,n,n,n,n,n,C.ae(n,n,D.f.j(0.58),n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
if(!u)l=i&&q&&l[2]
else l=!0
l=l?C.am(N.rp,r.a.z,n,n,n,n):n
return C.is(!1,n,n,n,s,n,n,n,!0,n,new C.z("audio-imersivo-capitulo-"+w,v),h,n,n,n,n,new B.cWz(r,o.c,k,e,j,m),!1,n,n,n,n,n,p,n,t,l,n)},
$S:251}
B.cWy.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:123}
B.cWx.prototype={
$3(d,e,f){return new C.fr(this.a.a.z.j(0.35),!0,A.bw1,null)},
$S:71}
B.cWz.prototype={
$0(){var w,v=this
C.af(v.b,!1).dd()
w=v.c
if(w!=null){v.a.zv(w,v.d)
return}w=v.e
if(w!=null){v.a.y8(w)
return}w=v.f.a
if(w[2]&&!v.a.gI0()){w=v.a.a
w.at.kF(C.a([w.as],x.I))}else if(w[2]&&!v.a.a.at.r)v.a.a.at.kq()},
$S:0}
B.cWQ.prototype={
$1(d){return d.c},
$S:z+8}
B.cWR.prototype={
$1(d){return Math.max(1,d.length)},
$S:93}
B.cWS.prototype={
$2(d,e){return d+e},
$S:43}
B.cXa.prototype={
$0(){var w=this.a
return w.l(new B.cX9(w))},
$S:0}
B.cX9.prototype={
$0(){return this.a.as=!1},
$S:0}
B.cXb.prototype={
$0(){return C.af(this.a,!1).dd()},
$S:0}
B.cXc.prototype={
$0(){var w=this.a
return w.l(new B.cX8(w))},
$S:0}
B.cX8.prototype={
$0(){return this.a.as=!1},
$S:0}
B.cXd.prototype={
$0(){this.a.a.at.C_()
return null},
$S:0}
B.cXe.prototype={
$1(d){var w=this.a
return w.l(new B.cX7(w,d))},
$S:45}
B.cX7.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.cXf.prototype={
$1(d){return this.b_x(d)},
b_x(d){var w=0,v=C.m(x.H),u=this,t
var $async$$1=C.i(function(e,f){if(e===1)return C.j(f,v)
for(;;)switch(w){case 0:t=u.a
t.l(new B.cX6(t))
w=2
return C.b(t.a.at.jB(C.cI(0,0,D.k.a6(d*u.b),0,0)),$async$$1)
case 2:w=3
return C.b(t.qQ(!0),$async$$1)
case 3:return C.k(null,v)}})
return C.l($async$$1,v)},
$S:331}
B.cX6.prototype={
$0(){return this.a.d=null},
$S:0}
B.cXg.prototype={
$0(){var w=this.a.a.at
w.jB(new C.aS(w.as.a+C.cI(0,0,0,0,-15).a))
return null},
$S:0}
B.cXh.prototype={
$0(){var w=0,v=C.m(x.H),u=this,t
var $async$$0=C.i(function(d,e){if(d===1)return C.j(e,v)
for(;;)switch(w){case 0:t=u.a
w=t.gvN()?2:4
break
case 2:w=5
return C.b(t.a.at.kq(),$async$$0)
case 5:w=6
return C.b(t.qQ(!0),$async$$0)
case 6:w=3
break
case 4:w=7
return C.b(t.Iu(),$async$$0)
case 7:case 3:return C.k(null,v)}})
return C.l($async$$0,v)},
$S:3}
B.cXi.prototype={
$0(){var w=this.a.a.at
w.jB(new C.aS(w.as.a+C.cI(0,0,0,0,15).a))
return null},
$S:0}
B.cXj.prototype={
$0(){this.a.a.at.aQY()
return null},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(B.ape.prototype,"gaxY","bgI",6)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(C.T,[B.aj,B.fh,B.f,B.XF,B.zO])
w(C.bA,[B.dYK,B.dYL,B.e1N,B.e1O,B.d_B,B.d_m,B.d_d,B.d_4,B.d_5,B.d_k,B.d_2,B.d_7,B.d_8,B.d_s,B.d_t,B.d_u,B.d_v,B.cW_,B.cW0,B.bTS,B.cXk,B.cWO,B.cWH,B.cWG,B.cX2,B.cX4,B.cWI,B.cWK,B.cWJ,B.cWM,B.cWL,B.cWN,B.cWC,B.cWy,B.cWx,B.cWQ,B.cWR,B.cXe,B.cXf])
w(C.co,[B.dYM,B.d_9,B.d_a,B.d_x,B.d_w,B.d_z,B.d_y,B.cVW,B.cW4,B.cX1,B.cX3,B.cX0,B.cX_,B.cWB,B.cWS])
w(C.c7,[B.bcK,B.d_6,B.d_3,B.d_f,B.d_e,B.d_l,B.d_h,B.d_i,B.d_j,B.d_g,B.d_c,B.d_b,B.d_1,B.d_q,B.d_r,B.d_o,B.d_n,B.d_p,B.d_A,B.cW3,B.cVZ,B.cW2,B.cVX,B.cW1,B.cVY,B.cWE,B.cWF,B.cWP,B.cWD,B.cX5,B.cWX,B.cWY,B.cWW,B.cWZ,B.cWT,B.cWU,B.cWV,B.cWA,B.cWz,B.cXa,B.cX9,B.cXb,B.cXc,B.cX8,B.cXd,B.cX7,B.cX6,B.cXg,B.cXh,B.cXi,B.cXj])
w(C.Q,[B.L5,B.UF,B.apd])
w(C.Z,[B.b0h,B.b0d,B.ape])
v(B.RV,C.R)})()
C.bm(b.typeUniverse,JSON.parse('{"UF":{"Q":[],"h":[]},"apd":{"Q":[],"h":[]},"L5":{"Q":[],"h":[]},"b0h":{"Z":["L5"]},"b0d":{"Z":["UF"]},"RV":{"R":[],"h":[]},"ape":{"Z":["apd"]}}'))
var y={p:"50-discursos-que-marcaram-o-mundo-moderno",h:"eles-os-juizes-vistos-por-nos-os-advogados",k:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev",i:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audiobooks/dos-delitos-e-das-penas/"}
var x=(function rtii(){var w=C.G
return{G:w("a4<c,O<f>>"),J:w("XF"),U:w("iR<Z<Q>>"),W:w("o<E>"),I:w("o<jl>"),b:w("o<aj>"),Y:w("o<Yw>"),t:w("o<X<c,@>>"),g:w("o<+(p,hZ)>"),Q:w("o<+ouvintes,plays,segundos,slug(p,p,M,c)>"),P:w("o<+duracao,fila,indice,obra,titulo(c,O<jl>,p,hZ,c)>"),d:w("o<+capitulo,catalogo,disponivel,duracao,item,titulo(p,aj?,C,c?,fh?,c)>"),s:w("o<c>"),v:w("o<f>"),p:w("o<h>"),l:w("o<zO>"),B:w("cg<Z<Q>>"),A:w("O<f>"),j:w("O<@>"),f:w("X<@,@>"),e:w("ab<c,c>"),w:w("dc"),K:w("T"),_:w("+(c,O<zO>,c)"),L:w("+duracao,fila,indice,obra,titulo(c,O<jl>,p,hZ,c)"),N:w("c"),O:w("z<c>"),V:w("V<+(p,hZ)>"),y:w("C"),i:w("M"),z:w("@"),S:w("p"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
A.WO=new C.fl(0.58,C.G("fl<M>"))
A.b6_=new C.P(11,6,11,6)
A.b6d=new C.P(12,8,12,20)
A.b6L=new C.P(16,10,16,8)
A.b83=new C.P(20,14,8,0)
A.b8n=new C.P(20,8,20,4)
A.b9y=new C.P(9,8,9,8)
A.QG=w([],x.Q)
A.b9X=new B.XF(D.r,D.u,D.rT,D.kc,D.rT,A.QG,!0)
A.Oe=new B.XF(D.r,D.u,D.rT,D.kc,D.rT,A.QG,!1)
A.bsB=new C.ah(63288,"MaterialIcons",!1)
A.bw1=new C.a7(D.EB,20,D.b9,null,null,null)
A.bwG=new C.a7(Au.yY,null,D.f,null,null,null)
A.bwK=new C.a7(D.aU,15,null,null,null,null)
A.byU=new C.a7(E.a47,26,D.f,null,null,null)
A.bAQ=new C.a7(E.a4_,26,D.f,null,null,null)
A.PW=w(["Introdu\xe7\xe3o","Origens das penas. Direito de punir","Consequ\xeancias","Interpreta\xe7\xe3o das leis","Obscuridade das leis","Da captura","Ind\xedcios e formas de julgamento","Dos testemunhos","Acusa\xe7\xf5es secretas","Interrogat\xf3rios sugestivos, depoimentos","Dos juramentos","Da tortura","Processos e prescri\xe7\xe3o","Tentativas, c\xfamplices, impunidade","A suavidade das penas","Da pena de morte","Banimentos e confiscos","Inf\xe2mia","Rapidez da pena","Certeza e infalibilidade das penas. Indultos","Asilos","Das cabe\xe7as postas a pr\xeamio","Proporcionalidade entre delitos e penas","Medida das penas","Divis\xf5es dos delitos","Delitos de lesa-majestade","Delitos contra a seguran\xe7a de particulares. Viol\xeancia","Inj\xfaria","Dos duelos","Furtos","Contrabando","Os endividados","Da tranquilidade p\xfablica","Sobre o \xf3cio pol\xedtico","Suic\xeddio e os foragidos","Delitos de dif\xedcil comprova\xe7\xe3o","Sobre um g\xeanero particular de delito","Fontes de enganos e injusti\xe7as na legisla\xe7\xe3o","Do esp\xedrito de fam\xedlia","Do fisco","Como se previnem os delitos","Conclus\xe3o"],x.s)
A.bRf=new B.fh(0,"apresentacao-do-livro","Apresenta\xe7\xe3o da Obra","00:25","apresentacao.mp3")
A.bRz=new B.fh(0,"frente-apresentacao","Frente: Apresenta\xe7\xe3o","01:38","frente-apresentacao.mp3")
A.bRy=new B.fh(0,"frente-biografia","Frente: Biografia do Autor","03:42","frente-biografia.mp3")
A.bQZ=new B.fh(0,"frente-prefacio","Frente: Pref\xe1cio do Autor","08:31","frente-prefacio.mp3")
A.bRp=new B.fh(1,"capitulo-01","Cap\xedtulo 01: Introdu\xe7\xe3o","06:41","capitulo-01-introducao.mp3")
A.bRj=new B.fh(2,"capitulo-02","Cap\xedtulo 02: Origem das penas e direito de punir","04:40","audiobook-capitulo-cap02-origem-das-penas-e-direito-de-punir.mp3")
A.bRF=new B.fh(3,"capitulo-03","Cap\xedtulo 03: Consequ\xeancias desses princ\xedpios","02:03","audiobook-capitulo-cap03-consequencias-desses-principios.mp3")
A.bRA=new B.fh(4,"capitulo-04","Cap\xedtulo 04: Da interpreta\xe7\xe3o das leis","06:03","audiobook-capitulo-cap04-da-interpretacao-das-leis.mp3")
A.bRr=new B.fh(5,"capitulo-05","Cap\xedtulo 05: Da obscuridade das leis","03:51","audiobook-capitulo-cap05-da-obscuridade-das-leis.mp3")
A.bR1=new B.fh(6,"capitulo-06","Cap\xedtulo 06: Da pris\xe3o","03:54","audiobook-capitulo-cap06-da-prisao.mp3")
A.bRv=new B.fh(7,"capitulo-07","Cap\xedtulo 07: Dos ind\xedcios do delito e da forma dos julgamentos","05:22","audiobook-capitulo-cap07-dos-indicios-do-delito-e-da-forma-dos-julgamentos.mp3")
A.bRE=new B.fh(8,"capitulo-08","Cap\xedtulo 08: Das testemunhas","05:36","audiobook-capitulo-cap08-das-testemunhas.mp3")
A.bR2=new B.fh(9,"capitulo-09","Cap\xedtulo 09: Das acusa\xe7\xf5es secretas","04:24","audiobook-capitulo-cap09-das-acusacoes-secretas.mp3")
A.bR8=new B.fh(10,"capitulo-10","Cap\xedtulo 10: Dos interrogat\xf3rios sugestivos","02:43","audiobook-capitulo-cap10-dos-interrogatorios-sugestivos.mp3")
A.bRB=new B.fh(11,"capitulo-11","Cap\xedtulo 11: Dos juramentos","02:04","audiobook-capitulo-cap11-dos-juramentos.mp3")
A.bR6=new B.fh(12,"capitulo-12","Cap\xedtulo 12: Da quest\xe3o ou tortura","14:55","audiobook-capitulo-cap12-da-questao-ou-tortura.mp3")
A.bRh=new B.fh(13,"capitulo-13","Cap\xedtulo 13: Da dura\xe7\xe3o do processo e da prescri\xe7\xe3o","08:19","audiobook-capitulo-13-duracao-do-processo-e-da-prescricao.mp3")
A.bRw=new B.fh(14,"capitulo-14","Cap\xedtulo 14: Dos crimes come\xe7ados, dos c\xfamplices, da impunidade","04:48","audiobook-capitulo-14-crimes-comecados-cumplices-impunidade.mp3")
A.bRg=new B.fh(15,"capitulo-15","Cap\xedtulo 15: Da modera\xe7\xe3o das penas","06:04","audiobook-capitulo-15-moderacao-das-penas.mp3")
A.bRD=new B.fh(16,"capitulo-16","Cap\xedtulo 16: Da pena de morte","17:42","audiobook-capitulo-16-pena-de-morte.mp3")
A.bR9=new B.fh(17,"capitulo-17","Cap\xedtulo 17: Do banimento e das confisca\xe7\xf5es","03:36","audiobook-capitulo-17-banimento-e-confiscacoes.mp3")
A.bRC=new B.fh(18,"capitulo-18","Cap\xedtulo 18: Da inf\xe2mia","02:38","audiobook-capitulo-18-infamia.mp3")
A.bR0=new B.fh(19,"capitulo-19","Cap\xedtulo 19: Da publicidade e da presteza das penas","05:08","audiobook-capitulo-19-publicidade-e-presteza-das-penas.mp3")
A.bR4=new B.fh(20,"capitulo-20","Cap\xedtulo 20: Que o castigo deve ser inevit\xe1vel, das gra\xe7as","04:35","audiobook-capitulo-20-castigo-inevitavel-gracas.mp3")
A.bRq=new B.fh(21,"capitulo-21","Cap\xedtulo 21: Dos asilos","03:16","audiobook-capitulo-21-asilos.mp3")
A.bQW=new B.fh(22,"capitulo-22","Cap\xedtulo 22: Do uso de p\xf4r a cabe\xe7a a pr\xeamio","02:33","audiobook-capitulo-22-cabeca-a-premio.mp3")
A.bRs=new B.fh(23,"capitulo-23","Cap\xedtulo 23: Que as penas devem ser proporcionadas aos delitos","04:21","audiobook-capitulo-23-proporcionadas.mp3")
A.bRx=new B.fh(24,"capitulo-24","Cap\xedtulo 24: Da medida dos delitos","04:16","audiobook-capitulo-24-medida.mp3")
A.bRl=new B.fh(25,"capitulo-25","Cap\xedtulo 25: Divis\xe3o dos delitos","03:11","audiobook-capitulo-25-divisao.mp3")
A.bRe=new B.fh(26,"capitulo-26","Cap\xedtulo 26: Dos crimes de lesa-majestade","00:53","audiobook-capitulo-26-lesa-majestade.mp3")
A.bRt=new B.fh(27,"capitulo-27","Cap\xedtulo 27: Dos atentados contra a seguran\xe7a dos particulares","07:14","audiobook-capitulo-27-atentados.mp3")
A.bRc=new B.fh(28,"capitulo-28","Cap\xedtulo 28: Das inj\xfarias","05:05","audiobook-capitulo-28-injurias.mp3")
A.bQY=new B.fh(29,"capitulo-29","Cap\xedtulo 29: Dos duelos","02:02","audiobook-capitulo-29-duelos.mp3")
A.bQX=new B.fh(30,"capitulo-30","Cap\xedtulo 30: Do roubo","01:59","audiobook-capitulo-30-roubo.mp3")
A.bRu=new B.fh(31,"capitulo-31","Cap\xedtulo 31: Do contrabando","02:40","audiobook-capitulo-31-contrabando.mp3")
A.bR5=new B.fh(32,"capitulo-32","Cap\xedtulo 32: Das fal\xeancias","05:56","audiobook-capitulo-32-falencias.mp3")
A.bR3=new B.fh(33,"capitulo-33","Cap\xedtulo 33: Dos delitos que perturbam a tranquilidade p\xfablica","02:33","audiobook-capitulo-33-dos-delitos-que-perturbam-a-tranquilidade-publica.mp3")
A.bRm=new B.fh(34,"capitulo-34","Cap\xedtulo 34: Da ociosidade","01:45","audiobook-capitulo-34-da-ociosidade.mp3")
A.bRa=new B.fh(35,"capitulo-35","Cap\xedtulo 35: Do suic\xeddio","07:00","audiobook-capitulo-35-do-suicidio.mp3")
A.bRb=new B.fh(36,"capitulo-36","Cap\xedtulo 36: De certos delitos dif\xedceis de constatar","05:37","audiobook-capitulo-36-de-certos-delitos-dificeis-de-constatar.mp3")
A.bRd=new B.fh(37,"capitulo-37","Cap\xedtulo 37: De uma esp\xe9cie particular de delito","02:50","audiobook-capitulo-37-de-uma-especie-particular-de-delito.mp3")
A.bRk=new B.fh(38,"capitulo-38","Cap\xedtulo 38: De algumas fontes gerais de erros e de injusti\xe7as na legisla\xe7\xe3o","04:49","audiobook-capitulo-38-de-algumas-fontes-gerais-de-erros-e-de-injusticas-na-legislacao.mp3")
A.bR_=new B.fh(39,"capitulo-39","Cap\xedtulo 39: Do esp\xedrito de fam\xedlia","07:06","audiobook-capitulo-39-do-espirito-de-familia.mp3")
A.bRn=new B.fh(40,"capitulo-40","Cap\xedtulo 40: Do esp\xedrito do fisco","04:29","audiobook-capitulo-40-do-espirito-do-fisco.mp3")
A.bR7=new B.fh(41,"capitulo-41","Cap\xedtulo 41: Dos meios de prevenir crimes","14:38","audiobook-capitulo-41-dos-meios-de-prevenir-crimes.mp3")
A.bRo=new B.fh(42,"capitulo-42","Cap\xedtulo 42: Conclus\xe3o","00:26","audiobook-capitulo-42-conclusao.mp3")
A.bRi=new B.fh(43,"apendice","Ap\xeandice","53:17","apendice.mp3")
A.vn=w([A.bRf,A.bRz,A.bRy,A.bQZ,A.bRp,A.bRj,A.bRF,A.bRA,A.bRr,A.bR1,A.bRv,A.bRE,A.bR2,A.bR8,A.bRB,A.bR6,A.bRh,A.bRw,A.bRg,A.bRD,A.bR9,A.bRC,A.bR0,A.bR4,A.bRq,A.bQW,A.bRs,A.bRx,A.bRl,A.bRe,A.bRt,A.bRc,A.bQY,A.bQX,A.bRu,A.bR5,A.bR3,A.bRm,A.bRa,A.bRb,A.bRd,A.bRk,A.bR_,A.bRn,A.bR7,A.bRo,A.bRi],C.G("o<fh>"))
A.cfv=w([Ad.uJ],x.p)
A.adj=w([],x.b)
A.rD=w([],x.v)
A.cAL=w([],x.P)
A.cUz=w(["apresentacao-do-livro","frente-apresentacao","frente-biografia","frente-prefacio","apendice"],x.s)
A.dgH={"apresentacao-do-livro":0,"frente-apresentacao":1,"frente-biografia":2,"frente-prefacio":3,"capitulo-01":4,"capitulo-02":5,"capitulo-03":6,"capitulo-04":7,"capitulo-05":8,"capitulo-06":9,"capitulo-07":10,"capitulo-08":11,"capitulo-09":12,"capitulo-10":13,"capitulo-11":14,"capitulo-12":15,"capitulo-13":16,"capitulo-14":17,"capitulo-15":18,"capitulo-16":19,"capitulo-17":20,"capitulo-18":21,"capitulo-19":22,"capitulo-20":23,"capitulo-21":24,"capitulo-22":25,"capitulo-23":26,"capitulo-24":27,"capitulo-25":28,"capitulo-26":29,"capitulo-27":30,"capitulo-28":31,"capitulo-29":32,"capitulo-30":33,"capitulo-31":34,"capitulo-32":35,"capitulo-33":36,"capitulo-34":37,"capitulo-35":38,"capitulo-36":39,"capitulo-37":40,"capitulo-38":41,"capitulo-39":42,"capitulo-40":43,"capitulo-41":44,"capitulo-42":45,apendice:46}
A.eRZ=new B.f(0,"Bem-vindo ao \xe1udio-book de dos delitos e das penas de C\xe9sar e Becaria, obra publicada em 1764, que questionou a tortura, as penas desumanas")
A.eSF=new B.f(11.54,"e a pena de morte, e defender o que a pena deve ser p\xfablica, pronta, necess\xe1ria, a menor poss\xedvel e proporcionada ao delito.")
A.f7f=new B.f(20.66,"Neste edi\xe7\xe3o, a apresenta\xe7\xe3o de Nelson Jargassia.")
A.f5D=new B.f(24.22,"Vamos come\xe7ar!")
A.czK=w([A.eRZ,A.eSF,A.f7f,A.f5D],x.v)
A.eR2=new B.f(0,"Dos delitos e das penas, \xe9 uma obra que se encerre no movimento filos\xf3fico e humanit\xe1rio da segunda metade do s\xe9culo XVIII, ao qual pertencem aos")
A.f7E=new B.f(9.34,"trabalhos dos encyclopedistas, como Volter, Rousseau, Montesquieu e tantos outros.")
A.eRR=new B.f(15.38,"Na \xe9poca, havia gra\xe7ado a tese de que as penas constitu\xedam uma esp\xe9cie de vingan\xe7a coletiva.")
A.eRc=new B.f(21.82,"Essa concep\xe7\xe3o havia induzido a aplica\xe7\xe3o de puni\xe7\xf5es de consequ\xeancias muito superiores e mais terr\xedveis que os males produzidos pelos delitos.")
A.eZr=new B.f(31.44,"Prodigalizar-se a pr\xe1tica de torturas, penas de morte, pris\xf5es desumanas, banimentos, acusa\xe7\xf5es secretas.")
A.eKA=new B.f(40.2,"Foi contra essa situa\xe7\xe3o que se insurgiu becaria.")
A.eDV=new B.f(43.52,"Sua obra foi elogiada por intelectuais, religiosos e nobres, inclusive catarina da R\xfassia.")
A.f2u=new B.f(50.3,"As cr\xedticas foram por um poucas, geralmente resultantes de interesses ego\xedsticos de magistrados e cl\xe9rigos, a humanidade encontrava novos caminhos para garantir a igualdade e a")
A.fbp=new B.f(60.76,"justi\xe7a.")
A.eXR=new B.f(61.96,"A estamos divulgando o texto por acreditarmos que deve ser lido de novo, especialmente no Brasil.")
A.f_a=new B.f(68.1,"A pr\xe1tica de torturas entre n\xf3s tem sido cada vez mais frequente.")
A.eHs=new B.f(73.06,"A pena de morte que vai sendo abolida em pa\xedses mais avan\xe7ados, aqui tem sido proposta por in\xfameros pol\xedticos raivosos.")
A.fbg=new B.f(80.97,"crian\xe7as ficam encarceradas sob condi\xe7\xf5es cru\xe9is, \xe0s vezes barbaras, ju\xedzes corruptos vivem no conforto de suas mans\xf5es, assassinos frios por serem fluentes,")
A.f_v=new B.f(92.71,"desfrutam de todas as mordomias, que o Esp\xedrito de Becaria nos ilumine.")
A.chY=w([A.eR2,A.f7E,A.eRR,A.eRc,A.eZr,A.eKA,A.eDV,A.f2u,A.fbp,A.eXR,A.f_a,A.eHs,A.fbg,A.f_v],x.v)
A.eLs=new B.f(0,"C\xe9sar e Bonessana, Marqueij Becaria, na seu emil\xe3o no ano de 1738, dedicada em par\xeds pelos Jesuitas, entregou-se com entusiasmo ao estudo da literatura e")
A.eM9=new B.f(13.46,"das matem\xe1ticas.")
A.eKo=new B.f(14.96,"Muita influ\xeancia exerceu na forma\xe7\xe3o do seu esp\xedrito, a leitura das letras pers\xe2neas de mostres que eu e de l'esprit de Elveteos.")
A.eGm=new B.f(24.44,"Deixe ent\xe3o...")
A.eOK=new B.f(25.47,"Todas as surpreocupa\xe7\xf5es se voltaram para o estudo da filosofia.")
A.eYD=new B.f(30.03,"Foi ele um dos fundadores da sociedade liter\xe1ria que se formou em Mil\xe3o e que, inspirando-se no exemplo da Dialveteos, divulgou os novos princ\xedpios da")
A.eQj=new B.f(39.93,"filosofia francesa.")
A.f8C=new B.f(41.36,"Al\xe9m disso, a fim de divulgar na It\xe1lia as ideias novas, Becaria fez parte da reda\xe7\xe3o do Jornal, o caf\xe9, que apareceu de 1764 a 1765.")
A.eD7=new B.f(55.48,"O foi mais ou menos por essa \xe9poca que, em surgindo-se contra as injusti\xe7as dos processos criminais em Voga, Becaria principiou agitar com seus amigos")
A.f3u=new B.f(65.38,"entre os quais se destacavam os irm\xe3os.")
A.f2I=new B.f(68.23,"Pietro e Alessandro V\xe9ri, os complexos problemas relacionados com a mat\xe9ria, assim teve origem o seu livro Dei Delite e Delepene.")
A.eYS=new B.f(78.41,"Receoso de persegui\xe7\xf5es, o autor mandou imprimir sua obra secretamente em Livorno e ainda assim, velando muitos pensamentos com express\xf5es vagas e indecisas.")
A.f9k=new B.f(90.29,"O tratado dos delitos e das penas \xe9 a filosofia francesa aplicada a legisla\xe7\xe3o penal.")
A.eOP=new B.f(97.24,"contra a tradi\xe7\xe3o jur\xeddica, invoca raz\xe3o e o sentimento.")
A.f_3=new B.f(101.64,"Faz-se porta-vas dos protestos da consci\xeancia p\xfablica contra os julgamentos secretos, o juramento imposto aos acusados, a tortura, a confisca\xe7\xe3o, as penas infamantes,")
A.f49=new B.f(114.26,"a desigualdade anti-castigo, a atrocidade dos suplicios, estabelece limites entre a justi\xe7a divina e a justi\xe7a humana, entre os pecados e os delitos.")
A.eLQ=new B.f(125.13,"Condena o direito de vingan\xe7a e toma por base do direito de punir a utilidade social, declara a pena de morte e nutio e reclama a")
A.eZV=new B.f(134.89,"proporcionalidade das penas aos delitos, assim como a separa\xe7\xe3o do poder judici\xe1rio e do poder legislativo.")
A.eH6=new B.f(142.35,"Nenhum livro for a...")
A.eKv=new B.f(144.14,"t\xe3o oportuno e o seu sucesso foi verdadeiramente extraordin\xe1rio, sobretudo entre os fil\xf3sofos franceses.")
A.eCV=new B.f(152.28,"O abad Morel\xea traduziu, de deroa notou, Volter comentou.")
A.eSi=new B.f(163.13,"Todos os grandes homens da Fran\xe7a manifestaram desde logo a sua admira\xe7\xe3o e seu entusiasmo.")
A.eBL=new B.f(169.51,"Em 1766, indo a Paris, Becaria foi alvo das mais vivas demonstra\xe7\xf5es de simpatia.")
A.eC2=new B.f(177.03,"No entanto, tendo regressado a Mil\xe3o, cidade que ele n\xe3o mais abandonou, teve de sofrer uma campanha infamante por parte dos seus advers\xe1rios, que ainda se")
A.fas=new B.f(186.93,"apegavam aos preconceitos e a rotina para acus\xe1-lo de heresia.")
A.eLg=new B.f(191.29,"A den\xfancia n\xe3o teve consequ\xeancias, mas Becaria ressentiu-se de tal forma que o receio de novas persegui\xe7\xf5es levou a renunciar as disserta\xe7\xf5es filos\xf3ficas.")
A.eP3=new B.f(202.25,"Em 1768, o governo austr\xedaco sabe dour de que ele recusar as ofertas de Catarina II, que procurar atra\xed-lo para S\xe3o Petersburgo, criou em seu")
A.f43=new B.f(213.97,"favor uma catedradieconomia pol\xedtica.")
A.ePk=new B.f(217.11,"Becaria morreu em Mil\xe3o, em 1791.")
A.eSm=new B.f(220.59,"4.")
A.cpk=w([A.eLs,A.eM9,A.eKo,A.eGm,A.eOK,A.eYD,A.eQj,A.f8C,A.eD7,A.f3u,A.f2I,A.eYS,A.f9k,A.eOP,A.f_3,A.f49,A.eLQ,A.eZV,A.eH6,A.eKv,A.eCV,A.eSi,A.eBL,A.eC2,A.fas,A.eLg,A.eP3,A.f43,A.ePk,A.eSm],x.v)
A.eAH=new B.f(0,"Alguns pregamentos da legisla\xe7\xe3o de um antigo povo conquistador, compilados por ordem de um pr\xedncipe que reinou a 12 s\xe9culos em Constantinopla, combinados em seguida com")
A.eZX=new B.f(10.8,"os costumes dos Lombardos e amortalhados num volumoso calhama\xe7o de coment\xe1rios, e obscuros constituem o velho acervo de opini\xf5es que uma grande parte da Europa honrou")
A.eXf=new B.f(22.86,"com o nome de leis, e mesmo hoje o preconceito da rotina.")
A.eEZ=new B.f(27.05,"t\xe3o funesto quanto generalizado, faz que uma opini\xe3o de carposou uma velha pr\xe1tica indicada por claro.")
A.eZE=new B.f(34.68,"Um, supl\xedcio imaginado com barba para complac\xeancia por Francisco.")
A.f0n=new B.f(39.1,"Tr\xeas, o que sejam as regras que friamente seguem esses homens, que deveriam tremer quando deciden da vida e fortuna dos seus considerados.")
A.eDA=new B.f(48.24,"\xc9 esse c\xf3digo informe que n\xe3o passa de produ\xe7\xe3o mostruosa dos s\xe9culos mais barbaros que eu quero examinar nesta obra.")
A.eRd=new B.f(56.24,"Limitar-me, e por\xe9m, ao sistema criminal.")
A.f5C=new B.f(59.32,"cujos abusos ou usarei a sinalar aos que est\xe3o encarregados de proteger a felicidade p\xfablica, sempre a ocupa\xe7\xe3o de dar ao meu estilo o encanto que")
A.f7h=new B.f(68.74,"sedusa a impaci\xeancia dos leitores vulgares.")
A.eZe=new B.f(71.82,"Se pode investigar livremente a verdade, se me levei acima das opini\xf5es comuns, devo tal independ\xeancia, a indulg\xeancia e as luzes do governo sobre o qual")
A.eBl=new B.f(81.96,"tem a felicidade de viver.")
A.eYq=new B.f(83.98,"Os grandes reis e pr\xedncipes que querem a felicidade dos homens que governam s\xe3o amigos da verdade.")
A.eQW=new B.f(90.42,"Quando esta lisa revelada por um fil\xf3sofo, que, do fundo do seu retiro, mostra uma coragem isenta de fanatismo e se contenta em combater com as")
A.eXr=new B.f(100.34,"armas da raz\xe3o, as empresas da viol\xeancia e da intriga.")
A.f2C=new B.f(104.11,"De resto, examinando-se os abusos de que vamos falar, verificar-se h\xe1 que os mesmos constituem a s\xe1tira e a vergonha dos s\xe9culos passados, mas")
A.f_G=new B.f(114.57,"n\xe3o do nosso s\xe9culo e dos seus legisladores.")
A.eIO=new B.f(117.83,"Se algu\xe9m quiser dar minha honra de criticar meu livro, trate antes de aprender bem o fim que me propuz.")
A.f_I=new B.f(125.27,"Longe de pensar em diminuir a autoridade leg\xedtima, versiar que todos os meus esfor\xe7os s\xf3 visam a emgrandecela, e esta se emgrandecer\xe1, de fato, quando a")
A.fbn=new B.f(136.47,"opini\xe3o p\xfablica for mais poderosa do que a for\xe7a, quando a indulg\xeancia e a humanidade fizerem que Doe aos pr\xedncipes do seu poder.")
A.eMA=new B.f(145.79,"Cr\xedticos ouve, cujas inten\xe7\xf5es n\xe3o podiam ser honestas, que atacaram esta obra, alterando-a...")
A.eKp=new B.f(172.68,"N\xe3o se pode estabelecer compara\xe7\xe3o entre a primeira e as duas \xfaltimas, do ponto de vista dos seus fins principais.")
A.f_2=new B.f(180.12,"Completam-se por\xe9m, ao tenderem igualmente para tornar os homens felizes na Terra.")
A.eY8=new B.f(185.74,"Discutir as rela\xe7\xf5es das conven\xe7\xf5es sociais n\xe3o significa atacar as rela\xe7\xf5es que podem encontrar-se entre a revela\xe7\xe3o e a lei natural.")
A.f1C=new B.f(194.68,"Uma vez que esses princ\xedpios divinos, embora imut\xe1veis, foram de mil modos desnaturados nos esp\xedritos corruptos, ou pela maldade humana, ou pelas falsas religi\xf5es,")
A.eNq=new B.f(206.64,"ou pelas ideias arbitrares da virtude do v\xedcio, deve parecer necess\xe1rio examinar ponto de lado quaisquer considera\xe7\xf5es estranhas, os resultados das simples conven\xe7\xf5es humanas.")
A.eEW=new B.f(219.04,"Queras as conven\xe7\xf5es tenham sido feitas realmente, quer se suponham vantajosas para Todas as opini\xf5es, todos os sistemas de moral, devem reunir-se necessariamente nesse ponto")
A.eBH=new B.f(230.41,"e nunca se louvariam bastante os lov\xe1veis esfor\xe7os tendentes a reconduzir os mais obcinados e os mais incr\xe9dulos aos princ\xedpios que levam os homens a viver")
A.eOF=new B.f(240.11,"em sociedade.")
A.eGo=new B.f(241.6,"podem pois distinguir-se tr\xeas esp\xe9cies de virtudes e divisios.")
A.eIT=new B.f(245.52,"Cuja fonte est\xe1 igualmente na religi\xe3o, na lei natural e nas conven\xe7\xf5es pol\xedticas.")
A.eO6=new B.f(251.14,"Jamais devem essas tr\xeas esp\xe9cies estar em contradi\xe7\xe3o entre si.")
A.eZZ=new B.f(255.54,"N\xe3o alcan\xe7am com tudo, os mesmos resultados e n\xe3o obrigam aos mesmos deveres.")
A.eRO=new B.f(261.12,"A lei natural exige menos que a revela\xe7\xe3o e as conven\xe7\xf5es sociais menos que a lei natural.")
A.eUM=new B.f(267.32,"Assim, \xe9 muito importante de distinguir bem os efeitos dessas conven\xe7\xf5es.")
A.eSs=new B.f(270.89,"Estu\xea, dos pactos expressos, aut\xe1citos que os homens se impuseram, porque nisso deve residir o exerc\xedcio leg\xedtimo da for\xe7a, nessas rela\xe7\xf5es de homem a homem, que")
A.f6P=new B.f(282.13,"n\xe3o exigem a miss...")
A.f51=new B.f(283.55,"especial do ser supremo.")
A.f1t=new B.f(285.57,"Pode dizer-se, portanto, com raz\xe3o que as ideias da virtude pol\xedtica s\xe3o vari\xe1veis.")
A.eRa=new B.f(291.11,"As da virtude natural seriam sempre claras e precisas, se as fraquezas e as paix\xf5es humanas n\xe3o empanassem a sua pureza.")
A.f_9=new B.f(298.92,"As ideias da virtude religiosa s\xe3o imut\xe1veis e constantes porque foram imediatamente reveladas pelo pr\xf3prio Deus, que as conserva inalter\xe1veis.")
A.f8n=new B.f(308.75,"Pode, pois, aquele que fala das conven\xe7\xf5es sociais e dos seus resultados, ser\xe1 causado de mostrar princ\xedpios contr\xe1rios, al\xe9m natural ou a revela\xe7\xe3o, por nada de")
A.eXQ=new B.f(318.93,"dizer a respeito.")
A.eDr=new B.f(320.25,"Se diz que o estado de guerra precedeu a reuni\xe3o dos homens em sociedade, \xe9 o caso de compar\xe1-lo a Hobbes, que n\xe3o sup\xf5e para")
A.eVo=new B.f(328.65,"o homem isolado, nenhum dever, nenhuma obriga\xe7\xe3o natural.")
A.eXV=new B.f(332.75,"N\xe3o se pode, ao contr\xe1rio, considerar o que ele diz como um fato, que foi t\xe3o somente a consequ\xeancia da corrup\xe7\xe3o humana e da aus\xeancia das")
A.eAz=new B.f(341.45,"leis.")
A.eVK=new B.f(342.29,"Enfim, n\xe3o \xe9 um erro censurar um escritor que examina os efeitos das conven\xe7\xf5es sociais por n\xe3o admitir antes de tudo a exist\xeancia mesma dessas conven\xe7\xf5es.")
A.eL3=new B.f(353.07,"A justi\xe7a divina e a justi\xe7a natural s\xe3o por sua ess\xeancia constantes e invari\xe1veis, porque as rela\xe7\xf5es existentes entre dois objetos da mesma natureza n\xe3o podem")
A.f1w=new B.f(363.91,"mudar nunca.")
A.eQY=new B.f(365.05,"Mas, a justi\xe7a humana, ou se sequer a justi\xe7a pol\xedtica, n\xe3o sendo mais do que uma rela\xe7\xe3o estabelecida entre uma a\xe7\xe3o e o estado vari\xe1vel da")
A.f0K=new B.f(375.35,"sociedade, tamb\xe9m pode variar, a medida que essa a\xe7\xe3o se torne vantajosa ou necess\xe1ria ao estado social.")
A.eE6=new B.f(383.07,"S\xf3 se pode determinar bem a natureza dessa justi\xe7a, examinando com a aten\xe7\xe3o as rela\xe7\xf5es complicadas das inconstantes combina\xe7\xf5es que governam os homens.")
A.eBp=new B.f(394.09,"Todos esses princ\xedpios, essencialmente distintos, chegam a confundir-se, j\xe1 n\xe3o \xe9 poss\xedvel raciocinar com clareza sobre os assuntos pol\xedticos.")
A.f7K=new B.f(404.23,"Cabe aos te\xf3logos estabelecer os limites do justo e do injusto, segundo a maldade ou a bondade interior da a\xe7\xe3o.")
A.faF=new B.f(412.4,"Ao publicista cabe determinar tais limites em pol\xedtica, isto \xe9 sobre as rela\xe7\xf5es do bem e do mal que a a\xe7\xe3o possa fazer a sociedade.")
A.eMr=new B.f(422.06,"Esse \xfaltimo objeto n\xe3o pode acarretar nenhum preju\xedzo ao outro, porque todos sabem quanto a virtude pol\xedtica est\xe1 baixo das virtudes inalter\xe1veis, que \xe9 manon da")
A.fb1=new B.f(433.48,"divindade.")
A.f35=new B.f(434.48,"Repito pois, que se quiserem dar ao meu livro a honra de uma cr\xedtica, n\xe3o come\xe7em por me atribuir princ\xedpios contr\xe1rios \xe0 virtude ou \xe0 religi\xe3o,")
A.eZW=new B.f(443.98,"pois est\xe1is princ\xedpios n\xe3o s\xe3o os meus.")
A.f7I=new B.f(446.6,"Em lugar de me assinar como um \xedmpio, ou um sedicioso, cont\xeandense em mostrar que sou mal l\xf3gico ou ignorante pol\xedtico.")
A.f03=new B.f(455.44,"N\xe3o tremam a cada proposi\xe7\xe3o em que defendo os interesses da humanidade, verifiquem a inutilidade de minhas m\xe1ximas e os perigos que podem ter minhas opini\xf5es.")
A.eTE=new B.f(465.84,"Fa\xe7am-me ver as vantagens das pr\xe1ticas recebidas.")
A.eCu=new B.f(469.32,"Dei um testemunho p\xfablico dos meus princ\xedpios religiosos e da minha submiss\xe3o ao soberano, ao responder as notas e observa\xe7\xf5es que se publicaram contra a minha")
A.eCz=new B.f(478.58,"obra.")
A.f7l=new B.f(479.56,"Devo guardar sil\xeancio em rela\xe7\xe3o aos escritores que doura avante, somem opuserem as mesmas obje\xe7\xf5es, mas aquele que poserem sua cr\xedtica, dec\xeancia e o respeito que")
A.f8o=new B.f(490.36,"os homens honestos se devem entre si e quem e ver bastante os luzes para n\xe3o me obrigar a demonstrar-lhe os princ\xedpios mais simples de")
A.eNx=new B.f(498.8,"qualquer natureza que sejam encontrar\xe1 em mim um homem insapressado a defender suas opini\xf5es particulares do que um tranquilo amigo da verdade, pronta a confessar os")
A.fb0=new B.f(509.96,"seus erros.")
A.cXO=w([A.eAH,A.eZX,A.eXf,A.eEZ,A.eZE,A.f0n,A.eDA,A.eRd,A.f5C,A.f7h,A.eZe,A.eBl,A.eYq,A.eQW,A.eXr,A.f2C,A.f_G,A.eIO,A.f_I,A.fbn,A.eMA,A.eKp,A.f_2,A.eY8,A.f1C,A.eNq,A.eEW,A.eBH,A.eOF,A.eGo,A.eIT,A.eO6,A.eZZ,A.eRO,A.eUM,A.eSs,A.f6P,A.f51,A.f1t,A.eRa,A.f_9,A.f8n,A.eXQ,A.eDr,A.eVo,A.eXV,A.eAz,A.eVK,A.eL3,A.f1w,A.eQY,A.f0K,A.eE6,A.eBp,A.f7K,A.faF,A.eMr,A.fb1,A.f35,A.eZW,A.f7I,A.f03,A.eTE,A.eCu,A.eCz,A.f7l,A.f8o,A.eNx,A.fb0],x.v)
A.f1W=new B.f(0,"As vantagens da sociedade devem ser igualmente repartidas entre todos os seus membros.")
A.f3V=new B.f(5.36,"No entanto, entre os homens reunidos, nota-se a tend\xeancia cont\xednua de acumular no menor n\xfamero os privil\xe9gios, o poder e a felicidade, para s\xf3 deixar")
A.eFi=new B.f(15.5,"a maioria miser e fraqueza.")
A.eX3=new B.f(17.92,"S\xf3 com boas leis podem pedir citais abusos.")
A.eOz=new B.f(21.4,"Mais ordinario, os homens abandonam a leis provis\xf3rias e a prud\xeancia do momento o cuidado de regular os neg\xf3cios mais importantes.")
A.eZY=new B.f(29.84,"Quando n\xe3o nos confiam, a descri\xe7\xe3o daqueles mesmos cujo interesse \xe9 o porce, as melhores institui\xe7\xf5es e as leis mais S\xe1bias, al\xe9m disso, n\xe3o \xe9 sen\xe3o")
A.eEA=new B.f(40.54,"depois de ter invagado por muito tempo no meio dos erros mais funestos, depois de terem exposto mil vezes a pr\xf3pria liberdade e a pr\xf3pria exist\xeancia")
A.eRM=new B.f(50.16,"que cansado de sofrer, reduzidos aos \xfaltimos extremos, os homens se determinam.")
A.f7V=new B.f(56.24,"Premediar os males que usam a fligen, ent\xe3o finalmente, abrem os olhos a essas verdades palp\xe1veis, que por sua simplicidade mesma escapam aos esp\xedritos vulgares, incapazes")
A.eSW=new B.f(68.24,"de analisar os objetos e acostumados a receber sem exame e sobre palavra.")
A.eER=new B.f(73.93,"Todas as impress\xf5es que se lhes queiram dar.")
A.eDi=new B.f(76.89,"Abramos a hist\xf3ria, veremos que as leis que deveriam ser conven\xe7\xf5es feitas livremente entre homens livres n\xe3o foram, o mais das vezes, se n\xe3o instrumento das")
A.f04=new B.f(87.21,"paix\xf5es da minoria, ou produto do acaso e do momento, e nunca obra de um prudente observador.")
A.eFV=new B.f(94.15,"Da natureza humana, que tenha sabido dirigir todas as a\xe7\xf5es da sociedade com este \xfanico fim, todo bem estar poss\xedvel para a maioria.")
A.eN7=new B.f(103.66,"Felizes as na\xe7\xf5es, se h\xe1 algumas, que n\xe3o esperaram que revolu\xe7\xf5es lentas e vissitude incertas fizessem do excesso do mal uma orienta\xe7\xe3o para o bem e")
A.eOn=new B.f(115.68,"que mediante leis s\xe1bias, apressaram a passagem de um para o outro.")
A.f80=new B.f(120.51,"Como \xe9 digno de todo reconhecimento do g\xeanero humano o fil\xf3sofo C\xe9sske, do fundo do seu retiro obscuro e desprezado, teve a coragem de lan\xe7ar na")
A.eAF=new B.f(129.75,"sociedade as primeiras sementes por tanto tempo em frut\xedferas das verdades \xfateis.")
A.f33=new B.f(136.07,"As verdades fil\xf3soficas, por toda parte divulgadas atrav\xe9s da imprensa, revelaram, enfim, as verdadeiras rela\xe7\xf5es que unem o soberano aos s\xfaditos e os povos entre si.")
A.ePn=new B.f(147.98,"O com\xe9rcio animou-se e entre as na\xe7\xf5es ele voce uma guerra industrial, a \xfanica digna dos homens s\xe1bios e dos povos policiados.")
A.eTq=new B.f(157.06,"Mas se as luzes do nosso s\xe9culo j\xe1 produziram alguns resultados, longe est\xe3o de ter dissipado todos os preconceitos que t\xednhamos.")
A.eGG=new B.f(165.96,"Ningu\xe9m se levantou, se n\xe3o fronchamente.")
A.eED=new B.f(168.88,"Contra barbare das penas em uso nos nossos tribunais.")
A.eFY=new B.f(172.62,"Ningu\xe9m se ocupou com reformar a irregularidade dos processos criminais.")
A.eVR=new B.f(177.06,"Essa parte da legisla\xe7\xe3o t\xe3o importante quanto descurada em toda a Europa.")
A.f6j=new B.f(182.32,"Haramente, se procurou destruir, em seus fundamentos, as s\xe9ries de erros acumulados desde v\xe1rios s\xe9culos, e muito poucas pessoas tentaram reprimir, pela for\xe7a das verdades imut\xe1veis,")
A.eNJ=new B.f(194.84,"os abusos de um poder sem limites e fazer cessar os exemplos bem frequentes.")
A.eFG=new B.f(200.57,"Dessa fria atrocidade que os homens poderosos encaram como um dos seus direitos.")
A.eLw=new B.f(206.29,"Entretanto, os dolorosos gemidos do fraco, sacrificando a ignor\xe2ncia cruel e aos opulentos covardes, os tormentos atroses que abarbarem fl\xedgeo por crimes sem provas ou por")
A.eII=new B.f(218.79,"delitos quim\xe9ricos, o aspecto abomin\xe1vel dos chadrezes e das masmorras cujo horror.")
A.eNM=new B.f(225.48,"\xc9 ainda aumentado pelo supl\xedcio mais insuport\xe1vel para os infelizes, a incerteza.")
A.f4r=new B.f(231.68,"Tanto os m\xe9todos odiosos espalhados por toda parte deveriam ter despertado a aten\xe7\xe3o dos fil\xf3sofos, essa esp\xe9cie de magistrados que dirigem as opini\xf5es humanas.")
A.eDl=new B.f(243.34,"O imortal Montesquieu...")
A.eLN=new B.f(245.44,"S\xf3 ocasionalmente pode abordar essas importantes mat\xe9rias.")
A.eKg=new B.f(249.46,"Se eu seguir as pegadas luminosas desse grande homem, \xe9 que a verdade \xe9 uma e a mesma em toda parte, mas os que sabem pensar")
A.eQw=new B.f(258.18,"e \xe9 somente para estes que escrevo saber\xe3o distinguir meus passos dos seus.")
A.eI5=new B.f(264.11,"Sentir-me a Ifelisse, como ele, puder ser objeto do vo\xe7o secreto reconhecimento, \xf3 voz de c\xedplos, obscuros e pass\xedficos da raz\xe3o.")
A.eLi=new B.f(274.19,"Sentir-me a Ifelisse, puder excitar alguma vez esse f\xeameto pelo qual asalmas sens\xedveis respondem h\xe1.")
A.f4P=new B.f(281.25,"Vos dos defensores da humanidade, seria este, talvez, o momento de examinar e distinguir as diferentes esp\xe9cies de delitos e a maneira de pun\xedlos, mas o")
A.eQz=new B.f(291.95,"n\xfamero e a variedade dos dos crimes, segundo as diversas circunst\xe2ncias de tempo e de lugar, nos lan\xe7aria um num atalho imenso e fatigante.")
A.eXm=new B.f(300.68,"Contentar-me e ai pois com indicar os princ\xedpios mais gerais, as faltas mais comuns e os erros mais funestos, evitando igualmente os excessos dos que,")
A.f6Y=new B.f(311.56,"por um amor mal entendido da liberdade, procuram introduzir a desorden e dos que desejariam submeter.")
A.f8f=new B.f(318.88,"O mundo est\xe1 regularidade dos claustros, mas qual \xe9 a origem das penas e qual o fundamento do direito de punir?")
A.eVg=new B.f(327.06,"Quais ser\xe3o as puni\xe7\xf5es aplic\xe1veis aos diferentes crimes?")
A.f9i=new B.f(330.9,"Ser\xe1 a pena de morte verdadeiramente \xfatil, necess\xe1ria, indispens\xe1vel para a seguran\xe7a e a boa ordem da sociedade?")
A.eCg=new B.f(338.76,"Ser\xe3o justos os tormentos e as torturas?")
A.eW2=new B.f(341.64,"Conduzir\xe3o ao fim que as leis se prop\xf5em?")
A.eVr=new B.f(344.33,"Quais os melhores meios de prevenir os delitos?")
A.f6x=new B.f(347.33,"Ser\xe3o as mesmas penas igualmente \xfateis em todos os tempos, que influ\xeancia exercem sobre os costumes.")
A.eYW=new B.f(353.77,"Todos esses problemas merecem que se procure resolv\xea-los com essa...")
A.fab=new B.f(357.64,"Precis\xe3o geom\xe9trica, que truunfa da destreza dos sofismas, das d\xfavidas t\xedmidas e das sedu\xe7\xf5es da iloqu\xeancia.")
A.eBB=new B.f(366.02,"Sentirmeia feliz se n\xe3o tivesse outro m\xe9rito al\xe9m do de ter sido primeiro que apresentou na It\xe1lia, com maior clareza, o que outras na\xe7\xf5es usaram escrever")
A.eD6=new B.f(376.1,"e come\xe7am a praticar.")
A.ePG=new B.f(378.14,"Mas se, ao sustentar os direitos do g\xeanero humano e da verdade invenc\xedvel, contribuir para salvar da morte atroz, algumas das treinas C\xeantes?")
A.cnp=w([A.f1W,A.f3V,A.eFi,A.eX3,A.eOz,A.eZY,A.eEA,A.eRM,A.f7V,A.eSW,A.eER,A.eDi,A.f04,A.eFV,A.eN7,A.eOn,A.f80,A.eAF,A.f33,A.ePn,A.eTq,A.eGG,A.eED,A.eFY,A.eVR,A.f6j,A.eNJ,A.eFG,A.eLw,A.eII,A.eNM,A.f4r,A.eDl,A.eLN,A.eKg,A.eQw,A.eI5,A.eLi,A.f4P,A.eQz,A.eXm,A.f6Y,A.f8f,A.eVg,A.f9i,A.eCg,A.eW2,A.eVr,A.f6x,A.eYW,A.fab,A.eBB,A.eD6,A.ePG],x.v)
A.eX4=new B.f(0,"A moral pol\xedtica n\xe3o pode proporcionar a sociedade nenhuma vantagem dur\xe1vel, se n\xe3o for fundada sobre sentimentos em deleves do cora\xe7\xe3o do homem.")
A.f5L=new B.f(10.46,"Toda lei que n\xe3o for estabelecida sobre essa base encontrar\xe1 sempre uma resist\xeancia a qual ser\xe1 constrangida a ceder.")
A.f2E=new B.f(18.36,"Assim, a menor for\xe7a, continuamente aplicada, destr\xf3i por fim um corpo que pare\xe7a s\xf3lido, porque ele comunicou o movimento violento.")
A.eQD=new B.f(27.85,"Consultemos p\xf3s o cora\xe7\xe3o humano, acharemos nele os princ\xedpios fundamentais do direito de punir.")
A.f0m=new B.f(35.21,"Ningu\xe9m fez gratuitamente o sacrif\xedcio de uma por\xe7\xe3o de sua liberdade, visando \xfanicamente ao bem p\xfablico.")
A.f1U=new B.f(42.23,"Tais quimeras s\xf3 se encontram nos romances.")
A.eVk=new B.f(45.47,"Cada homem s\xf3 por seus interesses est\xe1 ligado a diferentes combina\xe7\xf5es pol\xedticas deste globo e cada qual desejaria, se fosse poss\xedvel, n\xe3o estar ligado pelas conven\xe7\xf5es")
A.eFj=new B.f(56.81,"que obrigam os outros homens.")
A.f2W=new B.f(58.89,"Sendo a multiplica\xe7\xe3o do g\xeanero humano, embora lenta e pouco consider\xe1vel, Muito superior aos meios que apresentava natureza est\xe9rio e abandonada para satisfazer necessidades que se")
A.fao=new B.f(71.26,"tornavam cada dia mais numerosas e se cruzavam de mil maneiras, os primeiros homens, at\xe9 ent\xe3o selvagens, se viram for\xe7ados a reunir-se.")
A.eP0=new B.f(81.94,"Formadas algumas sociedades, logo se estabeleceram novas, na necessidade em que se ficou de resistir as primeiras, e assim viveram essas ordas, como tinham feitos indiv\xedduos,")
A.eW8=new B.f(93.58,"continua estado de guerra entre si.")
A.eYd=new B.f(96.12,"As leis foram as condi\xe7\xf5es que reuniram os homens, a princ\xedpio independentes isolados sobre a superf\xedcie da Terra.")
A.eIg=new B.f(103.6,"Can\xe7ados de s\xf3 viver no meio de temores e de encontrar inimigos por toda parte, fatigados de uma liberdade que \xe9 incerteza de conserv\xe1-la tornave")
A.eCx=new B.f(113.4,"n\xfatil, sacrificar uma parte dela para gozar do resto com mais seguran\xe7a.")
A.eZz=new B.f(119.18,"A soma de todas essas por\xe7\xf5es de liberdade sacrificar e cada assim ao bem-geral, formou a soberania da na\xe7\xe3o, e aquele que foi encarregado pelas")
A.eTK=new B.f(129.18,"leis do dep\xf3sito, das liberdades e dos cuidados da administra\xe7\xe3o, foi proclamado o soberano do povo.")
A.eG0=new B.f(136.78,"N\xe3o bastava, por\xe9m, ter formado esse dep\xf3sito.")
A.f5r=new B.f(140.26,"Era preciso proteger-lo contra as usorpa\xe7\xf5es de cada particular.")
A.f40=new B.f(144.52,"pois tal \xe9 a tend\xeancia do homem para o despotismo, que ele procura sem cessar, n\xe3o s\xf3 retirar da massa comum sua por\xe7\xe3o de liberdade, mas")
A.f3B=new B.f(153.98,"ainda usurpara dos outros.")
A.eR_=new B.f(156.64,"Era o necess\xe1rio meio sens\xedveis e bastante poderosos para cumprimir esse esp\xedrito desp\xf3tico, que logo tornou a mergulhar a sociedade no seu antigo caos.")
A.f7n=new B.f(167.46,"Esses meios foram as penas estabelecidas contra os infratores das leis.")
A.eDU=new B.f(172.09,"disse eu que esses meios tiveram de ser sens\xedveis, porque a experi\xeancia fez ver quanto a maioria est\xe1 longe de adotar princ\xedpios est\xe1veis de conduta.")
A.eZa=new B.f(182.19,"Notas-se em todas as partes do mundo f\xedsico e moral, um princ\xedpio universal de dissolu\xe7\xe3o.")
A.f91=new B.f(188.23,"Cuja\xe7\xe3o s\xf3 pode ser obestada nos seus efeitos sobre a sociedade, por meios que impressionam imediatamente os sentidos e que se fixam nos esp\xedritos, para contrabalan\xe7ar")
A.eKk=new B.f(199.27,"por impress\xf5es vivas \xe0 for\xe7a das paix\xf5es particulares, quase sempre opostas ao bem-geral.")
A.f4f=new B.f(205.71,"Qualquer outro meio seria insuficiente.")
A.eK8=new B.f(208.54,"Quando as paix\xf5es s\xe3o vivamente abaladas pelos objetos presentes, os mais s\xe1bios discursos, a iloqu\xeancia mais arrebatadora, as verdades mais sublimis, n\xe3o passam para elas de")
A.eUV=new B.f(221.06,"um freio impotente que logo despeda\xe7am.")
A.eB2=new B.f(224.36,"Por conseguinte, s\xf3 necessidade constrange os homens a ceder uma parte de sua liberdade.")
A.eG4=new B.f(230.4,"Da\xed resulta que cada um s\xf3 consente em porno dep\xf3sito comum, a menor por\xe7\xe3o poss\xedvel dela.")
A.f7w=new B.f(237.52,"Isto \xe9, precisamente o que era preciso para impenhar os outros em mant\xea-lo, na p\xf3sse do resto.")
A.f2i=new B.f(244.14,"O conjunto de todas essas pequenas por\xe7\xf5es de liberdade \xe9 o fundamento do direito de punir.")
A.eM0=new B.f(250.3,"Todo exerc\xedcio do poder que se afastar dessa base \xe9 abuso e n\xe3o justi\xe7a.")
A.eFN=new B.f(256.06,"\xc9 um poder de fato e n\xe3o de direito.")
A.f6H=new B.f(258.88,"\xc9 uma usurpa\xe7\xe3o e n\xe3o mais um poder leg\xedtimo.")
A.eZt=new B.f(262.96,"As penas que ultrapassam a necessidade de conservar o dep\xf3sito da salva\xe7\xe3o p\xfablica s\xe3o injustas por sua natureza.")
A.eHu=new B.f(270.52,"E tanto mais justa ser\xe3o quanto mais sagrada e enviol\xe1vel for a seguran\xe7a e maior a liberdade que o soberano conservar\xe1 os s\xfaditos.")
A.c6W=w([A.eX4,A.f5L,A.f2E,A.eQD,A.f0m,A.f1U,A.eVk,A.eFj,A.f2W,A.fao,A.eP0,A.eW8,A.eYd,A.eIg,A.eCx,A.eZz,A.eTK,A.eG0,A.f5r,A.f40,A.f3B,A.eR_,A.f7n,A.eDU,A.eZa,A.f91,A.eKk,A.f4f,A.eK8,A.eUV,A.eB2,A.eG4,A.f7w,A.f2i,A.eM0,A.eFN,A.f6H,A.eZt,A.eHu],x.v)
A.eMb=new B.f(0,"A primeira consequ\xeancia desses princ\xedpios \xe9 que s\xf3 as leis podem fixar as penas de cada delito e que o direito de fazer leis penais n\xe3o")
A.eHt=new B.f(9.12,"pode residir se n\xe3o na pessoa do legislador, que representa toda a sociedade unida por um contrato social.")
A.eGT=new B.f(16.49,"Ora, o magistrado, que tamb\xe9m faz parte da sociedade, n\xe3o pode com justi\xe7a, inflingir a outro membro dessa sociedade uma pena que n\xe3o seja estatu\xedda pela")
A.f4x=new B.f(26.99,"lei.")
A.f0M=new B.f(27.83,"E do momento em que o ju\xedzer mais severo do que a lei, ele \xe9 injusto, pois acrescenta um castigo.")
A.eAL=new B.f(34.06,"Novo ao que j\xe1 est\xe1 determinado.")
A.f4Z=new B.f(36.42,"Segue-se que nenhuma distrado pode, mesmo sob o pretexto do bem p\xfablico, aumentar a pena pronunciada contra o crime de um cidad\xe3o.")
A.f5Y=new B.f(45.2,"A segunda consequ\xeancia \xe9 que o soberano que representa a pr\xf3pria sociedade s\xf3 pode fazer leis gerais, as quais todos devem submeter-se.")
A.eC4=new B.f(54.88,"N\xe3o le compete, por\xe9m, julgar-se algu\xe9m violou essas leis.")
A.eCs=new B.f(58.8,"Com o efeito, no caso de um delito, h\xe1 duas partes, o soberano que afirma que o contrato social foi violado e o acusado que nega")
A.f78=new B.f(67.92,"essa viola\xe7\xe3o.")
A.eP_=new B.f(69.2,"\xc9 preciso, pois, que haja entre ambos um terceiro que decida contesta\xe7\xe3o.")
A.ePy=new B.f(74.64,"Esse terceiro \xe9 o magistrado, cuja senten\xe7a deve ser sem apelo e que deve simplesmente pronunciar se h\xe1 um delito ou se n\xe3o h\xe1.")
A.eAQ=new B.f(84.12,"Em terceiro lugar, mesmo que a atrocidade das mesmas n\xe3o fosse reprovada pela filosofia, M\xe3e das virtudes ben\xe9ficas e, por essa raz\xe3o esclarecida que prefere governar")
A.f1H=new B.f(96.2,"homens felizes e livres, adominar covardemente um rebanho de time dos escravos, mesmo que os castigos cru\xe9is n\xe3o se opusessem diretamente ao bem p\xfablico e ao")
A.eXd=new B.f(107.22,"fim que se lisa atribui, o de impedir os crimes bastar\xe1 a provar que essa cruelidade \xe9 in\xfatil, para que se deva consider\xe1-la como odiosa,")
A.eVW=new B.f(117.72,"revoltante, contr\xe1ria toda justi\xe7a e a pr\xf3pria natureza do contrato social.")
A.cgF=w([A.eMb,A.eHt,A.eGT,A.f4x,A.f0M,A.eAL,A.f4Z,A.f5Y,A.eC4,A.eCs,A.f78,A.eP_,A.ePy,A.eAQ,A.f1H,A.eXd,A.eVW],x.v)
A.eQ0=new B.f(0,"Resulta ainda, dos princ\xedpios estabelecidos precedentemente, que os ju\xedzes dos crimes n\xe3o podem ter o direito de interpretar as leis penais pela raz\xe3o mesma de que")
A.eLM=new B.f(10.62,"n\xe3o s\xe3o legisladores.")
A.eWn=new B.f(12.43,"Os ju\xedzes n\xe3o receberam as leis como uma tradi\xe7\xe3o dom\xe9stica, ou como um testamento dos nossos antepassados, que aos seus descendentes, deixaria apenas a miss\xe3o de")
A.eIh=new B.f(21.87,"obedecer.")
A.eWQ=new B.f(22.99,"Receben as da sociedade viva, ou do soberano, que \xe9 representante dessa sociedade como depositar o leg\xedtimo do resultado atual da vontade de todos.")
A.eCJ=new B.f(32.77,"N\xe3o se julgue que a autoridade das leis esteja fundada na obriga\xe7\xe3o de executar antigas conven\xe7\xf5es.")
A.eIK=new B.f(39.03,"Essas velhas conven\xe7\xf5es s\xe3o nulas, pois n\xe3o puderam ligar vontades que n\xe3o existiam, n\xe3o se pode sem justi\xe7a exigir sua execu\xe7\xe3o, seria reduzir os homens a")
A.f0N=new B.f(50.05,"n\xe3o passar de um viu-reb\xe2neo sem vontade sem direitos.")
A.eJw=new B.f(53.85,"As leis emprestam sua for\xe7a da necessidade de orientar os interesses particulares para o bem-geral e do juramento formal ou t\xe1ssito que o cidad\xe3o vivos")
A.eMG=new B.f(63.87,"voluntariamente fizeram ao rei.")
A.eTi=new B.f(66.35,"Qual ser\xe1, pois, o leg\xedtimo interprete das leis?")
A.eRY=new B.f(71.69,"o deposit\xe1rio das vontade atuais de todos, e n\xe3o ju\xedze, cujo dever consiste exclusivamente em examinar-se tal homem, praticou ou n\xe3o, um ato contr\xe1rio \xe0s")
A.f3G=new B.f(83.35,"leis.")
A.eJJ=new B.f(84.2,"O juiz deve fazer um psilogismo perfeito, a maior deve ser a lei geral, a menor, a a\xe7\xe3o conforme ou n\xe3o a lei, a consequ\xeancia, a")
A.eYi=new B.f(95.12,"liberdade ou a pena.")
A.eWa=new B.f(97.08,"Se o juiz por constrangido a fazer um racioc\xednio a mais, ou se o fizer por conta pr\xf3pria, tudo se torna em certo e obscuro.")
A.eKK=new B.f(105.84,"Nada mais perigoso do que o Axioma comum, de que \xe9 preciso consultar o Esp\xedrito da Lei.")
A.eXx=new B.f(112.46,"Adotar-ta o Axioma \xe9 romper todos os diques e abandonar as leis atorrente das opini\xf5es.")
A.f8I=new B.f(119.38,"Essa verdade me parece demonstrada, embora a pare\xe7a um paradoxo aos Esp\xedritos vulgares que se impressionam mais fortemente com uma pequena desorden atual, do que com")
A.f_1=new B.f(130.48,"consequ\xeancias distantes, mais mil vezes mais funestas.")
A.f7D=new B.f(135.12,"s\xf3 princ\xedpio falso estabelecido numa na\xe7\xe3o.")
A.eHJ=new B.f(138.9,"Todos os nossos conhecimentos, todas as nossas ideias se mant\xe9m.")
A.eCv=new B.f(143.48,"Quanto mais complicadas, tanto maiores s\xe3o as suas rela\xe7\xf5es e resultados.")
A.eKQ=new B.f(148.44,"cada homem tem sua maneira pr\xf3pria de ver, e o mesmo homem, em diferentes \xe9pocas, v\xea diversamente os mesmos objetos.")
A.eSh=new B.f(156.7,"O esp\xedrito de uma lei seria, pois, o resultado da boa ou uma l\xf3gica de um juiz, de uma digest\xe3o f\xe1cil ou penosa, da fraqueza do")
A.eOd=new B.f(165.84,"acusado, da viol\xeancia das paix\xf5es do magistrado, de suas rela\xe7\xf5es confendido, enfim, de todas as pequenas causas que mudam, as apar\xeancias e desnaturam os objetos no")
A.eZ2=new B.f(178.1,"Esp\xedrito Inconstante do Homem.")
A.f02=new B.f(180.14,"Ver\xedamos assim, a sorte de um cidad\xe3o mudar de face ao passar para outro tribunal e a vida dos infelizes estaria merced de um falso racioc\xednio")
A.eGH=new B.f(190.1,"ou do mal-mordo ju\xedzo.")
A.fap=new B.f(192.17,"Ver\xedamos o magistrado interpretar apressadamente as leis, segundo as ideias vagas e confusas que se apresentassem ao seu esp\xedrito.")
A.eAu=new B.f(200.97,"Ver\xedamos os mesmos delitos punidos diferentemente, em diferentes tempos, pelo mesmo tribunal, porque em lugar de escutar a voz constante e invari\xe1vel das leis,")
A.f5Q=new B.f(212.41,"ele se entregaria a instabilidade enganosa das interpreta\xe7\xf5es arbitrarias.")
A.eCh=new B.f(217.8,"Podem essas irregularidades funestas, serpostas em paralelo com os inconvenientes moment\xe2neos que \xe0s vezes produz a observa\xe7\xe3o literal das leis?")
A.eSA=new B.f(228.1,"Talvez esses inconvenientes passageiros obrigam o legislador a fazer no texto equivoco de uma lei, corre\xe7\xf5es necess\xe1rias e f\xe1ceis.")
A.eVI=new B.f(237.56,"Mas, seguindo a letra da lei, n\xe3o se ter\xe1 o menos que temerem esses racioninos perniciosos, nem essa licen\xe7a invenenada de tudo explicar de maneira arbitr\xe1ria,")
A.f_g=new B.f(247.12,"e muitas vezes com inten\xe7\xe3o venal.")
A.eNs=new B.f(249.6,"Quando as leis forem fixas e literais, quando s\xf3 confiarem ao mais distrado a miss\xe3o de examinar os atos dos cidad\xe3os, para decidir se tais atos")
A.eW9=new B.f(258.6,"s\xe3o conformes ou contr\xe1rios \xe0 lei escrita, quando, enfim, a regra do justi do injusto, que deve dirigir em todos os seus atos, o ignorante e")
A.eY4=new B.f(267.62,"o homem instru\xeddo, n\xe3o foram motivo de controv\xe9rcia, mas simples quest\xe3o de fato, ent\xe3o n\xe3o mais se ver\xe3o cidad\xe3os submetidos ao jogo de uma multid\xe3o de")
A.eEK=new B.f(277.38,"pequenos tiranos.")
A.eDx=new B.f(278.78,"tanto mais insuport\xe1veis quanto menor \xe9 a dist\xe2ncia entre o oppressor e o oprimido, tanto mais cru\xe9is quanto maior resist\xeancia encontram, porque a crueldade dos tiranos")
A.eLG=new B.f(289.5,"\xe9 proporcional n\xe3o \xe0s suas for\xe7as, mas aos obst\xe1culos que se les op\xf5em.")
A.eXM=new B.f(295.24,"Tanto mais funestos quanto ningu\xe9m pode livrar-se do seu julgo, se n\xe3o submetendo-se ao despotismo de um s\xf3.")
A.eAC=new B.f(302.56,"Com leis penais executadas \xe0 letra.")
A.eQ5=new B.f(305.15,"Cada cidad\xe3o pode calcular exatamente os inconvenientes de uma a\xe7\xe3o reprov\xe1vel.")
A.f5R=new B.f(310.73,"E isso \xe9 \xfatil, porque tal conhecimento poder\xe1 desvi\xe1-lo do crime.")
A.eUn=new B.f(315.25,"Gosar\xe1 a consiguran\xe7a de sua liberdade dos seus bens, e isso \xe9 justo, porque \xe9 esse o fim da reuni\xe3o dos homens em sociedade.")
A.f__=new B.f(323.41,"\xc9 verdade tamb\xe9m que o cidad\xe3o-sa adquirir\xe3o assim um certo esp\xedrito de independ\xeancia, e ser\xe3o menos escravos dos que osaram dar um nome sagrado de")
A.eB9=new B.f(332.77,"virtude a covarde.")
A.eDd=new B.f(334.44,"as fraquezas e as complac\xeancias cegas.")
A.f8D=new B.f(337.9,"Estar\xe3o por\xe9m, menos submetidos \xe0s leis e a idade dos magistrados.")
A.f4p=new B.f(343.26,"Tais princ\xedpios desagradar\xe3o sem d\xfavida aos despota subalternos, que se arrogaram direito de esmagar seus inferiores com peso da tirania que sustentam.")
A.eFD=new B.f(353.68,"Tudo eu poderia rec\xe9ar, se esses pequenos tiranos se lembrassem um dia de ler o meu livro e entend\xea-lo.")
A.eX5=new B.f(360.8,"Mas os tiranos n\xe3o l\xe9m.")
A.c7F=w([A.eQ0,A.eLM,A.eWn,A.eIh,A.eWQ,A.eCJ,A.eIK,A.f0N,A.eJw,A.eMG,A.eTi,A.eRY,A.f3G,A.eJJ,A.eYi,A.eWa,A.eKK,A.eXx,A.f8I,A.f_1,A.f7D,A.eHJ,A.eCv,A.eKQ,A.eSh,A.eOd,A.eZ2,A.f02,A.eGH,A.fap,A.eAu,A.f5Q,A.eCh,A.eSA,A.eVI,A.f_g,A.eNs,A.eW9,A.eY4,A.eEK,A.eDx,A.eLG,A.eXM,A.eAC,A.eQ5,A.f5R,A.eUn,A.f__,A.eB9,A.eDd,A.f8D,A.f4p,A.eFD,A.eX5],x.v)
A.f6F=new B.f(0,"Se a interpreta\xe7\xe3o arbitraria das leis \xe9 um mal, tamb\xe9m o \xe9 a sua obscuridade, pois precisam ser interpretadas.")
A.f3w=new B.f(9.02,"Esse inconveniente \xe9 bem maior ainda quando as leis n\xe3o s\xe3o escritas em l\xedngua vulgar.")
A.eE2=new B.f(14.24,"Quando o texto das leis n\xe3o for um livro familiar, uma esp\xe9cie de catecismo, em quando forem escritas numa l\xedngua morta e ignorada do povo, e")
A.eD9=new B.f(24.8,"em quando forem solenemente conservadas como misteriosos or\xe1culos, o cidad\xe3o que n\xe3o poder julgar por si mesmo.")
A.eLD=new B.f(32.88,"As consequ\xeancias que devem ter os seus pr\xf3prios atos sobre a sua liberdade e sobre os seus bens ficar\xe1 na depend\xeancia de um pequeno n\xfamero de")
A.eO8=new B.f(41.8,"homens, deposit\xe1rios e interprites das leis.")
A.eQV=new B.f(45.48,"Colocai o texto sagrado das leis nas m\xe3os do povo, e quanto mais homens ouver que o leem.")
A.eZf=new B.f(51.87,"tanto menos delitos haver\xe1, pois n\xe3o se pode duvidar que no esp\xedrito daquele que meditam crime, o conhecimento e a certeza das penas ponham freio a")
A.eDB=new B.f(62.65,"eloquente das paix\xf5es.")
A.f5o=new B.f(64.63,"Pensar dos homens quando se reflete que as leis da maior parte das na\xe7\xf5es est\xe3o escritas em l\xednguas mortas e que esse costume barbaro ainda subsiste")
A.f6s=new B.f(74.73,"nos pa\xedses mais esclarecidos da Europa.")
A.f9T=new B.f(77.55,"Dessas \xfaltimas reflex\xf5es resulta aqui.")
A.eHZ=new B.f(80.57,"Sem um corpo de leis escritas, jamais uma sociedade poder\xe1 tomar uma forma de governo fixo, em que a for\xe7a resida no corpo pol\xedtico e n\xe3o")
A.eNm=new B.f(90.09,"nos membros desse corpo, em que as leis n\xe3o possam alterar-se e destruir-se, pelo choque dos interesses particulares, nem reformar-se se n\xe3o pela")
A.eQk=new B.f(99.79,"vontade geral.")
A.eLh=new B.f(101.11,"A raz\xe3o e a experi\xeancia fizeram ver quantas tradi\xe7\xf5es humanas se tornam mais duvidosas e mais contestadas, a medida que a gente a gente se afasta")
A.eAD=new B.f(110.81,"de sua fonte.")
A.f3P=new B.f(112.17,"Ora, se n\xe3o existe um momento est\xe1vel do pacto social, como resistir\xe3o as leis ao movimento sempre vitorioso do tempo e das paix\xf5es?")
A.eLk=new B.f(121.6,"V\xe9sse por a\xed, igualmente a utilidade da imprensa, que pode s\xf3 ela tornar todo p\xfablico e n\xe3o alguns particulares, deposit\xe1rio do c\xf3digo sagrado das leis.")
A.f56=new B.f(132.78,"Foi a imprensa que disse pou esse tenebroso esp\xedrito de cabala e de intriga, que n\xe3o pode suportar a luz, e que finge desprezar as ci\xeancias")
A.eRu=new B.f(141.88,"somente porque secretamente a est\xeamia.")
A.f1b=new B.f(144.92,"Se agora, na Europa, diminuem esses crimes atrosos que as sombravam nossos pais, se sair Enfim, desse estado de barbari que tornava nossos antepassados, h\xf3res, cravos,")
A.eLJ=new B.f(156.35,"h\xf3ra tiranos, \xe9 a imprensa que o devemos.")
A.eEf=new B.f(159.51,"Os que conhecem a hist\xf3ria de dois ou tr\xeas s\xe9culos e do nosso podem ver a humanidade, a generosidade, a toler\xe2ncia mutua e as mais doces")
A.eEl=new B.f(169.95,"virtudes nasceram no seio do luxo e da indol\xeancia.")
A.eLj=new B.f(174.36,"Quais foram, ao contr\xe1rio, as virtudes dessas \xe9pocas que t\xe3o sem prop\xf3sito se chamam s\xe9culos da boa f\xe9 e da simplicidade antiga?")
A.f2s=new B.f(184.46,"A humanidade gemia sob o jogo da implac\xe1vel super-ti\xe7\xe3o, a vareza e ambi\xe7\xe3o de um pequeno n\xfamero de homens poderosos e n\xe3o davam de sangue")
A.eWM=new B.f(195.14,"humano os pal\xe1cios dos grandes e os tronos dos reis.")
A.eUS=new B.f(199.5,"Eram trai\xe7\xf5es secretas e mortes signos p\xfablicos.")
A.faq=new B.f(203.64,"O povo s\xf3 encontrava na nobreza, opressores e tiranos, e os ministros do Evangelho, manchados na carneficina e as m\xe3os ainda sangrentas, ou usavam oferecer aos")
A.eHY=new B.f(215.9,"olhos do povo um deus de miseric\xf3rdia e de paz.")
A.f7v=new B.f(220.4,"Os que se levantam contra a pretensa corrup\xe7\xe3o do grande s\xe9culo em que vivemos n\xe3o achar\xe3o ao menos que esse quadro abomin\xe1vel possa convirli.")
A.cdh=w([A.f6F,A.f3w,A.eE2,A.eD9,A.eLD,A.eO8,A.eQV,A.eZf,A.eDB,A.f5o,A.f6s,A.f9T,A.eHZ,A.eNm,A.eQk,A.eLh,A.eAD,A.f3P,A.eLk,A.f56,A.eRu,A.f1b,A.eLJ,A.eEf,A.eEl,A.eLj,A.f2s,A.eWM,A.eUS,A.faq,A.eHY,A.f7v],x.v)
A.eLm=new B.f(0,"Ou torga-se em geral aos magistrados encarregados de fazer as leis, um direito contr\xe1rio ao fim da sociedade, que \xe9 a seguran\xe7a pessoal.")
A.eCr=new B.f(8.88,"Refiro-me ao direito de prender, discricionariamente, os cidad\xe3os, de tirar a liberdade ao inimigo sob pretestos fr\xedvolos, e por conseguinte de deixar livres os que")
A.f0S=new B.f(19.06,"eles protegem, malgrado todos os ind\xedcios do delito.")
A.eMy=new B.f(23.26,"como se torna o t\xe3o comum um erro t\xe3o funesto, embora a pris\xe3o de fira das outras penas, por dever necessariamente preceder a declara\xe7\xe3o jur\xeddica do")
A.eXT=new B.f(33.1,"delito, nem por isso deixa de ter, como todos os outros g\xeaneros de castigos, o car\xe1ter essencial de que s\xf3 a lei deve determinar o caso")
A.faN=new B.f(42.28,"em que \xe9 preciso.")
A.eB0=new B.f(43.93,"Em pregala, assim, a lei deve estabelecer de maneira fixa, porque em disso, de delito, um acusado pode ser preso e submetido ao interrogat\xf3rio.")
A.eTl=new B.f(54.43,"O clamor p\xfablico, a fuga, as confiss\xf5es particulares, o depoimento de um c\xfamplice do crime, as amea\xe7as que o acusado pode fazer, seu \xf3dio inveterado ao")
A.f48=new B.f(64.97,"ofendido, um corpo de delito existente e outras presun\xe7\xf5es semelhantes bastam para permitir a pris\xe3o.")
A.eJT=new B.f(72.84,"Tais ind\xedcios devem por\xe9m ser especificados de maneira est\xe1vel pela lei e n\xe3o pelo juiz, cuja senten\xe7a se torna um atentado a liberdade p\xfablica quando n\xe3o")
A.f6v=new B.f(82.9,"s\xe3o simplesmente a aplica\xe7\xe3o particular de uma m\xe1xima geral emanada do c\xf3digo das leis.")
A.eRh=new B.f(88.74,"A medida que as penas forem mais brandas, quando as pris\xf5es j\xe1 n\xe3o forem a horr\xedvel mans\xe3o do desespero e da fome, quando a piedade e")
A.ePX=new B.f(96.92,"a humanidade penetrarem nas m\xe1smorras, quando, enfim, os executores empiedosos dos rigores da justi\xe7a, abrir em os concompaix\xe3o, as leis poder\xe3o contentar-se com ind\xedcios mais")
A.eN1=new B.f(108.68,"fracos para ordenar a pris\xe3o.")
A.eEP=new B.f(110.94,"A pris\xe3o n\xe3o deveria deixar nenhuma nota de inf\xe2meia sobre o acusado, cujo inoc\xeancia foi juridicamente reconhecida.")
A.f5J=new B.f(119.08,"Entre os romanos, quanto os cidad\xe3os n\xe3o vemos, acusados anteriormente de crimes e de ondas, mas em seguida reconhecidos inocentes, receberam a venera\xe7\xe3o do povo os")
A.eMV=new B.f(130.04,"primeiros cargos do Estado.")
A.eUz=new B.f(132.02,"Por que \xe9 t\xe3o diferente em nossos dias a sorte de um inocente preso?")
A.eLf=new B.f(136.54,"\xc9 porque o sistema atual da jurisprud\xeancia criminal apresenta os nossos esp\xedritos a ideia da for\xe7a e do poder em lugar da justi\xe7a.")
A.eZU=new B.f(146.24,"\xc9 porque se lan\xe7am indistintamente na mesma mass morra, o inocente suspeito e o criminoso convicto.")
A.eAK=new B.f(153.94,"\xc9 porque a pris\xe3o entre n\xf3s \xe9 antes um suplicio que um meio de deter um acusado.")
A.f9D=new B.f(159.74,"\xc9 porque finalmente as for\xe7as que defendem externamente o trono e os direitos da na\xe7\xe3o est\xe3o separadas das que mant\xe9m as leis no interior, quando deveriam")
A.eFl=new B.f(170.3,"estar estreitamente unidas.")
A.eKW=new B.f(172.62,"Na opini\xe3o p\xfablica, as pris\xf5es militares desonram bem menos do que as pris\xf5es civis.")
A.eWx=new B.f(178.5,"Se as tropas do Estado reunidas sobre autoridade das leis comuns, sem contudo dependerem imediatamente dos magistrados, fosse encarregadas da guarda das pris\xf5es, a mancha de")
A.eDp=new B.f(190.48,"inf\xe2mia desapareceria antioaparato e o falso que acompanham os corpos militares, porque, em geral, a inf\xe2mea, como tudo que depende das opini\xf5es populares, se liga mais")
A.eUb=new B.f(202.37,"a forma do que ao fundo.")
A.eBj=new B.f(204.65,"Mas, como as leis e os costumes de um povo est\xe3o sempre atrasados de v\xe1rios s\xe9culos em rela\xe7\xe3o \xe0s luzes atuais, conservamos ainda a barbari e")
A.eKj=new B.f(214.37,"as ideias ferosas dos ca\xe7adores do norte, nossos selvagens antepassados.")
A.f5N=new B.f(219.94,"Os nossos costumes e as nossas leis retardat\xe1rias est\xe3o bem longe das luzes dos povos.")
A.eF9=new B.f(226.26,"Ainda estamos dominados pelos preconceitos b\xe1rbaros que nos ligaram os nossos av\xf3s, os b\xe1rbaros ca\xe7adores do norte.")
A.c7r=w([A.eLm,A.eCr,A.f0S,A.eMy,A.eXT,A.faN,A.eB0,A.eTl,A.f48,A.eJT,A.f6v,A.eRh,A.ePX,A.eN1,A.eEP,A.f5J,A.eMV,A.eUz,A.eLf,A.eZU,A.eAK,A.f9D,A.eFl,A.eKW,A.eWx,A.eDp,A.eUb,A.eBj,A.eKj,A.f5N,A.eF9],x.v)
A.eQn=new B.f(0,"Jogamentos, eis um teorema geral, que pode ser muito \xfatil para calcular a certeza de um fato e, principalmente, o valor dos ind\xedcios de um delito.")
A.eP9=new B.f(10.52,"Quando as provas de um fato se apoiam todas entre si e estue, quando os ind\xedcios do delito n\xe3o se sustentam, Se n\xe3o uns pelos outros,")
A.fa2=new B.f(19.83,"quando a for\xe7a de v\xe1rias provas depende da verdade de uma s\xf3, o n\xfamero dessas provas nada crescenta nem subtraia a probabilidade do fato.")
A.eXe=new B.f(29.45,"Merece em pouca considera\xe7\xe3o, porque destruindo a \xfanica prova que parece certa, derrubar as todas as outras.")
A.faj=new B.f(36.89,"Mas quando as provas s\xe3o independentes, isto \xe9, quando cada ind\xedcio se prova parte, quanto mais numerosos forem esses ind\xedcios, tanto mais prov\xe1vel ser ao delito,")
A.eH9=new B.f(48.21,"porque a falsidade de uma prova em nada influi sobre a certeza das restantes.")
A.eWP=new B.f(53.63,"N\xe3o se admirem de verme empregar a palavra probabilidade ao tratar de crimes que, para merecer um castigo, devem ser certos.")
A.f3W=new B.f(62.73,"Porque, a rigor, toda a certeza moral \xe9 apenas uma probabilidade que merece, com tudo, ser considerada como uma certeza, quando todo o homem de bom")
A.eEe=new B.f(72.75,"senso \xe9 for\xe7ado a dar-lhe o seu acentimento, por uma esp\xe9cie de h\xe1bito natural, que resulta da necessidade de agir, que \xe9 anterior a toda")
A.eP4=new B.f(81.79,"especula\xe7\xe3o.")
A.eYc=new B.f(82.88,"A certeza que se exige para convencer um culpado \xe9 pois a mesma que determina todos os homens nos seus mais importantes neg\xf3cios.")
A.f6K=new B.f(92.32,"As provas de um delito podem distinguir-se em provas perfeitas e provas imperfeitas.")
A.f2M=new B.f(98,"As provas perfeitas s\xe3o as que demonstram positivamente que \xe9 imposs\xedvel que o acusado seja inocente.")
A.f5M=new B.f(104.86,"As provas s\xe3o imperfeitas quando n\xe3o excluem a possibilidade da inoc\xeancia do acusado.")
A.f8_=new B.f(110.44,"Uma \xfanica prova perfeita \xe9 suficiente para autorizar a condena\xe7\xe3o.")
A.f4M=new B.f(114.72,"Se se quiser por\xe9m condenar sobre provas imperfeitas, como cada uma dessas provas n\xe3o estabelece a impossibilidade da inoc\xeancia do acusado, \xe9 preciso que sejam em")
A.faC=new B.f(124.92,"n\xfamero muito grande, para valerem uma prova perfeita.")
A.fbc=new B.f(128.52,"Isto \xe9, para provarem todas juntas que \xe9 imposs\xedvel que o acusado n\xe3o seja culpado.")
A.eC6=new B.f(134.18,"Acrescentarei ainda que as provas imperfeitas, as quais o acusado nada responde de satisfat\xf3rio, embora deva, se \xe9 inocente, termeio de justificar-se, se torna por")
A.eGK=new B.f(145.08,"isso mesmo provas perfeitas.")
A.eOc=new B.f(147.5,"\xc9 toda via mais f\xe1cil sentir essa certeza moral de um delito do que defini-las atamente.")
A.eFn=new B.f(153.56,"Eis o que me faz encarar como s\xe1bia a lei que, em algumas na\xe7\xf5es, d\xe1 o juiz principal a assessores que o magistrado n\xe3o escolheu, mas")
A.eS0=new B.f(162.44,"que a sorte designau livremente, porque ent\xe3o a ignor\xe2ncia que julga por sentimento est\xe1 menos sujeita ao erro de...")
A.f6a=new B.f(170.88,"o menstru\xeddo que decide segundo a incerto opini\xe3o.")
A.eEB=new B.f(174.36,"Quando as leis s\xe3o claras e precisas, o dever do juiz limita-se a constata\xe7\xe3o do fato.")
A.eUJ=new B.f(180.48,"Se s\xe3o necess\xe1rias destrez e habilidade na investiga\xe7\xe3o das provas de um delito, se se requerem clareias e precis\xe3o na maneira de apresentar o seu resultado,")
A.eXp=new B.f(190.9,"para julgar segundo esse mesmo resultado, basta o simples bom senso, guia menos enganador do...")
A.f9p=new B.f(197.72,"Que todos saber de um juiz acostumado a s\xf3 procurar culpados por toda parte e levar tudo ao sistema que adotou segundo seus estudos.")
A.eJt=new B.f(206.98,"Felizes as na\xe7\xf5es entre as quais o conhecimento das leis n\xe3o \xe9 uma ci\xeancia.")
A.eHF=new B.f(212.74,"Lei s\xe1bia e cujos efeitos s\xe3o sempre felizes, \xe9 a que prescreve que cada um seja julgado por seus iguais.")
A.eKT=new B.f(220.42,"Por qu\xea?")
A.eJY=new B.f(221.2,"Quando se trata da fortuna e da liberdade de um cidad\xe3o, Todos os sentimentos inspirados pela desigualdade devem silenciar.")
A.eZ6=new B.f(229.83,"Ora, o desprezo com o qual o homem poderoso olha para a v\xedtima do infort\xfanio e a indigna\xe7\xe3o que experimenta o homem de condi\xe7\xe3o med\xedocre ao")
A.f1J=new B.f(239.33,"ver o culpado que est\xe1 acima dele por sua condi\xe7\xe3o s\xe3o sentimentos perigosos que n\xe3o existem nos julgamentos.")
A.eGJ=new B.f(247.07,"Quando culpado e o ofendido est\xe3o em condi\xe7\xf5es desiguais, os ju\xedzes devem ser escolhidos metade entre os iguais do acusado e metade entre os do ofendido")
A.eY0=new B.f(257.43,"para contrabalan\xe7ar a c\xednios interesses pessoais que modificam, mal-grado nosso, as apar\xeancias.")
A.eZK=new B.f(265.07,"dos objetos e para s\xf3 deixar falar a verdade e as leis.")
A.eHA=new B.f(269.75,"Igualmente, justo que o culpado possa recusar um certo n\xfamero dos ju\xedzes que ele forem suspeitos, e se o acusado gozar constantemente desse direito, exerc\xea-lo")
A.eS5=new B.f(280.05,"a com reserva, porque de outro modo pareceria conden\xe1-se a si mesmo.")
A.fbf=new B.f(284.81,"Sejam p\xfablicos os julgamentos, sejam tamb\xe9m as provas do crime e a opini\xe3o que \xe9 talvez o \xfanico la\xe7o das sociedades por afrei o aviol\xeancia e")
A.eKy=new B.f(294.84,"as paix\xf5es.")
A.eSH=new B.f(296.04,"O povo dir\xe1, n\xe3o somos escravos, mas protegidos pelas leis.")
A.eY1=new B.f(300.78,"Esse sentimento de seguran\xe7a que inspira a coragem equivale a um tributo para o soberano que compreende os seus verdadeiros interesses.")
A.eVF=new B.f(309.32,"N\xe3o entrar\xe9 em outros por menores sobre as precau\xe7\xf5es que ex\xedgio o estabelecimento dessas esp\xe9cies de institui\xe7\xf5es, para aqueles aos quais \xe9 necess\xe1rio tudo dizer, tudo")
A.f5e=new B.f(319.84,"eu diria inutilmente.")
A.cs6=w([A.eQn,A.eP9,A.fa2,A.eXe,A.faj,A.eH9,A.eWP,A.f3W,A.eEe,A.eP4,A.eYc,A.f6K,A.f2M,A.f5M,A.f8_,A.f4M,A.faC,A.fbc,A.eC6,A.eGK,A.eOc,A.eFn,A.eS0,A.f6a,A.eEB,A.eUJ,A.eXp,A.f9p,A.eJt,A.eHF,A.eKT,A.eJY,A.eZ6,A.f1J,A.eGJ,A.eY0,A.eZK,A.eHA,A.eS5,A.fbf,A.eKy,A.eSH,A.eY1,A.eVF,A.f5e],x.v)
A.eOa=new B.f(0,"\xc9 importante, em toda boa legisla\xe7\xe3o, determinar de maneira exata o grau de confian\xe7a que se deve dar \xe0s testemunhas e a natureza das provas necess\xe1rias")
A.eV5=new B.f(11.36,"para constatar o delito.")
A.eEg=new B.f(13.42,"Todo homem razo\xe1vel, isto \xe9, todo homem que puser liga\xe7\xe3o em suas ideias e que experimentar as mesmas sensa\xe7\xf5es que os outros homens poder\xe1 ser recebido")
A.eOH=new B.f(23.92,"em testemunho.")
A.eT3=new B.f(25.2,"Mas a confian\xe7a que se lider deve medir-se pelo interesse que ele tem de dizer ou n\xe3o dizer a verdade.")
A.eJ_=new B.f(32.68,"\xc9 pois, por motivos fr\xedvolos e absurdos, que as leis n\xe3o admitem testemunhos nem as mulheres, por causa de sua franqueza, nem os condenados, porque estes")
A.eIA=new B.f(43.32,"morreram civilmente, nem as pessoas com nota de inf\xe2mia, porque em todos esses casos uma testemunha pode dizer a verdade, quando n\xe3o tem nenhum interesse em")
A.eW7=new B.f(54.28,"mentir.")
A.eRC=new B.f(55,"Entre os abusos de palavras que tiveram certa influ\xeancia sobre os neg\xf3cios deste mundo, um dos mais not\xe1veis \xe9 o que faz considerar como nulo, o")
A.eF1=new B.f(64.54,"depoimento de um culpado j\xe1 condenado.")
A.f5f=new B.f(67.48,"Graves juros consultos fazem este racioc\xednio.")
A.eBn=new B.f(71,"Este homem foi atingido por morte civil.")
A.f4o=new B.f(74.08,"Ora, um morto j\xe1 n\xe3o \xe9 capaz de nada.")
A.fav=new B.f(77.02,"Muitas v\xedtimas se sacrificaram a essa vamet\xe1fora, e muitas vezes se tem contestado, s\xe9riamente, a verdade santa, o direito de prefer\xeancia sobre as formas judici\xe1rias.")
A.f3L=new B.f(88.1,"Sem d\xfavida, \xe9 preciso que os depoimentos de um culpado j\xe1 condenado n\xe3o possam retardar o curso da justi\xe7a.")
A.eWi=new B.f(95.42,"Mas por que, ap\xf3s a senten\xe7a, n\xe3o conceder aos interesses da verdade e a terr\xedvel situa\xe7\xe3o do culpado, alguns instantes ainda, para justificar se poss\xedvel.")
A.f7Y=new B.f(106.4,"ou aos seus c\xfamplices ou as pr\xf3prios, com depoimentos novos que mudam a natureza do fato.")
A.f4X=new B.f(112.44,"As formalidades e criteriosas pro-crastina\xe7\xf5es s\xe3o necess\xe1rias nos processos criminais, ou porque n\xe3o deixam nada a arbitrariedade do juiz, ou porque fazem compreender ao povo,")
A.eTZ=new B.f(124.66,"que os julgamentos s\xe3o feitos com solenidade e segundo as regras, e n\xe3o precipitadamente, ditados por interesse.")
A.eK6=new B.f(132.7,"ou, finalmente, porque a maior parte dos homens, escravos do h\xe1bito e mais inclinados a sentir do que raciocinar, fazem assim uma ideia mais algusta das")
A.f8d=new B.f(142.82,"fun\xe7\xf5es do magistrado.")
A.eWk=new B.f(144.52,"A verdade, muitas vezes, demasiado simples ou demasiado complicada, tem necessidade de certa pomp exterior para merecer o respeito do povo.")
A.eQR=new B.f(154.6,"As formalidades, por\xe9m, devem ser fixadas por leis nos limites em que n\xe3o possam prejudicar a verdade.")
A.eM8=new B.f(162.36,"De outro modo, seria uma nova fonte de inconvenientes funestos.")
A.eOk=new B.f(166.81,"Deci eu, que se podia admitir em testemunho, toda pessoa que n\xe3o tem nenhum interesse em mentir.")
A.f3F=new B.f(173.81,"Deve, pois, conceder-se a testemunha, mais ou menos confian\xe7a, a propor\xe7\xf5es do \xf3dio ou da amizade que ela tenha o acusado e de outras rela\xe7\xf5es")
A.f0F=new B.f(183.35,"mais ou menos estreitas que ambos mantenham.")
A.f5Z=new B.f(186.33,"Uma s\xf3 testemunha n\xe3o basta, porque negando o acusado, o que a testemunha firma, n\xe3o h\xe1 nada de certo e a justi\xe7a deve ent\xe3o respeitar o")
A.eK1=new B.f(195.77,"direito que cada um tem de ser julgado e nocente.")
A.f1Y=new B.f(199.81,"Adidar-se as testemunhas um cr\xe9dito tanto mais circunspecto, quanto mais atrose s\xe3o os crimes e mais enveros\xedmeis as circunst\xe2ncias.")
A.f_C=new B.f(209.8,"Tais s\xe3o, por exemplo, as acusa\xe7\xf5es de magia e as a\xe7\xf5es gratuitamente cru\xe9is.")
A.eZ7=new B.f(215.64,"No primeiro caso, \xe9 melhor acreditar que as testemunhas m\xeaten, porque \xe9 mais comum ver v\xe1rios homens caluniarem de concerto, por \xf3dio ou por ignor\xe2ncia, do")
A.fbk=new B.f(225.64,"que ver um s\xf3 homem exercer um poder que Deus recusou a todo ser criado.")
A.f65=new B.f(231.04,"Da mesma forma, n\xe3o se deve admitir com precipita\xe7\xe3o a acusa\xe7\xe3o de uma crueldade sem motivos, porque o homem s\xf3 \xe9 cruel por interesse, por \xf3dio")
A.f9c=new B.f(240.42,"ou por temor.")
A.eUN=new B.f(241.88,"O cora\xe7\xe3o humano \xe9 incapaz de um sentimento in\xfatil.")
A.eOV=new B.f(245.4,"Todos os seus sentimentos s\xe3o o resultado das impress\xf5es que os objetos causaram sobre os sentidos.")
A.f52=new B.f(251.56,"Deve igualmente dar-se menos cr\xe9dito a um homem que \xe9 membro de uma ordem, ou de uma casta, ou de uma sociedade particular, cujos costumes")
A.eRL=new B.f(260.42,"e m\xe1ximas s\xe3o em geral desconhecidos, ou diferem dos usos comuns, porque al\xe9m de suas pr\xf3prias paix\xf5es, este homem tem ainda as paix\xf5es da sociedade da")
A.eIJ=new B.f(270.44,"qual faz parte.")
A.eGM=new B.f(271.92,"Enfim, os depoimentos das testemunhas devem devem ser quase nulos quando se trata de algumas palavras das quais se quer fazer um crime, porque o tom,")
A.eCF=new B.f(281.25,"os gestos e tudo que precede ou segue as diferentes ideias que os homens ligam a suas palavras alteram e modificam de tal modo os discursos,")
A.f0W=new B.f(291.49,"que \xe9 quase imposs\xedvel repetir-los com exatid\xe3o.")
A.eUP=new B.f(294.41,"As a\xe7\xf5es violentas que constituem os verdadeiros delitos deixam tra\xe7os not\xe1veis na maioria das circunst\xe2ncias que as acompanham e \xe9 feitos que das mesmas derivam.")
A.fb5=new B.f(305.23,"Mas as palavras n\xe3o deixam vest\xedgio e s\xf3 subsistem na mem\xf3ria, quase sempre em fiel e muitas vezes influenciadas dos que as ouviram.")
A.eV0=new B.f(315.13,"\xc9 pois infinitamente mais f\xe1cil fundar uma cal\xfania sobre discursos do que sobre a\xe7\xf5es, pois o n\xfamero das circunst\xe2ncias que se alegam para provar a\xe7\xf5es fornece")
A.eVP=new B.f(326.25,"ao acusado mais recursos para justificar-se.")
A.eQo=new B.f(329.49,"Ao passo que um delito de palavras n\xe3o apresenta de ordin\xe1rio, nem o meio de justifica\xe7\xe3o.")
A.cYc=w([A.eOa,A.eV5,A.eEg,A.eOH,A.eT3,A.eJ_,A.eIA,A.eW7,A.eRC,A.eF1,A.f5f,A.eBn,A.f4o,A.fav,A.f3L,A.eWi,A.f7Y,A.f4X,A.eTZ,A.eK6,A.f8d,A.eWk,A.eQR,A.eM8,A.eOk,A.f3F,A.f0F,A.f5Z,A.eK1,A.f1Y,A.f_C,A.eZ7,A.fbk,A.f65,A.f9c,A.eUN,A.eOV,A.f52,A.eRL,A.eIJ,A.eGM,A.eCF,A.f0W,A.eUP,A.fb5,A.eV0,A.eVP,A.eQo],x.v)
A.f9X=new B.f(0,"As acusa\xe7\xf5es secretas s\xe3o um abuso manifesto, mas consagrado e tornado necess\xe1rio em v\xe1rios governos pela fraqueza de sua constitui\xe7\xe3o.")
A.fa7=new B.f(8.82,"T\xe1 o uso, torno os homens falsos e p\xe9rfidos.")
A.f7r=new B.f(12.04,"Aquele que suspeitam, delatorno, seu considerad\xe3o, v\xea nele logo um inimigo.")
A.eEh=new B.f(17.44,"Costumo ent\xe3o mascarar-se os pr\xf3prios sentimentos, e o h\xe1bito de ocult\xe1-los a outra em, faz que cedo seja um de simulados a si mesmo.")
A.eZP=new B.f(26.16,"Como os homens que chegaram a esse ponto funesto s\xe3o dignos de piadade?")
A.eSz=new B.f(30.67,"Desorientados, sangu\xedais, sem princ\xedpios est\xe1veis, vagam ao acaso no vasto mar da incerteza, preocupados exclusivamente escapar aos monstros que os amea\xe7am.")
A.eRt=new B.f(41.67,"Um futuro cheio de mil perigos invenena para eles os momentos presentes.")
A.faa=new B.f(46.61,"Os prazeres dur\xe1veis da tranquilidade, da seguran\xe7a, eles s\xe3o desconhecidos.")
A.eO_=new B.f(51.75,"Se gozaram apressadamente na confus\xe3o de alguns instantes de felicidade espalhados aqui ali sobre o triste curso de sua desgra\xe7ada vida, bastar\xe3o para consol\xe1-los de")
A.eI3=new B.f(63.28,"ter vivido.")
A.eL0=new B.f(64.56,"Ser\xe1 entre tais homens que encontraremos soldados entrepidos defensores da P\xe1tria e do Trono?")
A.eRI=new B.f(70.56,"Axaremos entre eles magistrados incorrupt\xedveis, que saibam sustentar e desenvolver os verdadeiros interesses do soberano, com uma elocuencia livre e patri\xf3tica, que dep\xf5e ao mesmo tempo,")
A.eYY=new B.f(83.58,"aos p\xe9s do Monarca, os tributos e as ben\xe7\xe3os de todos os cidad\xe3os, que levem ao pal\xe1cio dos grandes e ao humilde teto do pobre, a")
A.eNQ=new B.f(93.01,"seguran\xe7a, a paz, a confian\xe7a, e que denhe ao trabalho e a ind\xfastria a esperan\xe7a de uma sorte cada vez mais doce.")
A.eDg=new B.f(101.87,"\xc9 sobretudo este \xfaltimo sentimento que reanimos estados e lhes d\xe1 uma vida nova.")
A.f_6=new B.f(107.97,"Quem poder\xe1 defender-se da cal\xfania, quando esta se arma com um escudo mais s\xf3lido da tirania, o sigilo?")
A.f5S=new B.f(115.55,"O miser\xe1vel governo aquelho em que o soberano suspeitam o inimigo em cada s\xfadito e se v\xea for\xe7ado para garantir a tranquilidade p\xfablica a perturbar de")
A.eBi=new B.f(126.25,"cada cidad\xe3o.")
A.f7Z=new B.f(127.72,"quais s\xe3o poes os motivos sobre os quais se apoiam os que justificam as acusa\xe7\xf5es e as penas secretas.")
A.eMs=new B.f(134.38,"A tranquilidade p\xfablica, a seguran\xe7a e a manuten\xe7\xe3o da forma de gore, \xe9 mister confessar que estranha constitui\xe7\xe3o \xe9 aquela em que o governo que tem")
A.eI4=new B.f(143.96,"porcia for\xe7a e a opini\xe3o, ainda mais poderosa do que a for\xe7a, parece toda via temer cada cidad\xe3o.")
A.eU1=new B.f(152,"Receia-se que o acusador n\xe3o esteja em seguran\xe7a?")
A.eQU=new B.f(155.13,"As leis s\xe3o ent\xe3o insuficientes para defend\xea-lo, e os s\xfaditos s\xe3o mais poderosos do que o soberano e as leis.")
A.faY=new B.f(162.41,"Dezeja-se a salvar o delator da inf\xe2mea a que se exp\xf5e?")
A.eNi=new B.f(166.41,"Seria ent\xe3o confessar que se autorizam as cal\xfanias secretas, mas que se punem as cal\xfanias p\xfablicas?")
A.eEC=new B.f(173.07,"Apoiar-se a una natureza do delito?")
A.eRn=new B.f(175.44,"Se o governo for bastante infeliz para considerar como crime, certos atos indiferentes ou mesmo \xfateis ao p\xfablico, ter\xe1 raz\xe3o.")
A.eNc=new B.f(184.4,"As acusa\xe7\xf5es e os julgamentos nesse caso jamais seriam bastante secretos.")
A.fak=new B.f(189.68,"Pode haver, por\xe9m, um delito, isto \xe9, uma ofensa sociedade, que n\xe3o seja do interesse de todos punir publicamente.")
A.eGf=new B.f(197.66,"Respeito todos os governos, n\xe3o falo de nenhum em particular, e sei que h\xe1 circunst\xe2ncias em que os abusos parecem de tal modo inerentes a constitui\xe7\xe3o")
A.f0k=new B.f(207.1,"de um estado que n\xe3o parece poss\xedvel desarraig\xe1-los sem destruir o corpo pol\xedtico.")
A.eEp=new B.f(213.14,"Mas se eu tivesse de editar novas leis em algum canto isolado do universo, minha m\xe3o trem-los se recusaria autorizar as acusa\xe7\xf5es secretas, julgaria ver")
A.eQ2=new B.f(223.2,"toda posteridade e responsabilizar-me pelos malis atroses que elas acarretam.")
A.eOL=new B.f(228.73,"J\xe1 o Dice Montesquieu, as acusa\xe7\xf5es p\xfablicas s\xe3o conformes ao Esp\xedrito do Governo Republicano, no qual o Zelo do Bem-Geral deve ser a primeira paix\xe3o")
A.eSX=new B.f(239.11,"do cidad\xe3os.")
A.eT1=new B.f(240.41,"Nas monarquias, em que o amor da patria \xe9 muito fraco pela pr\xf3pria natureza do Governo, \xe9 s\xe1bia a institui\xe7\xe3o de magistrados encarregados de acusar, em")
A.eT2=new B.f(250.99,"nome do p\xfablico os infratores das leis.")
A.eDL=new B.f(254.19,"Mas todo governo, republicano ou mon\xe1rquico deve inflingir ao calunyador a pena que o acusado sofreu, se ele for ocupado.")
A.cXG=w([A.f9X,A.fa7,A.f7r,A.eEh,A.eZP,A.eSz,A.eRt,A.faa,A.eO_,A.eI3,A.eL0,A.eRI,A.eYY,A.eNQ,A.eDg,A.f_6,A.f5S,A.eBi,A.f7Z,A.eMs,A.eI4,A.eU1,A.eQU,A.faY,A.eNi,A.eEC,A.eRn,A.eNc,A.fak,A.eGf,A.f0k,A.eEp,A.eQ2,A.eOL,A.eSX,A.eT1,A.eT2,A.eDL],x.v)
A.eWD=new B.f(0,"Nossas leis proibem os interrogat\xf3rios suggestivos, isto \xe9.")
A.eZp=new B.f(4.48,"Os que se fazem sobre o fato mesmo do delito, porque, segundo os nossos j\xfaris consultos, s\xf3 se devem terrogar sobre a maneira pela qual o")
A.eDs=new B.f(13.58,"crime foi cometido e sobre as circunst\xe2ncias que o acompanham.")
A.f_d=new B.f(17.8,"Um ju\xedze n\xe3o pode, com tudo, permitir as quest\xf5es diretas que surgiram ao acusado uma resposta imediata.")
A.eHX=new B.f(25.26,"O ju\xedze que interroga dizem os criminalistas s\xf3 deve ir ao fato indiretamente e nunca em linha reta.")
A.f85=new B.f(33.94,"estabeleceu esse m\xe9todo para evitar sugerir ao acusado uma resposta que o salve, ou porque foi considerada coisa monstruosa e contra natureza, um homem acusasse assim")
A.eRJ=new B.f(45.16,"mesmo, qualquer que tenha sido fim-visado com a proibi\xe7\xe3o dos interrogat\xf3rios, as sugestivos, fez-se cair as leis numa contradi\xe7\xe3o bem not\xf3ria, pois que ao")
A.eNW=new B.f(55.66,"mesmo tempo se autorizou a tortura, haver\xe1 com o efeito interrogat\xf3rio mais sugestivo do que a dor?")
A.eBb=new B.f(62.32,"O celerado robusto que pode evitar uma pena longa e rigorosa, sofrendo com for\xe7a tormentos de um instante, guardam sil\xeancio obstinado e se v\xea absolvido.")
A.fba=new B.f(73.95,"Mais a quest\xe3o arranca o homem fraco, uma confiss\xe3o pela qual ele se livra da dor presente, que o afeta mais fortemente do que todos os")
A.eO4=new B.f(83.59,"males futuros.")
A.eKU=new B.f(85.11,"E se um interrogat\xf3rio especial \xe9 contr\xe1rio a natureza, obrigando a acusar-se a si mesmo, n\xe3o ser\xe1 ele constrangido a isso mais violentamente pelos tormentos")
A.eD5=new B.f(96.65,"e as convuls\xf5es da dor?")
A.eRs=new B.f(98.24,"Os homens, por\xe9m, se ocupam muito mais em sua norma de conduta, com a diferen\xe7a das palavras do que com andas coisas.")
A.f5c=new B.f(106.64,"Observemos finalmente que aquele que se obstina n\xe3o responder ao interrogat\xf3rio, a que a submetido merece sofrer uma pena que deve ser fixada pelas leis.")
A.eVJ=new B.f(117.77,"\xe9 mist\xe9rio que essa pena seja muito pesada, porque o sil\xeancio de um criminoso, perante o juiz que o interroga, \xe9 para a sociedade, um esc\xe2ndalo,")
A.eJ2=new B.f(127.81,"e a justi\xe7a uma ofensa que compre prevenir tanto quanto poss\xedvel.")
A.eXi=new B.f(132.87,"Mas essa pena particular j\xe1 n\xe3o \xe9 necess\xe1ria quando o crime j\xe1 foi constatado e o criminoso convencido.")
A.eT7=new B.f(140.11,"pois nesse caso, o interrogat\xf3rio se torne \xfatil.")
A.eWS=new B.f(143.93,"Semelhantemente, as confiss\xf5es do acusado n\xe3o s\xe3o necess\xe1rias quando provas suficientes demonstraram que ele \xe9 evidentemente culpado do crime de que se trata.")
A.ePM=new B.f(154.63,"Este \xfaltimo caso \xe9 o mais ordin\xe1rio e a experi\xeancia mostra que na maior parte dos processos criminais os culpados negam tudo.")
A.cCJ=w([A.eWD,A.eZp,A.eDs,A.f_d,A.eHX,A.f85,A.eRJ,A.eNW,A.eBb,A.fba,A.eO4,A.eKU,A.eD5,A.eRs,A.f5c,A.eVJ,A.eJ2,A.eXi,A.eT7,A.eWS,A.ePM],x.v)
A.f_u=new B.f(0,"Outra contradi\xe7\xe3o entre as leis e os sentimentos naturais exigir de um acusado o juramento de dizer a verdade quando ele tem o maior interesse em")
A.f0Z=new B.f(9.02,"Calala, como se o homem pudesse jurar de boa f\xe9 que vai contribuir para sua pr\xf3pria destrui\xe7\xe3o?")
A.eWW=new B.f(15.8,"Como se o mais das vezes a voz do interesse n\xe3o abafasse no cora\xe7\xe3o humano, a da religi\xe3o?")
A.f0c=new B.f(22.19,"A hist\xf3ria de todos os s\xe9culos prova que esse don sagrado do c\xe9u \xe9 a coisa de que mais se abusa.")
A.ePC=new B.f(29.35,"E como a respeitar\xe3o celerados se elediariamente o trajado pelos homens considerados mais s\xe1bios e mais virtuosos?")
A.f_M=new B.f(37.69,"Os motivos que a religi\xe3o op\xf5e ao temor dos tormentos e ao amor a vida s\xe3o quase sempre fracos demais porque n\xe3o impressionam os sentidos.")
A.eS2=new B.f(47.33,"As coisas do c\xe9u est\xe3o submetidas a lei se inteiramente diversa.")
A.f1z=new B.f(51.5,"das das Terra.")
A.eK4=new B.f(52.88,"Por que comprometer essas leis umas com as outras?")
A.ePm=new B.f(55.98,"Por que colocar o homem na atronza alternativa de offender a Deus ou perder-se?")
A.f0w=new B.f(61.36,"En n\xe3o deixar ao acusado se n\xe3o \xe9 escolha de ser mal crist\xe3o ou martir do juramento.")
A.eCl=new B.f(67.24,"Destr\xf3i-se dessa forma toda a for\xe7a dos sentimentos religiosos.")
A.eB6=new B.f(71.72,"\xdanico apoio da honestidade no cora\xe7\xe3o da maior parte dos homens, e pouco a pouco os juramentos n\xe3o s\xe3o mais do que uma simples formalidade sem")
A.f1A=new B.f(81.5,"consequ\xeancias.")
A.eBs=new B.f(82.96,"Consulte-se \xe0 experi\xeancia, e se reconhecer\xe1 que os juramentos s\xe3o in\xfateis, pois n\xe3o h\xe1 ju\xedse que n\xe3o convenha que jamais o juramento faz o acusado")
A.eXJ=new B.f(93,"de zer a verdade.")
A.f71=new B.f(94.52,"a raz\xe3o faz ver que assim deve ser, porque todas as leis opostas aos sentimentos naturais do homem s\xe3o v\xe3s e conseguintemente funestas.")
A.f5K=new B.f(104.86,"Tais leis podem ser comparadas a um Dic que se elevasse diretamente no meio das \xe1guas de um rio para interromper-lhe o curso, ou o")
A.eOS=new B.f(114.12,"Dic que \xe9 imediatamente derrubado pela torrente que o leva, ou se forma debaixo dele um abismo que umina e o distr\xf3i insensivelmente.")
A.cE4=w([A.f_u,A.f0Z,A.eWW,A.f0c,A.ePC,A.f_M,A.eS2,A.f1z,A.eK4,A.ePm,A.f0w,A.eCl,A.eB6,A.f1A,A.eBs,A.eXJ,A.f71,A.f5K,A.eOS],x.v)
A.eZM=new B.f(0,"\xc9 uma barb\xe1ria consagrada pelo uso na maioria dos governos aplicar a tortura a um acusado enquanto se faz o processo.")
A.eM_=new B.f(8.8,"Quer para arrancar dele a confiss\xe3o do crime?")
A.eCE=new B.f(11.62,"Quer para esclarecer as contradi\xe7\xf5es em que caiu?")
A.eOW=new B.f(14.46,"Quer para descobrir os c\xfamplices ou outros?")
A.eGS=new B.f(17.28,"Cremes de que n\xe3o \xe9 acusado, mais do qual poderia ser culpado?")
A.eQt=new B.f(21.72,"Querem, enfim, porque sofistas incompriens\xedveis pretenderam que a tortura porgava em f\xe2mia.")
A.f2Y=new B.f(28.17,"Um homem n\xe3o pode ser considerado culpado antes da senten\xe7a do juiz, e a sociedade s\xf3 lhe pode retirar a prote\xe7\xe3o p\xfablica, depois que ele se")
A.eUh=new B.f(37.33,"convenceu de ter violadas condi\xe7\xf5es com as quais estiver a de acordo.")
A.f9J=new B.f(42.01,"O direito da for\xe7a s\xf3 pode, pois autorizar um juiz a infligir uma pena a um cidad\xe3o quando ainda se duvida se ele \xe9 inocente ocupado.")
A.eJm=new B.f(51.47,"Exuma proposi\xe7\xe3o bem simples, ou delito \xe9 certo?")
A.fbw=new B.f(55.44,"Ou \xe9 incerto.")
A.eCb=new B.f(56.74,"Se \xe9 certo, s\xf3 deve ser punido com a pena fixada pela lei, e a tortura \xe9 in\xfatil, pois j\xe1 n\xe3o se tem necessidade das confiss\xf5es")
A.ePb=new B.f(65.04,"do acusado.")
A.f47=new B.f(66.16,"Se o delito \xe9 incerto, n\xe3o \xe9 de ondo atormentar o inocente.")
A.eKc=new B.f(70.58,"Com efeito, perante as leis, \xe9 inocente aquele cujo delito n\xe3o se provou.")
A.eF0=new B.f(75.86,"Qual o fim pol\xedtico dos castigos?")
A.f0u=new B.f(78.34,"O terror que impremen os cora\xe7\xf5es inclinados ao crime.")
A.f9M=new B.f(82.16,"Mas que se deve pensar das torturas?")
A.eFg=new B.f(84.96,"Esse supl\xedcio secreto, que a tirania emprega, na obscuridade das pris\xf5es e que se reservam tanto ao inocente como ocupado.")
A.f9H=new B.f(94.04,"Importa que nenhum delito conhecido fica impone, mas nem sempre \xe9 \xfatil descobrir o autor de um delito encoberto nas trevas da incerteza.")
A.fah=new B.f(103.15,"Um crime j\xe1 cometido, para o qual j\xe1 n\xe3o h\xe1 rem\xe9dio, s\xf3 pode ser punido pela sociedade pol\xedtica para impedir que os outros homens cometam outros")
A.eNR=new B.f(112.85,"semelhantes pela esperan\xe7a da impunidade.")
A.ePp=new B.f(115.99,"Se a verdade que a maioria dos homens respeita as leis pelo temor ou pela virtude, se \xe9 prov\xe1vel que um cidad\xe3o prefira seguilas a viol\xe1")
A.eYj=new B.f(124.99,"-las, o juiz que ordena tortura exp\xf5e-se constantemente a tormentar inocentes.")
A.eNp=new B.f(131.37,"Direi ainda que \xe9 mostruoso e absurdo exigir que um homem seja acusador de si mesmo e procurar fazer na ser a verdade pelos tormentos, como")
A.eU3=new B.f(141.47,"se essa verdade residisse nos m\xfasculos e nas fibras no infeliz.")
A.eOO=new B.f(146.11,"A lei que autoriza a tortura \xe9 uma lei que diz, homens, resiste a dor.")
A.eB4=new B.f(151.87,"A natureza vos deu um amor invenc\xedvel ao vosso ser, e o direito inalien\xe1vel de vos defender-des.")
A.f8W=new B.f(159.04,"Mas eu quero criar em voz um sentimento interamente contr\xe1rio.")
A.eCf=new B.f(163.82,"Quero inspirar-vos um \xf3dio de voz mesmos, ordeno-vos que vos tom\xeas-vos os pr\xf3prios acusadores, e de g\xe1s, enfim, a verdade, ao meio das")
A.f8j=new B.f(174.14,"torturas que vos quebrar\xe3o os ossos e vos dilacera\xe7\xe3o os m\xfasculos.")
A.f8J=new B.f(179.07,"Esse meio infame de descobrir a verdade \xe9 o monumento da barba relegisla\xe7\xe3o dos nossos antepassados, que honravam com o nome de julgamento de Deus as")
A.fa6=new B.f(189.91,"provas de fogo, as da \xe1gua fervendo e a sorte incerta dos combates.")
A.eUd=new B.f(195.84,"Como se os elos dessa corrente eterna, cujo origem est\xe1 no seio da divindade, pudessem desunir-se ou romper-se a cada instante, ao sabor dos")
A.eTN=new B.f(205.86,"caprichos e das fr\xedvolas institui\xe7\xf5es dos homens.")
A.ePT=new B.f(209.82,"A \xfanica diferen\xe7a existente entre a tortura e as provas de fogo \xe9 que a tortura s\xf3 prova o crime quando o acusado quer confessar.")
A.f4D=new B.f(219.1,"Ao passo que as provas queimantes deixavam uma marca exterior, considerada como prova do crime.")
A.eWr=new B.f(225.55,"Toda via, essa diferen\xe7a \xe9 mais aparente do que real.")
A.eTw=new B.f(230.17,"O acusado \xe9 t\xe3o capaz de n\xe3o confessar o que se exige dele, quanto era outra hora de impedir, sem fraude, os efeitos do fogo e")
A.f3H=new B.f(239.15,"da \xe1gua fervendo.")
A.f0U=new B.f(240.67,"Todos os atos da nossa vontade s\xe3o proporcionais a for\xe7a das impress\xf5es sens\xedveis que os causam, e a sensibilidade de todo o homem \xe9 limitada.")
A.eBR=new B.f(250.63,"Ora, se a impress\xe3o da dor se torna muito forte para ocupar.")
A.f3i=new B.f(254.89,"todo o poder da alma, ela n\xe3o deixa a quem a sofre nenhuma outra atividade que exercice e n\xe3o tomar, no momento, havia mais curta para")
A.eCL=new B.f(264.31,"evitar os tormentos atuais.")
A.eSl=new B.f(266.39,"Dessa forma, o acusado j\xe1 n\xe3o pode deixar de responder, pois n\xe3o poderia escapar as impress\xf5es do fogo e da \xe1gua.")
A.eXz=new B.f(274.17,"O inocente esclamar\xe1 ent\xe3o que \xe9 culpado para fazer se assar torturas que j\xe1 n\xe3o pode suportar, e o mesmo beio empregado para distinguir o inocente")
A.eBI=new B.f(283.79,"do cr\xed de- mimoso, far\xe1 desaparecer toda a diferen\xe7a entre ambos.")
A.f7P=new B.f(288.31,"A tortura \xe9 muitas vezes um meio seguro de condenar o inocente fraco e de absorver o celerado robusto.")
A.eGi=new B.f(295.48,"\xc9 esse, de ordinario, o resultado terr\xedvel dessa barbara que se julga capaz de produzir a verdade, desse uso digno dos canibais, e que os romanos,")
A.eX1=new B.f(305.86,"mal grado \xe0 dureza dos seus costumes, reservavam exclusivamente aos escravos, v\xedtimas infelizes de um povo cuja ferrosa virtude tanto se tem gabado.")
A.faz=new B.f(316.19,"De dois homens igualmente nocentes ou igualmente culpados, aquele que for mais corajoso e mais robusto ser\xe1 absolvido.")
A.f5B=new B.f(324.77,"O mais fraco por\xe9m ser\xe1 condenado em virtude deste racioc\xednio.")
A.f39=new B.f(329.69,"Eu, juiz, preciso encontrar um culpado.")
A.eZl=new B.f(332.96,"Tu, que \xe9 esvigoroso, soubesse resistir a dor, e por isso eu te absolvo.")
A.eBD=new B.f(338.06,"Tu, que \xe9 fraco, c\xea deixa a for\xe7a dos tormentos, portanto, eu te condeno.")
A.f7C=new B.f(343.86,"Bem sei que uma confiss\xe3o arrancada pela viol\xeancia da tortura n\xe3o tem valor algum, mas, se n\xe3o confirmar, agora, o que confessaste, farte e atormentar de")
A.eX7=new B.f(353.86,"novo.")
A.f1p=new B.f(354.54,"O resultado da quest\xe3o depende depois de temperamento e de c\xe1lculo, que varia em cada homem na propor\xe7\xe3o de sua for\xe7a e sensibilidade.")
A.eNY=new B.f(362.92,"De maneira que, para prever o resultado da tortura, bastaria resolver o problema seguinte, mais digno de um matem\xe1tico, do que de um juiz, conhecidas a")
A.eYO=new B.f(373.34,"for\xe7a dos m\xfasculos e a sensibilidade das fibras de um acusado, achar o grau de dor que obrigar\xe1 a confessar-se culpado de determinado crime.")
A.eEy=new B.f(382.56,"Interroga um acusado para conhecer a verdade, mas se t\xe3o dificilmente a distinguem no ar, nos gestos e na fisionomia de um homem tranquilo, como a")
A.eDO=new B.f(391.76,"descobrir\xe3o nos tra\xe7os descompostos pelas convuls\xf5es da dor, quando todos os sinais que traem \xe0s vezes a verdade na fronte dos culpados estiverem alterados e confundidos.")
A.f73=new B.f(403.18,"Toda a\xe7\xe3o violenta faz desaparecer as pequenas diferen\xe7as dos movimentos pelos quais se distinguem, \xe0s vezes a verdade da mentira.")
A.f37=new B.f(411.44,"Resulta ainda do uso das torturas, uma consequ\xeancia bastante not\xe1vel \xe9 que o inocente se acha numa posi\xe7\xe3o pior que aducupado.")
A.eAN=new B.f(420.08,"Com efeito, o inocente submetida quest\xe3o tem tudo contra si.")
A.eFZ=new B.f(424.66,"Ou ser\xe1 condenado, se confessar o crime que n\xe3o cometeu, ou ser\xe1 absolvido, mas depois de sofrer tormentos que n\xe3o mereceu?")
A.eFv=new B.f(432.59,"O culpado ao contr\xe1rio tem por si um conjunto favor\xe1vel.")
A.eMK=new B.f(436.77,"Ser\xe1 absolvido se suportar a tortura com firmeza e evitarar o suplicios de que foi amea\xe7ado, sofrendo uma pena muito mais leve?")
A.f5I=new B.f(445.53,"Assim, o inocente tem tudo que perder.")
A.eXq=new B.f(448.37,"O culpado s\xf3 pode ganhar.")
A.eHg=new B.f(450.51,"Essas verdades s\xe3o sentidas a final, embora confusamente pelos pr\xf3prios legisladores, mas nem por isso suprimiram a tortura.")
A.eKB=new B.f(459.17,"Limitam-se achar que as confiss\xf5es do acusado pelos tormentos s\xe3o nulas se n\xe3o forem seguida confirmadas pelo juramento.")
A.f53=new B.f(466.55,"Se por\xe9m, recusar-se a confirm\xe1-las ser\xe1 torturado de novo.")
A.eEu=new B.f(470.89,"Em alguns pa\xedses e segundo os certos juros consultos, essas audiosas viol\xeancias n\xe3o s\xe3o permitidas mais do que tr\xeas vezes.")
A.eZ5=new B.f(478.53,"Em outros por\xe9m, segundo outros doutores, o direito de torturar fica inteiramente a descri\xe7\xe3o do juiz.")
A.f31=new B.f(485.79,"\xc9 in\xfatil fundamentar essas reflex\xf5es com os inumer\xe1veis exemplos de nocentes que se confessaram culpados no meio de torturas.")
A.eKt=new B.f(493.97,"N\xe3o h\xe1 povo, n\xe3o h\xe1 s\xe9culo que n\xe3o possa citar os seus.")
A.f3D=new B.f(498.51,"Os homens s\xe3o sempre os mesmos.")
A.eMn=new B.f(500.76,"Vem as coisas presentes, sempre ocupassem com as consequ\xeancias.")
A.f4E=new B.f(504.92,"N\xe3o h\xe1 homem que, elevando suas ideias al\xe9m das primeiras necessidades da vida, n\xe3o tem ouvido a voz interior da natureza cham\xe1-lo assim, e n\xe3o")
A.eNP=new B.f(515.08,"tenha sido tentado a se lan\xe7ar de novo nos bra\xe7os dela.")
A.f3M=new B.f(519.24,"Mas o uso, esse tirando das almas vulgares, o cumprime e o ret\xe9m no erro.")
A.eAl=new B.f(525.37,"O segundo motivo pelo qual se submete a quest\xe3o, um homem que se suponcupado, \xe9 a esperan\xe7a de esclarecer as contradi\xe7\xf5es em que ele caiu nos")
A.eQ7=new B.f(535.15,"interrogat\xf3rios que o fizeram sofrer.")
A.eCB=new B.f(537.74,"Mais o medo do suplicio, a incerteza do julgamento que vai ser pronunciado, a solenidade dos processos, a majestade do juiz, a pr\xf3pria ignor\xe2ncia,")
A.eQe=new B.f(549.22,"igualmente comum a maior parte dos acusados inocentes ocupados, s\xe3o outras tantas raz\xf5es para fazer cair contra a adi\xe7\xe3o, n\xe3o s\xf3 inoc\xeancia que trem, como crime")
A.eIv=new B.f(560.48,"que procura ocultar-se.")
A.eZ4=new B.f(562.2,"Poder se acredar que as contradi\xe7\xf5es t\xe3o ordin\xe1rias no homem ainda mesmo quando este tem o Esp\xedrito tranquilo, n\xe3o se multiplicar\xe3o nesses momentos de perturba\xe7\xe3o nos")
A.f1r=new B.f(573.48,"quais a ideia de escapar a um perigo iminente absorve toda a alma.")
A.eVX=new B.f(578.56,"Em terceiro lugar, submeter uma acusada \xe0 tortura para descobrir se ele \xe9 culpado de outros crimes, al\xe9m daquele de que \xe9 acusado, \xe9 fazer este")
A.eFR=new B.f(588.8,"odioso racioc\xednio.")
A.f6w=new B.f(590.75,"Tu \xe9 escupado de um delito.")
A.eES=new B.f(592.83,"\xc9 pois poss\xedvel que tenha escometido sem outros.")
A.eYH=new B.f(596.27,"Essa suspeita me preocupa.")
A.eAR=new B.f(598.39,"Quero certificar-me.")
A.eMF=new B.f(599.89,"Vou empregar minha prova de verdade.")
A.f_V=new B.f(602.45,"As leis te far\xe3o sofrer pelos crimes que cometeixe, pelos que poderia escometer e por aqueles dos quais eu quero considerar te culpado.")
A.eZD=new B.f(611.36,"Aplica-se igualmente a quest\xe3o a um acusado para descobrir os seus c\xfamplices.")
A.eVp=new B.f(617.34,"Mas se est\xe1 provado que a tortura n\xe3o \xe9 nada menos do que um meio certo de descobrir a verdade, como far\xe1 ela conhecer os c\xfamplices,")
A.eQP=new B.f(626.36,"quando esse conhecimento \xe9 uma das verdades que se procuram.")
A.eRx=new B.f(630.28,"\xc9 certo que aquele que se acusa a si mesmo, mais facilmente acusar\xe1 a outra.")
A.eB3=new B.f(635.56,"Al\xe9m disso, ser\xe1 justo a tormentar um homem pelos crimes de outro homem?")
A.eJv=new B.f(640.88,"N\xe3o podem descobrir se os c\xfamplices pelos interrogat\xf3rios do acusado e das testemunhas, pelo exame das provas e do corpo de delito em suma por todos")
A.eRG=new B.f(650.02,"os meios empregados para constatar o delito.")
A.eQI=new B.f(653.1,"Os c\xfamplices fogem quase sempre, logo que o companheiro \xe9 preso.")
A.eFu=new B.f(657.36,"S\xf3 em certeza da sorte que os espera, condena-os ao ex\xedlio, e livre a sociedade dos novos atentados que poderia reciar deles.")
A.f0Q=new B.f(666.22,"Ao passo que o suplicio do culpado que ela tem nas m\xe3os, amedronta aos outros homens e os desvia do crime, sendo esse \xfanico fim dos")
A.eGD=new B.f(674.82,"castigos.")
A.eN3=new B.f(675.92,"A pretensa necessidade de purgar a inf\xe2mia \xe9 ainda um dos absurdos motivos do uso das torturas.")
A.eFw=new B.f(682.59,"Um homem declarado em f\xe2mei pelas leis se torna puro porque confessa o crime enquanto lequebram os ossos.")
A.eSU=new B.f(689.15,"Poder\xe1 ador que \xe9 uma sensa\xe7\xe3o destruir a inf\xe2mea que \xe9 uma combina\xe7\xe3o moral?")
A.f2H=new B.f(694.94,"Ser\xe1 a tortura um cadinho e a infame \xe9 um corpo misto que dep\xf5e a nele tudo que tendem puro?")
A.eSR=new B.f(701.9,"Em verdade, abusos t\xe3o rid\xedculos n\xe3o deveriam ser tolerados no s\xe9culo XVIII.")
A.eYz=new B.f(707.34,"A infame n\xe3o \xe9 um sentimento sujeito \xe0s leis, ou regulado pela raz\xe3o.")
A.eLR=new B.f(712,"\xc9 obra exclusiva da opini\xe3o.")
A.eK9=new B.f(714.54,"Hora.")
A.eVj=new B.f(715.2,"Como a tortura torna inf\xe2nea, aquele que a sofre, \xe9 absurdo que se quira lavar desse modo a inf\xe2nea com a pr\xf3pria inf\xe2nea.")
A.eSw=new B.f(722.94,"N\xe3o \xe9 dif\xedcil remontar a origem dessa lei estranha, porque os absurdos adotados por uma na\xe7\xe3o inteira se apoiam sempre em outras ideias estabelecidas e respeitadas")
A.eJW=new B.f(732.94,"nessa mesma na\xe7\xe3o.")
A.eUL=new B.f(734.41,"O uso de porgar a inf\xe2mea pela tortura parece ter sua fonte nas pr\xe1ticas da religi\xe3o, que tanto influ\xeancia exerce sobre o esp\xedrito dos homens de")
A.eRH=new B.f(743.47,"todos os pa\xedses e de todos os tempos.")
A.eBz=new B.f(746.55,"A fenos em cima que as n\xf3duas contra\xeddas pela fraqueza humana, quando n\xe3o mereceram a colher eterna do ser supremo, s\xe3o purificadas em outro mundo por")
A.f0V=new B.f(756.25,"um fogo incompreens\xedvel.")
A.eMW=new B.f(758.53,"Ora, a inf\xe2mea \xe9 uma n\xf3dua civil.")
A.eK7=new B.f(761.98,"E uma vez que adorem o fogo do purgat\xf3rio apagam as manchas espirituais, porque os tormentos da quest\xe3o n\xe3o tirariam a n\xf3 do acivio da inf\xe2mia.")
A.eS1=new B.f(771.22,"Creio que se pode dar um origem, mais ou menos semelhante, ao uso que observam certos tribunais, desigir as confiss\xf5es do culpado, como essenciais para sua")
A.eDM=new B.f(780.44,"condena\xe7\xe3o.")
A.eBE=new B.f(781.72,"T\xe1 o uso, parece tirado do misterioso tribunal da penit\xeancia, no qual a confiss\xe3o dos pecados \xe9 parte necess\xe1ria dos sacramentos.")
A.ePY=new B.f(790.28,"\xc9 dessa forma que os homens abusam das luzes da revela\xe7\xe3o, e como essas luzes s\xe3o as \xfanicas que ilumina os s\xe9culos da ignor\xe2ncia, a elas")
A.f3j=new B.f(799.04,"\xe9 que a dose humanidade recorreu em todas as ocasi\xf5es, mais para fazer as aplica\xe7\xf5es mais falsas e mais infelizes.")
A.f6r=new B.f(806.66,"A solidez dos princ\xedpios que expusemos neste cap\xedtulo era conhecida dos legisladores romanos, que s\xf3 submetiam atorturos escravos, esp\xe9cie de homens sem direito a algum, e")
A.f9Q=new B.f(817.64,"sem nenhuma parte nas vantagens da sociedade.")
A.eSZ=new B.f(819.88,"esse princ\xedpio foram adotados na Inglaterra, na\xe7\xe3o que prova a excel\xeancia de suas leis pelos seus progresso nas ci\xeancias, pela superioridade do seu com\xe9rcio, pela extens\xe3o")
A.eDe=new B.f(831.82,"de suas riquezas, por seu poder e por frequentes exemplos de coragem e de virtude.")
A.f75=new B.f(837.45,"pol\xedtica.")
A.f9g=new B.f(838.65,"A Su\xe9cia, igualmente convencida da injusti\xe7a da tortura, j\xe1 n\xe3o permite o seu uso.")
A.eYR=new B.f(844.33,"Esse inf\xe2micostume foi abolido por um dos mais s\xe1bios monarcas da Europa, 12, que elevou a filosofia ao trono, e que, legislador Ben\xe9volo, amigo dos s\xfaditos,")
A.eYv=new B.f(855.61,"os tornou iguais e livres sobre a depend\xeancia das leis, \xfanica liberdade que homens razo\xe1veis para de esperar da sociedade, \xfanica igualdade que esta pode admitir.")
A.f2S=new B.f(866.6,"Enfim, as leis militares n\xe3o admitiram a tortura e se esta pudesse existirem em alguma parte, seria sem d\xfavida nos ex\xe9rcitos, compostos em grande parte da")
A.eKq=new B.f(878,"esc\xf3ria das na\xe7\xf5es, coisa espantosa para quem n\xe3o refletiu sobre a tirania do uso.")
A.f00=new B.f(883.78,"S\xe3o homens endurecidos nos mortic\xedneos e familiarizados com sangue que d\xe3o aos legisladores de um povo em paz, o exemplo de julgar os homens com mais")
A.eYb=new B.f(893.96,"humanidade.")
A.cRM=w([A.eZM,A.eM_,A.eCE,A.eOW,A.eGS,A.eQt,A.f2Y,A.eUh,A.f9J,A.eJm,A.fbw,A.eCb,A.ePb,A.f47,A.eKc,A.eF0,A.f0u,A.f9M,A.eFg,A.f9H,A.fah,A.eNR,A.ePp,A.eYj,A.eNp,A.eU3,A.eOO,A.eB4,A.f8W,A.eCf,A.f8j,A.f8J,A.fa6,A.eUd,A.eTN,A.ePT,A.f4D,A.eWr,A.eTw,A.f3H,A.f0U,A.eBR,A.f3i,A.eCL,A.eSl,A.eXz,A.eBI,A.f7P,A.eGi,A.eX1,A.faz,A.f5B,A.f39,A.eZl,A.eBD,A.f7C,A.eX7,A.f1p,A.eNY,A.eYO,A.eEy,A.eDO,A.f73,A.f37,A.eAN,A.eFZ,A.eFv,A.eMK,A.f5I,A.eXq,A.eHg,A.eKB,A.f53,A.eEu,A.eZ5,A.f31,A.eKt,A.f3D,A.eMn,A.f4E,A.eNP,A.f3M,A.eAl,A.eQ7,A.eCB,A.eQe,A.eIv,A.eZ4,A.f1r,A.eVX,A.eFR,A.f6w,A.eES,A.eYH,A.eAR,A.eMF,A.f_V,A.eZD,A.eVp,A.eQP,A.eRx,A.eB3,A.eJv,A.eRG,A.eQI,A.eFu,A.f0Q,A.eGD,A.eN3,A.eFw,A.eSU,A.f2H,A.eSR,A.eYz,A.eLR,A.eK9,A.eVj,A.eSw,A.eJW,A.eUL,A.eRH,A.eBz,A.f0V,A.eMW,A.eK7,A.eS1,A.eDM,A.eBE,A.ePY,A.f3j,A.f6r,A.f9Q,A.eSZ,A.eDe,A.f75,A.f9g,A.eYR,A.eYv,A.f2S,A.eKq,A.f00,A.eYb],x.v)
A.eTF=new B.f(0,"Quando o delito \xe9 constatado e as provas s\xe3o certas, \xe9 justo conceder ao acusado o tempo e os meios de justificar-se, se lhe for")
A.eL1=new B.f(9.32,"poss\xedvel.")
A.ePR=new B.f(10.38,"\xc9 preciso, por\xe9m, que esse tempo seja bastante curto para n\xe3o retardar demais o castigo que deve seguir de perto.")
A.eU9=new B.f(17.93,"O crime, se sequ quiser que o mesmo sejam-feio \xfatil contra os celerados, um mal entendido amor da humanidade, poder\xe1 condenar logo essa presteza.")
A.f5G=new B.f(28.47,"A qual por\xe9m, ser\xe1 aprovada pelos que tiverem refletidos sobre os perigos m\xfaltiplos que as extremas procrastina\xe7\xf5es da legisla\xe7\xe3o fazem correr a inoc\xeancia.")
A.eIt=new B.f(39.15,"Cabe exclusivamente as leis, fixar o espa\xe7o de tempo que se deve empregar para a investiga\xe7\xe3o das provas do delito e o que se deve conceder")
A.f_H=new B.f(48.33,"ao acusado para a sua defesa.")
A.eWh=new B.f(50.57,"Se o ju\xedste, v\xe9sse esse direito, estaria exercendo as fun\xe7\xf5es do lejos lador.")
A.f61=new B.f(56.05,"Quando se trata desses crimes atrosis, cuja mem\xf3ria subsiste por muito tempo entre os homens, se os mesmos forem provados, n\xe3o deve haver nenhuma prescri\xe7\xe3o em")
A.eUU=new B.f(66.01,"favor do criminoso, que se subtraia o castigo pela fuga.")
A.eH0=new B.f(70.16,"N\xe3o \xe9 esse, toda via o caso dos delitos ignorados e pouco consider\xe1veis.")
A.eHV=new B.f(74.88,"\xc9 mist\xe9rio fixar um tempo ap\xf3s o qual o acusado, bastante punido pelo exilho volunt\xe1rio, possa reaparecer sem reciar novos castigos.")
A.eOE=new B.f(83.8,"Com efeito, a obscuridade que envolviu por muito tempo o delito diminui muito a necessidade do exemplo e permite devolver ao cidad\xe3o sua condi\xe7\xe3o e seus")
A.f8c=new B.f(93.52,"direitos com o poder de torn\xe1-lo melhor.")
A.f7e=new B.f(96.04,"S\xf3 posso indicar aqui princ\xedpio gerais.")
A.f27=new B.f(98.68,"Para fazer sua aplica\xe7\xe3o, precisa mistar considerar a legisla\xe7\xe3o existente, os usos do pa\xeds, as circunst\xe2ncias, limita-me acrescentar aqui para um povo que reconhecesse as")
A.eQJ=new B.f(109.66,"vantagens das penas moderadas, se as leis abreviassem ou prolongassem a dura\xe7\xe3o dos processos e o tempo da prescri\xe7\xe3o, segundo a gravidade do delito, se a")
A.eGx=new B.f(119.74,"pris\xe3o provis\xf3ria e o exilho volunt\xe1rio, Fossem contados como uma parte da pena merecida pelo culpado, chegar-se e estabelecer assim uma justa progresso de castigo")
A.eNe=new B.f(130.1,"suaves para um grande n\xfamero de delitos.")
A.f6p=new B.f(133.22,"Mas o tempo que se emprega na investiga\xe7\xe3o das provas e o que fixa a prescri\xe7\xe3o n\xe3o devem ser prolongados em raz\xe3o da gravidade do crime")
A.f07=new B.f(141.42,"que se persegue.")
A.fb_=new B.f(142.72,"Porque enquanto um crime n\xe3o est\xe1 provado, quanto mais atroz, menos veross\xedmio \xe9 ele.")
A.f1k=new B.f(148.52,"ser\xe1 preciso, pois \xe0s vezes, reduzir o tempo dos processos e aumentar o que se exige para a prescri\xe7\xe3o.")
A.f7o=new B.f(155.6,"Esse princ\xedpio parece a primeira vista, contradit\xf3rio em rela\xe7\xe3o ao que estabeleci mais acima, e segundo o qual podem aplicar-se apenas iguais para crimes diferentes,")
A.f2z=new B.f(166.06,"considerando como partes do castigo, o ex\xedlio volunt\xe1rio ou a pris\xe3o que precedeu a senten\xe7a.")
A.eR6=new B.f(172.41,"Procurarei explicar-me com mais clareza.")
A.f5_=new B.f(175.13,"Podem distinguir-se duas esp\xe9cies de delitos.")
A.eOw=new B.f(178.01,"A primeira \xe9 a dos crimes atrozes, que come\xe7a pelo omic\xeddio e que compreende toda a progress\xe3o dos mais horr\xedveis assassinos.")
A.f_t=new B.f(186.07,"Incluiremos na segunda esp\xe9cie os delitos menos idi\xf4ndos do que o omic\xeddio.")
A.eQT=new B.f(190.93,"Essa distin\xe7\xe3o \xe9 tirada da natureza.")
A.faD=new B.f(193.61,"A seguran\xe7a das pessoas \xe9 um direito natural.")
A.eGB=new B.f(196.47,"A seguran\xe7a dos bens \xe9 um direito da sociedade.")
A.eJP=new B.f(199.81,"H\xe1 bem poucos motivos capazes de levar o homem a abafar no cora\xe7\xe3o o sentimento natural da compaix\xe3o que o desvia do assassinho.")
A.eZb=new B.f(208.16,"Mas como cada um \xe9 h\xe1vido de buscar o seu bem-estar, Como o direito de propriedade n\xe3o est\xe1 gravado nos cora\xe7\xf5es, sendo simples obra das")
A.f0v=new B.f(216.72,"conven\xe7\xf5es sociais, h\xe1 uma por\xe7\xe3o de motivos que induzem os homens a violar tais conven\xe7\xf5es.")
A.f7F=new B.f(222.96,"Se sequ\xedseres estabelecer regras de probabilidade para essas duas esp\xe9cies de delitos, \xe9 preciso coloc\xe1-las sobre bases diferentes.")
A.eXN=new B.f(231.26,"Nos grandes crimes, pela raz\xe3o mesma de que s\xe3o mais raros, deve diminuir-se a dura\xe7\xe3o da instru\xe7\xe3o e do processo, porque a inoc\xeancia do acusado")
A.eYC=new B.f(240.22,"\xe9 mais prov\xe1vel do que o crime.")
A.eW4=new B.f(242.64,"Deve-se por\xe9m prolongar o tempo da prescri\xe7\xe3o.")
A.eXG=new B.f(245.72,"Por esse meio que acelera a senten\xe7a definitiva, tira-se aos maus a esperan\xe7a de uma impunidade tanto mais perigosa quanto maiores s\xe3o os crimes.")
A.eIp=new B.f(254.92,"Ao contr\xe1rio, nos delitos menos consider\xe1veis e mais comuns, \xe9 preciso prolongar o tempo dos processos, porque a inoc\xeancia do acusado \xe9 menos prov\xe1vel e diminuir")
A.eQc=new B.f(265.54,"o tempo fixado para a prescri\xe7\xe3o, porque a impunidade \xe9 menos perigosa.")
A.eET=new B.f(270.39,"\xc9 mist\xe9rio igualmente notar que, se n\xe3o se atender a isso, essa diferen\xe7a de processo entre as duas esp\xe9cies de delitos pode dar ao criminoso a")
A.eVu=new B.f(279.81,"esperan\xe7a da impunidade, esperan\xe7a tanto mais fundada quanto crime for mais ediondo e, portanto, mais veross\xedneo.")
A.eKI=new B.f(288.27,"Observemos, por\xe9m, que um acusado solto por falta de provas n\xe3o \xe9 nem absolvido, nem condenado, que pode ser preso de novo pelo mesmo crime e")
A.f2m=new B.f(298.15,"submetido a novisame se se descobrirem novos ind\xedcios do seu delito antes de terminar o tempo fixado para prescri\xe7\xe3o, segundo crime cometido.")
A.fb9=new B.f(308.3,"Tal \xe9, pelo menos ao meu ver, o crit\xe9rio que se poderia seguir para preservar ao mesmo tempo a seguran\xe7a dos cidad\xe3os e a sua liberdade,")
A.eSV=new B.f(317.44,"sem favorecer uma em detrimento da outra.")
A.f97=new B.f(320.92,"Esses dois bens s\xe3o igualmente patrim\xf4nio inalien\xe1vel de todos os cidad\xe3os, e ambos est\xe3o cercados de perigos, quando a seguran\xe7a individual \xe9 abandonada ao capricho de")
A.eUa=new B.f(332.8,"um despota, e quando a liberdade \xe9 protegida pela desordem tumultuosa.")
A.ePw=new B.f(337.64,"cometem-se na sociedade certos crimes que s\xe3o ao mesmo tempo comuns e dif\xedceis de constatar.")
A.eRp=new B.f(345.12,"Desde ent\xe3o, pois \xe9 quase imposs\xedvel provar-ta as crimes, a inoc\xeancia prov\xe1vel perante a lei, e como a esperan\xe7a da impunidade contribui pouco para multiplicar")
A.eX8=new B.f(356.12,"essas esp\xe9cies de delitos que t\xeam todos os causas diferentes, a impunidade raramente aperigosa.")
A.f4e=new B.f(363.72,"nesse caso, podem poes diminuir, igualmente, o tempo dos processos e da prescri\xe7\xe3o.")
A.eS9=new B.f(369.7,"Mas, segundo os princ\xedpios aceitos, \xe9 principalmente para os crimes dif\xedceis de provar como adultero, a pederastia, que se admita em arbitrariamente as presun\xe7\xf5es, as conjecturas,")
A.eUs=new B.f(381.96,"as semiprovas, como se um homem pudesse ser seminocente ou semicupado e merecer ser semia absolvido ou semipunido.")
A.f_f=new B.f(390.7,"\xc9 sobretudo nesse g\xeanero de delitos que se exercem as curealdades da tortura sob o acusado, sob as testemunhas, sob a fam\xedlia inteira do infeliz de")
A.f6A=new B.f(400.44,"quem se suspeita, segundo as odiosas li\xe7\xf5es de alguns criminalistas que escreveram com fria barbari, com pila\xe7\xf5es de iniquidades que osam apresentar como regras aos magistrados")
A.eZi=new B.f(411.8,"e como leis as na\xe7\xf5es.")
A.eNv=new B.f(413.94,"Quando se reflete sobre todas essas coisas, esse for\xe7ado reconhecer com a margura que arrasa s\xe3o quase nunca tencido consultada nas leis que se deram aos")
A.eYP=new B.f(423.66,"povos.")
A.eSv=new B.f(424.62,"Os crimes mais idi\xf4ndos, os delitos mais obscuros e mais quim\xe9ricos e, portanto, os mais enveross\xedmes, s\xe3o precisamente os que se consideram constatados sobre simples conjecturas")
A.eFb=new B.f(437.1,"ind\xedcios menos s\xf3lidos e mais equ\xedvocos.")
A.f9o=new B.f(440.78,"Deserce ia que as leis e o magistrado s\xf3 t\xeam interesse em descobrir um crime e n\xe3o emprocurar a verdade e que o legislador n\xe3o v\xea")
A.eHz=new B.f(449.66,"que se exp\xf5e constantemente ao risco de condenar o inocente, pronunciando-se sobre crimes inveroc\xedmes ou mal provados.")
A.f5s=new B.f(457.72,"A maioria dos homens falta essa energia que produz igualmente as grandes a\xe7\xf5es e os grandes crimes e que traz quase sempre juntas as virtudes magn\xe2nicas")
A.eEq=new B.f(467.94,"e os crimes monstruosos nos Estados que s\xf3 se mant\xe9m pela atividade do governo, pelo orgulho nacional e pelo concurso das paix\xf5es pelo bem p\xfablico.")
A.eTn=new B.f(478.2,"Quantas na\xe7\xf5es cujo poderio \xe9 consolidado e constantemente sustentado por boas leis, as paix\xf5es enfraquecidas parecem mais capazes de manter a forma de governo estabelecida do")
A.eBO=new B.f(490.04,"que de melhorala.")
A.f1G=new B.f(491.36,"Da\xed resulta uma consequ\xeancia importante que os grandes crimes nem sempre s\xe3o a prova da decad\xeancia de um povo.")
A.ceJ=w([A.eTF,A.eL1,A.ePR,A.eU9,A.f5G,A.eIt,A.f_H,A.eWh,A.f61,A.eUU,A.eH0,A.eHV,A.eOE,A.f8c,A.f7e,A.f27,A.eQJ,A.eGx,A.eNe,A.f6p,A.f07,A.fb_,A.f1k,A.f7o,A.f2z,A.eR6,A.f5_,A.eOw,A.f_t,A.eQT,A.faD,A.eGB,A.eJP,A.eZb,A.f0v,A.f7F,A.eXN,A.eYC,A.eW4,A.eXG,A.eIp,A.eQc,A.eET,A.eVu,A.eKI,A.f2m,A.fb9,A.eSV,A.f97,A.eUa,A.ePw,A.eRp,A.eX8,A.f4e,A.eS9,A.eUs,A.f_f,A.f6A,A.eZi,A.eNv,A.eYP,A.eSv,A.eFb,A.f9o,A.eHz,A.f5s,A.eEq,A.eTn,A.eBO,A.f1G],x.v)
A.eOZ=new B.f(0,"Em punidade, se bem que as leis n\xe3o possam punir a inten\xe7\xe3o, n\xe3o \xe9 menos verdadeira que uma a\xe7\xe3o que seja o come\xe7o de um delito")
A.f3d=new B.f(8.12,"e que prova vontade de comet\xea-lo.")
A.eAq=new B.f(10.68,"Merece um castigo, mas menos grande do que o que seria aplicado se o crime tivesse sido...")
A.eOI=new B.f(16.96,"cometido.")
A.f0q=new B.f(18.18,"Esse castigo \xe9 necess\xe1rio porque \xe9 importante prevenir mesmos primeiras tentativas dos crimes, mas como pode haver um intervalo entre a tentativa de um delito e")
A.f5H=new B.f(28.58,"a sua execu\xe7\xe3o \xe9 justo reservar uma pena maior ao crime consumado para deixar aquele que apenas come\xe7ou o crime alguns motivos que o impessa onde")
A.f32=new B.f(38.36,"acab\xe1-lo.")
A.f9w=new B.f(39.4,"Deve seguir se a mesma grada\xe7\xe3o nas penas em rela\xe7\xe3o aos c\xfamplices.")
A.eZS=new B.f(44.34,"Se estes n\xe3o foram todos executados, e mediatos.")
A.f9L=new B.f(47.81,"Quando v\xe1rios homens se unem para enfrentar um perigo comum, quanto maior \xe9 o perigo, tanto mais procurar\xe3o torn\xe1-lo igual para todos.")
A.eGa=new B.f(56.45,"Se as leis punicem mais severamente os executantes do crime, do que os simples c\xfamplices, seria mais dif\xedcil aos que meditam um atentado encontrar entre eles")
A.f3k=new B.f(66.57,"um homem que quisesse execut\xe1-lo, porque o risco seria maior, em virtude da diferen\xe7a das penas.")
A.f1F=new B.f(74.06,"Acontudo, um caso em que a gente deve afastar-se da regra que formulamos e \xe9 quando o executante do crime recebeu dos c\xfamplices uma recompensa")
A.eCN=new B.f(83.48,"particular.")
A.eRv=new B.f(84.7,"Como a diferen\xe7a do risco foi compensada pela diferen\xe7a das vantagens, o castigo deve ser igual.")
A.f4Q=new B.f(91.02,"Se tais reflex\xf5es, parecerem tanto rebuscadas, refleta-se que \xe9 important\xedssimo que as leis deixem aos c\xfamplices da ma\xe7\xe3o o m\xednimo de meio poss\xedvel para que")
A.eE1=new B.f(103.22,"se ponham de acordo.")
A.eOi=new B.f(104.82,"Alguns tribunais oferecem a impunidade ao c\xfamplice de um grande crime que traiu seus companheiros.")
A.eBA=new B.f(111.31,"Esse expediente apresenta certas vantagens, mas n\xe3o est\xe1 exento de perigos, de vez que a sociedade autoriza desse modo a trai\xe7\xe3o que repugna aos pr\xf3prios celerados.")
A.eFo=new B.f(122.79,"Ela introduz os crimes de covardia.")
A.eE0=new B.f(125.34,"bem mais funestos do que os crimes de energia e de coragem, porque a coragem \xe9 pouco comum e espera apenas uma for\xe7a bem-faseja que")
A.f3X=new B.f(134.64,"adirija para o bem p\xfablico.")
A.f4a=new B.f(136.56,"Ao passo que a covardia, muito mais geral, \xe9 um cont\xe1gio que infecta rapidamente todas as almas.")
A.eO1=new B.f(144.11,"O tribunal que emprega a impunidade para conhecer um crime mostra que se pode encubrir esse crime, pois que ele n\xe3o conhece, e as leis descobrem")
A.eIq=new B.f(154.25,"-lhe a fraqueza, implorando o socorro do pr\xf3prio selerado que as violou.")
A.f1s=new B.f(159.39,"Por outro lado, a esperan\xe7a da impunidade para o c\xfamplice que trae pode prevenir grandes crimes e reanimar o povo, sempre apavorado quando v\xea crimes cometidos")
A.eFa=new B.f(170.63,"sem conhecer os culpados.")
A.f_i=new B.f(172.7,"Esse uso mostra ainda aos cidad\xe3os que aquele que infringe as leis, isto \xe9, as conven\xe7\xf5es p\xfablicas, j\xe1 n\xe3o \xe9 fielas conven\xe7\xf5es particulares.")
A.eQG=new B.f(183.1,"Parece-me que uma lei geral que prometesse a impunidade a todo c\xfamplice que revela um crime seria prefer\xedvel a uma declara\xe7\xe3o especial num caso particular.")
A.f3z=new B.f(194.04,"Preveniria a uni\xe3o dos maus, pelo temor rec\xedproco que inspiraria cada um de se espor sozinho.")
A.eKX=new B.f(201.29,"aos perigos e os tribunais j\xe1 n\xe3o veriam o celerado encorajados pera ideia de que h\xe1 casos em que se pode ter necessidade deles.")
A.f3r=new B.f(209.68,"De resto, seria precisa acrescentar aos dispositivos dessa lei que a impunidade traria consigo banimento do delator.")
A.eE3=new B.f(217.6,"\xc9 por\xe9m inv\xe3o que procura bafar os remor\xe7os que me afligem, quando autorizo a santas leis, fiadoras sagradas da confian\xe7a p\xfablica, base respeit\xe1vel dos costumes a")
A.eHv=new B.f(228.46,"proteger a perfidia, a legitimar a trai\xe7\xe3o.")
A.f_4=new B.f(231.69,"E que o pr\xf3prio para uma na\xe7\xe3o, se os seus magistrados, tornados infieis, faltassem a promessa que fizeram e se apoiassem vergonhosamente em v\xe3s sutilesas para")
A.f2Q=new B.f(242.51,"levar ao supl\xedcio aquele que respondeu ao convite das leis.")
A.eZc=new B.f(246.33,"Esses mostruosos exemplos n\xe3o s\xe3o raros, eis porque tanta gente s\xf3 v\xea na sociedade pol\xedtica uma m\xe1quina complicada, na qual os mais h\xe1b\xe9s ou os mais")
A.eYt=new B.f(256.89,"poderosos governam as molas ao seu capricho.")
A.eDz=new B.f(261.07,"e o que multiplique esses homens frios, insens\xedveis a tudo que en canta as almas ternas, que s\xf3 experimentam sensa\xe7\xf5es calculadas e que, toda via, sabem")
A.eSb=new B.f(270.95,"citar nos outros os sentimentos mais caros e as paix\xf5es mais fortes, quando estas s\xe3o \xfateis.")
A.eJr=new B.f(277.57,"Ao seus projetos, semelhantes ao m\xfasico h\xe1bio que, sem nada sentir ele pr\xf3prio, tira do instrumento que domina sons tocantes ou terr\xedveis.")
A.clv=w([A.eOZ,A.f3d,A.eAq,A.eOI,A.f0q,A.f5H,A.f32,A.f9w,A.eZS,A.f9L,A.eGa,A.f3k,A.f1F,A.eCN,A.eRv,A.f4Q,A.eE1,A.eOi,A.eBA,A.eFo,A.eE0,A.f3X,A.f4a,A.eO1,A.eIq,A.f1s,A.eFa,A.f_i,A.eQG,A.f3z,A.eKX,A.f3r,A.eE3,A.eHv,A.f_4,A.f2Q,A.eZc,A.eYt,A.eDz,A.eSb,A.eJr],x.v)
A.eLc=new B.f(0,"As verdades at\xe9 aqui expostas demonstram a evid\xeancia que o fim das penas n\xe3o pode ser a tormentar um ser sens\xedvel, nem fazer que um crime")
A.eS3=new B.f(10.32,"n\xe3o cometido seja cometido.")
A.eL5=new B.f(12.64,"Como pode um corpo pol\xedtico que longe de se entregar as paix\xf5es, deve ocupar-se exclusivamente com por um freio nos particulares, exercer crueldades in\xfateis e")
A.faV=new B.f(24,"impregar um instrumento do furor, do fanatismo e da covardia dos tiranos?")
A.f4I=new B.f(29.5,"Poder\xe3o os gritos de um infeliz nos tormentos retirar do seio do passado que n\xe3o volta mais uma a\xe7\xe3o j\xe1 cometida?")
A.eDD=new B.f(37.94,"N\xe3o!")
A.eL2=new B.f(38.64,"os caixigos t\xeam por fim \xfanico em pedir o culpado de ser nocevo futuramente a sociedade e desviar seus considerad\xe3os da senda do crime.")
A.f4H=new B.f(49.04,"Entre as penas e na maneira de aplic\xe1-las proporcionalmente aos delitos, \xe9 mister p\xf4es escolher os meios que devem causar no Esp\xedrito p\xfablico a impress\xe3o")
A.eRW=new B.f(59.32,"mais eficaz e mais dur\xe1vel e ao mesmo tempo menos cruel no corpo do culpado.")
A.eGV=new B.f(65.4,"Quem n\xe3o estremesse de horror, ao ver na hist\xf3ria tantos tormentos atrozes e in\xfateis, inventados e empregados friamente por monstros que se davam o nome de")
A.eAs=new B.f(76.22,"s\xe1bios.")
A.eNa=new B.f(77.54,"Quem poderia deixar de trem\xea at\xe9 o fundo da alma ao ver os milhares de infelizes que o desespero for\xe7a retomava da selvagem para escapar males")
A.eKb=new B.f(86.86,"insuport\xe1veis, causados ou tolerados por essas leis injustas que sempre acorrentaram e outrajaram.")
A.eEL=new B.f(94.8,"a multid\xe3o para favorecer unicamente um pequeno n\xfamero de homens privilegiados, mais a supesti\xe7\xe3o e a tiran\xedals perseguem, a c\xfasano de crimes imposs\xedveis ou imagin\xe1rios,")
A.f8x=new B.f(107.18,"ou ent\xe3o s\xe3o culpados, mas somente de terem sido fieis \xe0s leis da natureza.")
A.ePz=new B.f(112.14,"N\xe3o importa.")
A.eS8=new B.f(113.42,"Homens dotados dos mesmos sentidos e sujeitos \xe0s mesmas paix\xf5es se comprasem julg\xe1-los criminosos, t\xeam prazer em seus tormentos, de laceros nos consolenidade,")
A.f7x=new B.f(125.2,"aplicam-lhe torturas e usem tregam ao espet\xe1culo de uma multid\xe3o fan\xe1tica que gosa lentamente com suas dores.")
A.eCY=new B.f(132.96,"Quanto mais atroses forem os castigos, tanto mais audacioso ser\xe1 ocupado para evit\xe1-los, acumular\xe1 os crimes para substrair-se a pena merecida pelo primeiro.")
A.eYe=new B.f(143.16,"Os pa\xedses e os s\xe9culos em que os supl\xedcios mais atrosos foram possos em pr\xe1tica s\xe3o tamb\xe9m aqueles em que se viram os crimes mais horr\xedveis.")
A.eMM=new B.f(151.86,"O mesmo esp\xedrito de ferocidade que dictava leis de sangue ao legislador punha o punh\xe3o nas m\xe3os do assassino e do parrecida.")
A.eGy=new B.f(161.04,"Do alto do trono, o soberano dominava com uma verga de ferro e os escravos s\xf3 imolavam os tiranos para possu\xedrem novos.")
A.eTz=new B.f(170.4,"A medida que o suplicio se torna mais cru\xe9is, a alma, semelhante aos fluidos que se p\xf5em sempre a un\xedvel dos objetos que o cercam, endurece")
A.eJ1=new B.f(180.36,"-se pelo espet\xe1culo renovado da barbari.")
A.eEd=new B.f(183.56,"A gente se abitua aos suplicios horr\xedveis e depois de 100 anos de crueldades multiplicadas, as paix\xf5es sempre ativas s\xe3o menos refriadas pela roda e pela")
A.eJc=new B.f(195.26,"for\xe7a do que antes ou eram pela pris\xe3o.")
A.eUj=new B.f(198.28,"Para que o castigo produz o efeito que dele se deve esperar, basta que o mal que causa o trap\xe1cio bem que o culpado retirou do")
A.ePO=new B.f(206.74,"crime.")
A.eTR=new B.f(207.76,"Devem contar-se ainda como parte do castigo os terrores que precedem a execu\xe7\xe3o e a perda das vantagens que o crime devia produzir.")
A.eU6=new B.f(217.34,"Toda a severidade que o trap\xe1cio os limites se torna superfula e por conseguinte tir\xe2nica.")
A.eOC=new B.f(224.38,"os males que os homens conhecem por funece \xe0 experi\xeancia, regular\xe3o melhor a sua conduta do que aqueles que eles ignoram.")
A.eS6=new B.f(233.02,"Suponde duas na\xe7\xf5es entre aquelas em que as penas s\xe3o proporcionais aos delitos, sendo a escravid\xe3o perpeto ao maior castigo em uma, e o supl\xedcio maior")
A.eMh=new B.f(242.56,"em outra \xe9 certo que essas duas penas inspirar\xe3o em cada uma igual terror.")
A.f2q=new B.f(248.16,"E se houvesse uma raz\xe3o para transportar para o primeiro povo, os castigos mais rigorosos estabelecidos no segundo, a mesma raz\xe3o conduziria a aumentar para este")
A.eMm=new B.f(257.62,"acrueldade dos supl\xedcios, passando insensivelmente do uso da roda para torcer.")
A.f1B=new B.f(262.51,"mais lentos.")
A.eSf=new B.f(263.99,"E mais requintados, em suma, para o \xfaltimo refinamento da ci\xeancia dos tiranos.")
A.f8y=new B.f(269.19,"A crueldade das penas produz ainda dois resultados funestos, contr\xe1rios ao fim do seu estabelecimento, que \xe9 prevenir o crime.")
A.f82=new B.f(277.39,"Em primeiro lugar, \xe9 muito dif\xedcil estabelecer uma justa propor\xe7\xe3o entre os delitos e as penas, porque embora uma crueldade industriosa tenha Tadas esp\xe9cies de tormentos,")
A.eW1=new B.f(288.2,"nenhum suplicio pode ultrapassar o \xfaltimo grau da for\xe7a humana, limitada pela sensibilidade e a organiza\xe7\xe3o do corpo do homem.")
A.eGk=new B.f(296.24,"Al\xe9m desses limites, se surgirem crimes mais idiondos, onde se encontrar\xe3o apenas bastante cru\xe9is.")
A.eVV=new B.f(302.96,"Em segundo lugar, os suplicios mais horr\xedveis podem acarretar \xe0s vezes a impunidade.")
A.eON=new B.f(308.38,"A energia da natureza humana \xe9 circunscrita no mal como no bem.")
A.eTP=new B.f(313.4,"Espet\xe1culos demasiado barbaros s\xf3 podem ser o resultado dos furores passageiros de um tirano e n\xe3o ser sustentados por um sistema constante de legisla\xe7\xe3o.")
A.eLE=new B.f(323.64,"Se as leis s\xe3o cru\xe9is ou logo ser\xe3o modificadas ou n\xe3o mais poder\xe3o vigorar e deixar\xe3o o crime em cune.")
A.faZ=new B.f(331.05,"Termino por esta reflex\xe3o, que o rigor das penas deve ser relativa ao estado atual da na\xe7\xe3o.")
A.f3E=new B.f(337.27,"S\xe3o necess\xe1rias impress\xf5es fortes e sens\xedveis para impressionar o esp\xedrito grosseiro de um povo que sai do estado selvagem.")
A.eZs=new B.f(345.03,"Para bater o le\xe3o furioso, \xe9 necess\xe1rio o raiho, cujo ru\xeddo s\xf3 faz irrit\xe1-lo.")
A.eU_=new B.f(350.67,"Mas a medida que as almas se abrandam no estado de sociedade, o homem se torna mais sens\xedvel e, se se quiser conservar as mesmas rela\xe7\xf5es")
A.eXj=new B.f(359.21,"entre o objeto e a sensa\xe7\xe3o, as penas devem ser menos rigorosas.")
A.ceC=w([A.eLc,A.eS3,A.eL5,A.faV,A.f4I,A.eDD,A.eL2,A.f4H,A.eRW,A.eGV,A.eAs,A.eNa,A.eKb,A.eEL,A.f8x,A.ePz,A.eS8,A.f7x,A.eCY,A.eYe,A.eMM,A.eGy,A.eTz,A.eJ1,A.eEd,A.eJc,A.eUj,A.ePO,A.eTR,A.eU6,A.eOC,A.eS6,A.eMh,A.f2q,A.eMm,A.f1B,A.eSf,A.f8y,A.f82,A.eW1,A.eGk,A.eVV,A.eON,A.eTP,A.eLE,A.faZ,A.f3E,A.eZs,A.eU_,A.eXj],x.v)
A.eRD=new B.f(0,"Antio espet\xe1culo dessa profus\xe3o de suplicios que jamais tornaram os homens melhores, eu quero examinar se a pena de morte \xe9 verdadeiramente \xfatil e se \xe9")
A.eTe=new B.f(10.7,"justa num governo s\xe1bio.")
A.f4V=new B.f(12.82,"Quem poderia ter dado a homem o direito de degolar seus semelhantes?")
A.eUF=new B.f(17.5,"Esse direito n\xe3o tem certamente a mesma origem que as leis que protegem.")
A.eDK=new B.f(22.17,"A soberania e as leis n\xe3o s\xe3o mais do que a soma das pequenas por\xe7\xf5es de liberdade que cada um cedeu a sociedade.")
A.eMQ=new B.f(30.93,"Representam a vontade geral, resultado da uni\xe3o das vontadees particulares.")
A.fb6=new B.f(36.39,"Mas quem j\xe1 pensou em dar a outros homens o direito de tirar-lhe a vida?")
A.f09=new B.f(41.32,"ser\xe1 o caso de supor que, no sacrif\xedcio que faz de uma pequena parte de sua liberdade, tenha cada indiv\xedduo querido arriscar a pr\xf3pria exist\xeancia o")
A.eTt=new B.f(51.52,"mais precioso de todos os bens, se assim fosse como conciliar esse princ\xedpio com a m\xe1xima que pro\xedbe o suic\xeddio.")
A.eNF=new B.f(60,"Ou o homem tem o direito de se matar?")
A.eH4=new B.f(62.68,"ou n\xe3o pode ceder esse direito a outra nem a sociedade inteira.")
A.eL6=new B.f(67.56,"A pena de morte n\xe3o se apoia, sim, em nenhum direito, \xe9 uma guerra declarada a um cidad\xe3o pela na\xe7\xe3o que julga destrui\xe7\xe3o desse cidad\xe3o necess\xe1ria")
A.f19=new B.f(78.4,"ou \xfatil.")
A.eBY=new B.f(79.74,"Se eu provar por\xe9m que a morte n\xe3o \xe9 \xfatil nem necess\xe1ria, terei ganho a causa da humanidade.")
A.f_h=new B.f(86.81,"A morte de um cidad\xe3o s\xf3 pode ser encarada como necess\xe1ria por dois motivos nos momentos de confus\xe3o em que uma na\xe7\xe3o fica na alternativa de")
A.eBt=new B.f(97.43,"recuperar ou de perder sua liberdade, nas \xe9pocas de confus\xe3o em que as leis s\xe3o substitu\xeddas pela desorden, e quando um cidad\xe3o embora privado de sua")
A.eGn=new B.f(108.79,"liberdade, Pode ainda, por suas rela\xe7\xf5es e seu cr\xe9dito, atentar contra a seguran\xe7a p\xfablica, podendo sua exist\xeancia produzir uma revolu\xe7\xe3o perigosa no governo estabelecido.")
A.eWz=new B.f(121.34,"Mas sob o reino tranquilo das leis, sob uma forma de governo aprovada pela na\xe7\xe3o inteira, num estado bem defendido no exterior e sustentado no interior")
A.f3O=new B.f(132.34,"pela for\xe7a e pela opini\xe3o talvez mais poderosa do que a pr\xf3pria for\xe7a, num pa\xeds em que a autoridade exercida pelo pr\xf3prio soberano, em que as")
A.f92=new B.f(142.5,"riquezas s\xf3 podem proporcionar prazeres e n\xe3o poder, n\xe3o pode haver nenhuma necessidade de tirar a vida a um cidad\xe3o.")
A.f3f=new B.f(150.68,"A menos que a morte seja o \xfanico freio capaz de impedir novos crimes, a experi\xeancia de todos os s\xe9culos prova que a pena de morte")
A.f2B=new B.f(160.1,"nunca deteve estelerados determinados a fazer mal.")
A.eQL=new B.f(163.98,"Essa verdade se apoia no exemplo dos romanos e nos 20 anos do reinado da imperatriz da R\xfassia, a bem-feitora Isabel, que deu aos chefes")
A.eEn=new B.f(173.24,"dos povos uma li\xe7\xe3o mais ilustre do que todas as brilhantes conquistas que a patria s\xf3 alcan\xe7a o pre\xe7o do sangue dos filhos.")
A.eYB=new B.f(181.47,"Se os homens, a quem \xe9 linguagem da raz\xe3o \xe9 sempre suspeita e que s\xf3 se rendem a autoridade dos antigos usos, se recusam a evid\xeancia")
A.f5F=new B.f(190.67,"dessas verdades, bastar lisa interrogar a natureza e consultar o pr\xf3prio cora\xe7\xe3o para testemunhar os princ\xedpios que acabam de ser estabelecidos.")
A.eUi=new B.f(200.84,"O rigor do castigo causa menos efeito sobre o Esp\xedrito humano do que a dura\xe7\xe3o da pena, porque a nossa sensibilidade \xe9 mais f\xe1cil e mais")
A.eSn=new B.f(210.46,"constantemente afetada por uma impress\xe3o ligera, mais frequente do que por um abalo violento, mais passageiro.")
A.eDH=new B.f(218.42,"Todo ser sens\xedvel est\xe1 submetido ao imp\xe9rio do h\xe1bito.")
A.eL_=new B.f(222.52,"E como \xe9 este que ensino o homem a falar, andar, a satisfazer suas necessidades, \xe9 tamb\xe9m ele que grava no cora\xe7\xe3o do homem as ideias")
A.eCU=new B.f(231.6,"de moral por impress\xf5es repetidas.")
A.f13=new B.f(234.6,"O espet\xe1culo atroz, mas moment\xe2nio, da morte de um celerado, \xe9 para o crime um freio menos poderoso do que o longo e contino exemplo de")
A.f4F=new B.f(244.34,"um homem privado de sua liberdade, tornado at\xe9 certo ponto uma besta de carga e que repara contrabalhos penosos o dano que causou a sociedade.")
A.eWN=new B.f(255.18,"Essa volta frequente do espectador a si mesmo, se eu cometeci um crime, estaria reduzido toda a minha vida a essa miser\xe1vel condi\xe7\xe3o, essa ideia terr\xedvel,")
A.f6y=new B.f(266.18,"assombraria mais fortemente os esp\xedritos do que o medo da morte, que se v\xea apenas um instante, numa obscura dist\xe2ncia que lhe enfraquece o horror.")
A.eTH=new B.f(276.04,"A impress\xe3o produzida pela vis\xe3o dos supl\xedcios n\xe3o pode resistir a a\xe7\xe3o do tempo e das paix\xf5es que logo apagam da mem\xf3ria dos homens as coisas")
A.f7u=new B.f(285.68,"mais essenciais.")
A.eO5=new B.f(287.32,"Por via de regra, as paix\xf5es violentas surpreendem vivamente, mas o seu efeito n\xe3o dura.")
A.eQv=new B.f(293.52,"produzir\xe1 uma dessas revolu\xe7\xf5es s\xfabitas que fazem de repente de um homem comum, um romano ou um espartano.")
A.eGU=new B.f(300.92,"Mas, num governo tranquilo e livre, s\xe3o necess\xe1rias menos paix\xf5es violentas do que impress\xf5es dur\xe1veis.")
A.f11=new B.f(308.16,"Para a maioria dos que assistem a execu\xe7\xe3o de um criminoso, o supl\xedcio deste \xe9 apenas um espet\xe1culo.")
A.eLX=new B.f(315.14,"Para a minoria \xe9 um objeto de piedade mesclado de indigna\xe7\xe3o.")
A.eDF=new B.f(319.96,"Esses dois sentimentos ocupam a alma do espectador.")
A.eQl=new B.f(323.52,"bem mais do que o terror salutar que \xe9 o fim da pena de morte.")
A.f_z=new B.f(327.68,"Mas, as penas moderadas e cont\xednuas s\xf3 produzem nos espectadores o sentimento do medo.")
A.eZ3=new B.f(334.18,"No primeiro caso, sucede ao espectador do suplicio o mesmo que ao espectador do drama.")
A.eQf=new B.f(339.98,"E assim como o avaro retorna ao seu cofre, o homem violento e injusto retorna as suas injusti\xe7as.")
A.eUQ=new B.f(347.2,"O legislador deve, por conseguinte, por limites ao rigor das penas.")
A.f_P=new B.f(352.24,"Quando o supl\xedcio n\xe3o se torna mais do que um espet\xe1culo, e parece ordenado mais para ocupar a for\xe7a do que para ponder o crime.")
A.eCe=new B.f(360.52,"Para que uma pena seja justa, deve ter apenas o grau de rigor bastante para desviar os homens do crime.")
A.eUI=new B.f(367.24,"Ora, n\xe3o h\xe1 homem que possa vacilar entre o crime, malgrado a vantagem que este prometa, e o risco de perder para sempre a liberdade.")
A.eNV=new B.f(377.18,"Assim, pois a escravid\xe3o perpetua, substituindo a pena de morte, tem todo o rigor necess\xe1rio para afastar do crime, o esp\xedrito mais determinado.")
A.eFm=new B.f(387.14,"Digo mais, encara-se muitas vezes a morte de modo tranquilo e firme, uns por fanatismo.")
A.eM6=new B.f(393.84,"Outros por essa vaidade que nos acompanha mesmo al\xe9m do t\xfamulo.")
A.ePF=new B.f(398.04,"Alguns, desesperados, fatigados da vida, vem na morte o meio de se livrar da miseria.")
A.eO0=new B.f(404.62,"Mas o fanatismo e a vaidade desaparecem nas cadeias sob os golpes em meio \xe0s barras de ferro.")
A.eU4=new B.f(412.11,"O desespero n\xe3o lhes p\xf5e fina os males, mas os come\xe7a.")
A.fan=new B.f(416.43,"Nossa alma resiste mais a viol\xeancia das dores extremas, apenas passageiras, do que ao tempo e a continuidade do desgosto.")
A.eVd=new B.f(424.44,"Todas as for\xe7as da alma, reunindo-se contra males passageiros, podem fraquecer les a\xe7\xe3o, mas todas as suas molas acabam por ceder apenas longas e constantes.")
A.eDv=new B.f(436.26,"Numa na\xe7\xe3o em que a pena de morte \xe9 empregada, \xe9 for\xe7oso para cada exemplo que se d\xe1 um novo crime.")
A.eMa=new B.f(443.88,"Ao passo que a escravid\xe3o perpetua de um \xfanico culpado, p\xf5e sob os olhos do povo um exemplo que subsiste sempre e se repete.")
A.eBJ=new B.f(452.6,"Se \xe9 mist\xe9rio que os homens tenham sempre sob os olhos, os efeitos do poder das leis, \xe9 preciso que o supl\xedcio sejam frequentes.")
A.eC_=new B.f(461.6,"E desde ent\xe3o, \xe9 preciso tamb\xe9m que os crimes se multipliquem, o que provar\xe1 que a pena de morte n\xe3o causa toda a impress\xe3o, que deveria")
A.eG9=new B.f(470,"produzir e que \xe9 in\xfatil quando julgada necess\xe1ria.")
A.eZh=new B.f(473.86,"Dir se h\xe1 que a escravid\xe3o perpetua \xe9 tamb\xe9m uma pena rigorosa e, por conseguinte, t\xe3o cruel quanto a morte.")
A.eVl=new B.f(481.76,"Responderei que, reunindo num ponto todos os momentos infelizes da vida de um escravo, sua vida seria talvez mais horr\xedvel do que os suplicios mais atroses.")
A.f1M=new B.f(492.78,"Mas esses momentos ficam espalhados por todo o curso da vida.")
A.eYw=new B.f(497.26,"Ao passo que a pena de morte exerce todas as suas for\xe7as num som instante.")
A.eY5=new B.f(502.96,"A vantagem da pena da escravid\xe3o para a sociedade \xe9 que a medronta mais aquele que a testemunha do que quem a sofre, porque o primeiro")
A.eFF=new B.f(511.7,"considera a soma de todos os momentos infelizes, ao passo que o segundo se aleia de suas penas futuras, pelo sentido da infelicidade presente.")
A.f05=new B.f(522.16,"A imagina\xe7\xe3o aumenta todos os males, aquele que sofre encontre em sua alma, endurecida pelo h\xe1bito da desgra\xe7a, consola\xe7\xf5es e recursos que as testemunhas dos seus")
A.f98=new B.f(532.86,"males n\xe3o conhecem, porque julgam o segundo sua sensibilidade do momento.")
A.f5x=new B.f(538.2,"\xc9 somente por uma boa educa\xe7\xe3o, que se aprende a desenvolver e a dirigir os sentimentos do pr\xf3prio cora\xe7\xe3o.")
A.eSN=new B.f(545.36,"Mas, embora os celerados n\xe3o possam perceber os seus princ\xedpios, nem por isso deixam de agir segundo um certo racioc\xednio.")
A.f5z=new B.f(553.45,"Ora, es mais ou menos como racioc\xednio assassino ou um ladr\xe3o, que soce a fa\xe7a do crime pelo medo do poder ou da roda.")
A.eKM=new B.f(561.43,"Quais s\xe3o afinal?")
A.eR5=new B.f(562.79,"As leis que devo respeitar e que deixam t\xe3o grande intervalo entre mim e o rico.")
A.eMH=new B.f(568.27,"O homem opulento recusa-me com dureza, a pequena esmola que lhe pe\xe7o e me manda para o trabalho que eu jamais conheci.")
A.f_n=new B.f(576.41,"Quem fez essas leis?")
A.fa9=new B.f(577.87,"Homens ricos e poderosos, que jamais se dignaram de visitar a miser\xe1vel choupana do pobre, que n\xe3o viram repartir um p\xe3o grosseiro aos seus pobres filhos")
A.f8P=new B.f(587.45,"famintos e a sua m\xe3e desolada.")
A.f5h=new B.f(590.14,"rompamos as conven\xe7\xf5es, vantajosa somente para alguns tiranos covardes, mas funestas para a maioria.")
A.eJ7=new B.f(597.48,"Atakemos a injusti\xe7a em sua fonte.")
A.eEO=new B.f(600.36,"Sim, retornarei ao meu estado de independ\xeancia natural, viver\xea livre, provarei por algum tempo os frutos felizes da minha ast\xfacia e da minha coragem.")
A.eSY=new B.f(610.01,"A frente de alguns homens determinados como eu, corrigirei os enganos da fortuna e verei meus tiranos tremerem em palidezcer quando virem aquele que o seu")
A.eEG=new B.f(619.99,"falso insolente punha baixo dos cavalos e dos c\xe3es.")
A.eFy=new B.f(623.89,"Talvez venha uma \xe9poca de dor e de arrependimento, mas essa \xe9poca ser\xe1 curta, e por um dia de sofrimento terei gozado v\xe1rios anos de liberdade")
A.eZQ=new B.f(633.71,"e de prazeres.")
A.eKH=new B.f(635.32,"Se a religi\xe3o se apresentarem t\xe3o ao Esp\xedrito desse infeliz, n\xe3o intimidar\xe1, diminuir\xe1 mesmo aos seus olhos o horror do \xfaltimo suplicio, oferecendo-lhe a esperan\xe7a")
A.eZ0=new B.f(646.28,"de um ar-rependimento f\xe1cil e da felicidade eterna que \xe9 seu fruto.")
A.f0r=new B.f(651.12,"Mas aquele que tem diante dos olhos um grande n\xfamero de anos, ou mesmo a vida inteira que passar na escravid\xe3o inador, exposto ao desprezo dos")
A.eXH=new B.f(660.36,"seus considerados, dos quais foram igual, escravo dessas leis pelas quais era protegido, faz uma compara\xe7\xe3o tute-o de todos os males, do exito incerto do")
A.eN6=new B.f(671.42,"crime e do pouco tempo que ter\xe1 para gozar.")
A.eJl=new B.f(674.81,"O exemplo sempre presente dos infelizes que ele v\xea v\xedtimas da imprud\xeancia impressionam muito mais do que os supl\xedcios que podem endurecer, mas n\xe3o corrigilo.")
A.eRe=new B.f(686.67,"A pena de morte \xe9 ainda funesta a sociedade, pelos exemplos de crueldade que d\xe1 aos homens.")
A.eHd=new B.f(693.23,"Se as paix\xf5es ou a necessidade da guerra ensinam a espalhar o sangue humano, as leis cujo fim a sua avisar os costumes deveriam multiplicar essa")
A.eBc=new B.f(702.97,"barb\xe1ria.")
A.f9v=new B.f(704.06,"tanto mais horr\xedvel quanto d\xe1 a m\xf3rtico mais aparato e formalidades.")
A.eHn=new B.f(708.68,"N\xe3o \xe9 absurdo que as leis, que s\xe3o a express\xe3o da vontade geral, que detestam e pune em um homic\xeddio, ordem em um mortesinho p\xfablico para")
A.f3C=new B.f(717.82,"desviar os cidad\xe3os do assassinho.")
A.eOT=new B.f(720.32,"Quais s\xe3o as leis mais justas e mais \xfateis?")
A.f6G=new B.f(723.48,"S\xe3o as que todos proporiam e desejariam observar nesses momentos em que o interesse particular se cala, ou se identifica com o interesse p\xfablico.")
A.f28=new B.f(732.57,"Qual \xe9 o sentimento geral sobre a pena de morte?")
A.f83=new B.f(735.45,"Est\xe1 tra\xe7ado em caracteres em deleves nesses movimentos de indigna\xe7\xe3o e de desprezo que nos inspira a simples vis\xe3o do carrasco, que n\xe3o \xe9 contudo, se")
A.eNB=new B.f(745.57,"n\xe3o o executor inocente da vontade p\xfablica, um cidad\xe3o honesto que contribui para o bem-geral e que defende seguran\xe7a do estado no interior, como o")
A.eFf=new B.f(755.25,"soldado, a defende no exterior.")
A.f4R=new B.f(757.79,"Qual \xe9, pois, a origem dessa contradi\xe7\xe3o?")
A.f6b=new B.f(760.69,"E por que esse sentimento de horror resiste a todos os esfor\xe7os da raz\xe3o?")
A.eCH=new B.f(765.25,"\xc9 que, numa parte rec\xf4ndita da nossa alma, na qual os princ\xedpios naturais ainda n\xe3o foram alterados, descobrimos um sentimento que nos grita, que um homem")
A.eWf=new B.f(774.87,"n\xe3o tem nenhum direito leg\xedtimo sobre a vida de outro homem, e que s\xf3 a necessidade que estende por toda parte o seu cetro de ferro")
A.eHS=new B.f(783.59,"pode despor da nossa exist\xeancia?")
A.eAm=new B.f(786.09,"que se deve pensar ao ver o s\xe1bio magistrado e os ministros sagrados da justi\xe7a fazer arrastar um culpado a morte, com cerim\xf4nia, com tranquilidade, com")
A.eVa=new B.f(795.95,"indiferen\xe7a.")
A.eIs=new B.f(797.11,"E enquanto infeliz espera o golpe fatal, por entre convuls\xf5es e angustias, o juiz que acaba de condenar deixa friamente o tribunal para ir provarem pais,")
A.eFU=new B.f(810.13,"as do\xe7uras e os prazeres da vida.")
A.f_E=new B.f(812.75,"e talvez louvar-se com secreta complac\xeancia pela autoridade que acaba de exercir.")
A.eRF=new B.f(820.71,"N\xe3o ser\xe1 o caso de dizer que essas leis s\xe3o apenas a m\xe1scara da tirania, que essas formalidades cru\xe9is e refletidas da justi\xe7a s\xe3o simplesmente um")
A.eG8=new B.f(831.53,"pretesto para imular-nos com mais confian\xe7a como v\xedtimas sacrificadas ao despotismo insaci\xe1vel?")
A.eGF=new B.f(839.34,"O assassinho, que nos aparece como um cr\xednio horr\xedvel, n\xf3s vivemos cometer friamente e sem remor\xe7o.")
A.f8r=new B.f(847.44,"N\xe3o poderemos autorizarmos com esse exemplo?")
A.eMp=new B.f(850.88,"Pintava nos amor de violenta como uma cena terr\xedvel, e \xe9 apenas quest\xe3o de um momento.")
A.f3A=new B.f(857.14,"Ser\xe1 menos ainda para aquele que tiver coragem de ir-lhe ao encontro e de poupar-se desse modo tudo que ela tem de doloroso?")
A.eYN=new B.f(866.04,"Tais s\xe3o os tristes e funestos racioc\xednios que perdem uma cabe\xe7a j\xe1 disposta ao crime, o esp\xedrito mais capaz de se deixar conduzir pelos abusos da")
A.f8O=new B.f(875.46,"religi\xe3o, do que pela religi\xe3o mesma.")
A.f2v=new B.f(878.04,"A hist\xf3ria dos homens \xe9 um imenso oceano de erros, no qual se v\xea sobre nadar uma ou outra verdade mal conhecida.")
A.f6e=new B.f(886.2,"N\xe3o me oponham, pois, o exemplo da maior parte das na\xe7\xf5es, que em quase todos os tempos aplicaram a pena de morte contra certos crimes.")
A.eRm=new B.f(895.34,"Esses exemplos nenhuma for\xe7a tem contra verdade que \xe9 sempre tempo de reconhecer.")
A.eAp=new B.f(900.72,"Nesse caso, aprovar se ia um sacrif\xedcio humanos, porque estiveram geralmente em uso entre todos os polvos primitivos, mas se descubra alguns polvos que se abstiveram,")
A.eN2=new B.f(912.3,"mesmo durante um curto espa\xe7o de tempo do emprego da pena de morte, posso prevalecer-me disso com raz\xe3o, pois o destino das grandes verdades \xe9")
A.eFk=new B.f(921.37,"n\xe3o brilhar, se n\xe3o com a dura\xe7\xe3o do rel\xe2mpago, no meio da longa noite de trevas que envolve o g\xeanero humano.")
A.eXt=new B.f(928.51,"Ainda n\xe3o chegaram os dias felizes em que a verdade eliminar\xe1 o erro e se tornar\xe1 a pan\xe1gio de maioria, em que o g\xeanero humano n\xe3o")
A.eAw=new B.f(937.31,"ser\xe1 iluminado somente pelas verdades reveladas.")
A.f3n=new B.f(940.91,"Sinto quanto a voz fraca de um fil\xf3sofo, ser\xe1 facilmente abafada pelos gritos tumultuosos dos fan\xe1ticos escravos do preconceito.")
A.f70=new B.f(950.47,"Mas o pequeno n\xfamero de s\xe1bios espalhados pela superf\xedcie da Terra saber\xe1 entenderme.")
A.eN5=new B.f(956.73,"Seu cora\xe7\xe3o aprovar\xe1 meus esfor\xe7os.")
A.eKf=new B.f(959.75,"E se, malgrado todos os obst\xe1culos que afastam do trono, a verdade pudesse penetrar at\xe9 os ouvidos dos pr\xedncipes, saibam eles, que essa verdade les leva")
A.eDq=new B.f(971.01,"os votos secretos da humanidade inteira.")
A.eMj=new B.f(974.25,"Saibam que, se protegerem a verdade Santa, sua gl\xf3ria ou foscar\xe1 a dos mais famosos conquistadores e a equitativa posteridade colocar\xe1 seus nomes acima dos t\xedtulos,")
A.eRP=new B.f(987.29,"14 dos Antoninos, 15 e dos trajanos, 16.")
A.eC8=new B.f(992.75,"Teleizo G\xeanero Mano, se, pela primeira vez, recebei-se leis.")
A.f9r=new B.f(997.9,"Hoje que vemos elevados nos tronos de Europa, pr\xedncipes bem feitores, amigos das virtudes pac\xedficas, protetores das ci\xeancias e das artes.")
A.f3J=new B.f(1007.42,"Pais dos seus povos e cidad\xe3os coroados, quando esses pr\xedncipes consolidando suas autoridades trabalham para felicidade dos seus s\xfaditos, quando distr\xf5em esse despotismo intermedi\xe1rio,")
A.eDY=new B.f(1020.22,"tanto mais cruel quanto menos solidamente estabelecido, quando comprimem os tiranos subalternos que interceptam os votos do povo e os impedem de chegar at\xe9 o trono,")
A.eO2=new B.f(1030.84,"onde seriam escutados, quando se considera Que, se tais pr\xedncipes deixam subsistir leis defeituosas, \xe9 porque s\xe3o premidos pela extrema dificuldade de destruir erros acreditados por")
A.f3I=new B.f(1043.01,"uma longa s\xe9rie de s\xe9culos e protegidos por um certo n\xfamero de homens interessados que punem.")
A.eIE=new B.f(1049.69,"Todo se dada um esclarecido, deve desejar com o ardor que o poder desses soberanos aindaomente e se torne bastante grande para permitir-lhes a reforma")
A.f81=new B.f(1059.59,"de uma legisla\xe7\xe3o funesta.")
A.cuI=w([A.eRD,A.eTe,A.f4V,A.eUF,A.eDK,A.eMQ,A.fb6,A.f09,A.eTt,A.eNF,A.eH4,A.eL6,A.f19,A.eBY,A.f_h,A.eBt,A.eGn,A.eWz,A.f3O,A.f92,A.f3f,A.f2B,A.eQL,A.eEn,A.eYB,A.f5F,A.eUi,A.eSn,A.eDH,A.eL_,A.eCU,A.f13,A.f4F,A.eWN,A.f6y,A.eTH,A.f7u,A.eO5,A.eQv,A.eGU,A.f11,A.eLX,A.eDF,A.eQl,A.f_z,A.eZ3,A.eQf,A.eUQ,A.f_P,A.eCe,A.eUI,A.eNV,A.eFm,A.eM6,A.ePF,A.eO0,A.eU4,A.fan,A.eVd,A.eDv,A.eMa,A.eBJ,A.eC_,A.eG9,A.eZh,A.eVl,A.f1M,A.eYw,A.eY5,A.eFF,A.f05,A.f98,A.f5x,A.eSN,A.f5z,A.eKM,A.eR5,A.eMH,A.f_n,A.fa9,A.f8P,A.f5h,A.eJ7,A.eEO,A.eSY,A.eEG,A.eFy,A.eZQ,A.eKH,A.eZ0,A.f0r,A.eXH,A.eN6,A.eJl,A.eRe,A.eHd,A.eBc,A.f9v,A.eHn,A.f3C,A.eOT,A.f6G,A.f28,A.f83,A.eNB,A.eFf,A.f4R,A.f6b,A.eCH,A.eWf,A.eHS,A.eAm,A.eVa,A.eIs,A.eFU,A.f_E,A.eRF,A.eG8,A.eGF,A.f8r,A.eMp,A.f3A,A.eYN,A.f8O,A.f2v,A.f6e,A.eRm,A.eAp,A.eN2,A.eFk,A.eXt,A.eAw,A.f3n,A.f70,A.eN5,A.eKf,A.eDq,A.eMj,A.eRP,A.eC8,A.f9r,A.f3J,A.eDY,A.eO2,A.f3I,A.eIE,A.f81],x.v)
A.eSg=new B.f(0,"Aquele que perturba tranquilidade p\xfablica, que n\xe3o obedece as leis, que violas condi\xe7\xf5es sobre as quais os homens se sustentam e se defendem mutuamente, Esse deve")
A.eOq=new B.f(11.73,"ser exclu\xeddo da sociedade.")
A.eI6=new B.f(13.81,"Isto \xe9 banido.")
A.eCP=new B.f(15.61,"Parece-me que se poderia unbanir aquele esqu\xed, acusados de um crime atroz, s\xe3o suspeitos de culpa com maior verosimilhan\xe7a, mas sem estar plenamente convencidos do")
A.eKd=new B.f(26.69,"crime.")
A.fbr=new B.f(27.53,"Em casos semelhantes, seria mist\xe9rio que uma lei, a menos arbitraria e a mais precisa poss\xedvel, condenasse ao banimento aquele que posesse a na\xe7\xe3o na fatal")
A.fbj=new B.f(38.43,"alternativa de fazer uma enxpada.")
A.eD8=new B.f(40.33,"ou de temer um acusado.")
A.eMZ=new B.f(43.23,"Seria mist\xe9rio, igualmente, que essa lei deixasse ao banhido o direito sagrado de poder a todo instante provar sua inoc\xeancia e recuperar os seus direitos.")
A.eKY=new B.f(53.93,"Seria mist\xe9rio, enfim, que houvesse raz\xf5es mais fortes para banhir um cidad\xe3o acusado pela primeira vez, do que para condenar a essa pena, um estrangeiro ou")
A.f64=new B.f(64.35,"um homem que j\xe1 tivesse sido chamado a justi\xe7a.")
A.eVZ=new B.f(67.51,"Mas deve aquele que se banhe.")
A.eDI=new B.f(69.55,"que se exclui para sempre da sociedade que fazia parte, ser\xe1 o mesmo tempo privado dos seus bens?")
A.f0t=new B.f(76.28,"Essa quest\xe3o pode ser encarado sob diferentes aspectos.")
A.fay=new B.f(79.82,"A perda dos bens \xe9 uma pena maior que a do banimento.")
A.eF6=new B.f(83.26,"Deve p\xf4es, a ver casos em que, para proporcionar a pena ao crime, se confiscar\xe3o todos os bens do banido.")
A.fbu=new B.f(90.66,"Em outras circunst\xe2ncias, s\xf3 ser\xe1 despojado de uma parte de sua fortuna.")
A.eOD=new B.f(95.54,"E, para certos delitos, o banimento n\xe3o ser\xe1 acompanhado de nenhuma confisca\xe7\xe3o.")
A.eEN=new B.f(100.74,"O culpado poder\xe1 perder.")
A.f9O=new B.f(102.38,"Todos os seus bens se alei que pronuncia o banimento declara rompidos todos os la\xe7os que o ligavam a sociedade, porque desde ent\xe3o o cidad\xe3o est\xe1")
A.eFQ=new B.f(111.66,"morto, resta somente o homem, e perante a sociedade, a morte pol\xedtica de um cidad\xe3o deve ter as mesmas consequ\xeancias que a morte natural.")
A.eIr=new B.f(121.2,"Segunda a essa m\xe1xima, de ir se h\xe1 talvez que \xe9 evidente que os bens do culpado deveriam reverter para os herdeiros leg\xedtimos e n\xe3o para")
A.f3q=new B.f(129.64,"o pr\xedncipe.")
A.f1c=new B.f(130.72,"N\xe3o \xe9 nisso, por que me apoiarei para desaprovar as confisca\xe7\xf5es.")
A.eIn=new B.f(134.96,"Se alguns juros consultos sustentaram que as confisca\xe7\xf5es punham freio \xe0s vingan\xe7as dos particulares banidos tirandolizupod\xeardias sernossivos \xe9 que n\xe3o refletiram que n\xe3o basta uma pena")
A.fag=new B.f(146.82,"produzir algum bem para ser justa.")
A.eG1=new B.f(149.36,"Uma pena s\xf3 \xe9 justa quando necess\xe1ria.")
A.eJQ=new B.f(152.54,"Um legislador n\xe3o autorizar\xe1 nunca uma injusti\xe7a \xfatil, se quer prevenir as invas\xf5es da tirania, que vela sem cessar, que seduze a abusa pelo pretesto falaste")
A.eOg=new B.f(163.44,"algumas vantagens moment\xe2neas e que faz deperecer, em pranto e na miseria, um povo cuja ru\xedna prepara para espalhar a abund\xe2ncia e a felicidade sobre uma")
A.eHW=new B.f(174.14,"minoria de homens privilegiados.")
A.f12=new B.f(176.72,"O uso das confisca\xe7\xf5es, p\xf5e continuamente a pr\xeamio, a cabe\xe7a do infeliz sem defesa, e faz o inocente sofrer os cachigos reservados aos culpados.")
A.eUw=new B.f(187.06,"Pior ainda, as confisca\xe7\xf5es podem fazer do homem de bem incriminoso.")
A.eAP=new B.f(192.24,"pois o levam ao crime, reduzindo a indig\xeancia e ao desespero.")
A.eP8=new B.f(197.04,"E al\xe9m disso, n\xe3o h\xe1 espet\xe1culo mais idiondo que o de uma fam\xedlia inteira, coberta de inf\xe2mia, mergulhada nos horrores da miseria pelo crime do seu")
A.eXn=new B.f(206.68,"chefe.")
A.f7c=new B.f(207.64,"Crime que essa fam\xedlia, submetida a autoridade do culpado, n\xe3o poderia prevenir, mesmo que tiverci os meios para tanto.")
A.cfy=w([A.eSg,A.eOq,A.eI6,A.eCP,A.eKd,A.fbr,A.fbj,A.eD8,A.eMZ,A.eKY,A.f64,A.eVZ,A.eDI,A.f0t,A.fay,A.eF6,A.fbu,A.eOD,A.eEN,A.f9O,A.eFQ,A.eIr,A.f3q,A.f1c,A.eIn,A.fag,A.eG1,A.eJQ,A.eOg,A.eHW,A.f12,A.eUw,A.eAP,A.eP8,A.eXn,A.f7c],x.v)
A.f2f=new B.f(0,"A inf\xe2mia \xe9 um sinal da improba\xe7\xe3o p\xfablica, que priva ocupado da considera\xe7\xe3o, da confian\xe7a que a sociedade tinha nele, e de essa esp\xe9cie de fraternidade")
A.f9d=new B.f(10.9,"que unha o cidad\xe3o de um mesmo pa\xeds.")
A.eXw=new B.f(13.66,"Como os efeitos da inf\xe2mia n\xe3o dependem absolutamente das leis, \xe9 nester que a vergonha que a lei em fl\xedge se basei em namoral, ou n\xe3o")
A.eQK=new B.f(22.66,"opini\xe3o p\xfablica.")
A.f7W=new B.f(24.02,"Se se tentasse manchar de inf\xe2mia, uma a\xe7\xe3o que opini\xe3o n\xe3o julga inf\xe2me, ou a lei deixaria de ser respeitada, ou as ideias aceitas de propriedade")
A.ePu=new B.f(33.72,"e de morailles apareceriam, mal-grado todas as declama\xe7\xf5es dos moralistas, sempre impotentes contra a for\xe7a.")
A.eU2=new B.f(41.8,"Do exemplo, declarar inf\xe2mes a\xe7\xf5es indiferentes em si mesmas \xe9 diminuir a inf\xe2nea das que efetivamente merecem ser designadas desse modo.")
A.f88=new B.f(51.61,"Bem necess\xe1rio evitar que se punam com apenas corporais e dolorosas, certos delitos fundados no orgulho e que fazem dos castigos uma gl\xf3ria.")
A.eBX=new B.f(61.5,"Tal \xe9 o fanatismo, que s\xf3 pode ser reprimido pelo rid\xedculo e pela vergonha.")
A.eAI=new B.f(67.26,"Uma vez, se o melhor a orgulhosa vaidade dos fan\xe1ticos perante uma grande multid\xe3o de espectadores devem esperar-se felizes e feitos dessa pena, pois que")
A.f4s=new B.f(77.28,"a pr\xf3pria verdade tem necessidade dos maiores esfor\xe7os para se defender, quando \xe9 atacada pela arma do rid\xedculo.")
A.eEX=new B.f(84.81,"Opondo assim a for\xe7a, a for\xe7a, e a opini\xe3o, a opini\xe3o, um legislador esclarecido, discipla no Esp\xedrito do povo, h\xe1 admira\xe7\xe3o que lhe causam falso princ\xedpio,")
A.eSr=new B.f(96.85,"cujo absurdo lhe foi dissimulado com racioc\xednios especiosos.")
A.f6J=new B.f(101.27,"As penas infamantes devem ser raras, porque o emprego demasiado frequente do poder da opini\xe3o enfraquece a for\xe7a da pr\xf3pria opini\xe3o.")
A.eGe=new B.f(110.71,"A inf\xe2meia n\xe3o deve cair t\xe3o?")
A.eIz=new B.f(112.75,"pouco sobre um grande n\xfamero de pessoas ao mesmo tempo, porque a inf\xe2mea de um grande n\xfamero n\xe3o \xe9 mais em breve a inf\xe2mea de ningu\xe9m.")
A.eYu=new B.f(121.49,"Tais s\xe3o os meios de harmonizar as rela\xe7\xf5es invari\xe1veis das coisas e de atender a natureza, que sempre ativa e jamais sujeita aos limites do tempo,")
A.eY2=new B.f(131.57,"destr\xf3i e revoga todas as leis que se afastam dela.")
A.eXL=new B.f(135.39,"N\xe3o \xe9 s\xf3 nas belas artes que \xe9 preciso seguir fialmente a natureza.")
A.f1I=new B.f(140.57,"As institui\xe7\xf5es pol\xedticas, ao menos aquelas que t\xeam um car\xe1ter de sabedoria e elementos de dura\xe7\xe3o, se fundam na natureza.")
A.eUf=new B.f(149.05,"E a verdadeira pol\xedtica n\xe3o \xe9 outra coisa se n\xe3o a arte de dirigir para o mesmo fim de utilidade os sentimentos imut\xe1veis do homem.")
A.cHj=w([A.f2f,A.f9d,A.eXw,A.eQK,A.f7W,A.ePu,A.eU2,A.f88,A.eBX,A.eAI,A.f4s,A.eEX,A.eSr,A.f6J,A.eGe,A.eIz,A.eYu,A.eY2,A.eXL,A.f1I,A.eUf],x.v)
A.eRB=new B.f(0,"Quanto mais pronta for a pena e mais de perto seguir o delito, tanto mais justa e \xfatil ela ser\xe1, mais justa porque popar\xe1 ao acusar")
A.eKS=new B.f(10.72,"dos cru\xe9is tormentos da incerteza, tormentos superflos, cujo horror aumenta para ele na raz\xe3o da for\xe7a de imagina\xe7\xe3o e do sentimento de fraqueza.")
A.eUK=new B.f(21.55,"A presteza do julgamento \xe9 justa ainda porque a perda da liberdade, sendo j\xe1 uma pena, esta s\xf3 deve preceder a condena\xe7\xe3o na estreita medida que")
A.f9f=new B.f(33.13,"a necessidade ou exige.")
A.f_Z=new B.f(34.97,"Se a pris\xe3o \xe9 apenas o meio de deter um cidad\xe3o, at\xe9 que ele seja julgado culpado, como esse meio aflitivo e cruel, deve-se tanto")
A.eIQ=new B.f(44.61,"quanto poss\xedvel sua avisar-lhe o rigor e a dura\xe7\xe3o.")
A.f4S=new B.f(48.76,"Um cidad\xe3o detido s\xf3 deve ficar na pris\xe3o o tempo necess\xe1rio para a instru\xe7\xe3o do processo, e os mais antigos detidos t\xeam direito de ser julgados")
A.faU=new B.f(59.42,"em primeiro lugar.")
A.fai=new B.f(61.2,"O acusado n\xe3o deve ser encerrado se n\xe3o na medida em que for necess\xe1rio para um impedir, de fugir, ou de ocultar as provas do crime.")
A.eYK=new B.f(70.57,"O processo mesmo deve ser conduzido sem protela\xe7\xf5es, que contraste a de ondo entre a endol\xeancia de um juiz e a ang\xfastia de um acusado.")
A.f5w=new B.f(80.48,"De um lado, um magistrado insens\xedvel, que passa os dias no bem-estar e nos prazeres, e de outro, um infeliz que definha corar no fundo")
A.eX6=new B.f(90.38,"de uma m\xe1smora abomin\xe1vel.")
A.f2t=new B.f(92.88,"Os efeitos do castigo que se segue ao crime devem ser em geral impressionantes e sens\xedveis para os que o testemunharam.")
A.eSQ=new B.f(101.36,"Aver\xe1, por\xe9m, necessidade de que esse castigo seja t\xe3o cruel para quem o sofre.")
A.f4h=new B.f(107.05,"Quando os homens se reuniram em sociedade, foi para s\xf3 se sujeitarem aos m\xednimos males poss\xedveis, e n\xe3o h\xe1 pa\xeds que possa negar esse princ\xedpio incontest\xe1vel.")
A.eIa=new B.f(118.37,"Eu disse que a presteza da pena \xe9 \xfatil, e \xe9 certo que quanto menos tempo decorrer entre o delito e a pena, tanto mais os")
A.eFB=new B.f(127.21,"esp\xedritos ficar\xe3o compensados da ideia de que n\xe3o h\xe1 crimes sem castigo.")
A.eVM=new B.f(132.91,"tanto mais se abituar\xe3o a considerar o crime como a ca...")
A.eBK=new B.f(136.69,"da qual castigo \xe9 o efeito necess\xe1rio insepar\xe1vel.")
A.eBo=new B.f(140.85,"\xc9 a liga\xe7\xe3o das ideias que sustenta todo o edif\xedcio do entendimento humano.")
A.eUZ=new B.f(145.83,"Sem ela, o prazer eador seriam sentimentos isolados, sem efeito, t\xe3o cedo esquecidos quanto sentidos.")
A.eOj=new B.f(154.14,"Os homens sem ideias gerais e princ\xedpios universais, isto \xe9, os homens ignorantes e imbrutecidos, n\xe3o h\xe1gem se n\xe3o segundo as ideias mais vizinhas e mais")
A.fac=new B.f(164.56,"imediatamente unidas, negligenciam as rela\xe7\xf5es distantes e essas ideias complicadas que s\xf3 se apresentam a homem fortemente apaixonado por um objeto ou aos esp\xedritos esclarecidos.")
A.eHk=new B.f(177.18,"A luz da tens\xe3o de cipa no homem apaixonado as trevas que cercam o vulgar.")
A.fb3=new B.f(182.8,"O homem instru\xeddo, acostumado a percorrer e a comparar rapidamente um grande n\xfamero de ideias e de sentimentos opostos, tira do contraste um resultado que constituia")
A.eAX=new B.f(193.62,"base de sua conduta, desde ent\xe3o menos incerta e menos perigosa.")
A.eEY=new B.f(198.92,"\xe9 p\xf3s da maior import\xe2ncia punir prontamente um crime cometido.")
A.f7p=new B.f(203.38,"Se sequisar que no Esp\xedrito Grosseiro do Vugo, a pintura sedutora das vantagens de uma a\xe7\xe3o criminosa despertima \xe9 de uma ideia de um castigo inevit\xe1vel.")
A.eGO=new B.f(214.34,"Uma pena por demais retardada, torna menos estreita a uni\xe3o dessas duas ideias, crime e castigo.")
A.eKm=new B.f(221.87,"Se o supl\xedcio de um acusado causa ent\xe3o alguma impress\xe3o e somente como espet\xe1culo, pois s\xf3 se apresenta ao espectador quando o horror do crime que")
A.eI2=new B.f(231.71,"contribui para fortificar o horror da pena j\xe1 est\xe1 enfraquecido nos esp\xedritos.")
A.f3y=new B.f(237.09,"Poder se ir ainda estreitar mais aliga\xe7\xe3o das ideias de crime e de castigo, dando a pena toda a conformidade poss\xedvel com a natureza do delito,")
A.f1O=new B.f(247.14,"afinde que o receio de um castigo especial, a faixe o esp\xedrito do caminho, a que conduzia a perspectiva de crime, vantajoso.")
A.eEI=new B.f(255.44,"\xc9 preciso que a ideia do supl\xedcio esteja sempre presente no cora\xe7\xe3o do homem fraco e dom\xednio sentimento que o leva ao crime.")
A.eNk=new B.f(264.48,"Entre v\xe1rios povos, pune-se os crimes pouco consider\xe1veis, com a pris\xe3o ou com a escravid\xe3o num pa\xeds distante.")
A.f3U=new B.f(271.82,"Isto \xe9, manda-se ocupado levar um exemplo in\xfatil a uma sociedade que ele n\xe3o ofendeu.")
A.f1d=new B.f(278.09,"Como os homens n\xe3o se entregam a princ\xedpio aos maiores crimes, a maior parte dos que assistem ao supl\xedcio de um celerado, acusado de algum crime")
A.f0P=new B.f(287.57,"mostruoso, n\xe3o experimentam nenhum sentimento de terror, alverem um castigo que jamais imagina um poder merecer.")
A.eJI=new B.f(295.53,"Ao contr\xe1rio, a puni\xe7\xe3o p\xfablica dos pequenos delitos mais comuns causar lheana a alma uma impress\xe3o salutar, que os afastar\xe1 de grandes crimes, desviando os primeiros")
A.f6l=new B.f(306.41,"dos que os s\xe3o menos.")
A.cvD=w([A.eRB,A.eKS,A.eUK,A.f9f,A.f_Z,A.eIQ,A.f4S,A.faU,A.fai,A.eYK,A.f5w,A.eX6,A.f2t,A.eSQ,A.f4h,A.eIa,A.eFB,A.eVM,A.eBK,A.eBo,A.eUZ,A.eOj,A.fac,A.eHk,A.fb3,A.eAX,A.eEY,A.f7p,A.eGO,A.eKm,A.eI2,A.f3y,A.f1O,A.eEI,A.eNk,A.f3U,A.f1d,A.f0P,A.eJI,A.f6l],x.v)
A.eVC=new B.f(0,"Gra\xe7as n\xe3o \xe9 o rigor do supl\xedcio que previnha os crimes com mais seguran\xe7a, mas a certeza do castigo.")
A.eTA=new B.f(7.44,"o zelo vigilante do magistrado, e essa severidade inflex\xedvel, que s\xf3 \xe9 uma virtude no juiz quando as leis s\xe3o brandas.")
A.eLU=new B.f(16.42,"A perspectiva de um castigo moderado, mais inevit\xe1vel, causar\xe1 sempre uma forte impress\xe3o mais forte do que o vago temor de um supl\xedcio terr\xedvel, em rela\xe7\xe3o")
A.eEk=new B.f(27.52,"ao qual se apresenta alguma esperan\xe7a de impunidade.")
A.eSy=new B.f(31.21,"O homem treme a ideia dos menores males quando v\xea a impossibilidade de evit\xe1-los.")
A.eCR=new B.f(37.23,"Ao passo que a esperan\xe7a, doce filha do c\xe9u, que tantas vezes nos proporciona todos os bens, a facta sempre a ideia dos tormentos mais cru\xe9is,")
A.eOM=new B.f(47.75,"por pouco que ela seja sustentada.")
A.f2V=new B.f(50.41,"A que pelo exemplo da impunidade, que a fraqueza ou o amor do ouro t\xe3o frequentemente concede.")
A.eKG=new B.f(57.61,"\xc0s vezes, a gente se abistende punir um delito pouco importante quando o ofendido perdoa.")
A.eAr=new B.f(64.09,"\xc9 um lato de benevol\xeancia, mas um lato contr\xe1rio ao bem p\xfablico.")
A.f5n=new B.f(68.91,"Um particular pode bem n\xe3o exigir a repara\xe7\xe3o do mal que se lhe fez, mas o perd\xe3o que ele concede n\xe3o pode destruir a necessidade do")
A.eTv=new B.f(77.63,"exemplo.")
A.f_D=new B.f(78.61,"O direito de punir n\xe3o pertence a nenhum cidad\xe3o em particular.")
A.f2g=new B.f(82.81,"Pert\xeancia \xe0s leis, que s\xe3o o \xf3rg\xe3o da vontade de todos.")
A.eHi=new B.f(86.83,"Um cidad\xe3o ofendido pode renunciar a sua por\xe7\xe3o desse direito, mas n\xe3o tem nenhum poder sobre os outros.")
A.eRj=new B.f(94.06,"Quando as penas se tiverem tornado menos cru\xe9is, a dem\xeancia e o perd\xe3o ser\xe3o menos necess\xe1rios, feliz a na\xe7\xe3o que n\xe3o mais lhes deseo nome de")
A.eHN=new B.f(103.04,"virtudes.")
A.f1v=new B.f(104.08,"A dem\xeancia que se tem visto em alguns soberanos substituir outras qualidades que eles faltavam para cumprir os deveres do trono deveria ser banhida de uma")
A.eAT=new B.f(113.88,"legisla\xe7\xe3o s\xe1bia, na qual as penas fossem brandas e a justi\xe7a feita com formas prontas e regulares.")
A.eZv=new B.f(121.06,"Essa verdade parecer\xe1 dura, apenas aos que vivem submetidos aos abusos de uma jurisprud\xeancia criminal, que concede a gra\xe7a e o perd\xe3o necess\xe1rios em raz\xe3o mesmo")
A.fbe=new B.f(131.64,"da atrocidade das penas.")
A.fbq=new B.f(133.48,"e do absurdo das leis.")
A.ePH=new B.f(135.64,"O direito de conceder gra\xe7a \xe9 sem d\xfavida a mais bela prerogativa do trono.")
A.eG7=new B.f(141.16,"\xc9 o mais precioso atributo do poder soberano, mas ao mesmo tempo \xe9 uma improba\xe7\xe3o t\xe1ssita das leis existentes.")
A.eW0=new B.f(149.53,"O soberano que se ocupa com a felicidade p\xfablica e que julga contribuir para ela, exercendo o direito de conceder gra\xe7a, eleva-se ent\xe3o contra o")
A.eLo=new B.f(159.39,"c\xf3digo criminal, consagrado, mal-grado seus v\xedcios, pelos preconceitos antigos, pelo calha-ma\xe7o em postor dos comentadores.")
A.eCK=new B.f(168.59,"pelo grave aparelho das velhas formalidades.")
A.eAZ=new B.f(171.73,"Enfim, pelo sufr\xe1gio dos semiss\xe1bios, sempre mais ensinuantes e mais escutados do que os verdadeiros s\xe1bios.")
A.f2y=new B.f(179.93,"Sendo a clemen\xe7a a virtude do legislador e n\xe3o do executor das leis, devendo manifestar-se no c\xf3digo e n\xe3o em julgamento particulares, se se deixar")
A.f4Y=new B.f(190.13,"ver aos homens que o crime pode ser perdoado e que o castigo nem sempre a sua consequ\xeancia necess\xe1ria, nutre-se nele a esperan\xe7a da impunidade,")
A.eBg=new B.f(200.55,"faz e com que aceiten os suplicios n\xe3o como atos de justi\xe7a, mas como atos de viol\xeancia.")
A.f1q=new B.f(207.48,"Quando soberano consegue gra\xe7a um criminoso, n\xe3o ser\xe1 o caso de dizer que sacrifica a seguran\xe7a p\xfablica, adi\xe3o particular e que, por um ato de cega")
A.eK0=new B.f(217.4,"benevol\xeancia, pronuncia um decreto geral de impunidade, sejam poes \xe0s leis inexor\xe1veis, sejam os executores das leis inflex\xedveis, seja por\xe9m o legislador indulgente e humano.")
A.eJ3=new B.f(231.92,"Arquiteto prudente.")
A.f42=new B.f(233.52,"Depor base ao seu edif\xedcio, o amor que todo homem tenha o pr\xf3prio bem-estar e saiba fazer resultar o bem-geral do concurso dos interesses")
A.f3h=new B.f(242.12,"particulares.")
A.f6W=new B.f(243.28,"N\xe3o se ver\xe1, assim, constrangido a recorrer a l\xeas imperfeitas, a meios poucos refletidos, que separam a cada instante os interesses da sociedade do cidad\xe3o.")
A.eYQ=new B.f(254.42,"N\xe3o ser\xe1 for\xe7ado a elevar sobre o medo e a desconfian\xe7a o simul\xe1culo da felicidade p\xfablica.")
A.eYJ=new B.f(261.1,"Fil\xf3sofo profundo e sens\xedvel.")
A.eF2=new B.f(262.89,"ter\xe1 deixado aos seus irm\xe3os o goso pac\xedfico da pequena por\xe7\xe3o de felicidade que o ser supremo lhes concedeu nessa terra, que n\xe3o \xe9 mais do")
A.f_A=new B.f(272.33,"que um ponto no meio de todos os mundos.")
A.ctd=w([A.eVC,A.eTA,A.eLU,A.eEk,A.eSy,A.eCR,A.eOM,A.f2V,A.eKG,A.eAr,A.f5n,A.eTv,A.f_D,A.f2g,A.eHi,A.eRj,A.eHN,A.f1v,A.eAT,A.eZv,A.fbe,A.fbq,A.ePH,A.eG7,A.eW0,A.eLo,A.eCK,A.eAZ,A.f2y,A.f4Y,A.eBg,A.f1q,A.eK0,A.eJ3,A.f42,A.f3h,A.f6W,A.eYQ,A.eYJ,A.eF2,A.f_A],x.v)
A.eMD=new B.f(0,"Ser\xe3o justos os azilos, e ser\xe1 \xfatil o uso estabelecido entre as na\xe7\xf5es de permutarem entre si os criminosos.")
A.f7q=new B.f(7.48,"Em toda a extens\xe3o de um estado pol\xedtico, n\xe3o deve haver nenhum lugar fora da depend\xeancia das leis.")
A.eFX=new B.f(13.62,"A for\xe7a destas deve seguir o cidad\xe3o por toda parte, como a sombra segue o corpo.")
A.f1D=new B.f(19.54,"A pouca diferen\xe7a entre a impunidade e os azilos, e como o melhor meio de impedir o crime \xe9 a perspectiva de um castigo certo e")
A.eZC=new B.f(27.98,"inevit\xe1vel.")
A.eNZ=new B.f(29.13,"Os asilos que representam um abrigo contra a\xe7\xe3o das leis convidam mais ao crime do que as penas ou evitam.")
A.eGR=new B.f(36.29,"Do momento em que se tem a esperan\xe7a de vitalos, multiplicar os asilos \xe9 formar pequenas soberanias, porque quando as leis n\xe3o t\xeam poder, novas pot\xeancias")
A.eDn=new B.f(46.25,"se formam de ordem comum, estabelece-se um esp\xedrito oposto ao do corpo inteiro da sociedade.")
A.eDm=new B.f(52.75,"Vesse na hist\xf3ria de todos os povos que os azilos foram a fonte de grandes revolu\xe7\xf5es nos estados e nas opini\xf5es humanas, pretenderam alguns que cometiram")
A.eTd=new B.f(62.57,"crime num lugar.")
A.eWO=new B.f(63.97,"Isto \xe9, um ato contr\xe1rio as leis teriam estas em toda parte o direito de punir.")
A.eJO=new B.f(69.79,"Ser\xe1 a qualidade de s\xfadito, nesse caso, um car\xe1ter indelevel?")
A.f6h=new B.f(74.57,"Ser\xe1 o nome de s\xfadito pior que o descravo?")
A.eJU=new B.f(77.63,"E admitir-se a que um homem habita um pa\xeds e seja submetido \xe0s leis de outro pa\xeds, que suas a\xe7\xf5es fiquem ao mesmo tempo subordinadas")
A.f_l=new B.f(85.63,"a dois soberanos e a duas legisla\xe7\xf5es muitas vezes contradit\xf3rias, ou osou se dizer assim que um crime cometida em constante nopla podia ser punido em")
A.ePK=new B.f(95.02,"Paris, porque aquele que ofende uma sociedade humana merece ter todos os homens por inimigos e deve ser objeto da execra\xe7\xe3o universal.")
A.eM3=new B.f(103.52,"No entanto os ju\xedzes n\xe3o s\xe3o vingadores do g\xeanero humano em geral, s\xe3o os defensores das conven\xe7\xf5es particulares que ligam entre si um certo n\xfamero de")
A.eVY=new B.f(111.74,"homens.")
A.eQu=new B.f(112.48,"Um crime s\xf3 deve ser punido no pa\xeds onde foi cometido, porque \xe9 somente a\xed e n\xe3o em outra parte que os homens s\xe3o for\xe7ados a")
A.f93=new B.f(121.1,"reparar, pelo exemplo da pena, os funestos efeitos que o exemplo do crime pode produzir.")
A.f59=new B.f(128.06,"Um celerado cujos crimes precedentes n\xe3o puderam violar as leis de uma sociedade da qual n\xe3o era membro, pode bem ser temido e expulso dessa sociedade,")
A.eBf=new B.f(138.86,"mas as leis n\xe3o podem infligir-lhe outra pena, pois s\xe3o feitas somente para punir o mal que lhe \xe9 feito e n\xe3o o crime que")
A.eF7=new B.f(147.26,"n\xe3o as ofende.")
A.eQA=new B.f(148.64,"Ser\xe1 pois \xfatil que as na\xe7\xf5es permutem reciprocamente entre si os criminosos?")
A.eL9=new B.f(154.28,"Certamente, a persuas\xe3o de n\xe3o encontrar nenhum lugar na Terra em que o crime possa ficar impune seria um meio bem eficaz de preven\xed-lo.")
A.eOu=new B.f(163.45,"N\xe3o usarei, por\xe9m, decidir essa quest\xe3o, at\xe9 que as leis tornando-se mais conformes aos sentimentos naturais do homem, com penas mais brandas, impedindo o arbitrio")
A.f1L=new B.f(174.41,"dos ju\xedzes e da opini\xe3o, assegurem a inoc\xeancia e preservem a virtude das persegui\xe7\xf5es.")
A.eZn=new B.f(181.02,"Da inveja, at\xe9 que a tirania, relegada a Oriente, tenha deixado a Europa sob o doce imp\xe9rio da raz\xe3o, dessa raz\xe3o eterna, que unhe com o")
A.eGY=new B.f(190.86,"la\xe7o indissoluvel, os interesses do soberano aos interesses dos povos.")
A.cyt=w([A.eMD,A.f7q,A.eFX,A.f1D,A.eZC,A.eNZ,A.eGR,A.eDn,A.eDm,A.eTd,A.eWO,A.eJO,A.f6h,A.eJU,A.f_l,A.ePK,A.eM3,A.eVY,A.eQu,A.f93,A.f59,A.eBf,A.eF7,A.eQA,A.eL9,A.eOu,A.f1L,A.eZn,A.eGY],x.v)
A.eQi=new B.f(0,"Ser\xe1 vantajoso para a sociedade por a pr\xeamio a cabe\xe7a de um criminoso, armar cada cidad\xe3o de um punhal e fazer assim outros tantos carrascos?")
A.eM5=new B.f(9.5,"Ou o criminoso saiu do pa\xeds?")
A.eGC=new B.f(11.58,"Ou ainda est\xe1 nele?")
A.eLq=new B.f(12.97,"No primeiro caso, excitam se o cidad\xe3o zacometer um assassinho, atingir talvez um inocente, amerecer suplicios.")
A.eMB=new B.f(21.37,"Faz-se uma inj\xfaria na a\xe7\xe3o estrangeira, espesinha-se-lhe autoridade, autoriza-se que se fa\xe7am semelhantes os urpa\xe7\xf5es entre os pr\xf3prios vizinhos.")
A.eEV=new B.f(30.97,"Se o criminoso ainda est\xe1 no pa\xeds, cuja esleis violou, o governo que p\xf5e sua cabe\xe7a a pr\xeamio revela fraqueza.")
A.f5E=new B.f(38.31,"Quando a gente tem for\xe7a pra defender-se, n\xe3o compro socorro de outrem.")
A.f2j=new B.f(42.89,"Al\xe9m disso, o uso de poraprem e a cabe\xe7a de um cidad\xe3o anula todas as ideias de moral e de virtude, t\xe3o fracas e t\xe3o abaladas")
A.eVL=new B.f(51.27,"no Esp\xedrito humano.")
A.f3N=new B.f(52.81,"De um lado, as leis pune em atrai\xe7\xe3o.")
A.eGw=new B.f(55.55,"De outro, autorizam-na.")
A.f2o=new B.f(57.28,"O legislador aperta com uma das m\xe3os os la\xe7os de sangue de amizade e com a outra recompensa aquele que os quebra.")
A.eJi=new B.f(65.16,"Sempre em contradi\xe7\xe3o consigo mesmo, hora procure espalhar a confian\xe7a e animar os que duvidam, hora sem\xe9ia desconfian\xe7a em todos os cora\xe7\xf5es.")
A.eAS=new B.f(74.86,"Para prevenir um crime, faz nascer sem.")
A.eKN=new B.f(77.88,"Semelhante os uso s\xf3 conv\xe9m as na\xe7\xf5es fracas, cujas leis s\xf3 servem para sustentar por um momento um edif\xedcio de ru\xednas que todo se esborou, mas")
A.f21=new B.f(87.75,"a medida que as luzes de uma na\xe7\xe3o se difundem, a boa feia, confian\xe7a, rec\xedproca, se tornam necess\xe1rias e a pol\xedtica \xe9, enfim, constrangida de metilas.")
A.eRg=new B.f(98.71,"Ent\xe3o, desmancham-se e previnem-se mais facilmente as cabalas, os artificios, as manobras obscuras e indiretas.")
A.f0R=new B.f(107.15,"Ent\xe3o tamb\xe9m, o interesse geral sai sempre vencedor dos interesses particulares.")
A.eVq=new B.f(112.48,"Os povos esclarecidos poderiam buscar li\xe7\xf5es em alguns s\xe9culos de ignor\xe2ncia, nos quais a moral particular era sustentada pela moral p\xfablica.")
A.eKC=new B.f(121.7,"As na\xe7\xf5es s\xf3 ser\xe3o felizes quando a Samoral estiver estreitamente ligada \xe0 pol\xedtica, mas leis que recompensam a trai\xe7\xe3o que ascendem entre os cidad\xe3os uma guerra")
A.eQC=new B.f(132.24,"clandestina, que excita suspeitas rec\xedprocas, o porci\xe3o sempre \xe9 essa uni\xe3o t\xe3o necess\xe1ria da pol\xedtica e da moral.")
A.eEU=new B.f(141.77,"homens, seguran\xe7a e paz, que lhes aliviaria a mis\xe9ria e que traeria as na\xe7\xf5es mais longos intervalos de reposo e concorda do que aqueles de que")
A.f9E=new B.f(151.31,"at\xe9 o presente gozaram.")
A.caX=w([A.eQi,A.eM5,A.eGC,A.eLq,A.eMB,A.eEV,A.f5E,A.f2j,A.eVL,A.f3N,A.eGw,A.f2o,A.eJi,A.eAS,A.eKN,A.f21,A.eRg,A.f0R,A.eVq,A.eKC,A.eQC,A.eEU,A.f9E],x.v)
A.eHr=new B.f(0,"As delitos, o interesse de todos, n\xe3o \xe9 somente que se cometam poucos crimes, mas ainda que os delitos mais funestos a sociedade sejam os mais")
A.f_O=new B.f(9.14,"raros.")
A.eEv=new B.f(10.24,"Os meios que a legisla\xe7\xe3o emprega para impedir os crimes devem, pois, ser mais fortes \xe0 medida que o delito \xe9 mais contr\xe1rio ao bem p\xfablico")
A.f0b=new B.f(18.96,"e pode tornar-se mais comum.")
A.eZo=new B.f(21.6,"Deve, parece haver uma propor\xe7\xe3o entre os delitos e as penas.")
A.eSI=new B.f(25.71,"Se o prazer eador s\xe3o os dois grandes motores dos seres sens\xedveis, se entre os motivos que determina os homens em todas as suas a\xe7\xf5es, o")
A.f89=new B.f(35.65,"supremo legislador colocou como os mais poderosos, as recompensas e as penas, se dois crimes que atingem desigualmente a sociedade recebem o mesmo castigo,")
A.eX_=new B.f(48.08,"O homem inclinado ao crime n\xe3o tendo que temer uma pena maior para o crime mais mostruoso, decidir se h\xe1 mais facilmente pelo delito que lhe")
A.faK=new B.f(57.62,"seja mais vantajoso.")
A.eAE=new B.f(59.36,"E a distribui\xe7\xe3o desigual das penas produzir\xe1 a contradi\xe7\xe3o t\xe3o not\xf3ria quando frequente, de que as leis ter\xe3o de punir os crimes que tiveram feito na")
A.f1n=new B.f(69.52,"ser.")
A.eDQ=new B.f(70.36,"Se se estabelece um mesmo castigo, a pena de morte, por exemplo, para quem matam faz\xe3o e para quem matam homem ou falsificam escrito importante, em")
A.eZm=new B.f(81.1,"breve n\xe3o se far\xe1 mais nenhuma diferen\xe7a entre esses delitos, destruir se\xe3o no cora\xe7\xe3o do homem.")
A.eFP=new B.f(87.98,"Os sentimentos morais.")
A.f0A=new B.f(89.79,"obra de muitos s\xe9culos, sementada por ondas de sangue, estabelecida com lente d\xe3o atrav\xe9s mil obst\xe1culos.")
A.eO7=new B.f(98.13,"\xc9 dif\xedcil que s\xf3 se pode levar com socorro dos mais sublims motivos e o aparato das mais solenes formalidades.")
A.eWV=new B.f(106.87,"Env\xe3o que se tentaria prevenir todos os abusos que se originam da fermenta\xe7\xe3o cont\xednua das paix\xf5es humanas.")
A.eWL=new B.f(114.54,"Esses abusos crescem em raz\xe3o da popula\xe7\xe3o e do choque dos interesses particulares que \xe9 imposs\xedvel dirigir em linha reta para o bem p\xfablico.")
A.f_c=new B.f(124.56,"N\xe3o se pode provar essa acert\xe3o com toda essa te d\xe3o matem\xe1tica.")
A.eUH=new B.f(128.62,"Pode se por\xe9m apoi\xe1-la com exemplos not\xe1veis, lan\xe7ar e os olhos sobre a hist\xf3ria e ver\xe9is crescerem os abusos \xe0 medida que os imp\xe9rios aumentam.")
A.ePI=new B.f(138,"Ora, como o Esp\xedrito Nacional se enfraquece na mesma propor\xe7\xe3o, o pendor para o crime crescer\xe1 em raz\xe3o da vantagem, que cada um descobre no abuso")
A.eVH=new B.f(147.84,"mesmo, e a necessidade de agravar as penas seguir\xe1 necessariamente igual progresso.")
A.eQ9=new B.f(153.9,"Semelhante agravita\xe7\xe3o dos corpos, uma for\xe7a secreta em pele nos sempre para o nosso bem-estar.")
A.eCa=new B.f(160.64,"Essa impuls\xe3o s\xf3 \xe9 enfraquecida pelos obst\xe1culos que as leis lhe op\xf5em.")
A.f7X=new B.f(165.5,"Todos os diversos atos do homem s\xe3o efeitos dessa tend\xeancia interior.")
A.f9A=new B.f(170.02,"As penas s\xe3o os obst\xe1culos pol\xedticos que impedem os funestos efeitos dos choque dos interesses pessoais, sem destruir-lhes a causa, que \xe9 o amor de")
A.f0I=new B.f(179.36,"si mesmo, insepar\xe1vel da humanidade.")
A.f6X=new B.f(182.33,"O legislador deve ser um arquiteto \xe1bio, que saiba ao mesmo tempo, empregar todas as for\xe7as que podem contribuir para consolidar o edif\xedcio e enfraquecer todas")
A.eXl=new B.f(192.79,"as que possam arruin\xe1-lo.")
A.fa8=new B.f(194.75,"Supondo-se a necessidade da reuni\xe3o dos homens em sociedade, mediante conven\xe7\xf5es estabelecidas pelos interesses opostos de cada particular, achar se h\xe1 um progresso de crimes,")
A.ePZ=new B.f(206.91,"dos quais o maior ser\xe1 aquele que tende a destrui\xe7\xe3o da pr\xf3pria sociedade.")
A.f23=new B.f(212.01,"Os menores delitos ser\xe3o as pequenas ofensas feitas aos particulares.")
A.eGu=new B.f(216.55,"Entre esses dois extremos estar\xe3o compreendidos todos os atos opostos ao bem p\xfablico, deixe o mais criminoso at\xe9 o menos pass\xedvel de culpa.")
A.f6R=new B.f(226.61,"Se os c\xe1lculos exatos pudessem aplicar-se a todas as combina\xe7\xf5es obscuras que fazem os homens agir, seria mister procurar e fixar uma progress\xe3o de penas")
A.eUq=new B.f(236.61,"correspondente \xe0 progress\xe3o dos crimes.")
A.f0X=new B.f(239.55,"O quadro dessas duas progress\xf5es seria a medida da liberdade ou da escravid\xe3o da humanidade ou da maldade de cada na\xe7\xe3o.")
A.eIL=new B.f(247.57,"Bastaar\xe1 com tudo que o lejos lador s\xe1bio estabele\xe7a divis\xf5es principais na distribui\xe7\xe3o das penas, proporcionadas aos delitos e que, sobretudo, n\xe3o aplique os menores castigos")
A.f4d=new B.f(259.77,"aos maiores crimes.")
A.ciZ=w([A.eHr,A.f_O,A.eEv,A.f0b,A.eZo,A.eSI,A.f89,A.eX_,A.faK,A.eAE,A.f1n,A.eDQ,A.eZm,A.eFP,A.f0A,A.eO7,A.eWV,A.eWL,A.f_c,A.eUH,A.ePI,A.eVH,A.eQ9,A.eCa,A.f7X,A.f9A,A.f0I,A.f6X,A.eXl,A.fa8,A.ePZ,A.f23,A.eGu,A.f6R,A.eUq,A.f0X,A.eIL,A.f4d],x.v)
A.ePf=new B.f(0,"J\xe1 observamos que a verdadeira medida dos delitos \xe9 o dano causando a sociedade.")
A.eNz=new B.f(6.32,"Exa\xed uma dessas verdades que, embora evidentes para o Esp\xedrito menos perspic\xe1s, mais ocultas por um concurso singular de circunst\xe2ncias, s\xf3 s\xe3o conhecidas de um pequeno")
A.eUE=new B.f(18.22,"n\xfamero de pensadores em todos os pa\xedses e em todos os s\xe9culos que j\xe1 se conhecemos.")
A.eNh=new B.f(24.4,"As opini\xf5es espalhadas pelos desputas e as paix\xf5es dos tiranos abafaram as no\xe7\xf5es simples e as ideias naturais que constitu\xedam, sem d\xfavida, a filosofia das sociedades")
A.eSE=new B.f(36.34,"primitivas.")
A.eAk=new B.f(46.57,"Hoje, enfim, as luzes do nosso s\xe9culo dissipam os tenebrosos projetos do despotismo, reconduzendonos aos princ\xedpios da filosofia, e mostrando-nos-nos com mais certeza.")
A.eTV=new B.f(60.27,"Esperemos que a funeste experi\xeancia dos s\xe9culos passados n\xe3o seja perdida, e que os princ\xedpios naturais reapare\xe7am entre os homens, malgrado todos os obst\xe1culos que se")
A.f8t=new B.f(71.99,"lhes op\xf5em.")
A.eUY=new B.f(73.11,"A grandeza do crime n\xe3o depende da inten\xe7\xe3o de quem o comete, como erroneamente o julgaram alguns, porque a inten\xe7\xe3o do acusado depende das impress\xf5es causadas")
A.eNU=new B.f(84.54,"pelos objetos presentes e das disposi\xe7\xf5es precedentes da alma.")
A.f2J=new B.f(89.48,"Esses sentimentos variam em todos os homens e no mesmo indiv\xedduo com a r\xe1pida sucess\xe3o das ideias, das paix\xf5es e das circunst\xe2ncias.")
A.f55=new B.f(98.34,"Se se punissem em tens\xe3o, seria preciso ter n\xe3o som c\xf3digo particular para cada cidad\xe3o, mas uma nova lei penal para cada crime.")
A.eNl=new B.f(107.42,"Muitas vezes, com a melhor das inten\xe7\xf5es, um cidad\xe3o faz a sociedade os maiores males, ao passo que um outro lepresta grandes servi\xe7os com a vontade")
A.eJe=new B.f(116.9,"de prejudicar.")
A.eDy=new B.f(118.44,"Outros juros consultos medem a gravidade do crime pela dignidade da pessoa ofendida, de prefer\xeancia ao mal que possa causar a sociedade.")
A.eEM=new B.f(127.46,"Se esse m\xe9todo fosse aceito, uma pequena irrever\xeancia para concer supremo mereceria uma pena bem mais severa do que o assassinho de um monarca, pois a")
A.f86=new B.f(137.56,"superioridade da natureza divina compensaria infinitamente a diferen\xe7a da ofensa.")
A.f0o=new B.f(143.88,"outros finalmente julgaram o delito tanto mais grave quanto maior a ofensa, a divindade.")
A.eUO=new B.f(151.48,"Sentir se h\xe1 facilmente quanto essa opini\xe3o \xe9 falsa, se se examinarem com sangue frio as verdadeiras rela\xe7\xf5es que unem os homens entre si e as")
A.f94=new B.f(161.44,"que existem entre o homem e Deus.")
A.eFr=new B.f(163.66,"As primeiras s\xe3o rela\xe7\xf5es de igualdade, s\xf3 necessidade faz nascer.")
A.eE9=new B.f(168.65,"do choque das paix\xf5es e da posi\xe7\xe3o dos interesses particulares, a ideia da unidade comum, base da justi\xe7a humana.")
A.fbi=new B.f(176.81,"Ao contr\xe1rio, as rela\xe7\xf5es que existem entre o homem e Deus s\xe3o rela\xe7\xf5es de depend\xeancia, que nos submetem a um ser perfeito e criador de todas")
A.eWq=new B.f(186.43,"as coisas, a um Senhor soberano, que somente assim reservou o direito de ser ao mesmo tempo legislador e ju\xedzo, somente ele pode ser a um")
A.f3K=new B.f(197.15,"tempo uma e outra coisa.")
A.eQ4=new B.f(199.73,"Se Ele estabeleceu penas eternas para aquele que infringiu suas leis, Qual ser\xe1 o inceto bastante temer\xe1rio que usar\xe1 a virem socorro de sua justi\xe7a divina,")
A.eEH=new B.f(210.48,"para empreender vingar o ser que se basta a si mesmo, que os crimes n\xe3o podem tristecer, que os castigos n\xe3o podem alegrar, e que \xe9")
A.f2b=new B.f(219.1,"o \xfanico na natureza a agir de maneira constante?")
A.eM4=new B.f(222.43,"A grandeza do pecado ou da ofensa para com Deus depende da maldade do cora\xe7\xe3o, e para que os homens pudessem sondar esse abismo, serlisia preciso")
A.eKZ=new B.f(232.79,"socorro da revela\xe7\xe3o.")
A.f4y=new B.f(234.85,"Como poderiam eles determinar as penas dos diferentes crimes sobre princ\xedpios cuja base lisa \xe9 desconhecida?")
A.f2N=new B.f(242.45,"Seria riscado punir quando Deus perdoa e perdoar quando Deus punhe.")
A.f62=new B.f(247.48,"Se os homens ofendem a Deus complicado, muitas vezes o ofendem mais ainda encarregando-se do cuidado de ving\xe1-lo.")
A.caO=w([A.ePf,A.eNz,A.eUE,A.eNh,A.eSE,A.eAk,A.eTV,A.f8t,A.eUY,A.eNU,A.f2J,A.f55,A.eNl,A.eJe,A.eDy,A.eEM,A.f86,A.f0o,A.eUO,A.f94,A.eFr,A.eE9,A.fbi,A.eWq,A.f3K,A.eQ4,A.eEH,A.f2b,A.eM4,A.eKZ,A.f4y,A.f2N,A.f62],x.v)
A.eZd=new B.f(0,"A crimes que tendem diretamente a destrui\xe7\xe3o da sociedade, ou dos que representam.")
A.f8U=new B.f(5.38,"Outros atingem o cidad\xe3o em sua vida, nos seus bens ou em sua honra.")
A.f9Y=new B.f(10.38,"Outros, finalmente, s\xe3o atos contr\xe1rios ao que a lei preescreve ou proib, tendo em vista ao bem p\xfablico.")
A.eZq=new B.f(17.22,"Todo o ato n\xe3o compreendido numa dessas classes n\xe3o pode ser considerado como crime, nem punido como tal, se n\xe3o pelos que descobrem isso o seu")
A.eR9=new B.f(26.34,"interesse particular.")
A.f6d=new B.f(27.72,"Por n\xe3o se ter sabido guardar esses limites, \xe9 que se vem todas as na\xe7\xf5es uma oposi\xe7\xe3o entre as leis e amoral, e muitas vezes uma")
A.eTY=new B.f(36.8,"oposi\xe7\xe3o entre aquelas mesmas.")
A.eSa=new B.f(39.12,"O homem de bem est\xe1 exposto \xe0s penas mais severas.")
A.eS_=new B.f(42.76,"As palavras v\xedcio e virtude n\xe3o passam de sons vagos.")
A.f_0=new B.f(46.78,"A exist\xeancia do cidad\xe3o envolve-se de incerteza, e os corpos pol\xedticos caem numa letargia funesta, que os conduz insensivelmente \xe0 ru\xedna.")
A.eLW=new B.f(56.59,"Cada cidad\xe3o pode fazer tudo que n\xe3o \xe9 contr\xe1rio \xe0s leis, sem temer outros inconvenientes, al\xe9m dos que podem resultar de sua a\xe7\xe3o em si mesma.")
A.eKL=new B.f(65.87,"Esse dogma pol\xedtico deveria ser gravado no Esp\xedrito dos Povos, proclamado pelos magistrados supremos e protegido pelas leis.")
A.eTS=new B.f(74.99,"Sem esse dogma sagrado.")
A.eXo=new B.f(76.95,"Toda a sociedade leg\xedtima n\xe3o pode subsistir por muito tempo, porque ele \xe9 a justa recompensa do sacrif\xedcio que os homens fizeram de sua independ\xeancia e")
A.eUv=new B.f(86.59,"de sua liberdade.")
A.eSk=new B.f(88.01,"\xc9 essa opini\xe3o que torna as almas fortes e generosas, que eleva o esp\xedrito, que inspira os homens uma virtude superior ao medo, e os faz")
A.f2e=new B.f(97.57,"desprezar essa miser\xe1vel maliabilidade que tudo aprova e que \xe9 a \xfanica virtude dos homens bastante fracos para supor...")
A.f5X=new B.f(106.12,"Temente uma exist\xeancia prec\xe1ria incerta.")
A.eDG=new B.f(109.54,"Percorram-se com vis\xe3o filos\xf3fica, as leis e a hist\xf3ria das na\xe7\xf5es, e se ver\xe3o quase sempre os nomes de vista e virtude, de bom e")
A.ePa=new B.f(118.78,"mal-cidad\xe3o, mudarem de valor segundo tempo e as circunst\xe2ncias.")
A.eFt=new B.f(123.66,"N\xe3o s\xe3o por\xe9m as reformas operadas no estado ou nos neg\xf3cios p\xfablicos que causar\xe3o essa revolu\xe7\xe3o das ideias.")
A.f_8=new B.f(131,"Esta ser\xe1 a consequ\xeancia dos erros e dos interesses passageiros dos diferentes legisladores.")
A.f6E=new B.f(137.67,"Muitas vezes se ver\xe3o as paix\xf5es de um s\xe9culo, servir de base a moral dos s\xe9culos seguintes e formar toda a pol\xedtica dos que presiden as")
A.f68=new B.f(146.59,"leis.")
A.f3s=new B.f(147.37,"Mas as paix\xf5es fortes, filhas do fanatismo e do entusiasmo obrigam a pouco e pouco a for\xe7a de excessos o legislador \xe0 prud\xeancia e podem tornar")
A.eHl=new B.f(159.19,"-se um instrumento \xfatil nas m\xe3os da ast\xfacia ou do poder, quando o tempo estiver infraquecido.")
A.eME=new B.f(166.23,"Foi do infraquecimento das paix\xf5es fortes que nasceram entre os homens as no\xe7\xf5es obscuras de honra e virtude.")
A.eJM=new B.f(174.03,"E essa obscuridade subsistir\xe1 sempre, porque as ideias mudam com o tempo, que deixa sobreviver os nomes as coisas, que variam segundo os lugares e os")
A.fbh=new B.f(185.15,"climas.")
A.eCG=new B.f(186.11,"\xc9 que a moral est\xe1 submetida como os imperios, a limite geogr\xe1ficos.")
A.cKx=w([A.eZd,A.f8U,A.f9Y,A.eZq,A.eR9,A.f6d,A.eTY,A.eSa,A.eS_,A.f_0,A.eLW,A.eKL,A.eTS,A.eXo,A.eUv,A.eSk,A.f2e,A.f5X,A.eDG,A.ePa,A.eFt,A.f_8,A.f6E,A.f68,A.f3s,A.eHl,A.eME,A.eJM,A.fbh,A.eCG],x.v)
A.faH=new B.f(0,"Os crimes de Lesama Gestade foram postos na classe dos grandes crimes, porque s\xe3o funestos \xe0 sociedade.")
A.eGW=new B.f(7.42,"Mas a tirania e a ignor\xe2ncia que confundem as palavras e as ideias mais claras deram esse nome a uma multid\xe3o de delitos de natureza interamente")
A.eEF=new B.f(16.74,"diversa.")
A.eMC=new B.f(18.12,"Aplicaram-se as penas mais graves, a faltas leves, e, nessa ocasi\xe3o, como em mil outras, o homem \xe9 muitas vezes v\xedtima de uma palavra.")
A.f6o=new B.f(27.84,"Toda esp\xe9cie de delito \xe9 nociva a sociedade, mas nem todos os delitos tendem imediatamente a destruir.")
A.f5d=new B.f(35.18,"\xc9 preciso julgar as a\xe7\xf5es morais por seus efeitos positivos e ter em conta o tempo e o lugar.")
A.eEt=new B.f(41.72,"S\xf3 a arte das interpreta\xe7\xf5es odiosas, que \xe9 ordinariamente a ci\xeancia dos escravos, pode confundir coisas que a verdade eterna separou por limites imut\xe1veis.")
A.cPc=w([A.faH,A.eGW,A.eEF,A.eMC,A.f6o,A.f5d,A.eEt],x.v)
A.f8v=new B.f(0,"particulares e principalmente das viol\xeancias.")
A.eDN=new B.f(3.54,"Depois do crime que atinge a sociedade, venhas a crises de quais amigos da crise que impedem voc\xea de concri viver nesse mundo.")
A.eJS=new B.f(11.8,"Um dos piores problemas da crise \xe9 a crise financeira para a nossa.")
A.eBk=new B.f(16.06,"As v\xedtimas da crise n\xe3o t\xeam a mesma, mas vivem todos os dias.")
A.f4m=new B.f(20.7,"O interessante \xe9 que uma partida pode mudar o pensar do pared\xe3o com primeiras empresas no jogo e um segundo lugar pode mudar uma s arma,")
A.eLA=new B.f(29.34,"mas o mundo dos homens precisamente decidiu isso, um \xe9 s\xf3 pol\xedtico decidido por vender, outro contra para o lega-se, permanecer no campo.")
A.eGQ=new B.f(39.64,"com um vis\xe3o de mulher e o lugar do mulher n\xe3o \xe9 pol\xedtico \xe9 definido por vigor.")
A.eLK=new B.f(45.92,"A\xed sim, existiria uma proposta para um vis\xe3o adaptada por pol\xedticos que n\xe3o concordam com voc\xea.")
A.f1P=new B.f(53.24,"A decis\xe3o do zero guardias pariam resolver tudo.")
A.eI7=new B.f(57.06,"A decis\xe3o do mulher.")
A.eGs=new B.f(58.94,"A decis\xe3o de todo mundo sabe.")
A.f4G=new B.f(61.34,"A decis\xe3o de diminuir mar cadeira.")
A.f5i=new B.f(63.98,"A decis\xe3o de compromisso escolhiosos.")
A.f8L=new B.f(67,"A decis\xe3o que n\xe3o existe futuro, a decis\xe3o de miligandes, preso e n\xe3o-vidadas.")
A.f_T=new B.f(74.36,"Mas a\xed n\xe3o \xe9 por hist\xf3ria passada.")
A.f8N=new B.f(77.28,"Como essa seguran\xe7a ou fim de todas as sociedades humanas, n\xe3o se pode deixar de punir com as penas mais graves aquele que atinge.")
A.eSc=new B.f(86,"Entre esses crimes, um s\xe3o atentados contra a vida, outros contra a honra e outros contra os bens.")
A.eF_=new B.f(92.94,"Falaremos antes dos primeiros que devem ser punidos com penas corporais.")
A.eRi=new B.f(97.7,"Os atentados contra a vida e a liberdade dos cidad\xe3os est\xe3o no n\xfamero dos grandes crimes.")
A.eB5=new B.f(103.92,"Compreendem-se, nessa classe, n\xe3o somente os assassinhos e os assaltos cometidos por homens do povo, mas igualmente as viol\xeancias da mesma natureza exercidas pelos grandes")
A.ePh=new B.f(115.88,"e pelos magistrados.")
A.eIH=new B.f(117.68,"crime tanto mais graves quanto as a\xe7\xf5es dos homens elevados.")
A.eMq=new B.f(122.18,"Agem sobre a multid\xe3o com muito mais influ\xeancia e os seus excessos, destr\xf3i no Esp\xedrito dos cidad\xe3os as ideias de justi\xe7a e de dever, para substituir")
A.f8V=new B.f(132.42,"as do direito do mais forte, direito igualmente perigoso para quem dele abusa e para quem sofre.")
A.f_W=new B.f(139.4,"Se os grandes e os ricos podem escapar a pre\xe7o de dinheiro, as penas que merecem os atentados contra a seguran\xe7a do fraco e do pobre,")
A.eL8=new B.f(147.89,"as riquezas que sob a prote\xe7\xe3o das leis s\xe3o a recompensa da ind\xfastria, tornar-se um alimento da tirania e das inequidades.")
A.eMc=new B.f(156.79,"N\xe3o mais existe liberdade.")
A.eYr=new B.f(158.91,"Todas as vezes que as leis permitem que, em certas circunst\xe2ncias, um cidad\xe3o deixe de ser um homem para tornar-se uma coisa que se possa")
A.f8u=new B.f(167.51,"por apreme-o, v\xea-se ent\xe3o a ast\xfacia dos homens poderosos, ocupada completamente com o aumento de sua for\xe7a e dos seus privil\xe9gios, aproveitando todas as")
A.eMf=new B.f(179.13,"combina\xe7\xf5es que a leile estoura favor\xe1veis.")
A.f_Q=new B.f(182.24,"Eizu m\xe1gico segredo que transformou a massa dos cidad\xe3os em bestas de carga foi assim que os grandes acorrentaram escravos.")
A.eNr=new B.f(190.72,"\xc9 por isso que certos governos que t\xeam todas as apar\xeancias de liberdade, g\xeamem sobre uma tirania oculta.")
A.eQS=new B.f(197.96,"\xc9 pelos privil\xe9gios dos grandes que os usos tir\xe2nicos se fortificam insensivelmente.")
A.eIi=new B.f(203.64,"Depois de se terem introduzido na Constitui\xe7\xe3o, por vias que o legislador negligenciou fechar.")
A.eKE=new B.f(209.72,"Os homens sabem ao pord\xedques bastante fortes a tirania declarada, mas muitas vezes n\xe3o venham em certo impercept\xedvel que mine a sua obra e que abre")
A.eJN=new B.f(220.38,"por fim a torrente devastadora, uma estrada tanto mais segura quanto mais oculta.")
A.eVv=new B.f(226.7,"Quais ser\xe3o p\xf3s as penas reservadas aos crimes dos nobres, cujos privil\xe9gios ocupam t\xe3o grande lugar na legisla\xe7\xe3o da maior parte dos povos?")
A.eUe=new B.f(236.51,"N\xe3o examinarei se essa distin\xe7\xe3o hereditaria entre plebeus e nobres \xe9 \xfatil ao governo ou necess\xe1rias monarquias, nem se \xe9 verdade que a nobreza \xe9 um")
A.eHQ=new B.f(246.61,"poder intermedi\xe1rio.")
A.ePr=new B.f(248.17,"pr\xf3prio para conter em justos limites o povo e o soberano.")
A.eYM=new B.f(252.45,"Nem se essa ordem isolada, da sociedade, n\xe3o tem o inconveniente de reunir num c\xedrculo estreito.")
A.eUR=new B.f(258.79,"Todas as vantagens da ind\xfastria, todas as esperan\xe7as e toda felicidade, como essas ilhotas encantadoras e f\xe9rteis que se encontram no meio dos desertos terr\xedveis da")
A.eNL=new B.f(269.33,"Arabia.")
A.f9_=new B.f(270.28,"Quando fosse verdade que a desigualdade \xe9 inevit\xe1vel e mesmo \xfatil na sociedade, \xe9 certo que s\xf3 deveria existir entre os indiv\xedduos e a invirtude das")
A.f3t=new B.f(280.08,"dignidades e do m\xe9rito, mas n\xe3o entre as ordens do Estado, que as distin\xe7\xf5es n\xe3o devem permanecer.")
A.eY3=new B.f(286.94,"N\xe3o s\xf3 lugar, mas circularem todas as partes do corpo pol\xedtico, que as desigualdade sociais devem nacer e desaparecer a cada instante, mas n\xe3o perpetuasse nas")
A.eNn=new B.f(297.72,"fam\xedlias.")
A.ePx=new B.f(298.73,"Seja qual for a conclus\xe3o de todas essas quest\xf5es, limitar\xea a dizer que as penas das pessoas de mais alta limagem devem ser as mesmas que")
A.f3v=new B.f(308.23,"as do \xfaltimo do cidad\xe3o.")
A.eLy=new B.f(310.05,"A igualdade civil \xe9 anterior a todas as distin\xe7\xf5es de honras e de riquezas.")
A.eHq=new B.f(316.17,"Se todos os cidad\xe3os n\xe3o dependerem igualmente das mesmas leis, as distin\xe7\xf5es deixar\xe3o de ser leg\xedtimas.")
A.eDC=new B.f(323.34,"Deve supor-se que os homens renunciando a liberdade desp\xf3tica que receberam da natureza para se reunir em sociedade disseram entre si.")
A.f5U=new B.f(333.18,"Aquele que for mais industrioso obter\xe1 as maiores honras, a gl\xf3ria do seu nome passar\xe1 aos seus descendentes.")
A.eHG=new B.f(341.22,"Mas, n\xe3o obstante as honras e as riquezas n\xe3o receber\xe1 menos do que o \xfaltimo do cidad\xe3o, a viola\xe7\xe3o das leis que o elevaram acima dos")
A.eJG=new B.f(350.5,"outros.")
A.eSx=new B.f(351.24,"\xc9 verdade que n\xe3o h\xe1 asembleias geral do G\xeanero Mano em que se tenha provado semelhante decreto.")
A.eNG=new B.f(357.8,"Este se funda, por\xe9m, na natureza imut\xe1vel dos sentimentos do homem.")
A.f1V=new B.f(362.76,"A igualdade perante as leis n\xe3o destr\xf3i as vantagens que os pr\xedncipes julgam retirar da nobreza.")
A.eVN=new B.f(369.42,"Apenas impede os inconvenientes das distin\xe7\xf5es e torna as leis respeit\xe1veis, tirando toda esperan\xe7a de impunidade.")
A.eIu=new B.f(378.36,"Dici\xe1, talvez, que a mesma pena aplicada contra o nobre, contra o plebeu, torna-se completamente diversa e mais grave para o primeiro, por causa da")
A.eOt=new B.f(388.74,"educa\xe7\xe3o que recebeu e da inf\xe2mmia que se espalha sobre uma fam\xedlia ilustre.")
A.fax=new B.f(393.88,"Responderei no entanto que o castigo se mede pelo dano causado \xe0 sociedade e n\xe3o pela sensibilidade do culpado.")
A.eOU=new B.f(401.62,"Ora, o exemplo do crime \xe9 tanto mais funesto, quanto \xe9 dado por um cidad\xe3o de condi\xe7\xe3o mais elevada.")
A.f96=new B.f(408.97,"Acrescentarei que a igualdade da pena s\xf3 pode ser exterior e n\xe3o pode ser proporcionada ao grau de sensibilidade, que \xe9 diferente em cada indiv\xedduo.")
A.eHL=new B.f(418.78,"Quanto a inf\xe2mea que cobre uma fam\xedlia inocente, o soberano pode facilmente apag\xe1-la com demonstra\xe7\xf5es p\xfablicas de benevol\xeancia.")
A.eDj=new B.f(427.64,"Sabe-se que tais demonstra\xe7\xf5es de favor t\xeam foros de raz\xe3o no povo credulo e admirador?")
A.cCD=w([A.f8v,A.eDN,A.eJS,A.eBk,A.f4m,A.eLA,A.eGQ,A.eLK,A.f1P,A.eI7,A.eGs,A.f4G,A.f5i,A.f8L,A.f_T,A.f8N,A.eSc,A.eF_,A.eRi,A.eB5,A.ePh,A.eIH,A.eMq,A.f8V,A.f_W,A.eL8,A.eMc,A.eYr,A.f8u,A.eMf,A.f_Q,A.eNr,A.eQS,A.eIi,A.eKE,A.eJN,A.eVv,A.eUe,A.eHQ,A.ePr,A.eYM,A.eUR,A.eNL,A.f9_,A.f3t,A.eY3,A.eNn,A.ePx,A.f3v,A.eLy,A.eHq,A.eDC,A.f5U,A.eHG,A.eJG,A.eSx,A.eNG,A.f1V,A.eVN,A.eIu,A.eOt,A.fax,A.eOU,A.f96,A.eHL,A.eDj],x.v)
A.eB_=new B.f(0.08,"As inj\xfarias pessoais contrarem a honra, isto \xe9, a essa justa por\xe7\xe3o de estima que todo homem tem o direito de esperar dos seus considerados devem")
A.eVE=new B.f(9.34,"ser punidas pela inf\xe2mia.")
A.f2p=new B.f(11.34,"H\xe1 uma contradi\xe7\xe3o notora entre as leis, ocupada sobretudo com a prote\xe7\xe3o da fortuna e da vida de cada cidad\xe3o, e as leis do que se")
A.f24=new B.f(19.14,"chama a honra, que preferem a opini\xe3o a tudo.")
A.fb4=new B.f(22.46,"A palavra honra \xe9 uma daquela sobre as quais se fizeram os mais brilhantes racioc\xednios, sem ligar-se a nenhuma ideia fixa e precisa.")
A.eDa=new B.f(31.72,"A tal \xe9 a triste condi\xe7\xe3o do Esp\xedrito humano, que conhece melhor as revolu\xe7\xf5es dos corpos celestes, do que as verdades que o tocam de perto,")
A.eXX=new B.f(40,"e que importam em sua felicidade.")
A.eXI=new B.f(42.26,"As no\xe7\xf5es morais que mais o inter\xe9s s\xe3o li\xe7\xe3o incertas, s\xf3 as entrev\xea cercadas de trevas e flutuando ao sabor do turbilh\xe3o das paix\xf5es.")
A.f1x=new B.f(51.66,"Esse fen\xf4meno deixar\xe1 de causar espanto quando se considerar que semelhantes aos objetos que se confundem aos nossos olhos, porque est\xe3o pr\xf3ximos demais, as ideias morais")
A.f2Z=new B.f(63.24,"perdem a clareza por estar endemasiada ao nosso alcance.")
A.eTh=new B.f(67.68,"Apesar de sua simplicidade, discernimos com dificuldade os diversos princ\xedpios de moral e julgamos muitas vezes sem conhec\xea-los os sentimentos do cora\xe7\xe3o humano.")
A.f9N=new B.f(79.4,"Quem observar com alguma tens\xe3o \xe0 natureza e os homens n\xe3o se admirar\xe1 de todas essas coisas, pensar\xe1 aqui para ser feliz e tranquilo, o homem")
A.f66=new B.f(89.5,"talvez n\xe3o tenha necessidade de tantas leis, nem de t\xe3o grande aparato moral.")
A.f_b=new B.f(94.56,"A ideia da honra \xe9 uma ideia complexa, formada n\xe3o somente de v\xe1rias ideias simples, mas tamb\xe9m de v\xe1rias ideias complexas por si mesma.")
A.eNC=new B.f(104.78,"Segundo os diferentes aspectos sobre os quais a ideia da honra se apresenta o esp\xedrito, algumas vezes ela encerra e outras exclu\xedcitos elementos que acompanhem.")
A.eJj=new B.f(115.14,"S\xf3 conservando nessas diferentes situa\xe7\xf5es, um pequeno n\xfamero de elementos comuns, como o varie?")
A.eTQ=new B.f(121.84,"Al jabricas admitindo um divisor comum.")
A.eJR=new B.f(124.62,"Para achar esse divisor comum das diferentes ideias que os homens fazem da honra, lancemos um r\xe1pido olhar sobre a forma\xe7\xe3o das sociedades.")
A.eJq=new B.f(133.92,"As primeiras leis e os primeiros magistrados originaram-se da necessidade de impedir os abusos, que teria ocasionado o despotismo natural de todo o homem mais")
A.eDk=new B.f(143.88,"robusto do que o vizinho.")
A.eBN=new B.f(145.66,"Foi esse objeto do estabelecimento das sociedades, e essa base real ou aparente de todas as leis, mesmas que encerram em sipe de destrui\xe7\xe3o.")
A.eW3=new B.f(155.81,"Mas a aproxima\xe7\xe3o dos homens e os progresso dos seus conhecimentos fizeram na serem seguida uma infinidade de necessidades e liga\xe7\xf5es rec\xedprocas entre os membros da")
A.eEm=new B.f(166.49,"sociedade.")
A.f7b=new B.f(167.69,"Nem todas essas necessidades tinham sido previstas pela lei, e os meios atuais de cada cidad\xe3o n\xe3o lhe bastavam para satisfaz\xea-las.")
A.eN4=new B.f(176.63,"Come\xe7ou ent\xe3o a estabelecer se o poder da opini\xe3o, por meio da qual podem obter-se certas vantagens que as leis n\xe3o podiam proporcionar, e evitar")
A.f5W=new B.f(186.49,"malis de que elas n\xe3o podiam preservar.")
A.f3Y=new B.f(189.4,"\xc9 o pinh\xe3o que constituem, muitas vezes, o suplicio do s\xe1bio e do med\xedocre.")
A.eNo=new B.f(194.94,"\xc9 ela que concede as apar\xeancias da virtude, o respeito que recusa a pr\xf3pria virtude.")
A.eSO=new B.f(201.18,"\xc9 o pinh\xe3o que, de um viu selerado, faz um mision\xe1rio ardente, quando esconde seu interesse nessa hipocrisia.")
A.eJs=new B.f(207.45,"Sobe o reinado da opini\xe3o, a estima dos outros homens n\xe3o \xe9 somente \xfatil, mas indispens\xe1vel a quem permanecer ao n\xedvel dos seus considerad\xe3os.")
A.eJZ=new B.f(216.59,"O ambicioso procura os sufrajos da opini\xe3o que lhe serve os projetos.")
A.eUr=new B.f(221.01,"O homem v\xe3o mendiga os como um questioninho do pr\xf3prio m\xe9rito.")
A.eLF=new B.f(224.7,"O homem de honra ex\xedgios porque n\xe3o pode dispens\xe1-los.")
A.f7a=new B.f(228.82,"Essa honra que muita gente prefere a pr\xf3pria exist\xeancia s\xf3 foi conhecida depois que os homens se reuniram em sociedade, n\xe3o pode ser posta no dep\xf3sito")
A.eQF=new B.f(238.12,"comum.")
A.eEE=new B.f(239.06,"O sentimento que nos liga a honra n\xe3o \xe9 outra coisa se n\xe3o uma volta moment\xe2nea ao estado de natureza.")
A.eBZ=new B.f(245.84,"Um movimento que nos subtrai por um instante a l\xe9sculja prote\xe7\xe3o \xe9 insuficiente em certas ocasi\xf5es.")
A.eRA=new B.f(252.43,"Segue-se da\xed que, na extrema liberdade pol\xedtica, como na extrema depend\xeancia, as ideias de honra desaparecem ou se confundem com outras ideias.")
A.f0E=new B.f(262.75,"No estado de liberdade ilimitada, as leis protegem t\xe3o fortemente que n\xe3o se tem necessidade de buscar os sufragos da opini\xe3o p\xfablica.")
A.ePd=new B.f(271.79,"No estado de escravid\xe3o absoluta, o despotismo que anula a exist\xeancia civil s\xf3 deixa a cada indiv\xedduo uma personalidade prec\xe1ria e moment\xe2nea.")
A.f5g=new B.f(282.24,"A honra s\xf3 \xe9, pois, um princ\xedpio fundamental nas monarquias temperadas, onde o despotismo do Senhor \xe9 limitado pelas leis.")
A.eR7=new B.f(291.38,"A honra produz quase numa monarquia o efeito que produz a revolta nos estados desp\xf3ticos.")
A.eID=new B.f(297.98,"O s\xfadito entra por um momento no estado de natureza e o soberano tem a recorda\xe7\xe3o da antiga igualdade.")
A.csR=w([A.eB_,A.eVE,A.f2p,A.f24,A.fb4,A.eDa,A.eXX,A.eXI,A.f1x,A.f2Z,A.eTh,A.f9N,A.f66,A.f_b,A.eNC,A.eJj,A.eTQ,A.eJR,A.eJq,A.eDk,A.eBN,A.eW3,A.eEm,A.f7b,A.eN4,A.f5W,A.f3Y,A.eNo,A.eSO,A.eJs,A.eJZ,A.eUr,A.eLF,A.f7a,A.eQF,A.eEE,A.eBZ,A.eRA,A.f0E,A.ePd,A.f5g,A.eR7,A.eID],x.v)
A.ePg=new B.f(0,"A honra, que n\xe3o \xe9 se n\xe3o a necessidade do sufragem os p\xfablicos, deu nascimento aos combates singulares que s\xf3 puderam estabelecer-se na desordem das")
A.eJx=new B.f(9.6,"m\xe1s leis.")
A.f8S=new B.f(10.84,"Se os duelos n\xe3o estiveram em uso na antig\xfcidade, como algumas pessoas o creem, \xe9 que os antigos n\xe3o se reuniam armados com um ar de")
A.eLO=new B.f(18.68,"desconfian\xe7a, nos templos, no teatro e entre os amigos.")
A.f46=new B.f(22.68,"Talvez tamb\xe9m, sendo duelo um espet\xe1culo muito comum que vise escravos davam ao povo, os homens livros eles tivessem receio de que os combates singulares n\xe3o")
A.f_L=new B.f(32.48,"bastassem para que eles fossem considerados homens honrados.")
A.eSK=new B.f(36.18,"Seja como for, em v\xe3o que se experimentou entre os modernos impedir os duelos com pena de morte.")
A.f6i=new B.f(42.36,"Essas leis severas n\xe3o puderam destruir um costume fundado numa esp\xe9cie de honra, mas cara aos homens do que a pr\xf3pria vida.")
A.faS=new B.f(50.12,"O cidad\xe3o que recusa um duelo, v\xea-se presa do desprezo dos seus considera-d\xe3os, \xe9 for\xe7ando a levar uma vida solit\xe1ria, a renunciar aos encantos")
A.f20=new B.f(60.42,"da sociedade, o a expor-se constantemente aos insultos e a vergonha, cujos repetidos golpes o afetam de maneira mais cruel do que a ideia do")
A.eMx=new B.f(70.5,"supl\xedcio.")
A.f0f=new B.f(71.68,"Por que motivos ser\xe3o os duelos menos frequentes entre os homens do povo, do que entre os grandes?")
A.eVU=new B.f(78.14,"\xc9 somente porque o povo n\xe3o traz espada, \xe9 porque tem menos necessidade de sufrage os p\xfablicos do que os homens de condi\xe7\xe3o mais elevada, que")
A.f25=new B.f(87.66,"se observam entre si com mais desconfian\xe7a em veja.")
A.eJE=new B.f(91.62,"N\xe3o \xe9 in\xfatil repetir aqui o que j\xe1 se disse certa vez, que o melhor meio de impedir o doelo \xe9 punir o agressor.")
A.eXB=new B.f(99.93,"Isto \xe9, aquele que deu lugar a querela, a declarar inocente aquele que, sem procurar tirar a espada, se viu constrangido a defender a pronta.")
A.f9U=new B.f(110.85,"Isto \xe9, a opini\xe3o que as leis n\xe3o protegem suficientemente e mostraram seus considerados que pode respeitar as leis, mas que n\xe3o termos homens.")
A.caa=w([A.ePg,A.eJx,A.f8S,A.eLO,A.f46,A.f_L,A.eSK,A.f6i,A.faS,A.f20,A.eMx,A.f0f,A.eVU,A.f25,A.eJE,A.eXB,A.f9U],x.v)
A.eUp=new B.f(0,"Um roubo cometido sem viol\xeancia s\xf3 deveria ser punido com uma pena pecuni\xe1ria.")
A.fbd=new B.f(5.34,"\xc9 justo que quem roubo bem de outra em seja dispojado do seu.")
A.eRT=new B.f(9.9,"Mas se o roubo \xe9 ordinariamente o crime da miseria e do desespero, se esse delito s\xf3 \xe9 cometido por essa classe de homens infortunados, a")
A.eSq=new B.f(18.76,"quem o direito de propriedade, direito terr\xedvel e talvez desnecess\xe1rio, s\xf3 deixou a exist\xeancia como \xfanico bem, as espenas pecuny\xe1rias contribuir\xe3o simplesmente para multiplicar os roubos,")
A.eQX=new B.f(31.08,"aumentando o n\xfamero dos indigentes, arrancando o p\xe3o a uma fa\xe7ada.")
A.eGd=new B.f(34.7,"milinocentes para dar-lo a um rico talvez criminoso.")
A.f_5=new B.f(38.72,"A pena mais natural do roubo ser\xe1, pois, essa esp\xe9cie de escravid\xe3o, que \xe9 a \xfanica que se pode chamar justa.")
A.eWy=new B.f(46.12,"Isto \xe9, a escravid\xe3o tempor\xe1ria, que torna a sociedade senhora absoluta da pessoa e do trabalho do culpado, para fazer o espiar por essa depend\xeancia o")
A.eB7=new B.f(56,"dano que causou e a viola\xe7\xe3o do pacto social.")
A.f9P=new B.f(59.38,"Se por\xe9m o roubo \xe9 acompanhado de viol\xeancia, \xe9 justo a juntar a servida.")
A.f90=new B.f(63.92,"as penas corporais.")
A.f6k=new B.f(65.76,"Outros escritores mostraram, antes de mim, os inconvenientes graves que resultam do uso de aplicar as mesmas penas contra os roubos cometidos com viol\xeancia e contra")
A.eHc=new B.f(76.08,"aqueles em que o ladr\xe3o s\xf3 empregou a ast\xfacia.")
A.eTr=new B.f(79.18,"Fez-se ver quanto \xe9 absurdo por na mesma balan\xe7a uma certa soma de dinheiro e a vida de um homem.")
A.eZ8=new B.f(85.47,"O roubo com viol\xeancia e o roubo de ast\xfacia s\xe3o delitos absolutamente diferentes e a sampa pol\xedtica deve admitir, ainda mais do que as matem\xe1ticas, o")
A.eLr=new B.f(96.53,"axioma certo de que entre dois objetos heterog\xeanios h\xe1 uma dist\xe2ncia infinita.")
A.eOp=new B.f(102.81,"Essas coisas foram ditas, mas \xe9 sempre \xfatil repetir verdades que jamais se puseram em pr\xe1tica.")
A.eOv=new B.f(109.66,"Os corpos pol\xedticos conservam por muito tempo o movimento recebido.")
A.f10=new B.f(114.34,"\xc9 por\xe9m moroso e dif\xedcil imprimir-lhes um novo movimento.")
A.cHd=w([A.eUp,A.fbd,A.eRT,A.eSq,A.eQX,A.eGd,A.f_5,A.eWy,A.eB7,A.f9P,A.f90,A.f6k,A.eHc,A.eTr,A.eZ8,A.eLr,A.eOp,A.eOv,A.f10],x.v)
A.f0H=new B.f(0,"O contrabando \xe9 um verdadeiro delito, que ofende o soberano e a na\xe7\xe3o, mas cuja pena n\xe3o deveria ser infamante, porque a opini\xe3o p\xfablica n\xe3o impresta")
A.eLu=new B.f(9.34,"nenhuma inf\xe2mea a essa esp\xe9cie de delito.")
A.f2l=new B.f(11.98,"Por que, pois, o contrabando, que \xe9 um roubo feito ao pr\xedncipe e, por conseguinte a na\xe7\xe3o, n\xe3o a carreta em f\xe2meas sobre aquele que o")
A.eYT=new B.f(20.14,"exerce?")
A.ePo=new B.f(21.08,"\xc9 que os delitos que os homens n\xe3o consideram nos civos aos seus interesses n\xe3o afetam bastante para excitar a indigna\xe7\xe3o p\xfablica.")
A.eR1=new B.f(29.21,"tal \xe9 o contrabando.")
A.eBe=new B.f(30.79,"Os homens sobre os quais as consequ\xeancias remotas de um lato s\xf3 produzem press\xf5es fracas, n\xe3o venho dano que o contrabando pode causar-los.")
A.eFH=new B.f(39.81,"Chegam mesmo, \xe0s vezes, a retirar dele vantagens moment\xe2neas.")
A.f4z=new B.f(44.73,"N\xe3o venham se n\xe3o mal causando ao pr\xedncipe, e para recusarem estima o culpado, s\xf3 tenho uma raz\xe3o premente controlar\xe3o, o fals\xe1rio e alguns outros criminosos")
A.eZ_=new B.f(55.93,"que podem prejudic\xe1-los pessoalmente.")
A.eG6=new B.f(58.4,"Essa maneira de sentir \xe9 consequ\xeancia do princ\xedpio incontest\xe1vel de que todo ser sens\xedvel s\xf3 se interessa pelos males que conhece.")
A.eZI=new B.f(68.06,"O contrabando \xe9 um delito gerado pelas pr\xf3prias leis, porque quanto mais se aumentam os direitos, tanto maior \xe9 a vantagem do contrabando.")
A.eWe=new B.f(77.21,"A tenta\xe7\xe3o de exercelo \xe9 tamb\xe9m t\xe3o forte quanto mais f\xe1cil \xe9 cometer essa esp\xe9cie de delito.")
A.eLz=new B.f(83.69,"Sobre tudo se os objetos proibidos s\xe3o de pequeno volume, e se s\xe3o interditos numa t\xe3o grande circunfer\xeancia de territ\xf3rio que a extens\xe3o deste torne dif\xedcil")
A.eGc=new B.f(94.11,"guard\xe1-lo.")
A.eJL=new B.f(95.34,"O confisco das mercadias proibidas e mesmo de tudo o que se acha aprendido com objetos de contrabando \xe9 uma pena just\xedssima.")
A.eS4=new B.f(104.22,"Para torn\xe1-lo mais eficaz, seria preciso que os direitos fossem pouco consider\xe1veis, pois os homens s\xf3 se arriscam na propor\xe7\xe3o do lucro que o \xeaxito")
A.eST=new B.f(113.66,"possa proporcionar-los.")
A.f1f=new B.f(115.36,"Ser\xe1, por\xe9m, o caso de deixar imp\xfanico o pado que n\xe3o tem nada que perder.")
A.eI_=new B.f(120.58,"N\xe3o.")
A.f8p=new B.f(121.24,"Os impostos s\xe3o parte t\xe3o essencial e t\xe3o dif\xedcil numa boa legisla\xe7\xe3o e est\xe3o de cal modo comprometidos em certas esp\xe9cies de contrabando que tal delito")
A.eE5=new B.f(131.92,"merece uma pena consider\xe1vel, com uma pris\xe3o e mesma servid\xe3o, mais uma pris\xe3o e uma servid\xe3o an\xe1logas, a natureza do delito.")
A.eIU=new B.f(141.66,"Por exemplo, a pris\xe3o de um contrabandista de fumo n\xe3o deve ser a do assassino ou a do ladr\xe3o.")
A.eEJ=new B.f(148.32,"E sem d\xfavida, o castigo mais conveniente ao g\xeanero do delito seria aplicar a utilidade do fisco, a servid\xe3o e o trabalho daquele que pretendeu fraudar")
A.eG3=new B.f(159.02,"-lhe os direitos.")
A.cVb=w([A.f0H,A.eLu,A.f2l,A.eYT,A.ePo,A.eR1,A.eBe,A.eFH,A.f4z,A.eZ_,A.eG6,A.eZI,A.eWe,A.eLz,A.eGc,A.eJL,A.eS4,A.eST,A.f1f,A.eI_,A.f8p,A.eE5,A.eIU,A.eEJ,A.eG3],x.v)
A.eAB=new B.f(0,"O legislador que percebe o pre\xe7o da boa f\xe9 nos contratos e que quer proteger a seguran\xe7a do com\xe9rcio deve dar recursos aos credores sobre a")
A.eEc=new B.f(9.66,"pessoa mesma dos seus devedores quando estes abrem fal\xeancia.")
A.ePe=new B.f(13.88,"Em porta por\xe9m n\xe3o confundir o falido fraude o lento com o que \xe9 de boa f\xe9.")
A.ePN=new B.f(19.28,"O primeiro deveria ser punido como s\xe3o os moedeiros falsos, porque n\xe3o \xe9 maior o crime de falsificar o metal a moedado, que constituia garantia dos")
A.ePl=new B.f(29.4,"homens entre si, do que falsificar essas obriga\xe7\xf5es mesmas.")
A.eBV=new B.f(33.68,"Mas o falido de Boa F\xe9, o infeliz que pode provar evidentemente aos seus ju\xedzes, que a infidelidade de Outrem, as perdas dos seus correspondentes, ou")
A.eOJ=new B.f(44.3,"enfim, contra tempos que a prud\xeancia humana n\xe3o poderia evitar, O dispogaram dos seus bens deve ser tratado com menos rigor.")
A.eWX=new B.f(52.83,"Por que motivos b\xe1rbaros, ou usar se h\xe1 mergulh\xe1-lo nas m\xe1smorras, priv\xe1-lo do \xfanico bem que lhe resta na miseria, a liberdade, e confundilo")
A.eFM=new B.f(63.23,"com os criminosos e for\xe7\xe1-lo a repender-se de ter sido honesto?")
A.f_q=new B.f(68.07,"Vivia tranquilo, ao abrigo de sua propriedade, e contava com a prote\xe7\xe3o das leis.")
A.f0h=new B.f(73.77,"Se as viol\xf4s \xe9 que n\xe3o estavem seu poder conformar-se exatamente a essas leis severas, que o poder e a avidez insens\xedvel impuseram e que")
A.eMu=new B.f(84.77,"o pobre aceitou, seduzido pela esperan\xe7a que subsiste sempre no cora\xe7\xe3o do homem e que o faz acreditar que todos os acontecimentos felizes ser\xe3o para ele")
A.f1g=new B.f(95.73,"e todas as desgra\xe7as para os outros.")
A.eSP=new B.f(98.59,"o medo de ser ofendido, predomina geralmente na alma sobre a vontade de prejudicar.")
A.eK_=new B.f(104.45,"E os homens, entregando-se a suas primeiras impress\xf5es, amam as leis cru\xe9is, se bem que seja do seu interesse viver sob leis brandas, pois eles")
A.f6M=new B.f(114.83,"pr\xf3prios est\xe3o submetidos a elas.")
A.f3R=new B.f(118.07,"Mas voltemos ao falido de Boa F\xe9.")
A.eDf=new B.f(120.65,"N\xe3o desobrigam de sua d\xedvida, se n\xe3o depois que ele ativer pago inteiramente.")
A.eBd=new B.f(126.31,"Recusa-lhe o direito de subtrair seus credores, sem o consentimento destes, e a liberdade de levar adiante sua ind\xfastria.")
A.eCX=new B.f(134.91,"For\xe7a-lhe-lo, a empregar seu trabalho e seus talentos no pagamento do que deve, proporcionalmente aos seus lucros.")
A.eVf=new B.f(142.37,"Mas sob nenhum pretexto leg\xedtimo, n\xe3o se poder\xe1 faz\xea-lo sofrer uma pris\xe3o injusta e nut aos credores.")
A.eMw=new B.f(148.99,"Dir-se-\xe1, talvez, que os horrores da pris\xe3o obrigar\xe3o o falido a revelar as trapa\xe7as que ocasionaram uma fal\xeancia suspeita de fraude.")
A.eXU=new B.f(158.14,"\xc9 bem raro, por\xe9m, que essa esp\xe9cie de tortura seja necess\xe1ria se se fizer um examenhigoroso da conduta e dos neg\xf3cios do acusado.")
A.eGj=new B.f(167.02,"Se a fraude do falido for muito duvidosa, ser\xe1 melhor optar por sua inoc\xeancia.")
A.f_p=new B.f(172.72,"H\xe1 uma m\xe1xima geralmente certa em legisla\xe7\xe3o, segundo a qual a impunidade de um culpado tem graves inconvenientes, mas a impunidade \xe9 pouco perigosa quando delita")
A.eV6=new B.f(184.22,"dif\xedcil de constatar-se.")
A.eO3=new B.f(186.26,"A legar-se tamb\xe9m a necessidade de proteger os interesses do com\xe9rcio, assim como o direito de propriedade, que deve ser sagrado.")
A.f3o=new B.f(195.08,"Mas o com\xe9rcio, direito de propriedade, n\xe3o s\xe3o o fim do pacto social.")
A.f6m=new B.f(199.8,"S\xe3o apenas meios que podem conduzir a esse fim.")
A.eKw=new B.f(202.82,"Se se submeter em todos os membros da sociedade a lei screw\xe9is, para preserv\xe1-los dos inconvenientes que s\xe3o as consequ\xeancias naturais do Estado Social, isso")
A.f4W=new B.f(213.08,"ser\xe1 faltar ao fim procurando a tingilo.")
A.eNT=new B.f(216.04,"E esse \xe9 o erro funesto que perde o esp\xedrito humano em todas as ci\xeancias, mas sobretudo na pol\xedtica.")
A.eMS=new B.f(223.88,"17.")
A.eNu=new B.f(225.4,"O bude distinguir a fraude do delito grave, mais menos odioso e fazer uma diferen\xe7a entre o delito grave e a pequena falta, que seria preciso")
A.eH1=new B.f(235.6,"separar tamb\xe9m da perfeita inoc\xeancia.")
A.f5j=new B.f(238.5,"No primeiro caso, aplicar-se um ocupado, as penas aplic\xe1veis ao crime de fals\xe1rio.")
A.f_Y=new B.f(244.6,"O segundo delito seria punido com penas menores, com a perda da liberdade.")
A.f9u=new B.f(249.6,"Deixar-se e ao falido, enteramente nocente a escolha dos meios que desejar se empregar para estabelecer os seus neg\xf3cios.")
A.eYn=new B.f(257.52,"E no caso de um delito leve, dar-se aos credores o direito de prescrever esses meios.")
A.eI9=new B.f(263.32,"Mas a distin\xe7\xe3o entre faltas graves e leves deve ser obra da lei, que \xe9 a \xfanica imparcial.")
A.eQO=new B.f(269.9,"Seria perigoso abandon\xe1-la pro dense arbitraria de um juiz.")
A.f8R=new B.f(273.79,"\xc9 t\xe3o necess\xe1rio fixar limites na pol\xedtica quanto nas ci\xeancias matem\xe1ticas, porque o bem p\xfablico se mede como os espa\xe7os e a extens\xe3o.")
A.ePs=new B.f(282.85,"Seria f\xe1cil ao legislador previdente impedir a maior parte das val\xeancias fraudulentas e remediar a desgra\xe7a do homem laborioso, que falta aos seus compromissos sem ser")
A.eOA=new B.f(294.03,"culpado.")
A.eOB=new B.f(294.95,"possam todos os cidad\xe3os consultar a cada instante os registros p\xfablicos, nos quais se ter\xe1 uma notesata de todos os contratos e que contribui\xe7\xf5es sabiamente repartidas")
A.eCD=new B.f(306.53,"entre os comerciantes felizes, forem um banco do qual se tirem somas convenientes para socorrer a ind\xfastria em feliz.")
A.eOl=new B.f(314.91,"Tais estabelecimentos s\xf3 poder\xe3o ter vantagens numerosas sem convenientes real.")
A.eXY=new B.f(320.63,"Mas essas leis f\xe1ceis, h\xe1 um tempo t\xe3o simples e t\xe3o sublims, essas leis que esperam apenas o sinal do legislador para espalhar sobre as na\xe7\xf5es")
A.eCi=new B.f(330.25,"\xe0 abund\xe2ncia e \xe0 for\xe7a, essas leis que seriam motivo de reconhecimento eterno de todas as gera\xe7\xf5es s\xe3o desconhecidas ou rejeitadas.")
A.eXg=new B.f(342.34,"Ideias estreitas, a time da prud\xeancia do momento, uma rotina obstinada, que tem as inova\xe7\xf5es mais \xfateis, tais s\xe3o os m\xf3veis ordin\xe1rios dos legisladores que regulam")
A.f1j=new B.f(353.98,"o destino da fraco humanidade.")
A.cto=w([A.eAB,A.eEc,A.ePe,A.ePN,A.ePl,A.eBV,A.eOJ,A.eWX,A.eFM,A.f_q,A.f0h,A.eMu,A.f1g,A.eSP,A.eK_,A.f6M,A.f3R,A.eDf,A.eBd,A.eCX,A.eVf,A.eMw,A.eXU,A.eGj,A.f_p,A.eV6,A.eO3,A.f3o,A.f6m,A.eKw,A.f4W,A.eNT,A.eMS,A.eNu,A.eH1,A.f5j,A.f_Y,A.f9u,A.eYn,A.eI9,A.eQO,A.f8R,A.ePs,A.eOA,A.eOB,A.eCD,A.eOl,A.eXY,A.eCi,A.eXg,A.f1j],x.v)
A.eHC=new B.f(0,"Tranquilidade p\xfablica.")
A.eEj=new B.f(2.54,"A terceira esp\xe9cie de delitos que distinguimos compreendos que perturban particularmente o reposo e a tranquilidade p\xfablica.")
A.f3S=new B.f(10.54,"As carelas e o tumulto de pessoas que se batem na via p\xfablica destinada ao com\xe9rcio e a passagem dos cidad\xe3os e os discursos fan\xe1ticos que")
A.eN0=new B.f(19.12,"excitam facilmente as paix\xf5es de uma popula\xe7a curiosa e que imprestam grande for\xe7a da multid\xe3o dos auditores e sobretudo um certo entusiasmo obscuro e misterioso.")
A.f_S=new B.f(29.52,"com poder bem maior sobre o Esp\xedrito do povo, do que a tranquilidade raz\xe3o, cuja linguagem a multid\xe3o n\xe3o entende.")
A.eWJ=new B.f(38.04,"Illuminar a cidades durante a noite e a custa do p\xfablico, colocar guardas de seguran\xe7a nos diversos bairros das cidades, reservar auxil\xeancio e a tranquilidade sagrada")
A.eLx=new B.f(48.1,"dos templos, protegidos pelo governo, os discursos de moral religiosa e as arengas destinadas Assustentar os interesses particulares e p\xfablicos \xe0s asembleias da na\xe7\xe3o aos parlamentos")
A.eQm=new B.f(60.31,"aos lugares, enfim, onde reside a Magestade Soberana.")
A.eXW=new B.f(64.95,"Tais s\xe3o as medidas pr\xf3prias para prevenir a perigosa fermenta\xe7\xe3o das paix\xf5es populares, e s\xe3o esses os principais objetos que devem ocupar a vigil\xe2ncia do magistrado")
A.eBW=new B.f(75.13,"de pol\xedcia.")
A.eCA=new B.f(76.33,"Mas, se esse, o magistrado n\xe3o age segundo leis conhecidas e familiares a todos os cidad\xe3os.")
A.eUD=new B.f(83.02,"se pode, ao contr\xe1rio, fazer ao seu capricho, leis que julga serem necess\xe1rias, abre assim a porta tirania, que ronda sem cessar em torno das barreiras")
A.eTu=new B.f(94.44,"que a liberdade p\xfablica lhe fixou e que s\xf3 procura transpolas.")
A.eMI=new B.f(99.8,"Creio n\xe3o haver exce\xe7\xe3o a regra geral de que os cidad\xe3os devem saber o que precisam fazer para serem culpados, e o que precisam evitar para")
A.f4O=new B.f(108.82,"serem inocentes.")
A.eGN=new B.f(110.43,"um governo que tem necessidade de sensores ou de qualquer outra esp\xe9cie de magistrados arbitr\xe1rios prova que \xe9 mal organizado e que sua constitui\xe7\xe3o n\xe3o tem")
A.f2k=new B.f(121.39,"for\xe7a.")
A.eZF=new B.f(122.37,"Num pa\xeds em que o destino do cidad\xe3o est\xe1 entrega em certeza, a tirania oculta e mola mais v\xedtimas do que o tirano mais cruel que")
A.eRU=new B.f(130.29,"haja abertamente.")
A.f8B=new B.f(131.64,"Este \xfaltimo revolta, mas n\xe3o a vilda.")
A.f08=new B.f(134.96,"O verdadeiro tirando come\xe7a sempre reinando sobre a opini\xe3o.")
A.eGP=new B.f(138.84,"Quando \xe9 senhor dela, a pressa se a comprimir as almas corajosas, das quais tem tudo que temer, porque s\xf3 se apresentam com um arcoote da")
A.eOx=new B.f(147.52,"verdade, quer no fogo das paix\xf5es, quer na ignor\xe2ncia, dos perigos.")
A.cXM=w([A.eHC,A.eEj,A.f3S,A.eN0,A.f_S,A.eWJ,A.eLx,A.eQm,A.eXW,A.eBW,A.eCA,A.eUD,A.eTu,A.eMI,A.f4O,A.eGN,A.f2k,A.eZF,A.eRU,A.f8B,A.f08,A.eGP,A.eOx],x.v)
A.f6f=new B.f(0,"Os governos s\xe1bios n\xe3o sofrem no seio do trabalho da ind\xfastria, uma esp\xe9cie de ansiosidade que \xe9 contr\xe1ria ao fim pol\xedtico do Estado social.")
A.eIc=new B.f(9.92,"Quero falar de certas pessoas ociosas e in\xfateis que n\xe3o d\xe3o a sociedade nem trabalho.")
A.eH3=new B.f(16.41,"nem riquezas, que acumulam sempre sem jamais perder, que o v\xfago respeita com uma admira\xe7\xe3o est\xfapida e que s\xe3o aos olhos do s\xe1bio um objeto de")
A.eLI=new B.f(26.71,"desprezo, quero falar de certas pessoas que n\xe3o conhecem necessidade de administrar ou aumentar as comodidades da vida.")
A.f30=new B.f(34.78,"\xfanico motivo capaz de acitar atividade humana e que, em diferentes a prosperidade do Estado, s\xf3 se inflamam com paix\xe3o por opini\xf5es que eles agradam, mas")
A.f_j=new B.f(45.12,"que podem ser perigosas.")
A.eZj=new B.f(47.22,"Ao esteros declaradores confundiram essa esp\xe9cie de osciosidade com a que \xe9 fruto das requezas adquiridas pela ind\xfastria.")
A.ePD=new B.f(55.36,"cabe exclusivamente as leis e n\xe3o a virtude r\xedgida, mas fechada em ideias estreitas de alguns sensores definir a esp\xe9cie de ouciosidade pun\xedvel.")
A.eGg=new B.f(66.46,"N\xe3o se pode encarar como ouciosidade funesta em pol\xedtica, aquela que, gozando do fruto dos v\xedcios ou das virtudes de alguns antepassados, d\xe1 com tudo p\xe3o")
A.eCt=new B.f(77.28,"e exist\xeancia pobreza industriosa, da troca dos prazeres atuais que recebe desta e que p\xf5e o pobre.")
A.eUu=new B.f(84.7,"Na conting\xeancia de travar a guerra pac\xedfica, que \xe9 ind\xfastria sustenta contra a opul\xeancia e que sucedeu aos combates sangrentos incertos da for\xe7a contra a for\xe7a.")
A.eD0=new B.f(95.1,"Essa esp\xe9cie de osciosidade pode mesmo tornar se vantajosa, a medida que a sociedade aumenta e que o governo deixa ao cidad\xe3o mais liberdade.")
A.cVA=w([A.f6f,A.eIc,A.eH3,A.eLI,A.f30,A.f_j,A.eZj,A.ePD,A.eGg,A.eCt,A.eUu,A.eD0],x.v)
A.f4_=new B.f(0,"O suic\xeddio \xe9 um delito que parece n\xe3o poder ser submetido nem uma pena propriamente dita, pois essa pena s\xf3 poderia recair sobre um corpo insens\xedvel")
A.eWu=new B.f(10.12,"e sem vida, ou sobre inocentes.")
A.eIZ=new B.f(12.91,"Ora, o castigo que se aplicasse contra os restos inanimados do culpado n\xe3o poderia produzir outra impress\xe3o sobre os espectadores se n\xe3o aqui estes experimentariam ao")
A.eWK=new B.f(24.21,"ver infustigar um est\xe1tua.")
A.eFO=new B.f(26.17,"Se a pena \xe9 aplicada a fam\xedlia inocente, eleodiosa e tir\xe2nica, porque j\xe1 n\xe3o h\xe1 liberdade quando as penas n\xe3o s\xe3o puramente pessoais.")
A.eAV=new B.f(35.55,"os homens amam demasiado \xe0 vida, est\xe3o ligados a ela por todos os objetos que o cercam, a imagem sedutora do prazer e a doce esperan\xe7a,")
A.eW6=new B.f(45.73,"a M\xe1vel feite cera que mistura algumas gotas de felicidade ao licor em venenado dos males que ingeriremos a grandes tragos, encantam muito fortemente os cora\xe7\xf5es")
A.eFE=new B.f(56.27,"dos mortais, para que se possa temer que a impunidade contribua para tornar o suic\xeddio mais comum.")
A.f15=new B.f(63.28,"Se se obedece as leis pelo temor de um supl\xedcio doloroso, aquele que se mata, nada tem que temer, pois a morte destr\xf3i toda a sensibilidade.")
A.eBT=new B.f(73.9,"N\xe3o \xe9 pois esse motivo que poder\xe1 deter a m\xe3o desesperada do suicida, mas aquele que se mata faz menos mal a sociedade do que aquele")
A.eKl=new B.f(83.36,"que renoncia para sempre a sua patria.")
A.eWG=new B.f(86.17,"O primeiro deixa tudo ao seu pa\xeds, ao passo que o outro li rouba a sua pessoa e uma parte dos seus bens.")
A.eYZ=new B.f(93.55,"Direi mais, com uma for\xe7a de uma na\xe7\xe3o consiste no n\xfamero do cidad\xe3os, aquele que abandono o seu pa\xeds para entregar-se a outro causa a")
A.eT4=new B.f(102.95,"sociedade o dobro do preju\xedzo que ele pode causar o suicida.")
A.eZG=new B.f(106.81,"A quest\xe3o reduce, pois, a saber se \xe9 \xfatil ou perigosa sociedade deixar a cada um dos membros que acompanha uma liberdade perp\xe9tua de afastar-se")
A.eVD=new B.f(116.83,"dela.")
A.eAv=new B.f(117.85,"Toda lei que n\xe3o \xe9 forte por si mesma, toda lei cuja execu\xe7\xe3o pode ser impedida em certas circunst\xe2ncias jamais deveria ser promulgada.")
A.f2T=new B.f(127.51,"A opini\xe3o que governos esp\xedritos obedece as impress\xf5es lentas e indiretas que o legislador sabe dar-lhe.")
A.fbm=new B.f(135.04,"resiste por\xe9m aos seus esfor\xe7os quando s\xe3o violentos e diretos, e as leis in\xfateis que logo s\xe3o desprezadas comunicam seu aviltamento \xe0s leis, mais salutares que")
A.f4u=new B.f(147.64,"costumam servi\xe7as antes como obst\xe1culos a vencer do que como a salva guarda da tranquilidade p\xfablica.")
A.eKO=new B.f(155.24,"Como energia dos nossos sentimentos \xe9 limitada, se sequer obrigar os homens a respeitar objetos estranhos ao bem da sociedade, eles ter\xe3o menos venera\xe7\xe3o pelas leis")
A.f2c=new B.f(166.26,"verdadeiramente \xfateis.")
A.eP1=new B.f(168.24,"N\xe3o me deterei no desenvolvimento das consequ\xeancias vantajosas que um s\xe1bio dispensador da felicidade p\xfablica poder\xe1 tirar desse princ\xedpio.")
A.eXF=new B.f(177.16,"Procurarei apenas provar que n\xe3o \xe9 necess\xe1rio fazer do estado uma pris\xe3o.")
A.eTp=new B.f(182.11,"Uma lei que tentasse tirar aos cidad\xe3os a liberdade de abandonar seu pa\xeds seria uma lei in\xfatil, porque h\xe1 menos que roxedos inacess\xedveis ou mares impratic\xe1veis")
A.eTg=new B.f(193.11,"separem esse pa\xeds de todos os outros como guardar todos os pontos de sua circunfer\xeancia.")
A.eJA=new B.f(199.11,"Como guardar os pr\xf3prios guardas?")
A.eEb=new B.f(201.6,"O imigrante que leva tudo que possui n\xe3o deixa nada sobre que as leis possam fazer cair apenas com que o amea\xe7am.")
A.eIj=new B.f(209.5,"Seu delito j\xe1 n\xe3o pode ser punido, deixe que foi cometido e infligir-lhe um castigo antes que ele seja consumado, \xe9 punir a inten\xe7\xe3o e")
A.eOm=new B.f(218.68,"n\xe3o o fato \xe9 exercer um poder tirando sobre o pensamento, sempre livre e sempre independente das leis humanas.")
A.f3e=new B.f(226.6,"tentar se apunir o fugitivo com o confisco dos bens que ele deixa?")
A.ePj=new B.f(230.98,"Mas a conclus\xe3o que n\xe3o se pode impedir por pouco que se respeitem os contratos dos cidad\xe3os entre si, tornaria esse meio ilus\xf3rio.")
A.f_k=new B.f(239.58,"Al\xe9m disso, semelhante lei destruiria todo o com\xe9rcio entre as na\xe7\xf5es.")
A.f8G=new B.f(244.2,"E se se punisse o emigrado, no caso dele regressar aos pa\xedses, isso significaria impedir de reparar o preju\xedzo que causou a sociedade e banir para")
A.eEr=new B.f(253.64,"sempre aquele que uma vez se tivesse afirma.")
A.f0L=new B.f(255.88,"de uma fa\xe7ada?")
A.eWc=new B.f(257.1,"Da Patria, enfim, a proibi\xe7\xe3o de sair de um pa\xeds s\xf3 faz aumentar em quem o habita o desejo de abandon\xe1-lo ao passo que desvi")
A.eLv=new B.f(266.06,"os estrangeiros de nele se estabelecerem.")
A.f8A=new B.f(268.94,"Que se deve, pois, pensar de um governo que n\xe3o tem outro meio se n\xe3o o temor.")
A.f6u=new B.f(274.04,"Para reter os homens em sua Patria, a qual eles est\xe3o naturalmente ligados pelas primeiras impress\xf5es da inf\xe2ncia.")
A.eQN=new B.f(281.21,"A maneira mais certa de fixar os homens em sua patria \xe9 aumentar o bem-estar respectivo de cada cidad\xe3o.")
A.f8w=new B.f(288.83,"Do mesmo modo que todo governo deve empregar os maiores esfor\xe7os para fazer pender a seu favor a balan\xe7a do com\xe9rcio, assim tamb\xe9m o maior interesse")
A.f38=new B.f(298.83,"do soberano e da na\xe7\xe3o \xe9 que a soma de felicidade seja a\xed maior do que entre os povos vizinhos.")
A.f79=new B.f(306.2,"Os prazeres do luxo n\xe3o s\xe3o os principais elementos dessa felicidade.")
A.eAW=new B.f(311.06,"Embora impendindo as riquezas de se reunir em uma som\xe3o, eles se tornam o rem\xe9dio necess\xe1rio a desigualdade, que toma mais for\xe7a \xe0 medida que a")
A.eQ_=new B.f(320.84,"sociedade faz mais progressos.")
A.ePQ=new B.f(323.5,"Mas os prazeres do luxo s\xe3o a base da felicidade p\xfablica, num pa\xeds em que a seguran\xe7a dos bens e a liberdade das pessoas dependem exclusivamente")
A.eVm=new B.f(333.12,"das leis, porque ent\xe3o esses prazeres favorecem a popula\xe7\xe3o, ao passo que se torna um instrumento de tirania, para um povo cujos direitos n\xe3o s\xe3o garantidos.")
A.eTb=new B.f(344.6,"Assim como os animais mais generosos e os livres habitantes dos ares preferem as solid\xf5es inacess\xedveis e as florestas longe incas, onde sua liberdade n\xe3o corre")
A.f7L=new B.f(355.32,"risco, aos campos alegres e f\xe9rteis que o homem, seu inimigo, semelho de armadilhas, assim tamb\xe9m, os homens evitam o pr\xf3prio prazer quando este lhes \xe9")
A.f9h=new B.f(366.68,"oferecido pela m\xe3o dos tiranos.")
A.eXC=new B.f(369.08,"Tap\xf4s, demonstrado que a lei que prende o cidad\xe3os ao seu pa\xeds \xe9 in\xfatil e injusta, e o mesmo ju\xedzo deve ser feito sobre a que")
A.f0g=new B.f(377.8,"punha o suic\xeddio.")
A.faO=new B.f(379.42,"Trata-se de um crime que Deus punhe ap\xf3s a morte do culpado, e somente Deus pode punir depois da morte.")
A.eV8=new B.f(386.64,"N\xe3o \xe9 por\xe9m um crime perante os homens, porque o castigo recai sobre a fam\xedlia inocente, e n\xe3o sobre o culpado.")
A.f6Q=new B.f(394.32,"Se me objetarem que o medo desse castigo pode com tudo de ter a m\xe3o do infeliz, determinado a morrer, responder\xe9 que quem renuncia tranquilamente a")
A.f7y=new B.f(404.16,"do sur \xe9 de viver e odeia bastante a exist\xeancia terrena, para preferir-lhe uma eternidade talvez infeliz, n\xe3o se comover\xe1, descer-to com a considera\xe7\xe3o")
A.eLe=new B.f(414.62,"remota e menos forte da vergonha que o crime atrair\xe1 sobre sua fam\xedlia.")
A.cgk=w([A.f4_,A.eWu,A.eIZ,A.eWK,A.eFO,A.eAV,A.eW6,A.eFE,A.f15,A.eBT,A.eKl,A.eWG,A.eYZ,A.eT4,A.eZG,A.eVD,A.eAv,A.f2T,A.fbm,A.f4u,A.eKO,A.f2c,A.eP1,A.eXF,A.eTp,A.eTg,A.eJA,A.eEb,A.eIj,A.eOm,A.f3e,A.ePj,A.f_k,A.f8G,A.eEr,A.f0L,A.eWc,A.eLv,A.f8A,A.f6u,A.eQN,A.f8w,A.f38,A.f79,A.eAW,A.eQ_,A.ePQ,A.eVm,A.eTb,A.f7L,A.f9h,A.eXC,A.f0g,A.faO,A.eV8,A.f6Q,A.f7y,A.eLe],x.v)
A.eHy=new B.f(0,"Como tem-se na sociedade certos delitos que s\xe3o bastante frequentes, mas que \xe9 dif\xedcil provar.")
A.eV1=new B.f(6.54,"Tais\xe3o, o adulterio, a pederastia, o infantic\xeddio, o adulterio \xe9 um crime que considerado sobre o ponto de vista pol\xedtico, s\xf3 \xe9 t\xe3o frequente porque as")
A.fam=new B.f(17.26,"leis n\xe3o s\xe3o fixas e porque os dois sexos s\xe3o naturalmente atra\xeddos um pelo outro.")
A.eJH=new B.f(23.16,"O que eu falasse \xe0 povos ainda privados das luzes da religi\xe3o, diria que h\xe1 uma grande diferen\xe7a entre esse delito e todos os outros.")
A.eLd=new B.f(32.48,"O adulterio \xe9 produzido pelo abuso de uma necessidade constante, como a todos os mortais, anterior a sociedade.")
A.eIB=new B.f(40.7,"Ao passo que os outros delitos que tendem mais ou menos a destrui\xe7\xe3o do pacto social, s\xe3o antes o efeito das paix\xf5es do momento do que")
A.eHT=new B.f(49.48,"necessidades da natureza.")
A.eR3=new B.f(51.63,"Os que leram a hist\xf3ria e estudaram os homens, podem reconhecer que o n\xfamero dos delitos produzidos pela tend\xeancia de um sexo para outro \xe9, no")
A.f5t=new B.f(60.87,"mesmo clima, sempre igual a uma quantidade constante.")
A.f7g=new B.f(64.84,"Se assim \xe9, toda lei, todo o costume cujo fim fosse diminuir a soma total dos efeitos dessa paix\xe3o, seria in\xfatil e at\xe9 fonesta, porque o")
A.eDt=new B.f(74.24,"efeito dessa lei seria sobrecarregar uma por\xe7\xe3o da sociedade com suas pr\xf3prias necessidades e com os dos outros.")
A.ePL=new B.f(81.76,"O partido mais s\xe1bio seria, pois, seguir at\xe9 certo ponto, o declive do rio das paix\xf5es e dividir o curso no n\xfamero de regatos suficientes para")
A.eRX=new B.f(92.36,"impedir em toda parte dois excessos contrarios, a seca e as enchentes.")
A.eUW=new B.f(97.98,"A fidelidade conjugal \xe9 sempre mais segura, a propor\xe7\xe3o que os casamentos s\xe3o mais numerosos e mais livres.")
A.f8X=new B.f(105.23,"Se os preconceitos heredit\xe1rios nos conciliam, se o poder pater nos forme e os impede ao seu capricho, a galanteria quebra-lhe secretamente os la\xe7os, malgrado")
A.eWt=new B.f(117.19,"\xe0s declama\xe7\xf5es dos moralistas vulgares, sempre ocupados em gritar contra os efeitos, omitindo as causas.")
A.f9l=new B.f(125.59,"Mas essas reflex\xf5es s\xe3o in\xfateis para aqueles que os motivos sublimis da religi\xe3o mant\xe9m nos limites do dever, que o pendor da natureza Os leva transporte.")
A.eWs=new B.f(136.58,"O adult\xe9rio \xe9 um delito de um instante, emvolve-se de mist\xe9rio.")
A.eVO=new B.f(141.18,"Cobra-se de um velo que as pr\xf3prias leis se impenham em conservar.")
A.eWo=new B.f(145.66,"Veo necess\xe1rio, mas de tal modo transparente que s\xf3 faz aumentar os encantos do objeto que oculta.")
A.eBm=new B.f(152.96,"As ocasi\xf5es s\xe3o t\xe3o f\xe1ceis, as consequ\xeancias t\xe3o duvidosas, que \xe9 bem mais f\xe1cil ao legislador prevenilo quando n\xe3o foi cometido do que reprimilo quando j\xe1")
A.f7S=new B.f(164.18,"se estabeleceu.")
A.f06=new B.f(165.53,"Regra geral, em todo o delito que, por sua natureza, deve quase sempre ficar impuny, a pena \xe9 um agilh\xe3o a mais.")
A.eJp=new B.f(174.36,"Nossa imagina\xe7\xe3o \xe9 mais vivamente citada e se empenha com mais ardor em perseguir o objeto dos seus desejos.")
A.eXk=new B.f(181.9,"Quando as dificuldades que se apresentam n\xe3o s\xe3o insuper\xe1veis e quando n\xe3o tem um aspecto bastante desencorajador, relativamente ao grau de atividade que se tem no")
A.f5l=new B.f(192.06,"esp\xedrito.")
A.eXP=new B.f(193.1,"Os obst\xe1culos se tornam por assim dizer.")
A.faJ=new B.f(195.76,"tantas barreiras que impedem nossa imagina\xe7\xe3o caprichosa de afastar-se delas e que continuamente a for\xe7a uma pensar nas consequ\xeancias da a\xe7\xe3o que medita.")
A.f5q=new B.f(206.24,"Ent\xe3o a alma se apega bem mais fortemente aos lados agrad\xe1veis que a se eduzem, do que as consequ\xeancias perigosas cuja ideia se esfor\xe7a por afastar.")
A.f3c=new B.f(215.77,"A pederastia que as leis pune com tanta severidade e contra a qual se impregam t\xe3o facilmente essas torturas atroses que triunfam da pr\xf3pria inoc\xeancia \xe9")
A.eEx=new B.f(226.71,"menos o efeito das necessidades do homem isolado e livre do que o desvio das paix\xf5es do homem escravo, que vivem em sociedade.")
A.eM1=new B.f(235.03,"Se \xe0s vezes ela \xe9 produzida pela sociedade dos prazeres, \xc9 bem frequentemente o efeito dessa educa\xe7\xe3o, que para tornar os homens \xfateis aos outros come\xe7a")
A.eYX=new B.f(245.16,"por torn\xe1-los in\xfateis assim-mesmos.")
A.f60=new B.f(247.7,"Nessas casas em que uma juventude numerosa, viva, ardente, mais separada por obst\xe1culos intranspon\xedveis do sexo, do qual a natureza lhe pinta fortemente todos os encantos.")
A.eVA=new B.f(259.48,"Prepara para si uma velhice antecipada, consumindo de anteim\xe3o in\xfatilmente para humanidade, um vigor apenas desenvolvido.")
A.eK3=new B.f(268.12,"O infant decidiu, \xe9 ainda o resultado quase inevit\xe1vel da cruel alternativa em que se acham em feliz, que s\xf3 cedeu por fraqueza, ou que sucumbiu")
A.eUG=new B.f(278.3,"sob os esfor\xe7os da viol\xeancia.")
A.eIF=new B.f(280.44,"De um lado, a inf\xe2mia, de outro, a morte de um serem capaz de sentir a perda da vida, como n\xe3o havia de preferir esse \xfaltimo")
A.eW_=new B.f(288.44,"partido que a rouba vergonha, a mis\xe9ria, juntamente com desgra\xe7ado filhinho.")
A.f2n=new B.f(294.59,"O melhor meio de prevenir esse esp\xe9cie de delito seria proteger com leis eficazes a fraqueza e a infelicidade contra esse esp\xe9cie de tirania, que s\xf3")
A.eL7=new B.f(304.85,"se levanta contra os v\xedcios que n\xe3o se podem cobrir com o manto da virtude.")
A.f72=new B.f(309.69,"N\xe3o pretendo em fraquecer o justo horror que deve inspirar os crimes de que acabamos de falar.")
A.eDw=new B.f(315.66,"Eu quis indicar suas fontes e penso que me ser\xe1 permitido tirar da\xed a consequ\xeancia geral de que n\xe3o se pode chamar precisamente justa ou necess\xe1ria,")
A.eBC=new B.f(326.56,"o que \xe9 a mesma coisa.")
A.eHh=new B.f(328.16,"A puni\xe7\xe3o de um delito que as leis n\xe3o procuraram prevenir com os melhores meios, poss\xedveis e segunda circunst\xe2ncias em que se encontra uma na\xe7\xe3o.")
A.cyf=w([A.eHy,A.eV1,A.fam,A.eJH,A.eLd,A.eIB,A.eHT,A.eR3,A.f5t,A.f7g,A.eDt,A.ePL,A.eRX,A.eUW,A.f8X,A.eWt,A.f9l,A.eWs,A.eVO,A.eWo,A.eBm,A.f7S,A.f06,A.eJp,A.eXk,A.f5l,A.eXP,A.faJ,A.f5q,A.f3c,A.eEx,A.eM1,A.eYX,A.f60,A.eVA,A.eK3,A.eUG,A.eIF,A.eW_,A.f2n,A.eL7,A.f72,A.eDw,A.eBC,A.eHh],x.v)
A.f8Y=new B.f(0,"Os que lerem esta obra se aperceberam sem d\xfavida de que n\xe3o falei de uma esp\xe9cie de delito cuja puni\xe7\xe3o inundou a Europa de sangue humano.")
A.f4U=new B.f(9.32,"N\xe3o descrevi esses espet\xe1culos espantosos em que o fanatismo elevava constantemente fogueiras, em que homens vivos serviam de alimento a chamas.")
A.eYx=new B.f(19.53,"A que multid\xe3o fer\xf3s se comprasia em ouvir os gemidos abafados dos infelizes, em que se dad\xe3os corriam como um espet\xe1culo agrad\xe1vel, a contemplar a morte")
A.eVt=new B.f(30.59,"dos seus irm\xe3os, no meio dos turbilh\xf5es de negra fuma\xe7a, em que os lugares p\xfablicos ficavam cobertos de distrossos palpitantes e de cinzas humanas.")
A.f9z=new B.f(40.94,"Os homens esclarecidos ver\xe3o que o pa\xeds onde habito, o s\xe9culo em que vivo e a mat\xe9ria de que trato n\xe3o me permitiram examinar a natureza")
A.faX=new B.f(50.56,"desse delito.")
A.eQE=new B.f(51.66,"Seria ali\xe1s, a empresa demasiado longa e que me desviaria muito do meu assunto, querer provar, contra o exemplo de v\xe1rias na\xe7\xf5es, a necessidade de uma")
A.eCd=new B.f(61.84,"inteira conformidade de opini\xe3o num estado pol\xedtico, procurar demonstrar como certas cren\xe7as religiosas, entre as quais s\xf3 podem achar-se diferen\xe7a sutis, obiscuras e muito acima")
A.f9j=new B.f(74.62,"da capacidade humana, podem com tudo perturbar a tranquilidade p\xfablica, a menos que somente uma seja autorizada e todas as outras proscritas.")
A.eYU=new B.f(84.96,"Seria preciso fazer ver ainda como algumas dessas cren\xe7as, tornando-se mais claras pela fermenta\xe7\xf5es dos esp\xedritos, podem fazer nascer dos choque das opini\xf5es \xe0 verdade,")
A.eFd=new B.f(96.82,"que ent\xe3o sobrenada depois de ter aniquilado erro.")
A.eXO=new B.f(100.56,"Ao passo que outras seitas, pouco firmes em suas bases, t\xeam necessidade para manter-se de se apoiarem na for\xe7a.")
A.f_R=new B.f(108.72,"Seria demasiado longo, igualmente mostrar que, para reunir todos os cidad\xe3os de um estado, numa perfeita conformidade de opini\xf5es religiosas, \xe9 preciso tiranizar os esp\xedritos e")
A.eXD=new B.f(120.84,"constranj\xea-los a vergar sobre o julgo da for\xe7a.")
A.f9a=new B.f(124.22,"Embora essa viol\xeancia se op\xf5e A raz\xe3o e a autoridade que mais respeitamos e cura que nos recomenda do sur e o amor dos nossos irm\xe3os.")
A.eFh=new B.f(134.43,"Embora seja evitente que a for\xe7a s\xf3 faz hip\xf3critas e, portanto, almas viz, deve-se crer que todas essas coisas estar\xe3o demonstradas e conformes aos interesses")
A.f4L=new B.f(145.57,"da humanidade.")
A.eWB=new B.f(146.79,"Se houver em alguma parte uma autoridade leg\xedtima e reconhecida que aspoem em pr\xe1tica.")
A.eJk=new B.f(153.31,"Quanto amim, s\xf3 falo aqui dos crimes que pertencem \xe0 homem natural e que violam contrato social.")
A.eI0=new B.f(160.25,"Devo silenciar, por\xe9m, sobre os pecados cuja puni\xe7\xe3o mesmo temporal deve ser determinada a segundo outras regras que n\xe3o as da filosofia.")
A.czR=w([A.f8Y,A.f4U,A.eYx,A.eVt,A.f9z,A.faX,A.eQE,A.eCd,A.f9j,A.eYU,A.eFd,A.eXO,A.f_R,A.eXD,A.f9a,A.eFh,A.f4L,A.eWB,A.eJk,A.eI0],x.v)
A.f4A=new B.f(0,"de injusti\xe7as na legisla\xe7\xe3o, em primeiro lugar, das falsas ideias de utilidade.")
A.eCn=new B.f(5.86,"As falsas ideias que os legisladores fizeram da utilidade s\xe3o uma das fontes mais fecundas de erros e injusti\xe7as.")
A.eMR=new B.f(13.63,"\xe9 ter falsas ideias de utilidade ou ocupasse mais com inconvenientes particulares do que com inconvenientes gerais, querer comprimir os sentimentos naturais em lugar de procurar")
A.eYf=new B.f(24.73,"estet\xe1-los, em por sil\xeancio a raz\xe3o e dizer ao pensamento, sei escravo!")
A.eH_=new B.f(30.49,"\xc9 ter ainda falsas ideias de utilidade, sacrificar mil vantagens reais ao temor de uma desvantagem imagin\xe1ria ou pouco importante.")
A.eUl=new B.f(39.83,"N\xe3o teria certamente ideias justas, quem desejar se tirar aos homens o fogo e a \xe1gua, porque esses dois elementos causam inc\xeandios inunda\xe7\xf5es, e quem s\xf3")
A.fbv=new B.f(49.95,"soubesse impedir o mal pela destrui\xe7\xe3o.")
A.eUB=new B.f(52.84,"podem considerar sigualmente como contr\xe1rias ao fim de utilidade, as leis que pro\xedben o porte de armas, pois s\xf3 desarmam-se da d\xe3o pac\xedfico, ao passo")
A.f2w=new B.f(62.78,"que deixam o ferro nas m\xe3os do selerado, bastante acostumado a violar as conven\xe7\xf5es mais sagradas para...")
A.eUX=new B.f(69.79,"taras que s\xe3o apenas arbitrarias.")
A.faG=new B.f(72.33,"Al\xe9m disso, essas conven\xe7\xf5es s\xe3o pouco importantes, h\xe1 pouco perigo em fringilas, e por lado, se as leis que disarmam fossem executadas com rigor, destruiriam a")
A.f4C=new B.f(83.63,"liberdade pessoal t\xe3o preciosa ao homem, t\xe3o respeit\xe1vel aos olhos do legislador esclarecido.")
A.ePc=new B.f(90.43,"Submeteriam em noc\xeancia todas as investiga\xe7\xf5es, a todos os vechames arbitrarios, que s\xf3 devem ser reservados aos criminosos.")
A.eIy=new B.f(99.08,"Tais leis socerem para multiplicar os assassinhos, entregam-se da d\xe3o sem defesa aos golpes do celerado, que fere com mais ald\xe1cia um homem exarmado.")
A.eFq=new B.f(108.78,"Favoressem o bandido que ataca em detrimento do homem honesto que atacado.")
A.f57=new B.f(113.68,"Essas leis s\xe3o simplesmente o ru\xeddo das impress\xf5es tumultuosas que produzem certos fatos particulares.")
A.eNH=new B.f(120.28,"N\xe3o podem ser o resultado de combina\xe7\xf5es s\xe1bias que pesam numa mesma balan\xe7a aos males e os bens.")
A.eJb=new B.f(126.64,"N\xe3o \xe9 para prevenir os delitos.")
A.f4t=new B.f(128.36,"mas pelo viu sentimento medo que se fazem pais leis \xe9 por uma falsa ideia de utilidade que se procura submeter uma multid\xe3o de seres sens\xedveis")
A.ePA=new B.f(138.12,"a regularidade sim\xe9trica que pode receber uma mat\xe9ria bruta e inanimada que se negligencia os motivos presentes \xfanicos capazes de impressionar o esp\xedrito humano Maneira forte")
A.f9x=new B.f(150.74,"e dur\xe1vel para empregar motivos remotos cuja impress\xe3o \xe9 fraca, passageira, h\xe1 menos que uma grande for\xe7a de imagina\xe7\xe3o que s\xf3 se se encontra num pequeno")
A.f8g=new B.f(161.06,"n\xfamero de homens supram o afastamento do objeto, mantendo sobre rela\xe7\xf5es que aumentam e o aproximam.")
A.f26=new B.f(168.98,"Enfim, tamb\xe9m podem chamar-se falsas ideias de utilidade, as que separam bem geral dos interesses particulares, sacrificando as coisas, as palavras.")
A.f3T=new B.f(179.86,"H\xe1, entre o estado de sociedade e o estado de natureza, a diferen\xe7a de que o homem selvagem s\xf3 faz mal a outra em quando o")
A.eBU=new B.f(188,"nisso descobre alguma vantagem para si.")
A.eZ9=new B.f(190.7,"Ao passo que o homem social \xe9 \xe0s vezes levado por leis viciosas, a preju\xedde car sem nenhum proveito.")
A.eQh=new B.f(197.85,"O despota espalha um medo e o abatimento na alma dos seus escravos, mas esse medo e esse abatimento voltam-se contra ele pr\xf3prio, logo liencha")
A.eGZ=new B.f(208.67,"em o cora\xe7\xe3o e o torna um presa de males maiores do que os que ele causa.")
A.eFK=new B.f(213.99,"Aquele que se comprais em inspirar o terror corre poucos riscos, se tem a pena da pr\xf3pria fam\xedlia e as pessoas que o cercam.")
A.f1Z=new B.f(222.59,"Mas, quando o terror \xe9 geral, quando fere uma grande multid\xe3o de homens, o tirano deve tremer.")
A.eHw=new B.f(230.19,"Recei a temeridade, o desespero, recei sobretudo o homem audacioso, mas prudente, que souber com a habilidade, sublever contra ele os descontentes,")
A.eYE=new B.f(242.37,"tanto mais f\xe1ceis de serem seduzidos, quando se despertarem em suas almas as mais caras esperan\xe7as, e quando Cuidado de mostrar-les os perigos da empresa,")
A.eFW=new B.f(254.43,"repartidos entre um grande n\xfamero de complices.")
A.eIw=new B.f(257.83,"Juntai a isso que os infelizes d\xe3o menos valor \xe0 sua exist\xeancia, na propor\xe7\xe3o dos males que usam a fligen.")
A.eNS=new B.f(265.31,"Ei sem d\xfavida, porque as ofensas s\xe3o quase sempre seguidas de ofensas novas.")
A.eIY=new B.f(271.43,"A tirania e o \xf3dio s\xe3o sentimentos dur\xe1veis, que se sustentam e tomam novas for\xe7as a medida que se exercem.")
A.eNI=new B.f(279.75,"Ao passo que, em nossos cora\xe7\xf5es corruptos, o amor e os sentimentos externos se enfraquecem e se extinguem na oceanidade.")
A.c8D=w([A.f4A,A.eCn,A.eMR,A.eYf,A.eH_,A.eUl,A.fbv,A.eUB,A.f2w,A.eUX,A.faG,A.f4C,A.ePc,A.eIy,A.eFq,A.f57,A.eNH,A.eJb,A.f4t,A.ePA,A.f9x,A.f8g,A.f26,A.f3T,A.eBU,A.eZ9,A.eQh,A.eGZ,A.eFK,A.f1Z,A.eHw,A.eYE,A.eFW,A.eIw,A.eNS,A.eIY,A.eNI],x.v)
A.f_J=new B.f(0,"O Esp\xedrito da Fam\xedlia \xe9 outra fonte geral de injusti\xe7as na legisla\xe7\xe3o.")
A.eM2=new B.f(5.34,"Se as disposi\xe7\xf5es cru\xe9is e os outros v\xedcios das leis penais foram aprovados pelos legisladores mais esclarecidos, nas rep\xfablicas mais livres, \xe9 que se considerou o")
A.eJK=new B.f(15.92,"estado antes como uma sociedade de fam\xedlias do que como a associa\xe7\xe3o de um certo n\xfamero de homens.")
A.f77=new B.f(22.56,"Sup\xf5e-se uma na\xe7\xe3o composta de 100.000 homens, distribu\xeddos em 20.000 fam\xedlias de 5 pessoas cada uma.")
A.f8z=new B.f(29.39,"inclusive o chefe que a representa.")
A.f4k=new B.f(32.23,"Se a associa\xe7\xe3o \xe9 feita por fam\xedlias, haveria 20.000 cidad\xe3os e 80.000 escravos.")
A.eHE=new B.f(38.37,"Se \xe9 feita por indiv\xedduos, haveria 100.000 cidad\xe3os livres.")
A.eFp=new B.f(43.07,"No primeiro caso, seria uma rep\xfablica Composta de 20.000 pequenas monarquias.")
A.eVS=new B.f(48.31,"No segundo, Tudo respirar\xe1 o esp\xedrito de liberdade que animar\xe1 o cidad\xe3os, n\xe3o somente nas pra\xe7as p\xfablicas e nas asembleias nacionais, mas ainda sobre o teto")
A.eYy=new B.f(58.75,"Domestika, onde residen os principais elementos de felicidade de mis\xe9ria.")
A.eUg=new B.f(63.55,"Se a associa\xe7\xe3o \xe9 feita por fam\xedlias, as l\xe9sios costumes que s\xe3o sempre o resultado dos sentimentos abituais dos membros da sociedade pol\xedtica ser\xe3o obra dos")
A.f_F=new B.f(73.79,"chefes dessas fam\xedlias, versiar em breve.")
A.eNt=new B.f(76.86,"O Esp\xedrito Monarcho introduzirse aos poucos na pr\xf3pria Rep\xfablica e os seus efeitos s\xf3 encontrar\xe3o obst\xe1culos na oposi\xe7\xe3o dos interesses particulares, porque os sentimentos naturais de")
A.eAU=new B.f(88.62,"liberdade, de igualdade j\xe1 ter\xe3o deixado de viver nos cora\xe7\xf5es.")
A.eRb=new B.f(93.08,"O Esp\xedrito de Fam\xedlia \xe9 um Esp\xedrito de Min\xfacia, limitado pelos mais insignificantes por menores.")
A.eHD=new B.f(99.8,"Ao passo que o Esp\xedrito p\xfablico, ligado aos princ\xedpios gerais, v\xea os fatos com vis\xe3o segura, coordena-os nos lugares respectivos e sabe tirar deles com")
A.eHj=new B.f(109.9,"sequ\xeancia z\xfateres ao bem da maioria.")
A.f8k=new B.f(112.42,"Na sociedade escomposta de fam\xedlias, as crian\xe7as ficam sob autoridade do chefe e s\xe3o obrigadas a esperar que a mortelis d\xea uma exist\xeancia que s\xf3 depende")
A.eE_=new B.f(121.84,"das leis.")
A.eGz=new B.f(123.37,"Abituadas a obedecer e atremer na idade da for\xe7a, quando as paix\xf5es n\xe3o s\xe3o ainda refriadas pela modera\xe7\xe3o, esp\xe9cie de temor prudente, que \xe9 o fruto")
A.eI1=new B.f(133.73,"da experi\xeancia e da idade, como resistir\xe3o elas aos obst\xe1culos que o v\xedcio op\xf5e constantemente aos esfor\xe7os da virtude quando a velhice decrepita e medrosa, tirar")
A.eCZ=new B.f(145.16,"-lhes a coragem de tentar reformas usadas que ali\xe1s acedusem pouco, porque n\xe3o tem a esperan\xe7a de recolher-lhes os frutos.")
A.eHK=new B.f(153.84,"Nas rep\xfablicas em que todo o homem \xe9 cidad\xe3o, a subordina\xe7\xe3o nas fam\xedlias n\xe3o \xe9 efeito da for\xe7a, mas de um contrato.")
A.f0l=new B.f(162.12,"E os filhos uma vez sa\xeddos da idade em que a fraqueza e a necessidade de educa\xe7\xe3o os mant\xe9m sobre a depend\xeancia natural dos pais, tornam")
A.f5a=new B.f(170.41,"-se desde ent\xe3o membros livres da sociedade.")
A.f1i=new B.f(173.69,"Se ainda se submeter em ao chefe da fam\xedlia, \xe9 apenas para participar das vantagens que esta lhes oferece, do mesmo modo que o cidad\xe3o se")
A.f6z=new B.f(182.37,"sujeitam, sem perder a liberdade, ao chefe da grande sociedade pol\xedtica.")
A.eRN=new B.f(187.67,"As rep\xfablicas compostas de fam\xedlias, os jovens estueu, a parte mais consider\xe1vel e mais \xfatil da na\xe7\xe3o, ficam a descri\xe7\xe3o dos pais.")
A.eD_=new B.f(197.44,"Nas rep\xfablicas de homens livres, os \xfanicos la\xe7os que submetem os filhos ao pai s\xe3o os sentimentos sagrados e enviol\xe1veis da natureza, que convidam os homens")
A.eAA=new B.f(208.1,"a ajudar-se mutuamente em suas necessidades rec\xedprocas e que lhes inspiram reconhecimento pelos benef\xedcios recebidos.")
A.eKV=new B.f(216.46,"Esses santos deveres s\xe3o muito mais alterados pelo v\xedcio das leis que prescrevem uma submiss\xe3o SEGA e obrigat\xf3ria, do que pela maldade do cora\xe7\xe3o humano.")
A.f63=new B.f(226.9,"Essa oposi\xe7\xe3o entre as leis fundamentais dos Estados pol\xedticos e as leis de fam\xedlia \xe9 fonte de muitas outras contradi\xe7\xf5es entre a moral p\xfablica e a")
A.eZR=new B.f(236.92,"moral particular, que se combate continuamente no esp\xedrito de cada homem.")
A.eOe=new B.f(242.1,"A moral particular s\xf3 inspira a submiss\xe3o e o medo.")
A.eGL=new B.f(245.74,"ao passo que amoral p\xfablica, anima coragem e o esp\xedrito da liberdade.")
A.eBx=new B.f(251.08,"Guiado pela primeira, o homem limita seu bem-estar ao c\xedrculo estreito de um pequeno n\xfamero de pessoas, que ele nem mesmo escorre.")
A.f9B=new B.f(259.34,"Inspirado pela outra, procure estender a felicidade sobre todas as classes da humanidade.")
A.f7j=new B.f(265.07,"Amor ao particular exige que cada qual se sacrificue continuamente a um falso \xeddolo que se chama o bem da fam\xedlia, e que muitas vezes n\xe3o")
A.eFc=new B.f(275.01,"\xe9 o bem real de nenhum dos indiv\xedduos que acompanhem.")
A.f6S=new B.f(278.27,"Amor ao p\xfablica ensina a procurar o bem-estar sem ferir as leis.")
A.eGA=new B.f(282.93,"E se as vezes excitam-se da d\xe3o, a imolar-se pela patria, recompensa ao pelo entusiasmo que lhe inspira antes do sacrif\xedcio e pela gl\xf3ria")
A.eR8=new B.f(292.15,"que ele promete.")
A.eZk=new B.f(293.52,"Tantas contradi\xe7\xf5es fazem que os homens desdem em de praticar a virtude, que n\xe3o podem reconhecer no meio das trevas de que acercaram e que eles")
A.eGI=new B.f(302.36,"parece distante, porque est\xe1 em volta nessa obscuridade que oculta os nossos olhos, os objetos morais como Os objetos f\xedsicos, quantas vezes o cidad\xe3o que reflete")
A.eSB=new B.f(314.05,"sobre suas a\xe7\xf5es passadas, n\xe3o se ter\xe1 admirado de achar-se uma o homem.")
A.f2d=new B.f(319.29,"A medida que a sociedade cresce, cada um dos seus membros torna-se uma parte menor do todo, e o amor do bem p\xfablico se enfraquece")
A.eNN=new B.f(327.55,"na mesma propor\xe7\xe3o, se as leis deixam de fortific\xe1-lo.")
A.faE=new B.f(331.52,"As sociedades pol\xedticas t\xeam, como corpo humano, um crescimento limitado.")
A.eWR=new B.f(336.48,"N\xe3o poderia extender-se al\xe9m de certos limites, sem que sua economia fosse perturbada.")
A.eSu=new B.f(342.06,"Parece que a grandeza de um estado deve estar na raz\xe3o inversa do grau de atividade dos indiv\xedduos que acompanhem.")
A.eLZ=new B.f(348.66,"Se essa atividade crescer-se ao mesmo tempo que a popula\xe7\xe3o, as boas leis achariam um obst\xe1culo para prevenir os delitos, no pr\xf3prio bem que tivessem")
A.eHx=new B.f(357.74,"pudido fazer.")
A.eOo=new B.f(359.05,"Uma rep\xfablica muito vasta s\xf3 pode escapar ao despotismo, sub dividindo-se num certo n\xfamero de pequenos estados confederados.")
A.f9Z=new B.f(367.47,"Mas para formar essa uni\xe3o, seria preciso um ditador poderoso, que tivesse a coragem de Cila, 22 com tanto g\xeanio para fundar, quanto Cila eu teve")
A.f3Q=new B.f(376.61,"para destruir.")
A.eMJ=new B.f(377.79,"Se tal homem for ambicioso, poder\xe1 esperar uma gl\xf3ria imortal.")
A.eOY=new B.f(382.08,"Se for fil\xf3sofo, as b\xean\xe7\xe3os dos seus considerad\xe3os, o consolar\xe3o d\xe1 perda de sua autoridade, mesmo sem pedir-los reconhecimento.")
A.eU8=new B.f(391.23,"Quando os sentimentos que nos unem a na\xe7\xe3o principiam a enfraquecer-se, os que nos ligam aos objetos que nos cercam adquirem novas for\xe7as.")
A.eJ9=new B.f(401.07,"Assim, sob o despotismo feroso, os la\xe7os da amizade s\xe3o mais dur\xe1veis, e as virtudes de fam\xedlia, virtudes sempre fracas, se tornam ent\xe3o as mais comuns,")
A.fb2=new B.f(413.39,"ou antes, s\xe3o as \xfanicas que ainda se praticam.")
A.eQg=new B.f(416.81,"Ap\xf3s todas essas observa\xe7\xf5es, pode julgar-se quanto foram curtas e limitadas as opini\xf5es da maioria dos nossos leis dos ladores.")
A.cEC=w([A.f_J,A.eM2,A.eJK,A.f77,A.f8z,A.f4k,A.eHE,A.eFp,A.eVS,A.eYy,A.eUg,A.f_F,A.eNt,A.eAU,A.eRb,A.eHD,A.eHj,A.f8k,A.eE_,A.eGz,A.eI1,A.eCZ,A.eHK,A.f0l,A.f5a,A.f1i,A.f6z,A.eRN,A.eD_,A.eAA,A.eKV,A.f63,A.eZR,A.eOe,A.eGL,A.eBx,A.f9B,A.f7j,A.eFc,A.f6S,A.eGA,A.eR8,A.eZk,A.eGI,A.eSB,A.f2d,A.eNN,A.faE,A.eWR,A.eSu,A.eLZ,A.eHx,A.eOo,A.f9Z,A.f3Q,A.eMJ,A.eOY,A.eU8,A.eJ9,A.fb2,A.eQg],x.v)
A.f2X=new B.f(0,"Houve um tempo em que todas as penas eram pecuni\xe1rias.")
A.eMP=new B.f(3.54,"Os crimes do s\xfadito eram para o pr\xedncipe uma esp\xe9cie de patrim\xf4nio.")
A.eJh=new B.f(7.64,"Os atentados contra a seguran\xe7a p\xfablica eram objeto de lucro sobre qual se sabia especular.")
A.eHU=new B.f(14.04,"Os sober\xe2neos magistrados achavam seu interesse nos delitos que deveriam prevenir.")
A.f8l=new B.f(19.22,"Os julgamentos n\xe3o eram, ent\xe3o, nada menos do que um processo entre o f\xedsico que percebia o pre\xe7o do crime e o culpado que devia pag\xe1")
A.fa3=new B.f(27.42,"-lo.")
A.eXy=new B.f(27.76,"Fazia-se disso um neg\xf3cio civil, contensioso, como se tratasse de uma querela particular, e n\xe3o do bem p\xfablico.")
A.eMk=new B.f(35.46,"Parecia que o Fisco tinha outros direitos que exercer, al\xe9m da prote\xe7\xe3o da tranquilidade p\xfablica, e ocupado outras penas que sofrer, al\xe9m das que a necessidade")
A.f6O=new B.f(45.48,"do exemplo exigia.")
A.eUy=new B.f(47.13,"O juiz, estabelecido para por a verdade com o \xe1nimo imparcial, n\xe3o era mais do que o advogado do Fisco, e aquele que se chamava o")
A.f9s=new B.f(56.53,"protetor e o ministro das Leis era apenas o exator do dinheiro do pr\xedncipe.")
A.eVn=new B.f(62.03,"Nesse sistema, quem se confessasse culpado, se reconhecia pela pr\xf3pria confiss\xe3o, devedor do Fisco, e como era esse o fim de todos os processos criminals?")
A.eND=new B.f(73.34,"Toda a arte do juiz consistia obter essa confiss\xe3o da maneira mais favor\xe1vel aos interi...")
A.eCw=new B.f(79.64,"\xc9 ainda para esse mesmo fim fiscal que tende hoje toda a jurisprud\xeancia criminal, pois os efeitos permanecem por muito tempo depois de acessar das causas.")
A.eR4=new B.f(90.94,"O acusado que recusa confessar-se culpado, embora convencido por provas certas, sofrer\xe1 uma pena mais leve do que se tivesse confessado.")
A.eYs=new B.f(100.6,"N\xe3o lhe ser\xe1 aplicada a tortura pelos outros crimes que poderia ter cometido, precisamente porque n\xe3o confessou o crime principal de que est\xe1 convencido.")
A.fbb=new B.f(110.4,"Mas se o crime \xe9 confessado, o ju\xedzo poder\xe1 ser do corpo do culpado, de lacera o met\xf3dicamente e faz de...")
A.eBq=new B.f(118.34,"Por assim dizer, um fundo do qual tira Todo proveito poss\xedvel.")
A.eIM=new B.f(122.69,"Uma vez reconhecida a exist\xeancia do delito, a confiss\xe3o do acusado se torna prova convincente.")
A.f8h=new B.f(129.24,"Acredita-se tornar essa prova menos suspeita, arrancando a confiss\xe3o do crime pelos tormentos e pelo desespero.")
A.f_w=new B.f(136.52,"E se estabeleceu que a confiss\xe3o n\xe3o basta para condenar o culpado.")
A.faB=new B.f(140.38,"Se esse culpado \xe9 calmo, se fala desembarassadamente, se n\xe3o est\xe1 cercado das formalidades judici\xe1rias e do aparato aterrador dos suplicios.")
A.eLS=new B.f(149.68,"Excluem-se cuidadosamente da instru\xe7\xe3o de um processo, as investiga\xe7\xf5es e as provas que esclarecendo o fato de maneira favorecer o acusado, deviam preju\xedcar as pretens\xf5es")
A.eN8=new B.f(160.16,"do Fisco.")
A.eHf=new B.f(161.16,"E se \xe0s vezes se popam alguns tormentos ocupado, n\xe3o \xe9 nem por piedade para quantas gra\xe7a, nem por indulg\xeancia para com a fraqueza, mas porque")
A.eCp=new B.f(170.3,"as confiss\xf5es obtidas s\xe3o suficientes para os direitos do Fisco, esse \xeddolo que j\xe1 n\xe3o passa de uma quimera e que a mudan\xe7a das circunst\xe2ncias nos")
A.eZx=new B.f(178.82,"torna inconceb\xedvel.")
A.f7k=new B.f(180.62,"O juiz, quando exerce suas fun\xe7\xf5es, n\xe3o \xe9 mais do que o inimigo do culpado.")
A.f5p=new B.f(185.44,"Isto \xe9, de um infeliz curvado ao peso das cadeias, minado pelo sofrimento que os tormentos esperam e que o futuro mais terr\xedvel cerca de horro")
A.eUx=new B.f(194.68,"e de assombro.")
A.eFT=new B.f(196.06,"N\xe3o \xe9 a verdade o que ele procura, quer descobrir-no acusado um culpado, prepara ali armadilhas, parece que tem...")
A.f5V=new B.f(203.34,"Tudo que perder e que tem, se n\xe3o puder convencer o acusado, diminuir a infalibilidade que o homem se arroga em todas as coisas.")
A.f2_=new B.f(211.9,"O ju\xedste tem o poder de determinar por que ind\xedcios se podem carcerar um cidad\xe3o e declarar que esse cidad\xe3o \xe9 culpado antes de poder provar")
A.eSp=new B.f(221.06,"que \xe9 inocente.")
A.eWI=new B.f(222.48,"N\xe3o se parecer\xe1 tal informa\xe7\xe3o com procedimento ofensivo e, e \xe9 isso toda via, a marcha da jurisprud\xeancia criminal, em quase toda Europa, no s\xe9culo de")
A.eFL=new B.f(232.62,"18 em Plena-Luz.")
A.f58=new B.f(234.96,"Mal se conhece nos tribunais o verdadeiro processo das informa\xe7\xf5es.")
A.eBu=new B.f(239.06,"Isto \xe9 a investiga\xe7\xe3o imparcial do fato, prescrito pela raz\xe3o, seguida nas leis militares, empregada mesmo por esses despotas da \xc1sia, nos assuntos que s\xf3 interessam")
A.eBr=new B.f(251.04,"os particulares.")
A.eMd=new B.f(252.42,"Nosso descendente, sem d\xfavida, mais felizes do que n\xf3s, ter\xe3o dificuldade em conceber essa complica\xe7\xe3o torturosa dos mais estranhos absurdos.")
A.eYm=new B.f(261.83,"esse sistema de iniquidades incr\xedveis, que s\xf3 o fil\xf3sofo poder\xe1 julgar poss\xedvel, estudando a natureza do cora\xe7\xe3o.")
A.cjc=w([A.f2X,A.eMP,A.eJh,A.eHU,A.f8l,A.fa3,A.eXy,A.eMk,A.f6O,A.eUy,A.f9s,A.eVn,A.eND,A.eCw,A.eR4,A.eYs,A.fbb,A.eBq,A.eIM,A.f8h,A.f_w,A.faB,A.eLS,A.eN8,A.eHf,A.eCp,A.eZx,A.f7k,A.f5p,A.eUx,A.eFT,A.f5V,A.f2_,A.eSp,A.eWI,A.eFL,A.f58,A.eBu,A.eBr,A.eMd,A.eYm],x.v)
A.f7A=new B.f(0,"\xc9 melhor prevenir os crimes do que ter de punilos, e todo legislador s\xe1bio deve procurar antes impedir o mal do que repar\xe1-lo, pois uma")
A.eKu=new B.f(9.14,"boa legisla\xe7\xe3o n\xe3o \xe9 sen\xe3o a arte de proporcionar aos homens o maior bem-estar poss\xedvel e preserv\xe1-los de todos os sofrimentos que se lhes")
A.eLP=new B.f(18.72,"possam causar, segundo c\xe1lculo dos bens e dos males desta vida.")
A.eWd=new B.f(23.32,"Mas os meios que at\xe9 hoje se empregam s\xe3o em geral insuficientes ou contr\xe1rios ao fim que se prop\xf5e.")
A.f36=new B.f(30.35,"N\xe3o \xe9 poss\xedvel submeter a atividade tumultuosa de uma massa de cidad\xe3os a uma ordem geom\xe9trica que n\xe3o apresente nem regularidade nem confus\xe3o.")
A.f5v=new B.f(40.41,"Embora as leis da natureza sejam sempre simples e sempre constantes, n\xe3o impedem que os planetas se desvien \xe0s vezes dos movimentos habituais.")
A.eYV=new B.f(49.69,"Como poderia um p\xf4es as leis humanas em meio ao choque das paix\xf5es e dos sentimentos opostos da dor e do prazer, impedir que n\xe3o haja")
A.eOR=new B.f(57.97,"alguma perturba\xe7\xe3o e ao algum desarr\xe2ngelo na sociedade.")
A.f5T=new B.f(61.9,"\xc9 essa por\xe9m a que mera dos homens limitados quando tem algum poder.")
A.eCM=new B.f(66.43,"Se se pro\xedben aos cidad\xe3os uma por\xe7\xe3o de atos indiferentes, n\xe3o tendo tais atos nada de nocivo, n\xe3o se previnha os crimes.")
A.f16=new B.f(75.23,"Ao contr\xe1rio, faz-se que surjam novos, porque se mudam arbitrariamente as ideias ordin\xe1rias de v\xedcio e virtude, que toda via se proclamam eternas e mut\xe1veis.")
A.fau=new B.f(86.13,"Al\xe9m disso, a que ficaria o homem reduzido se fosse preciso interdirezer-lhe tudo que pode ser para ele uma ocasi\xe3o de praticar o mal?")
A.eKz=new B.f(95.07,"Seria preciso come\xe7ar por tirar ali o uso dos sentidos.")
A.eQr=new B.f(99.11,"Para o motivo que leva os homens a cometer um crime, h\xe1 mil outros que os levam a\xe7\xf5es indiferentes, que s\xf3 s\xe3o delitos perante as m\xe1s")
A.f1Q=new B.f(107.55,"leis.")
A.eJg=new B.f(108.53,"Ora, quanto mais extender a esfera dos crimes?")
A.eG2=new B.f(111.88,"tanto mais se far\xe1 que sejam cometidos, porque se ver\xe3o os delitos multiplicar-se a medida que os motivos de delitos especificados pelas leis forem mais")
A.eRS=new B.f(121.06,"numerosos, sobretudo se a maioria dessas leis n\xe3o passarem de privil\xe9gios, isto \xe9, de um pequeno n\xfamero de senhores.")
A.eNb=new B.f(129.26,"Querei prevenir os crimes, fazer os leis simples e claras, fazer as amar e esteja na\xe7\xe3o inteira.")
A.f8M=new B.f(136.35,"Prontar marce para defend\xea-las, sem que a minoria de que falamos se preocupe constantemente indestru\xed-las.")
A.f14=new B.f(143.39,"N\xe3o favore\xe7am elas nenhuma classe particular.")
A.eFC=new B.f(146.85,"Protejam igualmente cada membro da sociedade, receias o cidad\xe3o e tremas somente diante delas.")
A.eQM=new B.f(154.71,"O temor que as leis inspiram \xe9 salutar.")
A.eQp=new B.f(157.87,"O temor que os homens inspiram \xe9 uma fonte funesta de crimes.")
A.eMe=new B.f(162.51,"Os homens escravos s\xe3o sempre mais debochados, mais covards, mais cru\xe9is do que os homens livres.")
A.eHp=new B.f(169.45,"Estes investigam as ci\xeancias, ocupam-se com os interesses da na\xe7\xe3o.")
A.eVT=new B.f(174.43,"Vem os objetos sobre um ponto de vista elevado e fazem grandes coisas.")
A.f9b=new B.f(179.43,"Mas os escravos, satisfeitos com os prazeres do momento, procuram no ru\xeddo do deboche uma distra\xe7\xe3o para o aniquilamento em que se vem mergulhados.")
A.f7N=new B.f(189.32,"Toda sua vida est\xe1 cercada de incertezas, e como para eles, os delitos n\xe3o est\xe3o determinados, n\xe3o sabem quais ser\xe3o suas consequ\xeancias, e isso empresta nova")
A.f0J=new B.f(199.96,"for\xe7a a paix\xe3o que os leva a pratic\xe1-los.")
A.eVz=new B.f(202.94,"N\xe3o povo que o clima torne endolente, a incerteza das leis entretenha aumenta a ina\xe7\xe3o e a estupidez.")
A.eB1=new B.f(210.56,"Numa na\xe7\xe3o voluptuosa, mais ativa, as leis incertas fazem que a atividade dos cidad\xe3os se limite a pequenas cabalas e intrigas, surdas que semeiam a desconfian\xe7a.")
A.f0d=new B.f(223.45,"Ent\xe3o, o homem mais prudente \xe9 aquele que sabe melhor de simular e trair.")
A.eIR=new B.f(229.07,"N\xe3o povo forte, corajoso, a incerteza das leis \xe9 for\xe7ada por fim e substituir-se por uma legisla\xe7\xe3o precisa.")
A.eTT=new B.f(237.79,"Isso, por\xe9m, s\xf3 acontece depois de revolu\xe7\xf5es frequentes que conduziram esse povo alternativamente da liberdade \xe0 escravid\xe3o e da escravid\xe3o \xe0 liberdade.")
A.eC7=new B.f(249.73,"Quereis prevenir os crimes?")
A.eIo=new B.f(251.85,"Marcha a liberdade acompanhada das luzes.")
A.eJ8=new B.f(255.13,"Se as ci\xeancias produzem alguns males, \xe9 quando est\xe3o pouco difundidas, mas a medida que se estendem, as vantagens que trazem se tornam maiores.")
A.f3g=new B.f(265.31,"O impostor ouzado, que n\xe3o pode ser um homem vulgar, faz se adorar por um povo ignorante e s\xf3 \xe9 o objeto de desprezo para uma")
A.eGt=new B.f(273.79,"na\xe7\xe3o esclarecida.")
A.eVy=new B.f(275.34,"O homem instru\xeddo sabe comparar os objetos, consider\xe1-los sob diversos pontos de vista e modificar os pr\xf3prios sentimentos pelos dos outros, porque v\xea nos seus")
A.ePV=new B.f(286,"semelhantes os mesmos desejos e as mesmas avers\xf5es que agem sobre o seu cora\xe7\xe3o.")
A.f01=new B.f(291.88,"se prodigalizar desluzes ao povo, a ignor\xe2ncia cal\xfania desaparecer\xe3o diante delas.")
A.eTI=new B.f(298.78,"A autoridade injusta tremera, s\xf3 as leis permanecer\xe3o inabal\xe1veis, todo poderosas, e o homem esclarecido amar\xe1 uma constitui\xe7\xe3o cujas vantagens s\xe3o evidentes,")
A.f0a=new B.f(311.1,"uma vez conhecidos dispositivos e que d\xe1 base s\xf3lidas a seguran\xe7a p\xfablica.")
A.eTW=new B.f(317.16,"Poder\xe1 ele lamentar essa in\xfatil part\xedcula de liberdade de que se privou se acomparar com a soma de todas as outras liberdades que os seus concidad\xe3os")
A.f34=new B.f(327.64,"li sacrificaram e se pensar que, sem as leis, estes \xfaltimos poderiam armar-se e unir-se contra ele?")
A.eEi=new B.f(335.72,"Dotado de uma alma sens\xedvel, verifica-se que, sob boas leis, o homem s\xf3 perdeu a funesta liberdade de praticar o mal, for\xe7ado a bem-de")
A.f_o=new B.f(346.24,"-zero trono e o soberano que s\xf3 ocupa para proteger.")
A.f2P=new B.f(350.38,"N\xe3o \xe9 verdade que a ci\xeancia sejam nocivas \xe0 humanidade.")
A.f0O=new B.f(354.66,"Se \xe0s vezes deram mal resultados, \xe9 que o mal era inevit\xe1vel.")
A.f4J=new B.f(359.54,"Multiplicando se os homens sobre a superf\xedcie da Terra, viram-se na Serra Guerra, algumas artes grosseiras e as primeiras leis, que n\xe3o eram se n\xe3o")
A.f8q=new B.f(369.24,"conven\xe7\xf5es moment\xe2neas e que pereciam com a necessidade passageira que as produzia.")
A.eEo=new B.f(375.4,"Foi ent\xe3o que a filosofia come\xe7ou a aparecer.")
A.eTs=new B.f(378.52,"Se os primeiros princ\xedpios foram pouco numerosos e sabiamente escolhidos, porque a prigissa e a pouca sagacidade dos primeiros homens, os preservam de muitos erros.")
A.eC1=new B.f(389.78,"Mais multiplicadas \xe0s necessidades, juntamente com a esp\xe9cie humana, foram necess\xe1rias impress\xf5es mais fortes e mais dur\xe1veis para impedir as voltas frequentes e cada dia mais")
A.eM7=new B.f(401.44,"funestas ao estado selvagem.")
A.eK2=new B.f(403.64,"Foram pois um grande bem para a humanidade, digo um grande bem sobre o aspecto pol\xedtico, os primeiros erros religiosos que povoaram o universo de falsas")
A.eFz=new B.f(414.18,"divindades e que inventaram o mundo invis\xedvel de esp\xedritos encarregados de governar a Terra.")
A.f74=new B.f(420.74,"Foram bem feitores do g\xeanero humano, esses homens audaciosos que usaram enganar seus semelhantes para servilos e que arrastaram a ignor\xe2ncia temerosa ao p\xe9 dos altares.")
A.eWT=new B.f(432.75,"apresentando aos homens objetos fora do alcance dos sentidos, interessaram-nos na investiga\xe7\xe3o desses objetos, que fugiam de antes deles a medida que os julgavam mais")
A.eAo=new B.f(443.93,"pr\xf3ximos, for\xe7aram-nos a respeitar o que n\xe3o conheciam bem e souberam concentrar para, se fim, que os impressionava fortemente, Todas as paix\xf5es que usam agitavam,")
A.f8a=new B.f(456.16,"tal foi a sorte de todas as na\xe7\xf5es que se formaram da reuni\xe3o de diferentes povoa\xe7\xf5es selvagens.")
A.eKe=new B.f(462.52,"Foi a \xe9poca da forma\xe7\xe3o das grandes sociedades, e as ideias religiosas foram sem d\xfavida o \xfanico la\xe7o que pode obrigar os homens a viverem constantemente")
A.eVh=new B.f(472.76,"sobre leis.")
A.eCo=new B.f(474.01,"N\xe3o falo desse povo que Deus escolheu.")
A.eVs=new B.f(476.69,"Os milagres mais extraordin\xe1rios e os favores mais assinalados que o c\xe9u lhe prodigalizou substituiram a pol\xedtica humana.")
A.eNd=new B.f(484.93,"Mas como os erros podem subdividir-se ao infinito, as falsas ci\xeancias que tais erros produziram fizeram dos homens uma multid\xe3o fan\xe1tica de segos, perdidos no")
A.f8b=new B.f(496.05,"labirinto em que se encerraram e prestes achocar-se a cada passo.")
A.fbt=new B.f(501.08,"Ent\xe3o, alguns fil\xf3sofos sens\xedveis lamentaram o antigo estado selvagem e foi nessa primeira \xe9poca que os conhecimentos ou antes, as opini\xf5es, tornaram-se funestros a humanidade.")
A.f2h=new B.f(514.5,"Pode considerar-se como uma \xe9poca mais ou menos semelhante o momento terr\xedvel em que \xe9 preciso passar do erro \xe0 verdade, das trevas \xe0 luz.")
A.eKP=new B.f(524.88,"O choque terr\xedvel dos preconceitos \xfateis \xe9 um pequeno n\xfamero de homens poderosos contra as verdades vantajosas para multid\xe3o fraca e a fermenta\xe7\xe3o de todas as")
A.eXh=new B.f(535.96,"paix\xf5es sublevadas causam males infinitos aos infelizes humanos.")
A.eNE=new B.f(541.07,"Percorrendo a hist\xf3ria, cujos principais acontecimentos, ap\xf3s certos intervalos, se reproduzem quase sempre, detenhamos-nos na passagem perigosa, mais indispens\xe1vel,")
A.eJa=new B.f(553.51,"da ignor\xe2ncia \xe0 filosofia, e portanto, da escravid\xe3o \xe0 liberdade.")
A.f6c=new B.f(559.13,"E veremos quantas vezes...")
A.eRf=new B.f(560.99,"Uma gera\xe7\xe3o inteira \xe9 sacrificada a felicidade da que deve suceder-lhe.")
A.f6T=new B.f(566.05,"Quando por\xe9m, a calma est\xe1 restabelescida, quando j\xe1 est\xe1 extinto em s\xeandico, as flamas purificaram a na\xe7\xe3o, livrando a dos males que alprimiam, a verdade que")
A.eQy=new B.f(576.97,"primeiro se arrastava com lente d\xe3o, precipito os passos, senta-se nos tronos ao lado dos marcas e, por fim, nas asembleias das na\xe7\xf5es, sobretudo nas")
A.eBa=new B.f(587.67,"rep\xfablicas, obt\xe9m culto e autares, poder-se acreditar, ent\xe3o, que as luzes que esclarecem a multid\xe3o s\xe3o mais perigosas do que as trevas.")
A.eOQ=new B.f(598.19,"E que fil\xf3sofo se persuadir\xe1 de que o conhecimento exato das rela\xe7\xf5es que unem os objetos entre si possa ser funn\xe9sseto a humanidade?")
A.eDS=new B.f(606.6,"Se o semisabeire \xe9 mais perigoso do que a ignor\xe2ncia cega, porque aos males que produz a ignor\xe2ncia acrescenta endos erros inumer\xe1veis que resultam inevitablemente de")
A.fat=new B.f(617.74,"uma vis\xe3o limitada a quem dos limites da verdade, sem d\xfavida o d\xe3o mais precioso que...")
A.fb7=new B.f(624.16,"Que um soberano pode considera a na\xe7\xe3o e, assim mesmo, \xe9 confiar o dep\xf3sito sagrado das leis a um homem esclarecido.")
A.eXK=new B.f(632.02,"Acustumado a ver a verdade sem temela, acima dessa necessidade geral do sufragem p\xfablicos, necessidade que nunca est\xe1 satisfeita e que t\xe3o frequentemente faz sucumbir a")
A.eLp=new B.f(643.3,"virtude, abituado a tudo considerar sobre os pontos de vista mais elevados, ele v\xea a na\xe7\xe3o como uma fam\xedlia, os seus considerad\xe3os como irm\xe3os, e a")
A.f0y=new B.f(653.24,"descanada T\xe2ncia que separa os grandes do povo, ele parece tanto menor quanto o sabe envolver com olhar maior massa de homens.")
A.eMO=new B.f(660.96,"O s\xe1bio tem necessidades interesses que o v\xfago desconhece.")
A.eJy=new B.f(664.98,"\xc9 para ele uma necessidade n\xe3o desmentir.")
A.eWb=new B.f(667.88,"Em sua conduta p\xfablica, os princ\xedpios que estabeleceu nos seus escritos e o h\xe1bito que adquiriu de amar a verdade por si mesma.")
A.fa5=new B.f(676.14,"Tais homens fariam a felicidade de uma na\xe7\xe3o, mas para tornar essa felicidade dur\xe1vel \xe9 preciso que boas leis aumentem de tal f\xf3rmulo n\xfamero do s\xe1bios")
A.eRl=new B.f(686.16,"que quase j\xe1 n\xe3o seja poss\xedvel fazer uma escolher r\xf4nia.")
A.f_N=new B.f(690.04,"Outro meio de prevenir os delitos \xe9 afastar do santu\xe1rio das leis a pr\xf3pria sombra da corrup\xe7\xe3o, interessando os magistrados em conservarem toda a sua pureza")
A.eAy=new B.f(700.94,"o dep\xf3sito que a na\xe7\xe3o lhes confia.")
A.eMi=new B.f(703.9,"Quanto mais numerosos forem os tribunais, tanto menos se poder\xe1 temer que violem as leis, porque entre v\xe1rios homens que se observam mutuamente, a vantagem de")
A.eJo=new B.f(714.66,"aumentar a autoridade comum \xe9 tanto menor quanto menor a parcela de autoridade de cada um, e muito pouco consider\xe1vel para contrabalan\xe7ar os perigos da empresa.")
A.eDP=new B.f(725.34,"Se o soberano d\xe1 muito aparato, pompa e autoridade, a magistratura, se ao mesmo tempo fecha todo acesso aos lamentos justos ou mal fundados do fraco")
A.eDX=new B.f(736.52,"que se julgo oprimido, se acostuma os s\xfaditos a temperos magistrados mais do que as leis, aumentar\xe1 sem d\xfavida o poder dos ju\xedzes, mas somente a")
A.eTy=new B.f(747.26,"custa da seguran\xe7a p\xfablica e particular.")
A.eOr=new B.f(750.51,"podem ainda prevenir seus crimes, recompensando a virtude, e pode se observar que as leis atuais de todas as na\xe7\xf5es guardam a esse respeito um profundo")
A.f1h=new B.f(761.09,"sil\xeancio.")
A.f87=new B.f(762.29,"Se os pr\xeamios propostos pelas academias, aos autores das descobertas \xfateis, alargaram os conhecimentos e aumentaram um n\xfamero dos bons livros, imag\xednice que recompensas concedidas por")
A.eD4=new B.f(775.23,"um monarca bem-feitor n\xe3o multiplicariam tamb\xe9m as a\xe7\xf5es virtuosas.")
A.eGl=new B.f(780.16,"A moeda da honra, distribu\xedda com sabedoria, jamais se esgota e produz sempre bons frutos.")
A.f3l=new B.f(787.34,"Afim, o meio mais seguro, mas ao mesmo tempo, mais dif\xedcil de tornar os homens menos inclinados a praticar o mal \xe9 a perfei\xe7oar a a")
A.eV4=new B.f(796,"educa\xe7\xe3o.")
A.eZu=new B.f(797.18,"O assunto \xe9 vasto demais para entrar nos limites que me prescrevi.")
A.faM=new B.f(801.26,"ouso por\xe9m dizer que est\xe1 t\xe3o estreitamente ligado com a natureza do governo, que ser\xe1 apenas um campo est\xe9reo e cultivado somente por um pequeno n\xfamero")
A.f22=new B.f(811.42,"de s\xe1bios, at\xe9 chegarem os s\xe9culos ainda distantes, em que as leis n\xe3o ter\xe3o outro fim se n\xe3o a felicidade.")
A.eRz=new B.f(819.26,"P\xfablica.")
A.eC9=new B.f(820.84,"Um grande homem que esclarece os seus semelhantes e que, apurestes perseguido, desenvolveu as m\xe1ximas principais de uma educa\xe7\xe3o verdadeiramente \xfatil.")
A.f4g=new B.f(831.18,"Fez ver que ela consistia bem menos na multid\xe3o confusa dos objetos que se apresentam as crian\xe7as do que na escolha e na precis\xe3o com as")
A.eVQ=new B.f(841.64,"quais se lhes exp\xf5em.")
A.eE4=new B.f(843.52,"Provoque \xe9 preciso substituir as c\xf3pias pelos originais nos fen\xf4menos morais ou f\xedsicos que o acaso ou habilidade do mestre oferece ao esp\xedrito do aluno.")
A.eBF=new B.f(854.59,"Em sino a conduzir as crian\xe7as \xe0 virtude, peristrada a f\xe1cil do sentimento, a fastalas do mal pela for\xe7a invenc\xedvel de necessidade e dos inconvenientes que")
A.f41=new B.f(866.25,"seguem a ma\xe7\xe3o.")
A.ePW=new B.f(868.01,"Demostrou que o m\xe9todo incerto da autoridade imperiosa deveria ser abandonado, pois s\xf3 produz uma obedi\xeancia hip\xf3crita e passageira.")
A.ckA=w([A.f7A,A.eKu,A.eLP,A.eWd,A.f36,A.f5v,A.eYV,A.eOR,A.f5T,A.eCM,A.f16,A.fau,A.eKz,A.eQr,A.f1Q,A.eJg,A.eG2,A.eRS,A.eNb,A.f8M,A.f14,A.eFC,A.eQM,A.eQp,A.eMe,A.eHp,A.eVT,A.f9b,A.f7N,A.f0J,A.eVz,A.eB1,A.f0d,A.eIR,A.eTT,A.eC7,A.eIo,A.eJ8,A.f3g,A.eGt,A.eVy,A.ePV,A.f01,A.eTI,A.f0a,A.eTW,A.f34,A.eEi,A.f_o,A.f2P,A.f0O,A.f4J,A.f8q,A.eEo,A.eTs,A.eC1,A.eM7,A.eK2,A.eFz,A.f74,A.eWT,A.eAo,A.f8a,A.eKe,A.eVh,A.eCo,A.eVs,A.eNd,A.f8b,A.fbt,A.f2h,A.eKP,A.eXh,A.eNE,A.eJa,A.f6c,A.eRf,A.f6T,A.eQy,A.eBa,A.eOQ,A.eDS,A.fat,A.fb7,A.eXK,A.eLp,A.f0y,A.eMO,A.eJy,A.eWb,A.fa5,A.eRl,A.f_N,A.eAy,A.eMi,A.eJo,A.eDP,A.eDX,A.eTy,A.eOr,A.f1h,A.f87,A.eD4,A.eGl,A.f3l,A.eV4,A.eZu,A.faM,A.f22,A.eRz,A.eC9,A.f4g,A.eVQ,A.eE4,A.eBF,A.f41,A.ePW],x.v)
A.eFA=new B.f(0,"Detudo o que acaba de ser exposto pode deduzir-se um teorema geral util\xedssimo, mas conforme ao uso, que \xe9 o legislador ordin\xe1rio das na\xe7\xf5es.")
A.f6B=new B.f(10.76,"\xc9 que, para n\xe3o ser um ato de viol\xeancia contra o cidad\xe3o, a pena deve ser essencialmente p\xfablica, pronta, necess\xe1ria, a menor das penas aplic\xe1veis nas")
A.eRo=new B.f(21.04,"circunst\xe2ncias dadas, proporcionada ao delito e determinada pela lei.")
A.cmG=w([A.eFA,A.f6B,A.eRo],x.v)
A.eNw=new B.f(0,"Respostas \xe0s notas e observa\xe7\xf5es de um fr\xe1gio dominicano sobre o livro dos delitos e das penas.")
A.f84=new B.f(7.48,"Essas notas e observa\xe7\xf5es n\xe3o passam de uma cole\xe7\xe3o de inj\xfarias contra o autor do livro, dos delitos e das penas, que \xe9 chamado fan\xe1tico, impostor,")
A.eQ6=new B.f(18.16,"escritor, falso e perigoso, sat\xedrico desenfreado, ser do tordo p\xfablico, \xe9 acusado de destilar o feo mais amargo, de juntar a contradi\xe7\xf5es vergonhosas,")
A.f3m=new B.f(30.4,"os tra\xe7os p\xe9rfidos e ocultos da dissimula\xe7\xe3o e de ser obscuro por perversidade.")
A.f_U=new B.f(37,"O cr\xedtico pode estar certo de que n\xe3o responderia as personalidades.")
A.eI8=new B.f(41.88,"Representa ele o meu livro como uma obra horr\xedvel, virulenta e de uma licen\xe7a venenosa, infame, impia.")
A.eP7=new B.f(50.14,"encontra nele blasf\xeamias impudentes, insolentes ironias, pilheres indecentes, sutilesas perigosas, motejos escandalosos, cal\xfanias grosseiras.")
A.eQ1=new B.f(61.92,"A religi\xe3o e o respeito devido aos soberanos s\xe3o pretexto para duas das mais graves acusa\xe7\xf5es que se acham nessas notas e observa\xe7\xf5es.")
A.f4j=new B.f(71.34,"Ser\xe3o estas as \xfanicas as quais me julgaria e obrigado a responder.")
A.eQb=new B.f(75.76,"Comecemos pela primeira.")
A.f7d=new B.f(78.09,"a acusa\xe7\xe3o de impiedade.")
A.eJ4=new B.f(80.71,"1.")
A.f9V=new B.f(81.41,"O autor do livro dos delitos e das penas n\xe3o conhece essa justi\xe7a que tem origem no legislador eterno, que tudo veio prever.")
A.eFs=new B.f(90.63,"Eis mais ou menos o psilogismo do autor das notas.")
A.fad=new B.f(93.89,"O autor do livro dos delitos n\xe3o aprova que a interpreta\xe7\xe3o da lei dependa da vontade e do capricho de um juiz.")
A.eIP=new B.f(101.64,"Ora, aquele que n\xe3o quer confiar a interpreta\xe7\xe3o da lei \xe0 vontade e aos caprichos de um juiz n\xe3o crena uma justi\xe7a emanada de Deus.")
A.fa1=new B.f(110.88,"O autor n\xe3o admibe depois uma justi\xe7a puramente divina.")
A.eGr=new B.f(115.26,"2.")
A.eTU=new B.f(116.38,"Segundo o autor do livro dos delitos e das penas, a Escritura Santa s\xf3 cont\xe9m posturas.")
A.eMY=new B.f(122.64,"Em toda obra dos delitos e das penas, s\xf3 se trata da Escritura Santa uma \xfanica vez.")
A.eF5=new B.f(128.48,"\xc9 quando a prop\xf3sito dos erros religiosos no cap\xedtulo 41.")
A.eWm=new B.f(133.2,"Eu disse que n\xe3o falava desse povo eleito de Deus, para o qual os milagres mais extraordin\xe1rios e as gra\xe7as mais acinaladas substituiram a pol\xedtica humana.")
A.f1R=new B.f(143.88,"3.")
A.eO9=new B.f(144.81,"Toda a gente sensata encontrou no autor do livro dos delitos e das penas, um inimigo do cristianismo, uma homem e um mal-fil\xf3zofo.")
A.eXZ=new B.f(154.03,"Pouco me importa parecer ao meu cr\xedtico, bom ou mal-fil\xf3zofo.")
A.eGX=new B.f(158.53,"Os que me conhecem asseguram que n\xe3o sou uma homem.")
A.f_m=new B.f(162.12,"Serem t\xe3o inimigo do cristianismo quando insisto para que a tranquilidade dos templos seja segurada sobre a prote\xe7\xe3o do governo, e quando digo ao falar da")
A.eCQ=new B.f(171.7,"sorte das grandes verdades, que a revela\xe7\xe3o \xe9 a \xfanica que se conservou em sua pureza, em meio as nuvens tenebrosas com que o erro envolver")
A.f3Z=new B.f(180.76,"o universo durante tantos s\xe9culos.")
A.eDu=new B.f(183.36,"Quatro.")
A.eJX=new B.f(184.42,"O autor do livro dos delitos e das penas fala da religi\xe3o como se se tratasse de uma simples m\xe1xima pol\xedtica.")
A.eHa=new B.f(191.58,"O autor do livro dos delitos e das penas chama a religi\xe3o um don sagrado do c\xe9u.")
A.f8m=new B.f(197.48,"Ser\xe1 prov\xe1vel que ele trate como simples m\xe1xima pol\xedtica o que ele parece um don sagrado do c\xe9u?")
A.eT5=new B.f(204.02,"5.")
A.eN_=new B.f(205.02,"O autor \xe9 inimigo declarado do ser supremo.")
A.eAt=new B.f(208.16,"Pesso de todo meu cora\xe7\xe3o que esse ser supremo perdoe a todos os que me ofendem.")
A.eV3=new B.f(213.54,"6.")
A.eGv=new B.f(214.38,"Se o cristianismo causou algumas desgra\xe7as e alguns mortic\xedneos, eles ageram e silenciam sobre os bens e as vantagens que a luz do Evangelho espalhou sobre")
A.eIS=new B.f(224.18,"todo o g\xeanero humano.")
A.eMN=new B.f(225.9,"N\xe3o se encontrar\xe1 um \xfanico lugar no meu livro que fa\xe7a mens\xe3o aos males causados pelo Evangelho.")
A.eV2=new B.f(232.16,"N\xe3o se tem mesmo um sofato que com isso se relacione.")
A.eRE=new B.f(236.18,"Sete.")
A.eB8=new B.f(237.47,"O autor profere uma blasf\xeamia contra os ministros da religi\xe3o ao dizer que suas m\xe3os sujaram-se de sangue humano.")
A.eHI=new B.f(245.88,"Todos os que escreveram a hist\xf3ria deixe Carlos Magno, 24 at\xe9 o t\xe3o grande, 25, e mesmo depois desse pr\xedncipe, preferiram muitas vezes a mesma blasf\xeamia.")
A.eCW=new B.f(258.22,"Ignorar-se a que durante tr\xeas s\xe9culos o clero, os abades e bispos n\xe3o tiveram escrupulo algum em marchar para a guerra.")
A.eV9=new B.f(266.76,"E n\xe3o ser\xe1 o caso de dizer, sem blasfemar, que os eclesiasicos que se achavam no meio das batalhas e que participaram da carnaficina, Sujavam as")
A.eWj=new B.f(276.03,"m\xe3os de sangue humano?")
A.f5b=new B.f(278.04,"8.")
A.eGE=new B.f(278.98,"Os prelados da igreja cat\xf3lica, t\xe3o recomend\xe1veis por sua do sura e sua humanidade, passam no livro dos delitos e das penas, por ser os autores")
A.f2A=new B.f(288.62,"de suplicios t\xe3o barbaros quanto in\xfateis.")
A.eZA=new B.f(291.86,"N\xe3o tenho culpa de ser obrigado a repetir mais de uma vez a mesma coisa.")
A.eYp=new B.f(296.46,"N\xe3o se citar\xe1 na minha obra uma s\xf3 frase que diga que os prelados inventaram suplicios.")
A.faR=new B.f(302.17,"9.")
A.f4v=new B.f(303.31,"A heresia n\xe3o pode chamar-se crime de lesama gestade divina, segundo o autor do livro dos delitos e das penas.")
A.eYg=new B.f(311.07,"N\xe3o h\xe1 em todo o meu livro uma palavra que possa dar lugar a tal imputa\xe7\xe3o.")
A.f_y=new B.f(316.23,"prop\xf3s me apenas tratar dos delitos e das penas e n\xe3o dos pecados.")
A.eTJ=new B.f(321.15,"Eu disse, falando do crime de Lesama de Estado, que somente a ignor\xe2ncia e a tirania que confundem as palavras e as ideias mais claras, podem")
A.eAO=new B.f(330.39,"chamar por esse nome e punir como tais, com o \xfaltimo suplicio, delitos de natureza diferente.")
A.eOG=new B.f(337.39,"O cr\xedtico talvez ignore quanto se abusa da palavra lesa magestade nos tempos de tirania e de ignor\xe2ncia, aplicando-a a delitos de g\xeanero enteramente diverso,")
A.eLn=new B.f(348.31,"pois n\xe3o conduziam imediatamente a destrui\xe7\xe3o da sociedade.")
A.eTG=new B.f(352.27,"Consulte a lei dos imperadores graciano, 26, Valentiniano, 27 e Teod\xf3zio, 28.")
A.eWU=new B.f(359.99,"Observe como s\xe3o considerados criminosos de Les Amagestade aqueles que usam duvidar da bondade da escolha do imperador, quando este conferiria algum emprego.")
A.eLL=new B.f(370.51,"Uma outra lei de Valentinano, de Teod\xf3zio e de Arcasio, 29, ensinar-lhe a que os moedeiros falsos tamb\xe9m eram criminosos de Lesama Gestade.")
A.f8e=new B.f(381.39,"Era preciso um decreto do Senado para livrar da acusa\xe7\xe3o de Lesama Gestade aquele que tivesse fundido est\xe1tua dos imperadores, embora velhas e mutiladas.")
A.f0C=new B.f(391.8,"Somente depois de um editor dos imperadores, Severo, 30 e Antonino, \xe9 que se deixou de intentar a a\xe7\xe3o de L\xe9sa Magestade contra os que vendiam")
A.eWH=new B.f(400.92,"as est\xe1tos dos imperadores.")
A.eMl=new B.f(402.98,"E esses pr\xedncipes baixaram um decreto que proibia persegui\xe7\xe3o por esse crime daqueles que a caso tivessem lan\xe7ado uma pedra contra a est\xe1tua de um imperador.")
A.f17=new B.f(413.1,"Domingciano, 31, condenou a morte uma dama romana por se ter despido diante de sua est\xe1tua.")
A.eDJ=new B.f(419.94,"Tib\xe9rio, 32, mandou matar como criminoso de Lesama Gestade, um cidad\xe3o que vendeu uma casa em que se achava est\xe1tua do imperador.")
A.eJV=new B.f(429.27,"Em s\xe9culos menos distantes do nosso, ver\xe1 Henrique VIII, 33, abusar de tal modo das leis que fez perecer por um supli\xe7o infame, o duque de")
A.f2U=new B.f(439.31,"Norfolk, sob pretesto de crime de Lesama Gestade, porque ele juntar as armas da Inglaterra, \xe0s de sua fam\xedlia.")
A.eCc=new B.f(446.83,"Esse monarca chegou a declarar culpado do mesmo crime, Quem quer que eu usasse prever a morte do pr\xedncipe?")
A.eKR=new B.f(453.65,"Da\xed resultou que, na sua \xfaltima moleste, os seus m\xe9dicos recusaram a divertilo do perigo em que se achava.")
A.eXu=new B.f(460.59,"10.")
A.eH5=new B.f(461.55,"Segundo o autor do livro dos delitos e das penas, os heredis anatematizados pela igreja e proscritos pelos pr\xedncipes s\xe3o v\xedtimas de uma palavra.")
A.eTB=new B.f(471.8,"Todas essas interpreta\xe7\xf5es s\xe3o for\xe7adas.")
A.eH2=new B.f(474.8,"Limitem-me a falar do crime de Lesama Gestade Humana, e a palavra Lesama Gestade serviu muitas vezes de pretexta a tirania, sobretudo ao tempo dos")
A.eUt=new B.f(484.98,"imperadores romanos.")
A.eNX=new B.f(486.68,"Toda a\xe7\xe3o que tivesse a desgra\xe7a de desagradar-les, tornava-se logo um crime de Lesama Gestade.")
A.f0z=new B.f(493.3,"Suet\xf4nio 34 diz que o crime de Lesama Gestade era o del\xedto dos que n\xe3o tinham cometido o del\xedto algum.")
A.eWl=new B.f(500.79,"Se eu disse que a ignor\xe2ncia tirania deram esse nome a delitos de natureza diferente e tornaram os homens v\xedtimas de uma palavra, n\xe3o fiz-se")
A.eXa=new B.f(510.19,"n\xe3o falar segundo a hist\xf3ria.")
A.f4q=new B.f(512.55,"11 N\xe3o ser\xe1 o morrivel blasf\xeamia sustentar com o autor do livro dos delitos e das penas, que a eloqu\xeancia, a declama\xe7\xe3o e as mais sublims")
A.f2r=new B.f(522.93,"verdades s\xe3o um freio demasiado fraco para reter por muito tempo as paix\xf5es humanas?")
A.eF4=new B.f(529.33,"N\xe3o penso que a acusa\xe7\xe3o e f\xeamea recaia sobre o que eu disse da eloqu\xeancia e da declama\xe7\xe3o.")
A.eLa=new B.f(535.66,"O acusador que este certo referir se a insufici\xeancia que eu atribu o as mais sublims verdades.")
A.eP5=new B.f(543.44,"Pergunte-lhe-se julga que na It\xe1lia se conhecem essas sublims verdades, isto \xe9, as da f\xe9, sem d\xfavida responder-me-\xe1 que sim, mas serviram")
A.eVx=new B.f(553.78,"-tais verdades de freio as paix\xf5es humanas na It\xe1lia.")
A.eMt=new B.f(557.59,"Todos os oradores sacros, todos os ju\xedzes, todos os homens, numa palavra, assegurar-me a um contr\xe1rio.")
A.eIN=new B.f(564.97,"\xc9 um fato, pois, que as sublims verdade s\xe3o, para as paix\xf5es humanas, um freio que as n\xe3o-refreia, ou que logo se parte.")
A.fa0=new B.f(573.91,"E enquanto o ver num pa\xeds cat\xf3lico, ju\xedzes criminosos, pris\xf5es e castigos, estar\xe1 aprovada a insufici\xeancia das sublims verdadeis.")
A.fa4=new B.f(583.51,"12.")
A.eFS=new B.f(584.44,"O autor do livro, dos delitos e das penas escreve imposturas sacr\xedlegas contra a Inquisi\xe7\xe3o.")
A.eHo=new B.f(591.06,"Meu livro n\xe3o faz nenhuma mens\xe3o, nem direta, nem direta, da Inquisi\xe7\xe3o.")
A.eVe=new B.f(596.48,"Pergunto por\xe9m ao meu acusador, se lhe parece bem conforme ao esp\xedrito da igreja a condena\xe7\xe3o de homens amorte nas fogueiras.")
A.f6g=new B.f(605.23,"N\xe3o \xe9 doceio mesmo de Roma, sob os olhos do vig\xe1rio de Jesus Cristo, na capital da religi\xe3o cat\xf3lica que se cumprem hoje para com protestantes")
A.eVi=new B.f(615.69,"de qualquer na\xe7\xe3o todos os deveres de humanidade e hospitalidade?")
A.eWA=new B.f(620.67,"Os \xfaltimos papas e sobretudo o atual receberam e recebem com a maior bondade os ingleses, os holandeses e os rusos.")
A.f1K=new B.f(630.15,"Esses povos, de seitas e religi\xf5es diferentes, t\xeam em Roma toda liberdade pass\xedvel e ningu\xe9m est\xe1 mais certo do que eles de Gosa Aralida prote\xe7\xe3o das")
A.eCT=new B.f(641.65,"leis e do governo.")
A.eIV=new B.f(643.39,"13.")
A.fal=new B.f(644.49,"O autor do livro dos delitos e das penas representa sob cores odiosas, as ordens religiosas e sobretudo os frades.")
A.eU5=new B.f(654.22,"Seria dif\xedcil citar um s\xf3 lugar do meu livro que fa\xe7a a mens\xe3o de ordens religiosas ou de frades, a menos que se interprete arbitrariamente o")
A.ePi=new B.f(664.52,"cap\xedtulo em que falo da ociosidade.")
A.f8i=new B.f(667.42,"14.")
A.eTO=new B.f(668.51,"O autor do livro dos delitos e das penas \xe9 um desses escritores \xedmpios para os quais os eclesi\xe1sticos n\xe3o passam de charlat\xe3s, os monarcas de")
A.eJf=new B.f(678.55,"tiranos, os santos de fan\xe1ticos, a religi\xe3o de impostura e que nem mesmo respeitam a majestade do criador contra o qual vomitam blasf\xeamias e de ondas.")
A.eXv=new B.f(690.73,"Passemos as acusa\xe7\xf5es de sedi\xe7\xe3o.")
A.eTL=new B.f(693.15,"2.")
A.eQB=new B.f(693.93,"Acusa\xe7\xf5es de sedi\xe7\xe3o I.")
A.eKa=new B.f(696.11,"Ao autor do livro dos delitos e das penas, considera todos os pr\xedncipes e todos os soberanos do s\xe9culo, como tiranos cru\xe9is.")
A.f4l=new B.f(704.83,"Sou uma vez falei no meu livro dos soberanos e dos pr\xedncipes que reenam atualmente na Europa.")
A.eY6=new B.f(710.41,"E \xe9 isso que digo, feliz o g\xeanero humano, se pela primeira vez receber-se leis, hoje que vemos elevados nos tronos da Europa, etc.")
A.f5m=new B.f(720.87,"Ver o fim do cap\xedtulo 16.")
A.eAn=new B.f(723.03,"2.")
A.eCj=new B.f(724.19,"Abre a\xe7as n\xe3o podem deixar espantar a confian\xe7a e a liberdade com que o autor do livro dos delitos e das penas se volta furioso contra")
A.eW5=new B.f(732.49,"o soberano e os eclesiascicos.")
A.eSj=new B.f(734.91,"A confian\xe7a e a liberdade n\xe3o s\xe3o mal, que ambula de simpliciter, ambula de confid\xeancia, que outem de prava-te via suas manifestos h\xe9riti.")
A.eTj=new B.f(744.87,"35.")
A.eKn=new B.f(746.15,"Aprovei no s\xfadito certo esp\xedrito de independ\xeancia foi na medida que se submetecem as leis e fossem respeitosos para com os primeiros magistrados.")
A.f2R=new B.f(755.83,"desejo mesmo que os homens n\xe3o tendo que temer a escravid\xe3o, mas, usando de sua liberdade sobre a prote\xe7\xe3o das leis, se tornam soldados intr\xe9pidos, defensores")
A.fb8=new B.f(767.23,"da patria e do trono, se dad\xe3os virtuosos e magistrados incorrupt\xedveis, que levem ao p\xe9 do trono os tributos e o amor de todas as ordens")
A.eYF=new B.f(778.15,"da na\xe7\xe3o, e que espalhem nas cabanas a seguran\xe7a e a esperan\xe7a de uma sorte cada vez mais doce.")
A.eTc=new B.f(785.32,"J\xe1 n\xe3o estamos no s\xe9culo de Cal\xedgula, 36, de Nero, 37, de Eliog\xe1balo, 38.")
A.eRk=new B.f(793.58,"E o cr\xedtico faz muito pouca justi\xe7a aos pr\xedncipes reinantes, acreditando que os meus princ\xedpios possam ofend\xea-los, tr\xeas.")
A.eR0=new B.f(802.41,"O autor do livro dos delitos e das penas sustenta que o interesse do particular supera-o de toda a sociedade em geral, ou dos que")
A.eTo=new B.f(811.11,"representam.")
A.eZH=new B.f(812.41,"Se houvesse t\xe3o absurdo no livro dos delitos e das penas, n\xe3o creio que o meu advers\xe1rio tivesse feito um livro de 191 p\xe1ginas para refut\xe1")
A.eZL=new B.f(822.59,"-lo.")
A.f8K=new B.f(823.19,"Quatro.")
A.eX2=new B.f(824.23,"O autor do livro dos delitos e das penas contesta ao soberano o direito de punir com a morte.")
A.f4B=new B.f(831.23,"Como n\xe3o se trata aqui, nem de religi\xe3o, nem de governo, mas somente da justesa de um racioc\xednio, meu acusador tem toda a liberdade de julgar")
A.eNO=new B.f(840.67,"o que quiser.")
A.f8E=new B.f(841.93,"Reduz o meu si logismo desta forma.")
A.eQs=new B.f(844.41,"N\xe3o se deve infligir a pena de morte, se esta n\xe3o \xe9 verdadeiramente \xfatil e necess\xe1ria, mas a pena de morte n\xe3o \xe9 necess\xe1ria nem verdadeiramente")
A.eY9=new B.f(853.53,"\xfatil, n\xe3o deve p\xf4s infligir se a pena de morte.")
A.faw=new B.f(857.34,"N\xe3o \xe9 este lugar para uma descerta\xe7\xe3o sobre os direitos do soberano.")
A.f5u=new B.f(861.94,"O cr\xedtico n\xe3o querer\xe1 certamente sustentar que se devem fligir a pena de morte, mesmo quando ela n\xe3o \xe9 verdadeiramente \xfatil nem necess\xe1ria.")
A.eBh=new B.f(871.52,"Proposta t\xe3o cruel e escandalosa, n\xe3o pode sair da boca de um crist\xe3o.")
A.eHO=new B.f(876.52,"Se a segunda parte do psilogismo n\xe3o \xe9 exata, tratar se h\xe1 de um crime de lesa l\xf3gica e nunca de lesa magestade.")
A.eKx=new B.f(884.62,"podem ali\xe1s excusar se os meus pretensos erros.")
A.eTD=new B.f(888.34,"A semelh\xe3o-se eles, aqueles em que incidiram tantos crist\xe3os elosos da primitiva igreja, 39.")
A.f8s=new B.f(895.44,"A semelh\xe3o-se aqueles em que encorreram os frades da \xe9poca de Teod\xf3s e o Grande, no fim do quarto s\xe9culo.")
A.f7Q=new B.f(904.47,"diz Murat\xf3rico Arenta, que no ano 389, Teod\xf3zio fez uma lei pela qual ordenava os frades que permanecessem nos conventos, porque levavam a caridade pelo pr\xf3ximo")
A.eXs=new B.f(917.33,"ao ponto de arrancar os criminosos das m\xe3os da justi\xe7a, n\xe3o querendo que se mandasse matar ningu\xe9m.")
A.eHP=new B.f(924.6,"Minha caridade n\xe3o vai t\xe3o longe e convirei de bom grado que a daquele tempo se conduzia por falsos princ\xedpios.")
A.eKJ=new B.f(932.7,"Uma a\xe7\xe3o violenta contra a autoridade p\xfablica \xe9 sempre criminosa.")
A.f7G=new B.f(937.92,"Resta-me ainda duas palavras que dizer.")
A.f1S=new B.f(940.8,"Aver\xe1 no mundo uma lei que proiba dizer-se ou escrever-se que um estado pode existir e conservar a paz interna sem impregar a pena")
A.eT_=new B.f(950.38,"de morte contra qualquer culpado.")
A.eZg=new B.f(952.97,"Conta de Odor 41, livro 1, cap\xedtulo LXV, que Sampac\xe3o, Rei do Egito, fez-se admirar como modelo de dem\xeancia, porque como to as penas capitais")
A.eHM=new B.f(964.95,"nas da escravid\xe3o, e porque deu emprego feliz a sua autoridade condenando os culpados aos trabalhos p\xfablicos.")
A.f8Z=new B.f(972.61,"Estrab\xe3o.")
A.eNK=new B.f(973.43,"42, livro 11, informa-nos que havia perto do c\xe1lcaso algumas na\xe7\xf5es que n\xe3o conheciam a pena de morte, mesmo quando delito merecia os maiores suplicios,")
A.eUT=new B.f(985.77,"nem me imortem e rogarem, cuanves p\xe9ssima m\xe9rito, 43.")
A.eSe=new B.f(991.12,"Essa verdade \xe9 consignada na hist\xf3ria romana, na \xe9poca da lei porcia, que pro\xedbe que se tire a vida de um cidad\xe3o romano, se a senten\xe7a")
A.eIm=new B.f(999.84,"de morte n\xe3o for revestida do consenso geral de todo o povo.")
A.eLB=new B.f(1004.1,"Tito Livio 44, fala dessa lei, Livro X X C\xe1pito L\xfanova.")
A.eQH=new B.f(1009.54,"Finalmente, o exemplo recente de um reinado de 20 anos, no mais vasto emperio do mundo, a R\xfassia, a testa ainda \xe9 essa verdade.")
A.eH7=new B.f(1019.26,"A imperatriz Isabel, morta alguns anos, jurou ao subir ao trono dos quisares que n\xe3o faria morrer nenhum culpado sobre o seu reinado.")
A.f7J=new B.f(1028.82,"Essa Augusta princesa nunca deixou de cumprir o feliz compromisso que assumira, sem interromper o curso da justi\xe7a criminal e sempre prejudicar a tranquilidade por Se")
A.eQQ=new B.f(1040.06,"esses fatos s\xe3o incontest\xe1veis, ser\xe1 ent\xe3o verdade dizer que um estado pode subsistir e ser feliz sem punir de morte nenhum criminoso.")
A.eCC=new B.f(1049.8,"E estrato da correspond\xeancia de Becaria e de Morele sobre o livro dos delitos e das penas.")
A.f6n=new B.f(1056.3,"De Morele 45 a Becaria, Paris, fevereiro de 1766.")
A.f7U=new B.f(1063.65,"Sem ter a honra de conhecer-vos, jogo-me no direito de endere\xe7ar-vos um exemplar da tradu\xe7\xe3o que fija voce \xe0 obra, Dei-de-lite")
A.f99=new B.f(1071.69,"e Delip\xe9ne.")
A.eWw=new B.f(1073.01,"Os homens de letra s\xe3o cosmopolitas e de todas as na\xe7\xf5es.")
A.eTC=new B.f(1077.13,"Est\xe3o ligados por la\xe7os mais estreitos do que os que unem o cidad\xe3o de um mesmo pa\xeds, os habitantes de uma mesma cidade e os membros")
A.eFx=new B.f(1085.11,"de uma mesma fam\xedlia.")
A.f0B=new B.f(1086.45,"Jogo poes poderia entrar com o vozco num com\xe9rcio de ideias e de sentimentos, que me ser\xe1 bastante agrad\xe1vel, se n\xe3o vos recusar de um entusiasmo")
A.eSS=new B.f(1095.77,"de um homem que vos estima sem conhecer-vos pessoalmente, mas que adquiriu esses sentimentos por voz na leitura do vozso excelente trabalho.")
A.eFI=new B.f(1104.75,"Foi o Senhor de Malech\xe9rbis, com quem tem a honra de conviver, que me empenhou em fazer passar vosso livro para nossa l\xedngua.")
A.eMz=new B.f(1113.25,"Eu n\xe3o tinha necessidade para tanto, desfor\xe7ar-me muito.")
A.f4c=new B.f(1117.31,"Era a minha ocupa\xe7\xe3o agrad\xe1vel tornar-me para a minha na\xe7\xe3o e para o pa\xeds em que nossa l\xedngua est\xe1 difundida.")
A.eYG=new B.f(1124.43,"o interprite e o \xf3rg\xe3o das ideias fortes e grandes e do sentimento de benevol\xeancia de que vo\xe7a obra est\xe1 cheia.")
A.f9G=new B.f(1132.49,"Parecia-me que me associaria ao bem que faziais aos homens e que poderia igualmente pretender certo reconhecimento da parte dos cora\xe7\xf5es sens\xedveis aos quais s\xe3o")
A.eHH=new B.f(1143.15,"caros os interesses da humanidade.")
A.eQZ=new B.f(1145.75,"Faz hoje, oito dias que minha tradu\xe7\xe3o apareceu.")
A.eUm=new B.f(1149.2,"Eu n\xe3o quis escrevermos mais cedo, porque joguei dever esperar que pudessem instruirmos sobre a impress\xe3o causada por sua obra.")
A.f4w=new B.f(1157.04,"ou, supos, assegurar-vos, Senhor, que o exito \xe9 universal e que, al\xe9m da aten\xe7\xe3o despertada pelo livro, se formaram pelo autor sentimentos que podem lhes")
A.eIx=new B.f(1168.02,"onjiar-vos ainda mais.")
A.f9F=new B.f(1169.92,"Isto \xe9, a estima, o reconhecimento, o interesse, a amizade.")
A.eDT=new B.f(1175.64,"Estou particularmente encarregado de apresentar-vos os agradecimentos e os cumprimentos do Senhor de der\xf3, 47, do Senhor Realveteos, 48, do Senhor de Buffon,")
A.eF3=new B.f(1187.39,"49, j\xe1 conversamos muito com o Senhor de Der\xf3 sobre a obra, que \xe9 bem capaz de por fogo a uma cabe\xe7a t\xe3o quente como \xe9")
A.eMU=new B.f(1195.71,"a dele.")
A.eOh=new B.f(1196.48,"Terei algumas observa\xe7\xf5es que vos comunicar, que s\xe3o o resultado das nossas conversas.")
A.eBS=new B.f(1201.84,"O Senhor de Buffon serviu-se das express\xf5es mais fortes para testemunhar-me o prazer que vosso livro lhe causou e pede-vos aceite os seus")
A.f1y=new B.f(1210.38,"cumprimentos.")
A.f7z=new B.f(1211.72,"Levei tamb\xe9m vosso livro ao Senhor Rousseau, 50, que est\xe1 em Paris de viagem para englaterra, aonde vai estabelecer-se e que parte por estes dias.")
A.eYl=new B.f(1221.88,"Ainda n\xe3o posso dizer-vos sua impress\xe3o, porque n\xe3o tornei a v\xea-lo.")
A.eEa=new B.f(1225.9,"Talvez possa conhec\xea-la hoje por interm\xe9dio do sen\xe3o, no Mi 51 com quem ir\xe1 jantar.")
A.f5y=new B.f(1231.9,"Estou, por\xe9m, certo, da impress\xe3o que ele ter\xe1.")
A.f9K=new B.f(1235.02,"O Senhor ume que vive h\xe1 tempos conosco encarregou me igualmente de dizer-vos mil coisas de sua parte.")
A.eHb=new B.f(1242.14,"A essas pessoas que conheceis por sua reputa\xe7\xe3o acrescentam um homem infinitamente estim\xe1vel que as reunem em sua casa o Senhor Bar\xe3o do Bac 52 autor")
A.eEs=new B.f(1253.6,"de excelentes trabalhos impressos de qu\xedmica e de hist\xf3ria natural e de muitos outros que n\xe3o foram publicados.")
A.eF8=new B.f(1260.82,"Fil\xf3sofo profundo, ju\xedzes clarecid\xedssimos de de todos os g\xeaneros de conhecimentos, h\xe1 uma sens\xedvel e aberta amizade.")
A.ePt=new B.f(1269.54,"N\xe3o posso exprimir-vos a impress\xe3o que vosso livro lhe causou, nem quanto ele ama e estima obra e o autor.")
A.eE8=new B.f(1276.67,"Como passamos a vida em casa dele, seria preciso que o conhecesse primeiro, porque se pudermos ter a honra de atrairmos a Paris, esta casa ser\xe1")
A.eYh=new B.f(1285.99,"a Vossa.")
A.f4T=new B.f(1287.01,"Em vios, vos p\xf4s, igualmente, os seus agradecimentos e as suas sauda\xe7\xf5es.")
A.eFe=new B.f(1292.35,"N\xe3o vos falo do Senhor da Lembeir, 53, que vos escreveu e me disse que queria juntar ainda uma palavra minha carta.")
A.eId=new B.f(1300.29,"Deveis conhecer sua opini\xe3o sobre a sua obra.")
A.faQ=new B.f(1303.35,"Quanto a tradu\xe7\xe3o, comp\xe9title de zervos Se ficou satisfeito, n\xe3o vos ocultarei a mais forte raz\xe3o que me determinou a tratar de vos dar alguma boa")
A.eHm=new B.f(1312.29,"opini\xe3o de mim.")
A.eWC=new B.f(1313.59,"A esperan\xe7a de que me perdoarei mais facilmente a liberdade que tomei de fazer algumas modifica\xe7\xf5es na disposi\xe7\xe3o de algumas partes do vosso trabalho.")
A.ePJ=new B.f(1323.41,"Apresentei no pref\xe1cio as raz\xf5es gerais que me justificam.")
A.eV_=new B.f(1327.39,"com vozco por\xe9m, devalongar-me um pouco a esse respeito.")
A.eVc=new B.f(1331.39,"Para o esp\xedrito filos\xf3fico que se torna Senhor da mat\xe9ria, nada mais f\xe1cil do que aprender o conjunto de voz ultratado, cujas partes se ligam estreitamente")
A.f95=new B.f(1340.83,"e dependem todas do mesmo princ\xedpio.")
A.eLH=new B.f(1343.85,"Mas para os leitores vulgares e menos instru\xeddos e, sobretudo para os leitores franceses, julgo ter seguido um caminho mais regular e, em tudo mais conforme")
A.eJz=new B.f(1353.53,"ao g\xeanio de Minha Na\xe7\xe3o e a fei\xe7\xe3o dos nossos livros.")
A.eLb=new B.f(1356.69,"A \xfanica obje\xe7\xe3o que posso temer \xe9 a censura de ter diminu\xeddo a for\xe7a e o calor do original, pelo restabelecimento mesmo dessa ordem.")
A.eJn=new B.f(1366.77,"Eis minhas respostas.")
A.eOb=new B.f(1368.31,"Sei que a verdade tem a maior necessidade da iloqu\xeancia e do sentimento.")
A.eQx=new B.f(1373.11,"Seria absurdo pensar o contr\xe1rio, e sobretudo, n\xe3o seria conv\xf4sco que se poderia avan\xe7ar t\xe3o estranho para a doxo.")
A.f_B=new B.f(1380.79,"Mas se n\xe3o \xe9 preciso sacrificar o calor a ordem, Crei o n\xe3o ser preciso, t\xe3o pouco sacrificar a ordem ao calor.")
A.eKr=new B.f(1388.89,"E tudo ir\xe1 bem se se puderem conciliar essas duas coisas a um tempo.")
A.eVb=new B.f(1393.89,"Resta, pois, examinar, se me sair bem nessa concilia\xe7\xe3o.")
A.eKF=new B.f(1398.19,"Se minha tradu\xe7\xe3o tem menos calor do que o original, seria preciso atribuir essa falha a muitas outras causas e n\xe3o a diferen\xe7a da ordem.")
A.fbl=new B.f(1408.07,"Seria ou a fraqueza do estilo do tradutor ou a natureza mesma de toda a tradu\xe7\xe3o que deve ficar abaixo do original, sobretudo nas coisas de")
A.ePE=new B.f(1417.55,"sentimento.")
A.f9e=new B.f(1418.79,"N\xe3o devo de simular-vos outra obje\xe7\xe3o que me fizeram.")
A.eBv=new B.f(1422.56,"Um de s\xe9rame que um autor poderia chocar-se ao ver em sua obra modifica\xe7\xf5es mesmo \xfateis.")
A.f7t=new B.f(1429.76,"Mas, Senhor, essa maneira de ver n\xe3o poderia ser a vo\xe7a.")
A.f9I=new B.f(1434.06,"Assim pelo menos, o Jugu\xea.")
A.eN9=new B.f(1436,"Um homem de g\xeanio que fez uma obra admir\xe1vel, cheia de ideias novas e fortes, e excelente pelo fundo, deve poder ouvir dizer friamente que o")
A.fbo=new B.f(1446.4,"seu livro n\xe3o tem toda a ordem de que era sucess\xedvel.")
A.f6_=new B.f(1450.42,"Deve ir mesmo at\xe9 a do\xe7\xe3o das modifica\xe7\xf5es feitas se forem \xfateis e baseadas em boas raz\xf5es.")
A.f3_=new B.f(1457.56,"Ei, Senhor, a coragem que espero de vos.")
A.eGp=new B.f(1461.1,"Rejeit\xe1-me, dentre as modifica\xe7\xf5es feitas por mim, aquelas que vos parecem mal entendidas, conserv\xe1-me as que estiverem bem, e acreditar que s\xf3 terei sfeita")
A.eHe=new B.f(1472.08,"aumentar a sua reputa\xe7\xe3o.")
A.eQa=new B.f(1474.26,"Sou es digno de que eu use para convosco dessa confian\xe7a e me liso um jeito de que eu aprovei.")
A.eTm=new B.f(1480.86,"Terminar\xe9-me a justificativa citando-vos grandes autoridades que aplaudiram a liberdade por mentomada.")
A.eCS=new B.f(1488.32,"O Senhor da Lembert Perm\xedteme que vos diga, ser\xe9 essa sua opini\xe3o.")
A.eZB=new B.f(1492.99,"O Senhor Hume, que leu com muito cuidado original e a tradu\xe7\xe3o, \xe9 do mesmo parecer.")
A.ePP=new B.f(1499.41,"Eu poderia citar-vos ainda numerosas pessoas instru\xeddas que assim tamb\xe9m julgaram.")
A.f7i=new B.f(1505.17,"Avid\xeas com a qual o p\xfablico recebeu aqui, Vossa obra, faz-me acreditar que a nossa primeira edi\xe7\xe3o breve estar\xe1 esgotada e que antes de um")
A.f0D=new B.f(1514.83,"m\xeas ser\xe1 preciso fazer outra.")
A.faW=new B.f(1517.35,"S\xed, na disposi\xe7\xe3o que Eu j\xe1 apresentei, separei ideias que devam estar ligadas ou fiz aproxima\xe7\xf5es que vos pare\xe7am preju\xed de caro sentido, p\xe9ssos que a")
A.eSJ=new B.f(1527.71,"respeito me partisse peis vossas observa\xe7\xf5es e numa nova edi\xe7\xe3o n\xe3o deixarei de conformar-me com vossas.")
A.eD2=new B.f(1535.38,"Termino, Senhor, esta longa carta, rogando-vos que me considera-se como um dos vossos maiores admiradores e como um dos homens que mais vivamente desejam")
A.eWF=new B.f(1546.52,"participar de voc\xea estima e de voc\xea amizade.")
A.eBw=new B.f(1550.42,"Muito me afligiria a ideia de n\xe3o vou-lo poder dizer um dia a vos mesmos.")
A.eT8=new B.f(1555.42,"Estou ansioso por ter Vossas not\xedcias, conhecer Vossu ju\xedzo sobre a minha tradu\xe7\xe3o, saber-se continuar a marchar na bela estrada que vos abristes e ocupar")
A.f9t=new B.f(1566.32,"-vos com o bem da humanidade.")
A.f5O=new B.f(1568.3,"\xc9 contar sentimentos de respeito, de estima e de amizade que t\xeam a honra de ser, etc.")
A.faI=new B.f(1575.72,"Morrele.")
A.f3p=new B.f(1576.58,"De Becaria, a Morrele mil\xe3o, maio de 1766.")
A.eDh=new B.f(1582.59,"Permitime, Senhor, que impregue com voz com as f\xf3rmulas usadas na vo\xe7a l\xedngua, como mais c\xf3modas, mais simples, mais verdadeiras, mais dignas por isso de um")
A.f5k=new B.f(1593.03,"fil\xf3sofo como voz.")
A.eHR=new B.f(1594.89,"Permitime, igualmente, que me sirva de um copista, por ser a carta que vos escrevi.")
A.f7m=new B.f(1600.66,"Muito pouco leg\xedvel.")
A.f0x=new B.f(1602.64,"A mais profunda estima, o maior reconhecimento, a mais ternamisade, s\xe3o sentimentos que fez nas serem mim, a carta encantadora que vos dignaixes escrever-me.")
A.eMg=new B.f(1614.58,"Eu n\xe3o saberia e espremer-vos quanto me honra ver minha obra traduzida na l\xedngua de uma na\xe7\xe3o que esclarece e instruia a Europa.")
A.f7M=new B.f(1623.2,"Tudo devam, \xe9 o mesmo, aos livros franceses.")
A.eUA=new B.f(1626.66,"Foram eles que desenvolveram em minha alma o sentimento de humanidade, sufocados por oito anos de educa\xe7\xe3o fan\xe1tica.")
A.f_s=new B.f(1634.32,"Eu j\xe1 respeitava a voz o nome pelos excelentes artigos que inseristas na obra e mortal da enciclop\xe9dia, 54.")
A.eUc=new B.f(1641.64,"E foi pra mim a mais agrad\xe1vel surpresa saber que um homem de letras da vo\xe7a reputa\xe7\xe3o dignava-se de traduzir o meu tratado dos delitos.")
A.f9n=new B.f(1652.64,"Todo meu cora\xe7\xe3o o presente que me fizesse de vossa tradu\xe7\xe3o, assim como vossa aten\xe7\xe3o, em satisfazer o interesse que eu tinha em leia, lia com")
A.eG5=new B.f(1661.86,"o prazer que n\xe3o posso exprimir-vos, e achei que em beleza estes o original.")
A.eT9=new B.f(1667.06,"Protesto-vos com a maior sinceridade que a ordem que seguiste parece-me a mim mesmo, mais natural e prefer\xedvel a minha, e que lamento que")
A.eU7=new B.f(1676.82,"a nova edi\xe7\xe3o italiana esteja quase terminada, porque do contr\xe1rio eu me poria inteira, ou quase inteiramente de acordo com o vosso plano.")
A.eRV=new B.f(1686.26,"Minha obra nada perdeu de sua for\xe7a em vostra tradu\xe7\xe3o.")
A.eIW=new B.f(1689.92,"\xc9 certo nos lugares em que o car\xe1ter essencial a uma e a outra l\xedngua estabeleceu certa diferen\xe7a entre voz express\xe3o e a minha.")
A.eWg=new B.f(1698.86,"A l\xedngua italiana \xe9 mais male\xe1vel e doce, e talvez por ser menos cultivada no g\xeanero filos\xf3fico, possa dotar express\xf5es que a vo\xe7a recusaria em pregar.")
A.f2x=new B.f(1710.59,"N\xe3o vejo solid\xe9is na obje\xe7\xe3o que vos fizeram, de que a mudan\xe7a da ordem poderia fazer perder a for\xe7a.")
A.f6t=new B.f(1717.99,"A for\xe7a consiste na escolha das express\xf5es e na aproxima\xe7\xe3o das ideias, e a confus\xe3o s\xf3 pode prejudicar esses dois efeitos.")
A.eC3=new B.f(1727.09,"O receio de ferir o amor pr\xf3prio do autor n\xe3o devia deter-vos mais.")
A.f9S=new B.f(1732.3,"Primeiro por qu\xea?")
A.eSG=new B.f(1733.72,"Como vos mesmos desestes com raz\xe3o em vosso excelente pref\xe1cio, um livro em que se defende a causa da humanidade, uma vez tornado p\xfablico, pertence ao")
A.f8H=new B.f(1743.78,"mundo e a todas as na\xe7\xf5es.")
A.eFJ=new B.f(1746.26,"E relativamente a minha em particular, eu teria feito Muito poucos progressos na filosofia do cora\xe7\xe3o, que coloca acima dado esp\xedrito, se n\xe3o tivesse adquirido a")
A.faL=new B.f(1757.82,"coragem de ver e amar a verdade.")
A.eCO=new B.f(1760.64,"Espero que a quinta edi\xe7\xe3o, que deve aparecer breve, esteja logo esgotada e a seguro-vos que, na sexta, observarei inteiramente ou quase inteiramente a ordem")
A.eYL=new B.f(1772.66,"de voz \xe0 tradu\xe7\xe3o, que d\xe1 maior releva as verdades que tratei de coligir.")
A.f1N=new B.f(1777.82,"Digo quase interamente por qu\xea?")
A.f9R=new B.f(1780.44,"Segundo uma leitura \xfanica e r\xe1pida que fiz at\xe9 este momento, n\xe3o posso decidir-me com o inteiro conhecimento de causa sobre as particularidades, como j\xe1")
A.eUo=new B.f(1790.12,"o fiz sobre conjunto.")
A.eVG=new B.f(1791.74,"A impaci\xeancia que meus amigos t\xeam de ler a sua tradu\xe7\xe3o for\xe7ou-me, Senhor.")
A.eDZ=new B.f(1796.62,"A deix\xe1-la sair de minhas m\xe3os logo depois de atertido.")
A.eKs=new B.f(1800.7,"E, sobrigado a dar em outra carta a explica\xe7\xe3o de certas passagens que julgaste os obscuras.")
A.eIf=new B.f(1807.12,"Devo dizer-vos por\xe9m que tive ao escrever os exemplos de M\xe1quiaveli, 55 de Galileu, 56 e de Janone, ante os meus olhos.")
A.f0_=new B.f(1818.2,"Ouvi o ru\xeddo das cadeias firmar a surperti\xe7\xe3o e os gritos de fanatismo abafaram gemidos da verdade.")
A.eX0=new B.f(1825.84,"A vis\xe3o desse espet\xe1culo med\xf4nio determinou-me algumas vezes a envolver a luz de nuvens.")
A.eY_=new B.f(1832.69,"que esdefender a humanidade sem ser Marte.")
A.f18=new B.f(1835.63,"Essa ideia de que eu devia ser obscuro tornou-me \xe0s vezes tal sem necessidade.")
A.eP2=new B.f(1841.51,"Acrescentar a isso, a inexperi\xeancia e a falta de h\xe1bito descrever, perdo\xe1veis, num autor que tem apenas 27 anos e que a somente cinco anos entrou")
A.f_x=new B.f(1851.87,"na carreira das letras.")
A.eKi=new B.f(1853.5,"Cermei a imposs\xedvel pintar-vos, Senhor, a satisfa\xe7\xe3o com a qual vez o interesse que tomais por mim, e quanto me comovem as demonstra\xe7\xf5es de estima")
A.f6D=new B.f(1863.34,"que me d\xe1, e que n\xe3o posso aceitar sem serv\xe3o, nem rejeitar sem fazer-vos em j\xfaria, recebico o mesmo reconhecimento e a mesma confus\xe3o \xe0s")
A.f6q=new B.f(1873.64,"coisas lesongeiras que me dissestes da parte desses homens c\xe9lebres que honram a humanidade, a Europa e a sua na\xe7\xe3o.")
A.eAM=new B.f(1883.04,"de der\xf3, elvetios, bufom, umi, nomes ilustres que n\xe3o se pode ouvir pronunciar sem ficar como ouvido.")
A.f0p=new B.f(1891.5,"Assim como vo\xe7as obras e mortais, s\xe3o minha leitura cont\xednua, o objeto de minhas ocupa\xe7\xf5es durante o dia e de minhas medita\xe7\xf5es no sil\xeancio da noite,")
A.eWv=new B.f(1902.06,"cheio das verdades quincinais, como poderia eu insensar o erro e aviltar-me ao ponto de mentir a posteridade.")
A.eIC=new B.f(1909.68,"Minha \xfanica ocupa\xe7\xe3o \xe9 cultivar em paz a filosofia e contentar assim tr\xeas sentimentos muito vivos em mim.")
A.f7R=new B.f(1917.41,"O amor a reputa\xe7\xe3o liter\xe1ria, o amor a liberdade e a compaix\xe3o pelas desgra\xe7as dos homens, escravos de tantos erros, data de cinco anos a \xe9poca")
A.f_K=new B.f(1927.83,"de minha convers\xe3o \xe0 filosofia, e devo a leitura das cartas persas, 57.")
A.f0j=new B.f(1934.63,"A segunda obra que completou a revolu\xe7\xe3o do meu esp\xedrito foi a do Senhor Elv\xe9tios.")
A.eIb=new B.f(1940.51,"Foi ele quem me lan\xe7ou com for\xe7a no caminho da verdade e quem primeiro despertou minha aten\xe7\xe3o para seguir.")
A.eBP=new B.f(1946.7,"e as desgra\xe7as da humanidade.")
A.eTX=new B.f(1949.52,"Devoleitura do Esp\xedrito 58, uma grande parte de minhas ideias.")
A.f0e=new B.f(1954.58,"O Senhor Conde Firmeane regressou a mil\xe3o a v\xe1rios dias, mas est\xe1 muito ocupado e ainda n\xe3o pude v\xea-lo.")
A.faP=new B.f(1962.24,"Ele protegeu meu livro e a ele que devo minha tranquilidade.")
A.eSC=new B.f(1966.42,"Remeter-vos e breve algumas explica\xe7\xf5es das passagens que achaste os obscuras e que n\xe3o pretendo justificar, porque n\xe3o escrevi para n\xe3o ser entendido.")
A.eXc=new B.f(1976.74,"Rogvos, encarecidamente, me envieis, vossas observa\xe7\xf5es e as dos vossos amigos, para que eu as aproveite numa sexta edi\xe7\xe3o, comunicar-me sobretudo o resultado de vossas")
A.f9W=new B.f(1988.38,"palestras, sobre meu livro com o Senhor de der\xf4, desejo vivamente saber que impress\xe3o teve de mim essa alma sublime, tem uma honra de ser, etc.")
A.f54=new B.f(1999.62,"Becaria.")
A.eXb=new B.f(2005.44,"2.")
A.eOs=new B.f(2006.32,"J\xfarez Consulto Piemontez, falecido em 1575.")
A.eMX=new B.f(2011.12,"3.")
A.eIX=new B.f(2011.8,"J\xfarez Consulto italiano, famoso por sua crueldade, falecido em Roma em 1618.")
A.eSM=new B.f(2018.9,"4.")
A.f4i=new B.f(2019.34,"Deixou uma obra em 13 volumes.")
A.eC5=new B.f(2021.82,"4.")
A.eJC=new B.f(2022.67,"A lus\xe3o ao frade vintendo o facinei de Gorfre, do Convento de Valombrosa, que escreveu notas e observa\xe7\xf5es, cuja resposta vem publicada, as notas e observa\xe7\xf5es,")
A.f8F=new B.f(2034.37,"cuja resposta vem publicada no ap\xeandice deste volume.")
A.f4K=new B.f(2038.25,"5.")
A.f69=new B.f(2039.25,"Thomas Hobbes, 1588 a 1679.")
A.f0s=new B.f(2044.79,"Fil\xf3sofo ingl\xeas autor do Leviathan.")
A.eYA=new B.f(2047.62,"obrem que defende o materialismo em filosofia, o ego\xedsmo em moral e o despotismo em pol\xedtica.")
A.eIk=new B.f(2055.41,"Seis, a Luz\xe3o a Jean-Jacques Rousseau, de cuja autoria s\xe3o os livros, discurso sobre as ci\xeancias e as artes e sobre a origem da desigualdade.")
A.far=new B.f(2066.34,"Sete.")
A.ePU=new B.f(2068.33,"8.")
A.f9m=new B.f(2085.9,"Observe-se que a palavra direito n\xe3o contradiza a palavra for\xe7a.")
A.eT0=new B.f(2090.66,"O direito \xe9 a for\xe7a submetida a leis para vantagens da maioria.")
A.eP6=new B.f(2095.38,"Entendo por justi\xe7a, os la\xe7os que re\xfane de maneira est\xe1vel os interesses particulares.")
A.ePB=new B.f(2101.88,"Se esses la\xe7os se quebrassem, n\xe3o haveria sociedade.")
A.eQ8=new B.f(2105.8,"\xc9 mist\xe9rio que se evite ligar a palavra justi\xe7a, a ideia de uma for\xe7a f\xedsica ou de um ser existente.")
A.f6I=new B.f(2113.35,"A justi\xe7a \xe9 puri simplesmente o ponto de vista sobre quais homens encaram as coisas morais para o bem-estar de cada um.")
A.eHB=new B.f(2120.69,"N\xe3o pretendo falar aqui de justi\xe7a de Deus, que \xe9 de outra natureza, tendo rela\xe7\xf5es imediatas com as penas e as recompensas de uma vida futura.")
A.f3x=new B.f(2130.13,"9.")
A.eJd=new B.f(2130.76,"Se cada cidad\xe3o tem obriga\xe7\xf5es a cumprir para com a sociedade, a sociedade tem igualmente obriga\xe7\xf5es a cumprir para com cada cidad\xe3o, pois a natureza de")
A.f50=new B.f(2140.38,"um contrato consiste em obrigar igualmente as duas partes contratantes.")
A.f9C=new B.f(2145.53,"Essa cadeia de obriga\xe7\xf5es m\xfaltuas que desce do trono at\xe9 a cabana e que liga igualmente o maior e o menor dos membros da sociedade tem")
A.eC0=new B.f(2154.57,"como \xfanico fim o interesse p\xfablico, que consiste na observa\xe7\xe3o das conven\xe7\xf5es \xfateis \xe0 maioria.")
A.eIe=new B.f(2161.29,"Violada uma dessas conven\xe7\xf5es, abre-se a porta a desorden.")
A.eMo=new B.f(2165.75,"A palavra obriga\xe7\xe3o \xe9 uma das que se impregam mais frequentemente em moral do que em qualquer outra ci\xeancia.")
A.f2D=new B.f(2172.89,"Existem obriga\xe7\xf5es a cumprir no comercio e na sociedade.")
A.eD3=new B.f(2176.93,"Uma obriga\xe7\xe3o suponha um racioc\xednio moral, conven\xe7\xf5es racionadas.")
A.eGb=new B.f(2181.37,"N\xe3o se pode, por\xe9m, emprestar a palavra obriga\xe7\xe3o uma ideia f\xedsica ou real.")
A.f5P=new B.f(2187.05,"\xc9 uma palavra bestrata que precisa ser explicada.")
A.eSd=new B.f(2190.61,"Ningu\xe9m pode obrigar a vos a cumprir obriga\xe7\xf5es sem saber de quais s\xe3o tais obriga\xe7\xf5es.")
A.fa_=new B.f(2203.22,"Entre os criminalistas, ao contr\xe1rio, a confian\xe7a que merece uma testemunha aumenta em propor\xe7\xe3o da atrocidade do crime.")
A.eEz=new B.f(2211.98,"Ap\xf5e-am-se eles neste axioma de ferro, ditado pela mais cruel imbescilidade.")
A.f1X=new B.f(2218.2,"Em atroc\xedssimes leviores conjecturei e suficiunte, eti lisse-te judice e jura transgredir.")
A.eRw=new B.f(2225.29,"Traduzamos essa m\xe1xima idionda para que a Europa conhe\xe7a, ao menos, um dos revoltantes princ\xedpios e t\xe3o numerosos aos quais est\xe1 submetida quase sem saber.")
A.eQd=new B.f(2236.63,"Nos delitos mais atroses, isto \xe9.")
A.eZ1=new B.f(2239.64,"Menos prov\xe1vel bastam as mais ligeras circunst\xe2ncias e o ju\xedze pode por se acima das leis.")
A.eDE=new B.f(2246.94,"Os absurdos em uso na legisla\xe7\xe3o s\xe3o muitas vezes o resultado do medo, fonte inesgot\xe1vel das inconssequ\xeancias e dos erros humanos.")
A.f3a=new B.f(2256.15,"Os legis ladores ou antes, os jures consultos, cujas opini\xf5es s\xe3o consideradas a posso amorte como esp\xe9cies de or\xe1culos e que, como escritores vendidos ao interesse,")
A.f_r=new B.f(2267.87,"se tornaram h\xe1bitros soberanos da sorte dos homens, os legis ladores repito, receosos...")
A.eK5=new B.f(2274.6,"De ver condenar inocentes, sobrecarregaram a jurisprud\xeancia de formalidades e exce\xe7\xf5es in\xfateis, cuja exata observa\xe7\xe3o colocaria a desorden e a impunidade no trono da justi\xe7a.")
A.f_X=new B.f(2287.27,"Outras vezes, as sombrados com certos crimes atroses e dif\xedceis de provar, acharam que deviam desprezar essas formalidades que eles pr\xf3prios estabeleceram.")
A.eDo=new B.f(2297.57,"Foi assim, que dominados hora por um despotismo impertinente, hora por temores poeris, fizeram dos julgamentos mais graves uma esp\xe9cie de jogo, abandonado ao acaso e")
A.eBM=new B.f(2309.31,"aos caprichos do arbitrio.")
A.eZw=new B.f(2311.5,"12.")
A.f1T=new B.f(2312.66,"Refere-se becaria Augustavo III, 1746 a 1792, que subiu ao trono da Su\xe9cia em 1771, tendo feito um governo liberal e postem pr\xe1tica numerosas ideias")
A.eUk=new B.f(2327.66,"defendidas pelos enciclopedistas franceses, morreu assassinado aos 46 anos de idade, v\xedtima de uma conspira\xe7\xe3o dos aristocratas.")
A.f1u=new B.f(2337.16,"13.")
A.eDb=new B.f(2338.1,"Isabel Petrovna 1709 a 1762, filha de Pedro Grande, tendo subido ao trono da R\xfassia em 1741.")
A.eLl=new B.f(2349.68,"14.")
A.eIl=new B.f(2350.66,"Tito, filho de Vespasiano, imperador romano de 76 a 81, cognominado a del\xedcia do g\xeanero humano, em virtude dos grandes benef\xedcios feitos ao povo.")
A.eNA=new B.f(2362.3,"Perdia o dia, deia e em perdida.")
A.eRq=new B.f(2365.09,"costumava ele dizer quando se passava um dia sem que tivesse tido a cazi\xe3o de praticar alguma a\xe7\xe3o generosa.")
A.eCk=new B.f(2372.29,"15.")
A.eDR=new B.f(2373.09,"Antonino o Piedoso foi um dos sete imperadores romanos, Nerva, Trajano, Adriano, Ant\xf4nio, Marco Aurelio, Vero e C\xf4modo, que reinaram de 96 a 192.")
A.f7T=new B.f(2385.99,"Esse governo de 138 a 161 caracterizou-se por um not\xe1vel esp\xedrito de modera\xe7\xe3o e de justi\xe7a.")
A.eD1=new B.f(2393.94,"16.")
A.eKh=new B.f(2395.28,"Um dos sete imperadores Antoninos, excelente organizador.")
A.faT=new B.f(2399.46,"Reinou de 98 a 117.")
A.fbs=new B.f(2402.44,"Coro, nas primeiras edi\xe7\xf5es desta obra eu mesmo cometi esse erro.")
A.f76=new B.f(2407.6,"Ouzei dizer que o falido de boa fede havia ser guardado como o pen\xf4r de sua d\xedvida, reduzido ao estado de escravid\xe3o e obrigado a trabalhar")
A.eOy=new B.f(2416.26,"por conta dos credores.")
A.eSD=new B.f(2418.28,"Emvergonho me de ter escrito essas coisas cru\xe9is.")
A.f4b=new B.f(2421.57,"Acusaram-me de impiedade de sedi\xe7\xe3o, sem que eu fosse sedicioso nem \xedmpio.")
A.f4n=new B.f(2427.13,"Ataquei os direitos da humanidade e ningu\xe9m se levantou contra mim.")
A.eAG=new B.f(2431.61,"18.")
A.eAx=new B.f(2432.59,"O com\xe9rcio ou a troca dos prazeres do luxo n\xe3o deixa de terem convenientes.")
A.eCm=new B.f(2437.61,"Esses prazeres s\xe3o preparados por muitos agentes, mas partem de um pequeno n\xfamero de m\xe3os e se distribuem a um pequeno n\xfamero de homens.")
A.eJ0=new B.f(2446.77,"A maioria s\xf3 raramente pode prov\xe1-los numa pequena propor\xe7\xe3o.")
A.ePv=new B.f(2451.24,"\xc9 isso porque o homem-silamenta quase sempre de sua mis\xe9ria, mas esse sentimento \xe9 apenas o efeito da compara\xe7\xe3o e nada tem de real.")
A.faf=new B.f(2461.7,"19 Quando a extens\xe3o de um pa\xeds aumenta em propor\xe7\xe3o maior do que a popula\xe7\xe3o, o luxo favorece o despotismo, porque a ind\xfastria particular diminui a")
A.f2K=new B.f(2474.26,"medida que os homens est\xe3o mais dispersos e quanto menos ind\xfastria houver, mais os pobres depender\xe3o dos ricos cujo falstos faz subsistir.")
A.eLt=new B.f(2484.44,"torna-se t\xe3o dif\xedcil para os oprimidos reunir-se contra os opressores, que as insurrei\xe7\xf5es deixam de ser temidas.")
A.f67=new B.f(2492.3,"Os homens poderosos obtem com muito mais facilidade a submiss\xe3o, a obedi\xeancia, a venera\xe7\xe3o e a esp\xe9cie de culto que torna mais sens\xedvel \xe0 dist\xe2ncia que")
A.eZy=new B.f(2502.82,"o despotismo estabelece entre o homem poderoso e o infeliz.")
A.eBG=new B.f(2507.77,"Os homens s\xe3o mais independentes quando s\xe3o menos observados e s\xe3o menos observados quando s\xe3o em maior n\xfamero.")
A.f1a=new B.f(2515.84,"Por outro lado, quando a popula\xe7\xe3o aumenta em maior propor\xe7\xe3o do que a extens\xe3o do pa\xeds, o luxo torna-se ao contr\xe1rio uma barreira contra o")
A.f2O=new B.f(2524.9,"despotismo, anima, ind\xfastria com a atividade dos cidad\xe3os.")
A.eCI=new B.f(2529.62,"O rico encontre em torno de si bastantes prazeres para entregasse completamente ao luxo de ostenta\xe7\xe3o, o \xfanico capaz de firmar no Esp\xedrito do povo a")
A.f5A=new B.f(2540.58,"ideia de sua depend\xeancia.")
A.eJu=new B.f(2542.72,"E pode observar-se que nos Estados vastos, mais fracos e despovoados, O lucho de ostenta\xe7\xe3o deve prevalecer se outras causas n\xe3o impedem.")
A.f0Y=new B.f(2553.23,"Ao passo que o lucho de comodidade tender\xe1 a diminuir cada vez mais a ostenta\xe7\xe3o nos pa\xedses mais populosos do que esten\xe7os.")
A.f7s=new B.f(2561.69,"Essa tra\xe7\xe3o se parecem muitas coisas com a gravita\xe7\xe3o universal.")
A.eML=new B.f(2566.47,"A for\xe7a dessas duas causas diminui com a dist\xe2ncia.")
A.f0i=new B.f(2570.55,"Se a gravita\xe7\xe3o modifica os movimentos dos corpos, a atra\xe7\xe3o natural de um sexo para outro afeta todos os movimentos da alma, enquanto durar sua atividade.")
A.eUC=new B.f(2581.69,"Essas causas diferem pelo fato de que a gravita\xe7\xe3o se ponha equil\xedbrio com os obst\xe1culos que encontra, ao passo que a paix\xe3o do amor adquire com")
A.eLV=new B.f(2591.41,"os obst\xe1culos mais for\xe7a e vigor.")
A.eSL=new B.f(2594.67,"21.")
A.eTx=new B.f(2595.43,"O Evangelho.")
A.eSo=new B.f(2596.69,"22.")
A.eJ5=new B.f(2597.93,"Ditador Romano.")
A.eWp=new B.f(2599.23,"Nascido em 136 a.C.")
A.eOX=new B.f(2601.85,"Companheiro e mais tarde rival de Mario.")
A.eVw=new B.f(2604.59,"Consuem 88, vencedor de mitridades, chefe do partido aristocr\xe1tico, e depois senhor de Roma e da It\xe1lia.")
A.eYI=new B.f(2613.31,"Proscreveus advers\xe1rios, reformou a Constitui\xe7\xe3o humana em sentido favor\xe1vel ao Senado e conseguiu enorme influ\xeancia, abdicou inesperadamente em pleno fast\xedgio e morreu no ano seguinte,")
A.f2G=new B.f(2626.51,"80 a c.")
A.eDW=new B.f(2627.85,"23.")
A.eRK=new B.f(2628.99,"Referenciar a obra Emilio, ou da educa\xe7\xe3o 1762, romance filos\xf3fico em que Jean-Jacques Rousseau prop\xf5e um sistema de educa\xe7\xe3o baseado no princ\xedpio de que o")
A.eWE=new B.f(2641.39,"homem \xe9 naturalmente bom e de que, sendo maiada pela sociedade, conviria estabelecer uma educa\xe7\xe3o negativa, como a melhor ou antes como a \xfanica boa.")
A.eT6=new B.f(2653.67,"A despeito de certos paradoxos, esse livro teve influ\xeancia a salutar sobre a educa\xe7\xe3o daquela \xe9poca.")
A.fae=new B.f(2660.41,"24.")
A.eNg=new B.f(2661.73,"Carlos Magno ou Carlos I, 742 a 814.")
A.eNy=new B.f(2667.53,"Reitos francos em Perador do Ocidente, era filho de Pepino Breve, do qual sucedeu em 768.")
A.f1e=new B.f(2675.31,"Aligado profundo e h\xe1be o organizador estimava e protegia as letras, criando escolas, rodeando-se de homens eminentes e governando com sabedoria o seu imenso imp\xe9rio.")
A.f2a=new B.f(2687.37,"25.")
A.eZJ=new B.f(2688.54,"O T\xe3o Primeiro, o grande, 912 a 973, imperador da Alemanha desde 936, tendo governado com grande habilidade.")
A.eQ3=new B.f(2701.08,"26.")
A.eTk=new B.f(2702.36,"Imperador Romano, de 375 a 383.")
A.eYo=new B.f(2707.74,"Ele foi um imperador romano de 364 a 375.")
A.eNf=new B.f(2713.98,"cujo governo foi assinalado por grande severidade e intoler\xe2ncia religiosa.")
A.f1E=new B.f(2720.06,"28.")
A.eLY=new B.f(2721.2,"Teod\xf3zio I.")
A.eEw=new B.f(2722.56,"O grande, 346 a 395, imperador romano que contribuiu para o triunfo do cristianismo sobre o paganismo.")
A.eJD=new B.f(2732.88,"29.")
A.eZN=new B.f(2734.24,"Arkadio, 376 a 408, filho de Teod\xf3zio, imperador d'Oriente desde 395.")
A.eU0=new B.f(2743.88,"30, Alexandre Severo, 208 a 235, Imperador Romano, sucessor de Ele, Ogabalo.")
A.eAY=new B.f(2753.42,"31, Imperador Romano de 81 a 96, Filho de Vespasiano e de Tito, c\xe9lebre por sua crueldade.")
A.eKD=new B.f(2762.98,"Morreu assassinado, sendo c\xfamplice do crime sua pr\xf3pria mulher.")
A.f1m=new B.f(2767.8,"Foi o \xfaltimo dos 12 C\xe9saris.")
A.f7_=new B.f(2770.28,"32, segundo emperador romano, de 14 a 37, famoso por sua desumanidade.")
A.f0T=new B.f(2778.46,"33, em Riquitavo, 1491 a 1547, Reida em Glaterra, desde 1509, rompeu com a igreja cat\xf3lica e fundou o Anglicanismo,")
A.f_7=new B.f(2792.46,"instru\xeddo, artista, mas cruel e libertino.")
A.eAJ=new B.f(2796.43,"34.")
A.f7B=new B.f(2797.83,"Historiador Latino, autor da obra Os 12 C\xe9sares, cole\xe7\xe3o de anedotas de imenso interesse documental.")
A.f3b=new B.f(2805.75,"35.")
A.eG_=new B.f(2807.13,"Quem caminho \xe9 livremente, caminha com confian\xe7a?")
A.eLC=new B.f(2810.91,"Quem por\xe9m se desvia do seu caminho ser\xe1 descoberto?")
A.eJF=new B.f(2814.99,"36.")
A.ePq=new B.f(2816.51,"Cal\xedgula, 12 a 41.")
A.eCq=new B.f(2819.17,"Imperador Romano desde 37.")
A.eGh=new B.f(2821.8,"Temoso por sua crueldade, desejava que o povo romano tivesse uma s\xf3 cabe\xe7a para decep\xe1-la de um golpe.")
A.f6N=new B.f(2829.5,"Sua insensatez chegou ao ponto de dar o t\xedtulo de consul ao seu cavalo em c\xedtatos.")
A.eGq=new B.f(2836.7,"37.")
A.eBy=new B.f(2838.04,"Imperador romano de 54 a 68, que se celebrizou por sua crueldade.")
A.f6V=new B.f(2844.15,"38.")
A.eRy=new B.f(2845.47,"Imperador romano de 28 a 222 e que se tornou famoso por suas loucuras e crueldades.")
A.eDc=new B.f(2853.41,"39.")
A.f4N=new B.f(2854.73,"Podem consultar se os santos padres e entre outros tertuliano na sua ap\xf3logue.")
A.f7O=new B.f(2861.25,"Cap\xedtulo...")
A.f6L=new B.f(2862.14,"37, onde ele diz que os crist\xe3os tinham por m\xe1xima sofrerante a pr\xf3pria morte do que d\xe1 l\xe1 algu\xe9m.")
A.f1_=new B.f(2870.24,"E no seu tratado de dolatria, cap\xedtulos 17 e 21, condena ele todo esp\xe9cie de cargos p\xfablicos como interditos aos crist\xe3os, porque n\xe3o era poss\xedvel exercer")
A.f1o=new B.f(2882.48,"-los sem que \xe0s vezes fosse obrigado a pronunciar a pena de morte contra os criminosos.")
A.eRQ=new B.f(2907.86,"Morreu sobre o tib\xe9rio.")
A.f6C=new B.f(2918.13,"Tito L\xedvio, 59.")
A.f8Q=new B.f(2920.55,"de Cristo, 19.")
A.f44=new B.f(2922.29,"de Cristo, historiador latino, nascido em P\xe1dua, deixou sobre o t\xedtulo de d\xe9cadas uma hist\xf3ria romana mais not\xe1vel pelo estilo do que pela autenticidade dos fatos.")
A.eXA=new B.f(2934.82,"45.")
A.f9y=new B.f(2936.4,"Andr\xe9 Morel\xea, 1727.")
A.eRr=new B.f(2939.86,"a 1819.")
A.eYk=new B.f(2941.92,"Abad, literato e economista franc\xeas, colaborador da enciclop\xe9dia.")
A.eZO=new B.f(2947.69,"46.")
A.eOf=new B.f(2949.39,"Cretia em Guilhomei de Lamonionon de Malexerbes, 1721 a 1794, mas distrado de grande reputa\xe7\xe3o, ministro sobre Lu\xeds 16,")
A.f7H=new B.f(2961.99,"que ele defendeu perante a conven\xe7\xe3o, morreu no Cadafalso.")
A.f29=new B.f(2966.49,"47.")
A.eIG=new B.f(2967.97,"Denis de Derot 1713 a 1784, Fil\xf3sofo Franzeis, ardente propagandista das ideias filos\xf3ficas do s\xe9culo XVIII,")
A.eXE=new B.f(2979.57,"um dos fundadores da enciclop\xe9dia, deixou v\xe1rias obras importantes.")
A.eYa=new B.f(2984.82,"48.")
A.f6Z=new B.f(2986.4,"Claude Ariane Elv\xe9tios, 1715 a 1771, literato e fil\xf3sofo franzeis, autor do livro do Esp\xedrito.")
A.eBQ=new B.f(2997.1,"49.")
A.f1l=new B.f(2998.72,"Jorge Luiz Lecler de Buffon, 1707 a 1778.")
A.eVB=new B.f(3005.3,"Naturalista e escritor franc\xeas.")
A.eS7=new B.f(3007.88,"Autor da Hist\xf3ria Natural.")
A.f8T=new B.f(3009.85,"50.")
A.eQq=new B.f(3011.23,"Jean-Jacques Rousseau, 1712.1778.")
A.eH8=new B.f(3016.63,"Fil\xf3sofo e escritor franc\xeas, nascido em Genebra, autor da Novela Oisa, do contrato social, do Emilio ou da educa\xe7\xe3o, com fiss\xf5es e discurso sobre asci\xeancias e")
A.f0G=new B.f(3028.75,"as artes e sobre a origem da desigualdade.")
A.eX9=new B.f(3031.75,"51.")
A.eXS=new B.f(3033.13,"David Hill, 1711.")
A.eMv=new B.f(3036.81,"1776.")
A.f_e=new B.f(3038.43,"Philosophie historiador ingl\xeas, criador da filosofia fenomenista, autor de um c\xe9lebre-in-sai, sobre o entendimento humano.")
A.eJB=new B.f(3047.15,"52.")
A.f6U=new B.f(3048.65,"Paul Henry Holbach, 1723.")
A.eSt=new B.f(3052.79,"1789.")
A.eWY=new B.f(3054.49,"Bar\xe3o, fil\xf3sofo materialista franc\xeas, anigo e protetor dos inciclopedistas.")
A.eEQ=new B.f(3060.68,"53.")
A.eNj=new B.f(3062.18,"Gian Lehron de Lambert 1717.")
A.eV7=new B.f(3066.98,"1783.")
A.f9q=new B.f(3068.54,"C\xe9lebrei escritor, fil\xf3sofo e matem\xe1tico franc\xeas, um dos fundadores da enciclop\xe9dia 54.")
A.f45=new B.f(3076.12,"Publica\xe7\xe3o monumental dirigida por de Lambert e de Der\xf4, que foi uma verdadeira m\xe1quina de guerra Posta ao servi\xe7o das doutrinas filos\xf3ficas do s\xe9culo 18, 1751,")
A.eE7=new B.f(3089.03,"1772, 55, Nicolaum-Makiavelli, 1469, 1527, Pol\xedtico e Historiador italiano,")
A.eWZ=new B.f(3100.81,"autor das d\xe9cadas sobre t\xedtulos Livio e do Pr\xedncipe.")
A.eTa=new B.f(3104.45,"56.")
A.faA=new B.f(3105.89,"Galileu Galilei.")
A.eCy=new B.f(3107.05,"1564,642, ilustre matem\xe1tico, f\xedsico e astr\xf4nomo italiano, nascido em Pisa.")
A.eZT=new B.f(3116.84,"Proclamou partilhando a teoria de Copernico que o Sol, e n\xe3o a Terra, \xe9 o Centro do Mundo Planet\xe1rio, e que a Terra gira em torno")
A.eY7=new B.f(3126.24,"de si mesma, e tem tamb\xe9m, como os outros planetas, o movimento de transla\xe7\xe3o ao redor do Sol.")
A.eTM=new B.f(3132.76,"Foi por isso denunciado como hered e, obrigado pela inquisi\xe7\xe3o, a abijurar de joelhos as suas afirma\xe7\xf5es, 1633.")
A.eLT=new B.f(3142.9,"Em depois dessa abjura\xe7\xe3o, que o livr\xf4 da fogueira foi condenado ao cativeiro e morreu cego alguns anos mais tarde, \xe9 famosa sua frase, e, por")
A.eL4=new B.f(3153.94,"si, move, e, com tudo, se move, que teria preferido ao ser obrigado a abjurar.")
A.eTf=new B.f(3160.46,"57.")
A.f2F=new B.f(3161.83,"Cartas sat\xedricas que Montesquio publicou em 1721 sob o an\xf4nimo.")
A.eMT=new B.f(3167.97,"\xc9 uma correspond\xeancia imagin\xe1ria de dois persas chegados a Europa, Rika e Osbeck dirigida aos seus amigos da Persia e na qual o autor passe em")
A.f2L=new B.f(3177.95,"revista, com plena liberdade, a pol\xedtica, a religi\xe3o e toda a sociedade francesa de sua \xe9poca.")
A.ePS=new B.f(3185.65,"58.")
A.eJ6=new B.f(3187.06,"obra publicada em 1758 e na qual elvetios aconselho materialismo, tendo provocado os mais vivos protestos.")
A.c9h=w([A.eNw,A.f84,A.eQ6,A.f3m,A.f_U,A.eI8,A.eP7,A.eQ1,A.f4j,A.eQb,A.f7d,A.eJ4,A.f9V,A.eFs,A.fad,A.eIP,A.fa1,A.eGr,A.eTU,A.eMY,A.eF5,A.eWm,A.f1R,A.eO9,A.eXZ,A.eGX,A.f_m,A.eCQ,A.f3Z,A.eDu,A.eJX,A.eHa,A.f8m,A.eT5,A.eN_,A.eAt,A.eV3,A.eGv,A.eIS,A.eMN,A.eV2,A.eRE,A.eB8,A.eHI,A.eCW,A.eV9,A.eWj,A.f5b,A.eGE,A.f2A,A.eZA,A.eYp,A.faR,A.f4v,A.eYg,A.f_y,A.eTJ,A.eAO,A.eOG,A.eLn,A.eTG,A.eWU,A.eLL,A.f8e,A.f0C,A.eWH,A.eMl,A.f17,A.eDJ,A.eJV,A.f2U,A.eCc,A.eKR,A.eXu,A.eH5,A.eTB,A.eH2,A.eUt,A.eNX,A.f0z,A.eWl,A.eXa,A.f4q,A.f2r,A.eF4,A.eLa,A.eP5,A.eVx,A.eMt,A.eIN,A.fa0,A.fa4,A.eFS,A.eHo,A.eVe,A.f6g,A.eVi,A.eWA,A.f1K,A.eCT,A.eIV,A.fal,A.eU5,A.ePi,A.f8i,A.eTO,A.eJf,A.eXv,A.eTL,A.eQB,A.eKa,A.f4l,A.eY6,A.f5m,A.eAn,A.eCj,A.eW5,A.eSj,A.eTj,A.eKn,A.f2R,A.fb8,A.eYF,A.eTc,A.eRk,A.eR0,A.eTo,A.eZH,A.eZL,A.f8K,A.eX2,A.f4B,A.eNO,A.f8E,A.eQs,A.eY9,A.faw,A.f5u,A.eBh,A.eHO,A.eKx,A.eTD,A.f8s,A.f7Q,A.eXs,A.eHP,A.eKJ,A.f7G,A.f1S,A.eT_,A.eZg,A.eHM,A.f8Z,A.eNK,A.eUT,A.eSe,A.eIm,A.eLB,A.eQH,A.eH7,A.f7J,A.eQQ,A.eCC,A.f6n,A.f7U,A.f99,A.eWw,A.eTC,A.eFx,A.f0B,A.eSS,A.eFI,A.eMz,A.f4c,A.eYG,A.f9G,A.eHH,A.eQZ,A.eUm,A.f4w,A.eIx,A.f9F,A.eDT,A.eF3,A.eMU,A.eOh,A.eBS,A.f1y,A.f7z,A.eYl,A.eEa,A.f5y,A.f9K,A.eHb,A.eEs,A.eF8,A.ePt,A.eE8,A.eYh,A.f4T,A.eFe,A.eId,A.faQ,A.eHm,A.eWC,A.ePJ,A.eV_,A.eVc,A.f95,A.eLH,A.eJz,A.eLb,A.eJn,A.eOb,A.eQx,A.f_B,A.eKr,A.eVb,A.eKF,A.fbl,A.ePE,A.f9e,A.eBv,A.f7t,A.f9I,A.eN9,A.fbo,A.f6_,A.f3_,A.eGp,A.eHe,A.eQa,A.eTm,A.eCS,A.eZB,A.ePP,A.f7i,A.f0D,A.faW,A.eSJ,A.eD2,A.eWF,A.eBw,A.eT8,A.f9t,A.f5O,A.faI,A.f3p,A.eDh,A.f5k,A.eHR,A.f7m,A.f0x,A.eMg,A.f7M,A.eUA,A.f_s,A.eUc,A.f9n,A.eG5,A.eT9,A.eU7,A.eRV,A.eIW,A.eWg,A.f2x,A.f6t,A.eC3,A.f9S,A.eSG,A.f8H,A.eFJ,A.faL,A.eCO,A.eYL,A.f1N,A.f9R,A.eUo,A.eVG,A.eDZ,A.eKs,A.eIf,A.f0_,A.eX0,A.eY_,A.f18,A.eP2,A.f_x,A.eKi,A.f6D,A.f6q,A.eAM,A.f0p,A.eWv,A.eIC,A.f7R,A.f_K,A.f0j,A.eIb,A.eBP,A.eTX,A.f0e,A.faP,A.eSC,A.eXc,A.f9W,A.f54,A.eXb,A.eOs,A.eMX,A.eIX,A.eSM,A.f4i,A.eC5,A.eJC,A.f8F,A.f4K,A.f69,A.f0s,A.eYA,A.eIk,A.far,A.ePU,A.f9m,A.eT0,A.eP6,A.ePB,A.eQ8,A.f6I,A.eHB,A.f3x,A.eJd,A.f50,A.f9C,A.eC0,A.eIe,A.eMo,A.f2D,A.eD3,A.eGb,A.f5P,A.eSd,A.fa_,A.eEz,A.f1X,A.eRw,A.eQd,A.eZ1,A.eDE,A.f3a,A.f_r,A.eK5,A.f_X,A.eDo,A.eBM,A.eZw,A.f1T,A.eUk,A.f1u,A.eDb,A.eLl,A.eIl,A.eNA,A.eRq,A.eCk,A.eDR,A.f7T,A.eD1,A.eKh,A.faT,A.fbs,A.f76,A.eOy,A.eSD,A.f4b,A.f4n,A.eAG,A.eAx,A.eCm,A.eJ0,A.ePv,A.faf,A.f2K,A.eLt,A.f67,A.eZy,A.eBG,A.f1a,A.f2O,A.eCI,A.f5A,A.eJu,A.f0Y,A.f7s,A.eML,A.f0i,A.eUC,A.eLV,A.eSL,A.eTx,A.eSo,A.eJ5,A.eWp,A.eOX,A.eVw,A.eYI,A.f2G,A.eDW,A.eRK,A.eWE,A.eT6,A.fae,A.eNg,A.eNy,A.f1e,A.f2a,A.eZJ,A.eQ3,A.eTk,A.eYo,A.eNf,A.f1E,A.eLY,A.eEw,A.eJD,A.eZN,A.eU0,A.eAY,A.eKD,A.f1m,A.f7_,A.f0T,A.f_7,A.eAJ,A.f7B,A.f3b,A.eG_,A.eLC,A.eJF,A.ePq,A.eCq,A.eGh,A.f6N,A.eGq,A.eBy,A.f6V,A.eRy,A.eDc,A.f4N,A.f7O,A.f6L,A.f1_,A.f1o,A.eRQ,A.f6C,A.f8Q,A.f44,A.eXA,A.f9y,A.eRr,A.eYk,A.eZO,A.eOf,A.f7H,A.f29,A.eIG,A.eXE,A.eYa,A.f6Z,A.eBQ,A.f1l,A.eVB,A.eS7,A.f8T,A.eQq,A.eH8,A.f0G,A.eX9,A.eXS,A.eMv,A.f_e,A.eJB,A.f6U,A.eSt,A.eWY,A.eEQ,A.eNj,A.eV7,A.f9q,A.f45,A.eE7,A.eWZ,A.eTa,A.faA,A.eCy,A.eZT,A.eY7,A.eTM,A.eLT,A.eL4,A.eTf,A.f2F,A.eMT,A.f2L,A.ePS,A.eJ6],x.v)
A.d1o=new C.a4(A.dgH,[A.czK,A.chY,A.cpk,A.cXO,A.cnp,A.c6W,A.cgF,A.c7F,A.cdh,A.c7r,A.cs6,A.cYc,A.cXG,A.cCJ,A.cE4,A.cRM,A.ceJ,A.clv,A.ceC,A.cuI,A.cfy,A.cHj,A.cvD,A.ctd,A.cyt,A.caX,A.ciZ,A.caO,A.cKx,A.cPc,A.cCD,A.csR,A.caa,A.cHd,A.cVb,A.cto,A.cXM,A.cVA,A.cgk,A.cyf,A.czR,A.c8D,A.cEC,A.cjc,A.ckA,A.cmG,A.c9h],x.G)
A.bKk=new B.aj("etica-a-nicomaco",0,"Apresenta\xe7\xe3o da Obra","1:01","/audiobooks/etica-a-nicomaco/intro.mp3","/audiobooks/etica-a-nicomaco/intro.srt",!0)
A.bOe=new B.aj("etica-a-nicomaco",1,"Cap\xedtulo 01 \u2014 Livro I","55:37","/audiobooks/etica-a-nicomaco/capitulo-02/audiobook-capitulo-01.mp3","/audiobooks/etica-a-nicomaco/capitulo-02/capitulo-01.srt",!0)
A.bOi=new B.aj("etica-a-nicomaco",2,"Cap\xedtulo 02 \u2014 Livro II","40:01","/audiobooks/etica-a-nicomaco/capitulo-03/audiobook-capitulo-02.mp3","/audiobooks/etica-a-nicomaco/capitulo-03/capitulo-02.srt",!0)
A.bLi=new B.aj("etica-a-nicomaco",3,"Cap\xedtulo 03 \u2014 Livro III","1:02:36","/audiobooks/etica-a-nicomaco/capitulo-04/audiobook-capitulo-03.mp3","/audiobooks/etica-a-nicomaco/capitulo-04/capitulo-03.srt",!0)
A.bKt=new B.aj("etica-a-nicomaco",4,"Cap\xedtulo 04 \u2014 Livro IV","57:21","/audiobooks/etica-a-nicomaco/capitulo-05/audiobook-capitulo-04.mp3","/audiobooks/etica-a-nicomaco/capitulo-05/capitulo-04.srt",!0)
A.bNg=new B.aj("etica-a-nicomaco",5,"Cap\xedtulo 05 \u2014 Livro IX","54:20","/audiobooks/etica-a-nicomaco/capitulo-06/audiobook-capitulo-09.mp3","/audiobooks/etica-a-nicomaco/capitulo-06/capitulo-09.srt",!0)
A.bNa=new B.aj("etica-a-nicomaco",6,"Cap\xedtulo 06 \u2014 Livro V","1:05:16","/audiobooks/etica-a-nicomaco/capitulo-07/audiobook-capitulo-05.mp3","/audiobooks/etica-a-nicomaco/capitulo-07/capitulo-05.srt",!0)
A.bNG=new B.aj("etica-a-nicomaco",7,"Cap\xedtulo 07 \u2014 Livro VI","44:18","/audiobooks/etica-a-nicomaco/capitulo-08/audiobook-capitulo-06.mp3","/audiobooks/etica-a-nicomaco/capitulo-08/capitulo-06.srt",!0)
A.bJq=new B.aj("etica-a-nicomaco",8,"Cap\xedtulo 08 \u2014 Livro VII","1:05:38","/audiobooks/etica-a-nicomaco/capitulo-09/audiobook-capitulo-07.mp3","/audiobooks/etica-a-nicomaco/capitulo-09/capitulo-07.srt",!0)
A.bOj=new B.aj("etica-a-nicomaco",9,"Cap\xedtulo 09 \u2014 Livro VIII","58:33","/audiobooks/etica-a-nicomaco/capitulo-10/audiobook-capitulo-08.mp3","/audiobooks/etica-a-nicomaco/capitulo-10/capitulo-08.srt",!0)
A.bOb=new B.aj("etica-a-nicomaco",10,"Cap\xedtulo 10 \u2014 Livro X","1:00:59","/audiobooks/etica-a-nicomaco/capitulo-11/audiobook-capitulo-10.mp3","/audiobooks/etica-a-nicomaco/capitulo-11/capitulo-10.srt",!0)
A.c92=w([A.bKk,A.bOe,A.bOi,A.bLi,A.bKt,A.bNg,A.bNa,A.bNG,A.bJq,A.bOj,A.bOb],x.b)
A.bPV=new B.aj("o-contrato-social",0,"Cap\xedtulo 01 \u2014 Livro 1 - Capitulo I: Assunto deste primeiro livro","2:18","/audiobooks/o-contrato-social/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/o-contrato-social/capitulo-01/capitulo-01.srt",!0)
A.bPJ=new B.aj("o-contrato-social",1,"Cap\xedtulo 02 \u2014 Livro 1 - Capitulo II: Sociedades primitivas","4:15","/audiobooks/o-contrato-social/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/o-contrato-social/capitulo-02/capitulo-02.srt",!0)
A.bNW=new B.aj("o-contrato-social",2,"Cap\xedtulo 03 \u2014 Livro 1 - Capitulo III: O direito do mais forte","2:12","/audiobooks/o-contrato-social/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/o-contrato-social/capitulo-03/capitulo-03.srt",!0)
A.bMv=new B.aj("o-contrato-social",3,"Cap\xedtulo 04 \u2014 Livro 1 - Capitulo IV: Da escravid\xe3o","9:22","/audiobooks/o-contrato-social/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/o-contrato-social/capitulo-04/capitulo-04.srt",!0)
A.bIX=new B.aj("o-contrato-social",4,"Cap\xedtulo 05 \u2014 Livro 1 - Capitulo V: De como se torna necess\xe1rio remontar-se a uma primeira conven\xe7\xe3o","1:59","/audiobooks/o-contrato-social/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/o-contrato-social/capitulo-05/capitulo-05.srt",!0)
A.bQ8=new B.aj("o-contrato-social",5,"Cap\xedtulo 06 \u2014 Livro 1 - Capitulo VI: Do pacto social","4:17","/audiobooks/o-contrato-social/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/o-contrato-social/capitulo-06/capitulo-06.srt",!0)
A.bJh=new B.aj("o-contrato-social",6,"Cap\xedtulo 07 \u2014 Livro 1 - Capitulo VII: Do soberano","4:25","/audiobooks/o-contrato-social/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/o-contrato-social/capitulo-07/capitulo-07.srt",!0)
A.bM2=new B.aj("o-contrato-social",7,"Cap\xedtulo 08 \u2014 Livro 1 - Capitulo VIII: Do estado civil","2:17","/audiobooks/o-contrato-social/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/o-contrato-social/capitulo-08/capitulo-08.srt",!0)
A.bLK=new B.aj("o-contrato-social",8,"Cap\xedtulo 09 \u2014 Livro 1 - Capitulo IX: Do dom\xednio real","5:59","/audiobooks/o-contrato-social/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/o-contrato-social/capitulo-09/capitulo-09.srt",!0)
A.bPQ=new B.aj("o-contrato-social",9,"Cap\xedtulo 10 \u2014 Livro 2 - Capitulo I: A soberania \xe9 inalien\xe1vel","2:22","/audiobooks/o-contrato-social/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/o-contrato-social/capitulo-10/capitulo-10.srt",!0)
A.bKP=new B.aj("o-contrato-social",10,"Cap\xedtulo 11 \u2014 Livro 2 - Capitulo II: A soberania \xe9 indivis\xedvel","3:56","/audiobooks/o-contrato-social/capitulo-11/audiobook-capitulo-11.mp3","/audiobooks/o-contrato-social/capitulo-11/capitulo-11.srt",!0)
A.bLW=new B.aj("o-contrato-social",11,"Cap\xedtulo 12 \u2014 Livro 2 - Capitulo III: Se a vontade geral pode errar","2:18","/audiobooks/o-contrato-social/capitulo-12/audiobook-capitulo-12.mp3","/audiobooks/o-contrato-social/capitulo-12/capitulo-12.srt",!0)
A.bOl=new B.aj("o-contrato-social",12,"Cap\xedtulo 13 \u2014 Livro 2 - Capitulo IV: Limites do poder soberano","8:07","/audiobooks/o-contrato-social/capitulo-13/audiobook-capitulo-13.mp3","/audiobooks/o-contrato-social/capitulo-13/capitulo-13.srt",!0)
A.bJy=new B.aj("o-contrato-social",13,"Cap\xedtulo 14 \u2014 Livro 2 - Capitulo V: Do direito de vida e morte","4:11","/audiobooks/o-contrato-social/capitulo-14/audiobook-capitulo-14.mp3","/audiobooks/o-contrato-social/capitulo-14/capitulo-14.srt",!0)
A.bLd=new B.aj("o-contrato-social",14,"Cap\xedtulo 15 \u2014 Livro 2 - Capitulo VI: Da lei","6:31","/audiobooks/o-contrato-social/capitulo-15/audiobook-capitulo-15.mp3","/audiobooks/o-contrato-social/capitulo-15/capitulo-15.srt",!0)
A.bJP=new B.aj("o-contrato-social",15,"Cap\xedtulo 16 \u2014 Livro 2 - Capitulo VII: Do legislador","8:14","/audiobooks/o-contrato-social/capitulo-16/audiobook-capitulo-16.mp3","/audiobooks/o-contrato-social/capitulo-16/capitulo-16.srt",!0)
A.bJE=new B.aj("o-contrato-social",16,"Cap\xedtulo 17 \u2014 Livro 2 - Capitulo VIII: Do povo","4:23","/audiobooks/o-contrato-social/capitulo-17/audiobook-capitulo-17.mp3","/audiobooks/o-contrato-social/capitulo-17/capitulo-17.srt",!0)
A.bKX=new B.aj("o-contrato-social",17,"Cap\xedtulo 18 \u2014 Livro 2 - Capitulo IX: Continua\xe7\xe3o do cap\xedtulo anterior","5:15","/audiobooks/o-contrato-social/capitulo-18/audiobook-capitulo-18.mp3","/audiobooks/o-contrato-social/capitulo-18/capitulo-18.srt",!0)
A.bOA=new B.aj("o-contrato-social",18,"Cap\xedtulo 19 \u2014 Livro 2 - Capitulo X: Continua\xe7\xe3o do cap\xedtulo precedente","5:57","/audiobooks/o-contrato-social/capitulo-19/audiobook-capitulo-19.mp3","/audiobooks/o-contrato-social/capitulo-19/capitulo-19.srt",!0)
A.bM4=new B.aj("o-contrato-social",19,"Cap\xedtulo 20 \u2014 Livro 2 - Capitulo XI: Diversos sistemas de legisla\xe7\xe3o","4:14","/audiobooks/o-contrato-social/capitulo-20/audiobook-capitulo-20.mp3","/audiobooks/o-contrato-social/capitulo-20/capitulo-20.srt",!0)
A.bQa=new B.aj("o-contrato-social",20,"Cap\xedtulo 21 \u2014 Livro 2 - Capitulo XII: Divis\xe3o das leis","2:55","/audiobooks/o-contrato-social/capitulo-21/audiobook-capitulo-21.mp3","/audiobooks/o-contrato-social/capitulo-21/capitulo-21.srt",!0)
A.bQC=new B.aj("o-contrato-social",21,"Cap\xedtulo 22 \u2014 Livro 3 - Capitulo I: Do governo em geral","11:45","/audiobooks/o-contrato-social/capitulo-22/audiobook-capitulo-22.mp3","/audiobooks/o-contrato-social/capitulo-22/capitulo-22.srt",!0)
A.bLO=new B.aj("o-contrato-social",22,"Cap\xedtulo 23 \u2014 Livro 3 - Capitulo II: Do princ\xedpio que constitui as diversas formas de governo","5:34","/audiobooks/o-contrato-social/capitulo-23/audiobook-capitulo-23.mp3","/audiobooks/o-contrato-social/capitulo-23/capitulo-23.srt",!0)
A.bNn=new B.aj("o-contrato-social",23,"Cap\xedtulo 24 \u2014 Livro 3 - Capitulo III: Divis\xe3o dos governos","2:42","/audiobooks/o-contrato-social/capitulo-24/audiobook-capitulo-24.mp3","/audiobooks/o-contrato-social/capitulo-24/capitulo-24.srt",!0)
A.bQM=new B.aj("o-contrato-social",24,"Cap\xedtulo 25 \u2014 Livro 3 - Capitulo IV: Da democracia","4:16","/audiobooks/o-contrato-social/capitulo-25/audiobook-capitulo-25.mp3","/audiobooks/o-contrato-social/capitulo-25/capitulo-25.srt",!0)
A.bLp=new B.aj("o-contrato-social",25,"Cap\xedtulo 26 \u2014 Livro 3 - Capitulo V: Da aristocracia","4:07","/audiobooks/o-contrato-social/capitulo-26/audiobook-capitulo-26.mp3","/audiobooks/o-contrato-social/capitulo-26/capitulo-26.srt",!0)
A.bJv=new B.aj("o-contrato-social",26,"Cap\xedtulo 27 \u2014 Livro 3 - Capitulo VI: Da monarquia","11:51","/audiobooks/o-contrato-social/capitulo-27/audiobook-capitulo-27.mp3","/audiobooks/o-contrato-social/capitulo-27/capitulo-27.srt",!0)
A.bPk=new B.aj("o-contrato-social",27,"Cap\xedtulo 28 \u2014 Livro 3 - Capitulo VII: Dos governos mistos","2:10","/audiobooks/o-contrato-social/capitulo-28/audiobook-capitulo-28.mp3","/audiobooks/o-contrato-social/capitulo-28/capitulo-28.srt",!0)
A.bJO=new B.aj("o-contrato-social",28,"Cap\xedtulo 29 \u2014 Livro 3 - Capitulo VIII: Qualquer forma de governo n\xe3o \xe9 pr\xf3pria para cada pa\xeds","10:42","/audiobooks/o-contrato-social/capitulo-29/audiobook-capitulo-29.mp3","/audiobooks/o-contrato-social/capitulo-29/capitulo-29.srt",!0)
A.bPd=new B.aj("o-contrato-social",29,"Cap\xedtulo 30 \u2014 Livro 3 - Capitulo IX: Caracteres de um bom governo","2:03","/audiobooks/o-contrato-social/capitulo-30/audiobook-capitulo-30.mp3","/audiobooks/o-contrato-social/capitulo-30/capitulo-30.srt",!0)
A.bJd=new B.aj("o-contrato-social",30,"Cap\xedtulo 31 \u2014 Livro 3 - Capitulo X: Do abuso do governo e a sua propens\xe3o \xe0 degenera\xe7\xe3o","3:48","/audiobooks/o-contrato-social/capitulo-31/audiobook-capitulo-31.mp3","/audiobooks/o-contrato-social/capitulo-31/capitulo-31.srt",!0)
A.bKg=new B.aj("o-contrato-social",31,"Cap\xedtulo 32 \u2014 Livro 3 - Capitulo XI: Da morte do corpo pol\xedtico","2:27","/audiobooks/o-contrato-social/capitulo-32/audiobook-capitulo-32.mp3","/audiobooks/o-contrato-social/capitulo-32/capitulo-32.srt",!0)
A.bKZ=new B.aj("o-contrato-social",32,"Cap\xedtulo 33 \u2014 Livro 3 - Capitulo XII: Como se mant\xe9m a autoridade soberana","1:58","/audiobooks/o-contrato-social/capitulo-33/audiobook-capitulo-33.mp3","/audiobooks/o-contrato-social/capitulo-33/capitulo-33.srt",!0)
A.bMJ=new B.aj("o-contrato-social",33,"Cap\xedtulo 34 \u2014 Livro 3 - Capitulo XIII: Continua\xe7\xe3o","3:09","/audiobooks/o-contrato-social/capitulo-34/audiobook-capitulo-34.mp3","/audiobooks/o-contrato-social/capitulo-34/capitulo-34.srt",!0)
A.bOm=new B.aj("o-contrato-social",34,"Cap\xedtulo 35 \u2014 Livro 3 - Capitulo XIV: Continua\xe7\xe3o","1:42","/audiobooks/o-contrato-social/capitulo-35/audiobook-capitulo-35.mp3","/audiobooks/o-contrato-social/capitulo-35/capitulo-35.srt",!0)
A.bJx=new B.aj("o-contrato-social",35,"Cap\xedtulo 36 \u2014 Livro 3 - Capitulo XV: Dos deputados ou representantes","7:07","/audiobooks/o-contrato-social/capitulo-36/audiobook-capitulo-36.mp3","/audiobooks/o-contrato-social/capitulo-36/capitulo-36.srt",!0)
A.bKV=new B.aj("o-contrato-social",36,"Cap\xedtulo 37 \u2014 Livro 3 - Capitulo XVI: A institui\xe7\xe3o do governo n\xe3o \xe9 um contrato","2:22","/audiobooks/o-contrato-social/capitulo-37/audiobook-capitulo-37.mp3","/audiobooks/o-contrato-social/capitulo-37/capitulo-37.srt",!0)
A.bKr=new B.aj("o-contrato-social",37,"Cap\xedtulo 38 \u2014 Livro 3 - Capitulo XVII: Da institui\xe7\xe3o do governo","2:20","/audiobooks/o-contrato-social/capitulo-38/audiobook-capitulo-38.mp3","/audiobooks/o-contrato-social/capitulo-38/capitulo-38.srt",!0)
A.bO4=new B.aj("o-contrato-social",38,"Cap\xedtulo 39 \u2014 Livro 3 - Capitulo XVIII: Meios de prever as usurpa\xe7\xf5es do governo","3:50","/audiobooks/o-contrato-social/capitulo-39/audiobook-capitulo-39.mp3","/audiobooks/o-contrato-social/capitulo-39/capitulo-39.srt",!0)
A.bKa=new B.aj("o-contrato-social",39,"Cap\xedtulo 40 \u2014 Livro 4 - Capitulo I: A vontade geral \xe9 indestrut\xedvel","4:25","/audiobooks/o-contrato-social/capitulo-40/audiobook-capitulo-40.mp3","/audiobooks/o-contrato-social/capitulo-40/capitulo-40.srt",!0)
A.bP8=new B.aj("o-contrato-social",40,"Cap\xedtulo 41 \u2014 Livro 4 - Capitulo II: Dos sufr\xe1gios","5:40","/audiobooks/o-contrato-social/capitulo-41/audiobook-capitulo-41.mp3","/audiobooks/o-contrato-social/capitulo-41/capitulo-41.srt",!0)
A.bQe=new B.aj("o-contrato-social",41,"Cap\xedtulo 42 \u2014 Livro 4 - Capitulo III: Das elei\xe7\xf5es","4:13","/audiobooks/o-contrato-social/capitulo-42/audiobook-capitulo-42.mp3","/audiobooks/o-contrato-social/capitulo-42/capitulo-42.srt",!0)
A.bOq=new B.aj("o-contrato-social",42,"Cap\xedtulo 43 \u2014 Livro 4 - Capitulo IV: Dos com\xedcios romanos","21:33","/audiobooks/o-contrato-social/capitulo-43/audiobook-capitulo-43.mp3","/audiobooks/o-contrato-social/capitulo-43/capitulo-43.srt",!0)
A.bN5=new B.aj("o-contrato-social",43,"Cap\xedtulo 44 \u2014 Livro 4 - Capitulo V: Do tribunado","3:57","/audiobooks/o-contrato-social/capitulo-44/audiobook-capitulo-44.mp3","/audiobooks/o-contrato-social/capitulo-44/capitulo-44.srt",!0)
A.bOt=new B.aj("o-contrato-social",44,"Cap\xedtulo 45 \u2014 Livro 4 - Capitulo VI: Da ditadura","6:13","/audiobooks/o-contrato-social/capitulo-45/audiobook-capitulo-45.mp3","/audiobooks/o-contrato-social/capitulo-45/capitulo-45.srt",!0)
A.bOY=new B.aj("o-contrato-social",45,"Cap\xedtulo 46 \u2014 Livro 4 - Capitulo VII: Da censura","3:16","/audiobooks/o-contrato-social/capitulo-46/audiobook-capitulo-46.mp3","/audiobooks/o-contrato-social/capitulo-46/capitulo-46.srt",!0)
A.bMC=new B.aj("o-contrato-social",46,"Cap\xedtulo 47 \u2014 Livro 4 - Capitulo VIII: Da religi\xe3o civil","21:27","/audiobooks/o-contrato-social/capitulo-47/audiobook-capitulo-47.mp3","/audiobooks/o-contrato-social/capitulo-47/capitulo-47.srt",!0)
A.bJi=new B.aj("o-contrato-social",47,"Cap\xedtulo 48 \u2014 Livro 4 - Capitulo IX: Conclus\xe3o","0:31","/audiobooks/o-contrato-social/capitulo-48/audiobook-capitulo-48.mp3","/audiobooks/o-contrato-social/capitulo-48/capitulo-48.srt",!0)
A.cqt=w([A.bPV,A.bPJ,A.bNW,A.bMv,A.bIX,A.bQ8,A.bJh,A.bM2,A.bLK,A.bPQ,A.bKP,A.bLW,A.bOl,A.bJy,A.bLd,A.bJP,A.bJE,A.bKX,A.bOA,A.bM4,A.bQa,A.bQC,A.bLO,A.bNn,A.bQM,A.bLp,A.bJv,A.bPk,A.bJO,A.bPd,A.bJd,A.bKg,A.bKZ,A.bMJ,A.bOm,A.bJx,A.bKV,A.bKr,A.bO4,A.bKa,A.bP8,A.bQe,A.bOq,A.bN5,A.bOt,A.bOY,A.bMC,A.bJi],x.b)
A.bNN=new B.aj("o-leviata",0,"Cap\xedtulo 01 \u2014 Introdu\xe7\xe3o","5:52","/audiobooks/o-leviata/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/o-leviata/capitulo-01/capitulo-01.srt",!0)
A.bL_=new B.aj("o-leviata",1,"Cap\xedtulo 02 \u2014 Cap\xedtulo I \u2014 Da sensa\xe7\xe3o","4:52","/audiobooks/o-leviata/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/o-leviata/capitulo-02/capitulo-02.srt",!0)
A.bOH=new B.aj("o-leviata",2,"Cap\xedtulo 03 \u2014 Cap\xedtulo II \u2014 Da imagina\xe7\xe3o","15:16","/audiobooks/o-leviata/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/o-leviata/capitulo-03/capitulo-03.srt",!0)
A.bQ6=new B.aj("o-leviata",3,"Cap\xedtulo 04 \u2014 Cap\xedtulo III \u2014 Da consequ\xeancia ou cadeia de imagina\xe7\xf5es","12:41","/audiobooks/o-leviata/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/o-leviata/capitulo-04/capitulo-04.srt",!0)
A.bNc=new B.aj("o-leviata",4,"Cap\xedtulo 05 \u2014 Cap\xedtulo IV \u2014 Da linguagem","23:31","/audiobooks/o-leviata/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/o-leviata/capitulo-05/capitulo-05.srt",!0)
A.bNV=new B.aj("o-leviata",5,"Cap\xedtulo 06 \u2014 Cap\xedtulo V \u2014 Da raz\xe3o e da ci\xeancia","17:18","/audiobooks/o-leviata/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/o-leviata/capitulo-06/capitulo-06.srt",!0)
A.bNT=new B.aj("o-leviata",6,"Cap\xedtulo 07 \u2014 Cap\xedtulo VI \u2014 Da origem interna dos movimentos volunt\xe1rios vulgarmente chamados paix\xf5es: e da linguagem que os exprime","28:18","/audiobooks/o-leviata/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/o-leviata/capitulo-07/capitulo-07.srt",!0)
A.bLG=new B.aj("o-leviata",7,"Cap\xedtulo 08 \u2014 Cap\xedtulo VII \u2014 Dos fins ou resolu\xe7\xf5es do discurso","8:19","/audiobooks/o-leviata/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/o-leviata/capitulo-08/capitulo-08.srt",!0)
A.bN3=new B.aj("o-leviata",8,"Cap\xedtulo 09 \u2014 Cap\xedtulo VIII \u2014 Das virtudes vulgarmente chamadas intelectuais, e dos defeitos contr\xe1rios a estas","30:34","/audiobooks/o-leviata/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/o-leviata/capitulo-09/capitulo-09.srt",!0)
A.bOX=new B.aj("o-leviata",9,"Cap\xedtulo 10 \u2014 Cap\xedtulo IX \u2014 Dos diferentes objetos do conhecimento","1:25","/audiobooks/o-leviata/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/o-leviata/capitulo-10/capitulo-10.srt",!0)
A.bOc=new B.aj("o-leviata",10,"Cap\xedtulo 11 \u2014 Cap\xedtulo X \u2014 Do poder, valor, dignidade, honra e merecimento","21:42","/audiobooks/o-leviata/capitulo-11/audiobook-capitulo-11.mp3","/audiobooks/o-leviata/capitulo-11/capitulo-11.srt",!0)
A.bJV=new B.aj("o-leviata",11,"Cap\xedtulo 12 \u2014 Cap\xedtulo XI \u2014 Das diferen\xe7as de costumes","17:35","/audiobooks/o-leviata/capitulo-12/audiobook-capitulo-12.mp3","/audiobooks/o-leviata/capitulo-12/capitulo-12.srt",!0)
A.bJ3=new B.aj("o-leviata",12,"Cap\xedtulo 13 \u2014 Cap\xedtulo XII \u2014 Da religi\xe3o","32:39","/audiobooks/o-leviata/capitulo-13/audiobook-capitulo-13.mp3","/audiobooks/o-leviata/capitulo-13/capitulo-13.srt",!0)
A.bKe=new B.aj("o-leviata",13,"Cap\xedtulo 14 \u2014 Cap\xedtulo XIII \u2014 Da condi\xe7\xe3o natural da humanidade relativamente \xe0 sua felicidade e mis\xe9ria","12:41","/audiobooks/o-leviata/capitulo-14/audiobook-capitulo-14.mp3","/audiobooks/o-leviata/capitulo-14/capitulo-14.srt",!0)
A.bQq=new B.aj("o-leviata",14,"Cap\xedtulo 15 \u2014 Cap\xedtulo XIV \u2014 Da primeira e segunda leis naturais, e dos contratos","28:33","/audiobooks/o-leviata/capitulo-15/audiobook-capitulo-15.mp3","/audiobooks/o-leviata/capitulo-15/capitulo-15.srt",!0)
A.bKw=new B.aj("o-leviata",15,"Cap\xedtulo 16 \u2014 Cap\xedtulo XV \u2014 De outras leis de natureza","34:23","/audiobooks/o-leviata/capitulo-16/audiobook-capitulo-16.mp3","/audiobooks/o-leviata/capitulo-16/capitulo-16.srt",!0)
A.bM7=new B.aj("o-leviata",16,"Cap\xedtulo 17 \u2014 Cap\xedtulo XVI \u2014 Das pessoas, autores e coisas personificadas","10:57","/audiobooks/o-leviata/capitulo-17/audiobook-capitulo-17.mp3","/audiobooks/o-leviata/capitulo-17/capitulo-17.srt",!0)
A.bLR=new B.aj("o-leviata",17,"Cap\xedtulo 18 \u2014 Cap\xedtulo XVII \u2014 Das causas, gera\xe7\xe3o e defini\xe7\xe3o de um Estado","12:34","/audiobooks/o-leviata/capitulo-18/audiobook-capitulo-18.mp3","/audiobooks/o-leviata/capitulo-18/capitulo-18.srt",!0)
A.bP_=new B.aj("o-leviata",18,"Cap\xedtulo 19 \u2014 Cap\xedtulo XVIII \u2014 Dos direitos dos soberanos por institui\xe7\xe3o","23:18","/audiobooks/o-leviata/capitulo-19/audiobook-capitulo-19.mp3","/audiobooks/o-leviata/capitulo-19/capitulo-19.srt",!0)
A.bMr=new B.aj("o-leviata",19,"Cap\xedtulo 20 \u2014 Cap\xedtulo XIX \u2014 Das diversas esp\xe9cies de governos por institui\xe7\xe3o, e da sucess\xe3o do poder soberano","27:29","/audiobooks/o-leviata/capitulo-20/audiobook-capitulo-20.mp3","/audiobooks/o-leviata/capitulo-20/capitulo-20.srt",!0)
A.bON=new B.aj("o-leviata",20,"Cap\xedtulo 21 \u2014 Cap\xedtulo XX \u2014 Do dom\xednio paterno e desp\xf3tico","21:35","/audiobooks/o-leviata/capitulo-21/audiobook-capitulo-21.mp3","/audiobooks/o-leviata/capitulo-21/capitulo-21.srt",!0)
A.bO0=new B.aj("o-leviata",21,"Cap\xedtulo 22 \u2014 Cap\xedtulo XXI \u2014 Da liberdade dos s\xfaditos","27:25","/audiobooks/o-leviata/capitulo-22/audiobook-capitulo-22.mp3","/audiobooks/o-leviata/capitulo-22/capitulo-22.srt",!0)
A.bJD=new B.aj("o-leviata",22,"Cap\xedtulo 23 \u2014 Cap\xedtulo XXII \u2014 Dos sistemas sujeitos, pol\xedticos e privados","30:58","/audiobooks/o-leviata/capitulo-23/audiobook-capitulo-23.mp3","/audiobooks/o-leviata/capitulo-23/capitulo-23.srt",!0)
A.bJ2=new B.aj("o-leviata",23,"Cap\xedtulo 24 \u2014 Cap\xedtulo XXIII \u2014 Dos ministros p\xfablicos do poder soberano","12:00","/audiobooks/o-leviata/capitulo-24/audiobook-capitulo-24.mp3","/audiobooks/o-leviata/capitulo-24/capitulo-24.srt",!0)
A.bJU=new B.aj("o-leviata",24,"Cap\xedtulo 25 \u2014 Cap\xedtulo XXIV \u2014 Da nutri\xe7\xe3o e procria\xe7\xe3o de um Estado","15:43","/audiobooks/o-leviata/capitulo-25/audiobook-capitulo-25.mp3","/audiobooks/o-leviata/capitulo-25/capitulo-25.srt",!0)
A.bN1=new B.aj("o-leviata",25,"Cap\xedtulo 26 \u2014 Cap\xedtulo XXV \u2014 Do conselho","19:42","/audiobooks/o-leviata/capitulo-26/audiobook-capitulo-26.mp3","/audiobooks/o-leviata/capitulo-26/capitulo-26.srt",!0)
A.bOh=new B.aj("o-leviata",26,"Cap\xedtulo 27 \u2014 Cap\xedtulo XXVI \u2014 Das leis civis","51:56","/audiobooks/o-leviata/capitulo-27/audiobook-capitulo-27.mp3","/audiobooks/o-leviata/capitulo-27/capitulo-27.srt",!0)
A.bM5=new B.aj("o-leviata",27,"Cap\xedtulo 28 \u2014 Cap\xedtulo XXVII \u2014 Dos crimes, desculpas e atenuantes","38:24","/audiobooks/o-leviata/capitulo-28/audiobook-capitulo-28.mp3","/audiobooks/o-leviata/capitulo-28/capitulo-28.srt",!0)
A.bMe=new B.aj("o-leviata",28,"Cap\xedtulo 29 \u2014 Cap\xedtulo XXVIII \u2014 Das penas e das recompensas","19:40","/audiobooks/o-leviata/capitulo-29/audiobook-capitulo-29.mp3","/audiobooks/o-leviata/capitulo-29/capitulo-29.srt",!0)
A.bOC=new B.aj("o-leviata",29,"Cap\xedtulo 30 \u2014 Cap\xedtulo XXIX \u2014 Das coisas que enfraquecem ou levam \xe0 dissolu\xe7\xe3o de um Estado","26:47","/audiobooks/o-leviata/capitulo-30/audiobook-capitulo-30.mp3","/audiobooks/o-leviata/capitulo-30/capitulo-30.srt",!0)
A.bJM=new B.aj("o-leviata",30,"Cap\xedtulo 31 \u2014 Cap\xedtulo XXX \u2014 Do cargo do soberano representante","39:41","/audiobooks/o-leviata/capitulo-31/audiobook-capitulo-31.mp3","/audiobooks/o-leviata/capitulo-31/capitulo-31.srt",!0)
A.bOS=new B.aj("o-leviata",31,"Cap\xedtulo 32 \u2014 Cap\xedtulo XXXI \u2014 Do reino de Deus por natureza","28:31","/audiobooks/o-leviata/capitulo-32/audiobook-capitulo-32.mp3","/audiobooks/o-leviata/capitulo-32/capitulo-32.srt",!0)
A.bQJ=new B.aj("o-leviata",32,"Cap\xedtulo 33 \u2014 Cap\xedtulo XXXII \u2014 Dos princ\xedpios da pol\xedtica crist\xe3","13:09","/audiobooks/o-leviata/capitulo-33/audiobook-capitulo-33.mp3","/audiobooks/o-leviata/capitulo-33/capitulo-33.srt",!0)
A.bOW=new B.aj("o-leviata",33,"Cap\xedtulo 34 \u2014 Cap\xedtulo XXXIII \u2014 Do n\xfamero, antiguidade, alcance, autoridade e int\xe9rpretes dos livros das Sagradas Escrituras","28:58","/audiobooks/o-leviata/capitulo-34/audiobook-capitulo-34.mp3","/audiobooks/o-leviata/capitulo-34/capitulo-34.srt",!0)
A.bOZ=new B.aj("o-leviata",34,"Cap\xedtulo 35 \u2014 Cap\xedtulo XXXIV \u2014 Do significado de esp\xedrito santo, anjo e inspira\xe7\xe3o nos livros das Santas Escrituras","34:19","/audiobooks/o-leviata/capitulo-35/audiobook-capitulo-35.mp3","/audiobooks/o-leviata/capitulo-35/capitulo-35.srt",!0)
A.bOJ=new B.aj("o-leviata",35,"Cap\xedtulo 36 \u2014 Cap\xedtulo XXXV \u2014 Do significado de Reino de Deus, Santo nas Escrituras","21:26","/audiobooks/o-leviata/capitulo-36/audiobook-capitulo-36.mp3","/audiobooks/o-leviata/capitulo-36/capitulo-36.srt",!0)
A.bKd=new B.aj("o-leviata",36,"Cap\xedtulo 37 \u2014 Cap\xedtulo XXXVI \u2014 Da palavra de Deus e dos profetas","43:47","/audiobooks/o-leviata/capitulo-37/audiobook-capitulo-37.mp3","/audiobooks/o-leviata/capitulo-37/capitulo-37.srt",!0)
A.bM_=new B.aj("o-leviata",37,"Cap\xedtulo 38 \u2014 Cap\xedtulo XXXVII \u2014 Dos milagres e seu uso","19:31","/audiobooks/o-leviata/capitulo-38/audiobook-capitulo-38.mp3","/audiobooks/o-leviata/capitulo-38/capitulo-38.srt",!0)
A.bJX=new B.aj("o-leviata",38,"Cap\xedtulo 39 \u2014 Cap\xedtulo XXXVIII \u2014 Do significado de vida eterna, inferno, salva\xe7\xe3o, mundo vindouro e reden\xe7\xe3o nas Escrituras","43:16","/audiobooks/o-leviata/capitulo-39/audiobook-capitulo-39.mp3","/audiobooks/o-leviata/capitulo-39/capitulo-39.srt",!0)
A.bPM=new B.aj("o-leviata",39,"Cap\xedtulo 40 \u2014 Cap\xedtulo XXXIX \u2014 Do significado da palavra Igreja nas Escrituras","6:39","/audiobooks/o-leviata/capitulo-40/audiobook-capitulo-40.mp3","/audiobooks/o-leviata/capitulo-40/capitulo-40.srt",!0)
A.bMO=new B.aj("o-leviata",40,"Cap\xedtulo 41 \u2014 Cap\xedtulo XL \u2014 Dos direitos do reino de Deus em Abra\xe3o, Mois\xe9s, nos Sumos e nos Reis de Jud\xe1","26:55","/audiobooks/o-leviata/capitulo-41/audiobook-capitulo-41.mp3","/audiobooks/o-leviata/capitulo-41/capitulo-41.srt",!0)
A.bMM=new B.aj("o-leviata",41,"Cap\xedtulo 42 \u2014 Cap\xedtulo XLI \u2014 Da miss\xe3o de nosso aben\xe7oado Salvador","21:45","/audiobooks/o-leviata/capitulo-42/audiobook-capitulo-42.mp3","/audiobooks/o-leviata/capitulo-42/capitulo-42.srt",!0)
A.bP3=new B.aj("o-leviata",42,"Cap\xedtulo 43 \u2014 Cap\xedtulo XLII \u2014 Do poder eclesi\xe1stico","3:21:09","/audiobooks/o-leviata/capitulo-43/audiobook-capitulo-43.mp3","/audiobooks/o-leviata/capitulo-43/capitulo-43.srt",!0)
A.bP2=new B.aj("o-leviata",43,"Cap\xedtulo 44 \u2014 Cap\xedtulo XLIII \u2014 Do que \xe9 necess\xe1rio para algu\xe9m entrar no reino dos c\xe9us","39:06","/audiobooks/o-leviata/capitulo-44/audiobook-capitulo-44.mp3","/audiobooks/o-leviata/capitulo-44/capitulo-44.srt",!0)
A.bKS=new B.aj("o-leviata",44,"Cap\xedtulo 45 \u2014 Cap\xedtulo XLIV \u2014 Das trevas espirituais resultantes de m\xe1 interpreta\xe7\xe3o das Escrituras","1:06:55","/audiobooks/o-leviata/capitulo-45/audiobook-capitulo-45.mp3","/audiobooks/o-leviata/capitulo-45/capitulo-45.srt",!0)
A.bJb=new B.aj("o-leviata",45,"Cap\xedtulo 46 \u2014 Cap\xedtulo XLV \u2014 Das demonologia, e outros vest\xedgios da religi\xe3o dos gentios","51:55","/audiobooks/o-leviata/capitulo-46/audiobook-capitulo-46.mp3","/audiobooks/o-leviata/capitulo-46/capitulo-46.srt",!0)
A.bPs=new B.aj("o-leviata",46,"Cap\xedtulo 47 \u2014 Cap\xedtulo XLVI \u2014 Das trevas resultantes da v\xe3 filosofia e das tradi\xe7\xf5es fabulosas","47:11","/audiobooks/o-leviata/capitulo-47/audiobook-capitulo-47.mp3","/audiobooks/o-leviata/capitulo-47/capitulo-47.srt",!0)
A.bQG=new B.aj("o-leviata",47,"Cap\xedtulo 48 \u2014 Cap\xedtulo XLVII \u2014 Do benef\xedcio resultante de tais trevas, e a quem aproveita","24:24","/audiobooks/o-leviata/capitulo-48/audiobook-capitulo-48.mp3","/audiobooks/o-leviata/capitulo-48/capitulo-48.srt",!0)
A.bQ3=new B.aj("o-leviata",48,"Cap\xedtulo 49 \u2014 Revis\xe3o e Conclus\xe3o","25:43","/audiobooks/o-leviata/capitulo-49/audiobook-capitulo-49.mp3","/audiobooks/o-leviata/capitulo-49/capitulo-49.srt",!0)
A.cGy=w([A.bNN,A.bL_,A.bOH,A.bQ6,A.bNc,A.bNV,A.bNT,A.bLG,A.bN3,A.bOX,A.bOc,A.bJV,A.bJ3,A.bKe,A.bQq,A.bKw,A.bM7,A.bLR,A.bP_,A.bMr,A.bON,A.bO0,A.bJD,A.bJ2,A.bJU,A.bN1,A.bOh,A.bM5,A.bMe,A.bOC,A.bJM,A.bOS,A.bQJ,A.bOW,A.bOZ,A.bOJ,A.bKd,A.bM_,A.bJX,A.bPM,A.bMO,A.bMM,A.bP3,A.bP2,A.bKS,A.bJb,A.bPs,A.bQG,A.bQ3],x.b)
A.bP5=new B.aj("a-republica",0,"Apresenta\xe7\xe3o da Obra","0:42","/audiobooks/a-republica/intro.mp3","/audiobooks/a-republica/intro.srt",!0)
A.bLm=new B.aj("a-republica",1,"Livro I: Sobre a Justi\xe7a e o Interesse do Mais Forte","1:23:54","/audiobooks/a-republica/livro-01/audiobook-capitulo-01.mp3","/audiobooks/a-republica/livro-01/capitulo-01.srt",!0)
A.bMd=new B.aj("a-republica",2,"Livro II: O Mito do Anel de Giges e o Nascimento da Cidade","1:17:57","/audiobooks/a-republica/livro-02/audiobook-capitulo-02.mp3","/audiobooks/a-republica/livro-02/capitulo-02.srt",!0)
A.bQT=new B.aj("a-republica",3,"Livro III: A Educa\xe7\xe3o dos Guardi\xf5es e a Nobre Mentira","1:32:00","/audiobooks/a-republica/livro-03/audiobook-capitulo-03.mp3","/audiobooks/a-republica/livro-03/capitulo-03.srt",!0)
A.bPT=new B.aj("a-republica",4,"Livro IV: As Quatro Virtudes Cardeais e a Alma Tripartite","1:21:39","/audiobooks/a-republica/livro-04/audiobook-capitulo-04.mp3","/audiobooks/a-republica/livro-04/capitulo-04.srt",!0)
A.bLT=new B.aj("a-republica",5,"Livro V: A Comunidade de Mulheres e Filhos e o Rei Fil\xf3sofo","1:36:26","/audiobooks/a-republica/livro-05/audiobook-capitulo-05.mp3","/audiobooks/a-republica/livro-05/capitulo-05.srt",!0)
A.bQw=new B.aj("a-republica",6,"Livro VI: A Ideia do Bem e a Analogia da Linha Dividida","1:21:59","/audiobooks/a-republica/livro-06/audiobook-capitulo-06.mp3","/audiobooks/a-republica/livro-06/capitulo-06.srt",!0)
A.bLU=new B.aj("a-republica",7,"Livro VII: O Mito da Caverna e a Dial\xe9tica Superior","1:18:25","/audiobooks/a-republica/livro-07/audiobook-capitulo-07.mp3","/audiobooks/a-republica/livro-07/capitulo-07.srt",!0)
A.bLu=new B.aj("a-republica",8,"Livro VIII: A Degenera\xe7\xe3o dos Regimes Pol\xedticos","1:18:34","/audiobooks/a-republica/livro-08/audiobook-capitulo-08.mp3","/audiobooks/a-republica/livro-08/capitulo-08.srt",!0)
A.bPN=new B.aj("a-republica",9,"Livro IX: O Homem Tir\xe2nico e a Felicidade do Justo","1:06:48","/audiobooks/a-republica/livro-09/audiobook-capitulo-09.mp3","/audiobooks/a-republica/livro-09/capitulo-09.srt",!0)
A.bJl=new B.aj("a-republica",10,"Livro X: A Cr\xedtica \xe0 Poesia e o Mito de Er","1:18:17","/audiobooks/a-republica/livro-10/audiobook-capitulo-10.mp3","/audiobooks/a-republica/livro-10/capitulo-10.srt",!0)
A.cZ7=w([A.bP5,A.bLm,A.bMd,A.bQT,A.bPT,A.bLT,A.bQw,A.bLU,A.bLu,A.bPN,A.bJl],x.b)
A.bKv=new B.aj("o-espirito-das-leis",0,"Apresenta\xe7\xe3o da Obra","1:02","/audiobooks/o-espirito-das-leis/intro.mp3","/audiobooks/o-espirito-das-leis/intro.srt",!0)
A.bLz=new B.aj("o-espirito-das-leis",1,"Livro 1: Das leis em geral","14:56","/audiobooks/o-espirito-das-leis/livro-01/audiobook-capitulo-01.mp3","/audiobooks/o-espirito-das-leis/livro-01/capitulo-01.srt",!0)
A.bMc=new B.aj("o-espirito-das-leis",2,"Livro 2: Das leis que derivam diretamente da natureza do governo","23:44","/audiobooks/o-espirito-das-leis/livro-02/audiobook-capitulo-02.mp3","/audiobooks/o-espirito-das-leis/livro-02/capitulo-02.srt",!0)
A.bJ5=new B.aj("o-espirito-das-leis",3,"Livro 3: Dos princ\xedpios dos tr\xeas governos","20:09","/audiobooks/o-espirito-das-leis/livro-03/audiobook-capitulo-03.mp3","/audiobooks/o-espirito-das-leis/livro-03/capitulo-03.srt",!0)
A.bMo=new B.aj("o-espirito-das-leis",4,"Livro 4: As leis da educa\xe7\xe3o devem ser relativas aos princ\xedpios do governo","22:47","/audiobooks/o-espirito-das-leis/livro-04/audiobook-capitulo-04.mp3","/audiobooks/o-espirito-das-leis/livro-04/capitulo-04.srt",!0)
A.bLn=new B.aj("o-espirito-das-leis",5,"Livro 5: As leis que o legislador cria devem ser relativas ao princ\xedpio de governo","1:04:36","/audiobooks/o-espirito-das-leis/livro-05/audiobook-capitulo-05.mp3","/audiobooks/o-espirito-das-leis/livro-05/capitulo-05.srt",!0)
A.bL4=new B.aj("o-espirito-das-leis",6,"Livro 6: Consequ\xeancias dos princ\xedpios dos diversos governos em rela\xe7\xe3o \xe0 simplicidade das leis civis e criminais, \xe0 forma dos julgamentos e ao estabelecimento das penas","47:22","/audiobooks/o-espirito-das-leis/livro-06/audiobook-capitulo-06.mp3","/audiobooks/o-espirito-das-leis/livro-06/capitulo-06.srt",!0)
A.bLZ=new B.aj("o-espirito-das-leis",7,"Livro 7: Consequ\xeancias dos diferentes princ\xedpios dos tr\xeas governos em rela\xe7\xe3o \xe0s leis suntu\xe1rias, ao luxo e \xe0 condi\xe7\xe3o das mulheres","30:20","/audiobooks/o-espirito-das-leis/livro-07/audiobook-capitulo-07.mp3","/audiobooks/o-espirito-das-leis/livro-07/capitulo-07.srt",!0)
A.bJn=new B.aj("o-espirito-das-leis",8,"Livro 8: Da corrup\xe7\xe3o dos princ\xedpios dos tr\xeas governos","33:37","/audiobooks/o-espirito-das-leis/livro-08/audiobook-capitulo-08.mp3","/audiobooks/o-espirito-das-leis/livro-08/capitulo-08.srt",!0)
A.bL9=new B.aj("o-espirito-das-leis",9,"Livro 9: Das leis na rela\xe7\xe3o que possuem com a for\xe7a defensiva","14:29","/audiobooks/o-espirito-das-leis/livro-09/audiobook-capitulo-09.mp3","/audiobooks/o-espirito-das-leis/livro-09/capitulo-09.srt",!0)
A.bQQ=new B.aj("o-espirito-das-leis",10,"Livro 10: Das leis na rela\xe7\xe3o que possuem com a for\xe7a ofensiva","31:58","/audiobooks/o-espirito-das-leis/livro-10/audiobook-capitulo-10.mp3","/audiobooks/o-espirito-das-leis/livro-10/capitulo-10.srt",!0)
A.bQm=new B.aj("o-espirito-das-leis",11,"Livro 11: Das leis que formam a liberdade pol\xedtica em sua rela\xe7\xe3o com a constitui\xe7\xe3o","1:12:43","/audiobooks/o-espirito-das-leis/livro-11/audiobook-capitulo-11.mp3","/audiobooks/o-espirito-das-leis/livro-11/capitulo-11.srt",!0)
A.bOV=new B.aj("o-espirito-das-leis",12,"Livro 12: Das leis que formam a liberdade pol\xedtica em sua rela\xe7\xe3o com o cidad\xe3o","49:30","/audiobooks/o-espirito-das-leis/livro-12/audiobook-capitulo-12.mp3","/audiobooks/o-espirito-das-leis/livro-12/capitulo-12.srt",!0)
A.bNL=new B.aj("o-espirito-das-leis",13,"Livro 13: Das rela\xe7\xf5es que arrecada\xe7\xe3o dos tributos e o volume da receita p\xfablica possuem com a liberdade","31:05","/audiobooks/o-espirito-das-leis/livro-13/audiobook-capitulo-13.mp3","/audiobooks/o-espirito-das-leis/livro-13/capitulo-13.srt",!0)
A.bQu=new B.aj("o-espirito-das-leis",14,"Livro 14: Das leis em sua rela\xe7\xe3o com a natureza do clima","29:23","/audiobooks/o-espirito-das-leis/livro-14/audiobook-capitulo-14.mp3","/audiobooks/o-espirito-das-leis/livro-14/capitulo-14.srt",!0)
A.bJo=new B.aj("o-espirito-das-leis",15,"Livro 15: Como as leis da escravid\xe3o civil t\xeam rela\xe7\xe3o com a natureza do clima","35:57","/audiobooks/o-espirito-das-leis/livro-15/audiobook-capitulo-15.mp3","/audiobooks/o-espirito-das-leis/livro-15/capitulo-15.srt",!0)
A.bJ4=new B.aj("o-espirito-das-leis",16,"Livro 16: Como as leis da escravid\xe3o dom\xe9stica t\xeam rela\xe7\xe3o com a natureza do clima","25:26","/audiobooks/o-espirito-das-leis/livro-16/audiobook-capitulo-16.mp3","/audiobooks/o-espirito-das-leis/livro-16/capitulo-16.srt",!0)
A.bMF=new B.aj("o-espirito-das-leis",17,"Livro 17: Como as leis da servid\xe3o pol\xedtica se relacionam com a natureza do clima","14:05","/audiobooks/o-espirito-das-leis/livro-17/audiobook-capitulo-17.mp3","/audiobooks/o-espirito-das-leis/livro-17/capitulo-17.srt",!0)
A.bKR=new B.aj("o-espirito-das-leis",18,"Livro 18: Das leis em sua rela\xe7\xe3o com a natureza do solo","45:52","/audiobooks/o-espirito-das-leis/livro-18/audiobook-capitulo-18.mp3","/audiobooks/o-espirito-das-leis/livro-18/capitulo-18.srt",!0)
A.bMt=new B.aj("o-espirito-das-leis",19,"Livro 19: Das leis em sua rela\xe7\xe3o com os princ\xedpios que formam o esp\xedrito geral, os costumes e as maneiras de uma na\xe7\xe3o","54:10","/audiobooks/o-espirito-das-leis/livro-19/audiobook-capitulo-19.mp3","/audiobooks/o-espirito-das-leis/livro-19/capitulo-19.srt",!0)
A.bO_=new B.aj("o-espirito-das-leis",20,"Livro 20: Das leis em suas rela\xe7\xf5es com o com\xe9rcio considerado em sua natureza e suas distin\xe7\xf5es","32:52","/audiobooks/o-espirito-das-leis/livro-20/audiobook-capitulo-20.mp3","/audiobooks/o-espirito-das-leis/livro-20/capitulo-20.srt",!0)
A.bOu=new B.aj("o-espirito-das-leis",21,"Livro 21: Das leis em sua rela\xe7\xe3o com o com\xe9rcio considerado nas revolu\xe7\xf5es que sofreu no mundo","1:33:21","/audiobooks/o-espirito-das-leis/livro-21/audiobook-capitulo-21.mp3","/audiobooks/o-espirito-das-leis/livro-21/capitulo-21.srt",!0)
A.bNH=new B.aj("o-espirito-das-leis",22,"Livro 22: Das leis em sua rela\xe7\xe3o com o uso da moeda","1:05:25","/audiobooks/o-espirito-das-leis/livro-22/audiobook-capitulo-22.mp3","/audiobooks/o-espirito-das-leis/livro-22/capitulo-22.srt",!0)
A.bMu=new B.aj("o-espirito-das-leis",23,"Livro 23: Das leis em sua rela\xe7\xe3o com o n\xfamero de habitantes","55:32","/audiobooks/o-espirito-das-leis/livro-23/audiobook-capitulo-23.mp3","/audiobooks/o-espirito-das-leis/livro-23/capitulo-23.srt",!0)
A.bQf=new B.aj("o-espirito-das-leis",24,"Livro 24: Das leis em sua rela\xe7\xe3o com a religi\xe3o estabelecida em cada pa\xeds, considerada em suas pr\xe1ticas e em si mesma","37:24","/audiobooks/o-espirito-das-leis/livro-24/audiobook-capitulo-24.mp3","/audiobooks/o-espirito-das-leis/livro-24/capitulo-24.srt",!0)
A.bPP=new B.aj("o-espirito-das-leis",25,"Livro 25: Das leis em sua rela\xe7\xe3o com o estabelecimento da religi\xe3o de cada pa\xeds e com sua pol\xedcia externa","30:08","/audiobooks/o-espirito-das-leis/livro-25/audiobook-capitulo-25.mp3","/audiobooks/o-espirito-das-leis/livro-25/capitulo-25.srt",!0)
A.bKQ=new B.aj("o-espirito-das-leis",26,"Livro 26: Das leis na rela\xe7\xe3o que devem ter com a ordem de coisas sobre as quais legislam","50:21","/audiobooks/o-espirito-das-leis/livro-26/audiobook-capitulo-26.mp3","/audiobooks/o-espirito-das-leis/livro-26/capitulo-26.srt",!0)
A.bJz=new B.aj("o-espirito-das-leis",27,"Livro 27: Da origem e das revolu\xe7\xf5es das leis dos romanos sobre as sucess\xf5es","22:36","/audiobooks/o-espirito-das-leis/livro-27/audiobook-capitulo-27.mp3","/audiobooks/o-espirito-das-leis/livro-27/capitulo-27.srt",!0)
A.bNi=new B.aj("o-espirito-das-leis",28,"Livro 28: Da origem e das revolu\xe7\xf5es das leis civis entre os franceses","2:17:09","/audiobooks/o-espirito-das-leis/livro-28/audiobook-capitulo-28.mp3","/audiobooks/o-espirito-das-leis/livro-28/capitulo-28.srt",!0)
A.bKq=new B.aj("o-espirito-das-leis",29,"Livro 29: Da maneira de compor as leis","32:01","/audiobooks/o-espirito-das-leis/livro-29/audiobook-capitulo-29.mp3","/audiobooks/o-espirito-das-leis/livro-29/capitulo-29.srt",!0)
A.bOE=new B.aj("o-espirito-das-leis",30,"Livro 30: Teoria das leis feudais entre os francos em sua rela\xe7\xe3o com o estabelecimento da monarquia","1:40:25","/audiobooks/o-espirito-das-leis/livro-30/audiobook-capitulo-30.mp3","/audiobooks/o-espirito-das-leis/livro-30/capitulo-30.srt",!0)
A.bNO=new B.aj("o-espirito-das-leis",31,"Livro 31: Teorias das leis feudais entre os francos, em suas revolu\xe7\xf5es de sua monarquia","1:44:16","/audiobooks/o-espirito-das-leis/livro-31/audiobook-capitulo-31.mp3","/audiobooks/o-espirito-das-leis/livro-31/capitulo-31.srt",!0)
A.cBU=w([A.bKv,A.bLz,A.bMc,A.bJ5,A.bMo,A.bLn,A.bL4,A.bLZ,A.bJn,A.bL9,A.bQQ,A.bQm,A.bOV,A.bNL,A.bQu,A.bJo,A.bJ4,A.bMF,A.bKR,A.bMt,A.bO_,A.bOu,A.bNH,A.bMu,A.bQf,A.bPP,A.bKQ,A.bJz,A.bNi,A.bKq,A.bOE,A.bNO],x.b)
A.bOR=new B.aj("o-que-e-direito",0,"Apresenta\xe7\xe3o da Obra","1:21","/audiobooks/o-que-e-direito/intro.mp3","/audiobooks/o-que-e-direito/intro.srt",!0)
A.bLo=new B.aj("o-que-e-direito",1,"Se\xe7\xe3o 1: Direito e Lei","12:38","/audiobooks/o-que-e-direito/secao-01/audiobook-capitulo-01.mp3","/audiobooks/o-que-e-direito/secao-01/capitulo-01.srt",!0)
A.bO1=new B.aj("o-que-e-direito",2,"Se\xe7\xe3o 2: Ideologias Jur\xeddicas","24:10","/audiobooks/o-que-e-direito/secao-02/audiobook-capitulo-02.mp3","/audiobooks/o-que-e-direito/secao-02/capitulo-02.srt",!0)
A.bOg=new B.aj("o-que-e-direito",3,"Se\xe7\xe3o 3: Principais Modelos de Ideologia Jur\xeddica","53:10","/audiobooks/o-que-e-direito/secao-03/audiobook-capitulo-03.mp3","/audiobooks/o-que-e-direito/secao-03/capitulo-03.srt",!0)
A.bJ6=new B.aj("o-que-e-direito",4,"Se\xe7\xe3o 4: Sociologia e Direito","36:14","/audiobooks/o-que-e-direito/secao-04/audiobook-capitulo-04.mp3","/audiobooks/o-que-e-direito/secao-04/capitulo-04.srt",!0)
A.bOB=new B.aj("o-que-e-direito",5,"Se\xe7\xe3o 5: A Dial\xe9tica Social do Direito","54:33","/audiobooks/o-que-e-direito/secao-05/audiobook-capitulo-05.mp3","/audiobooks/o-que-e-direito/secao-05/capitulo-05.srt",!0)
A.bJN=new B.aj("o-que-e-direito",6,"Se\xe7\xe3o 6: Indica\xe7\xf5es para Leitura","4:24","/audiobooks/o-que-e-direito/secao-06/audiobook-capitulo-06.mp3","/audiobooks/o-que-e-direito/secao-06/capitulo-06.srt",!0)
A.bNZ=new B.aj("o-que-e-direito",7,"Se\xe7\xe3o 7: Sobre o Autor","1:10","/audiobooks/o-que-e-direito/secao-07/audiobook-capitulo-07.mp3","/audiobooks/o-que-e-direito/secao-07/capitulo-07.srt",!0)
A.cLh=w([A.bOR,A.bLo,A.bO1,A.bOg,A.bJ6,A.bOB,A.bJN,A.bNZ],x.b)
A.bOn=new B.aj("acesso-a-justica",0,"Apresenta\xe7\xe3o da Obra","0:44","/audiobooks/acesso-a-justica/intro.mp3","/audiobooks/acesso-a-justica/intro.srt",!0)
A.bMK=new B.aj("acesso-a-justica",1,"Cap\xedtulo 1: Introdu\xe7\xe3o","2:56","/audiobooks/acesso-a-justica/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/acesso-a-justica/capitulo-01/capitulo-01.srt",!0)
A.bQH=new B.aj("acesso-a-justica",2,"Cap\xedtulo 2: A Evolu\xe7\xe3o do Conceito Te\xf3rico de Acesso \xe0 Justi\xe7a","6:40","/audiobooks/acesso-a-justica/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/acesso-a-justica/capitulo-02/capitulo-02.srt",!0)
A.bJG=new B.aj("acesso-a-justica",3,"Cap\xedtulo 3: O Significado de um Direito ao Acesso Efetivo: Obst\xe1culos a Superar","20:12","/audiobooks/acesso-a-justica/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/acesso-a-justica/capitulo-03/capitulo-03.srt",!0)
A.bPp=new B.aj("acesso-a-justica",4,"Cap\xedtulo 4: As Solu\xe7\xf5es Pr\xe1ticas para os Problemas de Acesso \xe0 Justi\xe7a","1:01:22","/audiobooks/acesso-a-justica/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/acesso-a-justica/capitulo-04/capitulo-04.srt",!0)
A.bPv=new B.aj("acesso-a-justica",5,"Cap\xedtulo 5: Tend\xeancias no Uso do Enfoque de Acesso \xe0 Justi\xe7a","1:51:02","/audiobooks/acesso-a-justica/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/acesso-a-justica/capitulo-05/capitulo-05.srt",!0)
A.bNh=new B.aj("acesso-a-justica",6,"Cap\xedtulo 6: Limita\xe7\xf5es e Riscos do Enfoque: Uma Advert\xeancia Final","8:19","/audiobooks/acesso-a-justica/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/acesso-a-justica/capitulo-06/capitulo-06.srt",!0)
A.crK=w([A.bOn,A.bMK,A.bQH,A.bJG,A.bPp,A.bPv,A.bNh],x.b)
A.bNp=new B.aj("justica-o-que-e-fazer-a-coisa-certa",0,"Apresenta\xe7\xe3o da Obra","0:49","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/intro.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/intro.srt",!0)
A.bJS=new B.aj("justica-o-que-e-fazer-a-coisa-certa",1,"Cap\xedtulo 01 \u2014 Fazendo a coisa certa","1:10:18","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-01/capitulo-01.srt",!0)
A.bKx=new B.aj("justica-o-que-e-fazer-a-coisa-certa",2,"Cap\xedtulo 02 \u2014 O princ\xedpio da m\xe1xima felicidade - O utilitarismo","1:05:16","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-02/capitulo-02.srt",!0)
A.bK_=new B.aj("justica-o-que-e-fazer-a-coisa-certa",3,"Cap\xedtulo 03 \u2014 Somos donos de n\xf3s mesmos - A ideologia libert\xe1ria","41:40","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-03/capitulo-03.srt",!0)
A.bKA=new B.aj("justica-o-que-e-fazer-a-coisa-certa",4,"Cap\xedtulo 04 \u2014 Prestadores de servi\xe7o - O mercado e conceitos morais","1:08:06","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-04/capitulo-04.srt",!0)
A.bMW=new B.aj("justica-o-que-e-fazer-a-coisa-certa",5,"Cap\xedtulo 05 \u2014 O que importa \xe9 o motivo - Immanuel Kant","1:32:01","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-05/capitulo-05.srt",!0)
A.bMy=new B.aj("justica-o-que-e-fazer-a-coisa-certa",6,"Cap\xedtulo 06 \u2014 A quest\xe3o da equidade - John Rawls","1:04:07","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-06/capitulo-06.srt",!0)
A.bQ5=new B.aj("justica-o-que-e-fazer-a-coisa-certa",7,"Cap\xedtulo 07 \u2014 A a\xe7\xe3o afirmativa em quest\xe3o","40:56","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-07/capitulo-07.srt",!0)
A.bOK=new B.aj("justica-o-que-e-fazer-a-coisa-certa",8,"Cap\xedtulo 08 \u2014 Quem merece o qu\xea - Arist\xf3teles","58:20","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-08/capitulo-08.srt",!0)
A.bKT=new B.aj("justica-o-que-e-fazer-a-coisa-certa",9,"Cap\xedtulo 09 \u2014 O que devemos uns aos outros - Dilemas de lealdade","1:30:35","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-09/capitulo-09.srt",!0)
A.bMl=new B.aj("justica-o-que-e-fazer-a-coisa-certa",10,"Cap\xedtulo 10 \u2014 A justi\xe7a e o bem comum","1:02:32","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-10/capitulo-10.srt",!0)
A.cyM=w([A.bNp,A.bJS,A.bKx,A.bK_,A.bKA,A.bMW,A.bMy,A.bQ5,A.bOK,A.bKT,A.bMl],x.b)
A.bMN=new B.aj("introducao-ao-estudo-do-direito",0,"Apresenta\xe7\xe3o da Obra","0:47","/audiobooks/introducao-ao-estudo-do-direito/intro.mp3","/audiobooks/introducao-ao-estudo-do-direito/intro.srt",!0)
A.bPt=new B.aj("introducao-ao-estudo-do-direito",1,"Cap\xedtulo 01 \u2014 Introdu\xe7\xe3o","18:45","/audiobooks/introducao-ao-estudo-do-direito/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/introducao-ao-estudo-do-direito/capitulo-01/capitulo-01.srt",!0)
A.bPG=new B.aj("introducao-ao-estudo-do-direito",2,"Cap\xedtulo 02 \u2014 A Universalidade do fen\xf4meno jur\xeddico","34:08","/audiobooks/introducao-ao-estudo-do-direito/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/introducao-ao-estudo-do-direito/capitulo-02/capitulo-02.srt",!0)
A.bMB=new B.aj("introducao-ao-estudo-do-direito",3,"Cap\xedtulo 03 \u2014 O direito como objeto de conhecimento: perfil hist\xf3rico","53:58","/audiobooks/introducao-ao-estudo-do-direito/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/introducao-ao-estudo-do-direito/capitulo-03/capitulo-03.srt",!0)
A.bP0=new B.aj("introducao-ao-estudo-do-direito",4,"Cap\xedtulo 04 \u2014 Ci\xeancia dogm\xe1tica do direito e seu estatuto te\xf3rico","18:01","/audiobooks/introducao-ao-estudo-do-direito/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/introducao-ao-estudo-do-direito/capitulo-04/capitulo-04.srt",!0)
A.bLv=new B.aj("introducao-ao-estudo-do-direito",5,"Cap\xedtulo 05 \u2014 Dogm\xe1tica Anal\xedtica ou a Ci\xeancia do Direito como Teoria da Norma","","/audiobooks/introducao-ao-estudo-do-direito/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/introducao-ao-estudo-do-direito/capitulo-05/capitulo-05.srt",!1)
A.bQP=new B.aj("introducao-ao-estudo-do-direito",6,"Cap\xedtulo 06 \u2014 Dogm\xe1tica hermen\xeautica ou a ci\xeancia do direito como teoria da interpreta\xe7\xe3o","2:26:08","/audiobooks/introducao-ao-estudo-do-direito/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/introducao-ao-estudo-do-direito/capitulo-06/capitulo-06.srt",!0)
A.bNM=new B.aj("introducao-ao-estudo-do-direito",7,"Cap\xedtulo 07 \u2014 Dogm\xe1tica da decis\xe3o ou teoria dogm\xe1tica da argumenta\xe7\xe3o jur\xeddica","1:31:42","/audiobooks/introducao-ao-estudo-do-direito/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/introducao-ao-estudo-do-direito/capitulo-07/capitulo-07.srt",!0)
A.bPc=new B.aj("introducao-ao-estudo-do-direito",8,"Cap\xedtulo 08 \u2014 A moralidade do direito","20:22","/audiobooks/introducao-ao-estudo-do-direito/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/introducao-ao-estudo-do-direito/capitulo-08/capitulo-08.srt",!0)
A.cme=w([A.bMN,A.bPt,A.bPG,A.bMB,A.bP0,A.bLv,A.bQP,A.bNM,A.bPc],x.b)
A.bKN=new B.aj("vigiar-e-punir",0,"Apresenta\xe7\xe3o da Obra","0:36","/audiobooks/vigiar-e-punir/intro.mp3","/audiobooks/vigiar-e-punir/intro.srt",!0)
A.bMI=new B.aj("vigiar-e-punir",1,"Cap\xedtulo 01 \u2014 Nota de apresenta\xe7\xe3o","40:00","/audiobooks/vigiar-e-punir/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/vigiar-e-punir/capitulo-01/capitulo-01.srt",!0)
A.bPe=new B.aj("vigiar-e-punir",2,"Cap\xedtulo 02 \u2014 O Corpo dos Condenados","1:26:18","/audiobooks/vigiar-e-punir/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/vigiar-e-punir/capitulo-02/capitulo-02.srt",!0)
A.bOG=new B.aj("vigiar-e-punir",3,"Cap\xedtulo 03 \u2014 O Espet\xe1culo dos Supl\xedcios","2:03:37","/audiobooks/vigiar-e-punir/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/vigiar-e-punir/capitulo-03/capitulo-03.srt",!0)
A.bPI=new B.aj("vigiar-e-punir",4,"Cap\xedtulo 04 \u2014 A Puni\xe7\xe3o Generalizada","1:52:59","/audiobooks/vigiar-e-punir/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/vigiar-e-punir/capitulo-04/capitulo-04.srt",!0)
A.bOr=new B.aj("vigiar-e-punir",5,"Cap\xedtulo 05 \u2014 A Brandura das Penas","1:51:52","/audiobooks/vigiar-e-punir/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/vigiar-e-punir/capitulo-05/capitulo-05.srt",!0)
A.bNb=new B.aj("vigiar-e-punir",6,"Cap\xedtulo 06 \u2014 Os Corpos D\xf3ceis","1:58:50","/audiobooks/vigiar-e-punir/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/vigiar-e-punir/capitulo-06/capitulo-06.srt",!0)
A.bM6=new B.aj("vigiar-e-punir",7,"Cap\xedtulo 07 \u2014 Os Meios do Bom Adestramento","1:16:35","/audiobooks/vigiar-e-punir/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/vigiar-e-punir/capitulo-07/capitulo-07.srt",!0)
A.bNv=new B.aj("vigiar-e-punir",8,"Cap\xedtulo 08 \u2014 O Panoptismo","1:42:36","/audiobooks/vigiar-e-punir/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/vigiar-e-punir/capitulo-08/capitulo-08.srt",!0)
A.bKL=new B.aj("vigiar-e-punir",9,"Cap\xedtulo 09 \u2014 Sobre as Institui\xe7\xf5es Completas e Austeras","1:32:03","/audiobooks/vigiar-e-punir/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/vigiar-e-punir/capitulo-09/capitulo-09.srt",!0)
A.bMS=new B.aj("vigiar-e-punir",10,"Cap\xedtulo 10 \u2014 Ilegalidades e Delinqu\xeancia","2:11:25","/audiobooks/vigiar-e-punir/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/vigiar-e-punir/capitulo-10/capitulo-10.srt",!0)
A.bOw=new B.aj("vigiar-e-punir",11,"Cap\xedtulo 11 \u2014 O Sistema Prisional","48:25","/audiobooks/vigiar-e-punir/capitulo-11/audiobook-capitulo-11.mp3","/audiobooks/vigiar-e-punir/capitulo-11/capitulo-11.srt",!0)
A.cY8=w([A.bKN,A.bMI,A.bPe,A.bOG,A.bPI,A.bOr,A.bNb,A.bM6,A.bNv,A.bKL,A.bMS,A.bOw],x.b)
A.bP7=new B.aj("sobre-a-liberdade",0,"Apresenta\xe7\xe3o da Obra","1:04","/audiobooks/sobre-a-liberdade/intro.mp3","/audiobooks/sobre-a-liberdade/intro.srt",!0)
A.bNQ=new B.aj("sobre-a-liberdade",1,"Cap\xedtulo 00 \u2014 Introdu\xe7\xe3o","32:46","/audiobooks/sobre-a-liberdade/capitulo-00/audiobook-capitulo-00.mp3","/audiobooks/sobre-a-liberdade/capitulo-00/capitulo-00.srt",!0)
A.bMT=new B.aj("sobre-a-liberdade",2,"Cap\xedtulo 01 \u2014 Cap\xedtulo I - Introdu\xe7\xe3o","39:39","/audiobooks/sobre-a-liberdade/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/sobre-a-liberdade/capitulo-01/capitulo-01.srt",!0)
A.bOz=new B.aj("sobre-a-liberdade",3,"Cap\xedtulo 02 \u2014 Cap\xedtulo II - Sobre a liberdade de pensamento e discuss\xe3o","1:51:58","/audiobooks/sobre-a-liberdade/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/sobre-a-liberdade/capitulo-02/capitulo-02.srt",!0)
A.bLL=new B.aj("sobre-a-liberdade",4,"Cap\xedtulo 03 \u2014 Cap\xedtulo III - Sobre a individualidade como um dos elementos do bem-estar","54:21","/audiobooks/sobre-a-liberdade/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/sobre-a-liberdade/capitulo-03/capitulo-03.srt",!0)
A.bLb=new B.aj("sobre-a-liberdade",5,"Cap\xedtulo 04 \u2014 Cap\xedtulo IV - Sobre os limites da autoridade da sociedade sobre o indiv\xedduo","54:06","/audiobooks/sobre-a-liberdade/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/sobre-a-liberdade/capitulo-04/capitulo-04.srt",!0)
A.bOU=new B.aj("sobre-a-liberdade",6,"Cap\xedtulo 05 \u2014 Cap\xedtulo V - Aplica\xe7\xf5es","1:03:51","/audiobooks/sobre-a-liberdade/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/sobre-a-liberdade/capitulo-05/capitulo-05.srt",!0)
A.ctK=w([A.bP7,A.bNQ,A.bMT,A.bOz,A.bLL,A.bLb,A.bOU],x.b)
A.bNJ=new B.aj("o-processo",0,"Apresenta\xe7\xe3o da Obra","0:54","/audiobooks/o-processo/intro.mp3","/audiobooks/o-processo/intro.srt",!0)
A.bKG=new B.aj("o-processo",1,"Cap\xedtulo 01 \u2014 Deten\xe7\xe3o. Conversa com a senhora Grubach. Depois com a senhorita B\xfcrstner","1:04:24","/audiobooks/o-processo/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/o-processo/capitulo-01/capitulo-01.srt",!0)
A.bKu=new B.aj("o-processo",2,"Cap\xedtulo 02 \u2014 Primeiro inqu\xe9rito","37:24","/audiobooks/o-processo/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/o-processo/capitulo-02/capitulo-02.srt",!0)
A.bNd=new B.aj("o-processo",3,"Cap\xedtulo 03 \u2014 Na sala de audi\xeancia vazia. O estudante. Os cart\xf3rios","55:31","/audiobooks/o-processo/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/o-processo/capitulo-03/capitulo-03.srt",!0)
A.bJa=new B.aj("o-processo",4,"Cap\xedtulo 04 \u2014 A amiga da senhorita B\xfcrstner","17:55","/audiobooks/o-processo/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/o-processo/capitulo-04/capitulo-04.srt",!0)
A.bNF=new B.aj("o-processo",5,"Cap\xedtulo 05 \u2014 O espancador","15:24","/audiobooks/o-processo/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/o-processo/capitulo-05/capitulo-05.srt",!0)
A.bO7=new B.aj("o-processo",6,"Cap\xedtulo 06 \u2014 O tio. Leni","49:12","/audiobooks/o-processo/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/o-processo/capitulo-06/capitulo-06.srt",!0)
A.bJH=new B.aj("o-processo",7,"Cap\xedtulo 07 \u2014 O advogado. O industrial. O pintor","1:58:18","/audiobooks/o-processo/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/o-processo/capitulo-07/capitulo-07.srt",!0)
A.bPj=new B.aj("o-processo",8,"Cap\xedtulo 08 \u2014 O comerciante Block. Dispensa do advogado","1:13:26","/audiobooks/o-processo/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/o-processo/capitulo-08/capitulo-08.srt",!0)
A.bNX=new B.aj("o-processo",9,"Cap\xedtulo 09 \u2014 Na catedral","56:50","/audiobooks/o-processo/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/o-processo/capitulo-09/capitulo-09.srt",!0)
A.bO5=new B.aj("o-processo",10,"Cap\xedtulo 10 \u2014 Fim","12:25","/audiobooks/o-processo/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/o-processo/capitulo-10/capitulo-10.srt",!0)
A.cpd=w([A.bNJ,A.bKG,A.bKu,A.bNd,A.bJa,A.bNF,A.bO7,A.bJH,A.bPj,A.bNX,A.bO5],x.b)
A.bNf=new B.aj("crime-e-castigo",0,"Apresenta\xe7\xe3o da Obra","0:46","/audiobooks/crime-e-castigo/intro.mp3","/audiobooks/crime-e-castigo/intro.srt",!0)
A.bN9=new B.aj("crime-e-castigo",1,"Cap\xedtulo 01 \u2014 Primeira parte, Cap\xedtulo I","22:08","/audiobooks/crime-e-castigo/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/crime-e-castigo/capitulo-01/capitulo-01.srt",!0)
A.bLf=new B.aj("crime-e-castigo",2,"Cap\xedtulo 02 \u2014 Primeira parte, Cap\xedtulo II","48:36","/audiobooks/crime-e-castigo/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/crime-e-castigo/capitulo-02/capitulo-02.srt",!0)
A.bL8=new B.aj("crime-e-castigo",3,"Cap\xedtulo 03 \u2014 Primeira parte, Cap\xedtulo III","36:37","/audiobooks/crime-e-castigo/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/crime-e-castigo/capitulo-03/capitulo-03.srt",!0)
A.bNj=new B.aj("crime-e-castigo",4,"Cap\xedtulo 04 \u2014 Primeira parte, Cap\xedtulo IV","36:47","/audiobooks/crime-e-castigo/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/crime-e-castigo/capitulo-04/capitulo-04.srt",!0)
A.bQ9=new B.aj("crime-e-castigo",5,"Cap\xedtulo 05 \u2014 Primeira parte, Cap\xedtulo V","29:33","/audiobooks/crime-e-castigo/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/crime-e-castigo/capitulo-05/capitulo-05.srt",!0)
A.bNA=new B.aj("crime-e-castigo",6,"Cap\xedtulo 06 \u2014 Primeira parte, Cap\xedtulo VI","34:49","/audiobooks/crime-e-castigo/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/crime-e-castigo/capitulo-06/capitulo-06.srt",!0)
A.bNr=new B.aj("crime-e-castigo",7,"Cap\xedtulo 07 \u2014 Primeira parte, Cap\xedtulo VII","33:30","/audiobooks/crime-e-castigo/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/crime-e-castigo/capitulo-07/capitulo-07.srt",!0)
A.bNt=new B.aj("crime-e-castigo",8,"Cap\xedtulo 08 \u2014 Segunda parte, Cap\xedtulo I","47:26","/audiobooks/crime-e-castigo/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/crime-e-castigo/capitulo-08/capitulo-08.srt",!0)
A.bQj=new B.aj("crime-e-castigo",9,"Cap\xedtulo 09 \u2014 Segunda parte, Cap\xedtulo II","31:16","/audiobooks/crime-e-castigo/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/crime-e-castigo/capitulo-09/capitulo-09.srt",!0)
A.bIW=new B.aj("crime-e-castigo",10,"Cap\xedtulo 10 \u2014 Segunda parte, Cap\xedtulo III","1:07:42","/audiobooks/crime-e-castigo/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/crime-e-castigo/capitulo-10/capitulo-10.srt",!0)
A.bJ8=new B.aj("crime-e-castigo",11,"Cap\xedtulo 11 \u2014 Segunda parte, Cap\xedtulo IV","32:04","/audiobooks/crime-e-castigo/capitulo-11/audiobook-capitulo-11.mp3","/audiobooks/crime-e-castigo/capitulo-11/capitulo-11.srt",!0)
A.bPn=new B.aj("crime-e-castigo",12,"Cap\xedtulo 12 \u2014 Segunda parte, Cap\xedtulo V","58:18","/audiobooks/crime-e-castigo/capitulo-12/audiobook-capitulo-12.mp3","/audiobooks/crime-e-castigo/capitulo-12/capitulo-12.srt",!0)
A.bLq=new B.aj("crime-e-castigo",13,"Cap\xedtulo 13 \u2014 Segunda parte, Cap\xedtulo VI","50:13","/audiobooks/crime-e-castigo/capitulo-13/audiobook-capitulo-13.mp3","/audiobooks/crime-e-castigo/capitulo-13/capitulo-13.srt",!0)
A.bMX=new B.aj("crime-e-castigo",14,"Cap\xedtulo 14 \u2014 Terceira parte, Cap\xedtulo I","56:21","/audiobooks/crime-e-castigo/capitulo-14/audiobook-capitulo-14.mp3","/audiobooks/crime-e-castigo/capitulo-14/capitulo-14.srt",!0)
A.bKc=new B.aj("crime-e-castigo",15,"Cap\xedtulo 15 \u2014 Terceira parte, Cap\xedtulo II","28:42","/audiobooks/crime-e-castigo/capitulo-15/audiobook-capitulo-15.mp3","/audiobooks/crime-e-castigo/capitulo-15/capitulo-15.srt",!0)
A.bKJ=new B.aj("crime-e-castigo",16,"Cap\xedtulo 16 \u2014 Terceira parte, Cap\xedtulo III","18:12","/audiobooks/crime-e-castigo/capitulo-16/audiobook-capitulo-16.mp3","/audiobooks/crime-e-castigo/capitulo-16/capitulo-16.srt",!0)
A.bJ7=new B.aj("crime-e-castigo",17,"Cap\xedtulo 17 \u2014 Terceira parte, Cap\xedtulo IV","33:00","/audiobooks/crime-e-castigo/capitulo-17/audiobook-capitulo-17.mp3","/audiobooks/crime-e-castigo/capitulo-17/capitulo-17.srt",!0)
A.bNz=new B.aj("crime-e-castigo",18,"Cap\xedtulo 18 \u2014 Terceira parte, Cap\xedtulo V","54:56","/audiobooks/crime-e-castigo/capitulo-18/audiobook-capitulo-18.mp3","/audiobooks/crime-e-castigo/capitulo-18/capitulo-18.srt",!0)
A.bLh=new B.aj("crime-e-castigo",19,"Cap\xedtulo 19 \u2014 Terceira parte, Cap\xedtulo VI","36:07","/audiobooks/crime-e-castigo/capitulo-19/audiobook-capitulo-19.mp3","/audiobooks/crime-e-castigo/capitulo-19/capitulo-19.srt",!0)
A.bNC=new B.aj("crime-e-castigo",20,"Cap\xedtulo 20 \u2014 Quarta parte, Cap\xedtulo I","51:40","/audiobooks/crime-e-castigo/capitulo-20/audiobook-capitulo-20.mp3","/audiobooks/crime-e-castigo/capitulo-20/capitulo-20.srt",!0)
A.bJF=new B.aj("crime-e-castigo",21,"Cap\xedtulo 21 \u2014 Quarta parte, Cap\xedtulo II","40:32","/audiobooks/crime-e-castigo/capitulo-21/audiobook-capitulo-21.mp3","/audiobooks/crime-e-castigo/capitulo-21/capitulo-21.srt",!0)
A.bPl=new B.aj("crime-e-castigo",22,"Cap\xedtulo 22 \u2014 Quarta parte, Cap\xedtulo III","21:11","/audiobooks/crime-e-castigo/capitulo-22/audiobook-capitulo-22.mp3","/audiobooks/crime-e-castigo/capitulo-22/capitulo-22.srt",!0)
A.bKB=new B.aj("crime-e-castigo",23,"Cap\xedtulo 23 \u2014 Quarta parte, Cap\xedtulo IV","45:09","/audiobooks/crime-e-castigo/capitulo-23/audiobook-capitulo-23.mp3","/audiobooks/crime-e-castigo/capitulo-23/capitulo-23.srt",!0)
A.bJu=new B.aj("crime-e-castigo",24,"Cap\xedtulo 24 \u2014 Quarta parte, Cap\xedtulo V","1:05:45","/audiobooks/crime-e-castigo/capitulo-24/audiobook-capitulo-24.mp3","/audiobooks/crime-e-castigo/capitulo-24/capitulo-24.srt",!0)
A.bLs=new B.aj("crime-e-castigo",25,"Cap\xedtulo 25 \u2014 Quarta parte, Cap\xedtulo VI","19:43","/audiobooks/crime-e-castigo/capitulo-25/audiobook-capitulo-25.mp3","/audiobooks/crime-e-castigo/capitulo-25/capitulo-25.srt",!0)
A.bJ1=new B.aj("crime-e-castigo",26,"Cap\xedtulo 26 \u2014 Quinta parte, Cap\xedtulo I","48:20","/audiobooks/crime-e-castigo/capitulo-26/audiobook-capitulo-26.mp3","/audiobooks/crime-e-castigo/capitulo-26/capitulo-26.srt",!0)
A.bLY=new B.aj("crime-e-castigo",27,"Cap\xedtulo 27 \u2014 Quinta parte, Cap\xedtulo II","43:52","/audiobooks/crime-e-castigo/capitulo-27/audiobook-capitulo-27.mp3","/audiobooks/crime-e-castigo/capitulo-27/capitulo-27.srt",!0)
A.bN0=new B.aj("crime-e-castigo",28,"Cap\xedtulo 28 \u2014 Quinta parte, Cap\xedtulo III","42:16","/audiobooks/crime-e-castigo/capitulo-28/audiobook-capitulo-28.mp3","/audiobooks/crime-e-castigo/capitulo-28/capitulo-28.srt",!0)
A.bQK=new B.aj("crime-e-castigo",29,"Cap\xedtulo 29 \u2014 Quinta parte, Cap\xedtulo IV","47:26","/audiobooks/crime-e-castigo/capitulo-29/audiobook-capitulo-29.mp3","/audiobooks/crime-e-castigo/capitulo-29/capitulo-29.srt",!0)
A.bLx=new B.aj("crime-e-castigo",30,"Cap\xedtulo 30 \u2014 Quinta parte, Cap\xedtulo VI","43:15","/audiobooks/crime-e-castigo/capitulo-30/audiobook-capitulo-30.mp3","/audiobooks/crime-e-castigo/capitulo-30/capitulo-30.srt",!0)
A.bN8=new B.aj("crime-e-castigo",31,"Cap\xedtulo 31 \u2014 Sexta Parte, Cap\xedtulo I","38:05","/audiobooks/crime-e-castigo/capitulo-31/audiobook-capitulo-31.mp3","/audiobooks/crime-e-castigo/capitulo-31/capitulo-31.srt",!0)
A.bL5=new B.aj("crime-e-castigo",32,"Cap\xedtulo 32 \u2014 Sexta Parte, Cap\xedtulo II","53:31","/audiobooks/crime-e-castigo/capitulo-32/audiobook-capitulo-32.mp3","/audiobooks/crime-e-castigo/capitulo-32/capitulo-32.srt",!0)
A.bMa=new B.aj("crime-e-castigo",33,"Cap\xedtulo 33 \u2014 Sexta Parte, Cap\xedtulo III","29:47","/audiobooks/crime-e-castigo/capitulo-33/audiobook-capitulo-33.mp3","/audiobooks/crime-e-castigo/capitulo-33/capitulo-33.srt",!0)
A.bLH=new B.aj("crime-e-castigo",34,"Cap\xedtulo 34 \u2014 Sexta Parte, Cap\xedtulo IV","46:22","/audiobooks/crime-e-castigo/capitulo-34/audiobook-capitulo-34.mp3","/audiobooks/crime-e-castigo/capitulo-34/capitulo-34.srt",!0)
A.bPO=new B.aj("crime-e-castigo",35,"Cap\xedtulo 35 \u2014 Sexta Parte, Cap\xedtulo V","52:22","/audiobooks/crime-e-castigo/capitulo-35/audiobook-capitulo-35.mp3","/audiobooks/crime-e-castigo/capitulo-35/capitulo-35.srt",!0)
A.bNS=new B.aj("crime-e-castigo",36,"Cap\xedtulo 36 \u2014 Sexta Parte, Cap\xedtulo VI","41:58","/audiobooks/crime-e-castigo/capitulo-36/audiobook-capitulo-36.mp3","/audiobooks/crime-e-castigo/capitulo-36/capitulo-36.srt",!0)
A.bLw=new B.aj("crime-e-castigo",37,"Cap\xedtulo 37 \u2014 Sexta Parte, Cap\xedtulo VII","23:44","/audiobooks/crime-e-castigo/capitulo-37/audiobook-capitulo-37.mp3","/audiobooks/crime-e-castigo/capitulo-37/capitulo-37.srt",!0)
A.bM9=new B.aj("crime-e-castigo",38,"Cap\xedtulo 38 \u2014 Sexta Parte, Cap\xedtulo VIII","28:40","/audiobooks/crime-e-castigo/capitulo-38/audiobook-capitulo-38.mp3","/audiobooks/crime-e-castigo/capitulo-38/capitulo-38.srt",!0)
A.bKo=new B.aj("crime-e-castigo",39,"Cap\xedtulo 39 \u2014 Ep\xedlogo, Cap\xedtulo 1","25:57","/audiobooks/crime-e-castigo/capitulo-39/audiobook-capitulo-39.mp3","/audiobooks/crime-e-castigo/capitulo-39/capitulo-39.srt",!0)
A.bMx=new B.aj("crime-e-castigo",40,"Cap\xedtulo 40 \u2014 Ep\xedlogo, Cap\xedtulo II","23:50","/audiobooks/crime-e-castigo/capitulo-40/audiobook-capitulo-40.mp3","/audiobooks/crime-e-castigo/capitulo-40/capitulo-40.srt",!0)
A.cl7=w([A.bNf,A.bN9,A.bLf,A.bL8,A.bNj,A.bQ9,A.bNA,A.bNr,A.bNt,A.bQj,A.bIW,A.bJ8,A.bPn,A.bLq,A.bMX,A.bKc,A.bKJ,A.bJ7,A.bNz,A.bLh,A.bNC,A.bJF,A.bPl,A.bKB,A.bJu,A.bLs,A.bJ1,A.bLY,A.bN0,A.bQK,A.bLx,A.bN8,A.bL5,A.bMa,A.bLH,A.bPO,A.bNS,A.bLw,A.bM9,A.bKo,A.bMx],x.b)
A.bOp=new B.aj("direito-penal-do-equilibrio",0,"Apresenta\xe7\xe3o da Obra","0:47","/audiobooks/direito-penal-do-equilibrio/intro.mp3","/audiobooks/direito-penal-do-equilibrio/intro.srt",!0)
A.bPL=new B.aj("direito-penal-do-equilibrio",1,"Cap\xedtulo 01 \u2014 Introdu\xe7\xe3o","10:26","/audiobooks/direito-penal-do-equilibrio/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-01/capitulo-01.srt",!0)
A.bNP=new B.aj("direito-penal-do-equilibrio",2,"Cap\xedtulo 02 \u2014 Abolicionismo, Direito Penal M\xednimo e Movimento de Lei e Ordem","1:24:02","/audiobooks/direito-penal-do-equilibrio/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-02/capitulo-02.srt",!0)
A.bLI=new B.aj("direito-penal-do-equilibrio",3,"Cap\xedtulo 03 \u2014 Enfoques Criminol\xf3gicos","43:46","/audiobooks/direito-penal-do-equilibrio/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-03/capitulo-03.srt",!0)
A.bM8=new B.aj("direito-penal-do-equilibrio",4,"Cap\xedtulo 04 \u2014 Conceito de Princ\xedpios","18:30","/audiobooks/direito-penal-do-equilibrio/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-04/capitulo-04.srt",!0)
A.bKn=new B.aj("direito-penal-do-equilibrio",5,"Cap\xedtulo 05 \u2014 Princ\xedpios Fundamentais do Direito Penal do Equil\xedbrio","","/audiobooks/direito-penal-do-equilibrio/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-05/capitulo-05.srt",!1)
A.bLe=new B.aj("direito-penal-do-equilibrio",6,"Cap\xedtulo 06 \u2014 A Seletividade do Direito Penal","12:10","/audiobooks/direito-penal-do-equilibrio/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-06/capitulo-06.srt",!0)
A.bOM=new B.aj("direito-penal-do-equilibrio",7,"Cap\xedtulo 07 \u2014 Implementa\xe7\xe3o das Finalidades Sociais do Estado como Fator Inibidor da Pr\xe1tica de Infra\xe7\xf5es Penais","11:37","/audiobooks/direito-penal-do-equilibrio/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-07/capitulo-07.srt",!0)
A.bPB=new B.aj("direito-penal-do-equilibrio",8,"Cap\xedtulo 08 \u2014 A Ideia da Ressocializa\xe7\xe3o","25:33","/audiobooks/direito-penal-do-equilibrio/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-08/capitulo-08.srt",!0)
A.bJm=new B.aj("direito-penal-do-equilibrio",9,"Cap\xedtulo 09 \u2014 Conclus\xe3o","10:08","/audiobooks/direito-penal-do-equilibrio/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-09/capitulo-09.srt",!0)
A.cwJ=w([A.bOp,A.bPL,A.bNP,A.bLI,A.bM8,A.bKn,A.bLe,A.bOM,A.bPB,A.bJm],x.b)
A.bPf=new B.aj(y.h,0,"Apresenta\xe7\xe3o da Obra","1:27","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/intro.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/intro.srt",!0)
A.bNe=new B.aj(y.h,1,"Cap\xedtulo 01 \u2014 Introdu\xe7\xe3o","14:57","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-01/capitulo-01.srt",!0)
A.bOI=new B.aj(y.h,2,"Cap\xedtulo 02 \u2014 Cap\xedtulo I - Da Confian\xe7a nos Ju\xedzes, Primeiro Dever do Advogado","12:13","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-02/capitulo-02.srt",!0)
A.bLc=new B.aj(y.h,3,"Cap\xedtulo 03 \u2014 Cap\xedtulo II - Das Boas Maneiras (ou da Discri\xe7\xe3o) nos Tribunais","12:56","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-03/capitulo-03.srt",!0)
A.bKF=new B.aj(y.h,4,"Cap\xedtulo 04 \u2014 Cap\xedtulo III - De Algumas Semelhan\xe7as e de Algumas Diferen\xe7as entre Ju\xedzes e Advogados","11:31","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-04/capitulo-04.srt",!0)
A.bQy=new B.aj(y.h,5,"Cap\xedtulo 05 \u2014 Cap\xedtulo IV - Da Pretensa Eloqu\xeancia do Pret\xf3rio","20:16","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-05/capitulo-05.srt",!0)
A.bJp=new B.aj(y.h,6,"Cap\xedtulo 06 \u2014 Cap\xedtulo V - De Certa Imobilidade dos Ju\xedzes durante a Audi\xeancia","5:05","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-06/capitulo-06.srt",!0)
A.bOa=new B.aj(y.h,7,"Cap\xedtulo 07 \u2014 Cap\xedtulo VI - De Certas Rela\xe7\xf5es entre os Advogados e a Verdade, ou da Parcialidade Obrigat\xf3ria dos Primeiros","8:51","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-07/capitulo-07.srt",!0)
A.bQh=new B.aj(y.h,8,"Cap\xedtulo 08 \u2014 Cap\xedtulo VII - De Certas Aberra\xe7\xf5es dos Clientes, das quais os Ju\xedzes se Devem Lembrar como Atenuantes dos Advogados","10:39","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-08/capitulo-08.srt",!0)
A.bK0=new B.aj(y.h,9,"Cap\xedtulo 09 \u2014 Cap\xedtulo VIII - Considera\xe7\xf5es sobre a Chamada \u201cChicana\u201d","9:16","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-09/capitulo-09.srt",!0)
A.bKK=new B.aj(y.h,10,"Cap\xedtulo 10 \u2014 Cap\xedtulo IX - Da Predile\xe7\xe3o dos Advogados e dos Ju\xedzes pelas Quest\xf5es de Direito ou pelas de Fato","8:25","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-10/capitulo-10.srt",!0)
A.bNo=new B.aj(y.h,11,"Cap\xedtulo 11 \u2014 Cap\xedtulo X - Do Sentimento e da L\xf3gica das Senten\xe7as","7:32","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-11/audiobook-capitulo-11.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-11/capitulo-11.srt",!0)
A.bQn=new B.aj(y.h,12,"Cap\xedtulo 12 \u2014 Cap\xedtulo XI - Do Amor dos Advogados pelos Ju\xedzes e Vice-Versa","8:20","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-12/audiobook-capitulo-12.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-12/capitulo-12.srt",!0)
A.bOd=new B.aj(y.h,13,"Cap\xedtulo 13 \u2014 Cap\xedtulo XII - De Certas Tristezas e de Certos Hero\xedsmos da Vida dos Ju\xedzes","12:21","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-13/audiobook-capitulo-13.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-13/capitulo-13.srt",!0)
A.bK8=new B.aj(y.h,14,"Cap\xedtulo 14 \u2014 Cap\xedtulo XIII - De Certas Tristezas e de Certos Hero\xedsmos da Vida dos Advogados","15:28","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-14/audiobook-capitulo-14.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-14/capitulo-14.srt",!0)
A.bIV=new B.aj(y.h,15,"Cap\xedtulo 15 \u2014 Cap\xedtulo XIV - De uma Certa Coincid\xeancia dos Destinos dos Ju\xedzes e dos Advogados","12:33","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-15/audiobook-capitulo-15.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-15/capitulo-15.srt",!0)
A.cJ0=w([A.bPf,A.bNe,A.bOI,A.bLc,A.bKF,A.bQy,A.bJp,A.bOa,A.bQh,A.bK0,A.bKK,A.bNo,A.bQn,A.bOd,A.bK8,A.bIV],x.b)
A.bQp=new B.aj("1984",0,"Apresenta\xe7\xe3o da Obra","1:12","/audiobooks/1984/intro.mp3","/audiobooks/1984/intro.srt",!0)
A.bIY=new B.aj("1984",1,"Cap\xedtulo 01 \u2014 Parte I, Cap\xedtulo 1","44:36","/audiobooks/1984/capitulo-01/audiobook-capitulo-01-parte-I-cap-1.mp3","/audiobooks/1984/capitulo-01/capitulo-01-parte-I-cap-1.srt",!0)
A.bK2=new B.aj("1984",2,"Cap\xedtulo 02 \u2014 Parte I, Cap\xedtulo 2","20:19","/audiobooks/1984/capitulo-02/audiobook-capitulo-02-parte-I-cap-2.mp3","/audiobooks/1984/capitulo-02/capitulo-02-parte-I-cap-2.srt",!0)
A.bJT=new B.aj("1984",3,"Cap\xedtulo 03 \u2014 Parte I, Cap\xedtulo 3","22:15","/audiobooks/1984/capitulo-03/audiobook-capitulo-03-parte-I-cap-3.mp3","/audiobooks/1984/capitulo-03/capitulo-03-parte-I-cap-3.srt",!0)
A.bIZ=new B.aj("1984",4,"Cap\xedtulo 04 \u2014 Parte I, Cap\xedtulo 4","26:33","/audiobooks/1984/capitulo-04/audiobook-capitulo-04-parte-I-cap-4.mp3","/audiobooks/1984/capitulo-04/capitulo-04-parte-I-cap-4.srt",!0)
A.bPq=new B.aj("1984",5,"Cap\xedtulo 05 \u2014 Parte I, Cap\xedtulo 5","36:06","/audiobooks/1984/capitulo-05/audiobook-capitulo-05-parte-I-cap-5.mp3","/audiobooks/1984/capitulo-05/capitulo-05-parte-I-cap-5.srt",!0)
A.bPz=new B.aj("1984",6,"Cap\xedtulo 06 \u2014 Parte I, Cap\xedtulo 6","13:49","/audiobooks/1984/capitulo-06/audiobook-capitulo-06-parte-I-cap-6.mp3","/audiobooks/1984/capitulo-06/capitulo-06-parte-I-cap-6.srt",!0)
A.bPx=new B.aj("1984",7,"Cap\xedtulo 07 \u2014 Parte I, Cap\xedtulo 7","29:37","/audiobooks/1984/capitulo-07/audiobook-capitulo-07-parte1-cap7.mp3","/audiobooks/1984/capitulo-07/capitulo-07-parte1-cap7.srt",!0)
A.bMm=new B.aj("1984",8,"Cap\xedtulo 08 \u2014 Parte I, Cap\xedtulo 8","51:52","/audiobooks/1984/capitulo-08/audiobook-capitulo-08-parte1-cap8.mp3","/audiobooks/1984/capitulo-08/capitulo-08-parte1-cap8.srt",!0)
A.bNE=new B.aj("1984",9,"Cap\xedtulo 09 \u2014 Parte II, Cap\xedtulo 1","27:48","/audiobooks/1984/capitulo-09/audiobook-capitulo-09-parte2-cap1.mp3","/audiobooks/1984/capitulo-09/capitulo-09-parte2-cap1.srt",!0)
A.bMf=new B.aj("1984",10,"Cap\xedtulo 10 \u2014 Parte II, Cap\xedtulo 2","22:58","/audiobooks/1984/capitulo-10/audiobook-capitulo-10-parte2-cap2.mp3","/audiobooks/1984/capitulo-10/capitulo-10-parte2-cap2.srt",!0)
A.bJK=new B.aj("1984",11,"Cap\xedtulo 11 \u2014 Parte II, Cap\xedtulo 3","23:04","/audiobooks/1984/capitulo-11/audiobook-capitulo-11-parte2-cap3.mp3","/audiobooks/1984/capitulo-11/capitulo-11-parte2-cap3.srt",!0)
A.bQr=new B.aj("1984",12,"Cap\xedtulo 12 \u2014 Parte II, Cap\xedtulo 4","23:21","/audiobooks/1984/capitulo-12/audiobook-capitulo-12-parte2-cap4.mp3","/audiobooks/1984/capitulo-12/capitulo-12-parte2-cap4.srt",!0)
A.bMz=new B.aj("1984",13,"Cap\xedtulo 13 \u2014 Parte II, Cap\xedtulo 5","22:36","/audiobooks/1984/capitulo-13/audiobook-capitulo-13-parte-II-cap-5.mp3","/audiobooks/1984/capitulo-13/capitulo-13-parte-II-cap-5.srt",!0)
A.bJj=new B.aj("1984",14,"Cap\xedtulo 14 \u2014 Parte II, Cap\xedtulo 6","6:29","/audiobooks/1984/capitulo-14/audiobook-capitulo-14-parte-II-cap-6.mp3","/audiobooks/1984/capitulo-14/capitulo-14-parte-II-cap-6.srt",!0)
A.bLC=new B.aj("1984",15,"Cap\xedtulo 15 \u2014 Parte II, Cap\xedtulo 7","18:00","/audiobooks/1984/capitulo-15/audiobook-capitulo-15-parte-II-cap-7.mp3","/audiobooks/1984/capitulo-15/capitulo-15-parte-II-cap-7.srt",!0)
A.bMn=new B.aj("1984",16,"Cap\xedtulo 16 \u2014 Parte II, Cap\xedtulo 8","26:02","/audiobooks/1984/capitulo-16/audiobook-capitulo-16-parte-II-cap-8.mp3","/audiobooks/1984/capitulo-16/capitulo-16-parte-II-cap-8.srt",!0)
A.bQ7=new B.aj("1984",17,"Cap\xedtulo 17 \u2014 Parte II, Cap\xedtulo 9","1:36:46","/audiobooks/1984/capitulo-17/audiobook-capitulo-17-parte-II-cap-9.mp3","/audiobooks/1984/capitulo-17/capitulo-17-parte-II-cap-9.srt",!0)
A.bMb=new B.aj("1984",18,"Cap\xedtulo 18 \u2014 Parte II, Cap\xedtulo 10","15:44","/audiobooks/1984/capitulo-18/audiobook-capitulo-18-parte-II-cap-10.mp3","/audiobooks/1984/capitulo-18/capitulo-18-parte-II-cap-10.srt",!0)
A.bO2=new B.aj("1984",19,"Cap\xedtulo 19 \u2014 Parte III, Cap\xedtulo 1","31:57","/audiobooks/1984/capitulo-19/audiobook-capitulo-19-parte-III-cap-1.mp3","/audiobooks/1984/capitulo-19/capitulo-19-parte-III-cap-1.srt",!0)
A.bMD=new B.aj("1984",20,"Cap\xedtulo 20 \u2014 Parte III, Cap\xedtulo 2","47:59","/audiobooks/1984/capitulo-20/audiobook-capitulo-20-parte-III-cap-2.mp3","/audiobooks/1984/capitulo-20/capitulo-20-parte-III-cap-2.srt",!0)
A.bQA=new B.aj("1984",21,"Cap\xedtulo 21 \u2014 Parte III, Cap\xedtulo 3","30:50","/audiobooks/1984/capitulo-21/audiobook-capitulo-21-parte-III-cap-3.mp3","/audiobooks/1984/capitulo-21/capitulo-21-parte-III-cap-3.srt",!0)
A.bPY=new B.aj("1984",22,"Cap\xedtulo 22 \u2014 Parte III, Cap\xedtulo 4","18:59","/audiobooks/1984/capitulo-22/audiobook-capitulo-22-parte-III-cap-4.mp3","/audiobooks/1984/capitulo-22/capitulo-22-parte-III-cap-4.srt",!0)
A.bPa=new B.aj("1984",23,"Cap\xedtulo 23 \u2014 Parte III, Cap\xedtulo 5","10:37","/audiobooks/1984/capitulo-23/audiobook-capitulo-23-parte-III-cap-5.mp3","/audiobooks/1984/capitulo-23/capitulo-23-parte-III-cap-5.srt",!0)
A.bOL=new B.aj("1984",24,"Cap\xedtulo 24 \u2014 Parte III, Cap\xedtulo 6","59:47","/audiobooks/1984/capitulo-24/audiobook-capitulo-24-parte-III-cap-6.mp3","/audiobooks/1984/capitulo-24/capitulo-24-parte-III-cap-6.srt",!0)
A.cYG=w([A.bQp,A.bIY,A.bK2,A.bJT,A.bIZ,A.bPq,A.bPz,A.bPx,A.bMm,A.bNE,A.bMf,A.bJK,A.bQr,A.bMz,A.bJj,A.bLC,A.bMn,A.bQ7,A.bMb,A.bO2,A.bMD,A.bQA,A.bPY,A.bPa,A.bOL],x.b)
A.bPW=new B.aj(y.p,0,"Apresenta\xe7\xe3o da Obra","0:59","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/intro.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/apresentacao.srt",!0)
A.bNx=new B.aj(y.p,1,"Introdu\xe7\xe3o: O Mundo Moderno","2:42","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-00/audiobook-unidade-00.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-00/unidade-00.srt",!0)
A.bOP=new B.aj(y.p,2,"Emmeline Pankhurst: As leis que os homens fizeram","14:22","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-01/audiobook-unidade-01.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-01/unidade-01.srt",!0)
A.bMg=new B.aj(y.p,3,"Vladimir Ilitch Lenin: Tudo para os oper\xe1rios, tudo para os trabalhadores!","8:21","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-02/audiobook-unidade-02.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-02/unidade-02.srt",!0)
A.bKM=new B.aj(y.p,4,"Mahatma Gandhi: Por que queremos oferecer esta n\xe3o coopera\xe7\xe3o?","12:19","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-03/audiobook-unidade-03.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-03/unidade-03.srt",!0)
A.bN4=new B.aj(y.p,5,"Benito Mussolini: Devemos conquistar a paz","10:20","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-04/audiobook-unidade-04.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-04/unidade-04.srt",!0)
A.bM1=new B.aj(y.p,6,"Franklin D. Roosevelt: A \xfanica coisa que devemos temer \xe9 o pr\xf3prio medo","15:49","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-05/audiobook-unidade-05.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-05/unidade-05.srt",!0)
A.bJg=new B.aj(y.p,7,"La Pasionaria: N\xe3o passar\xe3o!","5:16","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-06/audiobook-unidade-06.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-06/unidade-06.srt",!0)
A.bJe=new B.aj(y.p,8,"Eduardo VIII: Eu deixo meu fardo","5:56","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-07/audiobook-unidade-07.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-07/unidade-07.srt",!0)
A.bQ4=new B.aj(y.p,9,"Neville Chamberlain: Este pa\xeds agora est\xe1 em guerra com a Alemanha","6:10","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-08/audiobook-unidade-08.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-08/unidade-08.srt",!0)
A.bOs=new B.aj(y.p,10,"Winston Churchill: Lutaremos nas praias","15:20","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-09/audiobook-unidade-09.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-09/unidade-09.srt",!0)
A.bKD=new B.aj(y.p,11,"Joseph Stalin: A quest\xe3o \xe9 de vida ou morte para o Estado sovi\xe9tico","12:37","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-10/audiobook-unidade-10.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-10/unidade-10.srt",!0)
A.bLk=new B.aj(y.p,12,"Joseph Goebbels: Que venha a tempestade","9:37","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-11/audiobook-unidade-11.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-11/unidade-11.srt",!0)
A.bPF=new B.aj(y.p,13,"Heinrich Himmler: Estou falando sobre [...] o exterm\xednio do povo judeu","6:56","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-12/audiobook-unidade-12.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-12/unidade-12.srt",!0)
A.bO3=new B.aj(y.p,14,"Charles de Gaulle: Paris ultrajada! Paris arruinada! Paris martirizada! Mas Paris libertada!","5:32","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-13/audiobook-unidade-13.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-13/unidade-13.srt",!0)
A.bJY=new B.aj(y.p,15,"Ho Chi Minh: O Vietn\xe3 tem o direito de ser um pa\xeds livre e independente","9:01","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-14/audiobook-unidade-14.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-14/unidade-14.srt",!0)
A.bN7=new B.aj(y.p,16,"David Ben-Gurion: Inauguramos, hoje, esta Estrada de Bravura","11:55","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-15/audiobook-unidade-15.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-15/unidade-15.srt",!0)
A.bP4=new B.aj(y.p,17,"Albert Einstein: A seguran\xe7a por meio do armamento nacional \xe9 [...] uma ilus\xe3o desastrosa","8:03","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-16/audiobook-unidade-16.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-16/unidade-16.srt",!0)
A.bJk=new B.aj(y.p,18,"Nikita Khrushchev: O culto ao indiv\xedduo e suas consequ\xeancias nocivas","18:24","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-17/audiobook-unidade-17.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-17/unidade-17.srt",!0)
A.bJ0=new B.aj(y.p,19,"Anthony Eden: Este \xe9 um momento de a\xe7\xe3o","12:03","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-18/audiobook-unidade-18.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-18/unidade-18.srt",!0)
A.bK3=new B.aj(y.p,20,"Dag Hammarskj\xf6ld: Sem um reconhecimento dos direitos humanos, nunca teremos paz","14:32","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-19/audiobook-unidade-19.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-19/unidade-19.srt",!0)
A.bJJ=new B.aj(y.p,21,"Harold Macmillan: A maior parte do nosso povo nunca esteve t\xe3o bem","16:23","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-20/audiobook-unidade-20.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-20/unidade-20.srt",!0)
A.bKO=new B.aj(y.p,22,"Patrice Lumumba: Um governo honesto, leal, forte, popular","7:03","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-21/audiobook-unidade-21.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-21/unidade-21.srt",!0)
A.bJL=new B.aj(y.p,23,"Ernesto \u201cChe\u201d Guevara: Para ser revolucion\xe1rio, primeiro \xe9 preciso ter uma revolu\xe7\xe3o","14:16","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-22/audiobook-unidade-22.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-22/unidade-22.srt",!0)
A.bQD=new B.aj(y.p,24,"John F. Kennedy: Ich bin ein Berliner","7:37","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-23/audiobook-unidade-23.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-23/unidade-23.srt",!0)
A.bPD=new B.aj(y.p,25,"Martin Luther King: Eu tenho um sonho","13:30","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-24/audiobook-unidade-24.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-24/unidade-24.srt",!0)
A.bLV=new B.aj(y.p,26,"Malcolm X: O voto ou a bala","16:22","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-25/audiobook-unidade-25.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-25/unidade-25.srt",!0)
A.bQk=new B.aj(y.p,27,"Betty Friedan: A hostilidade entre os sexos nunca foi pior","14:09","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-26/audiobook-unidade-26.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-26/unidade-26.srt",!0)
A.bPX=new B.aj(y.p,28,"Edward Heath: Uma Europa livre, democr\xe1tica, segura e feliz","13:21","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-27/audiobook-unidade-27.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-27/unidade-27.srt",!0)
A.bL2=new B.aj(y.p,29,"Richard M. Nixon: N\xe3o pode haver encobrimento na Casa Branca","15:30","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-28/audiobook-unidade-28.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-28/unidade-28.srt",!0)
A.bJB=new B.aj(y.p,30,"Yasser Arafat: Trago numa m\xe3o o fuzil de um revolucion\xe1rio e na outra um ramo de oliveira","19:43","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-29/audiobook-unidade-29.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-29/unidade-29.srt",!0)
A.bMR=new B.aj(y.p,31,"Margaret Thatcher: Uma dama n\xe3o volta atr\xe1s","11:56","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-30/audiobook-unidade-30.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-30/unidade-30.srt",!0)
A.bOQ=new B.aj(y.p,32,"Ronald Reagan: Os impulsos agressivos de um imp\xe9rio do mal","12:30","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-31/audiobook-unidade-31.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-31/unidade-31.srt",!0)
A.bLa=new B.aj(y.p,33,"Desmond Tutu: A solu\xe7\xe3o final do apartheid","20:23","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-32/audiobook-unidade-32.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-32/unidade-32.srt",!0)
A.bOk=new B.aj(y.p,34,"Ronald Reagan: Derrube este muro!","16:05","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-33/audiobook-unidade-33.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-33/unidade-33.srt",!0)
A.bPC=new B.aj(y.p,35,"Ulysses Guimar\xe3es: Temos \xf3dio \xe0 ditadura. \xd3dio e nojo","12:47","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-34/audiobook-unidade-34.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-34/unidade-34.srt",!0)
A.bKm=new B.aj(y.p,36,"V\xe1clav Havel: Vivemos em um ambiente moral contaminado","11:50","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-35/audiobook-unidade-35.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-35/unidade-35.srt",!0)
A.bQN=new B.aj(y.p,37,"Nelson Mandela: Neste dia da minha liberta\xe7\xe3o","14:06","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-36/audiobook-unidade-36.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-36/unidade-36.srt",!0)
A.bMZ=new B.aj(y.p,38,"Mary Fisher: O v\xedrus da aids n\xe3o \xe9 uma criatura pol\xedtica","10:49","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-37/audiobook-unidade-37.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-37/unidade-37.srt",!0)
A.bK9=new B.aj(y.p,39,"Elizabeth II: Este se revelou um annus horribilis","9:08","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-38/audiobook-unidade-38.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-38/unidade-38.srt",!0)
A.bL7=new B.aj(y.p,40,"Benazir Bhutto: O etos do Isl\xe3 \xe9 a igualdade, a igualdade entre os sexos","10:50","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-39/audiobook-unidade-39.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-39/unidade-39.srt",!0)
A.bMh=new B.aj(y.p,41,"Bill Clinton: Eu pequei","10:45","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-40/audiobook-unidade-40.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-40/unidade-40.srt",!0)
A.bJ9=new B.aj(y.p,42,"George W. Bush: Hoje, a nossa na\xe7\xe3o viu o mal","7:11","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-41/audiobook-unidade-41.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-41/unidade-41.srt",!0)
A.bMk=new B.aj(y.p,43,"Saddam Hussein: O Iraque ser\xe1 vitorioso","6:26","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-42/audiobook-unidade-42.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-42/unidade-42.srt",!0)
A.bKi=new B.aj(y.p,44,"Osama bin Laden: Nossos atos s\xe3o uma rea\xe7\xe3o aos seus pr\xf3prios atos","9:47","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-43/audiobook-unidade-43.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-43/unidade-43.srt",!0)
A.bN6=new B.aj(y.p,45,"Steve Jobs: Voc\xea j\xe1 est\xe1 nu. N\xe3o h\xe1 motivo para n\xe3o seguir seu cora\xe7\xe3o.","14:57","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-44/audiobook-unidade-44.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-44/unidade-44.srt",!0)
A.bJs=new B.aj(y.p,46,"Barack Obama: O hero\xedsmo est\xe1 aqui, no cora\xe7\xe3o de tantos de nossos concidad\xe3os","17:34","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-45/audiobook-unidade-45.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-45/unidade-45.srt",!0)
A.bJw=new B.aj(y.p,47,"Aung San Suu Kyi: Meu pa\xeds, hoje, se encontra no in\xedcio de uma jornada","20:30","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-46/audiobook-unidade-46.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-46/unidade-46.srt",!0)
A.bMG=new B.aj(y.p,48,"Malala Yousafzai: Eles acharam que as balas nos silenciariam. Mas erraram.","13:37","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-47/audiobook-unidade-47.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-47/unidade-47.srt",!0)
A.bPy=new B.aj(y.p,49,"Christine Lagarde: Reduzir a desigualdade excessiva \xe9 n\xe3o s\xf3 moral e politicamente correto, como ben\xe9fico para a economia.","23:53","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-48/audiobook-unidade-48.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-48/unidade-48.srt",!0)
A.bMi=new B.aj(y.p,50,"Hilary Benn: N\xf3s nunca passamos e nunca devemos passar pelo outro lado da estrada","12:57","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-49/audiobook-unidade-49.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-49/unidade-49.srt",!0)
A.bL1=new B.aj(y.p,51,"Theresa May: Ao deixarmos a Uni\xe3o Europeia, construiremos para n\xf3s mesmos um novo papel positivo e ousado no mundo","7:12","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-50/audiobook-unidade-50.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-50/unidade-50.srt",!0)
A.cbC=w([A.bPW,A.bNx,A.bOP,A.bMg,A.bKM,A.bN4,A.bM1,A.bJg,A.bJe,A.bQ4,A.bOs,A.bKD,A.bLk,A.bPF,A.bO3,A.bJY,A.bN7,A.bP4,A.bJk,A.bJ0,A.bK3,A.bJJ,A.bKO,A.bJL,A.bQD,A.bPD,A.bLV,A.bQk,A.bPX,A.bL2,A.bJB,A.bMR,A.bOQ,A.bLa,A.bOk,A.bPC,A.bKm,A.bQN,A.bMZ,A.bK9,A.bL7,A.bMh,A.bJ9,A.bMk,A.bKi,A.bN6,A.bJs,A.bJw,A.bMG,A.bPy,A.bMi,A.bL1],x.b)
A.bP6=new B.aj("como-as-democracias-morrem",0,"Apresenta\xe7\xe3o da Obra","0:59","/audiobooks/como-as-democracias-morrem/intro.mp3","/audiobooks/como-as-democracias-morrem/intro.srt",!0)
A.bMP=new B.aj("como-as-democracias-morrem",1,"Cap\xedtulo 01 \u2014 Pref\xe1cio","10:50","/audiobooks/como-as-democracias-morrem/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/como-as-democracias-morrem/capitulo-01/capitulo-01.srt",!0)
A.bK4=new B.aj("como-as-democracias-morrem",2,"Cap\xedtulo 02 \u2014 Introdu\xe7\xe3o","20:49","/audiobooks/como-as-democracias-morrem/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/como-as-democracias-morrem/capitulo-02/capitulo-02.srt",!0)
A.bQi=new B.aj("como-as-democracias-morrem",3,"Cap\xedtulo 03 \u2014 Cap\xedtulo 1 \u2013 Alian\xe7as fat\xeddicas","47:38","/audiobooks/como-as-democracias-morrem/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/como-as-democracias-morrem/capitulo-03/capitulo-03.srt",!0)
A.bKI=new B.aj("como-as-democracias-morrem",4,"Cap\xedtulo 04 \u2014 Cap\xedtulo 2 \u2013 Guardi\xf5es da Am\xe9rica","45:39","/audiobooks/como-as-democracias-morrem/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/como-as-democracias-morrem/capitulo-04/capitulo-04.srt",!0)
A.bJW=new B.aj("como-as-democracias-morrem",5,"Cap\xedtulo 05 \u2014 Cap\xedtulo 3 \u2013 A grande abdica\xe7\xe3o republicana","41:57","/audiobooks/como-as-democracias-morrem/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/como-as-democracias-morrem/capitulo-05/capitulo-05.srt",!0)
A.bPZ=new B.aj("como-as-democracias-morrem",6,"Cap\xedtulo 06 \u2014 Cap\xedtulo 4 \u2013 Subvertendo a democracia","59:45","/audiobooks/como-as-democracias-morrem/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/como-as-democracias-morrem/capitulo-06/capitulo-06.srt",!0)
A.bM3=new B.aj("como-as-democracias-morrem",7,"Cap\xedtulo 07 \u2014 Cap\xedtulo 5 \u2013 As grades de prote\xe7\xe3o da democracia","47:35","/audiobooks/como-as-democracias-morrem/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/como-as-democracias-morrem/capitulo-07/capitulo-07.srt",!0)
A.bKE=new B.aj("como-as-democracias-morrem",8,"Cap\xedtulo 08 \u2014 Cap\xedtulo 6 \u2013 As regras n\xe3o escritas da pol\xedtica norte-americana","1:02:11","/audiobooks/como-as-democracias-morrem/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/como-as-democracias-morrem/capitulo-08/capitulo-08.srt",!0)
A.bPK=new B.aj("como-as-democracias-morrem",9,"Cap\xedtulo 09 \u2014 Cap\xedtulo 7 \u2013 A desintegra\xe7\xe3o","1:14:13","/audiobooks/como-as-democracias-morrem/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/como-as-democracias-morrem/capitulo-09/capitulo-09.srt",!0)
A.bQ2=new B.aj("como-as-democracias-morrem",10,"Cap\xedtulo 10 \u2014 Cap\xedtulo 8 \u2013 Trump contra as grades de prote\xe7\xe3o","1:03:18","/audiobooks/como-as-democracias-morrem/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/como-as-democracias-morrem/capitulo-10/capitulo-10.srt",!0)
A.bKU=new B.aj("como-as-democracias-morrem",11,"Cap\xedtulo 11 \u2014 Cap\xedtulo 9 \u2013 Salvando a democracia","1:03:04","/audiobooks/como-as-democracias-morrem/capitulo-11/audiobook-capitulo-11.mp3","/audiobooks/como-as-democracias-morrem/capitulo-11/capitulo-11.srt",!0)
A.c9d=w([A.bP6,A.bMP,A.bK4,A.bQi,A.bKI,A.bJW,A.bPZ,A.bM3,A.bKE,A.bPK,A.bQ2,A.bKU],x.b)
A.bPE=new B.aj("a-revolucao-dos-bichos",0,"Apresenta\xe7\xe3o da Obra","0:54","/audiobooks/a-revolucao-dos-bichos/intro.mp3","/audiobooks/a-revolucao-dos-bichos/intro.srt",!0)
A.bKp=new B.aj("a-revolucao-dos-bichos",1,"Cap\xedtulo I","16:09","/audiobooks/a-revolucao-dos-bichos/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-01/capitulo-01.srt",!0)
A.bIU=new B.aj("a-revolucao-dos-bichos",2,"Cap\xedtulo II","15:49","/audiobooks/a-revolucao-dos-bichos/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-02/capitulo-02.srt",!0)
A.bLl=new B.aj("a-revolucao-dos-bichos",3,"Cap\xedtulo III","14:18","/audiobooks/a-revolucao-dos-bichos/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-03/capitulo-03.srt",!0)
A.bLA=new B.aj("a-revolucao-dos-bichos",4,"Cap\xedtulo IV","11:22","/audiobooks/a-revolucao-dos-bichos/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-04/capitulo-04.srt",!0)
A.bJA=new B.aj("a-revolucao-dos-bichos",5,"Cap\xedtulo V","20:32","/audiobooks/a-revolucao-dos-bichos/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-05/capitulo-05.srt",!0)
A.bPH=new B.aj("a-revolucao-dos-bichos",6,"Cap\xedtulo VI","18:14","/audiobooks/a-revolucao-dos-bichos/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-06/capitulo-06.srt",!0)
A.bQO=new B.aj("a-revolucao-dos-bichos",7,"Cap\xedtulo VII","23:22","/audiobooks/a-revolucao-dos-bichos/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-07/capitulo-07.srt",!0)
A.bPw=new B.aj("a-revolucao-dos-bichos",8,"Cap\xedtulo VIII","26:32","/audiobooks/a-revolucao-dos-bichos/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-08/capitulo-08.srt",!0)
A.bLy=new B.aj("a-revolucao-dos-bichos",9,"Cap\xedtulo IX","22:24","/audiobooks/a-revolucao-dos-bichos/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-09/capitulo-09.srt",!0)
A.bNm=new B.aj("a-revolucao-dos-bichos",10,"Cap\xedtulo X","21:43","/audiobooks/a-revolucao-dos-bichos/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-10/capitulo-10.srt",!0)
A.ciW=w([A.bPE,A.bKp,A.bIU,A.bLl,A.bLA,A.bJA,A.bPH,A.bQO,A.bPw,A.bLy,A.bNm],x.b)
A.bPb=new B.aj("o-monge-e-o-executivo",0,"Apresenta\xe7\xe3o da Obra","0:44","/audiobooks/o-monge-e-o-executivo/intro.mp3","/audiobooks/o-monge-e-o-executivo/intro.srt",!0)
A.bOv=new B.aj("o-monge-e-o-executivo",1,"Cap\xedtulo 01 \u2014 Pr\xf3logo","18:11","/audiobooks/o-monge-e-o-executivo/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-01/capitulo-01.srt",!0)
A.bNy=new B.aj("o-monge-e-o-executivo",2,"Cap\xedtulo 02 \u2014 Cap\xedtulo Um \u2014 As defini\xe7\xf5es","48:49","/audiobooks/o-monge-e-o-executivo/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-02/capitulo-02.srt",!0)
A.bQV=new B.aj("o-monge-e-o-executivo",3,"Cap\xedtulo 03 \u2014 Cap\xedtulo Dois \u2014 O velho paradigma","34:12","/audiobooks/o-monge-e-o-executivo/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-03/capitulo-03.srt",!0)
A.bNq=new B.aj("o-monge-e-o-executivo",4,"Cap\xedtulo 04 \u2014 Cap\xedtulo Tr\xeas \u2014 O modelo","27:49","/audiobooks/o-monge-e-o-executivo/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-04/capitulo-04.srt",!0)
A.bNR=new B.aj("o-monge-e-o-executivo",5,"Cap\xedtulo 05 \u2014 Cap\xedtulo Quatro \u2014 O verbo","53:57","/audiobooks/o-monge-e-o-executivo/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-05/capitulo-05.srt",!0)
A.bJQ=new B.aj("o-monge-e-o-executivo",6,"Cap\xedtulo 06 \u2014 Cap\xedtulo Cinco \u2014 O ambiente","30:19","/audiobooks/o-monge-e-o-executivo/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-06/capitulo-06.srt",!0)
A.bQU=new B.aj("o-monge-e-o-executivo",7,"Cap\xedtulo 07 \u2014 Cap\xedtulo Seis \u2014 A escolha","31:21","/audiobooks/o-monge-e-o-executivo/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-07/capitulo-07.srt",!0)
A.bK7=new B.aj("o-monge-e-o-executivo",8,"Cap\xedtulo 08 \u2014 Cap\xedtulo Sete \u2014 A recompensa","24:07","/audiobooks/o-monge-e-o-executivo/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-08/capitulo-08.srt",!0)
A.bL0=new B.aj("o-monge-e-o-executivo",9,"Cap\xedtulo 09 \u2014 Ep\xedlogo","3:53","/audiobooks/o-monge-e-o-executivo/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-09/capitulo-09.srt",!0)
A.cr6=w([A.bPb,A.bOv,A.bNy,A.bQV,A.bNq,A.bNR,A.bJQ,A.bQU,A.bK7,A.bL0],x.b)
A.bOx=new B.aj("o-mundo-assombrado-pelos-demonios",0,"Apresenta\xe7\xe3o da Obra","1:32","/audiobooks/o-mundo-assombrado-pelos-demonios/intro.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/intro.srt",!0)
A.bPU=new B.aj("o-mundo-assombrado-pelos-demonios",1,"Cap\xedtulo 01 \u2014 A coisa mais preciosa","53:28","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-01/capitulo-01.srt",!0)
A.bQ1=new B.aj("o-mundo-assombrado-pelos-demonios",2,"Cap\xedtulo 02 \u2014 Ci\xeancia e esperan\xe7a","42:45","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-02/capitulo-02.srt",!0)
A.bJZ=new B.aj("o-mundo-assombrado-pelos-demonios",3,"Cap\xedtulo 03 \u2014 O Homem na Lua e a Face em Marte","46:05","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-03/capitulo-03.srt",!0)
A.bQc=new B.aj("o-mundo-assombrado-pelos-demonios",4,"Cap\xedtulo 04 \u2014 Alien\xedgenas","43:35","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-04/capitulo-04.srt",!0)
A.bLN=new B.aj("o-mundo-assombrado-pelos-demonios",5,"Cap\xedtulo 05 \u2014 Simula\xe7\xf5es e sigilo","44:04","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-05/capitulo-05.srt",!0)
A.bOT=new B.aj("o-mundo-assombrado-pelos-demonios",6,"Cap\xedtulo 06 \u2014 Alucina\xe7\xf5es","33:45","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-06/capitulo-06.srt",!0)
A.bQ_=new B.aj("o-mundo-assombrado-pelos-demonios",7,"Cap\xedtulo 07 \u2014 O mundo assombrado pelos dem\xf4nios","54:52","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-07/capitulo-07.srt",!0)
A.bPA=new B.aj("o-mundo-assombrado-pelos-demonios",8,"Cap\xedtulo 08 \u2014 Sobre a distin\xe7\xe3o entre vis\xf5es verdadeiras e falsas","35:28","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-08/capitulo-08.srt",!0)
A.bOo=new B.aj("o-mundo-assombrado-pelos-demonios",9,"Cap\xedtulo 09 \u2014 Terapia","44:04","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-09/capitulo-09.srt",!0)
A.bKY=new B.aj("o-mundo-assombrado-pelos-demonios",10,"Cap\xedtulo 10 \u2014 O drag\xe3o na minha garagem","50:27","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-10/capitulo-10.srt",!0)
A.bNK=new B.aj("o-mundo-assombrado-pelos-demonios",11,"Cap\xedtulo 11 \u2014 A cidade das afli\xe7\xf5es","23:46","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-11/audiobook-capitulo-11.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-11/capitulo-11.srt",!0)
A.bOO=new B.aj("o-mundo-assombrado-pelos-demonios",12,"Cap\xedtulo 12 \u2014 A arte refinada de detectar mentiras","46:11","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-12/audiobook-capitulo-12.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-12/capitulo-12.srt",!0)
A.bLF=new B.aj("o-mundo-assombrado-pelos-demonios",13,"Cap\xedtulo 13 \u2014 Obcecado pela realidade","1:09:36","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-13/audiobook-capitulo-13.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-13/capitulo-13.srt",!0)
A.bQR=new B.aj("o-mundo-assombrado-pelos-demonios",14,"Cap\xedtulo 14 \u2014 A antici\xeancia","52:37","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-14/audiobook-capitulo-14.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-14/capitulo-14.srt",!0)
A.bPR=new B.aj("o-mundo-assombrado-pelos-demonios",15,"Cap\xedtulo 15 \u2014 O sono de Newton","35:41","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-15/audiobook-capitulo-15.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-15/capitulo-15.srt",!0)
A.bN2=new B.aj("o-mundo-assombrado-pelos-demonios",16,"Cap\xedtulo 16 \u2014 Quando os cientistas conhecem o pecado","26:27","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-16/audiobook-capitulo-16.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-16/capitulo-16.srt",!0)
A.bME=new B.aj("o-mundo-assombrado-pelos-demonios",17,"Cap\xedtulo 17 \u2014 O casamento do ceticismo e da admira\xe7\xe3o","33:03","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-17/audiobook-capitulo-17.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-17/capitulo-17.srt",!0)
A.bPh=new B.aj("o-mundo-assombrado-pelos-demonios",18,"Cap\xedtulo 18 \u2014 O vento levanta poeira","25:59","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-18/audiobook-capitulo-18.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-18/capitulo-18.srt",!0)
A.bKW=new B.aj("o-mundo-assombrado-pelos-demonios",19,"Cap\xedtulo 19 \u2014 N\xe3o existem perguntas imbecis","47:28","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-19/audiobook-capitulo-19.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-19/capitulo-19.srt",!0)
A.bKH=new B.aj("o-mundo-assombrado-pelos-demonios",20,"Cap\xedtulo 20 \u2014 A casa em fogo","36:45","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-20/audiobook-capitulo-20.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-20/capitulo-20.srt",!0)
A.bPu=new B.aj("o-mundo-assombrado-pelos-demonios",21,"Cap\xedtulo 21 \u2014 O caminho para a liberdade","30:40","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-21/audiobook-capitulo-21.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-21/capitulo-21.srt",!0)
A.bQl=new B.aj("o-mundo-assombrado-pelos-demonios",22,"Cap\xedtulo 22 \u2014 Viciados em significados","26:42","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-22/audiobook-capitulo-22.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-22/capitulo-22.srt",!0)
A.bL6=new B.aj("o-mundo-assombrado-pelos-demonios",23,"Cap\xedtulo 23 \u2014 Maxwell e os \u201cnerds\u201d","58:38","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-23/audiobook-capitulo-23.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-23/capitulo-23.srt",!0)
A.bLB=new B.aj("o-mundo-assombrado-pelos-demonios",24,"Cap\xedtulo 24 \u2014 Ci\xeancia e bruxaria","45:30","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-24/audiobook-capitulo-24.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-24/capitulo-24.srt",!0)
A.bKs=new B.aj("o-mundo-assombrado-pelos-demonios",25,"Cap\xedtulo 25 \u2014 Os verdadeiros patriotas fazem perguntas","31:33","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-25/audiobook-capitulo-25.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-25/capitulo-25.srt",!0)
A.bMH=new B.aj("o-mundo-assombrado-pelos-demonios",26,"Cap\xedtulo 26 \u2014 Pref\xe1cio - Meus professores","12:16","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-27/audiobook-capitulo-00.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-27/capitulo-00.srt",!0)
A.cip=w([A.bOx,A.bPU,A.bQ1,A.bJZ,A.bQc,A.bLN,A.bOT,A.bQ_,A.bPA,A.bOo,A.bKY,A.bNK,A.bOO,A.bLF,A.bQR,A.bPR,A.bN2,A.bME,A.bPh,A.bKW,A.bKH,A.bPu,A.bQl,A.bL6,A.bLB,A.bKs,A.bMH],x.b)
A.bLD=new B.aj("o-mundo-de-sofia",0,"Apresenta\xe7\xe3o da Obra","0:51","/audiobooks/o-mundo-de-sofia/intro.mp3","/audiobooks/o-mundo-de-sofia/apresentacao.srt",!0)
A.bPg=new B.aj("o-mundo-de-sofia",1,"Cap\xedtulo 01 \u2014 O Jardim do \xc9den","16:54","/audiobooks/o-mundo-de-sofia/capitulo-01/audiobook-unidade-01.mp3","/audiobooks/o-mundo-de-sofia/capitulo-01/unidade-01.srt",!0)
A.bQ0=new B.aj("o-mundo-de-sofia",2,"Cap\xedtulo 02 \u2014 A cartola","24:03","/audiobooks/o-mundo-de-sofia/capitulo-02/audiobook-unidade-02.mp3","/audiobooks/o-mundo-de-sofia/capitulo-02/unidade-02.srt",!0)
A.bQb=new B.aj("o-mundo-de-sofia",3,"Cap\xedtulo 03 \u2014 Os mitos","15:51","/audiobooks/o-mundo-de-sofia/capitulo-03/audiobook-unidade-03.mp3","/audiobooks/o-mundo-de-sofia/capitulo-03/unidade-03.srt",!0)
A.bLX=new B.aj("o-mundo-de-sofia",4,"Cap\xedtulo 04 \u2014 Os fil\xf3sofos da natureza","30:34","/audiobooks/o-mundo-de-sofia/capitulo-04/audiobook-unidade-04.mp3","/audiobooks/o-mundo-de-sofia/capitulo-04/unidade-04.srt",!0)
A.bMp=new B.aj("o-mundo-de-sofia",5,"Cap\xedtulo 05 \u2014 Dem\xf3crito","13:05","/audiobooks/o-mundo-de-sofia/capitulo-05/audiobook-unidade-05.mp3","/audiobooks/o-mundo-de-sofia/capitulo-05/unidade-05.srt",!0)
A.bMA=new B.aj("o-mundo-de-sofia",6,"Cap\xedtulo 06 \u2014 O destino","21:28","/audiobooks/o-mundo-de-sofia/capitulo-06/audiobook-unidade-06.mp3","/audiobooks/o-mundo-de-sofia/capitulo-06/unidade-06.srt",!0)
A.bQB=new B.aj("o-mundo-de-sofia",7,"Cap\xedtulo 07 \u2014 S\xf3crates","33:22","/audiobooks/o-mundo-de-sofia/capitulo-07/audiobook-unidade-07.mp3","/audiobooks/o-mundo-de-sofia/capitulo-07/unidade-07.srt",!0)
A.bJR=new B.aj("o-mundo-de-sofia",8,"Cap\xedtulo 08 \u2014 Atenas","14:11","/audiobooks/o-mundo-de-sofia/capitulo-08/audiobook-unidade-08.mp3","/audiobooks/o-mundo-de-sofia/capitulo-08/unidade-08.srt",!0)
A.bLg=new B.aj("o-mundo-de-sofia",9,"Cap\xedtulo 09 \u2014 Plat\xe3o","37:41","/audiobooks/o-mundo-de-sofia/capitulo-09/audiobook-unidade-09.mp3","/audiobooks/o-mundo-de-sofia/capitulo-09/unidade-09.srt",!0)
A.bK5=new B.aj("o-mundo-de-sofia",10,"Cap\xedtulo 10 \u2014 O Chal\xe9 do Major","21:15","/audiobooks/o-mundo-de-sofia/capitulo-10/audiobook-unidade-10.mp3","/audiobooks/o-mundo-de-sofia/capitulo-10/unidade-10.srt",!0)
A.bQd=new B.aj("o-mundo-de-sofia",11,"Cap\xedtulo 11 \u2014 Arist\xf3teles","40:56","/audiobooks/o-mundo-de-sofia/capitulo-11/audiobook-unidade-11.mp3","/audiobooks/o-mundo-de-sofia/capitulo-11/unidade-11.srt",!0)
A.bNB=new B.aj("o-mundo-de-sofia",12,"Cap\xedtulo 12 \u2014 O helenismo","44:39","/audiobooks/o-mundo-de-sofia/capitulo-12/audiobook-unidade-12.mp3","/audiobooks/o-mundo-de-sofia/capitulo-12/unidade-12.srt",!0)
A.bKl=new B.aj("o-mundo-de-sofia",13,"Cap\xedtulo 13 \u2014 Os cart\xf5es-postais","15:36","/audiobooks/o-mundo-de-sofia/capitulo-13/audiobook-unidade-13.mp3","/audiobooks/o-mundo-de-sofia/capitulo-13/unidade-13.srt",!0)
A.bQv=new B.aj("o-mundo-de-sofia",14,"Cap\xedtulo 14 \u2014 Dois per\xedmetros culturais","38:02","/audiobooks/o-mundo-de-sofia/capitulo-14/audiobook-unidade-14.mp3","/audiobooks/o-mundo-de-sofia/capitulo-14/unidade-14.srt",!0)
A.bLS=new B.aj("o-mundo-de-sofia",15,"Cap\xedtulo 15 \u2014 A Idade M\xe9dia","53:27","/audiobooks/o-mundo-de-sofia/capitulo-15/audiobook-unidade-15.mp3","/audiobooks/o-mundo-de-sofia/capitulo-15/unidade-15.srt",!0)
A.bKC=new B.aj("o-mundo-de-sofia",16,"Cap\xedtulo 16 \u2014 A Renascen\xe7a","1:04:34","/audiobooks/o-mundo-de-sofia/capitulo-16/audiobook-unidade-16.mp3","/audiobooks/o-mundo-de-sofia/capitulo-16/unidade-16.srt",!0)
A.bMV=new B.aj("o-mundo-de-sofia",17,"Cap\xedtulo 17 \u2014 O Barroco","33:13","/audiobooks/o-mundo-de-sofia/capitulo-17/audiobook-unidade-17.mp3","/audiobooks/o-mundo-de-sofia/capitulo-17/unidade-17.srt",!0)
A.bJI=new B.aj("o-mundo-de-sofia",18,"Cap\xedtulo 18 \u2014 Descartes","32:07","/audiobooks/o-mundo-de-sofia/capitulo-18/audiobook-unidade-18.mp3","/audiobooks/o-mundo-de-sofia/capitulo-18/unidade-18.srt",!0)
A.bNu=new B.aj("o-mundo-de-sofia",19,"Cap\xedtulo 19 \u2014 Espinosa","21:09","/audiobooks/o-mundo-de-sofia/capitulo-19/audiobook-unidade-19.mp3","/audiobooks/o-mundo-de-sofia/capitulo-19/unidade-19.srt",!0)
A.bKj=new B.aj("o-mundo-de-sofia",20,"Cap\xedtulo 20 \u2014 Locke","22:20","/audiobooks/o-mundo-de-sofia/capitulo-20/audiobook-unidade-20.mp3","/audiobooks/o-mundo-de-sofia/capitulo-20/unidade-20.srt",!0)
A.bMQ=new B.aj("o-mundo-de-sofia",21,"Cap\xedtulo 21 \u2014 Hume","33:11","/audiobooks/o-mundo-de-sofia/capitulo-21/audiobook-unidade-21.mp3","/audiobooks/o-mundo-de-sofia/capitulo-21/unidade-21.srt",!0)
A.bKb=new B.aj("o-mundo-de-sofia",22,"Cap\xedtulo 22 \u2014 Berkeley","10:14","/audiobooks/o-mundo-de-sofia/capitulo-22/audiobook-unidade-22.mp3","/audiobooks/o-mundo-de-sofia/capitulo-22/unidade-22.srt",!0)
A.bNI=new B.aj("o-mundo-de-sofia",23,"Cap\xedtulo 23 \u2014 Bjerkely","34:26","/audiobooks/o-mundo-de-sofia/capitulo-23/audiobook-unidade-23.mp3","/audiobooks/o-mundo-de-sofia/capitulo-23/unidade-23.srt",!0)
A.bO9=new B.aj("o-mundo-de-sofia",24,"Cap\xedtulo 24 \u2014 O Iluminismo","39:03","/audiobooks/o-mundo-de-sofia/capitulo-24/audiobook-unidade-24.mp3","/audiobooks/o-mundo-de-sofia/capitulo-24/unidade-24.srt",!0)
A.bL3=new B.aj("o-mundo-de-sofia",25,"Cap\xedtulo 25 \u2014 Kant","44:58","/audiobooks/o-mundo-de-sofia/capitulo-25/audiobook-unidade-25.mp3","/audiobooks/o-mundo-de-sofia/capitulo-25/unidade-25.srt",!0)
A.bJf=new B.aj("o-mundo-de-sofia",26,"Cap\xedtulo 26 \u2014 O Romantismo","39:38","/audiobooks/o-mundo-de-sofia/capitulo-26/audiobook-unidade-26.mp3","/audiobooks/o-mundo-de-sofia/capitulo-26/unidade-26.srt",!0)
A.bN_=new B.aj("o-mundo-de-sofia",27,"Cap\xedtulo 27 \u2014 Hegel","27:48","/audiobooks/o-mundo-de-sofia/capitulo-27/audiobook-unidade-27.mp3","/audiobooks/o-mundo-de-sofia/capitulo-27/unidade-27.srt",!0)
A.bQs=new B.aj("o-mundo-de-sofia",28,"Cap\xedtulo 28 \u2014 Kierkegaard","30:39","/audiobooks/o-mundo-de-sofia/capitulo-28/audiobook-unidade-28.mp3","/audiobooks/o-mundo-de-sofia/capitulo-28/unidade-28.srt",!0)
A.bLt=new B.aj("o-mundo-de-sofia",29,"Cap\xedtulo 29 \u2014 Marx","38:46","/audiobooks/o-mundo-de-sofia/capitulo-29/audiobook-unidade-29.mp3","/audiobooks/o-mundo-de-sofia/capitulo-29/unidade-29.srt",!0)
A.bOy=new B.aj("o-mundo-de-sofia",30,"Cap\xedtulo 30 \u2014 Darwin","56:32","/audiobooks/o-mundo-de-sofia/capitulo-30/audiobook-unidade-30.mp3","/audiobooks/o-mundo-de-sofia/capitulo-30/unidade-30.srt",!0)
A.bKz=new B.aj("o-mundo-de-sofia",31,"Cap\xedtulo 31 \u2014 Freud","42:36","/audiobooks/o-mundo-de-sofia/capitulo-31/audiobook-unidade-31.mp3","/audiobooks/o-mundo-de-sofia/capitulo-31/unidade-31.srt",!0)
A.bMs=new B.aj("o-mundo-de-sofia",32,"Cap\xedtulo 32 \u2014 Nosso pr\xf3prio tempo","54:13","/audiobooks/o-mundo-de-sofia/capitulo-32/audiobook-unidade-32.mp3","/audiobooks/o-mundo-de-sofia/capitulo-32/unidade-32.srt",!0)
A.bMw=new B.aj("o-mundo-de-sofia",33,"Cap\xedtulo 33 \u2014 A festa no jardim","32:26","/audiobooks/o-mundo-de-sofia/capitulo-33/audiobook-unidade-33.mp3","/audiobooks/o-mundo-de-sofia/capitulo-33/unidade-33.srt",!0)
A.bP9=new B.aj("o-mundo-de-sofia",34,"Cap\xedtulo 34 \u2014 Contraponto","39:41","/audiobooks/o-mundo-de-sofia/capitulo-34/audiobook-unidade-34.mp3","/audiobooks/o-mundo-de-sofia/capitulo-34/unidade-34.srt",!0)
A.bOD=new B.aj("o-mundo-de-sofia",35,"Cap\xedtulo 35 \u2014 A grande explos\xe3o","22:06","/audiobooks/o-mundo-de-sofia/capitulo-35/audiobook-unidade-35.mp3","/audiobooks/o-mundo-de-sofia/capitulo-35/unidade-35.srt",!0)
A.cp7=w([A.bLD,A.bPg,A.bQ0,A.bQb,A.bLX,A.bMp,A.bMA,A.bQB,A.bJR,A.bLg,A.bK5,A.bQd,A.bNB,A.bKl,A.bQv,A.bLS,A.bKC,A.bMV,A.bJI,A.bNu,A.bKj,A.bMQ,A.bKb,A.bNI,A.bO9,A.bL3,A.bJf,A.bN_,A.bQs,A.bLt,A.bOy,A.bKz,A.bMs,A.bMw,A.bP9,A.bOD],x.b)
A.bPr=new B.aj("o-ultimo-dia-de-um-condenado",0,"Cap\xedtulo 01 \u2014 I","2:54","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-01/capitulo-01.srt",!0)
A.bQL=new B.aj("o-ultimo-dia-de-um-condenado",1,"Cap\xedtulo 02 \u2014 II","10:34","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-02/capitulo-02.srt",!0)
A.bQo=new B.aj("o-ultimo-dia-de-um-condenado",2,"Cap\xedtulo 03 \u2014 III","1:26","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-03/capitulo-03.srt",!0)
A.bPo=new B.aj("o-ultimo-dia-de-um-condenado",3,"Cap\xedtulo 04 \u2014 IV","0:47","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-04/capitulo-04.srt",!0)
A.bPi=new B.aj("o-ultimo-dia-de-um-condenado",4,"Cap\xedtulo 05 \u2014 V","3:05","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-05/capitulo-05.srt",!0)
A.bNU=new B.aj("o-ultimo-dia-de-um-condenado",5,"Cap\xedtulo 06 \u2014 VI","3:50","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-06/capitulo-06.srt",!0)
A.bNY=new B.aj("o-ultimo-dia-de-um-condenado",6,"Cap\xedtulo 07 \u2014 VII","0:58","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-07/capitulo-07.srt",!0)
A.bQt=new B.aj("o-ultimo-dia-de-um-condenado",7,"Cap\xedtulo 08 \u2014 VIII","1:33","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-08/capitulo-08.srt",!0)
A.bJ_=new B.aj("o-ultimo-dia-de-um-condenado",8,"Cap\xedtulo 09 \u2014 IX","1:14","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-09/capitulo-09.srt",!0)
A.bO8=new B.aj("o-ultimo-dia-de-um-condenado",9,"Cap\xedtulo 10 \u2014 X","2:15","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-10/capitulo-10.srt",!0)
A.bQg=new B.aj("o-ultimo-dia-de-um-condenado",10,"Cap\xedtulo 11 \u2014 XI","2:45","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-11/audiobook-capitulo-11.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-11/capitulo-11.srt",!0)
A.bQE=new B.aj("o-ultimo-dia-de-um-condenado",11,"Cap\xedtulo 12 \u2014 XII","3:24","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-12/audiobook-capitulo-12.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-12/capitulo-12.srt",!0)
A.bO6=new B.aj("o-ultimo-dia-de-um-condenado",12,"Cap\xedtulo 13 \u2014 XIII","15:06","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-13/audiobook-capitulo-13.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-13/capitulo-13.srt",!0)
A.bMU=new B.aj("o-ultimo-dia-de-um-condenado",13,"Cap\xedtulo 14 \u2014 XIV","4:54","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-14/audiobook-capitulo-14.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-14/capitulo-14.srt",!0)
A.bJr=new B.aj("o-ultimo-dia-de-um-condenado",14,"Cap\xedtulo 15 \u2014 XV","1:50","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-15/audiobook-capitulo-15.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-15/capitulo-15.srt",!0)
A.bQI=new B.aj("o-ultimo-dia-de-um-condenado",15,"Cap\xedtulo 16 \u2014 XVI","6:08","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-16/audiobook-capitulo-16.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-16/capitulo-16.srt",!0)
A.bNw=new B.aj("o-ultimo-dia-de-um-condenado",16,"Cap\xedtulo 17 \u2014 XVII","1:09","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-17/audiobook-capitulo-17.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-17/capitulo-17.srt",!0)
A.bLE=new B.aj("o-ultimo-dia-de-um-condenado",17,"Cap\xedtulo 18 \u2014 XVIII","0:30","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-18/audiobook-capitulo-18.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-18/capitulo-18.srt",!0)
A.bML=new B.aj("o-ultimo-dia-de-um-condenado",18,"Cap\xedtulo 19 \u2014 XIX","0:21","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-19/audiobook-capitulo-19.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-19/capitulo-19.srt",!0)
A.bQS=new B.aj("o-ultimo-dia-de-um-condenado",19,"Cap\xedtulo 20 \u2014 XX","1:16","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-20/audiobook-capitulo-20.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-20/capitulo-20.srt",!0)
A.bPS=new B.aj("o-ultimo-dia-de-um-condenado",20,"Cap\xedtulo 21 \u2014 XXI","4:04","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-21/audiobook-capitulo-21.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-21/capitulo-21.srt",!0)
A.bMj=new B.aj("o-ultimo-dia-de-um-condenado",21,"Cap\xedtulo 22 \u2014 XXII","11:20","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-22/audiobook-capitulo-22.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-22/capitulo-22.srt",!0)
A.bQz=new B.aj("o-ultimo-dia-de-um-condenado",22,"Cap\xedtulo 23 \u2014 XXIII","10:30","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-23/audiobook-capitulo-23.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-23/capitulo-23.srt",!0)
A.bLj=new B.aj("o-ultimo-dia-de-um-condenado",23,"Cap\xedtulo 24 \u2014 XXIV","0:38","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-24/audiobook-capitulo-24.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-24/capitulo-24.srt",!0)
A.bP1=new B.aj("o-ultimo-dia-de-um-condenado",24,"Cap\xedtulo 25 \u2014 XXV","0:34","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-25/audiobook-capitulo-25.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-25/capitulo-25.srt",!0)
A.bQF=new B.aj("o-ultimo-dia-de-um-condenado",25,"Cap\xedtulo 26 \u2014 XXVI","2:32","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-26/audiobook-capitulo-26.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-26/capitulo-26.srt",!0)
A.bJc=new B.aj("o-ultimo-dia-de-um-condenado",26,"Cap\xedtulo 27 \u2014 XXVII","0:54","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-27/audiobook-capitulo-27.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-27/capitulo-27.srt",!0)
A.bLP=new B.aj("o-ultimo-dia-de-um-condenado",27,"Cap\xedtulo 28 \u2014 XXVIII","0:58","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-28/audiobook-capitulo-28.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-28/capitulo-28.srt",!0)
A.bLr=new B.aj("o-ultimo-dia-de-um-condenado",28,"Cap\xedtulo 29 \u2014 XXIX","4:13","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-29/audiobook-capitulo-29.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-29/capitulo-29.srt",!0)
A.bOF=new B.aj("o-ultimo-dia-de-um-condenado",29,"Cap\xedtulo 30 \u2014 XXX","5:39","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-30/audiobook-capitulo-30.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-30/capitulo-30.srt",!0)
A.bNk=new B.aj("o-ultimo-dia-de-um-condenado",30,"Cap\xedtulo 31 \u2014 XXXI","1:14","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-31/audiobook-capitulo-31.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-31/capitulo-31.srt",!0)
A.bNs=new B.aj("o-ultimo-dia-de-um-condenado",31,"Cap\xedtulo 32 \u2014 XXXII","4:08","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-32/audiobook-capitulo-32.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-32/capitulo-32.srt",!0)
A.bQx=new B.aj("o-ultimo-dia-de-um-condenado",32,"Cap\xedtulo 33 \u2014 XXXIII","6:47","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-33/audiobook-capitulo-33.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-33/capitulo-33.srt",!0)
A.bMq=new B.aj("o-ultimo-dia-de-um-condenado",33,"Cap\xedtulo 34 \u2014 XXXIV","1:20","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-34/audiobook-capitulo-34.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-34/capitulo-34.srt",!0)
A.bM0=new B.aj("o-ultimo-dia-de-um-condenado",34,"Cap\xedtulo 35 \u2014 XXXV","0:24","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-35/audiobook-capitulo-35.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-35/capitulo-35.srt",!0)
A.bNl=new B.aj("o-ultimo-dia-de-um-condenado",35,"Cap\xedtulo 36 \u2014 XXXVI","1:47","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-36/audiobook-capitulo-36.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-36/capitulo-36.srt",!0)
A.bPm=new B.aj("o-ultimo-dia-de-um-condenado",36,"Cap\xedtulo 37 \u2014 XXXVII","0:43","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-37/audiobook-capitulo-37.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-37/capitulo-37.srt",!0)
A.bND=new B.aj("o-ultimo-dia-de-um-condenado",37,"Cap\xedtulo 38 \u2014 XXXVIII","0:32","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-38/audiobook-capitulo-38.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-38/capitulo-38.srt",!0)
A.bLQ=new B.aj("o-ultimo-dia-de-um-condenado",38,"Cap\xedtulo 39 \u2014 XXXIX","1:23","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-39/audiobook-capitulo-39.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-39/capitulo-39.srt",!0)
A.bJt=new B.aj("o-ultimo-dia-de-um-condenado",39,"Cap\xedtulo 40 \u2014 XL","1:36","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-40/audiobook-capitulo-40.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-40/capitulo-40.srt",!0)
A.bOf=new B.aj("o-ultimo-dia-de-um-condenado",40,"Cap\xedtulo 41 \u2014 XLI","3:03","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-41/audiobook-capitulo-41.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-41/capitulo-41.srt",!0)
A.bK1=new B.aj("o-ultimo-dia-de-um-condenado",41,"Cap\xedtulo 42 \u2014 XLII","4:18","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-42/audiobook-capitulo-42.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-42/capitulo-42.srt",!0)
A.bMY=new B.aj("o-ultimo-dia-de-um-condenado",42,"Cap\xedtulo 43 \u2014 XLIII","4:43","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-43/audiobook-capitulo-43.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-43/capitulo-43.srt",!0)
A.bLJ=new B.aj("o-ultimo-dia-de-um-condenado",43,"Cap\xedtulo 44 \u2014 XLIV","0:30","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-44/audiobook-capitulo-44.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-44/capitulo-44.srt",!0)
A.bK6=new B.aj("o-ultimo-dia-de-um-condenado",44,"Cap\xedtulo 45 \u2014 XLV","0:40","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-45/audiobook-capitulo-45.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-45/capitulo-45.srt",!0)
A.bJC=new B.aj("o-ultimo-dia-de-um-condenado",45,"Cap\xedtulo 46 \u2014 XLVI","0:27","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-46/audiobook-capitulo-46.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-46/capitulo-46.srt",!0)
A.bKh=new B.aj("o-ultimo-dia-de-um-condenado",46,"Cap\xedtulo 47 \u2014 XLVII","0:15","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-47/audiobook-capitulo-47.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-47/capitulo-47.srt",!0)
A.bKy=new B.aj("o-ultimo-dia-de-um-condenado",47,"Cap\xedtulo 48 \u2014 XLVIII","11:53","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-48/audiobook-capitulo-48.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-48/capitulo-48.srt",!0)
A.bLM=new B.aj("o-ultimo-dia-de-um-condenado",48,"Cap\xedtulo 49 \u2014 XLIX","1:11","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-49/audiobook-capitulo-49.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-49/capitulo-49.srt",!0)
A.bKf=new B.aj("o-ultimo-dia-de-um-condenado",49,"Cap\xedtulo 50 \u2014 Pref\xe1cio","0:33","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-50/audiobook-prefacio.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-50/prefacio.srt",!0)
A.ceT=w([A.bPr,A.bQL,A.bQo,A.bPo,A.bPi,A.bNU,A.bNY,A.bQt,A.bJ_,A.bO8,A.bQg,A.bQE,A.bO6,A.bMU,A.bJr,A.bQI,A.bNw,A.bLE,A.bML,A.bQS,A.bPS,A.bMj,A.bQz,A.bLj,A.bP1,A.bQF,A.bJc,A.bLP,A.bLr,A.bOF,A.bNk,A.bNs,A.bQx,A.bMq,A.bM0,A.bNl,A.bPm,A.bND,A.bLQ,A.bJt,A.bOf,A.bK1,A.bMY,A.bLJ,A.bK6,A.bJC,A.bKh,A.bKy,A.bLM,A.bKf],x.b)
A.amg=new C.dx(["etica-a-nicomaco",A.c92,"o-contrato-social",A.cqt,"o-leviata",A.cGy,"a-republica",A.cZ7,"o-espirito-das-leis",A.cBU,"o-que-e-direito",A.cLh,"acesso-a-justica",A.crK,"justica-o-que-e-fazer-a-coisa-certa",A.cyM,"introducao-ao-estudo-do-direito",A.cme,"vigiar-e-punir",A.cY8,"sobre-a-liberdade",A.ctK,"o-processo",A.cpd,"crime-e-castigo",A.cl7,"direito-penal-do-equilibrio",A.cwJ,y.h,A.cJ0,"1984",A.cYG,y.p,A.cbC,"como-as-democracias-morrem",A.c9d,"a-revolucao-dos-bichos",A.ciW,"o-monge-e-o-executivo",A.cr6,"o-mundo-assombrado-pelos-demonios",A.cip,"o-mundo-de-sofia",A.cp7,"o-ultimo-dia-de-um-condenado",A.ceT],C.G("dx<c,O<aj>>"))
A.d6h=new C.a4(D.cQ,[],x.G)
A.dmL=new C.B(D.ad,A5.YU,null)
A.cvt=w([Ax.m9,D.K,D.K,D.qw],x.W)
A.cub=w([0,0.26,0.52,1],C.G("o<M>"))
A.c3y=new C.aZ(D.aQ,D.aW,D.O,A.cvt,A.cub,null)
A.aLB=new C.t(null,null,null,null,null,A.c3y,D.l)
A.b2y=new C.c8(A.aLB,D.ax,null,null)
A.dzN=new C.dz(0,0,0,0,null,null,A.b2y,null)
A.dEf=new C.W("Favoritos",D.ci)
A.dFG=new C.W("Desempenho nos Audiobooks",D.f6)
A.dPw=new C.aef(16)
A.dPy=new C.aeg(9,3)
A.e29=new C.u(!0,D.f,null,null,null,null,13.5,D.V,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e55=new C.u(!0,D.iJ,null,null,null,null,11,D.V,null,1.4,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e7_=new C.u(!0,D.f,null,null,null,null,15.5,D.q,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.eaE=new C.u(!0,D.f,null,null,null,null,23,D.al,null,null,null,null,1.08,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ebd=new C.u(!0,D.iJ,null,null,null,null,10,D.V,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.efM=new C.u(!0,D.f,null,null,null,null,20,D.al,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.en7=new C.H("Cap\xedtulos",null,D.km,null,null,null,null,null,null,null,null)
A.epQ=new C.H("Ver o livro",null,null,null,null,null,null,null,null,null,null)
A.fdv=new C.z("audio-imersivo-progresso",x.O)
A.fdw=new C.z("audio-imersivo-player",x.O)
A.fek=new C.z("audiobooks-todos-lista",x.O)
A.fey=new C.z("voltar-topo-audiobooks",x.O)
A.feB=new C.z("tela-audiobooks-todos-inicio",x.O)
A.feJ=new C.z("tela-audiobook-imersivo-inicio",x.O)
A.fgm=new C.z("audio-imersivo-voltar-15",x.O)
A.fgw=new C.z("audio-imersivo-imagem-momento",x.O)
A.fgO=new C.z("audio-imersivo-play-pause",x.O)
A.fhh=new C.z("audio-imersivo-mostrar-tudo",x.O)
A.fhq=new C.z("audio-imersivo-menu-topo",x.O)
A.fhv=new C.z("audio-imersivo-legenda",x.O)
A.fi_=new C.z("audio-imersivo-voltar",x.O)
A.fi5=new C.z("audio-imersivo-lista-capitulos",x.O)
A.fiQ=new C.z("audio-imersivo-velocidade",x.O)
A.aAd=new C.z("audio-imersivo-fundo-capa",x.O)
A.fja=new C.z("audio-imersivo-toque-imagem",x.O)
A.fjN=new C.z("audio-imersivo-fundo-capitulo",x.O)
A.fjU=new C.z("audio-imersivo-fechar-capitulos",x.O)
A.fk4=new C.z("audio-imersivo-fundo-trecho",x.O)
A.fkt=new C.z("audio-imersivo-capitulos-topo",x.O)
A.fkA=new C.z("audio-imersivo-voltar-discreto",x.O)
A.fkD=new C.z("audio-imersivo-ver-livro",x.O)
A.fkI=new C.z("audio-imersivo-item-titulo",x.O)
A.fkS=new C.z("audio-imersivo-escutado",x.O)
A.fmB=new C.z("audio-imersivo-so-imagem",x.O)
A.fmK=new C.z("audiobooks-progresso-lista",x.O)
A.fne=new C.z("audio-imersivo-legenda-estado",x.O)
A.fnw=new C.z("audio-imersivo-avancar-15",x.O)})();(function staticFields(){$.e3F=C.K(x.N,x.A)
$.e3E=C.K(x.N,C.G("aa<O<f>>"))})()};
(a=>{a["NLmNcBOut7thSZCToNiH/I5b2Us="]=a.current})($__dart_deferred_initializers__);