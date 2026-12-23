((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,V,W,F,X,Y,Z,N,A_,O,A0,A1,A2,A3,G,A4,A5,A6,E,A7,C={
a1S(d,e){var x=B.b.u(A.n(d==null?"":d)).split(":"),w=A.bg(B.b.u(B.c.gP(x)),null),v=x.length>1?A.bg(B.b.u(x[1]),null):0
if(w==null||v==null)return e
return B.b.aR(B.m.n(B.m.Z(w,0,23)),2,"0")+":"+B.b.aR(B.m.n(B.m.Z(v,0,59)),2,"0")},
e6W(d){var x,w,v,u,t=d.h(0,"id")
t=t==null?null:J.a7(t)
x=J.z(d.h(0,"ativo"),!1)
w=y.j
if(w.b(d.h(0,"dias"))){w=J.bC(w.a(d.h(0,"dias")),new C.b4l(),y.N).bC(0,new C.b4m())
w=A.cz(w,w.$ti.i("M.E"))
w=A.G(w,A.N(w).c)}else w=B.u
v=C.a1S(d.h(0,"horario"),"20:00")
u=d.h(0,"mensagem_tipo")
return new C.U4(t,!x,w,v,A.n(u==null?"geral":u))},
eaA(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=null,j="days_of_week",i="channels",h=d.h(0,"id")
h=h==null?k:J.a7(h)
x=J.z(d.h(0,"enabled"),!1)
w=d.h(0,"livro_id")
w=w==null?k:J.a7(w)
v=d.h(0,"livro_area")
v=v==null?k:J.a7(v)
u=d.h(0,"livro_titulo")
u=u==null?k:J.a7(u)
t=d.h(0,"livro_capa")
t=t==null?k:J.a7(t)
s=d.h(0,"title")
s=A.n(s==null?"":s)
r=C.a1S(d.h(0,"time_of_day"),"20:00")
q=d.h(0,"timezone")
q=A.n(q==null?"America/Sao_Paulo":q)
p=d.h(0,"preset")
p=A.n(p==null?"daily":p)
o=y.j
if(o.b(d.h(0,j))){n=y.X
m=n.i("Y<M.E>")
m=A.cz(new A.Y(new A.e_(J.bC(o.a(d.h(0,j)),new C.bh2(),y.I),n),new C.bh3(),m),m.i("M.E"))
n=A.G(m,A.N(m).c)}else n=B.dH
if(o.b(d.h(0,i))){o=J.bC(o.a(d.h(0,i)),new C.bh4(),y.N).dc(0)
o=A.G(o,A.N(o).c)}else o=B.u
m=d.h(0,"next_fire_at")
m=A.eX(A.n(m==null?"":m))
l=d.h(0,"created_at")
return new C.tP(h,!x,w,v,u,t,s,r,q,p,n,o,m,A.eX(A.n(l==null?"":l)))},
dWS(d){var x
switch(d){case"daily":x=D.a51
break
case"weekdays":x=D.cjj
break
case"weekends":x=D.bXw
break
default:x=B.dH
break}return x},
eB4(d){var x
switch(d){case"daily":x="Todos os dias"
break
case"weekdays":x="Dias da semana"
break
case"weekends":x="Fins de semana"
break
default:x="Personalizado"
break}return x},
aVm(d){var x=null
return A.q(x,d,B.h,x,x,new A.u(B.w,x,A.ab(B.a2,1),A.p(16),x,x,B.k),x,x,x,x,B.ae,x,x,x)},
egp(){return new C.J2(null)},
egz(){return new C.Jb(null)},
egQ(){return new C.Jp(null)},
U4:function U4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
b4l:function b4l(){},
b4m:function b4m(){},
b4k:function b4k(d){this.a=d},
tP:function tP(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
bh2:function bh2(){},
bh3:function bh3(){},
bh4:function bh4(){},
WP:function WP(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a4W:function a4W(d,e,f,g,h,i,j,k){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k},
a60:function a60(){},
bbA:function bbA(){},
aYt:function aYt(){},
Vp:function Vp(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
bgc:function bgc(d){this.a=d},
J2:function J2(d){this.a=d},
akr:function akr(d){var _=this
_.e=_.d=$
_.f=d
_.r=null
_.w=!0
_.x=!1
_.c=_.a=null},
cT7:function cT7(d,e){this.a=d
this.b=e},
cT8:function cT8(d){this.a=d},
cT9:function cT9(d){this.a=d},
cTa:function cTa(d,e){this.a=d
this.b=e},
cTb:function cTb(d){this.a=d},
cTg:function cTg(d){this.a=d},
cTf:function cTf(d,e){this.a=d
this.b=e},
cTh:function cTh(d,e){this.a=d
this.b=e},
cTe:function cTe(d,e){this.a=d
this.b=e},
cTi:function cTi(d,e){this.a=d
this.b=e},
cTd:function cTd(d,e){this.a=d
this.b=e},
cTj:function cTj(d,e){this.a=d
this.b=e},
cTc:function cTc(d,e){this.a=d
this.b=e},
Jb:function Jb(d){this.a=d},
aRB:function aRB(d,e){var _=this
_.e=_.d=$
_.f=d
_.r=e
_.w=!0
_.x="all"
_.c=_.a=null},
d_k:function d_k(d,e){this.a=d
this.b=e},
d_l:function d_l(d){this.a=d},
d_s:function d_s(d){this.a=d},
d_i:function d_i(d,e){this.a=d
this.b=e},
d_j:function d_j(d,e){this.a=d
this.b=e},
d_r:function d_r(d,e){this.a=d
this.b=e},
d_q:function d_q(d){this.a=d},
d_n:function d_n(d,e){this.a=d
this.b=e},
d_m:function d_m(){},
d_o:function d_o(d,e){this.a=d
this.b=e},
d_p:function d_p(d,e){this.a=d
this.b=e},
d_h:function d_h(d,e){this.a=d
this.b=e},
d_g:function d_g(d,e){this.a=d
this.b=e},
d_x:function d_x(d){this.a=d},
d_y:function d_y(d){this.a=d},
d_w:function d_w(d){this.a=d},
d_u:function d_u(d){this.a=d},
d_v:function d_v(d){this.a=d},
d_t:function d_t(d,e){this.a=d
this.b=e},
aM4:function aM4(d,e){this.b=d
this.a=e},
R5:function R5(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
afl:function afl(){var _=this
_.d="main"
_.w=_.r=_.f=_.e=$
_.x=!1
_.c=_.a=null},
c5S:function c5S(d){this.a=d},
c5T:function c5T(d){this.a=d},
c5P:function c5P(d){this.a=d},
c5O:function c5O(d){this.a=d},
c5R:function c5R(d){this.a=d},
c5Q:function c5Q(d){this.a=d},
c68:function c68(d){this.a=d},
c60:function c60(d){this.a=d},
c6_:function c6_(d){this.a=d},
c61:function c61(d){this.a=d},
c5Z:function c5Z(d){this.a=d},
c62:function c62(d){this.a=d},
c5Y:function c5Y(d){this.a=d},
c5V:function c5V(d,e){this.a=d
this.b=e},
c5U:function c5U(d,e){this.a=d
this.b=e},
c66:function c66(d,e){this.a=d
this.b=e},
c65:function c65(d,e){this.a=d
this.b=e},
c67:function c67(d,e){this.a=d
this.b=e},
c64:function c64(d,e){this.a=d
this.b=e},
c63:function c63(d){this.a=d},
c5X:function c5X(d){this.a=d},
c5W:function c5W(){},
Jp:function Jp(d){this.a=d},
akU:function akU(d,e){var _=this
_.d=$
_.e=d
_.f=$
_.r=e
_.w=!0
_.x=!1
_.c=_.a=null},
d5U:function d5U(d,e){this.a=d
this.b=e},
d5V:function d5V(d){this.a=d},
d5W:function d5W(d){this.a=d},
d5X:function d5X(d){this.a=d},
d61:function d61(d,e,f){this.a=d
this.b=e
this.c=f},
d60:function d60(d,e){this.a=d
this.b=e},
d62:function d62(d){this.a=d},
d6_:function d6_(d,e){this.a=d
this.b=e},
d63:function d63(d){this.a=d},
d5Z:function d5Z(d,e){this.a=d
this.b=e},
d64:function d64(d){this.a=d},
d5Y:function d5Y(d,e){this.a=d
this.b=e},
bh5(d,e,f,g){var x=0,w=A.l(y.M),v
var $async$bh5=A.h(function(h,i){if(h===1)return A.i(i,w)
for(;;)switch(x){case 0:x=3
return A.b(A.Nq(),$async$bh5)
case 3:v=B.dH
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$bh5,w)},
H7(d){var x=0,w=A.l(y.H),v
var $async$H7=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:x=3
return A.b(A.Nq(),$async$H7)
case 3:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$H7,w)}},D,A8,A9,Aa,Ab,Ac,Ad,Ae,P,Af,Ag,L,Ah,M,Ai,Aj,Ak,Al,Q,R,H,Am,I,An,Ao,S,K,Ap,Aq,T,U,Ar,As
J=c[1]
A=c[0]
B=c[2]
V=c[775]
W=c[732]
F=c[189]
X=c[762]
Y=c[687]
Z=c[550]
N=c[767]
A_=c[460]
O=c[772]
A0=c[778]
A1=c[781]
A2=c[776]
A3=c[644]
G=c[175]
A4=c[128]
A5=c[585]
A6=c[769]
E=c[100]
A7=c[773]
C=a.updateHolder(c[60],C)
D=c[766]
A8=c[771]
A9=c[470]
Aa=c[779]
Ab=c[465]
Ac=c[348]
Ad=c[326]
Ae=c[424]
P=c[700]
Af=c[612]
Ag=c[256]
L=c[512]
Ah=c[321]
M=c[270]
Ai=c[525]
Aj=c[537]
Ak=c[538]
Al=c[524]
Q=c[235]
R=c[559]
H=c[572]
Am=c[522]
I=c[259]
An=c[780]
Ao=c[777]
S=c[285]
K=c[308]
Ap=c[774]
Aq=c[560]
T=c[565]
U=c[770]
Ar=c[768]
As=c[611]
C.U4.prototype={
Sh(d,e,f,g,h){var x=this,w=g==null?x.a:g,v=d==null?x.b:d,u=e==null?x.c:e,t=f==null?x.d:f
return new C.U4(w,v,u,t,h==null?x.e:h)},
aMR(d){var x=null
return this.Sh(d,x,x,x,x)},
akj(d){var x=null
return this.Sh(x,x,x,d,x)},
bS0(d){var x=null
return this.Sh(x,x,x,x,d)},
bRU(d){var x=null
return this.Sh(x,d,x,x,x)},
bRY(d){var x=null
return this.Sh(x,x,d,x,x)}}
C.tP.prototype={
gaTD(){var x=this.e
return x!=null&&x.length!==0?x:"Rotina de leitura"},
akl(d,e,f,g,h,i){var x=this,w=f==null?x.a:f,v=e==null?x.b:e,u=i==null?x.r:i,t=h==null?x.w:h,s=g==null?x.y:g,r=d==null?x.z:d
return new C.tP(w,v,x.c,x.d,x.e,x.f,u,t,x.x,s,r,x.Q,x.as,x.at)},
akj(d){var x=null
return this.akl(x,x,d,x,x,x)},
aMS(d){var x=null
return this.akl(x,d,x,x,x,x)},
bSa(d,e,f,g){return this.akl(d,null,null,e,f,g)}}
C.WP.prototype={
Si(d,e,f,g,h){var x=this,w=h==null?x.a:h,v=d==null?x.b:d,u=g==null?x.c:g,t=f==null?x.d:f
return new C.WP(w,v,u,t,e==null?x.e:e)},
bS5(d){var x=null
return this.Si(x,x,x,x,d)},
bRW(d){var x=null
return this.Si(x,d,x,x,x)},
bRZ(d){var x=null
return this.Si(x,x,d,x,x)},
bS2(d){var x=null
return this.Si(x,x,x,d,x)},
bRT(d){var x=null
return this.Si(d,x,x,x,x)}}
C.a4W.prototype={
ga8H(){var x=this.b
switch(x){case"reading":x="Leitura"
break
case"article_time":x="Artigo \xb7 hor\xe1rio"
break
case"location":x="Artigo \xb7 local"
break
default:break}return x}}
C.a60.prototype={
gRj(){var x=G.mx()
if(x==null)x=null
else{x=x.gaL().e.a
x=x==null?null:x.r
x=x==null?null:x.a}return x},
gNT(){var x=G.mx(),w=this.gRj()
if(x==null||w==null)throw A.y(A.aT("sem-login"))
return new A.V(x,w)},
Sf(){var x=0,w=A.l(y.U),v,u=this,t,s,r,q
var $async$Sf=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:r=G.mx()
q=u.gRj()
if(r==null||q==null){v=null
x=1
break}x=3
return A.b(r.a1("user_reminders").aI(0,"*").ac("user_id",q).bR(1),$async$Sf)
case 3:t=e
s=J.R(t)
if(s.gae(t)){v=null
x=1
break}v=C.e6W(A.c5(y.f.a(s.gP(t)),y.N,y.z))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$Sf,w)},
EV(d,e){return this.aWu(d,e)},
aWu(d,e){var x=0,w=A.l(y.u),v,u=this,t,s,r,q,p,o,n
var $async$EV=A.h(function(f,g){if(f===1)return A.i(g,w)
for(;;)switch(x){case 0:r=u.gNT()
q=r.a
p=d.c
p=A.fU(p,A.a0(p).c)
p=A.G(p,A.N(p).c)
t=A.a4(["user_id",r.b,"dias",p,"horario",C.a1S(d.d,"20:00")+":00","ativo",d.b,"mensagem_tipo",d.e,"local_notification_ids",e],y.N,y.z)
s=d.a
x=s==null?3:4
break
case 3:x=5
return A.b(u.Sf(),$async$EV)
case 5:p=g
s=p==null?null:p.a
case 4:x=s!=null?6:7
break
case 6:x=8
return A.b(q.a1("user_reminders").di(0,t).ac("id",s),$async$EV)
case 8:v=s
x=1
break
case 7:o=A
n=J
x=9
return A.b(q.a1("user_reminders").ez(0,t).aI(0,"id").LU(0),$async$EV)
case 9:v=o.n(n.x(g,"id"))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$EV,w)},
U0(){var x=0,w=A.l(y.T),v,u=this,t,s,r,q,p,o,n,m
var $async$U0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:n=G.mx()
m=u.gRj()
if(n==null||m==null){v=D.aaI
x=1
break}x=3
return A.b(n.a1("reading_reminders").aI(0,"*").ac("user_id",m),$async$U0)
case 3:t=e
s=A.a([],y.s)
for(r=J.aj(t),q=y.f,p=y.N,o=y.z;r.q();)s.push(C.eaA(A.c5(q.a(r.gC(r)),p,o)))
B.c.by(s,new C.bbA())
v=s
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$U0,w)},
EW(d){return this.aWw(d)},
aWw(a3){var x=0,w=A.l(y.N),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$EW=A.h(function(a4,a5){if(a4===1)return A.i(a5,w)
for(;;)switch(x){case 0:k=u.gNT()
j=k.a
i=a3.c
h=a3.r
g=a3.w
f=C.a1S(g,"20:00")
e=a3.z
d=A.a0(e).c
a0=A.fU(e,d)
a0=A.G(a0,A.N(a0).c)
B.c.eL(a0)
t=A.a4(["user_id",k.b,"livro_id",i,"livro_area",a3.d,"livro_titulo",a3.e,"livro_capa",a3.f,"title",h,"time_of_day",f+":00","timezone",a3.x,"preset",a3.y,"days_of_week",a0,"channels",D.cDr,"message_style","padrao","enabled",a3.b,"next_fire_at",null],y.N,y.z)
f=a3.a
x=f!=null?3:4
break
case 3:x=5
return A.b(j.a1("reading_reminders").di(0,t).ac("id",f),$async$EW)
case 5:v=f
x=1
break
case 4:s=A.fU(e,d)
a1=J
x=6
return A.b(u.U0(),$async$EW)
case 6:f=a1.aj(a5)
case 7:if(!f.q()){x=8
break}e=f.gC(f)
if(!e.b||e.a==null){x=7
break}d=e.c
if(d==null)d=""
a0=i==null?"":i
r=B.b.u(e.r)
q=B.b.u(h)
p=C.a1S(e.w,"20:00")
o=C.a1S(g,"20:00")
n=e.z
m=A.a0(n).c
l=A.fU(n,m).a===s.a&&A.fU(n,m).aMK(s)
if(d===a0&&r.toLowerCase()===q.toLowerCase()&&p===o&&l){i=e.a
i.toString
v=i
x=1
break}x=7
break
case 8:a1=A
a2=J
x=9
return A.b(j.a1("reading_reminders").ez(0,t).aI(0,"id").LU(0),$async$EW)
case 9:v=a1.n(a2.x(a5,"id"))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$EW,w)},
a3p(d){return this.bPm(d)},
bPm(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$a3p=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:t=y.z
t=v.gNT().a.a1("reading_reminders").di(0,A.a4(["enabled",!d.b,"next_fire_at",null],t,t))
u=d.a
u.toString
x=2
return A.b(t.ac("id",u),$async$a3p)
case 2:return A.j(null,w)}})
return A.k($async$a3p,w)},
T3(d){return this.bWf(d)},
bWf(d){var x=0,w=A.l(y.H),v=this,u,t
var $async$T3=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.gNT().a.a1("reading_reminders").he(0)
t=d.a
t.toString
x=2
return A.b(u.ac("id",t),$async$T3)
case 2:return A.j(null,w)}})
return A.k($async$T3,w)},
a7Q(){var x=0,w=A.l(y.e),v,u=this,t,s,r,q,p
var $async$a7Q=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:q=G.mx()
p=u.gRj()
if(q==null||p==null){v=D.Qf
x=1
break}x=3
return A.b(q.a1("user_reminder_preferences").aI(0,"*").ac("user_id",p).bR(1),$async$a7Q)
case 3:t=e
s=J.R(t)
if(s.gae(t)){v=D.Qf
x=1
break}s=A.c5(y.f.a(s.gP(t)),y.N,y.z)
r=s.h(0,"timezone")
v=new C.WP(A.n(r==null?"America/Sao_Paulo":r),C.a1S(s.h(0,"default_time"),"09:00"),!J.z(s.h(0,"push_enabled"),!1),J.z(s.h(0,"horus_enabled"),!0),!J.z(s.h(0,"failure_alerts"),!1))
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a7Q,w)},
W_(d){return this.aWC(d)},
aWC(d){var x=0,w=A.l(y.H),v=this,u
var $async$W_=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.gNT()
x=2
return A.b(u.a.a1("user_reminder_preferences").L8(A.a4(["user_id",u.b,"timezone",d.a,"default_time",d.b,"push_enabled",d.c,"horus_enabled",d.d,"failure_alerts",d.e,"updated_at",new A.aQ(Date.now(),0,!1).dA().cc()],y.N,y.z)),$async$W_)
case 2:return A.j(null,w)}})
return A.k($async$W_,w)},
a62(){var x=0,w=A.l(y.w),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$a62=A.h(function(a0,a1){if(a0===1)return A.i(a1,w)
for(;;)switch(x){case 0:e=G.mx()
d=u.gRj()
if(e==null||d==null){v=D.aaB
x=1
break}x=3
return A.b(e.a1("reminder_dispatch_log").aI(0,"*").ac("user_id",d).cf(0,"created_at",!1).bR(50),$async$a62)
case 3:t=a1
s=y.N
r=A.ay(s)
q=A.a([],y.Z)
for(p=J.aj(t),o=y.f,n=y.z;p.q();){m=o.a(p.gC(p))
l=J.x(m,"id")
if(r.E(0,A.n(l==null?"":l))){m=A.c5(m,s,n)
l=m.h(0,"id")
A.n(l==null?"":l)
l=m.h(0,"reminder_type")
l=A.n(l==null?"":l)
k=m.h(0,"canal")
k=A.n(k==null?"":k)
j=m.h(0,"status")
j=A.n(j==null?"":j)
i=m.h(0,"error")
i=i==null?null:J.a7(i)
h=A.cc(m.h(0,"retry_attempt"))
h=h==null?null:B.l.a9(h)
if(h==null)h=0
g=m.h(0,"livro_titulo")
g=g==null?null:J.a7(g)
f=m.h(0,"article_titulo")
f=f==null?null:J.a7(f)
m=m.h(0,"created_at")
q.push(new C.a4W(l,k,j,i,h,g,f,A.eX(A.n(m==null?"":m))))}}v=q
x=1
break
case 1:return A.j(v,w)}})
return A.k($async$a62,w)}}
C.aYt.prototype={
aLk(d){return C.bh5(d.b,d.c,d.d,d.e)},
IE(d){return this.bPd(d)},
bPd(d){var x=0,w=A.l(y.H),v,u
var $async$IE=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=d.a
if(u==null){x=1
break}x=!d.b||d.z.length===0?3:4
break
case 3:x=5
return A.b(C.H7(u),$async$IE)
case 5:x=1
break
case 4:x=6
return A.b(C.H7(u),$async$IE)
case 6:x=1
break
case 1:return A.j(v,w)}})
return A.k($async$IE,w)}}
C.Vp.prototype={
A(d){var x,w,v,u,t=this,s=null,r=t.e,q=r?40:48,p=r?24:28,o=r?20:24
r=t.d==null?s:new C.bgc(t)
x=A.p(999)
w=t.c
v=w?B.o:B.aH
u=A.p(999)
w=w?B.aP:B.ac
return A.au(!1,x,!0,A.j_(s,A4.dzC(w,A.q(s,s,B.h,s,s,D.aGx,s,o,s,Am.xW,s,s,s,o),B.aJ,B.kK),s,B.aJ,new A.u(v,s,s,u,s,s,B.k),B.kK,s,p,s,s,s,s,q),s,!0,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,s)}}
C.J2.prototype={
M(){return new C.akr(D.aXM)}}
C.akr.prototype={
grP(){var x=this.d
if(x===$){this.a.toString
x=this.d=new C.a60()}return x},
gFA(){var x=this.e
if(x===$){this.a.toString
x=this.e=D.Vh}return x},
a0(){this.a6()
this.a.toString
this.me()},
me(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$me=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(t.grP().Sf(),$async$me)
case 6:s=e
if(t.c!=null)t.l(new C.cT7(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
if(t.c!=null)t.l(new C.cT8(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$me,w)},
ko(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$ko=A.h(function(d,a0){if(d===1){t.push(a0)
x=u}for(;;)switch(x){case 0:if(r.x){x=1
break}l=r.f
if(l.b&&l.c.length===0){r.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Escolha ao menos 1 dia",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}r.l(new C.cT9(r))
u=4
l={}
k=r.gFA()
x=7
return A.b(k.aLk(r.f),$async$ko)
case 7:q=a0
l.a=null
u=9
e=l
x=12
return A.b(r.grP().EV(r.f,q),$async$ko)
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
return A.b(k.aLk(l==null?r.f.aMR(!1):l),$async$ko)
case 17:u=8
x=16
break
case 14:u=13
g=t.pop()
o=A.a1(g)
n=A.an(g)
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
break}r.l(new C.cTa(l,r))
l=r.c
l.toString
k=r.f.b?"Lembretes agendados!":"Lembretes desativados."
l.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d(k,null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
s.push(6)
x=5
break
case 4:u=3
f=t.pop()
m=A.a1(f)
l=r.c
if(l!=null){k=A.n(m instanceof A.iy?"fa\xe7a login":m)
l.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Erro ao salvar: "+k,null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new C.cTb(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$ko,w)},
A(d){var x,w,v,u,t,s,r,q=this,p=null,o=q.f.b,n=q.w?M.fI:p,m=y.p,l=C.aVm(A.K(A.a([D.b5D,new C.Vp(o,new C.cTg(q),!1,p)],m),B.j,p,B.d,B.e,0,p,p)),k=o?new C.cTh(q,d):p,j=A.p(8),i=A.ab(B.a2,1),h=A.p(8),g=q.f
k=C.aVm(A.w(A.a([D.dCU,B.N,A.au(!1,j,!0,A.q(p,A.d(g.d,p,p,p,p,p,A.ad(p,p,o?B.a7:B.a7.j(0.5),p,p,p,p,p,p,p,N.NQ,18,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(B.R,p,i,h,p,p,B.k),p,p,p,p,B.eJ,p,p,1/0),p,!0,p,p,p,p,p,p,p,p,p,p,p,k,p,p,p,p,p,p,p)],m),B.n,p,B.d,B.e,0,B.i))
j=A.a([],m)
for(x=0;x<7;++x){i={}
h=D.a7z[x]
i.a=null
w=h.a
i.a=w
g=o?new C.cTi(i,q):p
v=new A.ao(8,8)
u=B.c.k(q.f.c,w)?B.o:B.aH
t=new A.ao(8,8)
if(B.c.k(q.f.c,i.a))i=B.f
else i=B.a8.j(o?1:0.4)
j.push(new A.aN(1,B.P,new A.B(P.uh,new Q.iL(1,A.au(!1,new A.az(v,v,v,v),!0,A.q(B.x,A.d(h.b,p,p,p,p,p,new A.o(!0,i,p,p,p,p,14,B.F,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(u,p,p,new A.az(t,t,t,t),p,p,B.k),p,p,p,p,p,p,p,p),p,!0,p,p,p,p,p,p,p,p,p,p,p,g,p,p,p,p,p,p,p),p),p),p))}j=C.aVm(A.w(A.a([D.eeK,B.y,A.K(j,B.j,p,B.d,B.e,0,p,p)],m),B.n,p,B.d,B.e,0,B.i))
i=A.a([D.eh7,B.y],m)
for(x=0;x<3;++x){h={}
g=D.cNT[x]
h.a=null
w=g.a
h.a=w
v=o?new C.cTj(h,q):p
u=new A.ao(8,8)
t=q.f.e===w?B.o.j(0.15):B.aH
h=q.f.e===h.a
s=new A.ar(h?B.o:B.H,1,B.A,-1)
r=new A.ao(8,8)
if(h)h=B.a7
else h=B.a8.j(o?1:0.4)
i.push(new A.B(B.bY,A.au(!1,new A.az(u,u,u,u),!0,A.q(p,A.d(g.b,p,p,p,p,p,new A.o(!0,h,p,p,p,p,14,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p),p,p,p),B.h,p,p,new A.u(t,p,new A.bi(s,s,s,s),new A.az(r,r,r,r),p,p,B.k),p,p,p,p,Al.iM,p,p,1/0),p,!0,p,p,p,p,p,p,p,p,p,p,p,v,p,p,p,p,p,p,p),p))}i=C.aVm(A.w(i,B.n,p,B.d,B.e,0,B.i))
h=q.x?p:q.gPy()
g=A.bW(B.o,p,p,p,p,B.f,p,p,p,p,new A.bh(A.p(12),B.z),p,p,p)
m=A.a([l,B.L,k,B.L,j,B.L,i,B.L,new A.ac(1/0,48,A.cr(q.x?B.kk:D.ebk,p,h,g),p)],m)
m.push(D.dak)
return E.H5(p,!1,p,B.o,n,p,m,B.jw,"Lembretes de estudo")}}
C.Jb.prototype={
M(){return new C.aRB(D.aaI,A.ay(y.N))}}
C.aRB.prototype={
grP(){var x=this.d
if(x===$){this.a.toString
x=this.d=new C.a60()}return x},
gFA(){var x=this.e
if(x===$){this.a.toString
x=this.e=D.Vh}return x},
a0(){this.a6()
this.a.toString
this.me()},
me(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q
var $async$me=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return A.b(t.grP().U0(),$async$me)
case 6:s=e
if(t.c!=null)t.l(new C.d_k(t,s))
v=1
x=5
break
case 3:v=2
q=u.pop()
if(t.c!=null)t.l(new C.d_l(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$me,w)},
gbvI(){var x=J.cm(this.f,new C.d_s(this))
x=A.G(x,x.$ti.i("M.E"))
return x},
Px(d){return this.b6g(d)},
bvF(){return this.Px(null)},
b6g(d){var x=0,w=A.l(y.H),v=this,u
var $async$Px=A.h(function(e,f){if(e===1)return A.i(f,w)
for(;;)switch(x){case 0:u=v.c
u.toString
x=2
return A.b(A.d6(B.w,null,new C.d_i(v,d),null,u,!0,!0,!0,Ac.dp,null,!1,!1,y.y),$async$Px)
case 2:if(f===!0){u=v.c!=null
if(u)v.a.toString}else u=!1
if(u)v.me()
return A.j(null,w)}})
return A.k($async$Px,w)},
H3(d){return this.b8m(d)},
b8m(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k,j
var $async$H3=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:n=d.a
m=n==null
l=m?d.r:n
k=r.r
if(!k.E(0,l)){x=1
break}u=4
x=7
return A.b(r.grP().a3p(d),$async$H3)
case 7:x=d.b&&!m?8:10
break
case 8:r.gFA()
x=11
return A.b(C.H7(n),$async$H3)
case 11:x=9
break
case 10:x=12
return A.b(r.gFA().IE(d.aMS(!0)),$async$H3)
case 12:case 9:if(r.c!=null)r.l(new C.d_j(r,d))
s.push(6)
x=5
break
case 4:u=3
j=t.pop()
q=A.a1(j)
m=r.c
if(m!=null){o=A.n(q)
m.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d(o,null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
k.H(0,l)
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$H3,w)},
H5(d){return this.bkT(d)},
bkT(d){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k
var $async$H5=A.h(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:m=s.c
m.toString
x=3
return A.b(E.aov(m,"Excluir",'Tem certeza que deseja excluir o lembrete "'+d.gaTD()+'"? Esta a\xe7\xe3o n\xe3o pode ser desfeita.',"Excluir lembrete?"),$async$H5)
case 3:if(!f||s.c==null){x=1
break}u=5
x=8
return A.b(s.grP().T3(d),$async$H5)
case 8:m=d.a
x=m!=null?9:10
break
case 9:u=12
s.gFA()
x=15
return A.b(C.H7(m),$async$H5)
case 15:u=5
x=14
break
case 12:u=11
l=t.pop()
r=A.a1(l)
q=A.an(l)
x=14
break
case 11:x=5
break
case 14:case 10:if(s.c==null){x=1
break}s.l(new C.d_r(s,d))
s.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Lembrete removido",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
u=2
x=7
break
case 5:u=4
k=t.pop()
p=A.a1(k)
m=s.c
if(m!=null){n=A.n(p)
m.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d(n,null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))}x=7
break
case 4:x=2
break
case 7:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$H5,w)},
bvJ(d){var x,w
if(!d.b)return"Desativado"
x=d.as
w=x==null?null:x.iv()
if(w==null)return"Agendando\u2026"
return"Pr\xf3ximo: "+Ar.yF[B.m.a2(A.rt(w),7)]+" "+E.dGq(w)},
ahA(d,e){var x=null,w=A.p(999)
return A.q(x,A.K(A.a([A.al(d,B.a8,x,x,x,12),B.bG,A.d(e,x,x,x,x,x,A6.wc,x,x,x)],y.p),B.j,x,B.d,B.J,0,x,x),B.h,x,x,new A.u(B.aH,x,x,w,x,x,B.k),x,x,x,x,A_.fa,x,x,x)},
bvG(d){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=A.ab(B.a2,1),l=A.p(16),k=A.p(8),j=d.f
if(B.b.S(j==null?"":j,"http")){j.toString
j=A.hv(j,B.x,168,new C.d_m(),B.b0,!1,n,n,n,n,n,B.cc,n)}else j=A.q(n,D.a2r,B.h,B.aH.j(0.6),n,n,n,n,n,n,n,n,n,n)
j=A.cF(k,new A.ac(56,80,j,n),B.V,n)
k=A.d(d.gaTD(),n,1,B.v,n,n,U.nL,n,n,n)
x=y.p
w=A.K(A.a([D.buG,B.aQ,A.d(d.w,n,n,n,n,n,B.hW,n,n,n)],x),B.j,n,B.d,B.e,0,n,n)
v=A.a([],x)
for(u=d.z,t=0;t<7;++t){s=B.c.k(u,t)?B.o.j(0.8):B.aH
r=new A.ao(6,6)
q=As.p4[t]
p=B.c.k(u,t)?B.f:B.a8.j(0.5)
v.push(new A.B(A8.Z4,A.q(B.x,A.d(q,n,n,n,n,n,new A.o(!0,p,n,n,n,n,10,B.F,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.h,n,n,new A.u(s,n,n,new A.az(r,r,r,r),n,n,B.k),n,20,n,n,n,n,n,20),n))}v=A.K(v,B.j,n,B.d,B.e,0,n,n)
u=A.a([],x)
s=d.Q
if(B.c.k(s,"push"))u.push(o.ahA(B.jw,"Push"))
if(B.c.k(s,"local"))u.push(o.ahA(D.a1e,"App"))
if(B.c.k(s,"horus_whatsapp"))u.push(o.ahA(B.fc,"WhatsApp"))
return A.q(n,A.w(A.a([A.au(!1,n,!0,new A.B(B.ae,A.K(A.a([j,B.S,A.Z(A.w(A.a([k,B.af,w,B.Y,v,B.N,A.cs(B.aA,u,B.aM,n,0,6)],x),B.n,n,B.ak,B.e,0,B.i),1)],x),B.j,n,B.d,B.e,0,n,n),n),n,!0,n,n,n,n,n,n,n,n,n,n,n,new C.d_n(o,d),n,n,n,n,n,n,n),A.q(n,A.K(A.a([A.au(!1,n,!0,A.q(n,D.btQ,B.h,n,n,new A.u(B.o.j(0.1),n,n,n,n,n,B.ad),n,28,n,n,n,n,n,28),B.au,!0,n,n,n,n,n,n,n,n,n,n,n,new C.d_o(o,d),n,n,n,n,n,n,n),B.S,A.Z(A.d(o.bvJ(d),n,n,n,n,n,A3.au5,n,n,n),1),new C.Vp(d.b,new C.d_p(o,d),!0,n)],x),B.j,n,B.d,B.e,0,n,n),B.h,n,n,O.o4,n,n,n,n,B.eJ,n,n,n)],x),B.j,n,B.d,B.e,0,B.i),B.V,n,n,new A.u(B.w,n,m,l,n,n,B.k),n,n,n,n,n,n,n,n)},
ast(d,e,f,g){var x=null,w=this.x===f,v=g==null?B.o:g,u=A.al(d,w?v:B.a7,x,x,x,28),t=w?B.F:B.a9
return A.Z(A.au(!1,x,!0,new A.B(L.k6,A.w(A.a([u,B.al,A.d(e,x,x,x,x,x,A.ad(x,x,w?v:B.a7,x,x,x,x,x,x,x,x,11,x,x,t,x,x,!0,x,x,x,x,x,x,x,x),x,x,x)],y.p),B.j,x,B.d,B.e,0,B.i),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,new C.d_h(this,f),x,x,x,x,x,x,x),1)},
ass(d,e,f){return this.ast(d,e,f,null)},
A(d){var x,w=this,v=null,u=w.gbvI(),t=w.x==="reading"?B.dt:B.o,s=w.w?M.fI:v,r=A.p(16),q=t.j(0.05),p=A.p(16),o=y.p
p=A.a([A.au(!1,r,!0,A.eO(A.q(B.x,A.K(A.a([A.al(Ak.nh,t,v,v,v,20),B.Q,A.d("Novo lembrete",v,v,v,v,v,A.ad(v,v,t,v,v,v,v,v,v,v,v,v,v,v,B.a_,v,v,!0,v,v,v,v,v,v,v,v),v,v,v)],o),B.j,v,B.ak,B.e,0,v,v),B.h,v,v,new A.u(q,v,v,p,v,v,B.k),v,56,v,v,v,v,v,v),v,v,new C.aM4(t,v),B.aZ),v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.d_x(w),v,v,v,v,v,v,v),B.y],o)
r=u.length
if(r===0)p.push(new A.B(Z.m1,A.w(A.a([A.al(B.dw,B.a8.j(0.5),v,v,v,40),B.y,D.ea3],o),B.j,v,B.d,B.e,0,B.i),v))
else for(x=0;x<u.length;u.length===r||(0,A.J)(u),++x)p.push(new A.B(B.cI,w.bvG(u[x]),v))
s=A.Z(E.H5(v,!1,v,B.o,s,v,p,v,"Meus Lembretes"),1)
r=B.w.j(0.95)
return A.bP(v,v,A.w(A.a([s,A.q(v,A.cj(!0,A.aZ(new A.bd(W.mS,new A.B(A7.LA,A.K(A.a([w.ass(Ab.D8,"Todos","all"),w.ass(B.uB,"Hor\xe1rio","time"),w.ast(B.b6,"Leitura","reading",B.dt),A.Z(A.au(!1,v,!0,D.db_,v,!0,v,v,v,v,v,v,v,v,v,v,v,new C.d_y(d),v,v,v,v,v,v,v),1)],o),B.j,v,B.d,B.e,0,v,v),v),v),v,v,v),B.W,!1),B.h,v,v,new A.u(r,v,Aj.pO,Ad.i3,v,v,B.k),v,v,v,v,v,v,v,v)],o),B.j,v,B.d,B.e,0,B.i),v,v,v)}}
C.aM4.prototype={
aH(d,e){var x,w,v,u,t,s,r,q,p,o,n=y.v,m=new A.bR($.aG().r,B.ao,null,null,A.a([],n))
m.K(new A.k3(A.d_(new A.ae(0,0,0+e.a,0+e.b),B.f2)))
x=A.b0()
x.r=this.b.j(0.5).gB(0)
x.b=B.bd
x.c=2
for(w=A.a5m(m),v=A.a([],y.J),u=new A.a5n(w,!1,v),t=w.a;u.q();){s=u.c
if(s===0||u.f)A.aE(A.jT('PathMetricIterator is not pointing to a PathMetric. This can happen in two situations:\n- The iteration has not started yet. If so, call "moveNext" to start iteration.\n- The iterator ran out of elements. If so, check that "moveNext" returns true prior to calling "current".'));--s
r=new A.UG(u,s)
q=0
for(;;){u.CM()
p=v[s].b
p===$&&A.f()
if(!(q<p.a.length()))break
u.CM()
p=v[s].b
p===$&&A.f()
o=B.m.Z(q+6,0,p.a.length())
d.br(new A.bR(t,w.b,null,new A.d5([r,q,o,!0]),A.a([],n)),x)
q+=11}}},
cT(d){return!d.b.t(0,this.b)}}
C.R5.prototype={
M(){return new C.afl()}}
C.afl.prototype={
ga_u(){var x,w=this.e
if(w===$){x=this.a.e
w=x==null?null:x.w
w=this.e=w==null?"20:00":w}return w},
gHI(){var x,w=this.f
if(w===$){x=this.a.e
w=x==null?null:x.y
w=this.f=w==null?"daily":w}return w},
gxB(){var x,w=this.r
if(w===$){x=this.a.e
w=x==null?null:x.z
w=this.r=w==null?C.dWS("daily"):w}return w},
gPO(){var x,w,v=this.w
if(v===$){x=this.a.e
w=x==null
if((w?null:x.r.length!==0)===!0)x=x.r
else x=(w?null:x.e)!=null?"Ler "+A.n(x.e):"Rotina de leitura"
v=this.w=new A.cR(new A.en(x,B.dJ,B.cs),$.aF())}return v},
p(){var x=this.gPO()
x.a5$=$.aF()
x.a_$=0
this.a7()},
gaCm(){var x,w,v,u=this,t=u.a.e
if(t==null)t=D.bV0
x=u.gPO().a.a
w=u.ga_u()
v=u.gHI()
return t.bSa(u.gxB(),v,w,x)},
ko(){var x=0,w=A.l(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m,l,k
var $async$ko=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:if(r.x){x=1
break}if(r.gxB().length===0){r.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Escolha ao menos 1 dia",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}if(B.b.u(r.gPO().a.a).length===0){r.c.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("A mensagem n\xe3o pode estar vazia",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
x=1
break}r.l(new C.c5S(r))
u=4
x=7
return A.b(r.a.c.EW(r.gaCm()),$async$ko)
case 7:q=e
p=r.gaCm().akj(q)
n=p.b
m=r.a
x=n?8:10
break
case 8:x=11
return A.b(m.d.IE(p),$async$ko)
case 11:x=9
break
case 10:m.toString
x=12
return A.b(C.H7(q),$async$ko)
case 12:case 9:n=r.c
if(n==null){s=[1]
x=5
break}n.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Lembrete salvo!",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
n=r.c
n.toString
A.ai(n,!1).aG(!0)
s.push(6)
x=5
break
case 4:u=3
k=t.pop()
o=A.a1(k)
n=r.c
if(n!=null){m=A.n(o instanceof A.iy?"fa\xe7a login":o)
n.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Erro ao salvar: "+m,null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))}s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.l(new C.c5T(r))
x=s.pop()
break
case 6:case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$ko,w)},
H4(){var x=0,w=A.l(y.H),v,u=2,t=[],s=this,r,q,p,o,n,m,l,k,j
var $async$H4=A.h(function(d,e){if(d===1){t.push(e)
x=u}for(;;)switch(x){case 0:m=s.a.e
l=m
if((l==null?null:l.a)==null){x=1
break}l=s.c
l.toString
x=3
return A.b(E.aov(l,"Apagar",null,"Apagar este lembrete?"),$async$H4)
case 3:if(!e||s.c==null){x=1
break}u=5
l=s.a.c
o=m
o.toString
x=8
return A.b(l.T3(o),$async$H4)
case 8:u=10
s.a.toString
l=m.a
l.toString
x=13
return A.b(C.H7(l),$async$H4)
case 13:u=5
x=12
break
case 10:u=9
k=t.pop()
r=A.a1(k)
q=A.an(k)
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
if(l!=null){o=A.n(p instanceof A.iy?"fa\xe7a login":p)
l.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Erro ao excluir: "+o,null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))}x=1
break
x=7
break
case 4:x=2
break
case 7:l=s.c
if(l==null){x=1
break}l.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Lembrete removido",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
l=s.c
l.toString
A.ai(l,!1).aG(!0)
case 1:return A.j(v,w)
case 2:return A.i(t.at(-1),w)}})
return A.k($async$H4,w)},
afp(d,e,f,g){var x=null
return A.au(!1,x,!0,new A.B(B.ae,A.K(A.a([A.al(d,B.a8,x,x,x,20),B.S,A.d(e,x,x,x,x,x,B.dr,x,x,x),B.bB,new A.bQ(1,B.am,A.d(f,x,1,B.v,x,x,K.ha,x,x,x),x),B.Q,A.al(B.c0,B.a8.j(0.5),x,x,x,16)],y.p),B.j,x,B.d,B.e,0,x,x),x),x,!0,x,x,x,x,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x)},
abS(d){var x=null
return new A.B(A9.ng,A.K(A.a([A.au(!1,x,!0,A.q(x,D.buT,B.h,x,x,Ap.IZ,x,48,x,x,x,x,x,48),B.au,!0,x,x,x,x,x,x,x,x,x,x,x,new C.c5P(this),x,x,x,x,x,x,x),B.S,A.d(d,x,x,x,x,x,Aq.w9,x,x,x)],y.p),B.j,x,B.d,B.e,0,x,x),x)},
acC(){var x=null
return new A.B(B.ae,new A.ac(1/0,48,A.cr(D.e5V,x,new C.c5R(this),A.bW(B.o,x,x,x,x,B.f,x,x,x,x,new A.bh(A.p(12),B.z),x,x,x)),x),x)},
A(d){var x,w,v=this,u=null,t=A.af(d,B.Z,y.l).w,s=A.q(u,u,B.h,u,u,new A.u(B.a8.j(0.3),u,u,A.p(999),u,u,B.k),u,6,u,Ai.Zh,u,u,u,40)
switch(v.d){case"horario":x=v.bNZ()
break
case"repetir":x=v.bO1()
break
case"mensagem":x=v.bO_()
break
default:x=v.bO0()
break}w=y.p
return new A.ac(u,t.a.b*0.9,new A.aO(B.U,u,B.a1,B.r,A.a([A.w(A.a([s,A.Z(x,1)],w),B.j,u,B.d,B.e,0,B.i),A.bj(u,A.au(!1,u,!0,A.q(u,D.bqv,B.h,u,u,new A.u(B.aH.j(0.8),u,u,u,u,u,B.ad),u,36,u,u,u,u,u,36),B.au,!0,u,u,u,u,u,u,u,u,u,u,u,new C.c68(d),u,u,u,u,u,u,u),u,u,u,16,12,u)],w),u),u)},
bO0(){var x,w=this,v=null,u=w.a.e,t=A.d((u==null?v:u.a)!=null?"Editar Lembrete":"Novo Lembrete",v,v,v,v,v,R.Se,v,v,v),s=B.aH.j(0.4),r=A.ab(B.a2,1),q=A.p(16),p=y.p
q=A.q(v,A.w(A.a([w.afp(H.oM,"Hor\xe1rio",w.ga_u(),new C.c60(w)),D.YF,w.afp(B.jy,"Repetir",C.eB4(w.gHI()),new C.c61(w)),D.YF,w.afp(B.qJ,"Mensagem",w.gPO().a.a,new C.c62(w))],p),B.j,v,B.d,B.e,0,B.i),B.V,v,v,new A.u(s,v,r,q,v,v,B.k),v,v,v,v,v,v,v,v)
r=B.aH.j(0.4)
s=A.ab(B.a2,1)
x=A.p(16)
x=A.Z(A.bv(!0,v,A.a([t,B.aK,D.e46,B.aG,q,B.aG,A.fp(A.q(v,A.K(A.a([D.bph,B.S,D.b66,D.bww],p),B.j,v,B.d,B.e,0,v,v),B.h,v,v,new A.u(r,v,s,x,v,v,B.k),v,v,v,v,B.ae,v,v,v),v,0.7)],p),v,v,V.a_b,v,v,B.C,!1),1)
s=A.a([],p)
u=w.a.e
if((u==null?v:u.a)!=null)B.c.v(s,A.a([A.au(!1,A.p(12),!0,A.q(v,D.boQ,B.h,v,v,new A.u(B.o.j(0.1),v,v,A.p(12),v,v,B.k),v,48,v,v,v,v,v,48),v,!0,v,v,v,v,v,v,v,v,v,v,v,w.gbvH(),v,v,v,v,v,v,v),B.Q],p))
u=w.x?v:w.gPy()
t=A.bW(B.o,v,v,v,v,B.f,v,v,v,v,new A.bh(A.p(12),B.z),v,v,v)
s.push(A.Z(new A.ac(v,48,A.cr(w.x?B.kk:D.edw,v,u,t),v),1))
return A.w(A.a([x,A.q(v,A.K(s,B.j,v,B.d,B.e,0,v,v),B.h,v,v,O.o4,v,v,v,v,B.ae,v,v,v)],p),B.j,v,B.d,B.e,0,B.i)},
bNZ(){var x,w,v,u,t,s,r=this,q=null,p=r.ga_u().split(":"),o=A.bg(B.c.gP(p),q)
if(o==null)o=20
if(p.length>1){x=A.bg(p[1],q)
if(x==null)x=0}else x=0
w=r.abS("Hor\xe1rio")
v=A.p(16)
u=B.aH.j(0.4)
t=A.ab(B.a2,1)
s=A.p(16)
return A.w(A.a([w,A.Z(new A.B(D.b2H,A.aZ(A.au(!1,v,!0,A.q(q,A.d(r.ga_u(),q,q,q,q,q,D.dY3,B.K,q,q),B.h,q,q,new A.u(u,q,t,s,q,q,B.k),q,q,q,q,X.k5,q,q,1/0),q,!0,q,q,q,q,q,q,q,q,q,q,q,new C.c5V(r,new F.dZ(o,x)),q,q,q,q,q,q,q),q,q,q),q),1),r.acC()],y.p),B.j,q,B.d,B.e,0,B.i)},
bO1(){var x,w,v,u,t,s,r,q,p,o=this,n=null,m=o.abS("Repetir"),l=y.p,k=A.a([],l)
for(x=0;x<4;++x){w={}
v=D.c36[x]
w.a=null
w.a=v.a
u=new A.ao(12,12)
t=o.gHI()===w.a?B.o.j(0.1):B.aH.j(0.4)
s=new A.ar(o.gHI()===w.a?B.o:B.a2,1,B.A,-1)
r=new A.ao(12,12)
q=o.gHI()===w.a?B.bU:B.a7
k.push(new A.B(B.bY,A.au(!1,new A.az(u,u,u,u),!0,A.q(n,A.d(v.b,n,n,n,n,n,new A.o(!0,q,n,n,n,n,16,B.a_,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.h,n,n,new A.u(t,n,new A.bi(s,s,s,s),new A.az(r,r,r,r),n,n,B.k),n,n,n,n,B.ae,n,n,1/0),n,!0,n,n,n,n,n,n,n,n,n,n,n,new C.c66(w,o),n,n,n,n,n,n,n),n))}if(o.gHI()==="custom"){w=A.a([],l)
for(x=0;x<7;++x){v={}
u=D.cfU[x]
v.a=null
v.a=u.a
t=new A.ao(8,8)
r=B.c.k(o.gxB(),v.a)?B.o:B.aH
s=new A.ar(B.c.k(o.gxB(),v.a)?B.o:B.a2,1,B.A,-1)
q=new A.ao(8,8)
p=B.c.k(o.gxB(),v.a)?B.f:B.a8
w.push(new A.aN(1,B.P,new A.B(P.uh,new Q.iL(1,A.au(!1,new A.az(t,t,t,t),!0,A.q(B.x,A.d(u.b,n,n,n,n,n,new A.o(!0,p,n,n,n,n,14,B.F,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n),B.h,n,n,new A.u(r,n,new A.bi(s,s,s,s),new A.az(q,q,q,q),n,n,B.k),n,n,n,n,n,n,n,n),n,!0,n,n,n,n,n,n,n,n,n,n,n,new C.c67(v,o),n,n,n,n,n,n,n),n),n),n))}k.push(new A.B(Ag.jr,A.K(w,B.j,n,B.d,B.e,0,n,n),n))}return A.w(A.a([m,A.Z(A.bv(!0,n,k,n,n,A2.ZV,n,n,B.C,!1),1),o.acC()],l),B.j,n,B.d,B.e,0,B.i)},
bO_(){var x=this,w=null
return A.w(A.a([x.abS("Mensagem"),A.Z(new A.B(Ao.Ls,A.cU(w,B.u,!1,w,!0,B.r,w,A.cX(),x.gPO(),w,w,w,w,w,2,D.bwt,B.E,!0,w,w,!0,w,!0,w,B.aL,w,w,w,w,w,w,w,w,w,w,w,w,!1,"\u2022",w,new C.c5X(x),w,w,w,!1,w,w,!1,w,!0,w,B.aq,w,w,w,w,w,w,w,w,w,w,w,D.dWR,!0,B.ah,B.zR,B.aU,w,w,w,w),w),1),x.acC()],y.p),B.j,w,B.d,B.e,0,B.i)}}
C.Jp.prototype={
M(){return new C.akU(D.Qf,D.aaB)}}
C.akU.prototype={
grP(){var x=this.d
if(x===$){this.a.toString
x=this.d=new C.a60()}return x},
gZU(){var x,w=this.f
if(w===$){x=this.e
w=this.f=new A.cR(new A.en(x.a,B.dJ,B.cs),$.aF())}return w},
a0(){this.a6()
this.a.toString
this.me()},
p(){var x=this.gZU()
x.a5$=$.aF()
x.a_$=0
this.a7()},
me(){var x=0,w=A.l(y.H),v=1,u=[],t=this,s,r,q,p
var $async$me=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
r=t.grP()
x=6
return A.b(A.ez(A.a([r.a7Q(),r.a62()],y.D),!1,y.K),$async$me)
case 6:s=e
if(t.c!=null)t.l(new C.d5U(t,s))
v=1
x=5
break
case 3:v=2
p=u.pop()
if(t.c!=null)t.l(new C.d5V(t))
x=5
break
case 2:x=1
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$me,w)},
ko(){var x=0,w=A.l(y.H),v=1,u=[],t=[],s=this,r,q,p,o,n
var $async$ko=A.h(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:s.l(new C.d5W(s))
v=3
x=6
return A.b(s.grP().W_(s.e.bS5(B.b.u(s.gZU().a.a))),$async$ko)
case 6:q=s.c
if(q!=null)q.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Prefer\xeancias salvas.",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
t.push(5)
x=4
break
case 3:v=2
n=u.pop()
r=A.a1(n)
q=s.c
if(q!=null){o=r instanceof A.iy?"Fa\xe7a login":A.n(r)
q.X(y.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d(o,null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))}t.push(5)
x=4
break
case 2:t=[1]
case 4:v=1
if(s.c!=null)s.l(new C.d5X(s))
x=t.pop()
break
case 5:return A.j(null,w)
case 1:return A.i(u.at(-1),w)}})
return A.k($async$ko,w)},
afm(d,e,f,g){var x=null,w=y.p
return new A.B(L.k6,A.K(A.a([A.Z(A.w(A.a([A.d(d,x,x,x,x,x,D.dU0,x,x,x),B.aK,A.d(e,x,x,x,x,x,I.bu,x,x,x)],w),B.n,x,B.d,B.e,0,B.i),1),A.aBS(x,B.f,x,B.o,!1,B.E,x,x,x,x,x,x,x,g,x,x,x,x,x,x,x,x,f)],w),B.j,x,B.d,B.e,0,x,x),x)},
btz(d){var x
switch(d){case"sent":x=A0.a2g
break
case"error":x=D.brp
break
default:x=D.bo4
break}return x},
bhV(d){var x
if(d==null)return""
x=d.iv()
return B.b.aR(B.m.n(A.ea(x)),2,"0")+"/"+B.b.aR(B.m.n(A.da(x)),2,"0")+"/"+A.dd(x)+", "+E.dGq(x)},
A(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.e.b.split(":"),h=A.bg(B.c.gP(i),j)
if(h==null)h=9
if(i.length>1){x=A.bg(i[1],j)
if(x==null)x=0}else x=0
w=k.w?M.fI:j
v=y.p
u=A.Z(A.w(A.a([D.e7G,B.al,A.cU(j,B.u,!1,j,!0,B.r,j,A.cX(),k.gZU(),j,j,j,j,j,2,D.bwi,B.E,!0,j,j,!0,j,!1,j,B.aL,j,j,j,j,j,j,j,j,j,1,j,j,!1,"\u2022",j,j,j,j,j,!1,j,j,!1,j,!0,j,B.aq,j,j,j,j,j,j,j,j,j,j,j,B.rT,!0,B.ah,j,B.aU,j,j,j,j),B.af,D.e7l],v),B.n,j,B.d,B.e,0,B.i),1)
t=A.p(12)
s=A.ab(B.a2,1)
r=A.p(12)
x=A.K(A.a([u,B.S,A.Z(A.w(A.a([D.ecH,B.al,A.au(!1,t,!0,A.q(B.ac,A.d(k.e.b,j,j,j,j,j,B.rT,j,j,j),B.h,j,j,new A.u(B.aH,j,s,r,j,j,B.k),j,44,j,j,B.e9,j,j,j),j,!0,j,j,j,j,j,j,j,j,j,j,j,new C.d61(k,d,new F.dZ(h,x)),j,j,j,j,j,j,j)],v),B.n,j,B.d,B.e,0,B.i),1)],v),B.n,j,B.d,B.e,0,j,j)
h=k.e
r=k.afm("Push (celular)","Notifica\xe7\xf5es no aparelho.",h.c,new C.d62(k))
s=k.afm("WhatsApp (Horus)","Requer n\xfamero verificado no Horus.",h.d,new C.d63(k))
h=k.afm("Avisar quando um envio falhar","Cria um aviso no app se push/WhatsApp n\xe3o sair mesmo ap\xf3s novas tentativas.",h.e,new C.d64(k))
u=k.x?j:k.gPy()
t=A.bW(B.o,j,j,j,j,B.f,j,j,j,j,j,j,j,j)
h=A.a([C.aVm(A.w(A.a([D.e4P,B.L,x,B.y,r,s,h,B.L,new A.ac(1/0,44,A.cr(k.x?B.kk:D.ehU,j,u,t),j)],v),B.n,j,B.d,B.e,0,B.i)),B.j9,D.eio,B.af,D.egh,B.y],v)
if(J.bD(k.r)){x=B.w.j(0.4)
u=A.ab(B.a2,1)
t=A.p(16)
h.push(A.q(j,A.w(A.a([A.al(H.oM,B.a8.j(0.4),j,j,j,24),B.N,D.e7X],v),B.j,j,B.d,B.e,0,B.i),B.h,j,j,new A.u(x,j,u,t,j,j,B.k),j,j,j,j,B.cj,j,j,1/0))}else for(x=J.aj(k.r);x.q();){u=x.gC(x)
q=new A.ar(B.a2,1,B.A,-1)
t=new A.ao(12,12)
s=u.d
r=k.btz(s)
p=u.w
if(p==null)p=u.r
p=A.d(p==null?"Lembrete":p,j,1,B.v,j,j,D.SF,j,j,j)
o=u.ga8H()
n=u.c
m=k.bhV(u.x)
l=u.f
l=l>0?" \xb7 retry "+l:""
l=A.a([p,A.d(o+" \xb7 "+n+" \xb7 "+m+l,j,j,j,j,j,I.bu,j,j,j)],v)
if(s!=="sent"&&u.e!=null){u=u.e
u.toString
l.push(new A.B(Ah.kN,A.d(u,j,j,j,j,j,D.e1Z,j,j,j),j))}h.push(new A.B(B.bY,A.q(j,new A.aV(B.G,B.d,B.e,B.n,j,B.i,j,0,A.a([new A.B(Ae.iK,r,j),B.Q,new A.aN(1,B.P,A.w(l,B.n,j,B.d,B.e,0,B.i),j)],v),j),B.h,j,j,new A.u(B.w,j,new A.bi(q,q,q,q),new A.az(t,t,t,t),j,j,B.k),j,j,j,j,B.b5,j,j,j),j))}return E.H5(j,!1,j,B.o,w,j,h,j,"Prefer\xeancias de lembretes")}}
var z=a.updateTypes(["a9<~>()","A(tP)","t(tP,tP)","R5(E)"])
C.b4l.prototype={
$1(d){return A.n(d)},
$S:23}
C.b4m.prototype={
$1(d){return B.c.aT(D.a7z,new C.b4k(d))},
$S:1}
C.b4k.prototype={
$1(d){return d.a===this.a},
$S:326}
C.bh2.prototype={
$1(d){return typeof d=="number"?B.l.a9(d):A.bg(A.n(d),null)},
$S:1449}
C.bh3.prototype={
$1(d){return d>=0&&d<=6},
$S:45}
C.bh4.prototype={
$1(d){return A.n(d)},
$S:23}
C.bbA.prototype={
$2(d,e){var x,w=e.at
if(w==null)w=A.e3(0,1,1,0,0,0)
x=d.at
return w.ag(0,x==null?A.e3(0,1,1,0,0,0):x)},
$S:z+2}
C.bgc.prototype={
$0(){var x=this.a
return x.d.$1(!x.c)},
$S:0}
C.cT7.prototype={
$0(){var x,w=this.b
if(w!=null){x=this.a
x.r=x.f=w}this.a.w=!1},
$S:0}
C.cT8.prototype={
$0(){return this.a.w=!1},
$S:0}
C.cT9.prototype={
$0(){return this.a.x=!0},
$S:0}
C.cTa.prototype={
$0(){var x=this.b
x.r=x.f=x.f.akj(this.a.a)},
$S:0}
C.cTb.prototype={
$0(){return this.a.x=!1},
$S:0}
C.cTg.prototype={
$1(d){var x=this.a
return x.l(new C.cTf(x,d))},
$S:6}
C.cTf.prototype={
$0(){var x=this.a
return x.f=x.f.aMR(this.b)},
$S:0}
C.cTh.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t,s,r,q
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:s=v.a
r=s.f.d.split(":")
q=A.bg(B.c.gP(r),null)
if(q==null)q=20
if(r.length>1){u=A.bg(r[1],null)
if(u==null)u=0}else u=0
x=2
return A.b(F.La(v.b,new F.dZ(q,u)),$async$$0)
case 2:t=e
if(t!=null&&s.c!=null)s.l(new C.cTe(s,t))
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:4}
C.cTe.prototype={
$0(){var x=this.a,w=this.b
return x.f=x.f.bRY(B.b.aR(B.m.n(w.a),2,"0")+":"+B.b.aR(B.m.n(w.b),2,"0"))},
$S:0}
C.cTi.prototype={
$0(){var x=this.b
return x.l(new C.cTd(this.a,x))},
$S:0}
C.cTd.prototype={
$0(){var x=this.b,w=A.G(x.f.c,y.N),v=this.a,u=B.c.k(w,v.a)
v=v.a
if(u)B.c.H(w,v)
else w.push(v)
x.f=x.f.bRU(w)},
$S:0}
C.cTj.prototype={
$0(){var x=this.b
return x.l(new C.cTc(this.a,x))},
$S:0}
C.cTc.prototype={
$0(){var x=this.b
return x.f=x.f.bS0(this.a.a)},
$S:0}
C.d_k.prototype={
$0(){var x=this.a
x.f=this.b
x.w=!1},
$S:0}
C.d_l.prototype={
$0(){return this.a.w=!1},
$S:0}
C.d_s.prototype={
$1(d){var x=this.a.x
if(x==="reading")return d.c!=null
if(x==="time")return d.c==null
return!0},
$S:z+1}
C.d_i.prototype={
$1(d){var x=this.a
return new C.R5(x.grP(),x.gFA(),this.b,null)},
$S:z+3}
C.d_j.prototype={
$0(){var x,w,v,u,t=this.a,s=A.a([],y.s)
for(w=J.aj(t.f),v=this.b.a;w.q();){x=w.gC(w)
u=x.a==v?x.aMS(!x.b):x
J.bc(s,u)}t.f=s},
$S:0}
C.d_r.prototype={
$0(){var x=this.a,w=J.cm(x.f,new C.d_q(this.b))
w=A.G(w,w.$ti.i("M.E"))
return x.f=w},
$S:0}
C.d_q.prototype={
$1(d){return d.a!=this.a.a},
$S:z+1}
C.d_n.prototype={
$0(){return this.a.Px(this.b)},
$S:0}
C.d_m.prototype={
$3(d,e,f){var x=null
return A.q(x,D.a2r,B.h,B.aH,x,x,x,x,x,x,x,x,x,x)},
$S:42}
C.d_o.prototype={
$0(){return this.a.H5(this.b)},
$S:0}
C.d_p.prototype={
$1(d){return this.a.H3(this.b)},
$S:6}
C.d_h.prototype={
$0(){var x=this.a
return x.l(new C.d_g(x,this.b))},
$S:0}
C.d_g.prototype={
$0(){return this.a.x=this.b},
$S:0}
C.d_x.prototype={
$0(){return this.a.bvF()},
$S:0}
C.d_y.prototype={
$0(){var x=this.a,w=A.bs(new C.d_w(x),null,y.z)
return A.ai(x,!1).aq(w)},
$S:0}
C.d_w.prototype={
$1(d){var x=this.a
return new A.xW(new C.d_u(x),new C.d_v(x),A.So(x,null),null)},
$S:230}
C.d_u.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
C.d_v.prototype={
$2(d,e){var x=A.bs(new C.d_t(d,e),null,y.z)
return A.ai(this.a,!1).aq(x)},
$S:36}
C.d_t.prototype={
$1(d){return new A.uf(this.a,this.b,null,null,null)},
$S:104}
C.c5S.prototype={
$0(){return this.a.x=!0},
$S:0}
C.c5T.prototype={
$0(){return this.a.x=!1},
$S:0}
C.c5P.prototype={
$0(){var x=this.a
return x.l(new C.c5O(x))},
$S:0}
C.c5O.prototype={
$0(){return this.a.d="main"},
$S:0}
C.c5R.prototype={
$0(){var x=this.a
return x.l(new C.c5Q(x))},
$S:0}
C.c5Q.prototype={
$0(){return this.a.d="main"},
$S:0}
C.c68.prototype={
$0(){A.ai(this.a,!1).aG(!1)
return null},
$S:0}
C.c60.prototype={
$0(){var x=this.a
return x.l(new C.c6_(x))},
$S:0}
C.c6_.prototype={
$0(){return this.a.d="horario"},
$S:0}
C.c61.prototype={
$0(){var x=this.a
return x.l(new C.c5Z(x))},
$S:0}
C.c5Z.prototype={
$0(){return this.a.d="repetir"},
$S:0}
C.c62.prototype={
$0(){var x=this.a
return x.l(new C.c5Y(x))},
$S:0}
C.c5Y.prototype={
$0(){return this.a.d="mensagem"},
$S:0}
C.c5V.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t,s
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:t=v.a
s=t.c
s.toString
x=2
return A.b(F.La(s,v.b),$async$$0)
case 2:u=e
if(u!=null&&t.c!=null)t.l(new C.c5U(t,u))
return A.j(null,w)}})
return A.k($async$$0,w)},
$S:4}
C.c5U.prototype={
$0(){var x=this.b
return this.a.e=B.b.aR(B.m.n(x.a),2,"0")+":"+B.b.aR(B.m.n(x.b),2,"0")},
$S:0}
C.c66.prototype={
$0(){var x=this.b
return x.l(new C.c65(this.a,x))},
$S:0}
C.c65.prototype={
$0(){var x=this.b,w=x.f=this.a.a
if(w!=="custom")x.r=C.dWS(w)},
$S:0}
C.c67.prototype={
$0(){var x=this.b
return x.l(new C.c64(this.a,x))},
$S:0}
C.c64.prototype={
$0(){var x,w,v=this.b,u=this.a
if(B.c.k(v.gxB(),u.a)){x=v.gxB()
w=A.a0(x).i("Y<1>")
u=A.G(new A.Y(x,new C.c63(u),w),w.i("M.E"))}else{x=A.G(v.gxB(),y.r)
x.push(u.a)
u=x}v.r=u},
$S:0}
C.c63.prototype={
$1(d){return d!==this.a.a},
$S:45}
C.c5X.prototype={
$1(d){return this.a.l(new C.c5W())},
$S:2}
C.c5W.prototype={
$0(){},
$S:0}
C.d5U.prototype={
$0(){var x=this.a,w=this.b,v=J.R(w)
x.e=y.e.a(v.h(w,0))
x.gZU().scZ(0,x.e.a)
x.r=y.w.a(v.h(w,1))
x.w=!1},
$S:0}
C.d5V.prototype={
$0(){return this.a.w=!1},
$S:0}
C.d5W.prototype={
$0(){return this.a.x=!0},
$S:0}
C.d5X.prototype={
$0(){return this.a.x=!1},
$S:0}
C.d61.prototype={
$0(){var x=0,w=A.l(y.H),v=this,u,t
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,w)
for(;;)switch(x){case 0:x=2
return A.b(F.La(v.b,v.c),$async$$0)
case 2:t=e
if(t!=null&&v.a.c!=null){u=v.a
u.l(new C.d60(u,t))}return A.j(null,w)}})
return A.k($async$$0,w)},
$S:4}
C.d60.prototype={
$0(){var x=this.a,w=this.b
return x.e=x.e.bRT(B.b.aR(B.m.n(w.a),2,"0")+":"+B.b.aR(B.m.n(w.b),2,"0"))},
$S:0}
C.d62.prototype={
$1(d){var x=this.a
return x.l(new C.d6_(x,d))},
$S:6}
C.d6_.prototype={
$0(){var x=this.a
return x.e=x.e.bS2(this.b)},
$S:0}
C.d63.prototype={
$1(d){var x=this.a
return x.l(new C.d5Z(x,d))},
$S:6}
C.d5Z.prototype={
$0(){var x=this.a
return x.e=x.e.bRZ(this.b)},
$S:0}
C.d64.prototype={
$1(d){var x=this.a
return x.l(new C.d5Y(x,d))},
$S:6}
C.d5Y.prototype={
$0(){var x=this.a
return x.e=x.e.bRW(this.b)},
$S:0};(function installTearOffs(){var x=a._instance_0u
x(C.akr.prototype,"gPy","ko",0)
var w
x(w=C.afl.prototype,"gPy","ko",0)
x(w,"gbvH","H4",0)
x(C.akU.prototype,"gPy","ko",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.P,[C.U4,C.tP,C.WP,C.a4W,C.a60,C.aYt])
x(A.bV,[C.b4l,C.b4m,C.b4k,C.bh2,C.bh3,C.bh4,C.cTg,C.d_s,C.d_i,C.d_q,C.d_m,C.d_p,C.d_w,C.d_t,C.c63,C.c5X,C.d62,C.d63,C.d64])
x(A.cG,[C.bbA,C.d_v])
w(C.Vp,A.a2)
x(A.cg,[C.bgc,C.cT7,C.cT8,C.cT9,C.cTa,C.cTb,C.cTf,C.cTh,C.cTe,C.cTi,C.cTd,C.cTj,C.cTc,C.d_k,C.d_l,C.d_j,C.d_r,C.d_n,C.d_o,C.d_h,C.d_g,C.d_x,C.d_y,C.d_u,C.c5S,C.c5T,C.c5P,C.c5O,C.c5R,C.c5Q,C.c68,C.c60,C.c6_,C.c61,C.c5Z,C.c62,C.c5Y,C.c5V,C.c5U,C.c66,C.c65,C.c67,C.c64,C.c5W,C.d5U,C.d5V,C.d5W,C.d5X,C.d61,C.d60,C.d6_,C.d5Z,C.d5Y])
x(A.X,[C.J2,C.Jb,C.R5,C.Jp])
x(A.a6,[C.akr,C.aRB,C.afl,C.akU])
w(C.aM4,A.kr)})()
A.bH(b.typeUniverse,JSON.parse('{"R5":{"X":[],"m":[]},"Vp":{"a2":[],"m":[]},"J2":{"X":[],"m":[]},"akr":{"a6":["J2"]},"Jb":{"X":[],"m":[]},"aRB":{"a6":["Jb"]},"aM4":{"b3":[]},"afl":{"a6":["R5"]},"Jp":{"X":[],"m":[]},"akU":{"a6":["Jp"]}}'))
var y=(function rtii(){var x=A.H
return{J:x("r<dzL>"),Z:x("r<a4W>"),D:x("r<a9<P>>"),s:x("r<tP>"),v:x("r<f0>"),L:x("r<+(c,c)>"),S:x("r<c>"),p:x("r<m>"),t:x("r<t>"),w:x("L<a4W>"),T:x("L<tP>"),j:x("L<@>"),M:x("L<t>"),f:x("U<@,@>"),l:x("d7"),K:x("P"),e:x("WP"),N:x("c"),X:x("e_<t>"),q:x("f5"),y:x("A"),z:x("@"),r:x("t"),U:x("U4?"),u:x("c?"),I:x("t?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aJf=new A.bx(0,B.at,Aa.X4,B.M,4)
D.c8n=x([D.aJf],A.H("r<bx>"))
D.aGx=new A.u(B.f,null,null,null,D.c8n,null,B.ad)
D.Vh=new C.aYt()
D.cgL=x(["seg","ter","qua","qui","sex"],y.S)
D.aXM=new C.U4(null,!0,D.cgL,"20:00","geral")
D.YF=new A.hu(1,null,16,16,null,null)
D.b2H=new A.O(20,0,20,48)
D.e6n=new A.D("Ativar lembretes",null,B.iy,null,null,null,null,null,null,null,null)
D.eev=new A.D("Notifica\xe7\xe3o recorrente pra te lembrar de estudar.",null,I.bu,null,null,null,null,null,null,null,null)
D.clk=x([D.e6n,B.aK,D.eev],y.p)
D.aWh=new A.e8(B.C,B.d,B.e,B.n,null,B.i,null,0,D.clk,null)
D.b5D=new A.aN(1,B.P,D.aWh,null)
D.ed_=new A.D("Alarme no celular",null,B.dr,null,null,null,null,null,null,null,null)
D.e60=new A.D("Notifica\xe7\xe3o padr\xe3o ativada",null,S.fm,null,null,null,null,null,null,null,null)
D.c4Q=x([D.ed_,B.aK,D.e60],y.p)
D.aWw=new A.e8(B.C,B.d,B.e,B.n,null,B.i,null,0,D.c4Q,null)
D.b66=new A.aN(1,B.P,D.aWw,null)
D.a1e=new A.ag(62377,"MaterialIcons",!1)
D.bo4=new A.a3(A5.oP,16,B.an,null,null,null)
D.boQ=new A.a3(T.jt,20,B.eG,null,null,null)
D.bph=new A.a3(D.a1e,20,B.a8,null,null,null)
D.bqv=new A.a3(B.cN,20,B.a8,null,null,null)
D.brp=new A.a3(R.a0W,16,B.o,null,null,null)
D.a2r=new A.a3(B.b6,24,B.a8,null,null,null)
D.btQ=new A.a3(T.jt,14,B.o,null,null,null)
D.buG=new A.a3(H.oM,14,B.a8,null,null,null)
D.buT=new A.a3(B.oG,20,null,null,null,null)
D.bwi=new A.fT(null,null,null,null,null,null,null,null,null,null,null,"America/Sao_Paulo",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.bwt=new A.fT(null,null,null,null,null,null,null,null,null,null,null,"Ex: Preciso estudar Direito Penal...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
D.bww=new C.Vp(!0,null,!0,null)
D.a51=x([0,1,2,3,4,5,6],y.t)
D.cy9=x(["local"],y.S)
D.bV0=new C.tP(null,!0,null,null,null,null,"Rotina de leitura","20:00","America/Sao_Paulo","daily",D.a51,D.cy9,null,null)
D.bXw=x([0,6],y.t)
D.dvP=new A.V("daily","Todos os dias")
D.du6=new A.V("weekdays","Dias da semana")
D.drT=new A.V("weekends","Fins de semana")
D.dtn=new A.V("custom","Personalizado")
D.c36=x([D.dvP,D.du6,D.drT,D.dtn],y.L)
D.dvd=new A.V("seg","S")
D.dvm=new A.V("ter","T")
D.dv_=new A.V("qua","Q")
D.dv0=new A.V("qui","Q")
D.dvf=new A.V("sex","S")
D.dvb=new A.V("sab","S")
D.dtv=new A.V("dom","D")
D.a7z=x([D.dvd,D.dvm,D.dv_,D.dv0,D.dvf,D.dvb,D.dtv],y.L)
D.dpy=new A.V(0,"D")
D.dpP=new A.V(1,"S")
D.dpX=new A.V(2,"T")
D.dq4=new A.V(3,"Q")
D.dqd=new A.V(4,"Q")
D.dqf=new A.V(5,"S")
D.dqn=new A.V(6,"S")
D.cfU=x([D.dpy,D.dpP,D.dpX,D.dq4,D.dqd,D.dqf,D.dqn],A.H("r<+(t,c)>"))
D.cjj=x([1,2,3,4,5],y.t)
D.aaB=x([],y.Z)
D.aaI=x([],y.s)
D.cDr=x(["push"],y.S)
D.drY=new A.V("geral","Geral, motivacional")
D.duJ=new A.V("oab","Foco OAB")
D.dv3=new A.V("concurso","Foco Concurso")
D.cNT=x([D.drY,D.duJ,D.dv3],y.L)
D.ec7=new A.D("Lembretes locais s\xf3 funcionam no app instalado (Android/iOS).",null,An.S8,B.K,null,null,null,null,null,null,null)
D.dak=new A.B(Y.ZF,D.ec7,null)
D.bsD=new A.a3(Af.hL,28,null,null,null,null)
D.eaZ=new A.D("\xc1reas",null,A1.Aa,null,null,null,null,null,null,null,null)
D.cFo=x([D.bsD,B.al,D.eaZ],y.p)
D.aVX=new A.e8(B.C,B.d,B.e,B.j,null,B.i,null,0,D.cFo,null)
D.db_=new A.B(L.k6,D.aVX,null)
D.Qf=new C.WP("America/Sao_Paulo","09:00",!0,!1,!0)
D.boK=new A.a3(H.oM,16,B.o,null,null,null)
D.eb4=new A.D("Hor\xe1rio",null,B.iy,null,null,null,null,null,null,null,null)
D.c5U=x([D.boK,B.Q,D.eb4],y.p)
D.dCU=new A.aV(B.G,B.d,B.e,B.j,null,B.i,null,0,D.c5U,null)
D.dU0=new A.o(!0,null,null,null,null,null,15,B.aI,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWR=new A.o(!0,null,null,null,null,null,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dY3=new A.o(!0,null,null,null,null,null,48,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,N.NQ,null,null)
D.SF=new A.o(!0,null,null,null,null,null,14,B.aI,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1Z=new A.o(!0,B.bU,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e46=new A.D("Configure as op\xe7\xf5es do seu lembrete.",null,K.ha,null,null,null,null,null,null,null,null)
D.atS=new A.o(!0,null,null,"PlusJakartaSans",null,null,18,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e4P=new A.D("Sua conta",null,D.atS,null,null,null,null,null,null,null,null)
D.e5V=new A.D("Confirmar",null,U.nL,null,null,null,null,null,null,null,null)
D.e7l=new A.D("Detectado: America/Sao_Paulo",null,S.fm,null,null,null,null,null,null,null,null)
D.e7G=new A.D("Fuso hor\xe1rio",null,D.SF,null,null,null,null,null,null,null,null)
D.e7X=new A.D("Nenhum disparo registrado ainda.",null,K.ha,null,null,null,null,null,null,null,null)
D.ea3=new A.D("Ainda sem lembretes nesta categoria.",null,K.ha,null,null,null,null,null,null,null,null)
D.ebk=new A.D("Salvar",null,B.dr,null,null,null,null,null,null,null,null)
D.ecH=new A.D("Hor\xe1rio padr\xe3o",null,D.SF,null,null,null,null,null,null,null,null)
D.edw=new A.D("Salvar lembrete",null,B.lp,null,null,null,null,null,null,null,null)
D.eeK=new A.D("Dias da semana",null,B.iy,null,null,null,null,null,null,null,null)
D.egh=new A.D("\xdaltimos 50 envios de qualquer lembrete seu.",null,I.bu,null,null,null,null,null,null,null,null)
D.eh7=new A.D("Estilo da mensagem",null,B.iy,null,null,null,null,null,null,null,null)
D.ehU=new A.D("Salvar prefer\xeancias",null,null,null,null,null,null,null,null,null,null)
D.eio=new A.D("Hist\xf3rico de disparos",null,D.atS,null,null,null,null,null,null,null,null)})()};
(a=>{a["rKAx30XhjpKOEcFg1O74DyOI7MU="]=a.current})($__dart_deferred_initializers__);