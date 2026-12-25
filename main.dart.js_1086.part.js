((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,W,C={
a3m(d,e){var x=B.b.q(A.n(d==null?"":d)).split(":"),w=A.b7(B.b.q(B.c.gN(x)),null),v=x.length>1?A.b7(B.b.q(x[1]),null):0
if(w==null||v==null)return e
return B.b.aN(B.m.n(B.m.U(w,0,23)),2,"0")+":"+B.b.aN(B.m.n(B.m.U(v,0,59)),2,"0")},
en3(d){var x,w,v,u,t=d.h(0,"id")
t=t==null?null:J.a3(t)
x=J.A(d.h(0,"ativo"),!1)
w=y.j
if(w.b(d.h(0,"dias"))){w=J.bB(w.a(d.h(0,"dias")),new C.b7M(),y.N).bE(0,new C.b7N())
w=A.ck(w,w.$ti.i("J.E"))
w=A.G(w,A.N(w).c)}else w=B.t
v=C.a3m(d.h(0,"horario"),"20:00")
u=d.h(0,"mensagem_tipo")
return new C.VF(t,!x,w,v,A.n(u==null?"geral":u))},
eqP(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="days_of_week",i="channels",h=d.h(0,"id")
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
r=C.a3m(d.h(0,"time_of_day"),"20:00")
q=d.h(0,"timezone")
q=A.n(q==null?"America/Sao_Paulo":q)
p=d.h(0,"preset")
p=A.n(p==null?"daily":p)
o=y.j
if(o.b(d.h(0,j))){n=y.X
m=n.i("R<J.E>")
m=A.ck(new A.R(new A.e2(J.bB(o.a(d.h(0,j)),new C.bkV(),y.I),n),new C.bkW(),m),m.i("J.E"))
n=A.G(m,A.N(m).c)}else n=B.dj
if(o.b(d.h(0,i))){o=J.bB(o.a(d.h(0,i)),new C.bkX(),y.N).dc(0)
o=A.G(o,A.N(o).c)}else o=B.t
m=d.h(0,"next_fire_at")
m=A.en(A.n(m==null?"":m))
l=d.h(0,"created_at")
return new C.uk(h,!x,w,v,u,t,s,r,q,p,n,o,m,A.en(A.n(l==null?"":l)))},
ebI(d){var x
switch(d){case"daily":x=D.a6m
break
case"weekdays":x=D.cmj
break
case"weekends":x=D.c_h
break
default:x=B.dj
break}return x},
eS7(d){var x
switch(d){case"daily":x="Todos os dias"
break
case"weekdays":x="Dias da semana"
break
case"weekends":x="Fins de semana"
break
default:x="Personalizado"
break}return x},
aYa(d){var x=null
return A.r(x,d,B.h,x,x,new A.u(B.y,x,A.ah(B.a0,1),A.p(16),x,x,B.k),x,x,x,x,B.ac,x,x,x)},
ewD(){return new C.Kv(null)},
ewN(){return new C.KD(null)},
ex3(){return new C.KR(null)},
VF:function VF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b7M:function b7M(){},
b7N:function b7N(){},
b7L:function b7L(d){this.a=d},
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
bkV:function bkV(){},
bkW:function bkW(){},
bkX:function bkX(){},
Yn:function Yn(d,e,f,g,h){var _=this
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
a7K:function a7K(){},
bfe:function bfe(){},
b0I:function b0I(){},
WU:function WU(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bk3:function bk3(d){this.a=d},
Kv:function Kv(d){this.a=d},
amk:function amk(d){var _=this
_.e=_.d=$
_.f=d
_.r=null
_.w=!0
_.x=!1
_.c=_.a=null},
d2t:function d2t(d,e){this.a=d
this.b=e},
d2u:function d2u(d){this.a=d},
d2v:function d2v(d){this.a=d},
d2w:function d2w(d,e){this.a=d
this.b=e},
d2x:function d2x(d){this.a=d},
d2C:function d2C(d){this.a=d},
d2B:function d2B(d,e){this.a=d
this.b=e},
d2D:function d2D(d,e){this.a=d
this.b=e},
d2A:function d2A(d,e){this.a=d
this.b=e},
d2E:function d2E(d,e){this.a=d
this.b=e},
d2z:function d2z(d,e){this.a=d
this.b=e},
d2F:function d2F(d,e){this.a=d
this.b=e},
d2y:function d2y(d,e){this.a=d
this.b=e},
KD:function KD(d){this.a=d},
aUk:function aUk(d,e){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.w=!0
_.x="all"
_.c=_.a=null},
dbc:function dbc(d,e){this.a=d
this.b=e},
dbd:function dbd(d){this.a=d},
dbk:function dbk(d){this.a=d},
dba:function dba(d,e){this.a=d
this.b=e},
dbb:function dbb(d,e){this.a=d
this.b=e},
dbj:function dbj(d,e){this.a=d
this.b=e},
dbi:function dbi(d){this.a=d},
dbf:function dbf(d,e){this.a=d
this.b=e},
dbe:function dbe(){},
dbg:function dbg(d,e){this.a=d
this.b=e},
dbh:function dbh(d,e){this.a=d
this.b=e},
db9:function db9(d,e){this.a=d
this.b=e},
db8:function db8(d,e){this.a=d
this.b=e},
dbp:function dbp(d){this.a=d},
dbq:function dbq(d){this.a=d},
dbo:function dbo(d){this.a=d},
dbm:function dbm(d){this.a=d},
dbn:function dbn(d){this.a=d},
dbl:function dbl(d,e){this.a=d
this.b=e},
aOF:function aOF(d,e){this.b=d
this.a=e},
Su:function Su(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahf:function ahf(){var _=this
_.d="main"
_.w=_.r=_.f=_.e=$
_.x=!1
_.c=_.a=null},
cbf:function cbf(d){this.a=d},
cbg:function cbg(d){this.a=d},
cbc:function cbc(d){this.a=d},
cbb:function cbb(d){this.a=d},
cbe:function cbe(d){this.a=d},
cbd:function cbd(d){this.a=d},
cbw:function cbw(d){this.a=d},
cbo:function cbo(d){this.a=d},
cbn:function cbn(d){this.a=d},
cbp:function cbp(d){this.a=d},
cbm:function cbm(d){this.a=d},
cbq:function cbq(d){this.a=d},
cbl:function cbl(d){this.a=d},
cbi:function cbi(d,e){this.a=d
this.b=e},
cbh:function cbh(d,e){this.a=d
this.b=e},
cbu:function cbu(d,e){this.a=d
this.b=e},
cbt:function cbt(d,e){this.a=d
this.b=e},
cbv:function cbv(d,e){this.a=d
this.b=e},
cbs:function cbs(d,e){this.a=d
this.b=e},
cbr:function cbr(d){this.a=d},
cbk:function cbk(d){this.a=d},
cbj:function cbj(){},
KR:function KR(d){this.a=d},
amO:function amO(d,e){var _=this
_.d=$
_.e=d
_.f=$
_.r=e
_.w=!0
_.x=!1
_.c=_.a=null},
dic:function dic(d,e){this.a=d
this.b=e},
did:function did(d){this.a=d},
die:function die(d){this.a=d},
dif:function dif(d){this.a=d},
dik:function dik(d,e,f){this.a=d
this.b=e
this.c=f},
dij:function dij(d,e){this.a=d
this.b=e},
dil:function dil(d){this.a=d},
dii:function dii(d,e){this.a=d
this.b=e},
dim:function dim(d){this.a=d},
dih:function dih(d,e){this.a=d
this.b=e},
din:function din(d){this.a=d},
dig:function dig(d,e){this.a=d
this.b=e},
bkY(d,e,f,g){var x=0,w=A.l(y.M),v
var $async$bkY=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.X4(),$async$bkY)
case 3:v=B.dj
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bkY,w)},
Iw(d){var x=0,w=A.l(y.H),v
var $async$Iw=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.X4(),$async$Iw)
case 3:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Iw,w)}},D,N,E,X,O,Y,H,Z,A_,A0,A1,A2,A3,P,A4,A5,A6,A7,A8,A9,Aa,Ab,Ac,Ad,Q,Ae,Af,K,Ag,L,Ah,Ai,R,Aj,Ak,Al,M,S,T,I,U,V,F,Am,G,An,Ao,Ap
J=c[1]
A=c[0]
B=c[2]
W=c[789]
C=a.updateHolder(c[66],C)
D=c[779]
N=c[781]
E=c[104]
X=c[786]
O=c[780]
Y=c[793]
H=c[311]
Z=c[778]
A_=c[710]
A0=c[790]
A1=c[579]
A2=c[456]
A3=c[788]
P=c[785]
A4=c[794]
A5=c[637]
A6=c[791]
A7=c[531]
A8=c[782]
A9=c[349]
Aa=c[325]
Ab=c[792]
Ac=c[461]
Ad=c[423]
Q=c[722]
Ae=c[476]
Af=c[256]
K=c[533]
Ag=c[321]
L=c[267]
Ah=c[542]
Ai=c[543]
R=c[236]
Aj=c[787]
Ak=c[563]
Al=c[760]
M=c[588]
S=c[587]
T=c[783]
I=c[259]
U=c[283]
V=c[593]
F=c[195]
Am=c[751]
G=c[181]
An=c[669]
Ao=c[133]
Ap=c[784]
C.VF.prototype={
Tq(d,e,f,g,h){var x=this,w=g==null?x.a:g,v=d==null?x.b:d,u=e==null?x.c:e,t=f==null?x.d:f
return new C.VF(w,v,u,t,h==null?x.e:h)},
aPf(d){var x=null
return this.Tq(d,x,x,x,x)},
amn(d){var x=null
return this.Tq(x,x,x,d,x)},
bX2(d){var x=null
return this.Tq(x,x,x,x,d)},
bWW(d){var x=null
return this.Tq(x,d,x,x,x)},
bX_(d){var x=null
return this.Tq(x,x,d,x,x)}}
C.uk.prototype={
gaW4(){var x=this.e
return x!=null&&x.length!==0?x:"Rotina de leitura"},
amp(d,e,f,g,h,i){var x=this,w=f==null?x.a:f,v=e==null?x.b:e,u=i==null?x.r:i,t=h==null?x.w:h,s=g==null?x.y:g,r=d==null?x.z:d
return new C.uk(w,v,x.c,x.d,x.e,x.f,u,t,x.x,s,r,x.Q,x.as,x.at)},
amn(d){var x=null
return this.amp(x,x,d,x,x,x)},
aPg(d){var x=null
return this.amp(x,d,x,x,x,x)},
bXc(d,e,f,g){return this.amp(d,null,null,e,f,g)}}
C.Yn.prototype={
Tr(d,e,f,g,h){var x=this,w=h==null?x.a:h,v=d==null?x.b:d,u=g==null?x.c:g,t=f==null?x.d:f
return new C.Yn(w,v,u,t,e==null?x.e:e)},
bX7(d){var x=null
return this.Tr(x,x,x,x,d)},
bWY(d){var x=null
return this.Tr(x,d,x,x,x)},
bX0(d){var x=null
return this.Tr(x,x,d,x,x)},
bX4(d){var x=null
return this.Tr(x,x,x,d,x)},
bWV(d){var x=null
return this.Tr(d,x,x,x,x)}}
C.a6F.prototype={
gaas(){var x=this.b
switch(x){case"reading":x="Leitura"
break
case"article_time":x="Artigo \xb7 hor\xe1rio"
break
case"location":x="Artigo \xb7 local"
break
default:break}return x}}
C.a7K.prototype={
gSq(){var x=G.mQ()
if(x==null)x=null
else{x=x.gaM().e.a
x=x==null?null:x.r
x=x==null?null:x.a}return x},
gOH(){var x=G.mQ(),w=this.gSq()
if(x==null||w==null)throw A.y(A.aS("sem-login"))
return new A.X(x,w)},
To(){var x=0,w=A.l(y.U),v,u=this,t,s,r,q
var $async$To=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:r=G.mQ()
q=u.gSq()
if(r==null||q==null){v=null
x=1
break}x=3
return A.b(r.a0("user_reminders").aD(0,"*").a9("user_id",q).bB(1),$async$To)
case 3:t=e
s=J.P(t)
if(s.gad(t)){v=null
x=1
break}v=C.en3(A.bQ(y.f.a(s.gN(t)),y.N,y.z))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$To,w)},
FA(d,e){return this.aYW(d,e)},
aYW(d,e){var x=0,w=A.l(y.u),v,u=this,t,s,r,q,p,o,n
var $async$FA=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:r=u.gOH()
q=r.a
p=d.c
p=A.h7(p,A.a0(p).c)
p=A.G(p,A.N(p).c)
t=A.a5(["user_id",r.b,"dias",p,"horario",C.a3m(d.d,"20:00")+":00","ativo",d.b,"mensagem_tipo",d.e,"local_notification_ids",e],y.N,y.z)
s=d.a
x=s==null?3:4
break
case 3:x=5
return A.b(u.To(),$async$FA)
case 5:p=g
s=p==null?null:p.a
case 4:x=s!=null?6:7
break
case 6:x=8
return A.b(q.a0("user_reminders").dk(0,t).a9("id",s),$async$FA)
case 8:v=s
x=1
break
case 7:o=A
n=J
x=9
return A.b(q.a0("user_reminders").eu(0,t).aD(0,"id").MJ(0),$async$FA)
case 9:v=o.n(n.w(g,"id"))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$FA,w)},
Vc(){var x=0,w=A.l(y.T),v,u=this,t,s,r,q,p,o,n,m
var $async$Vc=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:n=G.mQ()
m=u.gSq()
if(n==null||m==null){v=D.ac8
x=1
break}x=3
return A.b(n.a0("reading_reminders").aD(0,"*").a9("user_id",m),$async$Vc)
case 3:t=e
s=A.a([],y.s)
for(r=J.aj(t),q=y.f,p=y.N,o=y.z;r.t();)s.push(C.eqP(A.bQ(q.a(r.gC(r)),p,o)))
B.c.b9(s,new C.bfe())
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Vc,w)},
FC(d){return this.aYZ(d)},
aYZ(a3){var x=0,w=A.l(y.N),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$FC=A.h(function(a4,a5){if(a4===1)return A.i(a5,w)
for(;;)switch(x){case 0:k=u.gOH()
j=k.a
i=a3.c
h=a3.r
g=a3.w
f=C.a3m(g,"20:00")
e=a3.z
d=A.a0(e).c
a0=A.h7(e,d)
a0=A.G(a0,A.N(a0).c)
B.c.ew(a0)
t=A.a5(["user_id",k.b,"livro_id",i,"livro_area",a3.d,"livro_titulo",a3.e,"livro_capa",a3.f,"title",h,"time_of_day",f+":00","timezone",a3.x,"preset",a3.y,"days_of_week",a0,"channels",D.cGM,"message_style","padrao","enabled",a3.b,"next_fire_at",null],y.N,y.z)
f=a3.a
x=f!=null?3:4
break
case 3:x=5
return A.b(j.a0("reading_reminders").dk(0,t).a9("id",f),$async$FC)
case 5:v=f
x=1
break
case 4:s=A.h7(e,d)
a1=J
x=6
return A.b(u.Vc(),$async$FC)
case 6:f=a1.aj(a5)
case 7:if(!f.t()){x=8
break}e=f.gC(f)
if(!e.b||e.a==null){x=7
break}d=e.c
if(d==null)d=""
a0=i==null?"":i
r=B.b.q(e.r)
q=B.b.q(h)
p=C.a3m(e.w,"20:00")
o=C.a3m(g,"20:00")
n=e.z
m=A.a0(n).c
l=A.h7(n,m).a===s.a&&A.h7(n,m).aP9(s)
if(d===a0&&r.toLowerCase()===q.toLowerCase()&&p===o&&l){i=e.a
i.toString
v=i
x=1
break}x=7
break
case 8:a1=A
a2=J
x=9
return A.b(j.a0("reading_reminders").eu(0,t).aD(0,"id").MJ(0),$async$FC)
case 9:v=a1.n(a2.w(a5,"id"))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$FC,w)},
a53(d){return this.bUf(d)},
bUf(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a53=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:t=y.z
t=v.gOH().a.a0("reading_reminders").dk(0,A.a5(["enabled",!d.b,"next_fire_at",null],t,t))
u=d.a
u.toString
x=2
return A.b(t.a9("id",u),$async$a53)
case 2:return A.j(null,w)}})
return A.k($async$a53,w)},
Uc(d){return this.c0h(d)},
c0h(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$Uc=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.gOH().a.a0("reading_reminders").hj(0)
t=d.a
t.toString
x=2
return A.b(u.a9("id",t),$async$Uc)
case 2:return A.j(null,w)}})
return A.k($async$Uc,w)},
a9B(){var x=0,w=A.l(y.e),v,u=this,t,s,r,q,p
var $async$a9B=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:q=G.mQ()
p=u.gSq()
if(q==null||p==null){v=D.RH
x=1
break}x=3
return A.b(q.a0("user_reminder_preferences").aD(0,"*").a9("user_id",p).bB(1),$async$a9B)
case 3:t=e
s=J.P(t)
if(s.gad(t)){v=D.RH
x=1
break}s=A.bQ(y.f.a(s.gN(t)),y.N,y.z)
r=s.h(0,"timezone")
v=new C.Yn(A.n(r==null?"America/Sao_Paulo":r),C.a3m(s.h(0,"default_time"),"09:00"),!J.A(s.h(0,"push_enabled"),!1),J.A(s.h(0,"horus_enabled"),!0),!J.A(s.h(0,"failure_alerts"),!1))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a9B,w)},
X9(d){return this.aZ4(d)},
aZ4(d){var x=0,w=A.l(y.H),v=this,u
var $async$X9=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.gOH()
x=2
return A.b(u.a.a0("user_reminder_preferences").LX(A.a5(["user_id",u.b,"timezone",d.a,"default_time",d.b,"push_enabled",d.c,"horus_enabled",d.d,"failure_alerts",d.e,"updated_at",new A.aL(Date.now(),0,!1).cS().c4()],y.N,y.z)),$async$X9)
case 2:return A.j(null,w)}})
return A.k($async$X9,w)},
a7J(){var x=0,w=A.l(y.w),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a7J=A.h(function(a0,a1){if(a0===1)return A.i(a1,w)
for(;;)switch(x){case 0:e=G.mQ()
d=u.gSq()
if(e==null||d==null){v=D.ac1
x=1
break}x=3
return A.b(e.a0("reminder_dispatch_log").aD(0,"*").a9("user_id",d).cb(0,"created_at",!1).bB(50),$async$a7J)
case 3:t=a1
s=y.N
r=A.au(s)
q=A.a([],y.Z)
for(p=J.aj(t),o=y.f,n=y.z;p.t();){m=o.a(p.gC(p))
l=J.w(m,"id")
if(r.E(0,A.n(l==null?"":l))){m=A.bQ(m,s,n)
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
h=A.c7(m.h(0,"retry_attempt"))
h=h==null?null:B.l.a8(h)
if(h==null)h=0
g=m.h(0,"livro_titulo")
g=g==null?null:J.a3(g)
f=m.h(0,"article_titulo")
f=f==null?null:J.a3(f)
m=m.h(0,"created_at")
q.push(new C.a6F(l,k,j,i,h,g,f,A.en(A.n(m==null?"":m))))}}v=q
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a7J,w)}}
C.b0I.prototype={
aNM(d){return C.bkY(d.b,d.c,d.d,d.e)},
Jz(d){return this.bU5(d)},
bU5(d){var x=0,w=A.l(y.H),v,u
var $async$Jz=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=d.a
if(u==null){x=1
break}x=!d.b||d.z.length===0?3:4
break
case 3:x=5
return A.b(C.Iw(u),$async$Jz)
case 5:x=1
break
case 4:x=6
return A.b(C.Iw(u),$async$Jz)
case 6:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Jz,w)}}
C.WU.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.e,q=r?40:48,p=r?24:28,o=r?20:24
r=t.d==null?s:new C.bk3(t)
x=A.p(999)
w=t.c
v=w?B.o:B.aW
u=A.p(999)
w=w?B.aB:B.a8
return A.aA(!1,x,!0,A.iF(s,Ao.dOH(w,A.r(s,s,B.h,s,s,D.aIk,s,o,s,Al.Dt,s,s,s,o),B.aF,B.km),s,B.aF,new A.u(v,s,s,u,s,s,B.k),B.km,s,p,s,s,s,s,q),s,!0,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s)}}
C.Kv.prototype={
K(){return new C.amk(D.aZB)}}
C.amk.prototype={
grX(){var x=this.d
if(x===$){this.a.toString
x=this.d=new C.a7K()}return x},
gGg(){var x=this.e
if(x===$){this.a.toString
x=this.e=D.WB}return x},
a2(){this.a7()
this.a.toString
this.mi()},
mi(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$mi=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(t.grX().To(),$async$mi)
case 6:s=e
if(t.c!=null)t.l(new C.d2t(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
if(t.c!=null)t.l(new C.d2u(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$mi,w)},
ks(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$ks=A.h(function(d,a0){if(d===1){t.push(a0)
x=u}for(;;)switch(x){case 0:if(r.x){x=1
break}l=r.f
if(l.b&&l.c.length===0){r.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Escolha ao menos 1 dia",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}r.l(new C.d2v(r))
u=4
l={}
k=r.gGg()
x=7
return A.b(k.aNM(r.f),$async$ks)
case 7:q=a0
l.a=null
u=9
e=l
x=12
return A.b(r.grX().FA(r.f,q),$async$ks)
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
return A.b(k.aNM(l==null?r.f.aPf(!1):l),$async$ks)
case 17:u=8
x=16
break
case 14:u=13
g=t.pop()
o=A.a1(g)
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
break}r.l(new C.d2w(l,r))
l=r.c
l.toString
k=r.f.b?"Lembretes agendados!":"Lembretes desativados."
l.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d(k,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
f=t.pop()
m=A.a1(f)
l=r.c
if(l!=null){k=A.n(m instanceof A.iQ?"fa\xe7a login":m)
l.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Erro ao salvar: "+k,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new C.d2x(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$ks,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.f.b,n=q.w?L.fE:p,m=y.p,l=C.aYa(A.M(A.a([D.b70,new C.WU(o,new C.d2C(q),!1,p)],m),B.j,p,B.d,B.e,0,p,p)),k=o?new C.d2D(q,d):p,j=A.p(8),i=A.ah(B.a0,1),h=A.p(8),g=q.f
k=C.aYa(A.x(A.a([D.dHQ,B.M,A.aA(!1,j,!0,A.r(p,A.d(g.d,p,p,p,p,p,A.af(p,p,o?B.a4:B.a4.j(0.5),p,p,p,p,p,p,p,O.P5,18,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(B.L,p,i,h,p,p,B.k),p,p,p,p,B.ek,p,p,1/0),p,!0,p,p,p,p,p,p,p,p,p,p,p,k,p,p,p,p,p,p,p)],m),B.n,p,B.d,B.e,0,B.i))
j=A.a([],m)
for(x=0;x<7;++x){i={}
h=D.a8W[x]
i.a=null
w=h.a
i.a=w
g=o?new C.d2E(i,q):p
v=new A.ap(8,8)
u=B.c.k(q.f.c,w)?B.o:B.aW
t=new A.ap(8,8)
if(B.c.k(q.f.c,i.a))i=B.f
else i=B.a5.j(o?1:0.4)
j.push(new A.aO(1,B.P,new A.B(Q.yd,new R.j_(1,A.aA(!1,new A.aB(v,v,v,v),!0,A.r(B.w,A.d(h.b,p,p,p,p,p,new A.t(!0,i,p,p,p,p,14,B.q,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(u,p,p,new A.aB(t,t,t,t),p,p,B.k),p,p,p,p,p,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,g,p,p,p,p,p,p,p),p),p),p))}j=C.aYa(A.x(A.a([D.ef7,B.z,A.M(j,B.j,p,B.d,B.e,0,p,p)],m),B.n,p,B.d,B.e,0,B.i))
i=A.a([D.elJ,B.z],m)
for(x=0;x<3;++x){h={}
g=D.cRk[x]
h.a=null
w=g.a
h.a=w
v=o?new C.d2F(h,q):p
u=new A.ap(8,8)
t=q.f.e===w?B.o.j(0.15):B.aW
h=q.f.e===h.a
s=new A.as(h?B.o:B.J,1,B.D,-1)
r=new A.ap(8,8)
if(h)h=B.a4
else h=B.a5.j(o?1:0.4)
i.push(new A.B(B.bS,A.aA(!1,new A.aB(u,u,u,u),!0,A.r(p,A.d(g.b,p,p,p,p,p,new A.t(!0,h,p,p,p,p,14,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(t,p,new A.br(s,s,s,s),new A.aB(r,r,r,r),p,p,B.k),p,p,p,p,Ah.jM,p,p,1/0),p,!0,p,p,p,p,p,p,p,p,p,p,p,v,p,p,p,p,p,p,p),p))}i=C.aYa(A.x(i,B.n,p,B.d,B.e,0,B.i))
h=q.x?p:q.gQm()
g=A.bP(B.o,p,p,p,p,B.f,p,p,p,p,new A.bg(A.p(12),B.A),p,p,p)
m=A.a([l,B.K,k,B.K,j,B.K,i,B.K,new A.ac(1/0,48,A.cp(q.x?B.lG:D.e9d,p,h,g),p)],m)
m.push(D.dep)
return E.Iu(p,!1,p,B.o,n,p,m,B.iJ,"Lembretes de estudo")}}
C.KD.prototype={
K(){return new C.aUk(D.ac8,A.au(y.N))}}
C.aUk.prototype={
grX(){var x=this.d
if(x===$){this.a.toString
x=this.d=new C.a7K()}return x},
gGg(){var x=this.e
if(x===$){this.a.toString
x=this.e=D.WB}return x},
a2(){this.a7()
this.a.toString
this.mi()},
mi(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$mi=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(t.grX().Vc(),$async$mi)
case 6:s=e
if(t.c!=null)t.l(new C.dbc(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
if(t.c!=null)t.l(new C.dbd(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$mi,w)},
gbzQ(){var x=J.bO(this.f,new C.dbk(this))
x=A.G(x,x.$ti.i("J.E"))
return x},
Ql(d){return this.b98(d)},
bzN(){return this.Ql(null)},
b98(d){var x=0,w=A.l(y.H),v=this,u
var $async$Ql=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.dk(B.y,null,new C.dba(v,d),null,u,!0,!0,!0,A9.dA,null,null,!1,!1,y.y),$async$Ql)
case 2:if(f===!0){u=v.c!=null
if(u)v.a.toString}else u=!1
if(u)v.mi()
return A.j(null,w)}})
return A.k($async$Ql,w)},
I0(d){return this.bbk(d)},
bbk(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$I0=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=d.a
m=n==null
l=m?d.r:n
k=r.r
if(!k.E(0,l)){x=1
break}u=4
x=7
return A.b(r.grX().a53(d),$async$I0)
case 7:x=d.b&&!m?8:10
break
case 8:r.gGg()
x=11
return A.b(C.Iw(n),$async$I0)
case 11:x=9
break
case 10:x=12
return A.b(r.gGg().Jz(d.aPg(!0)),$async$I0)
case 12:case 9:if(r.c!=null)r.l(new C.dbb(r,d))
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
q=A.a1(j)
m=r.c
if(m!=null){o=A.n(q)
m.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d(o,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))}s.push(6)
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
I2(d){return this.boI(d)},
boI(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$I2=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:m=s.c
m.toString
x=3
return A.b(E.aqs(m,"Excluir",'Tem certeza que deseja excluir o lembrete "'+d.gaW4()+'"? Esta a\xe7\xe3o n\xe3o pode ser desfeita.',"Excluir lembrete?"),$async$I2)
case 3:if(!f||s.c==null){x=1
break}u=5
x=8
return A.b(s.grX().Uc(d),$async$I2)
case 8:m=d.a
x=m!=null?9:10
break
case 9:u=12
s.gGg()
x=15
return A.b(C.Iw(m),$async$I2)
case 15:u=5
x=14
break
case 12:u=11
l=t.pop()
r=A.a1(l)
q=A.ak(l)
x=14
break
case 11:x=5
break
case 14:case 10:if(s.c==null){x=1
break}s.l(new C.dbj(s,d))
s.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Lembrete removido",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
u=2
x=7
break
case 5:u=4
k=t.pop()
p=A.a1(k)
m=s.c
if(m!=null){n=A.n(p)
m.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d(n,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))}x=7
break
case 4:x=2
break
case 7:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$I2,w)},
bzR(d){var x,w
if(!d.b)return"Desativado"
x=d.as
w=x==null?null:x.hR()
if(w==null)return"Agendando\u2026"
return"Pr\xf3ximo: "+N.z0[B.m.a4(A.ng(w),7)]+" "+E.dVF(w)},
ajz(d,e){var x=null,w=A.p(999)
return A.r(x,A.M(A.a([A.al(d,B.a5,x,x,x,12),B.bA,A.d(e,x,x,x,x,x,A8.wz,x,x,x)],y.p),B.j,x,B.d,B.F,0,x,x),B.h,x,x,new A.u(B.aW,x,x,w,x,x,B.k),x,x,x,x,A2.fd,x,x,x)},
bzO(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.ah(B.a0,1),l=A.p(16),k=A.p(8),j=d.f
if(B.b.O(j==null?"":j,"http")){j.toString
j=A.hF(j,B.w,168,new C.dbe(),B.aV,!1,n,n,n,n,n,B.cj,n)}else j=A.r(n,D.a3H,B.h,B.aW.j(0.6),n,n,n,n,n,n,n,n,n,n)
j=A.dE(k,new A.ac(56,80,j,n),B.a1,n)
k=A.d(d.gaW4(),n,1,B.x,n,n,T.ir,n,n,n)
x=y.p
w=A.M(A.a([D.bxc,B.aL,A.d(d.w,n,n,n,n,n,B.hV,n,n,n)],x),B.j,n,B.d,B.e,0,n,n)
v=A.a([],x)
for(u=d.z,t=0;t<7;++t){s=B.c.k(u,t)?B.o.j(0.8):B.aW
r=new A.ap(6,6)
q=A5.ph[t]
p=B.c.k(u,t)?B.f:B.a5.j(0.5)
v.push(new A.B(Ap.a_d,A.r(B.w,A.d(q,n,n,n,n,n,new A.t(!0,p,n,n,n,n,10,B.q,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.h,n,n,new A.u(s,n,n,new A.aB(r,r,r,r),n,n,B.k),n,20,n,n,n,n,n,20),n))}v=A.M(v,B.j,n,B.d,B.e,0,n,n)
u=A.a([],x)
s=d.Q
if(B.c.k(s,"push"))u.push(o.ajz(B.iJ,"Push"))
if(B.c.k(s,"local"))u.push(o.ajz(D.a2q,"App"))
if(B.c.k(s,"horus_whatsapp"))u.push(o.ajz(B.fN,"WhatsApp"))
return A.r(n,A.x(A.a([A.aA(!1,n,!0,new A.B(B.ac,A.M(A.a([j,B.U,A.Z(A.x(A.a([k,B.aa,w,B.X,v,B.M,A.cs(B.az,u,B.aM,n,0,6)],x),B.n,n,B.am,B.e,0,B.i),1)],x),B.j,n,B.d,B.e,0,n,n),n),n,!0,n,n,n,n,n,n,n,n,n,n,n,new C.dbf(o,d),n,n,n,n,n,n,n),A.r(n,A.M(A.a([A.aA(!1,n,!0,A.r(n,D.bwp,B.h,n,n,new A.u(B.o.j(0.1),n,n,n,n,n,B.ad),n,28,n,n,n,n,n,28),B.b1,!0,n,n,n,n,n,n,n,n,n,n,n,new C.dbg(o,d),n,n,n,n,n,n,n),B.U,A.Z(A.d(o.bzR(d),n,n,n,n,n,An.Ap,n,n,n),1),new C.WU(d.b,new C.dbh(o,d),!0,n)],x),B.j,n,B.d,B.e,0,n,n),B.h,n,n,P.ok,n,n,n,n,B.ek,n,n,n)],x),B.j,n,B.d,B.e,0,B.i),B.a1,n,n,new A.u(B.y,n,m,l,n,n,B.k),n,n,n,n,n,n,n,n)},
aul(d,e,f,g){var x=null,w=this.x===f,v=g==null?B.o:g,u=A.al(d,w?v:B.a4,x,x,x,28)
return A.Z(A.aA(!1,x,!0,new A.B(K.kr,A.x(A.a([u,B.ah,A.d(e,x,x,x,x,x,A.af(x,x,w?v:B.a4,x,x,x,x,x,x,x,x,11,x,x,B.q,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),B.j,x,B.d,B.e,0,B.i),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.db9(this,f),x,x,x,x,x,x,x),1)},
auk(d,e,f){return this.aul(d,e,f,null)},
A(d){var x,w=this,v=null,u=w.gbzQ(),t=w.x==="reading"?B.d8:B.o,s=w.w?L.fE:v,r=A.p(16),q=t.j(0.05),p=A.p(16),o=y.p
p=A.a([A.aA(!1,r,!0,A.eO(A.r(B.w,A.M(A.a([A.al(Ak.nr,t,v,v,v,20),B.O,A.d("Novo lembrete",v,v,v,v,v,A.af(v,v,t,v,v,v,v,v,v,v,v,v,v,v,B.q,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],o),B.j,v,B.am,B.e,0,v,v),B.h,v,v,new A.u(q,v,v,p,v,v,B.k),v,56,v,v,v,v,v,v),v,v,new C.aOF(t,v),B.b_),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dbp(w),v,v,v,v,v,v,v),B.z],o)
r=u.length
if(r===0)p.push(new A.B(A1.oP,A.x(A.a([A.al(B.dP,B.a5.j(0.5),v,v,v,40),B.z,D.eeb],o),B.j,v,B.d,B.e,0,B.i),v))
else for(x=0;x<u.length;u.length===r||(0,A.I)(u),++x)p.push(new A.B(B.ce,w.bzO(u[x]),v))
s=A.Z(E.Iu(v,!1,v,B.o,s,v,p,v,"Meus Lembretes"),1)
r=B.y.j(0.95)
return A.by(v,v,A.x(A.a([s,A.r(v,A.ch(!0,A.aR(new A.b2(Am.mY,new A.B(X.MM,A.M(A.a([w.auk(Ac.E7,"Todos","all"),w.auk(B.uS,"Hor\xe1rio","time"),w.aul(B.aK,"Leitura","reading",B.d8),A.Z(A.aA(!1,v,!0,D.dfe,v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.dbq(d),v,v,v,v,v,v,v),1)],o),B.j,v,B.d,B.e,0,v,v),v),v),v,v,v),B.W,!1),B.h,v,v,new A.u(r,v,Aj.og,Aa.i1,v,v,B.k),v,v,v,v,v,v,v,v)],o),B.j,v,B.d,B.e,0,B.i),v,v,v)}}
C.aOF.prototype={
aL(d,e){var x,w,v,u,t,s,r,q,p,o,n=y.v,m=new A.bW($.aH().r,B.an,null,null,A.a([],n))
m.L(new A.kc(A.d2(new A.ae(0,0,0+e.a,0+e.b),B.eK)))
x=A.b4()
x.r=this.b.j(0.5).gB(0)
x.b=B.b8
x.c=2
for(w=A.a76(m),v=A.a([],y.J),u=new A.a77(w,!1,v),t=w.a;u.t();){s=u.c
if(s===0||u.f)A.aF(A.k2('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--s
r=new A.Wc(u,s)
q=0
for(;;){u.Du()
p=v[s].b
p===$&&A.f()
if(!(q<p.a.length()))break
u.Du()
p=v[s].b
p===$&&A.f()
o=B.m.U(q+6,0,p.a.length())
d.bu(new A.bW(t,w.b,null,new A.d0([r,q,o,!0]),A.a([],n)),x)
q+=11}}},
cJ(d){return!d.b.u(0,this.b)}}
C.Su.prototype={
K(){return new C.ahf()}}
C.ahf.prototype={
ga1_(){var x,w=this.e
if(w===$){x=this.a.e
w=x==null?null:x.w
w=this.e=w==null?"20:00":w}return w},
gIF(){var x,w=this.f
if(w===$){x=this.a.e
w=x==null?null:x.y
w=this.f=w==null?"daily":w}return w},
gxY(){var x,w=this.r
if(w===$){x=this.a.e
w=x==null?null:x.z
w=this.r=w==null?C.ebI("daily"):w}return w},
gQF(){var x,w,v=this.w
if(v===$){x=this.a.e
w=x==null
if((w?null:x.r.length!==0)===!0)x=x.r
else x=(w?null:x.e)!=null?"Ler "+A.n(x.e):"Rotina de leitura"
v=this.w=new A.ci(new A.el(x,B.dC,B.cs),$.aD())}return v},
p(){var x=this.gQF()
x.a1$=$.aD()
x.Y$=0
this.a5()},
gaEx(){var x,w,v,u=this,t=u.a.e
if(t==null)t=D.bXP
x=u.gQF().a.a
w=u.ga1_()
v=u.gIF()
return t.bXc(u.gxY(),v,w,x)},
ks(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k
var $async$ks=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.x){x=1
break}if(r.gxY().length===0){r.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Escolha ao menos 1 dia",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}if(B.b.q(r.gQF().a.a).length===0){r.c.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("A mensagem n\xe3o pode estar vazia",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
x=1
break}r.l(new C.cbf(r))
u=4
x=7
return A.b(r.a.c.FC(r.gaEx()),$async$ks)
case 7:q=e
p=r.gaEx().amn(q)
n=p.b
m=r.a
x=n?8:10
break
case 8:x=11
return A.b(m.d.Jz(p),$async$ks)
case 11:x=9
break
case 10:m.toString
x=12
return A.b(C.Iw(q),$async$ks)
case 12:case 9:n=r.c
if(n==null){s=[1]
x=5
break}n.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Lembrete salvo!",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
n=r.c
n.toString
A.ad(n,!1).aH(!0)
s.push(6)
x=5
break
case 4:u=3
k=t.pop()
o=A.a1(k)
n=r.c
if(n!=null){m=A.n(o instanceof A.iQ?"fa\xe7a login":o)
n.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Erro ao salvar: "+m,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new C.cbg(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$ks,w)},
I1(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$I1=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=s.a.e
l=m
if((l==null?null:l.a)==null){x=1
break}l=s.c
l.toString
x=3
return A.b(E.aqs(l,"Apagar",null,"Apagar este lembrete?"),$async$I1)
case 3:if(!e||s.c==null){x=1
break}u=5
l=s.a.c
o=m
o.toString
x=8
return A.b(l.Uc(o),$async$I1)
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
r=A.a1(k)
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
p=A.a1(j)
l=s.c
if(l!=null){o=A.n(p instanceof A.iQ?"fa\xe7a login":p)
l.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Erro ao excluir: "+o,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))}x=1
break
x=7
break
case 4:x=2
break
case 7:l=s.c
if(l==null){x=1
break}l.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Lembrete removido",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
l=s.c
l.toString
A.ad(l,!1).aH(!0)
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$I1,w)},
ahd(d,e,f,g){var x=null
return A.aA(!1,x,!0,new A.B(B.ac,A.M(A.a([A.al(d,B.a5,x,x,x,20),B.U,A.d(e,x,x,x,x,x,B.c4,x,x,x),B.bF,new A.bU(1,B.al,A.d(f,x,1,B.x,x,x,H.hA,x,x,x),x),B.O,A.al(B.bY,B.a5.j(0.5),x,x,x,16)],y.p),B.j,x,B.d,B.e,0,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x)},
adL(d){var x=null
return new A.B(B.lm,A.M(A.a([new A.dL(new C.cbc(this),"Voltar",x),B.U,A.d(d,x,x,x,x,x,M.lN,x,x,x)],y.p),B.j,x,B.d,B.e,0,x,x),x)},
aet(){var x=null
return new A.B(B.ac,new A.ac(1/0,48,A.cp(D.e9y,x,new C.cbe(this),A.bP(B.o,x,x,x,x,B.f,x,x,x,x,new A.bg(A.p(12),B.A),x,x,x)),x),x)},
A(d){var x,w,v=this,u=null,t=A.ab(d,B.T,y.l).w,s=A.r(u,u,B.h,u,u,new A.u(B.a5.j(0.3),u,u,A.p(999),u,u,B.k),u,6,u,Ai.a_s,u,u,u,40)
switch(v.d){case"horario":x=v.bSQ()
break
case"repetir":x=v.bST()
break
case"mensagem":x=v.bSR()
break
default:x=v.bSS()
break}w=y.p
return new A.ac(u,t.a.b*0.9,new A.aN(B.V,u,B.a_,B.v,A.a([A.x(A.a([s,A.Z(x,1)],w),B.j,u,B.d,B.e,0,B.i),A.bf(u,A.aA(!1,u,!0,A.r(u,D.bsV,B.h,u,u,new A.u(B.aW.j(0.8),u,u,u,u,u,B.ad),u,36,u,u,u,u,u,36),B.b1,!0,u,u,u,u,u,u,u,u,u,u,u,new C.cbw(d),u,u,u,u,u,u,u),u,u,u,16,12,u)],w),u),u)},
bSS(){var x,w=this,v=null,u=w.a.e,t=A.d((u==null?v:u.a)!=null?"Editar Lembrete":"Novo Lembrete",v,v,v,v,v,S.Tz,v,v,v),s=B.aW.j(0.4),r=A.ah(B.a0,1),q=A.p(16),p=y.p
q=A.r(v,A.x(A.a([w.ahd(B.kB,"Hor\xe1rio",w.ga1_(),new C.cbo(w)),D.ZS,w.ahd(B.jP,"Repetir",C.eS7(w.gIF()),new C.cbp(w)),D.ZS,w.ahd(B.r2,"Mensagem",w.gQF().a.a,new C.cbq(w))],p),B.j,v,B.d,B.e,0,B.i),B.a1,v,v,new A.u(s,v,r,q,v,v,B.k),v,v,v,v,v,v,v,v)
r=B.aW.j(0.4)
s=A.ah(B.a0,1)
x=A.p(16)
x=A.Z(A.bn(!0,v,A.a([t,B.aD,D.e7X,B.aI,q,B.aI,A.fC(A.r(v,A.M(A.a([D.brI,B.U,D.b87,D.bz9],p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.u(r,v,s,x,v,v,B.k),v,v,v,v,B.ac,v,v,v),v,0.7)],p),v,v,A3.a0n,v,v,B.B,!1),1)
s=A.a([],p)
u=w.a.e
if((u==null?v:u.a)!=null)B.c.v(s,A.a([A.aA(!1,A.p(12),!0,A.r(v,D.bra,B.h,v,v,new A.u(B.o.j(0.1),v,v,A.p(12),v,v,B.k),v,48,v,v,v,v,v,48),v,!0,v,v,v,v,v,v,v,v,v,v,v,w.gbzP(),v,v,v,v,v,v,v),B.O],p))
u=w.x?v:w.gQm()
t=A.bP(B.o,v,v,v,v,B.f,v,v,v,v,new A.bg(A.p(12),B.A),v,v,v)
s.push(A.Z(new A.ac(v,48,A.cp(w.x?B.lG:D.egq,v,u,t),v),1))
return A.x(A.a([x,A.r(v,A.M(s,B.j,v,B.d,B.e,0,v,v),B.h,v,v,P.ok,v,v,v,v,B.ac,v,v,v)],p),B.j,v,B.d,B.e,0,B.i)},
bSQ(){var x,w,v,u,t,s,r=this,q=null,p=r.ga1_().split(":"),o=A.b7(B.c.gN(p),q)
if(o==null)o=20
if(p.length>1){x=A.b7(p[1],q)
if(x==null)x=0}else x=0
w=r.adL("Hor\xe1rio")
v=A.p(16)
u=B.aW.j(0.4)
t=A.ah(B.a0,1)
s=A.p(16)
return A.x(A.a([w,A.Z(new A.B(D.b4P,A.aR(A.aA(!1,v,!0,A.r(q,A.d(r.ga1_(),q,q,q,q,q,D.e19,B.I,q,q),B.h,q,q,new A.u(u,q,t,s,q,q,B.k),q,q,q,q,Z.kq,q,q,1/0),q,!0,q,q,q,q,q,q,q,q,q,q,q,new C.cbi(r,new F.e7(o,x)),q,q,q,q,q,q,q),q,q,q),q),1),r.aet()],y.p),B.j,q,B.d,B.e,0,B.i)},
bST(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.adL("Repetir"),l=y.p,k=A.a([],l)
for(x=0;x<4;++x){w={}
v=D.c5U[x]
w.a=null
w.a=v.a
u=new A.ap(12,12)
t=o.gIF()===w.a?B.o.j(0.1):B.aW.j(0.4)
s=new A.as(o.gIF()===w.a?B.o:B.a0,1,B.D,-1)
r=new A.ap(12,12)
q=o.gIF()===w.a?B.bP:B.a4
k.push(new A.B(B.bS,A.aA(!1,new A.aB(u,u,u,u),!0,A.r(n,A.d(v.b,n,n,n,n,n,new A.t(!0,q,n,n,n,n,16,B.q,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.h,n,n,new A.u(t,n,new A.br(s,s,s,s),new A.aB(r,r,r,r),n,n,B.k),n,n,n,n,B.ac,n,n,1/0),n,!0,n,n,n,n,n,n,n,n,n,n,n,new C.cbu(w,o),n,n,n,n,n,n,n),n))}if(o.gIF()==="custom"){w=A.a([],l)
for(x=0;x<7;++x){v={}
u=D.ciP[x]
v.a=null
v.a=u.a
t=new A.ap(8,8)
r=B.c.k(o.gxY(),v.a)?B.o:B.aW
s=new A.as(B.c.k(o.gxY(),v.a)?B.o:B.a0,1,B.D,-1)
q=new A.ap(8,8)
p=B.c.k(o.gxY(),v.a)?B.f:B.a5
w.push(new A.aO(1,B.P,new A.B(Q.yd,new R.j_(1,A.aA(!1,new A.aB(t,t,t,t),!0,A.r(B.w,A.d(u.b,n,n,n,n,n,new A.t(!0,p,n,n,n,n,14,B.q,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.h,n,n,new A.u(r,n,new A.br(s,s,s,s),new A.aB(q,q,q,q),n,n,B.k),n,n,n,n,n,n,n,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,new C.cbv(v,o),n,n,n,n,n,n,n),n),n),n))}k.push(new A.B(Af.jK,A.M(w,B.j,n,B.d,B.e,0,n,n),n))}return A.x(A.a([m,A.Z(A.bn(!0,n,k,n,n,W.a06,n,n,B.B,!1),1),o.aet()],l),B.j,n,B.d,B.e,0,B.i)},
bSR(){var x=this,w=null
return A.x(A.a([x.adL("Mensagem"),A.Z(new A.B(A0.ME,A.cT(w,B.t,!1,w,!0,B.v,w,A.cW(),x.gQF(),w,w,w,w,w,2,D.bz6,B.G,!0,w,w,!0,w,!0,w,B.aH,w,w,w,w,w,w,w,w,w,w,w,w,!1,"\u2022",w,new C.cbk(x),w,w,w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,D.e00,!0,B.ag,B.Aa,B.aQ,w,w,w,w),w),1),x.aet()],y.p),B.j,w,B.d,B.e,0,B.i)}}
C.KR.prototype={
K(){return new C.amO(D.RH,D.ac1)}}
C.amO.prototype={
grX(){var x=this.d
if(x===$){this.a.toString
x=this.d=new C.a7K()}return x},
ga0p(){var x,w=this.f
if(w===$){x=this.e
w=this.f=new A.ci(new A.el(x.a,B.dC,B.cs),$.aD())}return w},
a2(){this.a7()
this.a.toString
this.mi()},
p(){var x=this.ga0p()
x.a1$=$.aD()
x.Y$=0
this.a5()},
mi(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p
var $async$mi=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=t.grX()
x=6
return A.b(A.eD(A.a([r.a9B(),r.a7J()],y.D),!1,y.K),$async$mi)
case 6:s=e
if(t.c!=null)t.l(new C.dic(t,s))
v=1
x=5
break
case 3:v=2
p=u.pop()
if(t.c!=null)t.l(new C.did(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$mi,w)},
ks(){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n
var $async$ks=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:s.l(new C.die(s))
v=3
x=6
return A.b(s.grX().X9(s.e.bX7(B.b.q(s.ga0p().a.a))),$async$ks)
case 6:q=s.c
if(q!=null)q.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d("Prefer\xeancias salvas.",null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
n=u.pop()
r=A.a1(n)
q=s.c
if(q!=null){o=r instanceof A.iQ?"Fa\xe7a login":A.n(r)
q.a_(y.q).f.aJ(A.cI(null,null,null,null,null,B.v,null,A.d(o,null,null,null,null,null,null,null,null,null),null,B.a9,null,null,null,null,null,null,null,null,null,null))}t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.l(new C.dif(s))
x=t.pop()
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$ks,w)},
ah8(d,e,f,g){var x=null,w=y.p
return new A.B(K.kr,A.M(A.a([A.Z(A.x(A.a([A.d(d,x,x,x,x,x,T.ir,x,x,x),B.aD,A.d(e,x,x,x,x,x,I.bh,x,x,x)],w),B.n,x,B.d,B.e,0,B.i),1),A.aE_(x,B.f,x,B.o,!1,B.G,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x,x,f)],w),B.j,x,B.d,B.e,0,x,x),x)},
bxB(d){var x
switch(d){case"sent":x=A6.a3s
break
case"error":x=D.btP
break
default:x=D.bqo
break}return x},
blD(d){var x
if(d==null)return""
x=d.hR()
return B.b.aN(B.m.n(A.d9(x)),2,"0")+"/"+B.b.aN(B.m.n(A.cA(x)),2,"0")+"/"+A.cH(x)+", "+E.dVF(x)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.e.b.split(":"),h=A.b7(B.c.gN(i),j)
if(h==null)h=9
if(i.length>1){x=A.b7(i[1],j)
if(x==null)x=0}else x=0
w=k.w?L.fE:j
v=y.p
u=A.Z(A.x(A.a([D.el9,B.ah,A.cT(j,B.t,!1,j,!0,B.v,j,A.cW(),k.ga0p(),j,j,j,j,j,2,D.byV,B.G,!0,j,j,!0,j,!1,j,B.aH,j,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,B.ak,j,j,j,j,j,j,j,j,j,j,j,B.t6,!0,B.ag,j,B.aQ,j,j,j,j),B.aa,D.ebh],v),B.n,j,B.d,B.e,0,B.i),1)
t=A.p(12)
s=A.ah(B.a0,1)
r=A.p(12)
x=A.M(A.a([u,B.U,A.Z(A.x(A.a([D.ejE,B.ah,A.aA(!1,t,!0,A.r(B.a8,A.d(k.e.b,j,j,j,j,j,B.t6,j,j,j),B.h,j,j,new A.u(B.aW,j,s,r,j,j,B.k),j,44,j,j,B.dF,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.dik(k,d,new F.e7(h,x)),j,j,j,j,j,j,j)],v),B.n,j,B.d,B.e,0,B.i),1)],v),B.n,j,B.d,B.e,0,j,j)
h=k.e
r=k.ah8("Push (celular)","Notifica\xe7\xf5es no aparelho.",h.c,new C.dil(k))
s=k.ah8("WhatsApp (Horus)","Requer n\xfamero verificado no Horus.",h.d,new C.dim(k))
h=k.ah8("Avisar quando um envio falhar","Cria um aviso no app se push/WhatsApp n\xe3o sair mesmo ap\xf3s novas tentativas.",h.e,new C.din(k))
u=k.x?j:k.gQm()
t=A.bP(B.o,j,j,j,j,B.f,j,j,j,j,j,j,j,j)
h=A.a([C.aYa(A.x(A.a([D.edg,B.K,x,B.z,r,s,h,B.K,new A.ac(1/0,44,A.cp(k.x?B.lG:D.em8,j,u,t),j)],v),B.n,j,B.d,B.e,0,B.i)),B.jz,D.ejA,B.aa,D.ekw,B.z],v)
if(J.bF(k.r)){x=B.y.j(0.4)
u=A.ah(B.a0,1)
t=A.p(16)
h.push(A.r(j,A.x(A.a([A.al(B.kB,B.a5.j(0.4),j,j,j,24),B.M,D.ebP],v),B.j,j,B.d,B.e,0,B.i),B.h,j,j,new A.u(x,j,u,t,j,j,B.k),j,j,j,j,B.cb,j,j,1/0))}else for(x=J.aj(k.r);x.t();){u=x.gC(x)
q=new A.as(B.a0,1,B.D,-1)
t=new A.ap(12,12)
s=u.d
r=k.bxB(s)
p=u.w
if(p==null)p=u.r
p=A.d(p==null?"Lembrete":p,j,1,B.x,j,j,B.c4,j,j,j)
o=u.gaas()
n=u.c
m=k.blD(u.x)
l=u.f
l=l>0?" \xb7 retry "+l:""
l=A.a([p,A.d(o+" \xb7 "+n+" \xb7 "+m+l,j,j,j,j,j,I.bh,j,j,j)],v)
if(s!=="sent"&&u.e!=null){u=u.e
u.toString
l.push(new A.B(Ag.m7,A.d(u,j,j,j,j,j,D.e64,j,j,j),j))}h.push(new A.B(B.bS,A.r(j,new A.aU(B.E,B.d,B.e,B.n,j,B.i,j,0,A.a([new A.B(Ad.iG,r,j),B.O,new A.aO(1,B.P,A.x(l,B.n,j,B.d,B.e,0,B.i),j)],v),j),B.h,j,j,new A.u(B.y,j,new A.br(q,q,q,q),new A.aB(t,t,t,t),j,j,B.k),j,j,j,j,B.bc,j,j,j),j))}return E.Iu(j,!1,j,B.o,w,j,h,j,"Prefer\xeancias de lembretes")}}
var z=a.updateTypes(["a9<~>()","C(uk)","o(uk,uk)","Su(D)"])
C.b7M.prototype={
$1(d){return A.n(d)},
$S:24}
C.b7N.prototype={
$1(d){return B.c.aO(D.a8W,new C.b7L(d))},
$S:1}
C.b7L.prototype={
$1(d){return d.a===this.a},
$S:306}
C.bkV.prototype={
$1(d){return typeof d=="number"?B.l.a8(d):A.b7(A.n(d),null)},
$S:542}
C.bkW.prototype={
$1(d){return d>=0&&d<=6},
$S:38}
C.bkX.prototype={
$1(d){return A.n(d)},
$S:24}
C.bfe.prototype={
$2(d,e){var x,w=e.at
if(w==null)w=A.dg(0,1,1,0,0,0)
x=d.at
return w.ab(0,x==null?A.dg(0,1,1,0,0,0):x)},
$S:z+2}
C.bk3.prototype={
$0(){var x=this.a
return x.d.$1(!x.c)},
$S:0}
C.d2t.prototype={
$0(){var x,w=this.b
if(w!=null){x=this.a
x.r=x.f=w}this.a.w=!1},
$S:0}
C.d2u.prototype={
$0(){return this.a.w=!1},
$S:0}
C.d2v.prototype={
$0(){return this.a.x=!0},
$S:0}
C.d2w.prototype={
$0(){var x=this.b
x.r=x.f=x.f.amn(this.a.a)},
$S:0}
C.d2x.prototype={
$0(){return this.a.x=!1},
$S:0}
C.d2C.prototype={
$1(d){var x=this.a
return x.l(new C.d2B(x,d))},
$S:6}
C.d2B.prototype={
$0(){var x=this.a
return x.f=x.f.aPf(this.b)},
$S:0}
C.d2D.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:s=v.a
r=s.f.d.split(":")
q=A.b7(B.c.gN(r),null)
if(q==null)q=20
if(r.length>1){u=A.b7(r[1],null)
if(u==null)u=0}else u=0
x=2
return A.b(F.MC(v.b,new F.e7(q,u)),$async$$0)
case 2:t=e
if(t!=null&&s.c!=null)s.l(new C.d2A(s,t))
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.d2A.prototype={
$0(){var x=this.a,w=this.b
return x.f=x.f.bX_(B.b.aN(B.m.n(w.a),2,"0")+":"+B.b.aN(B.m.n(w.b),2,"0"))},
$S:0}
C.d2E.prototype={
$0(){var x=this.b
return x.l(new C.d2z(this.a,x))},
$S:0}
C.d2z.prototype={
$0(){var x=this.b,w=A.G(x.f.c,y.N),v=this.a,u=B.c.k(w,v.a)
v=v.a
if(u)B.c.H(w,v)
else w.push(v)
x.f=x.f.bWW(w)},
$S:0}
C.d2F.prototype={
$0(){var x=this.b
return x.l(new C.d2y(this.a,x))},
$S:0}
C.d2y.prototype={
$0(){var x=this.b
return x.f=x.f.bX2(this.a.a)},
$S:0}
C.dbc.prototype={
$0(){var x=this.a
x.f=this.b
x.w=!1},
$S:0}
C.dbd.prototype={
$0(){return this.a.w=!1},
$S:0}
C.dbk.prototype={
$1(d){var x=this.a.x
if(x==="reading")return d.c!=null
if(x==="time")return d.c==null
return!0},
$S:z+1}
C.dba.prototype={
$1(d){var x=this.a
return new C.Su(x.grX(),x.gGg(),this.b,null)},
$S:z+3}
C.dbb.prototype={
$0(){var x,w,v,u,t=this.a,s=A.a([],y.s)
for(w=J.aj(t.f),v=this.b.a;w.t();){x=w.gC(w)
u=x.a==v?x.aPg(!x.b):x
J.be(s,u)}t.f=s},
$S:0}
C.dbj.prototype={
$0(){var x=this.a,w=J.bO(x.f,new C.dbi(this.b))
w=A.G(w,w.$ti.i("J.E"))
return x.f=w},
$S:0}
C.dbi.prototype={
$1(d){return d.a!=this.a.a},
$S:z+1}
C.dbf.prototype={
$0(){return this.a.Ql(this.b)},
$S:0}
C.dbe.prototype={
$3(d,e,f){var x=null
return A.r(x,D.a3H,B.h,B.aW,x,x,x,x,x,x,x,x,x,x)},
$S:42}
C.dbg.prototype={
$0(){return this.a.I2(this.b)},
$S:0}
C.dbh.prototype={
$1(d){return this.a.I0(this.b)},
$S:6}
C.db9.prototype={
$0(){var x=this.a
return x.l(new C.db8(x,this.b))},
$S:0}
C.db8.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.dbp.prototype={
$0(){return this.a.bzN()},
$S:0}
C.dbq.prototype={
$0(){var x=this.a,w=A.bk(new C.dbo(x),null,y.z)
return A.ad(x,!1).ai(w)},
$S:0}
C.dbo.prototype={
$1(d){var x=this.a
return new A.yz(new C.dbm(x),new C.dbn(x),A.a3a(x,null),null)},
$S:227}
C.dbm.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.dbn.prototype={
$2(d,e){var x=A.bk(new C.dbl(d,e),null,y.z)
return A.ad(this.a,!1).ai(x)},
$S:30}
C.dbl.prototype={
$1(d){return new A.uN(this.a,this.b,null,null,null)},
$S:110}
C.cbf.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cbg.prototype={
$0(){return this.a.x=!1},
$S:0}
C.cbc.prototype={
$0(){var x=this.a
return x.l(new C.cbb(x))},
$S:0}
C.cbb.prototype={
$0(){return this.a.d="main"},
$S:0}
C.cbe.prototype={
$0(){var x=this.a
return x.l(new C.cbd(x))},
$S:0}
C.cbd.prototype={
$0(){return this.a.d="main"},
$S:0}
C.cbw.prototype={
$0(){A.ad(this.a,!1).aH(!1)
return null},
$S:0}
C.cbo.prototype={
$0(){var x=this.a
return x.l(new C.cbn(x))},
$S:0}
C.cbn.prototype={
$0(){return this.a.d="horario"},
$S:0}
C.cbp.prototype={
$0(){var x=this.a
return x.l(new C.cbm(x))},
$S:0}
C.cbm.prototype={
$0(){return this.a.d="repetir"},
$S:0}
C.cbq.prototype={
$0(){var x=this.a
return x.l(new C.cbl(x))},
$S:0}
C.cbl.prototype={
$0(){return this.a.d="mensagem"},
$S:0}
C.cbi.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=v.a
s=t.c
s.toString
x=2
return A.b(F.MC(s,v.b),$async$$0)
case 2:u=e
if(u!=null&&t.c!=null)t.l(new C.cbh(t,u))
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.cbh.prototype={
$0(){var x=this.b
return this.a.e=B.b.aN(B.m.n(x.a),2,"0")+":"+B.b.aN(B.m.n(x.b),2,"0")},
$S:0}
C.cbu.prototype={
$0(){var x=this.b
return x.l(new C.cbt(this.a,x))},
$S:0}
C.cbt.prototype={
$0(){var x=this.b,w=x.f=this.a.a
if(w!=="custom")x.r=C.ebI(w)},
$S:0}
C.cbv.prototype={
$0(){var x=this.b
return x.l(new C.cbs(this.a,x))},
$S:0}
C.cbs.prototype={
$0(){var x,w,v=this.b,u=this.a
if(B.c.k(v.gxY(),u.a)){x=v.gxY()
w=A.a0(x).i("R<1>")
u=A.G(new A.R(x,new C.cbr(u),w),w.i("J.E"))}else{x=A.G(v.gxY(),y.r)
x.push(u.a)
u=x}v.r=u},
$S:0}
C.cbr.prototype={
$1(d){return d!==this.a.a},
$S:38}
C.cbk.prototype={
$1(d){return this.a.l(new C.cbj())},
$S:3}
C.cbj.prototype={
$0(){},
$S:0}
C.dic.prototype={
$0(){var x=this.a,w=this.b,v=J.P(w)
x.e=y.e.a(v.h(w,0))
x.ga0p().sd0(0,x.e.a)
x.r=y.w.a(v.h(w,1))
x.w=!1},
$S:0}
C.did.prototype={
$0(){return this.a.w=!1},
$S:0}
C.die.prototype={
$0(){return this.a.x=!0},
$S:0}
C.dif.prototype={
$0(){return this.a.x=!1},
$S:0}
C.dik.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(F.MC(v.b,v.c),$async$$0)
case 2:t=e
if(t!=null&&v.a.c!=null){u=v.a
u.l(new C.dij(u,t))}return A.j(null,w)}})
return A.k($async$$0,w)},
$S:2}
C.dij.prototype={
$0(){var x=this.a,w=this.b
return x.e=x.e.bWV(B.b.aN(B.m.n(w.a),2,"0")+":"+B.b.aN(B.m.n(w.b),2,"0"))},
$S:0}
C.dil.prototype={
$1(d){var x=this.a
return x.l(new C.dii(x,d))},
$S:6}
C.dii.prototype={
$0(){var x=this.a
return x.e=x.e.bX4(this.b)},
$S:0}
C.dim.prototype={
$1(d){var x=this.a
return x.l(new C.dih(x,d))},
$S:6}
C.dih.prototype={
$0(){var x=this.a
return x.e=x.e.bX0(this.b)},
$S:0}
C.din.prototype={
$1(d){var x=this.a
return x.l(new C.dig(x,d))},
$S:6}
C.dig.prototype={
$0(){var x=this.a
return x.e=x.e.bWY(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u
x(C.amk.prototype,"gQm","ks",0)
var w
x(w=C.ahf.prototype,"gQm","ks",0)
x(w,"gbzP","I1",0)
x(C.amO.prototype,"gQm","ks",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.Q,[C.VF,C.uk,C.Yn,C.a6F,C.a7K,C.b0I])
x(A.c0,[C.b7M,C.b7N,C.b7L,C.bkV,C.bkW,C.bkX,C.d2C,C.dbk,C.dba,C.dbi,C.dbe,C.dbh,C.dbo,C.dbl,C.cbr,C.cbk,C.dil,C.dim,C.din])
x(A.cM,[C.bfe,C.dbn])
w(C.WU,A.a_)
x(A.cm,[C.bk3,C.d2t,C.d2u,C.d2v,C.d2w,C.d2x,C.d2B,C.d2D,C.d2A,C.d2E,C.d2z,C.d2F,C.d2y,C.dbc,C.dbd,C.dbb,C.dbj,C.dbf,C.dbg,C.db9,C.db8,C.dbp,C.dbq,C.dbm,C.cbf,C.cbg,C.cbc,C.cbb,C.cbe,C.cbd,C.cbw,C.cbo,C.cbn,C.cbp,C.cbm,C.cbq,C.cbl,C.cbi,C.cbh,C.cbu,C.cbt,C.cbv,C.cbs,C.cbj,C.dic,C.did,C.die,C.dif,C.dik,C.dij,C.dii,C.dih,C.dig])
x(A.Y,[C.Kv,C.KD,C.Su,C.KR])
x(A.a7,[C.amk,C.aUk,C.ahf,C.amO])
w(C.aOF,A.kp)})()
A.bE(b.typeUniverse,JSON.parse('{"Su":{"Y":[],"m":[]},"WU":{"a_":[],"m":[]},"Kv":{"Y":[],"m":[]},"amk":{"a7":["Kv"]},"KD":{"Y":[],"m":[]},"aUk":{"a7":["KD"]},"aOF":{"b6":[]},"ahf":{"a7":["Su"]},"KR":{"Y":[],"m":[]},"amO":{"a7":["KR"]}}'))
var y=(function rtii(){var x=A.K
return{J:x("q<dOR>"),Z:x("q<a6F>"),D:x("q<a9<Q>>"),s:x("q<uk>"),v:x("q<fj>"),L:x("q<+(c,c)>"),S:x("q<c>"),p:x("q<m>"),t:x("q<o>"),w:x("L<a6F>"),T:x("L<uk>"),j:x("L<@>"),M:x("L<o>"),f:x("V<@,@>"),l:x("d7"),K:x("Q"),e:x("Yn"),N:x("c"),X:x("e2<o>"),q:x("ff"),y:x("C"),z:x("@"),r:x("o"),U:x("VF?"),u:x("c?"),I:x("o?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aL_=new A.bw(0,B.ap,Ab.KZ,B.N,4)
D.cba=x([D.aL_],A.K("q<bw>"))
D.aIk=new A.u(B.f,null,null,null,D.cba,null,B.ad)
D.WB=new C.b0I()
D.cjE=x(["seg","ter","qua","qui","sex"],y.S)
D.aZB=new C.VF(null,!0,D.cjE,"20:00","geral")
D.ZS=new A.hV(1,null,16,16,null,null)
D.b4P=new A.O(20,0,20,48)
D.eht=new A.E("Ativar lembretes",null,B.c4,null,null,null,null,null,null,null,null)
D.eiL=new A.E("Notifica\xe7\xe3o recorrente pra te lembrar de estudar.",null,I.bh,null,null,null,null,null,null,null,null)
D.cyV=x([D.eht,B.aD,D.eiL],y.p)
D.aYg=new A.ea(B.B,B.d,B.e,B.n,null,B.i,null,0,D.cyV,null)
D.b70=new A.aO(1,B.P,D.aYg,null)
D.e9J=new A.E("Alarme no celular",null,B.c4,null,null,null,null,null,null,null,null)
D.e9D=new A.E("Notifica\xe7\xe3o padr\xe3o ativada",null,U.hz,null,null,null,null,null,null,null,null)
D.c83=x([D.e9J,B.aD,D.e9D],y.p)
D.aXL=new A.ea(B.B,B.d,B.e,B.n,null,B.i,null,0,D.c83,null)
D.b87=new A.aO(1,B.P,D.aXL,null)
D.a2q=new A.ag(62377,"MaterialIcons",!1)
D.bqo=new A.a4(A7.nz,16,B.ai,null,null,null)
D.bra=new A.a4(V.jN,20,B.dL,null,null,null)
D.brI=new A.a4(D.a2q,20,B.a5,null,null,null)
D.bsV=new A.a4(B.cN,20,B.a5,null,null,null)
D.btP=new A.a4(S.a27,16,B.o,null,null,null)
D.a3H=new A.a4(B.aK,24,B.a5,null,null,null)
D.bwp=new A.a4(V.jN,14,B.o,null,null,null)
D.bxc=new A.a4(B.kB,14,B.a5,null,null,null)
D.byV=new A.fM(null,null,null,null,null,null,null,null,null,null,null,"America/Sao_Paulo",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.bz6=new A.fM(null,null,null,null,null,null,null,null,null,null,null,"Ex: Preciso estudar Direito Penal...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.bz9=new C.WU(!0,null,!0,null)
D.a6m=x([0,1,2,3,4,5,6],y.t)
D.cBs=x(["local"],y.S)
D.bXP=new C.uk(null,!0,null,null,null,null,"Rotina de leitura","20:00","America/Sao_Paulo","daily",D.a6m,D.cBs,null,null)
D.c_h=x([0,6],y.t)
D.dA3=new A.X("daily","Todos os dias")
D.dyg=new A.X("weekdays","Dias da semana")
D.dvZ=new A.X("weekends","Fins de semana")
D.dxw=new A.X("custom","Personalizado")
D.c5U=x([D.dA3,D.dyg,D.dvZ,D.dxw],y.L)
D.dzq=new A.X("seg","S")
D.dzB=new A.X("ter","T")
D.dzc=new A.X("qua","Q")
D.dzd=new A.X("qui","Q")
D.dzs=new A.X("sex","S")
D.dzo=new A.X("sab","S")
D.dxF=new A.X("dom","D")
D.a8W=x([D.dzq,D.dzB,D.dzc,D.dzd,D.dzs,D.dzo,D.dxF],y.L)
D.dty=new A.X(0,"D")
D.dtP=new A.X(1,"S")
D.dtY=new A.X(2,"T")
D.du5=new A.X(3,"Q")
D.due=new A.X(4,"Q")
D.dug=new A.X(5,"S")
D.duo=new A.X(6,"S")
D.ciP=x([D.dty,D.dtP,D.dtY,D.du5,D.due,D.dug,D.duo],A.K("q<+(o,c)>"))
D.cmj=x([1,2,3,4,5],y.t)
D.ac1=x([],y.Z)
D.ac8=x([],y.s)
D.cGM=x(["push"],y.S)
D.dw3=new A.X("geral","Geral, motivacional")
D.dyT=new A.X("oab","Foco OAB")
D.dzg=new A.X("concurso","Foco Concurso")
D.cRk=x([D.dw3,D.dyT,D.dzg],y.L)
D.egm=new A.E("Lembretes locais s\xf3 funcionam no app instalado (Android/iOS).",null,Y.Tt,B.I,null,null,null,null,null,null,null)
D.dep=new A.B(A_.a_R,D.egm,null)
D.bv3=new A.a4(Ae.ji,28,null,null,null,null)
D.ef6=new A.E("\xc1reas",null,A4.AA,null,null,null,null,null,null,null,null)
D.cIN=x([D.bv3,B.ah,D.ef6],y.p)
D.aXN=new A.ea(B.B,B.d,B.e,B.j,null,B.i,null,0,D.cIN,null)
D.dfe=new A.B(K.kr,D.aXN,null)
D.RH=new C.Yn("America/Sao_Paulo","09:00",!0,!1,!0)
D.br2=new A.a4(B.kB,16,B.o,null,null,null)
D.e8n=new A.E("Hor\xe1rio",null,B.c4,null,null,null,null,null,null,null,null)
D.cRb=x([D.br2,B.O,D.e8n],y.p)
D.dHQ=new A.aU(B.E,B.d,B.e,B.j,null,B.i,null,0,D.cRb,null)
D.e00=new A.t(!0,null,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e19=new A.t(!0,null,null,null,null,null,48,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,O.P5,null,null)
D.e64=new A.t(!0,B.bP,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e7X=new A.E("Configure as op\xe7\xf5es do seu lembrete.",null,H.hA,null,null,null,null,null,null,null,null)
D.e9d=new A.E("Salvar",null,B.c4,null,null,null,null,null,null,null,null)
D.e9y=new A.E("Confirmar",null,N.Iz,null,null,null,null,null,null,null,null)
D.ebh=new A.E("Detectado: America/Sao_Paulo",null,U.hz,null,null,null,null,null,null,null,null)
D.ebP=new A.E("Nenhum disparo registrado ainda.",null,H.hA,null,null,null,null,null,null,null,null)
D.edg=new A.E("Sua conta",null,M.lN,null,null,null,null,null,null,null,null)
D.eeb=new A.E("Ainda sem lembretes nesta categoria.",null,H.hA,null,null,null,null,null,null,null,null)
D.ef7=new A.E("Dias da semana",null,B.c4,null,null,null,null,null,null,null,null)
D.egq=new A.E("Salvar lembrete",null,B.bi,null,null,null,null,null,null,null,null)
D.ejA=new A.E("Hist\xf3rico de disparos",null,M.lN,null,null,null,null,null,null,null,null)
D.ejE=new A.E("Hor\xe1rio padr\xe3o",null,B.c4,null,null,null,null,null,null,null,null)
D.ekw=new A.E("\xdaltimos 50 envios de qualquer lembrete seu.",null,I.bh,null,null,null,null,null,null,null,null)
D.el9=new A.E("Fuso hor\xe1rio",null,B.c4,null,null,null,null,null,null,null,null)
D.elJ=new A.E("Estilo da mensagem",null,B.c4,null,null,null,null,null,null,null,null)
D.em8=new A.E("Salvar prefer\xeancias",null,null,null,null,null,null,null,null,null,null)})()};
(a=>{a["Hq1LEZGKMt8w0ivPmVIACVTbByk="]=a.current})($__dart_deferred_initializers__);