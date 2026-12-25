((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,X,L,Y,I,Z,A_,A0,A1,A2,A3,A4,A5,M,A6,A7,P,A8,A9,Aa,Ab,N,Ac,Ad,Ae,Af,K,Ag,Q,Ah,Ai,R,Aj,S,Ak,C={
eP4(d){var w,v,u=A.R("\\D",!0,!1,!1,!1),t=A.a6(d,u,""),s=t.length>16?B.b.Z(t,0,16):t,r=A.a([],x.s)
for(u=s.length,w=0;w<u;w=v){v=w+4
r.push(B.b.Z(s,w,v>u?u:v))}return B.c.a3(r," ")},
eP6(d){var w=A.R("\\D",!0,!1,!1,!1),v=A.a6(d,w,""),u=v.length>11?B.b.Z(v,0,11):v
w=u.length
if(w<=3)return u
if(w<=6)return B.b.Z(u,0,3)+"."+B.b.az(u,3)
if(w<=9)return B.b.Z(u,0,3)+"."+B.b.Z(u,3,6)+"."+B.b.az(u,6)
return B.b.Z(u,0,3)+"."+B.b.Z(u,3,6)+"."+B.b.Z(u,6,9)+"-"+B.b.az(u,9)},
eP5(d){var w=A.R("\\D",!0,!1,!1,!1),v=A.a6(d,w,""),u=v.length>8?B.b.Z(v,0,8):v
if(u.length<=5)return u
return B.b.Z(u,0,5)+"-"+B.b.az(u,5)},
eP8(d){var w=A.R("\\D",!0,!1,!1,!1),v=A.a6(d,w,""),u=v.length>4?B.b.Z(v,0,4):v
if(u.length<=2)return u
return B.b.Z(u,0,2)+"/"+B.b.az(u,2)},
eP7(d){var w=A.R("\\D",!0,!1,!1,!1),v=A.a6(d,w,""),u=v.length>11?B.b.Z(v,0,11):v
w=u.length
if(w===0)return""
if(w<=2)return"("+u
if(w<=7)return"("+B.b.Z(u,0,2)+") "+B.b.az(u,2)
return"("+B.b.Z(u,0,2)+") "+B.b.Z(u,2,7)+"-"+B.b.az(u,7)},
dI6(d){var w,v,u=d<0?"-":"",t=B.l.aS(Math.abs(d),2).split("."),s=t[0],r=A.a([],x.s)
for(w=s.length;w>0;w=v){v=w-3
B.c.ec(r,0,B.b.Z(s,v<0?0:v,w))}return u+"R$ "+B.c.a3(r,".")+","+t[1]},
ebW(d){var w=null,v=A.R("\\D",!0,!1,!1,!1),u=A.a6(d,v,"")
if(u.length!==11)return!1
v=A.R("^(\\d)\\1{10}$",!0,!1,!1,!1)
if(v.b.test(u))return!1
v=new C.dGU(u)
return J.A(v.$1(9),A.eY(u[9],w,w))&&J.A(v.$1(10),A.eY(u[10],w,w))},
eTr(d){var w,v,u=A.R("\\D",!0,!1,!1,!1),t=A.a6(d,u,"")
u=t.length
if((u===12||u===13)&&B.b.O(t,"55"))t=B.b.az(t,2)
u=t.length
if(u!==10&&u!==11)return!1
w=A.R("^(\\d)\\1+$",!0,!1,!1,!1)
if(w.b.test(t))return!1
v=A.eY(B.b.Z(t,0,2),null,null)
if(v<11||v>99)return!1
return u===11?t[2]==="9":B.b.k("2345",t[2])},
ef3(d,e,f,g,h,i,j,k,l){var w,v,u,t=null,s="\\D",r=A.R(s,!0,!1,!1,!1)
r=A.a6(i,r,"").length
if(r<13||r>19)return"Confira o n\xfamero do cart\xe3o."
if(B.b.q(h).length<3)return"Informe o nome como est\xe1 no cart\xe3o."
r=A.R(s,!0,!1,!1,!1)
w=A.a6(l,r,"")
if(w.length!==4)return"Confira a validade do cart\xe3o."
v=A.eY(B.b.Z(w,0,2),t,t)
u=2000+A.eY(B.b.az(w,2),t,t)
r=!0
if(v>=1)if(v<=12)if(u>=A.cH(d))r=u===A.cH(d)&&v<A.cB(d)
if(r)return"Cart\xe3o vencido ou validade inv\xe1lida."
r=A.R(s,!0,!1,!1,!1)
if(A.a6(g,r,"").length>=3){r=A.R(s,!0,!1,!1,!1)
r=A.a6(g,r,"").length>4}else r=!0
if(r)return"Confira o c\xf3digo de seguran\xe7a do cart\xe3o."
if(!C.ebW(f))return"Confira o CPF do titular. Ele precisa ter 11 n\xfameros v\xe1lidos."
if(!C.eTr(k))return"Confira o celular com DDD. Exemplo: (11) 98765-4321."
r=A.R(s,!0,!1,!1,!1)
if(A.a6(e,r,"").length!==8)return"Confira o CEP."
if(B.b.q(j).length===0)return"Informe o n\xfamero do endere\xe7o do titular."
return t},
ef4(d){if(!C.ebW(d))return"Confira o CPF. Ele precisa ter 11 n\xfameros v\xe1lidos."
return null},
b_F(d){var w=D.akJ.h(0,d)
if(w==null)throw A.y(A.he(d,"planoId","Plano desconhecido"))
return w},
edw(d){var w,v=J.P(d)
if(J.A(v.h(d,"confirmed"),!0))return!0
v=v.h(d,"status")
w=v==null?null:B.b.q(J.a2(v)).toUpperCase()
return w==="CONFIRMED"||w==="RECEIVED"||w==="PAID"},
eMn(d,e){var w=e.ep(6e8)
if(d!=null&&d.oo(w))return d
return w},
eMg(d){var w,v,u
if(C.edw(d)||J.A(J.w(d,"pago"),!0))return D.a0Q
w=J.P(d)
v=w.h(d,"status")
if(D.dLN.k(0,v==null?null:B.b.q(J.a2(v)).toUpperCase()))return D.DF
v=w.h(d,"pixExpirationDate")
if(v==null)v=w.h(d,"expirationDate")
w=v==null?w.h(d,"expiresAt"):v
u=A.en(A.n(w==null?"":w))
if(u!=null){w=Date.now()
w=!u.ig(new A.aK(w,0,!1))}else w=!1
if(w)return D.DF
return D.a0P},
eKU(d,e){var w,v,u,t=null,s=(d==null?"":d).split("|")
if(s.length!==2)return t
w=A.b7(s[0],t)
v=B.b.q(s[1])
if(w==null||v.length===0)return t
u=e.d0(new A.aK(A.iu(w,0),0,!1)).a
if(u<0||u>864e8)return t
return v},
dTc(d){return new C.aka(d)},
dGU:function dGU(d){this.a=d},
b8D:function b8D(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
abH:function abH(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
NX:function NX(d,e){this.a=d
this.b=e},
aka:function aka(d){this.a=d},
bIm:function bIm(){},
bIn:function bIn(){},
QR:function QR(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
am8:function am8(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cUU:function cUU(d){this.a=d},
cUV:function cUV(d){this.a=d},
cUS:function cUS(d){this.a=d},
cUT:function cUT(d){this.a=d},
cUR:function cUR(d,e,f){this.a=d
this.b=e
this.c=f},
cUP:function cUP(d){this.a=d},
cUQ:function cUQ(d,e){this.a=d
this.b=e},
cUM:function cUM(d){this.a=d},
cUN:function cUN(d,e,f){this.a=d
this.b=e
this.c=f},
cUO:function cUO(d){this.a=d},
cUH:function cUH(d){this.a=d},
cUI:function cUI(d){this.a=d},
cUK:function cUK(d){this.a=d},
cUL:function cUL(d){this.a=d},
cUJ:function cUJ(d){this.a=d},
cUG:function cUG(d,e,f){this.a=d
this.b=e
this.c=f},
cUC:function cUC(){},
cUD:function cUD(d){this.a=d},
cUB:function cUB(d,e){this.a=d
this.b=e},
cUE:function cUE(d){this.a=d},
cUF:function cUF(){},
aRN:function aRN(d){this.a=d},
apt:function apt(){},
jX(d,e){var w,v=null,u=d.a_(x.J).f
u.UL()
w=A.p(16)
u.aJ(A.cI(v,v,v,Ad.XO,B.wf,B.v,v,A.M(A.a([D.brd,B.ad,A.Z(A.d(e,v,v,v,v,v,B.kX,v,v,v),1)],x.p),B.j,v,B.d,B.e,0,v,v),v,B.a9,10,v,D.fcW,D.b3x,v,v,v,new A.bh(w,B.bp),v,v))},
Y8:function Y8(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.w=i},
ms:function ms(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
b4V:function b4V(d){this.a=d},
fR:function fR(d,e,f){this.c=d
this.d=e
this.a=f},
yR:function yR(d,e){this.c=d
this.a=e},
amL:function amL(){var _=this
_.d=$
_.e="anual"
_.r=_.f=null
_.w=!0
_.y=_.x=!1
_.c=_.a=null},
dgY:function dgY(d,e,f){this.a=d
this.b=e
this.c=f},
dgZ:function dgZ(d){this.a=d},
dgS:function dgS(d,e){this.a=d
this.b=e},
dgT:function dgT(d){this.a=d},
dgU:function dgU(d,e,f){this.a=d
this.b=e
this.c=f},
dgV:function dgV(d){this.a=d},
dgX:function dgX(d,e){this.a=d
this.b=e},
dgW:function dgW(d){this.a=d},
dh3:function dh3(){},
dh2:function dh2(d){this.a=d},
dh0:function dh0(d,e){this.a=d
this.b=e},
dh_:function dh_(d,e){this.a=d
this.b=e},
dh1:function dh1(d,e){this.a=d
this.b=e},
aHE:function aHE(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aHf:function aHf(d){this.a=d},
bXL:function bXL(d){this.a=d},
adl:function adl(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
amz:function amz(){var _=this
_.d="beneficios"
_.e=null
_.f=!1
_.c=_.a=null},
dbP:function dbP(d){this.a=d},
dbQ:function dbQ(d,e){this.a=d
this.b=e},
dbR:function dbR(d){this.a=d},
dbS:function dbS(d){this.a=d},
dbO:function dbO(d){this.a=d},
dbU:function dbU(d,e){this.a=d
this.b=e},
dbT:function dbT(d,e){this.a=d
this.b=e},
RY:function RY(d,e,f){this.c=d
this.d=e
this.a=f},
SO:function SO(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Sr:function Sr(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahg:function ahg(){var _=this
_.e=_.d=!1
_.c=_.a=_.f=null},
caj:function caj(d){this.a=d},
cai:function cai(d,e){this.a=d
this.b=e},
cak:function cak(){},
ca9:function ca9(d){this.a=d},
caa:function caa(d){this.a=d},
cab:function cab(d){this.a=d},
cac:function cac(d){this.a=d},
caf:function caf(d){this.a=d},
cag:function cag(d){this.a=d},
cae:function cae(d){this.a=d},
cah:function cah(d){this.a=d},
cad:function cad(d){this.a=d},
a6b:function a6b(d){this.a=d},
aI5:function aI5(d,e){var _=this
_.d=null
_.cl$=d
_.au$=e
_.c=_.a=null},
bZN:function bZN(d,e,f){this.a=d
this.b=e
this.c=f},
aI4:function aI4(d,e){this.b=d
this.a=e},
aov:function aov(){}},D,F,E,Al,Am,G,An,Ao,Ap,T,H,U,Aq,Ar,As,V,At,Au,Av,Aw,Ax,Ay,Az,O,AA,AB,W
J=c[1]
A=c[0]
B=c[2]
X=c[242]
L=c[171]
Y=c[232]
I=c[749]
Z=c[456]
A_=c[493]
A0=c[532]
A1=c[359]
A2=c[349]
A3=c[384]
A4=c[939]
A5=c[415]
M=c[246]
A6=c[238]
A7=c[548]
P=c[600]
A8=c[579]
A9=c[393]
Aa=c[559]
Ab=c[277]
N=c[475]
Ac=c[980]
Ad=c[864]
Ae=c[816]
Af=c[535]
K=c[538]
Ag=c[541]
Q=c[304]
Ah=c[306]
Ai=c[533]
R=c[508]
Aj=c[383]
S=c[312]
Ak=c[696]
C=a.updateHolder(c[142],C)
D=c[946]
F=c[190]
E=c[590]
Al=c[216]
Am=c[224]
G=c[472]
An=c[838]
Ao=c[244]
Ap=c[589]
T=c[588]
H=c[647]
U=c[166]
Aq=c[646]
Ar=c[425]
As=c[631]
V=c[837]
At=c[296]
Au=c[811]
Av=c[874]
Aw=c[446]
Ax=c[323]
Ay=c[583]
Az=c[849]
O=c[338]
AA=c[985]
AB=c[969]
W=c[829]
C.b8D.prototype={}
C.abH.prototype={
gaW_(){var w=this.a
w=w==null?null:w.length!==0
return w===!0},
gaqv(){var w=this.b
w=w==null?null:w.length!==0
return w===!0},
aP_(d){var w=this,v=w.f
if(v==null)v=d
return new C.abH(w.a,w.b,w.c,w.d,C.eMn(w.e,v),v)},
aao(d){var w=this.e
return w==null?null:w.d0(d)}}
C.NX.prototype={
R(){return"EstadoPixVacatio."+this.b}}
C.aka.prototype={}
C.bIm.prototype={
Dz(d,e,f){return this.bVY(d,e,f)},
aOM(d,e){return this.Dz(d,e,!1)},
bVY(d,e,f){var w=0,v=A.l(x.N),u,t=this,s,r,q,p,o,n
var $async$Dz=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:n=t.gZY()
if(n==null)s=null
else{n=n.gaM().e.a
n=n==null?null:n.r
n=n==null?null:n.a
s=n}if(s==null)s="sem-login"
w=3
return A.b(A.bj(),$async$Dz)
case 3:r=h
q="checkout_tentativa_v1:"+s+":"+d+":"+e
if(!f){p=C.eKU(A.bg(J.w(r.a,q)),new A.aK(Date.now(),0,!1))
if(p!=null){u=p
w=1
break}}o=d+"-"+e+"-"+1000*Date.now()+"-"+$.dOl().ke(0)
w=4
return A.b(r.aP("String",q,""+Date.now()+"|"+o),$async$Dz)
case 4:u=o
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Dz,v)},
gZY(){var w,v
try{w=$.b_().b
w===$&&A.f()
return w}catch(v){return null}},
HS(d,e){return this.byx(d,e)},
byx(d,a0){var w=0,v=A.l(x.P),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$HS=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:f=r.gZY()
if(f!=null){l=f.gaM().e.a
l=(l==null?null:l.r)==null}else l=!0
if(l)throw A.y(A.aS("Fa\xe7a login para assinar"))
q=null
t=4
l=f.ax
l===$&&A.f()
w=7
return A.b(l.qX(d,a0),$async$HS)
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
j=l==null?null:J.a2(l)}else j=null
n=j
l=n
m=J.xa(l==null?"":l)
throw A.y(C.dTc(J.cf(m)&&J.aq(m)<=160?m:"Erro ao processar pagamento."))}else throw e
w=6
break
case 3:w=2
break
case 6:i=q.a
l=x.f.b(i)
if(l&&J.w(i,"error")!=null){m=B.b.q(J.a2(J.w(i,"error")))
throw A.y(C.dTc(B.b.gbz(m)&&m.length<=160?m:"Erro ao processar pagamento."))}if(q.b>=400)throw A.y(C.dTc("Erro ao processar pagamento."))
h=x.N
g=x.z
u=l?A.bQ(i,h,g):A.H(h,g)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$HS,v)},
Li(d,e,f){return this.c74(d,e,f)},
c74(a0,a1,a2){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Li=A.h(function(a3,a4){if(a3===1){t.push(a4)
w=u}for(;;)switch(w){case 0:e=s.gZY()
if(e==null)e=null
else{e=e.gaM().e.a
e=e==null?null:e.r
e=e==null?null:e.z}r=F.dL6(e==null?a1:e)
n=a0.c.split("/")
e=n.length
q=e!==0?n[0]:""
p=e>1?n[1]:""
C.b_F(a2)
o=null
u=3
e=a0.e
m=a0.f
w=6
return A.b(s.aOM(a2,"cartao"),$async$Li)
case 6:l=a4
k=a2==="vitalicio"?B.m.U(a0.x,1,12):1
j=a0.b
i=A.a6(a0.a," ","")
h=J.aq(p)===2?"20"+A.n(p):p
g=x.N
w=7
return A.b(s.HS("asaas-checkout",A.a5(["plan",a2,"email",r,"cpfCnpj",e,"phone",m,"idempotencyKey",l,"installmentCount",k,"creditCard",A.a5(["holderName",j,"number",i,"expiryMonth",q,"expiryYear",h,"ccv",a0.d],g,g),"creditCardHolderInfo",A.a5(["name",j,"email",r,"cpfCnpj",e,"postalCode",a0.r,"addressNumber",B.b.q(a0.w),"phone",m],g,g)],g,x.z)),$async$Li)
case 7:o=a4
u=1
w=5
break
case 3:u=2
d=t.pop()
w=A.a0(d) instanceof C.aka?8:10
break
case 8:w=11
return A.b(s.Dz(a2,"cartao",!0),$async$Li)
case 11:throw d
w=9
break
case 10:throw d
case 9:w=5
break
case 2:w=1
break
case 5:if(!C.edw(o))throw A.y(A.aS("Pagamento ainda n\xe3o confirmado. Ele pode estar pendente, confira sua assinatura antes de tentar de novo."))
return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Li,v)},
M6(d,e,f){return this.aXK(d,e,f)},
aXK(d,e,a0){var w=0,v=A.l(x.q),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$M6=A.h(function(a1,a2){if(a1===1)return A.i(a2,v)
for(;;)switch(w){case 0:C.b_F(a0)
s=t.gZY()
if(s==null)s=null
else{s=s.gaM().e.a
s=s==null?null:s.r
s=s==null?null:s.z}k="asaas-checkout"
j=A
i=a0
h=F.dL6(s==null?e:s)
g=d
f="idempotencyKey"
w=4
return A.b(t.aOM(a0,"pix"),$async$M6)
case 4:w=3
return A.b(t.HS(k,j.a5(["plan",i,"email",h,"cpfCnpj",g,f,a2],x.N,x.z)),$async$M6)
case 3:r=a2
s=new C.bIn()
q=J.P(r)
p=s.$1(q.h(r,"pixQrCode"))
o=s.$1(q.h(r,"pixCopyPaste"))
n=s.$1(q.h(r,"paymentId"))
s=s.$1(q.h(r,"invoiceUrl"))
m=q.h(r,"pixExpirationDate")
if(m==null)m=q.h(r,"expirationDate")
q=m==null?q.h(r,"expiresAt"):m
l=new C.abH(p,o,n,s,A.en(A.n(q==null?"":q)),null).aP_(new A.aK(Date.now(),0,!1))
if(!l.gaW_()&&!l.gaqv()&&l.d==null)throw A.y(A.aS("Erro ao gerar PIX"))
u=l
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$M6,v)},
a6V(d){return this.c0a(d)},
c0a(d){var w=0,v=A.l(x.A),u,t=this,s
var $async$a6V=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=C
w=3
return A.b(t.HS("processar-pagamento",A.a5(["action","check-pix-status","paymentId",d],x.N,x.z)),$async$a6V)
case 3:u=s.eMg(f)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a6V,v)},
a9D(d){return this.c8d(d)},
c8d(d){var w=0,v=A.l(x.H),u=this
var $async$a9D=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.Dz(d,"pix",!0),$async$a9D)
case 2:return A.j(null,v)}})
return A.k($async$a9D,v)}}
C.QR.prototype={
K(){var w=$.aD()
return new C.am8(new A.ci(B.aS,w),new A.ci(B.aS,w),new A.ci(B.aS,w),new A.ci(B.aS,w),new A.ci(B.aS,w),new A.ci(B.aS,w),new A.ci(B.aS,w),new A.ci(B.aS,w),A.H(x.N,x.x),null,null)}}
C.am8.prototype={
gZZ(){var w=this.d
if(w===$){this.a.toString
w=this.d=new C.bIm()}return w},
rA(){this.a.toString
var w=Date.now()
return new A.aK(w,0,!1)},
gazf(){var w=this
return A.a([w.e,w.f,w.r,w.w,w.x,w.y,w.z,w.Q],x.B)},
a2(){var w,v,u,t=this
t.a7()
w=L.e4j(null,0,2,t)
w.af(0,t.gaGc())
t.go!==$&&A.c_()
t.go=w
for(w=t.gazf(),v=t.gaz4(),u=0;u<8;++u)w[u].af(0,v)
F.CC("abriu_checkout",null,null,t.a.c.a)},
a2U(d){var w,v=this.id,u=v.h(0,d)
if(u!=null)return u
w=F.CC("preencheu_informacoes",d,null,this.a.c.a)
v.m(0,d,w)
return w},
az5(){var w,v,u,t,s,r,q,p,o=this
if(o.fy===0){w=o.e.a.a
v=o.f.a.a
u=o.r.a.a
t=o.w.a.a
s=o.x.a.a
r=o.y.a.a
q=o.z.a.a
p=o.Q.a.a
u=C.ef3(o.rA(),q,s,t,v,w,p,r,u)==null
w=u}else w=!1
if(w)o.a2U("cartao")
else if(o.fy===1&&C.ef4(o.x.a.a)==null)o.a2U("pix")},
aLL(d){if(this.fy===d)return
this.fy=d
this.az5()},
bFf(){var w=this.go
w===$&&A.f()
return this.aLL(w.d)},
p(){var w,v,u,t=this,s=t.cy
if(s!=null)s.T(0)
s=t.db
if(s!=null)s.T(0)
for(s=t.gazf(),w=t.gaz4(),v=0;v<8;++v){u=s[v]
u.W(0,w)
u.a1$=$.aD()
u.Y$=0}s=t.go
s===$&&A.f()
s.W(0,t.gaGc())
s.p()
t.b6v()},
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
a5=C.ef3(q.rA(),a2,e,g,k,m,a4,a0,i)
if(a5!=null){n=q.c
n.toString
C.jX(n,a5)
w=1
break}q.l(new C.cUU(q))
w=3
return A.b(q.a2U("cartao"),$async$Is)
case 3:w=4
return A.b(F.CC("enviou_pagamento","cartao",null,q.a.c.a),$async$Is)
case 4:t=6
m=q.gZZ()
k=q.a
i=k.c
k=k.d
w=9
return A.b(m.Li(new C.b8D(n.a.a,l.a.a,j.a.a,h.a.a,f.a.a,d.a.a,a1.a.a,a3.a.a,q.as),k,i.a),$async$Is)
case 9:n=q.c
if(n==null){r=[1]
w=7
break}C.jX(n,"Pagamento processado com sucesso!")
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
C.jX(n,B.b.q("Erro ao processar pagamento. "+A.n(o)))}r.push(8)
w=7
break
case 5:r=[2]
case 7:t=2
if(q.c!=null)q.l(new C.cUV(q))
w=r.pop()
break
case 8:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Is,v)},
R0(){var w=this.cy
if(w!=null)w.T(0)},
bBk(){var w,v=this
if(v.ay)return
v.R0()
v.l(new C.cUS(v))
w=v.c
w.toString
C.jX(w,"Pagamento PIX confirmado!")
v.a.toString},
ahw(){var w=this
w.R0()
if(w.c!=null&&!w.ay)w.l(new C.cUT(w))},
H1(d){return this.bkm(d)},
bkm(d){var w=0,v=A.l(x._),u,t=2,s=[],r=[],q=this,p,o,n,m
var $async$H1=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:n=d.c
if(n==null||q.dx||q.ay){u=null
w=1
break}q.dx=!0
t=4
w=7
return A.b(q.gZZ().a6V(n),$async$H1)
case 7:p=f
if(q.c==null||q.ay||q.cx!==d){u=p
r=[1]
w=5
break}if(p===D.a0Q)q.bBk()
else if(p===D.DF)q.ahw()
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
return A.k($async$H1,v)},
Po(){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$Po=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=t.cx
if(q==null||t.ay||t.ch||t.dy||t.dx){w=1
break}s=t.dy=!0
t.R0()
w=3
return A.b(t.H1(q),$async$Po)
case 3:r=e
if(t.c!=null?t.ay:s){w=1
break}if(r!==D.DF)t.ahw()
case 1:return A.j(u,v)}})
return A.k($async$Po,v)},
bxO(d){var w=this,v={}
w.R0()
w.dy=!1
w.fr=d.aao(w.rA())
v.a=0
w.cy=A.mG(B.i7,new C.cUR(v,w,d))},
C7(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f
var $async$C7=A.h(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:if(!q.at)m=q.cx!=null&&!q.ch
else m=!0
if(m){w=1
break}m=q.x
l=C.ef4(m.a.a)
if(l!=null){m=q.c
m.toString
C.jX(m,l)
w=1
break}q.l(new C.cUM(q))
w=3
return A.b(q.a2U("pix"),$async$C7)
case 3:w=4
return A.b(F.CC("enviou_pagamento","pix",null,q.a.c.a),$async$C7)
case 4:t=6
k={}
w=q.ch?9:10
break
case 9:w=11
return A.b(q.gZZ().a9D(q.a.c.a),$async$C7)
case 11:q.R0()
q.fx=q.cx=null
q.ch=!1
q.fr=null
case 10:j=q.gZZ()
i=q.a
h=i.c
i=i.d
w=12
return A.b(j.M6(m.a.a,i,h.a),$async$C7)
case 12:p=a0
if(q.c==null){r=[1]
w=7
break}o=p.aP_(q.rA())
k.a=null
if(o.a!=null)try{m=o.a
m.toString
k.a=B.n_.bF(m)}catch(e){k.a=null}q.l(new C.cUN(k,q,o))
if(!q.ch)q.bxO(o)
r.push(8)
w=7
break
case 6:t=5
f=s.pop()
n=A.a0(f)
m=q.c
if(m!=null)C.jX(m,n instanceof A.iP?n.a:"Erro ao gerar PIX")
r.push(8)
w=7
break
case 5:r=[2]
case 7:t=2
if(q.c!=null)q.l(new C.cUO(q))
w=r.pop()
break
case 8:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$C7,v)},
a_f(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m
var $async$a_f=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:n=q.cx
m=n
if((m==null?null:m.c)==null||q.CW||q.dx||q.ay){w=1
break}q.l(new C.cUH(q))
t=3
m=n
m.toString
w=6
return A.b(q.H1(m),$async$a_f)
case 6:p=e
m=q.c
if(m==null||q.ay){r=[1]
w=4
break}if(p==null)C.jX(m,"N\xe3o consegui conferir agora. Tente de novo.")
else if(p===D.a0P){m=q.rA()
o=n.e
if(o!=null&&!o.ig(m))q.ahw()
else{m=q.c
m.toString
C.jX(m,"Ainda n\xe3o confirmou. Aguarde alguns instantes.")}}r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.c!=null)q.l(new C.cUI(q))
w=r.pop()
break
case 5:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a_f,v)},
a_p(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$a_p=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.cx
r=s==null?null:s.b
if(r==null){w=1
break}w=3
return A.b(A.nL(new A.mu(r)),$async$a_p)
case 3:if(t.c==null){w=1
break}t.l(new C.cUK(t))
s=t.c
s.toString
C.jX(s,"C\xf3digo PIX copiado!")
s=t.db
if(s!=null)s.T(0)
t.db=A.cA(B.xX,new C.cUL(t))
case 1:return A.j(u,v)}})
return A.k($async$a_p,v)},
Ow(d,e,f,g,h,i,j,k){var w=null,v=A.d(j,w,w,w,w,w,B.by,w,w,w),u=f?D.dSD:B.aQ
return new A.B(B.ko,A.x(A.a([v,B.ah,A.cT(!1,d,!1,w,!0,B.v,w,A.cW(),e,w,w,w,w,w,2,A.ea(w,new A.cb(4,A.p(12),B.bp),w,w,w,w,"",w,!0,new A.cb(4,A.p(12),B.bp),w,w,w,w,w,B.x,!0,w,B.yj,w,w,new A.cb(4,A.p(12),B.q1),w,w,w,w,w,w,w,w,w,i,w,w,w,w,w,w,w,w,j,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),B.H,!0,w,w,!1,w,!1,w,B.aH,w,w,w,w,w,k,w,h,w,1,w,w,!1,"\u2022",w,new C.cUG(f,g,e),w,w,w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ag,w,u,w,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),w)},
ayi(d,e,f,g,h){return this.Ow(null,d,!1,e,null,f,g,h)},
ZX(d,e,f,g,h,i){return this.Ow(d,e,!1,f,null,g,h,i)},
biT(d,e,f,g,h){return this.Ow(d,e,f,null,null,g,h,B.fW)},
biU(d,e,f,g,h,i,j){return this.Ow(d,e,!1,f,g,h,i,j)},
biS(d,e,f){return this.Ow(null,d,!1,null,null,e,f,B.fW)},
b81(){var w,v,u,t,s,r,q,p,o=this,n=null,m=x.p,l=A.a([o.ZX(D.cqU,o.e,C.eL_(),"0000 0000 0000 0000","N\xfamero do cart\xe3o",B.iq),o.biT(D.cqT,o.f,!0,"Nome como est\xe1 no cart\xe3o","Nome no cart\xe3o"),A.M(A.a([A.Z(o.ZX(D.cqS,o.r,C.eL2(),"MM/AA","Validade",B.iq),1),B.U,A.Z(o.biU(D.cqV,o.w,new C.cUC(),4,"000","CVV",B.iq),1)],m),B.n,n,B.d,B.e,0,n,n),o.ayi(o.x,C.ebH(),"000.000.000-00","CPF do titular",B.iq),o.ZX(D.cL6,o.y,C.eL1(),"(00) 00000-0000","Telefone",B.jZ),A.M(A.a([A.Z(o.ZX(D.cGo,o.z,C.eL0(),"00000-000","CEP do titular",B.iq),2),B.U,A.Z(o.biS(o.Q,"N\xba","N\xba do endere\xe7o"),1)],m),B.n,n,B.d,B.e,0,n,n)],m)
if(o.a.c.a==="vitalicio"){w=o.as
v=A.ea(n,new A.cb(4,A.p(12),B.bp),n,n,n,n,n,n,!0,new A.cb(4,A.p(12),B.bp),n,n,n,n,n,B.x,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=A.a([],x.I)
for(t=x.c,s=1;s<=12;++s){r=o.a.c.a
q=D.akJ.h(0,r)
if(q==null)A.aF(A.he(r,"planoId","Plano desconhecido"))
r=C.dI6(q/s)
p=s===1?"(\xe0 vista)":"sem juros"
u.push(new Am.kO(s,A.d(""+s+"x de "+r+" "+p,n,n,n,n,n,n,n,n,n),B.ix,n,t))}B.c.v(l,A.a([D.e99,B.ah,Al.auP(v,B.x,w,!1,u,new C.cUD(o),n,x.S),B.K],m))}m=o.at?n:o.gbFr()
w=A.bP(B.o,n,n,n,n,n,n,G.ip,n,n,new A.bh(A.p(12),B.A),n,n,n)
if(o.at)v=D.dHK
else{v=o.a.c.a
v=A.d("Pagar "+(v==="vitalicio"&&o.as>1?""+o.as+"x de "+C.dI6(C.b_F(v)/o.as):C.dI6(C.b_F(v))),n,n,n,n,n,B.dc,n,n,n)}l.push(A.cp(v,n,m,w))
l.push(B.K)
l.push(D.azK)
return A.bn(!0,n,l,n,n,Q.hp,n,n,B.B,!1)},
b85(){var w,v,u,t,s,r,q=this,p=null,o=q.cx,n=x.p,m=A.a([],n)
if(q.ay)B.c.v(m,A.a([B.jz,D.aPF,B.K,D.aQ_,B.M,D.aPq,B.bq,A.cp(D.egm,p,new C.cUE(q),A.bP(B.o,p,p,p,p,p,p,G.ip,p,p,new A.bh(A.p(12),B.A),p,p,p))],n))
else if(o==null){w=q.ayi(q.x,C.ebH(),"000.000.000-00","CPF",B.iq)
v=q.at?p:q.gaBL()
u=A.bP(B.o,p,p,p,p,p,p,G.ip,p,p,new A.bh(A.p(12),B.A),p,p,p)
B.c.v(m,A.a([w,A.cp(q.at?D.dHX:A.d("Gerar PIX, "+C.dI6(C.b_F(q.a.c.a)),p,p,p,p,p,B.dc,p,p,p),p,v,u),B.z,D.aPx],n))}else if(q.ch){w=q.at?p:q.gaBL()
v=A.bP(B.o,p,p,p,p,p,p,G.ip,p,p,new A.bh(A.p(12),B.A),p,p,p)
w=A.cp(A.d(q.at?"Gerando...":"Gerar novo c\xf3digo PIX",p,p,p,p,p,p,p,p,p),p,w,v)
v=q.CW?p:q.gaz3()
B.c.v(m,A.a([B.jz,D.bpo,B.K,D.aPs,B.M,D.aQk,B.bq,w,B.z,A.fr(D.ebb,p,v,A.hu(p,p,p,p,p,p,p,p,p,p,p,G.ip,p,p,new A.bh(A.p(12),B.A),p,p,p,p,p))],n))}else{w=o.gaqv()||o.gaW_()?"Escaneie o QR Code ou copie o c\xf3digo":"Abra o link da fatura para pagar"
w=A.a([A.aR(A.d(w,p,p,p,p,p,A.ae(p,p,p,p,p,p,p,p,p,p,p,14,p,p,B.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p),B.K],n)
v=q.fx
if(v!=null){u=A.p(16)
w.push(A.aR(A.r(p,A.dQO(v,B.w,p,new C.cUF(),B.aY,p,208,"QR Code do PIX",208),B.h,p,p,new A.u(B.f,p,p,u,p,p,B.k),p,p,p,p,B.ac,p,p,p),p,p,p))}else w.push(D.aQ3)
w.push(B.K)
v=A.p(12)
u=A.ah(B.a0,1)
t=o.b
if(t==null)t=o.d
v=A.Z(A.r(p,Y.jo(t==null?"":t,p,2,D.dYd,p),B.h,p,p,new A.u(B.x,p,u,v,p,p,B.k),p,p,p,p,Ac.a_F,p,p,p),1)
u=o.gaqv()?q.gbkR():p
t=q.ax
s=t?N.dp:A8.lp
w.push(A.M(A.a([v,A.b5(p,p,p,p,A.al(s,t?B.aj:B.a2,p,p,p,p),p,p,u,p,p,p,"Copiar c\xf3digo PIX",p)],n),B.j,p,B.d,B.e,0,p,p))
w.push(B.K)
n=q.fr
if(n==null)n=o.aao(q.rA())
n=(n==null?B.b1Z:n).a
r=n<0?0:B.l.fA(B.m.ah(n,1000)/1000)
w.push(A.aR(A.d("Pague em at\xe9 10 minutos. Tempo restante: "+(B.b.aN(B.m.n(B.m.ah(r,60)),2,"0")+":"+B.b.aN(B.m.n(B.m.a4(r,60)),2,"0")),p,p,p,p,p,B.dc,B.I,p,p),p,p,p))
w.push(B.M)
w.push(D.dIl)
w.push(B.z)
n=q.CW?p:q.gaz3()
v=A.hu(p,p,p,p,p,p,p,p,p,p,p,G.ip,p,p,new A.bh(A.p(12),B.A),p,p,p,p,p)
w.push(A.fr(A.d(q.CW?"Conferindo...":"J\xe1 paguei, conferir agora",p,p,p,p,p,p,p,p,p),p,n,v))
B.c.v(m,w)}m.push(B.K)
m.push(D.azK)
return A.bn(!0,p,m,p,p,Q.hp,p,p,B.B,!1)},
A(d){var w,v=this,u=null,t=A.a([D.dR7,D.dR8],x.a),s=v.a.c,r=A.p(12),q=v.go
q===$&&A.f()
w=x.p
return A.by(u,B.L,A.x(A.a([new C.ms("Checkout",D.Od,s.b,B.o,u,u),A.r(u,new L.QB(t,q,u,new A.u(B.x,u,u,A.p(10),u,u,B.k),B.J,B.f,B.a2,v.gbQM(),u),B.h,u,u,new A.u(B.aW,u,u,r,u,u,B.k),u,u,u,Ak.MD,B.fc,u,u,u),A.Z(L.dSe(A.a([v.b81(),v.b85()],w),q),1)],w),B.j,u,B.d,B.e,0,B.i),u,u,u)}}
C.aRN.prototype={
A(d){return D.dI5}}
C.apt.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
C.Y8.prototype={}
C.ms.prototype={
A(d){var w,v,u,t=this,s=null,r=t.f,q=A.aI(r,B.C,0.35)
q.toString
w=A.aI(r,B.C,0.45)
w.toString
w=A.a([q,r,w],x.W)
r=x.p
q=A.a([],r)
v=t.r
u=v==null
if(!u||X.dZ(d))q.push(new A.bW(B.a8,s,s,new A.dL(u?new C.b4V(d):v,"Voltar",s),s))
q.push(B.ah)
q.push(A.al(t.d,B.f,s,s,s,30))
q.push(B.M)
q.push(A.d(t.c,s,s,s,s,s,D.dWz,s,s,s))
v=t.e
if(v!=null)B.c.v(q,A.a([B.aa,A.d(v,s,s,s,s,s,D.dWp,s,s,s)],r))
return A.r(s,A.ch(!1,new A.B(D.b3E,A.x(q,B.n,s,B.d,B.e,0,B.i),s),B.W,!0),B.h,s,s,new A.u(s,s,s,s,s,new A.aY(B.aO,B.b2,B.Q,w,B.dy,s),B.k),s,s,s,s,s,s,s,1/0)},
gaq(){return this.c}}
C.fR.prototype={
A(d){var w,v,u=null,t=this.d
if(t==null)t=B.ac
w=A.p(16)
v=A.ah(B.a0,1)
return A.r(u,A.aX(!1,B.G,!0,u,this.c,B.h,u,0,u,u,u,u,u,B.hv),B.h,u,u,new A.u(B.x,u,v,w,u,u,B.k),u,u,u,u,t,u,u,1/0)}}
C.yR.prototype={
K(){return new C.amL()}}
C.amL.prototype={
grL(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=w==null?new F.JP():w}return v},
a2(){this.a7()
F.CC("viu_planos",null,null,null)
this.jZ()},
jZ(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$jZ=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.grL()
w=7
return A.b(o.r5(),$async$jZ)
case 7:q=e
w=8
return A.b(o.T3(q),$async$jZ)
case 8:p=e
if(r.c==null){w=1
break}r.l(new C.dgY(r,q,p))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new C.dgZ(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$jZ,v)},
Gt(d){return this.bdi(d)},
bdi(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m
var $async$Gt=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(q.x||q.w){w=1
break}q.l(new C.dgS(q,d))
p=q.f
if(p==null){n=q.c
n.toString
C.jX(n,q.y?"N\xe3o consegui ler sua conta. Confira a conex\xe3o e tente de novo.":"Fa\xe7a login para assinar")
w=1
break}q.l(new C.dgT(q))
q.a.toString
o=null
t=3
n=q.c
n.toString
m=A.bl(new C.dgU(q,d,p),null,x.y)
w=6
return A.b(A.ad(n,!1).ai(m),$async$Gt)
case 6:o=f
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.c!=null)q.l(new C.dgV(q))
w=r.pop()
break
case 5:if(q.c==null){w=1
break}w=7
return A.b(q.jZ(),$async$Gt)
case 7:w=J.A(o,!0)&&q.c!=null?8:9
break
case 8:w=10
return A.b(q.Zn(d),$async$Gt)
case 10:case 9:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Gt,v)},
Zn(d){return this.bez(d)},
bez(d){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$Zn=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.r
s=t==null?null:t.a
r=s===!0
q=r?t.gaq():"Premium "+d.b
t=u.c
t.toString
w=2
return A.b(A.lU(null,null,!0,null,new C.dgX(r,q),t,null,!0,x.H),$async$Zn)
case 2:return A.j(null,v)}})
return A.k($async$Zn,v)},
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.r
if(!q.w){w=o==null?p:o.a
w=w===!0}else w=!1
if(w){w=q.grL()
v=q.f
o.toString
return new C.adl(w,o,v,q.gaex(),p)}w=B.aW.j(0.5)
v=A.p(999)
u=x.p
v=A.a([A.aR(A.r(p,D.dIL,B.h,p,p,new A.u(w,p,A.ah(B.a0,1),v,p,p,B.k),p,p,p,p,B.y3,p,p,p),p,p,p),B.K,A.aR(A.r(p,D.ema,B.h,p,p,new A.u(B.o,p,p,A.p(16),A.a([new A.bw(0,B.ap,B.o.j(0.5),B.ha,24)],x.V),p,B.k),p,p,p,p,Ae.a0a,p,p,p),p,p,p),B.K,D.dfp,B.z,D.dIH,O.lH],u)
if(q.w)v.push(D.dfT)
else{w=A.cw(d,B.bt)
w=w==null?p:w.gbZ()
v.push(new A.ac(p,364*B.l.U((w==null?B.aR:w).aV(0,1),1,1.6),Ao.fU(!0,180,p,new C.dh2(q),3,p,B.cg,p,p,B.F,new C.dh3(),!1),p))}v.push(O.lH)
w=A.a([D.dIG,B.K],u)
for(t=0;t<11;++t){s=D.cuM[t]
r=new A.ap(8,8)
w.push(new A.B(B.ce,new A.aU(B.F,B.d,B.e,B.n,p,B.i,p,0,A.a([A.r(p,A.al(s.a,B.o,p,p,p,14),B.h,p,p,new A.u(B.aW,p,p,new A.ay(r,r,r,r),p,p,B.k),p,24,p,p,p,p,p,24),B.U,new A.aO(1,B.P,A.d(s.b,p,p,p,p,p,B.t5,p,p,p),p)],u),p),p))}v.push(new A.B(B.cg,new C.fR(A.x(w,B.n,p,B.d,B.e,0,B.i),B.ak,p),p))
v.push(O.lH)
w=A.a([D.df8],u)
for(t=0;t<4;++t){s=D.bZK[t]
r=A.d(s.a,p,p,p,p,p,B.c5,p,p,p)
w.push(U.avg(A.a([new A.bW(B.a8,p,p,A.d(s.b,p,p,p,p,p,H.Iv,p,p,p),p)],u),B.fK,p,p,p,p,p,p,B.W,r))}v.push(new A.B(B.cg,new C.fR(A.x(w,B.n,p,B.d,B.e,0,B.i),I.a0r,p),p))
return A.by(p,B.L,A.x(A.a([D.aNL,A.Z(A.bn(!0,p,v,p,p,D.b2A,p,p,B.B,!1),1)],u),B.j,p,B.d,B.e,0,B.i),p,p,p)}}
C.aHE.prototype={
A(d){var w,v,u,t,s,r=this,q=null,p=r.c,o=p.b,n=p.w,m=r.d,l=p.c,k=p.d,j=A.p(16),i=m?B.x:B.x.j(0.7),h=A.p(16),g=m?B.o:B.a0
g=A.ah(g,m?2:1)
w=x.p
v=A.a([A.Z(A.d(o.toUpperCase(),q,q,q,q,q,D.e3g,q,q,q),1)],w)
if(n!=null){u=A.p(999)
v.push(A.r(q,A.d(n,q,q,q,q,q,A3.lL,q,q,q),B.h,q,q,new A.u(B.o,q,q,u,q,q,B.k),q,q,q,q,B.nr,q,q,q))}v=A.M(v,B.j,q,B.d,B.e,0,q,q)
v=A.a([v,B.z,A.M(A.a([A.d(l,q,q,q,q,q,D.dUI,q,q,q),B.bB,A.d(k,q,q,q,q,q,B.eP,q,q,q)],w),B.qx,q,B.d,B.e,0,B.bo,q),B.aD,A.d(p.e,q,q,q,q,q,B.by,q,q,q),B.z],w)
for(t=0;t<4;++t)v.push(new A.B(R.kp,new A.aU(B.F,B.d,B.e,B.j,q,B.i,q,0,A.a([D.bs1,B.O,new A.aO(1,B.P,A.d(Ay.adt[t],q,q,q,q,q,Ax.t8,q,q,q),q)],w),q),q))
v.push(B.bF)
w=r.e
u=w?q:r.r
s=A.bP(B.o,q,q,q,q,q,q,B.zW,q,q,new A.bh(A.p(12),B.A),q,q,q)
v.push(A.cp(w&&m?D.dHD:A.d("Assinar "+o,q,q,q,q,q,Az.TL,q,q,q),q,u,s))
v.push(B.M)
v.push(A.aR(A.d(p.a==="vitalicio"?"Pagamento \xfanico, sem renova\xe7\xe3o":"Cancele quando quiser",q,q,q,q,q,B.by,q,q,q),q,q,q))
return A.bA(q,!0,q,A.aA(!1,j,!0,A.r(q,A.x(v,B.n,q,B.d,B.e,0,B.i),B.h,q,q,new A.u(i,q,g,h,q,q,B.k),q,q,q,q,B.ak,q,q,q),q,!0,q,q,q,q,q,q,q,q,q,q,q,r.f,q,q,q,q,q,q,q),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,"Plano "+o+", "+l+" "+k,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,m,q,q,q,q,q,q,B.a7,q)}}
C.aHf.prototype={
A(d){var w=null
return A.ch(!1,new A.B(D.b3e,A.M(A.a([new A.dL(new C.bXL(d),"Voltar",w),B.bB,D.b7l],x.p),B.j,w,B.d,B.e,0,w,w),w),B.W,!0)}}
C.adl.prototype={
K(){return new C.amz()}}
C.amz.prototype={
ga21(){var w=this.a.d,v=w.c
if(v===E.hS)return"Plano vital\xedcio"
if(v===E.io)return"Acesso administrativo"
if(v===E.kQ)return"Teste de 3 dias"
if(w.gST())return"Plano anual"
if(this.a.d.gaTL())return"Plano mensal"
return"Plano Premium"},
gaH4(){var w=this.a.d
if(w.c===E.hS)return"R$ 149,90 pagamento \xfanico"
return w.gST()||this.a.d.c===E.io?"R$ 99,90/ano":"R$ 29,90/m\xeas"},
gbmG(){var w,v=this.a.d.e
if(v==null)return null
w=B.m.ah(v.d0(new A.aK(Date.now(),0,!1)).a,864e8)
return w<0?0:w},
v5(d){var w
if(d==null)return"N\xe3o informado"
w=d.hS()
return B.b.aN(B.m.n(A.d9(w)),2,"0")+" de "+B.jm[A.cB(w)-1]+" de "+A.cH(w)},
Yq(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Yq=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=s.a.d.c===E.rF?A.d6(y.d,0,null):A.d6(y.a,0,null)
m=!1
u=3
w=6
return A.b(A.iW(n,B.eb,null),$async$Yq)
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
C.jX(o,"N\xe3o consegui abrir a loja. Abra Assinaturas na "+F.az0(s.a.d.c)+".")}return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Yq,v)},
Yu(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Yu=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=A.d6("mailto:suporte@direitoprime.com.br?subject="+A.hH(2,"Suporte Estudos Jur\xeddicos Premium",B.aU,!1)+"&body="+A.hH(2,"Ol\xe1, sou assinante "+s.a.d.gaq()+" e preciso de ajuda.",B.aU,!1),0,null)
m=!1
u=3
w=6
return A.b(A.iW(n,B.r9,null),$async$Yu)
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
C.jX(o,"Suporte: suporte@direitoprime.com.br")}return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Yu,v)},
a_j(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m
var $async$a_j=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.e!=null||q.f){w=1
break}q.l(new C.dbP(q))
t=4
w=7
return A.b(q.a.c.a7K(),$async$a_j)
case 7:p=e
if(q.c==null){r=[1]
w=5
break}q.l(new C.dbQ(q,p))
r.push(6)
w=5
break
case 4:t=3
m=s.pop()
if(q.c!=null){q.l(new C.dbR(q))
n=q.c
n.toString
C.jX(n,"N\xe3o consegui ler o hist\xf3rico agora.")}r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.dbS(q))
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a_j,v)},
q9(){var w=0,v=A.l(x.H),u=this,t,s
var $async$q9=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=4
return A.b(A.dl(B.x,null,new C.dbO(u),null,s,!0,!0,!0,A2.dI,null,null,!1,!1,x.y),$async$q9)
case 4:w=e===!0&&u.c!=null?2:3
break
case 2:s=u.c
s.toString
t=u.a.d.e
C.jX(s,t==null?"Renova\xe7\xe3o cancelada.":"Renova\xe7\xe3o cancelada. Seu Premium continua at\xe9 "+u.v5(t)+".")
s=u.a.f.$0()
w=5
return A.b(x.x.b(s)?s:A.db(s,x.H),$async$q9)
case 5:case 3:return A.j(null,v)}})
return A.k($async$q9,v)},
A(b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="App Store",a0="Google Play",a1="Cancelar renova\xe7\xe3o na loja",a2="Cancelar renova\xe7\xe3o",a3="Premium vital\xedcio",a4="SUBSCRIPTION_STATE_IN_GRACE_PERIOD",a5=f.gbmG(),a6=f.a.d.gST()||f.a.d.c===E.io?365:30,a7=a5==null,a8=a7?0:B.l.U((a6-a5)/a6,0,1),a9=f.a.d.c,b0=a9===E.GZ||a9===E.rF,b1=a9===E.io||a9===E.hS||a9===E.kQ
a9=A.p(20)
w=A.ah(D.qw,1)
v=x.p
u=A.a([new C.RY(B.d5,"Ativa",e)],v)
if(f.a.d.c===E.io)u.push(D.fhT)
if(f.a.d.c===E.hS)u.push(D.fhS)
if(f.a.d.c===E.kQ)u.push(D.fhR)
u=A.cs(B.az,u,B.aM,e,0,8)
t=A.p(14)
t=A.r(e,D.bpN,B.h,e,e,new A.u(D.xy,e,A.ah(D.qw,1),t,e,e,B.k),e,52,e,e,e,e,e,52)
s=A.d("Estudos Jur\xeddicos Premium",e,e,e,e,e,D.dYn,e,e,e)
r=f.a.d.c
if(r===E.hS)r=f.ga21()+" \xb7 sem renova\xe7\xe3o"
else if(r===E.io)r=f.ga21()+" \xb7 sem cobran\xe7a"
else if(r===E.kQ)r=f.ga21()+" \xb7 teste gratuito"
else{r=f.ga21()
q=f.gaH4()
p=(f.a.d.gST()||f.a.d.c===E.io)&&f.a.d.c!==E.hS?" \xb7 equivalente a R$ 8,33/m\xeas":""
p=r+" \xb7 "+q+p
r=p}r=A.M(A.a([t,B.eN,A.Z(A.x(A.a([s,B.aa,A.d(r,e,e,e,e,e,As.awu,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),1)],v),B.j,e,B.d,B.e,0,e,e)
s=A.p(14)
t=A.ah(B.a0,1)
q=f.a.d
p=q.c
o=p===E.hS
if(o)n="SEM RENOVA\xc7\xc3O"
else if(p===E.io)n="ACESSO ADMINISTRATIVO"
else n=p===E.kQ?"FIM DO TESTE":"PR\xd3XIMA RENOVA\xc7\xc3O"
n=A.d(n,e,e,e,e,e,H.avz,e,e,e)
if(o)q="Para sempre"
else q=p===E.io?"Sem cobran\xe7a":f.v5(q.e)
q=A.a([A.M(A.a([D.btS,B.O,n,B.O,A.Z(A.d(q,e,e,e,e,e,W.AG,B.nT,e,e),1)],v),B.j,e,B.d,B.e,0,e,e)],v)
if(!a7){a7=f.a.d.c
a7=a7!==E.hS&&a7!==E.io}else a7=!1
if(a7){a7=A.fm(B.f.j(0.1),A.p(999),D.m4,e,6,e,e,a8,e)
p=a5===1?"dia restante":"dias restantes"
B.c.v(q,A.a([B.z,a7,B.M,new A.bW(B.a8,e,e,A.d(A.n(a5)+" "+p+" no ciclo atual",e,e,e,e,e,B.dD,e,e,e),e)],v))}a7=A.a([u,B.aI,r,B.aI,A.r(e,A.x(q,B.j,e,B.d,B.e,0,B.i),B.h,e,e,new A.u(B.x,e,t,s,e,e,B.k),e,e,e,e,B.ek,e,e,e)],v)
u=f.a.d
if(u.d==="in_grace"){t=A.p(14)
s=A.ah(B.a0,1)
B.c.v(a7,A.a([B.K,A.r(e,A.M(A.a([D.bwi,B.U,A.Z(A.x(A.a([D.e8N,B.aD,A.d("A renova\xe7\xe3o da sua assinatura n\xe3o foi conclu\xedda. Voc\xea continua com acesso Premium at\xe9 "+f.v5(u.e)+". Para n\xe3o perder o acesso, atualize sua forma de pagamento na App Store.",e,e,e,e,e,A7.nW,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),1)],v),B.n,e,B.d,B.e,0,e,e),B.h,e,e,new A.u(B.x,e,s,t,e,e,B.k),e,e,e,e,B.ek,e,e,e)],v))}a7.push(B.K)
u=A.a([],v)
if(b0){t=A.bP(B.f,e,e,e,e,B.C,e,K.jV,e,e,new A.bh(A.p(12),B.A),e,e,e)
B.c.v(u,A.a([A.Z(M.d_(V.EC,e,A.d(f.a.d.c===E.rF?d:a0,e,e,e,e,e,e,e,e,e),f.gauE(),t),1),B.O],v))}u.push(A.Z(M.d_(D.btj,D.faS,D.ebU,f.gb9Z(),A.bP(D.xy,e,e,e,e,B.f,e,G.ip,e,e,new A.bh(A.p(14),B.A),D.aGL,e,B.c5)),1))
a7.push(A.M(u,B.j,e,B.d,B.e,0,e,e))
if(f.a.d.gapH()){u=B.dN.j(0.45)
u=A.hu(e,e,e,e,e,e,e,e,e,B.dN,e,K.jV,e,e,new A.bh(A.p(12),B.A),new A.as(u,1,B.D,-1),e,e,e,e)
u=A.fi(D.br1,e,A.d(b0?a1:a2,e,e,e,e,e,e,e,e,e),f.gZE(),u)
t=f.a.d.e
B.c.v(a7,A.a([B.X,u,B.M,A.d(t==null?"Ao cancelar, nenhuma cobran\xe7a nova ser\xe1 gerada.":"Ao cancelar, nenhuma cobran\xe7a nova ser\xe1 gerada e o Premium continua at\xe9 "+f.v5(t)+".",e,e,e,e,e,Au.U4,e,e,e)],v))}a7=A.r(e,A.x(a7,B.n,e,B.d,B.e,0,B.i),B.h,e,e,new A.u(B.x,e,w,a9,e,e,B.k),e,e,e,e,Ar.qL,e,e,e)
a9=A.p(16)
w=A.ah(D.qw,1)
u=A.a([],v)
for(t=x.O,s=x.V,m=0;m<3;++m){r={}
q=D.c5b[m]
r.a=null
l=r.a=q.a
p=f.d===l
o=new A.ap(12,12)
n=p?D.YJ:B.J
k=new A.ap(12,12)
j=p?A.a([new A.bw(0,B.ap,D.YJ.j(0.28),B.zp,14)],s):e
i=f.d===r.a?B.f:B.a2
r=A.aA(!1,new A.ay(o,o,o,o),!0,A.iF(e,A.d(q.b,e,e,e,e,e,new A.t(!0,i,e,e,e,e,13,B.q,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),B.I,e,e),e,B.aC,new A.u(n,e,e,new A.ay(k,k,k,k),j,e,B.k),A9.e5,e,e,new A.z("aba-assinatura-"+l,t),e,A4.a_j,e,e),e,!0,e,e,e,e,e,e,e,e,e,e,e,new C.dbU(r,f),e,e,e,e,e,e,e)
u.push(new A.aO(1,B.P,new A.li(new A.t7(e,e,e,e,e,p,!0,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.a7,e,e,e,e),!1,!1,e,!1,!1,r,e),e))}a7=A.a([a7,B.bq,A.r(e,A.M(u,B.j,e,B.d,B.e,0,e,e),B.h,e,e,new A.u(B.x,e,w,a9,e,e,B.k),e,e,e,e,B.fc,e,e,e),B.K],v)
a9=f.d
if(a9==="beneficios")for(m=0;m<8;++m){a9=D.c4O[m]
h=a9.b
w=new A.ap(13,13)
g=new A.as(D.qw,1,B.D,-1)
a7.push(new A.B(B.ce,new C.fR(new A.aU(B.F,B.d,B.e,B.n,e,B.i,e,0,A.a([A.r(e,A.al(a9.a,D.m4,e,e,e,20),B.h,e,e,new A.u(D.xy,e,new A.bq(g,g,g,g),new A.ay(w,w,w,w),e,e,B.k),e,42,new A.z("beneficio-assinatura-icone-"+h,t),e,e,e,e,42),B.U,new A.aO(1,B.P,A.x(A.a([A.d(h,e,e,e,e,e,W.AG,e,e,e),B.aa,A.d(a9.c,e,e,e,e,e,B.by,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),e),B.O,D.btN],v),e),B.ac,e),e))}else if(a9==="historico")if(b1){a9=f.a.d
w=a9.c
u=w===E.hS
if(u)w=a3
else w=w===E.kQ?"Teste de 3 dias":"Plano concedido pela equipe"
w=A.d(w,e,e,e,e,e,H.nZ,e,e,e)
a7.push(new C.fR(A.x(A.a([D.bvZ,B.M,w,B.aa,A.d(u?"Sem renova\xe7\xe3o e sem hist\xf3rico de cobran\xe7as.":"Iniciado em "+f.v5(a9.f)+", sem hist\xf3rico de cobran\xe7as.",e,e,e,e,e,B.by,B.I,e,e)],v),B.j,e,B.d,B.e,0,B.i),B.ak,e))}else if(f.f)a7.push(D.dfo)
else{a9=f.e
if(J.bE(a9==null?E.FH:a9))a7.push(D.deu)
else{a9=f.e
a9.toString
a9=J.aj(a9)
while(a9.t()){w=a9.gC(a9)
u=A.d(w.gaq(),e,e,e,e,e,H.nZ,e,e,e)
t=w.b
s=t!=="SUBSCRIPTION_STATE_ACTIVE"
r=!s||t===a4||t==="active"||t==="ACTIVE"?B.o.j(0.2):B.aW
q=new A.ap(999,999)
p=w.gb0S()
t=!s||t===a4||t==="active"||t==="ACTIVE"?B.o:B.a2
a7.push(new A.B(B.ce,new C.fR(A.x(A.a([new A.aU(B.F,B.d,B.e,B.j,e,B.i,e,0,A.a([new A.aO(1,B.P,u,e),A.r(e,A.d(p.toUpperCase(),e,e,e,e,e,new A.t(!0,t,e,e,e,e,10,B.Y,e,0.6,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e),B.h,e,e,new A.u(r,e,e,new A.ay(q,q,q,q),e,e,B.k),e,e,e,e,Z.fd,e,e,e)],v),e),B.aa,A.d("Expira em: "+f.v5(w.c),e,e,e,e,e,B.dD,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),B.ac,e),e))}}}else{a9=f.a.d.c
if(a9===E.io)a9="Concedido pela equipe"
else if(a9===E.hS)a9=a3
else if(a9===E.kQ)a9="Teste gratuito"
else switch(a9.a){case 0:a9=a0
break
case 1:a9=d
break
case 2:a9="Cart\xe3o / PIX"
break
default:a9="Conta Estudos Jur\xeddicos"
break}w=b1?"Cobran\xe7a":"Pr\xf3xima cobran\xe7a"
u=b1?"N\xe3o se aplica":f.gaH4()+" em "+f.v5(f.a.d.e)
t=f.v5(f.a.d.f)
s=f.a.d
s=s.c===E.hS?"Sem renova\xe7\xe3o":f.v5(s.e)
s=A.a([new C.fR(A.x(A.a([new C.SO(D.Od,"M\xe9todo",a9,!1,e),new C.SO(Aw.O7,w,u,!1,e),new C.SO(B.jP,"In\xedcio",t,!1,e),new C.SO(B.jP,"Renova\xe7\xe3o",s,!0,e)],v),B.j,e,B.d,B.e,0,B.i),B.ac,e)],v)
if(b0)B.c.v(s,A.a([B.z,M.d_(V.EC,e,D.ehT,f.gauE(),A.bP(B.aW,e,e,e,e,e,e,K.jV,e,e,new A.bh(A.p(12),B.A),e,e,e))],v))
if(f.a.d.gapH()){a9=B.cW.j(0.4)
a9=A.hu(e,e,e,e,e,e,e,e,e,B.cW,e,K.jV,e,e,new A.bh(A.p(12),B.A),new A.as(a9,1,B.D,-1),e,e,e,e)
B.c.v(s,A.a([B.z,A.fr(A.d(b0?a1:a2,e,e,e,e,e,e,e,e,e),e,f.gZE(),a9)],v))}B.c.v(a7,s)}a7.push(B.jz)
a7.push(D.aPC)
a7.push(B.z)
for(m=0;m<3;++m){a9=D.cIJ[m]
w=A.d(a9.a,e,e,e,e,e,B.c5,e,e,e)
a7.push(new A.B(B.ce,new C.fR(U.avg(A.a([new A.bW(B.a8,e,e,A.d(a9.b,e,e,e,e,e,H.Iv,e,e,e),e)],v),B.fK,D.m4,e,D.m4,e,e,e,B.W,w),B.a02,e),e))}a7.push(B.K)
a7.push(A.M(A.a([D.bv2,B.O,new A.bU(1,B.am,A.d("Sua assinatura \xe9 gerenciada com seguran\xe7a "+(b0?"pela "+F.az0(f.a.d.c):"pelo Asaas"),e,e,e,e,e,B.by,B.I,e,e),e)],v),B.j,e,B.al,B.e,0,e,e))
return A.by(e,B.L,A.x(A.a([D.fh_,A.Z(A.bn(!0,e,a7,e,e,Aq.qK,e,e,B.B,!1),1)],v),B.j,e,B.d,B.e,0,B.i),e,e,e)}}
C.RY.prototype={
A(d){var w=null,v=A.p(999),u=A.ah(D.qw,1)
return A.r(w,A.M(A.a([A.al(this.c,D.m4,w,w,w,12),B.bB,A.d(this.d.toUpperCase(),w,w,w,w,w,D.dV5,w,w,w)],x.p),B.j,w,B.d,B.E,0,w,w),B.h,w,w,new A.u(D.xy,w,u,v,w,w,B.k),w,w,w,w,B.fL,w,w,w)}}
C.SO.prototype={
A(d){var w=this,v=null,u=w.f?0:12,t=A.p(8),s=A.ah(D.qw,1),r=x.p
return new A.B(new A.O(0,0,0,u),A.M(A.a([A.r(v,A.al(w.c,D.m4,v,v,v,16),B.h,v,v,new A.u(D.xy,v,s,t,v,v,B.k),v,32,v,v,v,v,v,32),B.U,A.Z(A.x(A.a([A.d(w.d.toUpperCase(),v,v,v,v,v,D.e2c,v,v,v),A.d(w.e,v,v,v,v,v,D.dZh,v,v,v)],r),B.n,v,B.d,B.e,0,B.i),1)],r),B.j,v,B.d,B.e,0,v,v),v)}}
C.Sr.prototype={
K(){return new C.ahg()}}
C.ahg.prototype={
a2(){this.a7()
var w=this.a
w.c.a6W(w.d,w.e).b3(new C.caj(this),x.b).bV(new C.cak())},
q9(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$q9=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.e){w=1
break}l=r.a.d.c
w=l===E.GZ||l===E.rF?3:4
break
case 3:r.l(new C.ca9(r))
q=r.a.d.c===E.rF?A.d6(y.d,0,null):A.d6(y.a,0,null)
p=!1
t=6
w=9
return A.b(A.iW(q,B.eb,null),$async$q9)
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
else{r.l(new C.caa(r))
l=r.c
l.toString
C.jX(l,"N\xe3o consegui abrir a loja para cancelar.")}w=1
break
case 4:r.l(new C.cab(r))
t=11
l=r.a
w=14
return A.b(l.c.a5y(l.d),$async$q9)
case 14:l=r.c
if(l!=null)A.ad(l,!1).aH(!0)
t=2
w=13
break
case 11:t=10
i=s.pop()
m=A.a0(i)
if(r.c!=null){r.l(new C.cac(r))
l=r.c
l.toString
C.jX(l,B.b.cI(J.a2(m),"Bad state: ",""))}w=13
break
case 10:w=2
break
case 13:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$q9,v)},
a1V(d,e,f){var w=null,v=B.aW.j(0.5),u=A.p(12)
return A.Z(A.r(w,A.x(A.a([A.al(d,B.f,w,w,w,20),B.ah,A.d(""+e,w,w,w,w,w,Ap.lN,w,w,w),A.d(f,w,w,w,w,w,B.dD,B.I,w,w)],x.p),B.j,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(v,w,w,u,w,w,B.k),w,w,w,w,B.bc,w,w,w),1)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.f,m=A.ab(d,B.fo,x.w).w
if(!p.d){w=A.aR(A.r(o,o,B.h,o,o,new A.u(B.a2.j(0.4),o,o,A.p(999),o,o,B.k),o,6,o,o,o,o,o,44),o,o,o)
v=A.p(16)
u=A.ah(B.a0,1)
t=n==null
s=x.p
v=A.r(o,A.x(A.a([D.edz,B.M,A.d(t?"\u2026":""+n.a,o,o,o,o,o,D.e2Z,o,o,o),D.ebW],s),B.j,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(B.x,o,u,v,o,o,B.k),o,o,o,o,B.ak,o,o,1/0)
u=t?o:n.b
u=p.a1V(B.aK,u==null?0:u,"Artigos consultados")
r=t?o:n.c
u=A.M(A.a([u,B.O,p.a1V(B.fu,r==null?0:r,"Recursos acessados")],s),B.j,o,B.d,B.e,0,o,o)
r=t?o:n.d
r=p.a1V(B.dQ,r==null?0:r,"Anota\xe7\xf5es criadas")
t=t?o:n.f
w=A.x(A.a([w,B.aI,v,B.K,u,B.M,A.M(A.a([r,B.O,p.a1V(B.c3,t==null?0:t,"Favoritos salvos")],s),B.j,o,B.d,B.e,0,o,o),B.aI,D.ecz,B.aI,A.cp(D.eeK,o,new C.caf(d),A.bP(B.f,o,o,o,o,B.C,o,G.ip,o,o,new A.bh(A.p(12),B.A),o,o,o)),B.M,A.dr(D.ek3,o,o,o,new C.cag(p),o,A.hF(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,K.jV,o,o,o,o,o,o,o,o,o,o))],s),B.n,o,B.d,B.E,0,B.i)}else{w=x.p
v=A.a([A.aR(A.r(o,o,B.h,o,o,new A.u(B.a2.j(0.4),o,o,A.p(999),o,o,B.k),o,6,o,o,o,o,o,44),o,o,o),B.aI,D.eaK,B.M,D.efq,B.K,D.eex,B.M],w)
for(q=0;q<6;++q)v.push(new A.B(R.kp,new A.aU(B.F,B.d,B.e,B.j,o,B.i,o,0,A.a([Af.ON,B.O,new A.aO(1,B.P,A.d(D.cQY[q],o,o,o,o,o,o,o,o,o),o)],w),o),o))
v.push(B.z)
v.push(D.e9i)
v.push(B.aI)
w=p.e?o:p.gZE()
u=B.dN.j(0.5)
u=A.hu(o,o,o,o,o,o,o,o,o,B.dN,o,G.ip,o,o,new A.bh(A.p(12),B.A),new A.as(u,1,B.D,-1),o,o,o,o)
v.push(A.fr(p.e?D.dP7:D.eb5,o,w,u))
v.push(B.M)
w=p.e?o:new C.cah(p)
v.push(A.dr(B.o0,o,o,o,w,o,A.hF(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,K.jV,o,o,o,o,o,o,o,o,o,o)))
v=A.x(v,B.n,o,B.d,B.E,0,B.i)
w=v}return A.ch(!0,new A.B(new A.O(20,12,20,20+m.f.d),A.dJ(w,o,B.H,o,o,o,o,!1,B.B),o),B.W,!0)}}
C.a6b.prototype={
K(){return new C.aI5(null,null)}}
C.aI5.prototype={
p(){var w=this.d
if(w!=null)w.p()
this.b5o()},
A(d){var w,v=this,u=null,t=!(A.m8(d).a&&!A.ab(d,B.aw,x.w).w.ax),s=v.d
if(s==null)s=v.d=A.cu(u,Aj.iE,u,1,u,v)
if(t)s.sB(0,1)
else{w=s.r
if(!(w!=null&&w.a!=null)){w=s.x
w===$&&A.f()
w=w===0}else w=!1
if(w)s.ci(0)}v.a.toString
return new A.ac(159.6,113.4,A.dm(s,new C.bZN(v,s,t),u,u),D.fa2)}}
C.aI4.prototype={
aL(d,e){var w,v,u,t,s,r,q,p,o
$.aH()
w=A.b3()
for(v=e.a,u=this.b,t=e.b,s=d.c,r=0;r<26;++r){q=B.m.a4(r*37,100)
p=B.m.a4(r,7)/14
o=B.l.U((u-p)/(1-p),0,1)
w.r=D.cQT[B.m.a4(r,5)].j((1-o)*0.95).gB(0)
J.bJ(s.save())
s.translate(v*(0.06+0.88*(q/100)),t*(0.05+0.85*o))
s.rotate((o*4+r)*180/3.141592653589793,0,0)
d.di(A.eq(B.N,4,7),w)
s.restore()}},
cJ(d){return d.b!==this.b}}
C.aov.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
var z=a.updateTypes(["a9<~>()","c(c)","~()","~(o)","QR(D)","hU(D)","Sr(D)","bH(NY)"])
C.dGU.prototype={
$1(d){var w,v,u,t,s
for(w=this.a,v=d+1,u=0,t=0;t<d;++t)u+=A.eY(w[t],null,null)*(v-t)
s=B.m.a4(u*10,11)
return s===10?0:s},
$S:59}
C.bIn.prototype={
$1(d){var w=d==null?null:B.b.q(J.a2(d))
if(w==null)w=""
return w.length===0?null:w},
$S:342}
C.cUU.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cUV.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cUS.prototype={
$0(){var w=this.a
w.ay=!0
w.ch=!1},
$S:0}
C.cUT.prototype={
$0(){return this.a.ch=!0},
$S:0}
C.cUR.prototype={
$1(d){var w,v,u,t,s=this.b
if(s.c==null||s.ay||s.ch)return
w=this.a;++w.a
v=this.c
u=v.aao(s.rA())
if(u==null)return
if(u.a<=0){s.l(new C.cUP(s))
s.Po()
return}s.l(new C.cUQ(s,u))
if(B.m.a4(w.a,5)!==0||s.dx)return
w=s.rA()
t=v.e
if(t!=null&&!t.ig(w)){s.Po()
return}s.H1(v)},
$S:41}
C.cUP.prototype={
$0(){return this.a.fr=B.Z},
$S:0}
C.cUQ.prototype={
$0(){return this.a.fr=this.b},
$S:0}
C.cUM.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cUN.prototype={
$0(){var w,v,u,t=this.b,s=t.cx=this.c
t.fx=this.a.a
w=t.ay=!1
v=t.rA()
u=s.e
t.ch=u!=null?!u.ig(v):w
t.fr=s.aao(t.rA())},
$S:0}
C.cUO.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cUH.prototype={
$0(){return this.a.CW=!0},
$S:0}
C.cUI.prototype={
$0(){return this.a.CW=!1},
$S:0}
C.cUK.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.cUL.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cUJ(w))},
$S:0}
C.cUJ.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cUG.prototype={
$1(d){var w=this.a?d.toUpperCase():d,v=this.b
if(v!=null)w=v.$1(w)
if(w!==d)this.c.cd(0,new A.el(w,A.te(B.as,w.length),B.cs))},
$S:3}
C.cUC.prototype={
$1(d){var w=A.R("\\D",!0,!1,!1,!1)
return A.a6(d,w,"")},
$S:7}
C.cUD.prototype={
$1(d){var w=this.a
return w.l(new C.cUB(w,d))},
$S:325}
C.cUB.prototype={
$0(){var w=this.b
if(w==null)w=1
return this.a.as=w},
$S:0}
C.cUE.prototype={
$0(){var w=this.a.c
w.toString
A.ad(w,!1).aH(!0)
return null},
$S:0}
C.cUF.prototype={
$3(d,e,f){return D.dOB},
$S:58}
C.b4V.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.dgY.prototype={
$0(){var w=this.a
w.f=this.b
w.r=this.c
w.y=w.w=!1},
$S:0}
C.dgZ.prototype={
$0(){var w=this.a
w.w=!1
w.y=!0},
$S:0}
C.dgS.prototype={
$0(){return this.a.e=this.b.a},
$S:0}
C.dgT.prototype={
$0(){return this.a.x=!0},
$S:0}
C.dgU.prototype={
$1(d){this.a.a.toString
return new C.QR(this.b,this.c.b,null,null)},
$S:z+4}
C.dgV.prototype={
$0(){return this.a.x=!1},
$S:0}
C.dgX.prototype={
$1(d){var w=null,v=A.p(24),u=A.r(w,D.bvN,B.h,w,w,new A.u(B.o.j(0.15),w,w,w,w,w,B.ae),w,72,w,w,w,w,w,72),t=this.b
return A6.nC(w,B.x,A.x(A.a([u,B.K,D.emx,B.M,A.d(this.a?"Plano ativo: "+t:"Pagamento recebido: "+t+". A ativa\xe7\xe3o pode levar alguns instantes para aparecer na conta.",w,w,w,w,w,B.bM,B.I,w,w),B.aI,A.cp(D.eny,w,new C.dgW(d),A.bP(B.o,w,w,w,w,w,w,G.ip,w,w,new A.bh(A.p(12),B.A),w,w,w))],x.p),B.j,w,B.d,B.E,0,B.i),w,new A.bh(v,B.A),w)},
$S:z+5}
C.dgW.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.dh3.prototype={
$2(d,e){return B.U},
$S:12}
C.dh2.prototype={
$2(d,e){var w,v=D.cac[e],u=x.w
u=A.ab(d,B.T,u).w.a.a*0.85>420?420:A.ab(d,B.T,u).w.a.a*0.85
w=this.a
return new A.ac(u,null,new C.aHE(v,w.e===v.a,w.x,new C.dh0(w,v),new C.dh1(w,v),null),null)},
$S:12}
C.dh0.prototype={
$0(){var w=this.a
return w.l(new C.dh_(w,this.b))},
$S:0}
C.dh_.prototype={
$0(){return this.a.e=this.b.a},
$S:0}
C.dh1.prototype={
$0(){return this.a.Gt(this.b)},
$S:0}
C.bXL.prototype={
$0(){return A.dq(this.a)},
$S:0}
C.dbP.prototype={
$0(){return this.a.f=!0},
$S:0}
C.dbQ.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dbR.prototype={
$0(){return this.a.e=E.FH},
$S:0}
C.dbS.prototype={
$0(){return this.a.f=!1},
$S:0}
C.dbO.prototype={
$1(d){var w=this.a.a
return new C.Sr(w.c,w.d,w.e,null)},
$S:z+6}
C.dbU.prototype={
$0(){var w=this.b,v=this.a
w.l(new C.dbT(v,w))
if(v.a==="historico")w.a_j()},
$S:0}
C.dbT.prototype={
$0(){return this.b.d=this.a.a},
$S:0}
C.caj.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.cai(w,d))},
$S:z+7}
C.cai.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.cak.prototype={
$1(d){},
$S:33}
C.ca9.prototype={
$0(){return this.a.e=!0},
$S:0}
C.caa.prototype={
$0(){return this.a.e=!1},
$S:0}
C.cab.prototype={
$0(){return this.a.e=!0},
$S:0}
C.cac.prototype={
$0(){return this.a.e=!1},
$S:0}
C.caf.prototype={
$0(){A.ad(this.a,!1).aH(!1)
return null},
$S:0}
C.cag.prototype={
$0(){var w=this.a
return w.l(new C.cae(w))},
$S:0}
C.cae.prototype={
$0(){return this.a.d=!0},
$S:0}
C.cah.prototype={
$0(){var w=this.a
return w.l(new C.cad(w))},
$S:0}
C.cad.prototype={
$0(){return this.a.d=!1},
$S:0}
C.bZN.prototype={
$2(d,e){var w,v,u,t=null,s=this.b.x
s===$&&A.f()
w=this.c
v=w?1:B.BC.ar(0,B.l.U(s,0,1))
u=A.a([],x.p)
if(!w)u.push(A.cZ(0,A.eO(t,t,D.f6C,new C.aI4(s,t),B.b_),t,0,0,0))
this.a.a.toString
u.push(A.hQ(B.w,A.r(t,A.al(N.dp,B.f,t,t,t,46.2),B.h,t,t,new A.u(B.aj,t,t,t,t,t,B.ae),t,84,t,t,t,t,t,84),t,v,t,t))
return new A.aN(B.w,t,B.a_,B.v,u,t)},
$S:72};(function aliases(){var w=C.apt.prototype
w.b6v=w.p
w=C.aov.prototype
w.b5o=w.p})();(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(C,"eL_","eP4",1)
w(C,"ebH","eP6",1)
w(C,"eL0","eP5",1)
w(C,"eL2","eP8",1)
w(C,"eL1","eP7",1)
var t
v(t=C.am8.prototype,"gaz4","az5",2)
u(t,"gbQM","aLL",3)
v(t,"gaGc","bFf",2)
v(t,"gbFr","Is",0)
v(t,"gaBL","C7",0)
v(t,"gaz3","a_f",0)
v(t,"gbkR","a_p",0)
v(C.amL.prototype,"gaex","jZ",0)
v(t=C.amz.prototype,"gauE","Yq",0)
v(t,"gb9Z","Yu",0)
v(t,"gZE","q9",0)
v(C.ahg.prototype,"gZE","q9",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.c0,[C.dGU,C.bIn,C.cUR,C.cUG,C.cUC,C.cUD,C.cUF,C.dgU,C.dgX,C.dbO,C.caj,C.cak])
v(A.Q,[C.b8D,C.abH,C.bIm,C.Y8])
u(C.NX,A.fk)
u(C.aka,A.iP)
v(A.X,[C.QR,C.yR,C.adl,C.Sr,C.a6b])
v(A.a7,[C.apt,C.amL,C.amz,C.ahg,C.aov])
u(C.am8,C.apt)
v(A.ck,[C.cUU,C.cUV,C.cUS,C.cUT,C.cUP,C.cUQ,C.cUM,C.cUN,C.cUO,C.cUH,C.cUI,C.cUK,C.cUL,C.cUJ,C.cUB,C.cUE,C.b4V,C.dgY,C.dgZ,C.dgS,C.dgT,C.dgV,C.dgW,C.dh0,C.dh_,C.dh1,C.bXL,C.dbP,C.dbQ,C.dbR,C.dbS,C.dbU,C.dbT,C.cai,C.ca9,C.caa,C.cab,C.cac,C.caf,C.cag,C.cae,C.cah,C.cad])
v(A.a_,[C.aRN,C.ms,C.fR,C.aHE,C.aHf,C.RY,C.SO])
v(A.cK,[C.dh3,C.dh2,C.bZN])
u(C.aI5,C.aov)
u(C.aI4,A.kr)
w(C.apt,A.er)
w(C.aov,A.er)})()
A.bF(b.typeUniverse,JSON.parse('{"QR":{"X":[],"m":[]},"aka":{"h3":[]},"am8":{"a7":["QR"]},"aRN":{"a_":[],"m":[]},"adl":{"X":[],"m":[]},"Sr":{"X":[],"m":[]},"ms":{"a_":[],"m":[]},"fR":{"a_":[],"m":[]},"yR":{"X":[],"m":[]},"amL":{"a7":["yR"]},"aHE":{"a_":[],"m":[]},"aHf":{"a_":[],"m":[]},"amz":{"a7":["adl"]},"RY":{"a_":[],"m":[]},"SO":{"a_":[],"m":[]},"ahg":{"a7":["Sr"]},"a6b":{"X":[],"m":[]},"aI5":{"a7":["a6b"]},"aI4":{"b6":[]}}'))
var y={d:"https://apps.apple.com/account/subscriptions",a:"https://play.google.com/store/account/subscriptions"}
var x=(function rtii(){var w=A.K
return{c:w("kO<o>"),A:w("NX"),x:w("a9<~>"),V:w("q<bw>"),W:w("q<F>"),I:w("q<kO<o>>"),L:w("q<+(c,c)>"),s:w("q<c>"),a:w("q<JS>"),B:w("q<ci>"),p:w("q<m>"),P:w("U<c,@>"),f:w("U<@,@>"),w:w("d5"),b:w("bH"),q:w("abH"),N:w("c"),O:w("z<c>"),J:w("ff"),y:w("C"),z:w("@"),S:w("o"),_:w("NX?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.qw=new A.F(1,0.3607843137254902,0.11372549019607843,0.16862745098039217,B.p)
D.aGL=new A.as(D.qw,1,B.D,-1)
D.aNL=new C.ms("Assinatura Premium",B.h6,null,B.o,null,null)
D.ecM=new A.E("Seu plano Premium j\xe1 est\xe1 ativo.",null,B.eP,null,null,null,null,null,null,null,null)
D.aPq=new A.cV(B.w,null,null,D.ecM,null)
D.ek7=new A.E("Este c\xf3digo PIX expirou",null,B.iY,null,null,null,null,null,null,null,null)
D.aPs=new A.cV(B.w,null,null,D.ek7,null)
D.ehZ=new A.E("Voc\xea ter\xe1 10 minutos para pagar depois de gerar o c\xf3digo. O Premium s\xf3 libera ap\xf3s a confirma\xe7\xe3o do pagamento.",null,B.by,B.I,null,null,null,null,null,null,null)
D.aPx=new A.cV(B.w,null,null,D.ehZ,null)
D.e3N=new A.t(!0,null,null,"PlusJakartaSans",null,null,18,B.ao,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8U=new A.E("D\xfavidas frequentes",null,D.e3N,null,null,null,null,null,null,null,null)
D.aPC=new A.cV(B.w,null,null,D.e8U,null)
D.aZx=new C.a6b(null)
D.aPF=new A.cV(B.w,null,null,D.aZx,null)
D.efJ=new A.E("Pagamento confirmado!",null,B.iY,null,null,null,null,null,null,null,null)
D.aQ_=new A.cV(B.w,null,null,D.efJ,null)
D.edL=new A.E("Use o c\xf3digo copia e cola abaixo para pagar.",null,B.eP,B.I,null,null,null,null,null,null,null)
D.aQ3=new A.cV(B.w,null,null,D.edL,null)
D.ee6=new A.E("O prazo para pagar acabou e ele n\xe3o recebe mais pagamento. Se voc\xea j\xe1 pagou, confira agora. Se n\xe3o pagou, gere um c\xf3digo novo.",null,B.eP,B.I,null,null,null,null,null,null,null)
D.aQk=new A.cV(B.w,null,null,D.ee6,null)
D.xy=new A.F(1,0.16862745098039217,0.06666666666666667,0.09411764705882353,B.p)
D.YJ=new A.F(1,0.788235294117647,0.0784313725490196,0.22745098039215686,B.p)
D.m4=new A.F(1,1,0.44313725490196076,0.5529411764705883,B.p)
D.b2A=new A.O(0,24,0,48)
D.b3e=new A.O(12,8,16,4)
D.b3x=new A.O(16,0,16,18)
D.b3E=new A.O(16,10,16,18)
D.a0P=new C.NX(0,"aguardando")
D.a0Q=new C.NX(1,"confirmado")
D.DF=new C.NX(2,"expirado")
D.e0I=new A.t(!0,null,null,"PlusJakartaSans",null,null,22,B.ao,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efT=new A.E("Assinatura",null,D.e0I,null,null,null,null,null,null,null,null)
D.ekX=new A.E("Gerencie seu plano e a renova\xe7\xe3o",null,P.mM,null,null,null,null,null,null,null,null)
D.c9I=w([D.efT,B.aD,D.ekX],x.p)
D.aXO=new A.e9(B.B,B.d,B.e,B.n,null,B.i,null,0,D.c9I,null)
D.b7l=new A.aO(1,B.P,D.aXO,null)
D.Od=new A.ag(61327,"MaterialIcons",!1)
D.boH=new A.ag(62537,"MaterialIcons",!1)
D.aTb=new A.F(1,0.8784313725490196,0.6352941176470588,0.23529411764705882,B.p)
D.bpo=new A.a4(D.boH,64,D.aTb,null,null,null)
D.bpN=new A.a4(B.h6,26,D.m4,null,null,null)
D.br1=new A.a4(T.a29,16,null,null,null,null)
D.brd=new A.a4(B.d5,19,B.bu,null,null,null)
D.bs1=new A.a4(N.dp,14,B.o,null,null,null)
D.btj=new A.a4(At.v2,18,D.m4,null,null,null)
D.btN=new A.a4(A5.em,18,D.m4,null,null,null)
D.btS=new A.a4(B.jP,16,D.m4,null,null,null)
D.bv2=new A.a4(B.en,16,B.a2,null,null,null)
D.bvN=new A.a4(Ag.v5,36,B.o,null,null,null)
D.bvZ=new A.a4(B.dQ,32,B.o,null,null,null)
D.bwi=new A.a4(A0.nz,20,B.ai,null,null,null)
D.duD=new A.Y("Para quem \xe9 Estudos Jur\xeddicos?","Estudos Jur\xeddicos \xe9 feito para estudantes de Direito, concurseiros e advogados que precisam de agilidade no dia a dia jur\xeddico. Consulte qualquer lei atualizada em segundos, tire d\xfavidas com IA jur\xeddica 24h, gere resumos autom\xe1ticos, ou\xe7a leis inteiras narradas, estude com flashcards e mapas mentais, acompanhe novidades legislativas em tempo real e leve toda a biblioteca no bolso, na faculdade, no trabalho, no f\xf3rum ou revisando para a pr\xf3xima prova.")
D.dxA=new A.Y("Posso cancelar quando quiser?","Nos planos mensal e anual, sim. O cancelamento \xe9 feito direto na sua conta, sem burocracia, e voc\xea mant\xe9m o acesso Premium at\xe9 o fim do per\xedodo pago. O vital\xedcio \xe9 pagamento \xfanico, sem renova\xe7\xe3o para cancelar.")
D.dy1=new A.Y("O pagamento \xe9 seguro?","O pagamento \xe9 processado pelo Asaas, por PIX ou cart\xe3o, com criptografia SSL. Os dados do cart\xe3o v\xe3o s\xf3 para essa cobran\xe7a e n\xe3o ficam salvos no aplicativo.")
D.dvp=new A.Y("Funciona em v\xe1rios dispositivos?","Sim. Sua assinatura sincroniza no App, no Desktop e na Web, estude onde e quando quiser, do mesmo jeito.")
D.bZK=w([D.duD,D.dxA,D.dy1,D.dvp],x.L)
D.dB5=new A.aG(B.fu,"IA Jur\xeddica Ilimitada","Tire d\xfavidas 24/7 sem limite di\xe1rio.")
D.dBf=new A.aG(B.r3,"Desktop, Web e Mobile","Tudo sincronizado + 20 recursos exclusivos.")
D.dCG=new A.aG(B.kA,"Quest\xf5es OAB","Corre\xe7\xe3o detalhada por IA em segundos.")
D.dCg=new A.aG(Av.v_,"Narra\xe7\xe3o de Leis","Voz humana para ouvir leis inteiras.")
D.dD7=new A.aG(B.e9,"Radar Legislativo","Alertas de PLs e decis\xf5es em tempo real.")
D.dAu=new A.aG(B.r2,"Biblioteca Premium","Ebooks e materiais completos liberados.")
D.dD3=new A.aG(B.en,"Sem an\xfancios","Zero interrup\xe7\xf5es durante o estudo.")
D.dAH=new A.aG(B.dQ,"Suporte priorit\xe1rio","Atendimento r\xe1pido pela equipe Estudos Jur\xeddicos.")
D.c4O=w([D.dB5,D.dBf,D.dCG,D.dCg,D.dD7,D.dAu,D.dD3,D.dAH],A.K("q<+(ag,c,c)>"))
D.dys=new A.Y("beneficios","Benef\xedcios")
D.dtO=new A.Y("historico","Hist\xf3rico")
D.dz5=new A.Y("pagamento","Pagamento")
D.c5b=w([D.dys,D.dtO,D.dz5],x.L)
D.dr6=new C.Y8("mensal","Mensal","R$ 29,90","/m\xeas","Cobrado mensalmente",null)
D.dr7=new C.Y8("anual","Anual","R$ 99,90","/ano","Equivalente a R$ 8,33/m\xeas, cobrado anualmente","-72%")
D.dr8=new C.Y8("vitalicio","Vital\xedcio","R$ 149,90","","Pagamento \xfanico, sem renova\xe7\xe3o","SEM RENOVA\xc7\xc3O")
D.cac=w([D.dr6,D.dr7,D.dr8],A.K("q<Y8>"))
D.cqS=w(["creditCardExpirationDate"],x.s)
D.cqT=w(["creditCardName"],x.s)
D.cqU=w(["creditCardNumber"],x.s)
D.cqV=w(["creditCardSecurityCode"],x.s)
D.dwc=new A.Y(B.c_,"Vade Mecum completo, todas as leis em vigor, sempre atualizadas")
D.dwo=new A.Y(B.fN,"Horus 24h no WhatsApp, assistente jur\xeddico com todas as fun\xe7\xf5es")
D.dwJ=new A.Y(B.fu,"IA jur\xeddica ilimitada, tire d\xfavidas, gere pe\xe7as e estude sem parar")
D.dyC=new A.Y(B.r2,"Biblioteca profissional com +200 livros e ebooks jur\xeddicos")
D.dAc=new A.Y(B.cT,"Narra\xe7\xe3o nativa, ou\xe7a leis inteiras com voz humana")
D.dv8=new A.Y(B.bW,"Resumos autom\xe1ticos por IA de leis, artigos e livros")
D.dwH=new A.Y(B.dQ,"Fun\xe7\xf5es do artigo, explicar, mapa mental, flashcards e mais")
D.dwK=new A.Y(B.r3,"Acesso completo no Desktop, Web e App sincronizados")
D.dvN=new A.Y(B.en,"Radar Legislativo em tempo real, nenhuma novidade escapa")
D.dy9=new A.Y(B.ib,"Uso profissional liberado, advogados, servidores e concurseiros")
D.dzT=new A.Y(Ah.uU,"Sem an\xfancios, suporte priorit\xe1rio e atualiza\xe7\xf5es antecipadas")
D.cuM=w([D.dwc,D.dwo,D.dwJ,D.dyC,D.dAc,D.dv8,D.dwH,D.dwK,D.dvN,D.dy9,D.dzT],A.K("q<+(ag,c)>"))
D.cGo=w(["postalCode"],x.s)
D.dyF=new A.Y("Como cancelo minha assinatura?","Em Cancelar renova\xe7\xe3o, no cart\xe3o do plano ou na aba Pagamento, voc\xea cancela a qualquer momento. Nenhuma cobran\xe7a nova \xe9 gerada e voc\xea mant\xe9m acesso Premium at\xe9 o fim do per\xedodo pago.")
D.due=new A.Y("Vou perder minhas anota\xe7\xf5es se cancelar?","N\xe3o. Anota\xe7\xf5es, grifos e hist\xf3rico ficam salvos permanentemente na sua conta.")
D.dyS=new A.Y("Quando a pr\xf3xima cobran\xe7a acontece?","Na data de renova\xe7\xe3o exibida acima.")
D.cIJ=w([D.dyF,D.due,D.dyS],x.L)
D.cL6=w(["telephoneNumber"],x.s)
D.cQT=w([B.ai,B.o,B.bu,Ab.cp,B.bs],x.W)
D.cQY=w(["IA Jur\xeddica ilimitada 24/7","Quest\xf5es OAB com corre\xe7\xe3o por IA","Narra\xe7\xe3o humana de leis inteiras","Radar Legislativo em tempo real","Biblioteca completa de ebooks","+20 recursos Premium exclusivos"],x.s)
D.d8k={mensal:0,anual:1,vitalicio:2}
D.akJ=new A.a1(D.d8k,[29.9,99.9,149.9],A.K("a1<c,V>"))
D.eaX=new A.E("Nenhum registro anterior.",null,B.bM,null,null,null,null,null,null,null,null)
D.aPN=new A.cV(B.w,null,null,D.eaX,null)
D.deu=new A.B(S.lk,D.aPN,null)
D.awL=new A.t(!0,null,null,"PlusJakartaSans",null,null,14,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edo=new A.E("PERGUNTAS FREQUENTES",null,D.awL,null,null,null,null,null,null,null,null)
D.ckW=w([AB.a3i,B.O,D.edo],x.p)
D.dIb=new A.aU(B.F,B.d,B.e,B.j,null,B.i,null,0,D.ckW,null)
D.df8=new A.B(Ai.y_,D.dIb,null)
D.ecf=new A.E("Carregando\u2026",null,B.bM,null,null,null,null,null,null,null,null)
D.aPu=new A.cV(B.w,null,null,D.ecf,null)
D.dfo=new A.B(S.lk,D.aPu,null)
D.enx=new A.E("Escolha o plano ideal e aprove sem barreiras.",null,B.eP,B.I,null,null,null,null,null,null,null)
D.dfp=new A.B(B.cg,D.enx,null)
D.dfT=new A.B(B.cg,AA.a4w,null)
D.ecV=new A.E("Processando\u2026",null,null,null,null,null,null,null,null,null,null)
D.cH6=w([B.lG,B.O,D.ecV],x.p)
D.dHD=new A.aU(B.F,B.al,B.e,B.j,null,B.i,null,0,D.cH6,null)
D.e9l=new A.E("Processando...",null,null,null,null,null,null,null,null,null,null)
D.c_U=w([B.lG,B.O,D.e9l],x.p)
D.dHK=new A.aU(B.F,B.al,B.e,B.j,null,B.i,null,0,D.c_U,null)
D.e9T=new A.E("Gerando PIX...",null,null,null,null,null,null,null,null,null,null)
D.cgV=w([B.lG,B.O,D.e9T],x.p)
D.dHX=new A.aU(B.F,B.al,B.e,B.j,null,B.i,null,0,D.cgV,null)
D.bum=new A.a4(B.mc,14,B.a2,null,null,null)
D.emk=new A.E("Criptografia SSL, processado por Asaas",null,B.by,B.I,null,null,null,null,null,null,null)
D.b9I=new A.bU(1,B.am,D.emk,null)
D.cz9=w([D.bum,B.aL,D.b9I],x.p)
D.dI5=new A.aU(B.F,B.al,B.e,B.j,null,B.i,null,0,D.cz9,null)
D.dOt=new A.ac(12,12,An.BZ,null)
D.eiB=new A.E("Aguardando confirma\xe7\xe3o do pagamento. O Premium s\xf3 libera depois que ele confirmar.",null,B.by,B.I,null,null,null,null,null,null,null)
D.b9K=new A.bU(1,B.am,D.eiB,null)
D.c8q=w([D.dOt,B.O,D.b9K],x.p)
D.dIl=new A.aU(B.F,B.al,B.e,B.j,null,B.i,null,0,D.c8q,null)
D.edu=new A.E("TUDO QUE VOC\xca DESBLOQUEIA",null,D.awL,null,null,null,null,null,null,null,null)
D.cMf=w([H.a3I,B.O,D.edu],x.p)
D.dIG=new A.aU(B.F,B.d,B.e,B.j,null,B.i,null,0,D.cMf,null)
D.eme=new A.E("4.9 \xb7 Nota m\xe1xima na Play Store",null,B.by,null,null,null,null,null,null,null,null)
D.cgM=w([I.r8,I.r8,I.r8,I.r8,I.r8,B.O,D.eme],x.p)
D.dIH=new A.aU(B.F,B.al,B.e,B.j,null,B.i,null,0,D.cgM,null)
D.bqv=new A.a4(B.ib,12,B.o,null,null,null)
D.awp=new A.t(!0,B.a2,null,null,null,null,11,B.Y,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.enN=new A.E("USO PROFISSIONAL",null,D.awp,null,null,null,null,null,null,null,null)
D.cKC=w([D.bqv,B.aL,D.enN],x.p)
D.dIL=new A.aU(B.F,B.d,B.E,B.j,null,B.i,null,0,D.cKC,null)
D.d6Q={OVERDUE:0,EXPIRED:1,CANCELLED:2,CANCELED:3,DELETED:4,REFUNDED:5,CHARGEBACK_REQUESTED:6,CHARGEBACK_DISPUTE:7}
D.dLN=new A.c5(D.d6Q,8,A.K("c5<c>"))
D.bn0=new A.ag(58614,"MaterialIcons",!1)
D.bus=new A.a4(D.bn0,96,B.C,null,null,null)
D.dOB=new A.ac(208,208,D.bus,null)
D.aQE=new A.hJ(2,null,null,null,null,B.dN,null,null,null,null)
D.dP7=new A.ac(18,18,D.aQE,null)
D.bvf=new A.a4(D.Od,16,null,null,null,null)
D.dR7=new L.JS("Cart\xe3o",D.bvf,null)
D.bpd=new A.ag(984645,"MaterialIcons",!1)
D.bxr=new A.a4(D.bpd,16,null,null,null,null)
D.dR8=new L.JS("PIX",D.bxr,null)
D.auD=new C.yR(null,null)
D.dSD=new A.a_b(2,"characters")
D.dUI=new A.t(!0,null,null,"PlusJakartaSans",null,null,30,B.fe,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dV5=new A.t(!0,B.f,null,null,null,null,10,B.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWp=new A.t(!0,B.ey,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWz=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,24,B.fe,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYd=new A.t(!0,null,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYn=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,21,B.ao,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZh=new A.t(!0,null,null,null,null,null,14,B.Y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2c=new A.t(!0,B.a2,null,null,null,null,11,null,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2Z=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,40,B.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3g=new A.t(!0,B.o,null,"PlusJakartaSans",null,null,15,B.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8N=new A.E("Falha na cobran\xe7a",null,A1.bS,null,null,null,null,null,null,null,null)
D.e99=new A.E("Parcelas",null,B.by,null,null,null,null,null,null,null,null)
D.e9i=new A.E("Suas anota\xe7\xf5es, grifos, favoritos e hist\xf3rico ficam salvos permanentemente na sua conta, mesmo ap\xf3s o cancelamento.",null,A_.IM,null,null,null,null,null,null,null,null)
D.eaK=new A.E("Cancelar a renova\xe7\xe3o?",null,T.TF,null,null,null,null,null,null,null,null)
D.eb5=new A.E("Sim, cancelar renova\xe7\xe3o",null,null,null,null,null,null,null,null,null,null)
D.ebb=new A.E("J\xe1 paguei, conferir agora",null,null,null,null,null,null,null,null,null,null)
D.ax2=new A.E("Ver planos",null,null,null,null,null,null,null,null,null,null)
D.ebU=new A.E("Suporte",null,null,null,null,null,null,null,null,null,null)
D.ebW=new A.E("dias evoluindo com Premium",null,P.mM,null,null,null,null,null,null,null,null)
D.e2E=new A.t(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecz=new A.E("Ao cancelar a renova\xe7\xe3o, nenhuma cobran\xe7a nova ser\xe1 gerada. Seu Premium continua at\xe9 o fim do per\xedodo j\xe1 pago e depois volta ao plano gratuito.",null,D.e2E,null,null,null,null,null,null,null,null)
D.edz=new A.E("Sua jornada no Estudos Jur\xeddicos",null,Aa.IB,null,null,null,null,null,null,null,null)
D.eex=new A.E("Depois do per\xedodo pago, voc\xea perde:",null,B.c5,null,null,null,null,null,null,null,null)
D.eeK=new A.E("Continuar com Premium",null,null,null,null,null,null,null,null,null,null)
D.efq=new A.E("Nenhuma cobran\xe7a nova ser\xe1 gerada. Voc\xea mant\xe9m o Premium at\xe9 o fim do per\xedodo j\xe1 pago e depois volta ao plano gratuito.",null,H.Iv,null,null,null,null,null,null,null,null)
D.egm=new A.E("Voltar ao app",null,null,null,null,null,null,null,null,null,null)
D.ehT=new A.E("Alterar forma de pagamento",null,null,null,null,null,null,null,null,null,null)
D.ek3=new A.E("Ainda quero cancelar a renova\xe7\xe3o",null,null,null,null,null,null,null,null,null,null)
D.dZA=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,26,B.fe,null,-0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ema=new A.E("ESTUDE SEM LIMITES",null,D.dZA,null,null,null,null,null,null,null,null)
D.e0E=new A.t(!0,null,null,"PlusJakartaSans",null,null,22,B.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emx=new A.E("Voc\xea agora tem Estudos Jur\xeddicos Premium.",null,D.e0E,B.I,null,null,null,null,null,null,null)
D.eny=new A.E("Come\xe7ar a estudar",null,null,null,null,null,null,null,null,null,null)
D.f6C=new A.z("confirmacao-confetes",x.O)
D.fa2=new A.z("confirmacao-check-confetes",x.O)
D.faS=new A.z("suporte-assinatura",x.O)
D.fcW=new A.z("aviso-empilhado-estudos",x.O)
D.fh_=new C.aHf(null)
D.fhR=new C.RY(B.kB,"Teste de 3 dias",null)
D.bmw=new A.ag(57470,"MaterialIcons",!1)
D.fhS=new C.RY(D.bmw,"Vital\xedcio",null)
D.fhT=new C.RY(B.dQ,"Concedido",null)
D.azK=new C.aRN(null)})()};
(a=>{a["PygcRJQVN/L9Us8VgqA8oYvS10s="]=a.current})($__dart_deferred_initializers__);