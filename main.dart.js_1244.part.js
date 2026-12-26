((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,D,L,A0,A1,Q,A2,F,E,A3,A4,O,B={
dWi(d){var w=d.b,v="audiobook:"+d.a
return w===0?v:v+":trecho-"+D.b.aN(D.m.n(w+1),2,"0")},
eOS(d){var w=A.akM.h(0,d)
return w==null?A.abP:w},
ai:function ai(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.e=g
_.f=h
_.r=i
_.w=j},
edj(d){var w,v
for(w=0;w<47;++w){v=A.vh[w]
if(v.b===d)return v}return null},
f5:function f5(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.e=g
_.f=h},
dy2(d){return B.eE3(d)},
eE3(d){var w=0,v=C.l(x.T),u,t
var $async$dy2=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:w=3
return C.b(C.U8(C.d6(d,0,null),null).aF(0,D.bf),$async$dy2)
case 3:t=f
if(t.b!==200){u=null
w=1
break}u=D.aU.a6e(0,t.w,!0)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$dy2,v)},
eaV(d){var w,v,u,t=null,s=D.b.q(d),r=C.a6(s,",",".").split(":")
if(r.length!==3)return t
w=C.b8(r[0],t)
v=C.b8(r[1],t)
u=C.uA(r[2])
if(w==null||v==null||u==null)return t
return w*3600+v*60+u},
edn(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.a([],x.v),j=C.a6(d,"\r\n","\n"),i=D.b.dt(C.a6(j,"\r","\n"),C.S("\\n\\s*\\n",!0,!1,!1,!1)),h=C.S("(\\d{1,2}:\\d{2}:\\d{2}[,.]\\d{1,3})\\s*-->\\s*(\\d{1,2}:\\d{2}:\\d{2}[,.]\\d{1,3})",!0,!1,!1,!1)
for(j=i.length,w=x.s,v=x.e,u=0;u<i.length;i.length===j||(0,C.I)(i),++u){t=new C.ab(C.a(i[u].split("\n"),w),new B.dJR(),v).bE(0,new B.dJS())
s=C.G(t,t.$ti.i("J.E"))
if(s.length===0)continue
q=null
p=0
for(;;){if(!(p<s.length)){r=-1
break}q=h.bo(s[p])
if(q!=null){r=p
break}++p}if(q==null||r<0)continue
t=q.b
o=t[1]
o.toString
n=B.eaV(o)
t=t[2]
t.toString
m=B.eaV(t)
if(n==null||m==null||m<n)continue
t=D.c.a3(D.c.fg(s,r+1)," ")
o=C.S("<[^>]+>",!0,!1,!1,!1)
t=C.a6(t,o,"")
o=C.S("\\s+",!0,!1,!1,!1)
l=D.b.q(C.a6(t,o," "))
if(l.length===0)continue
k.push(new B.e(n,l))}D.c.b9(k,new B.dJT())
return k},
emF(d,e){var w,v
if(d.length===0)return C.ds(A.rk,x.A)
w=$.dPB.h(0,d)
if(w!=null)return C.ds(w,x.A)
v=$.dPA.h(0,d)
if(v==null){v=B.a5A(d,e).fj(new B.b5g(d))
$.dPA.m(0,d,v)}return v},
a5A(d,e){return B.emE(d,e)},
emE(d,e){var w=0,v=C.l(x.A),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g
var $async$a5A=C.h(function(f,a0){if(f===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=null
t=4
w=7
return C.b(C.bj(),$async$a5A)
case 7:j=a0
m=j
l=D.d2.bF(d)
l=D.x1.gjN().bF(l)
r=C.bg(J.w(m.a,"legenda_srt_v1_"+l))
if(r!=null){q=D.b.cd(r,"\n")
p=q<0?null:C.b8(D.b.Z(r,0,q),null)
if(p!=null&&Date.now()-p<6048e5){o=B.edn(D.b.aA(r,q+1))
if(J.aq(o)!==0){$.dPB.m(0,d,o)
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
return C.b(B.dy2(d),$async$a5A)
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
case 11:if(n==null||D.b.q(n).length===0){u=A.rk
w=1
break}o=B.edn(n)
if(o.length===0){u=A.rk
w=1
break}$.dPB.m(0,d,o)
w=j!=null&&n.length<=4e5?13:14
break
case 13:t=16
m=j
l=D.d2.bF(d)
w=19
return C.b(m.aP("String","legenda_srt_v1_"+D.x1.gjN().bF(l),""+Date.now()+"\n"+n),$async$a5A)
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
case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$a5A,v)},
dJR:function dJR(){},
dJS:function dJS(){},
dJT:function dJT(){},
b5g:function b5g(d){this.a=d},
e:function e(d,e){this.a=d
this.c=e},
eTB(d){var w
if(!D.b.O(d,"audiobook:"))return null
w=D.b.aA(d,10)
if(w.length===0)return null
return D.c.gN(w.split(":"))},
aZN(){var w=0,v=C.l(x.J),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4
var $async$aZN=C.h(function(b5,b6){if(b5===1){s.push(b6)
w=t}for(;;)switch(w){case 0:b1=F.aYt()
b2=F.dCU()
if(b1==null||b2==null){u=A.NF
w=1
break}t=4
w=7
return C.b(b1.a0("audiobooks_progresso").az(0,"slug,favorito,percentual,plays,segundos_ouvidos,ultimo_play_em").a9("user_id",b2).pK(0,"ultimo_play_em",!1,!1).bA(100),$async$aZN)
case 7:r=b6
a3=x.N
q=C.au(a3)
p=C.a([],x.s)
a4=x.i
o=C.H(a3,a4)
n=C.H(a3,x.S)
m=C.H(a3,a4)
for(a4=J.aj(r),a5=x.f,a6=x.z;a4.t();){l=a4.gC(a4)
k=C.bR(a5.a(l),a3,a6)
j=C.n(J.w(k,"slug"))
if(J.B(J.w(k,"favorito"),!0))J.bh(q,j)
if(J.w(k,"ultimo_play_em")!=null)J.bh(p,j)
a7=C.c7(J.w(k,"percentual"))
a8=a7==null?null:a7
i=a8==null?0:a8
if(i>0)J.bn(o,j,J.a42(i,0,1))
a7=C.c7(J.w(k,"plays"))
a7=a7==null?null:D.l.a8(a7)
if(a7==null)a7=0
J.bn(n,j,a7)
a7=C.c7(J.w(k,"segundos_ouvidos"))
if(a7==null)a7=null
if(a7==null)a7=0
J.bn(m,j,a7)}h=A.Q0
t=9
w=12
return C.b(b1.h_("audiobooks_em_alta",C.a5(["p_limite",25],a3,a6),a6),$async$aZN)
case 12:g=b6
f=C.a([],x.Q)
for(a3=J.aj(x.j.a(g));a3.t();){e=a3.gC(a3)
a4=C.n(J.w(a5.a(e),"slug"))
a6=C.c7(J.w(e,"ouvintes"))
a6=a6==null?null:D.l.a8(a6)
if(a6==null)a6=0
a7=C.c7(J.w(e,"plays"))
a7=a7==null?null:D.l.a8(a7)
if(a7==null)a7=0
a9=C.c7(J.w(e,"segundos_ouvidos"))
if(a9==null)a9=null
if(a9==null)a9=0
J.bh(f,new C.aR0([a6,a7,a9,a4]))}h=f
t=4
w=11
break
case 9:t=8
b3=s.pop()
d=C.a0(b3)
a0=C.ak(b3)
w=11
break
case 8:w=4
break
case 11:f=h
u=new B.Wk(q,p,o,n,m,f,!0)
w=1
break
t=2
w=6
break
case 4:t=3
b4=s.pop()
a1=C.a0(b4)
a2=C.ak(b4)
u=A.b6d
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$aZN,v)},
dIU(d,e){return B.eO7(d,e)},
eO7(d,e){var w=0,v=C.l(x.y),u,t=2,s=[],r,q,p,o,n,m
var $async$dIU=C.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:o=F.aYt()
n=F.dCU()
if(o==null||n==null){u=!1
w=1
break}t=4
w=7
return C.b(o.a0("audiobooks_progresso").hc(C.a5(["user_id",n,"slug",d,"favorito",e,"updated_at",new C.aK(Date.now(),0,!1).cK().c4()],x.N,x.K),"user_id,slug"),$async$dIU)
case 7:u=!0
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
r=C.a0(m)
q=C.ak(m)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$dIU,v)},
b_J(d,e){return B.eTK(d,e)},
eTK(a5,a6){var w=0,v=C.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$b_J=C.h(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:a2=F.aYt()
a3=F.dCU()
if(a2==null||a3==null){w=1
break}t=4
r=new C.aK(Date.now(),0,!1).cK()
q=C.a([],x.t)
for(i=C.dd(a5,a5.r,C.N(a5).c),h=x.N,g=x.z,f=i.$ti.c;i.t();){e=i.d
p=e==null?f.a(e):e
J.bh(q,C.a5(["user_id",a3,"slug",p,"favorito",!0,"updated_at",r.c4()],h,g))}for(o=0;i=o,f=a6.length,i<f;++o)J.bh(q,C.a5(["user_id",a3,"slug",a6[o],"ultimo_play_em",r.er(0-6e7*(f-o)).c4(),"updated_at",r.c4()],h,g))
n=q
if(J.aq(n)===0){w=1
break}q=n
i=C.a2(q).i("R<1>")
d=C.G(new C.R(q,new B.dNO(),i),i.i("J.E"))
m=d
q=n
i=C.a2(q).i("R<1>")
a0=C.G(new C.R(q,new B.dNP(),i),i.i("J.E"))
l=a0
w=J.aq(m)!==0?7:8
break
case 7:w=9
return C.b(a2.a0("audiobooks_progresso").hc(m,"user_id,slug"),$async$b_J)
case 9:case 8:w=J.aq(l)!==0?10:11
break
case 10:w=12
return C.b(a2.a0("audiobooks_progresso").Fl(l,!0,"user_id,slug"),$async$b_J)
case 12:case 11:t=2
w=6
break
case 4:t=3
a4=s.pop()
k=C.a0(a4)
j=C.ak(a4)
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$b_J,v)},
Wk:function Wk(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dNO:function dNO(){},
dNP:function dNP(){},
ewJ(d,e,f,g){return new B.K4(f,g,e,null)},
ewI(d,e,f,g){return new B.QN(e,g,f,d,null)},
K4:function K4(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aU4:function aU4(d,e,f,g,h,i){var _=this
_.d=d
_.e=""
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.c=_.a=_.at=_.as=_.Q=_.z=null},
cNN:function cNN(d){this.a=d},
cNk:function cNk(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cNh:function cNh(d,e){this.a=d
this.b=e},
cNA:function cNA(d){this.a=d},
cNr:function cNr(d){this.a=d},
cNi:function cNi(d){this.a=d},
cNj:function cNj(){},
cNy:function cNy(d){this.a=d},
cNt:function cNt(d,e){this.a=d
this.b=e},
cNs:function cNs(d,e){this.a=d
this.b=e},
cNz:function cNz(d){this.a=d},
cNv:function cNv(d){this.a=d},
cNw:function cNw(d){this.a=d},
cNx:function cNx(d){this.a=d},
cNu:function cNu(d){this.a=d},
cNq:function cNq(d,e){this.a=d
this.b=e},
cNp:function cNp(d,e){this.a=d
this.b=e},
cNg:function cNg(d,e,f){this.a=d
this.b=e
this.c=f},
cNf:function cNf(d,e){this.a=d
this.b=e},
cNl:function cNl(){},
cNm:function cNm(){},
cNn:function cNn(){},
cNo:function cNo(){},
cNG:function cNG(){},
cNH:function cNH(){},
cNJ:function cNJ(){},
cNI:function cNI(d,e){this.a=d
this.b=e},
cNE:function cNE(d,e){this.a=d
this.b=e},
cNF:function cNF(d,e){this.a=d
this.b=e},
cNL:function cNL(){},
cNK:function cNK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cNC:function cNC(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cNB:function cNB(d,e){this.a=d
this.b=e},
cND:function cND(d,e){this.a=d
this.b=e},
cNM:function cNM(d){this.a=d},
z6:function z6(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.d=f
_.e=g
_.f=h
_.r=i},
Tp:function Tp(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aU0:function aU0(d,e){var _=this
_.d=$
_.e=d
_.f=""
_.r=e
_.c=_.a=null},
cJ9:function cJ9(d){this.a=d},
cJh:function cJh(d){this.a=d},
cJi:function cJi(d,e){this.a=d
this.b=e},
cJd:function cJd(d,e){this.a=d
this.b=e},
cJe:function cJe(d){this.a=d},
cJc:function cJc(d,e){this.a=d
this.b=e},
cJg:function cJg(d,e,f){this.a=d
this.b=e
this.c=f},
cJa:function cJa(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cJf:function cJf(d,e,f){this.a=d
this.b=e
this.c=f},
cJb:function cJb(d){this.a=d},
QN:function QN(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
bLF:function bLF(d,e){this.a=d
this.b=e},
am0:function am0(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3){var _=this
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
am1:function am1(d){var _=this
_.d=null
_.e=1
_.f=d
_.r=null
_.w=!1
_.x=-1
_.c=_.a=_.ay=_.ax=_.at=_.as=_.Q=_.z=_.y=null},
cJS:function cJS(){},
cJT:function cJT(d,e){this.a=d
this.b=e},
cKy:function cKy(d){this.a=d},
cK2:function cK2(){},
cJR:function cJR(){},
cK1:function cK1(d){this.a=d},
cJV:function cJV(d,e,f){this.a=d
this.b=e
this.c=f},
cJU:function cJU(d,e){this.a=d
this.b=e},
cKj:function cKj(d,e){this.a=d
this.b=e},
cKf:function cKf(){},
cKg:function cKg(){},
cKh:function cKh(){},
cKi:function cKi(){},
cJW:function cJW(){},
cJY:function cJY(){},
cJX:function cJX(){},
cK_:function cK_(){},
cJZ:function cJZ(){},
cK0:function cK0(){},
cKa:function cKa(d){this.a=d},
cKb:function cKb(d){this.a=d},
cK9:function cK9(d){this.a=d},
cKc:function cKc(d){this.a=d},
cKe:function cKe(){},
cKd:function cKd(d){this.a=d},
cK6:function cK6(){},
cK7:function cK7(d){this.a=d},
cK8:function cK8(d,e,f){this.a=d
this.b=e
this.c=f},
cJQ:function cJQ(d,e,f){this.a=d
this.b=e
this.c=f},
cJO:function cJO(d){this.a=d},
cJP:function cJP(d,e,f){this.a=d
this.b=e
this.c=f},
cJM:function cJM(d){this.a=d},
cJL:function cJL(d){this.a=d},
cJN:function cJN(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cK3:function cK3(){},
cK4:function cK4(){},
cK5:function cK5(){},
cKo:function cKo(d){this.a=d},
cKn:function cKn(d){this.a=d},
cKp:function cKp(d){this.a=d},
cKq:function cKq(d){this.a=d},
cKm:function cKm(d){this.a=d},
cKr:function cKr(d){this.a=d},
cKs:function cKs(d){this.a=d},
cKl:function cKl(d,e){this.a=d
this.b=e},
cKt:function cKt(d,e){this.a=d
this.b=e},
cKk:function cKk(d){this.a=d},
cKu:function cKu(d){this.a=d},
cKv:function cKv(d){this.a=d},
cKw:function cKw(d){this.a=d},
cKx:function cKx(d){this.a=d},
dOb(d,e){var w=D.m.U(d,1,42),v=D.m.U(e,1,3)
return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audiobooks/dos-delitos-e-das-penas/fundos/capitulo-"+D.b.aN(D.m.n(w),2,"0")+"-momento-"+v+".webp"},
dXr(d,e){if(!D.c.k(A.cM3,d))return""
return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audiobooks/dos-delitos-e-das-penas/fundos/cenas-piloto/"+d+"-momento-"+D.m.U(e,1,3)+".webp"}},A,R,M,A5,I,A6,A7,A8,A9,Aa,Ab,Ac,S,Ad,Ae,Af,Ag,Ah,T,U,V,Ai,Aj,Ak,K,Al,Am,W,X,An,P,Ao,N,Y,Ap,Z,Aq,Ar,As,A_,At,G,H
J=c[1]
C=c[0]
D=c[2]
L=c[154]
A0=c[382]
A1=c[367]
Q=c[187]
A2=c[181]
F=c[118]
E=c[379]
A3=c[402]
A4=c[390]
O=c[401]
B=a.updateHolder(c[48],B)
A=c[377]
R=c[381]
M=c[391]
A5=c[387]
I=c[204]
A6=c[384]
A7=c[375]
A8=c[198]
A9=c[211]
Aa=c[380]
Ab=c[397]
Ac=c[190]
S=c[399]
Ad=c[361]
Ae=c[396]
Af=c[395]
Ag=c[245]
Ah=c[386]
T=c[234]
U=c[349]
V=c[389]
Ai=c[394]
Aj=c[336]
Ak=c[197]
K=c[227]
Al=c[189]
Am=c[177]
W=c[400]
X=c[283]
An=c[403]
P=c[347]
Ao=c[392]
N=c[393]
Y=c[236]
Ap=c[257]
Z=c[385]
Aq=c[383]
Ar=c[405]
As=c[388]
A_=c[398]
At=c[404]
G=c[221]
H=c[378]
B.ai.prototype={
aaO(d){var w=D.m.U(d,1,3)
return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audiobooks/"+this.a+"/fundos/trecho-"+D.b.aN(D.m.n(this.b+1),2,"0")+"-momento-"+w+".webp"},
glX(){return this.b},
gaq(){return this.c}}
B.f5.prototype={
ga6E(){var w=this.a
return w>=1&&w<=42},
gaq(){return this.c}}
B.e.prototype={}
B.Wk.prototype={}
B.K4.prototype={
K(){var w=null,v=C.i9(0,!0,w,w),u=C.a([],x.s)
return new B.aU4(v,D.rz,C.au(x.N),u,new C.ci(D.aQ,$.aD()),C.kf(!0,w,!0,!0,w,w,!1))}}
B.aU4.prototype={
gadj(){var w=this.Q
return w==null?this.Q=A.NF:w},
gaAV(){var w=this.as
return w==null?this.as=C.au(x.N):w},
a2(){this.a7()
$.aJ.p1$.push(new B.cNN(this))},
p(){var w=this,v=w.z
if(v!=null)v.T(0)
w.d.p()
v=w.x
v.a1$=$.aD()
v.Y$=0
w.y.p()
w.a5()},
rJ(){return this.bho()},
bho(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$rJ=C.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g={}
w=3
return C.b(C.aZU(),$async$rJ)
case 3:f=a1
e=x.N
g.a=C.au(e)
p=x.s
g.b=C.a([],p)
t=5
w=8
return C.b(C.bj(),$async$rJ)
case 8:q=a1
o=q.f5("audiobooks_favoritos_v1")
if(o==null)o=C.a([],p)
g.a=C.h6(o,C.a2(o).c)
n=q.f5("audiobooks_recentes_v1")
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
for(o=J.P(f),l=0;l<25;++l){k=D.lw[l].a
j=o.h(f,k)
if((j==null?0:j)>0)p.push(k)}g.b=p}else p=o
w=9
return C.b(B.b_J(g.a,p),$async$rJ)
case 9:w=10
return C.b(B.aZN(),$async$rJ)
case 10:i=a1
if(i.r){p=C.cl(g.a,e)
p.v(0,i.a)
g.a=p
p=i.b
e=C.G(p,e)
for(o=g.b,k=o.length,l=0;l<o.length;o.length===k||(0,C.I)(o),++l){h=o[l]
if(!D.c.k(p,h))e.push(h)}g.b=C.c3(e,0,C.cw(25,"count",x.S),C.a2(e).c).bp(0)
J.ej(f,i.c)}if(r.c==null){w=1
break}e=r.at
if(e!==!0){for(e=r.gaAV(),e=C.dd(e,e.r,C.N(e).c),p=e.$ti.c;e.t();){o=e.d
if(o==null)o=p.a(o)
if(!g.a.H(0,o))g.a.E(0,o)}r.gaAV().a6(0)
r.at=!0}r.l(new B.cNk(g,r,f,i))
case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$rJ,v)},
Bn(d){return this.bbl(d)},
bbl(d){var w=0,v=C.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$Bn=C.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:s.l(new B.cNh(s,d))
B.dIU(d,s.r.k(0,d))
u=3
w=6
return C.b(C.bj(),$async$Bn)
case 6:r=f
q=s.r
q=C.G(q,C.N(q).c)
w=7
return C.b(r.aP("StringList","audiobooks_favoritos_v1",q),$async$Bn)
case 7:u=1
w=5
break
case 3:u=2
o=t.pop()
w=5
break
case 2:w=1
break
case 5:return C.j(null,v)
case 1:return C.i(t.at(-1),v)}})
return C.k($async$Bn,v)},
CG(d){return this.bJ9(d)},
bJ9(d){var w=0,v=C.l(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$CG=C.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:p=C.a([d],x.s)
o=s.w
D.c.v(p,new C.R(o,new B.cNA(d),C.a2(o).i("R<1>")))
s.w=C.c3(p,0,C.cw(25,"count",x.S),x.N).bp(0)
u=3
w=6
return C.b(C.bj(),$async$CG)
case 6:r=f
w=7
return C.b(r.aP("StringList","audiobooks_recentes_v1",s.w),$async$CG)
case 7:u=1
w=5
break
case 3:u=2
n=t.pop()
w=5
break
case 2:w=1
break
case 5:return C.j(null,v)
case 1:return C.i(t.at(-1),v)}})
return C.k($async$CG,v)},
ais(d){var w,v,u,t=this.a.d.gf0()
t=t==null?null:t.a
w=d.a
if(t==="audiobook:"+w){t=this.a.d
v=t.at
u=v==null?null:D.m.ah(v.a,1000)
if(u==null)u=0
if(u>0)return D.l.U(D.m.ah(t.as.a,1000)/u,0,1)}t=J.w(this.f,w)
return t==null?0:t},
bdx(){var w,v,u=C.a3O(D.b.q(this.e)),t=C.a([],x.g)
for(w=0;w<25;++w)t.push(new C.Y(w,D.lw[w]))
if(u.length===0)return t
v=x.Y
t=C.G(new C.R(t,new B.cNr(u),v),v.i("J.E"))
return t},
bgI(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=C.a3O(D.b.q(this.e))
if(h.length<2)return A.csV
w=new B.cNi(h)
v=C.a([],x.P)
for(u=x.I,t=0;t<25;++t){s=D.lw[t]
r=s.a
if(r==="dos-delitos-e-das-penas"){q=C.a([],u)
for(r="audiobook:"+r+":",p=s.b,o=0;o<47;++o){n=A.vh[o]
q.push(new G.j0(r+n.b,n.c,p,y.i+n.f,D.f7,P.eB,i,H.f_,i,i,i,i,D.eF,D.en,i,i,i,i,!1,i,i,!0,!1))}for(m=0;m<47;++m){n=A.vh[m]
r=n.c
if(w.$1(r))v.push(new C.a23([n.e,q,m,s,r]))}}else if(r==="o-caso-dos-exploradores-de-cavernas"){r=C.a([],u)
for(q=s.b,o=0;o<10;++o){n=E.mo[o]
r.push(new G.j0("audiobook-imersivo:exploradores-cavernas:"+n.a,n.b,q,n.f,D.f7,P.eB,i,H.f_,i,i,i,i,D.eF,D.en,i,i,i,i,!1,i,i,!0,!1))}for(m=0;m<10;++m){n=E.mo[m]
q=n.b
if(w.$1(q+" "+n.c))v.push(new C.a23(["",r,m,s,q]))}}else{r=A.akM.h(0,r)
if(r==null)r=A.abP
q=C.a2(r).i("R<1>")
l=C.G(new C.R(r,new B.cNj(),q),q.i("J.E"))
r=C.a([],u)
for(q=l.length,p=s.b,o=0;o<l.length;l.length===q||(0,C.I)(l),++o){n=l[o]
k=n.b
j="audiobook:"+n.a
k=k===0?j:j+":trecho-"+D.b.aN(D.m.n(k+1),2,"0")
r.push(new G.j0(k,n.c,p,y.k+n.f,D.f7,P.eB,i,H.f_,i,i,i,i,D.eF,D.en,i,i,i,i,!1,i,i,!0,!1))}for(m=0;m<l.length;++m)if(w.$1(l[m].c)){q=l[m]
v.push(new C.a23([q.e,r,m,s,q.c]))}}if(v.length>=30)break}return C.c3(v,0,C.cw(30,"count",x.S),x.L).bp(0)},
a3X(d){var w=0,v=C.l(x.H),u=this,t
var $async$a3X=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:t=d.a
u.CG(t[3].a)
u.a.d.aW3(t[1],t[2])
t=u.c
w=t!=null?2:3
break
case 2:w=4
return C.b(C.wX(t,null,null,u.a.d),$async$a3X)
case 4:case 3:return C.j(null,v)}})
return C.k($async$a3X,v)},
bFk(){var w=this,v=w.e.length===0?A8.a3l(new B.cNu(w),new B.cNv(w),new B.cNw(w),new B.cNx(w)):Aa.abD
return A9.IR(v,w.x,w.y,"Buscar obra, autor ou cap\xedtulo","Busca s\xf3 dos Audiobooks, cap\xedtulo tocado toca play direto","audiobooks",D.f7,D.Y6,"Grandes obras do Direito narradas cap\xedtulo por cap\xedtulo.","assets/images/audiobooks-painel.webp",new B.cNy(w),new B.cNz(w),!1,"Audiobooks","Cl\xe1ssicos para ouvir")},
t6(d){var w,v
for(w=0;w<25;++w){v=D.lw[w]
if(v.a===d)return v}return null},
a18(d,e){var w=this
return new B.z6(d.b,e,new B.cNp(w,d),w.ais(d),w.r.k(0,d.a),new B.cNq(w,d))},
YY(d){var w,v={}
v.a=v.b=null
switch(d){case"favoritos":w=A.dvF
break
case"recentes":w=R.aro
break
case"alta":w=R.arj
break
default:w=A.dx3
break}v.b=w.a
v.a=w.b
w=this.c
w.toString
C.ad(w,!1).ai(C.ni(new B.cNg(v,this,d),x.H))},
bdw(d){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=J.bG(J.hn(l.f),new B.cNl()),j=k.gD(k)
k=J.bG(J.hn(l.f),new B.cNm())
w=k.gD(k)
k=l.gadj().d
v=J.kG(k.gey(k),0,new B.cNn())
k=l.gadj().e
u=D.l.ab(J.kG(k.gey(k),0,new B.cNo())/60)
k=x.l
switch(d){case"favoritos":k=C.a([],k)
for(t=l.r,t=C.dd(t,t.r,C.N(t).c),s=t.$ti.c;t.t();){r=t.d
if(r==null)r=s.a(r)
if(l.t6(r)!=null){q=l.t6(r)
q.toString
k.push(l.a18(q,l.t6(r).r+" \xb7 "+l.t6(r).c))}}k=new C.aG("Guardados na sua conta, em qualquer aparelho.",k,"Nenhum audiobook favoritado ainda. Toque no cora\xe7\xe3o de uma obra para guardar na sua conta.")
break
case"recentes":k=C.a([],k)
for(t=l.w,s=t.length,p=0;p<t.length;t.length===s||(0,C.I)(t),++p){o=t[p]
if(l.t6(o)!=null){r=l.t6(o)
r.toString
q=J.w(l.f,o)
if((q==null?0:q)>0){q=J.w(l.f,o)
q.toString
q=""+D.l.ab(q*100)+"% deste \xe1udio \xb7 continuar"}else q="Continuar ouvindo"
k.push(l.a18(r,q))}}k=new C.aG("O que voc\xea ouviu por \xfaltimo, salvo na sua conta.",k,"Nada ouvido ainda. Comece por Em Alta e o recente aparece aqui.")
break
case"alta":k=C.a([],k)
for(t=l.gadj().f,s=t.length,p=0;p<t.length;t.length===s||(0,C.I)(t),++p){r=t[p].a
if(l.t6(r[3])!=null){q=l.t6(r[3])
q.toString
k.push(l.a18(q,""+r[1]+" plays \xb7 "+r[0]+" ouvintes \xb7 "+D.l.ab(r[2]/60)+" min ouvidos"))}}k=new C.aG("Soma de todos os usu\xe1rios: plays e tempo ouvido de todo mundo, sem mostrar quem ouviu.",k,"Ainda sem plays registrados de todos os usu\xe1rios. Assim que as pessoas ouvirem, o Em Alta nasce da soma real.")
break
default:t=l.r.a
k=C.a([],k)
for(s=l.w,r=s.length,p=0;p<s.length;s.length===r||(0,C.I)(s),++p){o=s[p]
if(l.t6(o)!=null){q=J.w(l.f,o)
q=(q==null?0:q)>0}else q=!1
if(q){q=l.t6(o)
q.toString
n=J.w(l.f,o)
n.toString
n=D.l.ab(n*100)
m=l.Q
m=(m==null?l.Q=A.NF:m).d.h(0,o)
if(m==null)m=0
k.push(l.a18(q,""+n+"% deste \xe1udio \xb7 "+m+" plays"))}}k=new C.aG("Salvo na sua conta: "+j+" iniciados, "+w+" conclu\xeddos, "+t+" favoritos, "+C.n(v)+" plays e "+u+" min ouvidos, de 25 audiobooks no cat\xe1logo.",k,"Nenhum audiobook iniciado ainda. Seu desempenho aparece aqui e fica salvo na sua conta.")
break}return k},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.bdx(),m=D.b.q(p.e).length>=2?p.bgI():D.da,l=C.ac(d,D.T,x.w).w.a.a>=1024?32:16,k=C.cA(d,D.bv)
k=k==null?o:k.gc_()
w=D.l.U((k==null?D.aT:k).aW(0,1),1,1.3)
k=J.bG(J.hn(p.f),new B.cNG())
v=k.gD(k)
k=J.bG(J.hn(p.f),new B.cNH())
u=k.gD(k)
k=p.d
t=p.bFk()
s=p.e.length===0?"25 audiobooks":""+n.length+" de 25 audiobooks"
r=x.p
s=C.a([new K.da(t,o),new K.da(new C.C(new C.O(l,10,l,12),new I.p0("Todos os audiobooks",s,D.cY,D.f7,o),o),o)],r)
if(p.e.length===0){t=p.at
t=t===!0}else t=!1
if(t){t=u/25
q=D.l.ab(t*100)
s.push(new K.da(new C.C(new C.O(l,0,l,14),Ac.PP(A.fcV,o,D.f7,t,o,o,q,o,D.ms,""+u+" de 25 conclu\xeddos \xb7 "+v+" iniciados"),o),o))}t=m.length
if(t!==0)s.push(new C.ip(new C.O(l,0,l,18),Q.JM(new B.cNI(p,m),t+1,o,new B.cNJ()),o))
t=n.length
if(t===0&&m.length===0)s.push(new K.da(new C.C(A0.yh,C.d("Nenhum audiobook ou cap\xedtulo com esse nome.",o,o,o,o,o,A1.j_,D.I,o,o),o),o))
else s.push(new C.ip(new C.O(l,0,l,24),Q.JM(new B.cNK(p,n,172*w,l),t,A.f4D,new B.cNL()),o))
return C.bx(o,D.L,new C.aN(D.U,o,D.Z,D.v,C.a([K.nN(o,k,D.eh,o,s),Al.H1("audiobooks",D.f7,320,new B.cNM(p),o,"Buscar obra, autor ou cap\xedtulo",k),Am.a5n(A.f4R,D.j9,24,k)],r),o),o,o,A.f4U)}}
B.z6.prototype={
gaq(){return this.a}}
B.Tp.prototype={
K(){return new B.aU0(new C.ci(D.aQ,$.aD()),C.H(x.N,x.y))},
h6(){return this.f.$0()},
gaq(){return this.d}}
B.aU0.prototype={
a2(){this.a7()
this.d=this.a.h6()},
p(){var w=this.e
w.a1$=$.aD()
w.Y$=0
this.a5()},
awc(d){var w={}
w.a=d.toLowerCase()
Aq.mA.aU(0,new B.cJ9(w))
return D.b.q(w.a)},
A(d){var w,v=null,u=C.ac(d,D.T,x.w).w.a.a>=1024?32:16,t=this.a,s=t.c,r=x.O
t=C.eU(v,D.L,v,v,v,v,D.nE,C.fd(new C.z("audiobooks-atalho-voltar-"+s,r),new B.cJh(d)),64,v,C.M(C.a([C.al(t.e,D.f7,v,v,v,24),D.ad,C.Z(C.d(t.d,v,1,D.w,v,v,A6.ID,v,v,v),1)],x.p),D.j,v,D.d,D.e,0,v,v),v)
w=this.d
w===$&&C.f()
return C.bx(t,D.L,C.rN(new B.cJi(this,u),w,x._),v,v,new C.z("tela-atalho-audiobooks-"+s,r))}}
B.QN.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=n.c,k=l.a,j=B.eOS(k),i=l.b,h=n.e,g=h==null,f=g?m:h.d.length!==0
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
D.QS.h(0,k)
p=t?A.cTS:A.cYK
o=l.f
o=o.length===0?"":y.k+o
if(q.length!==0)g=q
else{g=g?m:h.f.length!==0
g=g===!0?h.f:m}return new B.am0(A.f51,"AUDIOBOOK",i,f,w,"Come\xe7a em",v,s,D.f7,E.OC,G.oq(new B.bLF(n,l),m,g,D.f7,H.f_,m,m,!1,m,m,D.cY,"audiobook:"+k,!1,!0,m,m,m,"Audiobook \xb7 "+v+" \xb7 "+r,D.en,i,D.eF,m,o),n.d,h,q,n.f,u,v,t,t,D.t,p,j,m,m)}}
B.am0.prototype={
K(){return new B.am1(D.a_)},
gaq(){return this.e}}
B.am1.prototype={
gRH(){var w=this.y
return w==null?this.y=C.i9(0,!0,null,null):w},
gaxV(){var w=this.z
return w==null?this.z=C.H(x.S,x.U):w},
gah3(){var w=this.at
return w==null?A.rk:w},
gHm(){var w=this.a.at.gf0()
w=w==null?null:w.a
return w===this.a.as.a},
gqk(){var w,v=null,u=this.a
if(!u.dx)return v
u=u.at.gf0()
w=u==null?v:u.a
if(w==null)return v
if(w===this.a.as.a)return B.edj("apresentacao-do-livro")
if(D.b.O(w,"audiobook:dos-delitos-e-das-penas:"))return B.edj(D.b.aA(w,34))
return v},
gagX(){var w,v,u,t,s,r,q=null,p=this.a
if(p.fy.length===0)return q
p=p.at.gf0()
w=p==null?q:p.a
if(w==null)return q
for(p=this.a.fy,v=p.length,u=0;u<v;++u){t=p[u]
s=t.b
r="audiobook:"+t.a
if((s===0?r:r+":trecho-"+D.b.aN(D.m.n(s+1),2,"0"))===w)return t}return q},
gvj(){return this.gHm()||this.gqk()!=null||this.gagX()!=null},
gHW(){var w=this.gagX()
if(w==null){w=this.a.fy
w=w.length===0?null:D.c.gN(w)}return w},
gaEm(){var w,v=this,u=v.a
if(u.fy.length!==0)return v.gah3()
u=u.fr
if(u.gad(u))return A.rk
u=v.gqk()
w=u==null?null:u.b
if(w==null)w="apresentacao-do-livro"
u=v.a.fr.h(0,w)
return u==null?A.rk:u},
GN(){var w=0,v=C.l(x.H),u,t=this,s,r,q,p
var $async$GN=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:p=t.gHW()
if(p==null){w=1
break}s=y.k+p.r
r=t.ax
if(s===(r==null?"":r))if(!J.cf(t.gah3())){r=t.ay
r=r===!0}else r=!0
else r=!1
if(r){w=1
break}t.ax=s
t.at=A.rk
r=t.ay=!0
if(t.c!=null)t.l(new B.cJS())
w=3
return C.b(B.emF(s,t.a.go),$async$GN)
case 3:q=e
if(t.c!=null){r=t.ax
r=s!==(r==null?"":r)}if(r){w=1
break}t.l(new B.cJT(t,q))
case 1:return C.j(u,v)}})
return C.k($async$GN,v)},
a2(){var w,v=this
v.a7()
w=v.gqk()
w=w==null?null:D.m.U(w.a,1,42)
v.e=w==null?1:w
v.a.at.af(0,v.gavz())
$.aJ.p1$.push(new B.cKy(v))},
HO(){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$HO=C.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:h=D.a_
t=4
w=7
return C.b(C.bj(),$async$HO)
case 7:q=e
n=r.a.as
m=C.S("[^a-zA-Z0-9]+",!0,!1,!1,!1)
n=C.a6(n.a,m,"_")
l=C.ew(J.w(q.a,"audio_inicio_"+n+"_posicao_ms"))
p=l==null?0:l
n=r.a.as
m=C.S("[^a-zA-Z0-9]+",!0,!1,!1,!1)
n=C.a6(n.a,m,"_")
k=C.ew(J.w(q.a,"audio_inicio_"+n+"_duracao_ms"))
o=k==null?0:k
if(p>0&&o>0){j=r.f=C.cy(0,0,p,0,0)
r.r=C.cy(0,0,o,0,0)
h=p>=o-5000?D.a_:j}t=2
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
break}r.l(new B.cK2())
w=!r.gvj()?8:9
break
case 8:n=r.a
m=n.at
if(n.dx)n=r.aB4()
else n=n.fy.length!==0?r.aB3():C.a([n.as],x.I)
w=10
return C.b(m.caN(n,h),$async$HO)
case 10:case 9:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$HO,v)},
qr(d){return this.bLr(d)},
bLp(){return this.qr(!1)},
bLr(d){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$qr=C.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:h=r.a.at.gf0()
if(!r.w||h==null||!r.gvj()){w=1
break}n=r.a.at
q=D.m.ah(n.as.a,1000)
n=n.at
m=n==null?null:D.m.ah(n.a,1000)
p=m==null?0:m
if(q<0||p<=0){w=1
break}if(!d&&Math.abs(q-r.x)<5000){w=1
break}n=r.x
l=n<0?0:D.l.U(q-n,0,3e4)
r.x=q
k=B.eTB(h.a)
if(k!=null){n=r.a.at
j=n.as
n=n.at
if(n==null)n=D.a_
F.b_C(n,C.cy(0,0,l,0,0),j,k)}if(r.gHm()){n=r.a.at
r.f=n.as
r.r=n.at}t=4
w=7
return C.b(C.bj(),$async$qr)
case 7:o=f
n=h.a
j=C.S("[^a-zA-Z0-9]+",!0,!1,!1,!1)
w=8
return C.b(o.aP("Int","audio_inicio_"+C.a6(n,j,"_")+"_posicao_ms",q),$async$qr)
case 8:n=h.a
j=C.S("[^a-zA-Z0-9]+",!0,!1,!1,!1)
w=9
return C.b(o.aP("Int","audio_inicio_"+C.a6(n,j,"_")+"_duracao_ms",p),$async$qr)
case 9:t=2
w=6
break
case 4:t=3
g=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$qr,v)},
bc0(){var w,v,u,t=this
if(t.c==null)return
w=t.gqk()
if(w!=null&&D.m.U(w.a,1,42)!==t.e){t.e=D.m.U(w.a,1,42)
t.Rb()}if(t.a.fy.length!==0){v=t.gHW()
v=v==null?null:y.k+v.r
u=t.ax
v=v!==(u==null?"":u)}else v=!1
if(v){t.Rb()
t.GN()}t.l(new B.cJR())
if(t.gPX()!==t.Q)t.bi2()
t.bLp()},
gPX(){var w,v,u=this.gagX()
if(u!=null)return u.b
w=this.gqk()
if(w==null)return 0
v=D.c.kK(A.vh,new B.cK1(w))
return v<0?0:v},
ZL(d,e){this.Q=this.gPX()
$.aJ.p1$.push(new B.cJV(this,e,d))},
bi2(){return this.ZL(!0,!1)},
bi3(d){return this.ZL(d,!1)},
aB4(){var w,v,u,t,s=null,r=C.a([],x.I)
for(w=0;w<47;++w){v=A.vh[w]
u=v.b
t=this.a
if(u==="apresentacao-do-livro")r.push(t.as)
else{t=t.as
r.push(new G.j0("audiobook:dos-delitos-e-das-penas:"+u,v.c,"Dos Delitos e das Penas",y.i+v.f,D.f7,D.cY,s,H.f_,s,t.y,t.z,t.Q,D.eF,D.en,s,s,s,s,!1,s,s,!0,!1))}}return r},
z1(d,e){return this.bPR(d,e)},
bPR(a0,a1){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$z1=C.h(function(a2,a3){if(a2===1){s.push(a3)
w=t}for(;;)switch(w){case 0:r.l(new B.cKj(r,a0))
r.Rb()
j=r.a.at.gf0()
j=j==null?null:j.a
i=a0.b
h=i==="apresentacao-do-livro"
w=j===(h?"audiobook:dos-delitos-e-das-penas":"audiobook:dos-delitos-e-das-penas:"+i)?3:4
break
case 3:w=5
return C.b(r.a.at.k8(),$async$z1)
case 5:w=6
return C.b(r.qr(!0),$async$z1)
case 6:w=1
break
case 4:q=D.a_
t=8
w=11
return C.b(C.bj(),$async$z1)
case 11:p=a3
o=h?"audiobook:dos-delitos-e-das-penas":"audiobook:dos-delitos-e-das-penas:"+i
j=C.S("[^a-zA-Z0-9]+",!0,!1,!1,!1)
j=C.a6(o,j,"_")
g=C.ew(J.w(p.a,"audio_inicio_"+j+"_posicao_ms"))
n=g==null?0:g
j=C.S("[^a-zA-Z0-9]+",!0,!1,!1,!1)
j=C.a6(o,j,"_")
f=C.ew(J.w(p.a,"audio_inicio_"+j+"_duracao_ms"))
m=f==null?0:f
if(n>0&&m>0&&n<m-5000)q=C.cy(0,0,n,0,0)
t=2
w=10
break
case 8:t=7
d=s.pop()
l=C.a0(d)
k=C.ak(d)
w=10
break
case 7:w=2
break
case 10:w=12
return C.b(r.a.at.us(r.aB4(),a1,q),$async$z1)
case 12:case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$z1,v)},
aB3(){var w,v,u,t,s,r,q,p=null,o=C.a([],x.I)
for(w=this.a.fy,v=w.length,u=0;u<v;++u){t=w[u]
s=t.b
if(s===0)o.push(this.a.as)
else{s=D.b.aN(D.m.n(s+1),2,"0")
r=this.a
q=r.e
r=r.as
o.push(new G.j0("audiobook:"+t.a+":trecho-"+s,t.c,q,y.k+t.f,D.f7,D.cY,p,H.f_,p,r.y,r.z,r.Q,D.eF,D.en,p,p,p,p,!1,p,p,!0,!1))}}return o},
xF(d){return this.bPP(d)},
bPP(d){var w=0,v=C.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f
var $async$xF=C.h(function(e,a0){if(e===1){s.push(a0)
w=t}for(;;)switch(w){case 0:g=r.a.at.gf0()
g=g==null?null:g.a
w=g===B.dWi(d)?3:4
break
case 3:w=5
return C.b(r.a.at.k8(),$async$xF)
case 5:w=6
return C.b(r.qr(!0),$async$xF)
case 6:w=1
break
case 4:q=D.a_
t=8
w=11
return C.b(C.bj(),$async$xF)
case 11:p=a0
o=B.dWi(d)
g=C.S("[^a-zA-Z0-9]+",!0,!1,!1,!1)
g=C.a6(o,g,"_")
j=C.ew(J.w(p.a,"audio_inicio_"+g+"_posicao_ms"))
n=j==null?0:j
g=C.S("[^a-zA-Z0-9]+",!0,!1,!1,!1)
g=C.a6(o,g,"_")
i=C.ew(J.w(p.a,"audio_inicio_"+g+"_duracao_ms"))
m=i==null?0:i
if(n>0&&m>0&&n<m-5000)q=C.cy(0,0,n,0,0)
t=2
w=10
break
case 8:t=7
f=s.pop()
l=C.a0(f)
k=C.ak(f)
w=10
break
case 7:w=2
break
case 10:w=12
return C.b(r.a.at.us(r.aB3(),d.b,q),$async$xF)
case 12:r.Rb()
r.GN()
case 1:return C.j(u,v)
case 2:return C.i(s.at(-1),v)}})
return C.k($async$xF,v)},
p(){var w,v=this
v.qr(!0)
w=v.y
if(w!=null)w.p()
v.a.at.W(0,v.gavz())
v.a5()},
gyv(){var w,v=this.a.at.at,u=v==null?null:D.m.ah(v.a,1000)
if(u==null)u=0
if(!this.gvj()||u<=0)return 1
w=D.l.U(D.m.ah(this.a.at.as.a,1000)/u,0,1)
if(w<0.3333333333333333)v=1
else v=w<0.6666666666666666?2:3
return v},
gbRY(){var w,v=this,u=v.gqk()
if(u!=null&&!u.ga6E()){w=B.dXr(u.b,v.gyv())
if(w.length!==0)return w}return B.dOb(v.e,v.gyv())},
Rb(){var w,v,u,t,s,r,q=this,p=q.a
if(p.fy.length!==0){if(q.c==null)return
w=q.gHW()
if(w==null)return
p=C.a([],x.s)
for(v=1;v<=3;++v)p.push(w.aaO(v))
u=w.b+1
t=q.a.fy
if(u<t.length)p.push(t[u].aaO(1))
for(u=p.length,s=0;s<p.length;p.length===u||(0,C.I)(p),++s){r=p[s]
t=q.c
t.toString
C.a3I(new C.oH(r,1,null,D.ci),t,new B.cKf()).bU(new B.cKg())}return}if(!p.db||q.c==null)return
w=q.gqk()
p=C.a([],x.s)
if(w!=null&&!w.ga6E())for(u=w.b,v=1;v<=3;++v)p.push(B.dXr(u,v))
for(v=1;v<=3;++v)p.push(B.dOb(q.e,v))
u=q.e
if(u<42)p.push(B.dOb(u+1,1))
for(u=p.length,s=0;s<p.length;p.length===u||(0,C.I)(p),++s){r=p[s]
t=q.c
t.toString
C.a3I(new C.oH(r,1,null,D.ci),t,new B.cKh()).bU(new B.cKi())}},
bqx(){var w,v=null,u=this.a,t=u.ax,s=u.ay,r=s.length===0
if(r&&t!=null)return C.fC(new C.A_(t,0,v),v,0.58)
if(!r){u=this.c
u.toString
r=x.w
u=C.ac(u,D.T,r).w
w=this.c
w.toString
return C.hG(s,D.x,D.m.U(D.l.ab(u.a.a*C.ac(w,D.f2,r).w.b),720,1600),new B.cJW(),D.aV,!1,v,v,v,A.VH,v,D.ci,v)}return new C.co(new C.u(v,v,v,v,v,new C.aY(D.aN,D.b2,D.Q,C.a([u.z.j(0.55),D.xH],x.W),v,v),D.k),D.aH,v,v)},
bqw(){var w,v,u,t,s,r=this,q=null,p="Imagem do momento ",o=r.a
if(o.fy.length!==0){o=r.gHW()
o.toString
w=o.aaO(r.gyv())
v=r.c
v.toString
v=C.cA(v,q)
v=v==null?q:v.ax
u=r.bqx()
v=v===!0?D.a_:Z.iF
return C.cW(0,new C.aN(D.U,q,D.bZ,D.v,C.a([u,new C.bW(D.aR,q,q,new Y.j_(0.75,new C.ho(C.hG(w,D.x,900,new B.cJX(),D.aV,!0,1/0,new C.z(w,x.O),new B.cJY(),q,p+r.gyv()+" de 3 de "+o.c,D.ci,1/0),v,q,D.aG,D.aG,C.zk(),C.jD(),q),q),q)],x.p),q),A.fai,0,0,0)}if(o.db){w=r.gbRY()
o=r.c
o.toString
o=C.cA(o,q)
o=o==null?q:o.ax
o=o===!0?D.a_:Z.iF
v=r.gyv()
u=r.gqk()
u=u==null?q:u.c
if(u==null)u=A.Pe[r.e-1]
return C.cW(0,new C.bW(D.aR,q,q,new Y.j_(0.75,new C.ho(C.hG(w,D.x,900,new B.cJZ(),D.aV,!0,1/0,new C.z(w,x.O),new B.cK_(),q,p+v+" de 3 de "+u,D.ci,1/0),o,q,D.aG,D.aG,C.zk(),C.jD(),q),q),q),A.fa0,0,0,0)}t=o.ax
v=o.ay
if(v.length!==0){o=r.c
o.toString
u=x.w
o=C.ac(o,D.T,u).w
s=r.c
s.toString
return C.cW(0,C.hG(v,D.x,D.m.U(D.l.ab(o.a.a*C.ac(s,D.f2,u).w.b),720,1600),new B.cK0(),D.aV,!1,q,q,q,A.VH,q,D.ci,q),A.ayH,0,0,0)}if(t==null)return C.cW(0,new C.co(new C.u(q,q,q,q,q,new C.aY(D.aN,D.b2,D.Q,C.a([o.z.j(0.55),D.xH],x.W),q,q),D.k),D.aH,q,q),q,0,0,0)
return C.cW(0,C.fC(new C.A_(t,0,q),q,0.58),A.ayH,0,0,0)},
bBA(){var w,v,u=this,t=null,s=D.C.j(0.48),r=C.p(20),q=C.ah(D.f.j(0.14),1),p=L.AB(E.EH,A.f8b,new B.cKa(u),"Voltar e continuar ouvindo no miniplayer",D.dJ),o=u.a,n=o.d,m=x.p
n=C.a([p,D.ip,C.Z(C.x(C.a([C.d(n,t,t,t,t,t,C.ae(t,t,o.z.u(0,D.f7)?D.dm:u.a.z,t,t,t,t,t,t,t,t,9,t,t,D.Y,t,t,!0,t,1.3,t,t,t,t,t,t),t,t,t),C.d(u.a.e,t,2,t,t,t,A.dTZ,t,t,t)],m),D.n,t,D.d,D.e,0,D.i),1),L.AB(E.a34,A.fcL,new B.cKb(u),"Ocultar tudo e ver s\xf3 a imagem",D.dJ)],m)
p=u.a
if(p.ax!=null&&p.ch!=null)n.push(new C.bO(1,D.al,C.db(D.aD,C.no(A.bsH,A.faQ,A.egw,new B.cKc(u),C.hz(t,t,D.f.j(0.12),t,t,t,t,t,t,t,t,D.f,t,t,t,t,t,E.a0J,t,new C.bd(C.p(999),D.A),t,t,t,t,t,D.dJ)),D.h,D.aL),t))
p=C.a([C.M(n,D.j,t,D.d,D.e,0,t,t)],m)
if(u.a.cx>0){o=C.Z(Ag.fO(!0,t,u.gRH(),new B.cKd(u),u.agY().length,t,t,t,t,D.F,new B.cKe(),!1),1)
n=D.f.j(0.12)
w=C.p(999)
v=u.a.y[1]
D.c.v(p,C.a([D.eq,new C.aa(t,36,C.M(C.a([o,D.O,C.r(t,C.d(v,t,t,t,t,t,Ah.lM,t,t,t),D.h,t,t,new C.u(n,t,t,w,t,t,D.k),t,t,t,t,A.b5S,t,t,t)],m),D.j,t,D.d,D.e,0,t,t),A.faG)],m))}return C.r(t,C.x(p,D.j,t,D.d,D.E,0,D.i),D.h,t,t,new C.u(s,t,q,r,t,t,D.k),t,t,A.f7C,E.a_D,E.a0H,t,t,t)},
agY(){var w,v,u,t,s,r,q=this.a,p=q.cx,o=D.b.q(q.cy),n=D.b.O(o.toLowerCase(),"cap\xedtulo")||D.b.O(o.toLowerCase(),"capitulo")
q=x.d
w=C.a([],q)
v=this.a
if(v.dx)for(u=0;u<47;++u){t=A.vh[u]
w.push(new C.LX([D.m.U(t.a,1,42),null,!0,t.e,t,t.c]))}else{v=v.fy
s=v.length
if(s!==0)for(u=0;u<s;++u){t=v[u]
w.push(new C.LX([t.b+1,t,!0,t.e,null,t.c]))}else{q=C.a([],q)
if(!n&&o.length!==0)q.push(new C.LX([1,null,!0,null,null,o]))
for(r=1;r<=p;++r)if(r===1&&n)q.push(new C.LX([r,null,!0,null,null,o]))
else q.push(new C.LX([r,null,!1,null,null,"Cap\xedtulo "+r]))
D.c.v(w,q)}}return w},
N2(){var w=0,v=C.l(x.H),u,t=this,s,r,q
var $async$N2=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:q=t.a.cx
if(q<=0){w=1
break}s=t.agY()
r=t.c
r.toString
w=3
return C.b(C.dp(D.K,D.C.j(0.62),new B.cJQ(t,q,s),null,r,!0,!0,!0,null,null,null,!1,!1,x.H),$async$N2)
case 3:case 1:return C.j(u,v)}})
return C.k($async$N2,v)},
bxw(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.a
if(f.db||f.fy.length!==0){w=h.gqk()
v=h.gHW()
f=v==null
if(!f)u="TRECHO "+(v.b+1)+" DE "+h.a.fy.length
else if(w==null){t="CAP\xcdTULO "+h.e+" DE 42"
u=t}else{t=w.ga6E()?"CAP\xcdTULO "+w.a+" DE 42":"DOS DELITOS E DAS PENAS"
u=t}f=f?g:v.c
if(f==null){f=w==null?g:w.c
s=f}else s=f
if(s==null){f=h.e
s="Cap\xedtulo "+f+" \xb7 "+A.Pe[f-1]}f=C.d(u,g,g,g,g,g,A.e1Y,g,g,g)
t=C.d(s,A.faV,g,g,g,g,A.e6s,g,g,g)
r=x.p
q=C.a([],r)
p=1
for(;;){if(!(p<=3))break
o=p===h.gyv()?18:6
n=p===h.gyv()?h.a.z:D.f.j(0.35)
m=new C.ap(999,999)
q.push(C.r(g,g,D.h,g,g,new C.u(n,g,g,new C.ay(m,m,m,m),g,g,D.k),g,6,g,A5.a_l,g,g,g,o));++p}q.push(D.bx)
o=h.gyv()
q.push(new C.bO(1,D.al,C.db(D.a8,C.d("Imagem "+o+" de 3 deste trecho",g,1,g,g,g,C.ae(g,g,D.f.j(0.78),g,g,g,g,g,g,g,g,11,g,g,D.p,g,g,!0,g,g,g,g,g,g,g,g),g,g,g),D.h,D.aL),g))
return C.Z(new C.bW(D.hF,g,g,new C.C(As.MF,C.x(C.a([f,D.aF,t,X.fi,C.M(q,D.j,A.f6M,D.d,D.e,0,g,g)],r),D.n,g,D.d,D.E,0,D.i),g),g),1)}t=f.w
r=f.x
q=x.p
f=C.a([C.d((t.toUpperCase()+" \xb7 "+r).toUpperCase(),g,2,D.w,g,g,A.dWQ,g,g,g),D.ah,C.d(f.e,g,g,g,g,g,A.e1p,g,g,g)],q)
t=D.b.q(h.a.f)
if(t.length!==0)D.c.v(f,C.a([X.fi,C.d(t,g,g,g,g,g,C.ae(g,g,D.f.j(0.78),g,g,g,g,g,g,g,g,14,g,g,D.p,g,g,!0,g,g,g,g,g,g,g,g),g,g,g)],q))
f.push(D.a7)
t=C.a([],q)
for(r=h.a.y,l=0;l<2;++l){k=r[l]
o=D.C.j(0.42)
n=new C.ap(999,999)
j=new C.as(h.a.z.j(0.55),1,D.D,-1)
t.push(C.r(g,C.d(k,g,g,g,g,g,V.fA,g,g,g),D.h,g,g,new C.u(o,g,new C.bq(j,j,j,j),new C.ay(n,n,n,n),g,g,D.k),g,g,g,g,A.b2u,g,g,g))}f.push(C.cv(D.az,t,D.aM,g,8,8))
f.push(D.a7)
t=D.C.j(0.44)
r=C.p(20)
o=C.ah(D.f.j(0.14),1)
n=h.a
m=n.Q
i=n.z
m=C.al(m,i,g,g,g,19)
n=n.w
n=C.M(C.a([m,D.O,C.d(n,g,g,g,g,g,C.ae(g,g,i.u(0,D.f7)?D.c6:h.a.z,g,g,g,g,g,g,g,g,12,g,g,D.Y,g,g,!0,g,0.6,g,g,g,g,g,g),g,g,g)],q),D.j,g,D.d,D.e,0,g,g)
m=h.a
if(m.db){m=h.gqk()
m=m==null?g:m.c
if(m==null){m=h.e
m="Cap\xedtulo "+m+" \xb7 "+A.Pe[m-1]}}else m=m.x
m=C.a([n,D.M,C.d(m,g,g,g,g,g,C.ae(g,g,D.f.j(0.92),g,g,g,g,g,g,g,g,14.5,g,g,g,g,1.45,!0,g,g,g,g,g,g,g,g),g,g,g)],q)
n=h.a
i=n.r
n=n.x
if(i!==n)D.c.v(m,C.a([D.z,C.d(i,g,g,g,g,g,C.ae(g,g,D.f.j(0.74),g,g,g,g,g,g,g,g,13.5,g,g,g,g,1.45,!0,g,g,g,g,g,g,g,g),g,g,g)],q))
f.push(C.r(g,C.x(m,D.n,g,D.d,D.e,0,D.i),D.h,g,g,new C.u(t,g,o,r,g,g,D.k),g,g,g,g,D.bb,g,g,1/0))
return C.Z(C.dF(C.x(f,D.n,g,D.d,D.e,0,D.i),g,D.G,g,A.b39,D.eh,g,!0,D.B),1)},
bzm(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null
if(d.a.fy.length!==0&&J.bD(d.gah3())){w=D.C.j(0.44)
v=C.p(20)
u=C.ah(D.f.j(0.14),1)
t=C.al(E.OG,d.a.z,a0,a0,a0,16)
s=d.ay
s=s===!0?"Carregando a legenda deste trecho\u2026":"Legenda ainda n\xe3o dispon\xedvel neste trecho."
return C.r(a0,C.M(C.a([t,D.ip,C.Z(C.d(s,a0,a0,a0,a0,a0,C.ae(a0,a0,D.f.j(0.78),a0,a0,a0,a0,a0,a0,a0,a0,13,a0,a0,D.p,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0),1)],x.p),D.j,a0,D.d,D.e,0,a0,a0),D.h,a0,a0,new C.u(w,a0,u,v,a0,a0,D.k),a0,a0,A.fdo,U.y7,E.MC,a0,a0,a0)}r=d.gaEm()
w=J.P(r)
if(w.gby(r)){v=w.dK(r,new B.cK3(),x.N)
q=C.G(v,v.$ti.i("at.E"))}else q=d.a.dy
p=a2==null?a0:D.m.ah(a2.a,1000)
if(p==null)p=0
o=0
if(w.gby(r)){n=D.m.ah(a1.a,1000)/1000
for(m=0;m<w.gD(r);++m)if(n>=w.h(r,m).a)o=m}else if(p>0&&q.length!==0){l=D.l.U(D.m.ah(a1.a,1000)/p,0,0.999999)
w=C.a2(q).i("ab<1,o>")
k=C.G(new C.ab(q,new B.cK4(),w),w.i("at.E"))
j=D.c.ca(k,0,new B.cK5())
i=q.length-1
w=k.length
m=o
h=0
for(;;){if(!(m<w)){o=i
break}h+=k[m]
if(l<h/j){o=m
break}++m}}w=d.c
w.toString
w=C.ac(w,D.aw,x.w).w
v=D.C.j(0.44)
u=C.p(20)
t=C.ah(D.f.j(0.14),1)
s=x.p
g=C.M(C.a([C.al(E.OG,d.a.z,a0,a0,a0,16),D.ip,new C.bO(1,D.al,C.d("Legenda \xb7 trecho "+(o+1)+" de "+q.length,a0,1,D.w,a0,a0,C.ae(a0,a0,D.f.j(0.72),a0,a0,a0,a0,a0,a0,a0,a0,11.5,a0,a0,D.p,a0,a0,!0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0),a0)],s),D.j,a0,D.d,D.e,0,a0,a0)
w=w.ax?D.a_:D.i7
f=q[o]
e=d.gHW()
e=e==null?a0:e.b
if(e==null){e=d.gqk()
e=e==null?a0:e.b}return C.r(a0,C.x(C.a([g,D.ah,new C.ho(C.d(f,new C.z(C.n(e==null?"obra":e)+"-"+o,x.O),5,D.w,a0,a0,A.dYL,a0,a0,a0),w,a0,D.aG,D.aG,C.zk(),C.jD(),a0)],s),D.n,a0,D.d,D.E,0,D.i),D.h,a0,a0,new C.u(v,a0,t,u,a0,a0,D.k),a0,a0,A.f7H,U.y7,E.MC,a0,a0,a0)},
A(a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=this,a4=null
if(a3.gvj()){w=a3.a.at.at
if(w==null){w=a3.gHm()?a3.r:a4
v=w}else v=w}else v=a3.r
u=a3.gvj()?a3.a.at.as:a3.f
w=v==null
t=w?a4:D.m.ah(v.a,1000)
if(t==null)t=0
s=t<=0
r=s?0:D.l.U(D.m.ah(u.a,1000)/t,0,1)
q=a3.d
p=D.l.U(q==null?r:q,0,1)
o=s?u:C.cy(0,0,D.l.ab(p*t),0,0)
if(w)n=a4
else{q=v.a-o.a
n=q<0?D.a_:new C.b2(q)}m=D.l.ab(p*100)
l=a3.gvj()&&a3.a.at.r
k=a3.gvj()&&a3.a.at.w
q=C.ac(a5,D.T,x.w).w
j=x.p
i=C.a([A4.LR,a3.bqw()],j)
h=a3.as
if(h!==!0)i.push(A.drl)
h=a3.as
if(h===!0)D.c.v(i,C.a([C.cW(0,C.cL(D.cj,a4,D.G,!1,A.f9n,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,new B.cKo(a3),a4,a4,a4,a4,a4,a4,a4,a4,a4,a4,!1,D.aJ),a4,0,0,0),C.cg(!0,new C.bW(D.aN,a4,a4,new C.C(D.bd,C.M(C.a([L.AB(E.EH,A.faN,new B.cKp(a5),"Voltar",a4),D.O,L.AB(E.a3L,A.f7v,new B.cKq(a3),"Mostrar legenda e controles",a4)],j),D.j,a4,D.d,D.E,0,a4,a4),a4),a4),D.W,!0)],j))
else{h=C.a([a3.bBA(),a3.bxw()],j)
if(!J.cf(a3.gaEm()))g=a3.a.fy.length!==0
else g=!0
if(g)h.push(a3.bzm(u,v))
g=D.C.j(0.52)
f=C.p(20)
e=C.ah(D.f.j(0.14),1)
d=C.a([],j)
if(a3.gvj()&&a3.a.at.ax!=null){a0=a3.a.at.ax
a0.toString
D.c.v(d,C.a([C.d(a0,a4,a4,a4,a4,a4,M.avx,D.I,a4,a4),C.dk(D.cP,a4,a4,a4,new B.cKr(a3),a4,a4)],j))}a0=C.al(E.OC,a3.a.z,a4,a4,a4,17)
a1=C.U7(o)
a3.a.toString
a1=C.Z(C.d("Voc\xea escutou "+a1+" \xb7 "+m+"% deste \xe1udio",A.fb3,1,D.w,a4,a4,D.pK,a4,a4,a4),1)
a2=n==null?"faltam --:--":"faltam "+C.U7(n)
d.push(C.M(C.a([a0,D.ip,a1,C.d(a2,a4,a4,a4,a4,a4,C.ae(a4,a4,D.f.j(0.72),a4,a4,a4,a4,a4,a4,a4,a4,11.5,a4,a4,D.p,a4,a4,!0,a4,a4,a4,a4,a4,a4,a4,a4),a4,a4,a4)],j),D.j,a4,D.d,D.e,0,a4,a4))
a2=C.aDk(a5)
a1=a3.a.z
a0=a1.j(0.22)
a0=a2.bZ7(a1,D.f.j(0.16),a0,A.dGG,D.f,A.dGI,6)
a1=s?a4:new B.cKs(a3)
d.push(C.bHq(C.Qu(a4,a4,a4,A.f3O,a4,1,0,s?a4:new B.cKt(a3,t),a1,p),a0))
a0=C.d(C.U7(o),a4,a4,a4,a4,a4,V.fA,a4,a4,a4)
w=w?"--:--":C.U7(v)
d.push(C.M(C.a([a0,D.bE,C.d(w,a4,a4,a4,a4,a4,C.ae(a4,a4,D.f.j(0.7),a4,a4,a4,a4,a4,a4,a4,a4,12,a4,a4,a4,a4,a4,!0,a4,a4,a4,a4,a4,a4,a4,a4),a4,a4,a4)],j),D.j,a4,D.d,D.e,0,a4,a4))
d.push(D.aF)
w=C.b5(a4,a4,a4,a4,A.buR,a4,A.f6C,new B.cKu(a3),a4,a4,a4,"Voltar 15 segundos",a4)
a0=a3.a
s=a0.z
if(k)a1=A.deo
else a1=C.al(l?Ao.OF:N.mi,D.f,a4,a4,a4,32)
s=C.aX(!1,D.H,!0,a4,C.az(!1,a4,!0,new C.aa(58,58,a1,a4),D.b1,!0,a4,a4,a4,a4,A.f72,a4,a4,a4,a4,a4,a4,new B.cKv(a3),a4,a4,a4,a4,a4,a4,a4),D.h,s,0,a4,a4,D.b1,a4,a4,D.S)
a1=C.b5(a4,a4,a4,a4,A.bwN,a4,A.fdF,new B.cKw(a3),a4,a4,a4,"Avan\xe7ar 15 segundos",a4)
a0=D.l.n(a0.at.Q)
d.push(C.M(C.a([w,D.ad,s,Ai.rX,a1,D.bx,C.dk(C.d(C.a6(a0,".0","")+"x",a4,a4,a4,a4,a4,Ad.c_,a4,a4,a4),A.f90,a4,a4,new B.cKx(a3),a4,a4)],j),D.j,a4,D.am,D.e,0,a4,a4))
h.push(C.r(a4,C.x(d,D.j,a4,D.d,D.e,0,D.i),D.h,a4,a4,new C.u(g,a4,e,f,a4,a4,D.k),a4,a4,A.f3P,E.a_G,E.a_M,a4,a4,a4))
i.push(C.cg(!0,C.x(h,D.j,a4,D.d,D.e,0,D.i),D.W,!0))}w=a3.a
s=w.at
w=w.c
return A2.brM(C.bx(a4,D.L,C.aR(new C.b4(new C.aC(0,q.a.a>=720?560:1/0,0,1/0),new C.aN(D.U,a4,D.bZ,D.v,i,a4),a4),a4,a4,a4),a4,a4,w),s)}}
var z=a.updateTypes(["o(e,e)","A(ai)","Tp(D)","a9<+(c,L<z6>,c)>()","nT(D,fG<+(c,L<z6>,c)>)","A(z6)","~()","A(f5)","c(e)"])
B.dJR.prototype={
$1(d){return D.b.q(d)},
$S:7}
B.dJS.prototype={
$1(d){return d.length!==0},
$S:1}
B.dJT.prototype={
$2(d,e){return D.l.ac(d.a,e.a)},
$S:z+0}
B.b5g.prototype={
$0(){$.dPA.H(0,this.a)},
$S:12}
B.dNO.prototype={
$1(d){return J.eH(d,"favorito")},
$S:15}
B.dNP.prototype={
$1(d){return!J.eH(d,"favorito")},
$S:15}
B.cNN.prototype={
$1(d){this.a.rJ()},
$S:5}
B.cNk.prototype={
$0(){var w,v=this,u=v.b
u.f=v.c
w=v.a
u.r=w.a
u.w=w.b
u.Q=v.d},
$S:0}
B.cNh.prototype={
$0(){var w=this.a,v=this.b
if(!w.r.H(0,v))w.r.E(0,v)},
$S:0}
B.cNA.prototype={
$1(d){return d!==this.a},
$S:1}
B.cNr.prototype={
$1(d){var w=d.b,v=this.a
return D.b.k(C.a3O(w.b),v)||D.b.k(w.a,v)||D.b.k(C.a3O(w.r),v)},
$S:1304}
B.cNi.prototype={
$1(d){return D.b.k(C.a3O(d),this.a)},
$S:1}
B.cNj.prototype={
$1(d){return d.w},
$S:z+1}
B.cNy.prototype={
$1(d){var w=this.a,v=w.z
if(v!=null)v.T(0)
w.z=C.cx(Af.e4,new B.cNt(w,d))},
$S:3}
B.cNt.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new B.cNs(w,this.b))},
$S:0}
B.cNs.prototype={
$0(){return this.a.e=this.b},
$S:0}
B.cNz.prototype={
$0(){var w=this.a.c
w.toString
return C.ad(w,!1).dc()},
$S:0}
B.cNv.prototype={
$0(){return this.a.YY("alta")},
$S:0}
B.cNw.prototype={
$0(){return this.a.YY("favoritos")},
$S:0}
B.cNx.prototype={
$0(){return this.a.YY("recentes")},
$S:0}
B.cNu.prototype={
$0(){return this.a.YY("desempenho")},
$S:0}
B.cNq.prototype={
$0(){return this.a.Bn(this.b.a)},
$S:2}
B.cNp.prototype={
$0(){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o,n
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:o=t.a
n=t.b
w=3
return C.b(o.CG(n.a),$async$$0)
case 3:s=o.c
if(s==null){w=1
break}r=C.dWt(o.a.c,n)
q=o.a
p=q.d
w=4
return C.b(C.aqt(s,q.e,n,r,p),$async$$0)
case 4:w=5
return C.b(o.rJ(),$async$$0)
case 5:case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:2}
B.cNg.prototype={
$1(d){var w=this.c,v=this.a
return new B.Tp(w,v.b,v.a,new B.cNf(this.b,w),null)},
$S:z+2}
B.cNf.prototype={
$0(){var w=0,v=C.l(x._),u,t=this,s
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return C.b(s.rJ(),$async$$0)
case 3:u=s.bdw(t.b)
w=1
break
case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:z+3}
B.cNl.prototype={
$1(d){return d>0},
$S:135}
B.cNm.prototype={
$1(d){return d>=0.99},
$S:135}
B.cNn.prototype={
$2(d,e){return d+e},
$S:48}
B.cNo.prototype={
$2(d,e){return d+e},
$S:85}
B.cNG.prototype={
$1(d){return d>0},
$S:135}
B.cNH.prototype={
$1(d){return d>=0.99},
$S:135}
B.cNJ.prototype={
$2(d,e){return D.M},
$S:11}
B.cNI.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null
if(e===0)return new I.p0("Cap\xedtulos, toque para ouvir",""+this.b.length+" cap\xedtulos encontrados",D.dx,D.f7,l)
w=this.b[e-1]
v=this.a
u=v.ais(w.gr4())
t=w.gaq()
s=w.gr4().gaq()
r=J.bD(w.gfo())?"":" \xb7 "+C.n(w.gfo())
q=u>0?u:l
p=v.r.k(0,w.gr4().gFP())
o=w.gr4().gFP()
n=w.glX()
m=x.O
return I.oz(56,new C.z("audiobooks-busca-capitulo-favorito-"+w.gr4().gFP()+"-"+w.glX(),m),new C.z("audiobooks-busca-capitulo-"+o+"-"+n,m),u>=0.99,D.f7,!0,p,l,new B.cNE(v,w),new B.cNF(v,w),q,l,s+r,t,l)},
$S:273}
B.cNE.prototype={
$0(){return this.a.Bn(this.b.gr4().gFP())},
$S:0}
B.cNF.prototype={
$0(){return this.a.a3X(this.b)},
$S:0}
B.cNL.prototype={
$2(d,e){return D.z},
$S:11}
B.cNK.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
h.a=null
w=j.b[e]
v=w.a
u=h.a=w.b
t=j.a
s=C.dWt(t.a.c,u)
r=u.a
q=t.r.k(0,r)
p=j.c
o=""+v
n=x.O
m=C.ac(d,D.T,x.w).w
r=C.dVF(r)
l=t.ais(u)
k=s==null||t.a.e==null?i:new B.cNB(t,s)
l=C.cW(0,C.ebU(p,r,u.x,new C.z("audiobooks-todos-item-"+o,n),v,m.a.a-j.d*2,s,""+u.d+" cap\xedtulos \xb7 "+u.c,new B.cNC(h,t,d,s),k,l,u.b),i,0,0,0)
r=q?"Remover dos favoritos":"Favoritar audiobook"
m=q?A.bor:Ae.a2B
return new C.aa(i,p,new C.aN(D.U,i,D.Z,D.v,C.a([l,C.be(4,C.b5(i,D.jE,i,i,C.al(m,q?D.f:D.b6,i,i,i,i),i,new C.z("audiobooks-favorito-"+o,n),new B.cND(h,t),i,i,i,r,i),i,i,i,4,i,i)],x.p),i),i)},
$S:11}
B.cNC.prototype={
$0(){var w=0,v=C.l(x.H),u,t=this,s,r,q,p,o
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:p=t.b
o=t.a
w=3
return C.b(p.CG(o.a.a),$async$$0)
case 3:s=t.c
if(s.e==null){w=1
break}o=o.a
r=p.a
q=r.d
w=4
return C.b(C.aqt(s,r.e,o,t.d,q),$async$$0)
case 4:w=5
return C.b(p.rJ(),$async$$0)
case 5:case 1:return C.j(u,v)}})
return C.k($async$$0,v)},
$S:2}
B.cNB.prototype={
$0(){return this.a.a.e.$1(this.b)},
$S:0}
B.cND.prototype={
$0(){return this.b.Bn(this.a.a.a)},
$S:0}
B.cNM.prototype={
$0(){var w=this.a
return Ak.zv(w.d,w.y)},
$S:0}
B.cJ9.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=C.a6(v,d,e)},
$S:31}
B.cJh.prototype={
$0(){return C.dy(this.a)},
$S:0}
B.cJi.prototype={
$2(a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1=a3.b
if(a1==null){w=this.b
return C.bo(!0,a0,A.c8e,a0,a0,new C.O(w,16,w,110),a0,a0,D.B,!1)}v=a1.a
u=a1.b
t=a1.c
w=this.a
s=w.awc(w.f)
if(s.length===0)r=u
else{q=J.bG(u,new B.cJd(w,s))
r=C.G(q,q.$ti.i("J.E"))}q=this.b
p=C.d(v,a0,a0,a0,a0,a0,Ab.IJ,a0,a0,a0)
o=w.a
n=o.d
m=x.O
l=x.p
n=C.a([p,D.J,I.tT(new C.z("audiobooks-atalho-busca-"+o.c,m),a0,w.e,D.f7,"Buscar em "+n,a0,new B.cJe(w),a0),D.J],l)
if(J.bD(u))n.push(new C.C(A_.oR,C.d(t,a0,a0,a0,a0,a0,S.wC,D.I,a0,a0),a0))
else{p=J.P(r)
if(p.gad(r))n.push(new C.C(A_.oR,C.d("Nenhum audiobook de "+w.a.d+" com esse nome.",a0,a0,a0,a0,a0,S.wC,D.I,a0,a0),a0))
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
D.c.v(n,C.a([new I.oy(j.a,i.b,D.f7,!0,h.e>=0.99,g,new B.cJf(w,r,k),f,new B.cJg(w,r,k),a0,a0,a0,new C.z("audiobooks-atalho-item-"+e+"-"+d,m),new C.z("audiobooks-atalho-favorito-"+e+"-"+d,m),56,a0),D.M],l))}}return C.bo(!0,a0,n,a0,a0,new C.O(q,12,q,110),a0,a0,D.B,!1)},
$S:z+4}
B.cJd.prototype={
$1(d){return D.b.k(this.a.awc(d.a+" "+d.b),this.b)},
$S:z+5}
B.cJe.prototype={
$1(d){var w=this.a
return w.l(new B.cJc(w,d))},
$S:3}
B.cJc.prototype={
$0(){return this.a.f=this.b},
$S:0}
B.cJg.prototype={
$0(){var w=0,v=C.l(x.H),u=this,t,s,r,q,p
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:t=u.a
s=u.b
r=u.c
q=J.P(s)
p=t.r.h(0,q.h(s,r).a)
if(p==null)p=q.h(s,r).f
t.l(new B.cJa(t,s,r,p))
w=2
return C.b(q.h(s,r).r.$0(),$async$$0)
case 2:return C.j(null,v)}})
return C.k($async$$0,v)},
$S:2}
B.cJa.prototype={
$0(){var w=this,v=!w.d
w.a.r.m(0,J.w(w.b,w.c).a,v)
return v},
$S:0}
B.cJf.prototype={
$0(){var w=0,v=C.l(x.H),u=this,t
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:w=2
return C.b(J.w(u.b,u.c).d.$0(),$async$$0)
case 2:t=u.a
if(t.c!=null){t.r.a6(0)
t.l(new B.cJb(t))}return C.j(null,v)}})
return C.k($async$$0,v)},
$S:2}
B.cJb.prototype={
$0(){var w=this.a
return w.d=w.a.h6()},
$S:0}
B.bLF.prototype={
$1(d){var w=this.a
return C.aqt(d,w.f,this.b,w.e,w.d)},
$S:1306}
B.cJS.prototype={
$0(){},
$S:0}
B.cJT.prototype={
$0(){var w=this.a
w.at=this.b
w.ay=!1},
$S:0}
B.cKy.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.Rb()
w.bi3(!1)
w.GN()
w.HO()},
$S:5}
B.cK2.prototype={
$0(){},
$S:0}
B.cJR.prototype={
$0(){},
$S:0}
B.cK1.prototype={
$1(d){return d.b===this.a.b},
$S:z+7}
B.cJV.prototype={
$1(d){var w,v,u,t,s=this,r=s.a
if(r.c==null)return
w=r.gaxV().h(0,r.gPX())
v=w==null?null:$.aJ.aR$.x.h(0,w)
if(v==null){if(!s.b&&r.gRH().f.length!==0){w=r.gPX()
u=D.c.gd3(r.gRH().f).Q
u.toString
t=D.m.U(w*170,0,u)
if(s.c)r.gRH().eI(t,D.aA,D.i7).b3(new B.cJU(r,!0),x.H)
else{r.gRH().f2(t)
r.ZL(!1,!0)}}return}C.qW(v,0.5,D.iR,D.aA,s.c?D.i7:D.a_)},
$S:5}
B.cJU.prototype={
$1(d){var w=this.a
if(w.c!=null)w.ZL(this.b,!0)},
$S:25}
B.cKj.prototype={
$0(){return this.a.e=D.m.U(this.b.a,1,42)},
$S:0}
B.cKf.prototype={
$2(d,e){},
$S:74}
B.cKg.prototype={
$1(d){},
$S:16}
B.cKh.prototype={
$2(d,e){},
$S:74}
B.cKi.prototype={
$1(d){},
$S:16}
B.cJW.prototype={
$3(d,e,f){return M.CL},
$S:62}
B.cJY.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:114}
B.cJX.prototype={
$3(d,e,f){return D.b5},
$S:58}
B.cK_.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:114}
B.cJZ.prototype={
$3(d,e,f){return M.CL},
$S:62}
B.cK0.prototype={
$3(d,e,f){return M.CL},
$S:62}
B.cKa.prototype={
$0(){var w=this.a.c
w.toString
return C.ad(w,!1).dc()},
$S:0}
B.cKb.prototype={
$0(){var w=this.a
return w.l(new B.cK9(w))},
$S:0}
B.cK9.prototype={
$0(){return this.a.as=!0},
$S:0}
B.cKc.prototype={
$0(){var w,v=this.a,u=v.a.ax
u.toString
w=v.c
w.toString
C.ad(w,!1).dc()
v.a.ch.$1(u)},
$S:0}
B.cKe.prototype={
$2(d,e){return D.O},
$S:11}
B.cKd.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=this.a,n=o.agY()[e],m=e===o.gPX(),l=o.gaxV().bm(0,e,new B.cK6())
if(m)w=o.a.z
else w=D.f.j(n.a[2]?0.12:0.06)
v=C.p(999)
u=C.p(999)
t=n.a
s=t[2]
if(!s)r=W.a2F
else r=m&&o.a.at.r?O.r7:N.mi
r=C.al(r,D.f.j(s?1:0.55),p,p,p,14)
q=t[5]
return C.aX(!1,D.H,!0,v,C.az(!1,u,!0,new C.C(A3.My,C.M(C.a([r,Aj.iT,new C.b4(E.Wm,C.d(q,p,1,D.w,p,p,C.ae(p,p,D.f.j(t[2]?1:0.55),p,p,p,p,p,p,p,p,11.5,p,p,D.p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p)],x.p),D.j,p,D.d,D.E,0,p,p),p),p,!0,p,p,p,p,new C.z("audio-imersivo-chip-capitulo-"+e,x.O),p,p,p,p,p,new B.cK7(o),new B.cK8(o,n,e),p,p,p,p,p,p,p),D.h,w,0,l,p,p,p,p,D.S)},
$S:70}
B.cK6.prototype={
$0(){return new C.c8(null,x.B)},
$S:272}
B.cK7.prototype={
$0(){this.a.N2()
return null},
$S:0}
B.cK8.prototype={
$0(){var w,v=this,u=v.b.a
if(!u[2])v.a.N2()
else{w=u[4]
if(w!=null)v.a.z1(w,v.c)
else{u=u[1]
if(u!=null)v.a.xF(u)
else{u=v.a
w=u.gHm()
u=u.a
if(!w)u.at.kl(C.a([u.as],x.I))
else u.at.k8()}}}},
$S:0}
B.cJQ.prototype={
$1(d){var w,v,u=null,t=C.aR(C.r(u,u,D.h,u,u,new C.u(D.f.j(0.38),u,u,C.p(999),u,u,D.k),u,5,u,Ap.jN,u,u,u,46),u,u,u),s=this.a,r=s.a,q=r.fy
r=r.e
w=""+this.b
r=q.length!==0?w+" trechos \xb7 "+r:w+" cap\xedtulos \xb7 "+r
q=x.p
r=C.M(C.a([C.Z(C.x(C.a([A.edN,C.d(r,u,1,D.w,u,u,C.ae(u,u,D.f.j(0.66),u,u,u,u,u,u,u,u,12.5,u,u,u,u,u,!0,u,u,u,u,u,u,u,u),u,u,u)],q),D.n,u,D.d,D.e,0,D.i),1),C.b5(u,u,u,u,A.bsD,u,A.fa7,new B.cJO(d),u,u,u,"Fechar cap\xedtulos",u)],q),D.j,u,D.d,D.e,0,u,u)
w=s.a
if(w.dx)w="Os 42 cap\xedtulos est\xe3o catalogados e tocam aqui, com apresenta\xe7\xe3o, frentes e ap\xeandice na mesma lista, na ordem da obra."
else w=w.fy.length!==0?"Todos os trechos est\xe3o catalogados e tocam aqui, na ordem da obra, sem sum\xe1rio narrado.":"\xc1udio dispon\xedvel agora: "+w.cy+". Os demais cap\xedtulos est\xe3o na ordem da obra e entram conforme os \xe1udios forem catalogados."
v=this.c
return C.rL(D.x,C.dE(D.jD,C.aX(!1,D.H,!0,u,C.cg(!0,C.x(C.a([t,new C.C(A.b4p,r,u),new C.C(A.b4K,C.d(w,u,u,u,u,u,C.ae(u,u,D.f.j(0.72),u,u,u,u,u,u,u,u,12.5,u,u,u,u,1.4,!0,u,u,u,u,u,u,u,u),u,u,u),u),C.Z(C.j2(!0,u,u,new B.cJP(s,v,d),v.length,u,A.f8h,u,A.b2G,D.eh,u,D.B),1)],q),D.n,u,D.d,D.e,0,D.i),D.W,!1),D.h,D.L,0,u,u,u,u,u,D.S),D.a1,u),0.86,u)},
$S:193}
B.cJO.prototype={
$0(){return C.ad(this.a,!1).dc()},
$S:0}
B.cJP.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o=this,n=null,m=o.b[e],l=m.a,k=l[4],j=l[1],i=k==null,h=!i
if(h){w=o.a.a.at.gf0()
w=w==null?n:w.a
v=k.b
w=w===(v==="apresentacao-do-livro"?"audiobook:dos-delitos-e-das-penas":"audiobook:dos-delitos-e-das-penas:"+v)}else w=!1
if(!w)if(j!=null){w=o.a.a.at.gf0()
w=w==null?n:w.a
w=w===B.dWi(j)
u=w}else u=!1
else u=!0
w=""+e
v=x.O
t=l[2]
s=t||o.a.a.db
r=o.a
q=r.a
if(q.db||j!=null){t=C.p(12)
if(j!=null)h=j.aaO(1)
else h=h&&!k.ga6E()?B.dXr(k.b,1):B.dOb(l[0],1)
h=C.dE(t,C.hG(h,D.x,162,new B.cJL(r),D.aV,!0,n,n,new B.cJM(r),n,"Imagem do cap\xedtulo "+l[0]+", "+l[5],D.ci,n),D.a1,n)
t=r.a.z
h=new C.aa(54,72,new C.aN(D.U,n,D.bZ,D.v,C.a([h,C.be(4,T.Nt(t,C.al(u?O.r7:N.mi,D.f,n,n,n,14),n,n,n,11),n,n,n,4,n,n)],x.p),n),new C.z("audio-imersivo-capitulo-imagem-"+w,v))}else{h=t?q.z:D.f.j(0.08)
t=l[2]
q=t?N.mi:W.a2K
h=T.Nt(h,C.al(q,t?D.f:D.la,n,n,n,19),n,n,n,n)}t=l[5]
q=l[2]?D.f:D.b6
t=C.d(t,n,n,n,n,n,C.ae(n,n,q,n,n,n,n,n,n,n,n,n,n,n,D.p,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
q=j==null
p=!q
if(p&&!j.w)p="\xc1udio em regera\xe7\xe3o neste mesmo caminho \xb7 toque para tentar"
else if(!i||p)p=u?"Tocando agora \xb7 "+C.n(l[3]):"\xc1udio dispon\xedvel \xb7 "+C.n(l[3])
else if(l[2])p=r.gHm()?"Tocando agora":"\xc1udio dispon\xedvel agora"
else p="\xc1udio ainda n\xe3o catalogado"
p=C.d(p,n,n,n,n,n,C.ae(n,n,D.f.j(0.58),n,n,n,n,n,n,n,n,12,n,n,n,n,n,!0,n,n,n,n,n,n,n,n),n,n,n)
if(!u)l=i&&q&&l[2]
else l=!0
l=l?C.al(O.r7,r.a.z,n,n,n,n):n
return C.hZ(!1,n,n,n,s,n,n,n,!0,n,new C.z("audio-imersivo-capitulo-"+w,v),h,n,n,n,n,new B.cJN(r,o.c,k,e,j,m),!1,n,n,n,n,n,p,n,t,l,n)},
$S:244}
B.cJM.prototype={
$3(d,e,f){return e},
$C:"$3",
$R:3,
$S:114}
B.cJL.prototype={
$3(d,e,f){return new C.fX(this.a.a.z.j(0.35),!0,A.bs_,null)},
$S:62}
B.cJN.prototype={
$0(){var w,v=this
C.ad(v.b,!1).dc()
w=v.c
if(w!=null){v.a.z1(w,v.d)
return}w=v.e
if(w!=null){v.a.xF(w)
return}w=v.f.a
if(w[2]&&!v.a.gHm()){w=v.a.a
w.at.kl(C.a([w.as],x.I))}else if(w[2]&&!v.a.a.at.r)v.a.a.at.k8()},
$S:0}
B.cK3.prototype={
$1(d){return d.c},
$S:z+8}
B.cK4.prototype={
$1(d){return Math.max(1,d.length)},
$S:88}
B.cK5.prototype={
$2(d,e){return d+e},
$S:48}
B.cKo.prototype={
$0(){var w=this.a
return w.l(new B.cKn(w))},
$S:0}
B.cKn.prototype={
$0(){return this.a.as=!1},
$S:0}
B.cKp.prototype={
$0(){return C.ad(this.a,!1).dc()},
$S:0}
B.cKq.prototype={
$0(){var w=this.a
return w.l(new B.cKm(w))},
$S:0}
B.cKm.prototype={
$0(){return this.a.as=!1},
$S:0}
B.cKr.prototype={
$0(){this.a.a.at.Bx()
return null},
$S:0}
B.cKs.prototype={
$1(d){var w=this.a
return w.l(new B.cKl(w,d))},
$S:59}
B.cKl.prototype={
$0(){return this.a.d=this.b},
$S:0}
B.cKt.prototype={
$1(d){return this.aXf(d)},
aXf(d){var w=0,v=C.l(x.H),u=this,t
var $async$$1=C.h(function(e,f){if(e===1)return C.i(f,v)
for(;;)switch(w){case 0:t=u.a
t.l(new B.cKk(t))
w=2
return C.b(t.a.at.jk(C.cy(0,0,D.l.ab(d*u.b),0,0)),$async$$1)
case 2:w=3
return C.b(t.qr(!0),$async$$1)
case 3:return C.j(null,v)}})
return C.k($async$$1,v)},
$S:270}
B.cKk.prototype={
$0(){return this.a.d=null},
$S:0}
B.cKu.prototype={
$0(){var w=this.a.a.at
w.jk(new C.b2(w.as.a+C.cy(0,0,0,0,-15).a))
return null},
$S:0}
B.cKv.prototype={
$0(){var w=0,v=C.l(x.H),u=this,t
var $async$$0=C.h(function(d,e){if(d===1)return C.i(e,v)
for(;;)switch(w){case 0:t=u.a
w=t.gvj()?2:4
break
case 2:w=5
return C.b(t.a.at.k8(),$async$$0)
case 5:w=6
return C.b(t.qr(!0),$async$$0)
case 6:w=3
break
case 4:w=7
return C.b(t.HO(),$async$$0)
case 7:case 3:return C.j(null,v)}})
return C.k($async$$0,v)},
$S:2}
B.cKw.prototype={
$0(){var w=this.a.a.at
w.jk(new C.b2(w.as.a+C.cy(0,0,0,0,15).a))
return null},
$S:0}
B.cKx.prototype={
$0(){this.a.a.at.aNM()
return null},
$S:0};(function installTearOffs(){var w=a._instance_0u
w(B.am1.prototype,"gavz","bc0",6)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(C.Q,[B.ai,B.f5,B.e,B.Wk,B.z6])
w(C.bY,[B.dJR,B.dJS,B.dNO,B.dNP,B.cNN,B.cNA,B.cNr,B.cNi,B.cNj,B.cNy,B.cNg,B.cNl,B.cNm,B.cNG,B.cNH,B.cJd,B.cJe,B.bLF,B.cKy,B.cK1,B.cJV,B.cJU,B.cKg,B.cKi,B.cJW,B.cJY,B.cJX,B.cK_,B.cJZ,B.cK0,B.cJQ,B.cJM,B.cJL,B.cK3,B.cK4,B.cKs,B.cKt])
w(C.cK,[B.dJT,B.cNn,B.cNo,B.cNJ,B.cNI,B.cNL,B.cNK,B.cJ9,B.cJi,B.cKf,B.cKh,B.cKe,B.cKd,B.cJP,B.cK5])
w(C.ck,[B.b5g,B.cNk,B.cNh,B.cNt,B.cNs,B.cNz,B.cNv,B.cNw,B.cNx,B.cNu,B.cNq,B.cNp,B.cNf,B.cNE,B.cNF,B.cNC,B.cNB,B.cND,B.cNM,B.cJh,B.cJc,B.cJg,B.cJa,B.cJf,B.cJb,B.cJS,B.cJT,B.cK2,B.cJR,B.cKj,B.cKa,B.cKb,B.cK9,B.cKc,B.cK6,B.cK7,B.cK8,B.cJO,B.cJN,B.cKo,B.cKn,B.cKp,B.cKq,B.cKm,B.cKr,B.cKl,B.cKk,B.cKu,B.cKv,B.cKw,B.cKx])
w(C.X,[B.K4,B.Tp,B.am0])
w(C.a7,[B.aU4,B.aU0,B.am1])
v(B.QN,C.a_)})()
C.bF(b.typeUniverse,JSON.parse('{"Tp":{"X":[],"m":[]},"am0":{"X":[],"m":[]},"K4":{"X":[],"m":[]},"aU4":{"a7":["K4"]},"aU0":{"a7":["Tp"]},"QN":{"a_":[],"m":[]},"am1":{"a7":["am0"]}}'))
var y={p:"50-discursos-que-marcaram-o-mundo-moderno",h:"eles-os-juizes-vistos-por-nos-os-advogados",k:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev",i:"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/audiobooks/dos-delitos-e-das-penas/"}
var x=(function rtii(){var w=C.K
return{G:w("a3<c,L<e>>"),J:w("Wk"),U:w("iJ<a7<X>>"),W:w("q<F>"),I:w("q<j0>"),b:w("q<ai>"),t:w("q<V<c,@>>"),g:w("q<+(o,hF)>"),Q:w("q<+ouvintes,plays,segundos,slug(o,o,U,c)>"),P:w("q<+duracao,fila,indice,obra,titulo(c,L<j0>,o,hF,c)>"),d:w("q<+capitulo,catalogo,disponivel,duracao,item,titulo(o,ai?,A,c?,f5?,c)>"),s:w("q<c>"),v:w("q<e>"),p:w("q<m>"),l:w("q<z6>"),B:w("c8<a7<X>>"),A:w("L<e>"),j:w("L<@>"),f:w("V<@,@>"),e:w("ab<c,c>"),w:w("d5"),K:w("Q"),_:w("+(c,L<z6>,c)"),L:w("+duracao,fila,indice,obra,titulo(c,L<j0>,o,hF,c)"),N:w("c"),O:w("z<c>"),Y:w("R<+(o,hF)>"),y:w("A"),i:w("U"),z:w("@"),S:w("o"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
A.VH=new C.f4(0.58,C.K("f4<U>"))
A.b2u=new C.O(11,6,11,6)
A.b2G=new C.O(12,8,12,20)
A.b39=new C.O(16,10,16,8)
A.b4p=new C.O(20,14,8,0)
A.b4K=new C.O(20,8,20,4)
A.b5S=new C.O(9,8,9,8)
A.Q0=w([],x.Q)
A.b6d=new B.Wk(D.r,D.t,D.rz,D.jS,D.rz,A.Q0,!0)
A.NF=new B.Wk(D.r,D.t,D.rz,D.jS,D.rz,A.Q0,!1)
A.bor=new C.af(63288,"MaterialIcons",!1)
A.bs_=new C.a4(D.Ei,20,D.b6,null,null,null)
A.bsD=new C.a4(An.Et,null,D.f,null,null,null)
A.bsH=new C.a4(D.aK,15,null,null,null,null)
A.buR=new C.a4(E.a2I,26,D.f,null,null,null)
A.bwN=new C.a4(E.a2C,26,D.f,null,null,null)
A.Pe=w(["Introdu\xe7\xe3o","Origens das penas. Direito de punir","Consequ\xeancias","Interpreta\xe7\xe3o das leis","Obscuridade das leis","Da captura","Ind\xedcios e formas de julgamento","Dos testemunhos","Acusa\xe7\xf5es secretas","Interrogat\xf3rios sugestivos, depoimentos","Dos juramentos","Da tortura","Processos e prescri\xe7\xe3o","Tentativas, c\xfamplices, impunidade","A suavidade das penas","Da pena de morte","Banimentos e confiscos","Inf\xe2mia","Rapidez da pena","Certeza e infalibilidade das penas. Indultos","Asilos","Das cabe\xe7as postas a pr\xeamio","Proporcionalidade entre delitos e penas","Medida das penas","Divis\xf5es dos delitos","Delitos de lesa-majestade","Delitos contra a seguran\xe7a de particulares. Viol\xeancia","Inj\xfaria","Dos duelos","Furtos","Contrabando","Os endividados","Da tranquilidade p\xfablica","Sobre o \xf3cio pol\xedtico","Suic\xeddio e os foragidos","Delitos de dif\xedcil comprova\xe7\xe3o","Sobre um g\xeanero particular de delito","Fontes de enganos e injusti\xe7as na legisla\xe7\xe3o","Do esp\xedrito de fam\xedlia","Do fisco","Como se previnem os delitos","Conclus\xe3o"],x.s)
A.bMt=new B.f5(0,"apresentacao-do-livro","Apresenta\xe7\xe3o da Obra","00:25","apresentacao.mp3")
A.bMN=new B.f5(0,"frente-apresentacao","Frente: Apresenta\xe7\xe3o","01:38","frente-apresentacao.mp3")
A.bMM=new B.f5(0,"frente-biografia","Frente: Biografia do Autor","03:42","frente-biografia.mp3")
A.bMc=new B.f5(0,"frente-prefacio","Frente: Pref\xe1cio do Autor","08:31","frente-prefacio.mp3")
A.bMD=new B.f5(1,"capitulo-01","Cap\xedtulo 01: Introdu\xe7\xe3o","06:41","capitulo-01-introducao.mp3")
A.bMx=new B.f5(2,"capitulo-02","Cap\xedtulo 02: Origem das penas e direito de punir","04:40","audiobook-capitulo-cap02-origem-das-penas-e-direito-de-punir.mp3")
A.bMT=new B.f5(3,"capitulo-03","Cap\xedtulo 03: Consequ\xeancias desses princ\xedpios","02:03","audiobook-capitulo-cap03-consequencias-desses-principios.mp3")
A.bMO=new B.f5(4,"capitulo-04","Cap\xedtulo 04: Da interpreta\xe7\xe3o das leis","06:03","audiobook-capitulo-cap04-da-interpretacao-das-leis.mp3")
A.bMF=new B.f5(5,"capitulo-05","Cap\xedtulo 05: Da obscuridade das leis","03:51","audiobook-capitulo-cap05-da-obscuridade-das-leis.mp3")
A.bMf=new B.f5(6,"capitulo-06","Cap\xedtulo 06: Da pris\xe3o","03:54","audiobook-capitulo-cap06-da-prisao.mp3")
A.bMJ=new B.f5(7,"capitulo-07","Cap\xedtulo 07: Dos ind\xedcios do delito e da forma dos julgamentos","05:22","audiobook-capitulo-cap07-dos-indicios-do-delito-e-da-forma-dos-julgamentos.mp3")
A.bMS=new B.f5(8,"capitulo-08","Cap\xedtulo 08: Das testemunhas","05:36","audiobook-capitulo-cap08-das-testemunhas.mp3")
A.bMg=new B.f5(9,"capitulo-09","Cap\xedtulo 09: Das acusa\xe7\xf5es secretas","04:24","audiobook-capitulo-cap09-das-acusacoes-secretas.mp3")
A.bMm=new B.f5(10,"capitulo-10","Cap\xedtulo 10: Dos interrogat\xf3rios sugestivos","02:43","audiobook-capitulo-cap10-dos-interrogatorios-sugestivos.mp3")
A.bMP=new B.f5(11,"capitulo-11","Cap\xedtulo 11: Dos juramentos","02:04","audiobook-capitulo-cap11-dos-juramentos.mp3")
A.bMk=new B.f5(12,"capitulo-12","Cap\xedtulo 12: Da quest\xe3o ou tortura","14:55","audiobook-capitulo-cap12-da-questao-ou-tortura.mp3")
A.bMv=new B.f5(13,"capitulo-13","Cap\xedtulo 13: Da dura\xe7\xe3o do processo e da prescri\xe7\xe3o","08:19","audiobook-capitulo-13-duracao-do-processo-e-da-prescricao.mp3")
A.bMK=new B.f5(14,"capitulo-14","Cap\xedtulo 14: Dos crimes come\xe7ados, dos c\xfamplices, da impunidade","04:48","audiobook-capitulo-14-crimes-comecados-cumplices-impunidade.mp3")
A.bMu=new B.f5(15,"capitulo-15","Cap\xedtulo 15: Da modera\xe7\xe3o das penas","06:04","audiobook-capitulo-15-moderacao-das-penas.mp3")
A.bMR=new B.f5(16,"capitulo-16","Cap\xedtulo 16: Da pena de morte","17:42","audiobook-capitulo-16-pena-de-morte.mp3")
A.bMn=new B.f5(17,"capitulo-17","Cap\xedtulo 17: Do banimento e das confisca\xe7\xf5es","03:36","audiobook-capitulo-17-banimento-e-confiscacoes.mp3")
A.bMQ=new B.f5(18,"capitulo-18","Cap\xedtulo 18: Da inf\xe2mia","02:38","audiobook-capitulo-18-infamia.mp3")
A.bMe=new B.f5(19,"capitulo-19","Cap\xedtulo 19: Da publicidade e da presteza das penas","05:08","audiobook-capitulo-19-publicidade-e-presteza-das-penas.mp3")
A.bMi=new B.f5(20,"capitulo-20","Cap\xedtulo 20: Que o castigo deve ser inevit\xe1vel, das gra\xe7as","04:35","audiobook-capitulo-20-castigo-inevitavel-gracas.mp3")
A.bME=new B.f5(21,"capitulo-21","Cap\xedtulo 21: Dos asilos","03:16","audiobook-capitulo-21-asilos.mp3")
A.bM9=new B.f5(22,"capitulo-22","Cap\xedtulo 22: Do uso de p\xf4r a cabe\xe7a a pr\xeamio","02:33","audiobook-capitulo-22-cabeca-a-premio.mp3")
A.bMG=new B.f5(23,"capitulo-23","Cap\xedtulo 23: Que as penas devem ser proporcionadas aos delitos","04:21","audiobook-capitulo-23-proporcionadas.mp3")
A.bML=new B.f5(24,"capitulo-24","Cap\xedtulo 24: Da medida dos delitos","04:16","audiobook-capitulo-24-medida.mp3")
A.bMz=new B.f5(25,"capitulo-25","Cap\xedtulo 25: Divis\xe3o dos delitos","03:11","audiobook-capitulo-25-divisao.mp3")
A.bMs=new B.f5(26,"capitulo-26","Cap\xedtulo 26: Dos crimes de lesa-majestade","00:53","audiobook-capitulo-26-lesa-majestade.mp3")
A.bMH=new B.f5(27,"capitulo-27","Cap\xedtulo 27: Dos atentados contra a seguran\xe7a dos particulares","07:14","audiobook-capitulo-27-atentados.mp3")
A.bMq=new B.f5(28,"capitulo-28","Cap\xedtulo 28: Das inj\xfarias","05:05","audiobook-capitulo-28-injurias.mp3")
A.bMb=new B.f5(29,"capitulo-29","Cap\xedtulo 29: Dos duelos","02:02","audiobook-capitulo-29-duelos.mp3")
A.bMa=new B.f5(30,"capitulo-30","Cap\xedtulo 30: Do roubo","01:59","audiobook-capitulo-30-roubo.mp3")
A.bMI=new B.f5(31,"capitulo-31","Cap\xedtulo 31: Do contrabando","02:40","audiobook-capitulo-31-contrabando.mp3")
A.bMj=new B.f5(32,"capitulo-32","Cap\xedtulo 32: Das fal\xeancias","05:56","audiobook-capitulo-32-falencias.mp3")
A.bMh=new B.f5(33,"capitulo-33","Cap\xedtulo 33: Dos delitos que perturbam a tranquilidade p\xfablica","02:33","audiobook-capitulo-33-dos-delitos-que-perturbam-a-tranquilidade-publica.mp3")
A.bMA=new B.f5(34,"capitulo-34","Cap\xedtulo 34: Da ociosidade","01:45","audiobook-capitulo-34-da-ociosidade.mp3")
A.bMo=new B.f5(35,"capitulo-35","Cap\xedtulo 35: Do suic\xeddio","07:00","audiobook-capitulo-35-do-suicidio.mp3")
A.bMp=new B.f5(36,"capitulo-36","Cap\xedtulo 36: De certos delitos dif\xedceis de constatar","05:37","audiobook-capitulo-36-de-certos-delitos-dificeis-de-constatar.mp3")
A.bMr=new B.f5(37,"capitulo-37","Cap\xedtulo 37: De uma esp\xe9cie particular de delito","02:50","audiobook-capitulo-37-de-uma-especie-particular-de-delito.mp3")
A.bMy=new B.f5(38,"capitulo-38","Cap\xedtulo 38: De algumas fontes gerais de erros e de injusti\xe7as na legisla\xe7\xe3o","04:49","audiobook-capitulo-38-de-algumas-fontes-gerais-de-erros-e-de-injusticas-na-legislacao.mp3")
A.bMd=new B.f5(39,"capitulo-39","Cap\xedtulo 39: Do esp\xedrito de fam\xedlia","07:06","audiobook-capitulo-39-do-espirito-de-familia.mp3")
A.bMB=new B.f5(40,"capitulo-40","Cap\xedtulo 40: Do esp\xedrito do fisco","04:29","audiobook-capitulo-40-do-espirito-do-fisco.mp3")
A.bMl=new B.f5(41,"capitulo-41","Cap\xedtulo 41: Dos meios de prevenir crimes","14:38","audiobook-capitulo-41-dos-meios-de-prevenir-crimes.mp3")
A.bMC=new B.f5(42,"capitulo-42","Cap\xedtulo 42: Conclus\xe3o","00:26","audiobook-capitulo-42-conclusao.mp3")
A.bMw=new B.f5(43,"apendice","Ap\xeandice","53:17","apendice.mp3")
A.vh=w([A.bMt,A.bMN,A.bMM,A.bMc,A.bMD,A.bMx,A.bMT,A.bMO,A.bMF,A.bMf,A.bMJ,A.bMS,A.bMg,A.bMm,A.bMP,A.bMk,A.bMv,A.bMK,A.bMu,A.bMR,A.bMn,A.bMQ,A.bMe,A.bMi,A.bME,A.bM9,A.bMG,A.bML,A.bMz,A.bMs,A.bMH,A.bMq,A.bMb,A.bMa,A.bMI,A.bMj,A.bMh,A.bMA,A.bMo,A.bMp,A.bMr,A.bMy,A.bMd,A.bMB,A.bMl,A.bMC,A.bMw],C.K("q<f5>"))
A.c8e=w([A7.uB],x.p)
A.abP=w([],x.b)
A.rk=w([],x.v)
A.csV=w([],x.P)
A.cM3=w(["apresentacao-do-livro","frente-apresentacao","frente-biografia","frente-prefacio","apendice"],x.s)
A.d7Y={"apresentacao-do-livro":0,"frente-apresentacao":1,"frente-biografia":2,"frente-prefacio":3,"capitulo-01":4,"capitulo-02":5,"capitulo-03":6,"capitulo-04":7,"capitulo-05":8,"capitulo-06":9,"capitulo-07":10,"capitulo-08":11,"capitulo-09":12,"capitulo-10":13,"capitulo-11":14,"capitulo-12":15,"capitulo-13":16,"capitulo-14":17,"capitulo-15":18,"capitulo-16":19,"capitulo-17":20,"capitulo-18":21,"capitulo-19":22,"capitulo-20":23,"capitulo-21":24,"capitulo-22":25,"capitulo-23":26,"capitulo-24":27,"capitulo-25":28,"capitulo-26":29,"capitulo-27":30,"capitulo-28":31,"capitulo-29":32,"capitulo-30":33,"capitulo-31":34,"capitulo-32":35,"capitulo-33":36,"capitulo-34":37,"capitulo-35":38,"capitulo-36":39,"capitulo-37":40,"capitulo-38":41,"capitulo-39":42,"capitulo-40":43,"capitulo-41":44,"capitulo-42":45,apendice:46}
A.eIx=new B.e(0,"Bem-vindo ao \xe1udio-book de dos delitos e das penas de C\xe9sar e Becaria, obra publicada em 1764, que questionou a tortura, as penas desumanas")
A.eJd=new B.e(11.54,"e a pena de morte, e defender o que a pena deve ser p\xfablica, pronta, necess\xe1ria, a menor poss\xedvel e proporcionada ao delito.")
A.eYO=new B.e(20.66,"Neste edi\xe7\xe3o, a apresenta\xe7\xe3o de Nelson Jargassia.")
A.eXb=new B.e(24.22,"Vamos come\xe7ar!")
A.crX=w([A.eIx,A.eJd,A.eYO,A.eXb],x.v)
A.eHB=new B.e(0,"Dos delitos e das penas, \xe9 uma obra que se encerre no movimento filos\xf3fico e humanit\xe1rio da segunda metade do s\xe9culo XVIII, ao qual pertencem aos")
A.eZc=new B.e(9.34,"trabalhos dos encyclopedistas, como Volter, Rousseau, Montesquieu e tantos outros.")
A.eIp=new B.e(15.38,"Na \xe9poca, havia gra\xe7ado a tese de que as penas constitu\xedam uma esp\xe9cie de vingan\xe7a coletiva.")
A.eHL=new B.e(21.82,"Essa concep\xe7\xe3o havia induzido a aplica\xe7\xe3o de puni\xe7\xf5es de consequ\xeancias muito superiores e mais terr\xedveis que os males produzidos pelos delitos.")
A.eQ_=new B.e(31.44,"Prodigalizar-se a pr\xe1tica de torturas, penas de morte, pris\xf5es desumanas, banimentos, acusa\xe7\xf5es secretas.")
A.eB8=new B.e(40.2,"Foi contra essa situa\xe7\xe3o que se insurgiu becaria.")
A.eut=new B.e(43.52,"Sua obra foi elogiada por intelectuais, religiosos e nobres, inclusive catarina da R\xfassia.")
A.eU2=new B.e(50.3,"As cr\xedticas foram por um poucas, geralmente resultantes de interesses ego\xedsticos de magistrados e cl\xe9rigos, a humanidade encontrava novos caminhos para garantir a igualdade e a")
A.f1Y=new B.e(60.76,"justi\xe7a.")
A.eOp=new B.e(61.96,"A estamos divulgando o texto por acreditarmos que deve ser lido de novo, especialmente no Brasil.")
A.eQJ=new B.e(68.1,"A pr\xe1tica de torturas entre n\xf3s tem sido cada vez mais frequente.")
A.ey0=new B.e(73.06,"A pena de morte que vai sendo abolida em pa\xedses mais avan\xe7ados, aqui tem sido proposta por in\xfameros pol\xedticos raivosos.")
A.f1P=new B.e(80.97,"crian\xe7as ficam encarceradas sob condi\xe7\xf5es cru\xe9is, \xe0s vezes barbaras, ju\xedzes corruptos vivem no conforto de suas mans\xf5es, assassinos frios por serem fluentes,")
A.eR3=new B.e(92.71,"desfrutam de todas as mordomias, que o Esp\xedrito de Becaria nos ilumine.")
A.caB=w([A.eHB,A.eZc,A.eIp,A.eHL,A.eQ_,A.eB8,A.eut,A.eU2,A.f1Y,A.eOp,A.eQJ,A.ey0,A.f1P,A.eR3],x.v)
A.eC0=new B.e(0,"C\xe9sar e Bonessana, Marqueij Becaria, na seu emil\xe3o no ano de 1738, dedicada em par\xeds pelos Jesuitas, entregou-se com entusiasmo ao estudo da literatura e")
A.eCI=new B.e(13.46,"das matem\xe1ticas.")
A.eAX=new B.e(14.96,"Muita influ\xeancia exerceu na forma\xe7\xe3o do seu esp\xedrito, a leitura das letras pers\xe2neas de mostres que eu e de l'esprit de Elveteos.")
A.ewV=new B.e(24.44,"Deixe ent\xe3o...")
A.eFi=new B.e(25.47,"Todas as surpreocupa\xe7\xf5es se voltaram para o estudo da filosofia.")
A.ePb=new B.e(30.03,"Foi ele um dos fundadores da sociedade liter\xe1ria que se formou em Mil\xe3o e que, inspirando-se no exemplo da Dialveteos, divulgou os novos princ\xedpios da")
A.eGS=new B.e(39.93,"filosofia francesa.")
A.f_a=new B.e(41.36,"Al\xe9m disso, a fim de divulgar na It\xe1lia as ideias novas, Becaria fez parte da reda\xe7\xe3o do Jornal, o caf\xe9, que apareceu de 1764 a 1765.")
A.etG=new B.e(55.48,"O foi mais ou menos por essa \xe9poca que, em surgindo-se contra as injusti\xe7as dos processos criminais em Voga, Becaria principiou agitar com seus amigos")
A.eV2=new B.e(65.38,"entre os quais se destacavam os irm\xe3os.")
A.eUg=new B.e(68.23,"Pietro e Alessandro V\xe9ri, os complexos problemas relacionados com a mat\xe9ria, assim teve origem o seu livro Dei Delite e Delepene.")
A.ePq=new B.e(78.41,"Receoso de persegui\xe7\xf5es, o autor mandou imprimir sua obra secretamente em Livorno e ainda assim, velando muitos pensamentos com express\xf5es vagas e indecisas.")
A.f_T=new B.e(90.29,"O tratado dos delitos e das penas \xe9 a filosofia francesa aplicada a legisla\xe7\xe3o penal.")
A.eFn=new B.e(97.24,"contra a tradi\xe7\xe3o jur\xeddica, invoca raz\xe3o e o sentimento.")
A.eQC=new B.e(101.64,"Faz-se porta-vas dos protestos da consci\xeancia p\xfablica contra os julgamentos secretos, o juramento imposto aos acusados, a tortura, a confisca\xe7\xe3o, as penas infamantes,")
A.eVI=new B.e(114.26,"a desigualdade anti-castigo, a atrocidade dos suplicios, estabelece limites entre a justi\xe7a divina e a justi\xe7a humana, entre os pecados e os delitos.")
A.eCo=new B.e(125.13,"Condena o direito de vingan\xe7a e toma por base do direito de punir a utilidade social, declara a pena de morte e nutio e reclama a")
A.eQt=new B.e(134.89,"proporcionalidade das penas aos delitos, assim como a separa\xe7\xe3o do poder judici\xe1rio e do poder legislativo.")
A.exF=new B.e(142.35,"Nenhum livro for a...")
A.eB3=new B.e(144.14,"t\xe3o oportuno e o seu sucesso foi verdadeiramente extraordin\xe1rio, sobretudo entre os fil\xf3sofos franceses.")
A.ett=new B.e(152.28,"O abad Morel\xea traduziu, de deroa notou, Volter comentou.")
A.eIR=new B.e(163.13,"Todos os grandes homens da Fran\xe7a manifestaram desde logo a sua admira\xe7\xe3o e seu entusiasmo.")
A.esj=new B.e(169.51,"Em 1766, indo a Paris, Becaria foi alvo das mais vivas demonstra\xe7\xf5es de simpatia.")
A.esB=new B.e(177.03,"No entanto, tendo regressado a Mil\xe3o, cidade que ele n\xe3o mais abandonou, teve de sofrer uma campanha infamante por parte dos seus advers\xe1rios, que ainda se")
A.f10=new B.e(186.93,"apegavam aos preconceitos e a rotina para acus\xe1-lo de heresia.")
A.eBP=new B.e(191.29,"A den\xfancia n\xe3o teve consequ\xeancias, mas Becaria ressentiu-se de tal forma que o receio de novas persegui\xe7\xf5es levou a renunciar as disserta\xe7\xf5es filos\xf3ficas.")
A.eFC=new B.e(202.25,"Em 1768, o governo austr\xedaco sabe dour de que ele recusar as ofertas de Catarina II, que procurar atra\xed-lo para S\xe3o Petersburgo, criou em seu")
A.eVC=new B.e(213.97,"favor uma catedradieconomia pol\xedtica.")
A.eFT=new B.e(217.11,"Becaria morreu em Mil\xe3o, em 1791.")
A.eIV=new B.e(220.59,"4.")
A.chN=w([A.eC0,A.eCI,A.eAX,A.ewV,A.eFi,A.ePb,A.eGS,A.f_a,A.etG,A.eV2,A.eUg,A.ePq,A.f_T,A.eFn,A.eQC,A.eVI,A.eCo,A.eQt,A.exF,A.eB3,A.ett,A.eIR,A.esj,A.esB,A.f10,A.eBP,A.eFC,A.eVC,A.eFT,A.eIV],x.v)
A.erf=new B.e(0,"Alguns pregamentos da legisla\xe7\xe3o de um antigo povo conquistador, compilados por ordem de um pr\xedncipe que reinou a 12 s\xe9culos em Constantinopla, combinados em seguida com")
A.eQv=new B.e(10.8,"os costumes dos Lombardos e amortalhados num volumoso calhama\xe7o de coment\xe1rios, e obscuros constituem o velho acervo de opini\xf5es que uma grande parte da Europa honrou")
A.eNO=new B.e(22.86,"com o nome de leis, e mesmo hoje o preconceito da rotina.")
A.evx=new B.e(27.05,"t\xe3o funesto quanto generalizado, faz que uma opini\xe3o de carposou uma velha pr\xe1tica indicada por claro.")
A.eQc=new B.e(34.68,"Um, supl\xedcio imaginado com barba para complac\xeancia por Francisco.")
A.eRW=new B.e(39.1,"Tr\xeas, o que sejam as regras que friamente seguem esses homens, que deveriam tremer quando deciden da vida e fortuna dos seus considerados.")
A.eu8=new B.e(48.24,"\xc9 esse c\xf3digo informe que n\xe3o passa de produ\xe7\xe3o mostruosa dos s\xe9culos mais barbaros que eu quero examinar nesta obra.")
A.eHM=new B.e(56.24,"Limitar-me, e por\xe9m, ao sistema criminal.")
A.eXa=new B.e(59.32,"cujos abusos ou usarei a sinalar aos que est\xe3o encarregados de proteger a felicidade p\xfablica, sempre a ocupa\xe7\xe3o de dar ao meu estilo o encanto que")
A.eYQ=new B.e(68.74,"sedusa a impaci\xeancia dos leitores vulgares.")
A.ePN=new B.e(71.82,"Se pode investigar livremente a verdade, se me levei acima das opini\xf5es comuns, devo tal independ\xeancia, a indulg\xeancia e as luzes do governo sobre o qual")
A.erU=new B.e(81.96,"tem a felicidade de viver.")
A.eOZ=new B.e(83.98,"Os grandes reis e pr\xedncipes que querem a felicidade dos homens que governam s\xe3o amigos da verdade.")
A.eHu=new B.e(90.42,"Quando esta lisa revelada por um fil\xf3sofo, que, do fundo do seu retiro, mostra uma coragem isenta de fanatismo e se contenta em combater com as")
A.eO_=new B.e(100.34,"armas da raz\xe3o, as empresas da viol\xeancia e da intriga.")
A.eUa=new B.e(104.11,"De resto, examinando-se os abusos de que vamos falar, verificar-se h\xe1 que os mesmos constituem a s\xe1tira e a vergonha dos s\xe9culos passados, mas")
A.eRe=new B.e(114.57,"n\xe3o do nosso s\xe9culo e dos seus legisladores.")
A.ezm=new B.e(117.83,"Se algu\xe9m quiser dar minha honra de criticar meu livro, trate antes de aprender bem o fim que me propuz.")
A.eRg=new B.e(125.27,"Longe de pensar em diminuir a autoridade leg\xedtima, versiar que todos os meus esfor\xe7os s\xf3 visam a emgrandecela, e esta se emgrandecer\xe1, de fato, quando a")
A.f1W=new B.e(136.47,"opini\xe3o p\xfablica for mais poderosa do que a for\xe7a, quando a indulg\xeancia e a humanidade fizerem que Doe aos pr\xedncipes do seu poder.")
A.eD8=new B.e(145.79,"Cr\xedticos ouve, cujas inten\xe7\xf5es n\xe3o podiam ser honestas, que atacaram esta obra, alterando-a...")
A.eAY=new B.e(172.68,"N\xe3o se pode estabelecer compara\xe7\xe3o entre a primeira e as duas \xfaltimas, do ponto de vista dos seus fins principais.")
A.eQB=new B.e(180.12,"Completam-se por\xe9m, ao tenderem igualmente para tornar os homens felizes na Terra.")
A.eOH=new B.e(185.74,"Discutir as rela\xe7\xf5es das conven\xe7\xf5es sociais n\xe3o significa atacar as rela\xe7\xf5es que podem encontrar-se entre a revela\xe7\xe3o e a lei natural.")
A.eTa=new B.e(194.68,"Uma vez que esses princ\xedpios divinos, embora imut\xe1veis, foram de mil modos desnaturados nos esp\xedritos corruptos, ou pela maldade humana, ou pelas falsas religi\xf5es,")
A.eDZ=new B.e(206.64,"ou pelas ideias arbitrares da virtude do v\xedcio, deve parecer necess\xe1rio examinar ponto de lado quaisquer considera\xe7\xf5es estranhas, os resultados das simples conven\xe7\xf5es humanas.")
A.evu=new B.e(219.04,"Queras as conven\xe7\xf5es tenham sido feitas realmente, quer se suponham vantajosas para Todas as opini\xf5es, todos os sistemas de moral, devem reunir-se necessariamente nesse ponto")
A.esf=new B.e(230.41,"e nunca se louvariam bastante os lov\xe1veis esfor\xe7os tendentes a reconduzir os mais obcinados e os mais incr\xe9dulos aos princ\xedpios que levam os homens a viver")
A.eFd=new B.e(240.11,"em sociedade.")
A.ewX=new B.e(241.6,"podem pois distinguir-se tr\xeas esp\xe9cies de virtudes e divisios.")
A.ezr=new B.e(245.52,"Cuja fonte est\xe1 igualmente na religi\xe3o, na lei natural e nas conven\xe7\xf5es pol\xedticas.")
A.eEF=new B.e(251.14,"Jamais devem essas tr\xeas esp\xe9cies estar em contradi\xe7\xe3o entre si.")
A.eQx=new B.e(255.54,"N\xe3o alcan\xe7am com tudo, os mesmos resultados e n\xe3o obrigam aos mesmos deveres.")
A.eIm=new B.e(261.12,"A lei natural exige menos que a revela\xe7\xe3o e as conven\xe7\xf5es sociais menos que a lei natural.")
A.eLk=new B.e(267.32,"Assim, \xe9 muito importante de distinguir bem os efeitos dessas conven\xe7\xf5es.")
A.eJ0=new B.e(270.89,"Estu\xea, dos pactos expressos, aut\xe1citos que os homens se impuseram, porque nisso deve residir o exerc\xedcio leg\xedtimo da for\xe7a, nessas rela\xe7\xf5es de homem a homem, que")
A.eYn=new B.e(282.13,"n\xe3o exigem a miss...")
A.eWA=new B.e(283.55,"especial do ser supremo.")
A.eT1=new B.e(285.57,"Pode dizer-se, portanto, com raz\xe3o que as ideias da virtude pol\xedtica s\xe3o vari\xe1veis.")
A.eHJ=new B.e(291.11,"As da virtude natural seriam sempre claras e precisas, se as fraquezas e as paix\xf5es humanas n\xe3o empanassem a sua pureza.")
A.eQI=new B.e(298.92,"As ideias da virtude religiosa s\xe3o imut\xe1veis e constantes porque foram imediatamente reveladas pelo pr\xf3prio Deus, que as conserva inalter\xe1veis.")
A.eZW=new B.e(308.75,"Pode, pois, aquele que fala das conven\xe7\xf5es sociais e dos seus resultados, ser\xe1 causado de mostrar princ\xedpios contr\xe1rios, al\xe9m natural ou a revela\xe7\xe3o, por nada de")
A.eOo=new B.e(318.93,"dizer a respeito.")
A.eu_=new B.e(320.25,"Se diz que o estado de guerra precedeu a reuni\xe3o dos homens em sociedade, \xe9 o caso de compar\xe1-lo a Hobbes, que n\xe3o sup\xf5e para")
A.eLX=new B.e(328.65,"o homem isolado, nenhum dever, nenhuma obriga\xe7\xe3o natural.")
A.eOt=new B.e(332.75,"N\xe3o se pode, ao contr\xe1rio, considerar o que ele diz como um fato, que foi t\xe3o somente a consequ\xeancia da corrup\xe7\xe3o humana e da aus\xeancia das")
A.er7=new B.e(341.45,"leis.")
A.eMi=new B.e(342.29,"Enfim, n\xe3o \xe9 um erro censurar um escritor que examina os efeitos das conven\xe7\xf5es sociais por n\xe3o admitir antes de tudo a exist\xeancia mesma dessas conven\xe7\xf5es.")
A.eBC=new B.e(353.07,"A justi\xe7a divina e a justi\xe7a natural s\xe3o por sua ess\xeancia constantes e invari\xe1veis, porque as rela\xe7\xf5es existentes entre dois objetos da mesma natureza n\xe3o podem")
A.eT4=new B.e(363.91,"mudar nunca.")
A.eHw=new B.e(365.05,"Mas, a justi\xe7a humana, ou se sequer a justi\xe7a pol\xedtica, n\xe3o sendo mais do que uma rela\xe7\xe3o estabelecida entre uma a\xe7\xe3o e o estado vari\xe1vel da")
A.eSi=new B.e(375.35,"sociedade, tamb\xe9m pode variar, a medida que essa a\xe7\xe3o se torne vantajosa ou necess\xe1ria ao estado social.")
A.euF=new B.e(383.07,"S\xf3 se pode determinar bem a natureza dessa justi\xe7a, examinando com a aten\xe7\xe3o as rela\xe7\xf5es complicadas das inconstantes combina\xe7\xf5es que governam os homens.")
A.erY=new B.e(394.09,"Todos esses princ\xedpios, essencialmente distintos, chegam a confundir-se, j\xe1 n\xe3o \xe9 poss\xedvel raciocinar com clareza sobre os assuntos pol\xedticos.")
A.eZi=new B.e(404.23,"Cabe aos te\xf3logos estabelecer os limites do justo e do injusto, segundo a maldade ou a bondade interior da a\xe7\xe3o.")
A.f1d=new B.e(412.4,"Ao publicista cabe determinar tais limites em pol\xedtica, isto \xe9 sobre as rela\xe7\xf5es do bem e do mal que a a\xe7\xe3o possa fazer a sociedade.")
A.eD_=new B.e(422.06,"Esse \xfaltimo objeto n\xe3o pode acarretar nenhum preju\xedzo ao outro, porque todos sabem quanto a virtude pol\xedtica est\xe1 baixo das virtudes inalter\xe1veis, que \xe9 manon da")
A.f1A=new B.e(433.48,"divindade.")
A.eUE=new B.e(434.48,"Repito pois, que se quiserem dar ao meu livro a honra de uma cr\xedtica, n\xe3o come\xe7em por me atribuir princ\xedpios contr\xe1rios \xe0 virtude ou \xe0 religi\xe3o,")
A.eQu=new B.e(443.98,"pois est\xe1is princ\xedpios n\xe3o s\xe3o os meus.")
A.eZg=new B.e(446.6,"Em lugar de me assinar como um \xedmpio, ou um sedicioso, cont\xeandense em mostrar que sou mal l\xf3gico ou ignorante pol\xedtico.")
A.eRC=new B.e(455.44,"N\xe3o tremam a cada proposi\xe7\xe3o em que defendo os interesses da humanidade, verifiquem a inutilidade de minhas m\xe1ximas e os perigos que podem ter minhas opini\xf5es.")
A.eKc=new B.e(465.84,"Fa\xe7am-me ver as vantagens das pr\xe1ticas recebidas.")
A.et2=new B.e(469.32,"Dei um testemunho p\xfablico dos meus princ\xedpios religiosos e da minha submiss\xe3o ao soberano, ao responder as notas e observa\xe7\xf5es que se publicaram contra a minha")
A.et7=new B.e(478.58,"obra.")
A.eYU=new B.e(479.56,"Devo guardar sil\xeancio em rela\xe7\xe3o aos escritores que doura avante, somem opuserem as mesmas obje\xe7\xf5es, mas aquele que poserem sua cr\xedtica, dec\xeancia e o respeito que")
A.eZX=new B.e(490.36,"os homens honestos se devem entre si e quem e ver bastante os luzes para n\xe3o me obrigar a demonstrar-lhe os princ\xedpios mais simples de")
A.eE5=new B.e(498.8,"qualquer natureza que sejam encontrar\xe1 em mim um homem insapressado a defender suas opini\xf5es particulares do que um tranquilo amigo da verdade, pronta a confessar os")
A.f1z=new B.e(509.96,"seus erros.")
A.cPg=w([A.erf,A.eQv,A.eNO,A.evx,A.eQc,A.eRW,A.eu8,A.eHM,A.eXa,A.eYQ,A.ePN,A.erU,A.eOZ,A.eHu,A.eO_,A.eUa,A.eRe,A.ezm,A.eRg,A.f1W,A.eD8,A.eAY,A.eQB,A.eOH,A.eTa,A.eDZ,A.evu,A.esf,A.eFd,A.ewX,A.ezr,A.eEF,A.eQx,A.eIm,A.eLk,A.eJ0,A.eYn,A.eWA,A.eT1,A.eHJ,A.eQI,A.eZW,A.eOo,A.eu_,A.eLX,A.eOt,A.er7,A.eMi,A.eBC,A.eT4,A.eHw,A.eSi,A.euF,A.erY,A.eZi,A.f1d,A.eD_,A.f1A,A.eUE,A.eQu,A.eZg,A.eRC,A.eKc,A.et2,A.et7,A.eYU,A.eZX,A.eE5,A.f1z],x.v)
A.eTu=new B.e(0,"As vantagens da sociedade devem ser igualmente repartidas entre todos os seus membros.")
A.eVt=new B.e(5.36,"No entanto, entre os homens reunidos, nota-se a tend\xeancia cont\xednua de acumular no menor n\xfamero os privil\xe9gios, o poder e a felicidade, para s\xf3 deixar")
A.evR=new B.e(15.5,"a maioria miser e fraqueza.")
A.eNC=new B.e(17.92,"S\xf3 com boas leis podem pedir citais abusos.")
A.eF7=new B.e(21.4,"Mais ordinario, os homens abandonam a leis provis\xf3rias e a prud\xeancia do momento o cuidado de regular os neg\xf3cios mais importantes.")
A.eQw=new B.e(29.84,"Quando n\xe3o nos confiam, a descri\xe7\xe3o daqueles mesmos cujo interesse \xe9 o porce, as melhores institui\xe7\xf5es e as leis mais S\xe1bias, al\xe9m disso, n\xe3o \xe9 sen\xe3o")
A.ev8=new B.e(40.54,"depois de ter invagado por muito tempo no meio dos erros mais funestos, depois de terem exposto mil vezes a pr\xf3pria liberdade e a pr\xf3pria exist\xeancia")
A.eIk=new B.e(50.16,"que cansado de sofrer, reduzidos aos \xfaltimos extremos, os homens se determinam.")
A.eZt=new B.e(56.24,"Premediar os males que usam a fligen, ent\xe3o finalmente, abrem os olhos a essas verdades palp\xe1veis, que por sua simplicidade mesma escapam aos esp\xedritos vulgares, incapazes")
A.eJu=new B.e(68.24,"de analisar os objetos e acostumados a receber sem exame e sobre palavra.")
A.evp=new B.e(73.93,"Todas as impress\xf5es que se lhes queiram dar.")
A.etR=new B.e(76.89,"Abramos a hist\xf3ria, veremos que as leis que deveriam ser conven\xe7\xf5es feitas livremente entre homens livres n\xe3o foram, o mais das vezes, se n\xe3o instrumento das")
A.eRD=new B.e(87.21,"paix\xf5es da minoria, ou produto do acaso e do momento, e nunca obra de um prudente observador.")
A.ewt=new B.e(94.15,"Da natureza humana, que tenha sabido dirigir todas as a\xe7\xf5es da sociedade com este \xfanico fim, todo bem estar poss\xedvel para a maioria.")
A.eDG=new B.e(103.66,"Felizes as na\xe7\xf5es, se h\xe1 algumas, que n\xe3o esperaram que revolu\xe7\xf5es lentas e vissitude incertas fizessem do excesso do mal uma orienta\xe7\xe3o para o bem e")
A.eEW=new B.e(115.68,"que mediante leis s\xe1bias, apressaram a passagem de um para o outro.")
A.eZz=new B.e(120.51,"Como \xe9 digno de todo reconhecimento do g\xeanero humano o fil\xf3sofo C\xe9sske, do fundo do seu retiro obscuro e desprezado, teve a coragem de lan\xe7ar na")
A.erd=new B.e(129.75,"sociedade as primeiras sementes por tanto tempo em frut\xedferas das verdades \xfateis.")
A.eUC=new B.e(136.07,"As verdades fil\xf3soficas, por toda parte divulgadas atrav\xe9s da imprensa, revelaram, enfim, as verdadeiras rela\xe7\xf5es que unem o soberano aos s\xfaditos e os povos entre si.")
A.eFW=new B.e(147.98,"O com\xe9rcio animou-se e entre as na\xe7\xf5es ele voce uma guerra industrial, a \xfanica digna dos homens s\xe1bios e dos povos policiados.")
A.eJZ=new B.e(157.06,"Mas se as luzes do nosso s\xe9culo j\xe1 produziram alguns resultados, longe est\xe3o de ter dissipado todos os preconceitos que t\xednhamos.")
A.exe=new B.e(165.96,"Ningu\xe9m se levantou, se n\xe3o fronchamente.")
A.evb=new B.e(168.88,"Contra barbare das penas em uso nos nossos tribunais.")
A.eww=new B.e(172.62,"Ningu\xe9m se ocupou com reformar a irregularidade dos processos criminais.")
A.eMp=new B.e(177.06,"Essa parte da legisla\xe7\xe3o t\xe3o importante quanto descurada em toda a Europa.")
A.eXS=new B.e(182.32,"Haramente, se procurou destruir, em seus fundamentos, as s\xe9ries de erros acumulados desde v\xe1rios s\xe9culos, e muito poucas pessoas tentaram reprimir, pela for\xe7a das verdades imut\xe1veis,")
A.eEh=new B.e(194.84,"os abusos de um poder sem limites e fazer cessar os exemplos bem frequentes.")
A.ewe=new B.e(200.57,"Dessa fria atrocidade que os homens poderosos encaram como um dos seus direitos.")
A.eC4=new B.e(206.29,"Entretanto, os dolorosos gemidos do fraco, sacrificando a ignor\xe2ncia cruel e aos opulentos covardes, os tormentos atroses que abarbarem fl\xedgeo por crimes sem provas ou por")
A.ezg=new B.e(218.79,"delitos quim\xe9ricos, o aspecto abomin\xe1vel dos chadrezes e das masmorras cujo horror.")
A.eEk=new B.e(225.48,"\xc9 ainda aumentado pelo supl\xedcio mais insuport\xe1vel para os infelizes, a incerteza.")
A.eW_=new B.e(231.68,"Tanto os m\xe9todos odiosos espalhados por toda parte deveriam ter despertado a aten\xe7\xe3o dos fil\xf3sofos, essa esp\xe9cie de magistrados que dirigem as opini\xf5es humanas.")
A.etU=new B.e(243.34,"O imortal Montesquieu...")
A.eCl=new B.e(245.44,"S\xf3 ocasionalmente pode abordar essas importantes mat\xe9rias.")
A.eAP=new B.e(249.46,"Se eu seguir as pegadas luminosas desse grande homem, \xe9 que a verdade \xe9 uma e a mesma em toda parte, mas os que sabem pensar")
A.eH4=new B.e(258.18,"e \xe9 somente para estes que escrevo saber\xe3o distinguir meus passos dos seus.")
A.eyE=new B.e(264.11,"Sentir-me a Ifelisse, como ele, puder ser objeto do vo\xe7o secreto reconhecimento, \xf3 voz de c\xedplos, obscuros e pass\xedficos da raz\xe3o.")
A.eBR=new B.e(274.19,"Sentir-me a Ifelisse, puder excitar alguma vez esse f\xeameto pelo qual asalmas sens\xedveis respondem h\xe1.")
A.eWn=new B.e(281.25,"Vos dos defensores da humanidade, seria este, talvez, o momento de examinar e distinguir as diferentes esp\xe9cies de delitos e a maneira de pun\xedlos, mas o")
A.eH7=new B.e(291.95,"n\xfamero e a variedade dos dos crimes, segundo as diversas circunst\xe2ncias de tempo e de lugar, nos lan\xe7aria um num atalho imenso e fatigante.")
A.eNV=new B.e(300.68,"Contentar-me e ai pois com indicar os princ\xedpios mais gerais, as faltas mais comuns e os erros mais funestos, evitando igualmente os excessos dos que,")
A.eYw=new B.e(311.56,"por um amor mal entendido da liberdade, procuram introduzir a desorden e dos que desejariam submeter.")
A.eZO=new B.e(318.88,"O mundo est\xe1 regularidade dos claustros, mas qual \xe9 a origem das penas e qual o fundamento do direito de punir?")
A.eLP=new B.e(327.06,"Quais ser\xe3o as puni\xe7\xf5es aplic\xe1veis aos diferentes crimes?")
A.f_R=new B.e(330.9,"Ser\xe1 a pena de morte verdadeiramente \xfatil, necess\xe1ria, indispens\xe1vel para a seguran\xe7a e a boa ordem da sociedade?")
A.esP=new B.e(338.76,"Ser\xe3o justos os tormentos e as torturas?")
A.eMB=new B.e(341.64,"Conduzir\xe3o ao fim que as leis se prop\xf5em?")
A.eM_=new B.e(344.33,"Quais os melhores meios de prevenir os delitos?")
A.eY5=new B.e(347.33,"Ser\xe3o as mesmas penas igualmente \xfateis em todos os tempos, que influ\xeancia exercem sobre os costumes.")
A.ePu=new B.e(353.77,"Todos esses problemas merecem que se procure resolv\xea-los com essa...")
A.f0K=new B.e(357.64,"Precis\xe3o geom\xe9trica, que truunfa da destreza dos sofismas, das d\xfavidas t\xedmidas e das sedu\xe7\xf5es da iloqu\xeancia.")
A.es9=new B.e(366.02,"Sentirmeia feliz se n\xe3o tivesse outro m\xe9rito al\xe9m do de ter sido primeiro que apresentou na It\xe1lia, com maior clareza, o que outras na\xe7\xf5es usaram escrever")
A.etF=new B.e(376.1,"e come\xe7am a praticar.")
A.eGe=new B.e(378.14,"Mas se, ao sustentar os direitos do g\xeanero humano e da verdade invenc\xedvel, contribuir para salvar da morte atroz, algumas das treinas C\xeantes?")
A.cfW=w([A.eTu,A.eVt,A.evR,A.eNC,A.eF7,A.eQw,A.ev8,A.eIk,A.eZt,A.eJu,A.evp,A.etR,A.eRD,A.ewt,A.eDG,A.eEW,A.eZz,A.erd,A.eUC,A.eFW,A.eJZ,A.exe,A.evb,A.eww,A.eMp,A.eXS,A.eEh,A.ewe,A.eC4,A.ezg,A.eEk,A.eW_,A.etU,A.eCl,A.eAP,A.eH4,A.eyE,A.eBR,A.eWn,A.eH7,A.eNV,A.eYw,A.eZO,A.eLP,A.f_R,A.esP,A.eMB,A.eM_,A.eY5,A.ePu,A.f0K,A.es9,A.etF,A.eGe],x.v)
A.eND=new B.e(0,"A moral pol\xedtica n\xe3o pode proporcionar a sociedade nenhuma vantagem dur\xe1vel, se n\xe3o for fundada sobre sentimentos em deleves do cora\xe7\xe3o do homem.")
A.eXj=new B.e(10.46,"Toda lei que n\xe3o for estabelecida sobre essa base encontrar\xe1 sempre uma resist\xeancia a qual ser\xe1 constrangida a ceder.")
A.eUc=new B.e(18.36,"Assim, a menor for\xe7a, continuamente aplicada, destr\xf3i por fim um corpo que pare\xe7a s\xf3lido, porque ele comunicou o movimento violento.")
A.eHb=new B.e(27.85,"Consultemos p\xf3s o cora\xe7\xe3o humano, acharemos nele os princ\xedpios fundamentais do direito de punir.")
A.eRV=new B.e(35.21,"Ningu\xe9m fez gratuitamente o sacrif\xedcio de uma por\xe7\xe3o de sua liberdade, visando \xfanicamente ao bem p\xfablico.")
A.eTs=new B.e(42.23,"Tais quimeras s\xf3 se encontram nos romances.")
A.eLT=new B.e(45.47,"Cada homem s\xf3 por seus interesses est\xe1 ligado a diferentes combina\xe7\xf5es pol\xedticas deste globo e cada qual desejaria, se fosse poss\xedvel, n\xe3o estar ligado pelas conven\xe7\xf5es")
A.evS=new B.e(56.81,"que obrigam os outros homens.")
A.eUu=new B.e(58.89,"Sendo a multiplica\xe7\xe3o do g\xeanero humano, embora lenta e pouco consider\xe1vel, Muito superior aos meios que apresentava natureza est\xe9rio e abandonada para satisfazer necessidades que se")
A.f0X=new B.e(71.26,"tornavam cada dia mais numerosas e se cruzavam de mil maneiras, os primeiros homens, at\xe9 ent\xe3o selvagens, se viram for\xe7ados a reunir-se.")
A.eFz=new B.e(81.94,"Formadas algumas sociedades, logo se estabeleceram novas, na necessidade em que se ficou de resistir as primeiras, e assim viveram essas ordas, como tinham feitos indiv\xedduos,")
A.eMH=new B.e(93.58,"continua estado de guerra entre si.")
A.eOM=new B.e(96.12,"As leis foram as condi\xe7\xf5es que reuniram os homens, a princ\xedpio independentes isolados sobre a superf\xedcie da Terra.")
A.eyP=new B.e(103.6,"Can\xe7ados de s\xf3 viver no meio de temores e de encontrar inimigos por toda parte, fatigados de uma liberdade que \xe9 incerteza de conserv\xe1-la tornave")
A.et5=new B.e(113.4,"n\xfatil, sacrificar uma parte dela para gozar do resto com mais seguran\xe7a.")
A.eQ7=new B.e(119.18,"A soma de todas essas por\xe7\xf5es de liberdade sacrificar e cada assim ao bem-geral, formou a soberania da na\xe7\xe3o, e aquele que foi encarregado pelas")
A.eKi=new B.e(129.18,"leis do dep\xf3sito, das liberdades e dos cuidados da administra\xe7\xe3o, foi proclamado o soberano do povo.")
A.ewz=new B.e(136.78,"N\xe3o bastava, por\xe9m, ter formado esse dep\xf3sito.")
A.eX_=new B.e(140.26,"Era preciso proteger-lo contra as usorpa\xe7\xf5es de cada particular.")
A.eVz=new B.e(144.52,"pois tal \xe9 a tend\xeancia do homem para o despotismo, que ele procura sem cessar, n\xe3o s\xf3 retirar da massa comum sua por\xe7\xe3o de liberdade, mas")
A.eV9=new B.e(153.98,"ainda usurpara dos outros.")
A.eHy=new B.e(156.64,"Era o necess\xe1rio meio sens\xedveis e bastante poderosos para cumprimir esse esp\xedrito desp\xf3tico, que logo tornou a mergulhar a sociedade no seu antigo caos.")
A.eYW=new B.e(167.46,"Esses meios foram as penas estabelecidas contra os infratores das leis.")
A.eus=new B.e(172.09,"disse eu que esses meios tiveram de ser sens\xedveis, porque a experi\xeancia fez ver quanto a maioria est\xe1 longe de adotar princ\xedpios est\xe1veis de conduta.")
A.ePJ=new B.e(182.19,"Notas-se em todas as partes do mundo f\xedsico e moral, um princ\xedpio universal de dissolu\xe7\xe3o.")
A.f_A=new B.e(188.23,"Cuja\xe7\xe3o s\xf3 pode ser obestada nos seus efeitos sobre a sociedade, por meios que impressionam imediatamente os sentidos e que se fixam nos esp\xedritos, para contrabalan\xe7ar")
A.eAT=new B.e(199.27,"por impress\xf5es vivas \xe0 for\xe7a das paix\xf5es particulares, quase sempre opostas ao bem-geral.")
A.eVO=new B.e(205.71,"Qualquer outro meio seria insuficiente.")
A.eAH=new B.e(208.54,"Quando as paix\xf5es s\xe3o vivamente abaladas pelos objetos presentes, os mais s\xe1bios discursos, a iloqu\xeancia mais arrebatadora, as verdades mais sublimis, n\xe3o passam para elas de")
A.eLt=new B.e(221.06,"um freio impotente que logo despeda\xe7am.")
A.erB=new B.e(224.36,"Por conseguinte, s\xf3 necessidade constrange os homens a ceder uma parte de sua liberdade.")
A.ewD=new B.e(230.4,"Da\xed resulta que cada um s\xf3 consente em porno dep\xf3sito comum, a menor por\xe7\xe3o poss\xedvel dela.")
A.eZ4=new B.e(237.52,"Isto \xe9, precisamente o que era preciso para impenhar os outros em mant\xea-lo, na p\xf3sse do resto.")
A.eTR=new B.e(244.14,"O conjunto de todas essas pequenas por\xe7\xf5es de liberdade \xe9 o fundamento do direito de punir.")
A.eCz=new B.e(250.3,"Todo exerc\xedcio do poder que se afastar dessa base \xe9 abuso e n\xe3o justi\xe7a.")
A.ewl=new B.e(256.06,"\xc9 um poder de fato e n\xe3o de direito.")
A.eYf=new B.e(258.88,"\xc9 uma usurpa\xe7\xe3o e n\xe3o mais um poder leg\xedtimo.")
A.eQ1=new B.e(262.96,"As penas que ultrapassam a necessidade de conservar o dep\xf3sito da salva\xe7\xe3o p\xfablica s\xe3o injustas por sua natureza.")
A.ey2=new B.e(270.52,"E tanto mais justa ser\xe3o quanto mais sagrada e enviol\xe1vel for a seguran\xe7a e maior a liberdade que o soberano conservar\xe1 os s\xfaditos.")
A.c_S=w([A.eND,A.eXj,A.eUc,A.eHb,A.eRV,A.eTs,A.eLT,A.evS,A.eUu,A.f0X,A.eFz,A.eMH,A.eOM,A.eyP,A.et5,A.eQ7,A.eKi,A.ewz,A.eX_,A.eVz,A.eV9,A.eHy,A.eYW,A.eus,A.ePJ,A.f_A,A.eAT,A.eVO,A.eAH,A.eLt,A.erB,A.ewD,A.eZ4,A.eTR,A.eCz,A.ewl,A.eYf,A.eQ1,A.ey2],x.v)
A.eCK=new B.e(0,"A primeira consequ\xeancia desses princ\xedpios \xe9 que s\xf3 as leis podem fixar as penas de cada delito e que o direito de fazer leis penais n\xe3o")
A.ey1=new B.e(9.12,"pode residir se n\xe3o na pessoa do legislador, que representa toda a sociedade unida por um contrato social.")
A.exr=new B.e(16.49,"Ora, o magistrado, que tamb\xe9m faz parte da sociedade, n\xe3o pode com justi\xe7a, inflingir a outro membro dessa sociedade uma pena que n\xe3o seja estatu\xedda pela")
A.eW5=new B.e(26.99,"lei.")
A.eSk=new B.e(27.83,"E do momento em que o ju\xedzer mais severo do que a lei, ele \xe9 injusto, pois acrescenta um castigo.")
A.erj=new B.e(34.06,"Novo ao que j\xe1 est\xe1 determinado.")
A.eWx=new B.e(36.42,"Segue-se que nenhuma distrado pode, mesmo sob o pretexto do bem p\xfablico, aumentar a pena pronunciada contra o crime de um cidad\xe3o.")
A.eXw=new B.e(45.2,"A segunda consequ\xeancia \xe9 que o soberano que representa a pr\xf3pria sociedade s\xf3 pode fazer leis gerais, as quais todos devem submeter-se.")
A.esD=new B.e(54.88,"N\xe3o le compete, por\xe9m, julgar-se algu\xe9m violou essas leis.")
A.et0=new B.e(58.8,"Com o efeito, no caso de um delito, h\xe1 duas partes, o soberano que afirma que o contrato social foi violado e o acusado que nega")
A.eYH=new B.e(67.92,"essa viola\xe7\xe3o.")
A.eFy=new B.e(69.2,"\xc9 preciso, pois, que haja entre ambos um terceiro que decida contesta\xe7\xe3o.")
A.eG6=new B.e(74.64,"Esse terceiro \xe9 o magistrado, cuja senten\xe7a deve ser sem apelo e que deve simplesmente pronunciar se h\xe1 um delito ou se n\xe3o h\xe1.")
A.ero=new B.e(84.12,"Em terceiro lugar, mesmo que a atrocidade das mesmas n\xe3o fosse reprovada pela filosofia, M\xe3e das virtudes ben\xe9ficas e, por essa raz\xe3o esclarecida que prefere governar")
A.eTf=new B.e(96.2,"homens felizes e livres, adominar covardemente um rebanho de time dos escravos, mesmo que os castigos cru\xe9is n\xe3o se opusessem diretamente ao bem p\xfablico e ao")
A.eNM=new B.e(107.22,"fim que se lisa atribui, o de impedir os crimes bastar\xe1 a provar que essa cruelidade \xe9 in\xfatil, para que se deva consider\xe1-la como odiosa,")
A.eMu=new B.e(117.72,"revoltante, contr\xe1ria toda justi\xe7a e a pr\xf3pria natureza do contrato social.")
A.c9m=w([A.eCK,A.ey1,A.exr,A.eW5,A.eSk,A.erj,A.eWx,A.eXw,A.esD,A.et0,A.eYH,A.eFy,A.eG6,A.ero,A.eTf,A.eNM,A.eMu],x.v)
A.eGz=new B.e(0,"Resulta ainda, dos princ\xedpios estabelecidos precedentemente, que os ju\xedzes dos crimes n\xe3o podem ter o direito de interpretar as leis penais pela raz\xe3o mesma de que")
A.eCk=new B.e(10.62,"n\xe3o s\xe3o legisladores.")
A.eMW=new B.e(12.43,"Os ju\xedzes n\xe3o receberam as leis como uma tradi\xe7\xe3o dom\xe9stica, ou como um testamento dos nossos antepassados, que aos seus descendentes, deixaria apenas a miss\xe3o de")
A.eyQ=new B.e(21.87,"obedecer.")
A.eNo=new B.e(22.99,"Receben as da sociedade viva, ou do soberano, que \xe9 representante dessa sociedade como depositar o leg\xedtimo do resultado atual da vontade de todos.")
A.eth=new B.e(32.77,"N\xe3o se julgue que a autoridade das leis esteja fundada na obriga\xe7\xe3o de executar antigas conven\xe7\xf5es.")
A.ezi=new B.e(39.03,"Essas velhas conven\xe7\xf5es s\xe3o nulas, pois n\xe3o puderam ligar vontades que n\xe3o existiam, n\xe3o se pode sem justi\xe7a exigir sua execu\xe7\xe3o, seria reduzir os homens a")
A.eSl=new B.e(50.05,"n\xe3o passar de um viu-reb\xe2neo sem vontade sem direitos.")
A.eA4=new B.e(53.85,"As leis emprestam sua for\xe7a da necessidade de orientar os interesses particulares para o bem-geral e do juramento formal ou t\xe1ssito que o cidad\xe3o vivos")
A.eDe=new B.e(63.87,"voluntariamente fizeram ao rei.")
A.eJR=new B.e(66.35,"Qual ser\xe1, pois, o leg\xedtimo interprete das leis?")
A.eIw=new B.e(71.69,"o deposit\xe1rio das vontade atuais de todos, e n\xe3o ju\xedze, cujo dever consiste exclusivamente em examinar-se tal homem, praticou ou n\xe3o, um ato contr\xe1rio \xe0s")
A.eVe=new B.e(83.35,"leis.")
A.eAh=new B.e(84.2,"O juiz deve fazer um psilogismo perfeito, a maior deve ser a lei geral, a menor, a a\xe7\xe3o conforme ou n\xe3o a lei, a consequ\xeancia, a")
A.eOR=new B.e(95.12,"liberdade ou a pena.")
A.eMJ=new B.e(97.08,"Se o juiz por constrangido a fazer um racioc\xednio a mais, ou se o fizer por conta pr\xf3pria, tudo se torna em certo e obscuro.")
A.eBi=new B.e(105.84,"Nada mais perigoso do que o Axioma comum, de que \xe9 preciso consultar o Esp\xedrito da Lei.")
A.eO5=new B.e(112.46,"Adotar-ta o Axioma \xe9 romper todos os diques e abandonar as leis atorrente das opini\xf5es.")
A.f_g=new B.e(119.38,"Essa verdade me parece demonstrada, embora a pare\xe7a um paradoxo aos Esp\xedritos vulgares que se impressionam mais fortemente com uma pequena desorden atual, do que com")
A.eQA=new B.e(130.48,"consequ\xeancias distantes, mais mil vezes mais funestas.")
A.eZb=new B.e(135.12,"s\xf3 princ\xedpio falso estabelecido numa na\xe7\xe3o.")
A.eyh=new B.e(138.9,"Todos os nossos conhecimentos, todas as nossas ideias se mant\xe9m.")
A.et3=new B.e(143.48,"Quanto mais complicadas, tanto maiores s\xe3o as suas rela\xe7\xf5es e resultados.")
A.eBo=new B.e(148.44,"cada homem tem sua maneira pr\xf3pria de ver, e o mesmo homem, em diferentes \xe9pocas, v\xea diversamente os mesmos objetos.")
A.eIQ=new B.e(156.7,"O esp\xedrito de uma lei seria, pois, o resultado da boa ou uma l\xf3gica de um juiz, de uma digest\xe3o f\xe1cil ou penosa, da fraqueza do")
A.eEM=new B.e(165.84,"acusado, da viol\xeancia das paix\xf5es do magistrado, de suas rela\xe7\xf5es confendido, enfim, de todas as pequenas causas que mudam, as apar\xeancias e desnaturam os objetos no")
A.ePB=new B.e(178.1,"Esp\xedrito Inconstante do Homem.")
A.eRB=new B.e(180.14,"Ver\xedamos assim, a sorte de um cidad\xe3o mudar de face ao passar para outro tribunal e a vida dos infelizes estaria merced de um falso racioc\xednio")
A.exf=new B.e(190.1,"ou do mal-mordo ju\xedzo.")
A.f0Y=new B.e(192.17,"Ver\xedamos o magistrado interpretar apressadamente as leis, segundo as ideias vagas e confusas que se apresentassem ao seu esp\xedrito.")
A.er2=new B.e(200.97,"Ver\xedamos os mesmos delitos punidos diferentemente, em diferentes tempos, pelo mesmo tribunal, porque em lugar de escutar a voz constante e invari\xe1vel das leis,")
A.eXo=new B.e(212.41,"ele se entregaria a instabilidade enganosa das interpreta\xe7\xf5es arbitrarias.")
A.esQ=new B.e(217.8,"Podem essas irregularidades funestas, serpostas em paralelo com os inconvenientes moment\xe2neos que \xe0s vezes produz a observa\xe7\xe3o literal das leis?")
A.eJ8=new B.e(228.1,"Talvez esses inconvenientes passageiros obrigam o legislador a fazer no texto equivoco de uma lei, corre\xe7\xf5es necess\xe1rias e f\xe1ceis.")
A.eMg=new B.e(237.56,"Mas, seguindo a letra da lei, n\xe3o se ter\xe1 o menos que temerem esses racioninos perniciosos, nem essa licen\xe7a invenenada de tudo explicar de maneira arbitr\xe1ria,")
A.eQP=new B.e(247.12,"e muitas vezes com inten\xe7\xe3o venal.")
A.eE0=new B.e(249.6,"Quando as leis forem fixas e literais, quando s\xf3 confiarem ao mais distrado a miss\xe3o de examinar os atos dos cidad\xe3os, para decidir se tais atos")
A.eMI=new B.e(258.6,"s\xe3o conformes ou contr\xe1rios \xe0 lei escrita, quando, enfim, a regra do justi do injusto, que deve dirigir em todos os seus atos, o ignorante e")
A.eOD=new B.e(267.62,"o homem instru\xeddo, n\xe3o foram motivo de controv\xe9rcia, mas simples quest\xe3o de fato, ent\xe3o n\xe3o mais se ver\xe3o cidad\xe3os submetidos ao jogo de uma multid\xe3o de")
A.evi=new B.e(277.38,"pequenos tiranos.")
A.eu5=new B.e(278.78,"tanto mais insuport\xe1veis quanto menor \xe9 a dist\xe2ncia entre o oppressor e o oprimido, tanto mais cru\xe9is quanto maior resist\xeancia encontram, porque a crueldade dos tiranos")
A.eCe=new B.e(289.5,"\xe9 proporcional n\xe3o \xe0s suas for\xe7as, mas aos obst\xe1culos que se les op\xf5em.")
A.eOk=new B.e(295.24,"Tanto mais funestos quanto ningu\xe9m pode livrar-se do seu julgo, se n\xe3o submetendo-se ao despotismo de um s\xf3.")
A.era=new B.e(302.56,"Com leis penais executadas \xe0 letra.")
A.eGE=new B.e(305.15,"Cada cidad\xe3o pode calcular exatamente os inconvenientes de uma a\xe7\xe3o reprov\xe1vel.")
A.eXp=new B.e(310.73,"E isso \xe9 \xfatil, porque tal conhecimento poder\xe1 desvi\xe1-lo do crime.")
A.eKW=new B.e(315.25,"Gosar\xe1 a consiguran\xe7a de sua liberdade dos seus bens, e isso \xe9 justo, porque \xe9 esse o fim da reuni\xe3o dos homens em sociedade.")
A.eQy=new B.e(323.41,"\xc9 verdade tamb\xe9m que o cidad\xe3o-sa adquirir\xe3o assim um certo esp\xedrito de independ\xeancia, e ser\xe3o menos escravos dos que osaram dar um nome sagrado de")
A.erI=new B.e(332.77,"virtude a covarde.")
A.etM=new B.e(334.44,"as fraquezas e as complac\xeancias cegas.")
A.f_b=new B.e(337.9,"Estar\xe3o por\xe9m, menos submetidos \xe0s leis e a idade dos magistrados.")
A.eVY=new B.e(343.26,"Tais princ\xedpios desagradar\xe3o sem d\xfavida aos despota subalternos, que se arrogaram direito de esmagar seus inferiores com peso da tirania que sustentam.")
A.ewb=new B.e(353.68,"Tudo eu poderia rec\xe9ar, se esses pequenos tiranos se lembrassem um dia de ler o meu livro e entend\xea-lo.")
A.eNE=new B.e(360.8,"Mas os tiranos n\xe3o l\xe9m.")
A.c0z=w([A.eGz,A.eCk,A.eMW,A.eyQ,A.eNo,A.eth,A.ezi,A.eSl,A.eA4,A.eDe,A.eJR,A.eIw,A.eVe,A.eAh,A.eOR,A.eMJ,A.eBi,A.eO5,A.f_g,A.eQA,A.eZb,A.eyh,A.et3,A.eBo,A.eIQ,A.eEM,A.ePB,A.eRB,A.exf,A.f0Y,A.er2,A.eXo,A.esQ,A.eJ8,A.eMg,A.eQP,A.eE0,A.eMI,A.eOD,A.evi,A.eu5,A.eCe,A.eOk,A.era,A.eGE,A.eXp,A.eKW,A.eQy,A.erI,A.etM,A.f_b,A.eVY,A.ewb,A.eNE],x.v)
A.eYd=new B.e(0,"Se a interpreta\xe7\xe3o arbitraria das leis \xe9 um mal, tamb\xe9m o \xe9 a sua obscuridade, pois precisam ser interpretadas.")
A.eV4=new B.e(9.02,"Esse inconveniente \xe9 bem maior ainda quando as leis n\xe3o s\xe3o escritas em l\xedngua vulgar.")
A.euB=new B.e(14.24,"Quando o texto das leis n\xe3o for um livro familiar, uma esp\xe9cie de catecismo, em quando forem escritas numa l\xedngua morta e ignorada do povo, e")
A.etI=new B.e(24.8,"em quando forem solenemente conservadas como misteriosos or\xe1culos, o cidad\xe3o que n\xe3o poder julgar por si mesmo.")
A.eCb=new B.e(32.88,"As consequ\xeancias que devem ter os seus pr\xf3prios atos sobre a sua liberdade e sobre os seus bens ficar\xe1 na depend\xeancia de um pequeno n\xfamero de")
A.eEH=new B.e(41.8,"homens, deposit\xe1rios e interprites das leis.")
A.eHt=new B.e(45.48,"Colocai o texto sagrado das leis nas m\xe3os do povo, e quanto mais homens ouver que o leem.")
A.ePO=new B.e(51.87,"tanto menos delitos haver\xe1, pois n\xe3o se pode duvidar que no esp\xedrito daquele que meditam crime, o conhecimento e a certeza das penas ponham freio a")
A.eu9=new B.e(62.65,"eloquente das paix\xf5es.")
A.eWX=new B.e(64.63,"Pensar dos homens quando se reflete que as leis da maior parte das na\xe7\xf5es est\xe3o escritas em l\xednguas mortas e que esse costume barbaro ainda subsiste")
A.eY0=new B.e(74.73,"nos pa\xedses mais esclarecidos da Europa.")
A.f0r=new B.e(77.55,"Dessas \xfaltimas reflex\xf5es resulta aqui.")
A.eyx=new B.e(80.57,"Sem um corpo de leis escritas, jamais uma sociedade poder\xe1 tomar uma forma de governo fixo, em que a for\xe7a resida no corpo pol\xedtico e n\xe3o")
A.eDV=new B.e(90.09,"nos membros desse corpo, em que as leis n\xe3o possam alterar-se e destruir-se, pelo choque dos interesses particulares, nem reformar-se se n\xe3o pela")
A.eGT=new B.e(99.79,"vontade geral.")
A.eBQ=new B.e(101.11,"A raz\xe3o e a experi\xeancia fizeram ver quantas tradi\xe7\xf5es humanas se tornam mais duvidosas e mais contestadas, a medida que a gente a gente se afasta")
A.erb=new B.e(110.81,"de sua fonte.")
A.eVn=new B.e(112.17,"Ora, se n\xe3o existe um momento est\xe1vel do pacto social, como resistir\xe3o as leis ao movimento sempre vitorioso do tempo e das paix\xf5es?")
A.eBT=new B.e(121.6,"V\xe9sse por a\xed, igualmente a utilidade da imprensa, que pode s\xf3 ela tornar todo p\xfablico e n\xe3o alguns particulares, deposit\xe1rio do c\xf3digo sagrado das leis.")
A.eWF=new B.e(132.78,"Foi a imprensa que disse pou esse tenebroso esp\xedrito de cabala e de intriga, que n\xe3o pode suportar a luz, e que finge desprezar as ci\xeancias")
A.eI2=new B.e(141.88,"somente porque secretamente a est\xeamia.")
A.eSK=new B.e(144.92,"Se agora, na Europa, diminuem esses crimes atrosos que as sombravam nossos pais, se sair Enfim, desse estado de barbari que tornava nossos antepassados, h\xf3res, cravos,")
A.eCh=new B.e(156.35,"h\xf3ra tiranos, \xe9 a imprensa que o devemos.")
A.euO=new B.e(159.51,"Os que conhecem a hist\xf3ria de dois ou tr\xeas s\xe9culos e do nosso podem ver a humanidade, a generosidade, a toler\xe2ncia mutua e as mais doces")
A.euU=new B.e(169.95,"virtudes nasceram no seio do luxo e da indol\xeancia.")
A.eBS=new B.e(174.36,"Quais foram, ao contr\xe1rio, as virtudes dessas \xe9pocas que t\xe3o sem prop\xf3sito se chamam s\xe9culos da boa f\xe9 e da simplicidade antiga?")
A.eU0=new B.e(184.46,"A humanidade gemia sob o jogo da implac\xe1vel super-ti\xe7\xe3o, a vareza e ambi\xe7\xe3o de um pequeno n\xfamero de homens poderosos e n\xe3o davam de sangue")
A.eNk=new B.e(195.14,"humano os pal\xe1cios dos grandes e os tronos dos reis.")
A.eLq=new B.e(199.5,"Eram trai\xe7\xf5es secretas e mortes signos p\xfablicos.")
A.f0Z=new B.e(203.64,"O povo s\xf3 encontrava na nobreza, opressores e tiranos, e os ministros do Evangelho, manchados na carneficina e as m\xe3os ainda sangrentas, ou usavam oferecer aos")
A.eyw=new B.e(215.9,"olhos do povo um deus de miseric\xf3rdia e de paz.")
A.eZ3=new B.e(220.4,"Os que se levantam contra a pretensa corrup\xe7\xe3o do grande s\xe9culo em que vivemos n\xe3o achar\xe3o ao menos que esse quadro abomin\xe1vel possa convirli.")
A.c64=w([A.eYd,A.eV4,A.euB,A.etI,A.eCb,A.eEH,A.eHt,A.ePO,A.eu9,A.eWX,A.eY0,A.f0r,A.eyx,A.eDV,A.eGT,A.eBQ,A.erb,A.eVn,A.eBT,A.eWF,A.eI2,A.eSK,A.eCh,A.euO,A.euU,A.eBS,A.eU0,A.eNk,A.eLq,A.f0Z,A.eyw,A.eZ3],x.v)
A.eBV=new B.e(0,"Ou torga-se em geral aos magistrados encarregados de fazer as leis, um direito contr\xe1rio ao fim da sociedade, que \xe9 a seguran\xe7a pessoal.")
A.et_=new B.e(8.88,"Refiro-me ao direito de prender, discricionariamente, os cidad\xe3os, de tirar a liberdade ao inimigo sob pretestos fr\xedvolos, e por conseguinte de deixar livres os que")
A.eSq=new B.e(19.06,"eles protegem, malgrado todos os ind\xedcios do delito.")
A.eD6=new B.e(23.26,"como se torna o t\xe3o comum um erro t\xe3o funesto, embora a pris\xe3o de fira das outras penas, por dever necessariamente preceder a declara\xe7\xe3o jur\xeddica do")
A.eOr=new B.e(33.1,"delito, nem por isso deixa de ter, como todos os outros g\xeaneros de castigos, o car\xe1ter essencial de que s\xf3 a lei deve determinar o caso")
A.f1l=new B.e(42.28,"em que \xe9 preciso.")
A.erz=new B.e(43.93,"Em pregala, assim, a lei deve estabelecer de maneira fixa, porque em disso, de delito, um acusado pode ser preso e submetido ao interrogat\xf3rio.")
A.eJU=new B.e(54.43,"O clamor p\xfablico, a fuga, as confiss\xf5es particulares, o depoimento de um c\xfamplice do crime, as amea\xe7as que o acusado pode fazer, seu \xf3dio inveterado ao")
A.eVH=new B.e(64.97,"ofendido, um corpo de delito existente e outras presun\xe7\xf5es semelhantes bastam para permitir a pris\xe3o.")
A.eAr=new B.e(72.84,"Tais ind\xedcios devem por\xe9m ser especificados de maneira est\xe1vel pela lei e n\xe3o pelo juiz, cuja senten\xe7a se torna um atentado a liberdade p\xfablica quando n\xe3o")
A.eY3=new B.e(82.9,"s\xe3o simplesmente a aplica\xe7\xe3o particular de uma m\xe1xima geral emanada do c\xf3digo das leis.")
A.eHQ=new B.e(88.74,"A medida que as penas forem mais brandas, quando as pris\xf5es j\xe1 n\xe3o forem a horr\xedvel mans\xe3o do desespero e da fome, quando a piedade e")
A.eGv=new B.e(96.92,"a humanidade penetrarem nas m\xe1smorras, quando, enfim, os executores empiedosos dos rigores da justi\xe7a, abrir em os concompaix\xe3o, as leis poder\xe3o contentar-se com ind\xedcios mais")
A.eDA=new B.e(108.68,"fracos para ordenar a pris\xe3o.")
A.evn=new B.e(110.94,"A pris\xe3o n\xe3o deveria deixar nenhuma nota de inf\xe2meia sobre o acusado, cujo inoc\xeancia foi juridicamente reconhecida.")
A.eXh=new B.e(119.08,"Entre os romanos, quanto os cidad\xe3os n\xe3o vemos, acusados anteriormente de crimes e de ondas, mas em seguida reconhecidos inocentes, receberam a venera\xe7\xe3o do povo os")
A.eDt=new B.e(130.04,"primeiros cargos do Estado.")
A.eL7=new B.e(132.02,"Por que \xe9 t\xe3o diferente em nossos dias a sorte de um inocente preso?")
A.eBO=new B.e(136.54,"\xc9 porque o sistema atual da jurisprud\xeancia criminal apresenta os nossos esp\xedritos a ideia da for\xe7a e do poder em lugar da justi\xe7a.")
A.eQs=new B.e(146.24,"\xc9 porque se lan\xe7am indistintamente na mesma mass morra, o inocente suspeito e o criminoso convicto.")
A.eri=new B.e(153.94,"\xc9 porque a pris\xe3o entre n\xf3s \xe9 antes um suplicio que um meio de deter um acusado.")
A.f0b=new B.e(159.74,"\xc9 porque finalmente as for\xe7as que defendem externamente o trono e os direitos da na\xe7\xe3o est\xe3o separadas das que mant\xe9m as leis no interior, quando deveriam")
A.evU=new B.e(170.3,"estar estreitamente unidas.")
A.eBu=new B.e(172.62,"Na opini\xe3o p\xfablica, as pris\xf5es militares desonram bem menos do que as pris\xf5es civis.")
A.eN5=new B.e(178.5,"Se as tropas do Estado reunidas sobre autoridade das leis comuns, sem contudo dependerem imediatamente dos magistrados, fosse encarregadas da guarda das pris\xf5es, a mancha de")
A.etY=new B.e(190.48,"inf\xe2mia desapareceria antioaparato e o falso que acompanham os corpos militares, porque, em geral, a inf\xe2mea, como tudo que depende das opini\xf5es populares, se liga mais")
A.eKK=new B.e(202.37,"a forma do que ao fundo.")
A.erS=new B.e(204.65,"Mas, como as leis e os costumes de um povo est\xe3o sempre atrasados de v\xe1rios s\xe9culos em rela\xe7\xe3o \xe0s luzes atuais, conservamos ainda a barbari e")
A.eAS=new B.e(214.37,"as ideias ferosas dos ca\xe7adores do norte, nossos selvagens antepassados.")
A.eXl=new B.e(219.94,"Os nossos costumes e as nossas leis retardat\xe1rias est\xe3o bem longe das luzes dos povos.")
A.evI=new B.e(226.26,"Ainda estamos dominados pelos preconceitos b\xe1rbaros que nos ligaram os nossos av\xf3s, os b\xe1rbaros ca\xe7adores do norte.")
A.c0l=w([A.eBV,A.et_,A.eSq,A.eD6,A.eOr,A.f1l,A.erz,A.eJU,A.eVH,A.eAr,A.eY3,A.eHQ,A.eGv,A.eDA,A.evn,A.eXh,A.eDt,A.eL7,A.eBO,A.eQs,A.eri,A.f0b,A.evU,A.eBu,A.eN5,A.etY,A.eKK,A.erS,A.eAS,A.eXl,A.evI],x.v)
A.eGW=new B.e(0,"Jogamentos, eis um teorema geral, que pode ser muito \xfatil para calcular a certeza de um fato e, principalmente, o valor dos ind\xedcios de um delito.")
A.eFI=new B.e(10.52,"Quando as provas de um fato se apoiam todas entre si e estue, quando os ind\xedcios do delito n\xe3o se sustentam, Se n\xe3o uns pelos outros,")
A.f0B=new B.e(19.83,"quando a for\xe7a de v\xe1rias provas depende da verdade de uma s\xf3, o n\xfamero dessas provas nada crescenta nem subtraia a probabilidade do fato.")
A.eNN=new B.e(29.45,"Merece em pouca considera\xe7\xe3o, porque destruindo a \xfanica prova que parece certa, derrubar as todas as outras.")
A.f0S=new B.e(36.89,"Mas quando as provas s\xe3o independentes, isto \xe9, quando cada ind\xedcio se prova parte, quanto mais numerosos forem esses ind\xedcios, tanto mais prov\xe1vel ser ao delito,")
A.exI=new B.e(48.21,"porque a falsidade de uma prova em nada influi sobre a certeza das restantes.")
A.eNn=new B.e(53.63,"N\xe3o se admirem de verme empregar a palavra probabilidade ao tratar de crimes que, para merecer um castigo, devem ser certos.")
A.eVu=new B.e(62.73,"Porque, a rigor, toda a certeza moral \xe9 apenas uma probabilidade que merece, com tudo, ser considerada como uma certeza, quando todo o homem de bom")
A.euN=new B.e(72.75,"senso \xe9 for\xe7ado a dar-lhe o seu acentimento, por uma esp\xe9cie de h\xe1bito natural, que resulta da necessidade de agir, que \xe9 anterior a toda")
A.eFD=new B.e(81.79,"especula\xe7\xe3o.")
A.eOL=new B.e(82.88,"A certeza que se exige para convencer um culpado \xe9 pois a mesma que determina todos os homens nos seus mais importantes neg\xf3cios.")
A.eYi=new B.e(92.32,"As provas de um delito podem distinguir-se em provas perfeitas e provas imperfeitas.")
A.eUk=new B.e(98,"As provas perfeitas s\xe3o as que demonstram positivamente que \xe9 imposs\xedvel que o acusado seja inocente.")
A.eXk=new B.e(104.86,"As provas s\xe3o imperfeitas quando n\xe3o excluem a possibilidade da inoc\xeancia do acusado.")
A.eZy=new B.e(110.44,"Uma \xfanica prova perfeita \xe9 suficiente para autorizar a condena\xe7\xe3o.")
A.eWk=new B.e(114.72,"Se se quiser por\xe9m condenar sobre provas imperfeitas, como cada uma dessas provas n\xe3o estabelece a impossibilidade da inoc\xeancia do acusado, \xe9 preciso que sejam em")
A.f1a=new B.e(124.92,"n\xfamero muito grande, para valerem uma prova perfeita.")
A.f1L=new B.e(128.52,"Isto \xe9, para provarem todas juntas que \xe9 imposs\xedvel que o acusado n\xe3o seja culpado.")
A.esF=new B.e(134.18,"Acrescentarei ainda que as provas imperfeitas, as quais o acusado nada responde de satisfat\xf3rio, embora deva, se \xe9 inocente, termeio de justificar-se, se torna por")
A.exi=new B.e(145.08,"isso mesmo provas perfeitas.")
A.eEL=new B.e(147.5,"\xc9 toda via mais f\xe1cil sentir essa certeza moral de um delito do que defini-las atamente.")
A.evW=new B.e(153.56,"Eis o que me faz encarar como s\xe1bia a lei que, em algumas na\xe7\xf5es, d\xe1 o juiz principal a assessores que o magistrado n\xe3o escolheu, mas")
A.eIz=new B.e(162.44,"que a sorte designau livremente, porque ent\xe3o a ignor\xe2ncia que julga por sentimento est\xe1 menos sujeita ao erro de...")
A.eXJ=new B.e(170.88,"o menstru\xeddo que decide segundo a incerto opini\xe3o.")
A.ev9=new B.e(174.36,"Quando as leis s\xe3o claras e precisas, o dever do juiz limita-se a constata\xe7\xe3o do fato.")
A.eLh=new B.e(180.48,"Se s\xe3o necess\xe1rias destrez e habilidade na investiga\xe7\xe3o das provas de um delito, se se requerem clareias e precis\xe3o na maneira de apresentar o seu resultado,")
A.eNY=new B.e(190.9,"para julgar segundo esse mesmo resultado, basta o simples bom senso, guia menos enganador do...")
A.f_Y=new B.e(197.72,"Que todos saber de um juiz acostumado a s\xf3 procurar culpados por toda parte e levar tudo ao sistema que adotou segundo seus estudos.")
A.eA1=new B.e(206.98,"Felizes as na\xe7\xf5es entre as quais o conhecimento das leis n\xe3o \xe9 uma ci\xeancia.")
A.eyd=new B.e(212.74,"Lei s\xe1bia e cujos efeitos s\xe3o sempre felizes, \xe9 a que prescreve que cada um seja julgado por seus iguais.")
A.eBr=new B.e(220.42,"Por qu\xea?")
A.eAw=new B.e(221.2,"Quando se trata da fortuna e da liberdade de um cidad\xe3o, Todos os sentimentos inspirados pela desigualdade devem silenciar.")
A.ePF=new B.e(229.83,"Ora, o desprezo com o qual o homem poderoso olha para a v\xedtima do infort\xfanio e a indigna\xe7\xe3o que experimenta o homem de condi\xe7\xe3o med\xedocre ao")
A.eTh=new B.e(239.33,"ver o culpado que est\xe1 acima dele por sua condi\xe7\xe3o s\xe3o sentimentos perigosos que n\xe3o existem nos julgamentos.")
A.exh=new B.e(247.07,"Quando culpado e o ofendido est\xe3o em condi\xe7\xf5es desiguais, os ju\xedzes devem ser escolhidos metade entre os iguais do acusado e metade entre os do ofendido")
A.eOz=new B.e(257.43,"para contrabalan\xe7ar a c\xednios interesses pessoais que modificam, mal-grado nosso, as apar\xeancias.")
A.eQi=new B.e(265.07,"dos objetos e para s\xf3 deixar falar a verdade e as leis.")
A.ey8=new B.e(269.75,"Igualmente, justo que o culpado possa recusar um certo n\xfamero dos ju\xedzes que ele forem suspeitos, e se o acusado gozar constantemente desse direito, exerc\xea-lo")
A.eIE=new B.e(280.05,"a com reserva, porque de outro modo pareceria conden\xe1-se a si mesmo.")
A.f1O=new B.e(284.81,"Sejam p\xfablicos os julgamentos, sejam tamb\xe9m as provas do crime e a opini\xe3o que \xe9 talvez o \xfanico la\xe7o das sociedades por afrei o aviol\xeancia e")
A.eB6=new B.e(294.84,"as paix\xf5es.")
A.eJf=new B.e(296.04,"O povo dir\xe1, n\xe3o somos escravos, mas protegidos pelas leis.")
A.eOA=new B.e(300.78,"Esse sentimento de seguran\xe7a que inspira a coragem equivale a um tributo para o soberano que compreende os seus verdadeiros interesses.")
A.eMd=new B.e(309.32,"N\xe3o entrar\xe9 em outros por menores sobre as precau\xe7\xf5es que ex\xedgio o estabelecimento dessas esp\xe9cies de institui\xe7\xf5es, para aqueles aos quais \xe9 necess\xe1rio tudo dizer, tudo")
A.eWN=new B.e(319.84,"eu diria inutilmente.")
A.ckt=w([A.eGW,A.eFI,A.f0B,A.eNN,A.f0S,A.exI,A.eNn,A.eVu,A.euN,A.eFD,A.eOL,A.eYi,A.eUk,A.eXk,A.eZy,A.eWk,A.f1a,A.f1L,A.esF,A.exi,A.eEL,A.evW,A.eIz,A.eXJ,A.ev9,A.eLh,A.eNY,A.f_Y,A.eA1,A.eyd,A.eBr,A.eAw,A.ePF,A.eTh,A.exh,A.eOz,A.eQi,A.ey8,A.eIE,A.f1O,A.eB6,A.eJf,A.eOA,A.eMd,A.eWN],x.v)
A.eEJ=new B.e(0,"\xc9 importante, em toda boa legisla\xe7\xe3o, determinar de maneira exata o grau de confian\xe7a que se deve dar \xe0s testemunhas e a natureza das provas necess\xe1rias")
A.eLE=new B.e(11.36,"para constatar o delito.")
A.euP=new B.e(13.42,"Todo homem razo\xe1vel, isto \xe9, todo homem que puser liga\xe7\xe3o em suas ideias e que experimentar as mesmas sensa\xe7\xf5es que os outros homens poder\xe1 ser recebido")
A.eFf=new B.e(23.92,"em testemunho.")
A.eJC=new B.e(25.2,"Mas a confian\xe7a que se lider deve medir-se pelo interesse que ele tem de dizer ou n\xe3o dizer a verdade.")
A.ezy=new B.e(32.68,"\xc9 pois, por motivos fr\xedvolos e absurdos, que as leis n\xe3o admitem testemunhos nem as mulheres, por causa de sua franqueza, nem os condenados, porque estes")
A.ez8=new B.e(43.32,"morreram civilmente, nem as pessoas com nota de inf\xe2mia, porque em todos esses casos uma testemunha pode dizer a verdade, quando n\xe3o tem nenhum interesse em")
A.eMG=new B.e(54.28,"mentir.")
A.eIa=new B.e(55,"Entre os abusos de palavras que tiveram certa influ\xeancia sobre os neg\xf3cios deste mundo, um dos mais not\xe1veis \xe9 o que faz considerar como nulo, o")
A.evA=new B.e(64.54,"depoimento de um culpado j\xe1 condenado.")
A.eWO=new B.e(67.48,"Graves juros consultos fazem este racioc\xednio.")
A.erW=new B.e(71,"Este homem foi atingido por morte civil.")
A.eVX=new B.e(74.08,"Ora, um morto j\xe1 n\xe3o \xe9 capaz de nada.")
A.f13=new B.e(77.02,"Muitas v\xedtimas se sacrificaram a essa vamet\xe1fora, e muitas vezes se tem contestado, s\xe9riamente, a verdade santa, o direito de prefer\xeancia sobre as formas judici\xe1rias.")
A.eVj=new B.e(88.1,"Sem d\xfavida, \xe9 preciso que os depoimentos de um culpado j\xe1 condenado n\xe3o possam retardar o curso da justi\xe7a.")
A.eMR=new B.e(95.42,"Mas por que, ap\xf3s a senten\xe7a, n\xe3o conceder aos interesses da verdade e a terr\xedvel situa\xe7\xe3o do culpado, alguns instantes ainda, para justificar se poss\xedvel.")
A.eZw=new B.e(106.4,"ou aos seus c\xfamplices ou as pr\xf3prios, com depoimentos novos que mudam a natureza do fato.")
A.eWv=new B.e(112.44,"As formalidades e criteriosas pro-crastina\xe7\xf5es s\xe3o necess\xe1rias nos processos criminais, ou porque n\xe3o deixam nada a arbitrariedade do juiz, ou porque fazem compreender ao povo,")
A.eKx=new B.e(124.66,"que os julgamentos s\xe3o feitos com solenidade e segundo as regras, e n\xe3o precipitadamente, ditados por interesse.")
A.eAF=new B.e(132.7,"ou, finalmente, porque a maior parte dos homens, escravos do h\xe1bito e mais inclinados a sentir do que raciocinar, fazem assim uma ideia mais algusta das")
A.eZM=new B.e(142.82,"fun\xe7\xf5es do magistrado.")
A.eMT=new B.e(144.52,"A verdade, muitas vezes, demasiado simples ou demasiado complicada, tem necessidade de certa pomp exterior para merecer o respeito do povo.")
A.eHp=new B.e(154.6,"As formalidades, por\xe9m, devem ser fixadas por leis nos limites em que n\xe3o possam prejudicar a verdade.")
A.eCH=new B.e(162.36,"De outro modo, seria uma nova fonte de inconvenientes funestos.")
A.eET=new B.e(166.81,"Deci eu, que se podia admitir em testemunho, toda pessoa que n\xe3o tem nenhum interesse em mentir.")
A.eVd=new B.e(173.81,"Deve, pois, conceder-se a testemunha, mais ou menos confian\xe7a, a propor\xe7\xf5es do \xf3dio ou da amizade que ela tenha o acusado e de outras rela\xe7\xf5es")
A.eSd=new B.e(183.35,"mais ou menos estreitas que ambos mantenham.")
A.eXx=new B.e(186.33,"Uma s\xf3 testemunha n\xe3o basta, porque negando o acusado, o que a testemunha firma, n\xe3o h\xe1 nada de certo e a justi\xe7a deve ent\xe3o respeitar o")
A.eAA=new B.e(195.77,"direito que cada um tem de ser julgado e nocente.")
A.eTw=new B.e(199.81,"Adidar-se as testemunhas um cr\xe9dito tanto mais circunspecto, quanto mais atrose s\xe3o os crimes e mais enveros\xedmeis as circunst\xe2ncias.")
A.eRa=new B.e(209.8,"Tais s\xe3o, por exemplo, as acusa\xe7\xf5es de magia e as a\xe7\xf5es gratuitamente cru\xe9is.")
A.ePG=new B.e(215.64,"No primeiro caso, \xe9 melhor acreditar que as testemunhas m\xeaten, porque \xe9 mais comum ver v\xe1rios homens caluniarem de concerto, por \xf3dio ou por ignor\xe2ncia, do")
A.f1T=new B.e(225.64,"que ver um s\xf3 homem exercer um poder que Deus recusou a todo ser criado.")
A.eXE=new B.e(231.04,"Da mesma forma, n\xe3o se deve admitir com precipita\xe7\xe3o a acusa\xe7\xe3o de uma crueldade sem motivos, porque o homem s\xf3 \xe9 cruel por interesse, por \xf3dio")
A.f_L=new B.e(240.42,"ou por temor.")
A.eLl=new B.e(241.88,"O cora\xe7\xe3o humano \xe9 incapaz de um sentimento in\xfatil.")
A.eFt=new B.e(245.4,"Todos os seus sentimentos s\xe3o o resultado das impress\xf5es que os objetos causaram sobre os sentidos.")
A.eWB=new B.e(251.56,"Deve igualmente dar-se menos cr\xe9dito a um homem que \xe9 membro de uma ordem, ou de uma casta, ou de uma sociedade particular, cujos costumes")
A.eIj=new B.e(260.42,"e m\xe1ximas s\xe3o em geral desconhecidos, ou diferem dos usos comuns, porque al\xe9m de suas pr\xf3prias paix\xf5es, este homem tem ainda as paix\xf5es da sociedade da")
A.ezh=new B.e(270.44,"qual faz parte.")
A.exk=new B.e(271.92,"Enfim, os depoimentos das testemunhas devem devem ser quase nulos quando se trata de algumas palavras das quais se quer fazer um crime, porque o tom,")
A.etd=new B.e(281.25,"os gestos e tudo que precede ou segue as diferentes ideias que os homens ligam a suas palavras alteram e modificam de tal modo os discursos,")
A.eSu=new B.e(291.49,"que \xe9 quase imposs\xedvel repetir-los com exatid\xe3o.")
A.eLn=new B.e(294.41,"As a\xe7\xf5es violentas que constituem os verdadeiros delitos deixam tra\xe7os not\xe1veis na maioria das circunst\xe2ncias que as acompanham e \xe9 feitos que das mesmas derivam.")
A.f1E=new B.e(305.23,"Mas as palavras n\xe3o deixam vest\xedgio e s\xf3 subsistem na mem\xf3ria, quase sempre em fiel e muitas vezes influenciadas dos que as ouviram.")
A.eLz=new B.e(315.13,"\xc9 pois infinitamente mais f\xe1cil fundar uma cal\xfania sobre discursos do que sobre a\xe7\xf5es, pois o n\xfamero das circunst\xe2ncias que se alegam para provar a\xe7\xf5es fornece")
A.eMn=new B.e(326.25,"ao acusado mais recursos para justificar-se.")
A.eGX=new B.e(329.49,"Ao passo que um delito de palavras n\xe3o apresenta de ordin\xe1rio, nem o meio de justifica\xe7\xe3o.")
A.cPF=w([A.eEJ,A.eLE,A.euP,A.eFf,A.eJC,A.ezy,A.ez8,A.eMG,A.eIa,A.evA,A.eWO,A.erW,A.eVX,A.f13,A.eVj,A.eMR,A.eZw,A.eWv,A.eKx,A.eAF,A.eZM,A.eMT,A.eHp,A.eCH,A.eET,A.eVd,A.eSd,A.eXx,A.eAA,A.eTw,A.eRa,A.ePG,A.f1T,A.eXE,A.f_L,A.eLl,A.eFt,A.eWB,A.eIj,A.ezh,A.exk,A.etd,A.eSu,A.eLn,A.f1E,A.eLz,A.eMn,A.eGX],x.v)
A.f0v=new B.e(0,"As acusa\xe7\xf5es secretas s\xe3o um abuso manifesto, mas consagrado e tornado necess\xe1rio em v\xe1rios governos pela fraqueza de sua constitui\xe7\xe3o.")
A.f0G=new B.e(8.82,"T\xe1 o uso, torno os homens falsos e p\xe9rfidos.")
A.eZ_=new B.e(12.04,"Aquele que suspeitam, delatorno, seu considerad\xe3o, v\xea nele logo um inimigo.")
A.euQ=new B.e(17.44,"Costumo ent\xe3o mascarar-se os pr\xf3prios sentimentos, e o h\xe1bito de ocult\xe1-los a outra em, faz que cedo seja um de simulados a si mesmo.")
A.eQn=new B.e(26.16,"Como os homens que chegaram a esse ponto funesto s\xe3o dignos de piadade?")
A.eJ7=new B.e(30.67,"Desorientados, sangu\xedais, sem princ\xedpios est\xe1veis, vagam ao acaso no vasto mar da incerteza, preocupados exclusivamente escapar aos monstros que os amea\xe7am.")
A.eI1=new B.e(41.67,"Um futuro cheio de mil perigos invenena para eles os momentos presentes.")
A.f0J=new B.e(46.61,"Os prazeres dur\xe1veis da tranquilidade, da seguran\xe7a, eles s\xe3o desconhecidos.")
A.eEy=new B.e(51.75,"Se gozaram apressadamente na confus\xe3o de alguns instantes de felicidade espalhados aqui ali sobre o triste curso de sua desgra\xe7ada vida, bastar\xe3o para consol\xe1-los de")
A.eyC=new B.e(63.28,"ter vivido.")
A.eBz=new B.e(64.56,"Ser\xe1 entre tais homens que encontraremos soldados entrepidos defensores da P\xe1tria e do Trono?")
A.eIg=new B.e(70.56,"Axaremos entre eles magistrados incorrupt\xedveis, que saibam sustentar e desenvolver os verdadeiros interesses do soberano, com uma elocuencia livre e patri\xf3tica, que dep\xf5e ao mesmo tempo,")
A.ePw=new B.e(83.58,"aos p\xe9s do Monarca, os tributos e as ben\xe7\xe3os de todos os cidad\xe3os, que levem ao pal\xe1cio dos grandes e ao humilde teto do pobre, a")
A.eEo=new B.e(93.01,"seguran\xe7a, a paz, a confian\xe7a, e que denhe ao trabalho e a ind\xfastria a esperan\xe7a de uma sorte cada vez mais doce.")
A.etP=new B.e(101.87,"\xc9 sobretudo este \xfaltimo sentimento que reanimos estados e lhes d\xe1 uma vida nova.")
A.eQF=new B.e(107.97,"Quem poder\xe1 defender-se da cal\xfania, quando esta se arma com um escudo mais s\xf3lido da tirania, o sigilo?")
A.eXq=new B.e(115.55,"O miser\xe1vel governo aquelho em que o soberano suspeitam o inimigo em cada s\xfadito e se v\xea for\xe7ado para garantir a tranquilidade p\xfablica a perturbar de")
A.erR=new B.e(126.25,"cada cidad\xe3o.")
A.eZx=new B.e(127.72,"quais s\xe3o poes os motivos sobre os quais se apoiam os que justificam as acusa\xe7\xf5es e as penas secretas.")
A.eD0=new B.e(134.38,"A tranquilidade p\xfablica, a seguran\xe7a e a manuten\xe7\xe3o da forma de gore, \xe9 mister confessar que estranha constitui\xe7\xe3o \xe9 aquela em que o governo que tem")
A.eyD=new B.e(143.96,"porcia for\xe7a e a opini\xe3o, ainda mais poderosa do que a for\xe7a, parece toda via temer cada cidad\xe3o.")
A.eKA=new B.e(152,"Receia-se que o acusador n\xe3o esteja em seguran\xe7a?")
A.eHs=new B.e(155.13,"As leis s\xe3o ent\xe3o insuficientes para defend\xea-lo, e os s\xfaditos s\xe3o mais poderosos do que o soberano e as leis.")
A.f1w=new B.e(162.41,"Dezeja-se a salvar o delator da inf\xe2mea a que se exp\xf5e?")
A.eDR=new B.e(166.41,"Seria ent\xe3o confessar que se autorizam as cal\xfanias secretas, mas que se punem as cal\xfanias p\xfablicas?")
A.eva=new B.e(173.07,"Apoiar-se a una natureza do delito?")
A.eHW=new B.e(175.44,"Se o governo for bastante infeliz para considerar como crime, certos atos indiferentes ou mesmo \xfateis ao p\xfablico, ter\xe1 raz\xe3o.")
A.eDL=new B.e(184.4,"As acusa\xe7\xf5es e os julgamentos nesse caso jamais seriam bastante secretos.")
A.f0T=new B.e(189.68,"Pode haver, por\xe9m, um delito, isto \xe9, uma ofensa sociedade, que n\xe3o seja do interesse de todos punir publicamente.")
A.ewO=new B.e(197.66,"Respeito todos os governos, n\xe3o falo de nenhum em particular, e sei que h\xe1 circunst\xe2ncias em que os abusos parecem de tal modo inerentes a constitui\xe7\xe3o")
A.eRT=new B.e(207.1,"de um estado que n\xe3o parece poss\xedvel desarraig\xe1-los sem destruir o corpo pol\xedtico.")
A.euY=new B.e(213.14,"Mas se eu tivesse de editar novas leis em algum canto isolado do universo, minha m\xe3o trem-los se recusaria autorizar as acusa\xe7\xf5es secretas, julgaria ver")
A.eGB=new B.e(223.2,"toda posteridade e responsabilizar-me pelos malis atroses que elas acarretam.")
A.eFj=new B.e(228.73,"J\xe1 o Dice Montesquieu, as acusa\xe7\xf5es p\xfablicas s\xe3o conformes ao Esp\xedrito do Governo Republicano, no qual o Zelo do Bem-Geral deve ser a primeira paix\xe3o")
A.eJv=new B.e(239.11,"do cidad\xe3os.")
A.eJA=new B.e(240.41,"Nas monarquias, em que o amor da patria \xe9 muito fraco pela pr\xf3pria natureza do Governo, \xe9 s\xe1bia a institui\xe7\xe3o de magistrados encarregados de acusar, em")
A.eJB=new B.e(250.99,"nome do p\xfablico os infratores das leis.")
A.euj=new B.e(254.19,"Mas todo governo, republicano ou mon\xe1rquico deve inflingir ao calunyador a pena que o acusado sofreu, se ele for ocupado.")
A.cP8=w([A.f0v,A.f0G,A.eZ_,A.euQ,A.eQn,A.eJ7,A.eI1,A.f0J,A.eEy,A.eyC,A.eBz,A.eIg,A.ePw,A.eEo,A.etP,A.eQF,A.eXq,A.erR,A.eZx,A.eD0,A.eyD,A.eKA,A.eHs,A.f1w,A.eDR,A.eva,A.eHW,A.eDL,A.f0T,A.ewO,A.eRT,A.euY,A.eGB,A.eFj,A.eJv,A.eJA,A.eJB,A.euj],x.v)
A.eNb=new B.e(0,"Nossas leis proibem os interrogat\xf3rios suggestivos, isto \xe9.")
A.ePY=new B.e(4.48,"Os que se fazem sobre o fato mesmo do delito, porque, segundo os nossos j\xfaris consultos, s\xf3 se devem terrogar sobre a maneira pela qual o")
A.eu0=new B.e(13.58,"crime foi cometido e sobre as circunst\xe2ncias que o acompanham.")
A.eQM=new B.e(17.8,"Um ju\xedze n\xe3o pode, com tudo, permitir as quest\xf5es diretas que surgiram ao acusado uma resposta imediata.")
A.eyv=new B.e(25.26,"O ju\xedze que interroga dizem os criminalistas s\xf3 deve ir ao fato indiretamente e nunca em linha reta.")
A.eZE=new B.e(33.94,"estabeleceu esse m\xe9todo para evitar sugerir ao acusado uma resposta que o salve, ou porque foi considerada coisa monstruosa e contra natureza, um homem acusasse assim")
A.eIh=new B.e(45.16,"mesmo, qualquer que tenha sido fim-visado com a proibi\xe7\xe3o dos interrogat\xf3rios, as sugestivos, fez-se cair as leis numa contradi\xe7\xe3o bem not\xf3ria, pois que ao")
A.eEu=new B.e(55.66,"mesmo tempo se autorizou a tortura, haver\xe1 com o efeito interrogat\xf3rio mais sugestivo do que a dor?")
A.erK=new B.e(62.32,"O celerado robusto que pode evitar uma pena longa e rigorosa, sofrendo com for\xe7a tormentos de um instante, guardam sil\xeancio obstinado e se v\xea absolvido.")
A.f1J=new B.e(73.95,"Mais a quest\xe3o arranca o homem fraco, uma confiss\xe3o pela qual ele se livra da dor presente, que o afeta mais fortemente do que todos os")
A.eED=new B.e(83.59,"males futuros.")
A.eBs=new B.e(85.11,"E se um interrogat\xf3rio especial \xe9 contr\xe1rio a natureza, obrigando a acusar-se a si mesmo, n\xe3o ser\xe1 ele constrangido a isso mais violentamente pelos tormentos")
A.etE=new B.e(96.65,"e as convuls\xf5es da dor?")
A.eI0=new B.e(98.24,"Os homens, por\xe9m, se ocupam muito mais em sua norma de conduta, com a diferen\xe7a das palavras do que com andas coisas.")
A.eWL=new B.e(106.64,"Observemos finalmente que aquele que se obstina n\xe3o responder ao interrogat\xf3rio, a que a submetido merece sofrer uma pena que deve ser fixada pelas leis.")
A.eMh=new B.e(117.77,"\xe9 mist\xe9rio que essa pena seja muito pesada, porque o sil\xeancio de um criminoso, perante o juiz que o interroga, \xe9 para a sociedade, um esc\xe2ndalo,")
A.ezB=new B.e(127.81,"e a justi\xe7a uma ofensa que compre prevenir tanto quanto poss\xedvel.")
A.eNR=new B.e(132.87,"Mas essa pena particular j\xe1 n\xe3o \xe9 necess\xe1ria quando o crime j\xe1 foi constatado e o criminoso convencido.")
A.eJG=new B.e(140.11,"pois nesse caso, o interrogat\xf3rio se torne \xfatil.")
A.eNq=new B.e(143.93,"Semelhantemente, as confiss\xf5es do acusado n\xe3o s\xe3o necess\xe1rias quando provas suficientes demonstraram que ele \xe9 evidentemente culpado do crime de que se trata.")
A.eGk=new B.e(154.63,"Este \xfaltimo caso \xe9 o mais ordin\xe1rio e a experi\xeancia mostra que na maior parte dos processos criminais os culpados negam tudo.")
A.cuQ=w([A.eNb,A.ePY,A.eu0,A.eQM,A.eyv,A.eZE,A.eIh,A.eEu,A.erK,A.f1J,A.eED,A.eBs,A.etE,A.eI0,A.eWL,A.eMh,A.ezB,A.eNR,A.eJG,A.eNq,A.eGk],x.v)
A.eR2=new B.e(0,"Outra contradi\xe7\xe3o entre as leis e os sentimentos naturais exigir de um acusado o juramento de dizer a verdade quando ele tem o maior interesse em")
A.eSx=new B.e(9.02,"Calala, como se o homem pudesse jurar de boa f\xe9 que vai contribuir para sua pr\xf3pria destrui\xe7\xe3o?")
A.eNu=new B.e(15.8,"Como se o mais das vezes a voz do interesse n\xe3o abafasse no cora\xe7\xe3o humano, a da religi\xe3o?")
A.eRL=new B.e(22.19,"A hist\xf3ria de todos os s\xe9culos prova que esse don sagrado do c\xe9u \xe9 a coisa de que mais se abusa.")
A.eGa=new B.e(29.35,"E como a respeitar\xe3o celerados se elediariamente o trajado pelos homens considerados mais s\xe1bios e mais virtuosos?")
A.eRk=new B.e(37.69,"Os motivos que a religi\xe3o op\xf5e ao temor dos tormentos e ao amor a vida s\xe3o quase sempre fracos demais porque n\xe3o impressionam os sentidos.")
A.eIB=new B.e(47.33,"As coisas do c\xe9u est\xe3o submetidas a lei se inteiramente diversa.")
A.eT7=new B.e(51.5,"das das Terra.")
A.eAD=new B.e(52.88,"Por que comprometer essas leis umas com as outras?")
A.eFV=new B.e(55.98,"Por que colocar o homem na atronza alternativa de offender a Deus ou perder-se?")
A.eS4=new B.e(61.36,"En n\xe3o deixar ao acusado se n\xe3o \xe9 escolha de ser mal crist\xe3o ou martir do juramento.")
A.esU=new B.e(67.24,"Destr\xf3i-se dessa forma toda a for\xe7a dos sentimentos religiosos.")
A.erF=new B.e(71.72,"\xdanico apoio da honestidade no cora\xe7\xe3o da maior parte dos homens, e pouco a pouco os juramentos n\xe3o s\xe3o mais do que uma simples formalidade sem")
A.eT8=new B.e(81.5,"consequ\xeancias.")
A.es0=new B.e(82.96,"Consulte-se \xe0 experi\xeancia, e se reconhecer\xe1 que os juramentos s\xe3o in\xfateis, pois n\xe3o h\xe1 ju\xedse que n\xe3o convenha que jamais o juramento faz o acusado")
A.eOh=new B.e(93,"de zer a verdade.")
A.eYA=new B.e(94.52,"a raz\xe3o faz ver que assim deve ser, porque todas as leis opostas aos sentimentos naturais do homem s\xe3o v\xe3s e conseguintemente funestas.")
A.eXi=new B.e(104.86,"Tais leis podem ser comparadas a um Dic que se elevasse diretamente no meio das \xe1guas de um rio para interromper-lhe o curso, ou o")
A.eFq=new B.e(114.12,"Dic que \xe9 imediatamente derrubado pela torrente que o leva, ou se forma debaixo dele um abismo que umina e o distr\xf3i insensivelmente.")
A.cwa=w([A.eR2,A.eSx,A.eNu,A.eRL,A.eGa,A.eRk,A.eIB,A.eT7,A.eAD,A.eFV,A.eS4,A.esU,A.erF,A.eT8,A.es0,A.eOh,A.eYA,A.eXi,A.eFq],x.v)
A.eQk=new B.e(0,"\xc9 uma barb\xe1ria consagrada pelo uso na maioria dos governos aplicar a tortura a um acusado enquanto se faz o processo.")
A.eCy=new B.e(8.8,"Quer para arrancar dele a confiss\xe3o do crime?")
A.etc=new B.e(11.62,"Quer para esclarecer as contradi\xe7\xf5es em que caiu?")
A.eFu=new B.e(14.46,"Quer para descobrir os c\xfamplices ou outros?")
A.exq=new B.e(17.28,"Cremes de que n\xe3o \xe9 acusado, mais do qual poderia ser culpado?")
A.eH1=new B.e(21.72,"Querem, enfim, porque sofistas incompriens\xedveis pretenderam que a tortura porgava em f\xe2mia.")
A.eUw=new B.e(28.17,"Um homem n\xe3o pode ser considerado culpado antes da senten\xe7a do juiz, e a sociedade s\xf3 lhe pode retirar a prote\xe7\xe3o p\xfablica, depois que ele se")
A.eKQ=new B.e(37.33,"convenceu de ter violadas condi\xe7\xf5es com as quais estiver a de acordo.")
A.f0h=new B.e(42.01,"O direito da for\xe7a s\xf3 pode, pois autorizar um juiz a infligir uma pena a um cidad\xe3o quando ainda se duvida se ele \xe9 inocente ocupado.")
A.ezV=new B.e(51.47,"Exuma proposi\xe7\xe3o bem simples, ou delito \xe9 certo?")
A.f24=new B.e(55.44,"Ou \xe9 incerto.")
A.esK=new B.e(56.74,"Se \xe9 certo, s\xf3 deve ser punido com a pena fixada pela lei, e a tortura \xe9 in\xfatil, pois j\xe1 n\xe3o se tem necessidade das confiss\xf5es")
A.eFK=new B.e(65.04,"do acusado.")
A.eVG=new B.e(66.16,"Se o delito \xe9 incerto, n\xe3o \xe9 de ondo atormentar o inocente.")
A.eAL=new B.e(70.58,"Com efeito, perante as leis, \xe9 inocente aquele cujo delito n\xe3o se provou.")
A.evz=new B.e(75.86,"Qual o fim pol\xedtico dos castigos?")
A.eS2=new B.e(78.34,"O terror que impremen os cora\xe7\xf5es inclinados ao crime.")
A.f0k=new B.e(82.16,"Mas que se deve pensar das torturas?")
A.evP=new B.e(84.96,"Esse supl\xedcio secreto, que a tirania emprega, na obscuridade das pris\xf5es e que se reservam tanto ao inocente como ocupado.")
A.f0f=new B.e(94.04,"Importa que nenhum delito conhecido fica impone, mas nem sempre \xe9 \xfatil descobrir o autor de um delito encoberto nas trevas da incerteza.")
A.f0Q=new B.e(103.15,"Um crime j\xe1 cometido, para o qual j\xe1 n\xe3o h\xe1 rem\xe9dio, s\xf3 pode ser punido pela sociedade pol\xedtica para impedir que os outros homens cometam outros")
A.eEp=new B.e(112.85,"semelhantes pela esperan\xe7a da impunidade.")
A.eFY=new B.e(115.99,"Se a verdade que a maioria dos homens respeita as leis pelo temor ou pela virtude, se \xe9 prov\xe1vel que um cidad\xe3o prefira seguilas a viol\xe1")
A.eOS=new B.e(124.99,"-las, o juiz que ordena tortura exp\xf5e-se constantemente a tormentar inocentes.")
A.eDY=new B.e(131.37,"Direi ainda que \xe9 mostruoso e absurdo exigir que um homem seja acusador de si mesmo e procurar fazer na ser a verdade pelos tormentos, como")
A.eKC=new B.e(141.47,"se essa verdade residisse nos m\xfasculos e nas fibras no infeliz.")
A.eFm=new B.e(146.11,"A lei que autoriza a tortura \xe9 uma lei que diz, homens, resiste a dor.")
A.erD=new B.e(151.87,"A natureza vos deu um amor invenc\xedvel ao vosso ser, e o direito inalien\xe1vel de vos defender-des.")
A.f_u=new B.e(159.04,"Mas eu quero criar em voz um sentimento interamente contr\xe1rio.")
A.esO=new B.e(163.82,"Quero inspirar-vos um \xf3dio de voz mesmos, ordeno-vos que vos tom\xeas-vos os pr\xf3prios acusadores, e de g\xe1s, enfim, a verdade, ao meio das")
A.eZS=new B.e(174.14,"torturas que vos quebrar\xe3o os ossos e vos dilacera\xe7\xe3o os m\xfasculos.")
A.f_h=new B.e(179.07,"Esse meio infame de descobrir a verdade \xe9 o monumento da barba relegisla\xe7\xe3o dos nossos antepassados, que honravam com o nome de julgamento de Deus as")
A.f0F=new B.e(189.91,"provas de fogo, as da \xe1gua fervendo e a sorte incerta dos combates.")
A.eKM=new B.e(195.84,"Como se os elos dessa corrente eterna, cujo origem est\xe1 no seio da divindade, pudessem desunir-se ou romper-se a cada instante, ao sabor dos")
A.eKl=new B.e(205.86,"caprichos e das fr\xedvolas institui\xe7\xf5es dos homens.")
A.eGr=new B.e(209.82,"A \xfanica diferen\xe7a existente entre a tortura e as provas de fogo \xe9 que a tortura s\xf3 prova o crime quando o acusado quer confessar.")
A.eWb=new B.e(219.1,"Ao passo que as provas queimantes deixavam uma marca exterior, considerada como prova do crime.")
A.eN_=new B.e(225.55,"Toda via, essa diferen\xe7a \xe9 mais aparente do que real.")
A.eK4=new B.e(230.17,"O acusado \xe9 t\xe3o capaz de n\xe3o confessar o que se exige dele, quanto era outra hora de impedir, sem fraude, os efeitos do fogo e")
A.eVf=new B.e(239.15,"da \xe1gua fervendo.")
A.eSs=new B.e(240.67,"Todos os atos da nossa vontade s\xe3o proporcionais a for\xe7a das impress\xf5es sens\xedveis que os causam, e a sensibilidade de todo o homem \xe9 limitada.")
A.esp=new B.e(250.63,"Ora, se a impress\xe3o da dor se torna muito forte para ocupar.")
A.eUR=new B.e(254.89,"todo o poder da alma, ela n\xe3o deixa a quem a sofre nenhuma outra atividade que exercice e n\xe3o tomar, no momento, havia mais curta para")
A.etj=new B.e(264.31,"evitar os tormentos atuais.")
A.eIU=new B.e(266.39,"Dessa forma, o acusado j\xe1 n\xe3o pode deixar de responder, pois n\xe3o poderia escapar as impress\xf5es do fogo e da \xe1gua.")
A.eO7=new B.e(274.17,"O inocente esclamar\xe1 ent\xe3o que \xe9 culpado para fazer se assar torturas que j\xe1 n\xe3o pode suportar, e o mesmo beio empregado para distinguir o inocente")
A.esg=new B.e(283.79,"do cr\xed de- mimoso, far\xe1 desaparecer toda a diferen\xe7a entre ambos.")
A.eZn=new B.e(288.31,"A tortura \xe9 muitas vezes um meio seguro de condenar o inocente fraco e de absorver o celerado robusto.")
A.ewR=new B.e(295.48,"\xc9 esse, de ordinario, o resultado terr\xedvel dessa barbara que se julga capaz de produzir a verdade, desse uso digno dos canibais, e que os romanos,")
A.eNA=new B.e(305.86,"mal grado \xe0 dureza dos seus costumes, reservavam exclusivamente aos escravos, v\xedtimas infelizes de um povo cuja ferrosa virtude tanto se tem gabado.")
A.f17=new B.e(316.19,"De dois homens igualmente nocentes ou igualmente culpados, aquele que for mais corajoso e mais robusto ser\xe1 absolvido.")
A.eX9=new B.e(324.77,"O mais fraco por\xe9m ser\xe1 condenado em virtude deste racioc\xednio.")
A.eUI=new B.e(329.69,"Eu, juiz, preciso encontrar um culpado.")
A.ePU=new B.e(332.96,"Tu, que \xe9 esvigoroso, soubesse resistir a dor, e por isso eu te absolvo.")
A.esb=new B.e(338.06,"Tu, que \xe9 fraco, c\xea deixa a for\xe7a dos tormentos, portanto, eu te condeno.")
A.eZa=new B.e(343.86,"Bem sei que uma confiss\xe3o arrancada pela viol\xeancia da tortura n\xe3o tem valor algum, mas, se n\xe3o confirmar, agora, o que confessaste, farte e atormentar de")
A.eNG=new B.e(353.86,"novo.")
A.eSY=new B.e(354.54,"O resultado da quest\xe3o depende depois de temperamento e de c\xe1lculo, que varia em cada homem na propor\xe7\xe3o de sua for\xe7a e sensibilidade.")
A.eEw=new B.e(362.92,"De maneira que, para prever o resultado da tortura, bastaria resolver o problema seguinte, mais digno de um matem\xe1tico, do que de um juiz, conhecidas a")
A.ePm=new B.e(373.34,"for\xe7a dos m\xfasculos e a sensibilidade das fibras de um acusado, achar o grau de dor que obrigar\xe1 a confessar-se culpado de determinado crime.")
A.ev6=new B.e(382.56,"Interroga um acusado para conhecer a verdade, mas se t\xe3o dificilmente a distinguem no ar, nos gestos e na fisionomia de um homem tranquilo, como a")
A.eum=new B.e(391.76,"descobrir\xe3o nos tra\xe7os descompostos pelas convuls\xf5es da dor, quando todos os sinais que traem \xe0s vezes a verdade na fronte dos culpados estiverem alterados e confundidos.")
A.eYC=new B.e(403.18,"Toda a\xe7\xe3o violenta faz desaparecer as pequenas diferen\xe7as dos movimentos pelos quais se distinguem, \xe0s vezes a verdade da mentira.")
A.eUG=new B.e(411.44,"Resulta ainda do uso das torturas, uma consequ\xeancia bastante not\xe1vel \xe9 que o inocente se acha numa posi\xe7\xe3o pior que aducupado.")
A.erl=new B.e(420.08,"Com efeito, o inocente submetida quest\xe3o tem tudo contra si.")
A.ewx=new B.e(424.66,"Ou ser\xe1 condenado, se confessar o crime que n\xe3o cometeu, ou ser\xe1 absolvido, mas depois de sofrer tormentos que n\xe3o mereceu?")
A.ew3=new B.e(432.59,"O culpado ao contr\xe1rio tem por si um conjunto favor\xe1vel.")
A.eDi=new B.e(436.77,"Ser\xe1 absolvido se suportar a tortura com firmeza e evitarar o suplicios de que foi amea\xe7ado, sofrendo uma pena muito mais leve?")
A.eXg=new B.e(445.53,"Assim, o inocente tem tudo que perder.")
A.eNZ=new B.e(448.37,"O culpado s\xf3 pode ganhar.")
A.exP=new B.e(450.51,"Essas verdades s\xe3o sentidas a final, embora confusamente pelos pr\xf3prios legisladores, mas nem por isso suprimiram a tortura.")
A.eB9=new B.e(459.17,"Limitam-se achar que as confiss\xf5es do acusado pelos tormentos s\xe3o nulas se n\xe3o forem seguida confirmadas pelo juramento.")
A.eWC=new B.e(466.55,"Se por\xe9m, recusar-se a confirm\xe1-las ser\xe1 torturado de novo.")
A.ev2=new B.e(470.89,"Em alguns pa\xedses e segundo os certos juros consultos, essas audiosas viol\xeancias n\xe3o s\xe3o permitidas mais do que tr\xeas vezes.")
A.ePE=new B.e(478.53,"Em outros por\xe9m, segundo outros doutores, o direito de torturar fica inteiramente a descri\xe7\xe3o do juiz.")
A.eUA=new B.e(485.79,"\xc9 in\xfatil fundamentar essas reflex\xf5es com os inumer\xe1veis exemplos de nocentes que se confessaram culpados no meio de torturas.")
A.eB1=new B.e(493.97,"N\xe3o h\xe1 povo, n\xe3o h\xe1 s\xe9culo que n\xe3o possa citar os seus.")
A.eVb=new B.e(498.51,"Os homens s\xe3o sempre os mesmos.")
A.eCW=new B.e(500.76,"Vem as coisas presentes, sempre ocupassem com as consequ\xeancias.")
A.eWc=new B.e(504.92,"N\xe3o h\xe1 homem que, elevando suas ideias al\xe9m das primeiras necessidades da vida, n\xe3o tem ouvido a voz interior da natureza cham\xe1-lo assim, e n\xe3o")
A.eEn=new B.e(515.08,"tenha sido tentado a se lan\xe7ar de novo nos bra\xe7os dela.")
A.eVk=new B.e(519.24,"Mas o uso, esse tirando das almas vulgares, o cumprime e o ret\xe9m no erro.")
A.eqU=new B.e(525.37,"O segundo motivo pelo qual se submete a quest\xe3o, um homem que se suponcupado, \xe9 a esperan\xe7a de esclarecer as contradi\xe7\xf5es em que ele caiu nos")
A.eGG=new B.e(535.15,"interrogat\xf3rios que o fizeram sofrer.")
A.et9=new B.e(537.74,"Mais o medo do suplicio, a incerteza do julgamento que vai ser pronunciado, a solenidade dos processos, a majestade do juiz, a pr\xf3pria ignor\xe2ncia,")
A.eGN=new B.e(549.22,"igualmente comum a maior parte dos acusados inocentes ocupados, s\xe3o outras tantas raz\xf5es para fazer cair contra a adi\xe7\xe3o, n\xe3o s\xf3 inoc\xeancia que trem, como crime")
A.ez3=new B.e(560.48,"que procura ocultar-se.")
A.ePD=new B.e(562.2,"Poder se acredar que as contradi\xe7\xf5es t\xe3o ordin\xe1rias no homem ainda mesmo quando este tem o Esp\xedrito tranquilo, n\xe3o se multiplicar\xe3o nesses momentos de perturba\xe7\xe3o nos")
A.eT_=new B.e(573.48,"quais a ideia de escapar a um perigo iminente absorve toda a alma.")
A.eMv=new B.e(578.56,"Em terceiro lugar, submeter uma acusada \xe0 tortura para descobrir se ele \xe9 culpado de outros crimes, al\xe9m daquele de que \xe9 acusado, \xe9 fazer este")
A.ewp=new B.e(588.8,"odioso racioc\xednio.")
A.eY4=new B.e(590.75,"Tu \xe9 escupado de um delito.")
A.evq=new B.e(592.83,"\xc9 pois poss\xedvel que tenha escometido sem outros.")
A.ePf=new B.e(596.27,"Essa suspeita me preocupa.")
A.erp=new B.e(598.39,"Quero certificar-me.")
A.eDd=new B.e(599.89,"Vou empregar minha prova de verdade.")
A.eRt=new B.e(602.45,"As leis te far\xe3o sofrer pelos crimes que cometeixe, pelos que poderia escometer e por aqueles dos quais eu quero considerar te culpado.")
A.eQb=new B.e(611.36,"Aplica-se igualmente a quest\xe3o a um acusado para descobrir os seus c\xfamplices.")
A.eLY=new B.e(617.34,"Mas se est\xe1 provado que a tortura n\xe3o \xe9 nada menos do que um meio certo de descobrir a verdade, como far\xe1 ela conhecer os c\xfamplices,")
A.eHn=new B.e(626.36,"quando esse conhecimento \xe9 uma das verdades que se procuram.")
A.eI5=new B.e(630.28,"\xc9 certo que aquele que se acusa a si mesmo, mais facilmente acusar\xe1 a outra.")
A.erC=new B.e(635.56,"Al\xe9m disso, ser\xe1 justo a tormentar um homem pelos crimes de outro homem?")
A.eA3=new B.e(640.88,"N\xe3o podem descobrir se os c\xfamplices pelos interrogat\xf3rios do acusado e das testemunhas, pelo exame das provas e do corpo de delito em suma por todos")
A.eIe=new B.e(650.02,"os meios empregados para constatar o delito.")
A.eHg=new B.e(653.1,"Os c\xfamplices fogem quase sempre, logo que o companheiro \xe9 preso.")
A.ew2=new B.e(657.36,"S\xf3 em certeza da sorte que os espera, condena-os ao ex\xedlio, e livre a sociedade dos novos atentados que poderia reciar deles.")
A.eSo=new B.e(666.22,"Ao passo que o suplicio do culpado que ela tem nas m\xe3os, amedronta aos outros homens e os desvia do crime, sendo esse \xfanico fim dos")
A.exb=new B.e(674.82,"castigos.")
A.eDC=new B.e(675.92,"A pretensa necessidade de purgar a inf\xe2mia \xe9 ainda um dos absurdos motivos do uso das torturas.")
A.ew4=new B.e(682.59,"Um homem declarado em f\xe2mei pelas leis se torna puro porque confessa o crime enquanto lequebram os ossos.")
A.eJs=new B.e(689.15,"Poder\xe1 ador que \xe9 uma sensa\xe7\xe3o destruir a inf\xe2mea que \xe9 uma combina\xe7\xe3o moral?")
A.eUf=new B.e(694.94,"Ser\xe1 a tortura um cadinho e a infame \xe9 um corpo misto que dep\xf5e a nele tudo que tendem puro?")
A.eJp=new B.e(701.9,"Em verdade, abusos t\xe3o rid\xedculos n\xe3o deveriam ser tolerados no s\xe9culo XVIII.")
A.eP7=new B.e(707.34,"A infame n\xe3o \xe9 um sentimento sujeito \xe0s leis, ou regulado pela raz\xe3o.")
A.eCp=new B.e(712,"\xc9 obra exclusiva da opini\xe3o.")
A.eAI=new B.e(714.54,"Hora.")
A.eLS=new B.e(715.2,"Como a tortura torna inf\xe2nea, aquele que a sofre, \xe9 absurdo que se quira lavar desse modo a inf\xe2nea com a pr\xf3pria inf\xe2nea.")
A.eJ4=new B.e(722.94,"N\xe3o \xe9 dif\xedcil remontar a origem dessa lei estranha, porque os absurdos adotados por uma na\xe7\xe3o inteira se apoiam sempre em outras ideias estabelecidas e respeitadas")
A.eAu=new B.e(732.94,"nessa mesma na\xe7\xe3o.")
A.eLj=new B.e(734.41,"O uso de porgar a inf\xe2mea pela tortura parece ter sua fonte nas pr\xe1ticas da religi\xe3o, que tanto influ\xeancia exerce sobre o esp\xedrito dos homens de")
A.eIf=new B.e(743.47,"todos os pa\xedses e de todos os tempos.")
A.es7=new B.e(746.55,"A fenos em cima que as n\xf3duas contra\xeddas pela fraqueza humana, quando n\xe3o mereceram a colher eterna do ser supremo, s\xe3o purificadas em outro mundo por")
A.eSt=new B.e(756.25,"um fogo incompreens\xedvel.")
A.eDu=new B.e(758.53,"Ora, a inf\xe2mea \xe9 uma n\xf3dua civil.")
A.eAG=new B.e(761.98,"E uma vez que adorem o fogo do purgat\xf3rio apagam as manchas espirituais, porque os tormentos da quest\xe3o n\xe3o tirariam a n\xf3 do acivio da inf\xe2mia.")
A.eIA=new B.e(771.22,"Creio que se pode dar um origem, mais ou menos semelhante, ao uso que observam certos tribunais, desigir as confiss\xf5es do culpado, como essenciais para sua")
A.euk=new B.e(780.44,"condena\xe7\xe3o.")
A.esc=new B.e(781.72,"T\xe1 o uso, parece tirado do misterioso tribunal da penit\xeancia, no qual a confiss\xe3o dos pecados \xe9 parte necess\xe1ria dos sacramentos.")
A.eGw=new B.e(790.28,"\xc9 dessa forma que os homens abusam das luzes da revela\xe7\xe3o, e como essas luzes s\xe3o as \xfanicas que ilumina os s\xe9culos da ignor\xe2ncia, a elas")
A.eUS=new B.e(799.04,"\xe9 que a dose humanidade recorreu em todas as ocasi\xf5es, mais para fazer as aplica\xe7\xf5es mais falsas e mais infelizes.")
A.eY_=new B.e(806.66,"A solidez dos princ\xedpios que expusemos neste cap\xedtulo era conhecida dos legisladores romanos, que s\xf3 submetiam atorturos escravos, esp\xe9cie de homens sem direito a algum, e")
A.f0o=new B.e(817.64,"sem nenhuma parte nas vantagens da sociedade.")
A.eJx=new B.e(819.88,"esse princ\xedpio foram adotados na Inglaterra, na\xe7\xe3o que prova a excel\xeancia de suas leis pelos seus progresso nas ci\xeancias, pela superioridade do seu com\xe9rcio, pela extens\xe3o")
A.etN=new B.e(831.82,"de suas riquezas, por seu poder e por frequentes exemplos de coragem e de virtude.")
A.eYE=new B.e(837.45,"pol\xedtica.")
A.f_P=new B.e(838.65,"A Su\xe9cia, igualmente convencida da injusti\xe7a da tortura, j\xe1 n\xe3o permite o seu uso.")
A.ePp=new B.e(844.33,"Esse inf\xe2micostume foi abolido por um dos mais s\xe1bios monarcas da Europa, 12, que elevou a filosofia ao trono, e que, legislador Ben\xe9volo, amigo dos s\xfaditos,")
A.eP3=new B.e(855.61,"os tornou iguais e livres sobre a depend\xeancia das leis, \xfanica liberdade que homens razo\xe1veis para de esperar da sociedade, \xfanica igualdade que esta pode admitir.")
A.eUq=new B.e(866.6,"Enfim, as leis militares n\xe3o admitiram a tortura e se esta pudesse existirem em alguma parte, seria sem d\xfavida nos ex\xe9rcitos, compostos em grande parte da")
A.eAZ=new B.e(878,"esc\xf3ria das na\xe7\xf5es, coisa espantosa para quem n\xe3o refletiu sobre a tirania do uso.")
A.eRz=new B.e(883.78,"S\xe3o homens endurecidos nos mortic\xedneos e familiarizados com sangue que d\xe3o aos legisladores de um povo em paz, o exemplo de julgar os homens com mais")
A.eOK=new B.e(893.96,"humanidade.")
A.cJj=w([A.eQk,A.eCy,A.etc,A.eFu,A.exq,A.eH1,A.eUw,A.eKQ,A.f0h,A.ezV,A.f24,A.esK,A.eFK,A.eVG,A.eAL,A.evz,A.eS2,A.f0k,A.evP,A.f0f,A.f0Q,A.eEp,A.eFY,A.eOS,A.eDY,A.eKC,A.eFm,A.erD,A.f_u,A.esO,A.eZS,A.f_h,A.f0F,A.eKM,A.eKl,A.eGr,A.eWb,A.eN_,A.eK4,A.eVf,A.eSs,A.esp,A.eUR,A.etj,A.eIU,A.eO7,A.esg,A.eZn,A.ewR,A.eNA,A.f17,A.eX9,A.eUI,A.ePU,A.esb,A.eZa,A.eNG,A.eSY,A.eEw,A.ePm,A.ev6,A.eum,A.eYC,A.eUG,A.erl,A.ewx,A.ew3,A.eDi,A.eXg,A.eNZ,A.exP,A.eB9,A.eWC,A.ev2,A.ePE,A.eUA,A.eB1,A.eVb,A.eCW,A.eWc,A.eEn,A.eVk,A.eqU,A.eGG,A.et9,A.eGN,A.ez3,A.ePD,A.eT_,A.eMv,A.ewp,A.eY4,A.evq,A.ePf,A.erp,A.eDd,A.eRt,A.eQb,A.eLY,A.eHn,A.eI5,A.erC,A.eA3,A.eIe,A.eHg,A.ew2,A.eSo,A.exb,A.eDC,A.ew4,A.eJs,A.eUf,A.eJp,A.eP7,A.eCp,A.eAI,A.eLS,A.eJ4,A.eAu,A.eLj,A.eIf,A.es7,A.eSt,A.eDu,A.eAG,A.eIA,A.euk,A.esc,A.eGw,A.eUS,A.eY_,A.f0o,A.eJx,A.etN,A.eYE,A.f_P,A.ePp,A.eP3,A.eUq,A.eAZ,A.eRz,A.eOK],x.v)
A.eKd=new B.e(0,"Quando o delito \xe9 constatado e as provas s\xe3o certas, \xe9 justo conceder ao acusado o tempo e os meios de justificar-se, se lhe for")
A.eBA=new B.e(9.32,"poss\xedvel.")
A.eGp=new B.e(10.38,"\xc9 preciso, por\xe9m, que esse tempo seja bastante curto para n\xe3o retardar demais o castigo que deve seguir de perto.")
A.eKI=new B.e(17.93,"O crime, se sequ quiser que o mesmo sejam-feio \xfatil contra os celerados, um mal entendido amor da humanidade, poder\xe1 condenar logo essa presteza.")
A.eXe=new B.e(28.47,"A qual por\xe9m, ser\xe1 aprovada pelos que tiverem refletidos sobre os perigos m\xfaltiplos que as extremas procrastina\xe7\xf5es da legisla\xe7\xe3o fazem correr a inoc\xeancia.")
A.ez1=new B.e(39.15,"Cabe exclusivamente as leis, fixar o espa\xe7o de tempo que se deve empregar para a investiga\xe7\xe3o das provas do delito e o que se deve conceder")
A.eRf=new B.e(48.33,"ao acusado para a sua defesa.")
A.eMQ=new B.e(50.57,"Se o ju\xedste, v\xe9sse esse direito, estaria exercendo as fun\xe7\xf5es do lejos lador.")
A.eXA=new B.e(56.05,"Quando se trata desses crimes atrosis, cuja mem\xf3ria subsiste por muito tempo entre os homens, se os mesmos forem provados, n\xe3o deve haver nenhuma prescri\xe7\xe3o em")
A.eLs=new B.e(66.01,"favor do criminoso, que se subtraia o castigo pela fuga.")
A.exz=new B.e(70.16,"N\xe3o \xe9 esse, toda via o caso dos delitos ignorados e pouco consider\xe1veis.")
A.eyt=new B.e(74.88,"\xc9 mist\xe9rio fixar um tempo ap\xf3s o qual o acusado, bastante punido pelo exilho volunt\xe1rio, possa reaparecer sem reciar novos castigos.")
A.eFc=new B.e(83.8,"Com efeito, a obscuridade que envolviu por muito tempo o delito diminui muito a necessidade do exemplo e permite devolver ao cidad\xe3o sua condi\xe7\xe3o e seus")
A.eZL=new B.e(93.52,"direitos com o poder de torn\xe1-lo melhor.")
A.eYN=new B.e(96.04,"S\xf3 posso indicar aqui princ\xedpio gerais.")
A.eTG=new B.e(98.68,"Para fazer sua aplica\xe7\xe3o, precisa mistar considerar a legisla\xe7\xe3o existente, os usos do pa\xeds, as circunst\xe2ncias, limita-me acrescentar aqui para um povo que reconhecesse as")
A.eHh=new B.e(109.66,"vantagens das penas moderadas, se as leis abreviassem ou prolongassem a dura\xe7\xe3o dos processos e o tempo da prescri\xe7\xe3o, segundo a gravidade do delito, se a")
A.ex5=new B.e(119.74,"pris\xe3o provis\xf3ria e o exilho volunt\xe1rio, Fossem contados como uma parte da pena merecida pelo culpado, chegar-se e estabelecer assim uma justa progresso de castigo")
A.eDN=new B.e(130.1,"suaves para um grande n\xfamero de delitos.")
A.eXY=new B.e(133.22,"Mas o tempo que se emprega na investiga\xe7\xe3o das provas e o que fixa a prescri\xe7\xe3o n\xe3o devem ser prolongados em raz\xe3o da gravidade do crime")
A.eRG=new B.e(141.42,"que se persegue.")
A.f1y=new B.e(142.72,"Porque enquanto um crime n\xe3o est\xe1 provado, quanto mais atroz, menos veross\xedmio \xe9 ele.")
A.eST=new B.e(148.52,"ser\xe1 preciso, pois \xe0s vezes, reduzir o tempo dos processos e aumentar o que se exige para a prescri\xe7\xe3o.")
A.eYX=new B.e(155.6,"Esse princ\xedpio parece a primeira vista, contradit\xf3rio em rela\xe7\xe3o ao que estabeleci mais acima, e segundo o qual podem aplicar-se apenas iguais para crimes diferentes,")
A.eU7=new B.e(166.06,"considerando como partes do castigo, o ex\xedlio volunt\xe1rio ou a pris\xe3o que precedeu a senten\xe7a.")
A.eHF=new B.e(172.41,"Procurarei explicar-me com mais clareza.")
A.eWy=new B.e(175.13,"Podem distinguir-se duas esp\xe9cies de delitos.")
A.eF4=new B.e(178.01,"A primeira \xe9 a dos crimes atrozes, que come\xe7a pelo omic\xeddio e que compreende toda a progress\xe3o dos mais horr\xedveis assassinos.")
A.eR1=new B.e(186.07,"Incluiremos na segunda esp\xe9cie os delitos menos idi\xf4ndos do que o omic\xeddio.")
A.eHr=new B.e(190.93,"Essa distin\xe7\xe3o \xe9 tirada da natureza.")
A.f1b=new B.e(193.61,"A seguran\xe7a das pessoas \xe9 um direito natural.")
A.ex9=new B.e(196.47,"A seguran\xe7a dos bens \xe9 um direito da sociedade.")
A.eAn=new B.e(199.81,"H\xe1 bem poucos motivos capazes de levar o homem a abafar no cora\xe7\xe3o o sentimento natural da compaix\xe3o que o desvia do assassinho.")
A.ePK=new B.e(208.16,"Mas como cada um \xe9 h\xe1vido de buscar o seu bem-estar, Como o direito de propriedade n\xe3o est\xe1 gravado nos cora\xe7\xf5es, sendo simples obra das")
A.eS3=new B.e(216.72,"conven\xe7\xf5es sociais, h\xe1 uma por\xe7\xe3o de motivos que induzem os homens a violar tais conven\xe7\xf5es.")
A.eZd=new B.e(222.96,"Se sequ\xedseres estabelecer regras de probabilidade para essas duas esp\xe9cies de delitos, \xe9 preciso coloc\xe1-las sobre bases diferentes.")
A.eOl=new B.e(231.26,"Nos grandes crimes, pela raz\xe3o mesma de que s\xe3o mais raros, deve diminuir-se a dura\xe7\xe3o da instru\xe7\xe3o e do processo, porque a inoc\xeancia do acusado")
A.ePa=new B.e(240.22,"\xe9 mais prov\xe1vel do que o crime.")
A.eMD=new B.e(242.64,"Deve-se por\xe9m prolongar o tempo da prescri\xe7\xe3o.")
A.eOe=new B.e(245.72,"Por esse meio que acelera a senten\xe7a definitiva, tira-se aos maus a esperan\xe7a de uma impunidade tanto mais perigosa quanto maiores s\xe3o os crimes.")
A.eyY=new B.e(254.92,"Ao contr\xe1rio, nos delitos menos consider\xe1veis e mais comuns, \xe9 preciso prolongar o tempo dos processos, porque a inoc\xeancia do acusado \xe9 menos prov\xe1vel e diminuir")
A.eGL=new B.e(265.54,"o tempo fixado para a prescri\xe7\xe3o, porque a impunidade \xe9 menos perigosa.")
A.evr=new B.e(270.39,"\xc9 mist\xe9rio igualmente notar que, se n\xe3o se atender a isso, essa diferen\xe7a de processo entre as duas esp\xe9cies de delitos pode dar ao criminoso a")
A.eM2=new B.e(279.81,"esperan\xe7a da impunidade, esperan\xe7a tanto mais fundada quanto crime for mais ediondo e, portanto, mais veross\xedneo.")
A.eBg=new B.e(288.27,"Observemos, por\xe9m, que um acusado solto por falta de provas n\xe3o \xe9 nem absolvido, nem condenado, que pode ser preso de novo pelo mesmo crime e")
A.eTV=new B.e(298.15,"submetido a novisame se se descobrirem novos ind\xedcios do seu delito antes de terminar o tempo fixado para prescri\xe7\xe3o, segundo crime cometido.")
A.f1I=new B.e(308.3,"Tal \xe9, pelo menos ao meu ver, o crit\xe9rio que se poderia seguir para preservar ao mesmo tempo a seguran\xe7a dos cidad\xe3os e a sua liberdade,")
A.eJt=new B.e(317.44,"sem favorecer uma em detrimento da outra.")
A.f_G=new B.e(320.92,"Esses dois bens s\xe3o igualmente patrim\xf4nio inalien\xe1vel de todos os cidad\xe3os, e ambos est\xe3o cercados de perigos, quando a seguran\xe7a individual \xe9 abandonada ao capricho de")
A.eKJ=new B.e(332.8,"um despota, e quando a liberdade \xe9 protegida pela desordem tumultuosa.")
A.eG4=new B.e(337.64,"cometem-se na sociedade certos crimes que s\xe3o ao mesmo tempo comuns e dif\xedceis de constatar.")
A.eHY=new B.e(345.12,"Desde ent\xe3o, pois \xe9 quase imposs\xedvel provar-ta as crimes, a inoc\xeancia prov\xe1vel perante a lei, e como a esperan\xe7a da impunidade contribui pouco para multiplicar")
A.eNH=new B.e(356.12,"essas esp\xe9cies de delitos que t\xeam todos os causas diferentes, a impunidade raramente aperigosa.")
A.eVN=new B.e(363.72,"nesse caso, podem poes diminuir, igualmente, o tempo dos processos e da prescri\xe7\xe3o.")
A.eII=new B.e(369.7,"Mas, segundo os princ\xedpios aceitos, \xe9 principalmente para os crimes dif\xedceis de provar como adultero, a pederastia, que se admita em arbitrariamente as presun\xe7\xf5es, as conjecturas,")
A.eL0=new B.e(381.96,"as semiprovas, como se um homem pudesse ser seminocente ou semicupado e merecer ser semia absolvido ou semipunido.")
A.eQO=new B.e(390.7,"\xc9 sobretudo nesse g\xeanero de delitos que se exercem as curealdades da tortura sob o acusado, sob as testemunhas, sob a fam\xedlia inteira do infeliz de")
A.eY8=new B.e(400.44,"quem se suspeita, segundo as odiosas li\xe7\xf5es de alguns criminalistas que escreveram com fria barbari, com pila\xe7\xf5es de iniquidades que osam apresentar como regras aos magistrados")
A.ePR=new B.e(411.8,"e como leis as na\xe7\xf5es.")
A.eE3=new B.e(413.94,"Quando se reflete sobre todas essas coisas, esse for\xe7ado reconhecer com a margura que arrasa s\xe3o quase nunca tencido consultada nas leis que se deram aos")
A.ePn=new B.e(423.66,"povos.")
A.eJ3=new B.e(424.62,"Os crimes mais idi\xf4ndos, os delitos mais obscuros e mais quim\xe9ricos e, portanto, os mais enveross\xedmes, s\xe3o precisamente os que se consideram constatados sobre simples conjecturas")
A.evK=new B.e(437.1,"ind\xedcios menos s\xf3lidos e mais equ\xedvocos.")
A.f_X=new B.e(440.78,"Deserce ia que as leis e o magistrado s\xf3 t\xeam interesse em descobrir um crime e n\xe3o emprocurar a verdade e que o legislador n\xe3o v\xea")
A.ey7=new B.e(449.66,"que se exp\xf5e constantemente ao risco de condenar o inocente, pronunciando-se sobre crimes inveroc\xedmes ou mal provados.")
A.eX0=new B.e(457.72,"A maioria dos homens falta essa energia que produz igualmente as grandes a\xe7\xf5es e os grandes crimes e que traz quase sempre juntas as virtudes magn\xe2nicas")
A.euZ=new B.e(467.94,"e os crimes monstruosos nos Estados que s\xf3 se mant\xe9m pela atividade do governo, pelo orgulho nacional e pelo concurso das paix\xf5es pelo bem p\xfablico.")
A.eJW=new B.e(478.2,"Quantas na\xe7\xf5es cujo poderio \xe9 consolidado e constantemente sustentado por boas leis, as paix\xf5es enfraquecidas parecem mais capazes de manter a forma de governo estabelecida do")
A.esm=new B.e(490.04,"que de melhorala.")
A.eTe=new B.e(491.36,"Da\xed resulta uma consequ\xeancia importante que os grandes crimes nem sempre s\xe3o a prova da decad\xeancia de um povo.")
A.c7p=w([A.eKd,A.eBA,A.eGp,A.eKI,A.eXe,A.ez1,A.eRf,A.eMQ,A.eXA,A.eLs,A.exz,A.eyt,A.eFc,A.eZL,A.eYN,A.eTG,A.eHh,A.ex5,A.eDN,A.eXY,A.eRG,A.f1y,A.eST,A.eYX,A.eU7,A.eHF,A.eWy,A.eF4,A.eR1,A.eHr,A.f1b,A.ex9,A.eAn,A.ePK,A.eS3,A.eZd,A.eOl,A.ePa,A.eMD,A.eOe,A.eyY,A.eGL,A.evr,A.eM2,A.eBg,A.eTV,A.f1I,A.eJt,A.f_G,A.eKJ,A.eG4,A.eHY,A.eNH,A.eVN,A.eII,A.eL0,A.eQO,A.eY8,A.ePR,A.eE3,A.ePn,A.eJ3,A.evK,A.f_X,A.ey7,A.eX0,A.euZ,A.eJW,A.esm,A.eTe],x.v)
A.eFx=new B.e(0,"Em punidade, se bem que as leis n\xe3o possam punir a inten\xe7\xe3o, n\xe3o \xe9 menos verdadeira que uma a\xe7\xe3o que seja o come\xe7o de um delito")
A.eUM=new B.e(8.12,"e que prova vontade de comet\xea-lo.")
A.eqZ=new B.e(10.68,"Merece um castigo, mas menos grande do que o que seria aplicado se o crime tivesse sido...")
A.eFg=new B.e(16.96,"cometido.")
A.eRZ=new B.e(18.18,"Esse castigo \xe9 necess\xe1rio porque \xe9 importante prevenir mesmos primeiras tentativas dos crimes, mas como pode haver um intervalo entre a tentativa de um delito e")
A.eXf=new B.e(28.58,"a sua execu\xe7\xe3o \xe9 justo reservar uma pena maior ao crime consumado para deixar aquele que apenas come\xe7ou o crime alguns motivos que o impessa onde")
A.eUB=new B.e(38.36,"acab\xe1-lo.")
A.f04=new B.e(39.4,"Deve seguir se a mesma grada\xe7\xe3o nas penas em rela\xe7\xe3o aos c\xfamplices.")
A.eQq=new B.e(44.34,"Se estes n\xe3o foram todos executados, e mediatos.")
A.f0j=new B.e(47.81,"Quando v\xe1rios homens se unem para enfrentar um perigo comum, quanto maior \xe9 o perigo, tanto mais procurar\xe3o torn\xe1-lo igual para todos.")
A.ewJ=new B.e(56.45,"Se as leis punicem mais severamente os executantes do crime, do que os simples c\xfamplices, seria mais dif\xedcil aos que meditam um atentado encontrar entre eles")
A.eUT=new B.e(66.57,"um homem que quisesse execut\xe1-lo, porque o risco seria maior, em virtude da diferen\xe7a das penas.")
A.eTd=new B.e(74.06,"Acontudo, um caso em que a gente deve afastar-se da regra que formulamos e \xe9 quando o executante do crime recebeu dos c\xfamplices uma recompensa")
A.etl=new B.e(83.48,"particular.")
A.eI3=new B.e(84.7,"Como a diferen\xe7a do risco foi compensada pela diferen\xe7a das vantagens, o castigo deve ser igual.")
A.eWo=new B.e(91.02,"Se tais reflex\xf5es, parecerem tanto rebuscadas, refleta-se que \xe9 important\xedssimo que as leis deixem aos c\xfamplices da ma\xe7\xe3o o m\xednimo de meio poss\xedvel para que")
A.euA=new B.e(103.22,"se ponham de acordo.")
A.eER=new B.e(104.82,"Alguns tribunais oferecem a impunidade ao c\xfamplice de um grande crime que traiu seus companheiros.")
A.es8=new B.e(111.31,"Esse expediente apresenta certas vantagens, mas n\xe3o est\xe1 exento de perigos, de vez que a sociedade autoriza desse modo a trai\xe7\xe3o que repugna aos pr\xf3prios celerados.")
A.evX=new B.e(122.79,"Ela introduz os crimes de covardia.")
A.euz=new B.e(125.34,"bem mais funestos do que os crimes de energia e de coragem, porque a coragem \xe9 pouco comum e espera apenas uma for\xe7a bem-faseja que")
A.eVv=new B.e(134.64,"adirija para o bem p\xfablico.")
A.eVJ=new B.e(136.56,"Ao passo que a covardia, muito mais geral, \xe9 um cont\xe1gio que infecta rapidamente todas as almas.")
A.eEA=new B.e(144.11,"O tribunal que emprega a impunidade para conhecer um crime mostra que se pode encubrir esse crime, pois que ele n\xe3o conhece, e as leis descobrem")
A.eyZ=new B.e(154.25,"-lhe a fraqueza, implorando o socorro do pr\xf3prio selerado que as violou.")
A.eT0=new B.e(159.39,"Por outro lado, a esperan\xe7a da impunidade para o c\xfamplice que trae pode prevenir grandes crimes e reanimar o povo, sempre apavorado quando v\xea crimes cometidos")
A.evJ=new B.e(170.63,"sem conhecer os culpados.")
A.eQR=new B.e(172.7,"Esse uso mostra ainda aos cidad\xe3os que aquele que infringe as leis, isto \xe9, as conven\xe7\xf5es p\xfablicas, j\xe1 n\xe3o \xe9 fielas conven\xe7\xf5es particulares.")
A.eHe=new B.e(183.1,"Parece-me que uma lei geral que prometesse a impunidade a todo c\xfamplice que revela um crime seria prefer\xedvel a uma declara\xe7\xe3o especial num caso particular.")
A.eV7=new B.e(194.04,"Preveniria a uni\xe3o dos maus, pelo temor rec\xedproco que inspiraria cada um de se espor sozinho.")
A.eBv=new B.e(201.29,"aos perigos e os tribunais j\xe1 n\xe3o veriam o celerado encorajados pera ideia de que h\xe1 casos em que se pode ter necessidade deles.")
A.eV_=new B.e(209.68,"De resto, seria precisa acrescentar aos dispositivos dessa lei que a impunidade traria consigo banimento do delator.")
A.euC=new B.e(217.6,"\xc9 por\xe9m inv\xe3o que procura bafar os remor\xe7os que me afligem, quando autorizo a santas leis, fiadoras sagradas da confian\xe7a p\xfablica, base respeit\xe1vel dos costumes a")
A.ey3=new B.e(228.46,"proteger a perfidia, a legitimar a trai\xe7\xe3o.")
A.eQD=new B.e(231.69,"E que o pr\xf3prio para uma na\xe7\xe3o, se os seus magistrados, tornados infieis, faltassem a promessa que fizeram e se apoiassem vergonhosamente em v\xe3s sutilesas para")
A.eUo=new B.e(242.51,"levar ao supl\xedcio aquele que respondeu ao convite das leis.")
A.ePL=new B.e(246.33,"Esses mostruosos exemplos n\xe3o s\xe3o raros, eis porque tanta gente s\xf3 v\xea na sociedade pol\xedtica uma m\xe1quina complicada, na qual os mais h\xe1b\xe9s ou os mais")
A.eP1=new B.e(256.89,"poderosos governam as molas ao seu capricho.")
A.eu7=new B.e(261.07,"e o que multiplique esses homens frios, insens\xedveis a tudo que en canta as almas ternas, que s\xf3 experimentam sensa\xe7\xf5es calculadas e que, toda via, sabem")
A.eIK=new B.e(270.95,"citar nos outros os sentimentos mais caros e as paix\xf5es mais fortes, quando estas s\xe3o \xfateis.")
A.eA_=new B.e(277.57,"Ao seus projetos, semelhantes ao m\xfasico h\xe1bio que, sem nada sentir ele pr\xf3prio, tira do instrumento que domina sons tocantes ou terr\xedveis.")
A.ce_=w([A.eFx,A.eUM,A.eqZ,A.eFg,A.eRZ,A.eXf,A.eUB,A.f04,A.eQq,A.f0j,A.ewJ,A.eUT,A.eTd,A.etl,A.eI3,A.eWo,A.euA,A.eER,A.es8,A.evX,A.euz,A.eVv,A.eVJ,A.eEA,A.eyZ,A.eT0,A.evJ,A.eQR,A.eHe,A.eV7,A.eBv,A.eV_,A.euC,A.ey3,A.eQD,A.eUo,A.ePL,A.eP1,A.eu7,A.eIK,A.eA_],x.v)
A.eBL=new B.e(0,"As verdades at\xe9 aqui expostas demonstram a evid\xeancia que o fim das penas n\xe3o pode ser a tormentar um ser sens\xedvel, nem fazer que um crime")
A.eIC=new B.e(10.32,"n\xe3o cometido seja cometido.")
A.eBE=new B.e(12.64,"Como pode um corpo pol\xedtico que longe de se entregar as paix\xf5es, deve ocupar-se exclusivamente com por um freio nos particulares, exercer crueldades in\xfateis e")
A.f1t=new B.e(24,"impregar um instrumento do furor, do fanatismo e da covardia dos tiranos?")
A.eWg=new B.e(29.5,"Poder\xe3o os gritos de um infeliz nos tormentos retirar do seio do passado que n\xe3o volta mais uma a\xe7\xe3o j\xe1 cometida?")
A.eub=new B.e(37.94,"N\xe3o!")
A.eBB=new B.e(38.64,"os caixigos t\xeam por fim \xfanico em pedir o culpado de ser nocevo futuramente a sociedade e desviar seus considerad\xe3os da senda do crime.")
A.eWf=new B.e(49.04,"Entre as penas e na maneira de aplic\xe1-las proporcionalmente aos delitos, \xe9 mister p\xf4es escolher os meios que devem causar no Esp\xedrito p\xfablico a impress\xe3o")
A.eIu=new B.e(59.32,"mais eficaz e mais dur\xe1vel e ao mesmo tempo menos cruel no corpo do culpado.")
A.ext=new B.e(65.4,"Quem n\xe3o estremesse de horror, ao ver na hist\xf3ria tantos tormentos atrozes e in\xfateis, inventados e empregados friamente por monstros que se davam o nome de")
A.er0=new B.e(76.22,"s\xe1bios.")
A.eDJ=new B.e(77.54,"Quem poderia deixar de trem\xea at\xe9 o fundo da alma ao ver os milhares de infelizes que o desespero for\xe7a retomava da selvagem para escapar males")
A.eAK=new B.e(86.86,"insuport\xe1veis, causados ou tolerados por essas leis injustas que sempre acorrentaram e outrajaram.")
A.evj=new B.e(94.8,"a multid\xe3o para favorecer unicamente um pequeno n\xfamero de homens privilegiados, mais a supesti\xe7\xe3o e a tiran\xedals perseguem, a c\xfasano de crimes imposs\xedveis ou imagin\xe1rios,")
A.f_5=new B.e(107.18,"ou ent\xe3o s\xe3o culpados, mas somente de terem sido fieis \xe0s leis da natureza.")
A.eG7=new B.e(112.14,"N\xe3o importa.")
A.eIH=new B.e(113.42,"Homens dotados dos mesmos sentidos e sujeitos \xe0s mesmas paix\xf5es se comprasem julg\xe1-los criminosos, t\xeam prazer em seus tormentos, de laceros nos consolenidade,")
A.eZ5=new B.e(125.2,"aplicam-lhe torturas e usem tregam ao espet\xe1culo de uma multid\xe3o fan\xe1tica que gosa lentamente com suas dores.")
A.etw=new B.e(132.96,"Quanto mais atroses forem os castigos, tanto mais audacioso ser\xe1 ocupado para evit\xe1-los, acumular\xe1 os crimes para substrair-se a pena merecida pelo primeiro.")
A.eON=new B.e(143.16,"Os pa\xedses e os s\xe9culos em que os supl\xedcios mais atrosos foram possos em pr\xe1tica s\xe3o tamb\xe9m aqueles em que se viram os crimes mais horr\xedveis.")
A.eDk=new B.e(151.86,"O mesmo esp\xedrito de ferocidade que dictava leis de sangue ao legislador punha o punh\xe3o nas m\xe3os do assassino e do parrecida.")
A.ex6=new B.e(161.04,"Do alto do trono, o soberano dominava com uma verga de ferro e os escravos s\xf3 imolavam os tiranos para possu\xedrem novos.")
A.eK7=new B.e(170.4,"A medida que o suplicio se torna mais cru\xe9is, a alma, semelhante aos fluidos que se p\xf5em sempre a un\xedvel dos objetos que o cercam, endurece")
A.ezA=new B.e(180.36,"-se pelo espet\xe1culo renovado da barbari.")
A.euM=new B.e(183.56,"A gente se abitua aos suplicios horr\xedveis e depois de 100 anos de crueldades multiplicadas, as paix\xf5es sempre ativas s\xe3o menos refriadas pela roda e pela")
A.ezL=new B.e(195.26,"for\xe7a do que antes ou eram pela pris\xe3o.")
A.eKS=new B.e(198.28,"Para que o castigo produz o efeito que dele se deve esperar, basta que o mal que causa o trap\xe1cio bem que o culpado retirou do")
A.eGm=new B.e(206.74,"crime.")
A.eKp=new B.e(207.76,"Devem contar-se ainda como parte do castigo os terrores que precedem a execu\xe7\xe3o e a perda das vantagens que o crime devia produzir.")
A.eKF=new B.e(217.34,"Toda a severidade que o trap\xe1cio os limites se torna superfula e por conseguinte tir\xe2nica.")
A.eFa=new B.e(224.38,"os males que os homens conhecem por funece \xe0 experi\xeancia, regular\xe3o melhor a sua conduta do que aqueles que eles ignoram.")
A.eIF=new B.e(233.02,"Suponde duas na\xe7\xf5es entre aquelas em que as penas s\xe3o proporcionais aos delitos, sendo a escravid\xe3o perpeto ao maior castigo em uma, e o supl\xedcio maior")
A.eCQ=new B.e(242.56,"em outra \xe9 certo que essas duas penas inspirar\xe3o em cada uma igual terror.")
A.eTZ=new B.e(248.16,"E se houvesse uma raz\xe3o para transportar para o primeiro povo, os castigos mais rigorosos estabelecidos no segundo, a mesma raz\xe3o conduziria a aumentar para este")
A.eCV=new B.e(257.62,"acrueldade dos supl\xedcios, passando insensivelmente do uso da roda para torcer.")
A.eT9=new B.e(262.51,"mais lentos.")
A.eIO=new B.e(263.99,"E mais requintados, em suma, para o \xfaltimo refinamento da ci\xeancia dos tiranos.")
A.f_6=new B.e(269.19,"A crueldade das penas produz ainda dois resultados funestos, contr\xe1rios ao fim do seu estabelecimento, que \xe9 prevenir o crime.")
A.eZB=new B.e(277.39,"Em primeiro lugar, \xe9 muito dif\xedcil estabelecer uma justa propor\xe7\xe3o entre os delitos e as penas, porque embora uma crueldade industriosa tenha Tadas esp\xe9cies de tormentos,")
A.eMA=new B.e(288.2,"nenhum suplicio pode ultrapassar o \xfaltimo grau da for\xe7a humana, limitada pela sensibilidade e a organiza\xe7\xe3o do corpo do homem.")
A.ewT=new B.e(296.24,"Al\xe9m desses limites, se surgirem crimes mais idiondos, onde se encontrar\xe3o apenas bastante cru\xe9is.")
A.eMt=new B.e(302.96,"Em segundo lugar, os suplicios mais horr\xedveis podem acarretar \xe0s vezes a impunidade.")
A.eFl=new B.e(308.38,"A energia da natureza humana \xe9 circunscrita no mal como no bem.")
A.eKn=new B.e(313.4,"Espet\xe1culos demasiado barbaros s\xf3 podem ser o resultado dos furores passageiros de um tirano e n\xe3o ser sustentados por um sistema constante de legisla\xe7\xe3o.")
A.eCc=new B.e(323.64,"Se as leis s\xe3o cru\xe9is ou logo ser\xe3o modificadas ou n\xe3o mais poder\xe3o vigorar e deixar\xe3o o crime em cune.")
A.f1x=new B.e(331.05,"Termino por esta reflex\xe3o, que o rigor das penas deve ser relativa ao estado atual da na\xe7\xe3o.")
A.eVc=new B.e(337.27,"S\xe3o necess\xe1rias impress\xf5es fortes e sens\xedveis para impressionar o esp\xedrito grosseiro de um povo que sai do estado selvagem.")
A.eQ0=new B.e(345.03,"Para bater o le\xe3o furioso, \xe9 necess\xe1rio o raiho, cujo ru\xeddo s\xf3 faz irrit\xe1-lo.")
A.eKy=new B.e(350.67,"Mas a medida que as almas se abrandam no estado de sociedade, o homem se torna mais sens\xedvel e, se se quiser conservar as mesmas rela\xe7\xf5es")
A.eNS=new B.e(359.21,"entre o objeto e a sensa\xe7\xe3o, as penas devem ser menos rigorosas.")
A.c7i=w([A.eBL,A.eIC,A.eBE,A.f1t,A.eWg,A.eub,A.eBB,A.eWf,A.eIu,A.ext,A.er0,A.eDJ,A.eAK,A.evj,A.f_5,A.eG7,A.eIH,A.eZ5,A.etw,A.eON,A.eDk,A.ex6,A.eK7,A.ezA,A.euM,A.ezL,A.eKS,A.eGm,A.eKp,A.eKF,A.eFa,A.eIF,A.eCQ,A.eTZ,A.eCV,A.eT9,A.eIO,A.f_6,A.eZB,A.eMA,A.ewT,A.eMt,A.eFl,A.eKn,A.eCc,A.f1x,A.eVc,A.eQ0,A.eKy,A.eNS],x.v)
A.eIb=new B.e(0,"Antio espet\xe1culo dessa profus\xe3o de suplicios que jamais tornaram os homens melhores, eu quero examinar se a pena de morte \xe9 verdadeiramente \xfatil e se \xe9")
A.eJN=new B.e(10.7,"justa num governo s\xe1bio.")
A.eWt=new B.e(12.82,"Quem poderia ter dado a homem o direito de degolar seus semelhantes?")
A.eLd=new B.e(17.5,"Esse direito n\xe3o tem certamente a mesma origem que as leis que protegem.")
A.eui=new B.e(22.17,"A soberania e as leis n\xe3o s\xe3o mais do que a soma das pequenas por\xe7\xf5es de liberdade que cada um cedeu a sociedade.")
A.eDo=new B.e(30.93,"Representam a vontade geral, resultado da uni\xe3o das vontadees particulares.")
A.f1F=new B.e(36.39,"Mas quem j\xe1 pensou em dar a outros homens o direito de tirar-lhe a vida?")
A.eRI=new B.e(41.32,"ser\xe1 o caso de supor que, no sacrif\xedcio que faz de uma pequena parte de sua liberdade, tenha cada indiv\xedduo querido arriscar a pr\xf3pria exist\xeancia o")
A.eK1=new B.e(51.52,"mais precioso de todos os bens, se assim fosse como conciliar esse princ\xedpio com a m\xe1xima que pro\xedbe o suic\xeddio.")
A.eEd=new B.e(60,"Ou o homem tem o direito de se matar?")
A.exD=new B.e(62.68,"ou n\xe3o pode ceder esse direito a outra nem a sociedade inteira.")
A.eBF=new B.e(67.56,"A pena de morte n\xe3o se apoia, sim, em nenhum direito, \xe9 uma guerra declarada a um cidad\xe3o pela na\xe7\xe3o que julga destrui\xe7\xe3o desse cidad\xe3o necess\xe1ria")
A.eSI=new B.e(78.4,"ou \xfatil.")
A.esw=new B.e(79.74,"Se eu provar por\xe9m que a morte n\xe3o \xe9 \xfatil nem necess\xe1ria, terei ganho a causa da humanidade.")
A.eQQ=new B.e(86.81,"A morte de um cidad\xe3o s\xf3 pode ser encarada como necess\xe1ria por dois motivos nos momentos de confus\xe3o em que uma na\xe7\xe3o fica na alternativa de")
A.es1=new B.e(97.43,"recuperar ou de perder sua liberdade, nas \xe9pocas de confus\xe3o em que as leis s\xe3o substitu\xeddas pela desorden, e quando um cidad\xe3o embora privado de sua")
A.ewW=new B.e(108.79,"liberdade, Pode ainda, por suas rela\xe7\xf5es e seu cr\xe9dito, atentar contra a seguran\xe7a p\xfablica, podendo sua exist\xeancia produzir uma revolu\xe7\xe3o perigosa no governo estabelecido.")
A.eN7=new B.e(121.34,"Mas sob o reino tranquilo das leis, sob uma forma de governo aprovada pela na\xe7\xe3o inteira, num estado bem defendido no exterior e sustentado no interior")
A.eVm=new B.e(132.34,"pela for\xe7a e pela opini\xe3o talvez mais poderosa do que a pr\xf3pria for\xe7a, num pa\xeds em que a autoridade exercida pelo pr\xf3prio soberano, em que as")
A.f_B=new B.e(142.5,"riquezas s\xf3 podem proporcionar prazeres e n\xe3o poder, n\xe3o pode haver nenhuma necessidade de tirar a vida a um cidad\xe3o.")
A.eUO=new B.e(150.68,"A menos que a morte seja o \xfanico freio capaz de impedir novos crimes, a experi\xeancia de todos os s\xe9culos prova que a pena de morte")
A.eU9=new B.e(160.1,"nunca deteve estelerados determinados a fazer mal.")
A.eHj=new B.e(163.98,"Essa verdade se apoia no exemplo dos romanos e nos 20 anos do reinado da imperatriz da R\xfassia, a bem-feitora Isabel, que deu aos chefes")
A.euW=new B.e(173.24,"dos povos uma li\xe7\xe3o mais ilustre do que todas as brilhantes conquistas que a patria s\xf3 alcan\xe7a o pre\xe7o do sangue dos filhos.")
A.eP9=new B.e(181.47,"Se os homens, a quem \xe9 linguagem da raz\xe3o \xe9 sempre suspeita e que s\xf3 se rendem a autoridade dos antigos usos, se recusam a evid\xeancia")
A.eXd=new B.e(190.67,"dessas verdades, bastar lisa interrogar a natureza e consultar o pr\xf3prio cora\xe7\xe3o para testemunhar os princ\xedpios que acabam de ser estabelecidos.")
A.eKR=new B.e(200.84,"O rigor do castigo causa menos efeito sobre o Esp\xedrito humano do que a dura\xe7\xe3o da pena, porque a nossa sensibilidade \xe9 mais f\xe1cil e mais")
A.eIW=new B.e(210.46,"constantemente afetada por uma impress\xe3o ligera, mais frequente do que por um abalo violento, mais passageiro.")
A.euf=new B.e(218.42,"Todo ser sens\xedvel est\xe1 submetido ao imp\xe9rio do h\xe1bito.")
A.eBy=new B.e(222.52,"E como \xe9 este que ensino o homem a falar, andar, a satisfazer suas necessidades, \xe9 tamb\xe9m ele que grava no cora\xe7\xe3o do homem as ideias")
A.ets=new B.e(231.6,"de moral por impress\xf5es repetidas.")
A.eSC=new B.e(234.6,"O espet\xe1culo atroz, mas moment\xe2nio, da morte de um celerado, \xe9 para o crime um freio menos poderoso do que o longo e contino exemplo de")
A.eWd=new B.e(244.34,"um homem privado de sua liberdade, tornado at\xe9 certo ponto uma besta de carga e que repara contrabalhos penosos o dano que causou a sociedade.")
A.eNl=new B.e(255.18,"Essa volta frequente do espectador a si mesmo, se eu cometeci um crime, estaria reduzido toda a minha vida a essa miser\xe1vel condi\xe7\xe3o, essa ideia terr\xedvel,")
A.eY6=new B.e(266.18,"assombraria mais fortemente os esp\xedritos do que o medo da morte, que se v\xea apenas um instante, numa obscura dist\xe2ncia que lhe enfraquece o horror.")
A.eKf=new B.e(276.04,"A impress\xe3o produzida pela vis\xe3o dos supl\xedcios n\xe3o pode resistir a a\xe7\xe3o do tempo e das paix\xf5es que logo apagam da mem\xf3ria dos homens as coisas")
A.eZ2=new B.e(285.68,"mais essenciais.")
A.eEE=new B.e(287.32,"Por via de regra, as paix\xf5es violentas surpreendem vivamente, mas o seu efeito n\xe3o dura.")
A.eH3=new B.e(293.52,"produzir\xe1 uma dessas revolu\xe7\xf5es s\xfabitas que fazem de repente de um homem comum, um romano ou um espartano.")
A.exs=new B.e(300.92,"Mas, num governo tranquilo e livre, s\xe3o necess\xe1rias menos paix\xf5es violentas do que impress\xf5es dur\xe1veis.")
A.eSA=new B.e(308.16,"Para a maioria dos que assistem a execu\xe7\xe3o de um criminoso, o supl\xedcio deste \xe9 apenas um espet\xe1culo.")
A.eCv=new B.e(315.14,"Para a minoria \xe9 um objeto de piedade mesclado de indigna\xe7\xe3o.")
A.eud=new B.e(319.96,"Esses dois sentimentos ocupam a alma do espectador.")
A.eGU=new B.e(323.52,"bem mais do que o terror salutar que \xe9 o fim da pena de morte.")
A.eR7=new B.e(327.68,"Mas, as penas moderadas e cont\xednuas s\xf3 produzem nos espectadores o sentimento do medo.")
A.ePC=new B.e(334.18,"No primeiro caso, sucede ao espectador do suplicio o mesmo que ao espectador do drama.")
A.eGO=new B.e(339.98,"E assim como o avaro retorna ao seu cofre, o homem violento e injusto retorna as suas injusti\xe7as.")
A.eLo=new B.e(347.2,"O legislador deve, por conseguinte, por limites ao rigor das penas.")
A.eRn=new B.e(352.24,"Quando o supl\xedcio n\xe3o se torna mais do que um espet\xe1culo, e parece ordenado mais para ocupar a for\xe7a do que para ponder o crime.")
A.esN=new B.e(360.52,"Para que uma pena seja justa, deve ter apenas o grau de rigor bastante para desviar os homens do crime.")
A.eLg=new B.e(367.24,"Ora, n\xe3o h\xe1 homem que possa vacilar entre o crime, malgrado a vantagem que este prometa, e o risco de perder para sempre a liberdade.")
A.eEt=new B.e(377.18,"Assim, pois a escravid\xe3o perpetua, substituindo a pena de morte, tem todo o rigor necess\xe1rio para afastar do crime, o esp\xedrito mais determinado.")
A.evV=new B.e(387.14,"Digo mais, encara-se muitas vezes a morte de modo tranquilo e firme, uns por fanatismo.")
A.eCF=new B.e(393.84,"Outros por essa vaidade que nos acompanha mesmo al\xe9m do t\xfamulo.")
A.eGd=new B.e(398.04,"Alguns, desesperados, fatigados da vida, vem na morte o meio de se livrar da miseria.")
A.eEz=new B.e(404.62,"Mas o fanatismo e a vaidade desaparecem nas cadeias sob os golpes em meio \xe0s barras de ferro.")
A.eKD=new B.e(412.11,"O desespero n\xe3o lhes p\xf5e fina os males, mas os come\xe7a.")
A.f0W=new B.e(416.43,"Nossa alma resiste mais a viol\xeancia das dores extremas, apenas passageiras, do que ao tempo e a continuidade do desgosto.")
A.eLM=new B.e(424.44,"Todas as for\xe7as da alma, reunindo-se contra males passageiros, podem fraquecer les a\xe7\xe3o, mas todas as suas molas acabam por ceder apenas longas e constantes.")
A.eu3=new B.e(436.26,"Numa na\xe7\xe3o em que a pena de morte \xe9 empregada, \xe9 for\xe7oso para cada exemplo que se d\xe1 um novo crime.")
A.eCJ=new B.e(443.88,"Ao passo que a escravid\xe3o perpetua de um \xfanico culpado, p\xf5e sob os olhos do povo um exemplo que subsiste sempre e se repete.")
A.esh=new B.e(452.6,"Se \xe9 mist\xe9rio que os homens tenham sempre sob os olhos, os efeitos do poder das leis, \xe9 preciso que o supl\xedcio sejam frequentes.")
A.esy=new B.e(461.6,"E desde ent\xe3o, \xe9 preciso tamb\xe9m que os crimes se multipliquem, o que provar\xe1 que a pena de morte n\xe3o causa toda a impress\xe3o, que deveria")
A.ewI=new B.e(470,"produzir e que \xe9 in\xfatil quando julgada necess\xe1ria.")
A.ePQ=new B.e(473.86,"Dir se h\xe1 que a escravid\xe3o perpetua \xe9 tamb\xe9m uma pena rigorosa e, por conseguinte, t\xe3o cruel quanto a morte.")
A.eLU=new B.e(481.76,"Responderei que, reunindo num ponto todos os momentos infelizes da vida de um escravo, sua vida seria talvez mais horr\xedvel do que os suplicios mais atroses.")
A.eTk=new B.e(492.78,"Mas esses momentos ficam espalhados por todo o curso da vida.")
A.eP4=new B.e(497.26,"Ao passo que a pena de morte exerce todas as suas for\xe7as num som instante.")
A.eOE=new B.e(502.96,"A vantagem da pena da escravid\xe3o para a sociedade \xe9 que a medronta mais aquele que a testemunha do que quem a sofre, porque o primeiro")
A.ewd=new B.e(511.7,"considera a soma de todos os momentos infelizes, ao passo que o segundo se aleia de suas penas futuras, pelo sentido da infelicidade presente.")
A.eRE=new B.e(522.16,"A imagina\xe7\xe3o aumenta todos os males, aquele que sofre encontre em sua alma, endurecida pelo h\xe1bito da desgra\xe7a, consola\xe7\xf5es e recursos que as testemunhas dos seus")
A.f_H=new B.e(532.86,"males n\xe3o conhecem, porque julgam o segundo sua sensibilidade do momento.")
A.eX5=new B.e(538.2,"\xc9 somente por uma boa educa\xe7\xe3o, que se aprende a desenvolver e a dirigir os sentimentos do pr\xf3prio cora\xe7\xe3o.")
A.eJl=new B.e(545.36,"Mas, embora os celerados n\xe3o possam perceber os seus princ\xedpios, nem por isso deixam de agir segundo um certo racioc\xednio.")
A.eX7=new B.e(553.45,"Ora, es mais ou menos como racioc\xednio assassino ou um ladr\xe3o, que soce a fa\xe7a do crime pelo medo do poder ou da roda.")
A.eBk=new B.e(561.43,"Quais s\xe3o afinal?")
A.eHE=new B.e(562.79,"As leis que devo respeitar e que deixam t\xe3o grande intervalo entre mim e o rico.")
A.eDf=new B.e(568.27,"O homem opulento recusa-me com dureza, a pequena esmola que lhe pe\xe7o e me manda para o trabalho que eu jamais conheci.")
A.eQW=new B.e(576.41,"Quem fez essas leis?")
A.f0I=new B.e(577.87,"Homens ricos e poderosos, que jamais se dignaram de visitar a miser\xe1vel choupana do pobre, que n\xe3o viram repartir um p\xe3o grosseiro aos seus pobres filhos")
A.f_n=new B.e(587.45,"famintos e a sua m\xe3e desolada.")
A.eWQ=new B.e(590.14,"rompamos as conven\xe7\xf5es, vantajosa somente para alguns tiranos covardes, mas funestas para a maioria.")
A.ezG=new B.e(597.48,"Atakemos a injusti\xe7a em sua fonte.")
A.evm=new B.e(600.36,"Sim, retornarei ao meu estado de independ\xeancia natural, viver\xea livre, provarei por algum tempo os frutos felizes da minha ast\xfacia e da minha coragem.")
A.eJw=new B.e(610.01,"A frente de alguns homens determinados como eu, corrigirei os enganos da fortuna e verei meus tiranos tremerem em palidezcer quando virem aquele que o seu")
A.eve=new B.e(619.99,"falso insolente punha baixo dos cavalos e dos c\xe3es.")
A.ew6=new B.e(623.89,"Talvez venha uma \xe9poca de dor e de arrependimento, mas essa \xe9poca ser\xe1 curta, e por um dia de sofrimento terei gozado v\xe1rios anos de liberdade")
A.eQo=new B.e(633.71,"e de prazeres.")
A.eBf=new B.e(635.32,"Se a religi\xe3o se apresentarem t\xe3o ao Esp\xedrito desse infeliz, n\xe3o intimidar\xe1, diminuir\xe1 mesmo aos seus olhos o horror do \xfaltimo suplicio, oferecendo-lhe a esperan\xe7a")
A.ePz=new B.e(646.28,"de um ar-rependimento f\xe1cil e da felicidade eterna que \xe9 seu fruto.")
A.eS_=new B.e(651.12,"Mas aquele que tem diante dos olhos um grande n\xfamero de anos, ou mesmo a vida inteira que passar na escravid\xe3o inador, exposto ao desprezo dos")
A.eOf=new B.e(660.36,"seus considerados, dos quais foram igual, escravo dessas leis pelas quais era protegido, faz uma compara\xe7\xe3o tute-o de todos os males, do exito incerto do")
A.eDF=new B.e(671.42,"crime e do pouco tempo que ter\xe1 para gozar.")
A.ezU=new B.e(674.81,"O exemplo sempre presente dos infelizes que ele v\xea v\xedtimas da imprud\xeancia impressionam muito mais do que os supl\xedcios que podem endurecer, mas n\xe3o corrigilo.")
A.eHN=new B.e(686.67,"A pena de morte \xe9 ainda funesta a sociedade, pelos exemplos de crueldade que d\xe1 aos homens.")
A.exM=new B.e(693.23,"Se as paix\xf5es ou a necessidade da guerra ensinam a espalhar o sangue humano, as leis cujo fim a sua avisar os costumes deveriam multiplicar essa")
A.erL=new B.e(702.97,"barb\xe1ria.")
A.f03=new B.e(704.06,"tanto mais horr\xedvel quanto d\xe1 a m\xf3rtico mais aparato e formalidades.")
A.exW=new B.e(708.68,"N\xe3o \xe9 absurdo que as leis, que s\xe3o a express\xe3o da vontade geral, que detestam e pune em um homic\xeddio, ordem em um mortesinho p\xfablico para")
A.eVa=new B.e(717.82,"desviar os cidad\xe3os do assassinho.")
A.eFr=new B.e(720.32,"Quais s\xe3o as leis mais justas e mais \xfateis?")
A.eYe=new B.e(723.48,"S\xe3o as que todos proporiam e desejariam observar nesses momentos em que o interesse particular se cala, ou se identifica com o interesse p\xfablico.")
A.eTH=new B.e(732.57,"Qual \xe9 o sentimento geral sobre a pena de morte?")
A.eZC=new B.e(735.45,"Est\xe1 tra\xe7ado em caracteres em deleves nesses movimentos de indigna\xe7\xe3o e de desprezo que nos inspira a simples vis\xe3o do carrasco, que n\xe3o \xe9 contudo, se")
A.eE9=new B.e(745.57,"n\xe3o o executor inocente da vontade p\xfablica, um cidad\xe3o honesto que contribui para o bem-geral e que defende seguran\xe7a do estado no interior, como o")
A.evO=new B.e(755.25,"soldado, a defende no exterior.")
A.eWp=new B.e(757.79,"Qual \xe9, pois, a origem dessa contradi\xe7\xe3o?")
A.eXK=new B.e(760.69,"E por que esse sentimento de horror resiste a todos os esfor\xe7os da raz\xe3o?")
A.etf=new B.e(765.25,"\xc9 que, numa parte rec\xf4ndita da nossa alma, na qual os princ\xedpios naturais ainda n\xe3o foram alterados, descobrimos um sentimento que nos grita, que um homem")
A.eMO=new B.e(774.87,"n\xe3o tem nenhum direito leg\xedtimo sobre a vida de outro homem, e que s\xf3 a necessidade que estende por toda parte o seu cetro de ferro")
A.eyq=new B.e(783.59,"pode despor da nossa exist\xeancia?")
A.eqV=new B.e(786.09,"que se deve pensar ao ver o s\xe1bio magistrado e os ministros sagrados da justi\xe7a fazer arrastar um culpado a morte, com cerim\xf4nia, com tranquilidade, com")
A.eLJ=new B.e(795.95,"indiferen\xe7a.")
A.ez0=new B.e(797.11,"E enquanto infeliz espera o golpe fatal, por entre convuls\xf5es e angustias, o juiz que acaba de condenar deixa friamente o tribunal para ir provarem pais,")
A.ews=new B.e(810.13,"as do\xe7uras e os prazeres da vida.")
A.eRc=new B.e(812.75,"e talvez louvar-se com secreta complac\xeancia pela autoridade que acaba de exercir.")
A.eId=new B.e(820.71,"N\xe3o ser\xe1 o caso de dizer que essas leis s\xe3o apenas a m\xe1scara da tirania, que essas formalidades cru\xe9is e refletidas da justi\xe7a s\xe3o simplesmente um")
A.ewH=new B.e(831.53,"pretesto para imular-nos com mais confian\xe7a como v\xedtimas sacrificadas ao despotismo insaci\xe1vel?")
A.exd=new B.e(839.34,"O assassinho, que nos aparece como um cr\xednio horr\xedvel, n\xf3s vivemos cometer friamente e sem remor\xe7o.")
A.f__=new B.e(847.44,"N\xe3o poderemos autorizarmos com esse exemplo?")
A.eCY=new B.e(850.88,"Pintava nos amor de violenta como uma cena terr\xedvel, e \xe9 apenas quest\xe3o de um momento.")
A.eV8=new B.e(857.14,"Ser\xe1 menos ainda para aquele que tiver coragem de ir-lhe ao encontro e de poupar-se desse modo tudo que ela tem de doloroso?")
A.ePl=new B.e(866.04,"Tais s\xe3o os tristes e funestos racioc\xednios que perdem uma cabe\xe7a j\xe1 disposta ao crime, o esp\xedrito mais capaz de se deixar conduzir pelos abusos da")
A.f_m=new B.e(875.46,"religi\xe3o, do que pela religi\xe3o mesma.")
A.eU3=new B.e(878.04,"A hist\xf3ria dos homens \xe9 um imenso oceano de erros, no qual se v\xea sobre nadar uma ou outra verdade mal conhecida.")
A.eXN=new B.e(886.2,"N\xe3o me oponham, pois, o exemplo da maior parte das na\xe7\xf5es, que em quase todos os tempos aplicaram a pena de morte contra certos crimes.")
A.eHV=new B.e(895.34,"Esses exemplos nenhuma for\xe7a tem contra verdade que \xe9 sempre tempo de reconhecer.")
A.eqY=new B.e(900.72,"Nesse caso, aprovar se ia um sacrif\xedcio humanos, porque estiveram geralmente em uso entre todos os polvos primitivos, mas se descubra alguns polvos que se abstiveram,")
A.eDB=new B.e(912.3,"mesmo durante um curto espa\xe7o de tempo do emprego da pena de morte, posso prevalecer-me disso com raz\xe3o, pois o destino das grandes verdades \xe9")
A.evT=new B.e(921.37,"n\xe3o brilhar, se n\xe3o com a dura\xe7\xe3o do rel\xe2mpago, no meio da longa noite de trevas que envolve o g\xeanero humano.")
A.eO1=new B.e(928.51,"Ainda n\xe3o chegaram os dias felizes em que a verdade eliminar\xe1 o erro e se tornar\xe1 a pan\xe1gio de maioria, em que o g\xeanero humano n\xe3o")
A.er4=new B.e(937.31,"ser\xe1 iluminado somente pelas verdades reveladas.")
A.eUW=new B.e(940.91,"Sinto quanto a voz fraca de um fil\xf3sofo, ser\xe1 facilmente abafada pelos gritos tumultuosos dos fan\xe1ticos escravos do preconceito.")
A.eYz=new B.e(950.47,"Mas o pequeno n\xfamero de s\xe1bios espalhados pela superf\xedcie da Terra saber\xe1 entenderme.")
A.eDE=new B.e(956.73,"Seu cora\xe7\xe3o aprovar\xe1 meus esfor\xe7os.")
A.eAO=new B.e(959.75,"E se, malgrado todos os obst\xe1culos que afastam do trono, a verdade pudesse penetrar at\xe9 os ouvidos dos pr\xedncipes, saibam eles, que essa verdade les leva")
A.etZ=new B.e(971.01,"os votos secretos da humanidade inteira.")
A.eCS=new B.e(974.25,"Saibam que, se protegerem a verdade Santa, sua gl\xf3ria ou foscar\xe1 a dos mais famosos conquistadores e a equitativa posteridade colocar\xe1 seus nomes acima dos t\xedtulos,")
A.eIn=new B.e(987.29,"14 dos Antoninos, 15 e dos trajanos, 16.")
A.esH=new B.e(992.75,"Teleizo G\xeanero Mano, se, pela primeira vez, recebei-se leis.")
A.f0_=new B.e(997.9,"Hoje que vemos elevados nos tronos de Europa, pr\xedncipes bem feitores, amigos das virtudes pac\xedficas, protetores das ci\xeancias e das artes.")
A.eVh=new B.e(1007.42,"Pais dos seus povos e cidad\xe3os coroados, quando esses pr\xedncipes consolidando suas autoridades trabalham para felicidade dos seus s\xfaditos, quando distr\xf5em esse despotismo intermedi\xe1rio,")
A.euw=new B.e(1020.22,"tanto mais cruel quanto menos solidamente estabelecido, quando comprimem os tiranos subalternos que interceptam os votos do povo e os impedem de chegar at\xe9 o trono,")
A.eEB=new B.e(1030.84,"onde seriam escutados, quando se considera Que, se tais pr\xedncipes deixam subsistir leis defeituosas, \xe9 porque s\xe3o premidos pela extrema dificuldade de destruir erros acreditados por")
A.eVg=new B.e(1043.01,"uma longa s\xe9rie de s\xe9culos e protegidos por um certo n\xfamero de homens interessados que punem.")
A.ezc=new B.e(1049.69,"Todo se dada um esclarecido, deve desejar com o ardor que o poder desses soberanos aindaomente e se torne bastante grande para permitir-lhes a reforma")
A.eZA=new B.e(1059.59,"de uma legisla\xe7\xe3o funesta.")
A.cn2=w([A.eIb,A.eJN,A.eWt,A.eLd,A.eui,A.eDo,A.f1F,A.eRI,A.eK1,A.eEd,A.exD,A.eBF,A.eSI,A.esw,A.eQQ,A.es1,A.ewW,A.eN7,A.eVm,A.f_B,A.eUO,A.eU9,A.eHj,A.euW,A.eP9,A.eXd,A.eKR,A.eIW,A.euf,A.eBy,A.ets,A.eSC,A.eWd,A.eNl,A.eY6,A.eKf,A.eZ2,A.eEE,A.eH3,A.exs,A.eSA,A.eCv,A.eud,A.eGU,A.eR7,A.ePC,A.eGO,A.eLo,A.eRn,A.esN,A.eLg,A.eEt,A.evV,A.eCF,A.eGd,A.eEz,A.eKD,A.f0W,A.eLM,A.eu3,A.eCJ,A.esh,A.esy,A.ewI,A.ePQ,A.eLU,A.eTk,A.eP4,A.eOE,A.ewd,A.eRE,A.f_H,A.eX5,A.eJl,A.eX7,A.eBk,A.eHE,A.eDf,A.eQW,A.f0I,A.f_n,A.eWQ,A.ezG,A.evm,A.eJw,A.eve,A.ew6,A.eQo,A.eBf,A.ePz,A.eS_,A.eOf,A.eDF,A.ezU,A.eHN,A.exM,A.erL,A.f03,A.exW,A.eVa,A.eFr,A.eYe,A.eTH,A.eZC,A.eE9,A.evO,A.eWp,A.eXK,A.etf,A.eMO,A.eyq,A.eqV,A.eLJ,A.ez0,A.ews,A.eRc,A.eId,A.ewH,A.exd,A.f__,A.eCY,A.eV8,A.ePl,A.f_m,A.eU3,A.eXN,A.eHV,A.eqY,A.eDB,A.evT,A.eO1,A.er4,A.eUW,A.eYz,A.eDE,A.eAO,A.etZ,A.eCS,A.eIn,A.esH,A.f0_,A.eVh,A.euw,A.eEB,A.eVg,A.ezc,A.eZA],x.v)
A.eIP=new B.e(0,"Aquele que perturba tranquilidade p\xfablica, que n\xe3o obedece as leis, que violas condi\xe7\xf5es sobre as quais os homens se sustentam e se defendem mutuamente, Esse deve")
A.eEZ=new B.e(11.73,"ser exclu\xeddo da sociedade.")
A.eyF=new B.e(13.81,"Isto \xe9 banido.")
A.etn=new B.e(15.61,"Parece-me que se poderia unbanir aquele esqu\xed, acusados de um crime atroz, s\xe3o suspeitos de culpa com maior verosimilhan\xe7a, mas sem estar plenamente convencidos do")
A.eAM=new B.e(26.69,"crime.")
A.f2_=new B.e(27.53,"Em casos semelhantes, seria mist\xe9rio que uma lei, a menos arbitraria e a mais precisa poss\xedvel, condenasse ao banimento aquele que posesse a na\xe7\xe3o na fatal")
A.f1S=new B.e(38.43,"alternativa de fazer uma enxpada.")
A.etH=new B.e(40.33,"ou de temer um acusado.")
A.eDx=new B.e(43.23,"Seria mist\xe9rio, igualmente, que essa lei deixasse ao banhido o direito sagrado de poder a todo instante provar sua inoc\xeancia e recuperar os seus direitos.")
A.eBw=new B.e(53.93,"Seria mist\xe9rio, enfim, que houvesse raz\xf5es mais fortes para banhir um cidad\xe3o acusado pela primeira vez, do que para condenar a essa pena, um estrangeiro ou")
A.eXD=new B.e(64.35,"um homem que j\xe1 tivesse sido chamado a justi\xe7a.")
A.eMx=new B.e(67.51,"Mas deve aquele que se banhe.")
A.eug=new B.e(69.55,"que se exclui para sempre da sociedade que fazia parte, ser\xe1 o mesmo tempo privado dos seus bens?")
A.eS1=new B.e(76.28,"Essa quest\xe3o pode ser encarado sob diferentes aspectos.")
A.f16=new B.e(79.82,"A perda dos bens \xe9 uma pena maior que a do banimento.")
A.evF=new B.e(83.26,"Deve p\xf4es, a ver casos em que, para proporcionar a pena ao crime, se confiscar\xe3o todos os bens do banido.")
A.f22=new B.e(90.66,"Em outras circunst\xe2ncias, s\xf3 ser\xe1 despojado de uma parte de sua fortuna.")
A.eFb=new B.e(95.54,"E, para certos delitos, o banimento n\xe3o ser\xe1 acompanhado de nenhuma confisca\xe7\xe3o.")
A.evl=new B.e(100.74,"O culpado poder\xe1 perder.")
A.f0m=new B.e(102.38,"Todos os seus bens se alei que pronuncia o banimento declara rompidos todos os la\xe7os que o ligavam a sociedade, porque desde ent\xe3o o cidad\xe3o est\xe1")
A.ewo=new B.e(111.66,"morto, resta somente o homem, e perante a sociedade, a morte pol\xedtica de um cidad\xe3o deve ter as mesmas consequ\xeancias que a morte natural.")
A.ez_=new B.e(121.2,"Segunda a essa m\xe1xima, de ir se h\xe1 talvez que \xe9 evidente que os bens do culpado deveriam reverter para os herdeiros leg\xedtimos e n\xe3o para")
A.eUZ=new B.e(129.64,"o pr\xedncipe.")
A.eSL=new B.e(130.72,"N\xe3o \xe9 nisso, por que me apoiarei para desaprovar as confisca\xe7\xf5es.")
A.eyW=new B.e(134.96,"Se alguns juros consultos sustentaram que as confisca\xe7\xf5es punham freio \xe0s vingan\xe7as dos particulares banidos tirandolizupod\xeardias sernossivos \xe9 que n\xe3o refletiram que n\xe3o basta uma pena")
A.f0P=new B.e(146.82,"produzir algum bem para ser justa.")
A.ewA=new B.e(149.36,"Uma pena s\xf3 \xe9 justa quando necess\xe1ria.")
A.eAo=new B.e(152.54,"Um legislador n\xe3o autorizar\xe1 nunca uma injusti\xe7a \xfatil, se quer prevenir as invas\xf5es da tirania, que vela sem cessar, que seduze a abusa pelo pretesto falaste")
A.eEP=new B.e(163.44,"algumas vantagens moment\xe2neas e que faz deperecer, em pranto e na miseria, um povo cuja ru\xedna prepara para espalhar a abund\xe2ncia e a felicidade sobre uma")
A.eyu=new B.e(174.14,"minoria de homens privilegiados.")
A.eSB=new B.e(176.72,"O uso das confisca\xe7\xf5es, p\xf5e continuamente a pr\xeamio, a cabe\xe7a do infeliz sem defesa, e faz o inocente sofrer os cachigos reservados aos culpados.")
A.eL4=new B.e(187.06,"Pior ainda, as confisca\xe7\xf5es podem fazer do homem de bem incriminoso.")
A.ern=new B.e(192.24,"pois o levam ao crime, reduzindo a indig\xeancia e ao desespero.")
A.eFH=new B.e(197.04,"E al\xe9m disso, n\xe3o h\xe1 espet\xe1culo mais idiondo que o de uma fam\xedlia inteira, coberta de inf\xe2mia, mergulhada nos horrores da miseria pelo crime do seu")
A.eNW=new B.e(206.68,"chefe.")
A.eYL=new B.e(207.64,"Crime que essa fam\xedlia, submetida a autoridade do culpado, n\xe3o poderia prevenir, mesmo que tiverci os meios para tanto.")
A.c8h=w([A.eIP,A.eEZ,A.eyF,A.etn,A.eAM,A.f2_,A.f1S,A.etH,A.eDx,A.eBw,A.eXD,A.eMx,A.eug,A.eS1,A.f16,A.evF,A.f22,A.eFb,A.evl,A.f0m,A.ewo,A.ez_,A.eUZ,A.eSL,A.eyW,A.f0P,A.ewA,A.eAo,A.eEP,A.eyu,A.eSB,A.eL4,A.ern,A.eFH,A.eNW,A.eYL],x.v)
A.eTO=new B.e(0,"A inf\xe2mia \xe9 um sinal da improba\xe7\xe3o p\xfablica, que priva ocupado da considera\xe7\xe3o, da confian\xe7a que a sociedade tinha nele, e de essa esp\xe9cie de fraternidade")
A.f_M=new B.e(10.9,"que unha o cidad\xe3o de um mesmo pa\xeds.")
A.eO4=new B.e(13.66,"Como os efeitos da inf\xe2mia n\xe3o dependem absolutamente das leis, \xe9 nester que a vergonha que a lei em fl\xedge se basei em namoral, ou n\xe3o")
A.eHi=new B.e(22.66,"opini\xe3o p\xfablica.")
A.eZu=new B.e(24.02,"Se se tentasse manchar de inf\xe2mia, uma a\xe7\xe3o que opini\xe3o n\xe3o julga inf\xe2me, ou a lei deixaria de ser respeitada, ou as ideias aceitas de propriedade")
A.eG2=new B.e(33.72,"e de morailles apareceriam, mal-grado todas as declama\xe7\xf5es dos moralistas, sempre impotentes contra a for\xe7a.")
A.eKB=new B.e(41.8,"Do exemplo, declarar inf\xe2mes a\xe7\xf5es indiferentes em si mesmas \xe9 diminuir a inf\xe2nea das que efetivamente merecem ser designadas desse modo.")
A.eZH=new B.e(51.61,"Bem necess\xe1rio evitar que se punam com apenas corporais e dolorosas, certos delitos fundados no orgulho e que fazem dos castigos uma gl\xf3ria.")
A.esv=new B.e(61.5,"Tal \xe9 o fanatismo, que s\xf3 pode ser reprimido pelo rid\xedculo e pela vergonha.")
A.erg=new B.e(67.26,"Uma vez, se o melhor a orgulhosa vaidade dos fan\xe1ticos perante uma grande multid\xe3o de espectadores devem esperar-se felizes e feitos dessa pena, pois que")
A.eW0=new B.e(77.28,"a pr\xf3pria verdade tem necessidade dos maiores esfor\xe7os para se defender, quando \xe9 atacada pela arma do rid\xedculo.")
A.evv=new B.e(84.81,"Opondo assim a for\xe7a, a for\xe7a, e a opini\xe3o, a opini\xe3o, um legislador esclarecido, discipla no Esp\xedrito do povo, h\xe1 admira\xe7\xe3o que lhe causam falso princ\xedpio,")
A.eJ_=new B.e(96.85,"cujo absurdo lhe foi dissimulado com racioc\xednios especiosos.")
A.eYh=new B.e(101.27,"As penas infamantes devem ser raras, porque o emprego demasiado frequente do poder da opini\xe3o enfraquece a for\xe7a da pr\xf3pria opini\xe3o.")
A.ewN=new B.e(110.71,"A inf\xe2meia n\xe3o deve cair t\xe3o?")
A.ez7=new B.e(112.75,"pouco sobre um grande n\xfamero de pessoas ao mesmo tempo, porque a inf\xe2mea de um grande n\xfamero n\xe3o \xe9 mais em breve a inf\xe2mea de ningu\xe9m.")
A.eP2=new B.e(121.49,"Tais s\xe3o os meios de harmonizar as rela\xe7\xf5es invari\xe1veis das coisas e de atender a natureza, que sempre ativa e jamais sujeita aos limites do tempo,")
A.eOB=new B.e(131.57,"destr\xf3i e revoga todas as leis que se afastam dela.")
A.eOj=new B.e(135.39,"N\xe3o \xe9 s\xf3 nas belas artes que \xe9 preciso seguir fialmente a natureza.")
A.eTg=new B.e(140.57,"As institui\xe7\xf5es pol\xedticas, ao menos aquelas que t\xeam um car\xe1ter de sabedoria e elementos de dura\xe7\xe3o, se fundam na natureza.")
A.eKO=new B.e(149.05,"E a verdadeira pol\xedtica n\xe3o \xe9 outra coisa se n\xe3o a arte de dirigir para o mesmo fim de utilidade os sentimentos imut\xe1veis do homem.")
A.czj=w([A.eTO,A.f_M,A.eO4,A.eHi,A.eZu,A.eG2,A.eKB,A.eZH,A.esv,A.erg,A.eW0,A.evv,A.eJ_,A.eYh,A.ewN,A.ez7,A.eP2,A.eOB,A.eOj,A.eTg,A.eKO],x.v)
A.eI9=new B.e(0,"Quanto mais pronta for a pena e mais de perto seguir o delito, tanto mais justa e \xfatil ela ser\xe1, mais justa porque popar\xe1 ao acusar")
A.eBq=new B.e(10.72,"dos cru\xe9is tormentos da incerteza, tormentos superflos, cujo horror aumenta para ele na raz\xe3o da for\xe7a de imagina\xe7\xe3o e do sentimento de fraqueza.")
A.eLi=new B.e(21.55,"A presteza do julgamento \xe9 justa ainda porque a perda da liberdade, sendo j\xe1 uma pena, esta s\xf3 deve preceder a condena\xe7\xe3o na estreita medida que")
A.f_O=new B.e(33.13,"a necessidade ou exige.")
A.eRx=new B.e(34.97,"Se a pris\xe3o \xe9 apenas o meio de deter um cidad\xe3o, at\xe9 que ele seja julgado culpado, como esse meio aflitivo e cruel, deve-se tanto")
A.ezo=new B.e(44.61,"quanto poss\xedvel sua avisar-lhe o rigor e a dura\xe7\xe3o.")
A.eWq=new B.e(48.76,"Um cidad\xe3o detido s\xf3 deve ficar na pris\xe3o o tempo necess\xe1rio para a instru\xe7\xe3o do processo, e os mais antigos detidos t\xeam direito de ser julgados")
A.f1s=new B.e(59.42,"em primeiro lugar.")
A.f0R=new B.e(61.2,"O acusado n\xe3o deve ser encerrado se n\xe3o na medida em que for necess\xe1rio para um impedir, de fugir, ou de ocultar as provas do crime.")
A.ePi=new B.e(70.57,"O processo mesmo deve ser conduzido sem protela\xe7\xf5es, que contraste a de ondo entre a endol\xeancia de um juiz e a ang\xfastia de um acusado.")
A.eX4=new B.e(80.48,"De um lado, um magistrado insens\xedvel, que passa os dias no bem-estar e nos prazeres, e de outro, um infeliz que definha corar no fundo")
A.eNF=new B.e(90.38,"de uma m\xe1smora abomin\xe1vel.")
A.eU1=new B.e(92.88,"Os efeitos do castigo que se segue ao crime devem ser em geral impressionantes e sens\xedveis para os que o testemunharam.")
A.eJo=new B.e(101.36,"Aver\xe1, por\xe9m, necessidade de que esse castigo seja t\xe3o cruel para quem o sofre.")
A.eVQ=new B.e(107.05,"Quando os homens se reuniram em sociedade, foi para s\xf3 se sujeitarem aos m\xednimos males poss\xedveis, e n\xe3o h\xe1 pa\xeds que possa negar esse princ\xedpio incontest\xe1vel.")
A.eyJ=new B.e(118.37,"Eu disse que a presteza da pena \xe9 \xfatil, e \xe9 certo que quanto menos tempo decorrer entre o delito e a pena, tanto mais os")
A.ew9=new B.e(127.21,"esp\xedritos ficar\xe3o compensados da ideia de que n\xe3o h\xe1 crimes sem castigo.")
A.eMk=new B.e(132.91,"tanto mais se abituar\xe3o a considerar o crime como a ca...")
A.esi=new B.e(136.69,"da qual castigo \xe9 o efeito necess\xe1rio insepar\xe1vel.")
A.erX=new B.e(140.85,"\xc9 a liga\xe7\xe3o das ideias que sustenta todo o edif\xedcio do entendimento humano.")
A.eLx=new B.e(145.83,"Sem ela, o prazer eador seriam sentimentos isolados, sem efeito, t\xe3o cedo esquecidos quanto sentidos.")
A.eES=new B.e(154.14,"Os homens sem ideias gerais e princ\xedpios universais, isto \xe9, os homens ignorantes e imbrutecidos, n\xe3o h\xe1gem se n\xe3o segundo as ideias mais vizinhas e mais")
A.f0L=new B.e(164.56,"imediatamente unidas, negligenciam as rela\xe7\xf5es distantes e essas ideias complicadas que s\xf3 se apresentam a homem fortemente apaixonado por um objeto ou aos esp\xedritos esclarecidos.")
A.exT=new B.e(177.18,"A luz da tens\xe3o de cipa no homem apaixonado as trevas que cercam o vulgar.")
A.f1C=new B.e(182.8,"O homem instru\xeddo, acostumado a percorrer e a comparar rapidamente um grande n\xfamero de ideias e de sentimentos opostos, tira do contraste um resultado que constituia")
A.erv=new B.e(193.62,"base de sua conduta, desde ent\xe3o menos incerta e menos perigosa.")
A.evw=new B.e(198.92,"\xe9 p\xf3s da maior import\xe2ncia punir prontamente um crime cometido.")
A.eYY=new B.e(203.38,"Se sequisar que no Esp\xedrito Grosseiro do Vugo, a pintura sedutora das vantagens de uma a\xe7\xe3o criminosa despertima \xe9 de uma ideia de um castigo inevit\xe1vel.")
A.exm=new B.e(214.34,"Uma pena por demais retardada, torna menos estreita a uni\xe3o dessas duas ideias, crime e castigo.")
A.eAV=new B.e(221.87,"Se o supl\xedcio de um acusado causa ent\xe3o alguma impress\xe3o e somente como espet\xe1culo, pois s\xf3 se apresenta ao espectador quando o horror do crime que")
A.eyB=new B.e(231.71,"contribui para fortificar o horror da pena j\xe1 est\xe1 enfraquecido nos esp\xedritos.")
A.eV6=new B.e(237.09,"Poder se ir ainda estreitar mais aliga\xe7\xe3o das ideias de crime e de castigo, dando a pena toda a conformidade poss\xedvel com a natureza do delito,")
A.eTm=new B.e(247.14,"afinde que o receio de um castigo especial, a faixe o esp\xedrito do caminho, a que conduzia a perspectiva de crime, vantajoso.")
A.evg=new B.e(255.44,"\xc9 preciso que a ideia do supl\xedcio esteja sempre presente no cora\xe7\xe3o do homem fraco e dom\xednio sentimento que o leva ao crime.")
A.eDT=new B.e(264.48,"Entre v\xe1rios povos, pune-se os crimes pouco consider\xe1veis, com a pris\xe3o ou com a escravid\xe3o num pa\xeds distante.")
A.eVs=new B.e(271.82,"Isto \xe9, manda-se ocupado levar um exemplo in\xfatil a uma sociedade que ele n\xe3o ofendeu.")
A.eSM=new B.e(278.09,"Como os homens n\xe3o se entregam a princ\xedpio aos maiores crimes, a maior parte dos que assistem ao supl\xedcio de um celerado, acusado de algum crime")
A.eSn=new B.e(287.57,"mostruoso, n\xe3o experimentam nenhum sentimento de terror, alverem um castigo que jamais imagina um poder merecer.")
A.eAg=new B.e(295.53,"Ao contr\xe1rio, a puni\xe7\xe3o p\xfablica dos pequenos delitos mais comuns causar lheana a alma uma impress\xe3o salutar, que os afastar\xe1 de grandes crimes, desviando os primeiros")
A.eXU=new B.e(306.41,"dos que os s\xe3o menos.")
A.cnW=w([A.eI9,A.eBq,A.eLi,A.f_O,A.eRx,A.ezo,A.eWq,A.f1s,A.f0R,A.ePi,A.eX4,A.eNF,A.eU1,A.eJo,A.eVQ,A.eyJ,A.ew9,A.eMk,A.esi,A.erX,A.eLx,A.eES,A.f0L,A.exT,A.f1C,A.erv,A.evw,A.eYY,A.exm,A.eAV,A.eyB,A.eV6,A.eTm,A.evg,A.eDT,A.eVs,A.eSM,A.eSn,A.eAg,A.eXU],x.v)
A.eMa=new B.e(0,"Gra\xe7as n\xe3o \xe9 o rigor do supl\xedcio que previnha os crimes com mais seguran\xe7a, mas a certeza do castigo.")
A.eK8=new B.e(7.44,"o zelo vigilante do magistrado, e essa severidade inflex\xedvel, que s\xf3 \xe9 uma virtude no juiz quando as leis s\xe3o brandas.")
A.eCs=new B.e(16.42,"A perspectiva de um castigo moderado, mais inevit\xe1vel, causar\xe1 sempre uma forte impress\xe3o mais forte do que o vago temor de um supl\xedcio terr\xedvel, em rela\xe7\xe3o")
A.euT=new B.e(27.52,"ao qual se apresenta alguma esperan\xe7a de impunidade.")
A.eJ6=new B.e(31.21,"O homem treme a ideia dos menores males quando v\xea a impossibilidade de evit\xe1-los.")
A.etp=new B.e(37.23,"Ao passo que a esperan\xe7a, doce filha do c\xe9u, que tantas vezes nos proporciona todos os bens, a facta sempre a ideia dos tormentos mais cru\xe9is,")
A.eFk=new B.e(47.75,"por pouco que ela seja sustentada.")
A.eUt=new B.e(50.41,"A que pelo exemplo da impunidade, que a fraqueza ou o amor do ouro t\xe3o frequentemente concede.")
A.eBe=new B.e(57.61,"\xc0s vezes, a gente se abistende punir um delito pouco importante quando o ofendido perdoa.")
A.er_=new B.e(64.09,"\xc9 um lato de benevol\xeancia, mas um lato contr\xe1rio ao bem p\xfablico.")
A.eWW=new B.e(68.91,"Um particular pode bem n\xe3o exigir a repara\xe7\xe3o do mal que se lhe fez, mas o perd\xe3o que ele concede n\xe3o pode destruir a necessidade do")
A.eK3=new B.e(77.63,"exemplo.")
A.eRb=new B.e(78.61,"O direito de punir n\xe3o pertence a nenhum cidad\xe3o em particular.")
A.eTP=new B.e(82.81,"Pert\xeancia \xe0s leis, que s\xe3o o \xf3rg\xe3o da vontade de todos.")
A.exR=new B.e(86.83,"Um cidad\xe3o ofendido pode renunciar a sua por\xe7\xe3o desse direito, mas n\xe3o tem nenhum poder sobre os outros.")
A.eHS=new B.e(94.06,"Quando as penas se tiverem tornado menos cru\xe9is, a dem\xeancia e o perd\xe3o ser\xe3o menos necess\xe1rios, feliz a na\xe7\xe3o que n\xe3o mais lhes deseo nome de")
A.eyl=new B.e(103.04,"virtudes.")
A.eT3=new B.e(104.08,"A dem\xeancia que se tem visto em alguns soberanos substituir outras qualidades que eles faltavam para cumprir os deveres do trono deveria ser banhida de uma")
A.err=new B.e(113.88,"legisla\xe7\xe3o s\xe1bia, na qual as penas fossem brandas e a justi\xe7a feita com formas prontas e regulares.")
A.eQ3=new B.e(121.06,"Essa verdade parecer\xe1 dura, apenas aos que vivem submetidos aos abusos de uma jurisprud\xeancia criminal, que concede a gra\xe7a e o perd\xe3o necess\xe1rios em raz\xe3o mesmo")
A.f1N=new B.e(131.64,"da atrocidade das penas.")
A.f1Z=new B.e(133.48,"e do absurdo das leis.")
A.eGf=new B.e(135.64,"O direito de conceder gra\xe7a \xe9 sem d\xfavida a mais bela prerogativa do trono.")
A.ewG=new B.e(141.16,"\xc9 o mais precioso atributo do poder soberano, mas ao mesmo tempo \xe9 uma improba\xe7\xe3o t\xe1ssita das leis existentes.")
A.eMz=new B.e(149.53,"O soberano que se ocupa com a felicidade p\xfablica e que julga contribuir para ela, exercendo o direito de conceder gra\xe7a, eleva-se ent\xe3o contra o")
A.eBX=new B.e(159.39,"c\xf3digo criminal, consagrado, mal-grado seus v\xedcios, pelos preconceitos antigos, pelo calha-ma\xe7o em postor dos comentadores.")
A.eti=new B.e(168.59,"pelo grave aparelho das velhas formalidades.")
A.erx=new B.e(171.73,"Enfim, pelo sufr\xe1gio dos semiss\xe1bios, sempre mais ensinuantes e mais escutados do que os verdadeiros s\xe1bios.")
A.eU6=new B.e(179.93,"Sendo a clemen\xe7a a virtude do legislador e n\xe3o do executor das leis, devendo manifestar-se no c\xf3digo e n\xe3o em julgamento particulares, se se deixar")
A.eWw=new B.e(190.13,"ver aos homens que o crime pode ser perdoado e que o castigo nem sempre a sua consequ\xeancia necess\xe1ria, nutre-se nele a esperan\xe7a da impunidade,")
A.erP=new B.e(200.55,"faz e com que aceiten os suplicios n\xe3o como atos de justi\xe7a, mas como atos de viol\xeancia.")
A.eSZ=new B.e(207.48,"Quando soberano consegue gra\xe7a um criminoso, n\xe3o ser\xe1 o caso de dizer que sacrifica a seguran\xe7a p\xfablica, adi\xe3o particular e que, por um ato de cega")
A.eAz=new B.e(217.4,"benevol\xeancia, pronuncia um decreto geral de impunidade, sejam poes \xe0s leis inexor\xe1veis, sejam os executores das leis inflex\xedveis, seja por\xe9m o legislador indulgente e humano.")
A.ezC=new B.e(231.92,"Arquiteto prudente.")
A.eVB=new B.e(233.52,"Depor base ao seu edif\xedcio, o amor que todo homem tenha o pr\xf3prio bem-estar e saiba fazer resultar o bem-geral do concurso dos interesses")
A.eUQ=new B.e(242.12,"particulares.")
A.eYu=new B.e(243.28,"N\xe3o se ver\xe1, assim, constrangido a recorrer a l\xeas imperfeitas, a meios poucos refletidos, que separam a cada instante os interesses da sociedade do cidad\xe3o.")
A.ePo=new B.e(254.42,"N\xe3o ser\xe1 for\xe7ado a elevar sobre o medo e a desconfian\xe7a o simul\xe1culo da felicidade p\xfablica.")
A.ePh=new B.e(261.1,"Fil\xf3sofo profundo e sens\xedvel.")
A.evB=new B.e(262.89,"ter\xe1 deixado aos seus irm\xe3os o goso pac\xedfico da pequena por\xe7\xe3o de felicidade que o ser supremo lhes concedeu nessa terra, que n\xe3o \xe9 mais do")
A.eR8=new B.e(272.33,"que um ponto no meio de todos os mundos.")
A.cly=w([A.eMa,A.eK8,A.eCs,A.euT,A.eJ6,A.etp,A.eFk,A.eUt,A.eBe,A.er_,A.eWW,A.eK3,A.eRb,A.eTP,A.exR,A.eHS,A.eyl,A.eT3,A.err,A.eQ3,A.f1N,A.f1Z,A.eGf,A.ewG,A.eMz,A.eBX,A.eti,A.erx,A.eU6,A.eWw,A.erP,A.eSZ,A.eAz,A.ezC,A.eVB,A.eUQ,A.eYu,A.ePo,A.ePh,A.evB,A.eR8],x.v)
A.eDb=new B.e(0,"Ser\xe3o justos os azilos, e ser\xe1 \xfatil o uso estabelecido entre as na\xe7\xf5es de permutarem entre si os criminosos.")
A.eYZ=new B.e(7.48,"Em toda a extens\xe3o de um estado pol\xedtico, n\xe3o deve haver nenhum lugar fora da depend\xeancia das leis.")
A.ewv=new B.e(13.62,"A for\xe7a destas deve seguir o cidad\xe3o por toda parte, como a sombra segue o corpo.")
A.eTb=new B.e(19.54,"A pouca diferen\xe7a entre a impunidade e os azilos, e como o melhor meio de impedir o crime \xe9 a perspectiva de um castigo certo e")
A.eQa=new B.e(27.98,"inevit\xe1vel.")
A.eEx=new B.e(29.13,"Os asilos que representam um abrigo contra a\xe7\xe3o das leis convidam mais ao crime do que as penas ou evitam.")
A.exp=new B.e(36.29,"Do momento em que se tem a esperan\xe7a de vitalos, multiplicar os asilos \xe9 formar pequenas soberanias, porque quando as leis n\xe3o t\xeam poder, novas pot\xeancias")
A.etW=new B.e(46.25,"se formam de ordem comum, estabelece-se um esp\xedrito oposto ao do corpo inteiro da sociedade.")
A.etV=new B.e(52.75,"Vesse na hist\xf3ria de todos os povos que os azilos foram a fonte de grandes revolu\xe7\xf5es nos estados e nas opini\xf5es humanas, pretenderam alguns que cometiram")
A.eJM=new B.e(62.57,"crime num lugar.")
A.eNm=new B.e(63.97,"Isto \xe9, um ato contr\xe1rio as leis teriam estas em toda parte o direito de punir.")
A.eAm=new B.e(69.79,"Ser\xe1 a qualidade de s\xfadito, nesse caso, um car\xe1ter indelevel?")
A.eXQ=new B.e(74.57,"Ser\xe1 o nome de s\xfadito pior que o descravo?")
A.eAs=new B.e(77.63,"E admitir-se a que um homem habita um pa\xeds e seja submetido \xe0s leis de outro pa\xeds, que suas a\xe7\xf5es fiquem ao mesmo tempo subordinadas")
A.eQU=new B.e(85.63,"a dois soberanos e a duas legisla\xe7\xf5es muitas vezes contradit\xf3rias, ou osou se dizer assim que um crime cometida em constante nopla podia ser punido em")
A.eGi=new B.e(95.02,"Paris, porque aquele que ofende uma sociedade humana merece ter todos os homens por inimigos e deve ser objeto da execra\xe7\xe3o universal.")
A.eCC=new B.e(103.52,"No entanto os ju\xedzes n\xe3o s\xe3o vingadores do g\xeanero humano em geral, s\xe3o os defensores das conven\xe7\xf5es particulares que ligam entre si um certo n\xfamero de")
A.eMw=new B.e(111.74,"homens.")
A.eH2=new B.e(112.48,"Um crime s\xf3 deve ser punido no pa\xeds onde foi cometido, porque \xe9 somente a\xed e n\xe3o em outra parte que os homens s\xe3o for\xe7ados a")
A.f_C=new B.e(121.1,"reparar, pelo exemplo da pena, os funestos efeitos que o exemplo do crime pode produzir.")
A.eWI=new B.e(128.06,"Um celerado cujos crimes precedentes n\xe3o puderam violar as leis de uma sociedade da qual n\xe3o era membro, pode bem ser temido e expulso dessa sociedade,")
A.erO=new B.e(138.86,"mas as leis n\xe3o podem infligir-lhe outra pena, pois s\xe3o feitas somente para punir o mal que lhe \xe9 feito e n\xe3o o crime que")
A.evG=new B.e(147.26,"n\xe3o as ofende.")
A.eH8=new B.e(148.64,"Ser\xe1 pois \xfatil que as na\xe7\xf5es permutem reciprocamente entre si os criminosos?")
A.eBI=new B.e(154.28,"Certamente, a persuas\xe3o de n\xe3o encontrar nenhum lugar na Terra em que o crime possa ficar impune seria um meio bem eficaz de preven\xed-lo.")
A.eF2=new B.e(163.45,"N\xe3o usarei, por\xe9m, decidir essa quest\xe3o, at\xe9 que as leis tornando-se mais conformes aos sentimentos naturais do homem, com penas mais brandas, impedindo o arbitrio")
A.eTj=new B.e(174.41,"dos ju\xedzes e da opini\xe3o, assegurem a inoc\xeancia e preservem a virtude das persegui\xe7\xf5es.")
A.ePW=new B.e(181.02,"Da inveja, at\xe9 que a tirania, relegada a Oriente, tenha deixado a Europa sob o doce imp\xe9rio da raz\xe3o, dessa raz\xe3o eterna, que unhe com o")
A.exw=new B.e(190.86,"la\xe7o indissoluvel, os interesses do soberano aos interesses dos povos.")
A.cqH=w([A.eDb,A.eYZ,A.ewv,A.eTb,A.eQa,A.eEx,A.exp,A.etW,A.etV,A.eJM,A.eNm,A.eAm,A.eXQ,A.eAs,A.eQU,A.eGi,A.eCC,A.eMw,A.eH2,A.f_C,A.eWI,A.erO,A.evG,A.eH8,A.eBI,A.eF2,A.eTj,A.ePW,A.exw],x.v)
A.eGR=new B.e(0,"Ser\xe1 vantajoso para a sociedade por a pr\xeamio a cabe\xe7a de um criminoso, armar cada cidad\xe3o de um punhal e fazer assim outros tantos carrascos?")
A.eCE=new B.e(9.5,"Ou o criminoso saiu do pa\xeds?")
A.exa=new B.e(11.58,"Ou ainda est\xe1 nele?")
A.eBZ=new B.e(12.97,"No primeiro caso, excitam se o cidad\xe3o zacometer um assassinho, atingir talvez um inocente, amerecer suplicios.")
A.eD9=new B.e(21.37,"Faz-se uma inj\xfaria na a\xe7\xe3o estrangeira, espesinha-se-lhe autoridade, autoriza-se que se fa\xe7am semelhantes os urpa\xe7\xf5es entre os pr\xf3prios vizinhos.")
A.evt=new B.e(30.97,"Se o criminoso ainda est\xe1 no pa\xeds, cuja esleis violou, o governo que p\xf5e sua cabe\xe7a a pr\xeamio revela fraqueza.")
A.eXc=new B.e(38.31,"Quando a gente tem for\xe7a pra defender-se, n\xe3o compro socorro de outrem.")
A.eTS=new B.e(42.89,"Al\xe9m disso, o uso de poraprem e a cabe\xe7a de um cidad\xe3o anula todas as ideias de moral e de virtude, t\xe3o fracas e t\xe3o abaladas")
A.eMj=new B.e(51.27,"no Esp\xedrito humano.")
A.eVl=new B.e(52.81,"De um lado, as leis pune em atrai\xe7\xe3o.")
A.ex4=new B.e(55.55,"De outro, autorizam-na.")
A.eTX=new B.e(57.28,"O legislador aperta com uma das m\xe3os os la\xe7os de sangue de amizade e com a outra recompensa aquele que os quebra.")
A.ezR=new B.e(65.16,"Sempre em contradi\xe7\xe3o consigo mesmo, hora procure espalhar a confian\xe7a e animar os que duvidam, hora sem\xe9ia desconfian\xe7a em todos os cora\xe7\xf5es.")
A.erq=new B.e(74.86,"Para prevenir um crime, faz nascer sem.")
A.eBl=new B.e(77.88,"Semelhante os uso s\xf3 conv\xe9m as na\xe7\xf5es fracas, cujas leis s\xf3 servem para sustentar por um momento um edif\xedcio de ru\xednas que todo se esborou, mas")
A.eTA=new B.e(87.75,"a medida que as luzes de uma na\xe7\xe3o se difundem, a boa feia, confian\xe7a, rec\xedproca, se tornam necess\xe1rias e a pol\xedtica \xe9, enfim, constrangida de metilas.")
A.eHP=new B.e(98.71,"Ent\xe3o, desmancham-se e previnem-se mais facilmente as cabalas, os artificios, as manobras obscuras e indiretas.")
A.eSp=new B.e(107.15,"Ent\xe3o tamb\xe9m, o interesse geral sai sempre vencedor dos interesses particulares.")
A.eLZ=new B.e(112.48,"Os povos esclarecidos poderiam buscar li\xe7\xf5es em alguns s\xe9culos de ignor\xe2ncia, nos quais a moral particular era sustentada pela moral p\xfablica.")
A.eBa=new B.e(121.7,"As na\xe7\xf5es s\xf3 ser\xe3o felizes quando a Samoral estiver estreitamente ligada \xe0 pol\xedtica, mas leis que recompensam a trai\xe7\xe3o que ascendem entre os cidad\xe3os uma guerra")
A.eHa=new B.e(132.24,"clandestina, que excita suspeitas rec\xedprocas, o porci\xe3o sempre \xe9 essa uni\xe3o t\xe3o necess\xe1ria da pol\xedtica e da moral.")
A.evs=new B.e(141.77,"homens, seguran\xe7a e paz, que lhes aliviaria a mis\xe9ria e que traeria as na\xe7\xf5es mais longos intervalos de reposo e concorda do que aqueles de que")
A.f0c=new B.e(151.31,"at\xe9 o presente gozaram.")
A.c3N=w([A.eGR,A.eCE,A.exa,A.eBZ,A.eD9,A.evt,A.eXc,A.eTS,A.eMj,A.eVl,A.ex4,A.eTX,A.ezR,A.erq,A.eBl,A.eTA,A.eHP,A.eSp,A.eLZ,A.eBa,A.eHa,A.evs,A.f0c],x.v)
A.ey_=new B.e(0,"As delitos, o interesse de todos, n\xe3o \xe9 somente que se cometam poucos crimes, mas ainda que os delitos mais funestos a sociedade sejam os mais")
A.eRm=new B.e(9.14,"raros.")
A.ev3=new B.e(10.24,"Os meios que a legisla\xe7\xe3o emprega para impedir os crimes devem, pois, ser mais fortes \xe0 medida que o delito \xe9 mais contr\xe1rio ao bem p\xfablico")
A.eRK=new B.e(18.96,"e pode tornar-se mais comum.")
A.ePX=new B.e(21.6,"Deve, parece haver uma propor\xe7\xe3o entre os delitos e as penas.")
A.eJg=new B.e(25.71,"Se o prazer eador s\xe3o os dois grandes motores dos seres sens\xedveis, se entre os motivos que determina os homens em todas as suas a\xe7\xf5es, o")
A.eZI=new B.e(35.65,"supremo legislador colocou como os mais poderosos, as recompensas e as penas, se dois crimes que atingem desigualmente a sociedade recebem o mesmo castigo,")
A.eNy=new B.e(48.08,"O homem inclinado ao crime n\xe3o tendo que temer uma pena maior para o crime mais mostruoso, decidir se h\xe1 mais facilmente pelo delito que lhe")
A.f1i=new B.e(57.62,"seja mais vantajoso.")
A.erc=new B.e(59.36,"E a distribui\xe7\xe3o desigual das penas produzir\xe1 a contradi\xe7\xe3o t\xe3o not\xf3ria quando frequente, de que as leis ter\xe3o de punir os crimes que tiveram feito na")
A.eSW=new B.e(69.52,"ser.")
A.euo=new B.e(70.36,"Se se estabelece um mesmo castigo, a pena de morte, por exemplo, para quem matam faz\xe3o e para quem matam homem ou falsificam escrito importante, em")
A.ePV=new B.e(81.1,"breve n\xe3o se far\xe1 mais nenhuma diferen\xe7a entre esses delitos, destruir se\xe3o no cora\xe7\xe3o do homem.")
A.ewn=new B.e(87.98,"Os sentimentos morais.")
A.eS8=new B.e(89.79,"obra de muitos s\xe9culos, sementada por ondas de sangue, estabelecida com lente d\xe3o atrav\xe9s mil obst\xe1culos.")
A.eEG=new B.e(98.13,"\xc9 dif\xedcil que s\xf3 se pode levar com socorro dos mais sublims motivos e o aparato das mais solenes formalidades.")
A.eNt=new B.e(106.87,"Env\xe3o que se tentaria prevenir todos os abusos que se originam da fermenta\xe7\xe3o cont\xednua das paix\xf5es humanas.")
A.eNj=new B.e(114.54,"Esses abusos crescem em raz\xe3o da popula\xe7\xe3o e do choque dos interesses particulares que \xe9 imposs\xedvel dirigir em linha reta para o bem p\xfablico.")
A.eQL=new B.e(124.56,"N\xe3o se pode provar essa acert\xe3o com toda essa te d\xe3o matem\xe1tica.")
A.eLf=new B.e(128.62,"Pode se por\xe9m apoi\xe1-la com exemplos not\xe1veis, lan\xe7ar e os olhos sobre a hist\xf3ria e ver\xe9is crescerem os abusos \xe0 medida que os imp\xe9rios aumentam.")
A.eGg=new B.e(138,"Ora, como o Esp\xedrito Nacional se enfraquece na mesma propor\xe7\xe3o, o pendor para o crime crescer\xe1 em raz\xe3o da vantagem, que cada um descobre no abuso")
A.eMf=new B.e(147.84,"mesmo, e a necessidade de agravar as penas seguir\xe1 necessariamente igual progresso.")
A.eGI=new B.e(153.9,"Semelhante agravita\xe7\xe3o dos corpos, uma for\xe7a secreta em pele nos sempre para o nosso bem-estar.")
A.esJ=new B.e(160.64,"Essa impuls\xe3o s\xf3 \xe9 enfraquecida pelos obst\xe1culos que as leis lhe op\xf5em.")
A.eZv=new B.e(165.5,"Todos os diversos atos do homem s\xe3o efeitos dessa tend\xeancia interior.")
A.f08=new B.e(170.02,"As penas s\xe3o os obst\xe1culos pol\xedticos que impedem os funestos efeitos dos choque dos interesses pessoais, sem destruir-lhes a causa, que \xe9 o amor de")
A.eSg=new B.e(179.36,"si mesmo, insepar\xe1vel da humanidade.")
A.eYv=new B.e(182.33,"O legislador deve ser um arquiteto \xe1bio, que saiba ao mesmo tempo, empregar todas as for\xe7as que podem contribuir para consolidar o edif\xedcio e enfraquecer todas")
A.eNU=new B.e(192.79,"as que possam arruin\xe1-lo.")
A.f0H=new B.e(194.75,"Supondo-se a necessidade da reuni\xe3o dos homens em sociedade, mediante conven\xe7\xf5es estabelecidas pelos interesses opostos de cada particular, achar se h\xe1 um progresso de crimes,")
A.eGx=new B.e(206.91,"dos quais o maior ser\xe1 aquele que tende a destrui\xe7\xe3o da pr\xf3pria sociedade.")
A.eTC=new B.e(212.01,"Os menores delitos ser\xe3o as pequenas ofensas feitas aos particulares.")
A.ex2=new B.e(216.55,"Entre esses dois extremos estar\xe3o compreendidos todos os atos opostos ao bem p\xfablico, deixe o mais criminoso at\xe9 o menos pass\xedvel de culpa.")
A.eYp=new B.e(226.61,"Se os c\xe1lculos exatos pudessem aplicar-se a todas as combina\xe7\xf5es obscuras que fazem os homens agir, seria mister procurar e fixar uma progress\xe3o de penas")
A.eKZ=new B.e(236.61,"correspondente \xe0 progress\xe3o dos crimes.")
A.eSv=new B.e(239.55,"O quadro dessas duas progress\xf5es seria a medida da liberdade ou da escravid\xe3o da humanidade ou da maldade de cada na\xe7\xe3o.")
A.ezj=new B.e(247.57,"Bastaar\xe1 com tudo que o lejos lador s\xe1bio estabele\xe7a divis\xf5es principais na distribui\xe7\xe3o das penas, proporcionadas aos delitos e que, sobretudo, n\xe3o aplique os menores castigos")
A.eVM=new B.e(259.77,"aos maiores crimes.")
A.cbC=w([A.ey_,A.eRm,A.ev3,A.eRK,A.ePX,A.eJg,A.eZI,A.eNy,A.f1i,A.erc,A.eSW,A.euo,A.ePV,A.ewn,A.eS8,A.eEG,A.eNt,A.eNj,A.eQL,A.eLf,A.eGg,A.eMf,A.eGI,A.esJ,A.eZv,A.f08,A.eSg,A.eYv,A.eNU,A.f0H,A.eGx,A.eTC,A.ex2,A.eYp,A.eKZ,A.eSv,A.ezj,A.eVM],x.v)
A.eFO=new B.e(0,"J\xe1 observamos que a verdadeira medida dos delitos \xe9 o dano causando a sociedade.")
A.eE7=new B.e(6.32,"Exa\xed uma dessas verdades que, embora evidentes para o Esp\xedrito menos perspic\xe1s, mais ocultas por um concurso singular de circunst\xe2ncias, s\xf3 s\xe3o conhecidas de um pequeno")
A.eLc=new B.e(18.22,"n\xfamero de pensadores em todos os pa\xedses e em todos os s\xe9culos que j\xe1 se conhecemos.")
A.eDQ=new B.e(24.4,"As opini\xf5es espalhadas pelos desputas e as paix\xf5es dos tiranos abafaram as no\xe7\xf5es simples e as ideias naturais que constitu\xedam, sem d\xfavida, a filosofia das sociedades")
A.eJc=new B.e(36.34,"primitivas.")
A.eqT=new B.e(46.57,"Hoje, enfim, as luzes do nosso s\xe9culo dissipam os tenebrosos projetos do despotismo, reconduzendonos aos princ\xedpios da filosofia, e mostrando-nos-nos com mais certeza.")
A.eKt=new B.e(60.27,"Esperemos que a funeste experi\xeancia dos s\xe9culos passados n\xe3o seja perdida, e que os princ\xedpios naturais reapare\xe7am entre os homens, malgrado todos os obst\xe1culos que se")
A.f_1=new B.e(71.99,"lhes op\xf5em.")
A.eLw=new B.e(73.11,"A grandeza do crime n\xe3o depende da inten\xe7\xe3o de quem o comete, como erroneamente o julgaram alguns, porque a inten\xe7\xe3o do acusado depende das impress\xf5es causadas")
A.eEs=new B.e(84.54,"pelos objetos presentes e das disposi\xe7\xf5es precedentes da alma.")
A.eUh=new B.e(89.48,"Esses sentimentos variam em todos os homens e no mesmo indiv\xedduo com a r\xe1pida sucess\xe3o das ideias, das paix\xf5es e das circunst\xe2ncias.")
A.eWE=new B.e(98.34,"Se se punissem em tens\xe3o, seria preciso ter n\xe3o som c\xf3digo particular para cada cidad\xe3o, mas uma nova lei penal para cada crime.")
A.eDU=new B.e(107.42,"Muitas vezes, com a melhor das inten\xe7\xf5es, um cidad\xe3o faz a sociedade os maiores males, ao passo que um outro lepresta grandes servi\xe7os com a vontade")
A.ezN=new B.e(116.9,"de prejudicar.")
A.eu6=new B.e(118.44,"Outros juros consultos medem a gravidade do crime pela dignidade da pessoa ofendida, de prefer\xeancia ao mal que possa causar a sociedade.")
A.evk=new B.e(127.46,"Se esse m\xe9todo fosse aceito, uma pequena irrever\xeancia para concer supremo mereceria uma pena bem mais severa do que o assassinho de um monarca, pois a")
A.eZF=new B.e(137.56,"superioridade da natureza divina compensaria infinitamente a diferen\xe7a da ofensa.")
A.eRX=new B.e(143.88,"outros finalmente julgaram o delito tanto mais grave quanto maior a ofensa, a divindade.")
A.eLm=new B.e(151.48,"Sentir se h\xe1 facilmente quanto essa opini\xe3o \xe9 falsa, se se examinarem com sangue frio as verdadeiras rela\xe7\xf5es que unem os homens entre si e as")
A.f_D=new B.e(161.44,"que existem entre o homem e Deus.")
A.ew_=new B.e(163.66,"As primeiras s\xe3o rela\xe7\xf5es de igualdade, s\xf3 necessidade faz nascer.")
A.euI=new B.e(168.65,"do choque das paix\xf5es e da posi\xe7\xe3o dos interesses particulares, a ideia da unidade comum, base da justi\xe7a humana.")
A.f1R=new B.e(176.81,"Ao contr\xe1rio, as rela\xe7\xf5es que existem entre o homem e Deus s\xe3o rela\xe7\xf5es de depend\xeancia, que nos submetem a um ser perfeito e criador de todas")
A.eMZ=new B.e(186.43,"as coisas, a um Senhor soberano, que somente assim reservou o direito de ser ao mesmo tempo legislador e ju\xedzo, somente ele pode ser a um")
A.eVi=new B.e(197.15,"tempo uma e outra coisa.")
A.eGD=new B.e(199.73,"Se Ele estabeleceu penas eternas para aquele que infringiu suas leis, Qual ser\xe1 o inceto bastante temer\xe1rio que usar\xe1 a virem socorro de sua justi\xe7a divina,")
A.evf=new B.e(210.48,"para empreender vingar o ser que se basta a si mesmo, que os crimes n\xe3o podem tristecer, que os castigos n\xe3o podem alegrar, e que \xe9")
A.eTK=new B.e(219.1,"o \xfanico na natureza a agir de maneira constante?")
A.eCD=new B.e(222.43,"A grandeza do pecado ou da ofensa para com Deus depende da maldade do cora\xe7\xe3o, e para que os homens pudessem sondar esse abismo, serlisia preciso")
A.eBx=new B.e(232.79,"socorro da revela\xe7\xe3o.")
A.eW6=new B.e(234.85,"Como poderiam eles determinar as penas dos diferentes crimes sobre princ\xedpios cuja base lisa \xe9 desconhecida?")
A.eUl=new B.e(242.45,"Seria riscado punir quando Deus perdoa e perdoar quando Deus punhe.")
A.eXB=new B.e(247.48,"Se os homens ofendem a Deus complicado, muitas vezes o ofendem mais ainda encarregando-se do cuidado de ving\xe1-lo.")
A.c3F=w([A.eFO,A.eE7,A.eLc,A.eDQ,A.eJc,A.eqT,A.eKt,A.f_1,A.eLw,A.eEs,A.eUh,A.eWE,A.eDU,A.ezN,A.eu6,A.evk,A.eZF,A.eRX,A.eLm,A.f_D,A.ew_,A.euI,A.f1R,A.eMZ,A.eVi,A.eGD,A.evf,A.eTK,A.eCD,A.eBx,A.eW6,A.eUl,A.eXB],x.v)
A.ePM=new B.e(0,"A crimes que tendem diretamente a destrui\xe7\xe3o da sociedade, ou dos que representam.")
A.f_s=new B.e(5.38,"Outros atingem o cidad\xe3o em sua vida, nos seus bens ou em sua honra.")
A.f0w=new B.e(10.38,"Outros, finalmente, s\xe3o atos contr\xe1rios ao que a lei preescreve ou proib, tendo em vista ao bem p\xfablico.")
A.ePZ=new B.e(17.22,"Todo o ato n\xe3o compreendido numa dessas classes n\xe3o pode ser considerado como crime, nem punido como tal, se n\xe3o pelos que descobrem isso o seu")
A.eHI=new B.e(26.34,"interesse particular.")
A.eXM=new B.e(27.72,"Por n\xe3o se ter sabido guardar esses limites, \xe9 que se vem todas as na\xe7\xf5es uma oposi\xe7\xe3o entre as leis e amoral, e muitas vezes uma")
A.eKw=new B.e(36.8,"oposi\xe7\xe3o entre aquelas mesmas.")
A.eIJ=new B.e(39.12,"O homem de bem est\xe1 exposto \xe0s penas mais severas.")
A.eIy=new B.e(42.76,"As palavras v\xedcio e virtude n\xe3o passam de sons vagos.")
A.eQz=new B.e(46.78,"A exist\xeancia do cidad\xe3o envolve-se de incerteza, e os corpos pol\xedticos caem numa letargia funesta, que os conduz insensivelmente \xe0 ru\xedna.")
A.eCu=new B.e(56.59,"Cada cidad\xe3o pode fazer tudo que n\xe3o \xe9 contr\xe1rio \xe0s leis, sem temer outros inconvenientes, al\xe9m dos que podem resultar de sua a\xe7\xe3o em si mesma.")
A.eBj=new B.e(65.87,"Esse dogma pol\xedtico deveria ser gravado no Esp\xedrito dos Povos, proclamado pelos magistrados supremos e protegido pelas leis.")
A.eKq=new B.e(74.99,"Sem esse dogma sagrado.")
A.eNX=new B.e(76.95,"Toda a sociedade leg\xedtima n\xe3o pode subsistir por muito tempo, porque ele \xe9 a justa recompensa do sacrif\xedcio que os homens fizeram de sua independ\xeancia e")
A.eL3=new B.e(86.59,"de sua liberdade.")
A.eIT=new B.e(88.01,"\xc9 essa opini\xe3o que torna as almas fortes e generosas, que eleva o esp\xedrito, que inspira os homens uma virtude superior ao medo, e os faz")
A.eTN=new B.e(97.57,"desprezar essa miser\xe1vel maliabilidade que tudo aprova e que \xe9 a \xfanica virtude dos homens bastante fracos para supor...")
A.eXv=new B.e(106.12,"Temente uma exist\xeancia prec\xe1ria incerta.")
A.eue=new B.e(109.54,"Percorram-se com vis\xe3o filos\xf3fica, as leis e a hist\xf3ria das na\xe7\xf5es, e se ver\xe3o quase sempre os nomes de vista e virtude, de bom e")
A.eFJ=new B.e(118.78,"mal-cidad\xe3o, mudarem de valor segundo tempo e as circunst\xe2ncias.")
A.ew1=new B.e(123.66,"N\xe3o s\xe3o por\xe9m as reformas operadas no estado ou nos neg\xf3cios p\xfablicos que causar\xe3o essa revolu\xe7\xe3o das ideias.")
A.eQH=new B.e(131,"Esta ser\xe1 a consequ\xeancia dos erros e dos interesses passageiros dos diferentes legisladores.")
A.eYc=new B.e(137.67,"Muitas vezes se ver\xe3o as paix\xf5es de um s\xe9culo, servir de base a moral dos s\xe9culos seguintes e formar toda a pol\xedtica dos que presiden as")
A.eXH=new B.e(146.59,"leis.")
A.eV0=new B.e(147.37,"Mas as paix\xf5es fortes, filhas do fanatismo e do entusiasmo obrigam a pouco e pouco a for\xe7a de excessos o legislador \xe0 prud\xeancia e podem tornar")
A.exU=new B.e(159.19,"-se um instrumento \xfatil nas m\xe3os da ast\xfacia ou do poder, quando o tempo estiver infraquecido.")
A.eDc=new B.e(166.23,"Foi do infraquecimento das paix\xf5es fortes que nasceram entre os homens as no\xe7\xf5es obscuras de honra e virtude.")
A.eAk=new B.e(174.03,"E essa obscuridade subsistir\xe1 sempre, porque as ideias mudam com o tempo, que deixa sobreviver os nomes as coisas, que variam segundo os lugares e os")
A.f1Q=new B.e(185.15,"climas.")
A.ete=new B.e(186.11,"\xc9 que a moral est\xe1 submetida como os imperios, a limite geogr\xe1ficos.")
A.cCo=w([A.ePM,A.f_s,A.f0w,A.ePZ,A.eHI,A.eXM,A.eKw,A.eIJ,A.eIy,A.eQz,A.eCu,A.eBj,A.eKq,A.eNX,A.eL3,A.eIT,A.eTN,A.eXv,A.eue,A.eFJ,A.ew1,A.eQH,A.eYc,A.eXH,A.eV0,A.exU,A.eDc,A.eAk,A.f1Q,A.ete],x.v)
A.f1f=new B.e(0,"Os crimes de Lesama Gestade foram postos na classe dos grandes crimes, porque s\xe3o funestos \xe0 sociedade.")
A.exu=new B.e(7.42,"Mas a tirania e a ignor\xe2ncia que confundem as palavras e as ideias mais claras deram esse nome a uma multid\xe3o de delitos de natureza interamente")
A.evd=new B.e(16.74,"diversa.")
A.eDa=new B.e(18.12,"Aplicaram-se as penas mais graves, a faltas leves, e, nessa ocasi\xe3o, como em mil outras, o homem \xe9 muitas vezes v\xedtima de uma palavra.")
A.eXX=new B.e(27.84,"Toda esp\xe9cie de delito \xe9 nociva a sociedade, mas nem todos os delitos tendem imediatamente a destruir.")
A.eWM=new B.e(35.18,"\xc9 preciso julgar as a\xe7\xf5es morais por seus efeitos positivos e ter em conta o tempo e o lugar.")
A.ev1=new B.e(41.72,"S\xf3 a arte das interpreta\xe7\xf5es odiosas, que \xe9 ordinariamente a ci\xeancia dos escravos, pode confundir coisas que a verdade eterna separou por limites imut\xe1veis.")
A.cGS=w([A.f1f,A.exu,A.evd,A.eDa,A.eXX,A.eWM,A.ev1],x.v)
A.f_3=new B.e(0,"particulares e principalmente das viol\xeancias.")
A.eul=new B.e(3.54,"Depois do crime que atinge a sociedade, venhas a crises de quais amigos da crise que impedem voc\xea de concri viver nesse mundo.")
A.eAq=new B.e(11.8,"Um dos piores problemas da crise \xe9 a crise financeira para a nossa.")
A.erT=new B.e(16.06,"As v\xedtimas da crise n\xe3o t\xeam a mesma, mas vivem todos os dias.")
A.eVV=new B.e(20.7,"O interessante \xe9 que uma partida pode mudar o pensar do pared\xe3o com primeiras empresas no jogo e um segundo lugar pode mudar uma s arma,")
A.eC8=new B.e(29.34,"mas o mundo dos homens precisamente decidiu isso, um \xe9 s\xf3 pol\xedtico decidido por vender, outro contra para o lega-se, permanecer no campo.")
A.exo=new B.e(39.64,"com um vis\xe3o de mulher e o lugar do mulher n\xe3o \xe9 pol\xedtico \xe9 definido por vigor.")
A.eCi=new B.e(45.92,"A\xed sim, existiria uma proposta para um vis\xe3o adaptada por pol\xedticos que n\xe3o concordam com voc\xea.")
A.eTn=new B.e(53.24,"A decis\xe3o do zero guardias pariam resolver tudo.")
A.eyG=new B.e(57.06,"A decis\xe3o do mulher.")
A.ex0=new B.e(58.94,"A decis\xe3o de todo mundo sabe.")
A.eWe=new B.e(61.34,"A decis\xe3o de diminuir mar cadeira.")
A.eWR=new B.e(63.98,"A decis\xe3o de compromisso escolhiosos.")
A.f_j=new B.e(67,"A decis\xe3o que n\xe3o existe futuro, a decis\xe3o de miligandes, preso e n\xe3o-vidadas.")
A.eRr=new B.e(74.36,"Mas a\xed n\xe3o \xe9 por hist\xf3ria passada.")
A.f_l=new B.e(77.28,"Como essa seguran\xe7a ou fim de todas as sociedades humanas, n\xe3o se pode deixar de punir com as penas mais graves aquele que atinge.")
A.eIL=new B.e(86,"Entre esses crimes, um s\xe3o atentados contra a vida, outros contra a honra e outros contra os bens.")
A.evy=new B.e(92.94,"Falaremos antes dos primeiros que devem ser punidos com penas corporais.")
A.eHR=new B.e(97.7,"Os atentados contra a vida e a liberdade dos cidad\xe3os est\xe3o no n\xfamero dos grandes crimes.")
A.erE=new B.e(103.92,"Compreendem-se, nessa classe, n\xe3o somente os assassinhos e os assaltos cometidos por homens do povo, mas igualmente as viol\xeancias da mesma natureza exercidas pelos grandes")
A.eFQ=new B.e(115.88,"e pelos magistrados.")
A.ezf=new B.e(117.68,"crime tanto mais graves quanto as a\xe7\xf5es dos homens elevados.")
A.eCZ=new B.e(122.18,"Agem sobre a multid\xe3o com muito mais influ\xeancia e os seus excessos, destr\xf3i no Esp\xedrito dos cidad\xe3os as ideias de justi\xe7a e de dever, para substituir")
A.f_t=new B.e(132.42,"as do direito do mais forte, direito igualmente perigoso para quem dele abusa e para quem sofre.")
A.eRu=new B.e(139.4,"Se os grandes e os ricos podem escapar a pre\xe7o de dinheiro, as penas que merecem os atentados contra a seguran\xe7a do fraco e do pobre,")
A.eBH=new B.e(147.89,"as riquezas que sob a prote\xe7\xe3o das leis s\xe3o a recompensa da ind\xfastria, tornar-se um alimento da tirania e das inequidades.")
A.eCL=new B.e(156.79,"N\xe3o mais existe liberdade.")
A.eP_=new B.e(158.91,"Todas as vezes que as leis permitem que, em certas circunst\xe2ncias, um cidad\xe3o deixe de ser um homem para tornar-se uma coisa que se possa")
A.f_2=new B.e(167.51,"por apreme-o, v\xea-se ent\xe3o a ast\xfacia dos homens poderosos, ocupada completamente com o aumento de sua for\xe7a e dos seus privil\xe9gios, aproveitando todas as")
A.eCO=new B.e(179.13,"combina\xe7\xf5es que a leile estoura favor\xe1veis.")
A.eRo=new B.e(182.24,"Eizu m\xe1gico segredo que transformou a massa dos cidad\xe3os em bestas de carga foi assim que os grandes acorrentaram escravos.")
A.eE_=new B.e(190.72,"\xc9 por isso que certos governos que t\xeam todas as apar\xeancias de liberdade, g\xeamem sobre uma tirania oculta.")
A.eHq=new B.e(197.96,"\xc9 pelos privil\xe9gios dos grandes que os usos tir\xe2nicos se fortificam insensivelmente.")
A.eyR=new B.e(203.64,"Depois de se terem introduzido na Constitui\xe7\xe3o, por vias que o legislador negligenciou fechar.")
A.eBc=new B.e(209.72,"Os homens sabem ao pord\xedques bastante fortes a tirania declarada, mas muitas vezes n\xe3o venham em certo impercept\xedvel que mine a sua obra e que abre")
A.eAl=new B.e(220.38,"por fim a torrente devastadora, uma estrada tanto mais segura quanto mais oculta.")
A.eM3=new B.e(226.7,"Quais ser\xe3o p\xf3s as penas reservadas aos crimes dos nobres, cujos privil\xe9gios ocupam t\xe3o grande lugar na legisla\xe7\xe3o da maior parte dos povos?")
A.eKN=new B.e(236.51,"N\xe3o examinarei se essa distin\xe7\xe3o hereditaria entre plebeus e nobres \xe9 \xfatil ao governo ou necess\xe1rias monarquias, nem se \xe9 verdade que a nobreza \xe9 um")
A.eyo=new B.e(246.61,"poder intermedi\xe1rio.")
A.eG_=new B.e(248.17,"pr\xf3prio para conter em justos limites o povo e o soberano.")
A.ePk=new B.e(252.45,"Nem se essa ordem isolada, da sociedade, n\xe3o tem o inconveniente de reunir num c\xedrculo estreito.")
A.eLp=new B.e(258.79,"Todas as vantagens da ind\xfastria, todas as esperan\xe7as e toda felicidade, como essas ilhotas encantadoras e f\xe9rteis que se encontram no meio dos desertos terr\xedveis da")
A.eEj=new B.e(269.33,"Arabia.")
A.f_y=new B.e(270.28,"Quando fosse verdade que a desigualdade \xe9 inevit\xe1vel e mesmo \xfatil na sociedade, \xe9 certo que s\xf3 deveria existir entre os indiv\xedduos e a invirtude das")
A.eV1=new B.e(280.08,"dignidades e do m\xe9rito, mas n\xe3o entre as ordens do Estado, que as distin\xe7\xf5es n\xe3o devem permanecer.")
A.eOC=new B.e(286.94,"N\xe3o s\xf3 lugar, mas circularem todas as partes do corpo pol\xedtico, que as desigualdade sociais devem nacer e desaparecer a cada instante, mas n\xe3o perpetuasse nas")
A.eDW=new B.e(297.72,"fam\xedlias.")
A.eG5=new B.e(298.73,"Seja qual for a conclus\xe3o de todas essas quest\xf5es, limitar\xea a dizer que as penas das pessoas de mais alta limagem devem ser as mesmas que")
A.eV3=new B.e(308.23,"as do \xfaltimo do cidad\xe3o.")
A.eC6=new B.e(310.05,"A igualdade civil \xe9 anterior a todas as distin\xe7\xf5es de honras e de riquezas.")
A.exZ=new B.e(316.17,"Se todos os cidad\xe3os n\xe3o dependerem igualmente das mesmas leis, as distin\xe7\xf5es deixar\xe3o de ser leg\xedtimas.")
A.eua=new B.e(323.34,"Deve supor-se que os homens renunciando a liberdade desp\xf3tica que receberam da natureza para se reunir em sociedade disseram entre si.")
A.eXs=new B.e(333.18,"Aquele que for mais industrioso obter\xe1 as maiores honras, a gl\xf3ria do seu nome passar\xe1 aos seus descendentes.")
A.eye=new B.e(341.22,"Mas, n\xe3o obstante as honras e as riquezas n\xe3o receber\xe1 menos do que o \xfaltimo do cidad\xe3o, a viola\xe7\xe3o das leis que o elevaram acima dos")
A.eAe=new B.e(350.5,"outros.")
A.eJ5=new B.e(351.24,"\xc9 verdade que n\xe3o h\xe1 asembleias geral do G\xeanero Mano em que se tenha provado semelhante decreto.")
A.eEe=new B.e(357.8,"Este se funda, por\xe9m, na natureza imut\xe1vel dos sentimentos do homem.")
A.eTt=new B.e(362.76,"A igualdade perante as leis n\xe3o destr\xf3i as vantagens que os pr\xedncipes julgam retirar da nobreza.")
A.eMl=new B.e(369.42,"Apenas impede os inconvenientes das distin\xe7\xf5es e torna as leis respeit\xe1veis, tirando toda esperan\xe7a de impunidade.")
A.ez2=new B.e(378.36,"Dici\xe1, talvez, que a mesma pena aplicada contra o nobre, contra o plebeu, torna-se completamente diversa e mais grave para o primeiro, por causa da")
A.eF1=new B.e(388.74,"educa\xe7\xe3o que recebeu e da inf\xe2mmia que se espalha sobre uma fam\xedlia ilustre.")
A.f15=new B.e(393.88,"Responderei no entanto que o castigo se mede pelo dano causado \xe0 sociedade e n\xe3o pela sensibilidade do culpado.")
A.eFs=new B.e(401.62,"Ora, o exemplo do crime \xe9 tanto mais funesto, quanto \xe9 dado por um cidad\xe3o de condi\xe7\xe3o mais elevada.")
A.f_F=new B.e(408.97,"Acrescentarei que a igualdade da pena s\xf3 pode ser exterior e n\xe3o pode ser proporcionada ao grau de sensibilidade, que \xe9 diferente em cada indiv\xedduo.")
A.eyj=new B.e(418.78,"Quanto a inf\xe2mea que cobre uma fam\xedlia inocente, o soberano pode facilmente apag\xe1-la com demonstra\xe7\xf5es p\xfablicas de benevol\xeancia.")
A.etS=new B.e(427.64,"Sabe-se que tais demonstra\xe7\xf5es de favor t\xeam foros de raz\xe3o no povo credulo e admirador?")
A.cuK=w([A.f_3,A.eul,A.eAq,A.erT,A.eVV,A.eC8,A.exo,A.eCi,A.eTn,A.eyG,A.ex0,A.eWe,A.eWR,A.f_j,A.eRr,A.f_l,A.eIL,A.evy,A.eHR,A.erE,A.eFQ,A.ezf,A.eCZ,A.f_t,A.eRu,A.eBH,A.eCL,A.eP_,A.f_2,A.eCO,A.eRo,A.eE_,A.eHq,A.eyR,A.eBc,A.eAl,A.eM3,A.eKN,A.eyo,A.eG_,A.ePk,A.eLp,A.eEj,A.f_y,A.eV1,A.eOC,A.eDW,A.eG5,A.eV3,A.eC6,A.exZ,A.eua,A.eXs,A.eye,A.eAe,A.eJ5,A.eEe,A.eTt,A.eMl,A.ez2,A.eF1,A.f15,A.eFs,A.f_F,A.eyj,A.etS],x.v)
A.ery=new B.e(0.08,"As inj\xfarias pessoais contrarem a honra, isto \xe9, a essa justa por\xe7\xe3o de estima que todo homem tem o direito de esperar dos seus considerados devem")
A.eMc=new B.e(9.34,"ser punidas pela inf\xe2mia.")
A.eTY=new B.e(11.34,"H\xe1 uma contradi\xe7\xe3o notora entre as leis, ocupada sobretudo com a prote\xe7\xe3o da fortuna e da vida de cada cidad\xe3o, e as leis do que se")
A.eTD=new B.e(19.14,"chama a honra, que preferem a opini\xe3o a tudo.")
A.f1D=new B.e(22.46,"A palavra honra \xe9 uma daquela sobre as quais se fizeram os mais brilhantes racioc\xednios, sem ligar-se a nenhuma ideia fixa e precisa.")
A.etJ=new B.e(31.72,"A tal \xe9 a triste condi\xe7\xe3o do Esp\xedrito humano, que conhece melhor as revolu\xe7\xf5es dos corpos celestes, do que as verdades que o tocam de perto,")
A.eOv=new B.e(40,"e que importam em sua felicidade.")
A.eOg=new B.e(42.26,"As no\xe7\xf5es morais que mais o inter\xe9s s\xe3o li\xe7\xe3o incertas, s\xf3 as entrev\xea cercadas de trevas e flutuando ao sabor do turbilh\xe3o das paix\xf5es.")
A.eT5=new B.e(51.66,"Esse fen\xf4meno deixar\xe1 de causar espanto quando se considerar que semelhantes aos objetos que se confundem aos nossos olhos, porque est\xe3o pr\xf3ximos demais, as ideias morais")
A.eUx=new B.e(63.24,"perdem a clareza por estar endemasiada ao nosso alcance.")
A.eJQ=new B.e(67.68,"Apesar de sua simplicidade, discernimos com dificuldade os diversos princ\xedpios de moral e julgamos muitas vezes sem conhec\xea-los os sentimentos do cora\xe7\xe3o humano.")
A.f0l=new B.e(79.4,"Quem observar com alguma tens\xe3o \xe0 natureza e os homens n\xe3o se admirar\xe1 de todas essas coisas, pensar\xe1 aqui para ser feliz e tranquilo, o homem")
A.eXF=new B.e(89.5,"talvez n\xe3o tenha necessidade de tantas leis, nem de t\xe3o grande aparato moral.")
A.eQK=new B.e(94.56,"A ideia da honra \xe9 uma ideia complexa, formada n\xe3o somente de v\xe1rias ideias simples, mas tamb\xe9m de v\xe1rias ideias complexas por si mesma.")
A.eEa=new B.e(104.78,"Segundo os diferentes aspectos sobre os quais a ideia da honra se apresenta o esp\xedrito, algumas vezes ela encerra e outras exclu\xedcitos elementos que acompanhem.")
A.ezS=new B.e(115.14,"S\xf3 conservando nessas diferentes situa\xe7\xf5es, um pequeno n\xfamero de elementos comuns, como o varie?")
A.eKo=new B.e(121.84,"Al jabricas admitindo um divisor comum.")
A.eAp=new B.e(124.62,"Para achar esse divisor comum das diferentes ideias que os homens fazem da honra, lancemos um r\xe1pido olhar sobre a forma\xe7\xe3o das sociedades.")
A.ezZ=new B.e(133.92,"As primeiras leis e os primeiros magistrados originaram-se da necessidade de impedir os abusos, que teria ocasionado o despotismo natural de todo o homem mais")
A.etT=new B.e(143.88,"robusto do que o vizinho.")
A.esl=new B.e(145.66,"Foi esse objeto do estabelecimento das sociedades, e essa base real ou aparente de todas as leis, mesmas que encerram em sipe de destrui\xe7\xe3o.")
A.eMC=new B.e(155.81,"Mas a aproxima\xe7\xe3o dos homens e os progresso dos seus conhecimentos fizeram na serem seguida uma infinidade de necessidades e liga\xe7\xf5es rec\xedprocas entre os membros da")
A.euV=new B.e(166.49,"sociedade.")
A.eYK=new B.e(167.69,"Nem todas essas necessidades tinham sido previstas pela lei, e os meios atuais de cada cidad\xe3o n\xe3o lhe bastavam para satisfaz\xea-las.")
A.eDD=new B.e(176.63,"Come\xe7ou ent\xe3o a estabelecer se o poder da opini\xe3o, por meio da qual podem obter-se certas vantagens que as leis n\xe3o podiam proporcionar, e evitar")
A.eXu=new B.e(186.49,"malis de que elas n\xe3o podiam preservar.")
A.eVw=new B.e(189.4,"\xc9 o pinh\xe3o que constituem, muitas vezes, o suplicio do s\xe1bio e do med\xedocre.")
A.eDX=new B.e(194.94,"\xc9 ela que concede as apar\xeancias da virtude, o respeito que recusa a pr\xf3pria virtude.")
A.eJm=new B.e(201.18,"\xc9 o pinh\xe3o que, de um viu selerado, faz um mision\xe1rio ardente, quando esconde seu interesse nessa hipocrisia.")
A.eA0=new B.e(207.45,"Sobe o reinado da opini\xe3o, a estima dos outros homens n\xe3o \xe9 somente \xfatil, mas indispens\xe1vel a quem permanecer ao n\xedvel dos seus considerad\xe3os.")
A.eAx=new B.e(216.59,"O ambicioso procura os sufrajos da opini\xe3o que lhe serve os projetos.")
A.eL_=new B.e(221.01,"O homem v\xe3o mendiga os como um questioninho do pr\xf3prio m\xe9rito.")
A.eCd=new B.e(224.7,"O homem de honra ex\xedgios porque n\xe3o pode dispens\xe1-los.")
A.eYJ=new B.e(228.82,"Essa honra que muita gente prefere a pr\xf3pria exist\xeancia s\xf3 foi conhecida depois que os homens se reuniram em sociedade, n\xe3o pode ser posta no dep\xf3sito")
A.eHd=new B.e(238.12,"comum.")
A.evc=new B.e(239.06,"O sentimento que nos liga a honra n\xe3o \xe9 outra coisa se n\xe3o uma volta moment\xe2nea ao estado de natureza.")
A.esx=new B.e(245.84,"Um movimento que nos subtrai por um instante a l\xe9sculja prote\xe7\xe3o \xe9 insuficiente em certas ocasi\xf5es.")
A.eI8=new B.e(252.43,"Segue-se da\xed que, na extrema liberdade pol\xedtica, como na extrema depend\xeancia, as ideias de honra desaparecem ou se confundem com outras ideias.")
A.eSc=new B.e(262.75,"No estado de liberdade ilimitada, as leis protegem t\xe3o fortemente que n\xe3o se tem necessidade de buscar os sufragos da opini\xe3o p\xfablica.")
A.eFM=new B.e(271.79,"No estado de escravid\xe3o absoluta, o despotismo que anula a exist\xeancia civil s\xf3 deixa a cada indiv\xedduo uma personalidade prec\xe1ria e moment\xe2nea.")
A.eWP=new B.e(282.24,"A honra s\xf3 \xe9, pois, um princ\xedpio fundamental nas monarquias temperadas, onde o despotismo do Senhor \xe9 limitado pelas leis.")
A.eHG=new B.e(291.38,"A honra produz quase numa monarquia o efeito que produz a revolta nos estados desp\xf3ticos.")
A.ezb=new B.e(297.98,"O s\xfadito entra por um momento no estado de natureza e o soberano tem a recorda\xe7\xe3o da antiga igualdade.")
A.cld=w([A.ery,A.eMc,A.eTY,A.eTD,A.f1D,A.etJ,A.eOv,A.eOg,A.eT5,A.eUx,A.eJQ,A.f0l,A.eXF,A.eQK,A.eEa,A.ezS,A.eKo,A.eAp,A.ezZ,A.etT,A.esl,A.eMC,A.euV,A.eYK,A.eDD,A.eXu,A.eVw,A.eDX,A.eJm,A.eA0,A.eAx,A.eL_,A.eCd,A.eYJ,A.eHd,A.evc,A.esx,A.eI8,A.eSc,A.eFM,A.eWP,A.eHG,A.ezb],x.v)
A.eFP=new B.e(0,"A honra, que n\xe3o \xe9 se n\xe3o a necessidade do sufragem os p\xfablicos, deu nascimento aos combates singulares que s\xf3 puderam estabelecer-se na desordem das")
A.eA5=new B.e(9.6,"m\xe1s leis.")
A.f_q=new B.e(10.84,"Se os duelos n\xe3o estiveram em uso na antig\xfcidade, como algumas pessoas o creem, \xe9 que os antigos n\xe3o se reuniam armados com um ar de")
A.eCm=new B.e(18.68,"desconfian\xe7a, nos templos, no teatro e entre os amigos.")
A.eVF=new B.e(22.68,"Talvez tamb\xe9m, sendo duelo um espet\xe1culo muito comum que vise escravos davam ao povo, os homens livros eles tivessem receio de que os combates singulares n\xe3o")
A.eRj=new B.e(32.48,"bastassem para que eles fossem considerados homens honrados.")
A.eJi=new B.e(36.18,"Seja como for, em v\xe3o que se experimentou entre os modernos impedir os duelos com pena de morte.")
A.eXR=new B.e(42.36,"Essas leis severas n\xe3o puderam destruir um costume fundado numa esp\xe9cie de honra, mas cara aos homens do que a pr\xf3pria vida.")
A.f1q=new B.e(50.12,"O cidad\xe3o que recusa um duelo, v\xea-se presa do desprezo dos seus considera-d\xe3os, \xe9 for\xe7ando a levar uma vida solit\xe1ria, a renunciar aos encantos")
A.eTz=new B.e(60.42,"da sociedade, o a expor-se constantemente aos insultos e a vergonha, cujos repetidos golpes o afetam de maneira mais cruel do que a ideia do")
A.eD5=new B.e(70.5,"supl\xedcio.")
A.eRO=new B.e(71.68,"Por que motivos ser\xe3o os duelos menos frequentes entre os homens do povo, do que entre os grandes?")
A.eMs=new B.e(78.14,"\xc9 somente porque o povo n\xe3o traz espada, \xe9 porque tem menos necessidade de sufrage os p\xfablicos do que os homens de condi\xe7\xe3o mais elevada, que")
A.eTE=new B.e(87.66,"se observam entre si com mais desconfian\xe7a em veja.")
A.eAc=new B.e(91.62,"N\xe3o \xe9 in\xfatil repetir aqui o que j\xe1 se disse certa vez, que o melhor meio de impedir o doelo \xe9 punir o agressor.")
A.eO9=new B.e(99.93,"Isto \xe9, aquele que deu lugar a querela, a declarar inocente aquele que, sem procurar tirar a espada, se viu constrangido a defender a pronta.")
A.f0s=new B.e(110.85,"Isto \xe9, a opini\xe3o que as leis n\xe3o protegem suficientemente e mostraram seus considerados que pode respeitar as leis, mas que n\xe3o termos homens.")
A.c30=w([A.eFP,A.eA5,A.f_q,A.eCm,A.eVF,A.eRj,A.eJi,A.eXR,A.f1q,A.eTz,A.eD5,A.eRO,A.eMs,A.eTE,A.eAc,A.eO9,A.f0s],x.v)
A.eKY=new B.e(0,"Um roubo cometido sem viol\xeancia s\xf3 deveria ser punido com uma pena pecuni\xe1ria.")
A.f1M=new B.e(5.34,"\xc9 justo que quem roubo bem de outra em seja dispojado do seu.")
A.eIr=new B.e(9.9,"Mas se o roubo \xe9 ordinariamente o crime da miseria e do desespero, se esse delito s\xf3 \xe9 cometido por essa classe de homens infortunados, a")
A.eIZ=new B.e(18.76,"quem o direito de propriedade, direito terr\xedvel e talvez desnecess\xe1rio, s\xf3 deixou a exist\xeancia como \xfanico bem, as espenas pecuny\xe1rias contribuir\xe3o simplesmente para multiplicar os roubos,")
A.eHv=new B.e(31.08,"aumentando o n\xfamero dos indigentes, arrancando o p\xe3o a uma fa\xe7ada.")
A.ewM=new B.e(34.7,"milinocentes para dar-lo a um rico talvez criminoso.")
A.eQE=new B.e(38.72,"A pena mais natural do roubo ser\xe1, pois, essa esp\xe9cie de escravid\xe3o, que \xe9 a \xfanica que se pode chamar justa.")
A.eN6=new B.e(46.12,"Isto \xe9, a escravid\xe3o tempor\xe1ria, que torna a sociedade senhora absoluta da pessoa e do trabalho do culpado, para fazer o espiar por essa depend\xeancia o")
A.erG=new B.e(56,"dano que causou e a viola\xe7\xe3o do pacto social.")
A.f0n=new B.e(59.38,"Se por\xe9m o roubo \xe9 acompanhado de viol\xeancia, \xe9 justo a juntar a servida.")
A.f_z=new B.e(63.92,"as penas corporais.")
A.eXT=new B.e(65.76,"Outros escritores mostraram, antes de mim, os inconvenientes graves que resultam do uso de aplicar as mesmas penas contra os roubos cometidos com viol\xeancia e contra")
A.exL=new B.e(76.08,"aqueles em que o ladr\xe3o s\xf3 empregou a ast\xfacia.")
A.eK_=new B.e(79.18,"Fez-se ver quanto \xe9 absurdo por na mesma balan\xe7a uma certa soma de dinheiro e a vida de um homem.")
A.ePH=new B.e(85.47,"O roubo com viol\xeancia e o roubo de ast\xfacia s\xe3o delitos absolutamente diferentes e a sampa pol\xedtica deve admitir, ainda mais do que as matem\xe1ticas, o")
A.eC_=new B.e(96.53,"axioma certo de que entre dois objetos heterog\xeanios h\xe1 uma dist\xe2ncia infinita.")
A.eEY=new B.e(102.81,"Essas coisas foram ditas, mas \xe9 sempre \xfatil repetir verdades que jamais se puseram em pr\xe1tica.")
A.eF3=new B.e(109.66,"Os corpos pol\xedticos conservam por muito tempo o movimento recebido.")
A.eSz=new B.e(114.34,"\xc9 por\xe9m moroso e dif\xedcil imprimir-lhes um novo movimento.")
A.czd=w([A.eKY,A.f1M,A.eIr,A.eIZ,A.eHv,A.ewM,A.eQE,A.eN6,A.erG,A.f0n,A.f_z,A.eXT,A.exL,A.eK_,A.ePH,A.eC_,A.eEY,A.eF3,A.eSz],x.v)
A.eSf=new B.e(0,"O contrabando \xe9 um verdadeiro delito, que ofende o soberano e a na\xe7\xe3o, mas cuja pena n\xe3o deveria ser infamante, porque a opini\xe3o p\xfablica n\xe3o impresta")
A.eC2=new B.e(9.34,"nenhuma inf\xe2mea a essa esp\xe9cie de delito.")
A.eTU=new B.e(11.98,"Por que, pois, o contrabando, que \xe9 um roubo feito ao pr\xedncipe e, por conseguinte a na\xe7\xe3o, n\xe3o a carreta em f\xe2meas sobre aquele que o")
A.ePr=new B.e(20.14,"exerce?")
A.eFX=new B.e(21.08,"\xc9 que os delitos que os homens n\xe3o consideram nos civos aos seus interesses n\xe3o afetam bastante para excitar a indigna\xe7\xe3o p\xfablica.")
A.eHA=new B.e(29.21,"tal \xe9 o contrabando.")
A.erN=new B.e(30.79,"Os homens sobre os quais as consequ\xeancias remotas de um lato s\xf3 produzem press\xf5es fracas, n\xe3o venho dano que o contrabando pode causar-los.")
A.ewf=new B.e(39.81,"Chegam mesmo, \xe0s vezes, a retirar dele vantagens moment\xe2neas.")
A.eW7=new B.e(44.73,"N\xe3o venham se n\xe3o mal causando ao pr\xedncipe, e para recusarem estima o culpado, s\xf3 tenho uma raz\xe3o premente controlar\xe3o, o fals\xe1rio e alguns outros criminosos")
A.ePy=new B.e(55.93,"que podem prejudic\xe1-los pessoalmente.")
A.ewF=new B.e(58.4,"Essa maneira de sentir \xe9 consequ\xeancia do princ\xedpio incontest\xe1vel de que todo ser sens\xedvel s\xf3 se interessa pelos males que conhece.")
A.eQg=new B.e(68.06,"O contrabando \xe9 um delito gerado pelas pr\xf3prias leis, porque quanto mais se aumentam os direitos, tanto maior \xe9 a vantagem do contrabando.")
A.eMN=new B.e(77.21,"A tenta\xe7\xe3o de exercelo \xe9 tamb\xe9m t\xe3o forte quanto mais f\xe1cil \xe9 cometer essa esp\xe9cie de delito.")
A.eC7=new B.e(83.69,"Sobre tudo se os objetos proibidos s\xe3o de pequeno volume, e se s\xe3o interditos numa t\xe3o grande circunfer\xeancia de territ\xf3rio que a extens\xe3o deste torne dif\xedcil")
A.ewL=new B.e(94.11,"guard\xe1-lo.")
A.eAj=new B.e(95.34,"O confisco das mercadias proibidas e mesmo de tudo o que se acha aprendido com objetos de contrabando \xe9 uma pena just\xedssima.")
A.eID=new B.e(104.22,"Para torn\xe1-lo mais eficaz, seria preciso que os direitos fossem pouco consider\xe1veis, pois os homens s\xf3 se arriscam na propor\xe7\xe3o do lucro que o \xeaxito")
A.eJr=new B.e(113.66,"possa proporcionar-los.")
A.eSO=new B.e(115.36,"Ser\xe1, por\xe9m, o caso de deixar imp\xfanico o pado que n\xe3o tem nada que perder.")
A.eyy=new B.e(120.58,"N\xe3o.")
A.eZY=new B.e(121.24,"Os impostos s\xe3o parte t\xe3o essencial e t\xe3o dif\xedcil numa boa legisla\xe7\xe3o e est\xe3o de cal modo comprometidos em certas esp\xe9cies de contrabando que tal delito")
A.euE=new B.e(131.92,"merece uma pena consider\xe1vel, com uma pris\xe3o e mesma servid\xe3o, mais uma pris\xe3o e uma servid\xe3o an\xe1logas, a natureza do delito.")
A.ezs=new B.e(141.66,"Por exemplo, a pris\xe3o de um contrabandista de fumo n\xe3o deve ser a do assassino ou a do ladr\xe3o.")
A.evh=new B.e(148.32,"E sem d\xfavida, o castigo mais conveniente ao g\xeanero do delito seria aplicar a utilidade do fisco, a servid\xe3o e o trabalho daquele que pretendeu fraudar")
A.ewC=new B.e(159.02,"-lhe os direitos.")
A.cMF=w([A.eSf,A.eC2,A.eTU,A.ePr,A.eFX,A.eHA,A.erN,A.ewf,A.eW7,A.ePy,A.ewF,A.eQg,A.eMN,A.eC7,A.ewL,A.eAj,A.eID,A.eJr,A.eSO,A.eyy,A.eZY,A.euE,A.ezs,A.evh,A.ewC],x.v)
A.er9=new B.e(0,"O legislador que percebe o pre\xe7o da boa f\xe9 nos contratos e que quer proteger a seguran\xe7a do com\xe9rcio deve dar recursos aos credores sobre a")
A.euL=new B.e(9.66,"pessoa mesma dos seus devedores quando estes abrem fal\xeancia.")
A.eFN=new B.e(13.88,"Em porta por\xe9m n\xe3o confundir o falido fraude o lento com o que \xe9 de boa f\xe9.")
A.eGl=new B.e(19.28,"O primeiro deveria ser punido como s\xe3o os moedeiros falsos, porque n\xe3o \xe9 maior o crime de falsificar o metal a moedado, que constituia garantia dos")
A.eFU=new B.e(29.4,"homens entre si, do que falsificar essas obriga\xe7\xf5es mesmas.")
A.est=new B.e(33.68,"Mas o falido de Boa F\xe9, o infeliz que pode provar evidentemente aos seus ju\xedzes, que a infidelidade de Outrem, as perdas dos seus correspondentes, ou")
A.eFh=new B.e(44.3,"enfim, contra tempos que a prud\xeancia humana n\xe3o poderia evitar, O dispogaram dos seus bens deve ser tratado com menos rigor.")
A.eNv=new B.e(52.83,"Por que motivos b\xe1rbaros, ou usar se h\xe1 mergulh\xe1-lo nas m\xe1smorras, priv\xe1-lo do \xfanico bem que lhe resta na miseria, a liberdade, e confundilo")
A.ewk=new B.e(63.23,"com os criminosos e for\xe7\xe1-lo a repender-se de ter sido honesto?")
A.eQZ=new B.e(68.07,"Vivia tranquilo, ao abrigo de sua propriedade, e contava com a prote\xe7\xe3o das leis.")
A.eRQ=new B.e(73.77,"Se as viol\xf4s \xe9 que n\xe3o estavem seu poder conformar-se exatamente a essas leis severas, que o poder e a avidez insens\xedvel impuseram e que")
A.eD2=new B.e(84.77,"o pobre aceitou, seduzido pela esperan\xe7a que subsiste sempre no cora\xe7\xe3o do homem e que o faz acreditar que todos os acontecimentos felizes ser\xe3o para ele")
A.eSP=new B.e(95.73,"e todas as desgra\xe7as para os outros.")
A.eJn=new B.e(98.59,"o medo de ser ofendido, predomina geralmente na alma sobre a vontade de prejudicar.")
A.eAy=new B.e(104.45,"E os homens, entregando-se a suas primeiras impress\xf5es, amam as leis cru\xe9is, se bem que seja do seu interesse viver sob leis brandas, pois eles")
A.eYk=new B.e(114.83,"pr\xf3prios est\xe3o submetidos a elas.")
A.eVp=new B.e(118.07,"Mas voltemos ao falido de Boa F\xe9.")
A.etO=new B.e(120.65,"N\xe3o desobrigam de sua d\xedvida, se n\xe3o depois que ele ativer pago inteiramente.")
A.erM=new B.e(126.31,"Recusa-lhe o direito de subtrair seus credores, sem o consentimento destes, e a liberdade de levar adiante sua ind\xfastria.")
A.etv=new B.e(134.91,"For\xe7a-lhe-lo, a empregar seu trabalho e seus talentos no pagamento do que deve, proporcionalmente aos seus lucros.")
A.eLO=new B.e(142.37,"Mas sob nenhum pretexto leg\xedtimo, n\xe3o se poder\xe1 faz\xea-lo sofrer uma pris\xe3o injusta e nut aos credores.")
A.eD4=new B.e(148.99,"Dir-se-\xe1, talvez, que os horrores da pris\xe3o obrigar\xe3o o falido a revelar as trapa\xe7as que ocasionaram uma fal\xeancia suspeita de fraude.")
A.eOs=new B.e(158.14,"\xc9 bem raro, por\xe9m, que essa esp\xe9cie de tortura seja necess\xe1ria se se fizer um examenhigoroso da conduta e dos neg\xf3cios do acusado.")
A.ewS=new B.e(167.02,"Se a fraude do falido for muito duvidosa, ser\xe1 melhor optar por sua inoc\xeancia.")
A.eQY=new B.e(172.72,"H\xe1 uma m\xe1xima geralmente certa em legisla\xe7\xe3o, segundo a qual a impunidade de um culpado tem graves inconvenientes, mas a impunidade \xe9 pouco perigosa quando delita")
A.eLF=new B.e(184.22,"dif\xedcil de constatar-se.")
A.eEC=new B.e(186.26,"A legar-se tamb\xe9m a necessidade de proteger os interesses do com\xe9rcio, assim como o direito de propriedade, que deve ser sagrado.")
A.eUX=new B.e(195.08,"Mas o com\xe9rcio, direito de propriedade, n\xe3o s\xe3o o fim do pacto social.")
A.eXV=new B.e(199.8,"S\xe3o apenas meios que podem conduzir a esse fim.")
A.eB4=new B.e(202.82,"Se se submeter em todos os membros da sociedade a lei screw\xe9is, para preserv\xe1-los dos inconvenientes que s\xe3o as consequ\xeancias naturais do Estado Social, isso")
A.eWu=new B.e(213.08,"ser\xe1 faltar ao fim procurando a tingilo.")
A.eEr=new B.e(216.04,"E esse \xe9 o erro funesto que perde o esp\xedrito humano em todas as ci\xeancias, mas sobretudo na pol\xedtica.")
A.eDq=new B.e(223.88,"17.")
A.eE2=new B.e(225.4,"O bude distinguir a fraude do delito grave, mais menos odioso e fazer uma diferen\xe7a entre o delito grave e a pequena falta, que seria preciso")
A.exA=new B.e(235.6,"separar tamb\xe9m da perfeita inoc\xeancia.")
A.eWS=new B.e(238.5,"No primeiro caso, aplicar-se um ocupado, as penas aplic\xe1veis ao crime de fals\xe1rio.")
A.eRw=new B.e(244.6,"O segundo delito seria punido com penas menores, com a perda da liberdade.")
A.f02=new B.e(249.6,"Deixar-se e ao falido, enteramente nocente a escolha dos meios que desejar se empregar para estabelecer os seus neg\xf3cios.")
A.eOW=new B.e(257.52,"E no caso de um delito leve, dar-se aos credores o direito de prescrever esses meios.")
A.eyI=new B.e(263.32,"Mas a distin\xe7\xe3o entre faltas graves e leves deve ser obra da lei, que \xe9 a \xfanica imparcial.")
A.eHm=new B.e(269.9,"Seria perigoso abandon\xe1-la pro dense arbitraria de um juiz.")
A.f_p=new B.e(273.79,"\xc9 t\xe3o necess\xe1rio fixar limites na pol\xedtica quanto nas ci\xeancias matem\xe1ticas, porque o bem p\xfablico se mede como os espa\xe7os e a extens\xe3o.")
A.eG0=new B.e(282.85,"Seria f\xe1cil ao legislador previdente impedir a maior parte das val\xeancias fraudulentas e remediar a desgra\xe7a do homem laborioso, que falta aos seus compromissos sem ser")
A.eF8=new B.e(294.03,"culpado.")
A.eF9=new B.e(294.95,"possam todos os cidad\xe3os consultar a cada instante os registros p\xfablicos, nos quais se ter\xe1 uma notesata de todos os contratos e que contribui\xe7\xf5es sabiamente repartidas")
A.etb=new B.e(306.53,"entre os comerciantes felizes, forem um banco do qual se tirem somas convenientes para socorrer a ind\xfastria em feliz.")
A.eEU=new B.e(314.91,"Tais estabelecimentos s\xf3 poder\xe3o ter vantagens numerosas sem convenientes real.")
A.eOw=new B.e(320.63,"Mas essas leis f\xe1ceis, h\xe1 um tempo t\xe3o simples e t\xe3o sublims, essas leis que esperam apenas o sinal do legislador para espalhar sobre as na\xe7\xf5es")
A.esR=new B.e(330.25,"\xe0 abund\xe2ncia e \xe0 for\xe7a, essas leis que seriam motivo de reconhecimento eterno de todas as gera\xe7\xf5es s\xe3o desconhecidas ou rejeitadas.")
A.eNP=new B.e(342.34,"Ideias estreitas, a time da prud\xeancia do momento, uma rotina obstinada, que tem as inova\xe7\xf5es mais \xfateis, tais s\xe3o os m\xf3veis ordin\xe1rios dos legisladores que regulam")
A.eSS=new B.e(353.98,"o destino da fraco humanidade.")
A.clK=w([A.er9,A.euL,A.eFN,A.eGl,A.eFU,A.est,A.eFh,A.eNv,A.ewk,A.eQZ,A.eRQ,A.eD2,A.eSP,A.eJn,A.eAy,A.eYk,A.eVp,A.etO,A.erM,A.etv,A.eLO,A.eD4,A.eOs,A.ewS,A.eQY,A.eLF,A.eEC,A.eUX,A.eXV,A.eB4,A.eWu,A.eEr,A.eDq,A.eE2,A.exA,A.eWS,A.eRw,A.f02,A.eOW,A.eyI,A.eHm,A.f_p,A.eG0,A.eF8,A.eF9,A.etb,A.eEU,A.eOw,A.esR,A.eNP,A.eSS],x.v)
A.eya=new B.e(0,"Tranquilidade p\xfablica.")
A.euS=new B.e(2.54,"A terceira esp\xe9cie de delitos que distinguimos compreendos que perturban particularmente o reposo e a tranquilidade p\xfablica.")
A.eVq=new B.e(10.54,"As carelas e o tumulto de pessoas que se batem na via p\xfablica destinada ao com\xe9rcio e a passagem dos cidad\xe3os e os discursos fan\xe1ticos que")
A.eDz=new B.e(19.12,"excitam facilmente as paix\xf5es de uma popula\xe7a curiosa e que imprestam grande for\xe7a da multid\xe3o dos auditores e sobretudo um certo entusiasmo obscuro e misterioso.")
A.eRq=new B.e(29.52,"com poder bem maior sobre o Esp\xedrito do povo, do que a tranquilidade raz\xe3o, cuja linguagem a multid\xe3o n\xe3o entende.")
A.eNh=new B.e(38.04,"Illuminar a cidades durante a noite e a custa do p\xfablico, colocar guardas de seguran\xe7a nos diversos bairros das cidades, reservar auxil\xeancio e a tranquilidade sagrada")
A.eC5=new B.e(48.1,"dos templos, protegidos pelo governo, os discursos de moral religiosa e as arengas destinadas Assustentar os interesses particulares e p\xfablicos \xe0s asembleias da na\xe7\xe3o aos parlamentos")
A.eGV=new B.e(60.31,"aos lugares, enfim, onde reside a Magestade Soberana.")
A.eOu=new B.e(64.95,"Tais s\xe3o as medidas pr\xf3prias para prevenir a perigosa fermenta\xe7\xe3o das paix\xf5es populares, e s\xe3o esses os principais objetos que devem ocupar a vigil\xe2ncia do magistrado")
A.esu=new B.e(75.13,"de pol\xedcia.")
A.et8=new B.e(76.33,"Mas, se esse, o magistrado n\xe3o age segundo leis conhecidas e familiares a todos os cidad\xe3os.")
A.eLb=new B.e(83.02,"se pode, ao contr\xe1rio, fazer ao seu capricho, leis que julga serem necess\xe1rias, abre assim a porta tirania, que ronda sem cessar em torno das barreiras")
A.eK2=new B.e(94.44,"que a liberdade p\xfablica lhe fixou e que s\xf3 procura transpolas.")
A.eDg=new B.e(99.8,"Creio n\xe3o haver exce\xe7\xe3o a regra geral de que os cidad\xe3os devem saber o que precisam fazer para serem culpados, e o que precisam evitar para")
A.eWm=new B.e(108.82,"serem inocentes.")
A.exl=new B.e(110.43,"um governo que tem necessidade de sensores ou de qualquer outra esp\xe9cie de magistrados arbitr\xe1rios prova que \xe9 mal organizado e que sua constitui\xe7\xe3o n\xe3o tem")
A.eTT=new B.e(121.39,"for\xe7a.")
A.eQd=new B.e(122.37,"Num pa\xeds em que o destino do cidad\xe3o est\xe1 entrega em certeza, a tirania oculta e mola mais v\xedtimas do que o tirano mais cruel que")
A.eIs=new B.e(130.29,"haja abertamente.")
A.f_9=new B.e(131.64,"Este \xfaltimo revolta, mas n\xe3o a vilda.")
A.eRH=new B.e(134.96,"O verdadeiro tirando come\xe7a sempre reinando sobre a opini\xe3o.")
A.exn=new B.e(138.84,"Quando \xe9 senhor dela, a pressa se a comprimir as almas corajosas, das quais tem tudo que temer, porque s\xf3 se apresentam com um arcoote da")
A.eF5=new B.e(147.52,"verdade, quer no fogo das paix\xf5es, quer na ignor\xe2ncia, dos perigos.")
A.cPe=w([A.eya,A.euS,A.eVq,A.eDz,A.eRq,A.eNh,A.eC5,A.eGV,A.eOu,A.esu,A.et8,A.eLb,A.eK2,A.eDg,A.eWm,A.exl,A.eTT,A.eQd,A.eIs,A.f_9,A.eRH,A.exn,A.eF5],x.v)
A.eXO=new B.e(0,"Os governos s\xe1bios n\xe3o sofrem no seio do trabalho da ind\xfastria, uma esp\xe9cie de ansiosidade que \xe9 contr\xe1ria ao fim pol\xedtico do Estado social.")
A.eyL=new B.e(9.92,"Quero falar de certas pessoas ociosas e in\xfateis que n\xe3o d\xe3o a sociedade nem trabalho.")
A.exC=new B.e(16.41,"nem riquezas, que acumulam sempre sem jamais perder, que o v\xfago respeita com uma admira\xe7\xe3o est\xfapida e que s\xe3o aos olhos do s\xe1bio um objeto de")
A.eCg=new B.e(26.71,"desprezo, quero falar de certas pessoas que n\xe3o conhecem necessidade de administrar ou aumentar as comodidades da vida.")
A.eUz=new B.e(34.78,"\xfanico motivo capaz de acitar atividade humana e que, em diferentes a prosperidade do Estado, s\xf3 se inflamam com paix\xe3o por opini\xf5es que eles agradam, mas")
A.eQS=new B.e(45.12,"que podem ser perigosas.")
A.ePS=new B.e(47.22,"Ao esteros declaradores confundiram essa esp\xe9cie de osciosidade com a que \xe9 fruto das requezas adquiridas pela ind\xfastria.")
A.eGb=new B.e(55.36,"cabe exclusivamente as leis e n\xe3o a virtude r\xedgida, mas fechada em ideias estreitas de alguns sensores definir a esp\xe9cie de ouciosidade pun\xedvel.")
A.ewP=new B.e(66.46,"N\xe3o se pode encarar como ouciosidade funesta em pol\xedtica, aquela que, gozando do fruto dos v\xedcios ou das virtudes de alguns antepassados, d\xe1 com tudo p\xe3o")
A.et1=new B.e(77.28,"e exist\xeancia pobreza industriosa, da troca dos prazeres atuais que recebe desta e que p\xf5e o pobre.")
A.eL2=new B.e(84.7,"Na conting\xeancia de travar a guerra pac\xedfica, que \xe9 ind\xfastria sustenta contra a opul\xeancia e que sucedeu aos combates sangrentos incertos da for\xe7a contra a for\xe7a.")
A.etz=new B.e(95.1,"Essa esp\xe9cie de osciosidade pode mesmo tornar se vantajosa, a medida que a sociedade aumenta e que o governo deixa ao cidad\xe3o mais liberdade.")
A.cN3=w([A.eXO,A.eyL,A.exC,A.eCg,A.eUz,A.eQS,A.ePS,A.eGb,A.ewP,A.et1,A.eL2,A.etz],x.v)
A.eVy=new B.e(0,"O suic\xeddio \xe9 um delito que parece n\xe3o poder ser submetido nem uma pena propriamente dita, pois essa pena s\xf3 poderia recair sobre um corpo insens\xedvel")
A.eN2=new B.e(10.12,"e sem vida, ou sobre inocentes.")
A.ezx=new B.e(12.91,"Ora, o castigo que se aplicasse contra os restos inanimados do culpado n\xe3o poderia produzir outra impress\xe3o sobre os espectadores se n\xe3o aqui estes experimentariam ao")
A.eNi=new B.e(24.21,"ver infustigar um est\xe1tua.")
A.ewm=new B.e(26.17,"Se a pena \xe9 aplicada a fam\xedlia inocente, eleodiosa e tir\xe2nica, porque j\xe1 n\xe3o h\xe1 liberdade quando as penas n\xe3o s\xe3o puramente pessoais.")
A.ert=new B.e(35.55,"os homens amam demasiado \xe0 vida, est\xe3o ligados a ela por todos os objetos que o cercam, a imagem sedutora do prazer e a doce esperan\xe7a,")
A.eMF=new B.e(45.73,"a M\xe1vel feite cera que mistura algumas gotas de felicidade ao licor em venenado dos males que ingeriremos a grandes tragos, encantam muito fortemente os cora\xe7\xf5es")
A.ewc=new B.e(56.27,"dos mortais, para que se possa temer que a impunidade contribua para tornar o suic\xeddio mais comum.")
A.eSE=new B.e(63.28,"Se se obedece as leis pelo temor de um supl\xedcio doloroso, aquele que se mata, nada tem que temer, pois a morte destr\xf3i toda a sensibilidade.")
A.esr=new B.e(73.9,"N\xe3o \xe9 pois esse motivo que poder\xe1 deter a m\xe3o desesperada do suicida, mas aquele que se mata faz menos mal a sociedade do que aquele")
A.eAU=new B.e(83.36,"que renoncia para sempre a sua patria.")
A.eNe=new B.e(86.17,"O primeiro deixa tudo ao seu pa\xeds, ao passo que o outro li rouba a sua pessoa e uma parte dos seus bens.")
A.ePx=new B.e(93.55,"Direi mais, com uma for\xe7a de uma na\xe7\xe3o consiste no n\xfamero do cidad\xe3os, aquele que abandono o seu pa\xeds para entregar-se a outro causa a")
A.eJD=new B.e(102.95,"sociedade o dobro do preju\xedzo que ele pode causar o suicida.")
A.eQe=new B.e(106.81,"A quest\xe3o reduce, pois, a saber se \xe9 \xfatil ou perigosa sociedade deixar a cada um dos membros que acompanha uma liberdade perp\xe9tua de afastar-se")
A.eMb=new B.e(116.83,"dela.")
A.er3=new B.e(117.85,"Toda lei que n\xe3o \xe9 forte por si mesma, toda lei cuja execu\xe7\xe3o pode ser impedida em certas circunst\xe2ncias jamais deveria ser promulgada.")
A.eUr=new B.e(127.51,"A opini\xe3o que governos esp\xedritos obedece as impress\xf5es lentas e indiretas que o legislador sabe dar-lhe.")
A.f1V=new B.e(135.04,"resiste por\xe9m aos seus esfor\xe7os quando s\xe3o violentos e diretos, e as leis in\xfateis que logo s\xe3o desprezadas comunicam seu aviltamento \xe0s leis, mais salutares que")
A.eW2=new B.e(147.64,"costumam servi\xe7as antes como obst\xe1culos a vencer do que como a salva guarda da tranquilidade p\xfablica.")
A.eBm=new B.e(155.24,"Como energia dos nossos sentimentos \xe9 limitada, se sequer obrigar os homens a respeitar objetos estranhos ao bem da sociedade, eles ter\xe3o menos venera\xe7\xe3o pelas leis")
A.eTL=new B.e(166.26,"verdadeiramente \xfateis.")
A.eFA=new B.e(168.24,"N\xe3o me deterei no desenvolvimento das consequ\xeancias vantajosas que um s\xe1bio dispensador da felicidade p\xfablica poder\xe1 tirar desse princ\xedpio.")
A.eOd=new B.e(177.16,"Procurarei apenas provar que n\xe3o \xe9 necess\xe1rio fazer do estado uma pris\xe3o.")
A.eJY=new B.e(182.11,"Uma lei que tentasse tirar aos cidad\xe3os a liberdade de abandonar seu pa\xeds seria uma lei in\xfatil, porque h\xe1 menos que roxedos inacess\xedveis ou mares impratic\xe1veis")
A.eJP=new B.e(193.11,"separem esse pa\xeds de todos os outros como guardar todos os pontos de sua circunfer\xeancia.")
A.eA8=new B.e(199.11,"Como guardar os pr\xf3prios guardas?")
A.euK=new B.e(201.6,"O imigrante que leva tudo que possui n\xe3o deixa nada sobre que as leis possam fazer cair apenas com que o amea\xe7am.")
A.eyS=new B.e(209.5,"Seu delito j\xe1 n\xe3o pode ser punido, deixe que foi cometido e infligir-lhe um castigo antes que ele seja consumado, \xe9 punir a inten\xe7\xe3o e")
A.eEV=new B.e(218.68,"n\xe3o o fato \xe9 exercer um poder tirando sobre o pensamento, sempre livre e sempre independente das leis humanas.")
A.eUN=new B.e(226.6,"tentar se apunir o fugitivo com o confisco dos bens que ele deixa?")
A.eFS=new B.e(230.98,"Mas a conclus\xe3o que n\xe3o se pode impedir por pouco que se respeitem os contratos dos cidad\xe3os entre si, tornaria esse meio ilus\xf3rio.")
A.eQT=new B.e(239.58,"Al\xe9m disso, semelhante lei destruiria todo o com\xe9rcio entre as na\xe7\xf5es.")
A.f_e=new B.e(244.2,"E se se punisse o emigrado, no caso dele regressar aos pa\xedses, isso significaria impedir de reparar o preju\xedzo que causou a sociedade e banir para")
A.ev_=new B.e(253.64,"sempre aquele que uma vez se tivesse afirma.")
A.eSj=new B.e(255.88,"de uma fa\xe7ada?")
A.eML=new B.e(257.1,"Da Patria, enfim, a proibi\xe7\xe3o de sair de um pa\xeds s\xf3 faz aumentar em quem o habita o desejo de abandon\xe1-lo ao passo que desvi")
A.eC3=new B.e(266.06,"os estrangeiros de nele se estabelecerem.")
A.f_8=new B.e(268.94,"Que se deve, pois, pensar de um governo que n\xe3o tem outro meio se n\xe3o o temor.")
A.eY2=new B.e(274.04,"Para reter os homens em sua Patria, a qual eles est\xe3o naturalmente ligados pelas primeiras impress\xf5es da inf\xe2ncia.")
A.eHl=new B.e(281.21,"A maneira mais certa de fixar os homens em sua patria \xe9 aumentar o bem-estar respectivo de cada cidad\xe3o.")
A.f_4=new B.e(288.83,"Do mesmo modo que todo governo deve empregar os maiores esfor\xe7os para fazer pender a seu favor a balan\xe7a do com\xe9rcio, assim tamb\xe9m o maior interesse")
A.eUH=new B.e(298.83,"do soberano e da na\xe7\xe3o \xe9 que a soma de felicidade seja a\xed maior do que entre os povos vizinhos.")
A.eYI=new B.e(306.2,"Os prazeres do luxo n\xe3o s\xe3o os principais elementos dessa felicidade.")
A.eru=new B.e(311.06,"Embora impendindo as riquezas de se reunir em uma som\xe3o, eles se tornam o rem\xe9dio necess\xe1rio a desigualdade, que toma mais for\xe7a \xe0 medida que a")
A.eGy=new B.e(320.84,"sociedade faz mais progressos.")
A.eGo=new B.e(323.5,"Mas os prazeres do luxo s\xe3o a base da felicidade p\xfablica, num pa\xeds em que a seguran\xe7a dos bens e a liberdade das pessoas dependem exclusivamente")
A.eLV=new B.e(333.12,"das leis, porque ent\xe3o esses prazeres favorecem a popula\xe7\xe3o, ao passo que se torna um instrumento de tirania, para um povo cujos direitos n\xe3o s\xe3o garantidos.")
A.eJK=new B.e(344.6,"Assim como os animais mais generosos e os livres habitantes dos ares preferem as solid\xf5es inacess\xedveis e as florestas longe incas, onde sua liberdade n\xe3o corre")
A.eZj=new B.e(355.32,"risco, aos campos alegres e f\xe9rteis que o homem, seu inimigo, semelho de armadilhas, assim tamb\xe9m, os homens evitam o pr\xf3prio prazer quando este lhes \xe9")
A.f_Q=new B.e(366.68,"oferecido pela m\xe3o dos tiranos.")
A.eOa=new B.e(369.08,"Tap\xf4s, demonstrado que a lei que prende o cidad\xe3os ao seu pa\xeds \xe9 in\xfatil e injusta, e o mesmo ju\xedzo deve ser feito sobre a que")
A.eRP=new B.e(377.8,"punha o suic\xeddio.")
A.f1m=new B.e(379.42,"Trata-se de um crime que Deus punhe ap\xf3s a morte do culpado, e somente Deus pode punir depois da morte.")
A.eLH=new B.e(386.64,"N\xe3o \xe9 por\xe9m um crime perante os homens, porque o castigo recai sobre a fam\xedlia inocente, e n\xe3o sobre o culpado.")
A.eYo=new B.e(394.32,"Se me objetarem que o medo desse castigo pode com tudo de ter a m\xe3o do infeliz, determinado a morrer, responder\xe9 que quem renuncia tranquilamente a")
A.eZ6=new B.e(404.16,"do sur \xe9 de viver e odeia bastante a exist\xeancia terrena, para preferir-lhe uma eternidade talvez infeliz, n\xe3o se comover\xe1, descer-to com a considera\xe7\xe3o")
A.eBN=new B.e(414.62,"remota e menos forte da vergonha que o crime atrair\xe1 sobre sua fam\xedlia.")
A.c92=w([A.eVy,A.eN2,A.ezx,A.eNi,A.ewm,A.ert,A.eMF,A.ewc,A.eSE,A.esr,A.eAU,A.eNe,A.ePx,A.eJD,A.eQe,A.eMb,A.er3,A.eUr,A.f1V,A.eW2,A.eBm,A.eTL,A.eFA,A.eOd,A.eJY,A.eJP,A.eA8,A.euK,A.eyS,A.eEV,A.eUN,A.eFS,A.eQT,A.f_e,A.ev_,A.eSj,A.eML,A.eC3,A.f_8,A.eY2,A.eHl,A.f_4,A.eUH,A.eYI,A.eru,A.eGy,A.eGo,A.eLV,A.eJK,A.eZj,A.f_Q,A.eOa,A.eRP,A.f1m,A.eLH,A.eYo,A.eZ6,A.eBN],x.v)
A.ey6=new B.e(0,"Como tem-se na sociedade certos delitos que s\xe3o bastante frequentes, mas que \xe9 dif\xedcil provar.")
A.eLA=new B.e(6.54,"Tais\xe3o, o adulterio, a pederastia, o infantic\xeddio, o adulterio \xe9 um crime que considerado sobre o ponto de vista pol\xedtico, s\xf3 \xe9 t\xe3o frequente porque as")
A.f0V=new B.e(17.26,"leis n\xe3o s\xe3o fixas e porque os dois sexos s\xe3o naturalmente atra\xeddos um pelo outro.")
A.eAf=new B.e(23.16,"O que eu falasse \xe0 povos ainda privados das luzes da religi\xe3o, diria que h\xe1 uma grande diferen\xe7a entre esse delito e todos os outros.")
A.eBM=new B.e(32.48,"O adulterio \xe9 produzido pelo abuso de uma necessidade constante, como a todos os mortais, anterior a sociedade.")
A.ez9=new B.e(40.7,"Ao passo que os outros delitos que tendem mais ou menos a destrui\xe7\xe3o do pacto social, s\xe3o antes o efeito das paix\xf5es do momento do que")
A.eyr=new B.e(49.48,"necessidades da natureza.")
A.eHC=new B.e(51.63,"Os que leram a hist\xf3ria e estudaram os homens, podem reconhecer que o n\xfamero dos delitos produzidos pela tend\xeancia de um sexo para outro \xe9, no")
A.eX1=new B.e(60.87,"mesmo clima, sempre igual a uma quantidade constante.")
A.eYP=new B.e(64.84,"Se assim \xe9, toda lei, todo o costume cujo fim fosse diminuir a soma total dos efeitos dessa paix\xe3o, seria in\xfatil e at\xe9 fonesta, porque o")
A.eu1=new B.e(74.24,"efeito dessa lei seria sobrecarregar uma por\xe7\xe3o da sociedade com suas pr\xf3prias necessidades e com os dos outros.")
A.eGj=new B.e(81.76,"O partido mais s\xe1bio seria, pois, seguir at\xe9 certo ponto, o declive do rio das paix\xf5es e dividir o curso no n\xfamero de regatos suficientes para")
A.eIv=new B.e(92.36,"impedir em toda parte dois excessos contrarios, a seca e as enchentes.")
A.eLu=new B.e(97.98,"A fidelidade conjugal \xe9 sempre mais segura, a propor\xe7\xe3o que os casamentos s\xe3o mais numerosos e mais livres.")
A.f_v=new B.e(105.23,"Se os preconceitos heredit\xe1rios nos conciliam, se o poder pater nos forme e os impede ao seu capricho, a galanteria quebra-lhe secretamente os la\xe7os, malgrado")
A.eN1=new B.e(117.19,"\xe0s declama\xe7\xf5es dos moralistas vulgares, sempre ocupados em gritar contra os efeitos, omitindo as causas.")
A.f_U=new B.e(125.59,"Mas essas reflex\xf5es s\xe3o in\xfateis para aqueles que os motivos sublimis da religi\xe3o mant\xe9m nos limites do dever, que o pendor da natureza Os leva transporte.")
A.eN0=new B.e(136.58,"O adult\xe9rio \xe9 um delito de um instante, emvolve-se de mist\xe9rio.")
A.eMm=new B.e(141.18,"Cobra-se de um velo que as pr\xf3prias leis se impenham em conservar.")
A.eMX=new B.e(145.66,"Veo necess\xe1rio, mas de tal modo transparente que s\xf3 faz aumentar os encantos do objeto que oculta.")
A.erV=new B.e(152.96,"As ocasi\xf5es s\xe3o t\xe3o f\xe1ceis, as consequ\xeancias t\xe3o duvidosas, que \xe9 bem mais f\xe1cil ao legislador prevenilo quando n\xe3o foi cometido do que reprimilo quando j\xe1")
A.eZq=new B.e(164.18,"se estabeleceu.")
A.eRF=new B.e(165.53,"Regra geral, em todo o delito que, por sua natureza, deve quase sempre ficar impuny, a pena \xe9 um agilh\xe3o a mais.")
A.ezY=new B.e(174.36,"Nossa imagina\xe7\xe3o \xe9 mais vivamente citada e se empenha com mais ardor em perseguir o objeto dos seus desejos.")
A.eNT=new B.e(181.9,"Quando as dificuldades que se apresentam n\xe3o s\xe3o insuper\xe1veis e quando n\xe3o tem um aspecto bastante desencorajador, relativamente ao grau de atividade que se tem no")
A.eWU=new B.e(192.06,"esp\xedrito.")
A.eOn=new B.e(193.1,"Os obst\xe1culos se tornam por assim dizer.")
A.f1h=new B.e(195.76,"tantas barreiras que impedem nossa imagina\xe7\xe3o caprichosa de afastar-se delas e que continuamente a for\xe7a uma pensar nas consequ\xeancias da a\xe7\xe3o que medita.")
A.eWZ=new B.e(206.24,"Ent\xe3o a alma se apega bem mais fortemente aos lados agrad\xe1veis que a se eduzem, do que as consequ\xeancias perigosas cuja ideia se esfor\xe7a por afastar.")
A.eUL=new B.e(215.77,"A pederastia que as leis pune com tanta severidade e contra a qual se impregam t\xe3o facilmente essas torturas atroses que triunfam da pr\xf3pria inoc\xeancia \xe9")
A.ev5=new B.e(226.71,"menos o efeito das necessidades do homem isolado e livre do que o desvio das paix\xf5es do homem escravo, que vivem em sociedade.")
A.eCA=new B.e(235.03,"Se \xe0s vezes ela \xe9 produzida pela sociedade dos prazeres, \xc9 bem frequentemente o efeito dessa educa\xe7\xe3o, que para tornar os homens \xfateis aos outros come\xe7a")
A.ePv=new B.e(245.16,"por torn\xe1-los in\xfateis assim-mesmos.")
A.eXz=new B.e(247.7,"Nessas casas em que uma juventude numerosa, viva, ardente, mais separada por obst\xe1culos intranspon\xedveis do sexo, do qual a natureza lhe pinta fortemente todos os encantos.")
A.eM8=new B.e(259.48,"Prepara para si uma velhice antecipada, consumindo de anteim\xe3o in\xfatilmente para humanidade, um vigor apenas desenvolvido.")
A.eAC=new B.e(268.12,"O infant decidiu, \xe9 ainda o resultado quase inevit\xe1vel da cruel alternativa em que se acham em feliz, que s\xf3 cedeu por fraqueza, ou que sucumbiu")
A.eLe=new B.e(278.3,"sob os esfor\xe7os da viol\xeancia.")
A.ezd=new B.e(280.44,"De um lado, a inf\xe2mia, de outro, a morte de um serem capaz de sentir a perda da vida, como n\xe3o havia de preferir esse \xfaltimo")
A.eMy=new B.e(288.44,"partido que a rouba vergonha, a mis\xe9ria, juntamente com desgra\xe7ado filhinho.")
A.eTW=new B.e(294.59,"O melhor meio de prevenir esse esp\xe9cie de delito seria proteger com leis eficazes a fraqueza e a infelicidade contra esse esp\xe9cie de tirania, que s\xf3")
A.eBG=new B.e(304.85,"se levanta contra os v\xedcios que n\xe3o se podem cobrir com o manto da virtude.")
A.eYB=new B.e(309.69,"N\xe3o pretendo em fraquecer o justo horror que deve inspirar os crimes de que acabamos de falar.")
A.eu4=new B.e(315.66,"Eu quis indicar suas fontes e penso que me ser\xe1 permitido tirar da\xed a consequ\xeancia geral de que n\xe3o se pode chamar precisamente justa ou necess\xe1ria,")
A.esa=new B.e(326.56,"o que \xe9 a mesma coisa.")
A.exQ=new B.e(328.16,"A puni\xe7\xe3o de um delito que as leis n\xe3o procuraram prevenir com os melhores meios, poss\xedveis e segunda circunst\xe2ncias em que se encontra uma na\xe7\xe3o.")
A.cqt=w([A.ey6,A.eLA,A.f0V,A.eAf,A.eBM,A.ez9,A.eyr,A.eHC,A.eX1,A.eYP,A.eu1,A.eGj,A.eIv,A.eLu,A.f_v,A.eN1,A.f_U,A.eN0,A.eMm,A.eMX,A.erV,A.eZq,A.eRF,A.ezY,A.eNT,A.eWU,A.eOn,A.f1h,A.eWZ,A.eUL,A.ev5,A.eCA,A.ePv,A.eXz,A.eM8,A.eAC,A.eLe,A.ezd,A.eMy,A.eTW,A.eBG,A.eYB,A.eu4,A.esa,A.exQ],x.v)
A.f_w=new B.e(0,"Os que lerem esta obra se aperceberam sem d\xfavida de que n\xe3o falei de uma esp\xe9cie de delito cuja puni\xe7\xe3o inundou a Europa de sangue humano.")
A.eWs=new B.e(9.32,"N\xe3o descrevi esses espet\xe1culos espantosos em que o fanatismo elevava constantemente fogueiras, em que homens vivos serviam de alimento a chamas.")
A.eP5=new B.e(19.53,"A que multid\xe3o fer\xf3s se comprasia em ouvir os gemidos abafados dos infelizes, em que se dad\xe3os corriam como um espet\xe1culo agrad\xe1vel, a contemplar a morte")
A.eM1=new B.e(30.59,"dos seus irm\xe3os, no meio dos turbilh\xf5es de negra fuma\xe7a, em que os lugares p\xfablicos ficavam cobertos de distrossos palpitantes e de cinzas humanas.")
A.f07=new B.e(40.94,"Os homens esclarecidos ver\xe3o que o pa\xeds onde habito, o s\xe9culo em que vivo e a mat\xe9ria de que trato n\xe3o me permitiram examinar a natureza")
A.f1v=new B.e(50.56,"desse delito.")
A.eHc=new B.e(51.66,"Seria ali\xe1s, a empresa demasiado longa e que me desviaria muito do meu assunto, querer provar, contra o exemplo de v\xe1rias na\xe7\xf5es, a necessidade de uma")
A.esM=new B.e(61.84,"inteira conformidade de opini\xe3o num estado pol\xedtico, procurar demonstrar como certas cren\xe7as religiosas, entre as quais s\xf3 podem achar-se diferen\xe7a sutis, obiscuras e muito acima")
A.f_S=new B.e(74.62,"da capacidade humana, podem com tudo perturbar a tranquilidade p\xfablica, a menos que somente uma seja autorizada e todas as outras proscritas.")
A.ePs=new B.e(84.96,"Seria preciso fazer ver ainda como algumas dessas cren\xe7as, tornando-se mais claras pela fermenta\xe7\xf5es dos esp\xedritos, podem fazer nascer dos choque das opini\xf5es \xe0 verdade,")
A.evM=new B.e(96.82,"que ent\xe3o sobrenada depois de ter aniquilado erro.")
A.eOm=new B.e(100.56,"Ao passo que outras seitas, pouco firmes em suas bases, t\xeam necessidade para manter-se de se apoiarem na for\xe7a.")
A.eRp=new B.e(108.72,"Seria demasiado longo, igualmente mostrar que, para reunir todos os cidad\xe3os de um estado, numa perfeita conformidade de opini\xf5es religiosas, \xe9 preciso tiranizar os esp\xedritos e")
A.eOb=new B.e(120.84,"constranj\xea-los a vergar sobre o julgo da for\xe7a.")
A.f_J=new B.e(124.22,"Embora essa viol\xeancia se op\xf5e A raz\xe3o e a autoridade que mais respeitamos e cura que nos recomenda do sur e o amor dos nossos irm\xe3os.")
A.evQ=new B.e(134.43,"Embora seja evitente que a for\xe7a s\xf3 faz hip\xf3critas e, portanto, almas viz, deve-se crer que todas essas coisas estar\xe3o demonstradas e conformes aos interesses")
A.eWj=new B.e(145.57,"da humanidade.")
A.eN9=new B.e(146.79,"Se houver em alguma parte uma autoridade leg\xedtima e reconhecida que aspoem em pr\xe1tica.")
A.ezT=new B.e(153.31,"Quanto amim, s\xf3 falo aqui dos crimes que pertencem \xe0 homem natural e que violam contrato social.")
A.eyz=new B.e(160.25,"Devo silenciar, por\xe9m, sobre os pecados cuja puni\xe7\xe3o mesmo temporal deve ser determinada a segundo outras regras que n\xe3o as da filosofia.")
A.cs3=w([A.f_w,A.eWs,A.eP5,A.eM1,A.f07,A.f1v,A.eHc,A.esM,A.f_S,A.ePs,A.evM,A.eOm,A.eRp,A.eOb,A.f_J,A.evQ,A.eWj,A.eN9,A.ezT,A.eyz],x.v)
A.eW8=new B.e(0,"de injusti\xe7as na legisla\xe7\xe3o, em primeiro lugar, das falsas ideias de utilidade.")
A.esW=new B.e(5.86,"As falsas ideias que os legisladores fizeram da utilidade s\xe3o uma das fontes mais fecundas de erros e injusti\xe7as.")
A.eDp=new B.e(13.63,"\xe9 ter falsas ideias de utilidade ou ocupasse mais com inconvenientes particulares do que com inconvenientes gerais, querer comprimir os sentimentos naturais em lugar de procurar")
A.eOO=new B.e(24.73,"estet\xe1-los, em por sil\xeancio a raz\xe3o e dizer ao pensamento, sei escravo!")
A.exy=new B.e(30.49,"\xc9 ter ainda falsas ideias de utilidade, sacrificar mil vantagens reais ao temor de uma desvantagem imagin\xe1ria ou pouco importante.")
A.eKU=new B.e(39.83,"N\xe3o teria certamente ideias justas, quem desejar se tirar aos homens o fogo e a \xe1gua, porque esses dois elementos causam inc\xeandios inunda\xe7\xf5es, e quem s\xf3")
A.f23=new B.e(49.95,"soubesse impedir o mal pela destrui\xe7\xe3o.")
A.eL9=new B.e(52.84,"podem considerar sigualmente como contr\xe1rias ao fim de utilidade, as leis que pro\xedben o porte de armas, pois s\xf3 desarmam-se da d\xe3o pac\xedfico, ao passo")
A.eU4=new B.e(62.78,"que deixam o ferro nas m\xe3os do selerado, bastante acostumado a violar as conven\xe7\xf5es mais sagradas para...")
A.eLv=new B.e(69.79,"taras que s\xe3o apenas arbitrarias.")
A.f1e=new B.e(72.33,"Al\xe9m disso, essas conven\xe7\xf5es s\xe3o pouco importantes, h\xe1 pouco perigo em fringilas, e por lado, se as leis que disarmam fossem executadas com rigor, destruiriam a")
A.eWa=new B.e(83.63,"liberdade pessoal t\xe3o preciosa ao homem, t\xe3o respeit\xe1vel aos olhos do legislador esclarecido.")
A.eFL=new B.e(90.43,"Submeteriam em noc\xeancia todas as investiga\xe7\xf5es, a todos os vechames arbitrarios, que s\xf3 devem ser reservados aos criminosos.")
A.ez6=new B.e(99.08,"Tais leis socerem para multiplicar os assassinhos, entregam-se da d\xe3o sem defesa aos golpes do celerado, que fere com mais ald\xe1cia um homem exarmado.")
A.evZ=new B.e(108.78,"Favoressem o bandido que ataca em detrimento do homem honesto que atacado.")
A.eWG=new B.e(113.68,"Essas leis s\xe3o simplesmente o ru\xeddo das impress\xf5es tumultuosas que produzem certos fatos particulares.")
A.eEf=new B.e(120.28,"N\xe3o podem ser o resultado de combina\xe7\xf5es s\xe1bias que pesam numa mesma balan\xe7a aos males e os bens.")
A.ezK=new B.e(126.64,"N\xe3o \xe9 para prevenir os delitos.")
A.eW1=new B.e(128.36,"mas pelo viu sentimento medo que se fazem pais leis \xe9 por uma falsa ideia de utilidade que se procura submeter uma multid\xe3o de seres sens\xedveis")
A.eG8=new B.e(138.12,"a regularidade sim\xe9trica que pode receber uma mat\xe9ria bruta e inanimada que se negligencia os motivos presentes \xfanicos capazes de impressionar o esp\xedrito humano Maneira forte")
A.f05=new B.e(150.74,"e dur\xe1vel para empregar motivos remotos cuja impress\xe3o \xe9 fraca, passageira, h\xe1 menos que uma grande for\xe7a de imagina\xe7\xe3o que s\xf3 se se encontra num pequeno")
A.eZP=new B.e(161.06,"n\xfamero de homens supram o afastamento do objeto, mantendo sobre rela\xe7\xf5es que aumentam e o aproximam.")
A.eTF=new B.e(168.98,"Enfim, tamb\xe9m podem chamar-se falsas ideias de utilidade, as que separam bem geral dos interesses particulares, sacrificando as coisas, as palavras.")
A.eVr=new B.e(179.86,"H\xe1, entre o estado de sociedade e o estado de natureza, a diferen\xe7a de que o homem selvagem s\xf3 faz mal a outra em quando o")
A.ess=new B.e(188,"nisso descobre alguma vantagem para si.")
A.ePI=new B.e(190.7,"Ao passo que o homem social \xe9 \xe0s vezes levado por leis viciosas, a preju\xedde car sem nenhum proveito.")
A.eGQ=new B.e(197.85,"O despota espalha um medo e o abatimento na alma dos seus escravos, mas esse medo e esse abatimento voltam-se contra ele pr\xf3prio, logo liencha")
A.exx=new B.e(208.67,"em o cora\xe7\xe3o e o torna um presa de males maiores do que os que ele causa.")
A.ewi=new B.e(213.99,"Aquele que se comprais em inspirar o terror corre poucos riscos, se tem a pena da pr\xf3pria fam\xedlia e as pessoas que o cercam.")
A.eTx=new B.e(222.59,"Mas, quando o terror \xe9 geral, quando fere uma grande multid\xe3o de homens, o tirano deve tremer.")
A.ey4=new B.e(230.19,"Recei a temeridade, o desespero, recei sobretudo o homem audacioso, mas prudente, que souber com a habilidade, sublever contra ele os descontentes,")
A.ePc=new B.e(242.37,"tanto mais f\xe1ceis de serem seduzidos, quando se despertarem em suas almas as mais caras esperan\xe7as, e quando Cuidado de mostrar-les os perigos da empresa,")
A.ewu=new B.e(254.43,"repartidos entre um grande n\xfamero de complices.")
A.ez4=new B.e(257.83,"Juntai a isso que os infelizes d\xe3o menos valor \xe0 sua exist\xeancia, na propor\xe7\xe3o dos males que usam a fligen.")
A.eEq=new B.e(265.31,"Ei sem d\xfavida, porque as ofensas s\xe3o quase sempre seguidas de ofensas novas.")
A.ezw=new B.e(271.43,"A tirania e o \xf3dio s\xe3o sentimentos dur\xe1veis, que se sustentam e tomam novas for\xe7as a medida que se exercem.")
A.eEg=new B.e(279.75,"Ao passo que, em nossos cora\xe7\xf5es corruptos, o amor e os sentimentos externos se enfraquecem e se extinguem na oceanidade.")
A.c1w=w([A.eW8,A.esW,A.eDp,A.eOO,A.exy,A.eKU,A.f23,A.eL9,A.eU4,A.eLv,A.f1e,A.eWa,A.eFL,A.ez6,A.evZ,A.eWG,A.eEf,A.ezK,A.eW1,A.eG8,A.f05,A.eZP,A.eTF,A.eVr,A.ess,A.ePI,A.eGQ,A.exx,A.ewi,A.eTx,A.ey4,A.ePc,A.ewu,A.ez4,A.eEq,A.ezw,A.eEg],x.v)
A.eRh=new B.e(0,"O Esp\xedrito da Fam\xedlia \xe9 outra fonte geral de injusti\xe7as na legisla\xe7\xe3o.")
A.eCB=new B.e(5.34,"Se as disposi\xe7\xf5es cru\xe9is e os outros v\xedcios das leis penais foram aprovados pelos legisladores mais esclarecidos, nas rep\xfablicas mais livres, \xe9 que se considerou o")
A.eAi=new B.e(15.92,"estado antes como uma sociedade de fam\xedlias do que como a associa\xe7\xe3o de um certo n\xfamero de homens.")
A.eYG=new B.e(22.56,"Sup\xf5e-se uma na\xe7\xe3o composta de 100.000 homens, distribu\xeddos em 20.000 fam\xedlias de 5 pessoas cada uma.")
A.f_7=new B.e(29.39,"inclusive o chefe que a representa.")
A.eVT=new B.e(32.23,"Se a associa\xe7\xe3o \xe9 feita por fam\xedlias, haveria 20.000 cidad\xe3os e 80.000 escravos.")
A.eyc=new B.e(38.37,"Se \xe9 feita por indiv\xedduos, haveria 100.000 cidad\xe3os livres.")
A.evY=new B.e(43.07,"No primeiro caso, seria uma rep\xfablica Composta de 20.000 pequenas monarquias.")
A.eMq=new B.e(48.31,"No segundo, Tudo respirar\xe1 o esp\xedrito de liberdade que animar\xe1 o cidad\xe3os, n\xe3o somente nas pra\xe7as p\xfablicas e nas asembleias nacionais, mas ainda sobre o teto")
A.eP6=new B.e(58.75,"Domestika, onde residen os principais elementos de felicidade de mis\xe9ria.")
A.eKP=new B.e(63.55,"Se a associa\xe7\xe3o \xe9 feita por fam\xedlias, as l\xe9sios costumes que s\xe3o sempre o resultado dos sentimentos abituais dos membros da sociedade pol\xedtica ser\xe3o obra dos")
A.eRd=new B.e(73.79,"chefes dessas fam\xedlias, versiar em breve.")
A.eE1=new B.e(76.86,"O Esp\xedrito Monarcho introduzirse aos poucos na pr\xf3pria Rep\xfablica e os seus efeitos s\xf3 encontrar\xe3o obst\xe1culos na oposi\xe7\xe3o dos interesses particulares, porque os sentimentos naturais de")
A.ers=new B.e(88.62,"liberdade, de igualdade j\xe1 ter\xe3o deixado de viver nos cora\xe7\xf5es.")
A.eHK=new B.e(93.08,"O Esp\xedrito de Fam\xedlia \xe9 um Esp\xedrito de Min\xfacia, limitado pelos mais insignificantes por menores.")
A.eyb=new B.e(99.8,"Ao passo que o Esp\xedrito p\xfablico, ligado aos princ\xedpios gerais, v\xea os fatos com vis\xe3o segura, coordena-os nos lugares respectivos e sabe tirar deles com")
A.exS=new B.e(109.9,"sequ\xeancia z\xfateres ao bem da maioria.")
A.eZT=new B.e(112.42,"Na sociedade escomposta de fam\xedlias, as crian\xe7as ficam sob autoridade do chefe e s\xe3o obrigadas a esperar que a mortelis d\xea uma exist\xeancia que s\xf3 depende")
A.euy=new B.e(121.84,"das leis.")
A.ex7=new B.e(123.37,"Abituadas a obedecer e atremer na idade da for\xe7a, quando as paix\xf5es n\xe3o s\xe3o ainda refriadas pela modera\xe7\xe3o, esp\xe9cie de temor prudente, que \xe9 o fruto")
A.eyA=new B.e(133.73,"da experi\xeancia e da idade, como resistir\xe3o elas aos obst\xe1culos que o v\xedcio op\xf5e constantemente aos esfor\xe7os da virtude quando a velhice decrepita e medrosa, tirar")
A.etx=new B.e(145.16,"-lhes a coragem de tentar reformas usadas que ali\xe1s acedusem pouco, porque n\xe3o tem a esperan\xe7a de recolher-lhes os frutos.")
A.eyi=new B.e(153.84,"Nas rep\xfablicas em que todo o homem \xe9 cidad\xe3o, a subordina\xe7\xe3o nas fam\xedlias n\xe3o \xe9 efeito da for\xe7a, mas de um contrato.")
A.eRU=new B.e(162.12,"E os filhos uma vez sa\xeddos da idade em que a fraqueza e a necessidade de educa\xe7\xe3o os mant\xe9m sobre a depend\xeancia natural dos pais, tornam")
A.eWJ=new B.e(170.41,"-se desde ent\xe3o membros livres da sociedade.")
A.eSR=new B.e(173.69,"Se ainda se submeter em ao chefe da fam\xedlia, \xe9 apenas para participar das vantagens que esta lhes oferece, do mesmo modo que o cidad\xe3o se")
A.eY7=new B.e(182.37,"sujeitam, sem perder a liberdade, ao chefe da grande sociedade pol\xedtica.")
A.eIl=new B.e(187.67,"As rep\xfablicas compostas de fam\xedlias, os jovens estueu, a parte mais consider\xe1vel e mais \xfatil da na\xe7\xe3o, ficam a descri\xe7\xe3o dos pais.")
A.ety=new B.e(197.44,"Nas rep\xfablicas de homens livres, os \xfanicos la\xe7os que submetem os filhos ao pai s\xe3o os sentimentos sagrados e enviol\xe1veis da natureza, que convidam os homens")
A.er8=new B.e(208.1,"a ajudar-se mutuamente em suas necessidades rec\xedprocas e que lhes inspiram reconhecimento pelos benef\xedcios recebidos.")
A.eBt=new B.e(216.46,"Esses santos deveres s\xe3o muito mais alterados pelo v\xedcio das leis que prescrevem uma submiss\xe3o SEGA e obrigat\xf3ria, do que pela maldade do cora\xe7\xe3o humano.")
A.eXC=new B.e(226.9,"Essa oposi\xe7\xe3o entre as leis fundamentais dos Estados pol\xedticos e as leis de fam\xedlia \xe9 fonte de muitas outras contradi\xe7\xf5es entre a moral p\xfablica e a")
A.eQp=new B.e(236.92,"moral particular, que se combate continuamente no esp\xedrito de cada homem.")
A.eEN=new B.e(242.1,"A moral particular s\xf3 inspira a submiss\xe3o e o medo.")
A.exj=new B.e(245.74,"ao passo que amoral p\xfablica, anima coragem e o esp\xedrito da liberdade.")
A.es5=new B.e(251.08,"Guiado pela primeira, o homem limita seu bem-estar ao c\xedrculo estreito de um pequeno n\xfamero de pessoas, que ele nem mesmo escorre.")
A.f09=new B.e(259.34,"Inspirado pela outra, procure estender a felicidade sobre todas as classes da humanidade.")
A.eYS=new B.e(265.07,"Amor ao particular exige que cada qual se sacrificue continuamente a um falso \xeddolo que se chama o bem da fam\xedlia, e que muitas vezes n\xe3o")
A.evL=new B.e(275.01,"\xe9 o bem real de nenhum dos indiv\xedduos que acompanhem.")
A.eYq=new B.e(278.27,"Amor ao p\xfablica ensina a procurar o bem-estar sem ferir as leis.")
A.ex8=new B.e(282.93,"E se as vezes excitam-se da d\xe3o, a imolar-se pela patria, recompensa ao pelo entusiasmo que lhe inspira antes do sacrif\xedcio e pela gl\xf3ria")
A.eHH=new B.e(292.15,"que ele promete.")
A.ePT=new B.e(293.52,"Tantas contradi\xe7\xf5es fazem que os homens desdem em de praticar a virtude, que n\xe3o podem reconhecer no meio das trevas de que acercaram e que eles")
A.exg=new B.e(302.36,"parece distante, porque est\xe1 em volta nessa obscuridade que oculta os nossos olhos, os objetos morais como Os objetos f\xedsicos, quantas vezes o cidad\xe3o que reflete")
A.eJ9=new B.e(314.05,"sobre suas a\xe7\xf5es passadas, n\xe3o se ter\xe1 admirado de achar-se uma o homem.")
A.eTM=new B.e(319.29,"A medida que a sociedade cresce, cada um dos seus membros torna-se uma parte menor do todo, e o amor do bem p\xfablico se enfraquece")
A.eEl=new B.e(327.55,"na mesma propor\xe7\xe3o, se as leis deixam de fortific\xe1-lo.")
A.f1c=new B.e(331.52,"As sociedades pol\xedticas t\xeam, como corpo humano, um crescimento limitado.")
A.eNp=new B.e(336.48,"N\xe3o poderia extender-se al\xe9m de certos limites, sem que sua economia fosse perturbada.")
A.eJ2=new B.e(342.06,"Parece que a grandeza de um estado deve estar na raz\xe3o inversa do grau de atividade dos indiv\xedduos que acompanhem.")
A.eCx=new B.e(348.66,"Se essa atividade crescer-se ao mesmo tempo que a popula\xe7\xe3o, as boas leis achariam um obst\xe1culo para prevenir os delitos, no pr\xf3prio bem que tivessem")
A.ey5=new B.e(357.74,"pudido fazer.")
A.eEX=new B.e(359.05,"Uma rep\xfablica muito vasta s\xf3 pode escapar ao despotismo, sub dividindo-se num certo n\xfamero de pequenos estados confederados.")
A.f0x=new B.e(367.47,"Mas para formar essa uni\xe3o, seria preciso um ditador poderoso, que tivesse a coragem de Cila, 22 com tanto g\xeanio para fundar, quanto Cila eu teve")
A.eVo=new B.e(376.61,"para destruir.")
A.eDh=new B.e(377.79,"Se tal homem for ambicioso, poder\xe1 esperar uma gl\xf3ria imortal.")
A.eFw=new B.e(382.08,"Se for fil\xf3sofo, as b\xean\xe7\xe3os dos seus considerad\xe3os, o consolar\xe3o d\xe1 perda de sua autoridade, mesmo sem pedir-los reconhecimento.")
A.eKH=new B.e(391.23,"Quando os sentimentos que nos unem a na\xe7\xe3o principiam a enfraquecer-se, os que nos ligam aos objetos que nos cercam adquirem novas for\xe7as.")
A.ezI=new B.e(401.07,"Assim, sob o despotismo feroso, os la\xe7os da amizade s\xe3o mais dur\xe1veis, e as virtudes de fam\xedlia, virtudes sempre fracas, se tornam ent\xe3o as mais comuns,")
A.f1B=new B.e(413.39,"ou antes, s\xe3o as \xfanicas que ainda se praticam.")
A.eGP=new B.e(416.81,"Ap\xf3s todas essas observa\xe7\xf5es, pode julgar-se quanto foram curtas e limitadas as opini\xf5es da maioria dos nossos leis dos ladores.")
A.cwI=w([A.eRh,A.eCB,A.eAi,A.eYG,A.f_7,A.eVT,A.eyc,A.evY,A.eMq,A.eP6,A.eKP,A.eRd,A.eE1,A.ers,A.eHK,A.eyb,A.exS,A.eZT,A.euy,A.ex7,A.eyA,A.etx,A.eyi,A.eRU,A.eWJ,A.eSR,A.eY7,A.eIl,A.ety,A.er8,A.eBt,A.eXC,A.eQp,A.eEN,A.exj,A.es5,A.f09,A.eYS,A.evL,A.eYq,A.ex8,A.eHH,A.ePT,A.exg,A.eJ9,A.eTM,A.eEl,A.f1c,A.eNp,A.eJ2,A.eCx,A.ey5,A.eEX,A.f0x,A.eVo,A.eDh,A.eFw,A.eKH,A.ezI,A.f1B,A.eGP],x.v)
A.eUv=new B.e(0,"Houve um tempo em que todas as penas eram pecuni\xe1rias.")
A.eDn=new B.e(3.54,"Os crimes do s\xfadito eram para o pr\xedncipe uma esp\xe9cie de patrim\xf4nio.")
A.ezQ=new B.e(7.64,"Os atentados contra a seguran\xe7a p\xfablica eram objeto de lucro sobre qual se sabia especular.")
A.eys=new B.e(14.04,"Os sober\xe2neos magistrados achavam seu interesse nos delitos que deveriam prevenir.")
A.eZU=new B.e(19.22,"Os julgamentos n\xe3o eram, ent\xe3o, nada menos do que um processo entre o f\xedsico que percebia o pre\xe7o do crime e o culpado que devia pag\xe1")
A.f0C=new B.e(27.42,"-lo.")
A.eO6=new B.e(27.76,"Fazia-se disso um neg\xf3cio civil, contensioso, como se tratasse de uma querela particular, e n\xe3o do bem p\xfablico.")
A.eCT=new B.e(35.46,"Parecia que o Fisco tinha outros direitos que exercer, al\xe9m da prote\xe7\xe3o da tranquilidade p\xfablica, e ocupado outras penas que sofrer, al\xe9m das que a necessidade")
A.eYm=new B.e(45.48,"do exemplo exigia.")
A.eL6=new B.e(47.13,"O juiz, estabelecido para por a verdade com o \xe1nimo imparcial, n\xe3o era mais do que o advogado do Fisco, e aquele que se chamava o")
A.f00=new B.e(56.53,"protetor e o ministro das Leis era apenas o exator do dinheiro do pr\xedncipe.")
A.eLW=new B.e(62.03,"Nesse sistema, quem se confessasse culpado, se reconhecia pela pr\xf3pria confiss\xe3o, devedor do Fisco, e como era esse o fim de todos os processos criminals?")
A.eEb=new B.e(73.34,"Toda a arte do juiz consistia obter essa confiss\xe3o da maneira mais favor\xe1vel aos interi...")
A.et4=new B.e(79.64,"\xc9 ainda para esse mesmo fim fiscal que tende hoje toda a jurisprud\xeancia criminal, pois os efeitos permanecem por muito tempo depois de acessar das causas.")
A.eHD=new B.e(90.94,"O acusado que recusa confessar-se culpado, embora convencido por provas certas, sofrer\xe1 uma pena mais leve do que se tivesse confessado.")
A.eP0=new B.e(100.6,"N\xe3o lhe ser\xe1 aplicada a tortura pelos outros crimes que poderia ter cometido, precisamente porque n\xe3o confessou o crime principal de que est\xe1 convencido.")
A.f1K=new B.e(110.4,"Mas se o crime \xe9 confessado, o ju\xedzo poder\xe1 ser do corpo do culpado, de lacera o met\xf3dicamente e faz de...")
A.erZ=new B.e(118.34,"Por assim dizer, um fundo do qual tira Todo proveito poss\xedvel.")
A.ezk=new B.e(122.69,"Uma vez reconhecida a exist\xeancia do delito, a confiss\xe3o do acusado se torna prova convincente.")
A.eZQ=new B.e(129.24,"Acredita-se tornar essa prova menos suspeita, arrancando a confiss\xe3o do crime pelos tormentos e pelo desespero.")
A.eR4=new B.e(136.52,"E se estabeleceu que a confiss\xe3o n\xe3o basta para condenar o culpado.")
A.f19=new B.e(140.38,"Se esse culpado \xe9 calmo, se fala desembarassadamente, se n\xe3o est\xe1 cercado das formalidades judici\xe1rias e do aparato aterrador dos suplicios.")
A.eCq=new B.e(149.68,"Excluem-se cuidadosamente da instru\xe7\xe3o de um processo, as investiga\xe7\xf5es e as provas que esclarecendo o fato de maneira favorecer o acusado, deviam preju\xedcar as pretens\xf5es")
A.eDH=new B.e(160.16,"do Fisco.")
A.exO=new B.e(161.16,"E se \xe0s vezes se popam alguns tormentos ocupado, n\xe3o \xe9 nem por piedade para quantas gra\xe7a, nem por indulg\xeancia para com a fraqueza, mas porque")
A.esY=new B.e(170.3,"as confiss\xf5es obtidas s\xe3o suficientes para os direitos do Fisco, esse \xeddolo que j\xe1 n\xe3o passa de uma quimera e que a mudan\xe7a das circunst\xe2ncias nos")
A.eQ5=new B.e(178.82,"torna inconceb\xedvel.")
A.eYT=new B.e(180.62,"O juiz, quando exerce suas fun\xe7\xf5es, n\xe3o \xe9 mais do que o inimigo do culpado.")
A.eWY=new B.e(185.44,"Isto \xe9, de um infeliz curvado ao peso das cadeias, minado pelo sofrimento que os tormentos esperam e que o futuro mais terr\xedvel cerca de horro")
A.eL5=new B.e(194.68,"e de assombro.")
A.ewr=new B.e(196.06,"N\xe3o \xe9 a verdade o que ele procura, quer descobrir-no acusado um culpado, prepara ali armadilhas, parece que tem...")
A.eXt=new B.e(203.34,"Tudo que perder e que tem, se n\xe3o puder convencer o acusado, diminuir a infalibilidade que o homem se arroga em todas as coisas.")
A.eTy=new B.e(211.9,"O ju\xedste tem o poder de determinar por que ind\xedcios se podem carcerar um cidad\xe3o e declarar que esse cidad\xe3o \xe9 culpado antes de poder provar")
A.eIY=new B.e(221.06,"que \xe9 inocente.")
A.eNg=new B.e(222.48,"N\xe3o se parecer\xe1 tal informa\xe7\xe3o com procedimento ofensivo e, e \xe9 isso toda via, a marcha da jurisprud\xeancia criminal, em quase toda Europa, no s\xe9culo de")
A.ewj=new B.e(232.62,"18 em Plena-Luz.")
A.eWH=new B.e(234.96,"Mal se conhece nos tribunais o verdadeiro processo das informa\xe7\xf5es.")
A.es2=new B.e(239.06,"Isto \xe9 a investiga\xe7\xe3o imparcial do fato, prescrito pela raz\xe3o, seguida nas leis militares, empregada mesmo por esses despotas da \xc1sia, nos assuntos que s\xf3 interessam")
A.es_=new B.e(251.04,"os particulares.")
A.eCM=new B.e(252.42,"Nosso descendente, sem d\xfavida, mais felizes do que n\xf3s, ter\xe3o dificuldade em conceber essa complica\xe7\xe3o torturosa dos mais estranhos absurdos.")
A.eOV=new B.e(261.83,"esse sistema de iniquidades incr\xedveis, que s\xf3 o fil\xf3sofo poder\xe1 julgar poss\xedvel, estudando a natureza do cora\xe7\xe3o.")
A.cbQ=w([A.eUv,A.eDn,A.ezQ,A.eys,A.eZU,A.f0C,A.eO6,A.eCT,A.eYm,A.eL6,A.f00,A.eLW,A.eEb,A.et4,A.eHD,A.eP0,A.f1K,A.erZ,A.ezk,A.eZQ,A.eR4,A.f19,A.eCq,A.eDH,A.exO,A.esY,A.eQ5,A.eYT,A.eWY,A.eL5,A.ewr,A.eXt,A.eTy,A.eIY,A.eNg,A.ewj,A.eWH,A.es2,A.es_,A.eCM,A.eOV],x.v)
A.eZ8=new B.e(0,"\xc9 melhor prevenir os crimes do que ter de punilos, e todo legislador s\xe1bio deve procurar antes impedir o mal do que repar\xe1-lo, pois uma")
A.eB2=new B.e(9.14,"boa legisla\xe7\xe3o n\xe3o \xe9 sen\xe3o a arte de proporcionar aos homens o maior bem-estar poss\xedvel e preserv\xe1-los de todos os sofrimentos que se lhes")
A.eCn=new B.e(18.72,"possam causar, segundo c\xe1lculo dos bens e dos males desta vida.")
A.eMM=new B.e(23.32,"Mas os meios que at\xe9 hoje se empregam s\xe3o em geral insuficientes ou contr\xe1rios ao fim que se prop\xf5e.")
A.eUF=new B.e(30.35,"N\xe3o \xe9 poss\xedvel submeter a atividade tumultuosa de uma massa de cidad\xe3os a uma ordem geom\xe9trica que n\xe3o apresente nem regularidade nem confus\xe3o.")
A.eX3=new B.e(40.41,"Embora as leis da natureza sejam sempre simples e sempre constantes, n\xe3o impedem que os planetas se desvien \xe0s vezes dos movimentos habituais.")
A.ePt=new B.e(49.69,"Como poderia um p\xf4es as leis humanas em meio ao choque das paix\xf5es e dos sentimentos opostos da dor e do prazer, impedir que n\xe3o haja")
A.eFp=new B.e(57.97,"alguma perturba\xe7\xe3o e ao algum desarr\xe2ngelo na sociedade.")
A.eXr=new B.e(61.9,"\xc9 essa por\xe9m a que mera dos homens limitados quando tem algum poder.")
A.etk=new B.e(66.43,"Se se pro\xedben aos cidad\xe3os uma por\xe7\xe3o de atos indiferentes, n\xe3o tendo tais atos nada de nocivo, n\xe3o se previnha os crimes.")
A.eSF=new B.e(75.23,"Ao contr\xe1rio, faz-se que surjam novos, porque se mudam arbitrariamente as ideias ordin\xe1rias de v\xedcio e virtude, que toda via se proclamam eternas e mut\xe1veis.")
A.f12=new B.e(86.13,"Al\xe9m disso, a que ficaria o homem reduzido se fosse preciso interdirezer-lhe tudo que pode ser para ele uma ocasi\xe3o de praticar o mal?")
A.eB7=new B.e(95.07,"Seria preciso come\xe7ar por tirar ali o uso dos sentidos.")
A.eH_=new B.e(99.11,"Para o motivo que leva os homens a cometer um crime, h\xe1 mil outros que os levam a\xe7\xf5es indiferentes, que s\xf3 s\xe3o delitos perante as m\xe1s")
A.eTo=new B.e(107.55,"leis.")
A.ezP=new B.e(108.53,"Ora, quanto mais extender a esfera dos crimes?")
A.ewB=new B.e(111.88,"tanto mais se far\xe1 que sejam cometidos, porque se ver\xe3o os delitos multiplicar-se a medida que os motivos de delitos especificados pelas leis forem mais")
A.eIq=new B.e(121.06,"numerosos, sobretudo se a maioria dessas leis n\xe3o passarem de privil\xe9gios, isto \xe9, de um pequeno n\xfamero de senhores.")
A.eDK=new B.e(129.26,"Querei prevenir os crimes, fazer os leis simples e claras, fazer as amar e esteja na\xe7\xe3o inteira.")
A.f_k=new B.e(136.35,"Prontar marce para defend\xea-las, sem que a minoria de que falamos se preocupe constantemente indestru\xed-las.")
A.eSD=new B.e(143.39,"N\xe3o favore\xe7am elas nenhuma classe particular.")
A.ewa=new B.e(146.85,"Protejam igualmente cada membro da sociedade, receias o cidad\xe3o e tremas somente diante delas.")
A.eHk=new B.e(154.71,"O temor que as leis inspiram \xe9 salutar.")
A.eGY=new B.e(157.87,"O temor que os homens inspiram \xe9 uma fonte funesta de crimes.")
A.eCN=new B.e(162.51,"Os homens escravos s\xe3o sempre mais debochados, mais covards, mais cru\xe9is do que os homens livres.")
A.exY=new B.e(169.45,"Estes investigam as ci\xeancias, ocupam-se com os interesses da na\xe7\xe3o.")
A.eMr=new B.e(174.43,"Vem os objetos sobre um ponto de vista elevado e fazem grandes coisas.")
A.f_K=new B.e(179.43,"Mas os escravos, satisfeitos com os prazeres do momento, procuram no ru\xeddo do deboche uma distra\xe7\xe3o para o aniquilamento em que se vem mergulhados.")
A.eZl=new B.e(189.32,"Toda sua vida est\xe1 cercada de incertezas, e como para eles, os delitos n\xe3o est\xe3o determinados, n\xe3o sabem quais ser\xe3o suas consequ\xeancias, e isso empresta nova")
A.eSh=new B.e(199.96,"for\xe7a a paix\xe3o que os leva a pratic\xe1-los.")
A.eM7=new B.e(202.94,"N\xe3o povo que o clima torne endolente, a incerteza das leis entretenha aumenta a ina\xe7\xe3o e a estupidez.")
A.erA=new B.e(210.56,"Numa na\xe7\xe3o voluptuosa, mais ativa, as leis incertas fazem que a atividade dos cidad\xe3os se limite a pequenas cabalas e intrigas, surdas que semeiam a desconfian\xe7a.")
A.eRM=new B.e(223.45,"Ent\xe3o, o homem mais prudente \xe9 aquele que sabe melhor de simular e trair.")
A.ezp=new B.e(229.07,"N\xe3o povo forte, corajoso, a incerteza das leis \xe9 for\xe7ada por fim e substituir-se por uma legisla\xe7\xe3o precisa.")
A.eKr=new B.e(237.79,"Isso, por\xe9m, s\xf3 acontece depois de revolu\xe7\xf5es frequentes que conduziram esse povo alternativamente da liberdade \xe0 escravid\xe3o e da escravid\xe3o \xe0 liberdade.")
A.esG=new B.e(249.73,"Quereis prevenir os crimes?")
A.eyX=new B.e(251.85,"Marcha a liberdade acompanhada das luzes.")
A.ezH=new B.e(255.13,"Se as ci\xeancias produzem alguns males, \xe9 quando est\xe3o pouco difundidas, mas a medida que se estendem, as vantagens que trazem se tornam maiores.")
A.eUP=new B.e(265.31,"O impostor ouzado, que n\xe3o pode ser um homem vulgar, faz se adorar por um povo ignorante e s\xf3 \xe9 o objeto de desprezo para uma")
A.ex1=new B.e(273.79,"na\xe7\xe3o esclarecida.")
A.eM6=new B.e(275.34,"O homem instru\xeddo sabe comparar os objetos, consider\xe1-los sob diversos pontos de vista e modificar os pr\xf3prios sentimentos pelos dos outros, porque v\xea nos seus")
A.eGt=new B.e(286,"semelhantes os mesmos desejos e as mesmas avers\xf5es que agem sobre o seu cora\xe7\xe3o.")
A.eRA=new B.e(291.88,"se prodigalizar desluzes ao povo, a ignor\xe2ncia cal\xfania desaparecer\xe3o diante delas.")
A.eKg=new B.e(298.78,"A autoridade injusta tremera, s\xf3 as leis permanecer\xe3o inabal\xe1veis, todo poderosas, e o homem esclarecido amar\xe1 uma constitui\xe7\xe3o cujas vantagens s\xe3o evidentes,")
A.eRJ=new B.e(311.1,"uma vez conhecidos dispositivos e que d\xe1 base s\xf3lidas a seguran\xe7a p\xfablica.")
A.eKu=new B.e(317.16,"Poder\xe1 ele lamentar essa in\xfatil part\xedcula de liberdade de que se privou se acomparar com a soma de todas as outras liberdades que os seus concidad\xe3os")
A.eUD=new B.e(327.64,"li sacrificaram e se pensar que, sem as leis, estes \xfaltimos poderiam armar-se e unir-se contra ele?")
A.euR=new B.e(335.72,"Dotado de uma alma sens\xedvel, verifica-se que, sob boas leis, o homem s\xf3 perdeu a funesta liberdade de praticar o mal, for\xe7ado a bem-de")
A.eQX=new B.e(346.24,"-zero trono e o soberano que s\xf3 ocupa para proteger.")
A.eUn=new B.e(350.38,"N\xe3o \xe9 verdade que a ci\xeancia sejam nocivas \xe0 humanidade.")
A.eSm=new B.e(354.66,"Se \xe0s vezes deram mal resultados, \xe9 que o mal era inevit\xe1vel.")
A.eWh=new B.e(359.54,"Multiplicando se os homens sobre a superf\xedcie da Terra, viram-se na Serra Guerra, algumas artes grosseiras e as primeiras leis, que n\xe3o eram se n\xe3o")
A.eZZ=new B.e(369.24,"conven\xe7\xf5es moment\xe2neas e que pereciam com a necessidade passageira que as produzia.")
A.euX=new B.e(375.4,"Foi ent\xe3o que a filosofia come\xe7ou a aparecer.")
A.eK0=new B.e(378.52,"Se os primeiros princ\xedpios foram pouco numerosos e sabiamente escolhidos, porque a prigissa e a pouca sagacidade dos primeiros homens, os preservam de muitos erros.")
A.esA=new B.e(389.78,"Mais multiplicadas \xe0s necessidades, juntamente com a esp\xe9cie humana, foram necess\xe1rias impress\xf5es mais fortes e mais dur\xe1veis para impedir as voltas frequentes e cada dia mais")
A.eCG=new B.e(401.44,"funestas ao estado selvagem.")
A.eAB=new B.e(403.64,"Foram pois um grande bem para a humanidade, digo um grande bem sobre o aspecto pol\xedtico, os primeiros erros religiosos que povoaram o universo de falsas")
A.ew7=new B.e(414.18,"divindades e que inventaram o mundo invis\xedvel de esp\xedritos encarregados de governar a Terra.")
A.eYD=new B.e(420.74,"Foram bem feitores do g\xeanero humano, esses homens audaciosos que usaram enganar seus semelhantes para servilos e que arrastaram a ignor\xe2ncia temerosa ao p\xe9 dos altares.")
A.eNr=new B.e(432.75,"apresentando aos homens objetos fora do alcance dos sentidos, interessaram-nos na investiga\xe7\xe3o desses objetos, que fugiam de antes deles a medida que os julgavam mais")
A.eqX=new B.e(443.93,"pr\xf3ximos, for\xe7aram-nos a respeitar o que n\xe3o conheciam bem e souberam concentrar para, se fim, que os impressionava fortemente, Todas as paix\xf5es que usam agitavam,")
A.eZJ=new B.e(456.16,"tal foi a sorte de todas as na\xe7\xf5es que se formaram da reuni\xe3o de diferentes povoa\xe7\xf5es selvagens.")
A.eAN=new B.e(462.52,"Foi a \xe9poca da forma\xe7\xe3o das grandes sociedades, e as ideias religiosas foram sem d\xfavida o \xfanico la\xe7o que pode obrigar os homens a viverem constantemente")
A.eLQ=new B.e(472.76,"sobre leis.")
A.esX=new B.e(474.01,"N\xe3o falo desse povo que Deus escolheu.")
A.eM0=new B.e(476.69,"Os milagres mais extraordin\xe1rios e os favores mais assinalados que o c\xe9u lhe prodigalizou substituiram a pol\xedtica humana.")
A.eDM=new B.e(484.93,"Mas como os erros podem subdividir-se ao infinito, as falsas ci\xeancias que tais erros produziram fizeram dos homens uma multid\xe3o fan\xe1tica de segos, perdidos no")
A.eZK=new B.e(496.05,"labirinto em que se encerraram e prestes achocar-se a cada passo.")
A.f21=new B.e(501.08,"Ent\xe3o, alguns fil\xf3sofos sens\xedveis lamentaram o antigo estado selvagem e foi nessa primeira \xe9poca que os conhecimentos ou antes, as opini\xf5es, tornaram-se funestros a humanidade.")
A.eTQ=new B.e(514.5,"Pode considerar-se como uma \xe9poca mais ou menos semelhante o momento terr\xedvel em que \xe9 preciso passar do erro \xe0 verdade, das trevas \xe0 luz.")
A.eBn=new B.e(524.88,"O choque terr\xedvel dos preconceitos \xfateis \xe9 um pequeno n\xfamero de homens poderosos contra as verdades vantajosas para multid\xe3o fraca e a fermenta\xe7\xe3o de todas as")
A.eNQ=new B.e(535.96,"paix\xf5es sublevadas causam males infinitos aos infelizes humanos.")
A.eEc=new B.e(541.07,"Percorrendo a hist\xf3ria, cujos principais acontecimentos, ap\xf3s certos intervalos, se reproduzem quase sempre, detenhamos-nos na passagem perigosa, mais indispens\xe1vel,")
A.ezJ=new B.e(553.51,"da ignor\xe2ncia \xe0 filosofia, e portanto, da escravid\xe3o \xe0 liberdade.")
A.eXL=new B.e(559.13,"E veremos quantas vezes...")
A.eHO=new B.e(560.99,"Uma gera\xe7\xe3o inteira \xe9 sacrificada a felicidade da que deve suceder-lhe.")
A.eYr=new B.e(566.05,"Quando por\xe9m, a calma est\xe1 restabelescida, quando j\xe1 est\xe1 extinto em s\xeandico, as flamas purificaram a na\xe7\xe3o, livrando a dos males que alprimiam, a verdade que")
A.eH6=new B.e(576.97,"primeiro se arrastava com lente d\xe3o, precipito os passos, senta-se nos tronos ao lado dos marcas e, por fim, nas asembleias das na\xe7\xf5es, sobretudo nas")
A.erJ=new B.e(587.67,"rep\xfablicas, obt\xe9m culto e autares, poder-se acreditar, ent\xe3o, que as luzes que esclarecem a multid\xe3o s\xe3o mais perigosas do que as trevas.")
A.eFo=new B.e(598.19,"E que fil\xf3sofo se persuadir\xe1 de que o conhecimento exato das rela\xe7\xf5es que unem os objetos entre si possa ser funn\xe9sseto a humanidade?")
A.euq=new B.e(606.6,"Se o semisabeire \xe9 mais perigoso do que a ignor\xe2ncia cega, porque aos males que produz a ignor\xe2ncia acrescenta endos erros inumer\xe1veis que resultam inevitablemente de")
A.f11=new B.e(617.74,"uma vis\xe3o limitada a quem dos limites da verdade, sem d\xfavida o d\xe3o mais precioso que...")
A.f1G=new B.e(624.16,"Que um soberano pode considera a na\xe7\xe3o e, assim mesmo, \xe9 confiar o dep\xf3sito sagrado das leis a um homem esclarecido.")
A.eOi=new B.e(632.02,"Acustumado a ver a verdade sem temela, acima dessa necessidade geral do sufragem p\xfablicos, necessidade que nunca est\xe1 satisfeita e que t\xe3o frequentemente faz sucumbir a")
A.eBY=new B.e(643.3,"virtude, abituado a tudo considerar sobre os pontos de vista mais elevados, ele v\xea a na\xe7\xe3o como uma fam\xedlia, os seus considerad\xe3os como irm\xe3os, e a")
A.eS6=new B.e(653.24,"descanada T\xe2ncia que separa os grandes do povo, ele parece tanto menor quanto o sabe envolver com olhar maior massa de homens.")
A.eDm=new B.e(660.96,"O s\xe1bio tem necessidades interesses que o v\xfago desconhece.")
A.eA6=new B.e(664.98,"\xc9 para ele uma necessidade n\xe3o desmentir.")
A.eMK=new B.e(667.88,"Em sua conduta p\xfablica, os princ\xedpios que estabeleceu nos seus escritos e o h\xe1bito que adquiriu de amar a verdade por si mesma.")
A.f0E=new B.e(676.14,"Tais homens fariam a felicidade de uma na\xe7\xe3o, mas para tornar essa felicidade dur\xe1vel \xe9 preciso que boas leis aumentem de tal f\xf3rmulo n\xfamero do s\xe1bios")
A.eHU=new B.e(686.16,"que quase j\xe1 n\xe3o seja poss\xedvel fazer uma escolher r\xf4nia.")
A.eRl=new B.e(690.04,"Outro meio de prevenir os delitos \xe9 afastar do santu\xe1rio das leis a pr\xf3pria sombra da corrup\xe7\xe3o, interessando os magistrados em conservarem toda a sua pureza")
A.er6=new B.e(700.94,"o dep\xf3sito que a na\xe7\xe3o lhes confia.")
A.eCR=new B.e(703.9,"Quanto mais numerosos forem os tribunais, tanto menos se poder\xe1 temer que violem as leis, porque entre v\xe1rios homens que se observam mutuamente, a vantagem de")
A.ezX=new B.e(714.66,"aumentar a autoridade comum \xe9 tanto menor quanto menor a parcela de autoridade de cada um, e muito pouco consider\xe1vel para contrabalan\xe7ar os perigos da empresa.")
A.eun=new B.e(725.34,"Se o soberano d\xe1 muito aparato, pompa e autoridade, a magistratura, se ao mesmo tempo fecha todo acesso aos lamentos justos ou mal fundados do fraco")
A.euv=new B.e(736.52,"que se julgo oprimido, se acostuma os s\xfaditos a temperos magistrados mais do que as leis, aumentar\xe1 sem d\xfavida o poder dos ju\xedzes, mas somente a")
A.eK6=new B.e(747.26,"custa da seguran\xe7a p\xfablica e particular.")
A.eF_=new B.e(750.51,"podem ainda prevenir seus crimes, recompensando a virtude, e pode se observar que as leis atuais de todas as na\xe7\xf5es guardam a esse respeito um profundo")
A.eSQ=new B.e(761.09,"sil\xeancio.")
A.eZG=new B.e(762.29,"Se os pr\xeamios propostos pelas academias, aos autores das descobertas \xfateis, alargaram os conhecimentos e aumentaram um n\xfamero dos bons livros, imag\xednice que recompensas concedidas por")
A.etD=new B.e(775.23,"um monarca bem-feitor n\xe3o multiplicariam tamb\xe9m as a\xe7\xf5es virtuosas.")
A.ewU=new B.e(780.16,"A moeda da honra, distribu\xedda com sabedoria, jamais se esgota e produz sempre bons frutos.")
A.eUU=new B.e(787.34,"Afim, o meio mais seguro, mas ao mesmo tempo, mais dif\xedcil de tornar os homens menos inclinados a praticar o mal \xe9 a perfei\xe7oar a a")
A.eLD=new B.e(796,"educa\xe7\xe3o.")
A.eQ2=new B.e(797.18,"O assunto \xe9 vasto demais para entrar nos limites que me prescrevi.")
A.f1k=new B.e(801.26,"ouso por\xe9m dizer que est\xe1 t\xe3o estreitamente ligado com a natureza do governo, que ser\xe1 apenas um campo est\xe9reo e cultivado somente por um pequeno n\xfamero")
A.eTB=new B.e(811.42,"de s\xe1bios, at\xe9 chegarem os s\xe9culos ainda distantes, em que as leis n\xe3o ter\xe3o outro fim se n\xe3o a felicidade.")
A.eI7=new B.e(819.26,"P\xfablica.")
A.esI=new B.e(820.84,"Um grande homem que esclarece os seus semelhantes e que, apurestes perseguido, desenvolveu as m\xe1ximas principais de uma educa\xe7\xe3o verdadeiramente \xfatil.")
A.eVP=new B.e(831.18,"Fez ver que ela consistia bem menos na multid\xe3o confusa dos objetos que se apresentam as crian\xe7as do que na escolha e na precis\xe3o com as")
A.eMo=new B.e(841.64,"quais se lhes exp\xf5em.")
A.euD=new B.e(843.52,"Provoque \xe9 preciso substituir as c\xf3pias pelos originais nos fen\xf4menos morais ou f\xedsicos que o acaso ou habilidade do mestre oferece ao esp\xedrito do aluno.")
A.esd=new B.e(854.59,"Em sino a conduzir as crian\xe7as \xe0 virtude, peristrada a f\xe1cil do sentimento, a fastalas do mal pela for\xe7a invenc\xedvel de necessidade e dos inconvenientes que")
A.eVA=new B.e(866.25,"seguem a ma\xe7\xe3o.")
A.eGu=new B.e(868.01,"Demostrou que o m\xe9todo incerto da autoridade imperiosa deveria ser abandonado, pois s\xf3 produz uma obedi\xeancia hip\xf3crita e passageira.")
A.cd8=w([A.eZ8,A.eB2,A.eCn,A.eMM,A.eUF,A.eX3,A.ePt,A.eFp,A.eXr,A.etk,A.eSF,A.f12,A.eB7,A.eH_,A.eTo,A.ezP,A.ewB,A.eIq,A.eDK,A.f_k,A.eSD,A.ewa,A.eHk,A.eGY,A.eCN,A.exY,A.eMr,A.f_K,A.eZl,A.eSh,A.eM7,A.erA,A.eRM,A.ezp,A.eKr,A.esG,A.eyX,A.ezH,A.eUP,A.ex1,A.eM6,A.eGt,A.eRA,A.eKg,A.eRJ,A.eKu,A.eUD,A.euR,A.eQX,A.eUn,A.eSm,A.eWh,A.eZZ,A.euX,A.eK0,A.esA,A.eCG,A.eAB,A.ew7,A.eYD,A.eNr,A.eqX,A.eZJ,A.eAN,A.eLQ,A.esX,A.eM0,A.eDM,A.eZK,A.f21,A.eTQ,A.eBn,A.eNQ,A.eEc,A.ezJ,A.eXL,A.eHO,A.eYr,A.eH6,A.erJ,A.eFo,A.euq,A.f11,A.f1G,A.eOi,A.eBY,A.eS6,A.eDm,A.eA6,A.eMK,A.f0E,A.eHU,A.eRl,A.er6,A.eCR,A.ezX,A.eun,A.euv,A.eK6,A.eF_,A.eSQ,A.eZG,A.etD,A.ewU,A.eUU,A.eLD,A.eQ2,A.f1k,A.eTB,A.eI7,A.esI,A.eVP,A.eMo,A.euD,A.esd,A.eVA,A.eGu],x.v)
A.ew8=new B.e(0,"Detudo o que acaba de ser exposto pode deduzir-se um teorema geral util\xedssimo, mas conforme ao uso, que \xe9 o legislador ordin\xe1rio das na\xe7\xf5es.")
A.eY9=new B.e(10.76,"\xc9 que, para n\xe3o ser um ato de viol\xeancia contra o cidad\xe3o, a pena deve ser essencialmente p\xfablica, pronta, necess\xe1ria, a menor das penas aplic\xe1veis nas")
A.eHX=new B.e(21.04,"circunst\xe2ncias dadas, proporcionada ao delito e determinada pela lei.")
A.cfb=w([A.ew8,A.eY9,A.eHX],x.v)
A.eE4=new B.e(0,"Respostas \xe0s notas e observa\xe7\xf5es de um fr\xe1gio dominicano sobre o livro dos delitos e das penas.")
A.eZD=new B.e(7.48,"Essas notas e observa\xe7\xf5es n\xe3o passam de uma cole\xe7\xe3o de inj\xfarias contra o autor do livro, dos delitos e das penas, que \xe9 chamado fan\xe1tico, impostor,")
A.eGF=new B.e(18.16,"escritor, falso e perigoso, sat\xedrico desenfreado, ser do tordo p\xfablico, \xe9 acusado de destilar o feo mais amargo, de juntar a contradi\xe7\xf5es vergonhosas,")
A.eUV=new B.e(30.4,"os tra\xe7os p\xe9rfidos e ocultos da dissimula\xe7\xe3o e de ser obscuro por perversidade.")
A.eRs=new B.e(37,"O cr\xedtico pode estar certo de que n\xe3o responderia as personalidades.")
A.eyH=new B.e(41.88,"Representa ele o meu livro como uma obra horr\xedvel, virulenta e de uma licen\xe7a venenosa, infame, impia.")
A.eFG=new B.e(50.14,"encontra nele blasf\xeamias impudentes, insolentes ironias, pilheres indecentes, sutilesas perigosas, motejos escandalosos, cal\xfanias grosseiras.")
A.eGA=new B.e(61.92,"A religi\xe3o e o respeito devido aos soberanos s\xe3o pretexto para duas das mais graves acusa\xe7\xf5es que se acham nessas notas e observa\xe7\xf5es.")
A.eVS=new B.e(71.34,"Ser\xe3o estas as \xfanicas as quais me julgaria e obrigado a responder.")
A.eGK=new B.e(75.76,"Comecemos pela primeira.")
A.eYM=new B.e(78.09,"a acusa\xe7\xe3o de impiedade.")
A.ezD=new B.e(80.71,"1.")
A.f0t=new B.e(81.41,"O autor do livro dos delitos e das penas n\xe3o conhece essa justi\xe7a que tem origem no legislador eterno, que tudo veio prever.")
A.ew0=new B.e(90.63,"Eis mais ou menos o psilogismo do autor das notas.")
A.f0M=new B.e(93.89,"O autor do livro dos delitos n\xe3o aprova que a interpreta\xe7\xe3o da lei dependa da vontade e do capricho de um juiz.")
A.ezn=new B.e(101.64,"Ora, aquele que n\xe3o quer confiar a interpreta\xe7\xe3o da lei \xe0 vontade e aos caprichos de um juiz n\xe3o crena uma justi\xe7a emanada de Deus.")
A.f0A=new B.e(110.88,"O autor n\xe3o admibe depois uma justi\xe7a puramente divina.")
A.ex_=new B.e(115.26,"2.")
A.eKs=new B.e(116.38,"Segundo o autor do livro dos delitos e das penas, a Escritura Santa s\xf3 cont\xe9m posturas.")
A.eDw=new B.e(122.64,"Em toda obra dos delitos e das penas, s\xf3 se trata da Escritura Santa uma \xfanica vez.")
A.evE=new B.e(128.48,"\xc9 quando a prop\xf3sito dos erros religiosos no cap\xedtulo 41.")
A.eMV=new B.e(133.2,"Eu disse que n\xe3o falava desse povo eleito de Deus, para o qual os milagres mais extraordin\xe1rios e as gra\xe7as mais acinaladas substituiram a pol\xedtica humana.")
A.eTp=new B.e(143.88,"3.")
A.eEI=new B.e(144.81,"Toda a gente sensata encontrou no autor do livro dos delitos e das penas, um inimigo do cristianismo, uma homem e um mal-fil\xf3zofo.")
A.eOx=new B.e(154.03,"Pouco me importa parecer ao meu cr\xedtico, bom ou mal-fil\xf3zofo.")
A.exv=new B.e(158.53,"Os que me conhecem asseguram que n\xe3o sou uma homem.")
A.eQV=new B.e(162.12,"Serem t\xe3o inimigo do cristianismo quando insisto para que a tranquilidade dos templos seja segurada sobre a prote\xe7\xe3o do governo, e quando digo ao falar da")
A.eto=new B.e(171.7,"sorte das grandes verdades, que a revela\xe7\xe3o \xe9 a \xfanica que se conservou em sua pureza, em meio as nuvens tenebrosas com que o erro envolver")
A.eVx=new B.e(180.76,"o universo durante tantos s\xe9culos.")
A.eu2=new B.e(183.36,"Quatro.")
A.eAv=new B.e(184.42,"O autor do livro dos delitos e das penas fala da religi\xe3o como se se tratasse de uma simples m\xe1xima pol\xedtica.")
A.exJ=new B.e(191.58,"O autor do livro dos delitos e das penas chama a religi\xe3o um don sagrado do c\xe9u.")
A.eZV=new B.e(197.48,"Ser\xe1 prov\xe1vel que ele trate como simples m\xe1xima pol\xedtica o que ele parece um don sagrado do c\xe9u?")
A.eJE=new B.e(204.02,"5.")
A.eDy=new B.e(205.02,"O autor \xe9 inimigo declarado do ser supremo.")
A.er1=new B.e(208.16,"Pesso de todo meu cora\xe7\xe3o que esse ser supremo perdoe a todos os que me ofendem.")
A.eLC=new B.e(213.54,"6.")
A.ex3=new B.e(214.38,"Se o cristianismo causou algumas desgra\xe7as e alguns mortic\xedneos, eles ageram e silenciam sobre os bens e as vantagens que a luz do Evangelho espalhou sobre")
A.ezq=new B.e(224.18,"todo o g\xeanero humano.")
A.eDl=new B.e(225.9,"N\xe3o se encontrar\xe1 um \xfanico lugar no meu livro que fa\xe7a mens\xe3o aos males causados pelo Evangelho.")
A.eLB=new B.e(232.16,"N\xe3o se tem mesmo um sofato que com isso se relacione.")
A.eIc=new B.e(236.18,"Sete.")
A.erH=new B.e(237.47,"O autor profere uma blasf\xeamia contra os ministros da religi\xe3o ao dizer que suas m\xe3os sujaram-se de sangue humano.")
A.eyg=new B.e(245.88,"Todos os que escreveram a hist\xf3ria deixe Carlos Magno, 24 at\xe9 o t\xe3o grande, 25, e mesmo depois desse pr\xedncipe, preferiram muitas vezes a mesma blasf\xeamia.")
A.etu=new B.e(258.22,"Ignorar-se a que durante tr\xeas s\xe9culos o clero, os abades e bispos n\xe3o tiveram escrupulo algum em marchar para a guerra.")
A.eLI=new B.e(266.76,"E n\xe3o ser\xe1 o caso de dizer, sem blasfemar, que os eclesiasicos que se achavam no meio das batalhas e que participaram da carnaficina, Sujavam as")
A.eMS=new B.e(276.03,"m\xe3os de sangue humano?")
A.eWK=new B.e(278.04,"8.")
A.exc=new B.e(278.98,"Os prelados da igreja cat\xf3lica, t\xe3o recomend\xe1veis por sua do sura e sua humanidade, passam no livro dos delitos e das penas, por ser os autores")
A.eU8=new B.e(288.62,"de suplicios t\xe3o barbaros quanto in\xfateis.")
A.eQ8=new B.e(291.86,"N\xe3o tenho culpa de ser obrigado a repetir mais de uma vez a mesma coisa.")
A.eOY=new B.e(296.46,"N\xe3o se citar\xe1 na minha obra uma s\xf3 frase que diga que os prelados inventaram suplicios.")
A.f1p=new B.e(302.17,"9.")
A.eW3=new B.e(303.31,"A heresia n\xe3o pode chamar-se crime de lesama gestade divina, segundo o autor do livro dos delitos e das penas.")
A.eOP=new B.e(311.07,"N\xe3o h\xe1 em todo o meu livro uma palavra que possa dar lugar a tal imputa\xe7\xe3o.")
A.eR6=new B.e(316.23,"prop\xf3s me apenas tratar dos delitos e das penas e n\xe3o dos pecados.")
A.eKh=new B.e(321.15,"Eu disse, falando do crime de Lesama de Estado, que somente a ignor\xe2ncia e a tirania que confundem as palavras e as ideias mais claras, podem")
A.erm=new B.e(330.39,"chamar por esse nome e punir como tais, com o \xfaltimo suplicio, delitos de natureza diferente.")
A.eFe=new B.e(337.39,"O cr\xedtico talvez ignore quanto se abusa da palavra lesa magestade nos tempos de tirania e de ignor\xe2ncia, aplicando-a a delitos de g\xeanero enteramente diverso,")
A.eBW=new B.e(348.31,"pois n\xe3o conduziam imediatamente a destrui\xe7\xe3o da sociedade.")
A.eKe=new B.e(352.27,"Consulte a lei dos imperadores graciano, 26, Valentiniano, 27 e Teod\xf3zio, 28.")
A.eNs=new B.e(359.99,"Observe como s\xe3o considerados criminosos de Les Amagestade aqueles que usam duvidar da bondade da escolha do imperador, quando este conferiria algum emprego.")
A.eCj=new B.e(370.51,"Uma outra lei de Valentinano, de Teod\xf3zio e de Arcasio, 29, ensinar-lhe a que os moedeiros falsos tamb\xe9m eram criminosos de Lesama Gestade.")
A.eZN=new B.e(381.39,"Era preciso um decreto do Senado para livrar da acusa\xe7\xe3o de Lesama Gestade aquele que tivesse fundido est\xe1tua dos imperadores, embora velhas e mutiladas.")
A.eSa=new B.e(391.8,"Somente depois de um editor dos imperadores, Severo, 30 e Antonino, \xe9 que se deixou de intentar a a\xe7\xe3o de L\xe9sa Magestade contra os que vendiam")
A.eNf=new B.e(400.92,"as est\xe1tos dos imperadores.")
A.eCU=new B.e(402.98,"E esses pr\xedncipes baixaram um decreto que proibia persegui\xe7\xe3o por esse crime daqueles que a caso tivessem lan\xe7ado uma pedra contra a est\xe1tua de um imperador.")
A.eSG=new B.e(413.1,"Domingciano, 31, condenou a morte uma dama romana por se ter despido diante de sua est\xe1tua.")
A.euh=new B.e(419.94,"Tib\xe9rio, 32, mandou matar como criminoso de Lesama Gestade, um cidad\xe3o que vendeu uma casa em que se achava est\xe1tua do imperador.")
A.eAt=new B.e(429.27,"Em s\xe9culos menos distantes do nosso, ver\xe1 Henrique VIII, 33, abusar de tal modo das leis que fez perecer por um supli\xe7o infame, o duque de")
A.eUs=new B.e(439.31,"Norfolk, sob pretesto de crime de Lesama Gestade, porque ele juntar as armas da Inglaterra, \xe0s de sua fam\xedlia.")
A.esL=new B.e(446.83,"Esse monarca chegou a declarar culpado do mesmo crime, Quem quer que eu usasse prever a morte do pr\xedncipe?")
A.eBp=new B.e(453.65,"Da\xed resultou que, na sua \xfaltima moleste, os seus m\xe9dicos recusaram a divertilo do perigo em que se achava.")
A.eO2=new B.e(460.59,"10.")
A.exE=new B.e(461.55,"Segundo o autor do livro dos delitos e das penas, os heredis anatematizados pela igreja e proscritos pelos pr\xedncipes s\xe3o v\xedtimas de uma palavra.")
A.eK9=new B.e(471.8,"Todas essas interpreta\xe7\xf5es s\xe3o for\xe7adas.")
A.exB=new B.e(474.8,"Limitem-me a falar do crime de Lesama Gestade Humana, e a palavra Lesama Gestade serviu muitas vezes de pretexta a tirania, sobretudo ao tempo dos")
A.eL1=new B.e(484.98,"imperadores romanos.")
A.eEv=new B.e(486.68,"Toda a\xe7\xe3o que tivesse a desgra\xe7a de desagradar-les, tornava-se logo um crime de Lesama Gestade.")
A.eS7=new B.e(493.3,"Suet\xf4nio 34 diz que o crime de Lesama Gestade era o del\xedto dos que n\xe3o tinham cometido o del\xedto algum.")
A.eMU=new B.e(500.79,"Se eu disse que a ignor\xe2ncia tirania deram esse nome a delitos de natureza diferente e tornaram os homens v\xedtimas de uma palavra, n\xe3o fiz-se")
A.eNJ=new B.e(510.19,"n\xe3o falar segundo a hist\xf3ria.")
A.eVZ=new B.e(512.55,"11 N\xe3o ser\xe1 o morrivel blasf\xeamia sustentar com o autor do livro dos delitos e das penas, que a eloqu\xeancia, a declama\xe7\xe3o e as mais sublims")
A.eU_=new B.e(522.93,"verdades s\xe3o um freio demasiado fraco para reter por muito tempo as paix\xf5es humanas?")
A.evD=new B.e(529.33,"N\xe3o penso que a acusa\xe7\xe3o e f\xeamea recaia sobre o que eu disse da eloqu\xeancia e da declama\xe7\xe3o.")
A.eBJ=new B.e(535.66,"O acusador que este certo referir se a insufici\xeancia que eu atribu o as mais sublims verdades.")
A.eFE=new B.e(543.44,"Pergunte-lhe-se julga que na It\xe1lia se conhecem essas sublims verdades, isto \xe9, as da f\xe9, sem d\xfavida responder-me-\xe1 que sim, mas serviram")
A.eM5=new B.e(553.78,"-tais verdades de freio as paix\xf5es humanas na It\xe1lia.")
A.eD1=new B.e(557.59,"Todos os oradores sacros, todos os ju\xedzes, todos os homens, numa palavra, assegurar-me a um contr\xe1rio.")
A.ezl=new B.e(564.97,"\xc9 um fato, pois, que as sublims verdade s\xe3o, para as paix\xf5es humanas, um freio que as n\xe3o-refreia, ou que logo se parte.")
A.f0z=new B.e(573.91,"E enquanto o ver num pa\xeds cat\xf3lico, ju\xedzes criminosos, pris\xf5es e castigos, estar\xe1 aprovada a insufici\xeancia das sublims verdadeis.")
A.f0D=new B.e(583.51,"12.")
A.ewq=new B.e(584.44,"O autor do livro, dos delitos e das penas escreve imposturas sacr\xedlegas contra a Inquisi\xe7\xe3o.")
A.exX=new B.e(591.06,"Meu livro n\xe3o faz nenhuma mens\xe3o, nem direta, nem direta, da Inquisi\xe7\xe3o.")
A.eLN=new B.e(596.48,"Pergunto por\xe9m ao meu acusador, se lhe parece bem conforme ao esp\xedrito da igreja a condena\xe7\xe3o de homens amorte nas fogueiras.")
A.eXP=new B.e(605.23,"N\xe3o \xe9 doceio mesmo de Roma, sob os olhos do vig\xe1rio de Jesus Cristo, na capital da religi\xe3o cat\xf3lica que se cumprem hoje para com protestantes")
A.eLR=new B.e(615.69,"de qualquer na\xe7\xe3o todos os deveres de humanidade e hospitalidade?")
A.eN8=new B.e(620.67,"Os \xfaltimos papas e sobretudo o atual receberam e recebem com a maior bondade os ingleses, os holandeses e os rusos.")
A.eTi=new B.e(630.15,"Esses povos, de seitas e religi\xf5es diferentes, t\xeam em Roma toda liberdade pass\xedvel e ningu\xe9m est\xe1 mais certo do que eles de Gosa Aralida prote\xe7\xe3o das")
A.etr=new B.e(641.65,"leis e do governo.")
A.ezt=new B.e(643.39,"13.")
A.f0U=new B.e(644.49,"O autor do livro dos delitos e das penas representa sob cores odiosas, as ordens religiosas e sobretudo os frades.")
A.eKE=new B.e(654.22,"Seria dif\xedcil citar um s\xf3 lugar do meu livro que fa\xe7a a mens\xe3o de ordens religiosas ou de frades, a menos que se interprete arbitrariamente o")
A.eFR=new B.e(664.52,"cap\xedtulo em que falo da ociosidade.")
A.eZR=new B.e(667.42,"14.")
A.eKm=new B.e(668.51,"O autor do livro dos delitos e das penas \xe9 um desses escritores \xedmpios para os quais os eclesi\xe1sticos n\xe3o passam de charlat\xe3s, os monarcas de")
A.ezO=new B.e(678.55,"tiranos, os santos de fan\xe1ticos, a religi\xe3o de impostura e que nem mesmo respeitam a majestade do criador contra o qual vomitam blasf\xeamias e de ondas.")
A.eO3=new B.e(690.73,"Passemos as acusa\xe7\xf5es de sedi\xe7\xe3o.")
A.eKj=new B.e(693.15,"2.")
A.eH9=new B.e(693.93,"Acusa\xe7\xf5es de sedi\xe7\xe3o I.")
A.eAJ=new B.e(696.11,"Ao autor do livro dos delitos e das penas, considera todos os pr\xedncipes e todos os soberanos do s\xe9culo, como tiranos cru\xe9is.")
A.eVU=new B.e(704.83,"Sou uma vez falei no meu livro dos soberanos e dos pr\xedncipes que reenam atualmente na Europa.")
A.eOF=new B.e(710.41,"E \xe9 isso que digo, feliz o g\xeanero humano, se pela primeira vez receber-se leis, hoje que vemos elevados nos tronos da Europa, etc.")
A.eWV=new B.e(720.87,"Ver o fim do cap\xedtulo 16.")
A.eqW=new B.e(723.03,"2.")
A.esS=new B.e(724.19,"Abre a\xe7as n\xe3o podem deixar espantar a confian\xe7a e a liberdade com que o autor do livro dos delitos e das penas se volta furioso contra")
A.eME=new B.e(732.49,"o soberano e os eclesiascicos.")
A.eIS=new B.e(734.91,"A confian\xe7a e a liberdade n\xe3o s\xe3o mal, que ambula de simpliciter, ambula de confid\xeancia, que outem de prava-te via suas manifestos h\xe9riti.")
A.eJS=new B.e(744.87,"35.")
A.eAW=new B.e(746.15,"Aprovei no s\xfadito certo esp\xedrito de independ\xeancia foi na medida que se submetecem as leis e fossem respeitosos para com os primeiros magistrados.")
A.eUp=new B.e(755.83,"desejo mesmo que os homens n\xe3o tendo que temer a escravid\xe3o, mas, usando de sua liberdade sobre a prote\xe7\xe3o das leis, se tornam soldados intr\xe9pidos, defensores")
A.f1H=new B.e(767.23,"da patria e do trono, se dad\xe3os virtuosos e magistrados incorrupt\xedveis, que levem ao p\xe9 do trono os tributos e o amor de todas as ordens")
A.ePd=new B.e(778.15,"da na\xe7\xe3o, e que espalhem nas cabanas a seguran\xe7a e a esperan\xe7a de uma sorte cada vez mais doce.")
A.eJL=new B.e(785.32,"J\xe1 n\xe3o estamos no s\xe9culo de Cal\xedgula, 36, de Nero, 37, de Eliog\xe1balo, 38.")
A.eHT=new B.e(793.58,"E o cr\xedtico faz muito pouca justi\xe7a aos pr\xedncipes reinantes, acreditando que os meus princ\xedpios possam ofend\xea-los, tr\xeas.")
A.eHz=new B.e(802.41,"O autor do livro dos delitos e das penas sustenta que o interesse do particular supera-o de toda a sociedade em geral, ou dos que")
A.eJX=new B.e(811.11,"representam.")
A.eQf=new B.e(812.41,"Se houvesse t\xe3o absurdo no livro dos delitos e das penas, n\xe3o creio que o meu advers\xe1rio tivesse feito um livro de 191 p\xe1ginas para refut\xe1")
A.eQj=new B.e(822.59,"-lo.")
A.f_i=new B.e(823.19,"Quatro.")
A.eNB=new B.e(824.23,"O autor do livro dos delitos e das penas contesta ao soberano o direito de punir com a morte.")
A.eW9=new B.e(831.23,"Como n\xe3o se trata aqui, nem de religi\xe3o, nem de governo, mas somente da justesa de um racioc\xednio, meu acusador tem toda a liberdade de julgar")
A.eEm=new B.e(840.67,"o que quiser.")
A.f_c=new B.e(841.93,"Reduz o meu si logismo desta forma.")
A.eH0=new B.e(844.41,"N\xe3o se deve infligir a pena de morte, se esta n\xe3o \xe9 verdadeiramente \xfatil e necess\xe1ria, mas a pena de morte n\xe3o \xe9 necess\xe1ria nem verdadeiramente")
A.eOI=new B.e(853.53,"\xfatil, n\xe3o deve p\xf4s infligir se a pena de morte.")
A.f14=new B.e(857.34,"N\xe3o \xe9 este lugar para uma descerta\xe7\xe3o sobre os direitos do soberano.")
A.eX2=new B.e(861.94,"O cr\xedtico n\xe3o querer\xe1 certamente sustentar que se devem fligir a pena de morte, mesmo quando ela n\xe3o \xe9 verdadeiramente \xfatil nem necess\xe1ria.")
A.erQ=new B.e(871.52,"Proposta t\xe3o cruel e escandalosa, n\xe3o pode sair da boca de um crist\xe3o.")
A.eym=new B.e(876.52,"Se a segunda parte do psilogismo n\xe3o \xe9 exata, tratar se h\xe1 de um crime de lesa l\xf3gica e nunca de lesa magestade.")
A.eB5=new B.e(884.62,"podem ali\xe1s excusar se os meus pretensos erros.")
A.eKb=new B.e(888.34,"A semelh\xe3o-se eles, aqueles em que incidiram tantos crist\xe3os elosos da primitiva igreja, 39.")
A.f_0=new B.e(895.44,"A semelh\xe3o-se aqueles em que encorreram os frades da \xe9poca de Teod\xf3s e o Grande, no fim do quarto s\xe9culo.")
A.eZo=new B.e(904.47,"diz Murat\xf3rico Arenta, que no ano 389, Teod\xf3zio fez uma lei pela qual ordenava os frades que permanecessem nos conventos, porque levavam a caridade pelo pr\xf3ximo")
A.eO0=new B.e(917.33,"ao ponto de arrancar os criminosos das m\xe3os da justi\xe7a, n\xe3o querendo que se mandasse matar ningu\xe9m.")
A.eyn=new B.e(924.6,"Minha caridade n\xe3o vai t\xe3o longe e convirei de bom grado que a daquele tempo se conduzia por falsos princ\xedpios.")
A.eBh=new B.e(932.7,"Uma a\xe7\xe3o violenta contra a autoridade p\xfablica \xe9 sempre criminosa.")
A.eZe=new B.e(937.92,"Resta-me ainda duas palavras que dizer.")
A.eTq=new B.e(940.8,"Aver\xe1 no mundo uma lei que proiba dizer-se ou escrever-se que um estado pode existir e conservar a paz interna sem impregar a pena")
A.eJy=new B.e(950.38,"de morte contra qualquer culpado.")
A.ePP=new B.e(952.97,"Conta de Odor 41, livro 1, cap\xedtulo LXV, que Sampac\xe3o, Rei do Egito, fez-se admirar como modelo de dem\xeancia, porque como to as penas capitais")
A.eyk=new B.e(964.95,"nas da escravid\xe3o, e porque deu emprego feliz a sua autoridade condenando os culpados aos trabalhos p\xfablicos.")
A.f_x=new B.e(972.61,"Estrab\xe3o.")
A.eEi=new B.e(973.43,"42, livro 11, informa-nos que havia perto do c\xe1lcaso algumas na\xe7\xf5es que n\xe3o conheciam a pena de morte, mesmo quando delito merecia os maiores suplicios,")
A.eLr=new B.e(985.77,"nem me imortem e rogarem, cuanves p\xe9ssima m\xe9rito, 43.")
A.eIN=new B.e(991.12,"Essa verdade \xe9 consignada na hist\xf3ria romana, na \xe9poca da lei porcia, que pro\xedbe que se tire a vida de um cidad\xe3o romano, se a senten\xe7a")
A.eyV=new B.e(999.84,"de morte n\xe3o for revestida do consenso geral de todo o povo.")
A.eC9=new B.e(1004.1,"Tito Livio 44, fala dessa lei, Livro X X C\xe1pito L\xfanova.")
A.eHf=new B.e(1009.54,"Finalmente, o exemplo recente de um reinado de 20 anos, no mais vasto emperio do mundo, a R\xfassia, a testa ainda \xe9 essa verdade.")
A.exG=new B.e(1019.26,"A imperatriz Isabel, morta alguns anos, jurou ao subir ao trono dos quisares que n\xe3o faria morrer nenhum culpado sobre o seu reinado.")
A.eZh=new B.e(1028.82,"Essa Augusta princesa nunca deixou de cumprir o feliz compromisso que assumira, sem interromper o curso da justi\xe7a criminal e sempre prejudicar a tranquilidade por Se")
A.eHo=new B.e(1040.06,"esses fatos s\xe3o incontest\xe1veis, ser\xe1 ent\xe3o verdade dizer que um estado pode subsistir e ser feliz sem punir de morte nenhum criminoso.")
A.eta=new B.e(1049.8,"E estrato da correspond\xeancia de Becaria e de Morele sobre o livro dos delitos e das penas.")
A.eXW=new B.e(1056.3,"De Morele 45 a Becaria, Paris, fevereiro de 1766.")
A.eZs=new B.e(1063.65,"Sem ter a honra de conhecer-vos, jogo-me no direito de endere\xe7ar-vos um exemplar da tradu\xe7\xe3o que fija voce \xe0 obra, Dei-de-lite")
A.f_I=new B.e(1071.69,"e Delip\xe9ne.")
A.eN4=new B.e(1073.01,"Os homens de letra s\xe3o cosmopolitas e de todas as na\xe7\xf5es.")
A.eKa=new B.e(1077.13,"Est\xe3o ligados por la\xe7os mais estreitos do que os que unem o cidad\xe3o de um mesmo pa\xeds, os habitantes de uma mesma cidade e os membros")
A.ew5=new B.e(1085.11,"de uma mesma fam\xedlia.")
A.eS9=new B.e(1086.45,"Jogo poes poderia entrar com o vozco num com\xe9rcio de ideias e de sentimentos, que me ser\xe1 bastante agrad\xe1vel, se n\xe3o vos recusar de um entusiasmo")
A.eJq=new B.e(1095.77,"de um homem que vos estima sem conhecer-vos pessoalmente, mas que adquiriu esses sentimentos por voz na leitura do vozso excelente trabalho.")
A.ewg=new B.e(1104.75,"Foi o Senhor de Malech\xe9rbis, com quem tem a honra de conviver, que me empenhou em fazer passar vosso livro para nossa l\xedngua.")
A.eD7=new B.e(1113.25,"Eu n\xe3o tinha necessidade para tanto, desfor\xe7ar-me muito.")
A.eVL=new B.e(1117.31,"Era a minha ocupa\xe7\xe3o agrad\xe1vel tornar-me para a minha na\xe7\xe3o e para o pa\xeds em que nossa l\xedngua est\xe1 difundida.")
A.ePe=new B.e(1124.43,"o interprite e o \xf3rg\xe3o das ideias fortes e grandes e do sentimento de benevol\xeancia de que vo\xe7a obra est\xe1 cheia.")
A.f0e=new B.e(1132.49,"Parecia-me que me associaria ao bem que faziais aos homens e que poderia igualmente pretender certo reconhecimento da parte dos cora\xe7\xf5es sens\xedveis aos quais s\xe3o")
A.eyf=new B.e(1143.15,"caros os interesses da humanidade.")
A.eHx=new B.e(1145.75,"Faz hoje, oito dias que minha tradu\xe7\xe3o apareceu.")
A.eKV=new B.e(1149.2,"Eu n\xe3o quis escrevermos mais cedo, porque joguei dever esperar que pudessem instruirmos sobre a impress\xe3o causada por sua obra.")
A.eW4=new B.e(1157.04,"ou, supos, assegurar-vos, Senhor, que o exito \xe9 universal e que, al\xe9m da aten\xe7\xe3o despertada pelo livro, se formaram pelo autor sentimentos que podem lhes")
A.ez5=new B.e(1168.02,"onjiar-vos ainda mais.")
A.f0d=new B.e(1169.92,"Isto \xe9, a estima, o reconhecimento, o interesse, a amizade.")
A.eur=new B.e(1175.64,"Estou particularmente encarregado de apresentar-vos os agradecimentos e os cumprimentos do Senhor de der\xf3, 47, do Senhor Realveteos, 48, do Senhor de Buffon,")
A.evC=new B.e(1187.39,"49, j\xe1 conversamos muito com o Senhor de Der\xf3 sobre a obra, que \xe9 bem capaz de por fogo a uma cabe\xe7a t\xe3o quente como \xe9")
A.eDs=new B.e(1195.71,"a dele.")
A.eEQ=new B.e(1196.48,"Terei algumas observa\xe7\xf5es que vos comunicar, que s\xe3o o resultado das nossas conversas.")
A.esq=new B.e(1201.84,"O Senhor de Buffon serviu-se das express\xf5es mais fortes para testemunhar-me o prazer que vosso livro lhe causou e pede-vos aceite os seus")
A.eT6=new B.e(1210.38,"cumprimentos.")
A.eZ7=new B.e(1211.72,"Levei tamb\xe9m vosso livro ao Senhor Rousseau, 50, que est\xe1 em Paris de viagem para englaterra, aonde vai estabelecer-se e que parte por estes dias.")
A.eOU=new B.e(1221.88,"Ainda n\xe3o posso dizer-vos sua impress\xe3o, porque n\xe3o tornei a v\xea-lo.")
A.euJ=new B.e(1225.9,"Talvez possa conhec\xea-la hoje por interm\xe9dio do sen\xe3o, no Mi 51 com quem ir\xe1 jantar.")
A.eX6=new B.e(1231.9,"Estou, por\xe9m, certo, da impress\xe3o que ele ter\xe1.")
A.f0i=new B.e(1235.02,"O Senhor ume que vive h\xe1 tempos conosco encarregou me igualmente de dizer-vos mil coisas de sua parte.")
A.exK=new B.e(1242.14,"A essas pessoas que conheceis por sua reputa\xe7\xe3o acrescentam um homem infinitamente estim\xe1vel que as reunem em sua casa o Senhor Bar\xe3o do Bac 52 autor")
A.ev0=new B.e(1253.6,"de excelentes trabalhos impressos de qu\xedmica e de hist\xf3ria natural e de muitos outros que n\xe3o foram publicados.")
A.evH=new B.e(1260.82,"Fil\xf3sofo profundo, ju\xedzes clarecid\xedssimos de de todos os g\xeaneros de conhecimentos, h\xe1 uma sens\xedvel e aberta amizade.")
A.eG1=new B.e(1269.54,"N\xe3o posso exprimir-vos a impress\xe3o que vosso livro lhe causou, nem quanto ele ama e estima obra e o autor.")
A.euH=new B.e(1276.67,"Como passamos a vida em casa dele, seria preciso que o conhecesse primeiro, porque se pudermos ter a honra de atrairmos a Paris, esta casa ser\xe1")
A.eOQ=new B.e(1285.99,"a Vossa.")
A.eWr=new B.e(1287.01,"Em vios, vos p\xf4s, igualmente, os seus agradecimentos e as suas sauda\xe7\xf5es.")
A.evN=new B.e(1292.35,"N\xe3o vos falo do Senhor da Lembeir, 53, que vos escreveu e me disse que queria juntar ainda uma palavra minha carta.")
A.eyM=new B.e(1300.29,"Deveis conhecer sua opini\xe3o sobre a sua obra.")
A.f1o=new B.e(1303.35,"Quanto a tradu\xe7\xe3o, comp\xe9title de zervos Se ficou satisfeito, n\xe3o vos ocultarei a mais forte raz\xe3o que me determinou a tratar de vos dar alguma boa")
A.exV=new B.e(1312.29,"opini\xe3o de mim.")
A.eNa=new B.e(1313.59,"A esperan\xe7a de que me perdoarei mais facilmente a liberdade que tomei de fazer algumas modifica\xe7\xf5es na disposi\xe7\xe3o de algumas partes do vosso trabalho.")
A.eGh=new B.e(1323.41,"Apresentei no pref\xe1cio as raz\xf5es gerais que me justificam.")
A.eLy=new B.e(1327.39,"com vozco por\xe9m, devalongar-me um pouco a esse respeito.")
A.eLL=new B.e(1331.39,"Para o esp\xedrito filos\xf3fico que se torna Senhor da mat\xe9ria, nada mais f\xe1cil do que aprender o conjunto de voz ultratado, cujas partes se ligam estreitamente")
A.f_E=new B.e(1340.83,"e dependem todas do mesmo princ\xedpio.")
A.eCf=new B.e(1343.85,"Mas para os leitores vulgares e menos instru\xeddos e, sobretudo para os leitores franceses, julgo ter seguido um caminho mais regular e, em tudo mais conforme")
A.eA7=new B.e(1353.53,"ao g\xeanio de Minha Na\xe7\xe3o e a fei\xe7\xe3o dos nossos livros.")
A.eBK=new B.e(1356.69,"A \xfanica obje\xe7\xe3o que posso temer \xe9 a censura de ter diminu\xeddo a for\xe7a e o calor do original, pelo restabelecimento mesmo dessa ordem.")
A.ezW=new B.e(1366.77,"Eis minhas respostas.")
A.eEK=new B.e(1368.31,"Sei que a verdade tem a maior necessidade da iloqu\xeancia e do sentimento.")
A.eH5=new B.e(1373.11,"Seria absurdo pensar o contr\xe1rio, e sobretudo, n\xe3o seria conv\xf4sco que se poderia avan\xe7ar t\xe3o estranho para a doxo.")
A.eR9=new B.e(1380.79,"Mas se n\xe3o \xe9 preciso sacrificar o calor a ordem, Crei o n\xe3o ser preciso, t\xe3o pouco sacrificar a ordem ao calor.")
A.eB_=new B.e(1388.89,"E tudo ir\xe1 bem se se puderem conciliar essas duas coisas a um tempo.")
A.eLK=new B.e(1393.89,"Resta, pois, examinar, se me sair bem nessa concilia\xe7\xe3o.")
A.eBd=new B.e(1398.19,"Se minha tradu\xe7\xe3o tem menos calor do que o original, seria preciso atribuir essa falha a muitas outras causas e n\xe3o a diferen\xe7a da ordem.")
A.f1U=new B.e(1408.07,"Seria ou a fraqueza do estilo do tradutor ou a natureza mesma de toda a tradu\xe7\xe3o que deve ficar abaixo do original, sobretudo nas coisas de")
A.eGc=new B.e(1417.55,"sentimento.")
A.f_N=new B.e(1418.79,"N\xe3o devo de simular-vos outra obje\xe7\xe3o que me fizeram.")
A.es3=new B.e(1422.56,"Um de s\xe9rame que um autor poderia chocar-se ao ver em sua obra modifica\xe7\xf5es mesmo \xfateis.")
A.eZ1=new B.e(1429.76,"Mas, Senhor, essa maneira de ver n\xe3o poderia ser a vo\xe7a.")
A.f0g=new B.e(1434.06,"Assim pelo menos, o Jugu\xea.")
A.eDI=new B.e(1436,"Um homem de g\xeanio que fez uma obra admir\xe1vel, cheia de ideias novas e fortes, e excelente pelo fundo, deve poder ouvir dizer friamente que o")
A.f1X=new B.e(1446.4,"seu livro n\xe3o tem toda a ordem de que era sucess\xedvel.")
A.eXy=new B.e(1450.42,"Deve ir mesmo at\xe9 a do\xe7\xe3o das modifica\xe7\xf5es feitas se forem \xfateis e baseadas em boas raz\xf5es.")
A.eUy=new B.e(1457.56,"Ei, Senhor, a coragem que espero de vos.")
A.ewY=new B.e(1461.1,"Rejeit\xe1-me, dentre as modifica\xe7\xf5es feitas por mim, aquelas que vos parecem mal entendidas, conserv\xe1-me as que estiverem bem, e acreditar que s\xf3 terei sfeita")
A.exN=new B.e(1472.08,"aumentar a sua reputa\xe7\xe3o.")
A.eGJ=new B.e(1474.26,"Sou es digno de que eu use para convosco dessa confian\xe7a e me liso um jeito de que eu aprovei.")
A.eJV=new B.e(1480.86,"Terminar\xe9-me a justificativa citando-vos grandes autoridades que aplaudiram a liberdade por mentomada.")
A.etq=new B.e(1488.32,"O Senhor da Lembert Perm\xedteme que vos diga, ser\xe9 essa sua opini\xe3o.")
A.eQ9=new B.e(1492.99,"O Senhor Hume, que leu com muito cuidado original e a tradu\xe7\xe3o, \xe9 do mesmo parecer.")
A.eGn=new B.e(1499.41,"Eu poderia citar-vos ainda numerosas pessoas instru\xeddas que assim tamb\xe9m julgaram.")
A.eYR=new B.e(1505.17,"Avid\xeas com a qual o p\xfablico recebeu aqui, Vossa obra, faz-me acreditar que a nossa primeira edi\xe7\xe3o breve estar\xe1 esgotada e que antes de um")
A.eSb=new B.e(1514.83,"m\xeas ser\xe1 preciso fazer outra.")
A.f1u=new B.e(1517.35,"S\xed, na disposi\xe7\xe3o que Eu j\xe1 apresentei, separei ideias que devam estar ligadas ou fiz aproxima\xe7\xf5es que vos pare\xe7am preju\xed de caro sentido, p\xe9ssos que a")
A.eJh=new B.e(1527.71,"respeito me partisse peis vossas observa\xe7\xf5es e numa nova edi\xe7\xe3o n\xe3o deixarei de conformar-me com vossas.")
A.etB=new B.e(1535.38,"Termino, Senhor, esta longa carta, rogando-vos que me considera-se como um dos vossos maiores admiradores e como um dos homens que mais vivamente desejam")
A.eNd=new B.e(1546.52,"participar de voc\xea estima e de voc\xea amizade.")
A.es4=new B.e(1550.42,"Muito me afligiria a ideia de n\xe3o vou-lo poder dizer um dia a vos mesmos.")
A.eJH=new B.e(1555.42,"Estou ansioso por ter Vossas not\xedcias, conhecer Vossu ju\xedzo sobre a minha tradu\xe7\xe3o, saber-se continuar a marchar na bela estrada que vos abristes e ocupar")
A.f01=new B.e(1566.32,"-vos com o bem da humanidade.")
A.eXm=new B.e(1568.3,"\xc9 contar sentimentos de respeito, de estima e de amizade que t\xeam a honra de ser, etc.")
A.f1g=new B.e(1575.72,"Morrele.")
A.eUY=new B.e(1576.58,"De Becaria, a Morrele mil\xe3o, maio de 1766.")
A.etQ=new B.e(1582.59,"Permitime, Senhor, que impregue com voz com as f\xf3rmulas usadas na vo\xe7a l\xedngua, como mais c\xf3modas, mais simples, mais verdadeiras, mais dignas por isso de um")
A.eWT=new B.e(1593.03,"fil\xf3sofo como voz.")
A.eyp=new B.e(1594.89,"Permitime, igualmente, que me sirva de um copista, por ser a carta que vos escrevi.")
A.eYV=new B.e(1600.66,"Muito pouco leg\xedvel.")
A.eS5=new B.e(1602.64,"A mais profunda estima, o maior reconhecimento, a mais ternamisade, s\xe3o sentimentos que fez nas serem mim, a carta encantadora que vos dignaixes escrever-me.")
A.eCP=new B.e(1614.58,"Eu n\xe3o saberia e espremer-vos quanto me honra ver minha obra traduzida na l\xedngua de uma na\xe7\xe3o que esclarece e instruia a Europa.")
A.eZk=new B.e(1623.2,"Tudo devam, \xe9 o mesmo, aos livros franceses.")
A.eL8=new B.e(1626.66,"Foram eles que desenvolveram em minha alma o sentimento de humanidade, sufocados por oito anos de educa\xe7\xe3o fan\xe1tica.")
A.eR0=new B.e(1634.32,"Eu j\xe1 respeitava a voz o nome pelos excelentes artigos que inseristas na obra e mortal da enciclop\xe9dia, 54.")
A.eKL=new B.e(1641.64,"E foi pra mim a mais agrad\xe1vel surpresa saber que um homem de letras da vo\xe7a reputa\xe7\xe3o dignava-se de traduzir o meu tratado dos delitos.")
A.f_W=new B.e(1652.64,"Todo meu cora\xe7\xe3o o presente que me fizesse de vossa tradu\xe7\xe3o, assim como vossa aten\xe7\xe3o, em satisfazer o interesse que eu tinha em leia, lia com")
A.ewE=new B.e(1661.86,"o prazer que n\xe3o posso exprimir-vos, e achei que em beleza estes o original.")
A.eJI=new B.e(1667.06,"Protesto-vos com a maior sinceridade que a ordem que seguiste parece-me a mim mesmo, mais natural e prefer\xedvel a minha, e que lamento que")
A.eKG=new B.e(1676.82,"a nova edi\xe7\xe3o italiana esteja quase terminada, porque do contr\xe1rio eu me poria inteira, ou quase inteiramente de acordo com o vosso plano.")
A.eIt=new B.e(1686.26,"Minha obra nada perdeu de sua for\xe7a em vostra tradu\xe7\xe3o.")
A.ezu=new B.e(1689.92,"\xc9 certo nos lugares em que o car\xe1ter essencial a uma e a outra l\xedngua estabeleceu certa diferen\xe7a entre voz express\xe3o e a minha.")
A.eMP=new B.e(1698.86,"A l\xedngua italiana \xe9 mais male\xe1vel e doce, e talvez por ser menos cultivada no g\xeanero filos\xf3fico, possa dotar express\xf5es que a vo\xe7a recusaria em pregar.")
A.eU5=new B.e(1710.59,"N\xe3o vejo solid\xe9is na obje\xe7\xe3o que vos fizeram, de que a mudan\xe7a da ordem poderia fazer perder a for\xe7a.")
A.eY1=new B.e(1717.99,"A for\xe7a consiste na escolha das express\xf5es e na aproxima\xe7\xe3o das ideias, e a confus\xe3o s\xf3 pode prejudicar esses dois efeitos.")
A.esC=new B.e(1727.09,"O receio de ferir o amor pr\xf3prio do autor n\xe3o devia deter-vos mais.")
A.f0q=new B.e(1732.3,"Primeiro por qu\xea?")
A.eJe=new B.e(1733.72,"Como vos mesmos desestes com raz\xe3o em vosso excelente pref\xe1cio, um livro em que se defende a causa da humanidade, uma vez tornado p\xfablico, pertence ao")
A.f_f=new B.e(1743.78,"mundo e a todas as na\xe7\xf5es.")
A.ewh=new B.e(1746.26,"E relativamente a minha em particular, eu teria feito Muito poucos progressos na filosofia do cora\xe7\xe3o, que coloca acima dado esp\xedrito, se n\xe3o tivesse adquirido a")
A.f1j=new B.e(1757.82,"coragem de ver e amar a verdade.")
A.etm=new B.e(1760.64,"Espero que a quinta edi\xe7\xe3o, que deve aparecer breve, esteja logo esgotada e a seguro-vos que, na sexta, observarei inteiramente ou quase inteiramente a ordem")
A.ePj=new B.e(1772.66,"de voz \xe0 tradu\xe7\xe3o, que d\xe1 maior releva as verdades que tratei de coligir.")
A.eTl=new B.e(1777.82,"Digo quase interamente por qu\xea?")
A.f0p=new B.e(1780.44,"Segundo uma leitura \xfanica e r\xe1pida que fiz at\xe9 este momento, n\xe3o posso decidir-me com o inteiro conhecimento de causa sobre as particularidades, como j\xe1")
A.eKX=new B.e(1790.12,"o fiz sobre conjunto.")
A.eMe=new B.e(1791.74,"A impaci\xeancia que meus amigos t\xeam de ler a sua tradu\xe7\xe3o for\xe7ou-me, Senhor.")
A.eux=new B.e(1796.62,"A deix\xe1-la sair de minhas m\xe3os logo depois de atertido.")
A.eB0=new B.e(1800.7,"E, sobrigado a dar em outra carta a explica\xe7\xe3o de certas passagens que julgaste os obscuras.")
A.eyO=new B.e(1807.12,"Devo dizer-vos por\xe9m que tive ao escrever os exemplos de M\xe1quiaveli, 55 de Galileu, 56 e de Janone, ante os meus olhos.")
A.eRy=new B.e(1818.2,"Ouvi o ru\xeddo das cadeias firmar a surperti\xe7\xe3o e os gritos de fanatismo abafaram gemidos da verdade.")
A.eNz=new B.e(1825.84,"A vis\xe3o desse espet\xe1culo med\xf4nio determinou-me algumas vezes a envolver a luz de nuvens.")
A.eOy=new B.e(1832.69,"que esdefender a humanidade sem ser Marte.")
A.eSH=new B.e(1835.63,"Essa ideia de que eu devia ser obscuro tornou-me \xe0s vezes tal sem necessidade.")
A.eFB=new B.e(1841.51,"Acrescentar a isso, a inexperi\xeancia e a falta de h\xe1bito descrever, perdo\xe1veis, num autor que tem apenas 27 anos e que a somente cinco anos entrou")
A.eR5=new B.e(1851.87,"na carreira das letras.")
A.eAR=new B.e(1853.5,"Cermei a imposs\xedvel pintar-vos, Senhor, a satisfa\xe7\xe3o com a qual vez o interesse que tomais por mim, e quanto me comovem as demonstra\xe7\xf5es de estima")
A.eYb=new B.e(1863.34,"que me d\xe1, e que n\xe3o posso aceitar sem serv\xe3o, nem rejeitar sem fazer-vos em j\xfaria, recebico o mesmo reconhecimento e a mesma confus\xe3o \xe0s")
A.eXZ=new B.e(1873.64,"coisas lesongeiras que me dissestes da parte desses homens c\xe9lebres que honram a humanidade, a Europa e a sua na\xe7\xe3o.")
A.erk=new B.e(1883.04,"de der\xf3, elvetios, bufom, umi, nomes ilustres que n\xe3o se pode ouvir pronunciar sem ficar como ouvido.")
A.eRY=new B.e(1891.5,"Assim como vo\xe7as obras e mortais, s\xe3o minha leitura cont\xednua, o objeto de minhas ocupa\xe7\xf5es durante o dia e de minhas medita\xe7\xf5es no sil\xeancio da noite,")
A.eN3=new B.e(1902.06,"cheio das verdades quincinais, como poderia eu insensar o erro e aviltar-me ao ponto de mentir a posteridade.")
A.eza=new B.e(1909.68,"Minha \xfanica ocupa\xe7\xe3o \xe9 cultivar em paz a filosofia e contentar assim tr\xeas sentimentos muito vivos em mim.")
A.eZp=new B.e(1917.41,"O amor a reputa\xe7\xe3o liter\xe1ria, o amor a liberdade e a compaix\xe3o pelas desgra\xe7as dos homens, escravos de tantos erros, data de cinco anos a \xe9poca")
A.eRi=new B.e(1927.83,"de minha convers\xe3o \xe0 filosofia, e devo a leitura das cartas persas, 57.")
A.eRS=new B.e(1934.63,"A segunda obra que completou a revolu\xe7\xe3o do meu esp\xedrito foi a do Senhor Elv\xe9tios.")
A.eyK=new B.e(1940.51,"Foi ele quem me lan\xe7ou com for\xe7a no caminho da verdade e quem primeiro despertou minha aten\xe7\xe3o para seguir.")
A.esn=new B.e(1946.7,"e as desgra\xe7as da humanidade.")
A.eKv=new B.e(1949.52,"Devoleitura do Esp\xedrito 58, uma grande parte de minhas ideias.")
A.eRN=new B.e(1954.58,"O Senhor Conde Firmeane regressou a mil\xe3o a v\xe1rios dias, mas est\xe1 muito ocupado e ainda n\xe3o pude v\xea-lo.")
A.f1n=new B.e(1962.24,"Ele protegeu meu livro e a ele que devo minha tranquilidade.")
A.eJa=new B.e(1966.42,"Remeter-vos e breve algumas explica\xe7\xf5es das passagens que achaste os obscuras e que n\xe3o pretendo justificar, porque n\xe3o escrevi para n\xe3o ser entendido.")
A.eNL=new B.e(1976.74,"Rogvos, encarecidamente, me envieis, vossas observa\xe7\xf5es e as dos vossos amigos, para que eu as aproveite numa sexta edi\xe7\xe3o, comunicar-me sobretudo o resultado de vossas")
A.f0u=new B.e(1988.38,"palestras, sobre meu livro com o Senhor de der\xf4, desejo vivamente saber que impress\xe3o teve de mim essa alma sublime, tem uma honra de ser, etc.")
A.eWD=new B.e(1999.62,"Becaria.")
A.eNK=new B.e(2005.44,"2.")
A.eF0=new B.e(2006.32,"J\xfarez Consulto Piemontez, falecido em 1575.")
A.eDv=new B.e(2011.12,"3.")
A.ezv=new B.e(2011.8,"J\xfarez Consulto italiano, famoso por sua crueldade, falecido em Roma em 1618.")
A.eJk=new B.e(2018.9,"4.")
A.eVR=new B.e(2019.34,"Deixou uma obra em 13 volumes.")
A.esE=new B.e(2021.82,"4.")
A.eAa=new B.e(2022.67,"A lus\xe3o ao frade vintendo o facinei de Gorfre, do Convento de Valombrosa, que escreveu notas e observa\xe7\xf5es, cuja resposta vem publicada, as notas e observa\xe7\xf5es,")
A.f_d=new B.e(2034.37,"cuja resposta vem publicada no ap\xeandice deste volume.")
A.eWi=new B.e(2038.25,"5.")
A.eXI=new B.e(2039.25,"Thomas Hobbes, 1588 a 1679.")
A.eS0=new B.e(2044.79,"Fil\xf3sofo ingl\xeas autor do Leviathan.")
A.eP8=new B.e(2047.62,"obrem que defende o materialismo em filosofia, o ego\xedsmo em moral e o despotismo em pol\xedtica.")
A.eyT=new B.e(2055.41,"Seis, a Luz\xe3o a Jean-Jacques Rousseau, de cuja autoria s\xe3o os livros, discurso sobre as ci\xeancias e as artes e sobre a origem da desigualdade.")
A.f1_=new B.e(2066.34,"Sete.")
A.eGs=new B.e(2068.33,"8.")
A.f_V=new B.e(2085.9,"Observe-se que a palavra direito n\xe3o contradiza a palavra for\xe7a.")
A.eJz=new B.e(2090.66,"O direito \xe9 a for\xe7a submetida a leis para vantagens da maioria.")
A.eFF=new B.e(2095.38,"Entendo por justi\xe7a, os la\xe7os que re\xfane de maneira est\xe1vel os interesses particulares.")
A.eG9=new B.e(2101.88,"Se esses la\xe7os se quebrassem, n\xe3o haveria sociedade.")
A.eGH=new B.e(2105.8,"\xc9 mist\xe9rio que se evite ligar a palavra justi\xe7a, a ideia de uma for\xe7a f\xedsica ou de um ser existente.")
A.eYg=new B.e(2113.35,"A justi\xe7a \xe9 puri simplesmente o ponto de vista sobre quais homens encaram as coisas morais para o bem-estar de cada um.")
A.ey9=new B.e(2120.69,"N\xe3o pretendo falar aqui de justi\xe7a de Deus, que \xe9 de outra natureza, tendo rela\xe7\xf5es imediatas com as penas e as recompensas de uma vida futura.")
A.eV5=new B.e(2130.13,"9.")
A.ezM=new B.e(2130.76,"Se cada cidad\xe3o tem obriga\xe7\xf5es a cumprir para com a sociedade, a sociedade tem igualmente obriga\xe7\xf5es a cumprir para com cada cidad\xe3o, pois a natureza de")
A.eWz=new B.e(2140.38,"um contrato consiste em obrigar igualmente as duas partes contratantes.")
A.f0a=new B.e(2145.53,"Essa cadeia de obriga\xe7\xf5es m\xfaltuas que desce do trono at\xe9 a cabana e que liga igualmente o maior e o menor dos membros da sociedade tem")
A.esz=new B.e(2154.57,"como \xfanico fim o interesse p\xfablico, que consiste na observa\xe7\xe3o das conven\xe7\xf5es \xfateis \xe0 maioria.")
A.eyN=new B.e(2161.29,"Violada uma dessas conven\xe7\xf5es, abre-se a porta a desorden.")
A.eCX=new B.e(2165.75,"A palavra obriga\xe7\xe3o \xe9 uma das que se impregam mais frequentemente em moral do que em qualquer outra ci\xeancia.")
A.eUb=new B.e(2172.89,"Existem obriga\xe7\xf5es a cumprir no comercio e na sociedade.")
A.etC=new B.e(2176.93,"Uma obriga\xe7\xe3o suponha um racioc\xednio moral, conven\xe7\xf5es racionadas.")
A.ewK=new B.e(2181.37,"N\xe3o se pode, por\xe9m, emprestar a palavra obriga\xe7\xe3o uma ideia f\xedsica ou real.")
A.eXn=new B.e(2187.05,"\xc9 uma palavra bestrata que precisa ser explicada.")
A.eIM=new B.e(2190.61,"Ningu\xe9m pode obrigar a vos a cumprir obriga\xe7\xf5es sem saber de quais s\xe3o tais obriga\xe7\xf5es.")
A.f0y=new B.e(2203.22,"Entre os criminalistas, ao contr\xe1rio, a confian\xe7a que merece uma testemunha aumenta em propor\xe7\xe3o da atrocidade do crime.")
A.ev7=new B.e(2211.98,"Ap\xf5e-am-se eles neste axioma de ferro, ditado pela mais cruel imbescilidade.")
A.eTv=new B.e(2218.2,"Em atroc\xedssimes leviores conjecturei e suficiunte, eti lisse-te judice e jura transgredir.")
A.eI4=new B.e(2225.29,"Traduzamos essa m\xe1xima idionda para que a Europa conhe\xe7a, ao menos, um dos revoltantes princ\xedpios e t\xe3o numerosos aos quais est\xe1 submetida quase sem saber.")
A.eGM=new B.e(2236.63,"Nos delitos mais atroses, isto \xe9.")
A.ePA=new B.e(2239.64,"Menos prov\xe1vel bastam as mais ligeras circunst\xe2ncias e o ju\xedze pode por se acima das leis.")
A.euc=new B.e(2246.94,"Os absurdos em uso na legisla\xe7\xe3o s\xe3o muitas vezes o resultado do medo, fonte inesgot\xe1vel das inconssequ\xeancias e dos erros humanos.")
A.eUJ=new B.e(2256.15,"Os legis ladores ou antes, os jures consultos, cujas opini\xf5es s\xe3o consideradas a posso amorte como esp\xe9cies de or\xe1culos e que, como escritores vendidos ao interesse,")
A.eR_=new B.e(2267.87,"se tornaram h\xe1bitros soberanos da sorte dos homens, os legis ladores repito, receosos...")
A.eAE=new B.e(2274.6,"De ver condenar inocentes, sobrecarregaram a jurisprud\xeancia de formalidades e exce\xe7\xf5es in\xfateis, cuja exata observa\xe7\xe3o colocaria a desorden e a impunidade no trono da justi\xe7a.")
A.eRv=new B.e(2287.27,"Outras vezes, as sombrados com certos crimes atroses e dif\xedceis de provar, acharam que deviam desprezar essas formalidades que eles pr\xf3prios estabeleceram.")
A.etX=new B.e(2297.57,"Foi assim, que dominados hora por um despotismo impertinente, hora por temores poeris, fizeram dos julgamentos mais graves uma esp\xe9cie de jogo, abandonado ao acaso e")
A.esk=new B.e(2309.31,"aos caprichos do arbitrio.")
A.eQ4=new B.e(2311.5,"12.")
A.eTr=new B.e(2312.66,"Refere-se becaria Augustavo III, 1746 a 1792, que subiu ao trono da Su\xe9cia em 1771, tendo feito um governo liberal e postem pr\xe1tica numerosas ideias")
A.eKT=new B.e(2327.66,"defendidas pelos enciclopedistas franceses, morreu assassinado aos 46 anos de idade, v\xedtima de uma conspira\xe7\xe3o dos aristocratas.")
A.eT2=new B.e(2337.16,"13.")
A.etK=new B.e(2338.1,"Isabel Petrovna 1709 a 1762, filha de Pedro Grande, tendo subido ao trono da R\xfassia em 1741.")
A.eBU=new B.e(2349.68,"14.")
A.eyU=new B.e(2350.66,"Tito, filho de Vespasiano, imperador romano de 76 a 81, cognominado a del\xedcia do g\xeanero humano, em virtude dos grandes benef\xedcios feitos ao povo.")
A.eE8=new B.e(2362.3,"Perdia o dia, deia e em perdida.")
A.eHZ=new B.e(2365.09,"costumava ele dizer quando se passava um dia sem que tivesse tido a cazi\xe3o de praticar alguma a\xe7\xe3o generosa.")
A.esT=new B.e(2372.29,"15.")
A.eup=new B.e(2373.09,"Antonino o Piedoso foi um dos sete imperadores romanos, Nerva, Trajano, Adriano, Ant\xf4nio, Marco Aurelio, Vero e C\xf4modo, que reinaram de 96 a 192.")
A.eZr=new B.e(2385.99,"Esse governo de 138 a 161 caracterizou-se por um not\xe1vel esp\xedrito de modera\xe7\xe3o e de justi\xe7a.")
A.etA=new B.e(2393.94,"16.")
A.eAQ=new B.e(2395.28,"Um dos sete imperadores Antoninos, excelente organizador.")
A.f1r=new B.e(2399.46,"Reinou de 98 a 117.")
A.f20=new B.e(2402.44,"Coro, nas primeiras edi\xe7\xf5es desta obra eu mesmo cometi esse erro.")
A.eYF=new B.e(2407.6,"Ouzei dizer que o falido de boa fede havia ser guardado como o pen\xf4r de sua d\xedvida, reduzido ao estado de escravid\xe3o e obrigado a trabalhar")
A.eF6=new B.e(2416.26,"por conta dos credores.")
A.eJb=new B.e(2418.28,"Emvergonho me de ter escrito essas coisas cru\xe9is.")
A.eVK=new B.e(2421.57,"Acusaram-me de impiedade de sedi\xe7\xe3o, sem que eu fosse sedicioso nem \xedmpio.")
A.eVW=new B.e(2427.13,"Ataquei os direitos da humanidade e ningu\xe9m se levantou contra mim.")
A.ere=new B.e(2431.61,"18.")
A.er5=new B.e(2432.59,"O com\xe9rcio ou a troca dos prazeres do luxo n\xe3o deixa de terem convenientes.")
A.esV=new B.e(2437.61,"Esses prazeres s\xe3o preparados por muitos agentes, mas partem de um pequeno n\xfamero de m\xe3os e se distribuem a um pequeno n\xfamero de homens.")
A.ezz=new B.e(2446.77,"A maioria s\xf3 raramente pode prov\xe1-los numa pequena propor\xe7\xe3o.")
A.eG3=new B.e(2451.24,"\xc9 isso porque o homem-silamenta quase sempre de sua mis\xe9ria, mas esse sentimento \xe9 apenas o efeito da compara\xe7\xe3o e nada tem de real.")
A.f0O=new B.e(2461.7,"19 Quando a extens\xe3o de um pa\xeds aumenta em propor\xe7\xe3o maior do que a popula\xe7\xe3o, o luxo favorece o despotismo, porque a ind\xfastria particular diminui a")
A.eUi=new B.e(2474.26,"medida que os homens est\xe3o mais dispersos e quanto menos ind\xfastria houver, mais os pobres depender\xe3o dos ricos cujo falstos faz subsistir.")
A.eC1=new B.e(2484.44,"torna-se t\xe3o dif\xedcil para os oprimidos reunir-se contra os opressores, que as insurrei\xe7\xf5es deixam de ser temidas.")
A.eXG=new B.e(2492.3,"Os homens poderosos obtem com muito mais facilidade a submiss\xe3o, a obedi\xeancia, a venera\xe7\xe3o e a esp\xe9cie de culto que torna mais sens\xedvel \xe0 dist\xe2ncia que")
A.eQ6=new B.e(2502.82,"o despotismo estabelece entre o homem poderoso e o infeliz.")
A.ese=new B.e(2507.77,"Os homens s\xe3o mais independentes quando s\xe3o menos observados e s\xe3o menos observados quando s\xe3o em maior n\xfamero.")
A.eSJ=new B.e(2515.84,"Por outro lado, quando a popula\xe7\xe3o aumenta em maior propor\xe7\xe3o do que a extens\xe3o do pa\xeds, o luxo torna-se ao contr\xe1rio uma barreira contra o")
A.eUm=new B.e(2524.9,"despotismo, anima, ind\xfastria com a atividade dos cidad\xe3os.")
A.etg=new B.e(2529.62,"O rico encontre em torno de si bastantes prazeres para entregasse completamente ao luxo de ostenta\xe7\xe3o, o \xfanico capaz de firmar no Esp\xedrito do povo a")
A.eX8=new B.e(2540.58,"ideia de sua depend\xeancia.")
A.eA2=new B.e(2542.72,"E pode observar-se que nos Estados vastos, mais fracos e despovoados, O lucho de ostenta\xe7\xe3o deve prevalecer se outras causas n\xe3o impedem.")
A.eSw=new B.e(2553.23,"Ao passo que o lucho de comodidade tender\xe1 a diminuir cada vez mais a ostenta\xe7\xe3o nos pa\xedses mais populosos do que esten\xe7os.")
A.eZ0=new B.e(2561.69,"Essa tra\xe7\xe3o se parecem muitas coisas com a gravita\xe7\xe3o universal.")
A.eDj=new B.e(2566.47,"A for\xe7a dessas duas causas diminui com a dist\xe2ncia.")
A.eRR=new B.e(2570.55,"Se a gravita\xe7\xe3o modifica os movimentos dos corpos, a atra\xe7\xe3o natural de um sexo para outro afeta todos os movimentos da alma, enquanto durar sua atividade.")
A.eLa=new B.e(2581.69,"Essas causas diferem pelo fato de que a gravita\xe7\xe3o se ponha equil\xedbrio com os obst\xe1culos que encontra, ao passo que a paix\xe3o do amor adquire com")
A.eCt=new B.e(2591.41,"os obst\xe1culos mais for\xe7a e vigor.")
A.eJj=new B.e(2594.67,"21.")
A.eK5=new B.e(2595.43,"O Evangelho.")
A.eIX=new B.e(2596.69,"22.")
A.ezE=new B.e(2597.93,"Ditador Romano.")
A.eMY=new B.e(2599.23,"Nascido em 136 a.C.")
A.eFv=new B.e(2601.85,"Companheiro e mais tarde rival de Mario.")
A.eM4=new B.e(2604.59,"Consuem 88, vencedor de mitridades, chefe do partido aristocr\xe1tico, e depois senhor de Roma e da It\xe1lia.")
A.ePg=new B.e(2613.31,"Proscreveus advers\xe1rios, reformou a Constitui\xe7\xe3o humana em sentido favor\xe1vel ao Senado e conseguiu enorme influ\xeancia, abdicou inesperadamente em pleno fast\xedgio e morreu no ano seguinte,")
A.eUe=new B.e(2626.51,"80 a c.")
A.euu=new B.e(2627.85,"23.")
A.eIi=new B.e(2628.99,"Referenciar a obra Emilio, ou da educa\xe7\xe3o 1762, romance filos\xf3fico em que Jean-Jacques Rousseau prop\xf5e um sistema de educa\xe7\xe3o baseado no princ\xedpio de que o")
A.eNc=new B.e(2641.39,"homem \xe9 naturalmente bom e de que, sendo maiada pela sociedade, conviria estabelecer uma educa\xe7\xe3o negativa, como a melhor ou antes como a \xfanica boa.")
A.eJF=new B.e(2653.67,"A despeito de certos paradoxos, esse livro teve influ\xeancia a salutar sobre a educa\xe7\xe3o daquela \xe9poca.")
A.f0N=new B.e(2660.41,"24.")
A.eDP=new B.e(2661.73,"Carlos Magno ou Carlos I, 742 a 814.")
A.eE6=new B.e(2667.53,"Reitos francos em Perador do Ocidente, era filho de Pepino Breve, do qual sucedeu em 768.")
A.eSN=new B.e(2675.31,"Aligado profundo e h\xe1be o organizador estimava e protegia as letras, criando escolas, rodeando-se de homens eminentes e governando com sabedoria o seu imenso imp\xe9rio.")
A.eTJ=new B.e(2687.37,"25.")
A.eQh=new B.e(2688.54,"O T\xe3o Primeiro, o grande, 912 a 973, imperador da Alemanha desde 936, tendo governado com grande habilidade.")
A.eGC=new B.e(2701.08,"26.")
A.eJT=new B.e(2702.36,"Imperador Romano, de 375 a 383.")
A.eOX=new B.e(2707.74,"Ele foi um imperador romano de 364 a 375.")
A.eDO=new B.e(2713.98,"cujo governo foi assinalado por grande severidade e intoler\xe2ncia religiosa.")
A.eTc=new B.e(2720.06,"28.")
A.eCw=new B.e(2721.2,"Teod\xf3zio I.")
A.ev4=new B.e(2722.56,"O grande, 346 a 395, imperador romano que contribuiu para o triunfo do cristianismo sobre o paganismo.")
A.eAb=new B.e(2732.88,"29.")
A.eQl=new B.e(2734.24,"Arkadio, 376 a 408, filho de Teod\xf3zio, imperador d'Oriente desde 395.")
A.eKz=new B.e(2743.88,"30, Alexandre Severo, 208 a 235, Imperador Romano, sucessor de Ele, Ogabalo.")
A.erw=new B.e(2753.42,"31, Imperador Romano de 81 a 96, Filho de Vespasiano e de Tito, c\xe9lebre por sua crueldade.")
A.eBb=new B.e(2762.98,"Morreu assassinado, sendo c\xfamplice do crime sua pr\xf3pria mulher.")
A.eSV=new B.e(2767.8,"Foi o \xfaltimo dos 12 C\xe9saris.")
A.eYy=new B.e(2770.28,"32, segundo emperador romano, de 14 a 37, famoso por sua desumanidade.")
A.eSr=new B.e(2778.46,"33, em Riquitavo, 1491 a 1547, Reida em Glaterra, desde 1509, rompeu com a igreja cat\xf3lica e fundou o Anglicanismo,")
A.eQG=new B.e(2792.46,"instru\xeddo, artista, mas cruel e libertino.")
A.erh=new B.e(2796.43,"34.")
A.eZ9=new B.e(2797.83,"Historiador Latino, autor da obra Os 12 C\xe9sares, cole\xe7\xe3o de anedotas de imenso interesse documental.")
A.eUK=new B.e(2805.75,"35.")
A.ewy=new B.e(2807.13,"Quem caminho \xe9 livremente, caminha com confian\xe7a?")
A.eCa=new B.e(2810.91,"Quem por\xe9m se desvia do seu caminho ser\xe1 descoberto?")
A.eAd=new B.e(2814.99,"36.")
A.eFZ=new B.e(2816.51,"Cal\xedgula, 12 a 41.")
A.esZ=new B.e(2819.17,"Imperador Romano desde 37.")
A.ewQ=new B.e(2821.8,"Temoso por sua crueldade, desejava que o povo romano tivesse uma s\xf3 cabe\xe7a para decep\xe1-la de um golpe.")
A.eYl=new B.e(2829.5,"Sua insensatez chegou ao ponto de dar o t\xedtulo de consul ao seu cavalo em c\xedtatos.")
A.ewZ=new B.e(2836.7,"37.")
A.es6=new B.e(2838.04,"Imperador romano de 54 a 68, que se celebrizou por sua crueldade.")
A.eYt=new B.e(2844.15,"38.")
A.eI6=new B.e(2845.47,"Imperador romano de 28 a 222 e que se tornou famoso por suas loucuras e crueldades.")
A.etL=new B.e(2853.41,"39.")
A.eWl=new B.e(2854.73,"Podem consultar se os santos padres e entre outros tertuliano na sua ap\xf3logue.")
A.eZm=new B.e(2861.25,"Cap\xedtulo...")
A.eYj=new B.e(2862.14,"37, onde ele diz que os crist\xe3os tinham por m\xe1xima sofrerante a pr\xf3pria morte do que d\xe1 l\xe1 algu\xe9m.")
A.eSy=new B.e(2870.24,"E no seu tratado de dolatria, cap\xedtulos 17 e 21, condena ele todo esp\xe9cie de cargos p\xfablicos como interditos aos crist\xe3os, porque n\xe3o era poss\xedvel exercer")
A.eSX=new B.e(2882.48,"-los sem que \xe0s vezes fosse obrigado a pronunciar a pena de morte contra os criminosos.")
A.eIo=new B.e(2907.86,"Morreu sobre o tib\xe9rio.")
A.eYa=new B.e(2918.13,"Tito L\xedvio, 59.")
A.f_o=new B.e(2920.55,"de Cristo, 19.")
A.eVD=new B.e(2922.29,"de Cristo, historiador latino, nascido em P\xe1dua, deixou sobre o t\xedtulo de d\xe9cadas uma hist\xf3ria romana mais not\xe1vel pelo estilo do que pela autenticidade dos fatos.")
A.eO8=new B.e(2934.82,"45.")
A.f06=new B.e(2936.4,"Andr\xe9 Morel\xea, 1727.")
A.eI_=new B.e(2939.86,"a 1819.")
A.eOT=new B.e(2941.92,"Abad, literato e economista franc\xeas, colaborador da enciclop\xe9dia.")
A.eQm=new B.e(2947.69,"46.")
A.eEO=new B.e(2949.39,"Cretia em Guilhomei de Lamonionon de Malexerbes, 1721 a 1794, mas distrado de grande reputa\xe7\xe3o, ministro sobre Lu\xeds 16,")
A.eZf=new B.e(2961.99,"que ele defendeu perante a conven\xe7\xe3o, morreu no Cadafalso.")
A.eTI=new B.e(2966.49,"47.")
A.eze=new B.e(2967.97,"Denis de Derot 1713 a 1784, Fil\xf3sofo Franzeis, ardente propagandista das ideias filos\xf3ficas do s\xe9culo XVIII,")
A.eOc=new B.e(2979.57,"um dos fundadores da enciclop\xe9dia, deixou v\xe1rias obras importantes.")
A.eOJ=new B.e(2984.82,"48.")
A.eYx=new B.e(2986.4,"Claude Ariane Elv\xe9tios, 1715 a 1771, literato e fil\xf3sofo franzeis, autor do livro do Esp\xedrito.")
A.eso=new B.e(2997.1,"49.")
A.eSU=new B.e(2998.72,"Jorge Luiz Lecler de Buffon, 1707 a 1778.")
A.eM9=new B.e(3005.3,"Naturalista e escritor franc\xeas.")
A.eIG=new B.e(3007.88,"Autor da Hist\xf3ria Natural.")
A.f_r=new B.e(3009.85,"50.")
A.eGZ=new B.e(3011.23,"Jean-Jacques Rousseau, 1712.1778.")
A.exH=new B.e(3016.63,"Fil\xf3sofo e escritor franc\xeas, nascido em Genebra, autor da Novela Oisa, do contrato social, do Emilio ou da educa\xe7\xe3o, com fiss\xf5es e discurso sobre asci\xeancias e")
A.eSe=new B.e(3028.75,"as artes e sobre a origem da desigualdade.")
A.eNI=new B.e(3031.75,"51.")
A.eOq=new B.e(3033.13,"David Hill, 1711.")
A.eD3=new B.e(3036.81,"1776.")
A.eQN=new B.e(3038.43,"Philosophie historiador ingl\xeas, criador da filosofia fenomenista, autor de um c\xe9lebre-in-sai, sobre o entendimento humano.")
A.eA9=new B.e(3047.15,"52.")
A.eYs=new B.e(3048.65,"Paul Henry Holbach, 1723.")
A.eJ1=new B.e(3052.79,"1789.")
A.eNw=new B.e(3054.49,"Bar\xe3o, fil\xf3sofo materialista franc\xeas, anigo e protetor dos inciclopedistas.")
A.evo=new B.e(3060.68,"53.")
A.eDS=new B.e(3062.18,"Gian Lehron de Lambert 1717.")
A.eLG=new B.e(3066.98,"1783.")
A.f_Z=new B.e(3068.54,"C\xe9lebrei escritor, fil\xf3sofo e matem\xe1tico franc\xeas, um dos fundadores da enciclop\xe9dia 54.")
A.eVE=new B.e(3076.12,"Publica\xe7\xe3o monumental dirigida por de Lambert e de Der\xf4, que foi uma verdadeira m\xe1quina de guerra Posta ao servi\xe7o das doutrinas filos\xf3ficas do s\xe9culo 18, 1751,")
A.euG=new B.e(3089.03,"1772, 55, Nicolaum-Makiavelli, 1469, 1527, Pol\xedtico e Historiador italiano,")
A.eNx=new B.e(3100.81,"autor das d\xe9cadas sobre t\xedtulos Livio e do Pr\xedncipe.")
A.eJJ=new B.e(3104.45,"56.")
A.f18=new B.e(3105.89,"Galileu Galilei.")
A.et6=new B.e(3107.05,"1564,642, ilustre matem\xe1tico, f\xedsico e astr\xf4nomo italiano, nascido em Pisa.")
A.eQr=new B.e(3116.84,"Proclamou partilhando a teoria de Copernico que o Sol, e n\xe3o a Terra, \xe9 o Centro do Mundo Planet\xe1rio, e que a Terra gira em torno")
A.eOG=new B.e(3126.24,"de si mesma, e tem tamb\xe9m, como os outros planetas, o movimento de transla\xe7\xe3o ao redor do Sol.")
A.eKk=new B.e(3132.76,"Foi por isso denunciado como hered e, obrigado pela inquisi\xe7\xe3o, a abijurar de joelhos as suas afirma\xe7\xf5es, 1633.")
A.eCr=new B.e(3142.9,"Em depois dessa abjura\xe7\xe3o, que o livr\xf4 da fogueira foi condenado ao cativeiro e morreu cego alguns anos mais tarde, \xe9 famosa sua frase, e, por")
A.eBD=new B.e(3153.94,"si, move, e, com tudo, se move, que teria preferido ao ser obrigado a abjurar.")
A.eJO=new B.e(3160.46,"57.")
A.eUd=new B.e(3161.83,"Cartas sat\xedricas que Montesquio publicou em 1721 sob o an\xf4nimo.")
A.eDr=new B.e(3167.97,"\xc9 uma correspond\xeancia imagin\xe1ria de dois persas chegados a Europa, Rika e Osbeck dirigida aos seus amigos da Persia e na qual o autor passe em")
A.eUj=new B.e(3177.95,"revista, com plena liberdade, a pol\xedtica, a religi\xe3o e toda a sociedade francesa de sua \xe9poca.")
A.eGq=new B.e(3185.65,"58.")
A.ezF=new B.e(3187.06,"obra publicada em 1758 e na qual elvetios aconselho materialismo, tendo provocado os mais vivos protestos.")
A.c2a=w([A.eE4,A.eZD,A.eGF,A.eUV,A.eRs,A.eyH,A.eFG,A.eGA,A.eVS,A.eGK,A.eYM,A.ezD,A.f0t,A.ew0,A.f0M,A.ezn,A.f0A,A.ex_,A.eKs,A.eDw,A.evE,A.eMV,A.eTp,A.eEI,A.eOx,A.exv,A.eQV,A.eto,A.eVx,A.eu2,A.eAv,A.exJ,A.eZV,A.eJE,A.eDy,A.er1,A.eLC,A.ex3,A.ezq,A.eDl,A.eLB,A.eIc,A.erH,A.eyg,A.etu,A.eLI,A.eMS,A.eWK,A.exc,A.eU8,A.eQ8,A.eOY,A.f1p,A.eW3,A.eOP,A.eR6,A.eKh,A.erm,A.eFe,A.eBW,A.eKe,A.eNs,A.eCj,A.eZN,A.eSa,A.eNf,A.eCU,A.eSG,A.euh,A.eAt,A.eUs,A.esL,A.eBp,A.eO2,A.exE,A.eK9,A.exB,A.eL1,A.eEv,A.eS7,A.eMU,A.eNJ,A.eVZ,A.eU_,A.evD,A.eBJ,A.eFE,A.eM5,A.eD1,A.ezl,A.f0z,A.f0D,A.ewq,A.exX,A.eLN,A.eXP,A.eLR,A.eN8,A.eTi,A.etr,A.ezt,A.f0U,A.eKE,A.eFR,A.eZR,A.eKm,A.ezO,A.eO3,A.eKj,A.eH9,A.eAJ,A.eVU,A.eOF,A.eWV,A.eqW,A.esS,A.eME,A.eIS,A.eJS,A.eAW,A.eUp,A.f1H,A.ePd,A.eJL,A.eHT,A.eHz,A.eJX,A.eQf,A.eQj,A.f_i,A.eNB,A.eW9,A.eEm,A.f_c,A.eH0,A.eOI,A.f14,A.eX2,A.erQ,A.eym,A.eB5,A.eKb,A.f_0,A.eZo,A.eO0,A.eyn,A.eBh,A.eZe,A.eTq,A.eJy,A.ePP,A.eyk,A.f_x,A.eEi,A.eLr,A.eIN,A.eyV,A.eC9,A.eHf,A.exG,A.eZh,A.eHo,A.eta,A.eXW,A.eZs,A.f_I,A.eN4,A.eKa,A.ew5,A.eS9,A.eJq,A.ewg,A.eD7,A.eVL,A.ePe,A.f0e,A.eyf,A.eHx,A.eKV,A.eW4,A.ez5,A.f0d,A.eur,A.evC,A.eDs,A.eEQ,A.esq,A.eT6,A.eZ7,A.eOU,A.euJ,A.eX6,A.f0i,A.exK,A.ev0,A.evH,A.eG1,A.euH,A.eOQ,A.eWr,A.evN,A.eyM,A.f1o,A.exV,A.eNa,A.eGh,A.eLy,A.eLL,A.f_E,A.eCf,A.eA7,A.eBK,A.ezW,A.eEK,A.eH5,A.eR9,A.eB_,A.eLK,A.eBd,A.f1U,A.eGc,A.f_N,A.es3,A.eZ1,A.f0g,A.eDI,A.f1X,A.eXy,A.eUy,A.ewY,A.exN,A.eGJ,A.eJV,A.etq,A.eQ9,A.eGn,A.eYR,A.eSb,A.f1u,A.eJh,A.etB,A.eNd,A.es4,A.eJH,A.f01,A.eXm,A.f1g,A.eUY,A.etQ,A.eWT,A.eyp,A.eYV,A.eS5,A.eCP,A.eZk,A.eL8,A.eR0,A.eKL,A.f_W,A.ewE,A.eJI,A.eKG,A.eIt,A.ezu,A.eMP,A.eU5,A.eY1,A.esC,A.f0q,A.eJe,A.f_f,A.ewh,A.f1j,A.etm,A.ePj,A.eTl,A.f0p,A.eKX,A.eMe,A.eux,A.eB0,A.eyO,A.eRy,A.eNz,A.eOy,A.eSH,A.eFB,A.eR5,A.eAR,A.eYb,A.eXZ,A.erk,A.eRY,A.eN3,A.eza,A.eZp,A.eRi,A.eRS,A.eyK,A.esn,A.eKv,A.eRN,A.f1n,A.eJa,A.eNL,A.f0u,A.eWD,A.eNK,A.eF0,A.eDv,A.ezv,A.eJk,A.eVR,A.esE,A.eAa,A.f_d,A.eWi,A.eXI,A.eS0,A.eP8,A.eyT,A.f1_,A.eGs,A.f_V,A.eJz,A.eFF,A.eG9,A.eGH,A.eYg,A.ey9,A.eV5,A.ezM,A.eWz,A.f0a,A.esz,A.eyN,A.eCX,A.eUb,A.etC,A.ewK,A.eXn,A.eIM,A.f0y,A.ev7,A.eTv,A.eI4,A.eGM,A.ePA,A.euc,A.eUJ,A.eR_,A.eAE,A.eRv,A.etX,A.esk,A.eQ4,A.eTr,A.eKT,A.eT2,A.etK,A.eBU,A.eyU,A.eE8,A.eHZ,A.esT,A.eup,A.eZr,A.etA,A.eAQ,A.f1r,A.f20,A.eYF,A.eF6,A.eJb,A.eVK,A.eVW,A.ere,A.er5,A.esV,A.ezz,A.eG3,A.f0O,A.eUi,A.eC1,A.eXG,A.eQ6,A.ese,A.eSJ,A.eUm,A.etg,A.eX8,A.eA2,A.eSw,A.eZ0,A.eDj,A.eRR,A.eLa,A.eCt,A.eJj,A.eK5,A.eIX,A.ezE,A.eMY,A.eFv,A.eM4,A.ePg,A.eUe,A.euu,A.eIi,A.eNc,A.eJF,A.f0N,A.eDP,A.eE6,A.eSN,A.eTJ,A.eQh,A.eGC,A.eJT,A.eOX,A.eDO,A.eTc,A.eCw,A.ev4,A.eAb,A.eQl,A.eKz,A.erw,A.eBb,A.eSV,A.eYy,A.eSr,A.eQG,A.erh,A.eZ9,A.eUK,A.ewy,A.eCa,A.eAd,A.eFZ,A.esZ,A.ewQ,A.eYl,A.ewZ,A.es6,A.eYt,A.eI6,A.etL,A.eWl,A.eZm,A.eYj,A.eSy,A.eSX,A.eIo,A.eYa,A.f_o,A.eVD,A.eO8,A.f06,A.eI_,A.eOT,A.eQm,A.eEO,A.eZf,A.eTI,A.eze,A.eOc,A.eOJ,A.eYx,A.eso,A.eSU,A.eM9,A.eIG,A.f_r,A.eGZ,A.exH,A.eSe,A.eNI,A.eOq,A.eD3,A.eQN,A.eA9,A.eYs,A.eJ1,A.eNw,A.evo,A.eDS,A.eLG,A.f_Z,A.eVE,A.euG,A.eNx,A.eJJ,A.f18,A.et6,A.eQr,A.eOG,A.eKk,A.eCr,A.eBD,A.eJO,A.eUd,A.eDr,A.eUj,A.eGq,A.ezF],x.v)
A.cTS=new C.a3(A.d7Y,[A.crX,A.caB,A.chN,A.cPg,A.cfW,A.c_S,A.c9m,A.c0z,A.c64,A.c0l,A.ckt,A.cPF,A.cP8,A.cuQ,A.cwa,A.cJj,A.c7p,A.ce_,A.c7i,A.cn2,A.c8h,A.czj,A.cnW,A.cly,A.cqH,A.c3N,A.cbC,A.c3F,A.cCo,A.cGS,A.cuK,A.cld,A.c30,A.czd,A.cMF,A.clK,A.cPe,A.cN3,A.c92,A.cqt,A.cs3,A.c1w,A.cwI,A.cbQ,A.cd8,A.cfb,A.c2a],x.G)
A.bFy=new B.ai("etica-a-nicomaco",0,"Apresenta\xe7\xe3o da Obra","1:01","/audiobooks/etica-a-nicomaco/intro.mp3","/audiobooks/etica-a-nicomaco/intro.srt",!0)
A.bJs=new B.ai("etica-a-nicomaco",1,"Cap\xedtulo 01 \u2014 Livro I","55:37","/audiobooks/etica-a-nicomaco/capitulo-02/audiobook-capitulo-01.mp3","/audiobooks/etica-a-nicomaco/capitulo-02/capitulo-01.srt",!0)
A.bJw=new B.ai("etica-a-nicomaco",2,"Cap\xedtulo 02 \u2014 Livro II","40:01","/audiobooks/etica-a-nicomaco/capitulo-03/audiobook-capitulo-02.mp3","/audiobooks/etica-a-nicomaco/capitulo-03/capitulo-02.srt",!0)
A.bGw=new B.ai("etica-a-nicomaco",3,"Cap\xedtulo 03 \u2014 Livro III","1:02:36","/audiobooks/etica-a-nicomaco/capitulo-04/audiobook-capitulo-03.mp3","/audiobooks/etica-a-nicomaco/capitulo-04/capitulo-03.srt",!0)
A.bFH=new B.ai("etica-a-nicomaco",4,"Cap\xedtulo 04 \u2014 Livro IV","57:21","/audiobooks/etica-a-nicomaco/capitulo-05/audiobook-capitulo-04.mp3","/audiobooks/etica-a-nicomaco/capitulo-05/capitulo-04.srt",!0)
A.bIu=new B.ai("etica-a-nicomaco",5,"Cap\xedtulo 05 \u2014 Livro IX","54:20","/audiobooks/etica-a-nicomaco/capitulo-06/audiobook-capitulo-09.mp3","/audiobooks/etica-a-nicomaco/capitulo-06/capitulo-09.srt",!0)
A.bIo=new B.ai("etica-a-nicomaco",6,"Cap\xedtulo 06 \u2014 Livro V","1:05:16","/audiobooks/etica-a-nicomaco/capitulo-07/audiobook-capitulo-05.mp3","/audiobooks/etica-a-nicomaco/capitulo-07/capitulo-05.srt",!0)
A.bIU=new B.ai("etica-a-nicomaco",7,"Cap\xedtulo 07 \u2014 Livro VI","44:18","/audiobooks/etica-a-nicomaco/capitulo-08/audiobook-capitulo-06.mp3","/audiobooks/etica-a-nicomaco/capitulo-08/capitulo-06.srt",!0)
A.bEE=new B.ai("etica-a-nicomaco",8,"Cap\xedtulo 08 \u2014 Livro VII","1:05:38","/audiobooks/etica-a-nicomaco/capitulo-09/audiobook-capitulo-07.mp3","/audiobooks/etica-a-nicomaco/capitulo-09/capitulo-07.srt",!0)
A.bJx=new B.ai("etica-a-nicomaco",9,"Cap\xedtulo 09 \u2014 Livro VIII","58:33","/audiobooks/etica-a-nicomaco/capitulo-10/audiobook-capitulo-08.mp3","/audiobooks/etica-a-nicomaco/capitulo-10/capitulo-08.srt",!0)
A.bJp=new B.ai("etica-a-nicomaco",10,"Cap\xedtulo 10 \u2014 Livro X","1:00:59","/audiobooks/etica-a-nicomaco/capitulo-11/audiobook-capitulo-10.mp3","/audiobooks/etica-a-nicomaco/capitulo-11/capitulo-10.srt",!0)
A.c1W=w([A.bFy,A.bJs,A.bJw,A.bGw,A.bFH,A.bIu,A.bIo,A.bIU,A.bEE,A.bJx,A.bJp],x.b)
A.bL8=new B.ai("o-contrato-social",0,"Cap\xedtulo 01 \u2014 Livro 1 - Capitulo I: Assunto deste primeiro livro","2:18","/audiobooks/o-contrato-social/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/o-contrato-social/capitulo-01/capitulo-01.srt",!0)
A.bKX=new B.ai("o-contrato-social",1,"Cap\xedtulo 02 \u2014 Livro 1 - Capitulo II: Sociedades primitivas","4:15","/audiobooks/o-contrato-social/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/o-contrato-social/capitulo-02/capitulo-02.srt",!0)
A.bJ9=new B.ai("o-contrato-social",2,"Cap\xedtulo 03 \u2014 Livro 1 - Capitulo III: O direito do mais forte","2:12","/audiobooks/o-contrato-social/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/o-contrato-social/capitulo-03/capitulo-03.srt",!0)
A.bHJ=new B.ai("o-contrato-social",3,"Cap\xedtulo 04 \u2014 Livro 1 - Capitulo IV: Da escravid\xe3o","9:22","/audiobooks/o-contrato-social/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/o-contrato-social/capitulo-04/capitulo-04.srt",!0)
A.bEa=new B.ai("o-contrato-social",4,"Cap\xedtulo 05 \u2014 Livro 1 - Capitulo V: De como se torna necess\xe1rio remontar-se a uma primeira conven\xe7\xe3o","1:59","/audiobooks/o-contrato-social/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/o-contrato-social/capitulo-05/capitulo-05.srt",!0)
A.bLm=new B.ai("o-contrato-social",5,"Cap\xedtulo 06 \u2014 Livro 1 - Capitulo VI: Do pacto social","4:17","/audiobooks/o-contrato-social/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/o-contrato-social/capitulo-06/capitulo-06.srt",!0)
A.bEv=new B.ai("o-contrato-social",6,"Cap\xedtulo 07 \u2014 Livro 1 - Capitulo VII: Do soberano","4:25","/audiobooks/o-contrato-social/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/o-contrato-social/capitulo-07/capitulo-07.srt",!0)
A.bHg=new B.ai("o-contrato-social",7,"Cap\xedtulo 08 \u2014 Livro 1 - Capitulo VIII: Do estado civil","2:17","/audiobooks/o-contrato-social/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/o-contrato-social/capitulo-08/capitulo-08.srt",!0)
A.bGY=new B.ai("o-contrato-social",8,"Cap\xedtulo 09 \u2014 Livro 1 - Capitulo IX: Do dom\xednio real","5:59","/audiobooks/o-contrato-social/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/o-contrato-social/capitulo-09/capitulo-09.srt",!0)
A.bL3=new B.ai("o-contrato-social",9,"Cap\xedtulo 10 \u2014 Livro 2 - Capitulo I: A soberania \xe9 inalien\xe1vel","2:22","/audiobooks/o-contrato-social/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/o-contrato-social/capitulo-10/capitulo-10.srt",!0)
A.bG2=new B.ai("o-contrato-social",10,"Cap\xedtulo 11 \u2014 Livro 2 - Capitulo II: A soberania \xe9 indivis\xedvel","3:56","/audiobooks/o-contrato-social/capitulo-11/audiobook-capitulo-11.mp3","/audiobooks/o-contrato-social/capitulo-11/capitulo-11.srt",!0)
A.bH9=new B.ai("o-contrato-social",11,"Cap\xedtulo 12 \u2014 Livro 2 - Capitulo III: Se a vontade geral pode errar","2:18","/audiobooks/o-contrato-social/capitulo-12/audiobook-capitulo-12.mp3","/audiobooks/o-contrato-social/capitulo-12/capitulo-12.srt",!0)
A.bJz=new B.ai("o-contrato-social",12,"Cap\xedtulo 13 \u2014 Livro 2 - Capitulo IV: Limites do poder soberano","8:07","/audiobooks/o-contrato-social/capitulo-13/audiobook-capitulo-13.mp3","/audiobooks/o-contrato-social/capitulo-13/capitulo-13.srt",!0)
A.bEM=new B.ai("o-contrato-social",13,"Cap\xedtulo 14 \u2014 Livro 2 - Capitulo V: Do direito de vida e morte","4:11","/audiobooks/o-contrato-social/capitulo-14/audiobook-capitulo-14.mp3","/audiobooks/o-contrato-social/capitulo-14/capitulo-14.srt",!0)
A.bGr=new B.ai("o-contrato-social",14,"Cap\xedtulo 15 \u2014 Livro 2 - Capitulo VI: Da lei","6:31","/audiobooks/o-contrato-social/capitulo-15/audiobook-capitulo-15.mp3","/audiobooks/o-contrato-social/capitulo-15/capitulo-15.srt",!0)
A.bF2=new B.ai("o-contrato-social",15,"Cap\xedtulo 16 \u2014 Livro 2 - Capitulo VII: Do legislador","8:14","/audiobooks/o-contrato-social/capitulo-16/audiobook-capitulo-16.mp3","/audiobooks/o-contrato-social/capitulo-16/capitulo-16.srt",!0)
A.bES=new B.ai("o-contrato-social",16,"Cap\xedtulo 17 \u2014 Livro 2 - Capitulo VIII: Do povo","4:23","/audiobooks/o-contrato-social/capitulo-17/audiobook-capitulo-17.mp3","/audiobooks/o-contrato-social/capitulo-17/capitulo-17.srt",!0)
A.bGa=new B.ai("o-contrato-social",17,"Cap\xedtulo 18 \u2014 Livro 2 - Capitulo IX: Continua\xe7\xe3o do cap\xedtulo anterior","5:15","/audiobooks/o-contrato-social/capitulo-18/audiobook-capitulo-18.mp3","/audiobooks/o-contrato-social/capitulo-18/capitulo-18.srt",!0)
A.bJO=new B.ai("o-contrato-social",18,"Cap\xedtulo 19 \u2014 Livro 2 - Capitulo X: Continua\xe7\xe3o do cap\xedtulo precedente","5:57","/audiobooks/o-contrato-social/capitulo-19/audiobook-capitulo-19.mp3","/audiobooks/o-contrato-social/capitulo-19/capitulo-19.srt",!0)
A.bHi=new B.ai("o-contrato-social",19,"Cap\xedtulo 20 \u2014 Livro 2 - Capitulo XI: Diversos sistemas de legisla\xe7\xe3o","4:14","/audiobooks/o-contrato-social/capitulo-20/audiobook-capitulo-20.mp3","/audiobooks/o-contrato-social/capitulo-20/capitulo-20.srt",!0)
A.bLo=new B.ai("o-contrato-social",20,"Cap\xedtulo 21 \u2014 Livro 2 - Capitulo XII: Divis\xe3o das leis","2:55","/audiobooks/o-contrato-social/capitulo-21/audiobook-capitulo-21.mp3","/audiobooks/o-contrato-social/capitulo-21/capitulo-21.srt",!0)
A.bLQ=new B.ai("o-contrato-social",21,"Cap\xedtulo 22 \u2014 Livro 3 - Capitulo I: Do governo em geral","11:45","/audiobooks/o-contrato-social/capitulo-22/audiobook-capitulo-22.mp3","/audiobooks/o-contrato-social/capitulo-22/capitulo-22.srt",!0)
A.bH1=new B.ai("o-contrato-social",22,"Cap\xedtulo 23 \u2014 Livro 3 - Capitulo II: Do princ\xedpio que constitui as diversas formas de governo","5:34","/audiobooks/o-contrato-social/capitulo-23/audiobook-capitulo-23.mp3","/audiobooks/o-contrato-social/capitulo-23/capitulo-23.srt",!0)
A.bIB=new B.ai("o-contrato-social",23,"Cap\xedtulo 24 \u2014 Livro 3 - Capitulo III: Divis\xe3o dos governos","2:42","/audiobooks/o-contrato-social/capitulo-24/audiobook-capitulo-24.mp3","/audiobooks/o-contrato-social/capitulo-24/capitulo-24.srt",!0)
A.bM_=new B.ai("o-contrato-social",24,"Cap\xedtulo 25 \u2014 Livro 3 - Capitulo IV: Da democracia","4:16","/audiobooks/o-contrato-social/capitulo-25/audiobook-capitulo-25.mp3","/audiobooks/o-contrato-social/capitulo-25/capitulo-25.srt",!0)
A.bGD=new B.ai("o-contrato-social",25,"Cap\xedtulo 26 \u2014 Livro 3 - Capitulo V: Da aristocracia","4:07","/audiobooks/o-contrato-social/capitulo-26/audiobook-capitulo-26.mp3","/audiobooks/o-contrato-social/capitulo-26/capitulo-26.srt",!0)
A.bEJ=new B.ai("o-contrato-social",26,"Cap\xedtulo 27 \u2014 Livro 3 - Capitulo VI: Da monarquia","11:51","/audiobooks/o-contrato-social/capitulo-27/audiobook-capitulo-27.mp3","/audiobooks/o-contrato-social/capitulo-27/capitulo-27.srt",!0)
A.bKy=new B.ai("o-contrato-social",27,"Cap\xedtulo 28 \u2014 Livro 3 - Capitulo VII: Dos governos mistos","2:10","/audiobooks/o-contrato-social/capitulo-28/audiobook-capitulo-28.mp3","/audiobooks/o-contrato-social/capitulo-28/capitulo-28.srt",!0)
A.bF1=new B.ai("o-contrato-social",28,"Cap\xedtulo 29 \u2014 Livro 3 - Capitulo VIII: Qualquer forma de governo n\xe3o \xe9 pr\xf3pria para cada pa\xeds","10:42","/audiobooks/o-contrato-social/capitulo-29/audiobook-capitulo-29.mp3","/audiobooks/o-contrato-social/capitulo-29/capitulo-29.srt",!0)
A.bKr=new B.ai("o-contrato-social",29,"Cap\xedtulo 30 \u2014 Livro 3 - Capitulo IX: Caracteres de um bom governo","2:03","/audiobooks/o-contrato-social/capitulo-30/audiobook-capitulo-30.mp3","/audiobooks/o-contrato-social/capitulo-30/capitulo-30.srt",!0)
A.bEr=new B.ai("o-contrato-social",30,"Cap\xedtulo 31 \u2014 Livro 3 - Capitulo X: Do abuso do governo e a sua propens\xe3o \xe0 degenera\xe7\xe3o","3:48","/audiobooks/o-contrato-social/capitulo-31/audiobook-capitulo-31.mp3","/audiobooks/o-contrato-social/capitulo-31/capitulo-31.srt",!0)
A.bFu=new B.ai("o-contrato-social",31,"Cap\xedtulo 32 \u2014 Livro 3 - Capitulo XI: Da morte do corpo pol\xedtico","2:27","/audiobooks/o-contrato-social/capitulo-32/audiobook-capitulo-32.mp3","/audiobooks/o-contrato-social/capitulo-32/capitulo-32.srt",!0)
A.bGc=new B.ai("o-contrato-social",32,"Cap\xedtulo 33 \u2014 Livro 3 - Capitulo XII: Como se mant\xe9m a autoridade soberana","1:58","/audiobooks/o-contrato-social/capitulo-33/audiobook-capitulo-33.mp3","/audiobooks/o-contrato-social/capitulo-33/capitulo-33.srt",!0)
A.bHX=new B.ai("o-contrato-social",33,"Cap\xedtulo 34 \u2014 Livro 3 - Capitulo XIII: Continua\xe7\xe3o","3:09","/audiobooks/o-contrato-social/capitulo-34/audiobook-capitulo-34.mp3","/audiobooks/o-contrato-social/capitulo-34/capitulo-34.srt",!0)
A.bJA=new B.ai("o-contrato-social",34,"Cap\xedtulo 35 \u2014 Livro 3 - Capitulo XIV: Continua\xe7\xe3o","1:42","/audiobooks/o-contrato-social/capitulo-35/audiobook-capitulo-35.mp3","/audiobooks/o-contrato-social/capitulo-35/capitulo-35.srt",!0)
A.bEL=new B.ai("o-contrato-social",35,"Cap\xedtulo 36 \u2014 Livro 3 - Capitulo XV: Dos deputados ou representantes","7:07","/audiobooks/o-contrato-social/capitulo-36/audiobook-capitulo-36.mp3","/audiobooks/o-contrato-social/capitulo-36/capitulo-36.srt",!0)
A.bG8=new B.ai("o-contrato-social",36,"Cap\xedtulo 37 \u2014 Livro 3 - Capitulo XVI: A institui\xe7\xe3o do governo n\xe3o \xe9 um contrato","2:22","/audiobooks/o-contrato-social/capitulo-37/audiobook-capitulo-37.mp3","/audiobooks/o-contrato-social/capitulo-37/capitulo-37.srt",!0)
A.bFF=new B.ai("o-contrato-social",37,"Cap\xedtulo 38 \u2014 Livro 3 - Capitulo XVII: Da institui\xe7\xe3o do governo","2:20","/audiobooks/o-contrato-social/capitulo-38/audiobook-capitulo-38.mp3","/audiobooks/o-contrato-social/capitulo-38/capitulo-38.srt",!0)
A.bJi=new B.ai("o-contrato-social",38,"Cap\xedtulo 39 \u2014 Livro 3 - Capitulo XVIII: Meios de prever as usurpa\xe7\xf5es do governo","3:50","/audiobooks/o-contrato-social/capitulo-39/audiobook-capitulo-39.mp3","/audiobooks/o-contrato-social/capitulo-39/capitulo-39.srt",!0)
A.bFo=new B.ai("o-contrato-social",39,"Cap\xedtulo 40 \u2014 Livro 4 - Capitulo I: A vontade geral \xe9 indestrut\xedvel","4:25","/audiobooks/o-contrato-social/capitulo-40/audiobook-capitulo-40.mp3","/audiobooks/o-contrato-social/capitulo-40/capitulo-40.srt",!0)
A.bKm=new B.ai("o-contrato-social",40,"Cap\xedtulo 41 \u2014 Livro 4 - Capitulo II: Dos sufr\xe1gios","5:40","/audiobooks/o-contrato-social/capitulo-41/audiobook-capitulo-41.mp3","/audiobooks/o-contrato-social/capitulo-41/capitulo-41.srt",!0)
A.bLs=new B.ai("o-contrato-social",41,"Cap\xedtulo 42 \u2014 Livro 4 - Capitulo III: Das elei\xe7\xf5es","4:13","/audiobooks/o-contrato-social/capitulo-42/audiobook-capitulo-42.mp3","/audiobooks/o-contrato-social/capitulo-42/capitulo-42.srt",!0)
A.bJE=new B.ai("o-contrato-social",42,"Cap\xedtulo 43 \u2014 Livro 4 - Capitulo IV: Dos com\xedcios romanos","21:33","/audiobooks/o-contrato-social/capitulo-43/audiobook-capitulo-43.mp3","/audiobooks/o-contrato-social/capitulo-43/capitulo-43.srt",!0)
A.bIj=new B.ai("o-contrato-social",43,"Cap\xedtulo 44 \u2014 Livro 4 - Capitulo V: Do tribunado","3:57","/audiobooks/o-contrato-social/capitulo-44/audiobook-capitulo-44.mp3","/audiobooks/o-contrato-social/capitulo-44/capitulo-44.srt",!0)
A.bJH=new B.ai("o-contrato-social",44,"Cap\xedtulo 45 \u2014 Livro 4 - Capitulo VI: Da ditadura","6:13","/audiobooks/o-contrato-social/capitulo-45/audiobook-capitulo-45.mp3","/audiobooks/o-contrato-social/capitulo-45/capitulo-45.srt",!0)
A.bKb=new B.ai("o-contrato-social",45,"Cap\xedtulo 46 \u2014 Livro 4 - Capitulo VII: Da censura","3:16","/audiobooks/o-contrato-social/capitulo-46/audiobook-capitulo-46.mp3","/audiobooks/o-contrato-social/capitulo-46/capitulo-46.srt",!0)
A.bHQ=new B.ai("o-contrato-social",46,"Cap\xedtulo 47 \u2014 Livro 4 - Capitulo VIII: Da religi\xe3o civil","21:27","/audiobooks/o-contrato-social/capitulo-47/audiobook-capitulo-47.mp3","/audiobooks/o-contrato-social/capitulo-47/capitulo-47.srt",!0)
A.bEw=new B.ai("o-contrato-social",47,"Cap\xedtulo 48 \u2014 Livro 4 - Capitulo IX: Conclus\xe3o","0:31","/audiobooks/o-contrato-social/capitulo-48/audiobook-capitulo-48.mp3","/audiobooks/o-contrato-social/capitulo-48/capitulo-48.srt",!0)
A.ciU=w([A.bL8,A.bKX,A.bJ9,A.bHJ,A.bEa,A.bLm,A.bEv,A.bHg,A.bGY,A.bL3,A.bG2,A.bH9,A.bJz,A.bEM,A.bGr,A.bF2,A.bES,A.bGa,A.bJO,A.bHi,A.bLo,A.bLQ,A.bH1,A.bIB,A.bM_,A.bGD,A.bEJ,A.bKy,A.bF1,A.bKr,A.bEr,A.bFu,A.bGc,A.bHX,A.bJA,A.bEL,A.bG8,A.bFF,A.bJi,A.bFo,A.bKm,A.bLs,A.bJE,A.bIj,A.bJH,A.bKb,A.bHQ,A.bEw],x.b)
A.bJ0=new B.ai("o-leviata",0,"Cap\xedtulo 01 \u2014 Introdu\xe7\xe3o","5:52","/audiobooks/o-leviata/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/o-leviata/capitulo-01/capitulo-01.srt",!0)
A.bGd=new B.ai("o-leviata",1,"Cap\xedtulo 02 \u2014 Cap\xedtulo I \u2014 Da sensa\xe7\xe3o","4:52","/audiobooks/o-leviata/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/o-leviata/capitulo-02/capitulo-02.srt",!0)
A.bJV=new B.ai("o-leviata",2,"Cap\xedtulo 03 \u2014 Cap\xedtulo II \u2014 Da imagina\xe7\xe3o","15:16","/audiobooks/o-leviata/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/o-leviata/capitulo-03/capitulo-03.srt",!0)
A.bLk=new B.ai("o-leviata",3,"Cap\xedtulo 04 \u2014 Cap\xedtulo III \u2014 Da consequ\xeancia ou cadeia de imagina\xe7\xf5es","12:41","/audiobooks/o-leviata/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/o-leviata/capitulo-04/capitulo-04.srt",!0)
A.bIq=new B.ai("o-leviata",4,"Cap\xedtulo 05 \u2014 Cap\xedtulo IV \u2014 Da linguagem","23:31","/audiobooks/o-leviata/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/o-leviata/capitulo-05/capitulo-05.srt",!0)
A.bJ8=new B.ai("o-leviata",5,"Cap\xedtulo 06 \u2014 Cap\xedtulo V \u2014 Da raz\xe3o e da ci\xeancia","17:18","/audiobooks/o-leviata/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/o-leviata/capitulo-06/capitulo-06.srt",!0)
A.bJ6=new B.ai("o-leviata",6,"Cap\xedtulo 07 \u2014 Cap\xedtulo VI \u2014 Da origem interna dos movimentos volunt\xe1rios vulgarmente chamados paix\xf5es: e da linguagem que os exprime","28:18","/audiobooks/o-leviata/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/o-leviata/capitulo-07/capitulo-07.srt",!0)
A.bGU=new B.ai("o-leviata",7,"Cap\xedtulo 08 \u2014 Cap\xedtulo VII \u2014 Dos fins ou resolu\xe7\xf5es do discurso","8:19","/audiobooks/o-leviata/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/o-leviata/capitulo-08/capitulo-08.srt",!0)
A.bIh=new B.ai("o-leviata",8,"Cap\xedtulo 09 \u2014 Cap\xedtulo VIII \u2014 Das virtudes vulgarmente chamadas intelectuais, e dos defeitos contr\xe1rios a estas","30:34","/audiobooks/o-leviata/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/o-leviata/capitulo-09/capitulo-09.srt",!0)
A.bKa=new B.ai("o-leviata",9,"Cap\xedtulo 10 \u2014 Cap\xedtulo IX \u2014 Dos diferentes objetos do conhecimento","1:25","/audiobooks/o-leviata/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/o-leviata/capitulo-10/capitulo-10.srt",!0)
A.bJq=new B.ai("o-leviata",10,"Cap\xedtulo 11 \u2014 Cap\xedtulo X \u2014 Do poder, valor, dignidade, honra e merecimento","21:42","/audiobooks/o-leviata/capitulo-11/audiobook-capitulo-11.mp3","/audiobooks/o-leviata/capitulo-11/capitulo-11.srt",!0)
A.bF8=new B.ai("o-leviata",11,"Cap\xedtulo 12 \u2014 Cap\xedtulo XI \u2014 Das diferen\xe7as de costumes","17:35","/audiobooks/o-leviata/capitulo-12/audiobook-capitulo-12.mp3","/audiobooks/o-leviata/capitulo-12/capitulo-12.srt",!0)
A.bEh=new B.ai("o-leviata",12,"Cap\xedtulo 13 \u2014 Cap\xedtulo XII \u2014 Da religi\xe3o","32:39","/audiobooks/o-leviata/capitulo-13/audiobook-capitulo-13.mp3","/audiobooks/o-leviata/capitulo-13/capitulo-13.srt",!0)
A.bFs=new B.ai("o-leviata",13,"Cap\xedtulo 14 \u2014 Cap\xedtulo XIII \u2014 Da condi\xe7\xe3o natural da humanidade relativamente \xe0 sua felicidade e mis\xe9ria","12:41","/audiobooks/o-leviata/capitulo-14/audiobook-capitulo-14.mp3","/audiobooks/o-leviata/capitulo-14/capitulo-14.srt",!0)
A.bLE=new B.ai("o-leviata",14,"Cap\xedtulo 15 \u2014 Cap\xedtulo XIV \u2014 Da primeira e segunda leis naturais, e dos contratos","28:33","/audiobooks/o-leviata/capitulo-15/audiobook-capitulo-15.mp3","/audiobooks/o-leviata/capitulo-15/capitulo-15.srt",!0)
A.bFK=new B.ai("o-leviata",15,"Cap\xedtulo 16 \u2014 Cap\xedtulo XV \u2014 De outras leis de natureza","34:23","/audiobooks/o-leviata/capitulo-16/audiobook-capitulo-16.mp3","/audiobooks/o-leviata/capitulo-16/capitulo-16.srt",!0)
A.bHl=new B.ai("o-leviata",16,"Cap\xedtulo 17 \u2014 Cap\xedtulo XVI \u2014 Das pessoas, autores e coisas personificadas","10:57","/audiobooks/o-leviata/capitulo-17/audiobook-capitulo-17.mp3","/audiobooks/o-leviata/capitulo-17/capitulo-17.srt",!0)
A.bH4=new B.ai("o-leviata",17,"Cap\xedtulo 18 \u2014 Cap\xedtulo XVII \u2014 Das causas, gera\xe7\xe3o e defini\xe7\xe3o de um Estado","12:34","/audiobooks/o-leviata/capitulo-18/audiobook-capitulo-18.mp3","/audiobooks/o-leviata/capitulo-18/capitulo-18.srt",!0)
A.bKd=new B.ai("o-leviata",18,"Cap\xedtulo 19 \u2014 Cap\xedtulo XVIII \u2014 Dos direitos dos soberanos por institui\xe7\xe3o","23:18","/audiobooks/o-leviata/capitulo-19/audiobook-capitulo-19.mp3","/audiobooks/o-leviata/capitulo-19/capitulo-19.srt",!0)
A.bHF=new B.ai("o-leviata",19,"Cap\xedtulo 20 \u2014 Cap\xedtulo XIX \u2014 Das diversas esp\xe9cies de governos por institui\xe7\xe3o, e da sucess\xe3o do poder soberano","27:29","/audiobooks/o-leviata/capitulo-20/audiobook-capitulo-20.mp3","/audiobooks/o-leviata/capitulo-20/capitulo-20.srt",!0)
A.bK0=new B.ai("o-leviata",20,"Cap\xedtulo 21 \u2014 Cap\xedtulo XX \u2014 Do dom\xednio paterno e desp\xf3tico","21:35","/audiobooks/o-leviata/capitulo-21/audiobook-capitulo-21.mp3","/audiobooks/o-leviata/capitulo-21/capitulo-21.srt",!0)
A.bJe=new B.ai("o-leviata",21,"Cap\xedtulo 22 \u2014 Cap\xedtulo XXI \u2014 Da liberdade dos s\xfaditos","27:25","/audiobooks/o-leviata/capitulo-22/audiobook-capitulo-22.mp3","/audiobooks/o-leviata/capitulo-22/capitulo-22.srt",!0)
A.bER=new B.ai("o-leviata",22,"Cap\xedtulo 23 \u2014 Cap\xedtulo XXII \u2014 Dos sistemas sujeitos, pol\xedticos e privados","30:58","/audiobooks/o-leviata/capitulo-23/audiobook-capitulo-23.mp3","/audiobooks/o-leviata/capitulo-23/capitulo-23.srt",!0)
A.bEg=new B.ai("o-leviata",23,"Cap\xedtulo 24 \u2014 Cap\xedtulo XXIII \u2014 Dos ministros p\xfablicos do poder soberano","12:00","/audiobooks/o-leviata/capitulo-24/audiobook-capitulo-24.mp3","/audiobooks/o-leviata/capitulo-24/capitulo-24.srt",!0)
A.bF7=new B.ai("o-leviata",24,"Cap\xedtulo 25 \u2014 Cap\xedtulo XXIV \u2014 Da nutri\xe7\xe3o e procria\xe7\xe3o de um Estado","15:43","/audiobooks/o-leviata/capitulo-25/audiobook-capitulo-25.mp3","/audiobooks/o-leviata/capitulo-25/capitulo-25.srt",!0)
A.bIf=new B.ai("o-leviata",25,"Cap\xedtulo 26 \u2014 Cap\xedtulo XXV \u2014 Do conselho","19:42","/audiobooks/o-leviata/capitulo-26/audiobook-capitulo-26.mp3","/audiobooks/o-leviata/capitulo-26/capitulo-26.srt",!0)
A.bJv=new B.ai("o-leviata",26,"Cap\xedtulo 27 \u2014 Cap\xedtulo XXVI \u2014 Das leis civis","51:56","/audiobooks/o-leviata/capitulo-27/audiobook-capitulo-27.mp3","/audiobooks/o-leviata/capitulo-27/capitulo-27.srt",!0)
A.bHj=new B.ai("o-leviata",27,"Cap\xedtulo 28 \u2014 Cap\xedtulo XXVII \u2014 Dos crimes, desculpas e atenuantes","38:24","/audiobooks/o-leviata/capitulo-28/audiobook-capitulo-28.mp3","/audiobooks/o-leviata/capitulo-28/capitulo-28.srt",!0)
A.bHs=new B.ai("o-leviata",28,"Cap\xedtulo 29 \u2014 Cap\xedtulo XXVIII \u2014 Das penas e das recompensas","19:40","/audiobooks/o-leviata/capitulo-29/audiobook-capitulo-29.mp3","/audiobooks/o-leviata/capitulo-29/capitulo-29.srt",!0)
A.bJQ=new B.ai("o-leviata",29,"Cap\xedtulo 30 \u2014 Cap\xedtulo XXIX \u2014 Das coisas que enfraquecem ou levam \xe0 dissolu\xe7\xe3o de um Estado","26:47","/audiobooks/o-leviata/capitulo-30/audiobook-capitulo-30.mp3","/audiobooks/o-leviata/capitulo-30/capitulo-30.srt",!0)
A.bF_=new B.ai("o-leviata",30,"Cap\xedtulo 31 \u2014 Cap\xedtulo XXX \u2014 Do cargo do soberano representante","39:41","/audiobooks/o-leviata/capitulo-31/audiobook-capitulo-31.mp3","/audiobooks/o-leviata/capitulo-31/capitulo-31.srt",!0)
A.bK5=new B.ai("o-leviata",31,"Cap\xedtulo 32 \u2014 Cap\xedtulo XXXI \u2014 Do reino de Deus por natureza","28:31","/audiobooks/o-leviata/capitulo-32/audiobook-capitulo-32.mp3","/audiobooks/o-leviata/capitulo-32/capitulo-32.srt",!0)
A.bLX=new B.ai("o-leviata",32,"Cap\xedtulo 33 \u2014 Cap\xedtulo XXXII \u2014 Dos princ\xedpios da pol\xedtica crist\xe3","13:09","/audiobooks/o-leviata/capitulo-33/audiobook-capitulo-33.mp3","/audiobooks/o-leviata/capitulo-33/capitulo-33.srt",!0)
A.bK9=new B.ai("o-leviata",33,"Cap\xedtulo 34 \u2014 Cap\xedtulo XXXIII \u2014 Do n\xfamero, antiguidade, alcance, autoridade e int\xe9rpretes dos livros das Sagradas Escrituras","28:58","/audiobooks/o-leviata/capitulo-34/audiobook-capitulo-34.mp3","/audiobooks/o-leviata/capitulo-34/capitulo-34.srt",!0)
A.bKc=new B.ai("o-leviata",34,"Cap\xedtulo 35 \u2014 Cap\xedtulo XXXIV \u2014 Do significado de esp\xedrito santo, anjo e inspira\xe7\xe3o nos livros das Santas Escrituras","34:19","/audiobooks/o-leviata/capitulo-35/audiobook-capitulo-35.mp3","/audiobooks/o-leviata/capitulo-35/capitulo-35.srt",!0)
A.bJX=new B.ai("o-leviata",35,"Cap\xedtulo 36 \u2014 Cap\xedtulo XXXV \u2014 Do significado de Reino de Deus, Santo nas Escrituras","21:26","/audiobooks/o-leviata/capitulo-36/audiobook-capitulo-36.mp3","/audiobooks/o-leviata/capitulo-36/capitulo-36.srt",!0)
A.bFr=new B.ai("o-leviata",36,"Cap\xedtulo 37 \u2014 Cap\xedtulo XXXVI \u2014 Da palavra de Deus e dos profetas","43:47","/audiobooks/o-leviata/capitulo-37/audiobook-capitulo-37.mp3","/audiobooks/o-leviata/capitulo-37/capitulo-37.srt",!0)
A.bHd=new B.ai("o-leviata",37,"Cap\xedtulo 38 \u2014 Cap\xedtulo XXXVII \u2014 Dos milagres e seu uso","19:31","/audiobooks/o-leviata/capitulo-38/audiobook-capitulo-38.mp3","/audiobooks/o-leviata/capitulo-38/capitulo-38.srt",!0)
A.bFa=new B.ai("o-leviata",38,"Cap\xedtulo 39 \u2014 Cap\xedtulo XXXVIII \u2014 Do significado de vida eterna, inferno, salva\xe7\xe3o, mundo vindouro e reden\xe7\xe3o nas Escrituras","43:16","/audiobooks/o-leviata/capitulo-39/audiobook-capitulo-39.mp3","/audiobooks/o-leviata/capitulo-39/capitulo-39.srt",!0)
A.bL_=new B.ai("o-leviata",39,"Cap\xedtulo 40 \u2014 Cap\xedtulo XXXIX \u2014 Do significado da palavra Igreja nas Escrituras","6:39","/audiobooks/o-leviata/capitulo-40/audiobook-capitulo-40.mp3","/audiobooks/o-leviata/capitulo-40/capitulo-40.srt",!0)
A.bI1=new B.ai("o-leviata",40,"Cap\xedtulo 41 \u2014 Cap\xedtulo XL \u2014 Dos direitos do reino de Deus em Abra\xe3o, Mois\xe9s, nos Sumos e nos Reis de Jud\xe1","26:55","/audiobooks/o-leviata/capitulo-41/audiobook-capitulo-41.mp3","/audiobooks/o-leviata/capitulo-41/capitulo-41.srt",!0)
A.bI_=new B.ai("o-leviata",41,"Cap\xedtulo 42 \u2014 Cap\xedtulo XLI \u2014 Da miss\xe3o de nosso aben\xe7oado Salvador","21:45","/audiobooks/o-leviata/capitulo-42/audiobook-capitulo-42.mp3","/audiobooks/o-leviata/capitulo-42/capitulo-42.srt",!0)
A.bKh=new B.ai("o-leviata",42,"Cap\xedtulo 43 \u2014 Cap\xedtulo XLII \u2014 Do poder eclesi\xe1stico","3:21:09","/audiobooks/o-leviata/capitulo-43/audiobook-capitulo-43.mp3","/audiobooks/o-leviata/capitulo-43/capitulo-43.srt",!0)
A.bKg=new B.ai("o-leviata",43,"Cap\xedtulo 44 \u2014 Cap\xedtulo XLIII \u2014 Do que \xe9 necess\xe1rio para algu\xe9m entrar no reino dos c\xe9us","39:06","/audiobooks/o-leviata/capitulo-44/audiobook-capitulo-44.mp3","/audiobooks/o-leviata/capitulo-44/capitulo-44.srt",!0)
A.bG5=new B.ai("o-leviata",44,"Cap\xedtulo 45 \u2014 Cap\xedtulo XLIV \u2014 Das trevas espirituais resultantes de m\xe1 interpreta\xe7\xe3o das Escrituras","1:06:55","/audiobooks/o-leviata/capitulo-45/audiobook-capitulo-45.mp3","/audiobooks/o-leviata/capitulo-45/capitulo-45.srt",!0)
A.bEp=new B.ai("o-leviata",45,"Cap\xedtulo 46 \u2014 Cap\xedtulo XLV \u2014 Das demonologia, e outros vest\xedgios da religi\xe3o dos gentios","51:55","/audiobooks/o-leviata/capitulo-46/audiobook-capitulo-46.mp3","/audiobooks/o-leviata/capitulo-46/capitulo-46.srt",!0)
A.bKG=new B.ai("o-leviata",46,"Cap\xedtulo 47 \u2014 Cap\xedtulo XLVI \u2014 Das trevas resultantes da v\xe3 filosofia e das tradi\xe7\xf5es fabulosas","47:11","/audiobooks/o-leviata/capitulo-47/audiobook-capitulo-47.mp3","/audiobooks/o-leviata/capitulo-47/capitulo-47.srt",!0)
A.bLU=new B.ai("o-leviata",47,"Cap\xedtulo 48 \u2014 Cap\xedtulo XLVII \u2014 Do benef\xedcio resultante de tais trevas, e a quem aproveita","24:24","/audiobooks/o-leviata/capitulo-48/audiobook-capitulo-48.mp3","/audiobooks/o-leviata/capitulo-48/capitulo-48.srt",!0)
A.bLh=new B.ai("o-leviata",48,"Cap\xedtulo 49 \u2014 Revis\xe3o e Conclus\xe3o","25:43","/audiobooks/o-leviata/capitulo-49/audiobook-capitulo-49.mp3","/audiobooks/o-leviata/capitulo-49/capitulo-49.srt",!0)
A.cyz=w([A.bJ0,A.bGd,A.bJV,A.bLk,A.bIq,A.bJ8,A.bJ6,A.bGU,A.bIh,A.bKa,A.bJq,A.bF8,A.bEh,A.bFs,A.bLE,A.bFK,A.bHl,A.bH4,A.bKd,A.bHF,A.bK0,A.bJe,A.bER,A.bEg,A.bF7,A.bIf,A.bJv,A.bHj,A.bHs,A.bJQ,A.bF_,A.bK5,A.bLX,A.bK9,A.bKc,A.bJX,A.bFr,A.bHd,A.bFa,A.bL_,A.bI1,A.bI_,A.bKh,A.bKg,A.bG5,A.bEp,A.bKG,A.bLU,A.bLh],x.b)
A.bKj=new B.ai("a-republica",0,"Apresenta\xe7\xe3o da Obra","0:42","/audiobooks/a-republica/intro.mp3","/audiobooks/a-republica/intro.srt",!0)
A.bGA=new B.ai("a-republica",1,"Livro I: Sobre a Justi\xe7a e o Interesse do Mais Forte","1:23:54","/audiobooks/a-republica/livro-01/audiobook-capitulo-01.mp3","/audiobooks/a-republica/livro-01/capitulo-01.srt",!0)
A.bHr=new B.ai("a-republica",2,"Livro II: O Mito do Anel de Giges e o Nascimento da Cidade","1:17:57","/audiobooks/a-republica/livro-02/audiobook-capitulo-02.mp3","/audiobooks/a-republica/livro-02/capitulo-02.srt",!0)
A.bM6=new B.ai("a-republica",3,"Livro III: A Educa\xe7\xe3o dos Guardi\xf5es e a Nobre Mentira","1:32:00","/audiobooks/a-republica/livro-03/audiobook-capitulo-03.mp3","/audiobooks/a-republica/livro-03/capitulo-03.srt",!0)
A.bL6=new B.ai("a-republica",4,"Livro IV: As Quatro Virtudes Cardeais e a Alma Tripartite","1:21:39","/audiobooks/a-republica/livro-04/audiobook-capitulo-04.mp3","/audiobooks/a-republica/livro-04/capitulo-04.srt",!0)
A.bH6=new B.ai("a-republica",5,"Livro V: A Comunidade de Mulheres e Filhos e o Rei Fil\xf3sofo","1:36:26","/audiobooks/a-republica/livro-05/audiobook-capitulo-05.mp3","/audiobooks/a-republica/livro-05/capitulo-05.srt",!0)
A.bLK=new B.ai("a-republica",6,"Livro VI: A Ideia do Bem e a Analogia da Linha Dividida","1:21:59","/audiobooks/a-republica/livro-06/audiobook-capitulo-06.mp3","/audiobooks/a-republica/livro-06/capitulo-06.srt",!0)
A.bH7=new B.ai("a-republica",7,"Livro VII: O Mito da Caverna e a Dial\xe9tica Superior","1:18:25","/audiobooks/a-republica/livro-07/audiobook-capitulo-07.mp3","/audiobooks/a-republica/livro-07/capitulo-07.srt",!0)
A.bGI=new B.ai("a-republica",8,"Livro VIII: A Degenera\xe7\xe3o dos Regimes Pol\xedticos","1:18:34","/audiobooks/a-republica/livro-08/audiobook-capitulo-08.mp3","/audiobooks/a-republica/livro-08/capitulo-08.srt",!0)
A.bL0=new B.ai("a-republica",9,"Livro IX: O Homem Tir\xe2nico e a Felicidade do Justo","1:06:48","/audiobooks/a-republica/livro-09/audiobook-capitulo-09.mp3","/audiobooks/a-republica/livro-09/capitulo-09.srt",!0)
A.bEz=new B.ai("a-republica",10,"Livro X: A Cr\xedtica \xe0 Poesia e o Mito de Er","1:18:17","/audiobooks/a-republica/livro-10/audiobook-capitulo-10.mp3","/audiobooks/a-republica/livro-10/capitulo-10.srt",!0)
A.cQC=w([A.bKj,A.bGA,A.bHr,A.bM6,A.bL6,A.bH6,A.bLK,A.bH7,A.bGI,A.bL0,A.bEz],x.b)
A.bFJ=new B.ai("o-espirito-das-leis",0,"Apresenta\xe7\xe3o da Obra","1:02","/audiobooks/o-espirito-das-leis/intro.mp3","/audiobooks/o-espirito-das-leis/intro.srt",!0)
A.bGN=new B.ai("o-espirito-das-leis",1,"Livro 1: Das leis em geral","14:56","/audiobooks/o-espirito-das-leis/livro-01/audiobook-capitulo-01.mp3","/audiobooks/o-espirito-das-leis/livro-01/capitulo-01.srt",!0)
A.bHq=new B.ai("o-espirito-das-leis",2,"Livro 2: Das leis que derivam diretamente da natureza do governo","23:44","/audiobooks/o-espirito-das-leis/livro-02/audiobook-capitulo-02.mp3","/audiobooks/o-espirito-das-leis/livro-02/capitulo-02.srt",!0)
A.bEj=new B.ai("o-espirito-das-leis",3,"Livro 3: Dos princ\xedpios dos tr\xeas governos","20:09","/audiobooks/o-espirito-das-leis/livro-03/audiobook-capitulo-03.mp3","/audiobooks/o-espirito-das-leis/livro-03/capitulo-03.srt",!0)
A.bHC=new B.ai("o-espirito-das-leis",4,"Livro 4: As leis da educa\xe7\xe3o devem ser relativas aos princ\xedpios do governo","22:47","/audiobooks/o-espirito-das-leis/livro-04/audiobook-capitulo-04.mp3","/audiobooks/o-espirito-das-leis/livro-04/capitulo-04.srt",!0)
A.bGB=new B.ai("o-espirito-das-leis",5,"Livro 5: As leis que o legislador cria devem ser relativas ao princ\xedpio de governo","1:04:36","/audiobooks/o-espirito-das-leis/livro-05/audiobook-capitulo-05.mp3","/audiobooks/o-espirito-das-leis/livro-05/capitulo-05.srt",!0)
A.bGi=new B.ai("o-espirito-das-leis",6,"Livro 6: Consequ\xeancias dos princ\xedpios dos diversos governos em rela\xe7\xe3o \xe0 simplicidade das leis civis e criminais, \xe0 forma dos julgamentos e ao estabelecimento das penas","47:22","/audiobooks/o-espirito-das-leis/livro-06/audiobook-capitulo-06.mp3","/audiobooks/o-espirito-das-leis/livro-06/capitulo-06.srt",!0)
A.bHc=new B.ai("o-espirito-das-leis",7,"Livro 7: Consequ\xeancias dos diferentes princ\xedpios dos tr\xeas governos em rela\xe7\xe3o \xe0s leis suntu\xe1rias, ao luxo e \xe0 condi\xe7\xe3o das mulheres","30:20","/audiobooks/o-espirito-das-leis/livro-07/audiobook-capitulo-07.mp3","/audiobooks/o-espirito-das-leis/livro-07/capitulo-07.srt",!0)
A.bEB=new B.ai("o-espirito-das-leis",8,"Livro 8: Da corrup\xe7\xe3o dos princ\xedpios dos tr\xeas governos","33:37","/audiobooks/o-espirito-das-leis/livro-08/audiobook-capitulo-08.mp3","/audiobooks/o-espirito-das-leis/livro-08/capitulo-08.srt",!0)
A.bGn=new B.ai("o-espirito-das-leis",9,"Livro 9: Das leis na rela\xe7\xe3o que possuem com a for\xe7a defensiva","14:29","/audiobooks/o-espirito-das-leis/livro-09/audiobook-capitulo-09.mp3","/audiobooks/o-espirito-das-leis/livro-09/capitulo-09.srt",!0)
A.bM3=new B.ai("o-espirito-das-leis",10,"Livro 10: Das leis na rela\xe7\xe3o que possuem com a for\xe7a ofensiva","31:58","/audiobooks/o-espirito-das-leis/livro-10/audiobook-capitulo-10.mp3","/audiobooks/o-espirito-das-leis/livro-10/capitulo-10.srt",!0)
A.bLA=new B.ai("o-espirito-das-leis",11,"Livro 11: Das leis que formam a liberdade pol\xedtica em sua rela\xe7\xe3o com a constitui\xe7\xe3o","1:12:43","/audiobooks/o-espirito-das-leis/livro-11/audiobook-capitulo-11.mp3","/audiobooks/o-espirito-das-leis/livro-11/capitulo-11.srt",!0)
A.bK8=new B.ai("o-espirito-das-leis",12,"Livro 12: Das leis que formam a liberdade pol\xedtica em sua rela\xe7\xe3o com o cidad\xe3o","49:30","/audiobooks/o-espirito-das-leis/livro-12/audiobook-capitulo-12.mp3","/audiobooks/o-espirito-das-leis/livro-12/capitulo-12.srt",!0)
A.bIZ=new B.ai("o-espirito-das-leis",13,"Livro 13: Das rela\xe7\xf5es que arrecada\xe7\xe3o dos tributos e o volume da receita p\xfablica possuem com a liberdade","31:05","/audiobooks/o-espirito-das-leis/livro-13/audiobook-capitulo-13.mp3","/audiobooks/o-espirito-das-leis/livro-13/capitulo-13.srt",!0)
A.bLI=new B.ai("o-espirito-das-leis",14,"Livro 14: Das leis em sua rela\xe7\xe3o com a natureza do clima","29:23","/audiobooks/o-espirito-das-leis/livro-14/audiobook-capitulo-14.mp3","/audiobooks/o-espirito-das-leis/livro-14/capitulo-14.srt",!0)
A.bEC=new B.ai("o-espirito-das-leis",15,"Livro 15: Como as leis da escravid\xe3o civil t\xeam rela\xe7\xe3o com a natureza do clima","35:57","/audiobooks/o-espirito-das-leis/livro-15/audiobook-capitulo-15.mp3","/audiobooks/o-espirito-das-leis/livro-15/capitulo-15.srt",!0)
A.bEi=new B.ai("o-espirito-das-leis",16,"Livro 16: Como as leis da escravid\xe3o dom\xe9stica t\xeam rela\xe7\xe3o com a natureza do clima","25:26","/audiobooks/o-espirito-das-leis/livro-16/audiobook-capitulo-16.mp3","/audiobooks/o-espirito-das-leis/livro-16/capitulo-16.srt",!0)
A.bHT=new B.ai("o-espirito-das-leis",17,"Livro 17: Como as leis da servid\xe3o pol\xedtica se relacionam com a natureza do clima","14:05","/audiobooks/o-espirito-das-leis/livro-17/audiobook-capitulo-17.mp3","/audiobooks/o-espirito-das-leis/livro-17/capitulo-17.srt",!0)
A.bG4=new B.ai("o-espirito-das-leis",18,"Livro 18: Das leis em sua rela\xe7\xe3o com a natureza do solo","45:52","/audiobooks/o-espirito-das-leis/livro-18/audiobook-capitulo-18.mp3","/audiobooks/o-espirito-das-leis/livro-18/capitulo-18.srt",!0)
A.bHH=new B.ai("o-espirito-das-leis",19,"Livro 19: Das leis em sua rela\xe7\xe3o com os princ\xedpios que formam o esp\xedrito geral, os costumes e as maneiras de uma na\xe7\xe3o","54:10","/audiobooks/o-espirito-das-leis/livro-19/audiobook-capitulo-19.mp3","/audiobooks/o-espirito-das-leis/livro-19/capitulo-19.srt",!0)
A.bJd=new B.ai("o-espirito-das-leis",20,"Livro 20: Das leis em suas rela\xe7\xf5es com o com\xe9rcio considerado em sua natureza e suas distin\xe7\xf5es","32:52","/audiobooks/o-espirito-das-leis/livro-20/audiobook-capitulo-20.mp3","/audiobooks/o-espirito-das-leis/livro-20/capitulo-20.srt",!0)
A.bJI=new B.ai("o-espirito-das-leis",21,"Livro 21: Das leis em sua rela\xe7\xe3o com o com\xe9rcio considerado nas revolu\xe7\xf5es que sofreu no mundo","1:33:21","/audiobooks/o-espirito-das-leis/livro-21/audiobook-capitulo-21.mp3","/audiobooks/o-espirito-das-leis/livro-21/capitulo-21.srt",!0)
A.bIV=new B.ai("o-espirito-das-leis",22,"Livro 22: Das leis em sua rela\xe7\xe3o com o uso da moeda","1:05:25","/audiobooks/o-espirito-das-leis/livro-22/audiobook-capitulo-22.mp3","/audiobooks/o-espirito-das-leis/livro-22/capitulo-22.srt",!0)
A.bHI=new B.ai("o-espirito-das-leis",23,"Livro 23: Das leis em sua rela\xe7\xe3o com o n\xfamero de habitantes","55:32","/audiobooks/o-espirito-das-leis/livro-23/audiobook-capitulo-23.mp3","/audiobooks/o-espirito-das-leis/livro-23/capitulo-23.srt",!0)
A.bLt=new B.ai("o-espirito-das-leis",24,"Livro 24: Das leis em sua rela\xe7\xe3o com a religi\xe3o estabelecida em cada pa\xeds, considerada em suas pr\xe1ticas e em si mesma","37:24","/audiobooks/o-espirito-das-leis/livro-24/audiobook-capitulo-24.mp3","/audiobooks/o-espirito-das-leis/livro-24/capitulo-24.srt",!0)
A.bL2=new B.ai("o-espirito-das-leis",25,"Livro 25: Das leis em sua rela\xe7\xe3o com o estabelecimento da religi\xe3o de cada pa\xeds e com sua pol\xedcia externa","30:08","/audiobooks/o-espirito-das-leis/livro-25/audiobook-capitulo-25.mp3","/audiobooks/o-espirito-das-leis/livro-25/capitulo-25.srt",!0)
A.bG3=new B.ai("o-espirito-das-leis",26,"Livro 26: Das leis na rela\xe7\xe3o que devem ter com a ordem de coisas sobre as quais legislam","50:21","/audiobooks/o-espirito-das-leis/livro-26/audiobook-capitulo-26.mp3","/audiobooks/o-espirito-das-leis/livro-26/capitulo-26.srt",!0)
A.bEN=new B.ai("o-espirito-das-leis",27,"Livro 27: Da origem e das revolu\xe7\xf5es das leis dos romanos sobre as sucess\xf5es","22:36","/audiobooks/o-espirito-das-leis/livro-27/audiobook-capitulo-27.mp3","/audiobooks/o-espirito-das-leis/livro-27/capitulo-27.srt",!0)
A.bIw=new B.ai("o-espirito-das-leis",28,"Livro 28: Da origem e das revolu\xe7\xf5es das leis civis entre os franceses","2:17:09","/audiobooks/o-espirito-das-leis/livro-28/audiobook-capitulo-28.mp3","/audiobooks/o-espirito-das-leis/livro-28/capitulo-28.srt",!0)
A.bFE=new B.ai("o-espirito-das-leis",29,"Livro 29: Da maneira de compor as leis","32:01","/audiobooks/o-espirito-das-leis/livro-29/audiobook-capitulo-29.mp3","/audiobooks/o-espirito-das-leis/livro-29/capitulo-29.srt",!0)
A.bJS=new B.ai("o-espirito-das-leis",30,"Livro 30: Teoria das leis feudais entre os francos em sua rela\xe7\xe3o com o estabelecimento da monarquia","1:40:25","/audiobooks/o-espirito-das-leis/livro-30/audiobook-capitulo-30.mp3","/audiobooks/o-espirito-das-leis/livro-30/capitulo-30.srt",!0)
A.bJ1=new B.ai("o-espirito-das-leis",31,"Livro 31: Teorias das leis feudais entre os francos, em suas revolu\xe7\xf5es de sua monarquia","1:44:16","/audiobooks/o-espirito-das-leis/livro-31/audiobook-capitulo-31.mp3","/audiobooks/o-espirito-das-leis/livro-31/capitulo-31.srt",!0)
A.cu2=w([A.bFJ,A.bGN,A.bHq,A.bEj,A.bHC,A.bGB,A.bGi,A.bHc,A.bEB,A.bGn,A.bM3,A.bLA,A.bK8,A.bIZ,A.bLI,A.bEC,A.bEi,A.bHT,A.bG4,A.bHH,A.bJd,A.bJI,A.bIV,A.bHI,A.bLt,A.bL2,A.bG3,A.bEN,A.bIw,A.bFE,A.bJS,A.bJ1],x.b)
A.bK4=new B.ai("o-que-e-direito",0,"Apresenta\xe7\xe3o da Obra","1:21","/audiobooks/o-que-e-direito/intro.mp3","/audiobooks/o-que-e-direito/intro.srt",!0)
A.bGC=new B.ai("o-que-e-direito",1,"Se\xe7\xe3o 1: Direito e Lei","12:38","/audiobooks/o-que-e-direito/secao-01/audiobook-capitulo-01.mp3","/audiobooks/o-que-e-direito/secao-01/capitulo-01.srt",!0)
A.bJf=new B.ai("o-que-e-direito",2,"Se\xe7\xe3o 2: Ideologias Jur\xeddicas","24:10","/audiobooks/o-que-e-direito/secao-02/audiobook-capitulo-02.mp3","/audiobooks/o-que-e-direito/secao-02/capitulo-02.srt",!0)
A.bJu=new B.ai("o-que-e-direito",3,"Se\xe7\xe3o 3: Principais Modelos de Ideologia Jur\xeddica","53:10","/audiobooks/o-que-e-direito/secao-03/audiobook-capitulo-03.mp3","/audiobooks/o-que-e-direito/secao-03/capitulo-03.srt",!0)
A.bEk=new B.ai("o-que-e-direito",4,"Se\xe7\xe3o 4: Sociologia e Direito","36:14","/audiobooks/o-que-e-direito/secao-04/audiobook-capitulo-04.mp3","/audiobooks/o-que-e-direito/secao-04/capitulo-04.srt",!0)
A.bJP=new B.ai("o-que-e-direito",5,"Se\xe7\xe3o 5: A Dial\xe9tica Social do Direito","54:33","/audiobooks/o-que-e-direito/secao-05/audiobook-capitulo-05.mp3","/audiobooks/o-que-e-direito/secao-05/capitulo-05.srt",!0)
A.bF0=new B.ai("o-que-e-direito",6,"Se\xe7\xe3o 6: Indica\xe7\xf5es para Leitura","4:24","/audiobooks/o-que-e-direito/secao-06/audiobook-capitulo-06.mp3","/audiobooks/o-que-e-direito/secao-06/capitulo-06.srt",!0)
A.bJc=new B.ai("o-que-e-direito",7,"Se\xe7\xe3o 7: Sobre o Autor","1:10","/audiobooks/o-que-e-direito/secao-07/audiobook-capitulo-07.mp3","/audiobooks/o-que-e-direito/secao-07/capitulo-07.srt",!0)
A.cD8=w([A.bK4,A.bGC,A.bJf,A.bJu,A.bEk,A.bJP,A.bF0,A.bJc],x.b)
A.bJB=new B.ai("acesso-a-justica",0,"Apresenta\xe7\xe3o da Obra","0:44","/audiobooks/acesso-a-justica/intro.mp3","/audiobooks/acesso-a-justica/intro.srt",!0)
A.bHY=new B.ai("acesso-a-justica",1,"Cap\xedtulo 1: Introdu\xe7\xe3o","2:56","/audiobooks/acesso-a-justica/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/acesso-a-justica/capitulo-01/capitulo-01.srt",!0)
A.bLV=new B.ai("acesso-a-justica",2,"Cap\xedtulo 2: A Evolu\xe7\xe3o do Conceito Te\xf3rico de Acesso \xe0 Justi\xe7a","6:40","/audiobooks/acesso-a-justica/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/acesso-a-justica/capitulo-02/capitulo-02.srt",!0)
A.bEU=new B.ai("acesso-a-justica",3,"Cap\xedtulo 3: O Significado de um Direito ao Acesso Efetivo: Obst\xe1culos a Superar","20:12","/audiobooks/acesso-a-justica/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/acesso-a-justica/capitulo-03/capitulo-03.srt",!0)
A.bKD=new B.ai("acesso-a-justica",4,"Cap\xedtulo 4: As Solu\xe7\xf5es Pr\xe1ticas para os Problemas de Acesso \xe0 Justi\xe7a","1:01:22","/audiobooks/acesso-a-justica/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/acesso-a-justica/capitulo-04/capitulo-04.srt",!0)
A.bKJ=new B.ai("acesso-a-justica",5,"Cap\xedtulo 5: Tend\xeancias no Uso do Enfoque de Acesso \xe0 Justi\xe7a","1:51:02","/audiobooks/acesso-a-justica/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/acesso-a-justica/capitulo-05/capitulo-05.srt",!0)
A.bIv=new B.ai("acesso-a-justica",6,"Cap\xedtulo 6: Limita\xe7\xf5es e Riscos do Enfoque: Uma Advert\xeancia Final","8:19","/audiobooks/acesso-a-justica/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/acesso-a-justica/capitulo-06/capitulo-06.srt",!0)
A.ck6=w([A.bJB,A.bHY,A.bLV,A.bEU,A.bKD,A.bKJ,A.bIv],x.b)
A.bID=new B.ai("justica-o-que-e-fazer-a-coisa-certa",0,"Apresenta\xe7\xe3o da Obra","0:49","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/intro.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/intro.srt",!0)
A.bF5=new B.ai("justica-o-que-e-fazer-a-coisa-certa",1,"Cap\xedtulo 01 \u2014 Fazendo a coisa certa","1:10:18","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-01/capitulo-01.srt",!0)
A.bFL=new B.ai("justica-o-que-e-fazer-a-coisa-certa",2,"Cap\xedtulo 02 \u2014 O princ\xedpio da m\xe1xima felicidade - O utilitarismo","1:05:16","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-02/capitulo-02.srt",!0)
A.bFd=new B.ai("justica-o-que-e-fazer-a-coisa-certa",3,"Cap\xedtulo 03 \u2014 Somos donos de n\xf3s mesmos - A ideologia libert\xe1ria","41:40","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-03/capitulo-03.srt",!0)
A.bFO=new B.ai("justica-o-que-e-fazer-a-coisa-certa",4,"Cap\xedtulo 04 \u2014 Prestadores de servi\xe7o - O mercado e conceitos morais","1:08:06","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-04/capitulo-04.srt",!0)
A.bI9=new B.ai("justica-o-que-e-fazer-a-coisa-certa",5,"Cap\xedtulo 05 \u2014 O que importa \xe9 o motivo - Immanuel Kant","1:32:01","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-05/capitulo-05.srt",!0)
A.bHM=new B.ai("justica-o-que-e-fazer-a-coisa-certa",6,"Cap\xedtulo 06 \u2014 A quest\xe3o da equidade - John Rawls","1:04:07","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-06/capitulo-06.srt",!0)
A.bLj=new B.ai("justica-o-que-e-fazer-a-coisa-certa",7,"Cap\xedtulo 07 \u2014 A a\xe7\xe3o afirmativa em quest\xe3o","40:56","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-07/capitulo-07.srt",!0)
A.bJY=new B.ai("justica-o-que-e-fazer-a-coisa-certa",8,"Cap\xedtulo 08 \u2014 Quem merece o qu\xea - Arist\xf3teles","58:20","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-08/capitulo-08.srt",!0)
A.bG6=new B.ai("justica-o-que-e-fazer-a-coisa-certa",9,"Cap\xedtulo 09 \u2014 O que devemos uns aos outros - Dilemas de lealdade","1:30:35","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-09/capitulo-09.srt",!0)
A.bHz=new B.ai("justica-o-que-e-fazer-a-coisa-certa",10,"Cap\xedtulo 10 \u2014 A justi\xe7a e o bem comum","1:02:32","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/justica-o-que-e-fazer-a-coisa-certa/capitulo-10/capitulo-10.srt",!0)
A.cqZ=w([A.bID,A.bF5,A.bFL,A.bFd,A.bFO,A.bI9,A.bHM,A.bLj,A.bJY,A.bG6,A.bHz],x.b)
A.bI0=new B.ai("introducao-ao-estudo-do-direito",0,"Apresenta\xe7\xe3o da Obra","0:47","/audiobooks/introducao-ao-estudo-do-direito/intro.mp3","/audiobooks/introducao-ao-estudo-do-direito/intro.srt",!0)
A.bKH=new B.ai("introducao-ao-estudo-do-direito",1,"Cap\xedtulo 01 \u2014 Introdu\xe7\xe3o","18:45","/audiobooks/introducao-ao-estudo-do-direito/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/introducao-ao-estudo-do-direito/capitulo-01/capitulo-01.srt",!0)
A.bKU=new B.ai("introducao-ao-estudo-do-direito",2,"Cap\xedtulo 02 \u2014 A Universalidade do fen\xf4meno jur\xeddico","34:08","/audiobooks/introducao-ao-estudo-do-direito/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/introducao-ao-estudo-do-direito/capitulo-02/capitulo-02.srt",!0)
A.bHP=new B.ai("introducao-ao-estudo-do-direito",3,"Cap\xedtulo 03 \u2014 O direito como objeto de conhecimento: perfil hist\xf3rico","53:58","/audiobooks/introducao-ao-estudo-do-direito/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/introducao-ao-estudo-do-direito/capitulo-03/capitulo-03.srt",!0)
A.bKe=new B.ai("introducao-ao-estudo-do-direito",4,"Cap\xedtulo 04 \u2014 Ci\xeancia dogm\xe1tica do direito e seu estatuto te\xf3rico","18:01","/audiobooks/introducao-ao-estudo-do-direito/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/introducao-ao-estudo-do-direito/capitulo-04/capitulo-04.srt",!0)
A.bGJ=new B.ai("introducao-ao-estudo-do-direito",5,"Cap\xedtulo 05 \u2014 Dogm\xe1tica Anal\xedtica ou a Ci\xeancia do Direito como Teoria da Norma","","/audiobooks/introducao-ao-estudo-do-direito/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/introducao-ao-estudo-do-direito/capitulo-05/capitulo-05.srt",!1)
A.bM2=new B.ai("introducao-ao-estudo-do-direito",6,"Cap\xedtulo 06 \u2014 Dogm\xe1tica hermen\xeautica ou a ci\xeancia do direito como teoria da interpreta\xe7\xe3o","2:26:08","/audiobooks/introducao-ao-estudo-do-direito/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/introducao-ao-estudo-do-direito/capitulo-06/capitulo-06.srt",!0)
A.bJ_=new B.ai("introducao-ao-estudo-do-direito",7,"Cap\xedtulo 07 \u2014 Dogm\xe1tica da decis\xe3o ou teoria dogm\xe1tica da argumenta\xe7\xe3o jur\xeddica","1:31:42","/audiobooks/introducao-ao-estudo-do-direito/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/introducao-ao-estudo-do-direito/capitulo-07/capitulo-07.srt",!0)
A.bKq=new B.ai("introducao-ao-estudo-do-direito",8,"Cap\xedtulo 08 \u2014 A moralidade do direito","20:22","/audiobooks/introducao-ao-estudo-do-direito/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/introducao-ao-estudo-do-direito/capitulo-08/capitulo-08.srt",!0)
A.ceL=w([A.bI0,A.bKH,A.bKU,A.bHP,A.bKe,A.bGJ,A.bM2,A.bJ_,A.bKq],x.b)
A.bG0=new B.ai("vigiar-e-punir",0,"Apresenta\xe7\xe3o da Obra","0:36","/audiobooks/vigiar-e-punir/intro.mp3","/audiobooks/vigiar-e-punir/intro.srt",!0)
A.bHW=new B.ai("vigiar-e-punir",1,"Cap\xedtulo 01 \u2014 Nota de apresenta\xe7\xe3o","40:00","/audiobooks/vigiar-e-punir/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/vigiar-e-punir/capitulo-01/capitulo-01.srt",!0)
A.bKs=new B.ai("vigiar-e-punir",2,"Cap\xedtulo 02 \u2014 O Corpo dos Condenados","1:26:18","/audiobooks/vigiar-e-punir/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/vigiar-e-punir/capitulo-02/capitulo-02.srt",!0)
A.bJU=new B.ai("vigiar-e-punir",3,"Cap\xedtulo 03 \u2014 O Espet\xe1culo dos Supl\xedcios","2:03:37","/audiobooks/vigiar-e-punir/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/vigiar-e-punir/capitulo-03/capitulo-03.srt",!0)
A.bKW=new B.ai("vigiar-e-punir",4,"Cap\xedtulo 04 \u2014 A Puni\xe7\xe3o Generalizada","1:52:59","/audiobooks/vigiar-e-punir/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/vigiar-e-punir/capitulo-04/capitulo-04.srt",!0)
A.bJF=new B.ai("vigiar-e-punir",5,"Cap\xedtulo 05 \u2014 A Brandura das Penas","1:51:52","/audiobooks/vigiar-e-punir/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/vigiar-e-punir/capitulo-05/capitulo-05.srt",!0)
A.bIp=new B.ai("vigiar-e-punir",6,"Cap\xedtulo 06 \u2014 Os Corpos D\xf3ceis","1:58:50","/audiobooks/vigiar-e-punir/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/vigiar-e-punir/capitulo-06/capitulo-06.srt",!0)
A.bHk=new B.ai("vigiar-e-punir",7,"Cap\xedtulo 07 \u2014 Os Meios do Bom Adestramento","1:16:35","/audiobooks/vigiar-e-punir/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/vigiar-e-punir/capitulo-07/capitulo-07.srt",!0)
A.bIJ=new B.ai("vigiar-e-punir",8,"Cap\xedtulo 08 \u2014 O Panoptismo","1:42:36","/audiobooks/vigiar-e-punir/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/vigiar-e-punir/capitulo-08/capitulo-08.srt",!0)
A.bFZ=new B.ai("vigiar-e-punir",9,"Cap\xedtulo 09 \u2014 Sobre as Institui\xe7\xf5es Completas e Austeras","1:32:03","/audiobooks/vigiar-e-punir/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/vigiar-e-punir/capitulo-09/capitulo-09.srt",!0)
A.bI5=new B.ai("vigiar-e-punir",10,"Cap\xedtulo 10 \u2014 Ilegalidades e Delinqu\xeancia","2:11:25","/audiobooks/vigiar-e-punir/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/vigiar-e-punir/capitulo-10/capitulo-10.srt",!0)
A.bJK=new B.ai("vigiar-e-punir",11,"Cap\xedtulo 11 \u2014 O Sistema Prisional","48:25","/audiobooks/vigiar-e-punir/capitulo-11/audiobook-capitulo-11.mp3","/audiobooks/vigiar-e-punir/capitulo-11/capitulo-11.srt",!0)
A.cPB=w([A.bG0,A.bHW,A.bKs,A.bJU,A.bKW,A.bJF,A.bIp,A.bHk,A.bIJ,A.bFZ,A.bI5,A.bJK],x.b)
A.bKl=new B.ai("sobre-a-liberdade",0,"Apresenta\xe7\xe3o da Obra","1:04","/audiobooks/sobre-a-liberdade/intro.mp3","/audiobooks/sobre-a-liberdade/intro.srt",!0)
A.bJ3=new B.ai("sobre-a-liberdade",1,"Cap\xedtulo 00 \u2014 Introdu\xe7\xe3o","32:46","/audiobooks/sobre-a-liberdade/capitulo-00/audiobook-capitulo-00.mp3","/audiobooks/sobre-a-liberdade/capitulo-00/capitulo-00.srt",!0)
A.bI6=new B.ai("sobre-a-liberdade",2,"Cap\xedtulo 01 \u2014 Cap\xedtulo I - Introdu\xe7\xe3o","39:39","/audiobooks/sobre-a-liberdade/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/sobre-a-liberdade/capitulo-01/capitulo-01.srt",!0)
A.bJN=new B.ai("sobre-a-liberdade",3,"Cap\xedtulo 02 \u2014 Cap\xedtulo II - Sobre a liberdade de pensamento e discuss\xe3o","1:51:58","/audiobooks/sobre-a-liberdade/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/sobre-a-liberdade/capitulo-02/capitulo-02.srt",!0)
A.bGZ=new B.ai("sobre-a-liberdade",4,"Cap\xedtulo 03 \u2014 Cap\xedtulo III - Sobre a individualidade como um dos elementos do bem-estar","54:21","/audiobooks/sobre-a-liberdade/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/sobre-a-liberdade/capitulo-03/capitulo-03.srt",!0)
A.bGp=new B.ai("sobre-a-liberdade",5,"Cap\xedtulo 04 \u2014 Cap\xedtulo IV - Sobre os limites da autoridade da sociedade sobre o indiv\xedduo","54:06","/audiobooks/sobre-a-liberdade/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/sobre-a-liberdade/capitulo-04/capitulo-04.srt",!0)
A.bK7=new B.ai("sobre-a-liberdade",6,"Cap\xedtulo 05 \u2014 Cap\xedtulo V - Aplica\xe7\xf5es","1:03:51","/audiobooks/sobre-a-liberdade/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/sobre-a-liberdade/capitulo-05/capitulo-05.srt",!0)
A.cm6=w([A.bKl,A.bJ3,A.bI6,A.bJN,A.bGZ,A.bGp,A.bK7],x.b)
A.bIX=new B.ai("o-processo",0,"Apresenta\xe7\xe3o da Obra","0:54","/audiobooks/o-processo/intro.mp3","/audiobooks/o-processo/intro.srt",!0)
A.bFU=new B.ai("o-processo",1,"Cap\xedtulo 01 \u2014 Deten\xe7\xe3o. Conversa com a senhora Grubach. Depois com a senhorita B\xfcrstner","1:04:24","/audiobooks/o-processo/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/o-processo/capitulo-01/capitulo-01.srt",!0)
A.bFI=new B.ai("o-processo",2,"Cap\xedtulo 02 \u2014 Primeiro inqu\xe9rito","37:24","/audiobooks/o-processo/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/o-processo/capitulo-02/capitulo-02.srt",!0)
A.bIr=new B.ai("o-processo",3,"Cap\xedtulo 03 \u2014 Na sala de audi\xeancia vazia. O estudante. Os cart\xf3rios","55:31","/audiobooks/o-processo/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/o-processo/capitulo-03/capitulo-03.srt",!0)
A.bEo=new B.ai("o-processo",4,"Cap\xedtulo 04 \u2014 A amiga da senhorita B\xfcrstner","17:55","/audiobooks/o-processo/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/o-processo/capitulo-04/capitulo-04.srt",!0)
A.bIT=new B.ai("o-processo",5,"Cap\xedtulo 05 \u2014 O espancador","15:24","/audiobooks/o-processo/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/o-processo/capitulo-05/capitulo-05.srt",!0)
A.bJl=new B.ai("o-processo",6,"Cap\xedtulo 06 \u2014 O tio. Leni","49:12","/audiobooks/o-processo/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/o-processo/capitulo-06/capitulo-06.srt",!0)
A.bEV=new B.ai("o-processo",7,"Cap\xedtulo 07 \u2014 O advogado. O industrial. O pintor","1:58:18","/audiobooks/o-processo/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/o-processo/capitulo-07/capitulo-07.srt",!0)
A.bKx=new B.ai("o-processo",8,"Cap\xedtulo 08 \u2014 O comerciante Block. Dispensa do advogado","1:13:26","/audiobooks/o-processo/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/o-processo/capitulo-08/capitulo-08.srt",!0)
A.bJa=new B.ai("o-processo",9,"Cap\xedtulo 09 \u2014 Na catedral","56:50","/audiobooks/o-processo/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/o-processo/capitulo-09/capitulo-09.srt",!0)
A.bJj=new B.ai("o-processo",10,"Cap\xedtulo 10 \u2014 Fim","12:25","/audiobooks/o-processo/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/o-processo/capitulo-10/capitulo-10.srt",!0)
A.chF=w([A.bIX,A.bFU,A.bFI,A.bIr,A.bEo,A.bIT,A.bJl,A.bEV,A.bKx,A.bJa,A.bJj],x.b)
A.bIt=new B.ai("crime-e-castigo",0,"Apresenta\xe7\xe3o da Obra","0:46","/audiobooks/crime-e-castigo/intro.mp3","/audiobooks/crime-e-castigo/intro.srt",!0)
A.bIn=new B.ai("crime-e-castigo",1,"Cap\xedtulo 01 \u2014 Primeira parte, Cap\xedtulo I","22:08","/audiobooks/crime-e-castigo/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/crime-e-castigo/capitulo-01/capitulo-01.srt",!0)
A.bGt=new B.ai("crime-e-castigo",2,"Cap\xedtulo 02 \u2014 Primeira parte, Cap\xedtulo II","48:36","/audiobooks/crime-e-castigo/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/crime-e-castigo/capitulo-02/capitulo-02.srt",!0)
A.bGm=new B.ai("crime-e-castigo",3,"Cap\xedtulo 03 \u2014 Primeira parte, Cap\xedtulo III","36:37","/audiobooks/crime-e-castigo/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/crime-e-castigo/capitulo-03/capitulo-03.srt",!0)
A.bIx=new B.ai("crime-e-castigo",4,"Cap\xedtulo 04 \u2014 Primeira parte, Cap\xedtulo IV","36:47","/audiobooks/crime-e-castigo/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/crime-e-castigo/capitulo-04/capitulo-04.srt",!0)
A.bLn=new B.ai("crime-e-castigo",5,"Cap\xedtulo 05 \u2014 Primeira parte, Cap\xedtulo V","29:33","/audiobooks/crime-e-castigo/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/crime-e-castigo/capitulo-05/capitulo-05.srt",!0)
A.bIO=new B.ai("crime-e-castigo",6,"Cap\xedtulo 06 \u2014 Primeira parte, Cap\xedtulo VI","34:49","/audiobooks/crime-e-castigo/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/crime-e-castigo/capitulo-06/capitulo-06.srt",!0)
A.bIF=new B.ai("crime-e-castigo",7,"Cap\xedtulo 07 \u2014 Primeira parte, Cap\xedtulo VII","33:30","/audiobooks/crime-e-castigo/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/crime-e-castigo/capitulo-07/capitulo-07.srt",!0)
A.bIH=new B.ai("crime-e-castigo",8,"Cap\xedtulo 08 \u2014 Segunda parte, Cap\xedtulo I","47:26","/audiobooks/crime-e-castigo/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/crime-e-castigo/capitulo-08/capitulo-08.srt",!0)
A.bLx=new B.ai("crime-e-castigo",9,"Cap\xedtulo 09 \u2014 Segunda parte, Cap\xedtulo II","31:16","/audiobooks/crime-e-castigo/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/crime-e-castigo/capitulo-09/capitulo-09.srt",!0)
A.bE9=new B.ai("crime-e-castigo",10,"Cap\xedtulo 10 \u2014 Segunda parte, Cap\xedtulo III","1:07:42","/audiobooks/crime-e-castigo/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/crime-e-castigo/capitulo-10/capitulo-10.srt",!0)
A.bEm=new B.ai("crime-e-castigo",11,"Cap\xedtulo 11 \u2014 Segunda parte, Cap\xedtulo IV","32:04","/audiobooks/crime-e-castigo/capitulo-11/audiobook-capitulo-11.mp3","/audiobooks/crime-e-castigo/capitulo-11/capitulo-11.srt",!0)
A.bKB=new B.ai("crime-e-castigo",12,"Cap\xedtulo 12 \u2014 Segunda parte, Cap\xedtulo V","58:18","/audiobooks/crime-e-castigo/capitulo-12/audiobook-capitulo-12.mp3","/audiobooks/crime-e-castigo/capitulo-12/capitulo-12.srt",!0)
A.bGE=new B.ai("crime-e-castigo",13,"Cap\xedtulo 13 \u2014 Segunda parte, Cap\xedtulo VI","50:13","/audiobooks/crime-e-castigo/capitulo-13/audiobook-capitulo-13.mp3","/audiobooks/crime-e-castigo/capitulo-13/capitulo-13.srt",!0)
A.bIa=new B.ai("crime-e-castigo",14,"Cap\xedtulo 14 \u2014 Terceira parte, Cap\xedtulo I","56:21","/audiobooks/crime-e-castigo/capitulo-14/audiobook-capitulo-14.mp3","/audiobooks/crime-e-castigo/capitulo-14/capitulo-14.srt",!0)
A.bFq=new B.ai("crime-e-castigo",15,"Cap\xedtulo 15 \u2014 Terceira parte, Cap\xedtulo II","28:42","/audiobooks/crime-e-castigo/capitulo-15/audiobook-capitulo-15.mp3","/audiobooks/crime-e-castigo/capitulo-15/capitulo-15.srt",!0)
A.bFX=new B.ai("crime-e-castigo",16,"Cap\xedtulo 16 \u2014 Terceira parte, Cap\xedtulo III","18:12","/audiobooks/crime-e-castigo/capitulo-16/audiobook-capitulo-16.mp3","/audiobooks/crime-e-castigo/capitulo-16/capitulo-16.srt",!0)
A.bEl=new B.ai("crime-e-castigo",17,"Cap\xedtulo 17 \u2014 Terceira parte, Cap\xedtulo IV","33:00","/audiobooks/crime-e-castigo/capitulo-17/audiobook-capitulo-17.mp3","/audiobooks/crime-e-castigo/capitulo-17/capitulo-17.srt",!0)
A.bIN=new B.ai("crime-e-castigo",18,"Cap\xedtulo 18 \u2014 Terceira parte, Cap\xedtulo V","54:56","/audiobooks/crime-e-castigo/capitulo-18/audiobook-capitulo-18.mp3","/audiobooks/crime-e-castigo/capitulo-18/capitulo-18.srt",!0)
A.bGv=new B.ai("crime-e-castigo",19,"Cap\xedtulo 19 \u2014 Terceira parte, Cap\xedtulo VI","36:07","/audiobooks/crime-e-castigo/capitulo-19/audiobook-capitulo-19.mp3","/audiobooks/crime-e-castigo/capitulo-19/capitulo-19.srt",!0)
A.bIQ=new B.ai("crime-e-castigo",20,"Cap\xedtulo 20 \u2014 Quarta parte, Cap\xedtulo I","51:40","/audiobooks/crime-e-castigo/capitulo-20/audiobook-capitulo-20.mp3","/audiobooks/crime-e-castigo/capitulo-20/capitulo-20.srt",!0)
A.bET=new B.ai("crime-e-castigo",21,"Cap\xedtulo 21 \u2014 Quarta parte, Cap\xedtulo II","40:32","/audiobooks/crime-e-castigo/capitulo-21/audiobook-capitulo-21.mp3","/audiobooks/crime-e-castigo/capitulo-21/capitulo-21.srt",!0)
A.bKz=new B.ai("crime-e-castigo",22,"Cap\xedtulo 22 \u2014 Quarta parte, Cap\xedtulo III","21:11","/audiobooks/crime-e-castigo/capitulo-22/audiobook-capitulo-22.mp3","/audiobooks/crime-e-castigo/capitulo-22/capitulo-22.srt",!0)
A.bFP=new B.ai("crime-e-castigo",23,"Cap\xedtulo 23 \u2014 Quarta parte, Cap\xedtulo IV","45:09","/audiobooks/crime-e-castigo/capitulo-23/audiobook-capitulo-23.mp3","/audiobooks/crime-e-castigo/capitulo-23/capitulo-23.srt",!0)
A.bEI=new B.ai("crime-e-castigo",24,"Cap\xedtulo 24 \u2014 Quarta parte, Cap\xedtulo V","1:05:45","/audiobooks/crime-e-castigo/capitulo-24/audiobook-capitulo-24.mp3","/audiobooks/crime-e-castigo/capitulo-24/capitulo-24.srt",!0)
A.bGG=new B.ai("crime-e-castigo",25,"Cap\xedtulo 25 \u2014 Quarta parte, Cap\xedtulo VI","19:43","/audiobooks/crime-e-castigo/capitulo-25/audiobook-capitulo-25.mp3","/audiobooks/crime-e-castigo/capitulo-25/capitulo-25.srt",!0)
A.bEf=new B.ai("crime-e-castigo",26,"Cap\xedtulo 26 \u2014 Quinta parte, Cap\xedtulo I","48:20","/audiobooks/crime-e-castigo/capitulo-26/audiobook-capitulo-26.mp3","/audiobooks/crime-e-castigo/capitulo-26/capitulo-26.srt",!0)
A.bHb=new B.ai("crime-e-castigo",27,"Cap\xedtulo 27 \u2014 Quinta parte, Cap\xedtulo II","43:52","/audiobooks/crime-e-castigo/capitulo-27/audiobook-capitulo-27.mp3","/audiobooks/crime-e-castigo/capitulo-27/capitulo-27.srt",!0)
A.bIe=new B.ai("crime-e-castigo",28,"Cap\xedtulo 28 \u2014 Quinta parte, Cap\xedtulo III","42:16","/audiobooks/crime-e-castigo/capitulo-28/audiobook-capitulo-28.mp3","/audiobooks/crime-e-castigo/capitulo-28/capitulo-28.srt",!0)
A.bLY=new B.ai("crime-e-castigo",29,"Cap\xedtulo 29 \u2014 Quinta parte, Cap\xedtulo IV","47:26","/audiobooks/crime-e-castigo/capitulo-29/audiobook-capitulo-29.mp3","/audiobooks/crime-e-castigo/capitulo-29/capitulo-29.srt",!0)
A.bGL=new B.ai("crime-e-castigo",30,"Cap\xedtulo 30 \u2014 Quinta parte, Cap\xedtulo VI","43:15","/audiobooks/crime-e-castigo/capitulo-30/audiobook-capitulo-30.mp3","/audiobooks/crime-e-castigo/capitulo-30/capitulo-30.srt",!0)
A.bIm=new B.ai("crime-e-castigo",31,"Cap\xedtulo 31 \u2014 Sexta Parte, Cap\xedtulo I","38:05","/audiobooks/crime-e-castigo/capitulo-31/audiobook-capitulo-31.mp3","/audiobooks/crime-e-castigo/capitulo-31/capitulo-31.srt",!0)
A.bGj=new B.ai("crime-e-castigo",32,"Cap\xedtulo 32 \u2014 Sexta Parte, Cap\xedtulo II","53:31","/audiobooks/crime-e-castigo/capitulo-32/audiobook-capitulo-32.mp3","/audiobooks/crime-e-castigo/capitulo-32/capitulo-32.srt",!0)
A.bHo=new B.ai("crime-e-castigo",33,"Cap\xedtulo 33 \u2014 Sexta Parte, Cap\xedtulo III","29:47","/audiobooks/crime-e-castigo/capitulo-33/audiobook-capitulo-33.mp3","/audiobooks/crime-e-castigo/capitulo-33/capitulo-33.srt",!0)
A.bGV=new B.ai("crime-e-castigo",34,"Cap\xedtulo 34 \u2014 Sexta Parte, Cap\xedtulo IV","46:22","/audiobooks/crime-e-castigo/capitulo-34/audiobook-capitulo-34.mp3","/audiobooks/crime-e-castigo/capitulo-34/capitulo-34.srt",!0)
A.bL1=new B.ai("crime-e-castigo",35,"Cap\xedtulo 35 \u2014 Sexta Parte, Cap\xedtulo V","52:22","/audiobooks/crime-e-castigo/capitulo-35/audiobook-capitulo-35.mp3","/audiobooks/crime-e-castigo/capitulo-35/capitulo-35.srt",!0)
A.bJ5=new B.ai("crime-e-castigo",36,"Cap\xedtulo 36 \u2014 Sexta Parte, Cap\xedtulo VI","41:58","/audiobooks/crime-e-castigo/capitulo-36/audiobook-capitulo-36.mp3","/audiobooks/crime-e-castigo/capitulo-36/capitulo-36.srt",!0)
A.bGK=new B.ai("crime-e-castigo",37,"Cap\xedtulo 37 \u2014 Sexta Parte, Cap\xedtulo VII","23:44","/audiobooks/crime-e-castigo/capitulo-37/audiobook-capitulo-37.mp3","/audiobooks/crime-e-castigo/capitulo-37/capitulo-37.srt",!0)
A.bHn=new B.ai("crime-e-castigo",38,"Cap\xedtulo 38 \u2014 Sexta Parte, Cap\xedtulo VIII","28:40","/audiobooks/crime-e-castigo/capitulo-38/audiobook-capitulo-38.mp3","/audiobooks/crime-e-castigo/capitulo-38/capitulo-38.srt",!0)
A.bFC=new B.ai("crime-e-castigo",39,"Cap\xedtulo 39 \u2014 Ep\xedlogo, Cap\xedtulo 1","25:57","/audiobooks/crime-e-castigo/capitulo-39/audiobook-capitulo-39.mp3","/audiobooks/crime-e-castigo/capitulo-39/capitulo-39.srt",!0)
A.bHL=new B.ai("crime-e-castigo",40,"Cap\xedtulo 40 \u2014 Ep\xedlogo, Cap\xedtulo II","23:50","/audiobooks/crime-e-castigo/capitulo-40/audiobook-capitulo-40.mp3","/audiobooks/crime-e-castigo/capitulo-40/capitulo-40.srt",!0)
A.cdG=w([A.bIt,A.bIn,A.bGt,A.bGm,A.bIx,A.bLn,A.bIO,A.bIF,A.bIH,A.bLx,A.bE9,A.bEm,A.bKB,A.bGE,A.bIa,A.bFq,A.bFX,A.bEl,A.bIN,A.bGv,A.bIQ,A.bET,A.bKz,A.bFP,A.bEI,A.bGG,A.bEf,A.bHb,A.bIe,A.bLY,A.bGL,A.bIm,A.bGj,A.bHo,A.bGV,A.bL1,A.bJ5,A.bGK,A.bHn,A.bFC,A.bHL],x.b)
A.bJD=new B.ai("direito-penal-do-equilibrio",0,"Apresenta\xe7\xe3o da Obra","0:47","/audiobooks/direito-penal-do-equilibrio/intro.mp3","/audiobooks/direito-penal-do-equilibrio/intro.srt",!0)
A.bKZ=new B.ai("direito-penal-do-equilibrio",1,"Cap\xedtulo 01 \u2014 Introdu\xe7\xe3o","10:26","/audiobooks/direito-penal-do-equilibrio/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-01/capitulo-01.srt",!0)
A.bJ2=new B.ai("direito-penal-do-equilibrio",2,"Cap\xedtulo 02 \u2014 Abolicionismo, Direito Penal M\xednimo e Movimento de Lei e Ordem","1:24:02","/audiobooks/direito-penal-do-equilibrio/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-02/capitulo-02.srt",!0)
A.bGW=new B.ai("direito-penal-do-equilibrio",3,"Cap\xedtulo 03 \u2014 Enfoques Criminol\xf3gicos","43:46","/audiobooks/direito-penal-do-equilibrio/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-03/capitulo-03.srt",!0)
A.bHm=new B.ai("direito-penal-do-equilibrio",4,"Cap\xedtulo 04 \u2014 Conceito de Princ\xedpios","18:30","/audiobooks/direito-penal-do-equilibrio/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-04/capitulo-04.srt",!0)
A.bFB=new B.ai("direito-penal-do-equilibrio",5,"Cap\xedtulo 05 \u2014 Princ\xedpios Fundamentais do Direito Penal do Equil\xedbrio","","/audiobooks/direito-penal-do-equilibrio/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-05/capitulo-05.srt",!1)
A.bGs=new B.ai("direito-penal-do-equilibrio",6,"Cap\xedtulo 06 \u2014 A Seletividade do Direito Penal","12:10","/audiobooks/direito-penal-do-equilibrio/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-06/capitulo-06.srt",!0)
A.bK_=new B.ai("direito-penal-do-equilibrio",7,"Cap\xedtulo 07 \u2014 Implementa\xe7\xe3o das Finalidades Sociais do Estado como Fator Inibidor da Pr\xe1tica de Infra\xe7\xf5es Penais","11:37","/audiobooks/direito-penal-do-equilibrio/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-07/capitulo-07.srt",!0)
A.bKP=new B.ai("direito-penal-do-equilibrio",8,"Cap\xedtulo 08 \u2014 A Ideia da Ressocializa\xe7\xe3o","25:33","/audiobooks/direito-penal-do-equilibrio/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-08/capitulo-08.srt",!0)
A.bEA=new B.ai("direito-penal-do-equilibrio",9,"Cap\xedtulo 09 \u2014 Conclus\xe3o","10:08","/audiobooks/direito-penal-do-equilibrio/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/direito-penal-do-equilibrio/capitulo-09/capitulo-09.srt",!0)
A.cp_=w([A.bJD,A.bKZ,A.bJ2,A.bGW,A.bHm,A.bFB,A.bGs,A.bK_,A.bKP,A.bEA],x.b)
A.bKt=new B.ai(y.h,0,"Apresenta\xe7\xe3o da Obra","1:27","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/intro.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/intro.srt",!0)
A.bIs=new B.ai(y.h,1,"Cap\xedtulo 01 \u2014 Introdu\xe7\xe3o","14:57","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-01/capitulo-01.srt",!0)
A.bJW=new B.ai(y.h,2,"Cap\xedtulo 02 \u2014 Cap\xedtulo I - Da Confian\xe7a nos Ju\xedzes, Primeiro Dever do Advogado","12:13","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-02/capitulo-02.srt",!0)
A.bGq=new B.ai(y.h,3,"Cap\xedtulo 03 \u2014 Cap\xedtulo II - Das Boas Maneiras (ou da Discri\xe7\xe3o) nos Tribunais","12:56","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-03/capitulo-03.srt",!0)
A.bFT=new B.ai(y.h,4,"Cap\xedtulo 04 \u2014 Cap\xedtulo III - De Algumas Semelhan\xe7as e de Algumas Diferen\xe7as entre Ju\xedzes e Advogados","11:31","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-04/capitulo-04.srt",!0)
A.bLM=new B.ai(y.h,5,"Cap\xedtulo 05 \u2014 Cap\xedtulo IV - Da Pretensa Eloqu\xeancia do Pret\xf3rio","20:16","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-05/capitulo-05.srt",!0)
A.bED=new B.ai(y.h,6,"Cap\xedtulo 06 \u2014 Cap\xedtulo V - De Certa Imobilidade dos Ju\xedzes durante a Audi\xeancia","5:05","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-06/capitulo-06.srt",!0)
A.bJo=new B.ai(y.h,7,"Cap\xedtulo 07 \u2014 Cap\xedtulo VI - De Certas Rela\xe7\xf5es entre os Advogados e a Verdade, ou da Parcialidade Obrigat\xf3ria dos Primeiros","8:51","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-07/capitulo-07.srt",!0)
A.bLv=new B.ai(y.h,8,"Cap\xedtulo 08 \u2014 Cap\xedtulo VII - De Certas Aberra\xe7\xf5es dos Clientes, das quais os Ju\xedzes se Devem Lembrar como Atenuantes dos Advogados","10:39","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-08/capitulo-08.srt",!0)
A.bFe=new B.ai(y.h,9,"Cap\xedtulo 09 \u2014 Cap\xedtulo VIII - Considera\xe7\xf5es sobre a Chamada \u201cChicana\u201d","9:16","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-09/capitulo-09.srt",!0)
A.bFY=new B.ai(y.h,10,"Cap\xedtulo 10 \u2014 Cap\xedtulo IX - Da Predile\xe7\xe3o dos Advogados e dos Ju\xedzes pelas Quest\xf5es de Direito ou pelas de Fato","8:25","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-10/capitulo-10.srt",!0)
A.bIC=new B.ai(y.h,11,"Cap\xedtulo 11 \u2014 Cap\xedtulo X - Do Sentimento e da L\xf3gica das Senten\xe7as","7:32","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-11/audiobook-capitulo-11.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-11/capitulo-11.srt",!0)
A.bLB=new B.ai(y.h,12,"Cap\xedtulo 12 \u2014 Cap\xedtulo XI - Do Amor dos Advogados pelos Ju\xedzes e Vice-Versa","8:20","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-12/audiobook-capitulo-12.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-12/capitulo-12.srt",!0)
A.bJr=new B.ai(y.h,13,"Cap\xedtulo 13 \u2014 Cap\xedtulo XII - De Certas Tristezas e de Certos Hero\xedsmos da Vida dos Ju\xedzes","12:21","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-13/audiobook-capitulo-13.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-13/capitulo-13.srt",!0)
A.bFm=new B.ai(y.h,14,"Cap\xedtulo 14 \u2014 Cap\xedtulo XIII - De Certas Tristezas e de Certos Hero\xedsmos da Vida dos Advogados","15:28","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-14/audiobook-capitulo-14.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-14/capitulo-14.srt",!0)
A.bE8=new B.ai(y.h,15,"Cap\xedtulo 15 \u2014 Cap\xedtulo XIV - De uma Certa Coincid\xeancia dos Destinos dos Ju\xedzes e dos Advogados","12:33","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-15/audiobook-capitulo-15.mp3","/audiobooks/eles-os-juizes-vistos-por-nos-os-advogados/capitulo-15/capitulo-15.srt",!0)
A.cAU=w([A.bKt,A.bIs,A.bJW,A.bGq,A.bFT,A.bLM,A.bED,A.bJo,A.bLv,A.bFe,A.bFY,A.bIC,A.bLB,A.bJr,A.bFm,A.bE8],x.b)
A.bLD=new B.ai("1984",0,"Apresenta\xe7\xe3o da Obra","1:12","/audiobooks/1984/intro.mp3","/audiobooks/1984/intro.srt",!0)
A.bEb=new B.ai("1984",1,"Cap\xedtulo 01 \u2014 Parte I, Cap\xedtulo 1","44:36","/audiobooks/1984/capitulo-01/audiobook-capitulo-01-parte-I-cap-1.mp3","/audiobooks/1984/capitulo-01/capitulo-01-parte-I-cap-1.srt",!0)
A.bFg=new B.ai("1984",2,"Cap\xedtulo 02 \u2014 Parte I, Cap\xedtulo 2","20:19","/audiobooks/1984/capitulo-02/audiobook-capitulo-02-parte-I-cap-2.mp3","/audiobooks/1984/capitulo-02/capitulo-02-parte-I-cap-2.srt",!0)
A.bF6=new B.ai("1984",3,"Cap\xedtulo 03 \u2014 Parte I, Cap\xedtulo 3","22:15","/audiobooks/1984/capitulo-03/audiobook-capitulo-03-parte-I-cap-3.mp3","/audiobooks/1984/capitulo-03/capitulo-03-parte-I-cap-3.srt",!0)
A.bEc=new B.ai("1984",4,"Cap\xedtulo 04 \u2014 Parte I, Cap\xedtulo 4","26:33","/audiobooks/1984/capitulo-04/audiobook-capitulo-04-parte-I-cap-4.mp3","/audiobooks/1984/capitulo-04/capitulo-04-parte-I-cap-4.srt",!0)
A.bKE=new B.ai("1984",5,"Cap\xedtulo 05 \u2014 Parte I, Cap\xedtulo 5","36:06","/audiobooks/1984/capitulo-05/audiobook-capitulo-05-parte-I-cap-5.mp3","/audiobooks/1984/capitulo-05/capitulo-05-parte-I-cap-5.srt",!0)
A.bKN=new B.ai("1984",6,"Cap\xedtulo 06 \u2014 Parte I, Cap\xedtulo 6","13:49","/audiobooks/1984/capitulo-06/audiobook-capitulo-06-parte-I-cap-6.mp3","/audiobooks/1984/capitulo-06/capitulo-06-parte-I-cap-6.srt",!0)
A.bKL=new B.ai("1984",7,"Cap\xedtulo 07 \u2014 Parte I, Cap\xedtulo 7","29:37","/audiobooks/1984/capitulo-07/audiobook-capitulo-07-parte1-cap7.mp3","/audiobooks/1984/capitulo-07/capitulo-07-parte1-cap7.srt",!0)
A.bHA=new B.ai("1984",8,"Cap\xedtulo 08 \u2014 Parte I, Cap\xedtulo 8","51:52","/audiobooks/1984/capitulo-08/audiobook-capitulo-08-parte1-cap8.mp3","/audiobooks/1984/capitulo-08/capitulo-08-parte1-cap8.srt",!0)
A.bIS=new B.ai("1984",9,"Cap\xedtulo 09 \u2014 Parte II, Cap\xedtulo 1","27:48","/audiobooks/1984/capitulo-09/audiobook-capitulo-09-parte2-cap1.mp3","/audiobooks/1984/capitulo-09/capitulo-09-parte2-cap1.srt",!0)
A.bHt=new B.ai("1984",10,"Cap\xedtulo 10 \u2014 Parte II, Cap\xedtulo 2","22:58","/audiobooks/1984/capitulo-10/audiobook-capitulo-10-parte2-cap2.mp3","/audiobooks/1984/capitulo-10/capitulo-10-parte2-cap2.srt",!0)
A.bEY=new B.ai("1984",11,"Cap\xedtulo 11 \u2014 Parte II, Cap\xedtulo 3","23:04","/audiobooks/1984/capitulo-11/audiobook-capitulo-11-parte2-cap3.mp3","/audiobooks/1984/capitulo-11/capitulo-11-parte2-cap3.srt",!0)
A.bLF=new B.ai("1984",12,"Cap\xedtulo 12 \u2014 Parte II, Cap\xedtulo 4","23:21","/audiobooks/1984/capitulo-12/audiobook-capitulo-12-parte2-cap4.mp3","/audiobooks/1984/capitulo-12/capitulo-12-parte2-cap4.srt",!0)
A.bHN=new B.ai("1984",13,"Cap\xedtulo 13 \u2014 Parte II, Cap\xedtulo 5","22:36","/audiobooks/1984/capitulo-13/audiobook-capitulo-13-parte-II-cap-5.mp3","/audiobooks/1984/capitulo-13/capitulo-13-parte-II-cap-5.srt",!0)
A.bEx=new B.ai("1984",14,"Cap\xedtulo 14 \u2014 Parte II, Cap\xedtulo 6","6:29","/audiobooks/1984/capitulo-14/audiobook-capitulo-14-parte-II-cap-6.mp3","/audiobooks/1984/capitulo-14/capitulo-14-parte-II-cap-6.srt",!0)
A.bGQ=new B.ai("1984",15,"Cap\xedtulo 15 \u2014 Parte II, Cap\xedtulo 7","18:00","/audiobooks/1984/capitulo-15/audiobook-capitulo-15-parte-II-cap-7.mp3","/audiobooks/1984/capitulo-15/capitulo-15-parte-II-cap-7.srt",!0)
A.bHB=new B.ai("1984",16,"Cap\xedtulo 16 \u2014 Parte II, Cap\xedtulo 8","26:02","/audiobooks/1984/capitulo-16/audiobook-capitulo-16-parte-II-cap-8.mp3","/audiobooks/1984/capitulo-16/capitulo-16-parte-II-cap-8.srt",!0)
A.bLl=new B.ai("1984",17,"Cap\xedtulo 17 \u2014 Parte II, Cap\xedtulo 9","1:36:46","/audiobooks/1984/capitulo-17/audiobook-capitulo-17-parte-II-cap-9.mp3","/audiobooks/1984/capitulo-17/capitulo-17-parte-II-cap-9.srt",!0)
A.bHp=new B.ai("1984",18,"Cap\xedtulo 18 \u2014 Parte II, Cap\xedtulo 10","15:44","/audiobooks/1984/capitulo-18/audiobook-capitulo-18-parte-II-cap-10.mp3","/audiobooks/1984/capitulo-18/capitulo-18-parte-II-cap-10.srt",!0)
A.bJg=new B.ai("1984",19,"Cap\xedtulo 19 \u2014 Parte III, Cap\xedtulo 1","31:57","/audiobooks/1984/capitulo-19/audiobook-capitulo-19-parte-III-cap-1.mp3","/audiobooks/1984/capitulo-19/capitulo-19-parte-III-cap-1.srt",!0)
A.bHR=new B.ai("1984",20,"Cap\xedtulo 20 \u2014 Parte III, Cap\xedtulo 2","47:59","/audiobooks/1984/capitulo-20/audiobook-capitulo-20-parte-III-cap-2.mp3","/audiobooks/1984/capitulo-20/capitulo-20-parte-III-cap-2.srt",!0)
A.bLO=new B.ai("1984",21,"Cap\xedtulo 21 \u2014 Parte III, Cap\xedtulo 3","30:50","/audiobooks/1984/capitulo-21/audiobook-capitulo-21-parte-III-cap-3.mp3","/audiobooks/1984/capitulo-21/capitulo-21-parte-III-cap-3.srt",!0)
A.bLb=new B.ai("1984",22,"Cap\xedtulo 22 \u2014 Parte III, Cap\xedtulo 4","18:59","/audiobooks/1984/capitulo-22/audiobook-capitulo-22-parte-III-cap-4.mp3","/audiobooks/1984/capitulo-22/capitulo-22-parte-III-cap-4.srt",!0)
A.bKo=new B.ai("1984",23,"Cap\xedtulo 23 \u2014 Parte III, Cap\xedtulo 5","10:37","/audiobooks/1984/capitulo-23/audiobook-capitulo-23-parte-III-cap-5.mp3","/audiobooks/1984/capitulo-23/capitulo-23-parte-III-cap-5.srt",!0)
A.bJZ=new B.ai("1984",24,"Cap\xedtulo 24 \u2014 Parte III, Cap\xedtulo 6","59:47","/audiobooks/1984/capitulo-24/audiobook-capitulo-24-parte-III-cap-6.mp3","/audiobooks/1984/capitulo-24/capitulo-24-parte-III-cap-6.srt",!0)
A.cQ8=w([A.bLD,A.bEb,A.bFg,A.bF6,A.bEc,A.bKE,A.bKN,A.bKL,A.bHA,A.bIS,A.bHt,A.bEY,A.bLF,A.bHN,A.bEx,A.bGQ,A.bHB,A.bLl,A.bHp,A.bJg,A.bHR,A.bLO,A.bLb,A.bKo,A.bJZ],x.b)
A.bL9=new B.ai(y.p,0,"Apresenta\xe7\xe3o da Obra","0:59","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/intro.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/apresentacao.srt",!0)
A.bIL=new B.ai(y.p,1,"Introdu\xe7\xe3o: O Mundo Moderno","2:42","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-00/audiobook-unidade-00.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-00/unidade-00.srt",!0)
A.bK2=new B.ai(y.p,2,"Emmeline Pankhurst: As leis que os homens fizeram","14:22","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-01/audiobook-unidade-01.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-01/unidade-01.srt",!0)
A.bHu=new B.ai(y.p,3,"Vladimir Ilitch Lenin: Tudo para os oper\xe1rios, tudo para os trabalhadores!","8:21","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-02/audiobook-unidade-02.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-02/unidade-02.srt",!0)
A.bG_=new B.ai(y.p,4,"Mahatma Gandhi: Por que queremos oferecer esta n\xe3o coopera\xe7\xe3o?","12:19","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-03/audiobook-unidade-03.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-03/unidade-03.srt",!0)
A.bIi=new B.ai(y.p,5,"Benito Mussolini: Devemos conquistar a paz","10:20","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-04/audiobook-unidade-04.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-04/unidade-04.srt",!0)
A.bHf=new B.ai(y.p,6,"Franklin D. Roosevelt: A \xfanica coisa que devemos temer \xe9 o pr\xf3prio medo","15:49","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-05/audiobook-unidade-05.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-05/unidade-05.srt",!0)
A.bEu=new B.ai(y.p,7,"La Pasionaria: N\xe3o passar\xe3o!","5:16","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-06/audiobook-unidade-06.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-06/unidade-06.srt",!0)
A.bEs=new B.ai(y.p,8,"Eduardo VIII: Eu deixo meu fardo","5:56","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-07/audiobook-unidade-07.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-07/unidade-07.srt",!0)
A.bLi=new B.ai(y.p,9,"Neville Chamberlain: Este pa\xeds agora est\xe1 em guerra com a Alemanha","6:10","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-08/audiobook-unidade-08.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-08/unidade-08.srt",!0)
A.bJG=new B.ai(y.p,10,"Winston Churchill: Lutaremos nas praias","15:20","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-09/audiobook-unidade-09.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-09/unidade-09.srt",!0)
A.bFR=new B.ai(y.p,11,"Joseph Stalin: A quest\xe3o \xe9 de vida ou morte para o Estado sovi\xe9tico","12:37","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-10/audiobook-unidade-10.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-10/unidade-10.srt",!0)
A.bGy=new B.ai(y.p,12,"Joseph Goebbels: Que venha a tempestade","9:37","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-11/audiobook-unidade-11.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-11/unidade-11.srt",!0)
A.bKT=new B.ai(y.p,13,"Heinrich Himmler: Estou falando sobre [...] o exterm\xednio do povo judeu","6:56","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-12/audiobook-unidade-12.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-12/unidade-12.srt",!0)
A.bJh=new B.ai(y.p,14,"Charles de Gaulle: Paris ultrajada! Paris arruinada! Paris martirizada! Mas Paris libertada!","5:32","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-13/audiobook-unidade-13.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-13/unidade-13.srt",!0)
A.bFb=new B.ai(y.p,15,"Ho Chi Minh: O Vietn\xe3 tem o direito de ser um pa\xeds livre e independente","9:01","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-14/audiobook-unidade-14.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-14/unidade-14.srt",!0)
A.bIl=new B.ai(y.p,16,"David Ben-Gurion: Inauguramos, hoje, esta Estrada de Bravura","11:55","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-15/audiobook-unidade-15.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-15/unidade-15.srt",!0)
A.bKi=new B.ai(y.p,17,"Albert Einstein: A seguran\xe7a por meio do armamento nacional \xe9 [...] uma ilus\xe3o desastrosa","8:03","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-16/audiobook-unidade-16.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-16/unidade-16.srt",!0)
A.bEy=new B.ai(y.p,18,"Nikita Khrushchev: O culto ao indiv\xedduo e suas consequ\xeancias nocivas","18:24","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-17/audiobook-unidade-17.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-17/unidade-17.srt",!0)
A.bEe=new B.ai(y.p,19,"Anthony Eden: Este \xe9 um momento de a\xe7\xe3o","12:03","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-18/audiobook-unidade-18.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-18/unidade-18.srt",!0)
A.bFh=new B.ai(y.p,20,"Dag Hammarskj\xf6ld: Sem um reconhecimento dos direitos humanos, nunca teremos paz","14:32","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-19/audiobook-unidade-19.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-19/unidade-19.srt",!0)
A.bEX=new B.ai(y.p,21,"Harold Macmillan: A maior parte do nosso povo nunca esteve t\xe3o bem","16:23","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-20/audiobook-unidade-20.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-20/unidade-20.srt",!0)
A.bG1=new B.ai(y.p,22,"Patrice Lumumba: Um governo honesto, leal, forte, popular","7:03","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-21/audiobook-unidade-21.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-21/unidade-21.srt",!0)
A.bEZ=new B.ai(y.p,23,"Ernesto \u201cChe\u201d Guevara: Para ser revolucion\xe1rio, primeiro \xe9 preciso ter uma revolu\xe7\xe3o","14:16","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-22/audiobook-unidade-22.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-22/unidade-22.srt",!0)
A.bLR=new B.ai(y.p,24,"John F. Kennedy: Ich bin ein Berliner","7:37","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-23/audiobook-unidade-23.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-23/unidade-23.srt",!0)
A.bKR=new B.ai(y.p,25,"Martin Luther King: Eu tenho um sonho","13:30","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-24/audiobook-unidade-24.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-24/unidade-24.srt",!0)
A.bH8=new B.ai(y.p,26,"Malcolm X: O voto ou a bala","16:22","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-25/audiobook-unidade-25.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-25/unidade-25.srt",!0)
A.bLy=new B.ai(y.p,27,"Betty Friedan: A hostilidade entre os sexos nunca foi pior","14:09","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-26/audiobook-unidade-26.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-26/unidade-26.srt",!0)
A.bLa=new B.ai(y.p,28,"Edward Heath: Uma Europa livre, democr\xe1tica, segura e feliz","13:21","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-27/audiobook-unidade-27.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-27/unidade-27.srt",!0)
A.bGg=new B.ai(y.p,29,"Richard M. Nixon: N\xe3o pode haver encobrimento na Casa Branca","15:30","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-28/audiobook-unidade-28.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-28/unidade-28.srt",!0)
A.bEP=new B.ai(y.p,30,"Yasser Arafat: Trago numa m\xe3o o fuzil de um revolucion\xe1rio e na outra um ramo de oliveira","19:43","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-29/audiobook-unidade-29.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-29/unidade-29.srt",!0)
A.bI4=new B.ai(y.p,31,"Margaret Thatcher: Uma dama n\xe3o volta atr\xe1s","11:56","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-30/audiobook-unidade-30.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-30/unidade-30.srt",!0)
A.bK3=new B.ai(y.p,32,"Ronald Reagan: Os impulsos agressivos de um imp\xe9rio do mal","12:30","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-31/audiobook-unidade-31.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-31/unidade-31.srt",!0)
A.bGo=new B.ai(y.p,33,"Desmond Tutu: A solu\xe7\xe3o final do apartheid","20:23","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-32/audiobook-unidade-32.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-32/unidade-32.srt",!0)
A.bJy=new B.ai(y.p,34,"Ronald Reagan: Derrube este muro!","16:05","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-33/audiobook-unidade-33.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-33/unidade-33.srt",!0)
A.bKQ=new B.ai(y.p,35,"Ulysses Guimar\xe3es: Temos \xf3dio \xe0 ditadura. \xd3dio e nojo","12:47","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-34/audiobook-unidade-34.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-34/unidade-34.srt",!0)
A.bFA=new B.ai(y.p,36,"V\xe1clav Havel: Vivemos em um ambiente moral contaminado","11:50","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-35/audiobook-unidade-35.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-35/unidade-35.srt",!0)
A.bM0=new B.ai(y.p,37,"Nelson Mandela: Neste dia da minha liberta\xe7\xe3o","14:06","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-36/audiobook-unidade-36.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-36/unidade-36.srt",!0)
A.bIc=new B.ai(y.p,38,"Mary Fisher: O v\xedrus da aids n\xe3o \xe9 uma criatura pol\xedtica","10:49","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-37/audiobook-unidade-37.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-37/unidade-37.srt",!0)
A.bFn=new B.ai(y.p,39,"Elizabeth II: Este se revelou um annus horribilis","9:08","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-38/audiobook-unidade-38.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-38/unidade-38.srt",!0)
A.bGl=new B.ai(y.p,40,"Benazir Bhutto: O etos do Isl\xe3 \xe9 a igualdade, a igualdade entre os sexos","10:50","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-39/audiobook-unidade-39.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-39/unidade-39.srt",!0)
A.bHv=new B.ai(y.p,41,"Bill Clinton: Eu pequei","10:45","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-40/audiobook-unidade-40.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-40/unidade-40.srt",!0)
A.bEn=new B.ai(y.p,42,"George W. Bush: Hoje, a nossa na\xe7\xe3o viu o mal","7:11","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-41/audiobook-unidade-41.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-41/unidade-41.srt",!0)
A.bHy=new B.ai(y.p,43,"Saddam Hussein: O Iraque ser\xe1 vitorioso","6:26","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-42/audiobook-unidade-42.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-42/unidade-42.srt",!0)
A.bFw=new B.ai(y.p,44,"Osama bin Laden: Nossos atos s\xe3o uma rea\xe7\xe3o aos seus pr\xf3prios atos","9:47","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-43/audiobook-unidade-43.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-43/unidade-43.srt",!0)
A.bIk=new B.ai(y.p,45,"Steve Jobs: Voc\xea j\xe1 est\xe1 nu. N\xe3o h\xe1 motivo para n\xe3o seguir seu cora\xe7\xe3o.","14:57","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-44/audiobook-unidade-44.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-44/unidade-44.srt",!0)
A.bEG=new B.ai(y.p,46,"Barack Obama: O hero\xedsmo est\xe1 aqui, no cora\xe7\xe3o de tantos de nossos concidad\xe3os","17:34","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-45/audiobook-unidade-45.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-45/unidade-45.srt",!0)
A.bEK=new B.ai(y.p,47,"Aung San Suu Kyi: Meu pa\xeds, hoje, se encontra no in\xedcio de uma jornada","20:30","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-46/audiobook-unidade-46.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-46/unidade-46.srt",!0)
A.bHU=new B.ai(y.p,48,"Malala Yousafzai: Eles acharam que as balas nos silenciariam. Mas erraram.","13:37","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-47/audiobook-unidade-47.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-47/unidade-47.srt",!0)
A.bKM=new B.ai(y.p,49,"Christine Lagarde: Reduzir a desigualdade excessiva \xe9 n\xe3o s\xf3 moral e politicamente correto, como ben\xe9fico para a economia.","23:53","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-48/audiobook-unidade-48.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-48/unidade-48.srt",!0)
A.bHw=new B.ai(y.p,50,"Hilary Benn: N\xf3s nunca passamos e nunca devemos passar pelo outro lado da estrada","12:57","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-49/audiobook-unidade-49.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-49/unidade-49.srt",!0)
A.bGf=new B.ai(y.p,51,"Theresa May: Ao deixarmos a Uni\xe3o Europeia, construiremos para n\xf3s mesmos um novo papel positivo e ousado no mundo","7:12","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-50/audiobook-unidade-50.mp3","/audiobooks/50-discursos-que-marcaram-o-mundo-moderno/unidade-50/unidade-50.srt",!0)
A.c4q=w([A.bL9,A.bIL,A.bK2,A.bHu,A.bG_,A.bIi,A.bHf,A.bEu,A.bEs,A.bLi,A.bJG,A.bFR,A.bGy,A.bKT,A.bJh,A.bFb,A.bIl,A.bKi,A.bEy,A.bEe,A.bFh,A.bEX,A.bG1,A.bEZ,A.bLR,A.bKR,A.bH8,A.bLy,A.bLa,A.bGg,A.bEP,A.bI4,A.bK3,A.bGo,A.bJy,A.bKQ,A.bFA,A.bM0,A.bIc,A.bFn,A.bGl,A.bHv,A.bEn,A.bHy,A.bFw,A.bIk,A.bEG,A.bEK,A.bHU,A.bKM,A.bHw,A.bGf],x.b)
A.bKk=new B.ai("como-as-democracias-morrem",0,"Apresenta\xe7\xe3o da Obra","0:59","/audiobooks/como-as-democracias-morrem/intro.mp3","/audiobooks/como-as-democracias-morrem/intro.srt",!0)
A.bI2=new B.ai("como-as-democracias-morrem",1,"Cap\xedtulo 01 \u2014 Pref\xe1cio","10:50","/audiobooks/como-as-democracias-morrem/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/como-as-democracias-morrem/capitulo-01/capitulo-01.srt",!0)
A.bFi=new B.ai("como-as-democracias-morrem",2,"Cap\xedtulo 02 \u2014 Introdu\xe7\xe3o","20:49","/audiobooks/como-as-democracias-morrem/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/como-as-democracias-morrem/capitulo-02/capitulo-02.srt",!0)
A.bLw=new B.ai("como-as-democracias-morrem",3,"Cap\xedtulo 03 \u2014 Cap\xedtulo 1 \u2013 Alian\xe7as fat\xeddicas","47:38","/audiobooks/como-as-democracias-morrem/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/como-as-democracias-morrem/capitulo-03/capitulo-03.srt",!0)
A.bFW=new B.ai("como-as-democracias-morrem",4,"Cap\xedtulo 04 \u2014 Cap\xedtulo 2 \u2013 Guardi\xf5es da Am\xe9rica","45:39","/audiobooks/como-as-democracias-morrem/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/como-as-democracias-morrem/capitulo-04/capitulo-04.srt",!0)
A.bF9=new B.ai("como-as-democracias-morrem",5,"Cap\xedtulo 05 \u2014 Cap\xedtulo 3 \u2013 A grande abdica\xe7\xe3o republicana","41:57","/audiobooks/como-as-democracias-morrem/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/como-as-democracias-morrem/capitulo-05/capitulo-05.srt",!0)
A.bLc=new B.ai("como-as-democracias-morrem",6,"Cap\xedtulo 06 \u2014 Cap\xedtulo 4 \u2013 Subvertendo a democracia","59:45","/audiobooks/como-as-democracias-morrem/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/como-as-democracias-morrem/capitulo-06/capitulo-06.srt",!0)
A.bHh=new B.ai("como-as-democracias-morrem",7,"Cap\xedtulo 07 \u2014 Cap\xedtulo 5 \u2013 As grades de prote\xe7\xe3o da democracia","47:35","/audiobooks/como-as-democracias-morrem/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/como-as-democracias-morrem/capitulo-07/capitulo-07.srt",!0)
A.bFS=new B.ai("como-as-democracias-morrem",8,"Cap\xedtulo 08 \u2014 Cap\xedtulo 6 \u2013 As regras n\xe3o escritas da pol\xedtica norte-americana","1:02:11","/audiobooks/como-as-democracias-morrem/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/como-as-democracias-morrem/capitulo-08/capitulo-08.srt",!0)
A.bKY=new B.ai("como-as-democracias-morrem",9,"Cap\xedtulo 09 \u2014 Cap\xedtulo 7 \u2013 A desintegra\xe7\xe3o","1:14:13","/audiobooks/como-as-democracias-morrem/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/como-as-democracias-morrem/capitulo-09/capitulo-09.srt",!0)
A.bLg=new B.ai("como-as-democracias-morrem",10,"Cap\xedtulo 10 \u2014 Cap\xedtulo 8 \u2013 Trump contra as grades de prote\xe7\xe3o","1:03:18","/audiobooks/como-as-democracias-morrem/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/como-as-democracias-morrem/capitulo-10/capitulo-10.srt",!0)
A.bG7=new B.ai("como-as-democracias-morrem",11,"Cap\xedtulo 11 \u2014 Cap\xedtulo 9 \u2013 Salvando a democracia","1:03:04","/audiobooks/como-as-democracias-morrem/capitulo-11/audiobook-capitulo-11.mp3","/audiobooks/como-as-democracias-morrem/capitulo-11/capitulo-11.srt",!0)
A.c26=w([A.bKk,A.bI2,A.bFi,A.bLw,A.bFW,A.bF9,A.bLc,A.bHh,A.bFS,A.bKY,A.bLg,A.bG7],x.b)
A.bKS=new B.ai("a-revolucao-dos-bichos",0,"Apresenta\xe7\xe3o da Obra","0:54","/audiobooks/a-revolucao-dos-bichos/intro.mp3","/audiobooks/a-revolucao-dos-bichos/intro.srt",!0)
A.bFD=new B.ai("a-revolucao-dos-bichos",1,"Cap\xedtulo I","16:09","/audiobooks/a-revolucao-dos-bichos/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-01/capitulo-01.srt",!0)
A.bE7=new B.ai("a-revolucao-dos-bichos",2,"Cap\xedtulo II","15:49","/audiobooks/a-revolucao-dos-bichos/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-02/capitulo-02.srt",!0)
A.bGz=new B.ai("a-revolucao-dos-bichos",3,"Cap\xedtulo III","14:18","/audiobooks/a-revolucao-dos-bichos/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-03/capitulo-03.srt",!0)
A.bGO=new B.ai("a-revolucao-dos-bichos",4,"Cap\xedtulo IV","11:22","/audiobooks/a-revolucao-dos-bichos/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-04/capitulo-04.srt",!0)
A.bEO=new B.ai("a-revolucao-dos-bichos",5,"Cap\xedtulo V","20:32","/audiobooks/a-revolucao-dos-bichos/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-05/capitulo-05.srt",!0)
A.bKV=new B.ai("a-revolucao-dos-bichos",6,"Cap\xedtulo VI","18:14","/audiobooks/a-revolucao-dos-bichos/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-06/capitulo-06.srt",!0)
A.bM1=new B.ai("a-revolucao-dos-bichos",7,"Cap\xedtulo VII","23:22","/audiobooks/a-revolucao-dos-bichos/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-07/capitulo-07.srt",!0)
A.bKK=new B.ai("a-revolucao-dos-bichos",8,"Cap\xedtulo VIII","26:32","/audiobooks/a-revolucao-dos-bichos/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-08/capitulo-08.srt",!0)
A.bGM=new B.ai("a-revolucao-dos-bichos",9,"Cap\xedtulo IX","22:24","/audiobooks/a-revolucao-dos-bichos/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-09/capitulo-09.srt",!0)
A.bIA=new B.ai("a-revolucao-dos-bichos",10,"Cap\xedtulo X","21:43","/audiobooks/a-revolucao-dos-bichos/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/a-revolucao-dos-bichos/capitulo-10/capitulo-10.srt",!0)
A.cbz=w([A.bKS,A.bFD,A.bE7,A.bGz,A.bGO,A.bEO,A.bKV,A.bM1,A.bKK,A.bGM,A.bIA],x.b)
A.bKp=new B.ai("o-monge-e-o-executivo",0,"Apresenta\xe7\xe3o da Obra","0:44","/audiobooks/o-monge-e-o-executivo/intro.mp3","/audiobooks/o-monge-e-o-executivo/intro.srt",!0)
A.bJJ=new B.ai("o-monge-e-o-executivo",1,"Cap\xedtulo 01 \u2014 Pr\xf3logo","18:11","/audiobooks/o-monge-e-o-executivo/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-01/capitulo-01.srt",!0)
A.bIM=new B.ai("o-monge-e-o-executivo",2,"Cap\xedtulo 02 \u2014 Cap\xedtulo Um \u2014 As defini\xe7\xf5es","48:49","/audiobooks/o-monge-e-o-executivo/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-02/capitulo-02.srt",!0)
A.bM8=new B.ai("o-monge-e-o-executivo",3,"Cap\xedtulo 03 \u2014 Cap\xedtulo Dois \u2014 O velho paradigma","34:12","/audiobooks/o-monge-e-o-executivo/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-03/capitulo-03.srt",!0)
A.bIE=new B.ai("o-monge-e-o-executivo",4,"Cap\xedtulo 04 \u2014 Cap\xedtulo Tr\xeas \u2014 O modelo","27:49","/audiobooks/o-monge-e-o-executivo/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-04/capitulo-04.srt",!0)
A.bJ4=new B.ai("o-monge-e-o-executivo",5,"Cap\xedtulo 05 \u2014 Cap\xedtulo Quatro \u2014 O verbo","53:57","/audiobooks/o-monge-e-o-executivo/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-05/capitulo-05.srt",!0)
A.bF3=new B.ai("o-monge-e-o-executivo",6,"Cap\xedtulo 06 \u2014 Cap\xedtulo Cinco \u2014 O ambiente","30:19","/audiobooks/o-monge-e-o-executivo/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-06/capitulo-06.srt",!0)
A.bM7=new B.ai("o-monge-e-o-executivo",7,"Cap\xedtulo 07 \u2014 Cap\xedtulo Seis \u2014 A escolha","31:21","/audiobooks/o-monge-e-o-executivo/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-07/capitulo-07.srt",!0)
A.bFl=new B.ai("o-monge-e-o-executivo",8,"Cap\xedtulo 08 \u2014 Cap\xedtulo Sete \u2014 A recompensa","24:07","/audiobooks/o-monge-e-o-executivo/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-08/capitulo-08.srt",!0)
A.bGe=new B.ai("o-monge-e-o-executivo",9,"Cap\xedtulo 09 \u2014 Ep\xedlogo","3:53","/audiobooks/o-monge-e-o-executivo/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/o-monge-e-o-executivo/capitulo-09/capitulo-09.srt",!0)
A.cju=w([A.bKp,A.bJJ,A.bIM,A.bM8,A.bIE,A.bJ4,A.bF3,A.bM7,A.bFl,A.bGe],x.b)
A.bJL=new B.ai("o-mundo-assombrado-pelos-demonios",0,"Apresenta\xe7\xe3o da Obra","1:32","/audiobooks/o-mundo-assombrado-pelos-demonios/intro.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/intro.srt",!0)
A.bL7=new B.ai("o-mundo-assombrado-pelos-demonios",1,"Cap\xedtulo 01 \u2014 A coisa mais preciosa","53:28","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-01/capitulo-01.srt",!0)
A.bLf=new B.ai("o-mundo-assombrado-pelos-demonios",2,"Cap\xedtulo 02 \u2014 Ci\xeancia e esperan\xe7a","42:45","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-02/capitulo-02.srt",!0)
A.bFc=new B.ai("o-mundo-assombrado-pelos-demonios",3,"Cap\xedtulo 03 \u2014 O Homem na Lua e a Face em Marte","46:05","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-03/capitulo-03.srt",!0)
A.bLq=new B.ai("o-mundo-assombrado-pelos-demonios",4,"Cap\xedtulo 04 \u2014 Alien\xedgenas","43:35","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-04/capitulo-04.srt",!0)
A.bH0=new B.ai("o-mundo-assombrado-pelos-demonios",5,"Cap\xedtulo 05 \u2014 Simula\xe7\xf5es e sigilo","44:04","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-05/capitulo-05.srt",!0)
A.bK6=new B.ai("o-mundo-assombrado-pelos-demonios",6,"Cap\xedtulo 06 \u2014 Alucina\xe7\xf5es","33:45","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-06/capitulo-06.srt",!0)
A.bLd=new B.ai("o-mundo-assombrado-pelos-demonios",7,"Cap\xedtulo 07 \u2014 O mundo assombrado pelos dem\xf4nios","54:52","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-07/capitulo-07.srt",!0)
A.bKO=new B.ai("o-mundo-assombrado-pelos-demonios",8,"Cap\xedtulo 08 \u2014 Sobre a distin\xe7\xe3o entre vis\xf5es verdadeiras e falsas","35:28","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-08/capitulo-08.srt",!0)
A.bJC=new B.ai("o-mundo-assombrado-pelos-demonios",9,"Cap\xedtulo 09 \u2014 Terapia","44:04","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-09/capitulo-09.srt",!0)
A.bGb=new B.ai("o-mundo-assombrado-pelos-demonios",10,"Cap\xedtulo 10 \u2014 O drag\xe3o na minha garagem","50:27","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-10/capitulo-10.srt",!0)
A.bIY=new B.ai("o-mundo-assombrado-pelos-demonios",11,"Cap\xedtulo 11 \u2014 A cidade das afli\xe7\xf5es","23:46","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-11/audiobook-capitulo-11.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-11/capitulo-11.srt",!0)
A.bK1=new B.ai("o-mundo-assombrado-pelos-demonios",12,"Cap\xedtulo 12 \u2014 A arte refinada de detectar mentiras","46:11","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-12/audiobook-capitulo-12.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-12/capitulo-12.srt",!0)
A.bGT=new B.ai("o-mundo-assombrado-pelos-demonios",13,"Cap\xedtulo 13 \u2014 Obcecado pela realidade","1:09:36","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-13/audiobook-capitulo-13.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-13/capitulo-13.srt",!0)
A.bM4=new B.ai("o-mundo-assombrado-pelos-demonios",14,"Cap\xedtulo 14 \u2014 A antici\xeancia","52:37","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-14/audiobook-capitulo-14.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-14/capitulo-14.srt",!0)
A.bL4=new B.ai("o-mundo-assombrado-pelos-demonios",15,"Cap\xedtulo 15 \u2014 O sono de Newton","35:41","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-15/audiobook-capitulo-15.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-15/capitulo-15.srt",!0)
A.bIg=new B.ai("o-mundo-assombrado-pelos-demonios",16,"Cap\xedtulo 16 \u2014 Quando os cientistas conhecem o pecado","26:27","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-16/audiobook-capitulo-16.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-16/capitulo-16.srt",!0)
A.bHS=new B.ai("o-mundo-assombrado-pelos-demonios",17,"Cap\xedtulo 17 \u2014 O casamento do ceticismo e da admira\xe7\xe3o","33:03","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-17/audiobook-capitulo-17.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-17/capitulo-17.srt",!0)
A.bKv=new B.ai("o-mundo-assombrado-pelos-demonios",18,"Cap\xedtulo 18 \u2014 O vento levanta poeira","25:59","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-18/audiobook-capitulo-18.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-18/capitulo-18.srt",!0)
A.bG9=new B.ai("o-mundo-assombrado-pelos-demonios",19,"Cap\xedtulo 19 \u2014 N\xe3o existem perguntas imbecis","47:28","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-19/audiobook-capitulo-19.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-19/capitulo-19.srt",!0)
A.bFV=new B.ai("o-mundo-assombrado-pelos-demonios",20,"Cap\xedtulo 20 \u2014 A casa em fogo","36:45","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-20/audiobook-capitulo-20.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-20/capitulo-20.srt",!0)
A.bKI=new B.ai("o-mundo-assombrado-pelos-demonios",21,"Cap\xedtulo 21 \u2014 O caminho para a liberdade","30:40","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-21/audiobook-capitulo-21.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-21/capitulo-21.srt",!0)
A.bLz=new B.ai("o-mundo-assombrado-pelos-demonios",22,"Cap\xedtulo 22 \u2014 Viciados em significados","26:42","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-22/audiobook-capitulo-22.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-22/capitulo-22.srt",!0)
A.bGk=new B.ai("o-mundo-assombrado-pelos-demonios",23,"Cap\xedtulo 23 \u2014 Maxwell e os \u201cnerds\u201d","58:38","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-23/audiobook-capitulo-23.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-23/capitulo-23.srt",!0)
A.bGP=new B.ai("o-mundo-assombrado-pelos-demonios",24,"Cap\xedtulo 24 \u2014 Ci\xeancia e bruxaria","45:30","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-24/audiobook-capitulo-24.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-24/capitulo-24.srt",!0)
A.bFG=new B.ai("o-mundo-assombrado-pelos-demonios",25,"Cap\xedtulo 25 \u2014 Os verdadeiros patriotas fazem perguntas","31:33","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-25/audiobook-capitulo-25.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-25/capitulo-25.srt",!0)
A.bHV=new B.ai("o-mundo-assombrado-pelos-demonios",26,"Cap\xedtulo 26 \u2014 Pref\xe1cio - Meus professores","12:16","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-27/audiobook-capitulo-00.mp3","/audiobooks/o-mundo-assombrado-pelos-demonios/capitulo-27/capitulo-00.srt",!0)
A.cb2=w([A.bJL,A.bL7,A.bLf,A.bFc,A.bLq,A.bH0,A.bK6,A.bLd,A.bKO,A.bJC,A.bGb,A.bIY,A.bK1,A.bGT,A.bM4,A.bL4,A.bIg,A.bHS,A.bKv,A.bG9,A.bFV,A.bKI,A.bLz,A.bGk,A.bGP,A.bFG,A.bHV],x.b)
A.bGR=new B.ai("o-mundo-de-sofia",0,"Apresenta\xe7\xe3o da Obra","0:51","/audiobooks/o-mundo-de-sofia/intro.mp3","/audiobooks/o-mundo-de-sofia/apresentacao.srt",!0)
A.bKu=new B.ai("o-mundo-de-sofia",1,"Cap\xedtulo 01 \u2014 O Jardim do \xc9den","16:54","/audiobooks/o-mundo-de-sofia/capitulo-01/audiobook-unidade-01.mp3","/audiobooks/o-mundo-de-sofia/capitulo-01/unidade-01.srt",!0)
A.bLe=new B.ai("o-mundo-de-sofia",2,"Cap\xedtulo 02 \u2014 A cartola","24:03","/audiobooks/o-mundo-de-sofia/capitulo-02/audiobook-unidade-02.mp3","/audiobooks/o-mundo-de-sofia/capitulo-02/unidade-02.srt",!0)
A.bLp=new B.ai("o-mundo-de-sofia",3,"Cap\xedtulo 03 \u2014 Os mitos","15:51","/audiobooks/o-mundo-de-sofia/capitulo-03/audiobook-unidade-03.mp3","/audiobooks/o-mundo-de-sofia/capitulo-03/unidade-03.srt",!0)
A.bHa=new B.ai("o-mundo-de-sofia",4,"Cap\xedtulo 04 \u2014 Os fil\xf3sofos da natureza","30:34","/audiobooks/o-mundo-de-sofia/capitulo-04/audiobook-unidade-04.mp3","/audiobooks/o-mundo-de-sofia/capitulo-04/unidade-04.srt",!0)
A.bHD=new B.ai("o-mundo-de-sofia",5,"Cap\xedtulo 05 \u2014 Dem\xf3crito","13:05","/audiobooks/o-mundo-de-sofia/capitulo-05/audiobook-unidade-05.mp3","/audiobooks/o-mundo-de-sofia/capitulo-05/unidade-05.srt",!0)
A.bHO=new B.ai("o-mundo-de-sofia",6,"Cap\xedtulo 06 \u2014 O destino","21:28","/audiobooks/o-mundo-de-sofia/capitulo-06/audiobook-unidade-06.mp3","/audiobooks/o-mundo-de-sofia/capitulo-06/unidade-06.srt",!0)
A.bLP=new B.ai("o-mundo-de-sofia",7,"Cap\xedtulo 07 \u2014 S\xf3crates","33:22","/audiobooks/o-mundo-de-sofia/capitulo-07/audiobook-unidade-07.mp3","/audiobooks/o-mundo-de-sofia/capitulo-07/unidade-07.srt",!0)
A.bF4=new B.ai("o-mundo-de-sofia",8,"Cap\xedtulo 08 \u2014 Atenas","14:11","/audiobooks/o-mundo-de-sofia/capitulo-08/audiobook-unidade-08.mp3","/audiobooks/o-mundo-de-sofia/capitulo-08/unidade-08.srt",!0)
A.bGu=new B.ai("o-mundo-de-sofia",9,"Cap\xedtulo 09 \u2014 Plat\xe3o","37:41","/audiobooks/o-mundo-de-sofia/capitulo-09/audiobook-unidade-09.mp3","/audiobooks/o-mundo-de-sofia/capitulo-09/unidade-09.srt",!0)
A.bFj=new B.ai("o-mundo-de-sofia",10,"Cap\xedtulo 10 \u2014 O Chal\xe9 do Major","21:15","/audiobooks/o-mundo-de-sofia/capitulo-10/audiobook-unidade-10.mp3","/audiobooks/o-mundo-de-sofia/capitulo-10/unidade-10.srt",!0)
A.bLr=new B.ai("o-mundo-de-sofia",11,"Cap\xedtulo 11 \u2014 Arist\xf3teles","40:56","/audiobooks/o-mundo-de-sofia/capitulo-11/audiobook-unidade-11.mp3","/audiobooks/o-mundo-de-sofia/capitulo-11/unidade-11.srt",!0)
A.bIP=new B.ai("o-mundo-de-sofia",12,"Cap\xedtulo 12 \u2014 O helenismo","44:39","/audiobooks/o-mundo-de-sofia/capitulo-12/audiobook-unidade-12.mp3","/audiobooks/o-mundo-de-sofia/capitulo-12/unidade-12.srt",!0)
A.bFz=new B.ai("o-mundo-de-sofia",13,"Cap\xedtulo 13 \u2014 Os cart\xf5es-postais","15:36","/audiobooks/o-mundo-de-sofia/capitulo-13/audiobook-unidade-13.mp3","/audiobooks/o-mundo-de-sofia/capitulo-13/unidade-13.srt",!0)
A.bLJ=new B.ai("o-mundo-de-sofia",14,"Cap\xedtulo 14 \u2014 Dois per\xedmetros culturais","38:02","/audiobooks/o-mundo-de-sofia/capitulo-14/audiobook-unidade-14.mp3","/audiobooks/o-mundo-de-sofia/capitulo-14/unidade-14.srt",!0)
A.bH5=new B.ai("o-mundo-de-sofia",15,"Cap\xedtulo 15 \u2014 A Idade M\xe9dia","53:27","/audiobooks/o-mundo-de-sofia/capitulo-15/audiobook-unidade-15.mp3","/audiobooks/o-mundo-de-sofia/capitulo-15/unidade-15.srt",!0)
A.bFQ=new B.ai("o-mundo-de-sofia",16,"Cap\xedtulo 16 \u2014 A Renascen\xe7a","1:04:34","/audiobooks/o-mundo-de-sofia/capitulo-16/audiobook-unidade-16.mp3","/audiobooks/o-mundo-de-sofia/capitulo-16/unidade-16.srt",!0)
A.bI8=new B.ai("o-mundo-de-sofia",17,"Cap\xedtulo 17 \u2014 O Barroco","33:13","/audiobooks/o-mundo-de-sofia/capitulo-17/audiobook-unidade-17.mp3","/audiobooks/o-mundo-de-sofia/capitulo-17/unidade-17.srt",!0)
A.bEW=new B.ai("o-mundo-de-sofia",18,"Cap\xedtulo 18 \u2014 Descartes","32:07","/audiobooks/o-mundo-de-sofia/capitulo-18/audiobook-unidade-18.mp3","/audiobooks/o-mundo-de-sofia/capitulo-18/unidade-18.srt",!0)
A.bII=new B.ai("o-mundo-de-sofia",19,"Cap\xedtulo 19 \u2014 Espinosa","21:09","/audiobooks/o-mundo-de-sofia/capitulo-19/audiobook-unidade-19.mp3","/audiobooks/o-mundo-de-sofia/capitulo-19/unidade-19.srt",!0)
A.bFx=new B.ai("o-mundo-de-sofia",20,"Cap\xedtulo 20 \u2014 Locke","22:20","/audiobooks/o-mundo-de-sofia/capitulo-20/audiobook-unidade-20.mp3","/audiobooks/o-mundo-de-sofia/capitulo-20/unidade-20.srt",!0)
A.bI3=new B.ai("o-mundo-de-sofia",21,"Cap\xedtulo 21 \u2014 Hume","33:11","/audiobooks/o-mundo-de-sofia/capitulo-21/audiobook-unidade-21.mp3","/audiobooks/o-mundo-de-sofia/capitulo-21/unidade-21.srt",!0)
A.bFp=new B.ai("o-mundo-de-sofia",22,"Cap\xedtulo 22 \u2014 Berkeley","10:14","/audiobooks/o-mundo-de-sofia/capitulo-22/audiobook-unidade-22.mp3","/audiobooks/o-mundo-de-sofia/capitulo-22/unidade-22.srt",!0)
A.bIW=new B.ai("o-mundo-de-sofia",23,"Cap\xedtulo 23 \u2014 Bjerkely","34:26","/audiobooks/o-mundo-de-sofia/capitulo-23/audiobook-unidade-23.mp3","/audiobooks/o-mundo-de-sofia/capitulo-23/unidade-23.srt",!0)
A.bJn=new B.ai("o-mundo-de-sofia",24,"Cap\xedtulo 24 \u2014 O Iluminismo","39:03","/audiobooks/o-mundo-de-sofia/capitulo-24/audiobook-unidade-24.mp3","/audiobooks/o-mundo-de-sofia/capitulo-24/unidade-24.srt",!0)
A.bGh=new B.ai("o-mundo-de-sofia",25,"Cap\xedtulo 25 \u2014 Kant","44:58","/audiobooks/o-mundo-de-sofia/capitulo-25/audiobook-unidade-25.mp3","/audiobooks/o-mundo-de-sofia/capitulo-25/unidade-25.srt",!0)
A.bEt=new B.ai("o-mundo-de-sofia",26,"Cap\xedtulo 26 \u2014 O Romantismo","39:38","/audiobooks/o-mundo-de-sofia/capitulo-26/audiobook-unidade-26.mp3","/audiobooks/o-mundo-de-sofia/capitulo-26/unidade-26.srt",!0)
A.bId=new B.ai("o-mundo-de-sofia",27,"Cap\xedtulo 27 \u2014 Hegel","27:48","/audiobooks/o-mundo-de-sofia/capitulo-27/audiobook-unidade-27.mp3","/audiobooks/o-mundo-de-sofia/capitulo-27/unidade-27.srt",!0)
A.bLG=new B.ai("o-mundo-de-sofia",28,"Cap\xedtulo 28 \u2014 Kierkegaard","30:39","/audiobooks/o-mundo-de-sofia/capitulo-28/audiobook-unidade-28.mp3","/audiobooks/o-mundo-de-sofia/capitulo-28/unidade-28.srt",!0)
A.bGH=new B.ai("o-mundo-de-sofia",29,"Cap\xedtulo 29 \u2014 Marx","38:46","/audiobooks/o-mundo-de-sofia/capitulo-29/audiobook-unidade-29.mp3","/audiobooks/o-mundo-de-sofia/capitulo-29/unidade-29.srt",!0)
A.bJM=new B.ai("o-mundo-de-sofia",30,"Cap\xedtulo 30 \u2014 Darwin","56:32","/audiobooks/o-mundo-de-sofia/capitulo-30/audiobook-unidade-30.mp3","/audiobooks/o-mundo-de-sofia/capitulo-30/unidade-30.srt",!0)
A.bFN=new B.ai("o-mundo-de-sofia",31,"Cap\xedtulo 31 \u2014 Freud","42:36","/audiobooks/o-mundo-de-sofia/capitulo-31/audiobook-unidade-31.mp3","/audiobooks/o-mundo-de-sofia/capitulo-31/unidade-31.srt",!0)
A.bHG=new B.ai("o-mundo-de-sofia",32,"Cap\xedtulo 32 \u2014 Nosso pr\xf3prio tempo","54:13","/audiobooks/o-mundo-de-sofia/capitulo-32/audiobook-unidade-32.mp3","/audiobooks/o-mundo-de-sofia/capitulo-32/unidade-32.srt",!0)
A.bHK=new B.ai("o-mundo-de-sofia",33,"Cap\xedtulo 33 \u2014 A festa no jardim","32:26","/audiobooks/o-mundo-de-sofia/capitulo-33/audiobook-unidade-33.mp3","/audiobooks/o-mundo-de-sofia/capitulo-33/unidade-33.srt",!0)
A.bKn=new B.ai("o-mundo-de-sofia",34,"Cap\xedtulo 34 \u2014 Contraponto","39:41","/audiobooks/o-mundo-de-sofia/capitulo-34/audiobook-unidade-34.mp3","/audiobooks/o-mundo-de-sofia/capitulo-34/unidade-34.srt",!0)
A.bJR=new B.ai("o-mundo-de-sofia",35,"Cap\xedtulo 35 \u2014 A grande explos\xe3o","22:06","/audiobooks/o-mundo-de-sofia/capitulo-35/audiobook-unidade-35.mp3","/audiobooks/o-mundo-de-sofia/capitulo-35/unidade-35.srt",!0)
A.chA=w([A.bGR,A.bKu,A.bLe,A.bLp,A.bHa,A.bHD,A.bHO,A.bLP,A.bF4,A.bGu,A.bFj,A.bLr,A.bIP,A.bFz,A.bLJ,A.bH5,A.bFQ,A.bI8,A.bEW,A.bII,A.bFx,A.bI3,A.bFp,A.bIW,A.bJn,A.bGh,A.bEt,A.bId,A.bLG,A.bGH,A.bJM,A.bFN,A.bHG,A.bHK,A.bKn,A.bJR],x.b)
A.bKF=new B.ai("o-ultimo-dia-de-um-condenado",0,"Cap\xedtulo 01 \u2014 I","2:54","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-01/audiobook-capitulo-01.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-01/capitulo-01.srt",!0)
A.bLZ=new B.ai("o-ultimo-dia-de-um-condenado",1,"Cap\xedtulo 02 \u2014 II","10:34","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-02/audiobook-capitulo-02.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-02/capitulo-02.srt",!0)
A.bLC=new B.ai("o-ultimo-dia-de-um-condenado",2,"Cap\xedtulo 03 \u2014 III","1:26","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-03/audiobook-capitulo-03.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-03/capitulo-03.srt",!0)
A.bKC=new B.ai("o-ultimo-dia-de-um-condenado",3,"Cap\xedtulo 04 \u2014 IV","0:47","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-04/audiobook-capitulo-04.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-04/capitulo-04.srt",!0)
A.bKw=new B.ai("o-ultimo-dia-de-um-condenado",4,"Cap\xedtulo 05 \u2014 V","3:05","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-05/audiobook-capitulo-05.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-05/capitulo-05.srt",!0)
A.bJ7=new B.ai("o-ultimo-dia-de-um-condenado",5,"Cap\xedtulo 06 \u2014 VI","3:50","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-06/audiobook-capitulo-06.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-06/capitulo-06.srt",!0)
A.bJb=new B.ai("o-ultimo-dia-de-um-condenado",6,"Cap\xedtulo 07 \u2014 VII","0:58","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-07/audiobook-capitulo-07.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-07/capitulo-07.srt",!0)
A.bLH=new B.ai("o-ultimo-dia-de-um-condenado",7,"Cap\xedtulo 08 \u2014 VIII","1:33","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-08/audiobook-capitulo-08.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-08/capitulo-08.srt",!0)
A.bEd=new B.ai("o-ultimo-dia-de-um-condenado",8,"Cap\xedtulo 09 \u2014 IX","1:14","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-09/audiobook-capitulo-09.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-09/capitulo-09.srt",!0)
A.bJm=new B.ai("o-ultimo-dia-de-um-condenado",9,"Cap\xedtulo 10 \u2014 X","2:15","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-10/audiobook-capitulo-10.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-10/capitulo-10.srt",!0)
A.bLu=new B.ai("o-ultimo-dia-de-um-condenado",10,"Cap\xedtulo 11 \u2014 XI","2:45","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-11/audiobook-capitulo-11.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-11/capitulo-11.srt",!0)
A.bLS=new B.ai("o-ultimo-dia-de-um-condenado",11,"Cap\xedtulo 12 \u2014 XII","3:24","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-12/audiobook-capitulo-12.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-12/capitulo-12.srt",!0)
A.bJk=new B.ai("o-ultimo-dia-de-um-condenado",12,"Cap\xedtulo 13 \u2014 XIII","15:06","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-13/audiobook-capitulo-13.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-13/capitulo-13.srt",!0)
A.bI7=new B.ai("o-ultimo-dia-de-um-condenado",13,"Cap\xedtulo 14 \u2014 XIV","4:54","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-14/audiobook-capitulo-14.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-14/capitulo-14.srt",!0)
A.bEF=new B.ai("o-ultimo-dia-de-um-condenado",14,"Cap\xedtulo 15 \u2014 XV","1:50","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-15/audiobook-capitulo-15.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-15/capitulo-15.srt",!0)
A.bLW=new B.ai("o-ultimo-dia-de-um-condenado",15,"Cap\xedtulo 16 \u2014 XVI","6:08","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-16/audiobook-capitulo-16.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-16/capitulo-16.srt",!0)
A.bIK=new B.ai("o-ultimo-dia-de-um-condenado",16,"Cap\xedtulo 17 \u2014 XVII","1:09","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-17/audiobook-capitulo-17.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-17/capitulo-17.srt",!0)
A.bGS=new B.ai("o-ultimo-dia-de-um-condenado",17,"Cap\xedtulo 18 \u2014 XVIII","0:30","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-18/audiobook-capitulo-18.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-18/capitulo-18.srt",!0)
A.bHZ=new B.ai("o-ultimo-dia-de-um-condenado",18,"Cap\xedtulo 19 \u2014 XIX","0:21","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-19/audiobook-capitulo-19.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-19/capitulo-19.srt",!0)
A.bM5=new B.ai("o-ultimo-dia-de-um-condenado",19,"Cap\xedtulo 20 \u2014 XX","1:16","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-20/audiobook-capitulo-20.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-20/capitulo-20.srt",!0)
A.bL5=new B.ai("o-ultimo-dia-de-um-condenado",20,"Cap\xedtulo 21 \u2014 XXI","4:04","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-21/audiobook-capitulo-21.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-21/capitulo-21.srt",!0)
A.bHx=new B.ai("o-ultimo-dia-de-um-condenado",21,"Cap\xedtulo 22 \u2014 XXII","11:20","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-22/audiobook-capitulo-22.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-22/capitulo-22.srt",!0)
A.bLN=new B.ai("o-ultimo-dia-de-um-condenado",22,"Cap\xedtulo 23 \u2014 XXIII","10:30","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-23/audiobook-capitulo-23.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-23/capitulo-23.srt",!0)
A.bGx=new B.ai("o-ultimo-dia-de-um-condenado",23,"Cap\xedtulo 24 \u2014 XXIV","0:38","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-24/audiobook-capitulo-24.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-24/capitulo-24.srt",!0)
A.bKf=new B.ai("o-ultimo-dia-de-um-condenado",24,"Cap\xedtulo 25 \u2014 XXV","0:34","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-25/audiobook-capitulo-25.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-25/capitulo-25.srt",!0)
A.bLT=new B.ai("o-ultimo-dia-de-um-condenado",25,"Cap\xedtulo 26 \u2014 XXVI","2:32","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-26/audiobook-capitulo-26.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-26/capitulo-26.srt",!0)
A.bEq=new B.ai("o-ultimo-dia-de-um-condenado",26,"Cap\xedtulo 27 \u2014 XXVII","0:54","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-27/audiobook-capitulo-27.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-27/capitulo-27.srt",!0)
A.bH2=new B.ai("o-ultimo-dia-de-um-condenado",27,"Cap\xedtulo 28 \u2014 XXVIII","0:58","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-28/audiobook-capitulo-28.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-28/capitulo-28.srt",!0)
A.bGF=new B.ai("o-ultimo-dia-de-um-condenado",28,"Cap\xedtulo 29 \u2014 XXIX","4:13","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-29/audiobook-capitulo-29.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-29/capitulo-29.srt",!0)
A.bJT=new B.ai("o-ultimo-dia-de-um-condenado",29,"Cap\xedtulo 30 \u2014 XXX","5:39","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-30/audiobook-capitulo-30.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-30/capitulo-30.srt",!0)
A.bIy=new B.ai("o-ultimo-dia-de-um-condenado",30,"Cap\xedtulo 31 \u2014 XXXI","1:14","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-31/audiobook-capitulo-31.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-31/capitulo-31.srt",!0)
A.bIG=new B.ai("o-ultimo-dia-de-um-condenado",31,"Cap\xedtulo 32 \u2014 XXXII","4:08","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-32/audiobook-capitulo-32.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-32/capitulo-32.srt",!0)
A.bLL=new B.ai("o-ultimo-dia-de-um-condenado",32,"Cap\xedtulo 33 \u2014 XXXIII","6:47","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-33/audiobook-capitulo-33.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-33/capitulo-33.srt",!0)
A.bHE=new B.ai("o-ultimo-dia-de-um-condenado",33,"Cap\xedtulo 34 \u2014 XXXIV","1:20","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-34/audiobook-capitulo-34.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-34/capitulo-34.srt",!0)
A.bHe=new B.ai("o-ultimo-dia-de-um-condenado",34,"Cap\xedtulo 35 \u2014 XXXV","0:24","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-35/audiobook-capitulo-35.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-35/capitulo-35.srt",!0)
A.bIz=new B.ai("o-ultimo-dia-de-um-condenado",35,"Cap\xedtulo 36 \u2014 XXXVI","1:47","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-36/audiobook-capitulo-36.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-36/capitulo-36.srt",!0)
A.bKA=new B.ai("o-ultimo-dia-de-um-condenado",36,"Cap\xedtulo 37 \u2014 XXXVII","0:43","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-37/audiobook-capitulo-37.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-37/capitulo-37.srt",!0)
A.bIR=new B.ai("o-ultimo-dia-de-um-condenado",37,"Cap\xedtulo 38 \u2014 XXXVIII","0:32","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-38/audiobook-capitulo-38.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-38/capitulo-38.srt",!0)
A.bH3=new B.ai("o-ultimo-dia-de-um-condenado",38,"Cap\xedtulo 39 \u2014 XXXIX","1:23","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-39/audiobook-capitulo-39.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-39/capitulo-39.srt",!0)
A.bEH=new B.ai("o-ultimo-dia-de-um-condenado",39,"Cap\xedtulo 40 \u2014 XL","1:36","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-40/audiobook-capitulo-40.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-40/capitulo-40.srt",!0)
A.bJt=new B.ai("o-ultimo-dia-de-um-condenado",40,"Cap\xedtulo 41 \u2014 XLI","3:03","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-41/audiobook-capitulo-41.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-41/capitulo-41.srt",!0)
A.bFf=new B.ai("o-ultimo-dia-de-um-condenado",41,"Cap\xedtulo 42 \u2014 XLII","4:18","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-42/audiobook-capitulo-42.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-42/capitulo-42.srt",!0)
A.bIb=new B.ai("o-ultimo-dia-de-um-condenado",42,"Cap\xedtulo 43 \u2014 XLIII","4:43","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-43/audiobook-capitulo-43.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-43/capitulo-43.srt",!0)
A.bGX=new B.ai("o-ultimo-dia-de-um-condenado",43,"Cap\xedtulo 44 \u2014 XLIV","0:30","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-44/audiobook-capitulo-44.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-44/capitulo-44.srt",!0)
A.bFk=new B.ai("o-ultimo-dia-de-um-condenado",44,"Cap\xedtulo 45 \u2014 XLV","0:40","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-45/audiobook-capitulo-45.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-45/capitulo-45.srt",!0)
A.bEQ=new B.ai("o-ultimo-dia-de-um-condenado",45,"Cap\xedtulo 46 \u2014 XLVI","0:27","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-46/audiobook-capitulo-46.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-46/capitulo-46.srt",!0)
A.bFv=new B.ai("o-ultimo-dia-de-um-condenado",46,"Cap\xedtulo 47 \u2014 XLVII","0:15","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-47/audiobook-capitulo-47.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-47/capitulo-47.srt",!0)
A.bFM=new B.ai("o-ultimo-dia-de-um-condenado",47,"Cap\xedtulo 48 \u2014 XLVIII","11:53","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-48/audiobook-capitulo-48.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-48/capitulo-48.srt",!0)
A.bH_=new B.ai("o-ultimo-dia-de-um-condenado",48,"Cap\xedtulo 49 \u2014 XLIX","1:11","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-49/audiobook-capitulo-49.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-49/capitulo-49.srt",!0)
A.bFt=new B.ai("o-ultimo-dia-de-um-condenado",49,"Cap\xedtulo 50 \u2014 Pref\xe1cio","0:33","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-50/audiobook-prefacio.mp3","/audiobooks/o-ultimo-dia-de-um-condenado/capitulo-50/prefacio.srt",!0)
A.c7A=w([A.bKF,A.bLZ,A.bLC,A.bKC,A.bKw,A.bJ7,A.bJb,A.bLH,A.bEd,A.bJm,A.bLu,A.bLS,A.bJk,A.bI7,A.bEF,A.bLW,A.bIK,A.bGS,A.bHZ,A.bM5,A.bL5,A.bHx,A.bLN,A.bGx,A.bKf,A.bLT,A.bEq,A.bH2,A.bGF,A.bJT,A.bIy,A.bIG,A.bLL,A.bHE,A.bHe,A.bIz,A.bKA,A.bIR,A.bH3,A.bEH,A.bJt,A.bFf,A.bIb,A.bGX,A.bFk,A.bEQ,A.bFv,A.bFM,A.bH_,A.bFt],x.b)
A.akM=new C.dx(["etica-a-nicomaco",A.c1W,"o-contrato-social",A.ciU,"o-leviata",A.cyz,"a-republica",A.cQC,"o-espirito-das-leis",A.cu2,"o-que-e-direito",A.cD8,"acesso-a-justica",A.ck6,"justica-o-que-e-fazer-a-coisa-certa",A.cqZ,"introducao-ao-estudo-do-direito",A.ceL,"vigiar-e-punir",A.cPB,"sobre-a-liberdade",A.cm6,"o-processo",A.chF,"crime-e-castigo",A.cdG,"direito-penal-do-equilibrio",A.cp_,y.h,A.cAU,"1984",A.cQ8,y.p,A.c4q,"como-as-democracias-morrem",A.c26,"a-revolucao-dos-bichos",A.cbz,"o-monge-e-o-executivo",A.cju,"o-mundo-assombrado-pelos-demonios",A.cb2,"o-mundo-de-sofia",A.chA,"o-ultimo-dia-de-um-condenado",A.c7A],C.K("dx<c,L<ai>>"))
A.cYK=new C.a3(D.cO,[],x.G)
A.deo=new C.C(D.ac,At.XF,null)
A.cnM=w([Ar.m3,D.K,D.K,D.qd],x.W)
A.cmx=w([0,0.26,0.52,1],C.K("q<U>"))
A.bXz=new C.aY(D.aR,D.b4,D.Q,A.cnM,A.cmx,null)
A.aJP=new C.u(null,null,null,null,null,A.bXz,D.k)
A.b_5=new C.co(A.aJP,D.aH,null,null)
A.drl=new C.e0(0,0,0,0,null,null,A.b_5,null)
A.dvF=new C.Y("Favoritos",D.c4)
A.dx3=new C.Y("Desempenho nos Audiobooks",D.eY)
A.dGG=new C.abS(16)
A.dGI=new C.abT(9,3)
A.dTZ=new C.t(!0,D.f,null,null,null,null,13.5,D.Y,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dWQ=new C.t(!0,D.iA,null,null,null,null,11,D.Y,null,1.4,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dYL=new C.t(!0,D.f,null,null,null,null,15.5,D.p,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e1p=new C.t(!0,D.f,null,null,null,null,23,D.an,null,null,null,null,1.08,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e1Y=new C.t(!0,D.iA,null,null,null,null,10,D.Y,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e6s=new C.t(!0,D.f,null,null,null,null,20,D.an,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.edN=new C.E("Cap\xedtulos",null,D.k2,null,null,null,null,null,null,null,null)
A.egw=new C.E("Ver o livro",null,null,null,null,null,null,null,null,null,null)
A.f3O=new C.z("audio-imersivo-progresso",x.O)
A.f3P=new C.z("audio-imersivo-player",x.O)
A.f4D=new C.z("audiobooks-todos-lista",x.O)
A.f4R=new C.z("voltar-topo-audiobooks",x.O)
A.f4U=new C.z("tela-audiobooks-todos-inicio",x.O)
A.f51=new C.z("tela-audiobook-imersivo-inicio",x.O)
A.f6C=new C.z("audio-imersivo-voltar-15",x.O)
A.f6M=new C.z("audio-imersivo-imagem-momento",x.O)
A.f72=new C.z("audio-imersivo-play-pause",x.O)
A.f7v=new C.z("audio-imersivo-mostrar-tudo",x.O)
A.f7C=new C.z("audio-imersivo-menu-topo",x.O)
A.f7H=new C.z("audio-imersivo-legenda",x.O)
A.f8b=new C.z("audio-imersivo-voltar",x.O)
A.f8h=new C.z("audio-imersivo-lista-capitulos",x.O)
A.f90=new C.z("audio-imersivo-velocidade",x.O)
A.ayH=new C.z("audio-imersivo-fundo-capa",x.O)
A.f9n=new C.z("audio-imersivo-toque-imagem",x.O)
A.fa0=new C.z("audio-imersivo-fundo-capitulo",x.O)
A.fa7=new C.z("audio-imersivo-fechar-capitulos",x.O)
A.fai=new C.z("audio-imersivo-fundo-trecho",x.O)
A.faG=new C.z("audio-imersivo-capitulos-topo",x.O)
A.faN=new C.z("audio-imersivo-voltar-discreto",x.O)
A.faQ=new C.z("audio-imersivo-ver-livro",x.O)
A.faV=new C.z("audio-imersivo-item-titulo",x.O)
A.fb3=new C.z("audio-imersivo-escutado",x.O)
A.fcL=new C.z("audio-imersivo-so-imagem",x.O)
A.fcV=new C.z("audiobooks-progresso-lista",x.O)
A.fdo=new C.z("audio-imersivo-legenda-estado",x.O)
A.fdF=new C.z("audio-imersivo-avancar-15",x.O)})();(function staticFields(){$.dPB=C.H(x.N,x.A)
$.dPA=C.H(x.N,C.K("a9<L<e>>"))})()};
(a=>{a["Vc9bfxw74lGHMb+gAt/sB2z7554="]=a.current})($__dart_deferred_initializers__);