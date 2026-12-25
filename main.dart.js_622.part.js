((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,X,L,Y,I,Z,A_,A0,A1,A2,A3,A4,A5,M,A6,A7,P,A8,A9,Aa,Ab,N,Ac,Ad,Ae,Af,K,Ag,Q,Ah,Ai,R,Aj,S,Ak,C={
eOD(d){var w,v,u=A.S("\\D",!0,!1,!1,!1),t=A.a6(d,u,""),s=t.length>16?B.b.Z(t,0,16):t,r=A.a([],x.s)
for(u=s.length,w=0;w<u;w=v){v=w+4
r.push(B.b.Z(s,w,v>u?u:v))}return B.c.a3(r," ")},
eOF(d){var w=A.S("\\D",!0,!1,!1,!1),v=A.a6(d,w,""),u=v.length>11?B.b.Z(v,0,11):v
w=u.length
if(w<=3)return u
if(w<=6)return B.b.Z(u,0,3)+"."+B.b.az(u,3)
if(w<=9)return B.b.Z(u,0,3)+"."+B.b.Z(u,3,6)+"."+B.b.az(u,6)
return B.b.Z(u,0,3)+"."+B.b.Z(u,3,6)+"."+B.b.Z(u,6,9)+"-"+B.b.az(u,9)},
eOE(d){var w=A.S("\\D",!0,!1,!1,!1),v=A.a6(d,w,""),u=v.length>8?B.b.Z(v,0,8):v
if(u.length<=5)return u
return B.b.Z(u,0,5)+"-"+B.b.az(u,5)},
eOH(d){var w=A.S("\\D",!0,!1,!1,!1),v=A.a6(d,w,""),u=v.length>4?B.b.Z(v,0,4):v
if(u.length<=2)return u
return B.b.Z(u,0,2)+"/"+B.b.az(u,2)},
eOG(d){var w=A.S("\\D",!0,!1,!1,!1),v=A.a6(d,w,""),u=v.length>11?B.b.Z(v,0,11):v
w=u.length
if(w===0)return""
if(w<=2)return"("+u
if(w<=7)return"("+B.b.Z(u,0,2)+") "+B.b.az(u,2)
return"("+B.b.Z(u,0,2)+") "+B.b.Z(u,2,7)+"-"+B.b.az(u,7)},
dHO(d){var w,v,u=d<0?"-":"",t=B.l.aS(Math.abs(d),2).split("."),s=t[0],r=A.a([],x.s)
for(w=s.length;w>0;w=v){v=w-3
B.c.ec(r,0,B.b.Z(s,v<0?0:v,w))}return u+"R$ "+B.c.a3(r,".")+","+t[1]},
ebw(d){var w=null,v=A.S("\\D",!0,!1,!1,!1),u=A.a6(d,v,"")
if(u.length!==11)return!1
v=A.S("^(\\d)\\1{10}$",!0,!1,!1,!1)
if(v.b.test(u))return!1
v=new C.dGB(u)
return J.A(v.$1(9),A.eX(u[9],w,w))&&J.A(v.$1(10),A.eX(u[10],w,w))},
eSZ(d){var w,v,u=A.S("\\D",!0,!1,!1,!1),t=A.a6(d,u,"")
u=t.length
if((u===12||u===13)&&B.b.O(t,"55"))t=B.b.az(t,2)
u=t.length
if(u!==10&&u!==11)return!1
w=A.S("^(\\d)\\1+$",!0,!1,!1,!1)
if(w.b.test(t))return!1
v=A.eX(B.b.Z(t,0,2),null,null)
if(v<11||v>99)return!1
return u===11?t[2]==="9":B.b.k("2345",t[2])},
eeF(d,e,f,g,h,i,j,k,l){var w,v,u,t=null,s="\\D",r=A.S(s,!0,!1,!1,!1)
r=A.a6(i,r,"").length
if(r<13||r>19)return"Confira o n\xfamero do cart\xe3o."
if(B.b.q(h).length<3)return"Informe o nome como est\xe1 no cart\xe3o."
r=A.S(s,!0,!1,!1,!1)
w=A.a6(l,r,"")
if(w.length!==4)return"Confira a validade do cart\xe3o."
v=A.eX(B.b.Z(w,0,2),t,t)
u=2000+A.eX(B.b.az(w,2),t,t)
r=!0
if(v>=1)if(v<=12)if(u>=A.cH(d))r=u===A.cH(d)&&v<A.cA(d)
if(r)return"Cart\xe3o vencido ou validade inv\xe1lida."
r=A.S(s,!0,!1,!1,!1)
if(A.a6(g,r,"").length>=3){r=A.S(s,!0,!1,!1,!1)
r=A.a6(g,r,"").length>4}else r=!0
if(r)return"Confira o c\xf3digo de seguran\xe7a do cart\xe3o."
if(!C.ebw(f))return"Confira o CPF do titular. Ele precisa ter 11 n\xfameros v\xe1lidos."
if(!C.eSZ(k))return"Confira o celular com DDD. Exemplo: (11) 98765-4321."
r=A.S(s,!0,!1,!1,!1)
if(A.a6(e,r,"").length!==8)return"Confira o CEP."
if(B.b.q(j).length===0)return"Informe o n\xfamero do endere\xe7o do titular."
return t},
eeG(d){if(!C.ebw(d))return"Confira o CPF. Ele precisa ter 11 n\xfameros v\xe1lidos."
return null},
b_A(d){var w=D.akH.h(0,d)
if(w==null)throw A.y(A.he(d,"planoId","Plano desconhecido"))
return w},
ed6(d){var w,v=J.P(d)
if(J.A(v.h(d,"confirmed"),!0))return!0
v=v.h(d,"status")
w=v==null?null:B.b.q(J.a3(v)).toUpperCase()
return w==="CONFIRMED"||w==="RECEIVED"||w==="PAID"},
eLX(d,e){var w=e.eE(6e8)
if(d!=null&&d.op(w))return d
return w},
eLQ(d){var w,v,u
if(C.ed6(d)||J.A(J.w(d,"pago"),!0))return D.a0O
w=J.P(d)
v=w.h(d,"status")
if(D.dLL.k(0,v==null?null:B.b.q(J.a3(v)).toUpperCase()))return D.DB
v=w.h(d,"pixExpirationDate")
if(v==null)v=w.h(d,"expirationDate")
w=v==null?w.h(d,"expiresAt"):v
u=A.en(A.n(w==null?"":w))
if(u!=null){w=Date.now()
w=!u.iB(new A.aL(w,0,!1))}else w=!1
if(w)return D.DB
return D.a0N},
eKt(d,e){var w,v,u,t=null,s=(d==null?"":d).split("|")
if(s.length!==2)return t
w=A.b7(s[0],t)
v=B.b.q(s[1])
if(w==null||v.length===0)return t
u=e.d1(new A.aL(A.iu(w,0),0,!1)).a
if(u<0||u>864e8)return t
return v},
dSQ(d){return new C.ak7(d)},
dGB:function dGB(d){this.a=d},
b8x:function b8x(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
abD:function abD(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
NX:function NX(d,e){this.a=d
this.b=e},
ak7:function ak7(d){this.a=d},
bIc:function bIc(){},
bId:function bId(){},
QQ:function QQ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
am5:function am5(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cUG:function cUG(d){this.a=d},
cUH:function cUH(d){this.a=d},
cUE:function cUE(d){this.a=d},
cUF:function cUF(d){this.a=d},
cUD:function cUD(d,e,f){this.a=d
this.b=e
this.c=f},
cUB:function cUB(d){this.a=d},
cUC:function cUC(d,e){this.a=d
this.b=e},
cUy:function cUy(d){this.a=d},
cUz:function cUz(d,e,f){this.a=d
this.b=e
this.c=f},
cUA:function cUA(d){this.a=d},
cUt:function cUt(d){this.a=d},
cUu:function cUu(d){this.a=d},
cUw:function cUw(d){this.a=d},
cUx:function cUx(d){this.a=d},
cUv:function cUv(d){this.a=d},
cUs:function cUs(d,e,f){this.a=d
this.b=e
this.c=f},
cUo:function cUo(){},
cUp:function cUp(d){this.a=d},
cUn:function cUn(d,e){this.a=d
this.b=e},
cUq:function cUq(d){this.a=d},
cUr:function cUr(){},
aRJ:function aRJ(d){this.a=d},
apq:function apq(){},
jX(d,e){var w,v=null,u=d.a_(x.J).f
u.UK()
w=A.p(16)
u.aJ(A.cI(v,v,v,Ad.XM,B.wf,B.v,v,A.M(A.a([D.brf,B.ae,A.Z(A.d(e,v,v,v,v,v,B.kY,v,v,v),1)],x.p),B.j,v,B.d,B.e,0,v,v),v,B.a9,10,v,D.fcV,D.b3z,v,v,v,new A.bg(w,B.bq),v,v))},
Y6:function Y6(d,e,f,g,h,i){var _=this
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
b4Q:function b4Q(d){this.a=d},
fR:function fR(d,e,f){this.c=d
this.d=e
this.a=f},
yR:function yR(d,e){this.c=d
this.a=e},
amI:function amI(){var _=this
_.d=$
_.e="anual"
_.r=_.f=null
_.w=!0
_.y=_.x=!1
_.c=_.a=null},
dgK:function dgK(d,e,f){this.a=d
this.b=e
this.c=f},
dgL:function dgL(d){this.a=d},
dgE:function dgE(d,e){this.a=d
this.b=e},
dgF:function dgF(d){this.a=d},
dgG:function dgG(d,e,f){this.a=d
this.b=e
this.c=f},
dgH:function dgH(d){this.a=d},
dgJ:function dgJ(d,e){this.a=d
this.b=e},
dgI:function dgI(d){this.a=d},
dgQ:function dgQ(){},
dgP:function dgP(d){this.a=d},
dgN:function dgN(d,e){this.a=d
this.b=e},
dgM:function dgM(d,e){this.a=d
this.b=e},
dgO:function dgO(d,e){this.a=d
this.b=e},
aHB:function aHB(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aHc:function aHc(d){this.a=d},
bXB:function bXB(d){this.a=d},
adh:function adh(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
amw:function amw(){var _=this
_.d="beneficios"
_.e=null
_.f=!1
_.c=_.a=null},
dbB:function dbB(d){this.a=d},
dbC:function dbC(d,e){this.a=d
this.b=e},
dbD:function dbD(d){this.a=d},
dbE:function dbE(d){this.a=d},
dbA:function dbA(d){this.a=d},
dbG:function dbG(d,e){this.a=d
this.b=e},
dbF:function dbF(d,e){this.a=d
this.b=e},
RX:function RX(d,e,f){this.c=d
this.d=e
this.a=f},
SN:function SN(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Sq:function Sq(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
ahc:function ahc(){var _=this
_.e=_.d=!1
_.c=_.a=_.f=null},
ca9:function ca9(d){this.a=d},
ca8:function ca8(d,e){this.a=d
this.b=e},
caa:function caa(){},
ca_:function ca_(d){this.a=d},
ca0:function ca0(d){this.a=d},
ca1:function ca1(d){this.a=d},
ca2:function ca2(d){this.a=d},
ca5:function ca5(d){this.a=d},
ca6:function ca6(d){this.a=d},
ca4:function ca4(d){this.a=d},
ca7:function ca7(d){this.a=d},
ca3:function ca3(d){this.a=d},
a67:function a67(d){this.a=d},
aI2:function aI2(d,e){var _=this
_.d=null
_.cl$=d
_.au$=e
_.c=_.a=null},
bZD:function bZD(d,e,f){this.a=d
this.b=e
this.c=f},
aI1:function aI1(d,e){this.b=d
this.a=e},
aos:function aos(){}},D,F,E,Al,Am,G,An,Ao,Ap,T,H,U,Aq,Ar,As,V,At,Au,Av,Aw,Ax,Ay,Az,O,AA,AB,W
J=c[1]
A=c[0]
B=c[2]
X=c[242]
L=c[171]
Y=c[232]
I=c[748]
Z=c[456]
A_=c[493]
A0=c[531]
A1=c[359]
A2=c[349]
A3=c[384]
A4=c[938]
A5=c[415]
M=c[246]
A6=c[238]
A7=c[547]
P=c[599]
A8=c[578]
A9=c[393]
Aa=c[558]
Ab=c[277]
N=c[475]
Ac=c[978]
Ad=c[863]
Ae=c[815]
Af=c[534]
K=c[537]
Ag=c[540]
Q=c[304]
Ah=c[306]
Ai=c[532]
R=c[508]
Aj=c[383]
S=c[312]
Ak=c[695]
C=a.updateHolder(c[142],C)
D=c[945]
F=c[190]
E=c[589]
Al=c[216]
Am=c[224]
G=c[472]
An=c[837]
Ao=c[244]
Ap=c[588]
T=c[587]
H=c[646]
U=c[166]
Aq=c[645]
Ar=c[425]
As=c[630]
V=c[836]
At=c[296]
Au=c[810]
Av=c[873]
Aw=c[446]
Ax=c[323]
Ay=c[582]
Az=c[848]
O=c[338]
AA=c[983]
AB=c[967]
W=c[828]
C.b8x.prototype={}
C.abD.prototype={
gaW_(){var w=this.a
w=w==null?null:w.length!==0
return w===!0},
gaqu(){var w=this.b
w=w==null?null:w.length!==0
return w===!0},
aP_(d){var w=this,v=w.f
if(v==null)v=d
return new C.abD(w.a,w.b,w.c,w.d,C.eLX(w.e,v),v)},
aao(d){var w=this.e
return w==null?null:w.d1(d)}}
C.NX.prototype={
R(){return"EstadoPixVacatio."+this.b}}
C.ak7.prototype={}
C.bIc.prototype={
Dz(d,e,f){return this.bVV(d,e,f)},
aOM(d,e){return this.Dz(d,e,!1)},
bVV(d,e,f){var w=0,v=A.l(x.N),u,t=this,s,r,q,p,o,n
var $async$Dz=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:n=t.gZY()
if(n==null)s=null
else{n=n.gaM().e.a
n=n==null?null:n.r
n=n==null?null:n.a
s=n}if(s==null)s="sem-login"
w=3
return A.b(A.bm(),$async$Dz)
case 3:r=h
q="checkout_tentativa_v1:"+s+":"+d+":"+e
if(!f){p=C.eKt(A.bh(J.w(r.a,q)),new A.aL(Date.now(),0,!1))
if(p!=null){u=p
w=1
break}}o=d+"-"+e+"-"+1000*Date.now()+"-"+$.dO0().ke(0)
w=4
return A.b(r.aQ("String",q,""+Date.now()+"|"+o),$async$Dz)
case 4:u=o
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Dz,v)},
gZY(){var w,v
try{w=$.b_().b
w===$&&A.f()
return w}catch(v){return null}},
HS(d,e){return this.byw(d,e)},
byw(d,a0){var w=0,v=A.l(x.P),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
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
l=A.a1(e)
if(l instanceof A.vM){p=l
o=p.b
if(x.f.b(o)){l=J.w(o,"error")
if(l==null)l=J.w(o,"message")
j=l==null?null:J.a3(l)}else j=null
n=j
l=n
m=J.xa(l==null?"":l)
throw A.y(C.dSQ(J.cf(m)&&J.aq(m)<=160?m:"Erro ao processar pagamento."))}else throw e
w=6
break
case 3:w=2
break
case 6:i=q.a
l=x.f.b(i)
if(l&&J.w(i,"error")!=null){m=B.b.q(J.a3(J.w(i,"error")))
throw A.y(C.dSQ(B.b.gbz(m)&&m.length<=160?m:"Erro ao processar pagamento."))}if(q.b>=400)throw A.y(C.dSQ("Erro ao processar pagamento."))
h=x.N
g=x.z
u=l?A.bQ(i,h,g):A.H(h,g)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$HS,v)},
Li(d,e,f){return this.c71(d,e,f)},
c71(a0,a1,a2){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Li=A.h(function(a3,a4){if(a3===1){t.push(a4)
w=u}for(;;)switch(w){case 0:e=s.gZY()
if(e==null)e=null
else{e=e.gaM().e.a
e=e==null?null:e.r
e=e==null?null:e.z}r=F.dKN(e==null?a1:e)
n=a0.c.split("/")
e=n.length
q=e!==0?n[0]:""
p=e>1?n[1]:""
C.b_A(a2)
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
w=A.a1(d) instanceof C.ak7?8:10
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
case 5:if(!C.ed6(o))throw A.y(A.aS("Pagamento ainda n\xe3o confirmado. Ele pode estar pendente, confira sua assinatura antes de tentar de novo."))
return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Li,v)},
M6(d,e,f){return this.aXK(d,e,f)},
aXK(d,e,a0){var w=0,v=A.l(x.q),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$M6=A.h(function(a1,a2){if(a1===1)return A.i(a2,v)
for(;;)switch(w){case 0:C.b_A(a0)
s=t.gZY()
if(s==null)s=null
else{s=s.gaM().e.a
s=s==null?null:s.r
s=s==null?null:s.z}k="asaas-checkout"
j=A
i=a0
h=F.dKN(s==null?e:s)
g=d
f="idempotencyKey"
w=4
return A.b(t.aOM(a0,"pix"),$async$M6)
case 4:w=3
return A.b(t.HS(k,j.a5(["plan",i,"email",h,"cpfCnpj",g,f,a2],x.N,x.z)),$async$M6)
case 3:r=a2
s=new C.bId()
q=J.P(r)
p=s.$1(q.h(r,"pixQrCode"))
o=s.$1(q.h(r,"pixCopyPaste"))
n=s.$1(q.h(r,"paymentId"))
s=s.$1(q.h(r,"invoiceUrl"))
m=q.h(r,"pixExpirationDate")
if(m==null)m=q.h(r,"expirationDate")
q=m==null?q.h(r,"expiresAt"):m
l=new C.abD(p,o,n,s,A.en(A.n(q==null?"":q)),null).aP_(new A.aL(Date.now(),0,!1))
if(!l.gaW_()&&!l.gaqu()&&l.d==null)throw A.y(A.aS("Erro ao gerar PIX"))
u=l
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$M6,v)},
a6V(d){return this.c07(d)},
c07(d){var w=0,v=A.l(x.A),u,t=this,s
var $async$a6V=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=C
w=3
return A.b(t.HS("processar-pagamento",A.a5(["action","check-pix-status","paymentId",d],x.N,x.z)),$async$a6V)
case 3:u=s.eLQ(f)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$a6V,v)},
a9D(d){return this.c8a(d)},
c8a(d){var w=0,v=A.l(x.H),u=this
var $async$a9D=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.Dz(d,"pix",!0),$async$a9D)
case 2:return A.j(null,v)}})
return A.k($async$a9D,v)}}
C.QQ.prototype={
K(){var w=$.aD()
return new C.am5(new A.ci(B.aS,w),new A.ci(B.aS,w),new A.ci(B.aS,w),new A.ci(B.aS,w),new A.ci(B.aS,w),new A.ci(B.aS,w),new A.ci(B.aS,w),new A.ci(B.aS,w),A.H(x.N,x.x),null,null)}}
C.am5.prototype={
gZZ(){var w=this.d
if(w===$){this.a.toString
w=this.d=new C.bIc()}return w},
rA(){this.a.toString
var w=Date.now()
return new A.aL(w,0,!1)},
gaze(){var w=this
return A.a([w.e,w.f,w.r,w.w,w.x,w.y,w.z,w.Q],x.B)},
a2(){var w,v,u,t=this
t.a7()
w=L.e3W(null,0,2,t)
w.af(0,t.gaGc())
t.go!==$&&A.c_()
t.go=w
for(w=t.gaze(),v=t.gaz3(),u=0;u<8;++u)w[u].af(0,v)
F.CC("abriu_checkout",null,null,t.a.c.a)},
a2U(d){var w,v=this.id,u=v.h(0,d)
if(u!=null)return u
w=F.CC("preencheu_informacoes",d,null,this.a.c.a)
v.m(0,d,w)
return w},
az4(){var w,v,u,t,s,r,q,p,o=this
if(o.fy===0){w=o.e.a.a
v=o.f.a.a
u=o.r.a.a
t=o.w.a.a
s=o.x.a.a
r=o.y.a.a
q=o.z.a.a
p=o.Q.a.a
u=C.eeF(o.rA(),q,s,t,v,w,p,r,u)==null
w=u}else w=!1
if(w)o.a2U("cartao")
else if(o.fy===1&&C.eeG(o.x.a.a)==null)o.a2U("pix")},
aLL(d){if(this.fy===d)return
this.fy=d
this.az4()},
bFc(){var w=this.go
w===$&&A.f()
return this.aLL(w.d)},
p(){var w,v,u,t=this,s=t.cy
if(s!=null)s.T(0)
s=t.db
if(s!=null)s.T(0)
for(s=t.gaze(),w=t.gaz3(),v=0;v<8;++v){u=s[v]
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
a5=C.eeF(q.rA(),a2,e,g,k,m,a4,a0,i)
if(a5!=null){n=q.c
n.toString
C.jX(n,a5)
w=1
break}q.l(new C.cUG(q))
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
return A.b(m.Li(new C.b8x(n.a.a,l.a.a,j.a.a,h.a.a,f.a.a,d.a.a,a1.a.a,a3.a.a,q.as),k,i.a),$async$Is)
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
p=A.a1(a7)
n=q.c
if(n!=null){o=p instanceof A.iQ?p.a:""
C.jX(n,B.b.q("Erro ao processar pagamento. "+A.n(o)))}r.push(8)
w=7
break
case 5:r=[2]
case 7:t=2
if(q.c!=null)q.l(new C.cUH(q))
w=r.pop()
break
case 8:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$Is,v)},
R_(){var w=this.cy
if(w!=null)w.T(0)},
bBj(){var w,v=this
if(v.ay)return
v.R_()
v.l(new C.cUE(v))
w=v.c
w.toString
C.jX(w,"Pagamento PIX confirmado!")
v.a.toString},
ahv(){var w=this
w.R_()
if(w.c!=null&&!w.ay)w.l(new C.cUF(w))},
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
break}if(p===D.a0O)q.bBj()
else if(p===D.DB)q.ahv()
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
Pn(){var w=0,v=A.l(x.H),u,t=this,s,r,q
var $async$Pn=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:q=t.cx
if(q==null||t.ay||t.ch||t.dy||t.dx){w=1
break}s=t.dy=!0
t.R_()
w=3
return A.b(t.H1(q),$async$Pn)
case 3:r=e
if(t.c!=null?t.ay:s){w=1
break}if(r!==D.DB)t.ahv()
case 1:return A.j(u,v)}})
return A.k($async$Pn,v)},
bxN(d){var w=this,v={}
w.R_()
w.dy=!1
w.fr=d.aao(w.rA())
v.a=0
w.cy=A.ll(B.i7,new C.cUD(v,w,d))},
C7(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f
var $async$C7=A.h(function(d,a0){if(d===1){s.push(a0)
w=t}for(;;)switch(w){case 0:if(!q.at)m=q.cx!=null&&!q.ch
else m=!0
if(m){w=1
break}m=q.x
l=C.eeG(m.a.a)
if(l!=null){m=q.c
m.toString
C.jX(m,l)
w=1
break}q.l(new C.cUy(q))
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
case 11:q.R_()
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
k.a=B.mZ.bF(m)}catch(e){k.a=null}q.l(new C.cUz(k,q,o))
if(!q.ch)q.bxN(o)
r.push(8)
w=7
break
case 6:t=5
f=s.pop()
n=A.a1(f)
m=q.c
if(m!=null)C.jX(m,n instanceof A.iQ?n.a:"Erro ao gerar PIX")
r.push(8)
w=7
break
case 5:r=[2]
case 7:t=2
if(q.c!=null)q.l(new C.cUA(q))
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
break}q.l(new C.cUt(q))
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
else if(p===D.a0N){m=q.rA()
o=n.e
if(o!=null&&!o.iB(m))q.ahv()
else{m=q.c
m.toString
C.jX(m,"Ainda n\xe3o confirmou. Aguarde alguns instantes.")}}r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.c!=null)q.l(new C.cUu(q))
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
return A.b(A.nL(new A.mv(r)),$async$a_p)
case 3:if(t.c==null){w=1
break}t.l(new C.cUw(t))
s=t.c
s.toString
C.jX(s,"C\xf3digo PIX copiado!")
s=t.db
if(s!=null)s.T(0)
t.db=A.cB(B.xX,new C.cUx(t))
case 1:return A.j(u,v)}})
return A.k($async$a_p,v)},
Ov(d,e,f,g,h,i,j,k){var w=null,v=A.d(j,w,w,w,w,w,B.by,w,w,w),u=f?D.dSB:B.aQ
return new A.B(B.ko,A.x(A.a([v,B.ah,A.cT(!1,d,!1,w,!0,B.v,w,A.cW(),e,w,w,w,w,w,2,A.eb(w,new A.cb(4,A.p(12),B.bq),w,w,w,w,"",w,!0,new A.cb(4,A.p(12),B.bq),w,w,w,w,w,B.x,!0,w,B.yj,w,w,new A.cb(4,A.p(12),B.q1),w,w,w,w,w,w,w,w,w,i,w,w,w,w,w,w,w,w,j,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),B.H,!0,w,w,!1,w,!1,w,B.aH,w,w,w,w,w,k,w,h,w,1,w,w,!1,"\u2022",w,new C.cUs(f,g,e),w,w,w,!1,w,w,!1,w,!0,w,B.ak,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ag,w,u,w,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),w)},
ayh(d,e,f,g,h){return this.Ov(null,d,!1,e,null,f,g,h)},
ZX(d,e,f,g,h,i){return this.Ov(d,e,!1,f,null,g,h,i)},
biT(d,e,f,g,h){return this.Ov(d,e,f,null,null,g,h,B.fW)},
biU(d,e,f,g,h,i,j){return this.Ov(d,e,!1,f,g,h,i,j)},
biS(d,e,f){return this.Ov(null,d,!1,null,null,e,f,B.fW)},
b81(){var w,v,u,t,s,r,q,p,o=this,n=null,m=x.p,l=A.a([o.ZX(D.cqV,o.e,C.eKz(),"0000 0000 0000 0000","N\xfamero do cart\xe3o",B.iq),o.biT(D.cqU,o.f,!0,"Nome como est\xe1 no cart\xe3o","Nome no cart\xe3o"),A.M(A.a([A.Z(o.ZX(D.cqT,o.r,C.eKC(),"MM/AA","Validade",B.iq),1),B.U,A.Z(o.biU(D.cqW,o.w,new C.cUo(),4,"000","CVV",B.iq),1)],m),B.n,n,B.d,B.e,0,n,n),o.ayh(o.x,C.ebh(),"000.000.000-00","CPF do titular",B.iq),o.ZX(D.cL7,o.y,C.eKB(),"(00) 00000-0000","Telefone",B.jZ),A.M(A.a([A.Z(o.ZX(D.cGn,o.z,C.eKA(),"00000-000","CEP do titular",B.iq),2),B.U,A.Z(o.biS(o.Q,"N\xba","N\xba do endere\xe7o"),1)],m),B.n,n,B.d,B.e,0,n,n)],m)
if(o.a.c.a==="vitalicio"){w=o.as
v=A.eb(n,new A.cb(4,A.p(12),B.bq),n,n,n,n,n,n,!0,new A.cb(4,A.p(12),B.bq),n,n,n,n,n,B.x,!0,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,!0,!0,!1,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
u=A.a([],x.I)
for(t=x.c,s=1;s<=12;++s){r=o.a.c.a
q=D.akH.h(0,r)
if(q==null)A.aF(A.he(r,"planoId","Plano desconhecido"))
r=C.dHO(q/s)
p=s===1?"(\xe0 vista)":"sem juros"
u.push(new Am.kO(s,A.d(""+s+"x de "+r+" "+p,n,n,n,n,n,n,n,n,n),B.ix,n,t))}B.c.v(l,A.a([D.e97,B.ah,Al.auM(v,B.x,w,!1,u,new C.cUp(o),n,x.S),B.K],m))}m=o.at?n:o.gbFo()
w=A.bP(B.o,n,n,n,n,n,n,G.ip,n,n,new A.bg(A.p(12),B.A),n,n,n)
if(o.at)v=D.dHI
else{v=o.a.c.a
v=A.d("Pagar "+(v==="vitalicio"&&o.as>1?""+o.as+"x de "+C.dHO(C.b_A(v)/o.as):C.dHO(C.b_A(v))),n,n,n,n,n,B.dc,n,n,n)}l.push(A.cp(v,n,m,w))
l.push(B.K)
l.push(D.azL)
return A.bn(!0,n,l,n,n,Q.hp,n,n,B.B,!1)},
b85(){var w,v,u,t,s,r,q=this,p=null,o=q.cx,n=x.p,m=A.a([],n)
if(q.ay)B.c.v(m,A.a([B.jz,D.aPH,B.K,D.aQ1,B.M,D.aPs,B.bp,A.cp(D.egl,p,new C.cUq(q),A.bP(B.o,p,p,p,p,p,p,G.ip,p,p,new A.bg(A.p(12),B.A),p,p,p))],n))
else if(o==null){w=q.ayh(q.x,C.ebh(),"000.000.000-00","CPF",B.iq)
v=q.at?p:q.gaBL()
u=A.bP(B.o,p,p,p,p,p,p,G.ip,p,p,new A.bg(A.p(12),B.A),p,p,p)
B.c.v(m,A.a([w,A.cp(q.at?D.dHV:A.d("Gerar PIX, "+C.dHO(C.b_A(q.a.c.a)),p,p,p,p,p,B.dc,p,p,p),p,v,u),B.z,D.aPz],n))}else if(q.ch){w=q.at?p:q.gaBL()
v=A.bP(B.o,p,p,p,p,p,p,G.ip,p,p,new A.bg(A.p(12),B.A),p,p,p)
w=A.cp(A.d(q.at?"Gerando...":"Gerar novo c\xf3digo PIX",p,p,p,p,p,p,p,p,p),p,w,v)
v=q.CW?p:q.gaz2()
B.c.v(m,A.a([B.jz,D.bpq,B.K,D.aPu,B.M,D.aQm,B.bp,w,B.z,A.fr(D.eba,p,v,A.hu(p,p,p,p,p,p,p,p,p,p,p,G.ip,p,p,new A.bg(A.p(12),B.A),p,p,p,p,p))],n))}else{w=o.gaqu()||o.gaW_()?"Escaneie o QR Code ou copie o c\xf3digo":"Abra o link da fatura para pagar"
w=A.a([A.aR(A.d(w,p,p,p,p,p,A.af(p,p,p,p,p,p,p,p,p,p,p,14,p,p,B.q,p,p,!0,p,p,p,p,p,p,p,p),p,p,p),p,p,p),B.K],n)
v=q.fx
if(v!=null){u=A.p(16)
w.push(A.aR(A.r(p,A.dQt(v,B.w,p,new C.cUr(),B.aY,p,208,"QR Code do PIX",208),B.h,p,p,new A.u(B.f,p,p,u,p,p,B.k),p,p,p,p,B.ac,p,p,p),p,p,p))}else w.push(D.aQ5)
w.push(B.K)
v=A.p(12)
u=A.ah(B.a0,1)
t=o.b
if(t==null)t=o.d
v=A.Z(A.r(p,Y.jn(t==null?"":t,p,2,D.dYb,p),B.h,p,p,new A.u(B.x,p,u,v,p,p,B.k),p,p,p,p,Ac.a_D,p,p,p),1)
u=o.gaqu()?q.gbkR():p
t=q.ax
s=t?N.dp:A8.lq
w.push(A.M(A.a([v,A.b5(p,p,p,p,A.al(s,t?B.aj:B.a2,p,p,p,p),p,p,u,p,p,p,"Copiar c\xf3digo PIX",p)],n),B.j,p,B.d,B.e,0,p,p))
w.push(B.K)
n=q.fr
if(n==null)n=o.aao(q.rA())
n=(n==null?B.b20:n).a
r=n<0?0:B.l.fA(B.m.ah(n,1000)/1000)
w.push(A.aR(A.d("Pague em at\xe9 10 minutos. Tempo restante: "+(B.b.aN(B.m.n(B.m.ah(r,60)),2,"0")+":"+B.b.aN(B.m.n(B.m.a4(r,60)),2,"0")),p,p,p,p,p,B.dc,B.I,p,p),p,p,p))
w.push(B.M)
w.push(D.dIj)
w.push(B.z)
n=q.CW?p:q.gaz2()
v=A.hu(p,p,p,p,p,p,p,p,p,p,p,G.ip,p,p,new A.bg(A.p(12),B.A),p,p,p,p,p)
w.push(A.fr(A.d(q.CW?"Conferindo...":"J\xe1 paguei, conferir agora",p,p,p,p,p,p,p,p,p),p,n,v))
B.c.v(m,w)}m.push(B.K)
m.push(D.azL)
return A.bn(!0,p,m,p,p,Q.hp,p,p,B.B,!1)},
A(d){var w,v=this,u=null,t=A.a([D.dR5,D.dR6],x.a),s=v.a.c,r=A.p(12),q=v.go
q===$&&A.f()
w=x.p
return A.by(u,B.L,A.x(A.a([new C.mt("Checkout",D.Oa,s.b,B.o,u,u),A.r(u,new L.QA(t,q,u,new A.u(B.x,u,u,A.p(10),u,u,B.k),B.J,B.f,B.a2,v.gbQJ(),u),B.h,u,u,new A.u(B.aW,u,u,r,u,u,B.k),u,u,u,Ak.Mz,B.fc,u,u,u),A.Z(L.dRS(A.a([v.b81(),v.b85()],w),q),1)],w),B.j,u,B.d,B.e,0,B.i),u,u,u)}}
C.aRJ.prototype={
A(d){return D.dI3}}
C.apq.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
C.Y6.prototype={}
C.mt.prototype={
A(d){var w,v,u,t=this,s=null,r=t.f,q=A.aI(r,B.C,0.35)
q.toString
w=A.aI(r,B.C,0.45)
w.toString
w=A.a([q,r,w],x.W)
r=x.p
q=A.a([],r)
v=t.r
u=v==null
if(!u||X.dZ(d))q.push(new A.bW(B.a8,s,s,new A.dL(u?new C.b4Q(d):v,"Voltar",s),s))
q.push(B.ah)
q.push(A.al(t.d,B.f,s,s,s,30))
q.push(B.M)
q.push(A.d(t.c,s,s,s,s,s,D.dWx,s,s,s))
v=t.e
if(v!=null)B.c.v(q,A.a([B.aa,A.d(v,s,s,s,s,s,D.dWn,s,s,s)],r))
return A.r(s,A.ch(!1,new A.B(D.b3G,A.x(q,B.n,s,B.d,B.e,0,B.i),s),B.W,!0),B.h,s,s,new A.u(s,s,s,s,s,new A.aY(B.aO,B.b2,B.Q,w,B.dx,s),B.k),s,s,s,s,s,s,s,1/0)},
gaq(){return this.c}}
C.fR.prototype={
A(d){var w,v,u=null,t=this.d
if(t==null)t=B.ac
w=A.p(16)
v=A.ah(B.a0,1)
return A.r(u,A.aX(!1,B.G,!0,u,this.c,B.h,u,0,u,u,u,u,u,B.hv),B.h,u,u,new A.u(B.x,u,v,w,u,u,B.k),u,u,u,u,t,u,u,1/0)}}
C.yR.prototype={
K(){return new C.amI()}}
C.amI.prototype={
grL(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=w==null?new F.JP():w}return v},
a2(){this.a7()
F.CC("viu_planos",null,null,null)
this.jY()},
jY(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$jY=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.grL()
w=7
return A.b(o.r5(),$async$jY)
case 7:q=e
w=8
return A.b(o.T2(q),$async$jY)
case 8:p=e
if(r.c==null){w=1
break}r.l(new C.dgK(r,q,p))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new C.dgL(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$jY,v)},
Gt(d){return this.bdi(d)},
bdi(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m
var $async$Gt=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(q.x||q.w){w=1
break}q.l(new C.dgE(q,d))
p=q.f
if(p==null){n=q.c
n.toString
C.jX(n,q.y?"N\xe3o consegui ler sua conta. Confira a conex\xe3o e tente de novo.":"Fa\xe7a login para assinar")
w=1
break}q.l(new C.dgF(q))
q.a.toString
o=null
t=3
n=q.c
n.toString
m=A.bk(new C.dgG(q,d,p),null,x.y)
w=6
return A.b(A.ad(n,!1).ai(m),$async$Gt)
case 6:o=f
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.c!=null)q.l(new C.dgH(q))
w=r.pop()
break
case 5:if(q.c==null){w=1
break}w=7
return A.b(q.jY(),$async$Gt)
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
return A.b(A.lV(null,null,!0,null,new C.dgJ(r,q),t,null,!0,x.H),$async$Zn)
case 2:return A.j(null,v)}})
return A.k($async$Zn,v)},
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.r
if(!q.w){w=o==null?p:o.a
w=w===!0}else w=!1
if(w){w=q.grL()
v=q.f
o.toString
return new C.adh(w,o,v,q.gaew(),p)}w=B.aW.j(0.5)
v=A.p(999)
u=x.p
v=A.a([A.aR(A.r(p,D.dIJ,B.h,p,p,new A.u(w,p,A.ah(B.a0,1),v,p,p,B.k),p,p,p,p,B.y3,p,p,p),p,p,p),B.K,A.aR(A.r(p,D.ema,B.h,p,p,new A.u(B.o,p,p,A.p(16),A.a([new A.bw(0,B.ap,B.o.j(0.5),B.ha,24)],x.V),p,B.k),p,p,p,p,Ae.a08,p,p,p),p,p,p),B.K,D.dfn,B.z,D.dIF,O.lH],u)
if(q.w)v.push(D.dfR)
else{w=A.cw(d,B.bt)
w=w==null?p:w.gbY()
v.push(new A.ac(p,364*B.l.U((w==null?B.aR:w).aU(0,1),1,1.6),Ao.fU(!0,180,p,new C.dgP(q),3,p,B.cg,p,p,B.F,new C.dgQ(),!1),p))}v.push(O.lH)
w=A.a([D.dIE,B.K],u)
for(t=0;t<11;++t){s=D.cuL[t]
r=new A.ap(8,8)
w.push(new A.B(B.ce,new A.aU(B.F,B.d,B.e,B.n,p,B.i,p,0,A.a([A.r(p,A.al(s.a,B.o,p,p,p,14),B.h,p,p,new A.u(B.aW,p,p,new A.ay(r,r,r,r),p,p,B.k),p,24,p,p,p,p,p,24),B.U,new A.aO(1,B.P,A.d(s.b,p,p,p,p,p,B.t6,p,p,p),p)],u),p),p))}v.push(new A.B(B.cg,new C.fR(A.x(w,B.n,p,B.d,B.e,0,B.i),B.ak,p),p))
v.push(O.lH)
w=A.a([D.df6],u)
for(t=0;t<4;++t){s=D.bZM[t]
r=A.d(s.a,p,p,p,p,p,B.c4,p,p,p)
w.push(U.avd(A.a([new A.bW(B.a8,p,p,A.d(s.b,p,p,p,p,p,H.Ir,p,p,p),p)],u),B.fK,p,p,p,p,p,p,B.W,r))}v.push(new A.B(B.cg,new C.fR(A.x(w,B.n,p,B.d,B.e,0,B.i),I.a0p,p),p))
return A.by(p,B.L,A.x(A.a([D.aNN,A.Z(A.bn(!0,p,v,p,p,D.b2C,p,p,B.B,!1),1)],u),B.j,p,B.d,B.e,0,B.i),p,p,p)}}
C.aHB.prototype={
A(d){var w,v,u,t,s,r=this,q=null,p=r.c,o=p.b,n=p.w,m=r.d,l=p.c,k=p.d,j=A.p(16),i=m?B.x:B.x.j(0.7),h=A.p(16),g=m?B.o:B.a0
g=A.ah(g,m?2:1)
w=x.p
v=A.a([A.Z(A.d(o.toUpperCase(),q,q,q,q,q,D.e3e,q,q,q),1)],w)
if(n!=null){u=A.p(999)
v.push(A.r(q,A.d(n,q,q,q,q,q,A3.lL,q,q,q),B.h,q,q,new A.u(B.o,q,q,u,q,q,B.k),q,q,q,q,B.nq,q,q,q))}v=A.M(v,B.j,q,B.d,B.e,0,q,q)
v=A.a([v,B.z,A.M(A.a([A.d(l,q,q,q,q,q,D.dUG,q,q,q),B.bA,A.d(k,q,q,q,q,q,B.eP,q,q,q)],w),B.qy,q,B.d,B.e,0,B.bn,q),B.aD,A.d(p.e,q,q,q,q,q,B.by,q,q,q),B.z],w)
for(t=0;t<4;++t)v.push(new A.B(R.kp,new A.aU(B.F,B.d,B.e,B.j,q,B.i,q,0,A.a([D.bs3,B.O,new A.aO(1,B.P,A.d(Ay.adr[t],q,q,q,q,q,Ax.t9,q,q,q),q)],w),q),q))
v.push(B.bF)
w=r.e
u=w?q:r.r
s=A.bP(B.o,q,q,q,q,q,q,B.zT,q,q,new A.bg(A.p(12),B.A),q,q,q)
v.push(A.cp(w&&m?D.dHB:A.d("Assinar "+o,q,q,q,q,q,Az.TK,q,q,q),q,u,s))
v.push(B.M)
v.push(A.aR(A.d(p.a==="vitalicio"?"Pagamento \xfanico, sem renova\xe7\xe3o":"Cancele quando quiser",q,q,q,q,q,B.by,q,q,q),q,q,q))
return A.bA(q,!0,q,A.aA(!1,j,!0,A.r(q,A.x(v,B.n,q,B.d,B.e,0,B.i),B.h,q,q,new A.u(i,q,g,h,q,q,B.k),q,q,q,q,B.ak,q,q,q),q,!0,q,q,q,q,q,q,q,q,q,q,q,r.f,q,q,q,q,q,q,q),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,"Plano "+o+", "+l+" "+k,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,m,q,q,q,q,q,q,B.a7,q)}}
C.aHc.prototype={
A(d){var w=null
return A.ch(!1,new A.B(D.b3g,A.M(A.a([new A.dL(new C.bXB(d),"Voltar",w),B.bA,D.b7m],x.p),B.j,w,B.d,B.e,0,w,w),w),B.W,!0)}}
C.adh.prototype={
K(){return new C.amw()}}
C.amw.prototype={
ga21(){var w=this.a.d,v=w.c
if(v===E.hS)return"Plano vital\xedcio"
if(v===E.io)return"Acesso administrativo"
if(v===E.kR)return"Teste de 3 dias"
if(w.gSS())return"Plano anual"
if(this.a.d.gaTL())return"Plano mensal"
return"Plano Premium"},
gaH4(){var w=this.a.d
if(w.c===E.hS)return"R$ 149,90 pagamento \xfanico"
return w.gSS()||this.a.d.c===E.io?"R$ 99,90/ano":"R$ 29,90/m\xeas"},
gbmG(){var w,v=this.a.d.e
if(v==null)return null
w=B.m.ah(v.d1(new A.aL(Date.now(),0,!1)).a,864e8)
return w<0?0:w},
v5(d){var w
if(d==null)return"N\xe3o informado"
w=d.hR()
return B.b.aN(B.m.n(A.d9(w)),2,"0")+" de "+B.jm[A.cA(w)-1]+" de "+A.cH(w)},
Yp(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Yp=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=s.a.d.c===E.rG?A.d6(y.d,0,null):A.d6(y.a,0,null)
m=!1
u=3
w=6
return A.b(A.iX(n,B.eb,null),$async$Yp)
case 6:m=e
u=1
w=5
break
case 3:u=2
l=t.pop()
r=A.a1(l)
q=A.ak(l)
w=5
break
case 2:w=1
break
case 5:if(!m&&s.c!=null){o=s.c
o.toString
C.jX(o,"N\xe3o consegui abrir a loja. Abra Assinaturas na "+F.ayY(s.a.d.c)+".")}return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Yp,v)},
Yt(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l
var $async$Yt=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:n=A.d6("mailto:suporte@direitoprime.com.br?subject="+A.hH(2,"Suporte Estudos Jur\xeddicos Premium",B.aU,!1)+"&body="+A.hH(2,"Ol\xe1, sou assinante "+s.a.d.gaq()+" e preciso de ajuda.",B.aU,!1),0,null)
m=!1
u=3
w=6
return A.b(A.iX(n,B.ra,null),$async$Yt)
case 6:m=e
u=1
w=5
break
case 3:u=2
l=t.pop()
r=A.a1(l)
q=A.ak(l)
w=5
break
case 2:w=1
break
case 5:if(!m&&s.c!=null){o=s.c
o.toString
C.jX(o,"Suporte: suporte@direitoprime.com.br")}return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Yt,v)},
a_j(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m
var $async$a_j=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.e!=null||q.f){w=1
break}q.l(new C.dbB(q))
t=4
w=7
return A.b(q.a.c.a7K(),$async$a_j)
case 7:p=e
if(q.c==null){r=[1]
w=5
break}q.l(new C.dbC(q,p))
r.push(6)
w=5
break
case 4:t=3
m=s.pop()
if(q.c!=null){q.l(new C.dbD(q))
n=q.c
n.toString
C.jX(n,"N\xe3o consegui ler o hist\xf3rico agora.")}r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new C.dbE(q))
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
return A.b(A.dl(B.x,null,new C.dbA(u),null,s,!0,!0,!0,A2.dG,null,null,!1,!1,x.y),$async$q9)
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
A(b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="App Store",a0="Google Play",a1="Cancelar renova\xe7\xe3o na loja",a2="Cancelar renova\xe7\xe3o",a3="Premium vital\xedcio",a4="SUBSCRIPTION_STATE_IN_GRACE_PERIOD",a5=f.gbmG(),a6=f.a.d.gSS()||f.a.d.c===E.io?365:30,a7=a5==null,a8=a7?0:B.l.U((a6-a5)/a6,0,1),a9=f.a.d.c,b0=a9===E.GV||a9===E.rG,b1=a9===E.io||a9===E.hS||a9===E.kR
a9=A.p(20)
w=A.ah(D.qx,1)
v=x.p
u=A.a([new C.RX(B.d4,"Ativa",e)],v)
if(f.a.d.c===E.io)u.push(D.fhP)
if(f.a.d.c===E.hS)u.push(D.fhO)
if(f.a.d.c===E.kR)u.push(D.fhN)
u=A.cs(B.az,u,B.aM,e,0,8)
t=A.p(14)
t=A.r(e,D.bpP,B.h,e,e,new A.u(D.xy,e,A.ah(D.qx,1),t,e,e,B.k),e,52,e,e,e,e,e,52)
s=A.d("Estudos Jur\xeddicos Premium",e,e,e,e,e,D.dYl,e,e,e)
r=f.a.d.c
if(r===E.hS)r=f.ga21()+" \xb7 sem renova\xe7\xe3o"
else if(r===E.io)r=f.ga21()+" \xb7 sem cobran\xe7a"
else if(r===E.kR)r=f.ga21()+" \xb7 teste gratuito"
else{r=f.ga21()
q=f.gaH4()
p=(f.a.d.gSS()||f.a.d.c===E.io)&&f.a.d.c!==E.hS?" \xb7 equivalente a R$ 8,33/m\xeas":""
p=r+" \xb7 "+q+p
r=p}r=A.M(A.a([t,B.eN,A.Z(A.x(A.a([s,B.aa,A.d(r,e,e,e,e,e,As.awu,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),1)],v),B.j,e,B.d,B.e,0,e,e)
s=A.p(14)
t=A.ah(B.a0,1)
q=f.a.d
p=q.c
o=p===E.hS
if(o)n="SEM RENOVA\xc7\xc3O"
else if(p===E.io)n="ACESSO ADMINISTRATIVO"
else n=p===E.kR?"FIM DO TESTE":"PR\xd3XIMA RENOVA\xc7\xc3O"
n=A.d(n,e,e,e,e,e,H.avz,e,e,e)
if(o)q="Para sempre"
else q=p===E.io?"Sem cobran\xe7a":f.v5(q.e)
q=A.a([A.M(A.a([D.btU,B.O,n,B.O,A.Z(A.d(q,e,e,e,e,e,W.AD,B.nT,e,e),1)],v),B.j,e,B.d,B.e,0,e,e)],v)
if(!a7){a7=f.a.d.c
a7=a7!==E.hS&&a7!==E.io}else a7=!1
if(a7){a7=A.fl(B.f.j(0.1),A.p(999),D.m4,e,6,e,e,a8,e)
p=a5===1?"dia restante":"dias restantes"
B.c.v(q,A.a([B.z,a7,B.M,new A.bW(B.a8,e,e,A.d(A.n(a5)+" "+p+" no ciclo atual",e,e,e,e,e,B.dC,e,e,e),e)],v))}a7=A.a([u,B.aI,r,B.aI,A.r(e,A.x(q,B.j,e,B.d,B.e,0,B.i),B.h,e,e,new A.u(B.x,e,t,s,e,e,B.k),e,e,e,e,B.ek,e,e,e)],v)
u=f.a.d
if(u.d==="in_grace"){t=A.p(14)
s=A.ah(B.a0,1)
B.c.v(a7,A.a([B.K,A.r(e,A.M(A.a([D.bwk,B.U,A.Z(A.x(A.a([D.e8L,B.aD,A.d("A renova\xe7\xe3o da sua assinatura n\xe3o foi conclu\xedda. Voc\xea continua com acesso Premium at\xe9 "+f.v5(u.e)+". Para n\xe3o perder o acesso, atualize sua forma de pagamento na App Store.",e,e,e,e,e,A7.nW,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),1)],v),B.n,e,B.d,B.e,0,e,e),B.h,e,e,new A.u(B.x,e,s,t,e,e,B.k),e,e,e,e,B.ek,e,e,e)],v))}a7.push(B.K)
u=A.a([],v)
if(b0){t=A.bP(B.f,e,e,e,e,B.C,e,K.jV,e,e,new A.bg(A.p(12),B.A),e,e,e)
B.c.v(u,A.a([A.Z(M.d_(V.Ey,e,A.d(f.a.d.c===E.rG?d:a0,e,e,e,e,e,e,e,e,e),f.gauD(),t),1),B.O],v))}u.push(A.Z(M.d_(D.btl,D.faR,D.ebT,f.gb9Z(),A.bP(D.xy,e,e,e,e,B.f,e,G.ip,e,e,new A.bg(A.p(14),B.A),D.aGL,e,B.c4)),1))
a7.push(A.M(u,B.j,e,B.d,B.e,0,e,e))
if(f.a.d.gapG()){u=B.dL.j(0.45)
u=A.hu(e,e,e,e,e,e,e,e,e,B.dL,e,K.jV,e,e,new A.bg(A.p(12),B.A),new A.as(u,1,B.D,-1),e,e,e,e)
u=A.fi(D.br3,e,A.d(b0?a1:a2,e,e,e,e,e,e,e,e,e),f.gZE(),u)
t=f.a.d.e
B.c.v(a7,A.a([B.X,u,B.M,A.d(t==null?"Ao cancelar, nenhuma cobran\xe7a nova ser\xe1 gerada.":"Ao cancelar, nenhuma cobran\xe7a nova ser\xe1 gerada e o Premium continua at\xe9 "+f.v5(t)+".",e,e,e,e,e,Au.U3,e,e,e)],v))}a7=A.r(e,A.x(a7,B.n,e,B.d,B.e,0,B.i),B.h,e,e,new A.u(B.x,e,w,a9,e,e,B.k),e,e,e,e,Ar.qM,e,e,e)
a9=A.p(16)
w=A.ah(D.qx,1)
u=A.a([],v)
for(t=x.O,s=x.V,m=0;m<3;++m){r={}
q=D.c5d[m]
r.a=null
l=r.a=q.a
p=f.d===l
o=new A.ap(12,12)
n=p?D.YH:B.J
k=new A.ap(12,12)
j=p?A.a([new A.bw(0,B.ap,D.YH.j(0.28),B.zn,14)],s):e
i=f.d===r.a?B.f:B.a2
r=A.aA(!1,new A.ay(o,o,o,o),!0,A.iF(e,A.d(q.b,e,e,e,e,e,new A.t(!0,i,e,e,e,e,13,B.q,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),B.I,e,e),e,B.aC,new A.u(n,e,e,new A.ay(k,k,k,k),j,e,B.k),A9.e5,e,e,new A.z("aba-assinatura-"+l,t),e,A4.a_h,e,e),e,!0,e,e,e,e,e,e,e,e,e,e,e,new C.dbG(r,f),e,e,e,e,e,e,e)
u.push(new A.aO(1,B.P,new A.lh(new A.t7(e,e,e,e,e,p,!0,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.a7,e,e,e,e),!1,!1,e,!1,!1,r,e),e))}a7=A.a([a7,B.bp,A.r(e,A.M(u,B.j,e,B.d,B.e,0,e,e),B.h,e,e,new A.u(B.x,e,w,a9,e,e,B.k),e,e,e,e,B.fc,e,e,e),B.K],v)
a9=f.d
if(a9==="beneficios")for(m=0;m<8;++m){a9=D.c4Q[m]
h=a9.b
w=new A.ap(13,13)
g=new A.as(D.qx,1,B.D,-1)
a7.push(new A.B(B.ce,new C.fR(new A.aU(B.F,B.d,B.e,B.n,e,B.i,e,0,A.a([A.r(e,A.al(a9.a,D.m4,e,e,e,20),B.h,e,e,new A.u(D.xy,e,new A.bq(g,g,g,g),new A.ay(w,w,w,w),e,e,B.k),e,42,new A.z("beneficio-assinatura-icone-"+h,t),e,e,e,e,42),B.U,new A.aO(1,B.P,A.x(A.a([A.d(h,e,e,e,e,e,W.AD,e,e,e),B.aa,A.d(a9.c,e,e,e,e,e,B.by,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),e),B.O,D.btP],v),e),B.ac,e),e))}else if(a9==="historico")if(b1){a9=f.a.d
w=a9.c
u=w===E.hS
if(u)w=a3
else w=w===E.kR?"Teste de 3 dias":"Plano concedido pela equipe"
w=A.d(w,e,e,e,e,e,H.nZ,e,e,e)
a7.push(new C.fR(A.x(A.a([D.bw0,B.M,w,B.aa,A.d(u?"Sem renova\xe7\xe3o e sem hist\xf3rico de cobran\xe7as.":"Iniciado em "+f.v5(a9.f)+", sem hist\xf3rico de cobran\xe7as.",e,e,e,e,e,B.by,B.I,e,e)],v),B.j,e,B.d,B.e,0,B.i),B.ak,e))}else if(f.f)a7.push(D.dfm)
else{a9=f.e
if(J.bF(a9==null?E.FD:a9))a7.push(D.des)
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
a7.push(new A.B(B.ce,new C.fR(A.x(A.a([new A.aU(B.F,B.d,B.e,B.j,e,B.i,e,0,A.a([new A.aO(1,B.P,u,e),A.r(e,A.d(p.toUpperCase(),e,e,e,e,e,new A.t(!0,t,e,e,e,e,10,B.Y,e,0.6,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e),B.h,e,e,new A.u(r,e,e,new A.ay(q,q,q,q),e,e,B.k),e,e,e,e,Z.fd,e,e,e)],v),e),B.aa,A.d("Expira em: "+f.v5(w.c),e,e,e,e,e,B.dC,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),B.ac,e),e))}}}else{a9=f.a.d.c
if(a9===E.io)a9="Concedido pela equipe"
else if(a9===E.hS)a9=a3
else if(a9===E.kR)a9="Teste gratuito"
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
s=A.a([new C.fR(A.x(A.a([new C.SN(D.Oa,"M\xe9todo",a9,!1,e),new C.SN(Aw.O4,w,u,!1,e),new C.SN(B.jP,"In\xedcio",t,!1,e),new C.SN(B.jP,"Renova\xe7\xe3o",s,!0,e)],v),B.j,e,B.d,B.e,0,B.i),B.ac,e)],v)
if(b0)B.c.v(s,A.a([B.z,M.d_(V.Ey,e,D.ehS,f.gauD(),A.bP(B.aW,e,e,e,e,e,e,K.jV,e,e,new A.bg(A.p(12),B.A),e,e,e))],v))
if(f.a.d.gapG()){a9=B.cV.j(0.4)
a9=A.hu(e,e,e,e,e,e,e,e,e,B.cV,e,K.jV,e,e,new A.bg(A.p(12),B.A),new A.as(a9,1,B.D,-1),e,e,e,e)
B.c.v(s,A.a([B.z,A.fr(A.d(b0?a1:a2,e,e,e,e,e,e,e,e,e),e,f.gZE(),a9)],v))}B.c.v(a7,s)}a7.push(B.jz)
a7.push(D.aPE)
a7.push(B.z)
for(m=0;m<3;++m){a9=D.cIJ[m]
w=A.d(a9.a,e,e,e,e,e,B.c4,e,e,e)
a7.push(new A.B(B.ce,new C.fR(U.avd(A.a([new A.bW(B.a8,e,e,A.d(a9.b,e,e,e,e,e,H.Ir,e,e,e),e)],v),B.fK,D.m4,e,D.m4,e,e,e,B.W,w),B.a00,e),e))}a7.push(B.K)
a7.push(A.M(A.a([D.bv4,B.O,new A.bU(1,B.am,A.d("Sua assinatura \xe9 gerenciada com seguran\xe7a "+(b0?"pela "+F.ayY(f.a.d.c):"pelo Asaas"),e,e,e,e,e,B.by,B.I,e,e),e)],v),B.j,e,B.al,B.e,0,e,e))
return A.by(e,B.L,A.x(A.a([D.fgW,A.Z(A.bn(!0,e,a7,e,e,Aq.qL,e,e,B.B,!1),1)],v),B.j,e,B.d,B.e,0,B.i),e,e,e)}}
C.RX.prototype={
A(d){var w=null,v=A.p(999),u=A.ah(D.qx,1)
return A.r(w,A.M(A.a([A.al(this.c,D.m4,w,w,w,12),B.bA,A.d(this.d.toUpperCase(),w,w,w,w,w,D.dV3,w,w,w)],x.p),B.j,w,B.d,B.E,0,w,w),B.h,w,w,new A.u(D.xy,w,u,v,w,w,B.k),w,w,w,w,B.fL,w,w,w)}}
C.SN.prototype={
A(d){var w=this,v=null,u=w.f?0:12,t=A.p(8),s=A.ah(D.qx,1),r=x.p
return new A.B(new A.O(0,0,0,u),A.M(A.a([A.r(v,A.al(w.c,D.m4,v,v,v,16),B.h,v,v,new A.u(D.xy,v,s,t,v,v,B.k),v,32,v,v,v,v,v,32),B.U,A.Z(A.x(A.a([A.d(w.d.toUpperCase(),v,v,v,v,v,D.e2a,v,v,v),A.d(w.e,v,v,v,v,v,D.dZf,v,v,v)],r),B.n,v,B.d,B.e,0,B.i),1)],r),B.j,v,B.d,B.e,0,v,v),v)}}
C.Sq.prototype={
K(){return new C.ahc()}}
C.ahc.prototype={
a2(){this.a7()
var w=this.a
w.c.a6W(w.d,w.e).b3(new C.ca9(this),x.b).bZ(new C.caa())},
q9(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i
var $async$q9=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.e){w=1
break}l=r.a.d.c
w=l===E.GV||l===E.rG?3:4
break
case 3:r.l(new C.ca_(r))
q=r.a.d.c===E.rG?A.d6(y.d,0,null):A.d6(y.a,0,null)
p=!1
t=6
w=9
return A.b(A.iX(q,B.eb,null),$async$q9)
case 9:p=e
t=2
w=8
break
case 6:t=5
j=s.pop()
o=A.a1(j)
n=A.ak(j)
w=8
break
case 5:w=2
break
case 8:l=r.c
if(l==null){w=1
break}if(p)A.ad(l,!1).aH(!1)
else{r.l(new C.ca0(r))
l=r.c
l.toString
C.jX(l,"N\xe3o consegui abrir a loja para cancelar.")}w=1
break
case 4:r.l(new C.ca1(r))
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
m=A.a1(i)
if(r.c!=null){r.l(new C.ca2(r))
l=r.c
l.toString
C.jX(l,B.b.cI(J.a3(m),"Bad state: ",""))}w=13
break
case 10:w=2
break
case 13:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$q9,v)},
a1V(d,e,f){var w=null,v=B.aW.j(0.5),u=A.p(12)
return A.Z(A.r(w,A.x(A.a([A.al(d,B.f,w,w,w,20),B.ah,A.d(""+e,w,w,w,w,w,Ap.lN,w,w,w),A.d(f,w,w,w,w,w,B.dC,B.I,w,w)],x.p),B.j,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(v,w,w,u,w,w,B.k),w,w,w,w,B.bc,w,w,w),1)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.f,m=A.ab(d,B.fo,x.w).w
if(!p.d){w=A.aR(A.r(o,o,B.h,o,o,new A.u(B.a2.j(0.4),o,o,A.p(999),o,o,B.k),o,6,o,o,o,o,o,44),o,o,o)
v=A.p(16)
u=A.ah(B.a0,1)
t=n==null
s=x.p
v=A.r(o,A.x(A.a([D.edy,B.M,A.d(t?"\u2026":""+n.a,o,o,o,o,o,D.e2X,o,o,o),D.ebV],s),B.j,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(B.x,o,u,v,o,o,B.k),o,o,o,o,B.ak,o,o,1/0)
u=t?o:n.b
u=p.a1V(B.aK,u==null?0:u,"Artigos consultados")
r=t?o:n.c
u=A.M(A.a([u,B.O,p.a1V(B.fu,r==null?0:r,"Recursos acessados")],s),B.j,o,B.d,B.e,0,o,o)
r=t?o:n.d
r=p.a1V(B.dP,r==null?0:r,"Anota\xe7\xf5es criadas")
t=t?o:n.f
w=A.x(A.a([w,B.aI,v,B.K,u,B.M,A.M(A.a([r,B.O,p.a1V(B.c7,t==null?0:t,"Favoritos salvos")],s),B.j,o,B.d,B.e,0,o,o),B.aI,D.ecy,B.aI,A.cp(D.eeJ,o,new C.ca5(d),A.bP(B.f,o,o,o,o,B.C,o,G.ip,o,o,new A.bg(A.p(12),B.A),o,o,o)),B.M,A.dq(D.ek2,o,o,o,new C.ca6(p),o,A.hG(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,K.jV,o,o,o,o,o,o,o,o,o,o))],s),B.n,o,B.d,B.E,0,B.i)}else{w=x.p
v=A.a([A.aR(A.r(o,o,B.h,o,o,new A.u(B.a2.j(0.4),o,o,A.p(999),o,o,B.k),o,6,o,o,o,o,o,44),o,o,o),B.aI,D.eaJ,B.M,D.efp,B.K,D.eew,B.M],w)
for(q=0;q<6;++q)v.push(new A.B(R.kp,new A.aU(B.F,B.d,B.e,B.j,o,B.i,o,0,A.a([Af.OK,B.O,new A.aO(1,B.P,A.d(D.cR0[q],o,o,o,o,o,o,o,o,o),o)],w),o),o))
v.push(B.z)
v.push(D.e9g)
v.push(B.aI)
w=p.e?o:p.gZE()
u=B.dL.j(0.5)
u=A.hu(o,o,o,o,o,o,o,o,o,B.dL,o,G.ip,o,o,new A.bg(A.p(12),B.A),new A.as(u,1,B.D,-1),o,o,o,o)
v.push(A.fr(p.e?D.dP5:D.eb4,o,w,u))
v.push(B.M)
w=p.e?o:new C.ca7(p)
v.push(A.dq(B.o0,o,o,o,w,o,A.hG(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,K.jV,o,o,o,o,o,o,o,o,o,o)))
v=A.x(v,B.n,o,B.d,B.E,0,B.i)
w=v}return A.ch(!0,new A.B(new A.O(20,12,20,20+m.f.d),A.dJ(w,o,B.H,o,o,o,o,!1,B.B),o),B.W,!0)}}
C.a67.prototype={
K(){return new C.aI2(null,null)}}
C.aI2.prototype={
p(){var w=this.d
if(w!=null)w.p()
this.b5o()},
A(d){var w,v=this,u=null,t=!(A.m9(d).a&&!A.ab(d,B.aw,x.w).w.ax),s=v.d
if(s==null)s=v.d=A.cu(u,Aj.iE,u,1,u,v)
if(t)s.sB(0,1)
else{w=s.r
if(!(w!=null&&w.a!=null)){w=s.x
w===$&&A.f()
w=w===0}else w=!1
if(w)s.ci(0)}v.a.toString
return new A.ac(159.6,113.4,A.dm(s,new C.bZD(v,s,t),u,u),D.fa1)}}
C.aI1.prototype={
aL(d,e){var w,v,u,t,s,r,q,p,o
$.aH()
w=A.b3()
for(v=e.a,u=this.b,t=e.b,s=d.c,r=0;r<26;++r){q=B.m.a4(r*37,100)
p=B.m.a4(r,7)/14
o=B.l.U((u-p)/(1-p),0,1)
w.r=D.cQW[B.m.a4(r,5)].j((1-o)*0.95).gB(0)
J.bH(s.save())
s.translate(v*(0.06+0.88*(q/100)),t*(0.05+0.85*o))
s.rotate((o*4+r)*180/3.141592653589793,0,0)
d.di(A.eq(B.N,4,7),w)
s.restore()}},
cJ(d){return d.b!==this.b}}
C.aos.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcU())
w.au$=null
w.a5()},
bg(){this.bU()
this.bT()
this.cV()}}
var z=a.updateTypes(["a9<~>()","c(c)","~()","~(o)","QQ(D)","hU(D)","Sq(D)","bK(NY)"])
C.dGB.prototype={
$1(d){var w,v,u,t,s
for(w=this.a,v=d+1,u=0,t=0;t<d;++t)u+=A.eX(w[t],null,null)*(v-t)
s=B.m.a4(u*10,11)
return s===10?0:s},
$S:56}
C.bId.prototype={
$1(d){var w=d==null?null:B.b.q(J.a3(d))
if(w==null)w=""
return w.length===0?null:w},
$S:337}
C.cUG.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cUH.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cUE.prototype={
$0(){var w=this.a
w.ay=!0
w.ch=!1},
$S:0}
C.cUF.prototype={
$0(){return this.a.ch=!0},
$S:0}
C.cUD.prototype={
$1(d){var w,v,u,t,s=this.b
if(s.c==null||s.ay||s.ch)return
w=this.a;++w.a
v=this.c
u=v.aao(s.rA())
if(u==null)return
if(u.a<=0){s.l(new C.cUB(s))
s.Pn()
return}s.l(new C.cUC(s,u))
if(B.m.a4(w.a,5)!==0||s.dx)return
w=s.rA()
t=v.e
if(t!=null&&!t.iB(w)){s.Pn()
return}s.H1(v)},
$S:37}
C.cUB.prototype={
$0(){return this.a.fr=B.a_},
$S:0}
C.cUC.prototype={
$0(){return this.a.fr=this.b},
$S:0}
C.cUy.prototype={
$0(){return this.a.at=!0},
$S:0}
C.cUz.prototype={
$0(){var w,v,u,t=this.b,s=t.cx=this.c
t.fx=this.a.a
w=t.ay=!1
v=t.rA()
u=s.e
t.ch=u!=null?!u.iB(v):w
t.fr=s.aao(t.rA())},
$S:0}
C.cUA.prototype={
$0(){return this.a.at=!1},
$S:0}
C.cUt.prototype={
$0(){return this.a.CW=!0},
$S:0}
C.cUu.prototype={
$0(){return this.a.CW=!1},
$S:0}
C.cUw.prototype={
$0(){return this.a.ax=!0},
$S:0}
C.cUx.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new C.cUv(w))},
$S:0}
C.cUv.prototype={
$0(){return this.a.ax=!1},
$S:0}
C.cUs.prototype={
$1(d){var w=this.a?d.toUpperCase():d,v=this.b
if(v!=null)w=v.$1(w)
if(w!==d)this.c.cd(0,new A.el(w,A.te(B.as,w.length),B.cs))},
$S:3}
C.cUo.prototype={
$1(d){var w=A.S("\\D",!0,!1,!1,!1)
return A.a6(d,w,"")},
$S:7}
C.cUp.prototype={
$1(d){var w=this.a
return w.l(new C.cUn(w,d))},
$S:312}
C.cUn.prototype={
$0(){var w=this.b
if(w==null)w=1
return this.a.as=w},
$S:0}
C.cUq.prototype={
$0(){var w=this.a.c
w.toString
A.ad(w,!1).aH(!0)
return null},
$S:0}
C.cUr.prototype={
$3(d,e,f){return D.dOz},
$S:57}
C.b4Q.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.dgK.prototype={
$0(){var w=this.a
w.f=this.b
w.r=this.c
w.y=w.w=!1},
$S:0}
C.dgL.prototype={
$0(){var w=this.a
w.w=!1
w.y=!0},
$S:0}
C.dgE.prototype={
$0(){return this.a.e=this.b.a},
$S:0}
C.dgF.prototype={
$0(){return this.a.x=!0},
$S:0}
C.dgG.prototype={
$1(d){this.a.a.toString
return new C.QQ(this.b,this.c.b,null,null)},
$S:z+4}
C.dgH.prototype={
$0(){return this.a.x=!1},
$S:0}
C.dgJ.prototype={
$1(d){var w=null,v=A.p(24),u=A.r(w,D.bvP,B.h,w,w,new A.u(B.o.j(0.15),w,w,w,w,w,B.ad),w,72,w,w,w,w,w,72),t=this.b
return A6.nC(w,B.x,A.x(A.a([u,B.K,D.emw,B.M,A.d(this.a?"Plano ativo: "+t:"Pagamento recebido: "+t+". A ativa\xe7\xe3o pode levar alguns instantes para aparecer na conta.",w,w,w,w,w,B.bM,B.I,w,w),B.aI,A.cp(D.enx,w,new C.dgI(d),A.bP(B.o,w,w,w,w,w,w,G.ip,w,w,new A.bg(A.p(12),B.A),w,w,w))],x.p),B.j,w,B.d,B.E,0,B.i),w,new A.bg(v,B.A),w)},
$S:z+5}
C.dgI.prototype={
$0(){A.ad(this.a,!1).aH(null)
return null},
$S:0}
C.dgQ.prototype={
$2(d,e){return B.U},
$S:12}
C.dgP.prototype={
$2(d,e){var w,v=D.ca9[e],u=x.w
u=A.ab(d,B.T,u).w.a.a*0.85>420?420:A.ab(d,B.T,u).w.a.a*0.85
w=this.a
return new A.ac(u,null,new C.aHB(v,w.e===v.a,w.x,new C.dgN(w,v),new C.dgO(w,v),null),null)},
$S:12}
C.dgN.prototype={
$0(){var w=this.a
return w.l(new C.dgM(w,this.b))},
$S:0}
C.dgM.prototype={
$0(){return this.a.e=this.b.a},
$S:0}
C.dgO.prototype={
$0(){return this.a.Gt(this.b)},
$S:0}
C.bXB.prototype={
$0(){return A.dp(this.a)},
$S:0}
C.dbB.prototype={
$0(){return this.a.f=!0},
$S:0}
C.dbC.prototype={
$0(){return this.a.e=this.b},
$S:0}
C.dbD.prototype={
$0(){return this.a.e=E.FD},
$S:0}
C.dbE.prototype={
$0(){return this.a.f=!1},
$S:0}
C.dbA.prototype={
$1(d){var w=this.a.a
return new C.Sq(w.c,w.d,w.e,null)},
$S:z+6}
C.dbG.prototype={
$0(){var w=this.b,v=this.a
w.l(new C.dbF(v,w))
if(v.a==="historico")w.a_j()},
$S:0}
C.dbF.prototype={
$0(){return this.b.d=this.a.a},
$S:0}
C.ca9.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new C.ca8(w,d))},
$S:z+7}
C.ca8.prototype={
$0(){return this.a.f=this.b},
$S:0}
C.caa.prototype={
$1(d){},
$S:33}
C.ca_.prototype={
$0(){return this.a.e=!0},
$S:0}
C.ca0.prototype={
$0(){return this.a.e=!1},
$S:0}
C.ca1.prototype={
$0(){return this.a.e=!0},
$S:0}
C.ca2.prototype={
$0(){return this.a.e=!1},
$S:0}
C.ca5.prototype={
$0(){A.ad(this.a,!1).aH(!1)
return null},
$S:0}
C.ca6.prototype={
$0(){var w=this.a
return w.l(new C.ca4(w))},
$S:0}
C.ca4.prototype={
$0(){return this.a.d=!0},
$S:0}
C.ca7.prototype={
$0(){var w=this.a
return w.l(new C.ca3(w))},
$S:0}
C.ca3.prototype={
$0(){return this.a.d=!1},
$S:0}
C.bZD.prototype={
$2(d,e){var w,v,u,t=null,s=this.b.x
s===$&&A.f()
w=this.c
v=w?1:B.Bz.ar(0,B.l.U(s,0,1))
u=A.a([],x.p)
if(!w)u.push(A.cZ(0,A.eO(t,t,D.f6B,new C.aI1(s,t),B.b_),t,0,0,0))
this.a.a.toString
u.push(A.hQ(B.w,A.r(t,A.al(N.dp,B.f,t,t,t,46.2),B.h,t,t,new A.u(B.aj,t,t,t,t,t,B.ad),t,84,t,t,t,t,t,84),t,v,t,t))
return new A.aN(B.w,t,B.Z,B.v,u,t)},
$S:74};(function aliases(){var w=C.apq.prototype
w.b6v=w.p
w=C.aos.prototype
w.b5o=w.p})();(function installTearOffs(){var w=a._static_1,v=a._instance_0u,u=a._instance_1u
w(C,"eKz","eOD",1)
w(C,"ebh","eOF",1)
w(C,"eKA","eOE",1)
w(C,"eKC","eOH",1)
w(C,"eKB","eOG",1)
var t
v(t=C.am5.prototype,"gaz3","az4",2)
u(t,"gbQJ","aLL",3)
v(t,"gaGc","bFc",2)
v(t,"gbFo","Is",0)
v(t,"gaBL","C7",0)
v(t,"gaz2","a_f",0)
v(t,"gbkR","a_p",0)
v(C.amI.prototype,"gaew","jY",0)
v(t=C.amw.prototype,"gauD","Yp",0)
v(t,"gb9Z","Yt",0)
v(t,"gZE","q9",0)
v(C.ahc.prototype,"gZE","q9",0)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(A.c0,[C.dGB,C.bId,C.cUD,C.cUs,C.cUo,C.cUp,C.cUr,C.dgG,C.dgJ,C.dbA,C.ca9,C.caa])
v(A.Q,[C.b8x,C.abD,C.bIc,C.Y6])
u(C.NX,A.fk)
u(C.ak7,A.iQ)
v(A.X,[C.QQ,C.yR,C.adh,C.Sq,C.a67])
v(A.a7,[C.apq,C.amI,C.amw,C.ahc,C.aos])
u(C.am5,C.apq)
v(A.ck,[C.cUG,C.cUH,C.cUE,C.cUF,C.cUB,C.cUC,C.cUy,C.cUz,C.cUA,C.cUt,C.cUu,C.cUw,C.cUx,C.cUv,C.cUn,C.cUq,C.b4Q,C.dgK,C.dgL,C.dgE,C.dgF,C.dgH,C.dgI,C.dgN,C.dgM,C.dgO,C.bXB,C.dbB,C.dbC,C.dbD,C.dbE,C.dbG,C.dbF,C.ca8,C.ca_,C.ca0,C.ca1,C.ca2,C.ca5,C.ca6,C.ca4,C.ca7,C.ca3])
v(A.a_,[C.aRJ,C.mt,C.fR,C.aHB,C.aHc,C.RX,C.SN])
v(A.cK,[C.dgQ,C.dgP,C.bZD])
u(C.aI2,C.aos)
u(C.aI1,A.kq)
w(C.apq,A.er)
w(C.aos,A.er)})()
A.bE(b.typeUniverse,JSON.parse('{"QQ":{"X":[],"m":[]},"ak7":{"h4":[]},"am5":{"a7":["QQ"]},"aRJ":{"a_":[],"m":[]},"adh":{"X":[],"m":[]},"Sq":{"X":[],"m":[]},"mt":{"a_":[],"m":[]},"fR":{"a_":[],"m":[]},"yR":{"X":[],"m":[]},"amI":{"a7":["yR"]},"aHB":{"a_":[],"m":[]},"aHc":{"a_":[],"m":[]},"amw":{"a7":["adh"]},"RX":{"a_":[],"m":[]},"SN":{"a_":[],"m":[]},"ahc":{"a7":["Sq"]},"a67":{"X":[],"m":[]},"aI2":{"a7":["a67"]},"aI1":{"b6":[]}}'))
var y={d:"https://apps.apple.com/account/subscriptions",a:"https://play.google.com/store/account/subscriptions"}
var x=(function rtii(){var w=A.K
return{c:w("kO<o>"),A:w("NX"),x:w("a9<~>"),V:w("q<bw>"),W:w("q<F>"),I:w("q<kO<o>>"),L:w("q<+(c,c)>"),s:w("q<c>"),a:w("q<JS>"),B:w("q<ci>"),p:w("q<m>"),P:w("V<c,@>"),f:w("V<@,@>"),w:w("d5"),b:w("bK"),q:w("abD"),N:w("c"),O:w("z<c>"),J:w("ff"),y:w("C"),z:w("@"),S:w("o"),_:w("NX?"),H:w("~")}})();(function constants(){var w=a.makeConstList
D.qx=new A.F(1,0.3607843137254902,0.11372549019607843,0.16862745098039217,B.p)
D.aGL=new A.as(D.qx,1,B.D,-1)
D.aNN=new C.mt("Assinatura Premium",B.h6,null,B.o,null,null)
D.ecL=new A.E("Seu plano Premium j\xe1 est\xe1 ativo.",null,B.eP,null,null,null,null,null,null,null,null)
D.aPs=new A.cU(B.w,null,null,D.ecL,null)
D.ek6=new A.E("Este c\xf3digo PIX expirou",null,B.iY,null,null,null,null,null,null,null,null)
D.aPu=new A.cU(B.w,null,null,D.ek6,null)
D.ehY=new A.E("Voc\xea ter\xe1 10 minutos para pagar depois de gerar o c\xf3digo. O Premium s\xf3 libera ap\xf3s a confirma\xe7\xe3o do pagamento.",null,B.by,B.I,null,null,null,null,null,null,null)
D.aPz=new A.cU(B.w,null,null,D.ehY,null)
D.e3L=new A.t(!0,null,null,"PlusJakartaSans",null,null,18,B.ao,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8S=new A.E("D\xfavidas frequentes",null,D.e3L,null,null,null,null,null,null,null,null)
D.aPE=new A.cU(B.w,null,null,D.e8S,null)
D.aZz=new C.a67(null)
D.aPH=new A.cU(B.w,null,null,D.aZz,null)
D.efI=new A.E("Pagamento confirmado!",null,B.iY,null,null,null,null,null,null,null,null)
D.aQ1=new A.cU(B.w,null,null,D.efI,null)
D.edK=new A.E("Use o c\xf3digo copia e cola abaixo para pagar.",null,B.eP,B.I,null,null,null,null,null,null,null)
D.aQ5=new A.cU(B.w,null,null,D.edK,null)
D.ee5=new A.E("O prazo para pagar acabou e ele n\xe3o recebe mais pagamento. Se voc\xea j\xe1 pagou, confira agora. Se n\xe3o pagou, gere um c\xf3digo novo.",null,B.eP,B.I,null,null,null,null,null,null,null)
D.aQm=new A.cU(B.w,null,null,D.ee5,null)
D.xy=new A.F(1,0.16862745098039217,0.06666666666666667,0.09411764705882353,B.p)
D.YH=new A.F(1,0.788235294117647,0.0784313725490196,0.22745098039215686,B.p)
D.m4=new A.F(1,1,0.44313725490196076,0.5529411764705883,B.p)
D.b2C=new A.O(0,24,0,48)
D.b3g=new A.O(12,8,16,4)
D.b3z=new A.O(16,0,16,18)
D.b3G=new A.O(16,10,16,18)
D.a0N=new C.NX(0,"aguardando")
D.a0O=new C.NX(1,"confirmado")
D.DB=new C.NX(2,"expirado")
D.e0G=new A.t(!0,null,null,"PlusJakartaSans",null,null,22,B.ao,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.efS=new A.E("Assinatura",null,D.e0G,null,null,null,null,null,null,null,null)
D.ekX=new A.E("Gerencie seu plano e a renova\xe7\xe3o",null,P.mL,null,null,null,null,null,null,null,null)
D.c9F=w([D.efS,B.aD,D.ekX],x.p)
D.aXQ=new A.ea(B.B,B.d,B.e,B.n,null,B.i,null,0,D.c9F,null)
D.b7m=new A.aO(1,B.P,D.aXQ,null)
D.Oa=new A.ag(61327,"MaterialIcons",!1)
D.boI=new A.ag(62537,"MaterialIcons",!1)
D.aTd=new A.F(1,0.8784313725490196,0.6352941176470588,0.23529411764705882,B.p)
D.bpq=new A.a4(D.boI,64,D.aTd,null,null,null)
D.bpP=new A.a4(B.h6,26,D.m4,null,null,null)
D.br3=new A.a4(T.a27,16,null,null,null,null)
D.brf=new A.a4(B.d4,19,B.bu,null,null,null)
D.bs3=new A.a4(N.dp,14,B.o,null,null,null)
D.btl=new A.a4(At.v2,18,D.m4,null,null,null)
D.btP=new A.a4(A5.em,18,D.m4,null,null,null)
D.btU=new A.a4(B.jP,16,D.m4,null,null,null)
D.bv4=new A.a4(B.en,16,B.a2,null,null,null)
D.bvP=new A.a4(Ag.v5,36,B.o,null,null,null)
D.bw0=new A.a4(B.dP,32,B.o,null,null,null)
D.bwk=new A.a4(A0.nz,20,B.ai,null,null,null)
D.duB=new A.Y("Para quem \xe9 Estudos Jur\xeddicos?","Estudos Jur\xeddicos \xe9 feito para estudantes de Direito, concurseiros e advogados que precisam de agilidade no dia a dia jur\xeddico. Consulte qualquer lei atualizada em segundos, tire d\xfavidas com IA jur\xeddica 24h, gere resumos autom\xe1ticos, ou\xe7a leis inteiras narradas, estude com flashcards e mapas mentais, acompanhe novidades legislativas em tempo real e leve toda a biblioteca no bolso, na faculdade, no trabalho, no f\xf3rum ou revisando para a pr\xf3xima prova.")
D.dxy=new A.Y("Posso cancelar quando quiser?","Nos planos mensal e anual, sim. O cancelamento \xe9 feito direto na sua conta, sem burocracia, e voc\xea mant\xe9m o acesso Premium at\xe9 o fim do per\xedodo pago. O vital\xedcio \xe9 pagamento \xfanico, sem renova\xe7\xe3o para cancelar.")
D.dy_=new A.Y("O pagamento \xe9 seguro?","O pagamento \xe9 processado pelo Asaas, por PIX ou cart\xe3o, com criptografia SSL. Os dados do cart\xe3o v\xe3o s\xf3 para essa cobran\xe7a e n\xe3o ficam salvos no aplicativo.")
D.dvn=new A.Y("Funciona em v\xe1rios dispositivos?","Sim. Sua assinatura sincroniza no App, no Desktop e na Web, estude onde e quando quiser, do mesmo jeito.")
D.bZM=w([D.duB,D.dxy,D.dy_,D.dvn],x.L)
D.dB3=new A.aG(B.fu,"IA Jur\xeddica Ilimitada","Tire d\xfavidas 24/7 sem limite di\xe1rio.")
D.dBd=new A.aG(B.r4,"Desktop, Web e Mobile","Tudo sincronizado + 20 recursos exclusivos.")
D.dCE=new A.aG(B.kA,"Quest\xf5es OAB","Corre\xe7\xe3o detalhada por IA em segundos.")
D.dCe=new A.aG(Av.v_,"Narra\xe7\xe3o de Leis","Voz humana para ouvir leis inteiras.")
D.dD5=new A.aG(B.e9,"Radar Legislativo","Alertas de PLs e decis\xf5es em tempo real.")
D.dAs=new A.aG(B.r3,"Biblioteca Premium","Ebooks e materiais completos liberados.")
D.dD1=new A.aG(B.en,"Sem an\xfancios","Zero interrup\xe7\xf5es durante o estudo.")
D.dAF=new A.aG(B.dP,"Suporte priorit\xe1rio","Atendimento r\xe1pido pela equipe Estudos Jur\xeddicos.")
D.c4Q=w([D.dB3,D.dBd,D.dCE,D.dCe,D.dD5,D.dAs,D.dD1,D.dAF],A.K("q<+(ag,c,c)>"))
D.dyq=new A.Y("beneficios","Benef\xedcios")
D.dtM=new A.Y("historico","Hist\xf3rico")
D.dz3=new A.Y("pagamento","Pagamento")
D.c5d=w([D.dyq,D.dtM,D.dz3],x.L)
D.dr4=new C.Y6("mensal","Mensal","R$ 29,90","/m\xeas","Cobrado mensalmente",null)
D.dr5=new C.Y6("anual","Anual","R$ 99,90","/ano","Equivalente a R$ 8,33/m\xeas, cobrado anualmente","-72%")
D.dr6=new C.Y6("vitalicio","Vital\xedcio","R$ 149,90","","Pagamento \xfanico, sem renova\xe7\xe3o","SEM RENOVA\xc7\xc3O")
D.ca9=w([D.dr4,D.dr5,D.dr6],A.K("q<Y6>"))
D.cqT=w(["creditCardExpirationDate"],x.s)
D.cqU=w(["creditCardName"],x.s)
D.cqV=w(["creditCardNumber"],x.s)
D.cqW=w(["creditCardSecurityCode"],x.s)
D.dwa=new A.Y(B.c_,"Vade Mecum completo, todas as leis em vigor, sempre atualizadas")
D.dwm=new A.Y(B.fN,"Horus 24h no WhatsApp, assistente jur\xeddico com todas as fun\xe7\xf5es")
D.dwH=new A.Y(B.fu,"IA jur\xeddica ilimitada, tire d\xfavidas, gere pe\xe7as e estude sem parar")
D.dyA=new A.Y(B.r3,"Biblioteca profissional com +200 livros e ebooks jur\xeddicos")
D.dAa=new A.Y(B.cS,"Narra\xe7\xe3o nativa, ou\xe7a leis inteiras com voz humana")
D.dv6=new A.Y(B.bW,"Resumos autom\xe1ticos por IA de leis, artigos e livros")
D.dwF=new A.Y(B.dP,"Fun\xe7\xf5es do artigo, explicar, mapa mental, flashcards e mais")
D.dwI=new A.Y(B.r4,"Acesso completo no Desktop, Web e App sincronizados")
D.dvL=new A.Y(B.en,"Radar Legislativo em tempo real, nenhuma novidade escapa")
D.dy7=new A.Y(B.ib,"Uso profissional liberado, advogados, servidores e concurseiros")
D.dzR=new A.Y(Ah.uU,"Sem an\xfancios, suporte priorit\xe1rio e atualiza\xe7\xf5es antecipadas")
D.cuL=w([D.dwa,D.dwm,D.dwH,D.dyA,D.dAa,D.dv6,D.dwF,D.dwI,D.dvL,D.dy7,D.dzR],A.K("q<+(ag,c)>"))
D.cGn=w(["postalCode"],x.s)
D.dyD=new A.Y("Como cancelo minha assinatura?","Em Cancelar renova\xe7\xe3o, no cart\xe3o do plano ou na aba Pagamento, voc\xea cancela a qualquer momento. Nenhuma cobran\xe7a nova \xe9 gerada e voc\xea mant\xe9m acesso Premium at\xe9 o fim do per\xedodo pago.")
D.duc=new A.Y("Vou perder minhas anota\xe7\xf5es se cancelar?","N\xe3o. Anota\xe7\xf5es, grifos e hist\xf3rico ficam salvos permanentemente na sua conta.")
D.dyQ=new A.Y("Quando a pr\xf3xima cobran\xe7a acontece?","Na data de renova\xe7\xe3o exibida acima.")
D.cIJ=w([D.dyD,D.duc,D.dyQ],x.L)
D.cL7=w(["telephoneNumber"],x.s)
D.cQW=w([B.ai,B.o,B.bu,Ab.cp,B.bs],x.W)
D.cR0=w(["IA Jur\xeddica ilimitada 24/7","Quest\xf5es OAB com corre\xe7\xe3o por IA","Narra\xe7\xe3o humana de leis inteiras","Radar Legislativo em tempo real","Biblioteca completa de ebooks","+20 recursos Premium exclusivos"],x.s)
D.d8m={mensal:0,anual:1,vitalicio:2}
D.akH=new A.a2(D.d8m,[29.9,99.9,149.9],A.K("a2<c,U>"))
D.eaW=new A.E("Nenhum registro anterior.",null,B.bM,null,null,null,null,null,null,null,null)
D.aPP=new A.cU(B.w,null,null,D.eaW,null)
D.des=new A.B(S.ll,D.aPP,null)
D.awL=new A.t(!0,null,null,"PlusJakartaSans",null,null,14,B.Y,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.edn=new A.E("PERGUNTAS FREQUENTES",null,D.awL,null,null,null,null,null,null,null,null)
D.ckU=w([AB.a3f,B.O,D.edn],x.p)
D.dI9=new A.aU(B.F,B.d,B.e,B.j,null,B.i,null,0,D.ckU,null)
D.df6=new A.B(Ai.y_,D.dI9,null)
D.ece=new A.E("Carregando\u2026",null,B.bM,null,null,null,null,null,null,null,null)
D.aPw=new A.cU(B.w,null,null,D.ece,null)
D.dfm=new A.B(S.ll,D.aPw,null)
D.enw=new A.E("Escolha o plano ideal e aprove sem barreiras.",null,B.eP,B.I,null,null,null,null,null,null,null)
D.dfn=new A.B(B.cg,D.enw,null)
D.dfR=new A.B(B.cg,AA.a4t,null)
D.ecU=new A.E("Processando\u2026",null,null,null,null,null,null,null,null,null,null)
D.cH5=w([B.lG,B.O,D.ecU],x.p)
D.dHB=new A.aU(B.F,B.al,B.e,B.j,null,B.i,null,0,D.cH5,null)
D.e9j=new A.E("Processando...",null,null,null,null,null,null,null,null,null,null)
D.c_W=w([B.lG,B.O,D.e9j],x.p)
D.dHI=new A.aU(B.F,B.al,B.e,B.j,null,B.i,null,0,D.c_W,null)
D.e9R=new A.E("Gerando PIX...",null,null,null,null,null,null,null,null,null,null)
D.cgV=w([B.lG,B.O,D.e9R],x.p)
D.dHV=new A.aU(B.F,B.al,B.e,B.j,null,B.i,null,0,D.cgV,null)
D.buo=new A.a4(B.mb,14,B.a2,null,null,null)
D.emk=new A.E("Criptografia SSL, processado por Asaas",null,B.by,B.I,null,null,null,null,null,null,null)
D.b9J=new A.bU(1,B.am,D.emk,null)
D.cz8=w([D.buo,B.aL,D.b9J],x.p)
D.dI3=new A.aU(B.F,B.al,B.e,B.j,null,B.i,null,0,D.cz8,null)
D.dOr=new A.ac(12,12,An.BW,null)
D.eiA=new A.E("Aguardando confirma\xe7\xe3o do pagamento. O Premium s\xf3 libera depois que ele confirmar.",null,B.by,B.I,null,null,null,null,null,null,null)
D.b9L=new A.bU(1,B.am,D.eiA,null)
D.c8o=w([D.dOr,B.O,D.b9L],x.p)
D.dIj=new A.aU(B.F,B.al,B.e,B.j,null,B.i,null,0,D.c8o,null)
D.edt=new A.E("TUDO QUE VOC\xca DESBLOQUEIA",null,D.awL,null,null,null,null,null,null,null,null)
D.cMg=w([H.a3F,B.O,D.edt],x.p)
D.dIE=new A.aU(B.F,B.d,B.e,B.j,null,B.i,null,0,D.cMg,null)
D.eme=new A.E("4.9 \xb7 Nota m\xe1xima na Play Store",null,B.by,null,null,null,null,null,null,null,null)
D.cgM=w([I.r9,I.r9,I.r9,I.r9,I.r9,B.O,D.eme],x.p)
D.dIF=new A.aU(B.F,B.al,B.e,B.j,null,B.i,null,0,D.cgM,null)
D.bqx=new A.a4(B.ib,12,B.o,null,null,null)
D.awp=new A.t(!0,B.a2,null,null,null,null,11,B.Y,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.enM=new A.E("USO PROFISSIONAL",null,D.awp,null,null,null,null,null,null,null,null)
D.cKC=w([D.bqx,B.aL,D.enM],x.p)
D.dIJ=new A.aU(B.F,B.d,B.E,B.j,null,B.i,null,0,D.cKC,null)
D.d6S={OVERDUE:0,EXPIRED:1,CANCELLED:2,CANCELED:3,DELETED:4,REFUNDED:5,CHARGEBACK_REQUESTED:6,CHARGEBACK_DISPUTE:7}
D.dLL=new A.c5(D.d6S,8,A.K("c5<c>"))
D.bn1=new A.ag(58614,"MaterialIcons",!1)
D.buu=new A.a4(D.bn1,96,B.C,null,null,null)
D.dOz=new A.ac(208,208,D.buu,null)
D.aQG=new A.hJ(2,null,null,null,null,B.dL,null,null,null,null)
D.dP5=new A.ac(18,18,D.aQG,null)
D.bvh=new A.a4(D.Oa,16,null,null,null,null)
D.dR5=new L.JS("Cart\xe3o",D.bvh,null)
D.bpf=new A.ag(984645,"MaterialIcons",!1)
D.bxt=new A.a4(D.bpf,16,null,null,null,null)
D.dR6=new L.JS("PIX",D.bxt,null)
D.auD=new C.yR(null,null)
D.dSB=new A.a_9(2,"characters")
D.dUG=new A.t(!0,null,null,"PlusJakartaSans",null,null,30,B.fe,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dV3=new A.t(!0,B.f,null,null,null,null,10,B.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWn=new A.t(!0,B.ey,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dWx=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,24,B.fe,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYb=new A.t(!0,null,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dYl=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,21,B.ao,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.dZf=new A.t(!0,null,null,null,null,null,14,B.Y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2a=new A.t(!0,B.a2,null,null,null,null,11,null,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e2X=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,40,B.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e3e=new A.t(!0,B.o,null,"PlusJakartaSans",null,null,15,B.Y,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.e8L=new A.E("Falha na cobran\xe7a",null,A1.bS,null,null,null,null,null,null,null,null)
D.e97=new A.E("Parcelas",null,B.by,null,null,null,null,null,null,null,null)
D.e9g=new A.E("Suas anota\xe7\xf5es, grifos, favoritos e hist\xf3rico ficam salvos permanentemente na sua conta, mesmo ap\xf3s o cancelamento.",null,A_.II,null,null,null,null,null,null,null,null)
D.eaJ=new A.E("Cancelar a renova\xe7\xe3o?",null,T.TE,null,null,null,null,null,null,null,null)
D.eb4=new A.E("Sim, cancelar renova\xe7\xe3o",null,null,null,null,null,null,null,null,null,null)
D.eba=new A.E("J\xe1 paguei, conferir agora",null,null,null,null,null,null,null,null,null,null)
D.ax2=new A.E("Ver planos",null,null,null,null,null,null,null,null,null,null)
D.ebT=new A.E("Suporte",null,null,null,null,null,null,null,null,null,null)
D.ebV=new A.E("dias evoluindo com Premium",null,P.mL,null,null,null,null,null,null,null,null)
D.e2C=new A.t(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ecy=new A.E("Ao cancelar a renova\xe7\xe3o, nenhuma cobran\xe7a nova ser\xe1 gerada. Seu Premium continua at\xe9 o fim do per\xedodo j\xe1 pago e depois volta ao plano gratuito.",null,D.e2C,null,null,null,null,null,null,null,null)
D.edy=new A.E("Sua jornada no Estudos Jur\xeddicos",null,Aa.Ix,null,null,null,null,null,null,null,null)
D.eew=new A.E("Depois do per\xedodo pago, voc\xea perde:",null,B.c4,null,null,null,null,null,null,null,null)
D.eeJ=new A.E("Continuar com Premium",null,null,null,null,null,null,null,null,null,null)
D.efp=new A.E("Nenhuma cobran\xe7a nova ser\xe1 gerada. Voc\xea mant\xe9m o Premium at\xe9 o fim do per\xedodo j\xe1 pago e depois volta ao plano gratuito.",null,H.Ir,null,null,null,null,null,null,null,null)
D.egl=new A.E("Voltar ao app",null,null,null,null,null,null,null,null,null,null)
D.ehS=new A.E("Alterar forma de pagamento",null,null,null,null,null,null,null,null,null,null)
D.ek2=new A.E("Ainda quero cancelar a renova\xe7\xe3o",null,null,null,null,null,null,null,null,null,null)
D.dZy=new A.t(!0,B.f,null,"PlusJakartaSans",null,null,26,B.fe,null,-0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ema=new A.E("ESTUDE SEM LIMITES",null,D.dZy,null,null,null,null,null,null,null,null)
D.e0C=new A.t(!0,null,null,"PlusJakartaSans",null,null,22,B.ao,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.emw=new A.E("Voc\xea agora tem Estudos Jur\xeddicos Premium.",null,D.e0C,B.I,null,null,null,null,null,null,null)
D.enx=new A.E("Come\xe7ar a estudar",null,null,null,null,null,null,null,null,null,null)
D.f6B=new A.z("confirmacao-confetes",x.O)
D.fa1=new A.z("confirmacao-check-confetes",x.O)
D.faR=new A.z("suporte-assinatura",x.O)
D.fcV=new A.z("aviso-empilhado-estudos",x.O)
D.fgW=new C.aHc(null)
D.fhN=new C.RX(B.kB,"Teste de 3 dias",null)
D.bmx=new A.ag(57470,"MaterialIcons",!1)
D.fhO=new C.RX(D.bmx,"Vital\xedcio",null)
D.fhP=new C.RX(B.dP,"Concedido",null)
D.azL=new C.aRJ(null)})()};
(a=>{a["Jn4xfoUeN0sGf6IFYrMkXZ+HWLA="]=a.current})($__dart_deferred_initializers__);