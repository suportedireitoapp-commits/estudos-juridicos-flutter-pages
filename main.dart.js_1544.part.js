((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,V,W,X,Y,Z,A_,F,N,A0,G,A1,A2,A3,A4,E,A5,C={
a3n(d,e){var x=B.b.q(A.n(d==null?"":d)).split(":"),w=A.b9(B.b.q(B.c.gN(x)),null),v=x.length>1?A.b9(B.b.q(x[1]),null):0
if(w==null||v==null)return e
return B.b.aM(B.m.n(B.m.U(w,0,23)),2,"0")+":"+B.b.aM(B.m.n(B.m.U(v,0,59)),2,"0")},
elR(d){var x,w,v,u,t=d.h(0,"id")
t=t==null?null:J.a3(t)
x=J.A(d.h(0,"ativo"),!1)
w=y.j
if(w.b(d.h(0,"dias"))){w=J.bC(w.a(d.h(0,"dias")),new C.b7J(),y.N).bE(0,new C.b7K())
w=A.cm(w,w.$ti.i("K.E"))
w=A.G(w,A.N(w).c)}else w=B.r
v=C.a3n(d.h(0,"horario"),"20:00")
u=d.h(0,"mensagem_tipo")
return new C.Vz(t,!x,w,v,A.n(u==null?"geral":u))},
epB(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="days_of_week",i="channels",h=d.h(0,"id")
h=h==null?k:J.a3(h)
x=J.A(d.h(0,"enabled"),!1)
w=d.h(0,"livro_id")
w=w==null?k:J.a3(w)
v=d.h(0,"livro_area")
v=v==null?k:J.a3(v)
u=d.h(0,"livro_titulo")
u=u==null?k:J.a3(u)
t=d.h(0,"livro_capa")
t=t==null?k:J.a3(t)
s=d.h(0,"title")
s=A.n(s==null?"":s)
r=C.a3n(d.h(0,"time_of_day"),"20:00")
q=d.h(0,"timezone")
q=A.n(q==null?"America/Sao_Paulo":q)
p=d.h(0,"preset")
p=A.n(p==null?"daily":p)
o=y.j
if(o.b(d.h(0,j))){n=y.X
m=n.i("R<K.E>")
m=A.cm(new A.R(new A.e_(J.bC(o.a(d.h(0,j)),new C.bkS(),y.I),n),new C.bkT(),m),m.i("K.E"))
n=A.G(m,A.N(m).c)}else n=B.di
if(o.b(d.h(0,i))){o=J.bC(o.a(d.h(0,i)),new C.bkU(),y.N).dd(0)
o=A.G(o,A.N(o).c)}else o=B.r
m=d.h(0,"next_fire_at")
m=A.ey(A.n(m==null?"":m))
l=d.h(0,"created_at")
return new C.ul(h,!x,w,v,u,t,s,r,q,p,n,o,m,A.ey(A.n(l==null?"":l)))},
eat(d){var x
switch(d){case"daily":x=D.a6C
break
case"weekdays":x=D.cn2
break
case"weekends":x=D.c_O
break
default:x=B.di
break}return x},
eQP(d){var x
switch(d){case"daily":x="Todos os dias"
break
case"weekdays":x="Dias da semana"
break
case"weekends":x="Fins de semana"
break
default:x="Personalizado"
break}return x},
aYe(d){var x=null
return A.t(x,d,B.h,x,x,new A.u(B.x,x,A.ah(B.a6,1),A.r(16),x,x,B.k),x,x,x,x,B.af,x,x,x)},
evr(){return new C.Kq(null)},
evB(){return new C.Ky(null)},
evS(){return new C.KL(null)},
Vz:function Vz(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b7J:function b7J(){},
b7K:function b7K(){},
b7I:function b7I(d){this.a=d},
ul:function ul(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.Q=o
_.as=p
_.at=q},
bkS:function bkS(){},
bkT:function bkT(){},
bkU:function bkU(){},
Yj:function Yj(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6F:function a6F(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k},
a7L:function a7L(){},
bfa:function bfa(){},
b0I:function b0I(){},
WQ:function WQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bk0:function bk0(d){this.a=d},
Kq:function Kq(d){this.a=d},
amo:function amo(d){var _=this
_.e=_.d=$
_.f=d
_.r=null
_.w=!0
_.x=!1
_.c=_.a=null},
d2c:function d2c(d,e){this.a=d
this.b=e},
d2d:function d2d(d){this.a=d},
d2e:function d2e(d){this.a=d},
d2f:function d2f(d,e){this.a=d
this.b=e},
d2g:function d2g(d){this.a=d},
d2l:function d2l(d){this.a=d},
d2k:function d2k(d,e){this.a=d
this.b=e},
d2m:function d2m(d,e){this.a=d
this.b=e},
d2j:function d2j(d,e){this.a=d
this.b=e},
d2n:function d2n(d,e){this.a=d
this.b=e},
d2i:function d2i(d,e){this.a=d
this.b=e},
d2o:function d2o(d,e){this.a=d
this.b=e},
d2h:function d2h(d,e){this.a=d
this.b=e},
Ky:function Ky(d){this.a=d},
aUp:function aUp(d,e){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.w=!0
_.x="all"
_.c=_.a=null},
daE:function daE(d,e){this.a=d
this.b=e},
daF:function daF(d){this.a=d},
daM:function daM(d){this.a=d},
daC:function daC(d,e){this.a=d
this.b=e},
daD:function daD(d,e){this.a=d
this.b=e},
daL:function daL(d,e){this.a=d
this.b=e},
daK:function daK(d){this.a=d},
daH:function daH(d,e){this.a=d
this.b=e},
daG:function daG(){},
daI:function daI(d,e){this.a=d
this.b=e},
daJ:function daJ(d,e){this.a=d
this.b=e},
daB:function daB(d,e){this.a=d
this.b=e},
daA:function daA(d,e){this.a=d
this.b=e},
daR:function daR(d){this.a=d},
daS:function daS(d){this.a=d},
daQ:function daQ(d){this.a=d},
daO:function daO(d){this.a=d},
daP:function daP(d){this.a=d},
daN:function daN(d,e){this.a=d
this.b=e},
aOJ:function aOJ(d,e){this.b=d
this.a=e},
Sm:function Sm(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahh:function ahh(){var _=this
_.d="main"
_.w=_.r=_.f=_.e=$
_.x=!1
_.c=_.a=null},
cb2:function cb2(d){this.a=d},
cb3:function cb3(d){this.a=d},
cb_:function cb_(d){this.a=d},
caZ:function caZ(d){this.a=d},
cb1:function cb1(d){this.a=d},
cb0:function cb0(d){this.a=d},
cbj:function cbj(d){this.a=d},
cbb:function cbb(d){this.a=d},
cba:function cba(d){this.a=d},
cbc:function cbc(d){this.a=d},
cb9:function cb9(d){this.a=d},
cbd:function cbd(d){this.a=d},
cb8:function cb8(d){this.a=d},
cb5:function cb5(d,e){this.a=d
this.b=e},
cb4:function cb4(d,e){this.a=d
this.b=e},
cbh:function cbh(d,e){this.a=d
this.b=e},
cbg:function cbg(d,e){this.a=d
this.b=e},
cbi:function cbi(d,e){this.a=d
this.b=e},
cbf:function cbf(d,e){this.a=d
this.b=e},
cbe:function cbe(d){this.a=d},
cb7:function cb7(d){this.a=d},
cb6:function cb6(){},
KL:function KL(d){this.a=d},
amS:function amS(d,e){var _=this
_.d=$
_.e=d
_.f=$
_.r=e
_.w=!0
_.x=!1
_.c=_.a=null},
dhb:function dhb(d,e){this.a=d
this.b=e},
dhc:function dhc(d){this.a=d},
dhd:function dhd(d){this.a=d},
dhe:function dhe(d){this.a=d},
dhj:function dhj(d,e,f){this.a=d
this.b=e
this.c=f},
dhi:function dhi(d,e){this.a=d
this.b=e},
dhk:function dhk(d){this.a=d},
dhh:function dhh(d,e){this.a=d
this.b=e},
dhl:function dhl(d){this.a=d},
dhg:function dhg(d,e){this.a=d
this.b=e},
dhm:function dhm(d){this.a=d},
dhf:function dhf(d,e){this.a=d
this.b=e},
bkV(d,e,f,g){var x=0,w=A.l(y.M),v
var $async$bkV=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.a8N(),$async$bkV)
case 3:v=B.di
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bkV,w)},
Ir(d){var x=0,w=A.l(y.H),v
var $async$Ir=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.a8N(),$async$Ir)
case 3:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Ir,w)}},D,A6,A7,A8,H,A9,Aa,Ab,O,Ac,Ad,L,Ae,M,Af,Ag,Ah,Ai,P,Aj,Q,I,Ak,Al,R,K,Am,S,T,An,Ao,U,Ap,Aq
J=c[1]
A=c[0]
B=c[2]
V=c[791]
W=c[720]
X=c[795]
Y=c[648]
Z=c[581]
A_=c[473]
F=c[197]
N=c[794]
A0=c[677]
G=c[182]
A1=c[531]
A2=c[803]
A3=c[133]
A4=c[796]
E=c[104]
A5=c[800]
C=a.updateHolder(c[66],C)
D=c[793]
A6=c[798]
A7=c[362]
A8=c[335]
H=c[288]
A9=c[806]
Aa=c[477]
Ab=c[439]
O=c[732]
Ac=c[649]
Ad=c[263]
L=c[533]
Ae=c[331]
M=c[277]
Af=c[543]
Ag=c[542]
Ah=c[801]
Ai=c[564]
P=c[242]
Aj=c[771]
Q=c[589]
I=c[266]
Ak=c[807]
Al=c[804]
R=c[294]
K=c[321]
Am=c[590]
S=c[595]
T=c[799]
An=c[805]
Ao=c[808]
U=c[797]
Ap=c[802]
Aq=c[761]
C.Vz.prototype={
Tt(d,e,f,g,h){var x=this,w=g==null?x.a:g,v=d==null?x.b:d,u=e==null?x.c:e,t=f==null?x.d:f
return new C.Vz(w,v,u,t,h==null?x.e:h)},
aPm(d){var x=null
return this.Tt(d,x,x,x,x)},
amo(d){var x=null
return this.Tt(x,x,x,d,x)},
bWM(d){var x=null
return this.Tt(x,x,x,x,d)},
bWF(d){var x=null
return this.Tt(x,d,x,x,x)},
bWJ(d){var x=null
return this.Tt(x,x,d,x,x)}}
C.ul.prototype={
gaWa(){var x=this.e
return x!=null&&x.length!==0?x:"Rotina de leitura"},
amq(d,e,f,g,h,i){var x=this,w=f==null?x.a:f,v=e==null?x.b:e,u=i==null?x.r:i,t=h==null?x.w:h,s=g==null?x.y:g,r=d==null?x.z:d
return new C.ul(w,v,x.c,x.d,x.e,x.f,u,t,x.x,s,r,x.Q,x.as,x.at)},
amo(d){var x=null
return this.amq(x,x,d,x,x,x)},
aPn(d){var x=null
return this.amq(x,d,x,x,x,x)},
bWW(d,e,f,g){return this.amq(d,null,null,e,f,g)}}
C.Yj.prototype={
Tu(d,e,f,g,h){var x=this,w=h==null?x.a:h,v=d==null?x.b:d,u=g==null?x.c:g,t=f==null?x.d:f
return new C.Yj(w,v,u,t,e==null?x.e:e)},
bWR(d){var x=null
return this.Tu(x,x,x,x,d)},
bWH(d){var x=null
return this.Tu(x,d,x,x,x)},
bWK(d){var x=null
return this.Tu(x,x,d,x,x)},
bWO(d){var x=null
return this.Tu(x,x,x,d,x)},
bWE(d){var x=null
return this.Tu(d,x,x,x,x)}}
C.a6F.prototype={
gaar(){var x=this.b
switch(x){case"reading":x="Leitura"
break
case"article_time":x="Artigo \xb7 hor\xe1rio"
break
case"location":x="Artigo \xb7 local"
break
default:break}return x}}
C.a7L.prototype={
gSu(){var x=G.mO()
if(x==null)x=null
else{x=x.gaN().e.a
x=x==null?null:x.r
x=x==null?null:x.a}return x},
gOR(){var x=G.mO(),w=this.gSu()
if(x==null||w==null)throw A.y(A.aR("sem-login"))
return new A.X(x,w)},
Tr(){var x=0,w=A.l(y.U),v,u=this,t,s,r,q
var $async$Tr=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:r=G.mO()
q=u.gSu()
if(r==null||q==null){v=null
x=1
break}x=3
return A.b(r.a0("user_reminders").aD(0,"*").aa("user_id",q).bD(1),$async$Tr)
case 3:t=e
s=J.P(t)
if(s.gae(t)){v=null
x=1
break}v=C.elR(A.bT(y.f.a(s.gN(t)),y.N,y.z))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Tr,w)},
FH(d,e){return this.aZ3(d,e)},
aZ3(d,e){var x=0,w=A.l(y.u),v,u=this,t,s,r,q,p,o,n
var $async$FH=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:r=u.gOR()
q=r.a
p=d.c
p=A.h_(p,A.a_(p).c)
p=A.G(p,A.N(p).c)
t=A.a5(["user_id",r.b,"dias",p,"horario",C.a3n(d.d,"20:00")+":00","ativo",d.b,"mensagem_tipo",d.e,"local_notification_ids",e],y.N,y.z)
s=d.a
x=s==null?3:4
break
case 3:x=5
return A.b(u.Tr(),$async$FH)
case 5:p=g
s=p==null?null:p.a
case 4:x=s!=null?6:7
break
case 6:x=8
return A.b(q.a0("user_reminders").dl(0,t).aa("id",s),$async$FH)
case 8:v=s
x=1
break
case 7:o=A
n=J
x=9
return A.b(q.a0("user_reminders").eC(0,t).aD(0,"id").MT(0),$async$FH)
case 9:v=o.n(n.w(g,"id"))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$FH,w)},
Ve(){var x=0,w=A.l(y.T),v,u=this,t,s,r,q,p,o,n,m
var $async$Ve=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:n=G.mO()
m=u.gSu()
if(n==null||m==null){v=D.acq
x=1
break}x=3
return A.b(n.a0("reading_reminders").aD(0,"*").aa("user_id",m),$async$Ve)
case 3:t=e
s=A.a([],y.s)
for(r=J.aj(t),q=y.f,p=y.N,o=y.z;r.t();)s.push(C.epB(A.bT(q.a(r.gC(r)),p,o)))
B.c.b9(s,new C.bfa())
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Ve,w)},
FJ(d){return this.aZ6(d)},
aZ6(a3){var x=0,w=A.l(y.N),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$FJ=A.h(function(a4,a5){if(a4===1)return A.i(a5,w)
for(;;)switch(x){case 0:k=u.gOR()
j=k.a
i=a3.c
h=a3.r
g=a3.w
f=C.a3n(g,"20:00")
e=a3.z
d=A.a_(e).c
a0=A.h_(e,d)
a0=A.G(a0,A.N(a0).c)
B.c.ew(a0)
t=A.a5(["user_id",k.b,"livro_id",i,"livro_area",a3.d,"livro_titulo",a3.e,"livro_capa",a3.f,"title",h,"time_of_day",f+":00","timezone",a3.x,"preset",a3.y,"days_of_week",a0,"channels",D.cHm,"message_style","padrao","enabled",a3.b,"next_fire_at",null],y.N,y.z)
f=a3.a
x=f!=null?3:4
break
case 3:x=5
return A.b(j.a0("reading_reminders").dl(0,t).aa("id",f),$async$FJ)
case 5:v=f
x=1
break
case 4:s=A.h_(e,d)
a1=J
x=6
return A.b(u.Ve(),$async$FJ)
case 6:f=a1.aj(a5)
case 7:if(!f.t()){x=8
break}e=f.gC(f)
if(!e.b||e.a==null){x=7
break}d=e.c
if(d==null)d=""
a0=i==null?"":i
r=B.b.q(e.r)
q=B.b.q(h)
p=C.a3n(e.w,"20:00")
o=C.a3n(g,"20:00")
n=e.z
m=A.a_(n).c
l=A.h_(n,m).a===s.a&&A.h_(n,m).aPg(s)
if(d===a0&&r.toLowerCase()===q.toLowerCase()&&p===o&&l){i=e.a
i.toString
v=i
x=1
break}x=7
break
case 8:a1=A
a2=J
x=9
return A.b(j.a0("reading_reminders").eC(0,t).aD(0,"id").MT(0),$async$FJ)
case 9:v=a1.n(a2.w(a5,"id"))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$FJ,w)},
a4Z(d){return this.bTZ(d)},
bTZ(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a4Z=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:t=y.z
t=v.gOR().a.a0("reading_reminders").dl(0,A.a5(["enabled",!d.b,"next_fire_at",null],t,t))
u=d.a
u.toString
x=2
return A.b(t.aa("id",u),$async$a4Z)
case 2:return A.j(null,w)}})
return A.k($async$a4Z,w)},
Uf(d){return this.c01(d)},
c01(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$Uf=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.gOR().a.a0("reading_reminders").hm(0)
t=d.a
t.toString
x=2
return A.b(u.aa("id",t),$async$Uf)
case 2:return A.j(null,w)}})
return A.k($async$Uf,w)},
a9y(){var x=0,w=A.l(y.e),v,u=this,t,s,r,q,p
var $async$a9y=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:q=G.mO()
p=u.gSu()
if(q==null||p==null){v=D.Ru
x=1
break}x=3
return A.b(q.a0("user_reminder_preferences").aD(0,"*").aa("user_id",p).bD(1),$async$a9y)
case 3:t=e
s=J.P(t)
if(s.gae(t)){v=D.Ru
x=1
break}s=A.bT(y.f.a(s.gN(t)),y.N,y.z)
r=s.h(0,"timezone")
v=new C.Yj(A.n(r==null?"America/Sao_Paulo":r),C.a3n(s.h(0,"default_time"),"09:00"),!J.A(s.h(0,"push_enabled"),!1),J.A(s.h(0,"horus_enabled"),!0),!J.A(s.h(0,"failure_alerts"),!1))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a9y,w)},
Xc(d){return this.aZc(d)},
aZc(d){var x=0,w=A.l(y.H),v=this,u
var $async$Xc=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.gOR()
x=2
return A.b(u.a.a0("user_reminder_preferences").Fr(A.a5(["user_id",u.b,"timezone",d.a,"default_time",d.b,"push_enabled",d.c,"horus_enabled",d.d,"failure_alerts",d.e,"updated_at",new A.aL(Date.now(),0,!1).cU().c4()],y.N,y.z)),$async$Xc)
case 2:return A.j(null,w)}})
return A.k($async$Xc,w)},
a7H(){var x=0,w=A.l(y.w),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a7H=A.h(function(a0,a1){if(a0===1)return A.i(a1,w)
for(;;)switch(x){case 0:e=G.mO()
d=u.gSu()
if(e==null||d==null){v=D.acj
x=1
break}x=3
return A.b(e.a0("reminder_dispatch_log").aD(0,"*").aa("user_id",d).cb(0,"created_at",!1).bD(50),$async$a7H)
case 3:t=a1
s=y.N
r=A.au(s)
q=A.a([],y.Z)
for(p=J.aj(t),o=y.f,n=y.z;p.t();){m=o.a(p.gC(p))
l=J.w(m,"id")
if(r.E(0,A.n(l==null?"":l))){m=A.bT(m,s,n)
l=m.h(0,"id")
A.n(l==null?"":l)
l=m.h(0,"reminder_type")
l=A.n(l==null?"":l)
k=m.h(0,"canal")
k=A.n(k==null?"":k)
j=m.h(0,"status")
j=A.n(j==null?"":j)
i=m.h(0,"error")
i=i==null?null:J.a3(i)
h=A.c8(m.h(0,"retry_attempt"))
h=h==null?null:B.l.a8(h)
if(h==null)h=0
g=m.h(0,"livro_titulo")
g=g==null?null:J.a3(g)
f=m.h(0,"article_titulo")
f=f==null?null:J.a3(f)
m=m.h(0,"created_at")
q.push(new C.a6F(l,k,j,i,h,g,f,A.ey(A.n(m==null?"":m))))}}v=q
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a7H,w)}}
C.b0I.prototype={
aNS(d){return C.bkV(d.b,d.c,d.d,d.e)},
JH(d){return this.bTP(d)},
bTP(d){var x=0,w=A.l(y.H),v,u
var $async$JH=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=d.a
if(u==null){x=1
break}x=!d.b||d.z.length===0?3:4
break
case 3:x=5
return A.b(C.Ir(u),$async$JH)
case 5:x=1
break
case 4:x=6
return A.b(C.Ir(u),$async$JH)
case 6:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$JH,w)}}
C.WQ.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.e,q=r?40:48,p=r?24:28,o=r?20:24
r=t.d==null?s:new C.bk0(t)
x=A.r(999)
w=t.c
v=w?B.o:B.aY
u=A.r(999)
w=w?B.aG:B.ab
return A.aB(!1,x,!0,A.iF(s,A3.dNs(w,A.t(s,s,B.h,s,s,D.aJ4,s,o,s,Aj.Db,s,s,s,o),B.aH,B.ka),s,B.aH,new A.u(v,s,s,u,s,s,B.k),B.ka,s,p,s,s,s,s,q),s,!0,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s)}}
C.Kq.prototype={
K(){return new C.amo(D.b_e)}}
C.amo.prototype={
gt_(){var x=this.d
if(x===$){this.a.toString
x=this.d=new C.a7L()}return x},
gGo(){var x=this.e
if(x===$){this.a.toString
x=this.e=D.WJ}return x},
a2(){this.a7()
this.a.toString
this.ml()},
ml(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$ml=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(t.gt_().Tr(),$async$ml)
case 6:s=e
if(t.c!=null)t.l(new C.d2c(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
if(t.c!=null)t.l(new C.d2d(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$ml,w)},
ku(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$ku=A.h(function(d,a0){if(d===1){t.push(a0)
x=u}for(;;)switch(x){case 0:if(r.x){x=1
break}l=r.f
if(l.b&&l.c.length===0){r.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Escolha ao menos 1 dia",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=1
break}r.l(new C.d2e(r))
u=4
l={}
k=r.gGo()
x=7
return A.b(k.aNS(r.f),$async$ku)
case 7:q=a0
l.a=null
u=9
e=l
x=12
return A.b(r.gt_().FH(r.f,q),$async$ku)
case 12:e.a=a0
u=4
x=11
break
case 9:u=8
h=t.pop()
p=r.r
u=14
l=p
x=17
return A.b(k.aNS(l==null?r.f.aPm(!1):l),$async$ku)
case 17:u=8
x=16
break
case 14:u=13
g=t.pop()
o=A.a2(g)
n=A.am(g)
x=16
break
case 13:x=8
break
case 16:throw h
x=11
break
case 8:x=4
break
case 11:if(r.c==null){s=[1]
x=5
break}r.l(new C.d2f(l,r))
l=r.c
l.toString
k=r.f.b?"Lembretes agendados!":"Lembretes desativados."
l.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d(k,null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
f=t.pop()
m=A.a2(f)
l=r.c
if(l!=null){k=A.n(m instanceof A.iS?"fa\xe7a login":m)
l.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Erro ao salvar: "+k,null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new C.d2g(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$ku,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.f.b,n=q.w?M.fh:p,m=y.p,l=C.aYe(A.M(A.a([D.b8z,new C.WQ(o,new C.d2l(q),!1,p)],m),B.j,p,B.d,B.e,0,p,p)),k=o?new C.d2m(q,d):p,j=A.r(8),i=A.ah(B.a6,1),h=A.r(8),g=q.f
k=C.aYe(A.x(A.a([D.dHZ,B.N,A.aB(!1,j,!0,A.t(p,A.d(g.d,p,p,p,p,p,A.af(p,p,o?B.a5:B.a5.j(0.5),p,p,p,p,p,p,p,N.OV,18,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(B.M,p,i,h,p,p,B.k),p,p,p,p,B.eh,p,p,1/0),p,!0,p,p,p,p,p,p,p,p,p,p,p,k,p,p,p,p,p,p,p)],m),B.n,p,B.d,B.e,0,B.i))
j=A.a([],m)
for(x=0;x<7;++x){i={}
h=D.a9b[x]
i.a=null
w=h.a
i.a=w
g=o?new C.d2n(i,q):p
v=new A.ap(8,8)
u=B.c.k(q.f.c,w)?B.o:B.aY
t=new A.ap(8,8)
if(B.c.k(q.f.c,i.a))i=B.f
else i=B.a4.j(o?1:0.4)
j.push(new A.aO(1,B.Q,new A.B(O.y6,new P.jg(1,A.aB(!1,new A.aC(v,v,v,v),!0,A.t(B.v,A.d(h.b,p,p,p,p,p,new A.o(!0,i,p,p,p,p,14,B.E,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(u,p,p,new A.aC(t,t,t,t),p,p,B.k),p,p,p,p,p,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,g,p,p,p,p,p,p,p),p),p),p))}j=C.aYe(A.x(A.a([D.ekF,B.y,A.M(j,B.j,p,B.d,B.e,0,p,p)],m),B.n,p,B.d,B.e,0,B.i))
i=A.a([D.en_,B.y],m)
for(x=0;x<3;++x){h={}
g=D.cRT[x]
h.a=null
w=g.a
h.a=w
v=o?new C.d2o(h,q):p
u=new A.ap(8,8)
t=q.f.e===w?B.o.j(0.15):B.aY
h=q.f.e===h.a
s=new A.as(h?B.o:B.J,1,B.C,-1)
r=new A.ap(8,8)
if(h)h=B.a5
else h=B.a4.j(o?1:0.4)
i.push(new A.B(B.bU,A.aB(!1,new A.aC(u,u,u,u),!0,A.t(p,A.d(g.b,p,p,p,p,p,new A.o(!0,h,p,p,p,p,14,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(t,p,new A.br(s,s,s,s),new A.aC(r,r,r,r),p,p,B.k),p,p,p,p,Ag.jC,p,p,1/0),p,!0,p,p,p,p,p,p,p,p,p,p,p,v,p,p,p,p,p,p,p),p))}i=C.aYe(A.x(i,B.n,p,B.d,B.e,0,B.i))
h=q.x?p:q.gQu()
g=A.bU(B.o,p,p,p,p,B.f,p,p,p,p,new A.bf(A.r(12),B.z),p,p,p)
m=A.a([l,B.L,k,B.L,j,B.L,i,B.L,new A.ab(1/0,48,A.ct(q.x?B.lv:D.ehe,p,h,g),p)],m)
m.push(D.deX)
return E.Ip(p,!1,p,B.o,n,p,m,B.iz,"Lembretes de estudo")}}
C.Ky.prototype={
K(){return new C.aUp(D.acq,A.au(y.N))}}
C.aUp.prototype={
gt_(){var x=this.d
if(x===$){this.a.toString
x=this.d=new C.a7L()}return x},
gGo(){var x=this.e
if(x===$){this.a.toString
x=this.e=D.WJ}return x},
a2(){this.a7()
this.a.toString
this.ml()},
ml(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$ml=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(t.gt_().Ve(),$async$ml)
case 6:s=e
if(t.c!=null)t.l(new C.daE(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
if(t.c!=null)t.l(new C.daF(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$ml,w)},
gbzD(){var x=J.bO(this.f,new C.daM(this))
x=A.G(x,x.$ti.i("K.E"))
return x},
Qt(d){return this.b9b(d)},
bzA(){return this.Qt(null)},
b9b(d){var x=0,w=A.l(y.H),v=this,u
var $async$Qt=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.dk(B.x,null,new C.daC(v,d),null,u,!0,!0,!0,A7.dy,null,null,!1,!1,y.y),$async$Qt)
case 2:if(f===!0){u=v.c!=null
if(u)v.a.toString}else u=!1
if(u)v.ml()
return A.j(null,w)}})
return A.k($async$Qt,w)},
I6(d){return this.bbl(d)},
bbl(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$I6=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=d.a
m=n==null
l=m?d.r:n
k=r.r
if(!k.E(0,l)){x=1
break}u=4
x=7
return A.b(r.gt_().a4Z(d),$async$I6)
case 7:x=d.b&&!m?8:10
break
case 8:r.gGo()
x=11
return A.b(C.Ir(n),$async$I6)
case 11:x=9
break
case 10:x=12
return A.b(r.gGo().JH(d.aPn(!0)),$async$I6)
case 12:case 9:if(r.c!=null)r.l(new C.daD(r,d))
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
q=A.a2(j)
m=r.c
if(m!=null){o=A.n(q)
m.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d(o,null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
k.H(0,l)
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$I6,w)},
I8(d){return this.bov(d)},
bov(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$I8=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:m=s.c
m.toString
x=3
return A.b(E.aqw(m,"Excluir",'Tem certeza que deseja excluir o lembrete "'+d.gaWa()+'"? Esta a\xe7\xe3o n\xe3o pode ser desfeita.',"Excluir lembrete?"),$async$I8)
case 3:if(!f||s.c==null){x=1
break}u=5
x=8
return A.b(s.gt_().Uf(d),$async$I8)
case 8:m=d.a
x=m!=null?9:10
break
case 9:u=12
s.gGo()
x=15
return A.b(C.Ir(m),$async$I8)
case 15:u=5
x=14
break
case 12:u=11
l=t.pop()
r=A.a2(l)
q=A.am(l)
x=14
break
case 11:x=5
break
case 14:case 10:if(s.c==null){x=1
break}s.l(new C.daL(s,d))
s.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Lembrete removido",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
u=2
x=7
break
case 5:u=4
k=t.pop()
p=A.a2(k)
m=s.c
if(m!=null){n=A.n(p)
m.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d(n,null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))}x=7
break
case 4:x=2
break
case 7:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$I8,w)},
bzE(d){var x,w
if(!d.b)return"Desativado"
x=d.as
w=x==null?null:x.hU()
if(w==null)return"Agendando\u2026"
return"Pr\xf3ximo: "+X.yR[B.m.a4(A.nd(w),7)]+" "+E.dUm(w)},
ajA(d,e){var x=null,w=A.r(999)
return A.t(x,A.M(A.a([A.ak(d,B.a4,x,x,x,12),B.bD,A.d(e,x,x,x,x,x,A4.wo,x,x,x)],y.p),B.j,x,B.d,B.H,0,x,x),B.h,x,x,new A.u(B.aY,x,x,w,x,x,B.k),x,x,x,x,A_.f6,x,x,x)},
bzB(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.ah(B.a6,1),l=A.r(16),k=A.r(8),j=d.f
if(B.b.O(j==null?"":j,"http")){j.toString
j=A.hH(j,B.v,168,new C.daG(),B.b_,!1,n,n,n,n,n,B.ck,n)}else j=A.t(n,D.a3Z,B.h,B.aY.j(0.6),n,n,n,n,n,n,n,n,n,n)
j=A.dL(k,new A.ab(56,80,j,n),B.a3,n)
k=A.d(d.gaWa(),n,1,B.w,n,n,U.pB,n,n,n)
x=y.p
w=A.M(A.a([D.bxM,B.aS,A.d(d.w,n,n,n,n,n,B.hI,n,n,n)],x),B.j,n,B.d,B.e,0,n,n)
v=A.a([],x)
for(u=d.z,t=0;t<7;++t){s=B.c.k(u,t)?B.o.j(0.8):B.aY
r=new A.ap(6,6)
q=Y.p8[t]
p=B.c.k(u,t)?B.f:B.a4.j(0.5)
v.push(new A.B(A6.a_w,A.t(B.v,A.d(q,n,n,n,n,n,new A.o(!0,p,n,n,n,n,10,B.E,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.h,n,n,new A.u(s,n,n,new A.aC(r,r,r,r),n,n,B.k),n,20,n,n,n,n,n,20),n))}v=A.M(v,B.j,n,B.d,B.e,0,n,n)
u=A.a([],x)
s=d.Q
if(B.c.k(s,"push"))u.push(o.ajA(B.iz,"Push"))
if(B.c.k(s,"local"))u.push(o.ajA(D.a2K,"App"))
if(B.c.k(s,"horus_whatsapp"))u.push(o.ajA(B.fE,"WhatsApp"))
return A.t(n,A.x(A.a([A.aB(!1,n,!0,new A.B(B.af,A.M(A.a([j,B.W,A.a0(A.x(A.a([k,B.ad,w,B.Z,v,B.N,A.cv(B.aA,u,B.aM,n,0,6)],x),B.n,n,B.ap,B.e,0,B.i),1)],x),B.j,n,B.d,B.e,0,n,n),n),n,!0,n,n,n,n,n,n,n,n,n,n,n,new C.daH(o,d),n,n,n,n,n,n,n),A.t(n,A.M(A.a([A.aB(!1,n,!0,A.t(n,D.bwZ,B.h,n,n,new A.u(B.o.j(0.1),n,n,n,n,n,B.ag),n,28,n,n,n,n,n,28),B.b4,!0,n,n,n,n,n,n,n,n,n,n,n,new C.daI(o,d),n,n,n,n,n,n,n),B.W,A.a0(A.d(o.bzE(d),n,n,n,n,n,A0.awe,n,n,n),1),new C.WQ(d.b,new C.daJ(o,d),!0,n)],x),B.j,n,B.d,B.e,0,n,n),B.h,n,n,T.oc,n,n,n,n,B.eh,n,n,n)],x),B.j,n,B.d,B.e,0,B.i),B.a3,n,n,new A.u(B.x,n,m,l,n,n,B.k),n,n,n,n,n,n,n,n)},
aut(d,e,f,g){var x=null,w=this.x===f,v=g==null?B.o:g,u=A.ak(d,w?v:B.a5,x,x,x,28),t=w?B.E:B.S
return A.a0(A.aB(!1,x,!0,new A.B(L.kf,A.x(A.a([u,B.ak,A.d(e,x,x,x,x,x,A.af(x,x,w?v:B.a5,x,x,x,x,x,x,x,x,11,x,x,t,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),B.j,x,B.d,B.e,0,B.i),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.daB(this,f),x,x,x,x,x,x,x),1)},
aus(d,e,f){return this.aut(d,e,f,null)},
A(d){var x,w=this,v=null,u=w.gbzD(),t=w.x==="reading"?B.cZ:B.o,s=w.w?M.fh:v,r=A.r(16),q=t.j(0.05),p=A.r(16),o=y.p
p=A.a([A.aB(!1,r,!0,A.eO(A.t(B.v,A.M(A.a([A.ak(Ai.nj,t,v,v,v,20),B.P,A.d("Novo lembrete",v,v,v,v,v,A.af(v,v,t,v,v,v,v,v,v,v,v,v,v,v,B.a_,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],o),B.j,v,B.ap,B.e,0,v,v),B.h,v,v,new A.u(q,v,v,p,v,v,B.k),v,56,v,v,v,v,v,v),v,v,new C.aOJ(t,v),B.aZ),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.daR(w),v,v,v,v,v,v,v),B.y],o)
r=u.length
if(r===0)p.push(new A.B(Z.oF,A.x(A.a([A.ak(B.dN,B.a4.j(0.5),v,v,v,40),B.y,D.eg_],o),B.j,v,B.d,B.e,0,B.i),v))
else for(x=0;x<u.length;u.length===r||(0,A.I)(u),++x)p.push(new A.B(B.cf,w.bzB(u[x]),v))
s=A.a0(E.Ip(v,!1,v,B.o,s,v,p,v,"Meus Lembretes"),1)
r=B.x.j(0.95)
return A.by(v,v,A.x(A.a([s,A.t(v,A.cg(!0,A.aS(new A.b7(Aq.mR,new A.B(A5.Mz,A.M(A.a([w.aus(Aa.DS,"Todos","all"),w.aus(B.uJ,"Hor\xe1rio","time"),w.aut(B.aO,"Leitura","reading",B.cZ),A.a0(A.aB(!1,v,!0,D.dfA,v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.daS(d),v,v,v,v,v,v,v),1)],o),B.j,v,B.d,B.e,0,v,v),v),v),v,v,v),B.X,!1),B.h,v,v,new A.u(r,v,Ah.o8,A8.hQ,v,v,B.k),v,v,v,v,v,v,v,v)],o),B.j,v,B.d,B.e,0,B.i),v,v,v)}}
C.aOJ.prototype={
aK(d,e){var x,w,v,u,t,s,r,q,p,o,n=y.v,m=new A.bW($.aG().r,B.aq,null,null,A.a([],n))
m.L(new A.kb(A.d5(new A.ae(0,0,0+e.a,0+e.b),B.eF)))
x=A.b3()
x.r=this.b.j(0.5).gB(0)
x.b=B.bc
x.c=2
for(w=A.a76(m),v=A.a([],y.J),u=new A.a77(w,!1,v),t=w.a;u.t();){s=u.c
if(s===0||u.f)A.aF(A.k2('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--s
r=new A.W7(u,s)
q=0
for(;;){u.Dt()
p=v[s].b
p===$&&A.f()
if(!(q<p.a.length()))break
u.Dt()
p=v[s].b
p===$&&A.f()
o=B.m.U(q+6,0,p.a.length())
d.bt(new A.bW(t,w.b,null,new A.d0([r,q,o,!0]),A.a([],n)),x)
q+=11}}},
cK(d){return!d.b.u(0,this.b)}}
C.Sm.prototype={
K(){return new C.ahh()}}
C.ahh.prototype={
ga0W(){var x,w=this.e
if(w===$){x=this.a.e
w=x==null?null:x.w
w=this.e=w==null?"20:00":w}return w},
gIL(){var x,w=this.f
if(w===$){x=this.a.e
w=x==null?null:x.y
w=this.f=w==null?"daily":w}return w},
gxZ(){var x,w=this.r
if(w===$){x=this.a.e
w=x==null?null:x.z
w=this.r=w==null?C.eat("daily"):w}return w},
gQM(){var x,w,v=this.w
if(v===$){x=this.a.e
w=x==null
if((w?null:x.r.length!==0)===!0)x=x.r
else x=(w?null:x.e)!=null?"Ler "+A.n(x.e):"Rotina de leitura"
v=this.w=new A.cj(new A.em(x,B.dA,B.cr),$.ay())}return v},
p(){var x=this.gQM()
x.a1$=$.ay()
x.Y$=0
this.a5()},
gaEE(){var x,w,v,u=this,t=u.a.e
if(t==null)t=D.bYm
x=u.gQM().a.a
w=u.ga0W()
v=u.gIL()
return t.bWW(u.gxZ(),v,w,x)},
ku(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k
var $async$ku=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.x){x=1
break}if(r.gxZ().length===0){r.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Escolha ao menos 1 dia",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=1
break}if(B.b.q(r.gQM().a.a).length===0){r.c.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("A mensagem n\xe3o pode estar vazia",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
x=1
break}r.l(new C.cb2(r))
u=4
x=7
return A.b(r.a.c.FJ(r.gaEE()),$async$ku)
case 7:q=e
p=r.gaEE().amo(q)
n=p.b
m=r.a
x=n?8:10
break
case 8:x=11
return A.b(m.d.JH(p),$async$ku)
case 11:x=9
break
case 10:m.toString
x=12
return A.b(C.Ir(q),$async$ku)
case 12:case 9:n=r.c
if(n==null){s=[1]
x=5
break}n.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Lembrete salvo!",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
n=r.c
n.toString
A.ad(n,!1).aG(!0)
s.push(6)
x=5
break
case 4:u=3
k=t.pop()
o=A.a2(k)
n=r.c
if(n!=null){m=A.n(o instanceof A.iS?"fa\xe7a login":o)
n.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Erro ao salvar: "+m,null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new C.cb3(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$ku,w)},
I7(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$I7=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=s.a.e
l=m
if((l==null?null:l.a)==null){x=1
break}l=s.c
l.toString
x=3
return A.b(E.aqw(l,"Apagar",null,"Apagar este lembrete?"),$async$I7)
case 3:if(!e||s.c==null){x=1
break}u=5
l=s.a.c
o=m
o.toString
x=8
return A.b(l.Uf(o),$async$I7)
case 8:u=10
s.a.toString
l=m.a
l.toString
x=13
return A.b(C.Ir(l),$async$I7)
case 13:u=5
x=12
break
case 10:u=9
k=t.pop()
r=A.a2(k)
q=A.am(k)
x=12
break
case 9:x=5
break
case 12:u=2
x=7
break
case 5:u=4
j=t.pop()
p=A.a2(j)
l=s.c
if(l!=null){o=A.n(p instanceof A.iS?"fa\xe7a login":p)
l.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Erro ao excluir: "+o,null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))}x=1
break
x=7
break
case 4:x=2
break
case 7:l=s.c
if(l==null){x=1
break}l.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Lembrete removido",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
l=s.c
l.toString
A.ad(l,!1).aG(!0)
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$I7,w)},
ahe(d,e,f,g){var x=null
return A.aB(!1,x,!0,new A.B(B.af,A.M(A.a([A.ak(d,B.a4,x,x,x,20),B.W,A.d(e,x,x,x,x,x,B.dB,x,x,x),B.bH,new A.bP(1,B.ao,A.d(f,x,1,B.w,x,x,K.hq,x,x,x),x),B.P,A.ak(B.bX,B.a4.j(0.5),x,x,x,16)],y.p),B.j,x,B.d,B.e,0,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x)},
adJ(d){var x=null
return new A.B(B.l7,A.M(A.a([new A.dK(new C.cb_(this),"Voltar",x),B.W,A.d(d,x,x,x,x,x,Am.wl,x,x,x)],y.p),B.j,x,B.d,B.e,0,x,x),x)},
aeu(){var x=null
return new A.B(B.af,new A.ab(1/0,48,A.ct(D.ebH,x,new C.cb1(this),A.bU(B.o,x,x,x,x,B.f,x,x,x,x,new A.bf(A.r(12),B.z),x,x,x)),x),x)},
A(d){var x,w,v=this,u=null,t=A.ac(d,B.Y,y.l).w,s=A.t(u,u,B.h,u,u,new A.u(B.a4.j(0.3),u,u,A.r(999),u,u,B.k),u,6,u,Af.a_K,u,u,u,40)
switch(v.d){case"horario":x=v.bSz()
break
case"repetir":x=v.bSC()
break
case"mensagem":x=v.bSA()
break
default:x=v.bSB()
break}w=y.p
return new A.ab(u,t.a.b*0.9,new A.aN(B.V,u,B.a0,B.t,A.a([A.x(A.a([s,A.a0(x,1)],w),B.j,u,B.d,B.e,0,B.i),A.bh(u,A.aB(!1,u,!0,A.t(u,D.btv,B.h,u,u,new A.u(B.aY.j(0.8),u,u,u,u,u,B.ag),u,36,u,u,u,u,u,36),B.b4,!0,u,u,u,u,u,u,u,u,u,u,u,new C.cbj(d),u,u,u,u,u,u,u),u,u,u,16,12,u)],w),u),u)},
bSB(){var x,w=this,v=null,u=w.a.e,t=A.d((u==null?v:u.a)!=null?"Editar Lembrete":"Novo Lembrete",v,v,v,v,v,Q.Tr,v,v,v),s=B.aY.j(0.4),r=A.ah(B.a6,1),q=A.r(16),p=y.p
q=A.t(v,A.x(A.a([w.ahe(H.ld,"Hor\xe1rio",w.ga0W(),new C.cbb(w)),D.a_8,w.ahe(B.jF,"Repetir",C.eQP(w.gIL()),new C.cbc(w)),D.a_8,w.ahe(B.qW,"Mensagem",w.gQM().a.a,new C.cbd(w))],p),B.j,v,B.d,B.e,0,B.i),B.a3,v,v,new A.u(s,v,r,q,v,v,B.k),v,v,v,v,v,v,v,v)
r=B.aY.j(0.4)
s=A.ah(B.a6,1)
x=A.r(16)
x=A.a0(A.bo(!0,v,A.a([t,B.aD,D.e9U,B.aK,q,B.aK,A.h1(A.t(v,A.M(A.a([D.bsi,B.W,D.b93,D.bzH],p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.u(r,v,s,x,v,v,B.k),v,v,v,v,B.af,v,v,v),v,0.7)],p),v,v,Ap.a0F,v,v,B.A,!1),1)
s=A.a([],p)
u=w.a.e
if((u==null?v:u.a)!=null)B.c.v(s,A.a([A.aB(!1,A.r(12),!0,A.t(v,D.brL,B.h,v,v,new A.u(B.o.j(0.1),v,v,A.r(12),v,v,B.k),v,48,v,v,v,v,v,48),v,!0,v,v,v,v,v,v,v,v,v,v,v,w.gbzC(),v,v,v,v,v,v,v),B.P],p))
u=w.x?v:w.gQu()
t=A.bU(B.o,v,v,v,v,B.f,v,v,v,v,new A.bf(A.r(12),B.z),v,v,v)
s.push(A.a0(new A.ab(v,48,A.ct(w.x?B.lv:D.ejq,v,u,t),v),1))
return A.x(A.a([x,A.t(v,A.M(s,B.j,v,B.d,B.e,0,v,v),B.h,v,v,T.oc,v,v,v,v,B.af,v,v,v)],p),B.j,v,B.d,B.e,0,B.i)},
bSz(){var x,w,v,u,t,s,r=this,q=null,p=r.ga0W().split(":"),o=A.b9(B.c.gN(p),q)
if(o==null)o=20
if(p.length>1){x=A.b9(p[1],q)
if(x==null)x=0}else x=0
w=r.adJ("Hor\xe1rio")
v=A.r(16)
u=B.aY.j(0.4)
t=A.ah(B.a6,1)
s=A.r(16)
return A.x(A.a([w,A.a0(new A.B(D.b5r,A.aS(A.aB(!1,v,!0,A.t(q,A.d(r.ga0W(),q,q,q,q,q,D.e2C,B.I,q,q),B.h,q,q,new A.u(u,q,t,s,q,q,B.k),q,q,q,q,V.ke,q,q,1/0),q,!0,q,q,q,q,q,q,q,q,q,q,q,new C.cb5(r,new F.e9(o,x)),q,q,q,q,q,q,q),q,q,q),q),1),r.aeu()],y.p),B.j,q,B.d,B.e,0,B.i)},
bSC(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.adJ("Repetir"),l=y.p,k=A.a([],l)
for(x=0;x<4;++x){w={}
v=D.c6q[x]
w.a=null
w.a=v.a
u=new A.ap(12,12)
t=o.gIL()===w.a?B.o.j(0.1):B.aY.j(0.4)
s=new A.as(o.gIL()===w.a?B.o:B.a6,1,B.C,-1)
r=new A.ap(12,12)
q=o.gIL()===w.a?B.bP:B.a5
k.push(new A.B(B.bU,A.aB(!1,new A.aC(u,u,u,u),!0,A.t(n,A.d(v.b,n,n,n,n,n,new A.o(!0,q,n,n,n,n,16,B.a_,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.h,n,n,new A.u(t,n,new A.br(s,s,s,s),new A.aC(r,r,r,r),n,n,B.k),n,n,n,n,B.af,n,n,1/0),n,!0,n,n,n,n,n,n,n,n,n,n,n,new C.cbh(w,o),n,n,n,n,n,n,n),n))}if(o.gIL()==="custom"){w=A.a([],l)
for(x=0;x<7;++x){v={}
u=D.cjx[x]
v.a=null
v.a=u.a
t=new A.ap(8,8)
r=B.c.k(o.gxZ(),v.a)?B.o:B.aY
s=new A.as(B.c.k(o.gxZ(),v.a)?B.o:B.a6,1,B.C,-1)
q=new A.ap(8,8)
p=B.c.k(o.gxZ(),v.a)?B.f:B.a4
w.push(new A.aO(1,B.Q,new A.B(O.y6,new P.jg(1,A.aB(!1,new A.aC(t,t,t,t),!0,A.t(B.v,A.d(u.b,n,n,n,n,n,new A.o(!0,p,n,n,n,n,14,B.E,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.h,n,n,new A.u(r,n,new A.br(s,s,s,s),new A.aC(q,q,q,q),n,n,B.k),n,n,n,n,n,n,n,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,new C.cbi(v,o),n,n,n,n,n,n,n),n),n),n))}k.push(new A.B(Ad.jB,A.M(w,B.j,n,B.d,B.e,0,n,n),n))}return A.x(A.a([m,A.a0(A.bo(!0,n,k,n,n,A2.a0o,n,n,B.A,!1),1),o.aeu()],l),B.j,n,B.d,B.e,0,B.i)},
bSA(){var x=this,w=null
return A.x(A.a([x.adJ("Mensagem"),A.a0(new A.B(Al.Ms,A.cT(w,B.r,!1,w,!0,B.t,w,A.cV(),x.gQM(),w,w,w,w,w,2,D.bzE,B.D,!0,w,w,!0,w,!0,w,B.aJ,w,w,w,w,w,w,w,w,w,w,w,w,!1,"\u2022",w,new C.cb7(x),w,w,w,!1,w,w,!1,w,!0,w,B.an,w,w,w,w,w,w,w,w,w,w,w,D.e1q,!0,B.ai,B.A2,B.aR,w,w,w,w),w),1),x.aeu()],y.p),B.j,w,B.d,B.e,0,B.i)}}
C.KL.prototype={
K(){return new C.amS(D.Ru,D.acj)}}
C.amS.prototype={
gt_(){var x=this.d
if(x===$){this.a.toString
x=this.d=new C.a7L()}return x},
ga0l(){var x,w=this.f
if(w===$){x=this.e
w=this.f=new A.cj(new A.em(x.a,B.dA,B.cr),$.ay())}return w},
a2(){this.a7()
this.a.toString
this.ml()},
p(){var x=this.ga0l()
x.a1$=$.ay()
x.Y$=0
this.a5()},
ml(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p
var $async$ml=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=t.gt_()
x=6
return A.b(A.ez(A.a([r.a9y(),r.a7H()],y.D),!1,y.K),$async$ml)
case 6:s=e
if(t.c!=null)t.l(new C.dhb(t,s))
v=1
x=5
break
case 3:v=2
p=u.pop()
if(t.c!=null)t.l(new C.dhc(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$ml,w)},
ku(){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n
var $async$ku=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:s.l(new C.dhd(s))
v=3
x=6
return A.b(s.gt_().Xc(s.e.bWR(B.b.q(s.ga0l().a.a))),$async$ku)
case 6:q=s.c
if(q!=null)q.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d("Prefer\xeancias salvas.",null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
n=u.pop()
r=A.a2(n)
q=s.c
if(q!=null){o=r instanceof A.iS?"Fa\xe7a login":A.n(r)
q.a_(y.q).f.aJ(A.cK(null,null,null,null,null,B.t,null,A.d(o,null,null,null,null,null,null,null,null,null),null,B.ac,null,null,null,null,null,null,null,null,null,null))}t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.l(new C.dhe(s))
x=t.pop()
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$ku,w)},
aha(d,e,f,g){var x=null,w=y.p
return new A.B(L.kf,A.M(A.a([A.a0(A.x(A.a([A.d(d,x,x,x,x,x,D.dZp,x,x,x),B.aD,A.d(e,x,x,x,x,x,I.br,x,x,x)],w),B.n,x,B.d,B.e,0,B.i),1),A.aE4(x,B.f,x,B.o,!1,B.D,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x,x,f)],w),B.j,x,B.d,B.e,0,x,x),x)},
bxn(d){var x
switch(d){case"sent":x=An.a3K
break
case"error":x=D.buo
break
default:x=D.bqZ
break}return x},
blq(d){var x
if(d==null)return""
x=d.hU()
return B.b.aM(B.m.n(A.d9(x)),2,"0")+"/"+B.b.aM(B.m.n(A.cB(x)),2,"0")+"/"+A.cH(x)+", "+E.dUm(x)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.e.b.split(":"),h=A.b9(B.c.gN(i),j)
if(h==null)h=9
if(i.length>1){x=A.b9(i[1],j)
if(x==null)x=0}else x=0
w=k.w?M.fh:j
v=y.p
u=A.a0(A.x(A.a([D.edy,B.ak,A.cT(j,B.r,!1,j,!0,B.t,j,A.cV(),k.ga0l(),j,j,j,j,j,2,D.bzs,B.D,!0,j,j,!0,j,!1,j,B.aJ,j,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,B.an,j,j,j,j,j,j,j,j,j,j,j,B.t0,!0,B.ai,j,B.aR,j,j,j,j),B.ad,D.edb],v),B.n,j,B.d,B.e,0,B.i),1)
t=A.r(12)
s=A.ah(B.a6,1)
r=A.r(12)
x=A.M(A.a([u,B.W,A.a0(A.x(A.a([D.eiA,B.ak,A.aB(!1,t,!0,A.t(B.ab,A.d(k.e.b,j,j,j,j,j,B.t0,j,j,j),B.h,j,j,new A.u(B.aY,j,s,r,j,j,B.k),j,44,j,j,B.dX,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.dhj(k,d,new F.e9(h,x)),j,j,j,j,j,j,j)],v),B.n,j,B.d,B.e,0,B.i),1)],v),B.n,j,B.d,B.e,0,j,j)
h=k.e
r=k.aha("Push (celular)","Notifica\xe7\xf5es no aparelho.",h.c,new C.dhk(k))
s=k.aha("WhatsApp (Horus)","Requer n\xfamero verificado no Horus.",h.d,new C.dhl(k))
h=k.aha("Avisar quando um envio falhar","Cria um aviso no app se push/WhatsApp n\xe3o sair mesmo ap\xf3s novas tentativas.",h.e,new C.dhm(k))
u=k.x?j:k.gQu()
t=A.bU(B.o,j,j,j,j,B.f,j,j,j,j,j,j,j,j)
h=A.a([C.aYe(A.x(A.a([D.eaB,B.L,x,B.y,r,s,h,B.L,new A.ab(1/0,44,A.ct(k.x?B.lv:D.enK,j,u,t),j)],v),B.n,j,B.d,B.e,0,B.i)),B.jp,D.eof,B.ad,D.eme,B.y],v)
if(J.bG(k.r)){x=B.x.j(0.4)
u=A.ah(B.a6,1)
t=A.r(16)
h.push(A.t(j,A.x(A.a([A.ak(H.ld,B.a4.j(0.4),j,j,j,24),B.N,D.edM],v),B.j,j,B.d,B.e,0,B.i),B.h,j,j,new A.u(x,j,u,t,j,j,B.k),j,j,j,j,B.cd,j,j,1/0))}else for(x=J.aj(k.r);x.t();){u=x.gC(x)
q=new A.as(B.a6,1,B.C,-1)
t=new A.ap(12,12)
s=u.d
r=k.bxn(s)
p=u.w
if(p==null)p=u.r
p=A.d(p==null?"Lembrete":p,j,1,B.w,j,j,D.TY,j,j,j)
o=u.gaar()
n=u.c
m=k.blq(u.x)
l=u.f
l=l>0?" \xb7 retry "+l:""
l=A.a([p,A.d(o+" \xb7 "+n+" \xb7 "+m+l,j,j,j,j,j,I.br,j,j,j)],v)
if(s!=="sent"&&u.e!=null){u=u.e
u.toString
l.push(new A.B(Ae.m1,A.d(u,j,j,j,j,j,D.e7P,j,j,j),j))}h.push(new A.B(B.bU,A.t(j,new A.aV(B.F,B.d,B.e,B.n,j,B.i,j,0,A.a([new A.B(Ab.iv,r,j),B.P,new A.aO(1,B.Q,A.x(l,B.n,j,B.d,B.e,0,B.i),j)],v),j),B.h,j,j,new A.u(B.x,j,new A.br(q,q,q,q),new A.aC(t,t,t,t),j,j,B.k),j,j,j,j,B.bg,j,j,j),j))}return E.Ip(j,!1,j,B.o,w,j,h,j,"Prefer\xeancias de lembretes")}}
var z=a.updateTypes(["a9<~>()","C(ul)","p(ul,ul)","Sm(D)"])
C.b7J.prototype={
$1(d){return A.n(d)},
$S:24}
C.b7K.prototype={
$1(d){return B.c.aP(D.a9b,new C.b7I(d))},
$S:1}
C.b7I.prototype={
$1(d){return d.a===this.a},
$S:287}
C.bkS.prototype={
$1(d){return typeof d=="number"?B.l.a8(d):A.b9(A.n(d),null)},
$S:540}
C.bkT.prototype={
$1(d){return d>=0&&d<=6},
$S:39}
C.bkU.prototype={
$1(d){return A.n(d)},
$S:24}
C.bfa.prototype={
$2(d,e){var x,w=e.at
if(w==null)w=A.di(0,1,1,0,0,0)
x=d.at
return w.ab(0,x==null?A.di(0,1,1,0,0,0):x)},
$S:z+2}
C.bk0.prototype={
$0(){var x=this.a
return x.d.$1(!x.c)},
$S:0}
C.d2c.prototype={
$0(){var x,w=this.b
if(w!=null){x=this.a
x.r=x.f=w}this.a.w=!1},
$S:0}
C.d2d.prototype={
$0(){return this.a.w=!1},
$S:0}
C.d2e.prototype={
$0(){return this.a.x=!0},
$S:0}
C.d2f.prototype={
$0(){var x=this.b
x.r=x.f=x.f.amo(this.a.a)},
$S:0}
C.d2g.prototype={
$0(){return this.a.x=!1},
$S:0}
C.d2l.prototype={
$1(d){var x=this.a
return x.l(new C.d2k(x,d))},
$S:6}
C.d2k.prototype={
$0(){var x=this.a
return x.f=x.f.aPm(this.b)},
$S:0}
C.d2m.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:s=v.a
r=s.f.d.split(":")
q=A.b9(B.c.gN(r),null)
if(q==null)q=20
if(r.length>1){u=A.b9(r[1],null)
if(u==null)u=0}else u=0
x=2
return A.b(F.Mv(v.b,new F.e9(q,u)),$async$$0)
case 2:t=e
if(t!=null&&s.c!=null)s.l(new C.d2j(s,t))
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:3}
C.d2j.prototype={
$0(){var x=this.a,w=this.b
return x.f=x.f.bWJ(B.b.aM(B.m.n(w.a),2,"0")+":"+B.b.aM(B.m.n(w.b),2,"0"))},
$S:0}
C.d2n.prototype={
$0(){var x=this.b
return x.l(new C.d2i(this.a,x))},
$S:0}
C.d2i.prototype={
$0(){var x=this.b,w=A.G(x.f.c,y.N),v=this.a,u=B.c.k(w,v.a)
v=v.a
if(u)B.c.H(w,v)
else w.push(v)
x.f=x.f.bWF(w)},
$S:0}
C.d2o.prototype={
$0(){var x=this.b
return x.l(new C.d2h(this.a,x))},
$S:0}
C.d2h.prototype={
$0(){var x=this.b
return x.f=x.f.bWM(this.a.a)},
$S:0}
C.daE.prototype={
$0(){var x=this.a
x.f=this.b
x.w=!1},
$S:0}
C.daF.prototype={
$0(){return this.a.w=!1},
$S:0}
C.daM.prototype={
$1(d){var x=this.a.x
if(x==="reading")return d.c!=null
if(x==="time")return d.c==null
return!0},
$S:z+1}
C.daC.prototype={
$1(d){var x=this.a
return new C.Sm(x.gt_(),x.gGo(),this.b,null)},
$S:z+3}
C.daD.prototype={
$0(){var x,w,v,u,t=this.a,s=A.a([],y.s)
for(w=J.aj(t.f),v=this.b.a;w.t();){x=w.gC(w)
u=x.a==v?x.aPn(!x.b):x
J.bi(s,u)}t.f=s},
$S:0}
C.daL.prototype={
$0(){var x=this.a,w=J.bO(x.f,new C.daK(this.b))
w=A.G(w,w.$ti.i("K.E"))
return x.f=w},
$S:0}
C.daK.prototype={
$1(d){return d.a!=this.a.a},
$S:z+1}
C.daH.prototype={
$0(){return this.a.Qt(this.b)},
$S:0}
C.daG.prototype={
$3(d,e,f){var x=null
return A.t(x,D.a3Z,B.h,B.aY,x,x,x,x,x,x,x,x,x,x)},
$S:42}
C.daI.prototype={
$0(){return this.a.I8(this.b)},
$S:0}
C.daJ.prototype={
$1(d){return this.a.I6(this.b)},
$S:6}
C.daB.prototype={
$0(){var x=this.a
return x.l(new C.daA(x,this.b))},
$S:0}
C.daA.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.daR.prototype={
$0(){return this.a.bzA()},
$S:0}
C.daS.prototype={
$0(){var x=this.a,w=A.bk(new C.daQ(x),null,y.z)
return A.ad(x,!1).ai(w)},
$S:0}
C.daQ.prototype={
$1(d){var x=this.a
return new A.yz(new C.daO(x),new C.daP(x),A.TN(x,null),null)},
$S:206}
C.daO.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
C.daP.prototype={
$2(d,e){var x=A.bk(new C.daN(d,e),null,y.z)
return A.ad(this.a,!1).ai(x)},
$S:30}
C.daN.prototype={
$1(d){return new A.uO(this.a,this.b,null,null,null)},
$S:116}
C.cb2.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cb3.prototype={
$0(){return this.a.x=!1},
$S:0}
C.cb_.prototype={
$0(){var x=this.a
return x.l(new C.caZ(x))},
$S:0}
C.caZ.prototype={
$0(){return this.a.d="main"},
$S:0}
C.cb1.prototype={
$0(){var x=this.a
return x.l(new C.cb0(x))},
$S:0}
C.cb0.prototype={
$0(){return this.a.d="main"},
$S:0}
C.cbj.prototype={
$0(){A.ad(this.a,!1).aG(!1)
return null},
$S:0}
C.cbb.prototype={
$0(){var x=this.a
return x.l(new C.cba(x))},
$S:0}
C.cba.prototype={
$0(){return this.a.d="horario"},
$S:0}
C.cbc.prototype={
$0(){var x=this.a
return x.l(new C.cb9(x))},
$S:0}
C.cb9.prototype={
$0(){return this.a.d="repetir"},
$S:0}
C.cbd.prototype={
$0(){var x=this.a
return x.l(new C.cb8(x))},
$S:0}
C.cb8.prototype={
$0(){return this.a.d="mensagem"},
$S:0}
C.cb5.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=v.a
s=t.c
s.toString
x=2
return A.b(F.Mv(s,v.b),$async$$0)
case 2:u=e
if(u!=null&&t.c!=null)t.l(new C.cb4(t,u))
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:3}
C.cb4.prototype={
$0(){var x=this.b
return this.a.e=B.b.aM(B.m.n(x.a),2,"0")+":"+B.b.aM(B.m.n(x.b),2,"0")},
$S:0}
C.cbh.prototype={
$0(){var x=this.b
return x.l(new C.cbg(this.a,x))},
$S:0}
C.cbg.prototype={
$0(){var x=this.b,w=x.f=this.a.a
if(w!=="custom")x.r=C.eat(w)},
$S:0}
C.cbi.prototype={
$0(){var x=this.b
return x.l(new C.cbf(this.a,x))},
$S:0}
C.cbf.prototype={
$0(){var x,w,v=this.b,u=this.a
if(B.c.k(v.gxZ(),u.a)){x=v.gxZ()
w=A.a_(x).i("R<1>")
u=A.G(new A.R(x,new C.cbe(u),w),w.i("K.E"))}else{x=A.G(v.gxZ(),y.r)
x.push(u.a)
u=x}v.r=u},
$S:0}
C.cbe.prototype={
$1(d){return d!==this.a.a},
$S:39}
C.cb7.prototype={
$1(d){return this.a.l(new C.cb6())},
$S:2}
C.cb6.prototype={
$0(){},
$S:0}
C.dhb.prototype={
$0(){var x=this.a,w=this.b,v=J.P(w)
x.e=y.e.a(v.h(w,0))
x.ga0l().sd2(0,x.e.a)
x.r=y.w.a(v.h(w,1))
x.w=!1},
$S:0}
C.dhc.prototype={
$0(){return this.a.w=!1},
$S:0}
C.dhd.prototype={
$0(){return this.a.x=!0},
$S:0}
C.dhe.prototype={
$0(){return this.a.x=!1},
$S:0}
C.dhj.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(F.Mv(v.b,v.c),$async$$0)
case 2:t=e
if(t!=null&&v.a.c!=null){u=v.a
u.l(new C.dhi(u,t))}return A.j(null,w)}})
return A.k($async$$0,w)},
$S:3}
C.dhi.prototype={
$0(){var x=this.a,w=this.b
return x.e=x.e.bWE(B.b.aM(B.m.n(w.a),2,"0")+":"+B.b.aM(B.m.n(w.b),2,"0"))},
$S:0}
C.dhk.prototype={
$1(d){var x=this.a
return x.l(new C.dhh(x,d))},
$S:6}
C.dhh.prototype={
$0(){var x=this.a
return x.e=x.e.bWO(this.b)},
$S:0}
C.dhl.prototype={
$1(d){var x=this.a
return x.l(new C.dhg(x,d))},
$S:6}
C.dhg.prototype={
$0(){var x=this.a
return x.e=x.e.bWK(this.b)},
$S:0}
C.dhm.prototype={
$1(d){var x=this.a
return x.l(new C.dhf(x,d))},
$S:6}
C.dhf.prototype={
$0(){var x=this.a
return x.e=x.e.bWH(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u
x(C.amo.prototype,"gQu","ku",0)
var w
x(w=C.ahh.prototype,"gQu","ku",0)
x(w,"gbzC","I7",0)
x(C.amS.prototype,"gQu","ku",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Q,[C.Vz,C.ul,C.Yj,C.a6F,C.a7L,C.b0I])
x(A.bV,[C.b7J,C.b7K,C.b7I,C.bkS,C.bkT,C.bkU,C.d2l,C.daM,C.daC,C.daK,C.daG,C.daJ,C.daQ,C.daN,C.cbe,C.cb7,C.dhk,C.dhl,C.dhm])
x(A.cI,[C.bfa,C.daP])
w(C.WQ,A.Z)
x(A.ci,[C.bk0,C.d2c,C.d2d,C.d2e,C.d2f,C.d2g,C.d2k,C.d2m,C.d2j,C.d2n,C.d2i,C.d2o,C.d2h,C.daE,C.daF,C.daD,C.daL,C.daH,C.daI,C.daB,C.daA,C.daR,C.daS,C.daO,C.cb2,C.cb3,C.cb_,C.caZ,C.cb1,C.cb0,C.cbj,C.cbb,C.cba,C.cbc,C.cb9,C.cbd,C.cb8,C.cb5,C.cb4,C.cbh,C.cbg,C.cbi,C.cbf,C.cb6,C.dhb,C.dhc,C.dhd,C.dhe,C.dhj,C.dhi,C.dhh,C.dhg,C.dhf])
x(A.Y,[C.Kq,C.Ky,C.Sm,C.KL])
x(A.a6,[C.amo,C.aUp,C.ahh,C.amS])
w(C.aOJ,A.ke)})()
A.bE(b.typeUniverse,JSON.parse('{"Sm":{"Y":[],"m":[]},"WQ":{"Z":[],"m":[]},"Kq":{"Y":[],"m":[]},"amo":{"a6":["Kq"]},"Ky":{"Y":[],"m":[]},"aUp":{"a6":["Ky"]},"aOJ":{"b5":[]},"ahh":{"a6":["Sm"]},"KL":{"Y":[],"m":[]},"amS":{"a6":["KL"]}}'))
var y=(function rtii(){var x=A.J
return{J:x("q<dNB>"),Z:x("q<a6F>"),D:x("q<a9<Q>>"),s:x("q<ul>"),v:x("q<fe>"),L:x("q<+(c,c)>"),S:x("q<c>"),p:x("q<m>"),t:x("q<p>"),w:x("L<a6F>"),T:x("L<ul>"),j:x("L<@>"),M:x("L<p>"),f:x("U<@,@>"),l:x("d4"),K:x("Q"),e:x("Yj"),N:x("c"),X:x("e_<p>"),q:x("fl"),y:x("C"),z:x("@"),r:x("p"),U:x("Vz?"),u:x("c?"),I:x("p?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aLL=new A.bt(0,B.ar,A9.KH,B.O,4)
D.cbM=x([D.aLL],A.J("q<bt>"))
D.aJ4=new A.u(B.f,null,null,null,D.cbM,null,B.ag)
D.WJ=new C.b0I()
D.ckn=x(["seg","ter","qua","qui","sex"],y.S)
D.b_e=new C.Vz(null,!0,D.ckn,"20:00","geral")
D.a_8=new A.hL(1,null,16,16,null,null)
D.b5r=new A.O(20,0,20,48)
D.ec9=new A.F("Ativar lembretes",null,B.iQ,null,null,null,null,null,null,null,null)
D.ekq=new A.F("Notifica\xe7\xe3o recorrente pra te lembrar de estudar.",null,I.br,null,null,null,null,null,null,null,null)
D.cp5=x([D.ec9,B.aD,D.ekq],y.p)
D.aYH=new A.eb(B.A,B.d,B.e,B.n,null,B.i,null,0,D.cp5,null)
D.b8z=new A.aO(1,B.Q,D.aYH,null)
D.eiU=new A.F("Alarme no celular",null,B.dB,null,null,null,null,null,null,null,null)
D.ebN=new A.F("Notifica\xe7\xe3o padr\xe3o ativada",null,R.hp,null,null,null,null,null,null,null,null)
D.c8b=x([D.eiU,B.aD,D.ebN],y.p)
D.aYW=new A.eb(B.A,B.d,B.e,B.n,null,B.i,null,0,D.c8b,null)
D.b93=new A.aO(1,B.Q,D.aYW,null)
D.a2K=new A.ag(62377,"MaterialIcons",!1)
D.bqZ=new A.a4(A1.nr,16,B.al,null,null,null)
D.brL=new A.a4(S.jD,20,B.f_,null,null,null)
D.bsi=new A.a4(D.a2K,20,B.a4,null,null,null)
D.btv=new A.a4(B.cL,20,B.a4,null,null,null)
D.buo=new A.a4(Q.a2s,16,B.o,null,null,null)
D.a3Z=new A.a4(B.aO,24,B.a4,null,null,null)
D.bwZ=new A.a4(S.jD,14,B.o,null,null,null)
D.bxM=new A.a4(H.ld,14,B.a4,null,null,null)
D.bzs=new A.fM(null,null,null,null,null,null,null,null,null,null,null,"America/Sao_Paulo",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.bzE=new A.fM(null,null,null,null,null,null,null,null,null,null,null,"Ex: Preciso estudar Direito Penal...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.bzH=new C.WQ(!0,null,!0,null)
D.a6C=x([0,1,2,3,4,5,6],y.t)
D.cC3=x(["local"],y.S)
D.bYm=new C.ul(null,!0,null,null,null,null,"Rotina de leitura","20:00","America/Sao_Paulo","daily",D.a6C,D.cC3,null,null)
D.c_O=x([0,6],y.t)
D.dAA=new A.X("daily","Todos os dias")
D.dyM=new A.X("weekdays","Dias da semana")
D.dwu=new A.X("weekends","Fins de semana")
D.dy1=new A.X("custom","Personalizado")
D.c6q=x([D.dAA,D.dyM,D.dwu,D.dy1],y.L)
D.dzX=new A.X("seg","S")
D.dA7=new A.X("ter","T")
D.dzJ=new A.X("qua","Q")
D.dzK=new A.X("qui","Q")
D.dzZ=new A.X("sex","S")
D.dzV=new A.X("sab","S")
D.dya=new A.X("dom","D")
D.a9b=x([D.dzX,D.dA7,D.dzJ,D.dzK,D.dzZ,D.dzV,D.dya],y.L)
D.du3=new A.X(0,"D")
D.duk=new A.X(1,"S")
D.dut=new A.X(2,"T")
D.duB=new A.X(3,"Q")
D.duK=new A.X(4,"Q")
D.duM=new A.X(5,"S")
D.duU=new A.X(6,"S")
D.cjx=x([D.du3,D.duk,D.dut,D.duB,D.duK,D.duM,D.duU],A.J("q<+(p,c)>"))
D.cn2=x([1,2,3,4,5],y.t)
D.acj=x([],y.Z)
D.acq=x([],y.s)
D.cHm=x(["push"],y.S)
D.dwz=new A.X("geral","Geral, motivacional")
D.dzp=new A.X("oab","Foco OAB")
D.dzN=new A.X("concurso","Foco Concurso")
D.cRT=x([D.dwz,D.dzp,D.dzN],y.L)
D.ei_=new A.F("Lembretes locais s\xf3 funcionam no app instalado (Android/iOS).",null,Ak.Tm,B.I,null,null,null,null,null,null,null)
D.deX=new A.B(W.a08,D.ei_,null)
D.bvD=new A.a4(Ac.iy,28,null,null,null,null)
D.egU=new A.F("\xc1reas",null,Ao.At,null,null,null,null,null,null,null,null)
D.cJo=x([D.bvD,B.ak,D.egU],y.p)
D.aYo=new A.eb(B.A,B.d,B.e,B.j,null,B.i,null,0,D.cJo,null)
D.dfA=new A.B(L.kf,D.aYo,null)
D.Ru=new C.Yj("America/Sao_Paulo","09:00",!0,!1,!0)
D.brD=new A.a4(H.ld,16,B.o,null,null,null)
D.egY=new A.F("Hor\xe1rio",null,B.iQ,null,null,null,null,null,null,null,null)
D.c9i=x([D.brD,B.P,D.egY],y.p)
D.dHZ=new A.aV(B.F,B.d,B.e,B.j,null,B.i,null,0,D.c9i,null)
D.dZp=new A.o(!0,null,null,null,null,null,15,B.aN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1q=new A.o(!0,null,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2C=new A.o(!0,null,null,null,null,null,48,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,N.OV,null,null)
D.TY=new A.o(!0,null,null,null,null,null,14,B.aN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7P=new A.o(!0,B.bP,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e9U=new A.F("Configure as op\xe7\xf5es do seu lembrete.",null,K.hq,null,null,null,null,null,null,null,null)
D.aw0=new A.o(!0,null,null,"PlusJakartaSans",null,null,18,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.eaB=new A.F("Sua conta",null,D.aw0,null,null,null,null,null,null,null,null)
D.ebH=new A.F("Confirmar",null,U.pB,null,null,null,null,null,null,null,null)
D.edb=new A.F("Detectado: America/Sao_Paulo",null,R.hp,null,null,null,null,null,null,null,null)
D.edy=new A.F("Fuso hor\xe1rio",null,D.TY,null,null,null,null,null,null,null,null)
D.edM=new A.F("Nenhum disparo registrado ainda.",null,K.hq,null,null,null,null,null,null,null,null)
D.eg_=new A.F("Ainda sem lembretes nesta categoria.",null,K.hq,null,null,null,null,null,null,null,null)
D.ehe=new A.F("Salvar",null,B.dB,null,null,null,null,null,null,null,null)
D.eiA=new A.F("Hor\xe1rio padr\xe3o",null,D.TY,null,null,null,null,null,null,null,null)
D.ejq=new A.F("Salvar lembrete",null,B.lz,null,null,null,null,null,null,null,null)
D.ekF=new A.F("Dias da semana",null,B.iQ,null,null,null,null,null,null,null,null)
D.eme=new A.F("\xdaltimos 50 envios de qualquer lembrete seu.",null,I.br,null,null,null,null,null,null,null,null)
D.en_=new A.F("Estilo da mensagem",null,B.iQ,null,null,null,null,null,null,null,null)
D.enK=new A.F("Salvar prefer\xeancias",null,null,null,null,null,null,null,null,null,null)
D.eof=new A.F("Hist\xf3rico de disparos",null,D.aw0,null,null,null,null,null,null,null,null)})()};
(a=>{a["NyK36QOjsB/OhkaWU+9pNl13kuM="]=a.current})($__dart_deferred_initializers__);