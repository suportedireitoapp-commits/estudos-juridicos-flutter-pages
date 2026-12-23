((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,E,B={bnc:function bnc(){var _=this
_.d=0.004
_.e=1
_.f=0
_.r=!1
_.w=0},
dGH(d){return d?"Precisamos da sua c\xe2mera e microfone. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe C\xe2mera e Microfone em Permitir.":"Precisamos da permiss\xe3o do microfone para voc\xea conversar com o professor. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe Microfone em Permitir."},
dx3(d,e,f,g){return B.ezu(d,e,f,g)},
ezu(d,e,f,g){var w=0,v=A.l(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$dx3=A.h(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:if(f.length===0||g.gpP()){w=1
break}t=4
n=$.bb().b
n===$&&A.f()
r=n
q=r.gaL().e.a
if(q==null){w=1
break}n=r.ax
n===$&&A.f()
m=x.N
l=A.a4(["Authorization","Bearer "+q.c],m,m)
w=7
return A.b(n.jK("me-explique-token",A.a4(["acao","uso","sessaoId",f,"uso",g.aC(),"duracaoSegundos",d,"motivo",e],m,x.K),l).aJ(0,D.eS),$async$dx3)
case 7:t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.a1(j)
o=A.an(j)
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$dx3,v)},
ewQ(d){var w,v,u,t,s,r,q,p,o,n,m,l=d
if(x.L.b(l))l=D.aR.a4J(0,l,!0)
if(typeof l=="string")try{l=D.X.bz(0,l,null)}catch(u){return C.a_E}t=x.f
if(!t.b(l))return C.a_E
s=B.ehY(J.x(l,"usageMetadata"))
if(J.x(l,"setupComplete")!=null)return new B.MA(!0,C.yB,"","",!1,!1,!1,s,!1)
if(J.x(l,"goAway")!=null)return new B.MA(!1,C.yB,"","",!1,!1,!1,s,!0)
r=J.x(l,"serverContent")
if(!t.b(r))return new B.MA(!1,C.yB,"","",!1,!1,!1,s,!1)
w=A.a([],x.a)
q=J.R(r)
p=q.h(r,"modelTurn")
if(t.b(p)&&x.j.b(J.x(p,"parts")))for(o=J.aj(x.j.a(J.x(p,"parts")));o.q();){n=o.gC(o)
if(!t.b(n))continue
v=J.x(n,"inlineData")
m=!1
if(t.b(v))if(typeof J.x(v,"data")=="string"){m=J.x(v,"mimeType")
m=A.n(m==null?"":m)
m=A.fu(m,"audio",0)}if(m)try{J.bc(w,D.mT.bL(A.be(J.x(v,"data"))))}catch(u){}}t=new B.du5()
return new B.MA(!1,w,t.$1(q.h(r,"inputTranscription")),t.$1(q.h(r,"outputTranscription")),J.z(q.h(r,"interrupted"),!0),J.z(q.h(r,"turnComplete"),!0),J.z(q.h(r,"generationComplete"),!0),s,!1)},
dZH(d){var w,v=new DataView(new ArrayBuffer(44)),u=new B.dyJ(v)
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
u=A.G(J.na(D.ed.gd0(v)),x.S)
D.c.v(u,d)
return new Uint8Array(A.jb(u))},
dRM(d){var w=D.kA.wF()
return new B.aII(d,null,null,w)},
dRF(d){var w=A.oH(),v=B.dKH(C.aay),u=$.wr()
return new B.c_B(d,w,v,new A.B4(u),A.dG(null,x.H))},
dYy(){var w=$.dor;(w==null?$.dor=B.dRF(new B.dwQ()):w).akV()},
euC(d,e,f,g,h,i){return new B.aAB(i,h,d,f,g,e,new B.bnc(),new B.brw(A.a([],x.a)),C.f_k)},
qv:function qv(d,e){this.a=d
this.b=e},
MA:function MA(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
du5:function du5(){},
dyJ:function dyJ(d){this.a=d},
aII:function aII(d,e,f,g){var _=this
_.Q=d
_.r=null
_.c=e
_.d=f
_.a=g
_.b=null},
c_B:function c_B(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.z=_.y=_.x=_.w=_.r=_.f=!1},
c_G:function c_G(d){this.a=d},
c_H:function c_H(){},
c_J:function c_J(d){this.a=d},
c_I:function c_I(d){this.a=d},
c_K:function c_K(d){this.a=d},
c_E:function c_E(){},
c_F:function c_F(d){this.a=d},
c_C:function c_C(d,e){this.a=d
this.b=e},
c_D:function c_D(d){this.a=d},
c_L:function c_L(d){this.a=d},
c_M:function c_M(){},
dwQ:function dwQ(){},
aAB:function aAB(d,e,f,g,h,i,j,k,l){var _=this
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
bBI:function bBI(d){this.a=d},
bBD:function bBD(d){this.a=d},
bBC:function bBC(d,e){this.a=d
this.b=e},
bBE:function bBE(){},
bBF:function bBF(){},
bBG:function bBG(d){this.a=d},
bBH:function bBH(d){this.a=d},
dEE(d){var w,v,u,t,s,r,q,p=A.I(x.N,x.S)
if(!x.j.b(d))return p
for(w=J.aj(d),v=x.f;w.q();){u=w.gC(w)
if(!v.b(u))continue
t=J.R(u)
s=t.h(u,"modality")
r=D.b.u(A.n(s==null?"":s)).toUpperCase()
t=A.cc(t.h(u,"tokenCount"))
q=t==null?null:D.l.a9(t)
if(q==null)q=0
if(r.length===0||q<=0)continue
t=p.h(0,r)
p.m(0,r,(t==null?0:t)+q)}return p},
ehY(d){var w,v,u
if(!x.f.b(d))return null
w=new B.bOa(d)
v=J.R(d)
u=new B.acb(w.$1("promptTokenCount"),w.$1("cachedContentTokenCount"),w.$1("responseTokenCount"),w.$1("thoughtsTokenCount"),w.$1("totalTokenCount"),B.dEE(v.h(d,"promptTokensDetails")),B.dEE(v.h(d,"cacheTokensDetails")),B.dEE(v.h(d,"responseTokensDetails")))
return u.gpP()?null:u},
acb:function acb(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bOa:function bOa(d){this.a=d},
bOc:function bOc(){},
bOb:function bOb(){},
Xm:function Xm(d,e){this.a=d
this.b=e},
brw:function brw(d){var _=this
_.d=d
_.f=_.e=0
_.w=_.r=!1},
dQK(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.X.bz(0,o,null)}catch(w){o=null}v=x.f
if(!v.b(o))throw A.y(C.api)
u=J.x(o,"token")
t=D.b.u(A.n(u==null?"":u))
u=J.x(o,"modelo")
if(u==null)u=J.x(o,"model")
s=D.b.u(A.n(u==null?"":u))
if(t.length===0||s.length===0)throw A.y(C.api)
r=J.x(o,"setup")
u=new B.bNs()
q=A.cc(J.x(o,"limiteSegundos"))
p=q==null?null:D.l.a9(q)
if(p==null)p=300
v=v.b(r)?A.c5(r,x.N,x.z):null
q=J.x(o,"sessaoId")
return new B.yf(t,v,D.b.u(A.n(q==null?"":q)),D.m.Z(p,30,300),u.$2(J.x(o,"alertaCustoUsd"),0.1),u.$2(J.x(o,"tetoCustoUsd"),0.15))},
bs6(d){return new B.ru(d)},
kt:function kt(d,e,f){this.a=d
this.b=e
this.c=f},
yf:function yf(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
bNs:function bNs(){},
ru:function ru(d){this.a=d},
dKH(d){var w,v=A.bhp(!1),u=A.dAu()
u.ea(0,0,0)
w=D.kA.wF()
return new A.a4n(v,d,!0,u,w)},
aBy:function aBy(){},
aBx:function aBx(d,e,f){this.d=d
this.e=e
this.f=f},
e5f(){var w=null,v=A.vj(w,x.d)
v=new B.aqa(B.ehZ(),new B.bAU(v),w,w,w,w,w,w,w,w,A.cJ(0,0,300,0,0))
v.b4r()
return v},
bPQ:function bPQ(){},
cuZ:function cuZ(){},
cv3:function cv3(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cv_:function cv_(d,e){this.a=d
this.b=e},
cv0:function cv0(d){this.a=d},
cv1:function cv1(d){this.a=d},
cv2:function cv2(){},
cwb:function cwb(){},
cwc:function cwc(d){this.a=d},
cwe:function cwe(d){this.a=d},
cwd:function cwd(d){this.a=d},
aqa:function aqa(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=$
_.d=null
_.vV$=f
_.a5x$=g
_.JG$=h
_.alE$=i
_.a5w$=j
_.alF$=k
_.alD$=l
_.bWC$=m
_.c7j$=n},
b_u:function b_u(d){this.a=d},
b_z:function b_z(d,e){this.a=d
this.b=e},
b_A:function b_A(d){this.a=d},
b_y:function b_y(d){this.a=d},
b_x:function b_x(d,e){this.a=d
this.b=e},
b_w:function b_w(d){this.a=d},
b_v:function b_v(d){this.a=d},
aEk:function aEk(){},
aEl:function aEl(){},
aEm:function aEm(){},
bAU:function bAU(d){this.b=0
this.c=d},
ehZ(){var w,v,u,t=J.j7(16,x.S)
for(w=0;w<16;++w)t[w]=$.e12().kK(256)
t[6]=t[6]&15|64
t[8]=t[8]&63|128
v=new A.a8(t,new B.bOf(),A.a0(t).i("a8<1,c>")).hV(0)
u=D.b.Y(v,0,8)+"-"+D.b.Y(v,8,12)+"-"+D.b.Y(v,12,16)+"-"+D.b.Y(v,16,20)+"-"+D.b.Y(v,20,32)
return u.charCodeAt(0)==0?u:u},
bOf:function bOf(){},
aYD:function aYD(d,e,f){this.d=d
this.e=e
this.f=f},
aYy:function aYy(d,e){this.a=d
this.b=e},
aZw:function aZw(d,e){this.a=d
this.b=e},
aZv:function aZv(d,e){this.a=d
this.b=e},
bge:function bge(){},
bgf:function bgf(){},
Cx:function Cx(d,e){this.a=d
this.b=e},
ayC:function ayC(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
dzS(d,e){return B.e5J(d,e)},
e5J(d,e){var w=0,v=A.l(x.E),u,t,s,r,q,p,o
var $async$dzS=A.h(function(f,g){if(f===1)return A.i(g,v)
for(;;)switch(w){case 0:if(!d.w3("ws")&&!d.w3("wss"))throw A.y(A.ha(d,"url","only ws: and wss: schemes are supported"))
t=b.G
s=t.WebSocket
r=d.n(0)
t=t.Array
t=new t()
q=new s(r,t)
q.binaryType="arraybuffer"
p=new B.LK(q,A.qw(null,null,!1,x.W))
t=new A.aS($.b5,x.e)
o=new A.bA(t,x.V)
if(J.z(q.readyState,1))o.cH(0,p)
else if(J.z(q.readyState,2)||J.z(q.readyState,3))o.i2(new B.Zx("Unexpected WebSocket state: "+A.n(q.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.qH(q,"open",!1,x.C).gP(0).b5(new B.b1h(o,p),x.H)
s=x.C
r=x.H
new A.qH(q,"error",!1,s).gP(0).b5(new B.b1i(o,p),r)
A.EQ(q,"message",new B.b1j(p),!1,x.o)
new A.qH(q,"close",!1,s).gP(0).b5(new B.b1k(o,p),r)
u=t
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$dzS,v)},
LK:function LK(d,e){this.a=d
this.b=e},
b1h:function b1h(d,e){this.a=d
this.b=e},
b1i:function b1i(d,e){this.a=d
this.b=e},
b1j:function b1j(d){this.a=d},
b1k:function b1k(d,e){this.a=d
this.b=e},
dDd(){return new B.Zw("Connection Closed")},
EG:function EG(){},
YM:function YM(d){this.a=d},
Tl:function Tl(d){this.a=d},
U_:function U_(d,e){this.a=d
this.b=e},
Zx:function Zx(d){this.a=d},
Zw:function Zw(d){this.a=d},
e4S(d){var w=new B.aYi(new A.bA(new A.aS($.b5,x.D),x.h),A.dPe(!1,!0,x.X))
w.b4p(d)
return w},
aYi:function aYi(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.f=d
_.r=e
_.w=$},
aYm:function aYm(d){this.a=d},
aYj:function aYj(d){this.a=d},
aYk:function aYk(d){this.a=d},
aYl:function aYl(d,e){this.a=d
this.b=e},
aYn:function aYn(d){this.a=d},
aTr:function aTr(d,e){this.b=d
this.a=e}},C
J=c[1]
A=c[0]
D=c[2]
E=c[195]
B=a.updateHolder(c[143],B)
C=c[865]
B.bnc.prototype={
c3i(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.length,d=e/2|0
if(d===0)return a0
w=A.LM(a0)
for(v=0,u=0;u<d;++u){t=w.getInt16(u*2,!0)/32768
v+=t*t}s=Math.sqrt(v/d)
r=f.d
q=Math.max(0.012,r*3.2)
p=Math.max(0.007,r*1.8)
if(s>=q){f.r=!0
f.w=0}else if(s<p){if(++f.w>=6)f.r=!1
f.d=D.l.Z(r*0.97+s*0.03,0.0015,0.05)}else f.w=0
if(f.r&&s>0.001){o=D.l.Z(0.16/s,0.35,8)
r=f.e
n=o>r?0.35:0.12
f.e=r+(o-r)*n}m=new Uint8Array(e)
l=A.LM(m)
for(e=l.$flags|0,k=0,u=0;u<d;++u){r=u*2
j=w.getInt16(r,!0)/32768*f.e
i=Math.abs(j)
if(i>0.95)j=J.kH(j)*(0.95+0.050000000000000044*(1-Math.exp(-(i-0.95))))
k+=j*j
h=D.l.ab(D.l.Z(j,-1,1)*32767)
e&2&&A.bI(l,7)
l.setInt16(r,h,!0)}g=D.l.Z(Math.sqrt(k/d)/0.3,0,1)
e=f.f
e=g>e?g:e*0.72+g*0.28
f.f=e
$.FF().sB(0,e)
$.FE().sB(0,f.r)
return m},
a8p(){var w=this
w.d=0.004
w.e=1
w.f=0
w.r=!1
w.w=0
$.FF().sB(0,0)
$.FE().sB(0,!1)}}
B.qv.prototype={
N(){return"StatusProfessorLive."+this.b}}
B.MA.prototype={}
B.aII.prototype={
aog(d){var w=0,v=A.l(x.b),u,t=this,s
var $async$aog=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=t.Q
u=new B.aBx(0,"audio/wav",A.dPg(D.bl.dN(s,0,s.length),x.L))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$aog,v)}}
B.c_B.prototype={
auv(d,e){var w=this
if(w.y||w.x)return
w.y=!0
w.a.$1("A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.")},
aEy(){var w=A.eBe(new B.c_G(this),new B.c_H(),null,null,x.x)
w.toString
return w},
akV(){var w=this
if(w.x||w.r||w.w)return
w.r=!0
w.e=w.e.b5(new B.c_J(w),x.P).bZ(new B.c_K(w))},
a7R(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$a7R=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.akV()
u=3
w=6
return A.b(s.b.h9(1),$async$a7R)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a1(o)
q=A.an(o)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a7R,v)},
GW(){return this.btP()},
btP(){var w=0,v=A.l(x.X),u,t=this,s,r
var $async$GW=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r={}
r.a=null
s=x.H
w=3
return A.b(A.dBi(A.a([t.aEy().d_(new B.c_E(),new B.c_F(r),x.P),A.fS(D.jq,null,s)],x.O),s),$async$GW)
case 3:u=r.a
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$GW,v)},
Bs(){var w=0,v=A.l(x.H),u=this,t,s
var $async$Bs=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=!u.f?2:3
break
case 2:u.f=!0
w=4
return A.b(u.b.aqm(u.c,!1),$async$Bs)
case 4:case 3:t=u.b
s=t.k3
w=(s.e.b!==D.bf?s.gB(0):null).a.a===D.mu?5:6
break
case 5:s=t.y1
s=s.e.b!==D.bf?s.gB(0):null
s.toString
s=J.at(s)
w=7
return A.b(t.Am(0,D.a5,Math.max(0,s-1)),$async$Bs)
case 7:case 6:return A.j(null,v)}})
return A.k($async$Bs,v)},
Et(){var w=0,v=A.l(x.y),u,t=2,s=[],r=this,q,p,o,n,m
var $async$Et=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.x){u=!1
w=1
break}if(!r.w){r.akV()
u=!0
w=1
break}t=4
w=7
return A.b(r.Bs(),$async$Et)
case 7:r.y=!1
w=8
return A.b(r.GW(),$async$Et)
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
o=A.an(m)
r.auv(p,o)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Et,v)},
a7A(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$a7A=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.z=!0
u=3
w=6
return A.b(s.b.da(0),$async$a7A)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a1(o)
q=A.an(o)
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$a7A,v)},
a8G(){var w=0,v=A.l(x.H),u=this,t
var $async$a8G=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.z=!1
w=(u.w?!u.x:t)?2:3
break
case 2:w=4
return A.b(u.Et(),$async$a8G)
case 4:case 3:return A.j(null,v)}})
return A.k($async$a8G,v)},
bP9(d){var w
if(this.x||d.length===0)return
w=this.d
w.E(0,d)
if(w.gD(w)>=28800)this.axF()},
axF(){var w,v=this,u=v.d.aTt()
if(u.length===0)return
v.w=!0
w=B.dZH(u)
v.e=v.e.b5(new B.c_C(v,w),x.P).bZ(new B.c_D(v))},
bZf(){var w=this
w.d.a4(0)
w.e=w.e.b5(new B.c_L(w),x.P).bZ(new B.c_M())},
lQ(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o
var $async$lQ=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.x=!0
s.d.a4(0)
u=3
w=6
return A.b(s.b.b0(0),$async$lQ)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a1(o)
q=A.an(o)
w=5
break
case 2:w=1
break
case 5:w=7
return A.b(s.b.p(),$async$lQ)
case 7:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$lQ,v)}}
B.aAB.prototype={
gvk(){var w,v,u=this.z
if(u===$){w=this.f
v=$.dor
if(v==null)v=B.dRF(w)
$.dor=null
v.a=w
this.z=v
u=v}return u},
zo(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$zo=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=s.d
n.$1(C.pr)
r=B.e5f()
s.x=r
q=null
u=3
w=6
return A.b(r.bYe(),$async$zo)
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
case 5:if(!q)throw A.y(B.bs6(B.dGH(!s.b)))
w=7
return A.b(s.gvk().a7R(),$async$zo)
case 7:s.dx=new A.aQ(Date.now(),0,!1)
w=8
return A.b(s.NN(),$async$zo)
case 8:s.ym()
o=s.c
if(o==null)o="Estou apontando a c\xe2mera agora. Diga em uma frase o que voc\xea est\xe1 vendo e comece a explicar se for material de estudo."
n.$1(C.jG)
s.aOr(o,!0)
s.ch=A.cw(D.C2,s.gbvV())
w=9
return A.b(s.a_y(r),$async$zo)
case 9:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$zo,v)},
NN(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p
var $async$NN=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:if(s.as)throw A.y(C.doG)
u=3
w=6
return A.b(s.Mr("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained"),$async$NN)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
r=A.a1(p)
w=7
return A.b(s.GE(),$async$NN)
case 7:if(s.as)throw p
throw A.y(B.bs6(r instanceof B.ru?r.a:y.a))
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$NN,v)},
aCo(){var w=this,v=w.ch
if(v!=null)v.T(0)
w.ch=null
if(!w.ax){w.cx.a8p()
w.cy.Do()}w.ax=!0},
gbjK(){var w=this.dx
if(w==null)return 0
return D.m.Z(D.m.ai(new A.aQ(Date.now(),0,!1).dd(w).a,1e6),0,3600)},
HT(d){var w=this.db
if(w.gpP())return
B.dx3(this.gbjK(),d,this.a.d,w)},
ym(){var w=this,v=w.CW
if(v!=null)v.T(0)
if(w.as||!w.Q)return
w.CW=A.cw(C.b_t,new B.bBI(w))},
b9m(d){var w,v,u=this
if(d==null)return
w=u.db.c_F(d)
u.db=w
v=w.gbUH()
if(!u.dy&&v>=u.a.f){u.dy=!0
u.HT("alerta_custo")}if(!u.fr&&v>=u.a.r){u.fr=!0
u.HT("teto_custo")
u.f.$1("Fechei esta conversa ao atingir o teto de custo da sess\xe3o. Toque em Falar agora para come\xe7ar outra.")
u.lc()
u.d.$1(C.rD)}},
Zt(){var w,v
if(!this.Q||this.as)return
w=this.r
if(w!=null){v=x.N
w.gih().a.E(0,D.X.bp(A.a4(["realtimeInput",A.a4(["audioStreamEnd",!0],v,x.y)],v,x.z),null))}},
Mr(d){return this.b7d(d)},
b7d(d){var w=0,v=A.l(x.H),u=this,t,s,r,q,p
var $async$Mr=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=u.a
p=u.r=B.e4S(B.dzS(A.d4(d+"?access_token="+A.hO(2,q.a,D.aR,!1),0,null),null))
u.id=new A.bA(new A.aS($.b5,x.D),x.h)
t=p.r.b
t===$&&A.f()
t=t.b
t===$&&A.f()
u.w=new A.fs(t,A.N(t).i("fs<1>")).h3(u.gb9k(),new B.bBC(u,p),new B.bBD(u))
w=2
return A.b(p.f.a.lp(0,D.hg,new B.bBE()),$async$Mr)
case 2:t=p.gih()
s=q.c
if(s==null)s=C.cQZ
q=x.N
r=x.z
t.a.E(0,D.X.bp(A.a4(["setup",A.c5(s,q,r)],q,r),null))
w=3
return A.b(u.id.a.lp(0,D.hg,new B.bBF()),$async$Mr)
case 3:return A.j(null,v)}})
return A.k($async$Mr,v)},
ayO(d){var w=this.id
if(w!=null&&(w.a.a&30)===0)w.i2(new B.ru(d))},
b9l(d){var w,v,u,t,s,r,q,p=this,o=B.ewQ(d)
p.b9m(o.w)
if(o.x){p.HT("go_away")
p.f.$1("O servi\xe7o de voz encerrou esta sess\xe3o. Toque em Falar agora para continuar.")
p.lc()
p.d.$1(C.rD)
return}if(o.a){p.Q=!0
p.d.$1(C.kn)
w=p.id
if(w!=null&&(w.a.a&30)===0)w.dF(0)
return}for(v=o.b,u=v.length,t=p.d,s=0;s<v.length;v.length===u||(0,A.J)(v),++s){r=v[s]
p.gvk().bP9(r)
p.ym()
t.$1(C.jG)}p.fy=p.fy+o.c
p.go=p.go+o.d
if(o.e){p.gvk().bZf()
t.$1(C.kn)}v=o.f
if(v||o.r){u=p.gvk()
q=u.d
if(q.gbt(q))u.axF()
u=D.b.u(p.fy)
if(u.length!==0){p.e.$1(new B.kt("aluno",E.dWF(u),0))
p.fy=""}u=D.b.u(p.go)
if(u.length!==0){p.e.$1(new B.kt("professor",u,0))
p.go=""}if(v){p.aCo()
p.HT("turno")
p.ym()
t.$1(C.kn)}}},
a_y(d){return this.btO(d)},
btO(d){var w=0,v=A.l(x.H),u=this
var $async$a_y=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(d.pY(C.dAJ),$async$a_y)
case 2:u.y=f.js(new B.bBG(u),new B.bBH(u))
return A.j(null,v)}})
return A.k($async$a_y,v)},
aOr(d,e){var w,v,u,t=this
if(!t.Q||t.as||t.ay)return
w=t.r
if(w!=null){v=x.N
u=x.K
w.gih().a.E(0,D.X.bp(A.a4(["clientContent",A.a4(["turns",A.a([A.a4(["role","user","parts",A.a([A.a4(["text",d],v,v)],x.m)],v,u)],x.A),"turnComplete",!0],v,u)],v,x.z),null))}t.ym()
if(!e)t.d.$1(C.jG)},
aOq(d){return this.aOr(d,!1)},
aOp(d,e){var w,v,u=this
if(!u.Q||u.as||u.ay||d.length===0)return
w=u.r
if(w!=null){v=x.N
w.gih().a.E(0,D.X.bp(A.a4(["realtimeInput",A.a4(["video",A.a4(["data",D.lz.gjG().bL(d),"mimeType",e],v,v)],v,x.G)],v,x.z),null))}u.ym()},
bW5(d){return this.aOp(d,"image/jpeg")},
aLn(){var w=this,v=w.at
w.at=!v
if(v){if(w.cy.Do())w.Zt()
$.FF().sB(0,0)
$.FE().sB(0,!1)}else{w.cx.a8p()
w.cy.Do()
w.ym()}return w.at},
SG(d){return this.bUW(d)},
bUW(d){var w=0,v=A.l(x.H),u=this
var $async$SG=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:u.ay=d
w=d?2:4
break
case 2:if(u.cy.Do())u.Zt()
$.FF().sB(0,0)
$.FE().sB(0,!1)
w=5
return A.b(u.gvk().a7A(),$async$SG)
case 5:w=3
break
case 4:u.cx.a8p()
u.cy.Do()
u.ym()
w=6
return A.b(u.gvk().a8G(),$async$SG)
case 6:case 3:return A.j(null,v)}})
return A.k($async$SG,v)},
GE(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$GE=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:o=s.w
o=o==null?null:o.T(0)
w=2
return A.b(x.x.b(o)?o:A.db(o,x.H),$async$GE)
case 2:s.w=null
u=4
o=s.r
o=o==null?null:o.gih().aE(0)
w=7
return A.b(x._.b(o)?o:A.db(o,x.z),$async$GE)
case 7:u=1
w=6
break
case 4:u=3
n=t.pop()
r=A.a1(n)
q=A.an(n)
w=6
break
case 3:w=1
break
case 6:s.r=null
return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$GE,v)},
lc(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$lc=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.as){w=1
break}o=r.cy
if(o.Do())r.Zt()
if(!r.fx){r.fx=!0
r.HT(r.fr?"teto_custo":"encerrada")}r.as=!0
r.cx.a8p()
o.Do()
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
o=o==null?null:o.b0(0)
w=8
return A.b(x.B.b(o)?o:A.db(o,x.T),$async$lc)
case 8:t=2
w=7
break
case 5:t=4
k=s.pop()
q=A.a1(k)
p=A.an(k)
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
return A.b(r.gvk().lQ(),$async$lc)
case 10:w=11
return A.b(r.GE(),$async$lc)
case 11:r.d.$1(C.zK)
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$lc,v)}}
B.acb.prototype={
gpP(){return this.e<=0&&this.a<=0&&this.c<=0},
c_F(d){var w=this,v=new B.bOc(),u=new B.bOb()
return new B.acb(u.$2(w.a,d.a),u.$2(w.b,d.b),u.$2(w.c,d.c),u.$2(w.d,d.d),u.$2(w.e,d.e),v.$2(w.f,d.f),v.$2(w.r,d.r),v.$2(w.w,d.w))},
gbUH(){var w,v,u,t,s,r,q,p,o=this,n=o.f,m=A.cz(n.gbT(n),x.N),l=o.r
m.v(0,l.gbT(l))
if(m.a===0){n=o.a
m=o.b
w=0+(n>m?n-m:0)*3/1e6+m*0.15/1e6}else for(m=A.dc(m,m.r,A.N(m).c),v=m.$ti.c,w=0;m.q();){u=m.d
if(u==null)u=v.a(u)
t=n.h(0,u)
if(t==null)t=0
s=l.h(0,u)
if(s==null)s=0
r=t>s?t-s:0
q=C.cSD.h(0,u)
if(q==null)q=0.75
u=C.cSE.h(0,u)
if(u==null)u=0.0375
w=w+r*q/1e6+s*u/1e6}n=o.w
if(n.gae(n)){n=o.c
w+=n*12/1e6}else{for(n=n.gbP(n),n=n.gR(n),p=0;n.q();){m=n.gC(n)
l=m.b
p+=l
m=C.cSF.h(0,m.a)
w+=l*(m==null?4.5:m)/1e6}n=o.c
if(n>p)w+=(n-p)*4.5/1e6}m=o.d
return m>0&&o.e>=o.a+n+m?w+m*4.5/1e6:w},
aC(){var w,v,u,t,s,r=this,q=x.A,p=A.a([],q)
for(w=r.f,w=w.gbP(w),w=w.gR(w),v=x.N,u=x.K;w.q();){t=w.gC(w)
p.push(A.a4(["modality",t.a,"tokenCount",t.b],v,u))}w=A.a([],q)
for(t=r.r,t=t.gbP(t),t=t.gR(t);t.q();){s=t.gC(t)
w.push(A.a4(["modality",s.a,"tokenCount",s.b],v,u))}q=A.a([],q)
for(t=r.w,t=t.gbP(t),t=t.gR(t);t.q();){s=t.gC(t)
q.push(A.a4(["modality",s.a,"tokenCount",s.b],v,u))}return A.a4(["promptTokenCount",r.a,"cachedContentTokenCount",r.b,"responseTokenCount",r.c,"thoughtsTokenCount",r.d,"totalTokenCount",r.e,"promptTokensDetails",p,"cacheTokensDetails",w,"responseTokensDetails",q],v,x.z)}}
B.Xm.prototype={}
B.brw.prototype={
c3j(d,e){var w,v,u=this
if(d.length===0)return C.Qx
if(u.r){if(e)u.f=5
else{w=u.f
if(w>0)u.f=w-1}v=A.a([d],x.a)
if(!e&&u.f===0){u.r=!1
u.e=0
D.c.a4(u.d)
if(u.w){u.w=!1
return new B.Xm(v,!0)}}return new B.Xm(v,!1)}w=u.d
w.push(d)
while(w.length>5)D.c.iK(w,0)
if(!e){u.e=0
while(w.length>3)D.c.iK(w,0)
return C.Qx}if(++u.e<2)return C.Qx
u.w=u.r=!0
u.f=5
v=A.G(w,x.p)
D.c.a4(w)
return new B.Xm(v,!1)},
Do(){var w=this,v=w.w
w.w=w.r=!1
w.f=w.e=0
D.c.a4(w.d)
return v}}
B.kt.prototype={}
B.yf.prototype={}
B.ru.prototype={
n(d){return this.a},
$ibr:1}
B.aBy.prototype={
iA(){var w=0,v=A.l(x.H),u=this,t,s
var $async$iA=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.aag(),$async$iA)
case 2:w=3
return A.b(u.aog(0),$async$iA)
case 3:t=e
w=u.r==null?4:5
break
case 4:w=6
return A.b(D.ID.vA(t.f).hV(0),$async$iA)
case 6:s=e
u.r=A.d4("data:"+t.e+";base64,"+s,0,null)
case 5:return A.j(null,v)}})
return A.k($async$iA,v)},
Co(){return new A.WU(null,J.a7(this.r),null,this.a)}}
B.aBx.prototype={}
B.bPQ.prototype={
bJx(d,e){var w=this.alD$
if(w!=null)w.T(0)
return},
Zh(){var w=0,v=A.l(x.H),u=this,t
var $async$Zh=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.alD$
if(t!=null)t.T(0)
t=A.db(null,x.z)
w=2
return A.b(t,$async$Zh)
case 2:u.bWC$=null
return A.j(null,v)}})
return A.k($async$Zh,v)}}
B.cuZ.prototype={
bAg(d,e,f,g){var w,v=this,u=null
v.JG$=new A.eM(u,u,x.Y)
v.a5w$=new A.eM(u,u,x.U)
g.aji().fk(new B.cv3(v,d,e,f,g))
w=v.JG$
w.toString
return new A.dQ(w,A.N(w).i("dQ<1>"))},
Bb(){var w=0,v=A.l(x.H),u=this,t,s,r
var $async$Bb=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:r=u.alE$
r=r==null?null:r.T(0)
t=x.H
s=x.x
w=2
return A.b(s.b(r)?r:A.db(r,t),$async$Bb)
case 2:u.alE$=null
r=u.alF$
r=r==null?null:r.T(0)
w=3
return A.b(s.b(r)?r:A.db(r,t),$async$Bb)
case 3:u.alF$=null
r=u.JG$
r=r==null?null:r.aE(0)
t=x.z
s=x._
w=4
return A.b(s.b(r)?r:A.db(r,t),$async$Bb)
case 4:u.JG$=null
r=u.a5w$
r=r==null?null:r.aE(0)
w=5
return A.b(s.b(r)?r:A.db(r,t),$async$Bb)
case 5:u.a5w$=null
return A.j(null,v)}})
return A.k($async$Bb,v)}}
B.cwb.prototype={
ai0(d){return this.bJH(d)},
bJH(d){var w=0,v=A.l(x.r),u,t=this,s
var $async$ai0=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:if(t.vV$==null)t.vV$=new A.eM(null,null,x.l)
t.a5x$=d.h3(new B.cwc(t),new B.cwd(t),new B.cwe(t))
s=t.vV$
s.toString
u=new A.dQ(s,A.N(s).i("dQ<1>"))
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$ai0,v)},
Cl(){var w=0,v=A.l(x.H),u=this,t
var $async$Cl=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:t=u.a5x$
t=t==null?null:t.T(0)
w=2
return A.b(x.x.b(t)?t:A.db(t,x.H),$async$Cl)
case 2:u.a5x$=null
t=u.vV$
t=t==null?null:t.aE(0)
w=3
return A.b(x._.b(t)?t:A.db(t,x.z),$async$Cl)
case 3:u.vV$=null
return A.j(null,v)}})
return A.k($async$Cl,v)}}
B.aqa.prototype={
b4r(){var w=new B.b_u(this).$0()
this.c!==$&&A.bX()
this.c=w},
pY(d){var w=this
if(w.d==null)w.d=w.bAg($.By(),w.a,w.gboq(),w.b)
return w.qr(new B.b_z(w,d),x.r)},
b0(d){return this.qr(new B.b_A(this),x.T)},
tP(){return this.qr(new B.b_y(this),x.y)},
bYe(){return this.qr(new B.b_x(this,!0),x.y)},
ui(){return this.qr(new B.b_w(this),x.g)},
p(){return this.qr(new B.b_v(this),x.H)},
bor(d){var w,v=this
switch(d.a){case 0:case 2:w=v.alD$
if(w!=null)w.T(0)
break
case 1:v.bJx(v.gbZG(),v.gaVr())
break}},
qr(d,e){return this.bGN(d,e,e)},
bGN(d,e,f){var w=0,v=A.l(f),u,t=2,s=[],r=[],q=this,p,o
var $async$qr=A.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=q.c
o===$&&A.f()
w=3
return A.b(o,$async$qr)
case 3:o=q.b
w=4
return A.b(o.aji(),$async$qr)
case 4:t=5
w=8
return A.b(d.$0(),$async$qr)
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
o.kb(0)
w=r.pop()
break
case 7:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$qr,v)}}
B.aEk.prototype={}
B.aEl.prototype={}
B.aEm.prototype={}
B.bAU.prototype={
aji(){var w=new A.aS($.b5,x.k),v=new A.bA(w,x.c),u=this.b+1
if(u<=1){this.b=u
v.dF(0)}else this.c.iz(0,v)
return w},
kb(d){var w,v=this,u=v.b
if(u===0)throw A.y(A.aT("Unable to release semaphore."));--u
v.b=u
w=v.c
if(!w.gae(0)){v.b=u+1
w.u3().dF(0)}}}
B.aYD.prototype={}
B.aYy.prototype={
N(){return"AndroidAudioSource."+this.b}}
B.aZw.prototype={
N(){return"AudioManagerMode."+this.b}}
B.aZv.prototype={
N(){return"AudioInterruptionMode."+this.b}}
B.bge.prototype={
e3(){return A.a4(["categoryOptions",new A.a8(C.c5H,new B.bgf(),x.Q).a3(0,","),"allowHapticsAndSystemSoundsDuringRecording",!1],x.N,x.z)}}
B.Cx.prototype={
N(){return"IosAudioCategoryOption."+this.b}}
B.ayC.prototype={
aNn(d,e,f,g,h,i){var w=this,v=i==null?w.c:i,u=h==null?w.d:h,t=e!=null?e.a:w.e,s=d==null?w.f:d,r=f==null?w.r:f,q=g==null?w.w:g
return new B.ayC(w.a,w.b,v,u,t,s,r,q,w.x,w.y,w.z,w.Q,w.as)},
bUb(d,e,f,g,h){return this.aNn(d,null,e,f,g,h)},
bSk(d){var w=null
return this.aNn(w,d,w,w,w,w)},
e3(){var w=this,v=w.x,u=x.N,t=x.z
return A.a4(["encoder",w.a.b,"bitRate",w.b,"sampleRate",w.c,"numChannels",w.d,"device",null,"autoGain",w.f,"echoCancel",w.r,"noiseSuppress",w.w,"androidConfig",A.a4(["useLegacy",!1,"muteAudio",!1,"manageBluetooth",!0,"audioSource",v.d.b,"speakerphone",v.e,"audioManagerMode",v.f.b],u,t),"iosConfig",w.y.e3(),"audioInterruption",w.z.a,"audioRouteChange",w.Q.a,"streamBufferSize",w.as],u,t)},
n(d){var w=this
return"RecordConfig(\n  encoder: "+w.a.n(0)+",\n  bitRate: "+w.b+",\n  sampleRate: "+w.c+",\n  numChannels: "+w.d+",\n  device: "+A.n(w.e)+",\n  autoGain: "+w.f+",\n  echoCancel: "+w.r+",\n  noiseSuppress: "+w.w+",\n  audioInterruption: "+w.z.n(0)+",\n  audioRouteChange: "+w.Q.n(0)+",\n  streamBufferSize: "+w.as+",\n)"}}
B.LK.prototype={
awG(d,e){var w=this.b
if((w.b&4)!==0)return
w.E(0,new B.U_(d,e))
w.aE(0)},
aqj(d){var w
if((this.b.b&4)!==0)throw A.y(B.dDd())
w=A.bE(d)
w.toString
this.a.send(w)},
pl(d,e,f){return this.bRm(0,e,f)},
bRm(d,e,f){var w=0,v=A.l(x.H),u=this,t,s,r,q,p,o
var $async$pl=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:o=u.b
if((o.b&4)!==0)throw A.y(B.dDd())
t=e!=null
s=!1
if(t)if(e!==1000)s=!(e>=3000&&e<=4999)
if(s)A.aE(A.cZ("Invalid argument: "+A.n(e)+", close code must be 1000 or in the range 3000-4999",null))
s=f!=null
if(s&&D.e_.bL(f).length>123)A.aE(A.ha(f,"reason","reason must be <= 123 bytes long when encoded as UTF-8"))
o.aE(0)
if(t){o=s
r=e
q=f}else{q=null
r=null
o=!1}if(o){p=t?q:f
if(p==null)p=A.be(p)
u.a.close(r,p)}else{o=u.a
if(t)o.close(e)
else o.close()}return A.j(null,v)}})
return A.k($async$pl,v)},
$idDc:1}
B.EG.prototype={}
B.YM.prototype={
t(d,e){if(e==null)return!1
return e instanceof B.YM&&e.a===this.a},
gF(d){return D.b.gF(this.a)}}
B.Tl.prototype={
t(d,e){var w,v,u,t
if(e==null)return!1
if(e instanceof B.Tl&&e.a.length===this.a.length){for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(u[t]!==w[t])return!1
return!0}return!1},
gF(d){return A.fL(this.a)},
n(d){return"BinaryDataReceived("+A.n(this.a)+")"}}
B.U_.prototype={
t(d,e){if(e==null)return!1
return e instanceof B.U_&&e.a===this.a&&e.b===this.b},
gF(d){return A.fL([this.a,this.b])},
n(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.Zx.prototype={
n(d){var w=this.a
if(w.length===0)return"WebSocketException"
else return"WebSocketException: "+w},
$ibr:1}
B.Zw.prototype={
n(d){var w=this.a
if(w.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+w}}
B.aYi.prototype={
gaMx(){return this.b},
gaMy(){return this.c},
gaSG(d){return this.f.a},
gkf(d){var w=this.r.b
w===$&&A.f()
w=w.b
w===$&&A.f()
return new A.fs(w,A.N(w).i("fs<1>"))},
gih(){var w,v=this,u=v.w
if(u===$){w=v.r.b
w===$&&A.f()
w=w.a
w===$&&A.f()
u=v.w=new B.aTr(v,w)}return u},
b4p(d){d.d_(new B.aYm(this),new B.aYn(this),x.P)}}
B.aTr.prototype={
pl(d,e,f){var w=this.b
w.d=e
w.e=f
return this.ard(0)},
aE(d){return this.pl(0,null,null)}}
var z=a.updateTypes(["~()","~(@)","a9<A>()","a9<ww>()","~(og)","c(Cx)","bL(dDc)","~(EG)","eeL({instrucaoInicial:c?,onErro!~(c),onStatus!~(qv),onTranscricao!~(kt),somenteAudio!A,token!yf})"])
B.du5.prototype={
$1(d){var w
if(x.f.b(d)){w=J.x(d,"text")
w=A.n(w==null?"":w)}else w=""
return w},
$S:94}
B.dyJ.prototype={
$2(d,e){var w,v,u,t
for(w=e.length,v=this.a,u=v.$flags|0,t=0;t<w;++t){u&2&&A.bI(v,9)
v.setUint8(d+t,e.charCodeAt(t))}},
$S:1306}
B.c_G.prototype={
$0(){return this.a.b.dX(0)},
$S:4}
B.c_H.prototype={
$2(d,e){return null},
$S:30}
B.c_J.prototype={
$1(d){var w=0,v=A.l(x.P),u,t=this,s,r
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:r=t.a
if(r.x||r.w){w=1
break}s=r.b
w=3
return A.b(s.h9(1),$async$$1)
case 3:w=4
return A.b(s.aqm(B.dRM(B.dZH(new Uint8Array(4800))),!1),$async$$1)
case 4:r.f=!1
r.aEy().bZ(new B.c_I(r))
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:314}
B.c_I.prototype={
$2(d,e){this.a.r=!1},
$S:22}
B.c_K.prototype={
$2(d,e){this.a.r=!1},
$S:22}
B.c_E.prototype={
$1(d){},
$S:25}
B.c_F.prototype={
$1(d){this.a.a=d},
$S:32}
B.c_C.prototype={
$1(d){var w=0,v=A.l(x.P),u,t=this,s,r,q
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:q=t.a
if(q.x){w=1
break}w=3
return A.b(q.c.E(0,B.dRM(t.b)),$async$$1)
case 3:w=4
return A.b(q.Bs(),$async$$1)
case 4:if(!q.z){s=q.b.k3
s=(s.e.b!==D.bf?s.gB(0):null).b}else s=!0
if(s){w=1
break}w=5
return A.b(q.GW(),$async$$1)
case 5:r=f
w=r!=null&&!q.x?6:7
break
case 6:q.f=!1
w=8
return A.b(q.Bs(),$async$$1)
case 8:w=9
return A.b(q.GW(),$async$$1)
case 9:r=f
case 7:if(r!=null)throw A.y(r)
q.y=!1
case 1:return A.j(u,v)}})
return A.k($async$$1,v)},
$S:314}
B.c_D.prototype={
$2(d,e){this.a.auv(d,e)},
$S:22}
B.c_L.prototype={
$1(d){var w=0,v=A.l(x.P),u=this,t
var $async$$1=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.b.b0(0),$async$$1)
case 2:t.c=B.dKH(C.aay)
t.w=t.f=!1
return A.j(null,v)}})
return A.k($async$$1,v)},
$S:314}
B.c_M.prototype={
$1(d){},
$S:19}
B.dwQ.prototype={
$1(d){},
$S:2}
B.bBI.prototype={
$0(){var w=this.a
if(w.as||!w.Q)return
w.HT("inatividade")
w.f.$1("Fechei a conversa depois de quase 2 minutos sem fala para n\xe3o gastar \xe0 toa. Toque em Falar agora para continuar.")
w.lc()
w.d.$1(C.rD)},
$S:0}
B.bBD.prototype={
$1(d){var w=this.a
if(!w.Q)w.ayO(y.a)
else if(!w.as)w.f.$1("Conex\xe3o inst\xe1vel com o professor ao vivo.")},
$S:32}
B.bBC.prototype={
$0(){var w=this.b.c,v=w==null?null:D.b.u(w)
if(v==null)v=""
w=this.a
if(!w.Q){w.ayO(v.length!==0?"Sess\xe3o ao vivo recusada: "+v:y.a)
return}w.Q=!1
if(!w.as){if(v.length!==0)w.f.$1(v)
w.d.$1(C.rD)}},
$S:0}
B.bBE.prototype={
$0(){return A.aE(C.aph)},
$S:164}
B.bBF.prototype={
$0(){return A.aE(C.aph)},
$S:164}
B.bBG.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this.a
if(!n.Q||!n.ax||!n.at||n.ay||n.as||d.length===0)return
w=n.cx
v=n.cy.c3j(w.c3i(d),w.r)
for(w=v.a,u=w.length,t=x.N,s=x.G,r=x.z,q=0;p=w.length,q<p;w.length===u||(0,A.J)(w),++q){o=w[q]
p=n.r
if(p!=null)p.gih().a.E(0,D.X.bp(A.a4(["realtimeInput",A.a4(["audio",A.a4(["data",D.lz.gjG().bL(o),"mimeType","audio/pcm;rate=16000"],t,t)],t,s)],t,r),null))}if(p!==0)n.ym()
if(v.b)n.Zt()},
$S:547}
B.bBH.prototype={
$1(d){var w=this.a
if(!w.as)w.f.$1("O microfone parou de responder. Encerre e tente de novo.")},
$S:32}
B.bOa.prototype={
$1(d){var w=A.cc(J.x(this.a,d))
w=w==null?null:D.l.a9(w)
return w==null?0:w},
$S:110}
B.bOc.prototype={
$2(d,e){var w,v,u,t,s=x.N,r=A.cz(d.gbT(d),s)
r.v(0,e.gbT(e))
s=A.I(s,x.S)
for(r=A.dc(r,r.r,A.N(r).c),w=r.$ti.c;r.q();){v=r.d
if(v==null)v=w.a(v)
u=d.h(0,v)
if(u==null)u=0
t=e.h(0,v)
if(u>(t==null?0:t)){u=d.h(0,v)
u.toString}else{u=e.h(0,v)
u.toString}s.m(0,v,u)}return s},
$S:1309}
B.bOb.prototype={
$2(d,e){return d>e?d:e},
$S:46}
B.bNs.prototype={
$2(d,e){var w=typeof d=="number"?d:A.u2(A.n(d))
return w!=null&&w>0?w:e},
$S:1310}
B.cv3.prototype={
$0(){var w,v,u,t=this
try{w=t.a
v=t.b
u=t.c
w.alE$=v.aRV(u).js(new B.cv_(w,t.d),new B.cv0(w))
w.alF$=v.aRW(u).js(new B.cv1(w),new B.cv2())}finally{t.e.kb(0)}},
$S:11}
B.cv_.prototype={
$1(d){var w,v=this.a.JG$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.bc(u,d)
this.b.$1(d)},
$S:484}
B.cv0.prototype={
$1(d){var w,v=this.a.JG$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)u.iS(d)},
$S:19}
B.cv1.prototype={
$1(d){var w,v=this.a.a5w$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.bc(u,d)},
$S:483}
B.cv2.prototype={
$1(d){},
$S:19}
B.cwc.prototype={
$1(d){var w,v,u=this.a.vV$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.E(0,d)},
$S:547}
B.cwe.prototype={
$2(d,e){var w,v,u=this.a.vV$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.e6(d,e)},
$S:22}
B.cwd.prototype={
$0(){var w=this.a,v=w.vV$
w.a5x$=w.vV$=null
if(v!=null)v.aE(0)},
$S:0}
B.b_u.prototype={
$0(){var w=0,v=A.l(x.P),u=1,t=[],s=[],r=this,q,p
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:q=r.a
p=q.b
w=2
return A.b(p.aji(),$async$$0)
case 2:u=3
w=6
return A.b($.By().a4u(0,q.a),$async$$0)
case 6:s.push(5)
w=4
break
case 3:s=[1]
case 4:u=1
p.kb(0)
w=s.pop()
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:27}
B.b_z.prototype={
$0(){var w=0,v=A.l(x.r),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(s.Cl(),$async$$0)
case 3:r=s
w=4
return A.b($.By().LZ(s.a,t.b),$async$$0)
case 4:u=r.ai0(e)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:482}
B.b_A.prototype={
$0(){var w=0,v=A.l(x.T),u,t=this,s,r
var $async$$0=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b($.By().nL(0,s.a),$async$$0)
case 3:r=e
w=4
return A.b(s.Cl(),$async$$0)
case 4:u=r
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$$0,v)},
$S:488}
B.b_y.prototype={
$0(){return $.By().K0(this.a.a)},
$S:150}
B.b_x.prototype={
$0(){return $.By().Tt(this.a.a,this.b)},
$S:150}
B.b_w.prototype={
$0(){return $.By().Li(this.a.a)},
$S:1311}
B.b_v.prototype={
$0(){var w=0,v=A.l(x.H),u=1,t=[],s=[],r=this,q
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=2
q=r.a
w=5
return A.b(q.Zh(),$async$$0)
case 5:w=6
return A.b(q.Cl(),$async$$0)
case 6:q=q.a
w=9
return A.b($.By().K0(q),$async$$0)
case 9:w=e?7:8
break
case 7:w=10
return A.b($.By().nL(0,q),$async$$0)
case 10:case 8:s.push(4)
w=3
break
case 2:s=[1]
case 3:u=1
q=r.a
w=11
return A.b(q.Bb(),$async$$0)
case 11:w=12
return A.b($.By().ff(q.a),$async$$0)
case 12:w=s.pop()
break
case 4:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:4}
B.bOf.prototype={
$1(d){return D.b.aR(D.m.mJ(d,16),2,"0")},
$S:31}
B.bgf.prototype={
$1(d){return d.b},
$S:z+5}
B.b1h.prototype={
$1(d){this.a.cH(0,this.b)},
$S:13}
B.b1i.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.i2(new B.Zx("Failed to connect WebSocket"))
else this.b.awG(1006,"error")},
$S:13}
B.b1j.prototype={
$1(d){var w,v,u=this.a.b
if((u.b&4)!==0)return
w=d.data
w.toString
v=A.ec()
if(typeof w==="string")v.b=new B.YM(A.be(w))
else if(typeof w==="object"&&A.hT(A.i_(w),"ArrayBuffer"))v.b=new B.Tl(A.W1(x.i.a(w),0,null))
else throw A.y(A.aT("unexpected message type: "+J.b4(w).n(0)))
u.E(0,v.bl())},
$S:8}
B.b1k.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cH(0,this.b)
this.b.awG(d.code,d.reason)},
$S:13}
B.aYm.prototype={
$1(d){var w=d.b,v=this.a
new A.fs(w,A.N(w).i("fs<1>")).cM(new B.aYj(v))
w=v.r.a
w===$&&A.f()
w=w.b
w===$&&A.f()
new A.fs(w,A.N(w).i("fs<1>")).E0(new B.aYk(d),new B.aYl(v,d))
v.f.dF(0)},
$S:z+6}
B.aYj.prototype={
$1(d){var w,v,u,t,s,r=null
A:{w=d instanceof B.YM
v=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.f()
w=w.a
w===$&&A.f()
w.E(0,v)
break A}w=d instanceof B.Tl
u=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.f()
w=w.a
w===$&&A.f()
w.E(0,u)
break A}w=d instanceof B.U_
if(w){t=d.a
s=d.b}else{s=r
t=s}if(w){w=this.a
w.b=t
w.c=s
w=w.r.a
w===$&&A.f()
w=w.a
w===$&&A.f()
w.aE(0)}}},
$S:z+7}
B.aYk.prototype={
$1(d){var w,v,u,t,s,r,q
try{A:{w=d
v=null
s=typeof w=="string"
if(s)v=w
if(s){s=this.a
r=v
if((s.b.b&4)!==0)A.aE(B.dDd())
r=A.bE(r)
r.toString
s.a.send(r)
break A}u=null
s=x.p.b(w)
if(s)u=w
if(s){this.a.aqj(u)
break A}t=null
s=x.L.b(w)
if(s)t=w
if(s){this.a.aqj(new Uint8Array(A.jb(t)))
break A}s=A.bK("Cannot send "+J.b4(d).n(0))
throw A.y(s)}}catch(q){if(!(A.a1(q) instanceof B.Zw))throw q}},
$S:18}
B.aYl.prototype={
$0(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p
var $async$$0=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
r=s.a
w=6
return A.b(s.b.pl(0,r.d,r.e),$async$$0)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
if(!(A.a1(p) instanceof B.Zw))throw p
w=5
break
case 2:w=1
break
case 5:return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$$0,v)},
$S:4}
B.aYn.prototype={
$1(d){var w,v=d instanceof A.AP?d:new A.Zv(J.a7(d)),u=this.a
u.f.i2(v)
u=u.r.a
u===$&&A.f()
w=u.a
w===$&&A.f()
w.iS(v)
u=u.a
u===$&&A.f()
u.aE(0)},
$S:32};(function installTearOffs(){var w=a.installStaticTearOff,v=a._instance_0u,u=a._instance_1u
w(B,"dYB",0,null,["$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token"],["euC"],8,0)
var t
v(t=B.aAB.prototype,"gbvV","aCo",0)
u(t,"gb9k","b9l",1)
v(t=B.aqa.prototype,"gbZG","tP",2)
v(t,"gaVr","ui",3)
u(t,"gboq","bor",4)})();(function inheritance(){var w=a.mixin,v=a.inheritMany,u=a.inherit
v(A.P,[B.bnc,B.MA,B.c_B,B.aAB,B.acb,B.Xm,B.brw,B.kt,B.yf,B.ru,B.aBx,B.bPQ,B.cuZ,B.cwb,B.aEk,B.bAU,B.aYD,B.bge,B.ayC,B.LK,B.EG,B.Zx])
v(A.eQ,[B.qv,B.aYy,B.aZw,B.aZv,B.Cx])
v(A.bV,[B.du5,B.c_J,B.c_E,B.c_F,B.c_C,B.c_L,B.c_M,B.dwQ,B.bBD,B.bBG,B.bBH,B.bOa,B.cv_,B.cv0,B.cv1,B.cv2,B.cwc,B.bOf,B.bgf,B.b1h,B.b1i,B.b1j,B.b1k,B.aYm,B.aYj,B.aYk,B.aYn])
v(A.cG,[B.dyJ,B.c_H,B.c_I,B.c_K,B.c_D,B.bOc,B.bOb,B.bNs,B.cwe])
u(B.aBy,A.jP)
u(B.aII,B.aBy)
v(A.cg,[B.c_G,B.bBI,B.bBC,B.bBE,B.bBF,B.cv3,B.cwd,B.b_u,B.b_z,B.b_A,B.b_y,B.b_x,B.b_w,B.b_v,B.aYl])
u(B.aEl,B.aEk)
u(B.aEm,B.aEl)
u(B.aqa,B.aEm)
v(B.EG,[B.YM,B.Tl,B.U_])
u(B.Zw,B.Zx)
u(B.aYi,A.ab0)
u(B.aTr,A.Mm)
w(B.aEk,B.bPQ)
w(B.aEl,B.cuZ)
w(B.aEm,B.cwb)})()
A.bH(b.typeUniverse,JSON.parse('{"aII":{"jP":[],"ly":[]},"ru":{"br":[]},"aBy":{"jP":[],"ly":[]},"LK":{"dDc":[]},"YM":{"EG":[]},"Tl":{"EG":[]},"U_":{"EG":[]},"Zx":{"br":[]},"Zw":{"br":[]},"aTr":{"h5":["@"]}}'))
var y={a:"N\xe3o foi poss\xedvel conectar ao professor ao vivo."}
var x=(function rtii(){var w=A.H
return{g:w("ww"),E:w("LK"),d:w("zd<@>"),M:w("a_<c,P>"),w:w("a_<c,c>"),J:w("a_<c,S>"),_:w("a9<@>"),B:w("a9<c?>"),x:w("a9<~>"),O:w("r<a9<~>>"),A:w("r<U<c,P>>"),m:w("r<U<c,c>>"),s:w("r<c>"),a:w("r<hY>"),o:w("aP"),j:w("L<@>"),L:w("L<t>"),G:w("U<c,c>"),f:w("U<@,@>"),Q:w("a8<Cx,c>"),i:w("zY"),P:w("bL"),K:w("P"),b:w("aBx"),r:w("c3<hY>"),N:w("c"),p:w("hY"),W:w("EG"),Y:w("eM<og>"),U:w("eM<vD>"),l:w("eM<hY>"),V:w("bA<LK>"),c:w("bA<@>"),h:w("bA<~>"),C:w("qH<aP>"),e:w("aS<LK>"),k:w("aS<@>"),D:w("aS<~>"),y:w("A"),z:w("@"),S:w("t"),X:w("P?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.ak4={text:0}
C.b_t=new A.b6(11e7)
C.yB=w([],x.a)
C.a_E=new B.MA(!1,C.yB,"","",!1,!1,!1,null,!1)
C.bwS=new B.Cx(3,"defaultToSpeaker")
C.bwR=new B.Cx(2,"allowBluetooth")
C.bwT=new B.Cx(5,"allowBluetoothA2DP")
C.c5H=w([C.bwS,C.bwR,C.bwT],A.H("r<Cx>"))
C.aay=w([],A.H("r<ly>"))
C.d2a={model:0,generationConfig:1,systemInstruction:2,inputAudioTranscription:3,outputAudioTranscription:4,contextWindowCompression:5,realtimeInputConfig:6}
C.d42={responseModalities:0,maxOutputTokens:1,thinkingConfig:2,speechConfig:3}
C.c3c=w(["AUDIO"],x.s)
C.d51={thinkingLevel:0}
C.cX6=new A.a_(C.d51,["MINIMAL"],x.w)
C.d4o={languageCode:0,voiceConfig:1}
C.d4M={prebuiltVoiceConfig:0}
C.d5j={voiceName:0}
C.cWU=new A.a_(C.d5j,["Charon"],x.w)
C.cVG=new A.a_(C.d4M,[C.cWU],A.H("a_<c,U<c,c>>"))
C.cQV=new A.a_(C.d4o,["pt-BR",C.cVG],x.M)
C.cSC=new A.a_(C.d42,[C.c3c,1250,C.cX6,C.cQV],x.M)
C.d4K={parts:0}
C.cRA=new A.a_(C.ak4,["Voc\xea \xe9 o Professor Jur\xeddico do Estudos Jur\xeddicos. Fale sempre em portugu\xeas do Brasil, com voz masculina, linguagem simples e direta. Responda normalmente em 20 a 40 segundos: ideia central, exemplo curto e uma pergunta ou fechamento. S\xf3 alongue se o aluno pedir. N\xe3o invente lei, artigo, s\xfamula ou julgado; se n\xe3o souber, diga que precisa conferir. Em imagem de estudo, diga o tema e explique o que est\xe1 vis\xedvel; se n\xe3o for estudo, pe\xe7a com bom humor para apontar para livro, slide, caderno ou tela."],x.w)
C.cb_=w([C.cRA],x.m)
C.cQa=new A.a_(C.d4K,[C.cb_],A.H("a_<c,L<U<c,c>>>"))
C.d4p={languageCodes:0}
C.cMd=w(["pt-BR"],x.s)
C.ajC=new A.a_(C.d4p,[C.cMd],A.H("a_<c,L<c>>"))
C.d53={triggerTokens:0,slidingWindow:1}
C.d5_={targetTokens:0}
C.cVF=new A.a_(C.d5_,["5000"],x.w)
C.cVO=new A.a_(C.d53,["10000",C.cVF],x.M)
C.d3n={automaticActivityDetection:0,activityHandling:1,turnCoverage:2}
C.d4m={disabled:0,startOfSpeechSensitivity:1,endOfSpeechSensitivity:2,prefixPaddingMs:3,silenceDurationMs:4}
C.cR5=new A.a_(C.d4m,[!1,"START_SENSITIVITY_HIGH","END_SENSITIVITY_LOW",200,800],x.M)
C.cWE=new A.a_(C.d3n,[C.cR5,"START_OF_ACTIVITY_INTERRUPTS","TURN_INCLUDES_ONLY_ACTIVITY"],x.M)
C.cQZ=new A.a_(C.d2a,["models/gemini-live-1",C.cSC,C.cQa,C.ajC,C.ajC,C.cVO,C.cWE],A.H("a_<c,@>"))
C.PG={TEXT:0,AUDIO:1,IMAGE:2,VIDEO:3,DOCUMENT:4}
C.cSD=new A.a_(C.PG,[0.75,3,1,1,0.75],x.J)
C.cSE=new A.a_(C.PG,[0.0375,0.15,0.05,0.05,0.0375],x.J)
C.cSF=new A.a_(C.PG,[4.5,12,4.5,4.5,4.5],x.J)
C.zK=new B.qv(0,"inativo")
C.pr=new B.qv(1,"conectando")
C.kn=new B.qv(2,"ouvindo")
C.jG=new B.qv(3,"falando")
C.vX=new B.qv(4,"erro")
C.rD=new B.qv(5,"encerrado")
C.aph=new B.ru(y.a)
C.api=new B.ru("N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo.")
C.doG=new B.ru("Sess\xe3o encerrada.")
C.azs=new B.aYy(7,"voiceCommunication")
C.aCo=new B.aZw(3,"modeInCommunication")
C.azH=new B.aYD(C.azs,!0,C.aCo)
C.aKQ=new B.bge()
C.aCi=new B.aZv(1,"pause")
C.dAJ=new B.ayC(D.aCh,128e3,16e3,1,null,!0,!0,!0,C.azH,C.aKQ,C.aCi,D.Up,4096)
C.Qx=new B.Xm(C.yB,!1)
C.f_k=new B.acb(0,0,0,0,0,D.ld,D.ld,D.ld)})();(function staticFields(){$.dor=null})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eHt","e12",()=>A.dOl())})()};
(a=>{a["UV9LTWsxmmQfIp+AaXSKMhlUBuc="]=a.current})($__dart_deferred_initializers__);