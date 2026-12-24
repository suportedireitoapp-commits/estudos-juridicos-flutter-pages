((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,AC,N,A9,Aa,T,U,O,AD,AE,E,AF,AG,Ab,AH,AI,AJ,AK,Ac,Ad,AL,AM,X,AN,AO,Ae,AP,AQ,AR,H,AS,K,Af,A3,Ag,AT,AU,AV,AW,AX,V,Ah,P,Ai,Aj,Ak,AY,Al,AZ,B_,B0,B1,B2,D={
dO4(d){var w,v,u,t,s,r,q,p,o=new D.b7P(),n=d.h(0,"titulo")
n=C.b.q(B.n(n==null?"":n))
w=d.h(0,"ideia_central")
w=C.b.q(B.n(w==null?"":w))
v=d.h(0,"complemento")
v=C.b.q(B.n(v==null?"":v))
u=o.$1(d.h(0,"explicacao"))
t=o.$1(d.h(0,"exemplo"))
s=B.a([],x.s)
r=x.g.a(d.h(0,"pegadinhas"))
r=J.aj(r==null?C.d6:r)
while(r.t()){q=r.gC(r)
if(C.b.q(B.n(q)).length!==0)s.push(C.b.q(B.n(q)))}r=d.h(0,"imagem_url")
if(r==null)r=d.h(0,"imagem")
r=B.rm(B.n(r==null?"":r))
p=d.h(0,"audio_url")
if(p==null)p=d.h(0,"audio")
B.rm(B.n(p==null?"":p))
return new D.HA(n,w,v,u,t,s,r)},
b7Q(d){var w,v,u,t,s
if(!x.f.b(d))return null
w=J.P(d)
v=D.Ab(w.h(d,"colunas"))
u=B.a([],x.E)
t=x.g.a(w.h(d,"linhas"))
t=J.aj(t==null?C.d6:t)
while(t.t())u.push(D.Ab(t.gC(t)))
t=x.bL
s=B.G(new B.R(u,new D.b7R(v),t),t.i("K.E"))
if(v.length===0||s.length===0)return null
w=w.h(d,"titulo")
return new D.bK2(C.b.q(B.n(w==null?"":w)),v,s)},
Ab(d){var w,v,u=B.a([],x.s)
x.g.a(d)
w=J.aj(d==null?C.d6:d)
while(w.t()){v=w.gC(w)
if(C.b.q(B.n(v)).length!==0)u.push(C.b.q(B.n(v)))}return u},
ebq(d){var w=C.b.cI(C.b.cI(C.b.q(d),B.V("^exemplo\\s+(inventado|ficticio|fict\xedcio)\\s*:?\\s*",!1,!1,!1,!1),""),B.V("^exemplo\\s*:\\s*",!1,!1,!1,!1),"")
return C.b.q(w.length!==0?w[0].toUpperCase()+C.b.aC(w,1):w)},
TU(d,e){var w,v=C.b.q(d)
v=B.a7(v.toLowerCase(),"artigo","")
v=B.a7(v,"art.","")
v=B.a7(v,"\xba","")
w=C.b.q(B.a7(v,"\xb0",""))
v=B.V("\\s+",!0,!1,!1,!1)
w=B.a7(w,v,"")
if(w.length===0)return""
if(e&&!C.b.O(w,"adct-"))return"adct-"+w
return w},
eJA(d,e){var w
if(C.b.q(d).toLowerCase()!=="cpc")return null
switch(D.TU(e,!1)){case"1":w=A.d0x
break
case"2":w=A.cZK
break
case"3":w=A.d0E
break
case"4":w=A.d0C
break
case"5":w=A.d0q
break
case"6":w=A.d0w
break
case"7":w=A.d0D
break
case"8":w=A.d0H
break
case"9":w=A.d0A
break
case"10":w=A.d0j
break
case"11":w=A.d0z
break
case"12":w=A.d0y
break
case"13":w=A.d0o
break
case"14":w=A.d0v
break
case"15":w=A.d0n
break
case"16":w=A.d0h
break
case"17":w=A.d0k
break
case"18":w=A.d0m
break
case"19":w=A.d0F
break
case"20":w=A.d0t
break
case"21":w=A.d0s
break
case"22":w=A.d0p
break
case"23":w=A.d0i
break
case"24":w=A.d0G
break
case"25":w=A.d0r
break
case"26":w=A.d0l
break
case"27":w=A.d0u
break
case"28":w=A.d0B
break
default:w=null
break}if(w==null)return null
return D.dO4(B.bT(w,x.N,x.z))},
dTC(d,e,f){var w=0,v=B.l(x.T),u,t,s,r,q,p
var $async$dTC=B.h(function(g,h){if(g===1)return B.i(h,v)
for(;;)switch(w){case 0:q=C.b.q(f).toLowerCase()
p=D.eJA(q,d)
if(p!=null){u=p
w=1
break}t=D.TU(d,e)
if(q.length===0||t.length===0){u=null
w=1
break}s=q+"|"+t
r=$.dS6.h(0,s)
if(r!=null){u=r
w=1
break}u=$.e6N.bo(0,s,new D.dDG(q,t,s))
w=1
break
case 1:return B.j(u,v)}})
return B.k($async$dTC,v)},
apK(d,e){return D.eBM(d,e)},
eBM(d,e){var w=0,v=B.l(x.T),u,t=2,s=[],r,q,p,o,n,m,l,k,j
var $async$apK=B.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:t=4
m=$.b1().b
m===$&&B.f()
l=m.gaN().e.a
if((l==null?null:l.r)==null){u=null
w=1
break}w=7
return B.b(m.a0("artigo_estudo_conteudo").je(0).aa("lei_slug",d).aa("artigo_numero",e).aa("ativo",!0).f_().aL(0,C.fB),$async$apK)
case 7:r=g
if(r==null){u=null
w=1
break}q=B.bT(r,x.N,x.z)
p=D.dO4(q)
if(!p.gaW2()){u=null
w=1
break}$.dS6.m(0,d+"|"+e,p)
w=8
return B.b(A0.N9("artigo_estudo_conteudo/"+d+"/"+e,q),$async$apK)
case 8:u=p
w=1
break
t=2
w=6
break
case 4:t=3
j=s.pop()
o=B.a2(j)
n=B.am(j)
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$apK,v)},
eHQ(d,e){var w=C.b.q(d).toLowerCase(),v=D.TU(e,!1),u=w==="cp"
if(u&&v==="1")return B.rm(y.B)
if(u&&v==="2")return B.rm(y.f)
if(A.dM4.k(0,w)){u=B.V("^[0-9]+(?:-[a-z]+)*$",!0,!1,!1,!1)
u=u.b.test(v)}else u=!1
if(u)return B.rm("mapas/"+w+"/personagem-"+w+"-art-"+v+".jpg")
return""},
HA:function HA(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
b7P:function b7P(){},
b7S:function b7S(){},
b7T:function b7T(){},
b7R:function b7R(d){this.a=d},
dDG:function dDG(d,e,f){this.a=d
this.b=e
this.c=f},
atK:function atK(d,e,f,g,h,i,j,k){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.a=k},
a4T:function a4T(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aLX:function aLX(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aK1:function aK1(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aKe:function aKe(d,e,f,g,h,i,j,k,l){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.a=l},
aOv:function aOv(d,e,f){this.c=d
this.d=e
this.a=f},
csw:function csw(d){this.a=d},
eMa(d){var w
A:{if(1===d){w=y.B
break A}if(2===d){w=y.f
break A}if(d>=3&&d<=20){w="mapas/cp/personagem-cp-art-"+d+".jpg"
break A}w=""
break A}return w.length===0?"":B.rm(w)},
OC:function OC(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
bjB:function bjB(d,e){this.a=d
this.b=e},
eHR(d){var w
switch(d){case 1:w=y.B
break
case 2:w=y.f
break
default:w="mapas/cp/personagem-cp-art-"+d+".jpg"
break}return B.rm(w)},
O9(d,e,f,g,h,i,j,k,l,m,n,o,p,q){return new D.avZ(k,f,q,m,l,e,n,h,j,i,o,p,d,g,null)},
hx:function hx(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.f=h
_.r=i
_.w=j
_.x=k},
bK2:function bK2(d,e,f){this.a=d
this.b=e
this.c=f},
aeB:function aeB(d,e){this.c=d
this.a=e},
bU6:function bU6(){},
avZ:function avZ(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.at=o
_.ax=p
_.ay=q
_.a=r},
bf4:function bf4(){},
bf5:function bf5(d){this.a=d},
bf2:function bf2(){},
bf3:function bf3(d){this.a=d},
aK6:function aK6(d){this.a=d},
aSy:function aSy(d){this.a=d},
bRY(d){var w
switch(d.a){case 0:w="Termo-chave"
break
case 1:w="Regra"
break
case 2:w="Condi\xe7\xe3o"
break
case 3:w="Exce\xe7\xe3o"
break
case 4:w="Efeito"
break
case 5:w="Alcance"
break
default:w=null}return w},
ewI(d){var w="rosa"
switch(d.a){case 0:w="amarelo"
break
case 1:w="verde"
break
case 2:w="azul"
break
case 3:break
case 4:w="laranja"
break
case 5:break
default:w=null}return w},
adK(d){var w
switch(d.a){case 0:w=C.bq
break
case 1:w=BY.qe
break
case 2:w=C.jz
break
case 3:w=C.tK
break
case 4:w=AD.L1
break
case 5:w=C.tK
break
default:w=null}return w},
dPg(d){var w
switch(d.a){case 0:w="Essencial"
break
case 1:w="Alta"
break
default:w=null}return w},
ebP(d){var w=B.V("\\d+",!0,!1,!1,!1).bp(d),v=w==null?null:w.b[0]
v=B.b9(v==null?"":v,null)
return v==null?0:v},
eda(d,e){var w=D.ebP(e),v=C.b.q(d).toUpperCase()
if(v==="CPC")return w>=1&&w<=1072&&w!==945
return A.dKQ.k(0,v)&&w>=1},
eGQ(d){var w
A:{if("termo-chave"===d){w=A.cs
break A}if("condi\xe7\xe3o"===d||"condicao"===d){w=A.cj
break A}if("exce\xe7\xe3o"===d||"excecao"===d){w=A.eK
break A}if("efeito"===d){w=A.lG
break A}if("alcance"===d){w=A.eo
break A}w=A.c4
break A}return w},
e6F(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=B.H(x.N,x.d0)
for(w=new B.bw(e,B.N(e).i("bw<1,2>")).gS(0),v=x.cx,u=v.i("K.E"),t=x.f,s=x.n,r=x.j;w.t();){q=w.d
p=q.b
if(!r.b(p))continue
o=q.a
n=B.a([],s)
for(m=J.aj(p);m.t();){l=m.gC(m)
if(t.b(l)){k=J.P(l)
j=k.h(l,"termo")
j=B.n(j==null?"":j)
i=k.h(l,"tipo")
i=D.eGQ(B.n(i==null?"":i))
h=B.n(k.h(l,"importancia"))==="essencial"?A.at:A.bF
k=k.h(l,"anotacao")
n.push(new D.bd(j,i,h,B.n(k==null?"":k)))}}n=B.G(new B.R(n,new D.dwf(),v),u)
g.m(0,o,n)}if(g.a!==0)$.dSY.m(0,d,g)},
aqp(a6){var w=0,v=B.l(x.H),u=1,t=[],s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5
var $async$aqp=B.h(function(a7,a8){if(a7===1){t.push(a8)
w=u}for(;;)switch(w){case 0:a4=a6.length===0?A.cry:B.a([C.b.q(a6).toLowerCase()],x.s)
j=a4.length,i=x.cg,h=x.j,g=x.N,f=x.z,e=x.f,d=0
case 2:if(!(d<a4.length)){w=4
break}r=a4[d]
if(J.aq(r)===0||$.dSY.V(0,r)){w=3
break}if(!$.e7O.E(0,r)){w=3
break}u=6
w=9
return B.b(A0.Na("artigo_estudo_conteudo/grifo/"+B.n(r)),$async$aqp)
case 9:q=a8
if(e.b(q))D.e6F(r,B.bT(q,g,f))
a0=$.b1().b
a0===$&&B.f()
a1=a0.gaN().e.a
if((a1==null?null:a1.r)==null){s=[3]
w=7
break}w=10
return B.b(a0.a0("artigo_estudo_conteudo").aD(0,"artigo_numero, grifo_pronto").aa("lei_slug",r).aa("ativo",!0).bD(5000).aL(0,C.bj),$async$aqp)
case 10:p=a8
o=B.H(g,f)
for(a0=J.dt(p,i),a1=B.N(a0),a0=new B.b0(a0,a0.gD(a0),a1.i("b0<aU.E>")),a1=a1.i("aU.E");a0.t();){a2=a0.d
n=a2==null?a1.a(a2):a2
m=J.w(n,"grifo_pronto")
if(h.b(m)&&J.ch(m))J.bm(o,B.n(J.w(n,"artigo_numero")),m)}w=o.a!==0?11:12
break
case 11:D.e6F(r,o)
w=13
return B.b(A0.N9("artigo_estudo_conteudo/grifo/"+B.n(r),o),$async$aqp)
case 13:case 12:s.push(8)
w=7
break
case 6:u=5
a5=t.pop()
l=B.a2(a5)
k=B.am(a5)
s.push(8)
w=7
break
case 5:s=[1]
case 7:u=1
$.e7O.H(0,r)
w=s.pop()
break
case 8:case 3:a4.length===j||(0,B.I)(a4),++d
w=2
break
case 4:return B.j(null,v)
case 1:return B.i(t.at(-1),v)}})
return B.k($async$aqp,v)},
eNh(d,e){var w,v,u,t,s
if(!D.eda(d,e))return A.Fl
w=D.ebP(e)
v=C.b.q(d).toLowerCase()
u=$.dSY.h(0,v)
if(u==null)t=null
else{s=C.b.q(e)
s=B.a7(s.toLowerCase(),"art.","")
s=B.a7(s,"\xba","")
t=u.h(0,B.a7(s," ",""))}if(t!=null)return t
switch(v){case"cp":u=A.cYJ.h(0,w)
if(u==null)u=A.Fl
break
case"cpc":u=A.cUl.h(0,w)
if(u==null)u=A.Fl
break
default:u=A.Fl
break}return u},
ePi(d,e,a0,a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=D.eNh(a0,e),f=J.P(g)
if(f.gae(g))return A.acd
w=S.U0(a1,d)
v=x.s
u=B.a([],v)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.I)(w),++s)u.push(D.a3I(w[s].a))
r=B.a([],x.x)
for(f=f.gS(g);f.t();){t=f.gC(f)
q=t.a
p=q.length
o=t.b
n=t.d
m=t.c
l=0
k=!1
j=0
for(;;){if(!(j<u.length&&!k))break
for(i=0;;){h=C.b.iB(u[j],q,i)
if(h<0)break
if(l===0){r.push(new D.I3(t,new D.kh(j,h,h+p,D.ewI(o),q,"pronto",n,B.a([D.bRY(o),D.dPg(m)],v))))
k=!0
break}++l
i=h+p}++j}}return r},
aYM(d,e){var w=null,v=e.j(0.16),u=B.r(999),t=B.ah(e.j(0.55),1)
return B.t(w,B.d(d,w,w,w,w,w,B.af(w,w,e,w,w,w,w,w,w,w,w,11.5,w,w,C.K,w,1.1,!0,w,w,w,w,w,w,w,w),w,w,w),C.h,w,w,new B.u(v,w,t,u,w,w,C.k),w,w,w,w,A.MG,w,w,w)},
e9u(d,e){var w=null
return B.dk(A.aWR,w,new D.dBP(e.a),w,d,!0,!0,!0,A.dHy,w,w,!1,!1,x.H)},
FC:function FC(d,e){this.a=d
this.b=e},
ax9:function ax9(d,e){this.a=d
this.b=e},
bd:function bd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
I3:function I3(d,e){this.a=d
this.b=e},
dwf:function dwf(){},
axi:function axi(d,e,f){this.c=d
this.d=e
this.a=f},
axT:function axT(d,e,f){this.c=d
this.d=e
this.a=f},
bl6:function bl6(d,e){this.a=d
this.b=e},
dBP:function dBP(d){this.a=d},
dBO:function dBO(d){this.a=d},
qk:function qk(d,e,f){this.c=d
this.d=e
this.a=f},
bcs:function bcs(){},
Yq:function Yq(d,e){this.c=d
this.a=e},
aPC:function aPC(d,e){var _=this
_.d=$
_.cj$=d
_.au$=e
_.c=_.a=null},
cve:function cve(d){this.a=d},
apd:function apd(){},
e5n(d,e,f,g,h,i,j,k){return new D.aMV(f,j,k,i,g,h,d,null)},
e4R(d,e,f){return new D.afo(d,f,e,null)},
atN:function atN(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aLW:function aLW(d,e,f){this.c=d
this.d=e
this.a=f},
aHk:function aHk(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.f=f
_.r=g
_.w=h
_.a=i},
agM:function agM(d,e,f){this.c=d
this.d=e
this.a=f},
aKd:function aKd(d,e,f){this.c=d
this.d=e
this.a=f},
aMV:function aMV(d,e,f,g,h,i,j,k){var _=this
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.a=k},
aJk:function aJk(d,e,f){this.c=d
this.d=e
this.a=f},
aHY:function aHY(d,e,f){this.c=d
this.d=e
this.a=f},
afi:function afi(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
ahE:function ahE(d,e){this.c=d
this.a=e},
cf0:function cf0(d){this.a=d},
afo:function afo(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aK2:function aK2(d,e){this.c=d
this.a=e},
c35:function c35(){},
RS(d,e,f,g,h,i,j,k,l){return new D.aHZ(g,h,l,j,f,k,i,e,d,null)},
lk(d,e,f,g,h){return new D.aHl(e,f,d,h,g,null)},
atL:function atL(d,e,f){this.c=d
this.d=e
this.a=f},
atM:function atM(d,e,f){this.c=d
this.d=e
this.a=f},
lm:function lm(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
aLZ:function aLZ(d,e){this.c=d
this.a=e},
agO:function agO(d,e){this.c=d
this.a=e},
aKg:function aKg(d,e){this.c=d
this.a=e},
an8:function an8(d,e){this.c=d
this.a=e},
aJm:function aJm(d,e){this.c=d
this.a=e},
aOx:function aOx(d,e){this.c=d
this.a=e},
aLY:function aLY(d,e){this.c=d
this.a=e},
afp:function afp(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
agN:function agN(d,e){this.c=d
this.a=e},
aKf:function aKf(d,e){this.c=d
this.a=e},
aOw:function aOw(d,e){this.c=d
this.a=e},
an7:function an7(d,e){this.c=d
this.a=e},
aJl:function aJl(d,e){this.c=d
this.a=e},
aHZ:function aHZ(d,e,f,g,h,i,j,k,l,m){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.a=m},
bZk:function bZk(d){this.a=d},
ai9:function ai9(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
aWb:function aWb(d){this.a=d},
Lm:function Lm(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h},
Sy:function Sy(d,e){this.c=d
this.a=e},
cf7:function cf7(d){this.a=d},
aHl:function aHl(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i},
agD:function agD(d,e){this.c=d
this.a=e},
c36:function c36(){},
a_n:function a_n(d,e){this.a=d
this.b=e},
Rb:function Rb(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aUE:function aUE(d){var _=this
_.d=d
_.e=$
_.c=_.a=null},
dn1:function dn1(d){this.a=d},
dn2:function dn2(){},
dn0:function dn0(d,e){this.a=d
this.b=e},
dn_:function dn_(d,e){this.a=d
this.b=e},
aRD:function aRD(d,e,f){this.c=d
this.d=e
this.a=f},
aRF:function aRF(d,e,f){this.c=d
this.d=e
this.a=f},
aRE:function aRE(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
cyC:function cyC(d){this.a=d},
aMM:function aMM(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
M3:function M3(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aeV:function aeV(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
a0n:function a0n(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
e9G(d){var w=new B.aa(B.a(d.split("\n"),x.s),new D.dCL(),x.cw).bE(0,new D.dCM())
return!w.gae(0)&&w.cH(0,new D.dCN())},
e_m(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"corNome"),m=B.n(n==null?"":n)
if(A.mp.V(0,m))w=m
else{n=A.Qv.gbV(A.Qv)
w=n.eM(n,new D.bhW(d),new D.bhX(d)).a}v=d.h(0,"tags")
u=B.a([],x.s)
t=new D.bhY(u)
if(x.j.b(v))for(n=J.aj(v);n.t();)t.$1(n.gC(n))
else if(v!=null)t.$1(v)
n=B.c8(d.h(0,"lineIndex"))
n=n==null?null:C.l.a8(n)
if(n==null)n=0
s=B.c8(d.h(0,"startOffset"))
s=s==null?null:C.l.a8(s)
if(s==null)s=0
r=B.c8(d.h(0,"endOffset"))
r=r==null?null:C.l.a8(r)
if(r==null)r=0
q=d.h(0,"text")
q=B.n(q==null?"":q)
p=d.h(0,"origem")
p=B.n(p==null?"manual":p)
o=d.h(0,"anotacao")
if(o==null)o=d.h(0,"annotation")
if(o==null)o=d.h(0,"note")
return new D.kh(n,s,r,w,q,p,B.n(o==null?"":o),u)},
eHh(d,e){return Bx.GJ(C.B.j(0.58),!0,"Fechar anota\xe7\xe3o do grifo",d,new D.dBU(e),new D.dBV(),C.kb,x.bm)},
dAb(d){var w,v,u,t,s,r,q,p=new B.et(""),o=B.a([],x.t)
for(w=d.length,v=!0,u=0;u<w;++u){t=d[u].toLowerCase()
s=A.cUy.h(0,t)
t=s==null?t:s
if(t.length===0)continue
r=B.V("[a-z0-9]",!0,!1,!1,!1)
if(!r.b.test(t)){if(!v){p.a+=" "
o.push(u)
v=!0}continue}p.a+=t
o.push(u)
v=!1}w=p.a
q=w.charCodeAt(0)==0?w:w
if(C.b.cL(q," ")){q=C.b.Z(q,0,q.length-1)
o.pop()}return new B.aQe(o,q)},
eFt(d,e){var w,v,u,t,s,r,q,p=B.a([],x.cK)
for(w=B.V("[a-z0-9]+",!0,!1,!1,!1).iu(0,d),w=new B.o0(w.a,w.b,w.c),v=x.a0;w.t();){u=w.d
t=(u==null?v.a(u):u).b
s=t[0]
s.toString
r=t.index
q=e[r]
p.push(new B.aQC(e[r+t[0].length-1]+1,q,s))}return p},
eN3(b0,b1,b2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8={},a9=S.U0(b0,b2)
if(a9.length===0||C.b.q(b1).length===0)return A.dGE
w=x.s
v=B.a([],w)
for(u=a9.length,t=0;t<a9.length;a9.length===u||(0,B.I)(a9),++t)v.push(D.a3I(a9[t].a))
s=D.dAb(b1).b
a8.a=null
for(u=J.aj(A.mp.gbW(A.mp));u.t();){r=u.gC(u)
q=B.V("\\b"+r+"\\b",!0,!1,!1,!1)
if(q.b.test(s)){a8.a=r
u=B.V("\\b(?:de|em|na cor|com a cor)?\\s*"+r+"\\b",!0,!1,!1,!1)
p=B.a7(s,u," ")
s=p
break}}u=C.b.cI(s,B.V("^(por favor )?(grifa|grifar|grife|marca|marcar|marque|destaca|destacar|destaque|sublinha|sublinhar) (o |a |esse |essa |este |esta )?(trecho |texto |parte )?(que diz |que fala )?",!0,!1,!1,!1),"")
r=B.V("\\s+",!0,!1,!1,!1)
s=C.b.q(B.a7(u,r," "))
if(s.length===0)return new D.Ef(A.lj,a8.a)
o=new D.dII(a8,v)
n=new D.dIG(v)
m=B.V("^(?:do|desde o|desde a) (?:inicio|comeco) ate (.+)$",!0,!1,!1,!1).bp(s)
if(m!=null){u=m.b[1]
u.toString
l=n.$1(C.b.q(u))
if(l!=null){w=l.a
return new D.Ef(o.$4(0,0,w[3],w[0]),a8.a)}}k=B.V("^de (.+?) ate (.+)$",!0,!1,!1,!1).bp(s)
if(k!=null){u=k.b
r=u[1]
r.toString
j=n.$1(C.b.q(r))
u=u[2]
u.toString
l=n.$1(C.b.q(u))
u=!1
if(j!=null)if(l!=null){u=l.a
r=u[3]
q=j.a
i=q[2]
if(r<=i)u=r===i&&u[0]>q[1]
else u=!0}if(u){w=j.a
v=w[2]
w=w[1]
u=l.a
return new D.Ef(o.$4(v,w,u[3],u[0]),a8.a)}}h=n.$1(s)
if(h!=null){w=h.a
return new D.Ef(o.$4(w[2],w[1],w[3],w[0]),a8.a)}u=x.bw
g=B.G(new B.R(B.a(s.split(" "),w),new D.dIH(),u),u.i("K.E"))
for(f=-1,e=0,d=0,a0=0,a1=0;a1<v.length;++a1){a2=D.dAb(v[a1])
a3=D.eFt(a2.b,a2.a)
for(w=a3.length,u=g.length,a4=0;a4<w;++a4)for(a5=0;a5<u;++a5){a6=0
for(;;){r=a4+a6
if(r<w){q=a5+a6
q=q<u&&a3[r].c===g[q]}else q=!1
if(!q)break;++a6}if(a6>a0){e=a3[a4].b
d=a3[r-1].a
a0=a6
f=a1}}}w=g.length
a7=w===0?0:a0/w
if(f>=0){v=!0
if(a0<3)if(!(a0>=2&&a7>=0.5))w=a0===1&&w===1&&C.c.gN(g).length>=5
else w=v
else w=v}else w=!1
if(w)return new D.Ef(o.$4(f,e,f,d),a8.a)
return new D.Ef(A.lj,a8.a)},
a3I(d){var w=A6.dVf(d,C.bP)
return new B.aa(w,new D.dMf(),B.a_(w).i("aa<1,c>")).hQ(0)},
e7s(d){var w,v,u,t,s=new B.et("")
for(w=new B.abL(d.toLowerCase());w.t();){v=w.d
if(v>=768&&v<=879)continue
u=B.f4(v)
t=A.cYt.h(0,u)
if(t==null)t=u
s.a+=t}w=s.a
t=B.V("\\s+",!0,!1,!1,!1)
return C.b.q(B.a7(w.charCodeAt(0)==0?w:w,t," "))},
eNQ(a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=D.e7s(a2),a0=d.length
if(a0===0)return A.PG
w=B.a([],x.D)
v=S.U0(a1,a3)
for(u=x.t,t=0;t<v.length;++t){s=D.a3I(v[t].a)
r=new B.et("")
q=B.a([],u)
p=B.a([],u)
for(o=new B.abL(s),n=0;o.t();n=l){m=B.f4(o.d)
l=n+m.length
k=C.b.q(m).length===0?" ":D.e7s(m)
j=k.length
if(j!==0){if(k===" "){i=r.a
i=i.length!==0&&C.b.cL(i.charCodeAt(0)==0?i:i," ")}else i=!1
if(!i){r.a+=k
for(h=0;h<j;++h){q.push(n)
p.push(l)}}}}o=r.a
g=o.charCodeAt(0)==0?o:o
for(o=g.length-a0,f=0;f<=o;){e=C.b.iB(g,d,f)
if(e<0)break
f=e+a0
w.push(new D.ayR(t,q[e],p[f-1]))}}return w},
dVg(a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=A6.dVf(a0,a1),f=new B.aa(g,new D.dLZ(),B.a_(g).i("aa<1,c>")).hQ(0),e=B.a_(a2).i("R<1>"),d=B.G(new B.R(a2,new D.dM_(f),e),e.i("K.E"))
if(d.length===0)return g
w=B.a([],x.t)
for(e=g.length,v=0,u=0;u<g.length;g.length===e||(0,B.I)(g),++u){t=g[u].b
v+=(t==null?"":t).length
w.push(v)}s=new D.dM0(g)
r=new D.dM1()
e=f.length
t=B.dU([0,e],x.S)
t.v(0,w)
for(q=d.length,u=0;u<d.length;d.length===q||(0,B.I)(d),++u){p=d[u]
t.E(0,C.m.U(p.b,0,e))
t.E(0,C.m.U(p.c,0,e))}o=B.G(t,t.$ti.c)
C.c.ew(o)
n=B.a([],x.c0)
for(m=0;l=m+1,l<o.length;m=l){k=o[m]
j=o[l]
if(j<=k)continue
for(e=d.length,i=h,u=0;u<d.length;d.length===e||(0,B.I)(d),++u){p=d[u]
t=p.b
if(t>k||p.c<j)continue
q=!0
if(i!=null)if(!(r.$1(p)>r.$1(i)))t=J.A(r.$1(p),r.$1(i))&&p.c-t<i.c-i.b
else t=q
else t=q
if(t)i=p}e=C.b.Z(f,k,j)
if(i==null)t=h
else{t=A.mp.h(0,i.d)
if(t==null)t=A.Lj}t=s.$2(k,t)
n.push(new B.bq(e,h,h,C.a7,h,h,h,h,h,h,t))}return n},
eMX(d,e,f,g,h){var w,v,u,t,s,r,q,p=S.U0(d,f),o=p.length
if(o===0)return-1
if(o===1)return 0
o=h.length
if(o!==0){w=o-1
for(v=0;v<o;++v)if(g<h[v].a){w=v
break}u=(w+0.5)/o}else u=C.l.U(e,0,1)
o=B.a([],x.t)
for(t=p.length,s=0;s<p.length;p.length===t||(0,B.I)(p),++s)o.push(C.b.q(D.a3I(p[s].a)).length+8)
r=C.c.cf(o,0,new D.dIe())
for(t=p.length,q=0,v=0;v<t;++v){q+=o[v]
if(u<=q/r)return v}return t-1},
dCL:function dCL(){},
dCM:function dCM(){},
dCN:function dCN(){},
kh:function kh(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
bhW:function bhW(d){this.a=d},
bhX:function bhX(d){this.a=d},
bhY:function bhY(d){this.a=d},
arx:function arx(d,e){this.a=d
this.b=e},
abB:function abB(d,e){this.a=d
this.b=e},
dBU:function dBU(d){this.a=d},
dBV:function dBV(){},
Om:function Om(d,e){this.c=d
this.a=e},
ahv:function ahv(d){var _=this
_.d=$
_.e=d
_.r=_.f=$
_.c=_.a=null},
ceC:function ceC(d){this.a=d},
ceD:function ceD(d,e){this.a=d
this.b=e},
ceH:function ceH(d){this.a=d},
ceI:function ceI(d,e){this.a=d
this.b=e},
ceG:function ceG(d,e){this.a=d
this.b=e},
ceJ:function ceJ(d,e){this.a=d
this.b=e},
ceF:function ceF(d,e){this.a=d
this.b=e},
ceE:function ceE(d){this.a=d},
ceK:function ceK(d){this.a=d},
ceL:function ceL(d){this.a=d},
ceM:function ceM(d,e){this.a=d
this.b=e},
ceN:function ceN(d,e){this.a=d
this.b=e},
ceO:function ceO(d){this.a=d},
ceP:function ceP(d,e){this.a=d
this.b=e},
Ef:function Ef(d,e){this.a=d
this.b=e},
dII:function dII(d,e){this.a=d
this.b=e},
dIG:function dIG(d){this.a=d},
dIH:function dIH(){},
dMf:function dMf(){},
ayR:function ayR(d,e,f){this.a=d
this.b=e
this.c=f},
dLZ:function dLZ(){},
dM_:function dM_(d){this.a=d},
dM0:function dM0(d){this.a=d},
dM1:function dM1(){},
dIe:function dIe(){},
adA:function adA(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.at=o
_.ax=p
_.ay=q
_.a=r},
ani:function ani(d,e,f){var _=this
_.d=d
_.e=e
_.f=f
_.y=_.x=_.w=_.r=null
_.z=!1
_.Q=null
_.at=_.as=-1
_.c=_.a=null},
dsV:function dsV(d){this.a=d},
dsW:function dsW(){},
dsL:function dsL(d,e,f){this.a=d
this.b=e
this.c=f},
dsM:function dsM(d,e,f){this.a=d
this.b=e
this.c=f},
dsO:function dsO(d,e,f){this.a=d
this.b=e
this.c=f},
dsP:function dsP(d){this.a=d},
dsN:function dsN(d){this.a=d},
dsK:function dsK(){},
dsJ:function dsJ(d,e,f){this.a=d
this.b=e
this.c=f},
dsI:function dsI(d,e,f){this.a=d
this.b=e
this.c=f},
dt0:function dt0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dt_:function dt_(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dsX:function dsX(d){this.a=d},
dsY:function dsY(d){this.a=d},
dsZ:function dsZ(d){this.a=d},
dsU:function dsU(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dsR:function dsR(d){this.a=d},
dsS:function dsS(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
dsQ:function dsQ(d){this.a=d},
dsT:function dsT(){},
a8c:function a8c(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aOD:function aOD(d,e,f){this.b=d
this.c=e
this.a=f},
csE:function csE(d,e){this.a=d
this.b=e},
I_:function I_(d,e,f){this.a=d
this.b=e
this.c=f},
Rg:function Rg(d,e,f){this.c=d
this.d=e
this.a=f},
aUO:function aUO(){this.c=this.a=null},
drR:function drR(d){this.a=d},
drS:function drS(d){this.a=d},
b_o(d,e,f){return D.eRm(d,e,f)},
eRm(d,e,f){var w=0,v=B.l(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$b_o=B.h(function(g,a0){if(g===1){s.push(a0)
w=t}for(;;)switch(w){case 0:j=V.mO()
i=j
if(i==null)p=null
else{i=i.gaN().e.a
i=i==null?null:i.r
p=i==null?null:i.a}r=p
if(j==null||r==null){u=!1
w=1
break}q=C.b.q(B.a7(e.a,"Art.",""))
t=4
i=d.r
w=f?7:9
break
case 7:o=j.a0("artigos_favoritos")
n=P.dMc(e.c)
m=n.length<=140?n:C.b.Z(n,0,140)
l=x.N
w=10
return B.b(o.hf(B.a5(["user_id",r,"tabela_codigo",i,"numero_artigo",q,"conteudo_preview",m,"artigo_id",i+"::"+B.n(q)],l,l),"user_id,tabela_codigo,numero_artigo"),$async$b_o)
case 10:w=8
break
case 9:w=11
return B.b(j.a0("artigos_favoritos").hm(0).aa("user_id",r).aa("tabela_codigo",i).aa("numero_artigo",q),$async$b_o)
case 11:case 8:u=!0
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$b_o,v)},
dCJ(d,e){return D.eHK(d,e)},
eHK(d,e){var w=0,v=B.l(x.u),u,t=2,s=[],r,q,p,o,n,m,l
var $async$dCJ=B.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:n=V.mO()
m=n
if(m==null)p=null
else{m=m.gaN().e.a
m=m==null?null:m.r
p=m==null?null:m.a}r=p
if(n==null||r==null){u=null
w=1
break}t=4
m=n.a0("artigos_favoritos").aD(0,"id").aa("user_id",r).aa("tabela_codigo",d.r)
w=7
return B.b(m.aa("numero_artigo",C.b.q(B.a7(e.a,"Art.",""))).f_(),$async$dCJ)
case 7:q=g
u=q!=null
w=1
break
t=2
w=6
break
case 4:t=3
l=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$dCJ,v)},
dCK(d,e){return D.eHL(d,e)},
eHL(d,e){var w=0,v=B.l(x.u),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$dCK=B.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:m=V.mO()
l=m
if(l==null)o=null
else{l=l.gaN().e.a
l=l==null?null:l.r
o=l==null?null:l.a}r=o
if(m==null||r==null){u=null
w=1
break}t=4
l=m.a0("artigos_grifos").aD(0,"highlights").aa("user_id",r).aa("tabela_codigo",d.r)
w=7
return B.b(l.aa("numero_artigo",C.b.q(B.a7(e.a,"Art.",""))).f_(),$async$dCK)
case 7:q=g
l=q
p=l==null?null:J.w(l,"highlights")
l=x.j.b(p)&&J.ch(p)
u=l
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$dCK,v)},
a3F(d,e,f){return D.eRn(d,e,f)},
eRn(a4,a5,a6){var w=0,v=B.l(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$a3F=B.h(function(a7,a8){if(a7===1){s.push(a8)
w=t}for(;;)switch(w){case 0:a1=V.mO()
a2=a1
if(a2==null)g=null
else{a2=a2.gaN().e.a
a2=a2==null?null:a2.r
g=a2==null?null:a2.a}r=g
if(a1==null||r==null){u=!1
w=1
break}q=C.b.q(B.a7(a5.a,"Art.",""))
t=4
a2=a4.r
w=7
return B.b(a1.a0("artigos_grifos").aD(0,"highlights").aa("user_id",r).aa("tabela_codigo",a2).aa("numero_artigo",q).f_(),$async$a3F)
case 7:p=a8
f=p
o=f==null?null:J.w(f,"highlights")
n=[]
if(x.j.b(o))for(f=J.aj(o),e=x.f;f.t();){m=f.gC(f)
if(e.b(m)){d=J.w(m,"origem")
d=B.n(d==null?"":d)==="ia"}else d=!1
if(d)J.bi(n,m)}l=n
k=[]
for(j=0,n=J.P(a6),f=x.N,e=x.z,d="flutter-"+a2+"::";j<n.gD(a6);++j){i=B.H(f,e)
J.bm(i,"id",d+B.n(q)+"::"+B.n(j))
J.e4(i,n.h(a6,j).apu())
J.bi(k,i)}J.e4(k,l)
h=k
w=J.aq(h)===0?8:10
break
case 8:w=11
return B.b(a1.a0("artigos_grifos").hm(0).aa("user_id",r).aa("tabela_codigo",a2).aa("numero_artigo",q),$async$a3F)
case 11:w=9
break
case 10:w=12
return B.b(a1.a0("artigos_grifos").hf(B.a5(["user_id",r,"tabela_codigo",a2,"numero_artigo",q,"artigo_id",a2+"::"+B.n(q),"highlights",h,"updated_at",new B.aL(Date.now(),0,!1).cU().c4()],f,x.C),"user_id,tabela_codigo,numero_artigo"),$async$a3F)
case 12:case 9:u=!0
w=1
break
t=2
w=6
break
case 4:t=3
a3=s.pop()
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$a3F,v)},
dIa(d,e){return D.eMW(d,e)},
eMW(d,e){var w=0,v=B.l(x.bU),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$dIa=B.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:h=V.mO()
g=h
if(g==null)m=null
else{g=g.gaN().e.a
g=g==null?null:g.r
m=g==null?null:g.a}r=m
if(h==null||r==null){u=null
w=1
break}t=4
g=h.a0("artigos_grifos").aD(0,"highlights").aa("user_id",r).aa("tabela_codigo",d.r)
w=7
return B.b(g.aa("numero_artigo",C.b.q(B.a7(e.a,"Art.",""))).f_(),$async$dIa)
case 7:q=a1
g=q
p=g==null?null:J.w(g,"highlights")
if(!x.j.b(p)){u=A.lj
w=1
break}o=B.a([],x.Z)
for(g=J.aj(p),l=x.f,k=x.N,j=x.z;g.t();){n=g.gC(g)
if(l.b(n))J.bi(o,D.e_m(B.bT(n,k,j)))}o=o
g=B.a_(o).i("R<1>")
o=B.G(new B.R(o,new D.dIb(),g),g.i("K.E"))
u=o
w=1
break
t=2
w=6
break
case 4:t=3
f=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$dIa,v)},
dIb:function dIb(){},
e8A(d,e,f){var w,v,u,t,s,r,q,p
if(f)for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u)if(A.alz.V(0,w[u]))return"constituicao/cf88-adct"
for(w=[d.toLowerCase(),e.toLowerCase()],v=w.length,u=0;u<v;++u){t=w[u]
s=A.alz.h(0,t)
if(s!=null)return"constituicao/"+s
r=A.cVs.h(0,t)
if(r!=null)return"codigos/"+r
q=A.d1q.h(0,t)
if(q!=null)return"estatutos/"+q
p=A.cUm.h(0,t)
if(p!=null)return"leis/"+p}return null},
e6Y(d){var w,v,u,t=null,s=B.a7(d,"\xba",""),r=B.h5(B.a7(s,"\xb0",""),B.V("(\\d)\\.(\\d)",!0,!1,!1,!1),new D.dwZ(),t),q=B.V("(?:art(?:igo)?\\.?\\s*)?(\\d+)(?:\\s*[-\u2013\u2014]\\s*([A-Za-z]))?",!1,!1,!1,!1).bp(r)
if(q==null)return t
s=q.b
w=s[1]
v=B.b9(w==null?"":w,t)
if(v==null||v<=0)return t
u=s[2]
s=u==null||u.length===0
w=B.n(v)
return s?w:w+"-"+u.toLowerCase()},
eCl(d){var w,v,u,t,s,r=null,q=B.jQ(d),p=q==null?r:q.geI(q)
q=C.c.gal((p==null?d:p).split("/"))
w=B.V("\\.(mp3|wav|m4a|ogg)$",!0,!1,!1,!1)
v=B.a7(q.toLowerCase(),w,"")
q=B.V("_\\d{10,}$",!0,!1,!1,!1)
v=B.h5(B.a7(v,q,""),B.V("(\\d)\\.(\\d)",!0,!1,!1,!1),new D.dwY(),r)
u=B.V("(?:art(?:igo)?)?[\\s_.-]*(\\d+)(?:[\\s_.-]*([a-z]))?(?:\\b|_|$)",!0,!1,!1,!1).bp(v)
if(u==null)return r
q=u.b
w=q[1]
t=B.b9(w==null?"":w,r)
if(t==null||t<=0)return r
s=q[2]
q=s==null||s.length===0
w=B.n(t)
return q?w:w+"-"+s},
eSc(d,e,f,g){var w,v,u,t=D.e8A(e,g,d),s=D.e6Y(f)
if(t==null||s==null)return null
w=s.split("-")
v=B.eW(C.c.gN(w),null,null)
u=w.length>1?"-"+w[1].toUpperCase():""
return"https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/narracoes/"+t+"/"+("Art.%20"+C.b.aM(C.m.n(v),4,"0")+u+".mp3")},
ePj(d,e,f,g,h){var w,v=B.lq(f),u=D.e6Y(g),t=D.e8A(e,h,d),s=B.jQ(v),r=s==null?null:s.geI(s)
if(r==null)r=""
w=t==null||C.b.k(r,"/narracoes/"+t+"/")
if((C.b.O(v,"https://")||C.b.O(v,"http://"))&&!C.b.k(v,"izspjvegxdfgkgibpyst.supabase.co")&&u!=null&&D.eCl(v)===u&&w)return v
return D.eSc(d,e,g,h)},
dwZ:function dwZ(){},
dwY:function dwY(){},
eAt(){return B.dT("artigo_praticar_cp","")},
ZR:function ZR(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
bMz:function bMz(d){this.a=d},
ZW:function ZW(d,e){this.c=d
this.a=e},
bNQ:function bNQ(d){this.a=d},
euJ(d,e,f){return new D.QF(f,d,e,null)},
B4:function B4(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
QF:function QF(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
alS:function alS(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.d=$
_.e=d
_.f=17
_.r=""
_.w="Artigo"
_.x=null
_.y=!0
_.z=e
_.Q=f
_.as=null
_.ch=_.ay=_.ax=_.at=!1
_.CW="amarelo"
_.cx=""
_.cy=g
_.db=h
_.fx=_.fr=_.dy=_.dx=!1
_.fy=i
_.go=j
_.id=k
_.k1=l
_.k2=-1
_.k3=null
_.k4=m
_.ok=n
_.p1=-1
_.p2=!1
_.p3=null
_.p4=o
_.R8=p
_.c=_.a=null},
cHg:function cHg(d){this.a=d},
cHh:function cHh(){},
cGY:function cGY(d){this.a=d},
cGZ:function cGZ(d,e){this.a=d
this.b=e},
cH_:function cH_(d){this.a=d},
cH4:function cH4(){},
cGL:function cGL(d,e){this.a=d
this.b=e},
cG3:function cG3(d){this.a=d},
cG4:function cG4(d){this.a=d},
cHi:function cHi(d){this.a=d},
cH3:function cH3(d,e){this.a=d
this.b=e},
cHm:function cHm(d,e){this.a=d
this.b=e},
cHp:function cHp(d){this.a=d},
cGM:function cGM(d,e){this.a=d
this.b=e},
cGN:function cGN(d){this.a=d},
cHO:function cHO(d){this.a=d},
cH2:function cH2(d,e){this.a=d
this.b=e},
cH7:function cH7(d){this.a=d},
cH6:function cH6(){},
cH8:function cH8(d,e,f){this.a=d
this.b=e
this.c=f},
cH5:function cH5(){},
cH9:function cH9(d,e,f){this.a=d
this.b=e
this.c=f},
cHa:function cHa(d,e){this.a=d
this.b=e},
cHb:function cHb(d,e){this.a=d
this.b=e},
cHe:function cHe(d,e){this.a=d
this.b=e},
cHc:function cHc(d){this.a=d},
cHd:function cHd(d,e){this.a=d
this.b=e},
cHf:function cHf(d,e){this.a=d
this.b=e},
cGk:function cGk(d,e){this.a=d
this.b=e},
cGb:function cGb(d){this.a=d},
cGc:function cGc(d,e,f){this.a=d
this.b=e
this.c=f},
cGd:function cGd(d,e){this.a=d
this.b=e},
cGa:function cGa(d){this.a=d},
cGe:function cGe(d,e){this.a=d
this.b=e},
cGf:function cGf(d,e){this.a=d
this.b=e},
cG9:function cG9(d){this.a=d},
cGg:function cGg(d,e){this.a=d
this.b=e},
cG8:function cG8(d){this.a=d},
cG5:function cG5(){},
cGh:function cGh(d,e){this.a=d
this.b=e},
cG7:function cG7(d){this.a=d},
cGi:function cGi(d,e){this.a=d
this.b=e},
cG6:function cG6(d){this.a=d},
cGj:function cGj(d,e){this.a=d
this.b=e},
cGJ:function cGJ(d){this.a=d},
cGK:function cGK(d){this.a=d},
cGF:function cGF(d){this.a=d},
cGG:function cGG(d,e){this.a=d
this.b=e},
cGE:function cGE(){},
cGH:function cGH(d,e){this.a=d
this.b=e},
cGD:function cGD(){},
cGI:function cGI(d,e){this.a=d
this.b=e},
cGC:function cGC(d){this.a=d},
cHn:function cHn(d){this.a=d},
cHq:function cHq(d,e){this.a=d
this.b=e},
cGl:function cGl(d,e){this.a=d
this.b=e},
cGm:function cGm(d,e){this.a=d
this.b=e},
cHk:function cHk(d){this.a=d},
cHl:function cHl(){},
cH0:function cH0(d,e,f){this.a=d
this.b=e
this.c=f},
cH1:function cH1(d,e,f){this.a=d
this.b=e
this.c=f},
cGR:function cGR(d){this.a=d},
cGS:function cGS(d){this.a=d},
cGV:function cGV(d){this.a=d},
cGO:function cGO(d,e){this.a=d
this.b=e},
cGU:function cGU(d){this.a=d},
cGP:function cGP(d,e){this.a=d
this.b=e},
cGT:function cGT(d){this.a=d},
cGQ:function cGQ(d){this.a=d},
cGW:function cGW(d){this.a=d},
cGX:function cGX(d){this.a=d},
cHo:function cHo(d,e){this.a=d
this.b=e},
cHj:function cHj(d){this.a=d},
cGB:function cGB(d,e,f){this.a=d
this.b=e
this.c=f},
cGs:function cGs(d,e){this.a=d
this.b=e},
cGr:function cGr(d){this.a=d},
cGt:function cGt(d,e){this.a=d
this.b=e},
cGu:function cGu(d,e){this.a=d
this.b=e},
cGq:function cGq(d,e){this.a=d
this.b=e},
cGv:function cGv(){},
cGw:function cGw(d,e,f){this.a=d
this.b=e
this.c=f},
cGp:function cGp(d,e){this.a=d
this.b=e},
cGx:function cGx(d,e,f){this.a=d
this.b=e
this.c=f},
cGo:function cGo(d){this.a=d},
cGy:function cGy(){},
cGz:function cGz(d,e,f){this.a=d
this.b=e
this.c=f},
cGn:function cGn(d){this.a=d},
cGA:function cGA(d,e){this.a=d
this.b=e},
cHz:function cHz(d){this.a=d},
cHy:function cHy(d,e){this.a=d
this.b=e},
cHA:function cHA(d){this.a=d},
cHx:function cHx(d){this.a=d},
cHB:function cHB(d){this.a=d},
cHG:function cHG(d,e){this.a=d
this.b=e},
cHw:function cHw(d,e){this.a=d
this.b=e},
cHH:function cHH(d){this.a=d},
cHI:function cHI(d){this.a=d},
cHJ:function cHJ(d){this.a=d},
cHv:function cHv(d){this.a=d},
cHN:function cHN(d){this.a=d},
cHu:function cHu(d){this.a=d},
cHK:function cHK(d){this.a=d},
cHL:function cHL(d){this.a=d},
cHM:function cHM(d){this.a=d},
cHC:function cHC(d){this.a=d},
cHD:function cHD(d){this.a=d},
cHE:function cHE(d){this.a=d},
cHt:function cHt(d){this.a=d},
cHF:function cHF(d,e){this.a=d
this.b=e},
cHr:function cHr(d,e){this.a=d
this.b=e},
cHs:function cHs(d){this.a=d},
QJ:function QJ(d,e,f){this.c=d
this.d=e
this.a=f},
aTU:function aTU(){this.c=this.a=null},
cN0:function cN0(d){this.a=d},
cN1:function cN1(d,e,f){this.a=d
this.b=e
this.c=f},
aw3:function aw3(d,e){this.c=d
this.a=e},
e4r(d){var w,v,u,t,s,r,q,p,o,n=d.h(0,"videoId")
if(n==null)n=d.h(0,"video_id")
w=D.Mg(n==null?d.h(0,"id"):n)
n=d.h(0,"thumb")
if(n==null)n=d.h(0,"thumbnail")
v=D.Mg(n==null?d.h(0,"capa"):n)
u=d.h(0,"thumbnails")
if(v.length===0&&x.f.b(u))for(n=x.f,t=J.P(u),s=0;s<3;++s){r=t.h(u,A.cyg[s])
if(n.b(r)){q=J.w(r,"url")
q=q==null?null:C.b.q(J.a3(q))
q=(q==null?"":q).length!==0}else q=!1
if(q){n=J.w(r,"url")
v=n==null?null:C.b.q(J.a3(n))
if(v==null)v=""
break}}n=d.h(0,"titulo")
if(n==null)n=d.h(0,"title")
n=D.dSq(D.Mg(n==null?d.h(0,"nome"):n))
t=d.h(0,"canal")
if(t==null)t=d.h(0,"channelTitle")
t=D.dSq(D.Mg(t==null?d.h(0,"channel"):t))
q=d.h(0,"duracaoSegundos")
if(q==null)q=d.h(0,"duracao_segundos")
q=D.e7V(q==null?d.h(0,"duracao"):q)
p=d.h(0,"publicadoEm")
p=B.ey(D.Mg(p==null?d.h(0,"publishedAt"):p))
o=d.h(0,"visualizacoes")
if(o==null)o=d.h(0,"viewCount")
return new D.mH(w,n,t,v,q,p,D.e7V(o==null?d.h(0,"views"):o))},
Mg(d){var w=d==null?null:C.b.q(J.a3(d))
return w==null?"":w},
e7V(d){var w,v
if(typeof d=="number")return C.l.a8(d)
w=D.Mg(d)
v=B.V("[^0-9-]",!0,!1,!1,!1)
w=B.b9(B.a7(w,v,""),null)
return w==null?0:w},
dSq(d){var w,v=B.a7(d,"&quot;",'"')
v=B.a7(v,"&#39;","'")
v=B.a7(v,"&apos;","'")
v=B.a7(v,"&lt;","<")
v=B.a7(v,"&gt;",">")
v=B.a7(v,"&amp;","&")
w=B.V("\\s+",!0,!1,!1,!1)
return C.b.q(B.a7(v,w," "))},
a3x(d){var w,v={}
v.a=d.toLowerCase()
A.cW_.aU(0,new D.dJH(v))
v=v.a
w=B.V("[^a-z0-9]+",!0,!1,!1,!1)
v=B.a7(v,w," ")
w=B.V("\\s+",!0,!1,!1,!1)
return C.b.q(B.a7(v,w," "))},
aqV(d,e){var w,v,u,t,s=B.au(x.N),r=B.a([],x.s)
for(w=D.a3x(d).split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length<3||A.dLh.k(0,t))continue
if(s.E(0,t))r.push(t)
if(r.length>=e)break}return r},
aq4(d){var w=D.dSq(d),v=B.V("\\s+",!0,!1,!1,!1)
w=B.a7(w,v," ")
v=B.V("^[.\\-\u2013\u2014:;,\\s]+|[.\\-\u2013\u2014:;,\\s]+$",!0,!1,!1,!1)
return C.b.q(B.a7(w,v,""))},
dUR(d,e,f,g,h,i){var w,v,u,t,s,r,q,p=D.a3x(d.b),o=D.a3x(d.c),n=D.a3x(i),m=n.length>=5&&C.b.k(p,n)?45:0
for(w=D.aqV(e,8),v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u){t=w[u]
if(B.dp(p,t,0))m+=9
if(B.dp(o,t,0))m+=2}w=B.V("\\d+",!0,!1,!1,!1).bp(g)
s=w==null?null:w.b[0]
if(s==null)s=""
if(s.length!==0){w=B.V("(^| )(art|artigo) ?"+s+"( |$)",!0,!1,!1,!1)
w=w.b.test(p)}else w=!1
if(w)m+=28
r=D.a3x(f)
if(r.length>=5&&C.b.k(p,r))m+=16
q=D.a3x(h)
if(q.length>=2){w=B.V("(^| )"+B.GH(q)+"( |$)",!0,!1,!1,!1)
w=w.b.test(p)}else w=!1
if(w)m+=8
if(C.b.k(p,"videoaula")||C.b.k(p,"aula"))m+=5
w=d.e
if(w>=180)m+=6
if(w>0&&w<60)m-=25
w=d.r
if(w>=1e5)m+=4
return w>=1e4?m+2:m},
ed3(d,e,f,g,h,i,j){var w,v,u,t,s,r=x.b,q=B.H(x.N,r)
for(w=J.aj(d);w.t();){v=w.gC(w)
u=v.a
if(u.length===0||v.b.length===0)continue
q.bo(0,u,new D.dLD(v))}w=q.$ti.i("bn<2>")
w=B.G(new B.bn(q,w),w.i("K.E"))
w=new B.rS(w,B.a_(w).i("rS<1>"))
t=w.gbV(w).bm(0)
C.c.b9(t,new D.dLE(e,g,f,i,j))
w=B.a([],x.R)
for(v=t.length,s=0;s<t.length;t.length===v||(0,B.I)(t),++s){u=t[s].b
if(D.dUR(u,e,f,g,i,j)>=h)w.push(u)}return B.c3(w,0,B.cw(3,"count",x.S),r).hT(0,!1)},
e7i(){var w,v
try{w=$.b1().b
w===$&&B.f()
return w}catch(v){return null}},
e6Z(d){var w,v,u,t
for(w=new B.jH(D.a3x(d)),v=x.G,w=new B.b0(w,w.gD(0),v.i("b0<aU.E>")),v=v.i("aU.E"),u=2166136261;w.t();){t=w.d
u=((u^(t==null?v.a(t):t))>>>0)*16777619>>>0}return"videoaula_artigo_"+C.m.mP(u,16)},
dzb(d){return D.eET(d)},
eET(a0){var w=0,v=B.l(x.cC),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
var $async$dzb=B.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b(B.bl(),$async$dzb)
case 7:r=a2
i=D.e6Z(a0)
q=B.bg(J.w(r.a,i))
if(q==null||q.length===0){u=null
w=1
break}p=C.U.bA(0,q,null)
i=x.f
if(!i.b(p)){u=null
w=1
break}o=B.ey(D.Mg(J.w(p,"salvoEm")))
n=D.Mg(J.w(p,"fonte"))
m=J.A(n,"youtube_api")?C.LW:C.a_l
if(o==null||new B.aL(Date.now(),0,!1).d3(o).a>m.a){u=null
w=1
break}l=B.a([],x.R)
k=J.w(p,"videos")
if(x.j.b(k))for(h=J.aj(k),g=x.N,f=x.z;h.t();){j=h.gC(h)
if(i.b(j))J.bi(l,D.e4r(B.bT(j,g,f)))}if(J.aq(l)===0){u=null
w=1
break}i=l
i=B.c3(i,0,B.cw(3,"count",x.S),B.a_(i).c).hT(0,!1)
h=J.aq(n)===0?"catalogo":n
g=D.Mg(J.w(p,"aviso"))
u=new D.Q1(i,a0,h,g)
w=1
break
t=2
w=6
break
case 4:t=3
d=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$dzb,v)},
aq9(d){return D.eGg(d)},
eGg(d){var w=0,v=B.l(x.H),u=1,t=[],s,r,q,p,o,n,m,l,k,j
var $async$aq9=B.h(function(e,f){if(e===1){t.push(f)
w=u}for(;;)switch(w){case 0:u=3
w=6
return B.b(B.bl(),$async$aq9)
case 6:s=f
p=D.e6Z(d.b)
o=new B.aL(Date.now(),0,!1).c4()
r=B.a([],x.Y)
for(n=d.a,m=n.length,l=0;l<n.length;n.length===m||(0,B.I)(n),++l){q=n[l]
J.bi(r,q.aE())}w=7
return B.b(s.aQ("String",p,C.U.bi(B.a5(["salvoEm",o,"fonte",d.c,"aviso",d.d,"videos",r],x.N,x.C),null)),$async$aq9)
case 7:u=1
w=5
break
case 3:u=2
j=t.pop()
w=5
break
case 2:w=1
break
case 5:return B.j(null,v)
case 1:return B.i(t.at(-1),v)}})
return B.k($async$aq9,v)},
eH6(d){var w,v,u,t,s,r,q,p,o=d
if(typeof o=="string")try{o=C.U.bA(0,o,null)}catch(w){return A.pa}v=x.f
u=v.b(o)?J.w(o,"videos"):o
if(!x.j.b(u))return A.pa
t=B.a([],x.R)
for(s=J.aj(u),r=x.N,q=x.z;s.t();){p=s.gC(s)
if(v.b(p))t.push(D.e4r(B.bT(p,r,q)))}v=x.cF
v=B.G(new B.R(t,new D.dBt(),v),v.i("K.E"))
return v},
dwy(d,e,f,g,h,i){var w=0,v=B.l(x.K),u,t,s,r,q,p,o
var $async$dwy=B.h(function(j,k){if(j===1)return B.i(k,v)
for(;;)switch(w){case 0:r=D.e7i()
q=r==null
p=q?null:r.gaN().e.a
if(q||p==null){u=A.pa
w=1
break}q=r.ax
q===$&&B.f()
t=x.N
s=B.a5(["Authorization","Bearer "+p.c],t,t)
o=D
w=3
return B.b(q.kf("videoaula-artigo-youtube",B.a5(["leiNome",f,"siglaLei",h,"numeroArtigo",g,"tituloArtigo",i,"capitulo",d,"consulta",e,"limite",3],t,x.C),s).aL(0,C.CA),$async$dwy)
case 3:u=o.eH6(k.a)
w=1
break
case 1:return B.j(u,v)}})
return B.k($async$dwy,v)},
eGM(d){var w,v=B.V("[^A-Za-z\xc0-\xd6\xd8-\xf6\xf8-\xff0-9 ]",!0,!1,!1,!1)
v=B.a7(d,v," ")
w=B.V("\\s+",!0,!1,!1,!1)
return C.b.q(B.a7(v,w," "))},
dwt(d,e){var w=0,v=B.l(x.K),u,t,s,r,q,p,o,n,m,l
var $async$dwt=B.h(function(f,g){if(f===1)return B.i(g,v)
for(;;)switch(w){case 0:l=D.e7i()
if(l==null){u=A.pa
w=1
break}t=x.N
s=B.cm(D.aqV(e,5),t)
s.v(0,D.aqV(d,5))
r=B.N(s).i("kq<1,c>")
q=r.i("R<K.E>")
p=B.kj(new B.R(new B.kq(s,D.eSm(),r),new D.dwu(),q),5,q.i("K.E"))
if(!p.gS(0).t()){u=A.pa
w=1
break}o=new D.dww(l,B.f3(p,new D.dwv(),B.N(p).i("K.E"),t).a3(0,","))
t=B.a([],x.d)
for(n=0;n<4;++n)t.push(o.$1(Ag.p2[n]))
w=3
return B.b(B.ez(t,!1,x.K),$async$dwt)
case 3:m=g
t=B.a([],x.R)
for(s=J.aj(m);s.t();)C.c.v(t,s.gC(s))
u=t
w=1
break
case 1:return B.j(u,v)}})
return B.k($async$dwt,v)},
dwx(){var w=0,v=B.l(x.K),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h
var $async$dwx=B.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
w=7
return B.b($.rp().EL("assets/videoaulas/catalogo_reserva.json"),$async$dwx)
case 7:r=e
q=C.U.bA(0,r,null)
if(!x.j.b(q)){u=A.pa
w=1
break}p=B.a([],x.R)
for(n=J.aj(q),m=x.f,l=x.N,k=x.z;n.t();){o=n.gC(n)
if(m.b(o)){j=A3.b3g("",B.bT(o,l,k))
J.bi(p,new D.mH(j.c,j.d,j.r,j.f,j.z,null,0))}}u=p
w=1
break
t=2
w=6
break
case 4:t=3
h=s.pop()
u=A.pa
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$dwx,v)},
Mi(d,e,f,g,h,i,j){return D.eIB(d,e,f,g,h,i,j)},
eIB(a5,a6,a7,a8,a9,b0,b1){var w=0,v=B.l(x.a_),u,t=2,s=[],r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4
var $async$Mi=B.h(function(b2,b3){if(b2===1){s.push(b3)
w=t}for(;;)switch(w){case 0:a3=D.aq4(b1)
if(a3.length===0||D.aqV(a3,8).length===0)a3=D.aq4(a5)
if(a3.length===0||D.aqV(a3,8).length===0)a3=C.c.a3(D.aqV(b0,6)," ")
k=D.aq4(a8)
j=D.aq4(a7.length!==0?a7:a9)
i=B.a([],x.s)
if(k.length!==0)i.push(k)
if(j.length!==0)i.push(j)
if(a3.length!==0)i.push(a3)
i.push("videoaula")
i=C.c.a3(i," ")
h=B.V("\\s+",!0,!1,!1,!1)
r=C.b.q(B.a7(i,h," "))
w=!a6?3:4
break
case 3:w=5
return B.b(D.dzb(r),$async$Mi)
case 5:g=b3
if(g!=null){u=g
w=1
break}case 4:q=null
t=7
w=10
return B.b(D.dwy(a5,r,a7,a8,a9,b1),$async$Mi)
case 10:p=b3
o=D.ed3(p,r,a7,a8,-1000,a9,b1)
w=J.aq(o)!==0?11:12
break
case 11:n=new D.Q1(o,r,"youtube_api","")
w=13
return B.b(D.aq9(n),$async$Mi)
case 13:u=n
w=1
break
case 12:t=2
w=9
break
case 7:t=6
a4=s.pop()
m=B.a2(a4)
l=B.am(a4)
q=m
w=9
break
case 6:w=2
break
case 9:e=D.dwt(r,b1)
d=D.dwx()
w=14
return B.b(e,$async$Mi)
case 14:a0=b3
w=15
return B.b(d,$async$Mi)
case 15:a1=b3
i=B.G(a0,x.b)
C.c.v(i,a1)
a2=D.ed3(i,r,a7,a8,12,a9,b1)
w=a2.length!==0?16:17
break
case 16:i=q==null?"Op\xe7\xf5es do cat\xe1logo de Videoaulas para este tema.":"A busca ao vivo do YouTube ainda n\xe3o respondeu. Mostrando o cat\xe1logo de Videoaulas deste tema."
n=new D.Q1(a2,r,"catalogo",i)
w=18
return B.b(D.aq9(n),$async$Mi)
case 18:u=n
w=1
break
case 17:throw B.y(A.aO7)
case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$Mi,v)},
mH:function mH(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
Q1:function Q1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aeb:function aeb(){},
dJH:function dJH(d){this.a=d},
dLD:function dLD(d){this.a=d},
dLE:function dLE(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
dBt:function dBt(){},
dwu:function dwu(){},
dwv:function dwv(){},
dww:function dww(d,e){this.a=d
this.b=e},
Rf:function Rf(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aUN:function aUN(){var _=this
_.e=_.d=null
_.f=!0
_.r=0
_.c=_.a=null},
dr0:function dr0(d){this.a=d},
dr1:function dr1(d,e){this.a=d
this.b=e},
dr2:function dr2(d,e){this.a=d
this.b=e},
dqY:function dqY(d){this.a=d},
dr_:function dr_(d,e){this.a=d
this.b=e},
dqZ:function dqZ(){},
dr3:function dr3(d){this.a=d},
dr4:function dr4(d){this.a=d},
dr5:function dr5(d){this.a=d},
dr6:function dr6(d){this.a=d},
cg3:function cg3(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,a0,a1,a2,a3,a4,a5){var _=this
_.fr=d
_.fx=e
_.fy=f
_.id=_.go=$
_.a=g
_.b=h
_.c=i
_.d=j
_.e=k
_.f=l
_.r=m
_.w=n
_.x=o
_.y=p
_.z=q
_.Q=r
_.as=s
_.at=t
_.ax=u
_.ay=v
_.ch=w
_.CW=a0
_.cx=a1
_.cy=a2
_.db=a3
_.dx=a4
_.dy=a5},
cg4:function cg4(d){this.a=d},
axe:function axe(d,e,f){this.d=d
this.z=e
this.a=f},
b_n(d,e,f){return D.eRl(d,e,f)},
eRl(d,e,f){var w=0,v=B.l(x.y),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$b_n=B.h(function(g,h){if(g===1){s.push(h)
w=t}for(;;)switch(w){case 0:l=$.b1().b
l===$&&B.f()
r=l
l=r.gaN().e.a
l=l==null?null:l.r
q=l==null?null:l.a
if(q==null){u=!1
w=1
break}p=C.b.q(B.a7(e.a,"Art.",""))
t=4
l=d.r
w=7
return B.b(r.a0("artigos_anotacoes").hm(0).aa("user_id",q).aa("tabela_codigo",l).aa("numero_artigo",p),$async$b_n)
case 7:o=C.b.q(f)
w=o.length!==0?8:9
break
case 8:n=x.N
w=10
return B.b(r.a0("artigos_anotacoes").eC(0,B.a5(["tabela_codigo",l,"numero_artigo",p,"artigo_id",l+"::"+B.n(p),"anotacao",o,"user_id",q],n,n)),$async$b_n)
case 10:case 9:u=!0
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
u=!1
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$b_n,v)},
dHX(d,e){return D.eMV(d,e)},
eMV(d,e){var w=0,v=B.l(x.aD),u,t=2,s=[],r,q,p,o,n,m,l,k
var $async$dHX=B.h(function(f,g){if(f===1){s.push(g)
w=t}for(;;)switch(w){case 0:l=$.b1().b
l===$&&B.f()
r=l
l=r.gaN().e.a
l=l==null?null:l.r
q=l==null?null:l.a
if(q==null){u=null
w=1
break}p=C.b.q(B.a7(e.a,"Art.",""))
t=4
w=7
return B.b(r.a0("artigos_anotacoes").aD(0,"anotacao").aa("user_id",q).aa("tabela_codigo",d.r).aa("numero_artigo",p).cb(0,"updated_at",!1).bD(1),$async$dHX)
case 7:o=g
n=o
if(J.bG(n)){u=null
w=1
break}l=J.w(x.f.a(J.eK(n)),"anotacao")
l=B.n(l==null?"":l)
u=l
w=1
break
t=2
w=6
break
case 4:t=3
k=s.pop()
u=null
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$dHX,v)},
a7n(d){var w=0,v=B.l(x.at),u,t
var $async$a7n=B.h(function(e,f){if(e===1)return B.i(f,v)
for(;;)switch(w){case 0:w=3
return B.b(Ah.Wf(),$async$a7n)
case 3:t=f
if(t.k(0,d))t.H(0,d)
else t.E(0,d)
w=4
return B.b(BQ.zs("favoritos",t.bm(0),null,null),$async$a7n)
case 4:w=5
return B.b(BR.Mt("favoritos_excluidos_v1",d,!t.k(0,d)),$async$a7n)
case 5:u=t
w=1
break
case 1:return B.j(u,v)}})
return B.k($async$a7n,v)}},A,Am,A4,B3,B4,B5,B6,An,Q,Y,B7,B8,A5,F,Ao,B9,Ba,Bb,Bc,Bd,Be,Bf,Bg,R,Bh,Z,Bi,Ap,A6,I,Bj,A_,Aq,Bk,S,Ar,Bl,Bm,A7,As,Bn,A0,G,Bo,Bp,Bq,At,Br,Bs,Bt,A1,Bu,A2,Bv,Au,Bw,Bx,By,W,Bz,BA,BB,BC,Av,BD,BE,Aw,BF,Ax,BG,A8,BH,BI,BJ,BK,BL,BM,BN,BO,BP,Ay,BQ,BR,BS,Az,BT,BU,AA,L,M,BV,BW,AB,BX,BY
J=c[1]
B=c[0]
C=c[2]
AC=c[459]
N=c[466]
A9=c[918]
Aa=c[668]
T=c[790]
U=c[778]
O=c[247]
AD=c[465]
AE=c[924]
E=c[237]
AF=c[651]
AG=c[599]
Ab=c[316]
AH=c[169]
AI=c[568]
AJ=c[152]
AK=c[115]
Ac=c[116]
Ad=c[86]
AL=c[380]
AM=c[835]
X=c[930]
AN=c[427]
AO=c[328]
Ae=c[934]
AP=c[929]
AQ=c[922]
AR=c[919]
H=c[629]
AS=c[694]
K=c[286]
Af=c[680]
A3=c[111]
Ag=c[926]
AT=c[156]
AU=c[923]
AV=c[928]
AW=c[436]
AX=c[521]
V=c[182]
Ah=c[137]
P=c[153]
Ai=c[330]
Aj=c[925]
Ak=c[531]
AY=c[920]
Al=c[933]
AZ=c[133]
B_=c[334]
B0=c[798]
B1=c[871]
B2=c[82]
D=a.updateHolder(c[83],D)
A=c[917]
Am=c[401]
A4=c[772]
B3=c[377]
B4=c[362]
B5=c[712]
B6=c[556]
An=c[407]
Q=c[291]
Y=c[345]
B7=c[288]
B8=c[346]
A5=c[251]
F=c[279]
Ao=c[272]
B9=c[523]
Ba=c[931]
Bb=c[832]
Bc=c[639]
Bd=c[430]
Be=c[9]
Bf=c[579]
Bg=c[425]
R=c[290]
Bh=c[207]
Z=c[408]
Bi=c[250]
Ap=c[774]
A6=c[108]
I=c[884]
Bj=c[636]
A_=c[815]
Aq=c[580]
Bk=c[448]
S=c[148]
Ar=c[921]
Bl=c[641]
Bm=c[816]
A7=c[186]
As=c[455]
Bn=c[157]
A0=c[217]
G=c[821]
Bo=c[829]
Bp=c[287]
Bq=c[702]
At=c[305]
Br=c[831]
Bs=c[533]
Bt=c[331]
A1=c[838]
Bu=c[499]
A2=c[647]
Bv=c[692]
Au=c[171]
Bw=c[204]
Bx=c[226]
By=c[195]
W=c[289]
Bz=c[315]
BA=c[511]
BB=c[561]
BC=c[555]
Av=c[519]
BD=c[357]
BE=c[564]
Aw=c[565]
BF=c[742]
Ax=c[242]
BG=c[397]
A8=c[442]
BH=c[897]
BI=c[927]
BJ=c[349]
BK=c[486]
BL=c[249]
BM=c[932]
BN=c[697]
BO=c[595]
BP=c[382]
Ay=c[227]
BQ=c[225]
BR=c[224]
BS=c[935]
Az=c[336]
BT=c[373]
BU=c[895]
AA=c[350]
L=c[126]
M=c[656]
BV=c[273]
BW=c[446]
AB=c[229]
BX=c[390]
BY=c[468]
D.HA.prototype={
gaW2(){var w,v=this,u=!0
if(v.b.length===0){w=v.d
if(!w.gby(w)){u=v.e
u=u.gby(u)||v.f.length!==0}}return u},
gaR3(){var w=this.d.h(0,"titulo")
return C.b.q(B.n(w==null?"":w))},
ganA(){var w=this.d.h(0,"resumo")
return C.b.q(B.n(w==null?"":w))},
gaR2(){var w=this.d.h(0,"contexto")
return C.b.q(B.n(w==null?"":w))},
gc8z(){var w,v,u,t,s,r=B.a([],x.c6),q=x.g.a(this.d.h(0,"ramos"))
q=J.aj(q==null?C.d6:q)
w=x.f
while(q.t()){v=q.gC(q)
if(w.b(v)){u=J.P(v)
t=u.h(v,"titulo")
t=C.b.q(B.n(t==null?"":t))
s=D.Ab(u.h(v,"itens"))
u=u.h(v,"nota")
r.push(new B.aQF(s,C.b.q(B.n(u==null?"":u)),t))}}q=x.aQ
r=B.G(new B.R(r,new D.b7S(),q),q.i("K.E"))
return r},
gaW7(){var w,v,u,t,s,r=B.a([],x.bt),q=x.g.a(this.d.h(0,"termos"))
q=J.aj(q==null?C.d6:q)
w=x.f
while(q.t()){v=q.gC(q)
if(w.b(v)){u=J.P(v)
t=u.h(v,"titulo")
if(t==null)t=u.h(v,"termo")
t=C.b.q(B.n(t==null?"":t))
s=u.h(v,"texto")
u=s==null?u.h(v,"definicao"):s
r.push(new B.ajZ(C.b.q(B.n(u==null?"":u)),t))}else if(C.b.q(B.n(v)).length!==0)r.push(new B.ajZ(C.b.q(B.n(v)),""))}q=x.aq
r=B.G(new B.R(r,new D.b7T(),q),q.i("K.E"))
return r},
gaR_(){var w=this.e.h(0,"titulo")
return D.ebq(B.n(w==null?"":w))},
gaq(){return this.a}}
D.atK.prototype={
gaIO(){var w=C.b.q(this.w)
if(this.x)return"ADCT, Art. "+w
return C.b.O(w.toLowerCase(),"art")?w:"Art. "+w},
gaJB(){if(this.x)return"ADCT"
var w=D.TU(this.w,!1)
return w.length===0?"":w.toUpperCase()},
gaFP(){var w=B.V("^[0-9]+",!0,!1,!1,!1).bp(D.TU(this.w,this.x))
w=w==null?null:w.b[0]
w=B.b9(w==null?"":w,null)
return w==null?0:w},
gawb(){var w=this.c.r
return w.length!==0?w:D.eHQ(this.f,this.w)},
A(d){var w,v=this,u=null,t=C.l.U(v.e,15,20)
switch(v.d){case"Ideia":w=new D.aLX(v.c,t,C.b.q(v.f).toLowerCase()+"-art"+D.TU(v.w,v.x),u)
break
case"Entenda":w=new D.aK1(v.c,t,v.r,v.gaIO(),v.gaJB(),v.gaFP(),v.gawb(),C.b.q(v.f).toLowerCase()+"-art"+D.TU(v.w,v.x),u)
break
case"Exemplo":w=new D.aKe(v.c,t,v.r,v.gaIO(),v.gaJB(),v.gaFP(),v.gawb(),C.b.q(v.f).toLowerCase()+"-art"+D.TU(v.w,v.x),u)
break
case"Pegadinhas":w=new D.aOv(v.c,t,u)
break
default:w=C.b9
break}return w}}
D.a4T.prototype={
A(d){var w=null,v=C.l.U(this.e,15,20),u=this.c,t=x.p,s=B.a([B.d(u,w,w,w,w,w,A.e82,w,w,w),C.L],t)
if(this.d)C.c.v(s,B.a([A.dON,C.aa,B.d("Buscando o conte\xfado deste artigo.",w,w,w,w,w,B.af(w,w,C.f,w,w,w,w,w,w,w,w,v,w,w,C.S,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],t))
else s.push(B.d("Conte\xfado de estudo ainda n\xe3o cadastrado para este artigo. O texto completo est\xe1 na aba Artigo.",w,w,w,w,w,B.af(w,w,C.f,w,w,w,w,w,w,w,w,v,w,w,C.S,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w))
return B.x(s,C.n,new B.z("aviso-conteudo-estudo-"+u,x.O),C.d,C.e,0,C.i)}}
D.aLX.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=B.ac(d,C.Y,x.w).w.a.a>=600,n=this.d,m=o?4:3,l=o?21:19,k=C.l.U(n+m,18,l),j=C.l.U(n,15,o?16:15.5)
n=B.a([C.o.j(0.24),I.kY],x.W)
m=B.r(22)
l=B.ah(C.o.j(0.42),1)
w=B.cW(0,B.N4(90,!0,p,new B.z("ideia-brilho-painel-"+this.e,x.O),!1,!1),p,0,0,0)
v=o?A8.qF:A.Mr
u=o?42:38
t=o?42:38
s=C.o.j(0.18)
r=B.r(14)
q=x.p
u=B.M(B.a([B.t(p,B.ak(C.km,C.bP,p,p,p,o?23:21),C.h,p,p,new B.u(s,p,p,r,p,p,C.k),p,t,p,p,p,p,p,u),C.W,A.b7C],q),C.j,p,C.d,C.e,0,p,p)
t=o?16:14
s=this.c
t=B.a([u,new B.ab(p,t,p,p),E.jO(s.b,p,p,B.af(p,p,C.f,p,p,p,p,p,p,p,p,k,p,p,C.a_,p,1.42,!0,p,p,p,p,p,p,p,p),p)],q)
u=s.c
if(u.length!==0)C.c.v(t,B.a([C.y,E.jO(u,p,p,B.af(p,p,H.k6,p,p,p,p,p,p,p,p,j,p,p,C.S,p,1.55,!0,p,p,p,p,p,p,p,p),p)],q))
return B.t(p,new B.aN(C.V,p,C.a0,C.t,B.a([w,new B.B(v,B.x(t,C.n,p,C.d,C.e,0,C.i),p)],q),p),C.a3,p,p,new B.u(p,p,l,m,p,new B.aZ(C.aP,C.b5,C.R,n,p,p),C.k),p,p,A.f7f,p,p,p,p,p)}}
D.aK1.prototype={
A(d){var w,v,u,t,s,r,q,p,o=this,n=null,m="tabela",l=o.c,k=l.gaR3().length!==0?l.gaR3():l.a,j=l.ganA().length!==0&&l.ganA()!==l.c?l.ganA():"",i=k.length===0?o.f:k,h=l.d,g=B.a([new D.hx("Central",l.b,l.c,C.r,C.fH,D.Ab(h.h(0,"destaques")),n,C.r)],x.U)
if(l.gaR2().length!==0)g.push(new D.hx("Contexto","Onde este artigo mora",l.gaR2(),C.r,C.aO,C.r,n,C.r))
if(D.Ab(h.h(0,"passos")).length!==0)g.push(new D.hx("Passo a passo","A ordem de conferir o caso","Sem pular etapa, do fato ate a consequencia.",D.Ab(h.h(0,"passos")),At.lf,C.r,n,D.Ab(h.h(0,"fluxo"))))
if(D.b7Q(h.h(0,m))!=null)g.push(new D.hx("Tabela r\xe1pida",D.b7Q(h.h(0,m)).a,"",C.r,C.O2,C.r,D.b7Q(h.h(0,m)),C.r))
for(w=l.gc8z(),v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u){t=w[u]
s=t.a
r=J.P(s)
q=r.gae(s)?"":r.gN(s)
s=r.gD(s)<=1?C.r:r.fg(s,1)
g.push(new D.hx(t.c,q,t.b,s,n,C.r,n,C.r))}if(D.Ab(h.h(0,"partes")).length!==0)g.push(new D.hx("Partes do artigo","Cada parte no seu papel","",D.Ab(h.h(0,"partes")),C.i1,C.r,n,C.r))
if(l.gaW7().length!==0){h=B.a([],x.s)
for(l=l.gaW7(),w=l.length,u=0;u<l.length;l.length===w||(0,B.I)(l),++u){p=l[u]
v=p.b
s=p.a
h.push(v.length===0?s:v+": "+s)}g.push(new D.hx("Palavras do artigo","Sem juridiqu\xeas",y.j,h,N.le,C.r,n,C.r))}return D.O9(o.x,o.d,"Entenda",o.y,n,o.e,!0,o.w,g,j,n,o.f,o.r,i)}}
D.aKe.prototype={
A(d){var w,v,u,t,s,r=this,q=r.c,p=q.gaR_().length!==0?q.gaR_():"Exemplo do "+r.f,o=r.w,n=q.a
if(n.length===0)n=r.f
w=r.f
v=r.x
u=r.y
t=q.e
s=t.h(0,"texto")
return D.O9(v,r.d,"Exemplo",u,new D.OC(o,p,v,w,u,null),r.e,!1,o,B.a([new D.hx("Cena",p,D.ebq(B.n(s==null?"":s)),C.r,C.du,D.Ab(t.h(0,"destaques")),null,D.Ab(t.h(0,"fluxo"))),new D.hx("Como o artigo decide",q.b,q.c,C.r,C.c0,C.r,D.b7Q(t.h(0,"tabela")),C.r)],x.U),"",null,w,r.r,n)}}
D.aOv.prototype={
A(d){var w,v,u,t,s=null
if(this.c.f.length===0)return new D.a4T("Pegadinhas",!1,this.d,s)
w=B.a([C.o.j(0.24),I.kY],x.W)
v=B.r(22)
u=B.ah(C.o.j(0.42),1)
t=x.p
return B.x(B.a([B.t(s,B.x(B.a([B.M(B.a([B.t(s,A.brP,C.h,s,s,new B.u(C.o.j(0.18),s,s,B.r(14),s,s,C.k),s,42,s,s,s,s,s,42),C.W,A.b95],t),C.j,s,C.d,C.e,0,s,s),C.aa,A.emH,C.N,A.epJ],t),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new B.u(s,s,u,v,s,new B.aZ(C.aP,C.b5,C.R,w,s,s),C.k),s,s,s,s,C.ei,s,s,s),C.L,B.dq(new D.csw(this))],t),C.ax,A.fdp,C.d,C.e,0,C.i)}}
D.OC.prototype={
gQ6(){var w=this.r
return w==null?"cp-art"+this.c:w},
gaIN(){var w=this.f
return w==null?"artigo "+this.c:w},
A(d){var w,v,u,t,s,r,q,p,o,n,m=this,l=null,k=m.e
if(k==null)k=D.eMa(m.c)
w=m.gaIN()
v=m.d
u=m.gQ6()
t=x.O
s=B.r(24)
r=B.ah(C.bP.j(0.48),1.2)
q=B.a([new B.bt(0,C.ar,C.B.j(0.34),C.h_,26),new B.bt(0,C.ar,C.o.j(0.13),C.h0,30)],x.V)
p=m.gQ6()
o=B.r(17)
n=x.p
return B.bz(l,l,l,B.t(l,B.t(l,B.x(B.a([B.dq(new D.bjB(m,k)),new D.qk(B.t(l,B.M(B.a([B.t(C.v,A.bq6,C.h,l,l,new B.u(C.o.j(0.16),l,l,B.r(12),l,l,C.k),l,38,l,l,l,l,l,38),C.W,B.a0(B.x(B.a([B.d(v,l,l,l,l,l,A.dVG,l,l,l),C.cD,A.eok],n),C.n,l,C.d,C.e,0,C.i),1)],n),C.n,l,C.d,C.e,0,l,l),C.h,l,l,A.aKj,l,l,l,l,A.b5b,l,l,l),1,l)],n),C.ax,l,C.d,C.e,0,C.i),C.a3,l,l,new B.u(C.M,l,l,o,l,l,C.k),l,l,new B.z("moldura-cena-exemplo-"+p,t),l,l,l,l,l),C.h,l,l,new B.u(C.x,l,r,s,q,l,C.k),l,l,new B.z("exemplo-imagem-"+u,t),l,C.dL,l,l,l),!1,l,l,l,!1,l,!1,l,l,l,l,l,l,l,!0,l,l,l,"Imagem do exemplo pr\xe1tico do "+w+": "+v,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,C.a8,l)},
gaq(){return this.d}}
D.hx.prototype={
gaq(){return this.a}}
D.bK2.prototype={
gaq(){return this.a}}
D.aeB.prototype={
A(d){if(B.ac(d,C.aB,x.w).w.ax)return B.pi(this.c,C.t,null)
return B.pi(B.kB(new D.bU6(),this.c,C.aE,BG.it,null,new B.b_(1.14,1,x.X),x.i),C.t,null)}}
D.avZ.prototype={
goW(){var w=this.ay
return w==null?"cp-art"+this.c:w},
gaw8(){var w=this.as
return w==null?"Art. "+this.c+"\xba":w},
gawa(){var w=this.ax
return w==null?D.eHR(this.c):w},
gvB(){var w=B.a7(this.d.toLowerCase(),"\xe7","c")
w=B.a7(w,"\xe3","a")
return B.a7(w," ","-")},
gbQ8(){var w=this.r
return w.length+C.c.cf(w,0,new D.bf4())},
A(d){return B.dq(new D.bf5(this))},
bKl(){var w=this,v=null,u=new D.bf2(),t=w.goW(),s=w.gvB(),r=B.r(999),q=B.ah(C.c6.j(0.45),1)
return new B.bZ(C.ab,v,v,B.df(C.ab,B.t(v,B.M(B.a([u.$2(C.i1,"Mapa"),C.W,u.$2(C.fH,""+w.r.length+" ramos"),C.W,u.$2(Bq.yn,""+w.gbQ8()+" elementos")],x.p),C.j,v,C.d,C.H,0,v,v),C.h,v,v,new B.u(U.ow,v,q,r,v,v,C.k),v,v,new B.z("resumo-folha-"+t+"-"+s,x.O),v,Bm.oG,v,v,v),C.h,C.aU),v)},
bIi(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=null,i=k.r[d],h=k.goW(),g=k.gvB(),f=B.r(8)
f=B.t(j,B.d(i.a,j,j,j,j,j,A.dYN,j,j,j),C.h,j,j,new B.u(C.q5,j,j,f,j,j,C.k),j,j,j,j,B5.xY,j,j,j)
w=i.f
v=x.p
w=B.a([B.M(B.a([new B.bP(1,C.ao,f,j),C.ah,new B.B(Bt.m1,B.ak(w==null?G.abK[C.m.a4(d,6)]:w,C.c6,j,j,j,22),j)],v),C.n,j,C.d,C.e,0,j,j)],v)
f=i.b
u=f.length
if(u!==0){t=k.w
C.c.v(w,B.a([Bk.fc,B.d(f,j,j,j,j,j,B.af(j,j,C.c6,j,j,j,j,j,j,j,j,u>42?C.l.U(t,14,17)+2:C.l.U(t,14,17)+4,j,j,C.a_,j,1.12,!0,j,j,j,j,j,j,j,j),j,j,j)],v))}f=i.c
if(f.length!==0)C.c.v(w,B.a([C.ak,E.jO(f,j,j,B.af(j,j,C.a5,j,j,j,j,j,j,j,j,C.l.U(k.w,14,17),j,j,C.S,j,1.45,!0,j,j,j,j,j,j,j,j),j)],v))
f=i.r
if(f.length!==0)w.push(k.brT(f))
f=i.d
if(J.ch(f))w.push(C.N)
for(u=f.length,t=k.w,s=x.k,r=0;r<f.length;f.length===u||(0,B.I)(f),++r){q=f[r]
p=C.b.ck(q,":")
if(p>2&&p<=42){o=C.b.Z(q,0,p)
n=C.l.U(t,14,17)
m=C.b.q(C.b.aC(q,p+1))
l=C.l.U(t,14,17)
o=B.a([new B.bq(o+": ",j,j,C.a7,j,j,j,j,j,j,new B.o(!0,C.c6,j,j,j,j,n-1,C.a_,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,j,j,j)),new B.bq(m,j,j,C.a7,j,j,j,j,j,j,new B.o(!0,C.a5,j,j,j,j,l-1,C.S,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,j,j,j))],s)
o=B.eQ(new B.bq(j,o,j,C.a7,j,j,j,j,j,j,j),j,j,j,j,j)}else{o=C.l.U(t,14,17)
o=E.jO(q,j,j,new B.o(!0,C.a5,j,j,j,j,o-1,C.S,j,j,j,j,1.45,j,j,j,j,j,j,j,j,j,j,j,j,j),j)}w.push(new B.B(Bo.M1,new B.aV(C.F,C.d,C.e,C.n,j,C.i,j,0,B.a([A.dfq,C.P,new B.aO(1,C.Q,o,j)],v),j),j))}f=i.x
if(f.length!==0)w.push(k.bqa(f))
f=i.w
if(f!=null)w.push(k.bd5(f))
return B.x(w,C.n,new B.z("ramo-folha-"+h+"-"+g+"-"+(d+1),x.O),C.d,C.e,0,C.i)},
brT(d){var w,v,u,t,s,r,q=null,p=this.goW(),o=this.gvB(),n=B.a([],x.p)
for(w=d.length,v=this.w,u=0;u<d.length;d.length===w||(0,B.I)(d),++u){t=d[u]
s=new B.ap(6,6)
r=C.l.U(v,14,17)
n.push(B.t(q,B.d(t,q,q,q,q,q,new B.o(!0,C.q5,q,q,q,q,r-2,C.a_,q,q,q,q,1.3,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q),C.h,q,q,new B.u(G.jx,q,q,new B.aC(s,s,s,s),q,q,C.k),q,q,q,q,A.MG,q,q,q))}return new B.B(BW.ue,B.cv(C.aA,n,C.aM,new B.z("grifos-folha-"+p+"-"+o,x.O),7,7),q)},
bqa(d){var w,v,u,t,s,r,q,p,o=null,n=this.goW(),m=this.gvB(),l=x.p,k=B.a([],l)
for(w=this.w,v=0;v<d.length;v=s){u=new B.ap(12,12)
t=new B.as(C.c6.j(0.5),1,C.C,-1)
s=v+1
r=B.t(C.v,B.d(""+s,o,o,o,o,o,A.Td,o,o,o),C.h,o,o,G.tv,o,22,o,o,o,o,o,22)
q=d[v]
p=C.l.U(w,14,17)
u=B.a([B.t(o,new B.aV(C.F,C.d,C.e,C.n,o,C.i,o,0,B.a([r,A_.jN,new B.aO(1,C.Q,B.d(q,o,o,o,o,o,new B.o(!0,C.a5,o,o,o,o,p-1,C.S,o,o,o,o,1.4,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o),o)],l),o),C.h,o,o,new B.u(U.ow,o,new B.br(t,t,t,t),new B.aC(u,u,u,u),o,o,C.k),o,o,o,o,BU.D0,o,o,o)],l)
if(v<d.length-1)u.push(A.dgr)
C.c.v(k,u)}return new B.B(Av.qA,B.x(k,C.ax,new B.z("fluxo-folha-"+n+"-"+m,x.O),C.d,C.e,0,C.i),o)},
bd5(d){var w,v,u,t,s,r,q=this,p=null,o=new D.bf3(q),n=q.goW(),m=q.gvB(),l=B.d(d.a,p,p,p,p,p,B.af(p,p,C.c6,p,p,p,p,p,p,p,p,C.l.U(q.w,14,17),p,p,C.a_,p,1.3,!0,p,p,p,p,p,p,p,p),p,p,p),k=B.r(12),j=Bn.bK3(C.c6.j(0.45)),i=x.p,h=B.a([],i)
for(w=d.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u)h.push(o.$2$cabecalho(w[u],!0))
h=B.a([new A7.k3(A.aKu,h)],x.aY)
for(w=d.c,v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u){t=w[u]
s=B.a([],i)
for(r=J.aj(t);r.t();)s.push(o.$1(r.gC(r)))
h.push(new A7.k3(A.aKN,s))}return new B.B(Av.qA,B.x(B.a([l,C.N,B.dL(k,A7.ZE(j,h,p,As.uy,As.aun),C.a3,p)],i),C.ax,new B.z("tabela-folha-"+n+"-"+m,x.O),C.d,C.e,0,C.i),p)}}
D.aK6.prototype={
aK(d,e){var w,v,u
$.aG()
w=B.b3()
w.r=C.c6.gB(0)
w.c=2
w.d=C.bM
for(v=e.b,u=0;u<v;){d.bL(new B.v(1,u),new B.v(1,C.m.U(u+5,0,v)),w)
u+=10}},
cK(d){return!1}}
D.aSy.prototype={
aK(d,e){var w,v,u
$.aG()
w=B.b3()
w.r=C.c6.gB(0)
w.c=2
w.d=C.bM
v=e.b
u=v/2
d.bL(new B.v(0,u),new B.v(4,u),w)
d.bL(new B.v(7,u),new B.v(11,u),w)
d.bL(new B.v(11,u),new B.v(15,1),w)
d.bL(new B.v(11,u),new B.v(15,v-1),w)},
cK(d){return!1}}
D.FC.prototype={
R(){return"TipoGrifoPronto."+this.b}}
D.ax9.prototype={
R(){return"ImportanciaGrifoPronto."+this.b}}
D.bd.prototype={}
D.I3.prototype={}
D.axi.prototype={
A(d){var w,v,u,t,s,r,q=null,p=this.c,o=p?C.bq:C.f,n=B.ac(d,C.aB,x.w).w.ax,m=p?"Grifo pronto ativado. Toque para desativar.":"Ativar grifo pronto deste artigo",l=p?C.bq.j(0.16):C.xs,k=B.r(999),j=B.r(999),i=B.r(999),h=B.ah(p?C.bq.j(0.75):C.f.j(0.12),1),g=p?A.a24:C.nn
g=B.ak(g,o.j(p?1:0.72),q,q,q,17)
w=B.d("Grifo pronto",q,1,C.w,q,q,B.af(q,q,o.j(p?1:0.82),q,q,q,q,q,q,q,q,13,q,q,C.a_,q,1.1,!0,q,q,q,q,q,q,q,q),q,q,q)
v=n?C.a1:Z.e4
u=p?C.bq:C.f.j(0.18)
t=B.r(999)
s=n?C.a1:Z.e4
r=p?C.aG:C.ab
return B.bz(q,!0,q,B.aY(!1,C.G,!0,k,B.aB(!1,j,!0,B.t(q,B.M(B.a([g,C.iI,new B.bP(1,C.ao,w,q),A_.jN,B.iF(q,AZ.dNs(r,B.t(q,q,C.h,q,q,new B.u(p?A.YR:C.f,q,q,q,q,q,C.ag),q,18,q,q,q,q,q,18),C.aE,s),q,C.aE,new B.u(u,q,q,t,q,q,C.k),v,q,24,A.f9O,q,Bj.My,q,42)],x.p),C.j,q,C.d,C.H,0,q,q),C.h,q,Br.Bk,new B.u(q,q,h,i,q,q,C.k),q,q,q,q,A.b3T,q,q,q),q,!0,q,q,q,q,A.f9W,q,q,q,q,q,q,this.d,q,q,q,q,q,q,q),C.h,l,0,q,q,q,q,q,C.T),!1,q,q,q,!1,q,!1,q,q,q,q,q,q,q,q,q,q,q,m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,p,q,q,C.a8,q)}}
D.axT.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=this.c
if(i.length===0)return C.b9
w=B.a([],x.h)
for(v=i.length,u=0;t=i.length,u<t;i.length===v||(0,B.I)(i),++u){t=i[u].a.b
if(!C.c.k(w,t))w.push(t)}v=x.p
t=B.M(B.a([A.buy,A_.jN,B.a0(B.d("Grifo pronto ("+t+")",j,j,j,j,j,Bd.jq,j,j,j),1)],v),C.j,j,C.d,C.e,0,j,j)
s=B.d("Cada cor diz o papel do trecho na regra. Toque num termo grifado ou numa anota\xe7\xe3o para abrir o detalhe.",j,j,j,j,j,B.af(j,j,C.f.j(0.68),j,j,j,j,j,j,j,j,13,j,j,j,j,1.45,!0,j,j,j,j,j,j,j,j),j,j,j)
r=B.a([],v)
for(q=w.length,u=0;u<w.length;w.length===q||(0,B.I)(w),++u){p=w[u]
r.push(D.aYM(D.bRY(p),D.adK(p)))}t=B.a([t,C.dP,s,C.y,B.cv(C.aA,r,C.aM,j,7,7),C.N],v)
for(s=x.O,o=0;o<i.length;++o){r=new B.ap(16,16)
q=i[o].a.b
n=new B.ap(999,999)
n=B.t(j,j,C.h,j,j,new B.u(D.adK(q),j,j,new B.aC(n,n,n,n),j,j,C.k),j,48,j,j,j,j,j,5)
q=B.a([D.aYM(D.bRY(q),D.adK(q)),D.aYM(D.dPg(i[o].a.c),C.f)],v)
m=i[o].a
l=B.d(m.a,j,j,j,j,j,A.e7a,j,j,j)
k=C.f.j(0.74)
t.push(B.aB(!1,new B.aC(r,r,r,r),!0,new B.B(C.m0,new B.aV(C.F,C.d,C.e,C.n,j,C.i,j,0,B.a([n,C.W,new B.aO(1,C.Q,B.x(B.a([new B.pT(C.aA,6,6,C.aM,q,j),C.dP,l,C.ad,B.d(m.d,j,j,j,j,j,new B.o(!0,k,j,j,j,j,13.5,j,j,j,j,j,1.5,j,j,j,j,j,j,j,j,j,j,j,j,j),j,j,j)],v),C.n,j,C.d,C.e,0,C.i),j)],v),j),j),j,!0,j,j,j,j,new B.z("grifo-pronto-item-"+o,s),j,j,j,j,j,j,new D.bl6(this,o),j,j,j,j,j,j,j))}return B.x(t,C.n,A.feI,C.d,C.e,0,C.i)}}
D.qk.prototype={
A(d){var w,v
if(B.ac(d,C.aB,x.w).w.ax)return this.c
w=Math.min(this.d,8)*70
v=520+w
return B.kB(new D.bcs(),this.c,new B.fD(w/v,1,C.aE),B.cA(0,0,v,0,0),null,new B.b_(0,1,x.X),x.i)},
gm0(){return this.d}}
D.Yq.prototype={
K(){return new D.aPC(null,null)}}
D.aPC.prototype={
gqi(){var w,v=this,u=v.d
if(u===$){w=B.cs(null,A.b2k,null,1,null,v)
v.d!==$&&B.bb()
v.d=w
u=w}return u},
bb(){var w,v,u=this
u.bR()
w=u.c
w.toString
if(B.ac(w,C.aB,x.w).w.ax){w=u.gqi()
w.b_(0)
w.sB(0,0)}else{w=u.gqi()
v=w.r
if(!(v!=null&&v.a!=null))w.wU(0,!0)}},
p(){this.gqi().p()
this.b69()},
A(d){return B.dn(this.gqi(),new D.cve(this),this.a.c,null)}}
D.apd.prototype={
p(){var w=this,v=w.au$
if(v!=null)v.W(0,w.gcW())
w.au$=null
w.a5()},
bf(){this.bU()
this.bT()
this.cX()}}
D.atN.prototype={
A(d){var w,v,u,t,s=this,r=null,q=L.b_a(s.c),p=C.l.U(s.e,15,20)
if(q===1)return new D.atL(s.d,p,r)
if(q===7)return new D.atM(s.d,p,r)
w=M.alt.h(0,q)
if(w==null)return C.b9
v=""+q
u=s.d
switch(u){case"Ideia":t=new D.aLW(w,p,r)
break
case"Entenda":t=new D.agM(w,p,r)
break
case"Explica\xe7\xe3o":t=new D.agM(w,p,r)
break
case"Exemplo":t=new D.aKd(w,p,r)
break
case"Termos":t=D.e5n("termos-piloto-cp-art"+v,w,p,N.le,w.at,"Cada termo aparece no artigo ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.","TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas")
break
case"Diferen\xe7as":t=new D.aJk(w,p,r)
break
case"Pegadinhas":t=D.e5n("pegadinhas-piloto-cp-art"+v,w,p,A.E6,w.ay,"As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir a Explica\xe7\xe3o.","PEGADINHAS DO ARTIGO","Onde a banca tenta confundir")
break
default:t=C.b9
break}return new D.aK2(t,new B.z("piloto-cp-"+v+"-"+u,x.O))}}
D.aLW.prototype={
A(d){var w=this.c
return new D.aHk(this.d,w.a,"IDEIA CENTRAL",w.c,w.d,null)}}
D.aHk.prototype={
A(d){var w,v,u,t,s,r,q,p,o,n=this,m=null,l=B.ac(d,C.Y,x.w).w.a.a>=600,k=n.c,j=l?4:3,i=l?21:19,h=C.l.U(k+j,18,i),g=C.l.U(k,15,l?16:15.5)
k=""+n.d
j=x.O
i=B.a([C.o.j(0.24),I.kY],x.W)
w=B.r(22)
v=B.ah(C.o.j(0.42),1)
u=B.cW(0,B.N4(90,!0,m,new B.z("ideia-brilho-painel-inicio-art"+k,j),!1,!1),m,0,0,0)
t=l?A8.qF:A.Mr
s=l?42:38
r=l?42:38
q=C.o.j(0.18)
p=B.r(14)
o=x.p
s=B.M(B.a([B.t(m,B.ak(C.km,C.bP,m,m,m,l?23:21),C.h,m,m,new B.u(q,m,m,p,m,m,C.k),m,r,m,m,m,m,m,s),C.W,B.a0(B.d(n.f,m,m,m,m,m,A.wq,m,m,m),1)],o),C.j,m,C.d,C.e,0,m,m)
r=l?16:14
return B.t(m,new B.aN(C.V,m,C.a0,C.t,B.a([u,new B.B(t,B.x(B.a([s,new B.ab(m,r,m,m),E.jO(n.r,m,m,B.af(m,m,C.f,m,m,m,m,m,m,m,m,h,m,m,C.a_,m,1.42,!0,m,m,m,m,m,m,m,m),m),C.y,E.jO(n.w,m,m,B.af(m,m,H.k6,m,m,m,m,m,m,m,m,g,m,m,C.S,m,1.55,!0,m,m,m,m,m,m,m,m),m)],o),C.n,m,C.d,C.e,0,C.i),m)],o),m),C.a3,m,m,new B.u(m,m,v,w,m,new B.aZ(C.aP,C.b5,C.R,i,m,m),C.k),m,m,new B.z("ideia-card-unico-vermelho-art"+k,j),m,m,m,m,m)}}
D.agM.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=this.c,n=x.s,m=B.a([],n)
for(w=o.w,v=w.length,u=0;u<v;++u){t=w[u]
m.push(t.a+": "+t.b)}w=B.a([],n)
for(v=o.z,u=0;u<4;++u){s=v[u]
w.push(s.a+": "+s.b)}m=B.a([new D.hx("Central",o.c,o.d,C.r,C.fH,C.r,p,C.r),new D.hx("Passo a passo",o.f,"A ordem de conferir o caso, sem pular etapa.",m,At.lf,C.r,p,C.r),new D.hx("Desmontando o artigo",o.x,o.y,w,C.jE,C.r,p,C.r)],x.U)
for(w=o.e,v=w.length,u=0;u<v;++u){r=w[u]
m.push(new D.hx(r.a,r.b,r.c,C.r,p,C.r,p,C.r))}n=B.a([],n)
for(w=o.at,u=0;u<4;++u){q=w[u]
n.push(q.a+": "+q.b)}m.push(new D.hx("Palavras do artigo","Sem juridiqu\xeas",y.j,n,N.le,C.r,p,C.r))
return D.O9(p,this.d,"Entenda",p,p,"C\xf3digo Penal",!0,o.a,m,o.r,p,p,p,o.b)}}
D.aKd.prototype={
A(d){var w,v,u,t,s=null,r=this.c,q=r.a,p=r.Q,o=B.a([],x.s)
for(w=r.e,v=w.length,u=0;u<v;++u){t=w[u]
o.push(t.a+": "+t.b+" "+t.c)}return D.O9(s,this.d,"Exemplo",s,new D.OC(q,p,s,s,s,s),"C\xf3digo Penal",!1,q,B.a([new D.hx("Cena",p,r.as,C.r,C.du,C.r,s,C.r),new D.hx("Como o artigo decide",r.c,r.d,C.r,C.c0,C.r,s,C.r),new D.hx("Aplica\xe7\xe3o parte por parte","Onde a cena encosta no artigo","Cada parte abaixo mostra o papel dela quando a cena acontece.",o,C.i1,C.r,s,C.r)],x.U),"",s,s,s,r.b)}}
D.aMV.prototype={
A(d){var w,v,u,t,s,r=this,q=x.p,p=B.a([],q)
for(w=r.x,v=w.length,u=r.d,t=0;t<v;++t){s=w[t]
p.push(new D.afo(u,s.a,s.b,null))}return B.x(B.a([new D.afi(r.w,r.e,r.f,r.r,null),C.L,new D.ahE(p,null)],q),C.ax,new B.z(r.y,x.O),C.d,C.e,0,C.i)},
gaq(){return this.f}}
D.aJk.prototype={
A(d){var w,v,u,t=this.c,s=x.p,r=B.a([A.fij,C.L],s)
for(w=t.ax,v=this.d,u=0;u<2;++u)C.c.v(r,B.a([new D.aHY(w[u],v,null),C.aa],s))
return B.x(r,C.ax,new B.z("diferencas-piloto-cp-art"+t.a,x.O),C.d,C.e,0,C.i)}}
D.aHY.prototype={
A(d){var w=null,v=B.r(22),u=B.ah(C.f.j(0.1),1),t=this.c,s=this.d,r=t.b,q=t.c,p=x.p
return B.t(w,B.x(B.a([B.d(t.a,w,w,w,w,w,A.awY,w,w,w),C.aa,new D.ahE(B.a([D.e4R(s,r.b,r.a),D.e4R(s,q.b,q.a)],p),w),C.y,B.d(t.d,w,w,w,w,w,B.af(w,w,H.k6,w,w,w,w,w,w,w,w,s,w,w,C.S,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],p),C.ax,w,C.d,C.e,0,C.i),C.h,w,w,new B.u(C.x,w,u,v,w,w,C.k),w,w,w,w,C.ei,w,w,w)}}
D.afi.prototype={
A(d){var w=this,v=null,u=B.a([C.o.j(0.24),I.kY],x.W),t=B.r(22),s=B.ah(C.o.j(0.42),1),r=C.o.j(0.18),q=B.r(14),p=x.p
return B.t(v,B.x(B.a([B.M(B.a([B.t(v,B.ak(w.c,C.bP,v,v,v,23),C.h,v,v,new B.u(r,v,v,q,v,v,C.k),v,42,v,v,v,v,v,42),C.W,B.a0(B.d(w.d,v,v,v,v,v,A.wq,v,v,v),1)],p),C.j,v,C.d,C.e,0,v,v),C.aa,B.d(w.e,v,v,v,v,v,A.U3,v,v,v),C.N,B.d(w.f,v,v,v,v,v,A.avz,v,v,v)],p),C.n,v,C.d,C.e,0,C.i),C.h,v,v,new B.u(v,v,s,t,v,new B.aZ(C.aP,C.b5,C.R,u,v,v),C.k),v,v,v,v,C.ei,v,v,v)},
gaq(){return this.e}}
D.ahE.prototype={
A(d){return B.dq(new D.cf0(this))}}
D.afo.prototype={
A(d){var w=null,v=B.r(20),u=C.f.j(0.09)
u=B.ah(u,1)
return B.t(w,B.x(B.a([B.d(this.d,w,w,w,w,w,A.awR,w,w,w),C.N,E.jO(this.e,w,w,B.af(w,w,H.k6,w,w,w,w,w,w,w,w,this.c,w,w,C.S,w,1.5,!0,w,w,w,w,w,w,w,w),w)],x.p),C.n,w,C.d,C.e,0,C.i),C.h,w,w,new B.u(I.kY,w,u,v,w,w,C.k),w,w,w,w,C.ei,w,w,w)},
gaq(){return this.d}}
D.aK2.prototype={
A(d){if(B.ac(d,C.aB,x.w).w.ax)return this.c
return B.kB(new D.c35(),this.c,C.aE,C.hb,null,new B.b_(0,1,x.X),x.i)}}
D.atL.prototype={
A(d){var w,v=null,u=C.l.U(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new D.aLY(u,v)
break
case"Entenda":w=new D.agN(u,v)
break
case"Explica\xe7\xe3o":w=new D.agN(u,v)
break
case"Exemplo":w=new D.aKf(u,v)
break
case"Termos":w=new D.an7(u,v)
break
case"Diferen\xe7as":w=new D.aJl(u,v)
break
case"Pegadinhas":w=new D.aOw(u,v)
break
default:w=C.b9
break}return new D.agD(w,new B.z("piloto-cp-art1-"+t,x.O))}}
D.atM.prototype={
A(d){var w,v=null,u=C.l.U(this.d,15,20),t=this.c
switch(t){case"Ideia":w=new D.aLZ(u,v)
break
case"Entenda":w=new D.agO(u,v)
break
case"Explica\xe7\xe3o":w=new D.agO(u,v)
break
case"Exemplo":w=new D.aKg(u,v)
break
case"Termos":w=new D.an8(u,v)
break
case"Diferen\xe7as":w=new D.aJm(u,v)
break
case"Pegadinhas":w=new D.aOx(u,v)
break
default:w=C.b9
break}return new D.agD(w,new B.z("piloto-cp-art7-"+t,x.O))}}
D.lm.prototype={}
D.aLZ.prototype={
A(d){var w=C.c.gN(A.a5K)
return new D.afp(this.c,A.fcT,A.f84,w.c,w.d,"IDEIA CENTRAL",null)}}
D.agO.prototype={
A(d){var w,v,u,t=null,s=this.c,r=B.a([],x.U)
for(w=x.s,v=0;v<20;++v){u=A.a5K[v]
r.push(new D.hx(u.a,u.f,u.e,B.a(["Trecho: "+u.b,u.r],w),t,C.r,t,C.r))}r.push(A.dtB)
return D.O9(t,s,"Entenda",t,t,"C\xf3digo Penal",!0,7,r,"Parte por parte, na ordem do artigo, com o trecho original e a fun\xe7\xe3o de cada Inciso, Al\xednea e Par\xe1grafo. Comece pela central, o Caput, e des\xe7a.",new D.an8(s,t),t,t,"Extraterritorialidade")}}
D.aKg.prototype={
A(d){var w=null
return D.O9(w,this.c,"Exemplo",w,A.byP,"C\xf3digo Penal",!1,7,A.cjP,"Tr\xeas cenas, tr\xeas respostas. Mesmo cen\xe1rio, crime fora do Brasil. O que muda a resposta \xe9 em qual inciso a cena cai e se as condi\xe7\xf5es se juntam.",w,w,w,"Extraterritorialidade")}}
D.an8.prototype={
A(d){var w=this.c,v=x.p
return B.x(B.a([A.fip,C.L,new D.Sy(B.a([D.lk(C.bP,w,C.oR,"Aplica\xe7\xe3o da lei brasileira a crime cometido fora do territ\xf3rio nacional, nas hip\xf3teses que o artigo lista.","Extraterritorialidade"),D.lk(C.bV,w,C.ko,"A pessoa que praticou o crime. \xc9 dela que o artigo fala ao exigir entrada no Brasil ou ao tratar de absolvi\xe7\xe3o l\xe1 fora.","Agente"),D.lk(C.co,w,Ab.a2N,"A confian\xe7a que a sociedade deposita em documentos, moedas, selos e atos oficiais. Crime contra ela atinge essa confian\xe7a.","F\xe9 p\xfablica"),D.lk(Q.j_,w,C.uO,"Crime de destruir, no todo ou em parte, grupo nacional, \xe9tnico, racial ou religioso. No inciso I, s\xf3 entra quando o agente \xe9 brasileiro ou domiciliado no Brasil.","Genoc\xeddio"),D.lk(R.bE,w,AC.r0,"Acordo internacional pelo qual o Brasil se obrigou a reprimir determinado crime, como prev\xea o inciso II, al\xednea a.","Tratado ou conven\xe7\xe3o"),D.lk(W.hU,w,A.a2M,"Entrega de uma pessoa por um pa\xeds a outro para responder a processo ou cumprir pena. O artigo usa a ideia duas vezes: crime extradit\xe1vel em tese e extradi\xe7\xe3o n\xe3o pedida ou negada.","Extradi\xe7\xe3o"),D.lk(C.bP,w,A.boA,"A possibilidade jur\xeddica de punir. Se ela j\xe1 se extinguiu, por perd\xe3o l\xe1 fora ou outro motivo, a condi\xe7\xe3o do par\xe1grafo 2\xba falha.","Punibilidade"),D.lk(C.bV,w,A.boL,"Pedido formal do Ministro da Justi\xe7a exigido no par\xe1grafo 3\xba para a lei brasileira alcan\xe7ar o estrangeiro que atingiu brasileiro l\xe1 fora.","Requisi\xe7\xe3o do Ministro da Justi\xe7a")],v),null)],v),C.ax,A.fe_,C.d,C.e,0,C.i)}}
D.aJm.prototype={
A(d){var w=this.c
return B.x(B.a([A.azO,C.L,D.RS("Inciso I \xe9 extraterritorialidade incondicionada. Inciso II \xe9 condicionada.",C.bV,C.bP,w,"Qual \xe9 a for\xe7a de cada grupo?","S\xf3 alcan\xe7a com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba reunidas ao mesmo tempo.","Alcan\xe7a direto. Pelo par\xe1grafo 1\xba, mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.","Inciso II","Inciso I"),C.y,D.RS("Dentro do Brasil, a regra \xe9 a lei brasileira. Fora, ela \xe9 exce\xe7\xe3o listada.",R.bE,C.co,w,"Onde o crime foi cometido?","Crime praticado no estrangeiro s\xf3 fica sob a lei brasileira nas hip\xf3teses listadas.","Crime praticado no territ\xf3rio nacional fica sob a lei brasileira, como regra geral.","Extraterritorialidade, art. 7\xba","Territorialidade, art. 5\xba"),C.y,D.RS("A mesma absolvi\xe7\xe3o tem efeito oposto conforme o inciso da cena.",Q.j_,C.bP,w,"A pessoa j\xe1 foi absolvida l\xe1 fora. E agora?","A absolvi\xe7\xe3o l\xe1 fora quebra uma condi\xe7\xe3o do par\xe1grafo 2\xba e impede a aplica\xe7\xe3o.","A absolvi\xe7\xe3o no estrangeiro n\xe3o impede a puni\xe7\xe3o pela lei brasileira, par\xe1grafo 1\xba.","Caso do inciso II","Caso do inciso I"),C.y,D.RS("Num, o brasileiro \xe9 o agente. No outro, o brasileiro \xe9 a v\xedtima.",C.co,W.hU,w,"Quem \xe9 a v\xedtima e quem praticou?","Crime de estrangeiro contra brasileiro fora do Brasil, com condi\xe7\xf5es, extradi\xe7\xe3o n\xe3o pedida ou negada e requisi\xe7\xe3o do Ministro da Justi\xe7a.","Crime praticado por brasileiro no estrangeiro, com as condi\xe7\xf5es do par\xe1grafo 2\xba.","Par\xe1grafo 3\xba","Inciso II, al\xednea b")],x.p),C.ax,A.ffo,C.d,C.e,0,C.i)}}
D.aOx.prototype={
A(d){var w=this.c,v=x.p
return B.x(B.a([A.fir,C.L,new D.Sy(B.a([D.lk(Q.j_,w,A.bp3,"A lei brasileira n\xe3o alcan\xe7a qualquer crime no estrangeiro. S\xf3 as hip\xf3teses dos incisos I e II e o caso do par\xe1grafo 3\xba.","Nem todo crime l\xe1 fora entra"),D.lk(C.bP,w,A.boq,"Crime praticado por brasileiro \xe9 inciso II, al\xednea b. Sem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, a lei brasileira n\xe3o se aplica.","Brasileiro l\xe1 fora n\xe3o \xe9 autom\xe1tico"),D.lk(C.co,w,C.cb,"No inciso I, a absolvi\xe7\xe3o estrangeira n\xe3o impede. No inciso II, impede. Trocar os dois \xe9 a pegadinha cl\xe1ssica.","Absolvido l\xe1 fora: depende do inciso"),D.lk(R.bE,w,A.a2v,"O inciso II, al\xednea c, fala de aeronaves e embarca\xe7\xf5es brasileiras mercantes ou privadas, em territ\xf3rio estrangeiro e sem julgamento l\xe1. N\xe3o \xe9 qualquer aeronave em qualquer lugar.","Navio e avi\xe3o t\xeam recorte"),D.lk(W.hU,w,A.a2H,"No par\xe1grafo 3\xba, al\xe9m da v\xedtima brasileira, precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, da extradi\xe7\xe3o n\xe3o pedida ou negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.","V\xedtima brasileira n\xe3o basta"),D.lk(C.bV,w,C.uO,"No inciso I, al\xednea d, genoc\xeddio s\xf3 entra quando o agente for brasileiro ou domiciliado no Brasil.","Genoc\xeddio tem agente certo")],v),null)],v),C.ax,A.fas,C.d,C.e,0,C.i)}}
D.aLY.prototype={
A(d){return new D.afp(this.c,A.f7W,A.f7H,"Ningu\xe9m pode ser punido por um crime que ainda n\xe3o existia.","E nenhuma pena vale se ela n\xe3o estava prevista antes.","IDEIA CENTRAL",null)}}
D.afp.prototype={
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=B.ac(d,C.Y,x.w).w.a.a>=600,m=p.c,l=n?4:3,k=n?21:19,j=C.l.U(m+l,18,k),i=C.l.U(m,15,n?16:15.5)
m=B.a([C.o.j(0.24),I.kY],x.W)
l=B.r(22)
k=B.ah(C.o.j(0.42),1)
w=B.cW(0,B.N4(90,!0,o,p.e,!1,!1),o,0,0,0)
v=n?A8.qF:A.Mr
u=n?42:38
t=n?42:38
s=C.o.j(0.18)
r=B.r(14)
q=x.p
u=B.M(B.a([B.t(o,B.ak(C.km,C.bP,o,o,o,n?23:21),C.h,o,o,new B.u(s,o,o,r,o,o,C.k),o,t,o,o,o,o,o,u),C.W,B.a0(B.d(p.w,o,o,o,o,o,A.wq,o,o,o),1)],q),C.j,o,C.d,C.e,0,o,o)
t=n?16:14
return B.t(o,new B.aN(C.V,o,C.a0,C.t,B.a([w,new B.B(v,B.x(B.a([u,new B.ab(o,t,o,o),E.jO(p.f,o,o,B.af(o,o,C.f,o,o,o,o,o,o,o,o,j,o,o,C.a_,o,1.42,!0,o,o,o,o,o,o,o,o),o),C.y,E.jO(p.r,o,o,B.af(o,o,H.k6,o,o,o,o,o,o,o,o,i,o,o,C.S,o,1.55,!0,o,o,o,o,o,o,o,o),o)],q),C.n,o,C.d,C.e,0,C.i),o)],q),o),C.a3,o,o,new B.u(o,o,k,l,o,new B.aZ(C.aP,C.b5,C.R,m,o,o),C.k),o,o,p.d,o,o,o,o,o)}}
D.agN.prototype={
A(d){var w=null,v=this.c
return D.O9(w,v,"Entenda",w,w,"C\xf3digo Penal",!0,1,A.cai,"O artigo tem duas travas. Uma protege contra crime criado depois do fato. A outra protege contra pena criada ou aumentada depois dele.",new D.an7(v,w),w,w,"Anterioridade da lei")}}
D.aKf.prototype={
A(d){var w=null
return D.O9(w,this.c,"Exemplo",w,A.byO,"C\xf3digo Penal",!1,1,A.c_r,"A mesma conduta, em datas diferentes. Imagine vender o produto X. Em janeiro ela ainda n\xe3o era crime. Em fevereiro, uma lei nova passa a defini-la como crime.",w,w,w,"Anterioridade da lei")}}
D.aOw.prototype={
A(d){var w=this.c,v=x.p
return B.x(B.a([A.fio,C.L,new D.Sy(B.a([D.lk(Q.j_,w,C.cb,"Se a lei j\xe1 existia antes do fato, a puni\xe7\xe3o pode ocorrer normalmente. O art. 1\xba s\xf3 barra crime ou pena criados depois da conduta.","Anterioridade n\xe3o \xe9 impunidade"),D.lk(C.bP,w,Ak.nr,"Conduta parecida com a proibida, mas fora do texto da lei, n\xe3o vira crime por semelhan\xe7a. Punir por analogia em preju\xedzo da pessoa \xe9 proibido.","Analogia prejudicial n\xe3o cria crime"),D.lk(C.co,w,C.uO,"Reprova\xe7\xe3o moral, costume, not\xedcia, vontade da autoridade ou semelhan\xe7a com outro crime n\xe3o substituem a lei anterior.","O que n\xe3o basta"),D.lk(R.bE,w,A.a2M,"Lei posterior mais favor\xe1vel pode alcan\xe7ar fato antigo pelo art. 2\xba. Lei posterior mais grave, nunca, porque isso quebra a anterioridade.","Favor\xe1vel volta, grave n\xe3o volta")],v),null)],v),C.ax,A.fat,C.d,C.e,0,C.i)}}
D.an7.prototype={
A(d){var w=this.c,v=x.p
return B.x(B.a([A.fiq,C.L,new D.Sy(B.a([D.lk(C.bP,w,C.c0,"Crime e pena s\xf3 existem quando uma lei os prev\xea. Autoridade, costume e reprova\xe7\xe3o moral n\xe3o criam crime.","Legalidade"),D.lk(C.bV,w,B7.ld,"A lei precisa existir antes da conduta. Lei criada depois n\xe3o transforma o fato antigo em crime.","Anterioridade"),D.lk(C.co,w,C.bY,"\xc9 a pena prevista na lei para aquele crime, com a esp\xe9cie e os limites que podem ser aplicados.","Comina\xe7\xe3o legal"),D.lk(R.bE,w,A.bon,"\xc9 a lei que j\xe1 definia a conduta como crime e previa a pena quando a pessoa agiu ou deixou de agir.","Lei anterior"),D.lk(W.hU,w,C.ko,"\xc9 a a\xe7\xe3o ou a omiss\xe3o da pessoa. \xc9 a data do fato que decide qual lei pode ser usada contra ela.","Fato"),D.lk(Q.j_,w,C.cb,"\xc9 a consequ\xeancia prevista para o crime. Ela tamb\xe9m precisa estar na lei antes do fato, n\xe3o basta o crime existir.","Pena")],v),null)],v),C.ax,A.fe0,C.d,C.e,0,C.i)}}
D.aJl.prototype={
A(d){var w="Anterioridade",v=this.c
return B.x(B.a([A.azO,C.L,D.RS("Sem lei, falha a legalidade. Com lei s\xf3 depois do fato, falha a anterioridade.",C.bV,C.bP,v,"O que cada uma exige?","Essa lei precisa existir antes da a\xe7\xe3o ou da omiss\xe3o.","Precisa existir lei definindo o crime e prevendo a pena.",w,"Legalidade"),C.y,D.RS("Uma parte diz o que \xe9 proibido. A outra diz qual puni\xe7\xe3o j\xe1 estava prevista.",R.bE,C.co,v,"O que a lei anterior precisa dizer?","Prever a consequ\xeancia e os limites da puni\xe7\xe3o que podem ser aplicados.","Descrever a conduta proibida com clareza suficiente para a pessoa saber o que n\xe3o pode fazer.","Cominar a pena","Definir o crime"),C.y,D.RS("A anterioridade impede a volta prejudicial. Lei posterior favor\xe1vel segue a regra pr\xf3pria do art. 2\xba.",C.bP,C.bV,v,"Qual \xe9 a rela\xe7\xe3o entre elas?","\xc9 a consequ\xeancia: lei nova mais grave n\xe3o volta para alcan\xe7ar fato antigo.","\xc9 a exig\xeancia de entrada: a lei penal precisa vir antes do fato.","Irretroatividade prejudicial",w),C.y,D.RS("Interpretar fica dentro do texto. Analogia prejudicial sai dele para punir, e isso o art. 1\xba n\xe3o permite.",W.hU,Q.j_,v,"Onde termina o texto da lei?","Procura o sentido poss\xedvel dentro das palavras que a lei realmente usou.","Cria proibi\xe7\xe3o por semelhan\xe7a com outro crime, mesmo quando a conduta ficou fora do texto.","Interpreta\xe7\xe3o do texto","Analogia prejudicial")],x.p),C.ax,A.ffp,C.d,C.e,0,C.i)}}
D.aHZ.prototype={
A(d){var w=this,v=null,u=B.r(20),t=B.ah(C.f.j(0.09),1),s=B.d(w.d,v,v,v,v,v,A.awR,v,v,v),r=B.dq(new D.bZk(w)),q=C.o.j(0.12),p=B.r(14),o=B.ah(C.o.j(0.38),1),n=x.p
return B.t(v,B.x(B.a([s,C.y,r,C.y,B.t(v,B.M(B.a([A.bqF,A_.jN,B.a0(E.jO(w.z,v,v,B.af(v,v,C.f,v,v,v,v,v,v,v,v,w.c,v,v,C.S,v,1.45,!0,v,v,v,v,v,v,v,v),v),1)],n),C.n,v,C.d,C.e,0,v,v),C.h,v,v,new B.u(q,v,o,p,v,v,C.k),v,v,v,v,C.ui,v,v,v)],n),C.ax,v,C.d,C.e,0,C.i),C.h,v,v,new B.u(C.x,v,t,u,v,v,C.k),v,v,v,v,C.af,v,v,v)}}
D.ai9.prototype={
A(d){var w=this,v=null,u=w.f,t=u.j(0.1),s=B.r(16),r=B.ah(u.j(0.38),1)
return B.t(v,B.x(B.a([B.d(w.d,v,v,v,v,v,B.af(v,v,u,v,v,v,v,v,v,v,v,16,v,v,C.a_,v,1.3,!0,v,v,v,v,v,v,v,v),v,v,v),C.dP,E.jO(w.e,v,v,B.af(v,v,H.k6,v,v,v,v,v,v,v,v,w.c,v,v,C.S,v,1.45,!0,v,v,v,v,v,v,v,v),v)],x.p),C.n,v,C.d,C.e,0,C.i),C.h,v,v,new B.u(t,v,r,s,v,v,C.k),v,v,v,v,C.bf,v,v,v)},
gaq(){return this.d}}
D.aWb.prototype={
A(d){var w=null
return B.t(C.v,A.eoW,C.h,w,w,new B.u(C.x,w,B.ah(C.f.j(0.16),1),w,w,w,C.ag),w,38,w,w,w,w,w,38)}}
D.Lm.prototype={
A(d){var w=this,v=null,u=B.a([C.o.j(0.24),I.kY],x.W),t=B.r(22),s=B.ah(C.o.j(0.42),1),r=C.o.j(0.18),q=B.r(14),p=x.p
return B.t(v,B.x(B.a([B.M(B.a([B.t(v,B.ak(w.c,C.bP,v,v,v,23),C.h,v,v,new B.u(r,v,v,q,v,v,C.k),v,42,v,v,v,v,v,42),C.W,B.a0(B.d(w.d,v,v,v,v,v,A.wq,v,v,v),1)],p),C.j,v,C.d,C.e,0,v,v),C.aa,B.d(w.e,v,v,v,v,v,A.U3,v,v,v),C.N,B.d(w.f,v,v,v,v,v,A.avz,v,v,v)],p),C.n,v,C.d,C.e,0,C.i),C.h,v,v,new B.u(v,v,s,t,v,new B.aZ(C.aP,C.b5,C.R,u,v,v),C.k),v,v,v,v,C.ei,v,v,v)},
gaq(){return this.e}}
D.Sy.prototype={
A(d){return B.dq(new D.cf7(this))}}
D.aHl.prototype={
A(d){var w,v,u,t,s=this,r=null,q=B.r(20),p=C.f.j(0.09)
p=B.ah(p,1)
w=s.e
v=w.j(0.16)
u=B.r(12)
t=x.p
return B.t(r,B.x(B.a([B.M(B.a([B.t(r,B.ak(s.d,w,r,r,r,21),C.h,r,r,new B.u(v,r,r,u,r,r,C.k),r,38,r,r,r,r,r,38),Bl.pr,B.a0(new B.B(M.nf,B.d(s.f,r,r,r,r,r,A.e8T,r,r,r),r),1)],t),C.n,r,C.d,C.e,0,r,r),G.atT,E.jO(s.r,r,r,B.af(r,r,H.k6,r,r,r,r,r,r,r,r,s.c,r,r,C.S,r,1.5,!0,r,r,r,r,r,r,r,r),r)],t),C.n,r,C.d,C.e,0,C.i),C.h,r,r,new B.u(I.kY,r,p,q,r,r,C.k),r,r,r,r,C.af,r,r,r)},
gaq(){return this.f}}
D.agD.prototype={
A(d){if(B.ac(d,C.aB,x.w).w.ax)return this.c
return B.kB(new D.c36(),this.c,C.aE,C.hb,null,new B.b_(0,1,x.X),x.i)}}
D.a_n.prototype={
R(){return"TipoResumoArtigo."+this.b}}
D.Rb.prototype={
K(){return new D.aUE(A.ayo)}}
D.aUE.prototype={
gZ_(){var w=this.a.e,v=C.b.q(B.a7(w,"Art.",""))
return C.b.O(v.toLowerCase(),"art")?this.a.e:"Art. "+v},
A(d){var w,v,u,t,s,r,q,p=this,o=null,n=p.e
if(n===$){w=p.a
v=w.c
u=w.d
t=w.e
s=w.f
r=L.ebA(w.r,v,t,u,w.w,s)
p.e!==$&&B.bb()
p.e=r
n=r}w=x.p
v=B.a0(B.x(B.a([A.ebA,C.cD,B.d(p.a.c+" \xb7 "+p.gZ_(),o,1,C.w,o,o,C.lD,o,o,o)],w),C.n,o,C.d,C.e,0,C.i),2)
u=C.f.j(0.06)
t=B.r(999)
s=B.ah(C.f.j(0.12),1)
t=B.M(B.a([new B.dK(new D.dn1(d),"Voltar",o),v,new B.bP(1,C.ao,B.t(o,B.d(n.z,o,1,C.w,o,o,B1.awS,o,o,o),C.h,o,o,new B.u(u,o,s,t,o,o,C.k),o,o,o,o,Aa.fW,o,o,o),o)],w),C.j,o,C.d,C.e,0,o,o)
s=B.dE(B.M(B.a([p.aeb(A.ayo,C.i1,"Conceitual","Conceito e partes",C.cF),C.P,p.aeb(A.eqr,C.m6,"Feynman","Explique simples",C.al),C.P,p.aeb(A.eqs,C.E1,"Cornell","Perguntas e notas",C.bb)],w),C.j,o,C.d,C.e,0,o,o),o,C.D,o,o,o,o,!1,C.F)
v=B.ac(d,C.aB,x.w).w.ax?C.a1:C.kb
u=p.d
switch(u.a){case 0:q=new D.aRD(n,p.gZ_(),o)
break
case 1:q=new D.aRF(n,p.gZ_(),o)
break
case 2:q=new D.aRE(n,p.a.c,p.gZ_(),o)
break
default:q=o}return B.by(o,C.M,B.cg(!0,B.x(B.a([new B.B(A.a0X,t,o),new B.B(A.b4j,s,o),B.a0(new B.hD(new B.hl(q,new B.z(u,x.b8)),v,o,C.aE,C.hV,new D.dn2(),B.jX(),o),1)],w),C.j,o,C.d,C.e,0,C.i),C.X,!0),o,o,o)},
aeb(d,e,f,g,h){var w,v,u,t,s=null,r=this.d===d,q=B.r(18),p=this.c
p.toString
p=B.ac(p,C.aB,x.w).w.ax?C.a1:Z.e4
w=r?h:I.kY
v=B.r(18)
u=B.ah(r?h:C.f.j(0.1),1)
t=x.p
return B.bz(s,!0,s,B.aB(!1,q,!0,B.iF(s,B.M(B.a([B.ak(e,C.f,s,s,s,20),C.P,B.x(B.a([B.d(f,s,s,s,s,s,A.dUO,s,s,s),C.aD,B.d(g,s,s,s,s,s,B.af(s,s,C.f.j(0.78),s,s,s,s,s,s,s,s,11,s,s,s,s,1.05,!0,s,s,s,s,s,s,s,s),s,s,s)],t),C.n,s,C.d,C.e,0,C.i)],t),C.j,s,C.d,C.H,0,s,s),s,C.aE,new B.u(w,s,u,v,s,s,C.k),p,s,s,s,s,A.b3L,s,s),s,!0,s,s,s,s,new B.z("resumo-artigo-tipo-"+d.b,x.O),s,s,s,s,s,s,new D.dn0(this,d),s,s,s,s,s,s,s),!1,s,s,s,!1,s,!1,s,s,s,s,s,s,s,s,s,s,s,"Resumo "+f+", "+g,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,r,s,s,s,s,s,s,C.a8,s)}}
D.aRD.prototype={
A(d){var w,v,u,t,s,r,q,p=null,o=B.r(26),n=B.ah(C.cF.j(0.55),1),m=this.c,l=x.p
o=B.a([new D.qk(B.t(p,B.x(B.a([A.edL,C.Z,B.d(m.a,p,p,p,p,p,A.e0s,p,p,p),C.ak,B.d(this.d,p,p,p,p,p,A.dX2,p,p,p),F.bQ,B.d(m.b,p,p,p,p,p,A.dWP,p,p,p),C.Z,B.d(m.c,p,p,p,p,p,B.af(p,p,C.f.j(0.78),p,p,p,p,p,p,p,p,15,p,p,p,p,1.5,!0,p,p,p,p,p,p,p,p),p,p,p)],l),C.n,p,C.d,C.e,0,C.i),C.h,p,p,new B.u(p,p,n,o,p,A.bYD,C.k),p,p,p,p,C.an,p,p,p),0,p),K.d7,A.foL,C.y],l)
for(n=m.d,w=0;w<n.length;w=v){v=w+1
C.c.v(o,B.a([new D.qk(new D.aeV(v,n[w],C.cF,p),w,p),C.Z],l))}n=m.r
if(n.length!==0){u=B.a([C.y,A.foM,C.y],l)
for(t=n.length,s=0;s<n.length;n.length===t||(0,B.I)(n),++s){r=n[s]
C.c.v(u,B.a([new D.a0n(r.a,r.b,C.cF,p),C.Z],l))}C.c.v(o,u)}n=m.w
if(n.length!==0){m=B.a([C.y,A.foO,C.y],l)
for(u=n.length,s=0;s<n.length;n.length===u||(0,B.I)(n),++s){q=n[s]
C.c.v(m,B.a([new D.a0n(q.a,q.b,C.al,p),C.Z],l))}C.c.v(o,m)}return B.bo(!0,p,o,p,A.f8S,A.a0g,p,p,C.A,!1)}}
D.aRF.prototype={
A(d){var w,v,u,t,s=null,r=B.r(8),q=B.ah(M.Kq,1),p=x.p,o=B.M(B.a([B.t(s,A.ei9,C.h,s,s,new B.u(C.j0,s,s,B.r(999),s,s,C.k),s,s,s,s,Y.kg,s,s,s),C.bH,B.d(this.d,s,s,s,s,s,A.e5t,s,s,s)],p),C.j,s,C.d,C.e,0,s,s),n=this.c,m=B.d("Explique "+n.a.toLowerCase()+" como se fosse para uma crian\xe7a",s,s,s,s,s,A.dZL,s,s,s),l=B.r(18),k=B.ah(M.Kq,1)
r=B.a([new D.qk(B.t(s,B.x(B.a([o,F.bQ,m,C.L,B.t(s,B.d("\u201c"+n.b+"\u201d",s,s,s,s,s,A.e8X,s,s,s),C.h,s,s,new B.u(C.f,s,k,l,s,s,C.k),s,s,s,s,C.af,s,s,1/0),C.aa,B.d(n.c,s,s,s,s,s,A.e2S,s,s,s)],p),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new B.u(C.YM,s,q,r,A.cOb,s,C.k),s,s,s,s,C.an,s,s,s),0,s),K.d7,A.foN,C.y],p)
for(q=n.e,w=0;w<q.length;w=v){v=w+1
C.c.v(r,B.a([new D.qk(new D.aeV(v,q[w],C.al,s),w,s),C.Z],p))}r.push(C.y)
q=B.r(22)
o=B.ah(C.al.j(0.45),1)
r.push(B.t(s,B.x(B.a([A.dIN,C.y,B.d(n.x,s,s,s,s,s,A.dYH,s,s,s),C.ak,B.d(n.y,s,s,s,s,s,B.af(s,s,C.f.j(0.82),s,s,s,s,s,s,s,s,15,s,s,s,s,1.52,!0,s,s,s,s,s,s,s,s),s,s,s)],p),C.n,s,C.d,C.e,0,C.i),C.h,s,s,new B.u(A.L5,s,o,q,s,s,C.k),s,s,s,s,C.ei,s,s,s))
q=n.w
if(q.length!==0){o=B.a([K.d7,A.foK,C.y],p)
for(n=q.length,u=0;u<q.length;q.length===n||(0,B.I)(q),++u){t=q[u]
C.c.v(o,B.a([new D.a0n(t.a,t.b,C.al,s),C.Z],p))}C.c.v(r,o)}r.push(C.N)
r.push(B.t(s,A.eeS,C.h,s,s,new B.u(A.aSL,s,s,B.r(18),s,s,C.k),s,s,s,s,C.af,s,s,s))
return B.bo(!0,s,r,s,A.ffq,A.a0g,s,s,C.A,!1)}}
D.aRE.prototype={
A(d){var w,v,u=this,t=null,s=B.bh(0,B.t(t,t,C.h,C.lV.j(0.65),t,t,t,t,t,t,t,t,t,1),t,t,34,t,0,t),r=B.t(t,A.el2,C.h,t,t,new B.u(A.BY,t,t,B.r(6),t,t,C.k),t,t,t,t,Y.kg,t,t,t),q=B.r(999),p=u.c,o=p.b,n=u.e,m=x.p
q=B.a0(B.x(B.a([B.t(t,B.d(p.a,t,t,t,t,t,A.dWT,t,t,t),C.h,t,t,new B.u(C.bb,t,t,q,t,t,C.k),t,t,t,t,A.b57,t,t,t),C.y,B.d(o,t,t,t,t,t,A.e4C,t,t,t),C.N,B.d(u.d+" \xb7 "+n,t,t,t,t,t,A.e8Y,t,t,t)],m),C.n,t,C.d,C.e,0,C.i),1)
w=B.r(999)
v=B.ah(A.BY,1)
q=B.M(B.a([q,C.W,B.t(C.v,B.d(C.b.q(B.a7(n,"Art.","")),t,1,t,t,t,A.e17,t,t,t),C.h,t,t,new B.u(G.jx,t,v,w,t,t,C.k),t,36,t,t,t,t,t,44)],m),C.n,t,C.d,C.e,0,t,t)
n=B.dq(new D.cyC(u))
w=B.r(14)
v=B.ah(A9.q9,1)
return B.bo(!0,t,B.a([new D.qk(B.t(t,new B.aN(C.V,t,C.a0,C.t,B.a([s,new B.B(A.b6G,B.x(B.a([new B.bZ(C.ab,t,t,r,t),C.L,q,K.d7,A.a_9,C.aa,n,A.a_9,C.L,B.t(t,B.x(B.a([A.eh8,C.N,B.d(o+" "+p.c,t,t,t,t,t,A.e0R,t,t,t)],m),C.n,t,C.d,C.e,0,C.i),C.h,t,t,new B.u(C.Lk,t,v,w,t,t,C.k),t,t,t,t,C.af,t,t,t)],m),C.ax,t,C.d,C.e,0,C.i),t)],m),t),C.h,t,t,A.aKf,t,t,A.ffG,t,t,t,t,1/0),0,t)],m),t,A.f7E,A.b3p,t,t,C.A,!1)}}
D.aMM.prototype={
A(d){var w=null,v=this.d,u=x.p,t=B.M(B.a([B.t(C.v,B.d(""+this.c,w,w,w,w,w,A.e1k,w,w,w),C.h,w,w,G.tv,w,24,w,w,w,w,w,24),C.P,B.a0(B.d(v.a,w,w,w,w,w,A.e26,w,w,w),1)],u),C.n,w,C.d,C.e,0,w,w),s=B.d(v.b,w,w,w,w,w,A.dVr,w,w,w)
return B.t(w,this.e?B.M(B.a([B.a0(t,4),An.rN,B.a0(s,8)],u),C.n,w,C.d,C.e,0,w,w):B.x(B.a([t,C.dP,new B.B(A.b6B,s,w)],u),C.n,w,C.d,C.e,0,C.i),C.h,w,w,A.aJY,w,w,w,w,C.cf,w,w,w)}}
D.M3.prototype={
A(d){var w=null
return B.M(B.a([B.ak(this.c,this.e,w,w,w,21),C.P,B.a0(B.d(this.d,w,w,w,w,w,A.e6r,w,w,w),1)],x.p),C.j,w,C.d,C.e,0,w,w)},
gaq(){return this.d}}
D.aeV.prototype={
A(d){var w=null,v=B.r(20),u=B.ah(C.f.j(0.08),1),t=this.d,s=x.p
return B.t(w,B.M(B.a([B.t(C.v,B.d(""+this.c,w,w,w,w,w,C.An,w,w,w),C.h,w,w,new B.u(this.e,w,w,w,w,w,C.ag),w,34,w,w,w,w,w,34),C.W,B.a0(B.x(B.a([B.d(t.a,w,w,w,w,w,A.e_5,w,w,w),C.ak,B.d(t.b,w,w,w,w,w,B.af(w,w,C.f.j(0.78),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],s),C.n,w,C.d,C.e,0,C.i),1)],s),C.n,w,C.d,C.e,0,w,w),C.h,w,w,new B.u(C.x,w,u,v,w,w,C.k),w,w,w,w,C.af,w,w,w)}}
D.a0n.prototype={
A(d){var w=null,v=this.e,u=v.j(0.1),t=B.r(18),s=B.ah(v.j(0.32),1)
return B.t(w,B.x(B.a([B.d(this.c,w,w,w,w,w,B.af(w,w,v,w,w,w,w,w,w,w,w,15.5,w,w,C.a_,w,1.25,!0,w,w,w,w,w,w,w,w),w,w,w),C.ak,B.d(this.d,w,w,w,w,w,B.af(w,w,C.f.j(0.82),w,w,w,w,w,w,w,w,14.5,w,w,w,w,1.5,!0,w,w,w,w,w,w,w,w),w,w,w)],x.p),C.n,w,C.d,C.e,0,C.i),C.h,w,w,new B.u(u,w,s,t,w,w,C.k),w,w,w,w,C.af,w,w,1/0)},
gaq(){return this.c}}
D.kh.prototype={
aPp(d,e,f){var w=this,v=e==null?w.d:e
return new D.kh(w.a,w.b,w.c,v,w.e,w.f,d,f)},
bWY(d,e){return this.aPp(d,null,e)},
apu(){var w,v=this,u=v.d,t=A.Qv.h(0,u)
if(t==null)t="rgba(253, 230, 138, 0.30)"
w=v.r
return B.a5(["lineIndex",v.a,"startOffset",v.b,"endOffset",v.c,"text",v.e,"color",t,"corNome",u,"origem",v.f,"anotacao",w,"annotation",w,"tags",v.w],x.N,x.z)}}
D.arx.prototype={
R(){return"AcaoGavetaGrifoVacatio."+this.b}}
D.abB.prototype={}
D.Om.prototype={
K(){return new D.ahv(new B.cj(C.aW,$.ay()))}}
D.ahv.prototype={
gad2(){var w,v=this.d
if(v===$){w=this.a.c
v=this.d=new B.cj(new B.em(w.r,C.dA,C.cr),$.ay())}return v},
gazm(){var w=this.f
return w===$?this.f=this.a.c.d:w},
gJl(){var w,v=this.r
if(v===$){w=B.G(this.a.c.w,x.N)
this.r=w
v=w}return v},
p(){var w=this.gad2(),v=$.ay()
w.a1$=v
w.Y$=0
w=this.e
w.a1$=v
w.Y$=0
this.a5()},
a1i(d){var w,v,u,t,s=this,r=B.G(s.gJl(),x.N)
for(w=d.split(","),v=w.length,u=0;u<v;++u){t=C.b.q(w[u])
if(t.length!==0&&!C.c.aP(r,new D.ceC(t)))r.push(t)}s.l(new D.ceD(s,r))
s.e.co(0,C.c3)},
gaAq(){var w=this,v=w.a.c,u=w.gazm()
return v.aPp(C.b.q(w.gad2().a.a),u,w.gJl())},
A(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=x.w,d=B.ac(a2,C.Y,e).w.a.a,a0=d<430?d*0.94:430,a1=A.mp.h(0,g.gazm())
if(a1==null)a1=A.Lj
w=x.p
v=B.M(B.a([B.t(f,A.brH,C.h,f,f,new B.u(a1.j(0.9),f,f,B.r(13),f,f,C.k),f,42,f,f,f,f,f,42),C.W,A.b86,B.b6(f,f,f,f,C.hC,f,f,new D.ceH(a2),f,f,f,"Fechar",f)],w),C.j,f,C.d,C.e,0,f,f)
u=B.r(16)
t=B.ah(C.f.j(0.14),1)
s=C.b.q(g.a.c.e)
u=B.t(f,B.d(s.length===0?"Trecho grifado":s,f,f,f,f,f,A.dVS,f,f,f),C.h,f,f,new B.u(a1,f,t,u,f,f,C.k),f,f,f,f,C.bf,f,f,f)
t=B.a([],w)
for(s=A.mp.gbV(A.mp),s=s.gS(s),r=x.O;s.t();){q=s.gC(s)
p=q.a
o=q.b.j(0.95)
n=g.f
m=(n===$?g.f=g.a.c.d:n)===p?C.f:C.f.j(0.28)
n=g.f
if(n===$){n=g.f=g.a.c.d
l=n}else l=n
k=new B.as(m,n===p?3:1,C.C,-1)
m=l===p?A.bty:f
t.push(new B.B(AR.a_s,B.aB(!1,f,!0,B.t(f,m,C.h,f,f,new B.u(o,f,new B.br(k,k,k,k),f,f,f,C.ag),f,40,f,f,f,f,f,40),C.b4,!0,f,f,f,f,new B.z("gaveta-grifo-cor-"+p,r),f,f,f,f,f,f,new D.ceI(g,q),f,f,f,f,f,f,f),f))}u=B.a([u,C.aK,A.edF,C.Z,B.M(t,C.j,f,C.d,C.e,0,f,f),K.d7,A.axJ,C.Z,B.cT(f,C.r,!0,f,!0,C.t,f,B.cV(),g.gad2(),f,f,f,f,f,2,B.ed(f,new B.cb(4,B.r(16),new B.as(C.f.j(0.14),1,C.C,-1)),f,f,f,f,f,f,!0,new B.cb(4,B.r(16),new B.as(C.f.j(0.14),1,C.C,-1)),f,f,f,f,f,C.x,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Escreva o que voc\xea quer lembrar...",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),C.D,!0,f,f,!0,f,!1,f,C.aJ,f,f,f,A.f6u,f,f,f,f,f,9,5,f,!1,"\u2022",f,f,f,f,f,!1,f,f,!1,f,!0,f,C.an,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.ai,f,A.dSL,f,f,f,f),K.d7,A.eg3,C.Z],w)
if(g.gJl().length!==0){t=B.a([],w)
for(s=g.gJl(),r=s.length,j=0;j<s.length;s.length===r||(0,B.I)(s),++j){i=s[j]
t.push(new D.axe(B.d(i,f,f,f,f,f,f,f,f,f),new D.ceJ(g,i),f))}C.c.v(u,B.a([B.cv(C.aA,t,C.aM,f,8,8),C.y],w))}u.push(B.M(B.a([B.a0(B.cT(f,C.r,!1,f,!0,C.t,f,B.cV(),g.e,f,f,f,f,f,2,B.ed(f,new B.cb(4,B.r(16),new B.as(C.f.j(0.14),1,C.C,-1)),f,f,f,f,f,f,!0,new B.cb(4,B.r(16),new B.as(C.f.j(0.14),1,C.C,-1)),f,f,f,f,f,C.x,!0,f,f,f,f,f,f,f,f,f,f,f,f,f,f,"Nova tag",f,f,f,f,f,f,f,f,f,f,!0,!0,!1,f,A.bwe,f,f,f,f,f,f,f,f,f,f,f,f,f),C.D,!0,f,f,!0,f,!1,f,C.aJ,f,f,f,A.fbf,f,f,f,f,f,1,f,f,!1,"\u2022",f,f,f,g.gbz4(),f,!1,f,f,!1,f,!0,f,C.an,f,f,f,f,f,f,f,f,f,f,f,f,!0,C.ai,f,C.aR,f,C.A4,f,f),1),C.ah,AH.AA(AO.Eb,A.f8m,new D.ceK(g),"Adicionar tag",f)],w),C.j,f,C.d,C.e,0,f,f))
u.push(C.y)
t=B.a([],w)
for(j=0;j<4;++j){h=A.cpX[j]
if(!C.c.aP(g.gJl(),new D.ceL(h)))t.push(By.GZ(f,f,f,B.d(h,f,f,f,f,f,f,f,f,f),f,new D.ceM(g,h),f,f,f))}u.push(B.cv(C.aA,t,C.aM,f,8,8))
u=B.a0(B.bo(!0,f,u,f,f,B6.Mw,f,f,C.A,!1),1)
e=B.ac(a2,C.ft,e).w
t=C.f.j(0.1)
return new B.bZ(C.aG,f,f,B.aY(!1,C.G,!0,A.aHd,new B.ab(a0,1/0,B.cg(!0,B.x(B.a([new B.B(A.b5E,v,f),u,B.t(f,B.M(B.a([new B.bP(1,C.ao,B.df(C.ab,B.mG(AG.yy,A.f6q,A.eey,new D.ceN(g,a2),B.i2(f,f,f,f,f,f,f,f,f,f,f,C.f_,f,f,f,f,f,C.fj,f,f,f,f,f,f,f,f)),C.h,C.aU),f),C.bH,new B.bP(1,C.ao,B.df(C.v,B.dw(AY.Uu,f,f,f,new D.ceO(a2),f,B.i2(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,C.fj,f,f,f,f,f,f,f,f)),C.h,C.aU),f),C.P,new B.bP(1,C.ao,B.df(C.aG,A5.d1(Bb.oX,A.f99,BC.Is,new D.ceP(g,a2),f),C.h,C.aU),f)],w),C.j,f,C.d,C.e,0,f,f),C.h,f,f,new B.u(f,f,new B.br(new B.as(t,1,C.C,-1),C.z,C.z,C.z),f,f,f,C.k),f,f,f,f,new B.O(16,12,16,14+e.f.d),f,f,f)],w),C.j,f,C.d,C.e,0,C.i),C.X,!0),f),C.a3,C.M,24,A.fe2,f,f,f,f,C.T),f)}}
D.Ef.prototype={}
D.ayR.prototype={}
D.adA.prototype={
K(){return new D.ani(B.a([],x.o),Ar.ac5,A.cuB)}}
D.ani.prototype={
ae5(d){var w,v
for(w=this.d,v=x.B;w.length<=d;)w.push(new B.c7(null,v))
return w[d]},
b4(d){var w=this
w.bh(d)
if(!w.a.w){w.x=w.w=w.r=null
w.z=!1}},
p(){var w=this.Q
if(w!=null)w.T(0)
this.a5()},
aH5(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=null,h={}
if(j.e.length===0)return i
h.a=-1
for(w=d.b,v=x.aa,u=i,t=1/0,s=0;r=j.e,s<r.length;++s){r=j.ae5(s)
r=$.aJ.aR$.x.h(0,r)
q=v.a(r==null?i:r.gaw())
if(q==null||q.fy==null)continue
r=B.dZ(q.bP(0,i),C.O)
p=q.fy
if(p==null)p=B.aF(B.aR("RenderBox was not laid out: "+B.ax(q).n(0)+"#"+B.dx(q)))
r=r.b
p=r+p.b
if(w<r)o=r-w
else o=w>p?w-p:0
if(o<t){h.a=s
u=q
t=o}}w=h.a
if(w<0||u==null)return i
n=D.a3I(r[w].a)
w=h.a
m=w===0?j.a.d.length+3:0
w=j.f[w]
v=x.k
r=B.a([],v)
if(h.a===0)C.c.v(r,B.a([B.bA(i,i,i,i,i,i,i,i,i,A.Ug,j.a.d),A.av9],v))
v=j.e[h.a]
p=j.a.r
l=B.a_(p).i("R<1>")
p=B.G(new B.R(p,new D.dsV(h),l),l.i("K.E"))
C.c.v(r,D.dVg(v.a,C.bP,p))
w=B.bA(r,i,i,i,i,i,i,i,i,w,i)
v=j.c.a_(x.I).w
r=j.c
r.toString
r=B.cy(r,C.bx)
r=r==null?i:r.gc_()
k=B.nY(i,C.cm,i,i,i,w,C.ai,v,i,r==null?C.aX:r,C.bR)
k.Vc(u.gM(0).a)
return new B.aQ1(C.m.U(k.fK(u.ff(d)).a-m,0,n.length),h.a)},
aLN(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=j.r,h=j.w
if(i==null||h==null)return A.cuC
w=h.b
v=i.b
if(w>=v)w=w===v&&h.a<i.a
else w=!0
if(w){u=i
t=h}else{u=h
t=i}s=new D.dsW()
r=B.a([],x._)
q=t.b
w=u.b
p=t.a
o=u.a
n=q
for(;;){if(!(n<=w&&n<j.e.length))break
m=D.a3I(j.e[n].a)
l=n===q?p:0
k=n===w?o:m.length
v=m.length
for(;;){if(!(l>0&&l<v&&s.$1(m[l-1])&&s.$1(m[l])))break;--l}for(;;){if(!(k>0&&k<v&&s.$1(m[k-1])&&s.$1(m[k])))break;++k}if(k>l&&C.b.q(C.b.Z(m,l,k)).length!==0)r.push(new B.ak8([k,l,n,C.b.Z(m,l,k)]));++n}return r},
bHq(){var w,v,u,t,s=B.a([],x.Z)
for(w=this.aLN(),v=w.length,u=0;u<w.length;w.length===v||(0,B.I)(w),++u){t=w[u].a
s.push(new D.kh(t[2],t[1],t[0],this.a.y,t[3],"manual","",C.r))}return s},
bA_(){var w=this
w.y=w.x=w.w=w.r=null
w.z=!1},
bgA(d){var w,v=this,u=v.a.w
if(!u||v.x!=null)return
w=v.aH5(d.gbx(d))
if(w==null)return
v.l(new D.dsL(v,d,w))},
bgC(d){var w,v,u,t=this
if(d.gcw()!==t.x)return
w=t.y
v=w!=null&&d.gbx(d).an(0,w).gel()>10
u=t.aH5(d.gbx(d))
if(u==null&&!v)return
t.l(new D.dsM(t,v,u))},
bgE(d){var w,v,u,t=this
if(d.gcw()!==t.x)return
w=t.aLN()
v=t.z
t.l(t.gaEK())
if(w.length===0)return
if(v)t.a.z.$1(w)
else{t.a.toString
u=C.c.gN(w).a
t.a.x.$4(u[2],u[1],u[0],u[3])}},
bgy(d){if(d.gcw()!==this.x)return
this.l(this.gaEK())},
a17(d,e){return this.byr(d,e)},
byr(d,e){var w=0,v=B.l(x.H),u,t=this,s,r
var $async$a17=B.h(function(f,g){if(f===1)return B.i(g,v)
for(;;)switch(w){case 0:s=t.ae5(e)
r=$.aJ.aR$.x.h(0,s)
if(r==null){w=1
break}t.l(new D.dsO(t,d,e))
s=t.Q
if(s!=null)s.T(0)
t.Q=B.cz(C.LU,new D.dsP(t))
s=t.c.q1(x.w)
s=s==null?null:s.w.ax
w=3
return B.b(B.t5(r,0.18,C.jo,C.aE,s===!0?C.a1:C.dt),$async$a17)
case 3:case 1:return B.j(u,v)}})
return B.k($async$a17,v)},
avt(d){var w,v,u=null,t={}
t.a=this.at
w=this.a
if(w.Q>=0){v=t.a=0
for(;v<d.length;++v)if(w.Q>=d[v].a)t.a=v}return new B.ab(u,36,BL.fV(!0,u,u,new D.dsJ(t,this,d),d.length,u,u,C.h7,u,C.F,new D.dsK(),!1),A.f8N)},
A(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=e.a,a1=a0.c,a2=a0.d,a3=a0.e,a4=a0.f,a5=a0.r,a6=a0.Q,a7=a0.as,a8=e.e=S.U0(a1,a4),a9=new D.dt0(a8,B.af(d,d,C.f,d,d,d,d,d,"Barlow",d,d,a3,d,d,C.S,d,1.8,!0,d,d,d,d,d,d,d,d),a3,a6)
a0=B.a([],x.e)
for(w=0;w<a8.length;++w)a0.push(a9.$1(w))
e.f=a0
v=e.bHq()
a0=x.p
u=B.a([],a0)
if(D.e9G(a1)){t=C.bW.j(0.2)
s=B.r(999)
if(D.e9G(a1)){r=B.V("[([]\\s*Vetad[oa]",!1,!1,!1,!1)
r=r.b.test(a1)}else r=!1
C.c.v(u,B.a([B.t(d,B.d(r?"Dispositivo vetado":"Dispositivo revogado",d,d,d,d,d,A.e_e,d,d,d),C.h,d,d,new B.u(t,d,d,s,d,d,C.k),d,d,d,d,Y.kg,d,d,d),C.y],a0))}for(w=0;w<a8.length;++w){t=e.a
t=w===t.ax?t.ay:d
s=w===0
if(s)r=0
else{r=10
switch(a8[w].b.a){case 1:break
case 2:r=6
break
case 3:r=14
break
default:break}}switch(a8[w].b.a){case 1:q=16
break
case 2:q=32
break
default:q=0
break}p=w===a6
o=p?a7:d
p=!p
n=!p||w===e.as?C.o.j(0.18):C.J
m=new B.ap(12,12)
if(!p||w===e.as)l=C.o
else l=a8[w].b===Ar.ayn?C.o.j(0.3):C.J
p=!p||w===e.as?3:2
k=e.ae5(w)
j=a8[w]
s=s?a2:d
u.push(new B.B(new B.O(q,r,0,0),B.iF(d,new B.hl(e.bAj(b0,w,j.a,j.b,s,a9.$1(w),new B.e5(new D.dt_(e,a9,w,a2,a8,a5,v),d)),k),d,C.dd,new B.u(n,d,new B.br(C.z,C.z,C.z,new B.as(l,p,C.C,-1)),new B.aC(m,m,m,m),d,d,C.k),C.hY,d,d,o,d,C.ni,d,d),t))}i=B.x(u,C.n,d,C.d,C.e,0,C.i)
h=L.ebY(a1,a4)
g=h.length===0?i:B.x(B.a([e.avt(h),F.bQ,i],a0),C.n,d,C.d,C.e,0,C.i)
u=e.a.w
if(!u)return g
f=B.bz(d,d,d,B.w2(C.j8,i,A.f85,e.gbgx(),e.gbgz(),d,e.gbgB(),d,d,e.gbgD()),!1,d,d,d,!1,d,!1,d,d,d,d,d,d,d,d,d,d,d,"Canetinha de grifo ativa. Passe o dedo sobre o texto para grifar.",d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,C.a8,d)
if(h.length===0)return f
return B.x(B.a([e.avt(h),F.bQ,f],a0),C.n,d,C.d,C.e,0,C.i)},
bAj(d,e,f,g,h,i,j){var w={},v=this.a.w
if(v)return j
w.a=w.b=null
return B.dq(new D.dsU(w,this,f,h,i,e,j))}}
D.a8c.prototype={
A(d){var w=null,v=this.d
return new B.ab(v,v,B.eO(w,w,w,new D.aOD(this.c,this.e,w),C.aZ),w)}}
D.aOD.prototype={
aK(d,e){var w,v,u,t,s,r=null,q=e.a/24
d.ma(0,q,q)
w=$.aG()
v=B.b3()
v.r=this.c.gB(0)
v.b=C.bc
v.c=2
v.d=C.bM
v.e=C.d3
u=new D.csE(d,v)
switch(this.b){case"grade":u.$4(3,3,7,7)
u.$4(14,3,7,7)
u.$4(14,14,7,7)
u.$4(3,14,7,7)
break
case"alvo":for(w=[10,6,2],t=w.length,s=0;s<t;++s)d.b0(AQ.rx,w[s],v)
break
case"volume":w=new B.bW(w.r,C.aq,r,r,B.a([],x.v))
w.L(new B.cR(11,5))
w.L(new B.bj(6,9))
w.L(new B.bj(2,9))
w.L(new B.bj(2,15))
w.L(new B.bj(6,15))
w.L(new B.bj(11,19))
w.L(new B.dP())
d.bt(w,v)
d.dW(A.dFR,-1.1,2.2,!1,v)
d.dW(A.dFQ,-1.1,2.2,!1,v)
break
case"nota":w=new B.bW(w.r,C.aq,r,r,B.a([],x.v))
w.L(new B.cR(16,3))
w.L(new B.bj(5,3))
w.L(new B.ee(3,3,3,5))
w.L(new B.bj(3,19))
w.L(new B.ee(3,21,5,21))
w.L(new B.bj(19,21))
w.L(new B.bj(21,19))
w.L(new B.bj(21,8))
w.L(new B.dP())
w.L(new B.cR(15,3))
w.L(new B.bj(15,8))
w.L(new B.bj(21,8))
d.bt(w,v)
break
case"pena":w=new B.bW(w.r,C.aq,r,r,B.a([],x.v))
w.L(new B.cR(20.24,12.24))
w.aO9(A.ddA,!1,BB.Rz)
w.L(new B.bj(5,10.5))
w.L(new B.bj(5,19))
w.L(new B.bj(13.5,19))
w.L(new B.dP())
w.L(new B.cR(16,8))
w.L(new B.bj(2,22))
w.L(new B.cR(17.5,15))
w.L(new B.bj(9,15))
d.bt(w,v)
break}},
cK(d){return d.b!==this.b||!d.c.u(0,this.c)}}
D.I_.prototype={}
D.Rg.prototype={
K(){return new D.aUO()},
gaq(){return this.d}}
D.aUO.prototype={
A(d){var w=null,v=O.e7(d)?64:w,u=O.e7(d)?B.fg(w,new D.drR(d)):w,t=B.d(this.a.d,w,1,C.w,w,w,w,w,w,w),s=x.p
t=B.f1(B.a([B.b6(w,w,w,w,AU.On,w,w,new D.drS(this),w,w,w,"Compartilhar aula",w)],s),C.M,w,w,w,C.f,w,u,v,w,t,w)
v=this.a
u=v.c
v=v.d
return B.by(t,C.M,B.aS(new B.b7(AE.Wo,B.bo(!0,w,B.a([new A3.Y5(u,v,w),new B.B(C.af,B.d(v,w,w,w,w,w,AL.lA,w,w,w),w)],s),w,w,w,w,w,C.A,!1),w),w,w,w),w,w,w)}}
D.ZR.prototype={
A(d){return new B.cE("Jurisprudencia",B.dV3(),new D.bMz(this),null)}}
D.ZW.prototype={
A(d){return new B.cE("Praticar o artigo",D.eQ9(),new D.bNQ(this),null)}}
D.B4.prototype={
gaq(){return this.b}}
D.QF.prototype={
K(){var w=null,v=x.N,u=$.b_M(),t=$.ay(),s=x.B
return new D.alS(B.au(v),B.au(v),A.lj,A.lj,new Au.VV(u),new B.cj(C.aW,t),B.kg(!0,w,!0,!0,w,w,!1),new B.c7(w,s),A.PG,new B.eg(!1,t),new B.e8(0,!0,w,w,w,B.a([],x.F),t),new B.c7(w,s),A.cuA)}}
D.alS.prototype={
gcE(){var w=this.d
return w===$?this.d=this.a.d:w},
ga_M(){var w,v,u,t=this.a
if(t.c.d!=="cf88")return!1
w=t.e
t=J.cX(w)
v=t.kL(w,new D.cHg(this))
u=t.kL(w,new D.cHh())
return v>=0&&u>=0&&v>u},
gHS(){var w=this.a.c,v=this.ga_M()?"adct:":""
return"narracao-artigo:"+w.r+":"+v+this.gcE().a},
gQ7(){return"pilula-artigo:"+this.a.c.r+":"+this.gcE().a},
aKo(){var w,v=this,u=$.cF(),t=u.gfa(),s=!1
if(!v.gmo())if(t!=null){w=t.a
w=w===v.gHS()||w===v.gQ7()
s=w}if(s===v.p2)return
v.p2=s
if(s)v.p3=u.Vv()
else{u.EP(v.p3)
v.p3=null}},
avQ(){var w,v,u,t,s,r,q,p,o=this
if(o.c==null)return
o.aKo()
w=$.cF()
v=w.gfa()
if(v==null||v.a!==o.gHS()){if(o.p1!==-1)o.l(new D.cGY(o))
return}u=w.at
t=u==null?null:C.m.ah(u.a,1000)
if(t==null)t=0
s=t>0?C.m.ah(w.as.a,1000)/t:0
u=o.gcE()
r=C.m.ah(w.as.a,1000)
q=o.R8
p=D.eMX(u.c,s,o.dx,r/1000,q)
if(p===o.p1)return
o.l(new D.cGZ(o,p))
if(w.r&&o.w==="Artigo")$.aJ.p1$.push(new D.cH_(o))},
ZC(){var w=0,v=B.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
var $async$ZC=B.h(function(a1,a2){if(a1===1){s.push(a2)
w=t}for(;;)A:switch(w){case 0:d=r.R8.length
if(d!==0){w=1
break}t=4
d=r.a.c
j=d.r
i=B.V("_.*$",!0,!1,!1,!1)
h=B.dU([j.toLowerCase(),d.d.toLowerCase(),d.e.toLowerCase(),B.a7(j.toLowerCase(),i,"")],x.N)
h.H(0,"")
q=h
d=$.b1().b
d===$&&B.f()
d=d.a0("narracoes_artigos").aD(0,"word_timings, artigo_numero, tabela_nome")
j=q
j=B.G(j,B.N(j).c)
w=7
return B.b(d.jR("tabela_nome",j).bD(60),$async$ZC)
case 7:p=a2
o=new D.cH4()
for(d=J.aj(p),j=x.f;d.t();){n=d.gC(d)
if(!j.b(n))continue
i=J.w(n,"artigo_numero")
i=o.$1(B.n(i==null?"":i))
g=r.d
if(g===$)g=r.d=r.a.d
if(!J.A(i,o.$1(g.a)))continue
m=J.w(n,"word_timings")
if(x.j.b(m)&&J.ch(m)){l=B.a([],x.a)
for(d=J.aj(m);d.t();){k=d.gC(d)
if(j.b(k)){i=B.c8(J.w(k,"start"))
if(i==null)i=null
if(i==null)i=0
f=B.c8(J.w(k,"end"))
if(f==null)f=null
if(f==null)f=0
J.bi(l,new B.aQ5(f,i))}}r.R8=l
r.avQ()}w=1
break A}t=2
w=6
break
case 4:t=3
a0=s.pop()
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$ZC,v)},
p(){var w,v=this,u=$.cF()
u.W(0,v.gavP())
if(v.p2){v.p2=!1
u.EP(v.p3)
v.p3=null}v.db.hS()
u=v.k3
if(u!=null)u.T(0)
u=v.fy
w=$.ay()
u.a1$=w
u.Y$=0
v.go.p()
u=v.k4
u.a1$=w
u.Y$=0
v.ok.p()
v.a5()},
Gp(d){return this.bb9(d)},
bb9(d){var w=0,v=B.l(x.H),u=this,t
var $async$Gp=B.h(function(e,f){if(e===1)return B.i(f,v)
for(;;)switch(w){case 0:t=C.l.U(u.f+d,9,23)
u.l(new D.cGL(u,t))
w=3
return B.b(B.bl(),$async$Gp)
case 3:w=2
return B.b(f.aQ("Double","fonte_leitura",t),$async$Gp)
case 2:return B.j(null,v)}})
return B.k($async$Gp,v)},
gbmf(){var w,v,u,t,s="busca-atual",r=B.a([],x.Z)
for(w=0;v=this.k1,w<v.length;++w){v=v[w]
u=w===this.k2
t=u?s:"busca"
u=u?s:"busca"
r.push(new D.kh(v.a,v.b,v.c,t,"",u,"",C.r))}return r},
b8E(){this.l(new D.cG3(this))
$.aJ.p1$.push(new D.cG4(this))},
bp8(){var w=this,v=w.k3
if(v!=null)v.T(0)
w.go.iG()
w.l(new D.cHi(w))},
bg_(d){var w,v=this,u=D.eNQ(v.gcE().c,d,v.dx)
v.l(new D.cH3(v,u))
w=v.k3
if(w!=null)w.T(0)
if(u.length!==0)v.k3=B.cz(C.is,v.gbKK())},
ahJ(d){var w=this
if(w.k1.length===0)return
w.l(new D.cHm(w,d))
w.aIK()},
aIK(){$.aJ.p1$.push(new D.cHp(this))},
gae4(){return"anotacao_"+this.a.c.r+"_"+this.gcE().a},
gmo(){var w=this.a.c
return AJ.dFQ(w.d,w.e,w.r)},
gaBJ(){return this.a.c.e.toUpperCase()==="CP"&&A.al9.V(0,L.b_a(this.gcE().a))},
gagb(){var w,v,u,t=this
if(!t.gmo()&&t.dy){w=t.a.c
v=t.gcE()
u=t.gcE()
u=D.ePi(t.dx,v.a,w.e,u.c)
w=u}else w=A.acd
return w},
Gs(){var w=0,v=B.l(x.H),u=this,t,s,r
var $async$Gs=B.h(function(d,e){if(d===1)return B.i(e,v)
for(;;)switch(w){case 0:r=!u.dy
u.l(new D.cGM(u,r))
w=r&&u.ay?2:3
break
case 2:w=4
return B.b(u.db.hS(),$async$Gs)
case 4:if(u.c!=null)u.l(new D.cGN(u))
case 3:w=6
return B.b(B.bl(),$async$Gs)
case 6:w=5
return B.b(e.aQ("Bool","grifo_pronto_ativo",r),$async$Gs)
case 5:t=u.c
if(t!=null){s=r?"Grifo pronto ativado. A quantidade fica no Grifar, embaixo.":"Grifo pronto desativado. Seus grifos continuam salvos."
t.a_(x.q).f.aJ(B.cK(null,null,null,null,null,C.t,null,B.d(s,null,null,null,null,null,null,null,null,null),null,C.ac,null,null,null,null,null,null,null,null,null,null))}return B.j(null,v)}})
return B.k($async$Gs,v)},
ga2p(){var w,v,u,t,s=this
if(s.a.c.e!=="CP")return null
for(w=0;w<7;++w){v=A.aeA[w]
u=B.eX(v.a)
t=s.d
if(u===B.eX((t===$?s.d=s.a.d:t).a))return v}return null},
a2(){var w=this
w.a7()
$.cF().af(0,w.gavP())
w.aKo()
w.ok.af(0,new D.cHO(w))
w.o7()},
Zz(){var w=0,v=B.l(x.H),u,t=this,s,r
var $async$Zz=B.h(function(d,e){if(d===1)return B.i(e,v)
for(;;)switch(w){case 0:if(t.gmo()){t.x=null
t.y=!1
w=1
break}s=t.a.c
w=3
return B.b(D.dTC(t.gcE().a,t.ga_M(),s.d),$async$Zz)
case 3:r=e
if(t.c==null){w=1
break}t.l(new D.cH2(t,r))
case 1:return B.j(u,v)}})
return B.k($async$Zz,v)},
o7(){var w=0,v=B.l(x.H),u,t=this,s,r,q,p,o,n,m,l,k,j,i
var $async$o7=B.h(function(d,e){if(d===1)return B.i(e,v)
for(;;)switch(w){case 0:if(!t.gmo())D.aqp(t.a.c.d).b2(new D.cH7(t),x.H)
t.Zz()
w=3
return B.b(Ah.Wf(),$async$o7)
case 3:s=e
w=4
return B.b(B.bl(),$async$o7)
case 4:r=e
if(t.c==null){w=1
break}t.l(new D.cH8(t,s,r))
w=5
return B.b(D.dCJ(t.a.c,t.gcE()),$async$o7)
case 5:q=e
w=6
return B.b(D.dCK(t.a.c,t.gcE()),$async$o7)
case 6:p=e
if(t.c!=null)o=q!=null||p!=null
else o=!1
if(o)t.l(new D.cH9(t,q,p))
w=7
return B.b(D.dIa(t.a.c,t.gcE()),$async$o7)
case 7:n=e
w=t.c!=null&&n!=null?8:9
break
case 8:o=J.P(n)
w=o.gae(n)&&J.ch(t.Q)?10:12
break
case 10:w=13
return B.b(D.a3F(t.a.c,t.gcE(),t.Q),$async$o7)
case 13:w=11
break
case 12:t.l(new D.cHa(t,n))
m=t.a.c
l=t.gcE()
k=B.a([],x.Y)
for(j=o.gS(n);j.t();)k.push(j.gC(j).apu())
w=14
return B.b(r.aQ("String","grifos_trechos_"+m.r+"_"+l.a,C.U.bi(k,null)),$async$o7)
case 14:w=15
return B.b(r.aQ("Bool","grifo_"+t.a.c.r+"_"+t.gcE().a,o.gby(n)),$async$o7)
case 15:case 11:case 9:w=16
return B.b(D.dHX(t.a.c,t.gcE()),$async$o7)
case 16:i=e
w=t.c!=null&&i!=null&&i.length!==0?17:18
break
case 17:t.l(new D.cHb(t,i))
w=19
return B.b(r.aQ("String",t.gae4(),i),$async$o7)
case 19:case 18:case 1:return B.j(u,v)}})
return B.k($async$o7,v)},
OX(d,e){return this.bkC(d,e)},
bkC(d,e){var w=0,v=B.l(x.H),u=this,t
var $async$OX=B.h(function(f,g){if(f===1)return B.i(g,v)
for(;;)switch(w){case 0:w=2
return B.b(B.nH(new B.mv(d)),$async$OX)
case 2:t=u.c
if(t!=null)t.a_(x.q).f.aJ(B.cK(null,null,null,null,null,C.t,null,B.d(e,null,null,null,null,null,null,null,null,null),null,C.ac,null,null,null,null,null,null,null,null,null,null))
return B.j(null,v)}})
return B.k($async$OX,v)},
BQ(){var w=0,v=B.l(x.H),u,t=this,s,r,q,p,o,n
var $async$BQ=B.h(function(d,e){if(d===1)return B.i(e,v)
for(;;)switch(w){case 0:p=t.r
o=$.ay()
n=new B.cj(new B.em(p,C.dA,C.cr),o)
p=t.c
p.toString
w=3
return B.b(B.dk(null,null,new D.cHe(t,n),null,p,!0,!0,!0,null,null,null,!1,!1,x.y),$async$BQ)
case 3:s=e
r=C.b.q(n.a.a)
n.a1$=o
n.Y$=0
if(s!==!0){w=1
break}w=5
return B.b(B.bl(),$async$BQ)
case 5:w=4
return B.b(e.aQ("String",t.gae4(),r),$async$BQ)
case 4:w=6
return B.b(D.b_n(t.a.c,t.gcE(),r),$async$BQ)
case 6:q=e
if(t.c==null){w=1
break}t.l(new D.cHf(t,r))
if(r.length===0)p="Anota\xe7\xe3o apagada."
else p=q?"Anota\xe7\xe3o salva na sua conta.":"Anota\xe7\xe3o salva neste aparelho."
t.c.a_(x.q).f.aJ(B.cK(null,null,null,null,null,C.t,null,B.d(p,null,null,null,null,null,null,null,null,null),null,C.ac,null,null,null,null,null,null,null,null,null,null))
case 1:return B.j(u,v)}})
return B.k($async$BQ,v)},
nY(d,e,f,g,h){var w=null,v=B.r(16),u=B.r(16),t=B.r(16),s=B.ah(C.f.j(0.07),1),r=x.p
return B.aY(!1,C.G,!0,v,B.aB(!1,u,!0,B.t(w,B.M(B.a([B.ak(d,g,w,w,w,24),C.eI,B.a0(B.x(B.a([B.d(e,w,1,C.w,w,w,B9.avd,w,w,w),C.aD,B.d(f,w,1,C.w,w,w,B.af(w,w,C.f.j(0.6),w,w,w,w,w,w,w,w,12.5,w,w,w,w,w,!0,w,w,w,w,w,w,w,w),w,w,w)],r),C.n,w,C.ap,C.e,0,C.i),1),B.ak(BK.O7,C.f.j(0.35),w,w,w,20)],r),C.j,w,C.d,C.e,0,w,w),C.h,w,w,new B.u(w,w,s,t,w,w,C.k),w,72,w,w,C.ch,w,w,w),w,!0,w,w,w,w,w,w,w,w,w,w,w,h,w,w,w,w,w,w,w),C.h,C.x,0,w,w,w,w,w,C.T)},
b9i(){var w,v,u=this,t=null
if(u.gmo())return
w=u.ga2p()
v=u.c
v.toString
B.dk(C.J,t,new D.cGk(u,w),t,v,!0,!0,!0,t,t,t,!0,!1,x.H)},
b9O(){var w,v,u,t=this,s=null
if(t.gmo())return
w=t.gcE()
v=B.V("Art\\.?",!1,!1,!1,!1)
w=B.a7(w.a,v,"")
u=B.b9(C.b.q(B.a7(w,"\xba","")),s)
w=t.a.c
if((w.e==="CP"||w.d==="cp"||w.r==="CP_CODIGO_PENAL")&&u!=null&&u>=1&&u<=5){w=t.c
w.toString
v=B.bk(new D.cGJ(u),s,x.z)
B.ad(w,!1).ai(v)
return}w=t.c
w.toString
B.dk(C.J,s,new D.cGK(t),s,w,!0,!0,!0,s,s,s,!0,!1,x.H)},
bF0(){var w,v,u,t,s,r,q,p,o,n=this,m=null
if(n.gmo())return
w=$.cF()
v=w.gfa()
if(v!=null){u=v.a
u=u===n.gHS()||u===n.gQ7()}else u=!1
if(u){w.kA()
return}n.gcE()
u=n.a.c
t=n.gcE()
s=D.ePj(n.ga_M(),u.d,"",t.a,u.r)
if(s!=null){if(n.w!=="Artigo")n.l(new D.cHn(n))
n.ZC()
u=n.gHS()
t=n.gcE()
r=n.a.c
w.ly(B.a([AB.qn(m,m,m,C.o,BX.fp,m,m,!1,m,m,C.ex,u,!0,m,m,P.p5(n.gcE().a),"Narra\xe7\xe3o do artigo \xb7 "+r.e,C.eW,t.a+" \xb7 "+r.a,C.f9,m,s)],x.A))
return}q=n.ga2p()
if(q==null)n.c.a_(x.q).f.aJ(B.cK(m,m,m,m,m,C.t,m,B.d("Narra\xe7\xe3o deste artigo ainda n\xe3o est\xe1 no acervo.",m,m,m,m,m,m,m,m,m),m,C.ac,m,m,m,m,m,m,m,m,m,m))
else{u=n.gQ7()
t=q.a
r=q.b
p=n.a.c
o=q.c
w.ly(B.a([AB.qn(m,m,m,C.o,B.a([new AK.ar(q.d,q.e)],x.r),m,m,!1,m,m,BD.ey,u,!0,m,m,m,"P\xedlula do artigo \xb7 "+p.a,C.eW,t+" \xb7 "+r,C.f9,m,o)],x.A))}},
tf(d,e,f){return this.bLs(d,e,f)},
S_(d,e){return this.tf(d,e,!0)},
bLs(d,e,f){var w=0,v=B.l(x.y),u,t=this,s,r,q,p,o,n,m
var $async$tf=B.h(function(g,h){if(g===1)return B.i(h,v)
for(;;)switch(w){case 0:w=3
return B.b(B.bl(),$async$tf)
case 3:p=h
o=t.a.c
n=t.gcE()
m=B.a([],x.Y)
for(s=d.length,r=0;r<d.length;d.length===s||(0,B.I)(d),++r)m.push(d[r].apu())
w=4
return B.b(p.aQ("String","grifos_trechos_"+o.r+"_"+n.a,C.U.bi(m,null)),$async$tf)
case 4:w=5
return B.b(p.aQ("Bool","grifo_"+t.a.c.r+"_"+t.gcE().a,d.length!==0),$async$tf)
case 5:if(t.c==null){u=!1
w=1
break}t.l(new D.cHq(t,d))
w=6
return B.b(D.a3F(t.a.c,t.gcE(),d),$async$tf)
case 6:q=h
o=t.c
if(o==null){u=q
w=1
break}if(f){n=q?e+" na sua conta.":e+" neste aparelho."
o.a_(x.q).f.aJ(B.cK(null,null,null,null,null,C.t,null,B.d(n,null,null,null,null,null,null,null,null,null),null,C.ac,null,null,null,null,null,null,null,null,null,null))}u=q
w=1
break
case 1:return B.j(u,v)}})
return B.k($async$tf,v)},
bBC(d,e){return d.a===e.a&&d.b===e.b&&d.c===e.c},
ait(d){var w,v,u,t,s,r
for(w=J.aj(this.Q),v=d.a,u=d.c,t=d.b;w.t();){s=w.gC(w)
r=!1
if(s.a===v)if(s.b<u)if(t<s.c)r=s.r.length!==0||s.w.length!==0
if(r)return d.bWY(s.r,s.w)}return d},
uR(d){return this.b9k(d)},
b9k(d){var w=0,v=B.l(x.H),u,t=this,s,r,q,p,o,n,m
var $async$uR=B.h(function(e,f){if(e===1)return B.i(f,v)
for(;;)switch(w){case 0:m=t.c
m.toString
w=3
return B.b(D.eHh(m,d),$async$uR)
case 3:s=f
if(t.c==null||s==null){w=1
break}w=s.a===A.Vv?4:5
break
case 4:m=J.bO(t.Q,new D.cGl(t,s))
m=B.G(m,m.$ti.i("K.E"))
w=6
return B.b(t.S_(m,"Grifo removido"),$async$uR)
case 6:w=1
break
case 5:t.l(new D.cGm(t,s))
m=B.a([],x.Z)
for(r=J.aj(t.Q),q=s.b,p=q.b,o=q.c;r.t();){n=r.gC(r)
m.push(n.a===q.a&&n.b===p&&n.c===o?q:n)}w=7
return B.b(t.S_(m,q.r.length===0&&q.w.length===0?"Grifo salvo":"Anota\xe7\xe3o do grifo salva"),$async$uR)
case 7:case 1:return B.j(u,v)}})
return B.k($async$uR,v)},
ahD(d){var w,v,u=B.a([],x.Z)
for(w=J.aj(this.Q);w.t();){v=w.gC(w)
if(!C.c.aP(d,new D.cHk(v)))u.push(v)}C.c.v(u,d)
C.c.b9(u,new D.cHl())
return u},
Gw(d,e){return this.bcF(d,e)},
bcE(d){return this.Gw(d,!0)},
bcF(d,e){var w=0,v=B.l(x.H),u,t=this,s,r,q
var $async$Gw=B.h(function(f,g){if(f===1)return B.i(g,v)
for(;;)switch(w){case 0:q=t.as
if(q==null||C.b.q(q.a[3]).length===0){w=1
break}s=q.a
r=t.ait(new D.kh(s[2],s[1],s[0],d,s[3],"manual","",C.r))
w=3
return B.b(t.tf(t.ahD(B.a([r],x.Z)),"Trecho grifado",!1),$async$Gw)
case 3:w=t.c!=null&&e?4:5
break
case 4:w=6
return B.b(t.uR(r),$async$Gw)
case 6:case 5:case 1:return B.j(u,v)}})
return B.k($async$Gw,v)},
YY(d){return this.bcH(d)},
bcH(d){var w=0,v=B.l(x.H),u,t=this,s,r,q,p,o
var $async$YY=B.h(function(e,f){if(e===1)return B.i(f,v)
for(;;)switch(w){case 0:o=B.a([],x.Z)
for(s=d.length,r=0;r<d.length;d.length===s||(0,B.I)(d),++r){q=d[r].a
p=q[3]
if(C.b.q(p).length!==0)o.push(t.ait(new D.kh(q[2],q[1],q[0],t.CW,p,"manual","",C.r)))}if(o.length===0){w=1
break}w=3
return B.b(t.tf(t.ahD(o),"Trecho grifado",!1),$async$YY)
case 3:case 1:return B.j(u,v)}})
return B.k($async$YY,v)},
Gx(d,e){return this.bcI(d,e)},
bcI(d,e){var w=0,v=B.l(x.H),u=this,t,s,r,q,p,o
var $async$Gx=B.h(function(f,g){if(f===1)return B.i(g,v)
for(;;)switch(w){case 0:o=B.a([],x.Z)
for(t=d.length,s=0;s<d.length;d.length===t||(0,B.I)(d),++s){r=d[s]
o.push(u.ait(new D.kh(r.a,r.b,r.c,e,r.e,"voz","",C.r)))}t=u.ahD(o)
q=o.length===1
p=q?"Trecho grifado por voz":"Trechos grifados por voz"
w=2
return B.b(u.tf(t,p,!q),$async$Gx)
case 2:w=u.c!=null&&o.length===1?3:4
break
case 3:w=5
return B.b(u.uR(C.c.gd_(o)),$async$Gx)
case 5:case 4:return B.j(null,v)}})
return B.k($async$Gx,v)},
bcr(d,e,f,g){var w,v,u=this,t=J.bO(u.Q,new D.cH0(d,e,f))
if(!t.gae(0)){u.uR(t.gN(0))
return}if(u.dy&&!u.at){w=u.gagb()
v=new B.R(w,new D.cH1(d,e,f),B.a_(w).i("R<1>"))
if(!v.gae(0)){w=u.c
w.toString
D.e9u(w,v.gN(0))
return}}if(!u.at)return
u.as=new B.ak8([f,e,d,g])
u.Gw(u.CW,!1)},
Gu(){var w=0,v=B.l(x.H),u,t=2,s=[],r=this,q,p,o,n
var $async$Gu=B.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:w=r.ay?3:4
break
case 3:w=5
return B.b(r.db.hS(),$async$Gu)
case 5:if(r.c!=null)r.l(new D.cGR(r))
w=1
break
case 4:r.l(new D.cGS(r))
t=7
w=10
return B.b(r.db.vP(new D.cGT(r),new D.cGU(r),new D.cGV(r)),$async$Gu)
case 10:t=2
w=9
break
case 7:t=6
n=s.pop()
o=B.a2(n)
if(o instanceof Au.RC){q=o
if(r.c==null){w=1
break}r.l(new D.cGW(r))
q.toString
r.c.a_(x.q).f.aJ(B.cK(null,null,null,null,null,C.t,null,B.d("Permiss\xe3o de microfone negada ou indispon\xedvel. Confira a permissao do microfone.",null,null,null,null,null,null,null,null,null),null,C.ac,null,null,null,null,null,null,null,null,null,null))}else{if(r.c==null){w=1
break}r.l(new D.cGX(r))
r.c.a_(x.q).f.aJ(B.cK(null,null,null,null,null,C.t,null,B.d("Reconhecimento de voz indisponivel neste aparelho ou navegador.",null,null,null,null,null,null,null,null,null),null,C.ac,null,null,null,null,null,null,null,null,null,null))}w=9
break
case 6:w=2
break
case 9:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$Gu,v)},
bHx(d){var w,v=this,u=null,t=D.eN3(v.gcE().c,d,v.dx),s=t.a
if(s.length===0){v.c.a_(x.q).f.aJ(B.cK(u,u,u,u,u,C.t,u,B.d("Nao consegui identificar o trecho. Fale o trecho como esta no artigo.",u,u,u,u,u,u,u,u,u),u,C.ac,u,u,u,u,u,u,u,u,u,u))
return}w=t.b
if(w==null)w=v.ch?v.CW:u
if(w==null){v.l(new D.cHo(v,t))
v.c.a_(x.q).f.aJ(B.cK(u,u,u,u,u,C.t,u,B.d("Entendi o trecho. Escolha a cor na barra do grifo.",u,u,u,u,u,u,u,u,u),u,C.ac,u,u,u,u,u,u,u,u,u,u))
return}v.Gx(s,w)},
aB6(){var w=this
if(w.ay)w.db.hS()
w.l(new D.cHj(w))},
b9m(){var w=null,v=this.gagb(),u=this.c
u.toString
B.dk(C.x,w,new D.cGB(this,v,u),w,u,!0,!0,!0,B4.dy,w,w,!1,!1,x.H)},
A(a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2=this,a3=null,a4=a2.e.k(0,a2.a.c.a+"-"+a2.gcE().a),a5=a2.gagb(),a6=x.w,a7=B.ac(a9,C.Y,a6).w,a8=a2.gmo()?"Artigo":a2.w
if(!a2.gmo())w=(a2.x!=null||L.dU6(a2.a.c.e,a2.gcE().a))&&A.dM5.k(0,a8)
else w=!1
v=B.cW(0,new B.e6(!0,B.aS(B.dQ("assets/images/brasao-republica.webp",C.v,a3,480,a3,a3,a3,!1,C.b1,C.cR,!1,240,A.f9r,A.aBM,a3,240),a3,a3,a3),a3),a3,0,0,0)
u=B.t(a3,a3,C.h,a3,a3,new B.u(C.f.j(0.28),a3,a3,B.r(999),a3,a3,C.k),a3,4,a3,a3,a3,a3,a3,40)
t=a2.at&&!a2.ax?C.d2:C.h7
s=a4?C.de:C.c8
s=B.b6(a3,a3,a3,a3,B.ak(s,a4?C.db:C.a4,a3,a3,a3,26),a3,a3,new D.cHz(a2),a3,a3,a3,"Favoritar",a3)
r=a2.dx
q=r?C.uU:C.yv
q=B.ak(q,r?C.o:C.a4,a3,a3,a3,26)
r=r?"Ocultar reda\xe7\xf5es":"Mostrar reda\xe7\xf5es"
p=x.p
r=B.M(B.a([s,B.b6(a3,a3,a3,a3,q,a3,a3,new D.cHA(a2),a3,a3,a3,r,a3),C.bH,A.dOl],p),C.j,a3,C.d,C.e,0,a3,a3)
q=B.a([B.a0(B.d(P.p5(a2.gcE().a),a3,a3,a3,a3,a3,A.dWY,a3,a3,a3),1)],p)
if(!a2.gmo()&&D.eda(a2.a.c.e,a2.gcE().a))q.push(new D.axi(a2.dy,a2.gbbK(),a3))
else if(a2.a.c.w.length!==0){s=B.r(999)
o=B.r(999)
q.push(B.aB(!1,s,!0,B.t(a3,A.dIK,C.h,a3,a3,new B.u(C.x,a3,B.ah(C.f.j(0.12),1),o,a3,a3,C.k),a3,a3,a3,a3,A.b4b,a3,a3,a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,new D.cHB(a2),a3,a3,a3,a3,a3,a3,a3))}s=B.a([new B.B(A.a0X,r,a3),new B.B(A.b5U,B.M(q,C.j,a3,C.d,C.e,0,a3,a3),a3)],p)
if(!a2.gmo()){r=B.a([],p)
q=B.a(["Artigo","Ideia","Entenda","Exemplo"],x.s)
if(a2.gaBJ())q.push("F\xf3rmula")
else q.push("Pegadinhas")
o=q.length
n=0
for(;n<q.length;q.length===o||(0,B.I)(q),++n){m=q[n]
l=new B.ap(12,12)
k=a2.w===m
j=k?C.o:C.J
i=new B.ap(12,12)
k=k?C.f:C.a4
r.push(new B.B(B0.a_w,B.aB(!1,new B.aC(l,l,l,l),!0,B.t(C.v,B.d(m,a3,a3,a3,a3,a3,new B.o(!0,k,a3,a3,a3,a3,14,C.a_,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,a3,a3),C.h,a3,a3,new B.u(j,a3,a3,new B.aC(i,i,i,i),a3,a3,C.k),a3,a3,a3,a3,C.ch,a3,a3,a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,new D.cHG(a2,m),a3,a3,a3,a3,a3,a3,a3),a3))}s.push(B.t(a3,B.bo(!0,a3,r,a3,a3,C.f5,a3,a3,C.F,!1),C.h,a3,a3,A.aJ_,a3,44,a3,C.D9,a3,a3,a3,a3))}r=w?0:20
q=w?0:20
o=a8==="Artigo"
if(o)l=a2.gmo()?104:140
else l=84
if(o){k=B.a([],p)
if(a2.gcE().b.length!==0)C.c.v(k,B.a([B.d(a2.gcE().b.toUpperCase(),a3,a3,a3,a3,a3,A.dVk,a3,a3,a3),C.aa,B.t(a3,a3,C.h,a3,a3,new B.u(a3,a3,a3,a3,a3,new B.aZ(C.ab,C.aG,C.R,B.a([C.o.j(0.35),C.o.j(0.08),C.J],x.W),a3,a3),C.k),a3,1,a3,a3,a3,a3,a3,a3),BJ.lw],p))
j=a2.gcE()
i=P.p5(a2.gcE().a)
h=a2.f
g=a2.dx
f=B.a([],x.Z)
for(e=a5.length,n=0;n<a5.length;a5.length===e||(0,B.I)(a5),++n)f.push(a5[n].b)
C.c.v(f,a2.Q)
e=a2.p1
d=a2.gbmf()
a0=a2.k2
a0=a0>=0?a2.k1[a0].a:-1
k.push(new D.adA(j.c,i,h+1,g,f,a2.at,a2.gbcq(),a2.CW,a2.gbcG(),e,a2.p4,d,a0,a2.id,a3))
j=a2.r
if(j.length!==0)C.c.v(k,B.a([C.bn,B.qg(B.hZ(!1,a3,a3,a3,!0,a3,a3,a3,!0,a3,a3,A.bxQ,a3,a3,a3,a3,a2.gaAr(),!1,a3,a3,a3,a3,a3,B.d(j,a3,a3,a3,a3,a3,a3,a3,a3,a3),a3,A.axJ,a3,a3),a3,a3,a3,a3)],p))
k=B.x(k,C.n,a3,C.d,C.e,0,C.i)}else if(a8==="F\xf3rmula"&&a2.gaBJ()){k=A.al9.h(0,L.b_a(a2.gcE().a))
k.toString
k=new D.aw3(k,a3)}else{k=a2.x
if(k!=null){j=a2.f
i=a2.a.c
i=new D.atK(k,a8,j+1,i.d,i.a,a2.gcE().a,a2.ga_M(),a3)
k=i}else k=L.dU6(a2.a.c.e,a2.gcE().a)&&A.dKT.k(0,a8)?new D.atN(a2.gcE().a,a8,a2.f+1,a3):new D.a4T(a8,a2.y,a2.f+1,a3)}s.push(new B.B(new B.O(r,24,q,l),k,a3))
t=B.a0(B.bo(!0,a3,s,a2.ok,a3,C.X,t,a3,C.A,!1),1)
s=B.ac(a9,C.aB,a6).w.ax?C.a1:C.hY
if(o){r=B.ah(C.f.j(0.15),1)
q=B.r(32)
l=B.a([],p)
if(!a2.gmo()){k=B.a0(a2.adv("grade","Fun\xe7\xf5es",a2.gb9h()),1)
j=B.a0(a2.adv("alvo","Praticar",a2.gb9N()),1)
i=B.r(999)
h=$.cF()
C.c.v(l,B.a([k,j,B.a0(B.aB(!1,i,!0,new B.ab(76,58,new B.aN(C.v,a3,C.a0,C.h,B.a([B.bh(a3,new B.py(new D.cHH(a2),B.t(a3,A.aRb,C.h,a3,a3,new B.u(a3,a3,B.ah(C.x,4),a3,B.a([new B.bt(0,C.ar,C.o.j(0.45),C.hG,20)],x.V),A.bZ5,C.ag),a3,72,a3,a3,a3,a3,a3,72),h,a3),a3,a3,a3,a3,-34,a3),A.dsG],p),a3),a3),a3,!0,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a2.gbF_(),a3,a3,a3,a3,a3,a3,a3),1)],p))}l.push(B.a0(a2.adv("nota","Anota\xe7\xf5es",a2.gaAr()),1))
k=a2.at||J.ch(a2.Q)||a5.length!==0||a2.z.k(0,a2.gcE().a)
l.push(B.a0(a2.awN("pena","Grifar",a2.gauE(),k,J.aq(a2.Q)+a5.length),1))
q=new B.B(C.D_,new B.bZ(C.v,a3,1,new B.b7(C.Bi,B.t(a3,B.cg(!0,B.M(l,C.d5,a3,C.d,C.e,0,a3,a3),C.X,!1),C.h,a3,a3,new B.u(C.mX,a3,r,q,C.Q0,a3,C.k),a3,a3,A.f8l,a3,C.dL,a3,a3,a3),a3),a3),a3)
r=q}else r=A.dOU
s=B.x(B.a([C.y,u,t,B.xd(C.b7,r,C.t,C.aE,s,a3)],p),C.j,a3,C.d,C.e,0,C.i)
r=C.o.j(0.45)
r=B.bh(a3,B.bz(a3,!0,a3,B.aY(!1,C.G,!0,a3,B.aB(!1,a3,!0,A.dPi,C.b4,!0,a3,a3,a3,a3,A.faF,a3,a3,a3,a3,a3,a3,new D.cHI(a9),a3,a3,a3,a3,a3,a3,a3),C.h,C.o,8,a3,r,C.b4,a3,a3,C.T),!1,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Fechar artigo",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,C.a8,a3),a3,a3,a3,16,24,a3)
u=o?104:20
u=B.bh(u,new B.py(new D.cHJ(a2),a3,$.cF(),a3),a3,a3,0,0,a3,a3)
if(o)t=!a2.gmo()&&a2.p1>=0?188:108
else t=24
q=a2.fx?B.ac(a9,C.ft,a6).w.f.d:0
l=B.ac(a9,C.aB,a6).w.ax?C.a1:C.kb
if(a2.fx){a6=C.l.U(B.ac(a9,C.Y,a6).w.a.a-32,280,420)
k=B.r(999)
j=B.ah(C.bP.j(0.55),1)
i=a2.fy
h=B.a0(B.cT(a3,C.r,!0,a3,!0,C.t,a3,B.cV(),i,a3,a3,a3,a3,a3,2,A.bz5,C.D,!0,a3,a3,!0,a3,!1,a2.go,C.aJ,a3,a3,a3,A.f7h,a3,a3,a3,a3,a3,1,a3,a3,!1,"\u2022",a3,a2.gbfZ(),a3,new D.cHK(a2),a3,!1,a3,a3,!1,a3,!0,a3,C.an,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,AX.Uc,!0,C.ai,a3,C.aR,a3,C.jP,a3,a3),1)
if(C.b.q(i.a.a).length===0)i=""
else{i=a2.k1.length
i=i===0?"0":""+(a2.k2+1)+"/"+i}i=B.d(i,A.f5U,a3,a3,a3,a3,BV.HW,a3,a3,a3)
g=a2.k1.length===0
f=B.b6(a3,a3,a3,a3,A.btz,a3,A.fee,g?a3:new D.cHL(a2),a3,a3,a3,"Ocorr\xeancia anterior",C.dG)
a6=B.t(a3,B.M(B.a([A.bup,C.P,h,i,f,B.b6(a3,a3,a3,a3,M.a3c,a3,A.f5K,g?a3:new D.cHM(a2),a3,a3,a3,"Pr\xf3xima ocorr\xeancia",C.dG),B.b6(a3,a3,a3,a3,C.Ou,a3,A.f8x,a2.gbp7(),a3,a3,a3,"Fechar busca",C.dG)],p),C.j,a3,C.d,C.e,0,a3,a3),C.h,a3,a3,new B.u(C.x,a3,j,k,Aj.P5,a3,C.k),a3,a3,A.fef,a3,A.b3S,a3,a3,a6)}else{a6=C.bP.j(0.55)
a6=B.bz(a3,!0,a3,B.aY(!1,C.G,!0,a3,B.aB(!1,a3,!0,A.dOL,C.b4,!0,a3,a3,a3,a3,A.f8X,a3,a3,a3,a3,a3,a3,a2.gb8D(),a3,a3,a3,a3,a3,a3,a3),C.h,C.x,6,a3,a3,new B.hg(0,new B.as(a6,1,C.C,-1)),a3,a3,C.T),!1,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Buscar palavra neste artigo",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,C.a8,a3)}l=B.a([new B.f5(a2.k4,new D.cHN(a2),a3,a3,x.ae),B.xd(C.aG,a6,C.t,C.aE,l,a3),C.Z],p)
if(a2.fr){a6=B.r(18)
k=B.ah(C.f.j(0.12),1)
C.c.v(l,B.a([B.t(a3,B.x(B.a([B.b6(a3,a3,a3,a3,A.bvH,a3,A.f8b,new D.cHC(a2),a3,a3,a3,"Aumentar fonte",a3),B.d(""+C.l.ac(a2.f+1)+"px",a3,a3,a3,a3,a3,Am.pw,a3,a3,a3),B.b6(a3,a3,a3,a3,A.bq_,a3,A.fd9,new D.cHD(a2),a3,a3,a3,"Diminuir fonte",a3)],p),C.j,a3,C.d,C.H,0,C.i),C.h,a3,a3,new B.u(C.x,a3,k,a6,Aj.P5,a3,C.k),a3,a3,a3,a3,AM.MD,a3,a3,a3),C.Z],p))}a6=C.o.j(0.5)
l.push(B.bz(a3,!0,a3,B.aY(!1,C.G,!0,a3,B.aB(!1,a3,!0,A.dOR,C.b4,!0,a3,a3,a3,a3,A.fcL,a3,a3,a3,a3,a3,a3,new D.cHE(a2),a3,a3,a3,a3,a3,a3,a3),C.h,C.o,8,a3,a6,C.b4,a3,a3,C.T),!1,a3,a3,a3,!1,a3,!1,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,"Aumentar a fonte do texto",a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,a3,C.a8,a3))
l=B.a([v,s,r,u,B.bh(t+q,B.x(l,C.d5,a3,C.d,C.H,0,C.i),a3,a3,a3,16,a3,a3)],p)
if(a2.at&&o){a6=B.r(22)
v=B.r(22)
u=B.ah(C.al.j(0.55),1)
t=a2.ax
s=B.ak(t?Aw.oN:C.nn,C.al,a3,a3,a3,20)
if(a2.cy.length!==0)t="Entendi o trecho. Escolha a cor."
else if(t)t=a2.ay?"Ouvindo... fale o trecho e a cor.":"Toque no microfone e fale o trecho."
else t="Canetinha ativa: passe o dedo sobre o trecho. Toque num grifo para anotar. Feche para rolar."
t=B.a([B.M(B.a([s,C.P,B.a0(B.d(t,a3,a3,a3,a3,a3,C.I3,a3,a3,a3),1),B.b6(a3,a3,a3,a3,BP.Oq,a3,a3,a2.gbpa(),a3,a3,a3,"Fechar grifo",a3)],p),C.j,a3,C.d,C.e,0,a3,a3)],p)
if(a2.ay)t.push(A.dfx)
s=a2.cx
if(s.length!==0)t.push(new B.B(C.bU,B.d('"'+s+'"',a3,2,C.w,a3,a3,C.lD,a3,a3,a3),a3))
s=B.a([],p)
for(r=A.mp.gbV(A.mp),r=r.gS(r),q=x.O;r.t();){p=r.gC(r)
o=p.a
k=p.b.j(0.95)
j=a2.CW===o?C.f:C.f.j(0.35)
i=a2.CW===o
a1=new B.as(j,i?3:1,C.C,-1)
j=i?A.bw1:a3
s.push(new B.B(C.cv,B.aB(!1,a3,!0,B.t(a3,j,C.h,a3,a3,new B.u(k,a3,new B.br(a1,a1,a1,a1),a3,a3,a3,C.ag),a3,36,a3,a3,a3,a3,a3,36),C.b4,!0,a3,a3,a3,a3,new B.z("grifo-cor-"+o,q),a3,a3,a3,a3,a3,a3,new D.cHF(a2,p),a3,a3,a3,a3,a3,a3,a3),a3))}s.push(C.bH)
r=a2.ay
q=r?"Parar de ouvir":"Grifar por voz"
p=r?A.bnR:Aw.oN
s.push(B.b6(a3,a3,a3,a3,B.ak(p,r?C.ct:C.al,a3,a3,a3,a3),a3,a3,a2.gbbV(),a3,a3,a3,q,a3))
if(J.ch(a2.Q))s.push(B.b6(a3,a3,a3,a3,A.a46,a3,a3,a2.gauE(),a3,a3,a3,"Apagar grifos",a3))
t.push(B.M(s,C.j,a3,C.d,C.e,0,a3,a3))
l.push(B.bh(104,B.aY(!1,C.G,!0,a6,B.t(a3,B.x(t,C.n,a3,C.d,C.H,0,C.i),C.h,a3,a3,new B.u(a3,a3,u,v,a3,a3,C.k),a3,a3,a3,a3,C.a_Z,a3,a3,a3),C.h,C.x,12,a3,a3,a3,a3,a3,C.T),a3,a3,12,12,a3,a3))}return new B.bZ(C.b7,a3,a3,B.aY(!1,C.G,!0,C.jt,new B.ab(a3,a7.a.b*0.9,new B.aN(C.V,a3,C.a0,C.h,l,a3),a3),C.a3,C.x,0,a3,a3,a3,a3,a3,C.T),a3)},
awN(d,e,f,g,h){var w,v,u=null,t=B.r(16),s=g?C.o:C.f.j(0.92),r=x.p
s=B.a([new D.a8c(d,28,s,u)],r)
if(h>0){w=B.r(999)
v=B.ah(C.x,2)
s.push(B.bh(u,B.t(C.v,B.d(""+h,u,u,u,u,u,A.e8Z,u,u,u),C.h,u,A.aIw,new B.u(C.bq,u,v,w,u,u,C.k),u,u,A.f8J,u,Ag.a0Q,u,u,u),u,u,u,-11,-7,u))}return B.aB(!1,t,!0,new B.B(Bs.kf,B.x(B.a([new B.aN(C.V,u,C.a0,C.h,s,u),C.ak,B.d(e,u,1,u,u,u,B.af(u,u,g?C.o:C.f.j(0.86),u,u,u,u,u,u,u,u,11,u,u,C.aN,u,1.1,!0,u,u,u,u,u,u,u,u),u,u,u)],r),C.j,u,C.d,C.H,0,C.i),u),u,!0,u,u,u,u,u,u,u,u,u,u,u,f,u,u,u,u,u,u,u)},
adv(d,e,f){return this.awN(d,e,f,!1,0)}}
D.QJ.prototype={
K(){return new D.aTU()}}
D.aTU.prototype={
ga2p(){var w,v,u=this.a
if(u.c.e!=="CP")return null
for(w=0;w<7;++w){v=A.aeA[w]
if(v.a===u.d.a)return v}return null},
Zj(d,e,f){var w=null,v=x.p
return B.qg(new B.B(C.af,B.x(B.a([B.M(B.a([B.ak(f,C.o,w,w,w,22),C.P,B.a0(B.d(d,w,w,w,w,w,BI.ax2,w,w,w),1)],v),C.j,w,C.d,C.e,0,w,w),C.Z,E.jO(e,w,w,A.dUQ,w)],v),C.n,w,C.d,C.e,0,C.i),w),w,w,w,w)},
A(d){var w,v,u,t,s,r,q=this,p=null,o=q.ga2p(),n=O.e7(d)?64:p,m=O.e7(d)?B.fg(p,new D.cN0(d)):p,l=q.a
l=B.f1(p,p,p,p,p,p,p,m,n,p,B.d(l.c.a+" \xb7 "+l.d.a,p,p,p,p,p,p,p,p,p),p)
n=B.a([B.e0(q.a.c.y,-0.15),B.e0(q.a.c.y,-0.62)],x.W)
m=B.d(q.a.d.a,p,p,p,p,p,B.af(p,p,C.f.j(0.85),p,p,p,p,p,p,p,p,p,p,p,C.K,p,p,!0,p,1,p,p,p,p,p,p),p,p,p)
w=q.a
v=w.d.b
u=x.p
v=B.a([m,C.N,B.d(v.length===0?w.c.a:v,p,p,p,p,p,AV.avg,p,p,p),C.N,B.d("Aula do artigo, um exemplo s\xf3 e artigo na \xedntegra.",p,p,p,p,p,B.af(p,p,C.f.j(0.9),p,p,p,p,p,p,p,p,p,p,p,p,p,p,!0,p,p,p,p,p,p,p,p),p,p,p)],u)
m=o==null
if(!m)C.c.v(v,B.a([F.bQ,A5.d1(BT.kr,p,A.edU,new D.cN1(q,d,o),B.bU(C.f,p,p,p,p,C.o,p,p,p,p,p,p,p,p))],u))
n=B.t(p,B.x(v,C.n,p,C.d,C.e,0,C.i),C.h,p,p,new B.u(p,p,p,C.eM,p,new B.aZ(C.aP,C.b5,C.R,n,p,p),C.k),p,p,p,p,A.b4O,p,p,1/0)
w=m?p:o.d
w=q.Zj("O que este artigo quer dizer?",w==null?"Leia o texto da lei e veja, em linguagem simples, o que ele manda, pro\xedbe ou permite.":w,C.uF)
v=q.Zj("Artigo na \xedntegra",q.a.d.c,C.aO)
m=m?p:o.e
m=q.Zj("Explicando para leigo",m==null?"A regra est\xe1 no texto acima. Guarde quem \xe9 atingido, qual conduta importa e qual consequ\xeancia a lei prev\xea.":m,C.km)
t=q.a
s=t.d
t=t.c
r=s.b
if(r.length===0)r=s.c
return B.by(l,p,B.bo(!0,p,B.a([n,new B.B(Bz.hd,B.x(B.a([w,C.aa,v,C.aa,m,C.aa,q.Zj("Recapitulando",s.a+" do "+t.a+": "+r+". Volte ao texto sempre que bater a d\xfavida.",C.d1)],u),C.j,p,C.d,C.e,0,C.i),p)],u),p,p,C.X,C.h7,p,C.A,!1),p,p,p)}}
D.aw3.prototype={
A(d){var w=this.c
return new A6.a7M(w.a,w.b,w.c,"","Equa\xe7\xe3o do Artigo",A.ff9)}}
D.mH.prototype={
gfo(){var w,v,u,t=this.e
if(t<=0)return""
w=C.m.ah(t,3600)
v=C.m.ah(C.m.a4(t,3600),60)
u=C.m.a4(t,60)
if(w>0)return""+w+":"+C.b.aM(C.m.n(v),2,"0")+":"+C.b.aM(C.m.n(u),2,"0")
return""+v+":"+C.b.aM(C.m.n(u),2,"0")},
aE(){var w=this,v=w.f
v=v==null?null:v.c4()
return B.a5(["videoId",w.a,"titulo",w.b,"canal",w.c,"thumb",w.d,"duracaoSegundos",w.e,"publicadoEm",v,"visualizacoes",w.r],x.N,x.z)},
gaq(){return this.b}}
D.Q1.prototype={}
D.aeb.prototype={
n(d){return y.l},
$ibu:1}
D.Rf.prototype={
K(){return new D.aUN()}}
D.aUN.prototype={
gbSf(){var w,v=D.aq4(this.a.f)
if(v.length!==0)return v
w=D.aq4(this.a.r)
return w.length!==0?w:"Tema deste artigo"},
a2(){this.a7()
this.bSe()
var w=this.a
Ay.zv("videoaula_artigo",w.d+":"+w.e,0)},
Dc(d){return this.bhd(d)},
bSe(){return this.Dc(!1)},
bhd(d){var w=0,v=B.l(x.H),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g
var $async$Dc=B.h(function(e,f){if(e===1){s.push(f)
w=t}for(;;)switch(w){case 0:h=++r.r
r.l(new D.dr0(r))
t=4
n=r.a
m=n.c
l=n.d
k=n.e
j=n.f
j=D.Mi(n.r,d,m,k,l,n.w,j)
w=7
return B.b(j,$async$Dc)
case 7:q=f
if(r.c==null||!J.A(h,r.r)){w=1
break}r.l(new D.dr1(r,q))
t=2
w=6
break
case 4:t=3
g=s.pop()
p=B.a2(g)
o=B.am(g)
if(r.c==null||!J.A(h,r.r)){w=1
break}r.l(new D.dr2(r,p))
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$Dc,v)},
bde(d){var w,v
Ay.zv("videoaula_artigo_assistir",d.a,0)
w=this.c
w.toString
v=B.bk(new D.dqY(d),null,x.H)
B.ad(w,!1).ai(v)},
aNd(d,e){var w=null,v=B.r(999),u=B.ah(Af.eu,1)
return B.t(w,B.M(B.a([B.ak(d,C.bP,w,w,w,16),C.aS,B.d(e,w,w,w,w,w,A.dW7,w,w,w)],x.p),C.j,w,C.d,C.H,0,w,w),C.h,w,w,new B.u(C.x,w,u,v,w,w,C.k),w,w,w,w,AN.M9,w,w,w)},
bgW(d,e){var w,v,u,t,s,r,q,p,o,n=null,m=B.a([],x.s),l=d.c
if(l.length!==0)m.push(l)
if(d.gfo().length!==0)m.push(d.gfo())
l=d.f
if(l!=null)m.push(""+B.cH(l))
w=C.c.a3(m," \xb7 ")
m=""+(e+1)
l=d.b
v=B.r(20)
u=d.a
t=B.r(20)
s=B.ah(Af.eu,1)
r=d.d
r=r.length!==0?r:"https://i.ytimg.com/vi/"+u+"/hqdefault.jpg"
r=B.hH(r,C.v,720,new D.dqZ(),C.b_,!1,n,n,n,n,n,C.ck,n)
q=B.aS(B.t(n,A.buK,C.h,n,n,C.hu,n,58,n,n,n,n,n,58),n,n,n)
p=B.r(999)
o=x.p
p=B.a([r,A.aY7,q,B.bh(n,B.t(n,B.d("Op\xe7\xe3o "+m,n,n,n,n,n,Am.pw,n,n,n),C.h,n,n,new B.u(A.aSU,n,n,p,n,n,C.k),n,n,n,n,A.MG,n,n,n),n,n,12,n,12,n)],o)
q=B.a([B.d(l,n,3,C.w,n,n,A.awY,n,n,n)],o)
if(w.length!==0)C.c.v(q,B.a([C.dP,B.d(w,n,2,C.w,n,n,A.e6v,n,n,n)],o))
q.push(C.aa)
q.push(A.dIT)
return B.bz(n,!0,n,B.aY(!1,C.G,!0,v,B.aB(!1,n,!0,B.t(n,B.x(B.a([new Ax.jg(1.7777777777777777,new B.aN(C.V,n,C.c1,C.t,p,n),n),new B.B(Bv.qC,B.x(q,C.n,n,C.d,C.e,0,C.i),n)],o),C.n,n,C.d,C.e,0,C.i),C.h,n,n,new B.u(n,n,s,t,n,n,C.k),n,n,n,n,n,n,n,n),n,!0,n,n,n,n,new B.z("videoaula-artigo-"+u,x.O),n,n,n,n,n,n,new D.dr_(this,d),n,n,n,n,n,n,n),C.a3,C.x,0,n,n,n,n,n,C.T),!1,n,n,n,!1,n,!1,n,n,n,n,n,n,n,n,n,n,n,"Assistir videoaula "+m+": "+l,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,C.a8,n)},
bo9(){var w=null
return new B.B(A.b3n,B.x(B.a([A.brB,C.L,B.d(this.e instanceof D.aeb?y.l:"N\xe3o consegui buscar as videoaulas agora. Confira a conex\xe3o e tente de novo.",w,w,w,w,w,A.dYa,C.I,w,w),F.bQ,A5.d1(Ao.iA,A.fb7,C.cQ,new D.dr3(this),B.bU(C.o,w,w,w,w,C.f,w,w,A.b5A,w,w,w,w,w))],x.p),C.j,w,C.d,C.e,0,C.i),w)},
A(d){var w,v,u,t,s=this,r=null,q=s.d,p=O.e7(d)?64:r,o=O.e7(d)?B.fg(r,new D.dr4(d)):r,n=x.p
p=B.f1(B.a([B.b6(r,r,r,r,Ao.iA,r,r,s.f?r:new D.dr5(s),r,r,r,"Atualizar videoaulas",r)],n),C.M,r,r,0,C.f,r,o,p,r,A.ek6,r)
o=s.a
o=B.a([B.d(o.e+" \xb7 "+o.c,r,r,r,r,r,A.e0z,r,r,r),C.ak,B.d(s.gbSf(),r,r,r,r,r,A.dYn,r,r,r),C.N,A.ejI],n)
w=q!=null
if(w){v=q.c==="youtube_api"
u=v?A.O0:A.bpn
u=B.a([C.aa,B.cv(C.aA,B.a([s.aNd(u,v?"Busca no YouTube":"Cat\xe1logo de Videoaulas"),s.aNd(A.bnm,""+q.a.length+" op\xe7\xf5es")],n),C.aM,r,8,8)],n)
v=q.d
if(v.length!==0)C.c.v(u,B.a([C.Z,B.d(v,r,r,r,r,r,AS.axl,r,r,r)],n))
C.c.v(o,u)}o=B.a([B.x(o,C.n,r,C.d,C.e,0,C.i),K.d7],n)
if(s.f)o.push(A.dfi)
else if(s.e!=null)o.push(s.bo9())
else if(w)for(w=q.a,t=0;t<w.length;++t){v=B.a([s.bgW(w[t],t)],n)
if(t<w.length-1)v.push(C.L)
C.c.v(o,v)}return B.by(p,C.M,B.cg(!0,B.aS(new B.b7(C.iV,Bh.PP(B.bo(!0,r,o,r,r,A.b4t,C.h7,r,C.A,!1),C.o,new D.dr6(s)),r),r,r,r),C.X,!1),r,r,A.f8r)}}
D.cg3.prototype={
gCe(){var w,v=this,u=v.go
if(u===$){w=B.aA(v.fr)
v.go!==$&&B.bb()
u=v.go=w.ax}return u},
ghR(){var w,v,u,t=this,s=t.id
if(s===$){w=B.aA(t.fr)
t.id!==$&&B.bb()
s=t.id=w.ok}w=s.as
if(w==null)w=null
else{v=t.gCe()
u=v.rx
v=u==null?v.k3:u
v=w.ci(v)
w=v}return w},
gdi(d){return new B.bQ(new D.cg4(this),x.bc)},
gc5(d){return C.J},
gcc(){return C.J},
gw3(){var w=this.gCe(),v=w.rx
w=v==null?w.k3:v
return w},
gwa(){var w=this.gCe(),v=w.rx
w=v==null?w.k3:v
return w},
geU(){var w=this.gCe(),v=w.to
if(v==null){v=w.I
w=v==null?w.k3:v}else w=v
w=new B.as(w,1,C.C,-1)
return w},
gig(){var w=null,v=this.gCe(),u=v.rx
v=u==null?v.k3:u
return new B.hY(18,w,w,w,w,v,w,w,w)},
gcB(d){return C.dL},
gww(){var w=this.ghR(),v=w==null?null:w.r
if(v==null)v=14
w=B.cy(this.fr,C.bx)
w=w==null?null:w.gc_()
w=B.vH(C.fj,C.cv,B.az((w==null?C.aX:w).aW(0,v)/14-1,0,1))
w.toString
return w}}
D.axe.prototype={
A(d){var w=null
B.aA(d)
B.aA(d)
return Bi.aAB(!1,w,C.b4,w,w,w,w,C.h,w,new D.cg3(d,!0,!1,w,w,w,w,w,w,w,w,w,!0,w,w,w,w,C.eX,w,w,w,0,w,w,w,w),w,AP.a3u,w,w,w,w,w,w,!0,this.d,w,w,w,w,this.z,w,w,w,w,!1,w,w,w,w,w,w,w,!0,w,w)}}
var z=a.updateTypes(["C(kh)","~()","a9<~>()","~(c)","~(y8)","L<kh>(p,p,p,p)","C(bd)","p(kh)","Om(D,cd<T>,cd<T>)","~(uA)","~(y7)","a9<HA?>()","~(y6)","Km()","R0()","p(p,hx)","a9<~>(L<+fim,inicio,linha,trecho(p,p,p,c)>)","~(p,p,p,c)","Rf(D)","Rb(D)","ZR(D)","c(c)","QJ(D)","p(kh,kh)","C(I3)","~(I3)","c(kh)","mH()","p(aW<p,mH>,aW<p,mH>)","C(mH)","a9<L<mH>>(oe)","Rg(D)","a9<@>()","ZW(D)"])
D.b7P.prototype={
$1(d){return x.f.b(d)?B.bT(d,x.N,x.z):C.bK},
$S:493}
D.b7S.prototype={
$1(d){return d.c.length!==0||J.ch(d.a)},
$S:1250}
D.b7T.prototype={
$1(d){return d.b.length!==0||d.a.length!==0},
$S:1251}
D.b7R.prototype={
$1(d){return J.aq(d)===this.a.length},
$S:182}
D.dDG.prototype={
$0(){var w=0,v=B.l(x.T),u,t=2,s=[],r=[],q=this,p,o,n,m,l,k,j,i
var $async$$0=B.h(function(d,e){if(d===1){s.push(e)
w=t}for(;;)switch(w){case 0:t=4
l=q.a
k=q.b
w=7
return B.b(A0.Na("artigo_estudo_conteudo/"+l+"/"+k),$async$$0)
case 7:p=e
if(x.f.b(p)){o=D.dO4(B.bT(p,x.N,x.z))
if(o.gaW2()){$.dS6.m(0,q.c,o)
D.apK(l,k)
u=o
r=[1]
w=5
break}}w=8
return B.b(D.apK(l,k),$async$$0)
case 8:l=e
u=l
r=[1]
w=5
break
r.push(6)
w=5
break
case 4:t=3
i=s.pop()
n=B.a2(i)
m=B.am(i)
u=null
r=[1]
w=5
break
r.push(6)
w=5
break
case 3:r=[2]
case 5:t=2
$.e6N.H(0,q.c)
w=r.pop()
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$$0,v)},
$S:z+11}
D.csw.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l=null,k=B.cy(d,C.bx)
k=k==null?l:k.gc_()
w=(k==null?C.aX:k).aW(0,1)
k=e.b
v=k>=560&&w<=1.15
u=B.a([],x.m)
for(t=this.a,s=t.c.f,r=s.length,t=t.d,q=0;q<s.length;s.length===r||(0,B.I)(s),++q){p=s[q]
o=new B.ap(20,20)
n=new B.as(C.f.j(0.09),1,C.C,-1)
u.push(B.t(l,E.jO(p,l,l,new B.o(!0,H.k6,l,l,l,l,t,C.S,l,l,l,l,1.5,l,l,l,l,l,l,l,l,l,l,l,l,l),l),C.h,l,l,new B.u(C.x,l,new B.br(n,n,n,n),new B.aC(o,o,o,o),l,l,C.k),l,l,l,l,C.ei,l,l,l))}if(!v){k=x.p
t=B.a([],k)
for(m=0;m<u.length;++m){s=B.a([],k)
if(m>0)s.push(C.y)
s.push(u[m])
C.c.v(t,s)}return B.x(t,C.ax,l,C.d,C.e,0,C.i)}t=B.a([],x.p)
for(s=u.length,k=(k-12)/2,q=0;q<u.length;u.length===s||(0,B.I)(u),++q)t.push(new B.ab(k,l,u[q],l))
return B.cv(C.aA,t,C.aM,l,12,12)},
$S:494}
D.bjB.prototype={
$2(d,e){var w,v,u=null,t=e.b,s=C.l.U(t*0.74,220,360),r=this.a,q=r.gQ6(),p=x.O,o=this.b
if(o.length===0){r=r.gQ6()
r=B.aS(B.x(B.a([A.a3p,C.y,B.d("Imagem do exemplo ainda n\xe3o gerada para esta lei.",u,u,u,u,u,A.e1p,C.I,u,u)],x.p),C.j,u,C.d,C.H,0,C.i),u,new B.z("exemplo-sem-imagem-"+r,p),u)}else{w=r.gQ6()
w=new D.aeB(new B.ps(o,C.cR,C.v,C.m.U(C.l.ac(t*2),480,1080),C.j6,"Cena que representa o exemplo do "+r.gaIN(),u,A.Xy,u),new B.z("zoom-cena-exemplo-"+w,p))
r=w}o=C.k3.j(0.88)
w=B.r(999)
v=x.p
return new B.ab(u,s,new B.aN(C.V,u,C.c1,C.t,B.a([new B.fY(C.f,!0,u,new B.z("exemplo-fundo-branco-"+q,p)),new B.B(A.b3C,r,u),B.bh(u,new D.qk(B.t(u,B.M(B.a([new D.Yq(B.ak(A1.m5,C.f,u,u,u,15),u),new B.ab(6,u,u,u),B.d("CENA DO EXEMPLO",u,u,u,u,u,B.af(u,u,C.f,u,u,u,u,u,u,u,u,11,u,u,C.a_,u,1,!0,u,0.7,u,u,u,u,u,u),u,u,u)],v),C.j,u,C.d,C.H,0,u,u),C.h,u,u,new B.u(o,u,u,w,u,u,C.k),u,u,u,u,Aa.fW,u,u,u),0,u),u,u,14,u,14,u)],v),u),u)},
$S:198}
D.bU6.prototype={
$3(d,e,f){return B.hR(C.v,f,null,e,null,null)},
$S:174}
D.bf4.prototype={
$2(d,e){return d+e.d.length},
$S:z+15}
D.bf5.prototype={
$2(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k=null,j=a2.b>=720,i=this.a,h=i.goW(),g=i.gvB(),f=x.O,e=j?30:18,d=j?30:18,a0=B.r(6)
a0=B.df(C.ab,B.t(k,B.d(i.d.toUpperCase(),k,1,k,k,!1,A.axh,k,k,k),C.h,k,k,new B.u(C.q5,k,k,a0,k,k,C.k),k,k,k,k,C.fD,k,k,k),C.h,C.aU)
w=i.goW()
v=i.gvB()
u=B.r(18)
t=x.V
s=B.a([new B.bt(0,C.ar,C.o.j(0.22),C.rw,22)],t)
r=x.p
v=B.a([new B.bZ(C.ab,k,k,a0,k),C.aa,new D.qk(B.t(k,B.d(i.e,k,k,k,k,k,B.af(k,k,C.f,k,k,k,k,k,k,k,k,j?25:21,k,k,C.a_,k,1.28,!0,k,k,k,k,k,k,k,k),k,k,k),C.h,k,k,new B.u(C.o,k,k,u,s,k,C.k),k,k,new B.z("titulo-central-folha-"+w+"-"+v,f),k,A.b5d,k,k,1/0),0,k)],r)
a0=i.f
if(a0.length!==0)C.c.v(v,B.a([C.aa,B.d(a0,k,k,k,k,k,B.af(k,k,A.Ca,k,k,k,k,k,k,k,k,C.l.U(i.w,14,17),k,k,C.S,k,1.5,!0,k,k,k,k,k,k,k,k),k,k,k)],r))
v.push(C.y)
a0=i.Q
v.push(B.cv(C.aA,B.a([B.d(a0,k,k,k,k,k,B.af(k,k,A.Ca,k,k,k,k,k,k,k,k,12.5,k,k,C.aN,k,k,!0,k,k,k,k,k,k,k,k),k,k,k),A.bwk,B.d(i.gaw8(),k,k,k,k,k,A.dXN,k,k,k)],r),C.h4,k,2,2))
if(i.z){w=i.goW()
u=i.gvB()
s=B.r(24)
q=B.ah(C.c6.j(0.48),1.2)
t=B.a([new B.bt(0,C.ar,C.B.j(0.34),C.h_,26),new B.bt(0,C.ar,C.o.j(0.13),C.h0,30)],t)
p=B.r(17)
o=i.gaw8()
if(i.gawa().length===0)n=B.t(C.v,A.aYm,C.h,k,k,k,k,k,new B.z("personagem-sem-imagem-"+i.goW(),f),k,k,k,k,k)
else{n=i.goW()
m=i.gvB()
m=new D.aeB(new B.ps(i.gawa(),C.cR,C.v,960,C.j6,k,k,A.Xy,new B.z("personagem-folha-"+i.goW(),f)),new B.z("zoom-foto-folha-"+n+"-"+m,f))
n=m}a0=B.dL(p,new Ax.jg(1.3333333333333333,new B.fY(C.f,!0,B.bz(k,k,k,n,!1,k,k,k,!1,k,!1,k,k,k,k,k,k,k,k,k,k,k,"Personagem do mapa: cena do "+o+" de "+a0,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,k,C.a8,k),k),k),C.a3,k)
o=i.goW()
n=B.r(999)
p=B.ah(C.q5,1.6)
m=i.at
C.c.v(v,B.a([F.bQ,new D.qk(B.t(k,B.x(B.a([a0,new B.B(G.a0T,B.M(B.a([A.bwU,C.iI,A.b8i,C.ah,new D.Yq(B.t(C.v,B.d(m==null?""+i.c+"\xba":m,k,k,k,k,k,A.Td,C.I,k,k),C.h,k,A.aIo,new B.u(G.jx,k,p,n,k,k,C.k),k,k,new B.z("selo-folha-"+o,f),k,Y.kg,k,k,k),k)],r),C.j,k,C.d,C.e,0,k,k),k)],r),C.ax,k,C.d,C.e,0,C.i),C.h,k,k,new B.u(U.ow,k,q,s,t,k,C.k),k,k,new B.z("moldura-foto-folha-"+w+"-"+u,f),k,C.dL,k,k,k),1,k)],r))}a0=i.y
if(a0!=null)C.c.v(v,B.a([F.bQ,a0],r))
v.push(C.aK)
v.push(new D.qk(i.bKl(),1,k))
v.push(F.bQ)
a0=B.bh(14,B.eO(k,k,k,new D.aK6(k),C.aZ),k,k,10,k,14,2)
w=B.a([],r)
for(u=i.r,l=0;l<u.length;){t=B.a([],r)
if(l>0)t.push(C.aK)
s=i.bIi(l)
q=C.m.a4(l,6);++l
t.push(new B.aN(C.V,k,C.a0,C.h,B.a([new B.B(G.a0O,new D.qk(s,q,k),k),new B.dV(0,8,k,k,k,k,new B.aV(C.F,C.d,C.e,C.j,k,C.i,k,0,B.a([new D.qk(B.t(C.v,B.d(""+l,k,k,k,k,k,A.Td,k,k,k),C.h,k,k,G.tv,k,22,k,k,k,k,k,22),q,k),new B.Ad(new D.aSy(k),k,G.atC,k,k)],r),k),k)],r),k))
C.c.v(w,t)}v.push(new B.aN(C.V,k,C.a0,C.t,B.a([a0,B.x(w,C.ax,k,C.d,C.e,0,C.i)],r),k))
i=i.x
if(i!=null)C.c.v(v,B.a([K.d7,i],r))
return B.t(k,B.x(v,C.ax,k,C.d,C.e,0,C.i),C.h,k,k,A.aJN,k,k,new B.z("folha-mapa-artigo-"+h+"-"+g,f),k,new B.O(e,20,d,24),k,k,1/0)},
$S:210}
D.bf2.prototype={
$2(d,e){var w=null
return B.M(B.a([B.ak(d,C.c6,w,w,w,15),B8.iH,B.d(e,w,1,w,w,!1,A.dYA,w,w,w)],x.p),C.j,w,C.d,C.H,0,w,w)},
$S:342}
D.bf3.prototype={
$2$cabecalho(d,e){var w=null,v=e?C.f:C.a5,u=C.l.U(this.a.w,14,17),t=e?C.a_:C.S
return new B.B(AW.a_O,B.d(d,w,w,w,w,w,B.af(w,w,v,w,w,w,w,w,w,w,w,u-2,w,w,t,w,1.4,!0,w,w,w,w,w,w,w,w),w,w,w),w)},
$1(d){return this.$2$cabecalho(d,!1)},
$S:341}
D.dwf.prototype={
$1(d){return d.a.length!==0},
$S:z+6}
D.bl6.prototype={
$0(){var w=this.a
return w.d.$1(w.c[this.b])},
$S:0}
D.dBP.prototype={
$1(d){var w=null,v=x.p,u=B.M(B.a([A.b96,B.b6(w,w,w,w,B3.e8,w,A.faK,new D.dBO(d),w,w,w,"Fechar",w)],v),C.j,w,C.d,C.e,0,w,w),t=this.a,s=t.b,r=B.cv(C.aA,B.a([D.aYM(D.bRY(s),D.adK(s)),D.aYM("Import\xe2ncia "+D.dPg(t.c).toLowerCase(),C.f)],v),C.aM,w,7,7),q=D.adK(s).j(0.18),p=B.r(16)
s=B.ah(D.adK(s).j(0.55),1)
return B.cg(!0,B.dE(new B.B(A.b5B,B.x(B.a([u,r,C.aa,B.t(w,B.d(t.a,w,w,w,w,w,A.e3X,w,w,w),C.h,w,w,new B.u(q,w,s,p,w,w,C.k),w,w,w,w,C.hz,w,w,1/0),C.aa,B.d(t.d,w,w,w,w,w,B.af(w,w,C.f.j(0.86),w,w,w,w,w,w,w,w,15.5,w,w,w,w,1.6,!0,w,w,w,w,w,w,w,w),w,w,w),C.aa,B.d("Este grifo j\xe1 vem pronto e n\xe3o altera os grifos que voc\xea fez com a canetinha.",w,w,w,w,w,B.af(w,w,C.f.j(0.58),w,w,w,w,w,w,w,w,12.5,w,w,w,w,1.45,!0,w,w,w,w,w,w,w,w),w,w,w)],v),C.n,w,C.d,C.H,0,C.i),w),w,C.D,w,w,w,w,!1,C.A),C.X,!1)},
$S:45}
D.dBO.prototype={
$0(){B.ad(this.a,!1).aG(null)
return null},
$S:0}
D.bcs.prototype={
$3(d,e,f){var w=null
return B.h1(B.hn(B.hR(C.aP,f,w,0.985+0.015*e,w,w),new B.v(0,14*(1-e))),w,e)},
$S:68}
D.cve.prototype={
$2(d,e){var w=this.a.gqi().x
w===$&&B.f()
return B.hR(C.v,e,null,1+0.06*C.f3.ar(0,w),null,null)},
$S:95}
D.cf0.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=B.cy(d,C.bx)
p=p==null?q:p.gc_()
w=(p==null?C.aX:p).aW(0,1)
p=e.b
if(!(p>=560&&w<=1.15)){p=x.p
v=B.a([],p)
for(u=this.a.c,t=0;t<u.length;++t){s=B.a([],p)
if(t>0)s.push(C.y)
s.push(u[t])
C.c.v(v,s)}return B.x(v,C.ax,q,C.d,C.e,0,C.i)}v=B.a([],x.p)
for(u=this.a.c,s=u.length,p=(p-12)/2,r=0;r<u.length;u.length===s||(0,B.I)(u),++r)v.push(new B.ab(p,q,u[r],q))
return B.cv(C.aA,v,C.aM,q,12,12)},
$S:494}
D.c35.prototype={
$3(d,e,f){return B.h1(B.hn(f,new B.v(0,10*(1-e))),null,e)},
$S:68}
D.bZk.prototype={
$2(d,e){var w,v,u,t,s,r=null
if(!(e.b<560)){w=B.cy(d,C.bx)
w=w==null?r:w.gc_()
v=(w==null?C.aX:w).aW(0,1)>1.3}else v=!0
w=this.a
u=w.c
t=new D.ai9(u,w.e,w.f,w.r,r)
s=new D.ai9(u,w.w,w.x,w.y,r)
if(v)return B.x(B.a([t,A.df4,s],x.p),C.ax,r,C.d,C.e,0,C.i)
return B.M(B.a([B.a0(t,1),A.dgA,B.a0(s,1)],x.p),C.n,r,C.d,C.e,0,r,r)},
$S:118}
D.cf7.prototype={
$2(d,e){var w,v,u,t,s,r,q,p=null,o=B.cy(d,C.bx)
o=o==null?p:o.gc_()
w=(o==null?C.aX:o).aW(0,1)>1.3
if(e.b<560||w){o=x.p
v=B.a([],o)
for(u=this.a.c,t=0;t<u.length;++t){s=B.a([],o)
if(t>0)s.push(C.y)
s.push(u[t])
C.c.v(v,s)}return B.x(v,C.ax,p,C.d,C.e,0,C.i)}o=x.p
v=B.a([],o)
for(u=this.a.c,t=0;t<u.length;t+=2){s=B.a([],o)
if(t>0)s.push(C.y)
r=u[t]
q=t+1
q=q<u.length?u[q]:C.b9
s.push(new B.aV(C.F,C.d,C.e,C.n,p,C.i,p,0,B.a([new B.aO(1,C.Q,r,p),C.W,new B.aO(1,C.Q,q,p)],o),p))
C.c.v(v,s)}return B.x(v,C.j,p,C.d,C.e,0,C.i)},
$S:104}
D.c36.prototype={
$3(d,e,f){return B.h1(B.hn(f,new B.v(0,10*(1-e))),null,e)},
$S:68}
D.dn1.prototype={
$0(){return B.ad(this.a,!1).dc()},
$S:0}
D.dn2.prototype={
$2(d,e){var w=x.L
return new B.ec(e,!1,B.i0(d,new B.b2(e,new B.b_(A.ddM,C.O,w),w.i("b2<bv.T>")),null,!0),null)},
$S:92}
D.dn0.prototype={
$0(){var w=this.a
return w.l(new D.dn_(w,this.b))},
$S:0}
D.dn_.prototype={
$0(){return this.a.d=this.b},
$S:0}
D.cyC.prototype={
$2(d,e){var w,v,u,t=null,s=e.b>=560,r=x.p,q=B.a([B.a0(A.ebg,s?4:1)],r)
if(s)C.c.v(q,B.a([An.rN,A.b8X],r))
q=B.a([B.M(q,C.j,t,C.d,C.e,0,t,t),C.Z],r)
for(w=this.a.c.f,v=0;v<w.length;v=u){u=v+1
C.c.v(q,B.a([new D.aMM(u,w[v],s,t),C.y],r))}return B.x(q,C.j,t,C.d,C.e,0,C.i)},
$S:104}
D.dCL.prototype={
$1(d){return C.b.q(d)},
$S:7}
D.dCM.prototype={
$1(d){return d.length!==0},
$S:1}
D.dCN.prototype={
$1(d){return!S.e93(d)},
$S:1}
D.bhW.prototype={
$1(d){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
return d.b===B.n(w==null?"":w)},
$S:337}
D.bhX.prototype={
$0(){var w=this.a,v=w.h(0,"color")
w=v==null?w.h(0,"cor"):v
w=A.cUh.h(0,B.n(w==null?"":w))
if(w==null)w="amarelo"
return new B.aW(w,"",x.c_)},
$S:1258}
D.bhY.prototype={
$1(d){var w,v,u,t,s
for(w=B.n(d).split(","),v=w.length,u=this.a,t=0;t<v;++t){s=C.b.q(w[t])
if(s.length!==0&&!C.c.k(u,s))u.push(s)}},
$S:20}
D.dBU.prototype={
$3(d,e,f){return new D.Om(this.a,null)},
$C:"$3",
$R:3,
$S:z+8}
D.dBV.prototype={
$4(d,e,f,g){var w=x.L
return B.i0(g,new B.b2(B.dm(C.aE,e,null),new B.b_(C.kD,C.O,w),w.i("b2<bv.T>")),null,!0)},
$S:103}
D.ceC.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
D.ceD.prototype={
$0(){return this.a.r=this.b},
$S:0}
D.ceH.prototype={
$0(){B.ad(this.a,!1).aG(null)
return null},
$S:0}
D.ceI.prototype={
$0(){var w=this.a
return w.l(new D.ceG(w,this.b))},
$S:0}
D.ceG.prototype={
$0(){return this.a.f=this.b.a},
$S:0}
D.ceJ.prototype={
$0(){var w=this.a
return w.l(new D.ceF(w,this.b))},
$S:0}
D.ceF.prototype={
$0(){var w=this.a,v=w.gJl(),u=B.a_(v).i("R<1>")
v=B.G(new B.R(v,new D.ceE(this.b),u),u.i("K.E"))
return w.r=v},
$S:0}
D.ceE.prototype={
$1(d){return d!==this.a},
$S:1}
D.ceK.prototype={
$0(){var w=this.a
return w.a1i(w.e.a.a)},
$S:0}
D.ceL.prototype={
$1(d){return d.toLowerCase()===this.a.toLowerCase()},
$S:1}
D.ceM.prototype={
$0(){return this.a.a1i(this.b)},
$S:0}
D.ceN.prototype={
$0(){var w=this.a.gaAq()
B.ad(this.b,!1).aG(new D.abB(A.Vv,w))
return null},
$S:0}
D.ceO.prototype={
$0(){B.ad(this.a,!1).aG(null)
return null},
$S:0}
D.ceP.prototype={
$0(){var w=this.a,v=w.e.a.a
if(C.b.q(v).length!==0)w.a1i(v)
w=w.gaAq()
B.ad(this.b,!1).aG(new D.abB(A.aB6,w))},
$S:0}
D.dII.prototype={
$4(d,e,f,g){var w,v,u,t,s,r,q=B.a([],x.Z)
for(w=this.b,v=this.a,u=d;u<=f;++u){t=u===d?e:0
s=u===f?g:w[u].length
if(s>t){r=v.a
if(r==null)r="amarelo"
q.push(new D.kh(u,t,s,r,C.b.Z(w[u],t,s),"voz","",C.r))}}return q},
$S:z+5}
D.dIG.prototype={
$1(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=d.length
if(i===0)return j
for(w=this.a,v=0;v<w.length;++v){u=D.dAb(w[v])
t=C.b.ck(u.b,d)
if(t>=0){w=u.a
s=w[t]
return new B.ak7([w[t+i-1]+1,s,v,v])}}r=D.dAb(C.c.a3(w," "))
q=C.b.ck(r.b,d)
if(q<0)return j
s=r.a
p=s[q]
o=s[q+i-1]+1
for(n=j,m=0,l=0,v=0;v<w.length;++v){i=w[v].length
k=m+i
if(n==null&&p<=k){l=C.m.U(p-m,0,i)
n=v}if(o<=k){n.toString
return new B.ak7([C.m.U(o-m,0,w[v].length),l,n,v])}m=k+1}return j},
$S:1259}
D.dIH.prototype={
$1(d){return d.length!==0},
$S:1}
D.dMf.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:500}
D.dLZ.prototype={
$1(d){var w=d.b
return w==null?"":w},
$S:500}
D.dM_.prototype={
$1(d){var w=d.c,v=d.b
return w>v&&v<this.a.length&&w>0},
$S:z+0}
D.dM0.prototype={
$2(d,e){var w,v,u,t,s=null,r=this.a,q=r.length,p=0,o=0
for(;;){if(!(o<q)){w=s
break}v=r[o]
u=v.b
t=p+(u==null?"":u).length
if(d>=p&&d<t){w=v.a
break}++o
p=t}r=w==null
q=r?s:w.w
if(q==null)q=C.S
if(e!=null)r=C.f
else r=r?s:w.b
return B.af(s,e,r,s,s,s,s,s,s,s,s,s,s,s,q,s,s,!0,s,s,s,s,s,s,s,s)},
$S:1261}
D.dM1.prototype={
$1(d){var w=2
switch(d.f){case"busca-atual":w=5
break
case"busca":w=4
break
case"manual":w=3
break
case"voz":break
case"pronto":w=1
break
default:break}return w},
$S:z+7}
D.dIe.prototype={
$2(d,e){return d+e},
$S:58}
D.dsV.prototype={
$1(d){return d.a===this.a.a},
$S:z+0}
D.dsW.prototype={
$1(d){var w=B.V("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
D.dsL.prototype={
$0(){var w=this.a,v=this.b
w.x=v.gcw()
w.y=v.gbx(v)
w.z=!1
w.w=w.r=this.c},
$S:0}
D.dsM.prototype={
$0(){var w,v=this
if(v.b)v.a.z=!0
w=v.c
if(w!=null)v.a.w=w},
$S:0}
D.dsO.prototype={
$0(){var w=this.a
w.at=this.b
w.as=this.c},
$S:0}
D.dsP.prototype={
$0(){var w=this.a
if(w.c!=null)w.l(new D.dsN(w))},
$S:0}
D.dsN.prototype={
$0(){return this.a.as=-1},
$S:0}
D.dsK.prototype={
$2(d,e){return C.aS},
$S:11}
D.dsJ.prototype={
$2(d,e){var w,v=this,u=null,t=e===v.a.a,s=B.r(999),r=v.b,q=r.a.w?u:new D.dsI(r,e,v.c),p=t?C.o:C.f.j(0.07),o=B.r(999),n=B.ah(t?C.o:C.f.j(0.1),1),m=v.c[e]
if(t)r=C.f
else{w=C.f.j(r.a.w?0.35:0.68)
r=w}return B.aB(!1,s,!0,B.iF(C.v,B.d(m.b,u,u,u,u,u,B.af(u,u,r,u,u,u,u,u,u,u,u,12,u,u,C.a_,u,1,!0,u,u,u,u,u,u,u,u),u,u,u),u,C.dd,new B.u(p,u,n,o,u,u,C.k),Z.e4,u,u,u,u,C.qB,u,u),u,!0,u,u,u,u,new B.z("parte-artigo-"+e,x.O),u,u,u,u,u,u,q,u,u,u,u,u,u,u)},
$S:191}
D.dsI.prototype={
$0(){var w=this.b
return this.a.a17(w,this.c[w].a)},
$S:0}
D.dt0.prototype={
$1(d){var w,v=this
if(v.a[d].c)return v.b.bYQ(C.bW.j(0.2),Ap.oj,v.c-1,C.bw)
w=v.d
if(w>=0&&d!==w)return v.b.ci(C.f.j(0.48))
return v.b},
$S:1262}
D.dt_.prototype={
$1(d){var w,v,u,t=this,s=null,r=t.b,q=t.c,p=r.$1(q),o=x.k,n=B.a([],o),m=q===0
if(m)C.c.v(n,B.a([B.bA(s,s,s,s,s,s,s,s,s,A.Ug,t.d),B.bA(s,s,s,s,s,s,s,s,s,B.af(s,s,C.f.j(0.6),s,s,s,s,s,s,s,s,s,s,s,C.S,s,s,!0,s,s,s,s,s,s,s,s)," \u2014 ")],o))
o=t.e[q]
w=t.f
w=B.G(new B.R(w,new D.dsX(q),B.a_(w).i("R<1>")),x.c)
v=t.r
C.c.v(w,new B.R(v,new D.dsY(q),B.a_(v).i("R<1>")))
v=t.a.a.at
C.c.v(w,new B.R(v,new D.dsZ(q),B.a_(v).i("R<1>")))
C.c.v(n,D.dVg(o.a,C.bP,w))
u=B.bA(n,s,s,s,s,s,s,s,s,p,s)
p=m?A.ff0:s
return B.eQ(u,p,s,s,r.$1(q),s)},
$S:1263}
D.dsX.prototype={
$1(d){return d.a===this.a},
$S:z+0}
D.dsY.prototype={
$1(d){return d.a===this.a},
$S:z+0}
D.dsZ.prototype={
$1(d){return d.a===this.a},
$S:z+0}
D.dsU.prototype={
$2(d,e){var w=this,v=null,u=w.a
return B.w2(C.j8,w.r,v,v,new D.dsR(u),v,v,v,v,new D.dsS(u,w.b,w.c,w.d,w.e,w.f,d,e))},
$S:1264}
D.dsR.prototype={
$1(d){var w=this.a
w.b=d.geH()
w.a=new B.aL(Date.now(),0,!1)},
$S:86}
D.dsS.prototype={
$1(a1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=null,e=g.a,d=e.b,a0=e.a
e.a=e.b=null
if(d==null||a0==null)return
if(a1.geH().an(0,d).gel()>14)return
if(C.m.ah(new B.aL(Date.now(),0,!1).d3(a0).a,1000)>450)return
e=g.c
w=D.a3I(e)
v=g.d
u=v==null
t=u?0:v.length+3
s=x.k
r=B.a([],s)
if(!u)C.c.v(r,B.a([B.bA(f,f,f,f,f,f,f,f,f,A.Ug,v),A.av9],s))
v=g.b
u=v.a.r
s=g.f
q=B.a_(u).i("R<1>")
u=B.G(new B.R(u,new D.dsQ(s),q),q.i("K.E"))
C.c.v(r,D.dVg(e,C.bP,u))
e=B.bA(r,f,f,f,f,f,f,f,f,g.e,f)
u=g.r
r=u.a_(x.I).w
u=B.cy(u,C.bx)
u=u==null?f:u.gc_()
p=B.nY(f,C.cm,f,f,f,e,C.ai,r,f,u==null?C.aX:u,C.bR)
p.Vc(g.w.b)
e=w.length
o=C.m.U(p.fK(a1.geH()).a-t,0,e)
if(o===e&&o>0)--o
if(e===0)return
n=new D.dsT()
if(!n.$1(w[o])){m=!1
l=1
for(;;){if(!(l<=2&&!m))break
k=o+l
j=!0
if(k<e&&n.$1(w[k])){m=j
o=k}else{k=o-l
if(k>=0&&n.$1(w[k])){m=j
o=k}}++l}if(!m)return
i=o
h=i}else{i=o
h=i}for(;;){if(!(h>0&&n.$1(w[h-1])))break;--h}for(;;){if(!(i<e&&n.$1(w[i])))break;++i}if(i<=h)return
v.a.x.$4(s,h,i,C.b.Z(w,h,i))},
$S:172}
D.dsQ.prototype={
$1(d){return d.a===this.a},
$S:z+0}
D.dsT.prototype={
$1(d){var w=B.V("[A-Za-z\xc0-\xff0-9\xa7]",!0,!1,!1,!1)
return w.b.test(d)},
$S:1}
D.csE.prototype={
$4(d,e,f,g){return this.a.b6(B.d5(new B.ae(d,e,d+f,e+g),C.Rx),this.b)},
$S:1265}
D.drR.prototype={
$0(){return B.dv(this.a)},
$S:0}
D.drS.prototype={
$0(){var w=this.a.a
return AT.Qg(w.d+"\nhttps://www.youtube.com/watch?v="+w.c,null)},
$S:0}
D.dIb.prototype={
$1(d){return d.c>d.b&&d.f!=="ia"},
$S:z+0}
D.dwZ.prototype={
$1(d){return B.n(d.dA(1))+B.n(d.dA(2))},
$S:15}
D.dwY.prototype={
$1(d){return B.n(d.dA(1))+B.n(d.dA(2))},
$S:15}
D.bMz.prototype={
$0(){B.cl("jurisprudencia_profunda")
var w=this.a
return Be.evn(w.w,w.r,w.e,w.d,w.f,w.c)},
$S:z+13}
D.bNQ.prototype={
$0(){B.cl("artigo_praticar_cp")
return B2.evQ(this.a.c)},
$S:z+14}
D.cHg.prototype={
$1(d){return d===this.a.gcE()},
$S:77}
D.cHh.prototype={
$1(d){return d.a==="Art. 250"},
$S:77}
D.cGY.prototype={
$0(){return this.a.p1=-1},
$S:0}
D.cGZ.prototype={
$0(){return this.a.p1=this.b},
$S:0}
D.cH_.prototype={
$1(d){var w=this.a,v=$.aJ.aR$.x.h(0,w.p4)
if(v!=null&&w.c!=null)B.t5(v,0.32,C.jo,C.dd,C.dt)},
$S:5}
D.cH4.prototype={
$1(d){var w=B.V("[^a-z0-9]",!0,!1,!1,!1)
return B.a7(d.toLowerCase(),w,"")},
$S:7}
D.cGL.prototype={
$0(){return this.a.f=this.b},
$S:0}
D.cG3.prototype={
$0(){var w=this.a
w.fx=!0
w.fr=!1
w.w="Artigo"},
$S:0}
D.cG4.prototype={
$1(d){var w=this.a
if(w.c!=null)w.go.fS()},
$S:5}
D.cHi.prototype={
$0(){var w=this.a
w.fx=!1
w.fy.co(0,C.c3)
w.k1=A.PG
w.k2=-1},
$S:0}
D.cH3.prototype={
$0(){var w=this.a,v=this.b
w.k1=v
w.k2=v.length===0?-1:0},
$S:0}
D.cHm.prototype={
$0(){var w=this.a
w.k2=C.m.a4(w.k2+this.b,w.k1.length)},
$S:0}
D.cHp.prototype={
$1(d){var w=this.a,v=$.aJ.aR$.x.h(0,w.id)
if(v==null||w.c==null)return
w=w.c
w.toString
B.t5(v,0.3,C.jo,C.aE,B.ac(w,C.aB,x.w).w.ax?C.a1:C.dt)},
$S:5}
D.cGM.prototype={
$0(){var w=this.a,v=this.b
w.dy=v
if(v){w.w="Artigo"
w.ax=w.at=!1
w.as=null
w.cy=A.lj
w.cx=""}},
$S:0}
D.cGN.prototype={
$0(){return this.a.ay=!1},
$S:0}
D.cHO.prototype={
$0(){var w=this.a,v=w.ok
if(v.f.length!==0){v=v.gbx(0).at
v.toString
v=v>600}else v=!1
w.k4.sB(0,v)},
$S:0}
D.cH2.prototype={
$0(){var w=this.a
w.x=this.b
w.y=!1},
$S:0}
D.cH7.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.cH6())},
$S:25}
D.cH6.prototype={
$0(){},
$S:0}
D.cH8.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m=this.a
m.e=this.b
r=this.c.a
q=J.P(r)
p=B.rg(q.h(r,"fonte_leitura"))
m.f=p==null?17:p
p=B.bg(q.h(r,m.gae4()))
m.r=p==null?"":p
p=B.iZ(q.h(r,"grifo_pronto_ativo"))
m.dy=p===!0
p=B.iZ(q.h(r,"grifo_"+m.a.c.r+"_"+m.gcE().a))
if(p===!0)m.z=B.dU([m.gcE().a],x.N)
w=B.bg(q.h(r,"grifos_trechos_"+m.a.c.r+"_"+m.gcE().a))
if(w!=null&&w.length!==0)try{v=B.a([],x.Z)
for(r=J.aj(x.j.a(C.U.bA(0,w,null))),q=x.f,p=x.N,o=x.z;r.t();){u=r.gC(r)
if(q.b(u))J.bi(v,D.e_m(B.bT(u,p,o)))}v=v
r=B.a_(v).i("R<1>")
v=B.G(new B.R(v,new D.cH5(),r),r.i("K.E"))
m.Q=v
if(C.c.gby(v))m.z=B.dU([m.gcE().a],p)}catch(n){t=B.a2(n)
s=B.am(n)}},
$S:0}
D.cH5.prototype={
$1(d){return d.c>d.b},
$S:z+0}
D.cH9.prototype={
$0(){var w,v,u=this,t=u.b
if(t===!0){w=u.a
v=B.cm(w.e,x.N)
v.E(0,w.a.c.a+"-"+w.gcE().a)
w.e=v}if(t===!1){t=u.a
w=B.cm(t.e,x.N)
w.H(0,t.a.c.a+"-"+t.gcE().a)
t.e=w}t=u.c
if(t===!0){w=u.a
w.z=B.dU([w.gcE().a],x.N)}if(t===!1)u.a.z=B.au(x.N)},
$S:0}
D.cHa.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=J.bG(u)?B.au(w):B.dU([v.gcE().a],w)},
$S:0}
D.cHb.prototype={
$0(){return this.a.r=this.b},
$S:0}
D.cHe.prototype={
$1(d){var w=null,v=B.ac(d,C.ft,x.w).w,u=this.b,t=B.a([A.ejl,C.y,B.cT(w,C.r,!0,w,!0,C.t,w,B.cV(),u,w,w,w,w,w,2,A.bzk,C.D,!0,w,w,!0,w,!1,w,C.aJ,w,w,w,w,w,w,w,w,w,8,4,w,!1,"\u2022",w,w,w,w,w,!1,w,w,!1,w,!0,w,C.an,w,w,w,w,w,w,w,w,w,w,w,w,!0,C.ai,w,C.aR,w,w,w,w),C.y,B.ct(B_.axY,w,new D.cHc(d),w)],x.p)
if(this.a.r.length!==0)t.push(B.dw(A.ebC,w,w,w,new D.cHd(u,d),w,w))
return new B.B(new B.O(16,16,16,v.f.d+16),B.x(t,C.j,w,C.d,C.H,0,C.i),w)},
$S:157}
D.cHc.prototype={
$0(){B.ad(this.a,!1).aG(!0)
return null},
$S:0}
D.cHd.prototype={
$0(){this.a.co(0,C.c3)
B.ad(this.b,!1).aG(!0)},
$S:0}
D.cHf.prototype={
$0(){return this.a.r=this.b},
$S:0}
D.cGk.prototype={
$1(d){var w=null,v=this.a,u=x.p,t=B.a([B.aS(B.t(w,w,C.h,w,w,new B.u(C.f.j(0.22),w,w,B.r(999),w,w,C.k),w,4,w,C.fC,w,w,w,40),w,w,w),B.M(B.a([B.a0(B.x(B.a([A.epL,B.d(P.p5(v.gcE().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,C.lD,w,w,w)],u),C.n,w,C.d,C.e,0,C.i),1),B.b6(w,w,w,w,A.a3i,w,w,new D.cGb(d),w,w,w,"Fechar fun\xe7\xf5es",w)],u),C.j,w,C.d,C.e,0,w,w),C.L],u),s=this.b
if(s!=null)C.c.v(t,B.a([v.nY(C.dM,"Escutar p\xedlula do artigo","\xc1udio do artigo no player",C.o,new D.cGc(v,d,s)),C.Z],u))
t.push(v.nY(A.O0,"Videoaula","3 v\xeddeos do tema para voc\xea escolher",C.o,new D.cGd(v,d)))
t.push(C.Z)
t.push(v.nY(C.fG,"Mapa Mental","Mapa principal deste artigo, abre direto",C.bW,new D.cGe(v,d)))
t.push(C.Z)
t.push(v.nY(C.uS,"Resumo","Conceitual, Feynman e Cornell",C.al,new D.cGf(v,d)))
t.push(C.Z)
t.push(v.nY(C.fE,"Perguntar","Tire d\xfavidas com a IA",C.bW,new D.cGg(v,d)))
t.push(C.Z)
t.push(v.nY(C.cb,"Jurisprud\xeancia","S\xfamulas, temas e ac\xf3rd\xe3os do STF/STJ",A.aTc,new D.cGh(v,d)))
t.push(C.Z)
t.push(v.nY(C.fH,"Grafo de conex\xf5es","Ver rela\xe7\xf5es do artigo",C.am,new D.cGi(v,d)))
t.push(C.Z)
t.push(v.nY(Bf.lb,"Copiar artigo","Texto para a \xe1rea de transfer\xeancia",C.cF,new D.cGj(v,d)))
return B.ub(C.v,B.t(w,B.cg(!0,B.bo(!0,w,t,w,w,AA.D3,w,w,C.A,!1),C.X,!1),C.h,w,w,A.WE,w,w,A.fbH,w,w,w,w,w),0.9,w)},
$S:220}
D.cGb.prototype={
$0(){B.ad(this.a,!1).aG(null)
return null},
$S:0}
D.cGc.prototype={
$0(){var w,v,u
B.ad(this.b,!1).aG(null)
w=this.a
v=w.c
v.toString
u=this.c
Ac.TO(v,Ad.dOI(null,C.o,C.uP,null,u.d,u.e,"P\xedlula do artigo \xb7 "+w.a.c.a,u.a+" \xb7 "+u.b,u.c))},
$S:0}
D.cGd.prototype={
$0(){var w,v
B.ad(this.b,!1).aG(null)
w=this.a
v=w.c
v.toString
w=B.bk(new D.cGa(w),null,x.z)
B.ad(v,!1).ai(w)},
$S:0}
D.cGa.prototype={
$1(d){var w=this.a,v=w.a.c
return new D.Rf(v.a,v.e,w.gcE().a,w.gcE().b,w.gcE().d,w.gcE().c,null)},
$S:z+18}
D.cGe.prototype={
$0(){var w=0,v=B.l(x.H),u=this,t,s
var $async$$0=B.h(function(d,e){if(d===1)return B.i(e,v)
for(;;)switch(w){case 0:B.ad(u.b,!1).aG(null)
t=u.a
s=t.c
s.toString
w=2
return B.b(B.aZ2(s,t.a.c.d,t.gcE().a),$async$$0)
case 2:if(!e&&t.c!=null)t.c.a_(x.q).f.aJ(B.cK(null,null,null,null,null,C.t,null,B.d("Mapa mental deste artigo ainda n\xe3o est\xe1 pronto.",null,null,null,null,null,null,null,null,null),null,C.ac,null,null,null,null,null,null,null,null,null,null))
return B.j(null,v)}})
return B.k($async$$0,v)},
$S:3}
D.cGf.prototype={
$0(){var w,v
B.ad(this.b,!1).aG(null)
w=this.a
v=w.c
v.toString
w=B.bk(new D.cG9(w),null,x.z)
B.ad(v,!1).ai(w)},
$S:0}
D.cG9.prototype={
$1(d){var w=this.a,v=w.a.c
return new D.Rb(v.a,v.e,w.gcE().a,w.gcE().b,w.gcE().d,w.gcE().c,null)},
$S:z+19}
D.cGg.prototype={
$0(){var w,v
B.ad(this.b,!1).aG(null)
w=this.a
v=w.c
v.toString
B.tD(v,new D.cG8(w),"")},
$S:0}
D.cG8.prototype={
$0(){var w=this.a.c
w.toString
return B.ad(w,!1).ai(B.bk(new D.cG5(),null,x.z))},
$S:0}
D.cG5.prototype={
$1(d){return C.fO},
$S:53}
D.cGh.prototype={
$0(){var w,v
B.ad(this.b,!1).aG(null)
w=this.a
v=w.c
v.toString
w=B.bk(new D.cG7(w),null,x.z)
B.ad(v,!1).ai(w)},
$S:0}
D.cG7.prototype={
$1(d){var w=this.a,v=w.a.c,u=w.gcE()
w=w.a.c
return new D.ZR(v.r,u.a,w.a,w.e,w.d,B.GA(w),null)},
$S:z+20}
D.cGi.prototype={
$0(){var w,v
B.ad(this.b,!1).aG(null)
w=this.a
v=w.c
v.toString
w=B.bk(new D.cG6(w),null,x.z)
B.ad(v,!1).ai(w)},
$S:0}
D.cG6.prototype={
$1(d){var w,v,u,t=this.a,s=t.a.c,r=s.e
r=r.length!==0?r:s.d
w=t.gcE()
v=B.a([],x.aw)
t=t.a.e
t=J.aj(t)
while(t.t()){u=t.gC(t)
v.push(new B.aQg(u.a,u.c))}return new B.BD(r,s.r,s.a,w.a,v,null)},
$S:503}
D.cGj.prototype={
$0(){B.ad(this.b,!1).aG(null)
var w=this.a
w.OX(w.gcE().a+" "+w.gcE().c,"Artigo copiado.")},
$S:0}
D.cGJ.prototype={
$1(d){return new D.ZW(this.a,null)},
$S:z+33}
D.cGK.prototype={
$1(d){var w=null,v=this.a,u=x.p
return B.ub(C.v,B.t(w,B.cg(!0,B.bo(!0,w,B.a([B.aS(B.t(w,w,C.h,w,w,new B.u(C.f.j(0.22),w,w,B.r(999),w,w,C.k),w,4,w,C.fC,w,w,w,40),w,w,w),B.M(B.a([B.a0(B.x(B.a([A.edJ,B.d(P.p5(v.gcE().a)+" \xb7 "+v.a.c.a,w,w,w,w,w,C.lD,w,w,w)],u),C.n,w,C.d,C.e,0,C.i),1),B.b6(w,w,w,w,A.a3i,w,w,new D.cGF(d),w,w,w,"Fechar praticar",w)],u),C.j,w,C.d,C.e,0,w,w),C.L,v.nY(C.np,"Quest\xf5es","Treine com quest\xf5es deste tema",C.o,new D.cGG(v,d)),C.Z,v.nY(C.m9,"Flashcards","Memorize com revis\xe3o r\xe1pida",C.co,new D.cGH(v,d)),C.Z,v.nY(C.cw,"Li\xe7\xf5es","Estude a aula guiada do artigo",C.am,new D.cGI(v,d))],u),w,w,AA.D3,w,w,C.A,!1),C.X,!1),C.h,w,w,A.WE,w,w,w,w,w,w,w,w),0.9,w)},
$S:220}
D.cGF.prototype={
$0(){B.ad(this.a,!1).aG(null)
return null},
$S:0}
D.cGG.prototype={
$0(){var w,v
B.ad(this.b,!1).aG(null)
w=this.a.c
w.toString
v=B.bk(new D.cGE(),null,x.z)
B.ad(w,!1).ai(v)},
$S:0}
D.cGE.prototype={
$1(d){return C.auY},
$S:504}
D.cGH.prototype={
$0(){var w,v
B.ad(this.b,!1).aG(null)
w=this.a.c
w.toString
v=B.bk(new D.cGD(),null,x.z)
B.ad(w,!1).ai(v)},
$S:0}
D.cGD.prototype={
$1(d){return C.HJ},
$S:505}
D.cGI.prototype={
$0(){var w,v
B.ad(this.b,!1).aG(null)
w=this.a
v=w.c
v.toString
w=B.bk(new D.cGC(w),null,x.z)
B.ad(v,!1).ai(w)},
$S:0}
D.cGC.prototype={
$1(d){var w=this.a
return new D.QJ(w.a.c,w.gcE(),null)},
$S:z+22}
D.cHn.prototype={
$0(){return this.a.w="Artigo"},
$S:0}
D.cHq.prototype={
$0(){var w,v=this.a,u=this.b
v.Q=u
w=x.N
v.z=u.length===0?B.au(w):B.dU([v.gcE().a],w)
v.as=null},
$S:0}
D.cGl.prototype={
$1(d){return!this.a.bBC(d,this.b.b)},
$S:z+0}
D.cGm.prototype={
$0(){return this.a.CW=this.b.b.d},
$S:0}
D.cHk.prototype={
$1(d){var w=this.a
return d.a===w.a&&w.b<d.c&&d.b<w.c},
$S:z+0}
D.cHl.prototype={
$2(d,e){var w=d.a,v=e.a
return w!==v?C.m.ab(w,v):C.m.ab(d.b,e.b)},
$S:z+23}
D.cH0.prototype={
$1(d){return d.a===this.a&&this.b<d.c&&d.b<this.c},
$S:z+0}
D.cH1.prototype={
$1(d){var w=d.b
return w.a===this.a&&this.b<w.c&&w.b<this.c},
$S:z+24}
D.cGR.prototype={
$0(){return this.a.ay=!1},
$S:0}
D.cGS.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!0
w.cx=""
w.cy=A.lj},
$S:0}
D.cGV.prototype={
$1(d){var w=this.a
if(w.c!=null)w.l(new D.cGO(w,d))},
$S:2}
D.cGO.prototype={
$0(){return this.a.cx=this.b},
$S:0}
D.cGU.prototype={
$1(d){var w=this.a
if(w.c==null)return
w.l(new D.cGP(w,d))
w.bHx(d)},
$S:2}
D.cGP.prototype={
$0(){var w=this.a
w.ay=!1
w.cx=this.b},
$S:0}
D.cGT.prototype={
$1(d){var w=null,v=this.a
if(v.c==null)return
v.l(new D.cGQ(v))
v.c.a_(x.q).f.aJ(B.cK(w,w,w,w,w,C.t,w,B.d(d+". Confira a permissao do microfone.",w,w,w,w,w,w,w,w,w),w,C.ac,w,w,w,w,w,w,w,w,w,w))},
$S:2}
D.cGQ.prototype={
$0(){return this.a.ay=!1},
$S:0}
D.cGW.prototype={
$0(){return this.a.ay=!1},
$S:0}
D.cGX.prototype={
$0(){return this.a.ay=!1},
$S:0}
D.cHo.prototype={
$0(){return this.a.cy=this.b.a},
$S:0}
D.cHj.prototype={
$0(){var w=this.a
w.ay=w.ax=w.at=!1
w.as=null
w.cy=A.lj
w.cx=""},
$S:0}
D.cGB.prototype={
$1(d){var w,v,u,t,s,r,q,p,o=null,n=B.ac(d,C.Y,x.w).w,m=this.a,l=x.p,k=B.a([A.ekd,C.aa,m.nY(C.nn,"Grifo manual","Passe a canetinha sobre o trecho, sem menu de sele\xe7\xe3o",C.fT,new D.cGs(m,d)),C.Z,m.nY(BH.uQ,"Grifar por voz","Fale o trecho e a cor, por exemplo: grifa de amarelo...",C.al,new D.cGt(m,d))],l),j=this.b
if(j.length!==0)C.c.v(k,B.a([F.bQ,new D.axT(j,new D.cGu(d,this.c),o)],l))
if(J.ch(m.Q)){j=B.d("Grifos deste artigo ("+J.aq(m.Q)+")",o,o,o,o,o,A2.ee,o,o,o)
w=B.a([],l)
for(v=J.aj(m.Q),u=x.s;v.t();){t=v.gC(v)
s=A.mp.h(0,t.d)
s=B.t(o,o,C.h,o,o,new B.u(s==null?o:s.j(0.95),o,o,o,o,o,C.ag),o,22,o,o,o,o,o,22)
r=t.e
r=B.d(r.length===0?"Trecho grifado":r,o,2,C.w,o,o,o,o,o,o)
q=B.a([t.f==="voz"?"Por voz":"Manual"],u)
p=t.r
if(p.length!==0)q.push(p)
p=t.w
if(p.length!==0)q.push(new B.aa(p,new D.cGv(),B.a_(p).i("aa<1,c>")).a3(0," "))
w.push(B.hZ(!1,o,!0,o,!0,o,o,o,!0,o,o,s,o,o,o,o,new D.cGw(m,d,t),!1,o,o,o,o,o,B.d(C.c.a3(q," \xb7 "),o,2,C.w,o,o,o,o,o,o),o,r,B.b6(o,o,o,o,A.a46,o,o,new D.cGx(m,d,t),o,o,o,"Remover este grifo",o),o))}w=B.dE(B.x(w,C.j,o,C.d,C.e,0,C.i),o,C.D,o,o,o,o,!1,C.A)
v=B.a([],l)
for(u=J.bC(m.Q,new D.cGy(),x.N).dd(0),u=B.dd(u,u.r,B.N(u).c),t=u.$ti.c;u.t();){s=u.d
if(s==null)s=t.a(s)
v.push(B.dw(B.d("Apagar "+s,o,o,o,o,o,o,o,o,o),o,o,o,new D.cGz(m,d,s),o,o))}v.push(B.dw(A.ekz,o,o,o,new D.cGA(m,d),o,o))
C.c.v(k,B.a([C.L,new B.bZ(C.ab,o,o,j,o),C.N,new B.b7(A.aIj,w,o),B.cv(C.aA,v,C.aM,o,0,8)],l))}return B.cg(!0,new B.b7(new B.aD(0,1/0,0,n.a.b*0.86),B.dE(new B.B(A.b4F,B.x(k,C.j,o,C.d,C.H,0,C.i),o),o,C.D,o,o,o,o,!1,C.A),o),C.X,!0)},
$S:45}
D.cGs.prototype={
$0(){B.ad(this.b,!1).aG(null)
var w=this.a
w.l(new D.cGr(w))},
$S:0}
D.cGr.prototype={
$0(){var w=this.a
w.at=!0
w.ax=!1},
$S:0}
D.cGt.prototype={
$0(){B.ad(this.b,!1).aG(null)
this.a.Gu()},
$S:0}
D.cGu.prototype={
$1(d){B.ad(this.a,!1).aG(null)
B.I0(new D.cGq(this.b,d),x.as)},
$S:z+25}
D.cGq.prototype={
$0(){var w=this.a
if(w.e!=null)D.e9u(w,this.b)},
$S:12}
D.cGv.prototype={
$1(d){return"#"+d},
$S:7}
D.cGw.prototype={
$0(){B.ad(this.b,!1).aG(null)
B.I0(new D.cGp(this.a,this.c),x.H)},
$S:0}
D.cGp.prototype={
$0(){return this.a.uR(this.b)},
$S:3}
D.cGx.prototype={
$0(){var w,v
B.ad(this.b,!1).aG(null)
w=this.a
v=J.bO(w.Q,new D.cGo(this.c))
v=B.G(v,v.$ti.i("K.E"))
w.S_(v,"Grifo removido")},
$S:0}
D.cGo.prototype={
$1(d){return d!==this.a},
$S:z+0}
D.cGy.prototype={
$1(d){return d.d},
$S:z+26}
D.cGz.prototype={
$0(){var w,v,u
B.ad(this.b,!1).aG(null)
w=this.a
v=this.c
u=J.bO(w.Q,new D.cGn(v))
u=B.G(u,u.$ti.i("K.E"))
w.S_(u,"Grifos "+v+" apagados")},
$S:0}
D.cGn.prototype={
$1(d){return d.d!==this.a},
$S:z+0}
D.cGA.prototype={
$0(){B.ad(this.b,!1).aG(null)
this.a.S_(A.lj,"Grifos apagados")},
$S:0}
D.cHz.prototype={
$0(){var w=0,v=B.l(x.H),u=this,t,s
var $async$$0=B.h(function(d,e){if(d===1)return B.i(e,v)
for(;;)switch(w){case 0:t=u.a
w=2
return B.b(D.a7n(t.a.c.a+"-"+t.gcE().a),$async$$0)
case 2:s=e
if(t.c!=null)t.l(new D.cHy(t,s))
w=3
return B.b(D.b_o(t.a.c,t.gcE(),s.k(0,t.a.c.a+"-"+t.gcE().a)),$async$$0)
case 3:return B.j(null,v)}})
return B.k($async$$0,v)},
$S:3}
D.cHy.prototype={
$0(){return this.a.e=this.b},
$S:0}
D.cHA.prototype={
$0(){var w=this.a
return w.l(new D.cHx(w))},
$S:0}
D.cHx.prototype={
$0(){var w=this.a
return w.dx=!w.dx},
$S:0}
D.cHB.prototype={
$0(){var w=this.a
return w.OX(w.a.c.w,"Endere\xe7o oficial copiado.")},
$S:0}
D.cHG.prototype={
$0(){var w,v=this,u=v.b
if(u!=="Artigo"&&v.a.at)v.a.aB6()
w=v.a
w.l(new D.cHw(w,u))},
$S:0}
D.cHw.prototype={
$0(){return this.a.w=this.b},
$S:0}
D.cHH.prototype={
$2(d,e){var w,v,u=$.cF(),t=u.gfa(),s=!1
if(t!=null){w=t.a
v=this.a
if(w===v.gHS()||w===v.gQ7()){w=u.r||u.w
s=w}}e.toString
return new B.DN(e,s,C.o,72,null)},
$S:1271}
D.cHI.prototype={
$0(){B.ad(this.a,!1).aG(null)
return null},
$S:0}
D.cHJ.prototype={
$2(d,e){var w=$.cF().gfa(),v=this.a,u=!0
if(!v.gmo())if(w!=null){u=w.a
u=u!==v.gHS()&&u!==v.gQ7()}if(u)return C.b9
return B.dPC(new D.cHv(v),null,null,!0,null)},
$S:74}
D.cHv.prototype={
$0(){var w=$.aJ.aR$.x.h(0,this.a.p4)
if(w!=null)B.t5(w,0.32,C.jo,C.dd,C.dt)},
$S:0}
D.cHN.prototype={
$3(d,e,f){var w,v=null
if(e){w=C.bP.j(0.55)
w=B.x(B.a([B.aY(!1,C.G,!0,v,B.b6(v,v,v,v,A.bsR,v,v,new D.cHu(this.a),v,v,v,"Voltar ao topo",v),C.h,C.x,6,v,v,new B.hg(0,new B.as(w,1,C.C,-1)),v,v,C.T),C.Z],x.p),C.d5,v,C.d,C.H,0,C.i)}else w=C.b9
return w},
$S:1272}
D.cHu.prototype={
$0(){return this.a.ok.ec(0,C.dd,C.dt)},
$S:0}
D.cHK.prototype={
$1(d){return this.a.ahJ(1)},
$S:2}
D.cHL.prototype={
$0(){return this.a.ahJ(-1)},
$S:0}
D.cHM.prototype={
$0(){return this.a.ahJ(1)},
$S:0}
D.cHC.prototype={
$0(){return this.a.Gp(1)},
$S:0}
D.cHD.prototype={
$0(){return this.a.Gp(-1)},
$S:0}
D.cHE.prototype={
$0(){var w=this.a
return w.l(new D.cHt(w))},
$S:0}
D.cHt.prototype={
$0(){var w=this.a
return w.fr=!w.fr},
$S:0}
D.cHF.prototype={
$0(){var w,v=this.a,u=this.b
v.l(new D.cHr(v,u))
w=v.cy
if(w.length!==0){v.l(new D.cHs(v))
v.Gx(w,u.a)}else if(v.as!=null&&!v.ax)v.bcE(u.a)},
$S:0}
D.cHr.prototype={
$0(){var w=this.a
w.CW=this.b.a
w.ch=!0},
$S:0}
D.cHs.prototype={
$0(){return this.a.cy=A.lj},
$S:0}
D.cN0.prototype={
$0(){return B.dv(this.a)},
$S:0}
D.cN1.prototype={
$0(){var w=this.c
return Ac.TO(this.b,Ad.dOI(null,C.o,C.uP,null,w.d,w.e,"P\xedlula do artigo \xb7 "+this.a.a.c.a,w.a+" \xb7 "+w.b,w.c))},
$S:0}
D.dJH.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.a7(v,d,e)},
$S:30}
D.dLD.prototype={
$0(){return this.a},
$S:z+27}
D.dLE.prototype={
$2(d,e){var w=this,v=w.a,u=w.b,t=w.c,s=w.d,r=w.e,q=D.dUR(d.b,v,t,u,s,r),p=C.m.ab(D.dUR(e.b,v,t,u,s,r),q)
return p!==0?p:C.m.ab(d.a,e.a)},
$S:z+28}
D.dBt.prototype={
$1(d){return d.a.length!==0},
$S:z+29}
D.dwu.prototype={
$1(d){return d.length>=4},
$S:1}
D.dwv.prototype={
$1(d){return"titulo.ilike.%"+d+"%"},
$S:7}
D.dww.prototype={
aXF(d){var w=0,v=B.l(x.K),u,t=2,s=[],r=this,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$1=B.h(function(a0,a1){if(a0===1){s.push(a1)
w=t}for(;;)switch(w){case 0:g=d.a
f=B.a(["id","video_id","titulo","sobre_aula","duracao_segundos","ordem",g==="areas"?"thumb":"thumbnail"],x.s)
if(d.r)f.push("area")
q=C.c.a3(f,",")
t=4
w=7
return B.b(r.a.a0(d.d).aD(0,q).jT(r.b).bD(120).aL(0,C.bj),$async$$1)
case 7:p=a1
o=B.a([],x.R)
for(f=J.aj(p),k=x.N,j=x.z;f.t();){n=f.gC(f)
i=A3.b3g(g,B.bT(n,k,j))
J.bi(o,new D.mH(i.c,i.d,i.r,i.f,i.z,null,0))}u=o
w=1
break
t=2
w=6
break
case 4:t=3
e=s.pop()
m=B.a2(e)
l=B.am(e)
u=A.pa
w=1
break
w=6
break
case 3:w=2
break
case 6:case 1:return B.j(u,v)
case 2:return B.i(s.at(-1),v)}})
return B.k($async$$1,v)},
$1(d){return this.aXF(d)},
$S:z+30}
D.dr0.prototype={
$0(){var w=this.a
w.f=!0
w.e=null},
$S:0}
D.dr1.prototype={
$0(){var w=this.a
w.d=this.b
w.f=!1},
$S:0}
D.dr2.prototype={
$0(){var w=this.a
w.e=this.b
w.f=!1},
$S:0}
D.dqY.prototype={
$1(d){var w=this.a
return new D.Rg(w.a,w.b,null)},
$S:z+31}
D.dr_.prototype={
$0(){return this.a.bde(this.b)},
$S:0}
D.dqZ.prototype={
$3(d,e,f){return A.aYf},
$S:65}
D.dr3.prototype={
$0(){return this.a.Dc(!0)},
$S:0}
D.dr4.prototype={
$0(){return B.dv(this.a)},
$S:0}
D.dr5.prototype={
$0(){return this.a.Dc(!0)},
$S:0}
D.dr6.prototype={
$0(){return this.a.Dc(!0)},
$S:3}
D.cg4.prototype={
$1(d){var w,v
if(d.k(0,C.az)&&d.k(0,C.ay)){w=this.a.gCe().k3
return B.bK(31,w.J()>>>16&255,w.J()>>>8&255,w.J()&255)}if(d.k(0,C.ay))return null
if(d.k(0,C.az)){w=this.a.gCe()
v=w.Q
return v==null?w.y:v}return null},
$S:27};(function aliases(){var w=D.apd.prototype
w.b69=w.p})();(function installTearOffs(){var w=a._instance_1u,v=a._instance_0u,u=a._static_0,t=a.installInstanceTearOff,s=a._static_1
w(D.ahv.prototype,"gbz4","a1i",3)
var r
v(r=D.ani.prototype,"gaEK","bA_",1)
w(r,"gbgz","bgA",9)
w(r,"gbgB","bgC",10)
w(r,"gbgD","bgE",4)
w(r,"gbgx","bgy",12)
u(D,"eQ9","eAt",32)
v(r=D.alS.prototype,"gavP","avQ",1)
v(r,"gb8D","b8E",1)
v(r,"gbp7","bp8",1)
w(r,"gbfZ","bg_",3)
v(r,"gbKK","aIK",1)
v(r,"gbbK","Gs",2)
v(r,"gaAr","BQ",2)
v(r,"gb9h","b9i",1)
v(r,"gb9N","b9O",1)
v(r,"gbF_","bF0",1)
w(r,"gbcG","YY",16)
t(r,"gbcq",0,4,null,["$4"],["bcr"],17,0,0)
v(r,"gbbV","Gu",2)
v(r,"gbpa","aB6",1)
v(r,"gauE","b9m",1)
s(D,"eSm","eGM",21)})();(function inheritance(){var w=a.mixinHard,v=a.inheritMany,u=a.inherit
v(B.Q,[D.HA,D.hx,D.bK2,D.bd,D.I3,D.lm,D.kh,D.abB,D.Ef,D.ayR,D.I_,D.B4,D.mH,D.Q1,D.aeb])
v(B.bV,[D.b7P,D.b7S,D.b7T,D.b7R,D.bU6,D.bf3,D.dwf,D.dBP,D.bcs,D.c35,D.c36,D.dCL,D.dCM,D.dCN,D.bhW,D.bhY,D.dBU,D.dBV,D.ceC,D.ceE,D.ceL,D.dII,D.dIG,D.dIH,D.dMf,D.dLZ,D.dM_,D.dM1,D.dsV,D.dsW,D.dt0,D.dt_,D.dsX,D.dsY,D.dsZ,D.dsR,D.dsS,D.dsQ,D.dsT,D.csE,D.dIb,D.dwZ,D.dwY,D.cHg,D.cHh,D.cH_,D.cH4,D.cG4,D.cHp,D.cH7,D.cH5,D.cHe,D.cGk,D.cGa,D.cG9,D.cG5,D.cG7,D.cG6,D.cGJ,D.cGK,D.cGE,D.cGD,D.cGC,D.cGl,D.cHk,D.cH0,D.cH1,D.cGV,D.cGU,D.cGT,D.cGB,D.cGu,D.cGv,D.cGo,D.cGy,D.cGn,D.cHN,D.cHK,D.dBt,D.dwu,D.dwv,D.dww,D.dqY,D.dqZ,D.cg4])
v(B.ci,[D.dDG,D.bl6,D.dBO,D.dn1,D.dn0,D.dn_,D.bhX,D.ceD,D.ceH,D.ceI,D.ceG,D.ceJ,D.ceF,D.ceK,D.ceM,D.ceN,D.ceO,D.ceP,D.dsL,D.dsM,D.dsO,D.dsP,D.dsN,D.dsI,D.drR,D.drS,D.bMz,D.bNQ,D.cGY,D.cGZ,D.cGL,D.cG3,D.cHi,D.cH3,D.cHm,D.cGM,D.cGN,D.cHO,D.cH2,D.cH6,D.cH8,D.cH9,D.cHa,D.cHb,D.cHc,D.cHd,D.cHf,D.cGb,D.cGc,D.cGd,D.cGe,D.cGf,D.cGg,D.cG8,D.cGh,D.cGi,D.cGj,D.cGF,D.cGG,D.cGH,D.cGI,D.cHn,D.cHq,D.cGm,D.cGR,D.cGS,D.cGO,D.cGP,D.cGQ,D.cGW,D.cGX,D.cHo,D.cHj,D.cGs,D.cGr,D.cGt,D.cGq,D.cGw,D.cGp,D.cGx,D.cGz,D.cGA,D.cHz,D.cHy,D.cHA,D.cHx,D.cHB,D.cHG,D.cHw,D.cHI,D.cHv,D.cHu,D.cHL,D.cHM,D.cHC,D.cHD,D.cHE,D.cHt,D.cHF,D.cHr,D.cHs,D.cN0,D.cN1,D.dLD,D.dr0,D.dr1,D.dr2,D.dr_,D.dr3,D.dr4,D.dr5,D.dr6])
v(B.Z,[D.atK,D.a4T,D.aLX,D.aK1,D.aKe,D.aOv,D.OC,D.aeB,D.avZ,D.axi,D.axT,D.qk,D.atN,D.aLW,D.aHk,D.agM,D.aKd,D.aMV,D.aJk,D.aHY,D.afi,D.ahE,D.afo,D.aK2,D.atL,D.atM,D.aLZ,D.agO,D.aKg,D.an8,D.aJm,D.aOx,D.aLY,D.afp,D.agN,D.aKf,D.aOw,D.an7,D.aJl,D.aHZ,D.ai9,D.aWb,D.Lm,D.Sy,D.aHl,D.agD,D.aRD,D.aRF,D.aRE,D.aMM,D.M3,D.aeV,D.a0n,D.a8c,D.ZR,D.ZW,D.aw3,D.axe])
v(B.cI,[D.csw,D.bjB,D.bf4,D.bf5,D.bf2,D.cve,D.cf0,D.bZk,D.cf7,D.dn2,D.cyC,D.dM0,D.dIe,D.dsK,D.dsJ,D.dsU,D.cHl,D.cHH,D.cHJ,D.dJH,D.dLE])
v(B.ke,[D.aK6,D.aSy,D.aOD])
v(B.f6,[D.FC,D.ax9,D.a_n,D.arx])
v(B.Y,[D.Yq,D.Rb,D.Om,D.adA,D.Rg,D.QF,D.QJ,D.Rf])
v(B.a6,[D.apd,D.aUE,D.ahv,D.ani,D.aUO,D.alS,D.aTU,D.aUN])
u(D.aPC,D.apd)
u(D.cg3,B.A4)
w(D.apd,B.es)})()
B.bE(b.typeUniverse,JSON.parse('{"atK":{"Z":[],"m":[]},"a4T":{"Z":[],"m":[]},"aLX":{"Z":[],"m":[]},"aK1":{"Z":[],"m":[]},"aKe":{"Z":[],"m":[]},"aOv":{"Z":[],"m":[]},"OC":{"Z":[],"m":[]},"aeB":{"Z":[],"m":[]},"avZ":{"Z":[],"m":[]},"aK6":{"b5":[]},"aSy":{"b5":[]},"axi":{"Z":[],"m":[]},"axT":{"Z":[],"m":[]},"Yq":{"Y":[],"m":[]},"qk":{"Z":[],"m":[]},"aPC":{"a6":["Yq"]},"atN":{"Z":[],"m":[]},"aLW":{"Z":[],"m":[]},"aHk":{"Z":[],"m":[]},"agM":{"Z":[],"m":[]},"aKd":{"Z":[],"m":[]},"aMV":{"Z":[],"m":[]},"aJk":{"Z":[],"m":[]},"aHY":{"Z":[],"m":[]},"afi":{"Z":[],"m":[]},"ahE":{"Z":[],"m":[]},"afo":{"Z":[],"m":[]},"aK2":{"Z":[],"m":[]},"atL":{"Z":[],"m":[]},"atM":{"Z":[],"m":[]},"aLZ":{"Z":[],"m":[]},"agO":{"Z":[],"m":[]},"aKg":{"Z":[],"m":[]},"an8":{"Z":[],"m":[]},"aJm":{"Z":[],"m":[]},"aOx":{"Z":[],"m":[]},"aLY":{"Z":[],"m":[]},"afp":{"Z":[],"m":[]},"agN":{"Z":[],"m":[]},"aKf":{"Z":[],"m":[]},"aOw":{"Z":[],"m":[]},"an7":{"Z":[],"m":[]},"aJl":{"Z":[],"m":[]},"aHZ":{"Z":[],"m":[]},"ai9":{"Z":[],"m":[]},"aWb":{"Z":[],"m":[]},"Lm":{"Z":[],"m":[]},"Sy":{"Z":[],"m":[]},"aHl":{"Z":[],"m":[]},"agD":{"Z":[],"m":[]},"Rb":{"Y":[],"m":[]},"aUE":{"a6":["Rb"]},"aRD":{"Z":[],"m":[]},"aRF":{"Z":[],"m":[]},"aRE":{"Z":[],"m":[]},"aMM":{"Z":[],"m":[]},"M3":{"Z":[],"m":[]},"aeV":{"Z":[],"m":[]},"a0n":{"Z":[],"m":[]},"Om":{"Y":[],"m":[]},"adA":{"Y":[],"m":[]},"ahv":{"a6":["Om"]},"ani":{"a6":["adA"]},"a8c":{"Z":[],"m":[]},"aOD":{"b5":[]},"Rg":{"Y":[],"m":[]},"aUO":{"a6":["Rg"]},"ZR":{"Z":[],"m":[]},"ZW":{"Z":[],"m":[]},"QJ":{"Y":[],"m":[]},"QF":{"Y":[],"m":[]},"alS":{"a6":["QF"]},"aTU":{"a6":["QJ"]},"aw3":{"Z":[],"m":[]},"Rf":{"Y":[],"m":[]},"aeb":{"bu":[]},"aUN":{"a6":["Rf"]},"axe":{"Z":[],"m":[]}}'))
var y={d:"CAP\xcdTULO I \u203a DAS NORMAS FUNDAMENTAIS DO PROCESSO CIVIL",g:"CAP\xcdTULO II \u203a DA APLICA\xc7\xc3O DAS NORMAS PROCESSUAIS",p:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO I \u203a DA JURISDI\xc7\xc3O E DA A\xc7\xc3O",k:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O I \u203a DISPOSI\xc7\xd5ES GERAIS",o:"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a DOS LIMITES DA JURISDI\xc7\xc3O NACIONAL",l:"N\xe3o encontrei videoaula deste tema agora. Confira a conex\xe3o e toque em tentar de novo.",j:"Os termos que aparecem no artigo ou s\xe3o necess\xe1rios para entender a frase dele sem trocar o sentido.",B:"mapas/personagem-codigo-penal-art1-legalidade.jpg",f:"mapas/personagem-codigo-penal-art2-tempo.jpg"}
var x=(function rtii(){var w=B.J
return{G:w("jH"),M:w("a1<c,Q>"),l:w("a1<c,c>"),P:w("c6<c>"),I:w("kJ"),Q:w("dD<p,L<bd>>"),c:w("kh"),V:w("q<bt>"),W:w("q<E>"),m:w("q<lv>"),A:w("q<iL>"),d:w("q<a9<L<mH>>>"),o:w("q<iM<a6<Y>>>"),x:w("q<I3>"),Z:w("q<kh>"),k:w("q<fU>"),E:w("q<L<c>>"),J:w("q<U<c,Q>>"),Y:w("q<U<c,@>>"),n:w("q<bd>"),D:w("q<ayR>"),r:w("q<ar>"),v:w("q<fe>"),U:w("q<hx>"),aw:w("q<+numero,texto(c,c)>"),bt:w("q<+texto,titulo(c,c)>"),a:w("q<+fim,inicio(T,T)>"),c6:w("q<+itens,nota,titulo(L<c>,c,c)>"),cK:w("q<+fim,inicio,palavra(p,p,c)>"),_:w("q<+fim,inicio,linha,trecho(p,p,p,c)>"),F:w("q<fO>"),s:w("q<c>"),aY:w("q<k3>"),c0:w("q<bq>"),e:w("q<o>"),h:w("q<FC>"),R:w("q<mH>"),p:w("q<m>"),t:w("q<p>"),B:w("c7<a6<Y>>"),d0:w("L<bd>"),K:w("L<mH>"),j:w("L<@>"),c_:w("aW<c,c>"),cg:w("U<c,@>"),f:w("U<@,@>"),cw:w("aa<c,c>"),w:w("d4"),as:w("bF"),C:w("Q"),a0:w("pG"),bm:w("abB"),a_:w("Q1"),at:w("ck<c>"),N:w("c"),L:w("b_<v>"),X:w("b_<T>"),O:w("z<c>"),b8:w("z<a_n>"),ae:w("f5<C>"),b:w("mH"),bL:w("R<L<c>>"),cx:w("R<bd>"),aq:w("R<+texto,titulo(c,c)>"),aQ:w("R<+itens,nota,titulo(L<c>,c,c)>"),bw:w("R<c>"),cF:w("R<mH>"),q:w("fl"),bc:w("bQ<E?>"),y:w("C"),i:w("T"),z:w("@"),S:w("p"),T:w("HA?"),bU:w("L<kh>?"),g:w("L<@>?"),aa:w("av?"),cC:w("Q1?"),aD:w("c?"),u:w("C?"),H:w("~")}})();(function constants(){var w=a.makeConstList
A.aB6=new D.arx(0,"salvar")
A.Vv=new D.arx(1,"remover")
A.aBM=new B.fh(0.07,B.J("fh<T>"))
A.aHd=new B.aC(X.vT,C.aC,X.vT,C.aC)
A.aIj=new B.aD(0,1/0,0,220)
A.aIo=new B.aD(36,1/0,29,1/0)
A.aIw=new B.aD(19,1/0,19,1/0)
A.aJ_=new B.u(C.x,null,null,Bg.tp,null,null,C.k)
A.JD=new B.as(C.M,1,C.C,-1)
A.aI1=new B.br(A.JD,C.z,A.JD,C.z)
A.aJN=new B.u(C.M,null,A.aI1,null,null,null,C.k)
A.aHx=new B.as(C.Kp,1,C.C,-1)
A.aHP=new B.br(C.z,C.z,A.aHx,C.z)
A.aJY=new B.u(null,null,A.aHP,null,null,null,C.k)
A.aY_=new B.E(1,0.8627450980392157,0.9058823529411765,0.9607843137254902,C.p)
A.W2=new B.as(A.aY_,1,C.C,-1)
A.aI5=new B.br(A.W2,C.z,A.W2,C.z)
A.aKf=new B.u(C.f,null,A.aI5,null,null,null,C.k)
A.aHU=new B.br(A.JD,C.z,C.z,C.z)
A.aKj=new B.u(C.M,null,A.aHU,null,null,null,C.k)
A.aKu=new B.u(C.q5,null,null,null,null,null,C.k)
A.aXG=new B.E(1,0.058823529411764705,0.058823529411764705,0.07450980392156863,C.p)
A.WE=new B.u(A.aXG,null,null,C.jt,null,null,C.k)
A.aKN=new B.u(U.ow,null,null,null,null,null,C.k)
A.aO7=new D.aeb()
A.a3p=new B.a4(A1.m5,54,C.a4,null,null,null)
A.Xy=new B.cU(C.v,null,null,A.a3p,null)
A.byp=new D.a8c("volume",32,C.f,null)
A.aRb=new B.cU(C.v,null,null,A.byp,null)
A.aSL=new B.E(1,0.23137254901960785,0.1843137254901961,0.07450980392156863,C.p)
A.aSU=new B.E(0.8,0.06666666666666667,0.06666666666666667,0.0784313725490196,C.p)
A.aTc=new B.E(1,0.8313725490196079,0.6862745098039216,0.21568627450980393,C.p)
A.BY=new B.E(1,0.09019607843137255,0.1450980392156863,0.32941176470588235,C.p)
A.YR=new B.E(1,0.22745098039215686,0.1803921568627451,0.0196078431372549,C.p)
A.L5=new B.E(1,0.1607843137254902,0.1450980392156863,0.1411764705882353,C.p)
A.aWR=new B.E(1,0.10588235294117647,0.10588235294117647,0.12549019607843137,C.p)
A.Ca=new B.E(1,0.8431372549019608,0.8627450980392157,0.9019607843137255,C.p)
A.Lj=new B.E(0.30196078431372547,0.9921568627450981,0.9019607843137255,0.5411764705882353,C.p)
A.aY7=new B.fY(C.ok,!0,null,null)
A.O0=new B.ag(62374,"MaterialIcons",!1)
A.bx_=new B.a4(A.O0,44,C.l_,null,null,null)
A.aQb=new B.cU(C.v,null,null,A.bx_,null)
A.aYf=new B.fY(U.ow,!0,A.aQb,null)
A.bs3=new B.a4(A1.m5,44,C.a4,null,null,null)
A.dUS=new B.o(!0,C.a4,null,null,null,null,13.5,C.aN,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.epu=new B.F("Imagem ainda n\xe3o gerada para este artigo.",null,A.dUS,C.I,null,null,null,null,null,null,null)
A.c7r=w([A.bs3,C.Z,A.epu],x.p)
A.aYm=new B.eb(C.A,C.d,C.H,C.j,null,C.i,null,0,A.c7r,null)
A.a_9=new B.hL(1,null,null,null,A9.q9,null)
A.b2k=new B.b4(19e5)
A.b3n=new B.O(0,42,0,42)
A.b3p=new B.O(0,4,0,36)
A.b3C=new B.O(10,10,10,6)
A.b3L=new B.O(12,10,14,10)
A.b3S=new B.O(12,6,4,6)
A.b3T=new B.O(12,7,8,7)
A.b4b=new B.O(14,9,16,9)
A.b4j=new B.O(16,10,16,12)
A.b4t=new B.O(16,12,16,36)
A.b4F=new B.O(16,16,16,20)
A.b4O=new B.O(16,24,16,28)
A.a0g=new B.O(16,4,16,36)
A.b57=new B.O(16,9,16,9)
A.b5b=new B.O(18,13,18,16)
A.b5d=new B.O(18,14,18,14)
A.Mr=new B.O(18,20,18,20)
A.b5A=new B.O(20,14,20,14)
A.b5B=new B.O(20,14,20,22)
A.b5E=new B.O(20,16,10,8)
A.b5U=new B.O(20,8,16,12)
A.b6B=new B.O(32,0,0,0)
A.b6G=new B.O(46,20,18,24)
A.a0X=new B.O(8,8,16,4)
A.MG=new B.O(9,5,9,5)
A.wq=new B.o(!0,C.bP,null,null,null,null,12,C.a_,null,0.8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.em3=new B.F("IDEIA CENTRAL",null,A.wq,null,null,null,null,null,null,null,null)
A.b7C=new B.aO(1,C.Q,A.em3,null)
A.emI=new B.F("Anota\xe7\xe3o do grifo",null,Ba.Uh,null,null,null,null,null,null,null,null)
A.aUd=new B.E(1,0.7215686274509804,0.7215686274509804,0.7529411764705882,C.p)
A.dVP=new B.o(!0,A.aUd,null,null,null,null,12.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ehE=new B.F("Salva junto do trecho, na sua conta.",null,A.dVP,null,null,null,null,null,null,null,null)
A.cnB=w([A.emI,A.ehE],x.p)
A.aYr=new B.eb(C.A,C.d,C.e,C.n,null,C.i,null,0,A.cnB,null)
A.b86=new B.aO(1,C.Q,A.aYr,null)
A.e_o=new B.o(!0,A.Ca,null,null,null,null,12.5,C.aN,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.edE=new B.F("Cena ilustrativa do artigo",null,A.e_o,null,null,null,null,null,null,null,null)
A.b8i=new B.aO(1,C.Q,A.edE,null)
A.ax5=new B.o(!0,C.bb,null,null,null,null,11,C.a_,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ecj=new B.F("ANOTA\xc7\xd5ES",null,A.ax5,null,null,null,null,null,null,null,null)
A.b8X=new B.aO(8,C.Q,A.ecj,null)
A.efS=new B.F("PEGADINHAS DO ARTIGO",null,A.wq,null,null,null,null,null,null,null,null)
A.b95=new B.aO(1,C.Q,A.efS,null)
A.e1d=new B.o(!0,C.bq,null,null,null,null,13,C.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ea_=new B.F("Grifo pronto",null,A.e1d,null,null,null,null,null,null,null,null)
A.b96=new B.aO(1,C.Q,A.ea_,null)
A.bnm=new B.ag(58041,"MaterialIcons",!1)
A.a24=new B.ag(58128,"MaterialIcons",!1)
A.bnR=new B.ag(58887,"MaterialIcons",!1)
A.a2v=new B.ag(61378,"MaterialIcons",!1)
A.bon=new B.ag(61487,"MaterialIcons",!1)
A.boq=new B.ag(61572,"MaterialIcons",!0)
A.boA=new B.ag(61713,"MaterialIcons",!1)
A.boL=new B.ag(61877,"MaterialIcons",!1)
A.a2H=new B.ag(62080,"MaterialIcons",!1)
A.bp3=new B.ag(62163,"MaterialIcons",!1)
A.a2M=new B.ag(62472,"MaterialIcons",!1)
A.bpn=new B.ag(62600,"MaterialIcons",!1)
A.E6=new B.ag(984862,"MaterialIcons",!1)
A.bq_=new B.a4(BN.NH,20,C.f,null,null,null)
A.bq6=new B.a4(C.du,21,C.bP,null,null,null)
A.bqF=new B.a4(C.km,20,C.bP,null,null,null)
A.brB=new B.a4(C.la,46,C.bP,null,null,null)
A.brH=new B.a4(Ai.oT,null,A4.BJ,null,null,null)
A.brP=new B.a4(A.E6,23,C.bP,null,null,null)
A.a3i=new B.a4(C.cL,26,null,null,null,null)
A.bsR=new B.a4(C.qO,20,C.bP,null,null,null)
A.bty=new B.a4(Aq.dn,20,A4.BJ,null,null,null)
A.btz=new B.a4(Bc.qP,22,C.f,null,null,null)
A.bup=new B.a4(C.cU,20,C.bP,null,null,null)
A.buy=new B.a4(A.a24,20,C.bq,null,null,null)
A.buK=new B.a4(C.dM,34,C.f,null,null,null)
A.bvH=new B.a4(BE.nj,20,C.f,null,null,null)
A.bw1=new B.a4(Aq.dn,18,A4.BJ,null,null,null)
A.bwe=new B.a4(BM.NZ,null,null,null,null,null)
A.bwk=new B.a4(C.bX,15,C.c6,null,null,null)
A.bwU=new B.a4(A1.m5,17,C.c6,null,null,null)
A.a46=new B.a4(BO.jD,null,C.f_,null,null,null)
A.bxQ=new B.a4(Ai.oT,null,C.co,null,null,null)
A.byO=new D.OC(1,"A lei precisa existir antes da conduta",null,null,null,null)
A.byP=new D.OC(7,"Crime fora do Brasil, lei brasileira alcan\xe7ando",null,null,null,null)
A.at=new D.ax9(0,"essencial")
A.bF=new D.ax9(1,"alta")
A.bz5=new B.fM(null,null,null,null,null,null,null,null,null,null,null,"Buscar neste artigo",null,C.ca,null,null,null,!0,!0,!1,null,null,null,null,null,null,!0,C.m0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,C.lK,!0,null,null,null,null,null)
A.bzk=new B.fM(null,null,null,null,null,null,null,null,null,null,null,"Escreva sua anota\xe7\xe3o sobre este artigo...",null,null,null,null,null,!0,!0,!1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,!0,null,null,null,null,null)
A.c3v=w([C.qb,I.kY],x.W)
A.bYD=new B.aZ(C.aP,C.b5,C.R,A.c3v,null,null)
A.aUT=new B.E(1,0.7019607843137254,0.058823529411764705,0.19215686274509805,C.p)
A.ciX=w([C.lR,C.o,A.aUT],x.W)
A.bZ5=new B.aZ(C.aP,C.b5,C.R,A.ciX,null,null)
A.ckV=w(["Janeiro: a pessoa vende o produto X, ainda sem lei definindo isso como crime.","Fevereiro: a lei nova \xe9 publicada e entra em vigor, definindo a conduta como crime, com pena prevista.","Depois: tentam punir o fato de janeiro, mas n\xe3o pode, porque a lei de fevereiro n\xe3o \xe9 anterior ao fato."],x.s)
A.bpi=new B.ag(62532,"MaterialIcons",!1)
A.dtt=new D.hx("Linha do tempo","Janeiro, fevereiro e depois","A data do fato decide qual lei pode alcan\xe7ar a conduta.",A.ckV,A.bpi,C.r,null,C.r)
A.bom=new B.ag(61485,"MaterialIcons",!1)
A.dts=new D.hx("Fato em janeiro","N\xe3o pode ser punido pela lei de fevereiro","Quando a pessoa agiu, ainda n\xe3o havia lei anterior definindo a conduta como crime.",C.r,A.bom,C.r,null,C.r)
A.dtx=new D.hx("Fato depois da lei","A\xed sim pode responder","Se a pessoa pratica a conduta depois que a lei j\xe1 est\xe1 vigente, pode responder pelo crime e pela pena previstos nela.",C.r,AF.DQ,C.r,null,C.r)
A.dtA=new D.hx("Pena que aumenta depois","E se s\xf3 a pena aumentar depois?","A pena maior nova n\xe3o alcan\xe7a o fato antigo para prejudicar a pessoa. Vale a previs\xe3o que j\xe1 existia quando a conduta foi praticada, salvo lei posterior mais favor\xe1vel, na regra do art. 2\xba.",C.r,M.O3,C.r,null,C.r)
A.c_r=w([A.dtt,A.dts,A.dtx,A.dtA],x.U)
A.fnq=new D.lm("Caput","Ficam sujeitos \xe0 lei brasileira, embora cometidos no estrangeiro:","Crime cometido fora do Brasil ainda pode ser punido pela lei brasileira.","\xc9 a ideia central: o lugar \xe9 fora, mas a lei que alcan\xe7a pode ser a daqui.","O caput abre a porta da extraterritorialidade. Ele n\xe3o lista crime nenhum: s\xf3 avisa que os casos seguintes, mesmo praticados no estrangeiro, ficam sujeitos \xe0 lei brasileira. Quem entra nessa porta \xe9 definido pelos incisos I e II e pelo par\xe1grafo 3\xba.","Caput \xe9 a regra geral, os incisos dizem quais crimes entram.","Fun\xe7\xe3o: anunciar a exce\xe7\xe3o \xe0 territorialidade. Sem os incisos, o caput sozinho n\xe3o alcan\xe7a crime nenhum.")
A.fnn=new D.lm("Inciso I","I - os crimes:","Estes crimes l\xe1 fora respondem aqui de forma direta, sem condi\xe7\xe3o.","\xc9 o grupo forte do artigo: a lei brasileira alcan\xe7a e pronto.","O inciso I re\xfane os crimes que atingem o Brasil de forma mais grave. Para eles n\xe3o se pedem as cinco condi\xe7\xf5es do par\xe1grafo 2\xba, e o par\xe1grafo 1\xba ainda manda punir mesmo que a pessoa j\xe1 tenha sido absolvida ou condenada no estrangeiro.","Inciso I \xe9 direto, sem lista de condi\xe7\xf5es.","Fun\xe7\xe3o: separar o grupo incondicionado. As al\xedneas a a d dizem quais s\xe3o esses crimes.")
A.fnf=new D.lm("Inciso I, Al\xednea a","a) contra a vida ou a liberdade do Presidente da Rep\xfablica;","Atentar contra o Presidente l\xe1 fora \xe9 responder pela lei brasileira.","Vale para a vida e para a liberdade do Presidente, onde quer que o fato aconte\xe7a.","A prote\xe7\xe3o \xe9 \xe0 pessoa do Presidente da Rep\xfablica, contra crime contra a vida ou contra a liberdade. Como est\xe1 no inciso I, n\xe3o depende de condi\xe7\xe3o nenhuma e vale mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro, pelo par\xe1grafo 1\xba.","Presidente atingido l\xe1 fora, lei brasileira direta.","Quem entra: quem pratica crime contra a vida ou a liberdade do Presidente. Efeito: puni\xe7\xe3o pela lei brasileira sem condi\xe7\xf5es.")
A.fne=new D.lm("Inciso I, Al\xednea b","b) contra o patrim\xf4nio ou a f\xe9 p\xfablica da Uni\xe3o, do Distrito Federal, de Estado, de Territ\xf3rio, de Munic\xedpio, de empresa p\xfablica, sociedade de economia mista, autarquia ou funda\xe7\xe3o institu\xedda pelo Poder P\xfablico;","Mexeu com o dinheiro ou a f\xe9 p\xfablica do Poder P\xfablico l\xe1 fora, responde aqui.","Uni\xe3o, Estados, Munic\xedpios e as entidades p\xfablicas entram nessa prote\xe7\xe3o.","A al\xednea protege o patrim\xf4nio e a f\xe9 p\xfablica de todos os entes e entidades do Poder P\xfablico listados. Crime praticado no estrangeiro contra esse patrim\xf4nio ou essa f\xe9 p\xfablica fica sujeito \xe0 lei brasileira de forma direta, sem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Patrim\xf4nio e f\xe9 p\xfablica protegidos em qualquer pa\xeds.","Quem entra: quem atinge patrim\xf4nio ou f\xe9 p\xfablica dos entes listados. Efeito: alcance direto da lei brasileira.")
A.fno=new D.lm("Inciso I, Al\xednea c","c) contra a administra\xe7\xe3o p\xfablica, por quem est\xe1 a seu servi\xe7o;","Quem serve \xe0 administra\xe7\xe3o e delinque contra ela l\xe1 fora responde aqui.","O detalhe \xe9 o autor: precisa estar a servi\xe7o da administra\xe7\xe3o p\xfablica.","N\xe3o \xe9 qualquer crime contra a administra\xe7\xe3o p\xfablica no estrangeiro: a al\xednea exige que o autor esteja a servi\xe7o dela. Cumprido isso, o alcance \xe9 direto, como todo o inciso I.","Servidor a servi\xe7o da administra\xe7\xe3o, crime l\xe1 fora, lei daqui.","Quem entra: a pessoa a servi\xe7o da administra\xe7\xe3o p\xfablica. Sem esse v\xednculo, a al\xednea n\xe3o se aplica.")
A.fnm=new D.lm("Inciso I, Al\xednea d","d) de genoc\xeddio, quando o agente for brasileiro ou domiciliado no Brasil;","Genoc\xeddio por brasileiro ou domiciliado no Brasil responde pela lei brasileira.","O v\xednculo que importa aqui \xe9 o do agente com o Brasil.","O genoc\xeddio entra no grupo direto quando o agente \xe9 brasileiro ou domiciliado no Brasil, mesmo com o fato praticado no estrangeiro. N\xe3o se pedem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Genoc\xeddio com agente ligado ao Brasil, alcance direto.","Quem entra: brasileiro ou domiciliado no Brasil que pratica genoc\xeddio. Efeito: lei brasileira sem condi\xe7\xf5es.")
A.fnw=new D.lm("Inciso II","II - os crimes:","Estes crimes l\xe1 fora s\xf3 respondem aqui se as condi\xe7\xf5es se juntarem.","\xc9 o grupo condicionado: a porta existe, mas tem fechadura.","O inciso II tamb\xe9m alcan\xe7a crime praticado no estrangeiro, mas a aplica\xe7\xe3o da lei brasileira depende das cinco condi\xe7\xf5es cumulativas do par\xe1grafo 2\xba. Faltando uma, a lei brasileira n\xe3o se aplica por este caminho.","Inciso II s\xf3 com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Fun\xe7\xe3o: separar o grupo condicionado. As al\xedneas a a c dizem quais crimes, o par\xe1grafo 2\xba diz quando.")
A.fnk=new D.lm("Inciso II, Al\xednea a","a) que, por tratado ou conven\xe7\xe3o, o Brasil se obrigou a reprimir;","Crime que o Brasil prometeu reprimir por tratado pode responder aqui.","A promessa internacional abre a porta, as condi\xe7\xf5es decidem.","Se um tratado ou conven\xe7\xe3o obriga o Brasil a reprimir aquele crime, ele entra no inciso II. Mas continua sendo grupo condicionado: a lei brasileira s\xf3 se aplica com as cinco condi\xe7\xf5es do par\xe1grafo 2\xba.","Tratado obriga a reprimir, condi\xe7\xf5es do par\xe1grafo 2\xba decidem.","Quem entra: crime coberto por tratado ou conven\xe7\xe3o assumido pelo Brasil. Efeito: alcance condicionado.")
A.fnr=new D.lm("Inciso II, Al\xednea b","b) praticados por brasileiro;","Brasileiro que delinque l\xe1 fora pode responder aqui, com condi\xe7\xf5es.","Ser brasileiro abre a porta, mas n\xe3o dispensa as cinco condi\xe7\xf5es.","O crime praticado por brasileiro no estrangeiro entra no inciso II. Para a lei brasileira se aplicar, ainda precisam se juntar as condi\xe7\xf5es do par\xe1grafo 2\xba, como entrar no Brasil e o fato ser pun\xedvel tamb\xe9m l\xe1 fora.","Autor brasileiro, alcance condicionado ao par\xe1grafo 2\xba.","Quem entra: brasileiro que pratica crime no estrangeiro. Efeito: s\xf3 responde aqui com as cinco condi\xe7\xf5es.")
A.fnv=new D.lm("Inciso II, Al\xednea c","c) praticados em aeronaves ou embarca\xe7\xf5es brasileiras, mercantes ou de propriedade privada, quando em territ\xf3rio estrangeiro e a\xed n\xe3o sejam julgados.","Crime em avi\xe3o ou navio brasileiro l\xe1 fora, sem julgamento l\xe1, pode vir para c\xe1.","Vale para aeronave e embarca\xe7\xe3o mercante ou privada, em territ\xf3rio estrangeiro.","A al\xednea cobre crime praticado em aeronave ou embarca\xe7\xe3o brasileira mercante ou de propriedade privada, quando estiver em territ\xf3rio estrangeiro e l\xe1 n\xe3o for julgado. Mesmo assim, \xe9 inciso II: valem as condi\xe7\xf5es do par\xe1grafo 2\xba.","Aeronave ou embarca\xe7\xe3o brasileira sem julgamento l\xe1, com condi\xe7\xf5es.","Quem entra: crime a bordo, em territ\xf3rio estrangeiro e sem julgamento l\xe1. Se j\xe1 houve julgamento l\xe1, a al\xednea n\xe3o abre.")
A.fnu=new D.lm("Par\xe1grafo 1\xba","\xa7 1\xba Nos casos do inciso I, o agente \xe9 punido segundo a lei brasileira, ainda que absolvido ou condenado no estrangeiro.","No inciso I, nem absolvi\xe7\xe3o l\xe1 fora impede a puni\xe7\xe3o aqui.","Condenado l\xe1 tamb\xe9m n\xe3o impede: a lei brasileira pune de qualquer forma.","O par\xe1grafo 1\xba d\xe1 for\xe7a total ao inciso I. Mesmo que o agente j\xe1 tenha sido absolvido ou condenado no estrangeiro pelo mesmo fato, ele \xe9 punido segundo a lei brasileira. \xc9 o contr\xe1rio do inciso II, onde a absolvi\xe7\xe3o l\xe1 fora bloqueia.","Inciso I pune mesmo com absolvi\xe7\xe3o ou condena\xe7\xe3o l\xe1 fora.","Fun\xe7\xe3o: refor\xe7ar o inciso I e afastar o efeito do julgamento estrangeiro nesses casos.")
A.fnl=new D.lm("Par\xe1grafo 2\xba","\xa7 2\xba Nos casos do inciso II, a aplica\xe7\xe3o da lei brasileira depende do concurso das seguintes condi\xe7\xf5es:","No inciso II, a lei brasileira s\xf3 entra com todas as condi\xe7\xf5es juntas.","S\xe3o cinco condi\xe7\xf5es cumulativas: faltou uma, n\xe3o se aplica.","O par\xe1grafo 2\xba \xe9 a fechadura do inciso II. As al\xedneas a a e listam cinco condi\xe7\xf5es que precisam concorrer ao mesmo tempo. \xc9 aqui que a maioria dos casos do inciso II trava.","Par\xe1grafo 2\xba: cinco condi\xe7\xf5es juntas ou nada.","Fun\xe7\xe3o: condicionar o inciso II. Cada al\xednea \xe9 uma condi\xe7\xe3o, todas obrigat\xf3rias.")
A.fnj=new D.lm("Par\xe1grafo 2\xba, Al\xednea a","a) entrar o agente no territ\xf3rio nacional;","Primeira condi\xe7\xe3o: a pessoa precisa entrar no Brasil.","Sem entrar no territ\xf3rio nacional, a lei brasileira n\xe3o se aplica pelo inciso II.","A entrada do agente no territ\xf3rio nacional \xe9 a condi\xe7\xe3o de abertura do par\xe1grafo 2\xba. Enquanto ele estiver fora, o inciso II n\xe3o produz efeito por este caminho.","Condi\xe7\xe3o 1: entrar no Brasil.","O que pede: presen\xe7a do agente no territ\xf3rio nacional. Sem isso, as outras condi\xe7\xf5es nem s\xe3o examinadas.")
A.fnp=new D.lm("Par\xe1grafo 2\xba, Al\xednea b","b) ser o fato pun\xedvel tamb\xe9m no pa\xeds em que foi praticado;","Segunda condi\xe7\xe3o: o fato tamb\xe9m precisa ser crime l\xe1 fora.","Se no pa\xeds do fato aquilo \xe9 permitido, a lei brasileira n\xe3o alcan\xe7a pelo inciso II.","\xc9 a dupla punibilidade: o fato precisa ser pun\xedvel no Brasil e tamb\xe9m no pa\xeds onde foi praticado. Faltando a punibilidade l\xe1 fora, a condi\xe7\xe3o falha e o inciso II n\xe3o se aplica.","Condi\xe7\xe3o 2: pun\xedvel aqui e l\xe1 fora.","O que pede: crime nos dois pa\xedses. Efeito de faltar: fecha a porta do inciso II.")
A.fnh=new D.lm("Par\xe1grafo 2\xba, Al\xednea c","c) estar o crime inclu\xeddo entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o;","Terceira condi\xe7\xe3o: precisa ser crime que admite extradi\xe7\xe3o em tese.","Crime pequeno, que n\xe3o autoriza extradi\xe7\xe3o, fica fora do inciso II.","O crime precisa estar entre aqueles pelos quais a lei brasileira autoriza a extradi\xe7\xe3o. \xc9 um filtro de gravidade: fato leve demais n\xe3o justifica alcan\xe7ar o crime praticado no estrangeiro por este caminho.","Condi\xe7\xe3o 3: crime extradit\xe1vel em tese.","O que pede: crime no rol que autoriza extradi\xe7\xe3o. Sem isso, inciso II n\xe3o se aplica.")
A.fng=new D.lm("Par\xe1grafo 2\xba, Al\xednea d","d) n\xe3o ter sido o agente absolvido no estrangeiro ou n\xe3o ter a\xed cumprido a pena;","Quarta condi\xe7\xe3o: nada de absolvi\xe7\xe3o ou pena j\xe1 cumprida l\xe1 fora.","Aqui \xe9 o contr\xe1rio do inciso I: julgamento l\xe1 fora bloqueia.","Se o agente j\xe1 foi absolvido no estrangeiro ou j\xe1 cumpriu a pena l\xe1, a condi\xe7\xe3o falha e a lei brasileira n\xe3o se aplica pelo inciso II. Compare com o par\xe1grafo 1\xba, onde isso n\xe3o impede nada.","Condi\xe7\xe3o 4: sem absolvi\xe7\xe3o nem pena cumprida l\xe1.","O que pede: fato ainda n\xe3o resolvido l\xe1 fora. Absolvido ou pena cumprida fecha a porta.")
A.fnd=new D.lm("Par\xe1grafo 2\xba, Al\xednea e","e) n\xe3o ter sido o agente perdoado no estrangeiro ou, por outro motivo, n\xe3o estar extinta a punibilidade, segundo a lei mais favor\xe1vel.","Quinta condi\xe7\xe3o: punibilidade ainda viva, sem perd\xe3o l\xe1 fora.","Perd\xe3o no estrangeiro ou punibilidade extinta encerram o caminho do inciso II.","A \xfaltima condi\xe7\xe3o olha se a punibilidade continua existindo: o agente n\xe3o pode ter sido perdoado no estrangeiro nem estar extinta a punibilidade por outro motivo, segundo a lei mais favor\xe1vel.","Condi\xe7\xe3o 5: punibilidade n\xe3o extinta.","O que pede: punibilidade viva pela lei mais favor\xe1vel. Extinta, o inciso II n\xe3o alcan\xe7a.")
A.fns=new D.lm("Par\xe1grafo 3\xba","\xa7 3\xba A lei brasileira aplica-se tamb\xe9m ao crime cometido por estrangeiro contra brasileiro fora do Brasil, se, reunidas as condi\xe7\xf5es previstas no par\xe1grafo anterior:","Estrangeiro que atinge brasileiro l\xe1 fora tamb\xe9m pode responder aqui.","Aqui quem liga o caso ao Brasil \xe9 a v\xedtima brasileira.","O par\xe1grafo 3\xba protege a v\xedtima brasileira: crime de estrangeiro contra brasileiro fora do Brasil tamb\xe9m fica sujeito \xe0 lei brasileira, desde que reunidas as condi\xe7\xf5es do par\xe1grafo 2\xba e mais as duas exig\xeancias das al\xedneas a e b.","V\xedtima brasileira l\xe1 fora, com condi\xe7\xf5es e requisi\xe7\xe3o.","Fun\xe7\xe3o: alcan\xe7ar o autor estrangeiro pela v\xedtima brasileira. Sem as condi\xe7\xf5es, n\xe3o se aplica.")
A.fni=new D.lm("Par\xe1grafo 3\xba, Al\xednea a","a) n\xe3o foi pedida ou foi negada a extradi\xe7\xe3o;","Primeira exig\xeancia: extradi\xe7\xe3o n\xe3o pedida ou negada.","Se a extradi\xe7\xe3o foi pedida e concedida, este caminho n\xe3o \xe9 o usado.","Para o par\xe1grafo 3\xba valer, a extradi\xe7\xe3o do estrangeiro n\xe3o pode ter sido pedida, ou, se pedida, precisa ter sido negada. \xc9 o que justifica julgar aqui em vez de trazer a pessoa para c\xe1 por extradi\xe7\xe3o.","Exig\xeancia 1: extradi\xe7\xe3o n\xe3o pedida ou negada.","O que pede: caminho da extradi\xe7\xe3o fechado ou nem tentado. Sem isso, par\xe1grafo 3\xba n\xe3o abre.")
A.fnt=new D.lm("Par\xe1grafo 3\xba, Al\xednea b","b) houve requisi\xe7\xe3o do Ministro da Justi\xe7a.","Segunda exig\xeancia: o Ministro da Justi\xe7a precisa requisitar.","Sem a requisi\xe7\xe3o, o par\xe1grafo 3\xba n\xe3o se aplica, mesmo com v\xedtima brasileira.","A requisi\xe7\xe3o do Ministro da Justi\xe7a \xe9 a chave final do par\xe1grafo 3\xba. Somada \xe0s condi\xe7\xf5es do par\xe1grafo 2\xba e \xe0 extradi\xe7\xe3o n\xe3o pedida ou negada, ela autoriza aplicar a lei brasileira ao estrangeiro que atingiu brasileiro fora do Brasil.","Exig\xeancia 2: requisi\xe7\xe3o do Ministro da Justi\xe7a.","O que pede: ato do Ministro da Justi\xe7a. \xc9 condi\xe7\xe3o obrigat\xf3ria, n\xe3o detalhe.")
A.a5K=w([A.fnq,A.fnn,A.fnf,A.fne,A.fno,A.fnm,A.fnw,A.fnk,A.fnr,A.fnv,A.fnu,A.fnl,A.fnj,A.fnp,A.fnh,A.fng,A.fnd,A.fns,A.fni,A.fnt],B.J("q<lm>"))
A.cQu=w(["N\xe3o h\xe1 crime: resultado proibido sem a base legal exigida.","Sem lei anterior: a lei precisa existir antes do fato.","Que o defina: a lei precisa descrever a conduta como crime."],x.s)
A.dtE=new D.hx("Primeira trava","Sem lei anterior, sem crime","A conduta s\xf3 pode ser tratada como crime se uma lei anterior ao fato j\xe1 a definia como crime. Lei nova n\xe3o volta no tempo para prejudicar.",A.cQu,Ab.a2p,C.r,null,C.r)
A.cvA=w(["N\xe3o h\xe1 pena: sem base legal pr\xe9via, n\xe3o h\xe1 puni\xe7\xe3o penal.","Sem pr\xe9via comina\xe7\xe3o legal: a pena precisa estar prevista em lei antes do fato."],x.s)
A.dtv=new D.hx("Segunda trava","Sem previs\xe3o anterior, sem pena","N\xe3o basta a conduta ser crime. A pena aplic\xe1vel tamb\xe9m precisa estar prevista em lei antes do fato, com seus limites.",A.cvA,C.c0,C.r,null,C.r)
A.cfL=w(["Quando o fato aconteceu: marque a data da a\xe7\xe3o ou da omiss\xe3o.","A lei j\xe1 definia aquilo como crime: se a defini\xe7\xe3o veio depois, o fato anterior n\xe3o vira crime por essa lei nova.","A pena j\xe1 estava prevista: confira a pena e os limites que existiam na data do fato.","S\xf3 ent\xe3o o juiz aplica: o juiz interpreta e aplica a lei ao caso concreto, sem criar crime nem pena."],x.s)
A.dtH=new D.hx("Como conferir um caso","Data, defini\xe7\xe3o, pena e aplica\xe7\xe3o","A confer\xeancia segue a ordem do tempo, sem pular etapa.",A.cfL,C.kp,C.r,null,C.r)
A.cty=w(["O que precisa existir antes: lei definindo o crime e prevendo a pena.","Antes de qu\xea: antes da a\xe7\xe3o ou da omiss\xe3o da pessoa.","Lei nova mais grave alcan\xe7a fato antigo: n\xe3o, isso violaria a anterioridade do art. 1\xba.","Lei nova mais favor\xe1vel pode alcan\xe7ar: pode, pela regra do art. 2\xba do C\xf3digo Penal."],x.s)
A.dtG=new D.hx("Pergunta e resposta","Quem define crime e pena?","A lei. O juiz aplica, n\xe3o cria.",A.cty,C.uF,C.r,null,C.r)
A.boz=new B.ag(61698,"MaterialIcons",!1)
A.dtz=new D.hx("Lei nova favor\xe1vel","E se a lei nova ajudar a pessoa?","A\xed entra o art. 2\xba do C\xf3digo Penal: lei posterior que descriminaliza a conduta ou favorece a pessoa pode alcan\xe7ar fatos anteriores. O art. 1\xba impede a volta prejudicial, n\xe3o o benef\xedcio legal.",C.r,A.boz,C.r,null,C.r)
A.dty=new D.hx("Liga\xe7\xf5es diretas","Constitui\xe7\xe3o e artigos vizinhos","Constitui\xe7\xe3o, art. 5\xba, XXXIX, repete a legalidade penal. C\xf3digo Penal, art. 2\xba, trata da lei posterior favor\xe1vel. O art. 3\xba cuida da lei excepcional ou tempor\xe1ria.",C.r,Al.DV,C.r,null,C.r)
A.cai=w([A.dtE,A.dtv,A.dtH,A.dtG,A.dtz,A.dty],x.U)
A.bor=new B.ag(61574,"MaterialIcons",!0)
A.dtu=new D.hx("Cena 1","Brasileiro furta no exterior e volta","Cai no inciso II, al\xednea b. Se o furto tamb\xe9m \xe9 pun\xedvel l\xe1, o crime \xe9 extradit\xe1vel em tese, ele n\xe3o foi absolvido nem cumpriu pena l\xe1 e a punibilidade n\xe3o est\xe1 extinta, a lei brasileira alcan\xe7a o fato.",C.r,A.bor,C.r,null,C.r)
A.dtF=new D.hx("Cena 2","Atentado contra o Presidente, l\xe1 fora","Cai no inciso I, al\xednea a. A lei brasileira alcan\xe7a direto, e pelo par\xe1grafo 1\xba mesmo que haja absolvi\xe7\xe3o ou condena\xe7\xe3o no estrangeiro.",C.r,C.ej,C.r,null,C.r)
A.dtw=new D.hx("Cena 3","Estrangeiro atinge brasileiro, l\xe1 fora","Cai no par\xe1grafo 3\xba. Precisa das condi\xe7\xf5es do par\xe1grafo 2\xba, de a extradi\xe7\xe3o n\xe3o ter sido pedida ou ter sido negada e da requisi\xe7\xe3o do Ministro da Justi\xe7a.",C.r,A.a2H,C.r,null,C.r)
A.dtD=new D.hx("Cena 4","Crime em navio brasileiro privado","Embarca\xe7\xe3o brasileira mercante ou privada, em territ\xf3rio estrangeiro e sem julgamento l\xe1: inciso II, al\xednea c, ainda dependendo das condi\xe7\xf5es do par\xe1grafo 2\xba.",C.r,A.a2v,C.r,null,C.r)
A.bnY=new B.ag(61041,"MaterialIcons",!1)
A.dtC=new D.hx("A pergunta que decide","Localize a cena antes de responder","\xc9 inciso I, inciso II ou par\xe1grafo 3\xba? S\xf3 depois confira se as condi\xe7\xf5es daquele grupo est\xe3o completas.",C.r,A.bnY,C.r,null,C.r)
A.cjP=w([A.dtu,A.dtF,A.dtw,A.dtD,A.dtC],x.U)
A.cpX=w(["Importante","Revisar","Prova","D\xfavida"],x.s)
A.cry=w(["cpc","cp"],x.s)
A.acd=w([],x.x)
A.lj=w([],x.Z)
A.Fl=w([],x.n)
A.PG=w([],x.D)
A.cuB=w([],x.e)
A.pa=w([],x.R)
A.cuA=w([],x.a)
A.cuC=w([],x._)
A.cyg=w(["high","medium","default"],x.s)
A.drv=new D.B4("Art. 1","Anterioridade da lei","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-1.mp3","Pode haver crime sem lei anterior?","Nao. Crime e pena exigem lei anterior.")
A.drt=new D.B4("Art. 4","Tempo do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-4.mp3","Qual momento conta como tempo do crime?","O momento da acao ou da omissao.")
A.drr=new D.B4("Art. 5","Territorialidade","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-5.mp3","Qual lei vale para crime no Brasil?","A lei brasileira, respeitados tratados internacionais.")
A.drq=new D.B4("Art. 6","Lugar do crime","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-6.mp3","Onde o crime e considerado praticado?","Onde ocorreu a acao ou omissao e onde se produziu o resultado.")
A.dru=new D.B4("Art. 14","Crime consumado e tentado","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-14.mp3","Quando o crime e tentado?","Quando a execucao comeca e nao se consuma por circunstancias alheias a vontade do agente.")
A.drs=new D.B4("Art. 121","Homic\xeddio","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-121.mp3","Qual e a pena base do homicidio simples?","Reclusao de seis a vinte anos.")
A.drw=new D.B4("Art. 155","Furto","https://pub-2253df1d9e164219b3c862e4877c6f3f.r2.dev/pilulas/codigo-penal/artigo-155.mp3","O que e furto?","Subtrair coisa alheia movel, para si ou para outrem.")
A.aeA=w([A.drv,A.drt,A.drr,A.drq,A.dru,A.drs,A.drw],B.J("q<B4>"))
A.aLy=new B.bt(0,C.ar,C.kZ,C.h_,24)
A.cOb=w([A.aLy],x.V)
A.d6P={"rgba(234, 179, 8, 0.55)":0,"rgba(34, 197, 94, 0.55)":1,"rgba(59, 130, 246, 0.55)":2,"rgba(236, 72, 153, 0.55)":3,"rgba(249, 115, 22, 0.55)":4}
A.cUh=new B.a1(A.d6P,["amarelo","verde","azul","rosa","laranja"],x.l)
A.c4=new D.FC(1,"regra")
A.d3p=new D.bd("processo civil ser\xe1 ordenado, disciplinado e interpretado",A.c4,A.at,"Os tr\xeas verbos mandam no artigo inteiro: o processo \xe9 organizado, disciplinado e interpretado seguindo a Constitui\xe7\xe3o, nunca solto dela.")
A.cj=new D.FC(2,"condicao")
A.d46=new D.bd("conforme os valores e as normas fundamentais",A.cj,A.at,"Conforme \xe9 a condi\xe7\xe3o de leitura: regra do CPC que fere valor ou norma fundamental da Constitui\xe7\xe3o n\xe3o se aplica daquele jeito.")
A.cs=new D.FC(0,"termoChave")
A.d42=new D.bd("normas fundamentais",A.cs,A.bF,"S\xe3o as normas da base da Constitui\xe7\xe3o que sustentam o processo, como ser ouvido, se defender e ser tratado com igualdade.")
A.d3f=new D.bd("Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil",A.cs,A.at,"A Constitui\xe7\xe3o \xe9 a r\xe9gua maior. O CPC n\xe3o manda sozinho, ele \xe9 lido debaixo dela.")
A.eo=new D.FC(5,"alcance")
A.d4q=new D.bd("observando-se as disposi\xe7\xf5es deste C\xf3digo",A.eo,A.bF,"Constitui\xe7\xe3o primeiro, sem apagar o CPC: as regras do pr\xf3prio C\xf3digo continuam valendo dentro da r\xe9gua constitucional.")
A.c91=w([A.d3p,A.d46,A.d42,A.d3f,A.d4q],x.n)
A.d3D=new D.bd("processo come\xe7a",A.c4,A.at,"A primeira metade da regra diz quem d\xe1 o primeiro passo para o processo nascer.")
A.d2y=new D.bd("iniciativa da parte",A.cs,A.at,"Quem quer o processo \xe9 que entra com a a\xe7\xe3o. O juiz n\xe3o inventa processo por conta pr\xf3pria.")
A.lG=new D.FC(4,"efeito")
A.d4z=new D.bd("se desenvolve",A.lG,A.bF,"Depois de nascer, o processo anda etapa por etapa at\xe9 a decis\xe3o, sem ficar parado esperando pedido a cada movimento.")
A.d1Z=new D.bd("impulso oficial",A.cs,A.at,"Impulso oficial \xe9 o juiz tocando o processo aberto: manda citar, marca audi\xeancia, organiza prazos e decide dentro do pedido.")
A.eK=new D.FC(3,"excecao")
A.d1V=new D.bd("salvo as exce\xe7\xf5es previstas em lei",A.eK,A.at,"Salvo abre a exce\xe7\xe3o: s\xf3 nos casos que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.")
A.d23=new D.bd("exce\xe7\xf5es previstas em lei",A.cj,A.bF,"A exce\xe7\xe3o precisa estar escrita em lei. Sem previs\xe3o legal, vale a regra: parte come\xe7a, juiz toca.")
A.cEH=w([A.d3D,A.d2y,A.d4z,A.d1Z,A.d1V,A.d23],x.n)
A.d2l=new D.bd("N\xe3o se excluir\xe1",A.c4,A.at,"A regra fecha a porta da recusa: direito amea\xe7ado ou machucado n\xe3o fica sem juiz para olhar.")
A.d3i=new D.bd("aprecia\xe7\xe3o jurisdicional",A.cs,A.at,"Aprecia\xe7\xe3o jurisdicional \xe9 o juiz examinar o caso. \xc9 o nome t\xe9cnico da porta aberta do Judici\xe1rio.")
A.d25=new D.bd("amea\xe7a ou les\xe3o a direito",A.cj,A.at,"Amea\xe7a j\xe1 basta, n\xe3o precisa esperar o preju\xedzo acontecer. Les\xe3o \xe9 o direito j\xe1 atingido, amea\xe7a \xe9 o risco dele ser atingido.")
A.d3a=new D.bd("permitida a arbitragem",A.c4,A.bF,"Arbitragem \xe9 caminho oficial fora do juiz: as partes escolhem um \xe1rbitro para decidir, nos casos que a lei permite.")
A.d4_=new D.bd("na forma da lei",A.cj,A.bF,"A arbitragem n\xe3o vale de qualquer jeito. Ela precisa seguir a forma e os limites da lei dela.")
A.d2m=new D.bd("Estado promover\xe1",A.c4,A.bF,"O Estado tem o dever de empurrar a solu\xe7\xe3o conversada, n\xe3o s\xf3 de julgar briga pronta.")
A.d3J=new D.bd("sempre que poss\xedvel",A.cj,A.bF,"Acordo \xe9 o caminho preferido quando cabe no caso. Quando n\xe3o \xe9 poss\xedvel, o processo segue para a decis\xe3o do juiz.")
A.d4d=new D.bd("solu\xe7\xe3o consensual dos conflitos",A.cs,A.at,"Consensual \xe9 resolvido em acordo entre as partes, com ajuda de conciliador ou mediador, e o acordo vale como decis\xe3o cobr\xe1vel.")
A.d2_=new D.bd("concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos",A.cs,A.bF,"Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o os dois m\xe9todos nomeados, e a lei deixa a porta aberta para outros m\xe9todos de acordo.")
A.d1v=new D.bd("dever\xe3o ser estimulados",A.c4,A.bF,"N\xe3o \xe9 favor: ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular o acordo de verdade.")
A.d2p=new D.bd("inclusive no curso do processo judicial",A.eo,A.at,"O alcance vai at\xe9 dentro do processo j\xe1 aberto: mesmo com a a\xe7\xe3o andando, o acordo continua sendo estimulado.")
A.cs_=w([A.d2l,A.d3i,A.d25,A.d3a,A.d4_,A.d2m,A.d3J,A.d4d,A.d2_,A.d1v,A.d2p],x.n)
A.d4u=new D.bd("partes t\xeam o direito de obter",A.c4,A.at,"N\xe3o \xe9 favor do Judici\xe1rio: obter a solu\xe7\xe3o completa \xe9 direito das partes, dos dois lados.")
A.d2R=new D.bd("prazo razo\xe1vel",A.cs,A.at,"Tempo justo, sem pressa que atropela a defesa e sem eternidade que faz o direito perder o sentido.")
A.d1N=new D.bd("solu\xe7\xe3o integral do m\xe9rito",A.cs,A.at,"Integral \xe9 o pedido inteiro decidido, sem deixar peda\xe7o do m\xe9rito para depois sem resposta.")
A.d37=new D.bd("inclu\xedda a atividade satisfativa",A.lG,A.at,"Ganhar no papel n\xe3o basta: a solu\xe7\xe3o inclui receber de verdade, com a atividade que entrega o bem da vida.")
A.d43=new D.bd("atividade satisfativa",A.cj,A.bF,"Satisfativa \xe9 a etapa que satisfaz o direito na pr\xe1tica, como entregar a casa, pagar o valor ou cumprir a obriga\xe7\xe3o.")
A.chY=w([A.d4u,A.d2R,A.d1N,A.d37,A.d43],x.n)
A.d3y=new D.bd("Aquele que de qualquer forma participa do processo",A.eo,A.at,"O alcance \xe9 total: autor, r\xe9u, advogado, testemunha, perito e juiz. De qualquer forma participa, de qualquer forma deve boa-f\xe9.")
A.d3g=new D.bd("deve comportar-se",A.c4,A.at,"N\xe3o \xe9 conselho, \xe9 dever. O comportamento dentro do processo \xe9 obrigado a seguir a boa-f\xe9 do come\xe7o ao fim.")
A.d26=new D.bd("de acordo com a boa-f\xe9",A.cs,A.at,"Boa-f\xe9 aqui \xe9 honestidade e lealdade na conduta: sem mentira, sem documento escondido, sem atraso de prop\xf3sito e sem voltar atr\xe1s depois de criar confian\xe7a.")
A.d4m=new D.bd("boa-f\xe9",A.lG,A.bF,"Quem quebra a boa-f\xe9 pode ter o ato anulado, pagar multa por litig\xe2ncia de m\xe1-f\xe9 e indenizar o preju\xedzo causado.")
A.c53=w([A.d3y,A.d3g,A.d26,A.d4m],x.n)
A.d1z=new D.bd("Todos os sujeitos do processo",A.eo,A.at,"Todos mesmo: juiz, autor, r\xe9u, advogados, Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a. Ningu\xe9m assiste de camarote.")
A.d1S=new D.bd("devem cooperar entre si",A.c4,A.at,"Cooperar \xe9 dever, n\xe3o favor. Cada um faz a sua parte para o caso andar direito, sem abrir m\xe3o da pr\xf3pria defesa.")
A.d2x=new D.bd("tempo razo\xe1vel",A.cj,A.at,"A decis\xe3o precisa chegar em dura\xe7\xe3o justa: sem pressa que atropela a defesa e sem demora que faz o direito perder o sentido.")
A.d4g=new D.bd("decis\xe3o de m\xe9rito",A.cs,A.at,"M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga de verdade. A coopera\xe7\xe3o existe para o juiz decidir isso, e n\xe3o s\xf3 quest\xf5es de forma.")
A.d3I=new D.bd("justa e efetiva",A.lG,A.at,"Justa no caso concreto e efetiva na vida real: pagamento, entrega ou cumprimento acontecendo de verdade, n\xe3o s\xf3 no papel.")
A.cHP=w([A.d1z,A.d1S,A.d2x,A.d4g,A.d3I],x.n)
A.d4l=new D.bd("\xc9 assegurada \xe0s partes",A.c4,A.at,"Paridade \xe9 direito assegurado aos dois lados, n\xe3o favor do juiz. Autor e r\xe9u jogam com as mesmas chances.")
A.d28=new D.bd("paridade de tratamento",A.cs,A.at,"Igualdade de oportunidades ao longo de todo o processo, sem privil\xe9gio criado pelo juiz para um dos lados.")
A.d1L=new D.bd("exerc\xedcio de direitos e faculdades processuais",A.eo,A.bF,"Pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados, nas mesmas condi\xe7\xf5es.")
A.d3d=new D.bd("meios de defesa",A.eo,A.at,"Cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.")
A.d3N=new D.bd("\xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais",A.eo,A.bF,"A mesma r\xe9gua vale para quem deve provar, cumprir prazo ou pagar multa. Diferen\xe7a s\xf3 quando a pr\xf3pria lei prev\xea para equilibrar for\xe7as desiguais.")
A.d3w=new D.bd("competindo ao juiz zelar",A.c4,A.at,"Zelar \xe9 tarefa ativa do juiz: ele garante a paridade e impede a decis\xe3o de surpresa.")
A.d3k=new D.bd("efetivo contradit\xf3rio",A.cs,A.at,"Contradit\xf3rio de verdade: saber o que o outro lado apresentou e poder responder antes de o juiz decidir.")
A.cnr=w([A.d4l,A.d28,A.d1L,A.d3d,A.d3N,A.d3w,A.d3k],x.n)
A.d4n=new D.bd("Ao aplicar o ordenamento jur\xeddico",A.cj,A.bF,"O juiz aplica o conjunto das leis ao caso concreto. O art. 8 orienta esse momento, n\xe3o cria regra fora da lei.")
A.d1O=new D.bd("o juiz atender\xe1",A.c4,A.at,"Atender\xe1 \xe9 dever: fins sociais, bem comum e dignidade entram obrigatoriamente na decis\xe3o.")
A.d3s=new D.bd("fins sociais",A.cs,A.at,"A decis\xe3o olha o efeito na sociedade, al\xe9m da briga dos dois lados, sem premiar abuso nem criar injusti\xe7a coletiva.")
A.d1T=new D.bd("exig\xeancias do bem comum",A.cs,A.bF,"O interesse de todos pesa na aplica\xe7\xe3o da lei, junto com o interesse das partes do processo.")
A.d2D=new D.bd("resguardando e promovendo a dignidade da pessoa humana",A.c4,A.at,"Nenhuma decis\xe3o esmaga a pessoa: o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia, fica protegido.")
A.d3_=new D.bd("proporcionalidade",A.cj,A.at,"A medida do juiz cabe no tamanho do problema: nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.")
A.d1P=new D.bd("razoabilidade",A.cj,A.bF,"Bom senso no caso concreto, fugindo da decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.")
A.d3K=new D.bd("legalidade",A.cj,A.at,"O juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o, nunca substituem a lei pela vontade do juiz.")
A.d3R=new D.bd("publicidade",A.cj,A.bF,"Decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.")
A.d2L=new D.bd("efici\xeancia",A.lG,A.bF,"Resolver sem desperd\xedcio de tempo, dinheiro e atos in\xfateis, mantendo defesa e contradit\xf3rio.")
A.cl4=w([A.d4n,A.d1O,A.d3s,A.d1T,A.d2D,A.d3_,A.d1P,A.d3K,A.d3R,A.d2L],x.n)
A.d2B=new D.bd("N\xe3o se proferir\xe1 decis\xe3o contra uma das partes",A.c4,A.at,"A proibi\xe7\xe3o mira a decis\xe3o que prejudica uma das partes. \xc9 contra ela que a oitiva pr\xe9via protege.")
A.d3j=new D.bd("sem que ela seja previamente ouvida",A.cj,A.at,"Previamente \xe9 antes da decis\xe3o, com chance real de responder e provar. Ouvir depois n\xe3o cumpre a regra, fora das exce\xe7\xf5es.")
A.d1X=new D.bd("O disposto no caput n\xe3o se aplica",A.eK,A.at,"Aqui abre a lista fechada de tr\xeas situa\xe7\xf5es em que a decis\xe3o pode sair antes da oitiva.")
A.d3u=new D.bd("\xe0 tutela provis\xf3ria de urg\xeancia",A.eK,A.at,"Quando esperar a resposta pode causar dano grave, o juiz decide na hora e ouve a outra parte logo depois.")
A.d1J=new D.bd("\xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III",A.eK,A.at,"S\xf3 dois incisos do art. 311: abuso de defesa ou prop\xf3sito protelat\xf3rio, e devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As outras hip\xf3teses de evid\xeancia exigem oitiva pr\xe9via.")
A.d2o=new D.bd("\xe0 decis\xe3o prevista no art. 701",A.eK,A.at,"\xc9 o mandado inicial da a\xe7\xe3o monit\xf3ria, de pagamento, entrega ou cumprimento. O r\xe9u se defende depois, por embargos.")
A.c_P=w([A.d2B,A.d3j,A.d1X,A.d3u,A.d1J,A.d2o],x.n)
A.d20=new D.bd("O juiz n\xe3o pode decidir",A.c4,A.at,"Proibi\xe7\xe3o direta ao julgador: fundamento n\xe3o debatido n\xe3o sustenta decis\xe3o.")
A.d2P=new D.bd("em grau algum de jurisdi\xe7\xe3o",A.eo,A.at,"Vale no primeiro grau, na apela\xe7\xe3o e nos tribunais superiores. Nenhum julgador pode surpreender as partes.")
A.d3z=new D.bd("com base em fundamento",A.cs,A.at,"Fundamento \xe9 a raz\xe3o de decidir, fato, prova, lei ou interpreta\xe7\xe3o que sustenta o resultado.")
A.d2u=new D.bd("n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar",A.cj,A.at,"A oportunidade precisa ser sobre aquele fundamento espec\xedfico, com prazo e meio reais para falar antes da decis\xe3o.")
A.d2c=new D.bd("ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio",A.eo,A.at,"Mesmo a quest\xe3o que o juiz conhece sozinho, sem pedido, n\xe3o pode entrar de surpresa na decis\xe3o. Conhecer de of\xedcio pode, surpreender n\xe3o.")
A.c9M=w([A.d20,A.d2P,A.d3z,A.d2u,A.d2c],x.n)
A.d1W=new D.bd("Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos",A.c4,A.at,"Porta aberta \xe9 a regra: qualquer pessoa pode assistir ao julgamento e fiscalizar a Justi\xe7a trabalhando.")
A.d3F=new D.bd("fundamentadas todas as decis\xf5es",A.c4,A.at,"Toda decis\xe3o escreve os motivos de fato e de direito, enfrentando os argumentos capazes de mudar a conclus\xe3o.")
A.d40=new D.bd("sob pena de nulidade",A.lG,A.at,"Decis\xe3o sem fundamento cai. N\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que obriga a refazer.")
A.d2S=new D.bd("Nos casos de segredo de justi\xe7a",A.eK,A.at,"A exce\xe7\xe3o protege intimidade, como em muitos casos de fam\xedlia. Fecha a porta para o p\xfablico, sem dispensar o fundamento.")
A.d2C=new D.bd("pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico",A.eo,A.bF,"A lista de quem pode estar na sala \xe9 fechada: partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico. P\xfablico em geral fica de fora.")
A.cCt=w([A.d1W,A.d3F,A.d40,A.d2S,A.d2C],x.n)
A.d2d=new D.bd("atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o",A.c4,A.at,"A fila conta da conclus\xe3o, quando o processo ficou pronto para decis\xe3o. Preferencialmente mostra que existem exclus\xf5es escritas na pr\xf3pria regra.")
A.d3P=new D.bd("para proferir senten\xe7a ou ac\xf3rd\xe3o",A.eo,A.bF,"A ordem vale para a senten\xe7a do juiz e para o ac\xf3rd\xe3o do tribunal.")
A.d4i=new D.bd("A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores",A.c4,A.at,"A fila \xe9 p\xfablica e permanente: qualquer pessoa consulta em cart\xf3rio e na internet e confere o lugar do processo.")
A.d3S=new D.bd("Est\xe3o exclu\xeddos da regra do caput",A.eK,A.at,"Aqui abre a lista dos nove grupos que podem ser julgados fora da ordem cronol\xf3gica.")
A.d2A=new D.bd("as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido",A.eK,A.bF,"Decis\xf5es que nascem prontas: senten\xe7a na audi\xeancia, acordo homologado e pedido manifestamente improcedente julgado de in\xedcio.")
A.d1E=new D.bd("o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos",A.eK,A.bF,"Definida a tese dos repetitivos, muitos processos iguais s\xe3o decididos de uma vez, fora da fila individual.")
A.d4s=new D.bd("o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas",A.eK,A.bF,"O julgamento que firma a tese para muitos casos iguais tamb\xe9m fica fora da ordem comum.")
A.d2K=new D.bd("as decis\xf5es proferidas com base nos arts. 485 e 932",A.eK,A.bF,"Decis\xf5es de extin\xe7\xe3o sem m\xe9rito e decis\xf5es do relator nos tribunais n\xe3o esperam a fila da senten\xe7a ou do ac\xf3rd\xe3o.")
A.d2a=new D.bd("o julgamento de embargos de declara\xe7\xe3o",A.eK,A.bF,"Embargos que pedem esclarecimento de obscuridade, contradi\xe7\xe3o ou omiss\xe3o s\xe3o julgados fora da ordem.")
A.d2z=new D.bd("o julgamento de agravo interno",A.eK,A.bF,"O recurso contra decis\xe3o do relator, julgado pelo colegiado, tamb\xe9m fica fora da fila.")
A.d2M=new D.bd("as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a",A.eK,A.at,"Prioridade que a lei d\xe1 a certas pessoas ou causas, e metas do CNJ, passam na frente da ordem comum.")
A.d3b=new D.bd("os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal",A.eK,A.bF,"Na vara ou \xf3rg\xe3o que tamb\xe9m julga crime, o processo criminal n\xe3o segue a fila civil do caput.")
A.d3m=new D.bd("a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada",A.eK,A.at,"Urg\xeancia fura a fila, mas precisa ser reconhecida em decis\xe3o com motivos escritos. Pressa alegada sem fundamento n\xe3o basta.")
A.d3h=new D.bd("respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais",A.c4,A.bF,"Entre os preferenciais tamb\xe9m h\xe1 fila: lista pr\xf3pria, respeitando a cronologia das conclus\xf5es de cada um.")
A.d3r=new D.bd("o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o",A.c4,A.at,"Pedido de pressa n\xe3o compra lugar. Depois de entrar na lista, a posi\xe7\xe3o fica protegida.")
A.d3t=new D.bd("exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia",A.eK,A.bF,"S\xf3 sai da fila o processo que precisa voltar a produzir prova ou cumprir dilig\xeancia antes de decidir.")
A.d3l=new D.bd("o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista",A.lG,A.at,"Depois da dilig\xeancia ou da instru\xe7\xe3o reaberta, o processo volta exatamente ao lugar que ocupava. N\xe3o vai para o fim.")
A.d4w=new D.bd("Ocupar\xe1 o primeiro lugar na lista",A.lG,A.at,"Primeiro lugar \xe9 o pr\xeamio de quem j\xe1 esperou e teve a decis\xe3o anulada, ou volta para reexame na hip\xf3tese do art. 1.040, inciso II.")
A.d4v=new D.bd("tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o",A.cj,A.bF,"Senten\xe7a ou ac\xf3rd\xe3o anulado volta ao primeiro lugar, a menos que precise de dilig\xeancia ou de completar a prova antes.")
A.d2v=new D.bd("se enquadrar na hip\xf3tese do art. 1.040, inciso II",A.cj,A.bF,"\xc9 o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo. Tamb\xe9m ocupa o primeiro lugar.")
A.c0v=w([A.d2d,A.d3P,A.d4i,A.d3S,A.d2A,A.d1E,A.d4s,A.d2K,A.d2a,A.d2z,A.d2M,A.d3b,A.d3m,A.d3h,A.d3r,A.d3t,A.d3l,A.d4w,A.d4v,A.d2v],x.n)
A.d1I=new D.bd("A jurisdi\xe7\xe3o civil ser\xe1 regida",A.c4,A.at,"A regra de condu\xe7\xe3o do processo civil julgado no Brasil \xe9 a brasileira.")
A.d4A=new D.bd("pelas normas processuais brasileiras",A.cs,A.at,"Cita\xe7\xe3o, prazos, provas e recursos seguem o CPC e as leis processuais do Brasil.")
A.d3A=new D.bd("ressalvadas as disposi\xe7\xf5es espec\xedficas",A.eK,A.at,"A exce\xe7\xe3o \xe9 estreita: s\xf3 a disposi\xe7\xe3o espec\xedfica, sobre aquele ponto do processo.")
A.d2e=new D.bd("previstas em tratados, conven\xe7\xf5es ou acordos internacionais",A.cj,A.bF,"A disposi\xe7\xe3o precisa estar em compromisso internacional, n\xe3o em contrato ou costume estrangeiro.")
A.d39=new D.bd("de que o Brasil seja parte",A.cj,A.at,"Sem o Brasil ser parte do tratado, a exce\xe7\xe3o n\xe3o existe e vale a regra brasileira inteira.")
A.cnZ=w([A.d1I,A.d4A,A.d3A,A.d2e,A.d39],x.n)
A.d1M=new D.bd("A norma processual n\xe3o retroagir\xe1",A.c4,A.at,"A regra nova n\xe3o volta no tempo para desfazer ato j\xe1 praticado e v\xe1lido.")
A.d3v=new D.bd("ser\xe1 aplic\xe1vel imediatamente aos processos em curso",A.c4,A.at,"Processo em curso n\xe3o congela: os atos seguintes j\xe1 seguem a norma nova.")
A.d3M=new D.bd("respeitados os atos processuais praticados",A.cj,A.at,"Cita\xe7\xe3o, audi\xeancia e prova feitos sob a lei antiga continuam valendo.")
A.d1C=new D.bd("as situa\xe7\xf5es jur\xeddicas consolidadas",A.cs,A.bF,"Posi\xe7\xe3o j\xe1 fechada, como prazo encerrado, fica protegida contra a mudan\xe7a.")
A.d1w=new D.bd("sob a vig\xeancia da norma revogada",A.eo,A.bF,"O respeito vale para o que se consolidou enquanto a norma antiga vigorava.")
A.c0p=w([A.d1M,A.d3v,A.d3M,A.d1C,A.d1w],x.n)
A.d3X=new D.bd("Na aus\xeancia de normas",A.cj,A.at,"A porta de entrada do CPC \xe9 o sil\xeancio da lei pr\xf3pria sobre aquele ponto.")
A.d1K=new D.bd("que regulem processos eleitorais, trabalhistas ou administrativos",A.eo,A.at,"S\xe3o os tr\xeas territ\xf3rios que podem receber a ajuda do CPC.")
A.d2w=new D.bd("as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas",A.c4,A.bF,"\xc9 o CPC que empresta a regra que falta no processo especial.")
A.d2O=new D.bd("supletiva e subsidiariamente",A.cs,A.at,"Supletiva completa o que falta, subsidi\xe1ria ajuda a interpretar o que existe.")
A.cl_=w([A.d3X,A.d1K,A.d2w,A.d2O],x.n)
A.d1Q=new D.bd("A jurisdi\xe7\xe3o civil \xe9 exercida",A.c4,A.at,"Jurisdi\xe7\xe3o \xe9 o poder de julgar a briga civil e mandar cumprir a decis\xe3o.")
A.d3Q=new D.bd("pelos ju\xedzes e pelos tribunais",A.cs,A.at,"Ju\xedzes em primeiro grau e tribunais nos recursos e causas pr\xf3prias.")
A.d4k=new D.bd("em todo o territ\xf3rio nacional",A.eo,A.at,"O poder de julgar cobre o pa\xeds inteiro, sem buraco de jurisdi\xe7\xe3o.")
A.d2E=new D.bd("conforme as disposi\xe7\xf5es deste C\xf3digo",A.cj,A.bF,"O exerc\xedcio segue compet\xeancia, procedimento e limites do CPC, n\xe3o vontade solta.")
A.c0k=w([A.d1Q,A.d3Q,A.d4k,A.d2E],x.n)
A.d45=new D.bd("Para postular em ju\xedzo",A.c4,A.at,"Postular \xe9 pedir ao juiz. A porta do processo tem dois requisitos escritos no artigo.")
A.d2H=new D.bd("\xe9 necess\xe1rio ter interesse",A.cs,A.at,"Interesse \xe9 necessidade e utilidade da decis\xe3o para proteger o direito.")
A.d24=new D.bd("e legitimidade",A.cs,A.at,"Legitimidade \xe9 ser a pessoa certa para pedir, titular do direito ou autorizado pela lei.")
A.cI1=w([A.d45,A.d2H,A.d24],x.n)
A.d3o=new D.bd("Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio",A.c4,A.at,"A regra protege o dono do direito: s\xf3 ele pleiteia, em nome pr\xf3prio.")
A.d31=new D.bd("salvo quando autorizado pelo ordenamento jur\xeddico",A.eK,A.at,"A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, e a autoriza\xe7\xe3o vem da lei, n\xe3o da amizade.")
A.d2h=new D.bd("Havendo substitui\xe7\xe3o processual",A.cj,A.at,"Substituto defende em nome pr\xf3prio o direito do substitu\xeddo, com autoriza\xe7\xe3o legal.")
A.d2b=new D.bd("o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial",A.eo,A.bF,"O dono do direito pode entrar ao lado do substituto e acompanhar a defesa.")
A.cNx=w([A.d3o,A.d31,A.d2h,A.d2b],x.n)
A.d3c=new D.bd("O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o",A.c4,A.at,"Pedir s\xf3 a declara\xe7\xe3o j\xe1 \xe9 interesse suficiente, sem dinheiro junto.")
A.d38=new D.bd("da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica",A.cs,A.at,"O juiz declara se a rela\xe7\xe3o existe, n\xe3o existe ou como ela \xe9.")
A.d2Q=new D.bd("da autenticidade ou da falsidade de documento",A.cs,A.at,"Documento verdadeiro ou falso tamb\xe9m \xe9 declarado pelo juiz.")
A.cax=w([A.d3c,A.d38,A.d2Q],x.n)
A.d4x=new D.bd("\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria",A.c4,A.at,"A a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o est\xe1 aberta, sem condena\xe7\xe3o obrigat\xf3ria.")
A.d3C=new D.bd("ainda que tenha ocorrido a viola\xe7\xe3o do direito",A.eo,A.at,"O dano j\xe1 acontecido n\xe3o fecha a porta da declara\xe7\xe3o.")
A.cP1=w([A.d4x,A.d3C],x.n)
A.d2F=new D.bd("Compete \xe0 autoridade judici\xe1ria brasileira",A.c4,A.at,"\xc9 o juiz brasileiro quem processa e julga quando existe uma das liga\xe7\xf5es do artigo.")
A.d2Y=new D.bd("o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil",A.cj,A.at,"Nacionalidade n\xe3o importa: r\xe9u domiciliado no Brasil responde aqui.")
A.d3H=new D.bd("no Brasil tiver de ser cumprida a obriga\xe7\xe3o",A.cj,A.at,"Entrega, pagamento ou servi\xe7o a cumprir no Brasil traz a causa para c\xe1.")
A.d3G=new D.bd("o fundamento seja fato ocorrido ou ato praticado no Brasil",A.cj,A.at,"Fato ou ato acontecido no Brasil fundamenta a a\xe7\xe3o perante o juiz brasileiro.")
A.d3e=new D.bd("considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira",A.c4,A.bF,"Empresa estrangeira instalada aqui \xe9 tratada como domiciliada no Brasil.")
A.d4j=new D.bd("ag\xeancia, filial ou sucursal",A.cs,A.bF,"S\xe3o as formas de instala\xe7\xe3o da empresa estrangeira que contam como domic\xedlio aqui.")
A.c5P=w([A.d2F,A.d2Y,A.d3H,A.d3G,A.d3e,A.d4j],x.n)
A.d4e=new D.bd("Compete, ainda, \xe0 autoridade judici\xe1ria brasileira",A.c4,A.at,"O ainda mostra que s\xe3o portas a mais, somadas \xe0s do art. 21.")
A.d1u=new D.bd("de alimentos",A.cs,A.at,"A\xe7\xf5es de alimentos t\xeam portas pr\xf3prias de compet\xeancia brasileira.")
A.d2k=new D.bd("o credor tiver domic\xedlio ou resid\xeancia no Brasil",A.cj,A.at,"Quem deve receber os alimentos morando aqui pode pedir aqui.")
A.d29=new D.bd("o r\xe9u mantiver v\xednculos no Brasil",A.cj,A.bF,"Bens, renda ou benef\xedcios econ\xf4micos do r\xe9u no Brasil abrem a porta.")
A.d1B=new D.bd("decorrentes de rela\xe7\xf5es de consumo",A.cs,A.at,"Compra e servi\xe7o de consumo entram na compet\xeancia brasileira pela condi\xe7\xe3o seguinte.")
A.d4b=new D.bd("o consumidor tiver domic\xedlio ou resid\xeancia no Brasil",A.cj,A.at,"Consumidor morando aqui processa aqui, mesmo contra fornecedor de fora.")
A.d2W=new D.bd("expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional",A.cj,A.bF,"Partes que aceitam o juiz brasileiro, por escrito ou pelo comportamento, respondem aqui.")
A.cEz=w([A.d4e,A.d1u,A.d2k,A.d29,A.d1B,A.d4b,A.d2W],x.n)
A.d1A=new D.bd("Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra",A.c4,A.at,"Compet\xeancia exclusiva: nenhum juiz estrangeiro decide no lugar do brasileiro.")
A.d2j=new D.bd("a\xe7\xf5es relativas a im\xf3veis situados no Brasil",A.cs,A.at,"Im\xf3vel situado aqui \xe9 discutido perante a autoridade brasileira.")
A.d2q=new D.bd("em mat\xe9ria de sucess\xe3o heredit\xe1ria",A.cs,A.bF,"Heran\xe7a com bens no Brasil entra na compet\xeancia exclusiva.")
A.d4f=new D.bd("invent\xe1rio e \xe0 partilha de bens situados no Brasil",A.c4,A.at,"Levantar e dividir os bens daqui \xe9 tarefa do juiz brasileiro.")
A.d4h=new D.bd("em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel",A.cj,A.bF,"O fim do casamento ou da uni\xe3o atrai a partilha dos bens daqui.")
A.d3Y=new D.bd("ainda que o titular seja de nacionalidade estrangeira",A.eo,A.bF,"Titular estrangeiro ou morando fora n\xe3o tira a partilha daqui.")
A.czZ=w([A.d1A,A.d2j,A.d2q,A.d4f,A.d4h,A.d3Y],x.n)
A.d49=new D.bd("A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia",A.c4,A.at,"Processo l\xe1 fora n\xe3o trava a mesma causa no Brasil por litispend\xeancia.")
A.d3W=new D.bd("n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa",A.c4,A.at,"O juiz brasileiro pode conhecer da mesma causa e das conexas.")
A.d1R=new D.bd("ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais",A.eK,A.at,"Tratado ou acordo em vigor no Brasil pode trazer regra diferente.")
A.d1y=new D.bd("A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira",A.eo,A.bF,"Causa andando aqui n\xe3o impede homologar a senten\xe7a de fora exigida para efeitos no Brasil.")
A.ci3=w([A.d49,A.d3W,A.d1R,A.d1y],x.n)
A.d2G=new D.bd("N\xe3o compete \xe0 autoridade judici\xe1ria brasileira",A.c4,A.at,"Com a cl\xe1usula v\xe1lida e arguida, o juiz brasileiro n\xe3o processa nem julga a a\xe7\xe3o.")
A.d3L=new D.bd("cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro",A.cs,A.at,"As partes escolheram s\xf3 o foro de outro pa\xeds para as brigas do contrato.")
A.d2U=new D.bd("em contrato internacional",A.cj,A.at,"A regra \xe9 para contrato que atravessa fronteiras.")
A.d1t=new D.bd("arguida pelo r\xe9u na contesta\xe7\xe3o",A.cj,A.at,"O r\xe9u precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.")
A.d4o=new D.bd("N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva",A.eK,A.at,"Im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.")
A.cjM=w([A.d2G,A.d3L,A.d2U,A.d1t,A.d4o],x.n)
A.d4r=new D.bd("coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado",A.c4,A.at,"O tratado de que o Brasil faz parte \xe9 a base que rege a coopera\xe7\xe3o.")
A.d2N=new D.bd("respeito \xe0s garantias do devido processo legal",A.cs,A.at,"Cooperar n\xe3o pode atropelar as garantias do processo.")
A.d1U=new D.bd("igualdade de tratamento entre nacionais e estrangeiros",A.cs,A.at,"Nacionais e estrangeiros, residentes ou n\xe3o, t\xeam o mesmo acesso \xe0 justi\xe7a.")
A.d4p=new D.bd("assist\xeancia judici\xe1ria aos necessitados",A.eo,A.bF,"Quem n\xe3o pode pagar n\xe3o fica sem assist\xeancia na coopera\xe7\xe3o.")
A.d2t=new D.bd("publicidade processual",A.c4,A.bF,"A regra \xe9 publicidade, com exce\xe7\xe3o do sigilo previsto em lei.")
A.d2i=new D.bd("exist\xeancia de autoridade central",A.cs,A.at,"Existe canal oficial para recep\xe7\xe3o e transmiss\xe3o dos pedidos.")
A.d3V=new D.bd("poder\xe1 realizar-se com base em reciprocidade",A.cj,A.bF,"Sem tratado, a coopera\xe7\xe3o pode se apoiar em reciprocidade diplom\xe1tica.")
A.d1D=new D.bd("Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central",A.c4,A.bF,"Sem designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a assume a autoridade central.")
A.cwJ=w([A.d4r,A.d2N,A.d1U,A.d4p,A.d2t,A.d2i,A.d3V,A.d1D],x.n)
A.d33=new D.bd("cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial",A.c4,A.at,"Comunicar oficialmente a pessoa \xe9 o primeiro objeto da coopera\xe7\xe3o.")
A.d35=new D.bd("colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es",A.c4,A.at,"Ouvir testemunha, juntar documento e buscar informa\xe7\xe3o entram na coopera\xe7\xe3o.")
A.d1x=new D.bd("homologa\xe7\xe3o e cumprimento de decis\xe3o",A.cs,A.at,"Decis\xe3o estrangeira pode ser homologada e cumprida com a coopera\xe7\xe3o.")
A.d3x=new D.bd("concess\xe3o de medida judicial de urg\xeancia",A.cs,A.at,"Prote\xe7\xe3o urgente tamb\xe9m \xe9 objeto da coopera\xe7\xe3o internacional.")
A.d2J=new D.bd("assist\xeancia jur\xeddica internacional",A.eo,A.bF,"Apoio jur\xeddico entre pa\xedses faz parte do objeto.")
A.d34=new D.bd("qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira",A.eo,A.at,"A lista fecha com outra medida cab\xedvel, nunca proibida pela lei brasileira.")
A.cgQ=w([A.d33,A.d35,A.d1x,A.d3x,A.d2J,A.d34],x.n)
A.d27=new D.bd("Cabe aux\xedlio direto",A.c4,A.at,"Sem decis\xe3o estrangeira a delibar, a via \xe9 o aux\xedlio direto.")
A.d2I=new D.bd("quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira",A.cj,A.at,"O pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.")
A.d4c=new D.bd("a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil",A.cs,A.at,"Deliba\xe7\xe3o \xe9 o exame da decis\xe3o estrangeira para valer aqui.")
A.d1Y=new D.bd("ju\xedzo de deliba\xe7\xe3o",A.cs,A.bF,"Se houvesse decis\xe3o a delibar, o caminho seria homologa\xe7\xe3o, n\xe3o aux\xedlio direto.")
A.c6I=w([A.d27,A.d2I,A.d4c,A.d1Y],x.n)
A.cUl=new B.dD([1,A.c91,2,A.cEH,3,A.cs_,4,A.chY,5,A.c53,6,A.cHP,7,A.cnr,8,A.cl4,9,A.c_P,10,A.c9M,11,A.cCt,12,A.c0v,13,A.cnZ,14,A.c0p,15,A.cl_,16,A.c0k,17,A.cI1,18,A.cNx,19,A.cax,20,A.cP1,21,A.c5P,22,A.cEz,23,A.czZ,24,A.ci3,25,A.cjM,26,A.cwJ,27,A.cgQ,28,A.c6I],x.Q)
A.d9Y={cflor:0,cflor_codigo_florestal:1,cflorestal:2,emus:3,emus_estatuto_museus:4,emig:5,emig_estatuto_migracao:6,"estatuto-migracao":7,lmp:8,lmp_maria_penha:9,"lei-maria-penha":10,ld:11,ld_lei_drogas:12,"lei-drogas":13,loc:14,loc_organizacao_criminosa:15,"lei-organizacoes-criminosas":16,lia:17,lia_improbidade_administrativa:18,"lei-improbidade":19,nll:20,nll_licitacoes:21,"lei-licitacoes":22,lms:23,lms_mandado_seguranca:24,"lei-mandado-seguranca":25,lacp:26,lacp_acao_civil_publica:27,"lei-acao-civil-publica":28,lje:29,lje_juizados_especiais:30,"lei-juizados-especiais":31,lgpd:32,lgpd_protecao_dados:33,"lei-lgpd":34,mci:35,mci_marco_civil_internet:36,"lei-marco-civil":37,lf:38,lf_falencias:39,"lei-falencia":40,la:41,la_arbitragem:42,"lei-arbitragem":43,li:44,li_inquilinato:45,"lei-inquilinato":46,lrp:47,lrp_registros_publicos:48,"lei-registros-publicos":49,loman:50,loman_lei_organica_magistratura:51,"lc-loman":52,lat:53,lat_antiterrorismo:54,"lei-antiterrorismo":55,lindb:56,lindb_introducao_normas:57,"lei-lindb":58,ltort:59,ltort_tortura:60,"lei-tortura":61,lrac:62,lrac_racismo:63,llav:64,llav_lavagem_dinheiro:65,"lei-lavagem-dinheiro":66,lrf:67,lrf_responsabilidade_fiscal:68,"lei-lrf":69,lai:70,lai_acesso_informacao:71,"lei-acesso-informacao":72,lap:73,lap_acao_popular:74,"lei-acao-popular":75,lcp:76,lcp_contravencoes_penais:77,"lei-contravencoes":78,lomp:79,lomp_organica_mp:80,lsa:81,lsa_sociedades_acoes:82,"lei-sa":83,lcsf:84,lcsf_crimes_sistema_financeiro:85,"lei-crimes-financeiro":86,lppp:87,lppp_parcerias_publico_privadas:88,"lei-ppp":89,lhd:90,lhd_habeas_data:91,"lei-habeas-data":92,lalp:93,lalp_alienacao_parental:94,lalim:95,lalim_alimentos:96,lcade:97,lcade_antitruste:98,lci:99,lci_crimes_informaticos:100,lotcu:101,lotcu_organica_tcu:102,lbps:103,lbps_beneficios_previdencia:104,"lei-beneficios":105,lcss:106,lcss_custeio_seguridade:107,"lei-custeio":108,loas:109,loas_assistencia_social:110,"lei-mediacao":111,"lei-prisao-temporaria":112,"lei-pacote-anticrime":113,ca:114,cbt:115,cpi:116,cba:117,cba_codigo_brasileiro_aeronautica:118,lep:119,lep_execucao_penal:120,laa:121,laa_abuso_autoridade:122,lit:123,lit_interceptacao_telefonica:124,lch:125,lch_crimes_hediondos:126,lca:127,lca_crimes_ambientais:128,lpaf:129,lpaf_processo_administrativo:130,ldb:131,ldb_diretrizes_educacao:132,lda:133,lda_direitos_autorais:134,lace:135,lace_anticorrupcao:136,lcon:137,lcon_concessoes:138,lmi:139,lmi_mandado_injuncao:140,lpp:141,lpp_partidos_politicos:142,lele:143,lele_eleicoes:144,lfl:145,lfl_ficha_limpa:146,lsus:147,lsus_sistema_unico_saude:148,lle:149,lle_liberdade_economica:150,lmls:151,lmls_marco_legal_startups:152,"lei-crimes-tributario":153,"lei-execucao-fiscal":154}
A.cUm=new B.a1(A.d9Y,["cflorestal","cflorestal","cflorestal","emus","emus","estatuto-migracao","estatuto-migracao","estatuto-migracao","lei-maria-penha","lei-maria-penha","lei-maria-penha","lei-drogas","lei-drogas","lei-drogas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-organizacoes-criminosas","lei-improbidade","lei-improbidade","lei-improbidade","lei-licitacoes","lei-licitacoes","lei-licitacoes","lei-mandado-seguranca","lei-mandado-seguranca","lei-mandado-seguranca","lei-acao-civil-publica","lei-acao-civil-publica","lei-acao-civil-publica","lei-juizados-especiais","lei-juizados-especiais","lei-juizados-especiais","lei-lgpd","lei-lgpd","lei-lgpd","lei-marco-civil","lei-marco-civil","lei-marco-civil","lei-falencia","lei-falencia","lei-falencia","lei-arbitragem","lei-arbitragem","lei-arbitragem","lei-inquilinato","lei-inquilinato","lei-inquilinato","lei-registros-publicos","lei-registros-publicos","lei-registros-publicos","lc-loman","lc-loman","lc-loman","lei-antiterrorismo","lei-antiterrorismo","lei-antiterrorismo","lei-lindb","lei-lindb","lei-lindb","lei-tortura","lei-tortura","lei-tortura","lrac","lrac","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lavagem-dinheiro","lei-lrf","lei-lrf","lei-lrf","lei-acesso-informacao","lei-acesso-informacao","lei-acesso-informacao","lei-acao-popular","lei-acao-popular","lei-acao-popular","lei-contravencoes","lei-contravencoes","lei-contravencoes","lomp","lomp","lei-sa","lei-sa","lei-sa","lei-crimes-financeiro","lei-crimes-financeiro","lei-crimes-financeiro","lei-ppp","lei-ppp","lei-ppp","lei-habeas-data","lei-habeas-data","lei-habeas-data","lalp","lalp","lalim","lalim","lcade","lcade","lci","lci","lotcu","lotcu","lei-beneficios","lei-beneficios","lei-beneficios","lei-custeio","lei-custeio","lei-custeio","loas","loas","lei-mediacao","lei-prisao-temporaria","lei-pacote-anticrime","ca","cbt","cpi","cba","cba","lei-lep","lei-lep","lei-abuso-autoridade","lei-abuso-autoridade","lei-interceptacao-telefonica","lei-interceptacao-telefonica","lei-crimes-hediondos","lei-crimes-hediondos","lei-crimes-ambientais","lei-crimes-ambientais","lei-processo-administrativo","lei-processo-administrativo","ldb","ldb","lda","lda","lei-anticorrupcao","lei-anticorrupcao","lei-concessoes","lei-concessoes","lmi","lmi","lei-partidos","lei-partidos","lei-eleicoes","lei-eleicoes","lei-ficha-limpa","lei-ficha-limpa","lsus","lsus","lle","lle","lmls","lmls","lei-crimes-tributario","lei-execucao-fiscal"],x.l)
A.d8c={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xb0":25}
A.cUy=new B.a1(A.d8c,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","",""],x.l)
A.d8q={cp:0,cp_codigo_penal:1,"codigo-penal":2,cpp:3,cpp_codigo_processo_penal:4,"codigo-processo-penal":5,cc:6,cc_codigo_civil:7,"codigo-civil":8,cpc:9,cpc_codigo_processo_civil:10,"codigo-processo-civil":11,clt:12,clt_consolidacao_leis_trabalho:13,ctb:14,ctb_codigo_transito_brasileiro:15,cdc:16,cdc_codigo_defesa_consumidor:17,"codigo-defesa-consumidor":18,ce:19,ce_codigo_eleitoral:20,"codigo-eleitoral":21,cpm:22,cpm_codigo_penal_militar:23,"codigo-penal-militar":24,cppm:25,cppm_codigo_processo_penal_militar:26,"codigo-processo-penal-militar":27,ctn:28,ctn_codigo_tributario_nacional:29,"codigo-tributario-nacional":30}
A.cVs=new B.a1(A.d8q,["cp","cp","cp","cpp","cpp","cpp","cc","cc","cc","cpc","cpc","cpc","clt","clt","ctb","ctb","cdc","cdc","cdc","ce","ce","ce","cpm","cpm","cpm","cppm","cppm","cppm","ctn","ctn","ctn"],x.l)
A.d6q={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xf3":12,"\xf2":13,"\xf4":14,"\xf5":15,"\xf6":16,"\xfa":17,"\xf9":18,"\xfb":19,"\xe7":20,"\xf1":21}
A.cW_=new B.a1(A.d6q,["a","a","a","a","a","e","e","e","e","i","i","i","o","o","o","o","o","u","u","u","c","n"],x.l)
A.d6B={amarelo:0,verde:1,azul:2,rosa:3,laranja:4,busca:5,"busca-atual":6}
A.aVK=new B.E(0.30196078431372547,0.5254901960784314,0.9372549019607843,0.6745098039215687,C.p)
A.aU5=new B.E(0.30196078431372547,0.5764705882352941,0.7725490196078432,0.9921568627450981,C.p)
A.aTS=new B.E(0.30196078431372547,0.9764705882352941,0.6588235294117647,0.8313725490196079,C.p)
A.aTf=new B.E(0.30196078431372547,0.9921568627450981,0.7294117647058823,0.4549019607843137,C.p)
A.aSJ=new B.E(0.4,0.2196078431372549,0.7411764705882353,0.9725490196078431,C.p)
A.aWx=new B.E(0.8,0.9607843137254902,0.6196078431372549,0.043137254901960784,C.p)
A.mp=new B.a1(A.d6B,[A.Lj,A.aVK,A.aU5,A.aTS,A.aTf,A.aSJ,A.aWx],B.J("a1<c,E>"))
A.d81={"\xe1":0,"\xe0":1,"\xe2":2,"\xe3":3,"\xe4":4,"\xe9":5,"\xe8":6,"\xea":7,"\xeb":8,"\xed":9,"\xec":10,"\xee":11,"\xef":12,"\xf3":13,"\xf2":14,"\xf4":15,"\xf5":16,"\xf6":17,"\xfa":18,"\xf9":19,"\xfb":20,"\xfc":21,"\xe7":22,"\xf1":23,"\xba":24,"\xaa":25}
A.cYt=new B.a1(A.d81,["a","a","a","a","a","e","e","e","e","i","i","i","i","o","o","o","o","o","u","u","u","u","c","n","o","a"],x.l)
A.baH=new D.I_("Lei anterior + conduta definida = crime\nLei anterior + pena prevista = pena","Se falta uma das duas, a conta n\xe3o fecha e n\xe3o h\xe1 puni\xe7\xe3o. As duas travas precisam estar de p\xe9 ao mesmo tempo.",T.a5I)
A.baI=new D.I_("Crime apagado = puni\xe7\xe3o encerrada\nLei nova melhor + fato anterior = regra melhor","Se a lei nova ajuda, ela alcan\xe7a o fato anterior. Senten\xe7a final n\xe3o bloqueia quem \xe9 favorecido.",T.aeD)
A.baG=new D.I_("Lei tempor\xe1ria ou excepcional + fato na vig\xeancia = lei se aplica\nFato depois do fim = lei n\xe3o alcan\xe7a","A lei tempor\xe1ria ou excepcional continua valendo para o fato praticado enquanto ela existia, mesmo com julgamento depois do fim.",T.acJ)
A.baJ=new D.I_("A\xe7\xe3o ou omiss\xe3o = tempo do crime\nResultado depois \u2260 tempo do crime","Quem decide o tempo do crime \xe9 a conduta. O efeito pode vir depois, sem trocar o dia que a lei considera.",T.aeW)
A.baK=new D.I_("Territ\xf3rio nacional + crime = lei brasileira\nExtens\xe3o brasileira + crime = lei brasileira\nEstrangeiro privado aqui + crime = lei brasileira","S\xe3o tr\xeas portas de entrada para a lei brasileira. Basta uma delas estar aberta para este artigo chamar a lei brasileira.",T.a5g)
A.al9=new B.dD([1,A.baH,2,A.baI,3,A.baG,4,A.baJ,5,A.baK],B.J("dD<p,I_>"))
A.d2r=new D.bd("N\xe3o h\xe1 crime",A.c4,A.at,"Sem lei anterior definindo a conduta, ela n\xe3o vira crime. \xc9 a primeira trava do artigo.")
A.d21=new D.bd("lei anterior",A.cs,A.at,"A lei precisa existir antes do fato. Anterior \xe9 a palavra que d\xe1 nome ao princ\xedpio da anterioridade.")
A.d2Z=new D.bd("que o defina",A.cj,A.bF,"N\xe3o basta existir uma lei qualquer. Ela precisa definir aquela conduta como crime.")
A.d3B=new D.bd("N\xe3o h\xe1 pena",A.c4,A.at,"A segunda trava protege a pena: ningu\xe9m recebe pena que n\xe3o estava prevista antes.")
A.d4t=new D.bd("pr\xe9via comina\xe7\xe3o legal",A.cs,A.at,"Comina\xe7\xe3o \xe9 a previs\xe3o da pena na lei. Pr\xe9via quer dizer antes do fato, nunca criada depois para punir.")
A.c5C=w([A.d2r,A.d21,A.d2Z,A.d3B,A.d4t],x.n)
A.d22=new D.bd("Ningu\xe9m pode ser punido",A.c4,A.at,"A regra abre proibindo a puni\xe7\xe3o quando a lei nova descriminaliza o fato.")
A.d30=new D.bd("lei posterior",A.cs,A.at,"Posterior \xe9 a lei que vem depois do fato. Aqui ela s\xf3 entra para beneficiar, nunca para prejudicar.")
A.d3E=new D.bd("deixa de considerar crime",A.cj,A.at,"\xc9 a descriminaliza\xe7\xe3o: o fato continua tendo acontecido, mas a lei nova tira dele o car\xe1ter de crime.")
A.d3O=new D.bd("cessando",A.lG,A.bF,"Cessando quer dizer parando. A execu\xe7\xe3o da pena n\xe3o continua depois da descriminaliza\xe7\xe3o.")
A.d36=new D.bd("execu\xe7\xe3o e os efeitos penais da senten\xe7a condenat\xf3ria",A.lG,A.at,"N\xe3o para s\xf3 a pena em curso. Os efeitos penais da condena\xe7\xe3o tamb\xe9m cessam.")
A.d3T=new D.bd("de qualquer modo favorecer o agente",A.cj,A.at,"\xc9 a lei penal mais ben\xe9fica. Se a lei posterior favorece a pessoa, ela volta para alcan\xe7ar o fato anterior.")
A.d4B=new D.bd("aplica-se aos fatos anteriores",A.c4,A.at,"Esta \xe9 a retroatividade ben\xe9fica: a lei nova anda para tr\xe1s no tempo porque ajuda o agente.")
A.d32=new D.bd("ainda que decididos por senten\xe7a condenat\xf3ria transitada em julgado",A.eo,A.at,"Mesmo com o processo encerrado e a senten\xe7a definitiva, a lei mais ben\xe9fica ainda alcan\xe7a a pessoa.")
A.c34=w([A.d22,A.d30,A.d3E,A.d3O,A.d36,A.d3T,A.d4B,A.d32],x.n)
A.d2f=new D.bd("lei excepcional ou tempor\xe1ria",A.cs,A.at,"Lei tempor\xe1ria tem prazo marcado. Lei excepcional nasce para uma situa\xe7\xe3o anormal e vale enquanto ela durar.")
A.d47=new D.bd("embora decorrido o per\xedodo de sua dura\xe7\xe3o",A.cj,A.bF,"O prazo acabou, mas isso n\xe3o apaga o crime praticado enquanto a lei tempor\xe1ria estava valendo.")
A.d2X=new D.bd("cessadas as circunst\xe2ncias que a determinaram",A.cj,A.bF,"A situa\xe7\xe3o excepcional terminou, mas a lei dela continua alcan\xe7ando o fato daquele per\xedodo.")
A.d3n=new D.bd("aplica-se ao fato praticado durante sua vig\xeancia",A.c4,A.at,"\xc9 a ultratividade: a lei continua produzindo efeito depois de sair de cena, s\xf3 para o fato do tempo dela.")
A.d2s=new D.bd("durante sua vig\xeancia",A.eo,A.at,"O limite da ultratividade est\xe1 aqui. Fato fora do per\xedodo de vig\xeancia n\xe3o entra nesta regra.")
A.cbq=w([A.d2f,A.d47,A.d2X,A.d3n,A.d2s],x.n)
A.d2V=new D.bd("Considera-se praticado o crime",A.c4,A.at,"O artigo n\xe3o pergunta quando o dano apareceu. Ele manda considerar o crime praticado num momento certo.")
A.d4y=new D.bd("momento da a\xe7\xe3o ou omiss\xe3o",A.cs,A.at,"\xc9 a teoria da atividade: vale quando a pessoa agiu ou deixou de agir, e \xe9 essa data que escolhe a lei do tempo do crime.")
A.d4a=new D.bd("ainda que outro seja o momento do resultado",A.eK,A.at,"Resultado depois n\xe3o muda o tempo do crime. A banca troca a\xe7\xe3o por resultado para confundir, e este trecho fecha essa troca.")
A.cCx=w([A.d2V,A.d4y,A.d4a],x.n)
A.d2n=new D.bd("Aplica-se a lei brasileira",A.c4,A.at,"\xc9 a territorialidade: crime no Brasil, em regra, responde pela lei brasileira.")
A.d1G=new D.bd("sem preju\xedzo de conven\xe7\xf5es, tratados e regras de direito internacional",A.eK,A.bF,"A regra brasileira n\xe3o apaga compromisso internacional. Tratado e regra de direito internacional continuam valendo ao lado dela.")
A.d48=new D.bd("crime cometido no territ\xf3rio nacional",A.cj,A.at,"A condi\xe7\xe3o do caput \xe9 o lugar: o crime foi cometido dentro do territ\xf3rio nacional.")
A.d3q=new D.bd("extens\xe3o do territ\xf3rio nacional",A.cs,A.at,"O par\xe1grafo primeiro finge, para o Direito Penal, que certos navios e aeronaves s\xe3o peda\xe7o do Brasil.")
A.d2g=new D.bd("embarca\xe7\xf5es e aeronaves brasileiras, de natureza p\xfablica ou a servi\xe7o do governo brasileiro",A.cj,A.bF,"Navio ou aeronave brasileira p\xfablica, ou trabalhando para o governo brasileiro, entra na extens\xe3o sem depender do lugar.")
A.d2T=new D.bd("onde quer que se encontrem",A.eo,A.at,"Este \xe9 o alcance mais largo do artigo: estando a servi\xe7o p\xfablico brasileiro, o lugar do mundo n\xe3o tira a lei brasileira.")
A.d3U=new D.bd("mercantes ou de propriedade privada",A.cj,A.bF,"Sendo brasileira particular, a extens\xe3o fica mais curta e depende de onde a aeronave ou a embarca\xe7\xe3o est\xe1.")
A.d3Z=new D.bd("espa\xe7o a\xe9reo correspondente ou em alto-mar",A.cj,A.at,"A leitura \xe9 respectivamente: aeronave no espa\xe7o a\xe9reo correspondente e embarca\xe7\xe3o em alto-mar.")
A.d44=new D.bd("tamb\xe9m aplic\xe1vel a lei brasileira",A.c4,A.bF,"O par\xe1grafo segundo amplia de novo: at\xe9 navio e aeronave estrangeiros particulares podem cair na lei brasileira.")
A.d1H=new D.bd("aeronaves ou embarca\xe7\xf5es estrangeiras de propriedade privada",A.cj,A.at,"Aqui o bem \xe9 estrangeiro e particular. O que traz a lei brasileira \xe9 ele estar dentro do espa\xe7o do Brasil.")
A.d1F=new D.bd("pouso no territ\xf3rio nacional ou em v\xf4o no espa\xe7o a\xe9reo correspondente",A.cj,A.bF,"Para a aeronave estrangeira particular, vale pousada no Brasil ou voando no espa\xe7o a\xe9reo brasileiro.")
A.d41=new D.bd("porto ou mar territorial do Brasil",A.cj,A.bF,"Para a embarca\xe7\xe3o estrangeira particular, vale porto brasileiro ou mar territorial do Brasil.")
A.c6b=w([A.d2n,A.d1G,A.d48,A.d3q,A.d2g,A.d2T,A.d3U,A.d3Z,A.d44,A.d1H,A.d1F,A.d41],x.n)
A.cYJ=new B.dD([1,A.c5C,2,A.c34,3,A.cbq,4,A.cCx,5,A.c6b],x.Q)
A.d7z={lei_slug:0,lei_nome:1,artigo_numero:2,titulo:3,ideia_central:4,complemento:5,explicacao:6,exemplo:7,pegadinhas:8,fonte:9}
A.Gs={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,destaques:6,fluxo:7,tabela:8,ramos:9}
A.c29=w(["Primeiro passo \xe9 da parte: quem se sente prejudicado entra com a a\xe7\xe3o e diz o que quer. Sem esse pedido, n\xe3o existe processo.","O juiz n\xe3o come\xe7a por conta pr\xf3pria: ele n\xe3o pode abrir uma cobran\xe7a, um div\xf3rcio ou uma indeniza\xe7\xe3o s\xf3 porque soube do problema.","Processo aberto, o juiz toca: ele manda citar a outra parte, organiza os prazos, marca audi\xeancia e decide, sem esperar a parte pedir cada etapa.","Impulso oficial n\xe3o \xe9 o juiz advogar: ele faz o processo andar, mas n\xe3o inventa pedido novo nem decide al\xe9m do que foi pedido.","Exce\xe7\xe3o s\xf3 com lei autorizando: em casos previstos em lei, o juiz pode agir de of\xedcio, por exemplo determinar as provas que faltam para decidir e extinguir o processo abandonado pela parte.","Se a parte abandona: quem come\xe7ou e some por mais de 30 dias, sem dar andamento, pode ver o processo extinto, depois de intimado pessoalmente."],x.s)
A.c9I=w(["Art. 2\xba. O processo come\xe7a por iniciativa da parte e se desenvolve por impulso oficial, salvo as exce\xe7\xf5es previstas em lei."],x.s)
A.c5E=w(["iniciativa da parte: o primeiro passo de quem entra com a a\xe7\xe3o e diz ao juiz o que quer.","impulso oficial: o juiz fazendo o processo j\xe1 aberto andar etapa por etapa, sem esperar pedido a cada movimento.","de of\xedcio: o juiz agindo por iniciativa pr\xf3pria, sem pedido da parte, s\xf3 quando a lei permite.","cita\xe7\xe3o: o chamado oficial para a outra parte saber do processo e se defender."],x.s)
A.csn=w(["iniciativa da parte","impulso oficial","exce\xe7\xe3o s\xf3 com lei"],x.s)
A.cjg=w(["A parte entra com a a\xe7\xe3o e diz o que quer","O juiz manda citar a outra parte","Audi\xeancia, provas e prazos andam por impulso oficial","O juiz decide dentro do que foi pedido"],x.s)
A.c_={titulo:0,colunas:1,linhas:2}
A.cNk=w(["Momento","Quem age"],x.s)
A.cBR=w(["Come\xe7o do processo","A parte, com o pedido"],x.s)
A.cvm=w(["Andamento das etapas","O juiz, por impulso oficial"],x.s)
A.cix=w(["Agir sem pedido","S\xf3 com lei autorizando"],x.s)
A.cdD=w([A.cBR,A.cvm,A.cix],x.E)
A.cZ0=new B.a1(A.c_,["Quem faz o qu\xea",A.cNk,A.cdD],x.M)
A.bL={titulo:0,itens:1,nota:2}
A.cxf=w(["A parte prejudicada entra com a a\xe7\xe3o.","Ela diz quem deve, o que aconteceu e o que quer."],x.s)
A.cXG=new B.a1(A.bL,["Quem come\xe7a",A.cxf,"Sem pedido, sem processo."],x.M)
A.czF=w(["O juiz manda citar e organiza as etapas.","Audi\xeancia, provas e decis\xe3o andam por impulso oficial."],x.s)
A.cX7=new B.a1(A.bL,["Quem toca",A.czF,"A parte n\xe3o precisa pedir cada movimento."],x.M)
A.cps=w(["S\xf3 quando a lei autoriza o juiz age de of\xedcio.","Exemplo: determinar prova que falta e extinguir processo abandonado."],x.s)
A.cX5=new B.a1(A.bL,["Exce\xe7\xe3o da lei",A.cps,"Exce\xe7\xe3o n\xe3o vira regra."],x.M)
A.cyX=w([A.cXG,A.cX7,A.cX5],x.J)
A.d00=new B.a1(A.Gs,["Entenda o art. 2: quem pede come\xe7a, o juiz toca o processo","O processo s\xf3 nasce quando a parte pede. Depois de nascer, quem faz ele andar \xe9 o juiz, por impulso oficial, salvo as exce\xe7\xf5es que a lei prev\xea.",A.c29,A.c9I,y.d,A.c5E,A.csn,A.cjg,A.cZ0,A.cyX],x.M)
A.Gu={titulo:0,texto:1,destaques:2,fluxo:3,tabela:4}
A.clW=w(["Marina d\xe1 o primeiro passo","juiz toca as etapas","decis\xe3o dentro do pedido"],x.s)
A.cfF=w(["Marina entra com a a\xe7\xe3o pedindo R$ 8.400","O juiz manda citar Paulo","Audi\xeancia e provas andam sem ela pedir cada etapa","Decis\xe3o dentro do pedido, ou extin\xe7\xe3o se ela abandonar"],x.s)
A.cQR=w(["Parte","Papel no caso"],x.s)
A.cgi=w(["Marina","Come\xe7a o processo com o pedido"],x.s)
A.cet=w(["Paulo","Se defende depois da cita\xe7\xe3o"],x.s)
A.chR=w(["Juiz","Toca as etapas e decide"],x.s)
A.cve=w([A.cgi,A.cet,A.chR],x.E)
A.cYU=new B.a1(A.c_,["No caso da Marina",A.cQR,A.cve],x.M)
A.d_6=new B.a1(A.Gu,["Marina cobra o conserto do carro","Marina pagou R$ 8.400 para a oficina de Paulo consertar o carro, o carro voltou com o mesmo defeito e Paulo se recusou a refazer o servi\xe7o ou devolver o dinheiro. Marina entra com a a\xe7\xe3o pedindo os R$ 8.400 de volta. \xc9 ela quem d\xe1 o primeiro passo: o juiz n\xe3o poderia abrir essa cobran\xe7a sozinho s\xf3 porque ouviu falar do caso. Com o processo aberto, o juiz manda citar Paulo, marca a audi\xeancia e organiza as provas sem Marina precisar pedir cada etapa. No fim, ele decide dentro do que Marina pediu. Se Marina sumisse por mais de 30 dias sem dar andamento, depois de intimada pessoalmente, o juiz poderia extinguir o processo por abandono, uma das exce\xe7\xf5es previstas em lei.",A.clW,A.cfF,A.cYU],x.M)
A.cK8=w(["Pergunta: o juiz pode abrir um processo sozinho porque soube de uma injusti\xe7a? Resposta: n\xe3o. Quem come\xe7a \xe9 a parte. Exce\xe7\xe3o s\xf3 quando a lei autoriza expressamente.","Pergunta: impulso oficial quer dizer que o juiz advoga para um lado? Resposta: n\xe3o. Ele faz o processo andar, mas continua imparcial e decide s\xf3 dentro do que foi pedido.","Pergunta: depois de entrar com a a\xe7\xe3o, a parte precisa pedir cada etapa? Resposta: n\xe3o. O processo se desenvolve por impulso oficial, o juiz toca as etapas.","Pergunta: se a parte abandonar o processo, ele fica parado para sempre? Resposta: n\xe3o. Abandono por mais de 30 dias, com intima\xe7\xe3o pessoal, pode levar \xe0 extin\xe7\xe3o do processo.","Pergunta: a exce\xe7\xe3o prevista em lei deixa o juiz fazer qualquer coisa de of\xedcio? Resposta: n\xe3o. S\xf3 o ato que a lei autoriza, como determinar prova necess\xe1ria e extinguir processo abandonado."],x.s)
A.cZK=new B.a1(A.d7z,["cpc","C\xf3digo de Processo Civil","2","Quem pede come\xe7a, o juiz toca o processo","Quem quer o processo \xe9 que d\xe1 o primeiro passo. Depois que ele nasce, o juiz faz o processo andar sozinho, etapa por etapa.","O juiz n\xe3o inventa processo por conta pr\xf3pria para cobrar, separar ou punir algu\xe9m. Mas, com o processo j\xe1 aberto, ele n\xe3o fica esperando a parte pedir cada movimento: ele manda citar, marca audi\xeancia, decide os pedidos e empurra o caso at\xe9 o fim. S\xf3 nos casos em que a pr\xf3pria lei autoriza \xe9 que o juiz pode come\xe7ar ou agir sem pedido da parte.",A.d00,A.d_6,A.cK8,"metodo_leigo_piloto_cpc_art2_mason_2026_12_20"],x.M)
A.d6A={amarelo:0,verde:1,azul:2,rosa:3,laranja:4}
A.Qv=new B.a1(A.d6A,["rgba(253, 230, 138, 0.30)","rgba(134, 239, 172, 0.30)","rgba(147, 197, 253, 0.30)","rgba(249, 168, 212, 0.30)","rgba(253, 186, 116, 0.30)"],x.l)
A.e_={titulo:0,ideia_central:1,complemento:2,explicacao:3,exemplo:4,pegadinhas:5,fonte:6}
A.fI={titulo:0,resumo:1,passos:2,partes:3,contexto:4,termos:5,ramos:6,destaques:7,fluxo:8,tabela:9}
A.ckv=w(["Jurisdi\xe7\xe3o \xe9 poder de julgar: dizer quem tem raz\xe3o na briga civil e mandar cumprir o que foi decidido.","Ju\xedzes exercem em primeiro grau: \xe9 o juiz da vara que recebe a a\xe7\xe3o, ouve as partes, colhe a prova e sentencia.","Tribunais tamb\xe9m exercem: julgam recursos contra as decis\xf5es dos ju\xedzes e as causas que a lei entrega direto a eles.","Em todo o territ\xf3rio nacional: o poder de julgar cobre o pa\xeds inteiro, sem buraco onde a jurisdi\xe7\xe3o civil n\xe3o chegue.","Conforme o CPC: o exerc\xedcio segue as disposi\xe7\xf5es do C\xf3digo, compet\xeancia de cada ju\xedzo, procedimento e limites da decis\xe3o.","N\xe3o \xe9 poder solto: juiz e tribunal julgam dentro das regras, e a decis\xe3o fora delas pode ser corrigida pelo recurso."],x.s)
A.chL=w(["Art. 16. A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo."],x.s)
A.c2x=w(["jurisdi\xe7\xe3o: o poder de julgar e mandar cumprir a decis\xe3o no caso concreto.","juiz: o julgador de primeiro grau, que recebe a a\xe7\xe3o e sentencia na vara.","tribunal: o \xf3rg\xe3o colegiado que julga recursos e causas pr\xf3prias, como o tribunal de justi\xe7a do estado.","territ\xf3rio nacional: todo o espa\xe7o do pa\xeds, onde a jurisdi\xe7\xe3o civil brasileira alcan\xe7a."],x.s)
A.cF5=w(["Ju\xedzes, em primeiro grau.","Tribunais, nos recursos e causas pr\xf3prias.","Sempre conforme o CPC."],x.s)
A.cXj=new B.a1(A.bL,["Quem exerce",A.cF5,"Dois andares do mesmo poder de julgar."],x.M)
A.c7A=w(["Em todo o territ\xf3rio nacional.","Capital e cidade pequena do interior.","Sem buraco de jurisdi\xe7\xe3o."],x.s)
A.cX4=new B.a1(A.bL,["Onde exerce",A.c7A,"O pa\xeds inteiro coberto."],x.M)
A.cfU=w(["Compet\xeancia de cada ju\xedzo respeitada.","Procedimento do C\xf3digo seguido.","Decis\xe3o fora da regra cabe recurso."],x.s)
A.cXm=new B.a1(A.bL,["Como exerce",A.cfU,"Poder com regra, n\xe3o vontade solta."],x.M)
A.cii=w([A.cXj,A.cX4,A.cXm],x.J)
A.cEa=w(["ju\xedzes e tribunais","todo o territ\xf3rio nacional","conforme o CPC"],x.s)
A.cIf=w(["Surge uma briga civil em qualquer cidade","O juiz local exerce a jurisdi\xe7\xe3o","Quem perde pode recorrer ao tribunal","A decis\xe3o \xe9 cumprida no territ\xf3rio nacional"],x.s)
A.ckj=w(["Quem","O que faz"],x.s)
A.cLC=w(["Juiz","Recebe a a\xe7\xe3o e sentencia"],x.s)
A.cLg=w(["Tribunal","Julga recursos e causas pr\xf3prias"],x.s)
A.cwG=w(["Os dois","Exercem conforme o CPC"],x.s)
A.caJ=w([A.cLC,A.cLg,A.cwG],x.E)
A.cZs=new B.a1(A.c_,["Juiz e tribunal",A.ckj,A.caJ],x.M)
A.cUP=new B.a1(A.fI,["Entenda o art. 16: jurisdi\xe7\xe3o civil em todo o territ\xf3rio","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es deste C\xf3digo.",A.ckv,A.chL,y.p,A.c2x,A.cii,A.cEa,A.cIf,A.cZs],x.M)
A.eC={texto:0,titulo:1,destaques:2,fluxo:3,tabela:4}
A.cAj=w(["fiado de R$ 26.000","juiz da comarca sentencia","tribunal mant\xe9m a condena\xe7\xe3o"],x.s)
A.cgl=w(["O fazendeiro para de pagar o fiado da mercearia","Seu Ant\xf4nio processa no f\xf3rum da comarca","O juiz condena e o tribunal mant\xe9m no recurso","A penhora alcan\xe7a os bens na fazenda"],x.s)
A.c8r=w(["Etapa","Quem exerceu"],x.s)
A.clR=w(["A\xe7\xe3o e senten\xe7a","Juiz da comarca"],x.s)
A.c0Q=w(["Recurso","Tribunal de justi\xe7a"],x.s)
A.cRN=w(["Penhora na fazenda","Jurisdi\xe7\xe3o cumprindo a decis\xe3o"],x.s)
A.csz=w([A.clR,A.c0Q,A.cRN],x.E)
A.cZr=new B.a1(A.c_,["No caso do seu Ant\xf4nio",A.c8r,A.csz],x.M)
A.cVT=new B.a1(A.eC,["Seu Ant\xf4nio tem uma mercearia numa cidade pequena do interior e vendeu fiado para um fazendeiro da regi\xe3o, que acumulou R$ 26.000 em compras e parou de pagar. Seu Ant\xf4nio entrou com a a\xe7\xe3o de cobran\xe7a no f\xf3rum da pr\xf3pria comarca, e o juiz local citou o fazendeiro, ouviu as testemunhas da mercearia e sentenciou condenando ao pagamento. O fazendeiro recorreu, e o tribunal de justi\xe7a do estado revisou o caso e manteve a condena\xe7\xe3o. Quando ele tentou dizer que, por morar em fazenda longe da capital, nenhuma decis\xe3o alcan\xe7aria os bens dele, o oficial de justi\xe7a penhorou gado e equipamentos na propriedade para garantir o pagamento. Da cidade pequena ao tribunal, a jurisdi\xe7\xe3o civil foi exercida em todo o territ\xf3rio, conforme o CPC, como o art. 16 estabelece.","Seu Ant\xf4nio cobra o fiado da mercearia",A.cAj,A.cgl,A.cZr],x.M)
A.cbm=w(["Pergunta: jurisdi\xe7\xe3o civil \xe9 exercida s\xf3 pelos tribunais? Resposta: n\xe3o. Pelos ju\xedzes e pelos tribunais, conforme o CPC.","Pergunta: cidade pequena do interior fica fora da jurisdi\xe7\xe3o civil? Resposta: n\xe3o. Ela \xe9 exercida em todo o territ\xf3rio nacional.","Pergunta: juiz exerce jurisdi\xe7\xe3o do jeito que quiser? Resposta: n\xe3o. Conforme as disposi\xe7\xf5es do CPC, compet\xeancia, procedimento e limites do C\xf3digo.","Pergunta: tribunal s\xf3 revisa decis\xe3o de juiz? Resposta: n\xe3o s\xf3. Ele julga recursos e tamb\xe9m as causas que a lei entrega direto a ele.","Pergunta: jurisdi\xe7\xe3o \xe9 s\xf3 declarar quem tem raz\xe3o? Resposta: n\xe3o. Inclui mandar cumprir a decis\xe3o, com penhora e execu\xe7\xe3o se precisar."],x.s)
A.d0h=new B.a1(A.e_,["Ju\xedzes e tribunais julgam em todo o Brasil","A jurisdi\xe7\xe3o civil \xe9 exercida pelos ju\xedzes e pelos tribunais em todo o territ\xf3rio nacional, conforme as disposi\xe7\xf5es do CPC.","Jurisdi\xe7\xe3o \xe9 o poder de dizer o direito no caso concreto, julgar a briga e mandar cumprir a decis\xe3o. No civil, esse poder mora nos ju\xedzes, que decidem em primeiro grau, e nos tribunais, que revisam e julgam os recursos e as causas pr\xf3prias. E ele cobre o pa\xeds inteiro: n\xe3o existe peda\xe7o do territ\xf3rio nacional sem jurisdi\xe7\xe3o civil, da capital \xe0 cidade pequena do interior. Conforme o CPC quer dizer que esse exerc\xedcio segue as regras do C\xf3digo, compet\xeancia, procedimento e limites desenhados nele, e n\xe3o a vontade solta de cada julgador.",A.cUP,A.cVT,A.cbm,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
A.ceY=w(["Com exclus\xe3o de qualquer outra: \xe9 compet\xeancia exclusiva, juiz estrangeiro n\xe3o substitui o brasileiro.","Im\xf3veis situados no Brasil: a\xe7\xf5es relativas a esses im\xf3veis s\xe3o conhecidas aqui.","Sucess\xe3o heredit\xe1ria: confirma\xe7\xe3o de testamento particular e invent\xe1rio e partilha de bens situados no Brasil.","Estrangeiro ou morando fora n\xe3o muda: autor da heran\xe7a estrangeiro ou domiciliado fora continua com invent\xe1rio aqui dos bens daqui.","Fim do casamento ou da uni\xe3o: div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel partilham os bens do Brasil aqui.","Titular estrangeiro tamb\xe9m n\xe3o muda: a partilha dos bens situados no Brasil \xe9 feita pela autoridade brasileira."],x.s)
A.cob=w(["Art. 23. Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra:","I - conhecer de a\xe7\xf5es relativas a im\xf3veis situados no Brasil;","II - em mat\xe9ria de sucess\xe3o heredit\xe1ria, proceder \xe0 confirma\xe7\xe3o de testamento particular e ao invent\xe1rio e \xe0 partilha de bens situados no Brasil, ainda que o autor da heran\xe7a seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional;","III - em div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel, proceder \xe0 partilha de bens situados no Brasil, ainda que o titular seja de nacionalidade estrangeira ou tenha domic\xedlio fora do territ\xf3rio nacional."],x.s)
A.cbz=w(["compet\xeancia exclusiva: s\xf3 aquele juiz pode decidir, com exclus\xe3o de qualquer outro.","sucess\xe3o heredit\xe1ria: a transmiss\xe3o dos bens de quem morreu para os herdeiros.","invent\xe1rio e partilha: levantar os bens da heran\xe7a e dividir entre os herdeiros.","autor da heran\xe7a: a pessoa que morreu e deixou os bens."],x.s)
A.cMN=w(["A\xe7\xe3o sobre im\xf3vel no Brasil.","Conhecimento pelo juiz daqui.","Exclus\xe3o de qualquer outro."],x.s)
A.cXo=new B.a1(A.bL,["Im\xf3vel aqui",A.cMN,"A terra manda no foro."],x.M)
A.cfk=w(["Testamento particular confirmado aqui.","Invent\xe1rio e partilha dos bens daqui.","Mesmo com autor estrangeiro."],x.s)
A.cXe=new B.a1(A.bL,["Heran\xe7a aqui",A.cfk,"Bens no Brasil, invent\xe1rio no Brasil."],x.M)
A.c0U=w(["Div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o.","Bens situados no Brasil.","Mesmo com titular de fora."],x.s)
A.cX8=new B.a1(A.bL,["Partilha aqui",A.c0U,"A divis\xe3o dos bens daqui \xe9 daqui."],x.M)
A.cIo=w([A.cXo,A.cXe,A.cX8],x.J)
A.cxW=w(["exclus\xe3o de qualquer outra","im\xf3veis situados no Brasil","invent\xe1rio e partilha aqui"],x.s)
A.cIi=w(["Existe im\xf3vel, heran\xe7a ou partilha no Brasil","A mat\xe9ria \xe9 das exclusivas do art. 23","Nenhum juiz estrangeiro decide no lugar","A autoridade brasileira julga e partilha"],x.s)
A.c_u=w(["Mat\xe9ria","Regra"],x.s)
A.cHZ=w(["Im\xf3vel no Brasil","A\xe7\xe3o conhecida aqui"],x.s)
A.cQe=w(["Sucess\xe3o com bens aqui","Invent\xe1rio e partilha aqui"],x.s)
A.c5V=w(["Div\xf3rcio ou dissolu\xe7\xe3o","Partilha dos bens daqui aqui"],x.s)
A.c0S=w([A.cHZ,A.cQe,A.c5V],x.E)
A.cZ3=new B.a1(A.c_,["Compet\xeancia exclusiva do art. 23",A.c_u,A.c0S],x.M)
A.cUM=new B.a1(A.fI,["Entenda o art. 23: compet\xeancia exclusiva, sem juiz estrangeiro","Im\xf3vel no Brasil, invent\xe1rio e partilha de bens aqui e partilha no fim do casamento ou da uni\xe3o: s\xf3 a autoridade judici\xe1ria brasileira.",A.ceY,A.cob,y.o,A.cbz,A.cIo,A.cxW,A.cIi,A.cZ3],x.M)
A.c6W=w(["pai morava no Canad\xe1","casa em Curitiba","invent\xe1rio s\xf3 no Brasil"],x.s)
A.cD6=w(["O pai morre morando no Canad\xe1","Ele deixa casa e bens no Brasil","O invent\xe1rio dos bens daqui abre aqui","A partilha entrega a casa aos irm\xe3os"],x.s)
A.abp=w(["Fato","Consequ\xeancia"],x.s)
A.cCq=w(["Pai domiciliado fora","N\xe3o tira a compet\xeancia brasileira"],x.s)
A.c0m=w(["Casa situada no Brasil","Invent\xe1rio e partilha aqui"],x.s)
A.cPL=w(["Juiz estrangeiro","Exclu\xeddo dessa partilha"],x.s)
A.c5K=w([A.cCq,A.c0m,A.cPL],x.E)
A.cZe=new B.a1(A.c_,["No caso da Beatriz",A.abp,A.c5K],x.M)
A.cVN=new B.a1(A.eC,["Beatriz e o irm\xe3o Rafael perderam o pai, que morava no Canad\xe1 havia vinte anos, mas mantinha uma casa em Curitiba e uma conta com investimentos no Brasil. Um primo sugeriu fazer todo o invent\xe1rio no Canad\xe1, onde o pai morava. Beatriz procurou um advogado e soube que a casa e os bens situados no Brasil entram em invent\xe1rio e partilha perante a autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, mesmo o pai tendo domic\xedlio fora do pa\xeds. O invent\xe1rio brasileiro levantou a casa de Curitiba, pagou as d\xedvidas e partilhou o restante entre Beatriz e Rafael, sem depender de decis\xe3o canadense sobre os bens daqui.","Beatriz faz o invent\xe1rio da casa de Curitiba",A.c6W,A.cD6,A.cZe],x.M)
A.ctv=w(["Pergunta: juiz estrangeiro pode decidir sobre im\xf3vel situado no Brasil? Resposta: n\xe3o. \xc9 compet\xeancia exclusiva da autoridade judici\xe1ria brasileira.","Pergunta: autor da heran\xe7a morando fora leva o invent\xe1rio dos bens do Brasil para fora? Resposta: n\xe3o. Invent\xe1rio e partilha de bens situados aqui s\xe3o feitos aqui.","Pergunta: testamento particular de bens no Brasil \xe9 confirmado onde? Resposta: no Brasil, em mat\xe9ria de sucess\xe3o heredit\xe1ria do inciso II.","Pergunta: div\xf3rcio feito fora partilha os bens situados no Brasil? Resposta: a partilha dos bens daqui compete \xe0 autoridade brasileira, com exclus\xe3o de qualquer outra.","Pergunta: titular estrangeiro muda a partilha dos bens do Brasil? Resposta: n\xe3o. Ainda que estrangeiro ou domiciliado fora, a partilha dos bens daqui \xe9 brasileira."],x.s)
A.d0i=new B.a1(A.e_,["Im\xf3vel, heran\xe7a e partilha no Brasil: s\xf3 juiz brasileiro","Compete \xe0 autoridade judici\xe1ria brasileira, com exclus\xe3o de qualquer outra, julgar a\xe7\xf5es relativas a im\xf3veis no Brasil, invent\xe1rio e partilha de bens situados aqui e partilha de bens no Brasil em div\xf3rcio, separa\xe7\xe3o ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel.","Exclus\xe3o de qualquer outra \xe9 a for\xe7a do art. 23: nessas mat\xe9rias, nenhum juiz estrangeiro decide no lugar do brasileiro. Im\xf3vel situado no Brasil \xe9 discutido aqui. Sucess\xe3o heredit\xe1ria com bens aqui tem confirma\xe7\xe3o de testamento particular, invent\xe1rio e partilha no Brasil, mesmo que o autor da heran\xe7a seja estrangeiro ou more fora. Div\xf3rcio, separa\xe7\xe3o judicial ou dissolu\xe7\xe3o de uni\xe3o est\xe1vel com bens no Brasil tamb\xe9m tem a partilha feita aqui, ainda que o titular seja estrangeiro ou domiciliado fora.",A.cUM,A.cVN,A.ctv,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
A.Gt={contexto:0,partes:1,passos:2,ramos:3,resumo:4,termos:5,titulo:6,destaques:7,fluxo:8,tabela:9}
A.cA_=w(["Art. 10. O juiz n\xe3o pode decidir, em grau algum de jurisdi\xe7\xe3o, com base em fundamento a respeito do qual n\xe3o se tenha dado \xe0s partes oportunidade de se manifestar, ainda que se trate de mat\xe9ria sobre a qual deva decidir de of\xedcio."],x.s)
A.cxT=w(["O problema que a regra evita: a pessoa prepara a defesa inteira sobre um assunto e perde por outro motivo, que nunca foi discutido no processo.","Fundamento \xe9 a raz\xe3o de decidir: pode ser um fato, uma prova, uma lei ou uma interpreta\xe7\xe3o que sustenta o resultado da decis\xe3o.","Se o fundamento \xe9 novo, abre a palavra: antes de decidir com base nele, o juiz intima as partes para se manifestarem sobre aquele ponto espec\xedfico.","Mesmo mat\xe9ria de of\xedcio entra na regra: ainda que o juiz possa conhecer da quest\xe3o sozinho, sem pedido, ele n\xe3o pode us\xe1-la de surpresa para decidir.","Vale em qualquer grau: primeiro grau, apela\xe7\xe3o, recurso especial e extraordin\xe1rio, nenhum julgador pode surpreender as partes com fundamento n\xe3o debatido.","Decis\xe3o de surpresa cai: quem perdeu por fundamento nunca discutido pode recorrer e pedir a anula\xe7\xe3o, para o debate acontecer antes da nova decis\xe3o."],x.s)
A.eD={itens:0,nota:1,titulo:2}
A.cPM=w(["Decidir por fundamento nunca debatido.","Surpreender quem preparou outra defesa."],x.s)
A.cY7=new B.a1(A.eD,[A.cPM,"Surpresa n\xe3o \xe9 fundamento v\xe1lido.","O que \xe9 proibido"],x.M)
A.cMt=w(["Mostra o ponto novo \xe0s partes.","Abre prazo para os dois lados falarem.","S\xf3 depois decide usando aquele fundamento."],x.s)
A.cYm=new B.a1(A.eD,[A.cMt,"Debate antes, decis\xe3o depois.","O que o juiz faz"],x.M)
A.ci4=w(["Em qualquer grau de jurisdi\xe7\xe3o.","Tamb\xe9m em mat\xe9ria que ele conhece de of\xedcio."],x.s)
A.cY3=new B.a1(A.eD,[A.ci4,"Nem tribunal, nem of\xedcio, escapam da regra.","Onde vale"],x.M)
A.c6n=w([A.cY7,A.cYm,A.cY3],x.J)
A.cqo=w(["decis\xe3o de surpresa: decis\xe3o apoiada em fundamento que as partes nunca tiveram chance de discutir.","fundamento: a raz\xe3o que sustenta a decis\xe3o, seja fato, prova, lei ou interpreta\xe7\xe3o.","oportunidade de se manifestar: prazo e meio reais para falar sobre o ponto antes da decis\xe3o.","mat\xe9ria de of\xedcio: quest\xe3o que o juiz pode examinar por iniciativa pr\xf3pria, sem pedido das partes.","grau de jurisdi\xe7\xe3o: cada n\xedvel de julgamento, do juiz de primeiro grau aos tribunais superiores."],x.s)
A.cjz=w(["nada de surpresa","fundamento novo abre a palavra","vale em qualquer grau"],x.s)
A.c3X=w(["O juiz enxerga um fundamento novo","Intima os dois lados sobre esse ponto","As partes se manifestam e provam","S\xf3 depois ele decide com esse fundamento"],x.s)
A.a9g=w(["Ponto","Regra"],x.s)
A.c3O=w(["Fundamento nunca debatido","N\xe3o pode sustentar a decis\xe3o"],x.s)
A.cJ7=w(["Mat\xe9ria de of\xedcio","Tamb\xe9m exige debate antes"],x.s)
A.c8m=w(["Tribunal em recurso","Preso \xe0 mesma proibi\xe7\xe3o"],x.s)
A.cbR=w([A.c3O,A.cJ7,A.c8m],x.E)
A.cZC=new B.a1(A.c_,["Surpresa proibida",A.a9g,A.cbR],x.M)
A.cVw=new B.a1(A.Gt,[y.d,A.cA_,A.cxT,A.c6n,"Em grau algum de jurisdi\xe7\xe3o o juiz decide com base em fundamento sobre o qual as partes n\xe3o tiveram oportunidade de se manifestar, ainda que seja mat\xe9ria de of\xedcio.",A.cqo,"Entenda o art. 10: fundamento novo, palavra aberta antes",A.cjz,A.c3X,A.cZC],x.M)
A.cbC=w(["prescri\xe7\xe3o levantada pela ju\xedza","cobran\xe7as por escrito","parcela prescrita separada"],x.s)
A.caQ=w(["Roberto e S\xe9rgio discutem os R$ 54.000","A ju\xedza percebe poss\xedvel prescri\xe7\xe3o","Os dois se manifestam sobre o prazo","A senten\xe7a usa a prescri\xe7\xe3o s\xf3 na parcela velha"],x.s)
A.cnX=w(["Momento","O que aconteceu"],x.s)
A.cb_=w(["Discuss\xe3o inicial","Valores, contrato e recibos"],x.s)
A.ch8=w(["Ponto novo da ju\xedza","Prescri\xe7\xe3o aberta ao debate"],x.s)
A.c5Z=w(["Senten\xe7a","Decis\xe3o sem surpresa para ningu\xe9m"],x.s)
A.cOx=w([A.cb_,A.ch8,A.c5Z],x.E)
A.cZ7=new B.a1(A.c_,["No sal\xe3o do Roberto",A.cnX,A.cOx],x.M)
A.cVS=new B.a1(A.eC,["Roberto alugou um sal\xe3o comercial para o inquilino S\xe9rgio e, depois de anos de alugu\xe9is atrasados, entrou com a a\xe7\xe3o cobrando R$ 54.000. Os dois lados discutiram o processo inteiro em torno dos valores: Roberto juntou o contrato e as planilhas, S\xe9rgio apresentou recibos e alegou que parte j\xe1 tinha sido paga em dinheiro. Ao estudar o caso para sentenciar, a ju\xedza percebeu um ponto que ningu\xe9m tinha levantado: parte da d\xedvida era muito antiga e podia estar prescrita, ou seja, velha demais para ser cobrada. Em vez de negar metade do pedido de surpresa na senten\xe7a, ela intimou Roberto e S\xe9rgio para se manifestarem sobre a prescri\xe7\xe3o. Roberto mostrou que tinha cobrado por escrito v\xe1rias vezes, interrompendo o prazo, e S\xe9rgio respondeu com os seus argumentos. S\xf3 depois desse debate a ju\xedza sentenciou, usando a prescri\xe7\xe3o apenas sobre a parcela que de fato estava prescrita. Se o caso subir em apela\xe7\xe3o e o tribunal enxergar outro fundamento novo, ter\xe1 de abrir a palavra aos dois do mesmo jeito, porque a proibi\xe7\xe3o da surpresa vale em qualquer grau.","Roberto responde sobre a prescri\xe7\xe3o antes da senten\xe7a",A.cbC,A.caQ,A.cZ7],x.M)
A.c2K=w(["Pergunta: se a mat\xe9ria \xe9 de ordem p\xfablica e o juiz pode conhec\xea-la de of\xedcio, ele pode decidir com base nela sem ouvir as partes? Resposta: n\xe3o. A regra alcan\xe7a expressamente a mat\xe9ria sobre a qual o juiz deva decidir de of\xedcio. Conhecer sozinho pode, surpreender n\xe3o.","Pergunta: a proibi\xe7\xe3o vale s\xf3 para o juiz de primeiro grau? Resposta: n\xe3o. Vale em grau algum de jurisdi\xe7\xe3o, incluindo tribunal de apela\xe7\xe3o e tribunais superiores.","Pergunta: basta a parte ter falado genericamente no processo para qualquer fundamento estar liberado? Resposta: n\xe3o. A oportunidade precisa ser sobre aquele fundamento espec\xedfico que vai sustentar a decis\xe3o.","Pergunta: o juiz pode usar fundamento novo se ele beneficiar a parte que n\xe3o foi ouvida? Resposta: a regra manda dar oportunidade de manifesta\xe7\xe3o \xe0s partes sobre o fundamento antes da decis\xe3o, sem transformar a surpresa em caminho normal de julgamento.","Pergunta: decis\xe3o de surpresa \xe9 s\xf3 um defeito pequeno, sem consequ\xeancia? Resposta: n\xe3o. Ela fere o contradit\xf3rio e pode ser anulada, para as partes debaterem o fundamento antes de nova decis\xe3o."],x.s)
A.d0j=new B.a1(A.e_,["Nada de decis\xe3o de surpresa","O juiz n\xe3o pode decidir usando um fundamento que nenhuma das partes teve chance de discutir. Se ele enxerga um ponto novo no caso, precisa abrir a palavra aos dois lados antes de decidir com base nele.","Vale para qualquer fundamento, inclusive aqueles que o juiz poderia levantar sozinho, sem pedido de ningu\xe9m, como prescri\xe7\xe3o ou falta de uma condi\xe7\xe3o da a\xe7\xe3o. Vale tamb\xe9m em qualquer inst\xe2ncia: juiz de primeiro grau, tribunal e tribunais superiores est\xe3o presos \xe0 mesma proibi\xe7\xe3o. Quem foi pego de surpresa por um fundamento nunca debatido pode pedir a anula\xe7\xe3o da decis\xe3o.",A.cVw,A.cVS,A.c2K,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
A.ceB=w(["Postular \xe9 pedir ao juiz: entrar com a a\xe7\xe3o, recorrer ou pedir uma provid\xeancia no processo.","Interesse \xe9 precisar do processo: a decis\xe3o tem de ser necess\xe1ria e \xfatil para proteger o direito.","Legitimidade \xe9 ser a pessoa certa: quem pede \xe9 o titular do direito ou quem a lei autoriza, e contra quem deve responder.","Os dois juntos: interesse sem legitimidade n\xe3o basta, e legitimidade sem interesse tamb\xe9m n\xe3o.","Curiosidade n\xe3o \xe9 interesse: querer saber da briga alheia ou fiscalizar por conta pr\xf3pria n\xe3o abre processo.","Sem um dos dois, o processo pode acabar sem m\xe9rito: o juiz reconhece a falta e extingue, sem dizer quem tinha raz\xe3o no fundo."],x.s)
A.cgf=w(["Art. 17. Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade."],x.s)
A.cFC=w(["postular em ju\xedzo: pedir ao Poder Judici\xe1rio, como autor, r\xe9u que se defende ou recorrente.","interesse processual: a necessidade e a utilidade da decis\xe3o para proteger o direito.","legitimidade: ser a pessoa certa da rela\xe7\xe3o, titular do direito ou autorizado pela lei.","m\xe9rito: o fundo da briga, quem tem raz\xe3o sobre o direito discutido."],x.s)
A.ck2=w(["Necessidade da decis\xe3o.","Utilidade do pedido.","Direito travado ou amea\xe7ado."],x.s)
A.cXK=new B.a1(A.bL,["Interesse",A.ck2,"Processo precisa servir para alguma coisa."],x.M)
A.cIr=w(["Pessoa certa para pedir.","Contra a pessoa certa.","Titular ou autorizado pela lei."],x.s)
A.cXW=new B.a1(A.bL,["Legitimidade",A.cIr,"N\xe3o \xe9 qualquer um que entra."],x.M)
A.csd=w(["Curiosidade n\xe3o abre processo.","Briga alheia fica com o dono.","Extin\xe7\xe3o sem julgar o m\xe9rito."],x.s)
A.cXk=new B.a1(A.bL,["Sem um dos dois",A.csd,"A porta fecha na entrada."],x.M)
A.cnb=w([A.cXK,A.cXW,A.cXk],x.J)
A.cEn=w(["interesse real","pessoa certa","os dois juntos"],x.s)
A.ciz=w(["Surge um direito travado ou amea\xe7ado","A pessoa certa percebe a necessidade","Ela postula em ju\xedzo com interesse","O juiz examina o m\xe9rito da briga"],x.s)
A.cLr=w(["Requisito","Pergunta que responde"],x.s)
A.c9F=w(["Interesse","Preciso mesmo do juiz para resolver?"],x.s)
A.c1h=w(["Legitimidade","Sou a pessoa certa para pedir?"],x.s)
A.cAM=w(["Faltando um","Processo pode acabar sem m\xe9rito"],x.s)
A.ceL=w([A.c9F,A.c1h,A.cAM],x.E)
A.cZi=new B.a1(A.c_,["Interesse e legitimidade",A.cLr,A.ceL],x.M)
A.cUI=new B.a1(A.fI,["Entenda o art. 17: interesse e legitimidade, os dois juntos","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade.",A.ceB,A.cgf,y.p,A.cFC,A.cnb,A.cEn,A.ciz,A.cZi],x.M)
A.cj6=w(["carro amassado na feira","preju\xedzo de R$ 4.700","vizinho sem legitimidade"],x.s)
A.cmH=w(["O motorista bate no carro de Renata e foge","Ele se recusa a pagar o conserto","Renata, dona do carro, entra com a a\xe7\xe3o","O juiz condena o motorista a pagar"],x.s)
A.c4H=w(["Pessoa","Situa\xe7\xe3o"],x.s)
A.c05=w(["Renata","Interesse e legitimidade, pode postular"],x.s)
A.cR3=w(["Vizinho indignado","Sem legitimidade, n\xe3o pode"],x.s)
A.cC9=w(["Motorista que bateu","R\xe9u certo da cobran\xe7a"],x.s)
A.cyc=w([A.c05,A.cR3,A.cC9],x.E)
A.cZn=new B.a1(A.c_,["No caso da Renata",A.c4H,A.cyc],x.M)
A.cVO=new B.a1(A.eC,["Renata estacionou o carro na rua da feira e, ao voltar, encontrou a lateral amassada e um bilhete do motorista que bateu e fugiu, com a placa anotada por um feirante. O conserto ficou em R$ 4.700 e o motorista se recusou a pagar, dizendo que a culpa era do tr\xe2nsito. Renata entrou com a a\xe7\xe3o cobrando o conserto: ela tem interesse, porque sem a decis\xe3o do juiz o preju\xedzo fica no bolso dela, e tem legitimidade, porque o carro amassado \xe9 dela e quem bateu \xe9 o r\xe9u certo. O vizinho de Renata, que achou o caso um absurdo e queria processar o motorista por conta pr\xf3pria, n\xe3o poderia: o dano n\xe3o \xe9 dele, falta legitimidade, por maior que seja a indigna\xe7\xe3o. O juiz julgou o pedido de Renata e condenou o motorista a pagar o conserto, exatamente porque quem postulou tinha interesse e legitimidade, como o art. 17 exige.","Renata cobra o conserto do carro amassado",A.cj6,A.cmH,A.cZn],x.M)
A.ce1=w(["Pergunta: basta ter interesse para postular em ju\xedzo? Resposta: n\xe3o. O art. 17 exige interesse e legitimidade, os dois juntos.","Pergunta: posso processar quem prejudicou meu vizinho porque achei injusto? Resposta: n\xe3o. Sem ser o titular do direito ou autorizado pela lei, falta legitimidade.","Pergunta: interesse \xe9 s\xf3 vontade de entrar com processo? Resposta: n\xe3o. \xc9 necessidade e utilidade da decis\xe3o para proteger o direito.","Pergunta: faltando legitimidade, o juiz julga o m\xe9rito mesmo assim? Resposta: n\xe3o. O processo pode ser extinto sem resolu\xe7\xe3o do m\xe9rito.","Pergunta: legitimidade vale s\xf3 para o autor? Resposta: n\xe3o. O r\xe9u tamb\xe9m precisa ser a pessoa certa para responder pela rela\xe7\xe3o discutida."],x.s)
A.d0k=new B.a1(A.e_,["Para entrar no processo, precisa ser o seu caso","Para postular em ju\xedzo \xe9 necess\xe1rio ter interesse e legitimidade: a pessoa precisa de um motivo real para o processo e ser a pessoa certa para pedir aquele direito.","Interesse \xe9 a necessidade e a utilidade do processo: sem a decis\xe3o do juiz, o direito fica travado ou amea\xe7ado, e a decis\xe3o pedida precisa servir para resolver. Legitimidade \xe9 ser o dono da rela\xe7\xe3o discutida: quem sofreu o dano cobra, quem deve responde. Curiosidade, vontade de ajudar sem autoriza\xe7\xe3o ou briga dos outros n\xe3o abrem a porta do processo. Faltando interesse ou legitimidade, o juiz pode extinguir o processo sem julgar o m\xe9rito, porque a a\xe7\xe3o nasceu com a pessoa errada ou sem necessidade.",A.cUI,A.cVO,A.ce1,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
A.cy6=w(["Tratado como base: a coopera\xe7\xe3o segue o tratado internacional de que o Brasil faz parte.","Devido processo no Estado requerente: o pedido precisa respeitar as garantias de quem pede e de quem \xe9 atingido.","Igualdade de tratamento: nacionais e estrangeiros, residentes ou n\xe3o, acessam a justi\xe7a em igualdade, com assist\xeancia aos necessitados.","Publicidade com sigilo protegido: o processo \xe9 p\xfablico, salvo sigilo previsto na lei brasileira ou na do Estado requerente.","Autoridade central e informa\xe7\xf5es: existe canal oficial para receber e transmitir pedidos, inclusive com transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, reciprocidade diplom\xe1tica: a coopera\xe7\xe3o pode se apoiar em reciprocidade, sem exigi-la para homologar senten\xe7a estrangeira e sem ferir normas fundamentais brasileiras."],x.s)
A.cx9=w(["Art. 26. A coopera\xe7\xe3o jur\xeddica internacional ser\xe1 regida por tratado de que o Brasil faz parte e observar\xe1:","I - o respeito \xe0s garantias do devido processo legal no Estado requerente;","II - a igualdade de tratamento entre nacionais e estrangeiros, residentes ou n\xe3o no Brasil, em rela\xe7\xe3o ao acesso \xe0 justi\xe7a e \xe0 tramita\xe7\xe3o dos processos, assegurando-se assist\xeancia judici\xe1ria aos necessitados;","III - a publicidade processual, exceto nas hip\xf3teses de sigilo previstas na legisla\xe7\xe3o brasileira ou na do Estado requerente;","IV - a exist\xeancia de autoridade central para recep\xe7\xe3o e transmiss\xe3o dos pedidos de coopera\xe7\xe3o;","V - a espontaneidade na transmiss\xe3o de informa\xe7\xf5es a autoridades estrangeiras.","\xa7 1\xba Na aus\xeancia de tratado, a coopera\xe7\xe3o jur\xeddica internacional poder\xe1 realizar-se com base em reciprocidade, manifestada por via diplom\xe1tica.","\xa7 2\xba N\xe3o se exigir\xe1 a reciprocidade referida no \xa7 1\xba para homologa\xe7\xe3o de senten\xe7a estrangeira.","\xa7 3\xba Na coopera\xe7\xe3o jur\xeddica internacional n\xe3o ser\xe1 admitida a pr\xe1tica de atos que contrariem ou que produzam resultados incompat\xedveis com as normas fundamentais que regem o Estado brasileiro.","\xa7 4\xba O Minist\xe9rio da Justi\xe7a exercer\xe1 as fun\xe7\xf5es de autoridade central na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
A.cac=w(["Estado requerente: o pa\xeds que pede a coopera\xe7\xe3o.","autoridade central: o \xf3rg\xe3o oficial que recebe e transmite os pedidos entre pa\xedses.","reciprocidade: cooperar porque o outro pa\xeds tamb\xe9m coopera em situa\xe7\xe3o parecida.","homologa\xe7\xe3o: reconhecimento de senten\xe7a estrangeira para produzir efeitos no Brasil."],x.s)
A.c5s=w(["Devido processo legal.","Igualdade de tratamento.","Assist\xeancia aos necessitados."],x.s)
A.cXi=new B.a1(A.bL,["As garantias",A.c5s,"Cooperar n\xe3o atropela direitos."],x.M)
A.cnF=w(["Autoridade central recebe.","Autoridade central transmite.","Informa\xe7\xf5es podem ir espontaneamente."],x.s)
A.cXz=new B.a1(A.bL,["O canal",A.cnF,"Pedido tem caminho oficial."],x.M)
A.cQH=w(["Sem tratado, reciprocidade diplom\xe1tica.","Homologa\xe7\xe3o dispensa reciprocidade.","Normas fundamentais brasileiras travam o ato."],x.s)
A.cXv=new B.a1(A.bL,["Os limites",A.cQH,"A ponte tem regras e fronteira."],x.M)
A.cHU=w([A.cXi,A.cXz,A.cXv],x.J)
A.cKN=w(["tratado rege a coopera\xe7\xe3o","igualdade de tratamento","autoridade central"],x.s)
A.c16=w(["Um pa\xeds precisa de ajuda jur\xeddica do Brasil","O tratado ou a reciprocidade abre o caminho","A autoridade central recebe e transmite o pedido","O ato acontece com garantias e limites"],x.s)
A.cPh=w(["Base","Como funciona"],x.s)
A.ciS=w(["Com tratado","O tratado de que o Brasil faz parte rege"],x.s)
A.cKd=w(["Sem tratado","Reciprocidade por via diplom\xe1tica"],x.s)
A.cQr=w(["Sem autoridade designada","Minist\xe9rio da Justi\xe7a exerce a fun\xe7\xe3o"],x.s)
A.ckE=w([A.ciS,A.cKd,A.cQr],x.E)
A.cYO=new B.a1(A.c_,["As bases do art. 26",A.cPh,A.ckE],x.M)
A.cUJ=new B.a1(A.fI,["Entenda o art. 26: as regras da ponte jur\xeddica entre pa\xedses","Tratado manda na coopera\xe7\xe3o, com garantias do devido processo, igualdade, publicidade, autoridade central e limite nas normas fundamentais brasileiras.",A.cy6,A.cx9,y.k,A.cac,A.cHU,A.cKN,A.c16,A.cYO],x.M)
A.c8P=w(["testemunha mora no Brasil","pedido pela autoridade central","assist\xeancia judici\xe1ria garantida"],x.s)
A.cjA=w(["O processo estrangeiro precisa de testemunha aqui","O pedido chega pela autoridade central","Paulo recebe assist\xeancia e igualdade","A testemunha \xe9 ouvida com garantias"],x.s)
A.cyM=w(["Garantia","Onde aparece"],x.s)
A.c9H=w(["Autoridade central","Recebe e transmite o pedido"],x.s)
A.cen=w(["Igualdade","Brasileiro e estrangeiro no mesmo acesso"],x.s)
A.cNc=w(["Assist\xeancia judici\xe1ria","Paulo necessitado n\xe3o fica sem defesa"],x.s)
A.c13=w([A.c9H,A.cen,A.cNc],x.E)
A.cZ8=new B.a1(A.c_,["No caso do Paulo",A.cyM,A.c13],x.M)
A.cVL=new B.a1(A.eC,["Paulo \xe9 brasileiro e responde a um processo no exterior em que uma testemunha importante mora no Brasil. A autoridade estrangeira enviou pedido de coopera\xe7\xe3o para ouvir essa testemunha, e o pedido chegou pela autoridade central brasileira. Paulo, que n\xe3o tinha dinheiro para advogado no Brasil, recebeu assist\xeancia judici\xe1ria e foi tratado em igualdade com um estrangeiro na mesma situa\xe7\xe3o. A audi\xeancia respeitou o devido processo e a publicidade cab\xedvel, sem expor dado protegido por sigilo. A coopera\xe7\xe3o andou pelo canal oficial, exatamente como o art. 26 organiza a ponte entre os pa\xedses.","Paulo recebe assist\xeancia na coopera\xe7\xe3o",A.c8P,A.cjA,A.cZ8],x.M)
A.clI=w(["Pergunta: coopera\xe7\xe3o internacional s\xf3 existe com tratado? Resposta: n\xe3o. Sem tratado, pode se basear em reciprocidade manifestada por via diplom\xe1tica.","Pergunta: homologa\xe7\xe3o de senten\xe7a estrangeira exige reciprocidade? Resposta: n\xe3o. O par\xe1grafo 2\xba dispensa essa exig\xeancia.","Pergunta: estrangeiro n\xe3o residente pode ser tratado pior no acesso \xe0 justi\xe7a? Resposta: n\xe3o. O artigo manda igualdade entre nacionais e estrangeiros, residentes ou n\xe3o.","Pergunta: publicidade da coopera\xe7\xe3o \xe9 absoluta? Resposta: n\xe3o. H\xe1 exce\xe7\xe3o para sigilo previsto na lei brasileira ou na do Estado requerente.","Pergunta: quem \xe9 a autoridade central se ningu\xe9m foi designado? Resposta: o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es na aus\xeancia de designa\xe7\xe3o espec\xedfica."],x.s)
A.d0l=new B.a1(A.e_,["Coopera\xe7\xe3o entre pa\xedses com tratado, igualdade e autoridade central","A coopera\xe7\xe3o jur\xeddica internacional \xe9 regida por tratado de que o Brasil faz parte e observa devido processo legal, igualdade de tratamento, publicidade, autoridade central e transmiss\xe3o espont\xe2nea de informa\xe7\xf5es.","Sem tratado, a coopera\xe7\xe3o pode acontecer com base em reciprocidade manifestada por via diplom\xe1tica, mas reciprocidade n\xe3o \xe9 exigida para homologa\xe7\xe3o de senten\xe7a estrangeira. Nenhum ato pode contrariar ou produzir resultado incompat\xedvel com as normas fundamentais do Estado brasileiro. Se n\xe3o houver designa\xe7\xe3o espec\xedfica, o Minist\xe9rio da Justi\xe7a exerce as fun\xe7\xf5es de autoridade central, que recebe e transmite os pedidos.",A.cUJ,A.cVL,A.clI,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
A.cRn=w(["Regra: direito alheio em nome pr\xf3prio, n\xe3o. Quem pleiteia \xe9 o dono do direito.","Exce\xe7\xe3o autorizada: quando o ordenamento jur\xeddico permite, outra pessoa defende o direito em nome pr\xf3prio.","Isso \xe9 substitui\xe7\xe3o processual: o substituto entra como parte, mas o direito defendido \xe9 do substitu\xeddo.","Exemplos cl\xe1ssicos: sindicato pela categoria e associa\xe7\xe3o pelos associados, nos casos que a lei prev\xea.","O substitu\xeddo pode entrar junto: como assistente litisconsorcial, acompanhando a defesa do direito dele.","Boa inten\xe7\xe3o n\xe3o autoriza: amizade, parentesco ou indigna\xe7\xe3o, sem previs\xe3o no ordenamento, n\xe3o bastam."],x.s)
A.cAT=w(["Art. 18. Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico.","Par\xe1grafo \xfanico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial."],x.s)
A.c_l=w(["direito alheio: o direito que pertence a outra pessoa.","substitui\xe7\xe3o processual: defender em nome pr\xf3prio, com autoriza\xe7\xe3o da lei, o direito de outra pessoa.","substitu\xeddo: o dono do direito defendido pelo substituto.","assistente litisconsorcial: o substitu\xeddo que entra no processo ao lado do substituto para ajudar na defesa."],x.s)
A.cjL=w(["Direito alheio, dono pleiteia.","Em nome pr\xf3prio, s\xf3 o titular.","Boa inten\xe7\xe3o n\xe3o autoriza."],x.s)
A.cXg=new B.a1(A.bL,["Regra",A.cjL,"O dono decide pelo direito dele."],x.M)
A.cEY=w(["Autoriza\xe7\xe3o do ordenamento jur\xeddico.","Substitui\xe7\xe3o processual.","Sindicato e associa\xe7\xe3o nos casos da lei."],x.s)
A.cXI=new B.a1(A.bL,["Exce\xe7\xe3o",A.cEY,"Exce\xe7\xe3o escrita na lei."],x.M)
A.c_V=w(["Direito continua sendo dele.","Pode intervir no processo.","Entra como assistente litisconsorcial."],x.s)
A.cXR=new B.a1(A.bL,["Substitu\xeddo",A.c_V,"Ele acompanha a pr\xf3pria defesa."],x.M)
A.cwq=w([A.cXg,A.cXI,A.cXR],x.J)
A.cQx=w(["direito alheio n\xe3o","exce\xe7\xe3o com autoriza\xe7\xe3o","substitu\xeddo pode entrar"],x.s)
A.chg=w(["O direito pertence a outra pessoa","A lei autoriza algu\xe9m a defend\xea-lo","O substituto pleiteia em nome pr\xf3prio","O substitu\xeddo pode entrar como assistente"],x.s)
A.cdS=w(["Situa\xe7\xe3o","Pode pleitear?"],x.s)
A.c4E=w(["Amigo indignado, sem lei","N\xe3o, direito alheio"],x.s)
A.ckO=w(["Sindicato pela categoria","Sim, substitui\xe7\xe3o autorizada"],x.s)
A.c2Z=w(["Trabalhador substitu\xeddo","Pode entrar como assistente"],x.s)
A.cn5=w([A.c4E,A.ckO,A.c2Z],x.E)
A.cZA=new B.a1(A.c_,["Regra e exce\xe7\xe3o",A.cdS,A.cn5],x.M)
A.cUH=new B.a1(A.fI,["Entenda o art. 18: direito alheio s\xf3 com autoriza\xe7\xe3o","Ningu\xe9m poder\xe1 pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo poder\xe1 intervir como assistente litisconsorcial.",A.cRn,A.cAT,y.p,A.c_l,A.cwq,A.cQx,A.chg,A.cZA],x.M)
A.cgH=w(["horas extras cortadas","sindicato autorizado pela lei","Jorge entra como assistente"],x.s)
A.car=w(["A f\xe1brica corta as horas extras da categoria","Os trabalhadores t\xeam medo de processar sozinhos","O sindicato pleiteia em nome pr\xf3prio","Jorge interv\xe9m como assistente litisconsorcial"],x.s)
A.c9m=w(["Quem","Papel no processo"],x.s)
A.c2V=w(["Sindicato","Substituto, pleiteia em nome pr\xf3prio"],x.s)
A.cOn=w(["Jorge e colegas","Substitu\xeddos, donos do direito"],x.s)
A.crC=w(["Colega sem autoriza\xe7\xe3o","N\xe3o pode pleitear direito alheio"],x.s)
A.cIK=w([A.c2V,A.cOn,A.crC],x.E)
A.cYY=new B.a1(A.c_,["No caso do Jorge",A.c9m,A.cIK],x.M)
A.cVR=new B.a1(A.eC,["A f\xe1brica onde Jorge trabalha cortou as horas extras de toda a categoria sem pagar o que j\xe1 tinha sido trabalhado, e muitos colegas tinham medo de processar sozinhos e perder o emprego. O sindicato da categoria entrou com a a\xe7\xe3o em nome pr\xf3prio cobrando as horas extras de todos os trabalhadores, porque a Constitui\xe7\xe3o e a lei autorizam o sindicato a defender os direitos da categoria: \xe9 substitui\xe7\xe3o processual, o direito \xe9 dos trabalhadores, mas quem pleiteia \xe9 o sindicato. Jorge, um dos substitu\xeddos, pediu para intervir no processo como assistente litisconsorcial, juntando os cart\xf5es de ponto dele e acompanhando as audi\xeancias ao lado do sindicato. Quando um colega de outra f\xe1brica, sem autoriza\xe7\xe3o nenhuma, tentou cobrar em nome pr\xf3prio o direito dos vizinhos de bairro, o juiz n\xe3o aceitou: direito alheio em nome pr\xf3prio s\xf3 com autoriza\xe7\xe3o do ordenamento jur\xeddico, como o art. 18 estabelece.","O sindicato cobra as horas extras da categoria",A.cgH,A.car,A.cYY],x.M)
A.cQX=w(["Pergunta: posso pleitear o direito do meu amigo em nome pr\xf3prio porque ele autorizou de boca? Resposta: n\xe3o. A autoriza\xe7\xe3o precisa vir do ordenamento jur\xeddico, n\xe3o da amizade.","Pergunta: na substitui\xe7\xe3o processual, o direito passa a ser do substituto? Resposta: n\xe3o. O direito continua do substitu\xeddo, o substituto s\xf3 defende em nome pr\xf3prio.","Pergunta: o substitu\xeddo fica de fora do processo? Resposta: n\xe3o precisa. Ele pode intervir como assistente litisconsorcial.","Pergunta: sindicato defendendo a categoria \xe9 exemplo de substitui\xe7\xe3o processual? Resposta: sim, \xe9 um dos exemplos cl\xe1ssicos autorizados pelo ordenamento.","Pergunta: assistente litisconsorcial \xe9 o mesmo que testemunha? Resposta: n\xe3o. Ele \xe9 parte ao lado do substituto, defendendo o pr\xf3prio direito, n\xe3o s\xf3 contando o que viu."],x.s)
A.d0m=new B.a1(A.e_,["Direito dos outros, s\xf3 com autoriza\xe7\xe3o da lei","Ningu\xe9m pode pleitear direito alheio em nome pr\xf3prio, salvo quando autorizado pelo ordenamento jur\xeddico. Havendo substitui\xe7\xe3o processual, o substitu\xeddo pode intervir como assistente litisconsorcial.","A regra protege o dono do direito: s\xf3 ele decide se processa, quando e como. A exce\xe7\xe3o \xe9 a substitui\xe7\xe3o processual, quando a lei autoriza algu\xe9m a defender em nome pr\xf3prio o direito de outra pessoa, como o sindicato defendendo a categoria e a associa\xe7\xe3o defendendo os associados nos casos previstos. Quem substitui \xe9 parte no processo, mas o direito continua sendo do substitu\xeddo, que pode entrar ao lado dele como assistente litisconsorcial para acompanhar e ajudar na defesa do pr\xf3prio direito. Autoriza\xe7\xe3o de boca, amizade ou boa inten\xe7\xe3o n\xe3o substituem a autoriza\xe7\xe3o do ordenamento jur\xeddico.",A.cUH,A.cVR,A.cQX,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
A.c4C=w(["Tr\xeas territ\xf3rios: processos eleitorais, trabalhistas e administrativos podem receber a ajuda do CPC.","Na aus\xeancia de norma: o CPC s\xf3 entra onde a lei pr\xf3pria n\xe3o regulou aquele ponto. Sil\xeancio da lei especial \xe9 a porta de entrada.","Supletiva completa: falta a regra do ponto, o CPC empresta a dele para o processo andar.","Subsidi\xe1ria ajuda: a regra pr\xf3pria existe, mas n\xe3o resolve sozinha, e o CPC ajuda a interpretar e aplicar.","N\xe3o atropela a lei especial: onde a CLT, a lei eleitoral ou a lei administrativa t\xeam regra pr\xf3pria, \xe9 ela que manda.","Reserva, n\xe3o substituto: o CPC \xe9 o plano B do sistema, para nenhum processo ficar sem caminho por falta de regra."],x.s)
A.cap=w(["Art. 15. Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es deste C\xf3digo lhes ser\xe3o aplicadas supletiva e subsidiariamente."],x.s)
A.cAR=w(["aplica\xe7\xe3o supletiva: completar o que falta na lei pr\xf3pria com a regra do CPC.","aplica\xe7\xe3o subsidi\xe1ria: usar o CPC para ajudar a interpretar e aplicar a regra especial existente.","processo administrativo: o procedimento dentro da Administra\xe7\xe3o P\xfablica, como um recurso contra multa ou benef\xedcio negado.","lei especial: a norma pr\xf3pria daquele processo, como a CLT no trabalhista e o C\xf3digo Eleitoral no eleitoral."],x.s)
A.cf3=w(["Processo eleitoral sem regra do ponto.","Processo trabalhista com buraco na CLT.","Processo administrativo sem forma prevista."],x.s)
A.cXf=new B.a1(A.bL,["Onde entra",A.cf3,"S\xf3 na aus\xeancia de norma pr\xf3pria."],x.M)
A.ckb=w(["Supletiva, completando o que falta.","Subsidi\xe1ria, ajudando a interpretar.","Sem atropelar a lei especial."],x.s)
A.cXa=new B.a1(A.bL,["Como entra",A.ckb,"Reserva que completa, n\xe3o substitui."],x.M)
A.c3w=w(["Regra pr\xf3pria existente continua mandando.","CPC n\xe3o muda prazo da CLT por vontade.","Compatibilidade com o processo especial."],x.s)
A.cX9=new B.a1(A.bL,["Limite",A.c3w,"Ajuda s\xf3 onde cabe."],x.M)
A.ck9=w([A.cXf,A.cXa,A.cX9],x.J)
A.cmG=w(["na aus\xeancia de regra","supletiva e subsidi\xe1ria","n\xe3o atropela a lei especial"],x.s)
A.cdC=w(["O processo especial silencia num ponto","N\xe3o h\xe1 norma pr\xf3pria para aquilo","O CPC empresta a regra dele","O processo anda sem atropelar a lei especial"],x.s)
A.c5r=w(["Jeito","O que faz"],x.s)
A.cb4=w(["Supletiva","Completa a regra que falta"],x.s)
A.cyk=w(["Subsidi\xe1ria","Ajuda a interpretar a que existe"],x.s)
A.cPe=w(["Lei especial com regra","\xc9 ela que vale, CPC n\xe3o entra"],x.s)
A.cm3=w([A.cb4,A.cyk,A.cPe],x.E)
A.cYT=new B.a1(A.c_,["Supletiva e subsidi\xe1ria",A.c5r,A.cm3],x.M)
A.cUN=new B.a1(A.fI,["Entenda o art. 15: o CPC como reserva dos outros processos","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, o CPC se aplica supletiva e subsidiariamente.",A.c4C,A.cap,y.g,A.cAR,A.ck9,A.cmG,A.cdC,A.cYT],x.M)
A.cxe=w(["multa da prefeitura","lei municipal sem intima\xe7\xe3o","CPC completando o buraco"],x.s)
A.cfS=w(["S\xf4nia recorre da multa no processo administrativo","A lei municipal n\xe3o regula a intima\xe7\xe3o","A servidora aplica a intima\xe7\xe3o do CPC supletivamente","S\xf4nia se defende a tempo e a multa cai"],x.s)
A.af6=w(["Ponto","Regra aplicada"],x.s)
A.ct5=w(["Prazo do recurso","Lei municipal, regra pr\xf3pria"],x.s)
A.cbd=w(["Forma da intima\xe7\xe3o","CPC, de forma supletiva"],x.s)
A.cFo=w(["Resultado","Defesa a tempo, multa anulada"],x.s)
A.cga=w([A.ct5,A.cbd,A.cFo],x.E)
A.cZc=new B.a1(A.c_,["No caso da S\xf4nia",A.af6,A.cga],x.M)
A.cVD=new B.a1(A.eC,["S\xf4nia recebeu uma multa da prefeitura por uma placa na fachada da sua papelaria e entrou com recurso no processo administrativo municipal. A lei do munic\xedpio regulava o recurso e o prazo, mas n\xe3o dizia nada sobre como ela seria intimada da decis\xe3o nem sobre o que acontecia se a intima\xe7\xe3o fosse feita para endere\xe7o errado. A servidora que cuidava do caso aplicou, nesse buraco, as regras de intima\xe7\xe3o do CPC, de forma supletiva: intima\xe7\xe3o no endere\xe7o certo, com prazo contado do jeito do C\xf3digo. S\xf4nia foi intimada corretamente, apresentou a defesa a tempo e a multa caiu porque a placa estava regular. O prazo do recurso continuou sendo o da lei municipal, porque ali havia regra pr\xf3pria. O CPC s\xf3 emprestou a regra onde a lei do processo administrativo silenciava, como o art. 15 permite.","S\xf4nia, a multa da placa e a regra emprestada",A.cxe,A.cfS,A.cZc],x.M)
A.cpR=w(["Pergunta: o CPC substitui a CLT no processo trabalhista? Resposta: n\xe3o. Ele s\xf3 entra na aus\xeancia de norma trabalhista, de forma supletiva e subsidi\xe1ria.","Pergunta: supletiva e subsidi\xe1ria s\xe3o a mesma coisa? Resposta: n\xe3o. Supletiva completa a regra que falta, subsidi\xe1ria ajuda a interpretar a que existe.","Pergunta: onde a lei eleitoral tem regra pr\xf3pria, o CPC pode trocar por outra? Resposta: n\xe3o. Havendo norma pr\xf3pria, \xe9 ela que vale e o CPC n\xe3o atropela.","Pergunta: processo administrativo tamb\xe9m pode receber regra do CPC? Resposta: sim. O art. 15 cita eleitorais, trabalhistas e administrativos.","Pergunta: o CPC entra mesmo havendo regra especial clara sobre o ponto? Resposta: n\xe3o. A porta de entrada \xe9 a aus\xeancia de norma que regule aquele ponto."],x.s)
A.d0n=new B.a1(A.e_,["Onde falta regra, o CPC empresta a dele","Na aus\xeancia de normas que regulem processos eleitorais, trabalhistas ou administrativos, as disposi\xe7\xf5es do CPC se aplicam de forma supletiva e subsidi\xe1ria.","Supletiva \xe9 completar o que falta: a lei pr\xf3pria existe, mas n\xe3o cuidou de um ponto, e o CPC preenche o buraco. Subsidi\xe1ria \xe9 ajudar a interpretar e aplicar a regra que existe, quando ela n\xe3o resolve sozinha. O CPC n\xe3o atropela a lei eleitoral, a CLT ou a lei do processo administrativo: onde elas t\xeam regra pr\xf3pria, \xe9 ela que vale. Ele entra como reserva, para o processo n\xe3o ficar sem caminho quando a norma especial silencia, como numa intima\xe7\xe3o, num prazo ou numa forma de prova n\xe3o previstos.",A.cUN,A.cVD,A.cpR,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
A.c1w=w(["Regra da casa: processo civil julgado no Brasil anda pelas normas processuais brasileiras, do primeiro ato at\xe9 o recurso.","Vale com estrangeiro no meio: empresa de outro pa\xeds, contrato assinado fora ou bem no exterior n\xe3o mudam, sozinhos, a regra do processo daqui.","Exce\xe7\xe3o tem endere\xe7o certo: s\xf3 disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte afasta a regra brasileira.","Espec\xedfica quer dizer sobre aquele ponto: o tratado pode cuidar da cita\xe7\xe3o no exterior ou da prova colhida fora, e o resto do processo continua pelo CPC.","Cl\xe1usula do contrato n\xe3o \xe9 tratado: as partes podem escolher muita coisa no neg\xf3cio, mas n\xe3o trocam a lei processual do juiz brasileiro por vontade pr\xf3pria.","Se n\xe3o h\xe1 tratado sobre o ponto, aplica o CPC inteiro, sem importar prazo, forma ou recurso de outro pa\xeds."],x.s)
A.c8W=w(["Art. 13. A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas previstas em tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte."],x.s)
A.cCp=w(["jurisdi\xe7\xe3o civil: o poder de julgar as causas civis, exercido pelos ju\xedzes e tribunais brasileiros.","normas processuais brasileiras: as regras de como o processo anda aqui, CPC e leis processuais do Brasil.","tratado, conven\xe7\xe3o ou acordo internacional: compromisso firmado entre pa\xedses, que o Brasil assinou e incorporou.","disposi\xe7\xe3o espec\xedfica: a regra do tratado sobre aquele ponto exato do processo, n\xe3o uma autoriza\xe7\xe3o geral para usar lei estrangeira."],x.s)
A.czL=w(["Cita\xe7\xe3o, prazos e provas pelo CPC.","Audi\xeancia e recursos pela lei brasileira.","Vale com parte estrangeira no processo."],x.s)
A.cXN=new B.a1(A.bL,["Regra geral",A.czL,"Quem julga aqui, conduz pela regra daqui."],x.M)
A.cmD=w(["Tratado, conven\xe7\xe3o ou acordo internacional.","Brasil precisa ser parte do compromisso.","S\xf3 no ponto espec\xedfico que ele regula."],x.s)
A.cXd=new B.a1(A.bL,["Exce\xe7\xe3o",A.cmD,"Exce\xe7\xe3o assinada entre pa\xedses, n\xe3o inventada."],x.M)
A.cnP=w(["Costume ou prazo de outro pa\xeds.","Cl\xe1usula solta escolhendo lei processual estrangeira.","Vontade de uma das partes."],x.s)
A.cXM=new B.a1(A.bL,["N\xe3o afasta",A.cnP,"Contrato n\xe3o vira tratado."],x.M)
A.cgh=w([A.cXN,A.cXd,A.cXM],x.J)
A.c0o=w(["regra brasileira","tratado espec\xedfico afasta","cl\xe1usula n\xe3o \xe9 tratado"],x.s)
A.caX=w(["A causa \xe9 julgada no Brasil","O processo anda pelas normas brasileiras","H\xe1 tratado espec\xedfico sobre um ponto","S\xf3 esse ponto segue o tratado"],x.s)
A.cPr=w(["Situa\xe7\xe3o","O que vale"],x.s)
A.c8R=w(["Processo civil no Brasil","Normas processuais brasileiras"],x.s)
A.cfj=w(["Tratado espec\xedfico do Brasil","A disposi\xe7\xe3o do tratado naquele ponto"],x.s)
A.ck8=w(["Cl\xe1usula do contrato","N\xe3o troca a lei do processo"],x.s)
A.cbK=w([A.c8R,A.cfj,A.ck8],x.E)
A.cZk=new B.a1(A.c_,["Regra e exce\xe7\xe3o",A.cPr,A.cbK],x.M)
A.cUz=new B.a1(A.fI,["Entenda o art. 13: a regra do processo \xe9 a brasileira","A jurisdi\xe7\xe3o civil ser\xe1 regida pelas normas processuais brasileiras, ressalvadas as disposi\xe7\xf5es espec\xedficas de tratados, conven\xe7\xf5es ou acordos internacionais de que o Brasil seja parte.",A.c1w,A.c8W,y.g,A.cCp,A.cgh,A.c0o,A.caX,A.cZk],x.M)
A.cO1=w(["m\xe1quinas que n\xe3o chegaram","prazo alem\xe3o recusado","cita\xe7\xe3o por conven\xe7\xe3o"],x.s)
A.c85=w(["Beatriz paga metade e as m\xe1quinas n\xe3o chegam","Ela processa a fornecedora alem\xe3 no Brasil","A empresa pede a lei processual alem\xe3","O juiz aplica o CPC e cita pela conven\xe7\xe3o"],x.s)
A.cpo=w(["Prazos e provas","Normas brasileiras"],x.s)
A.cs9=w(["Cita\xe7\xe3o na Alemanha","Conven\xe7\xe3o internacional"],x.s)
A.cpd=w(["Contrato assinado fora","N\xe3o muda a regra do processo"],x.s)
A.cFA=w([A.cpo,A.cs9,A.cpd],x.E)
A.cYZ=new B.a1(A.c_,["No caso da Beatriz",A.af6,A.cFA],x.M)
A.cVM=new B.a1(A.eC,["Beatriz tem uma importadora em S\xe3o Paulo e comprou m\xe1quinas de uma fornecedora alem\xe3, pagando metade adiantada. As m\xe1quinas nunca chegaram e Beatriz processou a empresa alem\xe3 no Brasil, pedindo o dinheiro de volta e o preju\xedzo dos pedidos parados. A fornecedora respondeu dizendo que, como o contrato foi assinado na Alemanha, o processo deveria seguir os prazos e as formas da lei alem\xe3. O juiz n\xe3o aceitou: a causa est\xe1 sendo julgada pela jurisdi\xe7\xe3o civil brasileira, ent\xe3o cita\xe7\xe3o, prazos, provas e recursos seguem as normas processuais brasileiras. Para citar a empresa l\xe1 na Alemanha, o juiz usou o caminho de coopera\xe7\xe3o previsto em conven\xe7\xe3o internacional de que o Brasil \xe9 parte, porque nesse ponto espec\xedfico existe disposi\xe7\xe3o de tratado. O resto do processo inteiro continuou andando pelo CPC, como manda o art. 13.","Beatriz cobra a fornecedora alem\xe3 no Brasil",A.cO1,A.c85,A.cYZ],x.M)
A.cNC=w(["Pergunta: contrato assinado em outro pa\xeds faz o processo brasileiro seguir a lei processual de l\xe1? Resposta: n\xe3o. A jurisdi\xe7\xe3o civil \xe9 regida pelas normas processuais brasileiras.","Pergunta: qualquer tratado afasta o CPC inteiro? Resposta: n\xe3o. S\xf3 a disposi\xe7\xe3o espec\xedfica do tratado sobre aquele ponto, e o Brasil precisa ser parte dele.","Pergunta: as partes podem escolher no contrato a lei processual estrangeira para o juiz brasileiro? Resposta: n\xe3o. Cl\xe1usula do contrato n\xe3o \xe9 tratado e n\xe3o troca a regra do processo daqui.","Pergunta: empresa estrangeira r\xe9 no Brasil recebe prazos diferentes dos da parte brasileira? Resposta: n\xe3o. O processo anda pelas mesmas normas brasileiras para os dois lados.","Pergunta: citar pessoa que mora fora pode seguir conven\xe7\xe3o internacional? Resposta: sim. \xc9 o exemplo cl\xe1ssico da exce\xe7\xe3o do art. 13, disposi\xe7\xe3o espec\xedfica de tratado de que o Brasil \xe9 parte."],x.s)
A.d0o=new B.a1(A.e_,["Processo no Brasil segue a regra brasileira","A jurisdi\xe7\xe3o civil brasileira \xe9 regida pelas normas processuais do Brasil. S\xf3 foge disso a disposi\xe7\xe3o espec\xedfica de tratado, conven\xe7\xe3o ou acordo internacional de que o Brasil seja parte.","Isso vale mesmo quando a briga envolve empresa ou pessoa de outro pa\xeds, contrato assinado fora ou dinheiro vindo do exterior. Quem julga aqui dentro conduz o processo pelo CPC e pelas leis processuais brasileiras: cita\xe7\xe3o, prazos, provas, audi\xeancia e recursos seguem a regra da casa. A exce\xe7\xe3o n\xe3o \xe9 qualquer costume estrangeiro nem cl\xe1usula solta do contrato. \xc9 preciso um tratado, conven\xe7\xe3o ou acordo internacional assinado pelo Brasil tratando daquele ponto espec\xedfico, como acontece com a cita\xe7\xe3o de pessoa que mora fora ou com a coopera\xe7\xe3o entre pa\xedses.",A.cUz,A.cVM,A.cNC,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
A.cyV=w(["Alimentos, primeira porta: o credor, quem deve receber, tem domic\xedlio ou resid\xeancia no Brasil.","Alimentos, segunda porta: o r\xe9u mant\xe9m v\xednculos no Brasil, como bens, renda ou benef\xedcios econ\xf4micos.","Consumo: rela\xe7\xe3o de consumo com consumidor domiciliado ou residente no Brasil \xe9 julgada aqui.","Submiss\xe3o expressa: as partes escrevem no contrato que aceitam a jurisdi\xe7\xe3o brasileira.","Submiss\xe3o t\xe1cita: as partes aceitam pelo comportamento, sem escrever, como o r\xe9u que se defende sem contestar a jurisdi\xe7\xe3o.","O art. 22 soma ao art. 21: s\xe3o portas a mais, n\xe3o substituem as tr\xeas liga\xe7\xf5es anteriores."],x.s)
A.ciO=w(["Art. 22. Compete, ainda, \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es:","I - de alimentos, quando:","a) o credor tiver domic\xedlio ou resid\xeancia no Brasil;","b) o r\xe9u mantiver v\xednculos no Brasil, tais como posse ou propriedade de bens, recebimento de renda ou obten\xe7\xe3o de benef\xedcios econ\xf4micos;","II - decorrentes de rela\xe7\xf5es de consumo, quando o consumidor tiver domic\xedlio ou resid\xeancia no Brasil;","III - em que as partes, expressa ou tacitamente, se submeterem \xe0 jurisdi\xe7\xe3o nacional."],x.s)
A.cnD=w(["credor de alimentos: quem tem direito de receber a pens\xe3o, como o filho ou o ex-c\xf4njuge necessitado.","v\xednculos no Brasil: bens, renda ou benef\xedcios econ\xf4micos que o r\xe9u mant\xe9m aqui.","rela\xe7\xe3o de consumo: compra ou servi\xe7o entre consumidor e fornecedor.","submiss\xe3o t\xe1cita: aceita\xe7\xe3o da jurisdi\xe7\xe3o pelo comportamento, sem declara\xe7\xe3o escrita."],x.s)
A.c5A=w(["Credor no Brasil.","Ou r\xe9u com v\xednculos aqui.","Bens, renda ou benef\xedcios."],x.s)
A.cXs=new B.a1(A.bL,["Alimentos",A.c5A,"Quem precisa receber fica protegido."],x.M)
A.cEZ=w(["Consumidor no Brasil.","Domic\xedlio ou resid\xeancia aqui.","Fornecedor pode ser de fora."],x.s)
A.cXE=new B.a1(A.bL,["Consumo",A.cEZ,"O consumidor n\xe3o precisa viajar para processar."],x.M)
A.cCG=w(["Expressa, escrita no contrato.","T\xe1cita, pelo comportamento.","Partes aceitam o juiz daqui."],x.s)
A.cXn=new B.a1(A.bL,["Submiss\xe3o",A.cCG,"Quem aceita, responde aqui."],x.M)
A.cJ6=w([A.cXs,A.cXE,A.cXn],x.J)
A.ch1=w(["credor de alimentos no Brasil","consumidor no Brasil","submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional"],x.s)
A.cvq=w(["Surge alimentos, consumo ou aceita\xe7\xe3o das partes","O credor ou o consumidor est\xe1 no Brasil","Ou o r\xe9u mant\xe9m v\xednculos e aceita a jurisdi\xe7\xe3o","O juiz brasileiro processa e julga"],x.s)
A.cF4=w(["Frente","Liga\xe7\xe3o com o Brasil"],x.s)
A.cAV=w(["Alimentos","Credor aqui ou r\xe9u com v\xednculos aqui"],x.s)
A.c35=w(["Consumo","Consumidor domiciliado ou residente aqui"],x.s)
A.c7L=w(["Submiss\xe3o","Partes aceitam, expressa ou tacitamente"],x.s)
A.c_W=w([A.cAV,A.c35,A.c7L],x.E)
A.cZd=new B.a1(A.c_,["As tr\xeas frentes do art. 22",A.cF4,A.c_W],x.M)
A.cUO=new B.a1(A.fI,["Entenda o art. 22: alimentos, consumo e aceita\xe7\xe3o das partes","Alimentos com credor no Brasil ou r\xe9u com v\xednculos aqui, consumo com consumidor no Brasil e submiss\xe3o das partes trazem o caso para c\xe1.",A.cyV,A.ciO,y.o,A.cnD,A.cJ6,A.ch1,A.cvq,A.cZd],x.M)
A.chZ=w(["filho de sete anos","pai morando em Portugal","apartamento alugado aqui"],x.s)
A.cHk=w(["O pai para de pagar a pens\xe3o do filho","Juliana e o filho moram em Belo Horizonte","O pai mant\xe9m renda de aluguel no Brasil","O juiz brasileiro fixa e cobra a pens\xe3o"],x.s)
A.cpY=w(["Porta do art. 22","Como se abre"],x.s)
A.cmM=w(["Credor no Brasil","Juliana e o filho moram aqui"],x.s)
A.cbH=w(["V\xednculo do r\xe9u","Renda do apartamento alugado"],x.s)
A.cLl=w(["Resultado","Alimentos julgados no Brasil"],x.s)
A.clH=w([A.cmM,A.cbH,A.cLl],x.E)
A.cZx=new B.a1(A.c_,["No caso da Juliana",A.cpY,A.clH],x.M)
A.cVI=new B.a1(A.eC,["Juliana mora em Belo Horizonte com o filho de sete anos, e o pai da crian\xe7a foi morar em Portugal depois da separa\xe7\xe3o, parando de pagar a pens\xe3o combinada. Ele mant\xe9m um apartamento alugado em Belo Horizonte, de onde recebe renda todo m\xeas. Juliana entrou com a a\xe7\xe3o de alimentos no Brasil: ela e o filho, credores dos alimentos, t\xeam domic\xedlio aqui, e o pai ainda mant\xe9m v\xednculo econ\xf4mico no pa\xeds com o aluguel do apartamento. O juiz brasileiro fixou a pens\xe3o e determinou o desconto sobre a renda do im\xf3vel, exatamente pelas duas portas do inciso I do art. 22, sem Juliana precisar processar em Portugal.","Juliana pede alimentos do pai que mora fora",A.chZ,A.cHk,A.cZx],x.M)
A.c47=w(["Pergunta: pai morando fora s\xf3 pode ser cobrado alimentos no pa\xeds dele? Resposta: n\xe3o. Credor com domic\xedlio ou resid\xeancia no Brasil pode pedir aqui.","Pergunta: r\xe9u sem morar aqui, mas com bens e renda no Brasil, responde por alimentos aqui? Resposta: sim. V\xednculos como posse de bens e recebimento de renda abrem a porta.","Pergunta: consumidor no Brasil precisa processar fornecedor estrangeiro fora do pa\xeds? Resposta: n\xe3o. Rela\xe7\xe3o de consumo com consumidor domiciliado ou residente aqui \xe9 julgada no Brasil.","Pergunta: submiss\xe3o \xe0 jurisdi\xe7\xe3o nacional precisa ser escrita? Resposta: n\xe3o. Pode ser expressa ou t\xe1cita, pelo comportamento das partes.","Pergunta: o art. 22 substitui as hip\xf3teses do art. 21? Resposta: n\xe3o. Ele acrescenta portas novas, como diz o compete, ainda."],x.s)
A.d0p=new B.a1(A.e_,["Alimentos, consumo e submiss\xe3o tamb\xe9m v\xeam para o Brasil","Compete ainda \xe0 autoridade judici\xe1ria brasileira julgar alimentos quando o credor tiver domic\xedlio ou resid\xeancia no Brasil ou o r\xe9u mantiver v\xednculos aqui, rela\xe7\xf5es de consumo com consumidor no Brasil e causas em que as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional.","O art. 22 amplia o art. 21 em tr\xeas frentes. Nos alimentos, protege quem precisa receber: credor morando no Brasil pode pedir aqui, e r\xe9u com bens, renda ou benef\xedcios no Brasil tamb\xe9m responde aqui. No consumo, o consumidor domiciliado ou residente no Brasil processa aqui, mesmo contra fornecedor de fora. E se as partes se submeterem \xe0 jurisdi\xe7\xe3o nacional, expressa ou tacitamente, o juiz brasileiro julga porque elas aceitaram.",A.cUO,A.cVI,A.c47,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
A.c9e=w(["Vale para todo mundo: autor, r\xe9u, advogado, testemunha, perito, oficial de justi\xe7a e juiz. Ningu\xe9m fica de fora da regra.","Falar a verdade dos fatos: inventar hist\xf3ria, alterar documento ou afirmar o que sabe ser falso quebra a boa-f\xe9.","N\xe3o esconder o jogo: omitir documento decisivo, esconder endere\xe7o da outra parte ou segurar informa\xe7\xe3o para surpreender no fim \xe9 jogo sujo.","N\xe3o contradizer a pr\xf3pria conduta: quem aceitou um acordo, recebeu o dinheiro ou criou uma confian\xe7a n\xe3o pode voltar atr\xe1s s\xf3 para prejudicar o outro lado.","N\xe3o usar o processo como arma: entrar com a\xe7\xe3o ou recurso s\xf3 para atrasar, cansar ou chantagear a outra parte \xe9 abuso do direito de processar.","Quem quebra paga: o juiz pode anular o ato feito de m\xe1-f\xe9, aplicar multa, condenar a indenizar o preju\xedzo e at\xe9 desconsiderar a prova obtida com truque."],x.s)
A.cvB=w(["Art. 5\xba. Aquele que de qualquer forma participa do processo deve comportar-se de acordo com a boa-f\xe9."],x.s)
A.ct1=w(["boa-f\xe9 processual: honestidade e lealdade na conduta dentro do processo, mesmo quando a pessoa est\xe1 defendendo o pr\xf3prio interesse.","litig\xe2ncia de m\xe1-f\xe9: o uso desonesto do processo, como mentir, esconder prova ou recorrer s\xf3 para atrasar, punido com multa e indeniza\xe7\xe3o.","comportamento contradit\xf3rio: dizer ou fazer uma coisa, criar confian\xe7a no outro lado e depois agir ao contr\xe1rio para tirar vantagem.","abuso processual: usar um direito que existe, como recorrer, com a finalidade escondida de prejudicar ou atrasar."],x.s)
A.cMf=w(["Autor e r\xe9u, com seus advogados.","Testemunha, perito e oficial de justi\xe7a.","O juiz tamb\xe9m age com lealdade."],x.s)
A.cYe=new B.a1(A.eD,[A.cMf,"De qualquer forma participa, de qualquer forma deve boa-f\xe9.","Quem deve"],x.M)
A.cLm=w(["Mentir, falsificar e esconder documento decisivo.","Criar tumulto, atrasar e chantagear com o processo.","Voltar atr\xe1s depois de criar confian\xe7a no outro lado."],x.s)
A.cYg=new B.a1(A.eD,[A.cLm,"Defender o pr\xf3prio lado pode, jogar sujo n\xe3o.","O que pro\xedbe"],x.M)
A.cno=w(["O ato feito com truque pode ser anulado.","Multa e indeniza\xe7\xe3o pelo preju\xedzo causado.","A prova obtida de m\xe1-f\xe9 perde a for\xe7a."],x.s)
A.cY6=new B.a1(A.eD,[A.cno,"A desonestidade sai mais cara que a derrota honesta.","Se quebrar"],x.M)
A.c50=w([A.cYe,A.cYg,A.cY6],x.J)
A.ccx=w(["boa-f\xe9 de todos","nada de mentir ou esconder","quem quebra paga"],x.s)
A.c59=w(["A pessoa participa do processo","Age com honestidade e lealdade","Sem mentira, truque ou abuso","Ato desonesto pode ser punido"],x.s)
A.c88=w(["Conduta","Resultado"],x.s)
A.c3D=w(["Defender o pr\xf3prio lado","Permitido, com firmeza"],x.s)
A.c8f=w(["Mentir e esconder documento","Quebra a boa-f\xe9"],x.s)
A.cao=w(["Litig\xe2ncia de m\xe1-f\xe9","Multa e indeniza\xe7\xe3o"],x.s)
A.c69=w([A.c3D,A.c8f,A.cao],x.E)
A.cYS=new B.a1(A.c_,["Jogo limpo e jogo sujo",A.c88,A.c69],x.M)
A.cUD=new B.a1(A.fI,["Entenda o art. 5: honestidade de todos, o tempo todo","Toda pessoa que participa do processo, de qualquer forma, deve se comportar de acordo com a boa-f\xe9, sem truque, sem mentira e sem abuso.",A.c9e,A.cvB,y.d,A.ct1,A.c50,A.ccx,A.c59,A.cYS],x.M)
A.cRy=w(["recibo escondido","cobran\xe7a em dobro","multa por m\xe1-f\xe9"],x.s)
A.ccI=w(["Renata recebe o notebook e assina o recibo","Ela cobra os mesmos R$ 1.900 escondendo o recibo","Felipe mostra o recibo e a conversa de agradecimento","O juiz nega o pedido e pune a m\xe1-f\xe9"],x.s)
A.ci6=w(["Pe\xe7a","O que provou"],x.s)
A.cmZ=w(["Recibo assinado","Notebook entregue funcionando"],x.s)
A.c5a=w(["Ordem de servi\xe7o sozinha","Hist\xf3ria incompleta e enganosa"],x.s)
A.cCz=w(["Senten\xe7a","Pedido negado, multa e custas"],x.s)
A.cik=w([A.cmZ,A.c5a,A.cCz],x.E)
A.cZo=new B.a1(A.c_,["No caso da Renata",A.ci6,A.cik],x.M)
A.cVU=new B.a1(A.eC,["Renata levou o notebook para a assist\xeancia de Felipe, pagou R$ 1.900 pelo conserto e recebeu o aparelho funcionando, com recibo assinado pelos dois. Meses depois, brigada com Felipe por outro motivo, Renata entrou com uma a\xe7\xe3o cobrando os mesmos R$ 1.900, dizendo que nunca tinha recebido o notebook de volta, e juntou s\xf3 a ordem de servi\xe7o, escondendo o recibo de entrega. Felipe apresentou o recibo assinado por ela e a conversa em que Renata agradece pelo conserto. O juiz negou o pedido, reconheceu que Renata alterou a verdade dos fatos e escondeu documento decisivo, e a condenou por litig\xe2ncia de m\xe1-f\xe9, com multa e pagamento das custas. Renata podia ter cobrado qualquer direito verdadeiro que tivesse contra Felipe. O que o art. 5 pro\xedbe \xe9 usar o processo com mentira e documento escondido para tentar receber duas vezes.","Renata cobra duas vezes o mesmo conserto",A.cRy,A.ccI,A.cZo],x.M)
A.cta=w(["Pergunta: a boa-f\xe9 do art. 5 vale s\xf3 para autor e r\xe9u? Resposta: n\xe3o. Vale para aquele que de qualquer forma participa do processo, incluindo advogado, testemunha, perito e juiz.","Pergunta: defender o pr\xf3prio interesse com firmeza quebra a boa-f\xe9? Resposta: n\xe3o. Cada lado pode argumentar, provar e recorrer. O que quebra \xe9 mentir, esconder, atrasar de prop\xf3sito e abusar.","Pergunta: esconder um documento que prejudica o pr\xf3prio caso \xe9 permitido? Resposta: n\xe3o, quando o documento \xe9 decisivo e a omiss\xe3o serve para enganar o juiz e a outra parte, h\xe1 quebra da boa-f\xe9.","Pergunta: boa-f\xe9 processual \xe9 s\xf3 uma recomenda\xe7\xe3o moral, sem puni\xe7\xe3o? Resposta: n\xe3o. A quebra pode gerar anula\xe7\xe3o do ato, multa por litig\xe2ncia de m\xe1-f\xe9 e indeniza\xe7\xe3o do preju\xedzo.","Pergunta: quem aceitou um acordo e recebeu o dinheiro pode depois cobrar de novo alegando que mudou de ideia? Resposta: n\xe3o. Voltar atr\xe1s depois de criar confian\xe7a no outro lado \xe9 comportamento contradit\xf3rio e fere a boa-f\xe9."],x.s)
A.d0q=new B.a1(A.e_,["No processo, ningu\xe9m pode jogar sujo","Quem entra num processo tem que agir com honestidade e lealdade do come\xe7o ao fim. Vale para quem cobra, para quem se defende, para o advogado, para a testemunha e tamb\xe9m para o juiz.","Boa-f\xe9 aqui n\xe3o \xe9 s\xf3 n\xe3o mentir na cara dura. \xc9 tamb\xe9m n\xe3o esconder documento que muda o caso, n\xe3o inventar endere\xe7o para a outra parte n\xe3o se defender, n\xe3o pedir de novo o que j\xe1 recebeu e n\xe3o mudar de posi\xe7\xe3o s\xf3 para atrapalhar depois de ter criado uma confian\xe7a no outro lado. Quem quebra essa regra pode ter o ato anulado, pagar multa e indenizar o preju\xedzo que causou, como acontece na litig\xe2ncia de m\xe1-f\xe9.",A.cUD,A.cVU,A.cta,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
A.c6e=w(["Contrato internacional: a rela\xe7\xe3o atravessa fronteiras, como empresa brasileira comprando de fornecedor estrangeiro.","Cl\xe1usula de elei\xe7\xe3o de foro: as partes escrevem onde as brigas do contrato ser\xe3o julgadas.","Foro exclusivo estrangeiro: o contrato aponta s\xf3 o tribunal de outro pa\xeds, sem alternativa brasileira.","R\xe9u argui na contesta\xe7\xe3o: ele precisa levantar a cl\xe1usula na defesa, no momento pr\xf3prio.","Exce\xe7\xe3o da compet\xeancia exclusiva: im\xf3vel, heran\xe7a e partilha de bens no Brasil continuam s\xf3 com juiz brasileiro.","Regras do art. 63: a cl\xe1usula tamb\xe9m precisa respeitar os par\xe1grafos 1\xba a 4\xba daquele artigo."],x.s)
A.c_o=w(["Art. 25. N\xe3o compete \xe0 autoridade judici\xe1ria brasileira o processamento e o julgamento da a\xe7\xe3o quando houver cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o.","\xa7 1\xba N\xe3o se aplica o disposto no caput \xe0s hip\xf3teses de compet\xeancia internacional exclusiva previstas neste Cap\xedtulo.","\xa7 2\xba Aplica-se \xe0 hip\xf3tese do caput o art. 63, \xa7\xa7 1\xba a 4\xba."],x.s)
A.c9x=w(["foro: o lugar e o tribunal onde a causa deve ser julgada.","cl\xe1usula de elei\xe7\xe3o de foro: a parte do contrato em que as partes escolhem onde processar.","contesta\xe7\xe3o: a defesa apresentada pelo r\xe9u no processo.","compet\xeancia internacional exclusiva: mat\xe9ria que s\xf3 o juiz brasileiro pode julgar."],x.s)
A.cpq=w(["Contrato internacional.","Foro estrangeiro exclusivo.","Escolha escrita pelas partes."],x.s)
A.cXl=new B.a1(A.bL,["A cl\xe1usula",A.cpq,"O combinado aponta para fora."],x.M)
A.clO=w(["R\xe9u argui a cl\xe1usula.","Argui\xe7\xe3o na contesta\xe7\xe3o.","Sem argui\xe7\xe3o, a trava n\xe3o opera igual."],x.s)
A.cXU=new B.a1(A.bL,["O momento",A.clO,"A defesa precisa levantar o ponto."],x.M)
A.cON=w(["Compet\xeancia exclusiva fica no Brasil.","Im\xf3vel e partilha daqui n\xe3o saem.","Art. 63 tamb\xe9m se aplica."],x.s)
A.cX3=new B.a1(A.bL,["O limite",A.cON,"Nem toda causa pode ser exportada."],x.M)
A.cMT=w([A.cXl,A.cXU,A.cX3],x.J)
A.ccw=w(["foro exclusivo estrangeiro","r\xe9u argui na contesta\xe7\xe3o","compet\xeancia exclusiva fica"],x.s)
A.c5k=w(["As partes assinam contrato internacional","O contrato elege foro estrangeiro exclusivo","O r\xe9u argui a cl\xe1usula na contesta\xe7\xe3o","O juiz brasileiro reconhece a incompet\xeancia"],x.s)
A.cip=w(["Requisito","Efeito"],x.s)
A.c0l=w(["Cl\xe1usula exclusiva estrangeira","Foro combinado fica fora"],x.s)
A.cAg=w(["Argui\xe7\xe3o na contesta\xe7\xe3o","R\xe9u levanta a cl\xe1usula a tempo"],x.s)
A.ce2=w(["Compet\xeancia exclusiva brasileira","Cl\xe1usula n\xe3o afasta o juiz daqui"],x.s)
A.cJx=w([A.c0l,A.cAg,A.ce2],x.E)
A.cZw=new B.a1(A.c_,["Quando o Brasil sai da causa",A.cip,A.cJx],x.M)
A.cUK=new B.a1(A.fI,["Entenda o art. 25: a escolha do foro estrangeiro afasta o juiz brasileiro","Cl\xe1usula exclusiva estrangeira em contrato internacional, arguida pelo r\xe9u na contesta\xe7\xe3o, retira a causa da autoridade judici\xe1ria brasileira.",A.c6e,A.c_o,y.o,A.c9x,A.cMT,A.ccw,A.c5k,A.cZw],x.M)
A.ch3=w(["contrato internacional","foro exclusivo estrangeiro","cl\xe1usula arguida na contesta\xe7\xe3o"],x.s)
A.c9g=w(["Helena compra m\xe1quinas de fornecedor europeu","O contrato escolhe Amsterd\xe3 como foro exclusivo","Ela processa no Brasil e o r\xe9u contesta","O juiz brasileiro afasta a causa daqui"],x.s)
A.caL=w(["Cl\xe1usula em contrato internacional","Foro estrangeiro escolhido"],x.s)
A.cas=w(["R\xe9u argui na contesta\xe7\xe3o","Requisito do art. 25 cumprido"],x.s)
A.c7d=w(["Sem compet\xeancia exclusiva","A\xe7\xe3o segue no foro escolhido"],x.s)
A.cqu=w([A.caL,A.cas,A.c7d],x.E)
A.cYL=new B.a1(A.c_,["No caso da Helena",A.abp,A.cqu],x.M)
A.cVQ=new B.a1(A.eC,["Helena dirige uma importadora em S\xe3o Paulo e assinou contrato internacional com um fornecedor europeu para comprar m\xe1quinas, com cl\xe1usula expressa de elei\xe7\xe3o de foro exclusivo em Amsterd\xe3. As m\xe1quinas chegaram com defeito e Helena entrou com a a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o. O fornecedor apresentou contesta\xe7\xe3o arguindo a cl\xe1usula e mostrando que as duas empresas tinham negociado aquela escolha. Como n\xe3o era mat\xe9ria de compet\xeancia internacional exclusiva brasileira, o juiz reconheceu que n\xe3o competia \xe0 autoridade judici\xe1ria brasileira processar e julgar a a\xe7\xe3o, e Helena precisou cobrar no foro estrangeiro escolhido no contrato.","Helena assina foro exclusivo em Amsterd\xe3",A.ch3,A.c9g,A.cYL],x.M)
A.cIa=w(["Pergunta: qualquer cl\xe1usula de foro estrangeiro afasta o juiz brasileiro? Resposta: n\xe3o. Precisa ser foro exclusivo estrangeiro em contrato internacional e o r\xe9u precisa arguir na contesta\xe7\xe3o.","Pergunta: o juiz pode afastar a causa mesmo se o r\xe9u n\xe3o arguir a cl\xe1usula? Resposta: o artigo exige a argui\xe7\xe3o pelo r\xe9u na contesta\xe7\xe3o para a regra operar.","Pergunta: cl\xe1usula estrangeira tira do Brasil a\xe7\xe3o sobre im\xf3vel situado aqui? Resposta: n\xe3o. Nas hip\xf3teses de compet\xeancia internacional exclusiva, o caput n\xe3o se aplica.","Pergunta: basta escrever foro estrangeiro de qualquer jeito? Resposta: n\xe3o. Aplica-se tamb\xe9m o art. 63, par\xe1grafos 1\xba a 4\xba.","Pergunta: contrato s\xf3 brasileiro entra no art. 25? Resposta: n\xe3o. O artigo fala de cl\xe1usula em contrato internacional."],x.s)
A.d0r=new B.a1(A.e_,["Contrato escolheu foro estrangeiro exclusivo: o Brasil sai da causa","N\xe3o compete ao juiz brasileiro processar e julgar a a\xe7\xe3o quando o contrato internacional tem cl\xe1usula de elei\xe7\xe3o de foro exclusivo estrangeiro e o r\xe9u argui essa cl\xe1usula na contesta\xe7\xe3o.","A cl\xe1usula precisa estar em contrato internacional, eleger foro estrangeiro exclusivo e ser arguida pelo r\xe9u na contesta\xe7\xe3o. Cumpridos esses requisitos, o juiz brasileiro reconhece que a causa foi combinada para outro pa\xeds. A regra n\xe3o vale nas hip\xf3teses de compet\xeancia internacional exclusiva do Cap\xedtulo, como im\xf3vel, invent\xe1rio e partilha de bens no Brasil. Tamb\xe9m se aplicam as exig\xeancias do art. 63, par\xe1grafos 1\xba a 4\xba, sobre a cl\xe1usula de elei\xe7\xe3o de foro.",A.cUK,A.cVQ,A.cIa,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
A.c3I=w(["R\xe9u domiciliado no Brasil: qualquer que seja a nacionalidade dele, o processo pode correr aqui.","Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada no Brasil.","Obriga\xe7\xe3o a cumprir no Brasil: entrega, pagamento ou servi\xe7o que devia acontecer aqui tamb\xe9m traz o caso.","Fato ocorrido no Brasil: acidente, dano ou acontecimento que fundamenta o pedido e aconteceu aqui.","Ato praticado no Brasil: contrato assinado ou executado aqui serve de liga\xe7\xe3o com a jurisdi\xe7\xe3o brasileira.","Basta uma liga\xe7\xe3o: preenchido um dos incisos, a autoridade judici\xe1ria brasileira \xe9 competente."],x.s)
A.cnA=w(["Art. 21. Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar as a\xe7\xf5es em que:","I - o r\xe9u, qualquer que seja a sua nacionalidade, estiver domiciliado no Brasil;","II - no Brasil tiver de ser cumprida a obriga\xe7\xe3o;","III - o fundamento seja fato ocorrido ou ato praticado no Brasil.","Par\xe1grafo \xfanico. Para o fim do disposto no inciso I, considera-se domiciliada no Brasil a pessoa jur\xeddica estrangeira que nele tiver ag\xeancia, filial ou sucursal."],x.s)
A.c0c=w(["domiciliado: quem tem domic\xedlio, a sede jur\xeddica da vida ou da empresa, no lugar.","autoridade judici\xe1ria brasileira: o juiz brasileiro, com poder de processar e julgar a causa.","obriga\xe7\xe3o: o dever de entregar, pagar ou fazer alguma coisa assumido no contrato.","filial ou sucursal: a unidade da empresa estrangeira instalada e funcionando no Brasil."],x.s)
A.cem=w(["Domiciliado no Brasil.","Nacionalidade n\xe3o importa.","Filial conta como domic\xedlio."],x.s)
A.cXL=new B.a1(A.bL,["R\xe9u aqui",A.cem,"A pessoa responde onde mora ou se instala."],x.M)
A.cn7=w(["Entrega no Brasil.","Pagamento no Brasil.","Servi\xe7o no Brasil."],x.s)
A.cXZ=new B.a1(A.bL,["Obriga\xe7\xe3o aqui",A.cn7,"O cumprimento puxa o processo."],x.M)
A.czy=w(["Fato ocorrido no Brasil.","Ato praticado no Brasil.","Fundamento ligado ao pa\xeds."],x.s)
A.cXr=new B.a1(A.bL,["Fato ou ato aqui",A.czy,"O acontecimento cria a liga\xe7\xe3o."],x.M)
A.cHM=w([A.cXL,A.cXZ,A.cXr],x.J)
A.chn=w(["r\xe9u domiciliado no Brasil","obriga\xe7\xe3o cumprida aqui","fato ou ato no Brasil"],x.s)
A.cGD=w(["Surge uma liga\xe7\xe3o do caso com o Brasil","O r\xe9u mora aqui, a obriga\xe7\xe3o \xe9 aqui ou o fato foi aqui","A a\xe7\xe3o \xe9 proposta perante juiz brasileiro","O juiz processa e julga a causa"],x.s)
A.cBg=w(["Liga\xe7\xe3o","Exemplo"],x.s)
A.ceS=w(["R\xe9u domiciliado","Estrangeiro que mora no Brasil"],x.s)
A.c0J=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada em S\xe3o Paulo"],x.s)
A.cf6=w(["Fato ou ato no Brasil","Acidente ou contrato executado aqui"],x.s)
A.cnI=w([A.ceS,A.c0J,A.cf6],x.E)
A.cYK=new B.a1(A.c_,["As tr\xeas liga\xe7\xf5es do art. 21",A.cBg,A.cnI],x.M)
A.cUC=new B.a1(A.fI,["Entenda o art. 21: tr\xeas liga\xe7\xf5es que trazem o caso para o Brasil","R\xe9u domiciliado no Brasil, obriga\xe7\xe3o a cumprir no Brasil ou fato e ato no Brasil: a autoridade judici\xe1ria brasileira processa e julga.",A.c3I,A.cnA,y.o,A.c0c,A.cHM,A.chn,A.cGD,A.cYK],x.M)
A.c9h=w(["equipamentos de R$ 60.000","filial em S\xe3o Paulo","entrega na loja dela"],x.s)
A.c_X=w(["Camila compra equipamentos da empresa alem\xe3","A entrega defeituosa acontece em S\xe3o Paulo","A filial se recusa a trocar os equipamentos","O juiz brasileiro julga e condena a empresa"],x.s)
A.cHj=w(["Liga\xe7\xe3o","Onde aparece"],x.s)
A.cz5=w(["Filial no Brasil","Empresa considerada domiciliada aqui"],x.s)
A.cvt=w(["Obriga\xe7\xe3o no Brasil","Entrega combinada na loja em S\xe3o Paulo"],x.s)
A.cMJ=w(["Resultado","Juiz brasileiro processa e julga"],x.s)
A.c7J=w([A.cz5,A.cvt,A.cMJ],x.E)
A.cZ2=new B.a1(A.c_,["No caso da Camila",A.cHj,A.c7J],x.M)
A.cVJ=new B.a1(A.eC,["Camila tem uma loja de cosm\xe9ticos em S\xe3o Paulo e comprou R$ 60.000 em equipamentos de uma empresa alem\xe3 que mant\xe9m filial na capital paulista, com entrega combinada na loja dela. Os equipamentos chegaram com defeito grave e a filial se recusou a trocar, dizendo que a matriz ficava na Alemanha e que Camila deveria processar l\xe1. Camila entrou com a a\xe7\xe3o no Brasil: a empresa estrangeira tem filial aqui, ent\xe3o \xe9 considerada domiciliada no Brasil, e a obriga\xe7\xe3o de entregar os equipamentos devia ser cumprida em S\xe3o Paulo. Duas liga\xe7\xf5es do art. 21 estavam presentes, e o juiz brasileiro processou, julgou e condenou a empresa a trocar os equipamentos e indenizar o preju\xedzo da loja.","Camila processa a empresa estrangeira com filial aqui",A.c9h,A.c_X,A.cZ2],x.M)
A.c7X=w(["Pergunta: r\xe9u estrangeiro s\xf3 pode ser processado no pa\xeds dele? Resposta: n\xe3o. Domiciliado no Brasil, qualquer que seja a nacionalidade, ele responde perante a autoridade judici\xe1ria brasileira.","Pergunta: empresa estrangeira sem sede, mas com filial no Brasil, escapa do juiz brasileiro? Resposta: n\xe3o. Com ag\xeancia, filial ou sucursal aqui, ela \xe9 considerada domiciliada no Brasil.","Pergunta: obriga\xe7\xe3o que devia ser cumprida no Brasil pode ser cobrada aqui mesmo com r\xe9u fora? Resposta: sim. O inciso II abre essa porta.","Pergunta: fato ocorrido no Brasil fundamenta a\xe7\xe3o aqui? Resposta: sim. Fato ocorrido ou ato praticado no Brasil \xe9 a terceira liga\xe7\xe3o do artigo.","Pergunta: precisam existir as tr\xeas liga\xe7\xf5es juntas? Resposta: n\xe3o. Basta uma delas para a compet\xeancia brasileira."],x.s)
A.d0s=new B.a1(A.e_,["R\xe9u no Brasil, obriga\xe7\xe3o ou fato aqui: juiz brasileiro julga","Compete \xe0 autoridade judici\xe1ria brasileira processar e julgar quando o r\xe9u estiver domiciliado no Brasil, quando a obriga\xe7\xe3o tiver de ser cumprida no Brasil ou quando o fundamento for fato ocorrido ou ato praticado no Brasil.","A nacionalidade do r\xe9u n\xe3o importa: estrangeiro domiciliado no Brasil responde aqui. Empresa estrangeira com ag\xeancia, filial ou sucursal no Brasil \xe9 considerada domiciliada aqui para esse fim. Tamb\xe9m abre a porta brasileira a obriga\xe7\xe3o que devia ser cumprida no Brasil, como entregar mercadoria em S\xe3o Paulo, e o fato ou ato acontecido no Brasil, como um acidente ou um contrato executado aqui. Basta uma dessas liga\xe7\xf5es com o Brasil.",A.cUC,A.cVJ,A.c7X,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
A.cAC=w(["A\xe7\xe3o meramente declarat\xf3ria: pede s\xf3 a declara\xe7\xe3o, sem condena\xe7\xe3o junto.","Admiss\xedvel sempre: a porta continua aberta mesmo depois do problema acontecer.","Ainda que tenha ocorrido a viola\xe7\xe3o: o direito j\xe1 foi desrespeitado, e mesmo assim declarar cabe.","Viola\xe7\xe3o n\xe3o apaga o interesse: a incerteza continua travando e a declara\xe7\xe3o continua \xfatil.","Declarar pode resolver tudo: d\xedvida inexistente declarada encerra cobran\xe7a e negativa\xe7\xe3o.","Tamb\xe9m pode ser o primeiro passo: situa\xe7\xe3o certa primeiro, cobran\xe7a ou cumprimento depois, se precisar."],x.s)
A.cec=w(["Art. 20. \xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito."],x.s)
A.cjQ=w(["a\xe7\xe3o meramente declarat\xf3ria: a a\xe7\xe3o que pede s\xf3 a declara\xe7\xe3o do juiz, sem condena\xe7\xe3o.","viola\xe7\xe3o do direito: o desrespeito j\xe1 acontecido, como cobran\xe7a indevida ou negativa\xe7\xe3o.","admiss\xedvel: aceita pelo juiz, o caminho processual est\xe1 aberto.","interesse declarat\xf3rio: a utilidade de tirar a incerteza com a senten\xe7a."],x.s)
A.clS=w(["Declarat\xf3ria \xe9 admiss\xedvel.","Mesmo ap\xf3s a viola\xe7\xe3o.","Sem precisar condenar junto."],x.s)
A.cXS=new B.a1(A.bL,["Regra",A.clS,"A porta n\xe3o fecha com o dano."],x.M)
A.cL7=w(["Tira a incerteza que trava.","Encerra cobran\xe7a indevida.","Prepara acordo ou cobran\xe7a."],x.s)
A.cXp=new B.a1(A.bL,["Utilidade",A.cL7,"Declarar continua servindo."],x.M)
A.cKi=w(["N\xe3o \xe9 pr\xeamio de consola\xe7\xe3o.","N\xe3o exige pedido de dinheiro.","N\xe3o perde for\xe7a por ser s\xf3 declara\xe7\xe3o."],x.s)
A.cXQ=new B.a1(A.bL,["N\xe3o confunda",A.cKi,"Senten\xe7a declarat\xf3ria vale."],x.M)
A.cxL=w([A.cXS,A.cXp,A.cXQ],x.J)
A.cqs=w(["declarar continua cabendo","mesmo depois da viola\xe7\xe3o","incerteza tirada"],x.s)
A.cRl=w(["O direito \xe9 violado e a incerteza fica","A pessoa pede s\xf3 a declara\xe7\xe3o","O juiz declara a situa\xe7\xe3o real","A cobran\xe7a indevida perde o ch\xe3o"],x.s)
A.c7x=w(["Momento","Declarat\xf3ria cabe?"],x.s)
A.c6D=w(["Antes da viola\xe7\xe3o","Sim, para tirar a incerteza"],x.s)
A.cRL=w(["Depois da viola\xe7\xe3o","Sim, o art. 20 garante"],x.s)
A.cpC=w(["Com pedido de dinheiro","Pode, mas n\xe3o \xe9 obrigat\xf3rio"],x.s)
A.cQW=w([A.c6D,A.cRL,A.cpC],x.E)
A.cZy=new B.a1(A.c_,["Antes e depois da viola\xe7\xe3o",A.c7x,A.cQW],x.M)
A.cUB=new B.a1(A.fI,["Entenda o art. 20: viola\xe7\xe3o n\xe3o fecha a porta da declara\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito.",A.cAC,A.cec,y.p,A.cjQ,A.cxL,A.cqs,A.cRl,A.cZy],x.M)
A.ccC=w(["celular pago \xe0 vista","cobran\xe7a e nome negativado","declara\xe7\xe3o mesmo ap\xf3s a viola\xe7\xe3o"],x.s)
A.ciU=w(["Thiago paga o celular \xe0 vista e guarda o recibo","A financeira cobra d\xedvida que n\xe3o existe e negativa","Ele pede s\xf3 a declara\xe7\xe3o de inexist\xeancia","A senten\xe7a declara e a negativa\xe7\xe3o \xe9 retirada"],x.s)
A.ca0=w(["Fato","Efeito"],x.s)
A.cQQ=w(["Viola\xe7\xe3o j\xe1 ocorrida","N\xe3o fecha a declarat\xf3ria"],x.s)
A.cKc=w(["Senten\xe7a declarat\xf3ria","D\xedvida inexistente declarada"],x.s)
A.cIm=w(["Depois da declara\xe7\xe3o","Indeniza\xe7\xe3o cobrada com seguran\xe7a"],x.s)
A.c6j=w([A.cQQ,A.cKc,A.cIm],x.E)
A.cZq=new B.a1(A.c_,["No caso do Thiago",A.ca0,A.c6j],x.M)
A.cVF=new B.a1(A.eC,["Thiago pagou \xe0 vista um celular numa loja de bairro e guardou o recibo, mas dois meses depois come\xe7ou a receber liga\xe7\xf5es e cartas de cobran\xe7a de uma financeira, dizendo que ele devia as parcelas de um financiamento que nunca fez, e o nome dele foi negativado. O direito de Thiago j\xe1 tinha sido violado pela cobran\xe7a e pela negativa\xe7\xe3o, e mesmo assim ele entrou com a\xe7\xe3o meramente declarat\xf3ria pedindo a declara\xe7\xe3o de inexist\xeancia da d\xedvida. A financeira tentou dizer que, depois da viola\xe7\xe3o, ele deveria ter pedido indeniza\xe7\xe3o, mas o juiz aplicou o art. 20: a declarat\xf3ria \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o. A senten\xe7a declarou que a d\xedvida n\xe3o existia, a financeira retirou a negativa\xe7\xe3o e Thiago, com a situa\xe7\xe3o certa, cobrou depois a indeniza\xe7\xe3o pelo nome sujo.","Thiago declara que a d\xedvida n\xe3o existe",A.ccC,A.ciU,A.cZq],x.M)
A.ctn=w(["Pergunta: depois da viola\xe7\xe3o do direito, a\xe7\xe3o s\xf3 declarat\xf3ria ainda cabe? Resposta: sim. O art. 20 diz que ela \xe9 admiss\xedvel ainda que tenha ocorrido a viola\xe7\xe3o.","Pergunta: quem sofreu negativa\xe7\xe3o indevida \xe9 obrigado a pedir indeniza\xe7\xe3o junto? Resposta: n\xe3o. Pode pedir s\xf3 a declara\xe7\xe3o de inexist\xeancia da d\xedvida.","Pergunta: a\xe7\xe3o meramente declarat\xf3ria pede condena\xe7\xe3o? Resposta: n\xe3o. Meramente declarat\xf3ria pede s\xf3 a declara\xe7\xe3o do juiz.","Pergunta: declarar d\xedvida inexistente depois da cobran\xe7a resolve alguma coisa? Resposta: sim. Tira o ch\xe3o da cobran\xe7a e da negativa\xe7\xe3o entre as partes.","Pergunta: a viola\xe7\xe3o apaga o interesse de declarar? Resposta: n\xe3o. A incerteza continua e a declara\xe7\xe3o continua \xfatil, por isso o art. 20 a mant\xe9m admiss\xedvel."],x.s)
A.d0t=new B.a1(A.e_,["Declarar continua cabendo, mesmo depois da viola\xe7\xe3o","\xc9 admiss\xedvel a a\xe7\xe3o meramente declarat\xf3ria, ainda que tenha ocorrido a viola\xe7\xe3o do direito. A pessoa n\xe3o perde o caminho da declara\xe7\xe3o s\xf3 porque o dano j\xe1 aconteceu.","Muita gente pensa que, depois da viola\xe7\xe3o, s\xf3 cabe cobrar indeniza\xe7\xe3o ou exigir cumprimento. O art. 20 diz o contr\xe1rio: mesmo com o direito j\xe1 violado, a a\xe7\xe3o s\xf3 de declara\xe7\xe3o continua admiss\xedvel. \xc0s vezes declarar que a d\xedvida n\xe3o existe, que o contrato acabou ou que o documento \xe9 falso resolve o problema inteiro, sem precisar de pedido condenat\xf3rio junto. A viola\xe7\xe3o n\xe3o apaga o interesse de tirar a incerteza, e a declara\xe7\xe3o pode ser o passo que destrava acordo, limpa o nome ou prepara a cobran\xe7a seguinte com a situa\xe7\xe3o j\xe1 certa.",A.cUB,A.cVF,A.ctn,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
A.cMc=w(["Cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o: avisar oficialmente a pessoa no outro pa\xeds, em ato judicial ou extrajudicial.","Colheita de provas: ouvir testemunha, juntar documento e obter informa\xe7\xf5es para o processo estrangeiro ou brasileiro.","Homologa\xe7\xe3o e cumprimento de decis\xe3o: fazer a decis\xe3o estrangeira valer e ser executada no Brasil.","Medida judicial de urg\xeancia: conceder prote\xe7\xe3o r\xe1pida quando esperar causaria dano dif\xedcil de reparar.","Assist\xeancia jur\xeddica internacional: apoiar juridicamente quem precisa dentro da coopera\xe7\xe3o entre pa\xedses.","Outra medida n\xe3o proibida: qualquer medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba tamb\xe9m pode ser objeto."],x.s)
A.cj7=w(["Art. 27. A coopera\xe7\xe3o jur\xeddica internacional ter\xe1 por objeto:","I - cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial;","II - colheita de provas e obten\xe7\xe3o de informa\xe7\xf5es;","III - homologa\xe7\xe3o e cumprimento de decis\xe3o;","IV - concess\xe3o de medida judicial de urg\xeancia;","V - assist\xeancia jur\xeddica internacional;","VI - qualquer outra medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
A.ctw=w(["cita\xe7\xe3o: o chamado oficial para a pessoa entrar no processo e se defender.","colheita de provas: produzir e reunir prova, como ouvir testemunha e obter documento.","medida de urg\xeancia: prote\xe7\xe3o r\xe1pida do juiz antes da decis\xe3o final.","assist\xeancia jur\xeddica internacional: apoio jur\xeddico prestado na coopera\xe7\xe3o entre pa\xedses."],x.s)
A.c3H=w(["Cita\xe7\xe3o e intima\xe7\xe3o.","Notifica\xe7\xe3o judicial e extrajudicial.","Provas e informa\xe7\xf5es."],x.s)
A.cXV=new B.a1(A.bL,["Comunicar e provar",A.c3H,"A pessoa \xe9 avisada e a prova anda."],x.M)
A.c_R=w(["Homologa\xe7\xe3o de decis\xe3o.","Cumprimento no Brasil.","Medida de urg\xeancia."],x.s)
A.cXJ=new B.a1(A.bL,["Decidir e cumprir",A.c_R,"Decis\xe3o de fora ganha efeito aqui."],x.M)
A.cCs=w(["Assist\xeancia jur\xeddica internacional.","Outra medida cab\xedvel.","Nada proibido pela lei brasileira."],x.s)
A.cXq=new B.a1(A.bL,["Apoiar e completar",A.cCs,"A lista fecha sem abrir para o proibido."],x.M)
A.cOk=w([A.cXV,A.cXJ,A.cXq],x.J)
A.cLc=w(["cita\xe7\xe3o e intima\xe7\xe3o","colheita de provas","medida de urg\xeancia"],x.s)
A.cye=w(["Surge uma necessidade em outro pa\xeds","O pedido entra na coopera\xe7\xe3o internacional","A medida \xe9 citada, provada ou homologada","O processo estrangeiro ou brasileiro avan\xe7a"],x.s)
A.cgb=w(["Objeto","Exemplo"],x.s)
A.cGe=w(["Comunica\xe7\xe3o","Citar pessoa que mora no Brasil"],x.s)
A.ca8=w(["Prova","Ouvir testemunha e obter informa\xe7\xe3o"],x.s)
A.cnL=w(["Decis\xe3o e urg\xeancia","Homologar decis\xe3o e proteger bem"],x.s)
A.cfl=w([A.cGe,A.ca8,A.cnL],x.E)
A.cZ5=new B.a1(A.c_,["Os objetos do art. 27",A.cgb,A.cfl],x.M)
A.cUQ=new B.a1(A.fI,["Entenda o art. 27: para que serve a coopera\xe7\xe3o internacional","Cita\xe7\xe3o, prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida pela lei brasileira s\xe3o os objetos da coopera\xe7\xe3o.",A.cMc,A.cj7,y.k,A.ctw,A.cOk,A.cLc,A.cye,A.cZ5],x.M)
A.cjo=w(["cita\xe7\xe3o por coopera\xe7\xe3o","contador ouvido no Brasil","defesa desde o in\xedcio"],x.s)
A.c6f=w(["O processo corre no exterior","L\xedvia \xe9 citada em Recife pela coopera\xe7\xe3o","O contador presta prova no Brasil","A prova \xe9 transmitida ao juiz estrangeiro"],x.s)
A.cnE=w(["Objeto","Como aparece"],x.s)
A.cng=w(["Cita\xe7\xe3o","Envelope oficial entregue em casa"],x.s)
A.cLe=w(["Colheita de provas","Contador ouvido no Brasil"],x.s)
A.c9v=w(["Informa\xe7\xf5es","Extratos obtidos e transmitidos"],x.s)
A.ckJ=w([A.cng,A.cLe,A.c9v],x.E)
A.cYX=new B.a1(A.c_,["No caso da L\xedvia",A.cnE,A.ckJ],x.M)
A.cVE=new B.a1(A.eC,["L\xedvia mora em Recife e foi citada para responder a um processo que corre no exterior sobre uma sociedade que ela tinha com um s\xf3cio estrangeiro. A cita\xe7\xe3o chegou por coopera\xe7\xe3o jur\xeddica internacional, com o envelope oficial entregue na casa dela. Depois, o juiz estrangeiro pediu a colheita de prova de um contador que tamb\xe9m mora no Brasil e a obten\xe7\xe3o de extratos da sociedade. L\xedvia conseguiu se defender sabendo do processo desde o in\xedcio, e a prova produzida aqui foi transmitida pelo canal da coopera\xe7\xe3o, nos objetos dos incisos I e II do art. 27.","L\xedvia \xe9 citada em Recife para processo de fora",A.cjo,A.c6f,A.cYX],x.M)
A.cMk=w(["Pergunta: coopera\xe7\xe3o internacional serve s\xf3 para cita\xe7\xe3o? Resposta: n\xe3o. Ela tamb\xe9m alcan\xe7a prova, homologa\xe7\xe3o, urg\xeancia, assist\xeancia e outra medida n\xe3o proibida.","Pergunta: notifica\xe7\xe3o extrajudicial entra no objeto? Resposta: sim. O inciso I fala de cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o judicial e extrajudicial.","Pergunta: decis\xe3o estrangeira pode ser homologada e cumprida pela coopera\xe7\xe3o? Resposta: sim. Homologa\xe7\xe3o e cumprimento de decis\xe3o est\xe3o no inciso III.","Pergunta: medida urgente precisa esperar o fim do processo estrangeiro? Resposta: n\xe3o. Concess\xe3o de medida judicial de urg\xeancia \xe9 objeto pr\xf3prio do inciso IV.","Pergunta: qualquer medida imagin\xe1vel entra no inciso VI? Resposta: n\xe3o. S\xf3 medida judicial ou extrajudicial n\xe3o proibida pela lei brasileira."],x.s)
A.d0u=new B.a1(A.e_,["Citar, provar, homologar e socorrer: o objeto da coopera\xe7\xe3o","A coopera\xe7\xe3o jur\xeddica internacional tem por objeto cita\xe7\xe3o, intima\xe7\xe3o e notifica\xe7\xe3o, colheita de provas e informa\xe7\xf5es, homologa\xe7\xe3o e cumprimento de decis\xe3o, medida de urg\xeancia, assist\xeancia jur\xeddica e outra medida n\xe3o proibida pela lei brasileira.","A lista mostra para que a ponte entre pa\xedses serve. Ela alcan\xe7a atos judiciais e extrajudiciais de comunica\xe7\xe3o, busca de prova e informa\xe7\xe3o, decis\xe3o estrangeira que precisa valer e ser cumprida, urg\xeancia que n\xe3o pode esperar, assist\xeancia jur\xeddica internacional e qualquer outra medida judicial ou extrajudicial que a lei brasileira n\xe3o pro\xedba.",A.cUQ,A.cVE,A.cMk,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
A.cEj=w(["N\xe3o retroage: a regra nova n\xe3o alcan\xe7a o passado para desfazer o que j\xe1 foi praticado e valeu.","Aplica imediatamente: processo em curso n\xe3o espera acabar. Os atos seguintes j\xe1 seguem a norma nova.","Ato praticado fica: cita\xe7\xe3o feita, audi\xeancia realizada e prova colhida sob a lei antiga continuam v\xe1lidos.","Situa\xe7\xe3o consolidada fica: prazo encerrado, preclus\xe3o consumada e posi\xe7\xe3o processual j\xe1 adquirida n\xe3o s\xe3o reabertos pela regra nova.","Cada ato no seu tempo: \xe9 o isolamento dos atos processuais, o passado pela lei antiga e o futuro pela lei nova.","Prazo correndo pede cuidado: a contagem segue a regra que protege o ato j\xe1 iniciado, sem encurtar de surpresa o tempo de quem j\xe1 estava contando."],x.s)
A.ch9=w(["Art. 14. A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos processuais praticados e as situa\xe7\xf5es jur\xeddicas consolidadas sob a vig\xeancia da norma revogada."],x.s)
A.c76=w(["retroagir: voltar no tempo para atingir ato j\xe1 praticado, o que a norma processual nova n\xe3o faz.","aplica\xe7\xe3o imediata: a regra nova passa a valer j\xe1 nos processos em curso, para os atos seguintes.","ato processual praticado: o que j\xe1 foi feito no processo, como cita\xe7\xe3o, audi\xeancia e juntada de prova.","situa\xe7\xe3o jur\xeddica consolidada: posi\xe7\xe3o j\xe1 fechada sob a lei antiga, como prazo encerrado ou direito processual adquirido."],x.s)
A.c3Y=w(["Atos praticados continuam v\xe1lidos.","Situa\xe7\xf5es consolidadas ficam protegidas.","Ningu\xe9m refaz o que j\xe1 valeu."],x.s)
A.cXB=new B.a1(A.bL,["Passado",A.c3Y,"A regra nova n\xe3o apaga a hist\xf3ria."],x.M)
A.c7m=w(["Atos seguintes seguem a norma nova.","Vale j\xe1 nos processos em curso.","N\xe3o espera o processo acabar."],x.s)
A.cXc=new B.a1(A.bL,["Futuro",A.c7m,"Processo velho, regra nova daqui para frente."],x.M)
A.caB=w(["Prazo em curso n\xe3o encurta de surpresa.","Preclus\xe3o consumada n\xe3o reabre.","Cada ato obedece \xe0 regra do seu tempo."],x.s)
A.cXX=new B.a1(A.bL,["Cuidado",A.caB,"Isolamento dos atos processuais."],x.M)
A.coL=w([A.cXB,A.cXc,A.cXX],x.J)
A.cgY=w(["n\xe3o retroage","vale imediatamente","ato feito fica"],x.s)
A.cRU=w(["A norma processual nova entra em vigor","Atos j\xe1 praticados continuam valendo","Situa\xe7\xf5es consolidadas ficam protegidas","Atos seguintes seguem a regra nova"],x.s)
A.cha=w(["Momento","Regra que vale"],x.s)
A.cOe=w(["Ato j\xe1 praticado","A lei antiga, ato respeitado"],x.s)
A.cBG=w(["Situa\xe7\xe3o consolidada","Protegida, n\xe3o reabre"],x.s)
A.cR5=w(["Ato seguinte no processo","A norma nova, imediatamente"],x.s)
A.caF=w([A.cOe,A.cBG,A.cR5],x.E)
A.cZj=new B.a1(A.c_,["Antes e depois da regra nova",A.cha,A.caF],x.M)
A.cUL=new B.a1(A.fI,["Entenda o art. 14: vale j\xe1, sem voltar no tempo","A norma processual n\xe3o retroagir\xe1 e ser\xe1 aplic\xe1vel imediatamente aos processos em curso, respeitados os atos praticados e as situa\xe7\xf5es consolidadas sob a norma revogada.",A.cEj,A.ch9,y.g,A.c76,A.coL,A.cgY,A.cRU,A.cZj],x.M)
A.c18=w(["cita\xe7\xe3o j\xe1 feita","audi\xeancia respeitada","pr\xf3ximo ato na regra nova"],x.s)
A.c7T=w(["O processo de Andr\xe9 anda com cita\xe7\xe3o e audi\xeancia feitas","Entra em vigor uma norma processual nova","A construtora pede para anular os atos antigos","O juiz mant\xe9m o passado e aplica a regra nova daqui para frente"],x.s)
A.c6Q=w(["Ato","Destino"],x.s)
A.cE7=w(["Cita\xe7\xe3o e audi\xeancia antigas","V\xe1lidas, sem refazer"],x.s)
A.ceM=w(["Pedido de anula\xe7\xe3o","Negado, regra n\xe3o retroage"],x.s)
A.cJq=w(["Intima\xe7\xf5es seguintes","J\xe1 na norma nova"],x.s)
A.cnT=w([A.cE7,A.ceM,A.cJq],x.E)
A.cYR=new B.a1(A.c_,["No caso do Andr\xe9",A.c6Q,A.cnT],x.M)
A.cVK=new B.a1(A.eC,["O escrit\xf3rio do advogado Andr\xe9 cuidava da cobran\xe7a de um cliente contra uma construtora, e o processo j\xe1 tinha cita\xe7\xe3o feita, contesta\xe7\xe3o apresentada e audi\xeancia de concilia\xe7\xe3o realizada quando entrou em vigor uma norma processual nova mudando a forma de intima\xe7\xe3o das partes e o jeito de apresentar certa prova. A construtora pediu para anular a cita\xe7\xe3o e a audi\xeancia, dizendo que elas n\xe3o seguiam a forma nova. O juiz negou: aqueles atos foram praticados e valeram sob a norma da \xe9poca, e a regra nova n\xe3o retroage para desfaz\xea-los. Ao mesmo tempo, o juiz avisou que as intima\xe7\xf5es seguintes e a prova ainda n\xe3o apresentada j\xe1 seguiriam a norma nova, porque ela se aplica imediatamente ao processo em curso. Andr\xe9 n\xe3o precisou refazer nada do passado, mas precisou se adaptar j\xe1 para o pr\xf3ximo ato, exatamente como o art. 14 desenha.","Andr\xe9 e a regra que mudou no meio do processo",A.c18,A.c7T,A.cYR],x.M)
A.cje=w(["Pergunta: norma processual nova s\xf3 vale para processo que come\xe7ar depois dela? Resposta: n\xe3o. Ela se aplica imediatamente aos processos em curso, para os atos seguintes.","Pergunta: ato praticado sob a lei antiga precisa ser refeito na forma nova? Resposta: n\xe3o. Os atos praticados s\xe3o respeitados, a regra nova n\xe3o retroage.","Pergunta: situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado, pode ser reaberta pela lei nova? Resposta: n\xe3o. As situa\xe7\xf5es consolidadas sob a norma revogada ficam protegidas.","Pergunta: o processo em curso fica congelado na lei antiga at\xe9 terminar? Resposta: n\xe3o. S\xf3 o passado fica na lei antiga. O futuro do processo j\xe1 segue a norma nova.","Pergunta: cada ato obedece \xe0 regra do seu tempo tem nome? Resposta: sim, isolamento dos atos processuais, que \xe9 o sistema adotado pelo art. 14."],x.s)
A.d0v=new B.a1(A.e_,["Regra nova vale j\xe1, mas n\xe3o apaga o que j\xe1 foi feito","A norma processual nova n\xe3o retroage: ela se aplica imediatamente aos processos em curso, respeitados os atos j\xe1 praticados e as situa\xe7\xf5es consolidadas sob a lei revogada.","\xc9 o sistema de isolamento dos atos: cada ato do processo obedece \xe0 regra do seu tempo. O que j\xe1 foi feito e valeu continua valendo, ningu\xe9m refaz cita\xe7\xe3o, audi\xeancia ou prova s\xf3 porque a regra mudou depois. Mas o processo n\xe3o congela na lei antiga at\xe9 acabar: os atos seguintes, ainda n\xe3o praticados, j\xe1 nascem sob a norma nova, mesmo num processo que come\xe7ou anos antes. E situa\xe7\xe3o consolidada, como prazo j\xe1 encerrado ou direito processual j\xe1 adquirido, fica protegida contra a mudan\xe7a.",A.cUL,A.cVK,A.cje,"metodo_leigo_cpc_lote_013_016_2026_12_20"],x.M)
A.c6H=w(["Todos os sujeitos: a coopera\xe7\xe3o \xe9 dever do juiz, das partes, dos advogados, do Minist\xe9rio P\xfablico e dos auxiliares da Justi\xe7a.","O juiz coopera ativamente: ele esclarece d\xfavidas, pede os documentos que faltam, organiza os pontos controvertidos e avisa as partes antes de decidir algo novo.","As partes cooperam com a verdade do caso: entregam os documentos que possuem, indicam onde est\xe1 a prova e cumprem os prazos sem manobra de atraso.","O alvo \xe9 a decis\xe3o de m\xe9rito: cooperar serve para o juiz julgar o pedido de verdade, quem tem raz\xe3o na cobran\xe7a, no contrato ou no dano, e n\xe3o s\xf3 quest\xf5es de forma.","Justa e efetiva: a decis\xe3o precisa acertar o caso concreto e produzir efeito pr\xe1tico, com o pagamento, a entrega ou o cumprimento acontecendo de verdade.","Em tempo razo\xe1vel: coopera\xe7\xe3o tamb\xe9m \xe9 ritmo. Processo que demora demais perde o sentido, e quem atrasa sem motivo trabalha contra a regra."],x.s)
A.cjp=w(["Art. 6\xba. Todos os sujeitos do processo devem cooperar entre si para que se obtenha, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva."],x.s)
A.cHF=w(["coopera\xe7\xe3o processual: o dever de todos ajudarem o processo a andar direito, cada um fazendo a sua parte com lealdade.","decis\xe3o de m\xe9rito: a decis\xe3o sobre o pedido de verdade, quem tem raz\xe3o no fundo da briga, e n\xe3o s\xf3 sobre forma ou prazo.","tempo razo\xe1vel: dura\xe7\xe3o justa do processo, sem pressa que atropela a defesa e sem demora que esvazia o direito.","decis\xe3o efetiva: decis\xe3o que produz resultado na vida real, com cumprimento, pagamento ou entrega de verdade.","pontos controvertidos: os fatos e quest\xf5es em que os dois lados discordam e que precisam de prova e decis\xe3o."],x.s)
A.c1o=w(["Juiz, autor, r\xe9u e advogados.","Minist\xe9rio P\xfablico e auxiliares da Justi\xe7a.","Ningu\xe9m assiste de camarote."],x.s)
A.cYc=new B.a1(A.eD,[A.c1o,"Todos os sujeitos, sem exce\xe7\xe3o.","Quem coopera"],x.M)
A.cbA=w(["Juiz esclarece, organiza e avisa antes de decidir.","Partes entregam documentos e indicam as provas.","Prazos cumpridos, sem atraso de prop\xf3sito."],x.s)
A.cYk=new B.a1(A.eD,[A.cbA,"Cooperar n\xe3o \xe9 concordar com o outro lado.","Como coopera"],x.M)
A.ce8=w(["Decis\xe3o de m\xe9rito, sobre o pedido de verdade.","Justa no caso concreto e efetiva na pr\xe1tica.","Em tempo razo\xe1vel, sem eternidade."],x.s)
A.cYl=new B.a1(A.eD,[A.ce8,"O processo existe para resolver, n\xe3o para durar.","Para qu\xea"],x.M)
A.cyI=w([A.cYc,A.cYk,A.cYl],x.J)
A.cPE=w(["todos cooperam","decis\xe3o de m\xe9rito","tempo razo\xe1vel"],x.s)
A.cKA=w(["Juiz organiza os pontos da briga","Partes entregam documentos e provas","Per\xedcia esclarece o fato decisivo","Decis\xe3o justa, efetiva e a tempo"],x.s)
A.clg=w(["Quem","Como coopera"],x.s)
A.c1d=w(["Juiz","Esclarece e organiza os pontos"],x.s)
A.cgP=w(["Partes","Entregam documentos e indicam provas"],x.s)
A.ctG=w(["Advogados","Cumprem prazos sem atraso in\xfatil"],x.s)
A.c9Z=w([A.c1d,A.cgP,A.ctG],x.E)
A.cZb=new B.a1(A.c_,["Cada um faz a sua parte",A.clg,A.c9Z],x.M)
A.cUF=new B.a1(A.fI,["Entenda o art. 6: coopera\xe7\xe3o para decidir o m\xe9rito, sem eternidade","Todos os sujeitos do processo cooperam entre si para obter, em tempo razo\xe1vel, decis\xe3o de m\xe9rito justa e efetiva.",A.c6H,A.cjp,y.d,A.cHF,A.cyI,A.cPE,A.cKA,A.cZb],x.M)
A.cku=w(["motor queimado","per\xedcia na m\xe1quina","defeito de fabrica\xe7\xe3o"],x.s)
A.c7a=w(["A m\xe1quina de Paula para e a produ\xe7\xe3o atrasa","A ju\xedza organiza os dois pontos controvertidos","Paula e Jorge entregam documentos e a per\xedcia acontece","Jorge conserta a m\xe1quina e paga o preju\xedzo"],x.s)
A.cw6=w(["Lado","O que entregou"],x.s)
A.ciC=w(["Paula","Notas dos pedidos e manuten\xe7\xe3o"],x.s)
A.c9j=w(["Jorge","Manual, laudo interno e t\xe9cnico"],x.s)
A.ciZ=w(["Ju\xedza","Pontos claros e decis\xe3o de m\xe9rito"],x.s)
A.cHV=w([A.ciC,A.c9j,A.ciZ],x.E)
A.cZB=new B.a1(A.c_,["No caso da Paula",A.cw6,A.cHV],x.M)
A.cVX=new B.a1(A.eC,["Paula comprou uma m\xe1quina de costura industrial da f\xe1brica de Jorge para a sua confec\xe7\xe3o e, com tr\xeas meses de uso, o motor queimou e a produ\xe7\xe3o parou por duas semanas. Paula processou Jorge pedindo o conserto e o preju\xedzo dos pedidos atrasados, e Jorge respondeu que a m\xe1quina queimou por uso errado da equipe dela. Em vez de deixar a briga solta, a ju\xedza chamou os dois advogados, organizou os pontos controvertidos em duas perguntas claras, se o defeito era de fabrica\xe7\xe3o e qual foi o preju\xedzo real, e determinou uma per\xedcia na m\xe1quina. Paula entregou as notas dos pedidos cancelados e o registro de manuten\xe7\xe3o, Jorge entregou o manual, o laudo interno da f\xe1brica e liberou o t\xe9cnico para acompanhar a per\xedcia. Com o laudo mostrando defeito de fabrica\xe7\xe3o, a ju\xedza decidiu o m\xe9rito em poucos meses, condenando Jorge a consertar a m\xe1quina e pagar o preju\xedzo comprovado. Cada lado defendeu o seu interesse at\xe9 o fim, mas todos cooperaram para a decis\xe3o sair justa, efetiva e em tempo razo\xe1vel.","Paula, a f\xe1brica e a m\xe1quina que parou",A.cku,A.c7a,A.cZB],x.M)
A.cr3=w(["Pergunta: cooperar significa abrir m\xe3o da pr\xf3pria defesa para ajudar o outro lado? Resposta: n\xe3o. Cada parte continua defendendo o seu interesse. Cooperar \xe9 n\xe3o atrapalhar, entregar o que tem e ajudar o caso a ser bem decidido.","Pergunta: a coopera\xe7\xe3o \xe9 dever s\xf3 das partes? Resposta: n\xe3o. Todos os sujeitos do processo devem cooperar, e o juiz tem papel ativo de esclarecer, organizar e avisar as partes.","Pergunta: decis\xe3o de m\xe9rito \xe9 qualquer decis\xe3o do juiz? Resposta: n\xe3o. M\xe9rito \xe9 o fundo do pedido, quem tem raz\xe3o na briga. Decis\xe3o s\xf3 sobre forma ou prazo n\xe3o resolve o m\xe9rito.","Pergunta: tempo razo\xe1vel quer dizer processo o mais r\xe1pido poss\xedvel, mesmo atropelando a defesa? Resposta: n\xe3o. Razo\xe1vel \xe9 o equil\xedbrio, sem pressa que cala um lado e sem demora que faz o direito perder o sentido.","Pergunta: se uma parte esconde documento e atrasa de prop\xf3sito, ela fere s\xf3 a boa-f\xe9? Resposta: fere a boa-f\xe9 do art. 5 e tamb\xe9m o dever de coopera\xe7\xe3o do art. 6, pois trabalha contra a decis\xe3o justa e a tempo."],x.s)
A.d0w=new B.a1(A.e_,["Todos remam juntos para a decis\xe3o sair justa e a tempo","Juiz, autor, r\xe9u, advogados e auxiliares devem cooperar entre si para o processo chegar, em tempo razo\xe1vel, a uma decis\xe3o de m\xe9rito justa e que funcione na vida real.","Cooperar n\xe3o \xe9 abrir m\xe3o da pr\xf3pria defesa nem concordar com o outro lado. \xc9 cada um fazer a sua parte para o caso andar direito: o juiz esclarece o que est\xe1 confuso e organiza os pontos da briga, as partes entregam os documentos que t\xeam, indicam as provas de verdade e n\xe3o criam atraso in\xfatil. Quando todos cooperam, o juiz decide sobre o m\xe9rito, que \xe9 o pedido de verdade, em vez de o processo morrer em discuss\xf5es de forma e prazo.",A.cUF,A.cVX,A.cr3,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
A.c5q=w(["A Constitui\xe7\xe3o vem primeiro: ela \xe9 a lei maior e nenhuma regra do processo pode passar por cima dela.","O CPC organiza o caminho: prazos, audi\xeancias, provas e decis\xf5es seguem o C\xf3digo, sempre lidos com a Constitui\xe7\xe3o ao lado.","Ser ouvido \xe9 direito: ningu\xe9m perde uma causa sem ter chance de falar, apresentar prova e se defender.","Igualdade entre os lados: o juiz trata autor e r\xe9u com as mesmas oportunidades, sem favorecer um deles.","Decis\xe3o precisa de motivo: o juiz explica por que decidiu, para a parte entender e poder recorrer.","Se o processo fere a Constitui\xe7\xe3o: a decis\xe3o pode ser anulada e o ato refeito do jeito certo."],x.s)
A.c6P=w(["Art. 1\xba. O processo civil ser\xe1 ordenado, disciplinado e interpretado conforme os valores e as normas fundamentais estabelecidos na Constitui\xe7\xe3o da Rep\xfablica Federativa do Brasil, observando-se as disposi\xe7\xf5es deste C\xf3digo."],x.s)
A.ceq=w(["valores e normas fundamentais: as garantias grandes da Constitui\xe7\xe3o, como igualdade, defesa e devido processo legal.","devido processo legal: ningu\xe9m perde direito sem um processo justo, com chance de se defender.","contradit\xf3rio: o direito de saber o que o outro lado disse e responder antes da decis\xe3o.","ampla defesa: poder usar os meios legais para se defender, com advogado, provas e recursos."],x.s)
A.cQS=w(["Constitui\xe7\xe3o primeiro","ser ouvido","se defender","igualdade"],x.s)
A.cwH=w(["A Constitui\xe7\xe3o fixa as garantias","O CPC organiza o caminho do processo","Cada regra \xe9 lida conforme a Constitui\xe7\xe3o","Ato que fere a garantia pode ser anulado"],x.s)
A.cgZ=w(["Pe\xe7a","Papel"],x.s)
A.cn4=w(["Constitui\xe7\xe3o","Fixa os direitos e mede o processo"],x.s)
A.cs4=w(["CPC","Organiza prazos, audi\xeancia e provas"],x.s)
A.ckw=w(["Juiz","Aplica os dois juntos, ouvindo os lados"],x.s)
A.c4l=w([A.cn4,A.cs4,A.ckw],x.E)
A.cYM=new B.a1(A.c_,["A r\xe9gua e o caminho",A.cgZ,A.c4l],x.M)
A.cLJ=w(["A Constitui\xe7\xe3o mede o processo inteiro.","Regra do CPC se l\xea conforme ela."],x.s)
A.cXt=new B.a1(A.bL,["A r\xe9gua",A.cLJ,"Constitui\xe7\xe3o primeiro, C\xf3digo depois."],x.M)
A.c17=w(["Ser ouvido e se defender.","Igualdade de oportunidades entre os lados."],x.s)
A.cXC=new B.a1(A.bL,["Direitos no caminho",A.c17,"Ningu\xe9m \xe9 calado no processo."],x.M)
A.cdL=w(["Ato contr\xe1rio \xe0 Constitui\xe7\xe3o pode cair.","A decis\xe3o pode ser anulada e refeita."],x.s)
A.cXT=new B.a1(A.bL,["Se ferir",A.cdL,"Processo injusto n\xe3o se sustenta."],x.M)
A.cPB=w([A.cXt,A.cXC,A.cXT],x.J)
A.d01=new B.a1(A.Gs,["Entenda o art. 1: a Constitui\xe7\xe3o manda no processo","Ordenar, disciplinar e interpretar o processo civil sempre passa pelos valores e pelas normas fundamentais da Constitui\xe7\xe3o.",A.c5q,A.c6P,y.d,A.ceq,A.cQS,A.cwH,A.cYM,A.cPB],x.M)
A.ccF=w(["ser ouvida","mostrar os comprovantes","igualdade entre os lados"],x.s)
A.c37=w(["O fornecedor cobra a d\xedvida na Justi\xe7a","Na audi\xeancia, L\xfacia \xe9 cortada toda vez que tenta falar","A garantia de ser ouvida \xe9 ferida","L\xfacia recorre e o ato pode ser anulado e refeito"],x.s)
A.ce_=w(["Lado","Direito"],x.s)
A.c5G=w(["Fornecedor","Ser ouvido e apresentar a cobran\xe7a"],x.s)
A.cjS=w(["L\xfacia","Ser ouvida e mostrar os comprovantes"],x.s)
A.c82=w(["Juiz","Ouvir os dois com igualdade"],x.s)
A.cJP=w([A.c5G,A.cjS,A.c82],x.E)
A.cZg=new B.a1(A.c_,["Na audi\xeancia da L\xfacia",A.ce_,A.cJP],x.M)
A.d_7=new B.a1(A.Gu,["L\xfacia quer ser ouvida na sua causa","L\xfacia tem uma lojinha e foi processada por um fornecedor que cobra uma d\xedvida que ela diz j\xe1 ter pago. Na audi\xeancia, o juiz ouve o fornecedor com calma, mas corta L\xfacia toda vez que ela tenta mostrar os comprovantes de pagamento e encerra sem deixar ela falar. Isso fere o art. 1: o processo precisa respeitar a Constitui\xe7\xe3o, que garante a L\xfacia ser ouvida, se defender e ser tratada com igualdade. L\xfacia pode recorrer mostrando que foi calada, e a decis\xe3o tomada sem ouvir o lado dela pode ser anulada para o ato ser refeito ouvindo os dois lados.",A.ccF,A.c37,A.cZg],x.M)
A.crj=w(["Pergunta: o CPC manda sozinho, sem olhar a Constitui\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 ordenado, disciplinado e interpretado conforme a Constitui\xe7\xe3o.","Pergunta: o juiz pode decidir sem ouvir um dos lados para andar mais r\xe1pido? Resposta: n\xe3o. Ser ouvido e se defender \xe9 garantia constitucional.","Pergunta: igualdade no processo \xe9 tratar os dois lados sempre id\xeantico? Resposta: \xe9 dar oportunidades iguais, corrigindo desigualdade real quando a lei manda.","Pergunta: decis\xe3o sem motivo vale se o juiz tiver certeza? Resposta: n\xe3o. A decis\xe3o precisa ser fundamentada para a parte entender e recorrer.","Pergunta: ato do processo que fere a Constitui\xe7\xe3o fica valendo? Resposta: pode ser anulado, porque a Constitui\xe7\xe3o \xe9 a lei maior."],x.s)
A.d0x=new B.a1(A.e_,["O processo segue a Constitui\xe7\xe3o, do come\xe7o ao fim","O C\xf3digo de Processo Civil n\xe3o manda sozinho. Ele \xe9 lido e aplicado conforme a Constitui\xe7\xe3o, respeitando direitos como ser ouvido, se defender e ser tratado com igualdade.","Se uma regra do processo for aplicada de um jeito que cala uma das partes, impede a defesa ou trata os dois lados de forma desigual sem motivo, esse jeito est\xe1 errado. A Constitui\xe7\xe3o \xe9 a r\xe9gua que mede o processo inteiro.",A.d01,A.d_7,A.crj,"metodo_leigo_piloto_cpc_art1_mason_2026_12_20"],x.M)
A.c5F=w(["Art. 12. Os ju\xedzes e os tribunais atender\xe3o, preferencialmente, \xe0 ordem cronol\xf3gica de conclus\xe3o para proferir senten\xe7a ou ac\xf3rd\xe3o.","\xa7 1\xba A lista de processos aptos a julgamento dever\xe1 estar permanentemente \xe0 disposi\xe7\xe3o para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","\xa7 2\xba Est\xe3o exclu\xeddos da regra do caput :","I - as senten\xe7as proferidas em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido;","II - o julgamento de processos em bloco para aplica\xe7\xe3o de tese jur\xeddica firmada em julgamento de casos repetitivos;","III - o julgamento de recursos repetitivos ou de incidente de resolu\xe7\xe3o de demandas repetitivas;","IV - as decis\xf5es proferidas com base nos arts. 485 e 932;","V - o julgamento de embargos de declara\xe7\xe3o;","VI - o julgamento de agravo interno;","VII - as prefer\xeancias legais e as metas estabelecidas pelo Conselho Nacional de Justi\xe7a;","VIII - os processos criminais, nos \xf3rg\xe3os jurisdicionais que tenham compet\xeancia penal;","IX - a causa que exija urg\xeancia no julgamento, assim reconhecida por decis\xe3o fundamentada.","\xa7 3\xba Ap\xf3s elabora\xe7\xe3o de lista pr\xf3pria, respeitar-se-\xe1 a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","\xa7 4\xba Ap\xf3s a inclus\xe3o do processo na lista de que trata o \xa7 1\xba, o requerimento formulado pela parte n\xe3o altera a ordem cronol\xf3gica para a decis\xe3o, exceto quando implicar a reabertura da instru\xe7\xe3o ou a convers\xe3o do julgamento em dilig\xeancia.","\xa7 5\xba Decidido o requerimento previsto no \xa7 4\xba, o processo retornar\xe1 \xe0 mesma posi\xe7\xe3o em que anteriormente se encontrava na lista.","\xa7 6\xba Ocupar\xe1 o primeiro lugar na lista prevista no \xa7 1\xba ou, conforme o caso, no \xa7 3\xba, o processo que:","I - tiver sua senten\xe7a ou ac\xf3rd\xe3o anulado, salvo quando houver necessidade de realiza\xe7\xe3o de dilig\xeancia ou de complementa\xe7\xe3o da instru\xe7\xe3o;","II - se enquadrar na hip\xf3tese do art. 1.040, inciso II."],x.s)
A.cIb=w(["A fila \xe9 pela conclus\xe3o: ju\xedzes e tribunais atendem preferencialmente \xe0 ordem cronol\xf3gica em que os processos ficaram prontos para senten\xe7a ou ac\xf3rd\xe3o, e a lista dos aptos a julgamento fica permanentemente dispon\xedvel para consulta p\xfablica em cart\xf3rio e na rede mundial de computadores.","Nove exclus\xf5es podem passar na frente: senten\xe7as em audi\xeancia, homologat\xf3rias de acordo ou de improced\xeancia liminar do pedido; julgamento em bloco para aplicar tese de casos repetitivos; recursos repetitivos e incidente de resolu\xe7\xe3o de demandas repetitivas; decis\xf5es dos arts. 485 e 932; embargos de declara\xe7\xe3o; agravo interno; prefer\xeancias legais e metas do Conselho Nacional de Justi\xe7a; processos criminais nos \xf3rg\xe3os com compet\xeancia penal; e causa urgente assim reconhecida por decis\xe3o fundamentada.","Prefer\xeancia legal tem fila pr\xf3pria: depois de elaborada a lista pr\xf3pria das prefer\xeancias, respeita-se a ordem cronol\xf3gica das conclus\xf5es tamb\xe9m entre elas, para um preferencial n\xe3o furar o outro sem crit\xe9rio.","Pedido novo n\xe3o compra lugar: depois que o processo entra na lista, requerimento da parte n\xe3o altera a ordem cronol\xf3gica, exceto quando implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia.","Quem sai para dilig\xeancia volta ao mesmo lugar: decidido o requerimento que reabriu a instru\xe7\xe3o ou converteu o julgamento em dilig\xeancia, o processo retorna \xe0 mesma posi\xe7\xe3o que ocupava antes na lista.","Primeiro lugar em dois casos: ocupa o primeiro lugar da lista o processo com senten\xe7a ou ac\xf3rd\xe3o anulado, salvo se precisar de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o, e tamb\xe9m o processo enquadrado no art. 1.040, inciso II, o reexame pelo tribunal de origem depois da tese firmada em recurso repetitivo."],x.s)
A.cwp=w(["Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o.","Lista p\xfablica em cart\xf3rio e na internet."],x.s)
A.cY5=new B.a1(A.eD,[A.cwp,"Quem ficou pronto primeiro, julga primeiro.","A fila"],x.M)
A.cyP=w(["Acordo homologado, improced\xeancia liminar e senten\xe7a em audi\xeancia.","Repetitivos, embargos de declara\xe7\xe3o e agravo interno.","Prefer\xeancias legais, metas do CNJ, criminais e urg\xeancia fundamentada."],x.s)
A.cYb=new B.a1(A.eD,[A.cyP,"S\xf3 as exclus\xf5es escritas furam a fila.","Quem passa na frente"],x.M)
A.cEU=w(["Pedido novo n\xe3o muda a posi\xe7\xe3o, salvo reabertura da instru\xe7\xe3o ou dilig\xeancia.","Depois da dilig\xeancia, volta \xe0 mesma posi\xe7\xe3o.","Senten\xe7a anulada e hip\xf3tese do art. 1.040, inciso II, v\xe3o ao primeiro lugar."],x.s)
A.cYp=new B.a1(A.eD,[A.cEU,"Ningu\xe9m perde o lugar por pedir.","Lugar protegido"],x.M)
A.cma=w([A.cY5,A.cYb,A.cYp],x.J)
A.cHu=w(["conclus\xe3o: o momento em que o processo, j\xe1 pronto, chega ao juiz ou relator para senten\xe7a ou ac\xf3rd\xe3o. \xc9 dessa data que a fila conta.","ordem cronol\xf3gica: julgar na sequ\xeancia do tempo, quem ficou pronto primeiro \xe9 decidido primeiro, de prefer\xeancia.","lista de processos aptos a julgamento: a fila p\xfablica dos processos prontos para decis\xe3o, consult\xe1vel em cart\xf3rio e na internet.","prefer\xeancias legais: prioridades que a lei d\xe1 a certas pessoas ou causas, organizadas em lista pr\xf3pria com ordem cronol\xf3gica entre elas.","convers\xe3o do julgamento em dilig\xeancia: pausa no julgamento para colher uma prova ou esclarecer um ponto antes de decidir.","casos repetitivos: muitos processos iguais sobre a mesma quest\xe3o, julgados com uma tese \xfanica que depois \xe9 aplicada em bloco."],x.s)
A.cxv=w(["ordem cronol\xf3gica de conclus\xe3o","lista p\xfablica","exclus\xf5es escritas na lei"],x.s)
A.cz9=w(["O processo fica concluso para senten\xe7a","Entra na lista p\xfablica de julgamento","Exclus\xf5es da lei podem passar na frente","Senten\xe7a sai na ordem da fila"],x.s)
A.cbi=w(["Situa\xe7\xe3o","Lugar"],x.s)
A.c0W=w(["Processo concluso","Na ordem cronol\xf3gica da lista"],x.s)
A.cO0=w(["Acordo, urg\xeancia e prefer\xeancias","Exclu\xeddos da fila comum"],x.s)
A.c7S=w(["Senten\xe7a anulada","Primeiro lugar da lista"],x.s)
A.c7p=w([A.c0W,A.cO0,A.c7S],x.E)
A.cYN=new B.a1(A.c_,["A fila da senten\xe7a",A.cbi,A.c7p],x.M)
A.cVv=new B.a1(A.Gt,[y.d,A.c5F,A.cIb,A.cma,"Ordem cronol\xf3gica de conclus\xe3o para senten\xe7a ou ac\xf3rd\xe3o, com lista p\xfablica, exclus\xf5es expressas, prefer\xeancias em lista pr\xf3pria e retorno ao primeiro lugar nas hip\xf3teses previstas.",A.cHu,"Entenda o art. 12: fila p\xfablica para sentenciar",A.cxv,A.cz9,A.cYN],x.M)
A.c3R=w(["lista consultada pela internet","dilig\xeancia sem perder o lugar","senten\xe7a anulada volta ao topo"],x.s)
A.c3F=w(["O processo de Carlos fica concluso","Ele acompanha a lista p\xfablica","A dilig\xeancia pausa e ele volta \xe0 mesma posi\xe7\xe3o","Anulada a senten\xe7a, ele vai ao primeiro lugar"],x.s)
A.cEr=w(["Momento","Posi\xe7\xe3o"],x.s)
A.c6s=w(["Conclus\xe3o para senten\xe7a","Entra na lista p\xfablica"],x.s)
A.c9L=w(["Pedido de pressa","N\xe3o muda o lugar"],x.s)
A.cAY=w(["Senten\xe7a anulada","Primeiro lugar para nova decis\xe3o"],x.s)
A.cws=w([A.c6s,A.c9L,A.cAY],x.E)
A.cZ6=new B.a1(A.c_,["Na fila do Carlos",A.cEr,A.cws],x.M)
A.cVH=new B.a1(A.eC,["Carlos processou a construtora que atrasou a entrega do apartamento dele e, depois da audi\xeancia e das provas, o processo ficou concluso para senten\xe7a, entrando na lista p\xfablica que ele passou a consultar pela internet. Carlos viu outros casos serem decididos antes do dele sem que isso fosse furo de fila: uma vizinha fechou acordo em audi\xeancia e teve a senten\xe7a homologat\xf3ria na hora, um pedido sem fundamento foi julgado improcedente liminarmente, dezenas de processos iguais sobre a mesma taxa foram decididos em bloco com a tese dos casos repetitivos, um recurso repetitivo e um incidente de resolu\xe7\xe3o de demandas repetitivas foram julgados pelo tribunal, decis\xf5es de extin\xe7\xe3o e decis\xf5es do relator sa\xedram pelos arts. 485 e 932, embargos de declara\xe7\xe3o e um agravo interno foram resolvidos fora da fila, uma idosa com prefer\xeancia legal e uma meta do Conselho Nacional de Justi\xe7a avan\xe7aram, um processo criminal da mesma vara com compet\xeancia penal foi julgado antes e um caso de urg\xeancia, reconhecida em decis\xe3o fundamentada, passou na frente. Entre os preferenciais, Carlos percebeu que tamb\xe9m havia ordem: a lista pr\xf3pria respeitava a cronologia das conclus\xf5es. Ele apresentou um requerimento pedindo pressa e o lugar dele n\xe3o mudou, porque pedido da parte n\xe3o altera a ordem. Quando o juiz converteu o julgamento em dilig\xeancia para ouvir uma testemunha que faltava, o processo saiu da fila por um tempo e, decidida a dilig\xeancia, voltou exatamente \xe0 mesma posi\xe7\xe3o. No fim, a senten\xe7a saiu, a construtora recorreu e o tribunal anulou a decis\xe3o por falta de fundamenta\xe7\xe3o: sem necessidade de nova prova, o processo de Carlos ocupou o primeiro lugar da lista para a nova senten\xe7a, do mesmo jeito que aconteceria com um caso enquadrado no art. 1.040, inciso II, voltando para reexame depois de tese firmada em recurso repetitivo.","Carlos acompanha o lugar dele na lista",A.c3R,A.c3F,A.cZ6],x.M)
A.ceo=w(["Pergunta: a ordem cronol\xf3gica \xe9 absoluta, sem nenhuma exce\xe7\xe3o? Resposta: n\xe3o. Ela \xe9 preferencial e o \xa7 2\xba exclui nove grupos, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais e urg\xeancia fundamentada.","Pergunta: a fila conta da data em que a a\xe7\xe3o foi protocolada? Resposta: n\xe3o. Conta da conclus\xe3o, quando o processo ficou pronto para senten\xe7a ou ac\xf3rd\xe3o nas m\xe3os do juiz ou do relator.","Pergunta: apresentar um requerimento pedindo pressa faz o processo andar na lista? Resposta: n\xe3o. Depois da inclus\xe3o na lista, o requerimento n\xe3o altera a ordem, exceto se implicar reabertura da instru\xe7\xe3o ou convers\xe3o do julgamento em dilig\xeancia, e nesse caso o processo depois retorna \xe0 mesma posi\xe7\xe3o.","Pergunta: quem tem prefer\xeancia legal fura at\xe9 os outros preferenciais mais antigos? Resposta: n\xe3o. Elaborada a lista pr\xf3pria, respeita-se a ordem cronol\xf3gica das conclus\xf5es entre as prefer\xeancias legais.","Pergunta: senten\xe7a anulada volta para o fim da fila? Resposta: n\xe3o. O processo ocupa o primeiro lugar da lista, salvo se houver necessidade de dilig\xeancia ou complementa\xe7\xe3o da instru\xe7\xe3o. O mesmo primeiro lugar vale para a hip\xf3tese do art. 1.040, inciso II."],x.s)
A.d0y=new B.a1(A.e_,["Senten\xe7a na ordem da fila, sem furar sem motivo","Ju\xedzes e tribunais devem sentenciar e julgar seguindo, de prefer\xeancia, a ordem cronol\xf3gica em que os processos ficaram prontos para decis\xe3o. A lista de espera \xe9 p\xfablica, e s\xf3 os casos que a pr\xf3pria regra exclui podem passar na frente.","A fila conta da conclus\xe3o, o momento em que o processo chega pronto \xe0s m\xe3os do juiz ou do relator para senten\xe7a ou ac\xf3rd\xe3o. Quem concluiu primeiro, em regra, \xe9 julgado primeiro, e qualquer pessoa pode consultar a lista no cart\xf3rio e na internet. As exclus\xf5es cobrem decis\xf5es que nascem prontas ou urgentes, como acordo homologado, embargos de declara\xe7\xe3o, prefer\xeancias legais, metas do Conselho Nacional de Justi\xe7a e urg\xeancia reconhecida em decis\xe3o fundamentada. Pedido novo da parte n\xe3o muda o lugar na fila, salvo se reabrir a instru\xe7\xe3o ou virar dilig\xeancia, e processo com senten\xe7a anulada ou na hip\xf3tese do art. 1.040, inciso II, volta para o primeiro lugar.",A.cVv,A.cVH,A.ceo,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
A.c5U=w(["Art. 11. Todos os julgamentos dos \xf3rg\xe3os do Poder Judici\xe1rio ser\xe3o p\xfablicos, e fundamentadas todas as decis\xf5es, sob pena de nulidade.","Par\xe1grafo \xfanico. Nos casos de segredo de justi\xe7a, pode ser autorizada a presen\xe7a somente das partes, de seus advogados, de defensores p\xfablicos ou do Minist\xe9rio P\xfablico."],x.s)
A.c39=w(["Julgamento p\xfablico \xe9 a regra: qualquer pessoa pode entrar na sala, assistir \xe0 sess\xe3o e acompanhar o que os julgadores decidem.","Publicidade protege todo mundo: com a porta aberta, a sociedade fiscaliza a Justi\xe7a e as partes sabem que nada foi combinado escondido.","Toda decis\xe3o tem fundamento: o juiz escreve os motivos de fato e de direito que levaram \xe0quele resultado, enfrentando os argumentos capazes de mudar a conclus\xe3o.","Sem fundamento, a decis\xe3o \xe9 nula: a falta de explica\xe7\xe3o n\xe3o \xe9 detalhe de estilo, \xe9 defeito grave que derruba a decis\xe3o.","Segredo de justi\xe7a fecha a porta: nos casos que a lei protege, como muitos de fam\xedlia e de intimidade, pode ser autorizada s\xf3 a presen\xe7a das partes, dos advogados, dos defensores p\xfablicos e do Minist\xe9rio P\xfablico.","Segredo n\xe3o dispensa fundamento: mesmo com a sala fechada, a decis\xe3o continua precisando explicar os motivos para quem tem acesso ao processo."],x.s)
A.cxQ=w(["Qualquer pessoa assiste ao julgamento.","A sociedade fiscaliza a Justi\xe7a trabalhando."],x.s)
A.cYf=new B.a1(A.eD,[A.cxQ,"Justi\xe7a escondida n\xe3o \xe9 a regra.","Porta aberta"],x.M)
A.crU=w(["Toda decis\xe3o explica o porqu\xea.","Sem fundamento, a decis\xe3o \xe9 nula."],x.s)
A.cYj=new B.a1(A.eD,[A.crU,"Decidir sem explicar n\xe3o vale.","Motivo escrito"],x.M)
A.cdJ=w(["S\xf3 partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico podem estar presentes.","O fundamento continua obrigat\xf3rio."],x.s)
A.cY9=new B.a1(A.eD,[A.cdJ,"Fecha a porta, n\xe3o apaga o motivo.","Segredo de justi\xe7a"],x.M)
A.cts=w([A.cYf,A.cYj,A.cY9],x.J)
A.caK=w(["julgamento p\xfablico: sess\xe3o aberta, que qualquer pessoa pode assistir e acompanhar.","decis\xe3o fundamentada: decis\xe3o que escreve os motivos de fato e de direito do resultado.","nulidade: defeito grave que faz a decis\xe3o cair e precisar ser refeita.","segredo de justi\xe7a: prote\xe7\xe3o que restringe o acesso ao processo e \xe0 sala de julgamento nos casos previstos em lei.","\xf3rg\xe3os do Poder Judici\xe1rio: ju\xedzes, tribunais e demais \xf3rg\xe3os que julgam causas."],x.s)
A.c0X=w(["julgamento p\xfablico","decis\xe3o fundamentada","sem fundamento \xe9 nula"],x.s)
A.cA2=w(["A sess\xe3o acontece de porta aberta","Advogados e partes s\xe3o ouvidos","O juiz decide escrevendo os motivos","Quem perde entende e pode recorrer"],x.s)
A.cio=w(["Regra","Efeito"],x.s)
A.cq_=w(["Publicidade","Qualquer pessoa assiste ao julgamento"],x.s)
A.cg4=w(["Fundamenta\xe7\xe3o","Motivos de fato e de direito escritos"],x.s)
A.c8t=w(["Segredo de justi\xe7a","Sala restrita, fundamento continua"],x.s)
A.c8Q=w([A.cq_,A.cg4,A.c8t],x.E)
A.cZm=new B.a1(A.c_,["Porta e motivo",A.cio,A.c8Q],x.M)
A.cVx=new B.a1(A.Gt,[y.d,A.c5U,A.c39,A.cts,"Julgamentos p\xfablicos e decis\xf5es fundamentadas, sob pena de nulidade, com presen\xe7a restrita apenas nos casos de segredo de justi\xe7a.",A.caK,"Entenda o art. 11: porta aberta e motivo escrito",A.c0X,A.cA2,A.cZm],x.M)
A.cLP=w(["porta aberta no f\xf3rum","motivos escritos na senten\xe7a","guarda em segredo de justi\xe7a"],x.s)
A.c_L=w(["Fernanda entra e assiste ao julgamento","A ju\xedza explica provas, laudo e lei","Quem perdeu l\xea os motivos e recorre","Na guarda da prima, a sala fecha e o fundamento fica"],x.s)
A.cqb=w(["Caso","Como foi"],x.s)
A.cBI=w(["Indeniza\xe7\xe3o","P\xfablico, com Fernanda na plateia"],x.s)
A.cd8=w(["Guarda dos filhos","Segredo, s\xf3 pessoas autorizadas"],x.s)
A.co_=w(["As duas decis\xf5es","Fundamentadas, sob pena de nulidade"],x.s)
A.cRP=w([A.cBI,A.cd8,A.co_],x.E)
A.cYV=new B.a1(A.c_,["Nos dois julgamentos",A.cqb,A.cRP],x.M)
A.cVV=new B.a1(A.eC,["Fernanda \xe9 estudante de Direito e foi assistir, como qualquer pessoa do p\xfablico, ao julgamento de uma a\xe7\xe3o de indeniza\xe7\xe3o no f\xf3rum da cidade dela. A porta da sala estava aberta, ela sentou nos bancos do fundo e acompanhou os advogados falando e a ju\xedza decidindo. Na senten\xe7a, a ju\xedza n\xe3o escreveu s\xf3 o resultado: explicou quais provas convenceram, por que um laudo valeu mais que o outro e qual lei sustentava a condena\xe7\xe3o, de modo que quem perdeu entendeu os motivos e p\xf4de recorrer apontando onde discordava. Meses depois, Fernanda acompanhou a prima num processo de guarda dos filhos que tramitava em segredo de justi\xe7a. Dessa vez, a porta ficou fechada para o p\xfablico e s\xf3 entraram as partes, os advogados e o promotor de justi\xe7a, para proteger a intimidade das crian\xe7as. Mesmo assim, a decis\xe3o sobre a guarda veio escrita com todos os motivos, porque segredo fecha a sala, mas n\xe3o dispensa o fundamento. Se a ju\xedza tivesse decidido qualquer um dos dois casos sem explicar o porqu\xea, a decis\xe3o seria nula.","Fernanda assiste ao julgamento e l\xea os motivos",A.cLP,A.c_L,A.cYV],x.M)
A.cfE=w(["Pergunta: julgamento p\xfablico quer dizer que todo processo pode ser exposto sem limite? Resposta: n\xe3o. Nos casos de segredo de justi\xe7a, a presen\xe7a pode ficar restrita \xe0s partes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico.","Pergunta: decis\xe3o sem fundamento vale se o resultado estiver certo? Resposta: n\xe3o. Todas as decis\xf5es devem ser fundamentadas, sob pena de nulidade, mesmo quando o julgador tem certeza do resultado.","Pergunta: no segredo de justi\xe7a, o juiz pode decidir sem explicar os motivos? Resposta: n\xe3o. O segredo restringe quem assiste e quem acessa, mas a fundamenta\xe7\xe3o continua obrigat\xf3ria.","Pergunta: quem pode estar presente num julgamento em segredo de justi\xe7a? Resposta: somente as partes, seus advogados, defensores p\xfablicos ou o Minist\xe9rio P\xfablico, quando autorizada essa presen\xe7a restrita.","Pergunta: fundamentar \xe9 repetir o texto da lei na decis\xe3o? Resposta: n\xe3o. \xc9 explicar os motivos do caso concreto, ligando os fatos e as provas \xe0 conclus\xe3o, enfrentando os argumentos importantes das partes."],x.s)
A.d0z=new B.a1(A.e_,["Julgamento \xe0s claras e decis\xe3o explicada","Todo julgamento do Poder Judici\xe1rio \xe9 p\xfablico e toda decis\xe3o precisa ser fundamentada, com os motivos escritos. Decis\xe3o sem fundamento \xe9 nula. S\xf3 nos casos de segredo de justi\xe7a a presen\xe7a na sala pode ficar restrita \xe0s pessoas autorizadas.","Publicidade quer dizer que qualquer pessoa pode assistir ao julgamento e saber o que foi decidido, para a Justi\xe7a n\xe3o trabalhar escondida. Fundamenta\xe7\xe3o quer dizer que o juiz explica por que decidiu daquele jeito, enfrentando os argumentos importantes das partes. No segredo de justi\xe7a, como em muitos casos de fam\xedlia, a porta fecha para o p\xfablico, mas a decis\xe3o continua precisando de fundamento do mesmo jeito.",A.cVx,A.cVV,A.cfE,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
A.cHE=w(["Art. 9\xba. N\xe3o se proferir\xe1 decis\xe3o contra uma das partes sem que ela seja previamente ouvida.","Par\xe1grafo \xfanico. O disposto no caput n\xe3o se aplica:","I - \xe0 tutela provis\xf3ria de urg\xeancia;","II - \xe0s hip\xf3teses de tutela da evid\xeancia previstas no art. 311, incisos II e III;","III - \xe0 decis\xe3o prevista no art. 701."],x.s)
A.can=w(["A regra \xe9 ouvir antes: se a decis\xe3o vai prejudicar uma das partes, ela precisa ter sido chamada a falar antes de a decis\xe3o sair.","Oitiva de verdade, n\xe3o de faz de conta: a pessoa precisa saber do que est\xe1 sendo acusada ou cobrada e ter prazo e meio para responder e apresentar prova.","Primeira exce\xe7\xe3o, a urg\xeancia: na tutela provis\xf3ria de urg\xeancia, quando esperar pode causar dano grave ou fazer o direito desaparecer, o juiz pode decidir na hora e ouvir a outra parte logo depois.","Segunda exce\xe7\xe3o, a evid\xeancia dos incisos II e III do art. 311: cabe decidir antes quando fica caracterizado abuso do direito de defesa ou prop\xf3sito de enrolar, e tamb\xe9m no pedido de devolu\xe7\xe3o de bem fundado em prova documental de contrato de dep\xf3sito, com ordem de entrega do objeto guardado sob pena de multa.","Terceira exce\xe7\xe3o, a monit\xf3ria do art. 701: havendo prova escrita sem for\xe7a de t\xedtulo executivo, o juiz expede de in\xedcio o mandado de pagamento, de entrega de coisa ou de cumprimento de obriga\xe7\xe3o de fazer ou n\xe3o fazer, e o r\xe9u se defende depois, por embargos.","Fora dessas tr\xeas, n\xe3o tem atalho: decis\xe3o contra quem nunca foi ouvido fere o contradit\xf3rio e pode ser anulada, para o ato ser refeito com a oitiva que faltou."],x.s)
A.cBv=w(["Decis\xe3o contra uma parte s\xf3 depois de ouvi-la.","Ela conhece o pedido e pode responder e provar."],x.s)
A.cYa=new B.a1(A.eD,[A.cBv,"Primeiro ouve, depois decide.","A regra"],x.M)
A.chJ=w(["Urg\xeancia que n\xe3o pode esperar a resposta.","Evid\xeancia dos incisos II e III do art. 311.","Mandado inicial da monit\xf3ria, do art. 701."],x.s)
A.cYd=new B.a1(A.eD,[A.chJ,"Exce\xe7\xe3o fechada, n\xe3o \xe9 carta branca.","As tr\xeas exce\xe7\xf5es"],x.M)
A.com=w(["A parte atingida \xe9 ouvida logo em seguida.","Na monit\xf3ria, a defesa vem por embargos."],x.s)
A.cY8=new B.a1(A.eD,[A.com,"A oitiva atrasa na exce\xe7\xe3o, n\xe3o desaparece.","Depois da exce\xe7\xe3o"],x.M)
A.ceA=w([A.cYa,A.cYd,A.cY8],x.J)
A.cl7=w(["previamente ouvida: chamada a se manifestar antes da decis\xe3o, com chance real de responder e provar.","contradit\xf3rio pr\xe9vio: saber o que o outro lado pediu e poder responder antes de o juiz decidir contra voc\xea.","tutela provis\xf3ria de urg\xeancia: decis\xe3o r\xe1pida e tempor\xe1ria para evitar dano grave enquanto o processo n\xe3o termina.","tutela da evid\xeancia: decis\xe3o antecipada quando o direito de quem pede aparece muito claro nas provas, nas hip\xf3teses que a lei lista.","a\xe7\xe3o monit\xf3ria: cobran\xe7a ou pedido de entrega com prova escrita sem for\xe7a de t\xedtulo executivo, que come\xe7a com um mandado do juiz e admite defesa por embargos."],x.s)
A.c6x=w(["ouvir antes de decidir contra","tr\xeas exce\xe7\xf5es fechadas","oitiva depois, n\xe3o some"],x.s)
A.c6g=w(["Pedido contra uma das partes chega","A regra manda ouvir essa parte antes","Na exce\xe7\xe3o, decide e ouve logo depois","Fora das tr\xeas, decis\xe3o sem oitiva cai"],x.s)
A.cIl=w(["Situa\xe7\xe3o","Oitiva"],x.s)
A.cEf=w(["Caso comum","Antes da decis\xe3o contra"],x.s)
A.cwa=w(["Urg\xeancia e evid\xeancia dos incisos II e III","Depois da decis\xe3o r\xe1pida"],x.s)
A.col=w(["Monit\xf3ria do art. 701","Defesa por embargos"],x.s)
A.c6X=w([A.cEf,A.cwa,A.col],x.E)
A.cZ4=new B.a1(A.c_,["Regra e exce\xe7\xf5es",A.cIl,A.c6X],x.M)
A.cVu=new B.a1(A.Gt,[y.d,A.cHE,A.can,A.ceA,"Decis\xe3o contra uma das partes exige oitiva pr\xe9via dela, salvo tutela provis\xf3ria de urg\xeancia, tutela da evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o do art. 701.",A.cl7,"Entenda o art. 9: primeiro ouve, depois decide contra",A.c6x,A.c6g,A.cZ4],x.M)
A.cNV=w(["comprovantes de Pix","cirurgia urgente da m\xe3e","cheque prescrito de R$ 6.400"],x.s)
A.cL4=w(["O fornecedor cobra R$ 18.700 e pede bloqueio","Camila \xe9 citada e mostra os Pix pagos","S\xf3 faltam R$ 2.300 da entrega com defeito","Na urg\xeancia da m\xe3e, a decis\xe3o sai no mesmo dia"],x.s)
A.cG1=w(["Caso","Ordem da oitiva"],x.s)
A.cE0=w(["Cobran\xe7a da farinha","Camila ouvida antes do bloqueio"],x.s)
A.czs=w(["Cirurgia negada pelo plano","Urg\xeancia decidida e plano ouvido depois"],x.s)
A.cBH=w(["Cheque na monit\xf3ria","Mandado inicial e defesa por embargos"],x.s)
A.c3_=w([A.cE0,A.czs,A.cBH],x.E)
A.cZu=new B.a1(A.c_,["Na semana da Camila",A.cG1,A.c3_],x.M)
A.cVY=new B.a1(A.eC,["Camila tem uma padaria de bairro e foi processada pelo fornecedor de farinha, que cobrou R$ 18.700 e pediu o bloqueio imediato da conta da padaria, dizendo que ela nunca pagou nenhuma entrega. Camila tinha pago quase tudo por Pix e guardava os comprovantes. O juiz n\xe3o bloqueou nada de surpresa: mandou citar Camila, ela apresentou os comprovantes e mostrou que s\xf3 faltavam R$ 2.300 de uma entrega com defeito, e a decis\xe3o saiu depois de ouvir os dois lados. Na mesma semana, a m\xe3e de Camila precisou de uma cirurgia urgente negada pelo plano de sa\xfade, e a\xed o juiz concedeu a tutela de urg\xeancia no mesmo dia, antes de ouvir o plano, porque esperar a resposta colocaria a vida dela em risco, e o plano se manifestou logo depois. Camila tamb\xe9m viu o contr\xe1rio acontecer com o irm\xe3o, que guardava o carro de um amigo por contrato de dep\xf3sito e se recusava a devolver: com o contrato assinado nas m\xe3os do dono, o juiz ordenou a entrega do carro em tutela da evid\xeancia, sem ouvir o irm\xe3o antes, sob pena de multa. E quando Camila cobrou de um cliente um cheque prescrito de R$ 6.400 pela a\xe7\xe3o monit\xf3ria, o juiz expediu de in\xedcio o mandado de pagamento, e o cliente, citado, p\xf4de se defender por embargos. Fora dessas situa\xe7\xf5es, ningu\xe9m foi condenado sem antes falar.","Camila mostra os recibos antes de qualquer bloqueio",A.cNV,A.cL4,A.cZu],x.M)
A.ca1=w(["Pergunta: o juiz pode decidir contra uma parte sem ouvi-la para o processo andar mais r\xe1pido? Resposta: n\xe3o. Rapidez n\xe3o \xe9 exce\xe7\xe3o. S\xf3 urg\xeancia, evid\xeancia dos incisos II e III do art. 311 e a decis\xe3o monit\xf3ria do art. 701 permitem decidir antes da oitiva.","Pergunta: toda tutela da evid\xeancia dispensa ouvir a outra parte antes? Resposta: n\xe3o. S\xf3 as hip\xf3teses dos incisos II e III do art. 311, abuso de defesa ou prop\xf3sito protelat\xf3rio e pedido de devolu\xe7\xe3o de bem com prova documental de dep\xf3sito. As demais hip\xf3teses do art. 311 exigem a oitiva pr\xe9via.","Pergunta: na urg\xeancia, a parte atingida nunca \xe9 ouvida? Resposta: \xe9 ouvida depois. A exce\xe7\xe3o s\xf3 muda a ordem, porque esperar colocaria o direito em risco. A defesa continua existindo e pode derrubar a medida.","Pergunta: na monit\xf3ria, o mandado inicial j\xe1 \xe9 condena\xe7\xe3o definitiva sem defesa? Resposta: n\xe3o. O r\xe9u \xe9 citado e pode embargar. Se embargar, o caso segue como processo comum e o juiz decide depois de ouvir os dois lados.","Pergunta: ouvir a parte \xe9 s\xf3 mandar uma intima\xe7\xe3o qualquer, mesmo sem prazo real para responder? Resposta: n\xe3o. A oitiva precisa ser pr\xe9via e efetiva, com conhecimento do pedido e oportunidade concreta de se manifestar e provar."],x.s)
A.d0A=new B.a1(A.e_,["Ningu\xe9m perde sem antes poder falar","Antes de decidir contra uma pessoa, o juiz precisa dar a ela a chance de se manifestar. S\xf3 em tr\xeas situa\xe7\xf5es bem espec\xedficas a decis\xe3o pode sair antes dessa oitiva: urg\xeancia, certas hip\xf3teses de tutela da evid\xeancia e a ordem inicial da a\xe7\xe3o monit\xf3ria.","Ser ouvida antes n\xe3o \xe9 favor, \xe9 a regra que protege quem pode sair prejudicado da decis\xe3o. A pessoa precisa conhecer o pedido e ter oportunidade real de responder, juntar documento e mostrar a sua vers\xe3o. As exce\xe7\xf5es existem porque, em alguns casos, esperar a resposta faria o direito perder o sentido, ou porque a lei criou um caminho r\xe1pido em que a defesa vem logo depois, como nos embargos da monit\xf3ria.",A.cVu,A.cVY,A.ca1,"metodo_leigo_cpc_lote_009_012_2026_12_20"],x.M)
A.cyL=w(["Medida pedida por outro pa\xeds: localizar pessoa, obter informa\xe7\xe3o ou praticar ato de coopera\xe7\xe3o no Brasil.","Sem decis\xe3o judicial estrangeira direta: o pedido n\xe3o nasce de senten\xe7a ou decis\xe3o de juiz de fora.","Sem ju\xedzo de deliba\xe7\xe3o: n\xe3o h\xe1 decis\xe3o estrangeira para o Brasil examinar e homologar antes.","Aux\xedlio direto \xe9 o caminho: a autoridade brasileira coopera diretamente na medida pedida.","Com decis\xe3o estrangeira a homologar, muda a via: senten\xe7a de fora que precisa valer aqui segue homologa\xe7\xe3o, n\xe3o aux\xedlio direto.","A pergunta que decide a via: a medida decorre diretamente de decis\xe3o jurisdicional estrangeira submetida a deliba\xe7\xe3o? Se n\xe3o, aux\xedlio direto."],x.s)
A.cMd=w(["Art. 28. Cabe aux\xedlio direto quando a medida n\xe3o decorrer diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil."],x.s)
A.cAS=w(["aux\xedlio direto: coopera\xe7\xe3o prestada diretamente, sem homologar decis\xe3o estrangeira.","deliba\xe7\xe3o: exame da decis\xe3o estrangeira para ela produzir efeitos no Brasil.","autoridade jurisdicional estrangeira: o juiz ou tribunal do outro pa\xeds.","medida: o ato concreto pedido na coopera\xe7\xe3o, como localizar pessoa ou obter informa\xe7\xe3o."],x.s)
A.cy9=w(["Medida de coopera\xe7\xe3o.","Ajuda pedida ao Brasil.","Ato concreto a praticar aqui."],x.s)
A.cXy=new B.a1(A.bL,["O pedido",A.cy9,"O pedido \xe9 de ajuda, n\xe3o de senten\xe7a."],x.M)
A.cpz=w(["Sem decis\xe3o judicial estrangeira direta.","Sem senten\xe7a para homologar.","Sem ju\xedzo de deliba\xe7\xe3o."],x.s)
A.cXw=new B.a1(A.bL,["O que n\xe3o existe",A.cpz,"Falta a pe\xe7a que exigiria homologa\xe7\xe3o."],x.M)
A.cdY=w(["Aux\xedlio direto cabe.","Autoridade brasileira ajuda.","Coopera\xe7\xe3o anda sem deliba\xe7\xe3o."],x.s)
A.cY_=new B.a1(A.bL,["O caminho",A.cdY,"Direto porque n\xe3o h\xe1 decis\xe3o a examinar."],x.M)
A.cRQ=w([A.cXy,A.cXw,A.cY_],x.J)
A.c5x=w(["aux\xedlio direto","sem decis\xe3o estrangeira","sem ju\xedzo de deliba\xe7\xe3o"],x.s)
A.c3i=w(["Um pa\xeds pede ajuda ao Brasil","A medida n\xe3o nasce de decis\xe3o judicial estrangeira","N\xe3o h\xe1 senten\xe7a para passar por deliba\xe7\xe3o","O Brasil coopera por aux\xedlio direto"],x.s)
A.c3T=w(["Situa\xe7\xe3o","Via"],x.s)
A.ckh=w(["Localizar testemunha no Brasil","Aux\xedlio direto"],x.s)
A.cjc=w(["Obter informa\xe7\xe3o sem senten\xe7a de fora","Aux\xedlio direto"],x.s)
A.cAN=w(["Fazer senten\xe7a estrangeira valer aqui","Homologa\xe7\xe3o, com deliba\xe7\xe3o"],x.s)
A.cqf=w([A.ckh,A.cjc,A.cAN],x.E)
A.cZp=new B.a1(A.c_,["Aux\xedlio direto ou homologa\xe7\xe3o",A.c3T,A.cqf],x.M)
A.cUG=new B.a1(A.fI,["Entenda o art. 28: quando a ajuda \xe9 direta, sem deliba\xe7\xe3o","Sem decis\xe3o jurisdicional estrangeira para passar pelo ju\xedzo de deliba\xe7\xe3o no Brasil, a medida segue por aux\xedlio direto.",A.cyL,A.cMd,"LIVRO II \u203a DA FUN\xc7\xc3O JURISDICIONAL \u203a T\xcdTULO II \u203a CAP\xcdTULO II \u203a DA COOPERA\xc7\xc3O INTERNACIONAL \u203a SE\xc7\xc3O II \u203a DO AUX\xcdLIO DIRETO",A.cAS,A.cRQ,A.c5x,A.c3i,A.cZp],x.M)
A.cjm=w(["testemunha mudou para o Brasil","endere\xe7o confirmado aqui","sem senten\xe7a para homologar"],x.s)
A.cmx=w(["A investiga\xe7\xe3o estrangeira perde a testemunha","O pedido de ajuda chega ao Brasil","A autoridade brasileira localiza a pessoa","As informa\xe7\xf5es voltam pelo canal oficial"],x.s)
A.caT=w(["Elemento","Consequ\xeancia"],x.s)
A.cwm=w(["Sem decis\xe3o judicial estrangeira","Nada para homologar"],x.s)
A.cf7=w(["Sem ju\xedzo de deliba\xe7\xe3o","Via direta aberta"],x.s)
A.cjI=w(["Medida de localiza\xe7\xe3o","Aux\xedlio direto do art. 28"],x.s)
A.cN1=w([A.cwm,A.cf7,A.cjI],x.E)
A.cZf=new B.a1(A.c_,["No caso da testemunha",A.caT,A.cN1],x.M)
A.cVW=new B.a1(A.eC,["Uma autoridade estrangeira investigava um desvio e precisava localizar uma testemunha que tinha se mudado para o Brasil, al\xe9m de confirmar o endere\xe7o atual dela. N\xe3o havia senten\xe7a nem decis\xe3o de juiz estrangeiro para produzir efeitos aqui, s\xf3 um pedido de ajuda para encontrar a pessoa e obter informa\xe7\xf5es. O pedido seguiu por aux\xedlio direto: a autoridade brasileira localizou a testemunha, confirmou o endere\xe7o e transmitiu as informa\xe7\xf5es pelo canal da coopera\xe7\xe3o, sem ju\xedzo de deliba\xe7\xe3o, porque nenhuma decis\xe3o jurisdicional estrangeira precisava ser homologada.","Testemunha localizada por aux\xedlio direto",A.cjm,A.cmx,A.cZf],x.M)
A.cwn=w(["Pergunta: aux\xedlio direto serve para fazer senten\xe7a estrangeira valer no Brasil? Resposta: n\xe3o. Senten\xe7a estrangeira que precisa produzir efeitos aqui segue homologa\xe7\xe3o, com deliba\xe7\xe3o.","Pergunta: o que \xe9 ju\xedzo de deliba\xe7\xe3o? Resposta: o exame da decis\xe3o estrangeira antes de ela produzir efeitos no Brasil.","Pergunta: localizar testemunha no Brasil sem decis\xe3o judicial estrangeira cabe em aux\xedlio direto? Resposta: sim. A medida n\xe3o decorre diretamente de decis\xe3o a ser submetida a deliba\xe7\xe3o.","Pergunta: basta o pedido vir de outro pa\xeds para ser aux\xedlio direto? Resposta: n\xe3o. O crit\xe9rio \xe9 a medida n\xe3o decorrer diretamente de decis\xe3o jurisdicional estrangeira a delibar.","Pergunta: aux\xedlio direto dispensa qualquer regra da coopera\xe7\xe3o? Resposta: n\xe3o. Ele \xe9 uma via da coopera\xe7\xe3o internacional e segue as regras dela."],x.s)
A.d0B=new B.a1(A.e_,["Aux\xedlio direto: ajuda sem decis\xe3o estrangeira para homologar","Cabe aux\xedlio direto quando a medida n\xe3o decorre diretamente de decis\xe3o de autoridade jurisdicional estrangeira a ser submetida a ju\xedzo de deliba\xe7\xe3o no Brasil.","Deliba\xe7\xe3o \xe9 o exame que o Brasil faz de uma decis\xe3o estrangeira antes de ela produzir efeitos aqui, como na homologa\xe7\xe3o. Se a medida pedida n\xe3o nasce diretamente de uma decis\xe3o judicial estrangeira desse tipo, o caminho \xe9 o aux\xedlio direto: a autoridade brasileira ajuda de forma direta, sem transformar o pedido em julgamento sobre uma senten\xe7a de fora. Localizar pessoa, obter informa\xe7\xe3o e praticar ato de coopera\xe7\xe3o sem decis\xe3o estrangeira a homologar s\xe3o o terreno t\xedpico do aux\xedlio direto.",A.cUG,A.cVW,A.cwn,"metodo_leigo_cpc_lote_025_028_2026_12_20"],x.M)
A.chh=w(["Solu\xe7\xe3o integral: o juiz resolve o caso inteiro, o m\xe9rito, e n\xe3o s\xf3 um peda\xe7o da briga.","Prazo razo\xe1vel: o processo precisa andar em tempo justo, sem ficar parado anos numa gaveta.","Razo\xe1vel n\xe3o \xe9 instant\xe2neo: prova, audi\xeancia e defesa levam tempo, mas demora sem motivo n\xe3o \xe9 aceita.","Atividade satisfativa: depois da decis\xe3o, vem a etapa de cumprir, pagar, entregar, desocupar, fazer acontecer.","Ganhar e n\xe3o receber n\xe3o resolve: senten\xe7a sem cumprimento deixa o direito s\xf3 no papel.","As partes tamb\xe9m ajudam: quem atrasa de prop\xf3sito, esconde bem ou some prejudica o prazo de todos."],x.s)
A.cQE=w(["Art. 4\xba. As partes t\xeam o direito de obter em prazo razo\xe1vel a solu\xe7\xe3o integral do m\xe9rito, inclu\xedda a atividade satisfativa."],x.s)
A.cyJ=w(["m\xe9rito: o cora\xe7\xe3o da briga, quem tem raz\xe3o no pedido principal.","prazo razo\xe1vel: tempo justo para o processo andar, sem pressa que atropela e sem demora que eterniza.","atividade satisfativa: a etapa que entrega o resultado, pagamento, entrega do bem, cumprimento da ordem.","solu\xe7\xe3o integral: resolver o caso por completo, n\xe3o deixar peda\xe7o pendurado."],x.s)
A.cB_=w(["solu\xe7\xe3o integral","prazo razo\xe1vel","atividade satisfativa"],x.s)
A.cPk=w(["O caso \xe9 resolvido por completo","Em prazo razo\xe1vel, sem eternidade","Vem a atividade satisfativa","O direito \xe9 entregue na vida real"],x.s)
A.cjV=w(["Etapa","O que entrega"],x.s)
A.cQT=w(["Senten\xe7a","Quem tem raz\xe3o no papel"],x.s)
A.c9B=w(["Cumprimento","Pagamento, entrega ou desocupa\xe7\xe3o"],x.s)
A.cND=w(["Prazo razo\xe1vel","Tempo justo em todas as etapas"],x.s)
A.c60=w([A.cQT,A.c9B,A.cND],x.E)
A.cYQ=new B.a1(A.c_,["Ganhar de verdade",A.cjV,A.c60],x.M)
A.cb9=w(["O m\xe9rito inteiro resolvido.","Nada de peda\xe7o pendurado."],x.s)
A.cXb=new B.a1(A.bL,["Completa",A.cb9,"Solu\xe7\xe3o integral, n\xe3o meia solu\xe7\xe3o."],x.M)
A.c5w=w(["Prazo razo\xe1vel para andar.","Demora sem motivo fere o direito."],x.s)
A.cXA=new B.a1(A.bL,["No tempo justo",A.c5w,"Nem atropelo, nem eternidade."],x.M)
A.ceW=w(["Atividade satisfativa entrega o resultado.","Papel sem cumprimento n\xe3o basta."],x.s)
A.cXD=new B.a1(A.bL,["De verdade",A.ceW,"Ganhar \xe9 receber."],x.M)
A.csI=w([A.cXb,A.cXA,A.cXD],x.J)
A.d02=new B.a1(A.Gs,["Entenda o art. 4: solu\xe7\xe3o completa, sem eternidade","Solu\xe7\xe3o integral do m\xe9rito em prazo razo\xe1vel, incluindo a atividade que satisfaz o direito de verdade.",A.chh,A.cQE,y.d,A.cyJ,A.cB_,A.cPk,A.cYQ,A.csI],x.M)
A.cbX=w(["senten\xe7a n\xe3o basta","chaves na m\xe3o","prazo razo\xe1vel"],x.s)
A.c_H=w(["Dona Cleusa entra com a a\xe7\xe3o","O juiz ouve os dois e decide a favor dela","Vem a atividade satisfativa, desocupar a casa","Ela recebe as chaves e volta para casa"],x.s)
A.c9r=w(["Etapa","Resultado"],x.s)
A.clC=w(["Senten\xe7a","Direito reconhecido no papel"],x.s)
A.cqi=w(["Desocupa\xe7\xe3o","Casa vazia de verdade"],x.s)
A.cAH=w(["Chaves entregues","Solu\xe7\xe3o completa"],x.s)
A.cks=w([A.clC,A.cqi,A.cAH],x.E)
A.cZ_=new B.a1(A.c_,["No caso da dona Cleusa",A.c9r,A.cks],x.M)
A.d_5=new B.a1(A.Gu,["Dona Cleusa recebe a casa de volta","Dona Cleusa alugou a casinha dela para um inquilino que parou de pagar e se recusou a sair. Ela entrou com a a\xe7\xe3o, o juiz ouviu os dois lados e decidiu a favor dela, mandando desocupar o im\xf3vel. Pelo art. 4, o direito de dona Cleusa n\xe3o termina nessa senten\xe7a: ela tem direito \xe0 solu\xe7\xe3o completa em prazo razo\xe1vel, incluindo a atividade satisfativa, que \xe9 a entrega real das chaves e da casa vazia. Se o inquilino enrolasse por anos depois da decis\xe3o, o processo estaria ferindo esse direito, porque ganhar no papel sem voltar para a pr\xf3pria casa n\xe3o resolve a vida de ningu\xe9m.",A.cbX,A.c_H,A.cZ_],x.M)
A.c4h=w(["Pergunta: prazo razo\xe1vel quer dizer decis\xe3o imediata? Resposta: n\xe3o. \xc9 tempo justo, com prova e defesa, sem demora sem motivo.","Pergunta: solu\xe7\xe3o integral \xe9 s\xf3 a senten\xe7a? Resposta: n\xe3o. Inclui a atividade satisfativa, o cumprimento de verdade.","Pergunta: ganhou a causa e nunca recebeu, est\xe1 tudo certo? Resposta: n\xe3o. O direito \xe9 \xe0 solu\xe7\xe3o completa, incluindo receber.","Pergunta: o art. 4 protege s\xf3 quem entra com a a\xe7\xe3o? Resposta: as partes t\xeam esse direito, autor e r\xe9u.","Pergunta: processo parado anos numa gaveta \xe9 normal e aceito? Resposta: n\xe3o. Fere o direito ao prazo razo\xe1vel."],x.s)
A.d0C=new B.a1(A.e_,["Ganhar no papel n\xe3o basta, tem que receber de verdade","Voc\xea tem direito a uma solu\xe7\xe3o completa do seu caso, em prazo razo\xe1vel. E solu\xe7\xe3o completa inclui a parte que faz a decis\xe3o acontecer de verdade, n\xe3o s\xf3 a senten\xe7a bonita no papel.","Processo que demora anos sem andar fere esse direito. E ganhar a causa sem nunca receber o dinheiro, a casa ou o bem tamb\xe9m n\xe3o resolve: a atividade satisfativa \xe9 a etapa que entrega o resultado na vida real.",A.d02,A.d_5,A.c4h,"metodo_leigo_piloto_cpc_art4_mason_2026_12_20"],x.M)
A.cs2=w(["Paridade \xe9 igualdade de chances: o que um lado pode fazer no processo, o outro tamb\xe9m pode, nas mesmas condi\xe7\xf5es.","Vale para direitos e faculdades: pedir prova, juntar documento, recorrer e ser ouvido s\xe3o oportunidades dos dois lados.","Vale para a defesa: cada parte conhece os argumentos e as provas do outro e tem prazo real para responder antes da decis\xe3o.","Vale para \xf4nus, deveres e san\xe7\xf5es: quem tem o dever de provar, cumprir prazo ou pagar multa \xe9 tratado pela mesma r\xe9gua, sem privil\xe9gio inventado.","Diferen\xe7a prevista em lei n\xe3o \xe9 privil\xe9gio: prazo em dobro para a Fazenda e invers\xe3o do \xf4nus da prova do consumidor existem para equilibrar for\xe7as desiguais.","O juiz zela pelo contradit\xf3rio efetivo: ele n\xe3o decide de surpresa, com base em fato ou documento que uma das partes n\xe3o teve chance de enfrentar."],x.s)
A.c9u=w(["Art. 7\xba. \xc9 assegurada \xe0s partes paridade de tratamento em rela\xe7\xe3o ao exerc\xedcio de direitos e faculdades processuais, aos meios de defesa, aos \xf4nus, aos deveres e \xe0 aplica\xe7\xe3o de san\xe7\xf5es processuais, competindo ao juiz zelar pelo efetivo contradit\xf3rio."],x.s)
A.cEt=w(["paridade de tratamento: igualdade de oportunidades entre autor e r\xe9u ao longo de todo o processo.","contradit\xf3rio efetivo: o direito real de saber o que o outro lado apresentou e responder antes de o juiz decidir, sem decis\xe3o de surpresa.","faculdades processuais: as possibilidades que a parte pode exercer se quiser, como recorrer, pedir prova ou desistir de um pedido.","\xf4nus processual: o encargo de fazer algo para n\xe3o sofrer a consequ\xeancia, como o \xf4nus de provar o que se alega.","san\xe7\xf5es processuais: puni\xe7\xf5es dentro do processo, como multa por m\xe1-f\xe9 ou por ato atentat\xf3rio \xe0 dignidade da Justi\xe7a."],x.s)
A.cjT=w(["Direitos, faculdades e meios de defesa para os dois lados.","\xd4nus, deveres e san\xe7\xf5es pela mesma r\xe9gua.","Sem privil\xe9gio criado pelo juiz."],x.s)
A.cY2=new B.a1(A.eD,[A.cjT,"Paridade \xe9 a regra do jogo limpo.","Mesmas chances"],x.M)
A.caN=w(["Prazo maior da Fazenda P\xfablica, previsto em lei.","Invers\xe3o do \xf4nus da prova em favor do consumidor.","Diferen\xe7a que equilibra for\xe7a desigual."],x.s)
A.cY4=new B.a1(A.eD,[A.caN,"Tratar desigual os desiguais tamb\xe9m \xe9 igualdade.","Diferen\xe7a da lei"],x.M)
A.cEW=w(["Nada de decis\xe3o de surpresa.","Documento novo, prazo para o outro lado responder.","Contradit\xf3rio de verdade, n\xe3o s\xf3 no papel."],x.s)
A.cYh=new B.a1(A.eD,[A.cEW,"Quem n\xe3o p\xf4de responder n\xe3o foi ouvido.","Juiz zelando"],x.M)
A.cF1=w([A.cY2,A.cY4,A.cYh],x.J)
A.cer=w(["paridade de tratamento","contradit\xf3rio efetivo","sem decis\xe3o de surpresa"],x.s)
A.ctJ=w(["Um lado apresenta prova ou argumento","O outro lado conhece o material","Prazo real para responder","S\xf3 ent\xe3o o juiz decide"],x.s)
A.c2i=w(["Direitos e defesa","Oportunidades iguais aos dois lados"],x.s)
A.cif=w(["\xd4nus, deveres e san\xe7\xf5es","Mesma r\xe9gua, sem privil\xe9gio inventado"],x.s)
A.c61=w(["Diferen\xe7a prevista em lei","Equilibra for\xe7as desiguais"],x.s)
A.cFB=w([A.c2i,A.cif,A.c61],x.E)
A.cZt=new B.a1(A.c_,["Mesmas chances",A.a9g,A.cFB],x.M)
A.cUA=new B.a1(A.fI,["Entenda o art. 7: paridade de tratamento e contradit\xf3rio de verdade","\xc9 assegurada \xe0s partes paridade de tratamento nos direitos, na defesa, nos \xf4nus, nos deveres e nas san\xe7\xf5es, cabendo ao juiz zelar pelo efetivo contradit\xf3rio.",A.cs2,A.c9u,y.d,A.cEt,A.cF1,A.cer,A.ctJ,A.cZt],x.M)
A.cb3=w(["planilha nova do banco","prazo para responder","encargo cobrado em dobro"],x.s)
A.cfg=w(["O banco junta planilha nova de R$ 14.600","A ju\xedza manda entregar c\xf3pia a S\xf4nia","S\xf4nia aponta o encargo repetido e o banco responde","A d\xedvida cai para o valor correto"],x.s)
A.cJw=w(["Momento","Direito garantido"],x.s)
A.cmc=w(["Planilha nova no processo","Conhecer o documento"],x.s)
A.cGT=w(["Prazo aberto pela ju\xedza","Responder antes da decis\xe3o"],x.s)
A.cR1=w(["Senten\xe7a","Valor corrigido com os dois ouvidos"],x.s)
A.c8N=w([A.cmc,A.cGT,A.cR1],x.E)
A.cZl=new B.a1(A.c_,["Na causa da S\xf4nia",A.cJw,A.c8N],x.M)
A.cVB=new B.a1(A.eC,["S\xf4nia foi processada pelo banco por uma d\xedvida de cart\xe3o de cr\xe9dito de R$ 14.600 e se defendeu dizendo que parte do valor era juros cobrados acima do contrato. Depois da defesa dela, o banco juntou uma planilha nova, com uma coluna de encargos que nunca tinha aparecido no processo, e pediu a condena\xe7\xe3o imediata de S\xf4nia. A ju\xedza n\xe3o decidiu na hora. Ela mandou entregar c\xf3pia da planilha a S\xf4nia e abriu prazo para ela se manifestar, do mesmo jeito que o banco teve prazo para responder \xe0 defesa dela. S\xf4nia apontou que a coluna nova repetia encargos j\xe1 cobrados em outra coluna, o banco foi ouvido de novo e s\xf3 ent\xe3o a ju\xedza decidiu, reduzindo a d\xedvida ao valor correto. Os dois lados tiveram as mesmas chances de apresentar prova, responder e ser ouvidos, e ningu\xe9m foi condenado com base em documento que n\xe3o p\xf4de enfrentar.","S\xf4nia responde \xe0 planilha nova do banco",A.cb3,A.cfg,A.cZl],x.M)
A.c6v=w(["Pergunta: paridade de tratamento obriga prazos e regras id\xeanticos para todo mundo, sempre? Resposta: n\xe3o. Diferen\xe7as previstas em lei para equilibrar for\xe7as desiguais, como o prazo da Fazenda P\xfablica, convivem com a paridade.","Pergunta: o juiz pode decidir com base em documento que s\xf3 um lado viu? Resposta: n\xe3o. Zelar pelo efetivo contradit\xf3rio impede a decis\xe3o de surpresa, sem chance de resposta da outra parte.","Pergunta: paridade vale s\xf3 para a defesa? Resposta: n\xe3o. Vale para direitos e faculdades, meios de defesa, \xf4nus, deveres e aplica\xe7\xe3o de san\xe7\xf5es processuais.","Pergunta: dar prazo para a parte responder a uma prova nova \xe9 favor do juiz? Resposta: n\xe3o. \xc9 dever dele, pois a paridade e o contradit\xf3rio efetivo s\xe3o assegurados \xe0s partes pelo art. 7.","Pergunta: a invers\xe3o do \xf4nus da prova em favor do consumidor quebra a paridade? Resposta: n\xe3o. Ela equilibra a desigualdade de for\xe7as entre consumidor e empresa, servindo \xe0 igualdade real entre os lados."],x.s)
A.d0D=new B.a1(A.e_,["Os dois lados jogam com as mesmas chances","Autor e r\xe9u t\xeam paridade de tratamento: as mesmas oportunidades para exercer direitos, se defender, cumprir \xf4nus e deveres e sofrer san\xe7\xf5es. E \xe9 o juiz quem zela para que o contradit\xf3rio seja de verdade, com cada lado sabendo o que o outro disse e podendo responder antes da decis\xe3o.","Paridade n\xe3o significa tratar todo mundo de forma id\xeantica em qualquer situa\xe7\xe3o. Quando a lei prev\xea uma diferen\xe7a para equilibrar for\xe7as desiguais, como prazo maior para a Fazenda P\xfablica ou a invers\xe3o do \xf4nus da prova em favor do consumidor, isso tamb\xe9m serve \xe0 igualdade real. O que a regra pro\xedbe \xe9 o juiz dar chance a um lado e negar ao outro sem motivo legal, ou decidir com base em documento e argumento que a parte contr\xe1ria nunca viu e n\xe3o p\xf4de responder.",A.cUA,A.cVB,A.c6v,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
A.c_J=w(["Amea\xe7a j\xe1 conta: se algu\xe9m est\xe1 prestes a invadir seu terreno ou cortar seu servi\xe7o sem direito, voc\xea n\xe3o precisa esperar o estrago.","Les\xe3o tamb\xe9m: se o preju\xedzo j\xe1 aconteceu, a porta do Judici\xe1rio continua aberta para reparar.","Arbitragem \xe9 permitida: se as partes combinaram em contrato, um \xe1rbitro escolhido pode decidir no lugar do juiz.","Acordo \xe9 caminho oficial: o Estado promove a solu\xe7\xe3o consensual dos conflitos sempre que poss\xedvel.","Concilia\xe7\xe3o e media\xe7\xe3o estimuladas: ju\xedzes, advogados, defensores p\xfablicos e Minist\xe9rio P\xfablico devem incentivar, inclusive com o processo j\xe1 aberto.","Acordo feito vale: o que fica combinado na concilia\xe7\xe3o ou media\xe7\xe3o \xe9 levado a s\xe9rio e pode ser cobrado."],x.s)
A.cg1=w(["Art. 3\xba. N\xe3o se excluir\xe1 da aprecia\xe7\xe3o jurisdicional amea\xe7a ou les\xe3o a direito.","\xa7 1\xba. \xc9 permitida a arbitragem, na forma da lei.","\xa7 2\xba. O Estado promover\xe1, sempre que poss\xedvel, a solu\xe7\xe3o consensual dos conflitos.","\xa7 3\xba. A concilia\xe7\xe3o, a media\xe7\xe3o e outros m\xe9todos de solu\xe7\xe3o consensual de conflitos dever\xe3o ser estimulados por ju\xedzes, advogados, defensores p\xfablicos e membros do Minist\xe9rio P\xfablico, inclusive no curso do processo judicial."],x.s)
A.cRf=w(["aprecia\xe7\xe3o jurisdicional: o juiz olhar o caso e decidir, ningu\xe9m pode fechar essa porta.","amea\xe7a a direito: o preju\xedzo ainda n\xe3o aconteceu, mas est\xe1 a caminho.","arbitragem: as partes combinam que um \xe1rbitro, fora do Judici\xe1rio, vai decidir a disputa.","concilia\xe7\xe3o e media\xe7\xe3o: conversa guiada por um terceiro neutro para os lados chegarem a um acordo."],x.s)
A.ckf=w(["amea\xe7a j\xe1 basta","porta aberta","acordo estimulado"],x.s)
A.cBA=w(["Amea\xe7a ou les\xe3o a direito aparece","A pessoa pode procurar o Judici\xe1rio","Concilia\xe7\xe3o e media\xe7\xe3o s\xe3o estimuladas","Acordo ou decis\xe3o resolve o conflito"],x.s)
A.ckl=w(["Caminho","Como funciona"],x.s)
A.cIA=w(["Judici\xe1rio","O juiz aprecia amea\xe7a ou les\xe3o"],x.s)
A.cJ0=w(["Media\xe7\xe3o e concilia\xe7\xe3o","Conversa guiada at\xe9 o acordo"],x.s)
A.c_E=w(["Arbitragem","\xc1rbitro escolhido pelas partes decide"],x.s)
A.c62=w([A.cIA,A.cJ0,A.c_E],x.E)
A.cZv=new B.a1(A.c_,["Caminhos de solu\xe7\xe3o",A.ckl,A.c62],x.M)
A.cpI=w(["Amea\xe7a ou les\xe3o, os dois podem ir ao juiz.","N\xe3o precisa esperar o preju\xedzo."],x.s)
A.cXF=new B.a1(A.bL,["Porta aberta",A.cpI,"Ningu\xe9m fica sem onde reclamar."],x.M)
A.cHt=w(["Concilia\xe7\xe3o e media\xe7\xe3o estimuladas pela lei.","Acordo pode nascer dentro do processo."],x.s)
A.cXx=new B.a1(A.bL,["Sem briga",A.cHt,"Conversar tamb\xe9m \xe9 Justi\xe7a."],x.M)
A.cnR=w(["Vale quando as partes combinaram.","O \xe1rbitro decide na forma da lei."],x.s)
A.cX6=new B.a1(A.bL,["Arbitragem",A.cnR,"Escolha das partes, n\xe3o imposi\xe7\xe3o."],x.M)
A.cPD=w([A.cXF,A.cXx,A.cX6],x.J)
A.d03=new B.a1(A.Gs,["Entenda o art. 3: ningu\xe9m fica sem porta para reclamar","Amea\xe7a ou les\xe3o a direito pode ir ao Judici\xe1rio, e os caminhos de acordo s\xe3o estimulados pela pr\xf3pria lei.",A.c_J,A.cg1,y.d,A.cRf,A.ckf,A.cBA,A.cZv,A.cPD],x.M)
A.cjH=w(["amea\xe7a j\xe1 abre a porta","media\xe7\xe3o","acordo cobr\xe1vel"],x.s)
A.c4F=w(["O muro avan\xe7a meio metro no quintal de Rafael","A amea\xe7a j\xe1 permite reclamar, sem esperar o muro pronto","Na media\xe7\xe3o, a medida do terreno \xe9 conferida","Carlos recua o muro no prazo do acordo"],x.s)
A.cOi=w(["Momento","O que vale"],x.s)
A.cPf=w(["Muro come\xe7ando","Amea\xe7a j\xe1 conta"],x.s)
A.cEJ=w(["Media\xe7\xe3o","Conversa guiada resolve"],x.s)
A.cOL=w(["Acordo assinado","Pode ser cobrado se descumprir"],x.s)
A.c4f=w([A.cPf,A.cEJ,A.cOL],x.E)
A.cZz=new B.a1(A.c_,["No caso do muro",A.cOi,A.c4f],x.M)
A.d_4=new B.a1(A.Gu,["Rafael e o vizinho resolvem o muro conversando","Rafael percebeu que o vizinho Carlos come\xe7ou a construir um muro avan\xe7ando meio metro para dentro do quintal dele. Rafael n\xe3o precisava esperar o muro ficar pronto para reclamar, porque a amea\xe7a ao direito dele j\xe1 abre a porta da Justi\xe7a. Antes da briga crescer, os dois foram chamados para uma media\xe7\xe3o: com a ajuda da mediadora, conferiram a medida do terreno, Carlos reconheceu o avan\xe7o e combinou recuar o muro para a divisa certa, com prazo escrito no acordo. O conflito se resolveu conversando, do jeito que o art. 3 estimula, e se Carlos n\xe3o cumprisse o combinado, Rafael poderia cobrar o acordo na Justi\xe7a.",A.cjH,A.c4F,A.cZz],x.M)
A.c3J=w(["Pergunta: s\xf3 pode ir \xe0 Justi\xe7a depois que o preju\xedzo acontecer? Resposta: n\xe3o. Amea\xe7a a direito tamb\xe9m pode ser levada ao Judici\xe1rio.","Pergunta: alguma lei pode fechar a porta do Judici\xe1rio para um tipo de reclama\xe7\xe3o? Resposta: n\xe3o. Amea\xe7a ou les\xe3o a direito n\xe3o se exclui da aprecia\xe7\xe3o jurisdicional.","Pergunta: arbitragem \xe9 o juiz obrigando as partes? Resposta: n\xe3o. \xc9 permitida na forma da lei e nasce da escolha das partes.","Pergunta: depois que o processo abre, n\xe3o pode mais fazer acordo? Resposta: pode. Concilia\xe7\xe3o e media\xe7\xe3o devem ser estimuladas inclusive no curso do processo.","Pergunta: acordo em media\xe7\xe3o \xe9 s\xf3 conversa, sem valor? Resposta: tem valor e pode ser cobrado se n\xe3o for cumprido."],x.s)
A.d0E=new B.a1(A.e_,["Direito amea\xe7ado ou machucado tem porta aberta na Justi\xe7a","Se um direito seu est\xe1 sendo amea\xe7ado ou j\xe1 foi prejudicado, voc\xea pode pedir ajuda ao Poder Judici\xe1rio. E nem sempre precisa de briga: acordo, concilia\xe7\xe3o, media\xe7\xe3o e arbitragem tamb\xe9m resolvem.","N\xe3o \xe9 preciso esperar o preju\xedzo acontecer para procurar a Justi\xe7a, a amea\xe7a j\xe1 basta. Ao mesmo tempo, a lei incentiva resolver conversando: o Estado promove a solu\xe7\xe3o consensual e ju\xedzes, advogados, defensores e Minist\xe9rio P\xfablico devem estimular concilia\xe7\xe3o e media\xe7\xe3o, inclusive dentro do processo.",A.d03,A.d_4,A.c3J,"metodo_leigo_piloto_cpc_art3_mason_2026_12_20"],x.M)
A.cjE=w(["Interesse pode ser s\xf3 declarar: o autor n\xe3o precisa pedir dinheiro nem obriga\xe7\xe3o junto.","Rela\xe7\xe3o jur\xeddica: o juiz declara se ela existe, se n\xe3o existe ou qual \xe9 o modo de ser dela.","Documento: o juiz declara se ele \xe9 aut\xeantico ou falso, como assinatura contestada.","Incerteza que trava: sem saber se deve, se \xe9 dono ou se assinou, a pessoa n\xe3o consegue seguir a vida.","A declara\xe7\xe3o resolve: com a senten\xe7a, a situa\xe7\xe3o fica certa entre as partes e a incerteza acaba.","N\xe3o \xe9 opini\xe3o do juiz: \xe9 senten\xe7a declarat\xf3ria, com for\xe7a de coisa julgada sobre aquele ponto."],x.s)
A.cNi=w(["Art. 19. O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o:","I - da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica;","II - da autenticidade ou da falsidade de documento."],x.s)
A.csH=w(["rela\xe7\xe3o jur\xeddica: o v\xednculo de direitos e deveres entre pessoas, como contrato, d\xedvida ou sociedade.","modo de ser: como a rela\xe7\xe3o \xe9 de verdade, seus contornos, limites e conte\xfado.","autenticidade: o documento ser verdadeiro, de quem parece ter assinado.","falsidade: o documento n\xe3o ser verdadeiro, como assinatura forjada."],x.s)
A.cE_=w(["Exist\xeancia da rela\xe7\xe3o.","Inexist\xeancia da rela\xe7\xe3o.","Modo de ser da rela\xe7\xe3o."],x.s)
A.cXP=new B.a1(A.bL,["Rela\xe7\xe3o jur\xeddica",A.cE_,"O juiz diz como as coisas s\xe3o."],x.M)
A.cCK=w(["Autenticidade do documento.","Falsidade do documento.","Assinatura contestada resolvida."],x.s)
A.cXH=new B.a1(A.bL,["Documento",A.cCK,"Verdadeiro ou falso, declarado."],x.M)
A.c0a=w(["Incerteza que travava acaba.","Senten\xe7a com for\xe7a entre as partes.","Vida destravada com seguran\xe7a."],x.s)
A.cXY=new B.a1(A.bL,["Efeito",A.c0a,"Declarar j\xe1 resolve."],x.M)
A.cGg=w([A.cXP,A.cXH,A.cXY],x.J)
A.cpt=w(["s\xf3 a declara\xe7\xe3o basta","rela\xe7\xe3o ou documento","incerteza resolvida"],x.s)
A.czi=w(["A incerteza trava a vida da pessoa","Ela pede s\xf3 a declara\xe7\xe3o ao juiz","O juiz examina rela\xe7\xe3o ou documento","A senten\xe7a declara como as coisas s\xe3o"],x.s)
A.ckx=w(["Objeto","Declara\xe7\xe3o poss\xedvel"],x.s)
A.cHD=w(["Rela\xe7\xe3o jur\xeddica","Existe, n\xe3o existe ou modo de ser"],x.s)
A.cEy=w(["Documento","Aut\xeantico ou falso"],x.s)
A.cr2=w(["Pedido","S\xf3 a declara\xe7\xe3o, sem dinheiro junto"],x.s)
A.c8C=w([A.cHD,A.cEy,A.cr2],x.E)
A.cZ1=new B.a1(A.c_,["O que pode ser declarado",A.ckx,A.c8C],x.M)
A.cUS=new B.a1(A.fI,["Entenda o art. 19: pedir s\xf3 a declara\xe7\xe3o","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de documento.",A.cjE,A.cNi,y.p,A.csH,A.cGg,A.cpt,A.czi,A.cZ1],x.M)
A.c9w=w(["cobran\xe7a de R$ 18.000","assinatura que n\xe3o \xe9 dela","per\xedcia confirma a falsidade"],x.s)
A.cyi=w(["A financeira cobra um empr\xe9stimo que Camila n\xe3o fez","A assinatura do contrato n\xe3o \xe9 dela","Camila pede s\xf3 a declara\xe7\xe3o de falsidade","A senten\xe7a declara o documento falso e a cobran\xe7a cai"],x.s)
A.cgV=w(["Pedido","Resultado"],x.s)
A.ckP=w(["Falsidade do documento","Declarada ap\xf3s a per\xedcia"],x.s)
A.c4k=w(["Inexist\xeancia do empr\xe9stimo","Declarada na senten\xe7a"],x.s)
A.cfK=w(["Dinheiro no processo","N\xe3o pediu, a declara\xe7\xe3o bastou"],x.s)
A.cqq=w([A.ckP,A.c4k,A.cfK],x.E)
A.cYW=new B.a1(A.c_,["No caso da Camila",A.cgV,A.cqq],x.M)
A.cVG=new B.a1(A.eC,["Camila recebeu uma cobran\xe7a de uma financeira dizendo que ela tinha assinado um empr\xe9stimo de R$ 18.000, mas Camila nunca assinou contrato nenhum com aquela empresa e a assinatura do documento apresentado n\xe3o era dela. Antes que a cobran\xe7a virasse negativa\xe7\xe3o, Camila entrou com a\xe7\xe3o pedindo s\xf3 a declara\xe7\xe3o de falsidade do documento e de inexist\xeancia da rela\xe7\xe3o de empr\xe9stimo entre ela e a financeira. O juiz mandou fazer per\xedcia grafot\xe9cnica, o perito confirmou que a assinatura era forjada e a senten\xe7a declarou o documento falso e inexistente o contrato. Camila n\xe3o pediu dinheiro nenhum naquele processo: a declara\xe7\xe3o bastou para a financeira retirar a cobran\xe7a e para ela limpar o nome com seguran\xe7a, exatamente o interesse que o art. 19 reconhece.","Camila pede a declara\xe7\xe3o da assinatura falsa",A.c9w,A.cyi,A.cYW],x.M)
A.coZ=w(["Pergunta: a\xe7\xe3o declarat\xf3ria precisa pedir dinheiro junto? Resposta: n\xe3o. O interesse pode limitar-se \xe0 declara\xe7\xe3o, como diz o art. 19.","Pergunta: o juiz pode declarar que uma rela\xe7\xe3o jur\xeddica n\xe3o existe? Resposta: sim. Exist\xeancia, inexist\xeancia e modo de ser s\xe3o declarados pelo inciso I.","Pergunta: documento com assinatura falsa pode ser objeto de declara\xe7\xe3o? Resposta: sim. Autenticidade ou falsidade de documento \xe9 o inciso II.","Pergunta: senten\xe7a declarat\xf3ria \xe9 s\xf3 uma opini\xe3o sem for\xe7a? Resposta: n\xe3o. Ela faz coisa julgada entre as partes sobre o ponto declarado.","Pergunta: modo de ser da rela\xe7\xe3o tamb\xe9m pode ser declarado? Resposta: sim. N\xe3o \xe9 s\xf3 existe ou n\xe3o existe, o juiz declara como a rela\xe7\xe3o \xe9."],x.s)
A.d0F=new B.a1(A.e_,["\xc0s vezes, s\xf3 a declara\xe7\xe3o j\xe1 resolve","O interesse do autor pode limitar-se \xe0 declara\xe7\xe3o da exist\xeancia, da inexist\xeancia ou do modo de ser de uma rela\xe7\xe3o jur\xeddica, ou da autenticidade ou da falsidade de um documento.","Nem todo processo pede dinheiro ou obriga\xe7\xe3o de fazer. \xc0s vezes a pessoa s\xf3 precisa que o juiz declare como as coisas s\xe3o: que um contrato existe ou n\xe3o existe, que uma rela\xe7\xe3o terminou, qual \xe9 o modo de ser dela, ou que a assinatura de um documento \xe9 aut\xeantica ou falsa. Essa declara\xe7\xe3o tira a incerteza que trava a vida da pessoa, permite negociar, vender, contratar e se defender com seguran\xe7a. O pedido \xe9 s\xf3 declarat\xf3rio, mas a senten\xe7a tem for\xe7a: depois dela, ningu\xe9m rediscute aquela exist\xeancia, inexist\xeancia ou autenticidade entre as partes.",A.cUS,A.cVG,A.coZ,"metodo_leigo_cpc_lote_017_020_2026_12_20"],x.M)
A.co5=w(["Tribunal estrangeiro primeiro: a a\xe7\xe3o proposta l\xe1 fora n\xe3o induz litispend\xeancia no Brasil.","Mesma causa aqui: a autoridade brasileira pode conhecer da mesma causa, mesmo com processo l\xe1 fora.","Causas conexas tamb\xe9m: as causas ligadas \xe0 principal podem ser conhecidas pelo juiz brasileiro.","Ressalva dos tratados: tratados internacionais e acordos bilaterais em vigor no Brasil podem dizer o contr\xe1rio.","Homologa\xe7\xe3o continua poss\xedvel: causa pendente no Brasil n\xe3o impede homologar senten\xe7a estrangeira exigida para efeitos aqui.","Senten\xe7a estrangeira com efeitos no Brasil: quando a homologa\xe7\xe3o \xe9 exigida, ela segue o caminho pr\xf3prio dela."],x.s)
A.ccY=w(["Art. 24. A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das que lhe s\xe3o conexas, ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados internacionais e acordos bilaterais em vigor no Brasil.","Par\xe1grafo \xfanico. A pend\xeancia de causa perante a jurisdi\xe7\xe3o brasileira n\xe3o impede a homologa\xe7\xe3o de senten\xe7a judicial estrangeira quando exigida para produzir efeitos no Brasil."],x.s)
A.cPG=w(["litispend\xeancia: a mesma causa j\xe1 pendente em outro ju\xedzo, que em regra trava a a\xe7\xe3o repetida.","causas conexas: causas ligadas entre si pelo pedido ou pela causa de pedir.","homologa\xe7\xe3o: o reconhecimento no Brasil de uma senten\xe7a estrangeira para ela produzir efeitos aqui.","tratado internacional: acordo entre pa\xedses, que pode trazer regra diferente para o caso."],x.s)
A.cHv=w(["N\xe3o induz litispend\xeancia.","N\xe3o obsta o juiz brasileiro.","Mesma causa pode andar aqui."],x.s)
A.cXO=new B.a1(A.bL,["Processo l\xe1 fora",A.cHv,"L\xe1 fora n\xe3o trava aqui."],x.M)
A.cG3=w(["Tratados internacionais.","Acordos bilaterais em vigor.","Disposi\xe7\xe3o em contr\xe1rio vale."],x.s)
A.cXu=new B.a1(A.bL,["Ressalva",A.cG3,"O tratado pode mudar a regra."],x.M)
A.clT=w(["Causa pendente no Brasil.","N\xe3o impede homologar senten\xe7a de fora.","Quando exigida para efeitos aqui."],x.s)
A.cXh=new B.a1(A.bL,["Homologa\xe7\xe3o",A.clT,"Os dois caminhos coexistem."],x.M)
A.clc=w([A.cXO,A.cXu,A.cXh],x.J)
A.ciJ=w(["n\xe3o induz litispend\xeancia","n\xe3o obsta o juiz brasileiro","ressalva dos tratados"],x.s)
A.cRF=w(["Uma a\xe7\xe3o \xe9 proposta em tribunal estrangeiro","A mesma causa \xe9 proposta no Brasil","Sem tratado em contr\xe1rio, o juiz daqui conhece","Os dois processos seguem seus caminhos"],x.s)
A.cRe=w(["Situa\xe7\xe3o","Efeito"],x.s)
A.cPi=w(["A\xe7\xe3o no tribunal estrangeiro","N\xe3o induz litispend\xeancia aqui"],x.s)
A.czI=w(["Mesma causa no Brasil","Juiz brasileiro pode conhecer"],x.s)
A.cCy=w(["Tratado em contr\xe1rio","A ressalva pode travar"],x.s)
A.c6N=w([A.cPi,A.czI,A.cCy],x.E)
A.cZ9=new B.a1(A.c_,["Processo fora e processo aqui",A.cRe,A.c6N],x.M)
A.cUR=new B.a1(A.fI,["Entenda o art. 24: dois processos podem andar, um l\xe1 e um aqui","A\xe7\xe3o em tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o juiz brasileiro, salvo tratado ou acordo em contr\xe1rio.",A.co5,A.ccY,y.o,A.cPG,A.clc,A.ciJ,A.cRF,A.cZ9],x.M)
A.c0R=w(["pe\xe7as defeituosas na f\xe1brica","a\xe7\xe3o primeiro l\xe1 fora","litispend\xeancia afastada"],x.s)
A.c8L=w(["O fornecedor entrega pe\xe7as defeituosas","Ele processa Ricardo no pa\xeds dele","Ricardo entra com a a\xe7\xe3o no Brasil","O juiz brasileiro conhece da causa"],x.s)
A.c5O=w(["Alega\xe7\xe3o","Resposta do art. 24"],x.s)
A.chX=w(["J\xe1 tem processo l\xe1 fora","N\xe3o induz litispend\xeancia aqui"],x.s)
A.cdc=w(["Mesma causa n\xe3o pode andar","N\xe3o obsta o juiz brasileiro"],x.s)
A.c2f=w(["Sem tratado em contr\xe1rio","Processo daqui segue"],x.s)
A.cQP=w([A.chX,A.cdc,A.c2f],x.E)
A.cZh=new B.a1(A.c_,["No caso do Ricardo",A.c5O,A.cQP],x.M)
A.cVC=new B.a1(A.eC,["Ricardo importa pe\xe7as para a f\xe1brica dele em Campinas e assinou contrato com um fornecedor estrangeiro, que entregou pe\xe7as defeituosas e ainda cobrou o pre\xe7o cheio. O fornecedor entrou primeiro com a\xe7\xe3o no tribunal do pa\xeds dele cobrando a fatura. Ricardo, que teve a linha de produ\xe7\xe3o parada por causa das pe\xe7as, entrou com a\xe7\xe3o no Brasil pedindo indeniza\xe7\xe3o e a declara\xe7\xe3o de que n\xe3o devia o valor cobrado. O fornecedor alegou litispend\xeancia, dizendo que a causa j\xe1 estava l\xe1 fora. O juiz brasileiro afastou a alega\xe7\xe3o: a\xe7\xe3o perante tribunal estrangeiro n\xe3o induz litispend\xeancia nem obsta o conhecimento da mesma causa e das conexas aqui, sem tratado em contr\xe1rio entre os pa\xedses, e o processo de Ricardo seguiu no Brasil.","Ricardo processa aqui mesmo com a\xe7\xe3o l\xe1 fora",A.c0R,A.c8L,A.cZh],x.M)
A.cnN=w(["Pergunta: a\xe7\xe3o em tribunal estrangeiro induz litispend\xeancia no Brasil? Resposta: n\xe3o. O art. 24 diz expressamente que n\xe3o induz.","Pergunta: processo l\xe1 fora impede o juiz brasileiro de conhecer da mesma causa? Resposta: n\xe3o obsta, nem da mesma causa nem das conexas.","Pergunta: tratado internacional pode mudar essa regra? Resposta: sim. Ficam ressalvadas as disposi\xe7\xf5es em contr\xe1rio de tratados e acordos bilaterais em vigor.","Pergunta: causa pendente no Brasil impede homologar senten\xe7a estrangeira? Resposta: n\xe3o impede, quando a homologa\xe7\xe3o \xe9 exigida para produzir efeitos no Brasil.","Pergunta: litispend\xeancia entre dois processos brasileiros segue a mesma regra do art. 24? Resposta: n\xe3o. O artigo trata de tribunal estrangeiro, dentro do Brasil a litispend\xeancia tem regra pr\xf3pria."],x.s)
A.d0G=new B.a1(A.e_,["Processo l\xe1 fora n\xe3o trava o processo no Brasil","A a\xe7\xe3o proposta perante tribunal estrangeiro n\xe3o induz litispend\xeancia e n\xe3o obsta a que a autoridade judici\xe1ria brasileira conhe\xe7a da mesma causa e das conexas, ressalvados tratados internacionais e acordos bilaterais em vigor no Brasil.","Litispend\xeancia \xe9 a mesma causa j\xe1 pendente em outro ju\xedzo, que normalmente trava a segunda a\xe7\xe3o. Com tribunal estrangeiro, a regra muda: o processo l\xe1 fora n\xe3o induz litispend\xeancia aqui e n\xe3o impede o juiz brasileiro de conhecer da mesma causa e das que lhe s\xe3o conexas. A ressalva s\xe3o os tratados internacionais e acordos bilaterais em vigor no Brasil que digam o contr\xe1rio. E a pend\xeancia de causa no Brasil n\xe3o impede a homologa\xe7\xe3o de senten\xe7a estrangeira quando ela for exigida para produzir efeitos aqui.",A.cUR,A.cVC,A.cnN,"metodo_leigo_cpc_lote_021_024_2026_12_20"],x.M)
A.cD5=w(["Fins sociais e bem comum: a decis\xe3o olha al\xe9m da briga dos dois lados e considera o efeito dela na sociedade, sem premiar abuso nem criar injusti\xe7a coletiva.","Dignidade da pessoa humana: nenhuma decis\xe3o pode esmagar a pessoa, tirando o m\xednimo para viver com dignidade, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Proporcionalidade: a medida do juiz precisa caber no tamanho do problema, nem fraca a ponto de n\xe3o resolver, nem pesada a ponto de punir al\xe9m do necess\xe1rio.","Razoabilidade: bom senso no caso concreto, evitando decis\xe3o absurda que a letra fria produziria sem olhar as circunst\xe2ncias reais.","Legalidade: o juiz continua preso \xe0 lei. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o substituem a lei pela vontade do juiz.","Publicidade e efici\xeancia: decis\xe3o \xe0s claras, fundamentada e acess\xedvel \xe0s partes, com o processo andando sem desperd\xedcio de tempo, dinheiro e atos in\xfateis."],x.s)
A.c8X=w(["Art. 8\xba. Ao aplicar o ordenamento jur\xeddico, o juiz atender\xe1 aos fins sociais e \xe0s exig\xeancias do bem comum, resguardando e promovendo a dignidade da pessoa humana e observando a proporcionalidade, a razoabilidade, a legalidade, a publicidade e a efici\xeancia."],x.s)
A.cCi=w(["ordenamento jur\xeddico: o conjunto das leis e normas do pa\xeds, que o juiz aplica ao caso concreto.","fins sociais e bem comum: o efeito da decis\xe3o na sociedade e no interesse de todos, al\xe9m do interesse dos dois lados da briga.","dignidade da pessoa humana: o valor que impede a pessoa de ser tratada como coisa e protege o m\xednimo para uma vida digna.","proporcionalidade: equil\xedbrio entre a medida adotada e o problema, sem excesso e sem falta.","razoabilidade: bom senso aplicado ao caso concreto, fugindo da decis\xe3o absurda.","legalidade, publicidade e efici\xeancia: decidir conforme a lei, \xe0s claras e sem desperd\xedcio de tempo e de recursos."],x.s)
A.caO=w(["Fins sociais da lei aplicada.","Exig\xeancias do bem comum.","Efeito da decis\xe3o al\xe9m dos dois lados."],x.s)
A.cYo=new B.a1(A.eD,[A.caO,"A briga \xe9 de dois, o efeito \xe9 de todos.","Olhar amplo"],x.M)
A.cym=w(["Dignidade resguardada e promovida.","M\xednimo para viver protegido.","Medida proporcional e razo\xe1vel."],x.s)
A.cYi=new B.a1(A.eD,[A.cym,"Ningu\xe9m vira n\xfamero no processo.","Pessoa no centro"],x.M)
A.ckW=w(["Legalidade: preso \xe0 lei, sem inventar regra.","Publicidade: decis\xe3o \xe0s claras e fundamentada.","Efici\xeancia: sem desperd\xedcio de tempo e atos."],x.s)
A.cYn=new B.a1(A.eD,[A.ckW,"Justi\xe7a humana, mas dentro da lei.","Jeito de decidir"],x.M)
A.ctL=w([A.cYo,A.cYi,A.cYn],x.J)
A.ctp=w(["fins sociais e bem comum","dignidade da pessoa","medida proporcional"],x.s)
A.cE2=w(["O juiz aplica a lei ao caso concreto","Olha o efeito na vida da pessoa","Escolhe medida proporcional e razo\xe1vel","Decide \xe0s claras, sem desperd\xedcio"],x.s)
A.c5l=w(["Cuidado","O que manda"],x.s)
A.cgN=w(["Dignidade","Proteger o m\xednimo para viver"],x.s)
A.cEg=w(["Proporcionalidade","Medida do tamanho do problema"],x.s)
A.clF=w(["Legalidade","Decidir dentro da lei, sem inventar"],x.s)
A.cBe=w([A.cgN,A.cEg,A.clF],x.E)
A.cYP=new B.a1(A.c_,["Os cuidados do juiz",A.c5l,A.cBe],x.M)
A.cUE=new B.a1(A.fI,["Entenda o art. 8: fins sociais, dignidade e os cinco cuidados do juiz","O juiz aplica o ordenamento jur\xeddico atendendo aos fins sociais e ao bem comum, promovendo a dignidade da pessoa humana, com proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.",A.cD5,A.c8X,y.d,A.cCi,A.ctL,A.ctp,A.cE2,A.cYP],x.M)
A.cgB=w(["d\xedvida de R$ 22.000","desconto limitado","aluguel e mercado preservados"],x.s)
A.c4z=w(["Andr\xe9 deve R$ 22.000 e fica sem o carro","A financeira pede bloqueio de toda a renda","O juiz limita o desconto mensal","A d\xedvida \xe9 paga sem tirar moradia e comida"],x.s)
A.cgT=w(["Parte","Resultado"],x.s)
A.c80=w(["Financeira","Recebe m\xeas a m\xeas at\xe9 quitar"],x.s)
A.cjX=w(["Andr\xe9","Continua trabalhando e pagando"],x.s)
A.cQM=w(["Filha de seis anos","Moradia e alimenta\xe7\xe3o preservadas"],x.s)
A.ch7=w([A.c80,A.cjX,A.cQM],x.E)
A.cZa=new B.a1(A.c_,["No caso do Andr\xe9",A.cgT,A.ch7],x.M)
A.cVP=new B.a1(A.eC,["Andr\xe9, motorista de aplicativo, devia R$ 22.000 a uma financeira e n\xe3o conseguiu pagar depois que o carro ficou dois meses na oficina. A financeira pediu o bloqueio de todo o dinheiro que ca\xeda na conta dele, inclusive o valor do trabalho do m\xeas, que pagava o aluguel da casa onde Andr\xe9 mora com a filha de seis anos e a compra do mercado. O juiz reconheceu a d\xedvida e manteve a cobran\xe7a, mas limitou o desconto mensal a uma parte da renda de Andr\xe9, preservando o valor necess\xe1rio para moradia e alimenta\xe7\xe3o da fam\xedlia, e explicou os motivos na decis\xe3o p\xfablica do processo. A financeira continuou recebendo, m\xeas a m\xeas, at\xe9 quitar o d\xe9bito, e Andr\xe9 continuou trabalhando e sustentando a filha. O juiz aplicou a lei da cobran\xe7a sem esmagar a dignidade de Andr\xe9, com medida proporcional ao problema e eficiente para os dois lados.","O sal\xe1rio de Andr\xe9 n\xe3o some inteiro na d\xedvida",A.cgB,A.c4z,A.cZa],x.M)
A.c_S=w(["Pergunta: o art. 8 permite ao juiz decidir contra a lei em nome do bem comum? Resposta: n\xe3o. A legalidade est\xe1 na lista do pr\xf3prio artigo. Fins sociais e dignidade orientam a aplica\xe7\xe3o da lei, n\xe3o autorizam ignor\xe1-la.","Pergunta: proporcionalidade e razoabilidade s\xe3o a mesma coisa? Resposta: s\xe3o primas, n\xe3o g\xeameas. Proporcionalidade mede o tamanho da medida diante do problema, razoabilidade \xe9 o bom senso no caso concreto.","Pergunta: proteger a dignidade do devedor significa apagar a d\xedvida? Resposta: n\xe3o. A cobran\xe7a continua, mas sem tirar o m\xednimo para a pessoa viver, como moradia, alimenta\xe7\xe3o e sal\xe1rio de subsist\xeancia.","Pergunta: publicidade no art. 8 \xe9 o juiz divulgar o processo na imprensa? Resposta: n\xe3o. \xc9 decidir \xe0s claras, com fundamenta\xe7\xe3o acess\xedvel \xe0s partes, ressalvados os casos de segredo de justi\xe7a previstos em lei.","Pergunta: efici\xeancia \xe9 decidir r\xe1pido de qualquer jeito? Resposta: n\xe3o. \xc9 resolver sem desperd\xedcio de tempo e de atos, mantendo defesa, contradit\xf3rio e qualidade da decis\xe3o."],x.s)
A.d0H=new B.a1(A.e_,["O juiz decide olhando a vida real, sem sair da lei","Ao aplicar a lei, o juiz deve buscar os fins sociais e o bem comum, proteger e promover a dignidade da pessoa humana e observar proporcionalidade, razoabilidade, legalidade, publicidade e efici\xeancia.","Isso n\xe3o autoriza o juiz a decidir pelo cora\xe7\xe3o ou inventar regra pr\xf3pria. A legalidade continua mandando: a decis\xe3o nasce da lei. O art. 8 manda olhar o efeito da decis\xe3o na vida das pessoas e na sociedade, escolher a medida proporcional ao problema, agir com bom senso, decidir \xe0s claras e sem desperd\xedcio de tempo e de recursos. \xc9 o equil\xedbrio entre a letra da lei e a consequ\xeancia humana da decis\xe3o.",A.cUE,A.cVP,A.c_S,"metodo_leigo_cpc_lote_005_008_2026_12_20"],x.M)
A.d8a={cf88:0,cf:1,"cf88-adct":2}
A.alz=new B.a1(A.d8a,["cf88","cf88","cf88-adct"],x.l)
A.d94={eca:0,"estatuto-eca":1,eca_estatuto_crianca_adolescente:2,ei:3,"estatuto-idoso":4,ei_estatuto_idoso:5,eoab:6,"estatuto-oab":7,eoab_estatuto_oab:8,ec:9,"estatuto-cidade":10,ec_estatuto_cidade:11,ed:12,"estatuto-desarmamento":13,ed_estatuto_desarmamento:14,epd:15,"estatuto-pessoa-deficiencia":16,epd_estatuto_pessoa_deficiencia:17,eir:18,"estatuto-igualdade-racial":19,eir_estatuto_igualdade_racial:20,ej:21,"estatuto-juventude":22,ej_estatuto_juventude:23,emet:24,"estatuto-metropole":25,emet_estatuto_metropole:26,em:27,"estatuto-militares":28,em_estatuto_militares:29,eind:30,"estatuto-indio":31,eind_estatuto_indio:32,eref:33,"estatuto-refugiado":34,eref_estatuto_refugiado:35,eterra:36,"estatuto-terra":37,eterra_estatuto_terra:38,et:39,"estatuto-torcedor":40,et_estatuto_torcedor:41,epc:42,"estatuto-cancer":43,"estatuto-pessoa-cancer":44,epc_estatuto_pessoa_cancer:45,eme:46,"estatuto-mpe":47,"estatuto-microempresa":48,eme_estatuto_microempresa:49,"lc-simples-nacional":50,l8112:51,"lei-servidor":52}
A.d1q=new B.a1(A.d94,["estatuto-eca","estatuto-eca","estatuto-eca","estatuto-idoso","estatuto-idoso","estatuto-idoso","estatuto-oab","estatuto-oab","estatuto-oab","estatuto-cidade","estatuto-cidade","estatuto-cidade","estatuto-desarmamento","estatuto-desarmamento","estatuto-desarmamento","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-pessoa-deficiencia","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-igualdade-racial","estatuto-juventude","estatuto-juventude","estatuto-juventude","estatuto-metropole","estatuto-metropole","estatuto-metropole","estatuto-militares","estatuto-militares","estatuto-militares","estatuto-indio","estatuto-indio","estatuto-indio","estatuto-refugiado","estatuto-refugiado","estatuto-refugiado","estatuto-terra","estatuto-terra","estatuto-terra","estatuto-torcedor","estatuto-torcedor","estatuto-torcedor","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-cancer","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","estatuto-mpe","lei-servidor","lei-servidor"],x.l)
A.ddA=new B.v(11.75,3.75)
A.ddM=new B.v(0,0.025)
A.aAL=new D.aWb(null)
A.aQy=new B.cU(C.v,null,null,A.aAL,null)
A.df4=new B.B(C.j5,A.aQy,null)
A.enO=new B.F("Buscando tr\xeas videoaulas deste tema...",null,C.Ub,C.I,null,null,null,null,null,null,null)
A.dXW=new B.o(!0,C.c7,null,null,null,null,13.5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.els=new B.F("A primeira busca pode levar alguns segundos.",null,A.dXW,C.I,null,null,null,null,null,null,null)
A.cRO=w([C.tI,F.bQ,A.enO,C.ak,A.els],x.p)
A.aYu=new B.eb(C.A,C.d,C.e,C.j,null,C.i,null,0,A.cRO,null)
A.dfi=new B.B(BF.a_H,A.aYu,null)
A.buc=new B.a4(Bp.yh,6,C.c6,null,null,null)
A.dfq=new B.B(M.nf,A.buc,null)
A.d5E=new Bw.DF(C.al,"Ouvindo o grifo por voz",null)
A.dfx=new B.B(C.bU,A.d5E,null)
A.bt0=new B.a4(Bu.qN,20,C.c6,null,null,null)
A.dgr=new B.B(BA.M4,A.bt0,null)
A.b3D=new B.O(10,18,10,0)
A.dgA=new B.B(A.b3D,A.aAL,null)
A.e7s=new B.o(!0,C.o,null,null,null,null,11,C.a_,null,null,null,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.edY=new B.F("Ouvir",null,A.e7s,null,null,null,null,null,null,null,null)
A.dsG=new B.dV(null,null,null,0,null,null,A.edY,null)
A.dtB=new D.hx("Liga\xe7\xf5es diretas","Territorialidade, lugar do crime e pena cumprida","O art. 5\xba \xe9 a regra geral da territorialidade, crime no Brasil sob lei brasileira. O art. 6\xba diz onde o crime se considera praticado. O art. 8\xba manda atenuar ou computar a pena j\xe1 cumprida no estrangeiro pelo mesmo crime.",C.r,Al.DV,C.r,null,C.r)
A.dFQ=new B.ae(11,5,22,19)
A.dFR=new B.ae(11,9,17,15)
A.dGE=new D.Ef(A.lj,null)
A.aHi=new B.aC(X.vT,X.vT,C.aC,C.aC)
A.dHy=new B.bf(A.aHi,C.z)
A.bx4=new B.a4(AI.hf,16,C.f,null,null,null)
A.e9e=new B.o(!0,C.f,null,null,null,null,13,C.aN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ep_=new B.F("Ver no Planalto",null,A.e9e,null,null,null,null,null,null,null,null)
A.cOl=w([A.bx4,C.P,A.ep_],x.p)
A.dIK=new B.aV(C.F,C.d,C.H,C.j,null,C.i,null,0,A.cOl,null)
A.btQ=new B.a4(C.km,22,C.bs,null,null,null)
A.ekI=new B.F("Um exemplo para testar se entendeu",null,C.In,null,null,null,null,null,null,null,null)
A.b91=new B.aO(1,C.Q,A.ekI,null)
A.c66=w([A.btQ,C.P,A.b91],x.p)
A.dIN=new B.aV(C.F,C.d,C.e,C.j,null,C.i,null,0,A.c66,null)
A.btI=new B.a4(C.du,20,C.bP,null,null,null)
A.e7O=new B.o(!0,C.bP,null,null,null,null,14.5,C.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.epa=new B.F("Assistir agora",null,A.e7O,null,null,null,null,null,null,null,null)
A.cNT=w([A.btI,C.iI,A.epa],x.p)
A.dIT=new B.aV(C.F,C.d,C.e,C.j,null,C.i,null,0,A.cNT,null)
A.d9d={CP:0,CC:1,CPP:2,CLT:3,CDC:4,CTN:5,CTB:6,CE:7,CPM:8,CPPM:9,CCOM:10,CFLOR:11,CMIN:12,CAGUA:13,CTEL:14,CF88:15}
A.dKQ=new B.c6(A.d9d,16,x.P)
A.d7e={Ideia:0,Entenda:1,Exemplo:2,Pegadinhas:3}
A.dKT=new B.c6(A.d7e,4,x.P)
A.d7m={a:0,ao:1,aos:2,as:3,com:4,da:5,das:6,de:7,do:8,dos:9,e:10,em:11,na:12,nas:13,no:14,nos:15,o:16,os:17,para:18,pela:19,pelas:20,pelo:21,pelos:22,por:23,que:24,se:25,um:26,uma:27,art:28,artigo:29,lei:30,codigo:31,direito:32,videoaula:33,aula:34}
A.dLh=new B.c6(A.d7m,35,x.P)
A.d7T={cp:0,cc:1,cpc:2,eoab:3,ei:4}
A.dM4=new B.c6(A.d7T,5,x.P)
A.d74={Entenda:0,Exemplo:1}
A.dM5=new B.c6(A.d74,2,x.P)
A.dOl=new B.ab(44,44,null,null)
A.bwB=new B.a4(C.cU,21,C.bP,null,null,null)
A.dOL=new B.ab(44,44,A.bwB,null)
A.aRt=new B.hK(2.4,null,null,null,null,C.o,null,null,null,null)
A.dON=new B.ab(22,22,A.aRt,null)
A.eko=new B.F("T",null,C.avx,null,null,null,null,null,null,null,null)
A.aQZ=new B.cU(C.v,null,null,A.eko,null)
A.dOR=new B.ab(44,44,A.aQZ,null)
A.feB=new B.z("rodape-artigo-oculto",x.O)
A.dOU=new B.ab(0,0,null,A.feB)
A.bxz=new B.a4(C.cL,22,C.f,null,null,null)
A.dPi=new B.ab(44,44,A.bxz,null)
A.dSL=new B.a_8(1,"sentences")
A.av9=new B.bq(" \u2014 ",null,null,C.a7,null,null,null,null,null,null,null)
A.Td=new B.o(!0,C.q5,null,null,null,null,12,C.a_,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dUO=new B.o(!0,C.f,null,null,null,null,14,C.a_,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dUQ=new B.o(!0,null,null,null,null,null,17,null,null,null,null,null,1.55,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dVk=new B.o(!0,C.o,null,null,null,null,20,C.a9,null,0.4,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dVr=new B.o(!0,C.k3,null,null,null,null,14.5,null,null,null,null,null,1.48,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dVG=new B.o(!0,C.f,null,null,null,null,16,C.a_,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dVS=new B.o(!0,C.f,null,null,null,null,15,C.a_,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dW7=new B.o(!0,C.f,null,null,null,null,12.5,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dWP=new B.o(!0,C.f,null,null,null,null,19,C.a_,null,null,null,null,1.38,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dWT=new B.o(!0,C.f,null,null,null,null,19,C.a_,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dWY=new B.o(!0,C.f,null,"PlusJakartaSans",null,null,30,C.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dX2=new B.o(!0,C.lY,null,null,null,null,13,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.avz=new B.o(!0,H.k6,null,null,null,null,15.5,C.S,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dXN=new B.o(!0,C.c6,null,null,null,null,12.5,C.aN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dYa=new B.o(!0,C.f,null,null,null,null,16,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dYn=new B.o(!0,C.f,null,null,null,null,26,C.E,null,null,null,null,1.15,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dYA=new B.o(!0,A.Ca,null,null,null,null,11.5,C.aN,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dYH=new B.o(!0,C.bq,null,null,null,null,16,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dYN=new B.o(!0,C.f,null,null,null,null,15,C.a_,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.dZL=new B.o(!0,A.L5,null,null,null,null,27,C.a_,null,null,null,null,1.12,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e_5=new B.o(!0,C.f,null,null,null,null,16,C.a_,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e_e=new B.o(!0,Ap.oj,null,null,null,null,12,C.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e0s=new B.o(!0,C.f,null,null,null,null,28,C.a_,null,null,null,null,1.08,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e0z=new B.o(!0,C.bP,null,null,null,null,13,C.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e0R=new B.o(!0,C.k3,null,null,null,null,15.5,null,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e17=new B.o(!0,A.BY,null,null,null,null,13,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e1k=new B.o(!0,A.BY,null,null,null,null,12,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e1p=new B.o(!0,C.a4,null,null,null,null,14,C.aN,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e26=new B.o(!0,C.jw,null,null,null,null,14.5,C.a_,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.aVY=new B.E(1,0.3411764705882353,0.3254901960784314,0.3058823529411765,C.p)
A.e2S=new B.o(!0,A.aVY,null,null,null,null,16,null,null,null,null,null,1.52,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.U3=new B.o(!0,C.f,null,null,null,null,23,C.a_,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e3X=new B.o(!0,C.f,null,null,null,null,18,C.K,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.awR=new B.o(!0,C.f,null,null,null,null,16.5,C.a_,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e4C=new B.o(!0,C.k3,null,null,null,null,16,C.a_,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.awY=new B.o(!0,C.f,null,null,null,null,17,C.a_,null,null,null,null,1.3,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e5t=new B.o(!0,C.j0,null,null,null,null,13,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e6r=new B.o(!0,C.f,null,null,null,null,18,C.a_,null,null,null,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e6v=new B.o(!0,C.c7,null,null,null,null,13.5,null,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.axh=new B.o(!0,C.f,null,null,null,null,11,C.a_,null,1.2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.Ug=new B.o(!0,C.bP,null,"Barlow",null,null,null,C.E,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e7a=new B.o(!0,C.f,null,null,null,null,15,C.K,null,null,null,null,1.35,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e82=new B.o(!0,C.o,null,null,null,null,20,C.a9,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e8T=new B.o(!0,C.f,null,null,null,null,16.5,C.a_,null,null,null,null,1.25,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e8X=new B.o(!0,A.L5,null,null,null,null,19,C.a_,null,null,null,null,1.42,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e8Y=new B.o(!0,C.bb,null,null,null,null,12.5,C.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.e8Z=new B.o(!0,A.YR,null,null,null,null,10.5,C.K,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ebg=new B.F("PERGUNTAS E PISTAS",null,A.ax5,null,null,null,null,null,null,null,null)
A.dXc=new B.o(!0,C.f,null,null,null,null,26,C.a_,null,null,null,null,1.05,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ebA=new B.F("Resumo",null,A.dXc,null,null,null,null,null,null,null,null)
A.awh=new B.o(!0,C.f_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ebC=new B.F("Apagar anota\xe7\xe3o",null,A.awh,null,null,null,null,null,null,null,null)
A.axJ=new B.F("Sua anota\xe7\xe3o",null,A2.ee,null,null,null,null,null,null,null,null)
A.edF=new B.F("Cor do grifo",null,A2.ee,null,null,null,null,null,null,null,null)
A.edJ=new B.F("Praticar",null,Ae.Ip,null,null,null,null,null,null,null,null)
A.e9m=new B.o(!0,C.lY,null,null,null,null,11,C.a_,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.edL=new B.F("RESUMO CONCEITUAL",null,A.e9m,null,null,null,null,null,null,null,null)
A.edU=new B.F("Escutar p\xedlula do artigo",null,null,null,null,null,null,null,null,null,null)
A.eey=new B.F("Remover",null,null,null,null,null,null,null,null,null,null)
A.dYS=new B.o(!0,C.bq,null,null,null,null,15,C.a_,null,null,null,null,1.5,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.eeS=new B.F("Feche a tela e explique em voz alta, sem ler. Se travar numa parte, volte s\xf3 nela. \xc9 ali que o estudo precisa continuar.",null,A.dYS,null,null,null,null,null,null,null,null)
A.eg3=new B.F("Tags",null,A2.ee,null,null,null,null,null,null,null,null)
A.e2h=new B.o(!0,C.bb,null,null,null,null,11,C.a_,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.eh8=new B.F("RESUMO DO RODAP\xc9",null,A.e2h,null,null,null,null,null,null,null,null)
A.e4F=new B.o(!0,C.f,null,null,null,null,11,C.a_,null,1.1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ei9=new B.F("M\xc9TODO FEYNMAN",null,A.e4F,null,null,null,null,null,null,null,null)
A.ejl=new B.F("Anota\xe7\xe3o do artigo",null,Az.mC,null,null,null,null,null,null,null,null)
A.dWq=new B.o(!0,C.c7,null,null,null,null,15,null,null,null,null,null,1.4,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.ejI=new B.F("Tr\xeas videoaulas sobre este tema. Escolha a que combina com o seu jeito de estudar.",null,A.dWq,null,null,null,null,null,null,null,null)
A.ek6=new B.F("Videoaula",null,C.en,null,null,null,null,null,null,null,null)
A.ekd=new B.F("Grifar",null,Az.mC,null,null,null,null,null,null,null,null)
A.ekz=new B.F("Apagar todos",null,A.awh,null,null,null,null,null,null,null,null)
A.el2=new B.F("M\xc9TODO CORNELL",null,A.axh,null,null,null,null,null,null,null,null)
A.emH=new B.F("Onde a banca tenta confundir",null,A.U3,null,null,null,null,null,null,null,null)
A.eok=new B.F("A cena do caso, antes da decis\xe3o.",null,BS.awD,null,null,null,null,null,null,null,null)
A.dZO=new B.o(!0,C.f,null,null,null,null,18,C.a_,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.eoW=new B.F("\xd7",null,A.dZO,null,null,null,null,null,null,null,null)
A.e3P=new B.o(!0,H.k6,null,null,null,null,15.5,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
A.epJ=new B.F("As trocas mais comuns em prova, guardadas s\xf3 nesta aba, sem repetir o Entenda.",null,A.e3P,null,null,null,null,null,null,null,null)
A.epL=new B.F("Fun\xe7\xf5es",null,Ae.Ip,null,null,null,null,null,null,null,null)
A.ayo=new D.a_n(0,"conceitual")
A.eqr=new D.a_n(1,"feynman")
A.eqs=new D.a_n(2,"cornell")
A.f5K=new B.z("busca-artigo-proxima",x.O)
A.f5U=new B.z("contagem-busca-artigo",x.O)
A.f6q=new B.z("remover-grifo-gaveta",x.O)
A.f6u=new B.z("campo-anotacao-grifo",x.O)
A.f7f=new B.z("ideia-conteudo-estudo-tabela",x.O)
A.f7h=new B.z("campo-busca-artigo",x.O)
A.f7E=new B.z("resumo-artigo-cornell",x.O)
A.f7H=new B.z("ideia-brilho-painel-inicio",x.O)
A.f7W=new B.z("ideia-card-unico-vermelho",x.O)
A.f84=new B.z("ideia-brilho-painel-inicio-art7",x.O)
A.f85=new B.z("caneta-grifo-artigo",x.O)
A.f8b=new B.z("fonte-mais",x.O)
A.f8l=new B.z("menu-rodape-artigo",x.O)
A.f8m=new B.z("adicionar-tag-grifo",x.O)
A.f8r=new B.z("videoaula-artigo-tela",x.O)
A.f8x=new B.z("busca-artigo-fechar",x.O)
A.f8J=new B.z("selo-grifar-quantidade",x.O)
A.f8N=new B.z("alternancia-partes-artigo",x.O)
A.f8S=new B.z("resumo-artigo-conceitual",x.O)
A.f8X=new B.z("botao-busca-artigo",x.O)
A.f99=new B.z("salvar-grifo-gaveta",x.O)
A.f9r=new B.z("brasao-fixo-artigo",x.O)
A.f9O=new B.z("chavinha-grifo-pronto",x.O)
A.f9W=new B.z("interruptor-grifo-pronto",x.O)
A.fat=new B.z("pegadinhas-piloto-cp-art1",x.O)
A.fas=new B.z("pegadinhas-piloto-cp-art7",x.O)
A.faF=new B.z("botao-fechar-artigo-flutuante",x.O)
A.faK=new B.z("fechar-detalhe-grifo-pronto",x.O)
A.fb7=new B.z("videoaula-artigo-tentar-de-novo",x.O)
A.fbf=new B.z("campo-tag-grifo",x.O)
A.fbH=new B.z("funcoes-artigo-tela-toda",x.O)
A.fcL=new B.z("botao-fonte-artigo",x.O)
A.fcT=new B.z("ideia-card-unico-vermelho-art7",x.O)
A.fd9=new B.z("fonte-menos",x.O)
A.fdp=new B.z("pegadinhas-conteudo-estudo-tabela",x.O)
A.fe0=new B.z("termos-piloto-cp-art1",x.O)
A.fe_=new B.z("termos-piloto-cp-art7",x.O)
A.fe2=new B.z("gaveta-anotacao-grifo",x.O)
A.fee=new B.z("busca-artigo-anterior",x.O)
A.fef=new B.z("barra-busca-artigo",x.O)
A.feI=new B.z("lista-grifo-pronto",x.O)
A.ff0=new B.z("texto-artigo",x.O)
A.ff9=new B.z("formula-vade-mecum-cp1a5",x.O)
A.ffp=new B.z("diferencas-piloto-cp-art1",x.O)
A.ffo=new B.z("diferencas-piloto-cp-art7",x.O)
A.ffq=new B.z("resumo-artigo-feynman",x.O)
A.ffG=new B.z("resumo-artigo-cornell-folha-branca",x.O)
A.a2u=new B.ag(61296,"MaterialIcons",!1)
A.fij=new D.afi(A.a2u,"DIFEREN\xc7AS DO ARTIGO","Conceitos parecidos, separados","Cada comparativo mostra o crit\xe9rio que separa os dois lados e fecha com a conclus\xe3o curta.",null)
A.azO=new D.Lm(A.a2u,"DIFEREN\xc7AS DO ARTIGO","Parecidos, mas n\xe3o iguais","Compare pelo crit\xe9rio que separa cada par. \xc9 essa fronteira que a quest\xe3o costuma trocar.",null)
A.fio=new D.Lm(A.E6,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: anterioridade n\xe3o \xe9 impunidade, semelhan\xe7a n\xe3o \xe9 lei e lei favor\xe1vel n\xe3o \xe9 lei grave voltando no tempo.",null)
A.fip=new D.Lm(N.le,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 7\xba ou \xe9 necess\xe1rio para entender quando a lei brasileira alcan\xe7a o crime cometido l\xe1 fora.",null)
A.fiq=new D.Lm(N.le,"TERMOS DO ARTIGO","As palavras, sem juridiqu\xeas","Cada termo abaixo aparece no art. 1\xba ou \xe9 necess\xe1rio para entender a frase dele sem trocar o sentido.",null)
A.fir=new D.Lm(A.E6,"PEGADINHAS DO ARTIGO","Onde a banca tenta confundir","As trocas mais comuns em prova: tratar o inciso II como direto, esquecer uma condi\xe7\xe3o e ampliar hip\xf3tese que o texto fechou.",null)
A.bpY=new B.ag(985265,"MaterialIcons",!1)
A.foK=new D.M3(A.bpY,"Onde a explica\xe7\xe3o costuma travar",C.al,null)
A.foL=new D.M3(C.i1,"O conceito, parte por parte",C.cF,null)
A.foM=new D.M3(N.le,"Palavras que sustentam o conceito",C.cF,null)
A.foN=new D.M3(C.m6,"Agora conte em passos simples",C.al,null)
A.foO=new D.M3(Ak.nr,"N\xe3o confunda",C.al,null)})();(function staticFields(){$.dS6=B.H(x.N,B.J("HA"))
$.e6N=B.H(x.N,B.J("a9<HA?>"))
$.dSY=B.H(x.N,B.J("U<c,L<bd>>"))
$.e7O=B.au(x.N)})()};
(a=>{a["jlpI+H8cDpigBNDdd6TZvLYX3ck="]=a.current})($__dart_deferred_initializers__);