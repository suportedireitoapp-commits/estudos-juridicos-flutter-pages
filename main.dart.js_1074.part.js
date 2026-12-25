((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={brc:function brc(){var _=this
_.d=0.004
_.e=1
_.f=0
_.r=!1
_.w=0},
dVW(d){return d?"Precisamos da sua c\xe2mera e microfone. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe C\xe2mera e Microfone em Permitir.":"Precisamos da permiss\xe3o do microfone para voc\xea conversar com o professor. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe Microfone em Permitir."},
dLZ(d,e,f,g){return B.eQv(d,e,f,g)},
eQv(d,e,f,g){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$dLZ=A.h(function(h,i){if(h===1){s.push(i)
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
return A.b(n.kc("me-explique-token",A.a5(["acao","uso","sessaoId",f,"uso",g.aE(),"duracaoSegundos",d,"motivo",e],m,x.K),l).aF(0,D.eZ),$async$dLZ)
case 7:t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.a1(j)
o=A.ak(j)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dLZ,v)},
eNL(d){var w,v,u,t,s,r,q,p,o,n,m,l=d
if(x.L.b(l))l=D.aU.a6n(0,l,!0)
if(typeof l=="string")try{l=D.S.bx(0,l,null)}catch(u){return C.a0P}t=x.f
if(!t.b(l))return C.a0P
s=B.eyc(J.w(l,"usageMetadata"))
if(J.w(l,"setupComplete")!=null)return new B.NZ(!0,C.yY,"","",!1,!1,!1,s,!1)
if(J.w(l,"goAway")!=null)return new B.NZ(!1,C.yY,"","",!1,!1,!1,s,!0)
r=J.w(l,"serverContent")
if(!t.b(r))return new B.NZ(!1,C.yY,"","",!1,!1,!1,s,!1)
w=A.a([],x.a)
q=J.P(r)
p=q.h(r,"modelTurn")
if(t.b(p)&&x.j.b(J.w(p,"parts")))for(o=J.aj(x.j.a(J.w(p,"parts")));o.t();){n=o.gC(o)
if(!t.b(n))continue
v=J.w(n,"inlineData")
m=!1
if(t.b(v))if(typeof J.w(v,"data")=="string"){m=J.w(v,"mimeType")
m=A.n(m==null?"":m)
m=A.ds(m,"audio",0)}if(m)try{J.bf(w,D.mZ.bF(A.be(J.w(v,"data"))))}catch(u){}}t=new B.dIU()
return new B.NZ(!1,w,t.$1(q.h(r,"inputTranscription")),t.$1(q.h(r,"outputTranscription")),J.A(q.h(r,"interrupted"),!0),J.A(q.h(r,"turnComplete"),!0),J.A(q.h(r,"generationComplete"),!0),s,!1)},
eeJ(d){var w,v=new DataView(new ArrayBuffer(44)),u=new B.dNM(v)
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
e6t(d){var w=D.l5.x0()
return new B.aLg(d,null,null,w)},
e6m(d){var w=A.pe(),v=B.e_5(C.ac7),u=$.x8()
return new B.c5_(d,w,v,new A.Cc(u),A.dt(null,x.H))},
edo(){var w=$.dCB;(w==null?$.dCB=B.e6m(new B.dLK()):w).amY()},
eLk(d,e,f,g,h,i){return new B.aCM(i,h,d,f,g,e,new B.brc(),new B.bvE(A.a([],x.a)),C.f3Q)},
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
dIU:function dIU(){},
dNM:function dNM(d){this.a=d},
aLg:function aLg(d,e,f,g){var _=this
_.Q=d
_.r=null
_.c=e
_.d=f
_.a=g
_.b=null},
c5_:function c5_(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.z=_.y=_.x=_.w=_.r=_.f=!1},
c54:function c54(d){this.a=d},
c55:function c55(){},
c57:function c57(d){this.a=d},
c56:function c56(d){this.a=d},
c58:function c58(d){this.a=d},
c52:function c52(){},
c53:function c53(d){this.a=d},
c50:function c50(d,e){this.a=d
this.b=e},
c51:function c51(d){this.a=d},
c59:function c59(d){this.a=d},
c5a:function c5a(){},
dLK:function dLK(){},
aCM:function aCM(d,e,f,g,h,i,j,k,l){var _=this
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
bFT:function bFT(d){this.a=d},
bFO:function bFO(d){this.a=d},
bFN:function bFN(d,e){this.a=d
this.b=e},
bFP:function bFP(){},
bFQ:function bFQ(){},
bFR:function bFR(d){this.a=d},
bFS:function bFS(d){this.a=d},
dTJ(d){var w,v,u,t,s,r,q,p=A.H(x.N,x.S)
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
eyc(d){var w,v,u
if(!x.f.b(d))return null
w=new B.bT2(d)
v=J.P(d)
u=new B.ae4(w.$1("promptTokenCount"),w.$1("cachedContentTokenCount"),w.$1("responseTokenCount"),w.$1("thoughtsTokenCount"),w.$1("totalTokenCount"),B.dTJ(v.h(d,"promptTokensDetails")),B.dTJ(v.h(d,"cacheTokensDetails")),B.dTJ(v.h(d,"responseTokensDetails")))
return u.gpT()?null:u},
ae4:function ae4(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bT2:function bT2(d){this.a=d},
bT4:function bT4(){},
bT3:function bT3(){},
YR:function YR(d,e){this.a=d
this.b=e},
bvE:function bvE(d){var _=this
_.d=d
_.f=_.e=0
_.w=_.r=!1},
e5q(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.S.bx(0,o,null)}catch(w){o=null}v=x.f
if(!v.b(o))throw A.y(C.ar7)
u=J.w(o,"token")
t=D.b.q(A.n(u==null?"":u))
u=J.w(o,"modelo")
if(u==null)u=J.w(o,"model")
s=D.b.q(A.n(u==null?"":u))
if(t.length===0||s.length===0)throw A.y(C.ar7)
r=J.w(o,"setup")
u=new B.bSg()
q=A.c7(J.w(o,"limiteSegundos"))
p=q==null?null:D.l.a8(q)
if(p==null)p=300
v=v.b(r)?A.bQ(r,x.N,x.z):null
q=J.w(o,"sessaoId")
return new B.yX(t,v,D.b.q(A.n(q==null?"":q)),D.m.U(p,30,300),u.$2(J.w(o,"alertaCustoUsd"),0.1),u.$2(J.w(o,"tetoCustoUsd"),0.15))},
bwd(d){return new B.rZ(d)},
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
bSg:function bSg(){},
rZ:function rZ(d){this.a=d},
e_5(d){var w,v=A.blm(!1),u=A.dPz()
u.ec(0,0,0)
w=D.l5.x0()
return new A.a63(v,d,!0,u,w)},
aDI:function aDI(){},
aDH:function aDH(d,e,f){this.d=d
this.e=e
this.f=f},
elm(){var w=null,v=A.vZ(w,x.d)
v=new B.as3(B.eyd(),new B.bEW(v),w,w,w,w,w,w,w,w,A.cy(0,0,300,0,0))
v.b71()
return v},
bUJ:function bUJ(){},
cBZ:function cBZ(){},
cC3:function cC3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cC_:function cC_(d,e){this.a=d
this.b=e},
cC0:function cC0(d){this.a=d},
cC1:function cC1(d){this.a=d},
cC2:function cC2(){},
cDe:function cDe(){},
cDf:function cDf(d){this.a=d},
cDh:function cDh(d){this.a=d},
cDg:function cDg(d){this.a=d},
as3:function as3(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=$
_.d=null
_.wf$=f
_.a7d$=g
_.Kw$=h
_.anF$=i
_.a7c$=j
_.anG$=k
_.anE$=l
_.c0D$=m
_.ccr$=n},
b2N:function b2N(d){this.a=d},
b2S:function b2S(d,e){this.a=d
this.b=e},
b2T:function b2T(d){this.a=d},
b2R:function b2R(d){this.a=d},
b2Q:function b2Q(d,e){this.a=d
this.b=e},
b2P:function b2P(d){this.a=d},
b2O:function b2O(d){this.a=d},
aGA:function aGA(){},
aGB:function aGB(){},
aGC:function aGC(){},
bEW:function bEW(d){this.b=0
this.c=d},
eyd(){var w,v,u,t=J.iw(16,x.S)
for(w=0;w<16;++w)t[w]=$.eh5().ke(256)
t[6]=t[6]&15|64
t[8]=t[8]&63|128
v=new A.aa(t,new B.bT7(),A.a0(t).i("aa<1,c>")).hN(0)
u=D.b.Z(v,0,8)+"-"+D.b.Z(v,8,12)+"-"+D.b.Z(v,12,16)+"-"+D.b.Z(v,16,20)+"-"+D.b.Z(v,20,32)
return u.charCodeAt(0)==0?u:u},
bT7:function bT7(){},
b0W:function b0W(d,e,f){this.d=d
this.e=e
this.f=f},
b0R:function b0R(d,e){this.a=d
this.b=e},
b1P:function b1P(d,e){this.a=d
this.b=e},
b1O:function b1O(d,e){this.a=d
this.b=e},
bk9:function bk9(){},
bka:function bka(){},
DI:function DI(d,e){this.a=d
this.b=e},
aAI:function aAI(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
dOX(d,e){return B.elR(d,e)},
elR(d,e){var w=0,v=A.l(x.E),u,t,s,r,q,p,o
var $async$dOX=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(!d.wp("ws")&&!d.wp("wss"))throw A.y(A.he(d,"url","only ws: and wss: schemes are supported"))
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
else if(J.A(q.readyState,2)||J.A(q.readyState,3))o.i9(new B.a_X("Unexpected WebSocket state: "+A.n(q.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.re(q,"open",!1,x.C).gN(0).b3(new B.b4C(o,p),x.H)
s=x.C
r=x.H
new A.re(q,"error",!1,s).gN(0).b3(new B.b4D(o,p),r)
A.G3(q,"message",new B.b4E(p),!1,x.o)
new A.re(q,"close",!1,s).gN(0).b3(new B.b4F(o,p),r)
u=t
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dOX,v)},
Nd:function Nd(d,e){this.a=d
this.b=e},
b4C:function b4C(d,e){this.a=d
this.b=e},
b4D:function b4D(d,e){this.a=d
this.b=e},
b4E:function b4E(d){this.a=d},
b4F:function b4F(d,e){this.a=d
this.b=e},
dSc(){return new B.a_W("Connection Closed")},
FT:function FT(){},
a_a:function a_a(d){this.a=d},
UX:function UX(d){this.a=d},
VB:function VB(d,e){this.a=d
this.b=e},
a_X:function a_X(d){this.a=d},
a_W:function a_W(d){this.a=d},
el_(d){var w=new B.b0B(new A.bC(new A.aT($.b9,x.D),x.h),A.e3K(!1,!0,x.X))
w.b7_(d)
return w},
b0B:function b0B(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.f=d
_.r=e
_.w=$},
b0F:function b0F(d){this.a=d},
b0C:function b0C(d){this.a=d},
b0D:function b0D(d){this.a=d},
b0E:function b0E(d,e){this.a=d
this.b=e},
b0G:function b0G(d){this.a=d},
aWe:function aWe(d,e){this.b=d
this.a=e}},C,E
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[123],B)
C=c[868]
E=c[203]
B.brc.prototype={
c8p(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.length,d=e/2|0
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
e&2&&A.bL(l,7)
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
B.aLg.prototype={
aqf(d){var w=0,v=A.l(x.b),u,t=this,s
var $async$aqf=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=t.Q
u=new B.aDH(0,"audio/wav",A.dRL(D.bm.dV(s,0,s.length),x.L))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aqf,v)}}
B.c5_.prototype={
awl(d,e){var w=this
if(w.y||w.x)return
w.y=!0
w.a.$1("A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.")},
aGT(){var w=A.eSj(new B.c54(this),new B.c55(),null,null,x.x)
w.toString
return w},
amY(){var w=this
if(w.x||w.r||w.w)return
w.r=!0
w.e=w.e.b3(new B.c57(w),x.P).bZ(new B.c58(w))},
a9C(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$a9C=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.amY()
u=3
w=6
return A.b(s.b.hf(1),$async$a9C)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a1(o)
q=A.ak(o)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a9C,v)},
HP(){return this.bxS()},
bxS(){var w=0,v=A.l(x.X),u,t=this,s,r
var $async$HP=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r={}
r.a=null
s=x.H
w=3
return A.b(A.dQk(A.a([t.aGT().cZ(new B.c52(),new B.c53(r),x.P),A.fK(D.i8,null,s)],x.O),s),$async$HP)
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
return A.b(u.b.asm(u.c,!1),$async$C4)
case 4:case 3:t=u.b
s=t.k3
w=(s.e.b!==D.bg?s.gB(0):null).a.a===D.mD?5:6
break
case 5:s=t.y1
s=s.e.b!==D.bg?s.gB(0):null
s.toString
s=J.aq(s)
w=7
return A.b(t.AN(0,D.a_,Math.max(0,s-1)),$async$C4)
case 7:case 6:return A.j(null,v)}})
return A.k($async$C4,v)},
F7(){var w=0,v=A.l(x.y),u,t=2,s=[],r=this,q,p,o,n,m
var $async$F7=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.x){u=!1
w=1
break}if(!r.w){r.amY()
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
p=A.a1(m)
o=A.ak(m)
r.awl(p,o)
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
r=A.a1(o)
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
bU0(d){var w
if(this.x||d.length===0)return
w=this.d
w.E(0,d)
if(w.gD(w)>=28800)this.azJ()},
azJ(){var w,v=this,u=v.d.aVX()
if(u.length===0)return
v.w=!0
w=B.eeJ(u)
v.e=v.e.b3(new B.c50(v,w),x.P).bZ(new B.c51(v))},
c3g(){var w=this
w.d.a6(0)
w.e=w.e.b3(new B.c59(w),x.P).bZ(new B.c5a())},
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
r=A.a1(o)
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
B.aCM.prototype={
gvF(){var w,v,u=this.z
if(u===$){w=this.f
v=$.dCB
if(v==null)v=B.e6m(w)
$.dCB=null
v.a=w
this.z=v
u=v}return u},
zN(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$zN=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=s.d
n.$1(C.pF)
r=B.elm()
s.x=r
q=null
u=3
w=6
return A.b(r.c2e(),$async$zN)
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
case 5:if(!q)throw A.y(B.bwd(B.dVW(!s.b)))
w=7
return A.b(s.gvF().a9C(),$async$zN)
case 7:s.dx=new A.aL(Date.now(),0,!1)
w=8
return A.b(s.OC(),$async$zN)
case 8:s.yN()
o=s.c
if(o==null)o="Estou apontando a c\xe2mera agora. Diga em uma frase o que voc\xea est\xe1 vendo e comece a explicar se for material de estudo."
n.$1(C.jX)
s.aQP(o,!0)
s.ch=A.cB(D.CV,s.gbA1())
w=9
return A.b(s.a15(r),$async$zN)
case 9:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$zN,v)},
OC(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p
var $async$OC=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:if(s.as)throw A.y(C.dsH)
u=3
w=6
return A.b(s.Nk("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained"),$async$OC)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
r=A.a1(p)
w=7
return A.b(s.Hu(),$async$OC)
case 7:if(s.as)throw p
throw A.y(B.bwd(r instanceof B.rZ?r.a:y.a))
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$OC,v)},
aEA(){var w=this,v=w.ch
if(v!=null)v.T(0)
w.ch=null
if(!w.ax){w.cx.aaa()
w.cy.E8()}w.ax=!0},
gbnw(){var w=this.dx
if(w==null)return 0
return D.m.U(D.m.ah(new A.aL(Date.now(),0,!1).d1(w).a,1e6),0,3600)},
IP(d){var w=this.db
if(w.gpT())return
B.dLZ(this.gbnw(),d,this.a.d,w)},
yN(){var w=this,v=w.CW
if(v!=null)v.T(0)
if(w.as||!w.Q)return
w.CW=A.cB(C.b1h,new B.bFT(w))},
bcp(d){var w,v,u=this
if(d==null)return
w=u.db.c4G(d)
u.db=w
v=w.gbZH()
if(!u.dy&&v>=u.a.f){u.dy=!0
u.IP("alerta_custo")}if(!u.fr&&v>=u.a.r){u.fr=!0
u.IP("teto_custo")
u.f.$1("Fechei esta conversa ao atingir o teto de custo da sess\xe3o. Toque em Falar agora para come\xe7ar outra.")
u.lc()
u.d.$1(C.rX)}},
a_Q(){var w,v
if(!this.Q||this.as)return
w=this.r
if(w!=null){v=x.N
w.gis().a.E(0,D.S.bi(A.a5(["realtimeInput",A.a5(["audioStreamEnd",!0],v,x.y)],v,x.z),null))}},
Nk(d){return this.bag(d)},
bag(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$Nk=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=u.a
p=u.r=B.el_(B.dOX(A.d6(d+"?access_token="+A.hH(2,q.a,D.aU,!1),0,null),null))
u.id=new A.bC(new A.aT($.b9,x.D),x.h)
t=p.r.b
t===$&&A.f()
t=t.b
t===$&&A.f()
u.w=new A.fE(t,A.N(t).i("fE<1>")).hb(u.gbcn(),new B.bFN(u,p),new B.bFO(u))
w=2
return A.b(p.f.a.lq(0,D.f_,new B.bFP()),$async$Nk)
case 2:t=p.gis()
s=q.c
if(s==null)s=C.cUo
q=x.N
r=x.z
t.a.E(0,D.S.bi(A.a5(["setup",A.bQ(s,q,r)],q,r),null))
w=3
return A.b(u.id.a.lq(0,D.f_,new B.bFQ()),$async$Nk)
case 3:return A.j(null,v)}})
return A.k($async$Nk,v)},
aAZ(d){var w=this.id
if(w!=null&&(w.a.a&30)===0)w.i9(new B.rZ(d))},
bco(d){var w,v,u,t,s,r,q,p=this,o=B.eNL(d)
p.bcp(o.w)
if(o.x){p.IP("go_away")
p.f.$1("O servi\xe7o de voz encerrou esta sess\xe3o. Toque em Falar agora para continuar.")
p.lc()
p.d.$1(C.rX)
return}if(o.a){p.Q=!0
p.d.$1(C.kV)
w=p.id
if(w!=null&&(w.a.a&30)===0)w.dL(0)
return}for(v=o.b,u=v.length,t=p.d,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){r=v[s]
p.gvF().bU0(r)
p.yN()
t.$1(C.jX)}p.fy=p.fy+o.c
p.go=p.go+o.d
if(o.e){p.gvF().c3g()
t.$1(C.kV)}v=o.f
if(v||o.r){u=p.gvF()
q=u.d
if(q.gbz(q))u.azJ()
u=D.b.q(p.fy)
if(u.length!==0){p.e.$1(new B.kP("aluno",E.ebv(u),0))
p.fy=""}u=D.b.q(p.go)
if(u.length!==0){p.e.$1(new B.kP("professor",u,0))
p.go=""}if(v){p.aEA()
p.IP("turno")
p.yN()
t.$1(C.kV)}}},
a15(d){return this.bxR(d)},
bxR(d){var w=0,v=A.l(x.H),u=this
var $async$a15=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(d.q_(C.dFu),$async$a15)
case 2:u.y=f.ju(new B.bFR(u),new B.bFS(u))
return A.j(null,v)}})
return A.k($async$a15,v)},
aQP(d,e){var w,v,u,t=this
if(!t.Q||t.as||t.ay)return
w=t.r
if(w!=null){v=x.N
u=x.K
w.gis().a.E(0,D.S.bi(A.a5(["clientContent",A.a5(["turns",A.a([A.a5(["role","user","parts",A.a([A.a5(["text",d],v,v)],x.m)],v,u)],x.A),"turnComplete",!0],v,u)],v,x.z),null))}t.yN()
if(!e)t.d.$1(C.jX)},
aQO(d){return this.aQP(d,!1)},
aQN(d,e){var w,v,u=this
if(!u.Q||u.as||u.ay||d.length===0)return
w=u.r
if(w!=null){v=x.N
w.gis().a.E(0,D.S.bi(A.a5(["realtimeInput",A.a5(["video",A.a5(["data",D.lU.gjL().bF(d),"mimeType",e],v,v)],v,x.G)],v,x.z),null))}u.yN()},
c06(d){return this.aQN(d,"image/jpeg")},
aNP(){var w=this,v=w.at
w.at=!v
if(v){if(w.cy.E8())w.a_Q()
$.GZ().sB(0,0)
$.GY().sB(0,!1)}else{w.cx.aaa()
w.cy.E8()
w.yN()}return w.at},
TT(d){return this.bZW(d)},
bZW(d){var w=0,v=A.l(x.H),u=this
var $async$TT=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:u.ay=d
w=d?2:4
break
case 2:if(u.cy.E8())u.a_Q()
$.GZ().sB(0,0)
$.GY().sB(0,!1)
w=5
return A.b(u.gvF().a9l(),$async$TT)
case 5:w=3
break
case 4:u.cx.aaa()
u.cy.E8()
u.yN()
w=6
return A.b(u.gvF().aar(),$async$TT)
case 6:case 3:return A.j(null,v)}})
return A.k($async$TT,v)},
Hu(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$Hu=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:o=s.w
o=o==null?null:o.T(0)
w=2
return A.b(x.x.b(o)?o:A.db(o,x.H),$async$Hu)
case 2:s.w=null
u=4
o=s.r
o=o==null?null:o.gis().aI(0)
w=7
return A.b(x._.b(o)?o:A.db(o,x.z),$async$Hu)
case 7:u=1
w=6
break
case 4:u=3
n=t.pop()
r=A.a1(n)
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
q=A.a1(k)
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
return A.b(r.gvF().lS(),$async$lc)
case 10:w=11
return A.b(r.Hu(),$async$lc)
case 11:r.d.$1(C.A2)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$lc,v)}}
B.ae4.prototype={
gpT(){return this.e<=0&&this.a<=0&&this.c<=0},
c4G(d){var w=this,v=new B.bT4(),u=new B.bT3()
return new B.ae4(u.$2(w.a,d.a),u.$2(w.b,d.b),u.$2(w.c,d.c),u.$2(w.d,d.d),u.$2(w.e,d.e),v.$2(w.f,d.f),v.$2(w.r,d.r),v.$2(w.w,d.w))},
gbZH(){var w,v,u,t,s,r,q,p,o=this,n=o.f,m=A.cl(n.gbW(n),x.N),l=o.r
m.v(0,l.gbW(l))
if(m.a===0){n=o.a
m=o.b
w=0+(n>m?n-m:0)*3/1e6+m*0.15/1e6}else for(m=A.dc(m,m.r,A.N(m).c),v=m.$ti.c,w=0;m.t();){u=m.d
if(u==null)u=v.a(u)
t=n.h(0,u)
if(t==null)t=0
s=l.h(0,u)
if(s==null)s=0
r=t>s?t-s:0
q=C.cW3.h(0,u)
if(q==null)q=0.75
u=C.cW4.h(0,u)
if(u==null)u=0.0375
w=w+r*q/1e6+s*u/1e6}n=o.w
if(n.gad(n)){n=o.c
w+=n*12/1e6}else{for(n=n.gbV(n),n=n.gS(n),p=0;n.t();){m=n.gC(n)
l=m.b
p+=l
m=C.cW5.h(0,m.a)
w+=l*(m==null?4.5:m)/1e6}n=o.c
if(n>p)w+=(n-p)*4.5/1e6}m=o.d
return m>0&&o.e>=o.a+n+m?w+m*4.5/1e6:w},
aE(){var w,v,u,t,s,r=this,q=x.A,p=A.a([],q)
for(w=r.f,w=w.gbV(w),w=w.gS(w),v=x.N,u=x.K;w.t();){t=w.gC(w)
p.push(A.a5(["modality",t.a,"tokenCount",t.b],v,u))}w=A.a([],q)
for(t=r.r,t=t.gbV(t),t=t.gS(t);t.t();){s=t.gC(t)
w.push(A.a5(["modality",s.a,"tokenCount",s.b],v,u))}q=A.a([],q)
for(t=r.w,t=t.gbV(t),t=t.gS(t);t.t();){s=t.gC(t)
q.push(A.a5(["modality",s.a,"tokenCount",s.b],v,u))}return A.a5(["promptTokenCount",r.a,"cachedContentTokenCount",r.b,"responseTokenCount",r.c,"thoughtsTokenCount",r.d,"totalTokenCount",r.e,"promptTokensDetails",p,"cacheTokensDetails",w,"responseTokensDetails",q],v,x.z)}}
B.YR.prototype={}
B.bvE.prototype={
c8q(d,e){var w,v,u=this
if(d.length===0)return C.S3
if(u.r){if(e)u.f=5
else{w=u.f
if(w>0)u.f=w-1}v=A.a([d],x.a)
if(!e&&u.f===0){u.r=!1
u.e=0
D.c.a6(u.d)
if(u.w){u.w=!1
return new B.YR(v,!0)}}return new B.YR(v,!1)}w=u.d
w.push(d)
while(w.length>5)D.c.iD(w,0)
if(!e){u.e=0
while(w.length>3)D.c.iD(w,0)
return C.S3}if(++u.e<2)return C.S3
u.w=u.r=!0
u.f=5
v=A.G(w,x.p)
D.c.a6(w)
return new B.YR(v,!1)},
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
B.aDI.prototype={
iK(){var w=0,v=A.l(x.H),u=this,t,s
var $async$iK=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.ac1(),$async$iK)
case 2:w=3
return A.b(u.aqf(0),$async$iK)
case 3:t=e
w=u.r==null?4:5
break
case 4:w=6
return A.b(D.JU.pj(t.f).hN(0),$async$iK)
case 6:s=e
u.r=A.d6("data:"+t.e+";base64,"+s,0,null)
case 5:return A.j(null,v)}})
return A.k($async$iK,v)},
D8(){return new A.Ys(null,J.a3(this.r),null,this.a)}}
B.aDH.prototype={}
B.bUJ.prototype={
bOe(d,e){var w=this.anE$
if(w!=null)w.T(0)
return},
a_E(){var w=0,v=A.l(x.H),u=this,t
var $async$a_E=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.anE$
if(t!=null)t.T(0)
t=A.db(null,x.z)
w=2
return A.b(t,$async$a_E)
case 2:u.c0D$=null
return A.j(null,v)}})
return A.k($async$a_E,v)}}
B.cBZ.prototype={
bEr(d,e,f,g){var w,v=this,u=null
v.Kw$=new A.eW(u,u,x.Y)
v.a7c$=new A.eW(u,u,x.U)
g.alm().fi(new B.cC3(v,d,e,f,g))
w=v.Kw$
w.toString
return new A.e3(w,A.N(w).i("e3<1>"))},
BO(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$BO=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=u.anF$
r=r==null?null:r.T(0)
t=x.H
s=x.x
w=2
return A.b(s.b(r)?r:A.db(r,t),$async$BO)
case 2:u.anF$=null
r=u.anG$
r=r==null?null:r.T(0)
w=3
return A.b(s.b(r)?r:A.db(r,t),$async$BO)
case 3:u.anG$=null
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
B.cDe.prototype={
ak_(d){return this.bOo(d)},
bOo(d){var w=0,v=A.l(x.r),u,t=this,s
var $async$ak_=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(t.wf$==null)t.wf$=new A.eW(null,null,x.l)
t.a7d$=d.hb(new B.cDf(t),new B.cDg(t),new B.cDh(t))
s=t.wf$
s.toString
u=new A.e3(s,A.N(s).i("e3<1>"))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$ak_,v)},
D4(){var w=0,v=A.l(x.H),u=this,t
var $async$D4=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.a7d$
t=t==null?null:t.T(0)
w=2
return A.b(x.x.b(t)?t:A.db(t,x.H),$async$D4)
case 2:u.a7d$=null
t=u.wf$
t=t==null?null:t.aI(0)
w=3
return A.b(x._.b(t)?t:A.db(t,x.z),$async$D4)
case 3:u.wf$=null
return A.j(null,v)}})
return A.k($async$D4,v)}}
B.as3.prototype={
b71(){var w=new B.b2N(this).$0()
this.c!==$&&A.c_()
this.c=w},
q_(d){var w=this
if(w.d==null)w.d=w.bEr($.CJ(),w.a,w.gbsj(),w.b)
return w.qq(new B.b2S(w,d),x.r)},
aX(d){return this.qq(new B.b2T(this),x.T)},
u2(){return this.qq(new B.b2R(this),x.y)},
c2e(){return this.qq(new B.b2Q(this,!0),x.y)},
uz(){return this.qq(new B.b2P(this),x.g)},
p(){return this.qq(new B.b2O(this),x.H)},
bsk(d){var w,v=this
switch(d.a){case 0:case 2:w=v.anE$
if(w!=null)w.T(0)
break
case 1:v.bOe(v.gc3H(),v.gaXS())
break}},
qq(d,e){return this.bLn(d,e,e)},
bLn(d,e,f){var w=0,v=A.l(f),u,t=2,s=[],r=[],q=this,p,o
var $async$qq=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=q.c
o===$&&A.f()
w=3
return A.b(o,$async$qq)
case 3:o=q.b
w=4
return A.b(o.alm(),$async$qq)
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
B.aGA.prototype={}
B.aGB.prototype={}
B.aGC.prototype={}
B.bEW.prototype={
alm(){var w=new A.aT($.b9,x.k),v=new A.bC(w,x.c),u=this.b+1
if(u<=1){this.b=u
v.dL(0)}else this.c.iJ(0,v)
return w},
kj(d){var w,v=this,u=v.b
if(u===0)throw A.y(A.aS("Unable to release semaphore."));--u
v.b=u
w=v.c
if(!w.gad(0)){v.b=u+1
w.uj().dL(0)}}}
B.b0W.prototype={}
B.b0R.prototype={
R(){return"AndroidAudioSource."+this.b}}
B.b1P.prototype={
R(){return"AudioManagerMode."+this.b}}
B.b1O.prototype={
R(){return"AudioInterruptionMode."+this.b}}
B.bk9.prototype={
e8(){return A.a5(["categoryOptions",new A.aa(C.c8x,new B.bka(),x.Q).a3(0,","),"allowHapticsAndSystemSoundsDuringRecording",!1],x.N,x.z)}}
B.DI.prototype={
R(){return"IosAudioCategoryOption."+this.b}}
B.aAI.prototype={
aPM(d,e,f,g,h,i){var w=this,v=i==null?w.c:i,u=h==null?w.d:h,t=e!=null?e.a:w.e,s=d==null?w.f:d,r=f==null?w.r:f,q=g==null?w.w:g
return new B.aAI(w.a,w.b,v,u,t,s,r,q,w.x,w.y,w.z,w.Q,w.as)},
bZa(d,e,f,g,h){return this.aPM(d,null,e,f,g,h)},
bXm(d){var w=null
return this.aPM(w,d,w,w,w,w)},
e8(){var w=this,v=w.x,u=x.N,t=x.z
return A.a5(["encoder",w.a.b,"bitRate",w.b,"sampleRate",w.c,"numChannels",w.d,"device",null,"autoGain",w.f,"echoCancel",w.r,"noiseSuppress",w.w,"androidConfig",A.a5(["useLegacy",!1,"muteAudio",!1,"manageBluetooth",!0,"audioSource",v.d.b,"speakerphone",v.e,"audioManagerMode",v.f.b],u,t),"iosConfig",w.y.e8(),"audioInterruption",w.z.a,"audioRouteChange",w.Q.a,"streamBufferSize",w.as],u,t)},
n(d){var w=this
return"RecordConfig(\n  encoder: "+w.a.n(0)+",\n  bitRate: "+w.b+",\n  sampleRate: "+w.c+",\n  numChannels: "+w.d+",\n  device: "+A.n(w.e)+",\n  autoGain: "+w.f+",\n  echoCancel: "+w.r+",\n  noiseSuppress: "+w.w+",\n  audioInterruption: "+w.z.n(0)+",\n  audioRouteChange: "+w.Q.n(0)+",\n  streamBufferSize: "+w.as+",\n)"}}
B.Nd.prototype={
ayz(d,e){var w=this.b
if((w.b&4)!==0)return
w.E(0,new B.VB(d,e))
w.aI(0)},
asj(d){var w
if((this.b.b&4)!==0)throw A.y(B.dSc())
w=A.bG(d)
w.toString
this.a.send(w)},
pn(d,e,f){return this.bWi(0,e,f)},
bWi(d,e,f){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o
var $async$pn=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:o=u.b
if((o.b&4)!==0)throw A.y(B.dSc())
t=e!=null
s=!1
if(t)if(e!==1000)s=!(e>=3000&&e<=4999)
if(s)A.aF(A.d1("Invalid argument: "+A.n(e)+", close code must be 1000 or in the range 3000-4999",null))
s=f!=null
if(s&&D.d0.bF(f).length>123)A.aF(A.he(f,"reason","reason must be <= 123 bytes long when encoded as UTF-8"))
o.aI(0)
if(t){o=s
r=e
q=f}else{q=null
r=null
o=!1}if(o){p=t?q:f
if(p==null)p=A.be(p)
u.a.close(r,p)}else{o=u.a
if(t)o.close(e)
else o.close()}return A.j(null,v)}})
return A.k($async$pn,v)},
$idSb:1}
B.FT.prototype={}
B.a_a.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.a_a&&e.a===this.a},
gG(d){return D.b.gG(this.a)}}
B.UX.prototype={
u(d,e){var w,v,u,t
if(e==null)return!1
if(e instanceof B.UX&&e.a.length===this.a.length){for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(u[t]!==w[t])return!1
return!0}return!1},
gG(d){return A.h0(this.a)},
n(d){return"BinaryDataReceived("+A.n(this.a)+")"}}
B.VB.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.VB&&e.a===this.a&&e.b===this.b},
gG(d){return A.h0([this.a,this.b])},
n(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.a_X.prototype={
n(d){var w=this.a
if(w.length===0)return"WebSocketException"
else return"WebSocketException: "+w},
$ibv:1}
B.a_W.prototype={
n(d){var w=this.a
if(w.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+w}}
B.b0B.prototype={
gaOW(){return this.b},
gaOX(){return this.c},
gaV3(d){return this.f.a},
gkm(d){var w=this.r.b
w===$&&A.f()
w=w.b
w===$&&A.f()
return new A.fE(w,A.N(w).i("fE<1>"))},
gis(){var w,v=this,u=v.w
if(u===$){w=v.r.b
w===$&&A.f()
w=w.a
w===$&&A.f()
u=v.w=new B.aWe(v,w)}return u},
b7_(d){d.cZ(new B.b0F(this),new B.b0G(this),x.P)}}
B.aWe.prototype={
pn(d,e,f){var w=this.b
w.d=e
w.e=f
return this.atb(0)},
aI(d){return this.pn(0,null,null)}}
var z=a.updateTypes(["~()","~(@)","a9<C>()","a9<xd>()","~(oL)","c(DI)","bK(dSb)","~(FT)","euY({instrucaoInicial:c?,onErro!~(c),onStatus!~(r5),onTranscricao!~(kP),somenteAudio!C,token!yX})"])
B.dIU.prototype={
$1(d){var w
if(x.f.b(d)){w=J.w(d,"text")
w=A.n(w==null?"":w)}else w=""
return w},
$S:101}
B.dNM.prototype={
$2(d,e){var w,v,u,t
for(w=e.length,v=this.a,u=v.$flags|0,t=0;t<w;++t){u&2&&A.bL(v,9)
v.setUint8(d+t,e.charCodeAt(t))}},
$S:1349}
B.c54.prototype={
$0(){return this.a.b.e4(0)},
$S:2}
B.c55.prototype={
$2(d,e){return null},
$S:30}
B.c57.prototype={
$1(d){var w=0,v=A.l(x.P),u,t=this,s,r
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=t.a
if(r.x||r.w){w=1
break}s=r.b
w=3
return A.b(s.hf(1),$async$$1)
case 3:w=4
return A.b(s.asm(B.e6t(B.eeJ(new Uint8Array(4800))),!1),$async$$1)
case 4:r.f=!1
r.aGT().bZ(new B.c56(r))
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:215}
B.c56.prototype={
$2(d,e){this.a.r=!1},
$S:21}
B.c58.prototype={
$2(d,e){this.a.r=!1},
$S:21}
B.c52.prototype={
$1(d){},
$S:25}
B.c53.prototype={
$1(d){this.a.a=d},
$S:33}
B.c50.prototype={
$1(d){var w=0,v=A.l(x.P),u,t=this,s,r,q
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=t.a
if(q.x){w=1
break}w=3
return A.b(q.c.E(0,B.e6t(t.b)),$async$$1)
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
$S:215}
B.c51.prototype={
$2(d,e){this.a.awl(d,e)},
$S:21}
B.c59.prototype={
$1(d){var w=0,v=A.l(x.P),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.b.aX(0),$async$$1)
case 2:t.c=B.e_5(C.ac7)
t.w=t.f=!1
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:215}
B.c5a.prototype={
$1(d){},
$S:17}
B.dLK.prototype={
$1(d){},
$S:3}
B.bFT.prototype={
$0(){var w=this.a
if(w.as||!w.Q)return
w.IP("inatividade")
w.f.$1("Fechei a conversa depois de quase 2 minutos sem fala para n\xe3o gastar \xe0 toa. Toque em Falar agora para continuar.")
w.lc()
w.d.$1(C.rX)},
$S:0}
B.bFO.prototype={
$1(d){var w=this.a
if(!w.Q)w.aAZ(y.a)
else if(!w.as)w.f.$1("Conex\xe3o inst\xe1vel com o professor ao vivo.")},
$S:33}
B.bFN.prototype={
$0(){var w=this.b.c,v=w==null?null:D.b.q(w)
if(v==null)v=""
w=this.a
if(!w.Q){w.aAZ(v.length!==0?"Sess\xe3o ao vivo recusada: "+v:y.a)
return}w.Q=!1
if(!w.as){if(v.length!==0)w.f.$1(v)
w.d.$1(C.rX)}},
$S:0}
B.bFP.prototype={
$0(){return A.aF(C.ar6)},
$S:185}
B.bFQ.prototype={
$0(){return A.aF(C.ar6)},
$S:185}
B.bFR.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this.a
if(!n.Q||!n.ax||!n.at||n.ay||n.as||d.length===0)return
w=n.cx
v=n.cy.c8q(w.c8p(d),w.r)
for(w=v.a,u=w.length,t=x.N,s=x.G,r=x.z,q=0;p=w.length,q<p;w.length===u||(0,A.I)(w),++q){o=w[q]
p=n.r
if(p!=null)p.gis().a.E(0,D.S.bi(A.a5(["realtimeInput",A.a5(["audio",A.a5(["data",D.lU.gjL().bF(o),"mimeType","audio/pcm;rate=16000"],t,t)],t,s)],t,r),null))}if(p!==0)n.yN()
if(v.b)n.a_Q()},
$S:569}
B.bFS.prototype={
$1(d){var w=this.a
if(!w.as)w.f.$1("O microfone parou de responder. Encerre e tente de novo.")},
$S:33}
B.bT2.prototype={
$1(d){var w=A.c7(J.w(this.a,d))
w=w==null?null:D.l.a8(w)
return w==null?0:w},
$S:92}
B.bT4.prototype={
$2(d,e){var w,v,u,t,s=x.N,r=A.cl(d.gbW(d),s)
r.v(0,e.gbW(e))
s=A.H(s,x.S)
for(r=A.dc(r,r.r,A.N(r).c),w=r.$ti.c;r.t();){v=r.d
if(v==null)v=w.a(v)
u=d.h(0,v)
if(u==null)u=0
t=e.h(0,v)
if(u>(t==null?0:t)){u=d.h(0,v)
u.toString}else{u=e.h(0,v)
u.toString}s.m(0,v,u)}return s},
$S:1351}
B.bT3.prototype={
$2(d,e){return d>e?d:e},
$S:58}
B.bSg.prototype={
$2(d,e){var w=typeof d=="number"?d:A.uA(A.n(d))
return w!=null&&w>0?w:e},
$S:1352}
B.cC3.prototype={
$0(){var w,v,u,t=this
try{w=t.a
v=t.b
u=t.c
w.anF$=v.aUg(u).ju(new B.cC_(w,t.d),new B.cC0(w))
w.anG$=v.aUh(u).ju(new B.cC1(w),new B.cC2())}finally{t.e.kj(0)}},
$S:11}
B.cC_.prototype={
$1(d){var w,v=this.a.Kw$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.bf(u,d)
this.b.$1(d)},
$S:507}
B.cC0.prototype={
$1(d){var w,v=this.a.Kw$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)u.iZ(d)},
$S:17}
B.cC1.prototype={
$1(d){var w,v=this.a.a7c$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.bf(u,d)},
$S:506}
B.cC2.prototype={
$1(d){},
$S:17}
B.cDf.prototype={
$1(d){var w,v,u=this.a.wf$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.E(0,d)},
$S:569}
B.cDh.prototype={
$2(d,e){var w,v,u=this.a.wf$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.eb(d,e)},
$S:21}
B.cDg.prototype={
$0(){var w=this.a,v=w.wf$
w.a7d$=w.wf$=null
if(v!=null)v.aI(0)},
$S:0}
B.b2N.prototype={
$0(){var w=0,v=A.l(x.P),u=1,t=[],s=[],r=this,q,p
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:q=r.a
p=q.b
w=2
return A.b(p.alm(),$async$$0)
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
B.b2S.prototype={
$0(){var w=0,v=A.l(x.r),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(s.D4(),$async$$0)
case 3:r=s
w=4
return A.b($.CJ().MP(s.a,t.b),$async$$0)
case 4:u=r.ak_(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:505}
B.b2T.prototype={
$0(){var w=0,v=A.l(x.T),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b($.CJ().nN(0,s.a),$async$$0)
case 3:r=e
w=4
return A.b(s.D4(),$async$$0)
case 4:u=r
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:511}
B.b2R.prototype={
$0(){return $.CJ().KR(this.a.a)},
$S:142}
B.b2Q.prototype={
$0(){return $.CJ().UE(this.a.a,this.b)},
$S:142}
B.b2P.prototype={
$0(){return $.CJ().M7(this.a.a)},
$S:1353}
B.b2O.prototype={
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
return A.b($.CJ().nN(0,q),$async$$0)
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
B.bT7.prototype={
$1(d){return D.b.aN(D.m.mM(d,16),2,"0")},
$S:32}
B.bka.prototype={
$1(d){return d.b},
$S:z+5}
B.b4C.prototype={
$1(d){this.a.cL(0,this.b)},
$S:13}
B.b4D.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.i9(new B.a_X("Failed to connect WebSocket"))
else this.b.ayz(1006,"error")},
$S:13}
B.b4E.prototype={
$1(d){var w,v,u=this.a.b
if((u.b&4)!==0)return
w=d.data
w.toString
v=A.eh()
if(typeof w==="string")v.b=new B.a_a(A.be(w))
else if(typeof w==="object"&&A.i5(A.ic(w),"ArrayBuffer"))v.b=new B.UX(A.XB(x.i.a(w),0,null))
else throw A.y(A.aS("unexpected message type: "+J.b8(w).n(0)))
u.E(0,v.bk())},
$S:8}
B.b4F.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cL(0,this.b)
this.b.ayz(d.code,d.reason)},
$S:13}
B.b0F.prototype={
$1(d){var w=d.b,v=this.a
new A.fE(w,A.N(w).i("fE<1>")).cP(new B.b0C(v))
w=v.r.a
w===$&&A.f()
w=w.b
w===$&&A.f()
new A.fE(w,A.N(w).i("fE<1>")).EJ(new B.b0D(d),new B.b0E(v,d))
v.f.dL(0)},
$S:z+6}
B.b0C.prototype={
$1(d){var w,v,u,t,s,r=null
A:{w=d instanceof B.a_a
v=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.f()
w=w.a
w===$&&A.f()
w.E(0,v)
break A}w=d instanceof B.UX
u=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.f()
w=w.a
w===$&&A.f()
w.E(0,u)
break A}w=d instanceof B.VB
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
B.b0D.prototype={
$1(d){var w,v,u,t,s,r,q
try{A:{w=d
v=null
s=typeof w=="string"
if(s)v=w
if(s){s=this.a
r=v
if((s.b.b&4)!==0)A.aF(B.dSc())
r=A.bG(r)
r.toString
s.a.send(r)
break A}u=null
s=x.p.b(w)
if(s)u=w
if(s){this.a.asj(u)
break A}t=null
s=x.L.b(w)
if(s)t=w
if(s){this.a.asj(new Uint8Array(A.jb(t)))
break A}s=A.bM("Cannot send "+J.b8(d).n(0))
throw A.y(s)}}catch(q){if(!(A.a1(q) instanceof B.a_W))throw q}},
$S:20}
B.b0E.prototype={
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
if(!(A.a1(p) instanceof B.a_W))throw p
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:2}
B.b0G.prototype={
$1(d){var w,v=d instanceof A.yW?d:new A.a_V(J.a3(d)),u=this.a
u.f.i9(v)
u=u.r.a
u===$&&A.f()
w=u.a
w===$&&A.f()
w.iZ(v)
u=u.a
u===$&&A.f()
u.aI(0)},
$S:33};(function installTearOffs(){var w=a.installStaticTearOff,v=a._instance_0u,u=a._instance_1u
w(B,"edr",0,null,["$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token"],["eLk"],8,0)
var t
v(t=B.aCM.prototype,"gbA1","aEA",0)
u(t,"gbcn","bco",1)
v(t=B.as3.prototype,"gc3H","u2",2)
v(t,"gaXS","uz",3)
u(t,"gbsj","bsk",4)})();(function inheritance(){var w=a.mixin,v=a.inheritMany,u=a.inherit
v(A.Q,[B.brc,B.NZ,B.c5_,B.aCM,B.ae4,B.YR,B.bvE,B.kP,B.yX,B.rZ,B.aDH,B.bUJ,B.cBZ,B.cDe,B.aGA,B.bEW,B.b0W,B.bk9,B.aAI,B.Nd,B.FT,B.a_X])
v(A.fk,[B.r5,B.b0R,B.b1P,B.b1O,B.DI])
v(A.c0,[B.dIU,B.c57,B.c52,B.c53,B.c50,B.c59,B.c5a,B.dLK,B.bFO,B.bFR,B.bFS,B.bT2,B.cC_,B.cC0,B.cC1,B.cC2,B.cDf,B.bT7,B.bka,B.b4C,B.b4D,B.b4E,B.b4F,B.b0F,B.b0C,B.b0D,B.b0G])
v(A.cK,[B.dNM,B.c55,B.c56,B.c58,B.c51,B.bT4,B.bT3,B.bSg,B.cDh])
u(B.aDI,A.k0)
u(B.aLg,B.aDI)
v(A.ck,[B.c54,B.bFT,B.bFN,B.bFP,B.bFQ,B.cC3,B.cDg,B.b2N,B.b2S,B.b2T,B.b2R,B.b2Q,B.b2P,B.b2O,B.b0E])
u(B.aGB,B.aGA)
u(B.aGC,B.aGB)
u(B.as3,B.aGC)
v(B.FT,[B.a_a,B.UX,B.VB])
u(B.a_W,B.a_X)
u(B.b0B,A.acU)
u(B.aWe,A.NI)
w(B.aGA,B.bUJ)
w(B.aGB,B.cBZ)
w(B.aGC,B.cDe)})()
A.bE(b.typeUniverse,JSON.parse('{"aLg":{"k0":[],"lZ":[]},"rZ":{"bv":[]},"aDI":{"k0":[],"lZ":[]},"Nd":{"dSb":[]},"a_a":{"FT":[]},"UX":{"FT":[]},"VB":{"FT":[]},"a_X":{"bv":[]},"a_W":{"bv":[]},"aWe":{"hh":["@"]}}'))
var y={a:"N\xe3o foi poss\xedvel conectar ao professor ao vivo."}
var x=(function rtii(){var w=A.K
return{g:w("xd"),E:w("Nd"),d:w("A7<@>"),M:w("a2<c,Q>"),w:w("a2<c,c>"),J:w("a2<c,U>"),_:w("a9<@>"),B:w("a9<c?>"),x:w("a9<~>"),O:w("q<a9<~>>"),A:w("q<V<c,Q>>"),m:w("q<V<c,c>>"),s:w("q<c>"),a:w("q<ia>"),o:w("aQ"),j:w("L<@>"),L:w("L<o>"),G:w("V<c,c>"),f:w("V<@,@>"),Q:w("aa<DI,c>"),i:w("AV"),P:w("bK"),K:w("Q"),b:w("aDH"),r:w("c4<ia>"),N:w("c"),p:w("ia"),W:w("FT"),Y:w("eW<oL>"),U:w("eW<wj>"),l:w("eW<ia>"),V:w("bC<Nd>"),c:w("bC<@>"),h:w("bC<~>"),C:w("re<aQ>"),e:w("aT<Nd>"),k:w("aT<@>"),D:w("aT<~>"),y:w("C"),z:w("@"),S:w("o"),X:w("Q?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.alI={text:0}
C.b1h=new A.b2(11e7)
C.yY=w([],x.a)
C.a0P=new B.NZ(!1,C.yY,"","",!1,!1,!1,null,!1)
C.bzt=new B.DI(3,"defaultToSpeaker")
C.bzs=new B.DI(2,"allowBluetooth")
C.bzu=new B.DI(5,"allowBluetoothA2DP")
C.c8x=w([C.bzt,C.bzs,C.bzu],A.K("q<DI>"))
C.ac7=w([],A.K("q<lZ>"))
C.d5T={model:0,generationConfig:1,systemInstruction:2,inputAudioTranscription:3,outputAudioTranscription:4,contextWindowCompression:5,realtimeInputConfig:6}
C.d7V={responseModalities:0,maxOutputTokens:1,thinkingConfig:2,speechConfig:3}
C.c5Z=w(["AUDIO"],x.s)
C.d9_={thinkingLevel:0}
C.d_y=new A.a2(C.d9_,["MINIMAL"],x.w)
C.d8i={languageCode:0,voiceConfig:1}
C.d8I={prebuiltVoiceConfig:0}
C.d9h={voiceName:0}
C.d_l=new A.a2(C.d9h,["Charon"],x.w)
C.cZ7=new A.a2(C.d8I,[C.d_l],A.K("a2<c,V<c,c>>"))
C.cUk=new A.a2(C.d8i,["pt-BR",C.cZ7],x.M)
C.cW2=new A.a2(C.d7V,[C.c5Z,1250,C.d_y,C.cUk],x.M)
C.d8G={parts:0}
C.cV0=new A.a2(C.alI,["Voc\xea \xe9 o Professor Jur\xeddico do Estudos Jur\xeddicos. Fale sempre em portugu\xeas do Brasil, com voz masculina, linguagem simples e direta. Responda normalmente em 20 a 40 segundos: ideia central, exemplo curto e uma pergunta ou fechamento. S\xf3 alongue se o aluno pedir. N\xe3o invente lei, artigo, s\xfamula ou julgado; se n\xe3o souber, diga que precisa conferir. Em imagem de estudo, diga o tema e explique o que est\xe1 vis\xedvel; se n\xe3o for estudo, pe\xe7a com bom humor para apontar para livro, slide, caderno ou tela."],x.w)
C.cdU=w([C.cV0],x.m)
C.cTA=new A.a2(C.d8G,[C.cdU],A.K("a2<c,L<V<c,c>>>"))
C.d8j={languageCodes:0}
C.cPA=w(["pt-BR"],x.s)
C.alb=new A.a2(C.d8j,[C.cPA],A.K("a2<c,L<c>>"))
C.d91={triggerTokens:0,slidingWindow:1}
C.d8Y={targetTokens:0}
C.cZ6=new A.a2(C.d8Y,["5000"],x.w)
C.cZf=new A.a2(C.d91,["10000",C.cZ6],x.M)
C.d7a={automaticActivityDetection:0,activityHandling:1,turnCoverage:2}
C.d8g={disabled:0,startOfSpeechSensitivity:1,endOfSpeechSensitivity:2,prefixPaddingMs:3,silenceDurationMs:4}
C.cUv=new A.a2(C.d8g,[!1,"START_SENSITIVITY_HIGH","END_SENSITIVITY_LOW",200,800],x.M)
C.d_5=new A.a2(C.d7a,[C.cUv,"START_OF_ACTIVITY_INTERRUPTS","TURN_INCLUDES_ONLY_ACTIVITY"],x.M)
C.cUo=new A.a2(C.d5T,["models/gemini-live-1",C.cW2,C.cTA,C.alb,C.alb,C.cZf,C.d_5],A.K("a2<c,@>"))
C.Rb={TEXT:0,AUDIO:1,IMAGE:2,VIDEO:3,DOCUMENT:4}
C.cW3=new A.a2(C.Rb,[0.75,3,1,1,0.75],x.J)
C.cW4=new A.a2(C.Rb,[0.0375,0.15,0.05,0.05,0.0375],x.J)
C.cW5=new A.a2(C.Rb,[4.5,12,4.5,4.5,4.5],x.J)
C.A2=new B.r5(0,"inativo")
C.pF=new B.r5(1,"conectando")
C.kV=new B.r5(2,"ouvindo")
C.jX=new B.r5(3,"falando")
C.wi=new B.r5(4,"erro")
C.rX=new B.r5(5,"encerrado")
C.ar6=new B.rZ(y.a)
C.ar7=new B.rZ("N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo.")
C.dsH=new B.rZ("Sess\xe3o encerrada.")
C.aBg=new B.b0R(7,"voiceCommunication")
C.aEb=new B.b1P(3,"modeInCommunication")
C.aBv=new B.b0W(C.aBg,!0,C.aEb)
C.aMx=new B.bk9()
C.aE5=new B.b1O(1,"pause")
C.dFu=new B.aAI(D.aE4,128e3,16e3,1,null,!0,!0,!0,C.aBv,C.aMx,C.aE5,D.VO,4096)
C.S3=new B.YR(C.yY,!1)
C.f3Q=new B.ae4(0,0,0,0,0,D.jR,D.jR,D.jR)})();(function staticFields(){$.dCB=null})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eYB","eh5",()=>A.e2Q())})()};
(a=>{a["sXq1s4RWnkBKIMe4YZboViXDlOo="]=a.current})($__dart_deferred_initializers__);