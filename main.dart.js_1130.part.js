((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,W,X,Y,Z,C={
a3u(d,e){var x=B.b.q(A.n(d==null?"":d)).split(":"),w=A.b8(B.b.q(B.c.gN(x)),null),v=x.length>1?A.b8(B.b.q(x[1]),null):0
if(w==null||v==null)return e
return B.b.aN(B.m.n(B.m.U(w,0,23)),2,"0")+":"+B.b.aN(B.m.n(B.m.U(v,0,59)),2,"0")},
enL(d){var x,w,v,u,t=d.h(0,"id")
t=t==null?null:J.a1(t)
x=J.B(d.h(0,"ativo"),!1)
w=y.j
if(w.b(d.h(0,"dias"))){w=J.bB(w.a(d.h(0,"dias")),new C.b8a(),y.N).bE(0,new C.b8b())
w=A.cl(w,w.$ti.i("J.E"))
w=A.G(w,A.N(w).c)}else w=B.t
v=C.a3u(d.h(0,"horario"),"20:00")
u=d.h(0,"mensagem_tipo")
return new C.VK(t,!x,w,v,A.n(u==null?"geral":u))},
erx(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="days_of_week",i="channels",h=d.h(0,"id")
h=h==null?k:J.a1(h)
x=J.B(d.h(0,"enabled"),!1)
w=d.h(0,"livro_id")
w=w==null?k:J.a1(w)
v=d.h(0,"livro_area")
v=v==null?k:J.a1(v)
u=d.h(0,"livro_titulo")
u=u==null?k:J.a1(u)
t=d.h(0,"livro_capa")
t=t==null?k:J.a1(t)
s=d.h(0,"title")
s=A.n(s==null?"":s)
r=C.a3u(d.h(0,"time_of_day"),"20:00")
q=d.h(0,"timezone")
q=A.n(q==null?"America/Sao_Paulo":q)
p=d.h(0,"preset")
p=A.n(p==null?"daily":p)
o=y.j
if(o.b(d.h(0,j))){n=y.X
m=n.i("R<J.E>")
m=A.cl(new A.R(new A.e2(J.bB(o.a(d.h(0,j)),new C.blj(),y.I),n),new C.blk(),m),m.i("J.E"))
n=A.G(m,A.N(m).c)}else n=B.di
if(o.b(d.h(0,i))){o=J.bB(o.a(d.h(0,i)),new C.bll(),y.N).dd(0)
o=A.G(o,A.N(o).c)}else o=B.t
m=d.h(0,"next_fire_at")
m=A.e6(A.n(m==null?"":m))
l=d.h(0,"created_at")
return new C.uk(h,!x,w,v,u,t,s,r,q,p,n,o,m,A.e6(A.n(l==null?"":l)))},
ecq(d){var x
switch(d){case"daily":x=D.a6o
break
case"weekdays":x=D.clE
break
case"weekends":x=D.bZF
break
default:x=B.di
break}return x},
eT1(d){var x
switch(d){case"daily":x="Todos os dias"
break
case"weekdays":x="Dias da semana"
break
case"weekends":x="Fins de semana"
break
default:x="Personalizado"
break}return x},
aYs(d){var x=null
return A.r(x,d,B.h,x,x,new A.u(B.y,x,A.ah(B.a0,1),A.p(16),x,x,B.k),x,x,x,x,B.ac,x,x,x)},
exn(){return new C.Kw(null)},
exx(){return new C.KE(null)},
exO(){return new C.KS(null)},
VK:function VK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b8a:function b8a(){},
b8b:function b8b(){},
b89:function b89(d){this.a=d},
uk:function uk(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
blj:function blj(){},
blk:function blk(){},
bll:function bll(){},
Ys:function Ys(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6P:function a6P(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k},
a7U:function a7U(){},
bfD:function bfD(){},
b13:function b13(){},
WZ:function WZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bks:function bks(d){this.a=d},
Kw:function Kw(d){this.a=d},
amw:function amw(d){var _=this
_.e=_.d=$
_.f=d
_.r=null
_.w=!0
_.x=!1
_.c=_.a=null},
d3f:function d3f(d,e){this.a=d
this.b=e},
d3g:function d3g(d){this.a=d},
d3h:function d3h(d){this.a=d},
d3i:function d3i(d,e){this.a=d
this.b=e},
d3j:function d3j(d){this.a=d},
d3o:function d3o(d){this.a=d},
d3n:function d3n(d,e){this.a=d
this.b=e},
d3p:function d3p(d,e){this.a=d
this.b=e},
d3m:function d3m(d,e){this.a=d
this.b=e},
d3q:function d3q(d,e){this.a=d
this.b=e},
d3l:function d3l(d,e){this.a=d
this.b=e},
d3r:function d3r(d,e){this.a=d
this.b=e},
d3k:function d3k(d,e){this.a=d
this.b=e},
KE:function KE(d){this.a=d},
aUB:function aUB(d,e){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.w=!0
_.x="all"
_.c=_.a=null},
dc_:function dc_(d,e){this.a=d
this.b=e},
dc0:function dc0(d){this.a=d},
dc7:function dc7(d){this.a=d},
dbY:function dbY(d,e){this.a=d
this.b=e},
dbZ:function dbZ(d,e){this.a=d
this.b=e},
dc6:function dc6(d,e){this.a=d
this.b=e},
dc5:function dc5(d){this.a=d},
dc2:function dc2(d,e){this.a=d
this.b=e},
dc1:function dc1(){},
dc3:function dc3(d,e){this.a=d
this.b=e},
dc4:function dc4(d,e){this.a=d
this.b=e},
dbX:function dbX(d,e){this.a=d
this.b=e},
dbW:function dbW(d,e){this.a=d
this.b=e},
dcc:function dcc(d){this.a=d},
dcd:function dcd(d){this.a=d},
dcb:function dcb(d){this.a=d},
dc9:function dc9(d){this.a=d},
dca:function dca(d){this.a=d},
dc8:function dc8(d,e){this.a=d
this.b=e},
aOW:function aOW(d,e){this.b=d
this.a=e},
Sx:function Sx(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahq:function ahq(){var _=this
_.d="main"
_.w=_.r=_.f=_.e=$
_.x=!1
_.c=_.a=null},
cc3:function cc3(d){this.a=d},
cc4:function cc4(d){this.a=d},
cc0:function cc0(d){this.a=d},
cc_:function cc_(d){this.a=d},
cc2:function cc2(d){this.a=d},
cc1:function cc1(d){this.a=d},
cck:function cck(d){this.a=d},
ccc:function ccc(d){this.a=d},
ccb:function ccb(d){this.a=d},
ccd:function ccd(d){this.a=d},
cca:function cca(d){this.a=d},
cce:function cce(d){this.a=d},
cc9:function cc9(d){this.a=d},
cc6:function cc6(d,e){this.a=d
this.b=e},
cc5:function cc5(d,e){this.a=d
this.b=e},
cci:function cci(d,e){this.a=d
this.b=e},
cch:function cch(d,e){this.a=d
this.b=e},
ccj:function ccj(d,e){this.a=d
this.b=e},
ccg:function ccg(d,e){this.a=d
this.b=e},
ccf:function ccf(d){this.a=d},
cc8:function cc8(d){this.a=d},
cc7:function cc7(){},
KS:function KS(d){this.a=d},
an_:function an_(d,e){var _=this
_.d=$
_.e=d
_.f=$
_.r=e
_.w=!0
_.x=!1
_.c=_.a=null},
diH:function diH(d,e){this.a=d
this.b=e},
diI:function diI(d){this.a=d},
diJ:function diJ(d){this.a=d},
diK:function diK(d){this.a=d},
diP:function diP(d,e,f){this.a=d
this.b=e
this.c=f},
diO:function diO(d,e){this.a=d
this.b=e},
diQ:function diQ(d){this.a=d},
diN:function diN(d,e){this.a=d
this.b=e},
diR:function diR(d){this.a=d},
diM:function diM(d,e){this.a=d
this.b=e},
diS:function diS(d){this.a=d},
diL:function diL(d,e){this.a=d
this.b=e},
blm(d,e,f,g){var x=0,w=A.l(y.M),v
var $async$blm=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.X9(),$async$blm)
case 3:v=B.di
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$blm,w)},
Iw(d){var x=0,w=A.l(y.H),v
var $async$Iw=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.X9(),$async$Iw)
case 3:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Iw,w)}},D,N,E,A_,O,A0,H,K,A1,A2,A3,A4,A5,P,A6,A7,A8,A9,Aa,Ab,Ac,Ad,Ae,Af,Ag,Ah,Ai,Aj,Q,Ak,R,Al,S,Am,L,An,Ao,M,Ap,Aq,T,I,U,V,Ar,F,G
J=c[1]
A=c[0]
B=c[2]
W=c[672]
X=c[786]
Y=c[753]
Z=c[791]
C=a.updateHolder(c[65],C)
D=c[781]
N=c[783]
E=c[103]
A_=c[788]
O=c[782]
A0=c[796]
H=c[312]
K=c[591]
A1=c[590]
A2=c[792]
A3=c[350]
A4=c[326]
A5=c[790]
P=c[787]
A6=c[534]
A7=c[797]
A8=c[641]
A9=c[793]
Aa=c[784]
Ab=c[795]
Ac=c[459]
Ad=c[789]
Ae=c[780]
Af=c[713]
Ag=c[582]
Ah=c[794]
Ai=c[465]
Aj=c[426]
Q=c[725]
Ak=c[545]
R=c[309]
Al=c[478]
S=c[236]
Am=c[257]
L=c[536]
An=c[322]
Ao=c[761]
M=c[268]
Ap=c[546]
Aq=c[567]
T=c[785]
I=c[260]
U=c[284]
V=c[596]
Ar=c[206]
F=c[196]
G=c[182]
C.VK.prototype={
Tl(d,e,f,g,h){var x=this,w=g==null?x.a:g,v=d==null?x.b:d,u=e==null?x.c:e,t=f==null?x.d:f
return new C.VK(w,v,u,t,h==null?x.e:h)},
aP9(d){var x=null
return this.Tl(d,x,x,x,x)},
ami(d){var x=null
return this.Tl(x,x,x,d,x)},
bWS(d){var x=null
return this.Tl(x,x,x,x,d)},
bWL(d){var x=null
return this.Tl(x,d,x,x,x)},
bWP(d){var x=null
return this.Tl(x,x,d,x,x)}}
C.uk.prototype={
gaVY(){var x=this.e
return x!=null&&x.length!==0?x:"Rotina de leitura"},
amk(d,e,f,g,h,i){var x=this,w=f==null?x.a:f,v=e==null?x.b:e,u=i==null?x.r:i,t=h==null?x.w:h,s=g==null?x.y:g,r=d==null?x.z:d
return new C.uk(w,v,x.c,x.d,x.e,x.f,u,t,x.x,s,r,x.Q,x.as,x.at)},
ami(d){var x=null
return this.amk(x,x,d,x,x,x)},
aPa(d){var x=null
return this.amk(x,d,x,x,x,x)},
bX1(d,e,f,g){return this.amk(d,null,null,e,f,g)}}
C.Ys.prototype={
Tm(d,e,f,g,h){var x=this,w=h==null?x.a:h,v=d==null?x.b:d,u=g==null?x.c:g,t=f==null?x.d:f
return new C.Ys(w,v,u,t,e==null?x.e:e)},
bWX(d){var x=null
return this.Tm(x,x,x,x,d)},
bWN(d){var x=null
return this.Tm(x,d,x,x,x)},
bWQ(d){var x=null
return this.Tm(x,x,d,x,x)},
bWU(d){var x=null
return this.Tm(x,x,x,d,x)},
bWK(d){var x=null
return this.Tm(d,x,x,x,x)}}
C.a6P.prototype={
gaao(){var x=this.b
switch(x){case"reading":x="Leitura"
break
case"article_time":x="Artigo \xb7 hor\xe1rio"
break
case"location":x="Artigo \xb7 local"
break
default:break}return x}}
C.a7U.prototype={
gSl(){var x=G.mN()
if(x==null)x=null
else{x=x.gaL().e.a
x=x==null?null:x.r
x=x==null?null:x.a}return x},
gOC(){var x=G.mN(),w=this.gSl()
if(x==null||w==null)throw A.y(A.aS("sem-login"))
return new A.Y(x,w)},
Tj(){var x=0,w=A.l(y.U),v,u=this,t,s,r,q
var $async$Tj=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:r=G.mN()
q=u.gSl()
if(r==null||q==null){v=null
x=1
break}x=3
return A.b(r.a0("user_reminders").az(0,"*").a9("user_id",q).bA(1),$async$Tj)
case 3:t=e
s=J.P(t)
if(s.gad(t)){v=null
x=1
break}v=C.enL(A.bR(y.f.a(s.gN(t)),y.N,y.z))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Tj,w)},
Fz(d,e){return this.aYQ(d,e)},
aYQ(d,e){var x=0,w=A.l(y.u),v,u=this,t,s,r,q,p,o,n
var $async$Fz=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:r=u.gOC()
q=r.a
p=d.c
p=A.h6(p,A.a2(p).c)
p=A.G(p,A.N(p).c)
t=A.a5(["user_id",r.b,"dias",p,"horario",C.a3u(d.d,"20:00")+":00","ativo",d.b,"mensagem_tipo",d.e,"local_notification_ids",e],y.N,y.z)
s=d.a
x=s==null?3:4
break
case 3:x=5
return A.b(u.Tj(),$async$Fz)
case 5:p=g
s=p==null?null:p.a
case 4:x=s!=null?6:7
break
case 6:x=8
return A.b(q.a0("user_reminders").dj(0,t).a9("id",s),$async$Fz)
case 8:v=s
x=1
break
case 7:o=A
n=J
x=9
return A.b(q.a0("user_reminders").ex(0,t).az(0,"id").MH(0),$async$Fz)
case 9:v=o.n(n.w(g,"id"))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Fz,w)},
V6(){var x=0,w=A.l(y.T),v,u=this,t,s,r,q,p,o,n,m
var $async$V6=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:n=G.mN()
m=u.gSl()
if(n==null||m==null){v=D.ac8
x=1
break}x=3
return A.b(n.a0("reading_reminders").az(0,"*").a9("user_id",m),$async$V6)
case 3:t=e
s=A.a([],y.s)
for(r=J.aj(t),q=y.f,p=y.N,o=y.z;r.t();)s.push(C.erx(A.bR(q.a(r.gC(r)),p,o)))
B.c.b9(s,new C.bfD())
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$V6,w)},
FB(d){return this.aYT(d)},
aYT(a3){var x=0,w=A.l(y.N),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$FB=A.h(function(a4,a5){if(a4===1)return A.i(a5,w)
for(;;)switch(x){case 0:k=u.gOC()
j=k.a
i=a3.c
h=a3.r
g=a3.w
f=C.a3u(g,"20:00")
e=a3.z
d=A.a2(e).c
a0=A.h6(e,d)
a0=A.G(a0,A.N(a0).c)
B.c.eg(a0)
t=A.a5(["user_id",k.b,"livro_id",i,"livro_area",a3.d,"livro_titulo",a3.e,"livro_capa",a3.f,"title",h,"time_of_day",f+":00","timezone",a3.x,"preset",a3.y,"days_of_week",a0,"channels",D.cG6,"message_style","padrao","enabled",a3.b,"next_fire_at",null],y.N,y.z)
f=a3.a
x=f!=null?3:4
break
case 3:x=5
return A.b(j.a0("reading_reminders").dj(0,t).a9("id",f),$async$FB)
case 5:v=f
x=1
break
case 4:s=A.h6(e,d)
a1=J
x=6
return A.b(u.V6(),$async$FB)
case 6:f=a1.aj(a5)
case 7:if(!f.t()){x=8
break}e=f.gC(f)
if(!e.b||e.a==null){x=7
break}d=e.c
if(d==null)d=""
a0=i==null?"":i
r=B.b.q(e.r)
q=B.b.q(h)
p=C.a3u(e.w,"20:00")
o=C.a3u(g,"20:00")
n=e.z
m=A.a2(n).c
l=A.h6(n,m).a===s.a&&A.h6(n,m).aP3(s)
if(d===a0&&r.toLowerCase()===q.toLowerCase()&&p===o&&l){i=e.a
i.toString
v=i
x=1
break}x=7
break
case 8:a1=A
a2=J
x=9
return A.b(j.a0("reading_reminders").ex(0,t).az(0,"id").MH(0),$async$FB)
case 9:v=a1.n(a2.w(a5,"id"))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$FB,w)},
a4V(d){return this.bU3(d)},
bU3(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a4V=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:t=y.z
t=v.gOC().a.a0("reading_reminders").dj(0,A.a5(["enabled",!d.b,"next_fire_at",null],t,t))
u=d.a
u.toString
x=2
return A.b(t.a9("id",u),$async$a4V)
case 2:return A.j(null,w)}})
return A.k($async$a4V,w)},
U7(d){return this.c06(d)},
c06(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$U7=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.gOC().a.a0("reading_reminders").hj(0)
t=d.a
t.toString
x=2
return A.b(u.a9("id",t),$async$U7)
case 2:return A.j(null,w)}})
return A.k($async$U7,w)},
a9x(){var x=0,w=A.l(y.e),v,u=this,t,s,r,q,p
var $async$a9x=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:q=G.mN()
p=u.gSl()
if(q==null||p==null){v=D.RT
x=1
break}x=3
return A.b(q.a0("user_reminder_preferences").az(0,"*").a9("user_id",p).bA(1),$async$a9x)
case 3:t=e
s=J.P(t)
if(s.gad(t)){v=D.RT
x=1
break}s=A.bR(y.f.a(s.gN(t)),y.N,y.z)
r=s.h(0,"timezone")
v=new C.Ys(A.n(r==null?"America/Sao_Paulo":r),C.a3u(s.h(0,"default_time"),"09:00"),!J.B(s.h(0,"push_enabled"),!1),J.B(s.h(0,"horus_enabled"),!0),!J.B(s.h(0,"failure_alerts"),!1))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a9x,w)},
X3(d){return this.aYZ(d)},
aYZ(d){var x=0,w=A.l(y.H),v=this,u
var $async$X3=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.gOC()
x=2
return A.b(u.a.a0("user_reminder_preferences").LV(A.a5(["user_id",u.b,"timezone",d.a,"default_time",d.b,"push_enabled",d.c,"horus_enabled",d.d,"failure_alerts",d.e,"updated_at",new A.aK(Date.now(),0,!1).cK().c4()],y.N,y.z)),$async$X3)
case 2:return A.j(null,w)}})
return A.k($async$X3,w)},
a7E(){var x=0,w=A.l(y.w),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a7E=A.h(function(a0,a1){if(a0===1)return A.i(a1,w)
for(;;)switch(x){case 0:e=G.mN()
d=u.gSl()
if(e==null||d==null){v=D.ac1
x=1
break}x=3
return A.b(e.a0("reminder_dispatch_log").az(0,"*").a9("user_id",d).ce(0,"created_at",!1).bA(50),$async$a7E)
case 3:t=a1
s=y.N
r=A.au(s)
q=A.a([],y.Z)
for(p=J.aj(t),o=y.f,n=y.z;p.t();){m=o.a(p.gC(p))
l=J.w(m,"id")
if(r.E(0,A.n(l==null?"":l))){m=A.bR(m,s,n)
l=m.h(0,"id")
A.n(l==null?"":l)
l=m.h(0,"reminder_type")
l=A.n(l==null?"":l)
k=m.h(0,"canal")
k=A.n(k==null?"":k)
j=m.h(0,"status")
j=A.n(j==null?"":j)
i=m.h(0,"error")
i=i==null?null:J.a1(i)
h=A.c7(m.h(0,"retry_attempt"))
h=h==null?null:B.l.a8(h)
if(h==null)h=0
g=m.h(0,"livro_titulo")
g=g==null?null:J.a1(g)
f=m.h(0,"article_titulo")
f=f==null?null:J.a1(f)
m=m.h(0,"created_at")
q.push(new C.a6P(l,k,j,i,h,g,f,A.e6(A.n(m==null?"":m))))}}v=q
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a7E,w)}}
C.b13.prototype={
aNG(d){return C.blm(d.b,d.c,d.d,d.e)},
Jx(d){return this.bTU(d)},
bTU(d){var x=0,w=A.l(y.H),v,u
var $async$Jx=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=d.a
if(u==null){x=1
break}x=!d.b||d.z.length===0?3:4
break
case 3:x=5
return A.b(C.Iw(u),$async$Jx)
case 5:x=1
break
case 4:x=6
return A.b(C.Iw(u),$async$Jx)
case 6:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Jx,w)}}
C.WZ.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.e,q=r?40:48,p=r?24:28,o=r?20:24
r=t.d==null?s:new C.bks(t)
x=A.p(999)
w=t.c
v=w?B.o:B.aW
u=A.p(999)
w=w?B.aD:B.a8
return A.az(!1,x,!0,A.iE(s,Ar.b1j(w,A.r(s,s,B.h,s,s,D.aI6,s,o,s,Ao.DD,s,s,s,o),B.aG,B.kn),s,B.aG,new A.u(v,s,s,u,s,s,B.k),B.kn,s,p,s,s,s,s,q),s,!0,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s)}}
C.Kw.prototype={
K(){return new C.amw(D.aZ0)}}
C.amw.prototype={
grY(){var x=this.d
if(x===$){this.a.toString
x=this.d=new C.a7U()}return x},
gGf(){var x=this.e
if(x===$){this.a.toString
x=this.e=D.WM}return x},
a2(){this.a7()
this.a.toString
this.mi()},
mi(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$mi=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(t.grY().Tj(),$async$mi)
case 6:s=e
if(t.c!=null)t.l(new C.d3f(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
if(t.c!=null)t.l(new C.d3g(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$mi,w)},
kt(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$kt=A.h(function(d,a0){if(d===1){t.push(a0)
x=u}for(;;)switch(x){case 0:if(r.x){x=1
break}l=r.f
if(l.b&&l.c.length===0){r.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Escolha ao menos 1 dia",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}r.l(new C.d3h(r))
u=4
l={}
k=r.gGf()
x=7
return A.b(k.aNG(r.f),$async$kt)
case 7:q=a0
l.a=null
u=9
e=l
x=12
return A.b(r.grY().Fz(r.f,q),$async$kt)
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
return A.b(k.aNG(l==null?r.f.aP9(!1):l),$async$kt)
case 17:u=8
x=16
break
case 14:u=13
g=t.pop()
o=A.a0(g)
n=A.ak(g)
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
break}r.l(new C.d3i(l,r))
l=r.c
l.toString
k=r.f.b?"Lembretes agendados!":"Lembretes desativados."
l.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d(k,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
f=t.pop()
m=A.a0(f)
l=r.c
if(l!=null){k=A.n(m instanceof A.iP?"fa\xe7a login":m)
l.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Erro ao salvar: "+k,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new C.d3j(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$kt,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.f.b,n=q.w?M.fD:p,m=y.p,l=C.aYs(A.M(A.a([D.b6r,new C.WZ(o,new C.d3o(q),!1,p)],m),B.j,p,B.d,B.e,0,p,p)),k=o?new C.d3p(q,d):p,j=A.p(8),i=A.ah(B.a0,1),h=A.p(8),g=q.f
k=C.aYs(A.x(A.a([D.dHh,B.M,A.az(!1,j,!0,A.r(p,A.d(g.d,p,p,p,p,p,A.ae(p,p,o?B.a5:B.a5.j(0.5),p,p,p,p,p,p,p,O.Pm,18,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(B.L,p,i,h,p,p,B.k),p,p,p,p,R.e5,p,p,1/0),p,!0,p,p,p,p,p,p,p,p,p,p,p,k,p,p,p,p,p,p,p)],m),B.n,p,B.d,B.e,0,B.i))
j=A.a([],m)
for(x=0;x<7;++x){i={}
h=D.a9_[x]
i.a=null
w=h.a
i.a=w
g=o?new C.d3q(i,q):p
v=new A.ap(8,8)
u=B.c.k(q.f.c,w)?B.o:B.aW
t=new A.ap(8,8)
if(B.c.k(q.f.c,i.a))i=B.f
else i=B.a4.j(o?1:0.4)
j.push(new A.aO(1,B.P,new A.C(Q.yi,new S.j_(1,A.az(!1,new A.ay(v,v,v,v),!0,A.r(B.x,A.d(h.b,p,p,p,p,p,new A.t(!0,i,p,p,p,p,14,B.p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(u,p,p,new A.ay(t,t,t,t),p,p,B.k),p,p,p,p,p,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,g,p,p,p,p,p,p,p),p),p),p))}j=C.aYs(A.x(A.a([D.eeP,B.z,A.M(j,B.j,p,B.d,B.e,0,p,p)],m),B.n,p,B.d,B.e,0,B.i))
i=A.a([D.elr,B.z],m)
for(x=0;x<3;++x){h={}
g=D.cQD[x]
h.a=null
w=g.a
h.a=w
v=o?new C.d3r(h,q):p
u=new A.ap(8,8)
t=q.f.e===w?B.o.j(0.15):B.aW
h=q.f.e===h.a
s=new A.as(h?B.o:B.K,1,B.D,-1)
r=new A.ap(8,8)
if(h)h=B.a5
else h=B.a4.j(o?1:0.4)
i.push(new A.C(B.bO,A.az(!1,new A.ay(u,u,u,u),!0,A.r(p,A.d(g.b,p,p,p,p,p,new A.t(!0,h,p,p,p,p,14,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(t,p,new A.bq(s,s,s,s),new A.ay(r,r,r,r),p,p,B.k),p,p,p,p,Ak.jP,p,p,1/0),p,!0,p,p,p,p,p,p,p,p,p,p,p,v,p,p,p,p,p,p,p),p))}i=C.aYs(A.x(i,B.n,p,B.d,B.e,0,B.i))
h=q.x?p:q.gQh()
g=A.bN(B.o,p,p,p,p,B.f,p,p,p,p,new A.bd(A.p(12),B.A),p,p,p)
m=A.a([l,B.J,k,B.J,j,B.J,i,B.J,new A.aa(1/0,48,A.cp(q.x?B.lH:D.e8P,p,h,g),p)],m)
m.push(D.ddQ)
return E.Iu(p,!1,p,B.o,n,p,m,B.iK,"Lembretes de estudo")}}
C.KE.prototype={
K(){return new C.aUB(D.ac8,A.au(y.N))}}
C.aUB.prototype={
grY(){var x=this.d
if(x===$){this.a.toString
x=this.d=new C.a7U()}return x},
gGf(){var x=this.e
if(x===$){this.a.toString
x=this.e=D.WM}return x},
a2(){this.a7()
this.a.toString
this.mi()},
mi(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$mi=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(t.grY().V6(),$async$mi)
case 6:s=e
if(t.c!=null)t.l(new C.dc_(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
if(t.c!=null)t.l(new C.dc0(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$mi,w)},
gbzC(){var x=J.bG(this.f,new C.dc7(this))
x=A.G(x,x.$ti.i("J.E"))
return x},
Qg(d){return this.b8Y(d)},
bzz(){return this.Qg(null)},
b8Y(d){var x=0,w=A.l(y.H),v=this,u
var $async$Qg=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.dp(B.y,null,new C.dbY(v,d),null,u,!0,!0,!0,A3.dH,null,null,!1,!1,y.y),$async$Qg)
case 2:if(f===!0){u=v.c!=null
if(u)v.a.toString}else u=!1
if(u)v.mi()
return A.j(null,w)}})
return A.k($async$Qg,w)},
I0(d){return this.bb7(d)},
bb7(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$I0=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=d.a
m=n==null
l=m?d.r:n
k=r.r
if(!k.E(0,l)){x=1
break}u=4
x=7
return A.b(r.grY().a4V(d),$async$I0)
case 7:x=d.b&&!m?8:10
break
case 8:r.gGf()
x=11
return A.b(C.Iw(n),$async$I0)
case 11:x=9
break
case 10:x=12
return A.b(r.gGf().Jx(d.aPa(!0)),$async$I0)
case 12:case 9:if(r.c!=null)r.l(new C.dbZ(r,d))
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
q=A.a0(j)
m=r.c
if(m!=null){o=A.n(q)
m.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d(o,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
k.H(0,l)
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$I0,w)},
I2(d){return this.bov(d)},
bov(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$I2=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:m=s.c
m.toString
x=3
return A.b(E.aqE(m,"Excluir",'Tem certeza que deseja excluir o lembrete "'+d.gaVY()+'"? Esta a\xe7\xe3o n\xe3o pode ser desfeita.',"Excluir lembrete?"),$async$I2)
case 3:if(!f||s.c==null){x=1
break}u=5
x=8
return A.b(s.grY().U7(d),$async$I2)
case 8:m=d.a
x=m!=null?9:10
break
case 9:u=12
s.gGf()
x=15
return A.b(C.Iw(m),$async$I2)
case 15:u=5
x=14
break
case 12:u=11
l=t.pop()
r=A.a0(l)
q=A.ak(l)
x=14
break
case 11:x=5
break
case 14:case 10:if(s.c==null){x=1
break}s.l(new C.dc6(s,d))
s.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Lembrete removido",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
u=2
x=7
break
case 5:u=4
k=t.pop()
p=A.a0(k)
m=s.c
if(m!=null){n=A.n(p)
m.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d(n,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))}x=7
break
case 4:x=2
break
case 7:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$I2,w)},
bzD(d){var x,w
if(!d.b)return"Desativado"
x=d.as
w=x==null?null:x.hF()
if(w==null)return"Agendando\u2026"
return"Pr\xf3ximo: "+N.z6[B.m.a4(A.nf(w),7)]+" "+E.dWg(w)},
ajv(d,e){var x=null,w=A.p(999)
return A.r(x,A.M(A.a([A.al(d,B.a4,x,x,x,12),B.bx,A.d(e,x,x,x,x,x,Aa.wD,x,x,x)],y.p),B.j,x,B.d,B.E,0,x,x),B.h,x,x,new A.u(B.aW,x,x,w,x,x,B.k),x,x,x,x,Ac.fd,x,x,x)},
bzA(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.ah(B.a0,1),l=A.p(16),k=A.p(8),j=d.f
if(B.b.O(j==null?"":j,"http")){j.toString
j=A.hG(j,B.x,168,new C.dc1(),B.aV,!1,n,n,n,n,n,B.ci,n)}else j=A.r(n,D.a3K,B.h,B.aW.j(0.6),n,n,n,n,n,n,n,n,n,n)
j=A.dE(k,new A.aa(56,80,j,n),B.a1,n)
k=A.d(d.gaVY(),n,1,B.w,n,n,T.ir,n,n,n)
x=y.p
w=A.M(A.a([D.bwB,B.aS,A.d(d.w,n,n,n,n,n,B.is,n,n,n)],x),B.j,n,B.d,B.e,0,n,n)
v=A.a([],x)
for(u=d.z,t=0;t<7;++t){s=B.c.k(u,t)?B.o.j(0.8):B.aW
r=new A.ap(6,6)
q=A8.pi[t]
p=B.c.k(u,t)?B.f:B.a4.j(0.5)
v.push(new A.C(X.a_k,A.r(B.x,A.d(q,n,n,n,n,n,new A.t(!0,p,n,n,n,n,10,B.p,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.h,n,n,new A.u(s,n,n,new A.ay(r,r,r,r),n,n,B.k),n,20,n,n,n,n,n,20),n))}v=A.M(v,B.j,n,B.d,B.e,0,n,n)
u=A.a([],x)
s=d.Q
if(B.c.k(s,"push"))u.push(o.ajv(B.iK,"Push"))
if(B.c.k(s,"local"))u.push(o.ajv(D.a2u,"App"))
if(B.c.k(s,"horus_whatsapp"))u.push(o.ajv(B.fK,"WhatsApp"))
return A.r(n,A.x(A.a([A.az(!1,n,!0,new A.C(B.ac,A.M(A.a([j,B.V,A.Z(A.x(A.a([k,B.aa,w,B.X,v,B.M,A.cv(B.az,u,B.aM,n,0,6)],x),B.n,n,B.am,B.e,0,B.i),1)],x),B.j,n,B.d,B.e,0,n,n),n),n,!0,n,n,n,n,n,n,n,n,n,n,n,new C.dc2(o,d),n,n,n,n,n,n,n),A.r(n,A.M(A.a([A.az(!1,n,!0,A.r(n,D.bvP,B.h,n,n,new A.u(B.o.j(0.1),n,n,n,n,n,B.af),n,28,n,n,n,n,n,28),B.b1,!0,n,n,n,n,n,n,n,n,n,n,n,new C.dc3(o,d),n,n,n,n,n,n,n),B.V,A.Z(A.d(o.bzD(d),n,n,n,n,n,W.Ay,n,n,n),1),new C.WZ(d.b,new C.dc4(o,d),!0,n)],x),B.j,n,B.d,B.e,0,n,n),B.h,n,n,P.oo,n,n,n,n,R.e5,n,n,n)],x),B.j,n,B.d,B.e,0,B.i),B.a1,n,n,new A.u(B.y,n,m,l,n,n,B.k),n,n,n,n,n,n,n,n)},
auh(d,e,f,g){var x=null,w=this.x===f,v=g==null?B.o:g,u=A.al(d,w?v:B.a5,x,x,x,28)
return A.Z(A.az(!1,x,!0,new A.C(L.ku,A.x(A.a([u,B.ah,A.d(e,x,x,x,x,x,A.ae(x,x,w?v:B.a5,x,x,x,x,x,x,x,x,11,x,x,B.p,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),B.j,x,B.d,B.e,0,B.i),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.dbX(this,f),x,x,x,x,x,x,x),1)},
aug(d,e,f){return this.auh(d,e,f,null)},
A(d){var x,w=this,v=null,u=w.gbzC(),t=w.x==="reading"?B.d7:B.o,s=w.w?M.fD:v,r=A.p(16),q=t.j(0.05),p=A.p(16),o=y.p
p=A.a([A.az(!1,r,!0,A.eW(A.r(B.x,A.M(A.a([A.al(Aq.nw,t,v,v,v,20),B.O,A.d("Novo lembrete",v,v,v,v,v,A.ae(v,v,t,v,v,v,v,v,v,v,v,v,v,v,B.p,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],o),B.j,v,B.am,B.e,0,v,v),B.h,v,v,new A.u(q,v,v,p,v,v,B.k),v,56,v,v,v,v,v,v),v,v,new C.aOW(t,v),B.b_),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dcc(w),v,v,v,v,v,v,v),B.z],o)
r=u.length
if(r===0)p.push(new A.C(Ag.oS,A.x(A.a([A.al(B.dR,B.a4.j(0.5),v,v,v,40),B.z,D.edS],o),B.j,v,B.d,B.e,0,B.i),v))
else for(x=0;x<u.length;u.length===r||(0,A.I)(u),++x)p.push(new A.C(B.cg,w.bzA(u[x]),v))
s=A.Z(E.Iu(v,!1,v,B.o,s,v,p,v,"Meus Lembretes"),1)
r=B.y.j(0.95)
return A.bx(v,v,A.x(A.a([s,A.r(v,A.cg(!0,A.aR(new A.b4(Y.n_,new A.C(A_.N_,A.M(A.a([w.aug(Ai.Eg,"Todos","all"),w.aug(B.uU,"Hor\xe1rio","time"),w.auh(B.aK,"Leitura","reading",B.d7),A.Z(A.az(!1,v,!0,D.deF,v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dcd(d),v,v,v,v,v,v,v),1)],o),B.j,v,B.d,B.e,0,v,v),v),v),v,v,v),B.W,!1),B.h,v,v,new A.u(r,v,Ad.ok,A4.i0,v,v,B.k),v,v,v,v,v,v,v,v)],o),B.j,v,B.d,B.e,0,B.i),v,v,v)}}
C.aOW.prototype={
aM(d,e){var x,w,v,u,t,s,r,q,p,o,n=y.v,m=new A.bV($.aH().r,B.ao,null,null,A.a([],n))
m.L(new A.kc(A.d2(new A.ag(0,0,0+e.a,0+e.b),B.eJ)))
x=A.b3()
x.r=this.b.j(0.5).gB(0)
x.b=B.b8
x.c=2
for(w=A.a7g(m),v=A.a([],y.J),u=new A.a7h(w,!1,v),t=w.a;u.t();){s=u.c
if(s===0||u.f)A.aF(A.k1('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--s
r=new A.Wh(u,s)
q=0
for(;;){u.Dt()
p=v[s].b
p===$&&A.f()
if(!(q<p.a.length()))break
u.Dt()
p=v[s].b
p===$&&A.f()
o=B.m.U(q+6,0,p.a.length())
d.bv(new A.bV(t,w.b,null,new A.d0([r,q,o,!0]),A.a([],n)),x)
q+=11}}},
cL(d){return!d.b.u(0,this.b)}}
C.Sx.prototype={
K(){return new C.ahq()}}
C.ahq.prototype={
ga0Q(){var x,w=this.e
if(w===$){x=this.a.e
w=x==null?null:x.w
w=this.e=w==null?"20:00":w}return w},
gIE(){var x,w=this.f
if(w===$){x=this.a.e
w=x==null?null:x.y
w=this.f=w==null?"daily":w}return w},
gxY(){var x,w=this.r
if(w===$){x=this.a.e
w=x==null?null:x.z
w=this.r=w==null?C.ecq("daily"):w}return w},
gQA(){var x,w,v=this.w
if(v===$){x=this.a.e
w=x==null
if((w?null:x.r.length!==0)===!0)x=x.r
else x=(w?null:x.e)!=null?"Ler "+A.n(x.e):"Rotina de leitura"
v=this.w=new A.ci(new A.em(x,B.dB,B.cs),$.aD())}return v},
p(){var x=this.gQA()
x.a1$=$.aD()
x.Y$=0
this.a5()},
gaEs(){var x,w,v,u=this,t=u.a.e
if(t==null)t=D.bXc
x=u.gQA().a.a
w=u.ga0Q()
v=u.gIE()
return t.bX1(u.gxY(),v,w,x)},
kt(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k
var $async$kt=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.x){x=1
break}if(r.gxY().length===0){r.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Escolha ao menos 1 dia",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}if(B.b.q(r.gQA().a.a).length===0){r.c.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("A mensagem n\xe3o pode estar vazia",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}r.l(new C.cc3(r))
u=4
x=7
return A.b(r.a.c.FB(r.gaEs()),$async$kt)
case 7:q=e
p=r.gaEs().ami(q)
n=p.b
m=r.a
x=n?8:10
break
case 8:x=11
return A.b(m.d.Jx(p),$async$kt)
case 11:x=9
break
case 10:m.toString
x=12
return A.b(C.Iw(q),$async$kt)
case 12:case 9:n=r.c
if(n==null){s=[1]
x=5
break}n.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Lembrete salvo!",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
n=r.c
n.toString
A.ad(n,!1).aH(!0)
s.push(6)
x=5
break
case 4:u=3
k=t.pop()
o=A.a0(k)
n=r.c
if(n!=null){m=A.n(o instanceof A.iP?"fa\xe7a login":o)
n.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Erro ao salvar: "+m,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new C.cc4(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$kt,w)},
I1(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$I1=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=s.a.e
l=m
if((l==null?null:l.a)==null){x=1
break}l=s.c
l.toString
x=3
return A.b(E.aqE(l,"Apagar",null,"Apagar este lembrete?"),$async$I1)
case 3:if(!e||s.c==null){x=1
break}u=5
l=s.a.c
o=m
o.toString
x=8
return A.b(l.U7(o),$async$I1)
case 8:u=10
s.a.toString
l=m.a
l.toString
x=13
return A.b(C.Iw(l),$async$I1)
case 13:u=5
x=12
break
case 10:u=9
k=t.pop()
r=A.a0(k)
q=A.ak(k)
x=12
break
case 9:x=5
break
case 12:u=2
x=7
break
case 5:u=4
j=t.pop()
p=A.a0(j)
l=s.c
if(l!=null){o=A.n(p instanceof A.iP?"fa\xe7a login":p)
l.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Erro ao excluir: "+o,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))}x=1
break
x=7
break
case 4:x=2
break
case 7:l=s.c
if(l==null){x=1
break}l.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Lembrete removido",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
l=s.c
l.toString
A.ad(l,!1).aH(!0)
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$I1,w)},
aha(d,e,f,g){var x=null
return A.az(!1,x,!0,new A.C(B.ac,A.M(A.a([A.al(d,B.a4,x,x,x,20),B.V,A.d(e,x,x,x,x,x,B.c2,x,x,x),B.bE,new A.bO(1,B.al,A.d(f,x,1,B.w,x,x,H.hC,x,x,x),x),B.O,A.al(B.bX,B.a4.j(0.5),x,x,x,16)],y.p),B.j,x,B.d,B.e,0,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x)},
adJ(d){var x=null
return new A.C(B.lk,A.M(A.a([new A.dL(new C.cc0(this),"Voltar",x),B.V,A.d(d,x,x,x,x,x,K.lO,x,x,x)],y.p),B.j,x,B.d,B.e,0,x,x),x)},
aer(){var x=null
return new A.C(B.ac,new A.aa(1/0,48,A.cp(D.e99,x,new C.cc2(this),A.bN(B.o,x,x,x,x,B.f,x,x,x,x,new A.bd(A.p(12),B.A),x,x,x)),x),x)},
A(d){var x,w,v=this,u=null,t=A.ac(d,B.T,y.l).w,s=A.r(u,u,B.h,u,u,new A.u(B.a4.j(0.3),u,u,A.p(999),u,u,B.k),u,6,u,Ap.a_z,u,u,u,40)
switch(v.d){case"horario":x=v.bSD()
break
case"repetir":x=v.bSG()
break
case"mensagem":x=v.bSE()
break
default:x=v.bSF()
break}w=y.p
return new A.aa(u,t.a.b*0.9,new A.aN(B.U,u,B.Z,B.v,A.a([A.x(A.a([s,A.Z(x,1)],w),B.j,u,B.d,B.e,0,B.i),A.be(u,A.az(!1,u,!0,A.r(u,D.bsk,B.h,u,u,new A.u(B.aW.j(0.8),u,u,u,u,u,B.af),u,36,u,u,u,u,u,36),B.b1,!0,u,u,u,u,u,u,u,u,u,u,u,new C.cck(d),u,u,u,u,u,u,u),u,u,u,16,12,u)],w),u),u)},
bSF(){var x,w=this,v=null,u=w.a.e,t=A.d((u==null?v:u.a)!=null?"Editar Lembrete":"Novo Lembrete",v,v,v,v,v,A1.TK,v,v,v),s=B.aW.j(0.4),r=A.ah(B.a0,1),q=A.p(16),p=y.p
q=A.r(v,A.x(A.a([w.aha(B.kD,"Hor\xe1rio",w.ga0Q(),new C.ccc(w)),D.ZZ,w.aha(B.iL,"Repetir",C.eT1(w.gIE()),new C.ccd(w)),D.ZZ,w.aha(B.r2,"Mensagem",w.gQA().a.a,new C.cce(w))],p),B.j,v,B.d,B.e,0,B.i),B.a1,v,v,new A.u(s,v,r,q,v,v,B.k),v,v,v,v,v,v,v,v)
r=B.aW.j(0.4)
s=A.ah(B.a0,1)
x=A.p(16)
x=A.Z(A.bo(!0,v,A.a([t,B.aF,D.e7x,B.aE,q,B.aE,A.fC(A.r(v,A.M(A.a([D.br6,B.V,D.b7w,D.byy],p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.u(r,v,s,x,v,v,B.k),v,v,v,v,B.ac,v,v,v),v,0.7)],p),v,v,A5.MW,v,v,B.B,!1),1)
s=A.a([],p)
u=w.a.e
if((u==null?v:u.a)!=null)B.c.v(s,A.a([A.az(!1,A.p(12),!0,A.r(v,D.bqA,B.h,v,v,new A.u(B.o.j(0.1),v,v,A.p(12),v,v,B.k),v,48,v,v,v,v,v,48),v,!0,v,v,v,v,v,v,v,v,v,v,v,w.gbzB(),v,v,v,v,v,v,v),B.O],p))
u=w.x?v:w.gQh()
t=A.bN(B.o,v,v,v,v,B.f,v,v,v,v,new A.bd(A.p(12),B.A),v,v,v)
s.push(A.Z(new A.aa(v,48,A.cp(w.x?B.lH:D.eg6,v,u,t),v),1))
return A.x(A.a([x,A.r(v,A.M(s,B.j,v,B.d,B.e,0,v,v),B.h,v,v,P.oo,v,v,v,v,B.ac,v,v,v)],p),B.j,v,B.d,B.e,0,B.i)},
bSD(){var x,w,v,u,t,s,r=this,q=null,p=r.ga0Q().split(":"),o=A.b8(B.c.gN(p),q)
if(o==null)o=20
if(p.length>1){x=A.b8(p[1],q)
if(x==null)x=0}else x=0
w=r.adJ("Hor\xe1rio")
v=A.p(16)
u=B.aW.j(0.4)
t=A.ah(B.a0,1)
s=A.p(16)
return A.x(A.a([w,A.Z(new A.C(D.b4d,A.aR(A.az(!1,v,!0,A.r(q,A.d(r.ga0Q(),q,q,q,q,q,D.e0F,B.I,q,q),B.h,q,q,new A.u(u,q,t,s,q,q,B.k),q,q,q,q,Ae.kt,q,q,1/0),q,!0,q,q,q,q,q,q,q,q,q,q,q,new C.cc6(r,new F.e8(o,x)),q,q,q,q,q,q,q),q,q,q),q),1),r.aer()],y.p),B.j,q,B.d,B.e,0,B.i)},
bSG(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.adJ("Repetir"),l=y.p,k=A.a([],l)
for(x=0;x<4;++x){w={}
v=D.c5g[x]
w.a=null
w.a=v.a
u=new A.ap(12,12)
t=o.gIE()===w.a?B.o.j(0.1):B.aW.j(0.4)
s=new A.as(o.gIE()===w.a?B.o:B.a0,1,B.D,-1)
r=new A.ap(12,12)
q=o.gIE()===w.a?B.bT:B.a5
k.push(new A.C(B.bO,A.az(!1,new A.ay(u,u,u,u),!0,A.r(n,A.d(v.b,n,n,n,n,n,new A.t(!0,q,n,n,n,n,16,B.p,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.h,n,n,new A.u(t,n,new A.bq(s,s,s,s),new A.ay(r,r,r,r),n,n,B.k),n,n,n,n,B.ac,n,n,1/0),n,!0,n,n,n,n,n,n,n,n,n,n,n,new C.cci(w,o),n,n,n,n,n,n,n),n))}if(o.gIE()==="custom"){w=A.a([],l)
for(x=0;x<7;++x){v={}
u=D.ci9[x]
v.a=null
v.a=u.a
t=new A.ap(8,8)
r=B.c.k(o.gxY(),v.a)?B.o:B.aW
s=new A.as(B.c.k(o.gxY(),v.a)?B.o:B.a0,1,B.D,-1)
q=new A.ap(8,8)
p=B.c.k(o.gxY(),v.a)?B.f:B.a4
w.push(new A.aO(1,B.P,new A.C(Q.yi,new S.j_(1,A.az(!1,new A.ay(t,t,t,t),!0,A.r(B.x,A.d(u.b,n,n,n,n,n,new A.t(!0,p,n,n,n,n,14,B.p,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.h,n,n,new A.u(r,n,new A.bq(s,s,s,s),new A.ay(q,q,q,q),n,n,B.k),n,n,n,n,n,n,n,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,new C.ccj(v,o),n,n,n,n,n,n,n),n),n),n))}k.push(new A.C(Am.jN,A.M(w,B.j,n,B.d,B.e,0,n,n),n))}return A.x(A.a([m,A.Z(A.bo(!0,n,k,n,n,Z.a0d,n,n,B.B,!1),1),o.aer()],l),B.j,n,B.d,B.e,0,B.i)},
bSE(){var x=this,w=null
return A.x(A.a([x.adJ("Mensagem"),A.Z(new A.C(A2.MR,A.cT(w,B.t,!1,w,!0,B.v,w,A.cX(),x.gQA(),w,w,w,w,w,2,D.byv,B.G,!0,w,w,!0,w,!0,w,B.aI,w,w,w,w,w,w,w,w,w,w,w,w,!1,"\u2022",w,new C.cc8(x),w,w,w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,D.e_v,!0,B.ag,B.Aj,B.aP,w,w,w,w),w),1),x.aer()],y.p),B.j,w,B.d,B.e,0,B.i)}}
C.KS.prototype={
K(){return new C.an_(D.RT,D.ac1)}}
C.an_.prototype={
grY(){var x=this.d
if(x===$){this.a.toString
x=this.d=new C.a7U()}return x},
ga0f(){var x,w=this.f
if(w===$){x=this.e
w=this.f=new A.ci(new A.em(x.a,B.dB,B.cs),$.aD())}return w},
a2(){this.a7()
this.a.toString
this.mi()},
p(){var x=this.ga0f()
x.a1$=$.aD()
x.Y$=0
this.a5()},
mi(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p
var $async$mi=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=t.grY()
x=6
return A.b(A.ey(A.a([r.a9x(),r.a7E()],y.D),!1,y.K),$async$mi)
case 6:s=e
if(t.c!=null)t.l(new C.diH(t,s))
v=1
x=5
break
case 3:v=2
p=u.pop()
if(t.c!=null)t.l(new C.diI(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$mi,w)},
kt(){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n
var $async$kt=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:s.l(new C.diJ(s))
v=3
x=6
return A.b(s.grY().X3(s.e.bWX(B.b.q(s.ga0f().a.a))),$async$kt)
case 6:q=s.c
if(q!=null)q.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d("Prefer\xeancias salvas.",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
n=u.pop()
r=A.a0(n)
q=s.c
if(q!=null){o=r instanceof A.iP?"Fa\xe7a login":A.n(r)
q.a_(y.q).f.aK(A.cI(null,null,null,null,null,B.v,null,A.d(o,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))}t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.l(new C.diK(s))
x=t.pop()
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$kt,w)},
ah5(d,e,f,g){var x=null,w=y.p
return new A.C(L.ku,A.M(A.a([A.Z(A.x(A.a([A.d(d,x,x,x,x,x,T.ir,x,x,x),B.aF,A.d(e,x,x,x,x,x,I.bi,x,x,x)],w),B.n,x,B.d,B.e,0,B.i),1),A.aEg(x,B.f,x,B.o,!1,B.G,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x,x,f)],w),B.j,x,B.d,B.e,0,x,x),x)},
bxo(d){var x
switch(d){case"sent":x=A9.a3v
break
case"error":x=D.btf
break
default:x=D.bpO
break}return x},
blq(d){var x
if(d==null)return""
x=d.hF()
return B.b.aN(B.m.n(A.d8(x)),2,"0")+"/"+B.b.aN(B.m.n(A.cB(x)),2,"0")+"/"+A.cH(x)+", "+E.dWg(x)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.e.b.split(":"),h=A.b8(B.c.gN(i),j)
if(h==null)h=9
if(i.length>1){x=A.b8(i[1],j)
if(x==null)x=0}else x=0
w=k.w?M.fD:j
v=y.p
u=A.Z(A.x(A.a([D.ekU,B.ah,A.cT(j,B.t,!1,j,!0,B.v,j,A.cX(),k.ga0f(),j,j,j,j,j,2,D.byj,B.G,!0,j,j,!0,j,!1,j,B.aI,j,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,B.ak,j,j,j,j,j,j,j,j,j,j,j,B.t7,!0,B.ag,j,B.aP,j,j,j,j),B.aa,D.eaU],v),B.n,j,B.d,B.e,0,B.i),1)
t=A.p(12)
s=A.ah(B.a0,1)
r=A.p(12)
x=A.M(A.a([u,B.V,A.Z(A.x(A.a([D.ejo,B.ah,A.az(!1,t,!0,A.r(B.a8,A.d(k.e.b,j,j,j,j,j,B.t7,j,j,j),B.h,j,j,new A.u(B.aW,j,s,r,j,j,B.k),j,44,j,j,B.dP,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.diP(k,d,new F.e8(h,x)),j,j,j,j,j,j,j)],v),B.n,j,B.d,B.e,0,B.i),1)],v),B.n,j,B.d,B.e,0,j,j)
h=k.e
r=k.ah5("Push (celular)","Notifica\xe7\xf5es no aparelho.",h.c,new C.diQ(k))
s=k.ah5("WhatsApp (Horus)","Requer n\xfamero verificado no Horus.",h.d,new C.diR(k))
h=k.ah5("Avisar quando um envio falhar","Cria um aviso no app se push/WhatsApp n\xe3o sair mesmo ap\xf3s novas tentativas.",h.e,new C.diS(k))
u=k.x?j:k.gQh()
t=A.bN(B.o,j,j,j,j,B.f,j,j,j,j,j,j,j,j)
h=A.a([C.aYs(A.x(A.a([D.ecW,B.J,x,B.z,r,s,h,B.J,new A.aa(1/0,44,A.cp(k.x?B.lH:D.elR,j,u,t),j)],v),B.n,j,B.d,B.e,0,B.i)),B.jY,D.ejj,B.aa,D.ekh,B.z],v)
if(J.bD(k.r)){x=B.y.j(0.4)
u=A.ah(B.a0,1)
t=A.p(16)
h.push(A.r(j,A.x(A.a([A.al(B.kD,B.a4.j(0.4),j,j,j,24),B.M,D.ebu],v),B.j,j,B.d,B.e,0,B.i),B.h,j,j,new A.u(x,j,u,t,j,j,B.k),j,j,j,j,B.c9,j,j,1/0))}else for(x=J.aj(k.r);x.t();){u=x.gC(x)
q=new A.as(B.a0,1,B.D,-1)
t=new A.ap(12,12)
s=u.d
r=k.bxo(s)
p=u.w
if(p==null)p=u.r
p=A.d(p==null?"Lembrete":p,j,1,B.w,j,j,B.c2,j,j,j)
o=u.gaao()
n=u.c
m=k.blq(u.x)
l=u.f
l=l>0?" \xb7 retry "+l:""
l=A.a([p,A.d(o+" \xb7 "+n+" \xb7 "+m+l,j,j,j,j,j,I.bi,j,j,j)],v)
if(s!=="sent"&&u.e!=null){u=u.e
u.toString
l.push(new A.C(An.m7,A.d(u,j,j,j,j,j,D.e5D,j,j,j),j))}h.push(new A.C(B.bO,A.r(j,new A.aV(B.F,B.d,B.e,B.n,j,B.i,j,0,A.a([new A.C(Aj.iH,r,j),B.O,new A.aO(1,B.P,A.x(l,B.n,j,B.d,B.e,0,B.i),j)],v),j),B.h,j,j,new A.u(B.y,j,new A.bq(q,q,q,q),new A.ay(t,t,t,t),j,j,B.k),j,j,j,j,B.bb,j,j,j),j))}return E.Iu(j,!1,j,B.o,w,j,h,j,"Prefer\xeancias de lembretes")}}
var z=a.updateTypes(["a9<~>()","A(uk)","o(uk,uk)","Sx(D)"])
C.b8a.prototype={
$1(d){return A.n(d)},
$S:24}
C.b8b.prototype={
$1(d){return B.c.aO(D.a9_,new C.b89(d))},
$S:1}
C.b89.prototype={
$1(d){return d.a===this.a},
$S:296}
C.blj.prototype={
$1(d){return typeof d=="number"?B.l.a8(d):A.b8(A.n(d),null)},
$S:572}
C.blk.prototype={
$1(d){return d>=0&&d<=6},
$S:37}
C.bll.prototype={
$1(d){return A.n(d)},
$S:24}
C.bfD.prototype={
$2(d,e){var x,w=e.at
if(w==null)w=A.dg(0,1,1,0,0,0)
x=d.at
return w.ac(0,x==null?A.dg(0,1,1,0,0,0):x)},
$S:z+2}
C.bks.prototype={
$0(){var x=this.a
return x.d.$1(!x.c)},
$S:0}
C.d3f.prototype={
$0(){var x,w=this.b
if(w!=null){x=this.a
x.r=x.f=w}this.a.w=!1},
$S:0}
C.d3g.prototype={
$0(){return this.a.w=!1},
$S:0}
C.d3h.prototype={
$0(){return this.a.x=!0},
$S:0}
C.d3i.prototype={
$0(){var x=this.b
x.r=x.f=x.f.ami(this.a.a)},
$S:0}
C.d3j.prototype={
$0(){return this.a.x=!1},
$S:0}
C.d3o.prototype={
$1(d){var x=this.a
return x.l(new C.d3n(x,d))},
$S:6}
C.d3n.prototype={
$0(){var x=this.a
return x.f=x.f.aP9(this.b)},
$S:0}
C.d3p.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:s=v.a
r=s.f.d.split(":")
q=A.b8(B.c.gN(r),null)
if(q==null)q=20
if(r.length>1){u=A.b8(r[1],null)
if(u==null)u=0}else u=0
x=2
return A.b(F.MD(v.b,new F.e8(q,u)),$async$$0)
case 2:t=e
if(t!=null&&s.c!=null)s.l(new C.d3m(s,t))
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.d3m.prototype={
$0(){var x=this.a,w=this.b
return x.f=x.f.bWP(B.b.aN(B.m.n(w.a),2,"0")+":"+B.b.aN(B.m.n(w.b),2,"0"))},
$S:0}
C.d3q.prototype={
$0(){var x=this.b
return x.l(new C.d3l(this.a,x))},
$S:0}
C.d3l.prototype={
$0(){var x=this.b,w=A.G(x.f.c,y.N),v=this.a,u=B.c.k(w,v.a)
v=v.a
if(u)B.c.H(w,v)
else w.push(v)
x.f=x.f.bWL(w)},
$S:0}
C.d3r.prototype={
$0(){var x=this.b
return x.l(new C.d3k(this.a,x))},
$S:0}
C.d3k.prototype={
$0(){var x=this.b
return x.f=x.f.bWS(this.a.a)},
$S:0}
C.dc_.prototype={
$0(){var x=this.a
x.f=this.b
x.w=!1},
$S:0}
C.dc0.prototype={
$0(){return this.a.w=!1},
$S:0}
C.dc7.prototype={
$1(d){var x=this.a.x
if(x==="reading")return d.c!=null
if(x==="time")return d.c==null
return!0},
$S:z+1}
C.dbY.prototype={
$1(d){var x=this.a
return new C.Sx(x.grY(),x.gGf(),this.b,null)},
$S:z+3}
C.dbZ.prototype={
$0(){var x,w,v,u,t=this.a,s=A.a([],y.s)
for(w=J.aj(t.f),v=this.b.a;w.t();){x=w.gC(w)
u=x.a==v?x.aPa(!x.b):x
J.bh(s,u)}t.f=s},
$S:0}
C.dc6.prototype={
$0(){var x=this.a,w=J.bG(x.f,new C.dc5(this.b))
w=A.G(w,w.$ti.i("J.E"))
return x.f=w},
$S:0}
C.dc5.prototype={
$1(d){return d.a!=this.a.a},
$S:z+1}
C.dc2.prototype={
$0(){return this.a.Qg(this.b)},
$S:0}
C.dc1.prototype={
$3(d,e,f){var x=null
return A.r(x,D.a3K,B.h,B.aW,x,x,x,x,x,x,x,x,x,x)},
$S:41}
C.dc3.prototype={
$0(){return this.a.I2(this.b)},
$S:0}
C.dc4.prototype={
$1(d){return this.a.I0(this.b)},
$S:6}
C.dbX.prototype={
$0(){var x=this.a
return x.l(new C.dbW(x,this.b))},
$S:0}
C.dbW.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.dcc.prototype={
$0(){return this.a.bzz()},
$S:0}
C.dcd.prototype={
$0(){var x=this.a,w=A.bi(new C.dcb(x),null,y.z)
return A.ad(x,!1).ai(w)},
$S:0}
C.dcb.prototype={
$1(d){var x=this.a
return new A.yz(new C.dc9(x),new C.dca(x),A.a3i(x,null),null)},
$S:202}
C.dc9.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.dca.prototype={
$2(d,e){var x=A.bi(new C.dc8(d,e),null,y.z)
return A.ad(this.a,!1).ai(x)},
$S:31}
C.dc8.prototype={
$1(d){return new A.uN(this.a,this.b,null,null,null)},
$S:108}
C.cc3.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cc4.prototype={
$0(){return this.a.x=!1},
$S:0}
C.cc0.prototype={
$0(){var x=this.a
return x.l(new C.cc_(x))},
$S:0}
C.cc_.prototype={
$0(){return this.a.d="main"},
$S:0}
C.cc2.prototype={
$0(){var x=this.a
return x.l(new C.cc1(x))},
$S:0}
C.cc1.prototype={
$0(){return this.a.d="main"},
$S:0}
C.cck.prototype={
$0(){A.ad(this.a,!1).aH(!1)
return null},
$S:0}
C.ccc.prototype={
$0(){var x=this.a
return x.l(new C.ccb(x))},
$S:0}
C.ccb.prototype={
$0(){return this.a.d="horario"},
$S:0}
C.ccd.prototype={
$0(){var x=this.a
return x.l(new C.cca(x))},
$S:0}
C.cca.prototype={
$0(){return this.a.d="repetir"},
$S:0}
C.cce.prototype={
$0(){var x=this.a
return x.l(new C.cc9(x))},
$S:0}
C.cc9.prototype={
$0(){return this.a.d="mensagem"},
$S:0}
C.cc6.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=v.a
s=t.c
s.toString
x=2
return A.b(F.MD(s,v.b),$async$$0)
case 2:u=e
if(u!=null&&t.c!=null)t.l(new C.cc5(t,u))
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cc5.prototype={
$0(){var x=this.b
return this.a.e=B.b.aN(B.m.n(x.a),2,"0")+":"+B.b.aN(B.m.n(x.b),2,"0")},
$S:0}
C.cci.prototype={
$0(){var x=this.b
return x.l(new C.cch(this.a,x))},
$S:0}
C.cch.prototype={
$0(){var x=this.b,w=x.f=this.a.a
if(w!=="custom")x.r=C.ecq(w)},
$S:0}
C.ccj.prototype={
$0(){var x=this.b
return x.l(new C.ccg(this.a,x))},
$S:0}
C.ccg.prototype={
$0(){var x,w,v=this.b,u=this.a
if(B.c.k(v.gxY(),u.a)){x=v.gxY()
w=A.a2(x).i("R<1>")
u=A.G(new A.R(x,new C.ccf(u),w),w.i("J.E"))}else{x=A.G(v.gxY(),y.r)
x.push(u.a)
u=x}v.r=u},
$S:0}
C.ccf.prototype={
$1(d){return d!==this.a.a},
$S:37}
C.cc8.prototype={
$1(d){return this.a.l(new C.cc7())},
$S:3}
C.cc7.prototype={
$0(){},
$S:0}
C.diH.prototype={
$0(){var x=this.a,w=this.b,v=J.P(w)
x.e=y.e.a(v.h(w,0))
x.ga0f().sd1(0,x.e.a)
x.r=y.w.a(v.h(w,1))
x.w=!1},
$S:0}
C.diI.prototype={
$0(){return this.a.w=!1},
$S:0}
C.diJ.prototype={
$0(){return this.a.x=!0},
$S:0}
C.diK.prototype={
$0(){return this.a.x=!1},
$S:0}
C.diP.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(F.MD(v.b,v.c),$async$$0)
case 2:t=e
if(t!=null&&v.a.c!=null){u=v.a
u.l(new C.diO(u,t))}return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.diO.prototype={
$0(){var x=this.a,w=this.b
return x.e=x.e.bWK(B.b.aN(B.m.n(w.a),2,"0")+":"+B.b.aN(B.m.n(w.b),2,"0"))},
$S:0}
C.diQ.prototype={
$1(d){var x=this.a
return x.l(new C.diN(x,d))},
$S:6}
C.diN.prototype={
$0(){var x=this.a
return x.e=x.e.bWU(this.b)},
$S:0}
C.diR.prototype={
$1(d){var x=this.a
return x.l(new C.diM(x,d))},
$S:6}
C.diM.prototype={
$0(){var x=this.a
return x.e=x.e.bWQ(this.b)},
$S:0}
C.diS.prototype={
$1(d){var x=this.a
return x.l(new C.diL(x,d))},
$S:6}
C.diL.prototype={
$0(){var x=this.a
return x.e=x.e.bWN(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u
x(C.amw.prototype,"gQh","kt",0)
var w
x(w=C.ahq.prototype,"gQh","kt",0)
x(w,"gbzB","I1",0)
x(C.an_.prototype,"gQh","kt",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Q,[C.VK,C.uk,C.Ys,C.a6P,C.a7U,C.b13])
x(A.bY,[C.b8a,C.b8b,C.b89,C.blj,C.blk,C.bll,C.d3o,C.dc7,C.dbY,C.dc5,C.dc1,C.dc4,C.dcb,C.dc8,C.ccf,C.cc8,C.diQ,C.diR,C.diS])
x(A.cK,[C.bfD,C.dca])
w(C.WZ,A.a_)
x(A.ck,[C.bks,C.d3f,C.d3g,C.d3h,C.d3i,C.d3j,C.d3n,C.d3p,C.d3m,C.d3q,C.d3l,C.d3r,C.d3k,C.dc_,C.dc0,C.dbZ,C.dc6,C.dc2,C.dc3,C.dbX,C.dbW,C.dcc,C.dcd,C.dc9,C.cc3,C.cc4,C.cc0,C.cc_,C.cc2,C.cc1,C.cck,C.ccc,C.ccb,C.ccd,C.cca,C.cce,C.cc9,C.cc6,C.cc5,C.cci,C.cch,C.ccj,C.ccg,C.cc7,C.diH,C.diI,C.diJ,C.diK,C.diP,C.diO,C.diN,C.diM,C.diL])
x(A.X,[C.Kw,C.KE,C.Sx,C.KS])
x(A.a7,[C.amw,C.aUB,C.ahq,C.an_])
w(C.aOW,A.kr)})()
A.bF(b.typeUniverse,JSON.parse('{"Sx":{"X":[],"m":[]},"WZ":{"a_":[],"m":[]},"Kw":{"X":[],"m":[]},"amw":{"a7":["Kw"]},"KE":{"X":[],"m":[]},"aUB":{"a7":["KE"]},"aOW":{"b7":[]},"ahq":{"a7":["Sx"]},"KS":{"X":[],"m":[]},"an_":{"a7":["KS"]}}'))
var y=(function rtii(){var x=A.K
return{J:x("q<dPp>"),Z:x("q<a6P>"),D:x("q<a9<Q>>"),s:x("q<uk>"),v:x("q<fk>"),L:x("q<+(c,c)>"),S:x("q<c>"),p:x("q<m>"),t:x("q<o>"),w:x("L<a6P>"),T:x("L<uk>"),j:x("L<@>"),M:x("L<o>"),f:x("V<@,@>"),l:x("d5"),K:x("Q"),e:x("Ys"),N:x("c"),X:x("e2<o>"),q:x("fl"),y:x("A"),z:x("@"),r:x("o"),U:x("VK?"),u:x("c?"),I:x("o?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aKI=new A.bv(0,B.ap,Ah.L8,B.N,4)
D.cax=x([D.aKI],A.K("q<bv>"))
D.aI6=new A.u(B.f,null,null,null,D.cax,null,B.af)
D.WM=new C.b13()
D.cj_=x(["seg","ter","qua","qui","sex"],y.S)
D.aZ0=new C.VK(null,!0,D.cj_,"20:00","geral")
D.ZZ=new A.hV(1,null,16,16,null,null)
D.b4d=new A.O(20,0,20,48)
D.eha=new A.E("Ativar lembretes",null,B.c2,null,null,null,null,null,null,null,null)
D.eit=new A.E("Notifica\xe7\xe3o recorrente pra te lembrar de estudar.",null,I.bi,null,null,null,null,null,null,null,null)
D.cyh=x([D.eha,B.aF,D.eit],y.p)
D.aXG=new A.ea(B.B,B.d,B.e,B.n,null,B.i,null,0,D.cyh,null)
D.b6r=new A.aO(1,B.P,D.aXG,null)
D.e9l=new A.E("Alarme no celular",null,B.c2,null,null,null,null,null,null,null,null)
D.e9f=new A.E("Notifica\xe7\xe3o padr\xe3o ativada",null,U.hB,null,null,null,null,null,null,null,null)
D.c7q=x([D.e9l,B.aF,D.e9f],y.p)
D.aXa=new A.ea(B.B,B.d,B.e,B.n,null,B.i,null,0,D.c7q,null)
D.b7w=new A.aO(1,B.P,D.aXa,null)
D.a2u=new A.af(62377,"MaterialIcons",!1)
D.bpO=new A.a4(A6.nD,16,B.ai,null,null,null)
D.bqA=new A.a4(V.jQ,20,B.dN,null,null,null)
D.br6=new A.a4(D.a2u,20,B.a4,null,null,null)
D.bsk=new A.a4(B.cN,20,B.a4,null,null,null)
D.btf=new A.a4(Ab.Og,16,B.o,null,null,null)
D.a3K=new A.a4(B.aK,24,B.a4,null,null,null)
D.bvP=new A.a4(V.jQ,14,B.o,null,null,null)
D.bwB=new A.a4(B.kD,14,B.a4,null,null,null)
D.byj=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"America/Sao_Paulo",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.byv=new A.fN(null,null,null,null,null,null,null,null,null,null,null,"Ex: Preciso estudar Direito Penal...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.byy=new C.WZ(!0,null,!0,null)
D.a6o=x([0,1,2,3,4,5,6],y.t)
D.cAM=x(["local"],y.S)
D.bXc=new C.uk(null,!0,null,null,null,null,"Rotina de leitura","20:00","America/Sao_Paulo","daily",D.a6o,D.cAM,null,null)
D.bZF=x([0,6],y.t)
D.dzw=new A.Y("daily","Todos os dias")
D.dxI=new A.Y("weekdays","Dias da semana")
D.dvq=new A.Y("weekends","Fins de semana")
D.dwY=new A.Y("custom","Personalizado")
D.c5g=x([D.dzw,D.dxI,D.dvq,D.dwY],y.L)
D.dyS=new A.Y("seg","S")
D.dz3=new A.Y("ter","T")
D.dyE=new A.Y("qua","Q")
D.dyF=new A.Y("qui","Q")
D.dyU=new A.Y("sex","S")
D.dyQ=new A.Y("sab","S")
D.dx6=new A.Y("dom","D")
D.a9_=x([D.dyS,D.dz3,D.dyE,D.dyF,D.dyU,D.dyQ,D.dx6],y.L)
D.dt0=new A.Y(0,"D")
D.dth=new A.Y(1,"S")
D.dtq=new A.Y(2,"T")
D.dty=new A.Y(3,"Q")
D.dtH=new A.Y(4,"Q")
D.dtJ=new A.Y(5,"S")
D.dtR=new A.Y(6,"S")
D.ci9=x([D.dt0,D.dth,D.dtq,D.dty,D.dtH,D.dtJ,D.dtR],A.K("q<+(o,c)>"))
D.clE=x([1,2,3,4,5],y.t)
D.ac1=x([],y.Z)
D.ac8=x([],y.s)
D.cG6=x(["push"],y.S)
D.dvv=new A.Y("geral","Geral, motivacional")
D.dyk=new A.Y("oab","Foco OAB")
D.dyI=new A.Y("concurso","Foco Concurso")
D.cQD=x([D.dvv,D.dyk,D.dyI],y.L)
D.eg1=new A.E("Lembretes locais s\xf3 funcionam no app instalado (Android/iOS).",null,A0.TE,B.I,null,null,null,null,null,null,null)
D.ddQ=new A.C(Af.a_Z,D.eg1,null)
D.but=new A.a4(Al.ji,28,null,null,null,null)
D.eeO=new A.E("\xc1reas",null,A7.AL,null,null,null,null,null,null,null,null)
D.cI6=x([D.but,B.ah,D.eeO],y.p)
D.aXc=new A.ea(B.B,B.d,B.e,B.j,null,B.i,null,0,D.cI6,null)
D.deF=new A.C(L.ku,D.aXc,null)
D.RT=new C.Ys("America/Sao_Paulo","09:00",!0,!1,!0)
D.bqs=new A.a4(B.kD,16,B.o,null,null,null)
D.e7Z=new A.E("Hor\xe1rio",null,B.c2,null,null,null,null,null,null,null,null)
D.cQu=x([D.bqs,B.O,D.e7Z],y.p)
D.dHh=new A.aV(B.F,B.d,B.e,B.j,null,B.i,null,0,D.cQu,null)
D.e_v=new A.t(!0,null,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e0F=new A.t(!0,null,null,null,null,null,48,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,O.Pm,null,null)
D.e5D=new A.t(!0,B.bT,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7x=new A.E("Configure as op\xe7\xf5es do seu lembrete.",null,H.hC,null,null,null,null,null,null,null,null)
D.e8P=new A.E("Salvar",null,B.c2,null,null,null,null,null,null,null,null)
D.e99=new A.E("Confirmar",null,N.II,null,null,null,null,null,null,null,null)
D.eaU=new A.E("Detectado: America/Sao_Paulo",null,U.hB,null,null,null,null,null,null,null,null)
D.ebu=new A.E("Nenhum disparo registrado ainda.",null,H.hC,null,null,null,null,null,null,null,null)
D.ecW=new A.E("Sua conta",null,K.lO,null,null,null,null,null,null,null,null)
D.edS=new A.E("Ainda sem lembretes nesta categoria.",null,H.hC,null,null,null,null,null,null,null,null)
D.eeP=new A.E("Dias da semana",null,B.c2,null,null,null,null,null,null,null,null)
D.eg6=new A.E("Salvar lembrete",null,B.bh,null,null,null,null,null,null,null,null)
D.ejj=new A.E("Hist\xf3rico de disparos",null,K.lO,null,null,null,null,null,null,null,null)
D.ejo=new A.E("Hor\xe1rio padr\xe3o",null,B.c2,null,null,null,null,null,null,null,null)
D.ekh=new A.E("\xdaltimos 50 envios de qualquer lembrete seu.",null,I.bi,null,null,null,null,null,null,null,null)
D.ekU=new A.E("Fuso hor\xe1rio",null,B.c2,null,null,null,null,null,null,null,null)
D.elr=new A.E("Estilo da mensagem",null,B.c2,null,null,null,null,null,null,null,null)
D.elR=new A.E("Salvar prefer\xeancias",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["4aeSCJi9uTDZ333zgiW2pymcg70="]=a.current})($__dart_deferred_initializers__);