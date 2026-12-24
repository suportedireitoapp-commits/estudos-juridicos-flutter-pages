((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={br7:function br7(){var _=this
_.d=0.004
_.e=1
_.f=0
_.r=!1
_.w=0},
dUC(d){return d?"Precisamos da sua c\xe2mera e microfone. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe C\xe2mera e Microfone em Permitir.":"Precisamos da permiss\xe3o do microfone para voc\xea conversar com o professor. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe Microfone em Permitir."},
dKP(d,e,f,g){return B.ePa(d,e,f,g)},
ePa(d,e,f,g){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$dKP=A.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:if(f.length===0||g.gpX()){w=1
break}t=4
n=$.b1().b
n===$&&A.f()
r=n
q=r.gaN().e.a
if(q==null){w=1
break}n=r.ax
n===$&&A.f()
m=x.N
l=A.a5(["Authorization","Bearer "+q.c],m,m)
w=7
return A.b(n.kf("me-explique-token",A.a5(["acao","uso","sessaoId",f,"uso",g.aE(),"duracaoSegundos",d,"motivo",e],m,x.K),l).aL(0,D.eU),$async$dKP)
case 7:t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.a2(j)
o=A.am(j)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dKP,v)},
eMq(d){var w,v,u,t,s,r,q,p,o,n,m,l=d
if(x.L.b(l))l=D.aV.a6l(0,l,!0)
if(typeof l=="string")try{l=D.U.bA(0,l,null)}catch(u){return C.a19}t=x.f
if(!t.b(l))return C.a19
s=B.ex_(J.w(l,"usageMetadata"))
if(J.w(l,"setupComplete")!=null)return new B.NW(!0,C.yO,"","",!1,!1,!1,s,!1)
if(J.w(l,"goAway")!=null)return new B.NW(!1,C.yO,"","",!1,!1,!1,s,!0)
r=J.w(l,"serverContent")
if(!t.b(r))return new B.NW(!1,C.yO,"","",!1,!1,!1,s,!1)
w=A.a([],x.a)
q=J.P(r)
p=q.h(r,"modelTurn")
if(t.b(p)&&x.j.b(J.w(p,"parts")))for(o=J.aj(x.j.a(J.w(p,"parts")));o.t();){n=o.gC(o)
if(!t.b(n))continue
v=J.w(n,"inlineData")
m=!1
if(t.b(v))if(typeof J.w(v,"data")=="string"){m=J.w(v,"mimeType")
m=A.n(m==null?"":m)
m=A.dp(m,"audio",0)}if(m)try{J.bi(w,D.mS.bF(A.be(J.w(v,"data"))))}catch(u){}}t=new B.dHI()
return new B.NW(!1,w,t.$1(q.h(r,"inputTranscription")),t.$1(q.h(r,"outputTranscription")),J.A(q.h(r,"interrupted"),!0),J.A(q.h(r,"turnComplete"),!0),J.A(q.h(r,"generationComplete"),!0),s,!1)},
edv(d){var w,v=new DataView(new ArrayBuffer(44)),u=new B.dMy(v)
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
u=A.G(J.nv(D.el.gd5(v)),x.S)
D.c.v(u,d)
return new Uint8Array(A.jc(u))},
e5a(d){var w=D.kU.x5()
return new B.aLi(d,null,null,w)},
e53(d){var w=A.pa(),v=B.dYM(C.acr),u=$.x7()
return new B.c4P(d,w,v,new A.C6(u),A.dC(null,x.H))},
eca(){var w=$.dBu;(w==null?$.dBu=B.e53(new B.dKA()):w).an_()},
eK_(d,e,f,g,h,i){return new B.aCO(i,h,d,f,g,e,new B.br7(),new B.bvv(A.a([],x.a)),C.f5y)},
r3:function r3(d,e){this.a=d
this.b=e},
NW:function NW(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dHI:function dHI(){},
dMy:function dMy(d){this.a=d},
aLi:function aLi(d,e,f,g){var _=this
_.Q=d
_.r=null
_.c=e
_.d=f
_.a=g
_.b=null},
c4P:function c4P(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.z=_.y=_.x=_.w=_.r=_.f=!1},
c4U:function c4U(d){this.a=d},
c4V:function c4V(){},
c4X:function c4X(d){this.a=d},
c4W:function c4W(d){this.a=d},
c4Y:function c4Y(d){this.a=d},
c4S:function c4S(){},
c4T:function c4T(d){this.a=d},
c4Q:function c4Q(d,e){this.a=d
this.b=e},
c4R:function c4R(d){this.a=d},
c4Z:function c4Z(d){this.a=d},
c5_:function c5_(){},
dKA:function dKA(){},
aCO:function aCO(d,e,f,g,h,i,j,k,l){var _=this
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
bFJ:function bFJ(d){this.a=d},
bFE:function bFE(d){this.a=d},
bFD:function bFD(d,e){this.a=d
this.b=e},
bFF:function bFF(){},
bFG:function bFG(){},
bFH:function bFH(d){this.a=d},
bFI:function bFI(d){this.a=d},
dSs(d){var w,v,u,t,s,r,q,p=A.H(x.N,x.S)
if(!x.j.b(d))return p
for(w=J.aj(d),v=x.f;w.t();){u=w.gC(w)
if(!v.b(u))continue
t=J.P(u)
s=t.h(u,"modality")
r=D.b.q(A.n(s==null?"":s)).toUpperCase()
t=A.c8(t.h(u,"tokenCount"))
q=t==null?null:D.l.a8(t)
if(q==null)q=0
if(r.length===0||q<=0)continue
t=p.h(0,r)
p.m(0,r,(t==null?0:t)+q)}return p},
ex_(d){var w,v,u
if(!x.f.b(d))return null
w=new B.bSS(d)
v=J.P(d)
u=new B.ae5(w.$1("promptTokenCount"),w.$1("cachedContentTokenCount"),w.$1("responseTokenCount"),w.$1("thoughtsTokenCount"),w.$1("totalTokenCount"),B.dSs(v.h(d,"promptTokensDetails")),B.dSs(v.h(d,"cacheTokensDetails")),B.dSs(v.h(d,"responseTokensDetails")))
return u.gpX()?null:u},
ae5:function ae5(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bSS:function bSS(d){this.a=d},
bSU:function bSU(){},
bST:function bST(){},
YO:function YO(d,e){this.a=d
this.b=e},
bvv:function bvv(d){var _=this
_.d=d
_.f=_.e=0
_.w=_.r=!1},
e47(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.U.bA(0,o,null)}catch(w){o=null}v=x.f
if(!v.b(o))throw A.y(C.aro)
u=J.w(o,"token")
t=D.b.q(A.n(u==null?"":u))
u=J.w(o,"modelo")
if(u==null)u=J.w(o,"model")
s=D.b.q(A.n(u==null?"":u))
if(t.length===0||s.length===0)throw A.y(C.aro)
r=J.w(o,"setup")
u=new B.bS4()
q=A.c8(J.w(o,"limiteSegundos"))
p=q==null?null:D.l.a8(q)
if(p==null)p=300
v=v.b(r)?A.bT(r,x.N,x.z):null
q=J.w(o,"sessaoId")
return new B.yX(t,v,D.b.q(A.n(q==null?"":q)),D.m.U(p,30,300),u.$2(J.w(o,"alertaCustoUsd"),0.1),u.$2(J.w(o,"tetoCustoUsd"),0.15))},
bw5(d){return new B.rZ(d)},
kL:function kL(d,e,f){this.a=d
this.b=e
this.c=f},
yX:function yX(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
bS4:function bS4(){},
rZ:function rZ(d){this.a=d},
dYM(d){var w,v=A.blf(!1),u=A.dOk()
u.ed(0,0,0)
w=D.kU.x5()
return new A.a63(v,d,!0,u,w)},
aDL:function aDL(){},
aDK:function aDK(d,e,f){this.d=d
this.e=e
this.f=f},
ek9(){var w=null,v=A.w0(w,x.d)
v=new B.as7(B.ex0(),new B.bEM(v),w,w,w,w,w,w,w,w,A.cA(0,0,300,0,0))
v.b74()
return v},
bUx:function bUx(){},
cBP:function cBP(){},
cBU:function cBU(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cBQ:function cBQ(d,e){this.a=d
this.b=e},
cBR:function cBR(d){this.a=d},
cBS:function cBS(d){this.a=d},
cBT:function cBT(){},
cD4:function cD4(){},
cD5:function cD5(d){this.a=d},
cD7:function cD7(d){this.a=d},
cD6:function cD6(d){this.a=d},
as7:function as7(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=$
_.d=null
_.wi$=f
_.a79$=g
_.KH$=h
_.anI$=i
_.a78$=j
_.anJ$=k
_.anH$=l
_.c0o$=m
_.cce$=n},
b2J:function b2J(d){this.a=d},
b2O:function b2O(d,e){this.a=d
this.b=e},
b2P:function b2P(d){this.a=d},
b2N:function b2N(d){this.a=d},
b2M:function b2M(d,e){this.a=d
this.b=e},
b2L:function b2L(d){this.a=d},
b2K:function b2K(d){this.a=d},
aGC:function aGC(){},
aGD:function aGD(){},
aGE:function aGE(){},
bEM:function bEM(d){this.b=0
this.c=d},
ex0(){var w,v,u,t=J.iN(16,x.S)
for(w=0;w<16;++w)t[w]=$.efT().kh(256)
t[6]=t[6]&15|64
t[8]=t[8]&63|128
v=new A.aa(t,new B.bSX(),A.a_(t).i("aa<1,c>")).hQ(0)
u=D.b.Z(v,0,8)+"-"+D.b.Z(v,8,12)+"-"+D.b.Z(v,12,16)+"-"+D.b.Z(v,16,20)+"-"+D.b.Z(v,20,32)
return u.charCodeAt(0)==0?u:u},
bSX:function bSX(){},
b0S:function b0S(d,e,f){this.d=d
this.e=e
this.f=f},
b0N:function b0N(d,e){this.a=d
this.b=e},
b1L:function b1L(d,e){this.a=d
this.b=e},
b1K:function b1K(d,e){this.a=d
this.b=e},
bk2:function bk2(){},
bk3:function bk3(){},
Dy:function Dy(d,e){this.a=d
this.b=e},
aAK:function aAK(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
dNI(d,e){return B.ekE(d,e)},
ekE(d,e){var w=0,v=A.l(x.E),u,t,s,r,q,p,o
var $async$dNI=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(!d.ws("ws")&&!d.ws("wss"))throw A.y(A.hf(d,"url","only ws: and wss: schemes are supported"))
t=b.G
s=t.WebSocket
r=d.n(0)
t=t.Array
t=new t()
q=new s(r,t)
q.binaryType="arraybuffer"
p=new B.N6(q,A.r4(null,null,!1,x.W))
t=new A.aT($.ba,x.e)
o=new A.bD(t,x.V)
if(J.A(q.readyState,1))o.cM(0,p)
else if(J.A(q.readyState,2)||J.A(q.readyState,3))o.ib(new B.a_X("Unexpected WebSocket state: "+A.n(q.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.rc(q,"open",!1,x.C).gN(0).b2(new B.b4x(o,p),x.H)
s=x.C
r=x.H
new A.rc(q,"error",!1,s).gN(0).b2(new B.b4y(o,p),r)
A.FX(q,"message",new B.b4z(p),!1,x.o)
new A.rc(q,"close",!1,s).gN(0).b2(new B.b4A(o,p),r)
u=t
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dNI,v)},
N6:function N6(d,e){this.a=d
this.b=e},
b4x:function b4x(d,e){this.a=d
this.b=e},
b4y:function b4y(d,e){this.a=d
this.b=e},
b4z:function b4z(d){this.a=d},
b4A:function b4A(d,e){this.a=d
this.b=e},
dQX(){return new B.a_W("Connection Closed")},
FN:function FN(){},
a_9:function a_9(d){this.a=d},
UQ:function UQ(d){this.a=d},
Vu:function Vu(d,e){this.a=d
this.b=e},
a_X:function a_X(d){this.a=d},
a_W:function a_W(d){this.a=d},
ejN(d){var w=new B.b0x(new A.bD(new A.aT($.ba,x.D),x.h),A.e2r(!1,!0,x.X))
w.b72(d)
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
aWh:function aWh(d,e){this.b=d
this.a=e}},C,E
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[121],B)
C=c[891]
E=c[204]
B.br7.prototype={
c8c(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.length,d=e/2|0
if(d===0)return a0
w=A.N7(a0)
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
l=A.N7(m)
for(e=l.$flags|0,k=0,u=0;u<d;++u){r=u*2
j=w.getInt16(r,!0)/32768*f.e
i=Math.abs(j)
if(i>0.95)j=J.l1(j)*(0.95+0.050000000000000044*(1-Math.exp(-(i-0.95))))
k+=j*j
h=D.l.ac(D.l.U(j,-1,1)*32767)
e&2&&A.bM(l,7)
l.setInt16(r,h,!0)}g=D.l.U(Math.sqrt(k/d)/0.3,0,1)
e=f.f
e=g>e?g:e*0.72+g*0.28
f.f=e
$.GT().sB(0,e)
$.GS().sB(0,f.r)
return m},
aa7(){var w=this
w.d=0.004
w.e=1
w.f=0
w.r=!1
w.w=0
$.GT().sB(0,0)
$.GS().sB(0,!1)}}
B.r3.prototype={
R(){return"StatusProfessorLive."+this.b}}
B.NW.prototype={}
B.aLi.prototype={
aqg(d){var w=0,v=A.l(x.b),u,t=this,s
var $async$aqg=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=t.Q
u=new B.aDK(0,"audio/wav",A.dQv(D.bm.dV(s,0,s.length),x.L))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aqg,v)}}
B.c4P.prototype={
aws(d,e){var w=this
if(w.y||w.x)return
w.y=!0
w.a.$1("A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.")},
aGX(){var w=A.eR_(new B.c4U(this),new B.c4V(),null,null,x.x)
w.toString
return w},
an_(){var w=this
if(w.x||w.r||w.w)return
w.r=!0
w.e=w.e.b2(new B.c4X(w),x.P).bZ(new B.c4Y(w))},
a9z(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$a9z=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.an_()
u=3
w=6
return A.b(s.b.hi(1),$async$a9z)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a2(o)
q=A.am(o)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a9z,v)},
HV(){return this.bxE()},
bxE(){var w=0,v=A.l(x.X),u,t=this,s,r
var $async$HV=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r={}
r.a=null
s=x.H
w=3
return A.b(A.dP5(A.a([t.aGX().cT(new B.c4S(),new B.c4T(r),x.P),A.fT(D.is,null,s)],x.O),s),$async$HV)
case 3:u=r.a
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$HV,v)},
C3(){var w=0,v=A.l(x.H),u=this,t,s
var $async$C3=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=!u.f?2:3
break
case 2:u.f=!0
w=4
return A.b(u.b.asl(u.c,!1),$async$C3)
case 4:case 3:t=u.b
s=t.k3
w=(s.e.b!==D.bi?s.gB(0):null).a.a===D.mv?5:6
break
case 5:s=t.y1
s=s.e.b!==D.bi?s.gB(0):null
s.toString
s=J.aq(s)
w=7
return A.b(t.AM(0,D.a1,Math.max(0,s-1)),$async$C3)
case 7:case 6:return A.j(null,v)}})
return A.k($async$C3,v)},
Fb(){var w=0,v=A.l(x.y),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Fb=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.x){u=!1
w=1
break}if(!r.w){r.an_()
u=!0
w=1
break}t=4
w=7
return A.b(r.C3(),$async$Fb)
case 7:r.y=!1
w=8
return A.b(r.HV(),$async$Fb)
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
p=A.a2(m)
o=A.am(m)
r.aws(p,o)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Fb,v)},
a9i(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$a9i=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.z=!0
u=3
w=6
return A.b(s.b.dh(0),$async$a9i)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a2(o)
q=A.am(o)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a9i,v)},
aaq(){var w=0,v=A.l(x.H),u=this,t
var $async$aaq=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.z=!1
w=(u.w?!u.x:t)?2:3
break
case 2:w=4
return A.b(u.Fb(),$async$aaq)
case 4:case 3:return A.j(null,v)}})
return A.k($async$aaq,v)},
bTL(d){var w
if(this.x||d.length===0)return
w=this.d
w.E(0,d)
if(w.gD(w)>=28800)this.azN()},
azN(){var w,v=this,u=v.d.aW1()
if(u.length===0)return
v.w=!0
w=B.edv(u)
v.e=v.e.b2(new B.c4Q(v,w),x.P).bZ(new B.c4R(v))},
c33(){var w=this
w.d.a6(0)
w.e=w.e.b2(new B.c4Z(w),x.P).bZ(new B.c5_())},
lX(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$lX=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.x=!0
s.d.a6(0)
u=3
w=6
return A.b(s.b.b_(0),$async$lX)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a2(o)
q=A.am(o)
w=5
break
case 2:w=1
break
case 5:w=7
return A.b(s.b.p(),$async$lX)
case 7:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$lX,v)}}
B.aCO.prototype={
gvJ(){var w,v,u=this.z
if(u===$){w=this.f
v=$.dBu
if(v==null)v=B.e53(w)
$.dBu=null
v.a=w
this.z=v
u=v}return u},
zL(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$zL=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=s.d
n.$1(C.pt)
r=B.ek9()
s.x=r
q=null
u=3
w=6
return A.b(r.c20(),$async$zL)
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
case 5:if(!q)throw A.y(B.bw5(B.dUC(!s.b)))
w=7
return A.b(s.gvJ().a9z(),$async$zL)
case 7:s.dx=new A.aL(Date.now(),0,!1)
w=8
return A.b(s.OL(),$async$zL)
case 8:s.yM()
o=s.c
if(o==null)o="Estou apontando a c\xe2mera agora. Diga em uma frase o que voc\xea est\xe1 vendo e comece a explicar se for material de estudo."
n.$1(C.jO)
s.aQX(o,!0)
s.ch=A.cz(D.CA,s.gbzQ())
w=9
return A.b(s.a1_(r),$async$zL)
case 9:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$zL,v)},
OL(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p
var $async$OL=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:if(s.as)throw A.y(C.dtb)
u=3
w=6
return A.b(s.Nr("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained"),$async$OL)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
r=A.a2(p)
w=7
return A.b(s.HA(),$async$OL)
case 7:if(s.as)throw p
throw A.y(B.bw5(r instanceof B.rZ?r.a:y.a))
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$OL,v)},
aEG(){var w=this,v=w.ch
if(v!=null)v.T(0)
w.ch=null
if(!w.ax){w.cx.aa7()
w.cy.E7()}w.ax=!0},
gbnk(){var w=this.dx
if(w==null)return 0
return D.m.U(D.m.ah(new A.aL(Date.now(),0,!1).d3(w).a,1e6),0,3600)},
IV(d){var w=this.db
if(w.gpX())return
B.dKP(this.gbnk(),d,this.a.d,w)},
yM(){var w=this,v=w.CW
if(v!=null)v.T(0)
if(w.as||!w.Q)return
w.CW=A.cz(C.b1Y,new B.bFJ(w))},
bcl(d){var w,v,u=this
if(d==null)return
w=u.db.c4t(d)
u.db=w
v=w.gbZs()
if(!u.dy&&v>=u.a.f){u.dy=!0
u.IV("alerta_custo")}if(!u.fr&&v>=u.a.r){u.fr=!0
u.IV("teto_custo")
u.f.$1("Fechei esta conversa ao atingir o teto de custo da sess\xe3o. Toque em Falar agora para come\xe7ar outra.")
u.lg()
u.d.$1(C.rP)}},
a_P(){var w,v
if(!this.Q||this.as)return
w=this.r
if(w!=null){v=x.N
w.gir().a.E(0,D.U.bi(A.a5(["realtimeInput",A.a5(["audioStreamEnd",!0],v,x.y)],v,x.z),null))}},
Nr(d){return this.bai(d)},
bai(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$Nr=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=u.a
p=u.r=B.ejN(B.dNI(A.d3(d+"?access_token="+A.hI(2,q.a,D.aV,!1),0,null),null))
u.id=new A.bD(new A.aT($.ba,x.D),x.h)
t=p.r.b
t===$&&A.f()
t=t.b
t===$&&A.f()
u.w=new A.fF(t,A.N(t).i("fF<1>")).he(u.gbcj(),new B.bFD(u,p),new B.bFE(u))
w=2
return A.b(p.f.a.lw(0,D.fA,new B.bFF()),$async$Nr)
case 2:t=p.gir()
s=q.c
if(s==null)s=C.cUY
q=x.N
r=x.z
t.a.E(0,D.U.bi(A.a5(["setup",A.bT(s,q,r)],q,r),null))
w=3
return A.b(u.id.a.lw(0,D.fA,new B.bFG()),$async$Nr)
case 3:return A.j(null,v)}})
return A.k($async$Nr,v)},
aB3(d){var w=this.id
if(w!=null&&(w.a.a&30)===0)w.ib(new B.rZ(d))},
bck(d){var w,v,u,t,s,r,q,p=this,o=B.eMq(d)
p.bcl(o.w)
if(o.x){p.IV("go_away")
p.f.$1("O servi\xe7o de voz encerrou esta sess\xe3o. Toque em Falar agora para continuar.")
p.lg()
p.d.$1(C.rP)
return}if(o.a){p.Q=!0
p.d.$1(C.kI)
w=p.id
if(w!=null&&(w.a.a&30)===0)w.dN(0)
return}for(v=o.b,u=v.length,t=p.d,s=0;s<v.length;v.length===u||(0,A.I)(v),++s){r=v[s]
p.gvJ().bTL(r)
p.yM()
t.$1(C.jO)}p.fy=p.fy+o.c
p.go=p.go+o.d
if(o.e){p.gvJ().c33()
t.$1(C.kI)}v=o.f
if(v||o.r){u=p.gvJ()
q=u.d
if(q.gby(q))u.azN()
u=D.b.q(p.fy)
if(u.length!==0){p.e.$1(new B.kL("aluno",E.eag(u),0))
p.fy=""}u=D.b.q(p.go)
if(u.length!==0){p.e.$1(new B.kL("professor",u,0))
p.go=""}if(v){p.aEG()
p.IV("turno")
p.yM()
t.$1(C.kI)}}},
a1_(d){return this.bxD(d)},
bxD(d){var w=0,v=A.l(x.H),u=this
var $async$a1_=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(d.q4(C.dFK),$async$a1_)
case 2:u.y=f.jw(new B.bFH(u),new B.bFI(u))
return A.j(null,v)}})
return A.k($async$a1_,v)},
aQX(d,e){var w,v,u,t=this
if(!t.Q||t.as||t.ay)return
w=t.r
if(w!=null){v=x.N
u=x.K
w.gir().a.E(0,D.U.bi(A.a5(["clientContent",A.a5(["turns",A.a([A.a5(["role","user","parts",A.a([A.a5(["text",d],v,v)],x.m)],v,u)],x.A),"turnComplete",!0],v,u)],v,x.z),null))}t.yM()
if(!e)t.d.$1(C.jO)},
aQW(d){return this.aQX(d,!1)},
aQV(d,e){var w,v,u=this
if(!u.Q||u.as||u.ay||d.length===0)return
w=u.r
if(w!=null){v=x.N
w.gir().a.E(0,D.U.bi(A.a5(["realtimeInput",A.a5(["video",A.a5(["data",D.lL.gjO().bF(d),"mimeType",e],v,v)],v,x.G)],v,x.z),null))}u.yM()},
c_S(d){return this.aQV(d,"image/jpeg")},
aNV(){var w=this,v=w.at
w.at=!v
if(v){if(w.cy.E7())w.a_P()
$.GT().sB(0,0)
$.GS().sB(0,!1)}else{w.cx.aa7()
w.cy.E7()
w.yM()}return w.at},
TT(d){return this.bZH(d)},
bZH(d){var w=0,v=A.l(x.H),u=this
var $async$TT=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:u.ay=d
w=d?2:4
break
case 2:if(u.cy.E7())u.a_P()
$.GT().sB(0,0)
$.GS().sB(0,!1)
w=5
return A.b(u.gvJ().a9i(),$async$TT)
case 5:w=3
break
case 4:u.cx.aa7()
u.cy.E7()
u.yM()
w=6
return A.b(u.gvJ().aaq(),$async$TT)
case 6:case 3:return A.j(null,v)}})
return A.k($async$TT,v)},
HA(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$HA=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:o=s.w
o=o==null?null:o.T(0)
w=2
return A.b(x.x.b(o)?o:A.dc(o,x.H),$async$HA)
case 2:s.w=null
u=4
o=s.r
o=o==null?null:o.gir().aH(0)
w=7
return A.b(x._.b(o)?o:A.dc(o,x.z),$async$HA)
case 7:u=1
w=6
break
case 4:u=3
n=t.pop()
r=A.a2(n)
q=A.am(n)
w=6
break
case 3:w=1
break
case 6:s.r=null
return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$HA,v)},
lg(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$lg=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.as){w=1
break}o=r.cy
if(o.E7())r.a_P()
if(!r.fx){r.fx=!0
r.IV(r.fr?"teto_custo":"encerrada")}r.as=!0
r.cx.aa7()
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
return A.b(m.b(o)?o:A.dc(o,n),$async$lg)
case 3:r.y=null
t=5
o=r.x
o=o==null?null:o.b_(0)
w=8
return A.b(x.B.b(o)?o:A.dc(o,x.T),$async$lg)
case 8:t=2
w=7
break
case 5:t=4
k=s.pop()
q=A.a2(k)
p=A.am(k)
w=7
break
case 4:w=2
break
case 7:o=r.x
o=o==null?null:o.p()
w=9
return A.b(m.b(o)?o:A.dc(o,n),$async$lg)
case 9:r.x=null
w=10
return A.b(r.gvJ().lX(),$async$lg)
case 10:w=11
return A.b(r.HA(),$async$lg)
case 11:r.d.$1(C.zV)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$lg,v)}}
B.ae5.prototype={
gpX(){return this.e<=0&&this.a<=0&&this.c<=0},
c4t(d){var w=this,v=new B.bSU(),u=new B.bST()
return new B.ae5(u.$2(w.a,d.a),u.$2(w.b,d.b),u.$2(w.c,d.c),u.$2(w.d,d.d),u.$2(w.e,d.e),v.$2(w.f,d.f),v.$2(w.r,d.r),v.$2(w.w,d.w))},
gbZs(){var w,v,u,t,s,r,q,p,o=this,n=o.f,m=A.cm(n.gbW(n),x.N),l=o.r
m.v(0,l.gbW(l))
if(m.a===0){n=o.a
m=o.b
w=0+(n>m?n-m:0)*3/1e6+m*0.15/1e6}else for(m=A.dd(m,m.r,A.N(m).c),v=m.$ti.c,w=0;m.t();){u=m.d
if(u==null)u=v.a(u)
t=n.h(0,u)
if(t==null)t=0
s=l.h(0,u)
if(s==null)s=0
r=t>s?t-s:0
q=C.cWD.h(0,u)
if(q==null)q=0.75
u=C.cWE.h(0,u)
if(u==null)u=0.0375
w=w+r*q/1e6+s*u/1e6}n=o.w
if(n.gae(n)){n=o.c
w+=n*12/1e6}else{for(n=n.gbV(n),n=n.gS(n),p=0;n.t();){m=n.gC(n)
l=m.b
p+=l
m=C.cWF.h(0,m.a)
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
B.YO.prototype={}
B.bvv.prototype={
c8d(d,e){var w,v,u=this
if(d.length===0)return C.RL
if(u.r){if(e)u.f=5
else{w=u.f
if(w>0)u.f=w-1}v=A.a([d],x.a)
if(!e&&u.f===0){u.r=!1
u.e=0
D.c.a6(u.d)
if(u.w){u.w=!1
return new B.YO(v,!0)}}return new B.YO(v,!1)}w=u.d
w.push(d)
while(w.length>5)D.c.iE(w,0)
if(!e){u.e=0
while(w.length>3)D.c.iE(w,0)
return C.RL}if(++u.e<2)return C.RL
u.w=u.r=!0
u.f=5
v=A.G(w,x.p)
D.c.a6(w)
return new B.YO(v,!1)},
E7(){var w=this,v=w.w
w.w=w.r=!1
w.f=w.e=0
D.c.a6(w.d)
return v}}
B.kL.prototype={}
B.yX.prototype={}
B.rZ.prototype={
n(d){return this.a},
$ibu:1}
B.aDL.prototype={
iL(){var w=0,v=A.l(x.H),u=this,t,s
var $async$iL=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.ac0(),$async$iL)
case 2:w=3
return A.b(u.aqg(0),$async$iL)
case 3:t=e
w=u.r==null?4:5
break
case 4:w=6
return A.b(D.Jy.po(t.f).hQ(0),$async$iL)
case 6:s=e
u.r=A.d3("data:"+t.e+";base64,"+s,0,null)
case 5:return A.j(null,v)}})
return A.k($async$iL,v)},
D5(){return new A.Yo(null,J.a3(this.r),null,this.a)}}
B.aDK.prototype={}
B.bUx.prototype={
bO_(d,e){var w=this.anH$
if(w!=null)w.T(0)
return},
a_D(){var w=0,v=A.l(x.H),u=this,t
var $async$a_D=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.anH$
if(t!=null)t.T(0)
t=A.dc(null,x.z)
w=2
return A.b(t,$async$a_D)
case 2:u.c0o$=null
return A.j(null,v)}})
return A.k($async$a_D,v)}}
B.cBP.prototype={
bEe(d,e,f,g){var w,v=this,u=null
v.KH$=new A.eV(u,u,x.Y)
v.a78$=new A.eV(u,u,x.U)
g.alk().ft(new B.cBU(v,d,e,f,g))
w=v.KH$
w.toString
return new A.e2(w,A.N(w).i("e2<1>"))},
BM(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$BM=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=u.anI$
r=r==null?null:r.T(0)
t=x.H
s=x.x
w=2
return A.b(s.b(r)?r:A.dc(r,t),$async$BM)
case 2:u.anI$=null
r=u.anJ$
r=r==null?null:r.T(0)
w=3
return A.b(s.b(r)?r:A.dc(r,t),$async$BM)
case 3:u.anJ$=null
r=u.KH$
r=r==null?null:r.aH(0)
t=x.z
s=x._
w=4
return A.b(s.b(r)?r:A.dc(r,t),$async$BM)
case 4:u.KH$=null
r=u.a78$
r=r==null?null:r.aH(0)
w=5
return A.b(s.b(r)?r:A.dc(r,t),$async$BM)
case 5:u.a78$=null
return A.j(null,v)}})
return A.k($async$BM,v)}}
B.cD4.prototype={
ak_(d){return this.bO9(d)},
bO9(d){var w=0,v=A.l(x.r),u,t=this,s
var $async$ak_=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(t.wi$==null)t.wi$=new A.eV(null,null,x.l)
t.a79$=d.he(new B.cD5(t),new B.cD6(t),new B.cD7(t))
s=t.wi$
s.toString
u=new A.e2(s,A.N(s).i("e2<1>"))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$ak_,v)},
D1(){var w=0,v=A.l(x.H),u=this,t
var $async$D1=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.a79$
t=t==null?null:t.T(0)
w=2
return A.b(x.x.b(t)?t:A.dc(t,x.H),$async$D1)
case 2:u.a79$=null
t=u.wi$
t=t==null?null:t.aH(0)
w=3
return A.b(x._.b(t)?t:A.dc(t,x.z),$async$D1)
case 3:u.wi$=null
return A.j(null,v)}})
return A.k($async$D1,v)}}
B.as7.prototype={
b74(){var w=new B.b2J(this).$0()
this.c!==$&&A.c0()
this.c=w},
q4(d){var w=this
if(w.d==null)w.d=w.bEe($.CC(),w.a,w.gbs7(),w.b)
return w.qv(new B.b2O(w,d),x.r)},
b_(d){return this.qv(new B.b2P(this),x.T)},
u6(){return this.qv(new B.b2N(this),x.y)},
c20(){return this.qv(new B.b2M(this,!0),x.y)},
uD(){return this.qv(new B.b2L(this),x.g)},
p(){return this.qv(new B.b2K(this),x.H)},
bs8(d){var w,v=this
switch(d.a){case 0:case 2:w=v.anH$
if(w!=null)w.T(0)
break
case 1:v.bO_(v.gc3u(),v.gaY_())
break}},
qv(d,e){return this.bL9(d,e,e)},
bL9(d,e,f){var w=0,v=A.l(f),u,t=2,s=[],r=[],q=this,p,o
var $async$qv=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=q.c
o===$&&A.f()
w=3
return A.b(o,$async$qv)
case 3:o=q.b
w=4
return A.b(o.alk(),$async$qv)
case 4:t=5
w=8
return A.b(d.$0(),$async$qv)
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
o.km(0)
w=r.pop()
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$qv,v)}}
B.aGC.prototype={}
B.aGD.prototype={}
B.aGE.prototype={}
B.bEM.prototype={
alk(){var w=new A.aT($.ba,x.k),v=new A.bD(w,x.c),u=this.b+1
if(u<=1){this.b=u
v.dN(0)}else this.c.iK(0,v)
return w},
km(d){var w,v=this,u=v.b
if(u===0)throw A.y(A.aR("Unable to release semaphore."));--u
v.b=u
w=v.c
if(!w.gae(0)){v.b=u+1
w.un().dN(0)}}}
B.b0S.prototype={}
B.b0N.prototype={
R(){return"AndroidAudioSource."+this.b}}
B.b1L.prototype={
R(){return"AudioManagerMode."+this.b}}
B.b1K.prototype={
R(){return"AudioInterruptionMode."+this.b}}
B.bk2.prototype={
e8(){return A.a5(["categoryOptions",new A.aa(C.c96,new B.bk3(),x.Q).a3(0,","),"allowHapticsAndSystemSoundsDuringRecording",!1],x.N,x.z)}}
B.Dy.prototype={
R(){return"IosAudioCategoryOption."+this.b}}
B.aAK.prototype={
aPT(d,e,f,g,h,i){var w=this,v=i==null?w.c:i,u=h==null?w.d:h,t=e!=null?e.a:w.e,s=d==null?w.f:d,r=f==null?w.r:f,q=g==null?w.w:g
return new B.aAK(w.a,w.b,v,u,t,s,r,q,w.x,w.y,w.z,w.Q,w.as)},
bYW(d,e,f,g,h){return this.aPT(d,null,e,f,g,h)},
bX6(d){var w=null
return this.aPT(w,d,w,w,w,w)},
e8(){var w=this,v=w.x,u=x.N,t=x.z
return A.a5(["encoder",w.a.b,"bitRate",w.b,"sampleRate",w.c,"numChannels",w.d,"device",null,"autoGain",w.f,"echoCancel",w.r,"noiseSuppress",w.w,"androidConfig",A.a5(["useLegacy",!1,"muteAudio",!1,"manageBluetooth",!0,"audioSource",v.d.b,"speakerphone",v.e,"audioManagerMode",v.f.b],u,t),"iosConfig",w.y.e8(),"audioInterruption",w.z.a,"audioRouteChange",w.Q.a,"streamBufferSize",w.as],u,t)},
n(d){var w=this
return"RecordConfig(\n  encoder: "+w.a.n(0)+",\n  bitRate: "+w.b+",\n  sampleRate: "+w.c+",\n  numChannels: "+w.d+",\n  device: "+A.n(w.e)+",\n  autoGain: "+w.f+",\n  echoCancel: "+w.r+",\n  noiseSuppress: "+w.w+",\n  audioInterruption: "+w.z.n(0)+",\n  audioRouteChange: "+w.Q.n(0)+",\n  streamBufferSize: "+w.as+",\n)"}}
B.N6.prototype={
ayE(d,e){var w=this.b
if((w.b&4)!==0)return
w.E(0,new B.Vu(d,e))
w.aH(0)},
asi(d){var w
if((this.b.b&4)!==0)throw A.y(B.dQX())
w=A.bH(d)
w.toString
this.a.send(w)},
pr(d,e,f){return this.bW2(0,e,f)},
bW2(d,e,f){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o
var $async$pr=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:o=u.b
if((o.b&4)!==0)throw A.y(B.dQX())
t=e!=null
s=!1
if(t)if(e!==1000)s=!(e>=3000&&e<=4999)
if(s)A.aF(A.d2("Invalid argument: "+A.n(e)+", close code must be 1000 or in the range 3000-4999",null))
s=f!=null
if(s&&D.cY.bF(f).length>123)A.aF(A.hf(f,"reason","reason must be <= 123 bytes long when encoded as UTF-8"))
o.aH(0)
if(t){o=s
r=e
q=f}else{q=null
r=null
o=!1}if(o){p=t?q:f
if(p==null)p=A.be(p)
u.a.close(r,p)}else{o=u.a
if(t)o.close(e)
else o.close()}return A.j(null,v)}})
return A.k($async$pr,v)},
$idQW:1}
B.FN.prototype={}
B.a_9.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.a_9&&e.a===this.a},
gG(d){return D.b.gG(this.a)}}
B.UQ.prototype={
u(d,e){var w,v,u,t
if(e==null)return!1
if(e instanceof B.UQ&&e.a.length===this.a.length){for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(u[t]!==w[t])return!1
return!0}return!1},
gG(d){return A.h2(this.a)},
n(d){return"BinaryDataReceived("+A.n(this.a)+")"}}
B.Vu.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.Vu&&e.a===this.a&&e.b===this.b},
gG(d){return A.h2([this.a,this.b])},
n(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.a_X.prototype={
n(d){var w=this.a
if(w.length===0)return"WebSocketException"
else return"WebSocketException: "+w},
$ibu:1}
B.a_W.prototype={
n(d){var w=this.a
if(w.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+w}}
B.b0x.prototype={
gaP2(){return this.b},
gaP3(){return this.c},
gaVb(d){return this.f.a},
gko(d){var w=this.r.b
w===$&&A.f()
w=w.b
w===$&&A.f()
return new A.fF(w,A.N(w).i("fF<1>"))},
gir(){var w,v=this,u=v.w
if(u===$){w=v.r.b
w===$&&A.f()
w=w.a
w===$&&A.f()
u=v.w=new B.aWh(v,w)}return u},
b72(d){d.cT(new B.b0B(this),new B.b0C(this),x.P)}}
B.aWh.prototype={
pr(d,e,f){var w=this.b
w.d=e
w.e=f
return this.atc(0)},
aH(d){return this.pr(0,null,null)}}
var z=a.updateTypes(["~()","~(@)","a9<C>()","a9<xc>()","~(oG)","c(Dy)","bF(dQW)","~(FN)","etM({instrucaoInicial:c?,onErro!~(c),onStatus!~(r3),onTranscricao!~(kL),somenteAudio!C,token!yX})"])
B.dHI.prototype={
$1(d){var w
if(x.f.b(d)){w=J.w(d,"text")
w=A.n(w==null?"":w)}else w=""
return w},
$S:101}
B.dMy.prototype={
$2(d,e){var w,v,u,t
for(w=e.length,v=this.a,u=v.$flags|0,t=0;t<w;++t){u&2&&A.bM(v,9)
v.setUint8(d+t,e.charCodeAt(t))}},
$S:1354}
B.c4U.prototype={
$0(){return this.a.b.e5(0)},
$S:3}
B.c4V.prototype={
$2(d,e){return null},
$S:31}
B.c4X.prototype={
$1(d){var w=0,v=A.l(x.P),u,t=this,s,r
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=t.a
if(r.x||r.w){w=1
break}s=r.b
w=3
return A.b(s.hi(1),$async$$1)
case 3:w=4
return A.b(s.asl(B.e5a(B.edv(new Uint8Array(4800))),!1),$async$$1)
case 4:r.f=!1
r.aGX().bZ(new B.c4W(r))
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:234}
B.c4W.prototype={
$2(d,e){this.a.r=!1},
$S:21}
B.c4Y.prototype={
$2(d,e){this.a.r=!1},
$S:21}
B.c4S.prototype={
$1(d){},
$S:25}
B.c4T.prototype={
$1(d){this.a.a=d},
$S:34}
B.c4Q.prototype={
$1(d){var w=0,v=A.l(x.P),u,t=this,s,r,q
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=t.a
if(q.x){w=1
break}w=3
return A.b(q.c.E(0,B.e5a(t.b)),$async$$1)
case 3:w=4
return A.b(q.C3(),$async$$1)
case 4:if(!q.z){s=q.b.k3
s=(s.e.b!==D.bi?s.gB(0):null).b}else s=!0
if(s){w=1
break}w=5
return A.b(q.HV(),$async$$1)
case 5:r=f
w=r!=null&&!q.x?6:7
break
case 6:q.f=!1
w=8
return A.b(q.C3(),$async$$1)
case 8:w=9
return A.b(q.HV(),$async$$1)
case 9:r=f
case 7:if(r!=null)throw A.y(r)
q.y=!1
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:234}
B.c4R.prototype={
$2(d,e){this.a.aws(d,e)},
$S:21}
B.c4Z.prototype={
$1(d){var w=0,v=A.l(x.P),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.b.b_(0),$async$$1)
case 2:t.c=B.dYM(C.acr)
t.w=t.f=!1
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:234}
B.c5_.prototype={
$1(d){},
$S:16}
B.dKA.prototype={
$1(d){},
$S:2}
B.bFJ.prototype={
$0(){var w=this.a
if(w.as||!w.Q)return
w.IV("inatividade")
w.f.$1("Fechei a conversa depois de quase 2 minutos sem fala para n\xe3o gastar \xe0 toa. Toque em Falar agora para continuar.")
w.lg()
w.d.$1(C.rP)},
$S:0}
B.bFE.prototype={
$1(d){var w=this.a
if(!w.Q)w.aB3(y.a)
else if(!w.as)w.f.$1("Conex\xe3o inst\xe1vel com o professor ao vivo.")},
$S:34}
B.bFD.prototype={
$0(){var w=this.b.c,v=w==null?null:D.b.q(w)
if(v==null)v=""
w=this.a
if(!w.Q){w.aB3(v.length!==0?"Sess\xe3o ao vivo recusada: "+v:y.a)
return}w.Q=!1
if(!w.as){if(v.length!==0)w.f.$1(v)
w.d.$1(C.rP)}},
$S:0}
B.bFF.prototype={
$0(){return A.aF(C.arn)},
$S:181}
B.bFG.prototype={
$0(){return A.aF(C.arn)},
$S:181}
B.bFH.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this.a
if(!n.Q||!n.ax||!n.at||n.ay||n.as||d.length===0)return
w=n.cx
v=n.cy.c8d(w.c8c(d),w.r)
for(w=v.a,u=w.length,t=x.N,s=x.G,r=x.z,q=0;p=w.length,q<p;w.length===u||(0,A.I)(w),++q){o=w[q]
p=n.r
if(p!=null)p.gir().a.E(0,D.U.bi(A.a5(["realtimeInput",A.a5(["audio",A.a5(["data",D.lL.gjO().bF(o),"mimeType","audio/pcm;rate=16000"],t,t)],t,s)],t,r),null))}if(p!==0)n.yM()
if(v.b)n.a_P()},
$S:548}
B.bFI.prototype={
$1(d){var w=this.a
if(!w.as)w.f.$1("O microfone parou de responder. Encerre e tente de novo.")},
$S:34}
B.bSS.prototype={
$1(d){var w=A.c8(J.w(this.a,d))
w=w==null?null:D.l.a8(w)
return w==null?0:w},
$S:89}
B.bSU.prototype={
$2(d,e){var w,v,u,t,s=x.N,r=A.cm(d.gbW(d),s)
r.v(0,e.gbW(e))
s=A.H(s,x.S)
for(r=A.dd(r,r.r,A.N(r).c),w=r.$ti.c;r.t();){v=r.d
if(v==null)v=w.a(v)
u=d.h(0,v)
if(u==null)u=0
t=e.h(0,v)
if(u>(t==null?0:t)){u=d.h(0,v)
u.toString}else{u=e.h(0,v)
u.toString}s.m(0,v,u)}return s},
$S:1356}
B.bST.prototype={
$2(d,e){return d>e?d:e},
$S:58}
B.bS4.prototype={
$2(d,e){var w=typeof d=="number"?d:A.uC(A.n(d))
return w!=null&&w>0?w:e},
$S:1357}
B.cBU.prototype={
$0(){var w,v,u,t=this
try{w=t.a
v=t.b
u=t.c
w.anI$=v.aUp(u).jw(new B.cBQ(w,t.d),new B.cBR(w))
w.anJ$=v.aUq(u).jw(new B.cBS(w),new B.cBT())}finally{t.e.km(0)}},
$S:12}
B.cBQ.prototype={
$1(d){var w,v=this.a.KH$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.bi(u,d)
this.b.$1(d)},
$S:431}
B.cBR.prototype={
$1(d){var w,v=this.a.KH$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)u.j0(d)},
$S:16}
B.cBS.prototype={
$1(d){var w,v=this.a.a78$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.bi(u,d)},
$S:430}
B.cBT.prototype={
$1(d){},
$S:16}
B.cD5.prototype={
$1(d){var w,v,u=this.a.wi$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.E(0,d)},
$S:548}
B.cD7.prototype={
$2(d,e){var w,v,u=this.a.wi$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.eb(d,e)},
$S:21}
B.cD6.prototype={
$0(){var w=this.a,v=w.wi$
w.a79$=w.wi$=null
if(v!=null)v.aH(0)},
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
return A.b($.CC().a67(0,q.a),$async$$0)
case 6:s.push(5)
w=4
break
case 3:s=[1]
case 4:u=1
p.km(0)
w=s.pop()
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:28}
B.b2O.prototype={
$0(){var w=0,v=A.l(x.r),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(s.D1(),$async$$0)
case 3:r=s
w=4
return A.b($.CC().MY(s.a,t.b),$async$$0)
case 4:u=r.ak_(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:429}
B.b2P.prototype={
$0(){var w=0,v=A.l(x.T),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b($.CC().nP(0,s.a),$async$$0)
case 3:r=e
w=4
return A.b(s.D1(),$async$$0)
case 4:u=r
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:436}
B.b2N.prototype={
$0(){return $.CC().L0(this.a.a)},
$S:142}
B.b2M.prototype={
$0(){return $.CC().UF(this.a.a,this.b)},
$S:142}
B.b2L.prototype={
$0(){return $.CC().Mg(this.a.a)},
$S:1358}
B.b2K.prototype={
$0(){var w=0,v=A.l(x.H),u=1,t=[],s=[],r=this,q
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=2
q=r.a
w=5
return A.b(q.a_D(),$async$$0)
case 5:w=6
return A.b(q.D1(),$async$$0)
case 6:q=q.a
w=9
return A.b($.CC().L0(q),$async$$0)
case 9:w=e?7:8
break
case 7:w=10
return A.b($.CC().nP(0,q),$async$$0)
case 10:case 8:s.push(4)
w=3
break
case 2:s=[1]
case 3:u=1
q=r.a
w=11
return A.b(q.BM(),$async$$0)
case 11:w=12
return A.b($.CC().fn(q.a),$async$$0)
case 12:w=s.pop()
break
case 4:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:3}
B.bSX.prototype={
$1(d){return D.b.aM(D.m.mP(d,16),2,"0")},
$S:32}
B.bk3.prototype={
$1(d){return d.b},
$S:z+5}
B.b4x.prototype={
$1(d){this.a.cM(0,this.b)},
$S:13}
B.b4y.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.ib(new B.a_X("Failed to connect WebSocket"))
else this.b.ayE(1006,"error")},
$S:13}
B.b4z.prototype={
$1(d){var w,v,u=this.a.b
if((u.b&4)!==0)return
w=d.data
w.toString
v=A.en()
if(typeof w==="string")v.b=new B.a_9(A.be(w))
else if(typeof w==="object"&&A.i7(A.id(w),"ArrayBuffer"))v.b=new B.UQ(A.Xv(x.i.a(w),0,null))
else throw A.y(A.aR("unexpected message type: "+J.b8(w).n(0)))
u.E(0,v.br())},
$S:8}
B.b4A.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cM(0,this.b)
this.b.ayE(d.code,d.reason)},
$S:13}
B.b0B.prototype={
$1(d){var w=d.b,v=this.a
new A.fF(w,A.N(w).i("fF<1>")).cQ(new B.b0y(v))
w=v.r.a
w===$&&A.f()
w=w.b
w===$&&A.f()
new A.fF(w,A.N(w).i("fF<1>")).EK(new B.b0z(d),new B.b0A(v,d))
v.f.dN(0)},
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
break A}w=d instanceof B.UQ
u=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.f()
w=w.a
w===$&&A.f()
w.E(0,u)
break A}w=d instanceof B.Vu
if(w){t=d.a
s=d.b}else{s=r
t=s}if(w){w=this.a
w.b=t
w.c=s
w=w.r.a
w===$&&A.f()
w=w.a
w===$&&A.f()
w.aH(0)}}},
$S:z+7}
B.b0z.prototype={
$1(d){var w,v,u,t,s,r,q
try{A:{w=d
v=null
s=typeof w=="string"
if(s)v=w
if(s){s=this.a
r=v
if((s.b.b&4)!==0)A.aF(B.dQX())
r=A.bH(r)
r.toString
s.a.send(r)
break A}u=null
s=x.p.b(w)
if(s)u=w
if(s){this.a.asi(u)
break A}t=null
s=x.L.b(w)
if(s)t=w
if(s){this.a.asi(new Uint8Array(A.jc(t)))
break A}s=A.bN("Cannot send "+J.b8(d).n(0))
throw A.y(s)}}catch(q){if(!(A.a2(q) instanceof B.a_W))throw q}},
$S:20}
B.b0A.prototype={
$0(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
r=s.a
w=6
return A.b(s.b.pr(0,r.d,r.e),$async$$0)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
if(!(A.a2(p) instanceof B.a_W))throw p
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:3}
B.b0C.prototype={
$1(d){var w,v=d instanceof A.yW?d:new A.a_V(J.a3(d)),u=this.a
u.f.ib(v)
u=u.r.a
u===$&&A.f()
w=u.a
w===$&&A.f()
w.j0(v)
u=u.a
u===$&&A.f()
u.aH(0)},
$S:34};(function installTearOffs(){var w=a.installStaticTearOff,v=a._instance_0u,u=a._instance_1u
w(B,"ecd",0,null,["$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token"],["eK_"],8,0)
var t
v(t=B.aCO.prototype,"gbzQ","aEG",0)
u(t,"gbcj","bck",1)
v(t=B.as7.prototype,"gc3u","u6",2)
v(t,"gaY_","uD",3)
u(t,"gbs7","bs8",4)})();(function inheritance(){var w=a.mixin,v=a.inheritMany,u=a.inherit
v(A.Q,[B.br7,B.NW,B.c4P,B.aCO,B.ae5,B.YO,B.bvv,B.kL,B.yX,B.rZ,B.aDK,B.bUx,B.cBP,B.cD4,B.aGC,B.bEM,B.b0S,B.bk2,B.aAK,B.N6,B.FN,B.a_X])
v(A.f6,[B.r3,B.b0N,B.b1L,B.b1K,B.Dy])
v(A.bV,[B.dHI,B.c4X,B.c4S,B.c4T,B.c4Q,B.c4Z,B.c5_,B.dKA,B.bFE,B.bFH,B.bFI,B.bSS,B.cBQ,B.cBR,B.cBS,B.cBT,B.cD5,B.bSX,B.bk3,B.b4x,B.b4y,B.b4z,B.b4A,B.b0B,B.b0y,B.b0z,B.b0C])
v(A.cI,[B.dMy,B.c4V,B.c4W,B.c4Y,B.c4R,B.bSU,B.bST,B.bS4,B.cD7])
u(B.aDL,A.k0)
u(B.aLi,B.aDL)
v(A.ci,[B.c4U,B.bFJ,B.bFD,B.bFF,B.bFG,B.cBU,B.cD6,B.b2J,B.b2O,B.b2P,B.b2N,B.b2M,B.b2L,B.b2K,B.b0A])
u(B.aGD,B.aGC)
u(B.aGE,B.aGD)
u(B.as7,B.aGE)
v(B.FN,[B.a_9,B.UQ,B.Vu])
u(B.a_W,B.a_X)
u(B.b0x,A.acU)
u(B.aWh,A.NE)
w(B.aGC,B.bUx)
w(B.aGD,B.cBP)
w(B.aGE,B.cD4)})()
A.bE(b.typeUniverse,JSON.parse('{"aLi":{"k0":[],"lZ":[]},"rZ":{"bu":[]},"aDL":{"k0":[],"lZ":[]},"N6":{"dQW":[]},"a_9":{"FN":[]},"UQ":{"FN":[]},"Vu":{"FN":[]},"a_X":{"bu":[]},"a_W":{"bu":[]},"aWh":{"hi":["@"]}}'))
var y={a:"N\xe3o foi poss\xedvel conectar ao professor ao vivo."}
var x=(function rtii(){var w=A.J
return{g:w("xc"),E:w("N6"),d:w("A7<@>"),M:w("a1<c,Q>"),w:w("a1<c,c>"),J:w("a1<c,T>"),_:w("a9<@>"),B:w("a9<c?>"),x:w("a9<~>"),O:w("q<a9<~>>"),A:w("q<U<c,Q>>"),m:w("q<U<c,c>>"),s:w("q<c>"),a:w("q<ib>"),o:w("aQ"),j:w("L<@>"),L:w("L<p>"),G:w("U<c,c>"),f:w("U<@,@>"),Q:w("aa<Dy,c>"),i:w("AS"),P:w("bF"),K:w("Q"),b:w("aDK"),r:w("c5<ib>"),N:w("c"),p:w("ib"),W:w("FN"),Y:w("eV<oG>"),U:w("eV<wl>"),l:w("eV<ib>"),V:w("bD<N6>"),c:w("bD<@>"),h:w("bD<~>"),C:w("rc<aQ>"),e:w("aT<N6>"),k:w("aT<@>"),D:w("aT<~>"),y:w("C"),z:w("@"),S:w("p"),X:w("Q?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.am0={text:0}
C.b1Y=new A.b4(11e7)
C.yO=w([],x.a)
C.a19=new B.NW(!1,C.yO,"","",!1,!1,!1,null,!1)
C.bA2=new B.Dy(3,"defaultToSpeaker")
C.bA1=new B.Dy(2,"allowBluetooth")
C.bA3=new B.Dy(5,"allowBluetoothA2DP")
C.c96=w([C.bA2,C.bA1,C.bA3],A.J("q<Dy>"))
C.acr=w([],A.J("q<lZ>"))
C.d6r={model:0,generationConfig:1,systemInstruction:2,inputAudioTranscription:3,outputAudioTranscription:4,contextWindowCompression:5,realtimeInputConfig:6}
C.d8r={responseModalities:0,maxOutputTokens:1,thinkingConfig:2,speechConfig:3}
C.c6w=w(["AUDIO"],x.s)
C.d9w={thinkingLevel:0}
C.d06=new A.a1(C.d9w,["MINIMAL"],x.w)
C.d8P={languageCode:0,voiceConfig:1}
C.d9e={prebuiltVoiceConfig:0}
C.d9O={voiceName:0}
C.d_U=new A.a1(C.d9O,["Charon"],x.w)
C.cZH=new A.a1(C.d9e,[C.d_U],A.J("a1<c,U<c,c>>"))
C.cUU=new A.a1(C.d8P,["pt-BR",C.cZH],x.M)
C.cWC=new A.a1(C.d8r,[C.c6w,1250,C.d06,C.cUU],x.M)
C.d9c={parts:0}
C.cVA=new A.a1(C.am0,["Voc\xea \xe9 o Professor Jur\xeddico do Estudos Jur\xeddicos. Fale sempre em portugu\xeas do Brasil, com voz masculina, linguagem simples e direta. Responda normalmente em 20 a 40 segundos: ideia central, exemplo curto e uma pergunta ou fechamento. S\xf3 alongue se o aluno pedir. N\xe3o invente lei, artigo, s\xfamula ou julgado; se n\xe3o souber, diga que precisa conferir. Em imagem de estudo, diga o tema e explique o que est\xe1 vis\xedvel; se n\xe3o for estudo, pe\xe7a com bom humor para apontar para livro, slide, caderno ou tela."],x.w)
C.ceC=w([C.cVA],x.m)
C.cU9=new A.a1(C.d9c,[C.ceC],A.J("a1<c,L<U<c,c>>>"))
C.d8Q={languageCodes:0}
C.cQc=w(["pt-BR"],x.s)
C.alu=new A.a1(C.d8Q,[C.cQc],A.J("a1<c,L<c>>"))
C.d9y={triggerTokens:0,slidingWindow:1}
C.d9u={targetTokens:0}
C.cZG=new A.a1(C.d9u,["5000"],x.w)
C.cZP=new A.a1(C.d9y,["10000",C.cZG],x.M)
C.d7I={automaticActivityDetection:0,activityHandling:1,turnCoverage:2}
C.d8N={disabled:0,startOfSpeechSensitivity:1,endOfSpeechSensitivity:2,prefixPaddingMs:3,silenceDurationMs:4}
C.cV4=new A.a1(C.d8N,[!1,"START_SENSITIVITY_HIGH","END_SENSITIVITY_LOW",200,800],x.M)
C.d_E=new A.a1(C.d7I,[C.cV4,"START_OF_ACTIVITY_INTERRUPTS","TURN_INCLUDES_ONLY_ACTIVITY"],x.M)
C.cUY=new A.a1(C.d6r,["models/gemini-live-1",C.cWC,C.cU9,C.alu,C.alu,C.cZP,C.d_E],A.J("a1<c,@>"))
C.QU={TEXT:0,AUDIO:1,IMAGE:2,VIDEO:3,DOCUMENT:4}
C.cWD=new A.a1(C.QU,[0.75,3,1,1,0.75],x.J)
C.cWE=new A.a1(C.QU,[0.0375,0.15,0.05,0.05,0.0375],x.J)
C.cWF=new A.a1(C.QU,[4.5,12,4.5,4.5,4.5],x.J)
C.zV=new B.r3(0,"inativo")
C.pt=new B.r3(1,"conectando")
C.kI=new B.r3(2,"ouvindo")
C.jO=new B.r3(3,"falando")
C.w8=new B.r3(4,"erro")
C.rP=new B.r3(5,"encerrado")
C.arn=new B.rZ(y.a)
C.aro=new B.rZ("N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo.")
C.dtb=new B.rZ("Sess\xe3o encerrada.")
C.aC0=new B.b0N(7,"voiceCommunication")
C.aEX=new B.b1L(3,"modeInCommunication")
C.aCf=new B.b0S(C.aC0,!0,C.aEX)
C.aNl=new B.bk2()
C.aER=new B.b1K(1,"pause")
C.dFK=new B.aAK(D.aEQ,128e3,16e3,1,null,!0,!0,!0,C.aCf,C.aNl,C.aER,D.VR,4096)
C.RL=new B.YO(C.yO,!1)
C.f5y=new B.ae5(0,0,0,0,0,D.jH,D.jH,D.jH)})();(function staticFields(){$.dBu=null})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eXg","efT",()=>A.e1w())})()};
(a=>{a["OY4tRU9/pf7YN/X878+1zGZmOeM="]=a.current})($__dart_deferred_initializers__);