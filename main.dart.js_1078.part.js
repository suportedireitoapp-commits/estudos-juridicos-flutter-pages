((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={bri:function bri(){var _=this
_.d=0.004
_.e=1
_.f=0
_.r=!1
_.w=0},
dWi(d){return d?"Precisamos da sua c\xe2mera e microfone. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe C\xe2mera e Microfone em Permitir.":"Precisamos da permiss\xe3o do microfone para voc\xea conversar com o professor. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe Microfone em Permitir."},
dMj(d,e,f,g){return B.eQY(d,e,f,g)},
eQY(d,e,f,g){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$dMj=A.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:if(f.length===0||g.gpT()){w=1
break}t=4
n=$.b_().b
n===$&&A.f()
r=n
q=r.gaM().e.a
if(q==null){w=1
break}n=r.ax
n===$&&A.f()
m=x.N
l=A.a5(["Authorization","Bearer "+q.c],m,m)
w=7
return A.b(n.kc("me-explique-token",A.a5(["acao","uso","sessaoId",f,"uso",g.aE(),"duracaoSegundos",d,"motivo",e],m,x.K),l).aF(0,D.eY),$async$dMj)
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
return A.k($async$dMj,v)},
eOc(d){var w,v,u,t,s,r,q,p,o,n,m,l=d
if(x.L.b(l))l=D.aU.a6n(0,l,!0)
if(typeof l=="string")try{l=D.R.bu(0,l,null)}catch(u){return C.a0R}t=x.f
if(!t.b(l))return C.a0R
s=B.eyD(J.w(l,"usageMetadata"))
if(J.w(l,"setupComplete")!=null)return new B.NZ(!0,C.z_,"","",!1,!1,!1,s,!1)
if(J.w(l,"goAway")!=null)return new B.NZ(!1,C.z_,"","",!1,!1,!1,s,!0)
r=J.w(l,"serverContent")
if(!t.b(r))return new B.NZ(!1,C.z_,"","",!1,!1,!1,s,!1)
w=A.a([],x.a)
q=J.P(r)
p=q.h(r,"modelTurn")
if(t.b(p)&&x.j.b(J.w(p,"parts")))for(o=J.aj(x.j.a(J.w(p,"parts")));o.t();){n=o.gC(o)
if(!t.b(n))continue
v=J.w(n,"inlineData")
m=!1
if(t.b(v))if(typeof J.w(v,"data")=="string"){m=J.w(v,"mimeType")
m=A.n(m==null?"":m)
m=A.dp(m,"audio",0)}if(m)try{J.be(w,D.n_.bF(A.bf(J.w(v,"data"))))}catch(u){}}t=new B.dJd()
return new B.NZ(!1,w,t.$1(q.h(r,"inputTranscription")),t.$1(q.h(r,"outputTranscription")),J.A(q.h(r,"interrupted"),!0),J.A(q.h(r,"turnComplete"),!0),J.A(q.h(r,"generationComplete"),!0),s,!1)},
ef7(d){var w,v=new DataView(new ArrayBuffer(44)),u=new B.dO6(v)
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
u=A.G(J.nz(D.eq.gd4(v)),x.S)
D.c.v(u,d)
return new Uint8Array(A.jb(u))},
e6R(d){var w=D.l4.x_()
return new B.aLj(d,null,null,w)},
e6K(d){var w=A.pe(),v=B.e_t(C.ac9),u=$.x8()
return new B.c59(d,w,v,new A.Cc(u),A.du(null,x.H))},
edO(){var w=$.dCS;(w==null?$.dCS=B.e6K(new B.dM4()):w).amZ()},
eLL(d,e,f,g,h,i){return new B.aCP(i,h,d,f,g,e,new B.bri(),new B.bvK(A.a([],x.a)),C.f3R)},
r5:function r5(d,e){this.a=d
this.b=e},
NZ:function NZ(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dJd:function dJd(){},
dO6:function dO6(d){this.a=d},
aLj:function aLj(d,e,f,g){var _=this
_.Q=d
_.r=null
_.c=e
_.d=f
_.a=g
_.b=null},
c59:function c59(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.z=_.y=_.x=_.w=_.r=_.f=!1},
c5e:function c5e(d){this.a=d},
c5f:function c5f(){},
c5h:function c5h(d){this.a=d},
c5g:function c5g(d){this.a=d},
c5i:function c5i(d){this.a=d},
c5c:function c5c(){},
c5d:function c5d(d){this.a=d},
c5a:function c5a(d,e){this.a=d
this.b=e},
c5b:function c5b(d){this.a=d},
c5j:function c5j(d){this.a=d},
c5k:function c5k(){},
dM4:function dM4(){},
aCP:function aCP(d,e,f,g,h,i,j,k,l){var _=this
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
bG2:function bG2(d){this.a=d},
bFY:function bFY(d){this.a=d},
bFX:function bFX(d,e){this.a=d
this.b=e},
bFZ:function bFZ(){},
bG_:function bG_(){},
bG0:function bG0(d){this.a=d},
bG1:function bG1(d){this.a=d},
dU5(d){var w,v,u,t,s,r,q,p=A.H(x.N,x.S)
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
eyD(d){var w,v,u
if(!x.f.b(d))return null
w=new B.bTc(d)
v=J.P(d)
u=new B.ae8(w.$1("promptTokenCount"),w.$1("cachedContentTokenCount"),w.$1("responseTokenCount"),w.$1("thoughtsTokenCount"),w.$1("totalTokenCount"),B.dU5(v.h(d,"promptTokensDetails")),B.dU5(v.h(d,"cacheTokensDetails")),B.dU5(v.h(d,"responseTokensDetails")))
return u.gpT()?null:u},
ae8:function ae8(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bTc:function bTc(d){this.a=d},
bTe:function bTe(){},
bTd:function bTd(){},
YT:function YT(d,e){this.a=d
this.b=e},
bvK:function bvK(d){var _=this
_.d=d
_.f=_.e=0
_.w=_.r=!1},
e5O(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.R.bu(0,o,null)}catch(w){o=null}v=x.f
if(!v.b(o))throw A.y(C.ar7)
u=J.w(o,"token")
t=D.b.q(A.n(u==null?"":u))
u=J.w(o,"modelo")
if(u==null)u=J.w(o,"model")
s=D.b.q(A.n(u==null?"":u))
if(t.length===0||s.length===0)throw A.y(C.ar7)
r=J.w(o,"setup")
u=new B.bSq()
q=A.c7(J.w(o,"limiteSegundos"))
p=q==null?null:D.l.a8(q)
if(p==null)p=300
v=v.b(r)?A.bQ(r,x.N,x.z):null
q=J.w(o,"sessaoId")
return new B.yX(t,v,D.b.q(A.n(q==null?"":q)),D.m.U(p,30,300),u.$2(J.w(o,"alertaCustoUsd"),0.1),u.$2(J.w(o,"tetoCustoUsd"),0.15))},
bwj(d){return new B.rZ(d)},
kP:function kP(d,e,f){this.a=d
this.b=e
this.c=f},
yX:function yX(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
bSq:function bSq(){},
rZ:function rZ(d){this.a=d},
e_t(d){var w,v=A.bls(!1),u=A.dPU()
u.ec(0,0,0)
w=D.l4.x_()
return new A.a67(v,d,!0,u,w)},
aDL:function aDL(){},
aDK:function aDK(d,e,f){this.d=d
this.e=e
this.f=f},
elL(){var w=null,v=A.vZ(w,x.d)
v=new B.as6(B.eyE(),new B.bF5(v),w,w,w,w,w,w,w,w,A.cy(0,0,300,0,0))
v.b71()
return v},
bUT:function bUT(){},
cC8:function cC8(){},
cCd:function cCd(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cC9:function cC9(d,e){this.a=d
this.b=e},
cCa:function cCa(d){this.a=d},
cCb:function cCb(d){this.a=d},
cCc:function cCc(){},
cDo:function cDo(){},
cDp:function cDp(d){this.a=d},
cDr:function cDr(d){this.a=d},
cDq:function cDq(d){this.a=d},
as6:function as6(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=$
_.d=null
_.we$=f
_.a7d$=g
_.Kw$=h
_.anG$=i
_.a7c$=j
_.anH$=k
_.anF$=l
_.c0G$=m
_.ccu$=n},
b2S:function b2S(d){this.a=d},
b2X:function b2X(d,e){this.a=d
this.b=e},
b2Y:function b2Y(d){this.a=d},
b2W:function b2W(d){this.a=d},
b2V:function b2V(d,e){this.a=d
this.b=e},
b2U:function b2U(d){this.a=d},
b2T:function b2T(d){this.a=d},
aGD:function aGD(){},
aGE:function aGE(){},
aGF:function aGF(){},
bF5:function bF5(d){this.b=0
this.c=d},
eyE(){var w,v,u,t=J.iw(16,x.S)
for(w=0;w<16;++w)t[w]=$.ehu().ke(256)
t[6]=t[6]&15|64
t[8]=t[8]&63|128
v=new A.aa(t,new B.bTh(),A.a3(t).i("aa<1,c>")).hO(0)
u=D.b.Z(v,0,8)+"-"+D.b.Z(v,8,12)+"-"+D.b.Z(v,12,16)+"-"+D.b.Z(v,16,20)+"-"+D.b.Z(v,20,32)
return u.charCodeAt(0)==0?u:u},
bTh:function bTh(){},
b10:function b10(d,e,f){this.d=d
this.e=e
this.f=f},
b0W:function b0W(d,e){this.a=d
this.b=e},
b1U:function b1U(d,e){this.a=d
this.b=e},
b1T:function b1T(d,e){this.a=d
this.b=e},
bkf:function bkf(){},
bkg:function bkg(){},
DI:function DI(d,e){this.a=d
this.b=e},
aAL:function aAL(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
dPh(d,e){return B.emf(d,e)},
emf(d,e){var w=0,v=A.l(x.E),u,t,s,r,q,p,o
var $async$dPh=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(!d.wo("ws")&&!d.wo("wss"))throw A.y(A.he(d,"url","only ws: and wss: schemes are supported"))
t=b.G
s=t.WebSocket
r=d.n(0)
t=t.Array
t=new t()
q=new s(r,t)
q.binaryType="arraybuffer"
p=new B.Nd(q,A.r6(null,null,!1,x.W))
t=new A.aT($.b9,x.e)
o=new A.bC(t,x.V)
if(J.A(q.readyState,1))o.cL(0,p)
else if(J.A(q.readyState,2)||J.A(q.readyState,3))o.i9(new B.a_Z("Unexpected WebSocket state: "+A.n(q.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.re(q,"open",!1,x.C).gN(0).b3(new B.b4H(o,p),x.H)
s=x.C
r=x.H
new A.re(q,"error",!1,s).gN(0).b3(new B.b4I(o,p),r)
A.G3(q,"message",new B.b4J(p),!1,x.o)
new A.re(q,"close",!1,s).gN(0).b3(new B.b4K(o,p),r)
u=t
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dPh,v)},
Nd:function Nd(d,e){this.a=d
this.b=e},
b4H:function b4H(d,e){this.a=d
this.b=e},
b4I:function b4I(d,e){this.a=d
this.b=e},
b4J:function b4J(d){this.a=d},
b4K:function b4K(d,e){this.a=d
this.b=e},
dSz(){return new B.a_Y("Connection Closed")},
FT:function FT(){},
a_c:function a_c(d){this.a=d},
UY:function UY(d){this.a=d},
VD:function VD(d,e){this.a=d
this.b=e},
a_Z:function a_Z(d){this.a=d},
a_Y:function a_Y(d){this.a=d},
elo(d){var w=new B.b0G(new A.bC(new A.aT($.b9,x.D),x.h),A.e47(!1,!0,x.X))
w.b7_(d)
return w},
b0G:function b0G(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.f=d
_.r=e
_.w=$},
b0K:function b0K(d){this.a=d},
b0H:function b0H(d){this.a=d},
b0I:function b0I(d){this.a=d},
b0J:function b0J(d,e){this.a=d
this.b=e},
b0L:function b0L(d){this.a=d},
aWi:function aWi(d,e){this.b=d
this.a=e}},C,E
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[123],B)
C=c[869]
E=c[203]
B.bri.prototype={
c8s(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.length,d=e/2|0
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
if(i>0.95)j=J.l4(j)*(0.95+0.050000000000000044*(1-Math.exp(-(i-0.95))))
k+=j*j
h=D.l.ac(D.l.U(j,-1,1)*32767)
e&2&&A.bM(l,7)
l.setInt16(r,h,!0)}g=D.l.U(Math.sqrt(k/d)/0.3,0,1)
e=f.f
e=g>e?g:e*0.72+g*0.28
f.f=e
$.GZ().sB(0,e)
$.GY().sB(0,f.r)
return m},
aaa(){var w=this
w.d=0.004
w.e=1
w.f=0
w.r=!1
w.w=0
$.GZ().sB(0,0)
$.GY().sB(0,!1)}}
B.r5.prototype={
R(){return"StatusProfessorLive."+this.b}}
B.NZ.prototype={}
B.aLj.prototype={
aqg(d){var w=0,v=A.l(x.b),u,t=this,s
var $async$aqg=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=t.Q
u=new B.aDK(0,"audio/wav",A.dS7(D.bn.dW(s,0,s.length),x.L))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aqg,v)}}
B.c59.prototype={
awm(d,e){var w=this
if(w.y||w.x)return
w.y=!0
w.a.$1("A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.")},
aGT(){var w=A.eSM(new B.c5e(this),new B.c5f(),null,null,x.x)
w.toString
return w},
amZ(){var w=this
if(w.x||w.r||w.w)return
w.r=!0
w.e=w.e.b3(new B.c5h(w),x.P).bV(new B.c5i(w))},
a9C(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$a9C=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.amZ()
u=3
w=6
return A.b(s.b.hf(1),$async$a9C)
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
return A.k($async$a9C,v)},
HP(){return this.bxT()},
bxT(){var w=0,v=A.l(x.X),u,t=this,s,r
var $async$HP=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r={}
r.a=null
s=x.H
w=3
return A.b(A.dQF(A.a([t.aGT().cZ(new B.c5c(),new B.c5d(r),x.P),A.fK(D.i8,null,s)],x.O),s),$async$HP)
case 3:u=r.a
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$HP,v)},
C4(){var w=0,v=A.l(x.H),u=this,t,s
var $async$C4=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=!u.f?2:3
break
case 2:u.f=!0
w=4
return A.b(u.b.asn(u.c,!1),$async$C4)
case 4:case 3:t=u.b
s=t.k3
w=(s.e.b!==D.bg?s.gB(0):null).a.a===D.mE?5:6
break
case 5:s=t.y1
s=s.e.b!==D.bg?s.gB(0):null
s.toString
s=J.aq(s)
w=7
return A.b(t.AN(0,D.Z,Math.max(0,s-1)),$async$C4)
case 7:case 6:return A.j(null,v)}})
return A.k($async$C4,v)},
F7(){var w=0,v=A.l(x.y),u,t=2,s=[],r=this,q,p,o,n,m
var $async$F7=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.x){u=!1
w=1
break}if(!r.w){r.amZ()
u=!0
w=1
break}t=4
w=7
return A.b(r.C4(),$async$F7)
case 7:r.y=!1
w=8
return A.b(r.HP(),$async$F7)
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
r.awm(p,o)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$F7,v)},
a9l(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$a9l=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.z=!0
u=3
w=6
return A.b(s.b.dg(0),$async$a9l)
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
return A.k($async$a9l,v)},
aar(){var w=0,v=A.l(x.H),u=this,t
var $async$aar=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.z=!1
w=(u.w?!u.x:t)?2:3
break
case 2:w=4
return A.b(u.F7(),$async$aar)
case 4:case 3:return A.j(null,v)}})
return A.k($async$aar,v)},
bU3(d){var w
if(this.x||d.length===0)return
w=this.d
w.E(0,d)
if(w.gD(w)>=28800)this.azK()},
azK(){var w,v=this,u=v.d.aVX()
if(u.length===0)return
v.w=!0
w=B.ef7(u)
v.e=v.e.b3(new B.c5a(v,w),x.P).bV(new B.c5b(v))},
c3j(){var w=this
w.d.a6(0)
w.e=w.e.b3(new B.c5j(w),x.P).bV(new B.c5k())},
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
B.aCP.prototype={
gvE(){var w,v,u=this.z
if(u===$){w=this.f
v=$.dCS
if(v==null)v=B.e6K(w)
$.dCS=null
v.a=w
this.z=v
u=v}return u},
zN(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$zN=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=s.d
n.$1(C.pF)
r=B.elL()
s.x=r
q=null
u=3
w=6
return A.b(r.c2h(),$async$zN)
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
case 5:if(!q)throw A.y(B.bwj(B.dWi(!s.b)))
w=7
return A.b(s.gvE().a9C(),$async$zN)
case 7:s.dx=new A.aK(Date.now(),0,!1)
w=8
return A.b(s.OD(),$async$zN)
case 8:s.yN()
o=s.c
if(o==null)o="Estou apontando a c\xe2mera agora. Diga em uma frase o que voc\xea est\xe1 vendo e comece a explicar se for material de estudo."
n.$1(C.jX)
s.aQP(o,!0)
s.ch=A.cA(D.CY,s.gbA2())
w=9
return A.b(s.a15(r),$async$zN)
case 9:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$zN,v)},
OD(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p
var $async$OD=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:if(s.as)throw A.y(C.dsJ)
u=3
w=6
return A.b(s.Nk("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained"),$async$OD)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
r=A.a0(p)
w=7
return A.b(s.Hu(),$async$OD)
case 7:if(s.as)throw p
throw A.y(B.bwj(r instanceof B.rZ?r.a:y.a))
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$OD,v)},
aEA(){var w=this,v=w.ch
if(v!=null)v.T(0)
w.ch=null
if(!w.ax){w.cx.aaa()
w.cy.E8()}w.ax=!0},
gbnw(){var w=this.dx
if(w==null)return 0
return D.m.U(D.m.ah(new A.aK(Date.now(),0,!1).d0(w).a,1e6),0,3600)},
IP(d){var w=this.db
if(w.gpT())return
B.dMj(this.gbnw(),d,this.a.d,w)},
yN(){var w=this,v=w.CW
if(v!=null)v.T(0)
if(w.as||!w.Q)return
w.CW=A.cA(C.b1f,new B.bG2(w))},
bcp(d){var w,v,u=this
if(d==null)return
w=u.db.c4J(d)
u.db=w
v=w.gbZK()
if(!u.dy&&v>=u.a.f){u.dy=!0
u.IP("alerta_custo")}if(!u.fr&&v>=u.a.r){u.fr=!0
u.IP("teto_custo")
u.f.$1("Fechei esta conversa ao atingir o teto de custo da sess\xe3o. Toque em Falar agora para come\xe7ar outra.")
u.lc()
u.d.$1(C.rW)}},
a_Q(){var w,v
if(!this.Q||this.as)return
w=this.r
if(w!=null){v=x.N
w.git().a.E(0,D.R.bh(A.a5(["realtimeInput",A.a5(["audioStreamEnd",!0],v,x.y)],v,x.z),null))}},
Nk(d){return this.bag(d)},
bag(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$Nk=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=u.a
p=u.r=B.elo(B.dPh(A.d6(d+"?access_token="+A.hH(2,q.a,D.aU,!1),0,null),null))
u.id=new A.bC(new A.aT($.b9,x.D),x.h)
t=p.r.b
t===$&&A.f()
t=t.b
t===$&&A.f()
u.w=new A.fE(t,A.N(t).i("fE<1>")).hb(u.gbcn(),new B.bFX(u,p),new B.bFY(u))
w=2
return A.b(p.f.a.lq(0,D.eZ,new B.bFZ()),$async$Nk)
case 2:t=p.git()
s=q.c
if(s==null)s=C.cUm
q=x.N
r=x.z
t.a.E(0,D.R.bh(A.a5(["setup",A.bQ(s,q,r)],q,r),null))
w=3
return A.b(u.id.a.lq(0,D.eZ,new B.bG_()),$async$Nk)
case 3:return A.j(null,v)}})
return A.k($async$Nk,v)},
aAZ(d){var w=this.id
if(w!=null&&(w.a.a&30)===0)w.i9(new B.rZ(d))},
bco(d){var w,v,u,t,s,r,q,p=this,o=B.eOc(d)
p.bcp(o.w)
if(o.x){p.IP("go_away")
p.f.$1("O servi\xe7o de voz encerrou esta sess\xe3o. Toque em Falar agora para continuar.")
p.lc()
p.d.$1(C.rW)
return}if(o.a){p.Q=!0
p.d.$1(C.kU)
w=p.id
if(w!=null&&(w.a.a&30)===0)w.dM(0)
return}for(v=o.b,u=v.length,t=p.d,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){r=v[s]
p.gvE().bU3(r)
p.yN()
t.$1(C.jX)}p.fy=p.fy+o.c
p.go=p.go+o.d
if(o.e){p.gvE().c3j()
t.$1(C.kU)}v=o.f
if(v||o.r){u=p.gvE()
q=u.d
if(q.gbz(q))u.azK()
u=D.b.q(p.fy)
if(u.length!==0){p.e.$1(new B.kP("aluno",E.ebV(u),0))
p.fy=""}u=D.b.q(p.go)
if(u.length!==0){p.e.$1(new B.kP("professor",u,0))
p.go=""}if(v){p.aEA()
p.IP("turno")
p.yN()
t.$1(C.kU)}}},
a15(d){return this.bxS(d)},
bxS(d){var w=0,v=A.l(x.H),u=this
var $async$a15=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(d.q_(C.dFw),$async$a15)
case 2:u.y=f.ju(new B.bG0(u),new B.bG1(u))
return A.j(null,v)}})
return A.k($async$a15,v)},
aQP(d,e){var w,v,u,t=this
if(!t.Q||t.as||t.ay)return
w=t.r
if(w!=null){v=x.N
u=x.K
w.git().a.E(0,D.R.bh(A.a5(["clientContent",A.a5(["turns",A.a([A.a5(["role","user","parts",A.a([A.a5(["text",d],v,v)],x.m)],v,u)],x.A),"turnComplete",!0],v,u)],v,x.z),null))}t.yN()
if(!e)t.d.$1(C.jX)},
aQO(d){return this.aQP(d,!1)},
aQN(d,e){var w,v,u=this
if(!u.Q||u.as||u.ay||d.length===0)return
w=u.r
if(w!=null){v=x.N
w.git().a.E(0,D.R.bh(A.a5(["realtimeInput",A.a5(["video",A.a5(["data",D.lU.gjM().bF(d),"mimeType",e],v,v)],v,x.G)],v,x.z),null))}u.yN()},
c09(d){return this.aQN(d,"image/jpeg")},
aNP(){var w=this,v=w.at
w.at=!v
if(v){if(w.cy.E8())w.a_Q()
$.GZ().sB(0,0)
$.GY().sB(0,!1)}else{w.cx.aaa()
w.cy.E8()
w.yN()}return w.at},
TU(d){return this.bZZ(d)},
bZZ(d){var w=0,v=A.l(x.H),u=this
var $async$TU=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:u.ay=d
w=d?2:4
break
case 2:if(u.cy.E8())u.a_Q()
$.GZ().sB(0,0)
$.GY().sB(0,!1)
w=5
return A.b(u.gvE().a9l(),$async$TU)
case 5:w=3
break
case 4:u.cx.aaa()
u.cy.E8()
u.yN()
w=6
return A.b(u.gvE().aar(),$async$TU)
case 6:case 3:return A.j(null,v)}})
return A.k($async$TU,v)},
Hu(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$Hu=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:o=s.w
o=o==null?null:o.T(0)
w=2
return A.b(x.x.b(o)?o:A.db(o,x.H),$async$Hu)
case 2:s.w=null
u=4
o=s.r
o=o==null?null:o.git().aI(0)
w=7
return A.b(x._.b(o)?o:A.db(o,x.z),$async$Hu)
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
if(o.E8())r.a_Q()
if(!r.fx){r.fx=!0
r.IP(r.fr?"teto_custo":"encerrada")}r.as=!0
r.cx.aaa()
o.E8()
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
return A.b(m.b(o)?o:A.db(o,n),$async$lc)
case 3:r.y=null
t=5
o=r.x
o=o==null?null:o.aX(0)
w=8
return A.b(x.B.b(o)?o:A.db(o,x.T),$async$lc)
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
return A.b(m.b(o)?o:A.db(o,n),$async$lc)
case 9:r.x=null
w=10
return A.b(r.gvE().lS(),$async$lc)
case 10:w=11
return A.b(r.Hu(),$async$lc)
case 11:r.d.$1(C.A5)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$lc,v)}}
B.ae8.prototype={
gpT(){return this.e<=0&&this.a<=0&&this.c<=0},
c4J(d){var w=this,v=new B.bTe(),u=new B.bTd()
return new B.ae8(u.$2(w.a,d.a),u.$2(w.b,d.b),u.$2(w.c,d.c),u.$2(w.d,d.d),u.$2(w.e,d.e),v.$2(w.f,d.f),v.$2(w.r,d.r),v.$2(w.w,d.w))},
gbZK(){var w,v,u,t,s,r,q,p,o=this,n=o.f,m=A.cl(n.gbX(n),x.N),l=o.r
m.v(0,l.gbX(l))
if(m.a===0){n=o.a
m=o.b
w=0+(n>m?n-m:0)*3/1e6+m*0.15/1e6}else for(m=A.dc(m,m.r,A.N(m).c),v=m.$ti.c,w=0;m.t();){u=m.d
if(u==null)u=v.a(u)
t=n.h(0,u)
if(t==null)t=0
s=l.h(0,u)
if(s==null)s=0
r=t>s?t-s:0
q=C.cW1.h(0,u)
if(q==null)q=0.75
u=C.cW2.h(0,u)
if(u==null)u=0.0375
w=w+r*q/1e6+s*u/1e6}n=o.w
if(n.gad(n)){n=o.c
w+=n*12/1e6}else{for(n=n.gbW(n),n=n.gS(n),p=0;n.t();){m=n.gC(n)
l=m.b
p+=l
m=C.cW3.h(0,m.a)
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
B.YT.prototype={}
B.bvK.prototype={
c8t(d,e){var w,v,u=this
if(d.length===0)return C.S4
if(u.r){if(e)u.f=5
else{w=u.f
if(w>0)u.f=w-1}v=A.a([d],x.a)
if(!e&&u.f===0){u.r=!1
u.e=0
D.c.a6(u.d)
if(u.w){u.w=!1
return new B.YT(v,!0)}}return new B.YT(v,!1)}w=u.d
w.push(d)
while(w.length>5)D.c.iF(w,0)
if(!e){u.e=0
while(w.length>3)D.c.iF(w,0)
return C.S4}if(++u.e<2)return C.S4
u.w=u.r=!0
u.f=5
v=A.G(w,x.p)
D.c.a6(w)
return new B.YT(v,!1)},
E8(){var w=this,v=w.w
w.w=w.r=!1
w.f=w.e=0
D.c.a6(w.d)
return v}}
B.kP.prototype={}
B.yX.prototype={}
B.rZ.prototype={
n(d){return this.a},
$ibv:1}
B.aDL.prototype={
iM(){var w=0,v=A.l(x.H),u=this,t,s
var $async$iM=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.ac1(),$async$iM)
case 2:w=3
return A.b(u.aqg(0),$async$iM)
case 3:t=e
w=u.r==null?4:5
break
case 4:w=6
return A.b(D.JY.pj(t.f).hO(0),$async$iM)
case 6:s=e
u.r=A.d6("data:"+t.e+";base64,"+s,0,null)
case 5:return A.j(null,v)}})
return A.k($async$iM,v)},
D8(){return new A.Yu(null,J.a2(this.r),null,this.a)}}
B.aDK.prototype={}
B.bUT.prototype={
bOh(d,e){var w=this.anF$
if(w!=null)w.T(0)
return},
a_E(){var w=0,v=A.l(x.H),u=this,t
var $async$a_E=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.anF$
if(t!=null)t.T(0)
t=A.db(null,x.z)
w=2
return A.b(t,$async$a_E)
case 2:u.c0G$=null
return A.j(null,v)}})
return A.k($async$a_E,v)}}
B.cC8.prototype={
bEu(d,e,f,g){var w,v=this,u=null
v.Kw$=new A.eX(u,u,x.Y)
v.a7c$=new A.eX(u,u,x.U)
g.aln().fi(new B.cCd(v,d,e,f,g))
w=v.Kw$
w.toString
return new A.e3(w,A.N(w).i("e3<1>"))},
BO(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$BO=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=u.anG$
r=r==null?null:r.T(0)
t=x.H
s=x.x
w=2
return A.b(s.b(r)?r:A.db(r,t),$async$BO)
case 2:u.anG$=null
r=u.anH$
r=r==null?null:r.T(0)
w=3
return A.b(s.b(r)?r:A.db(r,t),$async$BO)
case 3:u.anH$=null
r=u.Kw$
r=r==null?null:r.aI(0)
t=x.z
s=x._
w=4
return A.b(s.b(r)?r:A.db(r,t),$async$BO)
case 4:u.Kw$=null
r=u.a7c$
r=r==null?null:r.aI(0)
w=5
return A.b(s.b(r)?r:A.db(r,t),$async$BO)
case 5:u.a7c$=null
return A.j(null,v)}})
return A.k($async$BO,v)}}
B.cDo.prototype={
ak0(d){return this.bOr(d)},
bOr(d){var w=0,v=A.l(x.r),u,t=this,s
var $async$ak0=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(t.we$==null)t.we$=new A.eX(null,null,x.l)
t.a7d$=d.hb(new B.cDp(t),new B.cDq(t),new B.cDr(t))
s=t.we$
s.toString
u=new A.e3(s,A.N(s).i("e3<1>"))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$ak0,v)},
D4(){var w=0,v=A.l(x.H),u=this,t
var $async$D4=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.a7d$
t=t==null?null:t.T(0)
w=2
return A.b(x.x.b(t)?t:A.db(t,x.H),$async$D4)
case 2:u.a7d$=null
t=u.we$
t=t==null?null:t.aI(0)
w=3
return A.b(x._.b(t)?t:A.db(t,x.z),$async$D4)
case 3:u.we$=null
return A.j(null,v)}})
return A.k($async$D4,v)}}
B.as6.prototype={
b71(){var w=new B.b2S(this).$0()
this.c!==$&&A.c_()
this.c=w},
q_(d){var w=this
if(w.d==null)w.d=w.bEu($.CJ(),w.a,w.gbsk(),w.b)
return w.qq(new B.b2X(w,d),x.r)},
aX(d){return this.qq(new B.b2Y(this),x.T)},
u3(){return this.qq(new B.b2W(this),x.y)},
c2h(){return this.qq(new B.b2V(this,!0),x.y)},
uA(){return this.qq(new B.b2U(this),x.g)},
p(){return this.qq(new B.b2T(this),x.H)},
bsl(d){var w,v=this
switch(d.a){case 0:case 2:w=v.anF$
if(w!=null)w.T(0)
break
case 1:v.bOh(v.gc3K(),v.gaXS())
break}},
qq(d,e){return this.bLq(d,e,e)},
bLq(d,e,f){var w=0,v=A.l(f),u,t=2,s=[],r=[],q=this,p,o
var $async$qq=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=q.c
o===$&&A.f()
w=3
return A.b(o,$async$qq)
case 3:o=q.b
w=4
return A.b(o.aln(),$async$qq)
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
o.kj(0)
w=r.pop()
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$qq,v)}}
B.aGD.prototype={}
B.aGE.prototype={}
B.aGF.prototype={}
B.bF5.prototype={
aln(){var w=new A.aT($.b9,x.k),v=new A.bC(w,x.c),u=this.b+1
if(u<=1){this.b=u
v.dM(0)}else this.c.iL(0,v)
return w},
kj(d){var w,v=this,u=v.b
if(u===0)throw A.y(A.aS("Unable to release semaphore."));--u
v.b=u
w=v.c
if(!w.gad(0)){v.b=u+1
w.uk().dM(0)}}}
B.b10.prototype={}
B.b0W.prototype={
R(){return"AndroidAudioSource."+this.b}}
B.b1U.prototype={
R(){return"AudioManagerMode."+this.b}}
B.b1T.prototype={
R(){return"AudioInterruptionMode."+this.b}}
B.bkf.prototype={
e8(){return A.a5(["categoryOptions",new A.aa(C.c8z,new B.bkg(),x.Q).a3(0,","),"allowHapticsAndSystemSoundsDuringRecording",!1],x.N,x.z)}}
B.DI.prototype={
R(){return"IosAudioCategoryOption."+this.b}}
B.aAL.prototype={
aPM(d,e,f,g,h,i){var w=this,v=i==null?w.c:i,u=h==null?w.d:h,t=e!=null?e.a:w.e,s=d==null?w.f:d,r=f==null?w.r:f,q=g==null?w.w:g
return new B.aAL(w.a,w.b,v,u,t,s,r,q,w.x,w.y,w.z,w.Q,w.as)},
bZd(d,e,f,g,h){return this.aPM(d,null,e,f,g,h)},
bXp(d){var w=null
return this.aPM(w,d,w,w,w,w)},
e8(){var w=this,v=w.x,u=x.N,t=x.z
return A.a5(["encoder",w.a.b,"bitRate",w.b,"sampleRate",w.c,"numChannels",w.d,"device",null,"autoGain",w.f,"echoCancel",w.r,"noiseSuppress",w.w,"androidConfig",A.a5(["useLegacy",!1,"muteAudio",!1,"manageBluetooth",!0,"audioSource",v.d.b,"speakerphone",v.e,"audioManagerMode",v.f.b],u,t),"iosConfig",w.y.e8(),"audioInterruption",w.z.a,"audioRouteChange",w.Q.a,"streamBufferSize",w.as],u,t)},
n(d){var w=this
return"RecordConfig(\n  encoder: "+w.a.n(0)+",\n  bitRate: "+w.b+",\n  sampleRate: "+w.c+",\n  numChannels: "+w.d+",\n  device: "+A.n(w.e)+",\n  autoGain: "+w.f+",\n  echoCancel: "+w.r+",\n  noiseSuppress: "+w.w+",\n  audioInterruption: "+w.z.n(0)+",\n  audioRouteChange: "+w.Q.n(0)+",\n  streamBufferSize: "+w.as+",\n)"}}
B.Nd.prototype={
ayA(d,e){var w=this.b
if((w.b&4)!==0)return
w.E(0,new B.VD(d,e))
w.aI(0)},
ask(d){var w
if((this.b.b&4)!==0)throw A.y(B.dSz())
w=A.bI(d)
w.toString
this.a.send(w)},
pn(d,e,f){return this.bWl(0,e,f)},
bWl(d,e,f){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o
var $async$pn=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:o=u.b
if((o.b&4)!==0)throw A.y(B.dSz())
t=e!=null
s=!1
if(t)if(e!==1000)s=!(e>=3000&&e<=4999)
if(s)A.aF(A.d1("Invalid argument: "+A.n(e)+", close code must be 1000 or in the range 3000-4999",null))
s=f!=null
if(s&&D.d1.bF(f).length>123)A.aF(A.he(f,"reason","reason must be <= 123 bytes long when encoded as UTF-8"))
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
$idSy:1}
B.FT.prototype={}
B.a_c.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.a_c&&e.a===this.a},
gG(d){return D.b.gG(this.a)}}
B.UY.prototype={
u(d,e){var w,v,u,t
if(e==null)return!1
if(e instanceof B.UY&&e.a.length===this.a.length){for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(u[t]!==w[t])return!1
return!0}return!1},
gG(d){return A.h_(this.a)},
n(d){return"BinaryDataReceived("+A.n(this.a)+")"}}
B.VD.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.VD&&e.a===this.a&&e.b===this.b},
gG(d){return A.h_([this.a,this.b])},
n(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.a_Z.prototype={
n(d){var w=this.a
if(w.length===0)return"WebSocketException"
else return"WebSocketException: "+w},
$ibv:1}
B.a_Y.prototype={
n(d){var w=this.a
if(w.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+w}}
B.b0G.prototype={
gaOW(){return this.b},
gaOX(){return this.c},
gaV3(d){return this.f.a},
gkm(d){var w=this.r.b
w===$&&A.f()
w=w.b
w===$&&A.f()
return new A.fE(w,A.N(w).i("fE<1>"))},
git(){var w,v=this,u=v.w
if(u===$){w=v.r.b
w===$&&A.f()
w=w.a
w===$&&A.f()
u=v.w=new B.aWi(v,w)}return u},
b7_(d){d.cZ(new B.b0K(this),new B.b0L(this),x.P)}}
B.aWi.prototype={
pn(d,e,f){var w=this.b
w.d=e
w.e=f
return this.atc(0)},
aI(d){return this.pn(0,null,null)}}
var z=a.updateTypes(["~()","~(@)","a9<C>()","a9<xd>()","~(oL)","c(DI)","bH(dSy)","~(FT)","evo({instrucaoInicial:c?,onErro!~(c),onStatus!~(r5),onTranscricao!~(kP),somenteAudio!C,token!yX})"])
B.dJd.prototype={
$1(d){var w
if(x.f.b(d)){w=J.w(d,"text")
w=A.n(w==null?"":w)}else w=""
return w},
$S:102}
B.dO6.prototype={
$2(d,e){var w,v,u,t
for(w=e.length,v=this.a,u=v.$flags|0,t=0;t<w;++t){u&2&&A.bM(v,9)
v.setUint8(d+t,e.charCodeAt(t))}},
$S:1352}
B.c5e.prototype={
$0(){return this.a.b.e5(0)},
$S:2}
B.c5f.prototype={
$2(d,e){return null},
$S:30}
B.c5h.prototype={
$1(d){var w=0,v=A.l(x.P),u,t=this,s,r
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=t.a
if(r.x||r.w){w=1
break}s=r.b
w=3
return A.b(s.hf(1),$async$$1)
case 3:w=4
return A.b(s.asn(B.e6R(B.ef7(new Uint8Array(4800))),!1),$async$$1)
case 4:r.f=!1
r.aGT().bV(new B.c5g(r))
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:246}
B.c5g.prototype={
$2(d,e){this.a.r=!1},
$S:21}
B.c5i.prototype={
$2(d,e){this.a.r=!1},
$S:21}
B.c5c.prototype={
$1(d){},
$S:25}
B.c5d.prototype={
$1(d){this.a.a=d},
$S:33}
B.c5a.prototype={
$1(d){var w=0,v=A.l(x.P),u,t=this,s,r,q
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=t.a
if(q.x){w=1
break}w=3
return A.b(q.c.E(0,B.e6R(t.b)),$async$$1)
case 3:w=4
return A.b(q.C4(),$async$$1)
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
return A.b(q.C4(),$async$$1)
case 8:w=9
return A.b(q.HP(),$async$$1)
case 9:r=f
case 7:if(r!=null)throw A.y(r)
q.y=!1
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:246}
B.c5b.prototype={
$2(d,e){this.a.awm(d,e)},
$S:21}
B.c5j.prototype={
$1(d){var w=0,v=A.l(x.P),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.b.aX(0),$async$$1)
case 2:t.c=B.e_t(C.ac9)
t.w=t.f=!1
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:246}
B.c5k.prototype={
$1(d){},
$S:16}
B.dM4.prototype={
$1(d){},
$S:3}
B.bG2.prototype={
$0(){var w=this.a
if(w.as||!w.Q)return
w.IP("inatividade")
w.f.$1("Fechei a conversa depois de quase 2 minutos sem fala para n\xe3o gastar \xe0 toa. Toque em Falar agora para continuar.")
w.lc()
w.d.$1(C.rW)},
$S:0}
B.bFY.prototype={
$1(d){var w=this.a
if(!w.Q)w.aAZ(y.a)
else if(!w.as)w.f.$1("Conex\xe3o inst\xe1vel com o professor ao vivo.")},
$S:33}
B.bFX.prototype={
$0(){var w=this.b.c,v=w==null?null:D.b.q(w)
if(v==null)v=""
w=this.a
if(!w.Q){w.aAZ(v.length!==0?"Sess\xe3o ao vivo recusada: "+v:y.a)
return}w.Q=!1
if(!w.as){if(v.length!==0)w.f.$1(v)
w.d.$1(C.rW)}},
$S:0}
B.bFZ.prototype={
$0(){return A.aF(C.ar6)},
$S:183}
B.bG_.prototype={
$0(){return A.aF(C.ar6)},
$S:183}
B.bG0.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this.a
if(!n.Q||!n.ax||!n.at||n.ay||n.as||d.length===0)return
w=n.cx
v=n.cy.c8t(w.c8s(d),w.r)
for(w=v.a,u=w.length,t=x.N,s=x.G,r=x.z,q=0;p=w.length,q<p;w.length===u||(0,A.I)(w),++q){o=w[q]
p=n.r
if(p!=null)p.git().a.E(0,D.R.bh(A.a5(["realtimeInput",A.a5(["audio",A.a5(["data",D.lU.gjM().bF(o),"mimeType","audio/pcm;rate=16000"],t,t)],t,s)],t,r),null))}if(p!==0)n.yN()
if(v.b)n.a_Q()},
$S:546}
B.bG1.prototype={
$1(d){var w=this.a
if(!w.as)w.f.$1("O microfone parou de responder. Encerre e tente de novo.")},
$S:33}
B.bTc.prototype={
$1(d){var w=A.c7(J.w(this.a,d))
w=w==null?null:D.l.a8(w)
return w==null?0:w},
$S:90}
B.bTe.prototype={
$2(d,e){var w,v,u,t,s=x.N,r=A.cl(d.gbX(d),s)
r.v(0,e.gbX(e))
s=A.H(s,x.S)
for(r=A.dc(r,r.r,A.N(r).c),w=r.$ti.c;r.t();){v=r.d
if(v==null)v=w.a(v)
u=d.h(0,v)
if(u==null)u=0
t=e.h(0,v)
if(u>(t==null?0:t)){u=d.h(0,v)
u.toString}else{u=e.h(0,v)
u.toString}s.m(0,v,u)}return s},
$S:1354}
B.bTd.prototype={
$2(d,e){return d>e?d:e},
$S:55}
B.bSq.prototype={
$2(d,e){var w=typeof d=="number"?d:A.uA(A.n(d))
return w!=null&&w>0?w:e},
$S:1355}
B.cCd.prototype={
$0(){var w,v,u,t=this
try{w=t.a
v=t.b
u=t.c
w.anG$=v.aUg(u).ju(new B.cC9(w,t.d),new B.cCa(w))
w.anH$=v.aUh(u).ju(new B.cCb(w),new B.cCc())}finally{t.e.kj(0)}},
$S:11}
B.cC9.prototype={
$1(d){var w,v=this.a.Kw$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.be(u,d)
this.b.$1(d)},
$S:438}
B.cCa.prototype={
$1(d){var w,v=this.a.Kw$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)u.j0(d)},
$S:16}
B.cCb.prototype={
$1(d){var w,v=this.a.a7c$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.be(u,d)},
$S:437}
B.cCc.prototype={
$1(d){},
$S:16}
B.cDp.prototype={
$1(d){var w,v,u=this.a.we$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.E(0,d)},
$S:546}
B.cDr.prototype={
$2(d,e){var w,v,u=this.a.we$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.eb(d,e)},
$S:21}
B.cDq.prototype={
$0(){var w=this.a,v=w.we$
w.a7d$=w.we$=null
if(v!=null)v.aI(0)},
$S:0}
B.b2S.prototype={
$0(){var w=0,v=A.l(x.P),u=1,t=[],s=[],r=this,q,p
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:q=r.a
p=q.b
w=2
return A.b(p.aln(),$async$$0)
case 2:u=3
w=6
return A.b($.CJ().a69(0,q.a),$async$$0)
case 6:s.push(5)
w=4
break
case 3:s=[1]
case 4:u=1
p.kj(0)
w=s.pop()
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:28}
B.b2X.prototype={
$0(){var w=0,v=A.l(x.r),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(s.D4(),$async$$0)
case 3:r=s
w=4
return A.b($.CJ().MP(s.a,t.b),$async$$0)
case 4:u=r.ak0(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:436}
B.b2Y.prototype={
$0(){var w=0,v=A.l(x.T),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b($.CJ().nM(0,s.a),$async$$0)
case 3:r=e
w=4
return A.b(s.D4(),$async$$0)
case 4:u=r
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:443}
B.b2W.prototype={
$0(){return $.CJ().KR(this.a.a)},
$S:153}
B.b2V.prototype={
$0(){return $.CJ().UF(this.a.a,this.b)},
$S:153}
B.b2U.prototype={
$0(){return $.CJ().M7(this.a.a)},
$S:1356}
B.b2T.prototype={
$0(){var w=0,v=A.l(x.H),u=1,t=[],s=[],r=this,q
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=2
q=r.a
w=5
return A.b(q.a_E(),$async$$0)
case 5:w=6
return A.b(q.D4(),$async$$0)
case 6:q=q.a
w=9
return A.b($.CJ().KR(q),$async$$0)
case 9:w=e?7:8
break
case 7:w=10
return A.b($.CJ().nM(0,q),$async$$0)
case 10:case 8:s.push(4)
w=3
break
case 2:s=[1]
case 3:u=1
q=r.a
w=11
return A.b(q.BO(),$async$$0)
case 11:w=12
return A.b($.CJ().fm(q.a),$async$$0)
case 12:w=s.pop()
break
case 4:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:2}
B.bTh.prototype={
$1(d){return D.b.aN(D.m.mM(d,16),2,"0")},
$S:32}
B.bkg.prototype={
$1(d){return d.b},
$S:z+5}
B.b4H.prototype={
$1(d){this.a.cL(0,this.b)},
$S:13}
B.b4I.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.i9(new B.a_Z("Failed to connect WebSocket"))
else this.b.ayA(1006,"error")},
$S:13}
B.b4J.prototype={
$1(d){var w,v,u=this.a.b
if((u.b&4)!==0)return
w=d.data
w.toString
v=A.ed()
if(typeof w==="string")v.b=new B.a_c(A.bf(w))
else if(typeof w==="object"&&A.i5(A.ic(w),"ArrayBuffer"))v.b=new B.UY(A.XD(x.i.a(w),0,null))
else throw A.y(A.aS("unexpected message type: "+J.b8(w).n(0)))
u.E(0,v.bj())},
$S:8}
B.b4K.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cL(0,this.b)
this.b.ayA(d.code,d.reason)},
$S:13}
B.b0K.prototype={
$1(d){var w=d.b,v=this.a
new A.fE(w,A.N(w).i("fE<1>")).cP(new B.b0H(v))
w=v.r.a
w===$&&A.f()
w=w.b
w===$&&A.f()
new A.fE(w,A.N(w).i("fE<1>")).EJ(new B.b0I(d),new B.b0J(v,d))
v.f.dM(0)},
$S:z+6}
B.b0H.prototype={
$1(d){var w,v,u,t,s,r=null
A:{w=d instanceof B.a_c
v=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.f()
w=w.a
w===$&&A.f()
w.E(0,v)
break A}w=d instanceof B.UY
u=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.f()
w=w.a
w===$&&A.f()
w.E(0,u)
break A}w=d instanceof B.VD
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
B.b0I.prototype={
$1(d){var w,v,u,t,s,r,q
try{A:{w=d
v=null
s=typeof w=="string"
if(s)v=w
if(s){s=this.a
r=v
if((s.b.b&4)!==0)A.aF(B.dSz())
r=A.bI(r)
r.toString
s.a.send(r)
break A}u=null
s=x.p.b(w)
if(s)u=w
if(s){this.a.ask(u)
break A}t=null
s=x.L.b(w)
if(s)t=w
if(s){this.a.ask(new Uint8Array(A.jb(t)))
break A}s=A.bN("Cannot send "+J.b8(d).n(0))
throw A.y(s)}}catch(q){if(!(A.a0(q) instanceof B.a_Y))throw q}},
$S:20}
B.b0J.prototype={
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
if(!(A.a0(p) instanceof B.a_Y))throw p
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:2}
B.b0L.prototype={
$1(d){var w,v=d instanceof A.yW?d:new A.a_X(J.a2(d)),u=this.a
u.f.i9(v)
u=u.r.a
u===$&&A.f()
w=u.a
w===$&&A.f()
w.j0(v)
u=u.a
u===$&&A.f()
u.aI(0)},
$S:33};(function installTearOffs(){var w=a.installStaticTearOff,v=a._instance_0u,u=a._instance_1u
w(B,"edR",0,null,["$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token"],["eLL"],8,0)
var t
v(t=B.aCP.prototype,"gbA2","aEA",0)
u(t,"gbcn","bco",1)
v(t=B.as6.prototype,"gc3K","u3",2)
v(t,"gaXS","uA",3)
u(t,"gbsk","bsl",4)})();(function inheritance(){var w=a.mixin,v=a.inheritMany,u=a.inherit
v(A.Q,[B.bri,B.NZ,B.c59,B.aCP,B.ae8,B.YT,B.bvK,B.kP,B.yX,B.rZ,B.aDK,B.bUT,B.cC8,B.cDo,B.aGD,B.bF5,B.b10,B.bkf,B.aAL,B.Nd,B.FT,B.a_Z])
v(A.fk,[B.r5,B.b0W,B.b1U,B.b1T,B.DI])
v(A.c0,[B.dJd,B.c5h,B.c5c,B.c5d,B.c5a,B.c5j,B.c5k,B.dM4,B.bFY,B.bG0,B.bG1,B.bTc,B.cC9,B.cCa,B.cCb,B.cCc,B.cDp,B.bTh,B.bkg,B.b4H,B.b4I,B.b4J,B.b4K,B.b0K,B.b0H,B.b0I,B.b0L])
v(A.cK,[B.dO6,B.c5f,B.c5g,B.c5i,B.c5b,B.bTe,B.bTd,B.bSq,B.cDr])
u(B.aDL,A.k0)
u(B.aLj,B.aDL)
v(A.ck,[B.c5e,B.bG2,B.bFX,B.bFZ,B.bG_,B.cCd,B.cDq,B.b2S,B.b2X,B.b2Y,B.b2W,B.b2V,B.b2U,B.b2T,B.b0J])
u(B.aGE,B.aGD)
u(B.aGF,B.aGE)
u(B.as6,B.aGF)
v(B.FT,[B.a_c,B.UY,B.VD])
u(B.a_Y,B.a_Z)
u(B.b0G,A.acY)
u(B.aWi,A.NI)
w(B.aGD,B.bUT)
w(B.aGE,B.cC8)
w(B.aGF,B.cDo)})()
A.bF(b.typeUniverse,JSON.parse('{"aLj":{"k0":[],"lY":[]},"rZ":{"bv":[]},"aDL":{"k0":[],"lY":[]},"Nd":{"dSy":[]},"a_c":{"FT":[]},"UY":{"FT":[]},"VD":{"FT":[]},"a_Z":{"bv":[]},"a_Y":{"bv":[]},"aWi":{"hh":["@"]}}'))
var y={a:"N\xe3o foi poss\xedvel conectar ao professor ao vivo."}
var x=(function rtii(){var w=A.K
return{g:w("xd"),E:w("Nd"),d:w("A7<@>"),M:w("a1<c,Q>"),w:w("a1<c,c>"),J:w("a1<c,V>"),_:w("a9<@>"),B:w("a9<c?>"),x:w("a9<~>"),O:w("q<a9<~>>"),A:w("q<U<c,Q>>"),m:w("q<U<c,c>>"),s:w("q<c>"),a:w("q<ia>"),o:w("aQ"),j:w("L<@>"),L:w("L<o>"),G:w("U<c,c>"),f:w("U<@,@>"),Q:w("aa<DI,c>"),i:w("AV"),P:w("bH"),K:w("Q"),b:w("aDK"),r:w("c4<ia>"),N:w("c"),p:w("ia"),W:w("FT"),Y:w("eX<oL>"),U:w("eX<wj>"),l:w("eX<ia>"),V:w("bC<Nd>"),c:w("bC<@>"),h:w("bC<~>"),C:w("re<aQ>"),e:w("aT<Nd>"),k:w("aT<@>"),D:w("aT<~>"),y:w("C"),z:w("@"),S:w("o"),X:w("Q?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.alK={text:0}
C.b1f=new A.b2(11e7)
C.z_=w([],x.a)
C.a0R=new B.NZ(!1,C.z_,"","",!1,!1,!1,null,!1)
C.bzr=new B.DI(3,"defaultToSpeaker")
C.bzq=new B.DI(2,"allowBluetooth")
C.bzs=new B.DI(5,"allowBluetoothA2DP")
C.c8z=w([C.bzr,C.bzq,C.bzs],A.K("q<DI>"))
C.ac9=w([],A.K("q<lY>"))
C.d5R={model:0,generationConfig:1,systemInstruction:2,inputAudioTranscription:3,outputAudioTranscription:4,contextWindowCompression:5,realtimeInputConfig:6}
C.d7T={responseModalities:0,maxOutputTokens:1,thinkingConfig:2,speechConfig:3}
C.c5Y=w(["AUDIO"],x.s)
C.d8Y={thinkingLevel:0}
C.d_w=new A.a1(C.d8Y,["MINIMAL"],x.w)
C.d8g={languageCode:0,voiceConfig:1}
C.d8G={prebuiltVoiceConfig:0}
C.d9f={voiceName:0}
C.d_j=new A.a1(C.d9f,["Charon"],x.w)
C.cZ5=new A.a1(C.d8G,[C.d_j],A.K("a1<c,U<c,c>>"))
C.cUi=new A.a1(C.d8g,["pt-BR",C.cZ5],x.M)
C.cW0=new A.a1(C.d7T,[C.c5Y,1250,C.d_w,C.cUi],x.M)
C.d8E={parts:0}
C.cUZ=new A.a1(C.alK,["Voc\xea \xe9 o Professor Jur\xeddico do Estudos Jur\xeddicos. Fale sempre em portugu\xeas do Brasil, com voz masculina, linguagem simples e direta. Responda normalmente em 20 a 40 segundos: ideia central, exemplo curto e uma pergunta ou fechamento. S\xf3 alongue se o aluno pedir. N\xe3o invente lei, artigo, s\xfamula ou julgado; se n\xe3o souber, diga que precisa conferir. Em imagem de estudo, diga o tema e explique o que est\xe1 vis\xedvel; se n\xe3o for estudo, pe\xe7a com bom humor para apontar para livro, slide, caderno ou tela."],x.w)
C.cdU=w([C.cUZ],x.m)
C.cTy=new A.a1(C.d8E,[C.cdU],A.K("a1<c,L<U<c,c>>>"))
C.d8h={languageCodes:0}
C.cPw=w(["pt-BR"],x.s)
C.ald=new A.a1(C.d8h,[C.cPw],A.K("a1<c,L<c>>"))
C.d9_={triggerTokens:0,slidingWindow:1}
C.d8W={targetTokens:0}
C.cZ4=new A.a1(C.d8W,["5000"],x.w)
C.cZd=new A.a1(C.d9_,["10000",C.cZ4],x.M)
C.d78={automaticActivityDetection:0,activityHandling:1,turnCoverage:2}
C.d8e={disabled:0,startOfSpeechSensitivity:1,endOfSpeechSensitivity:2,prefixPaddingMs:3,silenceDurationMs:4}
C.cUt=new A.a1(C.d8e,[!1,"START_SENSITIVITY_HIGH","END_SENSITIVITY_LOW",200,800],x.M)
C.d_3=new A.a1(C.d78,[C.cUt,"START_OF_ACTIVITY_INTERRUPTS","TURN_INCLUDES_ONLY_ACTIVITY"],x.M)
C.cUm=new A.a1(C.d5R,["models/gemini-live-1",C.cW0,C.cTy,C.ald,C.ald,C.cZd,C.d_3],A.K("a1<c,@>"))
C.Rd={TEXT:0,AUDIO:1,IMAGE:2,VIDEO:3,DOCUMENT:4}
C.cW1=new A.a1(C.Rd,[0.75,3,1,1,0.75],x.J)
C.cW2=new A.a1(C.Rd,[0.0375,0.15,0.05,0.05,0.0375],x.J)
C.cW3=new A.a1(C.Rd,[4.5,12,4.5,4.5,4.5],x.J)
C.A5=new B.r5(0,"inativo")
C.pF=new B.r5(1,"conectando")
C.kU=new B.r5(2,"ouvindo")
C.jX=new B.r5(3,"falando")
C.wi=new B.r5(4,"erro")
C.rW=new B.r5(5,"encerrado")
C.ar6=new B.rZ(y.a)
C.ar7=new B.rZ("N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo.")
C.dsJ=new B.rZ("Sess\xe3o encerrada.")
C.aBg=new B.b0W(7,"voiceCommunication")
C.aEb=new B.b1U(3,"modeInCommunication")
C.aBv=new B.b10(C.aBg,!0,C.aEb)
C.aMv=new B.bkf()
C.aE5=new B.b1T(1,"pause")
C.dFw=new B.aAL(D.aE4,128e3,16e3,1,null,!0,!0,!0,C.aBv,C.aMv,C.aE5,D.VP,4096)
C.S4=new B.YT(C.z_,!1)
C.f3R=new B.ae8(0,0,0,0,0,D.jR,D.jR,D.jR)})();(function staticFields(){$.dCS=null})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eZ4","ehu",()=>A.e3d())})()};
(a=>{a["6OhsdjO0TdrcWAwl9Orl1q9EMp0="]=a.current})($__dart_deferred_initializers__);