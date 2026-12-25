((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={br8:function br8(){var _=this
_.d=0.004
_.e=1
_.f=0
_.r=!1
_.w=0},
dVW(d){return d?"Precisamos da sua c\xe2mera e microfone. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe C\xe2mera e Microfone em Permitir.":"Precisamos da permiss\xe3o do microfone para voc\xea conversar com o professor. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe Microfone em Permitir."},
dM_(d,e,f,g){return B.eQu(d,e,f,g)},
eQu(d,e,f,g){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$dM_=A.h(function(h,i){if(h===1){s.push(i)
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
return A.b(n.kc("me-explique-token",A.a5(["acao","uso","sessaoId",f,"uso",g.aE(),"duracaoSegundos",d,"motivo",e],m,x.K),l).aF(0,D.eZ),$async$dM_)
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
return A.k($async$dM_,v)},
eNK(d){var w,v,u,t,s,r,q,p,o,n,m,l=d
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
m=A.ds(m,"audio",0)}if(m)try{J.be(w,D.mZ.bF(A.bd(J.w(v,"data"))))}catch(u){}}t=new B.dIU()
return new B.NZ(!1,w,t.$1(q.h(r,"inputTranscription")),t.$1(q.h(r,"outputTranscription")),J.A(q.h(r,"interrupted"),!0),J.A(q.h(r,"turnComplete"),!0),J.A(q.h(r,"generationComplete"),!0),s,!1)},
eeJ(d){var w,v=new DataView(new ArrayBuffer(44)),u=new B.dNN(v)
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
return new B.aLe(d,null,null,w)},
e6m(d){var w=A.pe(),v=B.e_5(C.ac9),u=$.x8()
return new B.c4X(d,w,v,new A.Cb(u),A.dt(null,x.H))},
edo(){var w=$.dCA;(w==null?$.dCA=B.e6m(new B.dLL()):w).amX()},
eLj(d,e,f,g,h,i){return new B.aCK(i,h,d,f,g,e,new B.br8(),new B.bvA(A.a([],x.a)),C.f3N)},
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
dNN:function dNN(d){this.a=d},
aLe:function aLe(d,e,f,g){var _=this
_.Q=d
_.r=null
_.c=e
_.d=f
_.a=g
_.b=null},
c4X:function c4X(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.z=_.y=_.x=_.w=_.r=_.f=!1},
c51:function c51(d){this.a=d},
c52:function c52(){},
c54:function c54(d){this.a=d},
c53:function c53(d){this.a=d},
c55:function c55(d){this.a=d},
c5_:function c5_(){},
c50:function c50(d){this.a=d},
c4Y:function c4Y(d,e){this.a=d
this.b=e},
c4Z:function c4Z(d){this.a=d},
c56:function c56(d){this.a=d},
c57:function c57(){},
dLL:function dLL(){},
aCK:function aCK(d,e,f,g,h,i,j,k,l){var _=this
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
bFP:function bFP(d){this.a=d},
bFK:function bFK(d){this.a=d},
bFJ:function bFJ(d,e){this.a=d
this.b=e},
bFL:function bFL(){},
bFM:function bFM(){},
bFN:function bFN(d){this.a=d},
bFO:function bFO(d){this.a=d},
dTK(d){var w,v,u,t,s,r,q,p=A.H(x.N,x.S)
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
w=new B.bSZ(d)
v=J.P(d)
u=new B.ae4(w.$1("promptTokenCount"),w.$1("cachedContentTokenCount"),w.$1("responseTokenCount"),w.$1("thoughtsTokenCount"),w.$1("totalTokenCount"),B.dTK(v.h(d,"promptTokensDetails")),B.dTK(v.h(d,"cacheTokensDetails")),B.dTK(v.h(d,"responseTokensDetails")))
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
bSZ:function bSZ(d){this.a=d},
bT0:function bT0(){},
bT_:function bT_(){},
YQ:function YQ(d,e){this.a=d
this.b=e},
bvA:function bvA(d){var _=this
_.d=d
_.f=_.e=0
_.w=_.r=!1},
e5q(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.S.bx(0,o,null)}catch(w){o=null}v=x.f
if(!v.b(o))throw A.y(C.ar9)
u=J.w(o,"token")
t=D.b.q(A.n(u==null?"":u))
u=J.w(o,"modelo")
if(u==null)u=J.w(o,"model")
s=D.b.q(A.n(u==null?"":u))
if(t.length===0||s.length===0)throw A.y(C.ar9)
r=J.w(o,"setup")
u=new B.bSc()
q=A.c7(J.w(o,"limiteSegundos"))
p=q==null?null:D.l.a8(q)
if(p==null)p=300
v=v.b(r)?A.bQ(r,x.N,x.z):null
q=J.w(o,"sessaoId")
return new B.yW(t,v,D.b.q(A.n(q==null?"":q)),D.m.U(p,30,300),u.$2(J.w(o,"alertaCustoUsd"),0.1),u.$2(J.w(o,"tetoCustoUsd"),0.15))},
bw9(d){return new B.rZ(d)},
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
bSc:function bSc(){},
rZ:function rZ(d){this.a=d},
e_5(d){var w,v=A.bli(!1),u=A.dPA()
u.ec(0,0,0)
w=D.l5.x0()
return new A.a63(v,d,!0,u,w)},
aDG:function aDG(){},
aDF:function aDF(d,e,f){this.d=d
this.e=e
this.f=f},
elm(){var w=null,v=A.vZ(w,x.d)
v=new B.as1(B.eyd(),new B.bES(v),w,w,w,w,w,w,w,w,A.cy(0,0,300,0,0))
v.b71()
return v},
bUF:function bUF(){},
cBW:function cBW(){},
cC0:function cC0(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cBX:function cBX(d,e){this.a=d
this.b=e},
cBY:function cBY(d){this.a=d},
cBZ:function cBZ(d){this.a=d},
cC_:function cC_(){},
cDb:function cDb(){},
cDc:function cDc(d){this.a=d},
cDe:function cDe(d){this.a=d},
cDd:function cDd(d){this.a=d},
as1:function as1(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=$
_.d=null
_.wf$=f
_.a7d$=g
_.Kv$=h
_.anE$=i
_.a7c$=j
_.anF$=k
_.anD$=l
_.c0E$=m
_.ccs$=n},
b2J:function b2J(d){this.a=d},
b2O:function b2O(d,e){this.a=d
this.b=e},
b2P:function b2P(d){this.a=d},
b2N:function b2N(d){this.a=d},
b2M:function b2M(d,e){this.a=d
this.b=e},
b2L:function b2L(d){this.a=d},
b2K:function b2K(d){this.a=d},
aGy:function aGy(){},
aGz:function aGz(){},
aGA:function aGA(){},
bES:function bES(d){this.b=0
this.c=d},
eyd(){var w,v,u,t=J.iw(16,x.S)
for(w=0;w<16;++w)t[w]=$.eh5().ke(256)
t[6]=t[6]&15|64
t[8]=t[8]&63|128
v=new A.aa(t,new B.bT3(),A.a0(t).i("aa<1,c>")).hN(0)
u=D.b.Z(v,0,8)+"-"+D.b.Z(v,8,12)+"-"+D.b.Z(v,12,16)+"-"+D.b.Z(v,16,20)+"-"+D.b.Z(v,20,32)
return u.charCodeAt(0)==0?u:u},
bT3:function bT3(){},
b0S:function b0S(d,e,f){this.d=d
this.e=e
this.f=f},
b0N:function b0N(d,e){this.a=d
this.b=e},
b1L:function b1L(d,e){this.a=d
this.b=e},
b1K:function b1K(d,e){this.a=d
this.b=e},
bk5:function bk5(){},
bk6:function bk6(){},
DG:function DG(d,e){this.a=d
this.b=e},
aAG:function aAG(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
dOY(d,e){return B.elR(d,e)},
elR(d,e){var w=0,v=A.l(x.E),u,t,s,r,q,p,o
var $async$dOY=A.h(function(f,g){if(f===1)return A.i(g,v)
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
else if(J.A(q.readyState,2)||J.A(q.readyState,3))o.i8(new B.a_W("Unexpected WebSocket state: "+A.n(q.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.re(q,"open",!1,x.C).gN(0).b3(new B.b4y(o,p),x.H)
s=x.C
r=x.H
new A.re(q,"error",!1,s).gN(0).b3(new B.b4z(o,p),r)
A.G2(q,"message",new B.b4A(p),!1,x.o)
new A.re(q,"close",!1,s).gN(0).b3(new B.b4B(o,p),r)
u=t
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dOY,v)},
Nd:function Nd(d,e){this.a=d
this.b=e},
b4y:function b4y(d,e){this.a=d
this.b=e},
b4z:function b4z(d,e){this.a=d
this.b=e},
b4A:function b4A(d){this.a=d},
b4B:function b4B(d,e){this.a=d
this.b=e},
dSd(){return new B.a_V("Connection Closed")},
FS:function FS(){},
a_9:function a_9(d){this.a=d},
UW:function UW(d){this.a=d},
VA:function VA(d,e){this.a=d
this.b=e},
a_W:function a_W(d){this.a=d},
a_V:function a_V(d){this.a=d},
el_(d){var w=new B.b0x(new A.bC(new A.aT($.b9,x.D),x.h),A.e3K(!1,!0,x.X))
w.b7_(d)
return w},
b0x:function b0x(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.f=d
_.r=e
_.w=$},
b0B:function b0B(d){this.a=d},
b0y:function b0y(d){this.a=d},
b0z:function b0z(d){this.a=d},
b0A:function b0A(d,e){this.a=d
this.b=e},
b0C:function b0C(d){this.a=d},
aWc:function aWc(d,e){this.b=d
this.a=e}},C,E
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[123],B)
C=c[869]
E=c[202]
B.br8.prototype={
c8q(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.length,d=e/2|0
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
$.GY().sB(0,e)
$.GX().sB(0,f.r)
return m},
aaa(){var w=this
w.d=0.004
w.e=1
w.f=0
w.r=!1
w.w=0
$.GY().sB(0,0)
$.GX().sB(0,!1)}}
B.r5.prototype={
R(){return"StatusProfessorLive."+this.b}}
B.NZ.prototype={}
B.aLe.prototype={
aqe(d){var w=0,v=A.l(x.b),u,t=this,s
var $async$aqe=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=t.Q
u=new B.aDF(0,"audio/wav",A.dRM(D.bm.dV(s,0,s.length),x.L))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aqe,v)}}
B.c4X.prototype={
awk(d,e){var w=this
if(w.y||w.x)return
w.y=!0
w.a.$1("A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.")},
aGS(){var w=A.eSi(new B.c51(this),new B.c52(),null,null,x.x)
w.toString
return w},
amX(){var w=this
if(w.x||w.r||w.w)return
w.r=!0
w.e=w.e.b3(new B.c54(w),x.P).bZ(new B.c55(w))},
a9C(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$a9C=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.amX()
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
HP(){return this.bxT()},
bxT(){var w=0,v=A.l(x.X),u,t=this,s,r
var $async$HP=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r={}
r.a=null
s=x.H
w=3
return A.b(A.dQl(A.a([t.aGS().cZ(new B.c5_(),new B.c50(r),x.P),A.fK(D.i8,null,s)],x.O),s),$async$HP)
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
return A.b(u.b.asl(u.c,!1),$async$C4)
case 4:case 3:t=u.b
s=t.k3
w=(s.e.b!==D.bg?s.gB(0):null).a.a===D.mD?5:6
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
break}if(!r.w){r.amX()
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
r.awk(p,o)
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
bU1(d){var w
if(this.x||d.length===0)return
w=this.d
w.E(0,d)
if(w.gD(w)>=28800)this.azI()},
azI(){var w,v=this,u=v.d.aVX()
if(u.length===0)return
v.w=!0
w=B.eeJ(u)
v.e=v.e.b3(new B.c4Y(v,w),x.P).bZ(new B.c4Z(v))},
c3h(){var w=this
w.d.a6(0)
w.e=w.e.b3(new B.c56(w),x.P).bZ(new B.c57())},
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
B.aCK.prototype={
gvF(){var w,v,u=this.z
if(u===$){w=this.f
v=$.dCA
if(v==null)v=B.e6m(w)
$.dCA=null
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
return A.b(r.c2f(),$async$zN)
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
case 5:if(!q)throw A.y(B.bw9(B.dVW(!s.b)))
w=7
return A.b(s.gvF().a9C(),$async$zN)
case 7:s.dx=new A.aL(Date.now(),0,!1)
w=8
return A.b(s.OB(),$async$zN)
case 8:s.yN()
o=s.c
if(o==null)o="Estou apontando a c\xe2mera agora. Diga em uma frase o que voc\xea est\xe1 vendo e comece a explicar se for material de estudo."
n.$1(C.jX)
s.aQP(o,!0)
s.ch=A.cB(D.CT,s.gbA2())
w=9
return A.b(s.a14(r),$async$zN)
case 9:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$zN,v)},
OB(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p
var $async$OB=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:if(s.as)throw A.y(C.dsG)
u=3
w=6
return A.b(s.Nj("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained"),$async$OB)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
r=A.a1(p)
w=7
return A.b(s.Hu(),$async$OB)
case 7:if(s.as)throw p
throw A.y(B.bw9(r instanceof B.rZ?r.a:y.a))
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$OB,v)},
aEz(){var w=this,v=w.ch
if(v!=null)v.T(0)
w.ch=null
if(!w.ax){w.cx.aaa()
w.cy.E8()}w.ax=!0},
gbnx(){var w=this.dx
if(w==null)return 0
return D.m.U(D.m.ah(new A.aL(Date.now(),0,!1).d1(w).a,1e6),0,3600)},
IO(d){var w=this.db
if(w.gpT())return
B.dM_(this.gbnx(),d,this.a.d,w)},
yN(){var w=this,v=w.CW
if(v!=null)v.T(0)
if(w.as||!w.Q)return
w.CW=A.cB(C.b1k,new B.bFP(w))},
bcq(d){var w,v,u=this
if(d==null)return
w=u.db.c4H(d)
u.db=w
v=w.gbZI()
if(!u.dy&&v>=u.a.f){u.dy=!0
u.IO("alerta_custo")}if(!u.fr&&v>=u.a.r){u.fr=!0
u.IO("teto_custo")
u.f.$1("Fechei esta conversa ao atingir o teto de custo da sess\xe3o. Toque em Falar agora para come\xe7ar outra.")
u.lc()
u.d.$1(C.rX)}},
a_P(){var w,v
if(!this.Q||this.as)return
w=this.r
if(w!=null){v=x.N
w.gir().a.E(0,D.S.bi(A.a5(["realtimeInput",A.a5(["audioStreamEnd",!0],v,x.y)],v,x.z),null))}},
Nj(d){return this.bah(d)},
bah(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$Nj=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=u.a
p=u.r=B.el_(B.dOY(A.d5(d+"?access_token="+A.hH(2,q.a,D.aU,!1),0,null),null))
u.id=new A.bC(new A.aT($.b9,x.D),x.h)
t=p.r.b
t===$&&A.f()
t=t.b
t===$&&A.f()
u.w=new A.fE(t,A.N(t).i("fE<1>")).hb(u.gbco(),new B.bFJ(u,p),new B.bFK(u))
w=2
return A.b(p.f.a.lq(0,D.f_,new B.bFL()),$async$Nj)
case 2:t=p.gir()
s=q.c
if(s==null)s=C.cUp
q=x.N
r=x.z
t.a.E(0,D.S.bi(A.a5(["setup",A.bQ(s,q,r)],q,r),null))
w=3
return A.b(u.id.a.lq(0,D.f_,new B.bFM()),$async$Nj)
case 3:return A.j(null,v)}})
return A.k($async$Nj,v)},
aAY(d){var w=this.id
if(w!=null&&(w.a.a&30)===0)w.i8(new B.rZ(d))},
bcp(d){var w,v,u,t,s,r,q,p=this,o=B.eNK(d)
p.bcq(o.w)
if(o.x){p.IO("go_away")
p.f.$1("O servi\xe7o de voz encerrou esta sess\xe3o. Toque em Falar agora para continuar.")
p.lc()
p.d.$1(C.rX)
return}if(o.a){p.Q=!0
p.d.$1(C.kV)
w=p.id
if(w!=null&&(w.a.a&30)===0)w.dL(0)
return}for(v=o.b,u=v.length,t=p.d,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){r=v[s]
p.gvF().bU1(r)
p.yN()
t.$1(C.jX)}p.fy=p.fy+o.c
p.go=p.go+o.d
if(o.e){p.gvF().c3h()
t.$1(C.kV)}v=o.f
if(v||o.r){u=p.gvF()
q=u.d
if(q.gbz(q))u.azI()
u=D.b.q(p.fy)
if(u.length!==0){p.e.$1(new B.kO("aluno",E.ebv(u),0))
p.fy=""}u=D.b.q(p.go)
if(u.length!==0){p.e.$1(new B.kO("professor",u,0))
p.go=""}if(v){p.aEz()
p.IO("turno")
p.yN()
t.$1(C.kV)}}},
a14(d){return this.bxS(d)},
bxS(d){var w=0,v=A.l(x.H),u=this
var $async$a14=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(d.q_(C.dFt),$async$a14)
case 2:u.y=f.ju(new B.bFN(u),new B.bFO(u))
return A.j(null,v)}})
return A.k($async$a14,v)},
aQP(d,e){var w,v,u,t=this
if(!t.Q||t.as||t.ay)return
w=t.r
if(w!=null){v=x.N
u=x.K
w.gir().a.E(0,D.S.bi(A.a5(["clientContent",A.a5(["turns",A.a([A.a5(["role","user","parts",A.a([A.a5(["text",d],v,v)],x.m)],v,u)],x.A),"turnComplete",!0],v,u)],v,x.z),null))}t.yN()
if(!e)t.d.$1(C.jX)},
aQO(d){return this.aQP(d,!1)},
aQN(d,e){var w,v,u=this
if(!u.Q||u.as||u.ay||d.length===0)return
w=u.r
if(w!=null){v=x.N
w.gir().a.E(0,D.S.bi(A.a5(["realtimeInput",A.a5(["video",A.a5(["data",D.lU.gjL().bF(d),"mimeType",e],v,v)],v,x.G)],v,x.z),null))}u.yN()},
c07(d){return this.aQN(d,"image/jpeg")},
aNP(){var w=this,v=w.at
w.at=!v
if(v){if(w.cy.E8())w.a_P()
$.GY().sB(0,0)
$.GX().sB(0,!1)}else{w.cx.aaa()
w.cy.E8()
w.yN()}return w.at},
TS(d){return this.bZX(d)},
bZX(d){var w=0,v=A.l(x.H),u=this
var $async$TS=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:u.ay=d
w=d?2:4
break
case 2:if(u.cy.E8())u.a_P()
$.GY().sB(0,0)
$.GX().sB(0,!1)
w=5
return A.b(u.gvF().a9l(),$async$TS)
case 5:w=3
break
case 4:u.cx.aaa()
u.cy.E8()
u.yN()
w=6
return A.b(u.gvF().aar(),$async$TS)
case 6:case 3:return A.j(null,v)}})
return A.k($async$TS,v)},
Hu(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$Hu=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:o=s.w
o=o==null?null:o.T(0)
w=2
return A.b(x.x.b(o)?o:A.db(o,x.H),$async$Hu)
case 2:s.w=null
u=4
o=s.r
o=o==null?null:o.gir().aI(0)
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
if(o.E8())r.a_P()
if(!r.fx){r.fx=!0
r.IO(r.fr?"teto_custo":"encerrada")}r.as=!0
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
c4H(d){var w=this,v=new B.bT0(),u=new B.bT_()
return new B.ae4(u.$2(w.a,d.a),u.$2(w.b,d.b),u.$2(w.c,d.c),u.$2(w.d,d.d),u.$2(w.e,d.e),v.$2(w.f,d.f),v.$2(w.r,d.r),v.$2(w.w,d.w))},
gbZI(){var w,v,u,t,s,r,q,p,o=this,n=o.f,m=A.ck(n.gbW(n),x.N),l=o.r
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
q=C.cW4.h(0,u)
if(q==null)q=0.75
u=C.cW5.h(0,u)
if(u==null)u=0.0375
w=w+r*q/1e6+s*u/1e6}n=o.w
if(n.gad(n)){n=o.c
w+=n*12/1e6}else{for(n=n.gbV(n),n=n.gS(n),p=0;n.t();){m=n.gC(n)
l=m.b
p+=l
m=C.cW6.h(0,m.a)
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
B.YQ.prototype={}
B.bvA.prototype={
c8r(d,e){var w,v,u=this
if(d.length===0)return C.RY
if(u.r){if(e)u.f=5
else{w=u.f
if(w>0)u.f=w-1}v=A.a([d],x.a)
if(!e&&u.f===0){u.r=!1
u.e=0
D.c.a6(u.d)
if(u.w){u.w=!1
return new B.YQ(v,!0)}}return new B.YQ(v,!1)}w=u.d
w.push(d)
while(w.length>5)D.c.iE(w,0)
if(!e){u.e=0
while(w.length>3)D.c.iE(w,0)
return C.RY}if(++u.e<2)return C.RY
u.w=u.r=!0
u.f=5
v=A.G(w,x.p)
D.c.a6(w)
return new B.YQ(v,!1)},
E8(){var w=this,v=w.w
w.w=w.r=!1
w.f=w.e=0
D.c.a6(w.d)
return v}}
B.kO.prototype={}
B.yW.prototype={}
B.rZ.prototype={
n(d){return this.a},
$ibv:1}
B.aDG.prototype={
iL(){var w=0,v=A.l(x.H),u=this,t,s
var $async$iL=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.ac1(),$async$iL)
case 2:w=3
return A.b(u.aqe(0),$async$iL)
case 3:t=e
w=u.r==null?4:5
break
case 4:w=6
return A.b(D.JT.pj(t.f).hN(0),$async$iL)
case 6:s=e
u.r=A.d5("data:"+t.e+";base64,"+s,0,null)
case 5:return A.j(null,v)}})
return A.k($async$iL,v)},
D8(){return new A.Yr(null,J.a3(this.r),null,this.a)}}
B.aDF.prototype={}
B.bUF.prototype={
bOf(d,e){var w=this.anD$
if(w!=null)w.T(0)
return},
a_D(){var w=0,v=A.l(x.H),u=this,t
var $async$a_D=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.anD$
if(t!=null)t.T(0)
t=A.db(null,x.z)
w=2
return A.b(t,$async$a_D)
case 2:u.c0E$=null
return A.j(null,v)}})
return A.k($async$a_D,v)}}
B.cBW.prototype={
bEs(d,e,f,g){var w,v=this,u=null
v.Kv$=new A.eV(u,u,x.Y)
v.a7c$=new A.eV(u,u,x.U)
g.alk().fi(new B.cC0(v,d,e,f,g))
w=v.Kv$
w.toString
return new A.e3(w,A.N(w).i("e3<1>"))},
BO(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$BO=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=u.anE$
r=r==null?null:r.T(0)
t=x.H
s=x.x
w=2
return A.b(s.b(r)?r:A.db(r,t),$async$BO)
case 2:u.anE$=null
r=u.anF$
r=r==null?null:r.T(0)
w=3
return A.b(s.b(r)?r:A.db(r,t),$async$BO)
case 3:u.anF$=null
r=u.Kv$
r=r==null?null:r.aI(0)
t=x.z
s=x._
w=4
return A.b(s.b(r)?r:A.db(r,t),$async$BO)
case 4:u.Kv$=null
r=u.a7c$
r=r==null?null:r.aI(0)
w=5
return A.b(s.b(r)?r:A.db(r,t),$async$BO)
case 5:u.a7c$=null
return A.j(null,v)}})
return A.k($async$BO,v)}}
B.cDb.prototype={
ak_(d){return this.bOp(d)},
bOp(d){var w=0,v=A.l(x.r),u,t=this,s
var $async$ak_=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(t.wf$==null)t.wf$=new A.eV(null,null,x.l)
t.a7d$=d.hb(new B.cDc(t),new B.cDd(t),new B.cDe(t))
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
B.as1.prototype={
b71(){var w=new B.b2J(this).$0()
this.c!==$&&A.c_()
this.c=w},
q_(d){var w=this
if(w.d==null)w.d=w.bEs($.CI(),w.a,w.gbsk(),w.b)
return w.qq(new B.b2O(w,d),x.r)},
aX(d){return this.qq(new B.b2P(this),x.T)},
u2(){return this.qq(new B.b2N(this),x.y)},
c2f(){return this.qq(new B.b2M(this,!0),x.y)},
uz(){return this.qq(new B.b2L(this),x.g)},
p(){return this.qq(new B.b2K(this),x.H)},
bsl(d){var w,v=this
switch(d.a){case 0:case 2:w=v.anD$
if(w!=null)w.T(0)
break
case 1:v.bOf(v.gc3I(),v.gaXS())
break}},
qq(d,e){return this.bLo(d,e,e)},
bLo(d,e,f){var w=0,v=A.l(f),u,t=2,s=[],r=[],q=this,p,o
var $async$qq=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=q.c
o===$&&A.f()
w=3
return A.b(o,$async$qq)
case 3:o=q.b
w=4
return A.b(o.alk(),$async$qq)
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
B.aGy.prototype={}
B.aGz.prototype={}
B.aGA.prototype={}
B.bES.prototype={
alk(){var w=new A.aT($.b9,x.k),v=new A.bC(w,x.c),u=this.b+1
if(u<=1){this.b=u
v.dL(0)}else this.c.iK(0,v)
return w},
kj(d){var w,v=this,u=v.b
if(u===0)throw A.y(A.aS("Unable to release semaphore."));--u
v.b=u
w=v.c
if(!w.gad(0)){v.b=u+1
w.uj().dL(0)}}}
B.b0S.prototype={}
B.b0N.prototype={
R(){return"AndroidAudioSource."+this.b}}
B.b1L.prototype={
R(){return"AudioManagerMode."+this.b}}
B.b1K.prototype={
R(){return"AudioInterruptionMode."+this.b}}
B.bk5.prototype={
e8(){return A.a5(["categoryOptions",new A.aa(C.c8y,new B.bk6(),x.Q).a3(0,","),"allowHapticsAndSystemSoundsDuringRecording",!1],x.N,x.z)}}
B.DG.prototype={
R(){return"IosAudioCategoryOption."+this.b}}
B.aAG.prototype={
aPM(d,e,f,g,h,i){var w=this,v=i==null?w.c:i,u=h==null?w.d:h,t=e!=null?e.a:w.e,s=d==null?w.f:d,r=f==null?w.r:f,q=g==null?w.w:g
return new B.aAG(w.a,w.b,v,u,t,s,r,q,w.x,w.y,w.z,w.Q,w.as)},
bZb(d,e,f,g,h){return this.aPM(d,null,e,f,g,h)},
bXn(d){var w=null
return this.aPM(w,d,w,w,w,w)},
e8(){var w=this,v=w.x,u=x.N,t=x.z
return A.a5(["encoder",w.a.b,"bitRate",w.b,"sampleRate",w.c,"numChannels",w.d,"device",null,"autoGain",w.f,"echoCancel",w.r,"noiseSuppress",w.w,"androidConfig",A.a5(["useLegacy",!1,"muteAudio",!1,"manageBluetooth",!0,"audioSource",v.d.b,"speakerphone",v.e,"audioManagerMode",v.f.b],u,t),"iosConfig",w.y.e8(),"audioInterruption",w.z.a,"audioRouteChange",w.Q.a,"streamBufferSize",w.as],u,t)},
n(d){var w=this
return"RecordConfig(\n  encoder: "+w.a.n(0)+",\n  bitRate: "+w.b+",\n  sampleRate: "+w.c+",\n  numChannels: "+w.d+",\n  device: "+A.n(w.e)+",\n  autoGain: "+w.f+",\n  echoCancel: "+w.r+",\n  noiseSuppress: "+w.w+",\n  audioInterruption: "+w.z.n(0)+",\n  audioRouteChange: "+w.Q.n(0)+",\n  streamBufferSize: "+w.as+",\n)"}}
B.Nd.prototype={
ayy(d,e){var w=this.b
if((w.b&4)!==0)return
w.E(0,new B.VA(d,e))
w.aI(0)},
asi(d){var w
if((this.b.b&4)!==0)throw A.y(B.dSd())
w=A.bG(d)
w.toString
this.a.send(w)},
pn(d,e,f){return this.bWj(0,e,f)},
bWj(d,e,f){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o
var $async$pn=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:o=u.b
if((o.b&4)!==0)throw A.y(B.dSd())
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
if(p==null)p=A.bd(p)
u.a.close(r,p)}else{o=u.a
if(t)o.close(e)
else o.close()}return A.j(null,v)}})
return A.k($async$pn,v)},
$idSc:1}
B.FS.prototype={}
B.a_9.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.a_9&&e.a===this.a},
gG(d){return D.b.gG(this.a)}}
B.UW.prototype={
u(d,e){var w,v,u,t
if(e==null)return!1
if(e instanceof B.UW&&e.a.length===this.a.length){for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(u[t]!==w[t])return!1
return!0}return!1},
gG(d){return A.h_(this.a)},
n(d){return"BinaryDataReceived("+A.n(this.a)+")"}}
B.VA.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.VA&&e.a===this.a&&e.b===this.b},
gG(d){return A.h_([this.a,this.b])},
n(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.a_W.prototype={
n(d){var w=this.a
if(w.length===0)return"WebSocketException"
else return"WebSocketException: "+w},
$ibv:1}
B.a_V.prototype={
n(d){var w=this.a
if(w.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+w}}
B.b0x.prototype={
gaOW(){return this.b},
gaOX(){return this.c},
gaV3(d){return this.f.a},
gkm(d){var w=this.r.b
w===$&&A.f()
w=w.b
w===$&&A.f()
return new A.fE(w,A.N(w).i("fE<1>"))},
gir(){var w,v=this,u=v.w
if(u===$){w=v.r.b
w===$&&A.f()
w=w.a
w===$&&A.f()
u=v.w=new B.aWc(v,w)}return u},
b7_(d){d.cZ(new B.b0B(this),new B.b0C(this),x.P)}}
B.aWc.prototype={
pn(d,e,f){var w=this.b
w.d=e
w.e=f
return this.ata(0)},
aI(d){return this.pn(0,null,null)}}
var z=a.updateTypes(["~()","~(@)","a9<C>()","a9<xd>()","~(oL)","c(DG)","bK(dSc)","~(FS)","euY({instrucaoInicial:c?,onErro!~(c),onStatus!~(r5),onTranscricao!~(kO),somenteAudio!C,token!yW})"])
B.dIU.prototype={
$1(d){var w
if(x.f.b(d)){w=J.w(d,"text")
w=A.n(w==null?"":w)}else w=""
return w},
$S:103}
B.dNN.prototype={
$2(d,e){var w,v,u,t
for(w=e.length,v=this.a,u=v.$flags|0,t=0;t<w;++t){u&2&&A.bL(v,9)
v.setUint8(d+t,e.charCodeAt(t))}},
$S:1359}
B.c51.prototype={
$0(){return this.a.b.e4(0)},
$S:2}
B.c52.prototype={
$2(d,e){return null},
$S:31}
B.c54.prototype={
$1(d){var w=0,v=A.l(x.P),u,t=this,s,r
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=t.a
if(r.x||r.w){w=1
break}s=r.b
w=3
return A.b(s.hf(1),$async$$1)
case 3:w=4
return A.b(s.asl(B.e6t(B.eeJ(new Uint8Array(4800))),!1),$async$$1)
case 4:r.f=!1
r.aGS().bZ(new B.c53(r))
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:244}
B.c53.prototype={
$2(d,e){this.a.r=!1},
$S:21}
B.c55.prototype={
$2(d,e){this.a.r=!1},
$S:21}
B.c5_.prototype={
$1(d){},
$S:25}
B.c50.prototype={
$1(d){this.a.a=d},
$S:35}
B.c4Y.prototype={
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
$S:244}
B.c4Z.prototype={
$2(d,e){this.a.awk(d,e)},
$S:21}
B.c56.prototype={
$1(d){var w=0,v=A.l(x.P),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.b.aX(0),$async$$1)
case 2:t.c=B.e_5(C.ac9)
t.w=t.f=!1
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:244}
B.c57.prototype={
$1(d){},
$S:16}
B.dLL.prototype={
$1(d){},
$S:3}
B.bFP.prototype={
$0(){var w=this.a
if(w.as||!w.Q)return
w.IO("inatividade")
w.f.$1("Fechei a conversa depois de quase 2 minutos sem fala para n\xe3o gastar \xe0 toa. Toque em Falar agora para continuar.")
w.lc()
w.d.$1(C.rX)},
$S:0}
B.bFK.prototype={
$1(d){var w=this.a
if(!w.Q)w.aAY(y.a)
else if(!w.as)w.f.$1("Conex\xe3o inst\xe1vel com o professor ao vivo.")},
$S:35}
B.bFJ.prototype={
$0(){var w=this.b.c,v=w==null?null:D.b.q(w)
if(v==null)v=""
w=this.a
if(!w.Q){w.aAY(v.length!==0?"Sess\xe3o ao vivo recusada: "+v:y.a)
return}w.Q=!1
if(!w.as){if(v.length!==0)w.f.$1(v)
w.d.$1(C.rX)}},
$S:0}
B.bFL.prototype={
$0(){return A.aF(C.ar8)},
$S:181}
B.bFM.prototype={
$0(){return A.aF(C.ar8)},
$S:181}
B.bFN.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this.a
if(!n.Q||!n.ax||!n.at||n.ay||n.as||d.length===0)return
w=n.cx
v=n.cy.c8r(w.c8q(d),w.r)
for(w=v.a,u=w.length,t=x.N,s=x.G,r=x.z,q=0;p=w.length,q<p;w.length===u||(0,A.I)(w),++q){o=w[q]
p=n.r
if(p!=null)p.gir().a.E(0,D.S.bi(A.a5(["realtimeInput",A.a5(["audio",A.a5(["data",D.lU.gjL().bF(o),"mimeType","audio/pcm;rate=16000"],t,t)],t,s)],t,r),null))}if(p!==0)n.yN()
if(v.b)n.a_P()},
$S:550}
B.bFO.prototype={
$1(d){var w=this.a
if(!w.as)w.f.$1("O microfone parou de responder. Encerre e tente de novo.")},
$S:35}
B.bSZ.prototype={
$1(d){var w=A.c7(J.w(this.a,d))
w=w==null?null:D.l.a8(w)
return w==null?0:w},
$S:93}
B.bT0.prototype={
$2(d,e){var w,v,u,t,s=x.N,r=A.ck(d.gbW(d),s)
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
$S:1361}
B.bT_.prototype={
$2(d,e){return d>e?d:e},
$S:57}
B.bSc.prototype={
$2(d,e){var w=typeof d=="number"?d:A.uA(A.n(d))
return w!=null&&w>0?w:e},
$S:1362}
B.cC0.prototype={
$0(){var w,v,u,t=this
try{w=t.a
v=t.b
u=t.c
w.anE$=v.aUg(u).ju(new B.cBX(w,t.d),new B.cBY(w))
w.anF$=v.aUh(u).ju(new B.cBZ(w),new B.cC_())}finally{t.e.kj(0)}},
$S:12}
B.cBX.prototype={
$1(d){var w,v=this.a.Kv$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.be(u,d)
this.b.$1(d)},
$S:436}
B.cBY.prototype={
$1(d){var w,v=this.a.Kv$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)u.iZ(d)},
$S:16}
B.cBZ.prototype={
$1(d){var w,v=this.a.a7c$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.be(u,d)},
$S:435}
B.cC_.prototype={
$1(d){},
$S:16}
B.cDc.prototype={
$1(d){var w,v,u=this.a.wf$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.E(0,d)},
$S:550}
B.cDe.prototype={
$2(d,e){var w,v,u=this.a.wf$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.eb(d,e)},
$S:21}
B.cDd.prototype={
$0(){var w=this.a,v=w.wf$
w.a7d$=w.wf$=null
if(v!=null)v.aI(0)},
$S:0}
B.b2J.prototype={
$0(){var w=0,v=A.l(x.P),u=1,t=[],s=[],r=this,q,p
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:q=r.a
p=q.b
w=2
return A.b(p.alk(),$async$$0)
case 2:u=3
w=6
return A.b($.CI().a69(0,q.a),$async$$0)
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
$S:29}
B.b2O.prototype={
$0(){var w=0,v=A.l(x.r),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(s.D4(),$async$$0)
case 3:r=s
w=4
return A.b($.CI().MO(s.a,t.b),$async$$0)
case 4:u=r.ak_(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:434}
B.b2P.prototype={
$0(){var w=0,v=A.l(x.T),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b($.CI().nN(0,s.a),$async$$0)
case 3:r=e
w=4
return A.b(s.D4(),$async$$0)
case 4:u=r
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:441}
B.b2N.prototype={
$0(){return $.CI().KQ(this.a.a)},
$S:149}
B.b2M.prototype={
$0(){return $.CI().UD(this.a.a,this.b)},
$S:149}
B.b2L.prototype={
$0(){return $.CI().M6(this.a.a)},
$S:1363}
B.b2K.prototype={
$0(){var w=0,v=A.l(x.H),u=1,t=[],s=[],r=this,q
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=2
q=r.a
w=5
return A.b(q.a_D(),$async$$0)
case 5:w=6
return A.b(q.D4(),$async$$0)
case 6:q=q.a
w=9
return A.b($.CI().KQ(q),$async$$0)
case 9:w=e?7:8
break
case 7:w=10
return A.b($.CI().nN(0,q),$async$$0)
case 10:case 8:s.push(4)
w=3
break
case 2:s=[1]
case 3:u=1
q=r.a
w=11
return A.b(q.BO(),$async$$0)
case 11:w=12
return A.b($.CI().fm(q.a),$async$$0)
case 12:w=s.pop()
break
case 4:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:2}
B.bT3.prototype={
$1(d){return D.b.aN(D.m.mM(d,16),2,"0")},
$S:32}
B.bk6.prototype={
$1(d){return d.b},
$S:z+5}
B.b4y.prototype={
$1(d){this.a.cL(0,this.b)},
$S:13}
B.b4z.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.i8(new B.a_W("Failed to connect WebSocket"))
else this.b.ayy(1006,"error")},
$S:13}
B.b4A.prototype={
$1(d){var w,v,u=this.a.b
if((u.b&4)!==0)return
w=d.data
w.toString
v=A.eh()
if(typeof w==="string")v.b=new B.a_9(A.bd(w))
else if(typeof w==="object"&&A.i5(A.ic(w),"ArrayBuffer"))v.b=new B.UW(A.XA(x.i.a(w),0,null))
else throw A.y(A.aS("unexpected message type: "+J.b8(w).n(0)))
u.E(0,v.bk())},
$S:8}
B.b4B.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cL(0,this.b)
this.b.ayy(d.code,d.reason)},
$S:13}
B.b0B.prototype={
$1(d){var w=d.b,v=this.a
new A.fE(w,A.N(w).i("fE<1>")).cP(new B.b0y(v))
w=v.r.a
w===$&&A.f()
w=w.b
w===$&&A.f()
new A.fE(w,A.N(w).i("fE<1>")).EJ(new B.b0z(d),new B.b0A(v,d))
v.f.dL(0)},
$S:z+6}
B.b0y.prototype={
$1(d){var w,v,u,t,s,r=null
A:{w=d instanceof B.a_9
v=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.f()
w=w.a
w===$&&A.f()
w.E(0,v)
break A}w=d instanceof B.UW
u=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.f()
w=w.a
w===$&&A.f()
w.E(0,u)
break A}w=d instanceof B.VA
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
B.b0z.prototype={
$1(d){var w,v,u,t,s,r,q
try{A:{w=d
v=null
s=typeof w=="string"
if(s)v=w
if(s){s=this.a
r=v
if((s.b.b&4)!==0)A.aF(B.dSd())
r=A.bG(r)
r.toString
s.a.send(r)
break A}u=null
s=x.p.b(w)
if(s)u=w
if(s){this.a.asi(u)
break A}t=null
s=x.L.b(w)
if(s)t=w
if(s){this.a.asi(new Uint8Array(A.jb(t)))
break A}s=A.bM("Cannot send "+J.b8(d).n(0))
throw A.y(s)}}catch(q){if(!(A.a1(q) instanceof B.a_V))throw q}},
$S:20}
B.b0A.prototype={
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
if(!(A.a1(p) instanceof B.a_V))throw p
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:2}
B.b0C.prototype={
$1(d){var w,v=d instanceof A.yV?d:new A.a_U(J.a3(d)),u=this.a
u.f.i8(v)
u=u.r.a
u===$&&A.f()
w=u.a
w===$&&A.f()
w.iZ(v)
u=u.a
u===$&&A.f()
u.aI(0)},
$S:35};(function installTearOffs(){var w=a.installStaticTearOff,v=a._instance_0u,u=a._instance_1u
w(B,"edr",0,null,["$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token"],["eLj"],8,0)
var t
v(t=B.aCK.prototype,"gbA2","aEz",0)
u(t,"gbco","bcp",1)
v(t=B.as1.prototype,"gc3I","u2",2)
v(t,"gaXS","uz",3)
u(t,"gbsk","bsl",4)})();(function inheritance(){var w=a.mixin,v=a.inheritMany,u=a.inherit
v(A.Q,[B.br8,B.NZ,B.c4X,B.aCK,B.ae4,B.YQ,B.bvA,B.kO,B.yW,B.rZ,B.aDF,B.bUF,B.cBW,B.cDb,B.aGy,B.bES,B.b0S,B.bk5,B.aAG,B.Nd,B.FS,B.a_W])
v(A.fk,[B.r5,B.b0N,B.b1L,B.b1K,B.DG])
v(A.c0,[B.dIU,B.c54,B.c5_,B.c50,B.c4Y,B.c56,B.c57,B.dLL,B.bFK,B.bFN,B.bFO,B.bSZ,B.cBX,B.cBY,B.cBZ,B.cC_,B.cDc,B.bT3,B.bk6,B.b4y,B.b4z,B.b4A,B.b4B,B.b0B,B.b0y,B.b0z,B.b0C])
v(A.cM,[B.dNN,B.c52,B.c53,B.c55,B.c4Z,B.bT0,B.bT_,B.bSc,B.cDe])
u(B.aDG,A.k0)
u(B.aLe,B.aDG)
v(A.cm,[B.c51,B.bFP,B.bFJ,B.bFL,B.bFM,B.cC0,B.cDd,B.b2J,B.b2O,B.b2P,B.b2N,B.b2M,B.b2L,B.b2K,B.b0A])
u(B.aGz,B.aGy)
u(B.aGA,B.aGz)
u(B.as1,B.aGA)
v(B.FS,[B.a_9,B.UW,B.VA])
u(B.a_V,B.a_W)
u(B.b0x,A.acU)
u(B.aWc,A.NI)
w(B.aGy,B.bUF)
w(B.aGz,B.cBW)
w(B.aGA,B.cDb)})()
A.bE(b.typeUniverse,JSON.parse('{"aLe":{"k0":[],"lZ":[]},"rZ":{"bv":[]},"aDG":{"k0":[],"lZ":[]},"Nd":{"dSc":[]},"a_9":{"FS":[]},"UW":{"FS":[]},"VA":{"FS":[]},"a_W":{"bv":[]},"a_V":{"bv":[]},"aWc":{"hh":["@"]}}'))
var y={a:"N\xe3o foi poss\xedvel conectar ao professor ao vivo."}
var x=(function rtii(){var w=A.K
return{g:w("xd"),E:w("Nd"),d:w("A6<@>"),M:w("a2<c,Q>"),w:w("a2<c,c>"),J:w("a2<c,U>"),_:w("a9<@>"),B:w("a9<c?>"),x:w("a9<~>"),O:w("q<a9<~>>"),A:w("q<V<c,Q>>"),m:w("q<V<c,c>>"),s:w("q<c>"),a:w("q<ia>"),o:w("aQ"),j:w("L<@>"),L:w("L<o>"),G:w("V<c,c>"),f:w("V<@,@>"),Q:w("aa<DG,c>"),i:w("AU"),P:w("bK"),K:w("Q"),b:w("aDF"),r:w("c4<ia>"),N:w("c"),p:w("ia"),W:w("FS"),Y:w("eV<oL>"),U:w("eV<wj>"),l:w("eV<ia>"),V:w("bC<Nd>"),c:w("bC<@>"),h:w("bC<~>"),C:w("re<aQ>"),e:w("aT<Nd>"),k:w("aT<@>"),D:w("aT<~>"),y:w("C"),z:w("@"),S:w("o"),X:w("Q?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.alK={text:0}
C.b1k=new A.b3(11e7)
C.yY=w([],x.a)
C.a0P=new B.NZ(!1,C.yY,"","",!1,!1,!1,null,!1)
C.bzv=new B.DG(3,"defaultToSpeaker")
C.bzu=new B.DG(2,"allowBluetooth")
C.bzw=new B.DG(5,"allowBluetoothA2DP")
C.c8y=w([C.bzv,C.bzu,C.bzw],A.K("q<DG>"))
C.ac9=w([],A.K("q<lZ>"))
C.d5T={model:0,generationConfig:1,systemInstruction:2,inputAudioTranscription:3,outputAudioTranscription:4,contextWindowCompression:5,realtimeInputConfig:6}
C.d7U={responseModalities:0,maxOutputTokens:1,thinkingConfig:2,speechConfig:3}
C.c6_=w(["AUDIO"],x.s)
C.d8Z={thinkingLevel:0}
C.d_y=new A.a2(C.d8Z,["MINIMAL"],x.w)
C.d8h={languageCode:0,voiceConfig:1}
C.d8H={prebuiltVoiceConfig:0}
C.d9g={voiceName:0}
C.d_l=new A.a2(C.d9g,["Charon"],x.w)
C.cZ8=new A.a2(C.d8H,[C.d_l],A.K("a2<c,V<c,c>>"))
C.cUl=new A.a2(C.d8h,["pt-BR",C.cZ8],x.M)
C.cW3=new A.a2(C.d7U,[C.c6_,1250,C.d_y,C.cUl],x.M)
C.d8F={parts:0}
C.cV1=new A.a2(C.alK,["Voc\xea \xe9 o Professor Jur\xeddico do Estudos Jur\xeddicos. Fale sempre em portugu\xeas do Brasil, com voz masculina, linguagem simples e direta. Responda normalmente em 20 a 40 segundos: ideia central, exemplo curto e uma pergunta ou fechamento. S\xf3 alongue se o aluno pedir. N\xe3o invente lei, artigo, s\xfamula ou julgado; se n\xe3o souber, diga que precisa conferir. Em imagem de estudo, diga o tema e explique o que est\xe1 vis\xedvel; se n\xe3o for estudo, pe\xe7a com bom humor para apontar para livro, slide, caderno ou tela."],x.w)
C.cdV=w([C.cV1],x.m)
C.cTB=new A.a2(C.d8F,[C.cdV],A.K("a2<c,L<V<c,c>>>"))
C.d8i={languageCodes:0}
C.cPB=w(["pt-BR"],x.s)
C.ald=new A.a2(C.d8i,[C.cPB],A.K("a2<c,L<c>>"))
C.d90={triggerTokens:0,slidingWindow:1}
C.d8X={targetTokens:0}
C.cZ7=new A.a2(C.d8X,["5000"],x.w)
C.cZg=new A.a2(C.d90,["10000",C.cZ7],x.M)
C.d79={automaticActivityDetection:0,activityHandling:1,turnCoverage:2}
C.d8f={disabled:0,startOfSpeechSensitivity:1,endOfSpeechSensitivity:2,prefixPaddingMs:3,silenceDurationMs:4}
C.cUw=new A.a2(C.d8f,[!1,"START_SENSITIVITY_HIGH","END_SENSITIVITY_LOW",200,800],x.M)
C.d_5=new A.a2(C.d79,[C.cUw,"START_OF_ACTIVITY_INTERRUPTS","TURN_INCLUDES_ONLY_ACTIVITY"],x.M)
C.cUp=new A.a2(C.d5T,["models/gemini-live-1",C.cW3,C.cTB,C.ald,C.ald,C.cZg,C.d_5],A.K("a2<c,@>"))
C.R5={TEXT:0,AUDIO:1,IMAGE:2,VIDEO:3,DOCUMENT:4}
C.cW4=new A.a2(C.R5,[0.75,3,1,1,0.75],x.J)
C.cW5=new A.a2(C.R5,[0.0375,0.15,0.05,0.05,0.0375],x.J)
C.cW6=new A.a2(C.R5,[4.5,12,4.5,4.5,4.5],x.J)
C.A2=new B.r5(0,"inativo")
C.pF=new B.r5(1,"conectando")
C.kV=new B.r5(2,"ouvindo")
C.jX=new B.r5(3,"falando")
C.wh=new B.r5(4,"erro")
C.rX=new B.r5(5,"encerrado")
C.ar8=new B.rZ(y.a)
C.ar9=new B.rZ("N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo.")
C.dsG=new B.rZ("Sess\xe3o encerrada.")
C.aBi=new B.b0N(7,"voiceCommunication")
C.aEd=new B.b1L(3,"modeInCommunication")
C.aBx=new B.b0S(C.aBi,!0,C.aEd)
C.aMA=new B.bk5()
C.aE7=new B.b1K(1,"pause")
C.dFt=new B.aAG(D.aE6,128e3,16e3,1,null,!0,!0,!0,C.aBx,C.aMA,C.aE7,D.VJ,4096)
C.RY=new B.YQ(C.yY,!1)
C.f3N=new B.ae4(0,0,0,0,0,D.jR,D.jR,D.jR)})();(function staticFields(){$.dCA=null})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eYA","eh5",()=>A.e2Q())})()};
(a=>{a["YoRVq5JkI6yONWENamLhpakfpn0="]=a.current})($__dart_deferred_initializers__);