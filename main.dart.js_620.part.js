((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,X,L,Y,H,Z,A_,A0,A1,A2,A3,A4,M,A5,A6,P,A7,A8,N,A9,Aa,Ab,Ac,I,Ad,Q,Ae,Af,R,S,Ag,D={
eNi(d){var w,v,u=A.V("\\D",!0,!1,!1,!1),t=A.a7(d,u,""),s=t.length>16?B.b.Z(t,0,16):t,r=A.a([],x.s)
for(u=s.length,w=0;w<u;w=v){v=w+4
r.push(B.b.Z(s,w,v>u?u:v))}return B.c.a3(r," ")},
eNk(d){var w=A.V("\\D",!0,!1,!1,!1),v=A.a7(d,w,""),u=v.length>11?B.b.Z(v,0,11):v
w=u.length
if(w<=3)return u
if(w<=6)return B.b.Z(u,0,3)+"."+B.b.aC(u,3)
if(w<=9)return B.b.Z(u,0,3)+"."+B.b.Z(u,3,6)+"."+B.b.aC(u,6)
return B.b.Z(u,0,3)+"."+B.b.Z(u,3,6)+"."+B.b.Z(u,6,9)+"-"+B.b.aC(u,9)},
eNj(d){var w=A.V("\\D",!0,!1,!1,!1),v=A.a7(d,w,""),u=v.length>8?B.b.Z(v,0,8):v
if(u.length<=5)return u
return B.b.Z(u,0,5)+"-"+B.b.aC(u,5)},
eNm(d){var w=A.V("\\D",!0,!1,!1,!1),v=A.a7(d,w,""),u=v.length>4?B.b.Z(v,0,4):v
if(u.length<=2)return u
return B.b.Z(u,0,2)+"/"+B.b.aC(u,2)},
eNl(d){var w=A.V("\\D",!0,!1,!1,!1),v=A.a7(d,w,""),u=v.length>11?B.b.Z(v,0,11):v
w=u.length
if(w===0)return""
if(w<=2)return"("+u
if(w<=7)return"("+B.b.Z(u,0,2)+") "+B.b.aC(u,2)
return"("+B.b.Z(u,0,2)+") "+B.b.Z(u,2,7)+"-"+B.b.aC(u,7)},
dGC(d){var w,v,u=d<0?"-":"",t=B.l.aS(Math.abs(d),2).split("."),s=t[0],r=A.a([],x.s)
for(w=s.length;w>0;w=v){v=w-3
B.c.ed(r,0,B.b.Z(s,v<0?0:v,w))}return u+"R$ "+B.c.a3(r,".")+","+t[1]},
eah(d){var w=null,v=A.V("\\D",!0,!1,!1,!1),u=A.a7(d,v,"")
if(u.length!==11)return!1
v=A.V("^(\\d)\\1{10}$",!0,!1,!1,!1)
if(v.b.test(u))return!1
v=new D.dFp(u)
return J.A(v.$1(9),A.eW(u[9],w,w))&&J.A(v.$1(10),A.eW(u[10],w,w))},
eRF(d){var w,v,u=A.V("\\D",!0,!1,!1,!1),t=A.a7(d,u,"")
u=t.length
if((u===12||u===13)&&B.b.O(t,"55"))t=B.b.aC(t,2)
u=t.length
if(u!==10&&u!==11)return!1
w=A.V("^(\\d)\\1+$",!0,!1,!1,!1)
if(w.b.test(t))return!1
v=A.eW(B.b.Z(t,0,2),null,null)
if(v<11||v>99)return!1
return u===11?t[2]==="9":B.b.k("2345",t[2])},
edq(d,e,f,g,h,i,j,k,l){var w,v,u,t=null,s="\\D",r=A.V(s,!0,!1,!1,!1)
r=A.a7(i,r,"").length
if(r<13||r>19)return"Confira o n\xfamero do cart\xe3o."
if(B.b.q(h).length<3)return"Informe o nome como est\xe1 no cart\xe3o."
r=A.V(s,!0,!1,!1,!1)
w=A.a7(l,r,"")
if(w.length!==4)return"Confira a validade do cart\xe3o."
v=A.eW(B.b.Z(w,0,2),t,t)
u=2000+A.eW(B.b.aC(w,2),t,t)
r=!0
if(v>=1)if(v<=12)if(u>=A.cH(d))r=u===A.cH(d)&&v<A.cB(d)
if(r)return"Cart\xe3o vencido ou validade inv\xe1lida."
r=A.V(s,!0,!1,!1,!1)
if(A.a7(g,r,"").length>=3){r=A.V(s,!0,!1,!1,!1)
r=A.a7(g,r,"").length>4}else r=!0
if(r)return"Confira o c\xf3digo de seguran\xe7a do cart\xe3o."
if(!D.eah(f))return"Confira o CPF do titular. Ele precisa ter 11 n\xfameros v\xe1lidos."
if(!D.eRF(k))return"Confira o celular com DDD. Exemplo: (11) 98765-4321."
r=A.V(s,!0,!1,!1,!1)
if(A.a7(e,r,"").length!==8)return"Confira o CEP."
if(B.b.q(j).length===0)return"Informe o n\xfamero do endere\xe7o do titular."
return t},
edr(d){if(!D.eah(d))return"Confira o CPF. Ele precisa ter 11 n\xfameros v\xe1lidos."
return null},
b_w(d){var w=C.al_.h(0,d)
if(w==null)throw A.y(A.hf(d,"planoId","Plano desconhecido"))
return w},
ebT(d){var w,v=J.P(d)
if(J.A(v.h(d,"confirmed"),!0))return!0
v=v.h(d,"status")
w=v==null?null:B.b.q(J.a3(v)).toUpperCase()
return w==="CONFIRMED"||w==="RECEIVED"||w==="PAID"},
eKC(d,e){var w=e.eJ(6e8)
if(d!=null&&d.ot(w))return d
return w},
eKv(d){var w,v,u
if(D.ebT(d)||J.A(J.w(d,"pago"),!0))return C.a18
w=J.P(d)
v=w.h(d,"status")
if(C.dLZ.k(0,v==null?null:B.b.q(J.a3(v)).toUpperCase()))return C.Dj
v=w.h(d,"pixExpirationDate")
if(v==null)v=w.h(d,"expirationDate")
w=v==null?w.h(d,"expiresAt"):v
u=A.ey(A.n(w==null?"":w))
if(u!=null){w=Date.now()
w=!u.j6(new A.aL(w,0,!1))}else w=!1
if(w)return C.Dj
return C.a17},
eJ8(d,e){var w,v,u,t=null,s=(d==null?"":d).split("|")
if(s.length!==2)return t
w=A.b9(s[0],t)
v=B.b.q(s[1])
if(w==null||v.length===0)return t
u=e.d3(new A.aL(A.iv(w,0),0,!1)).a
if(u<0||u>864e8)return t
return v},
dRA(d){return new D.akb(d)},
dFp:function dFp(d){this.a=d},
b8q:function b8q(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
abC:function abC(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
NU:function NU(d,e){this.a=d
this.b=e},
akb:function akb(d){this.a=d},
bI2:function bI2(){},
bI3:function bI3(){},
QM:function QM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
am9:function am9(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.d=$
_.e=d
_.f=e
_.r=f
_.w=g
_.x=h
_.y=i
_.z=j
_.Q=k
_.as=1
_.CW=_.ch=_.ay=_.ax=_.at=!1
_.dx=_.db=_.cy=_.cx=null
_.fr=_.dy=!1
_.fy=_.fx=null
_.go=0
_.id=$
_.k1=l
_.cj$=m
_.au$=n
_.c=_.a=null},
cUm:function cUm(d){this.a=d},
cUn:function cUn(d){this.a=d},
cUk:function cUk(d){this.a=d},
cUl:function cUl(d){this.a=d},
cUi:function cUi(d,e){this.a=d
this.b=e},
cUg:function cUg(d){this.a=d},
cUh:function cUh(d,e){this.a=d
this.b=e},
cUj:function cUj(d,e){this.a=d
this.b=e},
cUd:function cUd(d){this.a=d},
cUe:function cUe(d,e,f){this.a=d
this.b=e
this.c=f},
cUf:function cUf(d){this.a=d},
cU8:function cU8(d){this.a=d},
cU9:function cU9(d){this.a=d},
cUb:function cUb(d){this.a=d},
cUc:function cUc(d){this.a=d},
cUa:function cUa(d){this.a=d},
cU7:function cU7(d,e,f){this.a=d
this.b=e
this.c=f},
cU3:function cU3(){},
cU4:function cU4(d){this.a=d},
cU2:function cU2(d,e){this.a=d
this.b=e},
cU5:function cU5(d){this.a=d},
cU6:function cU6(){},
aRL:function aRL(d){this.a=d},
apt:function apt(){},
jY(d,e){var w,v=null,u=d.a_(x.J).f
u.a7D()
w=A.r(16)
u.aJ(A.cK(v,v,v,Aa.XR,B.w5,B.t,v,A.M(A.a([C.brS,B.ah,A.a0(A.d(e,v,v,v,v,v,B.kM,v,v,v),1)],x.p),B.j,v,B.d,B.e,0,v,v),v,B.ac,10,v,C.fej,C.b4e,v,v,v,new A.bf(w,B.bp),v,v))},
Y1:function Y1(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.w=i},
mt:function mt(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
b4L:function b4L(d){this.a=d},
fQ:function fQ(d,e,f){this.c=d
this.d=e
this.a=f},
yR:function yR(d,e){this.c=d
this.a=e},
amM:function amM(){var _=this
_.d=$
_.e="anual"
_.r=_.f=null
_.w=!0
_.y=_.x=!1
_.c=_.a=null},
dfG:function dfG(d,e,f){this.a=d
this.b=e
this.c=f},
dfH:function dfH(d){this.a=d},
dfA:function dfA(d,e){this.a=d
this.b=e},
dfB:function dfB(d){this.a=d},
dfC:function dfC(d,e,f){this.a=d
this.b=e
this.c=f},
dfD:function dfD(d){this.a=d},
dfF:function dfF(d,e){this.a=d
this.b=e},
dfE:function dfE(d){this.a=d},
dfM:function dfM(){},
dfL:function dfL(d){this.a=d},
dfJ:function dfJ(d,e){this.a=d
this.b=e},
dfI:function dfI(d,e){this.a=d
this.b=e},
dfK:function dfK(d,e){this.a=d
this.b=e},
aHD:function aHD(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aHe:function aHe(d){this.a=d},
bXp:function bXp(d){this.a=d},
adh:function adh(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
amA:function amA(){var _=this
_.d="beneficios"
_.e=null
_.f=!1
_.c=_.a=null},
db_:function db_(d){this.a=d},
db0:function db0(d,e){this.a=d
this.b=e},
db1:function db1(d){this.a=d},
db2:function db2(d){this.a=d},
daZ:function daZ(d){this.a=d},
db4:function db4(d,e){this.a=d
this.b=e},
db3:function db3(d,e){this.a=d
this.b=e},
RP:function RP(d,e,f){this.c=d
this.d=e
this.a=f},
SF:function SF(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Si:function Si(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahe:function ahe(){var _=this
_.e=_.d=!1
_.c=_.a=_.f=null},
c9U:function c9U(d){this.a=d},
c9T:function c9T(d,e){this.a=d
this.b=e},
c9V:function c9V(){},
c9K:function c9K(d){this.a=d},
c9L:function c9L(d){this.a=d},
c9M:function c9M(d){this.a=d},
c9N:function c9N(d){this.a=d},
c9Q:function c9Q(d){this.a=d},
c9R:function c9R(d){this.a=d},
c9P:function c9P(d){this.a=d},
c9S:function c9S(d){this.a=d},
c9O:function c9O(d){this.a=d},
a67:function a67(d){this.a=d},
aI4:function aI4(d,e){var _=this
_.d=null
_.cj$=d
_.au$=e
_.c=_.a=null},
bZr:function bZr(d,e,f){this.a=d
this.b=e
this.c=f},
aI3:function aI3(d,e){this.b=d
this.a=e},
aov:function aov(){}},C,F,E,Ah,Ai,Aj,Ak,G,Al,T,K,U,Am,V,An,W,Ao,Ap,Aq,Ar,As,At,Au,Av,O,Aw,Ax,Ay
J=c[1]
A=c[0]
B=c[2]
X=c[247]
L=c[172]
Y=c[237]
H=c[759]
Z=c[473]
A_=c[493]
A0=c[531]
A1=c[431]
A2=c[362]
A3=c[288]
A4=c[961]
M=c[251]
A5=c[244]
A6=c[547]
P=c[601]
A7=c[579]
A8=c[408]
N=c[580]
A9=c[1010]
Aa=c[885]
Ab=c[836]
Ac=c[534]
I=c[537]
Ad=c[540]
Q=c[315]
Ae=c[317]
Af=c[532]
R=c[507]
S=c[324]
Ag=c[706]
D=a.updateHolder(c[144],D)
C=c[657]
F=c[191]
E=c[591]
Ah=c[1034]
Ai=c[397]
Aj=c[220]
Ak=c[228]
G=c[882]
Al=c[855]
T=c[589]
K=c[864]
U=c[166]
Am=c[442]
V=c[274]
An=c[638]
W=c[854]
Ao=c[307]
Ap=c[824]
Aq=c[897]
Ar=c[462]
As=c[632]
At=c[333]
Au=c[584]
Av=c[927]
O=c[349]
Aw=c[1014]
Ax=c[995]
Ay=c[249]
D.b8q.prototype={}
D.abC.prototype={
gaW5(){var w=this.a
w=w==null?null:w.length!==0
return w===!0},
gaqv(){var w=this.b
w=w==null?null:w.length!==0
return w===!0},
aP6(d){var w=this,v=w.f
if(v==null)v=d
return new D.abC(w.a,w.b,w.c,w.d,D.eKC(w.e,v),v)},
aam(d){var w=this.e
return w==null?null:w.d3(d)}}
D.NU.prototype={
R(){return"EstadoPixVacatio."+this.b}}
D.akb.prototype={}
D.bI2.prototype={
Dx(d,e,f){return this.bVF(d,e,f)},
aOT(d,e){return this.Dx(d,e,!1)},
bVF(d,e,f){var w=0,v=A.l(x.N),u,t=this,s,r,q,p,o,n
var $async$Dx=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:n=t.gZY()
if(n==null)s=null
else{n=n.gaN().e.a
n=n==null?null:n.r
n=n==null?null:n.a
s=n}if(s==null)s="sem-login"
w=3
return A.b(A.bl(),$async$Dx)
case 3:r=h
q="checkout_tentativa_v1:"+s+":"+d+":"+e
if(!f){p=D.eJ8(A.bg(J.w(r.a,q)),new A.aL(Date.now(),0,!1))
if(p!=null){u=p
w=1
break}}o=d+"-"+e+"-"+1000*Date.now()+"-"+$.dMN().kh(0)
w=4
return A.b(r.aQ("String",q,""+Date.now()+"|"+o),$async$Dx)
case 4:u=o
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Dx,v)},
gZY(){var w,v
try{w=$.b1().b
w===$&&A.f()
return w}catch(v){return null}},
HY(d,e){return this.byi(d,e)},
byi(d,a0){var w=0,v=A.l(x.P),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$HY=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:f=r.gZY()
if(f!=null){l=f.gaN().e.a
l=(l==null?null:l.r)==null}else l=!0
if(l)throw A.y(A.aR("Fa\xe7a login para assinar"))
q=null
t=4
l=f.ax
l===$&&A.f()
w=7
return A.b(l.r2(d,a0),$async$HY)
case 7:q=a2
t=2
w=6
break
case 4:t=3
e=s.pop()
l=A.a2(e)
if(l instanceof A.vO){p=l
o=p.b
if(x.f.b(o)){l=J.w(o,"error")
if(l==null)l=J.w(o,"message")
j=l==null?null:J.a3(l)}else j=null
n=j
l=n
m=J.x9(l==null?"":l)
throw A.y(D.dRA(J.ch(m)&&J.aq(m)<=160?m:"Erro ao processar pagamento."))}else throw e
w=6
break
case 3:w=2
break
case 6:i=q.a
l=x.f.b(i)
if(l&&J.w(i,"error")!=null){m=B.b.q(J.a3(J.w(i,"error")))
throw A.y(D.dRA(B.b.gby(m)&&m.length<=160?m:"Erro ao processar pagamento."))}if(q.b>=400)throw A.y(D.dRA("Erro ao processar pagamento."))
h=x.N
g=x.z
u=l?A.bT(i,h,g):A.H(h,g)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$HY,v)},
Ls(d,e,f){return this.c6P(d,e,f)},
c6P(a0,a1,a2){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Ls=A.h(function(a3,a4){if(a3===1){t.push(a4)
w=u}for(;;)switch(w){case 0:e=s.gZY()
if(e==null)e=null
else{e=e.gaN().e.a
e=e==null?null:e.r
e=e==null?null:e.z}r=F.dJD(e==null?a1:e)
n=a0.c.split("/")
e=n.length
q=e!==0?n[0]:""
p=e>1?n[1]:""
D.b_w(a2)
o=null
u=3
e=a0.e
m=a0.f
w=6
return A.b(s.aOT(a2,"cartao"),$async$Ls)
case 6:l=a4
k=a2==="vitalicio"?B.m.U(a0.x,1,12):1
j=a0.b
i=A.a7(a0.a," ","")
h=J.aq(p)===2?"20"+A.n(p):p
g=x.N
w=7
return A.b(s.HY("asaas-checkout",A.a5(["plan",a2,"email",r,"cpfCnpj",e,"phone",m,"idempotencyKey",l,"installmentCount",k,"creditCard",A.a5(["holderName",j,"number",i,"expiryMonth",q,"expiryYear",h,"ccv",a0.d],g,g),"creditCardHolderInfo",A.a5(["name",j,"email",r,"cpfCnpj",e,"postalCode",a0.r,"addressNumber",B.b.q(a0.w),"phone",m],g,g)],g,x.z)),$async$Ls)
case 7:o=a4
u=1
w=5
break
case 3:u=2
d=t.pop()
w=A.a2(d) instanceof D.akb?8:10
break
case 8:w=11
return A.b(s.Dx(a2,"cartao",!0),$async$Ls)
case 11:throw d
w=9
break
case 10:throw d
case 9:w=5
break
case 2:w=1
break
case 5:if(!D.ebT(o))throw A.y(A.aR("Pagamento ainda n\xe3o confirmado. Ele pode estar pendente, confira sua assinatura antes de tentar de novo."))
return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Ls,v)},
Mf(d,e,f){return this.aXS(d,e,f)},
aXS(d,e,a0){var w=0,v=A.l(x.q),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$Mf=A.h(function(a1,a2){if(a1===1)return A.i(a2,v)
for(;;)switch(w){case 0:D.b_w(a0)
s=t.gZY()
if(s==null)s=null
else{s=s.gaN().e.a
s=s==null?null:s.r
s=s==null?null:s.z}k="asaas-checkout"
j=A
i=a0
h=F.dJD(s==null?e:s)
g=d
f="idempotencyKey"
w=4
return A.b(t.aOT(a0,"pix"),$async$Mf)
case 4:w=3
return A.b(t.HY(k,j.a5(["plan",i,"email",h,"cpfCnpj",g,f,a2],x.N,x.z)),$async$Mf)
case 3:r=a2
s=new D.bI3()
q=J.P(r)
p=s.$1(q.h(r,"pixQrCode"))
o=s.$1(q.h(r,"pixCopyPaste"))
n=s.$1(q.h(r,"paymentId"))
s=s.$1(q.h(r,"invoiceUrl"))
m=q.h(r,"pixExpirationDate")
if(m==null)m=q.h(r,"expirationDate")
q=m==null?q.h(r,"expiresAt"):m
l=new D.abC(p,o,n,s,A.ey(A.n(q==null?"":q)),null).aP6(new A.aL(Date.now(),0,!1))
if(!l.gaW5()&&!l.gaqv()&&l.d==null)throw A.y(A.aR("Erro ao gerar PIX"))
u=l
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Mf,v)},
a6R(d){return this.c_T(d)},
c_T(d){var w=0,v=A.l(x.A),u,t=this,s
var $async$a6R=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=D
w=3
return A.b(t.HY("processar-pagamento",A.a5(["action","check-pix-status","paymentId",d],x.N,x.z)),$async$a6R)
case 3:u=s.eKv(f)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a6R,v)},
a9A(d){return this.c7Y(d)},
c7Y(d){var w=0,v=A.l(x.H),u=this
var $async$a9A=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.Dx(d,"pix",!0),$async$a9A)
case 2:return A.j(null,v)}})
return A.k($async$a9A,v)}}
D.QM.prototype={
K(){var w=$.ay()
return new D.am9(new A.cj(B.aW,w),new A.cj(B.aW,w),new A.cj(B.aW,w),new A.cj(B.aW,w),new A.cj(B.aW,w),new A.cj(B.aW,w),new A.cj(B.aW,w),new A.cj(B.aW,w),A.H(x.N,x.x),null,null)}}
D.am9.prototype={
gZZ(){var w=this.d
if(w===$){this.a.toString
w=this.d=new D.bI2()}return w},
rE(){this.a.toString
var w=Date.now()
return new A.aL(w,0,!1)},
gazj(){var w=this
return A.a([w.e,w.f,w.r,w.w,w.x,w.y,w.z,w.Q],x.B)},
a2(){var w,v,u,t=this
t.a7()
w=L.e2D(null,0,2,t)
w.af(0,t.gaGi())
t.id!==$&&A.c0()
t.id=w
for(w=t.gazj(),v=t.gaz8(),u=0;u<8;++u)w[u].af(0,v)
F.GI("abriu_checkout",null,null,t.a.c.a)},
a2S(d){var w,v=this.k1,u=v.h(0,d)
if(u!=null)return u
w=F.GI("preencheu_informacoes",d,null,this.a.c.a)
v.m(0,d,w)
return w},
az9(){var w,v,u,t,s,r,q,p,o=this
if(o.go===0){w=o.e.a.a
v=o.f.a.a
u=o.r.a.a
t=o.w.a.a
s=o.x.a.a
r=o.y.a.a
q=o.z.a.a
p=o.Q.a.a
u=D.edq(o.rE(),q,s,t,v,w,p,r,u)==null
w=u}else w=!1
if(w)o.a2S("cartao")
else if(o.go===1&&D.edr(o.x.a.a)==null)o.a2S("pix")},
aLQ(d){if(this.go===d)return
this.go=d
this.az9()},
bF1(){var w=this.id
w===$&&A.f()
return this.aLQ(w.d)},
p(){var w,v,u,t=this,s=t.cy
if(s!=null)s.T(0)
s=t.db
if(s!=null)s.T(0)
s=t.dx
if(s!=null)s.T(0)
for(s=t.gazj(),w=t.gaz8(),v=0;v<8;++v){u=s[v]
u.W(0,w)
u.a1$=$.ay()
u.Y$=0}s=t.id
s===$&&A.f()
s.W(0,t.gaGi())
s.p()
t.b6y()},
Iy(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$Iy=A.h(function(a8,a9){if(a8===1){s.push(a9)
w=t}for(;;)switch(w){case 0:if(q.at){w=1
break}n=q.e
m=n.a.a
l=q.f
k=l.a.a
j=q.r
i=j.a.a
h=q.w
g=h.a.a
f=q.x
e=f.a.a
d=q.y
a0=d.a.a
a1=q.z
a2=a1.a.a
a3=q.Q
a4=a3.a.a
a5=D.edq(q.rE(),a2,e,g,k,m,a4,a0,i)
if(a5!=null){n=q.c
n.toString
D.jY(n,a5)
w=1
break}q.l(new D.cUm(q))
w=3
return A.b(q.a2S("cartao"),$async$Iy)
case 3:w=4
return A.b(F.GI("enviou_pagamento","cartao",null,q.a.c.a),$async$Iy)
case 4:t=6
m=q.gZZ()
k=q.a
i=k.c
k=k.d
w=9
return A.b(m.Ls(new D.b8q(n.a.a,l.a.a,j.a.a,h.a.a,f.a.a,d.a.a,a1.a.a,a3.a.a,q.as),k,i.a),$async$Iy)
case 9:n=q.c
if(n==null){r=[1]
w=7
break}D.jY(n,"Pagamento processado com sucesso!")
q.a.toString
n=q.c
n.toString
A.ad(n,!1).aG(!0)
r.push(8)
w=7
break
case 6:t=5
a7=s.pop()
p=A.a2(a7)
n=q.c
if(n!=null){o=p instanceof A.iS?p.a:""
D.jY(n,B.b.q("Erro ao processar pagamento. "+A.n(o)))}r.push(8)
w=7
break
case 5:r=[2]
case 7:t=2
if(q.c!=null)q.l(new D.cUn(q))
w=r.pop()
break
case 8:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Iy,v)},
R3(){var w=this.cy
if(w!=null)w.T(0)
w=this.db
if(w!=null)w.T(0)},
bB7(){var w,v=this
if(v.ay)return
v.R3()
v.l(new D.cUk(v))
w=v.c
w.toString
D.jY(w,"Pagamento PIX confirmado!")
v.a.toString},
ahv(){var w=this
w.R3()
if(w.c!=null&&!w.ay)w.l(new D.cUl(w))},
H7(d){return this.bk8(d)},
bk8(d){var w=0,v=A.l(x._),u,t=2,s=[],r=[],q=this,p,o,n,m
var $async$H7=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:n=d.c
if(n==null||q.dy||q.ay){u=null
w=1
break}q.dy=!0
t=4
w=7
return A.b(q.gZZ().a6R(n),$async$H7)
case 7:p=f
if(q.c==null||q.ay||q.cx!==d){u=p
r=[1]
w=5
break}if(p===C.a18)q.bB7()
else if(p===C.Dj)q.ahv()
u=p
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
m=s.pop()
u=null
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
q.dy=!1
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$H7,v)},
Pv(){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$Pv=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=t.cx
if(q==null||t.ay||t.ch||t.fr||t.dy){w=1
break}s=t.fr=!0
t.R3()
w=3
return A.b(t.H7(q),$async$Pv)
case 3:r=e
if(t.c!=null?t.ay:s){w=1
break}if(r!==C.Dj)t.ahv()
case 1:return A.j(u,v)}})
return A.k($async$Pv,v)},
bxA(d){var w=this
w.R3()
w.fr=!1
w.fx=d.aam(w.rE())
w.db=A.li(B.iq,new D.cUi(w,d))
w.cy=A.li(B.ub,new D.cUj(w,d))},
C6(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f
var $async$C6=A.h(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:if(!q.at)m=q.cx!=null&&!q.ch
else m=!0
if(m){w=1
break}m=q.x
l=D.edr(m.a.a)
if(l!=null){m=q.c
m.toString
D.jY(m,l)
w=1
break}q.l(new D.cUd(q))
w=3
return A.b(q.a2S("pix"),$async$C6)
case 3:w=4
return A.b(F.GI("enviou_pagamento","pix",null,q.a.c.a),$async$C6)
case 4:t=6
k={}
w=q.ch?9:10
break
case 9:w=11
return A.b(q.gZZ().a9A(q.a.c.a),$async$C6)
case 11:q.R3()
q.fy=q.cx=null
q.ch=!1
q.fx=null
case 10:j=q.gZZ()
i=q.a
h=i.c
i=i.d
w=12
return A.b(j.Mf(m.a.a,i,h.a),$async$C6)
case 12:p=a0
if(q.c==null){r=[1]
w=7
break}o=p.aP6(q.rE())
k.a=null
if(o.a!=null)try{m=o.a
m.toString
k.a=B.mS.bF(m)}catch(e){k.a=null}q.l(new D.cUe(k,q,o))
if(!q.ch)q.bxA(o)
r.push(8)
w=7
break
case 6:t=5
f=s.pop()
n=A.a2(f)
m=q.c
if(m!=null)D.jY(m,n instanceof A.iS?n.a:"Erro ao gerar PIX")
r.push(8)
w=7
break
case 5:r=[2]
case 7:t=2
if(q.c!=null)q.l(new D.cUf(q))
w=r.pop()
break
case 8:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$C6,v)},
a_e(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m
var $async$a_e=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:n=q.cx
m=n
if((m==null?null:m.c)==null||q.CW||q.dy||q.ay){w=1
break}q.l(new D.cU8(q))
t=3
m=n
m.toString
w=6
return A.b(q.H7(m),$async$a_e)
case 6:p=e
m=q.c
if(m==null||q.ay){r=[1]
w=4
break}if(p==null)D.jY(m,"N\xe3o consegui conferir agora. Tente de novo.")
else if(p===C.a17){m=q.rE()
o=n.e
if(o!=null&&!o.j6(m))q.ahv()
else{m=q.c
m.toString
D.jY(m,"Ainda n\xe3o confirmou. Aguarde alguns instantes.")}}r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.c!=null)q.l(new D.cU9(q))
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a_e,v)},
a_o(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$a_o=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.cx
r=s==null?null:s.b
if(r==null){w=1
break}w=3
return A.b(A.nH(new A.mv(r)),$async$a_o)
case 3:if(t.c==null){w=1
break}t.l(new D.cUb(t))
s=t.c
s.toString
D.jY(s,"C\xf3digo PIX copiado!")
s=t.dx
if(s!=null)s.T(0)
t.dx=A.cz(B.CC,new D.cUc(t))
case 1:return A.j(u,v)}})
return A.k($async$a_o,v)},
OE(d,e,f,g,h,i,j,k){var w=null,v=A.d(j,w,w,w,w,w,B.bA,w,w,w),u=f?C.dSM:B.aR
return new A.B(B.kc,A.x(A.a([v,B.ak,A.cT(!1,d,!1,w,!0,B.t,w,A.cV(),e,w,w,w,w,w,2,A.ed(w,new A.cb(4,A.r(12),B.bp),w,w,w,w,"",w,!0,new A.cb(4,A.r(12),B.bp),w,w,w,w,w,B.x,!0,w,B.yc,w,w,new A.cb(4,A.r(12),B.pT),w,w,w,w,w,w,w,w,w,i,w,w,w,w,w,w,w,w,j,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),B.D,!0,w,w,!1,w,!1,w,B.aJ,w,w,w,w,w,k,w,h,w,1,w,w,!1,"\u2022",w,new D.cU7(f,g,e),w,w,w,!1,w,w,!1,w,!0,w,B.an,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ai,w,u,w,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),w)},
aym(d,e,f,g,h){return this.OE(null,d,!1,e,null,f,g,h)},
ZX(d,e,f,g,h,i){return this.OE(d,e,!1,f,null,g,h,i)},
biH(d,e,f,g,h){return this.OE(d,e,f,null,null,g,h,B.fP)},
biI(d,e,f,g,h,i,j){return this.OE(d,e,!1,f,g,h,i,j)},
biG(d,e,f){return this.OE(null,d,!1,null,null,e,f,B.fP)},
b84(){var w,v,u,t,s,r,q,p,o=this,n=null,m=x.p,l=A.a([o.ZX(C.crH,o.e,D.eJe(),"0000 0000 0000 0000","N\xfamero do cart\xe3o",B.iL),o.biH(C.crG,o.f,!0,"Nome como est\xe1 no cart\xe3o","Nome no cart\xe3o"),A.M(A.a([A.a0(o.ZX(C.crF,o.r,D.eJh(),"MM/AA","Validade",B.iL),1),B.W,A.a0(o.biI(C.crI,o.w,new D.cU3(),4,"000","CVV",B.iL),1)],m),B.n,n,B.d,B.e,0,n,n),o.aym(o.x,D.ea2(),"000.000.000-00","CPF do titular",B.iL),o.ZX(C.cLG,o.y,D.eJg(),"(00) 00000-0000","Telefone",B.jQ),A.M(A.a([A.a0(o.ZX(C.cGZ,o.z,D.eJf(),"00000-000","CEP do titular",B.iL),2),B.W,A.a0(o.biG(o.Q,"N\xba","N\xba do endere\xe7o"),1)],m),B.n,n,B.d,B.e,0,n,n)],m)
if(o.a.c.a==="vitalicio"){w=o.as
v=A.ed(n,new A.cb(4,A.r(12),B.bp),n,n,n,n,n,n,!0,new A.cb(4,A.r(12),B.bp),n,n,n,n,n,B.x,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=A.a([],x.I)
for(t=x.c,s=1;s<=12;++s){r=o.a.c.a
q=C.al_.h(0,r)
if(q==null)A.aF(A.hf(r,"planoId","Plano desconhecido"))
r=D.dGC(q/s)
p=s===1?"(\xe0 vista)":"sem juros"
u.push(new Ak.kK(s,A.d(""+s+"x de "+r+" "+p,n,n,n,n,n,n,n,n,n),B.ij,n,t))}B.c.v(l,A.a([C.eb5,B.ak,Aj.auO(v,B.x,w,!1,u,new D.cU4(o),n,x.S),B.L],m))}m=o.at?n:o.gbFa()
w=A.bU(B.o,n,n,n,n,n,n,G.ic,n,n,new A.bf(A.r(12),B.z),n,n,n)
if(o.at)v=C.dHY
else{v=o.a.c.a
v=A.d("Pagar "+(v==="vitalicio"&&o.as>1?""+o.as+"x de "+D.dGC(D.b_w(v)/o.as):D.dGC(D.b_w(v))),n,n,n,n,n,B.mE,n,n,n)}l.push(A.ct(v,n,m,w))
l.push(B.L)
l.push(C.aAt)
return A.bo(!0,n,l,n,n,Q.hd,n,n,B.A,!1)},
b88(){var w,v,u,t,s,r,q=this,p=null,o=q.cx,n=x.p,m=A.a([],n)
if(q.ay)B.c.v(m,A.a([B.jp,C.aQx,B.L,C.aQR,B.N,C.aQf,B.bn,A.ct(C.ehT,p,new D.cU5(q),A.bU(B.o,p,p,p,p,p,p,G.ic,p,p,new A.bf(A.r(12),B.z),p,p,p))],n))
else if(o==null){w=q.aym(q.x,D.ea2(),"000.000.000-00","CPF",B.iL)
v=q.at?p:q.gaBP()
u=A.bU(B.o,p,p,p,p,p,p,G.ic,p,p,new A.bf(A.r(12),B.z),p,p,p)
B.c.v(m,A.a([w,A.ct(q.at?C.dI5:A.d("Gerar PIX, "+D.dGC(D.b_w(q.a.c.a)),p,p,p,p,p,B.mE,p,p,p),p,v,u),B.y,C.aQn],n))}else if(q.ch){w=q.at?p:q.gaBP()
v=A.bU(B.o,p,p,p,p,p,p,G.ic,p,p,new A.bf(A.r(12),B.z),p,p,p)
w=A.ct(A.d(q.at?"Gerando...":"Gerar novo c\xf3digo PIX",p,p,p,p,p,p,p,p,p),p,w,v)
v=q.CW?p:q.gaz7()
B.c.v(m,A.a([B.jp,C.bq2,B.L,C.aQi,B.N,C.aRa,B.bn,w,B.y,A.fy(C.ed4,p,v,A.hw(p,p,p,p,p,p,p,p,p,p,p,G.ic,p,p,new A.bf(A.r(12),B.z),p,p,p,p,p))],n))}else{w=o.gaqv()||o.gaW5()?"Escaneie o QR Code ou copie o c\xf3digo":"Abra o link da fatura para pagar"
w=A.a([A.aS(A.d(w,p,p,p,p,p,A.af(p,p,p,p,p,p,p,p,p,p,p,14,p,p,B.aN,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p),B.L],n)
v=q.fy
if(v!=null){u=A.r(16)
w.push(A.aS(A.t(p,A.dPe(v,B.v,p,new D.cU6(),B.b1,p,208,"QR Code do PIX",208),B.h,p,p,new A.u(B.f,p,p,u,p,p,B.k),p,p,p,p,B.af,p,p,p),p,p,p))}else w.push(C.aQU)
w.push(B.L)
v=A.r(12)
u=A.ah(B.a6,1)
t=o.b
if(t==null)t=o.d
v=A.a0(A.t(p,Y.jO(t==null?"":t,p,2,C.dZ6,p),B.h,p,p,new A.u(B.x,p,u,v,p,p,B.k),p,p,p,p,A9.a_U,p,p,p),1)
u=o.gaqv()?q.gbkF():p
t=q.ax
s=t?N.dn:A7.lb
w.push(A.M(A.a([v,A.b6(p,p,p,p,A.ak(s,t?B.am:B.a2,p,p,p,p),p,p,u,p,p,p,"Copiar c\xf3digo PIX",p)],n),B.j,p,B.d,B.e,0,p,p))
w.push(B.L)
n=q.fx
if(n==null)n=o.aam(q.rE())
n=(n==null?Ah.b2G:n).a
r=n<0?0:B.l.fD(B.m.ah(n,1000)/1000)
w.push(A.aS(A.d("Pague em at\xe9 10 minutos. Tempo restante: "+(B.b.aM(B.m.n(B.m.ah(r,60)),2,"0")+":"+B.b.aM(B.m.n(B.m.a4(r,60)),2,"0")),p,p,p,p,p,B.pC,B.I,p,p),p,p,p))
w.push(B.N)
w.push(C.dIr)
w.push(B.y)
n=q.CW?p:q.gaz7()
v=A.hw(p,p,p,p,p,p,p,p,p,p,p,G.ic,p,p,new A.bf(A.r(12),B.z),p,p,p,p,p)
w.push(A.fy(A.d(q.CW?"Conferindo...":"J\xe1 paguei, conferir agora",p,p,p,p,p,p,p,p,p),p,n,v))
B.c.v(m,w)}m.push(B.L)
m.push(C.aAt)
return A.bo(!0,p,m,p,p,Q.hd,p,p,B.A,!1)},
A(d){var w,v=this,u=null,t=A.a([C.dRk,C.dRl],x.a),s=v.a.c,r=A.r(12),q=v.id
q===$&&A.f()
w=x.p
return A.by(u,B.M,A.x(A.a([new D.mt("Checkout",C.NR,s.b,B.o,u,u),A.t(u,new L.Qw(t,q,u,new A.u(B.x,u,u,A.r(10),u,u,B.k),B.J,B.f,B.a2,v.gbQt(),u),B.h,u,u,new A.u(B.aY,u,u,r,u,u,B.k),u,u,u,Ag.Mh,B.f5,u,u,u),A.a0(L.dQC(A.a([v.b84(),v.b88()],w),q),1)],w),B.j,u,B.d,B.e,0,B.i),u,u,u)}}
D.aRL.prototype={
A(d){return C.dIc}}
D.apt.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcW())
w.au$=null
w.a5()},
bf(){this.bU()
this.bT()
this.cX()}}
D.Y1.prototype={}
D.mt.prototype={
A(d){var w,v,u,t=this,s=null,r=t.f,q=A.aI(r,B.B,0.35)
q.toString
w=A.aI(r,B.B,0.45)
w.toString
w=A.a([q,r,w],x.W)
r=x.p
q=A.a([],r)
v=t.r
u=v==null
if(!u||X.e7(d))q.push(new A.bZ(B.ab,s,s,new A.dK(u?new D.b4L(d):v,"Voltar",s),s))
q.push(B.ak)
q.push(A.ak(t.d,B.f,s,s,s,30))
q.push(B.N)
q.push(A.d(t.c,s,s,s,s,s,C.dXf,s,s,s))
v=t.e
if(v!=null)B.c.v(q,A.a([B.ad,A.d(v,s,s,s,s,s,C.dX0,s,s,s)],r))
return A.t(s,A.cg(!1,new A.B(C.b4l,A.x(q,B.n,s,B.d,B.e,0,B.i),s),B.X,!0),B.h,s,s,new A.u(s,s,s,s,s,new A.aZ(B.aP,B.b5,B.R,w,B.dv,s),B.k),s,s,s,s,s,s,s,1/0)},
gaq(){return this.c}}
D.fQ.prototype={
A(d){var w,v,u=null,t=this.d
if(t==null)t=B.af
w=A.r(16)
v=A.ah(B.a6,1)
return A.t(u,A.aY(!1,B.G,!0,u,this.c,B.h,u,0,u,u,u,u,u,B.hE),B.h,u,u,new A.u(B.x,u,v,w,u,u,B.k),u,u,u,u,t,u,u,1/0)}}
D.yR.prototype={
K(){return new D.amM()}}
D.amM.prototype={
grP(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=w==null?new F.JK():w}return v},
a2(){this.a7()
F.GI("viu_planos",null,null,null)
this.k6()},
k6(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$k6=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.grP()
w=7
return A.b(o.ra(),$async$k6)
case 7:q=e
w=8
return A.b(o.T4(q),$async$k6)
case 8:p=e
if(r.c==null){w=1
break}r.l(new D.dfG(r,q,p))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new D.dfH(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$k6,v)},
GA(d){return this.bdc(d)},
bdc(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m
var $async$GA=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(q.x||q.w){w=1
break}q.l(new D.dfA(q,d))
p=q.f
if(p==null){n=q.c
n.toString
D.jY(n,q.y?"N\xe3o consegui ler sua conta. Confira a conex\xe3o e tente de novo.":"Fa\xe7a login para assinar")
w=1
break}q.l(new D.dfB(q))
q.a.toString
o=null
t=3
n=q.c
n.toString
m=A.bk(new D.dfC(q,d,p),null,x.y)
w=6
return A.b(A.ad(n,!1).ai(m),$async$GA)
case 6:o=f
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.c!=null)q.l(new D.dfD(q))
w=r.pop()
break
case 5:if(q.c==null){w=1
break}w=7
return A.b(q.k6(),$async$GA)
case 7:w=J.A(o,!0)&&q.c!=null?8:9
break
case 8:w=10
return A.b(q.Zm(d),$async$GA)
case 10:case 9:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$GA,v)},
Zm(d){return this.beu(d)},
beu(d){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$Zm=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.r
s=t==null?null:t.a
r=s===!0
q=r?t.gaq():"Premium "+d.b
t=u.c
t.toString
w=2
return A.b(A.lU(null,null,!0,null,new D.dfF(r,q),t,null,!0,x.H),$async$Zm)
case 2:return A.j(null,v)}})
return A.k($async$Zm,v)},
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.r
if(!q.w){w=o==null?p:o.a
w=w===!0}else w=!1
if(w){w=q.grP()
v=q.f
o.toString
return new D.adh(w,o,v,q.gaex(),p)}w=B.aY.j(0.5)
v=A.r(999)
u=x.p
v=A.a([A.aS(A.t(p,C.dIB,B.h,p,p,new A.u(w,p,A.ah(B.a6,1),v,p,p,B.k),p,p,p,p,B.xX,p,p,p),p,p,p),B.L,A.aS(A.t(p,C.enJ,B.h,p,p,new A.u(B.o,p,p,A.r(16),A.a([new A.bt(0,B.ar,B.o.j(0.5),B.h0,24)],x.V),p,B.k),p,p,p,p,Ab.a0p,p,p,p),p,p,p),B.L,C.dfK,B.y,C.dIW,O.lw],u)
if(q.w)v.push(C.dgk)
else{w=A.cy(d,B.bx)
w=w==null?p:w.gc_()
v.push(new A.ab(p,364*B.l.U((w==null?B.aX:w).aW(0,1),1,1.6),Ay.fV(!0,180,p,new D.dfL(q),3,p,B.ch,p,p,B.F,new D.dfM(),!1),p))}v.push(O.lw)
w=A.a([C.dHP,B.L],u)
for(t=0;t<11;++t){s=C.cvx[t]
r=new A.ap(8,8)
w.push(new A.B(B.cf,new A.aV(B.F,B.d,B.e,B.n,p,B.i,p,0,A.a([A.t(p,A.ak(s.a,B.o,p,p,p,14),B.h,p,p,new A.u(B.aY,p,p,new A.aC(r,r,r,r),p,p,B.k),p,24,p,p,p,p,p,24),B.W,new A.aO(1,B.Q,A.d(s.b,p,p,p,p,p,B.t0,p,p,p),p)],u),p),p))}v.push(new A.B(B.ch,new D.fQ(A.x(w,B.n,p,B.d,B.e,0,B.i),B.an,p),p))
v.push(O.lw)
w=A.a([C.dgu],u)
for(t=0;t<4;++t){s=C.c_k[t]
r=A.d(s.a,p,p,p,p,p,B.dB,p,p,p)
w.push(U.avf(A.a([new A.bZ(B.ab,p,p,A.d(s.b,p,p,p,p,p,K.I7,p,p,p),p)],u),B.fC,p,p,p,p,p,p,B.X,r))}v.push(new A.B(B.ch,new D.fQ(A.x(w,B.n,p,B.d,B.e,0,B.i),H.a0G,p),p))
return A.by(p,B.M,A.x(A.a([C.aOB,A.a0(A.bo(!0,p,v,p,p,C.b3h,p,p,B.A,!1),1)],u),B.j,p,B.d,B.e,0,B.i),p,p,p)}}
D.aHD.prototype={
A(d){var w,v,u,t,s,r=this,q=null,p=r.c,o=p.b,n=p.w,m=r.d,l=p.c,k=p.d,j=A.r(16),i=m?B.x:B.x.j(0.7),h=A.r(16),g=m?B.o:B.a6
g=A.ah(g,m?2:1)
w=x.p
v=A.a([A.a0(A.d(o.toUpperCase(),q,q,q,q,q,C.e6t,q,q,q),1)],w)
if(n!=null){u=A.r(999)
v.push(A.t(q,A.d(n,q,q,q,q,q,As.Io,q,q,q),B.h,q,q,new A.u(B.o,q,q,u,q,q,B.k),q,q,q,q,B.ni,q,q,q))}v=A.M(v,B.j,q,B.d,B.e,0,q,q)
v=A.a([v,B.y,A.M(A.a([A.d(l,q,q,q,q,q,C.dV2,q,q,q),B.bD,A.d(k,q,q,q,q,q,B.eJ,q,q,q)],w),B.qs,q,B.d,B.e,0,B.bo,q),B.aD,A.d(p.e,q,q,q,q,q,B.bA,q,q,q),B.y],w)
for(t=0;t<4;++t)v.push(new A.B(R.kd,new A.aV(B.F,B.d,B.e,B.j,q,B.i,q,0,A.a([C.bsH,B.P,new A.aO(1,B.Q,A.d(Au.adL[t],q,q,q,q,q,At.t3,q,q,q),q)],w),q),q))
v.push(B.bH)
w=r.e
u=w?q:r.r
s=A.bU(B.o,q,q,q,q,q,q,B.zL,q,q,new A.bf(A.r(12),B.z),q,q,q)
v.push(A.ct(w&&m?C.dHR:A.d("Assinar "+o,q,q,q,q,q,Av.ax2,q,q,q),q,u,s))
v.push(B.N)
v.push(A.aS(A.d(p.a==="vitalicio"?"Pagamento \xfanico, sem renova\xe7\xe3o":"Cancele quando quiser",q,q,q,q,q,B.bA,q,q,q),q,q,q))
return A.bz(q,!0,q,A.aB(!1,j,!0,A.t(q,A.x(v,B.n,q,B.d,B.e,0,B.i),B.h,q,q,new A.u(i,q,g,h,q,q,B.k),q,q,q,q,B.an,q,q,q),q,!0,q,q,q,q,q,q,q,q,q,q,q,r.f,q,q,q,q,q,q,q),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,"Plano "+o+", "+l+" "+k,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,m,q,q,q,q,q,q,B.a8,q)}}
D.aHe.prototype={
A(d){var w=null
return A.cg(!1,new A.B(C.b3W,A.M(A.a([new A.dK(new D.bXp(d),"Voltar",w),B.bD,C.b7W],x.p),B.j,w,B.d,B.e,0,w,w),w),B.X,!0)}}
D.adh.prototype={
K(){return new D.amA()}}
D.amA.prototype={
ga1Y(){var w=this.a.d,v=w.c
if(v===E.hH)return"Plano vital\xedcio"
if(v===E.ib)return"Acesso administrativo"
if(v===E.lq)return"Teste de 3 dias"
if(w.gSV())return"Plano anual"
if(this.a.d.gaTV())return"Plano mensal"
return"Plano Premium"},
gaH8(){var w=this.a.d
if(w.c===E.hH)return"R$ 149,90 pagamento \xfanico"
return w.gSV()||this.a.d.c===E.ib?"R$ 99,90/ano":"R$ 29,90/m\xeas"},
gbmu(){var w,v=this.a.d.e
if(v==null)return null
w=B.m.ah(v.d3(new A.aL(Date.now(),0,!1)).a,864e8)
return w<0?0:w},
v9(d){var w
if(d==null)return"N\xe3o informado"
w=d.hU()
return B.b.aM(B.m.n(A.d9(w)),2,"0")+" de "+B.jc[A.cB(w)-1]+" de "+A.cH(w)},
Ys(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Ys=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=s.a.d.c===E.ry?A.d3(y.d,0,null):A.d3(y.a,0,null)
m=!1
u=3
w=6
return A.b(A.iD(n,B.dZ,null),$async$Ys)
case 6:m=e
u=1
w=5
break
case 3:u=2
l=t.pop()
r=A.a2(l)
q=A.am(l)
w=5
break
case 2:w=1
break
case 5:if(!m&&s.c!=null){o=s.c
o.toString
D.jY(o,"N\xe3o consegui abrir a loja. Abra Assinaturas na "+F.az_(s.a.d.c)+".")}return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Ys,v)},
Yv(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Yv=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=A.d3("mailto:suporte@direitoprime.com.br?subject="+A.hI(2,"Suporte Estudos Jur\xeddicos Premium",B.aV,!1)+"&body="+A.hI(2,"Ol\xe1, sou assinante "+s.a.d.gaq()+" e preciso de ajuda.",B.aV,!1),0,null)
m=!1
u=3
w=6
return A.b(A.iD(n,B.r2,null),$async$Yv)
case 6:m=e
u=1
w=5
break
case 3:u=2
l=t.pop()
r=A.a2(l)
q=A.am(l)
w=5
break
case 2:w=1
break
case 5:if(!m&&s.c!=null){o=s.c
o.toString
D.jY(o,"Suporte: suporte@direitoprime.com.br")}return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Yv,v)},
a_i(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m
var $async$a_i=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.e!=null||q.f){w=1
break}q.l(new D.db_(q))
t=4
w=7
return A.b(q.a.c.a7I(),$async$a_i)
case 7:p=e
if(q.c==null){r=[1]
w=5
break}q.l(new D.db0(q,p))
r.push(6)
w=5
break
case 4:t=3
m=s.pop()
if(q.c!=null){q.l(new D.db1(q))
n=q.c
n.toString
D.jY(n,"N\xe3o consegui ler o hist\xf3rico agora.")}r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new D.db2(q))
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a_i,v)},
qe(){var w=0,v=A.l(x.H),u=this,t,s
var $async$qe=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=4
return A.b(A.dk(B.x,null,new D.daZ(u),null,s,!0,!0,!0,A2.dy,null,null,!1,!1,x.y),$async$qe)
case 4:w=e===!0&&u.c!=null?2:3
break
case 2:s=u.c
s.toString
t=u.a.d.e
D.jY(s,t==null?"Renova\xe7\xe3o cancelada.":"Renova\xe7\xe3o cancelada. Seu Premium continua at\xe9 "+u.v9(t)+".")
s=u.a.f.$0()
w=5
return A.b(x.x.b(s)?s:A.dc(s,x.H),$async$qe)
case 5:case 3:return A.j(null,v)}})
return A.k($async$qe,v)},
A(b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="App Store",a0="Google Play",a1="Cancelar renova\xe7\xe3o na loja",a2="Cancelar renova\xe7\xe3o",a3="Premium vital\xedcio",a4="SUBSCRIPTION_STATE_IN_GRACE_PERIOD",a5=f.gbmu(),a6=f.a.d.gSV()||f.a.d.c===E.ib?365:30,a7=a5==null,a8=a7?0:B.l.U((a6-a5)/a6,0,1),a9=f.a.d.c,b0=a9===E.GC||a9===E.ry,b1=a9===E.ib||a9===E.hH||a9===E.lq
a9=A.r(20)
w=A.ah(C.qr,1)
v=x.p
u=A.a([new D.RP(B.d1,"Ativa",e)],v)
if(f.a.d.c===E.ib)u.push(C.fjb)
if(f.a.d.c===E.hH)u.push(C.fja)
if(f.a.d.c===E.lq)u.push(C.fj9)
u=A.cv(B.aA,u,B.aM,e,0,8)
t=A.r(14)
t=A.t(e,C.bqr,B.h,e,e,new A.u(C.xn,e,A.ah(C.qr,1),t,e,e,B.k),e,52,e,e,e,e,e,52)
s=A.d("Estudos Jur\xeddicos Premium",e,e,e,e,e,C.dZi,e,e,e)
r=f.a.d.c
if(r===E.hH)r=f.ga1Y()+" \xb7 sem renova\xe7\xe3o"
else if(r===E.ib)r=f.ga1Y()+" \xb7 sem cobran\xe7a"
else if(r===E.lq)r=f.ga1Y()+" \xb7 teste gratuito"
else{r=f.ga1Y()
q=f.gaH8()
p=(f.a.d.gSV()||f.a.d.c===E.ib)&&f.a.d.c!==E.hH?" \xb7 equivalente a R$ 8,33/m\xeas":""
p=r+" \xb7 "+q+p
r=p}r=A.M(A.a([t,B.eI,A.a0(A.x(A.a([s,B.ad,A.d(r,e,e,e,e,e,An.ax1,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),1)],v),B.j,e,B.d,B.e,0,e,e)
s=A.r(14)
t=A.ah(B.a6,1)
q=f.a.d
p=q.c
o=p===E.hH
if(o)n="SEM RENOVA\xc7\xc3O"
else if(p===E.ib)n="ACESSO ADMINISTRATIVO"
else n=p===E.lq?"FIM DO TESTE":"PR\xd3XIMA RENOVA\xc7\xc3O"
n=A.d(n,e,e,e,e,e,K.avZ,e,e,e)
if(o)q="Para sempre"
else q=p===E.ib?"Sem cobran\xe7a":f.v9(q.e)
q=A.a([A.M(A.a([C.buv,B.P,n,B.P,A.a0(A.d(q,e,e,e,e,e,C.avO,B.nN,e,e),1)],v),B.j,e,B.d,B.e,0,e,e)],v)
if(!a7){a7=f.a.d.c
a7=a7!==E.hH&&a7!==E.ib}else a7=!1
if(a7){a7=A.fq(B.f.j(0.1),A.r(999),C.lX,e,6,e,e,a8,e)
p=a5===1?"dia restante":"dias restantes"
B.c.v(q,A.a([B.y,a7,B.N,new A.bZ(B.ab,e,e,A.d(A.n(a5)+" "+p+" no ciclo atual",e,e,e,e,e,B.dC,e,e,e),e)],v))}a7=A.a([u,B.aK,r,B.aK,A.t(e,A.x(q,B.j,e,B.d,B.e,0,B.i),B.h,e,e,new A.u(B.x,e,t,s,e,e,B.k),e,e,e,e,B.eh,e,e,e)],v)
u=f.a.d
if(u.d==="in_grace"){t=A.r(14)
s=A.ah(B.a6,1)
B.c.v(a7,A.a([B.L,A.t(e,A.M(A.a([C.bwW,B.W,A.a0(A.x(A.a([C.eb8,B.aD,A.d("A renova\xe7\xe3o da sua assinatura n\xe3o foi conclu\xedda. Voc\xea continua com acesso Premium at\xe9 "+f.v9(u.e)+". Para n\xe3o perder o acesso, atualize sua forma de pagamento na App Store.",e,e,e,e,e,A6.nR,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),1)],v),B.n,e,B.d,B.e,0,e,e),B.h,e,e,new A.u(B.x,e,s,t,e,e,B.k),e,e,e,e,B.eh,e,e,e)],v))}a7.push(B.L)
u=A.a([],v)
if(b0){t=A.bU(B.f,e,e,e,e,B.B,e,I.jL,e,e,new A.bf(A.r(12),B.z),e,e,e)
B.c.v(u,A.a([A.a0(M.d1(W.Eh,e,A.d(f.a.d.c===E.ry?d:a0,e,e,e,e,e,e,e,e,e),f.gauL(),t),1),B.P],v))}u.push(A.a0(M.d1(C.btY,C.fcl,C.edP,f.gba0(),A.bU(C.xn,e,e,e,e,B.f,e,G.ic,e,e,new A.bf(A.r(14),B.z),C.aHw,e,B.dB)),1))
a7.push(A.M(u,B.j,e,B.d,B.e,0,e,e))
if(f.a.d.gapH()){u=B.f_.j(0.45)
u=A.hw(e,e,e,e,e,e,e,e,e,B.f_,e,I.jL,e,e,new A.bf(A.r(12),B.z),new A.as(u,1,B.C,-1),e,e,e,e)
u=A.fk(C.brG,e,A.d(b0?a1:a2,e,e,e,e,e,e,e,e,e),f.gZF(),u)
t=f.a.d.e
B.c.v(a7,A.a([B.Z,u,B.N,A.d(t==null?"Ao cancelar, nenhuma cobran\xe7a nova ser\xe1 gerada.":"Ao cancelar, nenhuma cobran\xe7a nova ser\xe1 gerada e o Premium continua at\xe9 "+f.v9(t)+".",e,e,e,e,e,Ap.U6,e,e,e)],v))}a7=A.t(e,A.x(a7,B.n,e,B.d,B.e,0,B.i),B.h,e,e,new A.u(B.x,e,w,a9,e,e,B.k),e,e,e,e,Am.qF,e,e,e)
a9=A.r(16)
w=A.ah(C.qr,1)
u=A.a([],v)
for(t=x.O,s=x.V,m=0;m<3;++m){r={}
q=C.c5L[m]
r.a=null
l=r.a=q.a
p=f.d===l
o=new A.ap(12,12)
n=p?C.YT:B.J
k=new A.ap(12,12)
j=p?A.a([new A.bt(0,B.ar,C.YT.j(0.28),B.zc,14)],s):e
i=f.d===r.a?B.f:B.a2
r=A.aB(!1,new A.aC(o,o,o,o),!0,A.iF(e,A.d(q.b,e,e,e,e,e,new A.o(!0,i,e,e,e,e,13,B.a_,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),B.I,e,e),e,B.aE,new A.u(n,e,e,new A.aC(k,k,k,k),j,e,B.k),A8.e4,e,e,new A.z("aba-assinatura-"+l,t),e,A4.a_z,e,e),e,!0,e,e,e,e,e,e,e,e,e,e,e,new D.db4(r,f),e,e,e,e,e,e,e)
u.push(new A.aO(1,B.Q,new A.le(new A.t9(e,e,e,e,e,p,!0,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.a8,e,e,e,e),!1,!1,e,!1,!1,r,e),e))}a7=A.a([a7,B.bn,A.t(e,A.M(u,B.j,e,B.d,B.e,0,e,e),B.h,e,e,new A.u(B.x,e,w,a9,e,e,B.k),e,e,e,e,B.f5,e,e,e),B.L],v)
a9=f.d
if(a9==="beneficios")for(m=0;m<8;++m){a9=C.c5n[m]
h=a9.b
w=new A.ap(13,13)
g=new A.as(C.qr,1,B.C,-1)
a7.push(new A.B(B.cf,new D.fQ(new A.aV(B.F,B.d,B.e,B.n,e,B.i,e,0,A.a([A.t(e,A.ak(a9.a,C.lX,e,e,e,20),B.h,e,e,new A.u(C.xn,e,new A.br(g,g,g,g),new A.aC(w,w,w,w),e,e,B.k),e,42,new A.z("beneficio-assinatura-icone-"+h,t),e,e,e,e,42),B.W,new A.aO(1,B.Q,A.x(A.a([A.d(h,e,e,e,e,e,C.avO,e,e,e),B.ad,A.d(a9.c,e,e,e,e,e,B.bA,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),e),B.P,C.buq],v),e),B.af,e),e))}else if(a9==="historico")if(b1){a9=f.a.d
w=a9.c
u=w===E.hH
if(u)w=a3
else w=w===E.lq?"Teste de 3 dias":"Plano concedido pela equipe"
w=A.d(w,e,e,e,e,e,K.wm,e,e,e)
a7.push(new D.fQ(A.x(A.a([C.bwC,B.N,w,B.ad,A.d(u?"Sem renova\xe7\xe3o e sem hist\xf3rico de cobran\xe7as.":"Iniciado em "+f.v9(a9.f)+", sem hist\xf3rico de cobran\xe7as.",e,e,e,e,e,B.bA,B.I,e,e)],v),B.j,e,B.d,B.e,0,B.i),B.an,e))}else if(f.f)a7.push(C.dfJ)
else{a9=f.e
if(J.bG(a9==null?E.Fk:a9))a7.push(C.deY)
else{a9=f.e
a9.toString
a9=J.aj(a9)
while(a9.t()){w=a9.gC(a9)
u=A.d(w.gaq(),e,e,e,e,e,C.e_l,e,e,e)
t=w.b
s=t!=="SUBSCRIPTION_STATE_ACTIVE"
r=!s||t===a4||t==="active"||t==="ACTIVE"?B.o.j(0.2):B.aY
q=new A.ap(999,999)
p=w.gb0Y()
t=!s||t===a4||t==="active"||t==="ACTIVE"?B.o:B.a2
a7.push(new A.B(B.cf,new D.fQ(A.x(A.a([new A.aV(B.F,B.d,B.e,B.j,e,B.i,e,0,A.a([new A.aO(1,B.Q,u,e),A.t(e,A.d(p.toUpperCase(),e,e,e,e,e,new A.o(!0,t,e,e,e,e,10,B.E,e,0.6,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e),B.h,e,e,new A.u(r,e,e,new A.aC(q,q,q,q),e,e,B.k),e,e,e,e,Z.f6,e,e,e)],v),e),B.ad,A.d("Expira em: "+f.v9(w.c),e,e,e,e,e,B.dC,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),B.af,e),e))}}}else{a9=f.a.d.c
if(a9===E.ib)a9="Concedido pela equipe"
else if(a9===E.hH)a9=a3
else if(a9===E.lq)a9="Teste gratuito"
else switch(a9.a){case 0:a9=a0
break
case 1:a9=d
break
case 2:a9="Cart\xe3o / PIX"
break
default:a9="Conta Estudos Jur\xeddicos"
break}w=b1?"Cobran\xe7a":"Pr\xf3xima cobran\xe7a"
u=b1?"N\xe3o se aplica":f.gaH8()+" em "+f.v9(f.a.d.e)
t=f.v9(f.a.d.f)
s=f.a.d
s=s.c===E.hH?"Sem renova\xe7\xe3o":f.v9(s.e)
s=A.a([new D.fQ(A.x(A.a([new D.SF(C.NR,"M\xe9todo",a9,!1,e),new D.SF(Ar.NL,w,u,!1,e),new D.SF(B.jF,"In\xedcio",t,!1,e),new D.SF(B.jF,"Renova\xe7\xe3o",s,!0,e)],v),B.j,e,B.d,B.e,0,B.i),B.af,e)],v)
if(b0)B.c.v(s,A.a([B.y,M.d1(W.Eh,e,C.ejw,f.gauL(),A.bU(B.aY,e,e,e,e,e,e,I.jL,e,e,new A.bf(A.r(12),B.z),e,e,e))],v))
if(f.a.d.gapH()){a9=B.cK.j(0.4)
a9=A.hw(e,e,e,e,e,e,e,e,e,B.cK,e,I.jL,e,e,new A.bf(A.r(12),B.z),new A.as(a9,1,B.C,-1),e,e,e,e)
B.c.v(s,A.a([B.y,A.fy(A.d(b0?a1:a2,e,e,e,e,e,e,e,e,e),e,f.gZF(),a9)],v))}B.c.v(a7,s)}a7.push(B.jp)
a7.push(C.aQu)
a7.push(B.y)
for(m=0;m<3;++m){a9=C.cJl[m]
w=A.d(a9.a,e,e,e,e,e,B.dB,e,e,e)
a7.push(new A.B(B.cf,new D.fQ(U.avf(A.a([new A.bZ(B.ab,e,e,A.d(a9.b,e,e,e,e,e,K.I7,e,e,e),e)],v),B.fC,C.lX,e,C.lX,e,e,e,B.X,w),B.a0h,e),e))}a7.push(B.L)
a7.push(A.M(A.a([C.bvG,B.P,new A.bP(1,B.ao,A.d("Sua assinatura \xe9 gerenciada com seguran\xe7a "+(b0?"pela "+F.az_(f.a.d.c):"pelo Asaas"),e,e,e,e,e,B.bA,B.I,e,e),e)],v),B.j,e,B.ap,B.e,0,e,e))
return A.by(e,B.M,A.x(A.a([C.fii,A.a0(A.bo(!0,e,a7,e,e,C.y1,e,e,B.A,!1),1)],v),B.j,e,B.d,B.e,0,B.i),e,e,e)}}
D.RP.prototype={
A(d){var w=null,v=A.r(999),u=A.ah(C.qr,1)
return A.t(w,A.M(A.a([A.ak(this.c,C.lX,w,w,w,12),B.bD,A.d(this.d.toUpperCase(),w,w,w,w,w,C.e6o,w,w,w)],x.p),B.j,w,B.d,B.H,0,w,w),B.h,w,w,new A.u(C.xn,w,u,v,w,w,B.k),w,w,w,w,B.fD,w,w,w)}}
D.SF.prototype={
A(d){var w=this,v=null,u=w.f?0:12,t=A.r(8),s=A.ah(C.qr,1),r=x.p
return new A.B(new A.O(0,0,0,u),A.M(A.a([A.t(v,A.ak(w.c,C.lX,v,v,v,16),B.h,v,v,new A.u(C.xn,v,s,t,v,v,B.k),v,32,v,v,v,v,v,32),B.W,A.a0(A.x(A.a([A.d(w.d.toUpperCase(),v,v,v,v,v,C.e3E,v,v,v),A.d(w.e,v,v,v,v,v,B.dB,v,v,v)],r),B.n,v,B.d,B.e,0,B.i),1)],r),B.j,v,B.d,B.e,0,v,v),v)}}
D.Si.prototype={
K(){return new D.ahe()}}
D.ahe.prototype={
a2(){this.a7()
var w=this.a
w.c.a6S(w.d,w.e).b2(new D.c9U(this),x.b).bZ(new D.c9V())},
qe(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$qe=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.e){w=1
break}l=r.a.d.c
w=l===E.GC||l===E.ry?3:4
break
case 3:r.l(new D.c9K(r))
q=r.a.d.c===E.ry?A.d3(y.d,0,null):A.d3(y.a,0,null)
p=!1
t=6
w=9
return A.b(A.iD(q,B.dZ,null),$async$qe)
case 9:p=e
t=2
w=8
break
case 6:t=5
j=s.pop()
o=A.a2(j)
n=A.am(j)
w=8
break
case 5:w=2
break
case 8:l=r.c
if(l==null){w=1
break}if(p)A.ad(l,!1).aG(!1)
else{r.l(new D.c9L(r))
l=r.c
l.toString
D.jY(l,"N\xe3o consegui abrir a loja para cancelar.")}w=1
break
case 4:r.l(new D.c9M(r))
t=11
l=r.a
w=14
return A.b(l.c.a5v(l.d),$async$qe)
case 14:l=r.c
if(l!=null)A.ad(l,!1).aG(!0)
t=2
w=13
break
case 11:t=10
i=s.pop()
m=A.a2(i)
if(r.c!=null){r.l(new D.c9N(r))
l=r.c
l.toString
D.jY(l,B.b.cI(J.a3(m),"Bad state: ",""))}w=13
break
case 10:w=2
break
case 13:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$qe,v)},
a1P(d,e,f){var w=null,v=B.aY.j(0.5),u=A.r(12)
return A.a0(A.t(w,A.x(A.a([A.ak(d,B.f,w,w,w,20),B.ak,A.d(""+e,w,w,w,w,w,C.Um,w,w,w),A.d(f,w,w,w,w,w,B.dC,B.I,w,w)],x.p),B.j,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(v,w,w,u,w,w,B.k),w,w,w,w,B.bg,w,w,w),1)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.f,m=A.ac(d,B.ft,x.w).w
if(!p.d){w=A.aS(A.t(o,o,B.h,o,o,new A.u(B.a2.j(0.4),o,o,A.r(999),o,o,B.k),o,6,o,o,o,o,o,44),o,o,o)
v=A.r(16)
u=A.ah(B.a6,1)
t=n==null
s=x.p
v=A.t(o,A.x(A.a([C.ebP,B.N,A.d(t?"\u2026":""+n.a,o,o,o,o,o,C.e4u,o,o,o),C.edS],s),B.j,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(B.x,o,u,v,o,o,B.k),o,o,o,o,B.an,o,o,1/0)
u=t?o:n.b
u=p.a1P(B.aO,u==null?0:u,"Artigos consultados")
r=t?o:n.c
u=A.M(A.a([u,B.P,p.a1P(B.fG,r==null?0:r,"Recursos acessados")],s),B.j,o,B.d,B.e,0,o,o)
r=t?o:n.d
r=p.a1P(B.dN,r==null?0:r,"Anota\xe7\xf5es criadas")
t=t?o:n.f
w=A.x(A.a([w,B.aK,v,B.L,u,B.N,A.M(A.a([r,B.P,p.a1P(B.c8,t==null?0:t,"Favoritos salvos")],s),B.j,o,B.d,B.e,0,o,o),B.aK,C.eeB,B.aK,A.ct(C.egr,o,new D.c9Q(d),A.bU(B.f,o,o,o,o,B.B,o,G.ic,o,o,new A.bf(A.r(12),B.z),o,o,o)),B.N,A.dw(C.elK,o,o,o,new D.c9R(p),o,A.i2(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,I.jL,o,o,o,o,o,o,o,o,o,o))],s),B.n,o,B.d,B.H,0,B.i)}else{w=x.p
v=A.a([A.aS(A.t(o,o,B.h,o,o,new A.u(B.a2.j(0.4),o,o,A.r(999),o,o,B.k),o,6,o,o,o,o,o,44),o,o,o),B.aK,C.ecG,B.N,C.eh7,B.L,C.ee6,B.N],w)
for(q=0;q<6;++q)v.push(new A.B(R.kd,new A.aV(B.F,B.d,B.e,B.j,o,B.i,o,0,A.a([Ac.Os,B.P,new A.aO(1,B.Q,A.d(C.cRB[q],o,o,o,o,o,o,o,o,o),o)],w),o),o))
v.push(B.y)
v.push(C.ebh)
v.push(B.aK)
w=p.e?o:p.gZF()
u=B.f_.j(0.5)
u=A.hw(o,o,o,o,o,o,o,o,o,B.f_,o,G.ic,o,o,new A.bf(A.r(12),B.z),new A.as(u,1,B.C,-1),o,o,o,o)
v.push(A.fy(p.e?C.dPj:C.ecZ,o,w,u))
v.push(B.N)
w=p.e?o:new D.c9S(p)
v.push(A.dw(B.nT,o,o,o,w,o,A.i2(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,I.jL,o,o,o,o,o,o,o,o,o,o)))
v=A.x(v,B.n,o,B.d,B.H,0,B.i)
w=v}return A.cg(!0,new A.B(new A.O(20,12,20,20+m.f.d),A.dE(w,o,B.D,o,o,o,o,!1,B.A),o),B.X,!0)}}
D.a67.prototype={
K(){return new D.aI4(null,null)}}
D.aI4.prototype={
p(){var w=this.d
if(w!=null)w.p()
this.b5r()},
A(d){var w,v=this,u=null,t=!(A.ma(d).a&&!A.ac(d,B.aB,x.w).w.ax),s=v.d
if(s==null)s=v.d=A.cs(u,Ai.it,u,1,u,v)
if(t)s.sB(0,1)
else{w=s.r
if(!(w!=null&&w.a!=null)){w=s.x
w===$&&A.f()
w=w===0}else w=!1
if(w)s.ce(0)}v.a.toString
return new A.ab(159.6,113.4,A.dn(s,new D.bZr(v,s,t),u,u),C.fbw)}}
D.aI3.prototype={
aK(d,e){var w,v,u,t,s,r,q,p,o
$.aG()
w=A.b3()
for(v=e.a,u=this.b,t=e.b,s=d.c,r=0;r<26;++r){q=B.m.a4(r*37,100)
p=B.m.a4(r,7)/14
o=B.l.U((u-p)/(1-p),0,1)
w.r=C.cRw[B.m.a4(r,5)].j((1-o)*0.95).gB(0)
J.bI(s.save())
s.translate(v*(0.06+0.88*(q/100)),t*(0.05+0.85*o))
s.rotate((o*4+r)*180/3.141592653589793,0,0)
d.dj(A.er(B.O,4,7),w)
s.restore()}},
cK(d){return d.b!==this.b}}
D.aov.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcW())
w.au$=null
w.a5()},
bf(){this.bU()
this.bT()
this.cX()}}
var z=a.updateTypes(["a9<~>()","c(c)","~()","~(p)","QM(D)","hV(D)","Si(D)","bF(NV)"])
D.dFp.prototype={
$1(d){var w,v,u,t,s
for(w=this.a,v=d+1,u=0,t=0;t<d;++t)u+=A.eW(w[t],null,null)*(v-t)
s=B.m.a4(u*10,11)
return s===10?0:s},
$S:57}
D.bI3.prototype={
$1(d){var w=d==null?null:B.b.q(J.a3(d))
if(w==null)w=""
return w.length===0?null:w},
$S:333}
D.cUm.prototype={
$0(){return this.a.at=!0},
$S:0}
D.cUn.prototype={
$0(){return this.a.at=!1},
$S:0}
D.cUk.prototype={
$0(){var w=this.a
w.ay=!0
w.ch=!1},
$S:0}
D.cUl.prototype={
$0(){return this.a.ch=!0},
$S:0}
D.cUi.prototype={
$1(d){var w,v=this.a
if(v.c==null||v.ay||v.ch)return
w=this.b.aam(v.rE())
if(w==null)return
if(w.a<=0){v.l(new D.cUg(v))
v.Pv()
return}v.l(new D.cUh(v,w))},
$S:37}
D.cUg.prototype={
$0(){return this.a.fx=B.a1},
$S:0}
D.cUh.prototype={
$0(){return this.a.fx=this.b},
$S:0}
D.cUj.prototype={
$1(d){var w,v,u,t=this.a
if(t.dy||t.ay||t.ch)return
w=this.b
v=t.rE()
u=w.e
if(u!=null&&!u.j6(v)){t.Pv()
return}t.H7(w)},
$S:37}
D.cUd.prototype={
$0(){return this.a.at=!0},
$S:0}
D.cUe.prototype={
$0(){var w,v,u,t=this.b,s=t.cx=this.c
t.fy=this.a.a
w=t.ay=!1
v=t.rE()
u=s.e
t.ch=u!=null?!u.j6(v):w
t.fx=s.aam(t.rE())},
$S:0}
D.cUf.prototype={
$0(){return this.a.at=!1},
$S:0}
D.cU8.prototype={
$0(){return this.a.CW=!0},
$S:0}
D.cU9.prototype={
$0(){return this.a.CW=!1},
$S:0}
D.cUb.prototype={
$0(){return this.a.ax=!0},
$S:0}
D.cUc.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new D.cUa(w))},
$S:0}
D.cUa.prototype={
$0(){return this.a.ax=!1},
$S:0}
D.cU7.prototype={
$1(d){var w=this.a?d.toUpperCase():d,v=this.b
if(v!=null)w=v.$1(w)
if(w!==d)this.c.co(0,new A.em(w,A.tf(B.au,w.length),B.cr))},
$S:2}
D.cU3.prototype={
$1(d){var w=A.V("\\D",!0,!1,!1,!1)
return A.a7(d,w,"")},
$S:7}
D.cU4.prototype={
$1(d){var w=this.a
return w.l(new D.cU2(w,d))},
$S:278}
D.cU2.prototype={
$0(){var w=this.b
if(w==null)w=1
return this.a.as=w},
$S:0}
D.cU5.prototype={
$0(){var w=this.a.c
w.toString
A.ad(w,!1).aG(!0)
return null},
$S:0}
D.cU6.prototype={
$3(d,e,f){return C.dOO},
$S:59}
D.b4L.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
D.dfG.prototype={
$0(){var w=this.a
w.f=this.b
w.r=this.c
w.y=w.w=!1},
$S:0}
D.dfH.prototype={
$0(){var w=this.a
w.w=!1
w.y=!0},
$S:0}
D.dfA.prototype={
$0(){return this.a.e=this.b.a},
$S:0}
D.dfB.prototype={
$0(){return this.a.x=!0},
$S:0}
D.dfC.prototype={
$1(d){this.a.a.toString
return new D.QM(this.b,this.c.b,null,null)},
$S:z+4}
D.dfD.prototype={
$0(){return this.a.x=!1},
$S:0}
D.dfF.prototype={
$1(d){var w=null,v=A.r(24),u=A.t(w,C.bwq,B.h,w,w,new A.u(B.o.j(0.15),w,w,w,w,w,B.ag),w,72,w,w,w,w,w,72),t=this.b
return A5.ny(w,B.x,A.x(A.a([u,B.L,C.eoc,B.N,A.d(this.a?"Plano ativo: "+t:"Pagamento recebido: "+t+". A ativa\xe7\xe3o pode levar alguns instantes para aparecer na conta.",w,w,w,w,w,B.bN,B.I,w,w),B.aK,A.ct(C.epn,w,new D.dfE(d),A.bU(B.o,w,w,w,w,w,w,G.ic,w,w,new A.bf(A.r(12),B.z),w,w,w))],x.p),B.j,w,B.d,B.H,0,B.i),w,new A.bf(v,B.z),w)},
$S:z+5}
D.dfE.prototype={
$0(){A.ad(this.a,!1).aG(null)
return null},
$S:0}
D.dfM.prototype={
$2(d,e){return B.W},
$S:11}
D.dfL.prototype={
$2(d,e){var w,v=C.caM[e],u=x.w
u=A.ac(d,B.Y,u).w.a.a*0.85>420?420:A.ac(d,B.Y,u).w.a.a*0.85
w=this.a
return new A.ab(u,null,new D.aHD(v,w.e===v.a,w.x,new D.dfJ(w,v),new D.dfK(w,v),null),null)},
$S:11}
D.dfJ.prototype={
$0(){var w=this.a
return w.l(new D.dfI(w,this.b))},
$S:0}
D.dfI.prototype={
$0(){return this.a.e=this.b.a},
$S:0}
D.dfK.prototype={
$0(){return this.a.GA(this.b)},
$S:0}
D.bXp.prototype={
$0(){return A.dv(this.a)},
$S:0}
D.db_.prototype={
$0(){return this.a.f=!0},
$S:0}
D.db0.prototype={
$0(){return this.a.e=this.b},
$S:0}
D.db1.prototype={
$0(){return this.a.e=E.Fk},
$S:0}
D.db2.prototype={
$0(){return this.a.f=!1},
$S:0}
D.daZ.prototype={
$1(d){var w=this.a.a
return new D.Si(w.c,w.d,w.e,null)},
$S:z+6}
D.db4.prototype={
$0(){var w=this.b,v=this.a
w.l(new D.db3(v,w))
if(v.a==="historico")w.a_i()},
$S:0}
D.db3.prototype={
$0(){return this.b.d=this.a.a},
$S:0}
D.c9U.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.c9T(w,d))},
$S:z+7}
D.c9T.prototype={
$0(){return this.a.f=this.b},
$S:0}
D.c9V.prototype={
$1(d){},
$S:34}
D.c9K.prototype={
$0(){return this.a.e=!0},
$S:0}
D.c9L.prototype={
$0(){return this.a.e=!1},
$S:0}
D.c9M.prototype={
$0(){return this.a.e=!0},
$S:0}
D.c9N.prototype={
$0(){return this.a.e=!1},
$S:0}
D.c9Q.prototype={
$0(){A.ad(this.a,!1).aG(!1)
return null},
$S:0}
D.c9R.prototype={
$0(){var w=this.a
return w.l(new D.c9P(w))},
$S:0}
D.c9P.prototype={
$0(){return this.a.d=!0},
$S:0}
D.c9S.prototype={
$0(){var w=this.a
return w.l(new D.c9O(w))},
$S:0}
D.c9O.prototype={
$0(){return this.a.d=!1},
$S:0}
D.bZr.prototype={
$2(d,e){var w,v,u,t=null,s=this.b.x
s===$&&A.f()
w=this.c
v=w?1:B.Bq.ar(0,B.l.U(s,0,1))
u=A.a([],x.p)
if(!w)u.push(A.cW(0,A.eO(t,t,C.f89,new D.aI3(s,t),B.aZ),t,0,0,0))
this.a.a.toString
u.push(A.hR(B.v,A.t(t,A.ak(N.dn,B.f,t,t,t,46.2),B.h,t,t,new A.u(B.am,t,t,t,t,t,B.ag),t,84,t,t,t,t,t,84),t,v,t,t))
return new A.aN(B.v,t,B.a0,B.t,u,t)},
$S:70};(function aliases(){var w=D.apt.prototype
w.b6y=w.p
w=D.aov.prototype
w.b5r=w.p})();(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(D,"eJe","eNi",1)
w(D,"ea2","eNk",1)
w(D,"eJf","eNj",1)
w(D,"eJh","eNm",1)
w(D,"eJg","eNl",1)
var t
v(t=D.am9.prototype,"gaz8","az9",2)
u(t,"gbQt","aLQ",3)
v(t,"gaGi","bF1",2)
v(t,"gbFa","Iy",0)
v(t,"gaBP","C6",0)
v(t,"gaz7","a_e",0)
v(t,"gbkF","a_o",0)
v(D.amM.prototype,"gaex","k6",0)
v(t=D.amA.prototype,"gauL","Ys",0)
v(t,"gba0","Yv",0)
v(t,"gZF","qe",0)
v(D.ahe.prototype,"gZF","qe",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bV,[D.dFp,D.bI3,D.cUi,D.cUj,D.cU7,D.cU3,D.cU4,D.cU6,D.dfC,D.dfF,D.daZ,D.c9U,D.c9V])
v(A.Q,[D.b8q,D.abC,D.bI2,D.Y1])
u(D.NU,A.f6)
u(D.akb,A.iS)
v(A.Y,[D.QM,D.yR,D.adh,D.Si,D.a67])
v(A.a6,[D.apt,D.amM,D.amA,D.ahe,D.aov])
u(D.am9,D.apt)
v(A.ci,[D.cUm,D.cUn,D.cUk,D.cUl,D.cUg,D.cUh,D.cUd,D.cUe,D.cUf,D.cU8,D.cU9,D.cUb,D.cUc,D.cUa,D.cU2,D.cU5,D.b4L,D.dfG,D.dfH,D.dfA,D.dfB,D.dfD,D.dfE,D.dfJ,D.dfI,D.dfK,D.bXp,D.db_,D.db0,D.db1,D.db2,D.db4,D.db3,D.c9T,D.c9K,D.c9L,D.c9M,D.c9N,D.c9Q,D.c9R,D.c9P,D.c9S,D.c9O])
v(A.Z,[D.aRL,D.mt,D.fQ,D.aHD,D.aHe,D.RP,D.SF])
v(A.cI,[D.dfM,D.dfL,D.bZr])
u(D.aI4,D.aov)
u(D.aI3,A.ke)
w(D.apt,A.es)
w(D.aov,A.es)})()
A.bE(b.typeUniverse,JSON.parse('{"QM":{"Y":[],"m":[]},"akb":{"h7":[]},"am9":{"a6":["QM"]},"aRL":{"Z":[],"m":[]},"adh":{"Y":[],"m":[]},"Si":{"Y":[],"m":[]},"mt":{"Z":[],"m":[]},"fQ":{"Z":[],"m":[]},"yR":{"Y":[],"m":[]},"amM":{"a6":["yR"]},"aHD":{"Z":[],"m":[]},"aHe":{"Z":[],"m":[]},"amA":{"a6":["adh"]},"RP":{"Z":[],"m":[]},"SF":{"Z":[],"m":[]},"ahe":{"a6":["Si"]},"a67":{"Y":[],"m":[]},"aI4":{"a6":["a67"]},"aI3":{"b5":[]}}'))
var y={d:"https://apps.apple.com/account/subscriptions",a:"https://play.google.com/store/account/subscriptions"}
var x=(function rtii(){var w=A.J
return{c:w("kK<p>"),A:w("NU"),x:w("a9<~>"),V:w("q<bt>"),W:w("q<E>"),I:w("q<kK<p>>"),L:w("q<+(c,c)>"),s:w("q<c>"),a:w("q<JN>"),B:w("q<cj>"),p:w("q<m>"),P:w("U<c,@>"),f:w("U<@,@>"),w:w("d4"),b:w("bF"),q:w("abC"),N:w("c"),O:w("z<c>"),J:w("fl"),y:w("C"),z:w("@"),S:w("p"),_:w("NU?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.qr=new A.E(1,0.3607843137254902,0.11372549019607843,0.16862745098039217,B.p)
C.aHw=new A.as(C.qr,1,B.C,-1)
C.aOB=new D.mt("Assinatura Premium",V.hh,null,B.o,null,null)
C.eeK=new A.F("Seu plano Premium j\xe1 est\xe1 ativo.",null,B.eJ,null,null,null,null,null,null,null,null)
C.aQf=new A.cU(B.v,null,null,C.eeK,null)
C.elO=new A.F("Este c\xf3digo PIX expirou",null,B.Ud,null,null,null,null,null,null,null,null)
C.aQi=new A.cU(B.v,null,null,C.elO,null)
C.ejC=new A.F("Voc\xea ter\xe1 10 minutos para pagar depois de gerar o c\xf3digo. O Premium s\xf3 libera ap\xf3s a confirma\xe7\xe3o do pagamento.",null,B.bA,B.I,null,null,null,null,null,null,null)
C.aQn=new A.cU(B.v,null,null,C.ejC,null)
C.e5i=new A.o(!0,null,null,"PlusJakartaSans",null,null,18,B.E,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eaP=new A.F("D\xfavidas frequentes",null,C.e5i,null,null,null,null,null,null,null,null)
C.aQu=new A.cU(B.v,null,null,C.eaP,null)
C.b_f=new D.a67(null)
C.aQx=new A.cU(B.v,null,null,C.b_f,null)
C.ehs=new A.F("Pagamento confirmado!",null,B.Ud,null,null,null,null,null,null,null,null)
C.aQR=new A.cU(B.v,null,null,C.ehs,null)
C.efv=new A.F("Use o c\xf3digo copia e cola abaixo para pagar.",null,B.eJ,B.I,null,null,null,null,null,null,null)
C.aQU=new A.cU(B.v,null,null,C.efv,null)
C.efT=new A.F("O prazo para pagar acabou e ele n\xe3o recebe mais pagamento. Se voc\xea j\xe1 pagou, confira agora. Se n\xe3o pagou, gere um c\xf3digo novo.",null,B.eJ,B.I,null,null,null,null,null,null,null)
C.aRa=new A.cU(B.v,null,null,C.efT,null)
C.xn=new A.E(1,0.16862745098039217,0.06666666666666667,0.09411764705882353,B.p)
C.YT=new A.E(1,0.788235294117647,0.0784313725490196,0.22745098039215686,B.p)
C.lX=new A.E(1,1,0.44313725490196076,0.5529411764705883,B.p)
C.b3h=new A.O(0,24,0,48)
C.b3W=new A.O(12,8,16,4)
C.b4e=new A.O(16,0,16,18)
C.b4l=new A.O(16,10,16,18)
C.y1=new A.O(16,20,16,32)
C.a17=new D.NU(0,"aguardando")
C.a18=new D.NU(1,"confirmado")
C.Dj=new D.NU(2,"expirado")
C.e1Y=new A.o(!0,null,null,"PlusJakartaSans",null,null,22,B.E,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ehz=new A.F("Assinatura",null,C.e1Y,null,null,null,null,null,null,null,null)
C.emz=new A.F("Gerencie seu plano e a renova\xe7\xe3o",null,P.mG,null,null,null,null,null,null,null,null)
C.caf=w([C.ehz,B.aD,C.emz],x.p)
C.aYy=new A.eb(B.A,B.d,B.e,B.n,null,B.i,null,0,C.caf,null)
C.b7W=new A.aO(1,B.Q,C.aYy,null)
C.NR=new A.ag(61327,"MaterialIcons",!1)
C.bpj=new A.ag(62537,"MaterialIcons",!1)
C.aU6=new A.E(1,0.8784313725490196,0.6352941176470588,0.23529411764705882,B.p)
C.bq2=new A.a4(C.bpj,64,C.aU6,null,null,null)
C.bqr=new A.a4(V.hh,26,C.lX,null,null,null)
C.brG=new A.a4(T.a2s,16,null,null,null,null)
C.brS=new A.a4(B.d1,19,B.bv,null,null,null)
C.bsH=new A.a4(N.dn,14,B.o,null,null,null)
C.btY=new A.a4(Ao.uT,18,C.lX,null,null,null)
C.buq=new A.a4(B.e5,18,C.lX,null,null,null)
C.buv=new A.a4(B.jF,16,C.lX,null,null,null)
C.bvG=new A.a4(B.ej,16,B.a2,null,null,null)
C.bwq=new A.a4(Ad.uX,36,B.o,null,null,null)
C.bwC=new A.a4(B.dN,32,B.o,null,null,null)
C.bwW=new A.a4(A0.nr,20,B.al,null,null,null)
C.dv5=new A.X("Para quem \xe9 Estudos Jur\xeddicos?","Estudos Jur\xeddicos \xe9 feito para estudantes de Direito, concurseiros e advogados que precisam de agilidade no dia a dia jur\xeddico. Consulte qualquer lei atualizada em segundos, tire d\xfavidas com IA jur\xeddica 24h, gere resumos autom\xe1ticos, ou\xe7a leis inteiras narradas, estude com flashcards e mapas mentais, acompanhe novidades legislativas em tempo real e leve toda a biblioteca no bolso, na faculdade, no trabalho, no f\xf3rum ou revisando para a pr\xf3xima prova.")
C.dy2=new A.X("Posso cancelar quando quiser?","Nos planos mensal e anual, sim. O cancelamento \xe9 feito direto na sua conta, sem burocracia, e voc\xea mant\xe9m o acesso Premium at\xe9 o fim do per\xedodo pago. O vital\xedcio \xe9 pagamento \xfanico, sem renova\xe7\xe3o para cancelar.")
C.dyu=new A.X("O pagamento \xe9 seguro?","O pagamento \xe9 processado pelo Asaas, por PIX ou cart\xe3o, com criptografia SSL. Os dados do cart\xe3o v\xe3o s\xf3 para essa cobran\xe7a e n\xe3o ficam salvos no aplicativo.")
C.dvS=new A.X("Funciona em v\xe1rios dispositivos?","Sim. Sua assinatura sincroniza no App, no Desktop e na Web, estude onde e quando quiser, do mesmo jeito.")
C.c_k=w([C.dv5,C.dy2,C.dyu,C.dvS],x.L)
C.dBx=new A.aH(B.fG,"IA Jur\xeddica Ilimitada","Tire d\xfavidas 24/7 sem limite di\xe1rio.")
C.dBG=new A.aH(B.qY,"Desktop, Web e Mobile","Tudo sincronizado + 20 recursos exclusivos.")
C.dCZ=new A.aH(B.kp,"Quest\xf5es OAB","Corre\xe7\xe3o detalhada por IA em segundos.")
C.dCD=new A.aH(Aq.uQ,"Narra\xe7\xe3o de Leis","Voz humana para ouvir leis inteiras.")
C.dDp=new A.aH(B.e7,"Radar Legislativo","Alertas de PLs e decis\xf5es em tempo real.")
C.dAX=new A.aH(B.qX,"Biblioteca Premium","Ebooks e materiais completos liberados.")
C.dDl=new A.aH(B.ej,"Sem an\xfancios","Zero interrup\xe7\xf5es durante o estudo.")
C.dB9=new A.aH(B.dN,"Suporte priorit\xe1rio","Atendimento r\xe1pido pela equipe Estudos Jur\xeddicos.")
C.c5n=w([C.dBx,C.dBG,C.dCZ,C.dCD,C.dDp,C.dAX,C.dDl,C.dB9],A.J("q<+(ag,c,c)>"))
C.dyV=new A.X("beneficios","Benef\xedcios")
C.dug=new A.X("historico","Hist\xf3rico")
C.dzz=new A.X("pagamento","Pagamento")
C.c5L=w([C.dyV,C.dug,C.dzz],x.L)
C.drz=new D.Y1("mensal","Mensal","R$ 29,90","/m\xeas","Cobrado mensalmente",null)
C.drA=new D.Y1("anual","Anual","R$ 99,90","/ano","Equivalente a R$ 8,33/m\xeas, cobrado anualmente","-72%")
C.drB=new D.Y1("vitalicio","Vital\xedcio","R$ 149,90","","Pagamento \xfanico, sem renova\xe7\xe3o","SEM RENOVA\xc7\xc3O")
C.caM=w([C.drz,C.drA,C.drB],A.J("q<Y1>"))
C.crF=w(["creditCardExpirationDate"],x.s)
C.crG=w(["creditCardName"],x.s)
C.crH=w(["creditCardNumber"],x.s)
C.crI=w(["creditCardSecurityCode"],x.s)
C.dwF=new A.X(B.c0,"Vade Mecum completo, todas as leis em vigor, sempre atualizadas")
C.dwR=new A.X(B.fE,"Horus 24h no WhatsApp, assistente jur\xeddico com todas as fun\xe7\xf5es")
C.dxb=new A.X(B.fG,"IA jur\xeddica ilimitada, tire d\xfavidas, gere pe\xe7as e estude sem parar")
C.dz4=new A.X(B.qX,"Biblioteca profissional com +200 livros e ebooks jur\xeddicos")
C.dAG=new A.X(B.cV,"Narra\xe7\xe3o nativa, ou\xe7a leis inteiras com voz humana")
C.dvB=new A.X(B.bY,"Resumos autom\xe1ticos por IA de leis, artigos e livros")
C.dx9=new A.X(B.dN,"Fun\xe7\xf5es do artigo, explicar, mapa mental, flashcards e mais")
C.dxc=new A.X(B.qY,"Acesso completo no Desktop, Web e App sincronizados")
C.dwf=new A.X(B.ej,"Radar Legislativo em tempo real, nenhuma novidade escapa")
C.dyC=new A.X(B.i0,"Uso profissional liberado, advogados, servidores e concurseiros")
C.dAm=new A.X(Ae.uK,"Sem an\xfancios, suporte priorit\xe1rio e atualiza\xe7\xf5es antecipadas")
C.cvx=w([C.dwF,C.dwR,C.dxb,C.dz4,C.dAG,C.dvB,C.dx9,C.dxc,C.dwf,C.dyC,C.dAm],A.J("q<+(ag,c)>"))
C.cGZ=w(["postalCode"],x.s)
C.dz7=new A.X("Como cancelo minha assinatura?","Em Cancelar renova\xe7\xe3o, no cart\xe3o do plano ou na aba Pagamento, voc\xea cancela a qualquer momento. Nenhuma cobran\xe7a nova \xe9 gerada e voc\xea mant\xe9m acesso Premium at\xe9 o fim do per\xedodo pago.")
C.duH=new A.X("Vou perder minhas anota\xe7\xf5es se cancelar?","N\xe3o. Anota\xe7\xf5es, grifos e hist\xf3rico ficam salvos permanentemente na sua conta.")
C.dzl=new A.X("Quando a pr\xf3xima cobran\xe7a acontece?","Na data de renova\xe7\xe3o exibida acima.")
C.cJl=w([C.dz7,C.duH,C.dzl],x.L)
C.cLG=w(["telephoneNumber"],x.s)
C.cRw=w([B.al,B.o,B.bv,B.co,B.bq],x.W)
C.cRB=w(["IA Jur\xeddica ilimitada 24/7","Quest\xf5es OAB com corre\xe7\xe3o por IA","Narra\xe7\xe3o humana de leis inteiras","Radar Legislativo em tempo real","Biblioteca completa de ebooks","+20 recursos Premium exclusivos"],x.s)
C.d8T={mensal:0,anual:1,vitalicio:2}
C.al_=new A.a1(C.d8T,[29.9,99.9,149.9],A.J("a1<c,T>"))
C.ecS=new A.F("Nenhum registro anterior.",null,B.bN,null,null,null,null,null,null,null,null)
C.aQE=new A.cU(B.v,null,null,C.ecS,null)
C.deY=new A.B(S.l6,C.aQE,null)
C.eec=new A.F("Carregando\u2026",null,B.bN,null,null,null,null,null,null,null,null)
C.aQk=new A.cU(B.v,null,null,C.eec,null)
C.dfJ=new A.B(S.l6,C.aQk,null)
C.epm=new A.F("Escolha o plano ideal e aprove sem barreiras.",null,B.eJ,B.I,null,null,null,null,null,null,null)
C.dfK=new A.B(B.ch,C.epm,null)
C.dgk=new A.B(B.ch,Aw.OD,null)
C.axf=new A.o(!0,null,null,"PlusJakartaSans",null,null,14,B.E,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ekZ=new A.F("PERGUNTAS FREQUENTES",null,C.axf,null,null,null,null,null,null,null,null)
C.c8e=w([Ax.a3x,B.P,C.ekZ],x.p)
C.dIn=new A.aV(B.F,B.d,B.e,B.j,null,B.i,null,0,C.c8e,null)
C.dgu=new A.B(Af.xU,C.dIn,null)
C.edR=new A.F("TUDO QUE VOC\xca DESBLOQUEIA",null,C.axf,null,null,null,null,null,null,null,null)
C.ccO=w([K.a3Y,B.P,C.edR],x.p)
C.dHP=new A.aV(B.F,B.d,B.e,B.j,null,B.i,null,0,C.ccO,null)
C.eeQ=new A.F("Processando\u2026",null,null,null,null,null,null,null,null,null,null)
C.cHH=w([B.lv,B.P,C.eeQ],x.p)
C.dHR=new A.aV(B.F,B.ap,B.e,B.j,null,B.i,null,0,C.cHH,null)
C.ebn=new A.F("Processando...",null,null,null,null,null,null,null,null,null,null)
C.c0t=w([B.lv,B.P,C.ebn],x.p)
C.dHY=new A.aV(B.F,B.ap,B.e,B.j,null,B.i,null,0,C.c0t,null)
C.ebY=new A.F("Gerando PIX...",null,null,null,null,null,null,null,null,null,null)
C.chF=w([B.lv,B.P,C.ebY],x.p)
C.dI5=new A.aV(B.F,B.ap,B.e,B.j,null,B.i,null,0,C.chF,null)
C.bv_=new A.a4(B.oM,14,B.a2,null,null,null)
C.enW=new A.F("Criptografia SSL, processado por Asaas",null,B.bA,B.I,null,null,null,null,null,null,null)
C.baj=new A.bP(1,B.ao,C.enW,null)
C.czT=w([C.bv_,B.aS,C.baj],x.p)
C.dIc=new A.aV(B.F,B.ap,B.e,B.j,null,B.i,null,0,C.czT,null)
C.Tq=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,18,B.a9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dOF=new A.ab(12,12,Al.BF,null)
C.eke=new A.F("Aguardando confirma\xe7\xe3o do pagamento. O Premium s\xf3 libera depois que ele confirmar.",null,B.bA,B.I,null,null,null,null,null,null,null)
C.bal=new A.bP(1,B.ao,C.eke,null)
C.c8Y=w([C.dOF,B.P,C.bal],x.p)
C.dIr=new A.aV(B.F,B.ap,B.e,B.j,null,B.i,null,0,C.c8Y,null)
C.br9=new A.a4(B.i0,12,B.o,null,null,null)
C.e_9=new A.o(!0,B.a2,null,null,null,null,11,B.E,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.enE=new A.F("USO PROFISSIONAL",null,C.e_9,null,null,null,null,null,null,null,null)
C.cxw=w([C.br9,B.aS,C.enE],x.p)
C.dIB=new A.aV(B.F,B.d,B.H,B.j,null,B.i,null,0,C.cxw,null)
C.enN=new A.F("4.9 \xb7 Nota m\xe1xima na Play Store",null,B.bA,null,null,null,null,null,null,null,null)
C.chw=w([H.r1,H.r1,H.r1,H.r1,H.r1,B.P,C.enN],x.p)
C.dIW=new A.aV(B.F,B.ap,B.e,B.j,null,B.i,null,0,C.chw,null)
C.d7p={OVERDUE:0,EXPIRED:1,CANCELLED:2,CANCELED:3,DELETED:4,REFUNDED:5,CHARGEBACK_REQUESTED:6,CHARGEBACK_DISPUTE:7}
C.dLZ=new A.c6(C.d7p,8,A.J("c6<c>"))
C.bnE=new A.ag(58614,"MaterialIcons",!1)
C.bv5=new A.a4(C.bnE,96,B.B,null,null,null)
C.dOO=new A.ab(208,208,C.bv5,null)
C.aRu=new A.hK(2,null,null,null,null,B.f_,null,null,null,null)
C.dPj=new A.ab(18,18,C.aRu,null)
C.bvT=new A.a4(C.NR,16,null,null,null,null)
C.dRk=new L.JN("Cart\xe3o",C.bvT,null)
C.bpS=new A.ag(984645,"MaterialIcons",!1)
C.by4=new A.a4(C.bpS,16,null,null,null,null)
C.dRl=new L.JN("PIX",C.by4,null)
C.auS=new D.yR(null,null)
C.dSM=new A.a_8(2,"characters")
C.dV2=new A.o(!0,null,null,"PlusJakartaSans",null,null,30,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dX0=new A.o(!0,B.eg,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dXf=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,24,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.avO=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,14,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dZ6=new A.o(!0,null,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dZi=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,21,B.E,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e_l=new A.o(!0,null,null,"PlusJakartaSans",null,null,14,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e3E=new A.o(!0,B.a2,null,null,null,null,11,null,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e4u=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,40,B.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e6o=new A.o(!0,B.f,null,null,null,null,10,B.E,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e6t=new A.o(!0,B.o,null,"PlusJakartaSans",null,null,15,B.K,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.Um=new A.o(!0,null,null,"PlusJakartaSans",null,null,18,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eb5=new A.F("Parcelas",null,B.bA,null,null,null,null,null,null,null,null)
C.eb8=new A.F("Falha na cobran\xe7a",null,A1.hJ,null,null,null,null,null,null,null,null)
C.ebh=new A.F("Suas anota\xe7\xf5es, grifos, favoritos e hist\xf3rico ficam salvos permanentemente na sua conta, mesmo ap\xf3s o cancelamento.",null,A_.Im,null,null,null,null,null,null,null,null)
C.e6y=new A.o(!0,B.a2,null,null,null,null,13,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebP=new A.F("Sua jornada no Estudos Jur\xeddicos",null,C.e6y,null,null,null,null,null,null,null,null)
C.ecG=new A.F("Cancelar a renova\xe7\xe3o?",null,T.Tr,null,null,null,null,null,null,null,null)
C.ecZ=new A.F("Sim, cancelar renova\xe7\xe3o",null,null,null,null,null,null,null,null,null,null)
C.ed4=new A.F("J\xe1 paguei, conferir agora",null,null,null,null,null,null,null,null,null,null)
C.axL=new A.F("Ver planos",null,null,null,null,null,null,null,null,null,null)
C.edP=new A.F("Suporte",null,null,null,null,null,null,null,null,null,null)
C.edS=new A.F("dias evoluindo com Premium",null,P.mG,null,null,null,null,null,null,null,null)
C.ee6=new A.F("Depois do per\xedodo pago, voc\xea perde:",null,B.iQ,null,null,null,null,null,null,null,null)
C.e42=new A.o(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eeB=new A.F("Ao cancelar a renova\xe7\xe3o, nenhuma cobran\xe7a nova ser\xe1 gerada. Seu Premium continua at\xe9 o fim do per\xedodo j\xe1 pago e depois volta ao plano gratuito.",null,C.e42,null,null,null,null,null,null,null,null)
C.egr=new A.F("Continuar com Premium",null,null,null,null,null,null,null,null,null,null)
C.eh7=new A.F("Nenhuma cobran\xe7a nova ser\xe1 gerada. Voc\xea mant\xe9m o Premium at\xe9 o fim do per\xedodo j\xe1 pago e depois volta ao plano gratuito.",null,K.I7,null,null,null,null,null,null,null,null)
C.ehT=new A.F("Voltar ao app",null,null,null,null,null,null,null,null,null,null)
C.ejw=new A.F("Alterar forma de pagamento",null,null,null,null,null,null,null,null,null,null)
C.elK=new A.F("Ainda quero cancelar a renova\xe7\xe3o",null,null,null,null,null,null,null,null,null,null)
C.e_I=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,26,B.K,null,-0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.enJ=new A.F("ESTUDE SEM LIMITES",null,C.e_I,null,null,null,null,null,null,null,null)
C.e1W=new A.o(!0,null,null,"PlusJakartaSans",null,null,22,B.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eoc=new A.F("Voc\xea agora tem Estudos Jur\xeddicos Premium.",null,C.e1W,B.I,null,null,null,null,null,null,null)
C.epn=new A.F("Come\xe7ar a estudar",null,null,null,null,null,null,null,null,null,null)
C.f89=new A.z("confirmacao-confetes",x.O)
C.fbw=new A.z("confirmacao-check-confetes",x.O)
C.fcl=new A.z("suporte-assinatura",x.O)
C.fej=new A.z("aviso-empilhado-estudos",x.O)
C.fii=new D.aHe(null)
C.fj9=new D.RP(A3.ld,"Teste de 3 dias",null)
C.bn9=new A.ag(57470,"MaterialIcons",!1)
C.fja=new D.RP(C.bn9,"Vital\xedcio",null)
C.fjb=new D.RP(B.dN,"Concedido",null)
C.aAt=new D.aRL(null)})()};
(a=>{a["MXfQQB1yYLeGZnz9BbL5M75ApNE="]=a.current})($__dart_deferred_initializers__);