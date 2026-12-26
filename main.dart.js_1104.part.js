((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={brx:function brx(){var _=this
_.d=0.004
_.e=1
_.f=0
_.r=!1
_.w=0},
dWx(d){return d?"Precisamos da sua c\xe2mera e microfone. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe C\xe2mera e Microfone em Permitir.":"Precisamos da permiss\xe3o do microfone para voc\xea conversar com o professor. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe Microfone em Permitir."},
dMy(d,e,f,g){return B.eRo(d,e,f,g)},
eRo(d,e,f,g){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$dMy=A.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:if(f.length===0||g.gpT()){w=1
break}t=4
n=$.b_().b
n===$&&A.f()
r=n
q=r.gaL().e.a
if(q==null){w=1
break}n=r.ax
n===$&&A.f()
m=x.N
l=A.a5(["Authorization","Bearer "+q.c],m,m)
w=7
return A.b(n.kd("me-explique-token",A.a5(["acao","uso","sessaoId",f,"uso",g.aE(),"duracaoSegundos",d,"motivo",e],m,x.K),l).aF(0,D.eV),$async$dMy)
case 7:t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.a0(j)
o=A.ak(j)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dMy,v)},
eOC(d){var w,v,u,t,s,r,q,p,o,n,m,l=d
if(x.L.b(l))l=D.aU.a6e(0,l,!0)
if(typeof l=="string")try{l=D.R.bu(0,l,null)}catch(u){return C.a0V}t=x.f
if(!t.b(l))return C.a0V
s=B.eyY(J.w(l,"usageMetadata"))
if(J.w(l,"setupComplete")!=null)return new B.O_(!0,C.z3,"","",!1,!1,!1,s,!1)
if(J.w(l,"goAway")!=null)return new B.O_(!1,C.z3,"","",!1,!1,!1,s,!0)
r=J.w(l,"serverContent")
if(!t.b(r))return new B.O_(!1,C.z3,"","",!1,!1,!1,s,!1)
w=A.a([],x.a)
q=J.P(r)
p=q.h(r,"modelTurn")
if(t.b(p)&&x.j.b(J.w(p,"parts")))for(o=J.aj(x.j.a(J.w(p,"parts")));o.t();){n=o.gC(o)
if(!t.b(n))continue
v=J.w(n,"inlineData")
m=!1
if(t.b(v))if(typeof J.w(v,"data")=="string"){m=J.w(v,"mimeType")
m=A.n(m==null?"":m)
m=A.dD(m,"audio",0)}if(m)try{J.bh(w,D.n0.bF(A.bf(J.w(v,"data"))))}catch(u){}}t=new B.dJs()
return new B.O_(!1,w,t.$1(q.h(r,"inputTranscription")),t.$1(q.h(r,"outputTranscription")),J.B(q.h(r,"interrupted"),!0),J.B(q.h(r,"turnComplete"),!0),J.B(q.h(r,"generationComplete"),!0),s,!1)},
efq(d){var w,v=new DataView(new ArrayBuffer(44)),u=new B.dOm(v)
u.$2(0,"RIFF")
w=d.length
v.setUint32(4,36+w,!0)
u.$2(8,"WAVE")
u.$2(12,"fmt ")
v.setUint32(16,16,!0)
v.setUint16(20,1,!0)
v.setUint16(22,1,!0)
v.setUint32(24,24e3,!0)
v.setUint32(28,48e3,!0)
v.setUint16(32,2,!0)
v.setUint16(34,16,!0)
u.$2(36,"data")
v.setUint32(40,w,!0)
u=A.G(J.ny(D.eo.gd4(v)),x.S)
D.c.v(u,d)
return new Uint8Array(A.jc(u))},
e78(d){var w=D.l4.x_()
return new B.aLu(d,null,null,w)},
e71(d){var w=A.pe(),v=B.e_I(C.ac9),u=$.x7()
return new B.c5I(d,w,v,new A.Cb(u),A.ds(null,x.H))},
ee6(){var w=$.dD1;(w==null?$.dD1=B.e71(new B.dMj()):w).amS()},
eM9(d,e,f,g,h,i){return new B.aD0(i,h,d,f,g,e,new B.brx(),new B.bvY(A.a([],x.a)),C.f3v)},
r4:function r4(d,e){this.a=d
this.b=e},
O_:function O_(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dJs:function dJs(){},
dOm:function dOm(d){this.a=d},
aLu:function aLu(d,e,f,g){var _=this
_.Q=d
_.r=null
_.c=e
_.d=f
_.a=g
_.b=null},
c5I:function c5I(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.z=_.y=_.x=_.w=_.r=_.f=!1},
c5N:function c5N(d){this.a=d},
c5O:function c5O(){},
c5Q:function c5Q(d){this.a=d},
c5P:function c5P(d){this.a=d},
c5R:function c5R(d){this.a=d},
c5L:function c5L(){},
c5M:function c5M(d){this.a=d},
c5J:function c5J(d,e){this.a=d
this.b=e},
c5K:function c5K(d){this.a=d},
c5S:function c5S(d){this.a=d},
c5T:function c5T(){},
dMj:function dMj(){},
aD0:function aD0(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.y=_.x=_.w=_.r=null
_.z=$
_.as=_.Q=!1
_.at=!0
_.ay=_.ax=!1
_.CW=_.ch=null
_.cx=j
_.cy=k
_.db=l
_.dx=null
_.fx=_.fr=_.dy=!1
_.go=_.fy=""
_.id=null},
bGA:function bGA(d){this.a=d},
bGv:function bGv(d){this.a=d},
bGu:function bGu(d,e){this.a=d
this.b=e},
bGw:function bGw(){},
bGx:function bGx(){},
bGy:function bGy(d){this.a=d},
bGz:function bGz(d){this.a=d},
dUl(d){var w,v,u,t,s,r,q,p=A.H(x.N,x.S)
if(!x.j.b(d))return p
for(w=J.aj(d),v=x.f;w.t();){u=w.gC(w)
if(!v.b(u))continue
t=J.P(u)
s=t.h(u,"modality")
r=D.b.q(A.n(s==null?"":s)).toUpperCase()
t=A.c7(t.h(u,"tokenCount"))
q=t==null?null:D.l.a8(t)
if(q==null)q=0
if(r.length===0||q<=0)continue
t=p.h(0,r)
p.m(0,r,(t==null?0:t)+q)}return p},
eyY(d){var w,v,u
if(!x.f.b(d))return null
w=new B.bT9(d)
v=J.P(d)
u=new B.aee(w.$1("promptTokenCount"),w.$1("cachedContentTokenCount"),w.$1("responseTokenCount"),w.$1("thoughtsTokenCount"),w.$1("totalTokenCount"),B.dUl(v.h(d,"promptTokensDetails")),B.dUl(v.h(d,"cacheTokensDetails")),B.dUl(v.h(d,"responseTokensDetails")))
return u.gpT()?null:u},
aee:function aee(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bT9:function bT9(d){this.a=d},
bTb:function bTb(){},
bTa:function bTa(){},
YV:function YV(d,e){this.a=d
this.b=e},
bvY:function bvY(d){var _=this
_.d=d
_.f=_.e=0
_.w=_.r=!1},
e62(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.R.bu(0,o,null)}catch(w){o=null}v=x.f
if(!v.b(o))throw A.y(C.ar5)
u=J.w(o,"token")
t=D.b.q(A.n(u==null?"":u))
u=J.w(o,"modelo")
if(u==null)u=J.w(o,"model")
s=D.b.q(A.n(u==null?"":u))
if(t.length===0||s.length===0)throw A.y(C.ar5)
r=J.w(o,"setup")
u=new B.bSn()
q=A.c7(J.w(o,"limiteSegundos"))
p=q==null?null:D.l.a8(q)
if(p==null)p=300
v=v.b(r)?A.bR(r,x.N,x.z):null
q=J.w(o,"sessaoId")
return new B.yW(t,v,D.b.q(A.n(q==null?"":q)),D.m.U(p,30,300),u.$2(J.w(o,"alertaCustoUsd"),0.1),u.$2(J.w(o,"tetoCustoUsd"),0.15))},
bwx(d){return new B.t_(d)},
kO:function kO(d,e,f){this.a=d
this.b=e
this.c=f},
yW:function yW(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
bSn:function bSn(){},
t_:function t_(d){this.a=d},
e_I(d){var w,v=A.blH(!1),u=A.dQ8()
u.ec(0,0,0)
w=D.l4.x_()
return new A.a6d(v,d,!0,u,w)},
aDX:function aDX(){},
aDW:function aDW(d,e,f){this.d=d
this.e=e
this.f=f},
em3(){var w=null,v=A.vY(w,x.d)
v=new B.asf(B.eyZ(),new B.bFD(v),w,w,w,w,w,w,w,w,A.cy(0,0,300,0,0))
v.b6U()
return v},
bUQ:function bUQ(){},
cCA:function cCA(){},
cCF:function cCF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cCB:function cCB(d,e){this.a=d
this.b=e},
cCC:function cCC(d){this.a=d},
cCD:function cCD(d){this.a=d},
cCE:function cCE(){},
cDQ:function cDQ(){},
cDR:function cDR(d){this.a=d},
cDT:function cDT(d){this.a=d},
cDS:function cDS(d){this.a=d},
asf:function asf(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=$
_.d=null
_.we$=f
_.a77$=g
_.Kt$=h
_.anx$=i
_.a76$=j
_.any$=k
_.anw$=l
_.c0t$=m
_.cch$=n},
b37:function b37(d){this.a=d},
b3c:function b3c(d,e){this.a=d
this.b=e},
b3d:function b3d(d){this.a=d},
b3b:function b3b(d){this.a=d},
b3a:function b3a(d,e){this.a=d
this.b=e},
b39:function b39(d){this.a=d},
b38:function b38(d){this.a=d},
aGQ:function aGQ(){},
aGR:function aGR(){},
aGS:function aGS(){},
bFD:function bFD(d){this.b=0
this.c=d},
eyZ(){var w,v,u,t=J.iw(16,x.S)
for(w=0;w<16;++w)t[w]=$.ehN().kf(256)
t[6]=t[6]&15|64
t[8]=t[8]&63|128
v=new A.ab(t,new B.bTe(),A.a2(t).i("ab<1,c>")).hR(0)
u=D.b.Z(v,0,8)+"-"+D.b.Z(v,8,12)+"-"+D.b.Z(v,12,16)+"-"+D.b.Z(v,16,20)+"-"+D.b.Z(v,20,32)
return u.charCodeAt(0)==0?u:u},
bTe:function bTe(){},
b1f:function b1f(d,e,f){this.d=d
this.e=e
this.f=f},
b1a:function b1a(d,e){this.a=d
this.b=e},
b29:function b29(d,e){this.a=d
this.b=e},
b28:function b28(d,e){this.a=d
this.b=e},
bku:function bku(){},
bkv:function bkv(){},
DH:function DH(d,e){this.a=d
this.b=e},
aAX:function aAX(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
_.as=p},
dPw(d,e){return B.emy(d,e)},
emy(d,e){var w=0,v=A.l(x.E),u,t,s,r,q,p,o
var $async$dPw=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(!d.wo("ws")&&!d.wo("wss"))throw A.y(A.he(d,"url","only ws: and wss: schemes are supported"))
t=b.G
s=t.WebSocket
r=d.n(0)
t=t.Array
t=new t()
q=new s(r,t)
q.binaryType="arraybuffer"
p=new B.Nd(q,A.r5(null,null,!1,x.W))
t=new A.aT($.b9,x.e)
o=new A.bC(t,x.V)
if(J.B(q.readyState,1))o.cM(0,p)
else if(J.B(q.readyState,2)||J.B(q.readyState,3))o.ia(new B.a0_("Unexpected WebSocket state: "+A.n(q.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.rd(q,"open",!1,x.C).gN(0).b3(new B.b4X(o,p),x.H)
s=x.C
r=x.H
new A.rd(q,"error",!1,s).gN(0).b3(new B.b4Y(o,p),r)
A.G1(q,"message",new B.b4Z(p),!1,x.o)
new A.rd(q,"close",!1,s).gN(0).b3(new B.b5_(o,p),r)
u=t
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dPw,v)},
Nd:function Nd(d,e){this.a=d
this.b=e},
b4X:function b4X(d,e){this.a=d
this.b=e},
b4Y:function b4Y(d,e){this.a=d
this.b=e},
b4Z:function b4Z(d){this.a=d},
b5_:function b5_(d,e){this.a=d
this.b=e},
dSN(){return new B.a_Z("Connection Closed")},
FR:function FR(){},
a_d:function a_d(d){this.a=d},
V_:function V_(d){this.a=d},
VF:function VF(d,e){this.a=d
this.b=e},
a0_:function a0_(d){this.a=d},
a_Z:function a_Z(d){this.a=d},
elH(d){var w=new B.b0T(new A.bC(new A.aT($.b9,x.D),x.h),A.e4n(!1,!0,x.X))
w.b6S(d)
return w},
b0T:function b0T(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.f=d
_.r=e
_.w=$},
b0X:function b0X(d){this.a=d},
b0U:function b0U(d){this.a=d},
b0V:function b0V(d){this.a=d},
b0W:function b0W(d,e){this.a=d
this.b=e},
b0Y:function b0Y(d){this.a=d},
aWu:function aWu(d,e){this.b=d
this.a=e}},C,E
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[122],B)
C=c[875]
E=c[202]
B.brx.prototype={
c8f(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.length,d=e/2|0
if(d===0)return a0
w=A.Ne(a0)
for(v=0,u=0;u<d;++u){t=w.getInt16(u*2,!0)/32768
v+=t*t}s=Math.sqrt(v/d)
r=f.d
q=Math.max(0.012,r*3.2)
p=Math.max(0.007,r*1.8)
if(s>=q){f.r=!0
f.w=0}else if(s<p){if(++f.w>=6)f.r=!1
f.d=D.l.U(r*0.97+s*0.03,0.0015,0.05)}else f.w=0
if(f.r&&s>0.001){o=D.l.U(0.16/s,0.35,8)
r=f.e
n=o>r?0.35:0.12
f.e=r+(o-r)*n}m=new Uint8Array(e)
l=A.Ne(m)
for(e=l.$flags|0,k=0,u=0;u<d;++u){r=u*2
j=w.getInt16(r,!0)/32768*f.e
i=Math.abs(j)
if(i>0.95)j=J.l1(j)*(0.95+0.050000000000000044*(1-Math.exp(-(i-0.95))))
k+=j*j
h=D.l.ab(D.l.U(j,-1,1)*32767)
e&2&&A.bM(l,7)
l.setInt16(r,h,!0)}g=D.l.U(Math.sqrt(k/d)/0.3,0,1)
e=f.f
e=g>e?g:e*0.72+g*0.28
f.f=e
$.GX().sB(0,e)
$.GW().sB(0,f.r)
return m},
aa6(){var w=this
w.d=0.004
w.e=1
w.f=0
w.r=!1
w.w=0
$.GX().sB(0,0)
$.GW().sB(0,!1)}}
B.r4.prototype={
R(){return"StatusProfessorLive."+this.b}}
B.O_.prototype={}
B.aLu.prototype={
aq7(d){var w=0,v=A.l(x.b),u,t=this,s
var $async$aq7=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=t.Q
u=new B.aDW(0,"audio/wav",A.dSl(D.bo.dW(s,0,s.length),x.L))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aq7,v)}}
B.c5I.prototype={
awg(d,e){var w=this
if(w.y||w.x)return
w.y=!0
w.a.$1("A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.")},
aGO(){var w=A.eTc(new B.c5N(this),new B.c5O(),null,null,x.x)
w.toString
return w},
amS(){var w=this
if(w.x||w.r||w.w)return
w.r=!0
w.e=w.e.b3(new B.c5Q(w),x.P).bU(new B.c5R(w))},
a9y(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$a9y=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.amS()
u=3
w=6
return A.b(s.b.hf(1),$async$a9y)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a0(o)
q=A.ak(o)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a9y,v)},
HP(){return this.bxG()},
bxG(){var w=0,v=A.l(x.X),u,t=this,s,r
var $async$HP=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r={}
r.a=null
s=x.H
w=3
return A.b(A.dQU(A.a([t.aGO().d_(new B.c5L(),new B.c5M(r),x.P),A.fK(D.i7,null,s)],x.O),s),$async$HP)
case 3:u=r.a
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$HP,v)},
C2(){var w=0,v=A.l(x.H),u=this,t,s
var $async$C2=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=!u.f?2:3
break
case 2:u.f=!0
w=4
return A.b(u.b.ase(u.c,!1),$async$C2)
case 4:case 3:t=u.b
s=t.k3
w=(s.e.b!==D.bg?s.gB(0):null).a.a===D.mE?5:6
break
case 5:s=t.y1
s=s.e.b!==D.bg?s.gB(0):null
s.toString
s=J.aq(s)
w=7
return A.b(t.AN(0,D.a_,Math.max(0,s-1)),$async$C2)
case 7:case 6:return A.j(null,v)}})
return A.k($async$C2,v)},
F6(){var w=0,v=A.l(x.y),u,t=2,s=[],r=this,q,p,o,n,m
var $async$F6=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.x){u=!1
w=1
break}if(!r.w){r.amS()
u=!0
w=1
break}t=4
w=7
return A.b(r.C2(),$async$F6)
case 7:r.y=!1
w=8
return A.b(r.HP(),$async$F6)
case 8:q=e
if(q!=null)throw A.y(q)
u=!0
w=1
break
t=2
w=6
break
case 4:t=3
m=s.pop()
p=A.a0(m)
o=A.ak(m)
r.awg(p,o)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$F6,v)},
a9h(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$a9h=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.z=!0
u=3
w=6
return A.b(s.b.dg(0),$async$a9h)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a0(o)
q=A.ak(o)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a9h,v)},
aan(){var w=0,v=A.l(x.H),u=this,t
var $async$aan=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.z=!1
w=(u.w?!u.x:t)?2:3
break
case 2:w=4
return A.b(u.F6(),$async$aan)
case 4:case 3:return A.j(null,v)}})
return A.k($async$aan,v)},
bTQ(d){var w
if(this.x||d.length===0)return
w=this.d
w.E(0,d)
if(w.gD(w)>=28800)this.azG()},
azG(){var w,v=this,u=v.d.aVQ()
if(u.length===0)return
v.w=!0
w=B.efq(u)
v.e=v.e.b3(new B.c5J(v,w),x.P).bU(new B.c5K(v))},
c36(){var w=this
w.d.a6(0)
w.e=w.e.b3(new B.c5S(w),x.P).bU(new B.c5T())},
lS(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$lS=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.x=!0
s.d.a6(0)
u=3
w=6
return A.b(s.b.aX(0),$async$lS)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a0(o)
q=A.ak(o)
w=5
break
case 2:w=1
break
case 5:w=7
return A.b(s.b.p(),$async$lS)
case 7:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$lS,v)}}
B.aD0.prototype={
gvE(){var w,v,u=this.z
if(u===$){w=this.f
v=$.dD1
if(v==null)v=B.e71(w)
$.dD1=null
v.a=w
this.z=v
u=v}return u},
zN(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$zN=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=s.d
n.$1(C.pG)
r=B.em3()
s.x=r
q=null
u=3
w=6
return A.b(r.c24(),$async$zN)
case 6:q=e
u=1
w=5
break
case 3:u=2
m=t.pop()
q=!1
w=5
break
case 2:w=1
break
case 5:if(!q)throw A.y(B.bwx(B.dWx(!s.b)))
w=7
return A.b(s.gvE().a9y(),$async$zN)
case 7:s.dx=new A.aK(Date.now(),0,!1)
w=8
return A.b(s.Ow(),$async$zN)
case 8:s.yL()
o=s.c
if(o==null)o="Estou apontando a c\xe2mera agora. Diga em uma frase o que voc\xea est\xe1 vendo e comece a explicar se for material de estudo."
n.$1(C.jZ)
s.aQJ(o,!0)
s.ch=A.cx(D.D2,s.gbzP())
w=9
return A.b(s.a0V(r),$async$zN)
case 9:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$zN,v)},
Ow(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p
var $async$Ow=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:if(s.as)throw A.y(C.ds8)
u=3
w=6
return A.b(s.Ng("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained"),$async$Ow)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
r=A.a0(p)
w=7
return A.b(s.Hu(),$async$Ow)
case 7:if(s.as)throw p
throw A.y(B.bwx(r instanceof B.t_?r.a:y.a))
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Ow,v)},
aEu(){var w=this,v=w.ch
if(v!=null)v.T(0)
w.ch=null
if(!w.ax){w.cx.aa6()
w.cy.E7()}w.ax=!0},
gbnj(){var w=this.dx
if(w==null)return 0
return D.m.U(D.m.ah(new A.aK(Date.now(),0,!1).cX(w).a,1e6),0,3600)},
IO(d){var w=this.db
if(w.gpT())return
B.dMy(this.gbnj(),d,this.a.d,w)},
yL(){var w=this,v=w.CW
if(v!=null)v.T(0)
if(w.as||!w.Q)return
w.CW=A.cx(C.b0K,new B.bGA(w))},
bcc(d){var w,v,u=this
if(d==null)return
w=u.db.c4w(d)
u.db=w
v=w.gbZx()
if(!u.dy&&v>=u.a.f){u.dy=!0
u.IO("alerta_custo")}if(!u.fr&&v>=u.a.r){u.fr=!0
u.IO("teto_custo")
u.f.$1("Fechei esta conversa ao atingir o teto de custo da sess\xe3o. Toque em Falar agora para come\xe7ar outra.")
u.lc()
u.d.$1(C.rZ)}},
a_G(){var w,v
if(!this.Q||this.as)return
w=this.r
if(w!=null){v=x.N
w.giu().a.E(0,D.R.bh(A.a5(["realtimeInput",A.a5(["audioStreamEnd",!0],v,x.y)],v,x.z),null))}},
Ng(d){return this.ba4(d)},
ba4(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$Ng=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=u.a
p=u.r=B.elH(B.dPw(A.d6(d+"?access_token="+A.hH(2,q.a,D.aU,!1),0,null),null))
u.id=new A.bC(new A.aT($.b9,x.D),x.h)
t=p.r.b
t===$&&A.f()
t=t.b
t===$&&A.f()
u.w=new A.fE(t,A.N(t).i("fE<1>")).hb(u.gbca(),new B.bGu(u,p),new B.bGv(u))
w=2
return A.b(p.f.a.lq(0,D.eW,new B.bGw()),$async$Ng)
case 2:t=p.giu()
s=q.c
if(s==null)s=C.cTI
q=x.N
r=x.z
t.a.E(0,D.R.bh(A.a5(["setup",A.bR(s,q,r)],q,r),null))
w=3
return A.b(u.id.a.lq(0,D.eW,new B.bGx()),$async$Ng)
case 3:return A.j(null,v)}})
return A.k($async$Ng,v)},
aAT(d){var w=this.id
if(w!=null&&(w.a.a&30)===0)w.ia(new B.t_(d))},
bcb(d){var w,v,u,t,s,r,q,p=this,o=B.eOC(d)
p.bcc(o.w)
if(o.x){p.IO("go_away")
p.f.$1("O servi\xe7o de voz encerrou esta sess\xe3o. Toque em Falar agora para continuar.")
p.lc()
p.d.$1(C.rZ)
return}if(o.a){p.Q=!0
p.d.$1(C.kU)
w=p.id
if(w!=null&&(w.a.a&30)===0)w.dM(0)
return}for(v=o.b,u=v.length,t=p.d,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){r=v[s]
p.gvE().bTQ(r)
p.yL()
t.$1(C.jZ)}p.fy=p.fy+o.c
p.go=p.go+o.d
if(o.e){p.gvE().c36()
t.$1(C.kU)}v=o.f
if(v||o.r){u=p.gvE()
q=u.d
if(q.gby(q))u.azG()
u=D.b.q(p.fy)
if(u.length!==0){p.e.$1(new B.kO("aluno",E.ecd(u),0))
p.fy=""}u=D.b.q(p.go)
if(u.length!==0){p.e.$1(new B.kO("professor",u,0))
p.go=""}if(v){p.aEu()
p.IO("turno")
p.yL()
t.$1(C.kU)}}},
a0V(d){return this.bxF(d)},
bxF(d){var w=0,v=A.l(x.H),u=this
var $async$a0V=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(d.q_(C.dEW),$async$a0V)
case 2:u.y=f.ju(new B.bGy(u),new B.bGz(u))
return A.j(null,v)}})
return A.k($async$a0V,v)},
aQJ(d,e){var w,v,u,t=this
if(!t.Q||t.as||t.ay)return
w=t.r
if(w!=null){v=x.N
u=x.K
w.giu().a.E(0,D.R.bh(A.a5(["clientContent",A.a5(["turns",A.a([A.a5(["role","user","parts",A.a([A.a5(["text",d],v,v)],x.m)],v,u)],x.A),"turnComplete",!0],v,u)],v,x.z),null))}t.yL()
if(!e)t.d.$1(C.jZ)},
aQI(d){return this.aQJ(d,!1)},
aQH(d,e){var w,v,u=this
if(!u.Q||u.as||u.ay||d.length===0)return
w=u.r
if(w!=null){v=x.N
w.giu().a.E(0,D.R.bh(A.a5(["realtimeInput",A.a5(["video",A.a5(["data",D.lW.gjN().bF(d),"mimeType",e],v,v)],v,x.G)],v,x.z),null))}u.yL()},
c_X(d){return this.aQH(d,"image/jpeg")},
aNJ(){var w=this,v=w.at
w.at=!v
if(v){if(w.cy.E7())w.a_G()
$.GX().sB(0,0)
$.GW().sB(0,!1)}else{w.cx.aa6()
w.cy.E7()
w.yL()}return w.at},
TN(d){return this.bZM(d)},
bZM(d){var w=0,v=A.l(x.H),u=this
var $async$TN=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:u.ay=d
w=d?2:4
break
case 2:if(u.cy.E7())u.a_G()
$.GX().sB(0,0)
$.GW().sB(0,!1)
w=5
return A.b(u.gvE().a9h(),$async$TN)
case 5:w=3
break
case 4:u.cx.aa6()
u.cy.E7()
u.yL()
w=6
return A.b(u.gvE().aan(),$async$TN)
case 6:case 3:return A.j(null,v)}})
return A.k($async$TN,v)},
Hu(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$Hu=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:o=s.w
o=o==null?null:o.T(0)
w=2
return A.b(x.x.b(o)?o:A.dc(o,x.H),$async$Hu)
case 2:s.w=null
u=4
o=s.r
o=o==null?null:o.giu().aI(0)
w=7
return A.b(x._.b(o)?o:A.dc(o,x.z),$async$Hu)
case 7:u=1
w=6
break
case 4:u=3
n=t.pop()
r=A.a0(n)
q=A.ak(n)
w=6
break
case 3:w=1
break
case 6:s.r=null
return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Hu,v)},
lc(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$lc=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.as){w=1
break}o=r.cy
if(o.E7())r.a_G()
if(!r.fx){r.fx=!0
r.IO(r.fr?"teto_custo":"encerrada")}r.as=!0
r.cx.aa6()
o.E7()
r.Q=!1
o=r.ch
if(o!=null)o.T(0)
r.ch=null
o=r.CW
if(o!=null)o.T(0)
r.CW=null
o=r.y
o=o==null?null:o.T(0)
n=x.H
m=x.x
w=3
return A.b(m.b(o)?o:A.dc(o,n),$async$lc)
case 3:r.y=null
t=5
o=r.x
o=o==null?null:o.aX(0)
w=8
return A.b(x.B.b(o)?o:A.dc(o,x.T),$async$lc)
case 8:t=2
w=7
break
case 5:t=4
k=s.pop()
q=A.a0(k)
p=A.ak(k)
w=7
break
case 4:w=2
break
case 7:o=r.x
o=o==null?null:o.p()
w=9
return A.b(m.b(o)?o:A.dc(o,n),$async$lc)
case 9:r.x=null
w=10
return A.b(r.gvE().lS(),$async$lc)
case 10:w=11
return A.b(r.Hu(),$async$lc)
case 11:r.d.$1(C.Aa)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$lc,v)}}
B.aee.prototype={
gpT(){return this.e<=0&&this.a<=0&&this.c<=0},
c4w(d){var w=this,v=new B.bTb(),u=new B.bTa()
return new B.aee(u.$2(w.a,d.a),u.$2(w.b,d.b),u.$2(w.c,d.c),u.$2(w.d,d.d),u.$2(w.e,d.e),v.$2(w.f,d.f),v.$2(w.r,d.r),v.$2(w.w,d.w))},
gbZx(){var w,v,u,t,s,r,q,p,o=this,n=o.f,m=A.cl(n.gbX(n),x.N),l=o.r
m.v(0,l.gbX(l))
if(m.a===0){n=o.a
m=o.b
w=0+(n>m?n-m:0)*3/1e6+m*0.15/1e6}else for(m=A.dd(m,m.r,A.N(m).c),v=m.$ti.c,w=0;m.t();){u=m.d
if(u==null)u=v.a(u)
t=n.h(0,u)
if(t==null)t=0
s=l.h(0,u)
if(s==null)s=0
r=t>s?t-s:0
q=C.cVn.h(0,u)
if(q==null)q=0.75
u=C.cVo.h(0,u)
if(u==null)u=0.0375
w=w+r*q/1e6+s*u/1e6}n=o.w
if(n.gad(n)){n=o.c
w+=n*12/1e6}else{for(n=n.gbW(n),n=n.gS(n),p=0;n.t();){m=n.gC(n)
l=m.b
p+=l
m=C.cVp.h(0,m.a)
w+=l*(m==null?4.5:m)/1e6}n=o.c
if(n>p)w+=(n-p)*4.5/1e6}m=o.d
return m>0&&o.e>=o.a+n+m?w+m*4.5/1e6:w},
aE(){var w,v,u,t,s,r=this,q=x.A,p=A.a([],q)
for(w=r.f,w=w.gbW(w),w=w.gS(w),v=x.N,u=x.K;w.t();){t=w.gC(w)
p.push(A.a5(["modality",t.a,"tokenCount",t.b],v,u))}w=A.a([],q)
for(t=r.r,t=t.gbW(t),t=t.gS(t);t.t();){s=t.gC(t)
w.push(A.a5(["modality",s.a,"tokenCount",s.b],v,u))}q=A.a([],q)
for(t=r.w,t=t.gbW(t),t=t.gS(t);t.t();){s=t.gC(t)
q.push(A.a5(["modality",s.a,"tokenCount",s.b],v,u))}return A.a5(["promptTokenCount",r.a,"cachedContentTokenCount",r.b,"responseTokenCount",r.c,"thoughtsTokenCount",r.d,"totalTokenCount",r.e,"promptTokensDetails",p,"cacheTokensDetails",w,"responseTokensDetails",q],v,x.z)}}
B.YV.prototype={}
B.bvY.prototype={
c8g(d,e){var w,v,u=this
if(d.length===0)return C.S9
if(u.r){if(e)u.f=5
else{w=u.f
if(w>0)u.f=w-1}v=A.a([d],x.a)
if(!e&&u.f===0){u.r=!1
u.e=0
D.c.a6(u.d)
if(u.w){u.w=!1
return new B.YV(v,!0)}}return new B.YV(v,!1)}w=u.d
w.push(d)
while(w.length>5)D.c.iF(w,0)
if(!e){u.e=0
while(w.length>3)D.c.iF(w,0)
return C.S9}if(++u.e<2)return C.S9
u.w=u.r=!0
u.f=5
v=A.G(w,x.p)
D.c.a6(w)
return new B.YV(v,!1)},
E7(){var w=this,v=w.w
w.w=w.r=!1
w.f=w.e=0
D.c.a6(w.d)
return v}}
B.kO.prototype={}
B.yW.prototype={}
B.t_.prototype={
n(d){return this.a},
$ibw:1}
B.aDX.prototype={
iM(){var w=0,v=A.l(x.H),u=this,t,s
var $async$iM=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.abY(),$async$iM)
case 2:w=3
return A.b(u.aq7(0),$async$iM)
case 3:t=e
w=u.r==null?4:5
break
case 4:w=6
return A.b(D.K1.pj(t.f).hR(0),$async$iM)
case 6:s=e
u.r=A.d6("data:"+t.e+";base64,"+s,0,null)
case 5:return A.j(null,v)}})
return A.k($async$iM,v)},
D7(){return new A.Yw(null,J.a1(this.r),null,this.a)}}
B.aDW.prototype={}
B.bUQ.prototype={
bO4(d,e){var w=this.anw$
if(w!=null)w.T(0)
return},
a_u(){var w=0,v=A.l(x.H),u=this,t
var $async$a_u=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.anw$
if(t!=null)t.T(0)
t=A.dc(null,x.z)
w=2
return A.b(t,$async$a_u)
case 2:u.c0t$=null
return A.j(null,v)}})
return A.k($async$a_u,v)}}
B.cCA.prototype={
bEi(d,e,f,g){var w,v=this,u=null
v.Kt$=new A.eZ(u,u,x.Y)
v.a76$=new A.eZ(u,u,x.U)
g.alf().fj(new B.cCF(v,d,e,f,g))
w=v.Kt$
w.toString
return new A.e3(w,A.N(w).i("e3<1>"))},
BM(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$BM=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=u.anx$
r=r==null?null:r.T(0)
t=x.H
s=x.x
w=2
return A.b(s.b(r)?r:A.dc(r,t),$async$BM)
case 2:u.anx$=null
r=u.any$
r=r==null?null:r.T(0)
w=3
return A.b(s.b(r)?r:A.dc(r,t),$async$BM)
case 3:u.any$=null
r=u.Kt$
r=r==null?null:r.aI(0)
t=x.z
s=x._
w=4
return A.b(s.b(r)?r:A.dc(r,t),$async$BM)
case 4:u.Kt$=null
r=u.a76$
r=r==null?null:r.aI(0)
w=5
return A.b(s.b(r)?r:A.dc(r,t),$async$BM)
case 5:u.a76$=null
return A.j(null,v)}})
return A.k($async$BM,v)}}
B.cDQ.prototype={
ajW(d){return this.bOe(d)},
bOe(d){var w=0,v=A.l(x.r),u,t=this,s
var $async$ajW=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(t.we$==null)t.we$=new A.eZ(null,null,x.l)
t.a77$=d.hb(new B.cDR(t),new B.cDS(t),new B.cDT(t))
s=t.we$
s.toString
u=new A.e3(s,A.N(s).i("e3<1>"))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$ajW,v)},
D3(){var w=0,v=A.l(x.H),u=this,t
var $async$D3=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.a77$
t=t==null?null:t.T(0)
w=2
return A.b(x.x.b(t)?t:A.dc(t,x.H),$async$D3)
case 2:u.a77$=null
t=u.we$
t=t==null?null:t.aI(0)
w=3
return A.b(x._.b(t)?t:A.dc(t,x.z),$async$D3)
case 3:u.we$=null
return A.j(null,v)}})
return A.k($async$D3,v)}}
B.asf.prototype={
b6U(){var w=new B.b37(this).$0()
this.c!==$&&A.c0()
this.c=w},
q_(d){var w=this
if(w.d==null)w.d=w.bEi($.CI(),w.a,w.gbs7(),w.b)
return w.qq(new B.b3c(w,d),x.r)},
aX(d){return this.qq(new B.b3d(this),x.T)},
u1(){return this.qq(new B.b3b(this),x.y)},
c24(){return this.qq(new B.b3a(this,!0),x.y)},
uy(){return this.qq(new B.b39(this),x.g)},
p(){return this.qq(new B.b38(this),x.H)},
bs8(d){var w,v=this
switch(d.a){case 0:case 2:w=v.anw$
if(w!=null)w.T(0)
break
case 1:v.bO4(v.gc3x(),v.gaXM())
break}},
qq(d,e){return this.bLd(d,e,e)},
bLd(d,e,f){var w=0,v=A.l(f),u,t=2,s=[],r=[],q=this,p,o
var $async$qq=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=q.c
o===$&&A.f()
w=3
return A.b(o,$async$qq)
case 3:o=q.b
w=4
return A.b(o.alf(),$async$qq)
case 4:t=5
w=8
return A.b(d.$0(),$async$qq)
case 8:p=h
u=p
r=[1]
w=6
break
r.push(7)
w=6
break
case 5:r=[2]
case 6:t=2
o.kk(0)
w=r.pop()
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$qq,v)}}
B.aGQ.prototype={}
B.aGR.prototype={}
B.aGS.prototype={}
B.bFD.prototype={
alf(){var w=new A.aT($.b9,x.k),v=new A.bC(w,x.c),u=this.b+1
if(u<=1){this.b=u
v.dM(0)}else this.c.iL(0,v)
return w},
kk(d){var w,v=this,u=v.b
if(u===0)throw A.y(A.aS("Unable to release semaphore."));--u
v.b=u
w=v.c
if(!w.gad(0)){v.b=u+1
w.ui().dM(0)}}}
B.b1f.prototype={}
B.b1a.prototype={
R(){return"AndroidAudioSource."+this.b}}
B.b29.prototype={
R(){return"AudioManagerMode."+this.b}}
B.b28.prototype={
R(){return"AudioInterruptionMode."+this.b}}
B.bku.prototype={
e8(){return A.a5(["categoryOptions",new A.ab(C.c7X,new B.bkv(),x.Q).a3(0,","),"allowHapticsAndSystemSoundsDuringRecording",!1],x.N,x.z)}}
B.DH.prototype={
R(){return"IosAudioCategoryOption."+this.b}}
B.aAX.prototype={
aPG(d,e,f,g,h,i){var w=this,v=i==null?w.c:i,u=h==null?w.d:h,t=e!=null?e.a:w.e,s=d==null?w.f:d,r=f==null?w.r:f,q=g==null?w.w:g
return new B.aAX(w.a,w.b,v,u,t,s,r,q,w.x,w.y,w.z,w.Q,w.as)},
bZ0(d,e,f,g,h){return this.aPG(d,null,e,f,g,h)},
bXc(d){var w=null
return this.aPG(w,d,w,w,w,w)},
e8(){var w=this,v=w.x,u=x.N,t=x.z
return A.a5(["encoder",w.a.b,"bitRate",w.b,"sampleRate",w.c,"numChannels",w.d,"device",null,"autoGain",w.f,"echoCancel",w.r,"noiseSuppress",w.w,"androidConfig",A.a5(["useLegacy",!1,"muteAudio",!1,"manageBluetooth",!0,"audioSource",v.d.b,"speakerphone",v.e,"audioManagerMode",v.f.b],u,t),"iosConfig",w.y.e8(),"audioInterruption",w.z.a,"audioRouteChange",w.Q.a,"streamBufferSize",w.as],u,t)},
n(d){var w=this
return"RecordConfig(\n  encoder: "+w.a.n(0)+",\n  bitRate: "+w.b+",\n  sampleRate: "+w.c+",\n  numChannels: "+w.d+",\n  device: "+A.n(w.e)+",\n  autoGain: "+w.f+",\n  echoCancel: "+w.r+",\n  noiseSuppress: "+w.w+",\n  audioInterruption: "+w.z.n(0)+",\n  audioRouteChange: "+w.Q.n(0)+",\n  streamBufferSize: "+w.as+",\n)"}}
B.Nd.prototype={
ayw(d,e){var w=this.b
if((w.b&4)!==0)return
w.E(0,new B.VF(d,e))
w.aI(0)},
asb(d){var w
if((this.b.b&4)!==0)throw A.y(B.dSN())
w=A.bI(d)
w.toString
this.a.send(w)},
pn(d,e,f){return this.bW8(0,e,f)},
bW8(d,e,f){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o
var $async$pn=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:o=u.b
if((o.b&4)!==0)throw A.y(B.dSN())
t=e!=null
s=!1
if(t)if(e!==1000)s=!(e>=3000&&e<=4999)
if(s)A.aF(A.d1("Invalid argument: "+A.n(e)+", close code must be 1000 or in the range 3000-4999",null))
s=f!=null
if(s&&D.d2.bF(f).length>123)A.aF(A.he(f,"reason","reason must be <= 123 bytes long when encoded as UTF-8"))
o.aI(0)
if(t){o=s
r=e
q=f}else{q=null
r=null
o=!1}if(o){p=t?q:f
if(p==null)p=A.bf(p)
u.a.close(r,p)}else{o=u.a
if(t)o.close(e)
else o.close()}return A.j(null,v)}})
return A.k($async$pn,v)},
$idSM:1}
B.FR.prototype={}
B.a_d.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.a_d&&e.a===this.a},
gG(d){return D.b.gG(this.a)}}
B.V_.prototype={
u(d,e){var w,v,u,t
if(e==null)return!1
if(e instanceof B.V_&&e.a.length===this.a.length){for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(u[t]!==w[t])return!1
return!0}return!1},
gG(d){return A.h_(this.a)},
n(d){return"BinaryDataReceived("+A.n(this.a)+")"}}
B.VF.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.VF&&e.a===this.a&&e.b===this.b},
gG(d){return A.h_([this.a,this.b])},
n(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.a0_.prototype={
n(d){var w=this.a
if(w.length===0)return"WebSocketException"
else return"WebSocketException: "+w},
$ibw:1}
B.a_Z.prototype={
n(d){var w=this.a
if(w.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+w}}
B.b0T.prototype={
gaOQ(){return this.b},
gaOR(){return this.c},
gaUX(d){return this.f.a},
gkn(d){var w=this.r.b
w===$&&A.f()
w=w.b
w===$&&A.f()
return new A.fE(w,A.N(w).i("fE<1>"))},
giu(){var w,v=this,u=v.w
if(u===$){w=v.r.b
w===$&&A.f()
w=w.a
w===$&&A.f()
u=v.w=new B.aWu(v,w)}return u},
b6S(d){d.d_(new B.b0X(this),new B.b0Y(this),x.P)}}
B.aWu.prototype={
pn(d,e,f){var w=this.b
w.d=e
w.e=f
return this.at3(0)},
aI(d){return this.pn(0,null,null)}}
var z=a.updateTypes(["~()","~(@)","a9<A>()","a9<xc>()","~(oL)","c(DH)","bH(dSM)","~(FR)","evI({instrucaoInicial:c?,onErro!~(c),onStatus!~(r4),onTranscricao!~(kO),somenteAudio!A,token!yW})"])
B.dJs.prototype={
$1(d){var w
if(x.f.b(d)){w=J.w(d,"text")
w=A.n(w==null?"":w)}else w=""
return w},
$S:103}
B.dOm.prototype={
$2(d,e){var w,v,u,t
for(w=e.length,v=this.a,u=v.$flags|0,t=0;t<w;++t){u&2&&A.bM(v,9)
v.setUint8(d+t,e.charCodeAt(t))}},
$S:1357}
B.c5N.prototype={
$0(){return this.a.b.e5(0)},
$S:2}
B.c5O.prototype={
$2(d,e){return null},
$S:30}
B.c5Q.prototype={
$1(d){var w=0,v=A.l(x.P),u,t=this,s,r
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=t.a
if(r.x||r.w){w=1
break}s=r.b
w=3
return A.b(s.hf(1),$async$$1)
case 3:w=4
return A.b(s.ase(B.e78(B.efq(new Uint8Array(4800))),!1),$async$$1)
case 4:r.f=!1
r.aGO().bU(new B.c5P(r))
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:254}
B.c5P.prototype={
$2(d,e){this.a.r=!1},
$S:21}
B.c5R.prototype={
$2(d,e){this.a.r=!1},
$S:21}
B.c5L.prototype={
$1(d){},
$S:25}
B.c5M.prototype={
$1(d){this.a.a=d},
$S:33}
B.c5J.prototype={
$1(d){var w=0,v=A.l(x.P),u,t=this,s,r,q
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=t.a
if(q.x){w=1
break}w=3
return A.b(q.c.E(0,B.e78(t.b)),$async$$1)
case 3:w=4
return A.b(q.C2(),$async$$1)
case 4:if(!q.z){s=q.b.k3
s=(s.e.b!==D.bg?s.gB(0):null).b}else s=!0
if(s){w=1
break}w=5
return A.b(q.HP(),$async$$1)
case 5:r=f
w=r!=null&&!q.x?6:7
break
case 6:q.f=!1
w=8
return A.b(q.C2(),$async$$1)
case 8:w=9
return A.b(q.HP(),$async$$1)
case 9:r=f
case 7:if(r!=null)throw A.y(r)
q.y=!1
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:254}
B.c5K.prototype={
$2(d,e){this.a.awg(d,e)},
$S:21}
B.c5S.prototype={
$1(d){var w=0,v=A.l(x.P),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.b.aX(0),$async$$1)
case 2:t.c=B.e_I(C.ac9)
t.w=t.f=!1
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:254}
B.c5T.prototype={
$1(d){},
$S:16}
B.dMj.prototype={
$1(d){},
$S:3}
B.bGA.prototype={
$0(){var w=this.a
if(w.as||!w.Q)return
w.IO("inatividade")
w.f.$1("Fechei a conversa depois de quase 2 minutos sem fala para n\xe3o gastar \xe0 toa. Toque em Falar agora para continuar.")
w.lc()
w.d.$1(C.rZ)},
$S:0}
B.bGv.prototype={
$1(d){var w=this.a
if(!w.Q)w.aAT(y.a)
else if(!w.as)w.f.$1("Conex\xe3o inst\xe1vel com o professor ao vivo.")},
$S:33}
B.bGu.prototype={
$0(){var w=this.b.c,v=w==null?null:D.b.q(w)
if(v==null)v=""
w=this.a
if(!w.Q){w.aAT(v.length!==0?"Sess\xe3o ao vivo recusada: "+v:y.a)
return}w.Q=!1
if(!w.as){if(v.length!==0)w.f.$1(v)
w.d.$1(C.rZ)}},
$S:0}
B.bGw.prototype={
$0(){return A.aF(C.ar4)},
$S:188}
B.bGx.prototype={
$0(){return A.aF(C.ar4)},
$S:188}
B.bGy.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this.a
if(!n.Q||!n.ax||!n.at||n.ay||n.as||d.length===0)return
w=n.cx
v=n.cy.c8g(w.c8f(d),w.r)
for(w=v.a,u=w.length,t=x.N,s=x.G,r=x.z,q=0;p=w.length,q<p;w.length===u||(0,A.I)(w),++q){o=w[q]
p=n.r
if(p!=null)p.giu().a.E(0,D.R.bh(A.a5(["realtimeInput",A.a5(["audio",A.a5(["data",D.lW.gjN().bF(o),"mimeType","audio/pcm;rate=16000"],t,t)],t,s)],t,r),null))}if(p!==0)n.yL()
if(v.b)n.a_G()},
$S:552}
B.bGz.prototype={
$1(d){var w=this.a
if(!w.as)w.f.$1("O microfone parou de responder. Encerre e tente de novo.")},
$S:33}
B.bT9.prototype={
$1(d){var w=A.c7(J.w(this.a,d))
w=w==null?null:D.l.a8(w)
return w==null?0:w},
$S:88}
B.bTb.prototype={
$2(d,e){var w,v,u,t,s=x.N,r=A.cl(d.gbX(d),s)
r.v(0,e.gbX(e))
s=A.H(s,x.S)
for(r=A.dd(r,r.r,A.N(r).c),w=r.$ti.c;r.t();){v=r.d
if(v==null)v=w.a(v)
u=d.h(0,v)
if(u==null)u=0
t=e.h(0,v)
if(u>(t==null?0:t)){u=d.h(0,v)
u.toString}else{u=e.h(0,v)
u.toString}s.m(0,v,u)}return s},
$S:1359}
B.bTa.prototype={
$2(d,e){return d>e?d:e},
$S:48}
B.bSn.prototype={
$2(d,e){var w=typeof d=="number"?d:A.uA(A.n(d))
return w!=null&&w>0?w:e},
$S:1360}
B.cCF.prototype={
$0(){var w,v,u,t=this
try{w=t.a
v=t.b
u=t.c
w.anx$=v.aU9(u).ju(new B.cCB(w,t.d),new B.cCC(w))
w.any$=v.aUa(u).ju(new B.cCD(w),new B.cCE())}finally{t.e.kk(0)}},
$S:12}
B.cCB.prototype={
$1(d){var w,v=this.a.Kt$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.bh(u,d)
this.b.$1(d)},
$S:465}
B.cCC.prototype={
$1(d){var w,v=this.a.Kt$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)u.j0(d)},
$S:16}
B.cCD.prototype={
$1(d){var w,v=this.a.a76$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.bh(u,d)},
$S:466}
B.cCE.prototype={
$1(d){},
$S:16}
B.cDR.prototype={
$1(d){var w,v,u=this.a.we$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.E(0,d)},
$S:552}
B.cDT.prototype={
$2(d,e){var w,v,u=this.a.we$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.eb(d,e)},
$S:21}
B.cDS.prototype={
$0(){var w=this.a,v=w.we$
w.a77$=w.we$=null
if(v!=null)v.aI(0)},
$S:0}
B.b37.prototype={
$0(){var w=0,v=A.l(x.P),u=1,t=[],s=[],r=this,q,p
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:q=r.a
p=q.b
w=2
return A.b(p.alf(),$async$$0)
case 2:u=3
w=6
return A.b($.CI().a60(0,q.a),$async$$0)
case 6:s.push(5)
w=4
break
case 3:s=[1]
case 4:u=1
p.kk(0)
w=s.pop()
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:27}
B.b3c.prototype={
$0(){var w=0,v=A.l(x.r),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(s.D3(),$async$$0)
case 3:r=s
w=4
return A.b($.CI().MM(s.a,t.b),$async$$0)
case 4:u=r.ajW(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:467}
B.b3d.prototype={
$0(){var w=0,v=A.l(x.T),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b($.CI().nL(0,s.a),$async$$0)
case 3:r=e
w=4
return A.b(s.D3(),$async$$0)
case 4:u=r
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:460}
B.b3b.prototype={
$0(){return $.CI().KO(this.a.a)},
$S:157}
B.b3a.prototype={
$0(){return $.CI().Uy(this.a.a,this.b)},
$S:157}
B.b39.prototype={
$0(){return $.CI().M4(this.a.a)},
$S:1361}
B.b38.prototype={
$0(){var w=0,v=A.l(x.H),u=1,t=[],s=[],r=this,q
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=2
q=r.a
w=5
return A.b(q.a_u(),$async$$0)
case 5:w=6
return A.b(q.D3(),$async$$0)
case 6:q=q.a
w=9
return A.b($.CI().KO(q),$async$$0)
case 9:w=e?7:8
break
case 7:w=10
return A.b($.CI().nL(0,q),$async$$0)
case 10:case 8:s.push(4)
w=3
break
case 2:s=[1]
case 3:u=1
q=r.a
w=11
return A.b(q.BM(),$async$$0)
case 11:w=12
return A.b($.CI().fn(q.a),$async$$0)
case 12:w=s.pop()
break
case 4:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:2}
B.bTe.prototype={
$1(d){return D.b.aN(D.m.mN(d,16),2,"0")},
$S:32}
B.bkv.prototype={
$1(d){return d.b},
$S:z+5}
B.b4X.prototype={
$1(d){this.a.cM(0,this.b)},
$S:13}
B.b4Y.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.ia(new B.a0_("Failed to connect WebSocket"))
else this.b.ayw(1006,"error")},
$S:13}
B.b4Z.prototype={
$1(d){var w,v,u=this.a.b
if((u.b&4)!==0)return
w=d.data
w.toString
v=A.ee()
if(typeof w==="string")v.b=new B.a_d(A.bf(w))
else if(typeof w==="object"&&A.i5(A.ic(w),"ArrayBuffer"))v.b=new B.V_(A.XF(x.i.a(w),0,null))
else throw A.y(A.aS("unexpected message type: "+J.b6(w).n(0)))
u.E(0,v.bj())},
$S:8}
B.b5_.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cM(0,this.b)
this.b.ayw(d.code,d.reason)},
$S:13}
B.b0X.prototype={
$1(d){var w=d.b,v=this.a
new A.fE(w,A.N(w).i("fE<1>")).cQ(new B.b0U(v))
w=v.r.a
w===$&&A.f()
w=w.b
w===$&&A.f()
new A.fE(w,A.N(w).i("fE<1>")).EI(new B.b0V(d),new B.b0W(v,d))
v.f.dM(0)},
$S:z+6}
B.b0U.prototype={
$1(d){var w,v,u,t,s,r=null
A:{w=d instanceof B.a_d
v=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.f()
w=w.a
w===$&&A.f()
w.E(0,v)
break A}w=d instanceof B.V_
u=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.f()
w=w.a
w===$&&A.f()
w.E(0,u)
break A}w=d instanceof B.VF
if(w){t=d.a
s=d.b}else{s=r
t=s}if(w){w=this.a
w.b=t
w.c=s
w=w.r.a
w===$&&A.f()
w=w.a
w===$&&A.f()
w.aI(0)}}},
$S:z+7}
B.b0V.prototype={
$1(d){var w,v,u,t,s,r,q
try{A:{w=d
v=null
s=typeof w=="string"
if(s)v=w
if(s){s=this.a
r=v
if((s.b.b&4)!==0)A.aF(B.dSN())
r=A.bI(r)
r.toString
s.a.send(r)
break A}u=null
s=x.p.b(w)
if(s)u=w
if(s){this.a.asb(u)
break A}t=null
s=x.L.b(w)
if(s)t=w
if(s){this.a.asb(new Uint8Array(A.jc(t)))
break A}s=A.bP("Cannot send "+J.b6(d).n(0))
throw A.y(s)}}catch(q){if(!(A.a0(q) instanceof B.a_Z))throw q}},
$S:20}
B.b0W.prototype={
$0(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
r=s.a
w=6
return A.b(s.b.pn(0,r.d,r.e),$async$$0)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
if(!(A.a0(p) instanceof B.a_Z))throw p
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:2}
B.b0Y.prototype={
$1(d){var w,v=d instanceof A.yV?d:new A.a_Y(J.a1(d)),u=this.a
u.f.ia(v)
u=u.r.a
u===$&&A.f()
w=u.a
w===$&&A.f()
w.j0(v)
u=u.a
u===$&&A.f()
u.aI(0)},
$S:33};(function installTearOffs(){var w=a.installStaticTearOff,v=a._instance_0u,u=a._instance_1u
w(B,"ee9",0,null,["$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token"],["eM9"],8,0)
var t
v(t=B.aD0.prototype,"gbzP","aEu",0)
u(t,"gbca","bcb",1)
v(t=B.asf.prototype,"gc3x","u1",2)
v(t,"gaXM","uy",3)
u(t,"gbs7","bs8",4)})();(function inheritance(){var w=a.mixin,v=a.inheritMany,u=a.inherit
v(A.Q,[B.brx,B.O_,B.c5I,B.aD0,B.aee,B.YV,B.bvY,B.kO,B.yW,B.t_,B.aDW,B.bUQ,B.cCA,B.cDQ,B.aGQ,B.bFD,B.b1f,B.bku,B.aAX,B.Nd,B.FR,B.a0_])
v(A.fg,[B.r4,B.b1a,B.b29,B.b28,B.DH])
v(A.bY,[B.dJs,B.c5Q,B.c5L,B.c5M,B.c5J,B.c5S,B.c5T,B.dMj,B.bGv,B.bGy,B.bGz,B.bT9,B.cCB,B.cCC,B.cCD,B.cCE,B.cDR,B.bTe,B.bkv,B.b4X,B.b4Y,B.b4Z,B.b5_,B.b0X,B.b0U,B.b0V,B.b0Y])
v(A.cK,[B.dOm,B.c5O,B.c5P,B.c5R,B.c5K,B.bTb,B.bTa,B.bSn,B.cDT])
u(B.aDX,A.k_)
u(B.aLu,B.aDX)
v(A.ck,[B.c5N,B.bGA,B.bGu,B.bGw,B.bGx,B.cCF,B.cDS,B.b37,B.b3c,B.b3d,B.b3b,B.b3a,B.b39,B.b38,B.b0W])
u(B.aGR,B.aGQ)
u(B.aGS,B.aGR)
u(B.asf,B.aGS)
v(B.FR,[B.a_d,B.V_,B.VF])
u(B.a_Z,B.a0_)
u(B.b0T,A.ad3)
u(B.aWu,A.NJ)
w(B.aGQ,B.bUQ)
w(B.aGR,B.cCA)
w(B.aGS,B.cDQ)})()
A.bF(b.typeUniverse,JSON.parse('{"aLu":{"k_":[],"lX":[]},"t_":{"bw":[]},"aDX":{"k_":[],"lX":[]},"Nd":{"dSM":[]},"a_d":{"FR":[]},"V_":{"FR":[]},"VF":{"FR":[]},"a0_":{"bw":[]},"a_Z":{"bw":[]},"aWu":{"hh":["@"]}}'))
var y={a:"N\xe3o foi poss\xedvel conectar ao professor ao vivo."}
var x=(function rtii(){var w=A.K
return{g:w("xc"),E:w("Nd"),d:w("A7<@>"),M:w("a3<c,Q>"),w:w("a3<c,c>"),J:w("a3<c,U>"),_:w("a9<@>"),B:w("a9<c?>"),x:w("a9<~>"),O:w("q<a9<~>>"),A:w("q<V<c,Q>>"),m:w("q<V<c,c>>"),s:w("q<c>"),a:w("q<ia>"),o:w("aQ"),j:w("L<@>"),L:w("L<o>"),G:w("V<c,c>"),f:w("V<@,@>"),Q:w("ab<DH,c>"),i:w("AU"),P:w("bH"),K:w("Q"),b:w("aDW"),r:w("c4<ia>"),N:w("c"),p:w("ia"),W:w("FR"),Y:w("eZ<oL>"),U:w("eZ<wi>"),l:w("eZ<ia>"),V:w("bC<Nd>"),c:w("bC<@>"),h:w("bC<~>"),C:w("rd<aQ>"),e:w("aT<Nd>"),k:w("aT<@>"),D:w("aT<~>"),y:w("A"),z:w("@"),S:w("o"),X:w("Q?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.alJ={text:0}
C.b0K=new A.b2(11e7)
C.z3=w([],x.a)
C.a0V=new B.O_(!1,C.z3,"","",!1,!1,!1,null,!1)
C.byU=new B.DH(3,"defaultToSpeaker")
C.byT=new B.DH(2,"allowBluetooth")
C.byV=new B.DH(5,"allowBluetoothA2DP")
C.c7X=w([C.byU,C.byT,C.byV],A.K("q<DH>"))
C.ac9=w([],A.K("q<lX>"))
C.d5d={model:0,generationConfig:1,systemInstruction:2,inputAudioTranscription:3,outputAudioTranscription:4,contextWindowCompression:5,realtimeInputConfig:6}
C.d7f={responseModalities:0,maxOutputTokens:1,thinkingConfig:2,speechConfig:3}
C.c5m=w(["AUDIO"],x.s)
C.d8k={thinkingLevel:0}
C.cZS=new A.a3(C.d8k,["MINIMAL"],x.w)
C.d7D={languageCode:0,voiceConfig:1}
C.d82={prebuiltVoiceConfig:0}
C.d8C={voiceName:0}
C.cZF=new A.a3(C.d8C,["Charon"],x.w)
C.cYr=new A.a3(C.d82,[C.cZF],A.K("a3<c,V<c,c>>"))
C.cTE=new A.a3(C.d7D,["pt-BR",C.cYr],x.M)
C.cVm=new A.a3(C.d7f,[C.c5m,1250,C.cZS,C.cTE],x.M)
C.d80={parts:0}
C.cUk=new A.a3(C.alJ,["Voc\xea \xe9 o Professor Jur\xeddico do Estudos Jur\xeddicos. Fale sempre em portugu\xeas do Brasil, com voz masculina, linguagem simples e direta. Responda normalmente em 20 a 40 segundos: ideia central, exemplo curto e uma pergunta ou fechamento. S\xf3 alongue se o aluno pedir. N\xe3o invente lei, artigo, s\xfamula ou julgado; se n\xe3o souber, diga que precisa conferir. Em imagem de estudo, diga o tema e explique o que est\xe1 vis\xedvel; se n\xe3o for estudo, pe\xe7a com bom humor para apontar para livro, slide, caderno ou tela."],x.w)
C.cde=w([C.cUk],x.m)
C.cSU=new A.a3(C.d80,[C.cde],A.K("a3<c,L<V<c,c>>>"))
C.d7E={languageCodes:0}
C.cOS=w(["pt-BR"],x.s)
C.ald=new A.a3(C.d7E,[C.cOS],A.K("a3<c,L<c>>"))
C.d8m={triggerTokens:0,slidingWindow:1}
C.d8i={targetTokens:0}
C.cYq=new A.a3(C.d8i,["5000"],x.w)
C.cYz=new A.a3(C.d8m,["10000",C.cYq],x.M)
C.d6v={automaticActivityDetection:0,activityHandling:1,turnCoverage:2}
C.d7B={disabled:0,startOfSpeechSensitivity:1,endOfSpeechSensitivity:2,prefixPaddingMs:3,silenceDurationMs:4}
C.cTP=new A.a3(C.d7B,[!1,"START_SENSITIVITY_HIGH","END_SENSITIVITY_LOW",200,800],x.M)
C.cZp=new A.a3(C.d6v,[C.cTP,"START_OF_ACTIVITY_INTERRUPTS","TURN_INCLUDES_ONLY_ACTIVITY"],x.M)
C.cTI=new A.a3(C.d5d,["models/gemini-live-1",C.cVm,C.cSU,C.ald,C.ald,C.cYz,C.cZp],A.K("a3<c,@>"))
C.Ri={TEXT:0,AUDIO:1,IMAGE:2,VIDEO:3,DOCUMENT:4}
C.cVn=new A.a3(C.Ri,[0.75,3,1,1,0.75],x.J)
C.cVo=new A.a3(C.Ri,[0.0375,0.15,0.05,0.05,0.0375],x.J)
C.cVp=new A.a3(C.Ri,[4.5,12,4.5,4.5,4.5],x.J)
C.Aa=new B.r4(0,"inativo")
C.pG=new B.r4(1,"conectando")
C.kU=new B.r4(2,"ouvindo")
C.jZ=new B.r4(3,"falando")
C.wl=new B.r4(4,"erro")
C.rZ=new B.r4(5,"encerrado")
C.ar4=new B.t_(y.a)
C.ar5=new B.t_("N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo.")
C.ds8=new B.t_("Sess\xe3o encerrada.")
C.aB8=new B.b1a(7,"voiceCommunication")
C.aE3=new B.b29(3,"modeInCommunication")
C.aBn=new B.b1f(C.aB8,!0,C.aE3)
C.aMi=new B.bku()
C.aDY=new B.b28(1,"pause")
C.dEW=new B.aAX(D.aDX,128e3,16e3,1,null,!0,!0,!0,C.aBn,C.aMi,C.aDY,D.VT,4096)
C.S9=new B.YV(C.z3,!1)
C.f3v=new B.aee(0,0,0,0,0,D.jS,D.jS,D.jS)})();(function staticFields(){$.dD1=null})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eZv","ehN",()=>A.e3t())})()};
(a=>{a["vRAPj5ApsDYF86M3rnjN4gY0UkE="]=a.current})($__dart_deferred_initializers__);