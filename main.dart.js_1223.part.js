((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={bzq:function bzq(){var _=this
_.d=0.004
_.e=1
_.f=0
_.r=!1
_.w=0},
eaN(d){return d?"Precisamos da sua c\xe2mera e microfone. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe C\xe2mera e Microfone em Permitir.":"Precisamos da permiss\xe3o do microfone para voc\xea conversar com o professor. Toque em Permitir microfone e aceite o pedido do navegador. Se o pedido n\xe3o aparecer, clique no \xedcone \xe0 esquerda do endere\xe7o, abra Permiss\xf5es do site e deixe Microfone em Permitir."},
e0w(d,e,f,g){return B.f6t(d,e,f,g)},
f6t(d,e,f,g){var w=0,v=A.m(x.H),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$e0w=A.i(function(h,i){if(h===1){s.push(i)
w=t}for(;;)switch(w){case 0:if(f.length===0||g.gqf()){w=1
break}t=4
n=$.b5().b
n===$&&A.e()
r=n
q=r.gaO().e.a
if(q==null){w=1
break}n=r.ax
n===$&&A.e()
m=x.N
l=A.a6(["Authorization","Bearer "+q.c],m,m)
w=7
return A.b(n.kw("me-explique-token",A.a6(["acao","uso","sessaoId",f,"uso",g.aJ(),"duracaoSegundos",d,"motivo",e],m,x.K),l).aH(0,D.f0),$async$e0w)
case 7:t=2
w=6
break
case 4:t=3
j=s.pop()
p=A.a3(j)
o=A.al(j)
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$e0w,v)},
f3H(d){var w,v,u,t,s,r,q,p,o,n,m,l=d
if(x.L.b(l))l=D.aY.a88(0,l,!0)
if(typeof l=="string")try{l=D.R.bx(0,l,null)}catch(u){return C.a2j}t=x.f
if(!t.b(l))return C.a2j
s=B.eOJ(J.w(l,"usageMetadata"))
if(J.w(l,"setupComplete")!=null)return new B.P0(!0,C.zk,"","",!1,!1,!1,s,!1)
if(J.w(l,"goAway")!=null)return new B.P0(!1,C.zk,"","",!1,!1,!1,s,!0)
r=J.w(l,"serverContent")
if(!t.b(r))return new B.P0(!1,C.zk,"","",!1,!1,!1,s,!1)
w=A.a([],x.a)
q=J.S(r)
p=q.h(r,"modelTurn")
if(t.b(p)&&x.j.b(J.w(p,"parts")))for(o=J.ag(x.j.a(J.w(p,"parts")));o.t();){n=o.gC(o)
if(!t.b(n))continue
v=J.w(n,"inlineData")
m=!1
if(t.b(v))if(typeof J.w(v,"data")=="string"){m=J.w(v,"mimeType")
m=A.n(m==null?"":m)
m=A.dn(m,"audio",0)}if(m)try{J.bf(w,D.n9.bL(A.bk(J.w(v,"data"))))}catch(u){}}t=new B.dYl()
return new B.P0(!1,w,t.$1(q.h(r,"inputTranscription")),t.$1(q.h(r,"outputTranscription")),J.D(q.h(r,"interrupted"),!0),J.D(q.h(r,"turnComplete"),!0),J.D(q.h(r,"generationComplete"),!0),s,!1)},
ev4(d){var w,v=new DataView(new ArrayBuffer(44)),u=new B.e2m(v)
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
u=A.I(J.nh(D.el.gcQ(v)),x.S)
D.c.v(u,d)
return new Uint8Array(A.jb(u))},
emC(d){var w=D.ld.xt()
return new B.aRB(d,null,null,w)},
emv(d){var w=A.pM(),v=B.ef_(C.adE),u=$.xK()
return new B.ceE(d,w,v,new A.CT(u),A.dC(null,x.H))},
etK(){var w=$.dRU;(w==null?$.dRU=B.emv(new B.e0g()):w).ape()},
f1d(d,e,f,g,h,i){return new B.aIj(i,h,d,f,g,e,new B.bzq(),new B.bDO(A.a([],x.a)),C.fd9)},
rD:function rD(d,e){this.a=d
this.b=e},
P0:function P0(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dYl:function dYl(){},
e2m:function e2m(d){this.a=d},
aRB:function aRB(d,e,f,g){var _=this
_.Q=d
_.r=null
_.c=e
_.d=f
_.a=g
_.b=null},
ceE:function ceE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.z=_.y=_.x=_.w=_.r=_.f=!1},
ceJ:function ceJ(d){this.a=d},
ceK:function ceK(){},
ceM:function ceM(d){this.a=d},
ceL:function ceL(d){this.a=d},
ceN:function ceN(d){this.a=d},
ceH:function ceH(){},
ceI:function ceI(d){this.a=d},
ceF:function ceF(d,e){this.a=d
this.b=e},
ceG:function ceG(d){this.a=d},
ceO:function ceO(d){this.a=d},
ceP:function ceP(){},
e0g:function e0g(){},
aIj:function aIj(d,e,f,g,h,i,j,k,l){var _=this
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
bOK:function bOK(d){this.a=d},
bOF:function bOF(d){this.a=d},
bOE:function bOE(d,e){this.a=d
this.b=e},
bOG:function bOG(){},
bOH:function bOH(){},
bOI:function bOI(d){this.a=d},
bOJ:function bOJ(d){this.a=d},
e8y(d){var w,v,u,t,s,r,q,p=A.K(x.N,x.S)
if(!x.j.b(d))return p
for(w=J.ag(d),v=x.f;w.t();){u=w.gC(w)
if(!v.b(u))continue
t=J.S(u)
s=t.h(u,"modality")
r=D.b.q(A.n(s==null?"":s)).toUpperCase()
t=A.c9(t.h(u,"tokenCount"))
q=t==null?null:D.k.aa(t)
if(q==null)q=0
if(r.length===0||q<=0)continue
t=p.h(0,r)
p.n(0,r,(t==null?0:t)+q)}return p},
eOJ(d){var w,v,u
if(!x.f.b(d))return null
w=new B.c0i(d)
v=J.S(d)
u=new B.ah3(w.$1("promptTokenCount"),w.$1("cachedContentTokenCount"),w.$1("responseTokenCount"),w.$1("thoughtsTokenCount"),w.$1("totalTokenCount"),B.e8y(v.h(d,"promptTokensDetails")),B.e8y(v.h(d,"cacheTokensDetails")),B.e8y(v.h(d,"responseTokensDetails")))
return u.gqf()?null:u},
ah3:function ah3(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
c0i:function c0i(d){this.a=d},
c0k:function c0k(){},
c0j:function c0j(){},
a_g:function a_g(d,e){this.a=d
this.b=e},
bDO:function bDO(d){var _=this
_.d=d
_.f=_.e=0
_.w=_.r=!1},
elv(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=D.R.bx(0,o,null)}catch(w){o=null}v=x.f
if(!v.b(o))throw A.y(C.asB)
u=J.w(o,"token")
t=D.b.q(A.n(u==null?"":u))
u=J.w(o,"modelo")
if(u==null)u=J.w(o,"model")
s=D.b.q(A.n(u==null?"":u))
if(t.length===0||s.length===0)throw A.y(C.asB)
r=J.w(o,"setup")
u=new B.c_y()
q=A.c9(J.w(o,"limiteSegundos"))
p=q==null?null:D.k.aa(q)
if(p==null)p=300
v=v.b(r)?A.bX(r,x.N,x.z):null
q=J.w(o,"sessaoId")
return new B.zE(t,v,D.b.q(A.n(q==null?"":q)),D.m.K(p,30,300),u.$2(J.w(o,"alertaCustoUsd"),0.1),u.$2(J.w(o,"tetoCustoUsd"),0.15))},
bEq(d){return new B.tz(d)},
l1:function l1(d,e,f){this.a=d
this.b=e
this.c=f},
zE:function zE(d,e,f,g,h,i){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i},
c_y:function c_y(){},
tz:function tz(d){this.a=d},
ef_(d){var w,v=A.bto(!1),u=A.e4d()
u.eu(0,0,0)
w=D.ld.xt()
return new A.a7U(v,d,!0,u,w)},
aJh:function aJh(){},
aJg:function aJg(d,e,f){this.d=d
this.e=e
this.f=f},
eBJ(){var w=null,v=A.wx(w,x.d)
v=new B.awq(B.eOK(),new B.bNJ(v),w,w,w,w,w,w,w,w,A.cI(0,0,300,0,0))
v.bbu()
return v},
c28:function c28(){},
cOD:function cOD(){},
cOI:function cOI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cOE:function cOE(d,e){this.a=d
this.b=e},
cOF:function cOF(d){this.a=d},
cOG:function cOG(d){this.a=d},
cOH:function cOH(){},
cPY:function cPY(){},
cPZ:function cPZ(d){this.a=d},
cQ0:function cQ0(d){this.a=d},
cQ_:function cQ_(d){this.a=d},
awq:function awq(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=$
_.d=null
_.wJ$=f
_.a90$=g
_.Lg$=h
_.apV$=i
_.a9_$=j
_.apW$=k
_.apU$=l
_.c6I$=m
_.ciK$=n},
bax:function bax(d){this.a=d},
baC:function baC(d,e){this.a=d
this.b=e},
baD:function baD(d){this.a=d},
baB:function baB(d){this.a=d},
baA:function baA(d,e){this.a=d
this.b=e},
baz:function baz(d){this.a=d},
bay:function bay(d){this.a=d},
aMl:function aMl(){},
aMm:function aMm(){},
aMn:function aMn(){},
bNJ:function bNJ(d){this.b=0
this.c=d},
eOK(){var w,v,u,t=J.ir(16,x.S)
for(w=0;w<16;++w)t[w]=$.exr().ky(256)
t[6]=t[6]&15|64
t[8]=t[8]&63|128
v=new A.ab(t,new B.c0n(),A.a2(t).i("ab<1,c>")).hy(0)
u=D.b.a_(v,0,8)+"-"+D.b.a_(v,8,12)+"-"+D.b.a_(v,12,16)+"-"+D.b.a_(v,16,20)+"-"+D.b.a_(v,20,32)
return u.charCodeAt(0)==0?u:u},
c0n:function c0n(){},
b8F:function b8F(d,e,f){this.d=d
this.e=e
this.f=f},
b8A:function b8A(d,e){this.a=d
this.b=e},
b9z:function b9z(d,e){this.a=d
this.b=e},
b9y:function b9y(d,e){this.a=d
this.b=e},
bs8:function bs8(){},
bs9:function bs9(){},
Ez:function Ez(d,e){this.a=d
this.b=e},
aGd:function aGd(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
e3A(d,e){return B.eCd(d,e)},
eCd(d,e){var w=0,v=A.m(x.E),u,t,s,r,q,p,o
var $async$e3A=A.i(function(f,g){if(f===1)return A.j(g,v)
for(;;)switch(w){case 0:if(!d.wR("ws")&&!d.wR("wss"))throw A.y(A.hJ(d,"url","only ws: and wss: schemes are supported"))
t=b.G
s=t.WebSocket
r=d.p(0)
t=t.Array
t=new t()
q=new s(r,t)
q.binaryType="arraybuffer"
p=new B.Of(q,A.rE(null,null,!1,x.W))
t=new A.b1($.bc,x.e)
o=new A.bJ(t,x.V)
if(J.D(q.readyState,1))o.cV(0,p)
else if(J.D(q.readyState,2)||J.D(q.readyState,3))o.ir(new B.a1v("Unexpected WebSocket state: "+A.n(q.readyState)+", expected CONNECTING (0) or OPEN (1)"))
else new A.rN(q,"open",!1,x.C).gN(0).b9(new B.bcq(o,p),x.H)
s=x.C
r=x.H
new A.rN(q,"error",!1,s).gN(0).b9(new B.bcr(o,p),r)
A.GW(q,"message",new B.bcs(p),!1,x.o)
new A.rN(q,"close",!1,s).gN(0).b9(new B.bct(o,p),r)
u=t
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$e3A,v)},
Of:function Of(d,e){this.a=d
this.b=e},
bcq:function bcq(d,e){this.a=d
this.b=e},
bcr:function bcr(d,e){this.a=d
this.b=e},
bcs:function bcs(d){this.a=d},
bct:function bct(d,e){this.a=d
this.b=e},
e7_(){return new B.a1u("Connection Closed")},
GJ:function GJ(){},
a0H:function a0H(d){this.a=d},
Wf:function Wf(d){this.a=d},
X_:function X_(d,e){this.a=d
this.b=e},
a1v:function a1v(d){this.a=d},
a1u:function a1u(d){this.a=d},
eBl(d){var w=new B.b8i(new A.bJ(new A.b1($.bc,x.D),x.h),A.ejQ(!1,!0,x.X))
w.bbs(d)
return w},
b8i:function b8i(d,e){var _=this
_.e=_.d=_.c=_.b=null
_.f=d
_.r=e
_.w=$},
b8m:function b8m(d){this.a=d},
b8j:function b8j(d){this.a=d},
b8k:function b8k(d){this.a=d},
b8l:function b8l(d,e){this.a=d
this.b=e},
b8n:function b8n(d){this.a=d},
b2S:function b2S(d,e){this.b=d
this.a=e}},C,E
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[136],B)
C=c[977]
E=c[251]
B.bzq.prototype={
ceF(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=a0.length,d=e/2|0
if(d===0)return a0
w=A.Ij(a0)
for(v=0,u=0;u<d;++u){t=w.getInt16(u*2,!0)/32768
v+=t*t}s=Math.sqrt(v/d)
r=f.d
q=Math.max(0.012,r*3.2)
p=Math.max(0.007,r*1.8)
if(s>=q){f.r=!0
f.w=0}else if(s<p){if(++f.w>=6)f.r=!1
f.d=D.k.K(r*0.97+s*0.03,0.0015,0.05)}else f.w=0
if(f.r&&s>0.001){o=D.k.K(0.16/s,0.35,8)
r=f.e
n=o>r?0.35:0.12
f.e=r+(o-r)*n}m=new Uint8Array(e)
l=A.Ij(m)
for(e=l.$flags|0,k=0,u=0;u<d;++u){r=u*2
j=w.getInt16(r,!0)/32768*f.e
i=Math.abs(j)
if(i>0.95)j=J.kX(j)*(0.95+0.050000000000000044*(1-Math.exp(-(i-0.95))))
k+=j*j
h=D.k.a6(D.k.K(j,-1,1)*32767)
e&2&&A.bq(l,7)
l.setInt16(r,h,!0)}g=D.k.K(Math.sqrt(k/d)/0.3,0,1)
e=f.f
e=g>e?g:e*0.72+g*0.28
f.f=e
$.HR().sB(0,e)
$.HQ().sB(0,f.r)
return m},
ac2(){var w=this
w.d=0.004
w.e=1
w.f=0
w.r=!1
w.w=0
$.HR().sB(0,0)
$.HQ().sB(0,!1)}}
B.rD.prototype={
P(){return"StatusProfessorLive."+this.b}}
B.P0.prototype={}
B.aRB.prototype={
asw(d){var w=0,v=A.m(x.b),u,t=this,s
var $async$asw=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:s=t.Q
u=new B.aJg(0,"audio/wav",A.e6x(D.bo.dY(s,0,s.length),x.L))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$asw,v)}}
B.ceE.prototype={
ayH(d,e){var w=this
if(w.y||w.x)return
w.y=!0
w.a.$1("A voz do Professor chegou, mas o aparelho ou navegador bloqueou a reprodu\xe7\xe3o. Toque em Ouvir a voz para liberar o som.")},
aJw(){var w=A.f8i(new B.ceJ(this),new B.ceK(),null,null,x.x)
w.toString
return w},
ape(){var w=this
if(w.x||w.r||w.w)return
w.r=!0
w.e=w.e.b9(new B.ceM(w),x.P).c4(new B.ceN(w))},
abt(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o
var $async$abt=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.ape()
u=3
w=6
return A.b(s.b.hq(1),$async$abt)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a3(o)
q=A.al(o)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$abt,v)},
Iv(){return this.bCC()},
bCC(){var w=0,v=A.m(x.X),u,t=this,s,r
var $async$Iv=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r={}
r.a=null
s=x.H
w=3
return A.b(A.e53(A.a([t.aJw().d3(new B.ceH(),new B.ceI(r),x.P),A.fO(D.hT,null,s)],x.O),s),$async$Iv)
case 3:u=r.a
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$Iv,v)},
Cx(){var w=0,v=A.m(x.H),u=this,t,s
var $async$Cx=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=!u.f?2:3
break
case 2:u.f=!0
w=4
return A.b(u.b.auA(u.c,!1),$async$Cx)
case 4:case 3:t=u.b
s=t.k3
w=(s.e.b!==D.bh?s.gB(0):null).a.a===D.mQ?5:6
break
case 5:s=t.y1
s=s.e.b!==D.bh?s.gB(0):null
s.toString
s=J.aq(s)
w=7
return A.b(t.Bf(0,D.Z,Math.max(0,s-1)),$async$Cx)
case 7:case 6:return A.k(null,v)}})
return A.l($async$Cx,v)},
FP(){var w=0,v=A.m(x.y),u,t=2,s=[],r=this,q,p,o,n,m
var $async$FP=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.x){u=!1
w=1
break}if(!r.w){r.ape()
u=!0
w=1
break}t=4
w=7
return A.b(r.Cx(),$async$FP)
case 7:r.y=!1
w=8
return A.b(r.Iv(),$async$FP)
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
p=A.a3(m)
o=A.al(m)
r.ayH(p,o)
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$FP,v)},
abd(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o
var $async$abd=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.z=!0
u=3
w=6
return A.b(s.b.dl(0),$async$abd)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a3(o)
q=A.al(o)
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$abd,v)},
acj(){var w=0,v=A.m(x.H),u=this,t
var $async$acj=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.z=!1
w=(u.w?!u.x:t)?2:3
break
case 2:w=4
return A.b(u.FP(),$async$acj)
case 4:case 3:return A.k(null,v)}})
return A.l($async$acj,v)},
bZT(d){var w
if(this.x||d.length===0)return
w=this.d
w.E(0,d)
if(w.gD(w)>=28800)this.aC9()},
aC9(){var w,v=this,u=v.d.aZ3()
if(u.length===0)return
v.w=!0
w=B.ev4(u)
v.e=v.e.b9(new B.ceF(v,w),x.P).c4(new B.ceG(v))},
c9m(){var w=this
w.d.a9(0)
w.e=w.e.b9(new B.ceO(w),x.P).c4(new B.ceP())},
m8(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o
var $async$m8=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:s.x=!0
s.d.a9(0)
u=3
w=6
return A.b(s.b.aR(0),$async$m8)
case 6:u=1
w=5
break
case 3:u=2
o=t.pop()
r=A.a3(o)
q=A.al(o)
w=5
break
case 2:w=1
break
case 5:w=7
return A.b(s.b.m(),$async$m8)
case 7:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$m8,v)}}
B.aIj.prototype={
gw7(){var w,v,u=this.z
if(u===$){w=this.f
v=$.dRU
if(v==null)v=B.emv(w)
$.dRU=null
v.a=w
this.z=v
u=v}return u},
Ah(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$Ah=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=s.d
n.$1(C.oe)
r=B.eBJ()
s.x=r
q=null
u=3
w=6
return A.b(r.c8j(),$async$Ah)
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
case 5:if(!q)throw A.y(B.bEq(B.eaN(!s.b)))
w=7
return A.b(s.gw7().abt(),$async$Ah)
case 7:s.dx=new A.aN(Date.now(),0,!1)
w=8
return A.b(s.Pw(),$async$Ah)
case 8:s.ze()
o=s.c
if(o==null)o="Estou apontando a c\xe2mera agora. Diga em uma frase o que voc\xea est\xe1 vendo e comece a explicar se for material de estudo."
n.$1(C.j4)
s.aTX(o,!0)
s.ch=A.cD(D.Dh,s.gbET())
w=9
return A.b(s.a2t(r),$async$Ah)
case 9:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Ah,v)},
Pw(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p
var $async$Pw=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:if(s.as)throw A.y(C.dAD)
u=3
w=6
return A.b(s.O4("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained"),$async$Pw)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
r=A.a3(p)
w=7
return A.b(s.I8(),$async$Pw)
case 7:if(s.as)throw p
throw A.y(B.bEq(r instanceof B.tz?r.a:y.a))
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$Pw,v)},
aH5(){var w=this,v=w.ch
if(v!=null)v.V(0)
w.ch=null
if(!w.ax){w.cx.ac2()
w.cy.EM()}w.ax=!0},
gbs6(){var w=this.dx
if(w==null)return 0
return D.m.K(D.m.ai(new A.aN(Date.now(),0,!1).cR(w).a,1e6),0,3600)},
Jt(d){var w=this.db
if(w.gqf())return
B.e0w(this.gbs6(),d,this.a.d,w)},
ze(){var w=this,v=w.CW
if(v!=null)v.V(0)
if(w.as||!w.Q)return
w.CW=A.cD(C.b4h,new B.bOK(w))},
bgV(d){var w,v,u=this
if(d==null)return
w=u.db.caO(d)
u.db=w
v=w.gc4K()
if(!u.dy&&v>=u.a.f){u.dy=!0
u.Jt("alerta_custo")}if(!u.fr&&v>=u.a.r){u.fr=!0
u.Jt("teto_custo")
u.f.$1("Fechei esta conversa ao atingir o teto de custo da sess\xe3o. Toque em Falar agora para come\xe7ar outra.")
u.lx()
u.d.$1(C.tj)}},
a1a(){var w,v
if(!this.Q||this.as)return
w=this.r
if(w!=null){v=x.N
w.giH().a.E(0,D.R.bn(A.a6(["realtimeInput",A.a6(["audioStreamEnd",!0],v,x.y)],v,x.z),null))}},
O4(d){return this.beI(d)},
beI(d){var w=0,v=A.m(x.H),u=this,t,s,r,q,p
var $async$O4=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=u.a
p=u.r=B.eBl(B.e3A(A.dh(d+"?access_token="+A.hV(2,q.a,D.aY,!1),0,null),null))
u.id=new A.bJ(new A.b1($.bc,x.D),x.h)
t=p.r.b
t===$&&A.e()
t=t.b
t===$&&A.e()
u.w=new A.fS(t,A.N(t).i("fS<1>")).hk(u.gbgT(),new B.bOE(u,p),new B.bOF(u))
w=2
return A.b(p.f.a.lJ(0,D.f1,new B.bOG()),$async$O4)
case 2:t=p.giH()
s=q.c
if(s==null)s=C.d1e
q=x.N
r=x.z
t.a.E(0,D.R.bn(A.a6(["setup",A.bX(s,q,r)],q,r),null))
w=3
return A.b(u.id.a.lJ(0,D.f1,new B.bOH()),$async$O4)
case 3:return A.k(null,v)}})
return A.l($async$O4,v)},
aDm(d){var w=this.id
if(w!=null&&(w.a.a&30)===0)w.ir(new B.tz(d))},
bgU(d){var w,v,u,t,s,r,q,p=this,o=B.f3H(d)
p.bgV(o.w)
if(o.x){p.Jt("go_away")
p.f.$1("O servi\xe7o de voz encerrou esta sess\xe3o. Toque em Falar agora para continuar.")
p.lx()
p.d.$1(C.tj)
return}if(o.a){p.Q=!0
p.d.$1(C.l2)
w=p.id
if(w!=null&&(w.a.a&30)===0)w.e3(0)
return}for(v=o.b,u=v.length,t=p.d,s=0;s<v.length;v.length===u||(0,A.J)(v),++s){r=v[s]
p.gw7().bZT(r)
p.ze()
t.$1(C.j4)}p.fy=p.fy+o.c
p.go=p.go+o.d
if(o.e){p.gw7().c9m()
t.$1(C.l2)}v=o.f
if(v||o.r){u=p.gw7()
q=u.d
if(q.gbE(q))u.aC9()
u=D.b.q(p.fy)
if(u.length!==0){p.e.$1(new B.l1("aluno",E.erM(u),0))
p.fy=""}u=D.b.q(p.go)
if(u.length!==0){p.e.$1(new B.l1("professor",u,0))
p.go=""}if(v){p.aH5()
p.Jt("turno")
p.ze()
t.$1(C.l2)}}},
a2t(d){return this.bCB(d)},
bCB(d){var w=0,v=A.m(x.H),u=this
var $async$a2t=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:w=2
return A.b(d.qn(C.dNU),$async$a2t)
case 2:u.y=f.jP(new B.bOI(u),new B.bOJ(u))
return A.k(null,v)}})
return A.l($async$a2t,v)},
aTX(d,e){var w,v,u,t=this
if(!t.Q||t.as||t.ay)return
w=t.r
if(w!=null){v=x.N
u=x.K
w.giH().a.E(0,D.R.bn(A.a6(["clientContent",A.a6(["turns",A.a([A.a6(["role","user","parts",A.a([A.a6(["text",d],v,v)],x.m)],v,u)],x.A),"turnComplete",!0],v,u)],v,x.z),null))}t.ze()
if(!e)t.d.$1(C.j4)},
aTW(d){return this.aTX(d,!1)},
aTV(d,e){var w,v,u=this
if(!u.Q||u.as||u.ay||d.length===0)return
w=u.r
if(w!=null){v=x.N
w.giH().a.E(0,D.R.bn(A.a6(["realtimeInput",A.a6(["video",A.a6(["data",D.lY.gk7().bL(d),"mimeType",e],v,v)],v,x.G)],v,x.z),null))}u.ze()},
c6b(d){return this.aTV(d,"image/jpeg")},
aQV(){var w=this,v=w.at
w.at=!v
if(v){if(w.cy.EM())w.a1a()
$.HR().sB(0,0)
$.HQ().sB(0,!1)}else{w.cx.ac2()
w.cy.EM()
w.ze()}return w.at},
V9(d){return this.c4Z(d)},
c4Z(d){var w=0,v=A.m(x.H),u=this
var $async$V9=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:u.ay=d
w=d?2:4
break
case 2:if(u.cy.EM())u.a1a()
$.HR().sB(0,0)
$.HQ().sB(0,!1)
w=5
return A.b(u.gw7().abd(),$async$V9)
case 5:w=3
break
case 4:u.cx.ac2()
u.cy.EM()
u.ze()
w=6
return A.b(u.gw7().acj(),$async$V9)
case 6:case 3:return A.k(null,v)}})
return A.l($async$V9,v)},
I8(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p,o,n
var $async$I8=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:o=s.w
o=o==null?null:o.V(0)
w=2
return A.b(x.x.b(o)?o:A.dq(o,x.H),$async$I8)
case 2:s.w=null
u=4
o=s.r
o=o==null?null:o.giH().aM(0)
w=7
return A.b(x._.b(o)?o:A.dq(o,x.z),$async$I8)
case 7:u=1
w=6
break
case 4:u=3
n=t.pop()
r=A.a3(n)
q=A.al(n)
w=6
break
case 3:w=1
break
case 6:s.r=null
return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$I8,v)},
lx(){var w=0,v=A.m(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k
var $async$lx=A.i(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.as){w=1
break}o=r.cy
if(o.EM())r.a1a()
if(!r.fx){r.fx=!0
r.Jt(r.fr?"teto_custo":"encerrada")}r.as=!0
r.cx.ac2()
o.EM()
r.Q=!1
o=r.ch
if(o!=null)o.V(0)
r.ch=null
o=r.CW
if(o!=null)o.V(0)
r.CW=null
o=r.y
o=o==null?null:o.V(0)
n=x.H
m=x.x
w=3
return A.b(m.b(o)?o:A.dq(o,n),$async$lx)
case 3:r.y=null
t=5
o=r.x
o=o==null?null:o.aR(0)
w=8
return A.b(x.B.b(o)?o:A.dq(o,x.T),$async$lx)
case 8:t=2
w=7
break
case 5:t=4
k=s.pop()
q=A.a3(k)
p=A.al(k)
w=7
break
case 4:w=2
break
case 7:o=r.x
o=o==null?null:o.m()
w=9
return A.b(m.b(o)?o:A.dq(o,n),$async$lx)
case 9:r.x=null
w=10
return A.b(r.gw7().m8(),$async$lx)
case 10:w=11
return A.b(r.I8(),$async$lx)
case 11:r.d.$1(C.Aq)
case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$lx,v)}}
B.ah3.prototype={
gqf(){return this.e<=0&&this.a<=0&&this.c<=0},
caO(d){var w=this,v=new B.c0k(),u=new B.c0j()
return new B.ah3(u.$2(w.a,d.a),u.$2(w.b,d.b),u.$2(w.c,d.c),u.$2(w.d,d.d),u.$2(w.e,d.e),v.$2(w.f,d.f),v.$2(w.r,d.r),v.$2(w.w,d.w))},
gc4K(){var w,v,u,t,s,r,q,p,o=this,n=o.f,m=A.cw(n.gc2(n),x.N),l=o.r
m.v(0,l.gc2(l))
if(m.a===0){n=o.a
m=o.b
w=0+(n>m?n-m:0)*3/1e6+m*0.15/1e6}else for(m=A.cd(m,m.r,A.N(m).c),v=m.$ti.c,w=0;m.t();){u=m.d
if(u==null)u=v.a(u)
t=n.h(0,u)
if(t==null)t=0
s=l.h(0,u)
if(s==null)s=0
r=t>s?t-s:0
q=C.d2U.h(0,u)
if(q==null)q=0.75
u=C.d2V.h(0,u)
if(u==null)u=0.0375
w=w+r*q/1e6+s*u/1e6}n=o.w
if(n.gae(n)){n=o.c
w+=n*12/1e6}else{for(n=n.gc0(n),n=n.gU(n),p=0;n.t();){m=n.gC(n)
l=m.b
p+=l
m=C.d2W.h(0,m.a)
w+=l*(m==null?4.5:m)/1e6}n=o.c
if(n>p)w+=(n-p)*4.5/1e6}m=o.d
return m>0&&o.e>=o.a+n+m?w+m*4.5/1e6:w},
aJ(){var w,v,u,t,s,r=this,q=x.A,p=A.a([],q)
for(w=r.f,w=w.gc0(w),w=w.gU(w),v=x.N,u=x.K;w.t();){t=w.gC(w)
p.push(A.a6(["modality",t.a,"tokenCount",t.b],v,u))}w=A.a([],q)
for(t=r.r,t=t.gc0(t),t=t.gU(t);t.t();){s=t.gC(t)
w.push(A.a6(["modality",s.a,"tokenCount",s.b],v,u))}q=A.a([],q)
for(t=r.w,t=t.gc0(t),t=t.gU(t);t.t();){s=t.gC(t)
q.push(A.a6(["modality",s.a,"tokenCount",s.b],v,u))}return A.a6(["promptTokenCount",r.a,"cachedContentTokenCount",r.b,"responseTokenCount",r.c,"thoughtsTokenCount",r.d,"totalTokenCount",r.e,"promptTokensDetails",p,"cacheTokensDetails",w,"responseTokensDetails",q],v,x.z)}}
B.a_g.prototype={}
B.bDO.prototype={
ceG(d,e){var w,v,u=this
if(d.length===0)return C.SV
if(u.r){if(e)u.f=5
else{w=u.f
if(w>0)u.f=w-1}v=A.a([d],x.a)
if(!e&&u.f===0){u.r=!1
u.e=0
D.c.a9(u.d)
if(u.w){u.w=!1
return new B.a_g(v,!0)}}return new B.a_g(v,!1)}w=u.d
w.push(d)
while(w.length>5)D.c.iC(w,0)
if(!e){u.e=0
while(w.length>3)D.c.iC(w,0)
return C.SV}if(++u.e<2)return C.SV
u.w=u.r=!0
u.f=5
v=A.I(w,x.p)
D.c.a9(w)
return new B.a_g(v,!1)},
EM(){var w=this,v=w.w
w.w=w.r=!1
w.f=w.e=0
D.c.a9(w.d)
return v}}
B.l1.prototype={}
B.zE.prototype={}
B.tz.prototype={
p(d){return this.a},
$ibE:1}
B.aJh.prototype={
j1(){var w=0,v=A.m(x.H),u=this,t,s
var $async$j1=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:w=2
return A.b(u.adX(),$async$j1)
case 2:w=3
return A.b(u.asw(0),$async$j1)
case 3:t=e
w=u.r==null?4:5
break
case 4:w=6
return A.b(D.Ku.pE(t.f).hy(0),$async$j1)
case 6:s=e
u.r=A.dh("data:"+t.e+";base64,"+s,0,null)
case 5:return A.k(null,v)}})
return A.l($async$j1,v)},
DH(){return new A.ZR(null,J.a0(this.r),null,this.a)}}
B.aJg.prototype={}
B.c28.prototype={
bTH(d,e){var w=this.apU$
if(w!=null)w.V(0)
return},
a0X(){var w=0,v=A.m(x.H),u=this,t
var $async$a0X=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.apU$
if(t!=null)t.V(0)
t=A.dq(null,x.z)
w=2
return A.b(t,$async$a0X)
case 2:u.c6I$=null
return A.k(null,v)}})
return A.l($async$a0X,v)}}
B.cOD.prototype={
bJA(d,e,f,g){var w,v=this,u=null
v.Lg$=new A.fa(u,u,x.Y)
v.a9_$=new A.fa(u,u,x.U)
g.anH().fz(new B.cOI(v,d,e,f,g))
w=v.Lg$
w.toString
return new A.ef(w,A.N(w).i("ef<1>"))},
Cf(){var w=0,v=A.m(x.H),u=this,t,s,r
var $async$Cf=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:r=u.apV$
r=r==null?null:r.V(0)
t=x.H
s=x.x
w=2
return A.b(s.b(r)?r:A.dq(r,t),$async$Cf)
case 2:u.apV$=null
r=u.apW$
r=r==null?null:r.V(0)
w=3
return A.b(s.b(r)?r:A.dq(r,t),$async$Cf)
case 3:u.apW$=null
r=u.Lg$
r=r==null?null:r.aM(0)
t=x.z
s=x._
w=4
return A.b(s.b(r)?r:A.dq(r,t),$async$Cf)
case 4:u.Lg$=null
r=u.a9_$
r=r==null?null:r.aM(0)
w=5
return A.b(s.b(r)?r:A.dq(r,t),$async$Cf)
case 5:u.a9_$=null
return A.k(null,v)}})
return A.l($async$Cf,v)}}
B.cPY.prototype={
amj(d){return this.bTR(d)},
bTR(d){var w=0,v=A.m(x.r),u,t=this,s
var $async$amj=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:if(t.wJ$==null)t.wJ$=new A.fa(null,null,x.l)
t.a90$=d.hk(new B.cPZ(t),new B.cQ_(t),new B.cQ0(t))
s=t.wJ$
s.toString
u=new A.ef(s,A.N(s).i("ef<1>"))
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$amj,v)},
DC(){var w=0,v=A.m(x.H),u=this,t
var $async$DC=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:t=u.a90$
t=t==null?null:t.V(0)
w=2
return A.b(x.x.b(t)?t:A.dq(t,x.H),$async$DC)
case 2:u.a90$=null
t=u.wJ$
t=t==null?null:t.aM(0)
w=3
return A.b(x._.b(t)?t:A.dq(t,x.z),$async$DC)
case 3:u.wJ$=null
return A.k(null,v)}})
return A.l($async$DC,v)}}
B.awq.prototype={
bbu(){var w=new B.bax(this).$0()
this.c!==$&&A.bQ()
this.c=w},
qn(d){var w=this
if(w.d==null)w.d=w.bJA($.Dr(),w.a,w.gbwZ(),w.b)
return w.qP(new B.baC(w,d),x.r)},
aR(d){return this.qP(new B.baD(this),x.T)},
uu(){return this.qP(new B.baB(this),x.y)},
c8j(){return this.qP(new B.baA(this,!0),x.y)},
v0(){return this.qP(new B.baz(this),x.g)},
m(){return this.qP(new B.bay(this),x.H)},
bx_(d){var w,v=this
switch(d.a){case 0:case 2:w=v.apU$
if(w!=null)w.V(0)
break
case 1:v.bTH(v.gc9M(),v.gb05())
break}},
qP(d,e){return this.bQL(d,e,e)},
bQL(d,e,f){var w=0,v=A.m(f),u,t=2,s=[],r=[],q=this,p,o
var $async$qP=A.i(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:o=q.c
o===$&&A.e()
w=3
return A.b(o,$async$qP)
case 3:o=q.b
w=4
return A.b(o.anH(),$async$qP)
case 4:t=5
w=8
return A.b(d.$0(),$async$qP)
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
o.kD(0)
w=r.pop()
break
case 7:case 1:return A.k(u,v)
case 2:return A.j(s.at(-1),v)}})
return A.l($async$qP,v)}}
B.aMl.prototype={}
B.aMm.prototype={}
B.aMn.prototype={}
B.bNJ.prototype={
anH(){var w=new A.b1($.bc,x.k),v=new A.bJ(w,x.c),u=this.b+1
if(u<=1){this.b=u
v.e3(0)}else this.c.j0(0,v)
return w},
kD(d){var w,v=this,u=v.b
if(u===0)throw A.y(A.aX("Unable to release semaphore."));--u
v.b=u
w=v.c
if(!w.gae(0)){v.b=u+1
w.uM().e3(0)}}}
B.b8F.prototype={}
B.b8A.prototype={
P(){return"AndroidAudioSource."+this.b}}
B.b9z.prototype={
P(){return"AudioManagerMode."+this.b}}
B.b9y.prototype={
P(){return"AudioInterruptionMode."+this.b}}
B.bs8.prototype={
en(){return A.a6(["categoryOptions",new A.ab(C.cfe,new B.bs9(),x.Q).a5(0,","),"allowHapticsAndSystemSoundsDuringRecording",!1],x.N,x.z)}}
B.Ez.prototype={
P(){return"IosAudioCategoryOption."+this.b}}
B.aGd.prototype={
aSS(d,e,f,g,h,i){var w=this,v=i==null?w.c:i,u=h==null?w.d:h,t=e!=null?e.a:w.e,s=d==null?w.f:d,r=f==null?w.r:f,q=g==null?w.w:g
return new B.aGd(w.a,w.b,v,u,t,s,r,q,w.x,w.y,w.z,w.Q,w.as)},
c4b(d,e,f,g,h){return this.aSS(d,null,e,f,g,h)},
c2g(d){var w=null
return this.aSS(w,d,w,w,w,w)},
en(){var w=this,v=w.x,u=x.N,t=x.z
return A.a6(["encoder",w.a.b,"bitRate",w.b,"sampleRate",w.c,"numChannels",w.d,"device",null,"autoGain",w.f,"echoCancel",w.r,"noiseSuppress",w.w,"androidConfig",A.a6(["useLegacy",!1,"muteAudio",!1,"manageBluetooth",!0,"audioSource",v.d.b,"speakerphone",v.e,"audioManagerMode",v.f.b],u,t),"iosConfig",w.y.en(),"audioInterruption",w.z.a,"audioRouteChange",w.Q.a,"streamBufferSize",w.as],u,t)},
p(d){var w=this
return"RecordConfig(\n  encoder: "+w.a.p(0)+",\n  bitRate: "+w.b+",\n  sampleRate: "+w.c+",\n  numChannels: "+w.d+",\n  device: "+A.n(w.e)+",\n  autoGain: "+w.f+",\n  echoCancel: "+w.r+",\n  noiseSuppress: "+w.w+",\n  audioInterruption: "+w.z.p(0)+",\n  audioRouteChange: "+w.Q.p(0)+",\n  streamBufferSize: "+w.as+",\n)"}}
B.Of.prototype={
aAZ(d,e){var w=this.b
if((w.b&4)!==0)return
w.E(0,new B.X_(d,e))
w.aM(0)},
aux(d){var w
if((this.b.b&4)!==0)throw A.y(B.e7_())
w=A.bP(d)
w.toString
this.a.send(w)},
pJ(d,e,f){return this.c1c(0,e,f)},
c1c(d,e,f){var w=0,v=A.m(x.H),u=this,t,s,r,q,p,o
var $async$pJ=A.i(function(g,h){if(g===1)return A.j(h,v)
for(;;)switch(w){case 0:o=u.b
if((o.b&4)!==0)throw A.y(B.e7_())
t=e!=null
s=!1
if(t)if(e!==1000)s=!(e>=3000&&e<=4999)
if(s)A.az(A.d6("Invalid argument: "+A.n(e)+", close code must be 1000 or in the range 3000-4999",null))
s=f!=null
if(s&&D.cU.bL(f).length>123)A.az(A.hJ(f,"reason","reason must be <= 123 bytes long when encoded as UTF-8"))
o.aM(0)
if(t){o=s
r=e
q=f}else{q=null
r=null
o=!1}if(o){p=t?q:f
if(p==null)p=A.bk(p)
u.a.close(r,p)}else{o=u.a
if(t)o.close(e)
else o.close()}return A.k(null,v)}})
return A.l($async$pJ,v)},
$ie6Z:1}
B.GJ.prototype={}
B.a0H.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.a0H&&e.a===this.a},
gG(d){return D.b.gG(this.a)}}
B.Wf.prototype={
u(d,e){var w,v,u,t
if(e==null)return!1
if(e instanceof B.Wf&&e.a.length===this.a.length){for(w=this.a,v=w.length,u=e.a,t=0;t<v;++t)if(u[t]!==w[t])return!1
return!0}return!1},
gG(d){return A.hj(this.a)},
p(d){return"BinaryDataReceived("+A.n(this.a)+")"}}
B.X_.prototype={
u(d,e){if(e==null)return!1
return e instanceof B.X_&&e.a===this.a&&e.b===this.b},
gG(d){return A.hj([this.a,this.b])},
p(d){return"CloseReceived("+this.a+", "+this.b+")"}}
B.a1v.prototype={
p(d){var w=this.a
if(w.length===0)return"WebSocketException"
else return"WebSocketException: "+w},
$ibE:1}
B.a1u.prototype={
p(d){var w=this.a
if(w.length===0)return"WebSocketConnectionClosed"
else return"WebSocketConnectionClosed: "+w}}
B.b8i.prototype={
gaS1(){return this.b},
gaS2(){return this.c},
gaYa(d){return this.f.a},
gkH(d){var w=this.r.b
w===$&&A.e()
w=w.b
w===$&&A.e()
return new A.fS(w,A.N(w).i("fS<1>"))},
giH(){var w,v=this,u=v.w
if(u===$){w=v.r.b
w===$&&A.e()
w=w.a
w===$&&A.e()
u=v.w=new B.b2S(v,w)}return u},
bbs(d){d.d3(new B.b8m(this),new B.b8n(this),x.P)}}
B.b2S.prototype={
pJ(d,e,f){var w=this.b
w.d=e
w.e=f
return this.avq(0)},
aM(d){return this.pJ(0,null,null)}}
var z=a.updateTypes(["~()","~(@)","aa<C>()","aa<xP>()","~(pi)","c(Ez)","bN(e6Z)","~(GJ)","eLr({instrucaoInicial:c?,onErro!~(c),onStatus!~(rD),onTranscricao!~(l1),somenteAudio!C,token!zE})"])
B.dYl.prototype={
$1(d){var w
if(x.f.b(d)){w=J.w(d,"text")
w=A.n(w==null?"":w)}else w=""
return w},
$S:104}
B.e2m.prototype={
$2(d,e){var w,v,u,t
for(w=e.length,v=this.a,u=v.$flags|0,t=0;t<w;++t){u&2&&A.bq(v,9)
v.setUint8(d+t,e.charCodeAt(t))}},
$S:1369}
B.ceJ.prototype={
$0(){return this.a.b.ej(0)},
$S:3}
B.ceK.prototype={
$2(d,e){return null},
$S:32}
B.ceM.prototype={
$1(d){var w=0,v=A.m(x.P),u,t=this,s,r
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:r=t.a
if(r.x||r.w){w=1
break}s=r.b
w=3
return A.b(s.hq(1),$async$$1)
case 3:w=4
return A.b(s.auA(B.emC(B.ev4(new Uint8Array(4800))),!1),$async$$1)
case 4:r.f=!1
r.aJw().c4(new B.ceL(r))
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:250}
B.ceL.prototype={
$2(d,e){this.a.r=!1},
$S:22}
B.ceN.prototype={
$2(d,e){this.a.r=!1},
$S:22}
B.ceH.prototype={
$1(d){},
$S:24}
B.ceI.prototype={
$1(d){this.a.a=d},
$S:38}
B.ceF.prototype={
$1(d){var w=0,v=A.m(x.P),u,t=this,s,r,q
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:q=t.a
if(q.x){w=1
break}w=3
return A.b(q.c.E(0,B.emC(t.b)),$async$$1)
case 3:w=4
return A.b(q.Cx(),$async$$1)
case 4:if(!q.z){s=q.b.k3
s=(s.e.b!==D.bh?s.gB(0):null).b}else s=!0
if(s){w=1
break}w=5
return A.b(q.Iv(),$async$$1)
case 5:r=f
w=r!=null&&!q.x?6:7
break
case 6:q.f=!1
w=8
return A.b(q.Cx(),$async$$1)
case 8:w=9
return A.b(q.Iv(),$async$$1)
case 9:r=f
case 7:if(r!=null)throw A.y(r)
q.y=!1
case 1:return A.k(u,v)}})
return A.l($async$$1,v)},
$S:250}
B.ceG.prototype={
$2(d,e){this.a.ayH(d,e)},
$S:22}
B.ceO.prototype={
$1(d){var w=0,v=A.m(x.P),u=this,t
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,v)
for(;;)switch(w){case 0:t=u.a
w=2
return A.b(t.b.aR(0),$async$$1)
case 2:t.c=B.ef_(C.adE)
t.w=t.f=!1
return A.k(null,v)}})
return A.l($async$$1,v)},
$S:250}
B.ceP.prototype={
$1(d){},
$S:15}
B.e0g.prototype={
$1(d){},
$S:2}
B.bOK.prototype={
$0(){var w=this.a
if(w.as||!w.Q)return
w.Jt("inatividade")
w.f.$1("Fechei a conversa depois de quase 2 minutos sem fala para n\xe3o gastar \xe0 toa. Toque em Falar agora para continuar.")
w.lx()
w.d.$1(C.tj)},
$S:0}
B.bOF.prototype={
$1(d){var w=this.a
if(!w.Q)w.aDm(y.a)
else if(!w.as)w.f.$1("Conex\xe3o inst\xe1vel com o professor ao vivo.")},
$S:38}
B.bOE.prototype={
$0(){var w=this.b.c,v=w==null?null:D.b.q(w)
if(v==null)v=""
w=this.a
if(!w.Q){w.aDm(v.length!==0?"Sess\xe3o ao vivo recusada: "+v:y.a)
return}w.Q=!1
if(!w.as){if(v.length!==0)w.f.$1(v)
w.d.$1(C.tj)}},
$S:0}
B.bOG.prototype={
$0(){return A.az(C.asA)},
$S:201}
B.bOH.prototype={
$0(){return A.az(C.asA)},
$S:201}
B.bOI.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n=this.a
if(!n.Q||!n.ax||!n.at||n.ay||n.as||d.length===0)return
w=n.cx
v=n.cy.ceG(w.ceF(d),w.r)
for(w=v.a,u=w.length,t=x.N,s=x.G,r=x.z,q=0;p=w.length,q<p;w.length===u||(0,A.J)(w),++q){o=w[q]
p=n.r
if(p!=null)p.giH().a.E(0,D.R.bn(A.a6(["realtimeInput",A.a6(["audio",A.a6(["data",D.lY.gk7().bL(o),"mimeType","audio/pcm;rate=16000"],t,t)],t,s)],t,r),null))}if(p!==0)n.ze()
if(v.b)n.a1a()},
$S:587}
B.bOJ.prototype={
$1(d){var w=this.a
if(!w.as)w.f.$1("O microfone parou de responder. Encerre e tente de novo.")},
$S:38}
B.c0i.prototype={
$1(d){var w=A.c9(J.w(this.a,d))
w=w==null?null:D.k.aa(w)
return w==null?0:w},
$S:93}
B.c0k.prototype={
$2(d,e){var w,v,u,t,s=x.N,r=A.cw(d.gc2(d),s)
r.v(0,e.gc2(e))
s=A.K(s,x.S)
for(r=A.cd(r,r.r,A.N(r).c),w=r.$ti.c;r.t();){v=r.d
if(v==null)v=w.a(v)
u=d.h(0,v)
if(u==null)u=0
t=e.h(0,v)
if(u>(t==null?0:t)){u=d.h(0,v)
u.toString}else{u=e.h(0,v)
u.toString}s.n(0,v,u)}return s},
$S:1371}
B.c0j.prototype={
$2(d,e){return d>e?d:e},
$S:43}
B.c_y.prototype={
$2(d,e){var w=typeof d=="number"?d:A.v8(A.n(d))
return w!=null&&w>0?w:e},
$S:1372}
B.cOI.prototype={
$0(){var w,v,u,t=this
try{w=t.a
v=t.b
u=t.c
w.apV$=v.aXm(u).jP(new B.cOE(w,t.d),new B.cOF(w))
w.apW$=v.aXn(u).jP(new B.cOG(w),new B.cOH())}finally{t.e.kD(0)}},
$S:12}
B.cOE.prototype={
$1(d){var w,v=this.a.Lg$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.bf(u,d)
this.b.$1(d)},
$S:515}
B.cOF.prototype={
$1(d){var w,v=this.a.Lg$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)u.ji(d)},
$S:15}
B.cOG.prototype={
$1(d){var w,v=this.a.a9_$,u=null
if(v!=null){u=v
w=u.d!=null}else w=!1
if(w)J.bf(u,d)},
$S:514}
B.cOH.prototype={
$1(d){},
$S:15}
B.cPZ.prototype={
$1(d){var w,v,u=this.a.wJ$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.E(0,d)},
$S:587}
B.cQ0.prototype={
$2(d,e){var w,v,u=this.a.wJ$
if(u!=null){w=u.d!=null
v=u}else{v=null
w=!1}if(w)v.er(d,e)},
$S:22}
B.cQ_.prototype={
$0(){var w=this.a,v=w.wJ$
w.a90$=w.wJ$=null
if(v!=null)v.aM(0)},
$S:0}
B.bax.prototype={
$0(){var w=0,v=A.m(x.P),u=1,t=[],s=[],r=this,q,p
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:q=r.a
p=q.b
w=2
return A.b(p.anH(),$async$$0)
case 2:u=3
w=6
return A.b($.Dr().a7V(0,q.a),$async$$0)
case 6:s.push(5)
w=4
break
case 3:s=[1]
case 4:u=1
p.kD(0)
w=s.pop()
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:28}
B.baC.prototype={
$0(){var w=0,v=A.m(x.r),u,t=this,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b(s.DC(),$async$$0)
case 3:r=s
w=4
return A.b($.Dr().Nz(s.a,t.b),$async$$0)
case 4:u=r.amj(e)
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:513}
B.baD.prototype={
$0(){var w=0,v=A.m(x.T),u,t=this,s,r
var $async$$0=A.i(function(d,e){if(d===1)return A.j(e,v)
for(;;)switch(w){case 0:s=t.a
w=3
return A.b($.Dr().o3(0,s.a),$async$$0)
case 3:r=e
w=4
return A.b(s.DC(),$async$$0)
case 4:u=r
w=1
break
case 1:return A.k(u,v)}})
return A.l($async$$0,v)},
$S:519}
B.baB.prototype={
$0(){return $.Dr().LC(this.a.a)},
$S:171}
B.baA.prototype={
$0(){return $.Dr().VV(this.a.a,this.b)},
$S:171}
B.baz.prototype={
$0(){return $.Dr().MQ(this.a.a)},
$S:1373}
B.bay.prototype={
$0(){var w=0,v=A.m(x.H),u=1,t=[],s=[],r=this,q
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=2
q=r.a
w=5
return A.b(q.a0X(),$async$$0)
case 5:w=6
return A.b(q.DC(),$async$$0)
case 6:q=q.a
w=9
return A.b($.Dr().LC(q),$async$$0)
case 9:w=e?7:8
break
case 7:w=10
return A.b($.Dr().o3(0,q),$async$$0)
case 10:case 8:s.push(4)
w=3
break
case 2:s=[1]
case 3:u=1
q=r.a
w=11
return A.b(q.Cf(),$async$$0)
case 11:w=12
return A.b($.Dr().fG(q.a),$async$$0)
case 12:w=s.pop()
break
case 4:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:3}
B.c0n.prototype={
$1(d){return D.b.aP(D.m.n3(d,16),2,"0")},
$S:31}
B.bs9.prototype={
$1(d){return d.b},
$S:z+5}
B.bcq.prototype={
$1(d){this.a.cV(0,this.b)},
$S:14}
B.bcr.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.ir(new B.a1v("Failed to connect WebSocket"))
else this.b.aAZ(1006,"error")},
$S:14}
B.bcs.prototype={
$1(d){var w,v,u=this.a.b
if((u.b&4)!==0)return
w=d.data
w.toString
v=A.el()
if(typeof w==="string")v.b=new B.a0H(A.bk(w))
else if(typeof w==="object"&&A.iq(A.iA(w),"ArrayBuffer"))v.b=new B.Wf(A.Z_(x.i.a(w),0,null))
else throw A.y(A.aX("unexpected message type: "+J.ba(w).p(0)))
u.E(0,v.bp())},
$S:8}
B.bct.prototype={
$1(d){var w=this.a
if((w.a.a&30)===0)w.cV(0,this.b)
this.b.aAZ(d.code,d.reason)},
$S:14}
B.b8m.prototype={
$1(d){var w=d.b,v=this.a
new A.fS(w,A.N(w).i("fS<1>")).cZ(new B.b8j(v))
w=v.r.a
w===$&&A.e()
w=w.b
w===$&&A.e()
new A.fS(w,A.N(w).i("fS<1>")).Fp(new B.b8k(d),new B.b8l(v,d))
v.f.e3(0)},
$S:z+6}
B.b8j.prototype={
$1(d){var w,v,u,t,s,r=null
A:{w=d instanceof B.a0H
v=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.e()
w=w.a
w===$&&A.e()
w.E(0,v)
break A}w=d instanceof B.Wf
u=w?d.a:r
if(w){w=this.a.r.a
w===$&&A.e()
w=w.a
w===$&&A.e()
w.E(0,u)
break A}w=d instanceof B.X_
if(w){t=d.a
s=d.b}else{s=r
t=s}if(w){w=this.a
w.b=t
w.c=s
w=w.r.a
w===$&&A.e()
w=w.a
w===$&&A.e()
w.aM(0)}}},
$S:z+7}
B.b8k.prototype={
$1(d){var w,v,u,t,s,r,q
try{A:{w=d
v=null
s=typeof w=="string"
if(s)v=w
if(s){s=this.a
r=v
if((s.b.b&4)!==0)A.az(B.e7_())
r=A.bP(r)
r.toString
s.a.send(r)
break A}u=null
s=x.p.b(w)
if(s)u=w
if(s){this.a.aux(u)
break A}t=null
s=x.L.b(w)
if(s)t=w
if(s){this.a.aux(new Uint8Array(A.jb(t)))
break A}s=A.bU("Cannot send "+J.ba(d).p(0))
throw A.y(s)}}catch(q){if(!(A.a3(q) instanceof B.a1u))throw q}},
$S:20}
B.b8l.prototype={
$0(){var w=0,v=A.m(x.H),u=1,t=[],s=this,r,q,p
var $async$$0=A.i(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:u=3
r=s.a
w=6
return A.b(s.b.pJ(0,r.d,r.e),$async$$0)
case 6:u=1
w=5
break
case 3:u=2
p=t.pop()
if(!(A.a3(p) instanceof B.a1u))throw p
w=5
break
case 2:w=1
break
case 5:return A.k(null,v)
case 1:return A.j(t.at(-1),v)}})
return A.l($async$$0,v)},
$S:3}
B.b8n.prototype={
$1(d){var w,v=d instanceof A.zC?d:new A.a1t(J.a0(d)),u=this.a
u.f.ir(v)
u=u.r.a
u===$&&A.e()
w=u.a
w===$&&A.e()
w.ji(v)
u=u.a
u===$&&A.e()
u.aM(0)},
$S:38};(function installTearOffs(){var w=a.installStaticTearOff,v=a._instance_0u,u=a._instance_1u
w(B,"etN",0,null,["$6$instrucaoInicial$onErro$onStatus$onTranscricao$somenteAudio$token"],["f1d"],8,0)
var t
v(t=B.aIj.prototype,"gbET","aH5",0)
u(t,"gbgT","bgU",1)
v(t=B.awq.prototype,"gc9M","uu",2)
v(t,"gb05","v0",3)
u(t,"gbwZ","bx_",4)})();(function inheritance(){var w=a.mixin,v=a.inheritMany,u=a.inherit
v(A.T,[B.bzq,B.P0,B.ceE,B.aIj,B.ah3,B.a_g,B.bDO,B.l1,B.zE,B.tz,B.aJg,B.c28,B.cOD,B.cPY,B.aMl,B.bNJ,B.b8F,B.bs8,B.aGd,B.Of,B.GJ,B.a1v])
v(A.eQ,[B.rD,B.b8A,B.b9z,B.b9y,B.Ez])
v(A.bA,[B.dYl,B.ceM,B.ceH,B.ceI,B.ceF,B.ceO,B.ceP,B.e0g,B.bOF,B.bOI,B.bOJ,B.c0i,B.cOE,B.cOF,B.cOG,B.cOH,B.cPZ,B.c0n,B.bs9,B.bcq,B.bcr,B.bcs,B.bct,B.b8m,B.b8j,B.b8k,B.b8n])
v(A.co,[B.e2m,B.ceK,B.ceL,B.ceN,B.ceG,B.c0k,B.c0j,B.c_y,B.cQ0])
u(B.aJh,A.km)
u(B.aRB,B.aJh)
v(A.c7,[B.ceJ,B.bOK,B.bOE,B.bOG,B.bOH,B.cOI,B.cQ_,B.bax,B.baC,B.baD,B.baB,B.baA,B.baz,B.bay,B.b8l])
u(B.aMm,B.aMl)
u(B.aMn,B.aMm)
u(B.awq,B.aMn)
v(B.GJ,[B.a0H,B.Wf,B.X_])
u(B.a1u,B.a1v)
u(B.b8i,A.afE)
u(B.b2S,A.OI)
w(B.aMl,B.c28)
w(B.aMm,B.cOD)
w(B.aMn,B.cPY)})()
A.bm(b.typeUniverse,JSON.parse('{"aRB":{"km":[],"me":[]},"tz":{"bE":[]},"aJh":{"km":[],"me":[]},"Of":{"e6Z":[]},"a0H":{"GJ":[]},"Wf":{"GJ":[]},"X_":{"GJ":[]},"a1v":{"bE":[]},"a1u":{"bE":[]},"b2S":{"hC":["@"]}}'))
var y={a:"N\xe3o foi poss\xedvel conectar ao professor ao vivo."}
var x=(function rtii(){var w=A.G
return{g:w("xP"),E:w("Of"),d:w("AT<@>"),M:w("a4<c,T>"),w:w("a4<c,c>"),J:w("a4<c,M>"),_:w("aa<@>"),B:w("aa<c?>"),x:w("aa<~>"),O:w("o<aa<~>>"),A:w("o<X<c,T>>"),m:w("o<X<c,c>>"),s:w("o<c>"),a:w("o<iy>"),o:w("aV"),j:w("O<@>"),L:w("O<p>"),G:w("X<c,c>"),f:w("X<@,@>"),Q:w("ab<Ez,c>"),i:w("BG"),P:w("bN"),K:w("T"),b:w("aJg"),r:w("cc<iy>"),N:w("c"),p:w("iy"),W:w("GJ"),Y:w("fa<pi>"),U:w("fa<wS>"),l:w("fa<iy>"),V:w("bJ<Of>"),c:w("bJ<@>"),h:w("bJ<~>"),C:w("rN<aV>"),e:w("b1<Of>"),k:w("b1<@>"),D:w("b1<~>"),y:w("C"),z:w("@"),S:w("p"),X:w("T?"),T:w("c?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.ang={text:0}
C.b4h=new A.aS(11e7)
C.zk=w([],x.a)
C.a2j=new B.P0(!1,C.zk,"","",!1,!1,!1,null,!1)
C.bDG=new B.Ez(3,"defaultToSpeaker")
C.bDF=new B.Ez(2,"allowBluetooth")
C.bDH=new B.Ez(5,"allowBluetoothA2DP")
C.cfe=w([C.bDG,C.bDF,C.bDH],A.G("o<Ez>"))
C.adE=w([],A.G("o<me>"))
C.ddV={model:0,generationConfig:1,systemInstruction:2,inputAudioTranscription:3,outputAudioTranscription:4,contextWindowCompression:5,realtimeInputConfig:6}
C.dfZ={responseModalities:0,maxOutputTokens:1,thinkingConfig:2,speechConfig:3}
C.ccy=w(["AUDIO"],x.s)
C.dh3={thinkingLevel:0}
C.d7p=new A.a4(C.dh3,["MINIMAL"],x.w)
C.dgm={languageCode:0,voiceConfig:1}
C.dgM={prebuiltVoiceConfig:0}
C.dhl={voiceName:0}
C.d7c=new A.a4(C.dhl,["Charon"],x.w)
C.d5Y=new A.a4(C.dgM,[C.d7c],A.G("a4<c,X<c,c>>"))
C.d1a=new A.a4(C.dgm,["pt-BR",C.d5Y],x.M)
C.d2T=new A.a4(C.dfZ,[C.ccy,1250,C.d7p,C.d1a],x.M)
C.dgK={parts:0}
C.d1R=new A.a4(C.ang,["Voc\xea \xe9 o Professor Jur\xeddico do Estudos Jur\xeddicos. Fale sempre em portugu\xeas do Brasil, com voz masculina, linguagem simples e direta. Responda normalmente em 20 a 40 segundos: ideia central, exemplo curto e uma pergunta ou fechamento. S\xf3 alongue se o aluno pedir. N\xe3o invente lei, artigo, s\xfamula ou julgado; se n\xe3o souber, diga que precisa conferir. Em imagem de estudo, diga o tema e explique o que est\xe1 vis\xedvel; se n\xe3o for estudo, pe\xe7a com bom humor para apontar para livro, slide, caderno ou tela."],x.w)
C.ckG=w([C.d1R],x.m)
C.d0q=new A.a4(C.dgK,[C.ckG],A.G("a4<c,O<X<c,c>>>"))
C.dgn={languageCodes:0}
C.cXp=w(["pt-BR"],x.s)
C.amK=new A.a4(C.dgn,[C.cXp],A.G("a4<c,O<c>>"))
C.dh5={triggerTokens:0,slidingWindow:1}
C.dh1={targetTokens:0}
C.d5X=new A.a4(C.dh1,["5000"],x.w)
C.d66=new A.a4(C.dh5,["10000",C.d5X],x.M)
C.dfd={automaticActivityDetection:0,activityHandling:1,turnCoverage:2}
C.dgk={disabled:0,startOfSpeechSensitivity:1,endOfSpeechSensitivity:2,prefixPaddingMs:3,silenceDurationMs:4}
C.d1l=new A.a4(C.dgk,[!1,"START_SENSITIVITY_HIGH","END_SENSITIVITY_LOW",200,800],x.M)
C.d6X=new A.a4(C.dfd,[C.d1l,"START_OF_ACTIVITY_INTERRUPTS","TURN_INCLUDES_ONLY_ACTIVITY"],x.M)
C.d1e=new A.a4(C.ddV,["models/gemini-live-1",C.d2T,C.d0q,C.amK,C.amK,C.d66,C.d6X],A.G("a4<c,@>"))
C.RZ={TEXT:0,AUDIO:1,IMAGE:2,VIDEO:3,DOCUMENT:4}
C.d2U=new A.a4(C.RZ,[0.75,3,1,1,0.75],x.J)
C.d2V=new A.a4(C.RZ,[0.0375,0.15,0.05,0.05,0.0375],x.J)
C.d2W=new A.a4(C.RZ,[4.5,12,4.5,4.5,4.5],x.J)
C.Aq=new B.rD(0,"inativo")
C.oe=new B.rD(1,"conectando")
C.l2=new B.rD(2,"ouvindo")
C.j4=new B.rD(3,"falando")
C.wr=new B.rD(4,"erro")
C.tj=new B.rD(5,"encerrado")
C.asA=new B.tz(y.a)
C.asB=new B.tz("N\xe3o foi poss\xedvel autorizar a sess\xe3o ao vivo.")
C.dAD=new B.tz("Sess\xe3o encerrada.")
C.aCS=new B.b8A(7,"voiceCommunication")
C.aFN=new B.b9z(3,"modeInCommunication")
C.aD6=new B.b8F(C.aCS,!0,C.aFN)
C.aOa=new B.bs8()
C.aFH=new B.b9y(1,"pause")
C.dNU=new B.aGd(D.aFG,128e3,16e3,1,null,!0,!0,!0,C.aD6,C.aOa,C.aFH,D.X_,4096)
C.SV=new B.a_g(C.zk,!1)
C.fd9=new B.ah3(0,0,0,0,0,D.kc,D.kc,D.kc)})();(function staticFields(){$.dRU=null})();(function lazyInitializers(){var w=a.lazyFinal
w($,"feH","exr",()=>A.eiU())})()};
(a=>{a["LYTUQDXVPIWLP+pMPf8wpHLQMgk="]=a.current})($__dart_deferred_initializers__);