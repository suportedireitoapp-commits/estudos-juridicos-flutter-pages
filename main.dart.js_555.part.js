((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,K,Y,Z,G,A_,A0,O,A1,P,A2,A3,A4,A5,M,A6,Q,A7,A8,H,A9,R,Aa,S,T,Ab,Ac,D={
exG(d){var w,v,u=A.W("\\D",!0,!1,!1,!1),t=A.aa(d,u,""),s=t.length>16?B.b.Y(t,0,16):t,r=A.a([],x.s)
for(u=s.length,w=0;w<u;w=v){v=w+4
r.push(B.b.Y(s,w,v>u?u:v))}return B.c.a3(r," ")},
exI(d){var w=A.W("\\D",!0,!1,!1,!1),v=A.aa(d,w,""),u=v.length>11?B.b.Y(v,0,11):v
w=u.length
if(w<=3)return u
if(w<=6)return B.b.Y(u,0,3)+"."+B.b.aK(u,3)
if(w<=9)return B.b.Y(u,0,3)+"."+B.b.Y(u,3,6)+"."+B.b.aK(u,6)
return B.b.Y(u,0,3)+"."+B.b.Y(u,3,6)+"."+B.b.Y(u,6,9)+"-"+B.b.aK(u,9)},
exH(d){var w=A.W("\\D",!0,!1,!1,!1),v=A.aa(d,w,""),u=v.length>8?B.b.Y(v,0,8):v
if(u.length<=5)return u
return B.b.Y(u,0,5)+"-"+B.b.aK(u,5)},
exK(d){var w=A.W("\\D",!0,!1,!1,!1),v=A.aa(d,w,""),u=v.length>4?B.b.Y(v,0,4):v
if(u.length<=2)return u
return B.b.Y(u,0,2)+"/"+B.b.aK(u,2)},
exJ(d){var w=A.W("\\D",!0,!1,!1,!1),v=A.aa(d,w,""),u=v.length>11?B.b.Y(v,0,11):v
w=u.length
if(w===0)return""
if(w<=2)return"("+u
if(w<=7)return"("+B.b.Y(u,0,2)+") "+B.b.aK(u,2)
return"("+B.b.Y(u,0,2)+") "+B.b.Y(u,2,7)+"-"+B.b.aK(u,7)},
dtc(d){var w,v,u=d<0?"-":"",t=B.l.aO(Math.abs(d),2).split("."),s=t[0],r=A.a([],x.s)
for(w=s.length;w>0;w=v){v=w-3
B.c.ea(r,0,B.b.Y(s,v<0?0:v,w))}return u+"R$ "+B.c.a3(r,".")+","+t[1]},
eCt(d,e,f,g,h,i){var w,v,u,t,s=null,r=new D.dyB(),q=r.$1(h).length
if(q<13||q>19)return"Confira o n\xfamero do cart\xe3o."
if(B.b.u(g).length<3)return"Informe o nome como est\xe1 no cart\xe3o."
w=r.$1(i)
if(w.length!==4)return"Confira a validade do cart\xe3o."
v=A.ff(B.b.Y(w,0,2),s,s)
u=2000+A.ff(B.b.aK(w,2),s,s)
t=new A.aQ(Date.now(),0,!1)
q=!0
if(v>=1)if(v<=12)if(u>=A.dd(t))q=u===A.dd(t)&&v<A.da(t)
if(q)return"Cart\xe3o vencido ou validade inv\xe1lida."
if(J.at(r.$1(f))<3||J.at(r.$1(f))>4)return"Confira o c\xf3digo de seguran\xe7a do cart\xe3o."
if(J.at(r.$1(e))!==11)return"Confira o CPF do titular."
if(J.at(r.$1(d))!==8)return"Confira o CEP."
return s},
eCu(d,e){var w=A.W("\\D",!0,!1,!1,!1)
if(A.aa(e,w,"").length!==11)return"Confira o CPF."
w=A.W("\\D",!0,!1,!1,!1)
if(A.aa(d,w,"").length!==8)return"Confira o CEP."
return null},
aXi(d){var w=C.aja.h(0,d)
if(w==null)throw A.y(A.ha(d,"planoId","Plano desconhecido"))
return w},
dYh(d){var w,v=J.R(d)
if(J.z(v.h(d,"confirmed"),!0))return!0
v=v.h(d,"status")
w=v==null?null:B.b.u(J.a7(v)).toUpperCase()
return w==="CONFIRMED"||w==="RECEIVED"||w==="PAID"},
ev2(d){var w,v,u
if(D.dYh(d)||J.z(J.x(d,"pago"),!0))return C.Md
w=J.R(d)
v=w.h(d,"status")
if(C.dGD.k(0,v==null?null:B.b.u(J.a7(v)).toUpperCase()))return C.CF
v=w.h(d,"pixExpirationDate")
if(v==null)v=w.h(d,"expirationDate")
w=v==null?w.h(d,"expiresAt"):v
u=A.eX(A.n(w==null?"":w))
if(u!=null){w=Date.now()
w=!u.jp(new A.aQ(w,0,!1))}else w=!1
if(w)return C.CF
return C.b4A},
etQ(d,e){var w,v,u,t=null,s=(d==null?"":d).split("|")
if(s.length!==2)return t
w=A.bg(s[0],t)
v=B.b.u(s[1])
if(w==null||v.length===0)return t
u=e.dd(new A.aQ(A.ic(w,0),0,!1)).a
if(u<0||u>864e8)return t
return v},
dDR(d){return new D.aii(d)},
dyB:function dyB(){},
b52:function b52(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
azt:function azt(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
UL:function UL(d,e){this.a=d
this.b=e},
UB:function UB(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aii:function aii(d){this.a=d},
bDZ:function bDZ(){},
bE_:function bE_(){},
Pq:function Pq(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
akd:function akd(d,e,f,g,h,i,j,k){var _=this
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
_.dy=!1
_.fx=_.fr=0
_.c=_.a=_.fy=null},
cKI:function cKI(d,e){this.a=d
this.b=e},
cKH:function cKH(d,e){this.a=d
this.b=e},
cKJ:function cKJ(){},
cKK:function cKK(d){this.a=d},
cL_:function cL_(d){this.a=d},
cL0:function cL0(d){this.a=d},
cKW:function cKW(d){this.a=d},
cKX:function cKX(d,e,f){this.a=d
this.b=e
this.c=f},
cKY:function cKY(d,e){this.a=d
this.b=e},
cKT:function cKT(d){this.a=d},
cKU:function cKU(d){this.a=d},
cKV:function cKV(d){this.a=d},
cKZ:function cKZ(d){this.a=d},
cKM:function cKM(d){this.a=d},
cKN:function cKN(d){this.a=d},
cKO:function cKO(d){this.a=d},
cKP:function cKP(d){this.a=d},
cKR:function cKR(d){this.a=d},
cKS:function cKS(d){this.a=d},
cKQ:function cKQ(d){this.a=d},
cKL:function cKL(d,e,f){this.a=d
this.b=e
this.c=f},
cKD:function cKD(){},
cKE:function cKE(d){this.a=d},
cKC:function cKC(d,e){this.a=d
this.b=e},
cKF:function cKF(d){this.a=d},
cKG:function cKG(){},
aP6:function aP6(d){this.a=d},
Wy:function Wy(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.w=i},
m4:function m4(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
b1t:function b1t(d){this.a=d},
fD:function fD(d,e,f){this.c=d
this.d=e
this.a=f},
ya:function ya(d,e){this.c=d
this.a=e},
akO:function akO(){var _=this
_.d=$
_.e="anual"
_.r=_.f=null
_.w=!0
_.y=_.x=!1
_.c=_.a=null},
d4p:function d4p(d,e,f){this.a=d
this.b=e
this.c=f},
d4q:function d4q(d){this.a=d},
d4j:function d4j(d,e){this.a=d
this.b=e},
d4k:function d4k(d){this.a=d},
d4l:function d4l(d,e,f){this.a=d
this.b=e
this.c=f},
d4m:function d4m(d){this.a=d},
d4o:function d4o(d,e){this.a=d
this.b=e},
d4n:function d4n(d){this.a=d},
d4v:function d4v(){},
d4u:function d4u(d){this.a=d},
d4s:function d4s(d,e){this.a=d
this.b=e},
d4r:function d4r(d,e){this.a=d
this.b=e},
d4t:function d4t(d,e){this.a=d
this.b=e},
aFc:function aFc(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
aEQ:function aEQ(d){this.a=d},
bSu:function bSu(d){this.a=d},
abo:function abo(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
akD:function akD(){var _=this
_.d="beneficios"
_.e=null
_.f=!1
_.c=_.a=null},
d_G:function d_G(d){this.a=d},
d_H:function d_H(d,e){this.a=d
this.b=e},
d_I:function d_I(d){this.a=d},
d_J:function d_J(d){this.a=d},
d_F:function d_F(d){this.a=d},
d_L:function d_L(d,e){this.a=d
this.b=e},
d_K:function d_K(d,e){this.a=d
this.b=e},
Qz:function Qz(d,e,f){this.c=d
this.d=e
this.a=f},
Ro:function Ro(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
R1:function R1(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
afi:function afi(){var _=this
_.e=_.d=!1
_.c=_.a=_.f=null},
c4M:function c4M(d){this.a=d},
c4L:function c4L(d,e){this.a=d
this.b=e},
c4N:function c4N(){},
c4C:function c4C(d){this.a=d},
c4D:function c4D(d){this.a=d},
c4E:function c4E(d){this.a=d},
c4F:function c4F(d){this.a=d},
c4I:function c4I(d){this.a=d},
c4J:function c4J(d){this.a=d},
c4H:function c4H(d){this.a=d},
c4K:function c4K(d){this.a=d},
c4G:function c4G(d){this.a=d}},C,L,E,Ad,Ae,F,Af,Ag,Ah,U,I,V,Ai,Aj,W,Ak,X,Al,Am,An,Ao,Ap,Aq,Ar,N,As,At,Au,Av,Aw
J=c[1]
A=c[0]
B=c[2]
K=c[181]
Y=c[227]
Z=c[460]
G=c[730]
A_=c[690]
A0=c[585]
O=c[71]
A1=c[529]
P=c[571]
A2=c[348]
A3=c[548]
A4=c[395]
A5=c[361]
M=c[242]
A6=c[972]
Q=c[549]
A7=c[804]
A8=c[513]
H=c[516]
A9=c[519]
R=c[302]
Aa=c[324]
S=c[498]
T=c[312]
Ab=c[676]
Ac=c[673]
D=a.updateHolder(c[158],D)
C=c[621]
L=c[193]
E=c[561]
Ad=c[213]
Ae=c[217]
F=c[854]
Af=c[824]
Ag=c[923]
Ah=c[629]
U=c[559]
I=c[833]
V=c[176]
Ai=c[427]
Aj=c[572]
W=c[267]
Ak=c[602]
X=c[823]
Al=c[792]
Am=c[871]
An=c[447]
Ao=c[596]
Ap=c[934]
Aq=c[553]
Ar=c[903]
N=c[340]
As=c[974]
At=c[304]
Au=c[959]
Av=c[239]
Aw=c[313]
D.b52.prototype={}
D.azt.prototype={
gaTy(){var w=this.a
w=w==null?null:w.length!==0
return w===!0},
gaov(){var w=this.b
w=w==null?null:w.length!==0
return w===!0}}
D.UL.prototype={
N(){return"EstadoPixVacatio."+this.b}}
D.UB.prototype={}
D.aii.prototype={}
D.bDZ.prototype={
CO(d,e,f){return this.bQZ(d,e,f)},
aMn(d,e){return this.CO(d,e,!1)},
bQZ(d,e,f){var w=0,v=A.l(x.N),u,t=this,s,r,q,p,o,n
var $async$CO=A.h(function(g,h){if(g===1)return A.i(h,v)
for(;;)switch(w){case 0:n=t.gYF()
if(n==null)s=null
else{n=n.gaL().e.a
n=n==null?null:n.r
n=n==null?null:n.a
s=n}if(s==null)s="sem-login"
w=3
return A.b(A.bk(),$async$CO)
case 3:r=h
q="checkout_tentativa_v1:"+s+":"+d+":"+e
if(!f){p=D.etQ(A.bm(J.x(r.a,q)),new A.aQ(Date.now(),0,!1))
if(p!=null){u=p
w=1
break}}o=d+"-"+e+"-"+1000*Date.now()+"-"+$.dyX().kK(0)
w=4
return A.b(r.aQ("String",q,""+Date.now()+"|"+o),$async$CO)
case 4:u=o
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$CO,v)},
gYF(){var w,v
try{w=$.bb().b
w===$&&A.f()
return w}catch(v){return null}},
GZ(d,e){return this.but(d,e)},
but(d,a0){var w=0,v=A.l(x.b),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$GZ=A.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:f=r.gYF()
if(f!=null){l=f.gaL().e.a
l=(l==null?null:l.r)==null}else l=!0
if(l)throw A.y(A.aT("Fa\xe7a login para assinar"))
q=null
t=4
l=f.ax
l===$&&A.f()
w=7
return A.b(l.qY(d,a0),$async$GZ)
case 7:q=a2
t=2
w=6
break
case 4:t=3
e=s.pop()
l=A.a1(e)
if(l instanceof A.tF){p=l
o=p.b
if(x.f.b(o)){l=J.x(o,"error")
if(l==null)l=J.x(o,"message")
j=l==null?null:J.a7(l)}else j=null
n=j
l=n
m=J.apo(l==null?"":l)
throw A.y(D.dDR(J.ct(m)&&J.at(m)<=160?m:"Erro ao processar pagamento."))}else throw e
w=6
break
case 3:w=2
break
case 6:i=q.a
l=x.f.b(i)
if(l&&J.x(i,"error")!=null){m=B.b.u(J.a7(J.x(i,"error")))
throw A.y(D.dDR(B.b.gbt(m)&&m.length<=160?m:"Erro ao processar pagamento."))}if(q.b>=400)throw A.y(D.dDR("Erro ao processar pagamento."))
h=x.N
g=x.z
u=l?A.c5(i,h,g):A.I(h,g)
w=1
break
case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$GZ,v)},
Kr(d,e,f){return this.c1V(d,e,f)},
c1V(a0,a1,a2){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$Kr=A.h(function(a3,a4){if(a3===1){t.push(a4)
w=u}for(;;)switch(w){case 0:e=s.gYF()
if(e==null)e=null
else{e=e.gaL().e.a
e=e==null?null:e.r
e=e==null?null:e.z}r=L.dvY(e==null?a1:e)
n=a0.c.split("/")
e=n.length
q=e!==0?n[0]:""
p=e>1?n[1]:""
D.aXi(a2)
o=null
u=3
e=a0.e
m=a0.f
w=6
return A.b(s.aMn(a2,"cartao"),$async$Kr)
case 6:l=a4
k=a2==="vitalicio"?B.m.Z(a0.x,1,12):1
j=a0.b
i=A.aa(a0.a," ","")
h=J.at(p)===2?"20"+A.n(p):p
g=x.N
h=A.a4(["holderName",j,"number",i,"expiryMonth",q,"expiryYear",h,"ccv",a0.d],g,g)
i=a0.w
if(i.length===0)i="S/N"
w=7
return A.b(s.GZ("asaas-checkout",A.a4(["plan",a2,"email",r,"cpfCnpj",e,"phone",m,"idempotencyKey",l,"installmentCount",k,"creditCard",h,"creditCardHolderInfo",A.a4(["name",j,"email",r,"cpfCnpj",e,"postalCode",a0.r,"addressNumber",i,"phone",m],g,g)],g,x.z)),$async$Kr)
case 7:o=a4
u=1
w=5
break
case 3:u=2
d=t.pop()
w=A.a1(d) instanceof D.aii?8:10
break
case 8:w=11
return A.b(s.CO(a2,"cartao",!0),$async$Kr)
case 11:throw d
w=9
break
case 10:throw d
case 9:w=5
break
case 2:w=1
break
case 5:if(!D.dYh(o))throw A.y(A.aT("Pagamento ainda n\xe3o confirmado. Ele pode estar pendente, confira sua assinatura antes de tentar de novo."))
return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Kr,v)},
Lh(d,e,f,g){return this.aVj(d,e,f,g)},
aVj(d,a0,a1,a2){var w=0,v=A.l(x.J),u,t=this,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$Lh=A.h(function(a3,a4){if(a3===1)return A.i(a4,v)
for(;;)switch(w){case 0:D.aXi(a1)
s=t.gYF()
if(s==null)s=null
else{s=s.gaL().e.a
s=s==null?null:s.r
s=s==null?null:s.z}k="asaas-checkout"
j=A
i=a1
h=L.dvY(s==null?a0:s)
g=d
f=a2
e="idempotencyKey"
w=4
return A.b(t.aMn(a1,"pix"),$async$Lh)
case 4:w=3
return A.b(t.GZ(k,j.a4(["plan",i,"email",h,"cpfCnpj",g,"phone",f,e,a4],x.N,x.z)),$async$Lh)
case 3:r=a4
s=new D.bE_()
q=J.R(r)
p=s.$1(q.h(r,"pixQrCode"))
o=s.$1(q.h(r,"pixCopyPaste"))
n=s.$1(q.h(r,"paymentId"))
s=s.$1(q.h(r,"invoiceUrl"))
m=q.h(r,"pixExpirationDate")
if(m==null)m=q.h(r,"expirationDate")
q=m==null?q.h(r,"expiresAt"):m
l=new D.azt(p,o,n,s,A.eX(A.n(q==null?"":q)))
if(!l.gaTy()&&!l.gaov()&&s==null)throw A.y(A.aT("Erro ao gerar PIX"))
u=l
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$Lh,v)},
T2(d){return this.bW6(d)},
bW6(d){var w=0,v=A.l(x.A),u,t=this,s
var $async$T2=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:s=D
w=3
return A.b(t.GZ("processar-pagamento",A.a4(["action","check-pix-status","paymentId",d],x.N,x.z)),$async$T2)
case 3:u=s.ev2(f)
w=1
break
case 1:return A.j(u,v)}})
return A.k($async$T2,v)},
a7S(d){return this.c33(d)},
c33(d){var w=0,v=A.l(x.H),u=this
var $async$a7S=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:w=2
return A.b(u.CO(d,"pix",!0),$async$a7S)
case 2:return A.j(null,v)}})
return A.k($async$a7S,v)},
a3S(d){return this.bQt(d)},
bQt(d){var w=0,v=A.l(x._),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$a3S=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:l=A.W("\\D",!0,!1,!1,!1)
k=A.aa(d,l,"")
if(J.at(k)!==8){u=null
w=1
break}t=4
w=7
return A.b(A.L1(A.d4("https://viacep.com.br/ws/"+A.n(k)+"/json/",0,null),null).aJ(0,B.ib),$async$a3S)
case 7:r=f
if(r.b!==200){u=null
w=1
break}l=r
q=B.X.bz(0,A.pB(A.py(l.e)).cI(0,l.w),null)
if(!x.f.b(q)||J.z(J.x(q,"erro"),!0)){u=null
w=1
break}l=J.x(q,"logradouro")
l=l==null?null:J.a7(l)
p=J.x(q,"bairro")
p=p==null?null:J.a7(p)
o=J.x(q,"localidade")
o=o==null?null:J.a7(o)
n=J.x(q,"uf")
n=n==null?null:J.a7(n)
u=new D.UB(l,p,o,n)
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a3S,v)}}
D.Pq.prototype={
M(){var w=$.aF()
return new D.akd(new A.cR(B.bj,w),new A.cR(B.bj,w),new A.cR(B.bj,w),new A.cR(B.bj,w),new A.cR(B.bj,w),new A.cR(B.bj,w),new A.cR(B.bj,w),new A.cR(B.bj,w))}}
D.akd.prototype={
gG8(){var w=this.d
if(w===$){this.a.toString
w=this.d=new D.bDZ()}return w},
p(){var w,v,u,t=this,s=t.db
if(s!=null)s.T(0)
s=t.dx
if(s!=null)s.T(0)
for(s=[t.e,t.f,t.r,t.w,t.x,t.y,t.z,t.Q],w=s.length,v=0;v<w;++v){u=s[v]
u.a5$=$.aF()
u.a_$=0}t.a7()},
b9c(d){var w,v=this,u=D.exH(d)
if(u!==d)v.z.cA(0,new A.en(u,A.qz(B.ar,u.length),B.cs))
w=A.W("\\D",!0,!1,!1,!1)
if(A.aa(u,w,"").length===8){w=++v.fx
v.gG8().a3S(u).b5(new D.cKI(v,w),x.P).bZ(new D.cKJ())}else if(v.cy!=null){++v.fx
v.l(new D.cKK(v))}},
a0D(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2
var $async$a0D=A.h(function(a3,a4){if(a3===1){s.push(a4)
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
d=q.z
a0=D.eCt(d.a.a,e,g,k,m,i)
if(a0!=null){q.c.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d(a0,null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
w=1
break}q.l(new D.cL_(q))
t=4
m=q.gG8()
k=q.a
i=k.c
k=k.d
w=7
return A.b(m.Kr(new D.b52(n.a.a,l.a.a,j.a.a,h.a.a,f.a.a,q.y.a.a,d.a.a,q.Q.a.a,q.as),k,i.a),$async$a0D)
case 7:n=q.c
if(n==null){r=[1]
w=5
break}n.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Pagamento processado com sucesso!",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
q.a.toString
n=q.c
n.toString
A.ai(n,!1).aG(!0)
r.push(6)
w=5
break
case 4:t=3
a2=s.pop()
p=A.a1(a2)
n=q.c
if(n!=null){o=p instanceof A.iy?p.a:""
m=B.b.u("Erro ao processar pagamento. "+A.n(o))
n.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d(m,null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))}r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new D.cL0(q))
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$a0D,v)},
OR(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i,h,g
var $async$OR=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(!q.at)n=q.cx!=null&&!q.ch
else n=!0
if(n){w=1
break}n=q.x
m=n.a.a
l=D.eCu(q.z.a.a,m)
if(l!=null){q.c.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d(l,null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
w=1
break}q.l(new D.cKW(q))
t=4
m={}
w=q.ch?7:8
break
case 7:w=9
return A.b(q.gG8().a7S(q.a.c.a),$async$OR)
case 9:q.fy=q.cx=null
q.ch=!1
case 8:k=q.gG8()
j=q.a
i=j.c
j=j.d
w=10
return A.b(k.Lh(n.a.a,j,i.a,q.y.a.a),$async$OR)
case 10:p=e
if(q.c==null){r=[1]
w=5
break}m.a=null
if(p.a!=null)try{n=p.a
n.toString
m.a=B.mT.bL(n)}catch(f){m.a=null}q.l(new D.cKX(m,q,p))
if(p.c!=null){n=q.db
if(n!=null)n.T(0)
q.fr=0
q.db=A.ml(B.xM,new D.cKY(q,p))}r.push(6)
w=5
break
case 4:t=3
g=s.pop()
o=A.a1(g)
n=q.c
if(n!=null){m=o instanceof A.iy?o.a:"Erro ao gerar PIX"
n.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d(m,null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))}r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new D.cKZ(q))
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$OR,v)},
YV(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k
var $async$YV=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:m=q.cx
l=m
if((l==null?null:l.c)==null||q.CW||q.ay){w=1
break}q.l(new D.cKM(q))
t=4
l=q.gG8()
o=m.c
o.toString
w=7
return A.b(l.T2(o),$async$YV)
case 7:p=e
if(q.c==null){r=[1]
w=5
break}if(p===C.Md){l=q.db
if(l!=null)l.T(0)
q.l(new D.cKN(q))
q.c.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Pagamento PIX confirmado!",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
q.a.toString}else{if(p!==C.CF){l=Date.now()
o=m.e
l=o!=null&&!o.jp(new A.aQ(l,0,!1))}else l=!0
if(l){l=q.db
if(l!=null)l.T(0)
q.l(new D.cKO(q))}else q.c.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Ainda n\xe3o confirmou. Aguarde alguns instantes.",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))}r.push(6)
w=5
break
case 4:t=3
k=s.pop()
l=q.c
if(l!=null)l.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("N\xe3o consegui conferir agora. Tente de novo.",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new D.cKP(q))
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$YV,v)},
Z4(){var w=0,v=A.l(x.H),u,t=this,s,r
var $async$Z4=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=t.cx
r=s==null?null:s.b
if(r==null){w=1
break}w=3
return A.b(A.no(new A.m7(r)),$async$Z4)
case 3:if(t.c==null){w=1
break}t.l(new D.cKR(t))
t.c.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("C\xf3digo PIX copiado!",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
s=t.dx
if(s!=null)s.T(0)
t.dx=A.cw(B.C3,new D.cKS(t))
case 1:return A.j(u,v)}})
return A.k($async$Z4,v)},
ND(d,e,f,g,h,i,j,k){var w=null,v=A.d(j,w,w,w,w,w,B.bt,w,w,w),u=f?C.dNi:B.aU
return new A.B(B.k3,A.w(A.a([v,B.al,A.cU(!1,d,!1,w,!0,B.r,w,A.cX(),e,w,w,w,w,w,2,A.ef(w,new A.cd(4,A.p(12),B.bh),w,w,w,w,"",w,!0,new A.cd(4,A.p(12),B.bh),w,w,w,w,w,B.w,!0,w,B.y2,w,w,new A.cd(4,A.p(12),B.mP),w,w,w,w,w,w,w,w,w,i,w,w,w,w,w,w,w,w,j,w,!0,!0,!1,w,w,w,w,w,w,w,w,w,w,w,w,w,w,w),B.E,!0,w,w,!1,w,!1,w,B.aL,w,w,w,w,w,k,w,h,w,1,w,w,!1,"\u2022",w,new D.cKL(f,g,e),w,w,w,!1,w,w,!1,w,!0,w,B.aq,w,w,w,w,w,w,w,w,w,w,w,w,!0,B.ah,w,u,w,w,w,w)],x.p),B.n,w,B.d,B.e,0,B.i),w)},
awo(d,e,f,g,h){return this.ND(null,d,!1,e,null,f,g,h)},
awn(d,e,f){return this.ND(null,d,!1,null,null,e,f,B.fE)},
YE(d,e,f,g,h,i){return this.ND(d,e,!1,f,null,g,h,i)},
bfh(d,e,f,g,h){return this.ND(d,e,f,null,null,g,h,B.fE)},
bfi(d,e,f,g,h,i,j){return this.ND(d,e,!1,f,g,h,i,j)},
b5r(){var w,v,u,t,s,r,q,p=this,o=null,n=x.p,m=A.a([p.YE(C.cnT,p.e,D.etW(),"0000 0000 0000 0000","N\xfamero do cart\xe3o",B.hV),p.bfh(C.cnS,p.f,!0,"Nome como est\xe1 no cart\xe3o","Nome no cart\xe3o"),A.K(A.a([A.Z(p.YE(C.cnR,p.r,D.etX(),"MM/AA","Validade",B.hV),1),B.S,A.Z(p.bfi(C.cnU,p.w,new D.cKD(),4,"000","CVV",B.hV),1)],n),B.n,o,B.d,B.e,0,o,o),p.awo(p.x,D.dWq(),"000.000.000-00","CPF do titular",B.hV),p.YE(C.ad7,p.y,D.dWr(),"(00) 00000-0000","Telefone",B.ja),A.K(A.a([A.Z(A.w(A.a([C.avG,B.al,A.cU(o,B.u,!1,o,!0,B.r,o,A.cX(),p.z,o,o,o,o,o,2,A.ef(o,new A.cd(4,A.p(12),B.bh),o,o,o,o,o,o,!0,new A.cd(4,A.p(12),B.bh),o,o,o,o,o,B.w,!0,o,o,o,o,new A.cd(4,A.p(12),B.mP),o,o,o,o,o,o,o,o,o,"00000-000",o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.E,!0,o,o,!0,o,!1,o,B.aL,o,o,o,o,o,B.hV,o,o,o,1,o,o,!1,"\u2022",o,p.gatM(),o,o,o,!1,o,o,!1,o,!0,o,B.aq,o,o,o,o,o,o,o,o,o,o,o,o,!0,B.ah,o,B.aU,o,o,o,o),B.L],n),B.n,o,B.d,B.e,0,B.i),2),B.S,A.Z(p.awn(p.Q,"N\xba","N\xba"),1)],n),B.n,o,B.d,B.e,0,o,o)],n),l=p.cy
if(l!=null){w=l.a
w=A.d(w==null?"":w,o,o,o,o,o,B.bt,o,o,o)
v=l.b
if(v==null)v=""
u=l.c
if(u==null)u=""
l=l.d
if(l==null)l=""
B.c.v(m,A.a([new D.fD(A.w(A.a([w,A.d(v+" - "+u+"/"+l,o,o,o,o,o,B.bt,o,o,o)],n),B.n,o,B.d,B.e,0,B.i),B.b5,o),B.L],n))}if(p.a.c.a==="vitalicio"){l=p.as
w=A.ef(o,new A.cd(4,A.p(12),B.bh),o,o,o,o,o,o,!0,new A.cd(4,A.p(12),B.bh),o,o,o,o,o,B.w,!0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,!0,!0,!1,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
v=A.a([],x.I)
for(u=x.c,t=1;t<=12;++t){s=p.a.c.a
r=C.aja.h(0,s)
if(r==null)A.aE(A.ha(s,"planoId","Plano desconhecido"))
s=D.dtc(r/t)
q=t===1?"(\xe0 vista)":"sem juros"
v.push(new Ae.ks(t,A.d(""+t+"x de "+s+" "+q,o,o,o,o,o,o,o,o,o),B.i1,o,u))}B.c.v(m,A.a([C.e5j,B.al,Ad.asN(w,B.w,l,!1,v,new D.cKE(p),o,x.S),B.L],n))}n=p.at?o:p.gbBb()
l=A.bW(B.o,o,o,o,o,o,o,F.iu,o,o,new A.bh(A.p(12),B.z),o,o,o)
if(p.at)w=C.dCT
else{w=p.a.c.a
w=A.d("Pagar "+(w==="vitalicio"&&p.as>1?""+p.as+"x de "+D.dtc(D.aXi(w)/p.as):D.dtc(D.aXi(w))),o,o,o,o,o,B.mD,o,o,o)}m.push(A.cr(w,o,n,l))
m.push(B.L)
m.push(C.ay0)
return A.bv(!0,o,m,o,o,R.h0,o,o,B.C,!1)},
b5v(){var w,v,u,t,s,r=this,q=null,p=r.cx,o=x.p,n=A.a([],o)
if(r.ay)B.c.v(n,A.a([B.j9,C.bve,B.L,C.aOf,B.N,C.aNG,B.bm,A.cr(C.ec1,q,new D.cKF(r),A.bW(B.o,q,q,q,q,q,q,F.iu,q,q,new A.bh(A.p(12),B.z),q,q,q))],o))
else if(p==null){w=r.awo(r.x,D.dWq(),"000.000.000-00","CPF",B.hV)
v=A.K(A.a([A.Z(A.w(A.a([C.avG,B.al,A.cU(q,B.u,!1,q,!0,B.r,q,A.cX(),r.z,q,q,q,q,q,2,A.ef(q,new A.cd(4,A.p(12),B.bh),q,q,q,q,q,q,!0,new A.cd(4,A.p(12),B.bh),q,q,q,q,q,B.w,!0,q,q,q,q,new A.cd(4,A.p(12),B.mP),q,q,q,q,q,q,q,q,q,"00000-000",q,q,q,q,q,q,q,q,q,q,!0,!0,!1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),B.E,!0,q,q,!0,q,!1,q,B.aL,q,q,q,q,q,B.hV,q,q,q,1,q,q,!1,"\u2022",q,r.gatM(),q,q,q,!1,q,q,!1,q,!0,q,B.aq,q,q,q,q,q,q,q,q,q,q,q,q,!0,B.ah,q,B.aU,q,q,q,q),B.L],o),B.n,q,B.d,B.e,0,B.i),2),B.S,A.Z(r.awn(r.Q,"N\xba","N\xba"),1)],o),B.n,q,B.d,B.e,0,q,q)
u=r.YE(C.ad7,r.y,D.dWr(),"(00) 00000-0000","Telefone",B.ja)
t=r.at?q:r.gazE()
s=A.bW(B.o,q,q,q,q,q,q,F.iu,q,q,new A.bh(A.p(12),B.z),q,q,q)
B.c.v(n,A.a([w,v,u,A.cr(r.at?C.dD1:A.d("Gerar PIX, "+D.dtc(D.aXi(r.a.c.a)),q,q,q,q,q,B.mD,q,q,q),q,t,s)],o))}else if(r.ch){w=r.at?q:r.gazE()
v=A.bW(B.o,q,q,q,q,q,q,F.iu,q,q,new A.bh(A.p(12),B.z),q,q,q)
w=A.cr(A.d(r.at?"Gerando...":"Gerar novo c\xf3digo PIX",q,q,q,q,q,q,q,q,q),q,w,v)
v=r.CW?q:r.gax7()
B.c.v(n,A.a([B.j9,C.bn7,B.L,C.aNJ,B.N,C.aO8,B.bm,w,B.y,A.hz(C.e7e,q,v,A.hJ(q,q,q,q,q,q,q,q,q,q,q,F.iu,q,q,new A.bh(A.p(12),B.z),q,q,q,q,q))],o))}else{w=p.gaov()||p.gaTy()?"Escaneie o QR Code ou copie o c\xf3digo":"Abra o link da fatura para pagar"
w=A.a([A.aZ(A.d(w,q,q,q,q,q,A.ad(q,q,q,q,q,q,q,q,q,q,q,14,q,q,B.aI,q,q,!0,q,q,q,q,q,q,q,q),q,q,q),q,q,q),B.L],o)
v=r.fy
if(v!=null){u=A.p(16)
w.push(A.aZ(A.q(q,A.dBs(v,B.x,q,new D.cKG(),B.b_,q,208,"QR Code do PIX",208),B.h,q,q,new A.u(B.f,q,q,u,q,q,B.k),q,q,q,q,B.ae,q,q,q),q,q,q))}else w.push(C.aOh)
w.push(B.L)
v=A.p(12)
u=A.ab(B.a2,1)
t=p.b
if(t==null)t=p.d
v=A.Z(A.q(q,Y.jU(t==null?"":t,q,2,C.dTJ,q),B.h,q,q,new A.u(B.w,q,u,v,q,q,B.k),q,q,q,q,A6.Zq,q,q,q),1)
u=p.gaov()?r.gbha():q
t=r.ax
s=t?Q.du:A3.kZ
w.push(A.K(A.a([v,A.aW(q,q,q,q,A.al(s,t?B.ap:B.a0,q,q,q,q),q,q,u,q,q,q,"Copiar c\xf3digo PIX",q)],o),B.j,q,B.d,B.e,0,q,q))
w.push(B.L)
w.push(C.dDQ)
w.push(B.y)
o=r.CW?q:r.gax7()
v=A.hJ(q,q,q,q,q,q,q,q,q,q,q,F.iu,q,q,new A.bh(A.p(12),B.z),q,q,q,q,q)
w.push(A.hz(A.d(r.CW?"Conferindo...":"J\xe1 paguei, conferir agora",q,q,q,q,q,q,q,q,q),q,o,v))
B.c.v(n,w)}n.push(B.L)
n.push(C.ay0)
return A.bv(!0,q,n,q,q,R.h0,q,q,B.C,!1)},
A(d){var w=null,v=A.a([C.dLP,C.dLQ],x.a),u=this.a.c,t=A.p(12),s=x.p
return K.dAv(A.bP(w,B.R,A.w(A.a([new D.m4("Checkout",C.MS,u.b,B.o,w,w),A.q(w,new K.Pa(v,w,new A.u(B.w,w,w,A.p(10),w,w,B.k),B.H,B.f,B.a0,w),B.h,w,w,new A.u(B.aH,w,w,t,w,w,B.k),w,w,w,Ac.Lf,B.eX,w,w,w),A.Z(K.dCT(A.a([this.b5r(),this.b5v()],s)),1)],s),B.j,w,B.d,B.e,0,B.i),w,w,w),2)}}
D.aP6.prototype={
A(d){return C.dD5}}
D.Wy.prototype={}
D.m4.prototype={
A(d){var w,v,u,t,s,r=this,q=null,p=r.f,o=A.aJ(p,B.B,0.35)
o.toString
w=A.aJ(p,B.B,0.45)
w.toString
w=A.a([o,p,w],x.W)
p=x.p
o=A.a([],p)
v=r.r
u=v==null
if(u){t=A.dBV(d)
s=t!=null&&t.yT()}else s=!0
if(s)o.push(new A.c_(B.ac,q,q,A.aW(q,B.hx,q,q,Aw.im,q,q,u?new D.b1t(d):v,B.W,q,q,q,q),q))
o.push(B.al)
o.push(A.al(r.d,B.f,q,q,q,30))
o.push(B.N)
o.push(A.d(r.c,q,q,q,q,q,C.dRP,q,q,q))
v=r.e
if(v!=null)B.c.v(o,A.a([B.af,A.d(v,q,q,q,q,q,C.dRz,q,q,q)],p))
return A.q(q,A.cj(!1,new A.B(C.b1C,A.w(o,B.n,q,B.d,B.e,0,B.i),q),B.W,!0),B.h,q,q,new A.u(q,q,q,q,q,new A.b1(B.aX,B.ba,B.T,w,B.dx,q),B.k),q,q,q,q,q,q,q,1/0)}}
D.fD.prototype={
A(d){var w,v,u=null,t=this.d
if(t==null)t=B.ae
w=A.p(16)
v=A.ab(B.a2,1)
return A.q(u,A.aR(!1,B.D,!0,u,this.c,B.h,u,0,u,u,u,u,u,B.h5),B.h,u,u,new A.u(B.w,u,v,w,u,u,B.k),u,u,u,u,t,u,u,1/0)}}
D.ya.prototype={
M(){return new D.akO()}}
D.akO.prototype={
guM(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=w==null?new L.Im():w}return v},
a0(){this.a6()
this.kl()},
kl(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m
var $async$kl=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
o=r.guM()
w=7
return A.b(o.r4(),$async$kl)
case 7:q=e
w=8
return A.b(o.RT(q),$async$kl)
case 8:p=e
if(r.c==null){w=1
break}r.l(new D.d4p(r,q,p))
t=2
w=6
break
case 4:t=3
m=s.pop()
if(r.c!=null)r.l(new D.d4q(r))
w=6
break
case 3:w=2
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$kl,v)},
FM(d){return this.ba8(d)},
ba8(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m
var $async$FM=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:if(q.x||q.w){w=1
break}q.l(new D.d4j(q,d))
p=q.f
if(p==null){n=q.c
n.toString
m=q.y?"N\xe3o consegui ler sua conta. Confira a conex\xe3o e tente de novo.":"Fa\xe7a login para assinar"
n.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d(m,null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
w=1
break}q.l(new D.d4k(q))
q.a.toString
o=null
t=3
n=q.c
n.toString
m=A.bs(new D.d4l(q,d,p),null,x.y)
w=6
return A.b(A.ai(n,!1).aq(m),$async$FM)
case 6:o=f
r.push(5)
w=4
break
case 3:r=[2]
case 4:t=2
if(q.c!=null)q.l(new D.d4m(q))
w=r.pop()
break
case 5:if(q.c==null){w=1
break}w=7
return A.b(q.kl(),$async$FM)
case 7:w=J.z(o,!0)&&q.c!=null?8:9
break
case 8:w=10
return A.b(q.Y3(d),$async$FM)
case 10:case 9:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$FM,v)},
Y3(d){return this.bbl(d)},
bbl(d){var w=0,v=A.l(x.H),u=this,t,s,r,q
var $async$Y3=A.h(function(e,f){if(e===1)return A.i(f,v)
for(;;)switch(w){case 0:t=u.r
s=t==null?null:t.a
r=s===!0
q=r?t.gj5():"Premium "+d.b
t=u.c
t.toString
w=2
return A.b(O.lW(null,null,!0,null,new D.d4o(r,q),t,null,!0,x.H),$async$Y3)
case 2:return A.j(null,v)}})
return A.k($async$Y3,v)},
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.r
if(!q.w){w=o==null?p:o.a
w=w===!0}else w=!1
if(w){w=q.guM()
v=q.f
o.toString
return new D.abo(w,o,v,q.gacF(),p)}w=B.aH.j(0.5)
v=A.p(999)
u=x.p
v=A.a([A.aZ(A.q(p,C.dDu,B.h,p,p,new A.u(w,p,A.ab(B.a2,1),v,p,p,B.k),p,p,p,p,B.uc,p,p,p),p,p,p),B.L,A.aZ(A.q(p,C.ehT,B.h,p,p,new A.u(B.o,p,p,A.p(16),A.a([new A.bx(0,B.at,B.o.j(0.5),B.ho,24)],x.V),p,B.k),p,p,p,p,A7.ZY,p,p,p),p,p,p),B.L,C.db8,B.y,C.dDO,N.ll],u)
if(q.w)v.push(C.dbL)
else{w=A.cC(d,B.bL)
w=w==null?p:w.gc0()
v.push(new A.ac(p,364*B.l.Z((w==null?B.b2:w).aV(0,1),1,1.6),Av.hh(!0,180,p,new D.d4u(q),3,p,B.cn,p,p,B.G,new D.d4v(),!1),p))}v.push(N.ll)
w=A.a([C.dCL,B.L],u)
for(t=0;t<11;++t){s=C.crI[t]
r=new A.ao(8,8)
w.push(new A.B(B.cI,new A.aV(B.G,B.d,B.e,B.n,p,B.i,p,0,A.a([A.q(p,A.al(s.a,B.o,p,p,p,14),B.h,p,p,new A.u(B.aH,p,p,new A.az(r,r,r,r),p,p,B.k),p,24,p,p,p,p,p,24),B.S,new A.aN(1,B.P,A.d(s.b,p,p,p,p,p,B.rT,p,p,p),p)],u),p),p))}v.push(new A.B(B.cn,new D.fD(A.w(w,B.n,p,B.d,B.e,0,B.i),B.aq,p),p))
v.push(N.ll)
w=A.a([C.dbT],u)
for(t=0;t<4;++t){s=C.bX1[t]
r=A.d(s.a,p,p,p,p,p,B.dr,p,p,p)
w.push(V.atb(A.a([new A.c_(B.ac,p,p,A.d(s.b,p,p,p,p,p,I.Hb,p,p,p),p)],u),B.eT,p,p,p,p,p,p,B.W,r))}v.push(new A.B(B.cn,new D.fD(A.w(w,B.n,p,B.d,B.e,0,B.i),G.a_c,p),p))
return A.bP(p,B.R,A.w(A.a([C.aM4,A.Z(A.bv(!0,p,v,p,p,C.b0E,p,p,B.C,!1),1)],u),B.j,p,B.d,B.e,0,B.i),p,p,p)}}
D.aFc.prototype={
A(d){var w,v,u,t,s,r=this,q=null,p=r.c,o=p.b,n=p.w,m=r.d,l=p.c,k=p.d,j=A.p(16),i=m?B.w:B.w.j(0.7),h=A.p(16),g=m?B.o:B.a2
g=A.ab(g,m?2:1)
w=x.p
v=A.a([A.Z(A.d(o.toUpperCase(),q,q,q,q,q,C.e0E,q,q,q),1)],w)
if(n!=null){u=A.p(999)
v.push(A.q(q,A.d(n,q,q,q,q,q,Ao.Hq,q,q,q),B.h,q,q,new A.u(B.o,q,q,u,q,q,B.k),q,q,q,q,B.oE,q,q,q))}v=A.K(v,B.j,q,B.d,B.e,0,q,q)
v=A.a([v,B.y,A.K(A.a([A.d(l,q,q,q,q,q,C.dPy,q,q,q),B.bG,A.d(k,q,q,q,q,q,B.eP,q,q,q)],w),B.qi,q,B.d,B.e,0,B.bn,q),B.aK,A.d(p.e,q,q,q,q,q,B.bt,q,q,q),B.y],w)
for(t=0;t<4;++t)v.push(new A.B(S.k4,new A.aV(B.G,B.d,B.e,B.j,q,B.i,q,0,A.a([C.bpG,B.Q,new A.aN(1,B.P,A.d(Aq.ac_[t],q,q,q,q,q,Aa.wg,q,q,q),q)],w),q),q))
v.push(B.bB)
w=r.e
u=w?q:r.r
s=A.bW(B.o,q,q,q,q,q,q,Ap.zA,q,q,new A.bh(A.p(12),B.z),q,q,q)
v.push(A.cr(w&&m?C.dCN:A.d("Assinar "+o,q,q,q,q,q,Ar.auQ,q,q,q),q,u,s))
v.push(B.N)
v.push(A.aZ(A.d(p.a==="vitalicio"?"Pagamento \xfanico, sem renova\xe7\xe3o":"Cancele quando quiser",q,q,q,q,q,B.bt,q,q,q),q,q,q))
return A.bB(q,!0,q,A.au(!1,j,!0,A.q(q,A.w(v,B.n,q,B.d,B.e,0,B.i),B.h,q,q,new A.u(i,q,g,h,q,q,B.k),q,q,q,q,B.aq,q,q,q),q,!0,q,q,q,q,q,q,q,q,q,q,q,r.f,q,q,q,q,q,q,q),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,"Plano "+o+", "+l+" "+k,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,m,q,q,q,q,q,q,B.aa,q)}}
D.aEQ.prototype={
A(d){var w=null
return A.cj(!1,new A.B(C.b1h,A.K(A.a([A.aW(w,w,w,w,C.bn5,w,w,new D.bSu(d),w,w,w,"Voltar",w),B.bG,C.b52],x.p),B.j,w,B.d,B.e,0,w,w),w),B.W,!0)}}
D.abo.prototype={
M(){return new D.akD()}}
D.akD.prototype={
ga0s(){var w=this.a.d,v=w.c
if(v===E.is)return"Plano vital\xedcio"
if(v===E.hp)return"Acesso administrativo"
if(v===E.lg)return"Teste de 3 dias"
if(w.gIH())return"Plano anual"
if(this.a.d.gaRq())return"Plano mensal"
return"Plano Premium"},
gaEJ(){var w="R$ 29,90/m\xeas",v=this.a.d
if(v.c===E.ny)return v.gIH()||this.a.d.c===E.hp?"R$ 249,90/ano ou 12x R$ 24,90/m\xeas":w
return v.gIH()||this.a.d.c===E.hp?"R$ 99,90/ano":w},
gbiV(){var w,v=this.a.d.e
if(v==null)return null
w=B.m.ai(v.dd(new A.aQ(Date.now(),0,!1)).a,864e8)
return w<0?0:w},
uO(d){var w
if(d==null)return"N\xe3o informado"
w=d.iv()
return B.b.aR(B.m.n(A.ea(w)),2,"0")+" de "+Ah.mg[A.da(w)-1]+" de "+A.dd(w)},
X9(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m,l,k
var $async$X9=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:m=s.a.d.c===E.ny?A.d4(y.d,0,null):A.d4(y.a,0,null)
l=!1
u=3
w=6
return A.b(A.i0(m,B.dU,null),$async$X9)
case 6:l=e
u=1
w=5
break
case 3:u=2
k=t.pop()
r=A.a1(k)
q=A.an(k)
w=5
break
case 2:w=1
break
case 5:if(!l&&s.c!=null){o=s.c
o.toString
n=L.awP(s.a.d.c)
o.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("N\xe3o consegui abrir a loja. Abra Assinaturas na "+n+".",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))}return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$X9,v)},
Xc(){var w=0,v=A.l(x.H),u=1,t=[],s=this,r,q,p,o,n,m
var $async$Xc=A.h(function(d,e){if(d===1){t.push(e)
w=u}for(;;)switch(w){case 0:o=A.d4("mailto:suporte.vacatio@gmail.com?subject="+A.hO(2,"Suporte Estudos Jur\xeddicos Premium",B.aR,!1)+"&body="+A.hO(2,"Ol\xe1, sou assinante "+s.a.d.gj5()+" e preciso de ajuda.",B.aR,!1),0,null)
n=!1
u=3
w=6
return A.b(A.i0(o,B.qW,null),$async$Xc)
case 6:n=e
u=1
w=5
break
case 3:u=2
m=t.pop()
r=A.a1(m)
q=A.an(m)
w=5
break
case 2:w=1
break
case 5:if(!n&&s.c!=null)s.c.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Suporte: suporte.vacatio@gmail.com",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
return A.j(null,v)
case 1:return A.i(t.at(-1),v)}})
return A.k($async$Xc,v)},
YZ(){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n
var $async$YZ=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(q.e!=null||q.f){w=1
break}q.l(new D.d_G(q))
t=4
w=7
return A.b(q.a.c.a63(),$async$YZ)
case 7:p=e
if(q.c==null){r=[1]
w=5
break}q.l(new D.d_H(q,p))
r.push(6)
w=5
break
case 4:t=3
n=s.pop()
if(q.c!=null){q.l(new D.d_I(q))
q.c.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("N\xe3o consegui ler o hist\xf3rico agora.",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))}r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
if(q.c!=null)q.l(new D.d_J(q))
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$YZ,v)},
q5(){var w=0,v=A.l(x.H),u=this,t,s
var $async$q5=A.h(function(d,e){if(d===1)return A.i(e,v)
for(;;)switch(w){case 0:s=u.c
s.toString
w=4
return A.b(A.d6(B.w,null,new D.d_F(u),null,s,!0,!0,!0,A2.dp,null,!1,!1,x.y),$async$q5)
case 4:w=e===!0&&u.c!=null?2:3
break
case 2:s=u.c
s.toString
t=u.a.d.e
t=t==null?"Renova\xe7\xe3o cancelada.":"Renova\xe7\xe3o cancelada. Seu Premium continua at\xe9 "+u.uO(t)+"."
s.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d(t,null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
s=u.a.f.$0()
w=5
return A.b(x.x.b(s)?s:A.db(s,x.H),$async$q5)
case 5:case 3:return A.j(null,v)}})
return A.k($async$q5,v)},
A(b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="App Store",a0="Google Play",a1="Cancelar renova\xe7\xe3o na loja",a2="Cancelar renova\xe7\xe3o",a3="Premium vital\xedcio",a4="SUBSCRIPTION_STATE_IN_GRACE_PERIOD",a5=f.gbiV(),a6=f.a.d.gIH()||f.a.d.c===E.hp?365:30,a7=a5==null,a8=a7?0:B.l.Z((a6-a5)/a6,0,1),a9=f.a.d.c,b0=a9===E.FN||a9===E.ny,b1=a9===E.hp||a9===E.is||a9===E.lg
a9=A.p(20)
w=A.ab(C.qh,1)
v=x.p
u=A.a([new D.Qz(B.da,"Ativa",e)],v)
if(f.a.d.c===E.hp)u.push(C.faB)
if(f.a.d.c===E.is)u.push(C.faA)
if(f.a.d.c===E.lg)u.push(C.faz)
u=A.cs(B.aA,u,B.aM,e,0,8)
t=A.p(14)
t=A.q(e,C.bny,B.h,e,e,new A.u(C.xi,e,A.ab(C.qh,1),t,e,e,B.k),e,52,e,e,e,e,e,52)
s=A.d("Estudos Jur\xeddicos Premium",e,e,e,e,e,C.dTU,e,e,e)
r=f.a.d.c
if(r===E.is)r=f.ga0s()+" \xb7 sem renova\xe7\xe3o"
else if(r===E.hp)r=f.ga0s()+" \xb7 sem cobran\xe7a"
else if(r===E.lg)r=f.ga0s()+" \xb7 teste gratuito"
else{r=f.ga0s()
q=f.gaEJ()
p=(f.a.d.gIH()||f.a.d.c===E.hp)&&f.a.d.c!==E.ny?" \xb7 equivalente a R$ 8,33/m\xeas":""
p=r+" \xb7 "+q+p
r=p}r=A.K(A.a([t,B.eg,A.Z(A.w(A.a([s,B.af,A.d(r,e,e,e,e,e,Ak.auP,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),1)],v),B.j,e,B.d,B.e,0,e,e)
s=A.p(14)
t=A.ab(B.a2,1)
q=f.a.d
p=q.c
o=p===E.is
if(o)n="SEM RENOVA\xc7\xc3O"
else if(p===E.hp)n="ACESSO ADMINISTRATIVO"
else n=p===E.lg?"FIM DO TESTE":"PR\xd3XIMA RENOVA\xc7\xc3O"
n=A.d(n,e,e,e,e,e,I.atO,e,e,e)
if(o)q="Para sempre"
else q=p===E.hp?"Sem cobran\xe7a":f.uO(q.e)
q=A.a([A.K(A.a([C.brv,B.Q,n,B.Q,A.Z(A.d(q,e,e,e,e,e,C.atE,B.mC,e,e),1)],v),B.j,e,B.d,B.e,0,e,e)],v)
if(!a7){a7=f.a.d.c
a7=a7!==E.is&&a7!==E.hp}else a7=!1
if(a7){a7=A.cF(A.p(999),A.eI(B.f.j(0.1),e,C.lP,e,6,e,e,a8,e),B.V,e)
p=a5===1?"dia restante":"dias restantes"
B.c.v(q,A.a([B.y,a7,B.N,new A.c_(B.ac,e,e,A.d(A.n(a5)+" "+p+" no ciclo atual",e,e,e,e,e,B.dg,e,e,e),e)],v))}a7=A.a([u,B.aG,r,B.aG,A.q(e,A.w(q,B.j,e,B.d,B.e,0,B.i),B.h,e,e,new A.u(B.w,e,t,s,e,e,B.k),e,e,e,e,B.eJ,e,e,e)],v)
u=f.a.d
if(u.d==="in_grace"){t=A.p(14)
s=A.ab(B.a2,1)
B.c.v(a7,A.a([B.L,A.q(e,A.K(A.a([C.btN,B.S,A.Z(A.w(A.a([C.e5m,B.aK,A.d("A renova\xe7\xe3o da sua assinatura n\xe3o foi conclu\xedda. Voc\xea continua com acesso Premium at\xe9 "+f.uO(u.e)+". Para n\xe3o perder o acesso, atualize sua forma de pagamento na App Store.",e,e,e,e,e,A1.rO,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),1)],v),B.n,e,B.d,B.e,0,e,e),B.h,e,e,new A.u(B.w,e,s,t,e,e,B.k),e,e,e,e,B.eJ,e,e,e)],v))}a7.push(B.L)
u=A.a([],v)
if(b0){t=A.bW(B.f,e,e,e,e,B.B,e,H.jE,e,e,new A.bh(A.p(12),B.z),e,e,e)
B.c.v(u,A.a([A.Z(M.d3(X.Dy,e,A.d(f.a.d.c===E.ny?d:a0,e,e,e,e,e,e,e,e,e),f.gasJ(),t),1),B.Q],v))}u.push(A.Z(M.d3(C.br_,C.f4S,C.e8_,f.gb71(),A.bW(C.xi,e,e,e,e,B.f,e,F.iu,e,e,new A.bh(A.p(14),B.z),C.aEX,e,B.dr)),1))
a7.push(A.K(u,B.j,e,B.d,B.e,0,e,e))
if(f.a.d.ganH()){u=B.eG.j(0.45)
u=A.hJ(e,e,e,e,e,e,e,e,e,B.eG,e,H.jE,e,e,new A.bh(A.p(12),B.z),new A.ar(u,1,B.A,-1),e,e,e,e)
u=A.f7(C.boM,e,A.d(b0?a1:a2,e,e,e,e,e,e,e,e,e),f.gYk(),u)
t=f.a.d.e
B.c.v(a7,A.a([B.Y,u,B.N,A.d(t==null?"Ao cancelar, nenhuma cobran\xe7a nova ser\xe1 gerada.":"Ao cancelar, nenhuma cobran\xe7a nova ser\xe1 gerada e o Premium continua at\xe9 "+f.uO(t)+".",e,e,e,e,e,Al.SM,e,e,e)],v))}a7=A.q(e,A.w(a7,B.n,e,B.d,B.e,0,B.i),B.h,e,e,new A.u(B.w,e,w,a9,e,e,B.k),e,e,e,e,Ai.qu,e,e,e)
a9=A.p(16)
w=A.ab(C.qh,1)
u=A.a([],v)
for(t=x.O,s=x.V,m=0;m<3;++m){r={}
q=C.c2p[m]
r.a=null
l=r.a=q.a
p=f.d===l
o=new A.ao(12,12)
n=p?C.Xs:B.H
k=new A.ao(12,12)
j=p?A.a([new A.bx(0,B.at,C.Xs.j(0.28),B.FI,14)],s):e
i=f.d===r.a?B.f:B.a0
r=A.au(!1,new A.az(o,o,o,o),!0,A.j_(e,A.d(q.b,e,e,e,e,e,new A.o(!0,i,e,e,e,e,13,B.a_,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),B.K,e,e),e,B.aN,new A.u(n,e,e,new A.az(k,k,k,k),j,e,B.k),A4.e8,e,e,new A.F("aba-assinatura-"+l,t),e,C.b0y,e,e),e,!0,e,e,e,e,e,e,e,e,e,e,e,new D.d_L(r,f),e,e,e,e,e,e,e)
u.push(new A.aN(1,B.P,new A.kx(new A.qm(e,e,e,e,e,p,!0,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.aa,e,e,e,e),!1,!1,e,!1,!1,r,e),e))}a7=A.a([a7,B.bm,A.q(e,A.K(u,B.j,e,B.d,B.e,0,e,e),B.h,e,e,new A.u(B.w,e,w,a9,e,e,B.k),e,e,e,e,B.eX,e,e,e),B.L],v)
a9=f.d
if(a9==="beneficios")for(m=0;m<8;++m){a9=C.c22[m]
h=a9.b
w=new A.ao(13,13)
g=new A.ar(C.qh,1,B.A,-1)
a7.push(new A.B(B.cI,new D.fD(new A.aV(B.G,B.d,B.e,B.n,e,B.i,e,0,A.a([A.q(e,A.al(a9.a,C.lP,e,e,e,20),B.h,e,e,new A.u(C.xi,e,new A.bi(g,g,g,g),new A.az(w,w,w,w),e,e,B.k),e,42,new A.F("beneficio-assinatura-icone-"+h,t),e,e,e,e,42),B.S,new A.aN(1,B.P,A.w(A.a([A.d(h,e,e,e,e,e,C.atE,e,e,e),B.af,A.d(a9.c,e,e,e,e,e,B.bt,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),e),B.Q,C.brq],v),e),B.ae,e),e))}else if(a9==="historico")if(b1){a9=f.a.d
w=a9.c
u=w===E.is
if(u)w=a3
else w=w===E.lg?"Teste de 3 dias":"Plano concedido pela equipe"
w=A.d(w,e,e,e,e,e,I.wa,e,e,e)
a7.push(new D.fD(A.w(A.a([C.btw,B.N,w,B.af,A.d(u?"Sem renova\xe7\xe3o e sem hist\xf3rico de cobran\xe7as.":"Iniciado em "+f.uO(a9.f)+", sem hist\xf3rico de cobran\xe7as.",e,e,e,e,e,B.bt,B.K,e,e)],v),B.j,e,B.d,B.e,0,B.i),B.aq,e))}else if(f.f)a7.push(C.db7)
else{a9=f.e
if(J.bD(a9==null?E.Ez:a9))a7.push(C.dam)
else{a9=f.e
a9.toString
a9=J.aj(a9)
while(a9.q()){w=a9.gC(a9)
u=A.d(w.gj5(),e,e,e,e,e,C.dUS,e,e,e)
t=w.b
s=t!=="SUBSCRIPTION_STATE_ACTIVE"
r=!s||t===a4||t==="active"||t==="ACTIVE"?B.o.j(0.2):B.aH
q=new A.ao(999,999)
p=w.gaZl()
t=!s||t===a4||t==="active"||t==="ACTIVE"?B.o:B.a0
a7.push(new A.B(B.cI,new D.fD(A.w(A.a([new A.aV(B.G,B.d,B.e,B.j,e,B.i,e,0,A.a([new A.aN(1,B.P,u,e),A.q(e,A.d(p.toUpperCase(),e,e,e,e,e,new A.o(!0,t,e,e,e,e,10,B.F,e,0.6,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e),B.h,e,e,new A.u(r,e,e,new A.az(q,q,q,q),e,e,B.k),e,e,e,e,Z.fa,e,e,e)],v),e),B.af,A.d("Expira em: "+f.uO(w.c),e,e,e,e,e,B.dg,e,e,e)],v),B.n,e,B.d,B.e,0,B.i),B.ae,e),e))}}}else{a9=f.a.d.c
if(a9===E.hp)a9="Concedido pela equipe"
else if(a9===E.is)a9=a3
else if(a9===E.lg)a9="Teste gratuito"
else switch(a9.a){case 0:a9=a0
break
case 1:a9=d
break
case 2:a9="Cart\xe3o / PIX"
break
default:a9="Conta Estudos Jur\xeddicos"
break}w=b1?"Cobran\xe7a":"Pr\xf3xima cobran\xe7a"
u=b1?"N\xe3o se aplica":f.gaEJ()+" em "+f.uO(f.a.d.e)
t=f.uO(f.a.d.f)
s=f.a.d
s=s.c===E.is?"Sem renova\xe7\xe3o":f.uO(s.e)
s=A.a([new D.fD(A.w(A.a([new D.Ro(C.MS,"M\xe9todo",a9,!1,e),new D.Ro(An.MO,w,u,!1,e),new D.Ro(B.jy,"In\xedcio",t,!1,e),new D.Ro(B.jy,"Renova\xe7\xe3o",s,!0,e)],v),B.j,e,B.d,B.e,0,B.i),B.ae,e)],v)
if(b0)B.c.v(s,A.a([B.y,M.d3(X.Dy,e,C.edC,f.gasJ(),A.bW(B.aH,e,e,e,e,e,e,H.jE,e,e,new A.bh(A.p(12),B.z),e,e,e))],v))
if(f.a.d.ganH()){a9=B.cH.j(0.4)
a9=A.hJ(e,e,e,e,e,e,e,e,e,B.cH,e,H.jE,e,e,new A.bh(A.p(12),B.z),new A.ar(a9,1,B.A,-1),e,e,e,e)
B.c.v(s,A.a([B.y,A.hz(A.d(b0?a1:a2,e,e,e,e,e,e,e,e,e),e,f.gYk(),a9)],v))}B.c.v(a7,s)}a7.push(B.j9)
a7.push(C.aNV)
a7.push(B.y)
for(m=0;m<3;++m){a9=C.cFl[m]
w=A.d(a9.a,e,e,e,e,e,B.dr,e,e,e)
a7.push(new A.B(B.cI,new D.fD(V.atb(A.a([new A.c_(B.ac,e,e,A.d(a9.b,e,e,e,e,e,I.Hb,e,e,e),e)],v),B.eT,C.lP,e,C.lP,e,e,e,B.W,w),B.ZO,e),e))}a7.push(B.L)
a7.push(A.K(A.a([C.bsG,B.Q,new A.bQ(1,B.am,A.d("Sua assinatura \xe9 gerenciada com seguran\xe7a "+(b0?"pela "+L.awP(f.a.d.c):"pelo Asaas"),e,e,e,e,e,B.bt,B.K,e,e),e)],v),B.j,e,B.ak,B.e,0,e,e))
return A.bP(e,B.R,A.w(A.a([C.f9J,A.Z(A.bv(!0,e,a7,e,e,C.xT,e,e,B.C,!1),1)],v),B.j,e,B.d,B.e,0,B.i),e,e,e)}}
D.Qz.prototype={
A(d){var w=null,v=A.p(999),u=A.ab(C.qh,1)
return A.q(w,A.K(A.a([A.al(this.c,C.lP,w,w,w,12),B.bG,A.d(this.d.toUpperCase(),w,w,w,w,w,C.e0z,w,w,w)],x.p),B.j,w,B.d,B.J,0,w,w),B.h,w,w,new A.u(C.xi,w,u,v,w,w,B.k),w,w,w,w,B.eV,w,w,w)}}
D.Ro.prototype={
A(d){var w=this,v=null,u=w.f?0:12,t=A.p(8),s=A.ab(C.qh,1),r=x.p
return new A.B(new A.O(0,0,0,u),A.K(A.a([A.q(v,A.al(w.c,C.lP,v,v,v,16),B.h,v,v,new A.u(C.xi,v,s,t,v,v,B.k),v,32,v,v,v,v,v,32),B.S,A.Z(A.w(A.a([A.d(w.d.toUpperCase(),v,v,v,v,v,C.dZ1,v,v,v),A.d(w.e,v,v,v,v,v,B.dr,v,v,v)],r),B.n,v,B.d,B.e,0,B.i),1)],r),B.j,v,B.d,B.e,0,v,v),v)}}
D.R1.prototype={
M(){return new D.afi()}}
D.afi.prototype={
a0(){this.a6()
var w=this.a
w.c.a5f(w.d,w.e).b5(new D.c4M(this),x.P).bZ(new D.c4N())},
q5(){var w=0,v=A.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h
var $async$q5=A.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:if(r.e){w=1
break}l=r.a.d.c
w=l===E.FN||l===E.ny?3:4
break
case 3:r.l(new D.c4C(r))
q=r.a.d.c===E.ny?A.d4(y.d,0,null):A.d4(y.a,0,null)
p=!1
t=6
w=9
return A.b(A.i0(q,B.dU,null),$async$q5)
case 9:p=e
t=2
w=8
break
case 6:t=5
i=s.pop()
o=A.a1(i)
n=A.an(i)
w=8
break
case 5:w=2
break
case 8:l=r.c
if(l==null){w=1
break}if(p)A.ai(l,!1).aG(!1)
else{r.l(new D.c4D(r))
r.c.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("N\xe3o consegui abrir a loja para cancelar.",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))}w=1
break
case 4:r.l(new D.c4E(r))
t=11
l=r.a
w=14
return A.b(l.c.a3U(l.d),$async$q5)
case 14:l=r.c
if(l!=null)A.ai(l,!1).aG(!0)
t=2
w=13
break
case 11:t=10
h=s.pop()
m=A.a1(h)
if(r.c!=null){r.l(new D.c4F(r))
l=r.c
l.toString
j=B.b.cE(J.a7(m),"Bad state: ","")
l.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d(j,null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))}w=13
break
case 10:w=2
break
case 13:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$q5,v)},
a0k(d,e,f){var w=null,v=B.aH.j(0.5),u=A.p(12)
return A.Z(A.q(w,A.w(A.a([A.al(d,B.f,w,w,w,20),B.al,A.d(""+e,w,w,w,w,w,C.SX,w,w,w),A.d(f,w,w,w,w,w,B.dg,B.K,w,w)],x.p),B.j,w,B.d,B.e,0,B.i),B.h,w,w,new A.u(v,w,w,u,w,w,B.k),w,w,w,w,B.b5,w,w,w),1)},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.f,m=A.af(d,B.jM,x.w).w
if(!p.d){w=A.aZ(A.q(o,o,B.h,o,o,new A.u(B.a0.j(0.4),o,o,A.p(999),o,o,B.k),o,6,o,o,o,o,o,44),o,o,o)
v=A.p(16)
u=A.ab(B.a2,1)
t=n==null
s=x.p
v=A.q(o,A.w(A.a([C.e62,B.N,A.d(t?"\u2026":""+n.a,o,o,o,o,o,C.dZL,o,o,o),C.e82],s),B.j,o,B.d,B.e,0,B.i),B.h,o,o,new A.u(B.w,o,u,v,o,o,B.k),o,o,o,o,B.aq,o,o,1/0)
u=t?o:n.b
u=p.a0k(B.b6,u==null?0:u,"Artigos consultados")
r=t?o:n.c
u=A.K(A.a([u,B.Q,p.a0k(B.fN,r==null?0:r,"Recursos acessados")],s),B.j,o,B.d,B.e,0,o,o)
r=t?o:n.d
r=p.a0k(B.dw,r==null?0:r,"Anota\xe7\xf5es criadas")
t=t?o:n.f
w=A.w(A.a([w,B.aG,v,B.L,u,B.N,A.K(A.a([r,B.Q,p.a0k(B.ca,t==null?0:t,"Favoritos salvos")],s),B.j,o,B.d,B.e,0,o,o),B.aG,C.e8H,B.aG,A.cr(C.eau,o,new D.c4I(d),A.bW(B.f,o,o,o,o,B.B,o,F.iu,o,o,new A.bh(A.p(12),B.z),o,o,o)),B.N,A.dx(C.efM,o,o,o,new D.c4J(p),o,A.iB(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,H.jE,o,o,o,o,o,o,o,o,o,o))],s),B.n,o,B.d,B.J,0,B.i)}else{w=x.p
v=A.a([A.aZ(A.q(o,o,B.h,o,o,new A.u(B.a0.j(0.4),o,o,A.p(999),o,o,B.k),o,6,o,o,o,o,o,44),o,o,o),B.aG,C.e6U,B.N,C.ebc,B.L,C.e8i,B.N],w)
for(q=0;q<6;++q)v.push(new A.B(S.k4,new A.aV(B.G,B.d,B.e,B.j,o,B.i,o,0,A.a([A8.Np,B.Q,new A.aN(1,B.P,A.d(C.cNB[q],o,o,o,o,o,o,o,o,o),o)],w),o),o))
v.push(B.y)
v.push(C.e5u)
v.push(B.aG)
w=p.e?o:p.gYk()
u=B.eG.j(0.5)
u=A.hJ(o,o,o,o,o,o,o,o,o,B.eG,o,F.iu,o,o,new A.bh(A.p(12),B.z),new A.ar(u,1,B.A,-1),o,o,o,o)
v.push(A.hz(p.e?C.dJU:C.e79,o,w,u))
v.push(B.N)
w=p.e?o:new D.c4K(p)
v.push(A.dx(B.py,o,o,o,w,o,A.iB(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,H.jE,o,o,o,o,o,o,o,o,o,o)))
v=A.w(v,B.n,o,B.d,B.J,0,B.i)
w=v}return A.cj(!0,new A.B(new A.O(20,12,20,20+m.f.d),A.dE(w,o,B.E,o,o,o,o,!1,B.C),o),B.W,!0)}}
var z=a.updateTypes(["a9<~>()","c(c)","~(c)","bL(UB?)","Pq(E)","hE(E)","R1(E)","bL(Mz)"])
D.dyB.prototype={
$1(d){var w=A.W("\\D",!0,!1,!1,!1)
return A.aa(d,w,"")},
$S:7}
D.bE_.prototype={
$1(d){var w=d==null?null:B.b.u(J.a7(d))
if(w==null)w=""
return w.length===0?null:w},
$S:321}
D.cKI.prototype={
$1(d){var w=this.a
if(w.c!=null&&this.b===w.fx)w.l(new D.cKH(w,d))},
$S:z+3}
D.cKH.prototype={
$0(){return this.a.cy=this.b},
$S:0}
D.cKJ.prototype={
$1(d){},
$S:32}
D.cKK.prototype={
$0(){return this.a.cy=null},
$S:0}
D.cL_.prototype={
$0(){return this.a.at=!0},
$S:0}
D.cL0.prototype={
$0(){return this.a.at=!1},
$S:0}
D.cKW.prototype={
$0(){return this.a.at=!0},
$S:0}
D.cKX.prototype={
$0(){var w,v=this.b,u=this.c
v.cx=u
v.fy=this.a.a
w=Date.now()
u=u.e
v.ch=u!=null&&!u.jp(new A.aQ(w,0,!1))},
$S:0}
D.cKY.prototype={
$1(d){return this.aV_(d)},
aV_(d){var w=0,v=A.l(x.H),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j
var $async$$1=A.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:k=q.a
if(k.dy||k.ay||k.ch){w=1
break}o=q.b
n=Date.now()
m=o.e
if(m!=null&&!m.jp(new A.aQ(n,0,!1))||++k.fr>360){o=k.db
if(o!=null)o.T(0)
if(k.c!=null)k.l(new D.cKT(k))
w=1
break}k.dy=!0
t=4
n=k.gG8()
o=o.c
o.toString
w=7
return A.b(n.T2(o),$async$$1)
case 7:p=f
if(k.c==null||k.ay){r=[1]
w=5
break}if(p===C.Md){o=k.db
if(o!=null)o.T(0)
k.l(new D.cKU(k))
k.c.X(x.q).f.ap(A.c6(null,null,null,null,null,B.r,null,A.d("Pagamento PIX confirmado!",null,null,null,null,null,null,null,null,null),null,B.a3,null,null,null,null,null,null,null,null,null,null))
k.a.toString}else if(p===C.CF){o=k.db
if(o!=null)o.T(0)
k.l(new D.cKV(k))}r.push(6)
w=5
break
case 4:t=3
j=s.pop()
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
k.dy=!1
w=r.pop()
break
case 6:case 1:return A.j(u,v)
case 2:return A.i(s.at(-1),v)}})
return A.k($async$$1,v)},
$S:1377}
D.cKT.prototype={
$0(){return this.a.ch=!0},
$S:0}
D.cKU.prototype={
$0(){return this.a.ay=!0},
$S:0}
D.cKV.prototype={
$0(){return this.a.ch=!0},
$S:0}
D.cKZ.prototype={
$0(){return this.a.at=!1},
$S:0}
D.cKM.prototype={
$0(){return this.a.CW=!0},
$S:0}
D.cKN.prototype={
$0(){return this.a.ay=!0},
$S:0}
D.cKO.prototype={
$0(){return this.a.ch=!0},
$S:0}
D.cKP.prototype={
$0(){return this.a.CW=!1},
$S:0}
D.cKR.prototype={
$0(){return this.a.ax=!0},
$S:0}
D.cKS.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new D.cKQ(w))},
$S:0}
D.cKQ.prototype={
$0(){return this.a.ax=!1},
$S:0}
D.cKL.prototype={
$1(d){var w=this.a?d.toUpperCase():d,v=this.b
if(v!=null)w=v.$1(w)
if(w!==d)this.c.cA(0,new A.en(w,A.qz(B.ar,w.length),B.cs))},
$S:2}
D.cKD.prototype={
$1(d){var w=A.W("\\D",!0,!1,!1,!1)
return A.aa(d,w,"")},
$S:7}
D.cKE.prototype={
$1(d){var w=this.a
return w.l(new D.cKC(w,d))},
$S:273}
D.cKC.prototype={
$0(){var w=this.b
if(w==null)w=1
return this.a.as=w},
$S:0}
D.cKF.prototype={
$0(){var w=this.a.c
w.toString
A.ai(w,!1).aG(!0)
return null},
$S:0}
D.cKG.prototype={
$3(d,e,f){return C.dJq},
$S:69}
D.b1t.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
D.d4p.prototype={
$0(){var w=this.a
w.f=this.b
w.r=this.c
w.y=w.w=!1},
$S:0}
D.d4q.prototype={
$0(){var w=this.a
w.w=!1
w.y=!0},
$S:0}
D.d4j.prototype={
$0(){return this.a.e=this.b.a},
$S:0}
D.d4k.prototype={
$0(){return this.a.x=!0},
$S:0}
D.d4l.prototype={
$1(d){this.a.a.toString
return new D.Pq(this.b,this.c.b,null,null)},
$S:z+4}
D.d4m.prototype={
$0(){return this.a.x=!1},
$S:0}
D.d4o.prototype={
$1(d){var w=null,v=A.p(24),u=A.q(w,C.btl,B.h,w,w,new A.u(B.o.j(0.15),w,w,w,w,w,B.ad),w,72,w,w,w,w,w,72),t=this.b
return O.ne(w,B.w,A.w(A.a([u,B.L,C.eim,B.N,A.d(this.a?"Plano ativo: "+t:"Pagamento recebido: "+t+". A ativa\xe7\xe3o pode levar alguns instantes para aparecer na conta.",w,w,w,w,w,B.bK,B.K,w,w),B.aG,A.cr(C.ejq,w,new D.d4n(d),A.bW(B.o,w,w,w,w,w,w,F.iu,w,w,new A.bh(A.p(12),B.z),w,w,w))],x.p),B.j,w,B.d,B.J,0,B.i),w,new A.bh(v,B.z),w)},
$S:z+5}
D.d4n.prototype={
$0(){A.ai(this.a,!1).aG(null)
return null},
$S:0}
D.d4v.prototype={
$2(d,e){return B.S},
$S:12}
D.d4u.prototype={
$2(d,e){var w,v=C.c7m[e],u=x.w
u=A.af(d,B.Z,u).w.a.a*0.85>420?420:A.af(d,B.Z,u).w.a.a*0.85
w=this.a
return new A.ac(u,null,new D.aFc(v,w.e===v.a,w.x,new D.d4s(w,v),new D.d4t(w,v),null),null)},
$S:12}
D.d4s.prototype={
$0(){var w=this.a
return w.l(new D.d4r(w,this.b))},
$S:0}
D.d4r.prototype={
$0(){return this.a.e=this.b.a},
$S:0}
D.d4t.prototype={
$0(){return this.a.FM(this.b)},
$S:0}
D.bSu.prototype={
$0(){return A.hi(this.a)},
$S:0}
D.d_G.prototype={
$0(){return this.a.f=!0},
$S:0}
D.d_H.prototype={
$0(){return this.a.e=this.b},
$S:0}
D.d_I.prototype={
$0(){return this.a.e=E.Ez},
$S:0}
D.d_J.prototype={
$0(){return this.a.f=!1},
$S:0}
D.d_F.prototype={
$1(d){var w=this.a.a
return new D.R1(w.c,w.d,w.e,null)},
$S:z+6}
D.d_L.prototype={
$0(){var w=this.b,v=this.a
w.l(new D.d_K(v,w))
if(v.a==="historico")w.YZ()},
$S:0}
D.d_K.prototype={
$0(){return this.b.d=this.a.a},
$S:0}
D.c4M.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.c4L(w,d))},
$S:z+7}
D.c4L.prototype={
$0(){return this.a.f=this.b},
$S:0}
D.c4N.prototype={
$1(d){},
$S:32}
D.c4C.prototype={
$0(){return this.a.e=!0},
$S:0}
D.c4D.prototype={
$0(){return this.a.e=!1},
$S:0}
D.c4E.prototype={
$0(){return this.a.e=!0},
$S:0}
D.c4F.prototype={
$0(){return this.a.e=!1},
$S:0}
D.c4I.prototype={
$0(){A.ai(this.a,!1).aG(!1)
return null},
$S:0}
D.c4J.prototype={
$0(){var w=this.a
return w.l(new D.c4H(w))},
$S:0}
D.c4H.prototype={
$0(){return this.a.d=!0},
$S:0}
D.c4K.prototype={
$0(){var w=this.a
return w.l(new D.c4G(w))},
$S:0}
D.c4G.prototype={
$0(){return this.a.d=!1},
$S:0};(function installTearOffs(){var w=a._static_1,v=a._instance_1u,u=a._instance_0u
w(D,"etW","exG",1)
w(D,"dWq","exI",1)
w(D,"etX","exK",1)
w(D,"dWr","exJ",1)
var t
v(t=D.akd.prototype,"gatM","b9c",2)
u(t,"gbBb","a0D",0)
u(t,"gazE","OR",0)
u(t,"gax7","YV",0)
u(t,"gbha","Z4",0)
u(D.akO.prototype,"gacF","kl",0)
u(t=D.akD.prototype,"gasJ","X9",0)
u(t,"gb71","Xc",0)
u(t,"gYk","q5",0)
u(D.afi.prototype,"gYk","q5",0)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(A.bV,[D.dyB,D.bE_,D.cKI,D.cKJ,D.cKY,D.cKL,D.cKD,D.cKE,D.cKG,D.d4l,D.d4o,D.d_F,D.c4M,D.c4N])
w(A.P,[D.b52,D.azt,D.UB,D.bDZ,D.Wy])
v(D.UL,A.eQ)
v(D.aii,A.iy)
w(A.X,[D.Pq,D.ya,D.abo,D.R1])
w(A.a6,[D.akd,D.akO,D.akD,D.afi])
w(A.cg,[D.cKH,D.cKK,D.cL_,D.cL0,D.cKW,D.cKX,D.cKT,D.cKU,D.cKV,D.cKZ,D.cKM,D.cKN,D.cKO,D.cKP,D.cKR,D.cKS,D.cKQ,D.cKC,D.cKF,D.b1t,D.d4p,D.d4q,D.d4j,D.d4k,D.d4m,D.d4n,D.d4s,D.d4r,D.d4t,D.bSu,D.d_G,D.d_H,D.d_I,D.d_J,D.d_L,D.d_K,D.c4L,D.c4C,D.c4D,D.c4E,D.c4F,D.c4I,D.c4J,D.c4H,D.c4K,D.c4G])
w(A.a2,[D.aP6,D.m4,D.fD,D.aFc,D.aEQ,D.Qz,D.Ro])
w(A.cG,[D.d4v,D.d4u])})()
A.bH(b.typeUniverse,JSON.parse('{"Pq":{"X":[],"m":[]},"aii":{"fQ":[]},"akd":{"a6":["Pq"]},"aP6":{"a2":[],"m":[]},"abo":{"X":[],"m":[]},"R1":{"X":[],"m":[]},"m4":{"a2":[],"m":[]},"fD":{"a2":[],"m":[]},"ya":{"X":[],"m":[]},"akO":{"a6":["ya"]},"aFc":{"a2":[],"m":[]},"aEQ":{"a2":[],"m":[]},"akD":{"a6":["abo"]},"Qz":{"a2":[],"m":[]},"Ro":{"a2":[],"m":[]},"afi":{"a6":["R1"]}}'))
var y={d:"https://apps.apple.com/account/subscriptions",a:"https://play.google.com/store/account/subscriptions"}
var x=(function rtii(){var w=A.H
return{c:w("ks<t>"),A:w("UL"),x:w("a9<~>"),V:w("r<bx>"),W:w("r<C>"),I:w("r<ks<t>>"),L:w("r<+(c,c)>"),s:w("r<c>"),a:w("r<Ip>"),p:w("r<m>"),b:w("U<c,@>"),f:w("U<@,@>"),w:w("d7"),P:w("bL"),J:w("azt"),N:w("c"),O:w("F<c>"),q:w("f5"),y:w("A"),z:w("@"),S:w("t"),_:w("UB?"),H:w("~")}})();(function constants(){var w=a.makeConstList
C.qh=new A.C(1,0.3607843137254902,0.11372549019607843,0.16862745098039217,B.p)
C.aEX=new A.ar(C.qh,1,B.A,-1)
C.aM4=new D.m4("Assinatura Premium",W.il,null,B.o,null,null)
C.e8P=new A.D("Seu plano Premium j\xe1 est\xe1 ativo.",null,B.eP,null,null,null,null,null,null,null,null)
C.aNG=new A.cP(B.x,null,null,C.e8P,null)
C.efQ=new A.D("Este c\xf3digo PIX expirou",null,B.SQ,null,null,null,null,null,null,null,null)
C.aNJ=new A.cP(B.x,null,null,C.efQ,null)
C.e_x=new A.o(!0,null,null,"PlusJakartaSans",null,null,18,B.F,null,0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e53=new A.D("D\xfavidas frequentes",null,C.e_x,null,null,null,null,null,null,null,null)
C.aNV=new A.cP(B.x,null,null,C.e53,null)
C.ehw=new A.D("Ele n\xe3o recebe mais pagamento. Gere um c\xf3digo novo para continuar.",null,B.eP,B.K,null,null,null,null,null,null,null)
C.aO8=new A.cP(B.x,null,null,C.ehw,null)
C.ebA=new A.D("Pagamento confirmado!",null,B.SQ,null,null,null,null,null,null,null,null)
C.aOf=new A.cP(B.x,null,null,C.ebA,null)
C.e9B=new A.D("Use o c\xf3digo copia e cola abaixo para pagar.",null,B.eP,B.K,null,null,null,null,null,null,null)
C.aOh=new A.cP(B.x,null,null,C.e9B,null)
C.xi=new A.C(1,0.16862745098039217,0.06666666666666667,0.09411764705882353,B.p)
C.Xs=new A.C(1,0.788235294117647,0.0784313725490196,0.22745098039215686,B.p)
C.lP=new A.C(1,1,0.44313725490196076,0.5529411764705883,B.p)
C.b0y=new A.O(0,11,0,11)
C.b0E=new A.O(0,24,0,48)
C.b1h=new A.O(12,8,16,4)
C.b1C=new A.O(16,10,16,18)
C.xT=new A.O(16,20,16,32)
C.b4A=new D.UL(0,"aguardando")
C.Md=new D.UL(1,"confirmado")
C.CF=new D.UL(2,"expirado")
C.dXm=new A.o(!0,null,null,"PlusJakartaSans",null,null,22,B.F,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ebH=new A.D("Assinatura",null,C.dXm,null,null,null,null,null,null,null,null)
C.egH=new A.D("Gerencie seu plano e a renova\xe7\xe3o",null,P.lt,null,null,null,null,null,null,null,null)
C.c6Q=w([C.ebH,B.aK,C.egH],x.p)
C.aW7=new A.e8(B.C,B.d,B.e,B.n,null,B.i,null,0,C.c6Q,null)
C.b52=new A.aN(1,B.P,C.aW7,null)
C.MS=new A.ag(61327,"MaterialIcons",!1)
C.bn5=new A.a3(B.eL,22,null,null,null,null)
C.bmm=new A.ag(62537,"MaterialIcons",!1)
C.aRA=new A.C(1,0.8784313725490196,0.6352941176470588,0.23529411764705882,B.p)
C.bn7=new A.a3(C.bmm,64,C.aRA,null,null,null)
C.bny=new A.a3(W.il,26,C.lP,null,null,null)
C.boM=new A.a3(U.a0W,16,null,null,null,null)
C.bpG=new A.a3(Q.du,14,B.o,null,null,null)
C.br_=new A.a3(Ag.a1g,18,C.lP,null,null,null)
C.brq=new A.a3(B.e0,18,C.lP,null,null,null)
C.brv=new A.a3(B.jy,16,C.lP,null,null,null)
C.bsG=new A.a3(B.eb,16,B.a0,null,null,null)
C.btl=new A.a3(A9.uL,36,B.o,null,null,null)
C.btw=new A.a3(B.dw,32,B.o,null,null,null)
C.btN=new A.a3(A0.oP,20,B.an,null,null,null)
C.bve=new A.a3(B.da,64,B.ap,null,null,null)
C.dqy=new A.V("Para quem \xe9 Estudos Jur\xeddicos?","Estudos Jur\xeddicos \xe9 feito para estudantes de Direito, concurseiros e advogados que precisam de agilidade no dia a dia jur\xeddico. Consulte qualquer lei atualizada em segundos, tire d\xfavidas com IA jur\xeddica 24h, gere resumos autom\xe1ticos, ou\xe7a leis inteiras narradas, estude com flashcards e mapas mentais, acompanhe novidades legislativas em tempo real e leve toda a biblioteca no bolso, na faculdade, no trabalho, no f\xf3rum ou revisando para a pr\xf3xima prova.")
C.dto=new A.V("Posso cancelar quando quiser?","Nos planos mensal e anual, sim. O cancelamento \xe9 feito direto na sua conta, sem burocracia, e voc\xea mant\xe9m o acesso Premium at\xe9 o fim do per\xedodo pago. O vital\xedcio \xe9 pagamento \xfanico, sem renova\xe7\xe3o para cancelar.")
C.dtP=new A.V("O pagamento \xe9 seguro?","O pagamento \xe9 processado pelo Asaas, por PIX ou cart\xe3o, com criptografia SSL. Os dados do cart\xe3o v\xe3o s\xf3 para essa cobran\xe7a e n\xe3o ficam salvos no aplicativo.")
C.drh=new A.V("Funciona em v\xe1rios dispositivos?","Sim. Sua assinatura sincroniza no App, no Desktop e na Web, estude onde e quando quiser, do mesmo jeito.")
C.bX1=w([C.dqy,C.dto,C.dtP,C.drh],x.L)
C.dwK=new A.aH(B.fN,"IA Jur\xeddica Ilimitada","Tire d\xfavidas 24/7 sem limite di\xe1rio.")
C.dwT=new A.aH(B.qM,"Desktop, Web e Mobile","Tudo sincronizado + 20 recursos exclusivos.")
C.dya=new A.aH(B.l_,"Quest\xf5es OAB","Corre\xe7\xe3o detalhada por IA em segundos.")
C.dxN=new A.aH(Am.uF,"Narra\xe7\xe3o de Leis","Voz humana para ouvir leis inteiras.")
C.dyA=new A.aH(B.f_,"Radar Legislativo","Alertas de PLs e decis\xf5es em tempo real.")
C.dwa=new A.aH(B.qL,"Biblioteca Premium","Ebooks e materiais completos liberados.")
C.dyw=new A.aH(B.eb,"Sem an\xfancios","Zero interrup\xe7\xf5es durante o estudo.")
C.dwm=new A.aH(B.dw,"Suporte priorit\xe1rio","Atendimento r\xe1pido pela equipe Estudos Jur\xeddicos.")
C.c22=w([C.dwK,C.dwT,C.dya,C.dxN,C.dyA,C.dwa,C.dyw,C.dwm],A.H("r<+(ag,c,c)>"))
C.duf=new A.V("beneficios","Benef\xedcios")
C.dpL=new A.V("historico","Hist\xf3rico")
C.duS=new A.V("pagamento","Pagamento")
C.c2p=w([C.duf,C.dpL,C.duS],x.L)
C.dmX=new D.Wy("mensal","Mensal","R$ 29,90","/m\xeas","Cobrado mensalmente",null)
C.dmY=new D.Wy("anual","Anual","R$ 99,90","/ano","Equivalente a R$ 8,33/m\xeas, cobrado anualmente","-72%")
C.dmZ=new D.Wy("vitalicio","Vital\xedcio","R$ 149,90","","Pagamento \xfanico, sem renova\xe7\xe3o","SEM RENOVA\xc7\xc3O")
C.c7m=w([C.dmX,C.dmY,C.dmZ],A.H("r<Wy>"))
C.cnR=w(["creditCardExpirationDate"],x.s)
C.cnS=w(["creditCardName"],x.s)
C.cnT=w(["creditCardNumber"],x.s)
C.cnU=w(["creditCardSecurityCode"],x.s)
C.ds3=new A.V(B.c7,"Vade Mecum completo, todas as leis em vigor, sempre atualizadas")
C.dse=new A.V(B.fc,"Horus 24h no WhatsApp, assistente jur\xeddico com todas as fun\xe7\xf5es")
C.dsy=new A.V(B.fN,"IA jur\xeddica ilimitada, tire d\xfavidas, gere pe\xe7as e estude sem parar")
C.duo=new A.V(B.qL,"Biblioteca profissional com +200 livros e ebooks jur\xeddicos")
C.dvU=new A.V(B.db,"Narra\xe7\xe3o nativa, ou\xe7a leis inteiras com voz humana")
C.dr2=new A.V(B.bX,"Resumos autom\xe1ticos por IA de leis, artigos e livros")
C.dsw=new A.V(B.dw,"Fun\xe7\xf5es do artigo, explicar, mapa mental, flashcards e mais")
C.dsz=new A.V(B.qM,"Acesso completo no Desktop, Web e App sincronizados")
C.drE=new A.V(B.eb,"Radar Legislativo em tempo real, nenhuma novidade escapa")
C.dtY=new A.V(B.ij,"Uso profissional liberado, advogados, servidores e concurseiros")
C.dvB=new A.V(At.yb,"Sem an\xfancios, suporte priorit\xe1rio e atualiza\xe7\xf5es antecipadas")
C.crI=w([C.ds3,C.dse,C.dsy,C.duo,C.dvU,C.dr2,C.dsw,C.dsz,C.drE,C.dtY,C.dvB],A.H("r<+(ag,c)>"))
C.dur=new A.V("Como cancelo minha assinatura?","Em Cancelar renova\xe7\xe3o, no cart\xe3o do plano ou na aba Pagamento, voc\xea cancela a qualquer momento. Nenhuma cobran\xe7a nova \xe9 gerada e voc\xea mant\xe9m acesso Premium at\xe9 o fim do per\xedodo pago.")
C.dqa=new A.V("Vou perder minhas anota\xe7\xf5es se cancelar?","N\xe3o. Anota\xe7\xf5es, grifos e hist\xf3rico ficam salvos permanentemente na sua conta.")
C.duF=new A.V("Quando a pr\xf3xima cobran\xe7a acontece?","Na data de renova\xe7\xe3o exibida acima.")
C.cFl=w([C.dur,C.dqa,C.duF],x.L)
C.ad7=w(["telephoneNumber"],x.s)
C.cNB=w(["IA Jur\xeddica ilimitada 24/7","Quest\xf5es OAB com corre\xe7\xe3o por IA","Narra\xe7\xe3o humana de leis inteiras","Radar Legislativo em tempo real","Biblioteca completa de ebooks","+20 recursos Premium exclusivos"],x.s)
C.d4s={mensal:0,anual:1,vitalicio:2}
C.aja=new A.a_(C.d4s,[29.9,99.9,149.9],A.H("a_<c,S>"))
C.e72=new A.D("Nenhum registro anterior.",null,B.bK,null,null,null,null,null,null,null,null)
C.aO3=new A.cP(B.x,null,null,C.e72,null)
C.dam=new A.B(T.m0,C.aO3,null)
C.e8n=new A.D("Carregando\u2026",null,B.bK,null,null,null,null,null,null,null,null)
C.aNL=new A.cP(B.x,null,null,C.e8n,null)
C.db7=new A.B(T.m0,C.aNL,null)
C.ejp=new A.D("Escolha o plano ideal e aprove sem barreiras.",null,B.eP,B.K,null,null,null,null,null,null,null)
C.db8=new A.B(B.cn,C.ejp,null)
C.dbL=new A.B(B.cn,As.Nz,null)
C.av0=new A.o(!0,null,null,"PlusJakartaSans",null,null,14,B.F,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ef1=new A.D("PERGUNTAS FREQUENTES",null,C.av0,null,null,null,null,null,null,null,null)
C.c4T=w([Au.a23,B.Q,C.ef1],x.p)
C.dDg=new A.aV(B.G,B.d,B.e,B.j,null,B.i,null,0,C.c4T,null)
C.dbT=new A.B(Ab.Cn,C.dDg,null)
C.e81=new A.D("TUDO QUE VOC\xca DESBLOQUEIA",null,C.av0,null,null,null,null,null,null,null,null)
C.c9k=w([I.a2q,B.Q,C.e81],x.p)
C.dCL=new A.aV(B.G,B.d,B.e,B.j,null,B.i,null,0,C.c9k,null)
C.e8W=new A.D("Processando\u2026",null,null,null,null,null,null,null,null,null,null)
C.cDM=w([B.kk,B.Q,C.e8W],x.p)
C.dCN=new A.aV(B.G,B.ak,B.e,B.j,null,B.i,null,0,C.cDM,null)
C.e5A=new A.D("Processando...",null,null,null,null,null,null,null,null,null,null)
C.bY9=w([B.kk,B.Q,C.e5A],x.p)
C.dCT=new A.aV(B.G,B.ak,B.e,B.j,null,B.i,null,0,C.bY9,null)
C.e6c=new A.D("Gerando PIX...",null,null,null,null,null,null,null,null,null,null)
C.ce1=w([B.kk,B.Q,C.e6c],x.p)
C.dD1=new A.aV(B.G,B.ak,B.e,B.j,null,B.i,null,0,C.ce1,null)
C.bs0=new A.a3(B.qG,14,B.a0,null,null,null)
C.ei4=new A.D("Criptografia SSL, processado por Asaas",null,B.bt,B.K,null,null,null,null,null,null,null)
C.b7r=new A.bQ(1,B.am,C.ei4,null)
C.cvZ=w([C.bs0,B.aQ,C.b7r],x.p)
C.dD5=new A.aV(B.G,B.ak,B.e,B.j,null,B.i,null,0,C.cvZ,null)
C.Sd=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,18,B.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.boh=new A.a3(B.ij,12,B.o,null,null,null)
C.dUG=new A.o(!0,B.a0,null,null,null,null,11,B.F,null,1.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ehO=new A.D("USO PROFISSIONAL",null,C.dUG,null,null,null,null,null,null,null,null)
C.ctG=w([C.boh,B.aQ,C.ehO],x.p)
C.dDu=new A.aV(B.G,B.d,B.J,B.j,null,B.i,null,0,C.ctG,null)
C.ehX=new A.D("4.9 \xb7 Nota m\xe1xima na Play Store",null,B.bt,null,null,null,null,null,null,null,null)
C.cdT=w([G.qV,G.qV,G.qV,G.qV,G.qV,B.Q,C.ehX],x.p)
C.dDO=new A.aV(B.G,B.ak,B.e,B.j,null,B.i,null,0,C.cdT,null)
C.dJh=new A.ac(12,12,Af.B7,null)
C.eed=new A.D("Aguardando confirma\xe7\xe3o do pagamento...",null,B.bt,null,null,null,null,null,null,null,null)
C.c7J=w([C.dJh,B.Q,C.eed],x.p)
C.dDQ=new A.aV(B.G,B.ak,B.e,B.j,null,B.i,null,0,C.c7J,null)
C.d34={OVERDUE:0,EXPIRED:1,CANCELLED:2,CANCELED:3,DELETED:4,REFUNDED:5,CHARGEBACK_REQUESTED:6,CHARGEBACK_DISPUTE:7}
C.dGD=new A.c9(C.d34,8,A.H("c9<c>"))
C.bkN=new A.ag(58614,"MaterialIcons",!1)
C.bs7=new A.a3(C.bkN,96,B.B,null,null,null)
C.dJq=new A.ac(208,208,C.bs7,null)
C.aOS=new A.ht(2,null,null,null,null,B.eG,null,null,null,null)
C.dJU=new A.ac(18,18,C.aOS,null)
C.bsR=new A.a3(C.MS,16,null,null,null,null)
C.dLP=new K.Ip("Cart\xe3o",C.bsR,null)
C.bmW=new A.ag(984645,"MaterialIcons",!1)
C.buV=new A.a3(C.bmW,16,null,null,null,null)
C.dLQ=new K.Ip("PIX",C.buV,null)
C.asI=new D.ya(null,null)
C.dNi=new A.YL(2,"characters")
C.dPy=new A.o(!0,null,null,"PlusJakartaSans",null,null,30,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dRz=new A.o(!0,B.dE,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dRP=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,24,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.atE=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,14,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dTJ=new A.o(!0,null,null,"monospace",null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dTU=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,21,B.F,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dUS=new A.o(!0,null,null,"PlusJakartaSans",null,null,14,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dZ1=new A.o(!0,B.a0,null,null,null,null,11,null,null,0.6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.dZL=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,40,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e0z=new A.o(!0,B.f,null,null,null,null,10,B.F,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e0E=new A.o(!0,B.o,null,"PlusJakartaSans",null,null,15,B.I,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.SX=new A.o(!0,null,null,"PlusJakartaSans",null,null,18,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e5j=new A.D("Parcelas",null,B.bt,null,null,null,null,null,null,null,null)
C.e5m=new A.D("Falha na cobran\xe7a",null,A5.fU,null,null,null,null,null,null,null,null)
C.e5u=new A.D("Suas anota\xe7\xf5es, grifos, favoritos e hist\xf3rico ficam salvos permanentemente na sua conta, mesmo ap\xf3s o cancelamento.",null,A_.ST,null,null,null,null,null,null,null,null)
C.e0K=new A.o(!0,B.a0,null,null,null,null,13,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e62=new A.D("Sua jornada no Estudos Jur\xeddicos",null,C.e0K,null,null,null,null,null,null,null,null)
C.e6U=new A.D("Cancelar a renova\xe7\xe3o?",null,U.Se,null,null,null,null,null,null,null,null)
C.e79=new A.D("Sim, cancelar renova\xe7\xe3o",null,null,null,null,null,null,null,null,null,null)
C.e7e=new A.D("J\xe1 paguei, conferir agora",null,null,null,null,null,null,null,null,null,null)
C.avu=new A.D("Ver planos",null,null,null,null,null,null,null,null,null,null)
C.e8_=new A.D("Suporte",null,null,null,null,null,null,null,null,null,null)
C.e82=new A.D("dias evoluindo com Premium",null,P.lt,null,null,null,null,null,null,null,null)
C.e8i=new A.D("Depois do per\xedodo pago, voc\xea perde:",null,B.iy,null,null,null,null,null,null,null,null)
C.dZo=new A.o(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.e8H=new A.D("Ao cancelar a renova\xe7\xe3o, nenhuma cobran\xe7a nova ser\xe1 gerada. Seu Premium continua at\xe9 o fim do per\xedodo j\xe1 pago e depois volta ao plano gratuito.",null,C.dZo,null,null,null,null,null,null,null,null)
C.eau=new A.D("Continuar com Premium",null,null,null,null,null,null,null,null,null,null)
C.ebc=new A.D("Nenhuma cobran\xe7a nova ser\xe1 gerada. Voc\xea mant\xe9m o Premium at\xe9 o fim do per\xedodo j\xe1 pago e depois volta ao plano gratuito.",null,I.Hb,null,null,null,null,null,null,null,null)
C.ec1=new A.D("Voltar ao app",null,null,null,null,null,null,null,null,null,null)
C.edC=new A.D("Alterar forma de pagamento",null,null,null,null,null,null,null,null,null,null)
C.efM=new A.D("Ainda quero cancelar a renova\xe7\xe3o",null,null,null,null,null,null,null,null,null,null)
C.avG=new A.D("CEP",null,B.bt,null,null,null,null,null,null,null,null)
C.dVa=new A.o(!0,B.f,null,"PlusJakartaSans",null,null,26,B.I,null,-0.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ehT=new A.D("ESTUDE SEM LIMITES",null,C.dVa,null,null,null,null,null,null,null,null)
C.dXl=new A.o(!0,null,null,"PlusJakartaSans",null,null,22,B.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.eim=new A.D("Voc\xea agora tem Estudos Jur\xeddicos Premium.",null,C.dXl,B.K,null,null,null,null,null,null,null)
C.ejq=new A.D("Come\xe7ar a estudar",null,null,null,null,null,null,null,null,null,null)
C.f4S=new A.F("suporte-assinatura",x.O)
C.f9J=new D.aEQ(null)
C.faz=new D.Qz(Aj.oM,"Teste de 3 dias",null)
C.bki=new A.ag(57470,"MaterialIcons",!1)
C.faA=new D.Qz(C.bki,"Vital\xedcio",null)
C.faB=new D.Qz(B.dw,"Concedido",null)
C.ay0=new D.aP6(null)})()};
(a=>{a["i3hLKfDaK0ylQh5JI9WzjmF4oaE="]=a.current})($__dart_deferred_initializers__);