((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,Ad,Ae,Af,P,Ag,L,V,C={
euc(a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=$.dIz()
A.fR(a7)
x=a6.a.get(a7)
if(x==null){a6=A.a([],y.E)
for(w=J.aj(a7);w.q();)a6.push(new C.drW(w.gC(w)).$0())
$.dIz().m(0,a7,a6)
x=a6}a6=y.N
w=A.ay(a6)
for(v=J.aj(b1);v.q();)w.E(0,B.b.u(v.gC(v)).toLowerCase())
v=y.s
u=A.a([],v)
for(t=J.aj(a9);t.q();)u.push(B.b.u(t.gC(t)).toLowerCase())
t=A.ay(a6)
for(s=J.aj(b0);s.q();)t.E(0,B.b.u(s.gC(s)).toLowerCase())
r=J.qT(a8)
q=A.a([],v)
for(v=J.cT(b2),s=v.gR(b2),p=0;s.q();){o=s.gC(s)
n=B.c.cD(D.DR,o)
if(n>=0)p|=B.m.oK(1,n)
else q.push(o.toLowerCase())}s=y.S
o=A.I(a6,s)
for(m=0;m<4;++m)o.m(0,D.DR[m],0)
l=A.I(a6,s)
k=A.I(a6,s)
j=A.I(a6,s)
i=A.I(a6,s)
for(s=J.aj(x),h=0;s.q();){g=s.gC(s)
f=v.gae(b2)||(g.y&p)>>>0!==0||B.c.aT(q,B.b.ge7(g.x))
e=w.a===0||w.k(0,g.b)
d=u.length===0||B.c.aT(u,new C.drX(g))
a0=t.a===0||t.k(0,g.r)
a1=r.a===0||r.k(0,g.w)
if(f&&e&&d&&a0&&a1)++h
if(e&&d&&a0&&a1)for(a2=g.y,n=0;n<4;++n)if((a2&B.m.a21(1,n))>>>0!==0){a3=D.DR[n]
a4=o.h(0,a3)
a4.toString
o.m(0,a3,a4+1)}if(f&&d&&a0&&a1&&g.a.length!==0){a2=g.a
a4=l.h(0,a2)
l.m(0,a2,(a4==null?0:a4)+1)}if(f&&e&&a0&&a1&&g.c.length!==0){a2=g.c
a4=k.h(0,a2)
k.m(0,a2,(a4==null?0:a4)+1)}if(f&&e&&d&&a1&&g.f.length!==0){a2=g.f
a4=j.h(0,a2)
j.m(0,a2,(a4==null?0:a4)+1)}if(f&&e&&d&&a0&&g.w!=null){a5=J.a7(g.w)
g=i.h(0,a5)
i.m(0,a5,(g==null?0:g)+1)}}return A.a4(["total",h,"segmentos",o,"disciplinas",l,"assuntos",k,"bancas",j,"anos",i],a6,y.z)},
a_Q:function a_Q(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
drW:function drW(d){this.a=d},
drX:function drX(d){this.a=d},
f2(d){var x=d==null?null:B.b.u(J.a7(d))
return x==null?"":x},
jH(d){var x
if(typeof d=="number")x=B.l.a9(d)
else{x=A.bg(C.f2(d),null)
if(x==null)x=0}return x},
we(d){var x
if(y.j.b(d)){x=J.fO(d,y.f)
x=A.f4(x,new C.dmj(),x.$ti.i("M.E"),y.P)
x=A.G(x,A.N(x).i("M.E"))}else x=G.bx
return x},
dUJ(d){var x
if(y.j.b(d)){x=J.bC(d,C.ez6(),y.N).bC(0,new C.dmn())
x=A.G(x,x.$ti.i("M.E"))}else{x=B.b.e_(C.f2(d),A.W("[,|]",!0,!1,!1,!1))
x=new A.a8(x,new C.dmo(),A.a0(x).i("a8<1,c>")).bC(0,new C.dmp())
x=A.G(x,x.$ti.i("M.E"))}return x},
yv(d){return A.h1(B.m.n(d),A.W("(\\d)(?=(\\d{3})+$)",!0,!1,!1,!1),new C.dkV(),null)},
S9(d){var x,w={}
w.a=B.b.u(d.toLowerCase())
Ah.Fp.aW(0,new C.dk1(w))
x=B.b.cE(w.a,A.W("^direitos?\\s+(do\\s+|da\\s+|de\\s+)?",!0,!1,!1,!1),"")
w.a=x
w=A.W("[^a-z0-9]+",!0,!1,!1,!1)
return B.b.u(A.aa(x,w," "))},
dEV(d){var x="processual",w=d.toLowerCase()
if(B.b.k(w,"penal")&&!B.b.k(w,x))return B.eq
if(B.b.k(w,"constitucional"))return B.fb
if(B.b.k(w,"civil")&&!B.b.k(w,x))return E.a14
if(B.b.k(w,x))return B.bX
if(B.b.k(w,"trabalho"))return B.ij
if(B.b.k(w,"tribut")||B.b.k(w,"financeiro"))return Ak.Df
if(B.b.k(w,"administrativo"))return AF.nk
if(B.b.k(w,"empresarial"))return B_.uC
if(B.b.k(w,"previdenci"))return Al.N7
if(B.b.k(w,"eleitoral"))return B.nl
if(B.b.k(w,"ambiental"))return B0.uD
if(B.b.k(w,"consumidor"))return B.N2
if(B.b.k(w,"humanos"))return B.ca
if(B.b.k(w,"internacional"))return AV.MH
if(B.b.k(w,"militar"))return B.eb
if(B.b.k(w,"crian\xe7a")||B.b.k(w,"crianca"))return B.D6
return B.er},
eqU(d){return A.a4(["id",d.a,"enunciado",d.b,"alternativas",d.c,"gabarito",d.d,"disciplina",d.e,"assunto",d.f,"tema",d.r,"nivel",d.w,"ano",d.x,"banca",d.y,"orgao",d.z,"prova",d.Q,"texto_associado",d.as,"imagem_url",d.at,"explicacao",d.ax,"segmento",d.ch,"cargo",d.CW],y.N,y.z)},
dU9(d){var x,w,v,u,t,s,r,q,p,o,n,m="modo"
if(y.f.b(d)){x=A.c5(d,y.N,y.z)
if(B.c.k(C.dUJ(x.h(0,"status")),"errei"))x.m(0,m,"revisar")
w=H.dg(x.h(0,m)).length===0?"sortear":H.dg(x.h(0,m))
v=H.dg(x.h(0,"area")).length===0?null:H.dg(x.h(0,"area"))
u=F.Bm(x.h(0,"disciplinas"))
t=F.Bm(x.h(0,"assuntos"))
s=F.Bm(x.h(0,"anos"))
r=y.Y
s=A.G(new A.e_(new A.a8(s,A.ds5(),A.a0(s).i("a8<1,t?>")),r),r.i("M.E"))
r=F.Bm(x.h(0,"bancas"))
q=F.Bm(x.h(0,"segmentos"))
p=F.Bm(x.h(0,"status"))
o=x.h(0,"quantidade")
o=typeof o=="number"?B.l.a9(o):A.bg(H.dg(o),null)
if(o==null)o=20
n=J.z(x.h(0,"quantidade_todas"),!0)||J.z(x.h(0,"quantidadeTodas"),!0)
return new F.mJ(w,v,u,t,s,r,q,p,o,n,!J.z(x.h(0,"ordem"),"original"),J.z(x.h(0,"novas"),!0))}return R.Mk},
dmj:function dmj(){},
dmn:function dmn(){},
dmo:function dmo(){},
dmp:function dmp(){},
dkV:function dkV(){},
dk1:function dk1(d){this.a=d},
yb:function yb(d,e){this.c=d
this.a=e},
aLv:function aLv(d,e,f,g,h,i,j,k,l,m){var _=this
_.d=0
_.w=_.r=_.f=_.e=!1
_.x=0
_.y=d
_.z=e
_.Q=18757
_.as=f
_.at=g
_.ax=h
_.ay=i
_.ch="pendentes"
_.CW=null
_.cx=j
_.cy=k
_.db=null
_.dx=l
_.dy=m
_.fr=!1
_.c=_.a=_.fx=null},
cin:function cin(d){this.a=d},
cfP:function cfP(d){this.a=d},
cfQ:function cfQ(){},
cfR:function cfR(d,e,f){this.a=d
this.b=e
this.c=f},
cgg:function cgg(){},
cfS:function cfS(d){this.a=d},
cfU:function cfU(d){this.a=d},
cfV:function cfV(d){this.a=d},
cfW:function cfW(d,e){this.a=d
this.b=e},
cfX:function cfX(d,e){this.a=d
this.b=e},
cfY:function cfY(d,e){this.a=d
this.b=e},
cfZ:function cfZ(d,e){this.a=d
this.b=e},
cg_:function cg_(d,e){this.a=d
this.b=e},
cg0:function cg0(){},
cg1:function cg1(){},
cg2:function cg2(){},
cg4:function cg4(){},
cg5:function cg5(){},
cg6:function cg6(){},
cg7:function cg7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cg8:function cg8(d,e){this.a=d
this.b=e},
cfE:function cfE(d,e){this.a=d
this.b=e},
cg9:function cg9(d){this.a=d},
ch2:function ch2(){},
ch3:function ch3(d){this.a=d},
ch0:function ch0(){},
ch1:function ch1(d){this.a=d},
cfx:function cfx(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
cfw:function cfw(d){this.a=d},
cfy:function cfy(d,e){this.a=d
this.b=e},
chY:function chY(d){this.a=d},
chZ:function chZ(d){this.a=d},
ci_:function ci_(d){this.a=d},
ci0:function ci0(){},
ci1:function ci1(d){this.a=d},
ci2:function ci2(d,e){this.a=d
this.b=e},
ci3:function ci3(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
ci4:function ci4(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
chX:function chX(d,e){this.a=d
this.b=e},
ci5:function ci5(d){this.a=d},
chN:function chN(d,e){this.a=d
this.b=e},
cfs:function cfs(d){this.a=d},
cgs:function cgs(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
ch6:function ch6(d,e,f){this.a=d
this.b=e
this.c=f},
ch5:function ch5(d){this.a=d},
ch7:function ch7(){},
chQ:function chQ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
chO:function chO(d,e,f){this.a=d
this.b=e
this.c=f},
chP:function chP(d,e,f){this.a=d
this.b=e
this.c=f},
cfp:function cfp(){},
cfq:function cfq(){},
cfr:function cfr(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cfo:function cfo(d,e,f){this.a=d
this.b=e
this.c=f},
chk:function chk(){},
chg:function chg(){},
chh:function chh(d){this.a=d},
chb:function chb(d){this.a=d},
chi:function chi(d){this.a=d},
cha:function cha(d){this.a=d},
chj:function chj(d){this.a=d},
ch9:function ch9(d){this.a=d},
cfz:function cfz(d,e){this.a=d
this.b=e},
chu:function chu(d){this.a=d},
chv:function chv(d){this.a=d},
cht:function cht(d){this.a=d},
chw:function chw(d){this.a=d},
chs:function chs(d){this.a=d},
chx:function chx(d){this.a=d},
chy:function chy(d){this.a=d},
chr:function chr(d){this.a=d},
chz:function chz(d,e){this.a=d
this.b=e},
cgr:function cgr(d,e,f){this.a=d
this.b=e
this.c=f},
cgp:function cgp(d){this.a=d},
cgq:function cgq(d){this.a=d},
ci8:function ci8(d,e){this.a=d
this.b=e},
ci9:function ci9(d,e,f){this.a=d
this.b=e
this.c=f},
ci7:function ci7(d,e){this.a=d
this.b=e},
cfA:function cfA(d,e){this.a=d
this.b=e},
cfB:function cfB(d,e){this.a=d
this.b=e},
cfD:function cfD(d,e){this.a=d
this.b=e},
cfC:function cfC(d,e){this.a=d
this.b=e},
cgO:function cgO(d){this.a=d},
cgP:function cgP(){},
cgQ:function cgQ(d){this.a=d},
cgR:function cgR(){},
cgS:function cgS(d,e){this.a=d
this.b=e},
cgN:function cgN(d,e){this.a=d
this.b=e},
cgT:function cgT(d,e){this.a=d
this.b=e},
cgU:function cgU(){},
cia:function cia(d){this.a=d},
cib:function cib(d,e){this.a=d
this.b=e},
chp:function chp(d,e){this.a=d
this.b=e},
chm:function chm(d){this.a=d},
cho:function cho(d,e){this.a=d
this.b=e},
chn:function chn(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
chl:function chl(){},
chK:function chK(d,e){this.a=d
this.b=e},
chE:function chE(d,e){this.a=d
this.b=e},
chD:function chD(d,e){this.a=d
this.b=e},
chF:function chF(d,e,f){this.a=d
this.b=e
this.c=f},
chC:function chC(d,e){this.a=d
this.b=e},
chG:function chG(d,e,f){this.a=d
this.b=e
this.c=f},
chB:function chB(d,e,f){this.a=d
this.b=e
this.c=f},
chH:function chH(d,e,f){this.a=d
this.b=e
this.c=f},
chA:function chA(d,e){this.a=d
this.b=e},
chI:function chI(d,e,f){this.a=d
this.b=e
this.c=f},
chJ:function chJ(d,e){this.a=d
this.b=e},
cim:function cim(d,e){this.a=d
this.b=e},
cik:function cik(d){this.a=d},
QX:function QX(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.w=h
_.a=i},
af_:function af_(d,e){var _=this
_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=$
_.ay=null
_.ch=d
_.cx=_.CW=!1
_.cy=0
_.db=e
_.c=_.a=null},
c1v:function c1v(){},
c0m:function c0m(d){this.a=d},
c0n:function c0n(d,e){this.a=d
this.b=e},
c0D:function c0D(){},
c0E:function c0E(d){this.a=d},
c0l:function c0l(d,e){this.a=d
this.b=e},
c0N:function c0N(d,e){this.a=d
this.b=e},
c0F:function c0F(){},
c0G:function c0G(){},
c0H:function c0H(){},
c0I:function c0I(d){this.a=d},
c0J:function c0J(d){this.a=d},
c0K:function c0K(){},
c0L:function c0L(d){this.a=d},
c0M:function c0M(){},
c1p:function c1p(){},
c1n:function c1n(d){this.a=d},
c1o:function c1o(d){this.a=d},
c1q:function c1q(){},
c1r:function c1r(){},
c1s:function c1s(){},
c1l:function c1l(d){this.a=d},
c1m:function c1m(d){this.a=d},
c1t:function c1t(){},
c1u:function c1u(){},
c0A:function c0A(d){this.a=d},
c0B:function c0B(d){this.a=d},
c0C:function c0C(d,e,f){this.a=d
this.b=e
this.c=f},
c0s:function c0s(){},
c0q:function c0q(d){this.a=d},
c0r:function c0r(d){this.a=d},
c0t:function c0t(){},
c0u:function c0u(d){this.a=d},
c0v:function c0v(d){this.a=d},
c0w:function c0w(){},
c0o:function c0o(d){this.a=d},
c0p:function c0p(d){this.a=d},
c0x:function c0x(){},
c0y:function c0y(){},
c0z:function c0z(){},
c1b:function c1b(d){this.a=d},
c1c:function c1c(){},
c1d:function c1d(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
c0W:function c0W(d){this.a=d},
c1k:function c1k(d,e,f){this.a=d
this.b=e
this.c=f},
c1a:function c1a(){},
c1h:function c1h(d){this.a=d},
c1e:function c1e(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
c0V:function c0V(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
c0R:function c0R(){},
c0S:function c0S(d){this.a=d},
c0T:function c0T(d){this.a=d},
c0U:function c0U(){},
c1g:function c1g(d,e,f){this.a=d
this.b=e
this.c=f},
c14:function c14(d){this.a=d},
c15:function c15(d){this.a=d},
c16:function c16(d){this.a=d},
c17:function c17(d){this.a=d},
c1j:function c1j(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
c19:function c19(){},
c18:function c18(d,e){this.a=d
this.b=e},
c1f:function c1f(d){this.a=d},
c1i:function c1i(d){this.a=d},
c0X:function c0X(){},
c0Y:function c0Y(d){this.a=d},
c0Q:function c0Q(d){this.a=d},
c0Z:function c0Z(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c0P:function c0P(d,e,f){this.a=d
this.b=e
this.c=f},
c1_:function c1_(d,e){this.a=d
this.b=e},
c0O:function c0O(d,e){this.a=d
this.b=e},
c10:function c10(d,e){this.a=d
this.b=e},
c11:function c11(d,e){this.a=d
this.b=e},
c12:function c12(d,e,f){this.a=d
this.b=e
this.c=f},
c13:function c13(){},
c1E:function c1E(d){this.a=d},
c1F:function c1F(d){this.a=d},
c1D:function c1D(d){this.a=d},
c1G:function c1G(d){this.a=d},
c1C:function c1C(d){this.a=d},
c1I:function c1I(d){this.a=d},
c1B:function c1B(d){this.a=d},
c1J:function c1J(d){this.a=d},
c1A:function c1A(d){this.a=d},
c1K:function c1K(d){this.a=d},
c1z:function c1z(d){this.a=d},
c1L:function c1L(d){this.a=d},
c1y:function c1y(d){this.a=d},
c1M:function c1M(d){this.a=d},
c1x:function c1x(d){this.a=d},
c1N:function c1N(d){this.a=d},
c1w:function c1w(d,e){this.a=d
this.b=e},
c1O:function c1O(){},
c1H:function c1H(){},
c1P:function c1P(){},
eet(d,e){var x,w,v,u,t=null
A:{x=B.l.ab(25.5)
w=A.bM(x,e.J()>>>16&255,e.J()>>>8&255,e.J()&255)
v=A.bM(20,e.J()>>>16&255,e.J()>>>8&255,e.J()&255)
x=A.bM(x,e.J()>>>16&255,e.J()>>>8&255,e.J()&255)
x=new A.mp(A.a4([new A.S5(B.az,B.ax),w,new A.S5(B.az,B.aw),v,new A.S5(B.az,B.av),x,B.ax,null,B.aw,null,B.av,null,B.o7,B.H],y.l,y._),y.Z)
break A}u=x
x=A.iB(t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t,t)
w=C.dOM(t,t,e)
return x.bTR(C.dOM(t,t,d),w,u)},
dOM(d,e,f){var x=f==null?d:f
if((x==null?e:x)==null)return null
return new A.mp(A.a4([B.aB,e,B.az,f,B.o7,d],y.l,y._),y.Z)}},D,H,M,Ah,Q,E,Ai,F,R,A2,K,S,Aj,Ak,Al,W,Am,An,N,Ao,Ap,Aq,A3,Ar,As,At,Au,Av,Aw,T,A4,A5,Ax,X,Ay,O,Az,A6,AA,AB,AC,AD,AE,AF,AG,A7,U,AH,A8,AI,AJ,Y,AK,AL,A9,G,AM,I,AN,AO,AP,AQ,AR,Z,AS,AT,AU,AV,Aa,AW,A_,AX,AY,A0,A1,AZ,B_,B0,B1,Ab,B2,B3,B4,Ac,B5,B6
J=c[1]
A=c[0]
B=c[2]
Ad=c[198]
Ae=c[240]
Af=c[409]
P=c[955]
Ag=c[353]
L=c[178]
V=c[942]
C=a.updateHolder(c[145],C)
D=c[996]
H=c[187]
M=c[965]
Ah=c[765]
Q=c[160]
E=c[945]
Ai=c[334]
F=c[166]
R=c[944]
A2=c[296]
K=c[254]
S=c[964]
Aj=c[583]
Ak=c[886]
Al=c[931]
W=c[609]
Am=c[410]
An=c[413]
N=c[909]
Ao=c[318]
Ap=c[332]
Aq=c[949]
A3=c[189]
Ar=c[163]
As=c[554]
At=c[567]
Au=c[990]
Av=c[839]
Aw=c[290]
T=c[280]
A4=c[272]
A5=c[71]
Ax=c[476]
X=c[171]
Ay=c[969]
O=c[750]
Az=c[250]
A6=c[322]
AA=c[529]
AB=c[310]
AC=c[720]
AD=c[348]
AE=c[399]
AF=c[442]
AG=c[724]
A7=c[488]
U=c[395]
AH=c[978]
A8=c[237]
AI=c[364]
AJ=c[446]
Y=c[242]
AK=c[406]
AL=c[284]
A9=c[818]
G=c[243]
AM=c[612]
I=c[764]
AN=c[793]
AO=c[252]
AP=c[281]
AQ=c[294]
AR=c[321]
Z=c[610]
AS=c[659]
AT=c[218]
AU=c[497]
AV=c[520]
Aa=c[526]
AW=c[733]
A_=c[216]
AX=c[304]
AY=c[385]
A0=c[259]
A1=c[285]
AZ=c[954]
B_=c[445]
B0=c[448]
B1=c[980]
Ab=c[569]
B2=c[263]
B3=c[186]
B4=c[418]
Ac=c[388]
B5=c[352]
B6=c[345]
C.a_Q.prototype={}
C.yb.prototype={
M(){var x=y.N
return new C.aLv(new A.cR(B.bj,$.aF()),D.a6D,B.c_,G.bx,G.bx,G.bx,G.bx,A.ay(x),A.I(x,y.P),A.I(x,y.V))}}
C.aLv.prototype={
gagF(){this.a.toString
return new L.In()},
grZ(){var x,w
try{x=$.bb().b
x===$&&A.f()
return x}catch(w){return null}},
a0(){this.a6()
$.aM.p1$.push(new C.cin(this))},
p(){var x=this.fx
if(x!=null)x.T(0)
x=this.y
x.a5$=$.aF()
x.a_$=0
this.a7()},
a1a(d){return this.bDg(d)},
bDg(d){var x=0,w=A.l(y.D),v,u,t,s
var $async$a1a=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bk(),$async$a1a)
case 3:s=f
try{u=A.bm(J.x(s.a,d))
u=C.we(B.X.bz(0,u==null?"[]":u,null))
v=u
x=1
break}catch(r){v=G.bx
x=1
break}case 1:return A.j(v,w)}})
return A.k($async$a1a,w)},
yj(d,e){return this.bGY(d,e)},
bGY(d,e){var x=0,w=A.l(y.H)
var $async$yj=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:x=3
return A.b(A.bk(),$async$yj)
case 3:x=2
return A.b(g.aQ("String",d,B.X.bp(e,null)),$async$yj)
case 2:return A.j(null,w)}})
return A.k($async$yj,w)},
o0(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8
var $async$o0=A.h(function(e0,e1){if(e0===1){t.push(e1)
x=u}for(;;)switch(x){case 0:d5=++s.x
if(s.c!=null&&!s.e)s.l(new C.cfP(s))
u=4
b1={}
x=7
return A.b(A.bk(),$async$o0)
case 7:r=e1
b2=y.X
q=A.a([],b2)
b3=A.et(J.x(r.a,"questoes_banco_total_cache_v1"))
if(b3==null)b3=18757
b1.a=b3
if(b3<=0)b1.a=18757
try{b4=A.bm(J.x(r.a,"questoes_areas_cache_v1"))
b4=C.we(B.X.bz(0,b4==null?"[]":b4,null))
b5=A.a0(b4).i("Y<1>")
b6=A.G(new A.Y(b4,new C.cfQ(),b5),b5.i("M.E"))
p=b6
if(J.at(p)!==0&&s.c!=null&&J.z(d5,s.x)&&B.X.bp(p,null)!==B.X.bp(s.z,null))s.l(new C.cfR(b1,s,p))}catch(d9){}try{b4=A.bm(J.x(r.a,"questoes_filtro_contagens_cache_v1"))
o=B.X.bz(0,b4==null?"{}":b4,null)
b4=y.f
if(b4.b(o))for(b5=J.dj(o),b5=b5.gR(b5),b8=y.N,b9=y.z,c0=s.dx;b5.q();){n=b5.gC(b5)
if(b4.b(n.b)&&J.ct(b4.a(n.b))){c1=n.a
c1=c1==null?null:B.b.u(J.a7(c1))
if(c1==null)c1=""
c0.m(0,c1,A.c5(b4.a(n.b),b8,b9))}}}catch(d9){}b4=y.N
b5=y.z
b1.b=A.I(b4,b5)
b1.c=!1
b1.d=A.a([],b2)
b1.e=A.a([],b2)
b1.f=A.a([],b2)
b1.r=null
b1.w=A.a([],b2)
m=s.grZ()
b8=m
if(b8==null)c2=null
else{b8=b8.gaL().e.a
b8=b8==null?null:b8.r
c2=b8==null?null:b8.a}l=c2
k=new C.cgg()
j=k.$1$2(new C.cfS(r),A.ay(b4),y.C)
x=m!=null?8:9
break
case 8:b8=y.D
b9=k.$1$2(new C.cfU(m),G.bx,b8)
c0=y.T
c1=l==null?A.dG(new A.V(A.I(b4,b5),!1),c0):k.$1$2(new C.cfV(m),D.drt,c0)
c3=l==null?A.dG(G.bx,b8):k.$1$2(new C.cfW(m,l),G.bx,b8)
c4=l==null?A.dG(G.bx,b8):k.$1$2(new C.cfX(m,l),G.bx,b8)
c5=l==null?A.dG(G.bx,b8):k.$1$2(new C.cfY(s,m),G.bx,b8)
c6=y.h
c7=l==null?A.dG(null,c6):k.$1$2(new C.cfZ(m,l),null,c6)
x=10
return A.b(A.ez(A.a([b9,c1,c3,c4,c5,c7,l==null?A.dG(G.bx,b8):k.$1$2(new C.cg_(m,l),G.bx,b8)],y.G),!1,y.Q),$async$o0)
case 10:i=e1
q=b8.a(J.x(i,0))
h=c0.a(J.x(i,1))
b1.b=h.a
b1.c=h.b
b1.d=b8.a(J.x(i,2))
b1.e=b8.a(J.x(i,3))
b1.f=b8.a(J.x(i,4))
b1.r=c6.a(J.x(i,5))
b1.w=b8.a(J.x(i,6))
case 9:x=J.bD(q)?11:12
break
case 11:u=14
d8=J
x=17
return A.b(s.gagF().IO(),$async$o0)
case 17:b8=d8.bC(e1,new C.cg0(),y.d)
c8=A.G(b8,b8.$ti.i("as.E"))
q=c8
u=4
x=16
break
case 14:u=13
d6=t.pop()
g=A.a1(d6)
f=A.an(d6)
x=16
break
case 13:x=4
break
case 16:case 12:if(J.bD(q)){e=A.a([],b2)
for(c9=0;c9<18;++c9){d=D.a6D[c9]
b2=A.xa(null,null,b4,b5)
b2.v(0,d)
J.bc(e,b2)}q=e}a0=J.nN(q,0,new C.cg1())
x=a0>0?18:19
break
case 18:b3=a0
b1.a=b3
x=20
return A.b(r.aQ("Int","questoes_banco_total_cache_v1",b3),$async$o0)
case 20:r.aQ("String","questoes_areas_cache_v1",B.X.bp(q,null))
case 19:if(b1.a<=0)b1.a=18757
a1=A.I(b4,y.P)
for(e=C.we(J.x(b1.b,"por_area")),b2=e.length,c9=0;c9<e.length;e.length===b2||(0,A.J)(e),++c9){a2=e[c9]
b4=J.x(a2,"area")
if(b4==null)b4=J.x(a2,"disciplina")
b4=b4==null?null:B.b.u(J.a7(b4))
if(C.S9(b4==null?"":b4).length!==0){b4=J.x(a2,"area")
if(b4==null)b4=J.x(a2,"disciplina")
b4=b4==null?null:B.b.u(J.a7(b4))
J.bq(a1,C.S9(b4==null?"":b4),a2)}}a3=a1
for(e=J.aj(q);e.q();){a4=e.gC(e)
a1=J.x(a4,"area")
if(a1==null)a1=J.x(a4,"disciplina")
d0=a1==null?null:B.b.u(J.a7(a1))
a5=d0==null?"":d0
a6=J.x(a3,C.S9(a5))
a1=J.x(a4,"respondidas")
if(a1==null)a1=J.x(a4,"total_respondidas")
if(a1==null)a1=J.x(a4,"respondidas_area")
if(typeof a1=="number")d1=B.l.a9(a1)
else{a1=a1==null?null:B.b.u(J.a7(a1))
a1=A.bg(a1==null?"":a1,null)
d1=a1==null?0:a1}a7=d1
if(a6==null)a1=a7
else{a1=J.x(a6,"respondidas")
if(a1==null)a1=J.x(a6,"total")
if(typeof a1=="number")a1=B.l.a9(a1)
else{a1=a1==null?null:B.b.u(J.a7(a1))
a1=A.bg(a1==null?"":a1,null)
if(a1==null)a1=0}}J.bq(a4,"respondidas",a1)
if(a6==null){a1=J.x(a4,"acertos")
if(typeof a1=="number")a1=B.l.a9(a1)
else{a1=a1==null?null:B.b.u(J.a7(a1))
a1=A.bg(a1==null?"":a1,null)
if(a1==null)a1=0}}else{a1=J.x(a6,"acertos")
if(typeof a1=="number")a1=B.l.a9(a1)
else{a1=a1==null?null:B.b.u(J.a7(a1))
a1=A.bg(a1==null?"":a1,null)
if(a1==null)a1=0}}J.bq(a4,"acertos_area",a1)}if(J.bD(b1.d)){d2=r.fu("questoes_cadernos_locais_v1")
a8=d2==null?B.u:d2
e=a8
e=new A.a8(e,new C.cg2(),A.a0(e).i("a8<1,U<c,@>>")).bC(0,new C.cg4())
d3=A.G(e,e.$ti.i("M.E"))
b1.d=d3}x=21
return A.b(j,$async$o0)
case 21:a9=e1
if(s.c==null||!J.z(d5,s.x)){x=1
break}e=J.cm(q,new C.cg5())
d4=A.G(e,e.$ti.i("M.E"))
B.c.by(d4,new C.cg6())
b0=d4
s.l(new C.cg7(b1,s,b0,a9))
s.HD()
if(J.bD(b1.e))new C.cg8(s,d5).$0()
u=2
x=6
break
case 4:u=3
d7=t.pop()
if(s.c!=null&&J.z(d5,s.x))s.l(new C.cg9(s))
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$o0,w)},
OF(d){return this.bls(d)},
bls(a7){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6
var $async$OF=A.h(function(a8,a9){if(a8===1){t.push(a9)
x=u}for(;;)switch(x){case 0:a4=s.grZ()
a5=a4
if(a5==null)j=null
else{a5=a5.gaL().e.a
a5=a5==null?null:a5.r
j=a5==null?null:a5.a}r=j
if(a4==null||r==null){x=1
break}q=B.b.Y(new A.aQ(Date.now(),0,!1).dA().cc(),0,10)
a5=A.a0(a7)
i=new A.a8(a7,new C.ch2(),a5.i("a8<1,c>")).dc(0)
h=A.dc(i,i.r,A.N(i).c),g=y.N,f=y.z,a5=a5.i("Y<1>"),e=h.$ti.c
case 3:if(!h.q()){x=4
break}d=h.d
a0=new A.Y(a7,new C.ch3(d==null?e.a(d):d),a5)
if(!a0.gR(0).q()){x=3
break}a1=a0.gR(0)
if(!a1.q())A.aE(A.eo())
p=a1.gC(0)
d=J.x(p,"respondidas_hoje")
if(typeof d=="number")d=B.l.a9(d)
else{d=d==null?null:B.b.u(J.a7(d))
d=A.bg(d==null?"":d,null)
if(d==null)d=0}a2=J.x(p,"meta_diaria")
if(typeof a2=="number")a2=B.l.a9(a2)
else{a2=a2==null?null:B.b.u(J.a7(a2))
a2=A.bg(a2==null?"":a2,null)
if(a2==null)a2=0}if(d<a2){x=3
break}u=6
x=9
return A.b(a4.a1("questoes_desafios_progresso").ig(0).ac("user_id",r).ac("desafio_id",J.x(p,"desafio_id")).f9(),$async$OF)
case 9:o=a9
d=o
d=d==null?null:J.x(d,"ultimo_dia_contado")
d=d==null?null:B.b.u(J.a7(d))
if(d==null)d=""
if(d===q){x=3
break}d=o
d=d==null?null:J.x(d,"dias_concluidos")
if(typeof d=="number")d=B.l.a9(d)
else{d=d==null?null:B.b.u(J.a7(d))
d=A.bg(d==null?"":d,null)
if(d==null)d=0}a2=J.x(p,"dias")
if(typeof a2=="number")a2=B.l.a9(a2)
else{a2=a2==null?null:B.b.u(J.a7(a2))
a2=A.bg(a2==null?"":a2,null)
if(a2==null)a2=0}if(a2===0)a2=999
else{a2=J.x(p,"dias")
if(typeof a2=="number")a2=B.l.a9(a2)
else{a2=a2==null?null:B.b.u(J.a7(a2))
a2=A.bg(a2==null?"":a2,null)
if(a2==null)a2=0}}n=B.m.Z(d+1,0,a2)
a2=a4.a1("questoes_desafios_progresso")
m=A.I(g,f)
d=o
if((d==null?null:J.x(d,"id"))!=null){d=o
d.toString
J.bq(m,"id",J.x(d,"id"))}J.bq(m,"user_id",r)
J.bq(m,"desafio_id",J.x(p,"desafio_id"))
J.bq(m,"dias_concluidos",n)
J.bq(m,"ultimo_dia_contado",q)
d=J.x(p,"dias")
if(typeof d=="number")d=B.l.a9(d)
else{d=d==null?null:B.b.u(J.a7(d))
d=A.bg(d==null?"":d,null)
if(d==null)d=0}d=n>=d?"concluido":"ativo"
J.bq(m,"status",d)
d=J.x(p,"dias")
if(typeof d=="number")d=B.l.a9(d)
else{d=d==null?null:B.b.u(J.a7(d))
d=A.bg(d==null?"":d,null)
if(d==null)d=0}d=n>=d?new A.aQ(Date.now(),0,!1).dA().cc():null
J.bq(m,"concluido_em",d)
x=10
return A.b(a2.hw(m,"user_id,desafio_id"),$async$OF)
case 10:u=2
x=8
break
case 6:u=5
a6=t.pop()
l=A.a1(a6)
k=A.an(a6)
x=8
break
case 5:x=2
break
case 8:x=3
break
case 4:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$OF,w)},
ZF(){var x=0,w=A.l(y.r),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$ZF=A.h(function(a4,a5){if(a4===1){t.push(a5)
x=u}for(;;)switch(x){case 0:a1=s.cy.bu(0)
if(a1.length===0){v=V.r2
x=1
break}r=s.grZ()
if(r==null){v=V.r2
x=1
break}q=A.I(y.N,y.e)
j=A.a0(a1),i=j.c,j=j.i("kY<1>"),h=0
case 3:if(!(h<a1.length)){x=5
break}g=new A.kY(a1,h,null,j)
g.uw(a1,h,null,i)
p=g.j4(0,100).bu(0)
f=0
case 6:if(!(f<2)){x=8
break}o=V.acG[f]
u=10
g=r.a1(o).ig(0)
e=g.hL(g.hQ("id","in.("+g.B1(p)+")"))
a3=C
x=13
return A.b(new A.p7(e.a,e.b,A.it("supabase.postgrest"),g.$ti),$async$ZF)
case 13:n=a3.we(a5)
for(g=n,g=new A.a8(g,L.aoM(),A.a0(g).i("a8<1,fX>")).bC(0,new C.ch0()),e=J.aj(g.a),g=new A.jn(e,g.b);g.q();){m=e.gC(e)
J.tg(q,m.a,new C.ch1(m))}u=2
x=12
break
case 10:u=9
a2=t.pop()
l=A.a1(a2)
k=A.an(a2)
x=12
break
case 9:x=2
break
case 12:case 7:++f
x=6
break
case 8:case 4:h+=100
x=3
break
case 5:j=A.a([],y.c)
for(i=a1.length,f=0;f<a1.length;a1.length===i||(0,A.J)(a1),++f){a0=a1[f]
if(J.x(q,a0)!=null){g=J.x(q,a0)
g.toString
j.push(g)}}v=j
x=1
break
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$ZF,w)},
MO(d,e,f,g){return this.ban(d,e,f,g)},
ban(a0,a1,a2,a3){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$MO=A.h(function(a4,a5){if(a4===1){t.push(a5)
x=u}for(;;)switch(x){case 0:h={}
g=new A.aQ(Date.now(),0,!1).cc()
f=y.N
e=y.z
h.a=A.I(f,e)
p=J.bC(s.ax,new C.cfx(h,a0,a1,a2,g,a3),y.P)
o=A.G(p,p.$ti.i("as.E"))
if(h.a.a===0){x=1
break}if(s.c!=null)s.l(new C.cfy(s,o))
x=3
return A.b(s.yj("APP_PRIME_SESSOES_HISTORICO",o),$async$MO)
case 3:r=s.grZ()
p=r
if(p==null)n=null
else{p=p.gaL().e.a
p=p==null?null:p.r
n=p==null?null:p.a}q=n
x=r!=null&&q!=null?4:5
break
case 4:u=7
p=r.a1("questoes_sessoes_historico")
m=h.a.h(0,"data_inicio")
if(m==null)m=h.a.h(0,"dataInicio")
l=h.a.h(0,"filtroAplicado")
if(l==null)l=h.a.h(0,"filtro_aplicado")
k=h.a.h(0,"questoes")
j=h.a.h(0,"streak")
if(j==null)j=0
h=h.a.h(0,"contexto")
if(h==null)h="pratica"
x=10
return A.b(p.hw(A.a4(["sessao_id",a0,"user_id",q,"data_inicio",m,"data_ultimo_acesso",g,"filtro_aplicado",l,"questoes",k,"respostas",a1,"idx",a2,"streak",j,"contexto",h],f,e),"sessao_id,user_id"),$async$MO)
case 10:u=2
x=9
break
case 7:u=6
d=t.pop()
x=9
break
case 6:x=2
break
case 9:case 5:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$MO,w)},
ye(d,e,f,g,h,i){return this.bDc(d,e,f,g,h,i)},
a0Z(d,e){return this.ye(d,0,null,B.cO,e,null)},
bD3(d){return this.ye(d,0,null,B.cO,null,null)},
bDc(a4,a5,a6,a7,a8,a9){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$ye=A.h(function(b0,b1){if(b0===1){t.push(b1)
x=u}for(;;)switch(x){case 0:if(r.f){x=1
break}r.l(new C.chY(r))
u=4
x=a6==null?7:9
break
case 7:x=a4.a==="favoritas"?10:12
break
case 10:x=13
return A.b(r.ZF(),$async$ye)
case 13:x=11
break
case 12:x=14
return A.b(r.gagF().mB(a4),$async$ye)
case 14:case 11:f=b1
x=8
break
case 9:f=a6
case 8:q=f
e=y.N
p=A.ay(e)
d=J.cm(q,new C.chZ(p))
a0=A.G(d,d.$ti.i("M.E"))
o=a0
d=r.c
if(d==null){s=[1]
x=5
break}if(J.at(o)===0){d.X(y.q).f.ap(D.dKM)
s=[1]
x=5
break}n=a9==null?B.m.n(Date.now()):a9
m=J.cm(r.ax,new C.ci_(n))
d=y.z
l=A.I(e,d)
if(!J.bD(m))J.ev(l,J.f6(m))
J.bq(l,"id",n)
J.bq(l,"sessao_id",n)
if(!J.bD(m)){e=J.x(J.f6(m),"dataInicio")
if(e==null)e=J.x(J.f6(m),"data_inicio")}else e=new A.aQ(Date.now(),0,!1).cc()
J.bq(l,"dataInicio",e)
if(!J.bD(m)){e=J.x(J.f6(m),"data_inicio")
if(e==null)e=J.x(J.f6(m),"dataInicio")}else e=new A.aQ(Date.now(),0,!1).cc()
J.bq(l,"data_inicio",e)
J.bq(l,"dataUltimoAcesso",new A.aQ(Date.now(),0,!1).cc())
J.bq(l,"data_ultimo_acesso",new A.aQ(Date.now(),0,!1).cc())
e=a8==null
if(e){k=A.a([a4.b],y.m)
a1=a4.r
if(a1.length!==0)J.bc(k,B.c.a3(a1,", "))
a1=a4.c
if(a1.length!==0)J.bc(k,B.c.a3(a1,", "))
a1=a4.a
if(a1==="revisar")J.bc(k,"Revis\xe3o de erros")
if(a1==="novas")J.bc(k,"Quest\xf5es novas")
if(a1==="favoritas"||B.c.k(a4.w,"favoritas"))J.bc(k,"Favoritas")
J.bc(k,""+J.at(o)+" quest\xf5es")
k=k
k=new A.Y(k,new C.ci0(),A.a0(k).i("Y<1>")).a3(0," \xb7 ")}else k=a8
J.bq(l,"filtroAplicado",k)
k=e?"Quest\xf5es":a8
J.bq(l,"filtro_aplicado",k)
k=o
e=A.a0(k).i("a8<1,U<c,@>>")
k=A.G(new A.a8(k,C.ez5(),e),e.i("as.E"))
J.bq(l,"questoes",k)
J.bq(l,"respostas",a7)
J.bq(l,"idx",a5)
if(!J.bD(m)){k=J.x(J.f6(m),"streak")
if(k==null)k=0}else k=0
J.bq(l,"streak",k)
J.bq(l,"contexto","pratica")
J.bq(l,"filtro",a4.aC())
J.bq(l,"concluida",!1)
J.bq(l,"respondidas",a7.gD(a7))
j=l
i=A.a([j],y.X)
J.ev(i,J.cm(r.ax,new C.ci1(n)))
i=i
h=A.ce(i,0,A.cS(30,"count",y.S),A.a0(i).c).bu(0)
if(r.c==null){s=[1]
x=5
break}r.l(new C.ci2(r,h))
new C.ci3(r,h,n,j,a7,a5).$0()
l=r.c
l.toString
x=15
return A.b(A.ai(l,!1).aq(A.bs(new C.ci4(r,o,a4,a7,a5,n),null,d)),$async$ye)
case 15:r.o0()
s.push(6)
x=5
break
case 4:u=3
a3=t.pop()
g=A.a1(a3)
l=r.c
if(l!=null)l.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("N\xe3o carregou as quest\xf5es agora. "+A.n(g),null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new C.ci5(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$ye,w)},
bwl(d){var x=this.db
return x==null?this.db=new C.chN(this,d).$0():x},
b89(){var x=this.fx
if(x!=null)x.T(0)
this.fx=A.cw(AY.iJ,new C.cfs(this))},
QR(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l
var $async$QR=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(A.bk(),$async$QR)
case 6:s=e
r=A.I(y.N,y.P)
for(o=t.dx,o=new A.bz(o,A.N(o).i("bz<1,2>")).gR(0);o.q();){n=o.d
n.toString
q=n
if(B.b.S(q.a,"[[],"))J.bq(r,q.a,q.b)}p=r
x=7
return A.b(s.aQ("String","questoes_filtro_contagens_cache_v1",B.X.bp(p,null)),$async$QR)
case 7:v=1
x=5
break
case 3:v=2
l=u.pop()
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$QR,w)},
HD(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$HD=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.fr){x=1
break}r.fr=!0
u=3
l=y.H
x=6
return A.b(A.fS(B.m_,null,l),$async$HD)
case 6:q=A.a([null],y.m)
for(k=r.z,j=k.length,i=0;i<k.length;k.length===j||(0,A.J)(k),++i){p=k[i]
h=J.x(p,"area")
if(h==null)h=J.x(p,"disciplina")
h=h==null?null:B.b.u(J.a7(h))
if((h==null?"":h).length!==0){h=J.x(p,"area")
if(h==null)h=J.x(p,"disciplina")
h=h==null?null:B.b.u(J.a7(h))
if(h==null)h=""
J.bc(q,h)}}o=q
q=o,k=q.length,j=y.s,i=0
case 7:if(!(i<q.length)){x=9
break}n=q[i]
if(r.c==null){s=[1]
x=4
break}m=n==null?A.a([],j):A.a([n],j)
x=10
return A.b(r.acG(B.u,m,B.u,B.dH,B.u,!0),$async$HD)
case 10:x=11
return A.b(A.fS(B.xI,null,l),$async$HD)
case 11:case 8:q.length===k||(0,A.J)(q),++i
x=7
break
case 9:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
r.fr=!1
x=s.pop()
break
case 5:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$HD,w)},
acG(d,e,f,g,h,i){var x,w,v,u=this,t=B.X.bp(A.a([d,e,f,g,h],y.g),null),s=u.dx.h(0,t)
if(!i&&s!=null&&J.ct(s))return A.dG(s,y.P)
x=u.dy
w=x.h(0,t)
if(w!=null)return w
v=u.Nc(d,e,f,g,h).b5(new C.cgs(u,t,d,f,h),y.P)
x.m(0,t,v)
return v},
bgT(d,e,f,g,h){return this.acG(d,e,f,g,h,!1)},
Nc(d,e,f,g,h){return this.bcJ(d,e,f,g,h)},
bcJ(a4,a5,a6,a7,a8){var x=0,w=A.l(y.P),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$Nc=A.h(function(a9,b0){if(a9===1){t.push(b0)
x=u}for(;;)switch(x){case 0:s.a.toString
r=s.grZ()
if(r==null){v=B.c_
x=1
break}u=4
j=J.bD(a4)?null:a4
i=J.bD(a5)?null:a5
h=J.bD(a6)?null:a6
g=J.bD(a7)?null:a7
f=J.bD(a8)?null:a8
e=y.N
d=y.z
x=7
return A.b(r.it("questoes_filtro_counts",A.a4(["_segmentos",j,"_disciplinas",i,"_assuntos",h,"_anos",g,"_bancas",f],e,d),d).aJ(0,B.bk),$async$Nc)
case 7:q=b0
j=y.f
if(j.b(q))a0=A.c5(q,e,d)
else a0=y.j.b(q)&&J.ct(q)&&j.b(J.f6(q))?A.c5(j.a(J.f6(q)),e,d):B.c_
p=a0
if(J.ct(p)){v=p
x=1
break}u=2
x=6
break
case 4:u=3
a2=t.pop()
o=A.a1(a2)
n=A.an(a2)
x=6
break
case 3:x=2
break
case 6:u=9
x=12
return A.b(s.bwl(r),$async$Nc)
case 12:m=b0
if(J.bD(m)){v=B.c_
x=1
break}j=C.euc(m,a7,a6,a8,a5,a4)
v=j
x=1
break
u=2
x=11
break
case 9:u=8
a3=t.pop()
l=A.a1(a3)
k=A.an(a3)
v=B.c_
x=1
break
x=11
break
case 8:x=2
break
case 11:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Nc,w)},
az4(d){var x=this.c
x.toString
return AT.Fx(B.cF,!0,"Fechar filtros",x,new C.ch6(this,d,null),new C.ch7(),B.hE,y.i)},
blT(){return this.az4(null)},
HP(d){return this.blS(d)},
bDU(){return this.HP(null)},
blS(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q
var $async$HP=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:if(r.r||r.f){x=1
break}r.r=!0
u=3
x=6
return A.b(r.az4(d),$async$HP)
case 6:q=f
x=q!=null?7:8
break
case 7:x=9
return A.b(r.bD3(q),$async$HP)
case 9:case 8:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
r.r=!1
x=s.pop()
break
case 5:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$HP,w)},
aDd(d){var x,w,v=J.R(d),u=v.h(d,"area"),t=C.f2(u==null?v.h(d,"disciplina"):u)
u=v.h(d,"total")
x=C.jH(u==null?v.h(d,"total_questoes"):u)
w=C.jH(v.h(d,"respondidas"))
v=this.c
v.toString
A.d6(B.R,null,new C.chQ(this,t,x,w,d),null,v,!0,!0,!0,AD.dp,null,!1,!1,y.H)},
aCu(d,e,f,g,h,i){var x=null,w=A.p(16),v=A.p(16),u=A.ab(B.a2,1),t=y.p
return A.au(!1,w,!0,A.q(x,A.K(A.a([A.al(d,e,x,x,x,28),B.ck,A.Z(A.w(A.a([A.d(f,x,x,x,x,x,Z.dL,x,x,x),A.d(g,x,x,x,x,x,A0.bu,x,x,x)],t),B.n,x,B.d,B.e,0,B.i),1),B.m9],t),B.j,x,B.d,B.e,0,x,x),B.h,x,x,new A.u(B.w,x,u,v,x,x,B.k),x,x,x,x,B.ae,x,x,x),x,!0,x,x,x,x,new A.F(i,y.O),x,x,x,x,x,x,h,x,x,x,x,x,x,x)},
Mp(d){return this.b7b(d)},
b7b(b2){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1
var $async$Mp=A.h(function(b3,b4){if(b3===1){t.push(b4)
x=u}for(;;)switch(x){case 0:a7={}
a8=J.R(b2)
a9=a8.h(b2,"area")
b0=C.f2(a9==null?a8.h(b2,"disciplina"):a9)
a9=a8.h(b2,"total")
f=C.jH(a9==null?a8.h(b2,"total_questoes"):a9)
a8=y.n
a7.a=A.a([],a8)
a9=y.N
r=A.I(a9,y.a)
u=4
x=7
return A.b(s.bgT(B.u,A.a([b0],y.s),B.u,B.dH,B.u),$async$Mp)
case 7:q=b4
p=J.x(q,"assuntos")
if(y.f.b(p)){o=A.I(a9,y.S)
for(a9=J.dj(p),a9=a9.gR(a9);a9.q();){n=a9.gC(a9)
e=n.a
d=e==null?null:B.b.u(J.a7(e))
m=d==null?"":d
l=B.b.u(B.c.gP(J.Lh(m," > ")))
if(J.at(l)===0)continue
e=J.x(o,l)
if(e==null)e=0
a0=n.b
if(typeof a0=="number")a0=B.l.a9(a0)
else{a0=a0==null?null:B.b.u(J.a7(a0))
a0=A.bg(a0==null?"":a0,null)
if(a0==null)a0=0}J.bq(o,l,e+a0)
J.bc(J.tg(r,l,new C.cfp()),m)}a9=o
e=A.N(a9).i("bz<1,2>")
a1=A.G(new A.bz(a9,e),e.i("M.E"))
B.c.by(a1,new C.cfq())
k=a1
j=A.a([],a8)
for(a9=k,e=a9.length,a2=0;a2<a9.length;a9.length===e||(0,A.J)(a9),++a2){i=a9[a2]
if(i.b>0)J.bc(j,new Q.tx(i.a,i.a,"Etapa de quest\xf5es deste assunto",i.b))}a7.a=j}u=2
x=6
break
case 4:u=3
b1=t.pop()
h=A.a1(b1)
g=A.an(b1)
x=6
break
case 3:x=2
break
case 6:if(a7.a.length===0&&f>0){a4=B.l.fP(f/20)
j=A.a([],a8)
for(a8=a4-1,a5=0;a5<a4;a5=a6){a6=a5+1
a9=""+a6
e=a5===a8?f-a5*20:20
j.push(new Q.tx("etapa-"+a9,"Etapa "+a9,"Quest\xf5es da \xe1rea em ordem",e))}a7.a=j}j=s.c
if(j==null){x=1
break}x=8
return A.b(A.ai(j,!1).aq(A.bs(new C.cfr(a7,s,b0,r),null,y.z)),$async$Mp)
case 8:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$Mp,w)},
bDV(){var x=this,w=null,v=C.jH(J.x(x.as,"total")),u=C.jH(J.x(x.as,"acertos")),t=v===0?0:B.l.ab(B.m.Z(u,0,v)*100/v),s=new C.chk(),r=A.cW(0,new A.c_(B.aP,w,w,A.tD(B.x,A.dS("assets/images/praticar/praticar-questoes.webp",B.ba,w,w,w,w,new C.chg(),!1,B.b_,B.cE,!0,w,w,w,w,w),w,0.44),w),w),q=B.f.j(0.12),p=A.p(16),o=A.ab(O.dP,2),n=""+t+"%",m=y.p
p=A.q(w,new A.aO(B.x,w,B.a1,B.r,A.a([new A.ac(56,56,A.M4(O.dP,B.f,w,w,w,w,w,4.5,t/100,w),w),A.w(A.a([A.d(n,w,w,w,w,w,D.dSB,w,w,w),D.ehH],m),B.j,w,B.ak,B.e,0,B.i)],m),w),B.h,w,w,new A.u(q,w,o,p,w,w,B.k),w,72,w,w,w,w,w,72)
o=A.p(99)
o=A.a([r,new A.B(S.Lw,A.K(A.a([p,B.ck,A.Z(new A.B(AW.Cm,A.w(A.a([A.q(w,D.dD_,B.h,w,w,new A.u(B.Bv,w,A.ab(O.dP,1),o,w,w,B.k),w,w,w,w,B.eV,w,w,w),B.N,D.b78,D.b7c,B.af,D.eiH],m),B.n,w,B.d,B.e,0,B.i),w),1)],m),B.j,w,B.d,B.e,0,w,w),w)],m)
r=x.w?C.yv(v):"\u2014"
r=s.$3("RESPONDIDAS",r,new C.chh(x))
q=x.w?n:"\u2014"
q=s.$4$cor("TAXA DE ACERTO",q,new C.chi(x),B.cR)
p=x.Q
return A.q(w,A.w(A.a([new A.aO(B.U,w,B.a1,B.r,o,w),A.q(w,A.K(A.a([r,q,s.$3("BANCO TOTAL",C.yv(p<=0?18757:p),new C.chj(x))],m),B.j,w,B.d,B.e,0,w,w),B.h,w,w,S.J0,w,w,w,w,w,w,w,w)],m),B.j,w,B.d,B.e,0,B.i),B.h,w,w,D.aHS,w,w,w,w,w,w,w,w)},
a19(d,e,f){var x=null,w=A.p(20),v=A.p(20)
return A.au(!1,w,!0,A.q(x,A.w(A.a([A.al(e,B.a8,x,x,x,24),AL.eO,A.dF(B.x,A.d(d,x,1,x,x,x,AN.aua,x,x,x),B.h,B.b4)],y.p),B.j,x,B.ak,B.e,0,B.i),B.h,x,x,new A.u(B.w,x,x,v,x,x,B.k),x,x,x,x,B.a_o,x,x,x),x,!0,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x)},
bbs(d){var x,w,v,u=null,t=J.R(d),s=t.h(d,"area"),r=C.f2(s==null?t.h(d,"disciplina"):s)
s=t.h(d,"total")
x=C.jH(s==null?t.h(d,"total_questoes"):s)
w=C.jH(t.h(d,"respondidas"))
if(x>0&&w>=x)v="Revisar"
else v=w>0?"Continuar":"Iniciar"
t=C.S9(r)
s=A.bW(B.cq,u,u,u,u,B.f,u,Am.Gp,An.L9,u,B.bb,u,B.j_,D.dQR)
return A.cr(A.d(v,u,1,u,u,u,u,u,u,u),new A.F("questoes-area-iniciar-"+t,y.O),new C.cfz(this,d),s)},
bDW(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="area",f="disciplina",e=i.bDV(),d=A.p(24),a0=A.ab(B.a2,1),a1=y.p,a2=A.K(A.a([A.q(h,h,B.h,h,h,new A.u(B.cq,h,h,A.p(99),h,h,B.k),h,20,h,h,h,h,h,4),B.ai,D.b6_],a1),B.j,h,B.d,B.e,0,h,h),a3=i.f?h:new C.chu(i),a4=A.bW(B.cq,h,h,h,h,h,h,h,h,h,new A.bh(A.p(16),B.z),h,h,h)
d=A.a([A.q(h,A.w(A.a([a2,B.al,M.akM,B.ag,new A.ac(1/0,60,Y.d3(D.bpn,D.f58,A.K(A.a([new A.bQ(1,B.am,A.dF(B.x,A.d(i.f?"Carregando":"Filtro R\xe1pido",h,1,h,h,h,E.SV,h,h,h),B.h,B.b4),h),B.ai,D.btZ],a1),B.j,h,B.d,B.J,0,h,h),a3,a4),h)],a1),B.n,h,B.d,B.e,0,B.i),B.h,h,h,new A.u(B.w,h,a0,d,h,h,B.k),h,h,h,h,B.ea,h,h,h),B.ag,A_.pT(1.02,A.a([i.a19("Hist\xf3rico",B.d0,new C.chv(i)),i.a19("Cadernos",B.De,new C.chw(i)),i.a19("Revis\xe3o",AB.hk,new C.chx(i)),i.a19("Desempenho",Ag.Mv,new C.chy(i))],a1),4,8,h,h,8,B.cX,!0),T.cT,A.K(A.a([A.Z(A.d("\xc1REAS DO DIREITO ("+i.z.length+")",h,1,B.v,h,h,D.dQt,h,h,h),1),B.Q,D.b7n],a1),B.j,h,B.d,B.e,0,h,h),B.Y],a1)
if(i.z.length===0)d.push(D.daJ)
for(a0=i.z,a2=a0.length,a3=y.O,x=0;x<a0.length;a0.length===a2||(0,A.J)(a0),++x){w=a0[x]
a4=J.R(w)
v=a4.h(w,g)
if(v==null)v=a4.h(w,f)
v=v==null?h:B.b.u(J.a7(v))
v=C.S9(v==null?"":v)
u=new A.ao(20,20)
t=B.cq.j(0.14)
s=new A.ao(14,14)
r=new A.ar(B.cq.j(0.25),1,B.A,-1)
q=a4.h(w,g)
if(q==null)q=a4.h(w,f)
q=q==null?h:B.b.u(J.a7(q))
t=A.q(h,A.al(C.dEV(q==null?"":q),B.cR,h,h,h,26),B.h,h,h,new A.u(t,h,new A.bi(r,r,r,r),new A.az(s,s,s,s),h,h,B.k),h,48,h,h,h,h,h,48)
s=a4.h(w,g)
if(s==null)s=a4.h(w,f)
s=s==null?h:B.b.u(J.a7(s))
s=A.d(s==null?"":s,h,h,h,h,h,Z.dL,h,h,h)
q=a4.h(w,"total")
if(q==null)q=a4.h(w,"total_questoes")
if(typeof q=="number")p=B.l.a9(q)
else{q=q==null?h:B.b.u(J.a7(q))
q=A.bg(q==null?"":q,h)
p=q==null?0:q}q=a4.h(w,"respondidas")
if(typeof q=="number")o=B.l.a9(q)
else{q=q==null?h:B.b.u(J.a7(q))
q=A.bg(q==null?"":q,h)
o=q==null?0:q}n=p===0?0:B.l.Z(o/p,0,1)
m=B.l.ab(n*100)
q=a4.h(w,g)
a4=q==null?a4.h(w,f):q
l=a4==null?h:B.b.u(J.a7(a4))
if(l==null)l=""
a4=p>0
if(a4)q=C.yv(o)+" de "+C.yv(p)+" respondidas \xb7 Ver temas e filtros"
else q=o>0?C.yv(o)+" respondidas \xb7 total aguardando banco":"Progresso aguardando banco"
q=A.d(q,h,1,B.v,h,h,A1.fm,h,h,h)
k=a4||o===0?""+m+"%":"-%"
k=A.a([new A.aN(1,B.P,q,h),B.Q,A.d(k,new A.F("questoes-progresso-percentual-"+C.S9(l),a3),1,h,h,h,D.dXX,h,h,h)],a1)
if(a4)a4="Progresso em "+l+": "+o+" de "+p+" quest\xf5es respondidas, "+m+" por cento"
else{a4="Progresso em "+l
a4=o>0?a4+": "+o+" quest\xf5es respondidas, total aguardando dados do banco":a4+": 0 por cento, aguardando dados do banco"}q=C.S9(l)
j=new A.ao(999,999)
d.push(new A.B(K.bp,new A.dV(A.hw(!1,h,h,h,!0,h,h,h,!0,h,h,t,h,h,h,h,h,new C.chz(i,w),!1,h,h,new A.bh(new A.az(u,u,u,u),B.bh),h,h,new A.B(AR.kN,A.w(A.a([new A.aV(B.G,B.d,B.e,B.j,h,B.i,h,0,k,h),B.N,new A.kx(new A.qm(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,a4,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.aa,h,h,h,h),!1,!1,h,!1,!1,new A.mR(8,new A.az(j,j,j,j),n,B6.i9,B.cq,h,h,h,new A.F("questoes-progresso-"+q,a3)),h)],a1),B.n,h,B.d,B.e,0,B.i),h),B.w,s,i.bbs(w),h),h),new A.F("questoes-area-"+v,a3)))}return A.bv(!0,180,A.a([e,new A.B(M.Zw,A.w(d,B.aC,h,B.d,B.e,0,B.i),h)],a1),h,h,B.W,h,h,B.C,!1)},
Gk(d,e,f,g){return this.bhP(d,e,f,g)},
bhP(d,e,f,g){var x=0,w=A.l(y.H),v,u=this,t,s
var $async$Gk=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:s=B.b.u(d)
if(s.length===0){x=1
break}x=3
return A.b(u.gagF().Ah(s,g,f,e),$async$Gk)
case 3:t=u.c
if(t!=null)t.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Caderno \u201c"+s+"\u201d salvo",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=4
return A.b(u.o0(),$async$Gk)
case 4:case 1:return A.j(v,w)}})
return A.k($async$Gk,w)},
Qs(d,e,f){return this.bgE(d,e,f)},
bgE(d,e,f){var x=0,w=A.l(y.y),v,u=this,t
var $async$Qs=A.h(function(g,h){if(g===1)return A.i(h,w)
for(;;)switch(x){case 0:t=u.c
t.toString
x=3
return A.b(A5.lW(null,null,!0,null,new C.cgr(d,e,f),t,null,!0,y.y),$async$Qs)
case 3:v=h===!0
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Qs,w)},
yo(d){return this.bF2(d)},
bF2(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$yo=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:m=J.R(d)
x=3
return A.b(s.Qs("Excluir caderno?","O caderno \u201c"+C.f2(m.h(d,"nome"))+"\u201d sai da sua lista.","Excluir"),$async$yo)
case 3:if(!f){x=1
break}r=s.grZ()
q=C.f2(m.h(d,"id"))
x=r!=null&&J.at(q)!==0&&!J.FI(q,"local-")?4:5
break
case 4:u=7
x=10
return A.b(r.a1("questoes_cadernos").he(0).ac("id",q),$async$yo)
case 10:u=2
x=9
break
case 7:u=6
l=t.pop()
m=s.c
if(m!=null)m.X(y.q).f.ap(D.dKx)
x=1
break
x=9
break
case 6:x=2
break
case 9:case 5:x=11
return A.b(A.bk(),$async$yo)
case 11:o=f
n=o.fu("questoes_cadernos_locais_v1")
if(n==null)n=A.a([],y.s)
B.c.cY(n,new C.ci8(q,d))
x=12
return A.b(o.aQ("StringList","questoes_cadernos_locais_v1",n),$async$yo)
case 12:if(s.c!=null)s.l(new C.ci9(s,q,d))
x=13
return A.b(s.o0(),$async$yo)
case 13:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$yo,w)},
bcW(){var x,w,v,u,t,s,r,q,p=this,o=null,n="descricao",m=p.y,l=A.p(22),k=A.ab(B.a2,1),j=y.p
l=A.q(o,A.w(A.a([D.ed7,D.efY,B.y,A.cU(o,B.u,!1,o,!0,B.r,o,A.cX(),m,o,o,o,o,o,2,D.bvW,B.E,!0,o,o,!0,o,!1,o,B.aL,o,o,o,o,o,o,o,o,o,1,o,o,!1,"\u2022",o,o,o,o,o,!1,o,o,!1,o,!0,o,B.aq,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.ah,o,B.aU,o,o,o,o),B.y,new A.ac(1/0,50,Y.d3(Ao.Du,o,D.edg,new C.cfA(p,m),o),o)],j),B.n,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(B.w,o,k,l,o,o,B.k),o,o,o,o,B.ae,o,o,o)
k=A.a([],j)
for(x=0;x<5;++x){w=D.cf0[x]
v=new A.ao(20,20)
u=new A.ao(20,20)
t=new A.ar(B.a2,1,B.A,-1)
s=w.a
k.push(A.au(!1,new A.az(v,v,v,v),!0,A.q(o,A.w(A.a([D.brd,B.N,A.d(s[0],o,o,o,o,o,I.hX,o,o,o),A.d(s[1],o,o,o,o,o,A1.fm,o,o,o)],j),B.n,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(B.w,o,new A.bi(t,t,t,t),new A.az(u,u,u,u),o,o,B.k),o,o,o,o,B.bc,o,o,o),o,!0,o,o,o,o,o,o,o,o,o,o,o,new C.cfB(p,w),o,o,o,o,o,o,o))}l=A.a([D.ehJ,D.e6F,A4.bH,l,T.cT,D.e5S,B.Y,A_.pT(1.35,k,2,10,o,o,10,B.cX,!0),T.cT,D.eeI,B.Y],j)
if(J.bD(p.at))l.push(D.e85)
for(k=J.aj(p.at);k.q();){v=k.gC(k)
u=new A.ao(20,20)
s=J.R(v)
r=s.h(v,"nome")
r=r==null?o:B.b.u(J.a7(r))
r=A.d(r==null?"":r,o,o,o,o,o,I.hX,o,o,o)
q=s.h(v,n)
q=q==null?o:B.b.u(J.a7(q))
if((q==null?"":q).length===0)s="Caderno personalizado"
else{s=s.h(v,n)
s=s==null?o:B.b.u(J.a7(s))
if(s==null)s=""}l.push(new A.B(K.bp,A.hw(!1,o,o,o,!0,o,o,o,!0,o,o,D.bpg,o,o,o,o,o,new C.cfC(p,v),!1,o,o,new A.bh(new A.az(u,u,u,u),B.bh),o,o,A.d(s,o,o,o,o,o,o,o,o,o),B.w,r,new A.aV(B.G,B.d,B.J,B.j,o,B.i,o,0,A.a([A.aW(o,o,o,o,Ab.yn,o,o,new C.cfD(p,v),o,o,o,"Excluir caderno",o),B.l2],j),o),o),o))}return A.bv(!0,o,l,o,o,o,o,o,B.C,!1)},
biv(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e="trilha_label",d="subtitulo",a0="dias",a1="dias_concluidos",a2="desbloqueado",a3=y.N,a4=A.I(a3,a3)
for(a3=J.aj(g.ay);a3.q();){x=a3.gC(a3)
w=J.R(x)
v=w.h(x,"trilha")
v=v==null?f:B.b.u(J.a7(v))
if(v==null)v=""
u=w.h(x,e)
u=u==null?f:B.b.u(J.a7(u))
if((u==null?"":u).length===0){x=w.h(x,"trilha")
x=x==null?f:B.b.u(J.a7(x))
if(x==null)x=""}else{x=w.h(x,e)
x=x==null?f:B.b.u(J.a7(x))
if(x==null)x=""}a4.m(0,v,x)}t=A.a([],y.X)
for(a3=new A.i5(a4,a4.r,a4.e);a3.q();){x=a3.d
s=J.cm(g.ay,new C.cgO(x))
if(!s.gae(0)){r=s.gR(0)
if(!r.q())A.aE(A.eo())
t.push(r.gC(0))}}a3=g.ch
if(a3==="pendentes")q=t
else{x=g.ay
w=J.cT(x)
if(a3==="conquistas"){a3=w.er(x,new C.cgP())
a3=A.G(a3,a3.$ti.i("M.E"))
q=a3}else{a3=w.er(x,new C.cgQ(g))
a3=A.G(a3,a3.$ti.i("M.E"))
q=a3}}a3=y.p
x=A.a([],a3)
for(w=A.a([D.duU],y.I),v=a4.$ti.i("bz<1,2>"),B.c.v(w,A.f4(new A.bz(a4,v),new C.cgR(),v.i("M.E"),y.k)),w.push(D.dtk),v=w.length,p=0;p<w.length;w.length===v||(0,A.J)(w),++p){o=w[p]
x.push(new A.B(AI.ic,A8.jw(f,f,f,A.d(o.b,f,f,f,f,f,f,f,f,f),f,f,new C.cgS(g,o),g.ch===o.a,B.o,f,f,f),f))}x=A.a([D.e9A,D.ecY,B.ag,A.dE(A.K(x,B.j,f,B.d,B.e,0,f,f),f,B.E,f,f,f,f,!1,B.G),B.L],a3)
if(q.length===0)x.push(A.d(g.ch==="conquistas"?"Nenhuma medalha ainda. Conclua um desafio para ver sua primeira conquista aqui.":"Nenhum desafio dispon\xedvel agora. Entre na conta para carregar suas trilhas.",f,f,f,f,f,B.jH,f,f,f))
for(w=q.length,p=0;p<q.length;q.length===w||(0,A.J)(q),++p){n=q[p]
v=new A.ao(22,22)
m=new A.ar(B.a2,1,B.A,-1)
u=J.R(n)
l=u.h(n,"status")
l=l==null?f:B.b.u(J.a7(l))
k=A.al((l==null?"":l)==="concluido"?B.Mz:B5.ni,A2.lJ,f,f,f,f)
j=u.h(n,"titulo")
l=j==null?f:B.b.u(J.a7(j))
l=A.d(l==null?"":l,f,f,f,f,f,P.ls,f,f,f)
j=u.h(n,"respondidas_hoje")
if(typeof j=="number")j=B.l.a9(j)
else{j=j==null?f:B.b.u(J.a7(j))
j=A.bg(j==null?"":j,f)
if(j==null)j=0}i=u.h(n,"meta_diaria")
if(typeof i=="number")i=B.l.a9(i)
else{i=i==null?f:B.b.u(J.a7(i))
i=A.bg(i==null?"":i,f)
if(i==null)i=0}i=A.a([new A.aV(B.G,B.d,B.e,B.j,f,B.i,f,0,A.a([k,B.ai,new A.aN(1,B.P,l,f),A.d(""+j+"/"+i+" hoje",f,f,f,f,f,B.c3,f,f,f)],a3),f)],a3)
l=u.h(n,d)
l=l==null?f:B.b.u(J.a7(l))
if((l==null?"":l).length!==0){l=u.h(n,d)
l=l==null?f:B.b.u(J.a7(l))
B.c.v(i,A.a([B.al,A.d(l==null?"":l,f,f,f,f,f,B.c3,f,f,f)],a3))}i.push(B.Y)
l=u.h(n,a0)
if(typeof l=="number")l=B.l.a9(l)
else{l=l==null?f:B.b.u(J.a7(l))
l=A.bg(l==null?"":l,f)
if(l==null)l=0}if(l===0)l=0
else{l=u.h(n,a1)
if(typeof l=="number")l=B.l.a9(l)
else{l=l==null?f:B.b.u(J.a7(l))
l=A.bg(l==null?"":l,f)
if(l==null)l=0}k=u.h(n,a0)
if(typeof k=="number")k=B.l.a9(k)
else{k=k==null?f:B.b.u(J.a7(k))
k=A.bg(k==null?"":k,f)
if(k==null)k=0}k=B.l.Z(l/k,0,1)
l=k}i.push(new A.mR(f,f,l,B.a2,B.o,f,f,f,f))
i.push(B.N)
l=u.h(n,e)
l=l==null?f:B.b.u(J.a7(l))
if(l==null)l=""
k=u.h(n,a1)
if(typeof k=="number")k=B.l.a9(k)
else{k=k==null?f:B.b.u(J.a7(k))
k=A.bg(k==null?"":k,f)
if(k==null)k=0}j=u.h(n,a0)
if(typeof j=="number")j=B.l.a9(j)
else{j=j==null?f:B.b.u(J.a7(j))
j=A.bg(j==null?"":j,f)
if(j==null)j=0}h=u.h(n,"nivel")
h=h==null?f:B.b.u(J.a7(h))
if(h==null)h=""
i.push(A.d(l+" \xb7 "+k+" de "+j+" dias \xb7 "+h,f,f,f,f,f,A0.bu,f,f,f))
l=u.h(n,"status")
l=l==null?f:B.b.u(J.a7(l))
if((l==null?"":l)!=="concluido"){l=u.h(n,a2)
k=J.ft(l)
if(!k.t(l,!0)){l=l==null?f:B.b.u(k.n(l))
if(l==null)l=""
l=l.toLowerCase()==="true"}else l=!0
l=!l?f:new C.cgT(g,n)
u=u.h(n,a2)
k=J.ft(u)
if(!k.t(u,!0)){u=u==null?f:B.b.u(k.n(u))
if(u==null)u=""
u=u.toLowerCase()==="true"}else u=!0
B.c.v(i,A.a([B.y,A.cr(A.d(u?"Praticar":"Bloqueado",f,f,f,f,f,f,f,f,f),f,l,f)],a3))}x.push(new A.B(K.bp,A.q(f,A.w(i,B.n,f,B.d,B.e,0,B.i),B.h,f,f,new A.u(B.w,f,new A.bi(m,m,m,m),new A.az(v,v,v,v),f,f,B.k),f,f,f,f,B.ae,f,f,f),f))}return A.bv(!0,f,x,f,f,f,f,f,B.C,!1)},
biB(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h="total",g="acertos",f="area",e=null,d=C.jH(J.x(i.as,h)),a0=B.m.Z(C.jH(J.x(i.as,g)),0,d),a1=d===0,a2=a1?0:B.l.ab(a0*100/d),a3=y.N,a4=A.I(a3,y.P)
for(x=C.we(J.x(i.as,"por_area")),w=x.length,v=y.z,u=0;u<x.length;x.length===w||(0,A.J)(x),++u){t=x[u]
s=J.R(t)
r=s.h(t,f)
if(r==null)r=s.h(t,"disciplina")
q=r==null?e:B.b.u(J.a7(r))
if(q==null)q=""
if(q.length===0)continue
p=a4.h(0,q)
if(p==null)p=A.a4(["area",q,"total",0,"acertos",0],a3,v)
r=p.h(0,h)
if(typeof r=="number")r=B.l.a9(r)
else{r=r==null?e:B.b.u(J.a7(r))
r=A.bg(r==null?"":r,e)
if(r==null)r=0}o=s.h(t,h)
if(typeof o=="number")o=B.l.a9(o)
else{o=o==null?e:B.b.u(J.a7(o))
o=A.bg(o==null?"":o,e)
if(o==null)o=0}p.m(0,h,r+o)
o=p.h(0,g)
if(typeof o=="number")r=B.l.a9(o)
else{r=o==null?e:B.b.u(J.a7(o))
r=A.bg(r==null?"":r,e)
if(r==null)r=0}s=s.h(t,g)
if(typeof s=="number")s=B.l.a9(s)
else{s=s==null?e:B.b.u(J.a7(s))
s=A.bg(s==null?"":s,e)
if(s==null)s=0}p.m(0,g,r+s)
a4.m(0,q,p)}a3=a4.$ti.i("bo<2>")
n=A.G(new A.bo(a4,a3),a3.i("M.E"))
B.c.by(n,new C.cgU())
m=[new A.aH("Respondidas",d,D.bkB),new A.aH("Acertos",a0,B.da),new A.aH("Hoje",C.jH(J.x(i.as,"hoje")),AC.yd),new A.aH("Simulados",C.jH(J.x(i.as,"simulados")),B.oO)]
a3=A.p(26)
x=A.d(""+a2+"%",e,e,e,e,e,D.dPE,e,e,e)
w=y.p
a3=A.q(e,A.w(A.a([D.efC,x,A.eI(O.dP,e,B.f,e,8,e,e,a1?0:a0/d,e)],w),B.n,e,B.d,B.e,0,B.i),B.h,e,e,new A.u(e,e,e,a3,e,D.bVh,B.k),e,e,e,e,B.aq,e,e,e)
x=A.a([],w)
for(u=0;u<4;++u){l=m[u]
a1=new A.ao(20,20)
k=new A.ar(B.a2,1,B.A,-1)
x.push(A.q(e,A.w(A.a([A.al(l.c,B.bU,e,e,e,e),B.N,A.d(C.yv(l.b),e,e,e,e,e,D.e2E,e,e,e),A.d(l.a,e,e,e,e,e,B.c3,e,e,e)],w),B.n,e,B.d,B.e,0,B.i),B.h,e,e,new A.u(B.w,e,new A.bi(k,k,k,k),new A.az(a1,a1,a1,a1),e,e,B.k),e,e,e,e,B.ae,e,e,e))}a1=A.a([D.ebr,D.eft,B.L,a3,B.ag,A_.pT(1.55,x,2,10,e,e,10,B.cX,!0),T.cT,D.egw,B.Y],w)
if(n.length===0)a1.push(D.egE)
for(a3=n.length,u=0;u<n.length;n.length===a3||(0,A.J)(n),++u){t=n[u]
x=new A.ao(20,20)
k=new A.ar(B.a2,1,B.A,-1)
v=J.R(t)
s=v.h(t,f)
s=s==null?e:B.b.u(J.a7(s))
s=A.al(C.dEV(s==null?"":s),B.bU,e,e,e,e)
r=v.h(t,f)
r=r==null?e:B.b.u(J.a7(r))
r=A.d(r==null?"":r,e,e,e,e,e,Z.dL,e,e,e)
o=v.h(t,h)
if(typeof o=="number")o=B.l.a9(o)
else{o=o==null?e:B.b.u(J.a7(o))
o=A.bg(o==null?"":o,e)
if(o==null)o=0}if(o===0)o=0
else{o=v.h(t,g)
if(typeof o=="number")o=B.l.a9(o)
else{o=o==null?e:B.b.u(J.a7(o))
o=A.bg(o==null?"":o,e)
if(o==null)o=0}j=v.h(t,h)
if(typeof j=="number")j=B.l.a9(j)
else{j=j==null?e:B.b.u(J.a7(j))
j=A.bg(j==null?"":j,e)
if(j==null)j=0}j=B.m.Z(o,0,j)
o=v.h(t,h)
if(typeof o=="number")o=B.l.a9(o)
else{o=o==null?e:B.b.u(J.a7(o))
o=A.bg(o==null?"":o,e)
if(o==null)o=0}o=B.l.ab(j*100/o)}o=A.a([s,B.ai,new A.aN(1,B.P,r,e),A.d(""+o+"%",e,e,e,e,e,I.hX,e,e,e)],w)
s=v.h(t,h)
if(typeof s=="number")s=B.l.a9(s)
else{s=s==null?e:B.b.u(J.a7(s))
s=A.bg(s==null?"":s,e)
if(s==null)s=0}if(s===0)s=0
else{s=v.h(t,g)
if(typeof s=="number")s=B.l.a9(s)
else{s=s==null?e:B.b.u(J.a7(s))
s=A.bg(s==null?"":s,e)
if(s==null)s=0}r=v.h(t,h)
if(typeof r=="number")r=B.l.a9(r)
else{r=r==null?e:B.b.u(J.a7(r))
r=A.bg(r==null?"":r,e)
if(r==null)r=0}r=B.l.Z(s/r,0,1)
s=r}r=v.h(t,g)
if(typeof r=="number")r=B.l.a9(r)
else{r=r==null?e:B.b.u(J.a7(r))
r=A.bg(r==null?"":r,e)
if(r==null)r=0}j=v.h(t,h)
if(typeof j=="number")j=B.l.a9(j)
else{j=j==null?e:B.b.u(J.a7(j))
j=A.bg(j==null?"":j,e)
if(j==null)j=0}j=B.m.Z(r,0,j)
v=v.h(t,h)
if(typeof v=="number")v=B.l.a9(v)
else{v=v==null?e:B.b.u(J.a7(v))
v=A.bg(v==null?"":v,e)
if(v==null)v=0}a1.push(new A.B(K.bp,A.q(e,A.w(A.a([new A.aV(B.G,B.d,B.e,B.j,e,B.i,e,0,o,e),B.Y,new A.mR(e,e,s,B.a2,B.o,e,e,e,e),B.N,new A.c_(B.ac,e,e,A.d(""+j+" de "+v+" corretas",e,e,e,e,e,B.c3,e,e,e),e)],w),B.j,e,B.d,B.e,0,B.i),B.h,e,e,new A.u(B.w,e,new A.bi(k,k,k,k),new A.az(x,x,x,x),e,e,B.k),e,e,e,e,B.ae,e,e,e),e))}return A.bv(!0,e,a1,e,e,e,e,e,B.C,!1)},
HV(d){return this.bF3(d)},
bF3(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$HV=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:x=3
return A.b(s.Qs("Excluir sess\xe3o?","Esta sess\xe3o sai do seu hist\xf3rico de quest\xf5es.","Excluir"),$async$HV)
case 3:if(!f){x=1
break}o=J.R(d)
n=o.h(d,"sessao_id")
r=C.f2(n==null?o.h(d,"id"):n)
q=s.grZ()
o=q
if(o==null)m=null
else{o=o.gaL().e.a
o=o==null?null:o.r
m=o==null?null:o.a}p=m
x=q!=null&&p!=null?4:5
break
case 4:u=7
x=10
return A.b(q.a1("questoes_sessoes_historico").he(0).ac("sessao_id",r).ac("user_id",p),$async$HV)
case 10:u=2
x=9
break
case 7:u=6
j=t.pop()
o=s.c
if(o!=null)o.X(y.q).f.ap(D.dKE)
x=1
break
x=9
break
case 6:x=2
break
case 9:case 5:o=J.cm(s.ax,new C.cia(r))
k=A.G(o,o.$ti.i("M.E"))
x=11
return A.b(s.yj("APP_PRIME_SESSOES_HISTORICO",k),$async$HV)
case 11:if(s.c!=null)s.l(new C.cib(s,k))
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$HV,w)},
btl(){var x,w=null,v=A.a([D.egC,B.L],y.p)
if(J.bD(this.ax))v.push(D.dc3)
for(x=J.aj(this.ax);x.q();)v.push(new A.e7(new C.chp(this,x.gC(x)),w))
return A.bv(!0,w,v,w,w,w,w,w,B.C,!1)},
Cb(d,e,f,g){return this.bGR(d,e,f,g)},
bGR(d,e,f,g){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i,h
var $async$Cb=A.h(function(a0,a1){if(a0===1){u.push(a1)
x=v}for(;;)switch(x){case 0:j=t.grZ()
i=j
if(i==null)n=null
else{i=i.gaL().e.a
i=i==null?null:i.r
n=i==null?null:i.a}s=n
i=y.N
m=y.z
r=A.a4(["ativo",d,"horario",e,"dias_semana",f,"meta_diaria",g],i,m)
x=j!=null&&s!=null?2:3
break
case 2:v=5
l=t.CW
x=(l==null?null:J.x(l,"id"))!=null?8:10
break
case 8:q=j.a1("questoes_lembretes").di(0,r)
i=t.CW
i.toString
x=11
return A.b(q.ac("id",J.x(i,"id")),$async$Cb)
case 11:x=9
break
case 10:l=j.a1("questoes_lembretes")
q=A.I(i,m)
J.bq(q,"user_id",s)
J.ev(q,r)
x=12
return A.b(l.ez(0,q),$async$Cb)
case 12:case 9:v=1
x=7
break
case 5:v=4
h=u.pop()
p=A.a1(h)
o=A.an(h)
x=7
break
case 4:x=1
break
case 7:case 3:x=13
return A.b(t.yj("questoes_lembrete_local_v1",r),$async$Cb)
case 13:x=14
return A.b(t.o0(),$async$Cb)
case 14:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$Cb,w)},
bvK(){var x,w,v,u,t=this,s=null,r="meta_diaria",q={},p=t.CW
p=p==null?s:J.x(p,"ativo")
q.a=J.z(p,!0)||C.f2(p).toLowerCase()==="true"
p=t.CW
if(C.f2(p==null?s:J.x(p,"horario")).length===0)x="19:00"
else{p=t.CW
x=B.b.Y(C.f2(p==null?s:J.x(p,"horario")),0,5)}q.b=x
p=t.CW
p=C.dUJ(p==null?s:J.x(p,"dias_semana"))
w=y.Y
v=A.cz(new A.e_(new A.a8(p,A.ds5(),A.a0(p).i("a8<1,t?>")),w),w.i("M.E"))
q.c=v
if(v.a===0)q.c=A.e1([1,2,3,4,5],y.S)
p=t.CW
if(C.jH(p==null?s:J.x(p,r))===0)u=20
else{p=t.CW
u=C.jH(p==null?s:J.x(p,r))}q.d=u
return new A.jV(new C.chK(q,t),s)},
A(d){var x,w,v=this,u=null,t=[v.bDW(),v.bcW(),v.biv(),v.biB(),v.btl(),v.bvK()],s=A.aW(u,u,u,u,A.q(u,Av.yp,B.h,u,u,new A.u(B.n1,u,u,A.p(99),u,u,B.k),u,48,u,u,u,u,u,48),u,u,new C.cim(v,d),u,u,u,"Voltar",u)
s=Ae.fJ(S.NO,B.R,u,!0,0,u,u,s,u,u,A.d(v.a.c?"PRATICAR":"QUEST\xd5ES",u,u,u,u,u,E.ath,u,u,u),u)
x=A.a([],y.p)
if(v.e)x.push(D.bWu)
else x.push(B.aK)
w=v.d
x.push(A.Z(w===0?t[0]:new A.B(D.b1p,t[w],u),1))
return A.bP(s,B.R,A.aZ(new A.bd(AO.lB,A.w(x,B.j,u,B.d,B.e,0,B.i),u),u,u,u),u,u,u)}}
C.QX.prototype={
M(){return new C.af_(B.c_,A.I(y.N,y.a))},
bQQ(d,e,f,g,h){return this.w.$5(d,e,f,g,h)}}
C.af_.prototype={
gly(){var x=this.d
x===$&&A.f()
return x.length===1&&B.c.gP(x)==="conceituais"},
a0(){var x,w,v=this
v.a6()
v.a.toString
x=y.s
w=A.a([],x)
v.d=w
w=v.a.c
if(w!=null)w=A.a([w],x)
else w=A.G(B.u,y.N)
v.e=w
w=A.a([],x)
v.f=w
w=A.G(B.u,y.N)
v.w=w
w=A.G(B.dH,y.S)
v.x=w
x=A.a([],x)
v.r=x
v.y=20
v.Q=v.z=!1
v.as=!0
v.ax=v.at=!1
x=v.a.e
v.ch=x
v.CW=J.ct(x)
v.FP()},
p0(d){var x,w,v,u,t=J.x(this.ch,d)
if(!y.f.b(t))return B.ld
x=A.I(y.N,y.S)
for(w=J.dj(t),w=w.gR(w);w.q();){v=w.gC(w)
u=v.a
u=u==null?null:B.b.u(J.a7(u))
if(u==null)u=""
v=v.b
if(typeof v=="number")v=B.l.a9(v)
else{v=v==null?null:B.b.u(J.a7(v))
v=A.bg(v==null?"":v,null)
if(v==null)v=0}x.m(0,u,v)}return x},
qt(d){var x=A.a0(d).i("Y<1>")
x=A.G(new A.Y(d,new C.c1v(),x),x.i("M.E"))
return x},
FP(){var x=0,w=A.l(y.H),v,u=this,t,s,r,q,p,o,n,m
var $async$FP=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:m=++u.cy
if(u.c!=null)u.l(new C.c0m(u))
t=u.a
t.toString
s=u.d
s===$&&A.f()
r=u.e
r===$&&A.f()
r=u.qt(r)
q=u.f
q===$&&A.f()
q=u.qt(q)
if(u.gly())p=B.dH
else{p=u.x
p===$&&A.f()}if(u.gly())o=B.u
else{o=u.w
o===$&&A.f()
o=u.qt(o)}x=3
return A.b(t.bQQ(s,r,q,p,o),$async$FP)
case 3:n=e
if(u.c==null||m!==u.cy){x=1
break}u.l(new C.c0n(u,n))
case 1:return A.j(v,w)}})
return A.k($async$FP,w)},
gadD(){var x,w,v,u,t,s,r,q,p=this,o=p.d
o===$&&A.f()
x=o.length!==0
if(x){o=p.e
o===$&&A.f()
w=o.length!==0}else w=!1
if(w){o=p.f
o===$&&A.f()
v=o.length!==0}else v=!1
if(v){o=p.r
o===$&&A.f()
u=o.length!==0}else u=!1
if(u)if(!p.gly()){o=p.w
o===$&&A.f()
o=o.length!==0
t=o}else t=!0
else t=!1
if(t)if(!p.gly()){o=p.ax
o===$&&A.f()
s=o}else s=!0
else s=!1
if(s){o=p.Q
o===$&&A.f()
r=o}else r=!1
if(r){o=p.at
o===$&&A.f()
q=o}else q=!1
return A.a4(["segmento",x,"disciplinas",w,"assuntos",v,"status",u,"banca",t,"ano",s,"quantidade",r,"ordem",q],y.N,y.y)},
gkq(){var x=A.a(["segmento"],y.s)
if(this.a.c==null)x.push("disciplinas")
x.push("assuntos")
x.push("status")
if(!this.gly())x.push("banca")
if(!this.gly())x.push("ano")
x.push("quantidade")
x.push("ordem")
return x},
gair(){var x=this.a.c
return x==null?"Filtrar quest\xf5es":"Filtrar "+x},
bL7(d,e){var x,w,v,u,t,s,r,q,p,o="Proc. ",n=this.a.c
if(n==null)return this.gair()
x=D.ajE.h(0,n)
if(x==null)x=B.b.u(n)
if(!D.ajE.U(0,n))x=B.b.cE(B.b.cE(B.b.cE(B.b.cE(B.b.cE(x,A.W("^Direito Processual\\s+",!0,!1,!1,!1),o),A.W("^Direito\\s+(do|da|de)\\s+",!0,!1,!1,!1),""),A.W("^Direitos?\\s+",!0,!1,!1,!1),""),A.W("^Processo\\s+",!0,!1,!1,!1),o),A.W(",\\s*CPC\\s+\\d+$",!0,!1,!1,!1),"")
w=D.ajD.h(0,n)
if(w==null)w=x
if(!D.ajD.U(0,n)&&w.length>16&&!B.b.S(w,o))w=B.c.gP(w.split(" "))
v=D.cWS.h(0,w)
if(v==null)v=B.c.gP(w.split(" "))
u=A.e1([this.gair(),"Filtrar "+x,"Filtrar "+w,w,v],y.N)
t=A.G(u,u.$ti.c)
u=A.cC(d,B.bL)
u=u==null?null:u.gc0()
s=(u==null?B.b2:u).aV(0,1)
r=B.l.eE((e/(s<=0?1:s)-185)/10.2)
for(u=t.length,q=0;q<u;++q){p=t[q]
if(p.length<=r)return p}return B.c.gal(t)},
gbBZ(){var x,w,v,u,t,s=A.a([],y.u)
for(x=this.gkq(),w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
t=this.gadD().h(0,u)
s.push(t===!0)}return s},
gBo(){var x=this.gbBZ()
return new A.Y(x,new C.c0D(),A.a0(x).i("Y<1>")).gD(0)},
gqp(){var x,w,v,u,t,s=this.gadD()
for(x=this.gkq(),w=x.length,v=0;v<x.length;x.length===w||(0,A.J)(x),++v){u=x[v]
t=s.h(0,u)
if(t!==!0)return u}return null},
gaGo(){switch(this.gqp()){case"segmento":var x="o segmento"
break
case"disciplinas":x="as disciplinas"
break
case"assuntos":x="os assuntos"
break
case"status":x="o status"
break
case"banca":x="a banca"
break
case"ano":x="o ano"
break
case"quantidade":x="a quantidade"
break
case"ordem":x="a ordem"
break
default:x=""
break}return x},
bDY(){this.l(new C.c0E(this))
this.FP()},
bDT(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i="favoritas"
if(k.gBo()!==k.gkq().length){x=k.gqp()
if(x!=null&&x!=="ordem")k.l(new C.c0l(k,x))
w=k.gaGo()
k.c.X(y.q).f.ap(A.c6(j,j,j,j,j,B.r,j,A.d("Preencha tudo para aplicar. Falta "+w+".",j,j,j,j,j,j,j,j,j),j,B.a3,j,j,j,j,j,j,j,j,j,j))
return}if((k.CW?C.jH(J.x(k.ch,"total")):j)===0){k.c.X(y.q).f.ap(A.c6(j,j,j,j,j,B.r,j,A.d("Nenhuma quest\xe3o com essa combina\xe7\xe3o. Ajuste um passo.",j,j,j,j,j,j,j,j,j),j,B.a3,j,j,j,j,j,j,j,j,j,j))
return}w=k.r
w===$&&A.f()
v=k.qt(w)
if(B.c.k(v,"errei")&&v.length===1)u="revisar"
else if(B.c.k(v,i)&&v.length===1)u=i
else{w=B.c.k(v,"nao_resolvidas")&&v.length===1?"novas":"sortear"
u=w}w=k.c
w.toString
t=k.a.c
s=k.e
s===$&&A.f()
s=k.qt(s)
r=k.f
r===$&&A.f()
r=k.qt(r)
if(k.gly())q=B.dH
else{q=k.x
q===$&&A.f()}if(k.gly())p=B.u
else{p=k.w
p===$&&A.f()
p=k.qt(p)}o=k.d
o===$&&A.f()
n=k.y
n===$&&A.f()
m=k.z
m===$&&A.f()
l=k.as
l===$&&A.f()
A.ai(w,!1).aG(new F.mJ(u,t,s,r,q,p,o,v,n,m,l,u==="novas"))},
BT(d,e,f,g,h,i,j,k,l){var x,w,v,u=null,t=A.p(18),s=""+h,r=A.p(18),q=l?new C.c0N(this,j):i,p=A.p(18),o=d?B.cq:B.a2
o=A.ab(o,d?1.6:1)
x=g?B.cq:B.aH
w=g?E.Ns:A.d(s,u,u,u,u,u,B2.T_,u,u,u)
v=y.p
v=A.a([A.j_(B.x,w,u,B.aN,new A.u(x,u,u,u,u,u,B.ad),U.e8,u,34,u,u,u,u,34),B.S,A.Z(A.w(A.a([A.d(k,u,u,u,u,u,B.mD,u,u,u),B.aK,A.d(f,u,2,B.v,u,u,B.hW,u,u,u)],v),B.n,u,B.d,B.e,0,B.i),1)],v)
if(e!=null&&e>0){x=B.cq.j(0.16)
w=A.p(99)
v.push(A.q(u,A.d(A.n(e),u,u,u,u,u,D.dUI,u,u,u),B.h,u,u,new A.u(x,u,u,w,u,u,B.k),u,u,u,u,A7.hi,u,u,u))}v.push(B.bG)
v.push(A.al(l?B.qG:B.c0,B.a8,u,u,u,u))
return new A.B(K.bp,A.aR(!1,B.D,!0,t,A.au(!1,r,!0,A.j_(u,A.K(v,B.j,u,B.d,B.e,0,u,u),u,B.aN,new A.u(u,u,o,p,u,u,B.k),U.e8,u,u,u,u,B.bc,u,u),u,!0,u,u,u,u,new A.F("filtro-questoes-passo-"+s,y.O),u,u,u,u,u,u,q,u,u,u,u,u,u,u),B.h,B.w,0,u,u,u,u,u,B.O),u)},
bBW(d,e,f,g,h,i,j){return this.BT(d,null,e,f,g,h,i,j,!1)},
bBX(d,e,f,g,h,i,j,k){return this.BT(d,null,e,f,g,h,i,j,k)},
bAU(d){var x,w,v,u,t,s,r,q=this
switch(d){case"segmento":x=y.J
x=A.G(new A.a8(D.uX,new C.c0F(),x),x.i("as.E"))
return x
case"disciplinas":w=q.p0("disciplinas")
if(w.gbt(w))v=J.kJ(w.gbT(w))
else{x=q.a.f
x=new A.a8(x,new C.c0G(),A.a0(x).i("a8<1,c>")).bC(0,new C.c0H())
x=A.cz(x,x.$ti.i("M.E"))
v=A.G(x,A.N(x).c)}B.c.by(v,new C.c0I(w))
if(v.length===1)x=v
else{x=A.a(["Todas as disciplinas"],y.s)
B.c.v(x,v)}return x
case"assuntos":w=q.p0("assuntos")
u=A.I(y.N,y.S)
for(x=w.gbP(w),x=x.gR(x);x.q();){t=x.gC(x)
s=B.b.u(B.c.gP(t.a.split(" > ")))
r=u.h(0,s)
if(r==null)r=0
u.m(0,s,r+t.b)}x=u.$ti.i("bp<1>")
v=A.G(new A.bp(u,x),x.i("M.E"))
B.c.by(v,new C.c0J(u))
x=A.a(["Todos os assuntos"],y.s)
B.c.v(x,v)
return x
case"status":x=A.a(["Todos os status"],y.s)
B.c.v(x,new A.a8(D.EP,new C.c0K(),y.o))
return x
case"banca":w=q.p0("bancas")
v=J.kJ(w.gbT(w))
B.c.by(v,new C.c0L(w))
x=A.a(["Todas as bancas"],y.s)
B.c.v(x,v)
return x
case"ano":w=q.p0("anos")
v=J.kJ(w.gbT(w))
B.c.by(v,new C.c0M())
x=A.a(["Todos os anos"],y.s)
B.c.v(x,v)
return x
case"quantidade":return D.cn3
default:return B.u}},
yu(d){var x,w,v=this
switch(d){case"segmento":x=v.d
x===$&&A.f()
w=A.a0(x).i("a8<1,c>")
x=A.G(new A.a8(x,new C.c1p(),w),w.i("as.E"))
return x
case"disciplinas":x=v.e
x===$&&A.f()
w=A.a0(x).i("a8<1,c>")
x=A.G(new A.a8(x,new C.c1q(),w),w.i("as.E"))
return x
case"assuntos":x=v.f
x===$&&A.f()
x=new A.a8(x,new C.c1r(),A.a0(x).i("a8<1,c>")).dc(0)
x=A.G(x,A.N(x).c)
return x
case"status":x=v.r
x===$&&A.f()
w=A.a0(x).i("a8<1,c>")
x=A.G(new A.a8(x,new C.c1s(),w),w.i("as.E"))
return x
case"banca":x=v.w
x===$&&A.f()
w=A.a0(x).i("a8<1,c>")
x=A.G(new A.a8(x,new C.c1t(),w),w.i("as.E"))
return x
case"ano":x=v.ax
x===$&&A.f()
if(!x)return B.u
x=v.x
x===$&&A.f()
if(x.length===0)x=A.a(["Todos os anos"],y.s)
else{w=A.a0(x).i("a8<1,c>")
x=A.G(new A.a8(x,new C.c1u(),w),w.i("as.E"))}return x
case"quantidade":x=v.Q
x===$&&A.f()
if(!x)return B.u
x=v.z
x===$&&A.f()
if(x)x="Todas"
else{x=v.y
x===$&&A.f()
x=""+x+" quest\xf5es"}return A.a([x],y.s)
default:return B.u}},
Hi(d,e){return d.length===e.length&&A.fU(d,A.a0(d).c).aMK(e)},
bgH(d,e){var x,w=this,v=null
if(e.length===0)return
w.db.H(0,d)
if(d==="segmento"&&w.CW){x=B.c.f1(D.uX,new C.c0A(e),new C.c0B(e))
x=w.p0("segmentos").h(0,x.a)
if((x==null?0:x)===0){x=w.a.c
x=x!=null?"Sem quest\xf5es de "+x+" neste segmento. Escolha um segmento com quest\xf5es.":"Sem quest\xf5es neste segmento com os filtros atuais."
w.c.X(y.q).f.ap(A.c6(v,v,v,v,v,B.r,v,A.d(x,v,v,v,v,v,v,v,v,v),v,B.a3,v,v,v,v,v,v,v,v,v,v))
return}}w.l(new C.c0C(w,d,e))
w.FP()},
bHM(d){var x,w,v,u,t,s,r=this,q={},p=y.N,o=A.a4(["segmento","Segmento","disciplinas","Disciplinas","assuntos","Assuntos","status","Status","banca","Banca","ano","Ano","quantidade","Quantidade"],p,p),n=r.db.h(0,d)
q.a=n==null?r.yu(d):n
q.b=""
x=r.bAU(d)
switch(d){case"segmento":p=A.I(p,y.S)
for(w=0;w<4;++w){v=D.uX[w]
u=r.p0("segmentos").h(0,v.a)
if(u==null)u=0
p.m(0,v.b,u)}break
case"disciplinas":p=r.p0("disciplinas")
break
case"assuntos":p=A.I(p,y.S)
for(u=x.length,w=0;w<x.length;x.length===u||(0,A.J)(x),++w){t=x[w]
s=r.p0("assuntos")
s=s.gbP(s)
p.m(0,t,s.er(s,new C.c1b(t)).cq(0,0,new C.c1c()))}break
case"banca":p=r.p0("bancas")
break
case"ano":p=r.p0("anos")
break
default:p=B.ld
break}return new A.jV(new C.c1d(q,r,x,d,p,d==="segmento"||d==="quantidade",o),null)},
A(a8){var x,w,v,u,t,s,r,q,p,o,n=this,m=null,l="segmento",k=", ",j="disciplinas",i="Escolha o segmento primeiro",h="assuntos",g="status",f="banca",e="Escolha o status primeiro",d="ano",a0="quantidade",a1="total",a2=n.gadD(),a3=A.af(a8,B.Z,y.v).w.a.a,a4=a3<560?a3:448,a5=A.aW(m,m,m,m,A6.yo,m,m,new C.c1E(a8),m,m,A.fA(m,B.aH,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),"Fechar",m),a6=n.gair(),a7=y.p
a6=A.K(A.a([D.btH,B.j7,A.Z(A.bB(m,m,m,new A.fb(!0,A.d(n.bL7(a8,a4),D.f63,1,B.v,m,m,D.atK,m,m,m),m),!1,m,m,m,!1,m,!1,m,m,m,m,m,m,m,m,m,m,m,a6,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.aa,m),1)],a7),B.j,m,B.d,B.e,0,m,m)
a5=A.K(A.a([a5,B.ai,A.Z(A.w(A.a([a6,B.aK,A.d(n.gly()?"Conceituais sem Banca e Ano. Escolha um passo de cada vez.":"Escolha um passo de cada vez, nada vem marcado.",m,2,m,m,m,B.hW,m,m,m)],a7),B.n,m,B.d,B.e,0,B.i),1),A.dx(D.avr,m,m,m,n.gbDX(),m,m)],a7),B.j,m,B.d,B.e,0,m,m)
a6=B.c.cD(n.gkq(),l)
x=n.d
x===$&&A.f()
x=x.length===0?"Escolha um segmento para come\xe7ar":B.c.a3(n.yu(l),k)
w=a2.h(0,l)
w.toString
a6=A.a([n.bBW(n.gqp()==="segmento",x,w,a6+1,new C.c1F(n),l,"Segmento")],a7)
if(n.a.c==null){x=B.c.cD(n.gkq(),j)
w=a2.h(0,l)
w.toString
if(!w)w=i
else{w=n.e
w===$&&A.f()
if(w.length===0)w="Escolha as disciplinas"
else w=n.gly()&&n.e.length===1?B.c.gP(n.e)+" \xb7 \xfanica com conceituais hoje":B.c.a3(n.yu(j),k)}v=a2.h(0,j)
v.toString
u=n.gqp()
t=a2.h(0,l)
t.toString
s=n.e
s===$&&A.f()
a6.push(n.BT(u==="disciplinas",n.qt(s).length,w,v,x+1,new C.c1G(n),j,"Disciplinas",!t))}x=B.c.cD(n.gkq(),h)
w=a2.h(0,j)
w.toString
if(!w)w=n.a.c!=null?i:"Escolha as disciplinas primeiro"
else{w=n.f
w===$&&A.f()
if(B.c.k(w,"__todos__"))w="Todos os assuntos"
else w=n.f.length===0?"Escolha os assuntos":B.c.a3(n.yu(h),k)}v=a2.h(0,h)
v.toString
u=n.gqp()
t=a2.h(0,j)
t.toString
s=n.f
s===$&&A.f()
s=n.qt(s).length===0?m:n.yu(h).length
a6.push(n.BT(u==="assuntos",s,w,v,x+1,new C.c1I(n),h,"Assuntos",!t))
t=B.c.cD(n.gkq(),g)
x=a2.h(0,h)
x.toString
if(!x)x="Escolha os assuntos primeiro"
else{x=n.r
x===$&&A.f()
if(x.length===1&&B.c.gP(x)==="nao_resolvidas")x="N\xe3o resolvi"
else x=n.r.length===0?"Escolha o status":B.c.a3(n.yu(g),k)}w=a2.h(0,g)
w.toString
v=n.gqp()
u=a2.h(0,h)
u.toString
s=n.r
s===$&&A.f()
a6.push(n.BT(v==="status",n.qt(s).length,x,w,t+1,new C.c1J(n),g,"Status",!u))
if(n.gly())x=B.bg
else{x=B.c.cD(n.gkq(),f)
w=a2.h(0,g)
w.toString
if(!w)w=e
else{w=n.w
w===$&&A.f()
w=w.length===0?"Escolha a banca":B.c.a3(n.yu(f),k)}v=a2.h(0,f)
v.toString
u=n.gqp()
t=a2.h(0,g)
t.toString
s=n.w
s===$&&A.f()
t=n.BT(u==="banca",n.qt(s).length,w,v,x+1,new C.c1K(n),f,"Banca",!t)
x=t}a6.push(A.yV(B.aW,x,B.r,B.aN,A9.lW,m))
if(n.gly())x=B.bg
else{x=B.c.cD(n.gkq(),d)
w=a2.h(0,f)
w.toString
if(!w)w="Escolha a banca primeiro"
else{w=n.ax
w===$&&A.f()
w=!w?"Escolha o ano":B.c.a3(n.yu(d),k)}v=a2.h(0,d)
v.toString
u=n.gqp()
t=a2.h(0,f)
t.toString
s=n.x
s===$&&A.f()
t=n.BT(u==="ano",s.length,w,v,x+1,new C.c1L(n),d,"Ano",!t)
x=t}a6.push(A.yV(B.aW,x,B.r,B.aN,A9.lW,m))
x=B.c.cD(n.gkq(),a0)
w=a2.h(0,d)
w.toString
if(!w)w=n.gly()?e:"Escolha o ano primeiro"
else{w=n.Q
w===$&&A.f()
if(!w)w="Escolha a quantidade"
else{w=n.z
w===$&&A.f()
if(w)w="Todas as quest\xf5es do filtro"
else{w=n.y
w===$&&A.f()
w=""+w+" quest\xf5es"}}}v=a2.h(0,a0)
v.toString
u=n.gqp()
t=a2.h(0,d)
t.toString
a6.push(n.bBX(u==="quantidade",w,v,x+1,new C.c1M(n),a0,"Quantidade",!t))
t=n.gkq().length
x=y.O
v=A.p(18)
w=n.gqp()==="ordem"?B.cq:B.a2
w=A.ab(w,n.gqp()==="ordem"?1.6:1)
u=a2.h(0,"ordem")
u.toString
u=u?B.cq:B.aH
s=a2.h(0,"ordem")
s.toString
s=s?E.Ns:A.d(""+n.gkq().length,m,m,m,m,m,A.ad(m,m,B.a7,m,m,m,m,m,m,m,m,m,m,m,B.a4,m,m,!0,m,m,m,m,m,m,m,m),m,m,m)
u=A.q(B.x,s,B.h,m,m,new A.u(u,m,m,m,m,m,B.ad),m,34,m,m,m,m,m,34)
s=a2.h(0,a0)
s.toString
if(!s)s="Escolha a quantidade primeiro"
else{s=n.at
s===$&&A.f()
if(!s)s="Escolha a ordem"
else{s=n.as
s===$&&A.f()
s=s?"Embaralhado":"Original"}}s=A.Z(A.w(A.a([D.edI,A.d(s,m,1,B.v,m,m,B.hW,m,m,m)],a7),B.n,m,B.d,B.e,0,B.i),1)
r=n.at
r===$&&A.f()
q=y.y
if(r){r=n.as
r===$&&A.f()
r=A.e1([r],q)}else r=A.ay(q)
p=C.eet(B.cq,B.f)
o=a2.h(0,a0)
o.toString
a6.push(A.j_(m,A.K(A.a([u,B.S,s,B.ai,new A.bQ(1,B.am,new A.c_(B.aP,m,m,A.dF(B.x,X.dCw(!0,!o?m:new C.c1N(n),D.cod,r,!1,p,q),B.h,B.b4),m),m)],a7),B.j,m,B.d,B.e,0,m,m),m,B.aN,new A.u(B.w,m,w,v,m,m,B.k),U.e8,m,m,new A.F("filtro-questoes-passo-"+t,x),m,AE.oB,m,m))
a6=A.Z(A.bv(!0,m,a6,m,m,AS.qr,m,m,B.C,!1),1)
if(n.gBo()===n.gkq().length)if((n.CW?C.jH(J.x(n.ch,a1)):m)==null)w="Tudo preenchido. Contagem aguardando o banco."
else if((n.CW?C.jH(J.x(n.ch,a1)):m)===0)w="Nenhuma quest\xe3o com essa combina\xe7\xe3o."
else{w=n.CW?C.jH(J.x(n.ch,a1)):m
w.toString
w=C.yv(w)+" quest\xf5es com esse filtro."}else w="Falta "+n.gaGo()+". Escolha um passo de cada vez."
w=A.d(w,m,m,m,m,m,B.hW,m,m,m)
v=A.bW(B.cq,m,m,m,m,m,m,m,m,m,new A.bh(A.p(16),B.z),m,m,m)
if(n.gBo()===n.gkq().length)u=(n.CW?C.jH(J.x(n.ch,a1)):m)!==0
else u=!1
u=u?n.gbDS():m
t=n.cx?B1.arG:M.a1T
if(n.gBo()!==n.gkq().length)s="Preencha "+n.gBo()+" de "+n.gkq().length
else if((n.CW?C.jH(J.x(n.ch,a1)):m)!=null){s=n.CW?C.jH(J.x(n.ch,a1)):m
s.toString
s="Aplicar filtros  "+C.yv(s)}else s="Aplicar filtros"
v=A.Z(new A.ac(m,56,Y.d3(t,D.f3r,A.d(s,m,m,m,m,m,P.ls,m,m,m),u,v),m),1)
u=B.cq.j(0.15)
s=A.p(16)
t=A.ab(B.cq.j(0.35),1)
s=A.aR(!1,B.D,!0,m,A.cj(!0,A.w(A.a([new A.B(Ay.ZE,a5,m),Aa.n9,a6,Aa.n9,new A.B(AG.ne,A.w(A.a([new A.c_(B.ac,m,m,w,m),B.Y,A.K(A.a([v,B.ai,A.q(B.x,new A.hQ(A.d(""+n.gBo()+"/"+n.gkq().length,new A.F(""+n.gBo()+"/"+n.gkq().length,x),m,m,m,m,D.dX3,m,m,m),U.e8,m,B.aJ,B.aJ,new C.c1O(),A.k_(),m),B.h,m,m,new A.u(u,m,t,s,m,m,B.k),m,56,m,m,m,m,m,56)],a7),B.j,m,B.d,B.e,0,m,m)],a7),B.j,m,B.d,B.e,0,B.i),m)],a7),B.j,m,B.d,B.e,0,B.i),B.W,!0),B.h,B.R,0,m,m,m,m,m,B.O)
a5=n.ay
a5=a5==null?D.dJG:A.bCp(n.bHM(a5),new A.F("passo-"+a5,x))
return new A.c_(B.aP,m,m,new A.ac(a4,1/0,new A.aO(B.U,m,B.a1,B.r,A.a([s,new A.hQ(a5,B.hE,B.jp,B.aN,B4.lU,new C.c1P(),new C.c1H(),m)],a7),m),D.f0E),m)}}
var z=a.updateTypes(["A(fX)","~()","a_Q()","fX()","tr(E)","QX(E,c8<S>,c8<S>)","Em(E)","a9<rx?>(tx)","hE(E)","c(P?)","U<c,@>(fX)"])
C.drW.prototype={
$0(){var x,w,v,u=this.a,t=J.R(u),s=H.dg(t.h(u,"disciplina")),r=H.dg(t.h(u,"assunto")),q=t.h(u,"tema_central"),p=H.dg(q==null?t.h(u,"tema"):q),o=r.length!==0?r:p,n=H.dg(t.h(u,"banca"))
q=[t.h(u,"cargo"),t.h(u,"nivel"),t.h(u,"orgao"),t.h(u,"prova")]
x=new A.a8(q,H.dwW(),A.a0(q).i("a8<1,c>")).a3(0," ")
for(w=0,v=0;v<4;++v)if(L.dHc(x,D.DR[v]))w=(w|B.m.a21(1,v))>>>0
u=t.h(u,"ano")
u=typeof u=="number"?B.l.a9(u):A.bg(H.dg(u),null)
return new C.a_Q(s,s.toLowerCase(),o,o.toLowerCase(),p.toLowerCase(),n,n.toLowerCase(),u,x.toLowerCase(),w)},
$S:z+2}
C.drX.prototype={
$1(d){var x=this.a
return B.b.k(x.d,d)||B.b.k(x.e,d)},
$S:1}
C.dmj.prototype={
$1(d){return A.c5(d,y.N,y.z)},
$S:49}
C.dmn.prototype={
$1(d){return d.length!==0},
$S:1}
C.dmo.prototype={
$1(d){return B.b.u(d)},
$S:7}
C.dmp.prototype={
$1(d){return d.length!==0},
$S:1}
C.dkV.prototype={
$1(d){return A.n(d.h(0,1))+"."},
$S:14}
C.dk1.prototype={
$2(d,e){var x=this.a,w=x.a
return x.a=A.aa(w,d,e)},
$S:36}
C.cin.prototype={
$1(d){var x=this.a
if(x.c!=null)x.o0()},
$S:5}
C.cfP.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cfQ.prototype={
$1(d){var x=J.R(d),w=x.h(d,"area")
return C.f2(w==null?x.h(d,"disciplina"):w).length!==0},
$S:21}
C.cfR.prototype={
$0(){var x=this.b
x.z=this.c
x.Q=this.a.a},
$S:0}
C.cgg.prototype={
aUT(d,e,f,g){var x=0,w=A.l(g),v,u=2,t=[],s,r,q,p,o
var $async$$1$2=A.h(function(h,i){if(h===1){t.push(i)
x=u}for(;;)switch(x){case 0:u=4
x=7
return A.b(J.dJi(d.$0(),B.eS),$async$$1$2)
case 7:q=i
v=q
x=1
break
u=2
x=6
break
case 4:u=3
o=t.pop()
s=A.a1(o)
r=A.an(o)
v=e
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$$1$2,w)},
$1$2(d,e,f){return this.aUT(d,e,f,f)},
$2(d,e){return this.$1$2(d,e,y.z)},
$S:1505}
C.cfS.prototype={
$0(){var x=0,w=A.l(y.C),v,u=this,t,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:s=u.a.fu("questoes_favoritas_v1")
if(s==null)s=B.u
t=A.cz(s,y.N)
r=J
q=t
x=3
return A.b(Ad.Ft("questao"),$async$$0)
case 3:r.ev(q,e)
v=t
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:580}
C.cfU.prototype={
$0(){var x=0,w=A.l(y.D),v,u=this,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=C
x=3
return A.b(u.a.it("questoes_areas",A.a4(["_nivel",null,"_cargo_id",null],y.N,y.z),y.Q),$async$$0)
case 3:v=t.we(e)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:142}
C.cfV.prototype={
$0(){var x=0,w=A.l(y.T),v,u=this,t,s,r,q,p
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:r=y.z
x=3
return A.b(u.a.KU("questoes_desempenho",r),$async$$0)
case 3:q=e
p=y.f
if(p.b(q))r=A.c5(q,y.N,r)
else{t=y.j.b(q)&&J.ct(q)
s=y.N
r=t?A.c5(p.a(J.f6(q)),s,r):A.I(s,r)}v=new A.V(r,!0)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:1507}
C.cfW.prototype={
$0(){var x=0,w=A.l(y.D),v,u=this,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=C
x=3
return A.b(u.a.a1("questoes_cadernos").ig(0).ac("user_id",u.b).cf(0,"created_at",!1).bR(100),$async$$0)
case 3:v=t.we(e)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:142}
C.cfX.prototype={
$0(){var x=0,w=A.l(y.D),v,u=this,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=C
x=3
return A.b(u.a.a1("questoes_sessoes_historico").ig(0).ac("user_id",u.b).cf(0,"data_ultimo_acesso",!1).bR(30),$async$$0)
case 3:v=t.we(e)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:142}
C.cfY.prototype={
$0(){var x=0,w=A.l(y.D),v,u=this,t,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:s=C
x=3
return A.b(u.b.KU("questoes_desafio_status",y.Q),$async$$0)
case 3:t=s.we(e)
x=4
return A.b(u.a.OF(t),$async$$0)
case 4:v=t
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:142}
C.cfZ.prototype={
$0(){var x=0,w=A.l(y.h),v,u=this,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=3
return A.b(u.a.a1("questoes_lembretes").ig(0).ac("user_id",u.b).f9(),$async$$0)
case 3:t=e
v=t==null?null:A.c5(t,y.N,y.z)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:1508}
C.cg_.prototype={
$0(){var x=0,w=A.l(y.D),v,u=this,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=C
x=3
return A.b(u.a.a1("location_reminders").aI(0,"id,label,address,radius_m,active").ac("user_id",u.b).bR(50),$async$$0)
case 3:v=t.we(e)
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$$0,w)},
$S:142}
C.cg0.prototype={
$1(d){return A.a4(["area",d,"total",0],y.N,y.K)},
$S:1509}
C.cg1.prototype={
$2(d,e){var x=J.R(e),w=x.h(e,"total")
return d+C.jH(w==null?x.h(e,"total_questoes"):w)},
$S:138}
C.cg2.prototype={
$1(d){var x,w
try{x=A.c5(y.f.a(B.X.bz(0,d,null)),y.N,y.z)
return x}catch(w){return A.I(y.N,y.z)}},
$S:1510}
C.cg4.prototype={
$1(d){return J.ct(d)},
$S:21}
C.cg5.prototype={
$1(d){var x=J.R(d),w=x.h(d,"area")
return C.f2(w==null?x.h(d,"disciplina"):w).length!==0},
$S:21}
C.cg6.prototype={
$2(d,e){var x,w,v,u="total_questoes",t="disciplina",s=J.R(e),r=s.h(e,"total")
r=C.jH(r==null?s.h(e,u):r)
w=J.R(d)
v=w.h(d,"total")
x=B.m.ag(r,C.jH(v==null?w.h(d,u):v))
if(!J.z(x,0))s=x
else{r=w.h(d,"area")
r=C.f2(r==null?w.h(d,t):r)
w=s.h(e,"area")
s=B.b.ag(r,C.f2(w==null?s.h(e,t):w))}return s},
$S:300}
C.cg7.prototype={
$0(){var x,w=this,v=w.b,u=w.a
v.w=u.c
x=w.c
if(B.X.bp(x,null)!==B.X.bp(v.z,null))v.z=x
v.Q=u.a
v.as=u.b
v.at=u.d
v.ax=u.e
v.ay=u.f
v.CW=u.r
v.cx=u.w
v.cy=w.d
v.e=!1},
$S:0}
C.cg8.prototype={
$0(){var x=0,w=A.l(y.b),v=this,u,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(A.fS(B.m_,null,y.H),$async$$0)
case 2:t=v.a
x=3
return A.b(t.a1a("APP_PRIME_SESSOES_HISTORICO"),$async$$0)
case 3:u=e
if(t.c!=null&&v.b===t.x&&J.bD(t.ax)&&J.ct(u))t.l(new C.cfE(t,u))
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:27}
C.cfE.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.cg9.prototype={
$0(){return this.a.e=!1},
$S:0}
C.ch2.prototype={
$1(d){return C.f2(J.x(d,"trilha"))},
$S:61}
C.ch3.prototype={
$1(d){var x,w=J.R(d)
if(C.f2(w.h(d,"trilha"))===this.a){x=w.h(d,"desbloqueado")
w=(J.z(x,!0)||C.f2(x).toLowerCase()==="true")&&C.f2(w.h(d,"status"))!=="concluido"}else w=!1
return w},
$S:21}
C.ch0.prototype={
$1(d){return d.gnE()},
$S:z+0}
C.ch1.prototype={
$0(){return this.a},
$S:z+3}
C.cfx.prototype={
$1(d){var x,w,v,u=this,t=J.R(d),s=t.h(d,"sessao_id")
if(C.f2(s==null?t.h(d,"id"):s)!==u.b)return d
x=C.we(t.h(d,"questoes"))
t=u.c
w=new A.Y(x,new C.cfw(t),A.a0(x).i("Y<1>")).gD(0)
s=A.ca(d,y.N,y.z)
s.m(0,"respostas",t)
s.m(0,"idx",u.d)
v=u.e
s.m(0,"dataUltimoAcesso",v)
s.m(0,"data_ultimo_acesso",v)
s.m(0,"concluida",u.f)
s.m(0,"acertos",w)
s.m(0,"respondidas",t.a)
return u.a.a=s},
$S:324}
C.cfw.prototype={
$1(d){var x=J.R(d),w=C.f2(x.h(d,"id")),v=this.a
return v.h(0,w)!=null&&v.h(0,w)===C.f2(x.h(d,"gabarito")).toLowerCase()},
$S:21}
C.cfy.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.chY.prototype={
$0(){return this.a.f=!0},
$S:0}
C.chZ.prototype={
$1(d){return d.gnE()&&this.a.E(0,d.a)},
$S:z+0}
C.ci_.prototype={
$1(d){var x=J.R(d),w=x.h(d,"sessao_id")
return C.f2(w==null?x.h(d,"id"):w)===this.a},
$S:21}
C.ci0.prototype={
$1(d){return C.f2(d).length!==0},
$S:179}
C.ci1.prototype={
$1(d){var x=J.R(d),w=x.h(d,"sessao_id")
return C.f2(w==null?x.h(d,"id"):w)!==this.a},
$S:21}
C.ci2.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.ci3.prototype={
$0(){var x=0,w=A.l(y.b),v=1,u=[],t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$$0=A.h(function(a1,a2){if(a1===1){u.push(a2)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(t.a.yj("APP_PRIME_SESSOES_HISTORICO",t.b),$async$$0)
case 6:v=1
x=5
break
case 3:v=2
d=u.pop()
s=A.a1(d)
r=A.an(d)
x=5
break
case 2:x=1
break
case 5:q=t.a.grZ()
l=q
if(l==null)k=null
else{l=l.gaL().e.a
l=l==null?null:l.r
k=l==null?null:l.a}p=k
x=q!=null&&p!=null?7:8
break
case 7:v=10
l=q.a1("questoes_sessoes_historico")
j=t.d
i=j.h(0,"data_inicio")
h=j.h(0,"data_ultimo_acesso")
g=j.h(0,"filtroAplicado")
f=j.h(0,"questoes")
e=j.h(0,"streak")
if(e==null)e=0
j=j.h(0,"contexto")
if(j==null)j="pratica"
x=13
return A.b(l.hw(A.a4(["sessao_id",t.c,"user_id",p,"data_inicio",i,"data_ultimo_acesso",h,"filtro_aplicado",g,"questoes",f,"respostas",t.e,"idx",t.f,"streak",e,"contexto",j],y.N,y.z),"sessao_id,user_id").aJ(0,B.eS),$async$$0)
case 13:v=1
x=12
break
case 10:v=9
a0=u.pop()
o=A.a1(a0)
n=A.an(a0)
x=12
break
case 9:x=1
break
case 12:case 8:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$$0,w)},
$S:27}
C.ci4.prototype={
$1(d){var x=this,w=x.a
return L.arI(!1,B.o,F.dCV(new C.chX(w,x.f),x.c,null,x.e,x.b,!1,!1,w.a.c,x.d,null),"Quest\xf5es")},
$S:z+4}
C.chX.prototype={
$3(d,e,f){this.a.MO(this.b,d,e,f)},
$S:528}
C.ci5.prototype={
$0(){return this.a.f=!1},
$S:0}
C.chN.prototype={
$0(){var x=0,w=A.l(y.D),v,u=2,t=[],s=this,r,q,p,o,n,m,l
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:u=4
r=A.a([],y.X)
q=0,o=s.b
case 7:if(!(q<4e4)){x=9
break}l=C
x=10
return A.b(o.a1("questoes").aI(0,"disciplina,assunto,tema_central,banca,ano,cargo,nivel,orgao,prova").Uv(0,"id").mC(q,q+1000-1).aJ(0,B.hg),$async$$0)
case 10:p=l.we(e)
J.ev(r,p)
if(J.at(p)<1000){x=9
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
m=t.pop()
s.a.db=null
throw m
x=6
break
case 3:x=2
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$$0,w)},
$S:142}
C.cfs.prototype={
$0(){this.a.QR()
return null},
$S:0}
C.cgs.prototype={
$1(d){var x=this,w=x.a,v=x.b
w.dy.H(0,v)
if(J.ct(d)){w.dx.m(0,v,d)
if(J.bD(x.c)&&J.bD(x.d)&&J.bD(x.e))w.b89()}return d},
$S:324}
C.ch6.prototype={
$3(d,e,f){var x=this.b,w=this.a,v=w.z,u=w.dx.h(0,B.X.bp(A.a([B.u,x==null?B.u:A.a([x],y.s),B.u,B.dH,B.u],y.g),null))
if(u==null)u=B.c_
return new C.QX(x,this.c,u,v,new C.ch5(w),null)},
$C:"$3",
$R:3,
$S:z+5}
C.ch5.prototype={
$5(d,e,f,g,h){return this.a.acG(d,e,f,g,h,!0)},
$C:"$5",
$R:5,
$S:1511}
C.ch7.prototype={
$4(d,e,f,g){var x=y.L
return A.ix(g,new A.b7(A.dr(B.aN,e,null),new A.b2(B.lf,B.M,x),x.i("b7<bw.T>")),null,!0)},
$S:97}
C.chQ.prototype={
$1(d){var x=this,w=null,v=A.q(w,w,B.h,w,w,new A.u(O.dP,w,w,A.p(99),w,w,B.k),w,5,w,E.Z_,w,w,w,44),u=x.b,t=A.al(C.dEV(u),B.cR,w,w,w,44),s=A.d(u,w,w,w,w,w,E.rN,B.K,w,w),r=x.c,q=x.a
return A.cj(!0,new A.B(Af.xV,A.w(A.a([v,t,B.y,s,B.al,A.d(r>0?C.yv(r)+" quest\xf5es \xb7 "+C.yv(x.d)+" respondidas":"Quest\xf5es desta \xe1rea no banco",w,w,w,w,w,B.c3,w,w,w),B.bm,q.aCu(AQ.no,B.cR,"Trilhas","Assuntos em ordem, bolinha, estrelas e porcentagem",new C.chO(q,d,x.e),"questoes-area-trilhas"),B.y,q.aCu(E.a10,B.an,"Filtro","Escolha segmento, assuntos, status e quantidade",new C.chP(q,d,u),"questoes-area-filtro")],y.p),B.j,w,B.d,B.J,0,B.i),w),B.W,!0)},
$S:39}
C.chO.prototype={
$0(){A.ai(this.b,!1).aG(null)
this.a.Mp(this.c)},
$S:0}
C.chP.prototype={
$0(){A.ai(this.b,!1).aG(null)
this.a.HP(this.c)},
$S:0}
C.cfp.prototype={
$0(){return A.a([],y.s)},
$S:589}
C.cfq.prototype={
$2(d,e){return B.m.ag(e.b,d.b)},
$S:1513}
C.cfr.prototype={
$1(d){var x=this,w=x.c
return Q.dQl("trilha_questoes_"+C.S9(w)+"_v1",B.cq,x.a.a,new C.cfo(x.b,w,x.d),"quest\xf5es","Siga as etapas nesta ordem. Acertou tudo, 3 estrelas.","Trilhas \xb7 "+w)},
$S:z+6}
C.cfo.prototype={
$1(d){return this.aUS(d)},
aUS(d){var x=0,w=A.l(y.U),v,u=this,t,s,r,q,p,o,n,m
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:p=u.a
o=u.b
n=A.a([o],y.s)
m=u.c.h(0,d.a)
if(m==null)m=B.u
t=d.d
x=3
return A.b(p.a0Z(new F.mJ("sortear",o,n,m,B.dH,B.u,B.u,B.u,t<20?t:20,!1,!0,!1),"Trilha \xb7 "+o+" \xb7 "+d.b),$async$$1)
case 3:if(J.bD(p.ax)){v=null
x=1
break}s=J.f6(p.ax)
p=J.R(s)
r=p.h(s,"respostas")
q=y.f.b(r)?J.at(r):0
if(q===0){v=null
x=1
break}v=new Q.rx(q,C.jH(p.h(s,"acertos")))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$$1,w)},
$S:z+7}
C.chk.prototype={
$4$cor(d,e,f,g){var x=null,w=y.p
return A.Z(A.au(!1,x,!0,new A.B(B.kQ,A.w(A.a([A.K(A.a([new A.bQ(1,B.am,A.dF(B.x,A.d(d,x,1,x,x,x,E.auo,x,x,x),B.h,B.b4),x),S.Nf],w),B.j,x,B.ak,B.e,0,x,x),A.dF(B.x,A.d(e,x,1,x,x,x,A.ad(x,x,g,x,x,x,x,x,x,x,x,18,x,x,B.a4,x,x,!0,x,x,x,x,x,x,x,x),x,x,x),B.h,B.b4)],w),B.j,x,B.d,B.e,0,B.i),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,f,x,x,x,x,x,x,x),1)},
$3(d,e,f){return this.$4$cor(d,e,f,B.f)},
$S:1514}
C.chg.prototype={
$3(d,e,f){return B.bg},
$S:69}
C.chh.prototype={
$0(){var x=this.a
return x.l(new C.chb(x))},
$S:0}
C.chb.prototype={
$0(){return this.a.d=4},
$S:0}
C.chi.prototype={
$0(){var x=this.a
return x.l(new C.cha(x))},
$S:0}
C.cha.prototype={
$0(){return this.a.d=3},
$S:0}
C.chj.prototype={
$0(){var x=this.a
return x.l(new C.ch9(x))},
$S:0}
C.ch9.prototype={
$0(){return this.a.d=3},
$S:0}
C.cfz.prototype={
$0(){return this.a.aDd(this.b)},
$S:0}
C.chu.prototype={
$0(){return this.a.bDU()},
$S:0}
C.chv.prototype={
$0(){var x=this.a
return x.l(new C.cht(x))},
$S:0}
C.cht.prototype={
$0(){return this.a.d=4},
$S:0}
C.chw.prototype={
$0(){var x=this.a
return x.l(new C.chs(x))},
$S:0}
C.chs.prototype={
$0(){return this.a.d=1},
$S:0}
C.chx.prototype={
$0(){return this.a.a0Z(R.Ml,"Revis\xe3o de erros")},
$S:0}
C.chy.prototype={
$0(){var x=this.a
return x.l(new C.chr(x))},
$S:0}
C.chr.prototype={
$0(){return this.a.d=3},
$S:0}
C.chz.prototype={
$0(){return this.a.aDd(this.b)},
$S:0}
C.cgr.prototype={
$1(d){var x=null,w=A.d(this.a,x,x,x,x,x,x,x,x,x),v=A.d(this.b,x,x,x,x,x,x,x,x,x)
return A5.ne(A.a([A.dx(Ax.mF,x,x,x,new C.cgp(d),x,x),A.cr(A.d(this.c,x,x,x,x,x,x,x,x,x),x,new C.cgq(d),x)],y.p),x,v,x,x,w)},
$S:z+8}
C.cgp.prototype={
$0(){A.ai(this.a,!1).aG(!1)
return null},
$S:0}
C.cgq.prototype={
$0(){A.ai(this.a,!1).aG(!0)
return null},
$S:0}
C.ci8.prototype={
$1(d){var x,w,v,u
try{x=A.c5(y.f.a(B.X.bz(0,d,null)),y.N,y.z)
if(C.f2(J.x(x,"id"))!==this.a){w=this.b
v=J.R(w)
w=C.f2(J.x(x,"nome"))===C.f2(v.h(w,"nome"))&&B.X.bp(J.x(x,"filtros"),null)===B.X.bp(v.h(w,"filtros"),null)}else w=!0
return w}catch(u){return!1}},
$S:1}
C.ci9.prototype={
$0(){var x=this.a,w=J.cm(x.at,new C.ci7(this.b,this.c))
w=A.G(w,w.$ti.i("M.E"))
return x.at=w},
$S:0}
C.ci7.prototype={
$1(d){var x,w=J.R(d),v=this.a
if(!(C.f2(w.h(d,"id"))===v&&v.length!==0)){v=this.b
x=J.R(v)
w=!(C.f2(w.h(d,"nome"))===C.f2(x.h(v,"nome"))&&B.X.bp(w.h(d,"filtros"),null)===B.X.bp(x.h(v,"filtros"),null))}else w=!1
return w},
$S:21}
C.cfA.prototype={
$0(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:o=r.b
if(B.b.u(o.a.a).length===0){x=1
break}p=r.a
if(p.r){x=1
break}p.r=!0
u=3
x=6
return A.b(p.blT(),$async$$0)
case 6:q=e
x=q!=null?7:8
break
case 7:x=9
return A.b(p.Gk(B.b.u(o.a.a),"Caderno personalizado","#8B5CF6",q),$async$$0)
case 9:o.cA(0,B.ch)
case 8:s.push(5)
x=4
break
case 3:s=[2]
case 4:u=2
p.r=!1
x=s.pop()
break
case 5:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$$0,w)},
$S:4}
C.cfB.prototype={
$0(){var x=this.b.a
return this.a.Gk(x[0],x[1],x[2],x[3])},
$S:0}
C.cfD.prototype={
$0(){return this.a.yo(this.b)},
$S:0}
C.cfC.prototype={
$0(){var x=this.b,w=J.R(x)
return this.a.a0Z(C.dU9(w.h(x,"filtros")),C.f2(w.h(x,"nome")))},
$S:0}
C.cgO.prototype={
$1(d){var x,w=J.R(d)
if(C.f2(w.h(d,"trilha"))===this.a){x=w.h(d,"desbloqueado")
w=(J.z(x,!0)||C.f2(x).toLowerCase()==="true")&&C.f2(w.h(d,"status"))!=="concluido"}else w=!1
return w},
$S:21}
C.cgP.prototype={
$1(d){return C.f2(J.x(d,"status"))==="concluido"},
$S:21}
C.cgQ.prototype={
$1(d){return C.f2(J.x(d,"trilha"))===this.a.ch},
$S:21}
C.cgR.prototype={
$1(d){return new A.V(d.a,d.b)},
$S:1515}
C.cgS.prototype={
$1(d){var x=this.a
return x.l(new C.cgN(x,this.b))},
$S:6}
C.cgN.prototype={
$0(){return this.a.ch=this.b.a},
$S:0}
C.cgT.prototype={
$0(){var x=this.b,w=J.R(x),v=C.f2(w.h(x,"area")).length===0?null:C.f2(w.h(x,"area"))
return this.a.a0Z(new F.mJ("sortear",v,B.u,B.u,B.dH,B.u,B.u,B.u,B.m.Z(C.jH(w.h(x,"meta_diaria"))-C.jH(w.h(x,"respondidas_hoje")),1,50),!1,!0,!1),C.f2(w.h(x,"titulo")))},
$S:0}
C.cgU.prototype={
$2(d,e){return B.m.ag(C.jH(J.x(e,"total")),C.jH(J.x(d,"total")))},
$S:300}
C.cia.prototype={
$1(d){var x=J.R(d),w=x.h(d,"sessao_id")
return C.f2(w==null?x.h(d,"id"):w)!==this.a},
$S:21}
C.cib.prototype={
$0(){return this.a.ax=this.b},
$S:0}
C.chp.prototype={
$1(d){var x,w,v,u,t,s,r="respostas",q=null,p="filtroAplicado",o="filtro_aplicado",n=this.b,m=J.R(n),l=C.we(m.h(n,"questoes")),k=y.f,j=k.b(m.h(n,r))?A.c5(k.a(m.h(n,r)),y.N,y.z):B.c_,i=j.gD(j),h=new A.Y(l,new C.chm(j),A.a0(l).i("Y<1>")).gD(0)
k=m.h(n,"concluida")
if(!(J.z(k,!0)||C.f2(k).toLowerCase()==="true")){k=l.length
x=k!==0&&i>=k}else x=!0
k=m.h(n,"dataUltimoAcesso")
k=A.eX(C.f2(k==null?m.h(n,"data_ultimo_acesso"):k))
w=k==null?q:k.iv()
v=w==null?"":B.b.aR(B.m.n(A.ea(w)),2,"0")+"/"+B.b.aR(B.m.n(A.da(w)),2,"0")+" "+B.b.aR(B.m.n(A.jS(w)),2,"0")+":"+B.b.aR(B.m.n(A.lK(w)),2,"0")
k=A.p(20)
u=m.h(n,p)
if(C.f2(u==null?m.h(n,o):u).length===0)m="Sess\xe3o de quest\xf5es"
else{u=m.h(n,p)
m=C.f2(u==null?m.h(n,o):u)}m=A.d(m,q,q,q,q,q,I.hX,q,q,q)
u=x?"Conclu\xedda":"Continuar"
t=l.length
s=v.length===0?"":" \xb7 "+v
s=A.d(u+" \xb7 "+i+" de "+t+" respondidas \xb7 "+h+" acertos"+s,q,q,q,q,q,q,q,q,q)
u=this.a
return new A.B(K.bp,A.hw(!1,q,q,q,!0,q,q,q,!0,q,q,q,q,q,q,q,q,new C.chn(u,l,n,j),!1,q,q,new A.bh(k,B.bh),q,q,s,B.w,m,A.K(A.a([A.al(x?D.bm7:B.dv,B.bU,q,q,q,q),A.aW(q,q,q,q,Ab.yn,q,q,new C.cho(u,n),q,q,q,"Excluir sess\xe3o",q)],y.p),B.j,q,B.d,B.J,0,q,q),q),q)},
$S:139}
C.chm.prototype={
$1(d){var x=J.R(d)
return C.f2(this.a.h(0,C.f2(x.h(d,"id")))).toLowerCase()===C.f2(x.h(d,"gabarito")).toLowerCase()},
$S:21}
C.cho.prototype={
$0(){return this.a.HV(this.b)},
$S:0}
C.chn.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o=this,n=o.b
n=new A.a8(n,L.aoM(),A.a0(n).i("a8<1,fX>")).bC(0,new C.chl())
x=A.G(n,n.$ti.i("M.E"))
if(x.length===0)return
n=o.c
w=J.R(n)
v=C.dU9(w.h(n,"filtro"))
u=w.h(n,"filtroAplicado")
u=C.f2(u==null?w.h(n,"filtro_aplicado"):u)
t=w.h(n,"sessao_id")
t=C.f2(t==null?w.h(n,"id"):t)
s=y.N
s=A.I(s,s)
for(r=o.d,r=r.gbP(r),r=r.gR(r);r.q();){q=r.gC(r)
p=B.b.u(q.a)
q=q.b
q=q==null?null:B.b.u(J.a7(q))
if(q==null)q=""
s.m(0,p,q.toLowerCase())}o.a.ye(v,C.jH(w.h(n,"idx")),x,s,u,t)},
$S:0}
C.chl.prototype={
$1(d){return d.gnE()},
$S:z+0}
C.chK.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o=null,n=A.p(20),m=this.a,l=m.b
n=B3.Io(o,o,o,new C.chE(m,e),new A.bh(n,B.bh),A.d("Todos os dias selecionados \xe0s "+l,o,o,o,o,o,o,o,o,o),B.w,D.e7Z,m.a)
l=A.hw(!1,o,o,o,!0,o,o,o,!0,o,o,As.a1U,o,o,o,o,o,new C.chF(m,d,e),!1,o,o,new A.bh(A.p(20),B.bh),o,o,o,B.w,At.avx,A.d(l,o,o,o,o,o,E.pu,o,o,o),o)
x=y.p
w=A.a([],x)
for(v=0;v<7;++v){u=D.cri[v]
w.push(Ar.dLM(o,o,A.d(u.b,o,o,o,o,o,o,o,o,o),o,new C.chG(m,e,u),m.c.k(0,u.a),o,o,o))}w=A.cs(B.aA,w,B.aM,o,0,8)
t=A.a([],x)
for(v=0;v<4;++v){s=D.bXI[v]
t.push(A8.jw(o,o,o,A.d(""+s+" quest\xf5es",o,o,o,o,o,o,o,o,o),o,o,new C.chH(m,e,s),m.d===s,B.o,o,o,o))}r=this.b
m=A.a([D.e7d,D.efp,A4.bH,n,B.ag,l,B.L,D.ebi,B.N,w,B.L,D.eiQ,B.N,A.cs(B.aA,t,B.aM,o,0,8),B.aG,A.cr(D.ebG,o,new C.chI(m,r,d),o)],x)
if(J.ct(r.cx)){n=A.a([B.bm,D.e7j],x)
for(l=J.aj(r.cx);l.q();){x=l.gC(l)
w=J.R(x)
t=w.h(x,"label")
t=t==null?o:B.b.u(J.a7(t))
t=A.d(t==null?"":t,o,o,o,o,o,o,o,o,o)
q=w.h(x,"address")
q=q==null?o:B.b.u(J.a7(q))
q=A.d(q==null?"":q,o,o,o,o,o,o,o,o,o)
w=w.h(x,"active")
p=J.ft(w)
if(!p.t(w,!0)){w=w==null?o:B.b.u(p.n(w))
if(w==null)w=""
w=w.toLowerCase()==="true"}else w=!0
n.push(A.hw(!1,o,o,o,!0,o,o,o,!0,o,o,Au.a24,o,o,o,o,o,o,!1,o,o,o,o,o,q,o,t,new A.Y6(w,new C.chJ(r,x),o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.TS,!1,B.E,o,o,o,o,!1,o),o))}B.c.v(m,n)}return A.bv(!0,o,m,o,o,o,o,o,B.C,!1)},
$S:328}
C.chE.prototype={
$1(d){return this.b.$1(new C.chD(this.a,d))},
$S:6}
C.chD.prototype={
$0(){return this.a.a=this.b},
$S:0}
C.chF.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:s=v.a
r=s.b.split(":")
q=A.bg(B.c.gP(r),null)
if(q==null)q=19
u=A.bg(B.c.gal(r),null)
if(u==null)u=0
x=2
return A.b(A3.La(v.b,new A3.dZ(q,u)),$async$$0)
case 2:t=e
if(t!=null)v.c.$1(new C.chC(s,t))
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:4}
C.chC.prototype={
$0(){var x=this.b
return this.a.b=B.b.aR(B.m.n(x.a),2,"0")+":"+B.b.aR(B.m.n(x.b),2,"0")},
$S:0}
C.chG.prototype={
$1(d){return this.b.$1(new C.chB(this.a,d,this.c))},
$S:6}
C.chB.prototype={
$0(){var x=this.a.c,w=this.c.a
return this.b?x.E(0,w):x.H(0,w)},
$S:0}
C.chH.prototype={
$1(d){return this.b.$1(new C.chA(this.a,this.c))},
$S:6}
C.chA.prototype={
$0(){return this.a.d=this.b},
$S:0}
C.chI.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:u=v.b
t=v.a
s=t.a
r=t.b
q=t.c
q=A.G(q,A.N(q).c)
B.c.eL(q)
x=2
return A.b(u.Cb(s,r,q,t.d),$async$$0)
case 2:if(u.c!=null)v.c.X(y.q).f.ap(D.dKB)
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:4}
C.chJ.prototype={
$1(d){return this.aUU(d)},
aUU(d){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p,o,n,m
var $async$$1=A.h(function(e,f){if(e===1){u.push(f)
x=v}for(;;)switch(x){case 0:o=t.a
n=o.grZ()
x=n!=null?2:3
break
case 2:v=5
q=y.z
x=8
return A.b(n.a1("location_reminders").di(0,A.a4(["active",d],q,q)).ac("id",J.x(t.b,"id")),$async$$1)
case 8:v=1
x=7
break
case 5:v=4
m=u.pop()
s=A.a1(m)
r=A.an(m)
x=7
break
case 4:x=1
break
case 7:case 3:o.o0()
return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$$1,w)},
$S:1516}
C.cim.prototype={
$0(){var x=this.a
return x.d===0?A.ai(this.b,!1).e1():x.l(new C.cik(x))},
$S:0}
C.cik.prototype={
$0(){return this.a.d=0},
$S:0}
C.c1v.prototype={
$1(d){return!B.b.S(d,"__")},
$S:1}
C.c0m.prototype={
$0(){return this.a.cx=!0},
$S:0}
C.c0n.prototype={
$0(){var x,w=this.b
if(J.ct(w)){x=this.a
x.ch=w
x.CW=!0}this.a.cx=!1},
$S:0}
C.c0D.prototype={
$1(d){return d},
$S:60}
C.c0E.prototype={
$0(){var x,w=this.a,v=y.s
w.d=A.a([],v)
x=w.a.c
w.e=x==null?A.a([],v):A.a([x],v)
w.f=A.a([],v)
w.r=A.a([],v)
w.w=A.a([],v)
w.x=A.a([],y.t)
w.ax=!1
w.y=20
w.Q=w.z=!1
w.as=!0
w.at=!1
w.ay=null},
$S:0}
C.c0l.prototype={
$0(){return this.a.ay=this.b},
$S:0}
C.c0N.prototype={
$0(){var x,w=null,v="Escolha o segmento primeiro.",u="Escolha o status primeiro.",t=this.a
switch(this.b){case"disciplinas":x=v
break
case"assuntos":x=t.a.c!=null?v:"Escolha as disciplinas primeiro."
break
case"status":x="Escolha os assuntos primeiro."
break
case"banca":x=u
break
case"ano":x="Escolha a banca primeiro."
break
case"quantidade":x=t.gly()?u:"Escolha o ano primeiro."
break
default:x="Preencha o passo anterior primeiro."
break}t.c.X(y.q).f.ap(A.c6(w,w,w,w,w,B.r,w,A.d(x,w,w,w,w,w,w,w,w,w),w,B.a3,w,w,w,w,w,w,w,w,w,w))
return w},
$S:0}
C.c0F.prototype={
$1(d){return d.b},
$S:1517}
C.c0G.prototype={
$1(d){var x=J.R(d),w=x.h(d,"area")
return C.f2(w==null?x.h(d,"disciplina"):w)},
$S:61}
C.c0H.prototype={
$1(d){return d.length!==0},
$S:1}
C.c0I.prototype={
$2(d,e){var x=this.a,w=x.h(0,e)
if(w==null)w=0
x=x.h(0,d)
return B.m.ag(w,x==null?0:x)},
$S:81}
C.c0J.prototype={
$2(d,e){var x=this.a,w=x.h(0,e)
w.toString
x=x.h(0,d)
x.toString
return B.m.ag(w,x)},
$S:81}
C.c0K.prototype={
$1(d){return d.a[1]},
$S:1518}
C.c0L.prototype={
$2(d,e){var x=this.a,w=x.h(0,e)
w.toString
x=x.h(0,d)
x.toString
return B.m.ag(w,x)},
$S:81}
C.c0M.prototype={
$2(d,e){var x,w=A.bg(e,null)
if(w==null)w=0
x=A.bg(d,null)
return B.m.ag(w,x==null?0:x)},
$S:81}
C.c1p.prototype={
$1(d){return B.c.f1(D.uX,new C.c1n(d),new C.c1o(d)).b},
$S:7}
C.c1n.prototype={
$1(d){return d.a===this.a},
$S:148}
C.c1o.prototype={
$0(){var x=this.a
return new A.aH(x,x,"")},
$S:193}
C.c1q.prototype={
$1(d){return d==="__todas__"?"Todas as disciplinas":d},
$S:7}
C.c1r.prototype={
$1(d){return d==="__todos__"?"Todos os assuntos":B.b.u(B.c.gP(d.split(" > ")))},
$S:7}
C.c1s.prototype={
$1(d){return d==="__todos__"?"Todos os status":B.c.f1(D.EP,new C.c1l(d),new C.c1m(d)).a[1]},
$S:7}
C.c1l.prototype={
$1(d){return d.a[0]===this.a},
$S:162}
C.c1m.prototype={
$0(){var x=this.a
return new A.d5([x,x,"",""])},
$S:337}
C.c1t.prototype={
$1(d){return d==="__todas__"?"Todas as bancas":d},
$S:7}
C.c1u.prototype={
$1(d){return""+d},
$S:31}
C.c0A.prototype={
$1(d){return d.b===B.c.gP(this.a)},
$S:148}
C.c0B.prototype={
$0(){var x=this.a
return new A.aH(B.c.gP(x),B.c.gP(x),"")},
$S:193}
C.c0C.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this
switch(k.b){case"segmento":x=k.c
w=A.a0(x).i("a8<1,c>")
v=A.ce(new A.a8(x,new C.c0s(),w),0,A.cS(1,"count",y.S),w.i("as.E")).bu(0)
x=k.a
w=x.d
w===$&&A.f()
if(!x.Hi(w,v)){x.d=v
w=x.a.c
u=y.s
x.e=w==null?A.a([],u):A.a([w],u)
x.f=A.a([],u)
x.r=A.a([],u)
x.w=A.a([],u)
x.x=A.a([],y.t)
x.at=x.Q=x.ax=!1}break
case"disciplinas":x=k.c
w=A.a0(x).i("a8<1,c>")
v=A.G(new A.a8(x,new C.c0t(),w),w.i("as.E"))
x=k.a
w=x.e
w===$&&A.f()
if(!x.Hi(w,v)){x.e=v
w=y.s
x.f=A.a([],w)
x.r=A.a([],w)
x.w=A.a([],w)
x.x=A.a([],y.t)
x.at=x.Q=x.ax=!1}break
case"assuntos":x=k.a
t=x.p0("assuntos")
w=k.c
u=y.s
if(B.c.k(w,"Todos os assuntos"))v=A.a(["__todos__"],u)
else{s=A.a([],u)
for(r=w.length,q=0;p=w.length,q<p;w.length===r||(0,A.J)(w),++q){o=w[q]
B.c.v(s,J.cm(t.gbT(t),new C.c0u(o)))}for(q=0;q<w.length;w.length===p||(0,A.J)(w),++q){o=w[q]
if(!J.iI(t.gbT(t),new C.c0v(o)))s.push(o)}v=s}w=x.f
w===$&&A.f()
if(!x.Hi(w,v)){x.f=v
x.r=A.a([],u)
x.w=A.a([],u)
x.x=A.a([],y.t)
x.at=x.Q=x.ax=!1}break
case"status":x=k.c
if(B.c.k(x,"Todos os status"))v=A.a(["__todos__"],y.s)
else{w=A.a0(x).i("a8<1,c>")
v=A.G(new A.a8(x,new C.c0w(),w),w.i("as.E"))}x=k.a
w=x.r
w===$&&A.f()
if(!x.Hi(w,v)){x.r=v
x.at=x.Q=!1}break
case"banca":x=k.c
w=A.a0(x).i("a8<1,c>")
v=A.G(new A.a8(x,new C.c0x(),w),w.i("as.E"))
x=k.a
w=x.w
w===$&&A.f()
if(!x.Hi(w,v)){x.w=v
x.x=A.a([],y.t)
x.at=x.Q=x.ax=!1}break
case"ano":x=k.c
if(B.c.k(x,"Todos os anos"))v=A.a([],y.t)
else{w=y.Y
v=A.G(new A.e_(new A.a8(x,A.ds5(),A.a0(x).i("a8<1,t?>")),w),w.i("M.E"))}x=k.a
w=x.ax
w===$&&A.f()
if(w){w=x.x
w===$&&A.f()
u=A.a0(w).i("a8<1,c>")
w=A.G(new A.a8(w,new C.c0y(),u),u.i("as.E"))
u=A.a0(v).i("a8<1,c>")
u=A.G(new A.a8(v,new C.c0z(),u),u.i("as.E"))
n=x.Hi(w,u)}else n=!1
if(!n){x.x=v
x.ax=!0
x.at=x.Q=!1}break
case"quantidade":x=k.c
m=B.c.gP(x)==="Todas"
if(m)l=100
else{x=B.c.gP(x)
w=A.W("\\D",!0,!1,!1,!1)
x=A.bg(A.aa(x,w,""),null)
l=x==null?20:x}x=k.a
w=x.Q
w===$&&A.f()
u=!0
if(w){w=x.y
w===$&&A.f()
if(w===l){w=x.z
w===$&&A.f()
w=w!==m}else w=u}else w=u
if(w){x.y=l
x.z=m
x.Q=!0
x.at=!1}break}k.a.ay=null},
$S:0}
C.c0s.prototype={
$1(d){return B.c.f1(D.uX,new C.c0q(d),new C.c0r(d)).a},
$S:7}
C.c0q.prototype={
$1(d){return d.b===this.a},
$S:148}
C.c0r.prototype={
$0(){var x=this.a
return new A.aH(x,x,"")},
$S:193}
C.c0t.prototype={
$1(d){return d==="Todas as disciplinas"?"__todas__":d},
$S:7}
C.c0u.prototype={
$1(d){return B.b.u(B.c.gP(d.split(" > ")))===this.a},
$S:1}
C.c0v.prototype={
$1(d){return B.b.u(B.c.gP(d.split(" > ")))===this.a},
$S:1}
C.c0w.prototype={
$1(d){return B.c.f1(D.EP,new C.c0o(d),new C.c0p(d)).a[0]},
$S:7}
C.c0o.prototype={
$1(d){return d.a[1]===this.a},
$S:162}
C.c0p.prototype={
$0(){var x=this.a
return new A.d5([x,x,"",""])},
$S:337}
C.c0x.prototype={
$1(d){return d==="Todas as bancas"?"__todas__":d},
$S:7}
C.c0y.prototype={
$1(d){return""+d},
$S:31}
C.c0z.prototype={
$1(d){return""+d},
$S:31}
C.c1b.prototype={
$1(d){return B.b.u(B.c.gP(d.a.split(" > ")))===this.a},
$S:590}
C.c1c.prototype={
$2(d,e){return d+e.b},
$S:1522}
C.c1d.prototype={
$2(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h=j.a,g=B.b.u(h.b).toLowerCase(),f=j.c
if(g.length===0)x=f
else{w=A.a0(f).i("Y<1>")
x=A.G(new A.Y(f,new C.c0W(g),w),w.i("M.E"))}w=j.b
v=j.d
u=new C.c1k(w,v,j.e)
t=new C.c1h(u)
s=new C.c1e(h,w,t,e,v,j.f)
u=new C.c1j(h,w,new C.c1g(w,v,f),u,t,v,s)
r=new C.c1f(v)
q=w.p0("disciplinas")
q=q.gbP(q)
p=q.er(q,new C.c0X()).bu(0)
q=h.a
if(q.length===0)o="Escolha uma op\xe7\xe3o"
else o=B.c.aT(q,t)?"Op\xe7\xe3o sem quest\xf5es nesta combina\xe7\xe3o":"Confirmar ("+h.a.length+")"
q=A.aW(i,i,i,i,A6.yo,i,i,new C.c0Y(w),i,i,A.fA(i,B.aH,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),"Voltar",i)
n=j.r
m=n.h(0,v)
l=y.p
m=A.a([new A.B(D.b1O,A.K(A.a([q,B.ai,A.Z(A.d(m==null?"Filtro":m,D.f1w,1,B.v,i,i,D.atK,i,i,i),1),A.dx(D.avr,i,i,i,new C.c0Z(h,w,e,v),i,i)],l),B.j,i,B.d,B.e,0,i,i),i)],l)
q=v==="disciplinas"
if(q&&w.gly())m.push(r.$2(Aw.hI,p.length===1?"Hoje s\xf3 "+B.c.gP(p).a+" tem quest\xf5es conceituais no banco: "+C.yv(B.c.gP(p).b)+". As outras mat\xe9rias ainda n\xe3o t\xeam conceituais gravadas, por isso n\xe3o aparecem aqui.":"Mostrando somente as mat\xe9rias que t\xeam quest\xf5es conceituais gravadas no banco."))
k=v==="status"
if(k)m.push(r.$2(AX.yb,"Escolha o status que quiser. Toque em outro status para trocar. Favoritas pode combinar com o status escolhido."))
if(q||v==="assuntos"||v==="banca"){r=n.h(0,v).toLowerCase()
m.push(new A.B(Ac.oC,A.cU(i,B.u,!1,i,!0,B.r,i,A.cX(),i,i,i,i,i,i,2,A.ef(i,new A.cd(4,A.p(16),B.bh),i,i,i,i,i,i,!0,i,i,i,i,i,i,B.w,!0,i,i,i,i,i,i,i,i,i,i,i,i,i,i,"Buscar "+r,i,i,i,i,i,i,i,i,i,i,!0,!0,!1,i,Az.l1,i,i,i,i,i,i,i,i,i,i,i,i,i),B.E,!0,i,i,!0,i,!1,i,B.aL,i,i,i,i,i,i,i,i,i,1,i,i,!1,"\u2022",i,new C.c1_(h,e),i,i,i,!1,i,i,!1,i,!0,i,B.aq,i,i,i,i,i,i,i,i,i,i,i,i,!0,B.ah,i,B.aU,i,i,i,i),i))}if(k)u=new C.c1i(u).$0()
else{r=x.length
if(r===0){u=A.a([D.bnZ,B.y,D.e5k],l)
r=B.b.u(h.b)
if(r.length!==0)B.c.v(u,A.a([B.L,A.hz(A.d("Usar \u201c"+r+"\u201d",i,i,i,i,i,i,i,i,i),i,new C.c10(h,s),i)],l))
u=new A.B(B.cj,A.w(u,B.j,i,B.ak,B.e,0,B.i),i)}else u=A.lG(!1,180,i,new C.c11(u,x),r,i,i,i,D.ZM,i,i,B.C,!1)}m.push(A.Z(u,1))
u=A.bW(B.cq,i,i,i,i,i,i,i,i,i,new A.bh(A.p(16),B.z),i,i,i)
s=h.a
h=s.length===0||B.c.aT(s,t)?i:new C.c12(h,w,v)
m.push(new A.B(D.b1B,new A.ac(1/0,54,A.cr(new A.hQ(A.d(o,new A.F(o,y.O),i,i,i,i,P.ls,i,i,i),B.kK,i,B.aJ,B.aJ,new C.c13(),A.k_(),i),D.f_I,h,u),i),i))
return A.aR(!1,B.D,!0,i,A.cj(!0,A.w(m,B.j,i,B.d,B.e,0,B.i),B.W,!0),B.h,B.R,0,i,i,i,i,i,B.O)},
$S:1523}
C.c0W.prototype={
$1(d){return B.b.k(d.toLowerCase(),this.a)},
$S:1}
C.c1k.prototype={
$1(d){var x=this,w=x.b
if(w==="status"||w==="quantidade")return null
if(!x.a.CW)return null
if(D.QV.k(0,d)){w=x.c
return J.nN(w.gel(w),0,new C.c1a())}w=x.c.h(0,d)
return w==null?0:w},
$S:1524}
C.c1a.prototype={
$2(d,e){return d+e},
$S:46}
C.c1h.prototype={
$1(d){return J.z(this.a.$1(d),0)},
$S:1}
C.c1e.prototype={
$1(d){var x=this
if(x.c.$1(d))return
x.d.$1(new C.c0V(x.a,x.b,x.e,d,x.f))},
$S:2}
C.c0V.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p="Favoritas",o=q.c
if(o==="status"){x=q.d
if(x==="Todos os status"){w=q.a
w.a=A.a([x],y.s)
x=w}else if(x==="Favoritas"){w=q.a
v=w.a
u=A.a0(v).i("Y<1>")
t=A.G(new A.Y(v,new C.c0R(),u),u.i("M.E"))
if(B.c.k(t,x)){v=A.a0(t).i("Y<1>")
s=A.G(new A.Y(t,new C.c0S(x),v),v.i("M.E"))}else{v=A.G(t,y.N)
v.push(x)
s=v}w.a=s
x=w}else{x=A.a([x],y.s)
w=q.a
if(B.c.k(w.a,p))x.push(p)
w.a=x
x=w}}else if(q.e){x=q.a
x.a=A.a([q.d],y.s)}else{x=q.d
if(D.QV.k(0,x)){w=q.a
w.a=A.a([x],y.s)
x=w}else{w=q.a
v=B.c.k(w.a,x)
u=w.a
r=A.a0(u)
if(v){v=r.i("Y<1>")
s=A.G(new A.Y(u,new C.c0T(x),v),v.i("M.E"))
w.a=s}else{v=A.G(new A.Y(u,new C.c0U(),r.i("Y<1>")),y.N)
v.push(x)
w.a=v}x=w}}q.b.db.m(0,o,x.a)},
$S:0}
C.c0R.prototype={
$1(d){return d!=="Todos os status"},
$S:1}
C.c0S.prototype={
$1(d){return d!==this.a},
$S:1}
C.c0T.prototype={
$1(d){return d!==this.a},
$S:1}
C.c0U.prototype={
$1(d){return!D.QV.k(0,d)},
$S:1}
C.c1g.prototype={
$1(d){var x=this.b
if(x==="segmento")return B.c.f1(D.uX,new C.c14(d),new C.c15(d)).c
if(x==="status"){if(d==="Todos os status")return"Mistura quest\xf5es novas e j\xe1 respondidas."
return B.c.f1(D.EP,new C.c16(d),new C.c17(d)).a[2]}if(x==="disciplinas"&&this.a.gly()&&this.c.length===1)return"\xdanica mat\xe9ria com conceituais no banco hoje."
return""},
$S:7}
C.c14.prototype={
$1(d){return d.b===this.a},
$S:148}
C.c15.prototype={
$0(){return new A.aH("",this.a,"")},
$S:193}
C.c16.prototype={
$1(d){return d.a[1]===this.a},
$S:162}
C.c17.prototype={
$0(){return new A.d5(["",this.a,"",""])},
$S:337}
C.c1j.prototype={
$1(d){var x,w=this,v=null,u=B.c.k(w.a.a,d),t=w.c.$1(d),s=w.d.$1(d),r=w.e.$1(d),q=w.f,p=q==="status",o=p&&d==="N\xe3o resolvi",n=u?1.01:1,m=A.p(16),l=u?B.cq:B.a2,k=u?1.4:1,j=u?B.cq.j(0.13):B.w,i=u?B.e0:Aj.ye,h=u?B.cq:B.a8
h=A.al(i,h,new A.F(u,y.x),v,v,v)
i=y.p
x=A.a([new A.bQ(1,B.am,A.d(d,v,v,v,v,v,B.lp,v,v,v),v)],i)
if(o)B.c.v(x,A.a([B.Q,A.q(v,D.eiD,B.h,v,v,new A.u(B.cq.j(0.16),v,v,A.p(99),v,v,B.k),v,v,v,v,A7.hi,v,v,v)],i))
i=A.K(x,B.j,v,B.d,B.e,0,v,v)
if(r)x=A.d(q==="segmento"&&w.b.a.c!=null?"Sem quest\xf5es de "+A.n(w.b.a.c)+" neste segmento.":"Sem quest\xf5es nesta combina\xe7\xe3o.",v,v,v,v,v,B.c3,v,v,v)
else x=t.length===0?v:A.d(t,v,v,v,v,v,B.c3,v,v,v)
if(s!=null)q=A.d(C.yv(s),v,v,v,v,v,D.dQw,v,v,v)
else q=p||q==="quantidade"?v:D.dJg
p=r?v:new C.c18(w.r,d)
return new A.B(B.bY,A.a2O(B.x,A.hw(!1,v,v,v,!r,v,v,v,!0,v,new A.F("filtro-questoes-opcao-"+d,y.O),new A.hQ(h,B.kK,v,B.aJ,B.aJ,new C.c19(),A.k_(),v),v,v,v,v,v,p,!1,v,v,new A.bh(m,new A.ar(l,k,B.A,-1)),v,v,x,j,i,q,v),B.aN,B.kK,v,n),v)},
$S:98}
C.c19.prototype={
$2(d,e){return A.vH(B.x,new A.ei(e,!1,d,null),null,e)},
$S:591}
C.c18.prototype={
$0(){return this.a.$1(this.b)},
$S:0}
C.c1f.prototype={
$2(d,e){var x=null,w=B.cq.j(0.1),v=A.p(16),u=A.ab(B.cq.j(0.3),1)
return new A.B(Ac.oC,A.q(x,A.K(A.a([A.al(d,B.cR,x,x,x,19),AK.j8,A.Z(A.d(e,x,x,x,x,x,R.Hr,x,x,x),1)],y.p),B.n,x,B.d,B.e,0,x,x),B.h,x,x,new A.u(w,x,u,v,x,x,B.k),x,x,new A.F("filtro-questoes-aviso-"+this.a,y.O),x,B.b5,x,x,x),x)},
$S:289}
C.c1i.prototype={
$0(){var x,w,v,u,t,s=null,r=y.p,q=A.a([],r)
for(x=this.a,w=0;w<3;++w){v=D.cwl[w]
u=A.a([new A.B(D.b3J,A.d(v.a,s,s,s,s,s,D.dYp,s,s,s),s)],r)
for(t=J.aj(v.b);t.q();)u.push(x.$1(t.gC(t)))
B.c.v(q,u)}return A.bv(!1,180,q,s,D.f4E,D.ZM,s,s,B.C,!1)},
$S:89}
C.c0X.prototype={
$1(d){return d.b>0},
$S:590}
C.c0Y.prototype={
$0(){var x=this.a
return x.l(new C.c0Q(x))},
$S:0}
C.c0Q.prototype={
$0(){return this.a.ay=null},
$S:0}
C.c0Z.prototype={
$0(){var x=this
return x.c.$1(new C.c0P(x.a,x.b,x.d))},
$S:0}
C.c0P.prototype={
$0(){var x=this.c,w=y.s,v=x==="status"?A.a(["N\xe3o resolvi"],w):A.a([],w)
this.a.a=v
this.b.db.m(0,x,v)},
$S:0}
C.c1_.prototype={
$1(d){return this.b.$1(new C.c0O(this.a,d))},
$S:2}
C.c0O.prototype={
$0(){return this.a.b=this.b},
$S:0}
C.c10.prototype={
$0(){return this.b.$1(B.b.u(this.a.b))},
$S:0}
C.c11.prototype={
$2(d,e){return this.a.$1(this.b[e])},
$S:24}
C.c12.prototype={
$0(){return this.b.bgH(this.c,this.a.a)},
$S:0}
C.c13.prototype={
$2(d,e){var x=y.L
return new A.ei(e,!1,A.ix(d,new A.b7(e,new A.b2(AH.PS,B.M,x),x.i("b7<bw.T>")),null,!0),null)},
$S:86}
C.c1E.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
C.c1F.prototype={
$0(){var x=this.a
return x.l(new C.c1D(x))},
$S:0}
C.c1D.prototype={
$0(){return this.a.ay="segmento"},
$S:0}
C.c1G.prototype={
$0(){var x=this.a
return x.l(new C.c1C(x))},
$S:0}
C.c1C.prototype={
$0(){return this.a.ay="disciplinas"},
$S:0}
C.c1I.prototype={
$0(){var x=this.a
return x.l(new C.c1B(x))},
$S:0}
C.c1B.prototype={
$0(){return this.a.ay="assuntos"},
$S:0}
C.c1J.prototype={
$0(){var x=this.a
return x.l(new C.c1A(x))},
$S:0}
C.c1A.prototype={
$0(){return this.a.ay="status"},
$S:0}
C.c1K.prototype={
$0(){var x=this.a
return x.l(new C.c1z(x))},
$S:0}
C.c1z.prototype={
$0(){return this.a.ay="banca"},
$S:0}
C.c1L.prototype={
$0(){var x=this.a
return x.l(new C.c1y(x))},
$S:0}
C.c1y.prototype={
$0(){return this.a.ay="ano"},
$S:0}
C.c1M.prototype={
$0(){var x=this.a
return x.l(new C.c1x(x))},
$S:0}
C.c1x.prototype={
$0(){return this.a.ay="quantidade"},
$S:0}
C.c1N.prototype={
$1(d){var x
if(d.gae(d))return
x=this.a
x.l(new C.c1w(x,d))},
$S:504}
C.c1w.prototype={
$0(){var x=this.a,w=this.b
x.as=w.gP(w)
x.at=!0},
$S:0}
C.c1O.prototype={
$2(d,e){return A.vH(B.x,new A.ei(e,!1,d,null),null,e)},
$S:591}
C.c1H.prototype={
$2(d,e){var x=A.G(e,y.A)
if(d!=null)x.push(d)
return new A.aO(B.U,null,B.c6,B.r,x,null)},
$S:1526}
C.c1P.prototype={
$2(d,e){var x=y.L
return A.ix(new A.dV(d,null),new A.b7(e,new A.b2(B.hn,B.M,x),x.i("b7<bw.T>")),null,!0)},
$S:192};(function installTearOffs(){var x=a._static_1,w=a._instance_0u
x(C,"ez6","f2",9)
x(C,"ez5","eqU",10)
var v
w(v=C.af_.prototype,"gbDX","bDY",1)
w(v,"gbDS","bDT",1)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.a_Q,A.P)
w(A.cg,[C.drW,C.cfP,C.cfR,C.cfS,C.cfU,C.cfV,C.cfW,C.cfX,C.cfY,C.cfZ,C.cg_,C.cg7,C.cg8,C.cfE,C.cg9,C.ch1,C.cfy,C.chY,C.ci2,C.ci3,C.ci5,C.chN,C.cfs,C.chO,C.chP,C.cfp,C.chh,C.chb,C.chi,C.cha,C.chj,C.ch9,C.cfz,C.chu,C.chv,C.cht,C.chw,C.chs,C.chx,C.chy,C.chr,C.chz,C.cgp,C.cgq,C.ci9,C.cfA,C.cfB,C.cfD,C.cfC,C.cgN,C.cgT,C.cib,C.cho,C.chn,C.chD,C.chF,C.chC,C.chB,C.chA,C.chI,C.cim,C.cik,C.c0m,C.c0n,C.c0E,C.c0l,C.c0N,C.c1o,C.c1m,C.c0B,C.c0C,C.c0r,C.c0p,C.c0V,C.c15,C.c17,C.c18,C.c1i,C.c0Y,C.c0Q,C.c0Z,C.c0P,C.c0O,C.c10,C.c12,C.c1E,C.c1F,C.c1D,C.c1G,C.c1C,C.c1I,C.c1B,C.c1J,C.c1A,C.c1K,C.c1z,C.c1L,C.c1y,C.c1M,C.c1x,C.c1w])
w(A.bV,[C.drX,C.dmj,C.dmn,C.dmo,C.dmp,C.dkV,C.cin,C.cfQ,C.cgg,C.cg0,C.cg2,C.cg4,C.cg5,C.ch2,C.ch3,C.ch0,C.cfx,C.cfw,C.chZ,C.ci_,C.ci0,C.ci1,C.ci4,C.chX,C.cgs,C.ch6,C.ch5,C.ch7,C.chQ,C.cfr,C.cfo,C.chk,C.chg,C.cgr,C.ci8,C.ci7,C.cgO,C.cgP,C.cgQ,C.cgR,C.cgS,C.cia,C.chp,C.chm,C.chl,C.chE,C.chG,C.chH,C.chJ,C.c1v,C.c0D,C.c0F,C.c0G,C.c0H,C.c0K,C.c1p,C.c1n,C.c1q,C.c1r,C.c1s,C.c1l,C.c1t,C.c1u,C.c0A,C.c0s,C.c0q,C.c0t,C.c0u,C.c0v,C.c0w,C.c0o,C.c0x,C.c0y,C.c0z,C.c1b,C.c0W,C.c1k,C.c1h,C.c1e,C.c0R,C.c0S,C.c0T,C.c0U,C.c1g,C.c14,C.c16,C.c1j,C.c0X,C.c1_,C.c1N])
w(A.cG,[C.dk1,C.cg1,C.cg6,C.cfq,C.cgU,C.chK,C.c0I,C.c0J,C.c0L,C.c0M,C.c1c,C.c1d,C.c1a,C.c19,C.c1f,C.c11,C.c13,C.c1O,C.c1H,C.c1P])
w(A.X,[C.yb,C.QX])
w(A.a6,[C.aLv,C.af_])})()
A.bH(b.typeUniverse,JSON.parse('{"QX":{"X":[],"m":[]},"yb":{"X":[],"m":[]},"aLv":{"a6":["yb"]},"af_":{"a6":["QX"]}}'))
var y=(function rtii(){var x=A.H
return{M:x("nR<A>"),w:x("a_<c,c>"),R:x("a_<c,@>"),i:x("mJ"),V:x("a9<U<c,@>>"),W:x("r<C>"),n:x("r<tx>"),G:x("r<a9<P?>>"),g:x("r<L<P>>"),X:x("r<U<c,@>>"),c:x("r<fX>"),I:x("r<+(c,c)>"),s:x("r<c>"),p:x("r<m>"),E:x("r<a_Q>"),u:x("r<A>"),t:x("r<t>"),m:x("r<c?>"),D:x("L<U<c,@>>"),r:x("L<fX>"),a:x("L<c>"),j:x("L<@>"),d:x("U<c,P>"),P:x("U<c,@>"),f:x("U<@,@>"),J:x("a8<+(c,c,c),c>"),o:x("a8<+(c,c,c,c),c>"),v:x("d7"),b:x("bL"),K:x("P"),e:x("fX"),T:x("+(U<c,@>,A)"),k:x("+(c,c)"),C:x("cf<c>"),N:x("c"),L:x("b2<v>"),O:x("F<c>"),x:x("F<A>"),Y:x("e_<t>"),A:x("m"),Z:x("mp<C?>"),l:x("rQ"),q:x("f5"),y:x("A"),z:x("@"),S:x("t"),_:x("C?"),h:x("U<c,@>?"),Q:x("P?"),U:x("rx?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.cFk=x([B.cq,B.of,B.BA],y.W)
D.bVN=new A.b1(B.aX,B.ba,B.T,D.cFk,null,null)
D.aHS=new A.u(null,null,null,B.e4,null,D.bVN,B.k)
D.b1p=new A.O(14,16,14,24)
D.b1B=new A.O(16,10,16,16)
D.b1O=new A.O(16,14,16,10)
D.ZM=new A.O(16,2,16,16)
D.b3J=new A.O(2,10,2,8)
D.edd=new A.D("Praticar Quest\xf5es",null,E.atT,null,null,null,B.v,null,1,null,null)
D.b6_=new A.aN(1,B.P,D.edd,null)
D.dPz=new A.o(!0,null,null,null,null,null,24,B.a4,B.bw,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9y=new A.D("QUEST\xd5ES",null,D.dPz,null,null,null,null,null,1,null,null)
D.b78=new A.mK(B.b4,B.ac,B.h,D.e9y,null)
D.dSS=new A.o(!0,W.tX,null,null,null,null,24,B.uq,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaB=new A.D("COMENTADAS",null,D.dSS,null,null,null,null,null,1,null,null)
D.b7c=new A.mK(B.b4,B.ac,B.h,D.eaB,null)
D.ee1=new A.D("Toque para abrir a mat\xe9ria",null,A1.fm,B.mC,null,null,B.v,null,1,null,null)
D.b7n=new A.bQ(1,B.am,D.ee1,null)
D.bkB=new A.ag(58076,"MaterialIcons",!1)
D.bm7=new A.ag(62217,"MaterialIcons",!1)
D.bmU=new A.ag(984570,"MaterialIcons",!1)
D.bnZ=new A.a3(D.bmU,42,B.a8,null,null,null)
D.bpg=new A.a3(B.b6,null,B.cM,null,null,null)
D.bpn=new A.a3(M.MB,26,null,null,null,null)
D.brd=new A.a3(AU.kS,null,A2.lJ,null,null,null)
D.btH=new A.a3(M.MB,20,B.cq,null,null,null)
D.btZ=new A.a3(B.c0,26,null,null,null,null)
D.bvW=new A.fT(null,null,null,null,null,null,null,null,null,null,null,"Ex.: Meu caderno de Constitucional",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.clj=x([B.f8,B.cH,B.eG],y.W)
D.bVh=new A.b1(B.ac,B.aP,B.T,D.clj,null,null)
D.bWu=new A.mR(2,null,null,null,null,null,null,null,null)
D.bXI=x([10,20,30,50],y.t)
D.DR=x(["conceituais","concursos","policiais","oab"],y.s)
D.dwN=new A.aH("conceituais","Conceituais","Teoria e fundamentos.")
D.dws=new A.aH("concursos","Concursos","Concursos de todas as bancas.")
D.dwf=new A.aH("policiais","Carreiras policiais","Pol\xedcia Civil, Federal, PRF e afins.")
D.dxv=new A.aH("oab","OAB","Exame de Ordem (FGV).")
D.uX=x([D.dwN,D.dws,D.dwf,D.dxv],A.H("r<+(c,c,c)>"))
D.h6={area:0,total:1}
D.cYd=new A.a_(D.h6,["Direito Administrativo",0],y.R)
D.cY9=new A.a_(D.h6,["Direito Ambiental",0],y.R)
D.cYf=new A.a_(D.h6,["Direito Civil",0],y.R)
D.cYj=new A.a_(D.h6,["Direito Constitucional",0],y.R)
D.cYm=new A.a_(D.h6,["Direito do Consumidor",0],y.R)
D.cYh=new A.a_(D.h6,["Direito do Trabalho",0],y.R)
D.cYa=new A.a_(D.h6,["Direito Eleitoral",0],y.R)
D.cYg=new A.a_(D.h6,["Direito Empresarial",0],y.R)
D.cYb=new A.a_(D.h6,["Direito Financeiro",0],y.R)
D.cYi=new A.a_(D.h6,["Direito Internacional",0],y.R)
D.cYc=new A.a_(D.h6,["Direito Militar",0],y.R)
D.cY6=new A.a_(D.h6,["Direito Penal",0],y.R)
D.cY8=new A.a_(D.h6,["Direito Previdenci\xe1rio",0],y.R)
D.cYk=new A.a_(D.h6,["Direito Processual Civil",0],y.R)
D.cYl=new A.a_(D.h6,["Direito Processual Penal",0],y.R)
D.cY5=new A.a_(D.h6,["Direito Tribut\xe1rio",0],y.R)
D.cYe=new A.a_(D.h6,["Direitos Humanos",0],y.R)
D.cY7=new A.a_(D.h6,["\xc9tica Profissional",0],y.R)
D.a6D=x([D.cYd,D.cY9,D.cYf,D.cYj,D.cYm,D.cYh,D.cYa,D.cYg,D.cYb,D.cYi,D.cYc,D.cY6,D.cY8,D.cYk,D.cYl,D.cY5,D.cYe,D.cY7],y.X)
D.b6K=new F.mJ("sortear",null,Ap.Ek,B.u,B.dH,B.u,B.u,B.u,20,!1,!0,!1)
D.dzM=new A.d5(["Meu caderno de Penal","Direito Penal do zero ao avan\xe7ado","#EF4444",D.b6K])
D.b6J=new F.mJ("sortear",null,B.u,B.u,B.dH,B.u,Ai.a9O,B.u,20,!1,!0,!1)
D.dzn=new A.d5(["Caderno da faculdade","S\xf3 quest\xf5es conceituais da mat\xe9ria","#22C55E",D.b6J])
D.cnH=x(["concursos"],y.s)
D.b6N=new F.mJ("sortear",null,B.u,B.u,B.dH,B.u,D.cnH,B.u,20,!1,!0,!1)
D.dzv=new A.d5(["Caderno de concurso","Quest\xf5es de concursos de todas as bancas","#3B82F6",D.b6N])
D.cBk=x(["oab"],y.s)
D.b6M=new F.mJ("sortear",null,B.u,B.u,B.dH,B.u,D.cBk,B.u,20,!1,!0,!1)
D.dzL=new A.d5(["Caderno da OAB","Exame de Ordem (FGV)","#8B5CF6",D.b6M])
D.dzO=new A.d5(["Meus erros","Volte no que voc\xea errou","#F59E0B",R.Ml])
D.cf0=x([D.dzM,D.dzn,D.dzv,D.dzL,D.dzO],A.H("r<+(c,c,c,mJ)>"))
D.cn3=x(["Todas","10 quest\xf5es","20 quest\xf5es","50 quest\xf5es","100 quest\xf5es"],y.s)
D.ehz=new A.D("Embaralhado",null,null,null,null,null,null,null,null,null,null)
D.aJZ=new X.nR(!0,null,D.ehz,y.M)
D.e9t=new A.D("Original",null,null,null,null,null,null,null,null,null,null)
D.aJW=new X.nR(!1,null,D.e9t,y.M)
D.cod=x([D.aJZ,D.aJW],A.H("r<nR<A>>"))
D.dpQ=new A.V(1,"Seg")
D.dpY=new A.V(2,"Ter")
D.dq5=new A.V(3,"Qua")
D.dqe=new A.V(4,"Qui")
D.dqg=new A.V(5,"Sex")
D.dpC=new A.V(6,"S\xe1b")
D.dqt=new A.V(7,"Dom")
D.cri=x([D.dpQ,D.dpY,D.dq5,D.dqe,D.dqg,D.dpC,D.dqt],A.H("r<+(t,c)>"))
D.caC=x(["N\xe3o resolvi","Todos os status"],y.s)
D.dqS=new A.V("Come\xe7ar agora",D.caC)
D.c6_=x(["Errei","Favoritas"],y.s)
D.ds0=new A.V("Revisar",D.c6_)
D.ceM=x(["Resolvi","Acertei"],y.s)
D.drF=new A.V("Hist\xf3rico",D.ceM)
D.cwl=x([D.dqS,D.ds0,D.drF],A.H("r<+(c,L<c>)>"))
D.dz4=new A.d5(["nao_resolvidas","N\xe3o resolvi","S\xf3 quest\xf5es novas para voc\xea.","Come\xe7ar agora"])
D.dzs=new A.d5(["errei","Errei","Volta nas quest\xf5es que voc\xea errou.","Revisar"])
D.dzg=new A.d5(["favoritas","Favoritas","S\xf3 as marcadas com estrela. Pode combinar com outro status.","Revisar"])
D.dz9=new A.d5(["resolvidas","Resolvi","Todas as que voc\xea j\xe1 respondeu.","Hist\xf3rico"])
D.dzC=new A.d5(["acertei","Acertei","S\xf3 as que voc\xea j\xe1 acertou.","Hist\xf3rico"])
D.EP=x([D.dz4,D.dzs,D.dzg,D.dz9,D.dzC],A.H("r<+(c,c,c,c)>"))
D.d4H={Administrativo:0,Constitucional:1,"Previdenci\xe1rio":2,Internacional:3}
D.cWS=new A.a_(D.d4H,["Adm.","Const.","Previd.","Internac."],y.w)
D.d2n={"Direitos Humanos":0,"\xc9tica Profissional":1,"Estatuto da Pessoa com Defici\xeancia":2,"Estatuto da Pessoa Idosa":3,"Direito Notarial e Registral":4}
D.ajD=new A.a_(D.d2n,["Humanos","\xc9tica","Defici\xeancia","Pessoa Idosa","Notarial"],y.w)
D.d4U={"Direitos Humanos":0,"Estatuto da Advocacia e da OAB, Regulamento e \xc9tica":1,"Crian\xe7a e Adolescente, ECA":2,"Legisla\xe7\xe3o Federal":3}
D.ajE=new A.a_(D.d4U,["Dir. Humanos","Estatuto OAB","ECA","Leg. Federal"],y.w)
D.ejv=new A.D("\xc1reas aguardando liga\xe7\xe3o com o banco. Entre na conta e tente de novo.",null,B.c3,B.K,null,null,null,null,null,null,null)
D.daJ=new A.B(AZ.L4,D.ejv,null)
D.b0O=new A.O(0,60,0,60)
D.bso=new A.a3(AM.hL,56,B.a8,null,null,null)
D.e4H=new A.D("Nenhum hist\xf3rico",null,E.pu,null,null,null,null,null,null,null,null)
D.ehQ=new A.D("Seus exerc\xedcios salvos e sess\xf5es iniciadas aparecer\xe3o aqui.",null,B.c3,B.K,null,null,null,null,null,null,null)
D.cyF=x([D.bso,B.y,D.e4H,D.ehQ],y.p)
D.aVS=new A.e8(B.C,B.d,B.e,B.j,null,B.i,null,0,D.cyF,null)
D.dc3=new A.B(D.b0O,D.aVS,null)
D.drt=new A.V(B.c_,!1)
D.dtk=new A.V("conquistas","Conquistas")
D.duU=new A.V("pendentes","Pendentes")
D.bnE=new A.a3(AP.uv,6,AJ.bE,null,null,null)
D.e2_=new A.o(!0,W.tX,null,null,null,null,10,B.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9V=new A.D("HORA DE PRATICAR \u2696\ufe0f",null,D.e2_,null,null,null,null,null,1,null,null)
D.b76=new A.mK(B.b4,B.x,B.h,D.e9V,null)
D.b7y=new A.bQ(1,B.am,D.b76,null)
D.cCj=x([D.bnE,B.aQ,D.b7y],y.p)
D.dD_=new A.aV(B.G,B.d,B.J,B.j,null,B.i,null,0,D.cCj,null)
D.d2o={"Todas as disciplinas":0,"Todos os assuntos":1,"Todos os status":2,"Todas as bancas":3,"Todos os anos":4}
D.QV=new A.c9(D.d2o,5,A.H("c9<c>"))
D.aOT=new A.ht(2,null,null,null,null,B.a8,null,null,null,null)
D.dJg=new A.ac(16,16,D.aOT,null)
D.f0R=new A.F("sem-passo",y.O)
D.dJG=new A.ac(0,0,null,D.f0R)
D.ed4=new A.D("N\xe3o excluiu o caderno na conta agora. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dKx=new A.eh(D.ed4,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.eju=new A.D("Lembrete salvo",null,null,null,null,null,null,null,null,null,null)
D.dKB=new A.eh(D.eju,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.ebF=new A.D("N\xe3o excluiu a sess\xe3o na conta agora. Tente de novo.",null,null,null,null,null,null,null,null,null,null)
D.dKE=new A.eh(D.ebF,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.e8w=new A.D("Nenhuma quest\xe3o encontrada com esse filtro.",null,null,null,null,null,null,null,null,null,null)
D.dKM=new A.eh(D.e8w,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,!1,null,null,null,B.r,null)
D.dPE=new A.o(!0,B.f,null,null,null,null,40,B.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dQt=new A.o(!0,B.a8,null,null,null,null,11,B.a4,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dQw=new A.o(!0,B.a8,null,null,null,null,null,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dQR=new A.o(!0,null,null,null,null,null,11.5,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dSB=new A.o(!0,null,null,null,null,null,14,B.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.atK=new A.o(!0,null,null,null,null,null,20,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dUI=new A.o(!0,B.cR,null,null,null,null,null,B.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dX3=new A.o(!0,B.cR,null,null,null,null,16,B.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXX=new A.o(!0,B.cR,null,null,null,null,12,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYp=new A.o(!0,B.a8,null,null,null,null,12,B.F,null,0.7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2E=new A.o(!0,null,null,null,null,null,24,B.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e5k=new A.D("Op\xe7\xf5es aguardando liga\xe7\xe3o com o banco. Digite o nome exato e confirme.",null,B.c3,B.K,null,null,null,null,null,null,null)
D.e5S=new A.D("Modelos",null,E.rN,null,null,null,null,null,null,null,null)
D.dUQ=new A.o(!0,B.cq,null,null,null,null,null,B.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.avr=new A.D("Limpar",null,D.dUQ,null,null,null,null,null,null,null,null)
D.e6F=new A.D("Monte seus blocos de estudo",null,B.c3,null,null,null,null,null,null,null,null)
D.e7d=new A.D("Lembretes",null,N.rY,null,null,null,null,null,null,null,null)
D.e7j=new A.D("Lembretes por local",null,E.pu,null,null,null,null,null,null,null,null)
D.e7Z=new A.D("Lembrete por hor\xe1rio",null,I.hX,null,null,null,null,null,null,null,null)
D.e85=new A.D("Voc\xea ainda n\xe3o tem cadernos. Crie um do zero ou use um modelo.",null,B.c3,null,null,null,null,null,null,null,null)
D.e9A=new A.D("Desafios",null,N.rY,null,null,null,null,null,null,null,null)
D.ebi=new A.D("Dias da semana",null,I.hX,null,null,null,null,null,null,null,null)
D.ebr=new A.D("Desempenho",null,N.rY,null,null,null,null,null,null,null,null)
D.ebG=new A.D("Salvar lembrete",null,null,null,null,null,null,null,null,null,null)
D.ecY=new A.D("Const\xe2ncia vale mais que pressa",null,B.c3,null,null,null,null,null,null,null,null)
D.ed7=new A.D("Novo caderno",null,P.ls,null,null,null,null,null,null,null,null)
D.edg=new A.D("Escolher filtros e salvar",null,null,null,null,null,B.v,null,1,null,null)
D.edI=new A.D("Ordem",null,B.mD,null,null,null,null,null,null,null,null)
D.eeI=new A.D("Meus cadernos",null,E.rN,null,null,null,null,null,null,null,null)
D.efp=new A.D("Hora de praticar quest\xf5es",null,B.c3,null,null,null,null,null,null,null,null)
D.eft=new A.D("Seus n\xfameros por \xe1rea",null,B.c3,null,null,null,null,null,null,null,null)
D.efC=new A.D("APROVEITAMENTO",null,Aq.S4,null,null,null,null,null,null,null,null)
D.efY=new A.D("D\xea um nome e escolha os filtros.",null,A0.bu,null,null,null,null,null,null,null,null)
D.egw=new A.D("Por \xe1rea",null,E.pu,null,null,null,null,null,null,null,null)
D.egC=new A.D("Hist\xf3rico de Sess\xf5es",null,N.rY,null,null,null,null,null,null,null,null)
D.egE=new A.D("Responda algumas quest\xf5es para ver seu desempenho por \xe1rea.",null,B.c3,null,null,null,null,null,null,null,null)
D.dRK=new A.o(!0,W.tX,null,null,null,null,7,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ehH=new A.D("ACERTO",null,D.dRK,null,null,null,null,null,null,null,null)
D.ehJ=new A.D("Cadernos",null,N.rY,null,null,null,null,null,null,null,null)
D.e_k=new A.o(!0,B.cR,null,null,null,null,11,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eiD=new A.D("Recomendado",null,D.e_k,null,null,null,null,null,null,null,null)
D.eiH=new A.D("Resolva, entenda o erro e fixe com a IA.",null,AA.rO,null,null,null,null,null,2,null,null)
D.eiQ=new A.D("Meta di\xe1ria",null,I.hX,null,null,null,null,null,null,null,null)
D.f_I=new A.F("filtro-questoes-confirmar",y.O)
D.f0E=new A.F("filtro-questoes-gaveta-direita",y.O)
D.f1w=new A.F("filtro-questoes-titulo-passo",y.O)
D.f3r=new A.F("filtro-questoes-aplicar",y.O)
D.f4E=new A.F("filtro-questoes-status-organizado",y.O)
D.f58=new A.F("questoes-filtro-rapido",y.O)
D.f63=new A.F("filtro-questoes-titulo",y.O)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eK4","dIz",()=>A.kP("linhasContagemQuestoes"))})()};
(a=>{a["dIZpqadUbejYAPEhHux4gzYz5Mw="]=a.current})($__dart_deferred_initializers__);