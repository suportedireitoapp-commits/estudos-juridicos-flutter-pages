((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,W,X,Y,Z,A_,A0,A1,A2,A3,O,G,A4,P,A5,A6,A7,L,Q,H,A8,A9,Aa,K,R,Ab,Ac,Ad,S,Ae,Af,Ag,Ah,Ai,Aj,Ak,T,Al,Am,An,Ao,Ap,Aq,Ar,As,M,At,Au,Av,Aw,N,U,Ax,C={
ePv(d){var w,v,u=A.S("\\D",!0,!1,!1,!1),t=A.a6(d,u,""),s=t.length>16?B.b.Z(t,0,16):t,r=A.a([],x.s)
for(u=s.length,w=0;w<u;w=v){v=w+4
r.push(B.b.Z(s,w,v>u?u:v))}return B.c.a3(r," ")},
ePx(d){var w=A.S("\\D",!0,!1,!1,!1),v=A.a6(d,w,""),u=v.length>11?B.b.Z(v,0,11):v
w=u.length
if(w<=3)return u
if(w<=6)return B.b.Z(u,0,3)+"."+B.b.aA(u,3)
if(w<=9)return B.b.Z(u,0,3)+"."+B.b.Z(u,3,6)+"."+B.b.aA(u,6)
return B.b.Z(u,0,3)+"."+B.b.Z(u,3,6)+"."+B.b.Z(u,6,9)+"-"+B.b.aA(u,9)},
ePw(d){var w=A.S("\\D",!0,!1,!1,!1),v=A.a6(d,w,""),u=v.length>8?B.b.Z(v,0,8):v
if(u.length<=5)return u
return B.b.Z(u,0,5)+"-"+B.b.aA(u,5)},
ePz(d){var w=A.S("\\D",!0,!1,!1,!1),v=A.a6(d,w,""),u=v.length>4?B.b.Z(v,0,4):v
if(u.length<=2)return u
return B.b.Z(u,0,2)+"/"+B.b.aA(u,2)},
ePy(d){var w=A.S("\\D",!0,!1,!1,!1),v=A.a6(d,w,""),u=v.length>11?B.b.Z(v,0,11):v
w=u.length
if(w===0)return""
if(w<=2)return"("+u
if(w<=7)return"("+B.b.Z(u,0,2)+") "+B.b.aA(u,2)
return"("+B.b.Z(u,0,2)+") "+B.b.Z(u,2,7)+"-"+B.b.aA(u,7)},
dIl(d){var w,v,u=d<0?"-":"",t=B.l.aS(Math.abs(d),2).split("."),s=t[0],r=A.a([],x.s)
for(w=s.length;w>0;w=v){v=w-3
B.c.ec(r,0,B.b.Z(s,v<0?0:v,w))}return u+"R$ "+B.c.a3(r,".")+","+t[1]},
ece(d){var w=null,v=A.S("\\D",!0,!1,!1,!1),u=A.a6(d,v,"")
if(u.length!==11)return!1
v=A.S("^(\\d)\\1{10}$",!0,!1,!1,!1)
if(v.b.test(u))return!1
v=new C.dH8(u)
return J.B(v.$1(9),A.eT(u[9],w,w))&&J.B(v.$1(10),A.eT(u[10],w,w))},
eTS(d){var w,v,u=A.S("\\D",!0,!1,!1,!1),t=A.a6(d,u,"")
u=t.length
if((u===12||u===13)&&B.b.O(t,"55"))t=B.b.aA(t,2)
u=t.length
if(u!==10&&u!==11)return!1
w=A.S("^(\\d)\\1+$",!0,!1,!1,!1)
if(w.b.test(t))return!1
v=A.eT(B.b.Z(t,0,2),null,null)
if(v<11||v>99)return!1
return u===11?t[2]==="9":B.b.k("2345",t[2])},
efm(d,e,f,g,h,i,j,k,l){var w,v,u,t=null,s="\\D",r=A.S(s,!0,!1,!1,!1)
r=A.a6(i,r,"").length
if(r<13||r>19)return"Confira o n\xfamero do cart\xe3o."
if(B.b.q(h).length<3)return"Informe o nome como est\xe1 no cart\xe3o."
r=A.S(s,!0,!1,!1,!1)
w=A.a6(l,r,"")
if(w.length!==4)return"Confira a validade do cart\xe3o."
v=A.eT(B.b.Z(w,0,2),t,t)
u=2000+A.eT(B.b.aA(w,2),t,t)
r=!0
if(v>=1)if(v<=12)if(u>=A.cH(d))r=u===A.cH(d)&&v<A.cB(d)
if(r)return"Cart\xe3o vencido ou validade inv\xe1lida."
r=A.S(s,!0,!1,!1,!1)
if(A.a6(g,r,"").length>=3){r=A.S(s,!0,!1,!1,!1)
r=A.a6(g,r,"").length>4}else r=!0
if(r)return"Confira o c\xf3digo de seguran\xe7a do cart\xe3o."
if(!C.ece(f))return"Confira o CPF do titular. Ele precisa ter 11 n\xfameros v\xe1lidos."
if(!C.eTS(k))return"Confira o celular com DDD. Exemplo: (11) 98765-4321."
r=A.S(s,!0,!1,!1,!1)
if(A.a6(e,r,"").length!==8)return"Confira o CEP."
if(B.b.q(j).length===0)return"Informe o n\xfamero do endere\xe7o do titular."
return t},
efn(d){if(!C.ece(d))return"Confira o CPF. Ele precisa ter 11 n\xfameros v\xe1lidos."
return null},
b_S(d){var w=D.akJ.h(0,d)
if(w==null)throw A.y(A.he(d,"planoId","Plano desconhecido"))
return w},
edQ(d){var w,v=J.P(d)
if(J.B(v.h(d,"confirmed"),!0))return!0
v=v.h(d,"status")
w=v==null?null:B.b.q(J.a1(v)).toUpperCase()
return w==="CONFIRMED"||w==="RECEIVED"||w==="PAID"},
eMN(d,e){var w=e.er(6e8)
if(d!=null&&d.on(w))return d
return w},
eMG(d){var w,v,u
if(C.edQ(d)||J.B(J.w(d,"pago"),!0))return D.a0U
w=J.P(d)
v=w.h(d,"status")
if(D.dLb.k(0,v==null?null:B.b.q(J.a1(v)).toUpperCase()))return D.DJ
v=w.h(d,"pixExpirationDate")
if(v==null)v=w.h(d,"expirationDate")
w=v==null?w.h(d,"expiresAt"):v
u=A.e6(A.n(w==null?"":w))
if(u!=null){w=Date.now()
w=!u.hm(new A.aK(w,0,!1))}else w=!1
if(w)return D.DJ
return D.a0T},
eLh(d,e){var w,v,u,t=null,s=(d==null?"":d).split("|")
if(s.length!==2)return t
w=A.b8(s[0],t)
v=B.b.q(s[1])
if(w==null||v.length===0)return t
u=e.cX(new A.aK(A.iu(w,0),0,!1)).a
if(u<0||u>864e8)return t
return v},
dTs(d){return new C.akj(d)},
dH8:function dH8(d){this.a=d},
b8S:function b8S(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
abN:function abN(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
NY:function NY(d,e){this.a=d
this.b=e},
akj:function akj(d){this.a=d},
bIU:function bIU(){},
bIV:function bIV(){},
QT:function QT(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
amh:function amh(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
_.db=_.cy=_.cx=null
_.dy=_.dx=!1
_.fx=_.fr=null
_.fy=0
_.go=$
_.id=l
_.cl$=m
_.au$=n
_.c=_.a=null},
cVl:function cVl(d){this.a=d},
cVm:function cVm(d){this.a=d},
cVj:function cVj(d){this.a=d},
cVk:function cVk(d){this.a=d},
cVi:function cVi(d,e,f){this.a=d
this.b=e
this.c=f},
cVg:function cVg(d){this.a=d},
cVh:function cVh(d,e){this.a=d
this.b=e},
cVd:function cVd(d){this.a=d},
cVe:function cVe(d,e,f){this.a=d
this.b=e
this.c=f},
cVf:function cVf(d){this.a=d},
cV8:function cV8(d){this.a=d},
cV9:function cV9(d){this.a=d},
cVb:function cVb(d){this.a=d},
cVc:function cVc(d){this.a=d},
cVa:function cVa(d){this.a=d},
cV7:function cV7(d,e,f){this.a=d
this.b=e
this.c=f},
cV3:function cV3(){},
cV4:function cV4(d){this.a=d},
cV2:function cV2(d,e){this.a=d
this.b=e},
cV5:function cV5(d){this.a=d},
cV6:function cV6(){},
aRY:function aRY(d){this.a=d},
apC:function apC(){},
jW(d,e){var w,v=null,u=d.a_(x.J).f
u.a7A()
w=A.p(16)
u.aK(A.cI(v,v,v,Ay.XR,B.wi,B.v,v,A.M(A.a([D.bqH,B.ad,A.Z(A.d(e,v,v,v,v,v,B.kX,v,v,v),1)],x.p),B.j,v,B.d,B.e,0,v,v),v,B.a9,10,v,D.fcD,D.b3_,v,v,v,new A.bd(w,B.bn),v,v))},
Ya:function Ya(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.w=i},
mr:function mr(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
b5a:function b5a(d){this.a=d},
fS:function fS(d,e,f){this.c=d
this.d=e
this.a=f},
yQ:function yQ(d,e){this.c=d
this.a=e},
amU:function amU(){var _=this
_.d=$
_.e="anual"
_.r=_.f=null
_.w=!0
_.y=_.x=!1
_.c=_.a=null},
dhb:function dhb(d,e,f){this.a=d
this.b=e
this.c=f},
dhc:function dhc(d){this.a=d},
dh5:function dh5(d,e){this.a=d
this.b=e},
dh6:function dh6(d){this.a=d},
dh7:function dh7(d,e,f){this.a=d
this.b=e
this.c=f},
dh8:function dh8(d){this.a=d},
dha:function dha(d,e){this.a=d
this.b=e},
dh9:function dh9(d){this.a=d},
dhh:function dhh(){},
dhg:function dhg(d){this.a=d},
dhe:function dhe(d,e){this.a=d
this.b=e},
dhd:function dhd(d,e){this.a=d
this.b=e},
dhf:function dhf(d,e){this.a=d
this.b=e},
aHP:function aHP(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aHq:function aHq(d){this.a=d},
bYf:function bYf(d){this.a=d},
adr:function adr(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
amI:function amI(){var _=this
_.d="beneficios"
_.e=null
_.f=!1
_.c=_.a=null},
dcl:function dcl(d){this.a=d},
dcm:function dcm(d,e){this.a=d
this.b=e},
dcn:function dcn(d){this.a=d},
dco:function dco(d){this.a=d},
dck:function dck(d){this.a=d},
dcq:function dcq(d,e){this.a=d
this.b=e},
dcp:function dcp(d,e){this.a=d
this.b=e},
S_:function S_(d,e,f){this.c=d
this.d=e
this.a=f},
SP:function SP(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
St:function St(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahn:function ahn(){var _=this
_.e=_.d=!1
_.c=_.a=_.f=null},
caV:function caV(d){this.a=d},
caU:function caU(d,e){this.a=d
this.b=e},
caW:function caW(){},
caL:function caL(d){this.a=d},
caM:function caM(d){this.a=d},
caN:function caN(d){this.a=d},
caO:function caO(d){this.a=d},
caR:function caR(d){this.a=d},
caS:function caS(d){this.a=d},
caQ:function caQ(d){this.a=d},
caT:function caT(d){this.a=d},
caP:function caP(d){this.a=d},
a6h:function a6h(d){this.a=d},
aIg:function aIg(d,e){var _=this
_.d=null
_.cl$=d
_.au$=e
_.c=_.a=null},
c_i:function c_i(d,e,f){this.a=d
this.b=e
this.c=f},
aIf:function aIf(d,e){this.b=d
this.a=e},
aoE:function aoE(){}},D,F,E,Ay,I,Az,AA,V,AB,AC
J=c[1]
A=c[0]
B=c[2]
W=c[984]
X=c[581]
Y=c[843]
Z=c[241]
A_=c[699]
A0=c[237]
A1=c[543]
A2=c[591]
A3=c[561]
O=c[602]
G=c[540]
A4=c[590]
P=c[510]
A5=c[537]
A6=c[495]
A7=c[350]
L=c[246]
Q=c[166]
H=c[751]
A8=c[649]
A9=c[428]
Aa=c[634]
K=c[650]
R=c[834]
Ab=c[534]
Ac=c[361]
Ad=c[550]
S=c[842]
Ae=c[296]
Af=c[795]
Ag=c[816]
Ah=c[395]
Ai=c[945]
Aj=c[880]
Ak=c[417]
T=c[313]
Al=c[459]
Am=c[449]
An=c[245]
Ao=c[386]
Ap=c[324]
Aq=c[585]
Ar=c[854]
As=c[821]
M=c[339]
At=c[989]
Au=c[306]
Av=c[535]
Aw=c[974]
N=c[477]
U=c[309]
Ax=c[385]
C=a.updateHolder(c[140],C)
D=c[951]
F=c[191]
E=c[592]
Ay=c[869]
I=c[171]
Az=c[215]
AA=c[223]
V=c[304]
AB=c[231]
AC=c[277]
C.b8S.prototype={}
C.abN.prototype={
gaVT(){var w=this.a
w=w==null?null:w.length!==0
return w===!0},
gaqm(){var w=this.b
w=w==null?null:w.length!==0
return w===!0},
aOU(d){var w=this,v=w.f
if(v==null)v=d
return new C.abN(w.a,w.b,w.c,w.d,C.eMN(w.e,v),v)},
aak(d){var w=this.e
return w==null?null:w.cX(d)}}
C.NY.prototype={
R(){return"EstadoPixVacatio."+this.b}}
C.akj.prototype={}
C.bIU.prototype={
Dy(d,e,f){return this.bVL(d,e,f)},
aOG(d,e){return this.Dy(d,e,!1)},
bVL(d,e,f){var w=0,v=A.l(x.N),u,t=this,s,r,q,p,o,n
var $async$Dy=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:n=t.gZO()
if(n==null)s=null
else{n=n.gaL().e.a
n=n==null?null:n.r
n=n==null?null:n.a
s=n}if(s==null)s="sem-login"
w=3
return A.b(A.bj(),$async$Dy)
case 3:r=h
q="checkout_tentativa_v1:"+s+":"+d+":"+e
if(!f){p=C.eLh(A.bg(J.w(r.a,q)),new A.aK(Date.now(),0,!1))
if(p!=null){u=p
w=1
break}}o=d+"-"+e+"-"+1000*Date.now()+"-"+$.dOB().kf(0)
w=4
return A.b(r.aP("String",q,""+Date.now()+"|"+o),$async$Dy)
case 4:u=o
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Dy,v)},
gZO(){var w,v
try{w=$.b_().b
w===$&&A.f()
return w}catch(v){return null}},
HS(d,e){return this.byk(d,e)},
byk(d,a0){var w=0,v=A.l(x.P),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$HS=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:f=r.gZO()
if(f!=null){l=f.gaL().e.a
l=(l==null?null:l.r)==null}else l=!0
if(l)throw A.y(A.aS("Fa\xe7a login para assinar"))
q=null
t=4
l=f.ax
l===$&&A.f()
w=7
return A.b(l.qY(d,a0),$async$HS)
case 7:q=a2
t=2
w=6
break
case 4:t=3
e=s.pop()
l=A.a0(e)
if(l instanceof A.vM){p=l
o=p.b
if(x.f.b(o)){l=J.w(o,"error")
if(l==null)l=J.w(o,"message")
j=l==null?null:J.a1(l)}else j=null
n=j
l=n
m=J.x9(l==null?"":l)
throw A.y(C.dTs(J.cf(m)&&J.aq(m)<=160?m:"Erro ao processar pagamento."))}else throw e
w=6
break
case 3:w=2
break
case 6:i=q.a
l=x.f.b(i)
if(l&&J.w(i,"error")!=null){m=B.b.q(J.a1(J.w(i,"error")))
throw A.y(C.dTs(B.b.gby(m)&&m.length<=160?m:"Erro ao processar pagamento."))}if(q.b>=400)throw A.y(C.dTs("Erro ao processar pagamento."))
h=x.N
g=x.z
u=l?A.bR(i,h,g):A.H(h,g)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$HS,v)},
Lf(d,e,f){return this.c6S(d,e,f)},
c6S(a0,a1,a2){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Lf=A.h(function(a3,a4){if(a3===1){t.push(a4)
w=u}for(;;)switch(w){case 0:e=s.gZO()
if(e==null)e=null
else{e=e.gaL().e.a
e=e==null?null:e.r
e=e==null?null:e.z}r=F.dLl(e==null?a1:e)
n=a0.c.split("/")
e=n.length
q=e!==0?n[0]:""
p=e>1?n[1]:""
C.b_S(a2)
o=null
u=3
e=a0.e
m=a0.f
w=6
return A.b(s.aOG(a2,"cartao"),$async$Lf)
case 6:l=a4
k=a2==="vitalicio"?B.m.U(a0.x,1,12):1
j=a0.b
i=A.a6(a0.a," ","")
h=J.aq(p)===2?"20"+A.n(p):p
g=x.N
w=7
return A.b(s.HS("asaas-checkout",A.a5(["plan",a2,"email",r,"cpfCnpj",e,"phone",m,"idempotencyKey",l,"installmentCount",k,"creditCard",A.a5(["holderName",j,"number",i,"expiryMonth",q,"expiryYear",h,"ccv",a0.d],g,g),"creditCardHolderInfo",A.a5(["name",j,"email",r,"cpfCnpj",e,"postalCode",a0.r,"addressNumber",B.b.q(a0.w),"phone",m],g,g)],g,x.z)),$async$Lf)
case 7:o=a4
u=1
w=5
break
case 3:u=2
d=t.pop()
w=A.a0(d) instanceof C.akj?8:10
break
case 8:w=11
return A.b(s.Dy(a2,"cartao",!0),$async$Lf)
case 11:throw d
w=9
break
case 10:throw d
case 9:w=5
break
case 2:w=1
break
case 5:if(!C.edQ(o))throw A.y(A.aS("Pagamento ainda n\xe3o confirmado. Ele pode estar pendente, confira sua assinatura antes de tentar de novo."))
return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Lf,v)},
M3(d,e,f){return this.aXE(d,e,f)},
aXE(d,e,a0){var w=0,v=A.l(x.q),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$M3=A.h(function(a1,a2){if(a1===1)return A.i(a2,v)
for(;;)switch(w){case 0:C.b_S(a0)
s=t.gZO()
if(s==null)s=null
else{s=s.gaL().e.a
s=s==null?null:s.r
s=s==null?null:s.z}k="asaas-checkout"
j=A
i=a0
h=F.dLl(s==null?e:s)
g=d
f="idempotencyKey"
w=4
return A.b(t.aOG(a0,"pix"),$async$M3)
case 4:w=3
return A.b(t.HS(k,j.a5(["plan",i,"email",h,"cpfCnpj",g,f,a2],x.N,x.z)),$async$M3)
case 3:r=a2
s=new C.bIV()
q=J.P(r)
p=s.$1(q.h(r,"pixQrCode"))
o=s.$1(q.h(r,"pixCopyPaste"))
n=s.$1(q.h(r,"paymentId"))
s=s.$1(q.h(r,"invoiceUrl"))
m=q.h(r,"pixExpirationDate")
if(m==null)m=q.h(r,"expirationDate")
q=m==null?q.h(r,"expiresAt"):m
l=new C.abN(p,o,n,s,A.e6(A.n(q==null?"":q)),null).aOU(new A.aK(Date.now(),0,!1))
if(!l.gaVT()&&!l.gaqm()&&l.d==null)throw A.y(A.aS("Erro ao gerar PIX"))
u=l
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$M3,v)},
a6P(d){return this.c_Y(d)},
c_Y(d){var w=0,v=A.l(x.A),u,t=this,s
var $async$a6P=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=C
w=3
return A.b(t.HS("processar-pagamento",A.a5(["action","check-pix-status","paymentId",d],x.N,x.z)),$async$a6P)
case 3:u=s.eMG(f)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a6P,v)},
a9z(d){return this.c80(d)},
c80(d){var w=0,v=A.l(x.H),u=this
var $async$a9z=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.Dy(d,"pix",!0),$async$a9z)
case 2:return A.j(null,v)}})
return A.k($async$a9z,v)}}
C.QT.prototype={
K(){var w=$.aD()
return new C.amh(new A.ci(B.aQ,w),new A.ci(B.aQ,w),new A.ci(B.aQ,w),new A.ci(B.aQ,w),new A.ci(B.aQ,w),new A.ci(B.aQ,w),new A.ci(B.aQ,w),new A.ci(B.aQ,w),A.H(x.N,x.x),null,null)}}
C.amh.prototype={
gZP(){var w=this.d
if(w===$){this.a.toString
w=this.d=new C.bIU()}return w},
rC(){this.a.toString
var w=Date.now()
return new A.aK(w,0,!1)},
gazb(){var w=this
return A.a([w.e,w.f,w.r,w.w,w.x,w.y,w.z,w.Q],x.B)},
a2(){var w,v,u,t=this
t.a7()
w=I.e4z(null,0,2,t)
w.af(0,t.gaG7())
t.go!==$&&A.c0()
t.go=w
for(w=t.gazb(),v=t.gaz0(),u=0;u<8;++u)w[u].af(0,v)
F.CB("abriu_checkout",null,null,t.a.c.a)},
a2K(d){var w,v=this.id,u=v.h(0,d)
if(u!=null)return u
w=F.CB("preencheu_informacoes",d,null,this.a.c.a)
v.m(0,d,w)
return w},
az1(){var w,v,u,t,s,r,q,p,o=this
if(o.fy===0){w=o.e.a.a
v=o.f.a.a
u=o.r.a.a
t=o.w.a.a
s=o.x.a.a
r=o.y.a.a
q=o.z.a.a
p=o.Q.a.a
u=C.efm(o.rC(),q,s,t,v,w,p,r,u)==null
w=u}else w=!1
if(w)o.a2K("cartao")
else if(o.fy===1&&C.efn(o.x.a.a)==null)o.a2K("pix")},
aLG(d){if(this.fy===d)return
this.fy=d
this.az1()},
bF2(){var w=this.go
w===$&&A.f()
return this.aLG(w.d)},
p(){var w,v,u,t=this,s=t.cy
if(s!=null)s.T(0)
s=t.db
if(s!=null)s.T(0)
for(s=t.gazb(),w=t.gaz0(),v=0;v<8;++v){u=s[v]
u.W(0,w)
u.a1$=$.aD()
u.Y$=0}s=t.go
s===$&&A.f()
s.W(0,t.gaG7())
s.p()
t.b6n()},
Is(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7
var $async$Is=A.h(function(a8,a9){if(a8===1){s.push(a9)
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
a5=C.efm(q.rC(),a2,e,g,k,m,a4,a0,i)
if(a5!=null){n=q.c
n.toString
C.jW(n,a5)
w=1
break}q.l(new C.cVl(q))
w=3
return A.b(q.a2K("cartao"),$async$Is)
case 3:w=4
return A.b(F.CB("enviou_pagamento","cartao",null,q.a.c.a),$async$Is)
case 4:t=6
m=q.gZP()
k=q.a
i=k.c
k=k.d
w=9
return A.b(m.Lf(new C.b8S(n.a.a,l.a.a,j.a.a,h.a.a,f.a.a,d.a.a,a1.a.a,a3.a.a,q.as),k,i.a),$async$Is)
case 9:n=q.c
if(n==null){r=[1]
w=7
break}C.jW(n,"Pagamento processado com sucesso!")
q.a.toString
n=q.c
n.toString
A.ad(n,!1).aH(!0)
r.push(8)
w=7
break
case 6:t=5
a7=s.pop()
p=A.a0(a7)
n=q.c
if(n!=null){o=p instanceof A.iP?p.a:""
C.jW(n,B.b.q("Erro ao processar pagamento. "+A.n(o)))}r.push(8)
w=7
break
case 5:r=[2]
case 7:t=2
if(q.c!=null)q.l(new C.cVm(q))
w=r.pop()
break
case 8:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Is,v)},
QU(){var w=this.cy
if(w!=null)w.T(0)},
bB6(){var w,v=this
if(v.ay)return
v.QU()
v.l(new C.cVj(v))
w=v.c
w.toString
C.jW(w,"Pagamento PIX confirmado!")
v.a.toString},
ahs(){var w=this
w.QU()
if(w.c!=null&&!w.ay)w.l(new C.cVk(w))},
H0(d){return this.bka(d)},
bka(d){var w=0,v=A.l(x._),u,t=2,s=[],r=[],q=this,p,o,n,m
var $async$H0=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:n=d.c
if(n==null||q.dx||q.ay){u=null
w=1
break}q.dx=!0
t=4
w=7
return A.b(q.gZP().a6P(n),$async$H0)
case 7:p=f
if(q.c==null||q.ay||q.cx!==d){u=p
r=[1]
w=5
break}if(p===D.a0U)q.bB6()
else if(p===D.DJ)q.ahs()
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
q.dx=!1
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$H0,v)},
Ph(){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$Ph=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=t.cx
if(q==null||t.ay||t.ch||t.dy||t.dx){w=1
break}s=t.dy=!0
t.QU()
w=3
return A.b(t.H0(q),$async$Ph)
case 3:r=e
if(t.c!=null?t.ay:s){w=1
break}if(r!==D.DJ)t.ahs()
case 1:return A.j(u,v)}})
return A.k($async$Ph,v)},
bxB(d){var w=this,v={}
w.QU()
w.dy=!1
w.fr=d.aak(w.rC())
v.a=0
w.cy=A.mE(B.i6,new C.cVi(v,w,d))},
C5(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f
var $async$C5=A.h(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:if(!q.at)m=q.cx!=null&&!q.ch
else m=!0
if(m){w=1
break}m=q.x
l=C.efn(m.a.a)
if(l!=null){m=q.c
m.toString
C.jW(m,l)
w=1
break}q.l(new C.cVd(q))
w=3
return A.b(q.a2K("pix"),$async$C5)
case 3:w=4
return A.b(F.CB("enviou_pagamento","pix",null,q.a.c.a),$async$C5)
case 4:t=6
k={}
w=q.ch?9:10
break
case 9:w=11
return A.b(q.gZP().a9z(q.a.c.a),$async$C5)
case 11:q.QU()
q.fx=q.cx=null
q.ch=!1
q.fr=null
case 10:j=q.gZP()
i=q.a
h=i.c
i=i.d
w=12
return A.b(j.M3(m.a.a,i,h.a),$async$C5)
case 12:p=a0
if(q.c==null){r=[1]
w=7
break}o=p.aOU(q.rC())
k.a=null
if(o.a!=null)try{m=o.a
m.toString
k.a=B.n0.bF(m)}catch(e){k.a=null}q.l(new C.cVe(k,q,o))
if(!q.ch)q.bxB(o)
r.push(8)
w=7
break
case 6:t=5
f=s.pop()
n=A.a0(f)
m=q.c
if(m!=null)C.jW(m,n instanceof A.iP?n.a:"Erro ao gerar PIX")
r.push(8)
w=7
break
case 5:r=[2]
case 7:t=2
if(q.c!=null)q.l(new C.cVf(q))
w=r.pop()
break
case 8:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$C5,v)},
a_5(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m
var $async$a_5=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:n=q.cx
m=n
if((m==null?null:m.c)==null||q.CW||q.dx||q.ay){w=1
break}q.l(new C.cV8(q))
t=3
m=n
m.toString
w=6
return A.b(q.H0(m),$async$a_5)
case 6:p=e
m=q.c
if(m==null||q.ay){r=[1]
w=4
break}if(p==null)C.jW(m,"N\xe3o consegui conferir agora. Tente de novo.")
else if(p===D.a0T){m=q.rC()
o=n.e
if(o!=null&&!o.hm(m))q.ahs()
else{m=q.c
m.toString
C.jW(m,"Ainda n\xe3o confirmou. Aguarde alguns instantes.")}}r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.c!=null)q.l(new C.cV9(q))
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a_5,v)},
a_f(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$a_f=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.cx
r=s==null?null:s.b
if(r==null){w=1
break}w=3
return A.b(A.nK(new A.mt(r)),$async$a_f)
case 3:if(t.c==null){w=1
break}t.l(new C.cVb(t))
s=t.c
s.toString
C.jW(s,"C\xf3digo PIX copiado!")
s=t.db
if(s!=null)s.T(0)
t.db=A.cx(B.y0,new C.cVc(t))
case 1:return A.j(u,v)}})
return A.k($async$a_f,v)},
Op(d,e,f,g,h,i,j,k){var w=null,v=A.d(j,w,w,w,w,w,B.bD,w,w,w),u=f?D.dS1:B.aP
return new A.C(B.kq,A.x(A.a([v,B.ah,A.cT(!1,d,!1,w,!0,B.v,w,A.cX(),e,w,w,w,w,w,2,A.eb(w,new A.cb(4,A.p(12),B.bn),w,w,w,w,"",w,!0,new A.cb(4,A.p(12),B.bn),w,w,w,w,w,B.y,!0,w,B.yp,w,w,new A.cb(4,A.p(12),B.q2),w,w,w,w,w,w,w,w,w,i,w,w,w,w,w,w,w,w,j,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),B.G,!0,w,w,!1,w,!1,w,B.aI,w,w,w,w,w,k,w,h,w,1,w,w,!1,"\u2022",w,new C.cV7(f,g,e),w,w,w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ag,w,u,w,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),w)},
aye(d,e,f,g,h){return this.Op(null,d,!1,e,null,f,g,h)},
ZN(d,e,f,g,h,i){return this.Op(d,e,!1,f,null,g,h,i)},
biH(d,e,f,g,h){return this.Op(d,e,f,null,null,g,h,B.fV)},
biI(d,e,f,g,h,i,j){return this.Op(d,e,!1,f,g,h,i,j)},
biG(d,e,f){return this.Op(null,d,!1,null,null,e,f,B.fV)},
b7U(){var w,v,u,t,s,r,q,p,o=this,n=null,m=x.p,l=A.a([o.ZN(D.cqf,o.e,C.eLn(),"0000 0000 0000 0000","N\xfamero do cart\xe3o",B.iq),o.biH(D.cqe,o.f,!0,"Nome como est\xe1 no cart\xe3o","Nome no cart\xe3o"),A.M(A.a([A.Z(o.ZN(D.cqd,o.r,C.eLq(),"MM/AA","Validade",B.iq),1),B.V,A.Z(o.biI(D.cqg,o.w,new C.cV3(),4,"000","CVV",B.iq),1)],m),B.n,n,B.d,B.e,0,n,n),o.aye(o.x,C.ec_(),"000.000.000-00","CPF do titular",B.iq),o.ZN(D.cKr,o.y,C.eLp(),"(00) 00000-0000","Telefone",B.k0),A.M(A.a([A.Z(o.ZN(D.cFJ,o.z,C.eLo(),"00000-000","CEP do titular",B.iq),2),B.V,A.Z(o.biG(o.Q,"N\xba","N\xba do endere\xe7o"),1)],m),B.n,n,B.d,B.e,0,n,n)],m)
if(o.a.c.a==="vitalicio"){w=o.as
v=A.eb(n,new A.cb(4,A.p(12),B.bn),n,n,n,n,n,n,!0,new A.cb(4,A.p(12),B.bn),n,n,n,n,n,B.y,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=A.a([],x.I)
for(t=x.c,s=1;s<=12;++s){r=o.a.c.a
q=D.akJ.h(0,r)
if(q==null)A.aF(A.he(r,"planoId","Plano desconhecido"))
r=C.dIl(q/s)
p=s===1?"(\xe0 vista)":"sem juros"
u.push(new AA.kN(s,A.d(""+s+"x de "+r+" "+p,n,n,n,n,n,n,n,n,n),B.iy,n,t))}B.c.v(l,A.a([D.e8H,B.ah,Az.auZ(v,B.y,w,!1,u,new C.cV4(o),n,x.S),B.J],m))}m=o.at?n:o.gbFe()
w=A.bN(B.o,n,n,n,n,n,n,B.ha,n,n,new A.bd(A.p(12),B.A),n,n,n)
if(o.at)v=D.dH9
else{v=o.a.c.a
v=A.d("Pagar "+(v==="vitalicio"&&o.as>1?""+o.as+"x de "+C.dIl(C.b_S(v)/o.as):C.dIl(C.b_S(v))),n,n,n,n,n,B.dc,n,n,n)}l.push(A.cp(v,n,m,w))
l.push(B.J)
l.push(D.azC)
return A.bo(!0,n,l,n,n,V.hq,n,n,B.B,!1)},
b7Y(){var w,v,u,t,s,r,q=this,p=null,o=q.cx,n=x.p,m=A.a([],n)
if(q.ay)B.c.v(m,A.a([B.jY,D.aPs,B.J,D.aPN,B.M,D.aPd,B.bq,A.cp(D.efY,p,new C.cV5(q),A.bN(B.o,p,p,p,p,p,p,B.ha,p,p,new A.bd(A.p(12),B.A),p,p,p))],n))
else if(o==null){w=q.aye(q.x,C.ec_(),"000.000.000-00","CPF",B.iq)
v=q.at?p:q.gaBF()
u=A.bN(B.o,p,p,p,p,p,p,B.ha,p,p,new A.bd(A.p(12),B.A),p,p,p)
B.c.v(m,A.a([w,A.cp(q.at?D.dHm:A.d("Gerar PIX, "+C.dIl(C.b_S(q.a.c.a)),p,p,p,p,p,B.dc,p,p,p),p,v,u),B.z,D.aPk],n))}else if(q.ch){w=q.at?p:q.gaBF()
v=A.bN(B.o,p,p,p,p,p,p,B.ha,p,p,new A.bd(A.p(12),B.A),p,p,p)
w=A.cp(A.d(q.at?"Gerando...":"Gerar novo c\xf3digo PIX",p,p,p,p,p,p,p,p,p),p,w,v)
v=q.CW?p:q.gaz_()
B.c.v(m,A.a([B.jY,D.boU,B.J,D.aPf,B.M,D.aQ7,B.bq,w,B.z,A.fo(D.eaL,p,v,A.hj(p,p,p,p,p,p,p,p,p,p,p,B.ha,p,p,new A.bd(A.p(12),B.A),p,p,p,p,p))],n))}else{w=o.gaqm()||o.gaVT()?"Escaneie o QR Code ou copie o c\xf3digo":"Abra o link da fatura para pagar"
w=A.a([A.aR(A.d(w,p,p,p,p,p,A.ae(p,p,p,p,p,p,p,p,p,p,p,14,p,p,B.p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p),B.J],n)
v=q.fx
if(v!=null){u=A.p(16)
w.push(A.aR(A.r(p,A.dR2(v,B.x,p,new C.cV6(),B.aY,p,208,"QR Code do PIX",208),B.h,p,p,new A.u(B.f,p,p,u,p,p,B.k),p,p,p,p,B.ac,p,p,p),p,p,p))}else w.push(D.aPR)
w.push(B.J)
v=A.p(12)
u=A.ah(B.a0,1)
t=o.b
if(t==null)t=o.d
v=A.Z(A.r(p,AB.jo(t==null?"":t,p,2,D.dXF,p),B.h,p,p,new A.u(B.y,p,u,v,p,p,B.k),p,p,p,p,W.a_K,p,p,p),1)
u=o.gaqm()?q.gbkF():p
t=q.ax
s=t?N.dp:X.lp
w.push(A.M(A.a([v,A.b5(p,p,p,p,A.al(s,t?B.aj:B.a2,p,p,p,p),p,p,u,p,p,p,"Copiar c\xf3digo PIX",p)],n),B.j,p,B.d,B.e,0,p,p))
w.push(B.J)
n=q.fr
if(n==null)n=o.aak(q.rC())
n=(n==null?B.b1t:n).a
r=n<0?0:B.l.f9(B.m.ah(n,1000)/1000)
w.push(A.aR(A.d("Pague em at\xe9 10 minutos. Tempo restante: "+(B.b.aN(B.m.n(B.m.ah(r,60)),2,"0")+":"+B.b.aN(B.m.n(B.m.a4(r,60)),2,"0")),p,p,p,p,p,B.dc,B.I,p,p),p,p,p))
w.push(B.M)
w.push(D.dHK)
w.push(B.z)
n=q.CW?p:q.gaz_()
v=A.hj(p,p,p,p,p,p,p,p,p,p,p,B.ha,p,p,new A.bd(A.p(12),B.A),p,p,p,p,p)
w.push(A.fo(A.d(q.CW?"Conferindo...":"J\xe1 paguei, conferir agora",p,p,p,p,p,p,p,p,p),p,n,v))
B.c.v(m,w)}m.push(B.J)
m.push(D.azC)
return A.bo(!0,p,m,p,p,V.hq,p,p,B.B,!1)},
A(d){var w,v=this,u=null,t=A.a([D.dQw,D.dQx],x.a),s=v.a.c,r=A.p(12),q=v.go
q===$&&A.f()
w=x.p
return A.bx(u,B.L,A.x(A.a([new C.mr("Checkout",D.Oi,s.b,B.o,u,u),A.r(u,new I.QD(t,q,u,new A.u(B.y,u,u,A.p(10),u,u,B.k),B.K,B.f,B.a2,v.gbQx(),u),B.h,u,u,new A.u(B.aW,u,u,r,u,u,B.k),u,u,u,A_.MH,B.eX,u,u,u),A.Z(I.dSs(A.a([v.b7U(),v.b7Y()],w),q),1)],w),B.j,u,B.d,B.e,0,B.i),u,u,u)}}
C.aRY.prototype={
A(d){return D.dHw}}
C.apC.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bV()
this.bT()
this.cV()}}
C.Ya.prototype={}
C.mr.prototype={
A(d){var w,v,u,t=this,s=null,r=t.f,q=A.aI(r,B.C,0.35)
q.toString
w=A.aI(r,B.C,0.45)
w.toString
w=A.a([q,r,w],x.W)
r=x.p
q=A.a([],r)
v=t.r
u=v==null
if(!u||Z.e_(d))q.push(new A.bW(B.a8,s,s,new A.dL(u?new C.b5a(d):v,"Voltar",s),s))
q.push(B.ah)
q.push(A.al(t.d,B.f,s,s,s,30))
q.push(B.M)
q.push(A.d(t.c,s,s,s,s,s,D.dW0,s,s,s))
v=t.e
if(v!=null)B.c.v(q,A.a([B.aa,A.d(v,s,s,s,s,s,D.dVR,s,s,s)],r))
return A.r(s,A.cg(!1,new A.C(D.b36,A.x(q,B.n,s,B.d,B.e,0,B.i),s),B.W,!0),B.h,s,s,new A.u(s,s,s,s,s,new A.aY(B.aN,B.b2,B.Q,w,B.dF,s),B.k),s,s,s,s,s,s,s,1/0)},
gaq(){return this.c}}
C.fS.prototype={
A(d){var w,v,u=null,t=this.d
if(t==null)t=B.ac
w=A.p(16)
v=A.ah(B.a0,1)
return A.r(u,A.aX(!1,B.H,!0,u,this.c,B.h,u,0,u,u,u,u,u,B.hw),B.h,u,u,new A.u(B.y,u,v,w,u,u,B.k),u,u,u,u,t,u,u,1/0)}}
C.yQ.prototype={
K(){return new C.amU()}}
C.amU.prototype={
grN(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=w==null?new F.JQ():w}return v},
a2(){this.a7()
F.CB("viu_planos",null,null,null)
this.k_()},
k_(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$k_=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.grN()
w=7
return A.b(o.r6(),$async$k_)
case 7:q=e
w=8
return A.b(o.SX(q),$async$k_)
case 8:p=e
if(r.c==null){w=1
break}r.l(new C.dhb(r,q,p))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new C.dhc(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$k_,v)},
Gs(d){return this.bd6(d)},
bd6(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m
var $async$Gs=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(q.x||q.w){w=1
break}q.l(new C.dh5(q,d))
p=q.f
if(p==null){n=q.c
n.toString
C.jW(n,q.y?"N\xe3o consegui ler sua conta. Confira a conex\xe3o e tente de novo.":"Fa\xe7a login para assinar")
w=1
break}q.l(new C.dh6(q))
q.a.toString
o=null
t=3
n=q.c
n.toString
m=A.bi(new C.dh7(q,d,p),null,x.y)
w=6
return A.b(A.ad(n,!1).ai(m),$async$Gs)
case 6:o=f
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.c!=null)q.l(new C.dh8(q))
w=r.pop()
break
case 5:if(q.c==null){w=1
break}w=7
return A.b(q.k_(),$async$Gs)
case 7:w=J.B(o,!0)&&q.c!=null?8:9
break
case 8:w=10
return A.b(q.Ze(d),$async$Gs)
case 10:case 9:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Gs,v)},
Ze(d){return this.ben(d)},
ben(d){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$Ze=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.r
s=t==null?null:t.a
r=s===!0
q=r?t.gaq():"Premium "+d.b
t=u.c
t.toString
w=2
return A.b(A.lT(null,null,!0,null,new C.dha(r,q),t,null,!0,x.H),$async$Ze)
case 2:return A.j(null,v)}})
return A.k($async$Ze,v)},
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.r
if(!q.w){w=o==null?p:o.a
w=w===!0}else w=!1
if(w){w=q.grN()
v=q.f
o.toString
return new C.adr(w,o,v,q.gaeu(),p)}w=B.aW.j(0.5)
v=A.p(999)
u=x.p
v=A.a([A.aR(A.r(p,D.dI9,B.h,p,p,new A.u(w,p,A.ah(B.a0,1),v,p,p,B.k),p,p,p,p,B.y8,p,p,p),p,p,p),B.J,A.aR(A.r(p,D.elQ,B.h,p,p,new A.u(B.o,p,p,A.p(16),A.a([new A.bv(0,B.ap,B.o.j(0.5),B.fP,24)],x.V),p,B.k),p,p,p,p,As.a0e,p,p,p),p,p,p),B.J,D.deO,B.z,D.dI5,M.lI],u)
if(q.w)v.push(D.dfi)
else{w=A.cA(d,B.bv)
w=w==null?p:w.gc_()
v.push(new A.aa(p,364*B.l.U((w==null?B.aT:w).aW(0,1),1,1.6),An.fO(!0,180,p,new C.dhg(q),3,p,B.cc,p,p,B.F,new C.dhh(),!1),p))}v.push(M.lI)
w=A.a([D.dI4,B.J],u)
for(t=0;t<11;++t){s=D.cu8[t]
r=new A.ap(8,8)
w.push(new A.C(B.cg,new A.aV(B.F,B.d,B.e,B.n,p,B.i,p,0,A.a([A.r(p,A.al(s.a,B.o,p,p,p,14),B.h,p,p,new A.u(B.aW,p,p,new A.ay(r,r,r,r),p,p,B.k),p,24,p,p,p,p,p,24),B.V,new A.aO(1,B.P,A.d(s.b,p,p,p,p,p,B.t7,p,p,p),p)],u),p),p))}v.push(new A.C(B.cc,new C.fS(A.x(w,B.n,p,B.d,B.e,0,B.i),B.ak,p),p))
v.push(M.lI)
w=A.a([D.dew],u)
for(t=0;t<4;++t){s=D.bZ9[t]
r=A.d(s.a,p,p,p,p,p,B.c2,p,p,p)
w.push(Q.avq(A.a([new A.bW(B.a8,p,p,A.d(s.b,p,p,p,p,p,B.AC,p,p,p),p)],u),B.hN,p,p,p,p,p,p,B.W,r))}v.push(new A.C(B.cc,new C.fS(A.x(w,B.n,p,B.d,B.e,0,B.i),H.a0u,p),p))
return A.bx(p,B.L,A.x(A.a([D.aNy,A.Z(A.bo(!0,p,v,p,p,D.b23,p,p,B.B,!1),1)],u),B.j,p,B.d,B.e,0,B.i),p,p,p)}}
C.aHP.prototype={
A(d){var w,v,u,t,s,r=this,q=null,p=r.c,o=p.b,n=p.w,m=r.d,l=p.c,k=p.d,j=A.p(16),i=m?B.y:B.y.j(0.7),h=A.p(16),g=m?B.o:B.a0
g=A.ah(g,m?2:1)
w=x.p
v=A.a([A.Z(A.d(o.toUpperCase(),q,q,q,q,q,D.e2K,q,q,q),1)],w)
if(n!=null){u=A.p(999)
v.push(A.r(q,A.d(n,q,q,q,q,q,Ao.lM,q,q,q),B.h,q,q,new A.u(B.o,q,q,u,q,q,B.k),q,q,q,q,B.nv,q,q,q))}v=A.M(v,B.j,q,B.d,B.e,0,q,q)
v=A.a([v,B.z,A.M(A.a([A.d(l,q,q,q,q,q,D.dU7,q,q,q),B.bx,A.d(k,q,q,q,q,q,B.eN,q,q,q)],w),B.qy,q,B.d,B.e,0,B.bp,q),B.aF,A.d(p.e,q,q,q,q,q,B.bD,q,q,q),B.z],w)
for(t=0;t<4;++t)v.push(new A.C(P.kr,new A.aV(B.F,B.d,B.e,B.j,q,B.i,q,0,A.a([D.brw,B.O,new A.aO(1,B.P,A.d(Aq.adu[t],q,q,q,q,q,Ap.ta,q,q,q),q)],w),q),q))
v.push(B.bE)
w=r.e
u=w?q:r.r
s=A.bN(B.o,q,q,q,q,q,q,B.A0,q,q,new A.bd(A.p(12),B.A),q,q,q)
v.push(A.cp(w&&m?D.dH2:A.d("Assinar "+o,q,q,q,q,q,Ar.TQ,q,q,q),q,u,s))
v.push(B.M)
v.push(A.aR(A.d(p.a==="vitalicio"?"Pagamento \xfanico, sem renova\xe7\xe3o":"Cancele quando quiser",q,q,q,q,q,B.bD,q,q,q),q,q,q))
return A.by(q,!0,q,A.az(!1,j,!0,A.r(q,A.x(v,B.n,q,B.d,B.e,0,B.i),B.h,q,q,new A.u(i,q,g,h,q,q,B.k),q,q,q,q,B.ak,q,q,q),q,!0,q,q,q,q,q,q,q,q,q,q,q,r.f,q,q,q,q,q,q,q),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,"Plano "+o+", "+l+" "+k,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,m,q,q,q,q,q,q,B.a6,q)}}
C.aHq.prototype={
A(d){var w=null
return A.cg(!1,new A.C(D.b2H,A.M(A.a([new A.dL(new C.bYf(d),"Voltar",w),B.bx,D.b6O],x.p),B.j,w,B.d,B.e,0,w,w),w),B.W,!0)}}
C.adr.prototype={
K(){return new C.amI()}}
C.amI.prototype={
ga1R(){var w=this.a.d,v=w.c
if(v===E.hT)return"Plano vital\xedcio"
if(v===E.io)return"Acesso administrativo"
if(v===E.kQ)return"Teste de 3 dias"
if(w.gSM())return"Plano anual"
if(this.a.d.gaTE())return"Plano mensal"
return"Plano Premium"},
gaH_(){var w=this.a.d
if(w.c===E.hT)return"R$ 149,90 pagamento \xfanico"
return w.gSM()||this.a.d.c===E.io?"R$ 99,90/ano":"R$ 29,90/m\xeas"},
gbmt(){var w,v=this.a.d.e
if(v==null)return null
w=B.m.ah(v.cX(new A.aK(Date.now(),0,!1)).a,864e8)
return w<0?0:w},
v4(d){var w
if(d==null)return"N\xe3o informado"
w=d.hF()
return B.b.aN(B.m.n(A.d8(w)),2,"0")+" de "+B.jm[A.cB(w)-1]+" de "+A.cH(w)},
Yh(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Yh=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=s.a.d.c===E.rH?A.d6(y.d,0,null):A.d6(y.a,0,null)
m=!1
u=3
w=6
return A.b(A.iW(n,B.ec,null),$async$Yh)
case 6:m=e
u=1
w=5
break
case 3:u=2
l=t.pop()
r=A.a0(l)
q=A.ak(l)
w=5
break
case 2:w=1
break
case 5:if(!m&&s.c!=null){o=s.c
o.toString
C.jW(o,"N\xe3o consegui abrir a loja. Abra Assinaturas na "+F.azb(s.a.d.c)+".")}return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Yh,v)},
Yl(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Yl=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=A.d6("mailto:suporte@direitoprime.com.br?subject="+A.hH(2,"Suporte Estudos Jur\xeddicos Premium",B.aU,!1)+"&body="+A.hH(2,"Ol\xe1, sou assinante "+s.a.d.gaq()+" e preciso de ajuda.",B.aU,!1),0,null)
m=!1
u=3
w=6
return A.b(A.iW(n,B.rb,null),$async$Yl)
case 6:m=e
u=1
w=5
break
case 3:u=2
l=t.pop()
r=A.a0(l)
q=A.ak(l)
w=5
break
case 2:w=1
break
case 5:if(!m&&s.c!=null){o=s.c
o.toString
C.jW(o,"Suporte: suporte@direitoprime.com.br")}return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Yl,v)},
a_9(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m
var $async$a_9=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.e!=null||q.f){w=1
break}q.l(new C.dcl(q))
t=4
w=7
return A.b(q.a.c.a7F(),$async$a_9)
case 7:p=e
if(q.c==null){r=[1]
w=5
break}q.l(new C.dcm(q,p))
r.push(6)
w=5
break
case 4:t=3
m=s.pop()
if(q.c!=null){q.l(new C.dcn(q))
n=q.c
n.toString
C.jW(n,"N\xe3o consegui ler o hist\xf3rico agora.")}r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.dco(q))
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a_9,v)},
q9(){var w=0,v=A.l(x.H),u=this,t,s
var $async$q9=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=4
return A.b(A.dp(B.y,null,new C.dck(u),null,s,!0,!0,!0,A7.dH,null,null,!1,!1,x.y),$async$q9)
case 4:w=e===!0&&u.c!=null?2:3
break
case 2:s=u.c
s.toString
t=u.a.d.e
C.jW(s,t==null?"Renova\xe7\xe3o cancelada.":"Renova\xe7\xe3o cancelada. Seu Premium continua at\xe9 "+u.v4(t)+".")
s=u.a.f.$0()
w=5
return A.b(x.x.b(s)?s:A.dc(s,x.H),$async$q9)
case 5:case 3:return A.j(null,v)}})
return A.k($async$q9,v)},
A(b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="App Store",a0="Google Play",a1="Cancelar renova\xe7\xe3o na loja",a2="Cancelar renova\xe7\xe3o",a3="Premium vital\xedcio",a4="SUBSCRIPTION_STATE_IN_GRACE_PERIOD",a5=f.gbmt(),a6=f.a.d.gSM()||f.a.d.c===E.io?365:30,a7=a5==null,a8=a7?0:B.l.U((a6-a5)/a6,0,1),a9=f.a.d.c,b0=a9===E.H3||a9===E.rH,b1=a9===E.io||a9===E.hT||a9===E.kQ
a9=A.p(20)
w=A.ah(D.qx,1)
v=x.p
u=A.a([new C.S_(B.cX,"Ativa",e)],v)
if(f.a.d.c===E.io)u.push(D.fhv)
if(f.a.d.c===E.hT)u.push(D.fhu)
if(f.a.d.c===E.kQ)u.push(D.fht)
u=A.cv(B.az,u,B.aM,e,0,8)
t=A.p(14)
t=A.r(e,D.bph,B.h,e,e,new A.u(D.xB,e,A.ah(D.qx,1),t,e,e,B.k),e,52,e,e,e,e,e,52)
s=A.d("Estudos Jur\xeddicos Premium",e,e,e,e,e,D.dXP,e,e,e)
r=f.a.d.c
if(r===E.hT)r=f.ga1R()+" \xb7 sem renova\xe7\xe3o"
else if(r===E.io)r=f.ga1R()+" \xb7 sem cobran\xe7a"
else if(r===E.kQ)r=f.ga1R()+" \xb7 teste gratuito"
else{r=f.ga1R()
q=f.gaH_()
p=(f.a.d.gSM()||f.a.d.c===E.io)&&f.a.d.c!==E.hT?" \xb7 equivalente a R$ 8,33/m\xeas":""
p=r+" \xb7 "+q+p
r=p}r=A.M(A.a([t,B.eM,A.Z(A.x(A.a([s,B.aa,A.d(r,e,e,e,e,e,Aa.awp,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),1)],v),B.j,e,B.d,B.e,0,e,e)
s=A.p(14)
t=A.ah(B.a0,1)
q=f.a.d
p=q.c
o=p===E.hT
if(o)n="SEM RENOVA\xc7\xc3O"
else if(p===E.io)n="ACESSO ADMINISTRATIVO"
else n=p===E.kQ?"FIM DO TESTE":"PR\xd3XIMA RENOVA\xc7\xc3O"
n=A.d(n,e,e,e,e,e,K.avv,e,e,e)
if(o)q="Para sempre"
else q=p===E.io?"Sem cobran\xe7a":f.v4(q.e)
q=A.a([A.M(A.a([D.btm,B.O,n,B.O,A.Z(A.d(q,e,e,e,e,e,R.AM,B.mK,e,e),1)],v),B.j,e,B.d,B.e,0,e,e)],v)
if(!a7){a7=f.a.d.c
a7=a7!==E.hT&&a7!==E.io}else a7=!1
if(a7){a7=A.fn(B.f.j(0.1),A.p(999),D.m4,e,6,e,e,a8,e)
p=a5===1?"dia restante":"dias restantes"
B.c.v(q,A.a([B.z,a7,B.M,new A.bW(B.a8,e,e,A.d(A.n(a5)+" "+p+" no ciclo atual",e,e,e,e,e,B.dC,e,e,e),e)],v))}a7=A.a([u,B.aE,r,B.aE,A.r(e,A.x(q,B.j,e,B.d,B.e,0,B.i),B.h,e,e,new A.u(B.y,e,t,s,e,e,B.k),e,e,e,e,U.e5,e,e,e)],v)
u=f.a.d
if(u.d==="in_grace"){t=A.p(14)
s=A.ah(B.a0,1)
B.c.v(a7,A.a([B.J,A.r(e,A.M(A.a([D.bvM,B.V,A.Z(A.x(A.a([D.e8k,B.aF,A.d("A renova\xe7\xe3o da sua assinatura n\xe3o foi conclu\xedda. Voc\xea continua com acesso Premium at\xe9 "+f.v4(u.e)+". Para n\xe3o perder o acesso, atualize sua forma de pagamento na App Store.",e,e,e,e,e,Ad.o0,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),1)],v),B.n,e,B.d,B.e,0,e,e),B.h,e,e,new A.u(B.y,e,s,t,e,e,B.k),e,e,e,e,U.e5,e,e,e)],v))}a7.push(B.J)
u=A.a([],v)
if(b0){t=A.bN(B.f,e,e,e,e,B.C,e,G.jW,e,e,new A.bd(A.p(12),B.A),e,e,e)
B.c.v(u,A.a([A.Z(L.d_(S.EG,e,A.d(f.a.d.c===E.rH?d:a0,e,e,e,e,e,e,e,e,e),f.gauy(),t),1),B.O],v))}u.push(A.Z(L.d_(D.bsO,D.fax,D.ebw,f.gb9N(),A.bN(D.xB,e,e,e,e,B.f,e,B.ha,e,e,new A.bd(A.p(14),B.A),D.aGD,e,B.c2)),1))
a7.push(A.M(u,B.j,e,B.d,B.e,0,e,e))
if(f.a.d.gapy()){u=B.dN.j(0.45)
u=A.hj(e,e,e,e,e,e,e,e,e,B.dN,e,G.jW,e,e,new A.bd(A.p(12),B.A),new A.as(u,1,B.D,-1),e,e,e,e)
u=A.fj(D.bqv,e,A.d(b0?a1:a2,e,e,e,e,e,e,e,e,e),f.gZv(),u)
t=f.a.d.e
B.c.v(a7,A.a([B.X,u,B.M,A.d(t==null?"Ao cancelar, nenhuma cobran\xe7a nova ser\xe1 gerada.":"Ao cancelar, nenhuma cobran\xe7a nova ser\xe1 gerada e o Premium continua at\xe9 "+f.v4(t)+".",e,e,e,e,e,Ag.U9,e,e,e)],v))}a7=A.r(e,A.x(a7,B.n,e,B.d,B.e,0,B.i),B.h,e,e,new A.u(B.y,e,w,a9,e,e,B.k),e,e,e,e,A9.qM,e,e,e)
a9=A.p(16)
w=A.ah(D.qx,1)
u=A.a([],v)
for(t=x.O,s=x.V,m=0;m<3;++m){r={}
q=D.c4A[m]
r.a=null
l=r.a=q.a
p=f.d===l
o=new A.ap(12,12)
n=p?D.YL:B.K
k=new A.ap(12,12)
j=p?A.a([new A.bv(0,B.ap,D.YL.j(0.28),B.zu,14)],s):e
i=f.d===r.a?B.f:B.a2
r=A.az(!1,new A.ay(o,o,o,o),!0,A.iE(e,A.d(q.b,e,e,e,e,e,new A.t(!0,i,e,e,e,e,13,B.p,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),B.I,e,e),e,B.aA,new A.u(n,e,e,new A.ay(k,k,k,k),j,e,B.k),Ah.e4,e,e,new A.z("aba-assinatura-"+l,t),e,Ai.a_n,e,e),e,!0,e,e,e,e,e,e,e,e,e,e,e,new C.dcq(r,f),e,e,e,e,e,e,e)
u.push(new A.aO(1,B.P,new A.le(new A.t8(e,e,e,e,e,p,!0,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.a6,e,e,e,e),!1,!1,e,!1,!1,r,e),e))}a7=A.a([a7,B.bq,A.r(e,A.M(u,B.j,e,B.d,B.e,0,e,e),B.h,e,e,new A.u(B.y,e,w,a9,e,e,B.k),e,e,e,e,B.eX,e,e,e),B.J],v)
a9=f.d
if(a9==="beneficios")for(m=0;m<8;++m){a9=D.c4c[m]
h=a9.b
w=new A.ap(13,13)
g=new A.as(D.qx,1,B.D,-1)
a7.push(new A.C(B.cg,new C.fS(new A.aV(B.F,B.d,B.e,B.n,e,B.i,e,0,A.a([A.r(e,A.al(a9.a,D.m4,e,e,e,20),B.h,e,e,new A.u(D.xB,e,new A.bq(g,g,g,g),new A.ay(w,w,w,w),e,e,B.k),e,42,new A.z("beneficio-assinatura-icone-"+h,t),e,e,e,e,42),B.V,new A.aO(1,B.P,A.x(A.a([A.d(h,e,e,e,e,e,R.AM,e,e,e),B.aa,A.d(a9.c,e,e,e,e,e,B.bD,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),e),B.O,D.bth],v),e),B.ac,e),e))}else if(a9==="historico")if(b1){a9=f.a.d
w=a9.c
u=w===E.hT
if(u)w=a3
else w=w===E.kQ?"Teste de 3 dias":"Plano concedido pela equipe"
w=A.d(w,e,e,e,e,e,K.o2,e,e,e)
a7.push(new C.fS(A.x(A.a([D.bvs,B.M,w,B.aa,A.d(u?"Sem renova\xe7\xe3o e sem hist\xf3rico de cobran\xe7as.":"Iniciado em "+f.v4(a9.f)+", sem hist\xf3rico de cobran\xe7as.",e,e,e,e,e,B.bD,B.I,e,e)],v),B.j,e,B.d,B.e,0,B.i),B.ak,e))}else if(f.f)a7.push(D.deN)
else{a9=f.e
if(J.bD(a9==null?E.FN:a9))a7.push(D.ddS)
else{a9=f.e
a9.toString
a9=J.aj(a9)
while(a9.t()){w=a9.gC(a9)
u=A.d(w.gaq(),e,e,e,e,e,K.o2,e,e,e)
t=w.b
s=t!=="SUBSCRIPTION_STATE_ACTIVE"
r=!s||t===a4||t==="active"||t==="ACTIVE"?B.o.j(0.2):B.aW
q=new A.ap(999,999)
p=w.gb0M()
t=!s||t===a4||t==="active"||t==="ACTIVE"?B.o:B.a2
a7.push(new A.C(B.cg,new C.fS(A.x(A.a([new A.aV(B.F,B.d,B.e,B.j,e,B.i,e,0,A.a([new A.aO(1,B.P,u,e),A.r(e,A.d(p.toUpperCase(),e,e,e,e,e,new A.t(!0,t,e,e,e,e,10,B.Y,e,0.6,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e),B.h,e,e,new A.u(r,e,e,new A.ay(q,q,q,q),e,e,B.k),e,e,e,e,Al.fd,e,e,e)],v),e),B.aa,A.d("Expira em: "+f.v4(w.c),e,e,e,e,e,B.dC,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),B.ac,e),e))}}}else{a9=f.a.d.c
if(a9===E.io)a9="Concedido pela equipe"
else if(a9===E.hT)a9=a3
else if(a9===E.kQ)a9="Teste gratuito"
else switch(a9.a){case 0:a9=a0
break
case 1:a9=d
break
case 2:a9="Cart\xe3o / PIX"
break
default:a9="Conta Estudos Jur\xeddicos"
break}w=b1?"Cobran\xe7a":"Pr\xf3xima cobran\xe7a"
u=b1?"N\xe3o se aplica":f.gaH_()+" em "+f.v4(f.a.d.e)
t=f.v4(f.a.d.f)
s=f.a.d
s=s.c===E.hT?"Sem renova\xe7\xe3o":f.v4(s.e)
s=A.a([new C.fS(A.x(A.a([new C.SP(D.Oi,"M\xe9todo",a9,!1,e),new C.SP(Am.Ob,w,u,!1,e),new C.SP(B.iL,"In\xedcio",t,!1,e),new C.SP(B.iL,"Renova\xe7\xe3o",s,!0,e)],v),B.j,e,B.d,B.e,0,B.i),B.ac,e)],v)
if(b0)B.c.v(s,A.a([B.z,L.d_(S.EG,e,D.ehx,f.gauy(),A.bN(B.aW,e,e,e,e,e,e,G.jW,e,e,new A.bd(A.p(12),B.A),e,e,e))],v))
if(f.a.d.gapy()){a9=B.cV.j(0.4)
a9=A.hj(e,e,e,e,e,e,e,e,e,B.cV,e,G.jW,e,e,new A.bd(A.p(12),B.A),new A.as(a9,1,B.D,-1),e,e,e,e)
B.c.v(s,A.a([B.z,A.fo(A.d(b0?a1:a2,e,e,e,e,e,e,e,e,e),e,f.gZv(),a9)],v))}B.c.v(a7,s)}a7.push(B.jY)
a7.push(D.aPp)
a7.push(B.z)
for(m=0;m<3;++m){a9=D.cI3[m]
w=A.d(a9.a,e,e,e,e,e,B.c2,e,e,e)
a7.push(new A.C(B.cg,new C.fS(Q.avq(A.a([new A.bW(B.a8,e,e,A.d(a9.b,e,e,e,e,e,B.AC,e,e,e),e)],v),B.hN,D.m4,e,D.m4,e,e,e,B.W,w),B.a07,e),e))}a7.push(B.J)
a7.push(A.M(A.a([D.buw,B.O,new A.bO(1,B.al,A.d("Sua assinatura \xe9 gerenciada com seguran\xe7a "+(b0?"pela "+F.azb(f.a.d.c):"pelo Asaas"),e,e,e,e,e,B.bD,B.I,e,e),e)],v),B.j,e,B.am,B.e,0,e,e))
return A.bx(e,B.L,A.x(A.a([D.fgF,A.Z(A.bo(!0,e,a7,e,e,A8.qL,e,e,B.B,!1),1)],v),B.j,e,B.d,B.e,0,B.i),e,e,e)}}
C.S_.prototype={
A(d){var w=null,v=A.p(999),u=A.ah(D.qx,1)
return A.r(w,A.M(A.a([A.al(this.c,D.m4,w,w,w,12),B.bx,A.d(this.d.toUpperCase(),w,w,w,w,w,D.dUv,w,w,w)],x.p),B.j,w,B.d,B.E,0,w,w),B.h,w,w,new A.u(D.xB,w,u,v,w,w,B.k),w,w,w,w,B.fJ,w,w,w)}}
C.SP.prototype={
A(d){var w=this,v=null,u=w.f?0:12,t=A.p(8),s=A.ah(D.qx,1),r=x.p
return new A.C(new A.O(0,0,0,u),A.M(A.a([A.r(v,A.al(w.c,D.m4,v,v,v,16),B.h,v,v,new A.u(D.xB,v,s,t,v,v,B.k),v,32,v,v,v,v,v,32),B.V,A.Z(A.x(A.a([A.d(w.d.toUpperCase(),v,v,v,v,v,D.e1E,v,v,v),A.d(w.e,v,v,v,v,v,D.dYJ,v,v,v)],r),B.n,v,B.d,B.e,0,B.i),1)],r),B.j,v,B.d,B.e,0,v,v),v)}}
C.St.prototype={
K(){return new C.ahn()}}
C.ahn.prototype={
a2(){this.a7()
var w=this.a
w.c.a6Q(w.d,w.e).b3(new C.caV(this),x.b).bU(new C.caW())},
q9(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$q9=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.e){w=1
break}l=r.a.d.c
w=l===E.H3||l===E.rH?3:4
break
case 3:r.l(new C.caL(r))
q=r.a.d.c===E.rH?A.d6(y.d,0,null):A.d6(y.a,0,null)
p=!1
t=6
w=9
return A.b(A.iW(q,B.ec,null),$async$q9)
case 9:p=e
t=2
w=8
break
case 6:t=5
j=s.pop()
o=A.a0(j)
n=A.ak(j)
w=8
break
case 5:w=2
break
case 8:l=r.c
if(l==null){w=1
break}if(p)A.ad(l,!1).aH(!1)
else{r.l(new C.caM(r))
l=r.c
l.toString
C.jW(l,"N\xe3o consegui abrir a loja para cancelar.")}w=1
break
case 4:r.l(new C.caN(r))
t=11
l=r.a
w=14
return A.b(l.c.a5p(l.d),$async$q9)
case 14:l=r.c
if(l!=null)A.ad(l,!1).aH(!0)
t=2
w=13
break
case 11:t=10
i=s.pop()
m=A.a0(i)
if(r.c!=null){r.l(new C.caO(r))
l=r.c
l.toString
C.jW(l,B.b.cI(J.a1(m),"Bad state: ",""))}w=13
break
case 10:w=2
break
case 13:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$q9,v)},
a1K(d,e,f){var w=null,v=B.aW.j(0.5),u=A.p(12)
return A.Z(A.r(w,A.x(A.a([A.al(d,B.f,w,w,w,20),B.ah,A.d(""+e,w,w,w,w,w,A2.lO,w,w,w),A.d(f,w,w,w,w,w,B.dC,B.I,w,w)],x.p),B.j,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(v,w,w,u,w,w,B.k),w,w,w,w,B.bb,w,w,w),1)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.f,m=A.ac(d,B.fo,x.w).w
if(!p.d){w=A.aR(A.r(o,o,B.h,o,o,new A.u(B.a2.j(0.4),o,o,A.p(999),o,o,B.k),o,6,o,o,o,o,o,44),o,o,o)
v=A.p(16)
u=A.ah(B.a0,1)
t=n==null
s=x.p
v=A.r(o,A.x(A.a([D.eda,B.M,A.d(t?"\u2026":""+n.a,o,o,o,o,o,D.e2s,o,o,o),D.eby],s),B.j,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(B.y,o,u,v,o,o,B.k),o,o,o,o,B.ak,o,o,1/0)
u=t?o:n.b
u=p.a1K(B.aK,u==null?0:u,"Artigos consultados")
r=t?o:n.c
u=A.M(A.a([u,B.O,p.a1K(B.fu,r==null?0:r,"Recursos acessados")],s),B.j,o,B.d,B.e,0,o,o)
r=t?o:n.d
r=p.a1K(B.dR,r==null?0:r,"Anota\xe7\xf5es criadas")
t=t?o:n.f
w=A.x(A.a([w,B.aE,v,B.J,u,B.M,A.M(A.a([r,B.O,p.a1K(B.c4,t==null?0:t,"Favoritos salvos")],s),B.j,o,B.d,B.e,0,o,o),B.aE,D.ecb,B.aE,A.cp(D.een,o,new C.caR(d),A.bN(B.f,o,o,o,o,B.C,o,B.ha,o,o,new A.bd(A.p(12),B.A),o,o,o)),B.M,A.dk(D.ejL,o,o,o,new C.caS(p),o,A.hz(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,G.jW,o,o,o,o,o,o,o,o,o,o))],s),B.n,o,B.d,B.E,0,B.i)}else{w=x.p
v=A.a([A.aR(A.r(o,o,B.h,o,o,new A.u(B.a2.j(0.4),o,o,A.p(999),o,o,B.k),o,6,o,o,o,o,o,44),o,o,o),B.aE,D.eaj,B.M,D.ef3,B.J,D.eea,B.M],w)
for(q=0;q<6;++q)v.push(new A.C(P.kr,new A.aV(B.F,B.d,B.e,B.j,o,B.i,o,0,A.a([A5.OU,B.O,new A.aO(1,B.P,A.d(D.cQj[q],o,o,o,o,o,o,o,o,o),o)],w),o),o))
v.push(B.z)
v.push(D.e8Q)
v.push(B.aE)
w=p.e?o:p.gZv()
u=B.dN.j(0.5)
u=A.hj(o,o,o,o,o,o,o,o,o,B.dN,o,B.ha,o,o,new A.bd(A.p(12),B.A),new A.as(u,1,B.D,-1),o,o,o,o)
v.push(A.fo(p.e?D.dOv:D.eaF,o,w,u))
v.push(B.M)
w=p.e?o:new C.caT(p)
v.push(A.dk(B.o4,o,o,o,w,o,A.hz(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,G.jW,o,o,o,o,o,o,o,o,o,o)))
v=A.x(v,B.n,o,B.d,B.E,0,B.i)
w=v}return A.cg(!0,new A.C(new A.O(20,12,20,20+m.f.d),A.dF(w,o,B.G,o,o,o,o,!1,B.B),o),B.W,!0)}}
C.a6h.prototype={
K(){return new C.aIg(null,null)}}
C.aIg.prototype={
p(){var w=this.d
if(w!=null)w.p()
this.b5g()},
A(d){var w,v=this,u=null,t=!(A.m7(d).a&&!A.ac(d,B.aw,x.w).w.ax),s=v.d
if(s==null)s=v.d=A.ct(u,Ax.iF,u,1,u,v)
if(t)s.sB(0,1)
else{w=s.r
if(!(w!=null&&w.a!=null)){w=s.x
w===$&&A.f()
w=w===0}else w=!1
if(w)s.ci(0)}v.a.toString
return new A.aa(159.6,113.4,A.dl(s,new C.c_i(v,s,t),u,u),D.f9I)}}
C.aIf.prototype={
aM(d,e){var w,v,u,t,s,r,q,p,o
$.aH()
w=A.b3()
for(v=e.a,u=this.b,t=e.b,s=d.c,r=0;r<26;++r){q=B.m.a4(r*37,100)
p=B.m.a4(r,7)/14
o=B.l.U((u-p)/(1-p),0,1)
w.r=D.cQe[B.m.a4(r,5)].j((1-o)*0.95).gB(0)
J.bJ(s.save())
s.translate(v*(0.06+0.88*(q/100)),t*(0.05+0.85*o))
s.rotate((o*4+r)*180/3.141592653589793,0,0)
d.dk(A.eq(B.N,4,7),w)
s.restore()}},
cL(d){return d.b!==this.b}}
C.aoE.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bV()
this.bT()
this.cV()}}
var z=a.updateTypes(["a9<~>()","c(c)","~()","~(o)","QT(D)","hU(D)","St(D)","bH(NZ)"])
C.dH8.prototype={
$1(d){var w,v,u,t,s
for(w=this.a,v=d+1,u=0,t=0;t<d;++t)u+=A.eT(w[t],null,null)*(v-t)
s=B.m.a4(u*10,11)
return s===10?0:s},
$S:57}
C.bIV.prototype={
$1(d){var w=d==null?null:B.b.q(J.a1(d))
if(w==null)w=""
return w.length===0?null:w},
$S:292}
C.cVl.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cVm.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cVj.prototype={
$0(){var w=this.a
w.ay=!0
w.ch=!1},
$S:0}
C.cVk.prototype={
$0(){return this.a.ch=!0},
$S:0}
C.cVi.prototype={
$1(d){var w,v,u,t,s=this.b
if(s.c==null||s.ay||s.ch)return
w=this.a;++w.a
v=this.c
u=v.aak(s.rC())
if(u==null)return
if(u.a<=0){s.l(new C.cVg(s))
s.Ph()
return}s.l(new C.cVh(s,u))
if(B.m.a4(w.a,5)!==0||s.dx)return
w=s.rC()
t=v.e
if(t!=null&&!t.hm(w)){s.Ph()
return}s.H0(v)},
$S:42}
C.cVg.prototype={
$0(){return this.a.fr=B.a_},
$S:0}
C.cVh.prototype={
$0(){return this.a.fr=this.b},
$S:0}
C.cVd.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cVe.prototype={
$0(){var w,v,u,t=this.b,s=t.cx=this.c
t.fx=this.a.a
w=t.ay=!1
v=t.rC()
u=s.e
t.ch=u!=null?!u.hm(v):w
t.fr=s.aak(t.rC())},
$S:0}
C.cVf.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cV8.prototype={
$0(){return this.a.CW=!0},
$S:0}
C.cV9.prototype={
$0(){return this.a.CW=!1},
$S:0}
C.cVb.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.cVc.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cVa(w))},
$S:0}
C.cVa.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cV7.prototype={
$1(d){var w=this.a?d.toUpperCase():d,v=this.b
if(v!=null)w=v.$1(w)
if(w!==d)this.c.cb(0,new A.em(w,A.te(B.as,w.length),B.cs))},
$S:3}
C.cV3.prototype={
$1(d){var w=A.S("\\D",!0,!1,!1,!1)
return A.a6(d,w,"")},
$S:7}
C.cV4.prototype={
$1(d){var w=this.a
return w.l(new C.cV2(w,d))},
$S:357}
C.cV2.prototype={
$0(){var w=this.b
if(w==null)w=1
return this.a.as=w},
$S:0}
C.cV5.prototype={
$0(){var w=this.a.c
w.toString
A.ad(w,!1).aH(!0)
return null},
$S:0}
C.cV6.prototype={
$3(d,e,f){return D.dNZ},
$S:58}
C.b5a.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.dhb.prototype={
$0(){var w=this.a
w.f=this.b
w.r=this.c
w.y=w.w=!1},
$S:0}
C.dhc.prototype={
$0(){var w=this.a
w.w=!1
w.y=!0},
$S:0}
C.dh5.prototype={
$0(){return this.a.e=this.b.a},
$S:0}
C.dh6.prototype={
$0(){return this.a.x=!0},
$S:0}
C.dh7.prototype={
$1(d){this.a.a.toString
return new C.QT(this.b,this.c.b,null,null)},
$S:z+4}
C.dh8.prototype={
$0(){return this.a.x=!1},
$S:0}
C.dha.prototype={
$1(d){var w=null,v=A.p(24),u=A.r(w,D.bvg,B.h,w,w,new A.u(B.o.j(0.15),w,w,w,w,w,B.af),w,72,w,w,w,w,w,72),t=this.b
return A0.nB(w,B.y,A.x(A.a([u,B.J,D.emb,B.M,A.d(this.a?"Plano ativo: "+t:"Pagamento recebido: "+t+". A ativa\xe7\xe3o pode levar alguns instantes para aparecer na conta.",w,w,w,w,w,B.bM,B.I,w,w),B.aE,A.cp(D.end,w,new C.dh9(d),A.bN(B.o,w,w,w,w,w,w,B.ha,w,w,new A.bd(A.p(12),B.A),w,w,w))],x.p),B.j,w,B.d,B.E,0,B.i),w,new A.bd(v,B.A),w)},
$S:z+5}
C.dh9.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.dhh.prototype={
$2(d,e){return B.V},
$S:11}
C.dhg.prototype={
$2(d,e){var w,v=D.c9y[e],u=x.w
u=A.ac(d,B.T,u).w.a.a*0.85>420?420:A.ac(d,B.T,u).w.a.a*0.85
w=this.a
return new A.aa(u,null,new C.aHP(v,w.e===v.a,w.x,new C.dhe(w,v),new C.dhf(w,v),null),null)},
$S:11}
C.dhe.prototype={
$0(){var w=this.a
return w.l(new C.dhd(w,this.b))},
$S:0}
C.dhd.prototype={
$0(){return this.a.e=this.b.a},
$S:0}
C.dhf.prototype={
$0(){return this.a.Gs(this.b)},
$S:0}
C.bYf.prototype={
$0(){return A.dy(this.a)},
$S:0}
C.dcl.prototype={
$0(){return this.a.f=!0},
$S:0}
C.dcm.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dcn.prototype={
$0(){return this.a.e=E.FN},
$S:0}
C.dco.prototype={
$0(){return this.a.f=!1},
$S:0}
C.dck.prototype={
$1(d){var w=this.a.a
return new C.St(w.c,w.d,w.e,null)},
$S:z+6}
C.dcq.prototype={
$0(){var w=this.b,v=this.a
w.l(new C.dcp(v,w))
if(v.a==="historico")w.a_9()},
$S:0}
C.dcp.prototype={
$0(){return this.b.d=this.a.a},
$S:0}
C.caV.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.caU(w,d))},
$S:z+7}
C.caU.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.caW.prototype={
$1(d){},
$S:33}
C.caL.prototype={
$0(){return this.a.e=!0},
$S:0}
C.caM.prototype={
$0(){return this.a.e=!1},
$S:0}
C.caN.prototype={
$0(){return this.a.e=!0},
$S:0}
C.caO.prototype={
$0(){return this.a.e=!1},
$S:0}
C.caR.prototype={
$0(){A.ad(this.a,!1).aH(!1)
return null},
$S:0}
C.caS.prototype={
$0(){var w=this.a
return w.l(new C.caQ(w))},
$S:0}
C.caQ.prototype={
$0(){return this.a.d=!0},
$S:0}
C.caT.prototype={
$0(){var w=this.a
return w.l(new C.caP(w))},
$S:0}
C.caP.prototype={
$0(){return this.a.d=!1},
$S:0}
C.c_i.prototype={
$2(d,e){var w,v,u,t=null,s=this.b.x
s===$&&A.f()
w=this.c
v=w?1:B.BH.ar(0,B.l.U(s,0,1))
u=A.a([],x.p)
if(!w)u.push(A.cW(0,A.eW(t,t,D.f6h,new C.aIf(s,t),B.b_),t,0,0,0))
this.a.a.toString
u.push(A.hQ(B.x,A.r(t,A.al(N.dp,B.f,t,t,t,46.2),B.h,t,t,new A.u(B.aj,t,t,t,t,t,B.af),t,84,t,t,t,t,t,84),t,v,t,t))
return new A.aN(B.x,t,B.Z,B.v,u,t)},
$S:69};(function aliases(){var w=C.apC.prototype
w.b6n=w.p
w=C.aoE.prototype
w.b5g=w.p})();(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(C,"eLn","ePv",1)
w(C,"ec_","ePx",1)
w(C,"eLo","ePw",1)
w(C,"eLq","ePz",1)
w(C,"eLp","ePy",1)
var t
v(t=C.amh.prototype,"gaz0","az1",2)
u(t,"gbQx","aLG",3)
v(t,"gaG7","bF2",2)
v(t,"gbFe","Is",0)
v(t,"gaBF","C5",0)
v(t,"gaz_","a_5",0)
v(t,"gbkF","a_f",0)
v(C.amU.prototype,"gaeu","k_",0)
v(t=C.amI.prototype,"gauy","Yh",0)
v(t,"gb9N","Yl",0)
v(t,"gZv","q9",0)
v(C.ahn.prototype,"gZv","q9",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.bY,[C.dH8,C.bIV,C.cVi,C.cV7,C.cV3,C.cV4,C.cV6,C.dh7,C.dha,C.dck,C.caV,C.caW])
v(A.Q,[C.b8S,C.abN,C.bIU,C.Ya])
u(C.NY,A.fg)
u(C.akj,A.iP)
v(A.X,[C.QT,C.yQ,C.adr,C.St,C.a6h])
v(A.a7,[C.apC,C.amU,C.amI,C.ahn,C.aoE])
u(C.amh,C.apC)
v(A.ck,[C.cVl,C.cVm,C.cVj,C.cVk,C.cVg,C.cVh,C.cVd,C.cVe,C.cVf,C.cV8,C.cV9,C.cVb,C.cVc,C.cVa,C.cV2,C.cV5,C.b5a,C.dhb,C.dhc,C.dh5,C.dh6,C.dh8,C.dh9,C.dhe,C.dhd,C.dhf,C.bYf,C.dcl,C.dcm,C.dcn,C.dco,C.dcq,C.dcp,C.caU,C.caL,C.caM,C.caN,C.caO,C.caR,C.caS,C.caQ,C.caT,C.caP])
v(A.a_,[C.aRY,C.mr,C.fS,C.aHP,C.aHq,C.S_,C.SP])
v(A.cK,[C.dhh,C.dhg,C.c_i])
u(C.aIg,C.aoE)
u(C.aIf,A.kr)
w(C.apC,A.er)
w(C.aoE,A.er)})()
A.bF(b.typeUniverse,JSON.parse('{"QT":{"X":[],"m":[]},"akj":{"h3":[]},"amh":{"a7":["QT"]},"aRY":{"a_":[],"m":[]},"adr":{"X":[],"m":[]},"St":{"X":[],"m":[]},"mr":{"a_":[],"m":[]},"fS":{"a_":[],"m":[]},"yQ":{"X":[],"m":[]},"amU":{"a7":["yQ"]},"aHP":{"a_":[],"m":[]},"aHq":{"a_":[],"m":[]},"amI":{"a7":["adr"]},"S_":{"a_":[],"m":[]},"SP":{"a_":[],"m":[]},"ahn":{"a7":["St"]},"a6h":{"X":[],"m":[]},"aIg":{"a7":["a6h"]},"aIf":{"b7":[]}}'))
var y={d:"https://apps.apple.com/account/subscriptions",a:"https://play.google.com/store/account/subscriptions"}
var x=(function rtii(){var w=A.K
return{c:w("kN<o>"),A:w("NY"),x:w("a9<~>"),V:w("q<bv>"),W:w("q<F>"),I:w("q<kN<o>>"),L:w("q<+(c,c)>"),s:w("q<c>"),a:w("q<JT>"),B:w("q<ci>"),p:w("q<m>"),P:w("V<c,@>"),f:w("V<@,@>"),w:w("d5"),b:w("bH"),q:w("abN"),N:w("c"),O:w("z<c>"),J:w("fl"),y:w("A"),z:w("@"),S:w("o"),_:w("NY?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.qx=new A.F(1,0.3607843137254902,0.11372549019607843,0.16862745098039217,B.q)
D.aGD=new A.as(D.qx,1,B.D,-1)
D.aNy=new C.mr("Assinatura Premium",B.h5,null,B.o,null,null)
D.eco=new A.E("Seu plano Premium j\xe1 est\xe1 ativo.",null,B.eN,null,null,null,null,null,null,null,null)
D.aPd=new A.cV(B.x,null,null,D.eco,null)
D.ejP=new A.E("Este c\xf3digo PIX expirou",null,B.iZ,null,null,null,null,null,null,null,null)
D.aPf=new A.cV(B.x,null,null,D.ejP,null)
D.ehD=new A.E("Voc\xea ter\xe1 10 minutos para pagar depois de gerar o c\xf3digo. O Premium s\xf3 libera ap\xf3s a confirma\xe7\xe3o do pagamento.",null,B.bD,B.I,null,null,null,null,null,null,null)
D.aPk=new A.cV(B.x,null,null,D.ehD,null)
D.e3f=new A.t(!0,null,null,"PlusJakartaSans",null,null,18,B.an,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8r=new A.E("D\xfavidas frequentes",null,D.e3f,null,null,null,null,null,null,null,null)
D.aPp=new A.cV(B.x,null,null,D.e8r,null)
D.aZ1=new C.a6h(null)
D.aPs=new A.cV(B.x,null,null,D.aZ1,null)
D.efm=new A.E("Pagamento confirmado!",null,B.iZ,null,null,null,null,null,null,null,null)
D.aPN=new A.cV(B.x,null,null,D.efm,null)
D.edn=new A.E("Use o c\xf3digo copia e cola abaixo para pagar.",null,B.eN,B.I,null,null,null,null,null,null,null)
D.aPR=new A.cV(B.x,null,null,D.edn,null)
D.edJ=new A.E("O prazo para pagar acabou e ele n\xe3o recebe mais pagamento. Se voc\xea j\xe1 pagou, confira agora. Se n\xe3o pagou, gere um c\xf3digo novo.",null,B.eN,B.I,null,null,null,null,null,null,null)
D.aQ7=new A.cV(B.x,null,null,D.edJ,null)
D.xB=new A.F(1,0.16862745098039217,0.06666666666666667,0.09411764705882353,B.q)
D.YL=new A.F(1,0.788235294117647,0.0784313725490196,0.22745098039215686,B.q)
D.m4=new A.F(1,1,0.44313725490196076,0.5529411764705883,B.q)
D.b23=new A.O(0,24,0,48)
D.b2H=new A.O(12,8,16,4)
D.b3_=new A.O(16,0,16,18)
D.b36=new A.O(16,10,16,18)
D.a0T=new C.NY(0,"aguardando")
D.a0U=new C.NY(1,"confirmado")
D.DJ=new C.NY(2,"expirado")
D.e07=new A.t(!0,null,null,"PlusJakartaSans",null,null,22,B.an,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efv=new A.E("Assinatura",null,D.e07,null,null,null,null,null,null,null,null)
D.ekD=new A.E("Gerencie seu plano e a renova\xe7\xe3o",null,O.mO,null,null,null,null,null,null,null,null)
D.c93=w([D.efv,B.aF,D.ekD],x.p)
D.aXi=new A.ea(B.B,B.d,B.e,B.n,null,B.i,null,0,D.c93,null)
D.b6O=new A.aO(1,B.P,D.aXi,null)
D.Oi=new A.af(61327,"MaterialIcons",!1)
D.bob=new A.af(62537,"MaterialIcons",!1)
D.aSY=new A.F(1,0.8784313725490196,0.6352941176470588,0.23529411764705882,B.q)
D.boU=new A.a4(D.bob,64,D.aSY,null,null,null)
D.bph=new A.a4(B.h5,26,D.m4,null,null,null)
D.bqv=new A.a4(Af.Og,16,null,null,null,null)
D.bqH=new A.a4(B.cX,19,B.bu,null,null,null)
D.brw=new A.a4(N.dp,14,B.o,null,null,null)
D.bsO=new A.a4(Ae.v3,18,D.m4,null,null,null)
D.bth=new A.a4(Ak.e8,18,D.m4,null,null,null)
D.btm=new A.a4(B.iL,16,D.m4,null,null,null)
D.buw=new A.a4(B.el,16,B.a2,null,null,null)
D.bvg=new A.a4(A1.v6,36,B.o,null,null,null)
D.bvs=new A.a4(B.dR,32,B.o,null,null,null)
D.bvM=new A.a4(Ab.nD,20,B.ai,null,null,null)
D.du2=new A.Y("Para quem \xe9 Estudos Jur\xeddicos?","Estudos Jur\xeddicos \xe9 feito para estudantes de Direito, concurseiros e advogados que precisam de agilidade no dia a dia jur\xeddico. Consulte qualquer lei atualizada em segundos, tire d\xfavidas com IA jur\xeddica 24h, gere resumos autom\xe1ticos, ou\xe7a leis inteiras narradas, estude com flashcards e mapas mentais, acompanhe novidades legislativas em tempo real e leve toda a biblioteca no bolso, na faculdade, no trabalho, no f\xf3rum ou revisando para a pr\xf3xima prova.")
D.dwZ=new A.Y("Posso cancelar quando quiser?","Nos planos mensal e anual, sim. O cancelamento \xe9 feito direto na sua conta, sem burocracia, e voc\xea mant\xe9m o acesso Premium at\xe9 o fim do per\xedodo pago. O vital\xedcio \xe9 pagamento \xfanico, sem renova\xe7\xe3o para cancelar.")
D.dxq=new A.Y("O pagamento \xe9 seguro?","O pagamento \xe9 processado pelo Asaas, por PIX ou cart\xe3o, com criptografia SSL. Os dados do cart\xe3o v\xe3o s\xf3 para essa cobran\xe7a e n\xe3o ficam salvos no aplicativo.")
D.duO=new A.Y("Funciona em v\xe1rios dispositivos?","Sim. Sua assinatura sincroniza no App, no Desktop e na Web, estude onde e quando quiser, do mesmo jeito.")
D.bZ9=w([D.du2,D.dwZ,D.dxq,D.duO],x.L)
D.dAv=new A.aG(B.fu,"IA Jur\xeddica Ilimitada","Tire d\xfavidas 24/7 sem limite di\xe1rio.")
D.dAF=new A.aG(B.r5,"Desktop, Web e Mobile","Tudo sincronizado + 20 recursos exclusivos.")
D.dC5=new A.aG(B.kC,"Quest\xf5es OAB","Corre\xe7\xe3o detalhada por IA em segundos.")
D.dBG=new A.aG(Aj.v0,"Narra\xe7\xe3o de Leis","Voz humana para ouvir leis inteiras.")
D.dCx=new A.aG(B.ea,"Radar Legislativo","Alertas de PLs e decis\xf5es em tempo real.")
D.dzU=new A.aG(B.r4,"Biblioteca Premium","Ebooks e materiais completos liberados.")
D.dCt=new A.aG(B.el,"Sem an\xfancios","Zero interrup\xe7\xf5es durante o estudo.")
D.dA6=new A.aG(B.dR,"Suporte priorit\xe1rio","Atendimento r\xe1pido pela equipe Estudos Jur\xeddicos.")
D.c4c=w([D.dAv,D.dAF,D.dC5,D.dBG,D.dCx,D.dzU,D.dCt,D.dA6],A.K("q<+(af,c,c)>"))
D.dxR=new A.Y("beneficios","Benef\xedcios")
D.dtd=new A.Y("historico","Hist\xf3rico")
D.dyu=new A.Y("pagamento","Pagamento")
D.c4A=w([D.dxR,D.dtd,D.dyu],x.L)
D.dqx=new C.Ya("mensal","Mensal","R$ 29,90","/m\xeas","Cobrado mensalmente",null)
D.dqy=new C.Ya("anual","Anual","R$ 99,90","/ano","Equivalente a R$ 8,33/m\xeas, cobrado anualmente","-72%")
D.dqz=new C.Ya("vitalicio","Vital\xedcio","R$ 149,90","","Pagamento \xfanico, sem renova\xe7\xe3o","SEM RENOVA\xc7\xc3O")
D.c9y=w([D.dqx,D.dqy,D.dqz],A.K("q<Ya>"))
D.cqd=w(["creditCardExpirationDate"],x.s)
D.cqe=w(["creditCardName"],x.s)
D.cqf=w(["creditCardNumber"],x.s)
D.cqg=w(["creditCardSecurityCode"],x.s)
D.dvB=new A.Y(B.c1,"Vade Mecum completo, todas as leis em vigor, sempre atualizadas")
D.dvN=new A.Y(B.fK,"Horus 24h no WhatsApp, assistente jur\xeddico com todas as fun\xe7\xf5es")
D.dw7=new A.Y(B.fu,"IA jur\xeddica ilimitada, tire d\xfavidas, gere pe\xe7as e estude sem parar")
D.dy0=new A.Y(B.r4,"Biblioteca profissional com +200 livros e ebooks jur\xeddicos")
D.dzC=new A.Y(B.cY,"Narra\xe7\xe3o nativa, ou\xe7a leis inteiras com voz humana")
D.dux=new A.Y(B.bU,"Resumos autom\xe1ticos por IA de leis, artigos e livros")
D.dw5=new A.Y(B.dR,"Fun\xe7\xf5es do artigo, explicar, mapa mental, flashcards e mais")
D.dw8=new A.Y(B.r5,"Acesso completo no Desktop, Web e App sincronizados")
D.dvb=new A.Y(B.el,"Radar Legislativo em tempo real, nenhuma novidade escapa")
D.dxy=new A.Y(B.ia,"Uso profissional liberado, advogados, servidores e concurseiros")
D.dzi=new A.Y(Au.uV,"Sem an\xfancios, suporte priorit\xe1rio e atualiza\xe7\xf5es antecipadas")
D.cu8=w([D.dvB,D.dvN,D.dw7,D.dy0,D.dzC,D.dux,D.dw5,D.dw8,D.dvb,D.dxy,D.dzi],A.K("q<+(af,c)>"))
D.cFJ=w(["postalCode"],x.s)
D.dy3=new A.Y("Como cancelo minha assinatura?","Em Cancelar renova\xe7\xe3o, no cart\xe3o do plano ou na aba Pagamento, voc\xea cancela a qualquer momento. Nenhuma cobran\xe7a nova \xe9 gerada e voc\xea mant\xe9m acesso Premium at\xe9 o fim do per\xedodo pago.")
D.dtE=new A.Y("Vou perder minhas anota\xe7\xf5es se cancelar?","N\xe3o. Anota\xe7\xf5es, grifos e hist\xf3rico ficam salvos permanentemente na sua conta.")
D.dyg=new A.Y("Quando a pr\xf3xima cobran\xe7a acontece?","Na data de renova\xe7\xe3o exibida acima.")
D.cI3=w([D.dy3,D.dtE,D.dyg],x.L)
D.cKr=w(["telephoneNumber"],x.s)
D.cQe=w([B.ai,B.o,B.bu,AC.cp,B.bs],x.W)
D.cQj=w(["IA Jur\xeddica ilimitada 24/7","Quest\xf5es OAB com corre\xe7\xe3o por IA","Narra\xe7\xe3o humana de leis inteiras","Radar Legislativo em tempo real","Biblioteca completa de ebooks","+20 recursos Premium exclusivos"],x.s)
D.d7H={mensal:0,anual:1,vitalicio:2}
D.akJ=new A.a3(D.d7H,[29.9,99.9,149.9],A.K("a3<c,U>"))
D.eaw=new A.E("Nenhum registro anterior.",null,B.bM,null,null,null,null,null,null,null,null)
D.aPA=new A.cV(B.x,null,null,D.eaw,null)
D.ddS=new A.C(T.ks,D.aPA,null)
D.awF=new A.t(!0,null,null,"PlusJakartaSans",null,null,14,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ed_=new A.E("PERGUNTAS FREQUENTES",null,D.awF,null,null,null,null,null,null,null,null)
D.ckg=w([Aw.a3k,B.O,D.ed_],x.p)
D.dHB=new A.aV(B.F,B.d,B.e,B.j,null,B.i,null,0,D.ckg,null)
D.dew=new A.C(Av.y4,D.dHB,null)
D.ebS=new A.E("Carregando\u2026",null,B.bM,null,null,null,null,null,null,null,null)
D.aPh=new A.cV(B.x,null,null,D.ebS,null)
D.deN=new A.C(T.ks,D.aPh,null)
D.enc=new A.E("Escolha o plano ideal e aprove sem barreiras.",null,B.eN,B.I,null,null,null,null,null,null,null)
D.deO=new A.C(B.cc,D.enc,null)
D.dfi=new A.C(B.cc,At.P6,null)
D.ecw=new A.E("Processando\u2026",null,null,null,null,null,null,null,null,null,null)
D.cGr=w([B.lH,B.O,D.ecw],x.p)
D.dH2=new A.aV(B.F,B.am,B.e,B.j,null,B.i,null,0,D.cGr,null)
D.e8T=new A.E("Processando...",null,null,null,null,null,null,null,null,null,null)
D.c_j=w([B.lH,B.O,D.e8T],x.p)
D.dH9=new A.aV(B.F,B.am,B.e,B.j,null,B.i,null,0,D.c_j,null)
D.e9r=new A.E("Gerando PIX...",null,null,null,null,null,null,null,null,null,null)
D.cgf=w([B.lH,B.O,D.e9r],x.p)
D.dHm=new A.aV(B.F,B.am,B.e,B.j,null,B.i,null,0,D.cgf,null)
D.btR=new A.a4(B.mb,14,B.a2,null,null,null)
D.em_=new A.E("Criptografia SSL, processado por Asaas",null,B.bD,B.I,null,null,null,null,null,null,null)
D.b99=new A.bO(1,B.al,D.em_,null)
D.cyw=w([D.btR,B.aS,D.b99],x.p)
D.dHw=new A.aV(B.F,B.am,B.e,B.j,null,B.i,null,0,D.cyw,null)
D.dNR=new A.aa(12,12,Y.C3,null)
D.eif=new A.E("Aguardando confirma\xe7\xe3o do pagamento. O Premium s\xf3 libera depois que ele confirmar.",null,B.bD,B.I,null,null,null,null,null,null,null)
D.b9b=new A.bO(1,B.al,D.eif,null)
D.c7O=w([D.dNR,B.O,D.b9b],x.p)
D.dHK=new A.aV(B.F,B.am,B.e,B.j,null,B.i,null,0,D.c7O,null)
D.ed5=new A.E("TUDO QUE VOC\xca DESBLOQUEIA",null,D.awF,null,null,null,null,null,null,null,null)
D.cLB=w([K.a3J,B.O,D.ed5],x.p)
D.dI4=new A.aV(B.F,B.d,B.e,B.j,null,B.i,null,0,D.cLB,null)
D.elU=new A.E("4.9 \xb7 Nota m\xe1xima na Play Store",null,B.bD,null,null,null,null,null,null,null,null)
D.cg6=w([H.ra,H.ra,H.ra,H.ra,H.ra,B.O,D.elU],x.p)
D.dI5=new A.aV(B.F,B.am,B.e,B.j,null,B.i,null,0,D.cg6,null)
D.bpZ=new A.a4(B.ia,12,B.o,null,null,null)
D.awk=new A.t(!0,B.a2,null,null,null,null,11,B.Y,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ens=new A.E("USO PROFISSIONAL",null,D.awk,null,null,null,null,null,null,null,null)
D.cJX=w([D.bpZ,B.aS,D.ens],x.p)
D.dI9=new A.aV(B.F,B.d,B.E,B.j,null,B.i,null,0,D.cJX,null)
D.d6c={OVERDUE:0,EXPIRED:1,CANCELLED:2,CANCELED:3,DELETED:4,REFUNDED:5,CHARGEBACK_REQUESTED:6,CHARGEBACK_DISPUTE:7}
D.dLb=new A.c5(D.d6c,8,A.K("c5<c>"))
D.bmt=new A.af(58614,"MaterialIcons",!1)
D.btX=new A.a4(D.bmt,96,B.C,null,null,null)
D.dNZ=new A.aa(208,208,D.btX,null)
D.aQr=new A.hJ(2,null,null,null,null,B.dN,null,null,null,null)
D.dOv=new A.aa(18,18,D.aQr,null)
D.buJ=new A.a4(D.Oi,16,null,null,null,null)
D.dQw=new I.JT("Cart\xe3o",D.buJ,null)
D.boJ=new A.af(984645,"MaterialIcons",!1)
D.bwU=new A.a4(D.boJ,16,null,null,null,null)
D.dQx=new I.JT("PIX",D.bwU,null)
D.auz=new C.yQ(null,null)
D.dS1=new A.a_c(2,"characters")
D.dU7=new A.t(!0,null,null,"PlusJakartaSans",null,null,30,B.fe,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dUv=new A.t(!0,B.f,null,null,null,null,10,B.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dVR=new A.t(!0,B.ey,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dW0=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,24,B.fe,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXF=new A.t(!0,null,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dXP=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,21,B.an,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYJ=new A.t(!0,null,null,null,null,null,14,B.Y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e1E=new A.t(!0,B.a2,null,null,null,null,11,null,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2s=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,40,B.an,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2K=new A.t(!0,B.o,null,"PlusJakartaSans",null,null,15,B.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8k=new A.E("Falha na cobran\xe7a",null,Ac.c_,null,null,null,null,null,null,null,null)
D.e8H=new A.E("Parcelas",null,B.bD,null,null,null,null,null,null,null,null)
D.e8Q=new A.E("Suas anota\xe7\xf5es, grifos, favoritos e hist\xf3rico ficam salvos permanentemente na sua conta, mesmo ap\xf3s o cancelamento.",null,A6.IS,null,null,null,null,null,null,null,null)
D.eaj=new A.E("Cancelar a renova\xe7\xe3o?",null,A4.TK,null,null,null,null,null,null,null,null)
D.eaF=new A.E("Sim, cancelar renova\xe7\xe3o",null,null,null,null,null,null,null,null,null,null)
D.eaL=new A.E("J\xe1 paguei, conferir agora",null,null,null,null,null,null,null,null,null,null)
D.awW=new A.E("Ver planos",null,null,null,null,null,null,null,null,null,null)
D.ebw=new A.E("Suporte",null,null,null,null,null,null,null,null,null,null)
D.eby=new A.E("dias evoluindo com Premium",null,O.mO,null,null,null,null,null,null,null,null)
D.e25=new A.t(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecb=new A.E("Ao cancelar a renova\xe7\xe3o, nenhuma cobran\xe7a nova ser\xe1 gerada. Seu Premium continua at\xe9 o fim do per\xedodo j\xe1 pago e depois volta ao plano gratuito.",null,D.e25,null,null,null,null,null,null,null,null)
D.eda=new A.E("Sua jornada no Estudos Jur\xeddicos",null,A3.IF,null,null,null,null,null,null,null,null)
D.eea=new A.E("Depois do per\xedodo pago, voc\xea perde:",null,B.c2,null,null,null,null,null,null,null,null)
D.een=new A.E("Continuar com Premium",null,null,null,null,null,null,null,null,null,null)
D.ef3=new A.E("Nenhuma cobran\xe7a nova ser\xe1 gerada. Voc\xea mant\xe9m o Premium at\xe9 o fim do per\xedodo j\xe1 pago e depois volta ao plano gratuito.",null,B.AC,null,null,null,null,null,null,null,null)
D.efY=new A.E("Voltar ao app",null,null,null,null,null,null,null,null,null,null)
D.ehx=new A.E("Alterar forma de pagamento",null,null,null,null,null,null,null,null,null,null)
D.ejL=new A.E("Ainda quero cancelar a renova\xe7\xe3o",null,null,null,null,null,null,null,null,null,null)
D.dZ1=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,26,B.fe,null,-0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.elQ=new A.E("ESTUDE SEM LIMITES",null,D.dZ1,null,null,null,null,null,null,null,null)
D.e04=new A.t(!0,null,null,"PlusJakartaSans",null,null,22,B.an,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emb=new A.E("Voc\xea agora tem Estudos Jur\xeddicos Premium.",null,D.e04,B.I,null,null,null,null,null,null,null)
D.end=new A.E("Come\xe7ar a estudar",null,null,null,null,null,null,null,null,null,null)
D.f6h=new A.z("confirmacao-confetes",x.O)
D.f9I=new A.z("confirmacao-check-confetes",x.O)
D.fax=new A.z("suporte-assinatura",x.O)
D.fcD=new A.z("aviso-empilhado-estudos",x.O)
D.fgF=new C.aHq(null)
D.fht=new C.S_(B.kD,"Teste de 3 dias",null)
D.blY=new A.af(57470,"MaterialIcons",!1)
D.fhu=new C.S_(D.blY,"Vital\xedcio",null)
D.fhv=new C.S_(B.dR,"Concedido",null)
D.azC=new C.aRY(null)})()};
(a=>{a["nzagEYOa+doqL412Baxj1CuUV1c="]=a.current})($__dart_deferred_initializers__);